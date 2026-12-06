import { describe, expect, it } from "vitest";
import { formatAmount, formEncode, signWebhook, verifyWebhook } from "./stripe";

const SECRET = "whsec_test";
const payload = JSON.stringify({ id: "evt_1", type: "checkout.session.completed", data: { object: { id: "cs_1" } } });

describe("verifyWebhook", () => {
  it("accepts a correctly signed, recent message", () => {
    expect(verifyWebhook(payload, signWebhook(payload, SECRET, 1000), SECRET, 1000)?.id).toBe("evt_1");
  });
  it("refuses a wrong secret, an altered body, a missing header and a malformed header", () => {
    expect(verifyWebhook(payload, signWebhook(payload, "whsec_other", 1000), SECRET, 1000)).toBeNull();
    expect(verifyWebhook(payload.replace("cs_1", "cs_2"), signWebhook(payload, SECRET, 1000), SECRET, 1000)).toBeNull();
    expect(verifyWebhook(payload, null, SECRET, 1000)).toBeNull();
    expect(verifyWebhook(payload, "v1=abc", SECRET, 1000)).toBeNull();
    expect(verifyWebhook(payload, "t=1000,v1=", SECRET, 1000)).toBeNull();
  });
  it("refuses a message older than five minutes", () => {
    expect(verifyWebhook(payload, signWebhook(payload, SECRET, 1000), SECRET, 1000 + 301)).toBeNull();
    expect(verifyWebhook(payload, signWebhook(payload, SECRET, 1000), SECRET, 1000 + 299)).not.toBeNull();
  });
  it("accepts when any one of several signatures matches, as during a secret change", () => {
    const good = signWebhook(payload, SECRET, 1000).split("v1=")[1];
    expect(verifyWebhook(payload, `t=1000,v1=${"0".repeat(64)},v1=${good}`, SECRET, 1000)).not.toBeNull();
  });
});

describe("formEncode", () => {
  it("writes nested values the way Stripe expects", () => {
    expect(decodeURIComponent(formEncode({ mode: "payment", line_items: { 0: { price: "price_1", quantity: 1 } }, metadata: { course: "a b" }, skip: undefined })))
      .toBe("mode=payment&line_items[0][price]=price_1&line_items[0][quantity]=1&metadata[course]=a b");
  });
});

describe("formatAmount", () => {
  it("formats from the smallest currency unit", () => {
    expect(formatAmount(19900, "usd")).toBe("$199.00");
    expect(formatAmount(null, "usd")).toBe("");
  });
});

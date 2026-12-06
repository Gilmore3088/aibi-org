import { createVerify, generateKeyPairSync } from "node:crypto";
import { describe, expect, it } from "vitest";
import { courses } from "./content";
import { narration } from "./narration";
import { signPlaybackToken, videoSource } from "./video";

const { privateKey, publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const key = { id: "key_123", privateKeyBase64: Buffer.from(privateKey.export({ type: "pkcs1", format: "pem" }) as string).toString("base64") };
const video = (over: object) => ({ ...courses[0].lessons[1].body.video, ...over });
const decode = (part: string) => JSON.parse(Buffer.from(part, "base64url").toString("utf8"));

describe("signPlaybackToken", () => {
  it("makes a token Mux can verify, for one video, that expires", () => {
    const [header, payload, signature] = signPlaybackToken("abc123", key, { nowSeconds: 1000 }).split(".");
    expect(decode(header)).toEqual({ alg: "RS256", typ: "JWT", kid: "key_123" });
    expect(decode(payload)).toEqual({ sub: "abc123", aud: "v", exp: 1000 + 21600, kid: "key_123" });
    expect(createVerify("RSA-SHA256").update(`${header}.${payload}`).verify(publicKey, Buffer.from(signature, "base64url"))).toBe(true);
  });
});

describe("videoSource", () => {
  it("has nothing to play before the video is recorded", () => {
    expect(videoSource(video({ muxPlaybackId: null }), true, key)).toEqual({ kind: "none" });
  });
  it("plays a public video for anyone", () => {
    expect(videoSource(video({ muxPlaybackId: "pub1", policy: "public" }), false, key)).toEqual({ kind: "public", playbackId: "pub1" });
  });
  it("gives a signed video's token only to a viewer who may open the lesson", () => {
    expect(videoSource(video({ muxPlaybackId: "paid1", policy: "signed" }), true, key)).toMatchObject({ kind: "signed", playbackId: "paid1" });
    expect(videoSource(video({ muxPlaybackId: "paid1", policy: "signed" }), false, key)).toEqual({ kind: "unavailable" });
  });
  it("does not play a signed video when the signing key is missing", () => {
    expect(videoSource(video({ muxPlaybackId: "paid1", policy: "signed" }), true, { id: undefined, privateKeyBase64: undefined })).toEqual({ kind: "unavailable" });
  });
});

describe("content video rules", () => {
  it("marks every free lesson's video public and paid-only videos signed", () => {
    for (const c of courses) for (const l of c.lessons) if (l.free) expect(l.body.video.policy, `${c.slug}/${l.slug}`).toBe("public");
    expect(courses[0].lessons[2].body.video.policy).toBe("signed");
  });
});

describe("narration", () => {
  it("covers the task, both ways and the practice for every lesson", () => {
    for (const c of courses) for (const l of c.lessons) {
      const sections = narration(l);
      expect(sections.map((s) => s.heading)).toEqual(["The task", "The wrong way", "The right way", "Your turn"]);
      expect(sections[2].quote).toBe(l.body.right.prompt);
    }
  });
});

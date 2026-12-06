import { createSign } from "node:crypto";
import type { LessonBody } from "@/content/schema";
import { env } from "@/lib/env";

const b64url = (input: string | Buffer) => Buffer.from(input).toString("base64url");

/**
 * A short-lived token that lets one viewer play one signed Mux video.
 * Mux checks it against the signing key, so the playback ID alone is useless
 * to someone who copies it from the page.
 */
export function signPlaybackToken(playbackId: string, key: { id: string; privateKeyBase64: string }, options: { nowSeconds?: number; ttlSeconds?: number } = {}): string {
  const now = options.nowSeconds ?? Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT", kid: key.id }));
  const payload = b64url(JSON.stringify({ sub: playbackId, aud: "v", exp: now + (options.ttlSeconds ?? 6 * 60 * 60), kid: key.id }));
  const pem = Buffer.from(key.privateKeyBase64, "base64").toString("utf8");
  const signature = createSign("RSA-SHA256").update(`${header}.${payload}`).sign(pem);
  return `${header}.${payload}.${b64url(signature)}`;
}

export type VideoSource =
  | { kind: "none" } // not recorded yet
  | { kind: "public"; playbackId: string }
  | { kind: "signed"; playbackId: string; token: string }
  | { kind: "unavailable" }; // recorded, but this viewer may not play it, or the signing key is not set

/** Decides what the player gets. A signed video is released only to a viewer allowed to open the lesson. */
export function videoSource(video: LessonBody["video"], allowed: boolean, key = { id: env.MUX_SIGNING_KEY_ID, privateKeyBase64: env.MUX_SIGNING_PRIVATE_KEY }): VideoSource {
  if (!video.muxPlaybackId) return { kind: "none" };
  if (video.policy === "public") return { kind: "public", playbackId: video.muxPlaybackId };
  if (!allowed || !key.id || !key.privateKeyBase64) return { kind: "unavailable" };
  return { kind: "signed", playbackId: video.muxPlaybackId, token: signPlaybackToken(video.muxPlaybackId, { id: key.id, privateKeyBase64: key.privateKeyBase64 }) };
}

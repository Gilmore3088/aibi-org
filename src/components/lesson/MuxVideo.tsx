"use client";

import MuxPlayer from "@mux/mux-player-react";

/** The Mux player. Captions made by Mux appear in the player's own captions menu. */
export function MuxVideo({ playbackId, token, title }: { playbackId: string; token?: string; title: string }) {
  return (
    <MuxPlayer
      playbackId={playbackId}
      tokens={token ? { playback: token } : undefined}
      metadata={{ video_title: title }}
      title={title}
      accentColor="#0b5d4e"
      streamType="on-demand"
      defaultHiddenCaptions={false}
      style={{ aspectRatio: "16 / 9", width: "100%", borderRadius: 24, overflow: "hidden" }}
    />
  );
}

"use client";

import { useSearchParams } from "next/navigation";

/** Shown on a course page when a learner was sent back: a locked lesson, or a checkout that could not start. */
export function LockedNotice() {
  const params = useSearchParams();
  const message = params.get("locked")
    ? "That lesson is part of this course. Buy the course to open it."
    : params.get("pay") === "off"
      ? "Payments are not connected yet, so this course cannot be bought today."
      : params.get("pay") === "error"
        ? "We could not start checkout. You have not been charged. Try again in a moment."
        : null;
  if (!message) return null;
  return <p role="status" className="rounded-[20px] bg-rust-tint px-5 py-2.5 text-sm font-medium text-rust-deep">{message}</p>;
}

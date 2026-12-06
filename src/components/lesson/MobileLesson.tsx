"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Button, Icon } from "../ui";

const QUERY = "(max-width: 1023px)";
const subscribe = (notify: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};

/**
 * Phone layout for the practice stage. On a wide screen the coach sits beside
 * the lesson. On a phone it becomes a sheet that slides over the page from a
 * bar fixed to the bottom of the screen, so the learner can read the sample
 * document and write to the coach without scrolling past either.
 */
export function CoachSheet({ children }: { children: ReactNode }) {
  const small = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
  const [open, setOpen] = useState(false);
  const sheet = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const modal = small && open;

  useEffect(() => {
    if (!modal) return;
    // While the sheet is open, the page behind it cannot be reached by keyboard or screen reader.
    const behind = [...document.querySelectorAll<HTMLElement>("[data-behind-sheet]")];
    behind.forEach((el) => el.setAttribute("inert", ""));
    (sheet.current?.querySelector<HTMLElement>("textarea") ?? sheet.current?.querySelector<HTMLElement>("button"))?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    const returnTo = opener.current;
    return () => {
      behind.forEach((el) => el.removeAttribute("inert"));
      document.removeEventListener("keydown", onKey);
      returnTo?.focus();
    };
  }, [modal]);

  return (
    <>
      {modal ? <button type="button" aria-label="Close the practice coach" onClick={() => setOpen(false)} className="fixed inset-0 z-30 cursor-default bg-ink/40 lg:hidden" /> : null}
      <div
        ref={sheet}
        role={modal ? "dialog" : undefined}
        aria-modal={modal ? true : undefined}
        aria-label={modal ? "Practice coach" : undefined}
        inert={small && !open}
        className={`fixed inset-x-0 bottom-0 z-40 flex max-h-[88dvh] flex-col overflow-y-auto rounded-t-[24px] bg-white shadow-[0_-12px_40px_rgb(0_0_0/0.18)] lg:contents ${open ? "" : "max-lg:translate-y-full max-lg:invisible"}`}
      >
        <div className="sticky top-0 z-10 flex justify-end bg-white px-3 pt-2 lg:hidden">
          <Button variant="secondary" className="min-h-11 px-4 text-sm" onClick={() => setOpen(false)}><Icon name="x" size={14} />Close</Button>
        </div>
        {children}
      </div>
      <div className={`fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white px-5 py-3 lg:hidden ${open ? "hidden" : ""}`}>
        <Button ref={opener} className="w-full" onClick={() => setOpen(true)} aria-expanded={open}><Icon name="chat" size={16} />Open the practice coach</Button>
      </div>
    </>
  );
}

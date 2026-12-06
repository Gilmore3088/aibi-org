/** Shown for a moment while a signed-in page loads the learner's data. */
export function Loading() {
  return (
    <div role="status" className="flex min-h-[60vh] flex-1 items-center justify-center text-sm text-mute">
      <span className="h-1 w-24 overflow-hidden rounded-full bg-line"><span className="block h-1 w-1/2 rounded-full bg-acc" /></span>
      <span className="sr-only">Loading</span>
    </div>
  );
}

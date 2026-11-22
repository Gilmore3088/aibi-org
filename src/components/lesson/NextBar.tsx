import { ButtonLink, Icon } from "../ui";

export function NextBar({ text, label, href, backHref }: { text: string; label: string; href: string; backHref: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 rounded-xl border border-line bg-surf py-3.5 pl-5 pr-4">
      <div className="min-w-0 flex-[1_1_260px] text-sm leading-snug"><span className="font-bold">Next: </span>{text}</div>
      <div className="flex gap-2.5">
        <ButtonLink href={backHref} variant="secondary">Back</ButtonLink>
        <ButtonLink href={href}>{label}<Icon name="arrow" size={16} /></ButtonLink>
      </div>
    </div>
  );
}

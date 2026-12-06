import { faq } from "@/content/faq";
import { Icon } from "./ui";

export function Faq({ title = "Frequently asked questions" }: { title?: string }) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className="text-[26px] font-bold tracking-[-0.02em]">{title}</h2>
      <div className="divide-y divide-line border-y border-line">
        {faq.map((item) => (
          <details key={item.q} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
              {item.q}
              <Icon name="back" size={16} className="shrink-0 -rotate-90 text-mute group-open:rotate-90" />
            </summary>
            <p className="max-w-[760px] pb-5 text-[15px] leading-relaxed text-body">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

import { Icon } from "./ui";

export function CheckoutSteps({ current }: { current: 1 | 2 | 3 }) {
  const steps = ["Account", "Payment", "Start learning"];
  return (
    <ol className="flex flex-wrap items-center gap-2.5">
      {steps.map((s, idx) => {
        const i = idx + 1;
        const done = i < current;
        const on = i === current;
        return (
          <li key={s} className="flex items-center gap-2.5">
            <span aria-current={on ? "step" : undefined} className={`flex items-center gap-2 text-sm ${on ? "font-bold" : "font-medium"} ${on || done ? "text-ink" : "text-mute"}`}>
              <span className={`flex size-[26px] items-center justify-center rounded-full text-xs font-bold ${done ? "bg-acc text-white" : on ? "bg-ink text-white" : "border-[1.5px] border-rule"}`}>{done ? <Icon name="check" size={13} /> : i}</span>
              {s}
            </span>
            {i < 3 ? <span aria-hidden="true" className="h-px w-8 bg-soft sm:w-12" /> : null}
          </li>
        );
      })}
    </ol>
  );
}

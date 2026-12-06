import { features } from "@/lib/env";

const LABELS: Record<keyof ReturnType<typeof features>, string> = {
  accounts: "accounts",
  payments: "payments",
  video: "video",
  coach: "AI scoring",
  email: "email",
  leads: "the mailing list",
};

/** Says plainly which services are not connected. Disappears when all of them are. */
export function DemoBanner() {
  const state = features();
  const off = (Object.keys(LABELS) as (keyof typeof LABELS)[]).filter((k) => !state[k]).map((k) => LABELS[k]);
  if (off.length === 0) return null;
  const list = off.length === 1 ? off[0] : `${off.slice(0, -1).join(", ")} and ${off[off.length - 1]}`;
  return (
    <div className="bg-surf px-4 py-2 text-center text-xs text-mute">
      Demo build. Not connected yet: {list}.{state.accounts ? "" : " The learner shown is sample data."}
    </div>
  );
}

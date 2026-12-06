-- People who asked for the free playbooks. Written and read only by the server (service role).
create table public.leads (
  email text primary key check (email = lower(email) and length(email) <= 254),
  source text not null default 'playbooks',
  created_at timestamptz not null default now(),
  -- When the playbook email was last sent, used to avoid sending repeats within a few minutes.
  last_sent_at timestamptz,
  list_synced_at timestamptz
);

-- Row-level security with no policies: signed-in learners and visitors cannot read or write this table.
alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;

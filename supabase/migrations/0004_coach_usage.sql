-- Daily count of AI coach calls per learner, so one account cannot run up the AI bill.
create table public.coach_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null default (now() at time zone 'utc')::date,
  calls integer not null default 0 check (calls >= 0),
  primary key (user_id, day)
);

-- Server only: no policies, so learners and visitors cannot read or change counts.
alter table public.coach_usage enable row level security;
revoke all on public.coach_usage from anon, authenticated;

-- Counts one call if the learner is under today's limit. Returns false, and counts nothing, when the limit is reached.
create function public.use_coach(p_user uuid, p_limit integer) returns boolean language plpgsql set search_path = '' as $$
declare
  today date := (now() at time zone 'utc')::date;
  used integer;
begin
  insert into public.coach_usage (user_id, day, calls) values (p_user, today, 0) on conflict do nothing;
  update public.coach_usage set calls = calls + 1 where user_id = p_user and day = today and calls < p_limit returning calls into used;
  return used is not null;
end;
$$;

revoke execute on function public.use_coach(uuid, integer) from public, anon, authenticated;
grant execute on function public.use_coach(uuid, integer) to service_role;

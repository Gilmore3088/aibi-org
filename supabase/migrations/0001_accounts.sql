-- Accounts, enrollments, progress, toolkit and value receipts.
-- Every table has row-level security so a learner can read and write only their own rows.
-- Tested against Postgres in tests/db/rls.test.ts. Not yet applied to a hosted Supabase project.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  institution text not null default '',
  role text not null default '',
  focus_task text,
  weekly_hours numeric check (weekly_hours is null or (weekly_hours >= 0 and weekly_hours <= 168)),
  created_at timestamptz not null default now()
);

create table public.enrollments (
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null,
  stripe_session_id text unique,
  created_at timestamptz not null default now(),
  primary key (user_id, course_slug)
);

create table public.lesson_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null,
  lesson_slug text not null,
  started_at timestamptz not null default now(),
  practice_passed_at timestamptz,
  completed_at timestamptz,
  primary key (user_id, course_slug, lesson_slug)
);

create table public.toolkit (
  user_id uuid not null references auth.users (id) on delete cascade,
  tool_slug text not null,
  earned_at timestamptz not null default now(),
  primary key (user_id, tool_slug)
);

create table public.value_receipts (
  user_id uuid not null references auth.users (id) on delete cascade,
  tool_slug text not null,
  minutes_before numeric not null check (minutes_before >= 0),
  minutes_after numeric not null check (minutes_after >= 0),
  times_per_month numeric not null check (times_per_month >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, tool_slug)
);

alter table public.profiles enable row level security;
alter table public.enrollments enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.toolkit enable row level security;
alter table public.value_receipts enable row level security;

-- (select auth.uid()) is evaluated once per statement rather than once per row.
create policy "read own profile" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "update own profile" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
-- Enrollments are written only by the server with the service role (Stripe webhook, free courses); learners may read their own.
create policy "read own enrollments" on public.enrollments for select to authenticated using ((select auth.uid()) = user_id);
-- Progress and earned tools are written only by the server after it has scored a practice attempt,
-- so a learner cannot mark a lesson passed without passing it. Learners may read their own.
create policy "read own progress" on public.lesson_progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "read own toolkit" on public.toolkit for select to authenticated using ((select auth.uid()) = user_id);
create policy "own receipts" on public.value_receipts for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Create a profile row when a user signs up, from the details entered on the join form.
create function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name, institution, role)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 120),
    left(coalesce(new.raw_user_meta_data ->> 'institution', ''), 160),
    left(coalesce(new.raw_user_meta_data ->> 'role', ''), 60)
  );
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

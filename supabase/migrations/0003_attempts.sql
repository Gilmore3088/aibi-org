-- Practice attempts and the one function that records progress.

create table public.attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null,
  lesson_slug text not null,
  attempt_text text not null check (length(attempt_text) between 1 and 4000),
  -- One entry per rubric criterion: id, title, met, note.
  results jsonb not null,
  passed boolean not null,
  -- How it was scored: by the AI coach, or by the keyword check used when no AI key is set.
  scorer text not null check (scorer in ('ai', 'keyword')),
  created_at timestamptz not null default now()
);

create index attempts_by_lesson on public.attempts (user_id, course_slug, lesson_slug, created_at);

alter table public.attempts enable row level security;
create policy "read own attempts" on public.attempts for select to authenticated using ((select auth.uid()) = user_id);

-- Stores one attempt. On a pass it also completes the lesson and adds its tool to the learner's
-- toolkit, all in one transaction. Returns true when this attempt is the learner's first pass.
create function public.record_attempt(
  p_user uuid, p_course text, p_lesson text, p_tool text, p_text text, p_results jsonb, p_passed boolean, p_scorer text
) returns boolean language plpgsql set search_path = '' as $$
declare
  already boolean;
begin
  insert into public.attempts (user_id, course_slug, lesson_slug, attempt_text, results, passed, scorer)
  values (p_user, p_course, p_lesson, p_text, p_results, p_passed, p_scorer);
  if not p_passed then
    return false;
  end if;
  select completed_at is not null into already from public.lesson_progress
    where user_id = p_user and course_slug = p_course and lesson_slug = p_lesson;
  insert into public.lesson_progress (user_id, course_slug, lesson_slug, practice_passed_at, completed_at)
  values (p_user, p_course, p_lesson, now(), now())
  on conflict (user_id, course_slug, lesson_slug) do update
    set practice_passed_at = coalesce(public.lesson_progress.practice_passed_at, excluded.practice_passed_at),
        completed_at = coalesce(public.lesson_progress.completed_at, excluded.completed_at);
  insert into public.toolkit (user_id, tool_slug) values (p_user, p_tool) on conflict do nothing;
  return not coalesce(already, false);
end;
$$;

-- Only the server may call it.
revoke execute on function public.record_attempt(uuid, text, text, text, text, jsonb, boolean, text) from public, anon, authenticated;
grant execute on function public.record_attempt(uuid, text, text, text, text, jsonb, boolean, text) to service_role;

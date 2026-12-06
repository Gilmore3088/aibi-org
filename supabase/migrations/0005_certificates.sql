-- Certificates of completion, and a public check that reveals one certificate only to someone holding its ID.

create table public.certificates (
  id text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null,
  -- The learner's name as it was when the certificate was issued.
  full_name text not null,
  issued_at timestamptz not null default now(),
  unique (user_id, course_slug)
);

alter table public.certificates enable row level security;
create policy "read own certificates" on public.certificates for select to authenticated using ((select auth.uid()) = user_id);

-- Issues a certificate if, and only if, every lesson in p_lessons is complete for the learner.
-- Returns the certificate (existing or new) with is_new = true the first time, or no row when not earned.
create function public.issue_certificate(p_user uuid, p_course text, p_lessons text[], p_name text)
returns table (id text, full_name text, issued_at timestamptz, is_new boolean) language plpgsql set search_path = '' as $$
declare
  done integer;
  code text;
begin
  return query select c.id, c.full_name, c.issued_at, false from public.certificates c where c.user_id = p_user and c.course_slug = p_course;
  if found then
    return;
  end if;
  if coalesce(array_length(p_lessons, 1), 0) = 0 then
    return;
  end if;
  select count(*) into done from public.lesson_progress lp
    where lp.user_id = p_user and lp.course_slug = p_course and lp.completed_at is not null and lp.lesson_slug = any (p_lessons);
  if done < array_length(p_lessons, 1) then
    return;
  end if;
  code := upper(replace(gen_random_uuid()::text, '-', ''));
  code := 'AIBI-' || substr(code, 1, 4) || '-' || substr(code, 5, 4) || '-' || substr(code, 9, 4);
  return query insert into public.certificates as c (id, user_id, course_slug, full_name)
    values (code, p_user, p_course, left(coalesce(nullif(trim(p_name), ''), 'Learner'), 120))
    on conflict (user_id, course_slug) do update set course_slug = excluded.course_slug
    returning c.id, c.full_name, c.issued_at, (c.id = code);
end;
$$;

revoke execute on function public.issue_certificate(uuid, text, text[], text) from public, anon, authenticated;
grant execute on function public.issue_certificate(uuid, text, text[], text) to service_role;

-- Public check. Anyone may call it, but it returns a row only for an exact certificate ID,
-- and only the name, course and date printed on the certificate.
create function public.verify_certificate(p_id text)
returns table (full_name text, course_slug text, issued_at timestamptz) language sql stable security definer set search_path = '' as $$
  select c.full_name, c.course_slug, c.issued_at from public.certificates c where c.id = upper(trim(p_id));
$$;

revoke execute on function public.verify_certificate(text) from public;
grant execute on function public.verify_certificate(text) to anon, authenticated, service_role;

-- Sahaay demo: FAQ table
-- All rows below are fictional demo data for Meadow & Co., a made-up shop.
-- Run this file once. A second run stops at "create table" with an error and changes nothing.

-- 1. The table
create table public.faq_entries (
  id           bigint generated always as identity primary key,
  question     text        not null,
  answer       text        not null,
  is_published boolean     not null default false,
  created_at   timestamptz not null default now()
);

comment on table public.faq_entries is 'Sahaay demo FAQs. Fictional data only.';

-- 2. Turn on Row Level Security: with no policy, nobody using the public key can see or change any row.
alter table public.faq_entries enable row level security;

-- 3. Table permissions for the public roles: reading only.
--    anon = visitors who are not logged in; authenticated = logged-in users.
revoke all on public.faq_entries from anon, authenticated;
grant select on public.faq_entries to anon, authenticated;

-- 4. The one policy: anyone may read rows that are published.
--    There are no insert, update or delete policies, so those are refused.
create policy "Public can read published FAQs"
  on public.faq_entries
  for select
  to anon, authenticated
  using (is_published = true);

-- 5. Three fictional FAQ rows
insert into public.faq_entries (question, answer, is_published) values
  (
    'Where is my order?',
    'Sample order MC-1042 left the Meadow & Co. workshop on Tuesday and is marked "on the way." This is demo data, not a real shipment.',
    true
  ),
  (
    'How do I return something?',
    'In this demo, returns are accepted within 30 days. A sample return label for order MC-1042 is ready. No real return is created.',
    true
  ),
  (
    'I forgot my password.',
    'A sample reset note would go to priya@example.com. This demo does not send email or change any password.',
    true
  );

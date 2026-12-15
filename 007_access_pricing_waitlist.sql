-- 007: manual payments (grant access), pricing, site settings and waitlist.
-- Run AFTER 006. Safe to run more than once.

-- Course currency (prices are stored as price_cents = price x 100)
alter table courses add column if not exists currency text not null default 'USD';

-- Text the instructor can edit from the admin panel (contact, payment instructions, ...)
create table if not exists site_settings (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);
alter table site_settings enable row level security;
drop policy if exists "public read settings" on site_settings;
create policy "public read settings" on site_settings for select using (true);
-- (writes happen only on the server with the admin key)

insert into site_settings (key, value) values
  ('business_name', 'AI Engineer Academy'),
  ('contact_email', ''),
  ('contact_telegram', ''),
  ('payment_instructions', 'To get access: 1) send the payment using the details below, 2) come back to this page and click "I have paid, request access". Access is usually granted within 24 hours.'),
  ('refund_days', '7'),
  ('country', ''),
  ('about_text', 'I teach a practical, project-based path from Python to production AI agents. Every phase ends with a quiz and a coding lab, and you build real portfolio projects along the way.')
on conflict (key) do nothing;

-- Students who say "I paid" (the instructor approves them in /admin/access)
create table if not exists access_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  course_id uuid not null references courses(id) on delete cascade,
  note text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);
create unique index if not exists access_requests_one_pending
  on access_requests (user_id, course_id) where status = 'pending';
alter table access_requests enable row level security;
drop policy if exists "own access requests" on access_requests;
create policy "own access requests" on access_requests for select using (user_id = auth.uid());

-- People who want to be told when the course opens.
-- No policies on purpose: nobody can read it from the browser, only the server can.
create table if not exists waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  source text,
  created_at timestamptz not null default now()
);
create unique index if not exists waitlist_email_unique on waitlist (lower(email));
alter table waitlist enable row level security;
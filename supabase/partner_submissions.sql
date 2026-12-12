-- Partner Submissions Table
-- Run this in your Supabase SQL Editor

create table if not exists public.partner_submissions (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  contact_name text not null,
  contact_email text not null,
  company_size text not null,
  industry text not null,
  problem_type text not null check (problem_type in ('coding', 'finance', 'marketing', 'data', 'product')),
  problem_title text not null,
  problem_description text not null,
  starter_template text,
  expected_outcome text not null,
  anonymization_consent boolean not null default false,
  follow_up_consent boolean not null default false,
  status text not null default 'pending_review' check (status in ('pending_review', 'curating', 'published', 'rejected')),
  curated_task_id text, -- links to the generated task ID once published
  curator_notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Index for common queries
create index if not exists idx_partner_submissions_status on public.partner_submissions(status);
create index if not exists idx_partner_submissions_email on public.partner_submissions(contact_email);
create index if not exists idx_partner_submissions_created on public.partner_submissions(created_at desc);

-- Enable RLS
alter table public.partner_submissions enable row level security;

-- Only authenticated admins can read all submissions
create policy "Admins can view all partner submissions"
  on public.partner_submissions
  for select
  using (
    exists (
      select 1 from auth.users
      where auth.users.id = auth.uid()
      and auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

-- Users can insert their own submissions (for the public form)
create policy "Anyone can submit partner problems"
  on public.partner_submissions
  for insert
  with check (true);

-- Update trigger for updated_at
create or replace function public.update_updated_at_column()
returns trigger language plpgsql as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end $$;

create trigger update_partner_submissions_updated_at
  before update on public.partner_submissions
  for each row execute function public.update_updated_at_column();
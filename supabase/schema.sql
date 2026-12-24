create extension if not exists pgcrypto;

create table if not exists public.enquiries (
  id text primary key,
  name text not null,
  email text not null,
  phone text not null,
  company text,
  country text not null,
  industry text,
  package_id text not null,
  package_name text not null,
  budget text,
  tools text,
  timeline text,
  requirements text not null,
  additional text,
  status text not null default 'new'
    check (status in ('new','contacted','discussion','quotation_sent','confirmed','completed','archived')),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists enquiries_created_at_idx on public.enquiries(created_at desc);
create index if not exists enquiries_status_idx on public.enquiries(status);
create index if not exists enquiries_is_read_idx on public.enquiries(is_read);

alter table public.enquiries enable row level security;
revoke all on public.enquiries from anon, authenticated;

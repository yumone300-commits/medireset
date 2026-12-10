-- MEDIRESET Supabase 스키마
-- Supabase 대시보드 > SQL Editor 에서 실행하세요.
-- 서버에서 service_role 키로만 접근하며, RLS 를 켜고 공개 정책은 만들지 않습니다(anon 접근 차단).

create table if not exists public.leads (
  id uuid primary key,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  hospital text not null,
  specialty text,
  region text,
  manager text not null,
  phone text not null,
  website text,
  budget text,
  concern text,
  interests text[] not null default '{}',
  topic text,
  selfcheck_score int,
  utm jsonb not null default '{}'::jsonb,
  referrer text,
  landing text,
  consent_at timestamptz not null,
  status text not null default '신규 문의',
  memo text,
  next_contact date,
  owner text
);
create index if not exists leads_created_at_idx on public.leads (created_at desc);

create table if not exists public.posts (
  slug text primary key,
  title text not null,
  description text not null default '',
  category text not null default '인사이트',
  author text not null default '염혜단',
  body text not null default '',
  published boolean not null default false,
  published_at timestamptz,
  updated_at timestamptz not null default now(),
  naver_url text
);

create table if not exists public.portfolio (
  id uuid primary key,
  title text not null,
  specialty text not null default '',
  summary text not null default '',
  body text not null default '',
  image_url text,
  consent_confirmed boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  constraint portfolio_publish_requires_consent check (not published or consent_confirmed)
);

create table if not exists public.settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb
);

alter table public.leads enable row level security;
alter table public.posts enable row level security;
alter table public.portfolio enable row level security;
alter table public.settings enable row level security;

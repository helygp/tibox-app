-- Tibox MVP database schema

-- Enable RLS
alter database postgres set "app.jwt_secret" to 'your-jwt-secret';

-- Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  avatar_url text,
  plan text not null default 'free' check (plan in ('free', 'pro')),
  whatsapp text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Gifts
create table if not exists public.gifts (
  id uuid default gen_random_uuid() primary key,
  sender_id uuid references public.profiles(id) on delete cascade not null,
  recipient_name text not null,
  recipient_birthday date,
  relation text,
  gift_type text not null default 'digital',
  mood text,
  music_genre text,
  message text,
  delivery_mode text not null default 'now',
  delivery_date date,
  notify_whatsapp boolean not null default false,
  recipient_phone text,
  passcode text not null,          -- hashed
  address text,
  status text not null default 'draft'
    check (status in ('draft', 'generating', 'ready', 'delivered', 'opened')),
  slug text unique not null,
  clip_url text,
  city text,
  created_at timestamptz not null default now(),
  delivery_at timestamptz,
  opened_at timestamptz
);

alter table public.gifts enable row level security;

create policy "Senders can manage their gifts"
  on public.gifts for all
  using (auth.uid() = sender_id);

-- Public read for recipient experience (by slug, without auth)
create policy "Anyone can read a gift by slug"
  on public.gifts for select
  using (true);

-- Gift media
create table if not exists public.gift_media (
  id uuid default gen_random_uuid() primary key,
  gift_id uuid references public.gifts(id) on delete cascade not null,
  storage_path text not null,
  public_url text,
  media_type text not null default 'image',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.gift_media enable row level security;

create policy "Gift owner can manage media"
  on public.gift_media for all
  using (
    exists (
      select 1 from public.gifts g
      where g.id = gift_media.gift_id
      and g.sender_id = auth.uid()
    )
  );

-- Partner leads
create table if not exists public.partner_leads (
  id uuid default gen_random_uuid() primary key,
  business_name text not null,
  city text not null,
  service_type text not null,
  whatsapp text not null,
  created_at timestamptz not null default now()
);

alter table public.partner_leads enable row level security;

create policy "Anyone can insert a partner lead"
  on public.partner_leads for insert
  with check (true);

-- Storage buckets (run via Supabase dashboard or CLI)
-- insert into storage.buckets (id, name, public) values ('gift-media', 'gift-media', true);
-- insert into storage.buckets (id, name, public) values ('gift-clips', 'gift-clips', true);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.email),
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

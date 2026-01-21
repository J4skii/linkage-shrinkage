
-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- PROFILES TABLE
create table profiles (
  id uuid references auth.users not null primary key,
  username text unique not null,
  display_name text,
  bio text,
  profile_image text,
  theme jsonb,
  button_style text,
  animation text,
  font text,
  seo jsonb,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  constraint username_length check (char_length(username) >= 3)
);

-- LINKS TABLE
create table links (
  id uuid default uuid_generate_v4() primary key,
  profile_id uuid references profiles(id) on delete cascade not null,
  type text not null,
  title text not null,
  url text not null,
  active boolean default true,
  icon text,
  config jsonb default '{}'::jsonb,
  sort_order int default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ANALYTICS TABLE (Optimized for counts)
create table link_analytics (
  id uuid default uuid_generate_v4() primary key,
  link_id uuid references links(id) on delete cascade not null,
  profile_id uuid references profiles(id) on delete cascade not null,
  clicked_at timestamp with time zone default timezone('utc'::text, now()) not null,
  visitor_info jsonb
);

-- RLS POLICIES (Security)
alter table profiles enable row level security;
alter table links enable row level security;

-- Profiles: Anyone can view, only owner can update
create policy "Public profiles are viewable by everyone" on profiles for select using (true);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);

-- Links: Anyone can view active links, only owner can manage
create policy "Active links are viewable by everyone" on links for select using (active = true);
create policy "Users can manage own links" on links for all using (auth.uid() = profile_id);

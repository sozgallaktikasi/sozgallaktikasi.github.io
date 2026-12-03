-- So'z Galaktikasi: akkaunt ma'lumotlari jadvali.
-- Supabase → SQL Editor → New query → shu matnni joylab, "Run" ni bosing.

create table if not exists public.sg_data (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

-- Har bir foydalanuvchi faqat O'Z ma'lumotini ko'ra va o'zgartira oladi
alter table public.sg_data enable row level security;

drop policy if exists "sg_select_own" on public.sg_data;
drop policy if exists "sg_insert_own" on public.sg_data;
drop policy if exists "sg_update_own" on public.sg_data;
drop policy if exists "sg_delete_own" on public.sg_data;

create policy "sg_select_own" on public.sg_data for select to authenticated using (auth.uid() = user_id);
create policy "sg_insert_own" on public.sg_data for insert to authenticated with check (auth.uid() = user_id);
create policy "sg_update_own" on public.sg_data for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "sg_delete_own" on public.sg_data for delete to authenticated using (auth.uid() = user_id);

-- Jadvalga API orqali kirish huquqi (faqat kirgan foydalanuvchilarga)
grant select, insert, update, delete on public.sg_data to authenticated;
revoke all on public.sg_data from anon;

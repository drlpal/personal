-- Jalankan di Supabase Dashboard → SQL Editor
create table if not exists public.ruang_kita (
  id int primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.ruang_kita enable row level security;

-- Semua orang boleh melihat
create policy "public read" on public.ruang_kita
  for select using (true);

-- Hanya user yang login boleh menambah / mengubah / menghapus
create policy "auth insert" on public.ruang_kita
  for insert to authenticated with check (true);
create policy "auth update" on public.ruang_kita
  for update to authenticated using (true) with check (true);
create policy "auth delete" on public.ruang_kita
  for delete to authenticated using (true);

-- Hak akses tabel (wajib di proyek Supabase baru; RLS tetap membatasi siapa yang boleh menulis)
grant usage on schema public to anon, authenticated;
grant select on public.ruang_kita to anon, authenticated;
grant insert, update, delete on public.ruang_kita to authenticated;

-- Penyimpanan foto kenangan (bucket publik; hanya user login yang boleh unggah/hapus)
insert into storage.buckets (id, name, public)
values ('memories', 'memories', true)
on conflict (id) do nothing;

create policy "memories public read" on storage.objects
  for select using (bucket_id = 'memories');
create policy "memories auth insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'memories');
create policy "memories auth delete" on storage.objects
  for delete to authenticated using (bucket_id = 'memories');

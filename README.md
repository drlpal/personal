# Ruang Kita

Website personal untuk pasangan. Pengunjung hanya bisa melihat; pemilik login (Supabase Auth) untuk menyesuaikan.

## Setup Supabase
1. Buat proyek di https://supabase.com.
2. Jalankan `supabase/schema.sql` di SQL Editor.
3. Authentication → Users → *Add user* (email + password untuk kamu/pasangan).
4. Authentication → Providers → Email → **matikan "Allow new users to sign up"** agar orang lain tidak bisa mendaftar.
5. Isi `js/config.js` dengan Project URL dan anon key (Project Settings → API).

Selama `config.js` belum diisi, situs berjalan dalam mode lokal (tanpa login, data di localStorage).

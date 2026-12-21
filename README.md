# Kopi Web · Website kedai kopi

Situs kedai kopi dengan [menu](app/menu/page.tsx), galeri, profil dan kontak.

Ubah navigasi di `components/Navbar.tsx`, gambar di `public/` dan judul situs di `app/layout.tsx`. Periksa nama merek, lokasi peta dan tautan kontak sebelum publikasi.

## Menjalankan aplikasi

Gunakan Node.js 24 dan npm.

```sh
npm ci
npm run dev
```

Buka [localhost:3000](http://localhost:3000).

## Pemeriksaan

- `npm test` menjalankan tes lokal tanpa menghubungi layanan eksternal.
- `npm run typecheck` memeriksa tipe TypeScript.
- `npm run build` membuat versi produksi untuk dijalankan dengan `npm start`.

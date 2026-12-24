# WAlinkQ: link WhatsApp + QR code

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![CI](https://github.com/alfindigital/wa-link/actions/workflows/ci.yml/badge.svg)](https://github.com/alfindigital/wa-link/actions/workflows/ci.yml)

Coba langsung: **https://link-wa.alfindigital.com**

Ketik nomor WhatsApp dan pesan pembuka, lalu salin link `wa.me` atau unduh QR code-nya. Cocok untuk bio Instagram, stiker meja kasir, atau tombol "Chat Admin" di toko online. Tanpa akun.

## Yang bisa dilakukan

- **Nomor apa saja jadi benar.** `0812...`, `812...`, `62812...`, dan `+62 812...` semuanya diubah ke format `wa.me/62812...`. Nomor yang terlalu pendek atau terlalu panjang langsung diberi tahu.
- **Pesan pembuka** sampai 1.000 karakter, ikut tertulis di link.
- **QR code** siap unduh untuk dicetak.
- **Asal pelanggan** bisa ditambahkan ke awal pesan. Pilih Instagram, TikTok, Facebook, atau Brosur, lalu buat link dan QR untuk tiap sumber. Pelanggan bisa mengubah label sebelum mengirim. Aplikasi tidak menghitung klik.
- **Template pesan** untuk kalimat yang sering dipakai.
- **Riwayat** sampai 100 link, bisa diberi label, dihapus dengan geser, dan diekspor ke JSON atau CSV.
- **Draf tersimpan otomatis**, jadi isian tidak hilang saat tab tertutup.

## Data kamu

Nomor, pesan, template, dan riwayat disimpan di `localStorage` browser kamu. Kode aplikasi ini tidak mengirim isian itu ke server mana pun. Cek sendiri: tidak ada `fetch` ke luar di folder `src/`.

Versi live di link-wa.alfindigital.com dihosting di Lovable. Hosting itu memasang skrip statistik kunjungan bawaan, di luar kode repo ini.

## Jalankan sendiri

Butuh [Bun](https://bun.sh).

```bash
git clone https://github.com/alfindigital/wa-link.git
cd wa-link
bun install
bun run dev
```

Cek sebelum kirim perubahan (sama dengan CI): `bunx tsc --noEmit`, `bun run lint`, `bun run build`.

## Stack

TanStack Start, React, TypeScript, Tailwind CSS, dan shadcn/ui.

## Kontribusi dan lisensi

Lihat [CONTRIBUTING.md](CONTRIBUTING.md). Lisensi [MIT](LICENSE).

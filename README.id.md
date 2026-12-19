# Berapa Hari Lagi?

[English](README.md) · **Bahasa Indonesia**

**Halaman satu berkas tanpa server yang menghitung sisa hari menuju tagihan, masa berlaku dokumen, ulang tahun, dan item bertanggal lainnya, diurutkan dari yang paling dekat.**

**[Buka demo langsung](https://ahmad-rohimawan.my.id/how-many-days/)**

---

## Kenapa ada
Tanggal jatuh tempo tersebar di mana-mana: pajak kendaraan di satu tempat, perpanjangan dokumen di tempat lain, ulang tahun di tempat lain lagi. Halaman ini mengumpulkannya dalam satu daftar dan menjawab satu pertanyaan: tinggal berapa hari lagi? Tanpa akun, tanpa server, tanpa instalasi.

## Fitur
- **Item.** Tambah, ubah, dan hapus item (tagihan, masa berlaku, ulang tahun, apa pun yang punya tanggal) dengan nama (maksimal 80 karakter), tanggal, kategori, dan pengulangan (tidak ada, bulanan, tahunan). Kategori: pilih salah satu dari 23 chip saran (urut abjad dan tampil sesuai bahasa yang aktif), pakai kategori yang pernah kamu buat, atau pilih **+ Kustom** untuk mengetik sendiri (maksimal 40 karakter).
- **Hitung mundur.** Daftar diurutkan dari tanggal terdekat dan menampilkan "12 hari lagi", "Besok", atau "Hari ini". Sisa hari adalah selisih hari kalender antara tanggal item dan hari ini, menurut zona waktu perangkat. Item berulang memakai kemunculan berikutnya. Di desktop, hitung mundur ada di sisi kanan tiap baris dan berwarna biru jika tinggal 7 hari atau kurang.
- **Terlewat.** Item tanpa pengulangan yang tanggalnya sudah lewat tampil di bagian atas sebagai "Terlewat X hari".
- **Aturan akhir bulan.** Item bulanan tanggal 29-31 jatuh di hari terakhir pada bulan yang lebih pendek. Item tahunan 29 Februari jatuh pada 28 Februari di tahun non kabisat.
- **Sudah ditangani / Selesai.** Item berulang pindah ke kemunculan berikutnya. Item tanpa pengulangan memakai tombol **Selesai**, yang langsung memindahkannya ke Arsip.
- **Arsip.** Bagian yang bisa dilipat dan baru muncul setelah ada item yang diarsipkan. Item di dalamnya bisa dikembalikan atau dihapus.
- **Kembalikan.** Setelah ada perubahan, **Kembalikan** membatalkan langkah terakhir (sampai 30 langkah), dan **Simpan** menghapus riwayat itu. Riwayat hanya ada di memori, jadi hilang saat halaman ditutup, dan dibersihkan ketika daftar menjadi kosong.
- **Formulir tambah yang bisa dilipat.** Formulir tertutup jika sudah ada item (panah di kanan untuk membuka), dan terbuka jika daftar kosong atau saat mengubah item.
- **Panduan.** Tombol **i** membuka panduan 11 langkah dalam bahasa yang aktif (Lanjut, Mundur, Lewati, Esc, dan tombol panah). Langkah yang butuh data menampilkan pratinjau berlabel jika daftar masih kosong.
- **Dialog konfirmasi.** Menghapus item atau mengimpor file meminta konfirmasi lewat dialog di dalam aplikasi, dengan tombol yang aman terpilih lebih dulu.
- **Cadangan.** Ekspor semua item ke file JSON dan impor kembali. Impor memeriksa isi file dan menolak seluruh file jika ada yang salah.
- **Selalu terkini.** Sisa hari dihitung ulang saat tab aktif kembali, dan saat tanggal berganti ketika halaman tetap terbuka. Bagian atas halaman menampilkan tanggal hari ini beserta jam yang berjalan, dan tetap terlihat saat menggulir.
- **Bahasa Indonesia dan Inggris.** Ganti bahasa tampilan dengan tombol EN/ID di kanan atas. Pilihan diingat di browser ini. Bawaannya bahasa Inggris dengan tema gelap. Saklar tema (matahari/bulan) ada di sebelah tombol bahasa.
- **Pemilih tanggal gulir.** Pilih hari, bulan, dan tahun dengan menggulir, seperti pemilih tanggal di iOS: roda mouse, seret, sentuh, atau tombol panah, Page Up/Down, Home, dan End. Tombol **Hari ini** mengembalikan pilihan ke hari ini. Jumlah hari mengikuti bulan dan tahun kabisat, jadi 31 Februari tidak bisa dipilih.
- **Tata letak responsif.** Lebar sampai 1280 px dengan satu item per baris di desktop (formulir dua kolom), dan tata letak bertumpuk di HP. Tema gelap dan terang, serta kolom isian berlabel.

## Screenshot
Data contoh, tampilan berbahasa Inggris.

**Desktop**

<img src="docs/screenshot-desktop.png" alt="Tampilan desktop: formulir tambah item dan daftar item terurut" width="720">

**HP**

<img src="docs/screenshot-mobile.png" alt="Tampilan HP: daftar item dengan formulir tambah item yang terlipat" width="260">

## Cara pakai
1. Unduh `index.html`.
2. Buka di browser biasa (Chrome, Edge, Safari, Firefox).
3. Isi formulir lalu klik **Simpan Item**.

Tanpa instalasi, tanpa proses build, tanpa server, tanpa akun.

### Pasang di GitHub Pages
1. Buka **Settings > Pages**.
2. Di bagian **Build and deployment**, pilih **Deploy from a branch**.
3. Pilih branch `main` dan folder `/ (root)`, lalu simpan.

## Cara kerja
```
Browser Anda ──► localStorage (hanya di browser ini)
      │
      └─► aturan tanggal → daftar terurut → cadangan JSON
```
Semuanya berjalan di browser. Halaman ini tidak punya server, tidak memakai analitik, dan tidak memuat sumber daya dari luar.

- **Penyimpanan.** Data disimpan di `localStorage` dengan kunci `howManyDays.v1`. Jika data situs dihapus, atau Anda berganti browser atau perangkat, data ikut hilang. Gunakan **Ekspor** untuk cadangan.
- **Tanggal.** Hari dihitung berdasarkan hari kalender (nomor hari UTC yang dibentuk dari tanggal lokal), sehingga pergantian jam musim panas tidak menggeser hasil.
- **JavaScript biasa.** Tanpa framework dan tanpa dependensi.

### Format file cadangan
```json
{
  "app": "how-many-days",
  "version": 1,
  "exportedAt": "2026-12-19T03:00:00.000Z",
  "events": [
    {
      "id": "a1b2c3",
      "name": "Ulang tahun",
      "date": "2000-02-29",
      "category": "Keluarga",
      "repeat": "yearly",
      "handled": null,
      "archived": false
    }
  ]
}
```

| Isian | Aturan |
|---|---|
| `id` | unik, 1-64 karakter berupa huruf, angka, `_`, atau `-` |
| `name` | teks, 1-80 karakter setelah spasi pinggir dibuang |
| `date` | `YYYY-MM-DD`, tanggal kalender yang nyata, tahun 1900-2200 |
| `category` | teks opsional, maksimal 40 karakter |
| `repeat` | `none`, `monthly`, atau `yearly` |
| `handled` | opsional `YYYY-MM-DD`, kemunculan terakhir yang sudah ditangani pada item berulang |
| `archived` | boolean opsional, hanya bermakna untuk `none` |

Impor mengganti seluruh data yang ada dan meminta konfirmasi jika sudah ada data. File di atas 1 MB atau berisi lebih dari 2.000 item ditolak.

## Keterbatasan
- **Tidak ada pengingat.** Halaman ini tidak mengirim notifikasi dan tidak menambahkan item ke kalender. Hitungannya hanya terlihat saat halaman dibuka.
- **Tidak bisa dikembalikan setelah ditutup.** Riwayat Kembalikan hanya ada di memori. Setelah halaman ditutup atau dimuat ulang, riwayat itu tidak bisa dipulihkan.
- **Hanya satu browser.** Tidak ada sinkronisasi antar perangkat. Pindahkan data lewat ekspor dan impor.
- **Tidak terenkripsi.** Data di `localStorage` dan file ekspor berupa teks biasa, dan siapa pun yang memegang profil browser Anda bisa membacanya. Jangan mengisi nomor kartu, kata sandi, atau data sensitif lain.
- **Keamanan tidak dijamin.** Semua isian dan isi file impor ditampilkan dengan `textContent` (kode tidak memakai `innerHTML`), dan Content Security Policy dipasang lewat meta tag. GitHub Pages tidak bisa mengirim header kustom, sehingga direktif yang hanya berlaku lewat header, seperti `frame-ancestors`, tidak berfungsi.

## Saran dan permintaan
Saran dan permintaan lain dapat disampaikan melalui email ke [mail@ahmad-rohimawan.my.id](mailto:mail@ahmad-rohimawan.my.id).

## Dukungan
Jika halaman ini bermanfaat, Anda bisa mendukung proyek ini lewat [GitHub Sponsors](https://github.com/sponsors/ahmad-rohimawan), [SociaBuzz](https://sociabuzz.com/ahmad_rohimawan/support), atau [Trakteer](https://trakteer.id/ahmad.rohimawan/gift).

## Kredit
Dibuat bersama Claude (Anthropic).

## Lisensi
Copyright (c) 2026 Ahmad Rohimawan. Hak cipta dilindungi. Lihat [LICENSE](LICENSE).

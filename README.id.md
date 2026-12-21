# Berapa Hari Lagi?

[English](README.md) · **Bahasa Indonesia**

**Halaman kecil yang memberi tahu tinggal berapa hari lagi menuju tagihan, perpanjangan dokumen, ulang tahun, dan apa pun yang punya tanggal. Yang paling dekat selalu di atas.**

**[Coba langsung](https://ahmad-rohimawan.my.id/how-many-days/)**

---

## Kenapa dibuat
Tanggal jatuh tempo saya tersebar: pajak kendaraan di satu tempat, perpanjangan dokumen di tempat lain, ulang tahun cuma di kepala. Saya ingin satu daftar yang menjawab satu pertanyaan: tinggal berapa hari lagi? Jadi halaman ini hanya melakukan itu. Tanpa akun, tanpa server, tanpa instalasi.

## Fitur
- **Item.** Catat apa saja yang punya tanggal: tagihan, cicilan, masa berlaku dokumen, ulang tahun. Tiap item punya nama (maksimal 80 karakter), tanggal, kategori, dan pengulangan (tidak ada, bulanan, atau tahunan). Untuk kategori, kamu bisa pilih salah satu dari 23 saran (tampil sesuai bahasa yang dipilih), pakai kategori yang pernah kamu buat, atau tekan **+ Kustom** dan ketik sendiri (maksimal 40 karakter).
- **Hitung mundur.** Daftar diurutkan dari tanggal terdekat dan menampilkan "12 hari lagi", "Besok", atau "Hari ini". Yang dihitung adalah hari kalender menurut zona waktu perangkatmu. Item berulang memakai kemunculan berikutnya. Di desktop, hitung mundur ada di sisi kanan tiap baris dan berwarna biru kalau tinggal 7 hari atau kurang.
- **Terlewat.** Item sekali yang tanggalnya sudah lewat tampil di paling atas sebagai "Terlewat X hari".
- **Tanggal akhir bulan.** Item bulanan tanggal 29 sampai 31 jatuh di hari terakhir pada bulan yang lebih pendek. Item tahunan 29 Februari jatuh pada 28 Februari di tahun non kabisat.
- **Sudah ditangani dan Selesai.** Untuk item berulang, **Sudah ditangani** memindahkannya ke kemunculan berikutnya. Item sekali punya tombol **Selesai** yang langsung memindahkannya ke Arsip.
- **Arsip.** Muncul setelah ada item yang diarsipkan. Dari sana item bisa dikembalikan atau dihapus.
- **Kembalikan.** Salah klik? **Kembalikan** membatalkan perubahan terakhir, sampai 30 langkah. **Simpan** menghapus riwayat itu. Riwayatnya hanya ada di memori, jadi hilang saat halaman ditutup, dan otomatis dibersihkan kalau daftar kosong.
- **Formulir tambah yang tidak memenuhi layar.** Formulir tertutup kalau sudah ada item, dan terbuka kalau daftar masih kosong atau saat kamu mengubah item.
- **Panduan.** Tombol **i** mengajak kamu keliling halaman dalam 11 langkah, sesuai bahasa yang dipilih. Kalau belum ada data, ada pratinjau yang diberi label jelas.
- **Konfirmasi.** Menghapus item atau mengimpor file selalu bertanya dulu lewat dialog di dalam halaman, dengan tombol yang aman terpilih lebih dulu.
- **Cadangan.** Ekspor semuanya ke file JSON dan impor lagi nanti. Impor memeriksa seluruh isi file dan menolaknya kalau ada yang salah. Kalau kamu sudah punya item, kamu memilih **Gabung** atau **Ganti semua**.
- **Cari dan filter.** Setelah ada 6 item aktif atau lebih, muncul kotak cari dan filter kategori di atas daftar. Pencarian mencocokkan nama dan kategori, tanpa membedakan huruf besar dan kecil. Ini hanya mengubah yang tampil, bukan datamu, dan kembali ke awal saat halaman dimuat ulang.
- **Selalu terkini.** Sisa hari dihitung ulang saat kamu kembali ke tab dan saat tanggal berganti. Bagian atas halaman menampilkan tanggal hari ini beserta jam yang berjalan, dan tetap terlihat saat menggulir.
- **Bahasa Indonesia dan Inggris.** Ganti lewat tombol EN/ID di kanan atas, dan pilihanmu diingat. Awalnya bahasa Inggris dengan tema gelap, dan saklar matahari/bulan mengganti tema.
- **Pemilih tanggal gulir.** Pilih hari, bulan, dan tahun seperti di iPhone: roda mouse, seret, sentuh, atau keyboard (panah, Page Up/Down, Home, End). Tombol **Hari ini** mengembalikan pilihan ke hari ini. Jumlah hari mengikuti bulan dan tahun kabisat, jadi 31 Februari memang tidak bisa dipilih.
- **Nyaman di layar apa pun.** Lebar sampai 1280 px dengan satu item per baris di desktop, dan tampilan bertumpuk di HP.

## Screenshot
Data contoh, tampilan berbahasa Inggris.

**Desktop**

<img src="docs/screenshot-desktop.png" alt="Tampilan desktop dengan formulir tambah item terbuka dan daftar item terurut" width="720">

**HP**

<img src="docs/screenshot-mobile.png" alt="Tampilan HP: daftar item dengan formulir tambah item yang terlipat" width="260">

## Cara pakai
1. Unduh `index.html`.
2. Buka di browser modern apa pun (Chrome, Edge, Safari, Firefox).
3. Isi formulir lalu tekan **Simpan Item**.

Selesai. Tanpa instalasi, tanpa proses build, tanpa server, tanpa akun.

### Pasang di GitHub Pages
1. Buka **Settings > Pages**.
2. Di bagian **Build and deployment**, pilih **Deploy from a branch**.
3. Pilih branch `main` dan folder `/ (root)`, lalu simpan.

## Cara kerja
```
Browser kamu ──► localStorage (hanya di browser ini)
      │
      └─► aturan tanggal → daftar terurut → cadangan JSON
```
Semuanya berjalan di browser. Tidak ada server, tidak ada analitik, dan halaman ini tidak memuat apa pun dari situs lain.

- **Penyimpanan.** Datamu ada di `localStorage` dengan kunci `howManyDays.v1`. Kalau data situs dihapus, atau kamu pindah browser atau perangkat, datanya hilang. Jadi sesekali ekspor cadangan.
- **Tanggal.** Hari dihitung sebagai hari kalender (nomor hari UTC dari tanggal lokal), jadi pergantian jam musim panas tidak menggeser hasil.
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
| `id` | unik, 1-64 karakter: huruf, angka, `_`, atau `-` |
| `name` | teks, 1-80 karakter setelah spasi pinggir dibuang |
| `date` | `YYYY-MM-DD`, tanggal kalender yang nyata, tahun 1900-2200 |
| `category` | teks opsional, maksimal 40 karakter |
| `repeat` | `none`, `monthly`, atau `yearly` |
| `handled` | opsional `YYYY-MM-DD`, kemunculan terakhir yang sudah ditangani pada item berulang |
| `archived` | boolean opsional, hanya bermakna jika `repeat` adalah `none` |

Saat impor dan kamu sudah punya item, kamu memilih:

- **Gabung.** Item yang `id`-nya sudah ada di daftarmu diganti dengan yang di file, meskipun punyamu lebih baru (file cadangan tidak punya waktu ubah untuk dibandingkan). `id` baru ditambahkan, kecuali sudah ada item dengan nama (tanpa membedakan huruf besar dan kecil), tanggal, dan pengulangan yang sama, maka item itu dilewati. Item lain milikmu tetap ada. Kalau hasilnya melebihi 2.000 item, impor dibatalkan.
- **Ganti semua.** Item yang ada dihapus dan diganti dengan isi file.

Keduanya bisa dibatalkan dengan **Kembalikan** selama halaman belum ditutup. File di atas 1 MB atau berisi lebih dari 2.000 item ditolak.

## Perlu diketahui
- **Tidak ada pengingat.** Halaman ini tidak mengirim notifikasi dan tidak menambahkan apa pun ke kalendermu. Hitungannya terlihat saat kamu membukanya.
- **Kembalikan tidak bertahan setelah halaman ditutup.** Riwayatnya hanya ada di memori.
- **Satu browser saja.** Tidak ada sinkronisasi antar perangkat. Untuk memindahkan data, pakai ekspor dan impor.
- **Tidak terenkripsi.** Isi `localStorage` dan file ekspor berupa teks biasa, dan siapa pun yang bisa membuka profil browsermu bisa membacanya. Jangan simpan nomor kartu, kata sandi, atau data sensitif lain di sini.
- **Keamanan tidak dijamin.** Semua yang kamu ketik atau impor ditampilkan dengan `textContent` (kode tidak pernah memakai `innerHTML`), dan Content Security Policy dipasang lewat meta tag. GitHub Pages tidak bisa mengirim header kustom, jadi aturan yang hanya berlaku lewat header, seperti `frame-ancestors`, tidak berfungsi.

## Tes
Aturan tanggal, validasi, dan logika gabung impor punya tes otomatis. Tes ini butuh [Node.js](https://nodejs.org) 20 atau lebih baru, hanya untuk pengembangan: halamannya sendiri tetap tidak butuh apa pun.

```bash
node --test "tests/*.test.js"
```

Tes membaca skrip langsung dari `index.html`, jadi tidak ada salinan logika kedua yang harus dijaga agar sama. Kalau kamu mengubah skrip, perbarui juga hash di meta tag `Content-Security-Policy`, kalau tidak browser akan memblokir skripnya.

## Masukan
Saran dan permintaan fitur sangat diterima. Kirim ke [mail@ahmad-rohimawan.my.id](mailto:mail@ahmad-rohimawan.my.id).

## Dukungan
Kalau halaman ini pernah menyelamatkanmu dari tanggal jatuh tempo yang terlewat, kamu bisa mendukung proyek ini lewat [GitHub Sponsors](https://github.com/sponsors/ahmad-rohimawan), [SociaBuzz](https://sociabuzz.com/ahmad_rohimawan/support), atau [Trakteer](https://trakteer.id/ahmad.rohimawan/gift).

## Kredit
Dibuat bersama Claude (Anthropic).

## Lisensi
Copyright (c) 2026 Ahmad Rohimawan. Hak cipta dilindungi. Lihat [LICENSE](LICENSE).

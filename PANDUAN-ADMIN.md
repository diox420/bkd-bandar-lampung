# Panduan Admin — Website BKD

Panduan singkat untuk admin yang mengelola isi website ini. Tidak perlu bisa
coding — cukup bisa edit teks.

## Struktur file

```
index.html          <- halaman website (JANGAN diedit kecuali perlu)
konten.js           <- SEMUA isi website ada di sini — INI yang diedit admin
assets/             <- logo, favicon, foto hero, foto berita
PANDUAN-ADMIN.md    <- file panduan ini
```

## Cara update isi (dari HP juga bisa)

1. Buka https://github.com/diox420/bkd-bandar-lampung
2. Buka file `konten.js`, tekan ikon pensil **Edit** (di HP: menu titik tiga >
   Edit file).
3. Ubah teks yang mau diganti. Contoh: judul pengumuman ada di bagian
   `pengumuman`, judul berita di bagian `berita`.
4. Tekan **Commit changes** (tombol hijau).
5. Tunggu sekitar 1–2 menit — website otomatis ikut berubah di
   https://diox420.github.io/bkd-bandar-lampung/

## Yang bisa diubah di konten.js

| Bagian | Isi |
|---|---|
| `identitas` | Nama instansi, nama pemda, kepala badan, alamat, telepon, email |
| `hero` | Judul besar dan kalimat pembuka di bagian atas |
| `sambutan` | Kata sambutan kepala badan |
| `visiMisi` | Visi dan daftar misi |
| `tugasFungsi` | Tugas dan fungsi badan |
| `struktur` | Susunan organisasi |
| `layanan` | 8 layanan beserta syarat dan alur (cari lewat `id`-nya) |
| `pengumuman` | Daftar pengumuman resmi |
| `berita` | Daftar berita (judul, ringkasan, isi, foto) |
| `agenda` | Agenda terdekat |
| `unduhan` | Daftar formulir yang bisa diunduh |
| `golongan` | Data chart ASN per golongan |
| `statistik` | Angka ringkas di bawah hero |

Teks yang mengandung `{instansi}`, `{pemerintah}`, `{kepala}`, atau
`{alamatSingkat}` akan diganti otomatis dengan nilai dari bagian `identitas`
— jadi cukup ubah di `identitas`, semua teks lain ikut berubah.

## Menambah pengumuman / berita baru

Salin satu blok `{ ... },` yang sudah ada, tempel di atas blok pertama dalam
daftar yang sama, lalu ganti isinya. Untuk berita baru:

1. Upload foto ke folder `assets/` (tombol **Add file > Upload files** di
   halaman repo).
2. Tulis jalurnya di `img`, contoh: `"assets/berita-baru.jpg"`.

## Aturan penting

- Jangan ubah tanda baca struktur: kurung kurawal `{ }`, kurung siku `[ ]`,
  koma `,`, dan tanda kutip `" "`. Kalau salah satu hilang, website bisa
  blank.
- Jangan ubah nama kunci seperti `judul:`, `isi:`, `tanggal:` — hanya ubah
  teks di dalam tanda kutip.
- Kalau website mendadak blank setelah edit, buka menu **History** di file
  `konten.js`, pilih versi sebelum edit, tekan **Revert**.

## Catatan tentang panel "Sesuaikan Template"

Tombol **Sesuaikan Template** di website hanya mengubah tampilan di browser
masing-masing pengunjung (tersimpan di browser, bukan di server). Untuk
mengubah isi website untuk semua orang, edit `konten.js` di sini.

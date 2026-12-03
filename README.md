# Dashboard Operasional Kedai Soejiwa

Dashboard berbasis HTML, CSS, dan JavaScript untuk melihat dan mengelola data operasional Kedai Soejiwa. Aplikasi berjalan di browser; tidak memerlukan instalasi package atau backend.

## Menjalankan dari terminal

Buka terminal PowerShell, lalu jalankan:

```powershell
cd "C:\Users\Rafif Fikri\OneDrive\Documents\soejiwa"
start .\index.html
```

Dashboard akan terbuka di browser default. Terminal tidak perlu dibiarkan berjalan.

Alternatif: buka folder proyek di File Explorer, lalu klik dua kali `index.html`.

## Fitur

- Ringkasan keuangan, grafik pemasukan dan pengeluaran, pemasukan harian, pengeluaran per kategori, serta rekap absensi.
- Pengelolaan transaksi, stok dan opname, mutasi stok, gramasi dan resep, menu dan harga, karyawan, absensi, serta rekap gaji.
- Pengaturan aturan usaha dan ambang alarm.
- Impor dan ekspor data Excel.
- Data awal dari workbook Kedai Soejiwa.

## Penyimpanan data

Perubahan disimpan di `localStorage` browser, bukan ke cloud. Data hanya tersedia pada browser dan profil pengguna yang sama. Gunakan Ekspor Excel untuk membuat salinan cadangan.

Fitur impor dan ekspor Excel memuat library dari CDN, sehingga memerlukan koneksi internet. Fitur dashboard lainnya berjalan lokal.

## Berkas proyek

- `index.html` — halaman utama dan pemuatan aset.
- `styles.css` — tampilan dan tata letak responsif.
- `app.js` — navigasi, kalkulasi, formulir, impor/ekspor, dan penyimpanan lokal.
- `initial-data.js` — data awal dashboard.

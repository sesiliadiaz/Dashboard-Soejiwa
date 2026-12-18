(function () {
  /* ------------------------------------------------------------
     ISI PANDUAN. Edit teks di sini.
     Tiap bagian: { id, judul, html, buka } ; buka:true = terbuka awal
     ------------------------------------------------------------ */
  var PANDUAN = [
    {
      id: "mulai", judul: "Membuka dashboard & setup pertama", buka: true,
      html:
        '<h3>Membuka dashboard</h3>' +
        '<ul>' +
          '<li>Simpan di folder tetap (mis. <code>Dokumen\\Dashboard-Soejiwa</code>). Ekstrak ZIP dulu jika perlu.</li>' +
          '<li>Klik dua kali <code>Dashboard-Soejiwa.html</code> di Chrome atau Edge.</li>' +
          '<li>Saat pertama kali, Impor Excel dari pusat, lalu tunggu pesan "Workbook berhasil diimpor".</li>' +
          '<li>Bulan dan tahun berjalan tampil otomatis. Internet hanya perlu untuk Impor/Ekspor Excel.</li>' +
        '</ul>' +
        '<h3>Tombol kanan atas</h3>' +
        '<ul>' +
          '<li><b>Gelap/Terang</b>: mengubah tampilan.</li>' +
          '<li><b>A\u2212 / A+</b>: mengecilkan atau membesarkan huruf.</li>' +
          '<li><b>Impor Excel</b>: memuat data. <b>Ekspor Excel</b>: membuat cadangan.</li>' +
        '</ul>' +
        '<h3>Urutan setup pertama kali</h3>' +
        '<ol>' +
          '<li>Impor Excel dari pusat.</li>' +
          '<li>Cek <b>Pengaturan</b> (jangan diubah tanpa izin pusat).</li>' +
          '<li>Lengkapi <b>Stok &amp; opname</b>.</li>' +
          '<li>Isi <b>Gramasi &amp; resep</b> tiap menu.</li>' +
          '<li>Isi <b>Menu &amp; harga</b>.</li>' +
          '<li>Baru mulai <b>Catat penjualan</b>.</li>' +
        '</ol>' +
        '<div class="pn-note">Urutan ini mencegah status BELUM ADA RESEP dan ISI HARGA JUAL muncul di semua menu.</div>'
    },
    {
      id: "menu", judul: "Panduan tiap menu",
      html:
        '<p>Pola yang sama di semua halaman: <b>Tambah</b>, \u270e (ubah), \u00d7 / <b>Hapus</b>, <b>Simpan data</b>. Tabel menampilkan 10 baris; pakai <b>Muat lainnya</b> atau <b>Cari</b>.</p>' +
        '<h3>Ringkasan</h3><p>Pemasukan, pengeluaran, laba kotor, gaji, laba bersih, alarm, dan grafik. Di awal bulan angka bisa minus karena gaji dihitung sebulan penuh. Ini normal.</p>' +
        '<h3>Transaksi</h3><p>Isi tanggal, jenis, kategori, keterangan, metode bayar, dan jumlah <b>tanpa titik</b>. Jangan catat gaji di sini. Uang masuk dari penjualan juga dicatat di sini sebagai <b>Pemasukan</b>.</p>' +
        '<h3>Stok &amp; opname</h3><p>Isi kode unik, satuan, harga/isi kemasan, stok awal, dan stok minimum. Hasil hitungan fisik diisi di kolom <b>Stok fisik (opname)</b> lewat tombol ✎. Selisihnya dicatat di Mutasi stok dengan keterangan "Penyesuaian opname".</p>' +
        '<h3>Mutasi stok</h3><p>Catat <b>Masuk</b> atau <b>Keluar</b> dalam satuan dasar (gram, ml, pcs): belanja masuk, barang rusak/terbuang, dan penyesuaian opname.</p>' +
        '<h3>Catat penjualan</h3>' +
        '<p>Tombol <b>Catat penjualan</b> ada di halaman <b>Mutasi stok</b>.</p>' +
        '<ol><li>Pilih tanggal dan menu yang terjual.</li><li>Isi jumlah porsi.</li><li>Klik <b>Simpan penjualan</b>. Bahan sesuai resep otomatis berkurang lewat mutasi Keluar.</li></ol>' +
        '<div class="pn-note">Catat penjualan hanya mengurangi stok. Uang masuknya tetap dicatat di <b>Transaksi</b> sebagai Pemasukan. Menu harus sudah punya resep.</div>' +
        '<h3>Gramasi &amp; resep</h3><p>Satu baris = satu bahan untuk satu menu, berisi takaran per porsi.</p>' +
        '<h3>Menu &amp; harga</h3><p>Isi nama, kategori, target margin, dan harga jual. Status menu dijelaskan di bagian "Arti status &amp; alarm".</p>' +
        '<h3>Karyawan</h3><p>Data karyawan dan <b>ID karyawan</b>. ID yang sudah dipakai tidak boleh diubah.</p>' +
        '<h3>Absensi</h3><p>Catat <b>hanya</b> izin, sakit, dan alpa. Hari hadir tidak perlu dicatat.</p>' +
        '<h3>Gaji karyawan</h3><p>Dihitung otomatis dan <b>tidak bisa diketik</b>. Jika janggal, cek Absensi.</p>' +
        '<h3>Pengaturan</h3><p>Ubah <b>hanya dengan izin pusat</b>. Ekspor Excel dulu, lalu isi potongan desimal (<code>0.5</code> = 50%, <code>1</code> = 100%).</p>' +
        '<h3>Panduan</h3><p>Halaman ini. Bisa juga dibuka lewat kartu "Butuh panduan?" di sidebar.</p>'
    },
    {
      id: "status", judul: "Arti status & alarm",
      html:
        '<h3>Stok barang (halaman Stok &amp; opname)</h3>' +
        '<div class="pn-scroll"><table>' +
        '<tr><th>Status</th><th>Artinya</th><th>Yang dilakukan</th></tr>' +
        '<tr><td><span class="pn-tag">AMAN</span></td><td>Stok di atas minimum</td><td>Tidak ada</td></tr>' +
        '<tr><td><span class="pn-tag mid">MENIPIS</span></td><td>Stok sama dengan atau di bawah minimum</td><td>Masukkan ke daftar belanja</td></tr>' +
        '<tr><td><span class="pn-tag bad">HABIS</span></td><td>Stok nol atau kurang</td><td>Belanja segera, catat Masuk di Mutasi stok</td></tr>' +
        '</table></div>' +
        '<h3>Menu (halaman Menu &amp; harga)</h3>' +
        '<div class="pn-scroll"><table>' +
        '<tr><th>Status</th><th>Artinya</th><th>Yang dilakukan</th></tr>' +
        '<tr><td><span class="pn-tag">OK</span></td><td>Menu siap dijual dan sehat</td><td>Tidak ada</td></tr>' +
        '<tr><td><span class="pn-tag mid">BELUM ADA RESEP</span></td><td>Menu belum punya gramasi</td><td>Isi di Gramasi &amp; resep</td></tr>' +
        '<tr><td><span class="pn-tag mid">ISI HARGA JUAL</span></td><td>Harga jual aktual kosong</td><td>Isi di Menu &amp; harga</td></tr>' +
        '<tr><td><span class="pn-tag mid">MARGIN KURANG</span></td><td>Margin aktual di bawah target margin</td><td>Naikkan harga (lihat Harga Rekomendasi) atau cek takaran dan harga bahan</td></tr>' +
        '<tr><td><span class="pn-tag mid">STOK KRITIS</span></td><td>Porsi yang bisa dibuat dari stok kurang dari batas di Pengaturan</td><td>Belanja bahan menu itu</td></tr>' +
        '<tr><td><span class="pn-tag bad">STOK HABIS</span></td><td>Porsi tersedia 0</td><td>Belanja segera, catat Masuk di Mutasi stok</td></tr>' +
        '</table></div>'
    },
    {
      id: "contoh", judul: "Contoh pengisian",
      html:
        '<ul>' +
          '<li><b>Gramasi:</b> Nasi goreng = beras 150 gram, telur 1 pcs, kecap 10 ml (satu baris per bahan).</li>' +
          '<li><b>Opname:</b> stok sistem 500 g, hitungan fisik 450 g \u2192 catat <b>Keluar 50 g</b>, keterangan "Penyesuaian opname".</li>' +
          '<li><b>Uang:</b> tulis <code>15000</code>, bukan <code>15.000</code>.</li>' +
          '<li><b>Belanja:</b> beli telur 30 pcs \u2192 <b>Masuk 30 pcs</b> di Mutasi stok, dan pengeluarannya di Transaksi.</li>' +
        '</ul>'
    },
    {
      id: "rumus", judul: "Cara perhitungan",
      html:
        '<ul>' +
          '<li><b>Laba kotor</b> = pemasukan \u2212 pengeluaran (belum termasuk gaji).</li>' +
          '<li><b>Laba bersih</b> = laba kotor \u2212 gaji bersih seluruh karyawan.</li>' +
          '<li><b>Stok sistem</b> = stok awal + mutasi Masuk \u2212 mutasi Keluar.</li>' +
          '<li><b>Harga per satuan</b> = harga kemasan \u00f7 isi kemasan.</li>' +
          '<li><b>HPP per porsi</b> = jumlah (takaran \u00d7 harga per satuan) semua bahan di resep.</li>' +
          '<li><b>Harga rekomendasi</b> = HPP \u00f7 (1 \u2212 target margin), dibulatkan ke atas sesuai Pengaturan.</li>' +
          '<li><b>Gaji bersih</b> = gaji pokok + tunjangan (hari hadir \u00d7 tunjangan per hari) \u2212 potongan.</li>' +
          '<li><b>Hari hadir</b> = hari kerja \u2212 izin \u2212 sakit \u2212 alpa.</li>' +
          '<li><b>Potongan</b> = gaji harian \u00d7 jumlah izin/sakit/alpa \u00d7 persen potongan di Pengaturan.</li>' +
        '</ul>'
    },
    {
      id: "excel", judul: "Data Excel (cadangan & pemindahan)",
      html:
        '<h3>Ekspor</h3>' +
        '<ul><li>Lakukan tiap tutup kedai, pilih tahun/bulan berjalan.</li>' +
        '<li>Pindahkan file dari <code>Downloads</code> ke folder cadangan atau Drive, beri tanggal pada nama file.</li></ul>' +
        '<h3>Impor</h3>' +
        '<ul><li>Ekspor data aktif dulu.</li><li>Impor <b>menimpa</b> data lama pada sheet yang berisi.</li></ul>' +
        '<h3>Edit di Excel</h3>' +
        '<ul><li>Jaga nama sheet dan kolom.</li><li>Format kolom Tanggal sebagai Text (<code>YYYY-MM-DD</code>) agar tidak mundur sehari.</li></ul>'
    },
    {
      id: "sop", judul: "Jadwal SOP",
      html:
        '<div class="pn-scroll"><table>' +
        '<tr><th>Waktu</th><th>Yang dilakukan</th></tr>' +
        '<tr><td><b>Buka kedai</b></td><td>Buka dashboard, cek alarm stok/menu, siapkan daftar belanja</td></tr>' +
        '<tr><td><b>Operasional</b></td><td>Catat barang masuk, penjualan (Catat penjualan di Mutasi stok + Pemasukan di Transaksi), pengeluaran, dan absensi</td></tr>' +
        '<tr><td><b>Tutup kedai</b></td><td>Rekap penjualan, pastikan semua tercatat, cocokkan tunai/QRIS, catat pemakaian/rusak/terbuang, lalu Ekspor Excel</td></tr>' +
        '<tr><td><b>Mingguan</b></td><td>Stok opname semua barang + penyesuaian selisih, cek menu MARGIN KURANG</td></tr>' +
        '<tr><td><b>Akhir bulan</b></td><td>Lengkapi absensi, cek Gaji &amp; Ringkasan, Ekspor Excel lalu kirim ke pusat</td></tr>' +
        '</table></div>'
    },
    {
      id: "aman", judul: "Keamanan data",
      html:
        '<ul>' +
          '<li>Kunci komputer saat ditinggal.</li>' +
          '<li>Tetapkan <b>satu komputer utama</b> (tidak ada sinkronisasi otomatis).</li>' +
          '<li>Jangan ubah kode barang, nama menu, atau ID karyawan yang sudah dipakai.</li>' +
          '<li>Jangan bagikan file data ke luar kedai.</li>' +
        '</ul>'
    },
    {
      id: "kendala", judul: "Kendala cepat",
      html:
        '<div class="pn-scroll"><table>' +
        '<tr><th>Masalah</th><th>Solusi</th></tr>' +
        '<tr><td>Data tidak terlihat</td><td>Cek bulan/tahun yang dipilih</td></tr>' +
        '<tr><td>Tanggal kemarin (dini hari)</td><td>Ubah manual (tanggal berganti pukul 07.00 WIB)</td></tr>' +
        '<tr><td>Impor/Ekspor gagal</td><td>Cek internet, lalu muat ulang</td></tr>' +
        '<tr><td>Data hilang / kembali ke contoh</td><td>Pakai browser dan profil semula, atau impor cadangan terakhir</td></tr>' +
        '<tr><td>Stok tidak berkurang</td><td>Catat lewat Catat penjualan (penjualan lama: mutasi Keluar manual)</td></tr>' +
        '<tr><td>Muncul "Menu ini belum punya resep"</td><td>Isi bahan dan takaran menu itu di Gramasi &amp; resep</td></tr>' +
        '<tr><td>Porsi 0 / stok kurang</td><td>Cek resep, stok opname, dan catat belanja masuk</td></tr>' +
        '<tr><td>Gelap/Terang atau ukuran huruf tidak berubah</td><td>Muat ulang halaman (F5), coba lagi</td></tr>' +
        '<tr><td>Ringkasan minus di awal bulan</td><td>Normal, gaji dihitung sebulan penuh</td></tr>' +
        '<tr><td>Absensi terisi tapi Gaji tidak berubah</td><td>Cek bulan/tahun dan ID karyawan</td></tr>' +
        '</table></div>'
    },
    {
      id: "salah", judul: "Salah input? Cara memperbaiki",
      html:
        '<ul>' +
          '<li><b>Transaksi atau mutasi salah:</b> klik \u270e untuk ubah, atau \u00d7 / Hapus lalu input ulang. Setelah itu cek Ringkasan.</li>' +
          '<li><b>Penjualan salah:</b> di Mutasi stok, hapus baris berketerangan "Penjualan: nama menu \u00d7jumlah" (satu baris per bahan), lalu catat ulang. Jangan lupa cek juga Pemasukan di Transaksi.</li>' +
          '<li><b>File Excel tertimpa / salah impor:</b> impor cadangan terakhir yang benar, lalu input ulang transaksi sesudah tanggal cadangan itu.</li>' +
        '</ul>'
    },
    {
      id: "kontak", judul: "Kontak bantuan",
      html:
        '<p>Hubungi pusat jika kendala tidak teratasi, atau sebelum mengubah Pengaturan.</p>' +
        '<ul>' +
          '<li>Nama: <b>[isi nama PIC pusat]</b></li>' +
          '<li>WhatsApp/telepon: <b>[isi nomor]</b></li>' +
          '<li>Jam layanan: <b>[isi jam]</b></li>' +
        '</ul>'
    },
    {
      id: "istilah", judul: "Istilah",
      html:
        '<ul>' +
          '<li><b>Opname:</b> menghitung stok fisik dan mencocokkannya dengan data sistem.</li>' +
          '<li><b>Mutasi stok:</b> pergerakan stok masuk atau keluar.</li>' +
          '<li><b>Gramasi:</b> takaran bahan per porsi menu.</li>' +
          '<li><b>Satuan dasar:</b> satuan terkecil stok (gram, ml, pcs).</li>' +
          '<li><b>Margin:</b> selisih harga jual dan biaya bahan, dalam persen.</li>' +
          '<li><b>Laba kotor:</b> pemasukan dikurangi pengeluaran/biaya bahan. <b>Laba bersih:</b> laba kotor dikurangi gaji.</li>' +
        '</ul>'
    }
  ];

  var CHEAT = [
    ["Buka", "buka dashboard dan cek alarm."],
    ["Jual", "catat penjualan lewat Catat penjualan (Mutasi stok), lalu catat pemasukannya di Transaksi."],
    ["Belanja", "catat barang masuk (Mutasi stok) dan pengeluaran (Transaksi)."],
    ["Absensi", "catat izin/sakit/alpa bila ada."],
    ["Tutup", "cocokkan kas, catat barang rusak/terbuang, Ekspor Excel."]
  ];

  /* ------------------------------------------------------------
     RENDER (tidak perlu diubah)
     ------------------------------------------------------------ */
  function render(root) {

  var html = '';

  html += '<div class="pn-daily"><h2>Rutinitas harian</h2><ol>' +
          CHEAT.map(function (c) { return '<li><b>' + c[0] + ':</b> ' + c[1] + '</li>'; }).join('') +
          '</ol></div>';

  html += '<div class="pn-tools">' +
          '<input type="search" id="pn-cari" placeholder="Cari di panduan, mis. opname, gaji, impor" aria-label="Cari di panduan">' +
          '<button type="button" class="pn-btn" id="pn-buka">Buka semua</button>' +
          '<button type="button" class="pn-btn" id="pn-tutup">Tutup semua</button>' +
          '<button type="button" class="pn-btn" id="pn-cetak">Cetak</button>' +
          '</div>';

  html += '<nav class="pn-chips" aria-label="Lompat ke bagian">' +
          PANDUAN.map(function (p) { return '<a href="#pn-' + p.id + '" data-id="' + p.id + '">' + p.judul + '</a>'; }).join('') +
          '</nav>';

  html += PANDUAN.map(function (p) {
    return '<details class="pn-sec" id="pn-' + p.id + '"' + (p.buka ? ' open' : '') + '>' +
           '<summary>' + p.judul + '</summary><div class="pn-body">' + p.html + '</div></details>';
  }).join('');

  html += '<div class="pn-empty" id="pn-kosong">Tidak ada hasil. Coba kata lain, atau hubungi pusat.</div>';
  root.innerHTML = html;

  var secs = Array.prototype.slice.call(root.querySelectorAll('.pn-sec'));
  var chips = Array.prototype.slice.call(root.querySelectorAll('.pn-chips a'));
  var cari = root.querySelector('#pn-cari');
  var kosong = root.querySelector('#pn-kosong');
  var awal = secs.map(function (s) { return s.open; });

  function filter() {
    var q = cari.value.trim().toLowerCase();
    var ada = 0;
    secs.forEach(function (s, i) {
      var cocok = !q || s.textContent.toLowerCase().indexOf(q) !== -1;
      s.style.display = cocok ? '' : 'none';
      chips[i].style.display = cocok ? '' : 'none';
      if (cocok) ada++;
      if (q) { s.open = cocok; } else { s.open = awal[i]; }
    });
    kosong.style.display = ada ? 'none' : 'block';
  }
  cari.addEventListener('input', filter);

  root.querySelector('#pn-buka').addEventListener('click', function () {
    secs.forEach(function (s) { s.open = true; });
  });
  root.querySelector('#pn-tutup').addEventListener('click', function () {
    secs.forEach(function (s) { s.open = false; });
  });
  root.querySelector('#pn-cetak').addEventListener('click', function () {
    secs.forEach(function (s) { s.open = true; });
    window.print();
  });

  /* Klik chip: buka bagian lalu gulir (tanpa mengubah URL, aman untuk file lokal) */
  chips.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var s = document.getElementById('pn-' + a.getAttribute('data-id'));
      s.open = true;
      s.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  }

  function ensure() {
    var r = document.getElementById("panduan-root");
    if (r && !r.dataset.ready) { r.dataset.ready = "1"; render(r); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ensure);
  else ensure();
  new MutationObserver(ensure).observe(document.documentElement, { childList: true, subtree: true });
})();
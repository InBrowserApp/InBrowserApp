## Periksa file perakitan PCB sebelum memesan

Buka daftar komponen PCB (BOM) beserta daftar penempatan komponen (CPL) yang sesuai, yang juga disebut file pick-and-place atau centroid. Alat ini mencocokkan kode referensi komponen seperti `R1`, `C12`, dan `U3`. Hasilnya menunjukkan kode yang hanya ada di salah satu file, menandai kode ganda di tiap file, serta memeriksa apakah baris penempatan berisi koordinat X dan Y dalam bentuk angka.

Gunakan file hasil ekspor dari revisi PCB yang sama dan untuk set komponen yang akan Anda rakit. File dibaca langsung di browser pada perangkat Anda.

## Baca hasil perbandingan

- **Tidak ada di CPL** berarti BOM memuat komponen yang baris penempatannya tidak ditemukan. Periksa apakah footprint dikecualikan saat mengekspor posisi atau apakah kode referensinya berubah.
- **Tidak ada di BOM** berarti ada baris penempatan tanpa entri komponen yang sesuai. Periksa apakah kedua file berasal dari revisi desain dan varian perakitan yang sama.
- **Kode referensi ganda** berarti kode yang sama muncul lebih dari sekali dalam satu file. Gunakan nomor baris pada hasil untuk menemukan entri yang berulang, termasuk pengulangan dalam satu baris BOM yang memuat beberapa komponen.
- **Koordinat X/Y kosong atau tidak valid** berarti salah satu koordinat pada baris penempatan kosong atau tidak dapat dibaca. Nilai nol dan negatif tetap valid jika menggunakan titik asal penempatan PCB Anda.

Titik uji, penanda fidusial, atau komponen bertanda DNP (jangan dipasang) bisa saja sengaja hanya dicantumkan di satu file. Gunakan hasil perbandingan untuk memilih perbedaan yang perlu diperbaiki. Periksa rotasi, sisi PCB, dan nomor komponen di editor PCB atau melalui layanan perakitan.

## Siapkan file ekspor BOM dan penempatan

Pilih file CSV, TSV, atau XLSX. Untuk CPL, Anda juga dapat menggunakan file posisi teks dari KiCad. Judul kolom yang umum meliputi `Designator`, `Reference`, dan `Ref` untuk kode referensi, serta `Mid X` / `Mid Y` atau `PosX` / `PosY` untuk koordinat penempatan. Untuk file XLSX, alat ini menggunakan lembar kerja pertama yang memiliki kolom yang diperlukan.

Satu sel BOM seperti `R1, R2, R3` dihitung sebagai tiga kode referensi. Pilih tabel penempatan yang berisi satu kode per baris. Coba file contoh untuk melihat bagaimana baris BOM yang dikelompokkan, entri penempatan yang berulang, dan koordinat yang tidak lengkap muncul dalam hasil.

[Persyaratan file pick-and-place dari JLCPCB](https://jlcpcb.com/help/article/pick-place-file-for-pcb-assembly) · [Dokumentasi ekspor di editor PCB KiCad](https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html)

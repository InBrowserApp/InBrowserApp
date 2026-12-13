## Ekspor lembar kerja ke format portabel

Buka file lokal .xlsx, .xlsm, .xltx, atau .xltm, .numbers atau letakkan di pengekspor. Pilih lembar kerja berdasarkan nama aslinya, termasuk lembar kerja tersembunyi, lalu pilih CSV, TSV, JSON, atau Markdown. Pratinjau hasilnya, salin, atau unduh file UTF-8 yang diberi nama sesuai buku kerja dan lembar kerja. Mengganti atau menutup file membatalkan pekerjaan yang belum selesai dan menghapus hasil sebelumnya yang tersedia untuk diunduh. Penampil Lembar Bentang juga menyediakan tindakan Ekspor lembar kerja untuk lembar saat ini.

Rentang sel default adalah persegi panjang terkecil yang memuat nilai tersimpan atau rumus. Sel dan baris kosong di dalam persegi panjang tersebut tetap disertakan dalam hasil. Anda dapat memasukkan rentang lain, seperti A1:D20, lalu memilih Terapkan rentang. Lembar kosong menghasilkan file teks kosong atau larik JSON kosong, kecuali jika Anda memilih rentang secara eksplisit.

## Ubah Apple Numbers menjadi CSV

Buka arsip `.numbers` tanpa enkripsi dari Numbers 3 atau lebih baru. Setiap tabel muncul terpisah dengan nama lembar dan tabelnya. Misalnya, lembar Budget dengan tabel Income dan Expenses menghasilkan dua file CSV saat semua tabel diunduh sebagai ZIP. Untuk menyalin satu tabel, pilih dalam daftar dan biarkan CSV terpilih. Anda juga dapat memasukkan rentang yang lebih kecil seperti `A1:D20`.

Tanggal berformat menyertakan waktu. Durasi dinyatakan dalam hari, sehingga 12 jam adalah 0.5. Rumus menggunakan hasil tersimpan. CSV tidak menyertakan tata letak, bagan, dan gaya asli. Untuk menyimpan beberapa tabel bersama dalam buku kerja, gunakan [konverter Numbers ke Excel](../numbers-to-xlsx-converter/).

## Ekspor semua lembar Excel ke CSV dalam satu ZIP

Buka buku kerja yang berisi beberapa lembar kerja, lalu pilih **Unduh semua lembar sebagai CSV (ZIP)**. ZIP berisi satu file CSV per lembar kerja, dengan nama file sesuai nama tab. Misalnya, buku kerja dengan tab January dan February menghasilkan `January.csv` dan `February.csv` dalam satu unduhan. Karakter yang tidak dapat digunakan dalam nama file akan diganti, dan nama yang bentrok akan diberi nomor.

Arsip juga mencakup lembar kerja yang tersembunyi dan kosong. Setiap file CSV menggunakan rentang data default lembar kerjanya, dengan nilai sel berformat dan teks UTF-8. Untuk mengekspor hanya sebagian dari satu lembar, atau memilih format maupun mode nilai lain, gunakan opsi ekspor untuk lembar kerja tersebut.

## Pilih cara nilai dan header ditampilkan

Teks berformat mengikuti format angka yang didukung, mempertahankan tanggal yang ditampilkan dan format angka dengan nol di awal jika tersedia. Format yang bergantung pada lokal dapat berbeda dari Excel. Nilai tersimpan mempertahankan angka dan boolean; tanggal tetap berupa nomor seri buku kerja tanpa diberi zona waktu. Sel teks mempertahankan teksnya dalam kedua mode. Rumus menggunakan hasil tersimpan tanpa dihitung ulang. Jika hasil tersimpan tidak tersedia, sel menjadi kosong dan pemberitahuan muncul di antarmuka. Kesalahan lembar bentang tetap berupa string yang dapat dibaca seperti #DIV/0!.

Impor kolom sebagai teks untuk mempertahankan ID seperti `00123` atau string yang dimulai dengan `=`. CSV dan TSV mengapit bidang yang berisi pemisah, tanda kutip, atau baris baru dengan tanda kutip. JSON berupa larik yang berisi larik untuk setiap baris: baris pertama tetap menjadi data, header yang sama atau kosong tidak menjadi kunci objek, dan sel kosong menggunakan null. Markdown dapat memperlakukan baris pertama sebagai header atau menambahkan header kosong di atas semua baris data. Tanda baca Markdown, HTML, garis vertikal, dan baris baru dalam sel di-escape atau direpresentasikan dengan aman. Unduhan menggunakan UTF-8 tanpa penanda urutan byte; pilih UTF-8 saat mengimpor ke aplikasi lain.

## Pemrosesan lokal dan kompatibilitas

Buku kerja Anda tetap berada di browser ini dan tidak diunggah atau disimpan oleh alat ini. Makro, skrip, dan koneksi data eksternal tidak dijalankan atau diperbarui. Baris dan kolom tersembunyi disertakan dalam rentang yang dipilih. Sel gabungan tidak diperluas menjadi nilai berulang. Bagan, gambar, komentar, dan gaya buku kerja tidak disertakan dalam format teks ini.

Buku kerja yang terenkripsi, rusak, atau tidak didukung akan menampilkan pesan kesalahan yang jelas. Ekspor data dalam jumlah besar dapat melebihi kapasitas memori browser. Alat ini mengekspor data tersimpan; alat ini tidak mengedit buku kerja atau menjamin bahwa aplikasi lembar bentang lain akan menafsirkan bidang teks biasa dengan cara yang sama.

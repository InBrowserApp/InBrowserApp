## Cara mengekspor papan Trello ke CSV

Buka menu papan di Trello, pilih **Cetak, ekspor, dan bagikan**, lalu ekspor dalam format JSON. Simpan file dan buka di sini. Periksa pratinjau, lalu unduh CSV. Jika Anda memiliki ZIP berisi seluruh ruang kerja, ekstrak dahulu file JSON untuk satu papan.

Menurut [panduan ekspor Trello](https://support.atlassian.com/trello/docs/exporting-data-from-trello/), anggota papan dapat mengekspor data dalam format JSON. Fitur ekspor CSV bawaan Trello memerlukan ruang kerja dengan paket Premium. Alat ini membaca file di perangkat Anda tanpa terhubung ke akun Anda.

## Apa isi setiap baris?

Setiap baris mewakili satu kartu sesuai urutan dalam file. Misalnya, kartu di daftar Review yang ditugaskan kepada Ana dan Sam tetap berada dalam satu baris. Nama kedua anggota berada dalam satu sel dan dipisahkan dengan titik koma. Daftar dan anggota dicocokkan berdasarkan ID. Jika tidak ditemukan kecocokan, ID tetap ditampilkan. Untuk label tanpa nama, warna label ditampilkan jika tersedia.

Judul kolom CSV menggunakan bahasa Inggris. File memuat deskripsi, ID kartu, tautan, tanggal mulai dan jatuh tempo, status penyelesaian tugas yang memiliki tanggal jatuh tempo, serta aktivitas terakhir. Tanggal tetap menggunakan zona waktu asal. Kartu yang diarsipkan juga disertakan. Untuk mengecualikan kartu yang diarsipkan dan kartu dalam daftar yang diarsipkan, terapkan filter secara terpisah pada kolom `Card archived` dan `List archived`.

## Sebelum membagikan lembar kerja

Alat ini melewati kartu tanpa nama yang valid. Komentar, lampiran, kolom khusus, dan butir daftar periksa tidak disertakan. CSV ditujukan untuk pelaporan dan tidak bisa digunakan untuk memulihkan papan. Tanda petik tunggal ditambahkan di awal teks yang mungkin dibaca sebagai rumus oleh aplikasi lembar kerja.

Sebelum membagikan hasilnya, periksa deskripsi pribadi dan nama anggota di [editor CSV](../csv-editor/) atau [hapus kolom yang berisi data sensitif](../csv-column-redactor/). Untuk membuat buku kerja Excel, [ubah CSV menjadi XLSX](../csv-to-xlsx-converter/).

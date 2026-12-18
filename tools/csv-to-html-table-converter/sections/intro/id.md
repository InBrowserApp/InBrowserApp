## Ubah sel spreadsheet menjadi tabel HTML

Salin rentang dari Excel atau Google Sheets dan tempel di sini. Anda juga dapat membuka file CSV atau TSV UTF-8. Sel spreadsheet biasanya menggunakan tab. Jika pratinjau memisahkan nilai di tempat yang salah, pilih pemisah secara manual. Koma, tab, titik koma, dan garis vertikal didukung.

Misalnya, rekaman CSV `001,"Tea, green",4` memiliki tiga bidang. Tanda kutip menjaga koma di bidang kedua. Nol di awal `001` tetap utuh. Gunakan dua tanda kutip ganda untuk tanda kutip literal di dalam bidang yang dikutip. Baris kosong dilewati, tetapi sel kosong dihitung. Setiap rekaman harus memiliki jumlah bidang yang sama. Untuk memperbaiki bidang yang hilang, gunakan [editor CSV](/id/tools/csv-editor/).

## Buat header yang bermakna

Gunakan baris pertama untuk nama kolom dan kolom pertama untuk label baris saat label itu mengidentifikasi isi baris. Konverter menambahkan `scope="col"` atau `scope="row"` pada sel `<th>` yang sesuai. `<caption>` singkat dapat mengidentifikasi tabel bagi pengguna pembaca layar, misalnya “Harga kafe dalam euro”. Lihat [panduan W3C untuk tabel dengan dua header](https://www.w3.org/WAI/tutorials/tables/two-headers/).

## Salin kode atau simpan halaman

**Salin HTML** hanya menyalin tabel untuk situs web atau CMS. **Unduh HTML** menyimpan halaman UTF-8 lengkap. Pratinjau menggunakan gaya situs. Tabel yang dihasilkan tidak memiliki gaya bawaan, sehingga dapat mewarisi CSS halaman Anda. Pemisah baris dalam kutipan menjadi `<br>`, dan teks seperti `<b>` di-escape alih-alih ditafsirkan sebagai markup.

Konversi berjalan di browser Anda. Batas masukan adalah 64 KiB, 2.000 sel, dan 50 kolom. Untuk README GitHub, coba [editor tabel Markdown](/id/tools/markdown-table-editor/).

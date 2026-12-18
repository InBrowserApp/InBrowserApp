## Tukar sel hamparan kepada jadual HTML

Salin julat daripada Excel atau Google Sheets dan tampal di sini. Anda juga boleh membuka fail CSV atau TSV UTF-8. Sel hamparan biasanya menggunakan tab. Jika pratonton memisahkan nilai pada tempat yang salah, pilih pemisah secara manual. Koma, tab, titik koma dan palang menegak disokong.

Contohnya, rekod CSV `001,"Tea, green",4` mempunyai tiga medan. Tanda petikan mengekalkan koma dalam medan kedua. Sifar di awal `001` kekal. Gunakan dua tanda petikan berganda untuk tanda petikan literal dalam medan berpetik. Baris kosong dilangkau, tetapi sel kosong dikira. Setiap rekod memerlukan bilangan medan yang sama. Untuk membetulkan medan yang tiada, gunakan [editor CSV](/ms/tools/csv-editor/).

## Jadikan pengepala bermakna

Gunakan baris pertama untuk nama lajur dan lajur pertama untuk label baris apabila ia mengenal pasti baki setiap baris. Penukar menambah `scope="col"` atau `scope="row"` pada sel `<th>` yang sepadan. `<caption>` ringkas boleh mengenal pasti jadual untuk pengguna pembaca skrin, contohnya “Harga kafe dalam euro”. Lihat [panduan W3C untuk jadual dengan dua pengepala](https://www.w3.org/WAI/tutorials/tables/two-headers/).

## Salin kod atau simpan halaman

**Salin HTML** menyalin jadual sahaja untuk laman web atau CMS. **Muat turun HTML** menyimpan halaman UTF-8 lengkap. Pratonton menggunakan gaya tapak. Jadual yang dijana tiada gaya terbina dalam, jadi ia boleh mewarisi CSS halaman anda. Pemisah baris dalam petikan menjadi `<br>`, dan teks seperti `<b>` diescapekan dan bukannya ditafsirkan sebagai penanda.

Penukaran berjalan dalam pelayar anda. Had input ialah 64 KiB, 2,000 sel dan 50 lajur. Untuk README GitHub, cuba [editor jadual Markdown](/ms/tools/markdown-table-editor/).

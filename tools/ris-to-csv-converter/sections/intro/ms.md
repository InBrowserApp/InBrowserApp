## Cara membuka fail RIS dalam Excel

Eksport rujukan daripada pangkalan data penyelidikan atau pengurus rujukan seperti Zotero atau EndNote. Pilih RIS dan sertakan abstrak serta kata kunci jika diperlukan untuk penyaringan. Lepaskan fail UTF-8 di sini, semak pratonton dan muat turun CSV. Dalam Excel atau Google Sheets, import sebagai fail dipisahkan koma. Tetapkan lajur pengecam dan tarikh sebagai teks untuk mengekalkan sifar di hadapan serta tarikh asal.

Setiap rujukan menjadi satu baris, termasuk pendua. Penukar berjalan secara setempat dan tidak mencari metadata yang hilang. Had fail ialah 10 MiB dan had jadual ialah satu juta sel.

## Apakah maksud pengepala lajur?

CSV mengekalkan tag RIS dua aksara asal sebagai pengepala. Rekod bermula dengan `TY` (jenis) dan berakhir dengan `ER`; `ER` menandakan sempadan dan tiada lajur. Medan lazim termasuk `TI` untuk tajuk, `AU` pengarang, `PY` tarikh penerbitan, `DO` DOI, `AB` abstrak dan `KW` kata kunci.

Contohnya dua baris `AU` yang mengandungi **Lee, Kim** dan **Costa, Ana** menjadi **Lee, Kim | Costa, Ana** dalam satu sel. Baris sambungan digabungkan dengan ruang. Medan yang tiada dibiarkan kosong. Tag alternatif seperti `TI` dan `T1` kekal sebagai lajur berasingan walaupun pratonton menunjukkan kedua-duanya sebagai tajuk. Apostrof di hadapan melindungi teks yang mungkin dibaca hamparan sebagai formula.

## Menyediakan tinjauan literatur

Susun hamparan mengikut tahun atau tambah lajur keputusan penyertaan dan nota. Simpan fail RIS sebagai pustaka rujukan asal. Untuk BibTeX atau petikan berformat, gunakan [Penukar Bibliografi](/ms/tools/bibliography-converter/). Untuk menyemak DOI berulang sebelum penyaringan, cuba [Pembuang Pendua CSV](/ms/tools/csv-duplicate-remover/).

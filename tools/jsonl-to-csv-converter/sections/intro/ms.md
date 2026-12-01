## Tukar JSON Lines kepada CSV

Tampal data JSON Lines (JSONL atau NDJSON) atau buka fail UTF-8 daripada peranti anda. Masukkan satu objek JSON pada setiap baris. Pilih pemisah, tekan **Tukar kepada CSV**, kemudian salin atau muat turun hasil untuk digunakan dalam Excel, Google Sheets atau alat pengurusan data yang lain. Penukaran dijalankan dalam pelayar anda.

## Cara rekod menjadi baris CSV

Setiap objek menghasilkan satu baris. Kekunci daripada semua rekod menjadi tajuk lajur mengikut susunan kemunculan pertama. Medan yang baru muncul pada baris kemudian turut mendapat lajur sendiri. Medan yang tiada dan nilai JSON `null` menghasilkan sel kosong. Baris kosong dilangkau. Objek dan tatasusunan bersarang disimpan dalam satu sel sebagai JSON supaya boleh dibaca semula sebagai data berstruktur.

Contohnya, rekod pertama mempunyai medan `id` dan `status`, manakala rekod kedua mempunyai `id` dan `tags`. Hasilnya mempunyai tiga lajur, iaitu `id`, `status` dan `tags`. Sel `tags` pada baris pertama kosong. Pada baris kedua, sel `status` kosong dan seluruh tatasusunan `["beta","mobile"]` boleh disimpan bersama dalam sel `tags`.

## Buka CSV dalam hamparan

Gunakan koma untuk CSV standard, koma bernoktah jika diperlukan oleh tetapan import atau tab jika anda mahukan data yang dipisahkan dengan tab. Apabila membuka data daripada sumber yang belum dipercayai dalam hamparan, biarkan pilihan untuk menjadikan formula sebagai teks dihidupkan. Pilihan ini menambah tanda petik tunggal pada awal sel teks dan tajuk lajur yang mungkin ditafsirkan sebagai formula. Matikannya jika sistem penerima memerlukan teks asal.

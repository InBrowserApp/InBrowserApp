## Apa itu JSONL dan NDJSON?

JSON Lines (JSONL) dan JSON yang dipisahkan oleh baris baru (NDJSON) menyimpan satu nilai JSON utuh per baris. Aplikasi biasanya menulis satu objek untuk setiap entri log, peristiwa, atau baris data hasil ekspor. Array, string, angka, boolean, dan `null` juga merupakan nilai yang valid. Setiap baris berdiri sendiri, sehingga program dapat membaca atau menambahkan rekaman saat data masuk. Format ini sering digunakan untuk log terstruktur, aliran peristiwa, hasil ekspor basis data, dan set data pembelajaran mesin.

## Cara membuka dan menelusuri file JSONL

Buka atau seret file `.jsonl`, `.ndjson`, `.log`, atau file teks dari perangkat, atau tempel isinya ke kolom sumber. Penampil akan memeriksa tiap baris begitu data siap. Pilih rekaman untuk melihat JSON yang telah diformat atau menyalin teks aslinya. Pencarian mencocokkan teks pada nama dan nilai bidang sebagaimana tertulis di sumber, tanpa membedakan huruf besar dan kecil. Nomor baris tetap mengacu pada file asli saat Anda mencari atau berpindah halaman.

File dan teks yang ditempel diproses secara lokal di browser Anda.

## Cara menemukan dan memperbaiki baris NDJSON yang tidak valid

Pilih **Hanya baris bermasalah** untuk menampilkan semua baris yang gagal divalidasi. Buka detail baris untuk melihat pesan dari pengurai dan teks aslinya. Gunakan nomor baris untuk menemukan posisi yang sama di editor sumber. Rekaman yang valid tetap dapat dilihat saat Anda menelusuri kesalahan.

Penyebab umum meliputi rekaman yang tidak lengkap, kunci tanpa tanda kutip, koma di akhir, atau satu rekaman yang terpecah menjadi beberapa baris. Gunakan teks UTF-8 dan satu nilai per baris. Pemisah baris LF dan CRLF dari Windows sama-sama didukung. Baris kosong dilaporkan sebagai kesalahan, dan baris terakhir boleh diakhiri dengan pemisah baris. Validasi memeriksa sintaks JSON pada setiap baris. Rekaman boleh memiliki bidang yang berbeda dan tidak harus mengikuti JSON Schema.

## Kapan menggunakan Pemformat JSON

Gunakan [Pemformat JSON](../json-formatter/) untuk satu dokumen JSON, misalnya respons API yang telah dirapikan atau array berisi beberapa objek. Gunakan penampil ini ketika setiap baris adalah satu rekaman terpisah, tanpa koma di antara baris dan tanpa array yang membungkus seluruh rekaman.

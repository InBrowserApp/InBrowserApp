## Telusuri dokumentasi OpenAPI dari file lokal

Buka file OpenAPI dalam format YAML atau JSON, atau tempel isinya dan pilih **Lihat dokumentasi**. Penampil ini menyajikan dokumen OpenAPI 3.0 dan 3.1 sebagai referensi yang dapat ditelusuri. Gunakan alat ini untuk memeriksa kontrak API saat pengembangan, meninjau spesifikasi yang Anda terima, atau mencari tahu data apa saja yang diterima suatu endpoint. Dokumen tetap berada di browser Anda.

## Periksa data yang diterima dan dikembalikan oleh endpoint

Pilih **Gunakan contoh**, lalu pilih `GET /books/{id}`. Bagian **Parameter** menunjukkan bahwa `id` wajib dicantumkan di jalur URL. Di bagian **Respons**, buka respons `200` dan pilih `Book` untuk melihat skema yang dapat digunakan kembali. Untuk melihat operasi yang menulis data, pilih `POST /books`. Bagian **Isi permintaan** menampilkan jenis konten, skema, dan contoh yang disertakan dalam spesifikasi.

## Buka spesifikasi yang tersebar di beberapa file

Penampil mengikuti referensi di dalam dokumen, seperti `#/components/schemas/Book`. Jika referensi mengarah ke file lain atau URL, gabungkan file tersebut ke dalam satu dokumen OpenAPI, lalu buka hasilnya. Anda tetap dapat menelusuri bagian spesifikasi yang sudah ada di dalam dokumen.

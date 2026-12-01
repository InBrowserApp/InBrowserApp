## Semak dokumentasi OpenAPI daripada fail setempat

Buka fail OpenAPI dalam format YAML atau JSON, atau tampal kandungannya dan pilih **Lihat dokumentasi**. Pemapar ini menukar dokumen OpenAPI 3.0 dan 3.1 kepada rujukan yang boleh dicari. Gunakannya untuk menyemak kontrak API semasa pembangunan, meneliti spesifikasi yang dihantar kepada anda atau mengetahui medan yang diterima oleh sesuatu titik akhir. Dokumen kekal dalam pelayar anda.

## Semak perkara yang diterima dan dikembalikan oleh titik akhir

Pilih **Guna sampel**, kemudian pilih `GET /books/{id}`. Bahagian **Parameter** menunjukkan bahawa `id` ialah parameter laluan yang wajib. Di bawah **Respons**, kembangkan respons `200` dan pilih `Book` untuk menyemak skema yang boleh digunakan semula. Untuk menyemak operasi tulis, pilih `POST /books` dan lihat **Badan permintaan** untuk jenis kandungan, skema dan contoh yang disertakan dalam spesifikasi.

## Buka spesifikasi yang dibahagikan kepada beberapa fail

Pemapar ini mengikuti rujukan dalam dokumen seperti `#/components/schemas/Book`. Jika rujukan menunjuk kepada fail atau URL lain, gabungkan fail berkenaan dalam satu dokumen OpenAPI dan buka salinan tersebut. Anda masih boleh menyemak bahagian spesifikasi yang sudah tersedia.

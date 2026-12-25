## Tukar lajur kepada senarai yang dipisahkan dengan koma

Tampal satu lajur kod produk daripada Excel atau Google Sheets. Pilih **Satu item setiap baris** untuk input dan **Koma (,)** untuk output. Tiga baris `0012`, `0085` dan `0012` kini menjadi `0012,0085,0012`. Susunan item, sifar di hadapan dan item pendua dikekalkan.

Gunakan **Tukar kedudukan pemisah** untuk menukar arah penukaran tanpa menggantikan teks asal. Untuk menampal item ke dalam sel berasingan pada baris yang sama dalam hamparan, pilih tab sebagai pemisah output. Jika anda mahu menukar baris menjadi lajur dan sebaliknya untuk seluruh jadual, gunakan [Tukar Baris dan Lajur CSV](/ms/tools/csv-transposer/).

## Bagaimanakah cara memisahkan senarai jika nama mengandungi koma?

Pilih **Koma (,)** untuk input dan **Satu item setiap baris** untuk output. Senarai `"Lee, Sam",Robin` menghasilkan dua baris. Baris pertama mengandungi `Lee, Sam` dan baris kedua mengandungi `Robin`. Letakkan tanda petikan pembuka di awal medan. Jika nilai diapit tanda petikan, taip setiap tanda petikan berganda di dalamnya dua kali, seperti dalam `"Size ""M"""`.

Dalam mod satu item setiap baris, penukar membaca setiap baris sebagai teks biasa. Untuk pemisah lain, penukar mengenal pasti medan yang diapit tanda petikan dan menggabungkan baris mengikut urutan asal. Jika item dalam tanda petikan merangkumi beberapa baris, pilih pemisah output seperti koma atau tab supaya item itu kekal dalam satu medan.

## Kekalkan atau buang item kosong

Secara lalai, penukar membuang ruang di awal dan akhir setiap item serta melangkau item kosong. Untuk mengekalkan item kosong dalam `A,,C`, nyahaktifkan **Langkau item kosong**. Untuk mengekalkan inden, nyahaktifkan juga **Buang ruang di awal dan akhir setiap item**. Gunakan [Pengisih Baris Teks](/ms/tools/text-line-sorter/) untuk mengisih baris atau membuang pendua.

Jika anda menampal teks daripada sumber yang tidak dipercayai ke dalam hamparan, tetapkan format sel kepada teks biasa. Sesetengah aplikasi hamparan mentafsir nilai yang bermula dengan `=` sebagai formula.

## Impor soal spreadsheet ke Moodle

Gunakan [format Aiken](https://docs.moodle.org/en/Aiken_format) untuk soal pilihan ganda dengan satu jawaban benar. Tempel sel dari Excel atau Google Sheets beserta header, atau buka file CSV atau TSV UTF-8. Soal dan kunci jawaban tetap berada di browser ini.

1. Gunakan header persis `Question,A,B,C,Answer`. Pertahankan label pertama dan terakhir dalam bahasa Inggris. Gunakan 2 hingga 26 kolom pilihan berurutan mulai dari `A`.
2. Masukkan satu soal per baris. Isi `Answer` dengan huruf jawaban yang benar. Kosongkan pilihan yang tidak digunakan di sebelah kanan sebelum kunci jawaban.
3. Periksa pratinjau dan unduh file TXT. Di bank soal Moodle, pilih **Impor**, pilih **format Aiken**, unggah file, lalu periksa jawaban sebelum menggunakan kuis.

## Cara satu baris menjadi soal

Dengan header di atas, `Berapa 6 × 7?,42,36,,A` mengosongkan C. Moodle membaca huruf jawaban sesuai urutan dalam file, meskipun pilihan diacak kemudian.

```text
Berapa 6 × 7?
A) 42
B) 36
ANSWER: A
```

## Memperbaiki kesalahan impor umum

- Pisahkan kolom dengan koma, tab, atau titik koma. Dalam file yang dipisahkan koma, apit soal yang mengandung koma dengan tanda kutip ganda. Gunakan [Editor CSV](/id/tools/csv-editor/) untuk memeriksa kolom yang bergeser.
- Jaga setiap soal dan pilihan dalam satu baris. Moodle membaca baris yang dimulai dengan `A)` atau `B.` sebagai pilihan dan `ANSWER:` sebagai kunci. Tulis ulang soal yang dimulai demikian.
- Nomor rekaman menghitung header sebagai 1 dan melewati baris kosong. Perbaiki rekaman yang ditunjukkan untuk mengaktifkan ekspor. Gunakan GIFT atau Moodle XML untuk beberapa jawaban benar atau umpan balik.

Untuk catatan belajar dua kolom, gunakan [Pembuat Kartu Belajar](/id/tools/flashcard-maker/) untuk berlatih di browser.

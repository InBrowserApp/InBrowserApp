## Import soalan hamparan ke Moodle

Gunakan [format Aiken](https://docs.moodle.org/en/Aiken_format) untuk soalan aneka pilihan dengan satu jawapan betul. Tampal sel Excel atau Google Sheets termasuk pengepala, atau buka fail CSV atau TSV UTF-8. Soalan dan jawapan kekal dalam pelayar ini.

1. Gunakan pengepala tepat `Question,A,B,C,Answer`. Kekalkan label pertama dan terakhir dalam bahasa Inggeris. Gunakan 2 hingga 26 lajur pilihan berturutan bermula dengan `A`.
2. Masukkan satu soalan setiap baris dan huruf yang betul dalam `Answer`. Biarkan pilihan yang tidak digunakan kosong di sebelah kanan sebelum jawapan.
3. Semak pratonton dan muat turun fail TXT. Dalam bank soalan Moodle, pilih **Import**, pilih **format Aiken**, muat naik fail dan semak jawapan sebelum menggunakan kuiz.

## Cara satu baris menjadi soalan

Dengan pengepala di atas, `Berapakah 6 × 7?,42,36,,A` membiarkan C kosong. Moodle membaca huruf jawapan mengikut susunan dalam fail, walaupun pilihan dikocok kemudian.

```text
Berapakah 6 × 7?
A) 42
B) 36
ANSWER: A
```

## Baiki ralat import lazim

- Pisahkan lajur dengan koma, tab atau titik koma. Dalam fail dipisahkan koma, apit soalan yang mengandungi koma dengan tanda petikan berganda. Gunakan [Editor CSV](/ms/tools/csv-editor/) untuk memeriksa lajur yang beralih.
- Pastikan soalan dan pilihan setiap satu pada satu baris. Moodle membaca baris bermula `A)` atau `B.` sebagai pilihan dan `ANSWER:` sebagai jawapan. Tulis semula soalan yang bermula begitu.
- Nombor rekod mengira pengepala sebagai 1 dan melangkau baris kosong. Baiki rekod yang ditunjukkan untuk membolehkan eksport. Gunakan GIFT atau Moodle XML untuk berbilang jawapan betul atau maklum balas.

Untuk nota pembelajaran dua lajur, gunakan [Pembuat Kad Imbas](/ms/tools/flashcard-maker/) untuk berlatih dalam pelayar.

## Cara menghasilkan teks daripada baris CSV

Tampal julat hamparan atau buka fail CSV atau TSV UTF-8. Sertakan nama lajur pada baris pertama. Tulis mesej dan pilih lajur untuk menyisipkan pemegang tempat pada kursor. Setiap baris mengisi templat yang sama sekali mengikut urutan asal.

Contohnya, mulakan dengan jadual ini.

```csv
Name,Order
Mina,0042
Alex,0075
```

Dengan `Halo {{Name}}, pesanan anda {{Order}} sudah sedia.`, mesej pertama berbunyi **Halo Mina, pesanan anda 0042 sudah sedia.** Mesej seterusnya menggunakan Alex dan 0075. Pilih baris kosong antara notis atau satu pemisah baris untuk senarai produk. Salin hasil atau muat turun satu fail TXT.

## Cara pemegang tempat berfungsi

Nama lajur peka huruf besar kecil. Ruang di sekitar nama dibuang; ruang di dalamnya dibenarkan seperti `{{First name}}`. Pastikan pengepala unik dan elakkan kurungan berkeriting serta pemisah baris. Sel kosong tidak menyisipkan apa-apa. Nilai kekal sebagai teks, jadi sifar di hadapan terpelihara dan pemegang tempat dalam nilai tidak dikembangkan lagi.

Petik sel CSV yang mengandungi koma atau pemisah baris. Baris kosong antara rekod dilangkau. Jika lajur kelihatan salah, semak pemisah atau betulkan data dalam [Editor CSV](/ms/tools/csv-editor/).

## Cantuman mel teks biasa

Gunakan untuk peringatan, penerangan katalog atau senarai rujukan. Pemprosesan kekal dalam pelayar. Alat tidak menghantar mesej atau menjalankan kod templat. Semak output sebelum berkongsi. Untuk membuat dokumen berformat berasingan bagi setiap baris, gunakan [Pengisi Templat Word](/ms/tools/word-template-filler/).

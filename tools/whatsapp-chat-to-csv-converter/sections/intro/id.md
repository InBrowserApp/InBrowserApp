## Ekspor chat WhatsApp ke Excel atau Google Sheets

Buka percakapan di WhatsApp. Di Android, ketuk tiga titik lalu pilih **Lainnya → Ekspor chat**. Di iPhone, ketuk nama kontak atau grup lalu pilih **Ekspor Chat**. Pilih **Tanpa media** agar file lebih kecil. Simpan TXT atau ZIP dan buka di sini. Lihat [petunjuk ekspor WhatsApp](https://faq.whatsapp.com/1180414079177245/).

Periksa pratinjau dan unduh CSV. Di Excel, gunakan **Data → Dari Teks/CSV**, lalu pilih UTF-8 dan pemisah koma. Di Google Sheets, impor file CSV. Impor kolom pengirim dan pesan sebagai teks untuk mempertahankan nomor telepon dan angka nol di depan.

## Isi setiap baris

CSV menggunakan empat nama kolom tetap. Berikut contoh pesan Alex pada 14 Mei 2026 pukul 09:30.

```text
Date,Time,Sender,Message
2026-05-14,09:30,Alex,Hi!
```

Waktu tetap mengikuti waktu setempat dalam file ekspor. Pilihan urutan tanggal hanya muncul jika urutan hari dan bulan tidak dapat ditentukan dari tanggal dalam file. Misalnya, `04/05/2026` bisa berarti 4 Mei atau 5 April. Jika pilihan ini muncul, pilih format yang digunakan ponsel sebelum mengunduh CSV. Cocokkan beberapa baris pertama dengan chat asli.

Baris baru dalam pesan tetap berada dalam satu sel. Pemberitahuan sistem tanpa pengirim memiliki sel pengirim kosong. Teks yang dapat memulai rumus spreadsheet diberi apostrof di depan. Gunakan [editor CSV](../csv-editor/) untuk memeriksa baris atau [menghapus kolom](../csv-column-redactor/) sebelum berbagi.

## File apa yang dapat dikonversi?

Gunakan satu percakapan yang diekspor setiap kali. ZIP dapat berisi media, tetapi konverter hanya membaca teks chat. Referensi lampiran tetap berupa teks. Konverter tidak dapat membuka cadangan terenkripsi atau memulihkan pesan yang dihapus. Format waktu yang tidak biasa dan header pesan yang ditempel dapat memengaruhi pengelompokan baris.

Konversi berlangsung di browser. File yang diunduh dapat berisi pesan pribadi dan nomor telepon. Untuk mencari percakapan atau mencetak kutipan, buka [penampil chat WhatsApp](../whatsapp-chat-viewer/).

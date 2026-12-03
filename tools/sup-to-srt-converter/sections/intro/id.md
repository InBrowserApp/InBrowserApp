## Mengubah subtitle Blu-ray SUP atau PGS menjadi SRT dengan OCR

1. Buka file `.sup` atau `.pgs` yang diekspor terpisah dari trek subtitle Blu-ray. Alat ini membaca gambar dan kode waktunya di perangkat Anda.
2. Pilih bahasa yang digunakan dalam gambar, lalu pilih **Kenali teks**. Browser akan memuat mesin OCR dan data bahasa, lalu memproses gambar secara lokal.
3. Gunakan **Sebelumnya**, **Berikutnya**, atau **Buka subtitle** untuk memeriksa setiap gambar dan mengoreksi teksnya. Pilih **Unduh SRT** untuk menyimpan subtitle yang sudah diperiksa dengan waktu tayang asli.

## Mengapa subtitle PGS memerlukan pengenalan teks?

PGS menyimpan setiap subtitle sebagai gambar bitmap. Kata-katanya terlihat pada gambar, tetapi karakter yang akan ditulis ke file SRT harus diambil dari gambar tersebut. OCR membaca huruf dari setiap gambar. Periksa ejaan, tanda baca, dan pemisah baris, terutama pada tulisan bergaya, papan tanda, dan kredit. Jika ada subtitle yang terlewat, Anda dapat mengetiknya sendiri. Menjalankan OCR lagi akan mengisi entri kosong dan mempertahankan teks yang sudah ada.

## Bagaimana dengan waktu tayang subtitle?

Konverter mengambil waktu muncul dan hilang dari file sumber, lalu menuliskannya dalam SRT dengan ketelitian milidetik. Misalnya, gambar yang tampil dari `00:00:01,023` hingga `00:00:03,017` akan memiliki rentang waktu yang sama dalam SRT hasil ekspor. Subtitle tanpa teks atau waktu selesai dilewati. SRT menyimpan teks dan penanda waktu, sehingga posisi pada layar, warna, dan gaya huruf tidak ikut tersimpan.

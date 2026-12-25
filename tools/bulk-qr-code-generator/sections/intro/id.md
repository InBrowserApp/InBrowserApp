## Membuat kode QR dari daftar atau spreadsheet

Tempel satu tautan, nomor tiket, atau ID aset per baris. Untuk memberi nama file, salin dua kolom sekaligus dari Excel atau Google Sheets. Isi kolom pertama dengan nama file dan kolom kedua dengan konten yang akan muncul saat kode dipindai. Jangan sertakan baris judul. Karakter tab di antara kedua sel memisahkan nama file dari nilainya.

Misalnya, jika baris pertama berisi `Desk 7` dan `https://example.org/7`, file PNG pertama akan bernama `001-Desk 7.png`. Saat dipindai, kode tersebut hanya menampilkan URL. Jika Anda menempelkan satu kolom nilai saja, file akan diberi nama berupa nomor, misalnya `001.png`. Penomoran membedakan file yang namanya sama. Generator melewati baris kosong dan mengganti karakter yang tidak aman untuk nama file.

## Sebaiknya pilih PNG atau SVG?

Gambar PNG berukuran 768 × 768 piksel dan cocok untuk dokumen serta slide. Pilih SVG jika Anda ingin mengubah ukuran kode untuk dicetak agar tepinya tetap tajam. Pertahankan bingkai putih di sekeliling setiap kode. Untuk membuat lembar siap cetak dengan keterangan, gunakan alat [Buat Label Kode Batang dan QR Sekaligus](/id/tools/bulk-barcode-label-generator/).

## Periksa kode sebelum membagikannya

Kode QR yang dihasilkan bersifat statis. Browser langsung mengodekan teks yang Anda masukkan tanpa membuka tautan atau membuat pengalihan. Jika alamat yang dikodekan berubah, Anda perlu membuat gambar baru. Siapa pun yang memiliki gambar tersebut dapat membaca isinya.

Untuk membatasi penggunaan memori, Anda bisa memproses hingga 500 baris sekaligus. Tulis setiap nilai dalam satu baris tanpa karakter tab di dalamnya. Dengan tingkat koreksi kesalahan M, setiap kode dapat memuat hingga 2.331 byte. Satu karakter di luar ASCII bisa memerlukan beberapa byte dalam UTF-8. Semakin pendek nilainya, semakin renggang pola kode QR. Sebelum mencetak semuanya, uji beberapa gambar pada ukuran cetak yang diinginkan dengan [Pembaca Kode QR](/id/tools/qr-code-reader/).

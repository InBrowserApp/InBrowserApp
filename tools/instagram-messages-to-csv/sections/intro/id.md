## Cara mengekspor pesan Instagram ke CSV

Di Pusat Akun, buka **Informasi dan izin Anda** lalu ajukan permintaan untuk mengekspor informasi dari profil Instagram yang diinginkan ke perangkat Anda. Pilih pesan, periksa rentang tanggal, lalu pilih **JSON**. Unduhan dalam format HTML tidak dapat dikonversi di sini.

Buka ZIP atau ekstrak isinya dan pilih semua file bernomor untuk satu percakapan sekaligus. Cari lokasi file seperti `messages/inbox/alex_123/message_1.json`. Sertakan `message_2.json` dan bagian berikutnya jika ada. Hindari menggabungkan ekspor dengan rentang waktu yang tumpang tindih karena pesan duplikat tetap disertakan.

## Apa isi setiap baris?

Setiap pesan menjadi satu baris. Misalnya, nilai `timestamp_ms` sebesar `1704067200000` diubah menjadi `2024-01-01T00:00:00.000Z`. Urutkan berdasarkan kolom UTC untuk membaca pesan sesuai urutan waktu. Gunakan filter percakapan atau file sumber untuk memisahkan obrolan dengan judul yang sama.

Untuk foto, kolom pesan bisa kosong dan lokasi file foto bisa muncul di kolom media. Tautan yang dibagikan dan lokasi file media tetap berupa teks. Simpan arsip asli agar Anda tetap bisa mengakses file tersebut. Entri tanpa informasi pengirim atau penanda waktu yang valid dihitung terpisah. Alat ini tidak dapat memulihkan pesan yang sudah dihapus.

## Periksa pratinjau sebelum berbagi

Beberapa file ekspor menyimpan byte UTF-8 sebagai karakter Latin-1. Jika Anda melihat `cafÃ©` padahal seharusnya `café`, aktifkan perbaikan teks. Biarkan opsi ini nonaktif untuk mempertahankan teks asli. Dalam CSV berformat UTF-8, setiap kolom data diapit tanda kutip dan nilai yang mungkin dibaca sebagai rumus oleh aplikasi lembar kerja diawali tanda petik tunggal.

Konversi berlangsung di perangkat Anda. Hapus informasi pribadi dengan [alat penyamaran data kolom CSV](../csv-column-redactor/) sebelum membagikan hasilnya. Untuk membandingkan akun yang Anda ikuti, gunakan [pemeriksa pengikut Instagram](../instagram-followers-checker/).

## Cara memeriksa Sudoku tanpa melihat jawabannya

Pilih sel dan masukkan angka lewat tombol angka di layar atau papan ketik. Gunakan tombol panah untuk berpindah serta Backspace atau Delete untuk menghapus angka. Pilih **Periksa Sudoku** untuk mengetahui apakah hanya ada satu solusi. Isi papan tetap seperti yang Anda masukkan.

Untuk mendapat satu petunjuk, pilih sel kosong lalu tekan **Buka satu sel**. Jika sel yang dipilih sudah terisi, angka di sel kosong berikutnya akan ditampilkan. Pilih **Selesaikan Sudoku** untuk melihat seluruh jawaban. Setelah salah satu tindakan ini, Anda bisa kembali ke teka-teki semula.

## Menempelkan teka-teki sebagai teks

Gunakan satu baris berisi 81 karakter atau sembilan baris yang masing-masing berisi sembilan karakter. Mulai dari kiri atas dan baca setiap baris dari kiri ke kanan. Gunakan `0` atau `.` untuk sel kosong. Spasi dan pergantian baris diabaikan. Sebagai contoh, `53..7....` dan `530070000` mewakili baris pertama yang sama.

Pilih **Muat papan** untuk mengganti teka-teki saat ini. Anda bisa menyalin solusi lengkap dalam sembilan baris angka.

## Arti hasil pemeriksaan

Dalam Sudoku standar, setiap angka dari 1 sampai 9 harus muncul tepat satu kali di setiap baris, kolom, dan kotak 3×3. Angka berulang langsung menunjukkan pelanggaran aturan. Teka-teki bisa saja tidak memiliki solusi meski tidak tampak ada angka berulang. Jika terjadi pertentangan, cocokkan angka awal dengan sumbernya.

Solusi tunggal berarti setiap sel kosong hanya memiliki satu nilai yang memungkinkan seluruh papan terisi dengan benar. Jika ada beberapa solusi, isi papan tidak berubah. Periksa apakah ada angka petunjuk yang terlewat saat Anda memasukkan teka-teki.

Alat ini mencoba berbagai penempatan angka dan berhenti setelah menemukan solusi kedua. Pencarian dibatasi agar teka-teki sulit tidak membuat halaman macet. Jika batas tercapai, hasilnya belum bisa dipastikan. Alat ini berjalan di browser dengan aturan standar saja. Aturan tambahan seperti batasan diagonal atau jumlah angka per kelompok dalam Killer Sudoku tidak diterapkan.

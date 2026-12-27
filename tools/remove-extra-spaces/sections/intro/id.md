## Hapus spasi berlebih tanpa menghilangkan pergantian baris

Tempel teks dari halaman web, PDF, atau spreadsheet. Secara default, alat ini menghapus spasi di awal dan akhir setiap baris serta menggabungkan spasi biasa yang berurutan menjadi satu. Misalnya, `Teh   hijau` menjadi `Teh hijau`. Urutan baris, baris kosong, dan karakter baris baru di akhir tetap ada. Salin hasilnya atau unduh sebagai berkas teks UTF-8. Semua proses berlangsung di peramban.

## Bersihkan sel tanpa menggeser kolom

Saat Anda menyalin rentang dari Excel atau Google Spreadsheet, papan klip biasanya memisahkan sel dengan tab dan baris dengan karakter baris baru. Biarkan konversi tab nonaktif agar setiap sel dibersihkan secara terpisah. Dua tab berturut-turut tetap menandai kolom kosong sehingga hasilnya dapat ditempel kembali ke rentang yang sama. Karena data diproses sebagai teks biasa, periksa pratinjau jika ada tab atau baris baru di dalam sel.

Untuk mengubah tabel menjadi baris teks biasa, ubah tab menjadi spasi dan biarkan penggabungan spasi aktif. Jika hanya ingin menghapus spasi di awal dan akhir, nonaktifkan penggabungan spasi dan penggantian spasi tak terputus. Periksa indentasi kode dan perataan data berlebar tetap di pratinjau.

## Mengapa masih ada spasi setelah memakai TRIM?

Fungsi TRIM di Excel menangani spasi biasa (`U+0020`). Halaman web sering memakai spasi tak terputus (`U+00A0`) agar angka dan satuannya tetap di satu baris. Sebelum menghapus spasi di kedua ujung, alat ini dapat mengganti karakter tersebut dan spasi sempit tak terputus (`U+202F`). Nonaktifkan opsi ini untuk mempertahankan aturan pemenggalan baris.

Karakter lain, termasuk spasi lebar penuh dan penanda lebar nol, dibiarkan apa adanya. Gunakan [Pemeriksa karakter tak terlihat Unicode](../unicode-invisible-character-checker/) untuk menemukan penanda tersembunyi atau [Hapus Pemisah Baris](../remove-line-breaks/) untuk menyambung kalimat yang terpotong.

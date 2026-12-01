## Gabungkan sprite PNG ke dalam atlas tekstur

Buka **Gabungkan sprite** dan tambahkan berkas PNG tanpa animasi untuk tiap sprite. Ukuran setiap sprite boleh berbeda. Alat ini menyusun sprite berdekatan dengan ukuran piksel, transparansi, dan orientasi masing-masing tetap seperti semula. Atur **Jarak antar-sprite (px)** untuk menyisakan ruang di antara sprite, lalu periksa pratinjau dan dimensi atlas.

## Pisahkan sprite sheet menurut kisi atau koordinat

Buka **Pisahkan sprite sheet** dan pilih atlas PNG. Untuk sel yang berukuran sama, gunakan **Kisi**, lalu masukkan jumlah baris dan kolom. Sertakan jarak antarsel dan margin luar yang sudah ada pada gambar. Periksa garis batas setiap frame sebelum menyimpan. Untuk tata letak yang tidak teratur, pilih **JSON atlas** dan tambahkan berkas koordinat yang sesuai, misalnya berkas yang dibuat oleh alat ini. Struktur JSON Hash yang didukung mendeskripsikan sprite yang tidak diputar maupun dipangkas.

## Simpan atlas atau PNG hasil pemisahan

Gunakan **Unduh ZIP atlas** untuk mendapatkan atlas PNG beserta berkas JSON. JSON menggunakan koordinat dan dimensi piksel agar mesin gim yang kompatibel dapat menemukan tiap sprite berdasarkan namanya. **Unduh ZIP sprite** menyimpan satu PNG per frame, dengan nama berdasarkan JSON atau urutan baca kisi. Alat ini mendukung sprite sheet statis dan memprosesnya langsung di peramban Anda.

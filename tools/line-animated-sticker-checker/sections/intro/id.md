## Cara memeriksa stiker animasi LINE

Pilih PNG animasi untuk melihat persyaratan mana yang sudah terpenuhi dan bagian mana yang perlu disesuaikan. Pilih **Putar animasi** untuk melihat gerakan stiker, lalu pilih **Tampilkan frame pertama** untuk melihat gambar diamnya. Pemeriksaan berlangsung di browser.

## Persyaratan APNG untuk stiker animasi LINE

- **Format dan ukuran.** Kirim file `.png` animasi dalam mode RGB atau RGBA dengan ukuran maksimal 1 MB. Dimensi kanvas stiker maksimal **320 × 270 px**, dan setidaknya satu sisi harus sepanjang **270 px** atau lebih. Contohnya, 320 × 240 px memenuhi ketentuan, sedangkan 256 × 256 px terlalu kecil.
- **Jumlah frame dan durasi.** Gunakan **5–20 frame** dan **1–4 putaran**. Tiap putaran harus berlangsung tepat 1, 2, 3, atau 4 detik. Total semua putaran maksimal 4 detik. Contohnya, 10 frame dengan durasi 100 milidetik per frame menghasilkan satu putaran satu detik, sehingga empat putaran berlangsung tepat empat detik. Pastikan setidaknya dua frame tampak berbeda.
- **Latar belakang transparan.** Alat ini mencari piksel yang sepenuhnya transparan pada setiap frame yang ditampilkan. Gunakan pratinjau untuk memastikan area di sekeliling gambar memang transparan. LINE menampilkan frame pertama sebagai gambar diam di Toko Stiker, jadi pilih frame yang bisa menyampaikan maksud stiker dengan jelas.

Pemeriksaan berlaku untuk satu gambar stiker. Lihat [panduan LINE Creators Market](https://creator.line.me/id/guideline/animationsticker/) dan [ketentuan durasi selengkapnya](https://creator.line.me/id/guideline/animationsticker/detail/) untuk persyaratan gambar utama, ikon tab obrolan, set stiker lengkap, dan peninjauan konten.

## Bagaimana jika ukuran APNG masih di atas 1 MB?

Coba [Kompresor APNG](/id/tools/apng-compressor/) untuk mengecilkan file hingga di bawah 1 MB sambil mempertahankan piksel dan durasi.

Di editor animasi, sederhanakan efek yang terlalu detail, gradasi, atau area luas yang bergerak. Coba kurangi jumlah frame tanpa turun di bawah lima, lalu sesuaikan durasi tiap frame agar total waktu pemutaran memenuhi syarat. Ekspor dalam mode RGB atau RGBA dengan latar transparan, lalu periksa lagi. Jika sumbernya GIF, mulai dengan [Konverter GIF ke APNG](/id/tools/gif-to-apng-converter/). Jika sudah punya gambar terpisah untuk tiap frame, gunakan [Pembuat APNG](/id/tools/apng-maker/).

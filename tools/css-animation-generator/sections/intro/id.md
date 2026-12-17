## Buat animasi CSS dengan dua keyframe

Pilih preset, lalu atur keyframe awal dan akhir secara terpisah. Agar kartu muncul perlahan sambil bergerak naik, atur pergeseran vertikal awal ke 40 px dan opasitas ke 0%. Untuk posisi akhir, atur pergeseran ke 0 px dan opasitas ke 100%. Nilai pergeseran positif menggerakkan elemen ke kanan atau ke bawah. Skala 100% mempertahankan ukuran asli elemen.

Atur durasi dan fungsi waktu, lalu putar pratinjau. Jeda animasi untuk mengamati gerakan atau putar dari awal untuk melihatnya lagi. Saat Anda mengubah nilai, pemutaran berhenti agar keyframe yang dipilih terlihat. Pilih Reset preset untuk mengembalikan nilai awal preset tersebut.

## Terapkan animasi pada elemen

Salin CSS ke lembar gaya dan tambahkan kelas `animated` ke elemen, misalnya `<div class="animated">Hello</div>`. Aturan `@keyframes` menentukan kedua keadaan elemen. Properti singkat `animation` menerapkan animasi pada kelas tersebut. Untuk menggunakan beberapa animasi di satu halaman, beri nama unik untuk setiap kelas dan aturan keyframe, lalu sesuaikan nama yang dirujuk dalam properti singkat.

Selama berlaku, animasi menggantikan nilai transformasi dan opasitas yang sudah ada. Jika tata letak bergantung pada transformasi elemen, bungkus elemen tersebut dan terapkan animasi pada elemen pembungkus. Contoh ini mengasumsikan tata letak dari kiri ke kanan. Pada tata letak dari kanan ke kiri, arah rotasi CSS bisa terbalik.

## Pengaturan waktu, pengulangan, dan pengurangan gerakan

Gunakan `ease-out` untuk efek masuk atau `linear` untuk rotasi dengan kecepatan tetap. Jika diputar sekali, elemen tetap pada keadaan keyframe terakhir. Dalam mode berulang, elemen langsung kembali ke awal setiap kali animasi selesai. Dalam mode bolak-balik, arah berganti setiap kali animasi selesai sehingga satu siklus penuh memerlukan dua kali durasi yang dipilih.

Pratinjau hanya berjalan saat Anda memutarnya. Kelas yang disalin hanya menjalankan animasi secara otomatis jika kondisi `prefers-reduced-motion: no-preference` terpenuhi. Pastikan elemen tetap bisa digunakan tanpa animasi dan sediakan cara untuk menjeda gerakan yang berlangsung terus-menerus di halaman Anda.

Coba [Generator Transformasi CSS](/id/tools/css-transform-generator/) untuk melihat pengaruh titik asal transformasi atau gunakan [Generator Kurva Bézier Kubik CSS](/id/tools/css-cubic-bezier-generator/) untuk merancang fungsi waktu khusus bagi lembar gaya Anda.

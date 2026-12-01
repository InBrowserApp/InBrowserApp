## Siapkan ikon aplikasi dari satu gambar

Buka gambar PNG, JPG, atau WebP nonanimasi. Gambar persegi berukuran sekitar 1024 × 1024 piksel memberi lebih banyak detail pada ikon iOS. Gunakan PNG dengan ruang transparan di sekitar gambar utama agar latar belakang lebih mudah disesuaikan. Pilih warna latar belakang dan sesuaikan ukuran gambar ikon sambil membandingkan pratinjau iOS dan Android. Alat ini menempatkan seluruh gambar di tengah dan mempertahankan proporsinya. Bentuk membulat pada pratinjau menyimulasikan cara tiap platform menerapkan masker pada ikon.

## Tambahkan ikon iOS ke Xcode

File ZIP berisi folder `ios/AppIcon.appiconset` dengan PNG opak berukuran 1024 × 1024 piksel dan file `Contents.json`. Salin folder ke `Assets.xcassets` pada target Anda, lalu pilih AppIcon sebagai set ikon aplikasi. Xcode menghasilkan ukuran untuk tiap perangkat dari satu gambar tersebut. Unduhan ini menyediakan ikon default untuk katalog aset. Gunakan Icon Composer untuk membuat ikon Liquid Glass berlapis secara terpisah. [Panduan katalog aset Xcode dari Apple](https://developer.apple.com/documentation/xcode/configuring-your-app-icon)

## Tambahkan ikon peluncur ke Android Studio

Sebelum menyalin, hapus file ikon peluncur lama dengan nama dasar yang sama di folder terkait, termasuk yang berekstensi berbeda seperti WebP. Salin isi `android/res` ke folder `src/main/res` dalam modul aplikasi. File ZIP menyediakan lima tingkat kepadatan piksel, ikon peluncur persegi dan bulat untuk perangkat lama, serta resource latar depan dan latar belakang terpisah untuk ikon adaptif di Android 8 dan yang lebih baru. Alat ini menempatkan gambar utama di area aman bagian tengah agar tetap terlihat pada berbagai bentuk masker peluncur. Area transparan pada gambar sumber membuat warna latar belakang pilihan terlihat melalui lapisan depan ikon adaptif. Dalam manifest aplikasi, gunakan `@mipmap/ic_launcher` dan tambahkan `@mipmap/ic_launcher_round` jika proyek menetapkan ikon bulat. [Panduan ikon adaptif Android](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)

## Unggah ikon listing Google Play

Gunakan `google-play/icon-512.png` pada listing aplikasi di Play Console. File ini berupa PNG persegi berukuran 512 × 512 piksel dengan warna latar belakang pilihan. Google Play membulatkan sudut ikon secara otomatis. Alat ini membuat dan mengunduh file ZIP di browser Anda. [Spesifikasi ikon Google Play](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)

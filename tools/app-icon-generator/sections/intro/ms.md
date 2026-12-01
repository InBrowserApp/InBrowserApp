## Sediakan ikon aplikasi daripada satu imej

Buka imej pegun dalam format PNG, JPG atau WebP. Imej segi empat sama bersaiz kira-kira 1024 × 1024 piksel memberikan lebih banyak butiran pada ikon iOS. PNG dengan ruang lutsinar di sekeliling imej utama memudahkan anda melaraskan latar belakang. Pilih warna latar belakang dan laraskan saiz imej ikon sambil membandingkan pratonton iOS dan Android. Alat ini meletakkan seluruh imej di tengah dan mengekalkan nisbah asalnya. Bentuk berbucu bulat dalam pratonton menunjukkan anggaran rupa ikon apabila platform menggunakan topengnya.

## Tambah ikon iOS dalam Xcode

Fail ZIP mengandungi folder `ios/AppIcon.appiconset` dengan PNG legap bersaiz 1024 × 1024 piksel dan fail `Contents.json`. Salin folder itu ke dalam `Assets.xcassets` untuk sasaran aplikasi anda, kemudian pilih AppIcon sebagai set ikon aplikasi. Xcode menjana saiz untuk setiap peranti daripada satu imej ini. Pakej ini menyediakan ikon lalai untuk katalog aset. Gunakan Icon Composer untuk menghasilkan ikon Liquid Glass berlapis secara berasingan. [Panduan katalog aset Xcode daripada Apple](https://developer.apple.com/documentation/xcode/configuring-your-app-icon)

## Tambah ikon pelancar dalam Android Studio

Sebelum menyalin, padamkan fail ikon pelancar sedia ada yang mempunyai nama asas yang sama dalam folder masing-masing, termasuk fail dengan sambungan berbeza seperti WebP. Salin kandungan `android/res` ke folder `src/main/res` dalam modul aplikasi. Fail ZIP menyediakan lima tahap ketumpatan piksel, ikon pelancar segi empat sama dan bulat untuk peranti lama, serta sumber latar depan dan latar belakang yang berasingan untuk ikon adaptif pada Android 8 dan versi yang lebih baharu. Alat ini memuatkan imej utama dalam kawasan selamat di tengah supaya ia kekal kelihatan apabila pelancar menggunakan pelbagai bentuk topeng. Ruang lutsinar pada imej sumber membolehkan warna latar belakang pilihan kelihatan melalui lapisan depan ikon adaptif. Dalam manifes aplikasi, gunakan `@mipmap/ic_launcher` dan tambahkan `@mipmap/ic_launcher_round` jika projek anda menetapkan ikon bulat. [Panduan ikon adaptif Android](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)

## Muat naik ikon penyenaraian Google Play

Gunakan `google-play/icon-512.png` dalam penyenaraian aplikasi di Play Console. Fail ini ialah PNG segi empat sama bersaiz 512 × 512 piksel dengan warna latar belakang pilihan. Google Play membulatkan bucu ikon secara automatik. Alat ini menjana dan memuat turun ZIP dalam pelayar anda. [Spesifikasi ikon Google Play](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)

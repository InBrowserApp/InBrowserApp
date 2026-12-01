## Membandingkan izin dalam dua berkas APK

Pilih build terdahulu di **APK lama** dan build berikutnya di **APK baru**. Alat membaca AndroidManifest.xml dalam kedua APK dan menampilkan nama paket serta versinya. Tinjau izin yang ditambahkan dan dihapus, perubahan deklarasi yang ada, serta jumlah yang tidak berubah. Gunakan **Tukar APK** untuk membalik perbandingan dan **Salin perbedaan** untuk menyimpan ringkasan teks.

## Membaca perubahan deklarasi izin Android

Laporan membandingkan izin yang diminta dengan `<uses-permission>` dan variannya yang khusus API. Izin seperti `android.permission.CAMERA` muncul sebagai tambahan jika hanya APK baru yang memintanya. Nama izin juga dapat tetap sama sementara deklarasinya berubah, misalnya perubahan batas `maxSdkVersion` atau pengaturan `usesPermissionFlags` menjadi `neverForLocation`. Deklarasi khusus SDK `<uses-permission-sdk-23>` berlaku mulai Android API level 23.

## Gunakan perbandingan untuk meninjau pembaruan Android

Gunakan APK dari aplikasi yang sama untuk meninjau pembaruan versi. Nama paket dan versi membantu memastikan pilihan Anda. Laporan menunjukkan deklarasi dalam manifes APK tersebut. Android menentukan izin yang benar-benar diberikan berdasarkan versi perangkat, kebijakan sistem, dan pilihan pengguna. Berkas dibaca di peramban tanpa memasang aplikasi mana pun.

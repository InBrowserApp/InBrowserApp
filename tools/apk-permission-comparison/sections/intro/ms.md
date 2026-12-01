## Bandingkan kebenaran dalam dua fail APK

Pilih binaan terdahulu di bawah **APK lama** dan binaan kemudian di bawah **APK baharu**. Alat membaca AndroidManifest.xml dalam kedua-dua APK dan menunjukkan nama pakej serta versinya. Semak kebenaran yang ditambah dan dibuang, perubahan pada pengisytiharan sedia ada dan bilangan yang tidak berubah. Gunakan **Tukar kedudukan APK** untuk membalikkan perbandingan dan **Salin perbezaan** untuk menyimpan ringkasan teks.

## Baca perubahan pada pengisytiharan kebenaran Android

Laporan membandingkan kebenaran yang diminta melalui `<uses-permission>` dan variannya yang khusus API. Kebenaran seperti `android.permission.CAMERA` muncul sebagai tambahan jika hanya APK baharu memintanya. Nama kebenaran juga boleh kekal sama apabila pengisytiharannya berubah, contohnya perubahan had `maxSdkVersion` atau penetapan `usesPermissionFlags` kepada `neverForLocation`. Pengisytiharan khusus SDK `<uses-permission-sdk-23>` terpakai mulai Android API tahap 23.

## Gunakan perbandingan untuk menyemak kemas kini Android

Gunakan APK daripada aplikasi yang sama untuk menyemak kemas kini versi. Nama pakej dan versi membantu mengesahkan pilihan anda. Laporan menunjukkan perkara yang diisytiharkan dalam manifes APK ini. Android menentukan kebenaran yang benar-benar diberikan berdasarkan versi peranti, dasar sistem dan pilihan pengguna. Fail dibaca dalam pelayar tanpa memasang mana-mana aplikasi.

## Kapan menggunakan uji t berpasangan

Gunakan uji t berpasangan untuk membandingkan dua nilai siswa yang sama, pembacaan dua alat pada objek yang sama, atau pengukuran dari pasangan yang sengaja dicocokkan. Setiap baris harus merujuk pada pasangan yang sama. Mengurutkan kolom secara terpisah merusak hubungan tersebut. Untuk kelompok yang tidak terkait, gunakan [uji t dua sampel independen](../two-sample-t-test-calculator/).

Tempel dua kolom angka tanpa judul. Setiap baris berisi nilai sebelum diikuti nilai sesudah. Jika ada pengukuran yang hilang, periksa data sumber. Jangan menggeser nilai yang tersisa ke atas untuk mengisi kekosongan. Uji hanya menggunakan pasangan lengkap.

## Contoh nilai sebelum dan sesudah

Dalam contoh, nilai pertama berubah dari 68 menjadi 72, dengan selisih +4. Delapan selisihnya adalah 4, 2, −1, 5, 3, 1, 2, dan 0. Kenaikan rata-ratanya 2 poin, dengan interval kepercayaan 95% sekitar 0.33 hingga 3.67 poin.

Hasil uji adalah `t = 2.828` dengan 7 derajat kebebasan dan nilai p dua sisi sekitar 0.0255. Membalik kolom mengubah tanda selisih rata-rata dan statistik t. Interval menjadi sekitar −3.67 hingga −0.33 dan nilai p tetap sama.

## Rumus dan interpretasi

Untuk setiap baris, kurangi pengukuran kedua dengan pengukuran pertama. Misalkan `n` adalah jumlah pasangan, `d` adalah rata-rata selisih, dan `s` adalah simpangan baku sampel selisih. Galat bakunya adalah `s / √n`. Bagi selisih rata-rata dengan galat baku tersebut untuk memperoleh `t`. Interval 95% membentang di kedua sisi rata-rata sejauh nilai kritis t dikalikan galat baku, dengan `n − 1` derajat kebebasan.

Uji mengasumsikan pasangan saling independen. Pada sampel kecil, periksa bahwa **selisih** berdistribusi mendekati normal tanpa pencilan ekstrem. Jika semua selisih sama, galat baku adalah nol dan uji tidak dapat dihitung.

Dengan asumsi ini dan rata-rata selisih populasi nol, nilai p adalah probabilitas memperoleh statistik t yang setidaknya sama jauhnya dari nol ke salah satu arah. Gunakan perubahan yang diestimasi dan [interval kepercayaannya](../confidence-interval-calculator/) untuk menilai besar efek dan ketidakpastiannya. Nilai p yang kecil saja tidak dapat membuktikan hubungan sebab akibat.

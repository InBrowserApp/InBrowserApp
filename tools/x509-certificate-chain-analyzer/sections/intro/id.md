## Periksa rantai sertifikat PEM

Buka bundel sertifikat PEM seperti `fullchain.pem` atau tempel blok sertifikatnya. Letakkan sertifikat leaf atau sertifikat server di urutan pertama, lalu ikuti dengan sertifikat CA perantara sesuai urutan penerbit. Jika ada sertifikat root, Anda dapat menyertakannya sebagai blok terakhir. Pilih **Periksa rantai** untuk melihat penerbit, masa berlaku dalam UTC, dan hasil verifikasi tanda tangan setiap sertifikat.

## Temukan penerbit yang hilang atau tidak cocok

Alat ini memeriksa setiap sertifikat terhadap sertifikat berikutnya dalam bundel. Jika nama penerbit berbeda, periksa urutannya dan pastikan tidak ada sertifikat perantara yang terlewat. Jika nama cocok tetapi verifikasi tanda tangan gagal, Anda mungkin menggunakan sertifikat penerbit dengan nama yang sama dan kunci yang berbeda. Alat ini juga memeriksa batasan dasar CA, izin penggunaan kunci untuk menandatangani sertifikat jika dicantumkan, dan batas panjang jalur penerbit.

Server TLS biasanya mengirim sertifikat leaf dan sertifikat perantara. Jika penerbit sertifikat terakhir tidak ada dalam bundel, periksa apakah sertifikat yang hilang adalah sertifikat perantara yang harus dikirim server atau sertifikat root yang sudah dipercaya klien. Tanda tangan sendiri yang valid mengonfirmasi bahwa sertifikat ditandatangani dengan kuncinya sendiri. Kepercayaan terhadap sertifikat itu bergantung pada jangkar kepercayaan yang dikonfigurasi pada klien.

## Pahami masa berlaku dan kepercayaan

Alat ini membandingkan masa berlaku dengan waktu saat ini pada perangkat Anda. Pemeriksaan ini membantu mendiagnosis isi bundel PEM. Penyimpanan sertifikat tepercaya klien, nama host, tujuan sertifikat, informasi pencabutan, dan kebijakan jalur tambahan memengaruhi keputusan aplikasi untuk menerima rantai tersebut. Bundel tetap di browser Anda. Lihat [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280.html) untuk profil sertifikat dan [OpenSSL verify](https://docs.openssl.org/master/man1/openssl-verify/) untuk pemeriksaan dengan penyimpanan sertifikat tepercaya yang ditentukan secara eksplisit.

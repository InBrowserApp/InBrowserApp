## Salin header email asli

Buka sumber pesan dan salin header lengkap, atau buka file EML yang telah disimpan. Di Gmail, pilih **Tampilkan versi asli** dari menu Lainnya pada pesan. Di Outlook, header internet tersedia di detail pesan. Alat ini mengambil bagian header pesan dan memprosesnya langsung di browser Anda. Lihat petunjuk [Gmail](https://support.google.com/mail/answer/29436?hl=en) dan [Outlook](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook).

## Baca jalur pengiriman SMTP

Server email menambahkan header `Received` di bagian atas saat menerima pesan. Linimasa membalik urutan header ini agar titik penerusan yang paling awal tercatat muncul pertama. Setiap titik menunjukkan server pengirim dan penerima, protokol jika tersedia, serta waktu tercatat dalam UTC. Buka **Header Received** untuk membandingkan detail hasil analisis dengan header aslinya. Lihat [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.4) dan [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322.html).

## Pahami jeda antara titik penerusan

Jeda adalah selisih antara dua waktu tercatat yang berurutan. Pada contoh ini, relai pengirim dan relai penerima mencatat pesan dengan selisih 42 detik. Jika penanda waktu tidak tersedia, jeda tidak bisa dihitung. Jika waktu tercatat mendahului titik sebelumnya, cek apakah jam antarserver berbeda. Header menunjukkan rute yang tercatat dalam salinan pesan ini. Periksa log penyedia email untuk mengonfirmasi di mana penundaan terjadi atau apakah pesan telah sampai ke kotak masuk.

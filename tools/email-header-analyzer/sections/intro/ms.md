## Salin pengepala e-mel asal

Buka sumber mesej dan salin pengepala penuh, atau buka fail EML yang disimpan. Dalam Gmail, pilih **Tunjukkan yang asal** daripada menu Lagi pada mesej. Dalam Outlook, pengepala Internet tersedia dalam butiran mesej. Alat ini mengambil bahagian pengepala mesej dan memprosesnya dalam pelayar anda. Lihat arahan untuk [Gmail](https://support.google.com/mail/answer/29436?hl=en) dan [Outlook](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook).

## Baca laluan penghantaran SMTP

Pelayan e-mel menambah pengepala `Received` di bahagian atas apabila menerima mesej. Garis masa menyongsangkan susunan medan ini supaya peringkat yang paling awal direkodkan muncul dahulu. Setiap peringkat memaparkan pelayan penghantar dan penerima, protokol jika ada, serta masa yang direkodkan dalam UTC. Buka **Pengepala Received** untuk membandingkan butiran yang diperoleh dengan medan asal. Lihat [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.4) dan [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322.html).

## Fahami kelewatan antara peringkat

Kelewatan ialah perbezaan antara dua masa berturutan yang direkodkan. Dalam contoh ini, geganti penghantar dan geganti penerima merekodkan mesej dengan beza 42 saat. Jika cap masa tiada, kelewatan tidak dapat dikira. Jika cap masa mendahului peringkat sebelumnya, semak sama ada jam pada pelayan berbeza. Pengepala menerangkan laluan yang direkodkan dalam salinan mesej ini. Semak log penyedia e-mel anda untuk mengesahkan lokasi kelewatan atau sama ada mesej sampai ke peti masuk.

## Buka tangkapan PCAP atau PCAPNG

Pilih **Buka tangkapan** atau letakkan file `.pcap` atau `.pcapng` di penampil. Gunakan tangkapan dari Wireshark, tcpdump, atau alat penangkapan paket lain. Contoh menampilkan percakapan UDP dan TCP. File dibaca di perangkat Anda dalam worker browser.

## Baca waktu, alamat, dan panjang paket

**Paket** mencantumkan setiap frame sesuai urutan penangkapan. Waktu diukur dalam detik sejak stempel waktu pertama yang ditampilkan di atas tabel. Panjang paket adalah panjang asli yang tercatat dalam tangkapan. Bergantung pada pengaturan penangkapan, byte yang tersimpan mungkin lebih sedikit. Filter berdasarkan protokol, alamat IP, atau port untuk menemukan lalu lintas dengan cepat.

## Bandingkan percakapan dan periksa format yang didukung

**Percakapan** mengelompokkan lalu lintas antara dua endpoint dalam kedua arah dan menjumlahkan paket serta byte aslinya. Penampil mengenali tangkapan Ethernet, raw IP, loopback, dan Linux cooked, serta membaca header IPv4, IPv6, TCP, UDP, ICMP, dan ARP. Jenis tautan lain tetap menampilkan waktu dan panjang paket jika tersedia dalam file. Pratinjau membaca hingga 200.000 paket dan merangkum paket tersebut. Isi paket tidak ditampilkan dalam pratinjau.

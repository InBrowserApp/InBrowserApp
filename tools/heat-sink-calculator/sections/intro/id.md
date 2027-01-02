## Heatsink seperti apa yang saya perlukan?

Gunakan resistansi termal maksimum untuk memilih heatsink bagi satu komponen daya dengan beban tetap. Semakin rendah nilai dalam °C/W, semakin kecil kenaikan suhu untuk aliran panas yang sama. Nilai dalam K/W sama secara numerik. Bandingkan spesifikasi pada aliran udara dan arah pemasangan yang diperkirakan di dalam kotak perangkat.

Masukkan **daya yang terdisipasi sebagai panas**. Jangan sertakan daya yang disalurkan ke beban. Misalnya, regulator linear dengan penurunan tegangan 5 V pada arus 2 A mendisipasikan sekitar 10 W jika arus catu regulator itu sendiri diabaikan. Untuk beban resistif, gunakan [kalkulator hukum Ohm](../ohms-law-calculator/) untuk menghitung daya.

Gunakan suhu udara tertinggi yang diperkirakan di dekat heatsink. Pilih batas desain di bawah suhu maksimum absolut junction semikonduktor. Cari nilai **RθJC** pada lembar data untuk permukaan casing komponen yang bersentuhan dengan heatsink. Gunakan **RθCS** untuk bantalan atau pasta termal beserta kontak saat dipasang. Jangan mengganti salah satu nilai ini dengan resistansi dari junction ke lingkungan.

## Bagaimana cara menghitung resistansi termal heatsink?

Resistansi maksimum yang diizinkan dari heatsink ke lingkungan adalah `RθSA = (Tlimit − Ta) / P − RθJC − RθCS`. Misalnya, disipasi daya 10 W, suhu lingkungan 40 °C, dan batas suhu junction 100 °C. Jika resistansi dari junction ke casing 1,5 °C/W dan resistansi antarmuka 0,5 °C/W, pilih heatsink dengan resistansi **4 °C/W atau lebih rendah**. Nilai maksimum yang ditampilkan dibulatkan ke bawah jika perlu.

Masukkan nilai heatsink 3 °C/W untuk memeriksa suhu. Mulai dari 40 °C, tambahkan kenaikan suhu 30 °C pada heatsink, 5 °C pada antarmuka, dan 15 °C di dalam komponen. Suhu dasar heatsink mencapai 70 °C, casing 75 °C, dan junction 90 °C. Masih ada margin 10 °C hingga batas suhu.

## Kapan perkiraan ini berlaku?

Model seri ini mengasumsikan hampir semua panas mengalir melalui casing komponen dan heatsink. Model ini tidak memperhitungkan aliran panas yang besar melalui papan sirkuit, heatsink yang dipakai bersama, atau pulsa singkat. Aliran udara, tekanan kontak, dan rugi daya bisa berubah selama operasi. Periksa suhu pada kondisi terburuk sebelum mengandalkan perkiraan ini.

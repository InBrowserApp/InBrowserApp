## Cara membaca laporan lcov.info

Buka fail teks LCOV daripada ujian setempat atau artifak CI. Contohnya, projek JavaScript yang menggunakan Istanbul mungkin menulisnya ke `coverage/lcov.info`. Pemapar membaca dalam pelayar tanpa mengambil fail sumber. Cari laluan atau paparkan hanya fail dengan baris yang tidak diliputi. Salin nombor baris ke komen semakan dan buka semakan yang sepadan dalam editor.

## Apakah yang dikira sebagai baris diliputi?

Rekod `SF:` memulakan fail sumber. Dalam `DA:5,0`, nombor pertama ialah nombor baris dan kedua ialah bilangan pelaksanaan: baris 5 tidak pernah dijalankan. Bilangan positif meliputi baris sekali walaupun ujian menjalankannya beribu kali. Julat `5-6, 9` bermakna baris 5, 6 dan 9 tidak dijalankan.

Contoh meliputi 3 daripada 6 baris, 3 daripada 4 dan 2 daripada 2 dalam tiga fail. Liputan keseluruhan ialah 8 ÷ 12 ≈ 66.67%; setiap baris yang dilaporkan mempunyai berat sama. Purata peratus tiga fail memberikan 75% dan melebihkan liputan.

## Mengapa hasil mungkin berbeza daripada CI?

Hanya baris dalam rekod `DA:` dikira; fail tanpanya diabaikan. Entri berulang bagi laluan dan baris sama dikira sekali, dan hit dalam mana-mana ujian dianggap diliputi. Ejaan laluan berbeza kekal berasingan. Gunakan satu semakan sumber; versi atau jumlah semak yang tidak sepadan menghentikan pengiraan.

Paparan ini tidak merangkumi liputan fungsi dan cabang. Melaksanakan satu baris tidak membuktikan semua syarat diuji atau ujian lulus. Untuk memeriksa kegagalan dan ujian yang dilangkau, buka hasil berkaitan dalam [Pemapar JUnit XML](/ms/tools/junit-xml-viewer/).

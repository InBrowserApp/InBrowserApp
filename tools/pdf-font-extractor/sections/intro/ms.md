## Cara mengekstrak fon daripada PDF

Pilih PDF untuk mencari program fon yang dibenamkan dalam sumber halaman dan borang bersarang. Muat turun satu fail atau simpan beberapa fail bersama sebagai ZIP. Alat ini membaca PDF secara setempat tanpa memasang atau merender fonnya. Ekstrak atau guna semula fon hanya apabila lesen dan kebenaran anda membenarkannya.

Contohnya, dua halaman mungkin merujuk kepada fon terbenam yang sama. Anda mendapat satu fail untuk aliran yang dikongsi itu. Aliran berasingan dengan nama fon yang sama mendapat nama fail bernombor berbeza supaya tidak saling menulis ganti dalam ZIP.

## Apakah maksud awalan subset?

Nama seperti `ABCDEF+ExampleSans` menunjukkan PDF mungkin mengandungi subset. Pengeksport mungkin menyimpan hanya glif yang diperlukan untuk memaparkan dokumen. Mengekstrak data tidak dapat memulihkan huruf yang tiada atau membina semula pemetaan aksara asal. Fail tanpa awalan juga mungkin tidak lengkap.

- Fail **TrueType dan OpenType** menggunakan `.ttf` atau `.otf`. PDF mungkin menggugurkan jadual yang diperlukan oleh aplikasi desktop. Periksa fail yang dipercayai dengan [pemapar fail fon](../font-file-viewer/).
- Program **CFF dan Type 1** disimpan sebagai data mentah `.cff` dan `.type1` untuk alat khusus. Data ini tidak ditukar kepada OpenType atau dibungkus semula sebagai fail PFB.

## Mengapa sesetengah fon tiada?

PDF mungkin merujuk kepada fon pada peranti pembaca, melukis huruf sebagai laluan atau menyimpan imbasan. Fon Type 3 mentakrifkan glif menggunakan arahan lukisan PDF dan tidak mempunyai fail fon berasingan. Semak rujukan halaman dan status pembenaman dengan [pemeriksa fon PDF](../pdf-font-checker/). Untuk menyalin perkataan, gunakan [pengekstrak teks PDF](../pdf-text-extractor/).

Pengekstrak menyokong aliran fon yang tidak dimampatkan dan yang dimampatkan dengan Flate. Pengekodan yang tidak disokong dilangkau dan PDF yang disulitkan tidak dibuka. Hadnya ialah 32 MiB setiap PDF, 2,000 halaman, 200 aliran fon berbeza dan jumlah 64 MiB data fon yang dinyahkod.

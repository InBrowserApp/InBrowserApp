## Cara mengekstrak font dari PDF

Pilih PDF untuk mencari program font yang disematkan dalam sumber daya halaman dan formulir bersarang. Unduh satu file atau simpan beberapa file bersama sebagai ZIP. Alat ini membaca PDF secara lokal tanpa memasang atau merender fontnya. Ekstrak atau gunakan kembali font hanya jika lisensi dan izin Anda memperbolehkannya.

Misalnya, dua halaman dapat merujuk ke font tersemat yang sama. Anda mendapatkan satu file untuk stream bersama tersebut. Stream berbeda dengan nama font yang sama mendapat nama file bernomor berbeda sehingga tidak saling menimpa dalam ZIP.

## Apa arti awalan subset?

Nama seperti `ABCDEF+ExampleSans` menunjukkan bahwa PDF mungkin berisi subset. Pengekspor mungkin hanya menyimpan glif yang diperlukan untuk menampilkan dokumen. Mengekstrak data tidak dapat memulihkan huruf yang hilang atau membangun kembali pemetaan karakter asli. Bahkan file tanpa awalan pun mungkin tidak lengkap.

- File **TrueType dan OpenType** menggunakan `.ttf` atau `.otf`. PDF dapat menghilangkan tabel yang diperlukan aplikasi desktop. Periksa file tepercaya dengan [penampil file font](../font-file-viewer/).
- Program **CFF dan Type 1** disimpan sebagai data mentah `.cff` dan `.type1` untuk alat khusus. Data ini tidak dikonversi menjadi OpenType atau dikemas ulang sebagai file PFB.

## Mengapa beberapa font tidak ditemukan?

PDF dapat merujuk ke font pada perangkat pembaca, menggambar huruf sebagai jalur, atau menyimpan hasil pindai. Font Type 3 mendefinisikan glif dengan perintah gambar PDF dan tidak memiliki file font terpisah. Periksa referensi halaman dan status penyematan dengan [pemeriksa font PDF](../pdf-font-checker/). Untuk menyalin kata, gunakan [pengekstrak teks PDF](../pdf-text-extractor/).

Pengekstrak mendukung stream font tanpa kompresi dan yang dikompresi dengan Flate. Pengodean yang tidak didukung dilewati dan PDF terenkripsi tidak dibuka. Batasnya adalah 32 MiB per PDF, 2.000 halaman, 200 stream font berbeda, dan total 64 MiB data font yang didekodekan.

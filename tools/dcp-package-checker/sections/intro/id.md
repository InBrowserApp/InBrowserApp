## Memeriksa folder DCP sebelum dikirim atau dimuat ke server pemutaran

Klik **Pilih folder DCP**, lalu pilih folder yang berisi `ASSETMAP` atau `ASSETMAP.xml`. Alat ini menggunakan AssetMap untuk mencocokkan ID aset dengan lokasi filenya, membaca daftar isi paket (PKL) dan daftar putar komposisi (CPL), lalu melaporkan file yang hilang atau ukurannya tidak sesuai. File XML dan informasi ukuran file dibaca di perangkat Anda.

Buka salah satu komposisi dalam daftar untuk melihat judul program, durasi, jumlah reel, dan bahasa audio yang dicantumkan dalam CPL. Durasi dihitung dari laju unit penyuntingan (edit rate) dan panjang bagian yang dapat diputar pada tiap reel. Jika CPL tidak memuat informasi bahasa audio, alat ini menampilkan keterangan “Tidak dicantumkan”.

## Cara melihat file CPL XML secara terpisah

Pilih **Buka CPL XML** jika Anda hanya menerima daftar putar komposisi atau hanya perlu memeriksa informasi program. Buka seluruh folder DCP untuk menelusuri rujukan ke aset dan membandingkan ukuran file. Alat ini mendukung manifes SMPTE dan Interop.

## Mengapa aset tertentu mungkin tidak ditemukan pada DCP pelengkap?

File versi (VF) dapat merujuk ke aset gambar, suara, atau takarir yang tersimpan dalam versi aslinya (OV). Jika Anda menerima VF, periksa OV mana yang diperlukan dan siapkan keduanya untuk dimuat ke server pemutaran. Jika paket seharusnya bisa digunakan secara mandiri, beri tahu pengirim lokasi file atau ID aset yang hilang agar file terkait dapat dikirim ulang.

Pemeriksaan folder mencakup rujukan pada manifes, keberadaan file, dan ukuran yang tercantum. Gunakan alat verifikasi DCP lengkap atau uji pemuatan ke server pemutaran untuk memvalidasi hash, memeriksa KDM, dan memastikan kompatibilitas pemutaran.

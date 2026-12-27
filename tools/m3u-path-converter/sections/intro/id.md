## Perbaiki jalur daftar putar setelah memindahkan pustaka

Daftar putar M3U mencantumkan lokasi file. Setelah daftar putar dan media disalin ke perangkat lain, daftar tersebut mungkin masih menunjuk ke drive atau folder yang tidak ada lagi. Buka daftar putar di sini, pilih pemisah yang digunakan pemutar baru, dan periksa jalur yang diubah sebelum menyimpan file `.m3u8` UTF-8. Simpan file asli sampai salinan baru diuji.

Misalnya, daftar putar Windows berisi `D:\Audio\Field\Rain.flac`. Atur folder asal ke `D:\Audio`, folder baru ke `/mnt/audio`, dan pemisah ke `/`. Entri baru menjadi `/mnt/audio/Field/Rain.flac`. Entri di bawah `D:\AudioBooks` tidak berubah karena nama folder harus cocok sepenuhnya.

## Buat daftar putar M3U mudah dipindahkan

Untuk menyimpan daftar putar di folder teratas pustaka, masukkan folder asal saja. Dengan garis miring, contoh menjadi `./Field/Rain.flac`. Simpan daftar putar di sebelah folder `Field`. Seluruh pohon folder dapat dipindahkan bersama jika pemutar menyelesaikan jalur relatif dari lokasi daftar putar.

Jika kedua kolom folder kosong, konverter mengubah pemisah di semua jalur lokal. Mengganti garis miring saja tidak memetakan huruf drive Windows ke titik mount Linux. Pencocokan folder peka huruf besar kecil dan memperlakukan kedua jenis garis miring sebagai pemisah. Konverter tidak menyelesaikan `..` atau memeriksa keberadaan file.

## Apa yang tetap ada dalam file?

Konverter mempertahankan komentar, informasi trek `#EXTINF`, baris kosong, duplikat, dan urutan entri. URL termasuk alamat `file://` tidak berubah. Manifes streaming HLS dikecualikan. Tidak ada trek yang disalin, diputar, atau diambil.

Jika file M3U lama menggunakan set karakter lama, simpan sebagai UTF-8 terlebih dahulu dengan [pengonversi encoding teks](/id/tools/text-encoding-converter/). Untuk memeriksa susunan baru, bandingkan hasil dengan jalur relatif dari [pembuat daftar file](/id/tools/file-list-generator/).

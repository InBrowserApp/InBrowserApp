## Baiki laluan senarai main selepas memindahkan pustaka

Senarai main M3U menyenaraikan lokasi fail. Selepas menyalin senarai main dan media ke peranti lain, ia mungkin masih menunjuk ke pemacu atau folder yang tidak lagi wujud. Buka senarai main di sini, pilih pemisah yang digunakan oleh pemain baharu dan semak laluan yang diubah sebelum menyimpan fail `.m3u8` UTF-8. Simpan yang asal sehingga salinan baharu diuji.

Contohnya, senarai main Windows mengandungi `D:\Audio\Field\Rain.flac`. Tetapkan folder asal kepada `D:\Audio`, folder baharu kepada `/mnt/audio` dan pemisah kepada `/`. Entri baharu ialah `/mnt/audio/Field/Rain.flac`. Entri dalam `D:\AudioBooks` tidak berubah kerana nama folder mesti sepadan sepenuhnya.

## Jadikan senarai main M3U mudah dipindahkan

Untuk menyimpan senarai main dalam folder teratas pustaka, masukkan folder asal sahaja. Dengan garis miring ke hadapan, contoh menjadi `./Field/Rain.flac`. Simpan senarai main di sebelah folder `Field`. Anda boleh memindahkan seluruh pepohon folder bersama-sama jika pemain menyelesaikan laluan relatif berdasarkan lokasi senarai main.

Apabila kedua-dua medan folder kosong, penukar mengubah pemisah dalam semua laluan setempat. Menukar garis miring sahaja tidak memetakan huruf pemacu Windows kepada titik lekap Linux. Padanan folder peka huruf besar kecil dan menganggap kedua-dua jenis garis miring sebagai pemisah. Ia tidak menyelesaikan `..` atau menyemak kewujudan fail.

## Apakah yang kekal dalam fail?

Penukar mengekalkan komen, maklumat trek `#EXTINF`, baris kosong, pendua dan susunan entri. URL termasuk alamat `file://` tidak berubah. Manifes penstriman HLS dikecualikan. Tiada trek disalin, dimainkan atau diambil.

Jika fail M3U lama menggunakan set aksara legasi, simpan sebagai UTF-8 dengan [penukar pengekodan teks](/ms/tools/text-encoding-converter/) dahulu. Untuk menyemak susunan baharu, bandingkan hasil dengan laluan relatif daripada [penjana senarai fail](/ms/tools/file-list-generator/).

## Eksport metadata foto ke hamparan

Pilih beberapa foto asal atau lepaskannya bersama-sama. Semak jadual, tentukan sama ada mahu menyertakan koordinat GPS dan muat turun CSV UTF-8. Setiap fail mendapat satu baris mengikut turutan pilihan, termasuk fail dengan nama yang sama. Dalam Excel atau hamparan lain, tapis mengikut model kamera atau susun mengikut tarikh rakaman.

## Membaca tetapan kamera dalam CSV

Tarikh rakaman berasal daripada tag EXIF `DateTimeOriginal`. Masa kamera `2025:04:12 16:30:00` ditulis sebagai `2025-04-12 16:30:00` tanpa menukar zon waktu. Tarikh pengubahsuaian fail tidak digunakan sebagai pengganti.

Masa dedahan dalam saat, jadi kelajuan pengatup 1/250 saat menjadi `0.004`. Foto pada f/2.8 dengan kanta 50 mm mempunyai nombor f `2.8` dan panjang fokus `50`. Jenama, model, kanta, ISO dan saiz fail dalam bait berada dalam lajur berasingan.

## Mengapa sesetengah sel kosong?

Imej yang boleh dibaca mungkin tiada sebahagian atau semua tag yang dipilih. Tangkapan skrin dan aplikasi mesej sering menggugurkan data EXIF. Fail yang tidak boleh dibaca mungkin rosak atau dalam format yang tidak disokong. Kedua-duanya kekal dalam CSV supaya senarai boleh disemak dengan fail asal. Gunakan [pemapar EXIF](../exif-viewer/) untuk melihat satu fail dengan lebih terperinci.

Koordinat tidak disertakan secara lalai. Aktifkannya hanya jika anda mahu berkongsi lokasi yang direkodkan. CSV menggunakan darjah perpuluhan, dengan nilai negatif untuk selatan dan barat. Semak nama fail dan masa rakaman sebelum berkongsi. Untuk membuang metadata daripada foto, gunakan [pembersih metadata imej](../image-metadata-cleaner/).

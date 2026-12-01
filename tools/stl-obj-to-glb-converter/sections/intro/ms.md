## Tukar STL atau OBJ kepada GLB

Pilih fail STL atau OBJ, atau cuba salah satu model contoh. Untuk OBJ bertekstur, pilih fail OBJ, pustaka bahan MTL dan tekstur PNG, JPEG atau WebP bersama-sama. Penukar menghasilkan satu fail glTF 2.0 binari yang mengandungi jejaring, bahan yang disokong dan imej terbenam. Putar model dalam pratonton untuk memeriksa hasil, kemudian pilih **Muat turun GLB**. Semua penukaran berlaku pada peranti anda.

Gunakan GLB jika anda memerlukan satu fail untuk laman web, persembahan atau pemapar 3D. Fail STL biasanya mengandungi segi tiga untuk cetakan 3D. OBJ juga boleh menyimpan kumpulan bernama, koordinat tekstur dan rujukan bahan. Ciri-ciri ini dikekalkan apabila fail berkaitan tersedia.

## Sertakan bahan dan tekstur OBJ

Kekalkan nama fail asal yang dirujuk oleh OBJ dan MTL. Gunakan **Buka folder** jika tekstur berada dalam subfolder atau beberapa tekstur menggunakan nama fail yang sama. Jika anda sudah membuka OBJ, pilih **Tambah bahan dan tekstur** untuk menyertakan MTL dan imej yang sepadan. Penukar masih boleh menukar OBJ menggunakan bahan yang ditemui jika sebahagian fail tiada.

Penukar mengekalkan warna resap, kelegapan dan tekstur warna asas yang disokong. Tetapan pelorek (shader) lama yang rumit mungkin kelihatan berbeza dalam pemapar glTF. Cuba sampel OBJ bertekstur untuk melihat cara model, fail bahan dan imej digabungkan menjadi satu GLB.

## Padankan saiz dan orientasi model

GLB menggunakan meter dan paksi Y sebagai arah atas. STL dan OBJ tidak menetapkan unit panjang piawai bagi koordinatnya. Pilih **Unit sumber** yang sepadan dengan unit dalam perisian yang mengeksport model. Contohnya, STL selebar 50 unit yang dilukis dalam milimeter akan menjadi 0.05 meter lebar dalam GLB. Tetapan lalai STL ialah milimeter dengan paksi Z ke atas, manakala tetapan lalai OBJ ialah meter dengan paksi Y ke atas.

Gunakan **Paksi menegak** jika model sumber menggunakan paksi lain sebagai arah atas. Buka fail yang dimuat turun dalam [Pemapar GLB / glTF](../gltf-viewer/) untuk menyemaknya secara berasingan. Jika anda perlu memeriksa atau membaiki jejaring untuk cetakan terlebih dahulu, gunakan [Pembaikan Jejaring STL](../stl-mesh-repair/).

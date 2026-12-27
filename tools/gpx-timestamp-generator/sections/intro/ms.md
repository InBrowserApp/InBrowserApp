## Cara menambah cap masa pada trek GPX

Trek yang dilukis dalam editor peta mungkin mempunyai kedudukan tetapi tiada masa. Untuk mempratonton perjalanan dalam aplikasi main balik, buka fail GPX, tetapkan masa mula dalam UTC dan masukkan kelajuan purata atau jumlah tempoh. Semak anggaran tamat dan muat turun fail baharu. Cap masa ialah simulasi dan tidak dapat memulihkan perjalanan yang direkodkan.

Contohnya, trek 6 km pada 12 km/j mengambil masa 30 minit. Bermula pada 09:00 UTC menjadikan titik 2 km dalam trek pada 09:10 dan tamat pada 09:30. Memasukkan 30 minit memberikan masa yang sama.

## Bagaimanakah masa diagihkan?

Setiap titik mendapat bahagian masa berlalu yang berkadar dengan jarak yang telah dilalui. Jarak mengikut lengkok bulatan agung antara titik berturutan, tanpa mengambil kira ketinggian. Titik yang berdekatan menerima sela masa lebih kecil. Kedudukan pendua boleh berkongsi cap masa, dan masa dibundarkan kepada milisaat.

Trek dan segmen diproses mengikut susunan fail. Segmen baharu bermula apabila segmen sebelumnya tamat, tanpa jarak ditambah merentasi jurang. Anggaran tidak merangkumi perhentian atau perubahan kelajuan.

## Apakah yang berubah dalam fail?

Muat turun menambah atau menggantikan masa pada setiap titik trek (`trkpt`). Ketinggian, sambungan, laluan dan titik laluan dikekalkan. Fail asal kekal pada peranti anda. Salinan masih mengandungi data lokasi. Untuk membuang bahagian peribadi, gunakan [pemotong trek GPX](../gpx-track-trimmer/).

Jika sela trek sudah tepat tetapi jam salah, gunakan [pengalih masa GPX](../gpx-time-shifter/) untuk mengekalkan sela tersebut.

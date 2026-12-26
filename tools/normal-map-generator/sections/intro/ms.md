## Cara menukar peta ketinggian kepada peta normal

Pilih imej pegun PNG, JPEG atau WebP atau muatkan contoh jubin timbul. Gunakan peta ketinggian skala kelabu dengan kawasan tinggi yang lebih cerah. Jika alur kelihatan timbul apabila dipaparkan, songsangkan ketinggian. Laraskan kekuatan dan semak hasil pada saiz sebenar sebelum memuat turun PNG.

Peta normal (normal map) mengubah kesan cahaya pada permukaan tanpa menambah geometri. Sambungan antara bata boleh kelihatan lebih dalam tetapi bentuk luar dinding kekal sama. Dalam foto berwarna, kecerahan menentukan ketinggian. Cat, bayang-bayang dan pantulan boleh menyebabkan benjolan yang tidak diingini.

## OpenGL atau DirectX?

Pilih **OpenGL (+Y)** jika arah positif saluran hijau menghala ke atas seperti dalam Godot. Pilih **DirectX (−Y)** untuk arah sebaliknya. Jika pencahayaan kelihatan terbalik secara menegak, tukar format atau songsangkan saluran hijau semasa mengimport. Lakukan satu sahaja. Import PNG sebagai peta normal atau data bukan warna supaya enjin membaca saluran sebagai arah.

## Warna dan tepi imej

Penapis Sobel mengukur kecerunan dalam kawasan 3 × 3 piksel. Tetapan kekuatan menskalakan kecerunan sebelum vektor dinormalkan. Merah, hijau dan biru mengekod komponen X, Y dan Z dalam ruang tangen. Kawasan rata berwarna biru keunguan dengan nilai RGB `128, 128, 255`. Pelayar membaca 8 bit setiap saluran dan memproses ketelusan seolah-olah imej diletakkan pada latar hitam. PNG yang dieksport legap dan mengekalkan saiz asal.

Jika tekstur sudah boleh diulang tanpa sambungan yang kelihatan, sambungkan tepi untuk mengambil sampel dari sisi bertentangan. Apabila pilihan ini dimatikan, penapis mengulang piksel tepi terdekat. Laraskan [kecerahan dan kontras](../image-brightness-contrast/) terlebih dahulu atau semak tekstur GPU dalam [pemapar DDS dan KTX2](../dds-ktx2-viewer/).

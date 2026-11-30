## Mampatkan model GLB dalam pelayar

Buka atau seret dan lepaskan fail `.glb` yang mengandungi semua sumber yang diperlukan, pilih data yang hendak dimampatkan, kemudian pilih **Mampatkan GLB**. Bandingkan saiz fail asal dengan fail yang dimampatkan dan muat turun versi yang lebih kecil. Jika tetapan tidak dapat mengecilkan fail, simpan fail asal. Model kekal pada peranti anda.

**Mampatkan geometri** menggunakan Meshopt untuk data bucu dan indeks yang disokong. Cara data disimpan berubah, manakala nilai asal, bilangan segi tiga, bahan dan data animasi dikekalkan. Saiz fail yang geometrinya sudah dimampatkan mungkin hanya dapat dikurangkan sedikit lagi.

## Kecilkan tekstur terbenam

**Tukar tekstur warna kepada WebP** boleh mengecilkan peta warna PNG dan JPEG yang terbenam. Kurangkan **Kualiti tekstur** untuk mendapatkan fail yang lebih kecil, atau tetapkan **Saiz tekstur maksimum** untuk memendekkan sisi terpanjang tanpa mengubah perkadarannya. Tekstur besar sering menyumbang sebahagian besar daripada saiz fail model yang terperinci.

Penukaran kepada WebP boleh mengubah perincian imej. Peta normal, tekstur data lain dan tekstur warna dengan topeng alfa kekal dalam format asal masing-masing. Bandingkan hasil pada jarak dan pencahayaan yang akan anda gunakan.

## Semak keserasian pemapar

Hasil menunjukkan sambungan pemampatan yang ditambahkan. Untuk glTF 2.0, pemapar perlu menyokong sambungan yang digunakan oleh fail itu, seperti `EXT_meshopt_compression` atau `EXT_texture_webp`. Buka fail yang dimuat turun dalam [Pemapar GLB / glTF](/tools/gltf-viewer/) untuk menyemak model dan bahannya sebelum berkongsi.

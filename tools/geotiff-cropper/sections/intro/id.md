## Potong GeoTIFF berdasarkan batas geografis

Buka GeoTIFF (`.tif` atau `.tiff`) dan buat persegi panjang dengan menyeret pada pratinjau raster. Jika sudah mengetahui area yang dibutuhkan, masukkan koordinat barat, selatan, timur, dan utara. Periksa batas keluaran dan dimensinya dalam piksel, lalu unduh GeoTIFF hasil pemotongan. Gunakan contoh untuk berlatih dengan raster elevasi kecil.

## Masukkan koordinat sesuai sistem raster

Gunakan sistem referensi koordinat yang ditampilkan di atas batas pemotongan. Pada sistem geografis seperti EPSG:4326, X adalah bujur dan Y adalah lintang, keduanya dalam derajat. Pada raster yang memakai proyeksi UTM, X dan Y masing-masing adalah koordinat timur dan utara dalam meter. Alat ini membatasi area pemotongan pada cakupan raster dan menyertakan seluruh piksel yang bertumpang tindih dengan persegi panjang. Batas keluaran yang ditampilkan mengikuti tepi piksel tersebut.

## Pertahankan data raster asli

Berkas hasil pemotongan mempertahankan sistem koordinat, resolusi piksel, kanal, dan nilai NoData berkas sumber. Berkas memakai kompresi tanpa kehilangan data dan dapat dibuka di QGIS atau perangkat lunak GIS lain. Alat ini bekerja dengan GeoTIFF yang berorientasi utara di atas dan memiliki sistem koordinat tertanam. Pemrosesan berlangsung di browser Anda.

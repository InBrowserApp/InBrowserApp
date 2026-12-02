## Pangkas GeoTIFF mengikut sempadan geografi

Buka GeoTIFF (`.tif` atau `.tiff`) dan seret untuk melukis segi empat tepat pada pratonton raster. Jika kawasan yang diperlukan sudah diketahui, masukkan koordinat barat, selatan, timur dan utara. Semak sempadan output dan dimensinya dalam piksel, kemudian muat turun GeoTIFF yang dipangkas. Gunakan contoh untuk berlatih dengan raster ketinggian yang kecil.

## Masukkan koordinat mengikut sistem raster

Gunakan sistem rujukan koordinat yang dipaparkan di atas sempadan pangkasan. Dalam sistem geografi seperti EPSG:4326, X ialah longitud dan Y ialah latitud, kedua-duanya dalam darjah. Bagi raster yang menggunakan unjuran UTM, X dan Y masing-masing ialah koordinat timuran dan utaraan dalam meter. Alat ini mengehadkan kawasan pangkasan kepada liputan raster dan menyertakan keseluruhan piksel yang bertindih dengan segi empat tepat. Sempadan output yang dipaparkan mengikut pinggir sebenar piksel tersebut.

## Kekalkan data raster asal

Fail yang dipangkas mengekalkan sistem koordinat, resolusi piksel, jalur dan nilai NoData sumber. Fail menggunakan pemampatan tanpa kehilangan data dan boleh dibuka dalam QGIS atau perisian GIS yang lain. Alat ini berfungsi dengan GeoTIFF yang berorientasikan utara ke atas dan mempunyai sistem koordinat terbenam. Fail diproses dalam pelayar anda.

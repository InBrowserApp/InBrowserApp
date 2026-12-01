## Cara memetakan koordinat CSV dan Excel

Buka fail CSV, XLSX atau XLS. Letakkan nama lajur pada baris pertama yang mengandungi data, dengan latitud dan longitud dalam lajur berasingan. Pilih lembaran kerja jika buku kerja mempunyai lebih daripada satu. Alat ini mengenali tajuk seperti `latitude` dan `longitude`; pilih lajur sendiri jika anda menggunakan tajuk lain. Pilih lajur label untuk memaparkan nama apabila anda memeriksa titik. Jika CSV tidak dapat dibuka, simpan semula sebagai CSV UTF-8 dalam aplikasi hamparan anda dan cuba lagi.

## Koordinat manakah yang boleh dipetakan?

Gunakan latitud dan longitud WGS 84 dalam darjah perpuluhan, contohnya latitud `40.7128` dan longitud `-74.0060` untuk New York. Julat latitud ialah −90 hingga 90 dan longitud −180 hingga 180. Jika jadual menggunakan X dan Y, tetapkan X sebagai longitud dan Y sebagai latitud. Baris dengan koordinat yang tiada atau tidak sah dikira sebagai baris dilangkau. Alat ini membaca koordinat sedia ada, jadi alamat dan koordinat timur-utara terunjur perlu ditukar dahulu.

## Apakah yang disimpan dalam fail GeoJSON?

Muat turun data titik pada peta sebagai GeoJSON FeatureCollection. Koordinat disimpan mengikut urutan longitud, latitud dan setiap titik yang dieksport mengandungi nilai baris asal sebagai sifat. Hasilnya boleh dibuka dalam GIS atau pemapar GeoJSON lain. Peta dan pemprosesan fail berjalan dalam pelayar anda.

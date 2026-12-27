## Cara menyahkod laluan

Pilih **Nyahkod** dan tampal polyline berkod asal daripada respons carian laluan. Salin koordinat yang terhasil atau semak bentuk laluan pada peta luar talian. Setiap baris bermula dengan latitud, kemudian longitud. GeoJSON menggunakan susunan sebaliknya. Jika anda sudah mempunyai laluan GeoJSON, buka dalam [Pemapar GeoJSON](../geojson-viewer/).

Contohnya, [contoh Google Maps](https://developers.google.com/maps/documentation/utilities/polylinealgorithm?hl=ms) dengan lima tempat perpuluhan dinyahkod kepada tiga titik:

```text
38.5, -120.2
40.7, -120.95
43.252, -126.453
```

Untuk menukar sebaliknya, pilih **Kodkan** dan masukkan satu pasangan koordinat setiap baris. Pisahkan nilai dengan koma, atau gunakan koma bertitik jika menggunakan koma perpuluhan seperti `38,5; -120,2`. Baris kosong dilangkau. Susunan titik mempengaruhi hasil.

## Kejituan yang manakah patut dipilih?

Gunakan **5** untuk format polyline berkod standard Google dan **6** untuk `polyline6` daripada perkhidmatan seperti OSRM. Rentetan tidak menyimpan tetapan ini. Kejituan yang salah boleh menghasilkan koordinat yang kelihatan sah tetapi sepuluh kali lebih kecil atau besar. Semak titik yang diketahui sebelum menggunakan hasilnya.

Pengekodan membundarkan koordinat kepada kejituan yang dipilih dan menyimpan perubahan antara titik berturutan. Penyahkodan tidak dapat memulihkan digit yang hilang akibat pembundaran. Peta menyambungkan titik tanpa mencari jalan atau menghantar koordinat ke pelayan peta.

## Mengapakah polyline gagal dinyahkod?

Garis miring terbalik dalam rentetan JSON dipaparkan sebagai `\\`. Hurai JSON dahulu, kemudian tampal nilai sebenar dengan satu garis miring terbalik bagi setiap pasangan aksara lepas. Jangan sertakan tanda petikan atau nilai yang dikodkan sebagai URL. Alat ini mengendalikan polyline dua dimensi gaya Google, bukan HERE Flexible Polyline.

Untuk trek GPX, tambah pengepala latitud dan longitud, kemudian gunakan [Penukar CSV ke GPX](../csv-to-gpx-converter/).

## Cara mendekode rute

Pilih **Dekode** dan tempel polyline terenkode asli dari respons pencarian rute. Salin koordinat hasilnya atau periksa bentuk rute di peta offline. Setiap baris dimulai dengan lintang, lalu bujur. GeoJSON menggunakan urutan sebaliknya. Jika sudah memiliki rute GeoJSON, buka di [Penampil GeoJSON](../geojson-viewer/).

Sebagai contoh, [contoh Google Maps](https://developers.google.com/maps/documentation/utilities/polylinealgorithm?hl=id) dengan lima angka desimal didekode menjadi tiga titik:

```text
38.5, -120.2
40.7, -120.95
43.252, -126.453
```

Untuk mengubahnya kembali, pilih **Enkode** dan masukkan satu pasangan koordinat per baris. Pisahkan nilai dengan koma, atau gunakan titik koma jika memakai koma desimal seperti `38,5; -120,2`. Baris kosong dilewati. Urutan titik memengaruhi hasil.

## Presisi mana yang harus dipilih?

Gunakan **5** untuk format polyline terenkode standar Google dan **6** untuk `polyline6` dari layanan seperti OSRM. Pengaturan ini tidak disimpan dalam string. Presisi yang salah dapat menghasilkan koordinat yang tampak valid tetapi sepuluh kali lebih kecil atau besar. Periksa titik yang diketahui sebelum menggunakan hasilnya.

Enkode membulatkan koordinat sesuai presisi yang dipilih dan menyimpan perubahan antara titik yang berurutan. Dekode tidak dapat memulihkan angka yang hilang akibat pembulatan. Peta menghubungkan titik tanpa mencari jalan atau mengirim koordinat ke server peta.

## Mengapa polyline gagal didekode?

Garis miring terbalik dalam string JSON ditampilkan sebagai `\\`. Parse JSON terlebih dahulu, lalu tempel nilai sebenarnya dengan satu garis miring terbalik untuk setiap pasangan escape. Jangan sertakan tanda kutip atau nilai yang dienkode sebagai URL. Alat ini menangani polyline dua dimensi bergaya Google, bukan HERE Flexible Polyline.

Untuk trek GPX, tambahkan header lintang dan bujur, lalu gunakan [Konverter CSV ke GPX](../csv-to-gpx-converter/).

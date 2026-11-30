## Cara menukar CSV kepada Parquet

Lepaskan fail CSV dengan pengekodan UTF-8 atau klik **Pilih fail CSV**. Penukar mengesan pemisah lazim seperti koma, koma bernoktah, tab dan garis tegak. Jika pemisah yang dikesan kurang tepat, tukarnya melalui menu **Pemisah**. Biarkan pilihan pengepala diaktifkan untuk menggunakan baris pertama sebagai nama lajur. Nyahaktifkannya jika baris pertama mengandungi data. Cuba fail contoh untuk melihat penukaran tanpa membuka data sendiri.

Semak jenis lajur dan contoh nilai, kemudian pilih **Muat turun Parquet**. Fail Apache Parquet yang dimuat turun menggunakan pemampatan Snappy. Anda boleh menjalankan pertanyaan pada fail itu dengan DuckDB atau membacanya dalam Python dengan pandas dan PyArrow. Parquet menyimpan data mengikut lajur, jadi enjin analitik boleh membaca lajur yang diperlukan sahaja untuk setiap pertanyaan.

## Jenis lajur dan sifar di hadapan

CSV menyimpan nilai sebagai teks. Penukar memeriksa semua baris data dan mencadangkan jenis Parquet bagi setiap lajur. Jenis yang disokong ialah teks, integer 64 bit bertanda, nombor berketepatan ganda, Boolean (`true` atau `false`) dan tarikh kalendar ISO (`YYYY-MM-DD`). Medan kosong dan sel yang tiada menjadi null. Anda boleh menetapkan jenis lajur kepada **Teks** atau memilih jenis lain yang sesuai dengan nilainya.

Rentetan digit dengan sifar di hadapan ditetapkan sebagai **Teks** secara lalai. Kekalkan jenis itu untuk poskod, kod produk dan ID pelanggan supaya nilai seperti `00123` kekal `00123`. Sebagai integer, nilai itu disimpan sebagai `123`. Nombor berketepatan ganda boleh membundarkan nilai perpuluhan. Pilih **Teks** jika nilai perpuluhan perlu dikekalkan tepat seperti dalam fail asal.

## Pemprosesan setempat dan penukaran Parquet kembali kepada CSV

Pelayar membaca dan menukar fail di latar belakang. Tiada apa-apa dimuat naik. Saiz maksimum fail bergantung pada memori yang tersedia dalam pelayar. Ikuti pautan ke Pemapar Parquet untuk memeriksa skema hasil, menyemak imbas baris atau mengeksport seluruh fail Parquet sebagai CSV.

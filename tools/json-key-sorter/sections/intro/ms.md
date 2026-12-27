## Isih kunci JSON sebelum membandingkan fail

Tampal JSON atau buka fail UTF-8. Secara lalai, kunci diisih dalam tertib menaik. Pilih tertib menurun untuk membalikkan perbandingan dalam setiap objek. Salin hasil berformat atau muat turun fail JSON. Pemprosesan berlaku dalam pelayar anda.

Contohnya, `{"z":2,"a":[{"y":1,"b":0},3]}` menjadi `{"a":[{"b":0,"y":1},3],"z":2}` dengan inden ditambah. Objek dalam tatasusunan turut diisih. Nombor `3` kekal di kedudukan kedua kerana susunan tatasusunan boleh membawa makna.

Gunakan susunan yang sama pada kedua-dua versi fail konfigurasi sebelum menggunakan [Perbandingan Teks](../text-diff/). Ini memudahkan perubahan nilai dikesan. Untuk menukar jarak sahaja, gunakan [Pemformat JSON](../json-formatter/).

## Bagaimanakah nama sifat dibandingkan?

Pengisih membandingkan nama yang dinyahkod mengikut unit kod UTF-16 dan membezakan huruf besar dengan huruf kecil. Dalam tertib menaik, `"10"` mendahului `"2"` dan `"Z"` mendahului `"a"`. Susunannya sama bagi semua bahasa antara muka. Rentetan mengekalkan jujukan escape, dan nombor seperti `9007199254740993`, `-0` dan `1.20e+3` mengekalkan ejaan asalnya.

## Mengapa input ditolak?

Nama pendua boleh menyebabkan pembaca JSON membuang sesuatu nilai. Dalam objek yang sama, `"a"` dan `"\u0061"` merujuk kepada kunci yang sama. Selesaikan pendua sebelum mengisih. Setiap objek dalam tatasusunan masih boleh mempunyai kunci `"a"` sendiri.

Gunakan JSON ketat dengan tanda petikan berganda. Untuk ulasan, koma di hujung atau tanda petikan yang tiada, semak perubahan yang dicadangkan oleh [Pembaikan JSON](../json-repair/). Hadnya ialah input 1 MiB, 50,000 nilai termasuk bekas, 64 aras sarang dan output berformat 2 MiB. Inden boleh menjadikan fail yang bersarang dalam jauh lebih besar.

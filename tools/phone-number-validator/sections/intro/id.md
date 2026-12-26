## Cara memeriksa nomor telepon

Masukkan satu nomor yang diawali tanda tambah dan kode negara. Untuk nomor nasional, pilih negara atau wilayah tempat nomor diterbitkan. Tanda `+` di awal diutamakan daripada wilayah yang dipilih. Untuk menemukan beberapa nomor dalam email atau dokumen, gunakan [Ekstraktor Nomor Telepon](../phone-number-extractor/).

Misalnya, pilih Britania Raya dan masukkan `020 7946 0958`. Angka nol di awal adalah awalan panggilan nasional. Nomor yang sama dalam format internasional adalah `+44 20 7946 0958`. Pertahankan angka asli saat memasukkan nomor nasional. Di beberapa negara, termasuk Italia, angka nol di awal dapat menjadi bagian dari nomor internasional.

## Format mana yang harus disalin?

- **E.164** menggunakan tanda tambah dan maksimal 15 digit termasuk kode negara. Pada contoh ini, simpan `+442079460958` dalam database kontak. Gunakan bidang teks untuk mempertahankan tanda tambah.
- **Internasional** dan **Nasional** menggunakan spasi dan tanda baca yang umum untuk tampilan. Format nasional mengasumsikan pembaca mengetahui wilayahnya.
- **Tautan telepon** menyediakan URI untuk situs web atau [vCard](../vcard-generator/). Masukkan `+1 202 555 0148 ext. 23` untuk mendapatkan `tel:+12025550148;ext=23`. Ekstensi ditampilkan terpisah dari nomor utama dan tidak termasuk dalam E.164.

## Apa arti hasil yang valid?

Panjang yang memungkinkan saja tidak cukup. Pemeriksa juga menggunakan aturan penomoran libphonenumber-js untuk memeriksa digit. Rentang nomor yang baru diperkenalkan mungkin belum tersedia sampai aturan diperbarui. Kode layanan singkat dan nomor darurat berada di luar cakupan pemeriksaan ini.

Nomor tetap berada di browser Anda. Tidak ada panggilan atau pesan yang dikirim. Hasil yang cocok tidak membuktikan bahwa seseorang memiliki nomor tersebut atau nomor itu dapat menerima panggilan atau pesan teks.

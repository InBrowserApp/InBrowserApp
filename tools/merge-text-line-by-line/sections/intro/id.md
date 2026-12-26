## Cara menggabungkan dua kolom per baris

Tempel setiap daftar ke kolom masing-masing dengan urutan yang sama. Baris pertama digabungkan dengan baris pertama, baris kedua dengan baris kedua, dan seterusnya. Anda dapat memasangkan nama dengan alamat email, menggabungkan nama depan dan belakang, atau menambahkan label ke kode produk tanpa rumus spreadsheet.

Misalnya, tempel kode produk dan label berikut ke kolom terpisah. Pilih **Khusus** dan masukkan `-` dengan satu spasi di setiap sisi tanda hubung.

| Kolom pertama | Kolom kedua | Teks gabungan |
| ------------- | ----------- | ------------- |
| A01           | Blue        | A01 - Blue    |
| A02           |             | A02 -         |
| A03           | Red         | A03 - Red     |

Baris kosong membuat `Red` tetap berpasangan dengan `A03`. Hasil kedua tetap diakhiri pemisah, termasuk spasi terakhirnya.

## Bagaimana jika panjang daftar berbeda?

Daftar yang lebih panjang menentukan jumlah baris hasil. Entri yang tidak ada dibiarkan kosong dan pemisah tetap ada di setiap baris. Satu tanda pindah baris di akhir kolom mengakhiri baris terakhir. Setiap tanda pindah baris tambahan menambah satu baris kosong. Spasi dan entri duplikat tetap dipertahankan.

Pilih **Tab** untuk menempelkan hasil ke dua kolom spreadsheet, **Spasi** untuk nama, atau **Tanpa pemisah** untuk menyambung potongan kode secara langsung. Gunakan **Tukar kolom** untuk membalik urutannya. Salin hasil atau unduh file teks UTF-8. Nilai berupa teks biasa, jadi periksa data yang tidak tepercaya sebelum menempelkannya ke spreadsheet yang menjalankan rumus.

## Jika urutan baris berbeda

Jika urutan daftar berbeda, [gabungkan file CSV berdasarkan kolom yang cocok](../join-csv-files/), seperti ID produk. Untuk memasangkan setiap entri dengan setiap pilihan yang mungkin, gunakan [Generator Kombinasi Daftar](../list-combination-generator/). Untuk menyambung seluruh dokumen secara berurutan, [gabungkan file teks](../merge-text-files/).

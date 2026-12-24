## Gabungkan file JSON secara berurutan

Pilih dua atau lebih file JSON UTF-8. Setiap file harus berisi satu nilai JSON lengkap. Pindahkan file ke atas atau bawah untuk menentukan urutan, atau urutkan berdasarkan nama agar `part2.json` berada sebelum `part10.json`. Periksa pratinjau, lalu salin hasil atau unduh `merged.json`. Pemrosesan berlangsung di browser Anda.

## Gabungkan array dan objek bertingkat

Untuk halaman terpisah dari respons API, menggabungkan `[1, 2]` dan `[2, 3]` menghasilkan `[1, 2, 2, 3]`. Urutan dan duplikat dipertahankan. Aturan yang sama berlaku untuk array di dalam objek.

Untuk file konfigurasi, objek digabungkan berdasarkan kunci. Menggabungkan `{"ui":{"theme":"light","size":12}}` dengan `{"ui":{"theme":"dark"}}` mempertahankan `size` pada 12 dan mengubah `theme` menjadi `"dark"`. Jika nilai yang cocok bukan dua array atau dua objek, nilai berikutnya digunakan. Ini termasuk `null`, yang menggantikan nilai sebelumnya alih-alih menghapus kunci. Periksa jumlah penggantian sebelum mengunduh.

## Pisahkan setiap dokumen

Pilih **satu item array per file** untuk mempertahankan setiap nilai akar, termasuk string, angka, dan tipe campuran. Misalnya, `[1, 2]` dan `[3]` menjadi `[[1, 2], [3]]`. ID numerik besar mempertahankan digitnya.

Untuk file dengan satu nilai JSON per baris, gunakan [konverter JSON dan JSONL](/id/tools/json-jsonl-converter/) terlebih dahulu. Untuk memeriksa perubahan antara dua versi, gunakan [alat perbandingan JSON](/id/tools/json-diff-path/).

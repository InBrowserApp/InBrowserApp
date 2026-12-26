## Tukar senarai URL kepada penanda halaman pelayar

Tampal satu alamat web lengkap setiap baris atau buka fail TXT, CSV atau TSV berkod UTF-8. Senarai biasa menggunakan setiap URL sebagai tajuk penanda halaman. Untuk menamakan pautan dan menyusunnya dalam folder, salin jadual daripada Excel atau Google Sheets termasuk baris pengepala.

### Tukar CSV kepada penanda halaman dengan folder

Gunakan nama lajur `URL`, `Title` dan `Folder` dalam apa-apa susunan. Hanya `URL` diperlukan. Pisahkan lajur dengan koma, koma bertitik atau tab. Dalam fail yang dipisahkan koma, apit tajuk yang mengandungi koma dengan tanda petikan berganda.

```csv
URL,Title,Folder
https://example.org/guide,"Guide, part 1",Work/Reading
https://example.org/news,News,Work
```

Ini menghasilkan folder Work yang mengandungi News dan subfolder Reading yang mengandungi panduan. Gunakan `/` antara nama folder, sehingga 20 peringkat. Kosongkan folder untuk penanda halaman pada peringkat teratas. Laluan yang sama berkongsi folder. URL berulang dikekalkan supaya sumber yang sama boleh muncul dalam folder berlainan.

### Import fail HTML yang dimuat turun

Semak rekod yang dilangkau sebelum memuat turun `bookmarks.html`. Hanya URL HTTP dan HTTPS lengkap tanpa butiran log masuk terbenam diterima. Pratonton menunjukkan sehingga 50 penanda halaman. Fail muat turun mengandungi semua penanda halaman yang diterima dalam format Netscape Bookmarks HTML.

Dalam Chrome atau Edge pada desktop, buka pengurus penanda halaman atau kegemaran dan pilih pilihan import daripada fail HTML. Dalam Firefox, buka pengurus penanda halaman, pilih import dan sandaran, kemudian import penanda halaman daripada HTML. Mengimport semula fail boleh menghasilkan pendua.

Untuk mengumpulkan alamat daripada nota, [ekstrak URL daripada teks](/ms/tools/url-extractor/). Untuk menyemak hamparan sebelum mengimport, buka [Editor CSV](/ms/tools/csv-editor/).

## Cara mengekspor langganan YouTube ke pembaca RSS

Di Google Takeout, pilih YouTube dan YouTube Music. Di daftar data yang disertakan, pilih langganan. Buat ekspor, unduh arsipnya, lalu ekstrak isinya. Buka `subscriptions.csv` di sini. Nama file dan folder bisa berbeda tergantung bahasa akun Anda.

Gunakan file CSV asli dengan urutan kolom ID channel, URL channel, lalu nama channel. Alat ini membaca file hasil ekstraksi langsung di browser tanpa masuk ke akun Anda, mengunggah daftar langganan, atau meminta halaman channel dari YouTube.

## Pilih channel dan unduh OPML

Awalnya semua channel yang valid sudah dipilih. Cari berdasarkan nama atau ID channel, lalu hapus centang pada channel yang ingin Anda kecualikan. Untuk mengekspor beberapa channel saja, kosongkan kolom pencarian, batalkan pilihan semua hasil, lalu pilih channel yang Anda inginkan. Pilihan tetap tersimpan saat Anda mengubah pencarian.

Unduh file OPML dan gunakan opsi impor di pembaca RSS Anda. Semua feed dikelompokkan dalam folder YouTube. Gunakan [editor OPML](../opml-editor/) untuk mengganti nama atau menata ulang feed. Jika pembaca RSS menerima URL feed satu per satu, salin URL yang dipilih. Setiap URL berada di baris tersendiri.

## Bagaimana dengan duplikat dan channel yang hilang?

Setiap ID channel unik menghasilkan satu URL feed dengan format `https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID`. Konverter mempertahankan kemunculan pertama setiap ID dan menggunakan ID sebagai nama jika kolom nama kosong. Baris tanpa ID yang valid dilewati. Konverter tidak memeriksa apakah channel masih tersedia.

File OPML berisi daftar langganan. File ini tidak berisi video dan tidak mengubah akun YouTube Anda. Untuk mengolah data video yang pernah Anda tonton, gunakan [konverter histori tontonan YouTube ke CSV](../youtube-watch-history-to-csv/).

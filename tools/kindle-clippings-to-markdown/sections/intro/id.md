## Ekspor sorotan dan catatan Kindle ke Markdown

Jika Kindle menyimpan berkas `My Clippings.txt`, hubungkan melalui USB dan cari di folder documents. Salin berkas ke komputer, lalu buka di sini. Nama berkas dapat berbeda sesuai bahasa perangkat. Anda juga dapat menempel beberapa entri lengkap untuk memulai.

Pilih satu buku atau biarkan semua buku terpilih. Salin Markdown ke catatan atau simpan berkas `.md` di vault Obsidian. Untuk memeriksa tampilannya, tempel hasilnya ke [pratinjau Markdown](/id/tools/markdown-previewer/).

## Cara entri dikelompokkan

Setiap blok dimulai dengan baris buku, diikuti baris berawalan tanda hubung yang biasanya berisi lokasi dan tanggal. Sepuluh tanda sama dengan (`==========`) memisahkan entri. Misalnya, kliping berjudul `Field Notes (A. Reed)` dengan teks `Look for the tide line.` menghasilkan judul `## Field Notes (A. Reed)`, metadata asli sebagai butir daftar, dan kutipan `> Look for the tide line.`.

Seluruh baris buku, termasuk penulis jika ada, menentukan kelompok. Buku muncul sesuai urutan pertama ditemukan. Dalam setiap buku, urutan berkas, entri berulang, dan penanda tanpa teks dipertahankan. Metadata tetap dalam bahasa aslinya, sehingga perubahan bahasa perangkat tidak mengharuskan penerjemahan tanggal atau label lokasi.

## Mengapa sorotan mungkin hilang

Periksa berkas sumber terlebih dahulu. Berkas mungkin dibuat sebelum sorotan terbaru atau memuat pemberitahuan batas kliping dari penerbit. Konverter hanya membaca berkas lokal ini dan tidak dapat memulihkan teks yang hilang atau menyinkronkan akun Amazon. Buku catatan yang diekspor sebagai HTML atau tabel CSV memakai format berbeda.

Jika blok tidak memiliki baris judul atau metadata, periksa nomor blok yang dilaporkan dalam berkas asli. Hitung blok yang tidak kosong mulai dari 1. Tanda baca Markdown diberi escape bila perlu agar teks tidak menjadi pemformatan. Periksa catatan pribadi sebelum membagikan berkas atau [mengubahnya menjadi PDF](/id/tools/markdown-to-pdf-converter/).

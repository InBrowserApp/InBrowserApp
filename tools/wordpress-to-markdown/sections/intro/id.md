## Cara mengekspor pos WordPress ke Markdown

Di dasbor WordPress, buka **Peralatan → Ekspor**. Pilih semua isi, pos, atau laman, lalu unduh berkas ekspor. WordPress menyebut format XML ini **WXR** (WordPress eXtended RSS). Jika Anda menerima ZIP, ekstrak terlebih dahulu dan buka satu file XML setiap kali. Untuk situs besar, ekspor pos secara bertahap berdasarkan rentang tanggal.

Cari berdasarkan judul untuk melihat pratinjau kode sumber Markdown dari pos atau laman. Anda bisa menyalinnya, mengunduh satu file `.md`, atau menyimpan semua file hasil konversi dalam satu ZIP. Pencarian hanya mengubah daftar pratinjau.

## Apa isi setiap file?

Metadata YAML di awal file memuat judul, jenis konten, slug asli, tanggal terbit, kategori, dan tag jika tersedia. Misalnya, pos dengan slug `river-walk` bisa disimpan sebagai `1-river-walk.md`. Angka di awal nama file membedakan file dengan slug yang sama.

Konverter mengubah judul bagian, daftar, penekanan teks, tautan, dan kode dari isi pos yang tersimpan. Misalnya, `<h2>Rute</h2>` menjadi `## Rute`. Periksa shortcode, blok khusus, tabel, dan konten tersemat secara manual. Konverter tidak dapat menjalankan plugin WordPress atau membuat ulang tampilan tema.

## Apa yang tidak disertakan dalam ZIP?

Hanya pos dan laman yang telah terbit tanpa perlindungan kata sandi yang disertakan. Draf, pos privat, lampiran, dan jenis pos khusus dihitung sebagai item yang dilewati. Komentar, kata sandi, dan kolom khusus tidak disertakan.

Tautan gambar tetap mengarah ke lokasi asli. Cadangkan media secara terpisah sebelum menutup situs. Periksa Markdown dan tautannya sebelum menerbitkan atau membuka file di aplikasi yang memuat gambar dari situs lain. Gunakan [pemeriksa tautan lokal Markdown](/id/tools/markdown-local-link-checker/) setelah memindahkan file atau [konverter HTML ke Markdown](/id/tools/html-to-markdown-converter/) untuk satu potongan HTML.

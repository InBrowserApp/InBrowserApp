## Pisahkan file VCF menjadi kontak individual

Aplikasi telepon atau email dapat mengekspor seluruh buku alamat sebagai satu file VCF. Jika aplikasi lain hanya mengimpor orang pertama, pisahkan file sebelum mengimpornya. Pilih file, biarkan **Kontak per file** pada 1 dan pilih **Pisahkan VCF**. Unduh file bernomor untuk kontak tertentu atau ekstrak ZIP untuk mendapatkan semua file.

## Buat kelompok lebih kecil untuk impor

Atur jumlah kontak per file sesuai batas impor aplikasi tujuan. Dengan **105 kontak** dan ukuran kelompok **50**, file berisi kontak 1–50, 51–100, dan 101–105 dalam urutan asli. Nomor file mengacu pada urutan ekspor, yang dapat berbeda dari urutan di aplikasi kontak.

## Apa yang terjadi pada foto dan nomor telepon?

Pemecah mempertahankan rekaman vCard lengkap, termasuk beberapa nomor telepon, foto tertanam, dan bidang khusus. Kontak berulang tetap ada. Untuk menghapus salinan identik atau menggabungkan kembali file, gunakan [Penggabung VCF](/id/tools/vcf-merger/). Untuk meninjau detail kontak dalam spreadsheet, gunakan [konverter vCard ke CSV](/id/tools/vcard-csv-converter/).

File harus berisi vCard lengkap versi 2.1, 3.0, atau 4.0. Setiap kartu dimulai dengan `BEGIN:VCARD` dan diakhiri `END:VCARD`. Jika ekspor berakhir di tengah kartu, ekspor ulang buku alamat. Pemrosesan tetap di browser. File unduhan berisi data pribadi, jadi bagikan hanya kartu yang ingin dikirim.

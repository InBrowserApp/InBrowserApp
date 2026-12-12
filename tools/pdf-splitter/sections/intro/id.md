## Pisahkan PDF menjadi bab atau ekstrak halaman pilihan

Buka PDF dan pilih **Pisahkan berdasarkan markah** untuk memisahkan panduan, laporan, atau buku yang memiliki markah menjadi file per bab. Untuk menyimpan beberapa halaman saja, gunakan **Rentang halaman** atau kisi halaman. Kedua metode berjalan secara lokal di browser Anda.

## Cara memisahkan PDF berdasarkan markah

1. Pilih **Pisahkan berdasarkan markah**. Mulai dengan tingkat 1 untuk bab utama. Jika PDF memiliki markah bertingkat, tingkat 2 mencakup bab dan subbagiannya.
2. Periksa nama file dan rentang halaman. Setiap file berakhir tepat sebelum bab berikutnya dimulai. Angka di awal nama file menjaga urutan halaman meskipun judul berulang.
3. Pilih **Buat ZIP**, lalu **Unduh ZIP** untuk menyimpan PDF terpisah.

Misalnya, jika laporan 20 halaman memiliki markah bab pada halaman 3, 8, dan 15, ZIP berisi halaman awal 1–2 dan tiga bab pada halaman 3–7, 8–14, dan 15–20. Markah pada halaman yang sama hanya menghasilkan satu pemisahan. Markah di tengah halaman memulai bab dari bagian atas halaman itu.

Tautan langsung ke halaman di luar setiap file hasil akan dihapus saat halaman disalin. Daftar isi tercetak mungkin tidak memiliki markah PDF. Tautan eksternal dan markah tanpa tujuan halaman dilewati. Untuk menentukan awal bab sendiri, tambahkan markah di [Editor Markah PDF](../pdf-bookmark-editor/) atau masukkan rentangnya sendiri.

## Cara kerja rentang halaman

Gunakan nomor halaman dan rentang inklusif yang dipisahkan koma.
`1-3,5,8-10` memilih halaman 1, 2, 3, 5, 8, 9, dan 10. Sebuah halaman
hanya dapat muncul satu kali dalam ekspresi, dan rentang menurun seperti `7-4`
ditolak agar urutan keluaran tetap jelas dan dapat diprediksi.

Untuk satu PDF keluaran, halaman yang dipilih disalin ke satu dokumen baru
dalam urutan yang ditampilkan oleh ekspresi rentang. Untuk beberapa PDF
keluaran, "satu file per rentang" mempertahankan setiap segmen yang diketik
tetap bersama, sedangkan "satu file per halaman" membuat PDF terpisah untuk
setiap halaman yang dipilih.

## Catatan privasi

PDF diproses secara lokal di browser Anda dan tidak diunggah oleh alat ini.
Tautan unduhan yang dibuat adalah URL objek sementara yang hanya ada di tab
saat ini. Tinjau file hasil sebelum membagikannya, karena halaman yang disalin
masih dapat berisi metadata tertanam, anotasi, nilai formulir, atau konten
tersembunyi dari dokumen asli.

## Batasan

PDF yang terenkripsi, dilindungi kata sandi, atau rusak mungkin tidak dapat
dibuka di pustaka PDF di browser. Pemisah ini menyalin halaman ke PDF baru,
tetapi bukan alat untuk menghapus informasi sensitif secara visual dan tidak
menjamin seluruh metadata dokumen terhapus. Untuk penghapusan informasi
sensitif demi kebutuhan hukum, perbaikan aksesibilitas, atau optimasi lanjutan,
gunakan editor PDF khusus setelah pemisahan.

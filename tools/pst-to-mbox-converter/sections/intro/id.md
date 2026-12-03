## Cara mengubah folder PST Outlook ke MBOX

Pilih atau seret File Data Outlook (`.pst`) ke sini. Pilih folder email seperti Kotak Masuk atau Item Terkirim, lalu klik **Ekspor ke MBOX**. Unduh file `.mbox` setelah siap. File MBOX berisi pesan yang berada langsung di folder yang dipilih. Untuk memindahkan subfolder, pilih subfolder tersebut dan ulangi ekspor. Coba folder kecil terlebih dahulu dan periksa isinya di aplikasi email baru sebelum memindahkan folder lainnya.

Jika belum punya PST, buka Outlook klasik untuk Windows, lalu pilih **File → Buka dan Ekspor → Impor/Ekspor → Ekspor ke file → File Data Outlook (.pst)**. Pilih folder yang akan dicadangkan. Sertakan subfolder jika ingin mengekspornya satu per satu nanti. Jika sudah punya cadangan PST, buka langsung di sini.

## Cara mengimpor MBOX ke Apple Mail atau Thunderbird

- **Apple Mail di Mac.** Di Mail, pilih **File → Impor Kotak Surat**, pilih **File dalam format mbox**, lalu pilih file hasil unduhan. Cari pesan yang telah diimpor di bagian **Impor** pada bilah samping, lalu pindahkan ke kotak surat yang diinginkan.
- **Thunderbird.** Pasang [pengaya ImportExportTools NG](https://addons.thunderbird.net/en-US/thunderbird/addon/importexporttools-ng/). Di bagian **Folder Lokal**, klik kanan pada folder tujuan, buka menu pengaya, lalu pilih opsi untuk mengimpor file MBOX.

Anda juga bisa membuka file hasil ekspor di [Penampil MBOX](../mbox-viewer/) untuk memeriksa pesan sebelum mengimpornya. Jika ingin memisahkan pesan menjadi file email individual, gunakan [Konverter MBOX ke EML](../mbox-to-eml-converter/).

## Apa saja yang ikut diekspor?

MBOX menyimpan beberapa pesan dalam satu file. Konverter ini menyusun kembali setiap email dari PST, termasuk tanggal yang tersimpan jika tersedia, teks biasa dan HTML yang dapat dibaca, serta file lampiran yang tersimpan bersama pesan. Kontak, entri kalender, dan tugas tetap berada di PST. Kategori dan aturan Outlook tetap berada di Outlook. Tanggal dan waktu yang tersimpan ditulis dalam UTC. Item Outlook yang disematkan dan email yang isi pesannya hanya tersimpan dalam format RTF mungkin tidak lengkap. Jika muncul pemberitahuan bahwa ada konten yang tidak disertakan, bandingkan folder yang terdampak dengan arsip asli sebelum memakai hasil ekspor sebagai cadangan.

Browser membaca PST dan membuat MBOX langsung di perangkat Anda. Anda bisa mengonversi arsip yang sudah ada tanpa masuk ke akun atau menginstal Outlook. Untuk arsip yang besar, mulailah dengan folder email yang lebih kecil. Jika Anda punya file cache OST, ekspor PST dari Outlook terlebih dahulu.

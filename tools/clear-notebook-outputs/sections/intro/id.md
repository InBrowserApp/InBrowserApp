## Cara menghapus semua output notebook Jupyter

Pilih file `.ipynb` UTF-8 dalam format notebook 4. Unduh salinan bersih dan buka di JupyterLab atau VS Code. File asli tetap tidak berubah. Anda juga dapat memeriksa salinan di [penampil notebook](../notebook-viewer/).

Misalnya, jika sel mencetak log dan menampilkan grafik, kedua output hilang. Kode yang membuatnya tetap ada. Jalankan kembali sel di lingkungan yang sesuai untuk membuat ulang hasil. Menghapus plot tertanam yang besar dapat memperkecil notebook dan memudahkan peninjauan perubahan kode di Git.

## Apa yang berubah dalam file?

Setiap sel kode mendapat daftar `outputs` kosong dan `execution_count` bernilai null. Ini menghapus hasil tersimpan, termasuk traceback kesalahan, bahkan pada sel yang diciutkan. Alat juga menghapus `metadata.widgets` dari notebook agar data widget interaktif tersimpan tidak ikut dalam salinan.

Urutan sel, ID, teks sumber, lampiran, dan metadata lain tetap utuh. Periksa rahasia dan informasi pribadi sebelum berbagi. Menghapus output tidak menghapus riwayat Git. Jika memerlukan laporan dengan grafik tetap terlihat, [ekspor notebook asli ke PDF](../ipynb-to-pdf-converter/).

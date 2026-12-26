## Cara mengosongkan semua output buku nota Jupyter

Pilih fail `.ipynb` UTF-8 dalam format buku nota 4. Muat turun salinan bersih dan buka dalam JupyterLab atau VS Code. Fail asal kekal tidak berubah. Anda juga boleh menyemak salinan dalam [pemapar buku nota](../notebook-viewer/).

Contohnya, jika sel mencetak log dan memaparkan carta, kedua-dua output hilang. Kod yang menghasilkannya kekal. Jalankan sel semula dalam persekitaran sesuai untuk menjana semula hasil. Mengosongkan plot terbenam yang besar boleh mengecilkan buku nota dan memudahkan semakan perubahan kod dalam Git.

## Apa yang berubah dalam fail?

Setiap sel kod mendapat senarai `outputs` kosong dan `execution_count` bernilai null. Ini mengosongkan hasil tersimpan, termasuk jejak ralat, walaupun dalam sel yang diruntuhkan. Alat ini juga membuang `metadata.widgets` daripada buku nota supaya data widget interaktif tersimpan tidak dibawa bersama salinan.

Susunan sel, ID, teks sumber, lampiran dan metadata lain kekal utuh. Semak rahsia dan maklumat peribadi sebelum berkongsi. Mengosongkan output tidak memadam sejarah Git. Jika memerlukan laporan dengan carta masih kelihatan, [eksport buku nota asal ke PDF](../ipynb-to-pdf-converter/).

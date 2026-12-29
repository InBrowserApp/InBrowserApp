## Mesej Discord manakah yang boleh saya eksport?

[Pakej data Discord](https://support.discord.com/hc/en-us/articles/360004957991-Your-Discord-Data-Package) mengandungi mesej yang **anda sendiri hantar** dalam mesej langsung, sembang kumpulan dan saluran pelayan. Minta salinan di Tetapan Pengguna → Data & Privasi. Arkib tidak menyertakan balasan orang lain atau mesej yang anda padam, jadi perbualan penuh tidak dapat dibina semula.

## Gabungkan saluran atau eksport satu saluran

Buka ZIP untuk menggabungkan folder saluran. Hanya fail JSON yang mengandungi mesej dibaca. Untuk satu saluran, ekstrak `messages.json` daripada foldernya dan buka fail itu sahaja. Pakej lama dengan `messages.csv` sudah mengandungi fail CSV dan tidak diproses oleh alat ini.

Hadnya ialah 512 MiB setiap ZIP, 32 MiB setiap fail mesej, jumlah 512 MiB fail mesej dan 500,000 mesej.

Setiap baris mengekalkan masa penghantaran asal, ID mesej, teks dan pautan lampiran. Contohnya, mesej dalam `Messages/c123456789012345678/messages.json` mempunyai nilai `123456789012345678` dalam lajur `channel_id`. Fail JSON yang dibuka secara berasingan tiada maklumat folder, jadi lajur ini kosong. Pautan boleh tamat tempoh. CSV menyimpan pautan tanpa memuat turun lampiran.

## Kekalkan ID panjang dalam Excel

Pilih **Data → From Text/CSV** dan tetapkan kedua-dua lajur ID kepada **Text** sebelum memuatkan data. Membuka CSV secara terus boleh menyebabkan Excel membundarkan ID yang melebihi 15 digit. Fail UTF-8 menggunakan koma sebagai pemisah dan tanda petik untuk mengekalkan pemisah baris dalam mesej. Apostrof di awal sel menghalang kandungannya daripada ditafsirkan sebagai formula.

Tapis mengikut saluran dalam [editor CSV](../csv-editor/). Sebelum berkongsi petikan, semak jika teks mengandungi maklumat peribadi dan [alih keluar lajur sensitif](../csv-column-redactor/) seperti pautan lampiran.

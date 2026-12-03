## Bandingkan aktiviti rangkaian sebelum dan selepas pelancaran

Bandingkan dua fail eksport HTTP Archive (HAR) untuk mengetahui perkara yang berubah apabila halaman yang sama dimuatkan atau tindakan yang sama dilakukan. Cari permintaan tambahan selepas pelancaran, kenal pasti panggilan API yang semakin perlahan atau semak sama ada aset baharu menambah bilangan bait yang dihantar melalui rangkaian. Kedua-dua rakaman dibaca dalam pelayar anda.

## Rakam dua fail HAR

1. Buka alat pembangun pelayar anda dan pergi ke panel **Network**. Kosongkan senarai permintaan dan muat semula halaman atau ulang tindakan yang ingin diukur.
2. Eksport log rangkaian sebagai fail HAR. Dalam Chrome, gunakan **Export HAR (sanitized)**.
3. Selepas perubahan, ulangi rakaman dengan tetapan cache dan had kelajuan yang sama. Muatkan rakaman asal di bahagian **Sebelum** dan rakaman kedua di bahagian **Selepas**.

## Baca hasil perbandingan

Permintaan dipadankan berdasarkan kaedah HTTP dan URL penuh, termasuk rentetan pertanyaan. Jika permintaan yang sama muncul beberapa kali, kemunculan pertama dipadankan dengan kemunculan pertama dalam rakaman yang satu lagi, kemudian yang kedua dengan yang kedua, dan seterusnya. Perubahan nama fail aset atau rentetan pertanyaan akan dipaparkan sebagai satu permintaan baharu dan satu permintaan yang tiada.

Setiap baris menunjukkan tempoh, saiz pindahan respons, dan status HTTP sebelum dan selepas. Perubahan tempoh daripada 120 ms kepada 340 ms dipaparkan sebagai +220 ms. Pilih **Kenaikan tempoh terbesar** untuk melihat permintaan yang paling perlahan berbanding rakaman asal. Pilih **Kenaikan saiz pindahan terbesar** untuk mencari respons yang bertambah saiz. Saiz pindahan diambil daripada nilai yang direkodkan jika ada. Jika tiada, saiz pengepala dan badan respons yang direkodkan dijumlahkan. Tanda sengkang bermakna nilai tidak tersedia atau permintaan itu tiada.

Beberapa permintaan boleh berjalan serentak. Bandingkan rakaman daripada aliran kerja yang sama. Ulangi rakaman jika cache, keadaan rangkaian atau trafik latar belakang mungkin menyebabkan perbezaan.

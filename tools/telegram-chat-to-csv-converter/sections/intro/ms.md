## Bagaimana mengeksport sembang Telegram kepada CSV?

Dalam Telegram Desktop, buka perbualan, gunakan menu tiga titik dan pilih **Eksport sejarah bual**. Pilih JSON sebagai format. Anda boleh menyahpilih media jika hanya memerlukan teks mesej. Selepas eksport selesai, buka `result.json` di sini.

Jika eksport akaun mengandungi beberapa perbualan dalam `chats.list`, pilih satu sembang. Pratonton dan muat turun hanya merangkumi perbualan itu. Buka fail UTF-8 dalam [editor CSV](/ms/tools/csv-editor/) atau [tukar CSV kepada Excel](/ms/tools/csv-to-xlsx-converter/).

## Apakah kandungan setiap baris?

Satu mesej boleh mengandungi teks biasa dan cebisan berformat. Contohnya, `["Meet at ", {"type":"bold","text":"10"}]` menjadi `Meet at 10` dalam satu sel. CSV mengekalkan pemisah baris dan teks pautan yang kelihatan. Pemformatan digugurkan dan fail berpaut tidak dimuat turun.

Setiap baris merangkumi ID sembang dan mesej, tarikh asal, penghantar, teks mesej serta ID balasan atau laluan media jika ada. Peristiwa perkhidmatan merekodkan pelaku dan tindakan. Foto tanpa kapsyen boleh mempunyai laluan tetapi tiada teks. Tarikh kekal seperti dieksport tanpa penukaran zon masa.

## Mengapa sesetengah rekod dilangkau?

Entri tanpa ID mesej atau tarikh, atau dengan jenis mesej yang tidak dikenal pasti, dilangkau. Hamparan tidak mengandungi buku alamat akaun, tetapi nama, ID dan laluan fail masih boleh mengenal pasti orang. [Sunting lajur sensitif](/ms/tools/csv-column-redactor/) sebelum berkongsi. Nilai yang boleh dijalankan sebagai formula hamparan diawali apostrof.

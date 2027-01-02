## Cara menukar eksport DeepSeek kepada Markdown

Buka fail ZIP daripada eksport data DeepSeek anda. Anda juga boleh membuka satu fail JSON pada satu masa. Dalam arkib yang lebih baharu, pilih perbualan dalam `chat_sessions`. Fail `chat_session_index.json` menyenaraikan perbualan tanpa kandungan mesej. Untuk eksport lama, pilih `conversations.json`.

Cari mengikut tajuk dan pilih perbualan untuk melihat pratonton Markdown sebagai teks biasa. Salin teks itu atau simpan satu fail **.md**. Butang ZIP memuat turun **semua perbualan yang boleh dibaca** walaupun carian sedang aktif. Nombor pada nama fail membezakan nota yang mempunyai tajuk yang sama.

## Balasan manakah yang muncul dalam nota?

Nota bermula dengan tajuk perbualan, diikuti subtajuk bagi soalan anda dan balasan DeepSeek. Senarai serta penanda awal dan akhir blok kod dalam teks asal dikekalkan. Blok penaakulan, hasil carian web, panggilan alat dan lampiran tidak disertakan.

Jika anda meminta dua versi rancangan perjalanan, hanya cabang yang dipilih dalam eksport disertakan. Penukar menjejaki pautan ke mesej induk bermula daripada `current_message_id` atau `current_node`. Jika tiada pilihan dibuat, hanya perbualan dengan satu laluan yang jelas diterima. Rantaian mesej yang kabur atau terputus dan perbualan tanpa teks yang boleh dibaca akan dilangkau. Simpan arkib asal untuk mengakses balasan alternatif dan fail.

## Had dan privasi

Pemprosesan berlaku dalam pelayar anda. Saiz setiap fail JSON boleh mencapai 64 MiB dengan jumlah keseluruhan sehingga 256 MiB bagi semua fail JSON dan maksimum 10,000 perbualan. Jika ZIP mengandungi arkib lain, gunakan [pemapar arkib](../archive-viewer/) untuk mencari fail perbualan.

Pratonton tidak memuatkan imej atau pautan daripada sumber luar. Semak teks sensitif dan rujukan luar sebelum berkongsi nota atau membukanya dalam aplikasi lain. Untuk salinan yang boleh dicetak, gunakan [penukar Markdown kepada PDF](../markdown-to-pdf-converter/).

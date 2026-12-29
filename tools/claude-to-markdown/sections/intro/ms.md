## Cara menukar eksport Claude kepada Markdown

Dalam Claude di web atau desktop, buka **Tetapan → Privasi** dan minta eksport data. Muat turun ZIP daripada e-mel apabila siap. Buka ZIP itu di sini, atau ekstraknya dan pilih `conversations.json` sahaja. Log sesi Claude Code dan pautan sembang dikongsi menggunakan format lain.

Jika anda hanya menerima `manifest.json`, muat turun fail ZIP melalui pautan dalam fail tersebut. Buka satu demi satu dan ekstrak nota daripada setiap fail ZIP ke folder berasingan supaya fail dengan nama yang sama tidak ditimpa.

Cari tajuk, pilih perbualan dan salin Markdown atau simpan satu fail **.md**. ZIP yang dimuat turun mengandungi semua perbualan yang boleh dibaca walaupun carian aktif. Nama fail bernombor memisahkan perbualan dengan tajuk yang sama. Untuk menggunakan nota dalam Obsidian, ekstrak ZIP ke folder dalam vault anda.

## Apakah yang terkandung dalam setiap nota?

Perbualan bernama “Pelan taman” bermula dengan `# Pelan taman`. Mesej anda dan jawapan Claude muncul di bawah tajuk berasingan mengikut urutan dalam eksport. Senarai, pemisah baris dan blok kod berpagar dalam teks mesej dikekalkan. Jika eksport mengandungi beberapa versi jawapan, semuanya mungkin muncul bersama. Penukar tidak membina semula cabang yang dipilih.

Blok teks diutamakan berbanding medan teks biasa yang lama supaya jawapan tidak berulang. Perbualan tanpa mesej yang boleh dibaca dilangkau. Simpan salinan berasingan bagi fail yang anda muat naik ke Claude. Fail asal tidak disertakan dalam eksport data atau nota Markdown.

## Privasi dan had fail

Pemprosesan kekal dalam pelayar ini. Pratonton memaparkan Markdown sebagai teks biasa dan tidak memuatkan imej berpaut. Aplikasi lain mungkin membuka pautan luaran atau memaparkan HTML terbenam. Semak butiran peribadi dan pautan sebelum mengimport atau berkongsi nota.

Hadnya ialah **64 MiB untuk JSON selepas dinyahmampat** dan **10,000 perbualan**. Gunakan [pemapar arkib](../archive-viewer/) untuk mencari JSON jika perlu. Untuk eksport OpenAI, gunakan [ChatGPT ke Markdown](../chatgpt-to-markdown/). Untuk mencetak nota yang disimpan, cuba [Markdown ke PDF](../markdown-to-pdf-converter/).

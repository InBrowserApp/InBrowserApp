## Eksport mesej Discord ke hamparan

Minta data dalam tetapan **Data & Privasi** Discord dan sertakan Mesej. Muat turun ZIP daripada e-mel Discord apabila tiba. [Panduan pakej data Discord](https://support.discord.com/hc/en-us/articles/360004957991) menerangkan permintaan dan struktur folder.

Pilih ZIP untuk menggabungkan saluran, atau ekstrak `messages.json` satu saluran dan buka di sini. Semak pratonton, kemudian muat turun CSV UTF-8. Penukar membaca fail dalam pelayar ini tanpa log masuk ke Discord atau membuka pautan lampiran.

## Kandungan setiap baris CSV

Pakej mengandungi mesej yang anda hantar dalam pelayan, sembang kumpulan dan mesej langsung. Mesej yang dipadam tidak dapat dipulihkan dan balasan orang lain tidak disertakan. Cap masa dan teks asal termasuk pemisah baris dikekalkan. Pautan lampiran hanyalah teks dan mungkin tamat tempoh.

Contohnya, `Messages/c123456789012345678/messages.json` mempunyai ID saluran `123456789012345678`. JSON berasingan tiada konteks folder, jadi ID saluran kosong. Import kedua-dua lajur ID sebagai **teks** dalam Excel atau Google Sheets untuk mengelakkan pembundaran. Sel yang bermula dengan aksara formula ditambah apostrof pelindung.

## Had dan privasi

Gunakan format JSON semasa. Pakej lama yang hanya mengandungi transkrip CSV tidak disokong. Hadnya ialah 512 MiB setiap ZIP, 32 MiB setiap fail mesej, jumlah 512 MiB fail mesej dan 500,000 mesej.

CSV mungkin mengandungi perbualan dan pautan peribadi. Semak dengan [editor CSV](../csv-editor/) atau [sunting keluar lajur](../csv-column-redactor/) sebelum berkongsi.

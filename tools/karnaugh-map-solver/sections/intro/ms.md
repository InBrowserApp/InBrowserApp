## Bina jadual kebenaran dan peta Karnaugh

Pilih dua, tiga atau empat pemboleh ubah. Pilih keluaran dalam jadual kebenaran atau peta Karnaugh untuk menukarkan nilainya mengikut turutan `0`, `1` dan `X`. Kedua-dua paparan dikemas kini serentak. Nombor kecil pada peta ialah nombor baris dalam jadual kebenaran. Contohnya, sel `5` pada peta empat pemboleh ubah mewakili `A B C D = 0 1 0 1`.

Pilih **SOP** atau **POS** untuk melihat ungkapan Boolean yang paling ringkas. Pilih kumpulan untuk menyerlahkan selnya, kemudian gunakan **Salin ungkapan** untuk menyalin hasilnya. Butang **Kosongkan** menetapkan semua keluaran dalam jadual semasa kepada `0`. Nilai dalam setiap jadual dikekalkan apabila anda menukar bilangan pemboleh ubah. Gunakan **Buat asal** untuk memulihkan jadual sebelumnya selepas mengubah nilai, mengosongkan jadual atau memuatkan contoh.

## Cuba kumpulkan sel pada tepi yang bertentangan

Dalam contoh awal empat pemboleh ubah, sel yang bernilai `1` ialah `0, 2, 5, 7, 8, 10, 13, 15`. Pengepala baris dan lajur menggunakan turutan kod Gray `00, 01, 11, 10`. Jadi sel bersebelahan hanya berbeza pada satu bit masukan. Tepi kiri dikira bersebelahan dengan tepi kanan, begitu juga tepi atas dengan tepi bawah.

Keempat-empat penjuru berkongsi nilai `B = 0` dan `D = 0`, lalu menghasilkan sebutan `B'D'`. Sel `5, 7, 13, 15` berkongsi nilai `B = 1` dan `D = 1`, lalu menghasilkan `BD`. Kedua-duanya membentuk ungkapan ringkas `B'D' + BD`, yang benar apabila nilai `B` dan `D` sama.

## Apakah SOP, POS dan sel bernilai bebas?

**Jumlah hasil darab (SOP)** mengumpulkan sel yang bernilai `1`. Setiap kumpulan memberikan satu sebutan AND, dan sebutan itu digabungkan dengan OR. **Darab hasil tambah (POS)** mengumpulkan sel yang bernilai `0`. Setiap kumpulan memberikan satu sebutan OR, dan sebutan itu digabungkan dengan AND. Apostrof menandakan penafian, jadi `B'` bermaksud NOT B.

Tetapkan keluaran kepada `X` apabila kedua-dua nilai keluaran boleh diterima untuk gabungan masukan tersebut. Sel bernilai bebas (don't care) boleh dimasukkan dalam kumpulan untuk mengurangkan bilangan sebutan atau bilangan kemunculan pemboleh ubah. Kalkulator meminimumkan bilangan sebutan dahulu, kemudian bilangan kemunculan pemboleh ubah. Ungkapan yang berbeza boleh mencapai minimum yang sama.

## Eksport sembang WhatsApp ke Excel atau Google Sheets

Buka perbualan dalam WhatsApp. Pada Android, ketik tiga titik dan pilih **Lagi → Eksport sembang**. Pada iPhone, ketik nama kenalan atau kumpulan dan pilih **Eksport sembang**. Pilih **Tanpa media** untuk fail yang lebih kecil. Simpan TXT atau ZIP dan buka di sini. Lihat [arahan eksport WhatsApp](https://faq.whatsapp.com/1180414079177245/).

Semak pratonton dan muat turun CSV. Dalam Excel, gunakan **Data → From Text/CSV**, pilih UTF-8 dan pemisah koma. Dalam Google Sheets, import fail CSV. Import lajur penghantar dan mesej sebagai teks untuk mengekalkan nombor telefon dan sifar di hadapan.

## Kandungan setiap baris

CSV menggunakan empat pengepala tetap. Contoh ini ialah mesej Alex pada 14 Mei 2026 pukul 09:30.

```text
Date,Time,Sender,Message
2026-05-14,09:30,Alex,Hi!
```

Masa kekal mengikut waktu tempatan dalam fail eksport. Pilihan susunan tarikh hanya dipaparkan jika susunan hari dan bulan tidak dapat ditentukan daripada tarikh dalam fail. Contohnya, `04/05/2026` boleh bermaksud 4 Mei atau 5 April. Jika pilihan ini dipaparkan, pilih format yang digunakan pada telefon sebelum memuat turun CSV. Bandingkan beberapa baris pertama dengan sembang asal.

Pemisah baris dalam mesej kekal dalam satu sel. Notis sistem tanpa penghantar membiarkan sel itu kosong. Teks yang boleh memulakan formula hamparan diberi tanda apostrof di hadapan. Gunakan [editor CSV](../csv-editor/) untuk menyemak baris atau [padam lajur](../csv-column-redactor/) sebelum berkongsi.

## Fail manakah yang boleh ditukar?

Gunakan satu perbualan yang dieksport pada satu masa. ZIP boleh mengandungi media, tetapi penukar hanya membaca teks sembang. Rujukan lampiran kekal sebagai teks. Sandaran disulitkan tidak boleh dibuka dan mesej dipadam tidak boleh dipulihkan. Format cap masa luar biasa dan pengepala mesej yang ditampal boleh mempengaruhi pengelompokan baris.

Penukaran berjalan dalam pelayar. Fail yang dimuat turun mungkin mengandungi mesej peribadi dan nombor telefon. Untuk mencari perbualan atau mencetak petikan, buka [pemapar sembang WhatsApp](../whatsapp-chat-viewer/).

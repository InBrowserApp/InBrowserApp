## Cara mengeksport mesej Instagram kepada CSV

Di Pusat Akaun, buka **Maklumat dan kebenaran anda** dan minta supaya maklumat profil Instagram yang anda pilih dieksport ke peranti anda. Pilih mesej, semak julat tarikh dan pilih **JSON**. Fail yang dimuat turun dalam format HTML tidak boleh ditukar di sini.

Buka fail ZIP atau ekstrak kandungannya dan pilih semua fail bernombor bagi satu perbualan serentak. Cari laluan seperti `messages/inbox/alex_123/message_1.json`. Sertakan `message_2.json` dan bahagian seterusnya jika ada. Elakkan menggabungkan eksport yang meliputi tempoh bertindih kerana mesej pendua turut dikekalkan.

## Apakah kandungan setiap baris?

Setiap mesej menjadi satu baris. Contohnya, jika nilai `timestamp_ms` ialah `1704067200000`, nilai itu ditukar kepada `2024-01-01T00:00:00.000Z`. Isih mengikut lajur UTC untuk membaca mesej mengikut urutan masa. Tapis mengikut perbualan atau fail sumber untuk memisahkan sembang yang mempunyai tajuk yang sama.

Bagi foto, ruangan mesej mungkin kosong dan laluan fail foto mungkin tertera dalam lajur media. Pautan yang dikongsi dan laluan fail media kekal sebagai teks. Simpan arkib asal untuk mengakses fail tersebut. Rekod tanpa maklumat pengirim atau cap masa yang sah dikira secara berasingan. Alat ini tidak dapat memulihkan mesej yang telah dipadamkan.

## Semak pratonton sebelum berkongsi

Sesetengah fail eksport menyimpan bait UTF-8 sebagai aksara Latin-1. Jika anda melihat `cafÃ©` sedangkan ejaan asalnya ialah `café`, aktifkan pilihan pembaikan teks. Biarkan pilihan ini dimatikan untuk mengekalkan teks asal. Dalam fail CSV berkod UTF-8, setiap medan diapit tanda petik dan tanda petik tunggal ditambah sebelum nilai yang mungkin ditafsirkan sebagai formula oleh aplikasi hamparan.

Penukaran dilakukan pada peranti anda. Buang butiran peribadi dengan [alat penyuntingan maklumat sensitif dalam lajur CSV](../csv-column-redactor/) sebelum berkongsi. Untuk membandingkan akaun yang anda ikuti, gunakan [penyemak pengikut Instagram](../instagram-followers-checker/).

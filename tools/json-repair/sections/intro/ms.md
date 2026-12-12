## Cara membaiki JSON tidak sah

Tampal teks atau buka fail UTF-8, kemudian pilih **Baiki JSON**. Bandingkan hasil dengan input anda. Hidupkan **Tunjukkan perubahan** untuk melihat tambahan bergaris bawah dan bahagian yang dibuang bergaris pangkah. **Salin JSON** dan **Muat turun JSON** sentiasa menggunakan hasil bersih, walaupun perbandingan dipaparkan. Pembaikan berjalan secara setempat dalam pelayar anda.

## Ralat JSON manakah yang boleh dibaiki?

Contohnya, `{name: 'Ada', active: True,}` menjadi `{"name": "Ada", "active": true}`. Alat ini meletakkan tanda petikan pada kunci, menukar tanda petikan tunggal kepada ganda, menukar Boolean dan membuang koma terakhir. Ia juga boleh membuang komen dan penanda blok kod Markdown, memasukkan koma yang hilang dan menutup sesetengah tatasusunan atau objek yang belum selesai.

Jika respons API terhenti di tengah tatasusunan, kurungan penutup boleh menjadikannya sah semula. Ini tidak dapat memulihkan rekod yang hilang. Semak item terakhir dengan sumber sebelum mengimport hasil. Jika nombor baris dan lajur dipaparkan, semak tempat itu dan nilai sebelumnya dalam teks asal, kemudian cuba lagi.

## Adakah pembaikan akan mengubah data saya?

JSON yang sah dikekalkan tanpa perubahan. Nombor seperti `9007199254740993` mengekalkan digitnya kerana alat ini mengembalikan teks dan tidak membinanya semula daripada nombor JavaScript. Aplikasi lain mungkin membundarkan pengecam besar apabila membaca fail.

Untuk input tidak sah, [jsonrepair](https://github.com/josdejong/jsonrepair) membuat inferens pembetulan yang mungkin. Alat ini menyemak sama ada hasil boleh dihuraikan sebagai JSON. Rentetan juga JSON yang sah, dan kunci berulang boleh lulus semakan ini. Semak nilai dan struktur sebelum bergantung padanya. Jika sistem memerlukan medan atau jenis tertentu, sahkan hasil dengan JSON Schema sistem tersebut.

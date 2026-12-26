## Eksport data latihan TCX untuk Excel

Buka aktiviti atau laluan `.tcx` UTF-8, semak pratonton dan muat turun CSV UTF-8. Setiap titik trek menjadi satu baris mengikut susunan fail. Gunakan nombor pusingan dan trek untuk mengumpulkan sampel. Cap masa mengekalkan ofset zon waktu asalnya. Selang rakaman boleh berbeza, jadi gunakan lajur masa untuk carta.

## Membaca ukuran

Hanya lajur yang mempunyai data muncul. Contohnya, kayuhan dalaman boleh mempunyai `heart_rate_bpm` dan `power_w` tanpa laluan. Sel kosong bermaksud bacaan tiada atau tidak sah. Kuasa 0 W yang direkodkan kekal sifar. Jarak dan ketinggian dalam meter dan kelajuan dalam meter sesaat.

Kelajuan, watt dan kadens larian berasal daripada sambungan Garmin TPX. CSV memisahkan kadens larian daripada kadens berbasikal dan melaporkan kiraan asal seminit. Sesetengah peranti mengira langkah berkembar, jadi nilai 85 boleh bersamaan 170 langkah seminit.

## Apa yang kekal peribadi?

Pemprosesan kekal dalam pelayar. Koordinat GPS dimatikan secara lalai. CSV menggunakan pengepala bahasa Inggeris dan titik perpuluhan serta melangkau nama, nota dan ringkasan pusingan. Masa dan bacaan sensor masih boleh mengenal pasti latihan. Untuk memeriksa laluan, buka [pemapar TCX](../tcx-viewer/). Untuk fail FIT, gunakan [FIT kepada CSV](../fit-to-csv-converter/).

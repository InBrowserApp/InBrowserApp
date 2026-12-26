## Eksport sampel latihan daripada fail FIT

Buka aktiviti atau laluan `.fit` daripada jam Garmin, komputer basikal atau aplikasi latihan. Semak pratonton dan muat turun CSV UTF-8 untuk Excel atau hamparan lain. Pemprosesan kekal dalam pelayar. Koordinat GPS dimatikan secara lalai. Walaupun tanpanya, cap masa dan bacaan sensor boleh bersifat peribadi.

## Cara membaca CSV

Setiap rekod FIT menjadi satu baris dalam susunan asal. Selang rakaman boleh berbeza. Gunakan cap masa UTC untuk memplot latihan mengikut masa. Cap masa relatif tidak menjadi tarikh kalendar. Jika fail mengandungi beberapa fail FIT yang digabungkan, nombor fail mengenal pasti setiap bahagian.

Lajur muncul hanya apabila data tersedia. Sel kosong bermaksud ukuran tiada. Contohnya sesi basikal dalaman boleh mempunyai `power_w` dan `heart_rate_bpm` tanpa trek GPS. Bacaan kuasa 0 W kekal sifar. Kelajuan dalam meter sesaat, jarak dan ketinggian dalam meter. Kelajuan dan ketinggian dipertingkat diutamakan berbanding medan standardnya.

## Apa yang tidak disertakan dalam eksport

CSV menggunakan nama lajur bahasa Inggeris yang tetap dan titik perpuluhan. Ia meliputi medan rekod lazim dan tidak menyertakan ringkasan pusingan, peristiwa dan medan pembangun tersuai. Kadens ialah kitaran seminit seperti direkodkan dan mungkin berbeza daripada langkah seminit dalam aplikasi larian. Untuk memeriksa laluan atau memuat turun GPX, buka [pemapar FIT](../fit-viewer/). Untuk trek GPX, gunakan [GPX kepada CSV](../gpx-to-csv-converter/).

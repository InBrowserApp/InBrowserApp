## Eksport jadual atribut GeoJSON kepada CSV

Buka fail `.geojson` atau `.json`, atau tampal Feature atau FeatureCollection GeoJSON. Semak pratonton jadual dan muat turun CSV UTF-8 dengan satu baris bagi setiap ciri. Penukar menggunakan kekunci dalam `properties` sebagai nama lajur. Untuk menyertakan geometri atau ID aras tertinggi bagi sesuatu ciri dalam jadual, masukkan maklumat itu dalam `properties`.

## Kekalkan lajur dan nilai daripada setiap ciri

Penukar menyertakan lajur walaupun atribut itu hanya ada pada sesetengah ciri. Nilai yang tiada atau bernilai null menjadi sel kosong. Tatasusunan dan objek disimpan sebagai teks JSON dalam satu sel. Rentetan yang mengandungi koma, tanda petik berganda atau pemisah baris diapit dengan tanda petik berganda supaya CSV boleh dibuka sebagai jadual. CSV mengekalkan semua digit dalam pengenal berangka yang besar.

## Buka CSV dalam hamparan atau perisian GIS

Gunakan CSV dalam Excel, LibreOffice, QGIS atau skrip pemprosesan data. Apabila mengimport ke dalam hamparan, tetapkan lajur pengenal sebagai teks jika semua digit perlu dikekalkan. Pratonton memaparkan beberapa baris pertama untuk semakan ringkas. Fail dijana dalam pelayar anda dan mengandungi semua baris.

Jika nama atribut atau nilai teks menyerupai formula hamparan, pilihan **Jadikan formula hamparan sebagai teks** akan muncul dan ditandakan secara lalai. Fail muat turun menambahkan tanda petik tunggal pada awal teks tersebut. Nyahtandakan pilihan ini untuk mengeksport teks asal.

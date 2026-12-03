## Gabungkan invois XRechnung dan ZUGFeRD dalam satu CSV

Pilih atau seret fail invois serentak. Pratonton menunjukkan satu baris bagi setiap invois yang boleh dibaca. Pilih **Muat turun CSV** untuk menyimpan semua invois, walaupun pratonton hanya memaparkan beberapa baris pertama. Buka CSV UTF-8 dalam Excel, LibreOffice Calc atau Google Sheets. Jika Excel memasukkan semua data dalam satu lajur, import fail sebagai UTF-8 dengan koma sebagai pemisah. Import lajur nombor invois sebagai teks untuk mengekalkan angka sifar di hadapan.

## Fail yang boleh digunakan

XRechnung menggunakan XML UBL atau CII. Bagi ZUGFeRD 2.x dan Factur-X, pilih PDF dengan XML invois terbenam atau fail XML invois yang telah diekstrak. Jika anda hanya mempunyai PDF biasa atau fail imbasan, minta invois berstruktur daripada penghantar. Nama dan sebab setiap fail dilangkau akan dipaparkan. Invois yang berjaya dibaca masih boleh dimuat turun.

## Fahami amaun dan nota kredit dalam eksport

CSV mengandungi nama fail sumber, nombor invois, tarikh invois, pembekal, jenis dokumen, mata wang, jumlah bersih, VAT, jumlah termasuk VAT dan baki perlu dibayar. Setiap amaun diambil daripada medan invois yang sepadan. Amaun yang tiada dibiarkan kosong. Baki perlu dibayar boleh berbeza daripada jumlah termasuk VAT disebabkan bayaran pendahuluan atau pembundaran. Eksport mengekalkan mata wang serta tanda positif atau negatif yang dinyatakan, termasuk untuk nota kredit. Tapis mengikut mata wang sebelum menjumlahkan amaun, dan rujuk jenis dokumen apabila membuat penyesuaian akaun untuk nota kredit.

Fail diproses dalam pelayar anda. Simpan invois asal untuk rekod anda. Gunakan [Pemapar e-Invois](/ms/tools/e-invoice-viewer/) untuk menyemak butiran item dan bayaran bagi setiap invois.

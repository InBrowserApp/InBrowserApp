## Pisahkan fail VCF kepada kenalan individu

Aplikasi telefon atau e-mel boleh mengeksport seluruh buku alamat sebagai satu fail VCF. Jika aplikasi lain hanya mengimport orang pertama, pisahkan eksport sebelum mengimportnya. Pilih fail, biarkan **Kenalan setiap fail** pada 1 dan pilih **Pisahkan VCF**. Muat turun fail bernombor untuk kenalan tertentu atau ekstrak ZIP untuk mendapatkan semua fail.

## Cipta kumpulan lebih kecil untuk import

Tetapkan bilangan kenalan setiap fail mengikut had import aplikasi destinasi. Dengan **105 kenalan** dan saiz kumpulan **50**, fail mengandungi kenalan 1–50, 51–100 dan 101–105 dalam susunan asal. Nombor fail merujuk kepada susunan eksport yang mungkin berbeza daripada susunan dalam aplikasi kenalan.

## Apa berlaku kepada foto dan nombor telefon?

Pemecah mengekalkan rekod vCard lengkap, termasuk berbilang nombor telefon, foto terbenam dan medan tersuai. Kenalan berulang dikekalkan. Untuk membuang salinan serupa atau menggabungkan fail semula, gunakan [Penggabung VCF](/ms/tools/vcf-merger/). Untuk menyemak butiran kenalan dalam hamparan, gunakan [penukar vCard kepada CSV](/ms/tools/vcard-csv-converter/).

Fail mesti mengandungi vCard lengkap versi 2.1, 3.0 atau 4.0. Setiap kad bermula dengan `BEGIN:VCARD` dan berakhir dengan `END:VCARD`. Jika eksport berakhir di tengah kad, eksport semula buku alamat. Pemprosesan kekal dalam pelayar. Fail yang dimuat turun mengandungi data peribadi, jadi kongsi hanya kad yang ingin dihantar.

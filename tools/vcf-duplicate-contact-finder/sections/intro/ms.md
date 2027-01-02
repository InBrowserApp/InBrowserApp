## Cara mencari kenalan pendua dalam fail VCF

Eksport buku alamat daripada aplikasi kenalan anda sebagai fail vCard. Pilih fail `.vcf` dengan pengekodan UTF-8 di atas untuk menyemaknya pada peranti ini. Untuk membandingkan dua hasil eksport, satukan kedua-duanya dengan [penggabung VCF](../vcf-merger/) terlebih dahulu. Matikan pilihan untuk membuang kad yang serupa sepenuhnya dalam alat tersebut jika anda mahu menyemak setiap salinan.

Setiap kumpulan memaparkan nombor telefon atau alamat e-mel yang terdapat pada sekurang-kurangnya dua kad berlainan. Bandingkan nama, organisasi dan butiran hubungan. Contohnya, dua versi kad kenalan mungkin mempunyai alamat e-mel yang sama tetapi hanya satu yang menyertakan nombor telefon bimbit. Sebelum mengecualikan kad lama, pastikan tiada maklumat yang masih anda perlukan pada kad itu.

## Apakah butiran yang dianggap sepadan?

- Alamat e-mel dibandingkan tanpa membezakan huruf besar dan huruf kecil. Titik dan tag yang bermula dengan tanda tambah tetap diambil kira.
- Nombor telefon mesti mempunyai sekurang-kurangnya tujuh digit. Ruang, tanda kurung, titik dan tanda sempang diabaikan. Contohnya, `+1 (202) 555-0142` sepadan dengan `+12025550142`. Tanda tambah di hadapan nombor mempengaruhi padanan. Alat ini tidak meneka kod negara dan melangkau nombor yang mempunyai sambungan atau arahan pendailan tambahan.
- Alamat e-mel dan nombor telefon tambahan turut disemak. Nama yang sama sahaja tidak menghasilkan padanan.

Ahli keluarga mungkin berkongsi talian tetap dan beberapa rakan sekerja mungkin menggunakan peti masuk yang sama. Dalam keadaan ini, simpan kedua-dua kad. Satu kad boleh muncul dalam beberapa kumpulan. Nombor kad menunjukkan kedudukannya dalam fail asal. Jika anda mengecualikan kad itu, pilihan tersebut terpakai pada semua kumpulan.

## Apakah yang berlaku kepada kenalan asal?

Pada mulanya semua kenalan disertakan. Fail muat turun mengandungi semua kad yang anda simpan mengikut susunan asal, termasuk kenalan tanpa padanan. Foto dan medan tersuai kekal bersama kad masing-masing. Butiran daripada kad yang dikecualikan tidak digabungkan dengan rekod lain. Simpan salinan sandaran dan semak fail baharu sebelum mengimportnya. Jika buku alamat masih mengandungi kenalan asal, pengimportan boleh menghasilkan pendua baharu.

Untuk melihat medan utama dalam hamparan, gunakan [penukar vCard dan CSV](../vcard-csv-converter/).

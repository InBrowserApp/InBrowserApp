## Cara melihat sandaran sejarah panggilan Android

Semasa membuat sandaran dalam apl **SMS Backup & Restore** oleh SyncTech, sertakan log panggilan. Salin fail XML log panggilan ke peranti ini dan buka fail itu di sini. Jika anda mempunyai arkib ZIP, ekstrak kandungannya dahulu. Pilih fail XML dengan pengekodan UTF-8 bersaiz sehingga 32 MiB yang mengandungi maksimum 100000 panggilan. Untuk fail mesej yang berasingan, gunakan [penukar sandaran SMS kepada CSV](/ms/tools/sms-backup-to-csv-converter/).

## Cari panggilan terlepas atau semak jumlah tempoh panggilan

Panggilan terbaharu dipaparkan dahulu. Cari mengikut nama kenalan atau nombor telefon dan pilih jenis panggilan. Contohnya, masukkan satu nombor dan pilih “Terlepas” untuk menyemak panggilan yang tidak dijawab daripada nombor itu. Panggilan yang ditolak dan yang disekat berada dalam kategori berasingan. Dalam sandaran lama, ruangan nombor yang dirahsiakan mungkin kosong atau memaparkan kod negatif.

Bilangan panggilan dan jumlah tempoh merangkumi semua hasil yang sepadan, termasuk entri berulang. Tempoh dipaparkan dalam jam, minit dan saat. Dua panggilan keluar selama 90 dan 45 saat memberikan jumlah `00:02:15`. Pengiraan menggunakan tempoh yang direkodkan tanpa mengambil kira kaedah pengebilan syarikat telekomunikasi anda. Waktu dipaparkan dalam UTC, jadi tarikhnya mungkin berbeza daripada tarikh pada telefon anda.

## Eksport log panggilan ke hamparan

Muat turun senarai yang ditapis sebagai fail CSV dengan pengekodan UTF-8. Setiap baris mengandungi cap masa UTC, masa Unix asal dalam milisaat, nombor, nama kenalan, jenis dan kod panggilan, tempoh dalam saat serta kod status paparan ID pemanggil jika tersedia. Pengecam SIM dan digit yang didail selepas panggilan disambungkan tidak disertakan. Rujuk [takrif medan XML oleh SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/) untuk butiran medan asal.

Import nombor telefon sebagai teks untuk mengekalkan sifar di hadapan. Tanda petik tunggal melindungi sel yang mungkin dibaca sebagai formula, termasuk nombor yang bermula dengan tanda tambah. Semua pemprosesan berlaku dalam pelayar ini. Simpan fail yang dimuat turun untuk kegunaan peribadi atau [sembunyikan maklumat dalam lajur sensitif](/ms/tools/csv-column-redactor/) sebelum berkongsi.

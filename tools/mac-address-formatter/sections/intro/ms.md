## Tukar format alamat MAC

Tampal satu alamat MAC 48-bit pada setiap baris. Anda boleh mencampurkan format antara baris. Pilih corak output dan tukar kepada huruf kecil jika perlu. Salin lajur yang diformat ke dalam hamparan atau muat turun fail teks. Senarai kekal dalam pelayar anda.

Contohnya, eksport inventori Windows mungkin memaparkan `00-00-5E-00-53-AB`, manakala suis Cisco menyenaraikan alamat yang sama sebagai `0000.5e00.53ab`. Untuk membandingkan kedua-dua senarai, gunakan format yang sama dan buka [alat perbandingan senarai](../list-comparer/).

## Empat cara menulis alamat yang sama

- **Titik bertindih** memisahkan enam bait, seperti `00:00:5E:00:53:AB`.
- **Sempang** juga memisahkan bait, seperti `00-00-5E-00-53-AB`.
- **Titik Cisco** memisahkan tiga kumpulan empat digit, seperti `0000.5E00.53AB`.
- **Heksadesimal tanpa pemisah** menggunakan semua 12 digit, seperti `00005E0053AB`.

Menukar pemisah atau huruf besar dan kecil tidak mengubah 48 bit alamat. Sifar di depan, pendua dan susunan baris yang tidak kosong dikekalkan. Formatkan sel hamparan sebagai teks sebelum menampal untuk mengelakkan penukaran nombor automatik.

## Mengapa baris tidak sah?

Gunakan digit `0–9` dan huruf `A–F` atau `a–f`. Semak sifar yang tertinggal, pemisah bercampur atau lajur tambahan. Awalan pembekal atau pengecam 64-bit bukan alamat 48-bit yang lengkap. Pilih baris pertama yang tidak sah untuk membetulkannya sebelum mengeksport. Setiap kelompok boleh mengandungi hingga 5,000 alamat dan 100,000 aksara.

Pemformat hanya menyemak sintaks. Ia tidak mengesahkan pemilikan peranti atau mengubah tetapan rangkaian. Untuk menyemak awalan berdaftar, gunakan [carian alamat MAC](../mac-address-lookup/).

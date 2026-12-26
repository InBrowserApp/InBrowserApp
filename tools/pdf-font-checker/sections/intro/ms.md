## Cara menyemak sama ada fon dibenamkan dalam PDF

Pilih PDF untuk melihat sumber fonnya. Semak entri **Tidak dibenamkan** dahulu. Jika pencetak memerlukan fon dibenamkan, buka dokumen asal, pilih fon yang membenarkan pembenaman dan eksport semula PDF dengan pembenaman fon diaktifkan. Semak fail baharu sebelum menghantarnya.

Cari mengikut nama fon untuk mengecilkan laporan. Penyalinan merangkumi semua padanan, termasuk yang belum kelihatan dalam senarai. Nombor halaman bermula dari 1 dan termasuk kulit hadapan. Sumber fon yang berbeza boleh mempunyai nama yang sama tetapi status pembenaman yang berbeza.

## Apakah maksud butiran fon?

- **Dibenamkan** bermaksud PDF mengandungi aliran program fon atau takrif glif untuk fon Type 3. Ini tidak menjamin setiap glif berfungsi. Fon standard seperti Helvetica juga boleh bergantung pada fon gantian jika tidak dibenamkan.
- **Awalan subset** seperti `ABCDEF+` dalam `ABCDEF+MyFont` menunjukkan pengeksport mungkin hanya menyertakan glif tertentu. Subset boleh dibenamkan. Nama sahaja tidak membuktikan glif yang tersedia.
- **ToUnicode** menunjukkan peta jelas daripada kod aksara kepada teks Unicode. Tanpanya, penyalinan masih boleh berfungsi melalui pengekodan lain. Cuba [ekstrak teks](../pdf-text-extractor/) untuk menyemak hasilnya.

## Mengapa senarai mungkin berbeza daripada halaman bercetak?

Pemeriksa mengikuti sumber halaman dan Form XObject bersarang. Sumber yang dikongsi boleh disenaraikan pada halaman yang tidak pernah melukisnya. Pemeriksa tidak mencari dalam rupa anotasi atau corak. Halaman imbasan dan huruf yang ditukar menjadi garis luar mungkin langsung tidak mempunyai sumber fon.

Gunakan [pemeriksa bleed PDF](../pdf-bleed-checker/) untuk dimensi potong atau [sahkan PDF/A](../validate-pdfa/) untuk keperluan pengarkiban. Senarai fon sahaja tidak dapat mengesahkan kesediaan cetakan atau pematuhan.

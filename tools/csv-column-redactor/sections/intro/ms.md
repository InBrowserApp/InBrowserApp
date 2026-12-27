## Cara menyunting lajur CSV

Buka fail UTF-8 atau tampal sel daripada hamparan. Baris pertama mesti mengandungi nama lajur yang unik. Pastikan pemisah menghasilkan lajur yang dijangka sebelum memilih perkara yang hendak disembunyikan. Pemprosesan berlaku dalam tab pelayar ini.

- **Kekalkan** mengekalkan lajur dan nilainya.
- **Buang** membuang seluruh lajur termasuk tajuknya.
- **Lindungi** menggantikan setiap nilai yang tidak kosong dengan `***`. Medan kosong kekal kosong.
- **Ganti dengan ID** memberikan ID berurutan bagi setiap nilai berbeza yang tidak kosong dalam setiap lajur. Padanan adalah tepat termasuk huruf besar dan kecil serta ruang.

## Kongsi contoh tanpa nama pelanggan

Katakan lajur pertama menyenaraikan `Mina`, `Leo` dan `Mina` untuk tiga pesanan. Gantikan lajur itu dengan ID untuk mendapat `ID-1-1`, `ID-1-2` dan `ID-1-1`. Buang lajur e-mel dan kekalkan nombor pesanan. Penerima boleh mengumpulkan pesanan pertama dan ketiga tanpa melihat nama pelanggan.

ID diberikan secara berasingan bagi setiap lajur mengikut urutan kemunculan pertama. ID mungkin berubah apabila baris disusun semula. Jangan gunakannya untuk memadankan pelanggan antara eksport yang berbeza.

## Semak hasil sebelum berkongsi

Menggantikan pengecam ialah pempseudoniman, bukan penganoniman. Tarikh atau lokasi yang luar biasa, teks bebas dan corak berulang masih boleh mendedahkan identiti. Alat ini tidak mengesan data peribadi secara automatik. Semak tajuk, setiap lajur yang dikekalkan dan keseluruhan fail yang dieksport. Gunakan [alat pelindung teks](../text-redactor/) untuk frasa sensitif dalam nota.

Salin hasil sebagai teks yang dipisahkan tab untuk hamparan atau muat turun fail CSV UTF-8. Tanda petik tunggal ditambah sebelum formula yang berpotensi apabila dieksport. Baris sumber yang kosong sepenuhnya dilangkau. Gunakan [editor CSV](../csv-editor/) untuk membetulkan sel individu.

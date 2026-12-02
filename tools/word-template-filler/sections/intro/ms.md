## Cara mengisi templat Word daripada CSV

Dalam dokumen Word, taip penanda seperti `{{Name}}` di tempat yang hendak diisi. Dalam CSV, gunakan `Name` sebagai nama lajur dan masukkan nilai bagi setiap penerima pada baris yang berasingan. Pilih **Templat Word** dan **Data CSV**, kemudian pilih **Hasilkan fail Word** dan **Muat turun ZIP**.

Contohnya, taip `Tahniah, {{Name}}!` dalam templat sijil. CSV dengan nama lajur `Name` dan baris untuk `Alex` serta `Mina` akan menghasilkan dua fail Word dengan nama masing-masing. Fail dinomborkan mengikut turutan baris CSV.

## Sediakan templat dan data

Simpan templat sebagai DOCX yang tidak disulitkan. Penanda teks boleh diletakkan dalam perenggan, jadual, pengepala dan pengaki. Teks yang dimasukkan mengikut format setiap penanda, jadi anda boleh menetapkan formatnya dalam Word terlebih dahulu.

Gunakan baris pertama CSV untuk nama lajur yang unik. Padankan huruf besar, huruf kecil dan ruang dengan nama dalam penanda, seperti `{{First name}}`. Lajur tambahan boleh dibiarkan dalam CSV. Sel kosong menghasilkan teks kosong. Simpan hamparan sebagai CSV berkod UTF-8 supaya aksara beraksen dan aksara bukan Latin dapat dikekalkan. Nilai teks seperti `00123` mengekalkan angka sifar di hadapan.

## Buka dan semak fail Word yang telah diisi

Ekstrak fail ZIP dan semak satu DOCX yang dihasilkan sebelum menghantar fail yang lain. Templat, data dan fail yang dihasilkan kekal dalam pelayar anda. Gunakan [Pemapar Microsoft Word](../microsoft-word-viewer/) untuk membuka hasilnya dan [Bandingkan Dokumen Word](../compare-word-documents/) untuk menyemak perbezaan teks antara dua fail.

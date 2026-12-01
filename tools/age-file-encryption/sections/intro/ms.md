## Sulitkan fail dalam format age

Buka **Sulitkan** dan pilih fail. Pilih **Frasa laluan** untuk melindunginya dengan frasa yang boleh anda ingat, atau gunakan **Kunci awam penerima** untuk menyulitkannya bagi pemilik kunci age. Masukkan satu penerima setiap baris atau pilih fail penerima. Setiap penerima yang disenaraikan boleh menyahsulit fail `.age` yang terhasil dengan kunci rahsia masing-masing. Selepas penyulitan, pilih **Muat turun fail**.

## Nyahsulit fail age dalam pelayar

Buka **Nyahsulit** dan pilih fail age binari atau ASCII-armored. Masukkan frasa laluan asal, atau pilih **Kunci rahsia** dan masukkan kunci atau pilih fail identitinya. Pelayar memeriksa fail yang disulitkan sebelum menyediakan hasil. Nama fail yang dinyahsulit dicadangkan berdasarkan nama fail yang dipilih kerana age menyimpan kandungan fail.

## Gunakan fail yang sama dengan baris perintah age

Alat menyokong kunci awam age asli `age1` dan hibrid `age1pq1` serta kunci rahsia yang sepadan. Contohnya, `age -p -o report.pdf.age report.pdf` menghasilkan fail yang disulitkan dengan frasa laluan, dan `age -d -i key.txt -o report.pdf report.pdf.age` membuka fail yang disulitkan untuk penerima. Fail frasa laluan dengan faktor kerja melebihi 18 memerlukan CLI age. Pelayar memproses fail dan kelayakan secara setempat.

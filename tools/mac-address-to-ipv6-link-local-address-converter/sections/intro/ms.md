## Apakah alamat IPv6 link-local?

Peranti pada pautan rangkaian yang sama menggunakan alamat IPv6 link-local untuk tugas seperti penemuan jiran. Alamat ini berada dalam julat `fe80::/10`. Penghala mengehadkan trafik link-local kepada pautan tersebut. Penukar ini menjana satu alamat link-local yang mungkin daripada alamat MAC 48 bit dengan kaedah Modified EUI-64 dalam [RFC 4291](https://www.rfc-editor.org/rfc/rfc4291.html#appendix-A).

### Bila alat ini berguna

Pilih **Satu alamat** untuk menyemak satu padanan atau **Pukal** untuk menukar senarai peranti dan membawa hasilnya ke hamparan. Semak tetapan rangkaian peranti untuk mengetahui alamat yang sebenarnya digunakan. Peranti mungkin menggunakan alamat yang ditetapkan secara manual atau pengecam antara muka lain, seperti yang diterangkan dalam [RFC 8064](https://www.rfc-editor.org/rfc/rfc8064.html).

### Cara pemetaan EUI-64 berfungsi

1. Normalkan alamat MAC kepada 48 bit.
2. Songsangkan `U/L bit` pada bait pertama.
3. Sisipkan `ff:fe` di tengah untuk membentuk pengecam antara muka 64 bit.
4. Letakkan pengecam antara muka selepas `fe80::` untuk membentuk alamat link-local.

### Format input yang disokong

- `00:11:22:33:44:55`
- `00-11-22-33-44-55`
- `0011.2233.4455`
- `001122334455`

### Penukaran pukal dan eksport CSV

Pilih **Pukal**, kemudian tampal satu alamat MAC setiap baris. Contohnya, `00:11:22:33:44:55` menjadi `fe80::211:22ff:fe33:4455` dan `AA-BB-CC-DD-EE-FF` menjadi `fe80::a8bb:ccff:fedd:eeff`. Anda boleh mencampurkan format MAC yang disokong dalam satu senarai.

Setiap hasil mengekalkan nombor baris dan alamat MAC asal, termasuk entri berulang. Baris kosong dilangkau. Baris yang tidak sah ditandakan supaya anda boleh membetulkannya pada baris asal. **Muat turun CSV** mengeksport baris yang berjaya mengikut susunan input, dengan medan `line`, `mac_address` dan `ipv6_link_local`. Penukaran dan eksport dijalankan dalam pelayar.

### Akhiran antara muka pilihan

Masukkan nama antara muka seperti `eth0` atau `en0` apabila arahan setempat memerlukan indeks zon untuk memilih pautan rangkaian. Penukar menambah `%` dan meletakkan nama antara muka di hujung satu hasil atau setiap hasil dalam penukaran pukal. Biarkan medan ini kosong untuk mendapatkan alamat IPv6 tanpa akhiran.

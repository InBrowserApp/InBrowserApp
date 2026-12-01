## Sahkan dokumen XML berdasarkan XSD

Tampal XML dan takrif skema XML (XSD) utama atau buka fail UTF-8 daripada peranti anda. Pilih **Sahkan XML** untuk menyemak sama ada unsur, atribut, jenis data dan ruang nama menepati skema. Pengesahan dijalankan dalam pelayar anda.

## Fahami ralat pengesahan

Hasil pengesahan membezakan antara dokumen XML yang mempunyai ralat sintaks, skema yang tidak dapat dimuatkan dan dokumen yang melanggar peraturan skema. Gunakan nombor baris dan laluan XML apabila tersedia untuk mencari unsur yang terjejas. Buka contoh dan tukar `49.50` kepada `unknown` untuk melihat hasil apabila skema menghendaki nombor perpuluhan.

## Gunakan include dan import

Pengesah menyokong XSD 1.0. Jika skema utama merujuk fail lain melalui `xs:include` atau `xs:import`, kembangkan bahagian **Skema yang disertakan atau diimport** dan tambah fail yang dirujuk. Gunakan nama fail relatif dalam folder yang sama, seperti `types.xsd`. Pengesah mencari fail rujukan dalam kalangan fail yang anda tambah.

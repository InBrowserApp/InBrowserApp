## Apakah JSONL dan NDJSON?

JSON Lines (JSONL) dan JSON yang dipisahkan oleh baris baharu (NDJSON) menyimpan satu nilai JSON yang lengkap pada setiap baris. Aplikasi biasanya menulis satu objek bagi setiap entri log, peristiwa atau baris data yang dieksport. Tatasusunan, rentetan, nombor, nilai Boolean dan `null` juga sah. Setiap baris berdiri sendiri, jadi program boleh membaca atau menambah rekod sebaik sahaja data diterima. Format ini biasa digunakan untuk log berstruktur, aliran peristiwa, eksport pangkalan data dan set data pembelajaran mesin.

## Cara membuka dan mencari dalam fail JSONL

Buka atau seret fail `.jsonl`, `.ndjson`, `.log` atau fail teks daripada peranti, atau tampal kandungannya ke dalam ruang sumber. Pemapar menyemak setiap baris sebaik sahaja input tersedia. Pilih rekod untuk melihat JSON yang telah diformatkan atau menyalin teks asalnya. Carian memadankan teks pada nama medan dan nilai seperti yang ditulis dalam sumber, tanpa membezakan huruf besar dan kecil. Nombor baris asal kekal sama apabila anda membuat carian atau menukar halaman.

Fail dan teks yang ditampal diproses secara setempat dalam pelayar anda.

## Cara mencari dan membetulkan baris NDJSON yang tidak sah

Pilih **Ralat sahaja** untuk melihat semua baris yang gagal disahkan. Kembangkan baris untuk melihat mesej penghuraian dan teks asal. Gunakan nombor baris untuk mencari tempat yang sama dalam penyunting asal. Rekod yang sah masih boleh dilihat semasa anda menyiasat ralat.

Punca lazim termasuk rekod yang tidak lengkap, kekunci tanpa tanda petik, koma di hujung atau satu rekod yang terbahagi kepada beberapa baris. Gunakan teks UTF-8 dengan satu nilai bagi setiap baris. Pemisah baris LF dan CRLF Windows disokong. Baris kosong ditandakan sebagai ralat, dan fail boleh diakhiri dengan pemisah baris. Pengesahan menyemak sintaks JSON pada setiap baris. Rekod boleh mempunyai medan yang berlainan dan tidak perlu mematuhi JSON Schema.

## Bila perlu menggunakan Pemformat JSON

Gunakan [Pemformat JSON](../json-formatter/) untuk satu dokumen JSON, seperti respons API yang sudah dikemaskan atau tatasusunan yang mengandungi beberapa objek. Gunakan pemapar ini apabila setiap baris ialah rekod tersendiri, tanpa koma antara baris dan tanpa tatasusunan yang membungkus semua rekod.

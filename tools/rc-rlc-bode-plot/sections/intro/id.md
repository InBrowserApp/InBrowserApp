## Plot respons frekuensi filter RC atau RLC

Pilih filter lolos rendah, lolos tinggi, atau lolos pita, lalu masukkan nilai komponen dalam satuan seperti kΩ, nF, atau mH. Kedua diagram Bode menggunakan sumbu frekuensi logaritmik yang sama. Penguatan dalam desibel menunjukkan perubahan amplitudo masukan sinusoidal. Fase dalam derajat menunjukkan pergeseran keluaran relatif terhadap masukan. Geser penanda atau ketik frekuensi untuk melihat nilai tepat pada frekuensi tersebut. Diagram menampilkan rentang di sekitar frekuensi potong atau resonansi.

Skema rangkaian menunjukkan komponen tempat tegangan keluaran diukur. Pada rangkaian RC, ukur tegangan pada kedua terminal kapasitor untuk respons lolos rendah atau pada kedua terminal resistor untuk respons lolos tinggi. Pada rangkaian RLC seri, ukur pada kapasitor untuk lolos rendah, pada resistor untuk lolos pita, atau pada induktor untuk lolos tinggi.

## Frekuensi potong, resonansi, dan lebar pita

Untuk filter RC, frekuensi potongnya adalah 1/(2πRC). Pada frekuensi ini, amplitudo keluaran menjadi 1/√2 dari tegangan pita lolos, sekitar −3,01 dB. Sebagai contoh, resistor 1 kΩ dan kapasitor 100 nF menghasilkan frekuensi potong sekitar 1,59 kHz. Fase pada frekuensi potong adalah −45° untuk filter lolos rendah dan +45° untuk filter lolos tinggi.

Pada rangkaian RLC seri, reaktansi induktif dan kapasitif saling meniadakan pada frekuensi 1/(2π√(LC)). Faktor kualitas Q adalah √(L/C)/R. Semakin besar Q, semakin sempit respons lolos pitanya, dengan lebar pita −3 dB sebesar R/(2πL). Untuk filter RLC lolos rendah dan lolos tinggi, frekuensi yang ditampilkan adalah frekuensi resonansi seri. Penguatan pada frekuensi tersebut bergantung pada Q. Penguatan puncak atau batas pita lolos dapat terjadi pada frekuensi lain.

## Model rangkaian yang digunakan

Perhitungan menggunakan komponen ideal, sumber berimpedansi nol, dan keluaran tanpa beban. Resistansi sumber, beban yang terpasang, dan rugi-rugi pada komponen nyata dapat mengubah respons, terutama di sekitar resonansi. Gunakan kurva untuk membandingkan nilai komponen dan memperkirakan perubahan respons sebelum memasukkan faktor-faktor itu ke model rangkaian atau mengukur prototipe.

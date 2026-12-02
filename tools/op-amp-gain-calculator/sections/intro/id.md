## Hitung penguatan op-amp atau pilih resistor umpan balik

Pilih penguat pembalik, penguat nonpembalik, atau pengikut tegangan. Gunakan **Penguatan loop tertutup** untuk menghitung penguatan dari sepasang resistor. Gunakan **Resistansi umpan balik** untuk mencari nilai resistor yang menghasilkan penguatan target. Skema menandai resistor masukan Rᵢₙ, resistor referensi Rg, dan resistor umpan balik Rf sesuai rangkaian yang dipilih. Pada pengikut tegangan, keluaran langsung terhubung ke masukan pembalik sehingga penguatannya satu.

Penguatan bertanda untuk penguat pembalik adalah −Rf/Rᵢₙ. Penguatan untuk penguat nonpembalik adalah 1 + Rf/Rg. Sebagai contoh, resistor referensi 10 kΩ dan resistor umpan balik 90 kΩ menghasilkan penguatan nonpembalik 10 V/V. Dengan referensi 0 V, masukan 0,2 V menghasilkan keluaran ideal 2 V.

## Atur tegangan referensi dan periksa ayunan keluaran

Rangkaian dengan resistor menggunakan Vout = Vref + A × (Vin − Vref), dengan A sebagai penguatan bertanda. Pada rangkaian pembalik, Vref diberikan ke masukan nonpembalik. Pada rangkaian nonpembalik, ujung Rg terhubung ke Vref. Atur referensi ke 0 V untuk rangkaian yang mengacu ke ground atau masukkan tegangan bias yang diinginkan.

Tetapkan batas bawah dan atas ayunan keluaran untuk op-amp dan beban yang akan digunakan. Kalkulator menampilkan keluaran ideal dan membatasi tegangan pada batas yang ditetapkan jika nilainya di luar rentang. Misalnya, jika keluaran ideal 6 V dan batas atas 4,5 V, keluaran setelah pembatasan adalah 4,5 V. Periksa lembar data komponen untuk mengetahui ayunan keluaran pada tegangan catu daya dan beban Anda.

## Cakupan model ideal

Kalkulator menggunakan umpan balik resistif ideal dan batas keluaran yang Anda masukkan. Resistansi umpan balik dihitung secara tepat dari penguatan target sebelum angka pada layar dibulatkan. Jika memilih resistor dengan nilai standar terdekat, masukkan nilainya dalam mode penguatan untuk memeriksa hasilnya. Periksa secara terpisah rentang mode bersama masukan, offset, lebar pita, slew rate, dan arus keluaran komponen yang sebenarnya.

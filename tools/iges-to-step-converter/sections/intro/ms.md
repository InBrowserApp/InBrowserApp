## Tukar model IGES kepada STEP

Buka fail `.igs` atau `.iges`, atau pilih **Cuba contoh IGES**. Penukar memuatkan enjin CAD Open CASCADE apabila penukaran bermula dan menghasilkan fail `.step`, yang juga dikenali sebagai STP. Pilih **Muat turun STEP** untuk mengimport fail ke dalam perisian CAD atau menghantarnya kepada pengguna STEP. Model kekal pada peranti anda.

IGES dan STEP ialah format pertukaran CAD neutral untuk berkongsi model antara perisian. STEP menyimpan lengkung, permukaan, cangkerang dan jasad pepejal yang boleh dipindahkan sebagai geometri CAD. Eksport memfokuskan pada geometri dan topologi. Sejarah ciri CAD asal dan anotasi lukisan IGES kekal dalam fail sumber.

## Kekalkan dimensi fizikal

Penukar membaca unit panjang yang ditetapkan dalam fail IGES dan menulis koordinat STEP dalam milimeter. Komponen selebar 2 inci mengekalkan saiz fizikalnya dan mempunyai lebar 50.8 mm dalam fail yang dieksport. Model IGES dengan permukaan terbuka boleh dieksport sebagai permukaan. Jasad pepejal yang berjaya dipindahkan kekal sebagai geometri pepejal.

## Periksa fail STEP yang ditukar

Buka fail yang dimuat turun dalam [Pemapar STEP](../step-viewer/) untuk memeriksa bentuk dan dimensi keseluruhan. Gunakan [Pemapar IGES](../iges-viewer/) untuk memeriksa model sumber sebelum menukarnya. Jika anda memerlukan model yang ringan untuk paparan web, gunakan [Penukar STEP kepada GLB](../step-to-glb-converter/) untuk menukar STEP kepada jejaring. [Dokumentasi pertukaran data Open CASCADE](https://dev.opencascade.org/doc/overview/html/occt_user_guides__de.html)

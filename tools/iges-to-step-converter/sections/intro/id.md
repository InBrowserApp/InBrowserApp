## Konversi model IGES ke STEP

Buka file `.igs` atau `.iges`, atau pilih **Coba contoh IGES**. Konverter memuat mesin CAD Open CASCADE saat proses konversi dimulai, lalu membuat file `.step`, yang juga dikenal sebagai STP. Pilih **Unduh STEP** untuk mengimpornya ke aplikasi CAD atau mengirimkannya kepada pengguna STEP. Model tetap di perangkat Anda.

IGES dan STEP adalah format pertukaran CAD netral untuk berbagi model antaraplikasi. STEP menyimpan kurva, permukaan, selubung, dan benda padat yang dapat ditransfer sebagai geometri CAD. Ekspor berfokus pada geometri dan topologi. Riwayat fitur CAD asli dan anotasi gambar IGES tetap berada di file sumber.

## Pertahankan dimensi fisik

Konverter membaca satuan panjang yang ditentukan dalam file IGES dan menulis koordinat STEP dalam milimeter. Komponen dengan lebar 2 inci tetap memiliki lebar fisik yang sama dan terbaca sebagai 50,8 mm pada file hasil ekspor. Model IGES dengan permukaan terbuka dapat diekspor sebagai permukaan. Benda padat yang berhasil ditransfer tetap menjadi geometri padat.

## Periksa file STEP hasil konversi

Buka file yang diunduh dengan [Penampil STEP](../step-viewer/) untuk memeriksa bentuk dan dimensi keseluruhan. Gunakan [Penampil IGES](../iges-viewer/) untuk memeriksa model sumber sebelum mengonversi. Jika perlu model ringan untuk ditampilkan di web, gunakan [Konverter STEP ke GLB](../step-to-glb-converter/) untuk mengubah STEP menjadi mesh. [Dokumentasi pertukaran data Open CASCADE](https://dev.opencascade.org/doc/overview/html/occt_user_guides__de.html)

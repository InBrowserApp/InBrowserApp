## Tukar STEP atau STP kepada Wavefront OBJ

Pilih **Buka fail** atau seret dan lepaskan model `.step` atau `.stp`. Untuk menukar pemasangan, eksport semua komponennya dalam satu fail STEP terlebih dahulu. Pilih **Cuba contoh** untuk menukar model pendakap pemasangan, kemudian muat turun fail `.obj` dan buka dalam perisian pemodelan 3D atau pemapar dalam talian. Penukaran berlaku dalam pelayar pada peranti anda. [Pemapar OBJ](../obj-viewer/)

## Kekalkan kedudukan komponen, skala dan paksi

OBJ menyimpan koordinat tanpa maklumat unit. Penukar ini menggunakan milimeter, jadi tepi sepanjang 60 mm mempunyai panjang 60 dalam koordinat OBJ. Pilih milimeter semasa mengimport fail atau laraskan skala jika projek anda menggunakan meter. Paksi model STEP dan kedudukan komponen dikekalkan. Jika perisian import meminta paksi yang menghala ke atas, pilih mengikut orientasi model sumber.

## Kandungan yang dikekalkan dalam OBJ

Penukar membahagikan permukaan CAD yang disokong kepada segi tiga, menyimpan komponen yang dieksport sebagai objek bernama dan menyertakan vektor normal pada bucu jika tersedia. Permukaan melengkung diwakili oleh segi tiga, jadi simpan fail STEP untuk menyunting dan mengukur geometri CAD asal. Fail `.obj` mengandungi data geometri. Untuk menyimpan warna jasad dan muka yang disokong dalam satu fail, gunakan penukar GLB. [Penukar STEP kepada GLB](../step-to-glb-converter/)

## Semak folder DCP sebelum menyerahkan atau mengimportnya

Tekan **Pilih folder DCP** dan pilih folder yang mengandungi `ASSETMAP` atau `ASSETMAP.xml`. Alat ini menggunakan AssetMap untuk memadankan pengecam aset dengan laluan fail. Alat ini turut membaca senarai pembungkusan (PKL) dan senarai main komposisi (CPL), lalu melaporkan fail yang tiada atau saiz yang tidak sepadan. XML dan saiz fail dibaca pada peranti anda.

Buka komposisi daripada senarai untuk melihat tajuk program, tempoh tayangan, bilangan bahagian (reel) dan bahasa audio yang dinyatakan dalam CPL. Tempoh tayangan dikira berdasarkan kadar unit suntingan dan tempoh yang boleh dimainkan bagi setiap bahagian. Jika senarai main tidak mengandungi maklumat bahasa audio, alat ini memaparkan “Tidak dinyatakan”.

## Cara melihat fail XML CPL secara berasingan

Pilih **Buka XML CPL** jika anda hanya menerima senarai main komposisi atau hanya perlu menyemak maklumat program. Buka seluruh folder DCP untuk menyemak rujukan kepada aset dan membandingkan saiz fail. Format manifes SMPTE dan Interop disokong.

## Mengapa semakan DCP tambahan mungkin melaporkan aset yang tiada?

Fail versi (VF) boleh merujuk kepada aset imej, bunyi atau sari kata yang disimpan dalam versi asal (OV). Jika penghantar menyerahkan VF, semak OV yang diperlukan dan pastikan kedua-duanya tersedia untuk diimport ke pelayan tayangan. Jika pakej diserahkan untuk digunakan secara berasingan, berikan laluan fail yang tiada atau ID aset kepada penghantar supaya fail berkenaan dapat dihantar semula.

Semakan folder meliputi rujukan dalam manifes, kewujudan fail dan saiz yang tersedia. Pengesahan hash, semakan KDM dan keserasian main balik memerlukan pengesah DCP penuh atau ujian import ke pelayan tayangan.

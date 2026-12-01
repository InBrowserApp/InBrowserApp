## Buka awan titik LAS atau LAZ

Buka fail `.las` atau `.laz` daripada tinjauan LiDAR, penerbangan dron atau imbasan 3D. LAZ ialah bentuk LAS yang dimampatkan. Bilangan titik asal dipaparkan sebelum penipisan dijalankan. Gunakan contoh rupa bumi untuk mencuba kedua-dua kaedah dengan awan yang sama.

## Pilih cara mengurangkan bilangan titik

**Kekalkan satu daripada setiap N titik** mengambil sampel rekod titik mengikut susunan simpanannya. Nilai 4 mengekalkan titik pertama dan satu titik setiap empat titik selepasnya. Gunakan kaedah ini untuk pengurangan yang boleh dijangka apabila menyediakan awan yang lebih kecil bagi analisis atau visualisasi.

**Kekalkan satu titik setiap voksel** mengumpulkan titik dalam grid tiga dimensi. Titik asal pertama dalam setiap kiub yang mengandungi titik dikekalkan. Saiz voksel yang lebih besar membuang lebih banyak titik daripada kawasan padat. Masukkan saiz dalam unit koordinat fail. Contohnya, saiz voksel 1 mewakili kiub sepanjang satu meter setiap sisi apabila koordinat sumber menggunakan meter.

## Eksport awan titik yang ditipiskan sebagai LAS

Bandingkan bilangan titik yang dikekalkan dan dibuang, kemudian muat turun hasil sebagai fail `.las` tanpa pemampatan. Eksport mengekalkan koordinat asal, pengelasan, keamatan, warna yang tersedia dan atribut tambahan bagi titik yang dipilih. Sistem rujukan koordinat sumber dikekalkan jika ada, manakala bilangan titik dan sempadan dikira semula. Fail LAS output mungkin lebih besar daripada sumber LAZ yang dimampatkan.

## Fail LAS dan LAZ yang disokong

Alat ini menyokong LAS 1.0 hingga 1.4 dengan format titik 0–3 dan 6–8. Fail dengan format titik bentuk gelombang memerlukan aliran kerja yang menyokong bentuk gelombang. Jika fail menggunakan mod keserasian LASzip, eksport dahulu dalam format titik LAS asal. Penipisan berjalan pada peranti anda. Awan besar mengambil masa lebih lama untuk diproses; anda boleh membatalkan dan menukar tetapan pensampelan pada bila-bila masa.

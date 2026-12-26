## Bagaimanakah cara mencari laluan kritikal projek?

Masukkan nama tugas, tempoh dan tugas terdahulu pada satu baris. Asingkan medan dengan koma bertitik atau tab. Contohnya, `Pembangunan;3;Reka bentuk,Semakan` bermaksud Pembangunan mengambil masa 3 unit dan hanya boleh bermula setelah Reka bentuk dan Semakan selesai. Tampal baris daripada hamparan tanpa tajuk lajur. Susunan baris bebas tetapi nama yang dirujuk mesti sepadan sepenuhnya.

Gunakan unit masa yang sama seperti jam atau hari bekerja. Masukkan 0 bagi tonggak projek yang tidak mengambil masa. Masa dikira dari permulaan projek. Tugas dua hari yang bermula pada masa 0 tamat pada masa 2 dan tugas seterusnya boleh terus bermula. Pengiraan mengandaikan sumber tersedia tanpa cuti atau masa menunggu tambahan antara tugas.

Dalam contoh ini, Perancangan mengambil masa 2 hari, Reka bentuk 4 hari dan Pembangunan 3 hari. Pelancaran tidak menambah masa, jadi laluan ini mengambil masa 9 hari. Penulisan dan Semakan mengambil masa 3 hari secara keseluruhan dan berjalan serentak dengan Reka bentuk. Menjumlahkan tempoh semua tugas akan memberikan anggaran yang terlalu panjang.

## Apakah beza apungan jumlah dengan apungan bebas?

Apungan jumlah (total float) ialah tempoh sesuatu tugas boleh ditangguhkan tanpa melewatkan penyiapan projek. Apungan bebas (free float) pula tidak boleh menjejaskan masa mula paling awal mana-mana tugas yang menyusul secara langsung. Semua tugas akhir mesti siap selewat-lewatnya pada masa tamat projek.

Penulisan tamat pada masa 4 dan Semakan boleh bermula serta-merta. Penulisan mempunyai apungan jumlah 1 hari dan apungan bebas sifar. Jika Penulisan lewat sehari, Semakan bermula pada masa 5 tetapi Pembangunan masih boleh bermula pada masa 6. Penulisan dan Semakan berkongsi apungan sehari itu. Jika kedua-duanya lewat sehari setiap satu, Pelancaran turut tertunda.

## Bagaimana jika terdapat lebih daripada satu laluan terpanjang dalam kaedah laluan kritikal (CPM)?

Pengiraan ke hadapan menggunakan masa tamat terakhir antara semua tugas terdahulu sebagai masa mula paling awal, kemudian menambah tempoh tugas. Pengiraan ke belakang mengambil nilai terendah antara masa mula paling lewat semua tugas susulan langsung sebagai masa tamat paling lewat, kemudian menolak tempoh tugas. Perbezaan antara masa mula paling lewat dengan masa mula paling awal ialah apungan jumlah.

Ubah tempoh Semakan daripada 1 hari kepada 2 hari. Kedua-dua cabang tamat pada masa 6 dan projek masih mengambil masa 9 hari. Gunakan butang laluan untuk menyemak kedua-dua laluan kritikal. Memendekkan satu cabang sahaja tidak mengubah tempoh cabang yang satu lagi.

## Cara mengunduh riwayat aktivitas Strava

Di situs Strava, buka **Settings → My Account**. Pada bagian unduhan data akun, pilih **Get Started** untuk meminta arsip Anda. Buka tautan dalam email, ekstrak berkas yang diunduh, lalu pilih `activities.csv` dari folder utama. Berkas GPX tunggal atau spreadsheet yang disimpan setelah nama kolomnya diubah tidak dapat digunakan.

Berkas diproses di peramban ini. Anda tidak perlu masuk atau menghubungkan akun di sini. Ringkasan tidak memuat nama, deskripsi, atau rute aktivitas. Periksa angka dan label jenis aktivitas sebelum membagikan salinannya.

## Bandingkan statistik antartahun dan jenis olahraga

Pilih tahun untuk melihat rincian aktivitas per jenis olahraga atau pilih olahraga untuk membandingkan beberapa tahun. Gunakan kedua filter sekaligus untuk melihat satu musim lari atau bersepeda. Tahun diambil dari tanggal dalam berkas ekspor tanpa penyesuaian zona waktu. Setiap baris dihitung satu kali, meskipun dua baris mencatat latihan yang sama.

Misalnya, lari 5 km dan bersepeda 20 km menghasilkan total jarak 25 km atau sekitar 15,53 mil. Jika Anda hanya memilih lari, jarak yang ditampilkan adalah 5 km. Untuk meninjau satu rekaman rute, buka berkas terkait di [penampil FIT](../fit-viewer/).

## Pengukuran apa saja yang dihitung?

Berkas ekspor standar memiliki dua kolom jarak. Alat ini menggunakan kolom kedua yang berisi jarak dalam meter untuk menghindari nilai yang sudah dibulatkan untuk tampilan. Waktu bergerak dihitung dari jumlah detik saat Anda bergerak, tanpa menyertakan waktu berhenti yang dicatat Strava. Formatnya adalah jam, menit, dan detik (`hh:mm:ss`). Misalnya, `01:30:00` berarti satu setengah jam. Total elevasi naik menjumlahkan kenaikan ketinggian dalam meter tanpa mengurangi penurunan. Satuan total dikonversi sebelum pembulatan.

Baris tanpa ID aktivitas numerik, tahun empat digit, atau jenis aktivitas dilewati. Pengukuran yang hilang atau tidak valid hanya dikecualikan dari total metrik terkait. Latihan di tempat tetap bisa dihitung sebagai aktivitas meskipun tidak ada data jarak. Untuk menghitung hubungan antara waktu dan jarak dalam satu sesi lari, gunakan [kalkulator pace lari](../running-pace-calculator/).

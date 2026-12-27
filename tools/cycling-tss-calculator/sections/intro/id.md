## Cara menghitung TSS bersepeda

Masukkan daya ambang fungsional (FTP) pada tanggal perjalanan dan daya ternormalisasi (NP) yang dilaporkan komputer sepeda atau aplikasi latihan. Gunakan waktu saat timer aktivitas berjalan, tanpa jeda. Anda dapat memasukkan 90 menit atau 1 jam 30 menit. Kolom waktu kosong dihitung sebagai nol.

Untuk mengimpor perjalanan, buka aktivitas FIT dengan satu sesi bersepeda. Kalkulator membaca kolom `normalized_power` dan `total_timer_time` yang tercatat; Anda memasukkan FTP secara terpisah. Beberapa perangkat merekam sampel daya tanpa menyimpan NP. Kalkulator tidak menyusun ulang NP dari sampel tersebut atau menggantinya dengan daya rata-rata.

## Training Stress Score dan Intensity Factor

Intensity Factor (IF) adalah daya ternormalisasi dibagi FTP. Kalikan durasi perjalanan dalam jam dengan kuadrat IF, lalu dengan 100 untuk memperoleh Training Stress Score (TSS) berbasis daya.

Untuk perjalanan 90 menit dengan NP 200 W dan FTP 250 W, IF adalah `200 ÷ 250 = 0,8`. Perjalanan menghasilkan `1,5 × 0,8² × 100 = 96` TSS, atau 64 poin per jam. Satu jam pada FTP menghasilkan 100 TSS. Upaya singkat yang berat dapat memiliki IF di atas 1. Perhitungan menggunakan rasio yang belum dibulatkan.

## Mengapa skor saya berbeda dari aplikasi latihan?

Daya ternormalisasi memberi bobot lebih besar pada upaya berat daripada rata-rata sederhana. Perbedaannya bisa besar pada rute berbukit atau latihan interval. Periksa FTP yang berlaku pada tanggal perjalanan, penanganan jeda, dan apakah aplikasi menghitung ulang NP. Skor denyut jantung dan lari menggunakan metode lain. Dua perjalanan dengan TSS sama dapat memiliki pola intensitas yang sangat berbeda.

Lihat [rumus TrainingPeaks](https://www.trainingpeaks.com/learn/articles/estimating-training-stress-score-tss/). Gunakan [kalkulator zona daya bersepeda](/id/tools/cycling-power-zone-calculator/) untuk mengubah FTP menjadi rentang latihan atau [ekspor sampel FIT ke CSV](/id/tools/fit-to-csv-converter/) untuk memeriksa watt yang direkam.

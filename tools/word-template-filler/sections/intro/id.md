## Cara mengisi templat Word dari CSV

Di dokumen Word, ketik penanda seperti `{{Name}}` di tempat yang akan diisi. Di CSV, gunakan `Name` sebagai nama kolom dan masukkan data setiap penerima pada baris terpisah. Pilih **Templat Word** dan **Data CSV**, lalu pilih **Buat berkas Word** dan **Unduh ZIP**.

Misalnya, ketik `Selamat, {{Name}}!` di templat sertifikat. CSV dengan kolom `Name` dan baris berisi `Alex` serta `Mina` akan menghasilkan dua berkas Word dengan nama masing-masing. Berkas diberi nomor sesuai urutan baris CSV.

## Siapkan templat dan data

Simpan templat sebagai DOCX yang tidak dienkripsi. Penanda teks dapat ditempatkan di paragraf, tabel, header, dan footer. Teks yang disisipkan mengikuti format setiap penanda, jadi Anda bisa mengatur formatnya di Word terlebih dahulu.

Gunakan baris pertama CSV untuk nama kolom yang unik. Samakan huruf besar, huruf kecil, dan spasi dengan nama pada penanda, misalnya `{{First name}}`. Kolom tambahan boleh tetap ada di CSV. Sel kosong menghasilkan teks kosong. Simpan lembar kerja sebagai CSV berpengodean UTF-8 agar karakter beraksen dan karakter non-Latin tetap tersimpan. Nilai teks seperti `00123` tetap mempertahankan angka nol di awal.

## Buka dan periksa hasil pengisian

Ekstrak ZIP dan periksa satu DOCX yang dihasilkan sebelum mengirim berkas lainnya. Templat, data, dan berkas hasil tetap berada di browser Anda. Gunakan [Penampil Microsoft Word](../microsoft-word-viewer/) untuk membuka hasilnya dan [Bandingkan Dokumen Word](../compare-word-documents/) untuk memeriksa perbedaan teks antara dua berkas.

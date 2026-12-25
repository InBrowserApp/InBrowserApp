## Cara mengekstrak pautan daripada PDF

Pilih PDF untuk melihat alamat web di sebalik teks dan imej yang boleh diklik. Cari domain atau sebahagian laluan untuk mengecilkan senarai. Salin satu URL, salin semua padanan dengan satu alamat setiap baris, atau muat turun URL dan nombor halamannya sebagai CSV. Penyalinan dan eksport merangkumi padanan di luar baris yang kelihatan.

Laporan mungkin memautkan perkataan “Baca kajian” pada halaman 2 dan 7 kepada `https://example.org/study`. Pengekstrak menyenaraikan alamat itu sekali dengan kedua-dua nombor halaman. Halaman dikira dari 1 mengikut susunan fail, termasuk kulit. Nombor halaman bercetak mungkin berbeza.

## Pautan manakah muncul dalam senarai?

Alat ini membaca destinasi HTTP dan HTTPS daripada anotasi pautan PDF. Pembaca PDF boleh menormalkan alamat, contohnya dengan menambah garis miring pada akhir domain. Rentetan pertanyaan dan fragmen berbeza seperti `#results` kekal berasingan. Lompatan halaman dalaman, penanda buku, pautan e-mel dan nombor telefon tidak disertakan.

Sesetengah pemapar secara automatik menjadikan alamat bercetak boleh diklik. Jika PDF hanya mengandungi teks, gunakan [Pengekstrak Teks PDF](../pdf-text-extractor/) kemudian [Ekstrak URL daripada Teks](../url-extractor/). Imbasan tanpa lapisan teks mungkin memerlukan [PDF OCR](../pdf-ocr/) dahulu.

## Semak destinasi sebelum berkongsi

Bandingkan alamat dengan label yang kelihatan sebelum menerbitkan risalah atau menghantar laporan. PDF kekal dalam pelayar. Alat memaparkan pautan sebagai teks tanpa membukanya atau menyemak sama ada ia berfungsi. Semak domain yang tidak dikenali dan buang token akses peribadi daripada senarai yang dikongsi.

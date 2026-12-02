## Cara memeriksa tanda tangan digital pada PDF

Pilih PDF yang Anda terima, seperti kontrak, faktur, atau laporan. Pemeriksaan dimulai otomatis dan menampilkan hasil untuk setiap tanda tangan digital atau cap waktu dokumen yang tertanam. PDF tetap di browser Anda. Pilih **Coba PDF bertanda tangan** untuk melihat contoh hasil pemeriksaan tanda tangan berbasis sertifikat.

## Memahami hasil pemeriksaan integritas

**Konten yang ditandatangani utuh** berarti tanda tangan kriptografis cocok dengan PDF saat ini. **Perubahan setelah penandatanganan** berarti tanda tangan cocok dengan versi terdahulu dan file memuat data yang ditambahkan kemudian. Penanda tangan lain, pembaruan formulir, atau informasi validasi tambahan dapat menghasilkan versi baru. Periksa hasil setiap tanda tangan pada dokumen yang ditandatangani beberapa kali.

**Tanda tangan tidak cocok** berarti byte yang ditandatangani atau data tanda tangan gagal dalam pemeriksaan integritas. Hasil terpisah menandai tanda tangan yang tidak didukung atau data verifikasi yang hilang. Jika muncul **Tanda tangan digital tidak ditemukan**, PDF masih bisa memuat gambar tanda tangan atau bidang tanda tangan kosong.

## Membaca sertifikat penandatanganan dan sidik jarinya

Buka **Detail tanda tangan** untuk melihat pemegang sertifikat, penerbit, masa berlaku, dan sidik jari SHA-256 jika tersedia. File bertanda tangan memuat sertifikat. Untuk memastikan pemilik atau status pencabutannya, bandingkan dengan sertifikat dari sumber tepercaya dan ikuti prosedur pemeriksaan sertifikat di organisasi Anda. Waktu penandatanganan yang tercatat di PDF bisa berasal dari jam perangkat penanda tangan.

## Format tanda tangan PDF apa saja yang bisa diperiksa?

Alat ini memeriksa tanda tangan CMS atau PKCS#7 terpisah, tanda tangan PAdES dengan `ETSI.CAdES.detached`, dan cap waktu dokumen RFC 3161. Cap waktu dokumen mengikat suatu versi PDF ke waktu yang dicatat oleh layanan cap waktu. Kepercayaan dan status pencabutan sertifikat perlu diverifikasi secara terpisah.

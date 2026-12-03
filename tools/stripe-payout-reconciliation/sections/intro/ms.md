## Bandingkan pindahan Stripe dengan wang masuk dalam penyata bank

Dalam Stripe, buka **Payout reconciliation** dan muat turun CSV **Itemized** untuk pindahan automatik. Sertakan ID dan tarikh pindahan, ID urus niaga baki, kategori pelaporan, mata wang, amaun kasar, caj dan amaun bersih. Sertakan kod rujukan pindahan atau ID penjejakan jika ada. Eksport penyata akaun penerima bagi julat tarikh yang meliputi pindahan tersebut.

Buka kedua-dua CSV, kemudian pilih lajur tarikh, amaun dan mata wang dalam penyata bank jika perlu. Jika fail tiada lajur mata wang, pilih mata wang akaun bank. Gunakan unit utama mata wang seperti `1234.56` USD dan nilai positif bagi amaun yang diterima dalam akaun. Anda boleh memilih lajur rujukan atau keterangan bank untuk membantu pemadanan. Kedua-dua fail diproses dalam pelayar anda.

Tambah nama lajur pada baris pertama CSV bank. Gunakan titik sebagai pemisah perpuluhan untuk amaun dalam eksport Stripe.

## Semak padanan, caj dan bayaran balik bagi setiap pindahan

Alat ini mengumpulkan baris Stripe mengikut ID pindahan, menjumlahkan amaun bersih dan menunjukkan caj serta bayaran balik dalam mata wang pindahan itu. Alat ini mengutamakan padanan menggunakan ID pindahan, kod rujukan atau ID penjejakan yang unik. Jika rujukan sepadan tetapi amaun atau mata wang berbeza, urus niaga berkenaan kekal dalam laporan untuk semakan. Jika tiada rujukan, alat mencadangkan satu kredit bank yang mempunyai amaun dan mata wang sama serta tarikhnya dalam lingkungan tiga hari dari tarikh pindahan Stripe.

Jika terdapat beberapa kredit bank atau pindahan yang mungkin sepadan, semak penyata bank sebelum memilih padanan. Tarikh pindahan Stripe ialah tarikh pelaporan, jadi bank boleh merekodkan kredit pada hari lain. Jika fail bank turut mengandungi deposit lain, deposit berkenaan boleh muncul sebagai kredit bank yang belum sepadan.

## Eksport perbezaan untuk tindakan lanjut

Pilih **Eksport perbezaan** untuk menyimpan cadangan padanan, perbezaan amaun atau mata wang dan baris yang belum sepadan dalam CSV. Gunakan ID pindahan dan nombor baris dalam penyata bank untuk mencari setiap urus niaga dalam fail asal. Lihat [laporan rekonsiliasi pindahan Stripe](https://docs.stripe.com/reports/payout-reconciliation) untuk mengetahui medan eksport dan waktu pindahan automatik.

Perbezaan ialah kredit bank ditolak amaun bersih Stripe dan dikira hanya jika kedua-dua amaun dalam mata wang yang sama.

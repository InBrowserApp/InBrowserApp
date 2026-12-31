## YouTube abonelikleri RSS okuyucuya nasıl aktarılır?

Google Takeout’ta YouTube ve YouTube Music’i seçin. Dahil edilen veriler listesinden abonelikleri seçin. Dışa aktarma işlemini başlatın, arşivi indirin ve dosyaları çıkarın. Ana klasördeki `subscriptions.csv` dosyasını burada açın. Dosya ve klasör adları hesabınızın diline göre değişebilir.

Sütunları sırasıyla kanal kimliği, kanal URL’si ve kanal başlığı olan özgün CSV dosyasını kullanın. Araç, arşivden çıkardığınız dosyayı tarayıcınızda okur. Hesabınızda oturum açmaz, listenizi bir sunucuya yüklemez ve kanal sayfalarına istek göndermez.

## Kanalları seçin ve OPML dosyasını indirin

Başlangıçta tüm geçerli kanallar seçilidir. Kanal adına veya kimliğine göre arama yapın ve dışarıda bırakmak istediğiniz kanalların işaretini kaldırın. Yalnızca birkaç kanalı dışa aktarmak için aramayı temizleyin, tüm sonuçların seçimini kaldırın ve istediğiniz kanalları seçin. Aramayı değiştirdiğinizde seçiminiz korunur.

OPML dosyasını indirip RSS okuyucunuzun içe aktarma seçeneğini kullanın. Akışlar YouTube adlı bir klasörde toplanır. Akışları yeniden adlandırmak veya düzenlemek için [OPML düzenleyiciyi](../opml-editor/) kullanın. Okuyucunuz tek tek akış URL’lerini kabul ediyorsa seçili adresleri her satırda bir adres olacak şekilde kopyalayın.

## Yinelenen ve eksik kanallara ne olur?

Her benzersiz kanal kimliği için `https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID` biçiminde bir akış URL’si oluşturulur. Dönüştürücü her kimliğin ilk geçtiği satırı tutar, başlık boşsa kimliği kullanır ve geçerli kimliği olmayan satırları atlar. Kanalın hâlâ erişilebilir olup olmadığını kontrol etmez.

OPML dosyası abonelikleri listeler. Video içermez ve YouTube hesabınızda değişiklik yapmaz. İzlediğiniz videolarla çalışmak için [YouTube izleme geçmişini CSV’ye dönüştürün](../youtube-watch-history-to-csv/).

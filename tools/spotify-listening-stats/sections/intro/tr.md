## Spotify dinleme geçmişinizi nasıl alırsınız

Spotify hesabınızın gizlilik ayarlarını açın ve verilerinizi indirme isteğinde bulunun. Hesap verileri yakın dönem dinleme geçmişini içerir. Önceki yıllar için genişletilmiş dinleme geçmişini seçin. İndirme hazır olduğunda ZIP arşivini burada açın veya müzik JSON dosyalarını birlikte seçin. Yaygın dosya adları arasında `StreamingHistory_music_0.json` ve `Streaming_History_Audio_2023-2024_0.json` bulunur.

Her seferinde tek bir dışa aktarma kullanın. Dönemleri örtüşen indirmeler aynı dinlemenin iki kez sayılmasına neden olabilir. Dosyalar IP adresleri ve cihaz bilgileri içerebilir. Bu araç dosyaları hesabınıza bağlanmadan tarayıcınızda okur.

## Dinlemelerinizi yıllara göre keşfedin

Aylık toplamları ve dinleme süresine göre sıralanmış en fazla on sanatçı ve on parçayı görmek için bir yıl seçin. Yıllık toplamları karşılaştırmak için tüm yılları seçin. Tarayıcı dışında saklamak üzere seçili dönemin özetini kopyalayın.

Süre `msPlayed` veya `ms_played` alanından alınır. Bir şarkıyı 90 saniye ve daha sonra 30 saniye dinlemek iki dinleme ve iki dakika olarak hesaplanır. Parçalar sanatçı ve başlığa göre gruplandığından sanatçısı ve başlığı aynı olan kayıtlar tek bir girdide birleşir.

## Toplamlar Spotify Wrapped ile neden farklı olabilir

Birkaç saniye sonra geçtiğiniz parçalar dahil, süresi sıfırdan büyük her dinleme sayılır. Sürenin tamamı dinlemenin UTC ile sona erdiği aya yazılır. UTC ile 1 Ocak gece yarısından hemen sonra biten şarkı yeni yıla sayılır. Wrapped farklı bir raporlama dönemi ve sayım kuralları kullanabilir.

Rapor podcast bölümlerini, sesli kitapları ve geçerli tarih, sıfırdan büyük süre, sanatçı veya parça başlığı bulunmayan kayıtları dışlar. Satır satır bir tablo için geçmiş dosyasını [JSON'dan CSV'ye dönüştürücüde](../json-to-csv-converter/) açın. Kaydedilmiş bir çalma listesini incelemek için [M3U'dan CSV'ye dönüştürücüyü](../m3u-to-csv-converter/) kullanın.

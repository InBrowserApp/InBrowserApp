## Spotify dinleme geçmişi Excel’e nasıl aktarılır?

Spotify hesap gizliliği ayarlarından verilerinizi isteyin. Hesap verileri yakın dönem dinleme geçmişini içerir. Daha eski dinlemeler için genişletilmiş dinleme geçmişini isteyin. İndirdiğiniz ZIP arşivini burada açın veya geçmiş JSON dosyalarını birlikte seçin. `StreamingHistory_music_0.json`, `StreamingHistory_podcast_0.json` ve `Streaming_History_Audio_2023-2024_0.json` gibi dosya adlarını arayın.

CSV dosyasını indirin ve Excel veya Google Sheets’te açın. Her şey tek bir sütunda görünüyorsa dosyayı UTF-8 olarak ve virgül ayırıcıyla içe aktarın. Tekrarlar ve sıfır milisaniyelik dinlemeler dahil her dinleme ayrı bir satırda yer alır. Örtüşen indirmeleri iki kez saymamak için bir seferde tek bir dışa aktarma kullanın.

## Bir satır ne anlama gelir?

Zaman damgası, oynatmanın UTC’ye göre ne zaman bittiğini gösterir. Standart dışa aktarımda saat dakika hassasiyetindedir. Süre, parçanın uzunluğundan bağımsız olarak ne kadar dinlediğinizi gösterir. Örneğin `90000` milisaniye 90 saniyedir. Sanatçıları karşılaştırırken podcast’leri hariç tutmak için `type` sütununda yalnızca `track` değerini seçin. Özet tabloda `artist_or_show` alanına göre gruplandırın, `ms_played` değerlerini toplayın ve sonucu saate çevirmek için `3600000` sayısına bölün.

## Boş alanlar ve gizlilik

Bilgi eksikse veya biçimi geçersizse hücre boş kalır. Geçerli bir bitiş zamanı veya negatif olmayan tam sayı şeklinde milisaniye değeri bulunmayan kayıtlar atlanır. CSV hesap, IP adresi, cihaz ve konum alanlarını içermez. Yine de dinleme alışkanlıklarını gösterir; bu nedenle paylaşmadan önce dosyayı kontrol edin. Kesme işareti, elektronik tablonun formül olarak yorumlayabileceği metni korur.

Sıralamalar ve aylık toplamlar için [Spotify Dinleme İstatistikleri](../spotify-listening-stats/) aracını kullanın. Excel çalışma kitabı kaydetmek için [CSV’den XLSX’e](../csv-to-xlsx-converter/) aracını kullanın.

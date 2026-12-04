## Chrome NetLog kaydını dışa aktarma

Chrome'da `chrome://net-export` adresini açın, **Start Logging to Disk** seçeneğini seçin ve ağ sorununu yeniden oluşturun. JSON dosyasını tamamlamak için kaydı durdurun. Dosyayı burada açın veya DNS hatası, reddedilen bağlantı ve HTTP hatası görmek için örneği deneyin. Görüntüleyici dışa aktarılan dosyayı tarayıcınızda okur.

## DNS, bağlantı ve istek hatalarını bulma

Chrome, ilişkili olayları aynı kaynağa atar. **Kaynaklar** listesini **İstekler**, **DNS** veya **Bağlantılar** ile filtreleyin ve bir URL, ana makine veya hata adı arayın. Chrome ağ hataları veya 4xx ya da 5xx durum kodlu HTTP yanıtları içeren kaynakları bulmak için **Yalnızca başarısız olanlar** seçeneğini açın. Varsa Chrome hata adları dışa aktarılan dosyadan alınır.

## Bir kaynağın olaylarını izleme

Olayları kaydedildikleri sırayla okumak için bir kaynağı açın. Zamanlar, günlüğün başlangıcından itibaren milisaniye olarak gösterilir. Kaydedilen alanları incelemek için **Parametreler** bölümünü genişletin veya Chrome bir bağlantı kaydetmişse ilgili kaynağa gidin. Görüntüleyici, 100 MiB boyutuna kadar eksiksiz NetLog JSON dışa aktarımlarını kabul eder. Chrome'un varsayılan kayıt modu çoğu DNS ve bağlantı denetimi için yeterlidir.

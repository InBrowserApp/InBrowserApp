## ChatGPT geçmişi Markdown’a nasıl dönüştürülür

ChatGPT’de **Ayarlar → Veri Kontrolleri → Verileri Dışa Aktar** yolunu izleyerek verilerinizin dışa aktarılmasını isteyin. Arşiv hazır olduğunda e-postadan indirin. ZIP dosyasını burada açın veya dosyayı çıkarıp `conversations.json` dosyasını seçin. Dışa aktarım `conversations-000.json` ve `conversations-001.json` gibi dosyalara bölünmüşse JSON dosyalarını birlikte seçin.

Bir konuşmayı bulmak için başlığına göre arayın. Markdown metnini kopyalayın veya tek bir **.md** dosyası kaydedin. ZIP indirmesi, arama etkinken bile açtığınız dosyalardaki **okunabilir tüm konuşmaları** içerir. Aynı başlıklı sohbetlerin ayrı kalması için her notun dosya adında bir numara bulunur.

## Notların içeriği

Her not konuşmanın başlığıyla başlar ve ardından mesajlarınız ile ChatGPT yanıtları için başlıklar gelir. Mesaj metnindeki Markdown listeleri, bağlantılar ve sınırlanmış kod blokları korunur. Önizleme düz metin gösterir, bu nedenle bağlantılar ve gömülü görseller burada yüklenmez. Bir notu başka bir uygulamada açmadan veya paylaşmadan önce hassas içeriği ve harici bağlantıları gözden geçirin.

Bir soruyu düzenlemek veya bir yanıtı yeniden oluşturmak birden fazla dal oluşturabilir. Örneğin bir gezi planının iki sürümünü istediyseniz not, dışa aktarma sırasında seçili olan dalı izler ve iki sürümü birleştirmez. Etkin mesaj eksikse dönüştürücü tek ve açık bir yolu kabul eder. Kopuk zincirler, belirsiz sohbetler ve görünür metin içermeyen konuşmalar atlanmış olarak sayılır.

## Dışa aktarım sınırları

Dönüştürücü kullanıcı ve asistan metnini okur. Gizli mesajları, araç çağrılarını, ekleri ve görsel verilerini dahil etmez. Bazı ChatGPT alıntı işaretleri metin olarak kalabilir. Dosyalara veya alternatif yanıtlara ihtiyacınız varsa orijinal arşivi saklayın.

Her JSON dosyası en fazla 64 MiB olabilir. Her grup en fazla 256 MiB konuşma JSON dosyası ve 10.000 konuşma içerebilir. Başka bir ZIP içeren ZIP dosyasındaki konuşma dosyalarını bulmak için önce [arşiv görüntüleyiciyi](../archive-viewer/) kullanın. Kaydedilmiş bir notu yazdırmak için [Markdown’dan PDF’ye dönüştürücüde](../markdown-to-pdf-converter/) açın.

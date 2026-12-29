## Claude dışa aktarımı Markdown'a nasıl dönüştürülür?

Claude'un web veya masaüstü sürümünde **Ayarlar → Gizlilik** bölümünü açıp veri dışa aktarımı isteyin. Hazır olduğunda e-postadaki ZIP dosyasını indirin. ZIP dosyasını burada açın veya çıkarıp yalnızca `conversations.json` dosyasını seçin. Claude Code oturum günlüğü ve paylaşılan sohbet bağlantısı farklı biçimler kullanır.

Yalnızca `manifest.json` dosyasını aldıysanız içindeki bağlantılardan ZIP dosyalarını indirin. Her arşivi tek tek açın ve aynı adlı dosyaların üzerine yazılmaması için notları ayrı klasörlere çıkarın.

Başlığa göre arayın, bir konuşma seçin ve Markdown metnini kopyalayın veya tek bir **.md** dosyası kaydedin. İndirilen ZIP, arama etkin olsa bile okunabilir tüm konuşmaları içerir. Numaralı dosya adları, aynı başlıklı konuşmaları ayrı tutar. Notları Obsidian'da kullanmak için ZIP'i kasanızdaki bir klasöre çıkarın.

## Her notta neler bulunur?

“Bahçe planı” adlı bir konuşma `# Bahçe planı` ile başlar. Mesajlarınız ve Claude'un yanıtları, dışa aktarımda saklandıkları sırayla ayrı başlıklar altında görünür. Mesaj metnindeki listeler, satır sonları ve sınırlandırılmış kod blokları korunur. Dışa aktarım bir yanıtın birden fazla sürümünü içeriyorsa bunlar birlikte görünebilir. Dönüştürücü seçili bir dalı yeniden oluşturmaz.

Aynı yanıtın tekrarlanmaması için metin blokları eski düz metin alanına göre önceliklidir. Okunabilir mesaj içermeyen konuşmalar atlanır. Claude’a yüklediğiniz dosyaları ayrıca saklayın. Dosyaların asılları ne dışa aktarılan verilerde ne de Markdown notlarında yer alır.

## Gizlilik ve dosya sınırları

İşlem bu tarayıcıda gerçekleşir. Önizleme Markdown'ı düz metin olarak gösterir ve bağlantılı görselleri yüklemez. Başka bir uygulama dış bağlantıları açabilir veya gömülü HTML'yi işleyebilir. Bir notu içe aktarmadan veya paylaşmadan önce özel bilgileri ve bağlantıları gözden geçirin.

Sınır **sıkıştırılmamış JSON için 64 MiB** ve **10.000 konuşmadır**. Gerekirse JSON'u bulmak için [arşiv görüntüleyiciyi](../archive-viewer/) kullanın. OpenAI dışa aktarımı için [ChatGPT'den Markdown'a](../chatgpt-to-markdown/) aracını kullanın. Kaydedilmiş bir notu yazdırmak için [Markdown'dan PDF'ye](../markdown-to-pdf-converter/) aracını deneyin.

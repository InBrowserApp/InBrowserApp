## DeepSeek’ten dışa aktarılan veriler Markdown’a nasıl dönüştürülür?

DeepSeek verilerinizi dışa aktarırken aldığınız ZIP dosyasını açın. JSON dosyalarını da tek tek açabilirsiniz. Yeni arşivlerde `chat_sessions` klasöründen bir konuşma seçin. `chat_session_index.json` dosyasında konuşmaların listesi bulunur ancak mesajlar yer almaz. Eski arşivlerde `conversations.json` dosyasını seçin.

Başlığa göre arama yapın ve Markdown içeriğini düz metin olarak görmek için bir konuşma seçin. Metni kopyalayabilir veya tek bir **.md** dosyası olarak kaydedebilirsiniz. ZIP düğmesi, arama sırasında bile **okunabilir tüm konuşmaları** indirir. Aynı başlığı taşıyan notları ayırt etmek için dosya adları numaralandırılır.

## Notta hangi yanıtlar yer alır?

Not, konuşmanın başlığıyla başlar. Sorularınız ve DeepSeek’in yanıtları ayrı başlıklar altında yer alır. Özgün metindeki listeler ve kod bloklarını çevreleyen işaretler korunur. Düşünme blokları, web araması sonuçları, araç çağrıları ve ekler nota dahil edilmez.

Bir gezi planının iki farklı sürümünü istediyseniz nota yalnızca dışa aktarılan verilerde seçili olan dal eklenir. Dönüştürücü, `current_message_id` veya `current_node` değerinden başlayarak üst mesajlara giden bağlantıları geriye doğru izler. Seçim yoksa yalnızca tek bir olası yolu olan konuşmaları kabul eder. Belirsiz veya kopuk mesaj zincirlerini ve okunabilir metin içermeyen konuşmaları atlar. Diğer yanıtlara ve dosyalara erişmek için özgün arşivi saklayın.

## Sınırlar ve gizlilik

Tüm işlemler tarayıcınızda gerçekleşir. Her JSON dosyası en fazla 64 MiB olabilir. Toplamda en fazla 256 MiB JSON verisi ve 10.000 konuşma işlenebilir. ZIP dosyasının içinde başka bir arşiv varsa konuşma dosyalarını bulmak için [arşiv görüntüleyiciyi](../archive-viewer/) kullanın.

Önizleme, uzak sunuculardaki görselleri veya harici bağlantıları yüklemez. Notu paylaşmadan veya başka bir uygulamada açmadan önce hassas bilgileri ve dış kaynaklara yapılan atıfları gözden geçirin. Yazdırılabilir bir kopya için [Markdown’dan PDF’ye dönüştürme aracını](../markdown-to-pdf-converter/) kullanın.

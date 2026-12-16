## HTML etiketleri nasıl kaldırılır?

Bir CMS’den, e-posta şablonundan veya web sayfasından HTML kaynak kodunu yapıştırın ya da yerel UTF-8 `.html` veya `.htm` dosyası açın. Düz metin düzenledikçe güncellenir. Bir nota veya forma kopyalayın ya da UTF-8 TXT dosyası indirin. Web sayfasından biçimlendirilmiş bir seçim kopyaladıysanız bunun yerine [zengin metin temizleyiciyi](/tr/tools/rich-text-cleaner/) kullanın.

Dönüştürücü etiketleri kaldırır ve karakter başvurularını çözer. Örneğin `<p>A &amp; <strong>B</strong></p>`, **A & B** olur. Paragraflar ayrı kalır, `<br>` yeni satır başlatır ve listeler madde işaretlerini veya numaraları korur. Basit tablolarda hücreleri sekmeler ayırır. `<pre>` bloğu boşluklarını ve satır sonlarını korur.

## Bağlantı adresleri nasıl korunur?

Varsayılan olarak `<a href="/map">Map</a>`, **Map** olur. `Map (/map)` elde etmek için **Bağlantı URL’lerini ekle** seçeneğini açın. Göreli adresler göreli kalır. Görseller varsa alternatif metinlerini sunar. Başlıkları ve vurguyu biçimlendirme olarak korumak için [HTML’den Markdown’a dönüştürücüyü](/tr/tools/html-to-markdown-converter/) kullanın.

## Metin neden web sayfasından farklı olabilir?

Tarayıcı kaynağı sayfayı görüntülemeden, betikleri çalıştırmadan veya bağlı kaynakları istemeden yerel olarak ayrıştırır. Betikleri, stilleri, belge üst verilerini ve `hidden` özniteliğiyle işaretlenmiş öğeleri atlar. CSS kuralları değerlendirilmez, bu nedenle stil sayfasıyla gizlenmiş metin görünebilir. JavaScript tarafından daha sonra yüklenen içerik eksik olabilir. `&lt;b&gt;` gibi kodlanmış bir örnek gerçek `<b>` ifadesine dönüştüğünden sonucu düz metin olarak değerlendirin.

## İki .env dosyası nasıl karşılaştırılır?

Her panelde yerel bir dosya seçin veya içeriğini yapıştırın. A olarak `.env.example`, B olarak kontrol etmek istediğiniz dosyayı kullanın. **Yalnızca A’da** B’de eksik olan değişkenleri listeler. **Yalnızca B’de** belgelemek isteyebileceğiniz ek anahtarları listeler. Karşılaştırmayı ters çevirmek için dosyaları değiştirin.

Örneğin A, `PORT=3000` ve `LOG_LEVEL=info` içerirken B, `PORT=8080` ve `DEBUG=false` içersin. Rapor `LOG_LEVEL` değişkenini yalnızca A’da, `DEBUG` değişkenini yalnızca B’de ve `PORT` değişkenini farklı değerler altında listeler. `TOKEN=` gibi boş bir atama da tanımlı değişken sayılır.

## Ne fark sayılır?

Adlar büyük küçük harfe duyarlıdır. Sıra, yorumlar ve eşdeğer tırnak kullanımı sonucu etkilemez. Ayrıştırıcı isteğe bağlı `export` önekini ve tırnak içindeki çok satırlı değerleri kabul eder. Adlarda harf (A–Z, a–z), rakam (0–9) ve alt çizgi kullanın, harf veya alt çizgiyle başlayın. Gerçek `#` içeren değeri tırnak içine alın. Bir ad iki kez geçerse son atama kullanılır. Geçersiz satırları düzenleyicinizde düzeltip dosyayı yeniden yükleyin.

Karşılaştırma dizelerle yapılır, bu nedenle `001` ile `1` farklıdır. `${HOST}` gibi başvurular olduğu gibi kalır. Kabuk komutları çalıştırılmaz. Kendi yükleyicinizin genişletme ve kaçış kurallarını kontrol edin. [.env dönüştürücü](/tr/tools/env-converter/) JSON ve YAML dönüşümü için aynı ayrıştırıcıyı kullanır.

## Yapılandırma raporunu paylaşma

Araç iki girdiyi tarayıcınızda okur. Değerler gizlenir ve kopyalanan rapora eklenmez. Yalnızca değişken adları bile iç hizmetleri açığa çıkarabilir, bu yüzden paylaşmadan önce raporu inceleyin. İşiniz bittiğinde girdileri temizleyin. Yorumların ve biçimlendirmenin önemli olduğu hassas olmayan dosyaları satır satır incelemek için [metin karşılaştırmayı](/tr/tools/text-diff/) kullanın.

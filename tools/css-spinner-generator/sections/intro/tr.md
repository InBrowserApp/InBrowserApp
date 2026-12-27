## Web sayfası için yükleme göstergesi oluşturun

Dönen halka, titreşen noktalar veya hareketli çubuklar seçin. Genişliği piksel, bir döngünün süresini milisaniye cinsinden ayarlayın. Daha kısa süre animasyonu hızlandırır. “Değişiklikler kaydediliyor…” yanında küçük bir gösterge için **24 px ve 900 ms** deneyin.

Rengin başka bir yüzeyde nasıl göründüğünü koyu arka planla kontrol edin. Önizleme arka planı ve duraklatma düğmesi oluşturucuda kalır. CSS koduna yalnızca gösterge rengi eklenir. Metin rengini sayfanızdan devralır, bu yüzden gerçek arka plana karşı [kontrastını kontrol edin](/tr/tools/color-contrast-checker/).

## HTML ve CSS nereye eklenir

CSS kodunu stil dosyanıza yapıştırın ve HTML kodunu durumun görünmesini istediğiniz yere ekleyin. Animasyon CSS anahtar kareleri kullanır. JavaScript kitaplığı veya görsel dosyası gerektirmez. Durumun ne zaman görüneceğini, kaldırılacağını veya sonuçla değiştirileceğini uygulamanız kontrol eder.

Halka her döngüde bir kez döner. Noktalar ve çubuklar, gecikmeleri kademeli olarak ayarlanmış üç öğe kullanır. Aynı sayfada farklı tasarımlar kullanmak için her sınıf ve anahtar kare grubuna farklı adlar verin ve referanslarını güncelleyin. İki durum arasında özel bir geçiş için [CSS animasyon oluşturucuyu](/tr/tools/css-animation-generator/) kullanın.

## Hareket olmadan da yararlı bir yükleme mesajı sunun

Oluşturulan HTML, ekran okuyucunun sözünü kesmeden güncellemeleri bildiren durum alanı için `role="status"`, dekoratif şekil için `aria-hidden="true"` kullanır. Güvenilir duyurular için önce sayfaya boş bir durum bölgesi yerleştirin ve işlem başladığında içeriğini güncelleyin. Mesajı her animasyon döngüsünde tekrarlamayın.

Animasyon yalnızca `prefers-reduced-motion: no-preference` eşleştiğinde çalışır. Hareket azaltıldığında şekil sabit kalır ve mesaj görünür. Kalan iş bilinmediğinde yükleme göstergesi kullanın. Tamamlanan yüzdeyi biliyorsanız etiketli bir `<progress>` öğesi daha yararlı bilgi sağlayabilir.

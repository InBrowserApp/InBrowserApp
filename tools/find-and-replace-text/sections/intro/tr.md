## Tüm eşleşmeler nasıl değiştirilir?

Özgün metni yapıştırın ve **Bul** alanına bir kelime, ifade veya birkaç satır girin. Yeni metni **Şununla değiştir** alanına yazın. Eşleşme sayısı ve sonuç yazdıkça güncellenir. Önizlemeyi kontrol edip sonucu kopyalayın. Farklı değiştirmeleri denerken özgün metniniz yerinde kalır.

- **Bağlantıları güncelleyin.** URL listesindeki alan adını yolları değiştirmeden değiştirmek için `old.example` arayın ve `new.example` ile değiştirin. Nokta yalnızca noktayla eşleşir.
- **Tekrarlanan bir etiketi kaldırın.** Boşluk dahil `TODO: ` ifadesini arayın ve değiştirme alanını boş bırakın. Bir satırın tamamını ve ayırıcısını kaldırmak istiyorsanız satır sonunu da dahil edin.
- **Fiyat ekleyin.** `[price]` ifadesini `$10` ile değiştirin. Köşeli ayraçlar ve dolar işaretleri sıradan karakterlerdir. Satır sonu eklemek için alanda Enter tuşuna basın.

## Hangi eşleşmeler değiştirilir?

**Büyük küçük harf duyarlı** varsayılan olarak açıktır. Hem `Blue` hem de `blue` sözcüklerini değiştirmek için kapatın. Eşleşmeler daha uzun sözcüklerin içinde bulunabilir; bu nedenle `blue` araması `blueberry` başlangıcını da bulur. Arama soldan sağa örtüşmeden ilerler. `aaa` içinde `aa` ifadesini `X` ile değiştirmek `Xa` verir. Araç eklenen metinde tekrar arama yapmaz.

Tam sözcükler, örüntüler veya yakalama grupları için [düzenli ifade test ve değiştirme aracını](/tr/tools/regex-tester-replacer/) kullanın. Düzenlemeleri yan yana incelemek için özgün metinle sonucu [Metin Karşılaştırma](/tr/tools/text-diff/) aracında karşılaştırın.

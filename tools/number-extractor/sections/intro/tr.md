## Metin içinden sayılar nasıl ayıklanır?

Bir elektronik tablodan, ürün listesinden veya mesajdan aldığınız metni yapıştırın. **Rakam grupları** seçeneği, sözcüklerin içindekiler de dahil olmak üzere art arda gelen rakamları gruplar. Örneğin `A007 B12 A007` için `007`, `12` ve `007` ayrı satırlarda gösterilir. Tam olarak eşleşen kayıtların yalnızca ilkini tutmak için **Yinelenenleri kaldır** seçeneğini açın. `007` ve `7` farklı kodlar olarak kalır.

## İşaretleri ve ondalık basamakları koruma

**Ondalık nokta** seçeneğini `-1,234.50` için, **Ondalık virgül** seçeneğini ise `-1.234,50` için kullanın. Diğer işaret binlik basamakları üçlü gruplara ayırabilir. Boşluklar sayıları ayırır. Ondalık nokta seçiliyken `1,234` tek sayıdır. İki ayrı sayı için `1, 234` yazın veya rakam gruplarını seçin.

Sayının hemen önündeki işaret, kendisinden hemen önce harf veya rakam yoksa korunur. Örneğin `A-12` için `12`, `3-5` içinse `3` ve `5` elde edilir. Tarihler, kesirler ve bilimsel gösterim yorumlanmaz. Bu yüzden `2e3` ifadesi `2` ve `3` olarak ayrılır. Telefon numaralarını bölmeden almak için [Telefon Numarası Çıkarıcı](../phone-number-extractor/) aracını kullanın.

## Sütunu kopyalama veya metin dosyası indirme

Liste rakamları, ayırıcıları ve sıralamayı korur. Baştaki sıfırları ve uzun kimlikleri korumak için yapıştırmadan önce hedef sütunu metin olarak biçimlendirin. Sonucu tek satıra almak için [Virgülle Ayrılmış Liste Dönüştürücü](../comma-separated-list-converter/) aracını kullanın. İşlemler tarayıcınızda gerçekleşir.

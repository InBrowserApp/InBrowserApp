## Bir odanın çınlama süresini tahmin edin

RT60, kaynak sustuktan sonra ses düzeyinin 60 dB düşmesi için geçen süredir. Dikdörtgen odanın içten ölçülen **Uzunluk**, **Genişlik** ve **Yükseklik** değerlerini metre veya fit cinsinden girin. **Zemin**, **Tavan** ve **Duvarlar** için ses yutum katsayısı girin. Oda ayarlarını değiştirdikçe tahminler ve sönüm eğrileri güncellenir.

## Ses yutum katsayılarını seçin

0 katsayısı ideal bir yansıtıcı yüzeyi, 1 ise sesin tamamen yutulmasını ifade eder. Ürün verilerinden aynı oktav bandına ait değerleri kullanın. Örneğin 500 Hz bandını seçebilirsiniz. Duvarlar alanı dört duvarın tamamını temsil eder. Birden fazla malzeme varsa katsayıların yüzey alanına göre ağırlıklı ortalamasını alın. Zemin için 0,15, tavan için 0,10 ve duvarlar için 0,20 katsayısına sahip 6 × 4 × 2,7 m boyutlarında bir odada eşdeğer ses yutum alanı 16,8 m²'dir. Tahmini süre Sabine ile yaklaşık 0,62 s, Eyring ile yaklaşık 0,57 s'dir.

## Sabine ve Eyring tahminlerini karşılaştırın

Sabine formülü RT60'ı `0.161 × V / A` olarak tahmin eder. `V` metreküp cinsinden hacim, `A` ise her yüzeyin alanıyla ses yutum katsayısının çarpımlarının toplamıdır. Eyring formülü `0.161 × V / [−S × ln(1 − A/S)]` biçimindedir ve `S` toplam yüzey alanını gösterir. Ortalama ses yutumu düşükken iki değer birbirine yakındır. Yutum arttıkça aralarındaki fark büyür. Her sönüm eğrisi, kaynak sustuğu andan ses düzeyinin −60 dB'ye ulaştığı ana kadar bağıl düzeyi gösterir.

## Oda modelinin neyi temsil ettiğini anlayın

Her iki formül de sesin odaya yayıldığını ve ses yutumunun oda yüzeylerine dağıldığını varsayar. Hesaplama, tek bir frekans bandındaki yüzey yutumunu esas alır ve havadaki ses yutumunu dışarıda bırakır. Gerçek odalarda ses farklı frekanslarda veya konumlarda farklı hızlarda sönebilir. Bu fark özellikle düşük frekanslı rezonanslara yakın yerlerde belirgindir. Akustik düzenleme seçeneklerini tahminle karşılaştırın ve son düzenlemeden sonra odayı ölçün.

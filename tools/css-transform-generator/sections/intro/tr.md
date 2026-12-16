## CSS dönüşümü nasıl oluşturulur?

Küçük değişiklikler için kaydırıcıyı veya ok tuşlarını kullanın. Dokuz noktalı ızgaradan bir dönme merkezi seçin ve bildirimleri bir CSS kuralına kopyalayın. Önizleme, özgün ve dönüştürülmüş kutuları görünür tutmak için gerektiğinde uzaklaşır. Bu yakınlaştırma CSS kodunuzdaki ölçekten ayrıdır.

Örneğin bu bildirimler bir kartı 24 piksel sağa taşır ve sol üst köşesi etrafında 15 derece döndürür.

```css
transform: translate(24px, 0px) rotate(15deg);
transform-origin: 0% 0%;
```

## Dönüşüm sırası neden önemlidir?

Oluşturucu işlevleri sabit sırayla yazar ve etkisi olmayanları çıkarır. Öğedeki bir noktayı izlemek için sağdan `scale()`, `skewY()`, `skewX()`, `rotate()` ve ardından `translate()` ile başlayın. Bu hesaplamada ötelemeyi sona koymak yatay ve dikey hareketi sayfa eksenleriyle hizalı tutar. Döndürme ve ötelemenin yerini değiştirmek son konumu değiştirebilir.

## Dönüşüm başlangıç noktası nasıl çalışır?

Bir HTML kutusu için varsayılan `transform-origin` değeri `50% 50%` olur. İlk yüzde sol kenardan, ikincisi üstten ölçülür. Öğeyi menteşeli bir panel gibi döndürmek için bir köşe seçin. Başlangıç noktasını değiştirmek yalnızca ötelemede görünür bir etki oluşturmaz.

Dönüşüm öğenin çizilme biçimini değiştirir. Çevredeki öğeler düzende onun özgün alanını kullanmaya devam eder. İki durum arasındaki değişimi yumuşatmak için [CSS kübik Bézier oluşturucuyu](/tr/tools/css-cubic-bezier-generator/) deneyin.

## Metne gölge ekleme

Yumuşak gölge, ışıma veya katmanlı efekt seçin. Bir başlık yazın ve metin ile arka plan renklerini sayfanıza göre ayarlayın. Önizleme bu renkleri kullanır, ancak **CSS kodunu kopyala** yalnızca `text-shadow` bildirimini kopyalar. Bunu başlığın CSS kuralına yapıştırın.

Örneğin `text-shadow: 0 3px 6px rgb(0 0 0 / 30%);` harflerin 3 piksel altına, 6 piksel bulanıklık yarıçapına ve %30 opaklığa sahip siyah bir gölge yerleştirir. İlk kayma gölgeyi sağa, ikincisi aşağı taşır. Negatif değerler gölgeyi sola veya yukarı taşır. Sıfır bulanıklık yarıçapı keskin bir kenar oluşturur.

## Işıma veya düz kenar için gölgeleri katmanlama

Dört adede kadar katman ekleyin ve düzenlemek için bir katman seçin. Virgülle ayrılmış listedeki ilk gölge, metnin arkasında ve diğer gölgelerin önünde görünür. Çizim sıralamasında harflere yaklaştırmak için bir katmanı öne taşıyın.

Işıma için iki kaymayı da sıfıra ayarlayın ve dar, parlak bir gölgeyi daha geniş ve yumuşak bir gölgeyle birleştirin. Katmanlı efekt için bulanıklığı sıfır yapın ve her sonraki katmanda iki kaymayı da artırın. Harflerin kullanacağınız boyutta okunaklı kaldığını kontrol edin.

## Metin gölgesi mi kutu gölgesi mi?

`text-shadow` özelliği harfleri izler; yayılma yarıçapı veya iç gölge seçeneği yoktur. Metnin arkasındaki dikdörtgen paneli gölgelendirmek için [CSS Kutu Gölgesi Oluşturucu](/tr/tools/css-box-shadow-generator/) aracını kullanın.

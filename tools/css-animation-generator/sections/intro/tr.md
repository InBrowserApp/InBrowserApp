## İki anahtar kareyle CSS animasyonu oluşturma

Bir şablon seçip başlangıç ve bitiş karelerini ayrı ayrı düzenleyin. Örneğin bir kartın yukarı kayarken yavaşça belirmesi için başlangıçta dikey kaydırmayı 40 px, opaklığı %0 olarak ayarlayın. Bitişte bu değerleri sırasıyla 0 px ve %100 yapın. Pozitif kaydırma değerleri öğeyi sağa veya aşağıya taşır. Ölçeği %100 olarak ayarladığınızda öğe özgün boyutunu korur.

Süreyi ve zamanlama işlevini ayarlayıp önizlemeyi oynatın. Hareketi incelemek için oynatmayı duraklatabilir veya animasyonu baştan oynatabilirsiniz. Bir değeri düzenlediğinizde oynatma durur ve seçili anahtar kare görünür. “Şablonu sıfırla” düğmesi, seçtiğiniz şablonun ilk değerlerini geri yükler.

## Animasyonu bir öğeye uygulama

CSS kodunu stil sayfanıza kopyalayın ve öğeye `animated` sınıfını ekleyin. Örneğin `<div class="animated">Hello</div>` kullanabilirsiniz. `@keyframes` kuralı iki durumu tanımlar. `animation` kısa yazımı bu durumları sınıfa uygular. Oluşturduğunuz birden fazla animasyonu aynı sayfada kullanmak için her sınıfa ve her anahtar kare kuralına farklı bir ad verin. Ardından kısa yazımdaki animasyon adını güncelleyin.

Animasyon uygulandığı sürece öğenin mevcut dönüşüm ve opaklık değerlerinin yerini alır. Sayfa düzeninde öğeyi konumlandırmak için zaten bir dönüşüm kullanıyorsanız öğeyi bir kapsayıcıya alın ve animasyonu kapsayıcıya uygulayın. Örnekte yazı yönünün soldan sağa olduğu varsayılır. Yazı yönü sağdan sola olduğunda CSS ile döndürme işlemi ters yönde gerçekleşebilir.

## Zamanlama, tekrar ve hareketi azaltma

Giriş animasyonu için `ease-out`, sabit hızda dönüş için `linear` kullanın. Animasyon bir kez oynatıldığında son anahtar kare korunur. Döngü modunda animasyon her tekrardan sonra anında başa döner. İleri geri modunda her tekrarda yön değiştiği için bir gidiş dönüş, seçilen sürenin iki katı kadar sürer.

Önizleme yalnızca siz başlattığınızda oynar. Kopyalanan sınıf, animasyonu yalnızca `prefers-reduced-motion: no-preference` koşulu sağlandığında otomatik olarak başlatır. Öğenin animasyon olmadan da kullanılabilmesini sağlayın ve sayfanızdaki sürekli hareketleri duraklatma seçeneği sunun.

Farklı dönüşüm başlangıç noktalarını denemek için [CSS dönüşüm oluşturucuyu](/tr/tools/css-transform-generator/), stil sayfanıza özel bir zamanlama işlevi tasarlamak için [CSS kübik Bézier oluşturucuyu](/tr/tools/css-cubic-bezier-generator/) kullanın.

## CSS’te akışkan bir boyut oluşturun

İki görünüm alanı genişliği ve her genişlikte istediğiniz boyutu girin. Örneğin, bir başlığın boyutunu `320px` genişlikte `16px`, `1280px` genişlikte ise `32px` olarak ayarlayın. Oluşturulan `clamp()` ifadesini `font-size`, `padding` veya `gap` gibi uzunluk değeri kabul eden bir özelliğe kopyalayın.

## clamp() ifadesi nasıl çalışır?

CSS bir alt sınır, tercih edilen değer ve üst sınır alır. Tercih edilen değer, sabit bir bölümü `vw` cinsinden bir bölümle birleştirerek iki uç değer arasında doğrusal geçiş sağlar. Bu aralığın dışında boyut en yakın uç değerde kalır. Görünüm alanı genişledikçe boyutun küçülmesini istiyorsanız daha küçük bir bitiş boyutu girin. CSS ifadesinde sayısal olarak daha küçük olan boyut yine ilk sırada yer alır.

## px veya rem birimini seçin

Her iki sınırı piksel cinsinden ifade etmek için `px` kullanın. Sınırların sitenizin kök öğesindeki yazı boyutuna göre hesaplanması için `rem` birimini seçin ve tasarımınızda kullandığınız kök yazı boyutunu girin. Kök yazı boyutu `16px` ise `24px`, `1.5rem` değerine eşittir. Sayfanın kök yazı boyutu değişirse rem kullanan bir ifadenin hesaplanan değerleri ve sınırlarına ulaştığı görünüm alanı genişlikleri de değişebilir.

## Sonucu farklı genişliklerde kontrol edin

Hesaplanan boyutu piksel cinsinden kontrol etmek için önizleme kaydırıcısını kullanın veya bir genişlik girin. İki uç genişliği ve aralarındaki bir genişliği karşılaştırın. Önizleme, seçtiğiniz kök yazı boyutunu kullanır. İfadeyi metinde kullanacaksanız sayfanızda farklı genişliklerde ve yakınlaştırma düzeylerinde deneyin.

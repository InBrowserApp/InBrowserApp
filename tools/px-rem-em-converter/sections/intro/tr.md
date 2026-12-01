## px, rem ve em birimleri arasında dönüşüm yapın

Diğer iki değeri dönüştürmek için üç alandan herhangi birini düzenleyin. Referans yazı boyutlarını kullandığınız stil sayfasına göre ayarlayın. Bir referans boyutunu değiştirdiğinizde son düzenlediğiniz değer sabit kalır. `1.5rem` gibi bir CSS uzunluk değeri almak için sonucun yanındaki kopyalama düğmesini kullanın.

## rem için kök öğenin yazı boyutunu kullanın

Çoğu CSS bildiriminde `rem`, genellikle `html` olan kök öğenin yazı boyutuna bağlıdır. Kök yazı boyutu `16px` ise `1rem`, `16px` değerine, `24px` ise `1.5rem` değerine eşittir. Kök alanına sayfanızın kullandığı hesaplanmış yazı boyutunu girin.

## em için doğru yazı boyutunu seçin

`font-size` değerini `em` cinsinden belirlerken devralınan yazı boyutunu referans alın. `padding` veya `margin` gibi özellikler için öğenin kendi hesaplanmış yazı boyutunu kullanın. Referans `20px` ise `1.2em`, `24px` değerine eşittir. Aynı düzende em ve rem için referans boyutları farklı olabilir.

## Dönüşüm formülünü kontrol edin

Pikselden dönüştürmek için değeri ilgili referans boyutuna bölün. Piksele dönmek için değerle referans boyutunu çarpın. Örneğin, `24px` değerindeki bir uzunluk, kök yazı boyutu `16px` olduğunda `1.5rem`, referans yazı boyutu `20px` olduğunda `1.2em` olur. Burada `px`, CSS pikseli anlamına gelir. CSS özelliği izin verdiğinde kesirli ve işaretli uzunluk değerleri kullanılabilir.

## Elektronik tablodan rüzgâr gülü nasıl oluşturulur?

Her satıra önce rüzgâr yönünü, sonra hızını yazarak birer gözlem yapıştırın. Örneğin `270;4` satırı, seçilen hız biriminde 4 hızla batıdan esen rüzgârı gösterir. Hem 0° hem 360° kuzeydir. Kayıtlarda rüzgârın gittiği yön belirtilmişse 180° ekleyin. Sonuç 360° veya daha büyükse 360° çıkarın.

Verilerinizdeki hız birimini seçin ve eşikleri aynı birimde girin. Birim etiketini değiştirmek sayıları dönüştürmez. Yüzdelerin zaman içindeki payı göstermesini istiyorsanız eşit aralıklarla yapılan gözlemleri kullanın. Her satır aynı ağırlıkta olduğundan daha sık ölçüm yapılan dönemler sonucu daha fazla etkiler.

## Yönler ve hız sınıfları nasıl okunur?

Her kol rüzgârın geldiği yönü gösterir. Kolun uzunluğu o dilimden ne sıklıkta rüzgâr estiğini belirtir. Renkli bölümler kolu hız sınıflarına ayırır. En düşük hızlar merkeze en yakındır. Yüzdeleri okumak için halkalar arasındaki aralığı kullanın.

Sekiz yön diliminde kuzey, 337,5° ile 360° arasını ve 0°'den 22,5°'ye kadar olan kısmı kapsar. Tam 22,5° kuzeydoğuya girer. On altı dilimde her dilimin genişliği 22,5° olur. Kuzeyden saat yönünde ilerlerken ilk sınır 11,25°'dir.

## Sakin gözlemler yüzdeleri nasıl etkiler?

Örnekte 1 m/s altındaki hızlar sakin sayılır. Birinci hız sınıfı 1 m/s, ikinci 3 m/s, üçüncü 6 m/s ile başlar. Bu örnek eşikleri değiştirebilirsiniz. Eşiğe eşit hız, o eşikle başlayan sınıfa girer. Sakinlik sınırı sıfırsa yalnızca sıfır hız sakin sayılır. Yönü belirtilmeyen sakin bir gözlem için `;0` yazın.

Sekiz dilimde 20 gözlemin 5'inde rüzgâr batıdan eser. Bu nedenle batı kolu %25'e ulaşır. İki sakin gözlemin payı %10'dur. Kolların toplamı kalan %90'ı gösterir. Her hız sınıfındaki gözlem sayısını ve her yönün frekansını incelemek için CSV dosyasını indirin.

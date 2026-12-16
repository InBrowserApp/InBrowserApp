## Kartın veya düğmenin köşelerini yuvarlayın

Bir hazır ayarla başlayın, ardından kaydırıcıyı hareket ettirin veya odaklayıp ok tuşlarını kullanın. Köşeleri ayrı ayrı düzenlemek için bağlantılarını kaldırın. Önizleme, kopyaladığınız `border-radius` değeriyle aynıdır. Bildirimi öğenizin CSS kuralına yapıştırın. Görünür kenarlık isteğe bağlıdır.

Sabit yarıçap için `24px` kullanın. Kapsül düğme için düğme yüksekliğinin en az yarısı kadar piksel yarıçapı kullanın. Düğme yüksekliğinden daha genişse tarayıcı büyük yarıçapları uçlarda yarım daire oluşana kadar küçültür. Buna karşılık `50%`, dikdörtgende elips, karede daire oluşturur.

## border-radius kısa gösterimi nasıl okunur?

Dört değer, metin yönünden bağımsız olarak sol üstten başlayıp saat yönünde ilerler. Oluşturucu mümkün olduğunda tekrarlanan değerleri kısaltır.

- `border-radius: 24px;` dört köşeyi eşit yuvarlar.
- `border-radius: 40px 0;` sol üst ve sağ alt köşeleri yuvarlar, diğer ikisini düz bırakır.
- `border-radius: 8px 16px 24px;` hem sağ üst hem de sol alt köşe için 16 piksel kullanır.

## Eğik çizgi ne zaman kullanılır?

Eliptik köşeler çizmek için yatay ve dikey yarıçapları ayırın. `border-radius: 30% / 15%;` ifadesinde her eğri kutu genişliğinin %30’unu ve yüksekliğinin %15’ini kaplar. Eğik çizginin her iki tarafı aynı köşe sırasını izler. Birimi değiştirmek sayıları korur ve anlamlarını değiştirir.

İki eğri bir kenarda üst üste gelecekse tarayıcı tüm yarıçapları aynı katsayıyla küçültür. Özellikle yüzdeleri kullanırken şekli öğenizin gerçek boyutlarında kontrol edin. Aynı kartı biçimlendirmek için [CSS kutu gölgesi oluşturucuyu](/tr/tools/css-box-shadow-generator/) veya [CSS degrade oluşturucuyu](/tr/tools/css-gradient-generator/) deneyin.

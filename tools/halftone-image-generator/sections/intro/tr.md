## Yarım ton efekti nasıl yapılır?

PNG, JPEG veya WebP biçiminde durağan bir görüntü açın ya da Apollo 11 fotoğrafını deneyin. Gazete baskısı için beyaz kâğıt üzerine siyah mürekkeple ve **12 px** aralıkla başlayın. Çizgi roman afişi için açık sarı üzerine laciverti deneyin. Yüksek kontrast konuyu öne çıkarır.

İndirmeden önce **Gerçek boyut** seçeneğini kullanın. Küçültülmüş önizlemede noktalar gri görünebilir veya dalgalı şeritler (hare) oluşabilir. PNG özgün piksel boyutlarını korur. Her hücrenin ortalama mürekkep kaplama oranı hesaplanırken saydam piksellerin oranı sıfır kabul edilir. Yine de aynı hücredeki tram noktası bu pikselleri kaplayabilir.

## Nokta aralığı neyi değiştirir?

1.200 px genişliğe 12 px aralıkla 100, 24 px aralıkla 50 nokta sığar. Dar aralık yüz ve harf ayrıntılarını korur. Geniş aralık tramı uzaktan görünür kılar. Son boyut belliyse önce [görüntüyü yeniden boyutlandırın](../image-resizer/).

Her hücrenin ortalama parlaklığı, mürekkebin merkezden ne kadar yayılacağını belirler. Açık tonlarda daha çok kâğıt görünür. Orta gride mürekkep hücrenin yaklaşık yarısını kaplar. Koyu gölgelerde noktalar birbirine değebilir ve kenarlarda renkler karışabilir.

## Tram mı, dithering mi?

Tram noktaları düzenli bir ızgarada farklı boyutlar alır. [Siyah beyaz dithering](../image-dithering/), tek renkli ekranlarda gri tonları oluşturmak için siyah ve beyaz pikselleri dağıtır. Noktasız, yumuşak renk geçişleri için [çift tonlu görüntü oluşturucuyu](../duotone-image-generator/) deneyin.

Çıktı, grafik tasarım için opak bir PNG dosyasıdır. Araç ayrı CMYK kalıpları üretmez veya baskı makinesinin fiziksel tram sıklığını ayarlamaz.

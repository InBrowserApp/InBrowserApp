## Yatay ve dikey FOV dönüşümü

Görüş açısı (FOV), oyun dünyasının ne kadarını görebildiğinizi belirler. Yatay açı sol ve sağ kenarlar, dikey açı üst ve alt kenarlar arasındadır. Oyundaki açı türünü seçin, derece değerini ve oyun penceresinin en boy oranını girin. Diğer ekseni kullanan bir oyunda aynı görüntü alanını elde etmek için hesaplanan açıyı kullanın.

16:9 ekranda yatay 90° yaklaşık 58,72° dikey açıya karşılık gelir. 3440 × 1440 çözünürlükte aynı yatay 90° yaklaşık 45,43° dikey açı verir. Bu çözünürlük için 21:9 tanımı yaklaşık olduğundan gerçek genişlik ve yüksekliği girin.

## Yarış simülasyonu için düz monitör ayarı

Monitör seçeneğini seçin ve görünür ekran köşegenini inç olarak girin. Her zamanki sürüş pozisyonunda gözlerinizle ekran merkezi arasındaki mesafeyi ölçün. 27 inçlik 16:9 bir monitör 60 cm mesafeden yatayda yaklaşık 52,96°, dikeyde 31,30° yer kaplar. Yaklaştıkça iki açı da büyür. Ekran ölçülerini [Ekran Boyutu ve PPI Hesaplayıcı](../screen-size-ppi-calculator/) ile kontrol edin.

Bu değerler tam karşınızda tek bir düz ekran olduğunu varsayar. Kavisli ekranlar, açılı yan monitörler ve sabit referans oranı ya da derece göstermeyen bir kaydırıcı kullanan oyunlar ayrı ayar gerektirir. FOV görünen alanı değiştirir. Fare ayarları için [eDPI Hesaplayıcı](../edpi-calculator/) aracını kullanın.

## Açılar nasıl hesaplanır?

Kare pikselli perspektif kamerada yarım açıların tanjantlarının oranı en boy oranına eşittir. Yatay açı H ve dikey açı V için `tan(H / 2) = tan(V / 2) × width / height` eşitliği geçerlidir. H için ekran genişliğinin yarısını izleme mesafesine bölün ve sonucun arktanjantını ikiyle çarpın. V için genişlik yerine yüksekliği kullanın.

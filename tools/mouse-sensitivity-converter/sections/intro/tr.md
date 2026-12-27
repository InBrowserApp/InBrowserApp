## Oyunlar arasında fare hassasiyetini eşleştirin

Şu anda oynadığınız oyunu seçip hassasiyetinizi ve fare DPI değerini girin. Mevcut fare ayarını korumak için yeni DPI alanını boş bırakın. Sonuçlar, seçtiğiniz DPI değerinde her oyun için hassasiyeti gösterir. Tarayıcınız ondalık virgül gösterse bile kopyalanan değerde ondalık nokta kullanılır.

Örneğin 800 DPI değerinde VALORANT hassasiyeti `0.33`, Counter-Strike 2 (CS2) oyununda `1.05` ve Overwatch 2 oyununda `3.5` değerine karşılık gelir. Üçünde de tam dönüş için fareyi yaklaşık 49,48 cm hareket ettirmek gerekir. 1600 DPI değerine geçmek CS2 ayarını yarıya indirerek `0.525` yapar.

## cm/360° nasıl ölçülür?

Bir antrenman alanında yakınlaştırmadan sabit bir noktaya nişan alın. Farenin konumunu işaretleyin, tam dönüşten sonra aynı noktaya bakana kadar fareyi yatay hareket ettirin ve mesafeyi santimetre cinsinden ölçün. Ölçülen mesafe seçeneğini seçip mesafeyi ve kullanmayı planladığınız DPI değerini girin. Başlangıç oyununuz listede yoksa da bu yöntem çalışır.

## Aynı eDPI neden farklı hissedilebilir?

Yaw, hassasiyet 1 iken farenin her hareket sayımı başına derece cinsinden yatay dönme açısıdır. Burada kullanılan varsayılan değerler VALORANT için `0.07`, Overwatch 2 için `0.0066`; CS2, Apex Legends ve Team Fortress 2 (TF2) için `0.022` değeridir. Bir inç 2,54 cm olduğundan formül `cm/360° = 360 × 2.54 / (DPI × sensitivity × yaw)` şeklindedir. [eDPI hesaplayıcı](../edpi-calculator/), yaw değerinin değişmediği aynı oyun içindeki ayarları karşılaştırır.

Bu tahminler doğrusal girdi ve varsayılan yatay ölçek kullanıldığını varsayar. Fare hızlandırması, özel yaw değeri ve nişangâhtan bakma sonucu değiştirebilir. Farklı bir [görüş alanı](../gaming-fov-calculator/) sahnenin görünür hareket hızını değiştirir. Oyun ayarı yuvarlıyor veya sınırlıyorsa kullanılabilen en yakın değeri seçin ve antrenmanda tam dönüşü kontrol edin.

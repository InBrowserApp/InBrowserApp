## Cıvata dairesinde delikler nasıl yerleştirilir

Bölüm dairesi çapı (PCD), deliklerin **merkezlerinden** geçen dairenin çapıdır. Bir flanşın dış çapı bundan çok daha büyük olabilir. PCD ve eşit aralıklı delik sayısını girin, ardından merkez koordinatlarını çiziminizdeki orijine göre ayarlayın.

İlk açı, pozitif X ekseninden pozitif Y yönüne doğru ölçülür. En sağdaki delik için 0°, üstteki delik için 90° kullanın. Numaralandırma yönü değiştirildiğinde ilk delik yerinde kalır. Tablo açıları her zaman pozitif X yönünden saat yönünün tersine gösterir.

## Komşu deliklerden PCD hesaplama

İki komşu deliğin merkezleri arasındaki düz mesafeyi ölçün, çevre üzerindeki yayı ölçmeyin. Eşit çaplı deliklerde merkezler çizgisi boyunca uzak kenarlar arasını ölçün ve bir delik çapını çıkarın. Bu yöntem tek sayıda delik için de geçerlidir.

N delik için açısal adım 360° / N olur. Komşu merkezler arası mesafe PCD × sin(180° / N) değeridir. PCD değerini bulmak için bu mesafeyi aynı sinüse bölün. Merkezleri arası 50 mm olan altı delikte PCD 100 mm ve açısal adım 60° olur.

## İşlemeden önce koordinatları kontrol edin

θ açısı ve R = PCD / 2 yarıçapı için merkez X değerine R × cos(θ), merkez Y değerine R × sin(θ) ekleyin. Yukarıdaki örnekte merkez (0; 0) ise 0° ve 60° konumlarındaki ilk iki delik (50; 0) ve yaklaşık (25; 43,30127) mm noktalarındadır.

Tabloyu kopyalayın veya CSV olarak kaydedin. Delik çapı girildiğinde DXF yalnızca seçili birimlerde delik dairelerini içerir. Dosyayı [DXF görüntüleyicide](../dxf-viewer/) inceleyin ve ölçeği, kenar mesafelerini ve boşlukları çiziminizle karşılaştırın. Hesaplayıcı bağlantı elemanı boyutlandırmaz veya taşıma kapasitesini kontrol etmez. Çevre ve alan için [daire hesaplayıcısını](../circle-calculator/) kullanın.

## Ne kadar emniyet stoku tutmalısınız?

Emniyet stoku, talep artışı veya teslimatın beklenenden uzun sürmesi ihtimaline karşı tek bir ürün için tutulan ek stoktur. Her yerde aynı birimleri kullanın; talebi ve tedarik süresini takvim günü gibi aynı temelde ölçün. Talep olmayan günleri de dahil edin. Stok tükendiğinde yapılan satışlar gerçek talebi olduğundan düşük gösterebilir.

## Maksimum ve ortalama yöntemi

En yüksek günlük talebin en uzun teslimat süresi boyunca devam etmesi halinde gereken miktardan, tedarik süresindeki beklenen talebi çıkarın.

`Emniyet stoku = maksimum günlük talep × maksimum tedarik süresi − ortalama günlük talep × ortalama tedarik süresi`

Örneğin bir mağaza günde ortalama 40, en fazla 60 birim satıyor. Teslimatlar ortalama 9, en fazla 12 gün sürüyor. Rezerv `60 × 12 − 40 × 9 = 360` birimdir. Beklenen 360 birim talep eklendiğinde yeniden sipariş noktası 720 olur. Maksimum değerler nadiren çakışıyorsa bu yöntem tamponu fazla tahmin edebilir. Bir hizmet düzeyini garanti etmez.

## Hizmet düzeyine göre emniyet stoku

%95 çevrim hizmet düzeyi, 100 stok yenileme çevriminin yaklaşık 95'inde stok tükenmemesini hedefler. Karşılama oranı ise hemen sağlanan birimlerin payını ölçer. Hesaplayıcı tek taraflı normal dağılım yaklaşımı kullanır.

`Emniyet stoku = z × √(L × σD² + D² × σL²)`

Burada `D` ortalama günlük talep, `L` ise gün cinsinden ortalama tedarik süresidir. `σD` için günlük talebe, `σL` için teslimat sürelerine [standart sapma hesaplayıcısını](../standard-deviation-percentile-calculator/) uygulayın. Sabit 9 günlük tedarik süresi, günlük talepte 8 standart sapma ve %95 hedef için rezerv yaklaşık `1.645 × 8 × √9` olup yukarı yuvarlandığında 40 birimdir.

Model, günlük taleplerin bağımsız ve ortalamalarının sabit olduğunu, tedarik süresinin de talepten bağımsız olduğunu varsayar. Özellikle mevsimlik veya seyrek satılan ürünlerde sonucu gerçek stok eksikleriyle karşılaştırın. Sürekli kontrolde stok pozisyonunuzu [yeniden sipariş noktasıyla](../reorder-point-calculator/) karşılaştırın. Sipariş miktarını belirlemek için [EOQ hesaplayıcısını](../eoq-calculator/) kullanın.

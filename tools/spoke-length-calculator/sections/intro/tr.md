## Jantı ve göbeği ölçme

Tüm ölçüleri milimetre cinsinden kullanın. **Etkin jant çapı (ERD)**, karşılıklı iki telin planlanan uçları arasındaki çaptır. Jant üreticisinin değerinin kullanacağınız nipel ve pulları hesaba katıp katmadığını kontrol edin. Ölçmek için uzunlukları bilinen iki teli karşılıklı jant deliklerine yerleştirin, nipelleri istenen derinliğe vidalayın, telleri birbirine doğru çekin ve dirseklerinin iç tarafları arasındaki boşluğu iki telin uzunlukları toplamına ekleyin.

**Flanş taksimat dairesi çapını (PCD)** aynı flanştaki karşılıklı tel deliklerinin merkezleri arasında ölçün. Delik çapı, açılmış tek bir deliğin genişliğidir. Her taraf için göbeğin kadro veya maşaya temas eden yüzeyleri arasındaki orta noktadan flanşın orta düzlemine kadar aks boyunca ölçün. Arka kaset genellikle sağ tarafta daha az yer bırakır.

## Üç çaprazlı 32 telli tekerlek

ERD 600 mm ve göbek delikleri 2,6 mm iken 32 tel ve her taraf için 3 çapraz girin. PCD değeri 58 mm ve merkez mesafesi 35 mm olan sol flanş **290,9 mm** verir. Sağda PCD 52 mm ve mesafe 18 mm ise sonuç **290,3 mm** olur. Her tarafa 16 tel gerekir.

Her taraf için `R = ERD / 2`, `r = PCD / 2`, `d` merkez mesafesi ve `h` göbek deliği çapıdır. Derece cinsinden açı `a = 360 × çapraz sayısı / taraf başına tel sayısı` olur. [Kosinüs teoremi](/tr/tools/triangle-calculator/) düzlemdeki mesafeyi verir. Eksenel mesafe eklenip delik yarıçapı çıkarıldığında `√(R² + r² − 2Rr cos(a) + d²) − h/2` elde edilir.

## Sipariş için boy seçme

Hesap, deliklerin eşit aralıklı olduğunu ve geleneksel dönüşümlü örmeyi varsayar. Sıfır çapraz, radyal örme demektir. Hesabın 90° sınırı içindeki bir düzende bile komşu tel başları birbirine engel olabilir. Özellikle disk frenlerde ve çekiş tekerleklerinde göbek üreticisinin kısıtlarına uyun.

Yuvarlamadan önce sonucu mevcut boylarla karşılaştırın ve nipellerdeki diş tutuşunu kontrol edin. Düz çekişli göbekler, asimetrik jantlar ve eşit olmayan tel sayıları farklı geometri gerektirir. Aktarma oranlarını karşılaştırmak için [bisiklet vites hesaplayıcısını](/tr/tools/bike-gear-calculator/) kullanın.

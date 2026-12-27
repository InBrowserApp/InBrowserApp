## Noktasal kütle listesi girin

Bir elektronik tablodaki sütunları başlık satırı olmadan yapıştırın. Her satıra pozitif bir kütleyle başlayın. Doğru için `m x`, düzlem için `m x y` veya uzay için `m x y z` kullanın. Sütun sayısı boyutu belirler. Negatif koordinatlar geçerlidir. Birim simgelerini ve binlik ayraçlarını yazmayın.

Tüm konumları aynı başlangıç noktasından ölçün. Örneğin kütleler kilogram ve konumlar santimetre cinsindeyse toplam kütle kilogram, merkez koordinatları santimetre cinsindedir. Boyutları olan bir parçayı dahil etmek için konumu olarak kendi kütle merkezini kullanın.

## Kütle merkezi formülü ve örnek

Her koordinat, kütlenin ağırlık olarak kullanıldığı bir [ağırlıklı ortalamadır](../weighted-average-calculator/). x koordinatı için formül `x = Σ(mᵢ × xᵢ) / Σmᵢ` şeklindedir. Varsa y ve z için de hesabı tekrarlayın.

(0, 0) noktasına 2 kg, (6, 0) noktasına 1 kg ve (0, 4) noktasına 3 kg yerleştirin. Toplam kütle 6 kg olur. x koordinatı `(2 × 0 + 1 × 6 + 3 × 0) / 6 = 1` olur. y koordinatı `(2 × 0 + 1 × 0 + 3 × 4) / 6 = 2` olur. Orada kütle bulunmasa da merkez **(1, 2)** noktasıdır.

## Ağırlık merkezi aynı şey midir?

Düzgün bir yer çekimi alanında ağırlık merkezi ile kütle merkezi çakışır. İki eşit kütle için merkez [orta noktadadır](../distance-and-midpoint-calculator/). Eşit olmayan kütleler için daha ağır olana yakındır.

Bir kiriş üzerindeki denge noktasını bulmak için her yükü ve kiriş boyunca işaretli konumunu girin. Kütlesi önemliyse kirişin kendisini de dahil edin. [Tork hesaplayıcı](../torque-calculator/) bir kuvvetin destek noktası etrafındaki döndürme etkisini kontrol etmenize yardımcı olabilir.

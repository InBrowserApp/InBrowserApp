## İki nokta arasında interpolasyon nasıl yapılır?

İki sayı çifti girin veya elektronik tablodan başlıksız iki sütun yapıştırın. Önce X, sonra Y yazın. İstediğiniz X değerini girin. Hesaplayıcı noktaları X’e göre sıralar ve hedefin iki yanındaki komşu noktaları kullanır.

Örneğin bir sensör 10 saniyede 24, 20 saniyede 42 gösteriyor. Ölçümlerin ortasındaki 15 saniyede tahmin 33’tür. Her aralığın eğimi farklı olabilir.

## Doğrusal interpolasyon formülü

`y = y₁ + (x − x₁) × (y₂ − y₁) / (x₂ − x₁)`

`(x − x₁) / (x₂ − x₁)` kesri aralıkta ne kadar ilerlediğinizi gösterir. Bunu Y değişimiyle çarpıp başlangıç Y değerini ekleyin. Her X benzersiz olmalıdır. X bir satırla eşleşirse hesaplayıcı doğrudan o satırın Y değerini verir.

## Ekstrapolasyon ne zaman kullanılır?

Tablonun dışında hesaplayıcı ilk veya son doğru parçasını uzatır. Sonucu tahmin olarak değerlendirin. Sensör sınırına ulaşabilir veya eğilim ölçülen aralığın dışında değişebilir.

İki nokta arasındaki değişim oranı için [eğim hesaplayıcıyı](/tr/tools/slope-calculator/) kullanın. Gürültülü ölçümlere tek bir eğilim doğrusu uydurmak için [doğrusal regresyonu](/tr/tools/linear-regression-calculator/) kullanın.

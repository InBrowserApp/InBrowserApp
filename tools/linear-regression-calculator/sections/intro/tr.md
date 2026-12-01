## Değer çiftlerine uygun bir doğru hesaplayın

Elektronik tablodaki iki sütunu **X ve Y verileri** alanına yapıştırın. Her satıra önce X, sonra Y olmak üzere bir çift değer girin. Değerleri sekmeyle, boşlukla veya noktalı virgülle ayırabilirsiniz. Sütun başlıklarını eklemeyin. X, açıklayıcı değişken, Y ise yanıt değişkenidir.

Örnekteki değer çiftleri `(1, 3)`, `(2, 5)`, `(3, 7)` ve `(4, 8)`'dir. En küçük kareler doğrusu `ŷ = 1,7x + 1,5` olur. `1,7`'lik eğim, X bir birim arttığında doğru üzerindeki Y değerinin 1,7 birim arttığını gösterir. Doğru Y eksenini `1,5`'te keser. Bu, `X = 0` için doğru üzerindeki Y değeridir.

## Regresyon sonuçlarını ve saçılım grafiğini okuyun

Olağan en küçük kareler yöntemi, düşey artıkların kareleri toplamını en aza indiren doğruyu seçer. Artık, gözlemlenen Y değerinden doğru üzerindeki Y değerinin çıkarılmasıyla bulunur. Saçılım grafiği, gözlemleri ve gözlemlenen X aralığı boyunca regresyon doğrusunu gösterir. Böylece noktaların doğruya ne kadar yakın olduğunu görebilirsiniz.

Belirleme katsayısı R², Y'deki gözlemlenen değişimin sabit terimli regresyon doğrusuyla açıklanan oranıdır. Örnekte R² yaklaşık `0,98`'dir. Tüm Y değerleri aynıysa doğru yataydır ve R² tanımsızdır. Tüm X değerleri aynıysa bu biçimde tek bir regresyon doğrusu belirlenemez.

## Bir Y değeri tahmin edin

Doğru üzerinde bir Y değeri hesaplamak için **X değeri** girin. Örnekte `X = 4` için tahmini Y değeri `8,3`'tür. Orada gözlemlenen değer `8` olduğu için artık `−0,3`'tür. Gözlemlenen X aralığının dışında tahmin yapmaya ekstrapolasyon denir. Bu tahminler daha az güvenilir olabilir.

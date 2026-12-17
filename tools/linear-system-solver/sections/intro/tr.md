## Doğrusal denklem sistemi nasıl girilir?

x ve y bilinmeyenlerini içeren iki denklem için 2 × 2, x, y ve z bilinmeyenlerini içeren üç denklem için 3 × 3 seçin. Bilinmeyenleri içeren terimleri sol tarafa, sabit terimleri sağ tarafa alın. Katsayıları her satırda aynı sırayla girin. Örneğin `x − 2y = 5` için sırasıyla `1`, `-2` ve `5` yazın. Denklemde yer almayan bir bilinmeyenin katsayısını 0 olarak girin. Yuvarlamayı önlemek için `1/3` gibi kesirler kullanın.

Bir gişede yedi bilet satıldığını ve toplam 18 lira gelir elde edildiğini düşünün. Çocuk bileti 2 lira, yetişkin bileti 3 lira olsun. Çocuk bileti sayısını x, yetişkin bileti sayısını y ile gösterirsek denklemlerimiz `x + y = 7` ve `2x + 3y = 18` olur. Çözüme göre üç çocuk bileti ve dört yetişkin bileti satılmıştır. Bu değerleri denklemlerde yerine koyarak hem bilet sayısını (`3 + 4 = 7`) hem de geliri (`2 × 3 + 3 × 4 = 18`) doğrulayabilirsiniz.

## Gauss-Jordan eleme yönteminin adımları

Genişletilmiş matriste her satır bir denkleme karşılık gelir. Son sütunda denklemlerin sağ tarafındaki değerler bulunur. Gauss-Jordan yönteminde iki satırın yerini değiştirebilir, bir satırı sıfırdan farklı bir sayıya bölebilir veya bir satırın katını başka bir satıra ekleyebilirsiniz. Bu işlemler sistemin çözüm kümesini değiştirmez.

Bilet örneğinde `R2 ← R2 − 2 × R1` işlemi, ikinci satırdan birinci satırın iki katını çıkarmak anlamına gelir. Böylece `y = 4` bulunur. Bu değeri 7’den çıkarınca `x = 3` elde edilir.

## Sistemin kaç çözümü vardır?

- **Tek çözüm**. Her bilinmeyenin belirli bir değeri vardır.
- **Çözüm yok**. Bir satırda `0 = 3` gibi bir çelişki ortaya çıkar.
- **Sonsuz sayıda çözüm**. En az bir serbest değişken vardır ve hiçbir satırda çelişki yoktur. Örneğin `x + y = 7` ve `2x + 2y = 14` denklemlerinden oluşan sistemde y için herhangi bir t gerçek sayısını seçebilirsiniz. Bu durumda `x = 7 − t` olur.

## Elektronik tablodan nasıl keman grafiği oluşturulur?

Her grubu ayrı bir sütuna yerleştirin. Örneğin üç farklı rotadaki teslimat sürelerini dakika cinsinden karşılaştırabilirsiniz. Aynı satırdaki gözlemlerin birbiriyle eşleşmesi gerekmez. Daha küçük örneklemlerde kalan hücreleri boş bırakın ve ayırıcıları koruyun. Boş hücreler atlanır, sıfır ise bir gözlem olarak sayılır.

Sütunları yapıştırın. Başlık satırını da kopyaladıysanız grup adları seçeneğini işaretleyin. Sayfanın diline uygun ondalık ayırıcıyı kullanın. CSV alanları virgülle ayrılmışsa elle “Virgül” seçeneğini seçin. Ondalık virgül içeren sayılarda sütunları sekmeyle veya noktalı virgülle ayırın.

## Grafiğin şekli nasıl yorumlanır?

Yumuşatılmış yoğunluk eğrisi kemanın iki yanında simetrik olarak gösterilir. Geniş bölümler, değerlerin o bölgede daha yoğun olduğunu gösterir. Tüm gruplarda aynı düşey ölçek kullanılır. Her eğri aynı en büyük genişliğe ulaşacak şekilde ayrı ayrı ölçeklenir. Örneklem büyüklüklerini karşılaştırmak için grupların altındaki sayılara bakın.

Beyaz nokta medyanı gösterir. Koyu çubuk birinci çeyrekten üçüncü çeyreğe uzanır. [Kutu grafiği oluşturucuda](../box-plot-maker/) olduğu gibi çeyrekler, sıralı gözlemler arasında doğrusal enterpolasyonla hesaplanır. 1, 2, 3 ve 4 değerleri için medyan 2,5, birinci çeyrek 1,75 ve üçüncü çeyrek 3,25 olur.

## Yumuşatma düzeyini nasıl seçmeliyim?

Her gözlem için Gauss çekirdeği kullanılır. Varsayılan ayarda her grubun bant genişliği Scott kuralıyla hesaplanır. Grubun örneklem standart sapması, o gruptaki gözlem sayısının beşinci dereceden köküne bölünür. Eğri, gözlenen en küçük ve en büyük değerler arasında çizilir.

Ayrıntıları görmek için bant genişliğini yarıya indirin veya küçük çıkıntıları yumuşatmak için iki katına çıkarın. Küçük bir ayar değişikliğiyle kaybolan bir tepe, yumuşatmadan kaynaklanmış olabilir. Küçük örneklemleri kontrol etmek için gözlemleri tek tek gösterin. Gruptaki tüm değerler aynıysa yalnızca bir işaret görünür.

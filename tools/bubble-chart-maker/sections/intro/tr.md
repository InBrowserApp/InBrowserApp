## Elektronik tablodan kabarcık grafiği nasıl oluşturulur?

Her gözlemi ayrı bir satıra yapıştırın. İlk iki sütun yatay ve düşey konumu, üçüncü sütun dairenin alanını belirler. İsteğe bağlı dördüncü sütunda her gözleme bir ad verebilirsiniz. Birimleri eksenlerde ve boyut göstergesinde görmek için birimlerin yazılı olduğu başlık satırını ekleyin. İlk satırda veri varsa sütun adları seçeneğini kapatın.

Ondalık ayırıcı olarak virgül kullanıyorsanız sütunları sekme veya noktalı virgülle ayırın. X ve Y negatif olabilir. Alanı sıfır olan kabarcık görünmeyeceğinden boyut değerleri pozitif olmalıdır. İki ölçüm ve bir kategori için [dağılım grafiği oluşturucuyu](../scatter-plot-maker/) deneyin.

## Kabarcıklar nasıl ölçeklendirilir?

Örnekte A ürünü için 100, B ürünü için 400 sipariş vardır. B kabarcığının alanı A'nın alanının dört katı, yarıçapı ise A'nın yarıçapının iki katıdır. Yarıçapı dört katına çıkarsaydık alan on altı katına çıkardı.

En büyük değer, en büyük yarıçapa karşılık gelir. Diğer her değer için o değeri en büyük değere bölün, sonucun karekökünü alın ve en büyük yarıçapla çarpın. En büyük yarıçapı değiştirmek alan oranlarını korur. Boyut göstergesi de aynı ölçeği kullanır.

## Üst üste gelen kabarcıkları nasıl okurum?

Konumları karşılaştırırken dairelerin merkezlerine bakın. Küçük kabarcıkların görünür kalması için büyük kabarcıklar önce çizilir. Çok küçük değerleri görmek zor olabilir. Aynı koordinatlardaki kabarcıklar birbirini örtebilir. Değerlerini görmek ve kabarcığı öne çıkarmak için ilgili satırı vurgulayın. Kesin sayılar için tabloya bakın.

Sunumlar için PNG, düzenleme için SVG indirin. Seçtiğiniz vurgu her iki biçimde de görünür. Grafiği vurgusuz indirmek için önce “Tüm kabarcıklar” seçeneğini belirleyin.

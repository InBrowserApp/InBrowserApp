## Elektronik tablodan Sankey diyagramı nasıl oluşturulur?

Başlık satırını atlayarak üç sütunu kopyalayın. İlk sütuna kaynağı, ikinciye hedefi, sonuncuya miktarı yazın. Verileri doğrudan Excel veya Google E-Tablolar’dan yapıştırabilirsiniz. Tüm satırlarda aynı birimi kullanın. Örneğin bütçe için aylık dolar, enerji için yıllık kilovatsaat kullanabilirsiniz.

Maaş düğümünden Bütçe düğümüne 3.200 aktarmak için `Maaş [3200] Bütçe` de yazabilirsiniz. Akışları aynı düğümde birleştirmek için her seferinde adı büyük ve küçük harfler dahil aynı şekilde yazın. Aynı kaynaktan aynı hedefe giden akışların miktarları toplanır.

## Akış şeridinin genişliği neyi gösterir?

Şerit genişledikçe akış miktarı artar. Örnekte Maaş ve Ek iş düğümlerinden toplam **4.000** gelir. Konut için 1.600, Birikim için 800 ayrıldığından Konut şeridi Birikim şeridinin iki katı genişliğindedir. Kalan 1.600 ise Geçim ve Seyahat arasında paylaşılır.

Tabloda giriş miktarından çıkış miktarı çıkarılır. Bir ara düğümde fark pozitifse gelen miktarın bir kısmına henüz hedef atanmamıştır. Örneğin Seyahat satırını kaldırırsanız bütçede **500** kalır. Eksik bir satır olup olmadığını kontrol edin veya kalan miktar için bir hedef ekleyin. Başlangıç düğümünde yalnızca çıkış, son düğümde yalnızca giriş olması normaldir.

## Neden döngü uyarısı alıyorum?

Bu diyagramda akışlar soldan sağa ilerler. Bir yol önceki bir düğüme dönerse döngü oluşur. Aynı hesap farklı dönemlerde yer alıyorsa her aşamaya Ocak bakiyesi ve Şubat bakiyesi gibi ayrı bir ad verin.

Dışa aktarmadan önce miktarları kontrol edin. Slaytlar için PNG, farklı boyutlarda yazdırılacak raporlar için SVG indirin. Ön izlemeyi ne kadar yakınlaştırırsanız yakınlaştırın, her iki dosya da diyagramın tamamını içerir.

## Friedman testi ne zaman kullanılır?

Aynı kişiler üç veya daha fazla tasarımı değerlendirdiğinde ya da aynı nesneler birden fazla koşulda ölçüldüğünde Friedman testini kullanın. Sonuç sıralı bir değerlendirme veya sayısal bir ölçüm olabilir. Satırlar birbirinden bağımsız olmalıdır. Sıfır hipotezi altında koşul etiketleri her satır içinde yer değiştirebilir.

Bir hesap tablosundan dikdörtgen bir aralık yapıştırın. Her denek için koşulların sırasını aynı tutun. Başlıkları ve kimlik sütunlarını çıkarın, yerel ondalık ayırıcınızı kullanın ve eksik ölçümleri kaynaktan kontrol edin. Sıfır bir ölçüm olarak sayılır. Hesaplayıcı yerel olarak çalışır ve tam satırlar gerektirir.

## Eşit puanlı örnek

12 kişinin değerlendirdiği üç tasarımı karşılaştırmak için örneği yükleyin. İlk kişi 2, 4 ve 4 puan verdi. En düşük puan 1. sırayı alır. Eşit puanlar 2. ve 3. sıraları paylaşır; böylece her biri 2,5 alır. Her satır ayrı sıralandığında sıra ortalamaları 1,125, 2,083 ve 2,792 olur.

Bağ düzeltmeli istatistik, 2 serbestlik derecesiyle Q ≈ 17,522'dir. Yaklaşık p değeri 0,000157 ve Kendall W yaklaşık 0,730'dur. Üçüncü tasarım daha yüksek puan alma eğilimindedir. Genel test tek başına hangi çiftlerin farklı olduğunu göstermez.

## Sonuçları okuma

- Q, sıra toplamlarının eşit toplamdan ne kadar uzaklaştığını ölçer. Yaklaşık p değeri, serbestlik derecesi koşul sayısından bir eksik olan ki-kare dağılımının üst kuyruğundan elde edilir.
- Kendall W, Q'yu satır sayısı ile serbestlik derecesinin çarpımına böler. Sıra toplamları eşitken 0, sıralamada tam uyum varken 1 olur. Her satırdaki tüm değerler eşitse sınanacak bir sıralama yoktur.
- Az satır, az koşul veya çok sayıda eşit değer varsa yaklaşımı, satırların içindeki etiketleri karıştıran bir permütasyon testiyle kontrol edin. Uyarı [SciPy örneklem büyüklüğü rehberini](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.friedmanchisquare.html) izler.

İki eşleştirilmiş koşul için [Wilcoxon işaretli sıralar testini](../wilcoxon-signed-rank-test-calculator/) değerlendirin. Birden fazla takip karşılaştırmasında Holm gibi bir yöntemle çoklu test düzeltmesi yapın. Bağımsız gruplar için [Kruskal–Wallis testini](../kruskal-wallis-test-calculator/) kullanın.

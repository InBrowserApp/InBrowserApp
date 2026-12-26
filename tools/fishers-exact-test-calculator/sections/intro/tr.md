## Fisher kesin testi ne zaman kullanılır?

Her gözlemin iki sonuçtan birine sahip olduğu iki bağımsız grubu karşılaştırmak için bu testi kullanın. [Ki-kare yaklaşımının](../chi-square-test-calculator/) güvenilir olmayabileceği küçük sayılarda, sıfır içeren hücreler dahil çalışır. Her gözlemi bir kez sayın. Aynı kişilerin bir değişiklikten önce ve sonra verdiği eşleştirilmiş yanıtlar için McNemar testi gibi eşleştirilmiş bir yöntem gerekir.

## 2×2 çapraz tablo nasıl girilir?

A grubundaki 10 müşteriden 1’inin, B grubundaki 14 müşteriden ise 11’inin aboneliğini yenilediğini varsayın. Yenileyenleri **Evet**, yenilemeyenleri **Hayır** altına girin. İki satırı herhangi bir hücreye yapıştırın veya örneği yükleyin.

```text
1   9
11  3
```

Örneklem odds oranı `(1 × 3) / (9 × 11)`, yani yaklaşık **0,0303** değerindedir. Bu oran, yenileyenlerin yüzdesini değil odds değerlerini karşılaştırır. Sıfır pay 0, sıfır payda ∞ verir. Düzeltme eklenmez. Odds oranının koşullu tahminini veren yazılımlar farklı bir sayı verebilir.

## p değerleri nasıl yorumlanır?

Satır ve sütun toplamları sabitken bağımsızlık varsayımı altında A’daki yenileme sayısı hipergeometrik dağılım izler. Çift yönlü p değeri, gözlenen tablo kadar veya daha az olası tüm tabloların olasılıklarının toplamıdır. Burada **p ≈ 0,00275946** olur. Bu, bir ilişkiye işaret eder ancak farkın nedenini göstermez.

Tek yönlü testi yalnızca yönü verileri görmeden önce seçtiyseniz kullanın. A’da daha düşük odds için A’da en fazla bir yenileme içeren, daha yüksek odds için en az bir yenileme içeren tabloları sayın. Her iki kuyruk da gözlenen tabloyu içerir. Dönüşüm artışını ölçmeyi amaçlayan büyük deneyler için [A/B testi hesaplayıcıyı](../ab-test-significance-calculator/) deneyin.

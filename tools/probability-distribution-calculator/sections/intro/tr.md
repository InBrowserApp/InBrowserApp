## Olasılık dağılımını seçin

Çan eğrisiyle modellenen sürekli değişkenler için **normal dağılımı** kullanın. Ortalama `μ` eğrinin merkezini, standart sapma `σ` ise yayılımını belirler. Standart normal dağılımda `μ = 0` ve `σ = 1` olur.

Aynı `p` başarı olasılığına sahip `n` bağımsız denemedeki başarı sayısını bulmak için **binom dağılımını** kullanın. Olaylar sabit bir ortalama hızla ve birbirinden bağımsız olarak gerçekleşiyorsa, belirli bir zaman aralığında ya da alanda olay sayısını bulmak için **Poisson dağılımını** kullanın. `λ`, bu aralıkta beklenen olay sayısıdır.

## Olayı ve sınırlarını girin

`P(X ≤ x)` için **En çok**, `P(X ≥ x)` için **En az** veya `P(a ≤ X ≤ b)` için **Arasında** seçeneğini kullanın. Binom ve Poisson dağılımlarında sınırları tam sayı olarak girin. Her iki sınır da dahildir. Örneğin 2 ile 4 arası, 2, 3 ve 4'ü kapsar. Tek bir olay sayısının olasılığı için **Tam olarak** seçeneğini kullanın.

Normal dağılımın sınırları ondalık sayı olabilir. Normal dağılım sürekli olduğu için tek bir noktanın olasılığı sıfırdır. Bir sınırı dahil etmek olasılığı değiştirmez. Sonuç hem 0 ile 1 arasında bir olasılık hem de yüzde olarak gösterilir.

## Çözümlü örnekler

- **Normal.** `μ = 0` ve `σ = 1` iken `−1` ile `1` arasında kalma olasılığı yaklaşık `0,68268949`, yani `%68,268949` olur.
- **Binom.** `n = 10` ve `p = 0,5` iken tam olarak `5` başarı elde etme olasılığı `0,24609375`, yani `%24,609375` olur.
- **Poisson.** `λ = 3` iken en çok `2` olay gerçekleşme olasılığı yaklaşık `0,42319008`, yani `%42,319008` olur.

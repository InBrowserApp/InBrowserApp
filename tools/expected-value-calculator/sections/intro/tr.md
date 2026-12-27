## Bir olasılık dağılımının beklenen değeri nasıl hesaplanır?

Her satıra olası bir sonuç ve bu sonucun olasılığını girin. Elektronik tablodan başlıkları ve binlik ayırıcıları kaldırarak iki sütun yapıştırabilirsiniz. Zararı belirtmek için eksi işareti kullanın. `1/4` olasılığını `0,25` veya `%25` olarak da yazabilirsiniz. Yüzde girerken yüzde işaretini ekleyin.

Beklenen değer **E(X) = Σ x · P(x)**, çok sayıda denemenin uzun vadeli ortalamasıdır. Her sonucu olasılığıyla çarpın ve bu çarpımları toplayın. Her denemede tek bir sonuç ortaya çıktığı için ortalamanın tek bir denemede elde edilebilecek bir değer olması gerekmez.

## Bir olasılığın eksik olduğu örnek

Küçük bir tezgâhın sakin bir günde 20 zarar ettiğini, normal bir günde 10 ve yoğun bir günde 60 kâr ettiğini düşünün. Yoğun bir günün olasılığı için `?` kullanarak şu üç satırı girin.

```text
-20 25%
10 1/2
60 ?
```

Bilinen olasılıkların toplamı 0,75’tir. Eksik olasılık **0,25** olduğundan sonuçların ortalamaya katkıları sırasıyla −5, 5 ve 15’tir. Tezgâh hiçbir gün tam olarak 15 kâr etmese de beklenen günlük kâr **15** olur.

## Varyans ve standart sapma neyi gösterir?

Varyans, sonuçların E(X) değerinden farklarının karelerinin olasılıklarla ağırlıklandırılmış ortalamasıdır. Bu örnekte **Var(X) = 825** olur. Varyansın karekökü olan standart sapma, kârla aynı birimde yaklaşık **28,72**’dir. Beklenen değerleri aynı olan iki seçeneğin sonuçları çok farklı yayılımlar gösterebilir.

Hesaplayıcı, sonuçları ekranda yuvarlamadan önce toplamı kesirlerle tam olarak kontrol eder. Eş olasılıklı üç sonuç için üç kez `1/3` girin. Üç kez `0,333` girerseniz toplam yalnızca 0,999 olur. Elinizde göreli ağırlıklar veya gözlem sayıları varsa [ağırlıklı ortalama hesaplayıcıyı](../weighted-average-calculator/) kullanın. Normal, binom veya Poisson dağılımında olasılık bulmak için [olasılık dağılımı hesaplayıcıyı](../probability-distribution-calculator/) kullanın.

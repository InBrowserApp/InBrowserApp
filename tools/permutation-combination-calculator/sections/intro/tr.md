## Sıra ne zaman önemlidir?

Farklı öğelerin sayısı **n** ve kaçını seçeceğiniz **r** değerini girin. İki sonuç da yazdıkça güncellenir. Hangisini kullanacağınıza karar vermek için seçilen iki öğenin yer değiştirmesinin sonucu değiştirip değiştirmediğini sorun.

- **Kombinasyonlar (nCr).** Bir takım için 10 kişiden 3’ünü seçin. Aynı üç kişi her sırada tek bir takım oluşturur. **120** olası takım vardır.
- **Permütasyonlar (nPr).** Aynı 10 kişiden 3’üne altın, gümüş ve bronz madalya verin. Altın ve gümüşün yer değiştirmesi sonucu değiştirir. **720** olası podyum vardır.

Tekrar olmadan birincilik için 10, ikincilik için 9 ve üçüncülük için 8 seçenek vardır. Bu `10 × 9 × 8 = 720` verir. Her takım `3! = 6` sırada görünür; bu nedenle 6’ya bölmek 120 verir. Genel olarak `nPr = n! / (n − r)!` ve `nCr = nPr / r!` olur. Ünlem işareti faktöriyeli belirtir ve `0! = 1` olur.

## Bir öğe birden fazla kez seçilebilirse ne olur?

Öğeleri yeniden kullanmak için **Tekrara izin ver** seçeneğini açın. 0 ile 9 arasındaki rakamlarla oluşturulan üç basamaklı bir kodun, 000 dahil `10³ = 1000` olasılığı vardır. Sıralı seçimler için formül `n^r` olur. On dondurma çeşidinden üç top gibi sırasız seçimler için `C(n + r − 1, r)` kullanın. Bu `C(12, 3) = 220` çeşit kombinasyonu verir.

Sıfır öğe seçmek tek bir olasılık verir: boş seçim. Tüm sonuçlar tam tamsayılardır. Her basamağı korumak için sayılardan birini kopyalayın. Bağımsız denemelerde belirli sayıda başarı olasılığını hesaplamak için [olasılık dağılımı hesaplayıcısındaki](/tr/tools/probability-distribution-calculator/) binom seçeneğini kullanın.

## A/B testi için kaç ziyaretçi gerekir?

A için yakın tarihli bir dönüşüm oranı kullanın. B için tespit etmeye değer en küçük değişimi temsil eden oranı girin. Ziyaretçilerin %10’u kaydoluyorsa ve %20’lik göreli artış uygulamaya geçmeyi haklı çıkarıyorsa 10 ve 12 girin. Tespit edilebilir minimum etki (MDE) **2 yüzde puandır**. Daha düşük bir hedef de kullanılabilir.

%5 anlamlılık ve %80 güçle bu örnek, **varyant başına yaklaşık 3.841 ziyaretçi**, toplamda ise 7.682 ziyaretçi gerektirir. Her iki varyantta günde 1.000 yeni uygun ziyaretçi varsa ziyaretçi toplamak için en az 8 gün ayırın. Her ziyaretçiyi bir kez sayın. Yalnızca örneklem büyüklüğü gerekiyorsa günlük trafiği boş bırakın.

## Güç ve anlamlılık ne anlama gelir?

%80 güçte, gerçek oranlar girilen iki değerle eşleşiyorsa karşılaştırılabilir 100 testin yaklaşık 80’i farkı tespit eder. %5 anlamlılık düzeyi, oranlar eşitken 100 testte yaklaşık 5 yanlış pozitif sonuç demektir. Gücü artırmak, anlamlılık düzeyini düşürmek veya daha küçük bir değişimi tespit etmek daha fazla trafik gerektirir.

Tahmin, her bağımsız ziyaretçi için tek bir ikili sonuç, eşit oranlarda rastgele atama ve sabit örneklem büyüklüğü varsayar. Ziyaretçilere teste katıldıktan sonra dönüşüm gerçekleştirmeleri için zaman tanıyın ve haftalık trafik örüntülerini dikkate alın. Sonuçları tekrar tekrar kontrol edip ilk küçük p değerinde durmak yanlış pozitif oranını artırır. Planlanan gözlemleri topladıktan sonra [A/B testi anlamlılık hesaplayıcısını](../ab-test-significance-calculator/) kullanın.

## İki oran için örneklem büyüklüğü formülü

İki oranı `a` ve `b` ile gösterin ve `m = (a + b) / 2` olsun. Her varyant için aşağıdaki ifadeyi yukarıya, tam ziyaretçi sayısına yuvarlayın.

`n = ((z₁ √(2m(1−m)) + z₂ √(a(1−a) + b(1−b))) / (b−a))²`

Standart normal dağılımın kantilleri z₁ için `1 − α/2` düzeyinde, z₂ için istenen güç düzeyinde alınır. Bu çift yönlü normal yaklaşım süreklilik düzeltmesi kullanmaz. Herhangi bir grupta beklenen dönüşüm veya dönüşmeme sayısı 10’dan azsa tahmin gösterilmez. Bir ankette tek bir oranın kesinliği için [anket örneklem büyüklüğü hesaplayıcısını](../survey-sample-size-calculator/) kullanın.

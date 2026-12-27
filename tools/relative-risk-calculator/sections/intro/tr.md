## 2×2 tablodan göreli risk nasıl hesaplanır?

Aynı dönemde gözlemlenen iki bağımsız grubu karşılaştırın. İlk sütuna olay sayısını, ikinci sütuna olay görülmeyenlerin sayısını girin. Her gözlemi bir kez sayın. B grubu referanstır. Bir hesap tablosundan iki satırlık aralığı etiketler ve toplamlar olmadan yapıştırabilirsiniz. Hesaplamalar tarayıcınızda kalır.

Örneğin A deposundan verilen 100 siparişin 20’sinin, B deposundan verilen 100 siparişin ise 10’unun geç ulaştığını varsayın. Örneği yükleyin veya bu sayıları yapıştırın.

```text
20 80
10 90
```

Geç teslimat riski A’da %20, B’de %10’dur. Göreli risk 2’dir; yani A’da geç teslimat olasılığı iki kattır. Mutlak fark 10 yüzde puandır. Satırlar değiştirilirse risk oranı 0.5 ve fark −10 yüzde puan olur.

## Risk oranı ve odds oranı

Risk, olay sayısının grup toplamına bölünmesidir. Odds, olay sayısının olay görülmeyenlerin sayısına bölünmesidir. Örnekte odds oranı `(20/80)/(10/90) = 2.25` olur. Odds %125, risk ise %100 daha yüksektir. Sonuç sık görüldüğünde iki oran önemli ölçüde farklı olabilir.

Gözlemler vaka-kontrol araştırmasındaki gibi sonuca göre seçilmişse, satır oranları genellikle toplum risklerini tahmin edemez. Bu tasarımda odds oranını kullanın. Aynı kişilerdeki eşleştirilmiş gözlemler için [McNemar testini](../mcnemar-test-calculator/) değerlendirin.

## %95 güven aralıklarını yorumlama

Hesaplayıcı göreli risk için Katz log yöntemini, örneklem odds oranı için Woolf log yöntemini kullanır. Her aralık log ölçeğinde hesaplanıp geri dönüştürülür. Örnekte yaklaşık aralıklar RR için 0.987 ile 4.05, OR için 0.994 ile 5.09 arasındadır. İkisi de 1’i içerir; dolayısıyla nokta tahminlerine rağmen veriler fark olmamasıyla uyumludur.

Bir hücrenin sıfır olması iki aralığın da gösterilmesini engeller. Hesaplayıcı 0.5 eklemeden özgün sayıları korur. Küçük bağımsız örneklemler için [Fisher’ın kesin testi](../fishers-exact-test-calculator/) ilişkiye yönelik kesin bir test sağlar. Tek bir olay oranını tahmin etmek için [güven aralığı hesaplayıcısını](../confidence-interval-calculator/) kullanın.

## İki dönüşüm oranı nasıl karşılaştırılır?

Her grup için bir veri satırı kullanın. Bir kayıt testinde her sürüme atanan benzersiz ziyaretçi sayısını ve kaçının kaydolduğunu girin. Her iki grupta aynı gözlem süresini ve dönüşüm tanımını kullanın. İki kez kaydolan ziyaretçi bir kez sayılır.

Örnekte A’da 1000 ziyaretçiden 100’ü, B’de 1000 ziyaretçiden 120’si dönüşüm sağlar. Oranlar %10 ve %12’dir.

- **Mutlak fark** B eksi A’dır. Artış 2 yüzde puandır.
- **Göreli değişim** farkın A’ya bölünmesidir. Artış %20’dir. A sıfır olduğunda bu oran tanımsızdır, ancak puan farkı yine kullanılabilir.

## Fark istatistiksel olarak anlamlı mı?

Çift yönlü z testi, oranların iki yönden herhangi birinde farklı olup olmadığını sınar. Dönüşüm olasılıklarının eşit olduğu varsayımı altında iki gruptaki dönüşüm sağlayan ziyaretçileri toplayıp toplam ziyaretçi sayısına bölerek r değerini bulun. Grup büyüklükleri nA ve nB için standart hata `√(r × (1 − r) × (1/nA + 1/nB))` olur. z için oranlar arasındaki farkı bu hataya bölün.

p değeri, bu varsayım altında her iki yönde en az gözlenen kadar uç bir test istatistiği elde etme olasılığıdır. Örnekte yaklaşık 0,153 olup 0,05 eşiğinin üzerindedir. Veriler bir fark ortaya koymaz. Bu, sürümlerin eşit performans gösterdiğini kanıtlamaz. İstatistiksel olarak anlamlı bir değişim de kullanıma almayı haklı çıkarmayacak kadar küçük olabilir.

## Bu test ne zaman kullanılır?

Bağımsız, rastgele atanmış gruplar ve önceden planlanmış tek bir karşılaştırma kullanın. Tekrar tekrar kontrol edip p 0,05’in altına iner inmez durmak yanlış pozitifleri artırır. Birden fazla varyant veya metrik de düzeltme gerektirir.

Gruplardan birinde eşit oranlar varsayımı altında gözlenen veya beklenen dönüşüm ya da dönüşüm olmayan ziyaretçi sayısı 10’dan azsa bu hesaplayıcı z testi yapmaz. Beklenen sayıları bulmak için her grubun büyüklüğünü sırasıyla birleşik oran r ve 1−r ile çarpın. Düşük sayımlar için Fisher kesin testini değerlendirin. Normal dağılım kuyruk olasılıkları için [olasılık dağılımı hesaplayıcısını](/tr/tools/probability-distribution-calculator/) inceleyin.

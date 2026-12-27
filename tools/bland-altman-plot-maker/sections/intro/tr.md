## Bland–Altman grafiği nasıl okunur?

Aynı büyüklüğü iki yöntemle aynı birimde ölçün. Birbirinden bağımsız ölçüm çiftlerini her satıra bir çift gelecek şekilde yapıştırın. Önce A yönteminin sonucunu yazın. Yatay eksen her çiftin ortalamasını, düşey eksen ise işaretli farkı gösterir. `A − B` pozitifse A yöntemi daha yüksek bir değer vermiştir.

Örnekte ilk çift 21 ve 20'dir. Bu noktanın ortalaması 20,5 ve farkı 1'dir. `B − A` seçildiğinde fark −1 olur, ortalama değişmez. CSV dosyasında girişteki satır numaraları korunur. Böylece her noktanın hangi ölçümlere karşılık geldiğini bulabilirsiniz.

## %95 uyum sınırları nasıl hesaplanır?

Yanlılık, farkların ortalamasıdır. Farkların örneklem standart sapmasını hesaplarken varyansın paydasında `n − 1` kullanın. Alt sınırı bulmak için bu standart sapmanın 1,96 katını yanlılıktan çıkarın. Üst sınırı bulmak için aynı miktarı yanlılığa ekleyin.

Örnekteki 10 çift için yanlılık 1, standart sapma 2'dir. Uyum sınırları −2,92 ile 4,92 arasındadır. Son çiftte fark 6 olduğundan üst sınırı aşar. Bir çifti analizden çıkarmaya karar vermeden önce asıl kayıtları ve ölçümlerin nasıl yapıldığını kontrol edin.

## İki yöntem birbirinin yerine kullanılabilir mi?

Aralarında yüksek korelasyon olan ölçümler bile sabit bir miktar farklılık gösterebilir. Grafiğe bakmadan önce kullanım amacınız için ne kadar farkın kabul edilebilir olduğunu belirleyin. Bu toleransı her iki sınırla karşılaştırın. Küçük bir yanlılık, bazı ölçüm çiftlerindeki büyük farkları gizleyebilir.

Farklar yaklaşık normal dağılıyorsa ve farkların ortalaması ile yayılımı ölçüm aralığı boyunca sabit kalıyorsa uyum sınırları, tek tek farkların yaklaşık %95'inin hangi aralığa düşeceğini tahmin eder. Yanlılığın güven aralığı farklı bir kavramdır. Küçük örneklemlerde tahminler belirsiz olabilir. Noktalar eğimli bir örüntü oluşturuyor veya yelpaze gibi açılıyorsa verileri daha yakından inceleyin. Aynı nesnede tekrarlanan ölçümler için ölçümler arasındaki bağımlılığı hesaba katan bir analiz gerekir.

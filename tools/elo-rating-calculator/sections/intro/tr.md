## Kaç Elo puanı kazanabilir veya kaybedebilirsiniz?

Oyun öncesindeki Elo puanlarını girin ve her oyuncu için bir K katsayısı seçin. A’nın galibiyeti, beraberlik veya B’nin galibiyeti için ilgili satıra bakın. Her hücrede yeni Elo puanı ve puan değişimi gösterilir. Aynı eşleşmeyi rakibin açısından görmek için oyuncuların yerlerini değiştirin.

Örneğin A’nın 1.600, B’nin 1.400 puanı varsa A’nın beklenen puanı yaklaşık **%75,97** olur. İki oyuncunun da K katsayısı 20 ise A kazandığında **4,81** puan alır, berabere kaldığında **5,19** puan, yenildiğinde ise **15,19** puan kaybeder. K katsayıları aynıysa B’nin puan değişimi aynı büyüklükte ve ters işaretlidir.

## Beklenen puan ve Elo formülü

Elo puanları A ve B olduğunda A’nın beklenen puanı `E = 1 / (1 + 10^((B − A) / 400))` formülüyle hesaplanır. Diğer oyuncunun beklenen puanı `1 − E` olur. Elo puanları eşit olan iki oyuncunun da beklenen puanı yarımdır. Beraberlik mümkünse beklenen puana beraberlik olasılığının yarısı da dahildir. Bu nedenle beklenen puan tek başına kazanma olasılığını göstermez.

Galibiyet 1, beraberlik 0,5, yenilgi ise 0 puan değerindedir. Elo puanındaki değişim `K × (score − E)` formülüyle bulunur. Burada score oyunda alınan puandır. Değişimi başlangıçtaki Elo puanına ekleyin. Aynı sonuç için K katsayısı arttıkça puan değişimi de artar. K katsayıları farklıysa kazanılan ve kaybedilen puanlar farklı olabilir.

## Hangi K katsayısını kullanmalısınız?

Kulübünüzün veya turnuvanın belirlediği değeri kullanın. Örnekte bu değer 20’dir. Hesaplayıcı, Elo puanları arasındaki farka üst sınır koymadan 400 puanlık ölçeği kullanır. Sonuçlar hesaplandıktan sonra iki ondalık basamağa yuvarlanarak gösterilir. Çok küçük değişimler sıfıra yuvarlanabilir.

Resmî satranç puanları hesaplanırken puan tabloları, üst sınırlar ve değerlendirme dönemine göre güncellemeler uygulanabilir. Bazı çevrimiçi platformlar Glicko veya başka sistemler kullanır. Kulüp etkinlikleri için ayrıca [turnuva fikstürü](../tournament-bracket-scheduler/) oluşturabilir ve [satranç saatini](../online-chess-clock/) kullanabilirsiniz.

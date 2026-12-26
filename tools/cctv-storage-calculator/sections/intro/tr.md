## Kameralarınız ne kadar disk alanı gerektirir?

NVR veya DVR cihazınızın gerçekten kaydettiği akışın ortalama bit hızını kullanın; etkinse sesi de dahil edin. Yalnızca çözünürlük ve kare hızı bit hızını öngöremez. Aynı programla çalışan farklı bit hızlı kameraların hızlarını toplayıp kamera sayısına bölün.

Saklamak istediğiniz gün sayısını girin. Bir kayıt cihazınız varsa eski görüntülerin üzerine yazılana kadar ne kadar süre geçeceğini görmek için biçimlendirme, RAID ve ayrılmış alan sonrasında görüntülere kalan kullanılabilir alanı girin.

## Dört kameralı örnek

Her biri 4 Mbps ile kayıt yapan dört kamera toplam 16 Mbps üretir. Bitleri bayta çevirmek için sekize bölün. Saniyede 2 MB ile 86.400 saniyede bir gün **172,8 GB** kullanır. Burada disk kapasitesi ondalık birimlerdedir; 1 TB, 1.000 GB’a eşittir.

`GB/gün = kamera sayısı × Mbps × saat × 3.600 ÷ 8.000`

30 gün sürekli kayıt için ek yük hariç **5,184 TB** ayırın. Kullanılabilir alan 6 TB ise 6.000 GB’ı günlük 172,8 GB’a bölerek yaklaşık **34,72 gün** elde edersiniz.

## Hareket kaydında ne değişir?

Olaylar günün dörtte birini kapsıyorsa 6 saat girin. Aynı kameralar 30 günde 1,296 TB kullanır. Her tetiklemeden önce ve sonra kaydedilen saniyeleri de dahil edin. Hareket, gece görüntü gürültüsü ve değişken bit hızlı kodlama kullanımı artırabileceğinden birkaç yoğun günü kontrol edin.

Örnek kaydın bit hızını [medya bilgisi görüntüleyicisiyle](/tr/tools/media-info-viewer/), tek bir klibin boyutunu ise [video bit hızı hesaplayıcısıyla](/tr/tools/video-bitrate-calculator/) inceleyin.

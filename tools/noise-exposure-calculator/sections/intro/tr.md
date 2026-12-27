## Hangi gürültü maruziyeti toplamda %100'e ulaşır?

**85 dBA** düzeyinde dört saat, önerilen günlük dozun **%50**'sini oluşturur. **91 dBA** düzeyinde bir saat, **%50** daha ekler. Bu beş saat toplamda **%100** eder; NIOSH 3 dB kuralına göre **sekiz saat boyunca 85 dBA** ile eşdeğerdir.

Art arda yapılan her iş için temsilî A ağırlıklı ses düzeyini ve süreyi girin. 90 dakika için 1 saat ve 30 dakika girin. Kullanılmayan süre alanını boş bırakın. Toplamı en fazla 24 saat olan 20'ye kadar dönem ekleyin. Makineler birlikte çalışıyorsa o dönem için çalışanın bulunduğu yerdeki birleşik düzeyi kullanın. [Desibel hesaplayıcı](../decibel-calculator/) eş zamanlı bağımsız kaynakları birleştirebilir.

## Günlük gürültü dozu nasıl hesaplanır?

[NIOSH tarafından önerilen maruziyet sınırı](https://www.cdc.gov/niosh/noise/about/index.html) sekiz saat boyunca 85 dBA'dır. Her 3 dB artış, aynı dozu veren süreyi yarıya indirir. Örneğin 88 dBA'da iki saat, 85 dBA'da dört saatle aynı dozu verir.

dBA cinsinden L düzeyi için saat cinsinden referans süre `T = 8 × 2^((85 − L) / 3)` olur. Her dönemin saat cinsinden süresini referans süresine bölün ve D'yi bulmak için oranları toplayın. Günlük doz yüzde olarak `100 × D`'dir. dBA cinsinden sekiz saatlik zaman ağırlıklı ortalama `85 + 3 × log₂(D)` olur. Yalnızca gösterilen sonuçlar yuvarlanır.

## Hangi ölçümleri kullanmalıyım?

Kulak konumunda kalibre edilmiş ölçümler kullanın. [NIOSH dozimetre ayarları](https://www.cdc.gov/niosh/noise/prevent/understand.html) 80 dBA eşik belirtir. 80 dBA altındaki sabit gürültü dönemlerini çıkarın. Dalgalanan gürültüde, özellikle bu eşik civarında, kişisel dozimetre kullanın. Tek bir noktasal ölçüm yüksek gürültülü aralıkları kaçırabilir.

Bu tahmin yalnızca girilen dönemleri kapsar. Darbeli gürültüyü değerlendiremez, kulak koruyucunun uyumunu hesaba katamaz veya işyeri mevzuatına uygunluğu belgelendiremez. %100'ün altındaki bir doz işitme kaybına karşı korumayı garanti etmez. Başka standartlar farklı bir eşik veya değişim oranı kullanabilir.

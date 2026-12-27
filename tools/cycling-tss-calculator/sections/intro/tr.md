## Bisiklet TSS nasıl hesaplanır?

Sürüş tarihindeki fonksiyonel eşik gücünüzü (FTP) ve bisiklet bilgisayarınızın veya antrenman uygulamanızın gösterdiği normalize gücü (NP) girin. Duraklamalar hariç, etkinlik zamanlayıcısının çalıştığı süreyi kullanın. 90 dakika veya 1 saat 30 dakika girebilirsiniz. Boş zaman alanları sıfır sayılır.

Sürüşü içe aktarmak için tek bir bisiklet seansı içeren FIT etkinliğini açın. Hesaplayıcı kaydedilmiş `normalized_power` ve `total_timer_time` seans alanlarını okur. FTP değerini ayrıca girersiniz. Bazı cihazlar NP kaydetmeden güç örneklerini kaydeder. Hesaplayıcı NP'yi bu örneklerden yeniden oluşturmaz veya yerine ortalama gücü kullanmaz.

## Antrenman Stres Puanı ve Yoğunluk Faktörü

Yoğunluk Faktörü (IF), normalize gücün FTP'ye bölümüdür. Güce dayalı Antrenman Stres Puanını (TSS) bulmak için sürüş süresini saat cinsinden IF'nin karesiyle, sonra 100 ile çarpın.

NP değeri 200 W ve FTP değeri 250 W olan 90 dakikalık sürüşte IF `200 ÷ 250 = 0.8` olur. Sürüş `1.5 × 0.8² × 100 = 96` TSS, yani saatte 64 puan kazandırır. FTP'de bir saat 100 TSS verir. Kısa ve zorlu eforlarda IF 1'in üzerine çıkabilir. Hesaplamada yuvarlanmamış oran kullanılır.

## Puanım neden antrenman uygulamamdan farklı olabilir?

Normalize güç, basit ortalamaya göre zorlu eforlara daha fazla ağırlık verir. Yokuşlu sürüşlerde veya interval antrenmanlarında fark büyük olabilir. Sürüş tarihindeki FTP'yi, duraklamaların nasıl ele alındığını ve uygulamanın NP'yi yeniden hesaplayıp hesaplamadığını kontrol edin. Kalp atış hızı ve koşu puanları farklı yöntemler kullanır. TSS değeri aynı olan iki sürüşün yoğunluk dağılımı çok farklı olabilir.

Hesaplama için [TrainingPeaks formülüne](https://www.trainingpeaks.com/learn/articles/estimating-training-stress-score-tss/) bakın. FTP'yi antrenman aralıklarına çevirmek için [bisiklet güç bölgesi hesaplayıcısını](/tr/tools/cycling-power-zone-calculator/) kullanın veya kaydedilen watt değerlerini incelemek için [FIT örneklerini CSV'ye aktarın](/tr/tools/fit-to-csv-converter/).

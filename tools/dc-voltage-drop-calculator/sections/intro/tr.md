## 12 V’luk bir lambaya ne kadar gerilim ulaşır?

Yük altındaki besleme gerilimini, cihazın çektiği akımı ve kaynaktan cihaza kadar olan **tek yönlü kablo uzunluğunu** girin. İletken malzemesini seçin. Metal iletkenin kesit alanını mm² cinsinden girin veya American Wire Gauge (AWG) ölçeğinden bir değer seçin. Yalıtımı kesit alanına dahil etmeyin.

12 V’luk bir lamba 2,5 mm² kesitli, 10 m uzunluğunda bir bakır kablo üzerinden 5 A çekiyorsa akım gidiş ve dönüşte toplam 20 m yol alır. Çevrim direnci 0,13792 Ω’dur. Kablodaki gerilim düşümü 0,6896 V (yaklaşık %5,75) olduğundan lambanın uçlarında yaklaşık 11,31 V kalır. İki iletkendeki toplam güç kaybı 3,448 W’tır.

## Doğru akım devresinde kablo direnci ve güç kaybı nasıl hesaplanır?

İki özdeş iletken için çevrim direnci `R = 2 × ρ × L / A` formülüyle hesaplanır. Burada L metre cinsinden tek yönlü uzunluğu, A ise tek bir iletkenin mm² cinsinden kesit alanını gösterir. Araç, 20 °C’deki yaklaşık özdirenç (ρ) değerlerini bakır için 0,01724 Ω·mm²/m, alüminyum için 0,02826 Ω·mm²/m olarak alır. Bir fit 0,3048 m’ye eşittir. AWG numarası küçüldükçe iletkenin kesit alanı büyür.

Gerilim düşümünü [Ohm Kanunu Hesaplayıcı](/tr/tools/ohms-law-calculator/) ile `ΔV = I × R` formülünü kullanarak bulabilirsiniz. Yüzdeyi bulmak için gerilim düşümünü besleme gerilimine bölüp 100 ile çarpın. Yük uçlarındaki gerilimi bulmak için gerilim düşümünü besleme geriliminden çıkarın. Kablodaki güç kaybı `P = I² × R` formülüyle hesaplanır. Kablo direnci sabitken akım iki katına çıkarsa güç kaybı dört katına çıkar.

## Gerçek gerilimi neler etkileyebilir?

Hesaplamada doğru akımın sabit olduğu ve kablonun uzak ucunda tek bir yük bulunduğu varsayılır. İletkenlerin ısınması, bağlantı elemanları ve ek yerleri direnci artırabilir. Regülatörlü bir cihaz, gerilim düştükçe daha fazla akım çekebilir. Cihazın minimum giriş gerilimini kontrol edin ve yük altındayken cihazın giriş uçlarındaki gerilimi ölçün.

DC giriş gücünden akımı tahmin etmek için [Watt Amper Çevirme Hesaplayıcısı](/tr/tools/watts-to-amps-calculator/), çalışma süresini tahmin etmek için [Pil Çalışma Süresi Hesaplayıcı](/tr/tools/battery-runtime-calculator/) aracını kullanın. Kablo seçmeden önce akım taşıma kapasitesini, koruma önlemlerini ve yerel elektrik tesisatı kurallarını ayrıca kontrol edin.

## Batarya paketinde 10S3P ne demektir?

Pakette **seri bağlı 10 grup** (10S) bulunur; her grupta **paralel bağlı 3 hücre** (3P) vardır. **Bir hücrenin** nominal voltajını ve anma kapasitesini girin. Hücre üzerinde veya veri sayfasında belirtilen nominal voltajı kullanın. Tam şarj voltajı daha yüksektir.

3,6 V ve 3000 mAh (3 Ah) değerindeki hücrelerle yapılan 10S3P paketinde:

- 10 × 3 ile **30 hücre**,
- 10 × 3,6 V ile **36 V** nominal voltaj,
- 3 × 3 Ah ile **9 Ah** kapasite,
- 36 V × 9 Ah ile **324 Wh** nominal enerji bulunur.

## Neden amper-saat yerine vat-saat karşılaştırılır?

Seri grupların voltajları toplanır. Paralel hücreler amper-saat cinsinden kapasiteyi artırır. Aynı 30 hücre **5S6P** olarak düzenlenirse değerler **18 V ve 18 Ah** olur. Nominal enerji **324 Wh** olarak kalır. Voltaj yarıya inerken amper-saatin iki katına çıkması aynı enerjiyi verir. Enerjileri eşit olsa da paketler birbirinin yerine kullanılamayabilir.

## Paket ne kadar süre çalışır?

Paketin vat-saat cinsinden enerjisi ve vat cinsinden ortalama yüküyle [batarya çalışma süresi hesaplayıcısını](../battery-runtime-calculator/) kullanın. Kullanılabilir enerji sıcaklığa, yaşa, deşarj hızına, kesme voltajına ve dönüşüm kayıplarına bağlıdır.

Hesaplamalar özdeş ve eşleştirilmiş hücreler varsayar. Anma değerleri tek başına güvenli akım sınırlarını, şarj cihazı uyumluluğunu veya koruma gereksinimlerini belirlemez.

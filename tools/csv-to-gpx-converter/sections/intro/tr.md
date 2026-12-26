## Tablo koordinatları GPX’e nasıl dönüştürülür?

UTF-8 kodlu bir CSV veya TSV dosyası açın ya da Excel veya Google E-Tablolar’dan hücreleri kopyalayıp buraya yapıştırın. Ayırıcıyı, başlık seçeneğini ve seçili sütunları kontrol edin. Boş olmayan her kayıt aynı sırada bir noktaya dönüşür. Önizleme en fazla beş nokta gösterir. Uyumlu bir GPS cihazına veya harita uygulamasına aktarmak için GPX 1.1 dosyasının tamamını indirin.

Örneğin `name,lat,lon,ele` başlığının ardından `Start,48.8583,2.2945,35` kullanın. Bu, 48.8583° kuzey ve 2.2945° doğuda, 35 metre yükseklikte Start adlı bir nokta oluşturur.

## Yol noktaları, rota mı, iz mi?

- **Yol noktaları**, kamp alanları veya ölçüm işaretleri gibi bağımsız yerlerdir.
- **Rota**, navigasyon uygulamasına sıralı bir durak listesi verir. Aralarında nasıl gidileceğine uygulama karar verir.
- **İz**, ardışık konumlardan oluşan tek bir bölüm saklar. Kaydedilmiş bir yol için kullanın. Dönüştürücü yol veya ara nokta eklemez.

## Hangi koordinat biçimi kullanılmalı?

WGS 84 ondalık derecelerini kullanın. Güney ve batı değerleri negatiftir. Ondalık virgül kullanıyorsanız sütunları sekme veya noktalı virgülle ayırın. İsteğe bağlı zaman damgası sütunu `2026-05-01T09:30:00Z` gibi değerleri kabul eder; Z, UTC anlamına gelir. Yerel saat dilimini biliyorsanız UTC farkını ekleyin. Boş yükseklik, ad ve zaman hücreleri çıktıdan çıkarılır.

Dışa aktarmadan önce bildirilen ilk hatayı kontrol edin. Başlık 1. satır sayılır. Kaydedilen dosyayı incelemek için [GPX görüntüleyicide](/tr/tools/gpx-viewer/) açın. Mevcut bir kaydı tabloya dönüştürmek için [GPX’ten CSV’ye dönüştürücüyü](/tr/tools/gpx-to-csv-converter/) kullanın.

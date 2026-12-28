## Apple Health verileri CSV'ye nasıl aktarılır?

1. iPhone'unuzda Sağlık'ı açın, profil resminize veya baş harflerinize dokunup **Tüm Sağlık Verilerini Dışa Aktar** seçeneğini seçin. ZIP dosyasını kaydedin.
2. Arşivi çıkarın ve çıkarılan Apple Health klasöründen `export.xml` dosyasını açın. `export_cda.xml` ve rota dosyalarını kullanmayın.
3. Kayıtları önizleyin. Tüm türleri veya `StepCount` ya da `HeartRate` gibi tek bir türü seçip CSV'yi indirin. Büyük geçmişte tarayıcı dosyayı okurken sekmeyi açık tutun.

## Her satır ne içerir?

Üst düzeydeki her `Record`, tam HealthKit türü, değeri, birimi, başlangıç ve bitiş tarihleri, oluşturulma tarihi, varsa kaynak adı ve sürümüyle bir satır olur. Özgün zaman damgaları saat dilimi farklarını korur. Örneğin değeri `240` ve birimi `count` olan `HKQuantityTypeIdentifierStepCount` kaydı, kaydedilen aralıkta 240 adımı temsil eder. Uyku evreleri gibi kategori değerleri birimsiz metin olabilir.

CSV satırları türe göre gruplar ve her türün özgün sırasını korur. İç içe üst verileri, antrenman özetlerini, etkinlik halkalarını, rotaları ve klinik belgeleri atlar. Kişisel profil dahil değildir. İndirilen dosyayı gizli tutun.

## Adım toplamları Sağlık uygulamasından neden farklı olabilir?

iPhone ve Apple Watch aynı yürüyüşü kaydedebilir. Dönüştürücü örtüşmeleri çözmeden veya kaynaklara öncelik vermeden iki örneği de korur. Değerleri toplamadan önce kaynağa göre filtreleyin ve aralıkları kontrol edin.

UTF-8 CSV virgül kullanır ve elektronik tablo formülüne benzeyen hücreleri baştaki kesme işaretiyle korur. Özgün saat dilimi farklarını korumak için tarih sütunlarını metin olarak içe aktarın. Küçük veri parçaları için [CSV düzenleyiciyi](/tr/tools/csv-editor/), çalışma kitabı için [CSV'yi Excel'e dönüştürme aracını](/tr/tools/csv-to-xlsx-converter/) kullanın.

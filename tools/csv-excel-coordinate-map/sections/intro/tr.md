## CSV ve Excel koordinatları haritada nasıl gösterilir?

Bir CSV, XLSX veya XLS dosyası açın. Sütun adlarını ilk dolu satıra, enlem ve boylam değerlerini de ayrı sütunlara yazın. Çalışma kitabında birden çok sayfa varsa ilgili sayfayı seçin. Araç `latitude` ve `longitude` gibi başlıkları tanır. Farklı başlıklar kullanıyorsanız sütunları kendiniz seçin. Bir noktayı incelediğinizde yanında bir ad görmek için etiket sütunu seçebilirsiniz. CSV dosyası açılmıyorsa dosyayı hesap tablosu uygulamanızda CSV UTF-8 biçiminde kaydedip yeniden deneyin.

## Hangi koordinatlar kullanılabilir?

Ondalık derece cinsinden WGS 84 enlem ve boylam değerleri kullanın. Örneğin New York'un enlemi `40.7128`, boylamı `-74.0060` değerindedir. Enlem −90 ile 90, boylam −180 ile 180 arasında olmalıdır. Tablonuzda X ve Y varsa boylama X, enleme Y sütununu atayın. Eksik veya geçersiz koordinat içeren satırlar “Atlanan satırlar” altında sayılır. Araç hazır koordinatları okur. Adresleri veya izdüşüm koordinat sistemindeki doğu ve kuzey değerlerini önce enlem ve boylama dönüştürün.

## GeoJSON dosyasına ne kaydedilir?

Haritada görünen nokta verilerini bir GeoJSON FeatureCollection olarak indirin. Koordinatlar önce boylam, sonra enlem olacak şekilde kaydedilir. Dışa aktarılan her noktanın özelliklerinde kaynak satırının değerleri yer alır. Dosyayı bir CBS uygulamasında veya başka bir GeoJSON görüntüleyicide açabilirsiniz. Harita ve dosya işlemleri tarayıcınızda çalışır.

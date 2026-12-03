## Sipariş vermeden önce PCB üretim dosyalarını kontrol edin

Üreticiye göndermeyi düşündüğünüz ZIP arşivini açın veya ayrı Gerber ve Excellon dosyalarını birlikte seçin. Çevrimiçi Gerber görüntüleyici, katmanları dışa aktarılan koordinatlarına göre üst üste gösterir. Kart konturunu görünür tutun ve bakır, lehim maskesi, serigrafi ve delik katmanlarını açıp kapatarak hizalarını kontrol edin. Çizimin tamamını görmek için **Görünüme sığdır** seçeneğini kullanın. Ardından yakınlaştırıp çizimi sürükleyerek bir lehim pedini veya montaj deliğini inceleyin.

## Katmanları birlikte inceleyin

- **Kart konturu**, PCB'nin çevresindeki kesim hattını gösterir. Genişliğini ve yüksekliğini tasarımla karşılaştırın, kart içindeki kesikleri kontrol edin.
- **Bakır ve lehim maskesi**, bakır öğeleri ve maskede açık bırakılan yerleri gösterir. Açıkta kalan lehim pedlerini kontrol etmek için kartın aynı yüzündeki bu iki katmanı karşılaştırın.
- **Serigrafi**, bileşen referansları ve polarite işaretleri gibi işaretlemeleri gösterir. İşaretlerin açıkta kalan lehim pedlerine denk gelip gelmediğini görmek için serigrafiyi maske katmanıyla birlikte açın.
- **Excellon delik dosyaları**, delik ve yarıkların konumlarını gösterir. Katman geçiş deliklerinin (via) kendi pedlerine, montaj deliklerinin de planlanan yerlere denk geldiğini kontrol edin. Katman hizasını koruyarak diğer yüzü incelemek için **Görünümü aynala** seçeneğini kullanın.

Kendi dosyalarınızı açmadan önce örnek kartı deneyerek delik işaretlerinin, bakırın ve kart konturunun nasıl üst üste geldiğini görebilirsiniz.

## Gerber ve delik dosyalarını aynı koordinat başlangıcıyla dışa aktarın

Katman çizimleri için genişletilmiş Gerber (RS-274X veya X2), delik verileri için Excellon kullanın. PCB düzenleyicinizden iki dosya grubunu da dışa aktarırken aynı koordinat başlangıç noktasını seçin. Delikler kaymış veya farklı ölçekte görünüyorsa dışa aktarmada kullanılan başlangıç noktasını, birimleri ve koordinat biçimini kontrol edin, ardından güncellenmiş dosyaları yeniden açın. Excellon delik dosyasının başlığında sabit uzunlukta bir koordinat biçimi belirtilmemişse ondalık koordinatlar belirsizliği önler.

Dışa aktardığınız çizimleri bu önizlemeyle inceleyin. PCB düzenleyicinizde tasarım kuralı denetimlerini çalıştırın ve üretim gereksinimleri için üreticinizin denetimlerini kullanın.

[KiCad Gerber Görüntüleyici kullanımı](https://docs.kicad.org/9.0/en/gerbview/gerbview.html) · [Ucamco Gerber biçimi belgeleri](https://www.ucamco.com/en/gerber)

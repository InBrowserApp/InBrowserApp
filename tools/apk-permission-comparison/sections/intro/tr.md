## İki APK dosyasındaki izinleri karşılaştırın

Önceki derlemeyi **Eski APK**, sonraki derlemeyi **Yeni APK** altında seçin. Araç her iki APK’deki AndroidManifest.xml dosyasını okur ve paket adlarını ve sürümleri gösterir. Eklenen ve kaldırılan izinleri, mevcut bildirimlerdeki değişiklikleri ve değişmeyenlerin sayısını inceleyin. Karşılaştırmayı tersine çevirmek için **APK’leri yer değiştir**, metin özeti kaydetmek için **Farkları kopyala** seçeneğini kullanın.

## Android izin bildirimlerindeki değişiklikleri okuyun

Rapor, `<uses-permission>` ve API’ye özel varyantlarıyla istenen izinleri karşılaştırır. Örneğin `android.permission.CAMERA` yalnızca yeni APK tarafından isteniyorsa eklenenler altında görünür. İzin adı aynı kalırken bildirim değişebilir; örneğin `maxSdkVersion` sınırı değişebilir veya `usesPermissionFlags` değeri `neverForLocation` olarak ayarlanabilir. SDK’ye özel `<uses-permission-sdk-23>` bildirimi Android API düzeyi 23’ten itibaren geçerlidir.

## Android güncellemesini karşılaştırmayla inceleyin

Sürüm güncellemesini incelemek için aynı uygulamanın APK’lerini kullanın. Paket adları ve sürümler seçiminizi doğrulamanıza yardımcı olur. Rapor, bu APK manifestlerinin bildirdiklerini gösterir. Android, gerçekte verilen izinleri cihaz sürümüne, sistem politikasına ve kullanıcı tercihlerine göre belirler. Dosyalar uygulamalar yüklenmeden tarayıcınızda okunur.

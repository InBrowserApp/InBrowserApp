## Tek görüntüden uygulama simgeleri hazırlayın

Durağan bir PNG, JPG veya WebP açın. Yaklaşık 1024 × 1024 piksel boyutunda kare bir görüntü, iOS simgesinde daha fazla ayrıntı sağlar. Görselin çevresinde saydam alanlar bulunan bir PNG, arka planı daha esnek ayarlamanızı sağlar. iOS ve Android önizlemelerini karşılaştırırken arka plan rengini seçin ve görsel boyutunu ayarlayın. Araç görüntünün tamamını ortalar ve en boy oranını korur. Önizlemelerdeki yuvarlatılmış şekiller, platformların simgeleri kendi maskeleriyle nasıl gösterdiğini yaklaşık olarak yansıtır.

## iOS simgesini Xcode'a ekleyin

ZIP dosyasındaki `ios/AppIcon.appiconset` klasörü, 1024 × 1024 piksel boyutunda saydam olmayan bir PNG ve `Contents.json` içerir. Klasörü hedefinizin `Assets.xcassets` dizinine kopyalayıp uygulama simge seti olarak AppIcon'ı seçin. Xcode, farklı cihazlar için gereken boyutları tek görüntüden üretir. İndirilen dosya, varlık kataloğu için varsayılan simgeyi sağlar. Ayrı, katmanlı bir Liquid Glass simgesi oluşturmak için Icon Composer'ı kullanın. [Apple'ın Xcode varlık kataloğu kılavuzu](https://developer.apple.com/documentation/xcode/configuring-your-app-icon)

## Başlatıcı simgelerini Android Studio'ya ekleyin

İlgili klasörlerde aynı ada sahip mevcut başlatıcı simgesi dosyalarını, WebP gibi farklı bir uzantıya sahip olsalar bile kaldırın. `android/res` içeriğini uygulama modülünüzün `src/main/res` klasörüne kopyalayın. ZIP, beş ekran yoğunluğu, eski cihazlar için kare ve yuvarlak başlatıcı simgeleri ve Android 8 ve sonrasında kullanılan uyarlanabilir simgeler için ayrı ön plan ve arka plan kaynakları sunar. Farklı başlatıcı maskelerinde görünür kalması için araç görseli ortadaki güvenli alana sığdırır. Saydam bir kaynak görüntü, uyarlanabilir simgenin ön planından seçilen arka planın görünmesini sağlar. Uygulamanın manifest dosyasında `@mipmap/ic_launcher` kullanın. Projenizde yuvarlak bir simge belirtiliyorsa `@mipmap/ic_launcher_round` da kullanın. [Android uyarlanabilir simge kılavuzu](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive)

## Google Play mağaza sayfası simgesini yükleyin

Play Console'daki mağaza sayfanızda `google-play/icon-512.png` dosyasını kullanın. Bu 512 × 512 piksel PNG, seçilen arka planı içerir ve maskesizdir. Köşeleri Google Play yuvarlatır. Araç ZIP dosyasını tarayıcınızda oluşturur ve indirir. [Google Play simge özellikleri](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)

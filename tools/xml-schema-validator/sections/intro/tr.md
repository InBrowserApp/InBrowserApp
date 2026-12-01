## Bir XML belgesini XSD şemasına göre doğrulama

XML belgesini ve ana XML Şema Tanımı’nı (XSD) yapıştırın veya cihazınızdan UTF-8 kodlu dosyaları açın. Öğelerin, özniteliklerin, veri türlerinin ve ad alanlarının şemaya uygunluğunu kontrol etmek için **XML’i doğrula** düğmesine basın. Doğrulama tarayıcınızda yapılır.

## Doğrulama hatalarını okuma

Sonuçlar XML belgesinin söz dizimi hatası içerip içermediğini, şemanın yüklenip yüklenemediğini veya belgenin bir şema kuralına uymadığını gösterir. Varsa ilgili öğeyi bulmak için satır numarasını ve XML yolunu kullanın. Şema ondalık sayı beklerken ne olduğunu görmek için örneği yükleyin ve `49.50` değerini `unknown` ile değiştirin.

## Şemaları dahil etme ve içe aktarma

Doğrulayıcı XSD 1.0’ı destekler. Ana şema `xs:include` veya `xs:import` aracılığıyla başka bir dosyaya başvuruyorsa **Dahil edilen veya içe aktarılan şemalar** bölümünü açıp ilgili dosyaları ekleyin. Aynı klasördeki dosyalar için `types.xsd` gibi göreli dosya adları kullanın. Doğrulayıcı, başvuruları eklediğiniz dosyalara göre çözümler.

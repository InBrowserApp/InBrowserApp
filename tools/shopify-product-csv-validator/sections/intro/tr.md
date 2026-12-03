## Shopify ürün CSV’sini içe aktarmadan önce kontrol edin

İçe aktaracağınız CSV dosyasını açın veya içeriğini **Ürün CSV’si** alanına yapıştırın. **Yeni ürünler ekle** veya **Mevcut ürünleri güncelle** seçeneğini belirleyin. Araç, e-tabloda hangi satırı ve neyi düzeltmeniz gerektiğini gösterir. Yinelenen bir varyant ve geçersiz bir fiyat örneği görmek için **Örneği dene** seçeneğini kullanın. CSV dosyanız tarayıcınızda işlenir.

## Sütun başlıklarını düzeltin ve varyant satırlarını gruplandırın

Yeni ürünler için `Title` sütunu gerekir. Varyant eklemek veya ürünleri güncellemek için `URL handle` sütunu da gerekir. Araç, `Handle` ve `Variant Price` gibi yaygın eski başlıkları tanır. Shopify’dan dışa aktardığınız dosyadaki başlıkları koruyun, sütunları virgülle ayırın ve dosyayı UTF-8 biçiminde kaydedin.

Aynı ürüne ait satırları bir arada tutun ve hepsinde aynı URL tanıtıcısını kullanın. Ürün başlığını ilk satıra yazın ve her varyanta farklı bir seçenek değeri kombinasyonu verin. Örneğin, bir gömleğin aynı tanıtıcı altında bir `Black` ve bir `Blue` satırı olabilir. Başka bir görsel eklemek için yalnızca tanıtıcıyı ve ürün görseli bilgilerini içeren bir satır kullanın.

## Raporu okuyun ve tekrar kontrol edin

E-tablonuzda başlık satırını ilk satır sayarak rapordaki satır numarasını bulun. Önce hataları düzeltin, sonra içe aktarma ayarlarına bağlı uyarıları inceleyin. Örneğin, `$19.99` yazan bir fiyatı `19.99` olarak değiştirin. Düzeltilen CSV’yi kaydedin veya yapıştırın ve tekrar **CSV’yi kontrol et** seçeneğini kullanın.

Araç dosyanın içeriğini kontrol eder. Mağaza ayarları, mevcut ürün ve varyantlar ile görsellerin erişilebilirliği içe aktarma sırasında Shopify tarafından kontrol edilir. Sütun tanımları ve örnek dışa aktarma dosyası için [Shopify ürün CSV biçimine](https://help.shopify.com/en/manual/products/import-export/using-csv) bakın.

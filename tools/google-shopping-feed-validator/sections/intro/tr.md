## Google Alışveriş feed’inizi yüklemeden önce kontrol edin

Bir Google Merchant Center ürün dosyası açın veya dosyanın içeriğini yapıştırın. Denetleyici, sekmeyle ayrılmış metni ve Google’a uygun RSS veya Atom biçimli XML’i okur. CSV verilerini Merchant Center için sekmeyle ayrılmış bir dosya olarak kaydetmeden önce de kontrol edebilirsiniz. Eksik özelliklerin ve geçersiz bağlantıların nasıl gösterildiğini görmek için **Örneği dene** düğmesini seçin. Dosyanız tarayıcınızda işlenir.

## Özellikleri, fiyatları, stok durumunu ve bağlantıları düzeltin

Her ürün için benzersiz bir `id` ve başlık, açıklama, ürün bağlantısı, görsel bağlantısı, fiyat ve stok durumu gibi temel özellikler gerekir. Özellik adlarını İngilizce bırakın ve `image_link` gibi adlarda alt çizgi kullanın. Rapor, e-tablodaki satırı veya XML’deki öğeyi belirtir ve varsa ürün kimliğini gösterir.

Fiyatları `19.99 USD` biçiminde, ondalık nokta ve üç harfli para birimi koduyla yazın. Stok durumu için `in_stock`, `out_of_stock`, `preorder` veya `backorder` kullanın. Ön sipariş ve stoka girince gönderilecek ürünler için `availability_date` ekleyin. Tam HTTP veya HTTPS bağlantıları kullanın ve URL’lerdeki boşlukları `%20` olarak kodlayın.

## Düzelttiğiniz feed’i yeniden kontrol edin

Asıl dosyayı düzenleyin. Ardından dosyayı yeniden açın veya güncel verileri yapıştırın ve **Feed’i kontrol et** düğmesini seçin. Metin dosyalarında 1. satır başlık satırıdır. XML’deki öğe numaraları, ürünlerin dosyadaki sırasını gösterir.

Araç, feed’in içeriğini ve bağlantı biçimlerini kontrol eder. Merchant Center ayrıca feed’i ürün sayfalarıyla karşılaştırır ve pazarınıza, kategorinize ve hesabınıza uygun kuralları uygular. Bu gereksinimler ve ek özellikler için [Google ürün verileri spesifikasyonuna](https://support.google.com/merchants/answer/7052112?hl=en) bakın.

## PDF’den bağlantılar nasıl çıkarılır?

Tıklanabilir metin ve görsellerin arkasındaki web adreslerini görmek için PDF seçin. Listeyi daraltmak için alan adı veya yolun bir bölümünü arayın. Bir URL’yi, her satırda bir adres olacak şekilde tüm eşleşmeleri kopyalayın veya eşleşen URL’leri ve sayfa numaralarını CSV indirin. Listeyi kopyalama ve dışa aktarma, görünür satırların ötesindeki eşleşmeleri de içerir.

Bir rapor 2. ve 7. sayfalardaki “Araştırmayı oku” sözlerini `https://example.org/study` adresine bağlayabilir. Araç adresi iki sayfa numarasıyla bir kez listeler. Sayfalar kapak dahil dosya sırasına göre 1’den sayılır. Basılı sayfa etiketleri farklı olabilir.

## Listede hangi bağlantılar görünür?

Araç PDF bağlantı açıklamalarındaki HTTP ve HTTPS hedeflerini okur. PDF okuyucu adresleri, örneğin alan adına son eğik çizgi ekleyerek normalize edebilir. `#results` gibi farklı sorgu dizeleri ve parçalar ayrı kalır. İç sayfa atlamaları, yer işaretleri, e-posta bağlantıları ve telefon numaraları hariç tutulur.

Bazı görüntüleyiciler yazılı adresleri otomatik olarak tıklanabilir yapar. PDF yalnızca metin içeriyorsa [PDF Metin Çıkarıcıyı](../pdf-text-extractor/) ve ardından [Metinden URL Çıkarıcıyı](../url-extractor/) kullanın. Metin katmanı olmayan bir tarama önce [PDF OCR](../pdf-ocr/) gerektirebilir.

## Paylaşmadan önce hedefleri inceleyin

Bir broşür yayımlamadan veya rapor göndermeden önce adresleri görünür etiketlerle karşılaştırın. PDF tarayıcınızda kalır. Araç bağlantıları açmadan veya çalışıp çalışmadıklarını kontrol etmeden metin olarak gösterir. Tanımadığınız alan adlarını inceleyin ve paylaştığınız listelerden özel erişim belirteçlerini kaldırın.

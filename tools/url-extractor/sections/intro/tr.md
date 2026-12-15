## Metinden bağlantılar nasıl çıkarılır?

**Kaynak metin** alanına bir sohbet dökümü, e-posta bülteni veya Markdown biçimindeki notlarınızı yapıştırın. Araç, adresleri metinde geçtikleri sırayla her satırda bir bağlantı olacak şekilde listeler. İşlem tarayıcınızda yapılır ve bağlantılar açılmaz. Metni düzenlediğinizde liste hemen güncellenir.

Örneğin `Önce [kılavuzu](https://example.org/guide) okuyun.` cümlesinden `https://example.org/guide` adresi çıkarılır. Aynı adres metinde tekrar geçerse bulunan bağlantı sayısı bir artar. **Yinelenenleri kaldır** seçeneği açıksa yalnızca ilk geçtiği yerde listeye eklenir. Tüm tekrarları görmek için bu seçeneği kapatın. Böylece bir kaynağa kaç kez atıfta bulunulduğunu kontrol edebilirsiniz.

## Hangi adresler listeye alınır?

Araç `http://`, `https://` veya `www.` ile başlayan adresleri arar. E-posta adreslerini, `/guide` gibi göreli yolları ve `example.org` gibi tek başına yazılmış alan adlarını atlar. Bir web sayfasından metin kopyalarken bağlantı adreslerini de kopyalayın. Yalnızca “Devamını oku” yazısını yapıştırırsanız araç bu metinden bir URL çıkaramaz.

Bağlantının çevresindeki noktalama işaretleri ve eşleşmeyen kapanış parantezleri genellikle çıkarılır. `https://example.org/wiki/Paris_(Texas)` adresindeki gibi bağlantının içindeki parantezler korunur. Düz metinde bağlantının nerede bittiği her zaman belli olmaz. Sondaki nokta veya soru işareti adresin bir parçası olabilir. Emin değilseniz listeyi kullanmadan önce adresi kaynak metinle karşılaştırın.

## Bağlantıları kopyalama veya metin dosyasına kaydetme

Görünen listeyi panoya kopyalamak için **Kopyala** düğmesine basın. Ardından listeyi bir e-tabloya veya belgeye yapıştırabilirsiniz. **TXT indir** düğmesi aynı listeyi UTF-8 kodlu bir metin dosyasına kaydeder. Her iki işlemde de kaynak metin değişmeden kalır.

Araç, adreslerin özgün yazımını, sorgu parametrelerini ve bölüm bağlantılarını korur. Örneğin `www.example.org/news?id=7#today` adresinde hem haberin kimliği hem de ilgili bölümün adı kalır. Büyük ve küçük harf kullanımında, parametrelerde veya sondaki eğik çizgide fark varsa adresler ayrı bağlantılar sayılır.

HTTP ve HTTPS bağlantılarından kampanya etiketlerini temizlemek için [URL İzleme Parametresi Kaldırıcı](/tr/tools/url-tracking-cleaner/) aracını kullanın. Bu araç `www.` ile başlayan adresleri olduğu gibi bırakır. Tek bir tam URL’nin bileşenlerini incelemek için [URL Ayrıştırıcı ve Oluşturucu](/tr/tools/url-parser-builder/) aracını açın.

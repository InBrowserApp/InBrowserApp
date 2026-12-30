## Yinelenen yer imleri nasıl kaldırılır?

Chrome'un Yer İmi Yöneticisi, Edge'in Sık Kullanılanlar menüsü veya Firefox'un Kütüphanesi üzerinden yer imlerini HTML olarak dışa aktarın. Bu dışa aktarımı yedek olarak saklayın. Yinelenen URL'leri karşılaştırmak ve yeni dosyayı indirmeden önce başlıkları ve klasörleri incelemek için burada açın.

Varsayılan olarak her klasördeki ilk kopya yerinde kalır. Aynı URL'yi **Okuma** klasörüne iki, **İş** klasörüne bir kez kaydettiyseniz sonuç her klasörde bir tane tutar. Tüm klasörleri karşılaştırmak yalnızca bir kopya tutar. İlk ve son, eklenme tarihinden bağımsız olarak dosya sırasını ifade eder.

## Hangi URL'ler yinelenmiş sayılır?

Araç, HTML varlıklarını çözüp çevresindeki boşlukları kaldırdıktan sonra adresin tamamını karşılaştırır. Farklı başlıklar aynı URL'yi gösterebilir. Büyük-küçük harf, protokol, sondaki eğik çizgi, sorgu parametreleri veya parçalar farklıysa bağlantılar ayrı kalır. Örneğin `https://example.org/guide#setup` ve `https://example.org/guide#faq` ayrı kalır.

Yalnızca gömülü giriş bilgileri içermeyen HTTP ve HTTPS yer imleri desteklenir. Yeni dosya iç içe klasörleri, bağlantı sırasını, başlıkları ve geçerli eklenme tarihlerini korur. Bookmarklet'ler, yerel dosyalar, simgeler, etiketler, açıklamalar ve ayraçlar dışarıda bırakılır. Sonucu kullanmadan önce hariç tutulan bağlantı sayısını kontrol edin.

## Temizlenmiş HTML dosyasını içe aktarın

Tarayıcınızın HTML'den yer imlerini içe aktarma seçeneğini kullanın. İçe aktarma genellikle mevcut yer imlerine ekler. Ana koleksiyonunuzu değiştirmeden önce ayrı bir profilde deneyin. Araç, tarayıcınızdaki yer imlerini düzenleyemez veya silemez.

Elektronik tablo görünümü için [Yer İmlerini CSV'ye Dönüştürücüyü](../bookmarks-to-csv-converter/) kullanın. Web adresleri listesini içe aktarma dosyasına dönüştürmek için [Yer İmleri HTML Oluşturucuyu](../bookmarks-html-generator/) kullanın.

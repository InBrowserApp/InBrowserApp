## Spotify çalma listeleri CSV’ye nasıl aktarılır?

Spotify hesabınıza giriş yapın ve hesap gizliliği ayarlarını açın. **Verilerini indir** bölümünden **Hesap verileri** paketini isteyin. İndirme hazır olduğunda ZIP dosyasını burada açın. Arşivi zaten çıkardıysanız aynı indirmeye ait `Playlist1.json` ve `Playlist2.json` gibi tüm çalma listesi dosyalarını birlikte seçin. Herkese açık bir çalma listesi bağlantısı veya dinleme geçmişi dosyası gerekli verileri içermez.

Tüm çalma listelerini veya tek bir listeyi seçip CSV dosyasını indirin. Dosya, dışa aktarım anındaki üst verileri içerir. Ses içermez ve Spotify’da hiçbir değişiklik yapmaz. Dosyalarınız tarayıcınızda işlenir. Elektronik tabloyu paylaşmadan önce çalma listesi adlarını ve başlıkları kontrol edin.

## Elektronik tabloda çalma sırası nasıl korunur?

Tekrarlanan parçalar dahil her öğe için bir satır oluşturulur. Aynı parça birinci ve dördüncü sıradaysa CSV dosyasında her iki sıra da korunur. Tabloyu sıraladıktan sonra özgün sıraya dönmek için önce `playlist_number`, ardından `position` sütununa göre sayısal olarak küçükten büyüğe sıralayın. Liste numarası, aynı dönüştürme işlemindeki aynı adlı listeleri birbirinden ayırır.

Dosyada varsa başlıklar, sanatçılar veya podcast programları, albümler, eklenme tarihleri ve Spotify URI’leri yer alır. Eski dışa aktarımlarda ve yerel parçalarda daha az bilgi bulunabilir. Eksik alanlar boş kalır. Tanınmayan öğelerin sırası korunur ve türü `unknown` olarak belirtilir. Boş çalma listeleri için satır oluşturulmaz. Neleri dinlediğinizi görmek için [Spotify dinleme geçmişini CSV’ye dönüştürün](/tr/tools/spotify-history-to-csv/).

## Dosyayı Excel veya Google E-Tablolar’da açma

Sütunlar otomatik olarak ayrılmazsa dosyayı UTF-8 kodlamasıyla içe aktarın ve ayırıcı olarak virgülü seçin. Formül olarak çalıştırılabilecek metinlerin başına koruma amacıyla tek tırnak eklenir. Bir parçanın çalma listelerinde kaç kez geçtiğini saymak için satırları `spotify_uri` alanına göre gruplandırıp boş değerleri hariç tutun. Çalışma kitabı kaydetmek için [CSV’den XLSX’e dönüştürücüyü](/tr/tools/csv-to-xlsx-converter/) kullanın.

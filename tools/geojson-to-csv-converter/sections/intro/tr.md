## GeoJSON öznitelik tablosunu CSV’ye aktarma

Bir `.geojson` veya `.json` dosyası açın ya da GeoJSON Feature veya FeatureCollection içeriğini yapıştırın. Tablo önizlemesini kontrol edin ve her coğrafi detay için bir satır içeren UTF-8 kodlu CSV dosyasını indirin. Dönüştürücü, `properties` içindeki anahtarlardan sütun oluşturur. Geometri ve detayın üst düzey kimliği, yalnızca aynı bilgiler `properties` içinde de yer alıyorsa tabloya eklenir.

## Tüm detayların sütunlarını ve değerlerini koruma

Dönüştürücü, bir öznitelik yalnızca bazı detaylarda bulunuyorsa bile onun için bir sütun oluşturur. Eksik değerler ve null değerler boş hücre olarak yazılır. Diziler ve nesneler tek hücrede JSON metni olarak saklanır. Virgül, tırnak veya satır sonu içeren metinler tırnak içine alınır. Böylece CSV dosyası tablo olarak açılabilir. Uzun sayısal kimliklerin tüm basamakları CSV’de korunur.

## CSV’yi bir elektronik tabloda veya CBS uygulamasında açma

CSV dosyasını Excel, LibreOffice, QGIS veya bir veri işleme betiğinde kullanın. Kimliklerin tüm basamaklarını korumak için elektronik tabloya içe aktarırken kimlik sütunlarını metin olarak ayarlayın. Önizleme, hızlı kontrol için ilk satırları gösterir. Dosya tarayıcınızda oluşturulur ve tüm satırları içerir.

Bir öznitelik adı veya metin değeri e-tablo formülüne benziyorsa, indirilen dosyada varsayılan olarak başına kesme işareti eklenir. Özgün metni dışa aktarmak için **Formülleri metin olarak işle** seçeneğini kapatın.

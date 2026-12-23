## Metin dosyaları sırayla nasıl birleştirilir?

İki veya daha fazla dosya seçin ya da birlikte bırakın. Gerekirse dosya ekleyin ve her dosyayı yukarı veya aşağı taşıyın. `part2.txt` dosyasını `part10.txt` önüne koymak için ada göre sıralayın. Önizlemeyi kontrol edip tek bir UTF-8 dosyası indirin. Orijinaller değişmeden kalır.

## Hangi ayırıcıyı kullanmalıyım?

- **Yeni satır**, sonraki dosyayı yeni bir satırda başlatır. Önceki metin zaten satır sonuyla bitiyorsa ek satır sonu eklenmez. Günlük kayıtlar veya listeler için uygundur.
- **Boş satır**, bölümler arasında en az bir boş satır bırakır. Notlar veya Markdown bölümleri için kullanın.
- **Ayırıcı yok**, metinleri doğrudan birleştirir. Örneğin `sun` ve `rise` içeren dosyalar `sunrise` olur.

Her bölümün kaynağını belirlemek için dosya adı başlıklarını açın. Mevcut satır sonları korunur. Yeni satır sonları LF kullanır. Başlıklar açıkken, ayırıcı olmasa da her başlık kendi satırında başlar.

## Metin kodlaması ve dosya sınırları

Toplam 20 MiB olan en fazla 100 dosya ekleyin. UTF-8 veya bayt sırası işaretli (BOM) UTF-16 kullanın. Birleştirici her dosyanın başındaki BOM’u kaldırır ve BOM olmadan UTF-8 yazar. Eski kodlamalar için önce [metin kodlama dönüştürücüsünü](/tr/tools/text-encoding-converter/) kullanın.

Bu araç düz metni birleştirir. Tabloları eklerken yalnızca bir başlık tutmak için [CSV dosyalarını birleştir](/tr/tools/merge-csv-files/) aracını kullanın. Numaralı ikili parçaları birleştirmek için [dosya bölücü ve birleştiriciyi](/tr/tools/file-splitter-joiner/) kullanın.

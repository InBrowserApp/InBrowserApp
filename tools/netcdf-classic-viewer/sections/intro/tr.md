## NetCDF Classic dosyası açma

**NetCDF dosyası aç** seçeneğini seçin veya bir `.nc` dosyasını görüntüleyiciye bırakın. CDF-1 ve CDF-2, hava durumu, okyanus ve ızgara üzerindeki diğer bilimsel veriler için yaygın biçimlerdir. Küçük bir okyanus gözlemleri kümesini incelemek için **Örneği dene** seçeneğini kullanın. Görüntüleyici dosya başlığını ve kısa değer önizlemelerini tarayıcınızda yerel olarak okur.

## Değişkenleri, boyutları ve öznitelikleri inceleme

**Değişkenler** bölümünde bir değişken seçerek veri türünü, boyut sırasını, şeklini ve özniteliklerini görebilirsiniz. Birimler ve açıklamalar genellikle öznitelik olarak saklanır. **Boyutlar** bölümünde her boyutun uzunluğunu görebilir ve gözlemler eklendikçe büyüyebilen bir zaman ekseni gibi sınırsız bir boyutu belirleyebilirsiniz. Dosyanın tamamına ilişkin başlık, kaynak ve kurallar gibi bilgiler için **Genel öznitelikler** bölümünü açın.

## Saklanan değerleri yorumlama

**Saklanan değerler**, bir değişkenin başından dosyadaki sıraya göre alınan bir örneği gösterir. Değerler saklandıkları biçimde gösterilir. Paketlenmiş bir değişkenin öznitelikleri, saklanan sayıların `scale_factor`, `add_offset` ve `_FillValue` kullanılarak nasıl yorumlanacağını açıklayabilir. Bu görüntüleyici NetCDF Classic'in CDF-1 ve CDF-2 kodlamalarını okur. NetCDF-4 ve CDF-5 farklı kodlamalar kullanır.

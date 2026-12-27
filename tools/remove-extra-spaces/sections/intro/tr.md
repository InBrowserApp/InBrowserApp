## Satır sonlarını koruyarak fazla boşlukları silin

Bir web sayfasından, PDF’den veya elektronik tablodan metin yapıştırın. Varsayılan ayarlar her satırın başındaki ve sonundaki boşlukları siler ve art arda gelen normal boşlukları teke indirir. Örneğin `Yeşil   çay` ifadesi `Yeşil çay` olur. Satır sırası, boş satırlar ve sondaki satır sonu korunur. Sonucu kopyalayın veya UTF-8 metin dosyası olarak indirin. İşlem tarayıcınızda gerçekleşir.

## Sütunları kaydırmadan hücreleri temizleyin

Excel veya Google E-Tablolar’dan bir aralık kopyaladığınızda panoda genellikle hücreler sekmeyle, satırlar satır sonuyla ayrılır. Her hücreyi ayrı temizlemek için sekme dönüşümünü kapalı tutun. Art arda iki sekme hâlâ boş bir sütunu gösterir. Böylece sonucu aynı aralığa geri yapıştırabilirsiniz. Veriler düz metin olarak işlendiğinden hücrenin içinde sekme veya satır sonu varsa önizlemeyi kontrol edin.

Tabloyu düz metin satırlarına dönüştürmek için sekmeleri boşluğa çevirin ve tekrarlanan boşlukları teke indirme seçeneğini açık tutun. Yalnızca baştaki ve sondaki boşlukları silmek için hem bu seçeneği hem de bölünemez boşlukları değiştirmeyi kapatın. Kod veya sabit genişlikli verilerde girinti ve hizalamayı önizlemede kontrol edin.

## KIRP işlevinden sonra neden boşluk kalır?

Excel’de KIRP (TRIM) normal boşlukları (`U+0020`) işler. Web sayfalarında sayı ve birimin aynı satırda kalması için genellikle bölünemez boşluk (`U+00A0`) kullanılır. Bu araç temizlemeden önce bu karakteri ve dar bölünemez boşluğu (`U+202F`) normal boşlukla değiştirebilir. Satır bölme kurallarını korumak için seçeneği kapatın.

Tam genişlikli boşluklar ve sıfır genişlikli işaretler dahil diğer karakterler korunur. Gizli işaretleri bulmak için [Unicode Görünmez Karakter Denetleyici](../unicode-invisible-character-checker/) aracını, bölünmüş cümleleri birleştirmek için [Satır Sonlarını Kaldırma](../remove-line-breaks/) aracını kullanın.

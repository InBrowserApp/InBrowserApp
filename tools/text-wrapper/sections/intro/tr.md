## Karakter sınırına göre satır sonu ekleme

Düz metni yapıştırıp satır başına karakter sayısını belirleyin. Eklenen **satır sonu karakterleri** metni kopyaladığınızda veya UTF-8 dosyasını indirdiğinizde korunur. Dar ekranlarda önizleme yatay kaydırılır. Böylece görünen her satır çıktıda bir satıra karşılık gelir.

Git commit mesajının gövdesi için 72, düz metin e-posta için 78, README dosyası için 80 karakter deneyebilirsiniz. Bunlar öneri niteliğindedir. Araç görünür karakterleri (grafem kümelerini) sayar. Aksanlı bir harf veya aile emojisi birden fazla kod noktası içerse de tek karakter sayılabilir. Geniş bir karakter terminalde iki sütun kaplayabilir.

## Satır nereden bölünür?

Sınır 9 karakter olduğunda `one two three` iki satıra ayrılır. İlk satırda `one two`, ikinci satırda `three` yer alır. Öncelikle boşluklardan veya sekmelerden bölünür. Satır başındaki ve sonundaki boşluk ve sekmeler kaldırılır, art arda gelenler tek boşluğa dönüşür. Bu işlem kaynak kodundaki girintileri ve tablo hizalamasını bozabilir.

Mevcut satır sonları varsayılan olarak korunur. PDF’den bir paragraf yapıştırdığınızda önce paragraf içindeki satırları birleştirebilirsiniz. Tek satır sonları boşlukla değiştirilir, paragraflar arasındaki boş satırlar korunur.

Uzun bir URL veya tanımlayıcıyı ayrı bir satırda bütün tutmak için kelime bölmeyi kapatın. Böyle bir satır sınırı aşabilir. Yeni satır sonu eklemeden eskilerini silmek için [Satır Sonlarını Kaldırma](../remove-line-breaks/) aracını kullanın. Uzun bir iletiyi parçalar hâlinde göndermek için [Metin Bölücü](../text-splitter/) aracını deneyin.

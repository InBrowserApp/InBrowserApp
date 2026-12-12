## CSV dosyaları tek başlıkla nasıl birleştirilir?

İki veya daha fazla CSV ya da TSV dosyası seçin veya birlikte bırakın. Her dosyanın ilk satırı sütun adlarını sağlar. Önizleme, verilerin nasıl hizalandığını gösterir. Oklarla dosyaların sırasını değiştirin ve **Birleştirilmiş CSV dosyasını indir** seçeneğini seçin. Her dosyanın içindeki satırlar, yinelenenler dahil, özgün sıralarını korur.

## Sütunlar farklı sıradaysa ne olur?

Aylık raporları deneyin. Ocak raporunda `Order ID,Item,Units`, şubat raporunda `Item,Order ID,Region` bulunur. Birleştirilmiş dosyada şu sırayla dört sütun bulunur: `Order ID,Item,Units,Region`. Sütunun yeri değişmiş olsa bile şubat ayının sipariş numaraları `Order ID` altında yer alır. Ocak ayının bölgesi ve şubat ayının birimleri boş kalır.

Sütunlar ilk görüldükleri sırayla görünür. Başlığın etrafındaki boşluklar yok sayılır, ancak `SKU` ve `sku` ayrı sütunlardır. Birleştirmeden önce boş veya yinelenen başlıkları [CSV Düzenleyici](../csv-editor/) ile yeniden adlandırın. Bir satırın hangi rapordan geldiğini görmek için **Her satıra kaynak dosya adını ekle** seçeneğini seçin. `source_file` adlı bir sütun eklenir; bu ad kullanılıyorsa sonuna sayısal bir ek getirilir.

## Satırlar mı eklenmeli, kayıtlar kimliğe göre mi eşleştirilmeli?

Her dosya, farklı aylara ait siparişler gibi aynı türden başka bir kayıt grubu içeriyorsa satırları ekleyin. Bir dosyada siparişler, diğerinde müşteri bilgileri varsa bunları müşteri kimliğine göre eşleştirmek için [CSV Dosyalarını Sütuna Göre Birleştir](../join-csv-files/) aracını kullanın. Birleştirilmiş dosyayı içe aktarma için daha küçük parçalara bölmek üzere [CSV Bölücü](../csv-splitter/) aracını kullanın.

## Hangi CSV biçimleri desteklenir?

UTF-8 veya bayt sırası işaretli UTF-16 kullanın. Araç virgül, noktalı virgül, sekme ve dikey çizgi gibi yaygın ayırıcıları algılar. Ondalık virgüller algılamayı yanıltırsa noktalı virgülü ayırıcı olarak zorunlu kılmak için başlığın üstüne, ayrı bir satıra `sep=;` yazın. Tırnak içindeki satır sonlarını hücre içinde korur ve boş satırları atlar. İndirilen dosya, bayt sırası işareti içeren ve virgülle ayrılmış UTF-8 biçimindedir. `00123` gibi değerlerdeki sıfırlar CSV dosyasında korunur. Sıfırların elektronik tabloda görünmeye devam etmesi için bu sütunu metin olarak içe aktarın.

Birleştirme tarayıcınızda yapılır. Elektronik tablonun formül olarak çalıştırabileceği metinler dahil hücre değerleri korunur. Sonucu elektronik tabloda açmadan önce kaynağını bilmediğiniz dosyaları kontrol edin.

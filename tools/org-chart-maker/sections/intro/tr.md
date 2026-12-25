## Excel veya Google E-Tablolar’dan organizasyon şeması oluşturma

Üç sütunu sırasıyla **ad**, **yönetici** ve **unvan** olarak düzenleyin. Unvan isteğe bağlıdır. Hücreleri sütun başlıkları olmadan kopyalayıp örnek verilerin yerine yapıştırın. Şema tarayıcınızda güncellenir. Satırları virgülle ayrılmış değerler şeklinde de yazabilirsiniz. Araç, adları tarayıcınızda yerel olarak işler.

Örneğin ilk satıra `Alex,,Direktör` yazın. Ortadaki alan boş olduğu için Alex şemanın en üstünde yer alır. Sonraki satıra `Sam,Alex,Satış lideri`, onun altına da `Kim,Sam,Müşteri yöneticisi` yazın. Kim, Sam’e bağlıdır. Sam de Alex’e bağlıdır. Bir CSV alanında virgül varsa `"Lee, Sam",Alex,Satış` örneğindeki gibi alanı çift tırnak içine alın.

## Çalışanları yöneticilerine bağlama

Her yönetici için ayrı bir satır gerekir. Yönetici adı, büyük ve küçük harfler dahil her yerde aynı yazılmalıdır. Yöneticileri ekiplerinden sonra da listeleyebilirsiniz. Aynı yöneticiye bağlı kişiler, şemada girdiğiniz sırayla görünür.

Aynı adı taşıyan iki kişiyi ayırt etmek için adlarına soyadlarını veya sicil numaralarını ekleyin. Bu kişilerin yönetici olarak geçtiği her yerde aynı adları kullanın. Yalnızca bir kişinin yönetici alanını boş bırakın. En üstte tek kişinin yer aldığı bir şemada yönetici ilişkileri döngü oluşturamaz ve bir kişiye iki yönetici atanamaz.

## PNG mi SVG mi seçmelisiniz?

Şemayı bir sunum slaydına veya mesaja eklemek için PNG kullanın. SVG büyütüldüğünde netliğini korur ve geniş şemaları yazdırmak için uygundur. Küçük yazıları incelemek için **Gerçek boyut** seçeneğini kullanın. Her iki biçim de önizlemede görünmeyen dallar dahil şemanın tamamını içerir.

Ekip listenizi hazırlamak için [CSV Düzenleyici](/tr/tools/csv-editor/) aracını kullanın. Bir kişinin birden fazla yöneticiye bağlı olduğunu göstermek için [Mermaid Önizleyici](/tr/tools/mermaid-previewer/) aracını kullanın.

## CSV verileriyle Word şablonu nasıl doldurulur?

Word belgesinde değerin gelmesini istediğiniz yere `{{Name}}` gibi bir yer tutucu yazın. CSV dosyasında sütun başlığı olarak `Name` kullanın ve her alıcıya ait değeri ayrı bir satıra girin. **Word şablonu** ve **CSV verileri** alanlarından dosyaları seçin, ardından **Word dosyalarını oluştur** ve **ZIP indir** düğmelerini kullanın.

Örneğin, sertifika şablonuna `Tebrikler, {{Name}}!` yazın. Sütun başlığı `Name`, satırları ise `Alex` ve `Mina` olan bir CSV dosyası, adların doldurulduğu iki Word dosyası oluşturur. Dosyalar CSV satırlarının sırasına göre numaralandırılır.

## Şablon ve veriler nasıl hazırlanır?

Şablonu şifrelenmemiş bir DOCX dosyası olarak kaydedin. Metin yer tutucularını paragraflara, tablolara, üstbilgilere ve altbilgilere ekleyebilirsiniz. Eklenen metin, yer tutucunun biçimini alır. Bu nedenle alanları Word’de önceden biçimlendirebilirsiniz.

CSV dosyasının ilk satırına benzersiz sütun adları yazın. `{{First name}}` gibi yer tutucu adlarındaki boşlukları ve büyük-küçük harfleri aynen kullanın. Ek sütunlar CSV dosyasında kalabilir. Boş hücreler belgeye boş metin olarak aktarılır. Aksanlı ve Latin alfabesi dışındaki karakterleri korumak için elektronik tabloları UTF-8 kodlamalı CSV dosyası olarak kaydedin. `00123` gibi metin değerlerinin başındaki sıfırlar korunur.

## Doldurulan Word dosyalarını açma ve kontrol etme

ZIP arşivini açın ve diğerlerini göndermeden önce oluşturulan DOCX dosyalarından birini kontrol edin. Şablon, veriler ve oluşturulan dosyalar tarayıcınızda kalır. Sonucu [Microsoft Word Görüntüleyici](../microsoft-word-viewer/) ile açın veya iki dosya arasındaki ifade farklarını [Word Belgelerini Karşılaştır](../compare-word-documents/) aracıyla inceleyin.

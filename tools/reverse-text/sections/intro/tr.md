## Metin nasıl ters çevrilir?

Metni yapıştırın ve neyi ters çevireceğinizi seçin. Sonuç yazarken güncellenir. Bir belgeye veya hesap tablosuna yapıştırmak için **Sonucu kopyala** seçeneğini kullanın. Metin tarayıcınızda kalır.

- **Metnin tamamı**, satır sonları dahil son karakterden ilk karaktere doğru okunur. Örneğin `Hello!`, `!olleH` olur.
- **Her satırdaki karakterler**, satırları yerinden oynatmadan her birini tersten yazar. Kısa metinlerden oluşan bir sütun için kullanın.
- **Her satırdaki kelime sırası**, `one two three` ifadesini `three two one` yapar. Kelimeler boşluk içermeyen karakter gruplarıdır. Noktalama işaretleri kelimeyle birlikte taşınırken sekmeler ve tekrarlanan boşluklar dahil aralıklar sırasını korur.
- **Satır sırası**, son satırı başa taşır. Örneğin en eski kaydı önce okumak için bir günlüğü ters çevirin. Boş ve yinelenen satırlar korunur. Bu modda sondaki satır sonu en sonda kalır.

## Emojilere ve sağdan sola yazılan metne ne olur?

Karakterleri ters çevirirken tarayıcının Unicode grafem sınırları kullanılır. Bir harf ve birleşen aksanı veya ten rengine sahip bir emoji genellikle tek birim olarak taşınır. Metin alanları satır sonlarını LF biçimine dönüştürür.

Ters çevirme, karakterlerin saklanan sırasını değiştirir. Tarayıcı Arapça, İbranice, Latin harfleri ve sayıları karıştıran metinlere normal okuma yönlerini uygulamaya devam eder.

Bir listeyi alfabetik sıralamak için [metin satırı sıralama](/tr/tools/text-line-sorter/) aracını kullanın. Öğeleri rastgele sıralamak için [liste karıştırma](/tr/tools/list-randomizer/) aracını deneyin.

## JSON için metne kaçış karakterleri nasıl eklenir?

Metninizi **Düz metin** alanına yazın veya yapıştırın. **JSON dizesi** alanında çift tırnak içine alınmış tam bir değer görünür. Bu değeri `"message":` gibi bir anahtarın hemen sonuna yapıştırabilirsiniz. Örneğin `Bana "Merhaba" dedi.` cümlesi `"Bana \"Merhaba\" dedi."` biçimine dönüşür. Dizeyi tam göründüğü gibi kopyalamak için **Dizeyi kopyala** düğmesine basın. Metin bu tarayıcı sekmesinde kalır.

Çift tırnak `\"`, ters eğik çizgi `\\`, satır sonu `\n` ve sekme `\t` olarak yazılır. Örneğin Windows’ta `C:\notes\plan.txt` dosya yolu JSON’da `"C:\\notes\\plan.txt"` olur. Ters eğik çizgilerin ikişer kez yazılması, yolun başındaki `\n` dizisinin satır sonu olarak okunmasını önler. Harfleri ve emojileri JSON’da olduğu gibi bırakabilirsiniz.

## JSON dizesindeki kaçış karakterleri nasıl kaldırılır?

Bir günlük kaydından veya API yanıtından kopyaladığınız değeri **JSON dizesi** alanına yapıştırın. Dıştaki çift tırnakları da ekleyebilir veya yalnızca aralarındaki karakterleri yapıştırabilirsiniz. Hem `"first\nsecond"` hem de `first\nsecond` iki satırlık metin verir. **Metni kopyala** düğmesi bu satırları dıştaki tırnaklar olmadan kopyalar.

Araç kaçış dizilerini her seferinde yalnızca bir kez çözer. Örneğin `"first\\nsecond"` girdisi, tek satırlık `first\nsecond` sonucunu verir. Bu satırda ters eğik çizgiyi `n` harfi izler. Hata alırsanız yarım kalmış bir kaçış dizisi, doğrudan girilmiş bir satır sonu veya önünde ters eğik çizgi olmayan bir çift tırnak olup olmadığını kontrol edin. `\u00E9` gibi bir Unicode kaçış dizisi dört onaltılık basamak gerektirir.

## Bir JSON belgesi başka bir JSON değerinin içine nasıl yerleştirilir?

Bazı API’ler bir JSON belgesinin tamamını içeren bir dize bekler. **Düz metin** alanına `{"id":42}` yapıştırdığınızda `"{\"id\":42}"` sonucunu alırsınız. Araç belgeyi metin olarak işler. Boşluklar, satır sonları ve sayıların yazımı korunur. İçteki belgenin söz dizimi denetlenmez ve belge yeniden biçimlendirilmez.

Bir nesnenin veya dizinin tamamını kontrol etmek ve girintileri düzenlemek için [JSON Biçimlendirici](/tr/tools/json-formatter/) aracını açın. Harfleri `U+00E9` gibi Unicode kod noktalarıyla göstermek için [Unicode Kaçış / Kaçış Geri Alma](/tr/tools/unicode-escape-unescape/) aracını kullanın.

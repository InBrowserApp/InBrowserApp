## İki JSON dil dosyasını karşılaştırın

Özgün metni kaynak alanına, çevrilmiş metni çeviri alanına yapıştırın veya iki UTF-8 JSON dosyası açın. Küçük ekranlarda kaynak önce gelir. Rapor düzenleme sırasında güncellenir. Listeyi daraltmak için bir kategori seçin ve görünür satırların dışındakiler dahil eşleşen tüm bulguları kopyalayın. Her iki dosya da tarayıcınızda kalır.

## Eksik çeviri anahtarlarını bulun

Kaynak `{"menu":{"save":"Save"}}`, çeviri ise `{"menu":{}}` içeriyorsa eksik yol `$["menu"]["save"]` olur. `menu.save` adlı bir anahtar `$["menu.save"]` olarak görünür. Büyük ve küçük harfler önemlidir. Diziler sıfırdan başlayan indeksler kullanır. Bir grubun tamamı eksikse rapor grubu bir kez listeler.

Fazladan anahtar yalnızca çeviride bulunur. Boş çeviri, kaynakta metin varken boş veya yalnızca boşluk karakterlerinden oluşan bir dizedir. Bir dizeyi sayı, nesne, dizi veya `null` ile değiştirmek türünü değiştirir. Aynı nesnedeki yinelenen anahtarlar karşılaştırmadan önce düzeltilmelidir.

## Çevrilmiş iletilerde yer tutucuları kontrol edin

`Hello, {{name}}!` metnini `Bonjour, {{nom}} !` olarak değiştirmek, uygulamanın aradığı değişkeni de değiştirir. Denetleyici `{{name}}`, `{count}` ve `{0}` gibi basit işaretleri karşılaştırır. İşaretlerin yeri değişebilir, ancak adları, süslü ayraç biçimleri ve tekrar sayıları eşleşmelidir.

Normal ifade değişiklikleri yok sayılır. Dil bilgisini, çoğul kurallarını ve karmaşık ICU iletilerini ayrıca gözden geçirin. Değerlerin tamamını karşılaştırmak için [JSON yol farkı aracını](/tr/tools/json-diff-path/) kullanın. İki dilli çeviri dosyaları için [XLIFF / PO çeviri denetleyicisini](/tr/tools/xliff-po-translation-checker/) kullanın.

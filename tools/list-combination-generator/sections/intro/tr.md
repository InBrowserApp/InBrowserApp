## Tüm kombinasyonlar nasıl oluşturulur?

Her sütunu ayrı bir listeye yapıştırın. **Liste ekle** düğmesiyle en fazla altı liste kullanabilirsiniz. Satır başındaki ve sonundaki boşluklar, boş satırlar ve aynı listedeki tekrarlar atlanır. Büyük ve küçük harfler farklı kabul edilir.

İki gömlek rengi (`BK`, `WH`) ve üç beden (`S`, `M`, `L`) kısa çizgiyle birleştirildiğinde altı satır oluşur: `BK-S`, `BK-M`, `BK-L`, `WH-S`, `WH-M`, `WH-L`. Anahtar kelimeler arasında boşluk kullanın veya kodları bitişik yazmak için ayırıcıyı boş bırakın.

## Kaç satır oluşur?

Her satırda her listeden bir öğe yer alır. Satır sayısı için listelerin uzunluklarını çarpın. İki kumaş seçeneği eklediğinizde **2 × 3 × 2 = 12** farklı ürün elde edersiniz. En hızlı son listedeki öğe değişir. Bu işleme Kartezyen çarpım veya çapraz birleştirme denir. Tek bir kümeden kaç farklı seçim yapılabileceğini [permütasyon ve kombinasyon hesaplayıcıyla](../permutation-combination-calculator/) bulun.

## Metni kopyalama veya sütunları indirme

Önizlemede ilk 100 satır görünür. Sınırlar içinde tüm metni kopyalayabilir veya tüm satırları CSV olarak indirebilirsiniz. Her liste ayrı bir başlıklı sütunda yer alır. Birleşik metinler aynı olsa da satırlar korunur. Başlıkları [CSV düzenleyicide](../csv-editor/) değiştirebilirsiniz. Formüllerin çalıştırılma riskini azaltmak için `=`, `+`, `-`, `@` karakterlerinden biriyle başlayan değerlerin önüne tek tırnak eklenir. Tüm işlemler tarayıcıda yapılır.

Önizlemede uzun öğeler üç noktayla kısaltılır. CSV koruması noktalı virgülden veya sekme karakterinden sonra da uygulanır (`A;=B` → `A;'=B`). Öğeleri ek tek tırnak olmadan tam olarak almak için metni kopyalayın.

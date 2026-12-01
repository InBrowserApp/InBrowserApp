## CSS seçicilerinin özgüllüğünü hesaplayın ve karşılaştırın

Bir seçici veya virgülle ayrılmış bir seçici listesi yapıştırıp ağırlıkları yan yana karşılaştırın. `#app .link, nav a:hover` örneğini deneyin. Birden çok seçiciyi karşılaştırdığınızda en yüksek ağırlık işaretlenir. En yüksek ağırlığa sahip birden fazla seçici varsa hepsi işaretlenir.

## Özgüllüğü oluşturan üç sayıyı okuyun

İlk sayı kimlik (ID) seçicilerini, ikinci sayı sınıfları, öznitelikleri ve sözde sınıfları, üçüncü sayı ise tür seçicilerini ve sözde öğeleri sayar. Sayıları soldan sağa karşılaştırın. Örneğin, ilk sayı daha büyük olduğu için `(1, 0, 0)`, `(0, 10, 0)` değerinden daha yüksek önceliğe sahiptir. Evrensel seçici `*` ve seçici birleştiricileri özgüllüğe katkıda bulunmaz.

## İşlevsel sözde sınıfları hesaba katın

`:where()` içindeki seçiciler dahil olmak üzere özgüllüğe katkıda bulunmaz. `:is()`, `:not()` ve `:has()` argüman listesindeki en özgül seçiciyi kullanır. `:nth-child()` ve `:nth-last-child()` için sözde sınıfın kendisi sayılır ve bir `of` listesi varsa listedeki en yüksek özgüllük eklenir. `& .link` gibi iç içe seçicilerde `&` yerine üst kuralın seçici listesini `:is()` içinde yazın. Örneğin, `#app, .panel` altında iç içe bir kural için `:is(#app, .panel) .link` kullanın.

## Özgüllüğün stil önceliğindeki yerini anlayın

Özgüllük, aynı öğeyle eşleşen seçicileri, bildirimlerin kaynağı, önem düzeyi ve kademeli stil katmanı aynı olduğunda karşılaştırır. Kapsam köküne yakınlık ve kaynak kodundaki sıra eşitliği bozabilir. Satır içi stiller dahil olmak üzere bir öğenin tüm stil önceliği kurallarını görmek için tarayıcınızın geliştirici araçlarını kullanın.

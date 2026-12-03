## Hedef ve ölçülen Lab renklerini karşılaştırın

Baskı provalarında, ambalaj numunelerinde ve üretim partilerinde renk ölçümlerini toplu olarak kontrol etmek için Delta E 2000 hesaplayıcıyı kullanın. Bir CSV açın veya elektronik tablodan satırları yapıştırın. Her satır bir hedef rengi ölçülen bir numuneyle eşleştirir. İki CIELAB değer kümesi aynı ölçüm koşullarına, aynı aydınlatıcıya ve aynı gözlemciye dayanmalıdır.

Veri biçimini görmek için **Örnekle dene** düğmesini seçin. Zorunlu sütunlar `target_l`, `target_a`, `target_b`, `measured_l`, `measured_a` ve `measured_b` sütunlarıdır. İsterseniz `sample` sütununa bir ad veya kimlik yazabilirsiniz. Sütun sırası serbesttir.

## Numuneleri toleransa göre inceleyin

CIEDE2000, açıklık, kroma ve renk tonu farklarını ΔE00 ile gösterilen tek bir renk farkı değerinde birleştirir. Sıfır, girilen Lab koordinatlarının aynı olduğunu gösterir. İşiniz için belirlenen toleransı kullanın. Örnekteki mavi renk çiftinin ΔE00 değeri 2,0425’tir. Tolerans 2 olduğunda bu numune incelenmelidir. Tolerans 2,1 olduğunda numune sınırın içinde kalır. Karşılaştırmada yuvarlanmamış sonuç kullanılır. Değeri sınıra eşit numuneler tolerans içindedir.

Toleransı aşan numuneleri ve düzeltilmesi gereken değerleri bulmak için **İncelenecek satırları göster** seçeneğini kullanın. Lab koordinatları eksik veya okunamayan satırlarda renk farkı hesaplanmaz.

## Renk farkı raporunu indirin

Sonuç CSV’sinde her numune, her iki Lab değer kümesi, tolerans, ΔE00 sonucu ve durum yer alır. Filtre yalnızca ekranda görünen satırları değiştirir. İndirilen CSV tüm grubu içerir. Dosyayı tedarikçinizle paylaşabilir veya ölçüm kayıtlarıyla birlikte saklayabilirsiniz. Veriler tarayıcınızda işlenir.

[Sharma, Wu ve Dalal’ın uygulama notları ve test verileri](https://www.hajim.rochester.edu/ece/sites/gsharma/ciede2000/)

## Normal Q-Q grafiği nasıl okunur?

Ölçümleri veya model artıklarını tek sütun olarak A örneklemine yapıştırın. Düşey eksen sıralanmış gözlemleri, yatay eksen ise bunlara karşılık gelen standart normal dağılım kantillerini gösterir. Noktalar bir doğruya yakın diziliyorsa örneklemin dağılımı genel hatlarıyla normal dağılıma benzer.

Örnekte ortadaki değer olan 6, standart normal dağılımda değeri 0 olan kantille eşleşir. En büyük gözlem olan 15, referans doğrusunun üzerinde yer alır. Bu değer, verilerin orta bölümündeki yayılıma göre beklenenden büyüktür. Bir gözlemi olağan dışı saymadan önce asıl kaydı ve yakın noktaların oluşturduğu örüntüyü kontrol edin. Q-Q grafiği tek başına normalliği kanıtlamaz.

## Normal dağılım kantilleri ve referans doğrusu nasıl hesaplanır?

Sıralanmış n değer arasında i sırasındaki gözlem için grafikte kullanılan olasılık `(i − a) / (n + 1 − 2a)` formülüyle hesaplanır. R'deki `ppoints` işlevinde olduğu gibi, gözlem sayısı 10 veya daha azsa a değeri 3/8, daha büyük örneklemlerde 1/2 alınır. Standart normal dağılımın birikimli dağılım fonksiyonunun tersi her olasılığı yatay eksendeki bir konuma dönüştürür. Farklı çizim yöntemleri kuyruklardaki noktaların yerini biraz değiştirebilir.

Referans doğrusu, örneklemin birinci ve üçüncü çeyrekliklerini kuramsal karşılıklarıyla eşleştiren iki noktadan geçer. Örnekte bu çeyreklikler 4 ve 8'dir. Hesaplamada ardışık sıralardaki değerler arasında doğrusal enterpolasyon yapılır. Tekrarlanan değerler örneklemde kalır ve yatay basamaklar oluşturabilir. İki çeyreklik eşitse doğru çizilmez.

## Farklı büyüklükteki iki örneklemi nasıl karşılaştırırım?

İki örneklemde de aynı birimleri kullanın. A yatay, B düşey eksende gösterilir. Her liste ayrı sıralanır. Uzunluklar eşitse önce en küçük değerler, sonra ikinci en küçük değerler sırayla eşleştirilir. Uzunluklar farklıysa çift sayısını kısa liste belirler. Uzun listede %0'daki en küçük değerden %100'deki en büyük değere kadar tüm ara sıralar kullanılarak doğrusal enterpolasyon yapılır.

Örnekte altı çiftin ikincisi %20 konumundadır. Bu konumda A değeri 3,6 ve B değeri 4'tür. B daha büyük olduğu için nokta `y = x` doğrusunun üst tarafında yer alır. Noktaların doğruya yaklaşık paralel biçimde kayması konum farkına, eğimin değişmesi ise yayılım farkına işaret edebilir. Noktalar üst üste gelse bile CSV tüm çiftleri içerir.

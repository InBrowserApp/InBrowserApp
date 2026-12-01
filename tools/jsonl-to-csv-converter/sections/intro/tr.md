## JSON Lines verilerini CSV’ye dönüştürme

JSON Lines (JSONL veya NDJSON) verilerini yapıştırın ya da cihazınızdan UTF-8 kodlu bir dosya açın. Her satıra bir JSON nesnesi yazın. Bir ayırıcı seçip **CSV’ye dönüştür** düğmesine tıklayın. Sonucu Excel, Google E-Tablolar veya başka bir veri aracında kullanmak için kopyalayın ya da indirin. Dönüştürme tarayıcınızda yapılır.

## Kayıtlar nasıl satıra dönüşür?

Her nesne bir satıra dönüşür. Tüm kayıtlardaki anahtarlar ilk göründükleri sırayla sütun başlıklarını oluşturur. Böylece ilerideki satırlarda görünen alanlar da kendi sütununu alır. Eksik alanlar ve JSON `null` değerleri boş hücreye dönüşür. Boş satırlar atlanır. İç içe nesneler ve diziler hücre içinde JSON biçiminde kalır, böylece daha sonra yapılandırılmış veri olarak okunabilir.

Örneğin ilk kayıtta `id` ve `status`, ikinci kayıtta `id` ve `tags` alanları varsa `id`, `status` ve `tags` sütunları oluşur. İlk satırın `tags` hücresi boş kalır. İkinci satırın `status` hücresi boş kalırken `["beta","mobile"]` dizisinin tamamı `tags` hücresinde yer alabilir.

## CSV’yi e-tabloda açma

Standart CSV için virgül, içe aktarma ayarlarınız gerektiriyorsa noktalı virgül veya sekmeyle ayrılmış değerler için sekme kullanın. Güvenmediğiniz kayıtları e-tabloda açarken **Formülleri metin olarak işle** seçeneğini açık bırakın. Bu seçenek, formül olarak yorumlanabilecek hücre metinlerinin ve başlıkların başına kesme işareti ekler. Verileri alacak sistem özgün metni bekliyorsa seçeneği kapatın.

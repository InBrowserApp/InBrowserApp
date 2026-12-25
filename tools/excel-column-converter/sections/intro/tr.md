## Excel sütun harflerini numaralara ve tersine dönüştürün

`AA` gibi bir sütun etiketi, `27` gibi bir sayı veya `$AA$12` gibi bir hücre başvurusu girin. Üçü de aynı sütunu belirtir. Birden fazla girdiyi sırayla dönüştürmek için yapıştırın. Bir elektronik tabloya her satıra bir değer gelecek şekilde yapıştırmak için istediğiniz çıktıyı kopyalayın.

Örneğin `Z AA 52 $BC$7`, **Z, AA, AZ, BC** harflerini ve **26, 27, 52, 55** sütun numaralarını verir. Dönüştürücü tekrarları korur ve sütunu hesaplarken satırı dikkate almaz. Sayfa adı veya aralık içermeyen tekil başvurular kullanın.

## AA neden Z'den sonra gelir?

Excel, A ile Z arasındaki harflere 1 ile 26 arasındaki değerleri atar. Soldaki her basamağın değeri 26 katına çıkar. Örneğin `BC = 2 × 26 + 3 = 55`. Bir sayıyı harfe dönüştürmek için 26 ile bölümünden kalanı almadan önce bir çıkarın. Böylece sıfır kalanı A'yı temsil eder.

Modern Excel çalışma sayfaları **A ile XFD** (1 ile 16384) arasında sütun ve en fazla 1048576 satır içerir. Excel'de `=SÜTUN(BC7)` 55 döndürür.

## Sütun numaraları ve sıfır tabanlı indisler

Excel ilk sütunu 1 olarak sayar. Birçok programlama dilinde dizinin ilk öğesi 0'dan sayılır; bu nedenle A'dan başlayan bir satırda BC, 54 indisine karşılık gelir. Daha sonraki bir sütundan başlayan bir seçimde bunun yerine seçimin ilk sütun numarasını çıkarın.

Bir çalışma kitabını kontrol etmek için [Excel görüntüleyiciyi](/tools/xlsx-viewer/), bir veri dosyasındaki alanların sırasını incelemek için [CSV düzenleyiciyi](/tools/csv-editor/) kullanın.

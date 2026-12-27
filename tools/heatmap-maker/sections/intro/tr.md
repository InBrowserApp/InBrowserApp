## Elektronik tablodan nasıl ısı haritası oluşturulur?

Dikdörtgen bir hücre aralığını kopyalayıp tablo verileri alanına yapıştırın. İlk satır ve ilk sütunda adlar varsa bunları da kopyalayın. Yalnızca sayıları yapıştırıyorsanız iki ad seçeneğini de kapatın. Her hücrenin değeri ve konumu korunur. Önce tek tek kayıtları bir tabloda özetlemek için [pivot tablo oluşturucuyu](../pivot-table-generator/) kullanın.

Eksik verinin iki yanındaki ayırıcıları koruyun. Örneğin `A;12;;0` satırında A mağazası için ilk değer 12, ikinci ölçüm eksik, üçüncü değer ise kayıtlı bir sıfırdır. Boş hücreler eğik çizgiyle gösterilir ve renk ölçeğinin sınırlarını etkilemez.

## Hangi renk ölçeğini seçmeliyim?

Aynı birimdeki ölçümleri karşılaştırmak için tüm tabloya tek ölçek uygulayın. Elektronik tablolardaki koşullu biçimlendirmede olduğu gibi hücrelerin rengi değere göre değişir. En düşük değer en açık, en yüksek değer en koyu tonu alır. 10 ile 50 arasındaki bir ölçekte 30 tam ortaya denk gelir.

Her mağazada değerlerin en yüksek ve en düşük olduğu günleri bulmak için satır bazında, aynı gün içinde mağazaları karşılaştırmak için sütun bazında ölçek kullanın. Bir satırda değerler 10 ile 50, diğerinde 20 ile 100 arasındaysa ilk satırdaki 30 ile ikinci satırdaki 60 aynı orta tonu alır. Bir satırdaki veya sütundaki tüm sayılar eşitse yine orta ton kullanılır.

## Kazanç ve kayıpları nasıl gösteririm?

Artı ve eksi farkları göstermek için sıfır merkezli ölçeği seçin. Negatif değerler turuncu, pozitif değerler mavi görünür. Ölçeğin iki ucu sıfıra eşit uzaklıktadır. En düşük değer −8 ve en yüksek değer 12 ise renk göstergesi −12 ile 12 arasını kapsar.

Kesin karşılaştırmalar için sayıları görünür bırakın veya örüntüleri görmek için gizleyin. Haritanın altındaki tabloda orijinal değerler korunur. Sunum için PNG, düzenlemek için SVG indirin.

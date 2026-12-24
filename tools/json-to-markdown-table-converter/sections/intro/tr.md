## JSON dizisini Markdown tablosuna dönüştürün

Bir nesne dizisi yapıştırın veya UTF-8 JSON dosyası açın. Her nesne bir satır olur. Dizide daha sonra bulunan alanlar için de sütun oluşturulur. Önizlemeyi kontrol edip Markdown’ı GitHub README, issue veya pull request içine kopyalayın. Ayrıca `.md` dosyası indirebilirsiniz.

Örneğin `[{"name":"Maya","score":0},{"name":"Leo"}]`, `name` ve `score` sütunlarıyla iki satır oluşturur. Maya’nın puanı `0`’dır. Alan eksik olduğundan Leo’nun hücresi boştur. Açık bir `null`, `null` metni olarak görünür. Büyük sayısal kimliklerin rakamları korunur.

## İç içe alanlar ve diziler

Genişletme açıkken `{"contact":{"city":"Oslo"}}`, `contact.city` adlı sütunu oluşturur. Düz bir anahtardaki nokta, iç içe yoldan ayırt edilmesi için ters eğik çizgiyle işaretlenir. Nesneyi sıkıştırılmış JSON olarak tutmak için genişletmeyi kapatın. Diziler her zaman tek hücrede kalır.

Yanıt kayıtları `data` gibi bir alan içinde kapsıyorsa yalnızca o diziyi kopyalayın. Yapıyı incelemek için önce [JSON biçimlendiriciyi](/tr/tools/json-formatter/) kullanın.

## Markdown karakterlerine ne olur?

Dönüştürücü, `A|B` gibi bir değerin tek hücrede kalması için dikey çizgileri ve biçimlendirme karakterlerini kaçışlar. Dizelerdeki satır sonları `<br>` olur. Önizleme verileri gösterir. Otomatik bağlantılar gibi görüntüleme ayrıntıları hedefe bağlıdır. Hizalamayı veya tek tek hücreleri değiştirmek için [Markdown tablo düzenleyicisini](/tr/tools/markdown-table-editor/) kullanın.

İşlem tarayıcınızda kalır. Girdi boş hücreler dahil 64 KiB, 50 sütun ve 2.000 veri hücresiyle sınırlıdır.

## İki ikili dosya nasıl karşılaştırılır?

İki dosyayı seçip **Dosyaları karşılaştır** seçeneğine tıklayın. Arşivleri, üretici yazılımı görüntülerini, dışa aktarılmış verileri ve diğer dosyaları karşılaştırabilirsiniz. Araç eşleşen bayt konumlarını parçalar halinde okur ve her farkı sayar. Her iki dosya tarayıcınızda okunur ve cihazınızda kalır.

## Uzaklıkları ve onaltılık baytları okuma

Uzaklık her dosyanın başında sıfırdan sayılır. Örneğin `0x00000010`, uzaklık 16, yani on yedinci bayttır. Aynı konum birinci dosyada `7F`, ikinci dosyada `80` içeriyorsa bu, farklı bir bayt konumudur. Tablo ilk 64 farkı sırayla gösterir; toplam ise farklı olan tüm konumları içerir.

## Farklı uzunluktaki dosyaları karşılaştırma

Dosyalardan biri daha kısaysa tablo, erişemediği konumlarda **Dosya sonu** gösterir. 100 baytlık bir dosya, 104 baytlık bir dosyanın ilk 100 baytıyla aynıysa ilk fark uzaklık 100’dedir ve toplam dört fark vardır. Karşılaştırma eşleşen uzaklıkları kullandığı için eklenen bir bayt dosyanın kalanını kaydırabilir ve sonraki birçok konumun farklı olmasına yol açabilir.

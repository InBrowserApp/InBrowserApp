## Dosya parçalara nasıl bölünür?

**Dosyayı böl** altında bir dosya seçin ve en büyük parça boyutunu ayarlayın. 250 MiB boyutundaki bir dosyayı 100 MiB boyutunda bölmek, iki adet 100 MiB ve bir adet 50 MiB parça oluşturur. Parçaları tek tek indirin veya birlikte kaydetmek için **Parçaları ZIP olarak indir** seçeneğini kullanın. Aktarılacak ayrı parçaları almak için ZIP dosyasını çıkarın.

## Numaralı dosya parçaları nasıl birleştirilir?

**Parçaları birleştir** bölümünü açın ve bir dosyanın tüm parçalarını seçin. Araç parça numaralarını dosya adlarından okur ve parçaları sayısal sıraya koyar. `backup.bin.part001-of-003` gibi adları ve `backup.bin.001` gibi basit numaralı son ekleri destekler. Küme hazır olduğunda `backup.bin` dosyasını geri almak için **Birleştirilmiş dosyayı indir** seçeneğini seçin.

## Tüm parçaların bulunduğunu kontrol edin

Oluşturulan her dosyanın adını, numarası ve toplam sayısıyla birlikte koruyun. Üç parçalık bir kümede `backup.bin.part001-of-003` ve `backup.bin.part002-of-003`, araca 3. parçanın eksik olduğunu gösterir. Basit `.001` parçalarının adları sıralarını belirtir. Bu biçimi birleştirirken son parça dahil tüm kümeyi seçin. Bölme ve birleştirme ham baytlarla çalışır ve cihazınızda gerçekleşir.

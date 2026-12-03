## FLAC veya WAV albümü CUE dosyasıyla parçalara ayırma

1. Albümün tamamını içeren ses dosyasını ve ona ait `.cue` dosyasını seçin veya sürükleyip bırakın. İki dosyayı birlikte ya da tek tek ekleyebilirsiniz.
2. Parça listesindeki adları, başlangıç zamanlarını ve süreleri kontrol edin. Zamanlar uyuşmuyorsa albümle birlikte gelen CUE dosyasını kullanın.
3. **Parçalara ayır** seçeneğini kullanın. İstediğiniz parçayı tek başına indirin veya albümün tamamını kaydetmek için **Tümünü ZIP olarak indir** seçeneğini kullanın.

FLAC albümlerde parçalar FLAC, PCM WAV albümlerde WAV olarak kaydedilir. Araç, 16 ve 24 bit sesi destekler ve ses örneklerini, örnekleme hızını ve kanalları korur. Dosya adları parça numarasını ve adını içerir. Parça adı, sanatçı, albüm ve parça numarası gibi mevcut bilgiler çıktı dosyalarının etiketlerine yazılır. Dosyalar cihazınızda işlenir.

## CUE dosyası parça sınırlarını nasıl belirler?

CUE dosyası, tek bir ses kaydındaki parçaları listeleyen bir metin dosyasıdır. Her `INDEX 01` satırı, bir parçanın başlangıcını dakika, saniye ve CD karesi olarak belirtir. Örneğin `03:12:37`, 3 dakika, 12 saniye ve bir saniyenin 37/75'i anlamına gelir. Araç, kaydı bu konumlara karşılık gelen ses örneklerinden böler.

`INDEX 00` ile onu izleyen `INDEX 01` arasında yer alan parça öncesi ses, bir önceki parçanın sonunda kalır. İlk parçanın başlangıcından önceki ses de 1. parçaya eklenir. Böylece kaydın tamamı korunur. CUE dosyası birden çok dosyaya işaret ediyorsa bölmek istediğiniz albüm dosyasına ait bir CUE dosyası kullanın.

## Bazı parça adlarında neden bozuk karakterler görünüyor?

Eski CUE dosyaları bölgesel bir karakter kodlaması kullanabilir. **CUE karakter kodlaması** seçeneği görünüyorsa albümü bölmeden önce parça adlarını doğru gösteren kodlamayı seçin. CUE dosyasını bir metin düzenleyicide UTF-8 olarak kaydedip yeniden açabilirsiniz.

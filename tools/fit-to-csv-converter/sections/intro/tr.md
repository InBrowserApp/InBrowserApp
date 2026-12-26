## FIT dosyasından antrenman örneklerini dışa aktarın

Garmin saatinden, bisiklet bilgisayarından veya antrenman uygulamasından bir `.fit` etkinliği ya da rotası açın. Önizlemeyi kontrol edip Excel veya başka bir elektronik tablo için UTF-8 CSV indirin. İşlem tarayıcınızda kalır. GPS koordinatları varsayılan olarak kapalıdır. Onlar olmadan bile zaman damgaları ve sensör okumaları kişisel olabilir.

## CSV nasıl okunur?

Her FIT kaydı özgün sırada bir satır olur. Kayıt aralıkları değişebilir. Antrenmanı zamana göre çizmek için UTC zaman damgalarını kullanın. Göreli zaman damgaları takvim tarihine dönüşmez. Dosya birleştirilmiş birden fazla FIT dosyası içeriyorsa dosya numarası her parçayı tanımlar.

Sütunlar yalnızca veri varsa görünür. Boş hücreler eksik ölçüm anlamına gelir. Örneğin kapalı alan bisiklet seansında GPS izi olmadan `power_w` ve `heart_rate_bpm` bulunabilir. 0 W okuması sıfır kalır. Hız metre/saniye, mesafe ve rakım metre cinsindendir. Gelişmiş hız ve rakım standart alanların önüne geçer.

## Dışa aktarmada neler yer almaz?

CSV sabit İngilizce sütun adları ve ondalık noktalar kullanır. Yaygın kayıt alanlarını kapsar; tur özetlerini, olayları ve özel geliştirici alanlarını atlar. Kadans kaydedildiği gibi dakikadaki döngü sayısıdır ve koşu uygulamasındaki dakika başına adımdan farklı olabilir. Rotayı incelemek veya GPX indirmek için [FIT görüntüleyiciyi](../fit-viewer/) açın. GPX izi için [GPX’ten CSV’ye](../gpx-to-csv-converter/) aracını kullanın.

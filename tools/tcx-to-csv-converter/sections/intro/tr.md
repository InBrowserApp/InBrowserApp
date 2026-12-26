## TCX antrenman verilerini Excel için dışa aktarın

UTF-8 kodlu bir `.tcx` etkinliği veya rotası açın, önizlemeyi kontrol edin ve UTF-8 CSV dosyasını indirin. Her iz noktası dosya sırasına göre bir satır olur. Örnekleri gruplamak için tur ve iz numaralarını kullanın. Zaman damgaları özgün saat dilimi farklarını korur. Kayıt aralıkları değişebileceğinden grafiklerde zaman sütununu kullanın.

## Ölçümleri okuma

Yalnızca veri içeren sütunlar görünür. Örneğin kapalı alanda bisiklet sürüşünde rota olmadan `heart_rate_bpm` ve `power_w` bulunabilir. Boş hücre, ölçümün eksik veya geçersiz olduğunu gösterir. Kaydedilmiş 0 W sıfır kalır. Mesafe ve rakım metre, hız ise metre/saniye cinsindendir.

Hız, güç ve koşu kadansı Garmin TPX uzantılarından gelir. CSV, koşu kadansını bisiklet kadansından ayrı tutar ve dakika başına özgün sayıyı bildirir. Bazı cihazlar çift adımları sayar, bu nedenle 85 değeri dakikada 170 adıma karşılık gelebilir.

## Neler gizli kalır?

İşleme tarayıcınızda yapılır. GPS koordinatları varsayılan olarak kapalıdır. CSV İngilizce sütun başlıkları ve ondalık noktaları kullanır, adları, notları ve tur özetlerini atlar. Zamanlar ve sensör ölçümleri yine de bir antrenmanı tanımlayabilir. Bir rotayı incelemek için [TCX görüntüleyiciyi](../tcx-viewer/) açın. FIT dosyası için [FIT CSV dönüştürücüyü](../fit-to-csv-converter/) kullanın.

## Çalma listesini elektronik tabloya dönüştürme

İlk on girdiyi incelemek için UTF-8 M3U veya M3U8 dosyası açın. Parçaları süreye göre sıralamak, yinelenen yolları kontrol etmek veya kanal gruplarını Excel ya da LibreOffice’te karşılaştırmak için CSV indirin. `#` ile başlamayan her boş olmayan satır bir konum sağlar. Dönüştürücü özgün sırayı ve yinelenen girdileri korur.

Örneğin `#EXTINF:183,Evening walk` ardından `Music/walk.flac` gelirse satır Evening walk başlığını, bu göreli yolu ve 183 saniyelik süreyi içerir. Meta veri içermeyen düz yol başlık ve süreyi boş bırakır. Dosyaları taşıdıktan sonra klasör adlarını güncellemek için [M3U yol dönüştürücüsünü](/tr/tools/m3u-path-converter/) kullanın.

## Hangi IPTV alanları dahil edilir?

CSV yedi sütun kullanır. `title`, `location`, `group` ve `duration_seconds` ardından `tvg-id`, `tvg-name` ve `tvg-logo` gelir. Başlıklar virgül içerebilir. `-1` gibi negatif süre uzunluğun bilinmediği anlamına gelir ve süreyi boş bırakır. Logo URL’leri metin olarak dışa aktarılır.

Dönüştürücü girdideki `group-title` değerini okur ve bir kanal dizisi için `#EXTGRP` destekler. Boş grup yönergesi veya açık bir grup başlığı önceki gruplamayı bitirir. Oynatıcı seçenekleri ve diğer yorumlar atlanır. `#EXT-X-` yönergeli HLS manifesti bir akışı tanımlar ve burada dönüştürülemez. Normal bir çalma listesindeki kanal yine de HLS URL’sine işaret edebilir.

## CSV dosyasını Excel’de açma

CSV’yi virgül ayırıcılı UTF-8 olarak içe aktarın. Baştaki sıfırları korumak ve otomatik dönüşümleri önlemek için ID ve konum sütunlarını metne ayarlayın. Formüle benzeyen hücreler kesme işaretiyle korunur. Paylaşmadan önce özel yolları ve erişim belirteçlerini inceleyin. Dosyalar tarayıcınızda kalır ve medya adreslerine erişilmez.

Hassas sütunları kaldırmak için [CSV düzenleyicisini](/tr/tools/csv-editor/), çalışma kitabı oluşturmak için [CSV’den XLSX’e dönüştürücüyü](/tr/tools/csv-to-xlsx-converter/) kullanın.

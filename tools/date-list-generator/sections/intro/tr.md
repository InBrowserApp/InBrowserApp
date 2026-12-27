## İki tarih arasındaki tüm tarihler nasıl listelenir?

Başlangıç ve bitiş tarihlerini seçin. Her takvim günü için **Gün** seçeneğini ve **1** aralığını bırakın veya başlangıç tarihinden itibaren iki haftada bir listelemek için **Hafta** seçip **2** girin. Bitiş tarihi yalnızca takvime uyuyorsa görünür. Yalnızca hafta içini veya hafta sonunu listelemek için ilgili günleri seçin.

Örneğin cuma `2026-05-01` ile salı `2026-05-05` arasında **Pazartesiden cumaya** seçeneği 1, 4 ve 5 Mayıs tarihlerini verir. Resmî tatiller dahildir. Belirli tatilleri hariç tutarak iş günlerini saymak için [iş günü hesaplayıcısını](../business-days-calculator/) kullanın.

## Ayın 29, 30 veya 31. gününde ne olur?

Aylık tarihler ayın ilk seçilen gününü izler. `2024-01-31` ile başlayan liste `2024-02-29`, `2024-03-31` ve `2024-04-30` ile devam eder. 30 Nisan'dan başlandığında, 30 Nisan ayın son günü olsa da sıradaki tarih 30 Mayıs olur. Daha karmaşık takvim kuralları için [RRULE test aracını](../rrule-tester/) deneyin.

## Tarihleri Excel veya Google Sheets'e yapıştırın

Varsayılan `YYYY-MM-DD` biçimi, metin olarak sıralandığında yıl, ay ve gün sırasını korur. `03/04/2026` gibi bir tarih, bölgesel ayarlara göre 4 Mart veya 3 Nisan anlamına gelebilir. Görünümü aynen korumak için yapıştırmadan önce hedef sütunu metin olarak biçimlendirin.

Gün adını bir sekme karakterinden sonra yerleştirmek için haftanın günü sütununu ekleyin. Listeyi kopyalayın veya her satırda bir tarih bulunan UTF-8 metin dosyasını indirin. Listeler en fazla 10.000 tarih içerebilir. Takvim tarihleri Gregoryen artık yıllarını izler ve yaz saati uygulamasıyla kaymaz.

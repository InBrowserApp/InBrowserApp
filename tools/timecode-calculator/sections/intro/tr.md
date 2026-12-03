## Kareler SMPTE zaman koduna nasıl dönüştürülür?

Kurgu sekansınızla aynı kare hızını ve sayım modunu seçin. **Kareden zaman koduna** modunda kare sayısını girip çıkan zaman kodunu çekim raporuna, altyazı zamanlama listesine veya zaman çizelgesi işaretçisine kopyalayın. Belirli bir zaman kodundaki karenin numarasını bulmak için **Zaman kodundan kareye** modunu kullanın. Dört zaman kodu alanını ayırıcılarıyla birlikte yapıştırabilir veya sekiz rakamı art arda yazabilirsiniz.

Hesaplayıcı günün ilk karesi olan 0'dan başlar ve 24 saatlik bir zaman kodu döngüsünü kapsar. Zaman çizelgeniz `01:00:00:00` ile başlıyorsa **Zaman kodundan kareye** modunda başlangıç ve hedef konumların kare numaralarını bulun. Sekansın başından kaç kare ileride olduğunuzu bulmak için başlangıç değerini hedef değerden çıkarın. Örneğin 25 fps hızında `01:00:10:00`, `01:00:00:00` konumundan 250 kare sonradır.

## 29,97 fps'de atlamalı ve atlamasız zaman kodu

SMPTE zaman kodu, karenin konumunu saat, dakika, saniye ve kare olarak gösterir. Atlamasız sayımda (non-drop-frame, NDF) tüm kare numaraları kullanılır ve kare alanından önce iki nokta yer alır (`HH:MM:SS:FF`). 29,97 fps'de sayım zaman kodunun her saniyesi için 30 numara kullanır. Bu nedenle zaman kodu değeri, geçen oynatma süresinin giderek gerisinde kalır.

Atlamalı sayım (drop-frame, DF), zaman kodunu gerçek oynatma süresine yaklaştırır. 29,97 fps'de 00, 10, 20, 30, 40 ve 50. dakikalar dışında her dakikanın başında `;00` ve `;01` numaraları atlanır. 59,94 fps'de aynı dakika başlangıçlarında `;00` ile `;03` arasındaki numaralar atlanır. Videodaki tüm kareler korunur. Kare alanından önceki noktalı virgül (`HH:MM:SS;FF`) atlamalı zaman kodunu gösterir. Sayım kuralı için [Apple'ın zaman kodu kılavuzuna](https://developer.apple.com/library/archive/technotes/tn2310/_index.html) bakın.

## Hesaplama örnekleri

| Kare sayısı | Kare hızı ve sayım modu | SMPTE zaman kodu |
| ----------: | ----------------------- | ---------------- |
|       1.799 | 29,97 fps DF            | `00:00:59;29`    |
|       1.800 | 29,97 fps DF            | `00:01:00;02`    |
|       1.800 | 29,97 fps NDF           | `00:01:00:00`    |
|      17.982 | 29,97 fps DF            | `00:10:00;00`    |
|       1.500 | 25 fps                  | `00:01:00:00`    |

Premiere Pro, Final Cut Pro, DaVinci Resolve veya teslim şartnamesinde belirtilen kare hızını ve sayım modunu kullanın. Kare hızı 23,976 fps olduğunda bir zaman kodu saniyesinde 24 kare numarası bulunur. `00:01:00.500` gibi bir altyazı zaman damgası, geçen süreyi milisaniye hassasiyetinde gösterir. Değeri yapıştırmadan önce altyazı düzenleyicinizin beklediği zaman biçimini kontrol edin.

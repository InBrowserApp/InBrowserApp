## ASCII tablosu nasıl okunur?

Aynı karakteri bulmak için doğrudan `A` harfini veya onluk sistemde `65`, onaltılık sistemde `0x41`, sekizlik sistemde `0o101`, ikilik sistemde `0b01000001` kodunu arayabilirsiniz. Tek harf ararken büyük ve küçük harf ayrımı yapılır. Küçük `a` harfinin kodu 97’dir. `7` rakamının kodu 55’tir. 7 kodu ise BEL karakterine karşılık gelir.

ASCII yedi bit kullanır. İkilik sütununda her kodun başına bir sıfır eklenerek kod bir bayt olarak gösterilir. Daha uzun metinler için [Metinden İkiliye Dönüştürücü](/tr/tools/text-to-binary-converter/) aracını kullanın.

## Sekmeler, boşluklar ve satır sonları

0–31 arasındaki kodlar ve 127 (DEL) yazdırılamayan karakterleri temsil eder. Yazdırılabilir karakterler boşlukla (32) başlar ve `~` (126) ile biter. Yatay sekme (HT) birkaç boşluk gibi görünse de kodu 9 olan tek bir karakterdir.

Unix’te satır sonları LF (10) ile gösterilir. Windows’ta ise metinlerde genellikle önce CR (13), ardından LF (10) gelir. Kopyalanan satırlarda bu karakterler ve boşluk, kodları görünür kalsın diye kısaltmalarıyla gösterilir.

## 127’den büyük kodlar ne anlama gelir?

Herkesin kullandığı tek bir genişletilmiş ASCII tablosu yoktur. Windows-1252 kodlamasında 0x80 baytı avro işaretini temsil eder. UTF-8’de aynı işaret üç baytla gösterilir (`E2 82 AC`). UTF-8, ASCII’nin ilk 128 değerini aynen korur.

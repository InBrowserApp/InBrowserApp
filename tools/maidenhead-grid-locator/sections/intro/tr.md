## Maidenhead karenizi bulun

Önce enlemi, ardından boylamı ondalık derece olarak girin. Örneğin `41.7148, -72.727`, altı karakterli `FN31pr` sonucunu verir. Ondalık virgül kullanırken koordinatları `41,7148; -72,727` örneğindeki gibi noktalı virgülle ayırın. Derece, dakika ve saniyeyi [enlem ve boylam dönüştürücüsü](../dms-coordinate-converter/) ile dönüştürün.

Amatör telsizciler, görüşmelerde ve yarışma kayıtlarında yaklaşık konumlarını paylaşmak için QTH lokatörü de denilen Maidenhead lokatörlerini kullanır. Lokatör bir alanı belirtir. `fn31PR` girildiğinde bu alanın merkezi yaklaşık `41.7291667, -72.7083333` olarak bulunur. İstasyonun özgün koordinatları koddan geri elde edilemez.

## Lokatör ne kadar hassastır?

Her çift önce boylamı, sonra enlemi kodlar. Daha fazla çift alanı daraltarak konumu daha hassas belirtir. Karşı operatörün veya yarışma kurallarının istediği hassasiyeti seçin.

- `FN`, boylamda 20° ve enlemde 10° kapsayan bir bölgedir.
- `FN31`, 2° × 1° kapsayan bir karedir.
- `FN31pr`, 5 × 2,5 yay dakikası kapsayan bir alt karedir.
- `FN31pr21`, 30 × 15 yay saniyesi kapsayan genişletilmiş bir karedir.

Kilometre cinsinden genişlik kutuplara doğru azalır. İç sınırdaki bir nokta kuzeydeki veya doğudaki hücreye girer. +90° ve +180° dış sınırları için son satır ve sütun kullanılır.

## Kareler arası mesafe ve kerteriz

WGS 84 elipsoidi yüzeyindeki en kısa mesafeyi tahmin etmek için ikinci bir lokatör girin. Başlangıç kerterizi ilk karenin merkezinden gerçek kuzeye göre saat yönünde ölçülür. Koordinat girseniz bile her iki uç için kare merkezleri kullanılır. Bu nedenle lokatör uzunluğunu değiştirmek tahmini değiştirebilir.

Bu mesafe radyo yayılımını modellemez. İstasyonların konumları biliniyorsa [GPS koordinatları arasındaki mesafe](../latitude-longitude-distance-calculator/) hesaplayıcısını kullanın. Tüm hesaplamalar konumunuz istenmeden yerel olarak yapılır.

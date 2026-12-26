## Kerteriz ve mesafeden koordinat bulun

Bir geocaching ipucundan veya saha notundan nokta hesaplamak için önce başlangıç enlemini, sonra boylamı girin. Örneğin `51.5074, -0.1278` gibi ondalık derece kullanın. Ondalık virgül kullanıyorsanız sayıları noktalı virgülle ayırın. Gerekirse önce [derece, dakika ve saniyeyi](../dms-coordinate-converter/) dönüştürün.

Yönü gerçek kuzeyden saat yönünde girin. 0° veya 360° kerteriz kuzeyi, 90° doğuyu, 180° güneyi ve 270° batıyı gösterir. Manyetik pusula okuması yerel manyetik sapma için düzeltme gerektirir. Mesafe birimi seçin ve varış noktasını kopyalayın veya sonraki etabın başlangıcı olarak kullanın. Koordinatlar tarayıcınızda kalır.

## Son nokta nasıl hesaplanır?

Hesaplama WGS 84 elipsoidi üzerinde bir jeodeziği izler. `0, 0` noktasından başlayıp ekvator boyunca doğuya 111319,49 m gitmek yaklaşık `0, 1` noktasına getirir. 180° meridyeni geçildiğinde boylam doğu ile batı arasında değişir.

Son kerteriz varıştaki hareket yönüdür. Meridyenler birleştiği için başlangıç kerterizinden farklı olabilir. Hesap yolları, yüksekliği ve araziyi dikkate almaz. Bilinen iki nokta arasındaki en kısa yüzey mesafesi ve başlangıç kerterizi için [GPS koordinatları arası mesafeyi](../latitude-longitude-distance-calculator/) kullanın.

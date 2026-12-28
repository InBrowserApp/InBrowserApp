## Enlem ve boylamdan XYZ döşemesi bulun

Ondalık koordinatları enlem, boylam sırasıyla girin ve yakınlaştırma düzeyini seçin. Çevrimdışı önbellek girdisini kontrol etmek için XYZ döşemesi sekmesine geçip `18/232798/103246.png` gibi bir yol yapıştırın. Hesaplayıcı Web Mercator kullanır ve harita görüntüsü istemez.

Örneğin Tokyo’daki `35.6590699, 139.7006793` koordinatı 18 düzeyinde `18/232798/103246` döşemesindedir. Aynı alanın TMS yolu `18/232798/158897` olur. Arşivi incelemek için [MBTiles görüntüleyiciyi](/tr/tools/mbtiles-viewer/) veya [PMTiles görüntüleyiciyi](/tr/tools/pmtiles-viewer/) kullanın.

## XYZ ve TMS satırları neden farklıdır?

`z` yakınlaştırma düzeyinde dünyanın `2^z` sütunu ve aynı sayıda satırı vardır. Sütunlar doğuya doğru artar. XYZ satırları kuzey kenarından başlar ve güneye doğru artar. Küresel Web Mercator TMS ızgarası güneyden sayar, bu nedenle `TMS y = 2^z − 1 − XYZ y` olur.

Quadkey, her düzeyde dört çeyrek arasındaki yolu kodlar. Uzunluğu yakınlaştırma düzeyine eşittir. Baştaki sıfırları koruyun. Sıfır düzeyinde tek döşeme `0/0/0` olur ve quadkey boştur.

## Sınırlar nasıl okunur?

Merkez, izdüşüm uzayındaki orta noktanın enlem ve boylama dönüştürülmüş halidir. Sınırlayıcı kutu WGS84 derecelerini batı, güney, doğu, kuzey sırasıyla gösterir. İzdüşüm metreleri için [koordinat dönüştürücüyü](/tr/tools/epsg-coordinate-transformer/) kullanın.

İç sınırda doğudaki veya güneydeki döşeme seçilir. −180° boylam ilk sütunu, +180° son sütunu kullanır. Yaklaşık ±85,051129° ötesindeki enlemler Web Mercator karesine kısıtlanır. [OpenStreetMap döşeme formüllerine](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames) bakın.

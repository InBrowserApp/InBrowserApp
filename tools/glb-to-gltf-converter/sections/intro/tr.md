## GLB dosyasını ayrı glTF dosyalarına dönüştürme

`.glb` uzantılı ikili bir glTF 2.0 modeli açın veya dokulu örneği deneyin. Okunabilir `.gltf` dosyasını, varsa `.bin` arabelleğini ve çıkarılan doku görsellerini kaydetmek için **glTF ZIP dosyasını indir** düğmesine tıklayın. glTF dosyasını bir düzenleyicide veya görüntüleyicide açmadan önce ZIP paketinin içeriğini çıkarın. Modelin kaynaklarını bulabilmesi için dosyaları ve doku klasörünü bir arada tutun.

Ayrı glTF dosyaları, sahnenin JSON verilerini incelemek, bir dokuyu değiştirmek ya da kaynak dosyalarını tek tek düzenleyip sürümlerini yönetmek istediğinizde kullanışlıdır. Dönüştürme işlemi özgün sahneyi, malzemeleri, animasyonları ve uzantı başvurularını korur. İkili geometri ve sıkıştırılmış ağ verileri özgün biçimlerinde kalır. İşlem tarayıcınızda gerçekleşir.

## Doku görsellerini tek tek çıkarma

**Çıkarılan dokular** bölümünde GLB dosyasına gömülü görseller listelenir. Bir görseli ayrı kaydetmek için yanındaki **İndir** düğmesini kullanın. Araç görselin özgün baytlarını ve kodlamasını korur. Buna yaygın PNG ve JPEG biçimleri ile WebP ve KTX2 gibi uzantı biçimleri dahildir. Tarayıcı küçük resmi gösteremese bile KTX2 görselini uyumlu bir düzenleyicide açmak için indirebilirsiniz.

Harici dosyalara başvuran dokular ayrı listelenir. Bu dosyaları dışa aktarılan glTF dosyasına göre özgün göreli yollarında tutun. Bazı modeller yalnızca düz malzeme renkleri kullanır ve görsel içermez.

## Dışa aktarılan glTF dosyasını ilgili dosyalarla açma

`.gltf` dosyasını, `.bin` dosyasını ve dokuları [GLB / glTF Görüntüleyici](../gltf-viewer/) aracında birlikte açın. Doku dosyaları alt klasörlerdeyse ZIP’ten çıkarılan klasörü seçin. Örneğin, gömülü geometri ve bir PNG doku içeren GLB dosyası bir glTF belgesine, ikili geometri arabelleğine ve bir doku dosyasına dönüşür. Ayrı dosyaları yeniden tek bir GLB dosyasında paketlemek için [glTF’den GLB’ye Dönüştürücü](../gltf-to-glb-converter/) aracını kullanın. [glTF 2.0 dosya biçimi](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)

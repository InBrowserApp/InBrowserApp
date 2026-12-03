## DDS veya KTX2 dokusu açın

**Doku aç** seçeneğini kullanın veya bir `.dds` ya da `.ktx2` dosyasını görüntüleyiciye sürükleyip bırakın. Araç çubuğu orijinal piksel boyutlarını ve dokunun kodlamasını gösterir. Saydam ve yarı saydam alanları olan bir doku görmek için **Örneği dene** seçeneğini kullanın. Dosyanız tarayıcınızda yerel olarak işlenir.

## Rengi ve saydamlığı kontrol edin

**Renk**, temel görüntünün saydam alanlarını dama tahtası üzerinde gösterir. Bu sayede bir oyun sprite'ındaki veya 3D varlıktaki arka planı ya da beklenmedik kenarları kolayca fark edebilirsiniz. Opaklık değerlerini tek başına görmek için **Alfa** seçeneğini kullanın. Siyah tamamen saydam, beyaz tamamen opak, gri ise kısmen opak pikselleri gösterir. Saydamlığı olmayan bir doku bu görünümde beyaz görünür.

## Hangi DDS ve KTX2 formatlarını önizleyebilirim?

Görüntüleyici DXT1 (BC1), DXT3 (BC2), DXT5 (BC3) olarak kodlanmış veya sıkıştırılmamış BGRA8 biçimindeki standart 2D DDS dokularını destekler. KTX2 için Basis Universal ETC1S, Basis Universal UASTC ve RGBA8 desteklenir. DDS (DirectDraw Surface) oyunlarda yaygın olarak kullanılır. KTX2 (Khronos Texture 2), glTF modelleriyle dağıtılan dokular dahil grafik varlıklarında kullanılır.

Önizleme, görüntünün tam çözünürlüklü seviyesini gösterir. Küp haritalar, doku dizileri, hacim dokuları ve BC7 DDS ile HDR KTX2 gibi diğer kodlamalar desteklenmez. Görüntüleme için WebGL 2 gerekir. Sıkıştırılmış DDS dokuları ayrıca tarayıcının S3TC doku sıkıştırmasını desteklemesini gerektirir.

## IGES modelini STEP’e dönüştürme

`.igs` veya `.iges` dosyasını açın ya da **IGES örneğini dene** seçeneğini kullanın. Dönüşüm başladığında araç Open CASCADE CAD motorunu yükler ve STP olarak da bilinen `.step` dosyasını oluşturur. Dosyayı bir CAD uygulamasında içe aktarmak veya STEP ile çalışan birine göndermek için **STEP indir** düğmesine tıklayın. Modeliniz cihazınızda kalır.

IGES ve STEP, CAD modellerini uygulamalar arasında paylaşmak için kullanılan nötr veri değişim biçimleridir. STEP, aktarılabilir eğrileri, yüzeyleri, kabukları ve katı gövdeleri CAD geometrisi olarak saklar. Dışa aktarma işlemi geometriye ve topolojiye odaklanır. CAD yazılımına özgü unsur geçmişi ve IGES çizim açıklamaları kaynak dosyada kalır.

## Fiziksel boyutları koruma

Dönüştürücü, IGES dosyasında belirtilen uzunluk birimini okur ve STEP koordinatlarını milimetre cinsinden yazar. 2 inç genişliğindeki bir parça fiziksel boyutunu korur ve dışa aktarılan dosyada 50,8 mm genişliğinde görünür. IGES dosyasındaki açık yüzeyler, yüzey olarak dışa aktarılabilir. Başarıyla aktarılan katı gövdeler, katı geometri olarak kalır.

## Dönüştürülen STEP dosyasını inceleme

Şekli ve genel boyutları kontrol etmek için indirdiğiniz dosyayı [STEP Görüntüleyici](../step-viewer/) aracında açın. Dönüştürmeden önce kaynak modeli incelemek için [IGES Görüntüleyici](../iges-viewer/) aracını kullanın. Web’de görüntülemek için daha küçük bir model gerekiyorsa [STEP’ten GLB’ye Dönüştürücü](../step-to-glb-converter/), STEP modelini çokgen ağa dönüştürebilir. [Open CASCADE veri alışverişi belgeleri](https://dev.opencascade.org/doc/overview/html/occt_user_guides__de.html)

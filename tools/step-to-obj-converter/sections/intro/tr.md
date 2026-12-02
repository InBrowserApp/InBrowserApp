## STEP veya STP dosyasını Wavefront OBJ’ye dönüştürme

**Dosya aç** düğmesine tıklayın veya bir `.step` ya da `.stp` modelini dönüştürücüye bırakın. Bir montajı dönüştürecekseniz önce tüm parçalarını içeren tek bir STEP dosyası olarak dışa aktarın. Montaj braketini dönüştürmek için **Örnek dene** düğmesine tıklayın. Ardından `.obj` dosyasını indirip [OBJ Görüntüleyici](../obj-viewer/) ile veya 3B modelleme yazılımınızda açın. Dönüştürme işlemi tarayıcınızda yapılır.

## Parça konumlarını, ölçeği ve eksenleri koruma

OBJ, koordinatları birim belirtmeden saklar. Dönüştürücü koordinatları milimetre cinsinden yazar. Bu yüzden 60 mm uzunluğundaki bir kenar OBJ’de 60 birim uzunluğundadır. Dosyayı içe aktarırken milimetreyi seçin veya projeniz metre kullanıyorsa modeli uygun oranda ölçeklendirin. Dönüştürme, STEP modelinin eksenlerini ve parçaların konumlarını korur. İçe aktarma sırasında yukarı yönü belirleyen eksen sorulursa kaynak modelle aynı yönü seçin.

## OBJ dosyasına neler aktarılır?

Dönüştürücü, desteklenen CAD yüzeylerini üçgenlere ayırır, dışa aktarılan parçaları adlandırılmış nesneler olarak yazar ve varsa köşe noktası normallerini ekler. Eğri yüzeyler üçgenlere dönüştüğü için asıl CAD geometrisini düzenlemek veya ölçmek üzere STEP dosyasını saklayın. `.obj` dosyası geometriyi içerir. Desteklenen gövde ve yüz renklerini tek dosyada saklamak için [STEP’ten GLB’ye Dönüştürücü](../step-to-glb-converter/) aracını kullanın.

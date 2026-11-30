## STEP veya STP dosyası GLB’ye nasıl dönüştürülür?

**Dosya aç** düğmesine tıklayın veya `.step` ya da `.stp` modelini dönüştürücüye bırakın. Dönüştürme tarayıcınızda yapılır ve dosya cihazınızda kalır. Montajı tüm parçalarını içeren tek bir STEP dosyası olarak dışa aktarın. Montaj braketini dönüştürmek için **Örnek dene** düğmesine tıklayın. Ardından **GLB indir** düğmesine tıklayın ve sonucu [GLB / glTF Görüntüleyici](../gltf-viewer/) ile açın.

## Ölçeği ve yönü kontrol etme

GLB, 3B sahneyi web görüntüleyicileri ve diğer uygulamalar için tek bir ikili glTF dosyasında toplar. GLB metre birimini kullanır. STEP modelinde 60 mm olan bir kenar GLB’de 0,06 m olur. Dönüştürücü, STEP’in Z eksenini glTF’de yukarıyı gösteren Y eksenine eşler. Parçaların birbirine göre konumu korunur.

## GLB dosyasına neler aktarılır?

Dönüştürücü, desteklenen CAD yüzeylerini üçgenlere dönüştürür, parçaları ayrı ağlar olarak korur ve desteklenen gövde ve yüz renklerini aktarır. Eğri yüzeyler, aslına yakın bir ağla temsil edilir. Özgün CAD yüzeylerini düzenlemek veya ölçmek için STEP dosyasını saklayın.

Dönüştürmeden önce CAD modelini incelemek için [STEP Görüntüleyici](../step-viewer/) ile açın. Dilimleme yazılımınız STL dosyası kullanıyorsa [STEP’ten STL’ye Dönüştürücü](../step-to-stl-converter/) aracını kullanın.

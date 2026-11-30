## 3B baskı için STL modelini bölme

ASCII veya ikili bir `.stl` dosyası açın ya da dosyayı bırakın. **Kes** bölümünde X, Y veya Z eksenini seçin. Kesme düzlemi seçilen eksene diktir. Kaydırıcıyı hareket ettirin veya modelin özgün koordinatlarında bir konum girin. Ardından **Modeli kes** düğmesine tıklayın. Yeni yüzleri inceleyebilmeniz için önizleme iki parçayı birbirinden ayırır. Pozitif ya da negatif tarafı STL olarak indirin veya iki parçayı da kaydedip dilimleme yazılımınıza aktarın.

Model yazıcınız için fazla yüksekse, parçaları farklı yönlerde yazdırmak istiyorsanız veya yalnızca modelin bir bölümü gerekiyorsa bu yöntemden yararlanabilirsiniz. Kesme işlemi, düzlemin katıyı kestiği yerde yeni yüzler oluşturur. Dışa aktarılan parçalar özgün konumlarını korur. Böylece STL koordinatlarını içe aktarırken koruyan yazılımlarda parçaları yeniden bir araya getirebilirsiniz.

## STL modelini yüzdeyle yeniden boyutlandırma

**Ölçekle** bölümünde bir yüzde girin ve yeni X, Y ve Z boyutlarını özgün boyutlarla karşılaştırın. Her boyutu yarıya indirmek için %50, iki katına çıkarmak için %200 kullanın. Ölçeklendirme modelin oranlarını korur ve dosyanın koordinat başlangıcını referans alır. STL koordinatları ölçü birimi belirtmeden saklar. Özgün modelinizde veya dilimleme yazılımınızda kullanılan uzunluk birimini kullanın.

## Kapalı ağla çalışma

Düzlemle kesim için tutarlı yönlendirilmiş yüzleri olan kapalı bir katı gerekir. Böylece oluşan kesit yüzleri kapatılabilir. Ağda boşluklar veya hatalı yüz yönleri varsa [STL Ağ Onarımı](/tools/stl-mesh-repair/) aracını deneyip yeniden kesmeden önce sonucu kontrol edin. Açık yüzey ağları da ölçeklendirilebilir. Tüm işlemler tarayıcınızda gerçekleşir.

## Excel çalışma kitabındaki formülleri bulun

Gizli çalışma sayfalarındakiler dahil hücre formüllerini listelemek için XLSX veya XLSM dosyası seçin. Listeyi bir sayfayla sınırlayın veya `SUM(`, `#REF!` ya da hücre adresi gibi metinleri arayın. Arama formülün veya adresin bölümleriyle eşleşir. Bağımlılıkları izlemez.

Örneğin bir bütçede `B4` hücresi `1500` gösteriyorsa `=SUM(B2:B3)` içerip içermediğini kontrol edebilirsiniz. Elle yazılmış toplam listede görünmez. Çevredeki hücreleri incelemek için [Elektronik Tablo Görüntüleyici](../xlsx-viewer/) veya sürümler arasındaki değişiklikler için [Excel Çalışma Kitaplarını Karşılaştır](../compare-excel-workbooks/) aracını kullanın.

## Formül kopyalayın veya eşleşmeleri dışa aktarın

Tek bir formülü başındaki `=` ile kopyalayın. Elektronik tabloya yapıştırmak formülü çalıştırabilir; önce kontrol edin. CSV, görünür listenin altındakiler dahil tüm eşleşmeleri içerir. Formülü metin olarak inceleyebilmeniz için başına kesme işareti ekler.

## Kaydedilmiş sonuçları okuma

Çalışma kitabı tarayıcınızda kalır. Araç makroları çalıştırmaz veya formülleri yeniden hesaplamaz. Kaydedilmiş sonuçlar eksik veya eski olabilir. Güncellemek için çalışma kitabını Excel’de yeniden hesaplayıp kaydedin.

Formüller, Excel ayarlarınızdan farklı olabilen dosyadaki işlev adlarını ve ayırıcıları kullanır. Paylaşılan formüller yeniden oluşturulur; bu nedenle hücre adresine benzeyen `"Q1"` gibi tırnaklı metinleri kontrol edin. Dizi formülleri yalnızca başlangıç hücresinde görünebilir. Liste tanımlanmış adları ve koşullu biçimlendirme kurallarını içermez.

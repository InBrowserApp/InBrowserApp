## HDF5 dosyası açma

**HDF5 dosyası aç** seçeneğini seçin veya bir `.h5` ya da `.hdf5` dosyasını görüntüleyiciye bırakın. HDF5, bilimsel ve mühendislik verilerini grup ve veri kümelerinden oluşan bir hiyerarşide saklar. Veri kümelerini bulmak için **Dosya içeriği** bölümünde bir grubu genişletin veya dosya düzeyindeki öznitelikleri incelemek için kök grubu seçin.

## Veri kümesi özniteliklerini ve dizi dilimlerini okuma

Veri türünü ve boyutlarını görmek için bir veri kümesi seçin. Saklanan değerlerin yanı sıra birimler, etiketler ve açıklamalar gibi meta verileri incelemek için **Öznitelikler** bölümünü kullanın. **Veriler** sekmesi dizinin küçük bir bölümünü gösterir. Üç veya daha fazla boyutlu dizilerde, baştaki her eksen için bir dizin girin ve son iki boyutta bir aralık seçmek için **İlk satır** ve **İlk sütun** alanlarını kullanın. Tabloyu güncellemek için **Dilimi oku** seçeneğini seçin. Dizinler sıfırdan başlar.

## Dosyanızı cihazınızda inceleme

Görüntüleyici, tarayıcının worker iş parçacığında çalışır ve dosyanızın seçilen bölümlerini cihazınızda okur. gzip ile sıkıştırılmış veri kümeleri dahil, yaygın sayısal, metin ve bileşik HDF5 verilerini okuyabilir. Başka dosyalara verilen bağlantıların hedefleri gösterilir. Ek bir filtre veya başka bir dosyadaki verileri gerektiren veri kümeleri için yalnızca meta veriler gösterilebilir.

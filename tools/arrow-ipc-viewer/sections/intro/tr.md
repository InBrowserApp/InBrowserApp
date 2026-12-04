## Arrow veya Feather dosyası açın

**Veri dosyası aç** seçeneğini kullanın veya bir `.arrow` ya da `.feather` dosyasını görüntüleyiciye bırakın. Apache Arrow IPC dosyaları ve akışları desteklenir. Feather v2, aynı Arrow IPC dosya biçimini kullanır. Görüntüleyici sıkıştırılmamış verileri ve LZ4 veya Zstandard ile sıkıştırılmış verileri okur. Feather v1 dosyanız varsa dosyayı oluşturulduğu programda Feather v2 olarak kaydedin.

## Satırlara ve şemaya göz atın

Kayıtları incelemek için **Veri** bölümündeki sayfa kontrollerini kullanın. Uzun metinler, listeler ve iç içe kayıtlar dahil olmak üzere tam değerini görmek için bir hücre seçin. Tabloda eksik değerler `null` olarak gösterilir. **Şema** bölümünde her sütunun veri türünü ve iç içe türlerde girintili olarak gösterilen alanları inceleyebilir, bir alanın null değer içerip içeremeyeceğini görebilirsiniz.

## Sayıları ve zaman damgalarını yerel olarak inceleyin

Görüntüleyici 64 bit tam sayıların ve ondalık sayıların tüm basamaklarını korur. Saat dilimi içeren zaman damgaları UTC olarak gösterilir; özgün saat dilimi ve hassasiyet şemada belirtilir. Dosya, cihazınızdaki tarayıcının bir worker iş parçacığında çözülür. Açabileceğiniz dosyanın boyutu tarayıcının kullanabileceği belleğe bağlıdır.

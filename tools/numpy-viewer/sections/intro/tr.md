## NPY veya NPZ dosyası çevrimiçi nasıl açılır?

Bir NumPy `.npy` veya `.npz` dosyası seçin ya da buraya sürükleyip bırakın. NPY dosyası tek bir dizi saklar. NPZ, NPY dizilerini içeren bir ZIP arşividir. NPZ arşivinde dizileri adlarına göre seçmek için dizi menüsünü kullanın. `numpy.savez_compressed` ile oluşturulan arşivler de desteklenir.

## Dizi şeklini, veri türünü ve değerleri inceleme

Dizi şekli her eksenin uzunluğunu gösterir. Örneğin `[6, 4]`, altı satır ve dört sütun anlamına gelir. Veri türü (dtype) dosyada kayıtlı olduğu biçimiyle gösterilir. Değer önizlemesiyle örnek verileri inceleyin. İndeksler sıfırdan başlar ve değerler dosyada belirtilen C (satır öncelikli) ya da Fortran (sütun öncelikli) saklama sırasıyla gösterilir.

## Desteklenen biçimler ve veri türleri

Görüntüleyici NPY biçiminin 1, 2 ve 3. sürümlerini okur. Standart tam sayıları, kayan noktalı sayıları, karmaşık sayıları, mantıksal değerleri ve sabit genişlikli metinleri önizler. Dizi başlıkları, yapılandırılmış dizilerin ve Python nesne dizilerinin üst verilerini de sağlar. Önizleme tarayıcınızda yerel olarak oluşturulur ve seçilen dizinin sınırlı bir bölümünü gösterir. Pickle ile serileştirilmiş Python nesne dizilerinde yalnızca dizinin üst verileri gösterilir.

[NumPy NPY biçim belirtimi](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html) · [NumPy NPZ arşiv belgeleri](https://numpy.org/doc/stable/reference/generated/numpy.savez.html)

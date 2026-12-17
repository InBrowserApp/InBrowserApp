## Sayı listesinden kutu grafiği oluşturma

Bir elektronik tablodan bir sütun yapıştırın veya sayıları boşluk, noktalı virgül ya da satır sonuyla ayırarak girin. Ondalık ayırıcı olarak virgül kullanın. Binlik ayırıcı eklemeyin. Verileri değiştirdikçe grafik güncellenir. Grafiği büyütürken netliğini korumak için SVG olarak indirin veya raporunuz için istatistikleri kopyalayın.

Örneğin `1 2 3 4 5 6 7 8 20` verilerini deneyin. En küçük değer 1, birinci çeyrek 3, medyan 5, üçüncü çeyrek 7 ve en büyük değer 20’dir. Bu beş sayı dağılımı özetler.

## Kutu, bıyıklar ve aykırı değerler nasıl okunur?

Kutu, sıralanmış verilerin Q1 ile Q3 arasındaki ortadaki %50’lik bölümünü gösterir. Kutunun genişliği çeyrekler açıklığına eşittir (`IQR = Q3 − Q1`). Medyan, sıralı örneklemi ikiye böler. Q1 ve Q3 eşitse kutu tek bir çizgiye dönüşür.

Bıyıklar, `Q1 − 1.5 × IQR` ve `Q3 + 1.5 × IQR` sınırları içinde kalan en küçük ve en büyük gözleme kadar uzanır. Sınırdaki değerler de bu aralığa dahildir. Örnekte çeyrekler açıklığı 4, sınırlar −3 ve 13’tür. Bıyıklar 1 ve 8’de sona erer. Örneklemin en büyük değeri olan 20 aynı zamanda aykırı bir değerdir.

Aynı aykırı değer birden fazla kez geçiyorsa grafikte tek bir daireyle gösterilir, ancak her gözlem ayrı sayılır. Aykırı bir değer gerçek bir gözlem olabilir. Silmeden önce kaynağını kontrol edin.

## Çeyrekler neden farklı çıkabilir?

Araç, verileri sıralar ve sıfırdan başlayan `(n − 1) × p` konumunda doğrusal enterpolasyon uygular. Burada `p` değeri 0,25, 0,5 veya 0,75’tir. `1 2 3 4` dizisinde Q1 değeri 1,75’tir. Bu yöntem Excel’in QUARTILE.INC işleviyle uyumludur. Alt ve üst yarıların medyanlarını almak özellikle küçük örneklemlerde farklı sonuçlar verebilir.

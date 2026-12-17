## Histogram nasıl oluşturulur?

Bir dizi ölçüm, puan veya süre yapıştırın. Tekrarlanan değerler de dahil olmak üzere her sayı bir gözlem sayılır. Başlıkları ve binlik ayırıcıları kaldırın. Değerleri boşluk, noktalı virgül veya satır sonuyla ayırın.

Histogram, en küçük ve en büyük değer arasını eşit genişlikte sınıf aralıklarına böler. Yüksek sütunlar daha fazla gözlem bulunan sınıfları, boşluklar ise gözlem bulunmayan sınıfları gösterir. Kategorileri karşılaştıran sütun grafiklerinden farklı olarak histogramda yatay eksendeki sıralama ve mesafeler sayısal anlam taşır.

## Sınırdaki değer hangi sınıfa girer?

Örnekte 50 ile 100 arasında 16 puan vardır. Beş sınıf seçildiğinde her sınıfın genişliği 10 puandır. 60 puan ikinci sınıfa, yani [60; 70) aralığına girer. Son sınıf olan [90; 100] hem 90 hem de 100 puanı içerir. Bu iki puan 16 gözlemin 2’sini, yani %12,5’ini oluşturur.

Köşeli parantez sınır değerinin aralığa dahil olduğunu, normal parantez ise hariç tutulduğunu gösterir. Araç, ekranda gösterilen sınırları yuvarlamadan önce gözlemleri sayar. Frekans tablosunu bir elektronik tabloya kopyalayabilir veya raporunuzda netliğini kaybetmeden boyutlandırmak için histogramı SVG olarak indirebilirsiniz.

## Kaç sınıf seçmeliyim?

**Otomatik** seçeneği Sturges kuralını uygular. Gözlem sayısı n olmak üzere 1 + log₂(n) değeri yukarı doğru tam sayıya yuvarlanır. Tüm değerler eşitse tek sütun gösterilir.

Sınıf sayısını 1 ile 50 arasında seçebilirsiniz. Dağılımın genel şeklini görmek için sınıf sayısını azaltın, ayrı tepeleri ayırt etmek için artırın. Çok az sınıf kümelenmeleri gizleyebilir. Çok fazla sınıf ise rastgele değişimlerin olduğundan önemli görünmesine yol açabilir.

Dağılımın uzun bir kuyruğu varsa medyanı, çeyrekleri ve olası aykırı değerleri incelemek için kutu grafiğinden yararlanabilirsiniz.

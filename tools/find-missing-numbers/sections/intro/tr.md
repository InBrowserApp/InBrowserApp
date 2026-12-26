## Bir sütundaki eksik sayılar nasıl bulunur?

Excel’den başlıksız en fazla 100.000 değeri istediğiniz sırada yapıştırın. Ön ek ve binlik ayırıcı kullanmadan en fazla 30 basamaklı, sıfır veya pozitif tam sayılar girin. Virgül değerleri ayırdığı için bini `1000` olarak yazın. En küçük ve en büyük değerler dahil tüm sayılar birer birer kontrol edilir. **Başlangıç** ve **Bitiş** aralığı genişletebilir ancak tüm girdileri kapsamalıdır. Boş bırakılan sınır listeden belirlenir.

## Tekrarlanan fatura numarası örneği

`0012, 0010, 0012, 0015` listesinde `0011`, `0013`, `0014` eksiktir. İkinci `0012` dikkate alınmaz. Başlangıcı `0009` olarak girerseniz bu numara da sonuçta görünür. Tüm numaralar eşit uzunluktaysa ve en az biri sıfırla doldurulmuşsa baştaki sıfırlar korunur.

Sayıları satır başına bir tane olacak şekilde kopyalayın veya `0013–0014` gibi aralıklara ayırın. Eksik sayı adedi 50.000’i aşınca gruplama otomatik yapılır. Baştaki sıfırları ve uzun kimlikleri korumak için yapıştırmadan önce hedef sütunun biçimini metin olarak ayarlayın.

## Her boşluk eksik kayıt anlamına gelir mi?

Numara ayrılmış veya fatura iptal edilmiş olabilir. Asıl kayıtları kontrol edin. Harfler veya kasıtlı atlamalar varsa tam referans listesiyle [listeleri karşılaştırın](../list-comparer/). Sabit adım birden farklıysa [dizi hesaplayıcıyı](../sequence-calculator/) kullanın.

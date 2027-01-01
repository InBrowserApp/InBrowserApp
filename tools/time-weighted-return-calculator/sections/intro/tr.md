## Zaman ağırlıklı getiri nasıl hesaplanır?

Zaman ağırlıklı getiri (TWR veya TWRR), para yatırma ve çekme işlemlerinin etkisini gidererek portföy performansını ölçer. Yatırım süresini her dış nakit akışında alt dönemlere ayırın. Her dönem için nakit akışından hemen önceki değeri dönem başındaki değere bölün. Elde ettiğiniz büyüme katsayılarını birbiriyle çarpıp sonuçtan 1 çıkarın. Bu yönteme geometrik zincirleme denir.

Başlangıç bakiyesini ayrı girin. İki sütunu zaman sırasına göre, başlık ve binlik ayırıcı olmadan yapıştırın. İlk sütun, para hareketinden **hemen önceki** portföy değerini gösterir. İkinci sütuna yatırılan veya çekilen tutarı yazın. Para yatırmak sonraki dönemin başlangıç değerini artırır, para çekmek ise azaltır. Son değerlemeyi de ekleyin ve kapanışta para hareketi yoksa nakit akışına 0 yazın.

## Para yatırma ve çekme örneği

**1.000** ile başlayın ve aynı para birimini kullanarak aşağıdaki satırları girin.

```text
1100 900
1900 -400
1650 0
```

- Portföy %10 getiriyle 1.100’e yükselir. Hesaba 900 yatırıldığında bakiye 2.000 olur.
- Portföy −%5 getiriyle 1.900’e düşer. Hesaptan 400 çekildiğinde 1.500 kalır.
- Son dönemin getirisi %10, portföyün son değeri ise 1.650 olur.

Kümülatif getiri `1,10 × 0,95 × 1,10 − 1 = %14,95` olur. Para birimi cinsinden yatırım kazancı `1650 − 1000 − (900 − 400) = 150` olarak hesaplanır. Araç katsayıları yuvarlamadan önce çarpar.

## Hangi getiriyi karşılaştırmalıyım?

TWR değerini aynı tarih aralığı için bir karşılaştırma ölçütüyle kıyaslayın. Ücretleri ve temettüleri her iki hesapta da aynı şekilde ele alın. Yeniden yatırılan temettüler ve hesap içindeki alım satımlar iç işlemlerdir. Hesap dışına ödenen dağıtımları para çekme işlemi olarak kaydedin. Ödeme tutarını ödemeden hemen önceki portföy değerine dahil edin.

Sonuç tüm dönemi kapsar ve yıllıklandırılmaz. Elinizde yalnızca nakit akışlarının tarihleri, tutarları ve portföyün son değeri varsa yıllıklandırılmış para ağırlıklı getiriyi bulmak için [XIRR hesaplayıcısını](/tr/tools/xirr-calculator/) kullanın. İki değerleme arasında para hareketi varsa aylık hesap özetleri tek başına kesin TWR değerini hesaplamaya yetmez. Dış nakit akışı yoksa [CAGR hesaplayıcısıyla](/tr/tools/cagr-calculator/) iki değer arasındaki büyümeyi yıllıklandırabilirsiniz.

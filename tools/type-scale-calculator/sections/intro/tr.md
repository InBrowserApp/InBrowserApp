## Web sitesi için tipografi ölçeği oluşturma

Gövde metninin boyutuyla başlayın. Etiketlerle paragraflar arasında küçük bir fark için 1,125, başlıklar arasında belirgin bir fark için 1,25 oranını deneyin. Temel boyutun üstünde ve altında kaç kademe olacağını seçin. Gerçek bir başlık girip tarayıcıdaki yazı tipleriyle tüm boyutları karşılaştırın.

## Ölçek oranı nasıl çalışır?

Her üst kademede boyutu oranla çarpın, alt kademede orana bölün. Formül `size = base × ratio^step` şeklindedir. Temel boyut 16 px ve oran 1,25 ise sonraki iki boyut 20 px ve 25 px olur. Bir alt kademe 12,8 px olur. Küçük metnin hedef yakınlaştırma düzeyinde rahatça okunabildiğini kontrol edin.

## CSS değişkenlerini kullanma

Kök html öğesinin yazı boyutu gövde metninin temel boyutundan farklı olabilir. Kök boyutu 16 px ise 20 px, `1.25rem` değerine karşılık gelir. Kök boyutunu 20 px yaparsanız aynı 20 px, `1rem` olur. Tek tek değerleri [PX, REM ve EM Dönüştürücüsü](../px-rem-em-converter/) ile karşılaştırabilirsiniz.

Oluşturulan `:root` bloğunu stil dosyanıza yapıştırın. Gövde metni için `font-size: var(--step-0);`, ölçekte varsa ikinci üst kademedeki başlık için `font-size: var(--step-2);` kullanın. Negatif kademeler `--step--1` gibi adlar alır. Değişkenler kökün yazı boyutunu değiştirmez. Başlığın görüntü alanı genişledikçe büyümesi için [CSS clamp() Hesaplayıcısı](../css-clamp-calculator/) ile iki boyut arasında ara değerler hesaplayın.

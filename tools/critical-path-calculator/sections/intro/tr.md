## Projenin kritik yolunu nasıl bulurum?

Her satıra **görev adı, süre, öncüller** sırasıyla bir görev girin. Alanları noktalı virgül veya sekmeyle ayırın. Örneğin `Geliştirme;3;Tasarım,İnceleme` satırı, Geliştirme görevinin üç zaman birimi sürdüğünü ve ancak Tasarım ile İnceleme tamamlandıktan sonra başlayabileceğini belirtir. Elektronik tablodan satırları başlıksız yapıştırın. Adlar birebir eşleşmelidir. Satırları istediğiniz sırada girebilirsiniz.

Saat veya iş günü gibi tek bir zaman birimi kullanın. Kilometre taşları için 0 girin. Zamanlar proje başlangıcından itibaren ölçülür. 0 anında başlayan iki günlük bir görev 2 anında biter ve sonraki görev o anda başlayabilir. Hesaplama, kaynakların hazır olduğunu, takvimde kesinti ve görevler arasında ek bekleme olmadığını varsayar.

Örnekte Planlama 2 gün, Tasarım 4 gün, Geliştirme 3 gün sürer. Yayın bir kilometre taşıdır ve süre eklemez. Bu yol **9 gün** sürer. Yazım ve İnceleme toplam 3 gün sürer ve bu iki görevin oluşturduğu kol Tasarım ile paralel ilerler. Tüm görev sürelerini toplamak proje süresini olduğundan uzun gösterir.

## Toplam bolluk ile serbest bolluk arasındaki fark nedir?

Toplam bolluk, bir görevin proje bitişini geciktirmeden ne kadar ertelenebileceğidir. Serbest bolluk, görevin doğrudan ardıllarından hiçbirinin en erken başlangıcını değiştirmeden gecikebileceği süredir. Ardılı olmayan tüm görevlerin son bitiş zamanı projenin bitişidir.

Yazım 4. günün sonunda biter ve İnceleme hemen başlayabilir. Yazım için **toplam bolluk 1 gündür**, serbest bolluk ise sıfırdır. Bir günlük gecikme İnceleme başlangıcını 5. günün sonuna taşır. Geliştirme yine 6. günün sonunda başlayabilir. Yazım ve İnceleme bu tek günü paylaşır. İki görev de birer gün gecikirse Yayın ertelenir.

## Kritik yol yönteminde eşit uzunlukta yollar varsa ne olur?

İleri geçişte öncüllerin erken bitişlerinden en geç olanı görevin erken başlangıcıdır. Süre eklenince erken bitiş bulunur. Geri geçişte ardılların geç başlangıçlarından en erken olanı görevin geç bitişidir. Süre çıkarılınca geç başlangıç bulunur. Geç ve erken başlangıç arasındaki fark toplam bolluktur.

İnceleme süresini 1 günden 2 güne çıkarın. Artık iki kol da 6. günün sonunda biter ve proje yine 9 gün sürer. Yol düğmeleriyle iki güzergâhı da inceleyin. Yalnızca bir kolu kısaltırsanız diğerinin süresi değişmez.

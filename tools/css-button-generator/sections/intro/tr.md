## Sayfanız için bir düğme tasarlayın

Bir başlangıç stili seçin, ardından düğme metnini ve renklerini değiştirin. Renk seçici ile altı basamaklı onaltılık alanlar aynı renkleri kontrol eder. Kenarlığın içine boşluk eklemek için iç boşluğu ayarlayın. Örneğin 12 px dikey ve 24 px yatay iç boşluk, metnin iki yanında üst ve altına göre iki kat alan bırakır.

İşaretçiyi önizlemenin üzerine getirin veya dokunmatik ekranda üzerine gelme durumuna geçin. Düğmeye odaklanıp odak halkasını görmek için Tab tuşuna basın. Önizlemeye bağlı bir eylem yoktur.

## Her iki arka plan rengini kontrol edin

İki oran, metni varsayılan ve üzerine gelme arka planlarıyla karşılaştırır. Yazı boyutunu artırsanız bile her sonuç, normal metin için en az 4,5:1 olan WCAG AA eşiğini kullanır. #2563eb üzerinde beyaz geçer, ancak #93c5fd üzerinde beyaz geçmez.

Bu kontroller yalnızca düğme metnini kapsar. Düğme kenarını ve odak halkasını kendi sayfanızın arka planına karşı da kontrol edin. Diğer renk çiftlerini karşılaştırmak için [renk kontrastı denetleyicisini](/tr/tools/color-contrast-checker/) kullanın.

## HTML ve CSS kodunu kullanın

HTML kodunu düğmenin görünmesini istediğiniz yere yapıştırın ve CSS kodunu stil sayfanıza ekleyin. Her ikisinde de aynı sınıf adını kullanın. Düğme sayfanın yazı tipi ailesini devralır; bu nedenle satır sonları değişebilir.

HTML, bir formun gönderilmesini önlemek için `type="button"` kullanır. Düğmeyi kendi eyleminize bağlayın veya form göndermek için `type="submit"` kullanın. Gezinme için `href` ve aynı sınıfa sahip bir bağlantı kullanın. Klavye kullanıcılarının nerede olduklarını görebilmesi için `:focus-visible` kuralını koruyun.

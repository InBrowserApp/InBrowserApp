## CSS ile buzlu cam panel oluşturun

Açık veya koyu bir renk tonu seçin, ardından örnek görselin ya da cihazınızdaki bir fotoğrafın üzerinde bulanıklığı ve opaklığı ayarlayın. Ayrıntılı bir fotoğraf üzerindeki kart için 16 px bulanıklık ve %60 renk tonu opaklığı deneyin. Opaklık arttıkça arka plan daha fazla gizlenir. %100 değerinde panel tamamen opak olur; bulanıklık değişikliği görünmez.

CSS kodunu stil dosyanıza kopyalayın ve bir karta veya gezinme çubuğuna `class="glass-panel"` ekleyin. İç boşluğu ve yerleşimi kendi stillerinizde ayarlayın. Panelin arkasına bir fotoğraf veya [CSS renk geçişi](/tr/tools/css-gradient-generator/) yerleştirin. Önizleme görseli tarayıcınızda kalır ve kopyalanan CSS koduna dahil edilmez.

## Metin neden keskin kalırken arka plan bulanıklaşıyor?

`backdrop-filter` özelliği panelin arkasındaki pikselleri değiştirir. Yarı saydam arka plan bu piksellerin görünmesini sağlarken panelin metni ve simgeleri keskin kalır. Tüm öğeye `opacity` uygulamak içeriği de saydamlaştırır. Görselin kendisini bulanıklaştırmak için [CSS filtre oluşturucuyu](/tr/tools/css-filter-generator/) kullanın.

Düz bir renkte bulanıklaştırılacak ayrıntı yoktur. Efekt görünmüyorsa panelin arka planın üzerinde olduğundan ve kendi opaklığı veya filtresi olan bir üst öğenin etkilenen arka planı sınırlamadığından emin olun. Bulanıklaştırma görsel bir efekttir ve hassas içeriği güvenli biçimde gizlemez.

## Yedeği ve metin kontrastını kontrol edin

Kural düz renkli bir arka planla başlar. Arka plan filtrelerini destekleyen tarayıcılar, desteklenen azaltılmış saydamlık tercihi opak panel istemediği sürece cam efektini uygular. Kodu değiştirmeden iki sürümü karşılaştırmak için düz renkli yedek önizlemesini açın.

Özellikle panel kaydırma sırasında hareket ediyorsa en açık ve en koyu alanlarda okunabilirliği kontrol edin. Normal metin için en az 4,5:1 kontrast oranını hedefleyin. Metnin arkasında görüntülenen arka plandan örnek alın ve [renk kontrastı denetleyicisiyle](/tr/tools/color-contrast-checker/) kontrol edin.

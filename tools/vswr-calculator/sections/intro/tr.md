## 2:1 VSWR ne kadar güç yansıtır?

VSWR seçip 2 girin. Gelen gücün yaklaşık %11,11’i yansır. Anten portuna 100 W ulaştığında yaklaşık 11,11 W geri döner ve 88,89 W kabul edilir. Uyumsuzluk kaybı yaklaşık 0,512 dB’dir. Kabul edilen gücün bir kısmı ısıya dönüşebileceğinden yalnızca bu değer yayılan gücü göstermez.

## Geri dönüş kaybı ve S11 zıt işaretlidir

S11’i logaritmik büyüklük olarak gösteren ağ analizörü −20 dB gösterirken veri sayfası 20 dB geri dönüş kaybı belirtebilir. Elinizdeki ölçümü seçin ve işaretini koruyun. İkisi de 0,1 yansıma katsayısı büyüklüğü, yaklaşık 1,22:1 VSWR ve yalnızca %1 yansıyan güç verir. Daha yüksek geri dönüş kaybı daha az yansıma demektir.

## RF ölçümleri arasında dönüşüm

Gerçek referans empedanslı pasif bir port için `r = |Γ|`, yansıyan gerilim genliğinin gelen gerilim genliğine bölümü olsun. Yansıyan güç oranı `r²`, gerilim duran dalga oranı `(1 + r) / (1 − r)` olur. Geri dönüş kaybı `−20 log₁₀(r)` dB ve uyumsuzluk kaybı `−10 log₁₀(1 − r²)` dB’dir.

Tam uyum 1:1 VSWR ve sonsuz geri dönüş kaybı verir. Tam yansımada VSWR sonsuz, geri dönüş kaybı sıfırdır. Bu sınırları kontrol etmek için %0 veya %100 yansıyan güç kullanın. Ölçümleri aynı frekansta ve referans düzleminde karşılaştırın. Kayıplı bir besleme hattı kötü anten uyumunu gizleyebilir. [Dipol ayarlarken](/tr/tools/dipole-antenna-length-calculator/) düşük VSWR tek başına rezonansı kanıtlamaz veya [reaktansın](/tr/tools/reactance-calculator/) işaretini göstermez.

## LED için direnç nasıl seçilir?

DC besleme gerilimini, bir LED’in hedef akımdaki ileri gerilimini, bu akımı miliamper cinsinden ve seri bağlı aynı LED’lerin sayısını girin. LED’in veri sayfasını kullanın. İleri gerilim, aynı renkteki LED’lerde bile bileşene, akıma ve sıcaklığa göre değişir.

**5 V** besleme, bir **2 V** LED ve **12 mA** hedef akım için direnç üzerindeki gerilim düşümü 3 V olur. Hesaplanan direnç 250 Ω’dur. Bu değere eşit veya büyük ilk E24 değeri **270 Ω**’dur. Belirtilen gerilimlerde akım yaklaşık 11,11 mA olur ve direnç 33,33 mW güç harcar.

## Seri direnç formülü ve E24 değerleri

LED’lerin toplam gerilimini besleme geriliminden çıkarın. Kalan gerilimi [Ohm yasasıyla](/tr/tools/ohms-law-calculator/) amper cinsinden hedef akıma bölün. Akım miliamper cinsindeyken ohm formülü `R = 1000 × (Vs − N × Vf) / I` olur. Besleme, LED düşümlerini karşılayıp dirence gerilim bırakamıyorsa seri LED sayısını azaltın.

E24, her dekatta tercih edilen 24 direnç değerinden oluşur. Yukarı yuvarlamak nominal koşullarda tahmini akımı hedefte veya altında tutar. Bileşenin bantlarını kontrol etmek için [direnç renk kodu hesaplayıcıyı](/tr/tools/resistor-color-code-calculator/) kullanın.

## Hangi güç değeri gerekir?

Direncin watt cinsinden gücü `P = V² / R` olur; V direnç üzerindeki gerilimdir. En yüksek besleme gerilimini, LED’in en düşük ileri gerilimini ve tolerans dahil en düşük direnci kontrol edin. Isıyı ve üreticinin güç azaltma eğrisini hesaba katın. LED’in mutlak maksimum akımını hedef olarak kullanmayın.

Her paralel kol için ayrı direnç kullanın. Bu hesaplayıcı düşük gerilimli DC gösterge devrelerini kapsar. Yüksek güçlü LED’ler genellikle sabit akım sürücüsü gerektirir.

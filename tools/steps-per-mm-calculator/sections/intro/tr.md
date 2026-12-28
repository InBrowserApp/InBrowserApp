## Bir ekseni 1 mm hareket ettirmek için kaç adım darbesi gerekir?

Motorun tam adım sayısını, sürücünün mikro adım ayarını ve taşıyıcının motorun bir turunda aldığı mesafeyi kullanın. **Milimetre başına adım** değerini bulmak için devir başına darbe sayısını bu mesafeye bölün.

1,8° motor bir turda `360 / 1.8 = 200` tam adım atar. 1/16 mikro adım ayarında kontrolcü tur başına `200 × 16 = 3200` darbe gönderir. Sürücünün adım girişi için ayarlanan bölme değerini kullanın. Daha yüksek çözünürlüğe yapılan dahili enterpolasyon bu darbe sayısını değiştirmez.

## Triger kayışları ve hareket vidaları

Kayışlı bir eksende kayış dişleri arasındaki mesafeyi **tahrik kasnağının** diş sayısıyla çarpın. Hatve 2 mm ve diş sayısı 20 olduğunda bir tur kayışı 40 mm ilerletir. Ayar `3200 / 40 = 80` adım/mm olur. Bir darbe 0,0125 mm veya 12,5 µm nominal harekete karşılık gelir.

Vidalı bir eksende teknik bilgiler tur başına hareketi veriyorsa **ilerleme** değerini doğrudan girin. Aksi halde diş hatvesini ağız sayısıyla çarpın. Hatve, komşu dişler arasındaki eksenel mesafedir. Vidanın ucundaki bağımsız diş başlangıçlarını sayın. 2 mm hatve ve dört ağız, tur başına `2 × 4 = 8 mm` ve `3200 / 8 = 400` adım/mm verir. İlerleme olarak 2 mm kullanmak ayarı gerekenden dört kat yüksek yapar.

## Kontrolcüye hangi değer girilir?

Marlin ve GRBL doğrusal eksenlerde milimetre başına adım değerini kullanır. Klipper, `rotation_distance` değerini milimetre cinsinden kullanır ve motor adım sayısı ile mikro adımlar ayrıca ayarlanır. Yukarıdaki örneklerde bu mesafe kayış için 40, vida için 8 olur. Mikro adım ayarını değiştirmek darbe sayısını değiştirir ancak tur başına mekanik hareketi değiştirmez.

Bu hesaplamalar kasnağın veya vidanın doğrudan bağlandığını ve kayışın ya da somunun her birim hareketi için taşıyıcının bir birim hareket ettiğini varsayar. Redüksiyon dişlileri ve hareketli kasnak sistemleri için gerçek aktarım oranları gerekir. Boşluk, esneme ve motor yükü konumlandırma doğruluğunu sınırlayabilir. Ayarı, eksenin hareket alanı olduğu bir yerde kısa ve yavaş bir hareketle kontrol edin. Ölçülen filament beslemesi için [ekstrüder kalibrasyon hesaplayıcısını](/tr/tools/extruder-calibration-calculator/) kullanın.

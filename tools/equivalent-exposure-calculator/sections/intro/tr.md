## Fotoğrafı karartmadan enstantane nasıl değiştirilir?

İyi görünen bir çekimle başlayın. f/8, 1/125 sn ve ISO 100 ayarlarında bir koşucu bulanık görünebilir. Hesaplanacak değer olarak ISO’yu seçin, f/8’i koruyun ve yeni enstantaneyi 1/500 sn yapın. Daha kısa pozlama ışığın dörtte birini alır. ISO’yu 400’e yükseltmek benzer parlaklığı geri getirir ancak kumlanmayı daha görünür kılabilir.

Bir diğer seçenek ISO 100’ü koruyup diyaframı f/4’e açmaktır. Bu, saniyede dört kat ışık alır ve alan derinliğini azaltır. Sahnenin ne kadarının net kaldığını görmek için [alan derinliği simülatörünü](../depth-of-field-simulator/) deneyin.

## Eşdeğer pozlama nasıl hesaplanır?

Sabit bir sahne için hesaplayıcı `t × ISO / N²` değerini sabit tutar. Burada `t` saniye cinsinden enstantane süresi, `N` ise f sayısıdır. ISO, kameranın yakalanan ışığı nasıl işlediğini değiştirir. Sensöre ulaşan ışığı artırmaz.

ISO 100’e normalize edilmiş referans pozlama değeri `EV₁₀₀ = log₂(N² / t) − log₂(ISO / 100)` ile bulunur. Bir stop değişim parlaklığı iki katına çıkarır veya yarıya indirir.

## En yakın ayar neden farklıdır?

Kamera kadranları f/5,6 gibi yuvarlanmış değerler kullanır. Hesaplayıcı gösterilen sayıları kullanır ve stopları karşılaştırarak en yakın yaygın ayarı seçer. Pozitif fark daha parlak, negatif fark daha karanlık bir fotoğraf demektir. Kameranız ve objektifiniz daha dar bir aralık sunabilir.

Işığı ve filtreleri değiştirmeyin. Yeni bir nötr yoğunluk filtresiyle uzun pozlama için [ND filtre hesaplayıcısını](../nd-filter-calculator/) kullanın.

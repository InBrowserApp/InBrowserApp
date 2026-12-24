## Beräkna slutartid med ett ND-filter

Mät ljuset i motivet utan filter och ange slutartiden i sekunder, till exempel `1/125`. Behåll bländare och ISO oförändrade. Ett gråfilter (ND-filter) minskar ljuset så att du kan exponera längre för att jämna ut vatten, göra moln suddiga eller fånga ljusspår.

Varje steg halverar ljuset och fördubblar exponeringstiden. Multiplicera den ursprungliga tiden med `2ⁿ` för ett filter på **n steg**. Med 10 steg blir `1/125 × 1024 = 8,192` sekunder.

## Är ND1000 exakt 10 steg?

Kontrollera vilken skala tillverkaren använder. En filterfaktor på 1000 släpper igenom 0,1 % av ljuset. Optisk densitet (OD) använder en logaritm med basen 10, så **OD 3,0** ger faktorn `10³ = 1000`. Vid 1/125 s ger det 8 s. Ett filter på exakt 10 steg har faktorn 1024. Många filter har avrundade beteckningar. Använd uppmätta värden när de finns.

## Kombinera filter för lång exponering

Addera stegen eller multiplicera faktorerna. ND8 och ND64 tillsammans ger `8 × 64 = 512`, alltså 9 steg. En grundexponering på 1/4 s blir 128 sekunder, eller **2 minuter och 8 sekunder**.

Om tiden överstiger kamerans slutartidsområde, använd Bulb-läget med fjärrutlösare och en [timer](../timer/). Kontrollera en provbild för ändrat ljus, färgstick och mörka hörn. Om du också ändrar ISO eller bländare, se [exponeringstriangeln](../exposure-triangle-practice/) och mät igen.

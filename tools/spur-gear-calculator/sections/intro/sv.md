## Så hittar du modulen för ett kugghjul med raka kuggar

Räkna kuggarna på hjul 1 och välj **Ytterdiameter** i mm eller tum. Mät med skjutmått över motsatta kuggtoppar. Vid ett udda antal kuggar finns ingen topp direkt mitt emot och mätvärdet kan bli för lågt. Slitna toppar minskar också mätvärdet. Jämför uppskattningen med katalogmått och kontrollera ingreppsvinkeln innan du beställer en ersättare.

För ett standardhjul med z kuggar och ytterdiametern D i millimeter är modulen `m = D / (z + 2)`. Ett hjul med 20 kuggar och 44 mm över topparna har modulen **2 mm**. Om du redan känner till modulen eller diametral pitch kan du ange den direkt. Diametral pitch räknar kuggar per tum delningsdiameter, så `DP = 25.4 / m`.

## Delningsdiameter och axelavstånd

Delningscirklarna för två standardhjul berör varandra vid det nominella axelavståndet. Delningsdiametern är `d = m × z`. Med modul 2 och 20 respektive 40 kuggar är diametrarna 40 och 80 mm. Placera axlarna **60 mm** från varandra, halva summan av delningsdiametrarna. Lämna hjul 2 tomt för att beräkna ett enda hjul. Använd [utväxlingskalkylatorn](../gear-ratio-calculator/) för att kontrollera utgående varvtal och rotationsriktning.

Delningen är avståndet längs delningscirkeln mellan motsvarande punkter på intilliggande kuggar, `π × m`. Evolventen börjar på en grundcirkel med diametern `d × cos(20°)`. För en kugg med full höjd och ett fotdjup på 1,25 moduler är fotdiametern `d − 2.5 × m`.

## Kommer kugghjulen att passa ihop?

Båda hjulen behöver samma modul och ingreppsvinkel. Dessa nominella mått gäller raka ytterkuggar utan profilförskjutning. Verktyget kan underskära kuggarna på små hjul och försvaga kuggfoten. Kontrollera interferens, kuggspel och hållfasthet separat. Snedkuggade och profilförskjutna hjul kräver andra beräkningar.

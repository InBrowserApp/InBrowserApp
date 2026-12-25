## Välj ett motstånd för en LED

Ange matningens likspänning, framspänningen för en LED vid önskad ström, strömmen i milliampere och antalet identiska LED i serie. Använd databladet. Framspänningen varierar med komponent, ström och temperatur, även för LED med samma färg.

Med **5 V** matning, en LED på **2 V** och önskade **12 mA** faller 3 V över motståndet. Beräknad resistans är 250 Ω. Första E24-värdet som är minst så stort är **270 Ω**. Vid angivna spänningar ger det cirka 11,11 mA och 33,33 mW effektförlust.

## Formel för seriemotstånd och E24-värden

Subtrahera den sammanlagda LED-spänningen från matningsspänningen. Dela återstående spänning med önskad ström i ampere enligt [Ohms lag](/sv/tools/ohms-law-calculator/). Med ström i milliampere är formeln i ohm `R = 1000 × (Vs − N × Vf) / I`. Om matningen inte räcker till alla LED-spänningsfall och motståndet, minska antalet LED i serie.

E24 är en serie med 24 standardvärden per dekad. Avrundning uppåt håller den uppskattade strömmen vid eller under målet under nominella förhållanden. Kontrollera ringarna med [motståndets färgkodskalkylator](/sv/tools/resistor-color-code-calculator/).

## Vilken effekttålighet behövs?

Motståndets effekt i watt är `P = V² / R`, där V är spänningen över motståndet. Kontrollera maximal matningsspänning, minimal framspänning för LED och minimal resistans inklusive tolerans. Ta hänsyn till värme och tillverkarens deratingkurva. Använd inte LED:ens absoluta maxström som mål.

Använd ett separat motstånd för varje parallell gren. Kalkylatorn gäller indikatorkretsar med låg likspänning. Högeffekts-LED behöver normalt en konstantströmsdrivare.

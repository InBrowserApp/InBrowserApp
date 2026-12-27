## Så korrigerar du en hydrometeravläsning

Läs av skalan för relativ densitet (SG) på din brygghydrometer och mät temperaturen på samma prov. Kontrollera **kalibreringstemperaturen** på stammen eller i instruktionerna. Vanliga märkningar är 20 °C (68 °F) och 60 °F (ungefär 15,56 °C). Använd märkningen på ditt instrument även om rumstemperaturen är en annan.

Ange uppmätt SG som `1,050` eller `1050`. För ett prov på **30 °C** och en hydrometer kalibrerad vid **20 °C** är korrigerat SG cirka **1,0526**. Ändringen är +0,0026. Om temperaturerna är lika ändras inte avläsningen.

## Varför påverkar temperaturen avläsningen?

Varm vört utvidgas vanligen och får lägre densitet, så hydrometern sjunker djupare. Kalkylatorn uppskattar avläsningen vid kalibreringstemperaturen med en vanlig bryggningskorrektion. Den omvandlar temperaturerna till Fahrenheit och multiplicerar uppmätt SG med förhållandet mellan två temperaturfaktorer.

`SG × f(prov) / f(kalibrering)`

`f(T) = 1,00130346 − 0,000134722124 T + 0,00000204052596 T² − 0,00000000232820948 T³`

Faktorn är en kubisk approximation baserad på vattnets densitet. Kalkylatorn täcker 0–40 °C (32–104 °F). Fyra decimaler underlättar fortsatta beräkningar. De ökar inte instrumentets precision.

## Innan du beräknar alkoholhalten

Kyl ett varmt prov före mätningen. Mät helst nära kalibreringstemperaturen och använd tillverkarens tabell om den finns. Ta bort bubblor som fastnat på hydrometern. Temperaturkorrigering kan inte rätta till en flottör som fastnat eller ett felkalibrerat instrument.

Korrigera ursprunglig densitet och slutdensitet var för sig och kopiera värdena till [alkoholkalkylatorn](/sv/tools/abv-calculator/). Korrigera inte värden som redan har korrigerats. Beräkningen gäller en flytande brygghydrometer med SG-skala. En refraktometer uppskattar sockerhalten utifrån brytningsindex. En alkoholmeter är kalibrerad för blandningar av etanol och vatten. Ingen av dessa avläsningar är ett SG-värde, så en annan metod krävs.

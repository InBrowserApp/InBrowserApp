## Hur mycket kan avdunstning kyla luften?

Den vanliga lufttemperaturen är **torrtemperaturen**. När vatten avdunstar i omättad luft tar det upp värme. Den termodynamiska våttemperaturen uppskattar var kylningen skulle stanna om luften blev mättad utan värmeutbyte med omgivningen.

Vid **30 °C, 50 % relativ luftfuktighet och 1013,25 hPa** är våttemperaturen cirka **22,0 °C (71,6 °F)**. Skillnaden på 8,0 °C kallas våttemperaturdepression och anger en ideal gräns för direkt evaporativ kylning. Verkliga kylare ger oftast mindre temperatursänkning. Vid 100 % relativ luftfuktighet sammanfaller temperaturerna.

## Vilket tryck ska jag ange?

Använd stationstrycket på mätplatsen. Många väderappar visar tryck korrigerat till havsnivå, vilket kan vara för högt på hög höjd. En millibar är lika med en hektopascal (hPa). Multiplicera kilopascal med 10 för att få hPa. Vid samma 30 °C och 50 % luftfuktighet sänker ett tryck på 850 hPa uppskattningen till cirka 21,6 °C.

## Så fungerar beräkningen

Kalkylatorn använder ASHRAE:s psykrometriska ekvationer. Relativ luftfuktighet som andel multiplicerad med mättnadsångtrycket ger ångtrycket `e`. Med totaltrycket `P` i samma enhet är fukthalten `W = 0.621945 × e / (P − e)` i kilogram vattenånga per kilogram torr luft. Resultatet visas i gram per kilogram.

För temperaturen `T` i °C är den fuktiga luftens entalpi `1.006T + W(2501 + 1.86T)` i kJ per kilogram torr luft. Beräkningen minskar temperaturintervallet tills energibalansen vid mättnad stämmer med den inmatade fukthalten. Under fryspunkten används is för den våta ytan. Om både is och vatten ger en lösning nära fryspunkten använder kalkylatorn resultatet för flytande vatten. En vätskefuktad veke kan ge ett annat värde nära fryspunkten.

## Våttemperatur, daggpunkt och värmestress

[Daggpunkten](/sv/tools/dew-point-calculator/) är temperaturen där luft som kyls utan att fukt tillförs blir mättad. [Värmeindex](/sv/tools/heat-index-calculator/) uppskattar hur varm fuktig luft känns i skuggan. Bedömning av värmestress med WBGT kräver fler mätningar, bland annat av strålningsvärme. Beräkningen kan inte fastställa en säker exponeringstid.

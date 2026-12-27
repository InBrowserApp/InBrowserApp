## Hur långt ska basreflexröret vara?

Vid **50 L** nettovolym, avstämning till **35 Hz** och ett runt rör med **10 cm innerdiameter** blir längden cirka **31,15 cm (12,26 tum)**. Ena änden ligger i nivå med frontskivan och den andra är fri i lådan. Räkna med skivans tjocklek om hålet ingår i porten.

Ange nettovolym, innerdiameter och antal likadana rör. Längden gäller **varje rör**. För en befintlig låda väljer du **Avstämningsfrekvens** och anger den uppmätta längden på ett rör.

## Nettovolym och portarea

Beräkna [den tomma lådans volym](../volume-calculator/) med innermåtten. Dra av element, stag och rördelarna inuti lådan, inklusive luften i dem. Om rörlängden ändrar volymen som rören upptar, uppdatera nettovolymen och räkna igen.

Två lika rör fördubblar arean. För samma nettovolym och avstämning krävs då längre rör. Kontrollera att de får plats och att luften kan strömma fritt vid de inre öppningarna.

## Formel och ändkorrektion

För en basreflexlåda ger Helmholtzmodellen närmeformeln `L = 23562.5 × N × D² / (V × f²) − k × D`. `L` och `D` är längd och innerdiameter i cm, `V` nettovolym i liter, `f` avstämningsfrekvens i Hz och `N` antal rör. Total area är `N × π × D² / 4`.

Även luften precis utanför röret rör sig. `k × D` kompenserar för den extra akustiska längden. Använd `k = 0.732` för en ände i nivå med en bred plan skiva och en fri, `0.614` för två fria och `0.850` för två i skiva. Flänsen är en plan yta runt öppningen, inte en rundad utvidgning.

Beräkningen tar inte hänsyn till spaltportar, stora utvidgningar, närliggande väggar eller lufthastighet. Mät avstämningen före slutmontering. Använd [impedanskalkylatorn för subwoofrar](../subwoofer-wiring-calculator/) för inkopplingen.

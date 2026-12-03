## Jämför referensfärger med uppmätta Lab-värden

Använd Delta E 2000-kalkylatorn för att kontrollera flera färgmätningar samtidigt, till exempel för provtryck, förpackningsprover eller produktionsserier. Öppna en CSV-fil eller klistra in rader från ett kalkylblad. Varje rad parar ihop en referensfärg med ett uppmätt prov. Båda uppsättningarna CIELAB-värden ska komma från samma mätförhållanden, inklusive samma ljuskälla och standardobservatör.

Välj **Prova exempel** för att se formatet. De obligatoriska kolumnerna är `target_l`, `target_a`, `target_b`, `measured_l`, `measured_a` och `measured_b`. Ange vid behov ett namn eller ID i `sample`. Kolumnerna kan stå i valfri ordning.

## Kontrollera proverna mot toleransen

CIEDE2000 sammanför skillnader i ljushet, kroma och kulörton till ett färgskillnadsvärde, ΔE00. Noll betyder att de angivna Lab-koordinaterna är identiska. Använd den tolerans som avtalats för uppdraget. För det blå paret i exemplet är ΔE00 2,0425. Provet behöver granskas vid toleransen 2 och ligger inom toleransen vid 2,1. Jämförelsen använder det oavrundade värdet. Ett resultat på exakt gränsvärdet ligger inom toleransen.

Välj **Visa rader att granska** för att hitta prover över toleransen och rader där värden behöver rättas. Om en rad har saknade eller oläsbara Lab-koordinater beräknas ingen färgskillnad för den raden.

## Ladda ner en färgskillnadsrapport

CSV-filen innehåller alla prover, båda uppsättningarna Lab-värden, toleransen, ΔE00-resultatet och dess status. Filtret styr vilka rader som visas på skärmen. Den nedladdade CSV-filen innehåller alltid alla prover så att du kan dela den med en leverantör eller spara den med mätprotokollet. Bearbetningen sker i webbläsaren.

[Implementeringsanvisningar och testdata av Sharma, Wu och Dalal](https://www.hajim.rochester.edu/ece/sites/gsharma/ciede2000/)

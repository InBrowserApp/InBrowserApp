## Granska en Safetensors-modellfil

Öppna eller släpp en lokal `.safetensors`-fil för att se vilka tensorer den innehåller. Du kan granska en checkpoint, en LoRA-adapter eller en del av en uppdelad modell. Prova visaren med exempelfilen. Webbläsaren läser längdprefixet och JSON-huvudet och kan därför granska filer på flera gigabyte utan att läsa in modellvikterna eller ladda upp dem.

## Hitta tensornamn, former och datatyper

Sök efter namnet på ett lager eller en parameter, till exempel `encoder` eller `weight`. Varje rad visar den angivna tensorformen, datatypen och antalet byte som tensorn upptar. `[768, 768]` beskriver exempelvis en matris. `F16` betyder 16-bitars flyttal och `BF16` betyder bfloat16. Använd uppgifterna för att jämföra lager eller kontrollera att en checkpoint har de tensornamn och dimensioner du förväntar dig.

## Läs metadata från checkpoints och LoRA-adaptrar

Safetensors kan spara anpassade textfält i filhuvudet. Beroende på exportverktyget kan de innehålla träningsinställningar, namnet på biblioteket som skrev filen eller vikternas format. Kopiera metadata som JSON för att spara dem tillsammans med dina anteckningar. Öppna varje modelldel för sig för att se dess tensorer och fält.

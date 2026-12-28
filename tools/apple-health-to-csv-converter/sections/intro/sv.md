## Exportera Apple Hälsa-data till CSV

1. Öppna Hälsa på din iPhone, tryck på din profilbild eller dina initialer och välj ”Exportera alla hälsodata”. Spara ZIP-filen.
2. Packa upp arkivet och öppna `export.xml` från den uppackade Apple Health-mappen. Använd inte `export_cda.xml` eller ruttfilerna.
3. Förhandsgranska posterna. Välj alla typer eller en enda typ som `StepCount` eller `HeartRate` och ladda sedan ner CSV-filen. För stor historik, håll fliken öppen medan webbläsaren läser filen.

## Vad innehåller varje rad?

Varje `Record` på toppnivå blir en rad med fullständig HealthKit-typ, värde, enhet, start- och slutdatum, skapandedatum samt källnamn och källversion när de finns. Ursprungliga tidsstämplar behåller sina tidszonsoffset. Ett `HKQuantityTypeIdentifierStepCount`-värde på `240` med enheten `count` motsvarar exempelvis 240 steg under det registrerade intervallet. Kategorivärden som sömnstadier kan vara text utan enhet.

CSV-filen grupperar rader efter typ och behåller ursprunglig ordning inom varje typ. Nästlade metadata, träningssammanfattningar, aktivitetsringar, rutter, kliniska dokument och personlig profil utelämnas. Håll den nedladdade filen privat.

## Varför kan stegsumman skilja sig från appen Hälsa?

iPhone och Apple Watch kan registrera samma promenad. Konverteraren behåller båda mätvärdena utan att lösa överlapp eller prioritera källor. Filtrera efter källa och kontrollera intervallen innan du summerar.

UTF-8-CSV använder kommatecken och skyddar celler som liknar kalkylbladsformler med en inledande apostrof. Importera datumkolumner som text för att bevara ursprungliga offset. Använd [CSV-redigeraren](/sv/tools/csv-editor/) för små utdrag eller [konvertera CSV till Excel](/sv/tools/csv-to-xlsx-converter/) för en arbetsbok.

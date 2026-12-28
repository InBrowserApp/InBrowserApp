## Apple Gezondheid-gegevens exporteren naar CSV

1. Open Gezondheid op je iPhone, tik op je profielfoto of initialen en kies **Exporteer alle gezondheidsgegevens**. Bewaar het ZIP-bestand.
2. Pak het archief uit en open `export.xml` uit de uitgepakte map Apple Gezondheid. Laat `export_cda.xml` en de routebestanden buiten beschouwing.
3. Bekijk de records. Kies alle typen of één type zoals `StepCount` of `HeartRate` en download de CSV. Houd bij een grote geschiedenis het tabblad open terwijl de browser het bestand leest.

## Wat bevat elke rij?

Elk `Record` op het hoogste niveau wordt een rij met het volledige HealthKit-type, de waarde, eenheid, begin- en einddatum, aanmaakdatum, bronnaam en bronversie indien beschikbaar. Oorspronkelijke tijdstempels behouden hun tijdzoneoffsets. Een `HKQuantityTypeIdentifierStepCount`-record met waarde `240` en eenheid `count` staat bijvoorbeeld voor 240 stappen in het geregistreerde interval. Categoriewaarden zoals slaapfasen kunnen tekst zonder eenheid zijn.

De CSV groepeert rijen per type en behoudt binnen elk type de oorspronkelijke volgorde. Geneste metadata, work-outoverzichten, activiteitsringen, routes en klinische documenten worden weggelaten. Het persoonlijke profiel is niet inbegrepen. Houd het gedownloade bestand privé.

## Waarom kunnen stappentotalen afwijken van de Gezondheid-app?

Een iPhone en Apple Watch kunnen dezelfde wandeling registreren. De converter behoudt beide metingen zonder overlappingen op te lossen of bronnen voorrang te geven. Filter op bron en controleer de intervallen voordat je waarden optelt.

De UTF-8-CSV gebruikt komma’s en beschermt cellen die op spreadsheetformules lijken met een apostrof vooraan. Importeer datumkolommen als tekst om de oorspronkelijke offsets te behouden. Gebruik de [CSV-editor](/nl/tools/csv-editor/) voor kleine selecties of [converteer CSV naar Excel](/nl/tools/csv-to-xlsx-converter/) voor een werkmap.

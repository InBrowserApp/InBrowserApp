## Eksporter Apple Helse-data til CSV

1. Åpne Helse på iPhone, trykk på profilbildet eller initialene dine og velg «Eksporter alle helsedata». Lagre ZIP-filen.
2. Pakk ut arkivet og åpne `export.xml` fra den utpakkede Apple Health-mappen. La `export_cda.xml` og rutefilene ligge.
3. Forhåndsvis postene. Velg alle typer eller én type som `StepCount` eller `HeartRate`, og last ned CSV-filen. For stor historikk bør fanen være åpen mens nettleseren leser filen.

## Hva inneholder hver rad?

Hver `Record` på toppnivå blir én rad med full HealthKit-type, verdi, enhet, start- og sluttdato, opprettelsesdato samt kildenavn og kildeversjon når de finnes. Opprinnelige tidsstempler beholder tidssoneforskyvningen. For eksempel representerer en `HKQuantityTypeIdentifierStepCount`-post med verdien `240` og enheten `count` 240 skritt i det registrerte intervallet. Kategoriverdier som søvnstadier kan være tekst uten enhet.

CSV-filen grupperer rader etter type og beholder opprinnelig rekkefølge innen hver type. Nestede metadata, treningssammendrag, aktivitetsringer, ruter, kliniske dokumenter og personlig profil er utelatt. Hold den nedlastede filen privat.

## Hvorfor kan skrittsummen avvike fra Helse-appen?

iPhone og Apple Watch kan registrere samme gåtur. Konvertereren beholder begge målingene uten å løse overlapp eller prioritere kilder. Filtrer etter kilde og kontroller intervallene før du summerer verdiene.

UTF-8-CSV bruker komma og beskytter celler som ligner regnearkformler med en innledende apostrof. Importer datokolonner som tekst for å bevare opprinnelige forskyvninger. Bruk [CSV-redigereren](/no/tools/csv-editor/) for små utdrag eller [konverter CSV til Excel](/no/tools/csv-to-xlsx-converter/) for en arbeidsbok.

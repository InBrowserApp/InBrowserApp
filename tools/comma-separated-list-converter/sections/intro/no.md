## Gjør en kolonne om til en kommaseparert liste

Lim inn en kolonne med produktkoder fra Excel eller Google Regneark. Velg **Ett element per linje** for originalen og **Komma (,)** for resultatet. Da blir de tre linjene `0012`, `0085` og `0012` til `0012,0085,0012`. Rekkefølgen, innledende nuller og duplikater beholdes.

Velg **Bytt om skilletegnene** for å snu retningen uten å erstatte originalteksten. Hvis du vil lime inn elementene i hver sin celle på samme rad i et regneark, velger du **Tabulator** for resultatet. Vil du bytte om rader og kolonner i en hel tabell, kan du bruke [Transponer en CSV-fil](/no/tools/csv-transposer/).

## Hvordan deler jeg opp en liste med komma i navnene?

Velg **Komma (,)** for originalen og **Ett element per linje** for resultatet. Listen `"Lee, Sam",Robin` gir to linjer. På den første står det `Lee, Sam` og på den andre `Robin`. Sett det første anførselstegnet helt i starten av feltet. Hvis selve verdien inneholder et dobbelt anførselstegn, skriver du det to ganger, som i `"Size ""M"""`.

Når du velger ett element per linje, leses hver linje som ren tekst. Med andre skilletegn tolker verktøyet anførselstegn rundt felt og samler radene i samme rekkefølge. Hvis et felt i anførselstegn går over flere linjer, velger du et annet skilletegn enn linjeskift for resultatet. Da beholdes hele verdien i ett felt.

## Behold eller fjern tomme elementer

Som standard fjerner verktøyet mellomrom før og etter hvert element og hopper over tomme elementer. Slå av **Hopp over tomme elementer** for å beholde det tomme feltet i `A,,C`. Vil du beholde innrykk, slår du også av **Fjern mellomrom før og etter hvert element**. Bruk [Tekstlinjesortering](/no/tools/text-line-sorter/) for å sortere linjer eller fjerne duplikater.

Hvis teksten kommer fra en kilde du ikke stoler på, bør du formatere cellene som ren tekst før du limer inn teksten i regnearket. Noen regnearkprogrammer tolker verdier som begynner med `=`, som formler.

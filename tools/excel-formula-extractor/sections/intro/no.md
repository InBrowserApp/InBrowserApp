## Finn formler i en Excel-arbeidsbok

Velg en XLSX- eller XLSM-fil for å liste celleformler, også i skjulte regneark. Begrens listen til ett ark eller søk etter tekst som `SUM(`, `#REF!` eller en celleadresse. Søket finner deler av formelen eller adressen og følger ikke avhengigheter.

Hvis et budsjett for eksempel viser `1500` i `B4`, kan du sjekke om cellen inneholder `=SUM(B2:B3)`. En manuelt skrevet sum vises ikke. Bruk [regnearkvisningen](../xlsx-viewer/) til å se omkringliggende celler eller [sammenligning av Excel-arbeidsbøker](../compare-excel-workbooks/) for å sjekke endringer mellom versjoner.

## Kopier en formel eller eksporter treff

Kopier én formel med innledende `=`. Innliming i et regneark kan kjøre formelen, så kontroller den først. CSV-filen inneholder alle treff, også de under den synlige listen. Formeltekst får en apostrof foran slik at den kan undersøkes som tekst.

## Slik leser du lagrede resultater

Arbeidsboken blir i nettleseren. Verktøyet kjører ikke makroer eller beregner formler på nytt. Lagrede resultater kan mangle eller være utdaterte. Beregn og lagre arbeidsboken i Excel for å oppdatere dem.

Formlene bruker filens funksjonsnavn og skilletegn, som kan avvike fra Excel-innstillingene dine. Delte formler rekonstrueres, så kontroller tekst i anførselstegn som `"Q1"` som ligner en celleadresse. Matriseformler kan bare vises i startcellen. Definerte navn og regler for betinget formatering er ikke med.

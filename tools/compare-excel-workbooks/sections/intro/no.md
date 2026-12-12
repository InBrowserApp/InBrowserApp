## Sammenlign to Excel-arbeidsbøker

Velg den eldre filen under **Opprinnelig arbeidsbok** og den nyere versjonen under **Oppdatert arbeidsbok**. Sammenligningen starter automatisk. Den sjekker regneark med samme navn, inkludert skjulte ark, og sammenligner celler med samme adresse. Du kan bruke XLSX- og XLSM-filer uten å laste dem opp.

Filtrer rapporten etter regneark eller endringstype. Velg **Last ned fullstendig CSV-rapport** for å eksportere alle forskjeller, også de som er utenfor gjeldende filtre. CSV-filen skiller formler fra lagrede verdier og setter en apostrof foran formeltekst, slik at regnearkprogrammer leser den som tekst.

## Finn en formelendring selv om summen er lik

Prøv budsjeteksemplet. I `Budget!B4` er den opprinnelige formelen `=SUM(B2:B3)` og den oppdaterte `=B2+B3`. Begge gir `1500`, men formelen er endret. Hvis en formel er uendret, men det lagrede resultatet endres, viser rapporten en verdiendring. En celle med begge endringene telles én gang, som en formelendring.

Excel-filer kan inneholde et lagret resultat fra siste beregning. Verktøyet leser resultatet uten å beregne formler på nytt. Hvis et resultat mangler eller er utdatert, beregn og lagre arbeidsbøkene på nytt i Excel før du sammenligner igjen. Når Excel lagrer en formel én gang for et celleområde, kan tekst som `"Q1"` i formelen forveksles med en cellereferanse. Kontroller uventede endringer i slike delte formler i Excel.

## Hva skjer når rader eller regneark flyttes?

Rekkefølgen på regnearkene spiller ingen rolle. Et regneark med nytt navn vises som et fjernet og et lagt til ark. Hvert ark listes én gang. Verktøyet sammenligner bare celler på ark som finnes i begge filene. Innsetting av en rad kan endre mange adresser. For en tabell som er sortert ulikt i filene, bruk [Sammenlign Excel- og CSV-filer](../compare-excel-csv/) for å matche poster etter ID i stedet.

## Hva omfatter sammenligningen?

Rapporten sammenligner lagrede verdier og typene deres, inkludert tall og tekst, samt formeluttrykk. Anførselstegn skiller tekst fra tall i forhåndsvisningen. Datoer vises som de underliggende serienumrene i Excel. Formatering, diagrammer, kommentarer, makroer, arksynlighet og layoutendringer er ikke med i sammenligningen. Passordbeskyttede filer må først låses opp. Åpne en av versjonene i [XLSX-viseren](../xlsx-viewer/) for å undersøke layouten.

## Vis en Git-patch

Lim inn resultatet fra `git diff --no-color` eller `git show --format=`, eller velg **Åpne fil** for å lese en lokal `.patch`- eller `.diff`-fil. Velg **Vis patch**, og velg deretter filen du vil se endringene i. **Bruk eksempel** viser en patch med både tekstendringer og endringer i filegenskaper. Verktøyet leser patchen i nettleseren.

## Les en samlet diff

En samlet diff deler endringene inn i blokker etter hvor i filen de ligger. Et blokkhode som `@@ -4,3 +4,4 @@` viser startlinjen og antall linjer før og etter endringen. Linjer som begynner med `-` er fjernet, og linjer som begynner med `+` er lagt til. Et mellomrom først på linjen markerer en kontekstlinje som vises i begge versjoner. Kolonnene viser linjenummeret i hver versjon. Et varsel om manglende linjeskift gjelder linjen rett over.

## Gjenkjenn nye filnavn, endrede rettigheter og binære endringer

En Git-patch kan vise at en fil har fått nytt navn, blitt kopiert eller fått endret filmodus uten at tekstlinjene er endret. Hvis modusen for eksempel endres fra `100644` til `100755`, blir en vanlig fil kjørbar. Verktøyet merker binære endringer i fillisten, og kan også lese vanlige tekstvedlegg fra `git format-patch`.

## Se endringer i en merge-commit

En kombinert diff fra en merge-commit viser flere kolonner med gamle linjenumre i samme endringsblokk. For å få en egen patch i samlet diff-format mot hver foreldrecommit kjører du `git show -m --format= HEAD` for den gjeldende merge-commiten. Verktøyet viser endringene i en patch. For å sammenligne to fullstendige tekstversjoner kan du bruke Tekstsammenligning på nettstedet. [Git-patchformatet](https://git-scm.com/docs/diff-generate-patch.html)

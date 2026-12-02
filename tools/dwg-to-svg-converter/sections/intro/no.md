## Konverter en DWG-tegning til SVG

Velg **Åpne DWG-fil** eller slipp en `.dwg`-tegning i verktøyet. Velg **Prøv et eksempel** for å åpne en brakett med omriss, hull, senterlinjer og merknader. Forhåndsvis tegningen og velg **Last ned SVG** for å lagre en vektorfil til en nettside, et dokument eller et vektorgrafikkprogram. Tegningen behandles på enheten din.

## Velg lagene du vil beholde

Bruk **Lag** for å ta med bare delene du trenger. Behold for eksempel omrisset og hullene til en illustrasjon. Ta også med senterlinjene og merknadene hvis du vil ha en tegning med forklaringer. Hvert valgt lag eksporteres som en egen navngitt vektorgruppe i SVG-filen.

## Behold målestokken i tegningen

Hvis DWG-filen angir en lengdeenhet som millimeter eller tommer, oppgis de fysiske målene i SVG-filen i millimeter. Filer uten enhet bruker tegningskoordinatene i SVG-filens viewBox. Forhåndsvisningen tilpasser tegningen til skjermen. SVG-filen har en liten marg rundt den valgte geometrien.

## Hvilke deler av en DWG-fil kan eksporteres?

Konvertereren leser vanlig 2D-geometri i modellområdet, som linjer, polylinjer, buer, sirkler og blokker, samt tekst der det støttes. Teksten blir til vektorkonturer med tilgjengelige skrifttyper og kan derfor se annerledes ut enn i originalen. For et oppsett i papirområdet må du først eksportere eller flytte geometrien du trenger til modellområdet i CAD-programmet. Bygg inn eksternt refererte tegninger i DWG-filen før konverteringen. En DWG-fil med solide 3D-objekter må først eksporteres som en 2D-tegning.

## Konverter en IGES-modell til STEP

Åpne en `.igs`- eller `.iges`-fil, eller velg **Prøv et IGES-eksempel**. Når konverteringen starter, laster verktøyet inn CAD-motoren Open CASCADE og skriver en `.step`-fil. Formatet kalles også STP. Velg **Last ned STEP** for å importere filen i et CAD-program eller sende den til noen som bruker STEP. Modellen blir på enheten din.

IGES og STEP er nøytrale CAD-formater for utveksling av modeller mellom programmer. STEP lagrer kurver, flater, skall og volumlegemer som kan overføres, som CAD-geometri. Eksporten tar vare på geometri og topologi. Den opprinnelige modelleringshistorikken og IGES-tegningens merknader blir i kildefilen.

## Behold de fysiske målene

Konvertereren leser lengdeenheten som er angitt i IGES-filen, og skriver STEP-koordinatene i millimeter. En del som er 2 tommer bred, er like bred i den eksporterte filen, der målet oppgis som 50,8 mm. Åpne flater i en IGES-fil kan eksporteres som flater. Volumlegemer som kan overføres, forblir volumlegemer.

## Se over den konverterte STEP-filen

Åpne den nedlastede filen i [STEP-viseren](../step-viewer/) for å kontrollere form og ytterdimensjoner. Bruk [IGES-viseren](../iges-viewer/) til å se på kildefilen før konvertering. Hvis du trenger en lett modell for nettvisning, kan du bruke [STEP til GLB-konvertereren](../step-to-glb-converter/) til å gjøre STEP-filen om til et polygonnett. [Dokumentasjon om datautveksling i Open CASCADE](https://dev.opencascade.org/doc/overview/html/occt_user_guides__de.html)

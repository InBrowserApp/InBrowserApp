## Slik fjerner du alle utdata i en Jupyter-notatbok

Velg en UTF-8-`.ipynb`-fil i notatbokformat 4. Last ned den rensede kopien og åpne den i JupyterLab eller VS Code. Originalfilen forblir uendret. Du kan også kontrollere kopien i [notatbokviseren](../notebook-viewer/).

Hvis en celle for eksempel skriver ut en logg og viser et diagram, forsvinner begge utdataene. Koden som laget dem, blir værende. Kjør cellen på nytt i et egnet miljø for å gjenskape resultatene. Å fjerne store innebygde diagrammer kan redusere filstørrelsen og gjøre kodeendringer lettere å gjennomgå i Git.

## Hva endres i filen?

Hver kodecelle får en tom `outputs`-liste og `execution_count` satt til null. Dette fjerner lagrede resultater, inkludert feilspor, også i sammenfoldede celler. Verktøyet fjerner også `metadata.widgets` fra notatboken, slik at lagrede interaktive widgetdata ikke følger med kopien.

Cellerekkefølge, ID-er, kildetekst, vedlegg og andre metadata beholdes. Sjekk disse for hemmeligheter og personopplysninger før deling. Å fjerne utdata sletter ikke Git-historikken. Trenger du en rapport der diagrammene fortsatt vises, kan du [eksportere originalnotatboken til PDF](../ipynb-to-pdf-converter/).

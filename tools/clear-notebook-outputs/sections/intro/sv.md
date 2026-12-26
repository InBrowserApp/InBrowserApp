## Rensa alla utdata i en Jupyter-anteckningsbok

Välj en UTF-8-`.ipynb`-fil i anteckningsboksformat 4. Ladda ner den rensade kopian och öppna den i JupyterLab eller VS Code. Originalfilen förblir oförändrad. Du kan också kontrollera kopian i [anteckningsboksvisaren](../notebook-viewer/).

Om en cell exempelvis skriver ut en logg och visar ett diagram försvinner båda resultaten. Koden som skapade dem finns kvar. Kör cellen igen i en lämplig miljö för att återskapa resultaten. Att rensa stora inbäddade diagram kan minska filstorleken och göra kodändringar lättare att granska i Git.

## Vad ändras i filen?

Varje kodcell får en tom `outputs`-lista och `execution_count` satt till null. Det rensar sparade resultat, inklusive felspårningar, även i hopfällda celler. Verktyget tar också bort `metadata.widgets` från anteckningsboken så att sparade interaktiva widgetdata inte följer med kopian.

Cellordning, ID:n, källtext, bilagor och andra metadata behålls. Kontrollera dem efter hemligheter och personuppgifter före delning. Att rensa utdata raderar inte Git-historiken. Om du behöver en rapport med synliga diagram kan du [exportera originalet till PDF](../ipynb-to-pdf-converter/).

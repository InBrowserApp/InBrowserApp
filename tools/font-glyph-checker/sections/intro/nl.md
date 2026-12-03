## Een lettertype testen met de tekst die je gaat gebruiken

Vind ontbrekende Chinese tekens, Japanse kana, accenten en symbolen voordat je een drukproef goedkeurt of een weblettertype publiceert. Open een TTF-, OTF-, WOFF- of WOFF2-bestand en plak de definitieve tekst. Het lettertypebestand en de tekst worden in je browser gelezen.

## Ontbrekende tekens vinden en kopiëren

Open via **Lettertypebestand kiezen** het exacte lettertypebestand dat je gaat leveren, bijvoorbeeld het WOFF2-bestand met de beperkte tekenset van je site. Plak je tekst in **Te controleren tekst** of kies **Voorbeeldtekst invoegen** om verschillende schriftsystemen en symbolen te testen.

Elk ontbrekend teken staat één keer in het resultaat, met het Unicode-codepunt en het aantal keer dat het voorkomt. Gebruik **Ontbrekende tekens kopiëren** om ze bij een tweede lettertype te controleren of om de lijst met een ontwerper te delen. Als `漢` bijvoorbeeld twee keer voorkomt en het lettertype geen koppeling voor dit teken heeft, toont het resultaat `U+6F22` met de telling 2.

## Tekendekking en vervangende lettertypen begrijpen

De controle zoekt de Unicode-codepunten op in de tekentabel van het geselecteerde lettertype. Spaties, besturingstekens en standaard negeerbare tekens, zoals variatiekiezers, worden overgeslagen. Een combinerend accent wordt als afzonderlijk codepunt gecontroleerd als het los in de tekst voorkomt.

Een browser of editor kan een ontbrekend teken met een vervangend lettertype weergeven. Gebruik het rapport om zulke hiaten te vinden. Bekijk daarna een proef in de werkelijke opmaak om ligaturen, emoji-reeksen, varianten en andere effecten van glyphvorming te beoordelen.

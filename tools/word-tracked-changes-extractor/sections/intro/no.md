## Slik eksporterer du sporede endringer fra Word til Excel

Velg en Word-fil (`.docx`) som fortsatt inneholder sporede endringer. Søk etter et navn, en formulering eller en type endring. **Kopier liste** kopierer treffene som ren tekst. **Last ned CSV** lagrer alle treff, også radene du ikke har vist ennå. Åpne CSV-filen i Excel for å sortere etter forfatter eller dato. Dokumentet blir liggende uendret på enheten.

Hvis noen bytter ut **30 dager** med **45 dager** i en kontrakt, kan Word registrere slettingen av «30 dager» og innsettingen av «45 dager» hver for seg. Søk etter **dager** for å se begge oppføringene. Flyttet tekst kan også gi to oppføringer, én der teksten sto før og én der den står nå.

## Slik leser du endringslisten

Hver rad viser et tekstutdrag som Word har registrert som en endring. Word kan dele én redigering opp i flere utdrag. Forfatter og dato vises slik de er lagret, og feltene kan være tomme. Dokumentdelen er det interne filnavnet, for eksempel `word/document.xml`. Avsnittene telles fra én i hver del. Tomme avsnitt og avsnitt i tabellceller teller også med. Tellingen er uavhengig av sidetall og listenummerering.

Verktøyet leser hovedtekst, topptekster, bunntekster, fotnoter og sluttnoter. Formatering, strukturendringer som sletting av en tabellrad og kommentarer utelates. En tom liste er derfor ingen garanti for at filen er uten endringer. Du kan [hente ut kommentarer fra Word](/no/tools/word-comment-extractor/) for å lese skriftlige tilbakemeldinger.

## Kan jeg hente tilbake godtatte endringer?

Når du godtar eller forkaster en endring og lagrer dokumentet, fjerner Word vanligvis oppføringen. Har du begge utkastene, kan du [sammenligne Word-dokumentene](/no/tools/compare-word-documents/) for å se forskjellene i ordlyden. Hvis du vil dele en egen kopi, kan du se på mulighetene for å [rense Word-dokumentet](/no/tools/word-document-cleaner/).

CSV-felt som kan tolkes som formler i et regneark, kan få en apostrof foran innholdet for å beskytte mot dette. Kontroller filen før du deler den. Den kan inneholde slettet tekst og navn på dem som har gjort endringene.

## Een RIS-bestand openen in Excel

Exporteer je referenties uit een onderzoeksdatabase of referentiebeheerder zoals Zotero of EndNote. Kies RIS en neem samenvattingen en trefwoorden mee als je die voor de selectie nodig hebt. Zet het UTF-8-bestand hier neer, controleer de voorvertoning en download de CSV. Importeer die in Excel of Google Spreadsheets als kommagescheiden bestand. Stel kolommen voor identificaties en datums in als tekst om voorloopnullen en oorspronkelijke datums te behouden.

Elke referentie wordt één rij, inclusief duplicaten. De converter werkt lokaal en zoekt geen ontbrekende metadata op. De bestandslimiet is 10 MiB en de tabellimiet één miljoen cellen.

## Wat betekenen de kolomkoppen?

De CSV behoudt de oorspronkelijke RIS-tags van twee tekens als kolomkoppen. Een record begint met `TY` (type) en eindigt met `ER`, dat de grens markeert en geen kolom heeft. Veelvoorkomende velden zijn `TI` voor titel, `AU` voor auteur, `PY` voor publicatiedatum, `DO` voor DOI, `AB` voor samenvatting en `KW` voor trefwoorden.

Twee `AU`-regels met **Lee, Kim** en **Costa, Ana** worden bijvoorbeeld **Lee, Kim | Costa, Ana** in één cel. Vervolgregels worden met spaties samengevoegd. Ontbrekende velden blijven leeg. Alternatieve tags zoals `TI` en `T1` blijven afzonderlijke kolommen, ook als de voorvertoning beide als titel toont. Een apostrof vooraan beschermt tekst die een spreadsheet als formule kan lezen.

## Een literatuuronderzoek voorbereiden

Sorteer het spreadsheet op jaar of voeg kolommen toe voor selectiebeslissingen en notities. Bewaar het RIS-bestand als oorspronkelijke referentiebibliotheek. Gebruik voor BibTeX of opgemaakte citaties de [bibliografieconverter](/nl/tools/bibliography-converter/). Probeer de [CSV-duplicaatverwijderaar](/nl/tools/csv-duplicate-remover/) om herhaalde DOI’s vóór selectie te controleren.

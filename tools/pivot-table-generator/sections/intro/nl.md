## Een draaitabel uit CSV maken

Plak cellen uit Excel of Google Spreadsheets inclusief koprij of open een UTF-8 CSV- of TSV-bestand. Geef elke kolom een unieke naam. Kies het scheidingsteken expliciet als de kolommen niet kloppen. Voor een werkmap [exporteer je eerst een blad als CSV](/nl/tools/spreadsheet-data-export/).

Kies voor een verkooprapport **Regio** als rijen en **Artikel** als kolommen. Kies **Som** en gebruik **Aantal** als waarde. Heeft regio Noord twee theebestellingen van 2 en 5 en één koffiebestelling van 3, dan toont de rij 7 voor thee, 3 voor koffie en 10 totaal. Kies **Rijen tellen** om de drie bestellingen te tellen. Laat kolommen leeg voor één resultaat per regio.

## Totalen en lege cellen

Elk totaal gebruikt de oorspronkelijke records. Groepen met waarden 2 en 4 en met alleen 12 hebben samen gemiddelde **6**, berekend als `(2 + 4 + 12) / 3`. Het gemiddelde van beide groepsgemiddelden zou onjuist 7,5 zijn.

Rijaantallen bevatten records met lege waarden. Som, gemiddelde, minimum en maximum slaan lege waarden over. Een leeg resultaat betekent dat geen records bijdroegen. Nul is een berekend resultaat. Lege groepslabels vormen een eigen groep. Labels zijn hoofdlettergevoelig en groepen verschijnen in volgorde van eerste voorkomen.

## Overzicht kopiëren of downloaden

Kies de decimale punt of komma van je getallen. Verwijder eerst duizendtalscheiding, valutasymbolen en eenheden. Gemiddelden worden afgerond op 12 significante cijfers. Kopieer de tabel als tabgescheiden tekst of download UTF-8 CSV. De export bevat waarden zonder formules. Labels die formules kunnen beginnen krijgen een apostrof vooraan.

Je gegevens blijven in deze browser. De invoerlimiet is 256 KiB, 100 kolommen en 50.000 cellen. Kies bij te veel groepen een minder gedetailleerd veld of filter in de [CSV-editor](/nl/tools/csv-editor/).

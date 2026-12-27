## Een MT940-rekeningafschrift openen in Excel

Kies een SWIFT MT940-rekeningafschrift als platte tekst, vaak opgeslagen als `.sta`, `.mt940` of `.txt`. Controleer de voorvertoning en download de CSV. De conversie gebeurt in je browser. Gebruik UTF-8 indien beschikbaar. Als de tool een andere codering detecteert, probeert hij Windows-1252. Vergelijk namen en accenten met het origineel.

Importeer de CSV in Excel als UTF-8 met een komma als scheidingsteken. Stel rekeningen, datums en referenties in als **Tekst** om voorloopnullen te behouden. Bedragen gebruiken een decimale punt. Filter op rekening en valuta voordat je ze optelt.

## Transacties lezen

Elke `:61:`-post levert één rij op. Vanuit het perspectief van de rekeninghouder wordt een afschrijving `D12,50` **-12.50** en een bijschrijving `C25,00` **25.00**. Een teruggedraaide afschrijving (`RD`) is positief en een teruggedraaide bijschrijving (`RC`) negatief. Begin- en eindsaldo zijn uitgesloten.

- `:25:` identificeert de rekening. Het beginsaldo levert de valuta van het afschrift.
- De valutadatum behoudt het formaat **YYMMDD**. De optionele boekingsdatum behoudt **MMDD**. Het bestand vermeldt geen eeuw.
- De CSV behoudt de transactiecode, referenties en eventuele `:86:`-details. Bankspecifieke codes daarin blijven tekst. Een apostrof vooraan kan tekst beschermen die op een spreadsheetformule lijkt.

## Welke bestanden worden ondersteund?

Gebruik volledige afschriften met beginsaldo `:60F:` of `:60M:` en eindsaldo `:62F:` of `:62M:`. De limiet is 8 MiB en 50.000 transacties. Deze converter controleert saldi niet op aansluiting en verwerkt geen MT942-intradayrapporten. Bewaar het originele afschrift voor controle.

Gebruik voor ISO 20022 XML-afschriften [CAMT.053 naar CSV](/nl/tools/camt-to-csv-converter/). Gebruik [CSV naar XLSX](/nl/tools/csv-to-xlsx-converter/) om een werkmap te maken.

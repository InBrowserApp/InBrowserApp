## Een Arrow- of Feather-bestand openen

Kies **Gegevensbestand openen** of sleep een `.arrow`- of `.feather`-bestand naar de viewer. Apache Arrow IPC-bestanden en -streams worden ondersteund. Feather v2 gebruikt hetzelfde Arrow IPC-bestandsformaat. De viewer leest ongecomprimeerde gegevens en gegevens die met LZ4 of Zstandard zijn gecomprimeerd. Heb je een Feather v1-bestand, sla het dan als Feather v2 op in het programma waarmee het is gemaakt.

## Rijen doorbladeren en het schema bekijken

Gebruik onder **Gegevens** de paginaknoppen om door de records te bladeren. Selecteer een cel om de volledige waarde te bekijken, inclusief lange tekst, lijsten en geneste records. De tabel toont ontbrekende waarden als `null`. Controleer onder **Schema** het gegevenstype van elke kolom, volg de ingesprongen velden in geneste typen en bekijk of een veld null-waarden mag bevatten.

## Getallen en tijdstempels lokaal controleren

De viewer behoudt de cijfers van 64-bits gehele getallen en decimale getallen. Tijdstempels met een tijdzone worden in UTC weergegeven; de oorspronkelijke tijdzone en precisie staan in het schema. Het bestand wordt op je apparaat gedecodeerd in een browserworker. Hoe groot een bestand mag zijn, hangt af van het beschikbare geheugen in je browser.

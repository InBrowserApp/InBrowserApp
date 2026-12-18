## Beregn et manglende kontrollsiffer

Velg formatet for det fullstendige nummeret. Lim inn én identifikator per linje, inkludert innledende nuller. Velg for eksempel **GTIN-13 (EAN-13) / GLN** og skriv `400638133393`. Kalkulatoren legger til `1` og gir `4006381333931`. Skriv inn hele nummeret for å kontrollere siste siffer.

Et nummer med 12 sifre kan være en fullstendig UPC-A eller de første 12 sifrene i en EAN-13. Det valgte formatet bestemmer beregningen. Kontroller blandede formater hver for seg.

## Hvilket GS1-format skal jeg velge?

- **GTIN-8 (EAN-8)**: 7 sifre og et kontrollsiffer. Komprimert UPC-E følger andre regler.
- **GTIN-12 (UPC-A)**: 11 sifre og et kontrollsiffer.
- **GTIN-13 (EAN-13)** og **GLN**: 12 sifre og et kontrollsiffer. GLN identifiserer en part eller et sted.
- **GTIN-14**: 13 sifre og et kontrollsiffer, ofte for en eske med produkter.
- **SSCC**: 17 sifre og et kontrollsiffer for en logistisk enhet som en pall. Utelat applikasjonsidentifikatoren `(00)`.

## Slik virker GS1-kontrollsifferet

Start med sifferet lengst til høyre **før** kontrollsifferet. Multipliser vekselvis med 3 og 1 og summer resultatene. For `400638133393` er summen 89. Legg til 1 for å få 90, neste multiplum av ti. Hvis summen allerede slutter på null, er kontrollsifferet 0.

En feil kan ligge hvor som helst. Sammenlign hele nummeret med kilden før du endrer det. Et gyldig kontrollsiffer beviser ikke at GS1 har utstedt nummeret eller at det tilhører en bestemt bedrift.

Formater målkolonnen som tekst når du limer inn i et regneark, slik at innledende nuller og lange numre beholdes. Bruk [strekkodegeneratoren](/no/tools/barcode-generator/) til å lage en strekkode eller [GS1-strekkodeparseren](/no/tools/gs1-barcode-parser/) til å dele opp skannede felt.

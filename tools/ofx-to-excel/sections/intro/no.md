## Slik konverterer du OFX eller QFX til Excel

Last ned en kontoutskrift i OFX- eller Quicken QFX-format fra banken eller kortutstederen, og åpne den her. Kontroller datoer, beskrivelser, beløp med fortegn og valutaer i forhåndsvisningen. Velg **Last ned Excel** for å få en .xlsx-arbeidsbok med filtre, eller **Last ned CSV** for å få en UTF-8-kodet tekstfil du kan importere i et regnskapsprogram.

Verktøyet leser OFX 1.x og 2.x, også QFX-filer som bruker samme format. Bokførte bank- og kredittkorttransaksjoner beholdes i rekkefølgen fra utskriften. Hvis en fil inneholder utskrifter for flere kontoer, kan du bruke kolonnene for konto, bank og filial til å se hvor hver transaksjon hører hjemme.

## Hva regnearket inneholder

Hver transaksjon får sin egen rad. Eksporten tar med bokføringsdatoen banken har oppgitt, beskrivelse, beløp, valuta, konto-ID, bank-ID, filial-ID, kontotype, transaksjonstype, merknad og transaksjons-ID når opplysningene er tilgjengelige. Beløpene beholder det opprinnelige fortegnet og den opprinnelige valutaen. En eventuell saldo i utskriften gjelder et bestemt tidspunkt. Transaksjonstabellen viser de enkelte kontobevegelsene.

I Excel-arbeidsboken kan du filtrere via overskriftsraden, sortere etter dato og summere beløp. Hvis du importerer CSV-filen i Excel, velger du tekstformat for konto- og transaksjons-ID-er for å beholde innledende nuller. Kontroller rader som mangler dato eller beløp, mot den opprinnelige kontoutskriften før du avstemmer.

## Behandle kontoutskriften lokalt

Verktøyet leser filen lokalt i nettleseren. Kontoutskriften blir på enheten din gjennom hele konverteringen. Du kan prøve eksempelutskriften for å se hvordan resultatet ser ut. For å konvertere den andre veien kan du bruke det tilhørende verktøyet for CSV til OFX eller Excel til OFX.

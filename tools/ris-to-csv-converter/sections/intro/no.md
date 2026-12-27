## Slik åpner du en RIS-fil i Excel

Eksporter referanser fra en forskningsdatabase eller en referansebehandler som Zotero eller EndNote. Velg RIS og inkluder sammendrag og nøkkelord hvis du trenger dem til utvelgelsen. Slipp UTF-8-filen her, sjekk forhåndsvisningen og last ned CSV-filen. Importer den i Excel eller Google Regneark som en kommaseparert fil. Sett identifikator- og datokolonner til tekst for å beholde innledende nuller og opprinnelige datoer.

Hver referanse blir én rad, også duplikater. Konvertereren kjører lokalt og søker ikke etter manglende metadata. Filgrensen er 10 MiB og tabellgrensen én million celler.

## Hva betyr kolonneoverskriftene?

CSV-filen beholder de opprinnelige RIS-taggene på to tegn som overskrifter. En post starter med `TY` (type) og slutter med `ER`, som markerer grensen og ikke har en kolonne. Vanlige felt inkluderer `TI` for tittel, `AU` for forfatter, `PY` for publiseringsdato, `DO` for DOI, `AB` for sammendrag og `KW` for nøkkelord.

To `AU`-linjer med **Lee, Kim** og **Costa, Ana** blir for eksempel **Lee, Kim | Costa, Ana** i én celle. Fortsettelseslinjer settes sammen med mellomrom. Manglende felt forblir tomme. Alternative tagger som `TI` og `T1` forblir separate kolonner selv om forhåndsvisningen viser begge som titler. En innledende apostrof beskytter tekst som regnearkprogrammet kan tolke som en formel.

## Forbered en litteraturgjennomgang

Sorter regnearket etter år eller legg til kolonner for utvalgsbeslutninger og notater. Behold RIS-filen som det opprinnelige referansebiblioteket. For BibTeX eller formaterte sitater, bruk [bibliografikonvertereren](/no/tools/bibliography-converter/). For å kontrollere gjentatte DOI-er før utvelgelsen, prøv [verktøyet for CSV-duplikater](/no/tools/csv-duplicate-remover/).

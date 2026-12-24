## Del en JSON-fil i mindre filer

Velg **Antall poster** for gruppeimport eller **Filstørrelse** for opplastingsgrenser. Velg filen, angi grensen og last ned ZIP-filen. Pakk den ut og importer de nummererte delene i rekkefølge. Behandlingen skjer i nettleseren. Hver del er gyldig alene.

En JSON-fil må inneholde en array på toppnivå. Med to poster per fil blir `[1, 2, 3]` til `[1,2]` og `[3]`. Med 2 500 poster og en grense på 1 000 inneholder de tre filene **1 000**, **1 000** og **500** poster. Nestede arrayer og objekter blir med den overordnede posten. Store ID-er som `9007199254740993` beholder alle sifrene.

## JSON-arrayer og JSON Lines

Bruk `.json` for en array. For `.jsonl` eller `.ndjson` skriver du én fullstendig JSON-verdi per linje. Tomme linjer hoppes over. Hver utdatafil beholder inndataformatet. Bruk [JSON- og JSONL-konvertereren](/no/tools/json-jsonl-converter/) for å endre format først.

## Slik virker størrelsesgrensen

Én KB er 1 000 byte og én MB er 1 000 000 byte. Grensen inkluderer arrayens hakeparenteser og kommaer eller linjeskiftet etter hver JSON Lines-post. Den gjelder hver utpakkede fil. Et tegn kan kreve flere UTF-8-byte. Øk grensen hvis én post ikke får plass.

Bruk en UTF-8-fil på opptil **100 MiB**. Én ZIP kan inneholde opptil **2 000 filer**. For flere deler kan du øke antall poster eller størrelse per fil. Bruk [Slå sammen JSON-filer](/no/tools/merge-json-files/) innenfor fil- og størrelsesgrensene for å kombinere arrayer igjen.

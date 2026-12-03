## Konverter SUP eller PGS fra Blu-ray til SRT med OCR

1. Åpne en separat `.sup`- eller `.pgs`-fil som er eksportert fra et undertekstspor på Blu-ray. Verktøyet leser bildene og tidskodene på enheten din.
2. Velg språket som vises i bildene, og velg **Gjenkjenn tekst**. Nettleseren laster OCR-motoren og språkdataene og behandler deretter bildene lokalt.
3. Bruk **Forrige**, **Neste** eller **Gå til undertekst** for å sjekke hvert bilde og rette teksten. Velg **Last ned SRT** for å lagre de gjennomgåtte undertekstene med de opprinnelige tidsstemplene.

## Hvorfor trenger PGS-undertekster tekstgjenkjenning?

PGS lagrer hver undertekst som et punktgrafikkbilde. Ordene er en del av bildet. OCR leser bokstavene fra hvert bilde slik at ordene kan lagres som tekst i SRT-filen. Sjekk stavemåte, tegnsetting og linjeskift, særlig i dekorativ skrift, på skilt og i rulletekster. Du kan selv skrive inn undertekster som OCR ikke fanger opp. Når du kjører OCR på nytt, fyller verktøyet inn tomme felt og beholder teksten du allerede har.

## Hva skjer med tidspunktene i undertekstene?

Verktøyet henter tidspunktene da hver undertekst vises og fjernes, og skriver dem til SRT med millisekundpresisjon. Hvis et bilde vises fra `00:00:01,023` til `00:00:03,017`, beholder den eksporterte SRT-filen det samme intervallet. En undertekst tas med hvis den har både tekst og sluttid. SRT lagrer tekst og tidsstempler. Bildeplassering, farger og skriftstiler faller bort ved eksport.

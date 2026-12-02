## Slik synkroniserer du undertekster som gradvis kommer ut av synk

1. Velg en SRT-fil eller en frittstående WebVTT-fil. Verktøyet fyller inn to tidspunkter fra undertekstene, ett fra begynnelsen og ett fra slutten av filen. Du kan endre dem for å bruke to linjer du kjenner igjen.
2. Finn det tilsvarende tidspunktet i videoen for hvert synkroniseringspunkt og angi det under **Riktig tid i videoen**. Velg to tidspunkter med god avstand i samme klippversjon.
3. Sammenlign tidspunktene i forhåndsvisningen og last ned den korrigerte undertekstfilen i det opprinnelige formatet. Filen blir værende på enheten din.

## Eksempel på en gradvis tidsjustering

Tenk deg at underteksten ved 00:00:10.000 skal begynne ved 00:00:11.000 i videoen, og at underteksten ved 00:01:50.000 skal begynne ved 00:01:53.000. Angi disse som de to tidsparene. En undertekst ved 00:01:00.000 flyttes da til 00:01:02.000. Den samme justeringen gjelder for både start- og sluttid. Hvis hver linje har like stort avvik, angir du den samme tidsforskjellen ved begge synkroniseringspunktene.

## Hva den korrigerte filen beholder

Resultatet beholder teksten i undertekstene. Innstillinger for hver undertekstblokk, stiler og regioner i WebVTT blir med. Tidsstempler i teksten flyttes med blokken de hører til. Visningstid før 00:00 klippes bort. To synkroniseringspunkter korrigerer et tidsavvik som endrer seg jevnt i samme klippversjon. Bruk **Undertekstkonverterer** hvis du først må åpne et annet undertekstformat eller en fil med en annen tegnkoding. Verktøyet leser filer i UTF-8 eller i UTF-16 med byteordensmerke (BOM) og lagrer resultatet i UTF-8.

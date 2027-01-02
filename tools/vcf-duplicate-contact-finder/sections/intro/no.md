## Finn dupliserte kontakter i en VCF-fil

Eksporter adresseboken som en vCard-fil fra kontaktappen. Velg `.vcf`-filen med UTF-8-koding ovenfor for å sjekke den på enheten din. Skal du sammenligne to eksporter, kan du først [slå sammen VCF-filene](../vcf-merger/). Slå av fjerning av identiske kort der hvis du vil gå gjennom alle kopiene.

Hver gruppe viser et telefonnummer eller en e-postadresse som finnes på minst to forskjellige kontaktkort. Sammenlign navn, organisasjoner og kontaktopplysninger. To versjoner av en kontakt kan for eksempel ha samme e-postadresse, mens bare den ene har et mobilnummer. Utelat det eldste kortet først når du har sjekket at det ikke inneholder opplysninger du fortsatt trenger.

## Hva gir treff?

- E-postadresser sammenlignes uten å skille mellom store og små bokstaver. Punktum og tillegg med plusstegn beholdes.
- Telefonnumre må ha minst sju sifre. Mellomrom, parenteser, punktum og bindestreker ignoreres. For eksempel gir `+1 (202) 555-0142` treff på `+12025550142`. Et plusstegn foran nummeret teller med. Landskode legges aldri til automatisk. Numre med internnummer eller ekstra oppringingsinstruksjoner hoppes over.
- Også andre e-postadresser og telefonnumre på kortet sjekkes. Samme navn alene gir ikke treff.

En familie kan dele en fasttelefon, og flere kolleger kan bruke samme innboks. Behold begge kortene i slike tilfeller. Et kort kan vises i flere grupper. Nummeret viser kortets plass i originalfilen. Hvis du utelater kortet, gjelder det i alle grupper.

## Hva skjer med de opprinnelige kontaktene?

I utgangspunktet er alle kontakter med. Filen du laster ned, inneholder alle kortene du beholder, i opprinnelig rekkefølge. Kontakter uten treff blir også med. Bilder og egendefinerte felt følger kortene. Opplysninger fra utelatte kort overføres ikke til andre kontakter. Ta vare på en sikkerhetskopi og sjekk den nye filen før du importerer den. Hvis originalene fortsatt ligger i adresseboken, kan importen føre til nye duplikater.

Bruk [konverteringsverktøyet for vCard og CSV](../vcard-csv-converter/) for å få oversikt over de viktigste feltene i et regneark.

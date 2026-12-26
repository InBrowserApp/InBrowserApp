## Finn hull i en kolonne med tall

Lim inn opptil 100 000 verdier fra Excel uten overskrift, i valgfri rekkefølge. Bruk heltall fra null og oppover med høyst 30 sifre, uten prefiks eller tusenskilletegn. Komma skiller tallene, så skriv tusen som `1000`. Kontrollen går i trinn på én fra og med minste til og med største tall. **Start** og **Slutt** kan utvide intervallet, men ikke utelate noen tall. Tomme felt fylles ut fra listen.

## Eksempel med et gjentatt fakturanummer

I `0012, 0010, 0012, 0015` mangler `0011`, `0013`, `0014`. Den andre forekomsten av `0012` ignoreres. Velger du `0009` som start, vises også det nummeret. Innledende nuller beholdes hvis alle numrene er like lange og minst ett er fylt ut med nuller.

Kopier ett nummer per linje eller grupper tallene i intervaller som `0013–0014`. Ved mer enn 50 000 manglende tall skjer dette automatisk. Formater målkolonnen som tekst før du limer inn, slik at innledende nuller og lange nummer bevares.

## Mangler det alltid en faktura?

Sjekk originalene. Et nummer kan være reservert eller en faktura annullert. Ved bokstaver eller planlagte hopp kan du bruke [listesammenligning](../list-comparer/) med en fullstendig referanseliste. For andre faste trinn bruker du [kalkulatoren for tallfølger](../sequence-calculator/).

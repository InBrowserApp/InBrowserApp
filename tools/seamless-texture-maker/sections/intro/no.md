## Slik lager du en sømløs tekstur fra et bilde

Velg et nærbilde av stein, sand, gress eller papir med jevn belysning. Bytt mellom **Original** og **Gjentatt** for å sammenligne en gjentakelse på 3 × 3 før og etter blandingen. Se på skjøtene der fire hjørner møtes. Bruk **Enkeltrute** for å kontrollere bildet du skal laste ned.

Start med 20 % overlapping. Øk den hvis en rett linje fortsatt er tydelig. Reduser den hvis detaljer ser doble ut. Verktøyet blander motsatte kanter vannrett og loddrett, inkludert gjennomsiktighet. Det kan ikke rette inn mursteinsrader, fjerne en sterk skygge eller skjule en fremtredende gjenstand som gjentas i hver rute. [Beskjær bildet](../image-cropper/) først for å utelate slike elementer.

## Hvorfor er PNG-filen mindre enn bildet mitt?

Overlappingen bruker en del av bildet to ganger. For et bilde på **1000 × 600 px** med 20 % deler venstre og høyre kant en stripe på 200 px, og øvre og nedre kant deler en stripe på 120 px. Den resulterende ruten er **800 × 480 px**. Hver overlapping avrundes til hele piksler med minst tre piksler.

## Bruk av den repeterbare teksturen

Nedlastingen inneholder én PNG-rute i alle forhåndsvisningsmoduser. For en nettbakgrunn setter du `background-repeat: repeat` i CSS. I et 3D-materiale bruker du gjentakelse på begge akser. For en høydetekstur i gråtoner kan [normalmapgeneratoren](../normal-map-generator/) koble sammen kantene når den beregner overflatedetaljer.

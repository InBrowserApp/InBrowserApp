## Sjekk skriften mot teksten du skal bruke

Finn manglende kinesiske tegn, japanske kana, aksenter og symboler før du godkjenner prøvetrykket eller publiserer en nettskrift. Åpne én TTF-, OTF-, WOFF- eller WOFF2-fil, og lim inn den ferdige teksten. Verktøyet leser skriften og teksten i nettleseren.

## Finn og kopier manglende tegn

Bruk **Velg skriftfil** for å åpne den faktiske skriftfilen som skal leveres, for eksempel WOFF2-delmengden nettstedet bruker. Lim inn innholdet i **Tekst som skal sjekkes**, eller bruk **Sett inn eksempeltekst** for å prøve flere skriftsystemer og symboler.

Hvert manglende tegn vises én gang med Unicode-kodepunkt og antall forekomster. Bruk **Kopier manglende tegn** for å sjekke en annen skrift eller dele listen med en designer. Hvis for eksempel `漢` forekommer to ganger og skriften ikke har en glyf for tegnet, viser resultatet `U+6F22` og to forekomster.

## Slik tolker du tegndekning og bruk av reserveskrift

Verktøyet slår opp Unicode-kodepunkter i tegnkartet til den valgte skriften. Mellomrom, kontrolltegn og tegn som ignoreres som standard, for eksempel variasjonsvelgere, hoppes over. Et kombinerende aksenttegn sjekkes som et eget kodepunkt når det står separat i teksten.

En nettleser eller et redigeringsprogram kan vise et manglende tegn med en reserveskrift. Bruk rapporten til å finne slike mangler, og kontroller deretter et prøveoppsett med den faktiske layouten for å vurdere ligaturer, emoji-sekvenser, varianter og andre typografiske effekter.

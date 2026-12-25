## Hvor mange tegn får plass i én SMS?

Lim inn et utkast for å se kodingen og anslått antall segmenter. En telefon kan vise flere segmenter som én melding, mens leverandøren kan ta betalt for hvert segment.

| Koding           | Én SMS | Hvert segment i en lengre SMS |
| ---------------- | -----: | ----------------------------: |
| GSM-7            |    160 |                           153 |
| Unicode (UTF-16) |     70 |                            67 |

Grensene er i kodede enheter. En lengre melding trenger et header i hvert segment slik at telefonen kan sette delene sammen. For eksempel tar 161 enkle engelske bokstaver to segmenter, med 145 enheter igjen i det andre.

## Hvorfor en emoji eller et buet anførselstegn endrer antallet

De fleste engelske bokstaver, sifre og mellomrom bruker én GSM-7-enhet. Utvidelsestegn som `€`, `^`, `{` og `}` bruker to. Etter 159 gjentakelser av `A` krever `€` to segmenter.

Ett tegn utenfor GSM-7 endrer hele utkastet til Unicode. Å bytte ut rett apostrof med `’` i en engelsk melding på 80 tegn kan for eksempel gjøre ett segment til to. Hvert kinesiske tegn i `你好` bruker én UTF-16-enhet. Emojien 🙂 bruker to, og en sammensatt emoji kan bruke flere.

Velg et tegn i listen for å finne første forekomst. Telleren viser opptil seks forskjellige eksempler. For skjulte mellomrom, bruk [Unicode-kontroll av usynlige tegn](/no/tools/unicode-invisible-character-checker/).

## Dette omfatter anslaget

Telleren holder tegn med to enheter sammen og teller hvert linjeskift i redigeringsfeltet én gang. Den bruker standard GSM-alfabet og teller Unicode i UTF-16-enheter, med ett kodepunkt om gangen ved oppdeling. Leverandører kan behandle sammensatte emojier annerledes, erstatte tegnsetting, legge til avmeldingstekst eller bruke andre headere. Kontroller den endelige meldingen med leverandøren før masseutsending.

## Skapa en upprepad CSS-bakgrund

Välj ett mönster och justera avståndet. Ändra diametern för prickar och linjebredden för rutnät eller ränder. Använd färgrutorna eller klistra in hexadecimala färger. Kopiera CSS-koden och placera deklarationen i en regel som `.card { … }`.

Välj till exempel Rutnät, ställ in avståndet på 24 px och linjebredden på 1 px. Resultatet liknar rutat papper med en linje var 24:e CSS-pixel i båda riktningarna. Om avståndet fördubblas till 48 px förblir linjerna lika tunna.

## Hur upprepas mönstren?

En radiell gradient skapar en prick. Förskjutna prickar använder två förskjutna lager. Två vinkelräta linjära gradienter bildar ett rutnät. Ränder upprepas längs gradientens axel, så vinkeln ändrar även rändernas riktning. Schackrutor använder en konisk gradient med fyra kvadranter. En kvadrat på 16 px behöver en ruta på 32 × 32 px för att upprepa båda färgerna.

Webbläsaren ritar mönstren utan att ladda ner en bild. Kortformen `background` ersätter tidigare bakgrundsinställningar på samma element. För en jämn färgövergång kan du prova [CSS-gradientgeneratorn](../css-gradient-generator/).

## Kan jag lägga mönstret över ett foto?

Välj en transparent bakgrund så att mellanrummen förblir genomskinliga. Förhandsgranskningen visar mönstret på ljusa och mörka ytor. Endast mönstret ingår i CSS-koden. För att behålla ett befintligt foto kan du lägga mönstret på ett separat element ovanpå det.

Använd [färgväljaren](../color-picker/) för att matcha en varumärkesfärg. För text på ett mönster bör du [kontrollera kontrasten](../color-contrast-checker/) mot båda färgerna. En enfärgad yta bakom texten kan hjälpa om en färg ligger för nära textfärgen.

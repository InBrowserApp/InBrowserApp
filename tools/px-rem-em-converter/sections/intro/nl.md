## Omrekenen tussen px, rem en em

Wijzig een van de drie velden om de andere twee om te rekenen. Stel de basislettergroottes in volgens het stylesheet waaraan je werkt. De waarde die je het laatst hebt bewerkt, blijft gelijk als je een basislettergrootte wijzigt. Gebruik de kopieerknop naast een resultaat om een CSS-lengte zoals `1.5rem` te kopiëren.

## De lettergrootte van het hoofdelement gebruiken voor rem

In de meeste CSS-declaraties is `rem` relatief aan de lettergrootte van het hoofdelement, meestal `html`. Bij een lettergrootte van `16px` op het hoofdelement is `1rem` gelijk aan `16px` en `24px` gelijk aan `1.5rem`. Vul de berekende lettergrootte van het hoofdelement van je pagina in.

## De juiste basislettergrootte voor em kiezen

Als je `font-size` instelt in `em`, gebruik dan de overgeërfde lettergrootte als basis. Gebruik voor eigenschappen zoals `padding` of `margin` de berekende lettergrootte van het element zelf. Met een basislettergrootte van `20px` is `1.2em` gelijk aan `24px`. De basislettergroottes voor em en rem kunnen binnen dezelfde indeling verschillen.

## De omrekenformule controleren

Deel het aantal pixels door de bijbehorende basislettergrootte om naar een andere eenheid om te rekenen. Vermenigvuldig met die lettergrootte om weer pixels te krijgen. Zo is een lengte van `24px` gelijk aan `1.5rem` bij een hoofdelement met `16px` en aan `1.2em` bij een basislettergrootte van `20px`. Met `px` wordt hier een CSS-pixel bedoeld. Je kunt decimale waarden en waarden met een voorteken gebruiken waar je CSS-eigenschap die toestaat.

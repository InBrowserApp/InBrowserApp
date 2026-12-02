## Maak een waarheidstabel en Karnaughkaart

Kies twee, drie of vier variabelen. Kies een uitvoerwaarde in de waarheidstabel of op de Karnaughkaart om te wisselen tussen `0`, `1` en `X`. Elke wijziging is meteen zichtbaar in beide weergaven. De kleine getallen op de kaart verwijzen naar de rijnummers in de waarheidstabel. Cel `5` op de kaart met vier variabelen komt bijvoorbeeld overeen met `A B C D = 0 1 0 1`.

Kies **SOP** of **POS** om een minimale booleaanse uitdrukking te zien. Kies een groep om de bijbehorende cellen te markeren. Met **Uitdrukking kopiëren** neem je het resultaat over. **Wissen** zet de huidige tabel op `0`. Bij het wisselen van het aantal variabelen blijven de tabellen bewaard. Met **Ongedaan maken** krijg je de vorige tabel terug nadat je een waarde hebt gewijzigd, de tabel hebt gewist of een voorbeeld hebt geladen.

## Probeer een groep die over de rand van de kaart loopt

In het standaardvoorbeeld met vier variabelen zijn de cellen `0, 2, 5, 7, 8, 10, 13, 15` gelijk aan `1`. De koppen van de rijen en kolommen staan in de volgorde van de graycode `00, 01, 11, 10`. Aangrenzende cellen verschillen daardoor maar in één invoerbit. De linker- en rechterrand grenzen aan elkaar, net als de boven- en onderrand.

In de vier hoeken geldt `B = 0` en `D = 0`. Dat geeft de term `B'D'`. In de cellen `5, 7, 13, 15` geldt `B = 1` en `D = 1`, wat de term `BD` oplevert. Samen vereenvoudigen de termen tot `B'D' + BD`. De uitdrukking is waar wanneer `B` en `D` dezelfde waarde hebben.

## Wat zijn SOP, POS en vrije waarden?

Bij een **som van producten (SOP)** groepeer je cellen met `1`. Elke groep geeft een EN-term. Je combineert de termen met OF. Bij een **product van sommen (POS)** groepeer je cellen met `0`. Elke groep geeft een OF-term. Je combineert de termen met EN. Een apostrof geeft negatie aan. Zo betekent `B'` NIET B.

Stel de uitvoer in op `X` als beide waarden zijn toegestaan voor die invoercombinatie. Een groep mag deze vrije waarden gebruiken als de uitdrukking daardoor minder termen nodig heeft of als de variabelen minder vaak voorkomen. De rekenhulp kijkt eerst naar het aantal termen en daarna naar hoe vaak de variabelen voorkomen. Verschillende uitdrukkingen kunnen hetzelfde minimum bereiken.

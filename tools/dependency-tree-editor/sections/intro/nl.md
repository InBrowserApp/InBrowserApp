## Teken een afhankelijkheidsboom voor een zin

Begin met het voorbeeld of typ een zin met spaties tussen de tokens, inclusief de leestekens. Kies **Tokens gebruiken** om een nieuwe annotatie te beginnen. Elke rij stelt één token voor. De pijl loopt van het syntactische hoofd naar het afhankelijke element en draagt de naam van die relatie. De boom verandert mee tijdens het bewerken.

## Kies een hoofd en een afhankelijkheidsrelatie

In het voorbeeld `She reads books .` is `reads` de wortel. Kies `reads` als hoofd van `She` en voer `nsubj` in voor de onderwerpsrelatie. Kies `reads` ook als hoofd van `books` en voer `obj` in voor het lijdend voorwerp. Gebruik `punct` voor leestekens. Een volledige basisboom heeft één wortel. Voor elk ander token kom je via zijn syntactische hoofden uiteindelijk bij die wortel uit.

## Hergebruik een afhankelijkheidsboom in CoNLL-U of SVG

Kies **CoNLL-U importeren** om één geannoteerde zin te plakken. De editor werkt de kolommen `HEAD` en `DEPREL` van de woordregels bij. De overige velden en de opmerkingen komen mee in het gedownloade bestand. Kies **CoNLL-U downloaden** om de voltooide annotatie opnieuw te gebruiken of **SVG downloaden** om het diagram toe te voegen aan een werkblad, presentatie of document. De [formaatgids van Universal Dependencies](https://universaldependencies.org/format.html) beschrijft alle tien de kolommen.

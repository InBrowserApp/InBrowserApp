## Een stelsel van lineaire vergelijkingen invoeren

Kies 2 × 2 voor twee vergelijkingen met x en y of 3 × 3 voor drie vergelijkingen met x, y en z. Breng alle termen met variabelen naar links en de constanten naar rechts. Voer de coëfficiënten op elke rij in dezelfde volgorde in. Voor `x − 2y = 5` vul je `1`, `-2` en `5` in. Vul 0 in als een variabele ontbreekt. Gebruik breuken zoals `1/3` om afrondingsfouten te voorkomen.

Aan de kassa zijn zeven kaartjes verkocht voor in totaal 18 euro. Een kinderkaartje kost 2 euro en een kaartje voor volwassenen 3 euro. Met x kinderkaartjes en y kaartjes voor volwassenen krijg je `x + y = 7` en `2x + 3y = 18`. Er zijn dus drie kinderkaartjes en vier kaartjes voor volwassenen verkocht. Vul deze aantallen in om beide totalen te controleren. Het aantal kaartjes is `3 + 4 = 7` en de opbrengst is `2 × 3 + 3 × 4 = 18`.

## De eliminatiestappen volgen

In de uitgebreide matrix staat elke rij voor één vergelijking. De laatste kolom bevat de rechterleden. Bij de methode van Gauss-Jordan verwissel je twee rijen, deel je een rij door een getal dat niet nul is of tel je een veelvoud van een rij op bij een andere rij. De oplossingsverzameling blijft bij elke bewerking gelijk.

In het voorbeeld met de kaartjes betekent `R2 ← R2 − 2 × R1` dat je twee keer de eerste rij van de tweede aftrekt. Dan houd je `y = 4` over. Trek die waarde van 7 af en je krijgt `x = 3`.

## Hoeveel oplossingen zijn er?

- **Eén oplossing** betekent dat elke variabele een vaste waarde heeft.
- **Geen oplossing** betekent dat een rij een tegenspraak oplevert, zoals `0 = 3`.
- **Oneindig veel oplossingen** betekent dat minstens één variabele vrij is en er geen tegenspraak is. Bij `x + y = 7` en `2x + 2y = 14` kun je voor y een willekeurig reëel getal t kiezen. Dan geldt `x = 7 − t`.

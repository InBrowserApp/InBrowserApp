## Hoe maak je 250 Ω met standaardweerstanden?

Stel dat een schakeling 250 Ω nodig heeft en je een E24-set hebt. Voer `250` in, selecteer Ω en kies E24. De dichtstbijzijnde enkele weerstand is **240 Ω**, 4% onder de doelwaarde. Met twee standaardcomponenten kun je in beide schakelingen 250 Ω maken.

- **Serie** — Verbind 120 Ω en 130 Ω achter elkaar. Hun weerstanden tellen op tot 250 Ω.
- **Parallel** — Verbind 300 Ω en 1,5 kΩ tussen dezelfde twee punten. Vermenigvuldig de weerstanden en deel door hun som: `300 × 1500 ÷ (300 + 1500) = 250` Ω.

De calculator vindt voor elke schakeling het kleinste absolute verschil. Je kunt twee gelijke componenten gebruiken. Bij meerdere even goede paren krijgt het paar met het kleinste verschil tussen de waarden de voorkeur. Controleer stromen en spanningsvallen in het [gelijkstroomcircuitlab](/nl/tools/dc-circuit-lab/).

## Welke weerstandsreeks kies ik?

Kies de reeks die bij je componenten past. E6, E12, E24 en E96 hebben respectievelijk 6, 12, 24 en 96 voorkeurswaarden per decade. E12 bevat bijvoorbeeld 4,7 Ω, 47 Ω en 470 Ω. De zoekfunctie gebruikt standaard nominale waarden van 1 Ω tot 10 MΩ. Identificeer een component met de [kleurcode](/nl/tools/resistor-color-code-calculator/) of [SMD-opdruk](/nl/tools/smd-resistor-code-calculator/).

## Wat betekent de procentuele afwijking?

Trek de doelwaarde af van de vervangingsweerstand, deel door de doelwaarde en vermenigvuldig met 100. Een negatieve afwijking betekent dat het resultaat te laag is; een positieve dat het te hoog is.

Bij 0% komen de aangegeven nominale waarden exact overeen. De werkelijke weerstand varieert door productietolerantie en temperatuur. Controleer vóór de keuze de vereiste tolerantie en het vermogen dat elke weerstand dissipeert.

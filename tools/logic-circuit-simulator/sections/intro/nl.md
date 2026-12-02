## Een digitale logische schakeling bouwen en testen

Met deze online simulator voor logische poorten stel je een combinatorische schakeling samen uit ingangsschakelaars, logische poorten en uitgangsindicatoren. De simulator werkt in je browser en toont het resultaat zodra je een ingang of verbinding wijzigt.

1. Open een voorbeeld of kies **Lege schakeling**. Gebruik de onderdelenkiezer om ingangsschakelaars, uitgangsindicatoren of logische poorten toe te voegen.
2. Kies een uitgangspin aan de rechterkant van een onderdeel en vervolgens een ingangspin aan de linkerkant van een ander onderdeel. Eén uitgang kan meerdere ingangen aansturen. Sluit je een nieuwe bron aan op een bezette pin, dan vervangt die de vorige verbinding.
3. Zet de ingangsschakelaars op `0` of `1`. De waarden op het werkvlak veranderen direct. Om een verbinding te verwijderen, kies je de aangesloten ingangspin en daarna **Loskoppelen**. Met **Ongedaan maken** herstel je een eerdere indeling of verbinding.

## Probeer de halve en volledige opteller

Een halve opteller telt twee bits op, `A` en `B`. Een XOR-poort levert het sombit `S` en een AND-poort het overdrachtsbit `C`. In het standaardvoorbeeld begin je met `A = 0` en `B = 1`. Dan geldt `S = 1` en `C = 0`. Zet beide ingangen op `1` om het binaire resultaat `10` te zien. Het sombit wordt `0` en het overdrachtsbit wordt `1`.

De volledige opteller verwerkt een derde ingang, het inkomende overdrachtsbit `Cin`. Kies **Volledige opteller** om te zien hoe twee XOR-poorten, twee AND-poorten en een OR-poort de drie ingangen combineren tot `S` en `Cout`. Als je alle drie de ingangen op `1` zet, worden zowel het sombit als het uitgaande overdrachtsbit `1`.

## Wat betekenen de poorten en signalen?

- **AND** geeft `1` als beide ingangen hoog zijn. **OR** geeft `1` als minstens één ingang hoog is.
- **XOR** geeft `1` als de twee ingangswaarden verschillen. **XNOR** geeft `1` als ze gelijk zijn.
- **NOT** keert de waarde van één ingang om. **NAND** keert AND om en **NOR** keert OR om.

Een streepje (`–`) betekent dat het signaal onbekend is. Kijk of een ingang eerder in de schakeling nog niet is aangesloten. Sommige poorten kunnen hun uitgangswaarde al met één ingang bepalen, zoals AND met een ingang op `0`. De simulator rekent combinatorische schakelingen door en geeft wijzigingen meteen door. Terugkoppellussen worden geblokkeerd omdat hun resultaat van een eerdere toestand kan afhangen.

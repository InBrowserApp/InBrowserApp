## Gaten in een kolom getallen vinden

Plak maximaal 100.000 waarden uit Excel zonder koptekst, in willekeurige volgorde. Gebruik gehele getallen vanaf nul met maximaal 30 cijfers, zonder voorvoegsels of scheidingstekens voor duizendtallen. Een komma scheidt twee waarden. Schrijf duizend dus als `1000`. De controle loopt in stappen van één van het kleinste tot en met het grootste getal. Met **Begin** en **Einde** kun je het bereik uitbreiden, maar geen invoer uitsluiten. Lege velden volgen de lijst.

## Voorbeeld met een dubbel factuurnummer

Bij `0012, 0010, 0012, 0015` ontbreken `0011`, `0013`, `0014`. De tweede `0012` telt niet mee. Kies `0009` als begin om ook dat nummer te vinden. Voorloopnullen blijven behouden als alle nummers even lang zijn en er minstens één met nullen is aangevuld.

Kopieer één nummer per regel of groepeer opeenvolgende nummers zoals `0013–0014`. Bij meer dan 50.000 ontbrekende nummers gebeurt dit automatisch. Stel de doelkolom vóór het plakken in op tekst om voorloopnullen en lange nummers te behouden.

## Ontbreekt er echt een factuur?

Controleer de administratie. Een nummer kan gereserveerd zijn of een factuur geannuleerd. Gebruik bij letters of bewuste sprongen de [lijstenvergelijker](../list-comparer/) met de volledige referentielijst. Voor andere vaste stappen gebruik je de [rijencalculator](../sequence-calculator/).

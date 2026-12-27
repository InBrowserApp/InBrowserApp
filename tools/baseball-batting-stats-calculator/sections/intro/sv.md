## Beräkna slaggenomsnittet

Dela antalet hits med antalet officiella at-bats. 30 hits på 100 at-bats ger **.300**. Använd kolumnen AB i matchstatistiken. Plate appearances omfattar även walks, hit by pitch och sacrifices som inte räknas i AB.

Ange **alla hits** i H. En homerun räknas en gång i H och en i HR. Dra bort doubles, triples och homeruns från antalet hits för att få singles. Känner du bara till AB och H, använd slaggenomsnittet. Övriga beräkningar räknar tomma fält som noll.

## Så läser du slagresultaten

Ordningen är slaggenomsnitt, on-base-procent och sluggingprocent. Exemplet ger `.300/.372/.490` och en OPS på **.862**.

- **AVG** = `H / AB`. Alla hits väger lika.
- **OBP** = `(H + BB + HBP) / (AB + BB + HBP + SF)`. Med 10 walks, 2 hit by pitch och 1 sacrifice fly nådde slagmannen en bas 42 gånger på 113 tillfällen som räknas. Ta med avsiktliga walks i BB. Sacrifice bunts ingår inte.
- **SLG** = `TB / AB`. 19 singles, 6 doubles, 2 triples och 3 homeruns ger `19 + 2 × 6 + 3 × 2 + 4 × 3 = 49` baser. Walks och stulna baser ökar inte TB.
- **OPS** = `OBP + SLG`. Värdena summeras före avrundning till tre decimaler. SLG och OPS kan överstiga 1.000.

## Flera matcher

Summera antalen först. 1 av 2 och sedan 1 av 4 ger 2 av 6, alltså **.333**. Ett medelvärde av de två snitten skulle felaktigt ge .375.

Med bara en walk är OBP 1.000. Utan officiella at-bats är AVG, SLG och OPS odefinierade. Använd [räknaren](../tally-counter/) för händelser eller [resultattavlan](../online-scoreboard/) för poäng.

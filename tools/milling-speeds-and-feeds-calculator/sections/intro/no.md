## Slik beregner du skjærehastighet og mating ved fresing

Start med verktøyprodusentens skjærehastighet og mating per tann for materialet og operasjonen. Skriv inn effektiv skjærediameter og antall tenner som skjærer per omdreining. For en vanlig endefres med fire skjær skriver du 4. Når du bytter enhet, omregnes verdiene, slik at du kan bruke en tabell i tommer på en metrisk CNC-maskin.

### Fra skjærehastighet til spindelturtall

På én omdreining beveger skjærekanten seg en strekning på `π × diameter`. For diameter i millimeter og skjærehastighet i m/min bruker du `RPM = 1000 × skjærehastighet / (π × diameter)`. For tommer og overflatefot per minutt (SFM), bytt ut 1000 med 12.

Mating per tann (ofte kalt sponlast i verktøytabeller) er avstanden fresen beveger seg mellom påfølgende tenner. Multipliser med antall effektive tenner for å få mating per omdreining, og deretter med spindelturtallet for å få bordmating i mm/min eller tommer per minutt (IPM).

### Hva om maskinen ikke når målverdien?

En fres på 10 mm med skjærehastighet 120 m/min gir omtrent 3819,72 o/min. Avrundet ned til 3819 o/min, med fire tenner og 0,05 mm per tann, blir resultatet `3819 × 4 × 0,05 = 763,8 mm/min`.

Hvis matingen er begrenset til 600 mm/min, må spindelen gå ned til `600 / (4 × 0,05) = 3000 RPM` for å beholde samme mating per tann. Faktisk skjærehastighet faller til omtrent 94,25 m/min. Hvis spindelens maksimale turtall er lavere, gjelder denne grensen først.

Kontroller at beregnet turtall er over spindelens minimum og at den lavere skjærehastigheten passer til verktøy og emne. Radial inngrepsbredde, sponfortynning, verktøyutstikk og maskinstivhet påvirker passende mating per tann. Kalkulatoren kompenserer ikke for disse faktorene.

For sirkulære hullmønstre kan du bruke [boltsirkelkalkulatoren](/no/tools/bolt-circle-calculator/) til å finne senterkoordinatene. Du kan også [måle en CAD-tegning](/no/tools/cad-measurement/) før du setter opp jobben.

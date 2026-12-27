## Endre lukkertid uten å gjøre bildet mørkere

Start med et bilde som ser riktig ut. Ved f/8, 1/125 s og ISO 100 kan en løper bli uskarp. Velg ISO som verdien som skal beregnes, behold f/8 og sett lukkertiden til 1/500 s. Den kortere eksponeringen slipper inn en fjerdedel så mye lys. ISO 400 gir omtrent samme lysstyrke igjen, men kan gjøre støy mer synlig.

Et annet valg er å beholde ISO 100 og åpne blenderen til f/4. Det slipper inn fire ganger så mye lys per sekund og reduserer dybdeskarpheten. Prøv [dybdeskarphetsimulatoren](../depth-of-field-simulator/) for å se hvor mye av motivet som er skarpt.

## Slik beregnes tilsvarende eksponering

For en uendret scene holder kalkulatoren `t × ISO / N²` konstant. Her er `t` lukkertid i sekunder og `N` blendertallet. ISO endrer hvordan kameraet gjengir lyset som er fanget opp. Det øker ikke lyset som treffer sensoren.

Referansens eksponeringsverdi normalisert til ISO 100 er `EV₁₀₀ = log₂(N² / t) − log₂(ISO / 100)`. En endring på ett trinn dobler eller halverer lysstyrken.

## Hvorfor avviker nærmeste innstilling?

Kamerahjul bruker avrundede betegnelser som f/5,6. Kalkulatoren bruker tallene som vises og velger nærmeste vanlige innstilling ved å sammenligne trinn. En positiv forskjell betyr et lysere bilde og en negativ forskjell et mørkere. Kameraet og objektivet kan ha et mindre område.

Hold lys og filtre uendret. For lang eksponering med et nytt gråfilter bruker du [ND-filterkalkulatoren](../nd-filter-calculator/).

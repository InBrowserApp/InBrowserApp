## Hvor mye vann kan en kanal føre?

Velg **Beregn vannføring** for å anslå vannføringen ved en kjent vanndybde. Velg **Beregn dybde** for å anslå normaldybden for en ønsket vannføring. Mål dybden loddrett fra bunnen til vannflaten. Når du bytter enheter, regnes målene og vannføringen om.

- For en rektangulær renne oppgir du innvendig bredde og setter sidehelningen til 0.
- For en trapesformet grøft med sider som strekker seg 2 m horisontalt for hver meter i høyden, skriver du inn 2. Bruk bredden på den flate bunnen uten sidene.
- For en symmetrisk V-formet kanal setter du bunnbredden til 0 og skriver inn en positiv sidehelning.

Oppgi bunnens lengdehelning i prosent. Et fall på 1 m over 1 000 m er 0,1 %. Bruk [helningkalkulatoren](../slope-calculator/) hvis du kjenner fallet og den horisontale avstanden. Velg Mannings n ut fra den faktiske kledningen og tilstanden. Vegetasjon og avfall øker motstanden, så en høyere n gir mindre vannføring ved samme dybde.

## Eksempel med en rektangulær renne

Med en bunnbredde på 2 m, en dybde på 1 m og loddrette vegger er strømningsarealet 2 m². Bunnen og begge de våte veggene gir en våt omkrets på 4 m. Den frie overflaten er ikke med. Den hydrauliske radiusen er dermed 0,5 m. Ved en bunnhelning på 0,1 % og n lik 0,015 er middelhastigheten omtrent 1,328 m/s og vannføringen 2,656 m³/s.

## Mannings formel og normaldybde

For bunnbredde b, vanndybde y og sidehelning z er arealet `A = y(b + zy)` og den våte omkretsen `P = b + 2y√(1 + z²)`. Den hydrauliske radiusen er `R = A/P`. Med helningen S uttrykt som desimaltall er de metriske ligningene `V = R^(2/3) × √S / n` og `Q = AV`. Mål i fot regnes om til meter for beregningen. Kalkulatoren justerer y til den beregnede vannføringen samsvarer med ønsket verdi.

Anslaget forutsetter at energilinjens helning er lik bunnhelningen. Oppstuvning, svinger og endringer i tverrsnittet kan endre vannstanden. Ta separat hensyn til fribord når dybden sammenlignes med høyden på sidene. For et fullt rør med kjent hastighet kan du bruke [kalkulatoren for rørstrømning](../pipe-flow-rate-calculator/).

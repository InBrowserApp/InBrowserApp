## Når bruker du Friedmans test?

Bruk Friedmans test når de samme personene vurderer tre eller flere design, eller når du måler de samme objektene under flere betingelser. Resultatet kan være en ordnet vurdering eller en numerisk måling. Radene må være uavhengige av hverandre. Under nullhypotesen kan betingelsenes etiketter byttes om innen hver rad.

Lim inn et rektangulært område fra et regneark. Behold samme rekkefølge på betingelsene for hver person. Fjern overskrifter og ID-kolonner, bruk lokalt desimalskilletegn og kontroller manglende målinger mot kilden. Null teller som en måling. Kalkulatoren kjører lokalt og krever fullstendige rader.

## Eksempel med like vurderinger

Last inn eksempelet for å sammenligne tre design vurdert av 12 personer. Den første personen ga poengene 2, 4 og 4. Den laveste poengsummen får rang 1. De like poengsummene deler rang 2 og 3, så begge får 2,5. Etter separat rangering av hver rad er gjennomsnittsrangene 1,125, 2,083 og 2,792.

Teststørrelsen korrigert for like verdier er Q ≈ 17,522 med 2 frihetsgrader. Den tilnærmede p-verdien er 0,000157 og Kendalls W er omtrent 0,730. Det tredje designet får gjerne høyere vurderinger. Den samlede testen alene viser ikke hvilke par som er forskjellige.

## Slik leser du resultatene

- Q måler hvor mye rangsummene avviker fra like summer. Den tilnærmede p-verdien kommer fra øvre hale av en kjikvadratfordeling med én frihetsgrad færre enn antall betingelser.
- Kendalls W deler Q på produktet av antall rader og frihetsgrader. Verdien går fra 0 ved like rangsummer til 1 ved full enighet om rekkefølgen. Hvis alle verdiene er like i hver rad, finnes ingen rekkefølge å teste.
- Ved få rader, få betingelser eller mange like verdier bør du kontrollere tilnærmingen med en permutasjonstest som stokker om etikettene innen radene. Advarselen følger [SciPys veiledning om utvalgsstørrelse](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.friedmanchisquare.html).

For to parede betingelser kan du vurdere [Wilcoxons fortegnsrangtest](../wilcoxon-signed-rank-test-calculator/). Ved flere oppfølgingssammenligninger bør du korrigere for multippel testing med for eksempel Holms metode. For uavhengige grupper bruker du [Kruskal–Wallis-testen](../kruskal-wallis-test-calculator/).

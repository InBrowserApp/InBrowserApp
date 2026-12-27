## Når bruker du McNemars test?

Bruk testen når hver person eller hvert objekt har to ja/nei-utfall, for eksempel svar på samme spørsmål før og etter et kurs. Parene må være uavhengige av hverandre. Ta bare med fullstendige par. Separate summer for de to tidspunktene viser ikke hvor mange som endret svar.

Du kan også sammenligne to klassifikatorer på samme testsett. Bruk den første modellen for radene og den andre for kolonnene. Tell en riktig prediksjon som ja og en feil som nei. En egen [forvekslingsmatrise](../confusion-matrix-calculator/) for hver modell viser ikke om de tok feil på de samme tilfellene.

## Slik angir du en paret tabell

Lim inn disse to radene i en celle eller last eksempelet. Første rad inneholder dem som svarte ja før. Første kolonne inneholder dem som svarte ja etterpå.

```text
18  2
12  18
```

Av 50 personer svarte 18 ja begge ganger og 18 nei begge ganger. To endret seg fra ja til nei, og 12 fra nei til ja. Andelen ja økte fra 40% til 60%, en økning på 20 prosentpoeng.

## Slik beregnes den eksakte p-verdien

La `b` telle endringer fra ja til nei og `c` endringer fra nei til ja. Under nullhypotesen om like marginale andeler er begge retninger like sannsynlige blant parene som endret seg. Med `X ~ Binomial(b + c, 0.5)` er den tosidige p-verdien `min(1, 2 × P(X ≤ min(b, c)))`.

Her endret 14 par seg, og det minste antallet er 2. Det gir `p ≈ 0.01294`. Dette er evidens mot like andeler. Det viser ikke at kurset forårsaket endringen. Når ingen endrer seg, viser kalkulatoren prosentene og lar p-verdien stå tom.

Den eksakte testen fungerer også med få diskordante par. Programvare som bruker en kjikvadratilnærming, med eller uten kontinuitetskorreksjon, kan gi et annet resultat. For to uavhengige grupper med binære utfall, bruk [Fishers eksakte test](../fishers-exact-test-calculator/). For parede numeriske målinger kan du vurdere [paret t-test](../paired-t-test-calculator/).

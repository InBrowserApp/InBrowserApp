## Hvor lang tid tar det å lade en kondensator?

Skriv inn motstand og kapasitans og velg lading eller utlading. Angi forløpt tid for å se kondensatorspenningen da. Skriv inn en målspenning for å finne tiden til kretsen passerer terskelen. De to avlesningene er uavhengige.

RC-tidskonstanten er `τ = R × C`. Med ohm og farad får du sekunder. Med **10 kΩ og 100 µF** er tidskonstanten **1 s**. Dobling av én komponent dobler tiden til samme andel av spenningsendringen.

- **Lading** fra null mot konstant forsyning følger `V(t) = Vs × (1 − exp(−t/τ))`. Med 5 V når kondensatoren omtrent 3,161 V etter 1 s og passerer 3,3 V etter omtrent 1,079 s.
- **Utlading** gjennom motstanden følger `V(t) = V₀ × exp(−t/τ)`. Fra 5 V gjenstår omtrent 1,839 V etter 1 s. I begge retninger tar halvparten av endringen omtrent 0,693 s i dette eksemplet.

## Hvorfor fem tidskonstanter?

Etter én tidskonstant er omtrent 63,2 % av spenningsendringen fullført; etter fem omtrent 99,33 %. Den ideelle kurven nærmer seg sluttspenningen asymptotisk, så velg et mål strengt mellom null og full spenning.

For en RC-forsinkelse bruker du inngangens svitsjeterskel fra databladet. Modellen antar konstant motstand og kapasitans uten lekkasje eller ekstra last. Toleranser og belastning kan endre forsinkelsen. For grensefrekvens og fase, se [RC- og RLC-Bode-plottet](../rc-rlc-bode-plot/).

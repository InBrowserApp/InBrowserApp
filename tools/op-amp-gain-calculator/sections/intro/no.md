## Beregn forsterkningen eller velg en tilbakekoblingsmotstand

Velg en inverterende forsterker, en ikke-inverterende forsterker eller en spenningsfølger. Velg **Forsterkning med tilbakekobling** for å beregne forsterkningen med to motstander, eller **Tilbakekoblingsmotstand** for å finne motstanden som gir ønsket forsterkning. Kretsskjemaet viser inngangsmotstanden Rᵢₙ, referansemotstanden Rg og tilbakekoblingsmotstanden Rf der de brukes. En spenningsfølger kobler utgangen direkte til den inverterende inngangen og har forsterkning 1.

En inverterende forsterker har forsterkningen −Rf/Rᵢₙ, med negativt fortegn. En ikke-inverterende forsterker har forsterkningen 1 + Rf/Rg. Med en referansemotstand på 10 kΩ og en tilbakekoblingsmotstand på 90 kΩ blir den ikke-inverterende forsterkningen for eksempel 10 V/V. Med en referansespenning på 0 V gir en inngangsspenning på 0,2 V da en ideell utgangsspenning på 2 V.

## Still inn referansespenningen og sjekk grensene for utgangsspenningen

For kretsene med motstander gjelder Vout = Vref + A × (Vin − Vref), der A er forsterkningen med fortegn. I den inverterende koblingen går Vref til den ikke-inverterende inngangen. I den ikke-inverterende koblingen er Rg koblet til Vref. Sett referansen til 0 V hvis kretsen bruker jord som referanse, eller oppgi ønsket forspenning.

Oppgi nedre og øvre grense for utgangsspenningen for komponenten og lasten du vil bruke. Kalkulatoren viser den ideelle utgangsspenningen og begrenser den hvis den faller utenfor intervallet du har oppgitt. Hvis den ideelle utgangsspenningen er 6 V og den øvre grensen er 4,5 V, blir den begrensede utgangsspenningen 4,5 V. Se i databladet hvilket utgangsområde som gjelder ved din forsyningsspenning og last.

## Hva den ideelle modellen dekker

Kalkulatoren bruker ideell tilbakekobling via motstander og utgangsgrensene du har angitt. Tilbakekoblingsmotstanden beregnes nøyaktig fra ønsket forsterkning og avrundes først når verdien vises. Velger du en standardmotstand med en verdi i nærheten, kan du oppgi verdien under **Forsterkning med tilbakekobling** for å sjekke resultatet. Kontroller separat den virkelige komponentens fellesmodusområde på inngangen, offset, båndbredde, maksimale endringshastighet (slew rate) og utgangsstrøm.

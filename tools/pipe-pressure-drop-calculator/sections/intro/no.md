## Hvor mye trykk taper et rør?

Skriv inn kjent volumstrøm, faktisk innvendig diameter og rett lengde. Bruk absolutt ruhet i lengdeenheter. Nominell rørstørrelse kan avvike fra innvendig diameter, og korrosjon eller avleiringer kan gjøre gamle rør ruere. For en hydraulisk glatt vegg skriver du inn null ruhet.

For eksempel gir 60 L/min vann ved 20 °C gjennom 10 m rør med 25 mm innvendig diameter og 0,0015 mm ruhet en middelhastighet på omtrent 2,04 m/s. Trykkfallet er **17,43 kPa**, tilsvarende **1,78 m** vanntapshøyde. Ved samme strømning dobles tapet når lengden dobles.

## Darcy–Weisbachs ligning

Del volumstrømmen på tverrsnittsarealet for å finne hastigheten v. Trykkfallet i pascal er `Δp = f × (L/D) × ρv²/2`, med lengde L og diameter D i meter, tetthet ρ i kg/m³ og hastighet i m/s. Del på ρ og 9,80665 m/s² for å få tapshøyden i meter av væsken som strømmer.

[Reynolds-tallet](/no/tools/reynolds-number-calculator/) er `Re = ρvD/μ`. Konverter dynamisk viskositet μ fra mPa·s til Pa·s ved å dele på 1 000. Vanneksempelet bruker 998,2 kg/m³ og 1,002 mPa·s. Endre begge egenskapene for andre væsker eller temperaturer.

- Under 2 300 er Darcy-friksjonsfaktoren `64/Re`.
- Fra 2 300 til og med 4 000 kan forstyrrelser endre strømningsregimet, så kalkulatoren viser ikke tapsanslag.
- Over 4 000 løser kalkulatoren Colebrook-ligningen med Re og forholdet mellom ruhet og diameter. Darcy-faktoren er fire ganger Fanning-faktoren.

## Inkluderes bend eller høydeforskjeller?

Anslaget gjelder stasjonær, fullt utviklet strømning av en newtonsk væske i et fylt sirkulært rør med konstant diameter. Relativ ruhet begrenses til 5 %. Legg til tap i ventiler og rørdeler separat. Ta hensyn til høydeforskjell med [kalkulatoren for hydrostatisk trykk](/no/tools/hydrostatic-pressure-calculator/). Hvis du kjenner hastigheten i stedet for volumstrømmen, bruk [kalkulatoren for rørstrømning](/no/tools/pipe-flow-rate-calculator/).

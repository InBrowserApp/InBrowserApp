## Hvor mye støyeksponering gir 100 %?

Fire timer ved **85 dBA** bidrar med **50 %** av anbefalt daglig dose. Én time ved **91 dBA** legger til ytterligere **50 %**. Til sammen når disse fem timene **100 %**, tilsvarende **85 dBA over åtte timer** etter NIOSHs 3 dB-regel.

Angi representativt A-veid lydnivå og tid for hver påfølgende oppgave. For 90 minutter angir du 1 time og 30 minutter. La et ubrukt tidsfelt stå tomt. Legg til opptil 20 perioder som til sammen varer høyst 24 timer. Hvis maskiner går samtidig, bruker du det samlede nivået ved arbeidstakerens posisjon i perioden. [Desibelkalkulatoren](../decibel-calculator/) kan kombinere uavhengige samtidige kilder.

## Slik beregnes daglig støydose

[NIOSHs anbefalte eksponeringsgrense](https://www.cdc.gov/niosh/noise/about/index.html) er 85 dBA over åtte timer. Hver økning på 3 dB halverer tiden som gir samme dose. For eksempel bidrar to timer ved 88 dBA like mye som fire timer ved 85 dBA.

For et nivå L i dBA er referansetiden i timer `T = 8 × 2^((85 − L) / 3)`. Del hver varighet i timer på referansetiden og summer brøkene til D. Daglig dose er `100 × D` prosent. Det tidsvektede gjennomsnittet over åtte timer i dBA er `85 + 3 × log₂(D)`. Bare viste resultater avrundes.

## Hvilke målinger bør jeg bruke?

Bruk kalibrerte målinger ved ørets posisjon. [NIOSHs dosimeterinnstillinger](https://www.cdc.gov/niosh/noise/prevent/understand.html) angir en terskel på 80 dBA. Utelat perioder med jevnt nivå under 80 dBA. Ved varierende støy, særlig rundt denne terskelen, bør du bruke et personlig dosimeter. En enkelt punktmåling kan overse støyende intervaller.

Dette anslaget dekker bare periodene som er lagt inn. Det kan ikke vurdere impulsstøy, ta hensyn til hvordan hørselsvernet sitter eller bekrefte at arbeidsmiljøregler er oppfylt. En dose under 100 % garanterer ikke beskyttelse mot hørselstap. Andre standarder kan bruke en annen terskel eller utvekslingsfaktor.

## Beregn etterklangstiden i et rom

RT60 er tiden det tar før lydnivået faller med 60 dB etter at lydkilden stilner. Angi innvendig **Lengde**, **Bredde** og **Høyde** for det rektangulære rommet i meter eller fot. Angi en absorpsjonskoeffisient for **Gulv**, **Himling** og **Vegger**. Beregningene og avklingingskurvene oppdateres når du endrer rommet.

## Velg absorpsjonskoeffisienter

Koeffisienten 0 tilsvarer en ideelt reflekterende flate, og 1 tilsvarer full absorpsjon. Hent verdier fra produktdata for samme oktavbånd, for eksempel 500 Hz. Veggfeltet gjelder alle fire veggene under ett. Hvis flatene har flere materialer, bruker du et gjennomsnitt vektet etter arealet til hvert materiale. I et rom på 6 × 4 × 2,7 m med koeffisientene 0,15 for gulvet, 0,10 for himlingen og 0,20 for veggene er det ekvivalente absorpsjonsarealet 16,8 m². Anslaget er omtrent 0,62 s med Sabine og 0,57 s med Eyring.

## Sammenlign anslagene fra Sabine og Eyring

Sabines formel anslår RT60 med `0.161 × V / A`. `V` er volumet i kubikkmeter, og `A` er summen av arealene multiplisert med absorpsjonskoeffisienten for hver flate. Eyring bruker `0.161 × V / [−S × ln(1 − A/S)]`, der `S` er det samlede overflatearealet. Verdiene ligger tett ved lav gjennomsnittlig absorpsjon og spriker mer når absorpsjonen øker. Hver avklingingskurve viser det relative lydnivået fra lydkilden stilner til nivået når −60 dB.

## Dette beskriver rommodellen

Begge formlene forutsetter at lyden sprer seg i hele rommet og at absorpsjonen er fordelt over flatene. Beregningen bruker overflatenes absorpsjon i ett frekvensbånd og ser bort fra absorpsjon i luft. I et virkelig rom kan lyden klinge av i ulikt tempo ved forskjellige frekvenser og posisjoner, særlig nær en lavfrekvent resonans. Bruk anslaget til å sammenligne akustiske tiltak, og kontroller resultatet med en måling i rommet.

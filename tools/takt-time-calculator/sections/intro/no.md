## Beregn takttid

Takttid er det gjennomsnittlige intervallet mellom ferdige enheter som kreves for å dekke kundebehovet. Oppgi hele skiftlengden, minuttene linjen etter planen står stille og antallet godkjente enheter som trengs. Beregningen oppdateres mens du skriver.

Trekk planlagte stopp fra den planlagte tiden og del nettotiden på behovet. Med tid i sekunder er formelen `takt = (skift − pauser) / behov`. La pauser stå tomt hvis du allerede har oppgitt netto produksjonstid. Tell bare med lunsjpausen hvis produksjonen stopper under lunsjen.

## Eksempel for et skift på åtte timer

Etter 30 minutter med pauser gjenstår 450 produksjonsminutter eller 27000 sekunder. For en ordre på 600 enheter må linjen fullføre én godkjent enhet hvert **45. sekund**. Det tilsvarer **80 enheter per produksjonstime**. Hvis to skift deler ordren likt, bruker du 300 enheter og tiden for ett skift.

## Takttid og syklustid

Takttiden angir tempoet som kreves. Faktisk syklustid måler gjennomsnittlig intervall mellom godkjente enheter som forlater linjen. Ved batchproduksjon deler du tiden mellom batcher på antallet godkjente enheter per batch. Bruk samlet produksjon fra parallelle stasjoner når behovet gjelder dem alle.

Med 50 sekunder per enhet kan samme skift fullføre **540 enheter**. De resterende 60 enhetene krever **50 minutter ekstra** i dette tempoet. Kapasiteten rundes ned til hele enheter. Selv om antallet hele enheter tilsvarer ordren, kan det være litt tid igjen før neste enhet kan fullføres.

Bruk en representativ syklustid som tar hensyn til vanlige produksjonstap. Unngå å telle samme stopp både i pausene og i syklustiden. Bruk [OEE-kalkulatoren](../oee-calculator/) til å undersøke mangel og skille mellom tap som skyldes stopp, hastighet og kvalitet. For skift som krysser midnatt kan du kontrollere varigheten med [arbeidstidskalkulatoren](../work-hours-calculator/).

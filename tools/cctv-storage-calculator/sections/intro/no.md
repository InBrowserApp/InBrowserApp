## Hvor mye lagringsplass trenger kameraene?

Bruk gjennomsnittlig bithastighet for strømmen NVR eller DVR faktisk tar opp, inkludert lyd hvis aktivert. Oppløsning og bildefrekvens alene kan ikke forutsi bithastigheten. Har kameraene samme tidsplan og ulik bithastighet, legger du sammen hastighetene og deler på antall kameraer.

Oppgi ønsket lagringstid. Har du allerede en opptaker, oppgi tilgjengelig plass til opptak etter formatering, RAID og reservert plass for å se hvor lenge det går før eldre klipp overskrives.

## Eksempel med fire kameraer

Fire kameraer med 4 Mbps hver gir totalt 16 Mbps. Del på åtte for å konvertere bit til byte. Med 2 MB per sekund i 86 400 sekunder bruker én dag **172,8 GB**. Enhetene er desimale: 1 TB er 1 000 GB.

`GB/dag = kameraer × Mbps × timer × 3 600 ÷ 8 000`

For 30 dager med kontinuerlig opptak trengs **5,184 TB** før overhead. Med 6 TB brukbar plass gir 6 000 GB delt på 172,8 GB per dag omtrent **34,72 dager**.

## Hva endres ved bevegelsesopptak?

Hvis hendelser dekker en fjerdedel av dagen, oppgir du 6 timer. De samme kameraene bruker da 1,296 TB på 30 dager. Ta med sekundene før og etter hver utløsning. Sjekk flere travle dager: bevegelse, bildestøy om natten og variabel bithastighet kan øke lagringsbehovet.

Bruk [medieinfoviseren](/no/tools/media-info-viewer/) for å sjekke bithastigheten i et prøveopptak eller [videobithastighetskalkulatoren](/no/tools/video-bitrate-calculator/) for å anslå størrelsen på ett klipp.

## Hvilken videobitrate passer innenfor en filstørrelsesgrense?

Velg **Videobitrate**, skriv inn varighet og ønsket størrelse, og angi samlet bitrate for alle lydsporene. Kopier resultatet i kbps til innstillingen for gjennomsnittlig bitrate i koderen. Skriv 0 for lyd ved video uten lyd.

En video på 10 minutter er 600 sekunder. Et mål på 150 MB gir totalt 2000 kbps. Med 128 kbps lyd gjenstår **1872 kbps** til video.

`150 × 8000 ÷ 600 − 128 = 1872 kbps`

Kalkulatoren avrunder tilgjengelig videobitrate ned til hele kbps. En byte inneholder åtte biter. Enhetene er desimale: 1 MB er 8000 kilobit, 1 GB er 1000 MB og 1 Mbps er 1000 kbps.

## Anslå filstørrelse før opptak

Velg **Filstørrelse** og skriv inn gjennomsnittlig video- og lydbitrate. For én time med 8 Mbps video og 128 kbps lyd er anslått størrelse **3657,6 MB**.

`(8000 + 128) × 3600 ÷ 8000 = 3657.6 MB`

Bruk gjennomsnittsverdier for video med variabel bitrate. Topprate eller oppløsning alene kan ikke forutsi endelig størrelse. Containermetadata, undertekster og variasjon i koderen kan føre til at grensen overskrides. La det være margin og kontroller den ferdige filen.

Undersøk et eksisterende opptak med [Medieinformasjonsviser](/no/tools/media-info-viewer/). For å redusere en ferdig fil, bruk [Komprimer video](/no/tools/video-compressor/).

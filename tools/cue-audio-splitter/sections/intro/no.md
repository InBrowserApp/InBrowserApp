## Slik deler du opp et FLAC- eller WAV-album med en CUE-fil

1. Velg eller slipp lydfilen med hele albumet og den tilhørende `.cue`-filen. Du kan legge til begge samtidig eller én om gangen.
2. Sjekk titlene, starttidene og lengdene i sporlisten. Hvis tidene ser feil ut, bytt til CUE-filen som fulgte med albumet.
3. Velg **Del opp i spor**. Last ned sporene enkeltvis, eller velg **Last ned alt som ZIP** for å lagre alle samlet.

FLAC-album gir FLAC-spor, og PCM WAV-album gir WAV-spor. Verktøyet støtter 16- og 24-biters lyd og beholder lydprøvene, samplingsfrekvensen og kanalene. Filnavnene inneholder spornummer og tittel. Taggene inneholder tittel, artist, album og spornummer når opplysningene er tilgjengelige. Filene behandles på enheten din.

## Slik angir CUE-filen sporgrensene

En CUE-fil er en tekstfil som lister opp sporene i ett opptak. Hver `INDEX 01` angir starten på et spor i minutter, sekunder og CD-rammer. For eksempel betyr `03:12:37` 3 minutter, 12 sekunder og 37/75 av et sekund. Verktøyet bruker tidskodene til å dele opptaket ved de tilsvarende lydprøvene.

Lyden fra starten av pausen ved `INDEX 00` til neste `INDEX 01` blir med i det foregående sporet. Lyden før starten på det første sporet blir med i spor 1, slik at hele opptaket bevares. Hvis CUE-filen viser til flere filer, bruk en CUE-fil som hører til den enkelte albumfilen du vil dele opp.

## Hvorfor vises noen låttitler med rare tegn?

Eldre CUE-filer kan bruke en regional tegnkoding. Hvis **Tegnkoding for CUE-filen** vises, velger du kodingen som viser titlene riktig før du deler opp albumet. Du kan også lagre CUE-filen som UTF-8 i et tekstredigeringsprogram og åpne den på nytt.

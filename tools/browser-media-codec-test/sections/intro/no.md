## Sjekk avspilling og opptak i nettleseren

Åpne **Video** eller **Lyd** for å sammenligne vanlige medieformater. Hver rad viser den nøyaktige MIME-typen som brukes i testene. **Avspilling** spør nettleserens HTML-mediespiller om den kan spille av kombinasjonen. **Opptak** spør nettleserens MediaRecorder om den støtter samme kombinasjon som utdataformat. Testen sjekker nettleseren på denne enheten uten å laste en video, åpne en fil eller be om tilgang til kamera eller mikrofon.

En nettleser kan for eksempel spille av MP3-lyd og ta opp i WebM med Opus. Når du velger format for en opptaksfunksjon på nett, kan du sammenligne kolonnen **Opptak** i nettleserne du trenger å støtte. Start med **Avspilling** når du feilsøker en fil som ikke vil åpne.

## Sjekk en bestemt beholder og kodek

En mediebeholder som MP4 eller WebM kan inneholde ulike video- og lydspor. Den valgfrie parameteren `codecs` beskriver sporene mer presist enn filendelsen. For å sjekke WebM med VP9-video og Opus-lyd oppgir du `video/webm; codecs="vp9,opus"` under **Sjekk en MIME-type** og velger **Sjekk**. Bruk [Medieinformasjonsviser](../media-info-viewer/) til å identifisere sporene i en eksisterende fil.

## Tolk resultatene

- **Trolig støttet** betyr at nettleseren regner med å kunne spille av den oppgitte typen. **Usikkert** betyr at den trenger mer informasjon, ofte om sporene eller kodekprofilen.
- **Støttes** i kolonnen **Opptak** betyr at MediaRecorder rapporterer at den kan lage opptak i det oppgitte formatet. **Utilgjengelig** betyr at nettleseren ikke tilbyr sjekken av opptaksstøtte.
- **Støttes ikke** betyr at nettleseren rapporterer manglende støtte for den oppgitte MIME-typen i den aktuelle kolonnen. Sjekk stavemåten og listen over kodeker når du oppgir en egen type.

Nettleserens svar gjelder typen som vises. Opptakssjekken kan kjenne igjen en kodek uten å kontrollere alle detaljene i kodekens profil eller nivå. Den nøyaktige kodekprofilen, oppløsningen, bitdybden, operativsystemet og tilgjengelig maskinvare kan påvirke avspilling eller opptak i praksis. Hvis en fil med en støttet type ikke fungerer, undersøk sporene og prøv avspilling i nettleseren og på enheten du vil bruke.

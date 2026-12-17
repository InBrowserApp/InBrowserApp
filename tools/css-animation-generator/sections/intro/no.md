## Lag en CSS-animasjon med to nøkkelbilder

Ta utgangspunkt i et forhåndsvalg og juster start og slutt hver for seg. For å få et kort til å gli opp og bli synlig kan du starte med en loddrett forskyvning på 40 px og 0 % opasitet. Avslutt med 0 px og 100 % opasitet. Positive verdier flytter elementet mot høyre eller nedover. Med 100 % skalering beholder elementet den opprinnelige størrelsen.

Angi varighet og tidsfunksjon, og spill av forhåndsvisningen. Sett animasjonen på pause for å se nærmere på bevegelsen, eller start på nytt for å se den fra begynnelsen. Når du endrer en verdi, stopper avspillingen slik at du ser det valgte nøkkelbildet. Tilbakestilling gjenoppretter de opprinnelige verdiene for forhåndsvalget.

## Bruk animasjonen på et element

Kopier CSS-koden til stilarket og gi et element klassen `animated`, for eksempel `<div class="animated">Hello</div>`. Regelen `@keyframes` definerer de to tilstandene. Kortformen `animation` knytter animasjonen til klassen. Hvis du bruker flere genererte animasjoner på samme side, må du gi hver klasse og hver nøkkelbilderegel et eget navn og oppdatere referansen i kortformen.

Så lenge animasjonen gjelder, overstyrer den eksisterende transformasjon og opasitet. Hvis elementet allerede bruker en transformasjon i sideoppsettet, kan du legge det i et omsluttende element og animere dette. Eksemplet forutsetter skriveretning fra venstre mot høyre. Når skriveretningen er fra høyre mot venstre, kan rotasjonen i CSS gå motsatt vei.

## Tempo, gjentakelse og redusert bevegelse

Bruk `ease-out` når et element kommer inn i bildet, eller `linear` for jevn rotasjon. Etter én avspilling blir det siste nøkkelbildet stående. Med «Gjenta» hopper animasjonen tilbake til starten etter hver avspilling. Med «Frem og tilbake» snur bevegelsen hver gang, så en hel tur frem og tilbake tar dobbelt så lang tid som den valgte varigheten.

Forhåndsvisningen starter bare når du ber om det. Den kopierte klassen starter animasjonen automatisk bare når betingelsen `prefers-reduced-motion: no-preference` er oppfylt. Sørg for at elementet kan brukes uten animasjon, og at besøkende kan sette kontinuerlige bevegelser på siden på pause.

Utforsk hvordan utgangspunktet påvirker en transformasjon med [CSS transform-generatoren](/no/tools/css-transform-generator/), eller lag en egen tidsfunksjon for stilarket med [CSS cubic Bézier-generatoren](/no/tools/css-cubic-bezier-generator/).

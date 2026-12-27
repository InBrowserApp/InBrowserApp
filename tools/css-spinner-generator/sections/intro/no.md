## Lag en lasteindikator for en nettside

Velg en roterende ring, pulserende prikker eller bevegelige stolper. Angi bredden i piksler og tiden for én syklus i millisekunder. Kortere varighet gir raskere animasjon. Prøv **24 px og 900 ms** for en liten indikator ved siden av «Lagrer endringer…».

Bruk den mørke bakgrunnen til å sjekke fargen mot en annen flate. Bakgrunnen i forhåndsvisningen og pauseknappen blir igjen i generatoren. Bare indikatorfargen tas med i CSS. Teksten arver fargen fra siden din, så [sjekk kontrasten](/no/tools/color-contrast-checker/) mot den faktiske bakgrunnen.

## Hvor HTML og CSS skal plasseres

Lim CSS inn i stilarket og sett inn HTML der statusen skal vises. Animasjonen bruker nøkkelbilder i CSS. Den trenger verken et JavaScript-bibliotek eller en bildefil. Appen styrer når statusen vises, fjernes eller erstattes med et resultat.

Ringen roterer én gang per syklus. Prikkene og stolpene bruker tre elementer med forskjøvede forsinkelser. For å bruke ulike utforminger på samme side må hvert sett med klasser og nøkkelbilder få egne navn, og referansene oppdateres. Bruk [CSS-animasjonsgeneratoren](/no/tools/css-animation-generator/) for en tilpasset overgang mellom to tilstander.

## Gjør lastemeldingen nyttig uten bevegelse

Den genererte HTML-koden bruker `role="status"` for et live-område med meldinger som ikke avbryter skjermleseren og `aria-hidden="true"` for den dekorative formen. For pålitelige kunngjøringer bør du først plassere et tomt statusområde på siden og oppdatere innholdet når arbeidet starter. Unngå å gjenta meldingen i hver animasjonssyklus.

Animasjonen kjører bare når `prefers-reduced-motion: no-preference` samsvarer. Ved redusert bevegelse står formen stille og meldingen er synlig. Bruk en indikator når mengden gjenstående arbeid er ukjent. Hvis du kjenner fullført prosentandel, kan et `<progress>`-element med etikett gi mer nyttig informasjon.

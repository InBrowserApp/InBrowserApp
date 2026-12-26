## Lag et frostet glasspanel med CSS

Velg en lys eller mørk fargetone, og juster uskarphet og dekkevne over eksempelbildet eller et bilde fra enheten din. Prøv 16 px uskarphet og 60 % dekkevne for fargetonen på et kort over et detaljrikt bilde. Høyere dekkevne skjuler mer av bakgrunnen. Ved 100 % er panelet heldekkende, og endring av uskarpheten gir ingen synlig effekt.

Kopier CSS-koden til stilarket ditt og legg til `class="glass-panel"` på et kort eller en navigasjonslinje. Angi innvendig avstand og oppsett i dine egne stiler. Plasser et bilde eller en [CSS-fargeovergang](/no/tools/css-gradient-generator/) bak panelet. Forhåndsvisningsbildet blir i nettleseren og er ikke med i den kopierte CSS-koden.

## Hvorfor er teksten skarp mens bakgrunnen er uskarp?

Egenskapen `backdrop-filter` endrer pikslene bak panelet. En halvgjennomsiktig bakgrunn lar dem vises gjennom, mens panelets tekst og ikoner forblir skarpe. Hvis du setter `opacity` på hele elementet, blir også innholdet mer gjennomsiktig. Bruk [CSS-filtergeneratoren](/no/tools/css-filter-generator/) for å gjøre selve bildet uskarpt.

En ensfarget flate har ingen detaljer som kan gjøres uskarpe. Hvis effekten mangler, sjekk at panelet overlapper bakgrunnen, og at et overordnet element med egen dekkevne eller eget filter ikke begrenser bakgrunnsområdet. Uskarphet er en visuell effekt og skjuler ikke sensitivt innhold på en sikker måte.

## Kontroller reserveløsningen og tekstkontrasten

Regelen starter med en heldekkende bakgrunn. Nettlesere som støtter bakgrunnsfiltre, bruker glasseffekten med mindre en støttet innstilling for redusert gjennomsiktighet ber om et heldekkende panel. Slå på den heldekkende forhåndsvisningen for å sammenligne versjonene uten å endre koden.

Kontroller lesbarheten over de lyseste og mørkeste områdene, særlig hvis panelet beveger seg når du ruller. For vanlig tekst bør kontrastforholdet være minst 4,5 til 1. Ta en fargeprøve av den viste bakgrunnen bak teksten og sjekk den med [fargekontrastkontrollen](/no/tools/color-contrast-checker/).

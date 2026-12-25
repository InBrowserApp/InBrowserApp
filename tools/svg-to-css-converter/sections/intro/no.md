## Bruk en SVG som CSS-bakgrunn

Lim inn et `<svg>`-element, velg `background-image` og kopier deklarasjonen til en CSS-regel. Konvertereren legger til SVG-navnerommet hvis rotelementet mangler det. Forhåndsvisningen viser kildebildet før siden bruker størrelsesinnstillinger eller maskering.

Prøv eksempelikonet på en knapp. Sett `background-repeat: no-repeat;`, `background-position: center;` og `background-size: 24px 24px;` for å vise ett sentrert ikon. Behold SVG-ens `viewBox` slik at den skaleres som ønsket.

## Hvorfor inneholder data-URL-en %23?

En data-URL bygger bildet inn i stilarket. Delen etter `data:image/svg+xml,` er prosentkodet UTF-8. En bokstavelig `#` starter et URL-fragment, så en farge som `#2563eb` blir til `%232563eb`. Anførselstegn og linjeskift kodes også. Velg **Data-URL** når du bare trenger URL-en, uten CSS-egenskapen eller `url()` rundt den.

## Endre ikonfargen med en maske

En SVG som lastes som bakgrunn, er et separat bilde og arver ikke fargen på teksten rundt. For et ensfarget ikon kopierer du `mask-image` til et element med bredde og høyde. Legg til `background-color: currentColor;`, `mask-size: contain;` og `mask-repeat: no-repeat;`. De ugjennomsiktige områdene viser elementets farge, mens de gjennomsiktige skjuler den.

Små, selvstendige ikoner fungerer best. Eksterne skrifttyper og lenkede bilder er kanskje ikke tilgjengelige i bildemodus. Koding fjerner ikke skript og gjør det ikke trygt å sette inn SVG fra en ukjent kilde i HTML. Bruk [SVG-optimalisereren](/no/tools/svg-optimizer/) for å redusere kildestørrelsen eller [fil til data-URI-konvertereren](/no/tools/file-to-data-uri-converter/) for en Base64-fil-URL.

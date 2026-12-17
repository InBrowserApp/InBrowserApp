## Slik bytter du ut en farge i et bilde

Åpne et stillbilde i PNG-, JPEG- eller WebP-format. Velg en piksel i forhåndsvisningen for å hente den opprinnelige fargen, eller skriv inn en sekssifret heksadesimal fargekode. Velg en ny farge eller gjør alle pikslene som samsvarer, gjennomsiktige. Sammenlign resultatet med originalen før du laster ned PNG-filen. Bildet blir i nettleseren din.

Vil du gjøre en oransje logo blå, skriver du inn `#FF8800` som opprinnelig farge og `#2563EB` som ny farge. Når toleransen er null, endres bare piksler med nøyaktig samme RGB-verdier. Alle områder med denne fargen endres, selv om de ligger langt fra hverandre.

## Hvordan virker toleransen?

Øk toleransen gradvis hvis et JPEG-bilde har små nyanseforskjeller langs kantene. Med glidebryteren angir du maksimal avstand mellom farger i RGB-fargerommet som en prosentandel av avstanden mellom svart og hvitt. Ved 100 % omfattes alle synlige piksler. Siden alle pikslene som samsvarer, får samme nye farge, kan høy toleranse fjerne skygger og tekstur.

## Gjør en ensfarget bakgrunn gjennomsiktig

Hvis bakgrunnen er hvit, velger du hvitt og slår på «Gjør gjennomsiktig». Da forsvinner også hvite detaljer i motivet. For bilder med en sammensatt bakgrunn kan du prøve [Fjern bakgrunn fra bilde](/no/tools/image-background-remover/).

Rutemønsteret viser gjennomsiktige områder og blir ikke med i PNG-filen. Når du bytter farge, beholder hver piksel sin opprinnelige grad av gjennomsiktighet. Med «Gjør gjennomsiktig» blir alle piksler som samsvarer, helt gjennomsiktige. PNG-filen beholder bildets opprinnelige bredde og høyde i piksler og bruker 8 biter per kanal.

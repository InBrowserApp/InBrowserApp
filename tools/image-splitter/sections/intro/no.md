## Slik deler du opp et foto i separate bilder

Velg et stillbilde i PNG-, JPEG- eller WebP-format, dra det til siden eller lim inn et skjermbilde. Forhåndsvisningen oppdateres straks du endrer antall rader eller kolonner. Du kan velge opptil 10 rader og 10 kolonner.

- **Panorama eller bildekarusell.** Med én rad og tre kolonner blir et foto på 3 240 × 1 080 px til tre kvadrater med sider på 1 080 px.
- **Langt skjermbilde.** Velg én kolonne og to rader for å skille den øvre halvdelen fra den nedre.
- **Bilderutenett.** Velg tre rader og tre kolonner for å få ni bilder.

Velg en del for å se de nøyaktige målene i piksler og laste den ned som PNG. ZIP-filen inneholder alle delene, nummerert fra venstre mot høyre i hver rad med start øverst. Tallene og linjene vises bare i forhåndsvisningen.

## Hva skjer hvis bildemålene ikke går opp i rutenettet?

Bildet beholder den opprinnelige oppløsningen. Hvert snitt går mellom to piksler, så to deler ved siden av hverandre kan avvike med én piksel. Hvis du deler et bilde med en bredde på 1 000 px i tre kolonner, blir breddene 333, 334 og 333 px. Ingen piksler langs kantene går tapt eller blir med i flere deler.

Vil du ha helt like store deler, kan du bruke [bildebeskjæreren](/tools/image-cropper/) først. Velg en bredde som er delelig med antall kolonner og en høyde som er delelig med antall rader. Bruk [Pakk og del opp spriteark](/tools/sprite-sheet-tool/) for å hente ut spillgrafikk med mellomrom eller marger.

## Bildekvalitet og personvern

Bildet blir i nettleseren. PNG bevarer gjennomsiktigheten og gjør at bildet slipper en ny runde med JPEG-komprimering. Filene kan bli større enn den opprinnelige JPEG-filen. Bildet du velger, kan være på opptil 50 MiB og 40 megapiksler. Svært store deler kan overstige nettleserens grense for størrelsen på tegneflaten. Bruk [Sett sammen bilder](/tools/image-combiner/) for å lage ett bilde av flere separate bilder.

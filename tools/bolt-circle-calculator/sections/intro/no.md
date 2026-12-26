## Sett ut en boltsirkel

Boltsirkeldiameteren (PCD) er diameteren på sirkelen gjennom **sentrene** i hullene. Ytre diameter på en flens kan være mye større. Angi PCD og antall jevnt fordelte hull og sett sentrumskoordinatene slik at de stemmer med origo i tegningen.

Den første vinkelen måles fra positiv X-akse mot positiv Y-akse. Bruk 0° for hullet til høyre eller 90° for det øverste. Når nummereringsretningen endres, står det første hullet fast. Tabellen viser alltid vinkler mot klokken fra positiv X-akse.

## Finn PCD fra nabohull

Mål den rette avstanden mellom to nabosentre, ikke buen langs kanten. For like hull måler du mellom de to ytterkantene langs linjen gjennom sentrene og trekker fra én hulldiameter. Dette fungerer også med et oddetall hull.

For N hull er vinkelsteget 360° / N. Avstanden mellom nabosentrene er PCD × sin(180° / N). Del avstanden på samme sinus for å finne PCD. Seks hull med 50 mm mellom sentrene gir en PCD på 100 mm og et vinkelsteg på 60°.

## Kontroller koordinatene før bearbeiding

For vinkelen θ og radius R = PCD / 2 legger du R × cos(θ) til sentrum X og R × sin(θ) til sentrum Y. Når eksempelet over er sentrert i (0; 0), ligger de to første hullene ved 0° og 60° på (50; 0) og omtrent (25; 43,30127) mm.

Kopier tabellen eller lagre den som CSV. Med angitt hulldiameter inneholder DXF-filen bare hullsirklene i de valgte enhetene. Se gjennom filen i [DXF-viseren](../dxf-viewer/) og kontroller målestokk, kantavstander og klaringer mot tegningen. Kalkulatoren dimensjonerer ikke festemidler og kontrollerer ikke bæreevne. Bruk [sirkelkalkulatoren](../circle-calculator/) for omkrets og areal.

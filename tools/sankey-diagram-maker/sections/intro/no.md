## Hvordan lager jeg et Sankey-diagram fra et regneark?

Kopier tre kolonner uten overskriftsraden fra Excel eller Google Regneark og lim dem inn her. Sett kilden i første kolonne, målet i den andre og mengden i den tredje. Bruk samme enhet for alle strømmene, for eksempel kroner per måned eller kilowattimer per år.

Du kan også skrive `Lønn [3200] Budsjett` for å føre 3 200 fra «Lønn» til «Budsjett». Bruk nøyaktig samme navn for å knytte flere strømmer til én node. Det er forskjell på store og små bokstaver. Strømmer med samme kilde og mål legges sammen.

## Hva viser bredden på en strøm?

Jo bredere båndet er, desto større er mengden. I eksemplet gir «Lønn» og «Ekstrajobb» til sammen **4 000**. Det går 1 600 til «Bolig» og 800 til «Sparing». Båndet for «Bolig» er derfor dobbelt så bredt. De resterende 1 600 fordeles på «Livsopphold» og «Reiser».

Tabellen trekker det som går ut, fra det som kommer inn. En positiv differanse i en mellomnode betyr at noe av det som kommer inn, mangler et mål. Fjerner du raden for «Reiser», står det for eksempel igjen **500** i «Budsjett». Sjekk om det mangler en rad, eller legg til et mål for restbeløpet. Det er normalt at en kilde bare har utgående strømmer, og at et endepunkt bare har inngående strømmer.

## Hvorfor får jeg et varsel om en løkke?

Diagrammet følger strømmene fra venstre mot høyre. En strøm som går tilbake til en tidligere node, danner en løkke. Hvis samme konto vises på ulike tidspunkter, kan du gi hvert trinn et eget navn, for eksempel «Saldo januar» og «Saldo februar».

Kontroller mengdene før du eksporterer. Velg PNG til lysbilder eller SVG hvis du skal skrive ut diagrammet i flere størrelser i en rapport. Begge filene inneholder hele diagrammet uansett hvor mye du har zoomet inn i forhåndsvisningen.

## Åpne en HDF5-fil

Velg **Åpne HDF5-fil** eller slipp en `.h5`- eller `.hdf5`-fil i viseren. HDF5 lagrer vitenskapelige og tekniske data i et hierarki av grupper og datasett. Utvid en gruppe under **Filinnhold** for å finne datasettene, eller velg rotgruppen for å undersøke filens attributter.

## Les datasettattributter og arrayutsnitt

Velg et datasett for å se datatypen og formen. Under **Attributter** kan du undersøke metadata som enheter, etiketter og beskrivelser sammen med de lagrede verdiene. Fanen **Data** viser et lite område av arrayen. For arrayer med tre eller flere dimensjoner angir du en indeks for hver av de innledende aksene og bruker **Første rad** og **Første kolonne** til å velge et område i de to siste dimensjonene. Velg **Les utsnitt** for å oppdatere tabellen. Indekser starter på null.

## Bla gjennom filen lokalt

Viseren kjører i en nettleser-worker og leser de valgte delene av filen på enheten din. Den kan lese vanlige numeriske data, tekstdata og sammensatte data i HDF5, inkludert gzip-komprimerte datasett. Lenker til andre filer viser målene sine. For datasett som krever et ekstra filter eller data i en annen fil, kan bare metadata vises.

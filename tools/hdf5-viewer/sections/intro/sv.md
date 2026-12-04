## Öppna en HDF5-fil

Välj **Öppna HDF5-fil** eller släpp en `.h5`- eller `.hdf5`-fil i visaren. HDF5 lagrar vetenskapliga och tekniska data i en hierarki av grupper och dataset. Visa innehållet i en grupp under **Filinnehåll** för att hitta dess dataset, eller välj rotgruppen för att granska filens attribut.

## Läs datasetattribut och arrayutsnitt

Välj ett dataset för att se dess datatyp och form. Under **Attribut** kan du granska metadata som enheter, etiketter och beskrivningar tillsammans med de lagrade värdena. Fliken **Data** visar ett litet område av arrayen. För arrayer med tre eller fler dimensioner anger du ett index för varje inledande axel och använder **Första raden** och **Första kolumnen** för att välja ett område i de två sista dimensionerna. Välj **Läs utsnitt** för att uppdatera tabellen. Index börjar på noll.

## Bläddra lokalt i filen

Visaren körs i en webbläsarworker och läser de valda delarna av filen på din enhet. Den kan läsa vanliga numeriska data, textdata och sammansatta data i HDF5, inklusive gzip-komprimerade dataset. Länkar till andra filer visar sina mål. För dataset som kräver ett extra filter eller data i en annan fil kan enbart metadata visas.

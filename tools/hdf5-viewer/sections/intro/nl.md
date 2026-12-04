## Een HDF5-bestand openen

Kies **HDF5-bestand openen** of sleep een `.h5`- of `.hdf5`-bestand naar de viewer. HDF5 slaat wetenschappelijke en technische data op in een hiërarchie van groepen en datasets. Vouw onder **Bestandsinhoud** een groep uit om de datasets te vinden, of selecteer de hoofdgroep om de attributen van het bestand te bekijken.

## Datasetattributen en array-uitsneden lezen

Selecteer een dataset om het datatype en de vorm te zien. Onder **Attributen** vind je metadata zoals eenheden, labels en beschrijvingen naast de opgeslagen waarden. Het tabblad **Data** toont een klein bereik van de array. Voer bij arrays met drie of meer dimensies voor elke voorste as een index in en kies met **Eerste rij** en **Eerste kolom** een bereik in de laatste twee dimensies. Kies **Uitsnede lezen** om de tabel bij te werken. Indices beginnen bij nul.

## Je bestand lokaal doorzoeken

De viewer draait in een browser-worker en leest de geselecteerde delen van je bestand op je apparaat. Hij kan gangbare numerieke data, tekstdata en samengestelde data in HDF5 lezen, inclusief met gzip gecomprimeerde datasets. Links naar andere bestanden tonen hun doel. Bij datasets die een extra filter of data uit een ander bestand vereisen, worden mogelijk alleen metadata getoond.

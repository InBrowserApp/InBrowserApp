## Esportare in CSV una tabella degli attributi GeoJSON

Apri un file `.geojson` o `.json`, oppure incolla un oggetto GeoJSON Feature o FeatureCollection. Controlla l’anteprima della tabella e scarica un CSV in UTF-8 con una riga per elemento. Il convertitore usa le chiavi di `properties` come colonne. Per esportare la geometria o gli identificativi definiti a livello dell’elemento, aggiungi queste informazioni anche in `properties`.

## Conservare le colonne e i valori di tutti gli elementi

Il convertitore crea una colonna per ogni proprietà, anche se compare solo in alcuni elementi. I valori mancanti e i valori null diventano celle vuote. Gli array e gli oggetti vengono salvati come testo JSON in un’unica cella. Le stringhe con virgole, virgolette o interruzioni di riga vengono racchiuse tra virgolette per consentire l’apertura del CSV come tabella. Gli identificativi numerici più lunghi mantengono tutte le cifre nel CSV.

## Aprire il CSV in un foglio di calcolo o in un GIS

Usa il CSV in Excel, LibreOffice, QGIS o in uno script di elaborazione dei dati. In un foglio di calcolo, importa le colonne degli identificativi come testo per conservare tutte le cifre. L’anteprima mostra le prime righe per un controllo rapido. Il file viene generato nel browser e contiene tutte le righe.

Se il nome di una proprietà o un valore testuale assomiglia a una formula di un foglio di calcolo, nel CSV viene aggiunto un apostrofo all’inizio per impostazione predefinita. Deseleziona **Tratta le formule come testo** per esportare il testo originale.

## Come esportare le playlist di Spotify in CSV

Accedi a Spotify e apri le impostazioni sulla privacy dell’account. In **Scarica i tuoi dati** richiedi i **Dati dell’account**. Quando il download è pronto, apri qui lo ZIP. Se hai già estratto i file, seleziona insieme tutti quelli delle playlist dello stesso download, come `Playlist1.json` e `Playlist2.json`. Né l’URL di una playlist pubblica né un file della cronologia di ascolto contengono i dati necessari.

Scegli tutte le playlist o una sola e scarica il CSV. Il file riporta i metadati al momento dell’esportazione. Non contiene audio e non cambia nulla su Spotify. I file vengono elaborati nel browser. Controlla i nomi delle playlist e i titoli prima di condividere il foglio di calcolo.

## Come viene mantenuto l’ordine delle playlist

Ogni elemento occupa una riga, anche se si tratta di un brano ripetuto. Se un brano compare al primo e al quarto posto, il CSV conserva entrambe le posizioni. Per ripristinare l’ordine originale dopo aver ordinato il foglio, usa l’ordine numerico crescente prima per `playlist_number` e poi per `position`. Il numero della playlist distingue le liste con lo stesso nome all’interno di questa conversione.

Il file include titoli, artisti o nomi dei podcast, album, date di aggiunta e URI Spotify quando disponibili. Le esportazioni meno recenti e i brani locali possono avere meno dettagli. I campi senza dati restano vuoti. Un elemento non riconosciuto mantiene la posizione con il tipo `unknown`. Le playlist vuote non generano righe. Per vedere cosa hai ascoltato, [converti la cronologia di ascolto di Spotify in CSV](/it/tools/spotify-history-to-csv/).

## Aprire il file in Excel o Fogli Google

Se le colonne non si separano automaticamente, importa il file in UTF-8 con la virgola come delimitatore. Un apostrofo protegge il testo che potrebbe essere eseguito come formula. Per contare quante volte compare un brano nelle playlist, raggruppa le righe per `spotify_uri` ed escludi i valori vuoti. Usa il [convertitore da CSV a XLSX](/it/tools/csv-to-xlsx-converter/) per salvare una cartella di lavoro.

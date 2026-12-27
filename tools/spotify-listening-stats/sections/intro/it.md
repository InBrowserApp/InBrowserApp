## Come ottenere la cronologia di ascolto Spotify

Nel tuo account Spotify apri le impostazioni sulla privacy e richiedi il download dei dati. I dati dell’account includono la cronologia dello streaming recente. Scegli la cronologia dello streaming estesa per gli anni precedenti. Quando il download è pronto, apri qui lo ZIP oppure seleziona insieme i file JSON musicali. Tra i nomi tipici ci sono `StreamingHistory_music_0.json` e `Streaming_History_Audio_2023-2024_0.json`.

Usa una sola esportazione alla volta. Download con periodi sovrapposti possono contare due volte la stessa riproduzione. I file possono contenere indirizzi IP e informazioni sui dispositivi. Questo strumento li legge nel browser senza collegarsi al tuo account.

## Esplora gli ascolti anno per anno

Scegli un anno per vedere i totali mensili e fino a dieci artisti e dieci brani ordinati per tempo di ascolto. Seleziona tutti gli anni per confrontare i totali annuali. Copia un riepilogo del periodo selezionato per salvarlo fuori dal browser.

Il tempo proviene da `msPlayed` o `ms_played`. Ascoltare un brano per 90 secondi e poi per 30 equivale a due riproduzioni e due minuti. I brani sono raggruppati per artista e titolo, quindi le registrazioni con gli stessi crediti e titoli condividono una voce.

## Perché i totali possono differire da Spotify Wrapped

Conta ogni riproduzione con durata positiva, anche un brano saltato dopo pochi secondi. L’intera durata è assegnata al mese in cui la riproduzione è terminata in UTC. Un brano che termina poco dopo la mezzanotte del 1º gennaio UTC conta per il nuovo anno. Wrapped può usare un periodo e regole di conteggio diversi.

Il rapporto esclude episodi di podcast, audiolibri e record privi di data valida, durata positiva, artista o titolo. Per un foglio di calcolo riga per riga, apri un file di cronologia nel [convertitore da JSON a CSV](../json-to-csv-converter/). Per esaminare una playlist salvata, usa il [convertitore da M3U a CSV](../m3u-to-csv-converter/).

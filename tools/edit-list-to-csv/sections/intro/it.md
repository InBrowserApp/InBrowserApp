## Preparare un elenco di clip per la postproduzione

Scegli un’EDL CMX 3600 o un file FCPXML di Final Cut Pro. Per un’EDL, seleziona la frequenza dei fotogrammi del progetto da cui è stata esportata. Controlla l’anteprima e le eventuali voci omesse, quindi seleziona **Scarica CSV** per condividere l’elenco con chi si occupa di correzione colore, audio o produzione. Il file viene elaborato nel browser.

## Leggere i punti di attacco e stacco

I punti di attacco e stacco nella sorgente indicano quale parte del materiale viene usata. Quelli nella timeline indicano dove compare nel montaggio. Il punto di stacco è subito dopo l’ultimo fotogramma. La durata si misura nella timeline. Il CSV conserva i timecode e i nomi dei rulli dell’EDL. Per FCPXML, mostra i timecode a livello di fotogramma quando il tempo coincide con il limite di un fotogramma alla frequenza dichiarata e conserva i tempi esatti in secondi in colonne separate.

## Quali elementi di montaggio sono inclusi?

Le righe degli eventi CMX 3600 conservano i codici di montaggio. Sono supportati i progetti di Final Cut Pro con clip che fanno direttamente riferimento a file multimediali, incluse le clip connesse a clip supportate o a spazi vuoti. Le clip composte, multicam, sincronizzate o con velocità modificata compaiono tra le voci omesse quando lo strumento non riesce a determinarne i file multimediali o i tempi. Se hai un pacchetto FCPXML, apri il file XML al suo interno. Usa l’elenco delle clip insieme al progetto originale per controllare la consegna.

[Guida Adobe all’esportazione in EDL](https://helpx.adobe.com/uk/premiere/desktop/render-and-export/export-files/export-a-project-as-an-edl-file.html) · [Riferimento Apple sugli attributi temporali di FCPXML](https://developer.apple.com/documentation/professional-video-applications/timing-attributes)

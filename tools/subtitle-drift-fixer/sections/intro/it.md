## Come correggere i sottotitoli che perdono la sincronizzazione

1. Scegli un file SRT o WebVTT autonomo. Lo strumento compila due tempi attuali dei sottotitoli ricavati dall’inizio e dalla fine del file. Puoi modificarli per usare due battute che riconosci.
2. Per ciascun punto di sincronizzazione, trova la stessa battuta nel video e indica quando deve iniziare in **Tempo corretto nel video**. Scegli due momenti distanti nella stessa versione del video.
3. Confronta i tempi nell’anteprima e scarica il file dei sottotitoli corretti nel formato originale. Il file rimane sul tuo dispositivo.

## Esempio di correzione di uno sfasamento progressivo

Supponi che il sottotitolo a 00:00:10.000 debba apparire a 00:00:11.000 nel video e che quello a 00:01:50.000 debba apparire a 00:01:53.000. Inserisci queste due coppie. Un sottotitolo a 00:01:00.000 passerà a 00:01:02.000. La stessa regola si applica ai tempi di inizio e di fine. Se tutte le battute hanno lo stesso sfasamento, usa la stessa differenza nei due punti di sincronizzazione.

## Che cosa conserva il file corretto

Il file di output mantiene il testo originale. In WebVTT restano le impostazioni dei segmenti, gli stili e le regioni. Le indicazioni temporali all’interno del testo si spostano insieme al segmento corrispondente. Le parti che cadrebbero prima di 00:00 vengono tagliate. Due punti di sincronizzazione correggono uno sfasamento che varia in modo regolare nella stessa versione del video. Per aprire prima i sottotitoli in un altro formato o con un’altra codifica, usa **Convertitore di sottotitoli**. Lo strumento legge file UTF-8 e file UTF-16 con indicatore dell’ordine dei byte (BOM) e scrive in UTF-8.

## Come accelerare o rallentare una GIF

Apri una GIF animata o prova la palla che rimbalza. Scegli una velocità o sposta il cursore. Seleziona **Riproduci** per vedere il risultato. Cambiare velocità ferma l’anteprima così puoi ripartire dal primo fotogramma. A 1× puoi controllare l’originale. Scarica la nuova GIF quando il ritmo ti soddisfa.

Usa 0,5× per lasciare più tempo a leggere una registrazione dello schermo. Un’animazione di tre secondi durerà circa sei secondi. A 2× durerà circa 1,5 secondi. I tempi mostrati coprono un solo ciclo, indipendentemente dal numero di ripetizioni della GIF.

## Perché la durata può differire da quella prevista?

La GIF memorizza i ritardi in intervalli di 10 ms. Lo strumento divide il ritardo di ogni fotogramma per la velocità, applica i limiti e arrotonda il totale progressivo ai 10 ms più vicini. Così distribuisce gli arrotondamenti tra i fotogrammi. A 2×, due fotogrammi consecutivi iniziali di 50 ms diventano 30 ms e 20 ms, mantenendo il totale di 50 ms.

Molti browser riproducono per circa 100 ms i fotogrammi senza ritardo o con ritardo inferiore a 20 ms. Lo strumento usa questa stima per tali fotogrammi. I ritardi regolati restano tra 20 ms e 655,35 secondi. Una GIF già a 20 ms per fotogramma non può essere accelerata qui. La riproduzione effettiva può variare a seconda del visualizzatore.

## Cosa rimane nel file?

Lo strumento cambia i tempi senza ricodificare le immagini. Ordine dei fotogrammi, dimensioni, colori, trasparenza, impostazioni di ripetizione e metadati incorporati restano intatti. La dimensione del file di solito cambia poco. Per ridurla, usa il [compressore GIF](/it/tools/gif-compressor/) o [ridimensiona la GIF](/it/tools/gif-resizer/).

L’elaborazione avviene in questo browser. Scegli una GIF animata fino a 25 MB e 500 fotogrammi. Ogni lato può arrivare a 4096 pixel. Larghezza per altezza per numero di fotogrammi non deve superare 100 milioni di pixel.

## Come trasformare un audio in un’immagine della forma d’onda

Scegli una registrazione o prova il suono di esempio. Lo stile **Continuo** mostra il profilo in dettaglio, mentre **Barre** rende il grafico più leggibile in piccolo. Imposta le dimensioni e il colore dell’onda. Lascia lo sfondo trasparente per sovrapporre l’onda a una foto oppure disattiva la trasparenza e scegli un colore di sfondo.

Ad esempio, registra un breve messaggio di auguri con il [registratore audio](/tools/audio-recorder/). Usa lo [strumento per tagliare l’audio](/tools/audio-trimmer-merger/) per eliminare le pause lunghe all’inizio e alla fine, così il messaggio occupa tutta la larghezza dell’immagine. Esporta un PNG panoramico per una diapositiva o un SVG scalabile per stampare un biglietto.

## Cosa rappresenta la forma d’onda?

Il tempo scorre da sinistra a destra. Per ogni intervallo si prende il valore assoluto più alto tra i campioni dei canali disponibili. Il picco più alto determina la scala dell’intera immagine. L’onda è speculare rispetto alla linea centrale, quindi le due metà mostrano gli stessi picchi. Una registrazione a basso volume può raggiungere la stessa altezza di una ad alto volume.

Le tre note di esempio producono tre gruppi di picchi che si attenuano gradualmente. Anche un breve clic può generare un picco alto. Per vedere le frequenze presenti usa lo [spettrogramma audio](/tools/audio-spectrogram/).

## PNG o SVG?

Il PNG ha dimensioni fisse in pixel ed è compatibile con la maggior parte degli editor. L’SVG rimane nitido anche se ingrandito. La scacchiera indica la trasparenza solo nell’anteprima. Nessuno dei due file contiene audio riproducibile.

L’elaborazione avviene nel browser. Usa un file mono o stereo di massimo 5 minuti e 64 MiB. I formati supportati dipendono dal browser. Se la registrazione non si apre, prova a convertirla in WAV con il [convertitore audio](/tools/audio-converter/).

## Come sostituire un colore in un’immagine

Apri un’immagine statica in formato PNG, JPEG o WebP. Seleziona un pixel nell’anteprima per prelevare il colore originale oppure inserisci un codice esadecimale a sei cifre. Scegli un nuovo colore o rendi trasparenti i pixel corrispondenti. Confronta il risultato con l’originale prima di scaricare il PNG. L’immagine rimane nel browser.

Per esempio, per cambiare un logo da arancione a blu, inserisci `#FF8800` come colore originale e `#2563EB` come nuovo colore. Con la tolleranza a zero cambiano solo i pixel con valori RGB identici a quelli scelti. La modifica interessa tutte le aree di quel colore, anche se sono distanti fra loro.

## Come funziona la tolleranza?

Se lungo i bordi di un’immagine JPEG compaiono tonalità leggermente diverse, aumenta la tolleranza poco alla volta. Il cursore imposta la distanza massima tra i colori nello spazio RGB come percentuale della distanza tra il nero e il bianco. Al 100% vengono selezionati tutti i pixel visibili. Ogni pixel selezionato assume lo stesso colore, quindi una tolleranza elevata può eliminare sfumature e dettagli della superficie.

## Come rendere trasparente una tinta unita

Per eliminare uno sfondo bianco, seleziona il bianco e attiva la trasparenza. Scompariranno anche i dettagli bianchi del soggetto. Se la foto ha uno sfondo complesso, prova lo [strumento per rimuovere lo sfondo](/it/tools/image-background-remover/).

La scacchiera indica la trasparenza e non compare nel PNG. Quando sostituisci un colore con un altro, ogni pixel mantiene la sua opacità originale. Quando attivi la trasparenza, i pixel corrispondenti diventano completamente trasparenti. Il PNG mantiene le dimensioni originali in pixel e usa 8 bit per canale.

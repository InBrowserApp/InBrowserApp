## Come aggiungere un’ombra al testo

Scegli un’ombra morbida, un bagliore o un effetto sovrapposto. Inserisci un titolo e imposta i colori del testo e dello sfondo in base alla pagina. L’anteprima usa questi colori, ma **Copia CSS** copia solo la dichiarazione `text-shadow`. Incollala nella regola CSS del titolo.

Per esempio, `text-shadow: 0 3px 6px rgb(0 0 0 / 30%);` posiziona un’ombra nera 3 pixel sotto le lettere, con un raggio di sfocatura di 6 pixel e un’opacità del 30%. Il primo spostamento muove l’ombra a destra e il secondo verso il basso. I valori negativi la spostano a sinistra o verso l’alto. Un raggio di sfocatura pari a zero crea un bordo netto.

## Sovrapporre ombre per un bagliore o un bordo pieno

Aggiungi fino a quattro livelli e selezionane uno da modificare. La prima ombra nell’elenco separato da virgole appare davanti alle altre, dietro il testo. Porta avanti un livello per avvicinarlo alle lettere nell’ordine di disegno.

Per un bagliore, imposta entrambi gli spostamenti a zero e combina un’ombra stretta e luminosa con una più ampia e morbida. Per un effetto sovrapposto, usa una sfocatura pari a zero e aumenta entrambi gli spostamenti a ogni livello successivo. Controlla che le lettere siano leggibili alla dimensione prevista.

## Ombra del testo o del riquadro?

La proprietà `text-shadow` segue le lettere e non offre un raggio di espansione né un’opzione per l’ombra interna. Per ombreggiare il pannello rettangolare dietro il testo, usa il [Generatore di ombre CSS per riquadri](/it/tools/css-box-shadow-generator/).

## Arrotonda gli angoli di una scheda o di un pulsante

Inizia con un valore predefinito, poi sposta un cursore oppure selezionalo e usa le frecce. Scollega gli angoli per modificarli singolarmente. L’anteprima usa lo stesso valore `border-radius` che copi. Incolla la dichiarazione in una regola CSS dell’elemento. Un bordo visibile è facoltativo.

Usa `24px` per un raggio fisso. Per un pulsante a pillola, usa un raggio in pixel pari almeno a metà della sua altezza. Se il pulsante è più largo che alto, il browser riduce i raggi troppo grandi fino a formare semicerchi alle estremità. Invece, `50%` crea un’ellisse su un rettangolo e un cerchio su un quadrato.

## Come leggere la sintassi abbreviata di border-radius

I quattro valori procedono in senso orario dall’angolo in alto a sinistra, indipendentemente dalla direzione del testo. Il generatore abbrevia i valori ripetuti quando possibile.

- `border-radius: 24px;` arrotonda tutti e quattro gli angoli allo stesso modo.
- `border-radius: 40px 0;` arrotonda gli angoli in alto a sinistra e in basso a destra e lascia gli altri due squadrati.
- `border-radius: 8px 16px 24px;` usa 16 pixel sia per l’angolo in alto a destra sia per quello in basso a sinistra.

## Quando usare una barra

Separa i raggi orizzontali e verticali per disegnare angoli ellittici. In `border-radius: 30% / 15%;` ogni curva copre il 30% della larghezza del riquadro e il 15% della sua altezza. Ogni lato della barra segue lo stesso ordine degli angoli. Cambiare unità mantiene i numeri ma ne cambia il significato.

Se due curve si sovrappongono lungo un bordo, il browser riduce tutti i raggi dello stesso fattore. Controlla la forma alle dimensioni reali dell’elemento, soprattutto con le percentuali. Per stilizzare la stessa scheda, prova il [generatore di ombre CSS](/it/tools/css-box-shadow-generator/) o il [generatore di sfumature CSS](/it/tools/css-gradient-generator/).

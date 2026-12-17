## Crea un pulsante per la tua pagina

Scegli uno stile iniziale, poi modifica il testo e i colori del pulsante. Il selettore di colore e i campi esadecimali a sei cifre controllano gli stessi colori. Regola la spaziatura interna per aggiungere spazio all’interno del bordo. Ad esempio, 12 px di spaziatura verticale e 24 px di spaziatura orizzontale danno al testo il doppio dello spazio ai lati rispetto a sopra e sotto.

Sposta il puntatore sull’anteprima oppure passa allo stato al passaggio del mouse su uno schermo tattile. Premi Tab per dare il focus al pulsante e vedere l’indicatore di focus. L’anteprima non ha alcuna azione associata.

## Controlla entrambi i colori di sfondo

I due rapporti confrontano il testo con gli sfondi predefinito e al passaggio del mouse. Ogni risultato usa la soglia WCAG AA per il testo normale, almeno 4,5 a 1, anche se aumenti la dimensione del carattere. Il bianco su #2563eb è conforme, ma il bianco su #93c5fd non lo è.

Questi controlli riguardano solo l’etichetta. Controlla anche il bordo del pulsante e l’indicatore di focus rispetto allo sfondo della tua pagina. Usa il [verificatore del contrasto dei colori](/it/tools/color-contrast-checker/) per confrontare altre coppie di colori.

## Usa HTML e CSS

Incolla l’HTML nel punto desiderato e aggiungi il CSS al foglio di stile. Mantieni lo stesso nome di classe in entrambi. Il pulsante eredita la famiglia di caratteri della pagina, quindi le interruzioni di riga possono cambiare.

L’HTML usa `type="button"` per evitare l’invio di un modulo. Collegalo alla tua azione oppure usa `type="submit"` per inviare un modulo. Per la navigazione, usa un link con un `href` e la stessa classe. Mantieni la regola `:focus-visible` affinché chi usa la tastiera possa vedere dove si trova.

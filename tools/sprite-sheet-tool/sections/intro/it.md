## Impacchetta sprite PNG in un atlante di texture

Apri **Impacchetta sprite** e aggiungi singole immagini PNG statiche. Gli sprite possono avere dimensioni diverse. Lo strumento li dispone vicini alle dimensioni originali in pixel, mantenendone trasparenza e orientamento. Imposta **Spazio tra gli sprite (px)** per lasciare spazio tra gli sprite adiacenti, poi controlla l’anteprima e le dimensioni dell’atlante.

## Dividi uno sprite sheet per griglia o coordinate

Apri **Dividi sprite sheet** e scegli un atlante PNG. Per celle della stessa dimensione, usa **Griglia** e indica il numero di righe e colonne. Tieni conto dello spazio tra le celle e del margine esterno già presenti nell’immagine. Prima di salvare, controlla i contorni dei riquadri. Se gli sprite sono disposti in modo irregolare, passa a **JSON dell’atlante** e aggiungi le coordinate corrispondenti, ad esempio con un file generato da questo strumento. Il formato JSON Hash supportato descrive sprite senza rotazione né ritaglio.

## Salva l’atlante o i PNG estratti

Usa **Scarica atlante in ZIP** per ottenere l’atlante PNG e il relativo JSON insieme. Il JSON indica coordinate e dimensioni in pixel, così un motore di gioco compatibile può individuare ogni sprite per nome. **Scarica sprite in ZIP** salva un PNG per riquadro, con nomi ricavati dal JSON o dall’ordine di lettura della griglia. Gli sprite sheet statici vengono elaborati in locale nel browser.

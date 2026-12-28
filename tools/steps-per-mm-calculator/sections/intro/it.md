## Quanti impulsi di passo spostano un asse di 1 mm?

Usa il numero di passi interi del motore, l’impostazione dei micropassi del driver e la distanza percorsa dal carrello per giro del motore. Dividi gli impulsi per giro per tale distanza per ottenere i **passi per millimetro**.

Un motore da 1,8° compie `360 / 1.8 = 200` passi interi per giro. Con micropassi di 1/16 di passo il controllore invia `200 × 16 = 3200` impulsi per giro. Usa la suddivisione configurata per l’ingresso passi del driver. L’interpolazione interna a una risoluzione superiore non cambia questo numero.

## Cinghie dentate e viti di avanzamento

Per un asse a cinghia, moltiplica la distanza tra i denti per il numero di denti della **puleggia motrice**. Con passo di 2 mm e 20 denti, un giro sposta la cinghia di 40 mm. L’impostazione è `3200 / 40 = 80` passi/mm. Un impulso rappresenta una corsa nominale di 0,0125 mm, ovvero 12,5 µm.

Per un asse a vite, inserisci direttamente l’**avanzamento** se la specifica indica la corsa per giro. Altrimenti moltiplica il passo della filettatura per il numero di principi. Il passo è la distanza assiale tra filetti adiacenti. Conta i principi indipendenti all’estremità della vite. Un passo di 2 mm con quattro principi dà `2 × 4 = 8 mm` per giro e `3200 / 8 = 400` passi/mm. Usare 2 mm come avanzamento darebbe un’impostazione quattro volte troppo alta.

## Quale valore va nel controllore?

Marlin e GRBL usano i passi per millimetro per gli assi lineari. Klipper usa `rotation_distance` in millimetri e configura separatamente i passi del motore e i micropassi. Negli esempi precedenti la distanza è 40 per la cinghia e 8 per la vite. Cambiare i micropassi modifica il numero di impulsi, ma non la corsa meccanica per giro.

I calcoli presumono una puleggia o vite accoppiata direttamente e una corsa uguale del carrello e della cinghia o chiocciola. Riduttori e sistemi con pulegge mobili richiedono i rapporti di trasmissione effettivi. Gioco, flessione e carico del motore possono limitare la precisione di posizionamento. Verifica il montaggio con un movimento breve e lento dove l’asse abbia spazio. Per l’avanzamento misurato del filamento usa il [calcolatore di calibrazione dell’estrusore](/it/tools/extruder-calibration-calculator/).

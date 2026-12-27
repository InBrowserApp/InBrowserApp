## Come misurare l’avanzamento del filamento

Dopo aver cambiato ingranaggio di trascinamento o estrusore, verifica quanto filamento viene tirato quando richiedi una lunghezza nota. Leggi gli E-step per mm attuali in Marlin o `rotation_distance` nella configurazione estrusore di Klipper. Mantieni invariati rapporto degli ingranaggi e micropassi durante il test.

Segui la procedura della stampante per avanzare lentamente il filamento. Segnalo abbastanza lontano dall’ingresso dell’estrusore perché resti visibile. Misura dall’ingresso al segno prima e dopo l’avanzamento. Se conosci già il movimento, seleziona la lunghezza effettiva. Misura il filamento in ingresso e non quello che esce dall’ugello.

Per esempio richiedi 100 mm. Se il segno passa da 120 mm a 24 mm, l’avanzamento effettivo è `120 − 24 = 96 mm`. Mancano 4 mm, cioè il 4% della richiesta.

## Perché Marlin e Klipper correggono in senso opposto

- **Marlin** memorizza i passi necessari per millimetro. Moltiplica il valore attuale per l’avanzamento richiesto diviso quello effettivo. Nell’esempio `93 × 100 / 96 = 96.875` passi per mm.
- **Klipper** usa il movimento per rotazione. Moltiplica il valore attuale per l’avanzamento effettivo diviso quello richiesto. Qui `22.68 × 96 / 100 = 21.7728`. Arrotondato a tre decimali, il nuovo valore è `21.773`.

Il calcolatore copia solo il numero con punto decimale e non si collega mai alla stampante. Segui la documentazione del firmware per applicare l’impostazione e ripetere il test. Consulta la [guida Klipper alla distanza di rotazione](https://www.klipper3d.org/Rotation_Distance.html).

## Quando ripetere la misura

Se le letture variano, controlla slittamento degli ingranaggi, resistenza della bobina o ostruzioni parziali prima di regolare la calibrazione. Un avanzamento costante può comunque produrre stampe scadenti se il moltiplicatore di flusso dello slicer è errato o l’hotend non fonde il filamento abbastanza rapidamente. Controlla separatamente il [flusso volumetrico](/it/tools/3d-printing-flow-rate-calculator/). Per la prossima stampa [stima il filamento rimasto](/it/tools/remaining-filament-calculator/).

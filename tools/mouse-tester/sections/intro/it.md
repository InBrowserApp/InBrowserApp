## Come testare i pulsanti del mouse e il doppio clic

Sposta il puntatore nell'area di test. Premi e rilascia i pulsanti sinistro, destro e centrale, poi prova i pulsanti laterali Indietro e Avanti se il mouse ne è dotato. Ogni pulsante si illumina mentre è tenuto premuto e registra una pressione quando viene premuto. Fai doppio clic con il pulsante principale per verificare se il browser riconosce le due pressioni come un doppio clic.

## Come testare la rotellina di scorrimento

Scorri verso l'alto e verso il basso nell'area di test. Usa una rotellina inclinabile o un gesto con due dita sul trackpad per testare lo scorrimento orizzontale. L'ultimo scorrimento mostra entrambi gli assi e l'unità indicata dal browser. A seconda del dispositivo e delle impostazioni, l'unità può essere pixel, righe o pagine.

## Come controllare il trascinamento e il movimento del puntatore

Muovi il puntatore in cerchio o traccia una linea lentamente per esaminarne la traccia recente. Tieni premuto un pulsante del mouse, muovilo e rilascialo per testare il trascinamento. La distanza indica, in pixel CSS, quanto si è spostato il puntatore dal punto iniziale durante il trascinamento. Usa **Reimposta** per cancellare la traccia e i contatori e iniziare un nuovo confronto.

## Stimare la frequenza di polling del mouse

Seleziona **Misura la frequenza** e muovi il mouse senza fermarti nell’area di test per circa tre secondi. Il risultato indica la frequenza osservata in hertz (Hz), ovvero il numero di aggiornamenti al secondo. Le pause prolungate tra i movimenti sono escluse. **Reimposta** cancella la frequenza e le altre misurazioni.

Il test usa gli aggiornamenti grezzi del puntatore, quando disponibili. Altrimenti usa gli eventi di movimento del puntatore. Quando il browser fornisce i singoli campioni di un evento aggregato, il test li conta separatamente. La misurazione riflette gli aggiornamenti che raggiungono questa pagina. Il raggruppamento degli eventi nel browser, la pianificazione delle attività del sistema operativo e la frequenza di aggiornamento dello schermo possono influenzare il risultato.

## Perché un pulsante non viene rilevato?

Il software del mouse, le impostazioni di accessibilità, il sistema operativo o il browser possono riassegnare o riservare alcuni pulsanti. Il doppio clic dipende dall'intervallo tra i clic impostato nel sistema. Il test riflette gli eventi che raggiungono questa pagina: se un comando si comporta in modo inatteso, confronta i risultati anche con un altro mouse o browser. Puoi controllare altri dispositivi di input con il [Test della tastiera](../keyboard-tester/) e il [Test del controller](../gamepad-tester/).

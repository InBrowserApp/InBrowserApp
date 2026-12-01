## Come visualizzare una patch Git

Incolla l’output di `git diff --no-color` o `git show --format=`, oppure seleziona **Apri file** per leggere un file locale `.patch` o `.diff`. Seleziona **Visualizza patch**, poi scegli un file per vedere le modifiche. Con **Usa esempio** puoi vedere una patch con modifiche al testo e modifiche al file che non riguardano il testo. Il visualizzatore legge la patch nel browser.

## Leggi un diff unificato

Un diff unificato raggruppa le modifiche vicine in blocchi. Un’intestazione come `@@ -4,3 +4,4 @@` indica la riga iniziale e il numero di righe prima e dopo la modifica. Le righe che iniziano con `-` sono state rimosse e quelle che iniziano con `+` sono state aggiunte. Uno spazio iniziale indica una riga di contesto presente in entrambe le versioni. Le colonne Prima e Dopo indicano la posizione di ogni riga nelle due versioni. L’avviso di fine riga mancante si riferisce alla riga subito sopra.

## Riconosci file rinominati, permessi e modifiche binarie

Una patch Git può registrare una rinomina, una copia o un cambio di modalità senza modificare alcuna riga di testo. Ad esempio, passare dalla modalità `100644` a `100755` rende eseguibile un file normale. Il visualizzatore segnala le modifiche binarie, così puoi individuarle nell’elenco dei file. Legge anche gli allegati di testo standard prodotti da `git format-patch`.

## Visualizza le modifiche in un commit di merge

I diff combinati di un merge mostrano più colonne con i numeri di riga delle versioni precedenti nello stesso blocco. Per vedere una patch unificata separata per ciascun commit genitore, esegui `git show -m --format= HEAD` sul commit di merge corrente. Il visualizzatore mostra le modifiche contenute nella patch. Per confrontare due versioni complete di un testo, usa lo strumento Confronto testi del sito. [Formato delle patch Git](https://git-scm.com/docs/diff-generate-patch.html)

## Apri e ripercorri una partita di Go da un file SGF

Apri un file `.sgf` oppure incolla una partita di Go e seleziona **Carica SGF**. Usa i pulsanti di navigazione per ripercorrere la partita. Se da una posizione partono più continuazioni, seleziona la variante che vuoi seguire. L’editor conserva le pietre inserite per impostare le posizioni, le pietre di handicap, i passi e i commenti presenti nel file.

## Registra mosse, varianti e commenti

Scegli un goban da 9×9, 13×13 o 19×19 per una nuova partita. Seleziona un’intersezione per posare una pietra del colore di turno o scegli **Passa** per cedere il turno. Puoi tornare a una posizione precedente e giocare una mossa diversa per creare una variante. Usa **Commento sulla posizione** per spiegare una mossa o aggiungere un appunto per una lezione. Seleziona **Scarica SGF** per salvare l’intero albero delle varianti oppure copia il testo SGF in un visualizzatore di partite di Go o in uno strumento di analisi.

## Che cos’è lo Smart Game Format?

L’SGF è un formato di testo per registrare partite di giochi da tavolo. Una partita di Go raccoglie in un albero le mosse, le posizioni impostate, i commenti e le varianti. In questo esempio su un goban da 9×9, il Nero gioca al centro e il Bianco ha due continuazioni possibili.

```text
(;FF[4]GM[1]CA[UTF-8]SZ[9];B[ee](;W[ge])(;W[eg]))
```

L’editor elabora i file nel tuo browser. Supporta una partita di Go alla volta su un goban quadrato fino a 25×25.

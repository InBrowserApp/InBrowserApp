## Oscurare colonne in un file CSV

Apri un file UTF-8 o incolla celle da un foglio di calcolo. La prima riga deve contenere nomi di colonna univoci. Controlla che il separatore produca le colonne previste prima di scegliere cosa nascondere. L’elaborazione resta in questa scheda del browser.

- **Mantieni** conserva la colonna e i suoi valori.
- **Rimuovi** elimina l’intera colonna, inclusa l’intestazione.
- **Maschera** sostituisce ogni valore non vuoto con `***`. I campi vuoti restano vuoti.
- **Sostituisci con ID** assegna un ID sequenziale a ogni valore distinto non vuoto nella sua colonna. La corrispondenza è esatta e considera maiuscole e spazi.

## Condividere un campione senza nomi dei clienti

Supponiamo che la prima colonna contenga `Mina`, `Leo` e `Mina` per tre ordini. Sostituisci la colonna con ID per ottenere `ID-1-1`, `ID-1-2` e `ID-1-1`. Rimuovi la colonna email e mantieni i numeri degli ordini. Chi riceve la tabella può raggruppare il primo e il terzo ordine senza vedere il nome del cliente.

Gli ID sono assegnati separatamente per ogni colonna nell’ordine di prima comparsa. Possono cambiare se riordini le righe. Non usarli per collegare clienti tra esportazioni diverse.

## Controllare il risultato prima di condividerlo

Sostituire gli identificatori è una pseudonimizzazione. Date o luoghi insoliti, testo libero o schemi ripetuti possono ancora rivelare identità. Questo strumento non rileva automaticamente i dati personali. Controlla le intestazioni, tutte le colonne conservate e l’intero file esportato. Usa lo [strumento per oscurare il testo](../text-redactor/) per frasi sensibili nelle note.

Copia il risultato come testo separato da tabulazioni per un foglio di calcolo oppure scarica un file CSV UTF-8. Alle possibili formule viene anteposto un apostrofo durante l’esportazione. Le righe sorgente completamente vuote vengono ignorate. Per correggere singole celle usa l’[editor CSV](../csv-editor/).

## Verificare cosa è cambiato nella sitemap

Confronta le sitemap XML prima e dopo un rifacimento del sito, una migrazione del CMS o una modifica al generatore di sitemap. Individua i nuovi URL, le pagine non più elencate e gli indirizzi che compaiono più volte in uno dei file. Il confronto avviene nel browser a partire dai file o dall’XML che fornisci.

## Confrontare i file prima e dopo la modifica

In **Prima**, incolla l’XML originale o seleziona **Apri file XML**. Aggiungi la versione più recente in **Dopo**, quindi seleziona **Confronta le sitemap**. Usa **Carica esempio** per vedere un confronto in cui è stata aggiunta una categoria, è stata rimossa una vecchia pagina e un URL è presente due volte.

Per i siti di grandi dimensioni, confronta due indici di sitemap per vedere come cambia l’elenco degli URL delle sitemap secondarie. Per verificare le singole pagine, apri la sitemap secondaria corrispondente in ciascuna versione e confronta quei due file.

## Interpretare le differenze tra URL

**Aggiunti** e **Rimossi** mostrano gli URL presenti in una sola versione. **In entrambe** elenca quelli presenti in tutte e due. **Duplicati** indica quante volte compare un URL in ciascun file. Un URL può quindi apparire sia tra i duplicati sia in un altro gruppo. Filtra per una parte dell’URL e usa **Copia URL** per inserire l’elenco filtrato in un foglio di calcolo o in una lista di controllo per la migrazione.

Il confronto legge i valori di `<loc>` e confronta il testo completo dopo aver rimosso gli spazi bianchi all’inizio e alla fine. Un host diverso o una modifica alla stringa di query o alla barra finale danno luogo a un URL diverso. Le modifiche a `lastmod` o ad altri campi lasciano invariati i gruppi di URL. Se manca un URL nella nuova sitemap, verifica se l’omissione è voluta e controlla separatamente la pagina pubblicata.

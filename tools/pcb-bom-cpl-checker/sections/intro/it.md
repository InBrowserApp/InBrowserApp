## Controlla i file di assemblaggio del PCB prima dell’ordine

Apri la distinta base del PCB (BOM) e il relativo elenco di posizionamento dei componenti (CPL), detto anche file pick-and-place o dei centroidi. Lo strumento confronta i riferimenti dei componenti, come `R1`, `C12` e `U3`. Mostra i riferimenti presenti in un solo file, segnala i duplicati e controlla che le righe di posizionamento contengano coordinate X e Y numeriche.

Usa file esportati dalla stessa revisione della scheda e per lo stesso insieme di componenti da montare. Il browser legge i file in locale.

## Interpreta il confronto

- **Assente nella CPL** indica un componente nella distinta base senza una riga di posizionamento corrispondente. Controlla se l’impronta è stata esclusa dall’esportazione delle posizioni o se il riferimento è cambiato.
- **Assente nella BOM** indica un posizionamento senza la voce corrispondente nella distinta base. Controlla che i due file provengano dalla stessa revisione di progetto e dalla stessa variante di assemblaggio.
- **Riferimento duplicato** indica un riferimento ripetuto nello stesso file. Usa i numeri di riga per trovare la voce ripetuta, anche quando il duplicato è nella stessa riga raggruppata della BOM.
- **X/Y mancanti o non valide** indica che una coordinata della riga di posizionamento è vuota o illeggibile. Le coordinate zero e negative sono valide se fanno riferimento all’origine di posizionamento della scheda.

Un punto di test, un riferimento fiduciale o un componente contrassegnato come DNP (da non montare) può comparire in un solo file per scelta progettuale. Usa il riepilogo per decidere quali differenze correggere. Verifica rotazione, lato della scheda e codici dei componenti nell’editor PCB o presso il servizio di assemblaggio.

## Prepara le esportazioni della distinta base e delle posizioni

Scegli file CSV, TSV o XLSX. Per la CPL puoi anche usare un file di posizioni KiCad in formato testo. Tra le intestazioni più comuni ci sono `Designator`, `Reference` e `Ref` per i riferimenti, e `Mid X` / `Mid Y` o `PosX` / `PosY` per le coordinate. In un file XLSX lo strumento usa il primo foglio che contiene le colonne richieste.

Una cella della BOM con `R1, R2, R3` conta come tre riferimenti. Usa la tabella di posizionamento con un solo riferimento per riga. Prova i file di esempio per vedere come appaiono nel riepilogo una distinta base raggruppata, un posizionamento duplicato e una coordinata incompleta.

[Requisiti di JLCPCB per il file pick-and-place](https://jlcpcb.com/help/article/pick-place-file-for-pcb-assembly) · [Documentazione di esportazione dell’editor PCB di KiCad](https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html)

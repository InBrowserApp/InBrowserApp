## Controlla i file di fabbricazione del PCB prima dell’ordine

Apri lo ZIP che intendi inviare al produttore oppure seleziona insieme i singoli file Gerber ed Excellon. Il visualizzatore Gerber online sovrappone i file secondo le coordinate di esportazione. Lascia visibile il contorno della scheda e mostra o nascondi gli strati di rame, maschera di saldatura, serigrafia e foratura per controllarne l’allineamento. Usa **Adatta alla vista** per inquadrare l’intero disegno, poi ingrandisci e trascina la vista per esaminare una piazzola o un foro di montaggio.

## Come leggere gli strati sovrapposti

- **Contorno della scheda.** Indica il taglio esterno previsto per il PCB. Confronta larghezza e altezza con il progetto e controlla gli scassi interni.
- **Rame e maschera di saldatura.** Mostrano gli elementi in rame e le aperture della maschera. Confronta i due strati dello stesso lato per verificare quali piazzole rimangono esposte.
- **Serigrafia.** Mostra elementi come le sigle dei componenti e i simboli di polarità. Visualizzala insieme alla maschera per individuare eventuali scritte sulle piazzole esposte.
- **File di foratura Excellon.** Indicano la posizione di fori e asole. Verifica che le vie coincidano con le relative piazzole e che i fori di montaggio siano nella posizione prevista. Attiva **Vista speculare** per controllare l’altro lato mantenendo gli strati allineati.

Prima di aprire i tuoi file, prova la scheda di esempio per vedere come si sovrappongono foratura, rame e contorno.

## Esporta i Gerber e i file di foratura con la stessa origine

Usa il formato Gerber esteso (RS-274X o X2) per gli strati grafici ed Excellon per i dati di foratura. Nell’editor PCB scegli la stessa origine per entrambe le esportazioni. Se la foratura appare spostata o in scala diversa, controlla origine, unità e formato delle coordinate, poi riapri i file aggiornati. Le coordinate decimali in Excellon evitano ambiguità quando l’intestazione del file di foratura non specifica un formato a larghezza fissa.

Usa questa anteprima per esaminare gli strati esportati. Controlla le regole di progettazione nell’editor PCB e usa le verifiche del produttore per i suoi requisiti di fabbricazione.

[Procedura nel visualizzatore Gerber di KiCad](https://docs.kicad.org/9.0/en/gerbview/gerbview.html) · [Documentazione Ucamco sul formato Gerber](https://www.ucamco.com/en/gerber)

## Esporta i dati di allenamento TCX per Excel

Apri un’attività o un percorso `.tcx` in UTF-8, controlla l’anteprima e scarica un CSV in UTF-8. Ogni punto traccia diventa una riga nell’ordine del file. Usa i numeri di giro e traccia per raggruppare i campioni. Le marche temporali mantengono gli scostamenti di fuso orario originali. Gli intervalli di registrazione possono variare, quindi usa la colonna del tempo per i grafici.

## Leggere le misurazioni

Compaiono solo le colonne con dati. Per esempio, una pedalata indoor può contenere `heart_rate_bpm` e `power_w` senza percorso. Una cella vuota indica una lettura mancante o non valida. Un valore registrato di 0 W rimane zero. Distanza e altitudine sono in metri e velocità in metri al secondo.

Velocità, potenza e cadenza di corsa provengono dalle estensioni Garmin TPX. Il CSV separa la cadenza di corsa da quella ciclistica e riporta il conteggio originale al minuto. Alcuni dispositivi contano le falcate, quindi un valore di 85 può corrispondere a 170 passi al minuto.

## Quali dati restano privati?

L’elaborazione avviene nel browser. Le coordinate GPS sono disattivate per impostazione predefinita. Il CSV usa intestazioni inglesi e punti decimali ed esclude nomi, note e riepiloghi dei giri. Orari e letture dei sensori possono comunque identificare un allenamento. Per esaminare un percorso, apri il [visualizzatore TCX](../tcx-viewer/). Per un file FIT, usa [FIT in CSV](../fit-to-csv-converter/).

## Estrai fotogrammi da GIF, APNG o WebP animati

Apri un’animazione e usa il numero del fotogramma o i pulsanti a freccia per esaminare le singole immagini. L’anteprima mostra il fotogramma completo così come appare durante la riproduzione, incluse le parti che restano dai fotogrammi precedenti. Scarica il fotogramma selezionato in PNG con le dimensioni dell’animazione e la trasparenza originale.

## Salva tutti i fotogrammi e la relativa durata

Scegli **Scarica tutti i fotogrammi in ZIP** per salvare una sequenza di file PNG numerati. Lo ZIP include `timing.csv` con il nome di ciascun PNG e la durata del fotogramma registrata nell’animazione, espressa in millisecondi. Alcuni visualizzatori mostrano i fotogrammi molto brevi più a lungo di quanto indicato. Ad esempio, 100 ms corrispondono a un decimo di secondo. Usa questi dati se devi ricreare un’animazione con fotogrammi di durata diversa.

## Come vengono ricostruiti i fotogrammi?

Alcuni formati salvano solo la parte dell’immagine che cambia da un fotogramma all’altro. Lo strumento applica queste modifiche per ricostruire ogni fotogramma per intero. Un file APNG può contenere anche un’immagine statica per i visualizzatori meno recenti. Lo ZIP contiene i fotogrammi animati in ordine di riproduzione. I file vengono elaborati in locale nel browser.

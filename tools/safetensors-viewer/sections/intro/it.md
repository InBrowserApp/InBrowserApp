## Esaminare un file di modello Safetensors

Apri o trascina un file locale `.safetensors` per vedere quali tensori contiene. Puoi esaminare un checkpoint, un adattatore LoRA o un frammento di un modello suddiviso in più file. Usa il file di esempio per provare il visualizzatore. Il browser legge il prefisso che indica la lunghezza e l’intestazione JSON, quindi può esaminare file di diversi gigabyte senza caricare in memoria né inviare i pesi del modello.

## Trovare nomi, dimensioni e tipi di dati dei tensori

Cerca il nome di un livello o di un parametro, come `encoder` o `weight`. Ogni riga mostra le dimensioni dichiarate, il tipo di dati e il numero di byte occupati dal tensore. Per esempio, `[768, 768]` descrive una matrice, `F16` indica il formato in virgola mobile a 16 bit e `BF16` indica il formato bfloat16. Usa questi dati per confrontare livelli o verificare se un checkpoint contiene i nomi e le dimensioni dei tensori che ti aspettavi.

## Leggere i metadati di checkpoint e adattatori LoRA

Safetensors può salvare campi di testo personalizzati nell’intestazione. A seconda dello strumento di esportazione, questi campi possono contenere le impostazioni di addestramento, il nome della libreria che ha scritto il file o il formato dei pesi. Copia i metadati come JSON per conservarli insieme alle tue note. Apri ogni frammento separatamente per vedere i tensori e i campi che contiene.

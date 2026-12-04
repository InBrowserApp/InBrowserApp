## Come aprire un file GGUF online

Scegli o trascina qui un file `.gguf` dal tuo dispositivo, oppure prova l’esempio. Il visualizzatore legge le intestazioni GGUF v2 e v3 e mostra l’architettura e il tipo di file dichiarati, oltre al numero di elementi dei tensori. Legge piccole porzioni del file nel browser, così puoi esaminare il modello senza caricarne i pesi in memoria.

## Controllare la quantizzazione e le dimensioni dei tensori

Nella scheda **Tensori**, cerca per nome. Ogni riga mostra le dimensioni nell’ordine GGUF e il tipo GGML del tensore, ad esempio `F16`, `Q4_K` o `Q8_0`. Il tipo di file descrive la combinazione di quantizzazioni dichiarata per il modello. I singoli tensori possono avere tipi diversi. Se il modello è diviso in più file, ciascuno mostra i tensori e il numero di elementi della propria parte (shard).

## Esplorare i metadati GGUF

Nella scheda **Metadati** puoi cercare voci come `general.architecture`, la lunghezza del contesto o le impostazioni del tokenizzatore. Per gli array di metadati di grandi dimensioni, come i vocabolari, il visualizzatore mostra il numero di elementi e una breve anteprima. Usa le tabelle dei tensori e dei metadati per controllare il modello prima di aprirlo in un ambiente di esecuzione come llama.cpp o Ollama.

[Specifica del formato GGUF](https://github.com/ggml-org/ggml/blob/master/docs/gguf.md) · [Guida GGUF di Hugging Face](https://huggingface.co/docs/hub/gguf)

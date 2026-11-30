## Come verificare i link Markdown in una cartella

Scegli il repository o la cartella della documentazione che contiene i file Markdown e le risorse collegate. Lo strumento controlla i link e le immagini in Markdown, compresi i link per riferimento e quelli alle intestazioni dello stesso file. Per ogni problema, apri il file di origine indicato per trovare e correggere il link. Lo strumento legge i file selezionati nel browser.

## Come funzionano i percorsi relativi e i link alle intestazioni

Un link come `../images/logo.png` viene risolto a partire dal file Markdown che lo contiene. Un percorso che inizia con / viene risolto a partire dalla cartella selezionata, secondo le regole dei link ai repository di GitHub. Per le destinazioni Markdown, lo strumento controlla le ancore delle intestazioni in stile GitHub, inclusi i suffissi per le intestazioni ripetute. Gli URL esterni vengono ignorati. Per i link a file di altro tipo, lo strumento verifica che il file esista.

## Come correggere i link Markdown interrotti

Controlla che i nomi di file e cartelle siano scritti correttamente, comprese maiuscole e minuscole. Usa `%20` per rappresentare uno spazio nella destinazione di un link. Se non trovi un’intestazione, verifica che il frammento dopo `#` corrisponda all’intestazione nel file Markdown di destinazione. Se un link punta fuori dalla cartella selezionata, scegli la cartella principale del progetto che contiene la destinazione e ripeti il controllo.

## Convertire un file PLY in STL o OBJ

Seleziona **Apri file PLY** o trascina un file `.ply` ASCII o binario. Seleziona STL o OBJ in **Formato di output**, poi scarica il file convertito. Seleziona **Prova un esempio** per convertire una piccola rampa composta da facce poligonali. Puoi cambiare il formato di output usando lo stesso file di origine. La conversione avviene in locale nel browser.

## Scegliere il formato di output in base al modello

Usa STL per aprire una mesh di superficie in uno slicer. Il convertitore suddivide le facce poligonali in triangoli e scrive un file STL binario. Se hai una nuvola di punti senza facce, usa OBJ per conservare i punti e apri il file in un visualizzatore OBJ che supporti i dati dei punti. Se ti serve una mesh stampabile a partire da una nuvola di punti, usa prima uno strumento di ricostruzione delle superfici.

## Cosa succede a scala, normali e colori?

Entrambi i formati mantengono gli assi e le unità delle coordinate originali. Se il PLY usa i millimetri, scegli i millimetri quando importi il risultato nel programma successivo. Il formato STL usa coordinate a precisione singola e memorizza le facce e le relative normali. Il formato OBJ conserva la geometria delle superfici e le normali dei vertici presenti nel PLY. Questi file esportano la geometria. Per esaminare i colori del file originale, usa il [Visualizzatore PLY](../ply-viewer/).

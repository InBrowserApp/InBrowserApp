## Convertire un disegno DWG in SVG

Seleziona **Apri file DWG** o trascina un disegno `.dwg`. Seleziona **Prova un esempio** per aprire una staffa con profilo, fori, linee d’asse e annotazioni. Controlla l’anteprima e scegli **Scarica SVG** per salvare un file vettoriale da usare in una pagina web, in un documento o in un editor di grafica vettoriale. Il disegno di origine viene elaborato sul tuo dispositivo.

## Scegliere i layer da conservare

Usa **Layer** per includere solo le parti che ti servono. Per un’illustrazione puoi mantenere il profilo e i fori. Per un disegno annotato, includi anche le linee d’asse e le annotazioni. Nel file SVG ogni layer selezionato corrisponde a un gruppo vettoriale distinto, con un proprio nome.

## Conservare la scala del disegno

Se il DWG specifica un’unità di lunghezza, come millimetri o pollici, il file SVG esprime le dimensioni fisiche in millimetri. Per i disegni senza unità di misura, l’attributo `viewBox` dell’SVG usa le coordinate del disegno. L’anteprima adatta il disegno allo spazio disponibile sullo schermo e il file SVG lascia un piccolo margine intorno alla geometria selezionata.

## Quali parti di un DWG può esportare lo strumento?

Il convertitore legge i comuni elementi 2D dello spazio modello, tra cui linee, polilinee, archi, cerchi, blocchi e testi supportati. I testi supportati vengono convertiti in contorni vettoriali con i caratteri disponibili, quindi possono avere un aspetto diverso dall’originale. Per un layout nello spazio carta, esporta o sposta prima la geometria che ti serve nello spazio modello del tuo programma CAD. Incorpora nel DWG i disegni collegati come riferimenti esterni prima di convertirlo. Per un DWG composto da solidi 3D, esporta prima un disegno 2D.

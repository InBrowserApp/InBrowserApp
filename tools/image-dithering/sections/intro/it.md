## Trasforma una foto in punti bianchi e neri

Scegli un PNG, JPEG o WebP statico oppure prova l’esempio. Inizia dal **100%** per conservare le sfumature di volti e cieli. Riduci l’intensità per ottenere contorni più puliti in un logo. Allo **0%**, una sola soglia di luminosità converte ogni pixel in bianco o nero.

Confronta il risultato con l’originale e passa alle dimensioni reali per esaminare il motivo a punti. L’anteprima adattata può apparire grigia perché il browser ridimensiona insieme i punti vicini. Scarica il PNG per mantenere le dimensioni originali in pixel.

## Come funziona il dithering Floyd–Steinberg

Ogni pixel viene composto su uno sfondo bianco e convertito in un valore di luminosità, poi sostituito dal valore bianco o nero più vicino. Alla massima intensità, la differenza viene distribuita a quattro pixel vicini non ancora elaborati. Il pixel a destra riceve 7/16 e i tre sottostanti ricevono 3/16, 5/16 e 1/16 da sinistra a destra.

Per esempio, un’area grigio medio diventa una miscela di punti bianchi e neri. Vista da lontano, la trama suggerisce una tonalità intermedia anche se il risultato contiene solo due colori.

## Preparare immagini per carta elettronica o stampa termica

[Ridimensiona prima l’immagine](/tools/image-resizer/) alla risoluzione del dispositivo. Per uno schermo da 800 × 480 pixel, prepara un’immagine da 800 × 480 prima del dithering. Ridimensionarla dopo può sfocare il motivo e reintrodurre il grigio.

Il PNG usa pixel bianchi e neri opachi. La codifica del file può usare più di un bit per pixel. Se il software richiede un BMP a 1 bit, apri il PNG scaricato nel [convertitore BMP](/tools/image-to-bmp-converter/) e scegli l’opzione a 1 bit.

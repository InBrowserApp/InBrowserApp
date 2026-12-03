## Aprire una texture DDS o KTX2

Scegli **Apri texture** o trascina un file `.dds` o `.ktx2` nel visualizzatore. La barra degli strumenti mostra le dimensioni originali in pixel e la codifica della texture. Scegli **Prova un esempio** per vedere una texture con aree trasparenti e semitrasparenti. Il file viene elaborato localmente nel browser.

## Controllare colore e trasparenza

**Colore** mostra l’immagine di base con le aree trasparenti su una scacchiera, facilitando l’individuazione di uno sfondo o di bordi imprevisti in uno sprite di gioco o in una risorsa 3D. Scegli **Alfa** per vedere solo i valori di opacità. Il nero indica pixel completamente trasparenti, il bianco pixel completamente opachi e il grigio un’opacità parziale. Una texture senza trasparenza appare bianca in questa vista.

## Quali formati DDS e KTX2 posso visualizzare?

Il visualizzatore supporta texture DDS 2D standard codificate in DXT1 (BC1), DXT3 (BC2), DXT5 (BC3) o BGRA8 non compresso. Per KTX2 supporta Basis Universal ETC1S, Basis Universal UASTC e RGBA8. DDS (DirectDraw Surface) è comunemente usato nei giochi. KTX2 (Khronos Texture 2) è usato per risorse grafiche, incluse le texture distribuite con modelli glTF.

L’anteprima mostra il livello dell’immagine a risoluzione completa. Le mappe cubiche, gli array di texture, le texture volumetriche e altre codifiche come BC7 DDS e HDR KTX2 non sono supportati. La visualizzazione richiede WebGL 2. Le texture DDS compresse richiedono inoltre il supporto del browser per la compressione delle texture S3TC.

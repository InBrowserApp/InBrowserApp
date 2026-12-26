## Trovare coordinate da azimut e distanza

Per proiettare un punto da un indizio di geocaching o un appunto sul campo, inserisci prima la latitudine iniziale e poi la longitudine. Usa gradi decimali, per esempio `51.5074, -0.1278`. Se usi virgole decimali, separa i numeri con un punto e virgola. Converti prima [gradi, primi e secondi](../dms-coordinate-converter/) se necessario.

Inserisci la direzione in senso orario dal nord vero. Un azimut di 0° o 360° indica nord, 90° est, 180° sud e 270° ovest. Una bussola magnetica richiede una correzione per la declinazione magnetica locale. Scegli l’unità di distanza e copia la destinazione o usala come partenza della tratta successiva. Le coordinate rimangono nel browser.

## Come si calcola il punto finale

Il calcolo segue una geodetica sull’ellissoide WGS 84. Partendo da `0, 0` e andando a est per 111319,49 m lungo l’equatore si arriva circa a `0, 1`. Attraversando il meridiano 180°, la longitudine passa tra est e ovest.

L’azimut finale è la direzione di viaggio all’arrivo. Può differire da quello iniziale perché i meridiani convergono. Il calcolo ignora strade, altitudine e terreno. Per trovare la distanza superficiale minima e l’azimut iniziale tra due punti noti usa [distanza tra coordinate GPS](../latitude-longitude-distance-calculator/).

## Come orientare una trave rettangolare?

Un rettangolo pieno largo 50 mm e alto 100 mm ha un’area di 5.000 mm². Il suo momento d’inerzia rispetto all’asse orizzontale è circa 4.166.667 mm⁴. Ruotandolo su un fianco l’area rimane uguale, ma il valore rispetto all’asse orizzontale scende a circa 1.041.667 mm⁴. A parità di materiale, la trave disposta di taglio ha una rigidezza flessionale quattro volte maggiore rispetto a quell’asse.

Scegli una sezione e inserisci le sue **dimensioni esterne** nella stessa unità. Per un tubo inserisci lo spessore di una parete. Per un profilo a I usa la larghezza completa dell’ala e l’altezza totale, comprese entrambe le ali. Il disegno mostra l’asse x orizzontale e l’asse y verticale passanti per il baricentro.

## Come calcolare Ix e Iy

Il momento d’inerzia della sezione pesa ogni piccola parte dell’area in base al quadrato della sua distanza dall’asse. Il materiale lontano dall’asse contribuisce maggiormente. Questo spiega perché i profili a I hanno ali larghe. Il risultato ha unità di lunghezza alla quarta potenza. Il momento d’inerzia di massa descrive la resistenza all’accelerazione angolare e richiede informazioni sulla massa.

- Per larghezza b e altezza h, un rettangolo ha `Ix = b h³ / 12` e `Iy = h b³ / 12`.
- Per diametro D, un cerchio pieno ha `Ix = Iy = π D⁴ / 64`.
- Per un tubo, sottrai l’apertura centrata dalla forma esterna. Sottrai due volte lo spessore della parete da ogni dimensione esterna per trovare l’apertura.
- Per una sezione a I simmetrica, sottrai le due aperture laterali dal rettangolo che la contiene, tenendo conto delle loro distanze dall’asse y.

## Che cosa indica il modulo di resistenza?

Dividi il momento d’inerzia della sezione per la distanza dalla fibra più lontana. Per queste sezioni simmetriche, `Sx = 2 Ix / h` e `Sy = 2 Iy / b`. Per un cerchio usa il diametro per entrambe le dimensioni. Nella flessione elastica semplice attorno a un asse principale, il valore assoluto della tensione massima di flessione è `|M| / S`. Un momento in N·mm diviso per un modulo in mm³ dà N/mm², equivalenti a MPa.

Usa il [calcolatore delle reazioni vincolari](../beam-reaction-calculator/) per trovare le forze ai vincoli prima di calcolare i momenti flettenti. Per i profili laminati reali, verifica i raggi e i raccordi nelle tabelle del produttore. La sola geometria non consente di stabilire un carico sicuro.

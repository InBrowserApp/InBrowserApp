## Come creare uno sfondo CSS ripetuto

Scegli un motivo e regola la spaziatura. Per i punti, modifica il diametro; per una griglia o delle righe, modifica lo spessore delle linee. Usa i selettori di colore o incolla colori esadecimali. Copia il CSS e inserisci la dichiarazione in una regola come `.card { … }`.

Ad esempio, scegli Griglia, imposta la spaziatura a 24 px e lo spessore a 1 px. Il risultato ricorda la carta quadrettata, con una linea ogni 24 pixel CSS in entrambe le direzioni. Raddoppiando la spaziatura a 48 px le linee rimangono altrettanto sottili.

## Come si ripetono i motivi?

Un gradiente radiale crea un punto. I punti sfalsati usano due livelli spostati. Due gradienti lineari perpendicolari formano una griglia. Le righe si ripetono lungo l’asse del gradiente, quindi cambiare l’angolo cambia anche la direzione delle bande. Una scacchiera usa un gradiente conico con quattro quadranti. Un quadrato di 16 px richiede una tessera di 32 × 32 px per ripetere entrambi i colori.

Il browser disegna questi motivi senza scaricare un’immagine. La proprietà abbreviata `background` sostituisce le precedenti impostazioni di sfondo dello stesso elemento. Per una transizione continua di colore, prova il [generatore di gradienti CSS](../css-gradient-generator/).

## Posso collocare il motivo su una foto?

Scegli uno sfondo trasparente per lasciare liberi gli spazi. L’anteprima mostra il motivo su superfici chiare e scure. Solo il motivo viene incluso nel CSS. Per mantenere una foto esistente, colloca il motivo su un elemento separato sopra di essa.

Usa il [selettore di colori](../color-picker/) per trovare il colore di un marchio. Per il testo su un motivo, [controlla il contrasto](../color-contrast-checker/) con entrambi i colori. Un’area a tinta unita dietro il testo può aiutare se un colore è troppo simile a quello del testo.

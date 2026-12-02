## Traccia la risposta in frequenza di un filtro RC o RLC

Scegli un filtro passa-basso, passa-alto o passa-banda e inserisci i valori dei componenti in unità come kΩ, nF o mH. I due diagrammi di Bode condividono l’asse logaritmico delle frequenze. Il guadagno in decibel indica come il filtro modifica l’ampiezza di un segnale sinusoidale in ingresso. La fase in gradi indica lo sfasamento dell’uscita rispetto all’ingresso. Sposta l’indicatore o digita una frequenza per leggere i valori esatti. I diagrammi si concentrano intorno alla frequenza di taglio o di risonanza.

Lo schema mostra ai capi di quale componente si preleva la tensione di uscita. In un circuito RC, preleva l’uscita ai capi del condensatore per il passa-basso o del resistore per il passa-alto. In un circuito RLC in serie, preleva l’uscita ai capi del condensatore per il passa-basso, del resistore per il passa-banda o dell’induttore per il passa-alto.

## Frequenza di taglio, risonanza e larghezza di banda

Per un filtro RC, la frequenza di taglio è 1/(2πRC). A questa frequenza il modulo è pari a 1/√2 della tensione in banda passante, circa −3,01 dB. Per esempio, con un resistore da 1 kΩ e un condensatore da 100 nF la frequenza di taglio è di circa 1,59 kHz. Alla frequenza di taglio la fase vale −45° per il passa-basso e +45° per il passa-alto.

In un circuito RLC in serie le reattanze induttiva e capacitiva si annullano alla frequenza 1/(2π√(LC)). Il fattore di qualità Q vale √(L/C)/R. All’aumentare di Q si restringe la banda passante del filtro passa-banda. La sua larghezza a −3 dB è R/(2πL). Per i filtri RLC passa-basso e passa-alto, la frequenza mostrata è quella di risonanza del circuito in serie. Il guadagno a questa frequenza dipende da Q. Il picco del modulo e la frequenza di taglio possono trovarsi altrove.

## Quale modello usano i diagrammi?

Il calcolo usa componenti ideali, una sorgente a impedenza nulla e un’uscita senza carico. La resistenza della sorgente, un carico collegato e le perdite dei componenti reali possono modificare la risposta, soprattutto vicino alla risonanza. Usa le curve per confrontare valori e prevedere le tendenze prima di aggiungere questi dettagli al modello del circuito o di misurare un prototipo.

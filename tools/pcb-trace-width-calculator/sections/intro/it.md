## Scegliere la larghezza di una pista PCB

Inserisci corrente continua, spessore del rame e aumento di temperatura consentito. Confronta gli strati esterni e interni prima di tracciare una linea di alimentazione. Per verificare una pista esistente, scegli **Calcola corrente** e inserisci la sua larghezza minima in millimetri o mil. Un mil equivale a 0,001 pollici o 0,0254 mm.

Sottrai la temperatura ambiente dalla temperatura desiderata della pista. Con una scheda a 40 °C e un obiettivo di 50 °C, inserisci 10 °C. Il peso del rame è espresso in once per piede quadrato. I valori preimpostati usano 35 µm per oz/ft². Scegli uno spessore personalizzato se il produttore indica un valore finito diverso.

## Esempio per una pista da 2 A

Con rame da 35 µm e aumento di 10 °C, la stima è **0,78144 mm** su uno strato esterno e **2,0329 mm** su uno interno. Il modello presume che le piste superficiali dissipino il calore più facilmente. Arrotonda alla griglia di tracciatura superiore e controlla i punti più stretti nel [visualizzatore Gerber](../gerber-viewer/).

## Formula e limiti

L’approssimazione convenzionale IPC-2221 è `I = k × ΔT^0.44 × A^0.725`. La corrente I è in ampere, ΔT in gradi Celsius e la sezione del rame A in mil quadrati. Il coefficiente k è 0,048 per gli strati esterni e 0,024 per quelli interni. Per trovare la larghezza, ricava la sezione e dividila per lo spessore del rame in mil.

Il calcolatore segnala l’estrapolazione oltre 400 mil di larghezza, 35 A all’esterno o 17,5 A all’interno, fuori da 10–100 °C di aumento o da 0,5–3 oz/ft² di rame. Anche entro questi intervalli, piani vicini, flusso d’aria, via e struttura della scheda possono cambiare la temperatura. Verifica i progetti critici secondo IPC-2152 e prova la scheda reale.

Questa stima termica non stabilisce una caduta di tensione accettabile. Le piste lunghe possono richiedere più rame. Usa la [legge di Ohm](../ohms-law-calculator/) per verificare la caduta con una resistenza nota.

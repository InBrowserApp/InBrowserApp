## Quanta inattività consente una disponibilità del 99,9%?

Un accordo sul livello di servizio (SLA) può garantire il 99,9% di disponibilità. Per un servizio continuo, lo 0,1% del periodo di misurazione resta disponibile per le interruzioni. Ciò equivale a **43 minuti e 12 secondi** su 30 giorni e **44 minuti e 38,4 secondi** su 31 giorni. Usa i giorni previsti dall’accordo, inclusi 366 per un anno bisestile.

## Confronta un incidente con l’obiettivo

Scegli un valore predefinito o inserisci una percentuale e il numero di giorni. Per la disponibilità effettiva, somma i minuti di interruzione contando una sola volta gli incidenti sovrapposti. Per esempio, 45 minuti di inattività in 30 giorni danno circa il 99,89583% di disponibilità, **1 minuto e 48 secondi oltre** il limite per un obiettivo del 99,9%.

- Inattività consentita in minuti = giorni × 1.440 × (1 − percentuale obiettivo / 100).
- Disponibilità effettiva (%) = 100 × (1 − minuti di inattività / minuti totali).

Somma le durate con il [calcolatore del tempo](../time-adder/). Dividi i secondi per 60 per ottenere i minuti. Lascia vuoto il campo dell’inattività per confrontare gli obiettivi senza registrare incidenti.

## Cosa conta come inattività?

Il calcolo presuppone un servizio continuo 24 ore su 24. Controlla come il fornitore tratta manutenzione programmata, interruzioni parziali e periodi esclusi. Un accordo basato sulle richieste riuscite richiede invece il conteggio delle richieste. Per una scadenza valida solo durante l’orario d’ufficio usa il [calcolatore delle ore lavorative](../business-hours-calculator/).

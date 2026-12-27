## Når brukes Wilcoxons fortegnede rangtest?

Sammenlign to målinger på de samme personene eller objektene, for eksempel resultater før og etter trening. Lim inn to kolonner uten overskrifter og behold hvert par på samme linje. Sortering av bare én kolonne ødelegger paringen. For separate grupper kan du bruke [Mann–Whitneys U-test](../mann-whitney-u-test-calculator/), også kalt Wilcoxons rangsumtest.

Testen bruker fortegnene og den relative størrelsen på endringene. Den forutsetter uavhengige par og en symmetrisk fordeling av forskjellene. Under nullhypotesen er fordelingen sentrert rundt null. For å estimere **gjennomsnittlig endring** og konfidensintervallet kan du bruke en [paret t-test](../paired-t-test-calculator/).

## Slik leser du rangsummene

I eksemplet gir den andre verdien minus den første 4, 2, −1, 5, 3, 1, 2 og 0. Fjern nullen og ranger de sju absolutte forskjellene fra minst til størst. De to endringene med størrelse 1 deler rangene 1 og 2 og får dermed rang 1,5 hver.

Den negative endringen bidrar med 1,5 til W−. Rangene til de positive differansene summeres til W+ = 26,5. Den minste summen er W = 1,5 og den eksakte tosidige p-verdien er 0,046875. Bytter du om kolonnene, bytter W+ og W− plass, mens W og p-verdien er uendret.

## Hvorfor p-verdier kan variere mellom kalkulatorer

For opptil 50 forskjeller ulik null teller kalkulatoren alle like sannsynlige fortegnskombinasjoner under nullhypotesen og beholder delte ranger. I eksemplet gir 6 av 128 kombinasjoner en minste rangsum på høyst 1,5. Med svært få par kan selv endringer i samme retning gi en høy p-verdi.

For større utvalg bruker kalkulatoren en normaltilnærming med varians justert for like ranger og en kontinuitetskorreksjon på 0,5 mot gjennomsnittet. Annen programvare kan beholde nuller ved rangering eller utelate korreksjonen. En lav p-verdi gir støtte mot nullhypotesen. Den måler ikke endringens størrelse eller praktiske betydning.

## Sammenlign et utvalgsgjennomsnitt med en målverdi

En t-test for ett utvalg undersøker om gjennomsnittet i en populasjon avviker fra en gitt verdi når populasjonens standardavvik er ukjent. Lim inn observasjonene eller oppgi utvalgsstørrelse, gjennomsnitt og utvalgsstandardavvik. Bruk standardavviket beregnet med `n − 1` i nevneren for variansen. Alle beregninger gjøres i nettleseren.

Et leveringsteam vil kontrollere et mål på 30 minutter. Åtte leveringstider i minutter er `29 30 31 32 32 33 34 35`. Gjennomsnittet er 32 og utvalgsstandardavviket er 2. Forskjellen er **2 minutter**. Med 7 frihetsgrader er t-statistikken omtrent 2,828 og den tosidige p-verdien omtrent 0,0255. Det tosidige 95 % konfidensintervallet for populasjonsgjennomsnittet er omtrent 30,33 til 33,67 minutter.

## Ensidig eller tosidig?

Velg alternativet før du ser på dataene. Bruk den tosidige testen hvis en forskjell i begge retninger er relevant. Hvis det opprinnelige spørsmålet er om gjennomsnittet overstiger 30 minutter, er p-verdien for øvre hale omtrent 0,0127. For et gjennomsnitt under 30 er den omtrent 0,9873. Valget av alternativ endrer p-verdien. Intervallet som vises er alltid tosidig.

Standardfeilen er `s / √n`. Del utvalgsgjennomsnittet minus målverdien på standardfeilen for å få t. Under nullhypotesen og testens forutsetninger måler p-verdien hvor ofte en minst like ekstrem statistikk i valgt retning forekommer. En høy p-verdi beviser ikke likhet.

## Når bør du bruke en annen test?

Observasjonene bør være uavhengige. Ved små utvalg bør du se etter sterk skjevhet og uteliggere og bare bruke testen hvis populasjonen er tilnærmet normalfordelt. For to uavhengige grupper bruker du [Welchs t-test](../two-sample-t-test-calculator/). For to målinger på de samme enhetene bruker du [paret t-test](../paired-t-test-calculator/). For å estimere et gjennomsnitt uten å teste en målverdi bruker du [konfidensintervallkalkulatoren](../confidence-interval-calculator/).

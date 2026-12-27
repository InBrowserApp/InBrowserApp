## Så läser du en förväxlingsmatris

Den klass du söker är positiv, till exempel skräppost. Vanlig e-post är negativ. Raderna visar faktisk klass och kolumnerna förutsagd klass. Ange **antal** för ett tröskelvärde och använd 0 för utfall som inte förekom.

Av 200 mejl släppte filtret korrekt igenom 90 vanliga mejl (TN) och fångade 80 skräpmejl (TP). Det flaggade 10 vanliga av misstag (FP) och missade 20 skräpmejl (FN).

Transponera tabellen om raderna visar förutsägelser. Med negativ klass först står `TN, FP` överst och `FN, TP` nederst. Kontrollera klassordningen innan du kopierar från scikit-learn.

## Precision, sensitivitet och F1

- **Precision** visar hur många flaggade mejl som var skräppost. `TP / (TP + FP)` ger 80 av 90, alltså **88,89 %**.
- **Sensitivitet** (recall) visar hur mycket skräppost filtret fångade. `TP / (TP + FN)` ger 80 av 100, alltså **80 %**.
- **F1** är det harmoniska medelvärdet av precision och sensitivitet när båda är positiva. Formeln `2 × TP / (2 × TP + FP + FN)` ger **84,21 %**.

Prioritera precision om det är dyrt att blockera viktig post och sensitivitet om missad skräppost är värre. Använd en matris per tröskelvärde.

## När andelen rätt kan vilseleda

Andelen rätt är `(TP + TN) / total`. Om bara 1 % är skräppost får ett filter som släpper igenom allt 99 % rätt utan att fånga ett enda skräpmejl.

Specificiteten är `TN / (TN + FP)` och andelen falskt positiva bland faktiska negativa är `FP / (TN + FP)`. Balanserad träffsäkerhet är medelvärdet av specificitet och sensitivitet, med samma vikt för båda klasserna. Undersök hur basfrekvensen påverkar precisionen med [Bayes-kalkylatorn](../bayes-theorem-calculator/).

Ett streck betyder att nämnaren är noll. Utan positiva förutsägelser är precisionen odefinierad. Finns det faktiska positiva fall är då sensitiviteten och F1 noll. Balanserad träffsäkerhet kräver minst ett faktiskt fall i varje klass.

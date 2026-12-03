## Que contient un code-barres GS1 ?

Un code-barres GS1 peut contenir plusieurs valeurs. Chaque identifiant d’application (AI) indique la nature de la valeur qui le suit. Dans `(01)09521234543213(17)271231(10)LOT-204B(21)00042`, l’AI (01) indique le GTIN, le (17) la date limite de consommation au format YYMMDD (année, mois, jour), le (10) le numéro de lot et le (21) le numéro de série. Le résultat affiche un champ par ligne et conserve les zéros initiaux.

## Coller les données d’un lecteur ou une URL GS1 Digital Link

Collez les données lues dans un GS1-128, un GS1 DataMatrix ou un code QR GS1. Vous pouvez aussi utiliser le texte avec parenthèses imprimé sous le code-barres. Les URL GS1 Digital Link, comme `https://id.gs1.org/01/09521234543213/10/LOT-204B?17=271231`, peuvent être analysées directement dans votre navigateur. Sélectionnez **Copier les champs** pour conserver les valeurs décodées dans un format lisible.

## Vérifier les séparateurs de champs et les dates

Dans les données brutes, un séparateur de groupe suit une valeur de longueur variable, comme le numéro de lot, lorsqu’un autre champ vient après. Si le lecteur omet ce caractère, utilisez le texte avec parenthèses ou configurez le lecteur pour qu’il le transmette. L’analyseur accepte aussi `{GS}` comme séparateur de groupe visible dans les données brutes. Consultez le référentiel pour distinguer l’AI (15), date de durabilité minimale, de l’AI (17), date limite de consommation. [Référentiel des identifiants d’application GS1](https://ref.gs1.org/ai/)

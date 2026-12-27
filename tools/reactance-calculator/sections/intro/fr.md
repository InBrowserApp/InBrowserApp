## Calculer la réactance capacitive et inductive

Choisissez **Condensateur** ou **Bobine**, sélectionnez la grandeur recherchée et saisissez les deux valeurs connues. Pour un signal sinusoïdal, la réactance décrit l’opposition d’un composant au courant alternatif par stockage et restitution d’énergie. Son module se mesure en ohms (Ω).

- **Condensateur** — `X_C = 1 / (2πfC)`. Un condensateur de 100 nF présente environ 1 591,55 Ω de réactance à 1 kHz, mais seulement 159,15 Ω à 10 kHz. Utilisez le [calculateur de code de condensateur](../capacitor-code-calculator/) pour lire un marquage comme 104.
- **Bobine** — `X_L = 2πfL`. Une bobine de 10 mH présente environ 62,83 Ω à 1 kHz et 628,32 Ω à 10 kHz.

Les formules utilisent la fréquence `f` en hertz, la capacité `C` en farads et l’inductance `L` en henrys. Vérifiez l’unité de chaque valeur. Un microfarad (µF) vaut 1 000 nanofarads (nF).

## Trouver une valeur de composant ou une fréquence

Pour obtenir par exemple une réactance capacitive de 100 Ω à 1 kHz, choisissez **Capacité** et saisissez ces deux valeurs. Il faut environ 1,592 µF. Une bobine de même module de réactance à cette fréquence nécessiterait environ 15,92 mH.

Pour trouver la fréquence, utilisez `f = 1 / (2πCX_C)` pour un condensateur ou `f = X_L / (2πL)` pour une bobine.

## Pourquoi l’impédance d’un condensateur porte-t-elle un signe moins ?

Le calculateur utilise des modules positifs. Avec la convention de représentation complexe habituelle, l’impédance d’un condensateur est `Z = −jX_C` et celle d’une bobine `Z = +jX_L`. L’unité imaginaire `j` décrit le déphasage d’un quart de période. Dans un circuit série, ces réactances opposées peuvent s’annuler. Étudiez la résonance avec le [calculateur de diagramme de Bode RC et RLC](../rc-rlc-bode-plot/).

En régime continu établi, un condensateur idéal se comporte comme un circuit ouvert et une bobine idéale comme un court-circuit. Utilisez ici une fréquence positive. Les composants réels présentent une résistance et des effets parasites, notamment près de leur fréquence de résonance propre. Consultez la courbe d’impédance du fabricant pour choisir un composant réel.

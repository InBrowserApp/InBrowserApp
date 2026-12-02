## Créer un chronogramme de signaux numériques

Choisissez **Ajouter un signal** pour ajouter une ligne. Saisissez un nom court et une forme d’onde. Chaque caractère représente un intervalle de temps de même durée. Placez les signaux sur des lignes distinctes pour comparer leurs changements d’état sur le même axe temporel.

Utilisez **Charger un exemple** pour comparer les signaux d’horloge, de données et de contrôle des échanges. Modifiez un nom ou une forme d’onde pour voir le résultat dans l’aperçu. Choisissez **Annuler la modification** pour retrouver les signaux précédents après la suppression d’une ligne ou le chargement de l’exemple.

## Lire et modifier les états de la forme d’onde

- `0` correspond au niveau logique bas et `1` au niveau logique haut.
- `x` indique un état inconnu. Le chronogramme le représente par une zone ombrée.
- `z` indique un état de haute impédance. Le chronogramme le représente par une ligne en pointillés.
- `.` prolonge l’état précédent d’un intervalle. Un point en début de forme d’onde indique un état inconnu. Vous pouvez séparer les portions d’une forme d’onde par des espaces pour faciliter la lecture.

Dans l’exemple, `DATA` utilise `x.0.1...z.`. Le signal reste inconnu pendant deux intervalles, reste au niveau bas pendant deux intervalles, passe au niveau haut pendant quatre intervalles et termine en haute impédance pendant deux intervalles. Comparez-le à `CLK`, qui alterne entre niveau bas et niveau haut à chaque intervalle. Modifiez un caractère pour voir l’effet du déplacement d’une transition sur le chronogramme.

## Exporter un chronogramme pour la documentation

Choisissez **Télécharger le SVG** pour enregistrer un diagramme vectoriel à insérer dans un document, une présentation ou une note de conception. Choisissez **Télécharger le WaveJSON** pour enregistrer les noms des signaux et leurs suites d’états au format JSON pour WaveDrom. Les deux exports incluent les signaux dont la forme d’onde est valide et renseignée, avec les mêmes intervalles de temps que dans l’aperçu.

## Comment créer un diagramme de Sankey à partir d’un tableur ?

Copiez trois colonnes sans la ligne d’en-tête dans Excel ou Google Sheets et collez-les directement. Placez la source dans la première colonne, la destination dans la deuxième et la quantité dans la troisième. Gardez la même unité pour tous les flux, par exemple des euros par mois ou des kilowattheures par an.

Vous pouvez aussi saisir `Salaire [3200] Budget` pour affecter 3 200 de « Salaire » à « Budget ». Pour relier plusieurs flux à un même nœud, reprenez son nom à l’identique, majuscules et minuscules comprises. Les flux ayant la même source et la même destination s’additionnent.

## Que représente la largeur d’un flux ?

Plus la bande est large, plus la quantité est importante. Dans l’exemple, « Salaire » et « Missions » rapportent **4 000** au total. Le poste « Logement » reçoit 1 600 et le poste « Épargne » 800. La bande du logement est donc deux fois plus large. Les 1 600 restants se répartissent entre « Vie courante » et « Voyages ».

Le tableau soustrait les sorties des entrées. Un solde positif à un nœud intermédiaire indique qu’une partie du flux entrant n’a pas de destination. Si vous supprimez la ligne « Voyages », par exemple, il reste **500** à répartir dans « Budget ». Vérifiez s’il manque une ligne ou ajoutez une destination pour ce montant. Il est normal qu’une source n’ait que des sorties et qu’une destination finale n’ait que des entrées.

## Pourquoi le diagramme signale-t-il une boucle ?

Le diagramme suit les flux de gauche à droite. Un chemin qui revient à un nœud précédent forme une boucle. Si le même compte apparaît à plusieurs dates, donnez à chaque étape un nom distinct, par exemple « Solde de janvier » et « Solde de février ».

Vérifiez les quantités avant l’export. Choisissez le PNG pour un diaporama ou le SVG pour un rapport où le diagramme sera imprimé à différentes tailles. Les deux fichiers contiennent le diagramme complet, quel que soit le niveau de zoom de l’aperçu.

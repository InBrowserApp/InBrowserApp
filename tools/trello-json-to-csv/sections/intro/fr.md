## Exporter un tableau Trello en CSV

Ouvrez le menu du tableau dans Trello, choisissez **Imprimer, exporter et partager**, puis exportez le JSON. Enregistrez le fichier et ouvrez-le ici. Vérifiez l’aperçu et téléchargez le CSV. Si vous avez un ZIP d’espace de travail, extrayez d’abord le JSON d’un tableau.

Le [guide d’export Trello](https://support.atlassian.com/trello/docs/exporting-data-from-trello/) explique que les membres d’un tableau peuvent exporter le JSON. L’export CSV intégré nécessite un espace de travail Premium. Ce convertisseur lit le fichier localement sans se connecter à votre compte.

## Contenu de chaque ligne

Chaque ligne représente une carte dans l’ordre du fichier. Par exemple, une carte attribuée à Ana et Sam dans la liste Révision reste sur une seule ligne. Les noms des membres partagent une cellule, séparés par des points-virgules. Les listes et membres sont associés par ID. Un ID sans correspondance reste visible. Les étiquettes sans nom utilisent leur couleur si elle est disponible.

Le CSV utilise des en-têtes anglais. Il contient descriptions, ID des cartes, liens, dates de début et d’échéance, état d’achèvement de l’échéance et dernière activité. Les dates conservent leur fuseau horaire d’origine. Les cartes archivées sont incluses. Filtrez séparément `Card archived` et `List archived` pour exclure les cartes archivées et celles des listes archivées.

## Avant de partager le tableur

Les cartes sans nom utilisable sont ignorées. Les commentaires, pièces jointes, champs personnalisés et éléments de checklist sont exclus. Le CSV sert aux rapports et ne peut pas restaurer le tableau. Une apostrophe est ajoutée devant tout texte pouvant être interprété comme une formule.

Vérifiez les descriptions privées et noms des membres dans l’[éditeur CSV](../csv-editor/) ou [supprimez les colonnes sensibles](../csv-column-redactor/) avant de partager. Pour créer un classeur Excel, [convertissez le CSV en XLSX](../csv-to-xlsx-converter/).

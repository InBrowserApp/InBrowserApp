## Trouver les formules d’un classeur Excel

Choisissez un fichier XLSX ou XLSM pour lister les formules des cellules, y compris dans les feuilles masquées. Limitez la liste à une feuille ou recherchez du texte comme `SUM(`, `#REF!` ou une adresse de cellule. La recherche porte sur des fragments de formule ou d’adresse. Elle ne retrace pas les dépendances.

Par exemple, si un budget affiche `1500` en `B4`, vérifiez si la cellule contient `=SUM(B2:B3)`. Un total saisi manuellement n’apparaît pas dans la liste. Utilisez le [lecteur de feuilles de calcul](../xlsx-viewer/) pour examiner les cellules voisines ou [Comparer des classeurs Excel](../compare-excel-workbooks/) pour voir les changements entre versions.

## Copier une formule ou exporter les résultats

Copiez une formule avec son `=` initial. La coller dans un tableur peut l’exécuter : vérifiez-la d’abord. Le CSV inclut toutes les correspondances, même celles sous la liste visible. Il ajoute une apostrophe au début du texte de formule pour permettre son examen comme texte.

## Lire les résultats enregistrés

Le classeur reste dans votre navigateur. L’outil n’exécute pas les macros et ne recalcule pas les formules. Les résultats enregistrés peuvent être absents ou périmés. Pour les actualiser, recalculez et enregistrez le classeur dans Excel.

Les formules utilisent les noms de fonctions et séparateurs du fichier, qui peuvent différer de vos paramètres Excel. Les formules partagées sont reconstruites : vérifiez le texte entre guillemets comme `"Q1"` qui ressemble à une adresse de cellule. Les formules matricielles peuvent apparaître seulement dans la cellule de départ. La liste exclut les noms définis et les règles de mise en forme conditionnelle.

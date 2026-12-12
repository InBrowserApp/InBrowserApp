## Diviser un PDF en chapitres ou extraire des pages sélectionnées

Ouvrez un PDF et choisissez **Diviser par signets** pour séparer en chapitres un manuel, un rapport ou un livre muni de signets. Pour ne conserver que quelques pages, utilisez **Plages de pages** ou la grille de pages. Les deux méthodes fonctionnent localement dans votre navigateur.

## Comment diviser un PDF par signets

1. Sélectionnez **Diviser par signets**. Commencez par le niveau 1 pour les chapitres principaux. Si le PDF contient des signets imbriqués, le niveau 2 inclut les chapitres et leurs sous-sections.
2. Vérifiez les noms de fichiers et les plages de pages. Chaque fichier se termine juste avant le début du chapitre suivant. Les numéros au début des noms conservent l’ordre des pages, même si les titres se répètent.
3. Choisissez **Créer le ZIP**, puis **Télécharger le ZIP** pour enregistrer les PDF séparés.

Par exemple, si un rapport de 20 pages contient des signets de chapitres aux pages 3, 8 et 15, le ZIP contient les pages préliminaires 1–2 et trois chapitres aux pages 3–7, 8–14 et 15–20. Plusieurs signets sur une même page ne créent qu’une seule coupure. Un signet au milieu d’une page fait commencer le chapitre en haut de cette page.

Lors de la copie des pages, les liens directs vers des pages extérieures à chaque fichier obtenu sont supprimés. Une table des matières imprimée peut ne pas avoir de signets PDF. Les liens externes et les signets sans page de destination sont ignorés. Pour définir vos propres débuts de chapitres, ajoutez des signets dans l’[Éditeur de signets PDF](../pdf-bookmark-editor/) ou saisissez vous-même les plages.

## Fonctionnement des plages de pages

Utilisez des numéros de page séparés par des virgules et des plages inclusives.
`1-3,5,8-10` sélectionne les pages 1, 2, 3, 5, 8, 9 et 10. Une page ne peut
apparaître qu’une seule fois dans l’expression, et les plages décroissantes
comme `7-4` sont refusées afin que l’ordre de sortie reste clair et prévisible.

Pour un PDF de sortie unique, les pages sélectionnées sont copiées dans un
nouveau document, dans l’ordre indiqué par l’expression de plage. Pour plusieurs
PDF de sortie, « un fichier par plage » garde chaque segment saisi ensemble,
tandis que « un fichier par page » crée un PDF distinct pour chaque page
sélectionnée.

## Notes de confidentialité

Le PDF est traité localement dans votre navigateur et n’est pas téléversé par
cet outil. Les liens de téléchargement générés sont des URL d’objet temporaires
qui n’existent que dans l’onglet actuel. Vérifiez les fichiers obtenus avant de
les partager, car les pages copiées peuvent encore contenir des métadonnées
intégrées, des annotations, des valeurs de formulaire ou du contenu masqué du
document d’origine.

## Limites

Les PDF chiffrés, protégés par mot de passe ou endommagés peuvent ne pas
s’ouvrir dans la bibliothèque PDF côté navigateur. Ce séparateur copie des pages
dans de nouveaux PDF, mais ce n’est pas un outil de caviardage visuel et il ne
garantit pas la suppression de toutes les métadonnées du document. Pour le
caviardage juridique, la réparation de l’accessibilité ou l’optimisation
avancée, utilisez un éditeur PDF dédié après le découpage.

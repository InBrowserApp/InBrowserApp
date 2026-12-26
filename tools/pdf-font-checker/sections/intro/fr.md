## Comment vérifier si les polices sont incorporées dans un PDF

Choisissez un PDF pour afficher ses ressources de police. Examinez d’abord les entrées **Non incorporée**. Si votre imprimeur exige des polices incorporées, ouvrez le document source, choisissez une police qui autorise l’incorporation et exportez à nouveau le PDF en activant cette option. Vérifiez le nouveau fichier avant de l’envoyer.

Recherchez un nom de police pour filtrer le rapport. La copie comprend tous les résultats, même ceux qui ne sont pas visibles dans la liste. La numérotation commence à 1, couverture comprise. Des ressources de police distinctes peuvent avoir le même nom et des états d’incorporation différents.

## Que signifient les détails des polices ?

- **Incorporée** signifie que le PDF contient un flux de programme de police ou, pour une police Type 3, des définitions de glyphes. Cela ne garantit pas que chaque glyphe fonctionne. Même une police standard comme Helvetica peut être remplacée si elle n’est pas incorporée.
- Un **préfixe de sous-ensemble** comme `ABCDEF+` dans `ABCDEF+MyFont` indique que l’export n’a probablement inclus que certains glyphes. Un sous-ensemble peut être incorporé. Son nom seul ne prouve pas quels glyphes sont présents.
- **ToUnicode** désigne une table explicite reliant les codes de caractères au texte Unicode. Sans elle, la copie peut fonctionner grâce à d’autres encodages. Essayez d’[extraire le texte](../pdf-text-extractor/) pour vérifier le résultat.

## Pourquoi la liste peut-elle différer de la page imprimée ?

L’outil parcourt les ressources des pages et les XObjects Form imbriqués. Une ressource partagée peut être listée sur des pages où elle n’est jamais dessinée. Il ne recherche pas dans les apparences d’annotations ni dans les motifs. Les pages numérisées et les lettres vectorisées peuvent ne contenir aucune ressource de police.

Utilisez le [vérificateur de fond perdu PDF](../pdf-bleed-checker/) pour les dimensions de coupe ou [validez le PDF/A](../validate-pdfa/) pour les exigences d’archivage. Une liste de polices ne suffit pas à confirmer l’aptitude à l’impression ou la conformité.

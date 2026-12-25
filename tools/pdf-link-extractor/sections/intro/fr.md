## Extraire les liens d’un PDF

Choisissez un PDF pour voir les adresses web derrière les textes et images cliquables. Recherchez un domaine ou une partie de chemin pour filtrer la liste. Copiez une URL, toutes les correspondances à raison d’une adresse par ligne, ou téléchargez les URL et leurs pages en CSV. La copie et l’export incluent les résultats au-delà des lignes visibles.

Un rapport peut lier les mots « Lire l’étude » aux pages 2 et 7 à `https://example.org/study`. L’extracteur affiche cette adresse une fois avec les deux pages. Les pages sont comptées à partir de 1 dans l’ordre du fichier, couverture comprise. Les numéros imprimés peuvent différer.

## Quels liens apparaissent dans la liste ?

L’outil lit les destinations HTTP et HTTPS des annotations de lien PDF. Le lecteur peut normaliser les adresses, par exemple en ajoutant une barre finale à un domaine. Les chaînes de requête et fragments différents comme `#results` restent distincts. Les sauts internes, signets, liens e-mail et numéros de téléphone sont exclus.

Certains lecteurs rendent automatiquement cliquables les adresses imprimées. Si le PDF ne contient que le texte, utilisez [Extraire le texte PDF](../pdf-text-extractor/) puis [Extraire les URL du texte](../url-extractor/). Un scan sans couche de texte peut nécessiter d’abord l’[OCR PDF](../pdf-ocr/).

## Vérifier les destinations avant de partager

Comparez les adresses aux libellés visibles avant de publier une brochure ou d’envoyer un rapport. Le PDF reste dans votre navigateur. L’outil affiche les liens comme texte sans les ouvrir ni vérifier leur fonctionnement. Vérifiez les domaines inconnus et retirez les jetons d’accès privés des listes partagées.

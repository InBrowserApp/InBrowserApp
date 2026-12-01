## Examiner un fichier de modèle Safetensors

Ouvrez ou déposez un fichier local `.safetensors` pour voir les tenseurs qu’il contient. Vous pouvez examiner un checkpoint, un adaptateur LoRA ou une partie d’un modèle réparti sur plusieurs fichiers. Utilisez le fichier d’exemple pour essayer la visionneuse. Votre navigateur lit le préfixe de longueur et l’en-tête JSON. Il peut ainsi examiner un fichier de plusieurs gigaoctets sans charger en mémoire ni envoyer les poids du modèle.

## Trouver les noms, dimensions et types de données des tenseurs

Recherchez le nom d’une couche ou d’un paramètre, comme `encoder` ou `weight`. Chaque ligne affiche les dimensions déclarées, le type de données et le nombre d’octets occupés par le tenseur. Par exemple, `[768, 768]` décrit une matrice, `F16` désigne un nombre à virgule flottante sur 16 bits et `BF16` désigne le format bfloat16. Utilisez ces informations pour comparer des couches ou vérifier si un checkpoint contient les noms et dimensions de tenseurs attendus.

## Lire les métadonnées des checkpoints et des adaptateurs LoRA

Safetensors peut stocker des champs de texte personnalisés dans l’en-tête. Selon l’outil d’exportation, ces champs peuvent indiquer les paramètres d’entraînement, la bibliothèque utilisée pour écrire le fichier ou le format des poids. Copiez les métadonnées au format JSON pour les conserver avec vos notes. Ouvrez chaque partie du modèle séparément pour voir les tenseurs et les champs qu’elle contient.

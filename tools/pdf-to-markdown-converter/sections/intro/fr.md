## Comment convertir un PDF en Markdown

Ouvrez un PDF contenant du texte sélectionnable. Le convertisseur lit les pages sur votre appareil et affiche le code Markdown. Vérifiez les titres et les listes, puis copiez le résultat dans vos notes ou téléchargez un fichier `.md` en UTF-8. Vous pouvez vérifier le formatage dans l’[aperçu Markdown](../markdown-previewer/).

## Conserver les références de page dans vos notes

Activez les numéros de page pour insérer des commentaires comme `<!-- page: 3 -->` avant chaque page. Ils permettent de retrouver une citation dans le document d’origine et restent masqués dans la plupart des rendus Markdown. Désactivez l’option pour obtenir des notes continues. Ce réglage modifie l’aperçu, le texte copié et le fichier téléchargé.

## Quels PDF donnent les meilleurs résultats ?

Les rapports, supports et articles à une seule colonne avec une couche de texte fonctionnent le mieux. Le convertisseur déduit les titres de la taille des caractères, rejoint les lignes coupées et reconnaît les listes simples à puces ou numérotées. Il échappe la ponctuation Markdown dans le code pour que les crochets et astérisques littéraux restent lisibles.

Les colonnes peuvent s’entremêler, les cellules de tableaux se rejoindre et les en-têtes ou pieds de page se répéter. Comparez-les à l’original. Pour obtenir des lignes et colonnes modifiables, essayez [Extraire les tableaux d’un PDF](../extract-pdf-tables/). Les images, graphiques, fichiers incorporés et styles visuels sont omis.

## Que faire si une page manque ?

Une numérisation peut contenir uniquement une image. Les pages sans texte principal extractible sont signalées. Utilisez [OCR PDF](../pdf-ocr/) pour ajouter d’abord une couche de texte consultable, puis ouvrez ici le PDF obtenu. Pour obtenir du texte brut sans syntaxe Markdown, utilisez l’[extracteur de texte PDF](../pdf-text-extractor/).

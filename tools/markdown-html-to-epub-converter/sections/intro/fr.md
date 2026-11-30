## Transformer un manuscrit Markdown ou HTML en livre numérique

Collez un brouillon Markdown ou HTML, ou ouvrez un fichier `.md`, `.markdown`, `.html` ou `.htm` encodé en UTF-8. Indiquez le titre, l’auteur et la langue du livre si vous le souhaitez. Sélectionnez **Convertir en EPUB**, puis téléchargez le livre. Votre manuscrit reste sur votre appareil tout au long de la conversion.

## Structurer les chapitres et renseigner les métadonnées

Parmi les titres qui figurent dans la structure principale du manuscrit, ceux du niveau hiérarchique le plus élevé ouvrent chacun un chapitre. Par exemple, deux titres Markdown précédés de `#` forment deux chapitres. Les sous-titres précédés de `##` restent dans ces chapitres. Le texte qui précède le premier titre de chapitre est conservé. L’EPUB contient une table des matières pour accéder directement à chaque chapitre.

Si vous laissez le champ du titre vide, le convertisseur reprend le titre HTML ou le premier titre du document. Pour la langue du livre, saisissez une balise telle que `en` ou `zh-CN`. Un document HTML peut aussi indiquer sa langue dans l’attribut `lang`.

## Quels éléments sont conservés dans l’EPUB ?

L’EPUB utilise une mise en page adaptable qui tient compte de la taille de l’écran et des caractères. Il conserve les mises en forme courantes, les listes, les tableaux, les blocs de code, les liens vers les titres existants et les images incorporées prises en charge. Les images liées sur le disque ou sur le Web, les styles personnalisés, les scripts et les contenus multimédias sont écartés. Lorsqu’une image est omise, son texte de remplacement est conservé s’il existe.

Ouvrez le livre dans le [Lecteur EPUB](/fr/tools/epub-reader/) pour vérifier l’ordre des chapitres et la mise en page. Utilisez le [Validateur EPUB](/fr/tools/epub-validator/) pour vérifier la structure du livre avant de le partager.

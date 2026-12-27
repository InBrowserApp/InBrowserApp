## Comment ouvrir un fichier RIS dans Excel ?

Exportez vos références depuis une base bibliographique ou un logiciel comme Zotero ou EndNote. Choisissez le format RIS et incluez les résumés et les mots-clés utiles à la sélection. Déposez le fichier UTF-8 ici, vérifiez l’aperçu et téléchargez le CSV. Dans Excel ou Google Sheets, choisissez la virgule comme séparateur. Importez les identifiants et les dates en tant que texte pour conserver les zéros initiaux et les dates d’origine.

Chaque référence occupe une ligne, doublons compris. La conversion est locale et ne recherche pas les métadonnées manquantes. La taille du fichier est limitée à 10 Mio et le tableau à un million de cellules.

## Que signifient les en-têtes de colonnes ?

Les en-têtes reprennent les balises RIS de deux caractères. Chaque notice commence par `TY` (type) et se termine par `ER`, qui ne crée pas de colonne. Les balises courantes sont `TI` pour le titre, `AU` pour l’auteur, `PY` pour la date de publication, `DO` pour le DOI, `AB` pour le résumé et `KW` pour les mots-clés.

Deux lignes `AU` contenant **Lee, Kim** et **Costa, Ana** donnent une seule cellule **Lee, Kim | Costa, Ana**. Les lignes de continuation sont reliées par des espaces. Les valeurs absentes restent vides. Les balises `TI` et `T1` conservent des colonnes distinctes même si l’aperçu les présente toutes deux comme des titres. Une apostrophe protège le texte susceptible d’être interprété comme une formule.

## Préparer une revue de littérature

Triez les références par année ou ajoutez des colonnes pour les décisions d’inclusion et les notes. Conservez le fichier RIS d’origine. Pour obtenir du BibTeX ou des citations mises en forme, utilisez le [convertisseur bibliographique](/fr/tools/bibliography-converter/). Pour repérer les DOI en double, consultez [l’outil de dédoublonnage CSV](/fr/tools/csv-duplicate-remover/).

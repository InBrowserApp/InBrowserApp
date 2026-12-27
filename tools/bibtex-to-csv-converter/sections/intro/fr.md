## Ouvrir un fichier BibTeX dans Excel ou Google Sheets

Exportez votre bibliothèque Zotero ou JabRef dans un fichier `.bib` en UTF-8, ou utilisez la bibliographie d’un projet LaTeX. Déposez le fichier ici, vérifiez l’aperçu et téléchargez le CSV. Importez-le avec une virgule comme séparateur. Définissez les colonnes d’identifiants comme texte pour conserver les zéros initiaux.

Chaque entrée devient une ligne dans l’ordre d’origine. Les clés de citation répétées restent sur des lignes distinctes. Le convertisseur fonctionne dans le navigateur et accepte les fichiers jusqu’à 10 MiB et les tableaux jusqu’à un million de cellules.

## Que deviennent les champs BibTeX ?

Pour une entrée commençant par `@article{parks2024,`, les deux premières colonnes sont `citation_key` avec la valeur `parks2024` et `entry_type` avec la valeur `article`. Les noms de champ deviennent des en-têtes de colonne en minuscules. Un champ comme `author = {Lee, Kim and Costa, Ana}` devient une cellule contenant **Lee, Kim and Costa, Ana**. Les champs absents restent vides.

Les accolades ou guillemets extérieurs des valeurs simples sont supprimés. Les accolades internes, commandes LaTeX, noms de macros et expressions liées par `#` restent du texte. Le convertisseur ignore les commentaires, les définitions `@string` et les blocs `@preamble`. Il ne développe pas les macros et n’hérite pas des champs d’autres entrées. Une apostrophe initiale protège le texte qu’un tableur pourrait interpréter comme une formule.

## Examiner les références pour une revue de littérature

Filtrez par année ou mots-clés, ajoutez une colonne pour les décisions de sélection et utilisez le [suppresseur de doublons CSV](../csv-duplicate-remover/) pour vérifier les DOI répétés. Vérifiez les notes et les chemins des pièces jointes avant le partage. Conservez la bibliographie d’origine pour les citations.

Pour les exports RIS, utilisez le [convertisseur RIS vers CSV](../ris-to-csv-converter/). Pour créer une liste de références mise en forme, utilisez le [convertisseur de bibliographie](../bibliography-converter/).

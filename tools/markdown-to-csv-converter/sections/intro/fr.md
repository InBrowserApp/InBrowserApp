## Comment convertir un tableau Markdown en CSV ?

Collez le texte Markdown d’origine d’un README, d’une note ou d’une réponse dans un chat. Vous pouvez aussi ouvrir un fichier `.md` en UTF-8. Si le document contient plusieurs tableaux, choisissez celui qui vous intéresse grâce aux en-têtes de colonnes. L’aperçu affiche jusqu’à 10 lignes. La copie et le téléchargement incluent tout le tableau sélectionné, en-tête compris.

Ce tableau comporte deux colonnes. En Markdown, les deux-points alignent les quantités à droite.

```markdown
| Article   | Quantité |
| --------- | -------: |
| Thé, vert |        2 |
| Café      |        3 |
```

Le CSV omet la ligne d’alignement. La virgule du premier article reste dans le champ entre guillemets.

```csv
"Article","Quantité"
"Thé, vert","2"
"Café","3"
```

## Pourquoi un tableau manque-t-il ou contient-il des colonnes en trop ?

Utilisez la syntaxe de GitHub avec des barres verticales, une ligne d’en-tête et une ligne de séparation correspondante. Laissez une ligne vide avant et après le tableau pour l’isoler du texte. Les tableaux placés dans des blocs de code servent d’exemples. Retirez les accents graves qui délimitent le bloc pour convertir le tableau. Si vous avez copié un tableau tel qu’il s’affiche sur une page web, utilisez le [convertisseur de tableau HTML en CSV](/fr/tools/html-to-csv-converter/).

Écrivez `A \| B` pour conserver une barre verticale dans une cellule. Faites-la précéder d’une barre oblique inverse, même dans du code en ligne. Le convertisseur conserve le texte des liens et du code en ligne, supprime les marques d’emphase et double les guillemets dans les champs CSV.

## Ouvrir le fichier dans un tableur

Le fichier téléchargé contient une marque d’ordre des octets (BOM) UTF-8 pour faciliter la lecture des caractères accentués et des autres alphabets. Une apostrophe précède les valeurs qui ressemblent à des formules. Importez les identifiants comme texte pour conserver les zéros initiaux. Utilisez l’[éditeur CSV](/fr/tools/csv-editor/) pour modifier les valeurs ou l’[éditeur de tableaux Markdown](/fr/tools/markdown-table-editor/) pour la conversion inverse.

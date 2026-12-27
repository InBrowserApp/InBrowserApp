## Comment convertir un CSV ou des cellules Excel en tableau LaTeX ?

Collez du CSV ou des cellules d’Excel ou de Google Sheets, ou ouvrez un fichier CSV ou TSV en UTF-8. L’outil reconnaît les virgules, tabulations, points-virgules et barres verticales. Si le nombre de colonnes est incorrect, choisissez le séparateur. Pour un classeur entier, [exportez d’abord une feuille en CSV](../spreadsheet-data-export/).

L’alignement s’applique à toutes les colonnes. Avec les en-têtes, la première ligne passe en gras et un trait apparaît dessous. Collez le résultat dans le corps du document ou enregistrez-le sous `table.tex` et insérez-le avec `\input{table.tex}`. Le fichier contient uniquement le fragment `tabular`. Pour une légende ou une numérotation, placez-le dans un environnement `table`.

## Que deviennent les caractères spéciaux ?

La ligne de données `"Research & development",25%` devient `Research \& development & 25\% \\`. La première esperluette s’imprime, la seconde sépare les colonnes. Les guillemets qui délimitent les champs disparaissent à la lecture. Une valeur comme `0012` conserve ses zéros initiaux.

Le dollar, le tiret bas et la barre oblique inverse sont traités comme du texte. Les sauts de ligne entre guillemets deviennent des espaces. Ajoutez vos formules après la conversion. Pour plusieurs langues, utilisez par exemple XeLaTeX avec des polices adaptées aux caractères employés.

## Traits classiques ou booktabs ?

Par défaut, `\hline` suffit sans extension supplémentaire. Pour retrouver les espacements plus larges et les différentes épaisseurs de trait des articles scientifiques, activez **booktabs** et ajoutez `\usepackage{booktabs}` avant `\begin{document}`. Le code utilise `\toprule` en haut, `\midrule` sous les en-têtes et `\bottomrule` en bas.

Les cellules longues ne passent pas automatiquement à la ligne et le tableau ne se répartit pas sur plusieurs pages. Retirez les colonnes inutiles dans l’[éditeur CSV](../csv-editor/) et vérifiez le rendu dans votre document ou dans l’[aperçu LaTeX](../latex-previewer/).

## Comment ouvrir un fichier NPY ou NPZ en ligne

Sélectionnez ou déposez un fichier NumPy `.npy` ou `.npz`. Un fichier NPY contient un seul tableau. Un fichier NPZ est une archive ZIP de tableaux NPY. Utilisez le sélecteur pour passer d’un tableau nommé à l’autre dans un fichier NPZ, y compris dans les archives créées avec `numpy.savez_compressed`.

## Vérifier les dimensions, le type de données et les valeurs d’un tableau

Les dimensions (`shape`) donnent la longueur de chaque axe. Par exemple, `[6, 4]` signifie six lignes et quatre colonnes. Le type de données (`dtype`) s’affiche tel qu’il est enregistré dans le fichier. Consultez l’aperçu pour vérifier quelques valeurs. Les indices commencent à zéro et les valeurs suivent l’ordre de stockage indiqué, C par lignes ou Fortran par colonnes.

## Formats et types de données pris en charge

La visionneuse lit les versions 1, 2 et 3 du format NPY et affiche un aperçu des entiers standard, des nombres à virgule flottante, des nombres complexes, des booléens et du texte de longueur fixe. Les en-têtes des tableaux fournissent aussi les métadonnées des tableaux structurés et des tableaux d’objets Python. L’aperçu s’affiche localement et utilise une portion limitée du tableau sélectionné. Les objets Python sérialisés avec pickle ne sont pas ouverts.

[Spécification du format NumPy NPY](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html) · [Documentation des archives NumPy NPZ](https://numpy.org/doc/stable/reference/generated/numpy.savez.html)

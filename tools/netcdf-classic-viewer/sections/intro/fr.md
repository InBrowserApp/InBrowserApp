## Ouvrir un fichier NetCDF Classic

Choisissez **Ouvrir un fichier NetCDF** ou déposez un fichier `.nc` dans la visionneuse. CDF-1 et CDF-2 sont des formats courants pour les données scientifiques sur grille, notamment météorologiques et océanographiques. Utilisez **Essayer un exemple** pour explorer un petit ensemble d’observations océaniques. La visionneuse lit l’en-tête et de courts aperçus des valeurs localement dans votre navigateur.

## Examiner les variables, dimensions et attributs

Dans **Variables**, choisissez une variable pour voir son type de données, l’ordre de ses dimensions, sa forme et ses attributs. Les unités et les descriptions sont souvent stockées sous forme d’attributs. Dans **Dimensions**, consultez la longueur de chaque dimension et repérez une dimension illimitée, comme un axe temporel qui peut s’allonger à mesure que des observations sont ajoutées. Ouvrez **Attributs globaux** pour consulter les informations sur l’ensemble du fichier, comme son titre, sa source et ses conventions.

## Interpréter les valeurs stockées

**Valeurs stockées** présente un échantillon du début d’une variable, dans l’ordre du fichier. Les valeurs apparaissent telles qu’elles sont stockées. Pour une variable compactée, ses attributs peuvent décrire comment interpréter les nombres stockés à l’aide de `scale_factor`, `add_offset` et `_FillValue`. Cette visionneuse lit les encodages CDF-1 et CDF-2 de NetCDF Classic. NetCDF-4 et CDF-5 utilisent d’autres encodages.

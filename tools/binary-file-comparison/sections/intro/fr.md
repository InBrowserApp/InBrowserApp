## Comment comparer deux fichiers binaires

Sélectionnez les deux fichiers et cliquez sur **Comparer les fichiers**. Vous pouvez utiliser des archives, des images de firmware, des données exportées et d’autres fichiers. L’outil lit par blocs les positions correspondantes et compte toutes les différences. Les deux fichiers sont lus dans votre navigateur et restent sur votre appareil.

## Lire les décalages et les octets hexadécimaux

Le décalage commence à zéro au début de chaque fichier. Par exemple, `0x00000010` est le décalage 16, soit le dix-septième octet. Si la même position contient `7F` dans le premier fichier et `80` dans le second, cela représente une position d’octet différente. Le tableau affiche dans l’ordre jusqu’aux 64 premières différences ; le total comprend toutes les positions différentes.

## Comparer des fichiers de longueurs différentes

Lorsqu’un fichier est plus court, le tableau affiche **Fin de fichier** aux positions qu’il n’atteint pas. Si un fichier de 100 octets est identique aux 100 premiers octets d’un fichier de 104 octets, la première différence est au décalage 100 et le total est de quatre différences. La comparaison utilise les mêmes décalages : l’insertion d’un octet peut décaler la suite d’un fichier et entraîner de nombreuses différences ultérieures.

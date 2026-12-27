## Comment créer un diagramme en violon à partir d’un tableur ?

Placez chaque groupe dans une colonne distincte. Vous pouvez par exemple comparer les délais de livraison de trois itinéraires, tous mesurés en minutes. Les observations d’une même ligne n’ont pas besoin d’être appariées. Pour les échantillons plus courts, laissez les cellules restantes vides et conservez les séparateurs. Un zéro compte comme une observation.

Collez les colonnes et cochez l’option des noms de groupes si vous avez inclus un en-tête. Utilisez le séparateur décimal de la langue de la page, soit la virgule en français. Pour un CSV délimité par des virgules, sélectionnez explicitement « Virgule ». Si les nombres contiennent des virgules décimales, séparez les colonnes par des tabulations ou des points-virgules.

## Comment interpréter la forme du violon ?

Les deux côtés représentent en miroir une estimation lissée de la densité. Les zones larges indiquent une plus forte concentration de valeurs à ce niveau. L’échelle verticale est commune à tous les groupes. La largeur maximale est normalisée séparément pour chaque courbe. Pour comparer les effectifs, consultez les nombres sous les groupes.

Le point blanc indique la médiane. La barre sombre va du premier au troisième quartile. Comme dans le [générateur de boîtes à moustaches](../box-plot-maker/), les quartiles sont calculés par interpolation linéaire entre les observations triées. Pour les valeurs 1, 2, 3 et 4, la médiane vaut 2,5 et les premier et troisième quartiles valent 1,75 et 3,25.

## Quel degré de lissage choisir ?

Chaque observation contribue à l’estimation par un noyau gaussien. Par défaut, la règle de Scott s’applique à chaque groupe. La largeur de bande correspond à l’écart-type de l’échantillon de la colonne divisé par la racine cinquième de son effectif. Les courbes s’arrêtent au minimum et au maximum observés.

Divisez la largeur de bande par deux pour faire ressortir les détails ou doublez-la pour atténuer les petites bosses. Un pic qui disparaît au moindre réglage peut être un effet du lissage. Pour les petits échantillons, affichez les observations individuelles. Si toutes les valeurs d’un groupe sont identiques, seul un repère apparaît.

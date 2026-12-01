## Créer un lien de campagne avec des paramètres UTM

Collez l’URL de destination et renseignez les paramètres de la campagne. Choisissez **Copier l’URL** pour ajouter le lien obtenu à une newsletter, une annonce ou une publication sur les réseaux sociaux. Choisissez **Ouvrir l’exemple** pour voir un lien qui contient déjà un paramètre de requête et un fragment d’URL.

## Choisir les paramètres de campagne

Google Analytics recommande `utm_source` pour indiquer la provenance de la visite, `utm_medium` pour le support et `utm_campaign` pour le nom de la campagne. Pour une newsletter, vous pourriez utiliser `newsletter`, `email` et `spring_launch`. Ajoutez un ID de campagne ou une plateforme source si vous les utilisez dans vos rapports. Utilisez `utm_term` pour un mot-clé payant et `utm_content` pour distinguer des liens ou des variantes d’une annonce. [Guide Google Analytics sur les URL de campagne](https://support.google.com/analytics/answer/10917952)

## Conserver les paramètres de requête et les fragments existants

Le générateur remplace un paramètre UTM lorsque vous remplissez le champ correspondant. Un champ vide conserve le paramètre existant. Par exemple, pour une URL qui se termine par `?category=shoes#featured`, le générateur conserve la catégorie et le fragment tout en ajoutant les paramètres de campagne. Les espaces et les caractères hors ASCII sont encodés dans le lien obtenu.

## Garder des noms de campagne cohérents

Analytics peut traiter `Newsletter` et `newsletter` comme deux valeurs distinctes. Utilisez la même orthographe et la même casse dans tous vos liens. Pour comparer différents emplacements au sein d’une même campagne, conservez le nom de campagne et faites varier le contenu, par exemple avec `header_button` et `footer_link`.

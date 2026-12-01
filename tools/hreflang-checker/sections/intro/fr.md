## Vérifier du HTML ou un sitemap XML

Collez l’en-tête HTML de la page ou ouvrez un fichier HTML local pour examiner les liens vers ses variantes. Saisissez l’URL de la page publiée si le HTML ne contient pas d’URL canonique absolue. Choisissez **Sitemap XML** pour vérifier les annotations `xhtml:link` d’un sitemap. L’outil analyse le code source fourni dans votre navigateur.

## Lire les codes de langue et les URL des variantes

Utilisez un code de langue pris en charge, comme `en`, en ajoutant si nécessaire un code de système d’écriture ou de région, comme dans `zh-Hans` ou `en-GB`. Utilisez `x-default` pour indiquer une page par défaut facultative. Chaque lien vers une variante doit contenir une URL absolue. Si le même code de langue figure plusieurs fois sur une page, la variante voulue peut être difficile à déterminer.

## Vérifier les auto-références et les liens retour

Une page avec des liens hreflang doit aussi comporter un lien vers elle-même. Si la variante figure dans le sitemap fourni, l’outil peut vérifier qu’elle renvoie à la page source. **Lien retour non vérifié** signifie que le code fourni ne suffit pas à vérifier ce lien. Fournissez un sitemap contenant les deux pages pour les comparer en une seule vérification.

## Examiner les résultats avant de publier

Commencez par les pages qui présentent des problèmes. Corrigez le HTML ou le sitemap source, puis vérifiez à nouveau le balisage. Assurez-vous que chaque variante renvoie à la version linguistique publiée que vous souhaitez indiquer. [Guide Google Search Central sur les versions localisées](https://developers.google.com/search/docs/specialty/international/localized-versions)

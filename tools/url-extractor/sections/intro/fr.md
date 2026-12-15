## Comment extraire les liens d’un texte ?

Collez une conversation, une newsletter ou des notes en Markdown dans **Texte source**. L’extracteur d’URL affiche les adresses web dans leur ordre d’apparition, à raison d’une adresse par ligne. Il fonctionne dans votre navigateur sans ouvrir les liens. Modifiez le texte pour voir la liste se mettre à jour aussitôt.

Par exemple, `Consultez [le guide](https://example.org/guide).` donne `https://example.org/guide`. Si cette adresse apparaît une deuxième fois, elle compte pour une occurrence de plus. Lorsque l’option **Supprimer les doublons** est activée, seule la première occurrence figure dans la liste. Désactivez-la pour conserver les répétitions, par exemple pour vérifier combien de fois une source est citée.

## Quelles adresses figurent dans la liste ?

L’extracteur recherche les adresses qui commencent par `http://`, `https://` ou `www.`. Il ignore les adresses e-mail, les chemins relatifs comme `/guide` et les noms de domaine sans préfixe comme `example.org`. Lorsque vous copiez du texte depuis une page web, pensez à inclure les adresses elles-mêmes. Le libellé d’un lien, comme « En savoir plus », ne contient à lui seul aucune URL à extraire.

L’extracteur écarte généralement la ponctuation qui entoure le lien ainsi que les parenthèses et crochets fermants sans signe ouvrant correspondant. Il conserve les parenthèses qui font partie de l’adresse, comme dans `https://example.org/wiki/Paris_(Texas)`. Dans un texte brut, la fin d’une URL peut être ambiguë. Si le point ou le point d’interrogation final fait partie de l’adresse, comparez-la au texte source avant d’utiliser la liste.

## Copier les liens ou enregistrer un fichier texte

Cliquez sur **Copier** pour placer la liste affichée dans le presse-papiers et la coller dans un tableur ou un document. Le bouton **Télécharger TXT** enregistre la même liste dans un fichier texte encodé en UTF-8. Le texte source reste intact dans les deux cas.

L’extracteur conserve les adresses telles qu’elles sont écrites, y compris les paramètres de requête et les fragments. Par exemple, `www.example.org/news?id=7#today` conserve l’identifiant de l’article et la section. Une différence de casse, de paramètres ou de barre oblique finale suffit à distinguer deux liens.

Pour retirer les paramètres de campagne des liens commençant par `http://` ou `https://`, utilisez l’outil [Supprimer les paramètres de suivi des URL](/fr/tools/url-tracking-cleaner/). Les adresses qui commencent par `www.` restent inchangées. Pour examiner une URL complète, ouvrez l’[Analyseur et Constructeur d'URL](/fr/tools/url-parser-builder/).

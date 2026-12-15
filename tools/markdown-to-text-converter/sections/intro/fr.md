## Comment convertir du Markdown en texte brut ?

Collez vos notes en Markdown ou choisissez **Ouvrir** pour lire un fichier `.md` sur votre appareil. Le texte brut se met à jour au fil de vos modifications. Cliquez sur **Copier** pour coller le résultat dans un e-mail, un formulaire ou une application de synthèse vocale. Le bouton **Télécharger TXT** enregistre le même texte en UTF-8. La conversion se fait dans votre navigateur et le fichier d’origine reste intact.

Par exemple, `# Programme de la sortie` devient `Programme de la sortie` sur une ligne à part, et `Rendez-vous **vendredi**` devient `Rendez-vous vendredi`. Une tâche cochée comme `- [x] Réserver les billets` devient `☑ Réserver les billets`. Une tâche non cochée commence par `☐`.

## Comment conserver les adresses des liens ?

Par défaut, `[musée](https://example.org/map)` devient `musée`. Activez **Inclure les URL** pour obtenir `musée (https://example.org/map)`. Cette option fonctionne aussi pour les liens par référence dont l’adresse est définie ailleurs dans le document. Si le libellé du lien est l’URL elle-même, l’adresse n’apparaît qu’une fois. Pour les images, le convertisseur conserve le texte alternatif. Il ne télécharge aucune image et n’ouvre aucun lien.

## Que deviennent les listes, les tableaux et le code ?

Les paragraphes restent séparés. Le signe `>` en début de citation disparaît. Les listes conservent leurs puces ou leurs numéros et les éléments imbriqués sont mis en retrait. Dans un tableau Markdown, chaque ligne du tableau occupe une ligne de texte et les cellules sont séparées par des tabulations. Vous pouvez ainsi coller le résultat dans un tableur.

Le convertisseur retire les accents graves qui délimitent le code en ligne et les délimiteurs des blocs de code. Il conserve le code tel quel. Par exemple, dans un bloc de code, `**vendredi**` garde ses astérisques. Pour vérifier la mise en forme d’origine, ouvrez l’[Aperçu Markdown](/fr/tools/markdown-previewer/). Pour obtenir un document modifiable avec des styles de titre et des liens cliquables, utilisez le [Convertisseur Markdown en Word](/fr/tools/markdown-to-word-converter/).

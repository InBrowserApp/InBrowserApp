## Mettre en forme une notification d’application Slack

Collez le Markdown d’une note de version, d’un ticket ou d’un rapport. Copiez le texte mrkdwn pour un champ de l’API Slack qui l’accepte, ou choisissez **Section JSON** pour une seule section Block Kit. Ajoutez cet objet au tableau `blocks` de votre charge utile. Le convertisseur fonctionne localement. Il n’envoie aucun message et n’ouvre aucun lien.

Slack utilise différents formats selon le contexte. L’éditeur de message peut afficher la syntaxe de l’API telle quelle. Si votre application utilise déjà un [bloc Markdown](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/), celui-ci accepte directement le Markdown standard.

## Quels changements apporte mrkdwn ?

- `**Ready**` devient `*Ready*`. Les titres deviennent des lignes en gras, l’italique utilise des tirets bas et le texte barré utilise un tilde de chaque côté.
- `[Docs](https://example.org/guide)` devient `<https://example.org/guide|Docs>`. Les liens HTTP, HTTPS et mailto utilisent la syntaxe Slack. Les liens relatifs nécessitent une URL absolue pour être cliquables.
- Les listes utilisent des puces, des nombres ou des symboles de tâche. Les tableaux deviennent du texte brut dans un bloc de code. Les images utilisent leur texte alternatif et leur lien. Le HTML brut s’affiche sous forme de texte.

Le convertisseur échappe les caractères littéraux `&`, `<` et `>` afin qu’un texte comme `<@U123>` ne devienne pas une mention manuelle. Slack ne possède pas d’équivalent exact pour chaque fonctionnalité Markdown. Vérifiez les mises en forme imbriquées, les caractères de mise en forme littéraux et le code contenant des accents graves avant l’envoi.

## Quelle est la longueur maximale d’une section ?

Un [bloc section](https://docs.slack.dev/reference/block-kit/blocks/section-block/) accepte jusqu’à 3 000 caractères de texte. Le compteur mesure le mrkdwn converti, séquences d’échappement comprises, avant l’encodage JSON. L’option JSON définit `verbatim` sur `true` pour limiter l’analyse automatique. Consultez la [mise en forme du texte Slack](https://docs.slack.dev/messaging/formatting-message-text/) pour en savoir plus.

Pour un message plus long, découpez le Markdown aux limites des paragraphes. Utilisez le [convertisseur Markdown en texte](/fr/tools/markdown-to-text-converter/) pour obtenir du texte brut ou examinez la source dans l’[aperçu Markdown](/fr/tools/markdown-previewer/).

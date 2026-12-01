## Comment tester les boutons et les doubles-clics de la souris

Déplacez le pointeur dans la zone de test. Appuyez sur les boutons gauche, droit et central, puis relâchez-les. Essayez ensuite les boutons latéraux Précédent et Suivant si votre souris en possède. Chaque bouton s’allume tant qu’il est maintenu et enregistre un appui lorsqu’il est enfoncé. Double-cliquez avec le bouton principal pour vérifier si le navigateur reconnaît les deux appuis comme un double-clic.

## Comment tester la molette de défilement

Faites défiler vers le haut et vers le bas dans la zone de test. Utilisez une molette inclinable ou un geste à deux doigts sur un pavé tactile pour tester le défilement horizontal. Le dernier défilement indique les deux axes et l’unité signalée par votre navigateur : pixels, lignes ou pages selon votre appareil et ses paramètres.

## Comment vérifier le glissement et le déplacement du pointeur

Déplacez le pointeur en cercle ou tracez lentement une ligne pour examiner sa trace récente. Maintenez un bouton de la souris enfoncé, déplacez le pointeur, puis relâchez le bouton pour tester le glissement. La distance indique l’éloignement du pointeur par rapport au point de départ pendant ce glissement, en pixels CSS. Utilisez **Réinitialiser** pour effacer la trace et les compteurs avant une nouvelle comparaison.

## Estimer la fréquence d’interrogation de la souris

Sélectionnez **Mesurer la fréquence** et déplacez la souris en continu dans la zone de test pendant environ trois secondes. Le résultat indique la fréquence observée en hertz (Hz), c’est-à-dire en mises à jour par seconde. La mesure exclut les pauses prolongées entre les mouvements. **Réinitialiser** efface la fréquence et les autres mesures.

Le test utilise les mises à jour brutes du pointeur si elles sont disponibles. Sinon, il utilise les événements de déplacement du pointeur. Si le navigateur fournit le détail d’un événement regroupé, le test compte chaque échantillon séparément. La mesure reflète les mises à jour reçues par cette page. Le regroupement des événements par le navigateur, l’ordonnancement des tâches par le système d’exploitation et la fréquence de rafraîchissement de l’écran peuvent influer sur le résultat.

## Pourquoi un bouton n’est-il pas détecté ?

Le logiciel de la souris, les paramètres d’accessibilité, le système d’exploitation ou le navigateur peuvent réaffecter ou réserver certains boutons. La reconnaissance d’un double-clic dépend du délai configuré sur votre système. Le test reflète les événements reçus par cette page : si une commande se comporte de façon inattendue, comparez aussi les résultats avec une autre souris ou un autre navigateur. Vous pouvez vérifier d’autres périphériques avec le [Testeur de clavier](../keyboard-tester/) et le [Testeur de manette](../gamepad-tester/).

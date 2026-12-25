## Une version respecte-t-elle les contraintes d’une dépendance npm ?

Saisissez la plage de versions indiquée dans `package.json` pour une dépendance ou une dépendance homologue (peer dependency), sans les guillemets. Collez une version complète par ligne. Par exemple, `^1.2.3` accepte `1.2.3` et `1.10.0`, mais exclut `2.0.0`. Parmi ces trois versions, la version admise la plus élevée est `1.10.0`.

Le vérificateur utilise la bibliothèque node-semver de npm dans votre navigateur. Il vérifie uniquement les versions que vous saisissez, y compris les versions privées. Il ne consulte pas le registre et ne prédit pas quelle version sera installée à partir d’un fichier de verrouillage. La copie des versions admises conserve l’ordre de saisie et les éventuelles métadonnées de build. Si deux versions ont la même priorité, la première saisie l’emporte.

## Lire les plages avec accent circonflexe, tilde ou plusieurs conditions

- **Accent circonflexe** — Les composantes à droite du premier nombre non nul peuvent changer. Par exemple, `^0.2.3` accepte `0.2.9`, mais exclut `0.3.0`.
- **Tilde** — Lorsque la version mineure est précisée, les mises à jour correctives sont permises. La plage `~1.2.3` s’arrête avant `1.3.0`.
- **Espaces** — Les conditions séparées par des espaces doivent toutes être remplies. Pour `>=1.2.0 <2.0.0`, les deux comparaisons doivent être vraies. Pour accepter l’une ou l’autre de deux plages, utilisez `||`, comme dans `1.x || 3.x`.
- **Trait d’union** — Lorsque les deux bornes sont des versions complètes, la plage les inclut toutes les deux, comme dans `1.2.3 - 2.0.0`. Utilisez `*` pour vérifier toutes les versions stables.

## Pourquoi une préversion est-elle exclue ?

Par défaut, npm ignore les préversions. La plage `>=1.2.3-beta.1 <2.0.0` admet `1.2.3-beta.2`, mais exclut `1.3.0-beta.1` car sa version de base est différente. Dans une plage développée, une borne supérieure comme `<2.0.0-0` exclut même la toute première préversion de la version majeure suivante.

Les métadonnées de build comme `+build.7` n’influent pas sur l’ordre de priorité. Une étiquette comme `latest` ne désigne pas un numéro de version. Pour examiner un manifeste, ouvrez le [Formateur JSON](/fr/tools/json-formatter/). Pour comparer les dépendances de deux nomenclatures logicielles, utilisez le [Comparateur de SBOM](/fr/tools/sbom-diff/).

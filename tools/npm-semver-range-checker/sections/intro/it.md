## La versione soddisfa i requisiti di una dipendenza npm?

Inserisci l’intervallo specificato in `package.json` per una dipendenza o una peer dependency, senza le virgolette che lo racchiudono. Incolla una versione completa per riga. Ad esempio, `^1.2.3` ammette `1.2.3` e `1.10.0` ma esclude `2.0.0`. Tra queste tre versioni, la più alta ammessa è `1.10.0`.

Lo strumento usa la libreria node-semver di npm nel browser. Verifica solo le versioni che inserisci, comprese le build private. Non contatta il registro npm e non prevede quale versione verrà installata in base al lockfile. Quando copi le versioni ammesse, l’ordine originale e gli eventuali metadati di build restano invariati. A parità di precedenza, lo strumento sceglie la prima versione dell’elenco.

## Come leggere gli intervalli con accento circonflesso, tilde e più condizioni

- **Accento circonflesso** — Permette di modificare i numeri a destra del primo componente diverso da zero. Ad esempio, `^0.2.3` ammette `0.2.9` ma esclude `0.3.0`.
- **Tilde** — Consente aggiornamenti della componente patch quando è specificata la componente minor. L’intervallo `~1.2.3` si ferma prima di `1.3.0`.
- **Spazi** — Combinano più condizioni. Per rientrare nell’intervallo `>=1.2.0 <2.0.0`, una versione deve soddisfare entrambe le condizioni. Per indicare alternative usa `||`, come in `1.x || 3.x`.
- **Trattino** — Include entrambi gli estremi se sono versioni complete, come in `1.2.3 - 2.0.0`. Usa `*` per verificare tutte le versioni stabili.

## Perché una versione preliminare viene esclusa?

Di norma npm esclude le versioni preliminari. L’intervallo `>=1.2.3-beta.1 <2.0.0` ammette `1.2.3-beta.2` ma esclude `1.3.0-beta.1` perché la versione di base è diversa. Un limite superiore espanso come `<2.0.0-0` esclude anche la prima versione preliminare della successiva versione major.

I metadati di build come `+build.7` non influiscono sulla precedenza. Un tag come `latest` non è una versione. Per esaminare un file manifest, apri il [Formattatore JSON](/it/tools/json-formatter/). Per confrontare le dipendenze di due inventari software, usa [Confronto SBOM](/it/tools/sbom-diff/).

## Voldoet een versie aan de eisen van een npm-afhankelijkheid?

Neem het versiebereik van een dependency of peer dependency uit `package.json` over zonder de aanhalingstekens eromheen. Plak per regel één volledig versienummer. Binnen het bereik `^1.2.3` vallen bijvoorbeeld `1.2.3` en `1.10.0`, maar niet `2.0.0`. Van deze drie versies is `1.10.0` de hoogste die aan de voorwaarden voldoet.

De controle gebeurt in je browser met de bibliotheek node-semver van npm. De tool controleert alleen de versies die je invoert, ook als het om interne builds gaat. Hij maakt geen verbinding met het npm-register en voorspelt niet welke versie npm op basis van een lockfile zal installeren. Als je de passende versies kopieert, blijven de invoervolgorde en eventuele buildmetadata behouden. Hebben twee versies volgens SemVer dezelfde prioriteit, dan krijgt de eerst ingevoerde versie voorrang.

## Hoe lees je versiebereiken met een caret, tilde of meerdere voorwaarden?

- Een **caret** staat wijzigingen toe rechts van het eerste getal dat niet nul is. Het bereik `^0.2.3` laat bijvoorbeeld `0.2.9` toe, maar sluit `0.3.0` uit.
- Een **tilde** staat patchupdates toe als de minorversie is opgegeven. Het bereik `~1.2.3` loopt tot maar niet inclusief `1.3.0`.
- **Spaties** combineren voorwaarden. Bij `>=1.2.0 <2.0.0` moet de versie aan beide voorwaarden voldoen. Gebruik `||` voor alternatieven, zoals in `1.x || 3.x`.
- Een **koppelteken** geeft een bereik aan waarin beide volledig opgegeven grensversies meetellen, zoals in `1.2.3 - 2.0.0`. Gebruik `*` om alle stabiele versies te controleren.

## Waarom valt een prerelease buiten het bereik?

npm slaat prereleases doorgaans over. Het bereik `>=1.2.3-beta.1 <2.0.0` laat `1.2.3-beta.2` toe, maar sluit `1.3.0-beta.1` uit omdat de basisversie verschilt. Een uitgeschreven bovengrens zoals `<2.0.0-0` sluit zelfs de allereerste prerelease van de volgende majorversie uit.

Buildmetadata zoals `+build.7` hebben geen invloed op de versieprioriteit. Een tag zoals `latest` is geen versienummer. Bekijk een manifest met de [JSON-formatter](/nl/tools/json-formatter/). Gebruik de [SBOM-vergelijker](/nl/tools/sbom-diff/) om de afhankelijkheden in twee softwarestuklijsten te vergelijken.

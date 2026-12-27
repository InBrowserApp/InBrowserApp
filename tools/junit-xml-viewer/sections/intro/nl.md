## Een JUnit XML-rapport lezen

Download het XML-artefact van je CI-taak of kies een lokaal testrapport. Maven Surefire schrijft bijvoorbeeld vaak `TEST-*.xml` onder `target/surefire-reports`. Voer met pytest `pytest --junitxml=report.xml` uit en open het resulterende bestand. Kies één UTF-8-rapport tegelijk.

Selecteer een statusaantal om te filteren. Zoek op testnaam, klasse of suite. Klap een geval met details open om bericht, stacktrace of vastgelegde uitvoer te bekijken. Kopieer alleen wat nodig is en controleer logs op geheimen voordat je ze deelt.

## Wat betekenen de teststatussen?

De viewer leest `testcase`-elementen onder één `testsuite` of een `testsuites`-verzameling, inclusief geneste suites. Zo telt een geval `test_total` met `<failure message="Expected 42"/>` als één mislukte test. Een `time`-waarde van `0.25` betekent een kwart seconde.

- `failure` duidt meestal op een niet-geslaagde assertie.
- `error` duidt vaak op een onverwachte uitzondering of instelprobleem.
- `skipped` markeert een test die niet is uitgevoerd.
- Een geval zonder deze drie onderliggende elementen telt als geslaagd. Bij meerdere heeft fout voorrang op mislukking en daarna overgeslagen.

## Waarom kunnen totalen afwijken van het CI-dashboard?

Aantallen komen uit de gevallen in dit bestand, niet uit totalen in suite-attributen. Dubbele namen tellen afzonderlijk. Een CI-dashboard kan bestanden combineren of herhalingen groeperen. Runnerspecifieke statusattributen en herhalingsextensies worden niet geïnterpreteerd. Alleen direct aan een geval gekoppelde uitvoer wordt getoond. Een rapport met alleen suitetotalen bevat geen individuele resultaten om te tonen.

Gebruik de [tekstlogviewer](/nl/tools/text-log-viewer/) om een afzonderlijk consolelog te doorzoeken. Gebruik [XML naar JSON](/nl/tools/xml-to-json-converter/) voor de onderliggende XML-structuur.

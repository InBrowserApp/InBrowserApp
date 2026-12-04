## Een Chrome NetLog exporteren

Open `chrome://net-export` in Chrome, kies **Start Logging to Disk** en reproduceer het netwerkprobleem. Stop de registratie om het JSON-bestand te voltooien. Open dat bestand hier of probeer het voorbeeld met een DNS-fout, een geweigerde verbinding en een HTTP-fout. De viewer leest de export in je browser.

## DNS-, verbindings- en verzoekfouten vinden

Chrome wijst gerelateerde gebeurtenissen toe aan dezelfde bron. Filter **Bronnen** op **Verzoeken**, **DNS** of **Verbindingen** en zoek op een URL, host of foutnaam. Schakel **Alleen fouten** in om bronnen met Chrome-netwerkfouten of HTTP-antwoorden met een 4xx- of 5xx-status te vinden. Namen van Chrome-fouten komen uit de export als ze beschikbaar zijn.

## De gebeurtenissen achter een bron volgen

Open een bron om de gebeurtenissen in opnamevolgorde te lezen. Tijden worden weergegeven in milliseconden vanaf het begin van het logboek. Vouw **Parameters** uit om de vastgelegde velden te bekijken of volg een gerelateerde bron als Chrome een koppeling heeft vastgelegd. De viewer accepteert volledige NetLog-JSON-exporten tot 100 MiB. De standaardregistratiemodus van Chrome is voldoende voor de meeste DNS- en verbindingscontroles.

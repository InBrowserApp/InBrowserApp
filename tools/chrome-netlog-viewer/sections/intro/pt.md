## Exportar um NetLog do Chrome

Abra `chrome://net-export` no Chrome, escolha **Start Logging to Disk** e reproduza o problema de rede. Interrompa o registro para concluir o arquivo JSON. Abra esse arquivo aqui ou experimente o exemplo para ver um erro de DNS, uma conexão recusada e um erro HTTP. O visualizador lê a exportação no navegador.

## Encontrar falhas de DNS, conexão e solicitações

O Chrome atribui eventos relacionados à mesma fonte. Filtre as **Fontes** por **Solicitações**, **DNS** ou **Conexões** e busque uma URL, um host ou o nome de um erro. Ative **Apenas falhas** para encontrar fontes com erros de rede do Chrome ou respostas HTTP com status 4xx ou 5xx. Os nomes de erros do Chrome vêm da exportação quando disponíveis.

## Acompanhar os eventos de uma fonte

Abra uma fonte para ler seus eventos na ordem de captura. Os tempos são exibidos em milissegundos a partir do início do registro. Expanda **Parâmetros** para examinar os campos registrados ou siga uma fonte relacionada quando o Chrome tiver registrado um vínculo. O visualizador aceita exportações JSON completas de NetLog de até 100 MiB. O modo de registro padrão do Chrome é suficiente para a maioria das verificações de DNS e conexão.

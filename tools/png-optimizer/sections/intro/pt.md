## O que o Otimizador de PNG faz

O Otimizador de PNG comprime imagens PNG com a otimização sem perdas do Oxipng. Ele reescreve a estrutura do PNG, as configurações de compressão, os dados de paleta e as informações alfa quando possível, sem alterar os pixels visíveis.

## Quando usá-lo

Use-o antes de publicar capturas de tela, ativos de interface, diagramas, ícones ou gráficos transparentes quando PNG for o formato de saída adequado. Ele é útil quando você precisa de um arquivo menor, mas não pode aceitar perda de qualidade, mudanças de cor ou conversão para outro formato de imagem.

## Como comprimir arquivos PNG em lote

Escolha ou solte um ou mais arquivos PNG e selecione **Otimizar PNG**. O mesmo nível de compressão e as mesmas opções valem para todas as imagens. O resultado mostra o tamanho original, o tamanho final e a economia de espaço de cada arquivo. Baixe as imagens separadamente ou selecione **Baixar PNGs em ZIP** para reuni-las em um só arquivo. Se uma imagem não puder ser processada, a linha daquele arquivo mostra o motivo e a otimização continua para o restante do lote.

## Opções importantes

O nível de compressão controla quanto trabalho o Oxipng executa. Níveis mais baixos retornam mais rápido, enquanto níveis mais altos testam mais combinações e podem demorar mais em imagens grandes. O entrelaçamento PNG pode ajudar visualizadores antigos a mostrar uma prévia grosseira durante o carregamento, mas também pode aumentar o tamanho. Em geral, vale a pena manter a otimização alfa ativada, porque ela aplica apenas melhorias sem perdas em pixels transparentes.

## Privacidade e manuseio de arquivos

Os arquivos PNG e ZIP são gerados localmente no navegador. O otimizador baixa o mecanismo de processamento e suas imagens permanecem no dispositivo.

## Observações práticas

Alguns PNGs já estão bastante comprimidos. Se a otimização deixar a imagem maior, a ferramenta mantém os dados originais e mostra **Original mantido**. Por exemplo, uma captura de tela de 1,2 MB reduzida para 800 KB é salva como PNG otimizado, enquanto um ícone de 12 KB que ficaria maior é incluído no ZIP sem alterações. Quando o original é mantido, configurações como o entrelaçamento permanecem como estavam no arquivo de origem.

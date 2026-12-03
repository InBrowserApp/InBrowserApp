## Comparar a atividade de rede antes e depois de uma publicação

Compare duas exportações no formato HTTP Archive (HAR) para ver o que muda ao carregar a mesma página ou repetir a mesma ação. Encontre requisições extras após uma publicação, identifique chamadas de API mais lentas ou verifique se um novo recurso aumentou o volume de dados transferidos. As duas capturas são lidas no navegador.

## Capturar dois arquivos HAR

1. Abra as ferramentas do desenvolvedor no navegador e acesse o painel **Rede**. Limpe a lista de requisições e recarregue a página ou repita a ação que quer medir.
2. Exporte o registro de rede como um arquivo HAR. No Chrome, use **Exportar HAR (higienizado)**.
3. Repita a captura depois da mudança com as mesmas configurações de cache e limitação de rede. Carregue a captura original em **Antes** e a segunda em **Depois**.

## Interpretar a comparação

As requisições são associadas pelo método HTTP e pela URL completa, incluindo a string de consulta. Quando a mesma requisição aparece mais de uma vez, a primeira ocorrência é associada à primeira da outra captura, a segunda à segunda, e assim por diante. Se o nome do arquivo de um recurso ou sua string de consulta mudar, a nova requisição será exibida como adicionada e a anterior como removida.

Cada linha mostra a duração, o tamanho transferido da resposta e o status HTTP antes e depois. Se a duração passar de 120 ms para 340 ms, a diferença exibida será de +220 ms. Ordene por **Maior aumento na duração** para ver primeiro as requisições que ficaram mais lentas, ou por **Maior aumento no tamanho transferido** para localizar as respostas que mais cresceram. Quando disponível, o tamanho transferido vem do valor registrado. Caso contrário, são somados os tamanhos registrados dos cabeçalhos e do corpo da resposta. Um traço indica que o valor não está disponível ou que a requisição não aparece na captura.

As requisições podem se sobrepor. Compare capturas do mesmo fluxo e repita a medição se o cache, as condições de rede ou o tráfego em segundo plano puderem explicar a diferença.

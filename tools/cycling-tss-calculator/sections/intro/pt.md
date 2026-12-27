## Como calcular o TSS no ciclismo

Informe sua potência de limiar funcional (FTP) na data do percurso e a potência normalizada (NP) indicada pelo ciclocomputador ou aplicativo. Use o tempo em que o cronômetro da atividade esteve ativo, sem as pausas. Você pode informar 90 minutos ou 1 hora e 30 minutos. Campos de tempo vazios contam como zero.

Para importar um percurso, abra uma atividade FIT com uma sessão de ciclismo. A calculadora lê os campos registrados `normalized_power` e `total_timer_time`. Informe o FTP separadamente. Alguns dispositivos registram amostras de potência sem salvar a NP. A calculadora não a reconstrói a partir dessas amostras nem usa a potência média em seu lugar.

## Training Stress Score e Intensity Factor

O Intensity Factor (IF) é a potência normalizada dividida pelo FTP. Multiplique a duração em horas pelo quadrado do IF e depois por 100 para obter o Training Stress Score (TSS) baseado em potência.

Para 90 minutos com 200 W de NP e 250 W de FTP, o IF é `200 ÷ 250 = 0,8`. O percurso rende `1,5 × 0,8² × 100 = 96` TSS, ou 64 pontos por hora. Uma hora no FTP gera 100 TSS. Esforços curtos e intensos podem ter IF acima de 1. O cálculo usa a razão sem arredondamento.

## Por que minha pontuação pode diferir da do aplicativo?

A potência normalizada dá mais peso aos esforços intensos do que uma média simples. A diferença pode ser grande em percursos com subidas ou durante intervalos. Confira o FTP vigente na data, o tratamento das pausas e se o aplicativo recalcula a NP. Pontuações de frequência cardíaca e corrida usam outros métodos. Dois percursos com o mesmo TSS podem ter perfis de intensidade muito diferentes.

Consulte a [fórmula da TrainingPeaks](https://www.trainingpeaks.com/learn/articles/estimating-training-stress-score-tss/). Use a [calculadora de zonas de potência](/pt/tools/cycling-power-zone-calculator/) para converter o FTP em faixas de treino ou [exporte amostras FIT para CSV](/pt/tools/fit-to-csv-converter/) para examinar os watts registrados.

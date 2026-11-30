## Estimar o custo de filamento de uma impressão 3D

Depois de fatiar o modelo, informe em **Filamento usado** o consumo total do trabalho em gramas. Use o total indicado pelo fatiador para toda a impressão, incluindo os suportes e o material de purga que ele contabilizar. Informe o **Preço da bobina** que você pagou e o **Peso líquido do filamento por bobina** que aparece no rótulo. O custo do filamento é o preço da bobina multiplicado pela proporção de filamento usada.

Preencha **Peças neste trabalho** para dividir o custo do trabalho pelo número de peças prontas na mesa de impressão. Para uma mesa com várias peças, use as estimativas de filamento e de tempo para a mesa inteira. Use a mesma moeda para todos os preços. O seletor de moeda muda a forma como os valores são exibidos.

## Incluir eletricidade e tempo de uso da impressora

Abra **Custos de eletricidade e de uso da impressora** e informe o **Tempo de impressão** indicado pelo fatiador. Para estimar o custo de eletricidade, use a potência média da impressora em watts e a tarifa por quilowatt-hora da sua conta de luz. Multiplique a potência média em watts pelo tempo de impressão em horas e divida o resultado por 1.000 para obter quilowatts-hora. A potência pode variar com o aquecimento, o material e a temperatura da mesa. Um medidor de consumo de tomada pode ajudar a encontrar a média de uma impressão típica.

Se você acompanha o desgaste e a manutenção, informe em **Custo da impressora por hora** quanto essas despesas representam por hora de uso. Para definir um preço de venda, calcule separadamente a mão de obra, a embalagem e o lucro.

## Fazer um cálculo de exemplo

Clique em **Experimentar um exemplo** para calcular o custo de uma impressão que usa 120 g de uma bobina de 1.000 g que custa 25. O filamento custa 3,00. Com potência média de 100 W, um trabalho de quatro horas consome 0,4 kWh. À tarifa de 0,25 por kWh, a eletricidade acrescenta 0,10. O uso da impressora a 0,50 por hora acrescenta 2,00. O custo total é 5,10, ou 2,55 por peça quando há duas peças na mesa.

Para conferir o trabalho fatiado e suas trajetórias, abra o [Visualizador de G-code](../gcode-viewer/).

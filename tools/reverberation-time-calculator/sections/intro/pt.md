## Estime o tempo de reverberação de uma sala

RT60 é o tempo que o nível sonoro leva para cair 60 dB depois que a fonte para de emitir som. Digite o **Comprimento**, a **Largura** e a **Altura** internos de uma sala retangular em metros ou pés. Defina um coeficiente de absorção acústica para o **Piso**, o **Teto** e as **Paredes**. As estimativas e curvas de decaimento se atualizam quando você muda os valores.

## Escolha os coeficientes de absorção

Um coeficiente de 0 representa uma superfície perfeitamente refletora. Um valor de 1 indica absorção total. Use os valores das fichas técnicas dos produtos para a mesma banda de oitava, como a de 500 Hz. O campo das paredes representa as quatro paredes. Ao combinar materiais, calcule a média dos coeficientes ponderada pelas áreas de cada material. Em uma sala de 6 × 4 × 2,7 m com coeficientes de 0,15 para o piso, 0,10 para o teto e 0,20 para as paredes, a área de absorção sonora equivalente é de 16,8 m². As estimativas são de aproximadamente 0,62 s com Sabine e 0,57 s com Eyring.

## Compare as estimativas de Sabine e Eyring

Sabine estima o RT60 por `0,161 × V / A`, em que `V` é o volume em metros cúbicos e `A` é a soma das áreas de cada superfície multiplicadas pelo respectivo coeficiente. Eyring usa `0,161 × V / [−S × ln(1 − A/S)]`, em que `S` é a área total das superfícies. Os valores são parecidos quando a absorção média é baixa e se afastam à medida que ela aumenta. Cada curva de decaimento mostra o nível relativo desde o fim da emissão sonora até ele chegar a −60 dB.

## Entenda o modelo da sala

As duas fórmulas assumem que o som se espalha por toda a sala e que a absorção é distribuída entre as superfícies. O cálculo usa a absorção das superfícies em uma única faixa de frequência. A absorção pelo ar fica fora do cálculo. Em uma sala real, o som pode decair em ritmos diferentes conforme a frequência ou a posição, especialmente perto de uma ressonância de baixa frequência. Compare as opções de tratamento acústico com a estimativa e confira o resultado com uma medição na sala.

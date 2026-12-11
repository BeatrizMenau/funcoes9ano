/* Banco de exercícios. Em cada escolha múltipla a PRIMEIRA opção é a certa
   (a ordem é baralhada no ecrã). Cada opção tem a sua explicação. */
const mc = (q, opcoes, g) => ({ q, o: opcoes, g });
const nu = (q, r, porque, erros = {}, g) => ({ q, r, porque, erros, g });
const X = '<i>x</i>', Y = '<i>y</i>', F = '<i>f</i>';
const reta = (a, b, extra = {}) => grafico({ curvas: [{ f: v => a * v + b }], ...extra });
const TEMP = [[0, 2], [2, 0], [5, -3], [8, 0], [11, 6], [15, 10], [20, 5], [24, 3]];
const grafTemp = (pontos = []) => grafico({ x: [0, 24], y: [-4, 12], xs: 2, ys: 2, xl: 'hora (h)', yl: 'temperatura (°C)', curvas: [{ dados: TEMP }], pontos, desc: 'Temperatura ao longo de um dia' });

const EXERCICIOS = {
m1: [
 mc('Numa máquina de bebidas, cada botão dá sempre a mesma bebida. A correspondência botão → bebida é uma função?', [
  ['Sim', 'A cada botão corresponde uma e uma só bebida. Não importa se há dois botões com a mesma bebida.'],
  ['Não, se dois botões derem a mesma bebida', 'Pode haver objetos diferentes com a mesma imagem. O que não pode é um botão dar duas bebidas diferentes.'],
  ['Não, porque não há números', 'As funções não têm de envolver números: basta uma correspondência única entre dois conjuntos.']]),
 mc('Qual destas correspondências <b>não</b> é uma função?', [
  ['A cada mãe, os seus filhos', 'Uma mãe pode ter vários filhos, ou seja, um elemento teria mais do que uma imagem.'],
  ['A cada aluno, a sua data de nascimento', 'Cada aluno tem uma única data de nascimento, por isso é função.'],
  ['A cada número, o seu dobro', 'Cada número tem um único dobro, por isso é função.'],
  ['A cada país, a sua área', 'Cada país tem uma só área num dado momento, por isso é função.']]),
 mc('"O preço a pagar depende dos quilos de fruta comprados." Qual é a variável <b>independente</b>?', [
  ['A massa de fruta, em kg', 'É a grandeza que escolhes livremente; o preço vem a seguir.'],
  ['O preço, em euros', 'O preço depende da massa: é a variável dependente.'],
  ['O preço de cada quilo', 'Nesta situação o preço por quilo é fixo: é uma constante, não varia.']]),
 mc('Qual das tabelas representa uma função de ' + X + ' em ' + Y + '?', [
  [tabela(X, [1, 2, 3], Y, [5, 5, 5]), 'Cada x tem um único y. Todos terem a mesma imagem é permitido: é uma função constante.'],
  [tabela(X, [1, 1, 2], Y, [3, 4, 5]), 'O objeto 1 tem duas imagens (3 e 4): não é função.'],
  [tabela(X, [4, 5, 4], Y, [0, 1, 2]), 'O objeto 4 tem duas imagens (0 e 2): não é função.']]),
 nu('Uma função faz corresponder a cada número o seu triplo menos 2. Que número corresponde a 6?', 16, '3 × 6 − 2 = 16.', { 12: 'Calculaste 3 × (6 − 2). Primeiro faz o triplo e só depois subtrai 2.', 18: 'Falta subtrair 2.' }),
],
m2: [
 mc('Qual é a expressão que representa "o dobro de ' + X + ', mais 3"?', [
  [Y + ' = 2' + X + ' + 3', 'Primeiro duplica-se, depois soma-se 3.'],
  [Y + ' = 2(' + X + ' + 3)', 'Assim duplicas também o 3: é o dobro da soma.'],
  [Y + ' = ' + X + '² + 3', 'x² é o quadrado, não o dobro.']]),
 nu('Dada ' + F + '(' + X + ') = 4' + X + ' − 1, completa: quando ' + X + ' = 5, ' + Y + ' = ?', 19, '4 × 5 − 1 = 19.', { 16: 'Calculaste 4 × (5 − 1). A subtração só vem no fim.' }),
 mc('Que expressão corresponde a esta tabela?' + tabela(X, [0, 1, 2, 3], Y, [1, 3, 5, 7]), [
  [Y + ' = 2' + X + ' + 1', 'Confere em todos os pares: 1, 3, 5 e 7.'],
  [Y + ' = ' + X + ' + 2', 'Para x = 0 daria 2, mas a tabela diz 1. O y aumenta 2 por cada unidade de x.'],
  [Y + ' = 3' + X, 'Funciona para x = 1, mas para x = 0 daria 0. Testa sempre todos os pares.']]),
 mc('Que ponto pertence ao gráfico representado?', [
  ['(2, 3)', 'Em x = 2 o gráfico está à altura 3.'],
  ['(3, 2)', 'Trocaste as coordenadas: primeiro x (horizontal), depois y (vertical).'],
  ['(2, 2)', 'Segue a linha vertical x = 2 até tocar no gráfico.']], reta(1, 1)),
 nu('O gráfico de ' + F + '(' + X + ') = 3' + X + ' + 2 passa no ponto (' + X + ', 17). Qual é o valor de ' + X + '?', 5, '3x + 2 = 17 ⇔ 3x = 15 ⇔ x = 5.', { 53: 'Substituíste x por 17, mas 17 é o valor de y.' }),
],
m3: [
 nu('No gráfico da temperatura, qual é a imagem de 11 (a temperatura às 11 h)?', 6, 'Em 11 h o gráfico está nos 6 °C.', { 11: '11 é o objeto. A imagem lê-se no eixo vertical.' }, grafTemp()),
 mc('Quais são os zeros desta função?', [
  ['2 e 8', 'Os zeros são os objetos com imagem 0: onde o gráfico toca o eixo horizontal.'],
  ['Apenas 2', '2 é o valor em x = 0, não um zero. Os zeros são os valores de x onde y = 0.'],
  ['5', 'Em x = 5 a temperatura é mínima (−3), não é zero.']], grafTemp()),
 mc('Qual é o contradomínio desta função (as temperaturas atingidas)?', [
  ['De −3 °C a 10 °C', 'São todos os valores de y atingidos, do mínimo ao máximo.'],
  ['De 0 h a 24 h', 'Isso é o domínio: os valores de x.'],
  ['De 2 °C a 3 °C', 'Esses são os valores no início e no fim, não o mínimo e o máximo.']], grafTemp()),
 mc('Em que intervalo a temperatura está sempre a <b>subir</b>?', [
  ['Das 5 h às 15 h', 'Entre o mínimo (5 h) e o máximo (15 h) o gráfico sobe.'],
  ['Das 8 h às 24 h', 'A partir das 15 h a temperatura desce.'],
  ['Das 0 h às 5 h', 'Aqui o gráfico desce: a função é decrescente.']], grafTemp()),
 nu('Quantos objetos têm imagem 5 nesta função?', 2, 'A linha horizontal y = 5 corta o gráfico duas vezes: às 10,5 h e às 20 h.', { 1: 'Há mais um. Percorre a linha y = 5 até ao fim do dia.' }, grafTemp()),
],
m4: [
 mc('Qual destas expressões é de proporcionalidade direta?', [
  [Y + ' = 4' + X, 'É da forma y = kx.'],
  [Y + ' = 4' + X + ' + 1', 'Para x = 0 dá 1: o gráfico não passa na origem.'],
  [Y + ' = ' + frac(4, X), 'Aqui o produto xy é constante: é proporcionalidade inversa.'],
  [Y + ' = ' + X + '²', 'O quociente y : x não é constante.']]),
 nu('3 cadernos custam 4,50 €. Quanto custam 7 cadernos (em euros)?', 10.5, 'Constante: 4,50 : 3 = 1,50 € por caderno. 7 × 1,50 = 10,50 €.', { 8.5: 'Somar 4 cadernos não é somar 4 €. Calcula primeiro o preço de um.' }),
 nu('Qual é a constante de proporcionalidade (declive) da reta representada?', 2, 'A reta passa em (1, 2): k = 2 : 1 = 2.', { 0.5: 'Trocaste: é y a dividir por x.' }, reta(2, 0)),
 mc('Numa função de proporcionalidade direta, se ' + X + ' passa para o triplo, ' + Y + '…', [
  ['passa para o triplo', 'k(3x) = 3(kx).'],
  ['aumenta 3 unidades', 'A relação é multiplicativa, não aditiva.'],
  ['passa para a terça parte', 'Isso é a proporcionalidade inversa.']]),
 nu('Um carro a velocidade constante percorre 210 km em 3 h. Quantas horas demora a percorrer 350 km?', 5, 'v = 210 : 3 = 70 km/h. t = 350 : 70 = 5 h.', { 70: '70 é a velocidade (km/h). A pergunta pede o tempo.' }),
],
m5: [
 mc('Na função ' + F + '(' + X + ') = −3' + X + ' + 5, os valores de <i>a</i> e <i>b</i> são:', [
  ['<i>a</i> = −3 e <i>b</i> = 5', 'a é o coeficiente de x e b é o termo independente.'],
  ['<i>a</i> = 5 e <i>b</i> = −3', 'Estão trocados: a acompanha o x.'],
  ['<i>a</i> = 3 e <i>b</i> = 5', 'O sinal faz parte do coeficiente.']]),
 mc('Que expressão corresponde a este gráfico?', [
  [Y + ' = −' + X + ' + 2', 'Corta o eixo Oy em 2 (b = 2) e desce 1 por cada unidade (a = −1).'],
  [Y + ' = ' + X + ' + 2', 'Essa reta subiria.'],
  [Y + ' = −' + X + ' − 2', 'Essa cortaria o eixo Oy em −2.'],
  [Y + ' = 2' + X + ' − 1', 'Aqui a = −1 e b = 2.']], reta(-1, 2)),
 nu('Um táxi cobra 3,50 € de bandeirada e 0,60 € por km. Quanto custa uma viagem de 15 km (em euros)?', 12.5, '3,50 + 0,60 × 15 = 12,50 €.', { 9: 'Falta a bandeirada de 3,50 €.', 61.5: 'A bandeirada paga-se uma só vez, não por cada km.' }),
 nu('Qual é o zero da função ' + F + '(' + X + ') = 2' + X + ' − 8?', 4, '2x − 8 = 0 ⇔ x = 4.', { '-8': '−8 é a imagem de 0 (o valor de b), não o zero.' }),
 mc('As retas ' + Y + ' = 2' + X + ' + 1 e ' + Y + ' = 2' + X + ' − 3 são:', [
  ['paralelas', 'Têm o mesmo declive (a = 2) e valores de b diferentes.'],
  ['coincidentes', 'Os valores de b são diferentes, por isso cortam Oy em pontos diferentes.'],
  ['concorrentes', 'Com o mesmo declive nunca se cruzam.']]),
],
m6: [
 mc('Qual destas situações é de proporcionalidade inversa?', [
  ['Nº de amigos que dividem uma conta e valor que cada um paga', 'O produto (amigos × valor por pessoa) é a conta, que é constante.'],
  ['Nº de bilhetes e preço total', 'O quociente é constante: é proporcionalidade direta.'],
  ['Idade e altura de uma pessoa', 'Não há produto nem quociente constante.'],
  ['Minutos gastos e minutos que faltam num teste', 'Aqui a soma é constante, não o produto.']]),
 nu(X + ' e ' + Y + ' são inversamente proporcionais. Quando ' + X + ' = 4, ' + Y + ' = 9. Qual é a constante?', 36, 'k = x × y = 4 × 9 = 36.', { 2.25: 'Dividiste. Na proporcionalidade inversa multiplica-se.', 13: 'A constante é o produto, não a soma.' }),
 nu('Dada ' + F + '(' + X + ') = ' + frac(24, X) + ', com ' + X + ' &gt; 0, calcula ' + F + '(6).', 4, '24 : 6 = 4.', { 144: 'Multiplicaste; a expressão pede uma divisão.' }),
 nu('4 pintores pintam uma escola em 6 dias. Ao mesmo ritmo, quantos dias demoram 8 pintores?', 3, 'Trabalho total: 4 × 6 = 24. 24 : 8 = 3 dias.', { 12: 'Mais pintores demoram menos tempo, não mais.' }),
 mc('Que expressão corresponde ao gráfico?', [
  [Y + ' = ' + frac(6, X), 'Passa em (2, 3): k = 2 × 3 = 6.'],
  [Y + ' = ' + frac(3, X), 'Em x = 2 daria 1,5.'],
  [Y + ' = ' + frac(X, 6), 'Seria uma reta crescente.']], grafico({ x: [0, 8], y: [0, 8], curvas: [{ f: v => 6 / v, int: [.5, 8] }], pontos: [[2, 3]] })),
],
m7: [
 mc('Qual destas é uma função quadrática do tipo <i>ax</i>²?', [
  [Y + ' = −2' + X + '²', 'É um polinómio do 2.º grau, com a = −2.'],
  [Y + ' = 2' + X, 'É do 1.º grau: proporcionalidade direta.'],
  [Y + ' = ' + frac(2, X), 'É proporcionalidade inversa.']]),
 nu('Dada ' + F + '(' + X + ') = 3' + X + '², calcula ' + F + '(−2).', 12, '3 × (−2)² = 3 × 4 = 12.', { '-12': '(−2)² = +4: o quadrado de um número negativo é positivo.', 36: 'Só o x é elevado ao quadrado, não o 3.' }),
 mc('A parábola ' + Y + ' = −0,5' + X + '² tem:', [
  ['concavidade para baixo e máximo 0', 'Como a < 0, o vértice (0, 0) é o ponto mais alto.'],
  ['concavidade para cima e mínimo 0', 'Isso acontece quando a > 0.'],
  ['concavidade para baixo e máximo −0,5', 'O máximo é a imagem do vértice, que é 0.']]),
 nu('O gráfico de ' + Y + ' = <i>a</i>' + X + '² passa no ponto (2, 12). Qual é o valor de <i>a</i>?', 3, '12 = a × 2² ⇔ a = 12 : 4 = 3.', { 6: 'Dividiste por 2, mas é preciso dividir por 2² = 4.' }),
 mc('Qual parábola é a mais aberta?', [
  [Y + ' = ' + frac(1, 4) + X + '²', 'Tem o menor valor absoluto de a.'],
  [Y + ' = −3' + X + '²', 'É a mais fechada: |−3| é o maior. O sinal só muda o sentido da concavidade.'],
  [Y + ' = ' + X + '²', 'Há uma com |a| menor.']]),
],
};

/* Teste final: 12 perguntas, de dificuldade crescente */
const TESTE = [
 ['m1', mc('Para uma relação ser uma função é preciso que…', [['cada elemento do domínio tenha uma e uma só imagem', 'É a definição.'], ['cada imagem venha de um só objeto', 'Objetos diferentes podem ter a mesma imagem.'], ['haja uma expressão algébrica', 'Uma tabela, um gráfico ou um diagrama também definem funções.']])],
 ['m3', nu('Se ' + F + '(3) = 8, qual é o objeto cuja imagem é 8?', 3, 'Em f(3) = 8, o 3 é o objeto e o 8 a imagem.', { 8: '8 é a imagem.' })],
 ['m2', nu('Dada ' + F + '(' + X + ') = 5' + X + ' − 4, calcula ' + F + '(3).', 11, '5 × 3 − 4 = 11.')],
 ['m4', nu('Numa proporcionalidade direta, a ' + X + ' = 5 corresponde ' + Y + ' = 20. Qual é a constante?', 4, 'k = 20 : 5 = 4.', { 100: 'Na direta divide-se y por x.' })],
 ['m6', nu('Numa proporcionalidade inversa, a ' + X + ' = 5 corresponde ' + Y + ' = 20. Qual é a constante?', 100, 'k = 5 × 20 = 100.', { 4: 'Na inversa multiplica-se.' })],
 ['m5', mc('Qual destas funções é afim mas <b>não</b> é linear?', [[Y + ' = 2' + X + ' + 7', 'Tem b ≠ 0.'], [Y + ' = 7' + X, 'b = 0: é linear.'], [Y + ' = 7' + X + '²', 'É quadrática.']])],
 ['m3', mc('Neste dia, entre as 2 h e as 8 h a temperatura…', [['esteve abaixo de 0 °C', 'Entre os dois zeros o gráfico fica abaixo do eixo.'], ['esteve sempre a descer', 'A partir das 5 h já sobe.'], ['esteve sempre a subir', 'Até às 5 h desce.']], grafTemp())],
 ['m5', nu('Qual é o declive da reta que passa em (0, 1) e (2, 7)?', 3, 'y aumenta 6 quando x aumenta 2: 6 : 2 = 3.', { 6: 'Falta dividir pela variação de x.', 3.5: 'Não é 7 : 2: usa a diferença 7 − 1.' })],
 ['m7', mc('Qual é a expressão desta parábola?', [[Y + ' = 2' + X + '²', 'Passa em (1, 2).'], [Y + ' = ' + X + '²', 'Passaria em (1, 1).'], [Y + ' = −2' + X + '²', 'Teria a concavidade para baixo.']], grafico({ curvas: [{ f: v => 2 * v * v }], pontos: [[1, 2]] }))],
 ['m5', nu('Poupança: ' + F + '(<i>m</i>) = 40 + 15<i>m</i> (euros). Ao fim de quantos meses se atingem 130 €?', 6, '40 + 15m = 130 ⇔ 15m = 90 ⇔ m = 6.', { 1990: 'Substituíste m por 130, mas 130 é o valor da poupança.' })],
 ['m7', nu('Se (4, 32) pertence a uma parábola ' + Y + ' = <i>a</i>' + X + '², qual é a ordenada do ponto de abcissa −4?', 32, 'A parábola é simétrica em relação a Oy.', { '-32': 'Pontos simétricos em relação a Oy têm a mesma ordenada.' })],
 ['m6', nu('A 60 km/h uma viagem demora 4 h. A 80 km/h, quantas horas demora?', 3, 'Distância: 60 × 4 = 240 km. 240 : 80 = 3 h.', { 5.33: 'Mais depressa demora menos: não é proporcionalidade direta.' })],
];

"use strict";

window.quizConfig = {
  figuresDirectory: "",
  noteLabel: "Observação sobre o material",
  questions: [
    {
      "id": "comentarios",
      "topic": "Fundamentos de Python",
      "stem": "Os comentários em uma linguagem na programação podem auxiliar o programador para adicionar informações para outro desenvolvedor ou até para ele mesmo lembrar em detalhe o que foi realizado em certo trecho de código. Eles também podem ser utilizados para inutilizar rapidamente trechos de código para realizar testes, neste contexto, determine qual das alternativas corresponde a sintaxe correta de inserir um comentário na linguagem Python.",
      "options": [
        "/* Comentário */",
        "# Comentário",
        "{ Comentário }",
        "<!-- Comentário -->",
        "// Comentário"
      ],
      "answer": 1,
      "source": "WhatsApp Image 2026-11-23 at 20.07.30.jpeg · pergunta 1",
      "solution": {
        "principle": "Fora de uma string, o caractere # inicia um comentário que termina no fim da linha.",
        "steps": [
          "Leia a alternativa como uma linha de código Python. Fora de uma string, # marca o começo de um comentário.",
          "Em x = 2 # valor inicial, a atribuição de 2 é executada e a anotação depois do # é ignorada até o fim da linha.",
          "Por isso, # Comentário é a opção válida. Em Python, // representa divisão com arredondamento para baixo."
        ]
      },
      "codeOptions": true,
      "materialKey": true
    },
    {
      "id": "entrada-decimal",
      "topic": "Fundamentos de Python",
      "stem": "Os comandos de entrada e saída são importantes em qualquer linguagem de programação, pois proporcionam o recurso de interação com o usuário, permitindo coletar informações e mostrar informações necessárias. Com isso, determine qual das alternativas corresponde a forma correta de coletar o valor de uma variável numérica com decimais digitada pelo usuário.",
      "options": [
        "var=input_float(\"Digite o valor: \")",
        "var=decimal(input(\"Digite o valor: \"))",
        "var=float(input(\"Digite o valor: \"))",
        "var=input(\"Digite o valor: \")",
        "var=int(input(\"Digite o valor: \"))"
      ],
      "answer": 2,
      "source": "000.pdf · p. 1, pergunta 1",
      "solution": {
        "principle": "input() devolve texto. float() converte uma representação numérica válida para ponto flutuante.",
        "steps": [
          "input() pergunta o valor e devolve texto. Ao digitar 12.5, o retorno inicial é a string \"12.5\".",
          "float(\"12.5\") converte o texto para o número 12.5. A atribuição guarda esse número em var.",
          "A opção com input() sozinho guarda texto. int(\"12.5\") gera um erro de conversão, pois o texto tem parte decimal."
        ]
      },
      "codeOptions": true,
      "materialKey": true
    },
    {
      "id": "volume-esfera",
      "topic": "Fundamentos de Python",
      "stem": "Analise o trecho de código na linguagem Python:",
      "options": [
        "V, F, V, F, F.",
        "V, V, F, V, F.",
        "F, F, F, V, V.",
        "F, F, F, F, V.",
        "V, F, V, F, V."
      ],
      "answer": 1,
      "source": "WhatsApp Image 2026-11-23 at 20.07.55.jpeg · pergunta 2 / Linguagem de programação.pdf · p. 1, questionário 1, questão 1",
      "solution": {
        "principle": "math.pi é mais preciso que 3.14. round(V, 2) arredonda o resultado, e Python distingue V de v. O cálculo do cubo pode usar math.pow(r, 3) se math estiver importado. A vírgula já permite passar dois argumentos ao print().",
        "steps": [
          "Primeira afirmação, verdadeira. math.pi fornece uma aproximação mais precisa de π do que 3.14.",
          "Segunda, verdadeira. round(V, 2) arredonda o valor para duas casas decimais. A exibição pode omitir zeros finais.",
          "Terceira, falsa. Se a atribuição mudar de V para v, a referência a V no print continuará procurando o nome com maiúscula.",
          "Quarta, verdadeira. Com math importado, math.pow(r, 3) eleva r à terceira potência, como r ** 3 neste cálculo.",
          "Quinta, falsa. A vírgula separa o texto e o número como dois argumentos de print(). Isso produz V, V, F, V, F."
        ]
      },
      "prompt": "Considerando o trecho de código acima, analise as afirmativas abaixo.\n\n( ) No lugar da variável pi poderia ser utilizado a constante pi da biblioteca math que daria mais precisão ao cálculo.\n\n( ) A função round está arredondando a variável V para ser exibido na tela até duas casas decimais.\n\n( ) A variável V poderia ser declarada em minúscula que o código funcionaria normalmente nas demais linhas sem nenhuma mudança.\n\n( ) O trecho “r**3” do cálculo poderia ser substituído por “math.pow(r,3)”, pois representam a mesma coisa.\n\n( ) No comando print é necessário substituir a vírgula após as aspas pelo símbolo de + para funcionar corretamente.\n\nA sequência correta, de cima para baixo, é:",
      "materialKey": true,
      "figures": [
        {
          "file": "volume-esfera.png",
          "width": 908,
          "height": 171,
          "alt": "r=float(input(\"Digite o raio: \"))\npi = 3.14\nV= 4.0/3.0*pi*r**3\nprint(\"O volume da esfera é \",round(V,2))"
        }
      ]
    },
    {
      "id": "formatacao-volume",
      "topic": "Fundamentos de Python",
      "stem": "Considere o trecho de código na linguagem Python:",
      "options": [
        "print(\"Valor: %2.0f\"V)",
        "print(\"Valor: %2.0f\"%V)",
        "print(\"Valor: \"V.2f)",
        "print(\"Valor: %.2f\"%V)",
        "print(\"Valor: \",V.2)"
      ],
      "answer": 3,
      "source": "sadasdasd.pdf · p. 1, pergunta 1",
      "solution": {
        "principle": "Na formatação com %, %.2f exibe o número com exatamente duas casas decimais.",
        "steps": [
          "O cálculo guarda o volume numérico em V. A linha pedida só precisa definir como ele será mostrado.",
          "Na string \"Valor: %.2f\", f indica ponto flutuante e .2 define duas casas decimais.",
          "O operador % depois das aspas insere V nesse espaço. Se V for 4.1866, a saída é Valor: 4.19.",
          "Na opção com %2.0f, 2 é a largura mínima do campo e .0 pede zero casas decimais. A resposta precisa de .2f."
        ]
      },
      "codeOptions": true,
      "prompt": "Para mostrar o valor da variável V com duas casas decimais é necessário adicionar no final do código a linha ...",
      "materialKey": true,
      "figures": [
        {
          "file": "formatacao-volume.png",
          "width": 577,
          "height": 60,
          "alt": "r=float(input(\"Digite o raio: \"))\nV= 4.0/3.0*3.14*r**3"
        }
      ],
      "optionFigures": [
        {
          "file": "formatacao-volume-opcao-1.png",
          "width": 277,
          "height": 34
        },
        {
          "file": "formatacao-volume-opcao-2.png",
          "width": 299,
          "height": 32
        },
        {
          "file": "formatacao-volume-opcao-3.png",
          "width": 246,
          "height": 24
        },
        {
          "file": "formatacao-volume-opcao-4.png",
          "width": 285,
          "height": 33
        },
        {
          "file": "formatacao-volume-opcao-5.png",
          "width": 229,
          "height": 32
        }
      ]
    },
    {
      "id": "calculos-financeiros",
      "topic": "Fundamentos de Python",
      "stem": "U012025.2FC-02M\n\nConsidere o seguinte trecho de código em Python, que utiliza operadores aritméticos para realizar uma simulação envolvendo cálculos financeiros e de produção:",
      "options": [
        "media_mensal é o valor bruto dividido pelos meses; crescimento é o dobro da quantidade; diferenca representa sempre zero.",
        "media_mensal corresponde ao valor médio por mês considerando desconto e imposto; crescimento simula o crescimento quadrático da quantidade; diferenca é o valor absoluto da diferença entre o valor bruto e o valor com imposto.",
        "media_mensal é um valor aproximado e não pode ser calculado; crescimento e diferenca são resultados indefinidos devido ao uso de operadores inválidos.",
        "media_mensal é a soma do desconto com o imposto; crescimento é o valor com desconto elevado ao quadrado; diferenca é o valor bruto menos o imposto.",
        "media_mensal é o total bruto dividido pela quantidade; crescimento representa a potência do imposto; diferenca é calculada pelo operador de módulo %."
      ],
      "answer": 1,
      "source": "000.pdf · p. 1, pergunta 2",
      "solution": {
        "principle": "O valor bruto é 10.000, o valor após o desconto é 9.000 e após o imposto é 9.720. A média é 810, o quadrado da quantidade é 40.000 e a diferença absoluta é 280.",
        "steps": [
          "Calcule o bruto multiplicando o preço pela quantidade. São 50 × 200 = 10.000.",
          "Retire 10% do bruto. Sobram 9.000. Em seguida, aplique o imposto de 8% sobre os 9.000, chegando a 9.720.",
          "Divida 9.720 por 12 meses para obter media_mensal = 810.0.",
          "A expressão quantidade ** 2 eleva 200 ao quadrado, produzindo crescimento = 40000.",
          "abs(10000 - 9720) calcula uma diferença de 280. A opção correta descreve essas três operações."
        ]
      },
      "prompt": "O código acima faz uso de diversos operadores aritméticos do. Assinale a alternativa que corretamente descreve os resultados calculados.",
      "materialKey": true,
      "figures": [
        {
          "file": "calculos-financeiros.png",
          "width": 928,
          "height": 568,
          "alt": "preco_unitario = 50\nquantidade = 200\ndesconto = 10\nimposto = 8\nmeses = 12\nvalor_bruto = preco_unitario * quantidade\nvalor_com_desconto = valor_bruto - (valor_bruto * desconto / 100)\nvalor_com_imposto = valor_com_desconto + (valor_com_desconto * imposto / 100)\nmedia_mensal = valor_com_imposto / meses\ncrescimento = quantidade ** 2\ndiferenca = abs(valor_bruto - valor_com_imposto)\nprint(\"Média mensal:\", media_mensal)\nprint(\"Crescimento:\", crescimento)\nprint(\"Diferença:\", diferenca)"
        }
      ]
    },
    {
      "id": "booleanos",
      "topic": "Fundamentos de Python",
      "stem": "A linguagem Python permite criar variáveis do tipo numérica inteira, numérica real, string e boolena. A representação booleana de cada linguagem pode variar, no caso, na linguagem Python a representação dos dois valores possível são ...",
      "options": [
        "0 e 1.",
        "Verdadeiro ou Falso.",
        "true e false.",
        "T e F.",
        "True e False."
      ],
      "answer": 4,
      "source": "Linguagem de programação.pdf · p. 3, questionário 1, questão 5",
      "solution": {
        "principle": "As constantes booleanas da linguagem são True e False, com as iniciais maiúsculas.",
        "steps": [
          "O tipo bool representa dois valores lógicos. Uma comparação como 3 > 2 produz True e 3 < 2 produz False.",
          "Os dois nomes têm iniciais maiúsculas. As grafias true e false não são as constantes de Python.",
          "Os números 0 e 1 podem ser interpretados como falso e verdadeiro em condições. Os literais booleanos são False e True."
        ]
      }
    },
    {
      "id": "indentacao",
      "topic": "Fundamentos de Python",
      "stem": "U12024.2FC-01F\n\nPython é uma linguagem de programação de alto nível, interpretada e de propósito geral, criada por Guido van Rossum e lançada pela primeira vez em 1991. Ela é conhecida por sua simplicidade e legibilidade, sendo frequentemente escolhida por iniciantes e também amplamente usada por desenvolvedores experientes. Neste contexto avalie as asserções a seguir e a relação proposta entre elas.\n\nI. Em Python, a indentação correta é obrigatória para definir blocos de código, como funções, loops e condicionais.\n\nPORQUE\n\nII. Python usa a indentação para determinar a hierarquia e estrutura do código, e a falta de indentação ou uma indentação inconsistente resultará em erros de sintaxe.\n\nA respeito dessas asserções, assinale a opção correta:",
      "options": [
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "As asserções I e II são proposições falsas.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I."
      ],
      "answer": 0,
      "source": "WhatsApp Image 2026-11-23 at 20.07.56.jpeg · pergunta 3",
      "solution": {
        "principle": "Em blocos distribuídos em várias linhas, a indentação determina a qual bloco cada instrução pertence. Por isso, uma indentação inválida causa erro de sintaxe.",
        "steps": [
          "Depois de uma linha como if idade >= 18:, as instruções do bloco vêm recuadas quando escritas nas linhas seguintes. Isso confirma a asserção I.",
          "Quando o recuo volta ao nível anterior, o interpretador entende que o bloco terminou. Sem o recuo exigido ou com níveis inválidos, pode ocorrer IndentationError.",
          "A asserção II explica por que o recuo é obrigatório nesses blocos. Portanto, as duas são verdadeiras e II justifica I."
        ]
      },
      "materialKey": true
    },
    {
      "id": "tipagem",
      "topic": "Fundamentos de Python",
      "stem": "Pode-se dizer que a linguagem Python não realiza a conversão do tipo da variável automaticamente em suas operações, ou seja, é uma linguagem que para realizar as operações com as variáveis necessitam de conversões do tipo cast, pois ela é classificada como ...",
      "options": [
        "flexivelmente tipada",
        "fracamente tipada",
        "fortemente tipada",
        "dinamicamente tipada",
        "estaticamente tipada"
      ],
      "answer": 2,
      "source": "WhatsApp Image 2026-11-25 at 22.37.24 (3).jpeg · pergunta 1",
      "solution": {
        "principle": "A avaliação aponta “fortemente tipada”. A expressão descreve a restrição a certas combinações de tipos, como somar uma string a um inteiro. Há conversões implícitas entre tipos numéricos, como em 1 + 2.5.",
        "steps": [
          "Compare \"2\" + 3 com int(\"2\") + 3. A primeira expressão gera TypeError e a segunda devolve 5.",
          "O gabarito usa “fortemente tipada” para destacar que certas operações exigem tipos compatíveis. “Dinamicamente tipada” descreve quando o tipo do objeto é conhecido e a possibilidade de reatribuir um nome.",
          "A redação simplifica as conversões automáticas. Em 1 + 2.5, Python permite a operação entre os tipos numéricos e devolve 3.5."
        ]
      },
      "materialKey": true
    },
    {
      "id": "divisao-inteira",
      "topic": "Fundamentos de Python",
      "stem": "A matemática é uma parte fundamental da programação, e os operadores aritméticos desempenham um papel crucial na realização de cálculos em diversos contextos de desenvolvimento de software. Neste contexto, determine qual das alternativas corresponde ao operador na linguagem Python que é usado para realizar uma divisão e retornando um número inteiro como resultado.",
      "options": [
        "//",
        "/",
        "%",
        "**",
        ":"
      ],
      "answer": 0,
      "source": "WhatsApp Image 2026-11-25 at 22.37.25.jpeg · pergunta 3",
      "solution": {
        "principle": "Com dois inteiros, // faz a divisão com arredondamento para baixo e devolve um int. Com float, devolve um resultado float, como 5.0 // 2, que dá 2.0.",
        "steps": [
          "Em 7 / 2, a divisão comum produz 3.5. Em 7 // 2, o quociente é arredondado para baixo e o resultado é 3.",
          "Com valores negativos, arredondar para baixo significa ir ao menor inteiro. Por exemplo, -7 // 2 produz -4.",
          "% retorna o resto e ** calcula uma potência. O operador pedido é //, com resultado de tipo int quando os dois operandos são int."
        ]
      },
      "codeOptions": true,
      "materialKey": true
    },
    {
      "id": "tipagem-var",
      "topic": "Fundamentos de Python",
      "stem": "A linguagem Python é interpretada e sua tipagem é forte e dinâmica, com isso, analise o trecho de código abaixo:",
      "options": [
        "I, II e III, apenas.",
        "I e III, apenas.",
        "I, II e IV, apenas.",
        "II e IV, apenas.",
        "I e II, apenas."
      ],
      "answer": 2,
      "source": "WhatsApp Image 2026-11-25 at 18.33.00 (1).jpeg · pergunta 3",
      "solution": {
        "principle": "Na primeira atribuição, var recebe a string \"10\" e o primeiro print funciona. Na segunda recebe o inteiro 10. A tentativa de concatenar texto e inteiro com + causa TypeError.",
        "steps": [
          "I é verdadeira. Em var = \"10\", as aspas fazem o valor ser uma string.",
          "II é verdadeira. Em var = 10, sem aspas, o novo valor associado a var é um inteiro.",
          "III é falsa. No primeiro print, \"Valor\" e \"10\" são strings e o + produz Valor10.",
          "IV é verdadeira. Na segunda saída, \"Valor\" + 10 gera TypeError. Assim, ficam I, II e IV."
        ]
      },
      "prompt": "Baseado nesse trecho de código, analise as seguintes afirmações:\n\nI. A variável var é do tipo string após a primeira atribuição.\n\nII. A variável var é do tipo int (inteira) após a segunda atribuição.\n\nIII. O primeiro comando de saída (print) não consegue apresentar o valor da variável var, pois apresenta um erro.\n\nIV. O segundo comando de saída (print) não consegue apresentar o valor da variável var, pois apresenta um erro.\n\nÉ correto o que se afirma em",
      "materialKey": true,
      "figures": [
        {
          "file": "tipagem-var.png",
          "width": 237,
          "height": 99,
          "alt": "var = \"10\"\nprint(\"Valor\"+var)\nvar = 10\nprint(\"Valor\"+var)"
        }
      ]
    },
    {
      "id": "concatenacao-var",
      "topic": "Fundamentos de Python",
      "stem": "Analise o trecho de código na linguagem Python abaixo:",
      "options": [
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "As asserções I e II são proposições falsas."
      ],
      "answer": 0,
      "source": "sadasdasd.pdf · pp. 4–5, pergunta 4",
      "solution": {
        "principle": "As duas asserções são verdadeiras. Para manter a concatenação com + na segunda saída, é preciso converter o inteiro 20 para texto, por exemplo com str(var).",
        "steps": [
          "var = \"20\" associa uma string ao nome var. O primeiro print concatena dois textos e exibe Valor20.",
          "var = 20 troca o valor associado ao nome por um inteiro. Isso torna a asserção II verdadeira.",
          "Para manter o + como concatenação na segunda saída, use \"Valor\" + str(var). Essa necessidade vem da troca de tipo, portanto II explica I."
        ]
      },
      "prompt": "Considerando o trecho de código acima, avalie as asserções a seguir e a relação proposta entre elas.\n\nI. No segundo comando de saída é necessário realizar a conversão da variável var pra string antes de concatenar com o texto “Valor”.\n\nPORQUE\n\nII. A variável var se inicia como string na sua primeira atribuição, mas na sua segunda atribuição ela sofre alteração de tipagem tornando-se inteira.\n\nA respeito dessas asserções, assinale a opção correta:",
      "materialKey": true,
      "figures": [
        {
          "file": "concatenacao-var.png",
          "width": 272,
          "height": 112,
          "alt": "var = \"20\"\nprint(\"Valor\"+var)\nvar = 20\nprint(\"Valor\"+var)"
        }
      ]
    },
    {
      "id": "juros-simples",
      "topic": "Fundamentos de Python",
      "stem": "Analise o trecho de código na linguagem Python:",
      "options": [
        "V, F, V, F, V.",
        "F, F, F, V, V.",
        "F, F, F, F, V.",
        "V, F, V, F, F.",
        "V, V, F, F, F."
      ],
      "answer": 1,
      "source": "WhatsApp Image 2026-11-25 at 18.33.00 (2).jpeg · pergunta 4 / sadasdasd.pdf · p. 3, pergunta 3",
      "solution": {
        "principle": "O gabarito confirmado é F, F, F, V, V. A segunda afirmação se refere ao valor futuro, calculado e armazenado na variável valor.",
        "steps": [
          "Primeira, falsa. A f-string do último print insere o número armazenado em jurototal e consegue exibi-lo.",
          "Segunda, falsa pelo gabarito confirmado. O penúltimo print usa format(valor) e exibe o montante final. O enunciado chama esse montante de valfuturo, embora o nome no código seja valor.",
          "Terceira, falsa. Os parênteses fazem o investimento i multiplicar todo o fator 1 + (tj/100) × anos. Com i = 1.000, tj = 10 e anos = 2, o resultado é 1.200. Sem o agrupamento, seria 1.000,2.",
          "Quarta, verdadeira. A primeira saída usa .format() e a segunda usa f-string. Ambas exibem seus valores.",
          "Quinta, verdadeira. Há um input() para o investimento, outro para a taxa e outro para os anos. A sequência é F, F, F, V, V."
        ]
      },
      "prompt": "Considerando o trecho de código acima, analise as afirmativas abaixo.\n\n( ) O último comando de saída não consegue mostrar o valor da variável jurototal.\n\n( ) O penúltimo comando de saída não consegue mostrar o valor da variável valfuturo.\n\n( ) A remoção dos parênteses no cálculo que é atribuído na variável valor não afeta em nada o seu resultado.\n\n( ) Os comandos de saída tem formatações diferentes, mas apresentam os resultados na tela para o usuário.\n\n( ) Existem três comandos de entrada de dados neste código.\n\nA sequência correta, de cima para baixo, é:",
      "materialKey": "provided",
      "figures": [
        {
          "file": "juros-simples.png",
          "width": 656,
          "height": 194,
          "alt": "i = float(input(\"Investimento Inicial:\"))\ntj = float(input(\"Taxa de Juros (em %) :\"))\nanos = int(input('Anos:'))\nvalor= i*(1+(tj/100)*anos)\njurototal = i*(tj/100)*anos\nprint(\"O valor é de {}\".format(valor))\nprint(f\"Os juros totais é de {jurototal}\")"
        }
      ]
    },
    {
      "id": "indentacao-assercoes-falsas",
      "topic": "Fundamentos de Python",
      "stem": "A linguagem Python é interpretada com fácil portabilidade entre os sistemas operacionais que permite através de simples expressões e instruções gerar códigos para aplicações para as diversas finalidades como para inteligência artificial, big data, páginas web, microcontroladores, entre outros, está se expandindo no cenário científico e comercial. Neste contexto, avalie as asserções a seguir e a relação proposta entre elas.\n\nI. A indentação não tem relevância nos blocos de comandos da linguagem Python.\n\nPORQUE\n\nII. Na linguagem Python a indentação representa somente uma forma visual de organizar os códigos, não passando somente de uma boa prática para o programador.\n\nA respeito dessas asserções, assinale a opção correta:",
      "options": [
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições falsas."
      ],
      "answer": 4,
      "source": "WhatsApp Image 2026-11-29 at 23.42.38.jpeg · pergunta 1",
      "solution": {
        "principle": "Em Python, o recuo no início da linha faz parte da sintaxe dos blocos.",
        "steps": [
          "Em um if escrito em várias linhas, as instruções recuadas pertencem ao bloco da condição. Por isso a asserção I é falsa.",
          "Quando o recuo volta ao nível anterior, a instrução seguinte fica fora do bloco. A posição do recuo pode mudar quais linhas são executadas.",
          "Se o corpo do bloco deveria estar recuado e aparece alinhado com o if, o interpretador pode gerar IndentationError. Por fazer parte da sintaxe, a indentação vai além da organização visual. A asserção II também é falsa."
        ]
      },
      "materialKey": true
    },
    {
      "id": "print-inteiro",
      "topic": "Fundamentos de Python",
      "stem": "Em qualquer linguagem de programação os comandos de entrada de saída proporcionam o recurso de interação com o usuário, permitindo coletar informações e mostrar informações necessárias. Com isso, determine qual das alternativas corresponde a forma correta mostrar o valor de uma variável do tipo inteira na tela para usuário.",
      "options": [
        "print(\"Valor: \" var)",
        "print(\"Valor: \",var)",
        "printf(\"Valor: %s\",var)"
      ],
      "answer": 1,
      "source": "WhatsApp Image 2026-12-01 at 07.58.18 (3).jpeg · pergunta 4",
      "solution": {
        "principle": "print() pode receber o rótulo e o número como dois argumentos separados por vírgula.",
        "steps": [
          "print() aceita mais de um argumento. Passe o rótulo como texto e var como segundo argumento, com vírgula entre eles.",
          "Quando var vale 42, print(\"Valor: \",var) mostra o rótulo seguido de 42, usando o espaço separador padrão de print().",
          "A primeira opção deixa o texto e var sem vírgula, o que gera erro de sintaxe. printf() não é uma função padrão do Python. A segunda opção usa a chamada correta."
        ]
      },
      "codeOptions": true,
      "materialKey": "provided",
      "stemNotice": "A captura disponível mostra três alternativas."
    },
    {
      "id": "turno",
      "topic": "Estruturas de decisão",
      "stem": "Considere o seguinte trecho de código em Python:",
      "options": [
        "\"Tarde\"",
        "\"Erro de execução\"",
        "\"Indefinido\"",
        "\"Manhã\"",
        "\"Noite\""
      ],
      "answer": 3,
      "source": "Linguagem de programação.pdf · p. 2, questionário 1, questão 2",
      "solution": {
        "principle": "50 % 24 é 2. Esse valor satisfaz 0 <= turno < 8, portanto o programa imprime Manhã.",
        "steps": [
          "Divida 50 por 24. Passam duas jornadas completas de 24 horas, que somam 48, e restam 2 horas.",
          "O operador % devolve essa sobra. Assim, turno vale 2 e a condição 0 <= 2 < 8 é verdadeira.",
          "O primeiro ramo imprime Manhã. Como ele já foi escolhido, o elif e o else são pulados."
        ]
      },
      "prompt": "O código utiliza o operador de resto da divisão (%) para determinar o turno em que a máquina está em operação após um certo número total de horas trabalhadas. Considerando total_horas = 50, qual será a saída do programa?",
      "figures": [
        {
          "file": "turno.png",
          "width": 477,
          "height": 490,
          "alt": "total_horas = 50\nturno = total_horas % 24\nif 0 <= turno < 8:\n    print(\"Manhã\")\nelif 8 <= turno < 16:\n    print(\"Tarde\")\nelse:\n    print(\"Noite\")"
        }
      ]
    },
    {
      "id": "elif-else",
      "topic": "Estruturas de decisão",
      "stem": "Na lógica computacional, as estruturas de decisão são importantes para executar as instruções adequadas para as determinadas condições estabelecidas pelo desenvolvedor, avalie as asserções a seguir e a relação proposta entre elas.\n\nI. Na linguagem Python, se na estrutura de decisão if-elif-else não tiver nenhuma condição verdadeira o bloco else será executado.\n\nPORQUE\n\nII. Na estrutura de decisão if-elif-else presente na linguagem Python, se a condição if for verdadeira, ela irá verificar a condição do elif, seguindo a ordem de baixo para cima, caso nenhuma das condições seja verdadeira, o bloco else será executado.\n\nA respeito dessas asserções, assinale a opção correta:",
      "options": [
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições falsas.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I."
      ],
      "answer": 0,
      "source": "WhatsApp Image 2026-11-23 at 20.07.56 (1).jpeg · pergunta 4 / WhatsApp Image 2026-11-25 at 22.37.24 (3).jpeg · pergunta 2",
      "solution": {
        "principle": "As condições são avaliadas na ordem em que aparecem. O primeiro bloco cuja condição é verdadeira é executado. O else é usado quando todas as condições são falsas.",
        "steps": [
          "O Python testa primeiro a condição do if. Se for verdadeira, executa esse ramo e sai da cadeia.",
          "Cada elif é testado na ordem em que está escrito, somente se os anteriores falharem. Isso contradiz a ideia de testar de baixo para cima na asserção II.",
          "Se todas as condições forem falsas, o else é executado. Portanto, I é verdadeira e II é falsa."
        ]
      },
      "materialKey": true
    },
    {
      "id": "if-constante",
      "topic": "Estruturas de decisão",
      "stem": "Analise o trecho de código abaixo da linguagem Python:",
      "options": [
        "I e III, apenas.",
        "II e IV, apenas.",
        "I e II, apenas.",
        "I, II e IV, apenas.",
        "I, II e III, apenas."
      ],
      "answer": 1,
      "source": "sadasdasd.pdf · pp. 1–2, pergunta 2",
      "solution": {
        "principle": "Em uma condição, 1 é verdadeiro. Com qualquer inteiro válido digitado, a execução entra em if 1 e imprime “um”. Para testar a entrada, as condições precisam usar var.",
        "steps": [
          "A linha inicial lê um inteiro e o guarda em var. O teste seguinte usa apenas o número 1, que conta como verdadeiro em uma condição.",
          "O primeiro ramo é escolhido para qualquer inteiro válido, inclusive 3. A saída é “um”. Assim, I e III são falsas e II é verdadeira.",
          "Para escolher um ramo de acordo com a entrada, seria preciso comparar var, por exemplo com if var == 1:. A IV é verdadeira."
        ]
      },
      "prompt": "Baseado nesse trecho de código, analise as seguintes afirmações:\n\nI. Apresenta erro de sintaxe, por isso não é executado.\n\nII. Não importa o número que o usuário digite, sempre será exibido “um”.\n\nIII. Se o usuário digitar o valor 3 será exibido na tela o texto “outro”.\n\nIV. Se o programador deseja comparar o que usuário digitou, faltou acrescentar a condição na estrutura de decisão.\n\nÉ correto o que se afirma em",
      "materialKey": true,
      "figures": [
        {
          "file": "if-constante.png",
          "width": 580,
          "height": 217,
          "alt": "var=int(input(\"Digite um valor:\"))\nif 1:\n    print(\"um\")\nelif 2:\n    print(\"dois\")\nelse:\n    print(\"outro\")"
        }
      ]
    },
    {
      "id": "switch-match",
      "topic": "Estruturas de decisão",
      "stem": "Analise o trecho de código abaixo da linguagem Python:",
      "options": [
        "I e III, apenas.",
        "I e II, apenas.",
        "II e IV, apenas.",
        "I, II e IV, apenas.",
        "I, II e III, apenas."
      ],
      "answer": 3,
      "source": "Linguagem de programação.pdf · p. 3, questionário 1, questão 4 / 000.pdf · p. 3, pergunta 4",
      "solution": {
        "principle": "Em Python 3.10 ou posterior, a seleção estrutural usa match e o caso padrão pode usar case _. A primeira linha converte a entrada em int se avaliada isoladamente. Como o trecho completo tem SyntaxError, a atribuição não chega a ser executada.",
        "steps": [
          "I é verdadeira na interpretação da questão. A estrutura de Python para esses casos usa match var: em Python 3.10 ou posterior.",
          "II é aceita considerando a primeira linha isoladamente. int(input(...)) converte a entrada em inteiro. O trecho completo, como mostrado, falha na análise sintática antes de fazer a atribuição.",
          "III é falsa. O match executa o primeiro caso que combina e segue após a estrutura. Nenhum break é necessário para encerrar esses casos.",
          "IV é verdadeira. O caso padrão de match pode ser escrito como case _: no final. Assim, o gabarito reúne I, II e IV."
        ]
      },
      "prompt": "Baseado nesse trecho de código, analise as seguintes afirmações:\n\nI. A estrutura de seleção switch apresentada não existe, ela deve ser substituída por match.\n\nII. A variável var recebe a atribuição de um número inteiro digitado pelo usuário.\n\nIII. É necessário adicionar a palavra break ao final de cada caso, portanto, é necessário adicionar o comando break três vezes.\n\nIV. O caso default apresentado não existe, ele dever substituído por “case _”.\n\nÉ correto o que se afirma em",
      "materialKey": true,
      "figures": [
        {
          "file": "switch-match.png",
          "width": 753,
          "height": 335,
          "alt": "var=int(input(\"Digite um valor:\"))\nswitch(var):\n    case 1:\n        print(\"Um\")\n    case 2:\n        print(\"Dois\")\n    default:\n        print(\"Outro\")"
        }
      ]
    },
    {
      "id": "menor-maior",
      "topic": "Estruturas de decisão",
      "stem": "Analise o trecho de código na linguagem Python:",
      "options": [
        "V, F, V, F, F.",
        "F, F, F, F, V.",
        "V, V, F, V, F.",
        "F, F, V, V, F.",
        "V, F, V, F, V."
      ],
      "answer": 3,
      "source": "WhatsApp Image 2026-11-25 at 22.37.25 (1).jpeg · pergunta 5 / sadasdasd.pdf · pp. 5–6, pergunta 5",
      "solution": {
        "principle": "A apostila da disciplina chama if/else de estrutura composta e if/elif de decisão encadeada. Um else simples executaria também quando a == b, por isso a segunda afirmação é falsa na classificação da disciplina.",
        "steps": [
          "As duas condições if são sintaticamente válidas sem else. Logo, a primeira afirmação é falsa.",
          "Se a e b forem iguais, os dois testes são falsos. Um if/else simples executaria o else nessa situação. Pela classificação da apostila, a segunda é falsa e a terceira é verdadeira quanto à saída da comparação.",
          "Quando os valores são diferentes, apenas um dos testes é verdadeiro. Nesse ramo, a quebra de linha separa Menor de Maior e a f-string exibe os dois valores.",
          "A quarta afirmação é verdadeira e a quinta é falsa. A sequência é F, F, V, V, F."
        ]
      },
      "prompt": "Considerando o trecho de código acima, analise as afirmativas abaixo.\n\n( ) O programa não executa, pois está faltando o comando else.\n\n( ) As duas estruturas de decisão simples poderia ser substituída por uma estrutura de decisão composta e teria a mesma saída.\n\n( ) O programa não mostra nada para usuário se ele digitar dois valores numéricos iguais.\n\n( ) O programa mostra o menor valor em uma linha e o maior em outra linha.\n\n( ) O programa não apresenta os valores das variáveis a e b na tela.\n\nA sequência correta, de cima para baixo, é:",
      "materialKey": true,
      "figures": [
        {
          "file": "menor-maior.png",
          "width": 553,
          "height": 169,
          "alt": "a=float(input(\"Digite o 1o numero: \"))\nb=float(input(\"Digite o 2o numero: \"))\nif a<b:\n    print(f\"Menor: {a}\\nMaior: {b}\")\nif b<a:\n    print(f\"Menor: {b}\\nMaior: {a}\")"
        }
      ]
    },
    {
      "id": "descontos",
      "topic": "Estruturas de decisão",
      "stem": "U12026.1FC-01M\n\nA automação de processos comerciais é uma prática comum no desenvolvimento de software moderno. Um pequeno varejista solicitou a criação de um script em Python para calcular o valor final de uma compra com base em políticas de desconto escalonados. As regras de negócio definidas são:\n\nO programa deve solicitar ao usuário o valor total da compra.\nSe o valor for maior ou igual a R$ 500,00, o cliente recebe 20% de desconto.\nSe o valor for maior ou igual a R$ 200,00 (e menor que 500), o cliente recebe 10% de desconto.\n\nPara valores inferiores a R$ 200,00, não há desconto.\n\nO programa deve exibir o valor final a ser pago.\n\nConsiderando os fundamentos da linguagem Python, incluindo comandos de entrada e saída, tipagem de variáveis, operadores aritméticos e estrutura condicional, assinale a alternativa que apresenta o trecho de código correto para atender a todas as especificações sem gerar erros de execução.",
      "options": [
        "valor = float(input(\"Digite o valor da compra: \"))\nif valor >= 500:\n    final = valor * 0.80\nelif valor >= 200:\n    final = valor * 0.90\nelse:\n    final = valor\nprint('Valor final:', final)",
        "valor = input('Digite o valor da compra: ')\nif valor >= 500:\n    final = valor - (valor * 0.20)\nelif valor >= 200:\n    final = valor - (valor * 0.10)\nelse:\n    final = valor\nprint('Valor final:\", final)",
        "valor = float(input(\"Digite o valor da compra: \"))\nif valor >= 500:\n    final = valor * 0.80\nelif valor >= 200:\n    final = valor * 0.90\nelse:\n    final = valor\n    print(\"Valor final:', final)",
        "valor = int(input('Digite o valor da compra: \"))\nif valor > 500:\n    final = valor - 20%\nelif valor > 200:\n    final = valor - 10%\nelse:\n    final = valor\nprint(f'Valor final: {final}\")",
        "valor = float(input(\"Digite o valor da compra: \"))\nif valor >= 500:\n    final = valor * 0.20\nelif valor >= 200:\n    final = valor * 0.10\nelse:\n    final = valor\nprint('Valor final:\", final)"
      ],
      "answer": 0,
      "source": "000.pdf · pp. 4–5, pergunta 5",
      "solution": {
        "principle": "A opção confirmada converte a entrada, aplica o desconto da faixa correta e exibe o total em todos os casos.",
        "steps": [
          "float(input(...)) lê o texto digitado e o converte para um número que pode ter centavos.",
          "O primeiro teste é valor >= 500. A partir de R$ 500,00, pagar 80% equivale a receber 20% de desconto. Uma compra de R$ 500,00 fica por R$ 400,00.",
          "Se o primeiro teste falhar, elif valor >= 200 verifica a faixa de R$ 200,00 até abaixo de R$ 500,00. Pagar 90% equivale a receber 10% de desconto. R$ 200,00 vira R$ 180,00.",
          "No else ficam as compras abaixo de R$ 200,00. O código mantém o valor inicial. Uma compra de R$ 199,00 continua em R$ 199,00.",
          "O print está fora dos ramos e a string fecha com a mesma aspa que abriu. Assim, o total é exibido em qualquer faixa."
        ]
      },
      "codeOptions": true,
      "materialKey": "provided"
    },
    {
      "id": "lower-comparacao-m",
      "topic": "Estruturas de decisão",
      "stem": "Analise o trecho de código na linguagem Python:",
      "options": [
        "F, F, F, F, V.",
        "V, F, V, F, F.",
        "V, F, V, F, V.",
        "V, V, F, F, F.",
        "V, F, F, V, V."
      ],
      "answer": 1,
      "source": "WhatsApp Image 2026-11-29 at 09.45.51 (4).jpeg",
      "solution": {
        "principle": "O gabarito segue o valor devolvido por lower() e a comparação exata entre strings.",
        "steps": [
          "A primeira afirmação é verdadeira. lower() devolve as letras em minúsculas e a comparação com “M” maiúsculo sempre falha neste código.",
          "A segunda é falsa. Mesmo digitando “M”, a expressão letra.lower() produz “m”.",
          "A terceira é verdadeira no sentido do gabarito. A conversão ocorre no texto devolvido por lower(). A variável letra ainda guarda o texto digitado.",
          "A leitura literal torna a quarta verdadeira, pois tanto \"M\" quanto 'M' funcionam. O gabarito considera a afirmação falsa ao interpretar que todas as aspas seriam retiradas. Nesse caso, M seria um nome de variável.",
          "A quinta é falsa. O else imprime “outra letra”. A captura marca V, F, V, F, F. A sequência da leitura literal da quarta, V, F, V, V, F, não aparece entre as opções."
        ]
      },
      "prompt": "Considerando o trecho de código acima, analise as afirmativas abaixo.\n\n( ) Nunca será apresentada a mensagem na tela “letra M”.\n\n( ) Se o usuário digitar a letra “M”, será exibida a mensagem “letra M”.\n\n( ) A função lower está transformando todos os caracteres da variável letra em minúsculas.\n\n( ) Não é necessário colocar a letra M em aspas duplas na condição do if.\n\n( ) Nunca será apresentada a mensagem na tela “outra letra”.\n\nA sequência correta, de cima para baixo, é:",
      "materialKey": true,
      "figures": [
        {
          "file": "lower-comparacao-m.png",
          "width": 301,
          "height": 87,
          "alt": "letra=input(\"Digite uma letra: \")\nif letra.lower()==\"M\":\n    print(\"letra M\")\nelse:\n    print(\"outra letra\")"
        }
      ]
    },
    {
      "id": "if-sintaxe",
      "topic": "Estruturas de decisão",
      "stem": "As estruturas de decisão são importantes na lógica computacional para executar as instruções adequadas para as determinadas condições estabelecidas pelo desenvolvedor, na linguagem Python, assim como outras linguagens existem uma sintaxe definida para essas estruturas, dessa forma, determine qual das alternativas corresponde a forma correta de utilizar a estrutura de decisão.",
      "options": [
        "if x>10 { }",
        "if (x>10) then",
        "if (x>10)",
        "if: x>10",
        "if x>10:"
      ],
      "answer": 4,
      "source": "WhatsApp Image 2026-12-01 at 07.58.18 (2).jpeg · pergunta 3",
      "solution": {
        "principle": "Na forma apresentada, o cabeçalho do if precisa da condição seguida de dois-pontos.",
        "steps": [
          "Escreva if e depois a condição. A expressão x > 10 fica verdadeira quando x for maior que 10.",
          "Os dois-pontos aparecem depois da condição. Se o corpo for escrito na linha seguinte, ele deve estar recuado.",
          "Entre as alternativas, apenas if x>10: tem os dois-pontos no lugar correto e dispensa chaves ou then."
        ]
      },
      "codeOptions": true,
      "materialKey": "provided"
    },
    {
      "id": "range",
      "topic": "Estruturas de repetição",
      "stem": "No desenvolvendo um sistema de controle de estoque para uma loja de eletrônicos, que precisa exibir informações sobre os produtos em estoque, incluindo o número de itens em diferentes categorias.\n\nPor isso, a função que gera uma sequência de números a partir do valor de inicial até o valor de final, com incrementos de tamanho de um passo é a função ...",
      "options": [
        "seq(inicio, passo, fim)",
        "range(inicio, passo, fim)",
        "range(inicio, fim, passo)",
        "seq(inicio, fim, passo)",
        "round(inicio, passo, fim)"
      ],
      "answer": 2,
      "source": "sad.pdf · pp. 1–2, pergunta 1",
      "solution": {
        "principle": "range recebe início, limite final e passo, nessa ordem. O limite final fica excluído. Por exemplo, range(1, 5, 2) produz 1 e 3.",
        "steps": [
          "O primeiro argumento de range define o número inicial e o segundo define o limite de parada.",
          "O terceiro argumento é o passo. Em range(1, 6, 2), começar em 1 e somar 2 a cada vez gera 1, 3 e 5.",
          "O limite 6 fica fora da sequência. Entre as opções, range(inicio, fim, passo) é a que coloca os argumentos na ordem pedida."
        ]
      },
      "codeOptions": true,
      "materialKey": true
    },
    {
      "id": "for-range",
      "topic": "Estruturas de repetição",
      "stem": "Considerando que a linguagem Python possui como estrutura de repetição os comandos for e while, em um código que se deseja mostrar na tela do usuário uma sequência de números inteiros iniciando de 1 até 5 de um em um, além do comando print com a variável i sendo inserida dentro do laço, determine qual das alternativas corresponde a forma correta usar a estrutura de repetição for.",
      "options": [
        "for i in range(1, 6):",
        "for i = 1 to 6:",
        "for i in range(1, 6)",
        "for i in range(1 to 6):",
        "for i in range[1, 6]"
      ],
      "answer": 0,
      "source": "WhatsApp Image 2026-11-25 at 18.30.59 (1).jpeg · pergunta 3",
      "solution": {
        "principle": "range(1, 6) percorre 1, 2, 3, 4 e 5. Os dois-pontos abrem o bloco indentado do for.",
        "steps": [
          "Para começar em 1 e incluir 5, use range(1, 6). O 6 é o limite excluído e o passo padrão é 1.",
          "Na construção for i in range(1, 6):, i recebe cada número da sequência. Os dois-pontos marcam o começo do bloco.",
          "O print(i), já indicado no enunciado, fica recuado dentro desse bloco e mostra 1, 2, 3, 4 e 5."
        ]
      },
      "codeOptions": true,
      "materialKey": true
    },
    {
      "id": "while-sintaxe",
      "topic": "Estruturas de repetição",
      "stem": "Sabendo que as estruturas de repetição são itens essenciais na programação, em um código que se deseja mostrar na tela do usuário uma sequência de números inteiros iniciando de 1 até 5 de um em um, determine qual das alternativas corresponde a forma correta usar a estrutura de repetição while.",
      "options": [
        "i=1\nwhile i < 5\n    print(i)\n    i += 1",
        "while i not 5:\n    print(i)\n    i += 1",
        "i=1\nwhile i <= 5:\n    print(i)\n    i += 1",
        "while i in range(6):\n    print(i)",
        "i=1\nwhile i < 5:\n    print(i)\n    i++"
      ],
      "answer": 2,
      "source": "sad.pdf · pp. 3–4, pergunta 5",
      "solution": {
        "principle": "O contador começa em 1. A condição i <= 5 inclui o 5 e i += 1 atualiza o contador depois de cada impressão.",
        "steps": [
          "Inicie i com 1 antes do while. O primeiro teste i <= 5 é verdadeiro e o bloco imprime 1.",
          "A linha i += 1 aumenta o valor após cada saída. Quando i vale 5, a condição ainda é verdadeira e o 5 também é impresso.",
          "Depois disso, i passa a 6 e o laço termina. A opção com i < 5 excluiria o 5 mesmo se o restante estivesse válido. Python também usa i += 1 em vez de i++."
        ]
      },
      "codeOptions": true,
      "materialKey": true,
      "optionFigures": [
        {
          "file": "while-sintaxe-opcao-1.png",
          "width": 203,
          "height": 112
        },
        {
          "file": "while-sintaxe-opcao-2.png",
          "width": 225,
          "height": 77
        },
        {
          "file": "while-sintaxe-opcao-3.png",
          "width": 209,
          "height": 114
        },
        null,
        {
          "file": "while-sintaxe-opcao-5.png",
          "width": 205,
          "height": 108
        }
      ]
    },
    {
      "id": "while-infinito",
      "topic": "Estruturas de repetição",
      "stem": "Em Python, a estrutura de repetição while é utilizada para executar um bloco de código enquanto uma condição específica for verdadeira. É importante garantir que dentro do bloco de código ocorra uma alteração na(s) variável(eis) que afeta(m) a condição de parada do while, caso contrário, o loop pode se tornar ...",
      "options": [
        "indefinido.",
        "interrompido.",
        "limitado.",
        "infinito.",
        "imutável."
      ],
      "answer": 3,
      "source": "WhatsApp Image 2026-11-25 at 18.30.59.jpeg · pergunta 1",
      "solution": {
        "principle": "Se a condição continuar verdadeira e a execução do laço seguir normalmente, ele pode repetir indefinidamente.",
        "steps": [
          "A condição do while é reavaliada antes de começar cada iteração.",
          "Imagine i = 1 e while i <= 5: com um corpo que apenas imprime i. Como i fica em 1, toda nova avaliação continua verdadeira.",
          "Sem alguma alteração na condição ou uma saída como break, a repetição pode continuar sem fim. Por isso a opção é “infinito”."
        ]
      },
      "materialKey": true
    },
    {
      "id": "while-contagem",
      "topic": "Estruturas de repetição",
      "stem": "Analise o trecho de código abaixo da linguagem Python:",
      "options": [
        "III e IV, apenas.",
        "I, II e III, apenas.",
        "I, II e IV, apenas.",
        "I e II, apenas.",
        "II e III, apenas."
      ],
      "answer": 0,
      "source": "WhatsApp Image 2026-11-23 at 22.30.22.jpeg · pergunta 4 / Linguagem de programação.pdf · p. 4, questionário 2, questão 1",
      "solution": {
        "principle": "count começa em 1, aumenta em 1 a cada iteração e o laço inclui count == 5 porque usa <=. Quando count chega a 6, o laço termina.",
        "steps": [
          "A atribuição count = 1 confirma III. O ponto de partida é 1.",
          "A condição usa <=, que inclui o 5. A I falha ao dizer que count deve ser estritamente menor que 5.",
          "count += 1 confirma IV. Depois de imprimir 5, count vira 6 e o próximo teste falha. Isso torna II falsa."
        ]
      },
      "prompt": "Baseado nesse trecho de código, analise as seguintes afirmações:\n\nI. O laço while é executado enquanto o valor de count for menor a 5.\n\nII. O loop será executado indefinidamente, pois não há um incremento na variável count.\n\nIII. O código define uma variável chamada count com o valor inicial de 1.\n\nIV. A variável count é incrementada em 1 a cada iteração do loop.\n\nÉ correto o que se afirma em:",
      "materialKey": true,
      "figures": [
        {
          "file": "while-contagem.png",
          "width": 435,
          "height": 115,
          "alt": "count = 1\nwhile count <= 5:\n    print(\"Contagem:\", count)\n    count += 1"
        }
      ]
    },
    {
      "id": "for-while",
      "topic": "Estruturas de repetição",
      "stem": "As estruturas de repetição são itens fundamentais nas linguagens de programação, permitindo que realizem repetidamente blocos de comandos, por isso, na linguagem python não é diferente, ofertando esse recurso.\n\nI. As estruturas de repetição for e while são utilizadas em Python para executar um bloco de código repetidamente com base em uma condição ou um conjunto de valores.\n\nPORQUE\n\nII. A estrutura de repetição for permite a iteração diretamente sobre elementos de uma sequência, eliminando a necessidade de controlar um contador.\n\nA respeito dessas asserções, assinale a opção correta:",
      "options": [
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "As asserções I e II são proposições falsas."
      ],
      "answer": 2,
      "source": "WhatsApp Image 2026-11-23 at 22.30.22 (1).jpeg · pergunta 5",
      "solution": {
        "principle": "As duas asserções são verdadeiras. A II descreve a iteração direta do for e a I descreve o funcionamento tanto do for quanto do while.",
        "steps": [
          "A I é verdadeira. Um while repete enquanto sua condição for verdadeira. Um for em Python repete à medida que recebe itens de um iterável.",
          "A II também é verdadeira. Em for fruta in frutas:, cada fruta é recebida diretamente sem um contador manual.",
          "A II descreve uma característica do for. Como a I também trata do while, a II não explica a afirmação inteira."
        ]
      },
      "materialKey": true
    },
    {
      "id": "contagem-menores",
      "topic": "Estruturas de repetição",
      "stem": "U022026.1FC-01M\n\nObserve o seguinte código:",
      "options": [
        "O código soma todos os números da lista que são maiores do que 10 e armazena o total na variável contagem.",
        "O programa remove da lista original todos os números que são menores do que 10 através da variável contagem.",
        "A variável contagem será multiplicada pelo valor de n toda vez que a condição do if for verdadeira.",
        "O laço for interrompe sua execução assim que encontra o primeiro número menor do que 10 na lista.",
        "O código percorre a lista numeros e conta quantos elementos possuem um valor menor do que 10."
      ],
      "answer": 4,
      "source": "Linguagem de programação.pdf · pp. 4–5, questionário 2, questão 2",
      "solution": {
        "principle": "O contador aumenta em 1 para cada elemento menor que 10. Os elementos 5, 8 e 3 satisfazem a condição, então contagem termina em 3.",
        "steps": [
          "Comece com contagem = 0 e percorra 12, 5, 8, 20, 3 e 15, nessa ordem.",
          "Somente 5, 8 e 3 passam no teste n < 10. A cada um deles, o contador sobe uma unidade, chegando a 3.",
          "A instrução soma 1 ao contador. Se somasse os próprios valores, a conta seria 5 + 8 + 3 = 16. O código conta três elementos e mantém a lista original."
        ]
      },
      "prompt": "Com base na lógica do código acima, assinale a alternativa que descreve corretamente o que o programa faz:",
      "figures": [
        {
          "file": "contagem-menores.png",
          "width": 427,
          "height": 269,
          "alt": "contagem = 0\nnumeros = [12, 5, 8, 20, 3, 15]\nfor n in numeros:\n    if n < 10:\n        contagem = contagem + 1"
        }
      ]
    },
    {
      "id": "soma-pares",
      "topic": "Estruturas de repetição",
      "stem": "U022026.1FC-02M\n\nObserve o seguinte código em Python:",
      "options": [
        "I, II, III e IV.",
        "I e II, apenas.",
        "III e IV, apenas.",
        "II e III, apenas.",
        "I, III e IV, apenas."
      ],
      "answer": 4,
      "source": "WhatsApp Image 2026-11-25 at 18.31.00.jpeg · pergunta 4",
      "solution": {
        "principle": "O for percorre todos os elementos. item % 2 == 0 reconhece os pares e só então a atribuição soma o item. O acumulador termina com 10 + 20 + 30 = 60.",
        "steps": [
          "I é verdadeira. A cada iteração, item recebe o próximo valor de valores.",
          "II é falsa. item % 2 == 0 testa se a divisão por 2 deixa resto zero, o que caracteriza números pares.",
          "III é verdadeira. A atribuição soma_pares += item está dentro do if e só ocorre quando seu teste passa.",
          "IV é verdadeira. O acumulador vai de 0 para 10, depois 30 e por fim 60, somando apenas 10, 20 e 30."
        ]
      },
      "prompt": "Com base no código acima, avalie as afirmações a seguir:\nI. A linha for item in valores: percorre a lista do início ao fim, atribuindo o valor de cada elemento à variável item a cada iteração.\nII. A expressão item % 2 == 0 é utilizada para filtrar apenas os números ímpares presentes na lista valores.\nIII. A instrução soma_pares += item só é executada quando a condição definida no if é considerada verdadeira pelo interpretador.\nIV. A variável soma_pares funciona como um acumulador que, ao final do programa, conterá a soma dos números 10, 20 e 30.\n\nÉ correto o que se afirma em:",
      "materialKey": true,
      "figures": [
        {
          "file": "soma-pares.png",
          "width": 272,
          "height": 200,
          "alt": "valores = [10, 15, 20, 25, 30]\nsoma_pares = 0\nfor item in valores:\n    if item % 2 == 0:\n        soma_pares += item"
        }
      ]
    },
    {
      "id": "dobro-lista",
      "topic": "Estruturas de repetição",
      "stem": "Analise o trecho de código abaixo da linguagem Python:",
      "options": [
        "I e II, apenas.",
        "I e IV, apenas.",
        "I, II e IV, apenas.",
        "II e III, apenas.",
        "I, II e III, apenas."
      ],
      "answer": 1,
      "source": "000.pdf · p. 6, pergunta 2",
      "solution": {
        "principle": "O for percorre os cinco valores da lista. num recebe o elemento da vez, que é multiplicado por 2 e exibido. A saída é 2, 4, 6, 8 e 10, em linhas distintas.",
        "steps": [
          "A lista contém os cinco valores inteiros de 1 a 5, portanto I é verdadeira.",
          "O for termina quando acaba a lista, então II é falsa. num recebe o valor do elemento. Quando num recebe 1, por exemplo, o índice do item é 0. Isso torna III falsa.",
          "print(num * 2) mostra o dobro de cada item. As saídas são 2, 4, 6, 8 e 10. Assim, IV também é verdadeira."
        ]
      },
      "prompt": "Baseado nesse trecho de código, analise as seguintes afirmações:\n\nI. O código cria uma lista chamada numbers com os valores de 1 a 5.\n\nII. O código realiza um loop infinito, pois não há uma condição de parada definida.\n\nIII. A variável num contém o índice do elemento atual durante cada iteração do laço.\n\nIV. Dentro do laço, cada número da lista é multiplicado por 2 e exibido para o usuário.\n\nÉ correto o que se afirma em:",
      "materialKey": true,
      "figures": [
        {
          "file": "dobro-lista.png",
          "width": 488,
          "height": 118,
          "alt": "numbers = [1, 2, 3, 4, 5]\nfor num in numbers:\n    print(num * 2)"
        }
      ]
    },
    {
      "id": "for-continue",
      "topic": "Estruturas de repetição",
      "stem": "Analise o trecho de código abaixo da linguagem Python:",
      "options": [
        "I, II e IV, apenas.",
        "II e III, apenas.",
        "I e II, apenas.",
        "I, II e III, apenas.",
        "III e IV, apenas."
      ],
      "answer": 2,
      "source": "000.pdf · p. 8, pergunta 5",
      "solution": {
        "principle": "O laço visita 1 a 5. Quando num é 3, imprime a mensagem e passa à iteração seguinte. A outra impressão ocorre nas iterações de 1, 2, 4 e 5.",
        "steps": [
          "range(1, 6) fornece os números de 1 a 5. O limite 6 é excluído, o que confirma I.",
          "Quando num vale 3, aparece “Pulando o número 3.”. Depois, continue passa direto para a próxima iteração, confirmando II.",
          "Nas demais iterações aparece “Número:” seguido de 1, 2, 4 ou 5. Como o laço continua e imprime outras linhas, III e IV são falsas."
        ]
      },
      "prompt": "Baseado nesse trecho de código, analise as seguintes afirmações:\n\nI. O código define um loop for que itera sobre os números de 1 a 5.\n\nII. Se o valor da variável num for igual a 3, o programa exibirá \"Pulando o número 3.\" e continuará para a próxima iteração.\n\nIII. O uso do continue interromperá completamente o loop for, encerrando a execução do código.\n\nIV. O código imprimirá somente o número 3.\n\nÉ correto o que se afirma em:",
      "materialKey": true,
      "figures": [
        {
          "file": "for-continue.png",
          "width": 463,
          "height": 121,
          "alt": "for num in range(1, 6):\n    if num == 3:\n        print(\"Pulando o número 3.\")\n        continue\n    print(\"Número:\", num)"
        }
      ]
    },
    {
      "id": "tarefas",
      "topic": "Estruturas de repetição",
      "stem": "Durante o desenvolvimento de um sistema de gerenciamento de tarefas em Python, você está implementando um loop que itera sobre uma lista de tarefas a serem realizadas. Durante a iteração, você deseja aplicar condições especiais usando os comandos break e continue para controlar o fluxo do loop. Analise o seguinte código em Python:",
      "options": [
        "V, F, V, F, V.",
        "V, V, F, F, F.",
        "V, F, F, V, V.",
        "V, V, V, F, F.",
        "F, F, F, F, V."
      ],
      "answer": 3,
      "source": "WhatsApp Image 2026-11-28 at 09.41.32 (1).jpeg",
      "solution": {
        "principle": "Ao encontrar Exercitar, o código imprime o aviso e usa continue para pular para a próxima tarefa. Em Descansar, imprime outro aviso e usa break para sair. A tarefa Ler fica sem execução.",
        "steps": [
          "Estudar e Trabalhar passam pelos testes e chegam ao print “Realizando a tarefa:”.",
          "Exercitar imprime o aviso e continue pula o restante dessa volta. As afirmações 1 e 2 são verdadeiras.",
          "Descansar imprime a mensagem de encerramento e break interrompe todo o laço. A terceira é verdadeira e Ler fica sem execução.",
          "A ordem funciona e o laço não imprime todas as tarefas como realizadas. As duas últimas são falsas, dando V, V, V, F, F."
        ]
      },
      "prompt": "Com base no código acima, avalie as afirmações a seguir:\n\n( ) O loop itera sobre a lista de tarefas e, ao encontrar a tarefa \"Exercitar\", a mensagem \"Pulando a tarefa de exercitar.\" é exibida.\n\n( ) O comando continue é utilizado para interromper a iteração atual e prosseguir para a próxima tarefa, mesmo que a tarefa seja \"Exercitar\".\n\n( ) Se a tarefa \"Descansar\" for encontrada, a mensagem \"Tarefas concluídas. Encerrando.\" é exibida e o loop é encerrado.\n\n( ) O código não funcionará corretamente, pois a ordem das condições está incorreta.\n\n( ) O código imprimirá todas as tarefas, incluindo a \"Exercitar\" e a \"Descansar\", sem interrupções.\n\nA sequência correta, de cima para baixo, é:",
      "materialKey": true,
      "figures": [
        {
          "file": "tarefas.png",
          "width": 472,
          "height": 195,
          "alt": "tarefas = [\"Estudar\", \"Trabalhar\",\n \"Exercitar\", \"Descansar\", \"Ler\"]\nfor tarefa in tarefas:\n    if tarefa == \"Exercitar\":\n        print(\"Pulando a tarefa de exercitar.\")\n        continue\n    elif tarefa == \"Descansar\":\n        print(\"Tarefas concluídas. Encerrando.\")\n        break\n    print(\"Realizando a tarefa:\", tarefa)"
        }
      ]
    },
    {
      "id": "while-sair",
      "topic": "Estruturas de repetição",
      "stem": "Analise o trecho de código abaixo da linguagem Python:",
      "options": [
        "I e II, apenas.",
        "II e III, apenas.",
        "I, II e III, apenas.",
        "I, II e IV, apenas.",
        "III e IV, apenas."
      ],
      "answer": 0,
      "source": "WhatsApp Image 2026-11-28 at 09.41.32.jpeg",
      "solution": {
        "principle": "A plataforma assinala I e II. A apostila usa “loop infinito” para um while True com saída por escolha do usuário. Neste exemplo, break encerra o laço quando a entrada convertida por lower() for \"sair\", inclusive se o usuário digitar SAIR.",
        "steps": [
          "O teste de repetição é o próprio True. A apostila chama esse formato de loop infinito. Aqui existe uma saída explícita com break, o que explica a leitura de I no gabarito.",
          "A entrada passa por lower(). Digitar sair, Sair ou SAIR satisfaz o teste e termina o laço. Assim, a II descreve o comando de saída e a III é falsa.",
          "Uma entrada como continuar gera o aviso e uma nova tentativa. O laço pode rodar várias vezes, então IV é falsa."
        ]
      },
      "prompt": "Baseado nesse trecho de código, analise as seguintes afirmações:\n\nI. O código cria um laço while True, que é um loop infinito.\n\nII. O usuário deve digitar \"sair\" para encerrar o loop e o programa.\n\nIII. Se o usuário inserir \"sair\" em letras que não sejam todas minúsculas, o programa exibirá \"Comando inválido. Tente novamente.\" e executará novamente o loop.\n\nIV. O loop será executado apenas uma vez, mesmo que o usuário insira \"sair\".\n\nÉ correto o que se afirma em:",
      "materialKey": true,
      "figures": [
        {
          "file": "while-sair.png",
          "width": 444,
          "height": 119,
          "alt": "while True:\n    user_input = input(\"Digite 'sair' p/ encerrar: \")\n    if user_input.lower() == 'sair':\n        print(\"Encerrando o programa.\")\n        break\n    else:\n        print(\"Comando inválido. Tente novamente.\")"
        }
      ]
    },
    {
      "id": "fatorial",
      "topic": "Estruturas de repetição",
      "stem": "Considere o programa em Python para calcular o fatorial de um número inteiro não negativo. O fatorial de um número é o produto de todos os números inteiros positivos menores ou iguais a ele. Neste contexto, analise o seguinte código em Python:",
      "options": [
        "F, F, F, F, V.",
        "V, F, V, F, V.",
        "V, V, F, F, F.",
        "V, F, V, V, V.",
        "V, F, F, V, V."
      ],
      "answer": 1,
      "source": "WhatsApp Image 2026-11-28 at 09.41.32 (2).jpeg",
      "solution": {
        "principle": "O fatorial de um inteiro não negativo é calculado multiplicando os inteiros positivos até ele. Para a entrada 0, o laço fica vazio e o resultado permanece 1.",
        "steps": [
          "int(input(...)) lê um inteiro e resultado começa em 1, o elemento neutro da multiplicação. A primeira é verdadeira e a segunda é falsa.",
          "Para numero > 0, range(1, numero + 1) percorre de 1 até numero. O limite numero + 1 fica de fora. Isso confirma a terceira afirmação sobre o intervalo.",
          "resultado *= i significa resultado = resultado * i. Ele multiplica o acumulador pelo valor de i, o que torna a quarta afirmação falsa.",
          "Para 5, o acumulador termina em 1 × 2 × 3 × 4 × 5 = 120. Para 0, o laço fica vazio e o resultado é 1. A quinta é verdadeira."
        ]
      },
      "prompt": "Com base no código acima, avalie as afirmações a seguir:\n\n( ) O código coleta do usuário um número inteiro.\n\n( ) A variável resultado é inicializada com o valor 0.\n\n( ) O laço for itera sobre os números no intervalo de 1 até o número fornecido pelo usuário.\n\n( ) O operador *= é usado para atribuir o valor atual da variável i.\n\n( ) O código calculará corretamente o fatorial do número fornecido pelo usuário.\n\nA sequência correta, de cima para baixo, é:",
      "materialKey": true,
      "figures": [
        {
          "file": "fatorial.png",
          "width": 393,
          "height": 77,
          "alt": "numero = int(input(\"Digite um número: \"))\nresultado = 1\nfor i in range(1, numero + 1):\n    resultado *= i"
        }
      ]
    },
    {
      "id": "letras-nomes",
      "topic": "Estruturas de repetição",
      "stem": "U022025.2FC-01M\n\nObserve o seguinte código:",
      "options": [
        "a a",
        "A a",
        "Ana Bruno Carlos",
        "A a a",
        "a A a"
      ],
      "answer": 3,
      "source": "WhatsApp Image 2026-11-23 at 22.30.21 (7).jpeg · pergunta 2",
      "solution": {
        "principle": "Ana fornece A e a, Bruno não tem nenhuma das letras testadas, e Carlos fornece a. O print acrescenta um espaço após cada letra.",
        "steps": [
          "O primeiro for visita os nomes na ordem Ana, Bruno e Carlos. O segundo for verifica uma letra por vez.",
          "Em Ana, passam A e a. Em Bruno, nenhuma letra corresponde. Em Carlos, passa o a.",
          "Cada letra aceita é impressa seguida de um espaço por causa de end=\" \". A sequência visível é A a a."
        ]
      },
      "prompt": "Qual será a saída exibida?",
      "materialKey": true,
      "figures": [
        {
          "file": "letras-nomes.png",
          "width": 326,
          "height": 181,
          "alt": "nomes = [\"Ana\", \"Bruno\", \"Carlos\"]\nfor nome in nomes:\n    for letra in nome:\n        if letra == \"a\" or letra == \"A\":\n            print(letra, end=\" \")"
        }
      ]
    },
    {
      "id": "break-assercoes",
      "topic": "Estruturas de repetição",
      "stem": "A linguagem Python não possui a estrutura de repetição de verificação pós execução como a linguagem C e Java que possuem o comando do-while, por isso, muitas vezes são implementados como alternativa um loop infinito juntamente com uma condição com o comando break. Neste contexto, analise as asserções sobre o comando break.\n\nI. O comando break em Python é usado para interromper imediatamente a execução de um loop.\n\nPORQUE\n\nII. O comando break em Python permitindo pular a iteração do loop antes que ela finalize, continuando o loop.\n\nA respeito dessas asserções, assinale a opção correta:",
      "options": [
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "As asserções I e II são proposições falsas.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira."
      ],
      "answer": 2,
      "source": "WhatsApp Image 2026-11-29 at 09.49.47.jpeg",
      "solution": {
        "principle": "O break encerra o laço em que é executado. O continue pula o restante da iteração atual.",
        "steps": [
          "Quando a execução chega a break, o laço termina naquele ponto. O programa segue pela primeira instrução depois do laço, o que torna a asserção I verdadeira.",
          "Imagine um laço de 1 a 5 que testa o número antes de imprimir. Se o teste mandar executar break no 3, somente 1 e 2 são impressos.",
          "Na mesma posição, continue pularia só o 3 e ainda permitiria imprimir 4 e 5. Esse é o comportamento descrito na asserção II, que é falsa para break."
        ]
      },
      "materialKey": true
    },
    {
      "id": "lower",
      "topic": "Listas, matrizes e strings",
      "stem": "Nas linguagens de programação a manipulação de caracteres é algum comum, pois é necessário coletar informações como nome, descrições, etc. Na linguagem Python, há a diferenciação dos caracteres minúsculos dos maiúsculos, por isso, algumas vezes para realizar a comparação é necessário realizar a conversão desses caracteres, pois a incorreta do usuário pode comprometer o funcionamento do programa, dessa forma, usar a função utilizada para transformar todos os caracteres de uma string em minúsculas é a ...",
      "options": [
        "toupper()",
        "tolower()",
        "lower()",
        "tolow()",
        "upper()"
      ],
      "answer": 2,
      "source": "WhatsApp Image 2026-11-25 at 18.32.59.jpeg · pergunta 1",
      "solution": {
        "principle": "O método str.lower() retorna uma cópia em minúsculas, por exemplo, \"Python\".lower() resulta em \"python\".",
        "steps": [
          "A pergunta pede converter letras para minúsculas. Em Python, o método usado é lower(), aplicado à própria string.",
          "Por exemplo, \"PiZzA\".lower() devolve \"pizza\". O resultado pode ser atribuído a uma variável para usar depois.",
          "upper() faz a conversão para maiúsculas. Isso elimina a alternativa que usa o método inverso."
        ]
      },
      "codeOptions": true,
      "materialKey": true
    },
    {
      "id": "len-string",
      "topic": "Listas, matrizes e strings",
      "stem": "No desenvolvimento de um programa de processamento de textos em Python para uma empresa que oferece serviços de edição de documentos é preciso realizar diversas manipulações em strings, como contagem de palavras, substituição de trechos de texto e formatação. Por isso, para calcular a quantidade de caracteres em uma string na linguagem Python a função utilizada para isso é a...",
      "options": [
        "len()",
        "sum()",
        "length()",
        "tam()",
        "min()"
      ],
      "answer": 0,
      "source": "WhatsApp Image 2026-11-23 at 20.07.58 (2).jpeg · pergunta 3",
      "solution": {
        "principle": "len() devolve o comprimento da string. Por exemplo, len(\"Python\") devolve 6.",
        "steps": [
          "Use len(texto) para descobrir quantos caracteres estão na string.",
          "Por exemplo, \"Oi!\" tem O, i e !, então len(\"Oi!\") vale 3. Espaços também entram na contagem.",
          "sum() soma valores e min() obtém o menor elemento. Entre as opções, len() é a função de comprimento."
        ]
      },
      "codeOptions": true,
      "materialKey": true
    },
    {
      "id": "ultimo-indice",
      "topic": "Listas, matrizes e strings",
      "stem": "Ao desenvolver um aplicativo de gerenciamento de tarefas para uma equipe de desenvolvimento de software, você está trabalhando com strings em Python para manipular informações sobre as tarefas atribuídas a cada membro da equipe. Pois, uma string em Python é uma sequência de caracteres entre aspas simples ou duplas. Essas sequências podem conter letras, dígitos, símbolos e espaços. Para acessar caracteres individuais de uma string, você pode usar a indexação, considerando uma string de tamanho n, onde o primeiro caractere tem índice zero e o último caractere tem índice ...",
      "options": [
        "0 – n.",
        "1 – n.",
        "1 - n-1.",
        "n-1.",
        "-1 – n."
      ],
      "answer": 3,
      "source": "WhatsApp Image 2026-11-25 at 18.30.59.jpeg · pergunta 2",
      "solution": {
        "principle": "Os índices não negativos vão de 0 a n-1. Para uma string não vazia, o último caractere também pode ser acessado pelo índice negativo -1.",
        "steps": [
          "A primeira posição é 0. Em uma string de três caracteres, os índices não negativos são 0, 1 e 2.",
          "Em \"sol\", s ocupa 0, o ocupa 1 e l ocupa 2. O número 2 é 3 − 1.",
          "Logo, para uma string não vazia de tamanho n, a última posição nessa contagem é n − 1. O índice n já está fora da string."
        ]
      },
      "materialKey": true
    },
    {
      "id": "declarar-lista",
      "topic": "Listas, matrizes e strings",
      "stem": "Apesar da linguagem Python não possuir nativamente pura arrays é possível utilizar o seu recurso de lista para realizar operações equivalentes. Por isso, determine qual das alternativas corresponde a forma correta declarar uma lista na linguagem Python.",
      "options": [
        "my_list = (1, 2, 3, 4, 5)",
        "my_list = [1; 2; 3; 4; 5]",
        "my_list = {1, 2, 3, 4, 5}",
        "my_list = 1, 2, 3, 4, 5;",
        "my_list = [1, 2, 3, 4, 5]"
      ],
      "answer": 4,
      "source": "WhatsApp Image 2026-11-23 at 20.07.58 (4).jpeg · pergunta 5",
      "solution": {
        "principle": "Uma lista literal usa colchetes e itens separados por vírgulas. Parênteses ou uma sequência de valores separados por vírgulas podem formar tuplas. As chaves formam um conjunto nesse exemplo.",
        "steps": [
          "Use colchetes para delimitar os elementos e vírgulas para separá-los. [1, 2, 3, 4, 5] atende às duas regras.",
          "A lista entre colchetes com ponto e vírgula é sintaxe inválida. Entre chaves, os números formariam um conjunto.",
          "As alternativas com os valores separados por vírgulas fora dos colchetes produzem tuplas. O nome my_list, por si só, não define o tipo."
        ]
      },
      "codeOptions": true,
      "materialKey": true
    },
    {
      "id": "declarar-matriz",
      "topic": "Listas, matrizes e strings",
      "stem": "A linguagem Python não possuir nativamente pura arrays, entretanto, é possível utilizar o seu recurso de lista para realizar operações equivalentes, no caso de uso de matriz pode ser utilizado lista de listas. Por isso, determine qual das alternativas corresponde a forma correta declarar uma lista de listas na linguagem Python.",
      "options": [
        "matriz = [1, 2, 3, 4, 5, 6, 7, 8, 9]",
        "matriz = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]",
        "matriz = {(1, 2, 3), (4, 5, 6), (7, 8, 9)}",
        "matriz = [(1, 2, 3), (4, 5, 6), (7, 8, 9)]",
        "matriz = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}"
      ],
      "answer": 1,
      "source": "WhatsApp Image 2026-11-23 at 22.30.21 (6).jpeg · pergunta 1",
      "solution": {
        "principle": "O par externo de colchetes cria a lista principal. Cada par interno cria uma lista que representa uma linha.",
        "steps": [
          "Identifique o par externo de colchetes. Ele deve conter as linhas da matriz.",
          "Cada linha também deve ser uma lista entre colchetes. Em [[1, 2, 3], [4, 5, 6], [7, 8, 9]], há três listas internas.",
          "matriz[1] retorna [4, 5, 6], e matriz[1][2] retorna 6. Uma lista plana ou uma lista de tuplas tem uma estrutura diferente da pedida."
        ]
      },
      "codeOptions": true,
      "materialKey": true
    },
    {
      "id": "matriz-indices",
      "topic": "Listas, matrizes e strings",
      "stem": "Os arrays não são um recurso nativo puro na linguagem Python, mas pode ser utilizado por meio de bibliotecas. Entretanto, pode-se usar outros recursos disponível nativamente na linguagem como listas, tuplas e dicionários\n\nI. Em Python, uma lista de listas, é uma estrutura de dados que permite a criação de uma estrutura bidimensional.\n\nPORQUE\n\nII. Em Python, uma lista de listas, assim como um array bidimensional, possui dois índices para representar as posições de cada elemento para realizar a sua manipulação.\n\nA respeito dessas asserções, assinale a opção correta:",
      "options": [
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições falsas.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira."
      ],
      "answer": 3,
      "source": "WhatsApp Image 2026-11-23 at 20.07.58.jpeg · pergunta 1",
      "solution": {
        "principle": "Uma lista externa armazena listas. Em matriz[i][j], i seleciona a linha e j seleciona a posição nessa linha, o que permite representar duas dimensões.",
        "steps": [
          "Uma lista de listas permite organizar dados em linhas. Isso torna a asserção I verdadeira.",
          "No exemplo m = [[1, 2], [3, 4]], m[1] seleciona a segunda linha e m[1][0] seleciona seu primeiro elemento, o 3.",
          "Os dois acessos representam linha e coluna. A asserção II é verdadeira e explica como a estrutura bidimensional citada em I é usada."
        ]
      },
      "materialKey": true
    },
    {
      "id": "listas-dicionarios",
      "topic": "Listas, matrizes e strings",
      "stem": "Na linguagem Python de forma nativa pura o uso de arrays, a não ser que utiliza bibliotecas. Para suprir isso, pode-se usar outros recursos disponível nativamente na linguagem como listas, tuplas e dicionários.\n\nI. Em Python, listas, tuplas e dicionários são estruturas de dados que permitem armazenar e organizar informações de diferentes maneiras.\n\nPORQUE\n\nII. Os dicionários em Python utilizam índices numéricos para acessar seus elementos.\n\nA respeito dessas asserções, assinale a opção correta:",
      "options": [
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições falsas."
      ],
      "answer": 3,
      "source": "WhatsApp Image 2026-11-25 at 22.37.24 (2).jpeg · pergunta 5",
      "solution": {
        "principle": "Listas, tuplas e dicionários organizam dados. O dicionário acessa valores por chaves. Uma chave pode até ser numérica, mas o número representa a chave, independentemente da posição do elemento.",
        "steps": [
          "Uma lista e uma tupla armazenam elementos em ordem. Um dicionário organiza associações entre chaves e valores. A asserção I é verdadeira.",
          "Em [\"Ana\", \"Bia\"][0], 0 é uma posição. Em {\"nome\": \"Ana\"}[\"nome\"], “nome” é a chave procurada.",
          "Em {10: \"Ana\"}[10], 10 continua sendo uma chave, independentemente da ordem dos itens. Por isso a asserção II é falsa."
        ]
      },
      "materialKey": true
    },
    {
      "id": "tabuleiro",
      "topic": "Listas, matrizes e strings",
      "stem": "Foi solicitado a sua equipe um projeto de desenvolvimento de um jogo em Python. O jogo envolve a criação de um tabuleiro onde os jogadores podem mover peças em diferentes posições. Para representar o tabuleiro, você está utilizando uma matriz, uma estrutura bidimensional que armazena informações sobre as posições das peças. Analise o seguinte código em Python:",
      "options": [
        "V, F, F, V, V.",
        "V, V, V, V, F.",
        "V, V, F, F, F.",
        "F, F, F, F, V.",
        "V, F, V, F, V."
      ],
      "answer": 1,
      "source": "000.pdf · p. 6, pergunta 1 / Linguagem de programação.pdf · pp. 5–6, questionário 2, questão 4",
      "solution": {
        "principle": "tabuleiro contém três listas com três elementos cada. Cada posição pode conter um símbolo de jogador, X ou O. As linhas são listas, delimitadas por colchetes.",
        "steps": [
          "Conte as três listas internas e veja que cada uma tem três elementos. Isso confirma a matriz 3×3 descrita na primeira afirmação.",
          "Cada valor X ou O ocupa uma posição. Por exemplo, tabuleiro[0][1] seleciona a segunda posição da primeira linha e retorna O.",
          "A estrutura externa é uma lista, as três linhas também são listas e cada linha tem três colunas. As afirmações 2, 3 e 4 são verdadeiras.",
          "Os colchetes das linhas criam listas. Como as linhas não são tuplas, a última afirmação é falsa. A sequência é V, V, V, V, F."
        ]
      },
      "prompt": "Com base no código acima, avalie as afirmações a seguir:\n\n( ) O código cria uma matriz 3x3 representando o tabuleiro do jogo.\n\n( ) Cada elemento da matriz representa uma posição no tabuleiro, sendo \"X\" e \"O\" símbolos das peças dos jogadores.\n\n( ) A matriz tabuleiro é uma lista que contém outras listas (linhas) que representam as linhas do tabuleiro.\n\n( ) A quantidade de linhas e colunas da matriz tabuleiro é igual a 3.\n\n( ) A matriz tabuleiro está sendo representada por meio de três tuplas.\n\nA sequência correta, de cima para baixo, é:",
      "materialKey": true,
      "figures": [
        {
          "file": "tabuleiro.png",
          "width": 219,
          "height": 106,
          "alt": "tabuleiro = [\n    [\"X\", \"O\", \"X\"],\n    [\"O\", \"X\", \"O\"],\n    [\"X\", \"O\", \"X\"]\n]"
        }
      ]
    },
    {
      "id": "frutas",
      "topic": "Listas, matrizes e strings",
      "stem": "Analise o trecho de código abaixo da linguagem Python:",
      "options": [
        "II e III, apenas.",
        "I, II e III, apenas.",
        "I e II, apenas.",
        "I e IV, apenas.",
        "I, II e IV, apenas."
      ],
      "answer": 4,
      "source": "WhatsApp Image 2026-11-28 at 09.41.33 (1).jpeg",
      "solution": {
        "principle": "A lista tem cinco frutas. O índice 2 indica o terceiro elemento e -1 é um índice válido que indica o último. O programa exibe A1, A2 e A3. Pera está ausente, então A4 fica sem impressão.",
        "steps": [
          "len(frutas) vale 5, então o primeiro if imprime A1. A afirmação I é verdadeira.",
          "O índice 2 aponta para o terceiro elemento, “laranja”. A2 é impresso e II é verdadeira.",
          "O índice -1 é válido e aponta para “morango”. O terceiro if imprime A3, o que torna III falsa.",
          "“pera” não está na lista, então o quarto if não imprime A4. A IV é verdadeira e a combinação é I, II e IV."
        ]
      },
      "prompt": "Baseado nesse trecho de código, analise as seguintes afirmações:\n\nI. A primeira condição verifica se o comprimento da lista frutas é igual a 5 e, como a lista tem 5 elementos, a condição é verdadeira, o que resulta na impressão de \"A1\".\n\nII. A segunda condição verifica se o terceiro elemento da lista frutas é igual a \"laranja\", o que é verdadeiro, resultando na impressão de \"A2\".\n\nIII. A terceira condição verifica se em uma posição inválida de elemento da lista frutas é igual a \"morango\". Como não existe tal posição, não é executado o programa.\n\nIV. A quarta condição verifica se \"pera\" está presente na lista frutas. Como \"pera\" não está na lista, essa condição é falsa e, portanto, \"A4\" não é impresso.\n\nÉ correto o que se afirma em:",
      "materialKey": true,
      "figures": [
        {
          "file": "frutas.png",
          "width": 472,
          "height": 192,
          "alt": "frutas = [\"maçã\", \"banana\", \"laranja\", \"uva\",\n\"morango\"]\nif len(frutas) == 5:\n    print(\"A1\")\nif frutas[2] == \"laranja\":\n    print(\"A2\")\nif frutas[-1] == \"morango\":\n    print(\"A3\")\nif \"pera\" in frutas:\n    print(\"A4\")"
        }
      ]
    },
    {
      "id": "estoque-listas",
      "topic": "Listas, matrizes e strings",
      "stem": "Em um projeto, você está desenvolvendo um programa em Python para gerenciar o estoque de produtos em um sistema de vendas. Para isso, você precisa armazenar informações sobre os produtos, como nome, preço e quantidade disponível. Analise o seguinte código em Python:",
      "options": [
        "V, F, F, V, V.",
        "V, F, V, F, V.",
        "V, V, F, F, F.",
        "V, V, V, F, V.",
        "F, F, F, F, V."
      ],
      "answer": 3,
      "source": "WhatsApp Image 2026-11-23 at 22.30.21 (8).jpeg · pergunta 3 / Progamação.pdf · p. 2, questão do estoque",
      "solution": {
        "principle": "estoque começa vazio. Os três produtos são listas e append() acrescenta cada uma ao estoque. Ao final, estoque contém três listas de produto.",
        "steps": [
          "estoque = [] cria uma lista vazia. Cada produto tem nome, preço e quantidade entre colchetes, confirmando as duas primeiras afirmações.",
          "Cada append(produto) inclui uma lista de produto como um único item. São três chamadas e o código armazena os dados normalmente, confirmando a terceira e refutando a quarta.",
          "Ao final, len(estoque) vale 3. Cada item é uma sublista, então a quinta afirmação é verdadeira e a sequência é V, V, V, F, V."
        ]
      },
      "prompt": "Com base no código acima, avalie as afirmações a seguir:\n\n( ) O código cria uma lista vazia chamada estoque para armazenar informações dos produtos.\n\n( ) Cada produto é representado por uma lista que contém seu nome, preço e quantidade disponível.\n\n( ) O método append() é usado para adicionar cada produto à lista estoque.\n\n( ) O código não armazenará corretamente as informações dos produtos, pois não utiliza uma estrutura adequada para isso.\n\n( ) A lista estoque conterá três sub-listas, cada uma representando um produto, com suas informações correspondentes.\n\nA sequência correta, de cima para baixo, é:",
      "materialKey": true,
      "figures": [
        {
          "file": "estoque-listas.png",
          "width": 384,
          "height": 123,
          "alt": "estoque = []\nproduto1 = [\"Camiseta\", 25.99, 50]\nproduto2 = [\"Calça Jeans\", 89.90, 30]\nproduto3 = [\"Tênis\", 129.99, 20]\nestoque.append(produto1)\nestoque.append(produto2)\nestoque.append(produto3)"
        }
      ]
    },
    {
      "id": "indice-letra-g",
      "topic": "Listas, matrizes e strings",
      "stem": "U22024.2FV-01F\n\nEm Python, uma string é uma sequência de caracteres que pode ser manipulada de várias formas. Dada a string frase = \"Python é uma linguagem de programação poderosa\", informe qual comando imprime a letra \"g\" na tela.",
      "options": [
        "print(frase[19])",
        "print(frase.charAt(18))",
        "print(frase[18])",
        "print(frase.get(18))",
        "print(frase[15])"
      ],
      "answer": 0,
      "source": "WhatsApp Image 2026-11-29 at 09.45.51 (1).jpeg",
      "solution": {
        "principle": "Em Python, colchetes com um índice inteiro selecionam um caractere da string.",
        "steps": [
          "Comece a contagem no zero. O P inicial está no índice 0 e os espaços também ocupam posições.",
          "A palavra “linguagem” começa no índice 13. Percorrendo essa palavra, a letra a está em 18 e o segundo g está em 19.",
          "Assim, print(frase[19]) imprime g. frase[18] devolve a e frase[15] devolve n. Strings em Python usam colchetes para esse acesso."
        ]
      },
      "codeOptions": true,
      "materialKey": true
    },
    {
      "id": "matriz-somas",
      "topic": "Listas, matrizes e strings",
      "stem": "U22024.2FV-02M\n\nDado o código abaixo, analise as afirmações e determine quais são verdadeiras e quais são falsas:",
      "options": [
        "Apenas III e IV são corretos.",
        "Apenas I e III são corretos.",
        "Apenas I e II são corretos.",
        "Apenas II e III são corretos.",
        "Apenas II e IV são corretos."
      ],
      "answer": 2,
      "source": "exercicios_python_original.pdf · p. 5, Avaliação 2, pergunta 1 (U22024.2FV-02M)",
      "solution": {
        "principle": "Cada laço consulta posições diferentes da matriz e soma seus valores em uma variável.",
        "steps": [
          "No primeiro laço, linha e coluna usam o mesmo índice. matriz[0][0], matriz[1][1] e matriz[2][2] valem 1, 5 e 9. A soma é 15, então I é verdadeira.",
          "No segundo laço, linha[0] consulta sempre a primeira coluna. Os valores são 1, 4 e 7 e somam 12. Isso torna II verdadeira.",
          "As duas atribuições com += atualizam apenas os acumuladores. Cada acesso à matriz lê um valor, e nenhum deles recebe uma atribuição. A matriz mantém seus nove valores, então III e IV são falsas."
        ]
      },
      "prompt": "Considerando o código acima, avalie as afirmações a seguir:\n\nI. A soma dos elementos da diagonal principal (soma_diagonal_principal) é igual a 15.\n\nII. A soma dos elementos da primeira coluna (soma_primeira_coluna) é igual a 12.\n\nIII. O código modifica a matriz original alterando a primeira coluna.\n\nIV. Após a execução do código, a matriz chamada matriz fica assim: [[6, 2, 3], [15, 5, 6], [24, 8, 9]].\n\nÉ correto o que se afirma em:",
      "materialKey": true,
      "code": "matriz = [\n    [1, 2, 3],\n    [4, 5, 6],\n    [7, 8, 9]\n]\nsoma_diagonal_principal = 0\nfor i in range(len(matriz)):\n    soma_diagonal_principal += matriz[i][i]\nsoma_primeira_coluna = 0\nfor linha in matriz:\n    soma_primeira_coluna += linha[0]"
    },
    {
      "id": "funcoes-json",
      "topic": "Arquivos, JSON e CSV",
      "stem": "A biblioteca json em Python é uma ferramenta essencial para a manipulação de dados estruturados em formato JSON (JavaScript Object Notation). JSON é um formato de intercâmbio de dados amplamente utilizado em aplicativos web, serviços de API, configurações e armazenamento de informações estruturadas. A biblioteca json torna fácil a leitura, escrita e manipulação de dados JSON em Python. As funções da biblioteca json para a leitura e escrita de arquivos JSON são, respectivamente, ...",
      "options": [
        "loader e dumper",
        "load e store",
        "read e dump",
        "load e dump",
        "open e close"
      ],
      "answer": 3,
      "source": "WhatsApp Image 2026-11-23 at 22.30.21.jpeg · pergunta 1",
      "solution": {
        "principle": "json.load() lê JSON a partir de um objeto arquivo. json.dump() serializa o valor e escreve JSON em um objeto arquivo.",
        "steps": [
          "A primeira função pedida é a de leitura. json.load(arquivo) lê e converte o JSON para um valor Python.",
          "A segunda é a de escrita. json.dump(dados, arquivo) converte dados para JSON e grava no arquivo aberto.",
          "A ordem do enunciado é leitura e escrita. Portanto, procure a opção “load e dump”."
        ]
      },
      "materialKey": "provided"
    },
    {
      "id": "gravar-json",
      "topic": "Arquivos, JSON e CSV",
      "stem": "Analise o código na linguagem Python:",
      "options": [
        "I e II, apenas.",
        "I, III e IV, apenas.",
        "I, II e III, apenas.",
        "I e III, apenas.",
        "II e IV, apenas."
      ],
      "answer": 1,
      "source": "WhatsApp Image 2026-11-23 at 22.30.21 (1).jpeg · pergunta 2 / WhatsApp Image 2026-11-23 at 22.30.21 (9).jpeg · trecho de código avulso",
      "solution": {
        "principle": "O modo w cria o arquivo se ainda não existir. Nesse trecho, o JSON contém um objeto e json.load() o converte em dicionário. Para outros valores JSON, o tipo devolvido pode ser uma lista, string, número, bool ou None.",
        "steps": [
          "Com open(\"dados.json\", \"w\"), o arquivo é criado se estiver ausente. json.dump(dados, arquivo) grava o dicionário em JSON. I é verdadeira e II é falsa.",
          "No segundo with, o argumento \"r\" abre o arquivo para leitura. Isso confirma III.",
          "O JSON gravado contém um objeto. Ao ler esse objeto, json.load() devolve um dicionário, então IV é verdadeira neste exemplo. A resposta é I, III e IV."
        ]
      },
      "prompt": "Baseado nesse trecho de código, analise as seguintes afirmações:\n\nI. O método utilizado para gravar os dados em um arquivo JSON é json.dump().\n\nII. O arquivo 'dados.json' não será criado automaticamente caso não exista durante a gravação.\n\nIII. Ao abrir o arquivo para leitura, utilizamos o modo 'r' como segundo argumento na função open().\n\nIV. A função json.load() transforma automaticamente os dados do arquivo JSON em um dicionário Python.\n\nÉ correto o que se afirma em:",
      "materialKey": "provided",
      "figures": [
        {
          "file": "gravar-json.png",
          "width": 570,
          "height": 145,
          "alt": "import json\ndados = {\"nome\": \"Maria\", \"idade\": 30, \"cidade\":\n\"Exemploville\"}\nwith open(\"dados.json\", \"w\") as arquivo:\n    json.dump(dados, arquivo)\nwith open(\"dados.json\", \"r\") as arquivo:\n    lidos = json.load(arquivo)\nprint(\"\\nJSON:\", lidos)"
        }
      ]
    },
    {
      "id": "readlines",
      "topic": "Arquivos, JSON e CSV",
      "stem": "Após a abertura do arquivo em um modo de acesso que permita a leitura do arquivo pode-se utilizar diversos comandos para realizar a leitura do conteúdo do arquivo, sabendo disso, o comando readlines realiza ...",
      "options": [
        "a leitura da última linha do arquivo e mostra a linha na tela.",
        "a leitura de todo o conteúdo do arquivo e armazena as colunas em cada elemento de uma lista que será retornada.",
        "a leitura de todo o conteúdo do arquivo e armazena as linhas em cada elemento de uma lista que será retornada.",
        "a leitura da primeira linha do arquivo e armazena a linha em uma variável que será retornada.",
        "a leitura da última linha do arquivo e armazena a linha em uma variável que será retornada."
      ],
      "answer": 2,
      "source": "WhatsApp Image 2026-11-23 at 22.30.21 (4).jpeg · pergunta 4",
      "solution": {
        "principle": "readlines() sem argumento retorna uma lista das linhas restantes a partir da posição atual do arquivo. Logo após a abertura para leitura, isso corresponde a todas as linhas.",
        "steps": [
          "Ao abrir o arquivo para leitura, a posição inicial fica no começo do conteúdo.",
          "readlines() percorre as linhas restantes e devolve uma lista. Cada item contém uma linha e mantém a quebra de linha quando ela existe.",
          "Por exemplo, um arquivo com \"uno\\ndois\" rende os itens \"uno\\n\" e \"dois\". A opção correta descreve a lista de linhas devolvida."
        ]
      },
      "materialKey": "provided"
    },
    {
      "id": "fopen-acrescentar",
      "topic": "Arquivos, JSON e CSV",
      "stem": "Na linguagem Python a manipulação de arquivos é uma tarefa comum e essencial para muitos programas e aplicativos, pois oferece uma variedade de recursos e funções que tornam a leitura, gravação e manipulação de arquivos simples e eficazes. Diante dessa exposição, determine qual das alternativas corresponde a forma correta de abrir um arquivo para escrita na linguagem Python para caso o arquivo já exista é adicionado os dados no final do arquivo.",
      "options": [
        "arq = fopen(\"arq.txt\",\"r\")",
        "arq = fopen(\"arq.txt\",\"w\")",
        "arq = fopen(\"r\", \"arq.txt\")",
        "arq = fopen(\"arq.txt\", \"a\")",
        "arq = fopen(\"w\", \"arq.txt\")"
      ],
      "answer": 3,
      "source": "WhatsApp Image 2026-11-23 at 22.30.21 (5).jpeg · pergunta 5",
      "solution": {
        "principle": "A resposta confirmada é arq = fopen(\"arq.txt\", \"a\"). O modo \"a\" indica que a escrita deve acrescentar conteúdo preservando o que já existe.",
        "note": "O gabarito usa a função das alternativas. Em Python padrão, a chamada equivalente é open(\"arq.txt\", \"a\").",
        "steps": [
          "A tarefa pede preservar o texto existente e gravar o novo conteúdo ao final.",
          "O modo \"a\" é o de acréscimo. Se arq.txt contiver \"A\" e for escrito \"B\" nesse modo, ao final o arquivo conterá \"AB\".",
          "O modo \"r\" é de leitura. O modo \"w\" começa a escrita com o arquivo vazio. Entre as alternativas, a que usa o nome do arquivo seguido de \"a\" é a confirmada."
        ]
      },
      "codeOptions": true,
      "materialKey": "provided"
    },
    {
      "id": "ler-json",
      "topic": "Arquivos, JSON e CSV",
      "stem": "Quando se desenvolve com manipulação de arquivos JSON em Python, é essencial compreender as diferentes operações e boas práticas relacionadas à leitura e escrita de dados. Considere o código a seguir que lida com um arquivo JSON:",
      "options": [
        "F, V, F, V, V",
        "V, V, V, V, F",
        "F, F, V, F, V",
        "V, F, V, V, F",
        "V, V, V, F, F"
      ],
      "answer": 0,
      "source": "PERGUNTAS.txt · questão 1, linhas 1–34",
      "solution": {
        "principle": "O modo r abre para leitura. json.load() põe o valor lido em dados e o bloco with fecha o arquivo ao sair. Para usar o nome json desta forma, o trecho importa o módulo json.",
        "steps": [
          "O modo \"r\" abre dados.json para leitura. Isso torna a primeira afirmação falsa e a quarta verdadeira.",
          "json.load(arquivo) interpreta o conteúdo e o valor resultante vai para dados, confirmando a segunda.",
          "Ao sair do with, o gerenciador fecha o arquivo. A terceira, que nega esse fechamento, é falsa.",
          "import json deixa o módulo disponível pelo nome json usado na chamada. A quinta é verdadeira e a sequência é F, V, F, V, V."
        ]
      },
      "prompt": "Agora, avalie as afirmações a seguir sobre o código acima:\n\n( ) O código abre o arquivo em modo de escrita e sobrescreve seu conteúdo.\n\n( ) Os dados lidos do arquivo são armazenados na variável \"dados\" de acordo com o conteúdo do arquivo JSON.\n\n( ) O uso do bloco with não garante que o arquivo seja automaticamente fechado após a conclusão das operações de leitura.\n\n( ) O código acima abre o arquivo \"dados.json\" no modo de leitura.\n\n( ) O comando json.load só é reconhecido se importar a biblioteca json.\n\nA sequência correta, de cima para baixo, é:",
      "materialKey": "provided",
      "code": "import json\n\nwith open(\"dados.json\", \"r\") as arquivo:\n    dados = json.load(arquivo)"
    },
    {
      "id": "copiar-texto",
      "topic": "Arquivos, JSON e CSV",
      "stem": "Considere o seguinte código em Python:",
      "options": [
        "I e IV, apenas.",
        "I, II e III, apenas.",
        "I, II e IV, apenas.",
        "I e III, apenas.",
        "I e II, apenas."
      ],
      "answer": 2,
      "source": "PERGUNTAS.txt · questão 2, linhas 35–69 / WhatsApp Image 2026-11-23 at 22.30.21 (2).jpeg · trecho de código",
      "solution": {
        "principle": "readlines() lê as linhas, join() concatena a lista de strings e write() grava o conteúdo no novo arquivo. Cada with fecha seu respectivo arquivo.",
        "steps": [
          "O primeiro open() usa \"r\" e readlines() guarda todas as linhas em linhas. Isso confirma I.",
          "\"\".join(linhas) junta as strings sem inserir um separador adicional. As quebras já contidas nas linhas são preservadas.",
          "O segundo open() usa \"w\" e write(conteudo) grava a string resultante em novo_dados.txt. A IV é verdadeira.",
          "Cada arquivo é fechado quando seu bloco with termina. A II é verdadeira e a III é falsa, então a resposta reúne I, II e IV."
        ]
      },
      "prompt": "Baseado nesse trecho de código, analise as seguintes afirmações:\n\nI. O código abre o arquivo \"dados.txt\" no modo de leitura (\"r\") e lê todas as linhas do arquivo.\n\nII. O uso do bloco with garante que os arquivos serão automaticamente fechados após a conclusão das operações de leitura e escrita.\n\nIII. Faltou no código o uso da função close para fechar os arquivos abertos.\n\nIV. O código abre o arquivo \"novo_dados.txt\" no modo de escrita (\"w\") e escreve o conteúdo do arquivo original com suas linhas concatenadas nele.\n\nÉ correto o que se afirma em:",
      "materialKey": "provided",
      "figures": [
        {
          "file": "copiar-texto.png",
          "width": 578,
          "height": 165,
          "alt": "with open(\"dados.txt\", \"r\") as arquivo:\n    linhas = arquivo.readlines()\n\nconteudo = \"\".join(linhas)\n\nwith open(\"novo_dados.txt\", \"w\") as novo_arquivo:\n    novo_arquivo.write(conteudo)"
        }
      ]
    },
    {
      "id": "escrita-leitura",
      "topic": "Arquivos, JSON e CSV",
      "stem": "Analise o código na linguagem Python abaixo:",
      "options": [
        "Abre um arquivo chamado \"exemplo.txt\" para escrita, escreve \"Olá, mundo!\" e depois o lê.",
        "Abre um arquivo chamado \"exemplo.txt\" para leitura e exibe seu conteúdo.",
        "O código apresenta um erro.",
        "Abre um arquivo chamado \"exemplo.txt\" para leitura, escreve \"Olá, mundo!\" e depois o lê.",
        "Abre um arquivo chamado \"exemplo.txt\" para escrita e exibe seu conteúdo."
      ],
      "answer": 0,
      "source": "PERGUNTAS.txt · questão 3, linhas 70–94",
      "solution": {
        "principle": "A alternativa confirmada descreve a sequência principal do código. Ele abre exemplo.txt para escrita, grava “Olá, mundo!” e depois lê o arquivo.",
        "steps": [
          "O primeiro with abre exemplo.txt no modo \"w\". write(\"Olá, mundo!\") grava a mensagem e, ao sair do bloco, o arquivo é fechado.",
          "O segundo with reabre o mesmo arquivo no modo \"r\". read() lê o texto para a variável conteudo.",
          "Por último, o print exibe “Conteúdo do arquivo: Olá, mundo!”. A opção confirmada é a que identifica a sequência de escrever e depois ler. A exibição é uma etapa adicional do código."
        ]
      },
      "prompt": "Considerando o código acima, determine qual das alternativas corresponde à descrição completa do que o código está realizando.",
      "materialKey": "provided",
      "code": "with open(\"exemplo.txt\", \"w\") as arquivo:\n    arquivo.write(\"Olá, mundo!\")\n\nwith open(\"exemplo.txt\", \"r\") as arquivo:\n    conteudo = arquivo.read()\n\nprint(\"Conteúdo do arquivo:\", conteudo)"
    },
    {
      "id": "fopen-sobrescrever",
      "topic": "Arquivos, JSON e CSV",
      "stem": "A manipulação de arquivos em Python é uma tarefa comum e essencial para muitos programas e aplicativos. A linguagem oferece uma variedade de recursos e funções que tornam a leitura, gravação e manipulação de arquivos simples e eficazes. Diante desse contexto, determine qual das alternativas corresponde a forma correta de abrir um arquivo para escrita na linguagem Python para caso o arquivo já exista é apagado os dados anteriores.",
      "options": [
        "arq = fopen(\"arq.txt\", \"w\")",
        "arq = fopen(\"arq.txt\", \"a\")",
        "arq = fopen(\"w\", \"arq.txt\")",
        "arq = fopen(\"arq.txt\", \"r\")",
        "arq = fopen(\"r\", \"arq.txt\")"
      ],
      "answer": 0,
      "source": "WhatsApp Unknown 2026-12-03 at 20.14.55.zip · captura 20.14.40 (1) · pergunta 1 / PERGUNTAS.txt · questão 4, linhas 95–108 · alternativas",
      "solution": {
        "principle": "A resposta confirmada é arq = fopen(\"arq.txt\", \"w\"). O modo \"w\" prepara o arquivo para escrita e trunca o conteúdo anterior ao abrir um arquivo existente.",
        "note": "O gabarito usa a função das alternativas. Em Python padrão, a chamada equivalente é open(\"arq.txt\", \"w\").",
        "steps": [
          "A tarefa pede apagar os dados que o arquivo já contém para começar uma nova escrita.",
          "Abrir arq.txt com \"w\" trunca um arquivo existente e cria o arquivo se ele ainda não existir. É o comportamento solicitado.",
          "O modo \"a\" preserva o conteúdo anterior e \"r\" abre para leitura. A alternativa confirmada passa arq.txt como nome e \"w\" como modo."
        ]
      },
      "codeOptions": true,
      "materialKey": "provided"
    },
    {
      "id": "criar-arquivo",
      "topic": "Arquivos, JSON e CSV",
      "stem": "Manipular arquivos é uma demanda de qualquer programador em qualquer linguagem e na linguagem Python não é diferente, por isso é importante conhecer recursos e funções que permitam a leitura e gravação de dados em arquivos. Diante dessa exposição, determine qual das alternativas corresponde à forma correta de criar um novo arquivo chamado \"dados.txt\" e escrever exatamente o conteúdo nele: \"Olá, Python!\".",
      "options": [
        "arquivo = open(\"dados.txt\", \"rt\")\narquivo.write(\"Olá, Python!\")\narquivo.close()",
        "arquivo = open(\"dados.txt\", \"a\")\narquivo.write(\"Olá, Python!\")\narquivo.close()",
        "arquivo = open(\"dados.txt\", \"r\")\narquivo.write(\"Olá, Python!\")\narquivo.close()",
        "arquivo = open(\"dados.txt\", \"rb\")\narquivo.write(\"Olá, Python!\")\narquivo.close()",
        "arquivo = open(\"dados.txt\", \"w\")\narquivo.write(\"Olá, Python!\")\narquivo.close()"
      ],
      "answer": 4,
      "source": "PERGUNTAS.txt · questão 5, linhas 109–151",
      "solution": {
        "principle": "A resposta confirmada usa open(\"dados.txt\", \"w\"). Esse modo garante que o arquivo resultante contenha somente a mensagem escrita, inclusive se dados.txt já existir.",
        "steps": [
          "open(\"dados.txt\", \"w\") cria o arquivo se ele estiver ausente. Se já existir, a abertura trunca o texto antigo.",
          "write(\"Olá, Python!\") grava a frase exatamente como foi passada, sem acrescentar uma quebra de linha. close() encerra o uso do arquivo.",
          "O modo \"a\" também pode criar um arquivo ausente, mas conservaria qualquer texto anterior. O modo \"w\" garante que o conteúdo final seja apenas a frase pedida."
        ]
      },
      "codeOptions": true,
      "materialKey": "provided"
    },
    {
      "id": "bloco-with",
      "topic": "Arquivos, JSON e CSV",
      "stem": "A manipulação de arquivos é uma tarefa comum na programação, frequentemente utilizada para ler e gravar dados em disco. Em Python, uma das melhores práticas ao lidar com arquivos é fazer uso do bloco with em conjunto com a abertura de arquivos. O bloco with é uma construção poderosa e elegante que oferece benefícios significativos na gestão de recursos, especialmente quando se trata da leitura e escrita de arquivos. Neste contexto, avalie as asserções a seguir e a relação proposta entre elas.\n\nI. O uso do bloco with ao abrir um arquivo em Python é importante porque garante que o arquivo será automaticamente fechado após a conclusão das operações de leitura ou escrita, mesmo em caso de exceções.\n\nPORQUE\n\nII. O bloco with é uma construção opcional e não afeta a forma como um arquivo é manipulado; o programador pode escolher se deseja ou não utilizá-lo.\n\nA respeito dessas asserções, assinale a opção correta:",
      "options": [
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições falsas.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I."
      ],
      "answer": 3,
      "source": "PERGUNTAS.txt · unidade 4, pergunta 1, linhas 162–215",
      "solution": {
        "principle": "O bloco with garante que o arquivo seja fechado ao sair, inclusive em caso de exceção. Seu uso é opcional, mas ele altera o gerenciamento do recurso ao cuidar do fechamento automaticamente.",
        "steps": [
          "Ao entrar em with open(...) as arquivo:, o arquivo fica disponível para as operações do bloco.",
          "Na saída do bloco, o gerenciador fecha o arquivo, inclusive se houver uma exceção durante a leitura ou a escrita. A asserção I é verdadeira.",
          "O uso do with é opcional, mas altera quem cuida do fechamento. Como II afirma que o bloco não afeta o gerenciamento do arquivo, ela é falsa."
        ]
      }
    },
    {
      "id": "ler-caractere",
      "topic": "Arquivos, JSON e CSV",
      "stem": "A manipulação de arquivos é uma tarefa fundamental em programação, e o Python oferece diversas formas de realizar essa manipulação. Conhecer as diferentes técnicas e abordagens para trabalhar com arquivos em Python é de grande importância. Diante desse contexto, determine qual das alternativas corresponde a forma correta de realizar a leitura de somente um caractere de um arquivo de texto já aberto para leitura na linguagem Python.",
      "options": [
        "arquivo.read(1)",
        "arquivo.read()",
        "arquivo.readlines()",
        "arquivo.readlines(1)",
        "arquivo.read(0)"
      ],
      "answer": 0,
      "source": "PERGUNTAS.txt · unidade 4, pergunta 2, linhas 223–259",
      "solution": {
        "principle": "Em um arquivo de texto, read(1) lê até um caractere da posição atual. No fim do arquivo, retorna uma string vazia.",
        "steps": [
          "O método read recebe a quantidade máxima a ler. Em um arquivo de texto, o argumento 1 pede até um caractere.",
          "Se a próxima posição contém \"A\", arquivo.read(1) retorna \"A\" e avança a posição. No fim do arquivo, o retorno é \"\".",
          "read() sem limite lê o restante e read(0) retorna uma string vazia. readlines() opera em linhas. A opção correta é arquivo.read(1)."
        ]
      },
      "codeOptions": true
    },
    {
      "id": "csv",
      "topic": "Arquivos, JSON e CSV",
      "stem": "Considere o seguinte código em Python:",
      "options": [
        "I, II e III, apenas.",
        "II e IV, apenas.",
        "I e II, apenas.",
        "I, II e IV, apenas.",
        "I e III, apenas."
      ],
      "answer": 0,
      "source": "PERGUNTAS.txt · unidade 4, pergunta 3, linhas 261–327 / WhatsApp Image 2026-11-30 at 23.06.16.jpeg · código da questão",
      "solution": {
        "principle": "O código cria info.csv, escrevendo uma linha por lista interna de dados.",
        "steps": [
          "A variável dados contém quatro listas internas. A primeira tem os nomes das colunas, e as três seguintes contêm os dados das pessoas. Cada lista interna corresponde a uma linha, então I é verdadeira.",
          "A linha import csv torna disponível o módulo usado para criar o escritor. Isso confirma II.",
          "Com info.csv aberto no modo \"w\", csv.writer(arquivo) prepara a escrita. O for passa cada lista para writerow(linha), confirmando III.",
          "O código grava no arquivo e termina sem chamar print(). A afirmação IV é falsa, então a resposta reúne I, II e III."
        ]
      },
      "prompt": "Baseado nesse trecho de código, analise as seguintes afirmações:\n\nI. A variável dados contém uma lista de listas, onde cada lista interna representa uma linha de dados no arquivo CSV.\n\nII. O código importa a biblioteca csv para lidar com operações relacionadas a arquivos CSV.\n\nIII. O objeto csv.writer através do método writerow() é usado para escrever cada linha no arquivo.\n\nIV.  Após a execução do código, o conteúdo do arquivo CSV é impresso na tela, mostrando os dados que foram escritos no arquivo.\n\nÉ correto o que se afirma em:",
      "materialKey": "provided",
      "figures": [
        {
          "file": "csv.png",
          "width": 455,
          "height": 211,
          "alt": "import csv\ndados = [\n    [\"Nome\", \"Idade\", \"Cidade\"],\n    [\"Alice\", 30, \"Brasília\"],\n    [\"Bob\", 25, \"São Paulo\"],\n    [\"Carol\", 28, \"Rio de Janeiro\"],\n]\n\nwith open(\"info.csv\", \"w\", newline=\"\") as arquivo:\n    escritor_csv = csv.writer(arquivo)\n    for linha in dados:\n        escritor_csv.writerow(linha)"
        }
      ]
    },
    {
      "id": "ler-texto-completo",
      "topic": "Arquivos, JSON e CSV",
      "stem": "Ao trabalhar com manipulação de arquivos em Python, é essencial compreender as diferentes operações e boas práticas relacionadas à leitura e escrita de dados. Considere o código a seguir que lida com um arquivo de texto:",
      "options": [
        "F, F, V, V, V",
        "V, F, V, V, F",
        "V, V, V, V, F",
        "V, V, V, F, F",
        "F, F, V, F, V"
      ],
      "answer": 1,
      "source": "PERGUNTAS.txt · unidade 4, pergunta 4, linhas 335–408 / WhatsApp Image 2026-11-30 at 23.06.16 (2).jpeg · código da questão / PROGRAM2.pdf · p. 3, pergunta 3",
      "solution": {
        "principle": "O trecho usa read() no modo de leitura para guardar todo o texto em conteudo.",
        "steps": [
          "O modo \"r\" abre dados.txt para leitura e preserva seu conteúdo. A segunda afirmação é falsa.",
          "arquivo.read() sem argumento lê todo o texto em uma única string. A atribuição guarda essa string em conteudo. A terceira e a quarta afirmações são verdadeiras.",
          "Ao sair do with, o arquivo é fechado automaticamente. A primeira afirmação é verdadeira e a quinta é falsa. A sequência é V, F, V, V, F."
        ]
      },
      "prompt": "Agora, avalie as afirmações a seguir sobre o código acima:\n\n(   ) O uso do bloco with garante que o arquivo seja automaticamente fechado após a conclusão das operações de leitura.\n\n(   )  O código abre o arquivo em modo de escrita e sobrescreve seu conteúdo.\n\n(   ) O código acima abre o arquivo \"dados.txt\" no modo de leitura (\"r\") e lê todo o seu conteúdo em uma única string.\n\n(   ) O conteúdo lido do arquivo é armazenado na variável \"conteudo\".\n\n(   ) O arquivo aberto não foi fechado, causando problemas posteriores no código.\n\nA sequência correta, de cima para baixo, é:",
      "materialKey": "provided",
      "figures": [
        {
          "file": "ler-texto-completo.png",
          "width": 448,
          "height": 61,
          "alt": "with open(\"dados.txt\", \"r\") as arquivo:\n    conteudo = arquivo.read()"
        }
      ]
    },
    {
      "id": "config-lacunas",
      "topic": "Arquivos, JSON e CSV",
      "stem": "U042026.1FC-01M\n\nNo desenvolvimento de sistemas com Python, a persistência de dados em arquivos de texto exige atenção ao gerenciamento de recursos do sistema operacional. Para garantir que um arquivo seja corretamente fechado após a execução das operações de leitura ou escrita, mesmo que ocorram exceções durante o processo, a linguagem oferece uma estrutura baseada no protocolo de gerenciador de contexto (Context Manager).\nConsidere o seguinte trecho de código que visa ler todas as linhas de um arquivo chamado config.txt:",
      "options": [
        "open / 'read'",
        "with / 'w+'",
        "try / 'w'",
        "with / 'r'",
        "using / 'a'"
      ],
      "answer": null,
      "source": "PERGUNTAS.txt · unidade 4, pergunta 5, linhas 414–469",
      "solution": {
        "principle": "Aguardando a imagem original e a confirmação do gabarito. O trecho exibido vem da transcrição do arquivo PERGUNTAS.txt."
      },
      "codeOptions": true,
      "prompt": "Para que o código acima siga as melhores práticas da linguagem, realizando a abertura do arquivo exclusivamente para leitura e garantindo o fechamento automático do recurso, as lacunas devem ser preenchidas, respectivamente, por:",
      "pending": "Preenchimento das lacunas em config.txt",
      "code": "_________ open(\"config.txt\", \"_________\") as arquivo:\n    conteudo = arquivo.readlines()\n    for linha in conteudo:\n        print(linha.strip())"
    },
    {
      "id": "funcoes-csv",
      "topic": "Arquivos, JSON e CSV",
      "stem": "A linguagem de programação Python é conhecida por sua versatilidade e facilidade de uso, e uma das bibliotecas mais valiosas para o tratamento de dados tabulares é a csv. Essa biblioteca oferece um conjunto de ferramentas poderosas que simplificam a leitura e a escrita de dados em formato CSV (Comma-Separated Values), um padrão amplamente adotado para armazenar informações tabulares. As funções dessa biblioteca que permite a leitura e escrita, respectivamente, em arquivos CSV são ...",
      "options": [
        "load e store",
        "reading e writing",
        "open e close",
        "read e write",
        "reader e writer"
      ],
      "answer": 4,
      "source": "Captura de tela 2026-11-29 173150.png · pergunta 2",
      "solution": {
        "principle": "O enunciado pede as funções do módulo csv na ordem leitura e escrita.",
        "steps": [
          "Para ler, passe o arquivo aberto para leitura a csv.reader(arquivo). Ao percorrer o leitor, cada registro CSV é entregue como uma lista de campos.",
          "Para gravar, passe o arquivo aberto para escrita a csv.writer(arquivo). Depois, use writerow(), por exemplo, para gravar os campos [\"Ana\", 8] como um registro.",
          "open() e close() apenas abrem e fecham o arquivo. As funções que lidam com a estrutura do CSV, na ordem pedida, são reader e writer."
        ]
      },
      "materialKey": "provided"
    },
    {
      "id": "biblioteca-csv-assercoes",
      "topic": "Arquivos, JSON e CSV",
      "stem": "A manipulação de arquivos CSV (Comma-Separated Values) é uma tarefa comum na programação, especialmente quando se lida com dados tabulares. Em Python, a biblioteca csv oferece uma série de recursos que simplificam significativamente a leitura e escrita de dados em formato CSV. Neste contexto, avalie as asserções a seguir e a relação proposta entre elas.\n\nI. A biblioteca csv em Python é uma ferramenta útil para a manipulação de arquivos CSV, facilitando a leitura e escrita de dados tabulares.\n\nPORQUE\n\nII. O módulo csv oferece funções específicas para analisar e escrever dados CSV, como csv.reader() para leitura e csv.writer() para escrita, simplificando o processo de manipulação de arquivos CSV em comparação com a abordagem manual.\n\nA respeito dessas asserções, assinale a opção correta:",
      "options": [
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições falsas.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira."
      ],
      "answer": 0,
      "source": "Captura de tela 2026-11-29 174123.png · pergunta 5",
      "solution": {
        "principle": "Para julgar as asserções, verifique se as funções citadas na II explicam a facilidade descrita na I.",
        "steps": [
          "A asserção II é verdadeira. csv.reader() interpreta os campos de cada registro, e csv.writer() prepara os campos para a gravação no formato CSV.",
          "Por exemplo, na linha \"Silva, Ana\",8, o leitor entende que a vírgula entre Silva e Ana faz parte do nome. Na escrita, o módulo coloca as aspas necessárias em um campo que contém vírgula.",
          "Como essas funções cuidam de detalhes que precisariam ser tratados manualmente, elas de fato facilitam a leitura e a escrita. A asserção I é verdadeira, e a II explica por quê."
        ]
      },
      "materialKey": "provided"
    },
    {
      "id": "arquivo-linhas-maiusculas",
      "topic": "Arquivos, JSON e CSV",
      "stem": "Um desenvolvedor precisa ler o conteúdo de um arquivo de texto chamado dados.txt, processar cada linha e, em seguida, escrever o resultado em um novo arquivo chamado resultado.txt. Para garantir o fechamento automático dos arquivos, ele decide utilizar a instrução with. Considere o trecho de código abaixo:",
      "options": [
        "O arquivo resultado.txt será aberto em modo de leitura e não poderá ser modificado.",
        "A instrução with impede que o arquivo seja fechado automaticamente após o bloco de código.",
        "O modo \"r\" utilizado na função open() cria o arquivo caso ele não exista.",
        "O método write() sobrescreve o conteúdo existente no arquivo resultado.txt ao ser usado com o modo \"w\".",
        "O método readlines() retorna uma única string contendo todo o conteúdo do arquivo."
      ],
      "answer": 3,
      "source": "WhatsApp Image 2026-11-30 at 19.00.43.jpeg · enunciado / WhatsApp Image 2026-11-30 at 19.00.43 (1).jpeg · código / WhatsApp Image 2026-11-30 at 19.00.43 (4).jpeg · quarta alternativa",
      "solution": {
        "principle": "A opção confirmada descreve o efeito de abrir o arquivo de destino no modo \"w\" e gravar as novas linhas.",
        "steps": [
          "O modo \"r\" abre dados.txt para leitura. Se ele estiver ausente, ocorre FileNotFoundError. readlines() devolve uma lista de linhas, que fica disponível depois do fechamento do arquivo.",
          "O modo \"w\" cria resultado.txt se ele estiver ausente ou esvazia seu conteúdo anterior no momento da abertura.",
          "O for percorre a lista. linha.upper() devolve cada linha em maiúsculas e saida.write() grava o resultado na posição atual. As linhas anteriores da mesma execução são preservadas.",
          "Os dois blocos with fecham seus respectivos arquivos ao terminar. A quarta alternativa descreve a substituição do conteúdo, que começa na abertura em \"w\", antes de write()."
        ]
      },
      "prompt": "Com base nesse código e nos conceitos de manipulação de arquivos em Python, assinale a alternativa correta.",
      "materialKey": "provided",
      "figures": [
        {
          "file": "arquivo-linhas-maiusculas.png",
          "width": 866,
          "height": 357,
          "alt": "with open(\"dados.txt\", \"r\") as entrada:\n    linhas = entrada.readlines()\nwith open(\"resultado.txt\", \"w\") as saida:\n    for linha in linhas:\n        saida.write(linha.upper())"
        }
      ]
    },
    {
      "id": "modos-arquivo-assercoes",
      "topic": "Arquivos, JSON e CSV",
      "stem": "A manipulação de arquivos é uma parte fundamental da programação, uma vez que permite que os desenvolvedores interajam com dados armazenados em disco. Em Python, essa tarefa é facilitada por meio de um conjunto de funcionalidades flexíveis e poderosas para abrir, ler, escrever e manipular arquivos. Neste contexto, avalie as asserções a seguir e a relação proposta entre elas.\n\nI. O Python oferece uma variedade de modos de acesso ao abrir arquivos, como \"r\" para leitura, \"w\" para escrita, \"a\" para adição, entre outros, permitindo aos desenvolvedores escolher o comportamento desejado para cada operação de arquivo.\n\nPORQUE\n\nII. Ao abrir um arquivo em modo de escrita (\"w\") em Python, o arquivo será automaticamente criado se não existir; no entanto, se o arquivo já existir, seu conteúdo anterior será sobrescrito.\n\nA respeito dessas asserções, assinale a opção correta:",
      "options": [
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições falsas.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I."
      ],
      "answer": 3,
      "source": "WhatsApp Image 2026-11-30 at 19.00.44 (1).jpeg · pergunta 5, enunciado / WhatsApp Image 2026-11-30 at 19.00.44 (2).jpeg · pergunta 5, alternativas",
      "solution": {
        "principle": "O modo de abertura determina quais operações são permitidas e o que acontece com o conteúdo existente.",
        "steps": [
          "A asserção I é verdadeira. Use \"r\" para ler, \"w\" para iniciar uma gravação com o arquivo vazio e \"a\" para acrescentar conteúdo sem apagar o anterior.",
          "A asserção II também é verdadeira. Ao abrir com \"w\", um arquivo inexistente é criado e um arquivo existente é esvaziado, mesmo antes de qualquer write().",
          "A II explica o funcionamento de um único modo. A I trata da escolha entre vários modos conforme a operação. Por isso, na quarta alternativa, as duas são verdadeiras e a II não justifica a I."
        ]
      },
      "materialKey": "provided"
    },
    {
      "id": "arquivos-extensos",
      "topic": "Arquivos, JSON e CSV",
      "stem": "U042026.1FC-02M\n\nA manipulação de arquivos de texto é uma tarefa cotidiana em Python, utilizada desde a leitura de logs até o processamento de grandes volumes de dados. Para garantir a robustez das aplicações, o desenvolvedor deve dominar os modos de abertura, o gerenciamento de contextos e o impacto do consumo de memória.\n\nConsidere as seguintes afirmações sobre o tratamento de arquivos em Python:\n\nI. A instrução with open('dados.txt', 'r') as arquivo: implementa o protocolo de Context Manager, garantindo que o descritor do arquivo seja liberado pelo sistema operacional assim que o bloco for encerrado, mesmo que ocorra uma exceção durante o processamento.\n\nII. Ao utilizar o modo de abertura 'w', o Python cria o arquivo caso ele não exista; no entanto, se o arquivo já existir, o seu conteúdo anterior é preservado e o novo ponteiro de escrita é posicionado no final do arquivo.\n\nIII. Para o processamento de arquivos extensos (na ordem de Gigabytes), o uso do método arquivo.readlines() é mais eficiente em termos de consumo de memória do que iterar diretamente sobre o objeto do arquivo (for linha in arquivo:), pois o primeiro carrega apenas uma linha por vez na RAM.\n\nIV. O parâmetro encoding='utf-8' na função open() é uma prática recomendada para garantir a portabilidade do código entre diferentes sistemas operacionais (Windows, Linux, macOS), evitando erros de decodificação de caracteres especiais.\n\nEstão corretas apenas as afirmações:",
      "options": [
        "I e IV, apenas.",
        "I, II e IV, apenas.",
        "II e IV, apenas",
        "I, III e IV, apenas.",
        "II e III, apenas."
      ],
      "answer": 0,
      "source": "PROGRAM2.pdf · p. 1, pergunta 1 (U042026.1FC-02M)",
      "solution": {
        "principle": "O modo de abertura determina o que acontece com o arquivo, e a forma de leitura afeta a memória necessária.",
        "steps": [
          "A afirmação I é verdadeira. O gerenciador de contexto fecha o arquivo ao sair do bloco with, inclusive em caso de exceção durante o processamento.",
          "A II é falsa. O modo \"w\" cria um arquivo ausente ou esvazia um arquivo existente. O modo \"a\" é que preserva o conteúdo e grava ao final.",
          "A III é falsa. readlines() cria uma lista com todas as linhas restantes. Já for linha in arquivo: permite processá-las uma de cada vez, sem montar essa lista.",
          "A IV é verdadeira para arquivos em UTF-8. Indicar a codificação explicitamente evita depender do padrão do sistema. Portanto, somente I e IV estão corretas."
        ]
      },
      "materialKey": "provided"
    },
    {
      "id": "gravar-dicionario-json",
      "topic": "Arquivos, JSON e CSV",
      "stem": "Considere o seguinte código em Python:",
      "options": [
        "I, II e III, apenas.",
        "I e II, apenas.",
        "II e IV, apenas.",
        "I e III, apenas.",
        "I, II e IV, apenas."
      ],
      "answer": 1,
      "source": "PROGRAM2.pdf · p. 5, pergunta 5",
      "solution": {
        "principle": "json.dump() escreve a representação JSON do dicionário no arquivo passado como segundo argumento.",
        "steps": [
          "O módulo é importado com import json. Isso torna a afirmação II verdadeira.",
          "O with usa o modo \"w\" e abre dados.json. json.dump(dados_json, arquivo) serializa o dicionário e grava o texto JSON nesse arquivo. A afirmação I é verdadeira.",
          "O nome é dados.json, portanto III é falsa. Os valores do dicionário são strings e um inteiro, que são serializáveis. A IV é falsa e a resposta reúne I e II."
        ]
      },
      "prompt": "Baseado nesse trecho de código, analise as seguintes afirmações:\n\nI. O comando json.dump() é usado para escrever os dados JSON no arquivo especificado em modo de escrita (\"w\").\n\nII. O código importa a biblioteca json para facilitar a manipulação de dados JSON.\n\nIII. O código cria um arquivo JSON chamado \"output.csv\".\n\nIV. O dicionário dados_json não é aceito como argumento no comando json.dump.\n\nÉ correto o que se afirma em:",
      "materialKey": "provided",
      "figures": [
        {
          "file": "gravar-dicionario-json.png",
          "width": 416,
          "height": 203,
          "alt": "import json\n\ndados_json = {\n    \"nome\": \"Alice\",\n    \"idade\": 30,\n    \"cidade\": \"Brasília\"\n}\n\nwith open(\"dados.json\", \"w\") as arquivo:\n    json.dump(dados_json, arquivo)"
        }
      ]
    },
    {
      "id": "arquivo-contar-maiusculas",
      "topic": "Arquivos, JSON e CSV",
      "stem": "Considere o seguinte código em Python:",
      "options": [
        "II e IV, apenas.",
        "I e III, apenas.",
        "I, II e III, apenas.",
        "I e II, apenas.",
        "I, II e IV, apenas."
      ],
      "answer": 0,
      "source": "Modulo_4_Questionarios.pdf · Linguagem de Programação · pergunta 1, p. 6",
      "solution": {
        "principle": "O acumulador x registra quantas vezes o teste isupper() aceita um caractere.",
        "steps": [
          "O modo \"r\" abre arquivo.txt para leitura. Ao sair do bloco with, o arquivo é fechado automaticamente. Isso torna I falsa.",
          "O primeiro for percorre as linhas e o segundo percorre os caracteres de cada linha. c.isupper() identifica um caractere maiúsculo, e x += 1 conta cada ocorrência. II é verdadeira.",
          "O print usa o número acumulado em x. Ele exibe a contagem seguida do apóstrofo presente na f-string, sem imprimir o texto do arquivo. III é falsa e IV é verdadeira."
        ]
      },
      "prompt": "Baseado nesse trecho de código, analise as seguintes afirmações:\n\nI. O código utiliza a estrutura with para abrir o arquivo de texto em modo de leitura, isso não garante que o arquivo seja fechado corretamente após a leitura.\n\nII. O código itera por cada linha do arquivo de texto, verificando cada caractere individualmente, o que permite contar letras maiúsculas em todas as linhas do arquivo.\n\nIII. O código exibe o conteúdo completo do arquivo de texto no final da execução.\n\nIV. O resultado da contagem das letras maiúsculas no arquivo é impresso na tela.\n\nÉ correto o que se afirma em:",
      "materialKey": true,
      "code": "x = 0\nwith open(\"arquivo.txt\", \"r\") as arquivo:\n    for linha in arquivo:\n        for c in linha:\n            if c.isupper():\n                x += 1\nprint(f\"{x}'\")"
    },
    {
      "id": "ler-imprimir-csv",
      "topic": "Arquivos, JSON e CSV",
      "stem": "Considere o seguinte código em Python, que lida com um arquivo CSV:",
      "options": [
        "V, V, V, F, F",
        "V, F, V, V, F",
        "V, V, V, V, F",
        "F, F, V, F, V",
        "F, V, F, V, V"
      ],
      "answer": 0,
      "source": "Modulo_4_Questionarios.pdf · Linguagem de Programação · pergunta 2, p. 7",
      "solution": {
        "principle": "O programa lê registros do CSV e os exibe na tela.",
        "steps": [
          "O modo \"r\" abre dados.csv para leitura. A primeira afirmação é verdadeira. As duas últimas são falsas, pois as operações descritas exigiriam modos de escrita.",
          "csv.reader(arquivo) produz um registro por vez. Ao ler Ana,42, por exemplo, linha recebe a lista [\"Ana\", \"42\"]. A segunda afirmação é verdadeira.",
          "print(linha) exibe a representação textual dessa lista, como ['Ana', '42']. A terceira afirmação é verdadeira nesse sentido. A sequência é V, V, V, F, F."
        ]
      },
      "prompt": "Agora, avalie as afirmações a seguir sobre o código acima:\n\n( ) O código abre o arquivo \"dados.csv\" no modo de leitura.\n\n( ) O objeto leitor_csv permite ler cada linha do arquivo CSV como uma lista de valores.\n\n( ) O código imprime cada linha do arquivo CSV na tela, representada como uma string.\n\n( ) O código abre o arquivo em modo de escrita e sobrescreve seu conteúdo.\n\n( ) O código abre o arquivo em modo de escrita e acrescenta seu conteúdo no final do arquivo.\n\nA sequência correta, de cima para baixo, é:",
      "materialKey": true,
      "code": "import csv\n\nwith open(\"dados.csv\", \"r\") as arquivo:\n    leitor_csv = csv.reader(arquivo)\n    for linha in leitor_csv:\n        print(linha)"
    },
    {
      "id": "imprimir-texto-linha-a-linha",
      "topic": "Arquivos, JSON e CSV",
      "stem": "U42024.2FC-01F\n\nSuponha que você tenha um arquivo de texto chamado dados.txt com várias linhas, onde cada linha representa um registro de informações separadas por vírgulas. Informe qual das opções abaixo representa o código correto em Python para ler o conteúdo do arquivo e imprimir cada linha.",
      "options": [
        "file = open(\"dados.txt\", \"w\")\nprint(file.read())\nfile.close()",
        "with open(\"dados.txt\", \"r\") as file:\n    dados = file.readlines()\n    print(dados)",
        "file = open(\"dados.txt\", \"a\")\nprint(file.read())\nfile.close()",
        "with open(\"dados.txt\", \"r\") as file:\n    for linha in file:\n        print(linha.strip())",
        "open(\"dados.txt\", \"r\")\nprint(dados)"
      ],
      "answer": 3,
      "source": "Modulo_4_Questionarios.pdf · Linguagem de Programação · pergunta 5, p. 10 (U42024.2FC-01F)",
      "solution": {
        "principle": "Iterar diretamente sobre o arquivo permite imprimir uma linha por vez.",
        "steps": [
          "Use o modo \"r\" para ler dados.txt. O bloco with fecha o arquivo automaticamente ao terminar.",
          "O for linha in file: lê uma linha por vez. print(linha.strip()) remove os espaços e a quebra de linha nas extremidades e imprime a linha com a quebra adicionada por print().",
          "A opção com readlines() seguida de print(dados) imprime a lista inteira de uma vez. A quarta opção é a que imprime cada linha separadamente."
        ]
      },
      "codeOptions": true,
      "materialKey": true
    },
    {
      "id": "modo-de-arquivo-com-mais",
      "topic": "Arquivos, JSON e CSV",
      "stem": "Ao trabalhar com arquivos em Python, é essencial compreender os diferentes modos de acesso utilizados ao abrir arquivos. Um dos modos de acesso comuns é o uso do símbolo +, que pode ser acrescentado ao modo principal de acesso (por exemplo, \"r\" para leitura ou \"w\" para escrita). Neste contexto, avalie as asserções a seguir e a relação proposta entre elas.\n\nI. Ao abrir um arquivo em Python, o símbolo + pode ser adicionado ao modo de acesso (por exemplo, \"r+\" ou \"w+\"), permitindo a leitura e escrita simultâneas no arquivo.\n\nPORQUE\n\nII. O uso do símbolo + no modo de acesso é uma prática recomendada para garantir que o arquivo seja aberto no modo de leitura e escrita, tornando-o mais versátil em operações de manipulação de dados.\n\nA respeito dessas asserções, assinale a opção correta:",
      "options": [
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "As asserções I e II são proposições falsas.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I."
      ],
      "answer": 1,
      "source": "WhatsApp Unknown 2026-12-03 at 20.06.27.zip · captura 12.31.48 (4) · pergunta 5",
      "solution": {
        "principle": "O modificador + habilita leitura e escrita no mesmo arquivo aberto.",
        "steps": [
          "I é verdadeira na leitura da questão. Um arquivo aberto com r+ ou w+ admite tanto read() quanto write() durante a mesma abertura.",
          "II explica o efeito do modificador. Use + quando a tarefa precisar das duas operações no mesmo arquivo aberto.",
          "O modo base continua fazendo diferença. r+ exige um arquivo existente e preserva o conteúdo ao abri-lo. w+ cria o arquivo se ele falta e trunca o conteúdo se ele já existe."
        ],
        "note": "“Simultâneas” significa que as duas operações ficam disponíveis durante a mesma abertura. O modificador não executa leitura e escrita em paralelo."
      },
      "materialKey": true
    }
  ]
};
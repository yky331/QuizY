(() => {
  "use strict";

  const foundations = "Fundamentos e modelos";
  const modeling = "Modelagem e relacionamentos";
  const physical = "DDL, tipos e integridade";
  const sql = "Consultas e agregação";
  const advanced = "Índices, gatilhos e NoSQL";

  const figure = (file, width, height, alt, following) => ({ file, width, height, alt, following });
  const question = (id, topic, source, stem, options, answer, principle, extra = {}) => ({
    id, topic, source, stem, options, answer, solution: { principle }, ...extra
  });

  const questions = [
    question("sgbd", foundations,
      "WhatsApp Image 2026-11-25 at 18.36.34.jpeg · pergunta 5",
      `“O objetivo de um SGBD é proporcionar o acesso fácil e eficiente a informações armazenadas (...) que mantém não somente os dados, mas a forma como são armazenados, contendo uma descrição completa desse banco. Essas informações são guardadas no catálogo do SGBD, o qual contém dados sobre a estrutura de cada arquivo, o tipo e o formato de armazenamento de cada tipo de dados e suas restrições.”

Fonte: Cardoso (2012, p. 17).

Escolha a alternativa que represente um SGBD.`,
      [
        "Delphi.",
        "SQL.",
        "Visual Basic.",
        "NoSQL.",
        "SQL Server."
      ], 4,
      "SQL Server é um SGBD. SQL é uma linguagem, NoSQL é uma família de abordagens e Delphi e Visual Basic são tecnologias de desenvolvimento."
    ),
    question("campo", foundations,
      "Banco de dados. Questionários 1 e 2.pdf · Questionário 1 · questão 3, p. 2\nTambém em cvxcv.pdf · Atividade da Quinzena 1 · pergunta 5, pp. 4–5",
      `Combinando-se vários caracteres é possível construir palavras e frases que serão utilizadas na composição dos dados a serem armazenados de forma digital. Essas palavras e frases podem ser organizadas de forma a dar um significado no contexto de um domínio de aplicação e a esse dado daremos o nome de campo.

Escolha a alternativa cujos valores podem ser considerados de um mesmo campo.`,
      [
        "33.5, 25 e Rua X.",
        "4, 8, 10/05/1900.",
        "2, 23.5 e Sílvio.",
        "João, Pedro e Maria.",
        "03/06/1950, Silvio e João."
      ], 3,
      "João, Pedro e Maria podem ser valores de um campo de nome. As demais opções misturam domínios como nomes, datas, endereços e números."
    ),
    question("registro", foundations,
      "WhatsApp Image 2026-11-28 at 09.41.55 (2).jpeg · pergunta 4\nTambém em cvxcv.pdf · Atividade da Quinzena 1 · pergunta 2, pp. 2–3",
      `Analise o texto:

“[...] Um campo é, portanto, um dado que possui um significado, como um nome, a idade de alguém, o salário de um funcionário, seu documento, endereço etc.

Por sua vez, um conjunto de campos podem compor uma informação mais completa a respeito de alguém ou de algo. Por exemplo, podemos agrupar o nome, o documento, o endereço e o salário de um determinado funcionário.”

Fonte: elaborado pelo autor.

Assinale a alternativa que represente o agrupamento de dados ao qual o texto se refere.`,
      [
        "Arquivo.",
        "Caractere.",
        "Número.",
        "Registro.",
        "Palavra."
      ], 3,
      "Os campos descrevem uma ocorrência do funcionário. Juntos, formam um registro, equivalente a uma linha em uma tabela relacional."
    ),
    question("modelos", foundations,
      "Banco de dados. Questionários 1 e 2.pdf · Questionário 1 · questão 4, p. 2",
      `Os Bancos de Dados podem apresentar diferentes formas de modelagem de dados.
Analise as afirmações abaixo sobre os diferentes modelos de Banco de Dados:

I. Banco de dados hierárquico utiliza grafo na representação de dados.
II. Banco de dados em rede utiliza árvore na representação de dados.
III. Banco de dados relacional utiliza tabelas na representação de dados.
IV. Banco de dados orientado a objetos utiliza o conceito de classe na representação de dados.

É correto apenas o que se afirma em:`,
      [
        "II, III e IV, apenas.",
        "III e IV, apenas.",
        "I, apenas.",
        "I e II, apenas.",
        "II e III, apenas."
      ], 1,
      "Na classificação didática, a estrutura distintiva do modelo hierárquico é uma árvore e a do modelo em rede, um grafo com vínculos mais gerais. A árvore também é um grafo no sentido matemático. As tabelas e classes caracterizam os dois últimos modelos, respectivamente.",
      {
        materialKey: true
      }
    ),
    question("modelo-rede", foundations,
      "WhatsApp Image 2026-11-25 at 18.36.33 (1).jpeg · pergunta 2",
      "Analise a imagem abaixo:",
      [
        "Banco de dados hierárquico.",
        "Banco de dados orientado a objetos.",
        "Banco de dados em rede.",
        "Banco de dados interligado.",
        "Banco de dados relacional."
      ], 2,
      "Os elementos estão ligados por múltiplos caminhos. Essa organização em grafo representa o modelo em rede.",
      {
        figures: [
          figure("modelo-rede.png", 314, 179, "Departamento de vendas liga-se a Comissão e Funcionário. Comissão e Funcionário se ligam entre si, e ambos se ligam a Vendas.")
        ],
        prompt: "Assinale a alternativa que represente o modelo de banco de dados representado na imagem."
      }
    ),
    question("charge-modelo-relacional", foundations,
      "cvxcv.pdf · Atividade da Quinzena 1 · pergunta 4, p. 4",
      "Analise a imagem abaixo:",
      [
        "Banco de dados em rede.",
        "Banco de dados orientado a objetos.",
        "Banco de dados interligado",
        "Banco de dados hierárquico.",
        "Banco de dados relacional."
      ], 4,
      "A charge mostra a reação do público às perguntas sobre querer mudança e querer mudar. A figura não traz uma estrutura de dados que permita identificar um modelo. A resposta abaixo foi a indicada pela plataforma.",
      {
        materialKey: true,
        figures: [
          figure("charge-mudanca.png", 660, 425, "Charge em dois quadros. No primeiro, um orador pergunta “Quem quer mudança?” e o público levanta as mãos. No segundo, ele pergunta “Quem quer mudar?” e ninguém levanta a mão.")
        ],
        prompt: "Assinale a alternativa que apresente o modelo de banco de dados representado na imagem."
      }
    ),
    question("cartoes-perfurados", foundations,
      "WhatsApp Image 2026-11-23 at 20.08.24.jpeg · pergunta 5\nTambém em Banco de dados. Questionários 1 e 2.pdf · Questionário 1, questão 2, pp. 1–2\nTambém em Banco de Dados.pdf · p. 1, pergunta 1",
      `“Os cartões perfurados representavam informações através de furos dispostos em linha em cartões de papel, onde a presença ou não do furo no papel representava valores binários (0 ou 1) e podia ser lido por uma máquina específica, que também era responsável pelo processamento dos dados.”

Fonte: Alves (2021, p.12).

Indique se as afirmações abaixo são verdadeiras (V) ou falsas (F):

(  ) Os cartões perfurados foram criados pela empresa IBM, idealizado por Hollerith.
(  ) Os cartões perfurados foram uma das principais formas de armazenamento de informações do início da era computacional.
(  ) Os cartões perfurados eram armazenados em fichas catalogadas que representavam os registros doa bancos de dados.
(  ) A necessidade de armazenamento dos cartões perfurados gerou o primeiro banco de dados computacional.
(  ) O primeiro banco de dados era um armário de aço para armazenagem de cartões perfurados.

A sequência correta, de cima para baixo, é:`,
      [
        "V-V-V-F-F",
        "F-V-V-F-F",
        "V-V-F-F-V",
        "V-F-F-F-V",
        "F-F-V-V-V"
      ], 2,
      "A sequência indicada na avaliação é V, V, F, F, V. Na história da tecnologia, os cartões perfurados antecedem a IBM, e Hollerith os adaptou ao processamento de dados. A apostila usa armários de aço como exemplo de acervo físico.",
      {
        materialKey: true
      }
    ),
    question("origem-modelo-relacional", foundations,
      "WhatsApp Image 2026-11-25 at 18.36.33 (2).jpeg · pergunta 3",
      `Na década de 70 houve um avanço significativo na forma como os dados eram armazenados e recuperados em sistemas computacionais. Foi nessa época que surgiu o conceito de Banco de Dados Relacional, do qual falaremos mais profundamente a seguir, mas cujo modo de operação é ainda a base de operação de grande parte dos bancos de dados atuais.

Sobre Bancos de Dados Relacionais, indique se as afirmações abaixo são verdadeiras (V) ou falsas (F):

(  ) Foram desenvolvidos por Edgard F. Codd em 1968.
(  ) Foram desenvolvidos por Peter Chen, em 1976.
(  ) Foram desenvolvidos aplicando-se conceitos da matemática no gerenciamento de dados.
(  ) Utilizam linguagem SQL como base para seu desenvolvimento.
(  ) Utilizam diagrama de entidade e relacionamento como principal forma de representação.

A sequência correta, de cima para baixo, é:`,
      [
        "V-V-F-V-V",
        "V-F-V-F-V",
        "F-V-V-V-V",
        "V-V-V-V-V",
        "V-F-V-V-V"
      ], 4,
      "A avaliação marca V, F, V, V, V. A apostila atribui a formulação dos princípios a Codd em 1968. O artigo de Codd sobre o modelo relacional foi publicado em 1970, e Peter Chen publicou o modelo entidade-relacionamento.",
      {
        materialKey: true
      }
    ),
    question("cronologia-bancos-sql", foundations,
      "WhatsApp Image 2026-11-25 at 18.36.33 (3).jpeg · pergunta 4",
      `Com os primeiros computadores surgiram, também, os primeiros bancos de dados. E a evolução dos computadores alavancou a evolução da forma como os dados eram armazenados. Com isso, pode-se traçar um paralelo entre a evolução dos computadores com a evolução dos conceitos de armazenamento de informação.

Indique se as afirmações abaixo são verdadeiras (V) ou falsas (F):

(  ) Na década de 60, os operadores de bancos de dados necessitavam conhecer a estrutura do hardware.
(  ) Na década de 70 surgiram os bancos de dados relacionais.
(  ) Na década de 80 surge a linguagem padrão, com a sigla SQL Structures Query Language).
(  ) Na década de 90 a estrutura cliente-servidor se populariza.
(  ) Nos anos 2000 surgem os primeiros bancos de dados não relacionais.

A sequência correta, de cima para baixo, é:`,
      [
        "V-F-V-F-V",
        "V-V-V-F-F",
        "V-V-F-F-V",
        "V-V-F-V-V",
        "V-V-V-V-V"
      ], 3,
      "A plataforma indica V, V, F, V, V. O SQL foi desenvolvido na década de 1970 e padronizado na década de 1980. Nos anos 2000 se popularizaram sistemas chamados de NoSQL. Já havia bancos não relacionais antes disso, como o IMS hierárquico de 1968.",
      {
        materialKey: true
      }
    ),
    question("mer-der", modeling,
      "WhatsApp Image 2026-11-23 at 20.08.23.jpeg · pergunta 1",
      `No modelo de Entidade e Relacionamento, as entidades são representadas por retângulos, enquanto os relacionamentos são indicados por losangos ou linhas que conectam as entidades. Cada entidade possui atributos que descrevem suas características, e esses atributos são representados como elipses conectadas às entidades.

Sobre o modelo de entidade e relacionamento, avalie as asserções a seguir e a relação proposta entre elas.

I. O DER é utilizado na fase de modelagem conceitual para facilitar a comunicação entre desenvolvedores e stakeholders, garantindo uma compreensão clara da estrutura do banco de dados.

PORQUE

II. O Diagrama de Entidade e Relacionamento (DER) é uma ferramenta que representa graficamente as entidades e seus relacionamentos em um banco de dados.

A respeito dessas asserções, assinale a opção correta:`,
      [
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "As asserções I e II são proposições falsas.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira."
      ], 0,
      "A representação gráfica permite discutir as entidades e seus vínculos com as pessoas envolvidas no projeto e, por isso, facilita a comunicação."
    ),
    question("mer-funcionario", modeling,
      "Banco de Dados.pdf · p. 2, pergunta 2",
      `"O modelo designado por MER (modelo entidade-relacionamento), DER (diagrama entidade-relacionamento) ou ERA (entidade-relacionamento e atributo), foi criado por Peter Chen em 1976. Trata-se de uma modelagem conceitual. A denominação DER comumente diz respeito ao diagrama que é utilizado para mostrar sua representação gráfica."

Fonte: Cardoso (2012, p. 27).

Sobre o MER, analise as afirmações abaixo:

I. Um funcionário deve ser representado como uma entidade.
II. O salário do funcionário deve ser representado como uma entidade.
III. Um relacionamento entre entidades pode ser representado como uma entidade..
IV. Um atributo determinante pode ser composto por vários atributos

É correto apenas o que se afirma em:`,
      [
        "I e II",
        "I e IV",
        "II, III e IV",
        "I, II e III",
        "I, III e IV"
      ], 4,
      "O funcionário é a entidade do cadastro e o salário é um atributo nesse recorte. Um vínculo pode originar uma entidade associativa, e um identificador pode ser composto."
    ),
    question("mer-professor", modeling,
      "Banco de Dados.pdf · p. 2, pergunta 3",
      `“O modelo é designado por MER (modelo entidade-relacionamento), DER (diagrama entidade-relacionamento) ou ERA (entidade-relacionamento e atributo), e foi criado por Peter Chen em 1976. Trata-se de uma modelagem conceitual. A denominação DER comumente diz respeito ao diagrama que é utilizado para mostrar sua representação gráfica.”

Fonte: Cardoso (2012, p. 27).

Sobre o MER, analise as afirmações abaixo:

I. Um professor deve ser representado como uma entidade.
II. O nome de um professor deve ser representado como uma entidade.
III. Uma entidade pode ser composta por várias entidades.
IV. Uma entidade precisa ter um atributo determinante.

É correto apenas o que se afirma em:`,
      [
        "I e IV, apenas.",
        "I e III, apenas.",
        "I, apenas.",
        "II e III, apenas.",
        "I e II, apenas."
      ], 0,
      "O gabarito trata Professor como entidade, nome como atributo e a identificação de cada ocorrência como necessária. Uma entidade fraca pode depender de outra para a sua identificação.",
      {
        materialKey: true
      }
    ),
    question("atributo-chave", modeling,
      "WhatsApp Image 2026-11-28 at 09.41.55 (3).jpeg · pergunta 5",
      `Atributo: é o conjunto de valores que descrevem a entidade. A partir dos atributos são geradas as informações que compõem as entidades. São exemplos de atributos da entidade cliente: nome, endereço, cpf, telefone etc.

Sobre atributos de uma entidade, avalie as asserções a seguir e a relação proposta entre elas.

I. Um atributo determinante é aquele que identifica, de forma única, um registro de uma entidade

PORQUE

II. O atributo determinante é chamado de atributo chave.

A respeito dessas asserções, assinale a opção correta:`,
      [
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições falsas.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I."
      ], 4,
      "A identificação única é a propriedade da chave. Dar o nome de atributo-chave a esse identificador repete a terminologia e não demonstra a propriedade."
    ),
    question("atributos-cliente", modeling,
      "cvxcv.pdf · Atividade da Quinzena 1 · pergunta 3, pp. 3–4",
      `Uma clínica está levantando os requisitos para organizar o cadastro de seus clientes em um diagrama de entidade e relacionamento. Na entidade Cliente, o analista definiu os atributos ID_Cliente, nome, endereço e telefones. O atributo endereço foi detalhado em logradouro, número e complemento, e a clínica permite registrar mais de um telefone para o mesmo cliente.
Considerando a classificação dos atributos no MER, assinale a alternativa correta:`,
      [
        "ID_Cliente é composto; endereço é monovalorado; telefones é determinante.",
        "ID_Cliente é determinante; endereço é composto; telefones é multivalorado.",
        "ID_Cliente é multivalorado; endereço é determinante; telefones é composto.",
        "ID_Cliente é monovalorado; endereço é determinante; telefones é compartilhado.",
        "ID_Cliente é determinante; endereço é multivalorado; telefones é composto."
      ], 1,
      "ID_Cliente distingue cada ocorrência da entidade, por isso é determinante. O endereço é composto porque se divide em subatributos. Telefones é multivalorado porque um cliente pode ter mais de um número."
    ),
    question("especializacao-caes", modeling,
      "Banco de dados. Questionários 1 e 2.pdf · Questionário 1 · questão 1, p. 1",
      `Algumas entidades podem possuir subentidades. Por exemplo, uma conta corrente pode ser representada por uma conta de pessoa física ou jurídica. Chamaremos a conta de pessoa física ou jurídica como uma especialização da conta corrente. Por sua vez, a conta corrente é uma generalização das contas de pessoa física e jurídica. Suponha uma entidade cachorro, que pode ser especializada em cães de pequeno porte e cães de porte médio.
Sobre especialização e generalização, avalie as asserções a seguir e a relação proposta entre elas.

I. A especialização da qual o texto trata é parcial disjuntiva

PORQUE

II. Nem todo cachorro é de porte pequeno ou médio e um cachorro não pode ser de porte pequeno e médio ao mesmo tempo.

A respeito dessas asserções, assinale a opção correta:`,
      [
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições falsas."
      ], 1,
      "Cães de outras categorias podem ficar fora das subclasses, o que torna a especialização parcial. As duas subclasses são mutuamente exclusivas, o que a torna disjuntiva."
    ),
    question("especializacao-conta", modeling,
      "Banco de dados. Questionários 1 e 2.pdf · Questionário 1 · questão 5, p. 3",
      `Algumas entidades podem possuir subentidades. Por exemplo, uma conta corrente pode ser representada por uma conta de pessoa física ou jurídica. Chamaremos a conta de pessoa física ou jurídica como uma especialização da conta corrente. Por sua vez, a conta corrente é uma generalização das contas de pessoa física e jurídica.

Sobre especialização e generalização, analise as afirmações abaixo:

I. A especialização total define que não pode haver uma entidade diferente de uma de suas especializações.
II. A especialização disjuntiva define que uma entidade não pode assumir duas especializações de forma simultânea.
III. A especialização parcial define que podem existir entidades diferentes das definidas em suas especializações.
IV. A especialização compartilhada define que uma entidade pode assumir duas ou mais de suas especializações simultaneamente.

É correto o que se afirma em:`,
      [
        "II, III e IV, apenas.",
        "I e IV, apenas.",
        "I, II e III, apenas.",
        "I e III, apenas.",
        "I, II, III e IV, apenas."
      ], 4,
      "Total e parcial tratam da obrigatoriedade de pertencer a alguma subclasse. Disjuntiva e compartilhada tratam da possibilidade de pertencer a mais de uma."
    ),
    question("especializacao-varejo", modeling,
      "Banco de Dados.pdf · p. 3, pergunta 4",
      `Em um sistema de varejo, a entidade Funcionário pode assumir os papéis Vendedor ou Caixa. A política da empresa não permite que a mesma pessoa acumule simultaneamente esses dois papéis. Além disso, há funcionários de outras áreas (por exemplo, RH, TI) que não se enquadram nesses papéis.

Qual classificação descreve corretamente essa especialização da entidade Funcionário?`,
      [
        "Parcial e compartilhada",
        "Parcial e disjuntiva",
        "Total com entidade associativa",
        "Total e disjuntiva",
        "Total e compartilhada"
      ], 1,
      "A especialização é parcial porque existem funcionários fora das duas subclasses. É disjuntiva porque uma mesma pessoa não pode ocupar as duas subclasses ao mesmo tempo."
    ),
    question("modelo-descritivo", modeling,
      "Banco de Dados.pdf · p. 3, pergunta 5",
      `A modelagem de um banco de dados é um processo de abstração que define, em um modelo relacional de banco de dados, quais são as entidades, quais atributos representarão essas entidades e, também, quais serão os relacionamentos que existirão entre essas entidades e quais modelos de relacionamentos serão empregados. Quanto melhor for o modelo, mais eficiente será o banco de dados em representar os dados reais de uma empresa/associação.

O modelo descritivo é a fase de levantamento de requisitos. Nessa fase, temos como resultado...`,
      [
        "um texto com a explicação detalhada do funcionamento do banco de dados.",
        "um diagrama representando as entidades e seus relacionamentos.",
        "um diagrama representando as tabelas e a forma como estão associadas umas às outras.",
        "um diagrama e um dicionário de dados para cada entidade representada nesse diagrama.",
        "um diagrama com as tabelas e um dicionário de dados para cada tabela representada no diagrama."
      ], 0,
      "No método descrito pelo material, o levantamento documenta requisitos e regras do domínio em texto. O DER e o esquema de tabelas são construídos em etapas posteriores."
    ),
    question("modelo-descritivo-responsabilidade", modeling,
      "Banco de Dados - Quinzena 1.pdf · pergunta 2, pp. 2–3",
      `A modelagem de um banco de dados é um processo de abstração que define, em um modelo relacional de banco de dados, quais são as entidades, quais atributos representarão essas entidades e, também, quais serão os relacionamentos que existirão entre essas entidades e quais modelos de relacionamentos serão empregados. Quanto melhor for o modelo, mais eficiente será o banco de dados em representar os dados reais de uma empresa/associação.

Sobre modelagem de banco de dados, avalie as asserções a seguir e a relação proposta entre elas.

I. O modelo descritivo deve ser realizado especificamente pelo profissional de banco de dados

PORQUE

II. Toda modelagem do banco de dados depende de quão eficiente é o modelo descritivo

A respeito dessas asserções, assinale a opção correta:`,
      [
        "As asserções I e II são proposições falsas.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I."
      ], 2,
      "O modelo descritivo pode ser elaborado com analistas, especialistas do domínio e usuários. No processo descrito no material, a qualidade desse levantamento orienta as etapas seguintes da modelagem.",
      { materialKey: true }
    ),
    question("cardinalidade-um-para-muitos-chave-estrangeira", modeling,
      "Banco de Dados - Quinzena 1.pdf · pergunta 4, pp. 4–5",
      `Em bancos de dados, a cardinalidade define a quantidade de ocorrências ou instâncias de uma entidade que está relacionada com outra entidade. Essa relação pode ser definida por um conjunto de chaves primária e estrangeira, que estabelece uma conexão entre as entidades do banco de dados.

Com relação à cardinalidade, assinale a alternativa correta:`,
      [
        "em uma cardinalidade um para muitos a relação é definida através da criação de uma chave estrangeira em uma das entidades já existentes",
        "em uma cardinalidade um para um, existe a necessidade da criação de uma nova entidade para representar a relação.",
        "em uma cardinalidade muitos para muitos a relação é definida através da criação de uma chave estrangeira em uma das entidades já existentes",
        "em uma cardinalidade um para muitos é necessária a criação de uma nova entidade para representar a relação.",
        "em uma cardinalidade um para um não há necessidade de se criar uma relação"
      ], 0,
      "Na implementação relacional de um relacionamento de um para muitos, a tabela do lado muitos recebe a chave estrangeira que referencia a chave da tabela do lado um.",
      { materialKey: true }
    ),
    question("curso-turma", modeling,
      "WhatsApp Image 2026-11-23 at 20.08.23 (2).jpeg · pergunta 3",
      "Uma instituição possui as entidades Curso e Turma no MER. Cada Curso pode ofertar várias Turmas, e cada Turma está ligada a um único Curso. Ao transformar esse relacionamento para o modelo relacional, a forma correta de representá-lo é:",
      [
        "Adicionar a chave estrangeira CursoID em Turma (lado N), garantindo integridade referencial.",
        "Criar uma tabela intermediária Curso_Turma para resolver o relacionamento.",
        "Definir chave primária composta (CursoID, TurmaID) para a tabela Turma.",
        "Não é necessário chave estrangeira, pois o vínculo é implícito pelo nome.",
        "Adicionar a chave estrangeira TurmaID em Curso (lado 1), pois o lado 1 controla o relacionamento."
      ], 0,
      "O CursoID fica em Turma e referencia a chave de Curso. Para exigir que cada turma tenha um curso, a coluna precisa também de NOT NULL."
    ),
    question("cardinalidade-funcionario-dependentes", modeling,
      "WhatsApp Image 2026-11-29 at 09.39.52 (3).jpeg",
      `Um relacionamento é a associação entre entidades que podem ou não gerar informações extras na base de dados. Os relacionamentos pressupõem uma cardinalidade, que serão representadas por um para (x, y), onde x é a cardinalidade mínima e y é a cardinalidade máxima. Leremos que uma instância da entidade A está relacionada com, no mínimo x e no máximo y, instâncias da entidade B.

Sobre cardinalidade, avalie as asserções a seguir e a relação proposta entre elas.

I. No relacionamento entre duas entidades, na qual a primeira representa um funcionário e a segunda seus dependentes, a cardinalidade é de um para muitos

PORQUE

II. Um determinado funcionário pode ter vários dependentes mais um dependente só pode pertencer a um funcionário.

A respeito dessas asserções, assinale a opção correta:`,
      [
        "As asserções I e II são proposições falsas.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I."
      ], 4,
      "Nesse cenário, um funcionário pode ter vários dependentes, e cada dependente está ligado a um só funcionário. Essa regra explica a cardinalidade de um para muitos."
    ),
    question("editora-livros-autores", modeling,
      "WhatsApp Image 2026-11-29 at 09.39.52.jpeg · pergunta 2 · U12026.1GS-01F",
      "Uma editora está estruturando o projeto de seu banco de dados para controlar livros e autores. Durante a análise do negócio, verificou-se que um mesmo livro pode ser escrito por vários autores e que um mesmo autor pode participar da autoria de vários livros. Ao converter esse cenário para um modelo relacional, a alternativa que representa corretamente essa situação é:",
      [
        "Armazenar todos os livros de cada autor em um único campo textual, separando os títulos por vírgula para preservar o relacionamento.",
        "Eliminar a entidade Autor e manter apenas a entidade Livro, pois a autoria pode ser tratada como uma descrição complementar.",
        "Inserir o nome do autor diretamente em vários campos na tabela Livro, pois isso simplifica a consulta e reduz tabelas.",
        "Criar uma chave estrangeira AutorID em Livro, pois todo relacionamento entre entidades deve ser resolvido no lado do livro.",
        "Criar uma tabela associativa, como Autoria, contendo as chaves de Livro e Autor, pois o relacionamento é muitos para muitos."
      ], 4,
      "A tabela Autoria registra uma linha para cada vínculo entre um livro e um autor. As chaves estrangeiras permitem associar o mesmo livro a vários autores e o mesmo autor a vários livros."
    ),
    question("venda-produto", modeling,
      "WhatsApp Image 2026-11-23 at 20.08.23 (3).jpeg · pergunta 4",
      "Analisando a imagem abaixo:",
      [
        "gera uma nova entidade, visto que o relacionamento entre elas é 1 para n.",
        "não gera uma nova entidade, visto que o relacionamento entre elas é 0 par n.",
        "gera uma nova entidade, visto que o relacionamento entre elas é n para n.",
        "não gera uma nova entidade, visto que o relacionamento entre elas é 1 para n.",
        "não gera uma nova entidade, visto que o relacionamento entre elas é 1 para 0."
      ], 2,
      "A cardinalidade máxima é N em ambos os lados. A implementação relacional usa uma tabela associativa, que pode guardar a quantidade de cada produto em uma venda.",
      {
        figures: [
          figure("venda-produto.png", 421, 223, "Diagrama com Cliente, Venda e Produto. Venda e Produto se ligam pelo relacionamento contém, com cardinalidades (0, N) e (1, N), e atributo quantidade.")
        ],
        prompt: "É possível verificar que existe uma relação entre a entidade venda e a entidade produto. Essa relação..."
      }
    ),
    question("notacao-entidade-associativa", modeling,
      "cvxcv.pdf · Atividade da Quinzena 1 · pergunta 1, pp. 1–2",
      `Um relacionamento é a associação entre entidades que podem ou não gerar informações extras na base de dados. Os relacionamentos pressupõem uma cardinalidade, que serão representadas por um para (x, y), onde x é a cardinalidade mínima e y é a cardinalidade máxima. Leremos que uma instância da entidade A está relacionada com, no mínimo x e no máximo y, instâncias da entidade B.

O relacionamento muitos para muitos...`,
      [
        "é chamado de entidade de associativa e a representamos pelo losango (que representa a relação) dentro de um retângulo, representando que essa relação é, também, uma entidade.",
        "não gera nova entidade, já que pode ser representado por um atributo dentro de uma das entidades envolvidas no relacionamento.",
        "indica que uma instância na entidade A está associada a qualquer número de instâncias na entidade B e uma instância na entidade B está associada a, no máximo, uma instância na entidade A.",
        "pode representar toda uma abstração de um problema em detalhes. Essa abstração é construída através do que chamamos de modelagem do banco de dados.",
        "indica que uma instância na entidade A está associada, no máximo, a uma instância na entidade B e uma instância na entidade B está associada a, no máximo, uma instância na entidade A."
      ], 0,
      "Em um relacionamento N:N, a cardinalidade máxima é muitos nos dois sentidos. Nessa notação, o losango indica o relacionamento e o retângulo ao redor indica que ele também é tratado como uma entidade associativa."
    ),
    question("disciplina-estudante", modeling,
      "WhatsApp Image 2026-11-25 at 18.38.31 (2).jpeg · pergunta 3",
      "Observe a Figura:",
      [
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "As asserções I e II são proposições falsas."
      ], 3,
      "O relacionamento é N:N. O mapeamento relacional padrão cria uma tabela associativa com chaves estrangeiras para Disciplina e Estudante.",
      {
        figures: [
          figure("disciplina-estudante.png", 179, 328, "Disciplina e Estudante estão ligados por CURSA. A cardinalidade (1, N) aparece dos dois lados.")
        ],
        prompt: `Fonte: elaborada pelo autor.

Com base na figura, analise as asserções abaixo e a relação entre elas:

I. O relacionamento CURSA resultará em uma entidade no modelo físico.

PORQUE

II. Todo relacionamento do tipo "muitos para muitos” resultará em uma entidade no modelo físico.

A respeito dessas asserções, assinale a opção correta:`
      }
    ),
    question("fk-clinica", physical,
      "Banco de Dados - Universidade São Francisco.pdf · Atividade da Quinzena 2 · pergunta 1, pp. 1–2",
      `Durante a implementação do banco de dados de uma clínica, a equipe técnica converteu o modelo lógico em comandos SQL para criar as tabelas Paciente e Consulta. Na tabela Consulta, foi incluído o campo ID_Paciente para indicar a qual paciente cada consulta pertence. O objetivo é garantir que não exista consulta cadastrada para um paciente inexistente no sistema.
Considerando a criação do modelo físico em um SGBD relacional, o recurso mais adequado para assegurar esse vínculo entre as tabelas é:`,
      [
        "Definir ID_Paciente como atributo multivalorado, permitindo associar vários pacientes à mesma consulta.",
        "Aplicar uma função de agregação sobre ID_Paciente para validar a existência do registro.",
        "Armazenar o nome do paciente diretamente em Consulta, evitando consultas entre tabelas.",
        "Utilizar uma chave estrangeira em Consulta, referenciando a chave primária de Paciente.",
        "Criar um índice em Paciente para substituir a necessidade de relacionamento entre tabelas."
      ], 3,
      "A chave estrangeira exige a existência do paciente referenciado. Para também impedir consultas sem paciente, use NOT NULL em ID_Paciente."
    ),
    question("fk-pedidos", physical,
      "Banco de Dados.pdf · p. 4, pergunta 2",
      `Uma equipe de desenvolvimento está implementando, no SQL Server, o modelo físico de um sistema comercial. No projeto lógico, existem as tabelas Cliente (ID_Cliente, Nome) e Pedido (ID_Pedido, DataPedido, ID_Cliente). A equipe precisa garantir que cada pedido esteja vinculado a um cliente já cadastrado e que esse vínculo possa ser usado com segurança nas consultas.
Considerando a criação do modelo físico em um SGBD relacional, qual decisão atende corretamente essa necessidade?`,
      [
        "Criar a tabela Pedido sem o campo ID_Cliente, porque o relacionamento pode ser reconstruído depois por ordenação dos registros.",
        "Definir o campo ID_Cliente na tabela Pedido como chave estrangeira que referencia ID_Cliente da tabela Cliente.",
        "Manter o relacionamento apenas na aplicação, sem qualquer restrição implementada no banco de dados.",
        "Armazenar o nome do cliente diretamente na tabela Pedido, dispensando relacionamentos entre tabelas.",
        "Transformar o campo ID_Cliente da tabela Pedido em chave primária exclusiva, substituindo o identificador do pedido."
      ], 1,
      "A chave estrangeira valida o vínculo entre Pedido e Cliente. Use também NOT NULL se todo pedido precisar informar um cliente."
    ),
    question("identity", physical,
      "Banco de Dados - Universidade São Francisco.pdf · Atividade da Quinzena 2 · pergunta 2, p. 2",
      "Qual é o comando que utilizamos para indicar que um campo será auto-numerador no Microsoft SQL Server",
      [
        "Auto",
        "Sum",
        "Identity",
        "Auto-numerator",
        "Sequence-numerator"
      ], 2,
      "IDENTITY gera valores com uma semente e um incremento. Isso, sozinho, não impõe unicidade. Use uma restrição PRIMARY KEY ou UNIQUE quando necessário."
    ),
    question("ddl-vf", physical,
      "WhatsApp Image 2026-11-23 at 20.08.26.jpeg · pergunta 1",
      `A criação de um modelo físico de banco de dados no SQL Server exige conhecimento de comandos SQL e dos principais tipos de dados suportados pelo sistema. Entre os comandos mais usados estão CREATE, ALTER e DROP, pertencentes à DDL (Data Definition Language). A modelagem física também depende da correta definição de chaves primárias e estrangeiras, além da aplicação de restrições que garantam a integridade dos dados. Outro aspecto importante é a escolha adequada dos tipos de dados, como VARCHAR para textos variáveis e INT para números inteiros, o que influencia diretamente na performance e integridade do banco.

Com base no texto, analise as afirmações a seguir, classificando-as como (V) verdadeiras ou (F) falsas:
( ) O comando CREATE TABLE é utilizado para definir a estrutura de uma tabela, permitindo incluir atributos e restrições como PRIMARY KEY e NOT NULL.
( ) O tipo de dado VARCHAR(n) deve ser usado apenas quando o conteúdo textual tiver tamanho fixo, como em CPFs e CNPJs.
( ) O comando ALTER TABLE permite modificar a estrutura de uma tabela já existente, como adicionar colunas ou alterar tipos de dados.
( ) O comando DROP TABLE apaga uma tabela e seus dados do banco permanentemente.
( ) A definição de chaves estrangeiras (FOREIGN KEY) auxilia na manutenção da integridade referencial entre diferentes tabelas.

A sequência correta, de cima para baixo, é:`,
      [
        "VVFFF",
        "VFVFF",
        "VVVVV",
        "VFVVV",
        "VFVFV"
      ], 3,
      "Apenas a segunda afirmação é falsa. VARCHAR armazena textos de tamanho variável, enquanto CHAR tem tamanho fixo em bytes."
    ),
    question("ddl-integridade", physical,
      "Banco de dados. Questionários 1 e 2.pdf · Questionário 2 · questão 3, p. 5",
      `A implementação de um modelo físico de banco de dados envolve a definição das tabelas, atributos, chaves primárias e estrangeiras, bem como a criação de relacionamentos entre essas estruturas. Além disso, o uso de comandos DDL (Data Definition Language) permite a criação e modificação das estruturas do banco, enquanto comandos DML (Data Manipulation Language) são utilizados para inserir, atualizar e excluir dados. O conhecimento dos tipos de dados e das boas práticas no uso de restrições é essencial para garantir a integridade e o desempenho do sistema.

Com base no texto, analise as afirmações a seguir:

I. O comando CREATE TABLE é utilizado para definir a estrutura de uma nova tabela, incluindo os tipos de dados e restrições como NOT NULL, PRIMARY KEY e FOREIGN KEY.
II. O comando DROP permite apagar dados contidos em uma tabela sem remover a estrutura da tabela do banco.
III. A utilização do tipo VARCHAR(n) permite armazenar textos de tamanho variável, otimizando o uso de espaço em disco.
IV. A definição de uma chave estrangeira (FOREIGN KEY) garante que os valores de um campo correspondam aos valores existentes em outra tabela, assegurando a integridade referencial.

É correto apenas o que se afirma em:`,
      [
        "II, III e IV",
        "I, III e IV",
        "I, II e III",
        "I e II",
        "I, II, III e IV"
      ], 1,
      "CREATE TABLE estabelece a estrutura. VARCHAR(n) suporta dados de comprimento variável e a chave estrangeira verifica valores não nulos. DROP TABLE remove a própria tabela."
    ),
    question("ddl", physical,
      "Banco de dados. Questionários 1 e 2.pdf · Questionário 2 · questão 4, p. 5",
      `O desenvolvimento do modelo físico de um banco de dados utilizando SQL Server é feito através da utilização da linguagem Transact-SQL, ou simplesmente T-SQL, que é uma ferramenta utilizada por desenvolvedores na elaboração de aplicações que manipulam dados mantidos no SGBD da Microsoft, cujos comandos são divididos de acordo com a função.

Os comandos que compõem a divisão DDL são:`,
      [
        "INSERT, DELETE, UPDATE",
        "SELECT FROM WHERE",
        "BEGIN TRAN, COMMIT",
        "ALTER, CREATE, DROP",
        "GRANT, DENY"
      ], 3,
      "DDL define, altera ou remove objetos e estruturas. INSERT, DELETE e UPDATE atuam sobre os dados."
    ),
    question("ddl-estruturas-modelo-fisico", physical,
      "WhatsApp Image 2026-11-29 at 09.28.48 (3).jpeg",
      `A primeira fase do desenvolvimento de um modelo físico é a criação das estruturas que comporão o modelo. Essas estruturas, no SQL Server, são compostas por objetos que vão, desde o próprio banco de dados, até as tabelas, índices, procedimentos e funções que serão responsáveis por todo funcionamento do banco de dados. Para criar essas estruturas, bem como para modificá-las ou destruí-las, serão utilizados comandos da linguagem de definição de dados (DDL).

Fazem parte da DDL:`,
      [
        "insert, update e create.",
        "create, drop e alter.",
        "create, update e drop.",
        "insert, create e select.",
        "insert, delete e update."
      ], 1,
      "CREATE cria estruturas, DROP as remove e ALTER modifica estruturas existentes. Os três comandos fazem parte da linguagem de definição de dados."
    ),
    question("dcl", physical,
      "Banco de dados. Questionários 1 e 2.pdf · Questionário 2 · questão 5, p. 6",
      `O desenvolvimento do modelo físico de um banco de dados utilizando SQL Server é feito através da utilização da linguagem Transact-SQL, ou simplesmente T-SQL, que é uma ferramenta utilizada por desenvolvedores na elaboração de aplicações que manipulam dados mantidos no SGBD da Microsoft.

A T-SQL está dividida em partes, de acordo com sua função, assim:`,
      [
        "a DDL contém os comandos para criar consultas.",
        "a DQL contém os comandos para controlar as transações.",
        "a DML contém os comandos para criar as tabelas.",
        "a DCL contém os comandos para controlar os privilégios.",
        "a DTL contém os comandos para inserir os dados."
      ], 3,
      "DCL reúne comandos de controle de acesso. No SQL Server, GRANT, DENY e REVOKE administram permissões."
    ),
    question("autenticacao-login-sql-server", physical,
      "Captura de tela 2026-11-29 165319.png · pergunta 1",
      "Dado que:",
      [
        "o comando que cria a credencial de acesso ao servidor é CREATE USER nome_usuario FROM LOGIN nome_login",
        "o comando que cria a credencial de acesso ao servidor é ALTER LOGIN nome_login WITH PASSWORD = senha",
        "o comando que cria a credencial de acesso ao servidor é GRANT SHUTDOWN TO nome_login",
        "o comando que cria a credencial de acesso ao servidor é CREATE LOGIN nome_login WITH PASSWORD = senha",
        "o comando que cria a credencial de acesso ao servidor é GRANT ALTER ANY LOGIN TO nome_login"
      ], 3,
      "CREATE LOGIN cria um login no servidor. CREATE USER FROM LOGIN associa um login a um usuário de um banco de dados. Na alternativa, senha é um marcador. Uma senha literal precisa ser escrita entre aspas simples no comando.",
      {
        figures: [
          figure("autenticacao-sql-server.png", 578, 172, "Figura 3. No SQL Server Management Studio, as propriedades de Segurança do servidor mostram o modo de autenticação do Windows e o modo de autenticação do SQL Server e do Windows.")
        ],
        prompt: `A Figura 3 mostra como escolher a forma de autenticação permitida. Isso é feito clicando com o botão direito sobre o nome do servidor, escolhendo propriedades e selecionado o item segurança. É possível escolher a autenticação apenas utilizando as credenciais do Windows ou utilizando tanto as credenciais do Windows quanto as credenciais criadas no próprio SQL Server.

Uma vez que se escolha usar credenciais do próprio SQL Server....`
      }
    ),
    question("role-permissoes-usuarios", physical,
      "Captura de tela 2026-11-29 165943.png · pergunta 2",
      `Uma ROLE (papel/função) é um mecanismo do banco de dados que permite agrupar permissões para um determinado papel específico no banco.

Para criar uma ROLE:`,
      [
        "permite dar permissão a usuários que nunca fizeram acesso ao banco de dados.",
        "facilita dar acesso a diversos servidores de banco de dados.",
        "permite criar usuários em lote.",
        "facilita dar permissão a grupos de usuários.",
        "permite excluir usuários em lote."
      ], 3,
      "Uma ROLE reúne permissões em um papel. Os usuários que fazem parte desse papel recebem as permissões concedidas a ele.",
      {
        code: "EXEC sp_addrole @rolename = 'nome_role '",
        prompt: "Uma role..."
      }
    ),
    question("dml", physical,
      "WhatsApp Image 2026-11-28 at 09.41.56 (2).jpeg",
      `Uma vez que o modelo físico foi criado, é possível utilizar a Linguagem de Manipulação de Dados (DML) para inserir, remover ou atualizar dados em cada uma das tabelas do modelo lógico (MACHADO, 2020, p. 301).

Fazem parte do DML os comandos:`,
      [
        "create, update e drop.",
        "insert, create e select.",
        "insert, update e create.",
        "create, drop e alter.",
        "insert, update e delete."
      ], 4,
      "INSERT adiciona linhas, UPDATE altera linhas e DELETE remove linhas."
    ),
    question("insert-identity", physical,
      "Banco de Dados.pdf · p. 6, pergunta 4",
      "Dentro da DDL existe o comando INSERT, usado para inserir dados e cuja sintaxe é:",
      [
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições falsas."
      ], 2,
      "O gabarito considera o funcionamento padrão do SQL Server: o sistema gera o valor da coluna IDENTITY. Literais numéricos são escritos sem aspas e podem usar ponto decimal, convenção que não explica a geração de IDENTITY. SET IDENTITY_INSERT ON pode permitir valores explícitos. Embora o enunciado use DDL, INSERT pertence à DML.",
      {
        materialKey: true,
        figures: [
          figure("insert.png", 607, 53, "INSERT INTO nome_tabela (nome_Campo1, nome_Campo2, ..., nome_CampoN) VALUES (valor_Campo1, valor_Campo2, ..., valor_CampoN), (valor_Campo1, valor_Campo2, ..., valor_CampoN).")
        ],
        prompt: `Sobre o comando insert, avalie as asserções a seguir e a relação proposta entre elas.

I. Campo com a característica IDENTITY não deve ser alvo de um comando de inserção.

PORQUE

II. valores numéricos devem ser informados sem aspas, e casa decimal é representada por ponto(.).

A respeito dessas asserções, assinale a opção correta:`
      }
    ),
    question("bairro-chave-estrangeira-cidade", physical,
      "Banco de Dados - Quinzena 2.pdf · pergunta 2, pp. 2–3",
      "Observe a consulta abaixo:",
      [
        "A consulta foi criada utilizando DML.",
        "O nome do bairro, quando não existir, poderá ser ignorado.",
        "O bairro dependerá da existência de uma cidade para ser criado.",
        "O identificador do bairro será definido pelo usuário na sua criação.",
        "O nome do bairro terá sempre 60 caracteres."
      ], 2,
      "Para cadastrar um bairro, o campo idCidade precisa ser informado, pois tem a restrição NOT NULL. A chave estrangeira exige que o valor corresponda ao ID de uma cidade já cadastrada.",
      {
        materialKey: true,
        code: `CREATE TABLE BAIRRO
(
    ID_Bairro int identity primary key,
    nome varchar(60) not null,
    idCidade int not null references Cidade(ID_Cidade)
)`,
        prompt: "Sobre a consulta, assinale a resposta correta."
      }
    ),
    question("bairro", physical,
      "Banco de Dados.pdf · p. 5, pergunta 3",
      "Observe a consulta abaixo:",
      [
        "Não será inserido nenhum bairro porque a cidade 7 não existe no cadastro de cidades.",
        "Não serão inseridos dados porque o usuário não pode inserir o ID do bairro.",
        "Será inserido o bairro número 34 se ainda não existir nenhum bairro com esse ID.",
        "Será inserido o bairro número 34, chamado Bairro Nobre.",
        "Será inserido o bairro número 34, que pertence à cidade cujo ID é 7."
      ], 1,
      "Considerando que a tabela foi criada, existe uma coluna IDENTITY em ID_Bairro. O SQL Server rejeita o valor 34 explícito no INSERT com IDENTITY_INSERT desligado, que é o comportamento padrão. Com a configuração habilitada, ainda seria necessário respeitar as demais restrições da tabela.",
      {
        materialKey: true,
        figures: [
          figure("bairro.png", 313, 265, "CREATE TABLE BAIRRO (ID_Bairro int identity primary key, nome varchar(60) not null, idCidade int not null references Cidade(ID_Cidade)). INSERT INTO bairro (ID_Bairro, nome, idCidade) VALUES (34, 'Bairro Nobre', 7).")
        ],
        prompt: "Sobre a consulta, assinale a alternativa correta:"
      }
    ),
    question("idade", physical,
      "Banco de Dados - Universidade São Francisco.pdf · Atividade da Quinzena 2 · pergunta 5, p. 5",
      `Na implementação de um modelo físico de banco de dados, umas das etapas principais é a criação das tabelas. Para que o seu funcionamento seja otimizado, é essencial que os tipos corretos de cada campo sejam utilizados.

Sobre os tipos de dados utilizados para armazenamento de números inteiros, avalie as asserções a seguir e a relação proposta entre elas.

I. Para armazenamento da idade de uma pessoa, o melhor tipo a ser utilizado é o int.

PORQUE

II. O campo idade sempre armazenará um número inteiro.

A respeito dessas asserções, assinale a opção correta:`,
      [
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "As asserções I e II são proposições falsas.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I."
      ], 1,
      "O material considera a idade humana em anos completos. No SQL Server, TINYINT guarda inteiros de 0 a 255, ocupa 1 byte e é suficiente para esse intervalo de idades. INT ocupa 4 bytes. Quando se precisa da idade atual, ela também pode ser calculada a partir da data de nascimento.",
      {
        materialKey: true
      }
    ),
    question("cpf", physical,
      "ASSAS.pdf · p. 2",
      `Na implementação de um modelo físico de banco de dados, umas das etapas principais é a criação das tabelas. Para que o seu funcionamento seja otimizado, é essencial que os tipos corretos de cada campo sejam utilizados.

Sobre os tipos de dados utilizados para armazenamento de números, avalie as asserções a seguir e a relação proposta entre elas.

I. Para armazenamento do CPF de uma pessoa, o melhor tipo a ser utilizado é o int.

PORQUE

II. O campo CPF sempre armazenará números`,
      [
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "As asserções I e II são proposições falsas.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa."
      ], 1,
      "O gabarito interpreta “números” como um tipo de dado numérico. CPF é um identificador e pode ser armazenado como texto, por exemplo, em CHAR(11) com validação, preservando zeros à esquerda. Além disso, INT não comporta todos os valores de onze dígitos. Os caracteres que compõem o CPF podem ser dígitos mesmo em uma coluna textual.",
      {
        materialKey: true
      }
    ),
    question("char", physical,
      "WhatsApp Image 2026-11-25 at 18.38.31 (3).jpeg · pergunta 4",
      `Na implementação de um modelo físico de banco de dados, umas das etapas principais é a criação das tabelas. Para que o seu funcionamento seja otimizado, é essencial que os tipos corretos de cada campo sejam utilizados.

Sobre os tipos de dados utilizados em textos, avalie as asserções a seguir e a relação proposta entre elas.

I. Para campos que armazenam textos que não possuem grande variação e tamanho, o melhor tipo a ser utilizado é o char(n).

PORQUE

II. O tipo char(n), apesar de ter a desvantagem de ser estático (ocupa sempre a mesma quantidade de caracteres), não possui sobrecarga de execução, otimizando o desempenho do banco de dados.

A respeito dessas asserções, assinale a opção correta:`,
      [
        "As asserções I e II são proposições falsas.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa."
      ], 3,
      "A plataforma considerou que as duas asserções são verdadeiras e que a segunda justifica a primeira. No SQL Server, CHAR(n) tem largura fixa em bytes e pode servir para valores de comprimento consistente. O desempenho depende dos dados e da carga de trabalho. A largura fixa, por si só, não garante redução de sobrecarga.",
      {
        materialKey: true
      }
    ),
    question("tipos-precisao-inteiros", physical,
      "WhatsApp Image 2026-11-25 at 22.37.25 (1).jpeg · pergunta 2\nAlternativas completas em WhatsApp Image 2026-11-29 at 23.42.46 (1).jpeg · pergunta 5",
      `O modelo físico do banco de dados define, entre outras características, o tipo de cada dado.

Sobre os tipos de dados, avalie as afirmações a seguir:

I. Um tipo de dado int deve ser utilizado quando o valor a ser armazenado seja número e seja inteiro.
II. O tipo varchar deve ser utilizado quando o dado for alfanumérico e cujo tamanho varie bastante.
III. O tipo char deve ser utilizado quando o dado for alfanumérico e cujo tamanho varie bastante.
IV. O tipo double deve ser usado para números não inteiros ou inteiros muito grandes.

É correto o que se afirma em:`,
      [
        "I, II e III",
        "I",
        "I, II e IV",
        "I, II, III e IV",
        "I e II"
      ], 2,
      "A avaliação aceitou I, II e IV. Para inteiros grandes que exigem exatidão, prefira um tipo exato como BIGINT ou DECIMAL, conforme o intervalo.",
      {
        materialKey: true
      }
    ),
    question("join-estado-pais", sql,
      "ASSAS.pdf · p. 4\nTambém em João Vítor Buarque de Foggi - Banco de Dados - Universidade São Francisco.pdf · Atividade da Quinzena 2 · pergunta 2, pp. 2–3",
      `Observe a Figura 1, que representa o relacionamento entre duas tabelas.

Figura 1 | Relacionamento entre duas tabelas`,
      [
        "mostrará todos os países e os estados desses países, se houver",
        "mostrará todos os estados e os países desses estados, se houver",
        "mostrará apenas o nome dos estados, porém ordenados por países",
        "mostrará estados que possuam países",
        "mostrará países que possuam estados"
      ], 1,
      "O LEFT JOIN preserva todas as linhas de Estado, a tabela à esquerda. Se não houver correspondência, as colunas de pais ficam com NULL. O resultado traz os dois nomes e é ordenado por p.nome.",
      {
        figures: [
          figure("estado-pais.png", 282, 270, "Estado contém ID_Estado, nome e idPais. O vínculo liga idPais à chave ID_Pais da tabela pais, que também tem o campo nome.", "Fonte: elaborada pelo autor.\n\nSuponha que, depois de um tempo em uso, seja realizado o seguinte comando:"),
          figure("join-estado-pais.png", 532, 72, "select p.nome, e.nome from estado e left join pais p on p.ID_Pais = e.idPais order by p.nome.")
        ],
        prompt: "Assinale a resposta correta sobre quais as consequências dessa ação."
      }
    ),
    question("delete-pais-todos", physical,
      "ASSAS.pdf · p. 1, segundo item",
      "Observe a Figura 1, que representa o relacionamento entre duas tabelas.",
      [
        "Será excluída a tabela país.",
        "Serão excluídos apenas alguns países definidos para serem deletados.",
        "Só serão excluídos os países que possuírem estados associados a eles.",
        "Serão excluídos todos os países que não possuírem estados.",
        "Só serão excluídos todos os países se não houver nenhum estado cadastrado."
      ], 4,
      "O comando da imagem é DELETE FROM pais. O gabarito considera a relação entre os países e os estados cadastrados.",
      {
        materialKey: true,
        figures: [
          figure("delete-todos-estado-pais.png", 412, 235, "Estado contém ID_Estado, nome e idPais. O vínculo liga idPais à chave ID_Pais da tabela pais, que também tem o campo nome.")
        ],
        codeIntro: "Suponha que, depois de um tempo em uso, seja realizado o seguinte comando:",
        code: "delete from pais",
        prompt: "Assinale a resposta correta sobre quais as consequências dessa ação."
      }
    ),
    question("delete-pais-5", physical,
      "WhatsApp Image 2026-11-23 at 20.08.27 (2).jpeg · pergunta 5",
      "Observe a Figura 1, que representa o relacionamento entre duas tabelas.",
      [
        "I e II, apenas",
        "I, apenas",
        "I e III, apenas",
        "II e III, apenas",
        "I e IV, apenas"
      ], 1,
      "A cláusula WHERE direciona o comando ao país cujo ID é 5. A condição sobre os estados vinculados está na afirmação I.",
      {
        materialKey: true,
        figures: [
          figure("delete-5-estado-pais.png", 196, 198, "Estado contém ID_Estado, nome e idPais. O vínculo liga idPais à chave ID_Pais da tabela pais, que também tem o campo nome.")
        ],
        codeIntro: "Suponha o seguinte comando realizado:",
        code: "delete from pais where ID_Pais = 5",
        prompt: `Avalie as afirmações a seguir:

I.O comando apaga o país cujo ID seja 5, desde que não haja estados cadastrados para esse país.
II. O comando apaga todos os países
III. O comando apaga o país de ID 5 e seus estados
IV. O comando efetua a atualização do país de ID igual a 5

É correto o que se afirma em:`
      }
    ),
    question("update-pais-id", physical,
      "João Vítor Buarque de Foggi - Banco de Dados - Universidade São Francisco.pdf · Atividade da Quinzena 2 · pergunta 4, pp. 5–6",
      `Observe a Figura 2, que representa o relacionamento entre duas tabelas.

Figura 2 | Relacionamento entre duas tabelas`,
      [
        "I, apenas.",
        "I, II e IV, apenas.",
        "II e V, apenas.",
        "II e III, apenas.",
        "I, II e V, apenas."
      ], 2,
      "O gabarito indica II e V. Com estados que referenciam o ID 2 e uma chave estrangeira com ON UPDATE NO ACTION, a alteração do identificador é bloqueada. Se ID_Pais for IDENTITY, o SQL Server rejeita a atribuição direta pelo UPDATE. A existência dos estados vinculados e a ação da chave estrangeira não são informadas na figura.",
      {
        materialKey: true,
        figures: [
          figure("update-estado-pais.png", 222, 209, "Estado contém ID_Estado, nome e idPais. O vínculo liga idPais à chave ID_Pais da tabela pais, que também tem o campo nome.")
        ],
        codeIntro: `Fonte: elaborada pelo autor.

Suponha a seguinte ação realizada:`,
        code: `update pais set ID_Pais = 10
where ID_Pais = 2`,
        prompt: `Sobre essa ação, analise as afirmações:

I. A ação incluirá um país cujo ID é 10.
II. A ação não atualizará o ID do país pois podem existir estados associados a ele.
III. A ação atualizará o ID do país 2 para 10.
IV. A ação atualizará o ID do país 10 para 2.
V. A atualização pode gerar erro se o ID_Pais for do tipo identity.

É correto apenas o que se afirma em:`
      }
    ),
    question("inner-left-join", sql,
      "Banco de Dados - Universidade São Francisco.pdf · Atividade da Quinzena 2 · pergunta 3, pp. 2–3",
      "Observe as consultas abaixo:",
      [
        "II, apenas.",
        "I, II e III, apenas.",
        "I, apenas.",
        "II e III, apenas.",
        "I, II e IV, apenas."
      ], 0,
      "O gabarito supõe que, se o cliente tem logradouro, todos os vínculos seguintes da cadeia até pais existem. Só ter o logradouro não garante isso. Se uma junção posterior não encontrar correspondência, INNER JOIN pode eliminar a linha que LEFT JOIN mantém. A eficiência depende dos dados e do plano de execução. A redação da afirmação I foi preservada da fonte.",
      {
        materialKey: true,
        figures: [
          figure("inner-left-join.png", 566, 251, "Ambas selecionam c.nome, l.nome e l.numero de Cliente c com c.ID_Cliente = 1. A consulta 1 usa INNER JOIN e a 2 usa LEFT JOIN em todos os vínculos: Logradouro (c.idLogradouro = l.ID_Logradouro), Cidade (l.idCidade = c1.ID_Cidade), Estado (c1.idEstado = e.ID_Estado) e pais (p.ID_Pais = e.idPais).")
        ],
        prompt: `Sobre as consultas, analise as afirmações abaixo:

I. As duas consultas existem sempre o mesmo resultado.

II. As duas consultas exibem o mesmo resultado se o cliente cujo ID é 1 possuir logradouro cadastrado.

III. A Consulta 1 é mais eficiente que a Consulta 2.

IV. A Consulta 2 é mais eficiente que a Consulta 1.

É correto apenas o que se afirma em:`
      }
    ),
    question("subconsultas", sql,
      "Banco de dados. Questionários 1 e 2.pdf · Questionário 2 · questão 1, pp. 3–4\nTambém em João Vítor Buarque de Foggi - Banco de Dados - Universidade São Francisco.pdf · Atividade da Quinzena 2 · pergunta 5, pp. 6–7",
      "Observe as consultas abaixo:",
      [
        "II, apenas.",
        "I, apenas.",
        "I, II, III e IV.",
        "II, III e IV, apenas.",
        "I, II e III, apenas."
      ], 4,
      "A Consulta 2 usa duas subconsultas escalares correlacionadas. O gabarito supõe chaves únicas, um logradouro para o cliente e correspondências na cadeia até pais. Nessas condições, as tabelas Cidade, Estado e pais não mudam os resultados. Se faltar uma correspondência, a Consulta 1 pode descartar o cliente que a Consulta 2 ainda retorna.",
      {
        materialKey: true,
        figures: [
          figure("subconsultas.png", 1031, 428, "Consulta 1 seleciona c.nome, l.nome e l.numero de Cliente c com INNER JOIN em Logradouro, Cidade, Estado e pais. Consulta 2 seleciona c.nome e usa duas subconsultas escalares em Logradouro, uma para nome e outra para numero, ambas correlacionadas por c.idLogradouro = l.ID_Logradouro. As duas filtram c.ID_Cliente = 1.")
        ],
        prompt: `Sobre as consultas, analise as afirmações abaixo:

I. As duas consultas exibem os mesmos resultados.

II. A Consulta 2 utiliza subconsultas.

III. A Consulta 1 associa mais tabelas do que seria necessário.

IV. As duas consultas exibem resultados diferentes.

É correto apenas o que se afirma em:`
      }
    ),
    question("soma-por-cliente", sql,
      "Banco de Dados - Universidade São Francisco.pdf · Atividade da Quinzena 2 · pergunta 4, pp. 3–4",
      "Analise a consulta abaixo:",
      [
        "V, F, V, F e V.",
        "V, V, F, F e F.",
        "V, V, V, F e V.",
        "V, V, F, F e V.",
        "V, V, V, F e F."
      ], 4,
      "SUM soma o produto de preço e quantidade por ID e nome do cliente. No SQL Server, retirar o nome do GROUP BY exige retirá-lo do SELECT como coluna não agregada, ou substituí-lo por uma expressão agregada. O ORDER BY também precisa ser ajustado nesse caso. A consulta original ordena por nome. Retirar todo o GROUP BY preservando as colunas diretas do SELECT gera erro.",
      {
        figures: [
          figure("soma-por-cliente.png", 566, 112, "SELECT CLI.ID_Cliente, CLI.nome, SUM(P.valor * C.quantidade) AS total FROM Venda V INNER JOIN Contem C ON C.idVenda = V.ID_Venda INNER JOIN Produto P ON P.ID_Produto = C.idProduto INNER JOIN Cliente CLI ON CLI.ID_Cliente = V.idCliente GROUP BY CLI.ID_Cliente, CLI.nome ORDER BY CLI.nome.")
        ],
        prompt: `Indique se as afirmações abaixo são verdadeiras (V) ou falsas (F):

( ) A consulta usa a função de agregação SUM() para somar todos os valores gastos por cliente.

( ) Como o ID do cliente e o nome fazem parte do group by, os valores são agrupados por cliente.

( ) Removendo o nome do cliente do group by, precisa removê-lo também do select.

( ) Os dados são ordenados pelo ID do cliente.

( ) Se remover a cláusula group by, o valor apresentado para cada cliente será a soma dos valores de todos os clientes.

A sequência correta, de cima para baixo, é:`
      }
    ),
    question("soma-sem-nome", sql,
      "WhatsApp Image 2026-11-25 at 18.38.31 (4).jpeg · pergunta 5",
      "Observe a consulta abaixo:",
      [
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "As asserções I e II são proposições falsas.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I."
      ], 4,
      "A consulta falha porque CLI.nome aparece no SELECT sem agregação e está fora do GROUP BY. Incluir o nome no GROUP BY resolve o problema. Se for agregado em vez disso, a ordenação também precisa usar uma expressão válida, como o alias do valor agregado.",
      {
        materialKey: true,
        figures: [
          figure("soma-sem-nome.png", 612, 103, "SELECT CLI.ID_Cliente, CLI.nome, SUM(P.valor * C.quantidade) AS total FROM Venda V INNER JOIN Contem C ON C.idVenda = V.ID_Venda INNER JOIN Produto P ON P.ID_Produto = C.idProduto INNER JOIN Cliente CLI ON CLI.ID_Cliente = V.idCliente GROUP BY CLI.ID_Cliente ORDER BY CLI.nome.")
        ],
        prompt: `Sobre a consulta, avalie as asserções a seguir e a relação proposta entre elas.

I. A consulta não realiza a soma dos valores gastos por cada cliente

PORQUE

II. O nome do cliente deveria fazer parte do group by ou da função de agregação para que a consulta funcionasse.

A respeito dessas asserções, assinale a opção correta:`
      }
    ),
    question("agregacao-conceito", sql,
      "WhatsApp Image 2026-11-25 at 22.37.26.jpeg · pergunta 4\nTambém em João Vítor Buarque de Foggi - Banco de Dados - Universidade São Francisco.pdf · Atividade da Quinzena 2 · pergunta 1, pp. 1–2",
      `As funções de agregação são frequentemente utilizadas em consultas SQL para resumir informações e extrair insights significativos a partir de grandes volumes de dados. As funções de agregação mais comuns incluem:

SUM(campo): soma todos os valores de um campo específico.
COUNT(campo): conta o número de valores em um campo.
MIN(campo): encontra o menor valor em um campo.
MAX(campo): encontra o maior valor em um campo.
AVG(campo): calcula a média dos valores em um campo.

As funções de agregação são utilizadas para realizar operações em um conjunto de dados, retornando um único valor que representa`,
      [
        "o valor máximo de todos os registros, sem considerar a média.",
        "apenas os dados que atendem a um critério específico, sem realizar cálculos.",
        "uma característica desse conjunto, como a soma total, a contagem de registros ou a média dos valores.",
        "um conjunto de valores distintos que representam cada registro individualmente.",
        "uma lista completa de todos os registros presentes na tabela."
      ], 2,
      "Uma agregação retorna um resumo por grupo. SUM calcula a soma, AVG calcula a média e COUNT faz a contagem. Com COUNT(coluna), valores nulos são ignorados."
    ),
    question("agregacao-pedidos", sql,
      "WhatsApp Image 2026-11-27 at 17.29.45.jpeg · U022025.2GS-01F",
      `Um analista precisa criar consultas no SQL Server para apoiar a equipe de vendas. No banco de dados, existe a tabela Pedidos com os atributos (ID_Pedido, Data, ValorTotal, ID_Cliente). A gerência solicita duas informações:

1 - O valor total de todos os pedidos cadastrados.
2- Os pedidos que possuem valor acima da média de vendas registrada.

Considerando o uso da linguagem SQL na implementação do modelo físico, qual seria o recurso mais adequado para atender a essas duas necessidades?`,
      [
        "Chaves estrangeiras, que garantem integridade referencial e permitem cálculos agregados.",
        "Cláusula WHERE exclusiva, que sozinha consegue calcular totais e médias em consultas.",
        "Funções de agregação, como SUM() e AVG(), para cálculos globais e comparações.",
        "Comandos DDL, como CREATE e ALTER, que permitem estruturar o banco de dados.",
        "Procedimentos armazenados, que são obrigatórios para qualquer tipo de consulta no SQL Server."
      ], 2,
      "SUM(ValorTotal) calcula o total. Uma subconsulta com AVG(ValorTotal) pode fornecer o valor de comparação no filtro WHERE da consulta dos pedidos."
    ),
    question("or-in", sql,
      "WhatsApp Image 2026-11-27 at 17.29.15.jpeg\nTambém em João Vítor Buarque de Foggi - Banco de Dados - Universidade São Francisco.pdf · Atividade da Quinzena 2 · pergunta 3, pp. 3–4",
      "Observe as consultas abaixo:",
      [
        "V, F, F, F e F.",
        "F, V, V, F e V.",
        "V, F, F, F e V.",
        "F, V, V, V e V.",
        "F, V, V, V e F."
      ], 0,
      "OR entre duas comparações de igualdade sobre a mesma coluna equivale a IN com esses mesmos valores. Nenhuma das consultas precisa usar JOIN para filtrar a tabela Estado.",
      {
        figures: [
          figure("or-in.png", 424, 78, "Consulta 1: SELECT * FROM Estado WHERE nome = 'São Paulo' OR nome = 'Rio de Janeiro'. Consulta 2: SELECT * FROM Estado WHERE nome IN ('São Paulo', 'Rio de Janeiro').")
        ],
        prompt: `Indique se as afirmações abaixo são verdadeiras (V) ou falsas (F):

( ) As duas consultas realizam a mesma operação.

( ) As duas consultas realizam operações diferentes.

( ) Para terem o mesmo resultado o OR da Consulta 1 deveria ser trocado por AND.

( ) Para terem o mesmo resultado, o IN da Consulta 2 deveria ser trocado por NOT IN.

( ) Ambas as consultas apresentam erro porque falta a junção com demais tabelas.

A sequência correta, de cima para baixo, é:`
      }
    ),
    question("between", sql,
      "Banco de Dados.pdf · p. 6, pergunta 5",
      "Observe as consultas abaixo:",
      [
        "V, F, F, F e F.",
        "F, V, V, F e F.",
        "V, F, F, V e V.",
        "F, V, V, V e V.",
        "F, V, V, F e V."
      ], 0,
      "BETWEEN inclui os dois limites. Usar ID_Cliente BETWEEN 5 AND 10 equivale a verificar ID_Cliente >= 5 e ID_Cliente <= 10 simultaneamente. As duas consultas podem usar só a tabela Cliente.",
      {
        figures: [
          figure("between.png", 727, 107, "Consulta 1: SELECT * FROM Cliente WHERE ID_Cliente >= 5 AND ID_Cliente <= 10. Consulta 2: SELECT * FROM Cliente WHERE ID_Cliente BETWEEN 5 AND 10.")
        ],
        prompt: `Indique se as afirmações abaixo são verdadeiras (V) ou falsas (F):

( ) As duas consultas realizam a mesma operação.

( ) As duas consultas realizam operações diferentes.

( ) Para terem o mesmo resultado o AND da Consulta 1 deveria ser trocado por OR.

( ) Para terem o mesmo resultado, o BETWEEN da Consulta 2 deveria ser trocado por IN.

( ) Ambas as consultas apresentam erro porque falta a junção com demais tabelas.

A sequência correta, de cima para baixo, é:`
      }
    ),
    question("null", sql,
      "ASSAS.pdf · p. 3",
      "Observe as consultas abaixo:",
      [
        "V, V, V, V e F.",
        "F, F, V, F e V.",
        "V, V, F, V e F.",
        "F, V, F, V e F.",
        "F, F, F, V e V."
      ], 1,
      "No comportamento atual do SQL Server, numero <> NULL é sintaticamente válido, mas seu resultado é UNKNOWN e WHERE descarta a linha. O erro apontado na afirmação III é conceitual: essa comparação não serve para encontrar valores informados. O teste correto é numero IS NOT NULL.",
      {
        figures: [
          figure("null.png", 544, 109, "Consulta 1: SELECT * FROM Logradouro WHERE numero <> NULL. Consulta 2: SELECT * FROM Logradouro WHERE numero IS NOT NULL.")
        ],
        prompt: `Indique se as afirmações abaixo são verdadeiras (V) ou falsas (F):

( ) As duas consultas realizam a mesma operação.

( ) A consulta 2 possui um erro conceitual, já que is not null não pode ser utilizado dessa forma

( ) A consulta 1 possui um erro conceitual já que o operador <> não pode ser utilizado com dados do tipo null.

( ) Ambas as consultas possuem erros conceituais.

( ) As duas consultas realizam operações diferentes.

A sequência correta, de cima para baixo, é:`
      }
    ),
    question("indices-uso", advanced,
      "New Documento de Texto.txt · Unidade 4 · pergunta 2",
      `Os índices são estruturas que permitem que os dados sejam acessados de tal maneira que, utilizando algoritmos específicos, otimizam o acesso aos dados, acelerando as consultas feitas nos bancos de dados, especificamente em tabelas cujo volume de informação armazenada seja muito grande.

Sobre o uso de índices, assinale a resposta correta.`,
      [
        "Quanto mais índices forem criados, mais rápida será a inserção de dados no banco.",
        "Os índices, apesar de ajudar na organização dos dados, não otimizam a busca por informação.",
        "Só será permitida a criação de um índice por tabela, sendo que um número excessivo de índices iria atrapalhar a busca.",
        "Os índices otimizam busca por conta da ordenação dos dados feitos em tempo de execução.",
        "Os índices otimizam busca por conta da estrutura com que armazenam os dados no disco."
      ], 4,
      "Uma estrutura de índice pode localizar linhas sem ler toda a tabela. Manter índices tem custo nas escritas, e o benefício nas leituras depende da consulta e do plano escolhido."
    ),
    question("table-scan-heaps", advanced,
      "WhatsApp Image 2026-11-28 at 09.41.56 (4).jpeg · pergunta 1",
      `Segundo Machado (2020, p. 222):

“Um índice é uma estrutura associada a uma tabela, que torna a pesquisa mais rápida. Deve-se levar em conta o emprego de índices em qualquer coluna frequentemente utilizada na pesquisa de uma tabela, pois, com essa opção, a duração das pesquisas será consideravelmente diminuída.”

Marque verdadeiro (V) ou falso (F) para cada uma das afirmações:

(  ) Table Scan é uma busca sequencial de todos os registros da tabela.
(  ) Tabelas que não possuem índice do tipo cluster são chamadas de Heap.
(  ) Tabelas Heap devem ser evitadas no banco por questão de desempenho.
(  ) Table Scan é uma busca eficiente, que aumenta o desempenho do banco.
(  ) Tabelas devem possuir, ao menos, um campo índice.

A sequência correta, de cima para baixo, é:`,
      [
        "F, V, F, V, F",
        "F, V, F, F, V",
        "V, V, F, F, V",
        "V, F, V, F, V",
        "V, V, V, F, V"
      ], 4,
      "A sequência V, V, V, F, V é a informada para o treino. A captura mostra essa resposta salva. No SQL Server, o desempenho depende da carga, e há casos em que um heap ou uma varredura é a escolha apropriada. O SQL Server permite tabelas sem índices.",
      {
        materialKey: "provided"
      }
    ),
    question("indices-cobertura", advanced,
      "WhatsApp Image 2026-11-28 at 09.41.57.jpeg · pergunta 2",
      `Uma empresa de comércio eletrônico está enfrentando lentidão em suas consultas SQL, especialmente em buscas por produtos e filtragem por categorias. O analista de banco de dados habilita o plano de execução no SQL Server e percebe que a maior parte do tempo de processamento está sendo consumida por table scans, ou seja, leituras sequenciais de grandes volumes de registros.

Após a análise, ele decide criar dois índices: um índice clusterizado sobre a chave primária da tabela e outro índice não clusterizado com cobertura (cover index) sobre as colunas mais usadas nas pesquisas.

Considerando o impacto dessa ação sobre o desempenho do banco de dados, é correto afirmar que:`,
      [
        "O uso de índices melhora apenas as operações de escrita, sem alterar o desempenho de leitura.",
        "A criação de múltiplos índices clusterizados acelera todas as operações de busca e atualização.",
        "O índice clusterizado organiza fisicamente os registros, enquanto o não clusterizado cria uma estrutura auxiliar para acesso rápido.",
        "Índices cobertos são utilizados apenas para consultas que envolvem junções entre múltiplas tabelas.",
        "O uso de índices reduz o tempo de busca, mas também elimina a necessidade de organizar fisicamente os dados."
      ], 2,
      "As folhas de um índice clusterizado rowstore armazenam os registros da tabela e permitem percorrê-los pela ordem lógica da chave. A expressão “organiza fisicamente” descreve a estrutura de armazenamento e não garante posições físicas consecutivas em disco. Um índice não clusterizado é uma estrutura auxiliar e pode cobrir uma consulta quando já contém as colunas que ela exige."
    ),
    question("indices-cluster", advanced,
      "New Documento de Texto.txt · Unidade 4 · pergunta 4",
      "Analise a sintaxe abaixo:",
      [
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições falsas.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I."
      ], 4,
      "A resposta do treino segue a descrição da apostila nas páginas 78 e 79. O arquivo de questões apresenta alternativas sem marcar uma resposta. No SQL Server, a chave do índice estabelece uma ordem lógica. O ganho depende da consulta e da carga de trabalho.",
      {
        materialKey: "inferred",
        code: `CREATE [UNIQUE] CLUSTERED INDEX nome_indice
ON nome_tabela(nome_campo)`,
        prompt: `Sobre a sintaxe apresentada, avalie as asserções a seguir e a relação proposta entre elas.

I.	A sintaxe cria um índice do tipo cluster, que implementa fisicamente uma estrutura de árvore B no disco em que os dados estão organizados de acordo com os valores contidos em nome_campo. Essa estrutura representa o índice mais eficiente que existe.

PORQUE

II.	Como os dados encontram-se fisicamente alocados de acordo com os dados contidos em nome_campo, eles encontram-se fisicamente ordenados por esses valores, o que facilita e otimiza a busca.

A respeito dessas asserções, assinale a opção correta:`
      }
    ),
    question("gatilhos-tipos", advanced,
      "New Documento de Texto.txt · Unidade 4 · pergunta 1",
      `Gatilho (Trigger) é um tipo especial de procedimento armazenado que é executado automaticamente a partir de um evento gerado pelo Sistema de Gerenciamento de Banco de Dados. Esse evento pode ser gerado por algum comando DDL (INSERT, UPDATE ou DELETE) ou por algum comando DDL (CREATE, ALTER, DROP).

Portanto, sempre que exista alguma operação (conjunto de instruções) que deve ser realizada sempre que um determinado evento ocorra, isso deve ser feito usando um gatilho.

Analise as afirmações abaixo sobre gatilhos:

I. DISABLE: a trigger desabilitará todas os comandos e todas as triggers existentes.

II. AFTER: a trigger é disparada depois que o SGBD executou o comando DML (insert, update, delete) ou DDL (create, alter, drop etc).

III. INSTEAD OF: a trigger substitui a ação que a disparou por aquela definida na própria trigger.

IV. ALL PERFORMANCE: a trigger executa a melhoria de desempenho através da criação de índices clusterizados.

É correto apenas o que se afirma em:`,
      [
        "II, III e IV, apenas.",
        "II e III, apenas.",
        "I, apenas.",
        "I e II, apenas.",
        "I, II e III, apenas."
      ], 1,
      "A alternativa é II e III, apenas. AFTER atua após o evento e INSTEAD OF executa no lugar da ação original. No primeiro parágrafo do enunciado, INSERT, UPDATE e DELETE aparecem como DDL no arquivo. Esses três comandos são DML."
    ),
    question("gatilhos-sintaxe", advanced,
      "WhatsApp Unknown 2026-12-03 at 20.14.11.zip · captura 20.13.28 · pergunta 3",
      "Analise a sintaxe abaixo:",
      [
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições falsas.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira."
      ], 3,
      "FOR e AFTER indicam o mesmo momento de disparo no SQL Server. A asserção II descreve o comportamento de AFTER.",
      {
        materialKey: true,
        code: `CREATE TRIGGER nome_gatilho
ON nome_tabela ou nome_banco
FOR [insert, update, delete ...] ou [CREATE_TABLE, DELETE_VIEW ...]
AS
BEGIN
    Comandos SQL
END`,
        prompt: `Sobre a sintaxe apresentada, avalie as asserções a seguir e a relação proposta entre elas.

I.	Trata-se da sintaxe de uma trigger do tipo after.

PORQUE

II.	As triggers do tipo after executam as operações definidas entre os comandos begin e end logo após executarem a ação que gerou o evento que disparou a trigger.

A respeito dessas asserções, assinale a opção correta:`
      }
    ),
    question("gatilhos-automacao", advanced,
      "WhatsApp Image 2026-11-28 at 09.41.57 (3).jpeg · pergunta 5",
      `Alguns elementos básicos garantem o desempenho e segurança em bancos de dados, como índices, que aumentam a eficiência das consultas, gatilhos (triggers), que automatizam ações no banco a partir de eventos, e o controle de acesso, que define privilégios e restrições para diferentes usuários. A correta configuração desses recursos é essencial para manter a integridade, performance e confidencialidade dos dados, especialmente em ambientes colaborativos e com grande volume de transações.

Avalie as asserções a seguir e a relação proposta entre elas.

I. O uso de gatilhos (triggers) em bancos de dados pode contribuir para a automação de processos e controle de integridade dos dados.

PORQUE

II. Gatilhos são executados automaticamente em resposta a eventos como INSERT, UPDATE ou DELETE, podendo incluir regras ou ações programadas.

A respeito dessas asserções, assinale a opção correta:`,
      [
        "As asserções I e II são proposições falsas.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira."
      ], 3,
      "Ao reagir automaticamente a alterações, um gatilho pode validar uma regra do domínio ou registrar a operação. Isso permite automatizar tarefas e aplicar regras de integridade."
    ),
    question("gatilhos-uso-desempenho", advanced,
      "Captura de tela 2026-11-29 171050.png · pergunta 5",
      `Os gatilhos são estruturas importantes para o gerenciamento de um banco de dados, porém, devem ser utilizadas somente quando necessário.

Para Silberschatz (2020, p. 117):

“As triggers podem servir a uma finalidade muito útil, mas elas devem ser evitadas quando existem alternativas. Muitas aplicações da trigger podem ser substituídas pelo uso apropriado de procedimentos armazenados [...]”

Marque verdadeiro (V) ou falso (F) para cada uma das afirmações:

(  ) Muitos gatilhos podem derrubar o desempenho do banco de dados.

(  ) Operações de Rollback devem ser evitada porque diminuem o desempenho do banco de dados.

(  ) Os gatilhos podem executar em segundo plano, gerando resultados difíceis de serem compreendidos para quem não sabe deles.

(  ) As operações realizadas por gatilhos podem ser realizadas, muitas vezes, por outras estruturas do banco.

(  ) Gatilho deve ser utilizado com cautela, já que deu uso excessivo diminui o desempenho do banco.

A sequência correta, de cima para baixo, é:`,
      [
        "V, V, V, V, V",
        "V, V, V, V, F",
        "V, F, V, V, V",
        "V, V, V, F, V",
        "V, V, F, V, V"
      ], 0,
      "A sequência indicada para o treino é V, V, V, V, V. No SQL Server, gatilhos DML disparam automaticamente e executam dentro da transação do comando que os disparou. Aqui, “em segundo plano” descreve um efeito automático que pode passar despercebido. Um rollback pode consumir recursos e é necessário quando a transação precisa ser desfeita.",
      { materialKey: "provided" }
    ),
    question("aninhamento", advanced,
      "WhatsApp Image 2026-11-28 at 09.41.57 (2).jpeg · pergunta 4",
      `Dentro das estruturas mais complexas utilizadas para otimizar o armazenamento e busca de informações em um banco de dados destacam-se as funções, os procedimentos armazenados, os gatilhos e os índices.

Sobre essas estruturas, analise as afirmações:

I. Uma Função pode chamar outra Função.

II. Uma Visualização pode chamar outra Visualização.

III. Um Procedimento Armazenado pode executar outro Procedimento Armazenado.

IV. Um Gatilho pode disparar outro Gatilho.

É correto apenas o que se afirma em:`,
      [
        "I, apenas.",
        "I, II, III e IV.",
        "I e IV, apenas.",
        "I, II e III, apenas.",
        "I e II, apenas."
      ], 1,
      "No SQL Server, uma função pode chamar outra função, uma view pode referenciar outra view e um procedimento pode executar outro procedimento. Quando o aninhamento é permitido pela configuração, uma ação executada por um gatilho pode disparar outro. A questão usa “chamar” no sentido de referenciar, no caso das visualizações."
    ),
    question("nosql", advanced,
      "New Documento de Texto.txt · Unidade 4 · pergunta 5",
      `Os bancos de dados não relacionais, também chamados de bancos de dados NO-SQL surgem para atender a demandas específicas, aquelas cujos bancos de dados relacionais não atendem com eficiência.\\

A eficiência desse tipo de banco de dados...\\`,
      [
        "dependem da diferença entre o que é armazenado no banco de dados relacional e não relacional.",
        "são mais modernos e eficientes que os bancos de dados relacionais.",
        "vem do tipo de tecnologia que utilizam e são genéricas, ou seja, eles são sempre mais eficientes que os bancos relacionais.",
        "é indiferente à tecnologia utilizada, embora sejam sempre mais modernos, nem sempre são mais eficientes.",
        "vem do tipo de tecnologia que utilizam e estão relacionadas a características específicas."
      ], 4,
      "O desempenho depende do modelo de dados, dos padrões de acesso, da distribuição e dos requisitos de consistência. A escolha depende da carga de trabalho."
    ),
    question("nosql-mongodb-documentos", advanced,
      "Captura de tela 2026-11-29 170808.png · pergunta 4",
      `Os bancos de dados não relacionais, também chamados de bancos de dados NO-SQL surgem para atender a demandas específicas, aquelas cujos bancos de dados relacionais não atendem com eficiência.

Os bancos de dados não relacionais são definidos pela sua tecnologia, existindo alguns tipos de bancos de dados que utilizam essa estrutura:`,
      [
        "Amazon Dynamo, que é um banco de dados orientado a grafos.",
        "Neo4J, que é um banco de dados de chave/valor.",
        "Neo4J, que é um banco de dados orientado a documentos.",
        "Mongo DB, que é um banco de dados orientado a documentos.",
        "Mongo DB, que é um banco de dados orientado a grafos."
      ], 3,
      "MongoDB organiza dados em documentos, reunidos em coleções. Isso caracteriza um banco de dados orientado a documentos."
    ),
    question("modelo-fisico-a-partir-do-logico", modeling,
      "WhatsApp Image 2026-11-29 at 23.42.41.jpeg · pergunta 1",
      `A modelagem de um banco de dados é um processo de abstração que define, em um modelo relacional de banco de dados, quais são as entidades, quais atributos representarão essas entidades e, também, quais serão os relacionamentos que existirão entre essas entidades e quais modelos de relacionamentos serão empregados. Quanto melhor for o modelo, mais eficiente será o banco de dados em representar os dados reais de uma empresa/associação

Sobre modelagem de Banco de Dados, avalie as asserções a seguir e a relação proposta entre elas.

I. Um modelo físico deve ser gerado a partir do momento em que se tenha o modelo lógico definido.

PORQUE

II. O modelo lógico é o único que descreve o funcionamento do Banco de Dados.

A respeito dessas asserções, assinale a opção correta:`,
      [
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições falsas.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I."
      ], 1,
      "A criação do modelo físico parte do modelo lógico. As outras etapas também descrevem o banco, cada uma com um nível de detalhe diferente.",
      { materialKey: true }
    ),
    question("sgbd-acesso-concorrente", foundations,
      "WhatsApp Image 2026-11-29 at 23.42.42.jpeg · pergunta 4",
      `“Existe, portanto, uma grande quantidade de softwares e controles que fazem dos SQBDs sistemas complexos de armazenagem e recuperação de dados. Mas todo esse aparato se faz necessário, uma vez que, manter informações organizadas em sistemas de arquivos tem uma série de inconvenientes.”

Fonte: Silberschatz (2020, p. 3).

Uma dessas dificuldades é o problema de acesso concorrentes, uma vez que...`,
      [
        "em sistemas de Gerenciamento de Banco de Dados, nem todos os usuários do sistema são capazes de acessar todos os dados.",
        "para favorecer o desempenho, muitos sistemas permitem que os dados sejam acessados por múltiplos usuários de forma simultânea.",
        "os arquivos podem possuir diferentes estruturas, além dos programas poderem ser escritos em diversas linguagens diferentes.",
        "é difícil garantir que duas operações que devam acontecer de forma única, sejam realizadas separadamente.",
        "se os dados estão armazenados em arquivos, não é possível acessá-los de forma conveniente e eficiente."
      ], 1,
      "A concorrência surge quando operações de usuários diferentes podem ocorrer ao mesmo tempo. O SGBD coordena esse acesso.",
      { materialKey: true }
    ),
    question("agregacao-media-produtos", sql,
      "WhatsApp Image 2026-11-29 at 23.42.45.jpeg · pergunta 2",
      "Observe a consulta:",
      [
        "II e IV, apenas.",
        "I, II e III, apenas.",
        "I e III, apenas.",
        "I, II, III e IV.",
        "II e III, apenas."
      ], 4,
      "AVG calcula uma média. O alias AS valor dá nome ao resultado, e a média global pode ser calculada sem GROUP BY.",
      {
        materialKey: true,
        code: `select avg(valor) as valor
from produto`,
        prompt: `Sobre a consulta, analise as afirmações:

I. A consulta somará todos os valores dos produtos.

II. A consulta calculará a média de todos os produtos.

III. A consulta chamará o resultado da função de agregação de valor.

IV. Está faltando a cláusula GROUP BY para que a consulta funcione.

É correto apenas o que se afirma em:`
      }
    ),
    question("nosql-substituicao-relacional", advanced,
      "WhatsApp Image 2026-11-30 at 13.19.05.jpeg e 13.19.06.jpeg · Atividade Quinzena 4 · pergunta 1",
      `Existem diversas arquiteturas de banco de dados atualmente, dentre as principais destacam-se os relacionais, noSQL orientado a documentos, grafos, chave valor, entre outros.

Sobre as arquiteturas, avalie as asserções a seguir.

I. Bancos de Dados noSQL irão substituir os bancos de dados relacionais.

PORQUE

II. Com o advento da internet os bancos relacionais não atendem mais às necessidades atuais.

A respeito dessas asserções, assinale a opção correta:`,
      [
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições falsas.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I."
      ], 2,
      "Bancos relacionais e NoSQL atendem a necessidades diferentes. A escolha depende de como a aplicação precisa armazenar, consultar e relacionar seus dados.",
      { materialKey: "provided" }
    ),
    question("gatilhos-eventos-especificos", advanced,
      "WhatsApp Image 2026-11-30 at 13.19.06 (3).jpeg · Atividade Quinzena 4 · pergunta 3",
      `Gatilho (Trigger) é um tipo especial de procedimento armazenado que é executado automaticamente a partir de um evento gerado pelo Sistema de Gerenciamento de Banco de Dados.

Gatilhos em bancos de dados são utilizados para`,
      [
        "automatizar ações em resposta a eventos específicos.",
        "excluir dados de tabelas permanentemente.",
        "armazenar dados em tabelas separadas.",
        "criar índices para acelerar consultas.",
        "permitir o acesso a dados restritos."
      ], 0,
      "Um gatilho vincula uma ação automática a um evento específico do banco de dados.",
      { materialKey: "provided" }
    ),
    question("gatilhos-funcao", advanced,
      "WhatsApp Image 2026-11-30 at 13.19.06 (4).jpeg e 13.19.06 (5).jpeg · Atividade Quinzena 4 · pergunta 4",
      `Gatilho (Trigger) é um tipo especial de procedimento armazenado que é executado automaticamente a partir de um evento gerado pelo Sistema de Gerenciamento de Banco de Dados. Esse evento pode ser gerado por algum comando DDL (INSERT, UPDATE ou DELETE) ou por algum comando DDL (CREATE, ALTER, DROP).

Assinale a alternativa que melhor representa a função de um gatilho.`,
      [
        "Realizar a compilação de todos os comandos SQL presentes no banco de dados e armazenar os comandos compilados.",
        "Verificar o grau de normalização de todas as tabelas de um banco de dados, assegurando-se do respeito às formas normais desejadas.",
        "Verificar a correção das definições presentes no dicionário de dados, apontando eventuais erros de semântica.",
        "Verificar a eficácia da política de atribuição de senhas implementada no banco de dados, determinando seu grau de eficácia.",
        "Executar comandos previamente declarados quando da ocorrência de um evento no banco de dados também especificado em sua definição."
      ], 4,
      "A definição do gatilho especifica o evento que o dispara e os comandos que o SGBD executará quando o evento ocorrer.",
      { materialKey: "provided" }
    ),
    question("arvore-de-indices", advanced,
      "WhatsApp Image 2026-11-30 at 23.13.03 (1).jpeg · pergunta 4",
      "Analise a figura:",
      [
        "V, F, F, F, F",
        "F, V, V, F, F",
        "V, F, F, V, V",
        "F, V, V, V, V",
        "F, V, V, F, V"
      ], 2,
      "A figura mostra o caminho percorrido na árvore de índices. Para identificar o tipo do índice, é preciso examinar o que as folhas armazenam.",
      {
        materialKey: "provided",
        figures: [
          figure("arvore-de-indices.png", 451, 195, "Árvore de índices com três níveis. O caminho em destaque parte da raiz 1-30-60, passa pelo nó 60-75 e chega à folha 60-74.")
        ],
        prompt: `Marque verdadeiro (V) ou falso (F) para cada uma das afirmações:

(  ) A busca por qualquer informação, na árvore da Figura 2 está no máximo a 3 (três) testes.

(  ) A busca por qualquer informação, na árvore da Figura 2 está no máximo a 2 (dois) testes.

(  ) A árvore representa, necessariamente, um índice do tipo cluster.

(  ) A árvore representa um índice que pode ser do tipo cluster ou non-cluster.

(  ) Para saber se a árvore representa índices do tipo cluster ou non-cluster era preciso conhecer como os demais dados estão armazenados no disco.

Selecione a sequência correta, de cima para baixo.`
      }
    ),
    question("gatilhos-inserted-deleted", advanced,
      "Questões por Matéria - Banco de Dados, Lógica de Programação e Física Aplicada.pdf · Banco de Dados · questão 3, pp. 6–7",
      `No Microsoft SQL Server é possível, apenas no momento de execução de uma trigger, utilizar alguns tipos de tabelas temporárias que armazenam os dados relacionados ao tipo de ação que desencadeou o evento que disparou a trigger.

Sobre essas tabelas temporárias, analise as afirmações:

I. Tabela INSERTED: Quando um comando de INSERT é executado os registros incluídos são copiados para esta tabela.
II. Tabela DELETED: Quando um comando de DELETE é executado os registros deletados são copiados para esta tabela.
III. Tabela UPDATED: Quando um comando de UPDATE é executado os registros alterados são copiados para esta tabela.

É correto apenas o que se afirma em:`,
      ["II e III, apenas.", "I e II, apenas.", "I, II e III, apenas.", "I, apenas.", "I e III, apenas."], 1,
      "As tabelas lógicas INSERTED e DELETED permitem consultar os valores novos e antigos durante a execução do gatilho.",
      { materialKey: true }
    ),
    question("gatilhos-integridade-e-tipos", advanced,
      "Questões por Matéria - Banco de Dados, Lógica de Programação e Física Aplicada.pdf · Banco de Dados · questão 4, pp. 8–9",
      `Os gatilhos, também conhecidos como triggers, são procedimentos especiais em bancos de dados que são automaticamente acionados em resposta a eventos específicos.

Sobre gatilhos, analise as afirmações abaixo:

I - Os gatilhos podem ser acionados por operações de INSERT, UPDATE e DELETE em tabelas do banco de dados.
II - Um gatilho AFTER é executado antes da operação que o acionou.
III - Os gatilhos podem ser utilizados para garantir a integridade referencial dos dados.
IV - Os gatilhos são exclusivos de bancos de dados relacionais.
V - Um gatilho INSTEAD OF substitui a operação original que o acionou.

É correto apenas o que se afirma em:`,
      ["I e III", "I e V", "I, II, III e V", "I, III e V", "I"], 3,
      "O evento indica quando o gatilho é acionado. O tipo determina se o bloco roda depois da operação ou em seu lugar.",
      { materialKey: true }
    ),
    question("indices-e-integridade", advanced,
      "WhatsApp Unknown 2026-12-03 at 20.19.58.zip · capturas 20.19.01 (1) e 20.19.01 (2) · pergunta 2",
      `Os índices são estruturas utilizadas nos bancos de dados, especificamente em tabelas cujo volume de informação armazenada seja muito grande.

Sobre índices, avalie as asserções a seguir e a relação proposta entre elas.

I. Os índices em bancos de dados podem ser utilizados para garantir a integridade dos dados.

PORQUE

II. Os índices são estruturas que permitem que os dados sejam acessados de tal maneira que, utilizando algoritmos específicos, otimizam o acesso aos dados, acelerando as consultas feitas nos bancos de dados.

A respeito dessas asserções, assinale a opção correta:`,
      [
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições falsas.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I."
      ], 2,
      "O gabarito do professor considera as duas asserções verdadeiras e aceita II como justificativa de I.",
      { materialKey: true }
    ),
    question("recurso-trigger-sql-server", advanced,
      "Banco De Dados-.pdf · p. 1 · pergunta 1",
      `No SQL Server pode-se utilizar um recurso que representa um bloco de comandos que é executado de forma automática toda vez que um comando INSERT, DELETE ou UPDATE for executado em uma entidade ou no próprio banco de dados. Ele é, normalmente, utilizado para executar tarefas de validações, restrições de acesso, rotinas de segurança e para manter consistência de dados.

Assinale a alternativa que representa o recurso do qual o texto trata.`,
      ["function", "join", "trigger", "grant", "index"], 2,
      "Um gatilho DML executa automaticamente em resposta a eventos definidos em uma tabela ou visão."
    ),
    question("indices-escolha-e-chave-primaria", advanced,
      "Banco De Dados-.pdf · p. 1 · pergunta 2",
      `A utilização dos índices é de fundamental importância para agilizar o retorno das consultas dos dados nas tabelas.

Diante disso, avalie as afirmações a seguir

I. Por essa razão devemos criar diversos índices na tabela elegendo aleatoriamente qualquer campo para receber o índice.
II. Devemos colocar índices non-clustered nas tabelas quando as tabelas apresentarem sinais de falta de performance.
III. Quando se cria uma tabela com chave primária, automaticamente um índice clustered é criado.
IV. Quando se cria uma tabela com chave primária, automaticamente um cover index é criado.

É correto o que se afirma APENAS em`,
      ["I e IV.", "I e III.", "II e III.", "II e IV.", "III e IV"], 2,
      "O gabarito combina a avaliação de índices não clusterizados com o comportamento padrão da chave primária no SQL Server.",
      { materialKey: true }
    ),
    question("tipos-trigger-sql-server", advanced,
      "Banco De Dados-.pdf · p. 1 · pergunta 3 e WhatsApp Image 2026-12-03 at 09.52.41 (1).jpeg · pergunta 2",
      "Quais são os tipos de triggers existentes no Microsoft SQL Server?",
      ["After / For.", "For / Instead of.", "After / Instead of.", "For / Replace.", "After / Replace."], 2,
      "O exercício distingue os gatilhos DML que executam depois da ação dos que executam em seu lugar."
    ),
    question("funcoes-escalares-e-procedimentos", advanced,
      "Banco De Dados-.pdf · p. 2 · pergunta 4",
      `Dentro das estruturas mais complexas utilizadas para otimizar o armazenamento e busca de informações em um banco de dados destacam-se as funções, os procedimentos armazenados, os gatilhos e os índices.

Sobre essas estruturas, analise as afirmações:

I. Uma Função sempre deve chamar outra Função.
II. Uma função escalar pode ser utilizada na cláusula FROM de uma consulta.
III. Um procedimento armazenado pode chamar uma função.
IV. Um Gatilho pode ser disparado a partir de uma função.

É correto apenas o que se afirma em:`,
      ["I, II e III, apenas.", "I, II, III e IV.", "I, apenas.", "III, apenas.", "II, apenas."], 3,
      "Funções escalares retornam um valor. Procedimentos armazenados podem usar esse valor em uma expressão."
    ),
    question("excesso-de-indices-e-escrita", advanced,
      "Banco de Dados - Quinzena 4.pdf · pp. 5–6 · pergunta 5",
      `Os índices devem ser criados, a princípio, naquelas colunas que são utilizadas para pesquisa, ordenação ou agrupamento, ou seja, campos que são comumente utilizados nas cláusulas WHERE, ORDER BY ou GROUP BY. Além, é claro, das chaves primárias e estrangeiras, utilizadas para fazer a junção de tabelas em consultas.

Sobre índices, avalie as asserções a seguir e a relação proposta entre elas.

I. Não se deve criar uma quantidade exagerada de índices em uma tabela.

PORQUE

II. Toda vez que se insere ou atualiza um dado nessa tabela, se esse dado for um índice, toda tabela precisa ser reorganizada, o que incide em sobrecarga de execução, derrubando o desempenho do banco.

A respeito dessas asserções, assinale a opção correta:`,
      [
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "As asserções I e II são proposições falsas."
      ], 3,
      "A avaliação relaciona o excesso de índices ao custo de manutenção durante operações de escrita.",
      { materialKey: true }
    ),
    question("gatilho-sintaxe-instead-of", advanced,
      "BANCO2.pdf · p. 2 · pergunta 2 e WhatsApp Unknown 2026-12-03 at 20.06.57.zip · captura 20.04.21 (1) · pergunta 5",
      "Analise a sintaxe abaixo:",
      [
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições falsas."
      ], 0,
      "INSTEAD OF executa o bloco do gatilho no lugar da operação disparadora. AFTER o executa depois.",
      {
        code: "CREATE TRIGGER nome_gatilho\nON nome_tabela ou nome_banco\nINSTEAD OF [insert, update, delete ...] ou\n[CREATE_TABLE, DELETE_VIEW ...]\nAS\nBEGIN\n    Comandos SQL\nEND",
        prompt: `Sobre a sintaxe apresentada, avalie as asserções a seguir e a relação proposta entre elas.

I. Trata-se de uma trigger do tipo after

PORQUE

II. Triggers do tipo after são disparadas após a execução da ação que as disparou.

A respeito dessas asserções, assinale a opção correta:`
      }
    ),
    question("indices-desempenho-e-custo-de-manutencao", advanced,
      "WhatsApp Unknown 2026-12-03 at 20.06.19.zip · captura 12.31.12 (2) · pergunta 3 (U042025.1SN-01 F)",
      `Os índices são estruturas que otimizam o desempenho de consultas ao permitir acessos mais rápidos aos dados em grandes tabelas. Gatilhos (triggers) são blocos de código que são executados automaticamente em resposta a eventos no banco de dados, como inserções ou exclusões. Já o controle de acesso permite gerenciar permissões e garantir a segurança dos dados, assegurando que cada usuário tenha apenas os privilégios necessários. A combinação dessas ferramentas é essencial para garantir desempenho e segurança em ambientes com múltiplos usuários e grande volume de dados

Avalie as asserções a seguir e a relação proposta entre elas.

I. O uso adequado de índices pode aumentar significativamente o desempenho de consultas em tabelas com grande volume de dados.

PORQUE

II. Índices transferem o custo da busca para o momento da inserção, organizando os dados de forma que sejam acessados de maneira mais eficiente.

A respeito dessas asserções, assinale a opção correta:`,
      [
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.",
        "As asserções I e II são proposições falsas.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I."
      ], 3,
      "Manter um índice durante as escritas pode permitir que consultas futuras localizem os registros com menos leituras.",
      { materialKey: true }
    ),
    question("grafos-para-recomendacoes", advanced,
      "WhatsApp Image 2026-12-03 at 09.52.42 (2).jpeg · pergunta 5 (U42026.1GS-01M)",
      `Uma startup de tecnologia está desenvolvendo uma plataforma de recomendação em que usuários, produtos e interações precisam ser analisados em tempo real. Durante os testes, a equipe percebeu que boa parte das consultas depende de descobrir rapidamente como diferentes elementos estão conectados, como quais usuários seguem outros usuários, quais produtos foram comprados em sequência e quais itens possuem relacionamento indireto entre si.

Como o foco do projeto é priorizar a velocidade na navegação entre relacionamentos já armazenados, evitando cálculos complexos de junção no momento da consulta, o tipo de banco de dados não relacional mais adequado para esse cenário é:`,
      [
        "Banco de dados orientado a grafos, por representar dados como nós e relacionamentos como arestas, favorecendo buscas entre conexões.",
        "Banco de dados orientado a documentos, por organizar os dados em coleções de arquivos JSON ou XML com filtros e agregações.",
        "Banco de dados chave/valor, por armazenar informações exclusivamente por meio de chaves únicas sem estrutura de relacionamento explícita.",
        "Banco de dados relacional tradicional, por depender de tabelas e junções como forma principal de recuperar ligações complexas.",
        "Banco de dados hierárquico, por exigir sempre uma estrutura em árvore com passagem obrigatória pela raiz."
      ], 0,
      "Um banco orientado a grafos armazena conexões como arestas e permite percorrê-las em sequência."
    ),
    question("vantagem-do-modelo-logico", modeling,
      "WhatsApp Unknown 2026-12-03 at 20.05.28.zip · captura 13.32.27 (3) (U042024.1SN-01 F)",
      `Um modelo lógico em banco de dados é uma representação abstrata da estrutura do banco de dados, que descreve como os dados estão organizados e como eles se relacionam entre si. Nesse modelo, são definidas as tabelas, os atributos de cada tabela, as chaves primárias e estrangeiras e os relacionamentos entre as entidades.

Qual é a principal vantagem de utilizar um modelo lógico na criação de um banco de dados?`,
      [
        "Reduz o tempo de consulta aos dados armazenados.",
        "Facilita a inserção de dados nas tabelas.",
        "Simplifica a recuperação de dados duplicados.",
        "Permite a definição dos tipos de dados e relacionamentos entre as tabelas.",
        "Melhora a integridade dos dados armazenados."
      ], 3,
      "O modelo lógico explicita as tabelas, os atributos, os tipos de dados e os vínculos do esquema."
    ),
    question("indice-noncluster-busca-por-chave", advanced,
      "WhatsApp Unknown 2026-12-03 at 20.06.19.zip · captura 12.31.12 · pergunta 1",
      `O índice non-cluster é semelhante à estrutura dos índices do tipo cluster, sendo a diferença que, a partir do nível de folha, é criado um ponteiro para os demais registros da tabela, ou seja, nem todos os dados do registro são armazenados fisicamente juntos. Isso faz com que a atualização dos dados do índice seja mais rápida, apesar da busca ser mais demorada.

Sobre esse tipo de índice, avalie as asserções a seguir e a relação proposta entre elas.

I. Os índices desse tipo não são tão eficientes quanto os índices do tipo cluster se a busca envolver apenas o campo chave.

PORQUE

II. O campo chave, ao contrário do que acontece com os demais campos da tabela, são organizados fisicamente em disco. A diferença de desempenho acontece se a consulta envolver outros campos da tabela, o que quase sempre acontece.

A respeito dessas asserções, assinale a opção correta:`,
      [
        "As asserções I e II são proposições falsas.",
        "A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.",
        "As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.",
        "As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.",
        "A asserção I é uma proposição falsa, e a II é uma proposição verdadeira."
      ], 2,
      "A avaliação destaca a organização das chaves no índice e o custo de buscar colunas que ele não cobre.",
      { materialKey: true }
    ),
    question("gatilhos-e-procedimentos-parametros", advanced,
      "WhatsApp Unknown 2026-12-03 at 20.06.19.zip · captura 12.31.12 (1) · pergunta 2",
      `Dentro das estruturas mais complexas utilizadas para otimizar o armazenamento e busca de informações em um banco de dados destacam-se Functions, Stored Procedures, Triggers.

Sobre essas estruturas, analise as afirmações:

I. Trigger define uma estrutura que dispara mediante alguma ação, como inserção, exclusão e atualização de dados.
II. Uma trigger não precisa estar associada a uma tabela para os comandos de Insert, Update e Delete.
III. Stored Procedure corresponde a um conjunto de comandos, em SQL, que podem ser executados de uma só vez a partir de sua chamada.
IV. Stored Procedure não aceita parâmetros de entrada.

É correto apenas o que se afirma em:`,
      ["I e III, apenas.", "I e II, apenas.", "II, apenas.", "I e IV, apenas.", "I, apenas."], 0,
      "Um gatilho DML responde a um evento. Um procedimento armazenado executa um bloco ao ser chamado e pode receber parâmetros.",
      { materialKey: true }
    ),
    question("grant-deny-revoke-login-user", advanced,
      "WhatsApp Unknown 2026-12-03 at 20.06.57.zip · captura 20.04.20 (1) · pergunta 3",
      `Os privilégios devem ser concedidos àqueles que possuem capacidade técnica e responsabilidade suficiente para fazer a gestão das estruturas do banco de dados a ele concedidas. A segurança em banco de dados é ampla, e passa por questões legais e éticas.

Marque verdadeiro (V) ou falso (F) para cada uma das afirmações:

(  ) GRANT: autoriza a execução de determinada tarefa por um usuário.
(  ) DENY: remove ou restringe a execução ou acesso de um determinado usuário a uma tarefa.
(  ) REVOKE: desautoriza um usuário a executar uma determinada tarefa que lhe foi concebida através de um grupo ao qual ele pertença.
(  ) LOGIN: credencial que dá acesso ao servidor de banco de dados.
(  ) USER: credencial que dá acesso a um determinado banco de dados.

A sequência correta, de cima para baixo, é:`,
      ["V, V, V, F, F", "F, F, F, V, V", "F, F, V, V, V", "V, F, F, V, V", "V, V, F, F, F"], 3,
      "GRANT concede, DENY nega explicitamente e REVOKE remove uma concessão ou negação explícita.",
      { materialKey: true }
    )
  ];

  window.quizConfig = {
    questions,
    figuresDirectory: ""
  };
})();
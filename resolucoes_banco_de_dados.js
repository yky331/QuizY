(() => {
  const storage = "Armazenagem de dados e sua cronologia";
  const diagram = "Diagrama de entidade e relacionamento";
  const modeling = "Modelagem de banco de dados";
  const physical = "Criação de um modelo físico";
  const queries = "Consultando dados";
  const indexes = "Índices";
  const triggers = "Gatilhos";
  const access = "Controle de acesso e privilégios";
  const nosql = "Bancos de dados não relacionais";

  function resolution(section, pages, steps, note) {
    return { book: { section, pages }, steps, note };
  }

  const resolutions = {
    sgbd: resolution(storage, [10], [
      "A sigla SGBD significa Sistema de Gerenciamento de Banco de Dados. Procure o software que controla o armazenamento, as consultas e o acesso aos dados.",
      "O SQL Server desempenha essas funções. Por exemplo, recebe uma consulta, localiza os registros e aplica as permissões do usuário antes de devolver o resultado.",
      "SQL é a linguagem usada para escrever consultas e outros comandos. NoSQL designa uma família de bancos. Delphi e Visual Basic são tecnologias de desenvolvimento de aplicações. A opção que identifica um SGBD é SQL Server."
    ]),
    campo: resolution(storage, [7, 8], [
      "Escolha primeiro o que o campo representa. Em um cadastro de pessoas, o campo Nome guarda um valor para cada pessoa.",
      "João, Pedro e Maria são três valores possíveis desse mesmo campo. Cada nome pertence a um registro diferente.",
      "Uma data ou um endereço descreveria outra característica da pessoa. A lista que mantém o mesmo significado em todos os valores é a lista de nomes."
    ]),
    registro: resolution(storage, [7, 8], [
      "Identifique o que está sendo descrito. Todos os dados do exemplo dizem respeito ao mesmo funcionário.",
      "Separe as características em campos. Em uma tabela, cada tipo de informação ocupa uma coluna, como nome ou identificação.",
      "Reúna os valores desses campos para um funcionário. Eles ocupam uma linha e formam um registro. O cadastro pode ter uma linha para cada funcionário."
    ]),
    modelos: resolution(storage, [11, 13], [
      "I é falsa na classificação da apostila. O modelo hierárquico organiza os registros em uma árvore com raiz e relações pai-filho.",
      "II é falsa. O modelo em rede admite ligações mais gerais entre registros. A representação em grafo permite caminhos que uma hierarquia com pai único não comporta.",
      "III é verdadeira. O modelo relacional organiza os registros em tabelas com linhas e colunas. IV é verdadeira. O modelo orientado a objetos usa classes para descrever os objetos armazenados.",
      "Restam III e IV. A questão usa a estrutura típica de cada modelo para fazer a distinção."
    ], "Em matemática, uma árvore é um tipo de grafo. A avaliação emprega ‘grafo’ no sentido mais geral para caracterizar o modelo em rede."),
    "modelo-rede": resolution(storage, [11, 12], [
      "Na Figura 04 da apostila, observe os elementos como nós e as linhas como ligações entre registros.",
      "Procure ligações que permitam alcançar um mesmo registro por mais de um caminho. Essa possibilidade é a pista destacada pela apostila ao descrever o modelo em rede.",
      "No modelo hierárquico, o acesso segue a árvore a partir da raiz. Como a figura tem vínculos mais gerais, ela representa um banco de dados em rede."
    ]),
    "charge-modelo-relacional": resolution(storage, [11, 13], [
      "Leia o que a charge efetivamente apresenta. Os dois quadros comparam as reações a querer mudança e a querer mudar.",
      "Para reconhecer um modelo relacional em um exercício de modelagem, procure tabelas de linhas e colunas e vínculos por campos em comum. Um modelo hierárquico mostraria uma árvore e um modelo em rede apresentaria ligações entre nós.",
      "A charge não exibe essas estruturas. A avaliação marcou ‘Banco de dados relacional’. Essa opção vem do gabarito e não pode ser deduzida apenas do desenho."
    ]),
    "cartoes-perfurados": resolution(storage, [9], [
      "I e II foram marcadas como verdadeiras. A apostila associa Hollerith ao uso de cartões no processamento e descreve como os furos codificavam informações que uma máquina podia ler. Isso sustenta o papel dos cartões citado em II.",
      "III foi marcada como falsa. O texto distingue os cartões perfurados das fichas de controle e usa a ficha organizada como analogia de um registro.",
      "IV foi marcada como falsa. A apostila descreve uma evolução de acervos em papel para arquivos digitais, sem atribuir a origem do primeiro banco computacional à necessidade de guardar cartões.",
      "V foi marcada como verdadeira. O armário ordenado por data ou alfabeto é o exemplo de acervo não computadorizado usado pelo material. A leitura adotada na avaliação gera V, V, F, F, V."
    ], "A afirmação I simplifica a história. Os cartões perfurados já existiam quando Hollerith os adaptou ao processamento de dados. O armário de aço é um exemplo didático, sem estabelecer qual foi o primeiro banco de dados da história."),
    "origem-modelo-relacional": resolution(storage, [9, 10], [
      "I é verdadeira na leitura da apostila, que situa a formulação dos princípios por Codd em 1968. II é falsa porque Chen apresentou o modelo entidade-relacionamento em 1976, usado no projeto conceitual.",
      "III é verdadeira. Codd aplicou teoria dos conjuntos e álgebra relacional à organização e à manipulação dos dados.",
      "IV é verdadeira na leitura da avaliação. SQL tornou-se a linguagem padrão de comunicação com bancos relacionais depois da formulação do modelo.",
      "V é verdadeira no contexto de modelagem da disciplina. O DER mostra entidades e relacionamentos no projeto. Com isso, a avaliação chega a V, F, V, V, V."
    ], "A formulação mencionada na apostila é anterior à publicação do artigo de Codd em 1970. SQL é uma linguagem de implementação e consulta. A base teórica do modelo é matemática, e o DER é uma ferramenta de projeto."),
    "cronologia-bancos-sql": resolution(storage, [9, 10], [
      "I é verdadeira. Na década de 1960, os bancos descritos na apostila usavam estruturas físicas e ponteiros que o operador precisava conhecer. II é verdadeira porque o modelo relacional ganhou forma nos anos 1970.",
      "III é falsa na leitura da avaliação. Separe o surgimento da linguagem, na década de 1970 como SEQUEL, da padronização do SQL na década de 1980.",
      "IV é verdadeira. A apostila situa a adoção ampla da arquitetura cliente-servidor nos anos 1990, com um servidor compartilhando dados entre aplicações clientes.",
      "V é tratada como verdadeira na avaliação, associando os anos 2000 à popularização do NoSQL. Com essa leitura, a sequência atribuída é V, V, F, V, V."
    ], "Se ‘surge a linguagem padrão’ em III for lido como adoção do padrão, a década de 1980 está de acordo com a apostila. Em V, o livro fala em popularização do NoSQL. Já havia bancos não relacionais antes de 2000, como os hierárquicos."),
    "mer-der": resolution(diagram, [14], [
      "Identifique a etapa do projeto. O modelo conceitual descreve o domínio, com aquilo que será cadastrado e os vínculos entre os elementos do negócio.",
      "A asserção II descreve o DER: ele transforma esse modelo em um diagrama. Em um cadastro, por exemplo, o desenho pode mostrar Cliente ligado a Venda.",
      "O diagrama permite que a equipe e as pessoas do negócio confirmem se os vínculos representam as regras combinadas. A apostila retoma essa validação com o cliente na p. 21. A representação visual explica a utilidade descrita em I, portanto II justifica I."
    ]),
    "mer-funcionario": resolution(diagram, [14, 19], [
      "I é verdadeira. Funcionário é o objeto que terá ocorrências próprias no cadastro. II é falsa nesse recorte, porque salário é um dado que descreve cada funcionário.",
      "III é verdadeira. Um vínculo que precisa guardar dados próprios pode ser representado por uma entidade associativa. A apostila exemplifica isso com o vínculo entre estudante e disciplina.",
      "IV é verdadeira. Um identificador pode ser composto. Por exemplo, se um número de matrícula se repetir entre filiais, o par Filial e Matrícula pode identificar cada ocorrência.",
      "As afirmações compatíveis com o modelo são I, III e IV."
    ]),
    "mer-professor": resolution(diagram, [14, 16], [
      "I é verdadeira porque Professor pode ter cadastro próprio. II é falsa porque nome é uma característica desse professor e pode se repetir em ocorrências diferentes.",
      "III é falsa na leitura da questão. A composição apresentada nessa parte da apostila é a de um atributo em outros atributos, como os componentes de um endereço. Subclasses e relacionamentos são estruturas distintas.",
      "IV é verdadeira no caso tratado. Cada ocorrência de Professor precisa ser identificada de forma única. Um código de professor, por exemplo, distingue duas pessoas com o mesmo nome. Assim, ficam I e IV."
    ], "Em um modelo com entidade fraca, a identificação pode depender da chave da entidade da qual ela depende, combinada com um identificador parcial."),
    "atributo-chave": resolution(diagram, [15, 16], [
      "Compare dois registros de Cliente. Se ambos podem ter o mesmo nome, o nome sozinho não consegue distingui-los.",
      "Um ID_Cliente único identifica uma ocorrência sem ambiguidade. Essa é a propriedade descrita em I e que a apostila associa ao atributo determinante.",
      "II também é verdadeira porque ‘atributo-chave’ é o nome dado ao identificador. Esse nome apenas denomina a propriedade. A unicidade depende da regra de identificação, portanto II não justifica I."
    ]),
    "atributos-cliente": resolution(diagram, [15, 16], [
      "Pergunte qual atributo distingue clientes mesmo que tenham o mesmo nome. ID_Cliente cumpre essa função e é determinante.",
      "Decomponha o endereço nas partes do enunciado: logradouro, número e complemento. Como pode ser separado nesses subatributos, o endereço é composto.",
      "Conte quantos telefones um único cliente pode informar. Como pode haver mais de um valor para a mesma ocorrência, telefones é multivalorado."
    ]),
    "especializacao-caes": resolution(diagram, [16, 18], [
      "Identifique a entidade geral, Cão, e as subclasses do enunciado, porte pequeno e porte médio.",
      "Teste a cobertura. Um cão de porte grande pode fazer parte da entidade geral sem pertencer a nenhuma das duas subclasses. Por isso, a especialização é parcial.",
      "Teste a sobreposição. Um mesmo cão ocupa apenas uma das faixas de porte na regra descrita. Isso torna a especialização disjuntiva. A asserção II dá os dois motivos que justificam I."
    ]),
    "especializacao-conta": resolution(diagram, [16, 18], [
      "Avalie I e III olhando para a obrigatoriedade. Em uma especialização total, toda ocorrência pertence a pelo menos uma subclasse. Em uma parcial, é possível ficar só na entidade geral.",
      "Avalie II e IV olhando para a sobreposição. Disjuntiva limita a ocorrência a uma subclasse. Compartilhada permite pertencer a mais de uma ao mesmo tempo.",
      "As duas regras são independentes. Uma conta que deva ser de pessoa física ou jurídica, com escolha única, exemplifica a combinação total e disjuntiva. As quatro definições estão corretas."
    ]),
    "especializacao-varejo": resolution(diagram, [16, 18], [
      "Comece pelo conjunto de todos os funcionários e identifique as duas subclasses apresentadas.",
      "Verifique se as subclasses cobrem o conjunto inteiro. Como existem funcionários de outros tipos, alguns ficam apenas na entidade geral. Isso define uma especialização parcial.",
      "Verifique se os papéis podem coincidir. A regra da questão admite somente uma das duas subclasses por pessoa. Isso define uma especialização disjuntiva."
    ]),
    "modelo-descritivo": resolution(modeling, [20, 21], [
      "A fase descritiva começa pela conversa com quem conhece o negócio. Levante o que o sistema deve registrar e quais regras devem ser respeitadas.",
      "O resultado dessa etapa é um texto que documenta os requisitos. Por exemplo, ele pode registrar que cada venda pertence a um cliente e pode conter vários produtos.",
      "O texto passa a orientar o DER na etapa conceitual e o esquema de tabelas na etapa seguinte. Como a pergunta pede o produto do levantamento, a alternativa do texto detalhado é a correta."
    ]),
    "modelo-descritivo-responsabilidade": resolution(modeling, [20, 21], [
      "O profissional do projeto precisa entender o domínio. A apostila orienta a ouvir o cliente e confirmar se as regras foram bem compreendidas. Isso torna falsa a exclusividade afirmada em I.",
      "Use uma regra de exemplo. Se o levantamento omitir que uma venda pode ter vários produtos, o diagrama e as tabelas podem representar esse vínculo incorretamente.",
      "Como os modelos seguintes partem dos requisitos documentados, II é verdadeira. A qualidade do levantamento resulta da colaboração entre quem conhece o negócio e quem modela o banco."
    ]),
    "cardinalidade-um-para-muitos-chave-estrangeira": resolution(diagram, [18, 19], [
      "Encontre o lado que admite vários vínculos. No exemplo da apostila, um departamento pode reunir muitos funcionários.",
      "Cada funcionário aponta para um único departamento. Basta um campo com o identificador do departamento em cada linha de funcionário.",
      "Esse campo é a chave estrangeira e fica no lado muitos. Vários funcionários podem repetir o ID do mesmo departamento, preservando uma única linha para ele."
    ]),
    "curso-turma": resolution(diagram, [18, 19], [
      "Leia a relação nos dois sentidos. Um curso pode ter várias turmas e cada turma pertence a um único curso.",
      "Coloque CursoID em Turma. Se duas turmas forem do curso 5, cada uma guarda o valor 5 e a tabela Curso continua com uma só linha para esse curso.",
      "Defina CursoID como chave estrangeira para Curso. Se o vínculo for obrigatório, declare também NOT NULL, conforme as restrições do modelo físico nas pp. 34–35."
    ]),
    "cardinalidade-funcionario-dependentes": resolution(diagram, [18, 19], [
      "Comece pelo funcionário. Segundo a regra da questão, ele pode estar ligado a vários dependentes, então o máximo nesse sentido é N.",
      "Faça a leitura inversa. Cada dependente pertence a um único funcionário, então o máximo no outro sentido é 1.",
      "Os máximos 1 e N determinam a cardinalidade um para muitos de I. Como II apresenta justamente essas duas regras, ela justifica I."
    ]),
    "editora-livros-autores": resolution(diagram, [19, 20], [
      "Leia os dois lados. Um livro admite vários autores e um autor pode estar em vários livros. A cardinalidade é N:N.",
      "Crie uma linha em Autoria para cada par LivroID e AutorID. Dois autores para o mesmo livro geram duas linhas. O mesmo autor em outros livros gera outros pares.",
      "Faça cada ID referenciar sua tabela de origem. Um único AutorID em Livro limitaria cada livro a um autor. Uma lista em um campo dificultaria validar cada autor individualmente."
    ]),
    "venda-produto": resolution(modeling, [21, 22], [
      "Na Figura 14 da apostila, uma venda pode conter vários produtos e um produto pode aparecer em várias vendas. Ambos os lados têm cardinalidade máxima N.",
      "Crie uma entidade associativa para representar cada vínculo entre venda e produto. Na implementação, as referências apontam para as chaves de Venda e de Produto.",
      "A quantidade é um dado do vínculo. O mesmo produto pode ter duas unidades em uma venda e cinco em outra. As pp. 35–36 mostram como a tabela Contem guarda essa quantidade com as duas referências."
    ]),
    "notacao-entidade-associativa": resolution(diagram, [19, 20], [
      "Identifique a cardinalidade máxima. Em N:N, existem possíveis vínculos com várias ocorrências nos dois sentidos. A regra de mínimo é indicada à parte no diagrama.",
      "Na notação da apostila, o losango representa o relacionamento. O retângulo que envolve o losango indica que esse vínculo é tratado também como entidade.",
      "A entidade associativa registra os pares de ocorrências e pode receber atributos do próprio vínculo, como a data da matrícula de um estudante em uma disciplina."
    ]),
    "disciplina-estudante": resolution(diagram, [19, 20], [
      "Leia a Figura 13 da apostila nos dois sentidos. Um estudante pode cursar várias disciplinas e uma disciplina pode ter vários estudantes. O diagrama mostra máximo N dos dois lados.",
      "Um campo de estudante em Disciplina admitiria somente um estudante por linha. Um campo de disciplina em Estudante imporia a restrição inversa.",
      "II apresenta a regra de conversão: um N:N vira uma tabela associativa. Em CURSA, essa tabela recebe uma chave estrangeira de Estudante e outra de Disciplina. Como o diagrama mostra um N:N, a regra de II explica por que CURSA se torna uma tabela, como afirma I."
    ]),
    "fk-clinica": resolution(physical, [34, 35], [
      "Identifique as tabelas. Paciente contém o cadastro e sua chave primária. Consulta registra cada atendimento e precisa informar a quem ele pertence.",
      "Coloque o identificador do paciente em Consulta. Declare-o como chave estrangeira que referencia a chave primária de Paciente. Dessa forma, uma tentativa de informar um código inexistente viola a restrição.",
      "Se o atendimento sempre exigir um paciente, acrescente NOT NULL à coluna. A chave estrangeira valida o vínculo informado, e NOT NULL exige seu preenchimento."
    ]),
    "fk-pedidos": resolution(physical, [34, 35], [
      "Identifique o lado que pode se repetir. Um cliente pode fazer vários pedidos, então cada pedido carrega o ID do cliente associado.",
      "Defina Pedido.ID_Cliente como chave estrangeira para Cliente.ID_Cliente. O SGBD precisa encontrar a chave referenciada para aceitar um ID informado.",
      "Dois pedidos podem referenciar o mesmo cliente. Se todo pedido exigir cliente, combine a chave estrangeira com NOT NULL."
    ]),
    identity: resolution(physical, [33, 34], [
      "A questão pede a propriedade que gera valores automaticamente quando uma linha é inserida. No SQL Server, essa propriedade é IDENTITY.",
      "Leia o exemplo IDENTITY(1,1) da tabela Pais. O primeiro 1 é o valor inicial e o segundo é o incremento. Em inserções sucessivas típicas, os valores atribuídos são 1, 2 e 3.",
      "Separe geração de identificação. IDENTITY gera o número e PRIMARY KEY impede que duas linhas tenham a mesma chave. A coluna pode usar as duas declarações, como no exemplo da apostila."
    ], "IDENTITY pode deixar lacunas, por exemplo, quando uma inserção é desfeita. A propriedade não garante uma sequência sem saltos."),
    "ddl-vf": resolution(physical, [32, 35], [
      "I é verdadeira. CREATE TABLE define colunas, tipos e restrições, como PRIMARY KEY e NOT NULL.",
      "II é falsa. VARCHAR(n) admite variação de comprimento, como nos nomes. CHAR(n) tem largura fixa, a opção usada na apostila para documentos com formato constante.",
      "III e IV são verdadeiras. ALTER TABLE modifica uma estrutura existente. DROP TABLE remove o objeto e seus dados.",
      "V é verdadeira. FOREIGN KEY exige que um código de referência informado exista na tabela correspondente. A sequência é V, F, V, V, V."
    ]),
    "ddl-integridade": resolution(physical, [32, 35], [
      "I é verdadeira. Em CREATE TABLE são declarados os tipos e as restrições das colunas.",
      "II é falsa. DROP TABLE elimina a estrutura inteira. Para remover linhas de uma tabela preservando sua definição, o comando de manipulação correspondente é DELETE, apresentado na p. 39.",
      "III é verdadeira. VARCHAR(n) é adequado para textos de tamanho variável e evita reservar a largura máxima para cada valor curto.",
      "IV é verdadeira. A chave estrangeira impede uma referência não nula sem correspondência. Juntas, as afirmações corretas são I, III e IV."
    ]),
    ddl: resolution(physical, [30, 31], [
      "Pergunte qual é o alvo da operação. A DDL trata da definição dos objetos do banco, como tabelas e suas colunas.",
      "Associe o comando à estrutura. CREATE cria um objeto, ALTER modifica sua definição e DROP elimina o objeto.",
      "INSERT, UPDATE e DELETE agem nas linhas e por isso pertencem à DML. A alternativa só com comandos de definição reúne ALTER, CREATE e DROP."
    ]),
    "ddl-estruturas-modelo-fisico": resolution(physical, [30, 31], [
      "Comece pelo modelo físico. Ele precisa de comandos capazes de materializar as tabelas e as restrições no SGBD.",
      "Para criar uma tabela use CREATE TABLE. Para adicionar uma coluna a uma tabela existente use ALTER TABLE. Para remover o próprio objeto use DROP TABLE.",
      "Os três exemplos operam sobre estruturas, por isso o grupo correto é CREATE, DROP e ALTER, todos da DDL."
    ]),
    dcl: resolution(access, [87, 88], [
      "Procure o grupo que regula quem pode ler, alterar ou administrar dados. Esse grupo é a Data Control Language, ou DCL.",
      "No SQL Server, GRANT concede uma permissão, DENY registra uma negação e REVOKE retira a concessão ou a negação direta.",
      "Consultas, definição de objetos, alterações de linhas e transações pertencem a outros grupos. A descrição da DCL como controle de privilégios é a única que combina a sigla e a finalidade."
    ]),
    "autenticacao-login-sql-server": resolution(access, [88, 90], [
      "Separe a autenticação no servidor da autorização dentro de um banco. A figura mostra opções de autenticação da instância do SQL Server.",
      "A pergunta pede o comando que cria a credencial do próprio servidor. Em CREATE LOGIN nome_login WITH PASSWORD = senha, CREATE LOGIN cria essa identidade de acesso.",
      "CREATE USER FROM LOGIN cria o usuário associado dentro de um banco. ALTER LOGIN altera um login existente. GRANT concede permissões. Esses comandos têm finalidades diferentes da criação do login."
    ], "O termo senha é um marcador no enunciado e no exemplo da apostila. Para executar o comando com uma senha literal, escreva o valor entre aspas simples."),
    "role-permissoes-usuarios": resolution(access, [90, 91], [
      "Identifique usuários que precisam das mesmas permissões. Por exemplo, vários atendentes podem precisar consultar as mesmas tabelas.",
      "Crie o papel de banco de dados e conceda a ele a permissão. O procedimento sp_addrole do exemplo cria o papel, e a associação dos usuários a ele permite compartilhar o conjunto de permissões.",
      "A vantagem é administrar coletivamente essas permissões. Criar ou excluir usuários em lote e dar acesso a vários servidores são operações diferentes."
    ]),
    dml: resolution(physical, [37, 39], [
      "Comece pela diferença entre estrutura e conteúdo. A DML atua nas linhas de uma tabela que já existe.",
      "Use INSERT para cadastrar uma nova linha, UPDATE para mudar valores de linhas existentes e DELETE para apagar linhas.",
      "Nos exemplos da apostila, WHERE indica quais linhas UPDATE ou DELETE devem atingir. Em todos os casos, a tabela continua existindo. A alternativa correta reúne os três comandos de manipulação."
    ]),
    "insert-identity": resolution(physical, [37], [
      "Leia a lista de colunas do INSERT. Em condições padrão, uma coluna IDENTITY fica fora da lista, pois o SQL Server gera o valor ao inserir. Isso torna I verdadeira no cenário da questão.",
      "Leia a lista VALUES. Literais numéricos são informados sem aspas, por exemplo 42 ou 12.50. O ponto separa a parte decimal. Isso torna II verdadeira.",
      "São regras que tratam de decisões diferentes. I trata de quem gera o valor. II trata de como escrever um valor numérico no comando. Por isso, II não justifica I."
    ], "INSERT pertence à DML. Em condições especiais, SET IDENTITY_INSERT permite fornecer um valor explícito à coluna IDENTITY."),
    "bairro-chave-estrangeira-cidade": resolution(physical, [34, 35], [
      "Leia a declaração idCidade int NOT NULL. Todo bairro precisa de um código de cidade preenchido.",
      "A cláusula REFERENCES Cidade(ID_Cidade) exige que o código já exista em Cidade. Informar 7, por exemplo, só é aceito se houver a cidade 7.",
      "O restante do comando define a tabela com DDL. ID_Bairro tem geração automática, nome é obrigatório e VARCHAR(60) permite nomes de tamanhos diferentes. A dependência de uma cidade existente é a alternativa compatível com o comando."
    ]),
    bairro: resolution(physical, [37, 38], [
      "Compare CREATE TABLE com o INSERT da figura. A coluna ID_Bairro foi definida como IDENTITY, mas o INSERT tenta preenchê-la com 34.",
      "No funcionamento padrão, o SQL Server gera esse identificador. O valor explícito faz a inserção ser rejeitada, mesmo que não exista outro bairro com o ID 34.",
      "A forma usual é deixar ID_Bairro fora da lista do INSERT e informar nome e idCidade. A cidade 7 ainda precisa existir, mas a imagem não mostra o cadastro de cidades."
    ], "Com IDENTITY_INSERT habilitado para essa tabela, um valor explícito poderia ser avaliado. A chave primária e a chave estrangeira continuariam valendo."),
    idade: resolution(physical, [32], [
      "Defina a unidade do campo. O exercício considera idade em anos completos. Para uma pessoa com 23 anos e alguns meses, grava-se 23. Nesse recorte, II é verdadeira.",
      "Compare a faixa de valores com os tipos inteiros. TINYINT ocupa 1 byte e aceita de 0 a 255. INT ocupa 4 bytes. TINYINT atende à faixa de idades humanas em anos completos.",
      "Como INT não é a escolha mais adequada para a faixa assumida, I é falsa. II trata de usar um número inteiro, o que TINYINT também atende."
    ]),
    cpf: resolution(physical, [32], [
      "Identifique a finalidade do CPF. É um código com onze dígitos, inclusive possíveis zeros no início. Guardá-lo como texto preserva todos os caracteres.",
      "A apostila usa CPF como exemplo de valor de formato fixo para CHAR(n). CHAR(11) pode representar a versão sem pontuação. INT não representa todos os CPFs de onze dígitos, então I é falsa.",
      "Na interpretação do gabarito, II fala de armazenar em tipo numérico. A opção textual torna II falsa nesse sentido. Um texto pode ser composto inteiramente de dígitos."
    ]),
    char: resolution(physical, [32], [
      "Identifique a largura do valor. A apostila usa documentos de formato fixo como exemplo. Nessa situação, reservar uma largura fixa com CHAR(n) faz sentido, o que sustenta I na leitura da avaliação.",
      "Se todos os valores ocupam a mesma largura, há pouca margem para economizar espaço com armazenamento variável. VARCHAR(n) precisa registrar o comprimento de cada valor, enquanto a largura de CHAR(n) já é definida pela coluna. Essa é a diferença de armazenamento usada no raciocínio da avaliação.",
      "A plataforma aceitou I e II e tratou II como justificativa de I. Para um campo com muitos valores curtos e alguns longos, o exemplo da apostila favorece VARCHAR(n)."
    ], "A afirmação de que CHAR(n) não tem sobrecarga é uma generalização do enunciado. No SQL Server, n em CHAR(n) é uma largura em bytes e o desempenho depende dos dados e da carga de trabalho."),
    "tipos-precisao-inteiros": resolution(physical, [32], [
      "I foi aceita porque INT representa números inteiros. Antes de usá-lo, verifique se o valor cabe na faixa suportada.",
      "II é verdadeira porque VARCHAR suporta texto de comprimento variável. III é falsa porque CHAR reserva largura fixa e faz mais sentido para textos de formato constante.",
      "IV foi aceita pela avaliação junto com I e II. A afirmação usa double como tipo numérico para valores fracionários ou grandes. Tipos de ponto flutuante representam valores aproximados.",
      "Se a tarefa exigir conservar exatamente um inteiro grande, verifique a faixa de BIGINT ou a precisão de DECIMAL. Essa escolha evita a perda de dígitos que pode ocorrer com ponto flutuante."
    ], "A captura com as alternativas completas confirma o gabarito I, II e IV. A p. 32 da apostila distingue os tipos inteiros pelo tamanho e pela faixa que podem representar."),
    "delete-pais-todos": resolution(physical, [38, 39], [
      "Leia DELETE FROM pais sem WHERE. O comando tenta apagar todas as linhas de pais e mantém a tabela definida.",
      "Volte à figura. A coluna idPais de Estado referencia ID_Pais. Com a regra padrão NO ACTION, apagar um país referenciado por um estado deixaria a referência inválida.",
      "Se houver uma referência que impeça a exclusão, o comando inteiro falha. Ele não apaga apenas os países livres. Com a premissa da avaliação de que todo estado tem país, a exclusão geral só ocorre se não houver estados cadastrados."
    ], "A figura não mostra a ação da chave estrangeira nem a obrigatoriedade da coluna. A p. 35 da apostila declara o vínculo sem NOT NULL. Com estados sem país, eles não impediriam a exclusão, e ON DELETE CASCADE alteraria o efeito do comando."),
    "delete-pais-5": resolution(physical, [38, 39], [
      "Leia WHERE ID_Pais = 5. Apenas a linha do país 5 é candidata à exclusão. Isso torna II falsa.",
      "Sob a regra padrão NO ACTION, I é verdadeira. Se o país existir e nenhum estado o referenciar, ele pode ser excluído. Se houver estado ligado a ele, a chave estrangeira bloqueia a exclusão.",
      "III descreve uma exclusão em cascata, que precisaria ser configurada. IV descreve uma atualização, embora o comando seja DELETE. Por isso, o gabarito seleciona apenas I."
    ], "O desenho mostra a referência. A regra de exclusão depende da definição da chave estrangeira, como a exemplificada na p. 35."),
    "update-pais-id": resolution(physical, [38, 39], [
      "Leia WHERE e SET em separado. WHERE escolhe o país 2 e SET tenta mudar seu ID para 10. A operação é UPDATE, portanto I e IV são falsas: ela não insere um país nem faz a troca no sentido inverso.",
      "A avaliação aceita II porque um estado pode referenciar o ID 2. Com ON UPDATE NO ACTION, esse vínculo bloqueia a mudança. Logo, III, que afirma a atualização como certa, é descartada.",
      "V é verdadeira. No exemplo de Pais da p. 34, ID_Pais é IDENTITY. Se o banco do exercício tiver a mesma definição, a coluna não pode ser alterada diretamente com UPDATE. O gabarito fica II e V."
    ], "O diagrama não informa se há estados ligados ao país 2, se o ID 10 já existe ou qual ação foi definida para a chave estrangeira. Em uma coluna sem IDENTITY, esses detalhes influenciam se a atualização pode ocorrer."),
    "join-estado-pais": resolution(queries, [44, 45], [
      "Leia FROM Estado. Estado fica à esquerda do LEFT JOIN, então cada estado entra no resultado mesmo que não encontre um país correspondente.",
      "A condição ON compara Estado.idPais com a chave do país. Se houver correspondência, o SELECT exibe os dois nomes. Se não houver, a coluna do nome do país fica NULL.",
      "ORDER BY p.nome organiza o resultado pelo nome do país. A ordenação não elimina estados nem acrescenta países que não aparecem ligados a um estado."
    ]),
    "inner-left-join": resolution(queries, [44, 45], [
      "O filtro seleciona o cliente de ID 1 nas duas consultas. A Consulta 1 exige uma correspondência a cada INNER JOIN. A Consulta 2 preserva o cliente com LEFT JOIN, mesmo se algum vínculo estiver ausente. Por isso, I é falsa como regra geral.",
      "Na leitura da avaliação, o logradouro cadastrado tem a cadeia completa até Cidade, Estado e País. Com todas essas correspondências, nenhum dos dois tipos de junção elimina a linha e os três campos coincidem. Isso sustenta II no cenário assumido.",
      "A comparação de desempenho exige o plano de execução e as características dos dados. A troca de INNER por LEFT por si só não permite afirmar III ou IV. O gabarito assinala apenas II."
    ], "Se houver logradouro, mas faltar uma correspondência posterior na cadeia, as consultas podem divergir. A condição em II depende da integridade dos demais vínculos."),
    subconsultas: resolution(queries, [42, 45], [
      "Identifique o resultado pedido. As duas versões filtram o cliente 1 e projetam o nome do cliente e os campos nome e numero do logradouro.",
      "Veja os SELECT dentro do SELECT na Consulta 2. Cada subconsulta usa o idLogradouro da linha do cliente para localizar um valor. Isso confirma II e mostra o que significa uma subconsulta correlacionada.",
      "A Consulta 1 percorre Logradouro, Cidade, Estado e País. Se as referências existirem e as chaves produzirem um único vínculo em cada etapa, as três últimas tabelas não mudam os campos nem as linhas retornadas. Nessa leitura, I e III são verdadeiras, e IV é falsa."
    ], "Se faltar uma correspondência, o INNER JOIN pode eliminar o cliente. Na Consulta 2, uma subconsulta escalar sem linhas devolve NULL e o cliente ainda pode aparecer."),
    "soma-por-cliente": resolution(queries, [43, 44], [
      "I é verdadeira. As junções reúnem cliente, venda, produto e quantidade. SUM(P.valor * C.quantidade) soma o valor de cada item dentro do grupo.",
      "II é verdadeira. GROUP BY CLI.ID_Cliente, CLI.nome agrupa os itens pelo par identificador e nome. Clientes com o mesmo nome continuam separados pelo ID.",
      "III é verdadeira para a seleção atual. Se o nome sair do GROUP BY, ele não poderá continuar como coluna direta no SELECT e no ORDER BY. Outra solução seria usar uma expressão agregada válida também na ordenação.",
      "IV é falsa porque ORDER BY usa o nome. V é falsa porque remover todo o GROUP BY mantendo as colunas diretas causa erro no SQL Server. A sequência é V, V, V, F, F."
    ]),
    "soma-sem-nome": resolution(queries, [43, 44], [
      "Calcule mentalmente um item. Duas unidades de um produto de R$ 10 valem R$ 20. SUM(P.valor * C.quantidade) seria a soma desses valores por cliente se a consulta pudesse executar.",
      "Compare SELECT e GROUP BY. SELECT pede CLI.ID_Cliente e CLI.nome sem agregação, mas o GROUP BY inclui apenas o identificador. O SQL Server rejeita a consulta, então I é verdadeira.",
      "Acrescente CLI.nome ao GROUP BY. Assim, as duas colunas não agregadas pertencem ao grupo e ORDER BY CLI.nome passa a ser válido. II indica a causa do erro e justifica I."
    ], "Se optar por agregar o nome, use uma expressão agregada válida, por exemplo MIN(CLI.nome) AS nome, e ajuste ORDER BY para usar o alias."),
    "agregacao-conceito": resolution(queries, [43, 44], [
      "Imagine um grupo de três valores: 10, 20 e 30. Uma agregação extrai uma medida que resume esse conjunto.",
      "Nesse exemplo, SUM devolve 60, AVG devolve 20 e COUNT da coluna devolve 3. COUNT(coluna) ignora valores NULL, enquanto COUNT(*) conta as linhas.",
      "Com GROUP BY, o SGBD gera um resumo para cada grupo. Se o grupo for o cliente, o resultado pode trazer uma soma, uma média ou uma contagem por cliente."
    ]),
    "agregacao-pedidos": resolution(queries, [42, 43], [
      "Calcule o total com SELECT SUM(ValorTotal) FROM Pedidos. Se houver três pedidos de R$ 20, R$ 40 e R$ 90, a soma será R$ 150.",
      "Calcule a média dos mesmos valores com AVG(ValorTotal). Nesse exemplo, a média é R$ 50. Uma subconsulta retorna esse valor único para a consulta dos pedidos.",
      "Use o resultado no filtro WHERE ValorTotal > (SELECT AVG(ValorTotal) FROM Pedidos). Apenas o pedido de R$ 90 passa no exemplo. SUM e AVG atendem às duas operações pedidas."
    ]),
    "or-in": resolution(queries, [41, 42], [
      "Compare as duas condições para uma linha de Estado. O OR aceita nome igual a São Paulo ou a Rio de Janeiro. IN verifica se o nome pertence a essa mesma lista. Assim, I é verdadeira e II é falsa.",
      "Trocar OR por AND exigiria que o mesmo nome fosse igual a dois textos diferentes. Trocar IN por NOT IN selecionaria valores fora da lista. Portanto, III e IV são falsas.",
      "As duas consultas leem e filtram campos de Estado, sem precisar de outra tabela. V é falsa. A sequência é V, F, F, F, F."
    ]),
    between: resolution(queries, [40, 42], [
      "Teste os extremos 5 e 10. Eles satisfazem ID_Cliente >= 5 AND ID_Cliente <= 10 e também BETWEEN 5 AND 10, que é inclusivo. Assim, I é verdadeira e II é falsa.",
      "Trocar AND por OR aceitaria, por exemplo, o ID 3 por ser menor que 10. Substituir o intervalo por IN (5, 10) aceitaria apenas os extremos. III e IV são falsas.",
      "A filtragem usa somente Cliente e sua coluna ID_Cliente. Nenhuma junção é necessária, logo V é falsa. A sequência é V, F, F, F, F."
    ]),
    "null": resolution(queries, [41, 42], [
      "NULL indica ausência de um valor. Comparar numero com NULL usando <> produz UNKNOWN no SQL Server. Como WHERE mantém apenas condições verdadeiras, essa consulta não encontra os registros preenchidos.",
      "IS NOT NULL é o teste próprio para buscar valores informados. Com numero igual a 12, por exemplo, a Consulta 2 inclui a linha e a Consulta 1 a descarta. Isso torna I e II falsas.",
      "A comparação da Consulta 1 é o erro conceitual indicado em III. Como somente ela erra no teste de nulos, IV é falsa e V é verdadeira. A sequência é F, F, V, F, V."
    ], "O SQL Server aceita a sintaxe numero <> NULL. O problema está no resultado lógico da comparação."),
    "indices-uso": resolution(indexes, [77, 82], [
      "Imagine uma busca por um código em uma tabela grande. Sem um caminho de acesso adequado, o banco pode precisar ler toda a tabela.",
      "Na árvore do exemplo da apostila, cada nível indica o próximo ramo. É possível localizar a chave visitando apenas parte da estrutura. O ganho vem da organização do índice mantida pelo SGBD.",
      "Uma tabela pode ter vários índices, mas inserções e alterações também precisam mantê-los. A alternativa correta destaca a estrutura de acesso, sem prometer buscas ou escritas sempre mais rápidas."
    ]),
    "table-scan-heaps": resolution(indexes, [77, 82], [
      "I e II são verdadeiras na descrição da apostila. Um Table Scan completo percorre os registros da tabela. Heap designa uma tabela sem índice clusterizado, que ainda pode ter índices não clusterizados.",
      "III foi marcada como verdadeira seguindo a recomendação da p. 79 de evitar heaps em cenários nos quais um índice clusterizado ajudaria. IV foi marcada como falsa porque uma varredura, em uma busca seletiva, pode ler muito mais páginas que o necessário.",
      "V foi marcada como verdadeira no gabarito indicado para o treino, seguindo a ideia de que é desejável escolher índices para as buscas importantes. A sequência adotada é V, V, V, F, V."
    ], "O SQL Server permite tabelas sem índices. A p. 81 usa uma tabela sem índice no exemplo. Heaps e varreduras podem ser adequados, por exemplo, se a consulta lê quase todas as linhas. V é uma recomendação no contexto do gabarito e não uma exigência técnica."),
    "indices-cobertura": resolution(indexes, [78, 82], [
      "A equipe viu muitas leituras para localizar produtos. Um índice sobre colunas usadas no filtro pode permitir buscar uma parte menor dos dados.",
      "No índice clusterizado, o nível folha contém as linhas da tabela organizadas pela chave. Assim, percorrer um intervalo nessa chave pode encontrar os registros numa única estrutura.",
      "O índice não clusterizado é uma estrutura auxiliar. Se ele contiver as colunas necessárias ao filtro e as que a consulta devolve, pode cobrir a busca e evitar leituras adicionais da tabela.",
      "O enunciado pede a diferença estrutural entre os dois tipos. O impacto real pode ser conferido no plano de execução e nas leituras da consulta."
    ], "A ordem da chave é lógica. As páginas não precisam ocupar posições consecutivas em disco. Para exigir uma ordem no resultado, a consulta precisa de ORDER BY."),
    "indices-cluster": resolution(indexes, [78, 79], [
      "Leia a sintaxe. CLUSTERED define o tipo do índice, ON nome_tabela indica a tabela e nome_campo é a chave usada pela árvore. UNIQUE entre colchetes aparece como opção na sintaxe da apostila.",
      "Na estrutura clusterizada comum do SQL Server, as folhas contêm as próprias linhas. Isso é o que a apostila descreve como organizar os dados de acordo com o índice.",
      "Percorrer a estrutura pela chave facilita buscas e intervalos compatíveis com aquela ordem. Esse é o raciocínio pelo qual o treino considera II uma justificativa de I, seguindo a descrição didática."
    ], "A fonte da questão não marca a alternativa correta. A resposta do treino foi inferida da apostila. A ordem é lógica e a eficiência depende da consulta. Um índice clusterizado não é sempre o mais eficiente."),
    "gatilhos-tipos": resolution(triggers, [83, 84], [
      "I é falsa. Desabilitar um gatilho é uma operação administrativa. DISABLE não é um tipo de gatilho que paralisa comandos e outros gatilhos.",
      "II é verdadeira. AFTER executa após o evento configurado. INSERT, UPDATE e DELETE são eventos de DML. CREATE, ALTER e DROP são exemplos de eventos de DDL.",
      "III é verdadeira. INSTEAD OF executa sua ação no lugar da operação original. IV é falsa porque ALL PERFORMANCE não é um tipo de gatilho. Logo, ficam II e III."
    ], "No SQL Server, INSTEAD OF aplica-se a eventos DML. A primeira classificação de INSERT, UPDATE e DELETE como DDL no enunciado é um erro de terminologia."),
    "gatilhos-sintaxe": resolution(triggers, [83, 86], [
      "Leia FOR na declaração. No SQL Server, FOR e AFTER indicam que o gatilho executa após a ação que o disparou. Por isso, I é verdadeira na leitura do trecho como exemplo didático.",
      "II é verdadeira e descreve quando um gatilho AFTER executa. O que permite identificar o tipo no exemplo é a equivalência entre as palavras FOR e AFTER na sintaxe.",
      "O gabarito marca a opção em que as duas asserções são verdadeiras e a II não justifica a I."
    ], "O trecho da questão é ilustrativo. Para um gatilho DDL no escopo do banco, a sintaxe usa ON DATABASE. O evento de exclusão de uma view é DROP_VIEW."),
    "gatilhos-automacao": resolution(triggers, [83, 85], [
      "Associe o gatilho a um evento. Um UPDATE em Produto, por exemplo, pode disparar automaticamente a ação programada.",
      "O corpo do gatilho pode gravar uma alteração no histórico ou aplicar uma regra do negócio. Assim, o controle fica vinculado à ocorrência do evento.",
      "I fala da consequência: automação e integridade. II explica o mecanismo de execução automática em eventos de alteração de dados. Por isso, II justifica I."
    ]),
    "gatilhos-uso-desempenho": resolution(triggers, [83, 87], [
      "I e V foram marcadas como verdadeiras porque cada gatilho acrescenta trabalho à operação que o dispara. Vários gatilhos ou ações pesadas podem aumentar o tempo de escrita.",
      "II foi marcada como verdadeira pelo custo de desfazer alterações. A p. 84 explica que o gatilho pode fazer ROLLBACK. Esse trabalho adicional pode ser necessário para preservar a integridade da transação.",
      "III usa ‘segundo plano’ para descrever uma consequência automática que pode passar despercebida para quem executa o comando. No SQL Server, a execução do gatilho DML faz parte da mesma transação.",
      "IV é verdadeira. A p. 87 cita procedimentos armazenados como alternativa para algumas operações. Essa leitura das cinco afirmações resulta em V, V, V, V, V."
    ], "Um rollback necessário deve ser executado. A recomendação de desempenho é evitar trabalho e reversões desnecessárias."),
    aninhamento: resolution("Procedimentos armazenados e funções", [67, 72], [
      "I é verdadeira. Uma função pode usar o resultado de outra função, respeitando as limitações do SQL Server para funções.",
      "II é verdadeira. Uma visualização pode fazer referência a outra na consulta que a define. A apostila introduz visualizações nas pp. 52–53.",
      "III é verdadeira. Um procedimento armazenado pode executar outro com EXEC. IV é verdadeira porque uma operação executada por um gatilho pode disparar outro, quando o aninhamento é permitido. As pp. 83–85 apresentam o mecanismo que liga eventos aos gatilhos.",
      "As quatro possibilidades são exemplos de aninhamento. No caso de uma visualização, ‘chamar’ significa referenciar a outra visualização na consulta."
    ], "O SQL Server limita níveis de aninhamento e permite configurar o comportamento de gatilhos aninhados."),
    nosql: resolution(nosql, [91, 93], [
      "Comece pela necessidade da aplicação. Uma busca por chave, a leitura de um documento inteiro e o percurso de conexões entre pessoas têm padrões de acesso diferentes.",
      "Relacione cada operação ao modelo adequado. A chave pode localizar um valor diretamente. O documento reúne os campos consultados em conjunto. O grafo guarda conexões para facilitar percursos.",
      "A eficiência vem da adequação entre a tecnologia e a operação. Como cada modelo favorece padrões diferentes, a opção correta relaciona desempenho a características específicas da tecnologia."
    ]),
    "nosql-mongodb-documentos": resolution(nosql, [92], [
      "Classifique os produtos pelo modo de organizar os dados. O exemplo Amazon Dynamo é apresentado na apostila como chave e valor.",
      "Neo4j é o exemplo de banco em grafos. Dados são nós e conexões são arestas.",
      "MongoDB organiza os dados em documentos, reunidos em coleções. É por isso que a alternativa ‘banco de dados orientado a documentos’ é a correta."
    ]),
    "modelo-fisico-a-partir-do-logico": resolution(physical, [30], [
      "Comece pelo modelo lógico. Ele organiza as tabelas, os campos, as chaves e os vínculos. A p. 21 da apostila mostra como ele é elaborado a partir do diagrama conceitual.",
      "No modelo físico, transforme essas decisões em comandos do SGBD. Se o modelo lógico prevê que uma venda pertence a um cliente, por exemplo, a implementação cria as tabelas e declara a chave estrangeira. Por isso, I é verdadeira.",
      "A palavra ‘único’ torna II falsa. O modelo conceitual já descreve as entidades e seus relacionamentos, e o físico descreve como eles são implementados. Cada modelo representa um nível diferente do projeto."
    ]),
    "sgbd-acesso-concorrente": resolution(storage, [10, 11], [
      "Identifique a pista no enunciado. Acesso concorrente envolve operações que podem ocorrer ao mesmo tempo, como dois usuários tentando atualizar o estoque do mesmo produto.",
      "Acesso simultâneo pode melhorar o desempenho, mas precisa ser coordenado. Se os dois usuários lerem o mesmo saldo antes de gravar suas alterações, uma atualização pode sobrescrever a outra. A segunda alternativa descreve a situação em que esse problema pode surgir.",
      "As outras alternativas apontam problemas distintos: controle de permissões, isolamento dos dados em arquivos, atomicidade e dificuldade de consulta. Nenhum deles descreve diretamente a simultaneidade pedida."
    ]),
    "agregacao-media-produtos": resolution(queries, [42, 43], [
      "Leia AVG(valor). A função calcula a média. Se os valores forem 10, 20 e 60, ela devolve 30. A soma de 90 seria obtida com SUM. Assim, I é falsa e II é verdadeira.",
      "Leia AS valor após a função. É o alias que dá o nome valor à coluna do resultado. Isso torna III verdadeira.",
      "O SELECT só pede a agregação sobre a tabela inteira. Como nenhuma coluna foi selecionada diretamente para dividir o resultado em grupos, GROUP BY é dispensável. IV é falsa, portanto valem II e III."
    ], "AVG calcula a média dos valores não nulos. Se um produto tiver valor NULL, ele não entra no cálculo."),
    "nosql-substituicao-relacional": resolution(nosql, [91, 93], [
      "Avalie I. A apostila apresenta bancos orientados a documentos, grafos e pares chave/valor como soluções para necessidades específicas. A existência dessas alternativas permite escolher conforme a aplicação, sem implicar a substituição geral dos bancos relacionais. I é falsa.",
      "Avalie II. Uma aplicação na internet pode precisar de tabelas relacionadas, integridade referencial e transações, como no caso de clientes, pedidos e pagamentos. O modelo relacional continua atendendo a esse tipo de necessidade. II é falsa.",
      "A pergunta usa afirmações gerais. Algumas aplicações se beneficiam de um modelo NoSQL e outras se beneficiam do relacional. Como as duas asserções são falsas, a alternativa correta é a terceira."
    ]),
    "gatilhos-eventos-especificos": resolution(triggers, [83], [
      "Localize a característica principal do enunciado: o gatilho executa automaticamente quando o evento configurado ocorre.",
      "No exemplo da apostila, uma inserção em Venda dispara um gatilho que atualiza a quantidade em estoque. A inserção é o evento. A atualização do estoque é a ação programada.",
      "Excluir ou armazenar dados pode fazer parte da ação de um gatilho, dependendo de sua definição. A finalidade geral é automatizar ações em resposta a eventos, como descreve a primeira alternativa."
    ]),
    "gatilhos-funcao": resolution(triggers, [83, 84], [
      "Separe as duas partes da definição. Primeiro, indique o evento que dispara o gatilho, como um UPDATE em uma tabela. Depois, escreva os comandos que devem executar nesse caso.",
      "Quando o evento configurado ocorre, o SGBD dispara os comandos definidos. Um gatilho pode, por exemplo, gravar a alteração em uma tabela de histórico.",
      "A quinta alternativa reúne o evento especificado e os comandos previamente declarados. As outras alternativas descrevem tarefas de compilação, modelagem ou administração que não definem o funcionamento de um gatilho."
    ], "O enunciado original chama INSERT, UPDATE e DELETE de DDL. Os três são comandos DML. CREATE, ALTER e DROP são exemplos de DDL, conforme as pp. 30–31 da apostila."),
    "arvore-de-indices": resolution(indexes, [78, 79], [
      "Siga o exemplo do código 64 na p. 78. Na raiz, escolha o ramo iniciado em 60. No nó intermediário 60–75, siga para a folha 60–74. A busca passa por três níveis: raiz, nó intermediário e folha.",
      "O exercício conta um teste por nível visitado. Nessa leitura, a primeira afirmação é verdadeira. A segunda é falsa, pois com dois testes o caminho do exemplo ainda não chegou à folha.",
      "A forma da árvore é compatível com índices clusterizados e não clusterizados, como explica a p. 79. A terceira afirmação é falsa e a quarta é verdadeira.",
      "Examine as folhas para distinguir os dois tipos. No índice clusterizado, elas guardam as linhas da tabela. No não clusterizado, elas guardam os dados do índice e uma referência à linha correspondente. A figura só mostra chaves e caminhos. Por isso, a quinta afirmação é verdadeira."
    ], "A contagem de três testes corresponde aos níveis da figura. Dentro de cada nível, o SGBD pode fazer mais de uma comparação de chave. A captura termina antes das alternativas. As sequências de escolha foram reaproveitadas de outra questão V/F do treino."),
    "gatilhos-inserted-deleted": {
      steps: [
        "Em um INSERT, as linhas novas ficam disponíveis em INSERTED. A afirmação I é verdadeira.",
        "Em um DELETE, as linhas que existiam antes da operação ficam disponíveis em DELETED. A afirmação II é verdadeira.",
        "Em um UPDATE, compare as duas tabelas. Se um preço mudou de 20 para 30, DELETED mostra o valor 20 e INSERTED mostra 30. SQL Server usa essas duas tabelas lógicas, e III está incorreta ao citar UPDATED."
      ]
    },
    "gatilhos-integridade-e-tipos": {
      steps: [
        "INSERT, UPDATE e DELETE são eventos que podem acionar gatilhos DML. O item I está correto.",
        "AFTER executa após a operação, então II é falsa. Já INSTEAD OF executa seu próprio bloco no lugar da operação disparadora, o que torna V verdadeira.",
        "Um gatilho pode validar vínculos entre tabelas. Por exemplo, pode verificar se existe um registro relacionado antes de aceitar uma alteração. III é verdadeira, e chaves estrangeiras são o recurso usual para declarar referências.",
        "Sistemas orientados a documentos também podem oferecer gatilhos por evento. O MongoDB Atlas tem gatilhos que respondem a alterações em documentos. Assim, IV é falsa e restam I, III e V."
      ]
    },
    "indices-e-integridade": {
      steps: [
        "I é verdadeira. Um índice único protege a integridade dos dados ao impedir valores duplicados na chave indexada.",
        "II é verdadeira. Um índice adequado pode reduzir a quantidade de dados lidos para localizar os registros de uma consulta.",
        "O gabarito do professor considera II uma justificativa de I. Essa é a alternativa pontuada no quiz."
      ],
      note: "Na leitura técnica, a proteção de integridade da asserção I vem da regra de unicidade. A asserção II descreve o ganho de desempenho e, por si só, não justifica I."
    },
    "recurso-trigger-sql-server": resolution(triggers, [83, 84], [
      "Identifique os eventos do enunciado. INSERT, UPDATE e DELETE são operações que podem disparar um gatilho DML.",
      "No SQL Server, o gatilho fica associado à tabela ou visão afetada. O SGBD executa seu bloco quando ocorre um evento configurado.",
      "A execução automática é a característica que aponta para trigger. Uma função, por exemplo, é chamada em uma expressão."
    ]),
    "indices-escolha-e-chave-primaria": resolution(indexes, [77, 79], [
      "I é falsa. A escolha das colunas depende das consultas que o índice precisa atender e do custo de mantê-lo.",
      "A avaliação considera II verdadeira: um índice não clusterizado pode ajudar em consultas lentas que filtram ou relacionam linhas pelas colunas indexadas. Use o plano de execução para verificar essa necessidade.",
      "A avaliação considera III verdadeira pelo padrão de criação da chave primária. A restrição gera um índice único, normalmente clusterizado quando ainda não existe um índice desse tipo e não se especifica NONCLUSTERED.",
      "IV é falsa. Um índice tem cobertura quando contém os dados necessários a uma consulta específica. Criar uma chave primária, por si só, não garante essa cobertura."
    ]),
    "tipos-trigger-sql-server": resolution(triggers, [84, 85], [
      "AFTER executa após a operação disparadora. No contexto dos gatilhos DML, FOR expressa o mesmo comportamento.",
      "INSTEAD OF executa o bloco definido no gatilho no lugar da operação original.",
      "A alternativa que reúne os dois comportamentos é After / Instead of."
    ]),
    "funcoes-escalares-e-procedimentos": {
      steps: [
        "I é falsa. Uma função pode calcular um resultado usando seus argumentos, sem chamar outra função.",
        "II é falsa. Uma função escalar pode aparecer em uma expressão, por exemplo na lista do SELECT. Na cláusula FROM, use uma origem tabular, que pode ser uma função que retorna uma tabela.",
        "III é verdadeira. Um procedimento armazenado pode usar funções dentro de seus comandos.",
        "IV é falsa na leitura da questão. Um gatilho DML dispara por INSERT, UPDATE ou DELETE. Uma função definida pelo usuário no SQL Server não pode modificar o estado do banco para produzir esse evento."
      ]
    },
    "excesso-de-indices-e-escrita": resolution(indexes, [76, 79], [
      "I é verdadeira. Quanto mais índices a tabela tem, mais estruturas o SGBD pode precisar manter durante as escritas.",
      "O gabarito lê a asserção II como uma descrição simplificada dessa manutenção e a aceita como justificativa da primeira."
    ], "A manutenção atualiza as entradas e páginas afetadas. Um INSERT ou UPDATE comum não exige reorganizar toda a tabela. Na leitura literal da asserção II, I é verdadeira e II é falsa."),
    "gatilho-sintaxe-instead-of": resolution(triggers, [84, 85], [
      "Localize INSTEAD OF na definição. Ela identifica o tipo de gatilho apresentado. Logo, I é falsa.",
      "Avalie II separadamente. AFTER descreve o disparo depois da ação que o acionou. Logo, II é verdadeira."
    ], "O trecho é um esquema didático. No SQL Server, INSTEAD OF aceita eventos DML em uma tabela ou visão. Eventos DDL como CREATE_TABLE e DROP_VIEW usam gatilhos FOR ou AFTER no escopo apropriado."),
    "indices-desempenho-e-custo-de-manutencao": resolution(indexes, [76, 79], [
      "I é verdadeira. Um índice adequado ao filtro pode permitir que o SGBD encontre as chaves com menos leituras do que uma varredura completa.",
      "Ao inserir ou modificar dados indexados, o SGBD mantém a estrutura que facilitará consultas posteriores.",
      "A avaliação considera essa troca entre custo de escrita e benefício de leitura a justificativa de II para I."
    ], "O índice reduz o custo esperado de certas buscas. A consulta ainda tem custo, e o benefício depende do índice e do plano escolhido."),
    "grafos-para-recomendacoes": resolution(nosql, [92], [
      "Identifique os dados que podem ser nós, como perfis e produtos, e as relações que podem ser arestas, como segue e comprou.",
      "Para encontrar produtos ligados indiretamente a um perfil, o banco pode percorrer arestas entre os nós envolvidos.",
      "Entre as alternativas, o banco de grafos representa diretamente as conexões que o enunciado prioriza."
    ]),
    "vantagem-do-modelo-logico": resolution(modeling, [21, 23], [
      "Comece pelo que o modelo descreve: as tabelas, os atributos, as chaves e os relacionamentos.",
      "Por exemplo, o modelo identifica que Venda contém a chave de Cliente e especifica que os campos usados nesse vínculo devem ser compatíveis.",
      "A alternativa que melhor descreve essa etapa é a definição de tipos e relacionamentos. O desempenho de uma consulta depende também da implementação física."
    ]),
    "indice-noncluster-busca-por-chave": resolution(indexes, [78, 79], [
      "Em um índice clusterizado, as folhas guardam as linhas da tabela. As folhas do índice não clusterizado têm as chaves do índice e um localizador da linha, e podem conter colunas adicionais.",
      "Se a consulta precisar de uma coluna ausente do índice, o mecanismo pode fazer uma busca adicional pela linha. Uma consulta coberta consegue usar o índice sem essa etapa.",
      "O gabarito marca as duas asserções como verdadeiras e aceita II como justificativa de I."
    ], "A afirmação I generaliza. Quando a consulta só precisa de dados presentes em um índice não clusterizado, ele pode ser tão eficiente quanto um clusterizado ou exigir menos leituras. A ordem lógica das chaves também não garante páginas contíguas em disco."),
    "gatilhos-e-procedimentos-parametros": {
      steps: [
        "I é verdadeira. INSERT, UPDATE e DELETE estão entre os eventos que podem disparar um gatilho DML.",
        "A avaliação considera II falsa porque o gatilho DML precisa de um objeto de origem associado ao evento.",
        "III é verdadeira. A chamada de um procedimento armazenado pode executar o bloco de instruções definido para ele.",
        "IV é falsa. Procedimentos armazenados podem declarar e receber parâmetros de entrada."
      ],
      note: "A afirmação II menciona somente tabelas. No SQL Server, um gatilho DML também pode ser criado em uma visão, quando o tipo de gatilho é compatível."
    },
    "grant-deny-revoke-login-user": resolution(access, [86, 90], [
      "O gabarito considera o primeiro item verdadeiro: GRANT concede a permissão solicitada a um usuário ou outra entidade de segurança.",
      "A avaliação marca DENY e REVOKE como falsos na redação apresentada. DENY impõe uma negação explícita. REVOKE remove uma concessão ou negação atribuída diretamente ao destinatário do comando.",
      "No caso comum descrito na avaliação, LOGIN identifica quem acessa a instância e USER representa essa identidade no banco. O gabarito marca os dois últimos itens como verdadeiros."
    ], "A palavra “restringe” também é compatível com DENY. Nessa leitura, a segunda afirmação é verdadeira e a sequência V, V, F, V, V não aparece nas alternativas. REVOKE aplicado ao usuário não cancela automaticamente a permissão que ele recebe de um grupo.")
  };

  const config = window.quizConfig;
  config.bookLabel = "Banco de Dados (Petroli Neto, USF, 2023)";
  config.bookPath = "../LIVROS/USF_EAD_Banco_de_dados_Completo%20%281%29%20%281%29.pdf";
  config.noteLabel = "Observação técnica";

  for (const question of config.questions) {
    Object.assign(question.solution, resolutions[question.id]);
  }
})();
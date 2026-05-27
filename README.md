# Atividades com Vetores em JavaScript

Este repositório contém a resolução de 4 exercícios práticos focados no desenvolvimento de lógica de programação e na manipulação manual de estruturas de vetores (arrays) em JavaScript.

O principal objetivo deste projeto foi resolver os problemas propostos utilizando lógica estrutural pura, ou seja, sem a utilização de métodos nativos auxiliares para arrays (como .push(), .includes(), .filter(), .map(), etc.), aplicando conceitos de laços de repetição tradicionais (for) e indexação de posições.

## Passo a Passo das Atividades

### Exercício 1 (ex01.js) - Soma de Pares
1. Inicialização: O programa declara um vetor vazio e uma variável acumuladora para a soma dos números pares, iniciada em 0.
2. Entrada de dados: Um laço de repetição (for) roda 10 vezes. Em cada repetição, ele lê um número inteiro do usuário pelo prompt e o armazena manualmente na posição correspondente do vetor (índices de 0 a 9).
3. Processamento: Um segundo laço percorre o vetor já preenchido. A estrutura condicional (if) usa o operador de resto (%) para identificar se o número é par. Se for, o número é somado ao acumulador.
4. Saída: Mostra os números digitados e o resultado final da soma por meio de um alerta na tela.

### Exercício 2 (ex02.js) - Vetor Aleatório
1. Inicialização: O programa cria um vetor inicialmente vazio para guardar 7 elementos.
2. Geração automática: Um laço de repetição é configurado para rodar exatamente 7 vezes.
3. Processamento de dados: Em cada volta do laço, o computador gera um número decimal aleatório com Math.random(), multiplica por 100 e arredonda para baixo com Math.floor(), resultando em um inteiro entre 1 e 100. Esse valor é salvo diretamente no índice atual do vetor.
4. Saída: Exibe a lista completa com os 7 números gerados de forma automática.

### Exercício 3 (ex03.js) - Contador de Ocorrências
1. Preenchimento do vetor: O programa executa um laço para solicitar 10 números inteiros ao usuário e os adiciona de forma sequencial no vetor.
2. Definição do alvo: O usuário digita um número adicional que deseja pesquisar dentro da lista.
3. Varredura manual: Um segundo laço percorre o vetor do início ao fim, comparando o valor de cada posição com o número alvo.
4. Contagem e Saída: Cada vez que o número armazenado for igual ao buscado, uma variável contadora é incrementada em 1. Ao final, exibe o vetor e o total de ocorrências.

### Exercício 4 (ex04.js) - Remoção de Duplicatas
1. Preparação: São criados dois vetores (o original e um vazio para o resultado final) e uma variável para controlar o índice de inserção do vetor sem duplicatas.
2. Captura: Um laço de repetição solicita e armazena 10 números no vetor original.
3. Filtragem manual: Um laço percorre cada item do vetor original. Para cada número, um segundo laço (interno) varre o vetor de elementos únicos checando se ele já existe ali.
4. Inserção controlada: Caso o número interno não seja encontrado no vetor de elementos únicos, ele é adicionado na posição livre atual, e o contador de posições do novo vetor aumenta.
5. Saída: Apresenta ao usuário a lista original com duplicatas e a nova lista contendo apenas os valores exclusivos.


## Tecnologias e Ferramentas Utilizadas

* Linguagem: JavaScript (ES6)
* Ambiente de Desenvolvimento: Visual Studio Code (VS Code)
* Controle de Versão: Git e GitHub
* Interface com Usuário: Navegador Web (interações via prompt e alert)
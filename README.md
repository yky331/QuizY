# Questionários Interativos

Site estático para treinar questões de **Linguagem da Programação (Python)**, **Física Aplicada** e **Banco de Dados**, com correção imediata, filtros, embaralhamento e resoluções comentadas.

## Arquivos (tudo na mesma pasta, sem subpastas)

| Arquivo | Função |
|---|---|
| `index.html` | página inicial |
| `quiz-linguagem-da-programacao.html` | quiz de Python |
| `quiz-fisica.html` | quiz de Física |
| `quiz-banco-de-dados.html` | quiz de Banco de Dados |
| `quiz.css` | estilos compartilhados (tema vermelho) |
| `quiz.js` | lógica do quiz compartilhada |
| `questoes_programacao.js` | questões de Python |
| `questoes_fisica.js` | questões de Física |
| `questoes_banco_de_dados.js` | questões de Banco de Dados |
| `resolucoes_banco_de_dados.js` | explicações das questões de BD |

## Imagens das questões

Coloque as imagens (`.png`) **na mesma pasta** dos arquivos acima, com os nomes citados nos arquivos `questoes_*.js`. Os nomes não se repetem entre as disciplinas.

## Publicar no GitHub Pages

1. Envie todos os arquivos para o repositório.
2. Vá em **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`.
4. O site fica em `https://SEU-USUARIO.github.io/SEU-REPOSITORIO/`.

## Mudar a cor principal

Edite `--accent` e `--accent-strong` no início de `quiz.css`, e `--accent` e `--accent2` no `<style>` do `index.html`.

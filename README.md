# ReadTimePro 📚

Aplicação web simples para analisar textos em tempo real. Cole ou digite um conteúdo e veja a contagem de palavras e caracteres, uma estimativa de tempo de leitura e as palavras mais frequentes.

## Funcionalidades

- Contagem de palavras enquanto o texto é digitado.
- Contagem de caracteres desconsiderando espaços em branco.
- Estimativa de leitura baseada em 200 palavras por minuto.
- Lista das cinco palavras mais frequentes, sem diferenciar maiúsculas e minúsculas e ignorando pontuação básica.
- Três propostas visuais mantidas em branches Git diferentes.

## Demonstração

Abra `index.html` no navegador para usar a aplicação. Não é necessário instalar dependências nem iniciar um servidor.

## Branches de estilo

Cada branch mantém a mesma aplicação e explora uma paleta visual diferente:

| Branch | Identidade visual |
| --- | --- |
| `main` | Fundo escuro com destaque amarelo |
| `Style-2` | Azul escuro com destaque verde-limão |
| `Style-3` | Fundo azul claro com tons de pêssego e lavanda |

Para experimentar outra versão, troque de branch e abra `index.html`:

```bash
git switch Style-2
```

Substitua `Style-2` por `main` ou `Style-3` para visualizar as outras opções.

## Tecnologias

- HTML5
- CSS3
- JavaScript (sem frameworks)
- Fonte Montserrat via Google Fonts

## Como executar

1. Clone o repositório:

   ```bash
   git clone https://github.com/arthurbispomorais874-dev/read-time-pro.git
   ```

2. Entre na pasta e abra `index.html` no navegador.

## Estrutura do projeto

```text
├── index.html       # Estrutura e campos da aplicação
├── style.css        # Estilos da branch selecionada
├── scripts.js       # Cálculo das métricas e palavras frequentes
└── assets/          # Ícone e referências das paletas de cores
```

## Observações sobre os cálculos

- Palavras são separadas por espaços em branco.
- A contagem de caracteres remove espaços em branco antes de contar.
- O tempo é arredondado para cima em intervalos de um minuto; textos com menos de 200 palavras são indicados como “Menos de 1 min”.
- A lista de frequência apresenta até cinco palavras e remove pontuação básica (`.,!?;:`) para agrupar ocorrências.

## Autor

Desenvolvido por **Arthur Morais Bispo**.

[Repositório no GitHub](https://github.com/arthurbispomorais874-dev/read-time-pro)

# SASS + Gulp

Atividade de conversão de CSS para SASS e automação com Gulp (EBAC - FrontEnd M15/M16).

## Estrutura

- `scss/main.scss`: arquivo principal com `@use` dos módulos
- `scss/_variables.scss`: variáveis globais
- `scss/_base.scss`: estilos base
- `scss/_header.scss`: estilos do cabeçalho/menu
- `scss/_products.scss`: estilos da seção de produtos
- `scss/_responsive.scss`: media queries

`styles.css` contém a versão compilada para uso direto no HTML.

## Tarefas Gulp

- `npm run sass`: compila SASS (`scss/main.scss`) para `styles.css`
- `npm run images`: comprime imagens de `FrontEnd M16 - images(2)/images` para `dist/images`
- `npm run scripts`: comprime JavaScript de `src/js` para `dist/js`
- `npm run build`: executa todas as tarefas em paralelo

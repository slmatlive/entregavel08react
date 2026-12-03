# Atlas de bolso

**Entregável 8 · Semana 15/16 · Build, deploy e documentação**

Aplicação de consulta aos estados e municípios brasileiros. Permite filtrar por nome, sigla e região, pesquisar municípios, salvar estados e alternar o tema. As consultas de localidades usam a API pública do IBGE.

## Capturas da aplicação

### Computador

![Página inicial do Atlas de bolso em uma janela de 1440 × 900 pixels](docs/desktop.png)

### Celular

![Página inicial do Atlas de bolso em uma tela de 390 × 844 pixels](docs/mobile.png)

## Tecnologias

React 19, JavaScript com JSX, Vite 8, Tailwind CSS 4 com PostCSS, React Router 7 e ESLint 9.

## Como executar

Use Node.js 22.12 ou superior. Abra o terminal na pasta desta atividade, onde está o arquivo `package.json`.

```sh
npm install
npm run dev
```

Abra o endereço local exibido pelo Vite. Para verificar o código, gerar a versão de produção e abri-la localmente, execute estes comandos na mesma pasta.

```sh
npm run lint
npm run build
npm run preview
```

## O que conferir no código

- Páginas conectadas por React Router e layout responsivo com Tailwind CSS.
- Tratamento de carregamento, resultado vazio e erro com opção de nova tentativa. Requisições antigas são canceladas.
- Estados salvos e tema ficam em `localStorage`. Links diretos como `/estados/MA` são atendidos pela regra de fallback da SPA.
- A compilação de produção é gerada em `dist/` por `npm run build`; essa pasta fica ignorada pelo Git e não precisa ser enviada ao repositório. As capturas da interface estão em `docs/`.

## Roteiro de verificação

Abra `/estados`. Pesquise `maranhao` ou filtre por Nordeste, selecione Maranhão e digite `São` na busca municipal. Use Salvar estado, abra Salvos e recarregue. Abra diretamente `/estados/MA` e verifique o tema no computador e no celular.

## Rotas e fontes

| Endereço | Conteúdo |
| --- | --- |
| `/` | Página inicial e acesso rápido |
| `/estados` | Unidades da Federação |
| `/estados/:sigla` | Municípios e códigos IBGE |
| `/salvos` | Estados escolhidos nesta instalação do navegador |
| `/sobre` | Informações sobre os dados |

As listas são obtidas em `/api/v1/localidades/estados` e `/api/v1/localidades/estados/{UF}/municipios`. [Documentação do IBGE](https://servicodados.ibge.gov.br/api/docs/localidades).

O mapa foi desenhado a partir do contorno geográfico do Brasil. [GeoJSON cartográfico](https://github.com/johan/world.geo.json/blob/master/countries/BRA.geo.json) · [Natural Earth](https://www.naturalearthdata.com/).

## Publicação na Vercel

A aplicação está publicada em **[https://atlas-de-bolso.vercel.app](https://atlas-de-bolso.vercel.app)**.

Para reproduzir a publicação, importe este repositório na Vercel e use o comando `npm run build` com a pasta de saída `dist`. O Vite gera essa pasta durante o build; ela está no `.gitignore` e não deve ser versionada. O arquivo `vercel.json` redireciona as rotas da SPA para `index.html`, permitindo abrir diretamente endereços como [`/estados/MA`](https://atlas-de-bolso.vercel.app/estados/MA).

A publicação atual foi conferida: a rota direta de Maranhão abriu e carregou os municípios e códigos do IBGE. Os arquivos `netlify.toml` e `public/_redirects` permanecem disponíveis caso seja necessário publicar também na Netlify.
## Reflexão

**Qual o impacto de documentar e publicar um projeto no portfólio? Por que o README costuma ser lido primeiro?**

Um endereço público permite testar rapidamente a navegação, o comportamento no celular e o tratamento de erros. Um repositório documentado ajuda outra pessoa a reproduzir o ambiente, entender as escolhas técnicas e localizar o código responsável por cada recurso.

O GitHub exibe o README na página inicial do repositório, então ele costuma ser o primeiro contato de quem avalia o trabalho. A descrição, as capturas, os comandos e o endereço de acesso dão contexto para decidir o que explorar na aplicação e no código.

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
- `dist/` contém a compilação de produção. As capturas da interface estão em `docs/`.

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

## Publicação na Netlify

Este pacote está preparado para execução local e publicação posterior. A URL pública será gerada pela hospedagem.

1. Envie o conteúdo da pasta, incluindo os arquivos de configuração, para um repositório GitHub da atividade. O `.gitignore` mantém as dependências e o build gerado fora do histórico.
2. Na Netlify, importe esse repositório e confirme o comando `npm run build` e a pasta de publicação `dist`. Essas opções já estão em `netlify.toml`. Para uma publicação manual, a pasta `dist` incluída neste ZIP também contém a aplicação compilada.
3. A regra em `public/_redirects` é copiada para `dist/_redirects` pelo Vite. Depois do deploy, abra diretamente `/estados/MA`, atualize a aba e verifique se a lista do IBGE carrega. Repita a navegação no celular.
4. Registre o endereço gerado nesta seção do README e entregue os links reais do GitHub e do site no AVA.

## Reflexão

**Qual o impacto de documentar e publicar um projeto no portfólio? Por que o README costuma ser lido primeiro?**

Um endereço público permite testar rapidamente a navegação, o comportamento no celular e o tratamento de erros. Um repositório documentado ajuda outra pessoa a reproduzir o ambiente, entender as escolhas técnicas e localizar o código responsável por cada recurso.

O GitHub exibe o README na página inicial do repositório, então ele costuma ser o primeiro contato de quem avalia o trabalho. A descrição, as capturas, os comandos e o endereço de acesso dão contexto para decidir o que explorar na aplicação e no código.

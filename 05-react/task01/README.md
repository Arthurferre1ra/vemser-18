# StackLab

Guia em português sobre transpilação TypeScript, React com Vite e arquitetura Next.js.

## Executar localmente

Instale as dependências e inicie o servidor de desenvolvimento.

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Rotas

| Rota | Conteúdo |
| --- | --- |
| `/` | Trilha de estudos |
| `/transpilacao` | TypeScript para JavaScript e exemplos |
| `/react-vite` | React DOM, Vite e React Router |
| `/nextjs` | App Router, Pages Router e componentes |

O projeto usa App Router, Tailwind CSS e componentes reutilizáveis. O cabeçalho e o rodapé ficam no layout compartilhado. Os cartões recebem propriedades e usam `next/link` para navegação. O contador em Next.js demonstra uma fronteira de cliente com estado.

## Verificações

```bash
npm run lint
npm run build
npm start
```

As referências oficiais estão disponíveis em cada módulo.

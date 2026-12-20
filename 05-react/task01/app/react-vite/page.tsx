import { ArticleIntro, CodeBlock, NextModule, SourceLinks } from "@/components/Article";

export default function ReactVitePage() {
  return (
    <article className="shell article">
      <ArticleIntro number="02" category="React + Vite" title="React com Vite" description="Entenda como uma aplicação React independente é iniciada, renderizada e organizada."/>
      <section className="article-section">
        <h2>Estrutura do projeto</h2>
        <p>Vite oferece um servidor de desenvolvimento e uma ferramenta de build. Em um projeto React com TypeScript, o ponto de entrada conecta o HTML aos componentes.</p>
        <CodeBlock filename="estrutura" code={"meu-app/\n├── public/\n├── src/\n│   ├── App.tsx\n│   ├── main.tsx\n│   └── index.css\n├── index.html\n├── package.json\n└── vite.config.ts"}/>
        <p>Para iniciar um projeto, use <code>npm create vite@latest</code> e selecione React com TypeScript.</p>
      </section>
      <section className="article-section">
        <h2>React DOM</h2>
        <p>O pacote react-dom integra o React ao DOM do navegador. A função createRoot cria uma raiz no elemento HTML e renderiza a árvore de componentes.</p>
        <CodeBlock filename="src/main.tsx" code={"import { createRoot } from \"react-dom/client\";\nimport App from \"./App\";\n\ncreateRoot(document.getElementById(\"root\")!).render(<App />);"}/>
      </section>
      <section className="article-section">
        <h2>React Router</h2>
        <p>React Router é uma biblioteca de navegação para React. A versão 8.5.5 foi publicada em 16 de dezembro de 2026. O projeto é mantido pela comunidade em um modelo de governança aberta, com copyright da Shopify.</p>
        <p>Em uma aplicação Vite, o modo declarativo permite associar URLs a componentes com BrowserRouter, Routes e Route. Link permite navegar entre as páginas.</p>
        <CodeBlock filename="src/App.tsx" code={"import { BrowserRouter, Routes, Route, Link } from \"react-router\";\n\nexport default function App() {\n  return (\n    <BrowserRouter>\n      <Link to=\"/sobre\">Sobre</Link>\n      <Routes>\n        <Route path=\"/\" element={<h1>Início</h1>} />\n        <Route path=\"/sobre\" element={<h1>Sobre</h1>} />\n      </Routes>\n    </BrowserRouter>\n  );\n}"}/>
      </section>
      <SourceLinks links={[{label:"Vite · Getting Started", href:"https://vite.dev/guide/"}, {label:"React DOM · createRoot", href:"https://react.dev/reference/react-dom/client/createRoot"}, {label:"React Router · versões", href:"https://reactrouter.com/changelog"}, {label:"React Router · documentação", href:"https://reactrouter.com/"}]}/>
      <NextModule href="/nextjs" label="Continuar para Next.js"/>
    </article>
  );
}

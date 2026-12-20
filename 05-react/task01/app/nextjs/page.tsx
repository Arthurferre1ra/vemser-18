import { ArticleIntro, CodeBlock, NextModule, SourceLinks } from "@/components/Article";
import CounterDemo from "@/components/CounterDemo";

export default function NextjsPage() {
  return (
    <article className="shell article">
      <ArticleIntro number="03" category="Next.js" title="Arquitetura Next.js" description="Conheça os dois sistemas de rotas e descubra como os componentes do servidor e do cliente trabalham juntos."/>
      <section className="article-section">
        <h2>App Router</h2>
        <p>O App Router organiza rotas na pasta <code>app</code>. Cada arquivo <code>page.tsx</code> expõe uma página, enquanto <code>layout.tsx</code> compartilha a estrutura entre rotas. Este guia usa o App Router.</p>
        <CodeBlock filename="app/" code={"app/\n├── layout.tsx     // estrutura compartilhada\n├── page.tsx       // /\n└── estudos/\n    └── page.tsx   // /estudos"}/>
      </section>
      <section className="article-section">
        <h2>Pages Router</h2>
        <p>O Pages Router usa arquivos na pasta <code>pages</code> para definir URLs. O arquivo <code>pages/index.tsx</code> representa a rota inicial e <code>pages/sobre.tsx</code> representa /sobre. Ele oferece APIs como getStaticProps e getServerSideProps.</p>
        <p>Os dois roteadores podem coexistir em um projeto, desde que não definam a mesma URL.</p>
      </section>
      <section className="article-section">
        <h2>Server e Client Components</h2>
        <p>No App Router, páginas e layouts são Server Components por padrão. Eles podem acessar dados no servidor e enviar propriedades serializáveis a Client Components.</p>
        <p>Use <code>&quot;use client&quot;</code> para criar uma fronteira de cliente quando precisar de estado, eventos ou APIs do navegador. O HTML inicial também pode ser pré-renderizado no servidor.</p>
        <CounterDemo initial={0}/>
        <p>O componente acima recebe a propriedade <code>initial</code> da página e usa estado para atualizar o contador.</p>
        <div className="snippet-grid">
          <CodeBlock filename="page.tsx · servidor" code={"import Counter from \"./Counter\";\n\nexport default function Page() {\n  return <Counter initial={0} />;\n}"}/>
          <CodeBlock filename="Counter.tsx · cliente" code={'"use client";\nimport { useState } from "react";\n\nexport default function Counter({ initial }) {\n  const [n, setN] = useState(initial);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}'}/>
        </div>
      </section>
      <SourceLinks links={[{label:"Next.js · App Router", href:"https://nextjs.org/docs/app"}, {label:"Next.js · Pages Router", href:"https://nextjs.org/docs/pages"}, {label:"Next.js · Server e Client Components", href:"https://nextjs.org/docs/app/getting-started/server-and-client-components"}]}/>
      <NextModule href="/" label="Voltar ao início"/>
    </article>
  );
}

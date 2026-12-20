import { ArticleIntro, CodeBlock, NextModule, SourceLinks } from "@/components/Article";
import TranspileDemo from "@/components/TranspileDemo";

export default function TranspilacaoPage() {
  return (
    <article className="shell article">
      <ArticleIntro number="01" category="Transpilação" title="De TypeScript para JavaScript" description="Veja o que acontece com os tipos quando um arquivo TypeScript é transformado em código executável."/>
      <section className="article-section">
        <h2>O que é transpilação?</h2>
        <p>TypeScript adiciona tipos ao JavaScript. O compilador verifica os tipos e pode emitir JavaScript para execução. Anotações e interfaces são removidas durante a emissão.</p>
        <p>O alvo <code>target</code> no tsconfig.json define quais recursos de JavaScript podem ser preservados ou convertidos para versões anteriores.</p>
      </section>
      <section className="article-section">
        <h2>Compare entrada e saída</h2>
        <p>Selecione um exemplo para observar a remoção dos tipos.</p>
        <TranspileDemo/>
      </section>
      <section className="article-section">
        <h2>Na linha de comando</h2>
        <CodeBlock filename="terminal" code="npx tsc exemplo.ts"/>
        <p>O comando usa o compilador TypeScript para gerar o arquivo JavaScript. Com um projeto configurado, execute <code>npx tsc</code> para usar o tsconfig.json. O Next.js possui seu próprio processo de compilação e verificação de tipos.</p>
      </section>
      <SourceLinks links={[{label:"TypeScript · The Basics", href:"https://www.typescriptlang.org/docs/handbook/2/basic-types.html"}, {label:"TypeScript · TSConfig: target", href:"https://www.typescriptlang.org/tsconfig/target.html"}]}/>
      <NextModule href="/react-vite" label="Continuar para React + Vite"/>
    </article>
  );
}

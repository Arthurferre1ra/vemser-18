import Link from "next/link";
import Icon from "./Icon";

export function ArticleIntro({ number, category, title, description }: { number: string; category: string; title: string; description: string }) {
  return (
    <div className="article-intro">
      <div className="breadcrumbs"><Link href="/">Início</Link><span>/</span><span>{category}</span></div>
      <div className="eyebrow"><span className="eyebrow-dot"/> MÓDULO {number}</div>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

export function CodeBlock({ filename, code }: { filename: string; code: string }) {
  return (
    <div className="snippet">
      <div className="snippet-header"><span className="window-dots"><i/><i/><i/></span>{filename}</div>
      <pre><code>{code}</code></pre>
    </div>
  );
}

export function SourceLinks({ links }: { links: { label: string; href: string }[] }) {
  return (
    <section className="article-section sources">
      <h2>Fontes e leitura complementar</h2>
      {links.map(({ label, href }) => <a key={href} href={href} target="_blank" rel="noreferrer">{label}<Icon name="external"/></a>)}
    </section>
  );
}

export function NextModule({ href, label }: { href: string; label: string }) {
  return <Link href={href} className="primary-button next-module">{label}<Icon name="arrow"/></Link>;
}

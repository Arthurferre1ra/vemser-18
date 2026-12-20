import Link from "next/link";
import CodeVisual from "@/components/CodeVisual";
import Icon from "@/components/Icon";
import TopicCard from "@/components/TopicCard";

const topics = [
  { number: "01", title: "Transpilação TS → JS", description: "Entenda como os tipos são removidos e o código se transforma em JavaScript.", href: "/transpilacao", icon: "code" as const, tag: "TypeScript" },
  { number: "02", title: "React com Vite", description: "Explore o React DOM, a estrutura do Vite e a navegação com React Router.", href: "/react-vite", icon: "react" as const, tag: "React" },
  { number: "03", title: "Arquitetura Next.js", description: "Conheça os roteadores e a divisão entre Server e Client Components.", href: "/nextjs", icon: "layers" as const, tag: "Next.js" },
];

export default function Home() {
  return (
    <div className="shell home-content">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot"/> GUIA DE DESENVOLVIMENTO</div>
          <h1>Do TypeScript<br/><span>ao Next.js.</span></h1>
          <p>Uma trilha prática para entender como o código se transforma e como React e Next.js organizam uma aplicação.</p>
          <div className="hero-actions">
            <Link href="/transpilacao" className="primary-button">Começar a estudar <Icon name="arrow"/></Link>
            <a href="#trilha" className="text-button"><Icon name="book"/> Explorar a trilha</a>
          </div>
        </div>
        <CodeVisual />
      </section>
      <section id="trilha" className="path-section">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-dot"/> CONTEÚDO</div><h2>Trilha de estudos</h2></div>
          <span className="section-count">3 módulos</span>
        </div>
        <div className="topic-grid">{topics.map((topic) => <TopicCard key={topic.href} {...topic}/>)}</div>
      </section>
    </div>
  );
}

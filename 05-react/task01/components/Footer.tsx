import Icon from "./Icon";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <span className="footer-brand"><Icon name="stack" /> StackLab</span>
        <span>Guia de estudos · React e Next.js</span>
      </div>
    </footer>
  );
}

export default function CodeVisual() {
  return (
    <div className="code-visual" aria-label="Diagrama da transformação de TypeScript em JavaScript">
      <div className="visual-top"><span>COMPILER OUTPUT</span><span className="visual-status"><i /> ativo</span></div>
      <div className="pipeline">
        <div className="pipeline-node ts-node"><strong>TS</strong><small>TypeScript</small></div>
        <div className="pipeline-line"><span>→</span></div>
        <div className="pipeline-node js-node"><strong>JS</strong><small>JavaScript</small></div>
      </div>
      <div className="visual-code">
        <div className="code-bar"><span className="window-dots"><i/><i/><i/></span><span>output.js</span></div>
        <div className="code-lines" aria-hidden="true">
          <div><em>01</em><span className="syntax-purple">const</span> greet = (name) =&gt; {"{"}</div>
          <div><em>02</em><span className="indent"/><span className="syntax-purple">return</span> <span className="syntax-green">`Olá, ${'{'}name{'}'}!`</span>;</div>
          <div><em>03</em>{"}"};</div>
        </div>
      </div>
    </div>
  );
}

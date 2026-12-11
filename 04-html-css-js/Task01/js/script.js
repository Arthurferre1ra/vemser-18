(() => {
  const raiz = document.documentElement;
  const escalaMinima = 0.9;
  const escalaMaxima = 1.3;
  const incremento = 0.1;
  let escalaFonte = Number.parseFloat(localStorage.getItem('vivabem-escala-fonte')) || 1;

  function atualizarEscala() {
    escalaFonte = Math.min(escalaMaxima, Math.max(escalaMinima, escalaFonte));
    raiz.style.setProperty('--escala-fonte', escalaFonte.toFixed(1));
    localStorage.setItem('vivabem-escala-fonte', escalaFonte.toFixed(1));
  }

  atualizarEscala();
  document.querySelectorAll('[data-fonte]').forEach((botao) => {
    botao.addEventListener('click', () => {
      escalaFonte += botao.dataset.fonte === 'aumentar' ? incremento : -incremento;
      atualizarEscala();
    });
  });

  const botaoContraste = document.querySelector('[data-contraste]');
  const contrasteSalvo = localStorage.getItem('vivabem-alto-contraste') === 'true';
  document.body.classList.toggle('alto-contraste', contrasteSalvo);
  if (botaoContraste) {
    botaoContraste.setAttribute('aria-pressed', String(contrasteSalvo));
    botaoContraste.addEventListener('click', () => {
      const contrasteAtivo = document.body.classList.toggle('alto-contraste');
      botaoContraste.setAttribute('aria-pressed', String(contrasteAtivo));
      localStorage.setItem('vivabem-alto-contraste', String(contrasteAtivo));
    });
  }

  const anoAtual = new Date().getFullYear();
  document.querySelectorAll('[data-ano-atual]').forEach((elemento) => {
    elemento.textContent = anoAtual;
  });

  const formulario = document.querySelector('.contact-form');
  const avisoFormulario = document.querySelector('.form-status');
  if (formulario && avisoFormulario) {
    formulario.addEventListener('submit', (evento) => {
      evento.preventDefault();
      avisoFormulario.hidden = false;
      avisoFormulario.textContent = 'Este protótipo não envia dados. Sua solicitação não foi transmitida.';
    });
  }
})();

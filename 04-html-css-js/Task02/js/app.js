const URL_API_WIKIPEDIA = "https://pt.wikipedia.org/w/api.php";
const URL_ARTIGO_WIKIPEDIA = "https://pt.wikipedia.org/wiki/";
const IDIOMA_API = document.querySelector("#idioma-wikipedia")?.value.toLowerCase() || "pt-br";
const AUTORES_CONFIGURADOS = [
  {
    tituloWiki: "Machado de Assis",
    idCartao: "autor-machado",
    idTitulo: "titulo-machado",
    idResumo: "resumo-machado",
    idImagem: "imagem-machado",
    idLink: "link-machado",
    iniciais: "MA",
  },
  {
    tituloWiki: "Fiódor Dostoiévski",
    idCartao: "autor-dostoievski",
    idTitulo: "titulo-dostoievski",
    idResumo: "resumo-dostoievski",
    idImagem: "imagem-dostoievski",
    idLink: "link-dostoievski",
    iniciais: "FD",
  },
  {
    tituloWiki: "William Shakespeare",
    idCartao: "autor-shakespeare",
    idTitulo: "titulo-shakespeare",
    idResumo: "resumo-shakespeare",
    idImagem: "imagem-shakespeare",
    idLink: "link-shakespeare",
    iniciais: "WS",
  },
];

const formularioBusca = document.querySelector("#form-busca-wikipedia");
const campoBusca = document.querySelector("#termo-busca");
const botaoBuscar = document.querySelector("#btn-buscar");
const mensagemStatus = document.querySelector("#status-busca");
const listaResultados = document.querySelector("#lista-resultados");
const totalResultados = document.querySelector("#contagem-resultados");
const botaoCarregarMais = document.querySelector("#btn-carregar-mais");
const botaoContraste = document.querySelector("#btn-contraste");

let controladorBuscaAtivo;
let identificadorBuscaAtiva = 0;
let consultaAtual = "";

function criarUrlDaApi(parametros) {
  const url = new URL(URL_API_WIKIPEDIA);
  Object.entries({
    action: "query",
    format: "json",
    formatversion: "2",
    origin: "*",
    uselang: IDIOMA_API,
    errorlang: IDIOMA_API,
    ...parametros,
  }).forEach(([chave, valor]) => url.searchParams.set(chave, valor));
  return url;
}

async function consultarApiWikipedia(parametros, sinal) {
  const respostaHttp = await fetch(criarUrlDaApi(parametros), { signal: sinal });
  if (!respostaHttp.ok) {
    throw new Error(`A Wikipédia respondeu com o código ${respostaHttp.status}.`);
  }

  const dados = await respostaHttp.json();
  if (dados.error) {
    throw new Error(dados.error.info || "A consulta à Wikipédia falhou.");
  }
  return dados;
}

function criarUrlDoArtigo(titulo) {
  return `${URL_ARTIGO_WIKIPEDIA}${encodeURIComponent(titulo.replaceAll(" ", "_"))}`;
}

function exibirFalhaNoResumo(autor) {
  const resumo = document.getElementById(autor.idResumo);
  if (resumo) {
    resumo.textContent = "Não foi possível carregar este resumo agora. O artigo continua disponível na Wikipédia.";
  }
}

async function carregarDadosDoAutor(autor) {
  const resumo = document.getElementById(autor.idResumo);
  const imagemAutor = document.getElementById(autor.idImagem);
  const tituloAutor = document.getElementById(autor.idTitulo);
  const linkArtigo = document.getElementById(autor.idLink);

  if (!resumo || !imagemAutor || !tituloAutor || !linkArtigo) return false;
  resumo.textContent = "Carregando resumo da Wikipédia…";

  try {
    const dados = await consultarApiWikipedia({
      prop: "extracts|pageimages",
      exintro: "1",
      explaintext: "1",
      exsentences: "5",
      piprop: "thumbnail",
      pithumbsize: "640",
      redirects: "1",
      titles: autor.tituloWiki,
    });
    const pagina = dados.query?.pages?.[0];

    if (!pagina || pagina.missing || !pagina.extract) {
      throw new Error("O artigo não trouxe um resumo.");
    }

    tituloAutor.textContent = pagina.title;
    resumo.textContent = pagina.extract;
    linkArtigo.href = criarUrlDoArtigo(pagina.title);
    linkArtigo.setAttribute("aria-label", `Abrir artigo sobre ${pagina.title} na Wikipédia (abre em nova aba)`);

    if (pagina.thumbnail?.source) {
      const retrato = document.createElement("img");
      retrato.src = pagina.thumbnail.source;
      retrato.alt = "";
      retrato.loading = "lazy";
      retrato.decoding = "async";
      retrato.referrerPolicy = "no-referrer";
      retrato.addEventListener("error", () => {
        imagemAutor.textContent = autor.iniciais;
      }, { once: true });
      imagemAutor.replaceChildren(retrato);
    } else {
      imagemAutor.textContent = autor.iniciais;
    }
    return true;
  } catch (erro) {
    if (erro.name !== "AbortError") {
      exibirFalhaNoResumo(autor);
    }
    return false;
  }
}

function obterTextoDoTrecho(trecho) {
  const fragmentoDocumento = new DOMParser().parseFromString(trecho, "text/html");
  return (fragmentoDocumento.body.textContent || "").replace(/\s+/g, " ").trim();
}

function renderizarResultados(resultados, acrescentar = false) {
  if (!acrescentar) listaResultados.replaceChildren();

  resultados.forEach((resultado) => {
    const itemResultado = document.createElement("li");
    itemResultado.className = "result-item";

    const tituloItem = document.createElement("h4");
    const linkArtigo = document.createElement("a");
    linkArtigo.href = criarUrlDoArtigo(resultado.title);
    linkArtigo.target = "_blank";
    linkArtigo.rel = "noopener noreferrer";
    linkArtigo.textContent = resultado.title;
    tituloItem.append(linkArtigo);
    itemResultado.append(tituloItem);

    if (resultado.snippet) {
      const trechoResultado = document.createElement("p");
      trechoResultado.textContent = obterTextoDoTrecho(resultado.snippet);
      itemResultado.append(trechoResultado);
    }

    listaResultados.append(itemResultado);
  });
}

async function buscarNaWikipedia(consulta, deslocamento = 0) {
  const consultaNormalizada = consulta.trim();
  if (!consultaNormalizada) {
    mensagemStatus.textContent = "Digite um autor, uma obra ou um assunto para iniciar a busca.";
    campoBusca.focus();
    return;
  }

  consultaAtual = consultaNormalizada;
  const identificadorBusca = ++identificadorBuscaAtiva;
  controladorBuscaAtivo?.abort();
  controladorBuscaAtivo = new AbortController();
  const acrescentar = deslocamento > 0;

  if (!acrescentar) {
    listaResultados.replaceChildren();
    totalResultados.textContent = "—";
    botaoCarregarMais.hidden = true;
  }

  mensagemStatus.textContent = acrescentar ? "Carregando mais artigos…" : "Buscando na Wikipédia…";
  botaoBuscar.disabled = true;
  botaoCarregarMais.disabled = true;

  try {
    const parametros = {
      list: "search",
      srsearch: consultaNormalizada,
      srlimit: "10",
      srprop: "snippet|timestamp|wordcount",
      utf8: "1",
    };
    if (deslocamento) parametros.sroffset = String(deslocamento);

    const dados = await consultarApiWikipedia(parametros, controladorBuscaAtivo.signal);
    if (identificadorBusca !== identificadorBuscaAtiva) return;

    const resultados = dados.query?.search || [];
    renderizarResultados(resultados, acrescentar);

    const totalEncontrado = dados.query?.searchinfo?.totalhits ?? resultados.length;
    totalResultados.textContent = new Intl.NumberFormat("pt-BR").format(totalEncontrado);

    if (resultados.length === 0 && !acrescentar) {
      mensagemStatus.textContent = `Nenhum artigo encontrado para “${consultaNormalizada}”. Tente outros termos.`;
    } else {
      const quantidadeExibida = listaResultados.children.length;
      mensagemStatus.textContent = `Exibindo ${quantidadeExibida} de ${new Intl.NumberFormat("pt-BR").format(totalEncontrado)} resultados para “${consultaNormalizada}”.`;
    }

    const proximoDeslocamento = dados.continue?.sroffset;
    botaoCarregarMais.hidden = proximoDeslocamento === undefined;
    botaoCarregarMais.dataset.proximoDeslocamento = proximoDeslocamento === undefined ? "" : String(proximoDeslocamento);
  } catch (erro) {
    if (erro.name !== "AbortError" && identificadorBusca === identificadorBuscaAtiva) {
      mensagemStatus.textContent = "Não foi possível consultar a Wikipédia agora. Verifique sua conexão e tente novamente.";
      botaoCarregarMais.hidden = true;
    }
  } finally {
    if (identificadorBusca === identificadorBuscaAtiva) {
      botaoBuscar.disabled = false;
      botaoCarregarMais.disabled = false;
    }
  }
}

function definirAltoContraste(ativar) {
  document.body.classList.toggle("alto-contraste", ativar);
  botaoContraste.setAttribute("aria-pressed", String(ativar));
  botaoContraste.textContent = ativar ? "Contraste padrão" : "Alto contraste";
  try {
    localStorage.setItem("indice-aberto-alto-contraste", String(ativar));
  } catch {
    // O modo continua funcionando mesmo quando o navegador bloqueia o armazenamento local.
  }
}

formularioBusca.addEventListener("submit", (evento) => {
  evento.preventDefault();
  buscarNaWikipedia(campoBusca.value);
});

botaoCarregarMais.addEventListener("click", () => {
  const proximoDeslocamento = Number(botaoCarregarMais.dataset.proximoDeslocamento);
  if (consultaAtual && Number.isInteger(proximoDeslocamento)) {
    buscarNaWikipedia(consultaAtual, proximoDeslocamento);
  }
});

document.querySelectorAll("[data-termo-busca]").forEach((sugestao) => {
  sugestao.addEventListener("click", () => {
    const consulta = sugestao.dataset.termoBusca;
    campoBusca.value = consulta;
    buscarNaWikipedia(consulta);
  });
});

botaoContraste.addEventListener("click", () => {
  definirAltoContraste(!document.body.classList.contains("alto-contraste"));
});

try {
  definirAltoContraste(localStorage.getItem("indice-aberto-alto-contraste") === "true");
} catch {
  definirAltoContraste(false);
}

Promise.allSettled(AUTORES_CONFIGURADOS.map(carregarDadosDoAutor)).then((resultadosDosAutores) => {
  const resumosCarregados = resultadosDosAutores.filter(
    (resultado) => resultado.status === "fulfilled" && resultado.value,
  ).length;
  if (
    resumosCarregados === AUTORES_CONFIGURADOS.length
    && mensagemStatus.textContent.startsWith("Carregando os dados dos autores")
  ) {
    mensagemStatus.textContent = "Os resumos dos autores foram carregados. Faça uma busca para ver outros artigos.";
  }
});

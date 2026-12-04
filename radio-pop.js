const FAIXAS_RADIO_POP = [
  { titulo: "Faixa 01", arquivo: "faixa-01.mp3" },
  { titulo: "Faixa 02", arquivo: "faixa-02.mp3" },
  { titulo: "Faixa 03", arquivo: "faixa-03.mp3" },
  { titulo: "Faixa 04", arquivo: "faixa-04.mp3" },
  { titulo: "Faixa 05", arquivo: "faixa-05.mp3" },
  { titulo: "Faixa 06", arquivo: "faixa-06.mp3" },
  { titulo: "Faixa 07", arquivo: "faixa-07.mp3" },
  { titulo: "Faixa 08", arquivo: "faixa-08.mp3" },
  { titulo: "Faixa 09", arquivo: "faixa-09.mp3" },
  { titulo: "Faixa 10", arquivo: "faixa-10.mp3" },
  { titulo: "Faixa 11", arquivo: "faixa-11.mp3" },
  { titulo: "Faixa 12", arquivo: "faixa-12.mp3" },
  { titulo: "Faixa 13", arquivo: "faixa-13.mp3" },
  { titulo: "Faixa 14", arquivo: "faixa-14.mp3" },
  { titulo: "Faixa 15", arquivo: "faixa-15.mp3" },
  { titulo: "Faixa 16", arquivo: "faixa-16.mp3" },
  { titulo: "Faixa 17", arquivo: "faixa-17.mp3" },
  { titulo: "Faixa 18", arquivo: "faixa-18.mp3" },
  { titulo: "Faixa 19", arquivo: "faixa-19.mp3" },
  { titulo: "Faixa 20", arquivo: "faixa-20.mp3" }
];

let indiceRadioAtual = 0;
let radioEmModoIntercalado = true;
let filaAleatoriaRadio = [];
const VOLUME_RADIO_POP = 0.28;
let siteEncerradoOuOculto = false;

function embaralharIndicesRadio(excluirIdx = -1) {
  const pool = FAIXAS_RADIO_POP.map((_, i) => i).filter(i => i !== excluirIdx);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  filaAleatoriaRadio = pool;
}

function atualizarEstadoVisualRadio() {
  const audio = document.getElementById("audio-radio-pop");
  const widget = document.getElementById("radio-pop-widget");
  const nomeEl = document.getElementById("radio-faixa-atual");
  const btnPlay = document.getElementById("btn-radio-play");
  if (!audio || !widget || !nomeEl || !btnPlay) return;

  const faixa = FAIXAS_RADIO_POP[indiceRadioAtual] || FAIXAS_RADIO_POP[0];
  nomeEl.textContent = faixa.titulo;

  const estaTocando = !audio.paused && !audio.ended;
  widget.classList.toggle("tocando", estaTocando);
  btnPlay.textContent = estaTocando ? "❚❚" : "▶";
}

function carregarFaixaRadio(idx, autoplay = false) {
  const audio = document.getElementById("audio-radio-pop");
  if (!audio) return;
  indiceRadioAtual = ((idx % FAIXAS_RADIO_POP.length) + FAIXAS_RADIO_POP.length) % FAIXAS_RADIO_POP.length;
  const faixa = FAIXAS_RADIO_POP[indiceRadioAtual];
  audio.loop = false;
  audio.src = faixa.arquivo;
  audio.volume = VOLUME_RADIO_POP;
  atualizarEstadoVisualRadio();
  if (autoplay && !siteEncerradoOuOculto) {
    audio.play().then(atualizarEstadoVisualRadio).catch(atualizarEstadoVisualRadio);
  }
}

function alternarPlayRadio() {
  const audio = document.getElementById("audio-radio-pop");
  if (!audio) return;
  siteEncerradoOuOculto = false;
  audio.loop = false;
  audio.volume = VOLUME_RADIO_POP;
  if (!audio.getAttribute("src")) {
    carregarFaixaRadio(indiceRadioAtual, true);
    return;
  }
  if (audio.paused) {
    audio.play().then(atualizarEstadoVisualRadio).catch(atualizarEstadoVisualRadio);
  } else {
    audio.pause();
    atualizarEstadoVisualRadio();
  }
}

function proximaFaixaRadio(forcarPlay = false) {
  const audio = document.getElementById("audio-radio-pop");
  const deveTocar = (forcarPlay || (audio && !audio.paused)) && !siteEncerradoOuOculto;
  let proximoIdx = indiceRadioAtual + 1;
  if (radioEmModoIntercalado) {
    if (filaAleatoriaRadio.length === 0) {
      embaralharIndicesRadio(indiceRadioAtual);
    }
    proximoIdx = filaAleatoriaRadio.shift();
  }
  carregarFaixaRadio(proximoIdx, deveTocar);
}

function pararRadioAoSair(zerarTempo = true) {
  const audio = document.getElementById("audio-radio-pop");
  if (!audio) return;
  siteEncerradoOuOculto = true;
  try {
    audio.pause();
    if (zerarTempo) {
      audio.currentTime = 0;
    }
  } catch (_) {}
  atualizarEstadoVisualRadio();
}

function tentarAutoplayInicial() {
  const audio = document.getElementById("audio-radio-pop");
  if (!audio || siteEncerradoOuOculto) return;
  audio.volume = VOLUME_RADIO_POP;
  audio.play().then(() => {
    atualizarEstadoVisualRadio();
  }).catch(() => {
    atualizarEstadoVisualRadio();
    const desbloquearNoPrimeiroGesto = () => {
      if (siteEncerradoOuOculto) return;
      const a = document.getElementById("audio-radio-pop");
      if (a && a.paused) {
        a.volume = VOLUME_RADIO_POP;
        a.play().then(atualizarEstadoVisualRadio).catch(atualizarEstadoVisualRadio);
      }
      document.removeEventListener("pointerdown", desbloquearNoPrimeiroGesto);
      document.removeEventListener("keydown", desbloquearNoPrimeiroGesto);
      document.removeEventListener("touchstart", desbloquearNoPrimeiroGesto);
    };
    document.addEventListener("pointerdown", desbloquearNoPrimeiroGesto, { once: true });
    document.addEventListener("keydown", desbloquearNoPrimeiroGesto, { once: true });
    document.addEventListener("touchstart", desbloquearNoPrimeiroGesto, { once: true });
  });
}

function inicializarRadioPop() {
  const audio = document.getElementById("audio-radio-pop");
  if (!audio) return;
  siteEncerradoOuOculto = false;
  audio.loop = false;
  audio.volume = VOLUME_RADIO_POP;
  embaralharIndicesRadio(-1);
  indiceRadioAtual = radioEmModoIntercalado && filaAleatoriaRadio.length > 0
    ? filaAleatoriaRadio.shift()
    : 0;
  carregarFaixaRadio(indiceRadioAtual, false);

  audio.addEventListener("play", () => {
    audio.loop = false;
    audio.volume = VOLUME_RADIO_POP;
    atualizarEstadoVisualRadio();
  });
  audio.addEventListener("pause", atualizarEstadoVisualRadio);
  audio.addEventListener("ended", () => proximaFaixaRadio(true));
  audio.addEventListener("error", atualizarEstadoVisualRadio);

  tentarAutoplayInicial();

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      siteEncerradoOuOculto = false;
      atualizarEstadoVisualRadio();
    }
  });

  window.addEventListener("pagehide", () => pararRadioAoSair(true));
  window.addEventListener("beforeunload", () => pararRadioAoSair(true));
  window.addEventListener("unload", () => pararRadioAoSair(true));
}

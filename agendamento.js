let horarioSelecionado = "";
let ultimoReciboTexto = "";
let ultimoResumoConfirmadoObj = null;
let mensagemWhatsappPosPixPronta = "";
let intervaloPixTimer = null;
let intervaloPollingPix = null;
let pagamentoJaConfirmado = false;
let reciboJaBaixado = false;
let atendimentoJaFinalizado = false;

const AVISO_DURACAO_PROXIMO_AGENDAMENTO =
  "Cabelos com duração que excedem o horário do próximo agendamento (incluindo intervalo) não ficarão disponíveis.";

function garantirElementoAvisoDuracao() {
  const obsEl = document.getElementById("obs-do-dia");
  if (!obsEl || !obsEl.parentNode) return null;

  let avisoDurEl = document.getElementById("aviso-duracao-agenda");
  if (!avisoDurEl) {
    avisoDurEl = document.createElement("div");
    avisoDurEl.id = "aviso-duracao-agenda";
    avisoDurEl.style.marginTop = "6px";
    avisoDurEl.style.fontSize = "0.84rem";
    avisoDurEl.style.lineHeight = "1.35";
    avisoDurEl.style.color = "var(--muted, #b8b8c2)";
    obsEl.insertAdjacentElement("afterend", avisoDurEl);
  }
  avisoDurEl.textContent = AVISO_DURACAO_PROXIMO_AGENDAMENTO;
  return avisoDurEl;
}

function atualizarLayoutPixRecibo() {
  const wrap = document.getElementById("pix-recibo-lado-a-lado");
  const qrBox = document.getElementById("qr-pagamento-box");
  const recBox = document.getElementById("recibo-box");
  if (!wrap || !qrBox || !recBox) return;
  const qrVisivel = qrBox.classList.contains("show");
  const recVisivel = recBox.classList.contains("show");
  wrap.classList.toggle("duplo-ativo", qrVisivel && recVisivel);
}

function tocarAlertaSonoroAgenda() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const agora = ctx.currentTime;
    const notas = [587.33, 783.99, 1046.5];
    notas.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, agora + idx * 0.14);
      gain.gain.setValueAtTime(0.001, agora + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.22, agora + idx * 0.14 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, agora + idx * 0.14 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(agora + idx * 0.14);
      osc.stop(agora + idx * 0.14 + 0.36);
    });
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 1200);
  } catch (_) {}
}

function extrairFaixaTamanho(opcaoCabeloTexto) {
  const txt = String(opcaoCabeloTexto || "").toLowerCase();
  if (txt.includes("curto")) return "Curto";
  if (txt.includes("médio") || txt.includes("medio")) return "Médio";
  if (txt.includes("longo")) return "Longo";
  return opcaoCabeloTexto || "Padrão";
}

function calcularInfoTerminoPrevisto(horaInicioStr, duracaoMin) {
  const iniMin = horaParaMin(horaInicioStr);
  const dur = Number(duracaoMin || 0);
  if (iniMin === null || !Number.isFinite(dur) || dur <= 0) {
    return {
      horaTermino: "A combinar",
      passaMeiaNoite: false,
      avisoMadrugada: ""
    };
  }
  const totalMinDesdeZero = iniMin + dur;
  const horaTermino = minParaHora(totalMinDesdeZero);
  const passaMeiaNoite = totalMinDesdeZero >= 1440;
  const avisoMadrugada = passaMeiaNoite
    ? `Atenção: previsão de término após a meia-noite (às ${horaTermino} da madrugada).`
    : "";

  return {
    horaTermino,
    passaMeiaNoite,
    avisoMadrugada
  };
}

function montarReciboWhatsappConfirmado(r) {
  const restante = Math.max(0, Number(r.valorTotal || 0) - Number(r.valorSinal || 0));
  const faixaTamanho = extrairFaixaTamanho(r.opcaoCabelo || r.servico);
  const infoTerm = calcularInfoTerminoPrevisto(r.horaInicio, r.duracaoMin);
  const horaTermFmt = r.horaTermino || infoTerm.horaTermino;
  const avisoTerm = r.avisoMadrugada || infoTerm.avisoMadrugada;
  const termoTamanhoResumo = r.termosAceitos && r.termosAceitos.alteracaoTamanhoEDivisoes
    ? "Aceito (alteração de tamanho e divisões até 90 / acréscimo se exceder)"
    : "Não informado";
  const termoSinalResumo = r.termosAceitos && r.termosAceitos.sinal50ECancelamento48h
    ? "Aceito (sinal de 50% e cancelamento em até 48h)"
    : "Não informado";

  const linhas = [
    "RECIBO / RESUMO DO PEDIDO — PIX CONFIRMADO",
    `Pix confirmado com sucesso (ID: ${r.paymentId})`,
    `Nome: ${r.cliente}`,
    `WhatsApp: ${r.telefone}`,
    `Tipo do cabelo: ${r.servico}`,
    `Tamanho do cabelo: ${faixaTamanho}${r.opcaoCabelo ? ` (${r.opcaoCabelo})` : ""}`,
    r.preferencia ? `Preferência / Cor: ${r.preferencia}` : null,
    `Data e horário: ${formatarDataBr(r.data)} às ${r.horaInicio}${horaTermFmt ? ` (término previsto ${horaTermFmt})` : ""}`,
    avisoTerm ? `Aviso de término: ${avisoTerm}` : null,
    `Valor do sinal (50%): ${formatarMoeda(r.valorSinal)}`,
    `Valor total do serviço: ${formatarMoeda(r.valorTotal)}`,
    `Valor restante no dia: ${formatarMoeda(restante)}`,
    `Termo 1 (Tamanho e divisões): ${termoTamanhoResumo}`,
    `Termo 2 (Sinal 50% e 48h): ${termoSinalResumo}`
  ].filter(Boolean);
  return linhas.join("\n");
}

function exibirBlocoPosPixConfirmado(r) {
  const box = document.getElementById("pos-pix-fluxo-box");
  const areaWpp = document.getElementById("area-aviso-wpp-pos-pix");
  if (!box) return;
  mensagemWhatsappPosPixPronta = montarReciboWhatsappConfirmado(r);
  atendimentoJaFinalizado = false;
  if (areaWpp) {
    areaWpp.classList.remove("show");
  }
  box.style.display = "";
  box.querySelectorAll("button").forEach(btn => {
    btn.disabled = false;
    btn.style.opacity = "";
    btn.style.pointerEvents = "";
  });
  box.classList.add("show");
}

function resetarAgendaCompleta() {
  pararTimersPix();
  ultimoReciboTexto = "";
  ultimoResumoConfirmadoObj = null;
  mensagemWhatsappPosPixPronta = "";
  pagamentoJaConfirmado = false;
  reciboJaBaixado = false;
  atendimentoJaFinalizado = false;
  horarioSelecionado = "";

  const qrBox = document.getElementById("qr-pagamento-box");
  const qrVisual = document.getElementById("qr-visual");
  const copiaColaInput = document.getElementById("pix-copia-cola");
  const recBox = document.getElementById("recibo-box");
  const recConteudo = document.getElementById("recibo-conteudo");
  const posPixBox = document.getElementById("pos-pix-fluxo-box");
  const areaWpp = document.getElementById("area-aviso-wpp-pos-pix");
  const statusEl = document.getElementById("status-agendamento");

  if (qrBox) qrBox.classList.remove("show");
  if (qrVisual) qrVisual.textContent = "";
  if (copiaColaInput) copiaColaInput.value = "";
  if (recBox) recBox.classList.remove("show");
  if (recConteudo) recConteudo.textContent = "";
  if (posPixBox) {
    posPixBox.classList.remove("show");
    posPixBox.style.display = "";
    posPixBox.querySelectorAll("button").forEach(btn => {
      btn.disabled = false;
      btn.style.opacity = "";
      btn.style.pointerEvents = "";
    });
  }
  if (areaWpp) areaWpp.classList.remove("show");
  if (statusEl) {
    statusEl.className = "status-msg";
    statusEl.textContent = "";
  }

  if (recBox) {
    recBox.querySelectorAll("button").forEach(btn => {
      btn.disabled = false;
      btn.style.opacity = "";
      btn.style.pointerEvents = "";
    });
  }

  ["cli-nome", "cli-cpf", "cli-tel", "cli-end", "cli-pref"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });

  const chk1 = document.getElementById("aceite-tamanho-cabelo");
  const chk2 = document.getElementById("aceite-sinal-50");
  if (chk1) chk1.checked = false;
  if (chk2) chk2.checked = false;

  atualizarLayoutPixRecibo();
  if (typeof atualizarResumoEHorarios === "function") {
    atualizarResumoEHorarios();
  }
}

function limparCadastroEpixMantendoRecibo() {
  const qrBox = document.getElementById("qr-pagamento-box");
  const qrVisual = document.getElementById("qr-visual");
  const copiaColaInput = document.getElementById("pix-copia-cola");
  const posPixBox = document.getElementById("pos-pix-fluxo-box");

  if (qrBox) qrBox.classList.remove("show");
  if (qrVisual) qrVisual.textContent = "";
  if (copiaColaInput) copiaColaInput.value = "";

  if (posPixBox) {
    posPixBox.classList.remove("show");
    posPixBox.style.display = "none";
    posPixBox.querySelectorAll("button").forEach(btn => {
      btn.disabled = true;
      btn.style.opacity = "0.5";
      btn.style.pointerEvents = "none";
    });
  }

  ["cli-nome", "cli-cpf", "cli-tel", "cli-end", "cli-pref"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });

  const chk1 = document.getElementById("aceite-tamanho-cabelo");
  const chk2 = document.getElementById("aceite-sinal-50");
  if (chk1) chk1.checked = false;
  if (chk2) chk2.checked = false;

  horarioSelecionado = "";
  atualizarLayoutPixRecibo();
}

function executarAcaoFinalizarWhatsapp() {
  if (atendimentoJaFinalizado) return;
  const texto = mensagemWhatsappPosPixPronta || (ultimoResumoConfirmadoObj ? montarReciboWhatsappConfirmado(ultimoResumoConfirmadoObj) : "");
  if (!texto) return;

  atendimentoJaFinalizado = true;
  limparCadastroEpixMantendoRecibo();
  window.open(`https://wa.me/${WHATSAPP_TABATA}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");

  if (reciboJaBaixado) {
    setTimeout(() => {
      resetarAgendaCompleta();
    }, 250);
  }
}

function finalizarAtendimentoPixConfirmado() {
  executarAcaoFinalizarWhatsapp();
}

function avisarAgendamentoNoWhatsAppPosPix() {
  executarAcaoFinalizarWhatsapp();
}

function normalizarDigitos(v) {
  return String(v || "").replace(/\D+/g, "").trim();
}

function normalizarNomeCliente(v) {
  return String(v || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function encontrarClienteDuplicado(listaClientes, novoCliente) {
  if (!Array.isArray(listaClientes) || listaClientes.length === 0) return null;
  const cpfNovo = normalizarDigitos(novoCliente.cpf);
  const telNovo = normalizarDigitos(novoCliente.telefone);
  const nomeNovo = normalizarNomeCliente(novoCliente.nome);

  for (const c of listaClientes) {
    if (!c || typeof c !== "object") continue;
    const cpfExist = normalizarDigitos(c.cpf || c.documento || "");
    const telExist = normalizarDigitos(c.telefone || c.whatsapp || c.celular || c.fone || "");
    const nomeExist = normalizarNomeCliente(c.nome || c.nome_completo || c.cliente || "");

    if (cpfNovo) {
      if (cpfExist && cpfNovo === cpfExist) return c;
      continue;
    }

    if (telNovo && telExist && telNovo === telExist) return c;
    if (!telNovo && nomeNovo && nomeExist && nomeNovo === nomeExist) return c;
  }
  return null;
}

async function sincronizarClienteSilenciosoPosPix(registro, estadoAtualObj) {
  try {
    const cpfLimpo = normalizarDigitos(registro.cpf);
    const telLimpo = normalizarDigitos(registro.telefone);
    const nomeLimpo = String(registro.cliente || "").replace(/\s+/g, " ").trim();
    const cpfValor = String(registro.cpf || cpfLimpo || "").trim();
    const telValor = String(registro.telefone || telLimpo || "").trim();
    const endLimpo = String(registro.endereco || "").trim();
    const prefLimpa = String(registro.preferencia || "").trim();

    if (!nomeLimpo && !cpfLimpo && !telLimpo) return;

    const baseEstado = estadoAtualObj && typeof estadoAtualObj === "object"
      ? { ...estadoAtualObj }
      : (estadoSite.dadosConsolidados && typeof estadoSite.dadosConsolidados === "object"
        ? { ...estadoSite.dadosConsolidados }
        : {});

    const listaEstado = Array.isArray(baseEstado.clientes) ? [...baseEstado.clientes] : [];
    const duplicadoEstado = encontrarClienteDuplicado(listaEstado, {
      nome: nomeLimpo,
      cpf: cpfLimpo || registro.cpf,
      telefone: telLimpo || registro.telefone
    });

    const agoraIso = new Date().toISOString();
    if (!duplicadoEstado) {
      listaEstado.push({
        nome: nomeLimpo,
        cpf: cpfValor,
        telefone: telValor,
        endereco: endLimpo,
        preferencia: prefLimpa,
        criadoEm: agoraIso,
        atualizadoEm: agoraIso
      });
    }

    baseEstado.clientes = listaEstado;
    estadoSite.dadosConsolidados = baseEstado;

    await sbFetch("agenda_estado?id=eq.principal", {
      method: "PATCH",
      body: JSON.stringify({ dados: baseEstado })
    }).catch(() => null);

    const rows = await sbFetch("agenda_clientes?select=*").catch(() => null);
    if (!Array.isArray(rows)) return;

    const existente = encontrarClienteDuplicado(rows, {
      nome: nomeLimpo,
      cpf: cpfLimpo || registro.cpf,
      telefone: telLimpo || registro.telefone
    });

    if (!existente) {
      const payloadNovo = {
        nome: nomeLimpo,
        cpf: cpfValor,
        telefone: telValor,
        endereco: endLimpo,
        preferencia: prefLimpa
      };
      await sbFetch("agenda_clientes", {
        method: "POST",
        headers: { "Prefer": "return=representation" },
        body: JSON.stringify(payloadNovo)
      }).catch(() => null);
    }
  } catch (_) {}
}

function obterDataMinimaIso() {
  const dt = new Date();
  dt.setHours(0, 0, 0, 0);
  dt.setDate(dt.getDate() + DIAS_ANTECEDENCIA_MIN);
  const yyyy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, "0");
  const dd = String(dt.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function aplicarLimiteMinimoData() {
  const inp = document.getElementById("inp-data");
  if (!inp) return;
  const minIso = obterDataMinimaIso();
  inp.min = minIso;
  if (!inp.value || inp.value < minIso) {
    inp.value = minIso;
  }
}

function obterDetalheSelecaoServico(srv, tamanho, jumbo) {
  if (srv.modoEspecial === "faux_locks") {
    if (tamanho === "longo") {
      return {
        descricaoOpcao: "Tamanho Expandido (Com Jumbo)",
        duracaoMin: srv.jumboLongoMin || 360,
        valorTotal: srv.precoJumboLongo || 360
      };
    }
    return {
      descricaoOpcao: "Tamanho Médio (Própria Fibra)",
      duracaoMin: srv.medioMin || 360,
      valorTotal: srv.precoMedio || 340
    };
  }

  if (srv.tamanhoUnico) {
    const nomeLower = srv.nome.toLowerCase();
    if (nomeLower === "lateral") {
      return {
        descricaoOpcao: "Tamanho Único • Sem Jumbo",
        duracaoMin: srv.curtoMin || 40,
        valorTotal: srv.precoCurto || 30
      };
    }
    const rotuloDesenhado = nomeLower === "tiara" ? "Desenhado" : "Desenhada";
    if (tamanho === "medio" || tamanho === "longo") {
      return {
        descricaoOpcao: `${rotuloDesenhado} (Tamanho Único • Sem Jumbo)`,
        duracaoMin: srv.medioMin || 90,
        valorTotal: srv.precoMedio || 50
      };
    }
    return {
      descricaoOpcao: "Simples (Tamanho Único • Sem Jumbo)",
      duracaoMin: srv.curtoMin || 40,
      valorTotal: srv.precoCurto || 30
    };
  }

  const usaJumbo = srv.apenasJumbo || (!srv.semJumboObrigatorio && jumbo === "com_jumbo");
  const rotuloTam = tamanho === "curto" ? "Curto" : tamanho === "longo" ? "Longo" : "Médio";
  const rotuloJumbo = srv.apenasJumbo
    ? "Somente C/ Jumbo"
    : (srv.semJumboObrigatorio ? "Sem Jumbo" : (usaJumbo ? "Com Jumbo" : "Sem Jumbo"));

  let duracaoMin = srv.medioMin || 180;
  let valorTotal = srv.precoMedio || 0;

  if (usaJumbo) {
    if (tamanho === "curto") {
      duracaoMin = srv.jumboCurtoMin ?? srv.curtoMin;
      valorTotal = srv.precoJumboCurto ?? srv.precoCurto;
    } else if (tamanho === "longo") {
      duracaoMin = srv.jumboLongoMin ?? srv.longoMin;
      valorTotal = srv.precoJumboLongo ?? srv.precoLongo;
    } else {
      duracaoMin = srv.jumboMedioMin ?? srv.medioMin;
      valorTotal = srv.precoJumboMedio ?? srv.precoMedio;
    }
  } else {
    if (tamanho === "curto") {
      duracaoMin = srv.curtoMin;
      valorTotal = srv.precoCurto;
    } else if (tamanho === "longo") {
      duracaoMin = srv.longoMin;
      valorTotal = srv.precoLongo;
    } else {
      duracaoMin = srv.medioMin;
      valorTotal = srv.precoMedio;
    }
  }

  return {
    descricaoOpcao: `${rotuloTam} • ${rotuloJumbo}`,
    duracaoMin,
    valorTotal
  };
}

function calcularCalculoAtual() {
  const srv = obterServicoSelecionado();
  const tamanho = document.getElementById("sel-tamanho").value;
  const jumbo = document.getElementById("sel-jumbo").value;
  const detalhe = obterDetalheSelecaoServico(srv, tamanho, jumbo);
  const valorTotal = Number(detalhe.valorTotal || 0);
  const valorSinal = Number((valorTotal * 0.5).toFixed(2));
  const rotuloGenero = srv.genero === "masculino" ? "Masculino" : "Feminino";

  return {
    srv,
    nomeServicoCompleto: `${srv.nome} (${rotuloGenero})`,
    opcaoCabelo: detalhe.descricaoOpcao,
    duracaoMin: Number(detalhe.duracaoMin || 120),
    valorTotal,
    valorSinal
  };
}

function minParaHora(min) {
  const m = ((Number(min) || 0) % 1440 + 1440) % 1440;
  const h = Math.floor(m / 60);
  const minRest = m % 60;
  return `${String(h).padStart(2, "0")}:${String(minRest).padStart(2, "0")}`;
}

function obterDataAnteriorIso(dataIso) {
  const partes = String(dataIso || "").split("-").map(Number);
  if (partes.length !== 3 || partes.some(isNaN)) return "";
  const dt = new Date(partes[0], partes[1] - 1, partes[2]);
  dt.setDate(dt.getDate() - 1);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
}

function calcularIntervaloBloqueioDia(ag, ehDiaPosteriorVirada = false) {
  const agIniRaw = horaParaMin(ag.horaInicio);
  if (agIniRaw === null) return null;

  const agDur = Number(ag.duracaoMin || 120);
  const agFolga = Number(ag.folgaMin ?? 60);
  const agFimRaw = horaParaMin(ag.horaTermino);

  const iniMin = agIniRaw;
  let fimMin;

  if (agFimRaw !== null && agFimRaw > agIniRaw) {
    fimMin = agFimRaw;
  } else {
    fimMin = agIniRaw + Math.max(30, agDur);
  }

  if (!ehDiaPosteriorVirada) {
    return {
      inicio: iniMin,
      fim: fimMin + agFolga
    };
  }

  const fimAbsoluto = fimMin <= iniMin ? fimMin + 1440 : fimMin;
  if (fimAbsoluto <= 1440) return null;

  const minMadrugada = fimAbsoluto - 1440;
  const minMadrugadaEfetivo = Math.min(minMadrugada, 4 * 60);
  const descansoMadrugadaMin = 6 * 60;

  return {
    inicio: 0,
    fim: minMadrugadaEfetivo + descansoMadrugadaMin
  };
}

function gerarSlotsDisponiveis(dataIso, duracaoMin) {
  if (!dataIso) return { slots: [], motivo: "Selecione uma data." };

  if (dataIso < obterDataMinimaIso()) {
    return {
      slots: [],
      motivo: "Agendamentos online são liberados a partir de 2 dias à frente. Para hoje ou amanhã, chame no WhatsApp."
    };
  }

  const infoDia = estadoSite.dias[dataIso] || {};
  if (infoDia.fechadoManual) {
    return { slots: [], motivo: "Dia fechado manualmente na agenda." };
  }

  const agsDia = estadoSite.agendamentos.filter(a => a.data === dataIso);
  if (agsDia.some(a => a.bloqueioDia)) {
    return { slots: [], motivo: "Dia bloqueado na agenda." };
  }

  const dataAnterior = obterDataAnteriorIso(dataIso);
  const agsDiaAnterior = dataAnterior
    ? estadoSite.agendamentos.filter(a => a.data === dataAnterior && !a.bloqueioDia)
    : [];

  const intervalosOcupados = [];
  for (const ag of agsDia) {
    const iv = calcularIntervaloBloqueioDia(ag, false);
    if (iv) intervalosOcupados.push(iv);
  }
  for (const agAnt of agsDiaAnterior) {
    const ivAnt = calcularIntervaloBloqueioDia(agAnt, true);
    if (ivAnt) intervalosOcupados.push(ivAnt);
  }

  const inicioExpediente = 8 * 60;
  const ultimoInicioPermitido = 18 * 60;
  const passo = 30;
  const durValida = Math.max(30, Number(duracaoMin || 120));
  const slots = [];

  for (let inicio = inicioExpediente; inicio <= ultimoInicioPermitido; inicio += passo) {
    const termino = inicio + durValida;
    const meuFimComFolga = termino + 60;
    const conflito = intervalosOcupados.some(iv => inicio < iv.fim && meuFimComFolga > iv.inicio);
    if (!conflito) {
      slots.push(minParaHora(inicio));
    }
  }

  if (!slots.length) {
    return { slots: [], motivo: "Sem horários livres neste dia." };
  }
  return { slots, motivo: "" };
}

function atualizarResumoEHorarios() {
  aplicarLimiteMinimoData();
  const calc = calcularCalculoAtual();
  const dataIso = document.getElementById("inp-data").value;
  const obsEl = document.getElementById("obs-do-dia");
  const boxHorarios = document.getElementById("lista-horarios");

  document.getElementById("res-duracao").textContent = formatarDuracaoTexto(calc.duracaoMin);
  document.getElementById("res-total").textContent = formatarMoeda(calc.valorTotal);
  document.getElementById("res-sinal").textContent = formatarMoeda(calc.valorSinal);

  obsEl.textContent = "";
  garantirElementoAvisoDuracao();

  const { slots, motivo } = gerarSlotsDisponiveis(dataIso, calc.duracaoMin);
  if (!slots.length) {
    horarioSelecionado = "";
    boxHorarios.innerHTML = `<span style="color:var(--muted);font-size:0.88rem;">${motivo}</span>`;
    return;
  }

  if (!slots.includes(horarioSelecionado)) {
    horarioSelecionado = slots[0];
  }

  boxHorarios.innerHTML = slots.map(h => `
    <button type="button" class="slot-btn ${h === horarioSelecionado ? "selected" : ""}" onclick="selecionarHorario('${h}')">
      ${h}
    </button>
  `).join("");

  atualizarAvisoTerminoNaTela(calc.duracaoMin);
}

function atualizarAvisoTerminoNaTela(duracaoMin) {
  const obsEl = document.getElementById("obs-do-dia");
  garantirElementoAvisoDuracao();
  if (!obsEl) return;
  const infoTerm = calcularInfoTerminoPrevisto(horarioSelecionado, duracaoMin);
  if (infoTerm.passaMeiaNoite && infoTerm.avisoMadrugada) {
    obsEl.textContent = infoTerm.avisoMadrugada;
  } else {
    obsEl.textContent = "";
  }
}

function selecionarHorario(h) {
  horarioSelecionado = h;
  document.querySelectorAll(".slot-btn").forEach(btn => {
    btn.classList.toggle("selected", btn.textContent.trim() === h);
  });
  const calc = calcularCalculoAtual();
  atualizarAvisoTerminoNaTela(calc.duracaoMin);
}

function mostrarStatus(msg, tipo = "ok") {
  const el = document.getElementById("status-agendamento");
  el.className = `status-msg ${tipo}`;
  el.textContent = msg;
}

function validarFormulario(exigirHorario = true) {
  const nome = document.getElementById("cli-nome").value.trim();
  const cpf = document.getElementById("cli-cpf").value.trim();
  const tel = document.getElementById("cli-tel").value.trim();
  const end = document.getElementById("cli-end").value.trim();
  const pref = document.getElementById("cli-pref").value.trim();
  const dataIso = document.getElementById("inp-data").value;
  const aceitouTamanho = document.getElementById("aceite-tamanho-cabelo").checked;
  const aceitouSinal = document.getElementById("aceite-sinal-50").checked;

  if (!nome) return { ok: false, msg: "Preencha seu nome completo." };
  if (!tel) return { ok: false, msg: "Preencha seu telefone / WhatsApp." };
  if (!dataIso) return { ok: false, msg: "Escolha o dia do atendimento." };
  if (dataIso < obterDataMinimaIso()) {
    return {
      ok: false,
      msg: "Para agendar pelo site, escolha uma data a partir de 2 dias à frente. Para hoje ou amanhã, chame no WhatsApp."
    };
  }
  if (exigirHorario && !horarioSelecionado) {
    return { ok: false, msg: "Escolha um horário disponível." };
  }
  if (!aceitouTamanho) {
    return {
      ok: false,
      msg: "Marque a confirmação sobre possível acréscimo em caso de alteração do tamanho do cabelo ou mais de 90 divisões para prosseguir."
    };
  }
  if (!aceitouSinal) {
    return {
      ok: false,
      msg: "Marque a confirmação sobre o sinal de 50% e o prazo de cancelamento em até 48 horas para prosseguir."
    };
  }

  return {
    ok: true,
    nome,
    cpf,
    tel,
    end,
    pref,
    dataIso,
    termosAceitos: {
      alteracaoTamanhoEDivisoes: true,
      sinal50ECancelamento48h: true
    }
  };
}

function montarRecibo(r) {
  const restante = Math.max(0, Number(r.valorTotal || 0) - Number(r.valorSinal || 0));
  const infoTerm = calcularInfoTerminoPrevisto(r.horaInicio, r.duracaoMin);
  const horaTermFmt = r.horaTermino || infoTerm.horaTermino;
  const avisoTerm = r.avisoMadrugada || infoTerm.avisoMadrugada;
  const termo1Txt = r.termosAceitos && r.termosAceitos.alteracaoTamanhoEDivisoes
    ? "Aceito (alteração de tamanho e divisões até 90 / acréscimo se exceder)"
    : "Aceito";
  const termo2Txt = r.termosAceitos && r.termosAceitos.sinal50ECancelamento48h
    ? "Aceito (sinal de 50% e cancelamento em até 48h)"
    : "Aceito";

  return [
    "TABATA A TRANCISTA — COMPROVANTE DE AGENDAMENTO",
    `Código: ${r.id}`,
    `Status: ${r.status || "Confirmado"}`,
    `Cliente: ${r.cliente}`,
    `Telefone: ${r.telefone}`,
    r.cpf ? `CPF: ${r.cpf}` : null,
    r.endereco ? `Endereço: ${r.endereco}` : null,
    `Serviço: ${r.servico} (${r.opcaoCabelo})`,
    r.preferencia ? `Preferência/Jumbo: ${r.preferencia}` : null,
    `Data: ${formatarDataBr(r.data)}`,
    `Horário: ${r.horaInicio} às ${horaTermFmt} (inclui 1h de intervalo pós-serviço)`,
    avisoTerm ? `Aviso: ${avisoTerm}` : null,
    `Valor total: ${formatarMoeda(r.valorTotal)}`,
    `Sinal pago (50%): ${formatarMoeda(r.valorSinal)}`,
    `Restante no dia: ${formatarMoeda(restante)}`,
    `Titular Pix: ${TITULAR_PIX_NOME}`,
    `Termo 1 (Tamanho e divisões): ${termo1Txt}`,
    `Termo 2 (Sinal 50% e 48h): ${termo2Txt}`,
    r.paymentId ? `ID Pagamento Pix: ${r.paymentId}` : null
  ].filter(Boolean).join("\n");
}

function montarHtmlEmailAgendamento(r, reciboTexto) {
  const restante = Math.max(0, Number(r.valorTotal || 0) - Number(r.valorSinal || 0));
  const linhasHtml = String(reciboTexto || "")
    .split("\n")
    .map(l => l.trim() ? `<p style="margin:4px 0;">${l.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>` : "")
    .join("");
  return `
    <div style="font-family:Arial,sans-serif;line-height:1.5;color:#222;">
      <h2 style="margin-bottom:8px;">Novo Agendamento Confirmado (Pix)</h2>
      <p><strong>Cliente:</strong> ${r.cliente || ""} • <strong>WhatsApp:</strong> ${r.telefone || ""}</p>
      <p><strong>Data/Hora:</strong> ${formatarDataBr(r.data)} às ${r.horaInicio || ""} (até ${r.horaTermino || ""})</p>
      <p><strong>Serviço:</strong> ${r.servico || ""} (${r.opcaoCabelo || ""})</p>
      <p><strong>Sinal Pago:</strong> ${formatarMoeda(r.valorSinal || 0)} • <strong>Total:</strong> ${formatarMoeda(r.valorTotal || 0)} • <strong>Restante:</strong> ${formatarMoeda(restante)}</p>
      <hr style="margin:12px 0;border:none;border-top:1px solid #ddd;" />
      ${linhasHtml}
    </div>
  `.trim();
}

function exibirRecibo(texto) {
  ultimoReciboTexto = texto;
  reciboJaBaixado = false;
  const recBox = document.getElementById("recibo-box");
  document.getElementById("recibo-conteudo").textContent = texto;
  if (recBox) {
    recBox.querySelectorAll("button").forEach(btn => {
      btn.disabled = false;
      btn.style.opacity = "";
      btn.style.pointerEvents = "";
    });
    recBox.classList.add("show");
  }
  atualizarLayoutPixRecibo();
}

function baixarRecibo() {
  if (reciboJaBaixado || !ultimoReciboTexto) return;
  reciboJaBaixado = true;

  const recBox = document.getElementById("recibo-box");
  if (recBox) {
    recBox.querySelectorAll("button").forEach(btn => {
      btn.disabled = true;
      btn.style.opacity = "0.5";
      btn.style.pointerEvents = "none";
    });
  }

  const blob = new Blob([ultimoReciboTexto], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "agendamento-tabata-trancista.txt";
  a.click();
  URL.revokeObjectURL(url);

  if (atendimentoJaFinalizado) {
    setTimeout(() => {
      resetarAgendaCompleta();
    }, 250);
  } else {
    if (recBox) recBox.classList.remove("show");
    atualizarLayoutPixRecibo();
  }
}

function pararTimersPix() {
  if (intervaloPixTimer) {
    clearInterval(intervaloPixTimer);
    intervaloPixTimer = null;
  }
  if (intervaloPollingPix) {
    clearInterval(intervaloPollingPix);
    intervaloPollingPix = null;
  }
}

function iniciarCronometroPix(segundosTotais = TEMPO_EXPIRACAO_PIX_SEG) {
  if (intervaloPixTimer) clearInterval(intervaloPixTimer);
  let restante = segundosTotais;
  const timerEl = document.getElementById("timer-pix");

  const atualizarTexto = () => {
    const min = Math.floor(Math.max(0, restante) / 60);
    const seg = Math.max(0, restante) % 60;
    timerEl.textContent = `Tempo restante: ${String(min).padStart(2, "0")}:${String(seg).padStart(2, "0")}`;
  };

  atualizarTexto();
  intervaloPixTimer = setInterval(() => {
    if (pagamentoJaConfirmado) {
      clearInterval(intervaloPixTimer);
      return;
    }
    restante -= 1;
    atualizarTexto();
    if (restante <= 0) {
      clearInterval(intervaloPixTimer);
      if (intervaloPollingPix) clearInterval(intervaloPollingPix);
      timerEl.textContent = "Tempo expirado (10:00)";
      document.getElementById("status-pix-polling").textContent =
        "O tempo de 10 minutos para este QR Code expirou. Clique em 'Pagar Sinal 50% e Confirmar no Site' para gerar um novo.";
    }
  }, 1000);
}

function renderizarQrVisual(pixData) {
  const qrVisual = document.getElementById("qr-visual");
  const copiaColaInput = document.getElementById("pix-copia-cola");

  const codigoPix =
    pixData.copiaCola ||
    pixData.qr_code ||
    pixData.br_code ||
    pixData.pix_copia_cola ||
    pixData.payload ||
    "";

  copiaColaInput.value = codigoPix || "Aguardando código Pix...";

  const base64Raw = pixData.qrCodeBase64 || pixData.qr_code_base64 || "";
  if (base64Raw) {
    const srcBase64 = base64Raw.startsWith("data:image")
      ? base64Raw
      : `data:image/png;base64,${base64Raw}`;
    qrVisual.innerHTML = `<img src="${srcBase64}" alt="QR Code Pix" style="width:100%;height:100%;object-fit:contain;" />`;
    return;
  }

  if (codigoPix) {
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(codigoPix)}`;
    qrVisual.innerHTML = `<img src="${qrUrl}" alt="QR Code Pix" style="width:100%;height:100%;object-fit:contain;" onerror="this.parentNode.textContent='Use o Pix Copia e Cola abaixo'" />`;
  } else {
    qrVisual.textContent = "Use o Pix Copia e Cola abaixo";
  }
}

async function persistirAgendamentoConfirmado(v, calc, horaTermino, avisoMadrugada, paymentId) {
  const idAg = `AG-${Date.now().toString().slice(-6)}`;
  const paymentIdStr = String(paymentId || "").trim();
  const registro = {
    id: idAg,
    status: "Confirmado (Pix 50% pago)",
    cliente: String(v.nome || "").trim(),
    cpf: String(v.cpf || "").trim(),
    telefone: String(v.tel || "").trim(),
    endereco: String(v.end || "").trim(),
    preferencia: String(v.pref || "").trim(),
    servico: String(calc.nomeServicoCompleto || "").trim(),
    opcaoCabelo: String(calc.opcaoCabelo || "").trim(),
    data: String(v.dataIso || "").trim(),
    horaInicio: String(horarioSelecionado || "").trim(),
    horaTermino: String(horaTermino || "").trim(),
    avisoMadrugada: String(avisoMadrugada || "").trim(),
    duracaoMin: Number(calc.duracaoMin || 120),
    folgaMin: 60,
    bloqueioDia: false,
    valorTotal: Number(calc.valorTotal || 0),
    valorSinal: Number(calc.valorSinal || 0),
    paymentId: paymentIdStr,
    termosAceitos: v.termosAceitos || {
      alteracaoTamanhoEDivisoes: true,
      sinal50ECancelamento48h: true
    },
    criadoEm: new Date().toISOString()
  };

  const estadoRows = await sbFetch("agenda_estado?id=eq.principal&select=dados").catch(() => null);
  let dadosAtual = estadoSite.dadosConsolidados && typeof estadoSite.dadosConsolidados === "object"
    ? { ...estadoSite.dadosConsolidados }
    : {};

  if (Array.isArray(estadoRows) && estadoRows[0] && estadoRows[0].dados) {
    const parsed = typeof estadoRows[0].dados === "string"
      ? JSON.parse(estadoRows[0].dados)
      : estadoRows[0].dados;
    if (parsed && typeof parsed === "object") {
      dadosAtual = { ...parsed };
    }
  }

  const registrosAtuais = Array.isArray(dadosAtual.registros) ? [...dadosAtual.registros] : [];
  const jaExistePorPagamento = paymentIdStr && registrosAtuais.some(
    x => String(x.paymentId || "").trim() === paymentIdStr
  );
  const jaExisteNoMesmoHorario = registrosAtuais.some(
    x => x.data === registro.data && x.horaInicio === registro.horaInicio
  );

  if (!jaExistePorPagamento && !jaExisteNoMesmoHorario) {
    registrosAtuais.push(registro);
    dadosAtual.registros = registrosAtuais;
    estadoSite.dadosConsolidados = dadosAtual;

    await sbFetch("agenda_estado?id=eq.principal", {
      method: "PATCH",
      body: JSON.stringify({ dados: dadosAtual })
    }).catch(() => null);
  } else {
    dadosAtual.registros = registrosAtuais;
    estadoSite.dadosConsolidados = dadosAtual;
  }

  const clienteRotulo = paymentIdStr
    ? `${registro.cliente} (${registro.telefone}) [PIX ${paymentIdStr}]`
    : `${registro.cliente} (${registro.telefone})`;

  const agExistentesNoBanco = await sbFetch(
    `agenda_agendamentos?select=id,data,hora_inicio,cliente&data=eq.${encodeURIComponent(registro.data)}&hora_inicio=eq.${encodeURIComponent(registro.horaInicio)}`
  ).catch(() => null);

  const jaGravadoNoBanco = Array.isArray(agExistentesNoBanco) && agExistentesNoBanco.some(item => {
    const cliExist = String(item.cliente || "");
    if (paymentIdStr && cliExist.includes(paymentIdStr)) return true;
    return cliExist.toLowerCase().includes(String(registro.cliente || "").toLowerCase());
  });

  if (!jaGravadoNoBanco) {
    await sbFetch("agenda_agendamentos", {
      method: "POST",
      headers: { "Prefer": "return=representation" },
      body: JSON.stringify({
        data: registro.data,
        hora_inicio: registro.horaInicio,
        hora_termino: registro.horaTermino,
        duracao_min: registro.duracaoMin,
        folga_min: registro.folgaMin,
        bloqueio_dia: false,
        servico: `${registro.servico} - ${registro.opcaoCabelo}`,
        cliente: clienteRotulo
      })
    }).catch(() => null);
  }

  await sincronizarClienteSilenciosoPosPix(registro, dadosAtual);

  const emailDestino =
    (typeof EMAIL_NOTIFICACAO_TABATA !== "undefined" && String(EMAIL_NOTIFICACAO_TABATA || "").trim()) ||
    "tabataaretha91@gmail.com";
  const reciboFormatado = montarRecibo(registro);
  const assuntoEmail = `Novo Agendamento Confirmado (Pix) - ${registro.cliente} (${formatarDataBr(registro.data)} ${registro.horaInicio})`;
  const htmlEmail = montarHtmlEmailAgendamento(registro, reciboFormatado);

  await fetch(EMAIL_FUNCTION_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "apikey": SB_KEY,
      "Authorization": `Bearer ${SB_KEY}`
    },
    body: JSON.stringify({
      para: emailDestino,
      destinatario: emailDestino,
      to: emailDestino,
      email: emailDestino,
      assunto: assuntoEmail,
      subject: assuntoEmail,
      texto: reciboFormatado,
      mensagem: reciboFormatado,
      corpo: reciboFormatado,
      body: reciboFormatado,
      html: htmlEmail,
      comprovante: reciboFormatado,
      detalhes: reciboFormatado,
      agendamento: registro
    })
  }).catch(() => null);

  const jaNaLista = estadoSite.agendamentos.some(
    a => a.data === registro.data && a.horaInicio === registro.horaInicio && a.cliente === registro.cliente
  );
  if (!jaNaLista) {
    estadoSite.agendamentos.push(registro);
  }

  ultimoResumoConfirmadoObj = registro;
  exibirRecibo(reciboFormatado);
  tocarAlertaSonoroAgenda();
  exibirBlocoPosPixConfirmado(registro);
  atualizarResumoEHorarios();
}

async function consultarStatusPagamentoPix(paymentId) {
  const url = `${PIX_FUNCTION_URL}?payment_id=${encodeURIComponent(paymentId)}`;
  const res = await fetch(url, {
    method: "GET",
    headers: {
      "apikey": SB_KEY,
      "Authorization": `Bearer ${SB_KEY}`
    }
  });
  if (!res.ok) return null;
  return await res.json();
}

async function abrirGeradorQrCodePix() {
  const v = validarFormulario(true);
  if (!v.ok) {
    mostrarStatus(v.msg, "err");
    return;
  }

  const calc = calcularCalculoAtual();
  if (calc.valorSinal <= 0) {
    mostrarStatus("Valor do sinal inválido para este serviço.", "err");
    return;
  }

  const infoTerm = calcularInfoTerminoPrevisto(horarioSelecionado, calc.duracaoMin);
  const horaTermino = infoTerm.horaTermino;
  const avisoMadrugada = infoTerm.avisoMadrugada;

  pararTimersPix();
  pagamentoJaConfirmado = false;
  reciboJaBaixado = false;
  atendimentoJaFinalizado = false;
  ultimoResumoConfirmadoObj = null;
  mensagemWhatsappPosPixPronta = "";
  document.getElementById("pos-pix-fluxo-box").classList.remove("show");
  document.getElementById("area-aviso-wpp-pos-pix").classList.remove("show");
  document.getElementById("recibo-box").classList.remove("show");
  atualizarLayoutPixRecibo();

  const qrBox = document.getElementById("qr-pagamento-box");
  const qrVisual = document.getElementById("qr-visual");
  const detalheEl = document.getElementById("qr-detalhe-valor");
  const pollingEl = document.getElementById("status-pix-polling");

  qrBox.classList.add("show");
  atualizarLayoutPixRecibo();
  qrVisual.textContent = "Gerando QR Code...";
  detalheEl.textContent = `Sinal de 50%: ${formatarMoeda(calc.valorSinal)} (Total: ${formatarMoeda(calc.valorTotal)}) • Titular: ${TITULAR_PIX_NOME}`;
  pollingEl.textContent = "Aguardando pagamento do Pix...";
  iniciarCronometroPix(TEMPO_EXPIRACAO_PIX_SEG);
  mostrarStatus("QR Code Pix gerado. Escaneie ou use o Pix Copia e Cola dentro de 10 minutos.", "ok");

  try {
    const resp = await fetch(PIX_FUNCTION_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": SB_KEY,
        "Authorization": `Bearer ${SB_KEY}`
      },
      body: JSON.stringify({
        acao: "criar_pix",
        valor: calc.valorSinal,
        valor_total: calc.valorTotal,
        descricao: `Sinal 50% - ${calc.nomeServicoCompleto} (${calc.opcaoCabelo}) - ${formatarDataBr(v.dataIso)} ${horarioSelecionado}`,
        titular_pix: TITULAR_PIX_NOME,
        cliente: {
          nome: v.nome,
          cpf: v.cpf.replace(/\D/g, ""),
          telefone: v.tel,
          endereco: v.end,
          preferencia: v.pref
        },
        agendamento: {
          servico: calc.nomeServicoCompleto,
          opcaoCabelo: calc.opcaoCabelo,
          data: v.dataIso,
          horaInicio: horarioSelecionado,
          horaTermino,
          avisoMadrugada,
          duracaoMin: calc.duracaoMin
        }
      })
    });

    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      throw new Error(data.error || data.message || `Falha ao gerar Pix (HTTP ${resp.status})`);
    }

    const pixObj = data.pix || data;
    renderizarQrVisual(pixObj);

    const paymentId = String(
      data.paymentId ||
      pixObj.paymentId ||
      pixObj.payment_id ||
      pixObj.id ||
      data.payment_id ||
      data.id ||
      ""
    );

    if (!paymentId) {
      pollingEl.textContent = "QR Code exibido. Após pagar, aguarde a confirmação automática.";
      return;
    }

    const verificarStatus = async () => {
      if (pagamentoJaConfirmado) return;
      try {
        const st = await consultarStatusPagamentoPix(paymentId);
        const statusAtual = String(
          (st && (st.status || st.payment_status || (st.pagamento && st.pagamento.status))) || ""
        ).toLowerCase();

        if (statusAtual === "approved" || statusAtual === "aprovado" || statusAtual === "paid" || statusAtual === "pago" || statusAtual === "confirmed") {
          pagamentoJaConfirmado = true;
          pararTimersPix();
          document.getElementById("timer-pix").textContent = "Pagamento confirmado!";
          pollingEl.textContent = "Pix aprovado! Agendamento confirmado e registrado na agenda.";
          mostrarStatus("PAGAMENTO CONFIRMADO", "ok");
          await persistirAgendamentoConfirmado(v, calc, horaTermino, avisoMadrugada, paymentId);
        } else if (statusAtual === "cancelled" || statusAtual === "cancelado" || statusAtual === "rejected" || statusAtual === "expired") {
          pararTimersPix();
          pollingEl.textContent = `Pagamento ${statusAtual}. Gere um novo QR Code para tentar novamente.`;
        }
      } catch (_) {}
    };

    await verificarStatus();
    intervaloPollingPix = setInterval(verificarStatus, 4000);
  } catch (err) {
    qrVisual.textContent = "Erro ao gerar QR Code";
    pollingEl.textContent = err.message;
    mostrarStatus(`Não foi possível gerar o QR Code Pix: ${err.message}`, "err");
  }
}

function finalizarNoWhatsApp() {
  const v = validarFormulario(false);
  if (!v.ok) {
    mostrarStatus(v.msg, "err");
    return;
  }

  const calc = calcularCalculoAtual();
  const horaRef = horarioSelecionado || "A combinar";
  const infoTerm = horarioSelecionado
    ? calcularInfoTerminoPrevisto(horarioSelecionado, calc.duracaoMin)
    : { horaTermino: "A combinar", passaMeiaNoite: false, avisoMadrugada: "" };
  const horaTermino = infoTerm.horaTermino;
  const avisoMadrugada = infoTerm.avisoMadrugada;

  const r = {
    id: `WPP-${Date.now().toString().slice(-6)}`,
    status: "Solicitado via WhatsApp",
    cliente: v.nome,
    cpf: v.cpf,
    telefone: v.tel,
    endereco: v.end,
    preferencia: v.pref,
    servico: calc.nomeServicoCompleto,
    opcaoCabelo: calc.opcaoCabelo,
    data: v.dataIso,
    horaInicio: horaRef,
    horaTermino,
    avisoMadrugada,
    duracaoMin: calc.duracaoMin,
    valorTotal: calc.valorTotal,
    valorSinal: calc.valorSinal,
    termosAceitos: v.termosAceitos
  };

  const textoComprovante = montarRecibo(r);
  exibirRecibo(textoComprovante);
  mostrarStatus("Resumo gerado. Abrindo o WhatsApp com os dados do seu agendamento...", "ok");

  const msgWpp = [
    "Olá Tabata! Gostaria de confirmar meu agendamento:",
    `• Nome: ${r.cliente}`,
    `• Telefone: ${r.telefone}`,
    r.cpf ? `• CPF: ${r.cpf}` : null,
    r.endereco ? `• Endereço: ${r.endereco}` : null,
    `• Modelo: ${r.servico}`,
    `• Opção: ${r.opcaoCabelo} (${formatarDuracaoTexto(r.duracaoMin)})`,
    r.preferencia ? `• Preferência/Jumbo: ${r.preferencia}` : null,
    `• Data: ${formatarDataBr(r.data)}`,
    `• Horário: ${r.horaInicio}${horaTermino !== "A combinar" ? ` às ${horaTermino}` : ""}`,
    avisoMadrugada ? `• Aviso: ${avisoMadrugada}` : null,
    `• Valor total: ${formatarMoeda(r.valorTotal)}`,
    `• Sinal (50%): ${formatarMoeda(r.valorSinal)} (Titular Pix: ${TITULAR_PIX_NOME})`,
    "• Aceites marcados no site: alteração de tamanho/divisões (até 90) e sinal de 50% / cancelamento em até 48h."
  ].filter(Boolean).join("\n");

  window.open(`https://wa.me/${WHATSAPP_TABATA}?text=${encodeURIComponent(msgWpp)}`, "_blank", "noopener");
}

function inicializarMascarasAgendamento() {
  const cpfEl = document.getElementById("cli-cpf");
  if (cpfEl) {
    cpfEl.addEventListener("input", e => {
      let v = e.target.value.replace(/\D/g, "").slice(0, 11);
      v = v.replace(/(\d{3})(\d)/, "$1.$2");
      v = v.replace(/(\d{3})(\d)/, "$1.$2");
      v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
      e.target.value = v;
    });
  }

  const telEl = document.getElementById("cli-tel");
  if (telEl) {
    telEl.addEventListener("input", e => {
      let v = e.target.value.replace(/\D/g, "").slice(0, 11);
      if (v.length > 2) v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
      if (v.length > 10) v = `${v.slice(0, 10)}-${v.slice(10)}`;
      e.target.value = v;
    });
  }
}

inicializarMascarasAgendamento();

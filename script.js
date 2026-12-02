/* =========================================
   CLUB DA BARBA
   JavaScript principal
========================================= */


/* =========================================
   1. CONFIGURAÇÕES
========================================= */

const CFG = {
  whatsapp: "5500000000000", // Substituir pelo número real com DDI e DDD
  instagram: "clubedabarba2025filial",

  endereco: "Bairro Santa Isabel, Viamão - RS",

  abertura: 9,
  fechamento: 20,

  intervalo: 40,

  diasFuncionamento: [1, 2, 3, 4, 5, 6]
};


/* =========================================
   2. DADOS DA EQUIPE
========================================= */

const equipe = [
  {
    nome: "Roger Bento",
    foto: "./roger.jpg",
    descricao: "Profissional do Club da Barba."
  },
  {
    nome: "Anderson da Silva Alves",
    foto: "./andy.jpg",
    descricao: "Profissional do Club da Barba."
  },
  {
    nome: "Nicolas de Oliveira",
    foto: "./nicolas.jpg",
    descricao: "Profissional do Club da Barba."
  }
];

/* =========================================
   3. DADOS DOS SERVIÇOS
========================================= */
const servicos = [
  {
    nome: "Corte adulto",
    preco: "A partir de R$ 40",
    descricao: "Corte personalizado de acordo com seu estilo.",
    duracao: 40
  },
  {
    nome: "Corte infantil",
    preco: "R$ 45",
    descricao: "Atendimento com atenção e cuidado para crianças.",
    duracao: 40
  },
  {
    nome: "Barba",
    preco: "Sob consulta",
    descricao: "Cuidados e acabamento para sua barba.",
    duracao: 40
  },
  {
    nome: "Corte + Barba",
    preco: "R$ 75",
    descricao: "Uma combinação para renovar o visual.",
    duracao: 80
  },
  {
    nome: "Sobrancelha",
    preco: "R$ 10",
    descricao: "Acabamento para complementar seu visual.",
    duracao: 20
  },
  {
    nome: "Pigmentação",
    preco: "R$ 60",
    descricao: "Procedimento para valorizar o resultado do corte.",
    duracao: 40
  },
  {
    nome: "Plano mensal",
    preco: "R$ 260",
    descricao: "Plano mensal de cuidados e serviços.",
    duracao: 40
  }
];


/* =========================================
   4. ELEMENTOS DO HTML
========================================= */

const $ = (seletor) => document.querySelector(seletor);

const equipeGrade = $("#equipeGrade");
const tabela = $("#tabela");

const barbeiroSelect = $("#barbeiro");
const servicoSelect = $("#servico");
const dataInput = $("#data");
const horasContainer = $("#horas");

const formulario = $("#form");
const erro = $("#erro");

const confirmacao = $("#ok");
const sucesso = $("#sucesso");

const resumoAgendamento = $("#resumoAgendamento");
const pagamentoSelect = $("#pagamento");

const mensagemSucesso = $("#mensagemSucesso");
const enviarWhats = $("#enviarWhats");
const cancelarUltimoBtn = $("#cancelarUltimo");

const meusAgendamentosSec = $("#meusAgendamentosSec");
const listaAgendamentos = $("#listaAgendamentos");

const elementosObrigatorios = [
  ["barbeiro", barbeiroSelect],
  ["servico", servicoSelect],
  ["data", dataInput],
  ["horas", horasContainer],
  ["form", formulario],
  ["pagamento", pagamentoSelect]
];

elementosObrigatorios.forEach(([nome, elemento]) => {
  if (!elemento) {
    console.error(`Elemento obrigatório não encontrado no HTML: #${nome}`);
  }
});


/* =========================================
   5. ARMAZENAMENTO LOCAL
========================================= */

const CHAVE_RESERVAS = "clubBarbaReservas";
const CHAVE_FEEDBACKS = "clubBarbaFeedbacks";

function carregarDados(chave) {
  try {
    const dados = localStorage.getItem(chave);

    if (!dados) return [];

    const resultado = JSON.parse(dados);

    if (!Array.isArray(resultado)) {
      console.warn(`Os dados de "${chave}" não estão no formato esperado.`);
      return [];
    }

    return resultado;

  } catch (erro) {
    console.error("Erro ao carregar dados:", erro);
    return [];
  }
}

function salvarDados(chave, dados) {
  try {
    if (!Array.isArray(dados)) {
      console.error("Os dados precisam estar em formato de lista.");
      return false;
    }

    localStorage.setItem(chave, JSON.stringify(dados));

    return true;

  } catch (erro) {
    console.error("Erro ao salvar dados:", erro);
    return false;
  }
}

/* =========================================
   6. RENDERIZAR EQUIPE
========================================= */

function renderizarEquipe() {
  if (!equipeGrade) return;

  equipeGrade.replaceChildren();

  equipe.forEach((profissional) => {
    const card = document.createElement("article");
    card.className = "card-equipe";

    if (profissional.foto) {
      const imagem = document.createElement("img");

      imagem.src = profissional.foto;
      imagem.alt = `Foto de ${profissional.nome}`;
      imagem.loading = "lazy";

      imagem.onerror = () => {
        imagem.style.display = "none";
      };

      card.appendChild(imagem);
    }

    const conteudo = document.createElement("div");
    conteudo.className = "conteudo";

    const nome = document.createElement("h3");
    nome.textContent = profissional.nome;

    const descricao = document.createElement("p");
    descricao.textContent = profissional.descricao;

    const botao = document.createElement("button");
    botao.className = "btn";
    botao.type = "button";
    botao.textContent = "Agendar com este profissional";

    botao.addEventListener("click", () => {
      barbeiroSelect.value = profissional.nome;

      atualizarHorarios();

      $("#agendar").scrollIntoView({
        behavior: "smooth"
      });
    });

    conteudo.append(nome, descricao, botao);
    card.appendChild(conteudo);

    equipeGrade.appendChild(card);
  });
}


/* =========================================
   7. RENDERIZAR SERVIÇOS
========================================= */

function renderizarServicos() {
  if (!tabela) return;

  tabela.replaceChildren();

  servicos.forEach((servico) => {
    const card = document.createElement("article");
    card.className = "servico-card";

    const conteudo = document.createElement("div");

    const titulo = document.createElement("h3");
    titulo.textContent = servico.nome;

    const descricao = document.createElement("p");
    descricao.textContent = servico.descricao;

    const preco = document.createElement("span");
    preco.className = "servico-preco";
    preco.textContent = servico.preco;

    conteudo.append(titulo, descricao);
    card.append(conteudo, preco);

    tabela.appendChild(card);
  });
}


/* =========================================
   8. PREENCHER OS SELECTS
========================================= */

function preencherSelects() {
  barbeiroSelect.replaceChildren();

  const opcaoBarbeiro = document.createElement("option");
  opcaoBarbeiro.value = "";
  opcaoBarbeiro.textContent = "Selecione um profissional";

  barbeiroSelect.appendChild(opcaoBarbeiro);

  equipe.forEach((profissional) => {
    const opcao = document.createElement("option");

    opcao.value = profissional.nome;
    opcao.textContent = profissional.nome;

    barbeiroSelect.appendChild(opcao);
  });

  servicoSelect.replaceChildren();

  const opcaoServico = document.createElement("option");
  opcaoServico.value = "";
  opcaoServico.textContent = "Selecione um serviço";

  servicoSelect.appendChild(opcaoServico);

  servicos.forEach((servico) => {
    const opcao = document.createElement("option");

    opcao.value = servico.nome;
    opcao.textContent = `${servico.nome} — ${servico.preco}`;

    servicoSelect.appendChild(opcao);
  });
}


/* =========================================
   9. STATUS ABERTO OU FECHADO
========================================= */

function atualizarStatus() {
  const status = $("#status");

  if (!status) return;

  const agora = new Date();

  const dia = agora.getDay();
  const hora = agora.getHours();
  const minuto = agora.getMinutes();

  const horarioAtual = hora + minuto / 60;

  const funcionaHoje = CFG.diasFuncionamento.includes(dia);

  const estaAberto =
    funcionaHoje &&
    horarioAtual >= CFG.abertura &&
    horarioAtual < CFG.fechamento;

  if (estaAberto) {
    status.textContent = "● Estamos abertos agora";
    status.className = "status aberto";
  } else {
    status.textContent = "● Estamos fechados no momento";
    status.className = "status fechado";
  }
}


/* =========================================
   10. DATA MÍNIMA DO CALENDÁRIO
========================================= */

function formatarDataLocal(data) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");

  return `${ano}-${mes}-${dia}`;
}

function configurarCalendario() {
  if (!dataInput) return;

  dataInput.min = formatarDataLocal(new Date());
}


/* =========================================
   11. HORÁRIOS DISPONÍVEIS
========================================= */


/* =========================================
   11. HORÁRIOS DISPONÍVEIS
========================================= */

let horarioSelecionado = "";

function converterHorarioEmMinutos(horario) {
  const [hora, minuto] = horario.split(":").map(Number);
  return hora * 60 + minuto;
}

function existeConflito(profissional, data, horario, duracao) {
  const reservas = carregarDados(CHAVE_RESERVAS);
  const inicioNovo = converterHorarioEmMinutos(horario);
  const fimNovo = inicioNovo + duracao;

  if (fimNovo > CFG.fechamento * 60) return true;

  return reservas.some((reserva) => {
    if (
      reserva.barbeiro !== profissional ||
      reserva.data !== data ||
      reserva.status === "cancelado"
    ) {
      return false;
    }

    const inicioExistente = converterHorarioEmMinutos(reserva.horario);

    const servicoExistente = servicos.find(
      (item) => item.nome === reserva.servico
    );

    const duracaoExistente =
      servicoExistente?.duracao || CFG.intervalo;

    const fimExistente = inicioExistente + duracaoExistente;

    return (
      inicioNovo < fimExistente &&
      fimNovo > inicioExistente
    );
  });
}

function gerarHorarios() {
  const horarios = [];

  const servicoSelecionado = servicos.find(
    (item) => item.nome === servicoSelect.value
  );

  const duracao =
    servicoSelecionado?.duracao || CFG.intervalo;

  for (
    let minuto = CFG.abertura * 60;
    minuto + duracao <= CFG.fechamento * 60;
    minuto += CFG.intervalo
  ) {
    const hora = Math.floor(minuto / 60);
    const restante = minuto % 60;

    horarios.push(
      `${String(hora).padStart(2, "0")}:${String(restante).padStart(2, "0")}`
    );
  }

  return horarios;
}

function dataEhValida(data) {
  if (!data) return false;

  const selecionada = new Date(`${data}T12:00:00`);
  const hoje = new Date();

  hoje.setHours(0, 0, 0, 0);

  return (
    selecionada >= hoje &&
    CFG.diasFuncionamento.includes(selecionada.getDay())
  );
}

function horarioJaPassou(data, horario) {
  if (!data || !horario) return false;

  if (data !== formatarDataLocal(new Date())) return false;

  const agora = new Date();
  const [hora, minuto] = horario.split(":").map(Number);

  const escolhido = new Date();
  escolhido.setHours(hora, minuto, 0, 0);

  return escolhido <= agora;
}

function atualizarHorarios() {
  if (!horasContainer) return;

  horarioSelecionado = "";
  horasContainer.replaceChildren();

  const profissional = barbeiroSelect.value;
  const data = dataInput.value;
  const servico = servicoSelect.value;

  if (!profissional || !data || !servico) {
    const mensagem = document.createElement("p");
    mensagem.className = "dica";
    mensagem.textContent =
      "Escolha o barbeiro, o serviço e a data para consultar os horários.";

    horasContainer.appendChild(mensagem);
    return;
  }

  if (!dataEhValida(data)) {
    const mensagem = document.createElement("p");
    mensagem.className = "dica";
    mensagem.textContent =
      "Escolha uma data válida, de segunda a sábado.";

    horasContainer.appendChild(mensagem);
    return;
  }

  const servicoSelecionado = servicos.find(
    (item) => item.nome === servico
  );

  const duracao =
    servicoSelecionado?.duracao || CFG.intervalo;

  let disponiveis = 0;

  gerarHorarios().forEach((horario) => {
    const ocupado = existeConflito(
      profissional,
      data,
      horario,
      duracao
    );

    const passou = horarioJaPassou(data, horario);

    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "hora";
    botao.textContent = horario;
    botao.setAttribute("aria-pressed", "false");

    if (ocupado || passou) {
      botao.disabled = true;
      botao.title = ocupado
        ? "Horário já reservado"
        : "Horário já passou";
    } else {
      disponiveis++;

      botao.addEventListener("click", () => {
        horarioSelecionado = horario;

        document.querySelectorAll(".hora").forEach((item) => {
          item.classList.remove("selecionado");
          item.setAttribute("aria-pressed", "false");
        });

        botao.classList.add("selecionado");
        botao.setAttribute("aria-pressed", "true");
      });
    }

    horasContainer.appendChild(botao);
  });

  if (disponiveis === 0) {
    const mensagem = document.createElement("p");
    mensagem.className = "dica";
    mensagem.textContent =
      "Não há horários disponíveis nesta data. Experimente outro dia.";

    horasContainer.appendChild(mensagem);
  }
}
/* =========================================
   12. EVENTOS DO CALENDÁRIO E SELECTS
========================================= */

barbeiroSelect.addEventListener("change", atualizarHorarios);

dataInput.addEventListener("change", () => {
  horarioSelecionado = "";
  atualizarHorarios();
});
servicoSelect.addEventListener("change", () => {
  horarioSelecionado = "";
  atualizarHorarios();
});


/* =========================================
   13. VALIDAÇÃO DO AGENDAMENTO
========================================= */

function mostrarErro(mensagem) {
  erro.textContent = mensagem;
  erro.hidden = false;

  erro.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

function limparErro() {
  erro.textContent = "";
  erro.hidden = true;
}

function obterPreferencias() {
  return Array.from(
    document.querySelectorAll(
      'input[name="preferencia"]:checked'
    )
  ).map((item) => item.value);
}

function validarTelefone(telefone) {
  const numeros = telefone.replace(/\D/g, "");
  return numeros.length >= 10 && numeros.length <= 13;
}


/* =========================================
   14. RESUMO DO AGENDAMENTO
========================================= */

let agendamentoTemporario = null;
let ultimoAgendamentoId = null;

function adicionarLinhaResumo(rotulo, valor) {
  const linha = document.createElement("div");

  const termo = document.createElement("dt");
  termo.textContent = rotulo;

  const descricao = document.createElement("dd");
  descricao.textContent = valor || "Não informado";

  linha.append(termo, descricao);

  resumoAgendamento.appendChild(linha);
}

function formatarDataBonita(data) {
  const [ano, mes, dia] = data.split("-");

  return `${dia}/${mes}/${ano}`;
}

function mostrarResumo(agendamento) {
  resumoAgendamento.replaceChildren();

  adicionarLinhaResumo("Nome", agendamento.nome);
  adicionarLinhaResumo("Profissional", agendamento.barbeiro);
  adicionarLinhaResumo("Serviço", agendamento.servico);
  const servicoInfo = servicos.find(
  (item) => item.nome === agendamento.servico
);

adicionarLinhaResumo(
  "Duração estimada",
  `${servicoInfo?.duracao || CFG.intervalo} minutos`
);
  adicionarLinhaResumo("Data", formatarDataBonita(agendamento.data));
  adicionarLinhaResumo("Horário", agendamento.horario);
  adicionarLinhaResumo("WhatsApp", agendamento.telefone);

  adicionarLinhaResumo(
    "Preferências",
    agendamento.preferencias.length
      ? agendamento.preferencias.join(", ")
      : "Nenhuma informada"
  );

  adicionarLinhaResumo(
    "Observações",
    agendamento.observacoes || "Nenhuma"
  );

  confirmacao.hidden = false;
  sucesso.hidden = true;

  confirmacao.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  confirmacao.focus();
}


/* =========================================
   15. ENVIAR FORMULÁRIO
========================================= */

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  limparErro();

  const nome = $("#nome").value.trim();
  const telefone = $("#tel").value.trim();

  const barbeiro = barbeiroSelect.value;
  const servico = servicoSelect.value;
  const data = dataInput.value;
  const horario = horarioSelecionado;

  // 1. Campos obrigatórios
  if (!nome || !telefone || !barbeiro || !servico || !data) {
    mostrarErro("Preencha todos os campos obrigatórios.");
    return;
  }

  // 2. Validar telefone
  if (!validarTelefone(telefone)) {
    mostrarErro("Digite um número de WhatsApp válido com DDD.");
    return;
  }

  // 3. Validar data
  if (!dataEhValida(data)) {
    mostrarErro("Escolha uma data válida, de segunda a sábado.");
    return;
  }

  // 4. Verificar seleção de horário
  if (!horario) {
    mostrarErro("Selecione um horário disponível.");
    return;
  }

  // 5. Verificar se o horário já passou
  if (horarioJaPassou(data, horario)) {
    mostrarErro("Esse horário já passou. Escolha outro.");
    atualizarHorarios();
    return;
  }

  // 6. Identificar a duração do serviço
  const servicoEscolhido = servicos.find(
    (item) => item.nome === servico
  );

  const duracaoEscolhida =
    servicoEscolhido?.duracao || CFG.intervalo;

  // 7. Verificar conflito de horários
  const conflito = existeConflito(
    barbeiro,
    data,
    horario,
    duracaoEscolhida
  );

  if (conflito) {
    mostrarErro("Esse horário não está mais disponível. Escolha outro.");
    atualizarHorarios();
    return;
  }

  // 8. Criar agendamento temporário
  agendamentoTemporario = {
    id: Date.now(),
    nome,
    telefone,
    barbeiro,
    servico,
    data,
    horario,
    preferencias: obterPreferencias(),
    observacoes: $("#observacoes").value.trim(),
    criadoEm: new Date().toISOString()
  };

  pagamentoSelect.value = "";

  // 9. Mostrar resumo para confirmação
  mostrarResumo(agendamentoTemporario);
});


/* =========================================
   16. VOLTAR PARA EDITAR
========================================= */

$("#voltarEdicao").addEventListener("click", () => {
  confirmacao.hidden = true;

  $("#agendar").scrollIntoView({
    behavior: "smooth"
  });
});


/* =========================================
   17. CONFIRMAR AGENDAMENTO
========================================= */

$("#finalizarAgendamento").addEventListener("click", () => {
  if (!agendamentoTemporario) return;

  const pagamento = pagamentoSelect.value;

  // 1. Verificar forma de pagamento
  if (!pagamento) {
    alert("Escolha uma forma de pagamento para continuar.");
    pagamentoSelect.focus();
    return;
  }

  // 2. Verificar duração do serviço
  const servicoAtual = servicos.find(
    (item) => item.nome === agendamentoTemporario.servico
  );

  const duracaoAtual =
    servicoAtual?.duracao || CFG.intervalo;

  // 3. Conferir novamente se o horário continua disponível
  const conflitoAtual = existeConflito(
    agendamentoTemporario.barbeiro,
    agendamentoTemporario.data,
    agendamentoTemporario.horario,
    duracaoAtual
  );

  if (conflitoAtual) {
    mostrarErro(
      "Esse horário não está mais disponível. Escolha outro."
    );

    confirmacao.hidden = true;
    formulario.hidden = false;

    agendamentoTemporario = null;
    horarioSelecionado = "";

    atualizarHorarios();
    return;
  }

  // 4. Criar reserva definitiva
  const reservaFinal = {
    ...agendamentoTemporario,
    pagamento,
    status: "confirmado"
  };

  // 5. Salvar reserva
  const reservas = carregarDados(CHAVE_RESERVAS);

  reservas.push(reservaFinal);

  const salvou = salvarDados(CHAVE_RESERVAS, reservas);

  if (!salvou) {
    alert(
      "Não foi possível salvar o agendamento neste navegador. Verifique o armazenamento disponível."
    );
    return;
  }

  // 6. Exibir confirmação
  exibirSucesso(reservaFinal);

  // 7. Limpar formulário e atualizar horários
  formulario.reset();

  horarioSelecionado = "";
  agendamentoTemporario = null;

  renderizarAgendamentos();
  atualizarHorarios();
});


/* =========================================
   18. CONFIRMAÇÃO E WHATSAPP
========================================= */

/* =========================================
   18. CONFIRMAÇÃO E WHATSAPP
========================================= */

function exibirSucesso(reserva) {
  ultimoAgendamentoId = reserva.id;

  confirmacao.hidden = true;
  sucesso.hidden = false;

  mensagemSucesso.textContent =
    `Olá, ${reserva.nome}! Seu agendamento foi registrado para ` +
    `${formatarDataBonita(reserva.data)} às ${reserva.horario}, ` +
    `com ${reserva.barbeiro}, para ${reserva.servico}. ` +
    `Forma de pagamento escolhida: ${reserva.pagamento}. ` +
    `Se não puder comparecer ou precisar corrigir algo, você pode cancelar abaixo.`;

  const preferencias = Array.isArray(reserva.preferencias)
    ? reserva.preferencias.join(", ")
    : "Nenhuma";

  const textoWhats =
    `Olá! Gostaria de confirmar meu agendamento no Club da Barba.\n\n` +
    `Nome: ${reserva.nome}\n` +
    `Profissional: ${reserva.barbeiro}\n` +
    `Serviço: ${reserva.servico}\n` +
    `Data: ${formatarDataBonita(reserva.data)}\n` +
    `Horário: ${reserva.horario}\n` +
    `Pagamento: ${reserva.pagamento}\n` +
    `Preferências: ${preferencias}\n` +
    `Observações: ${reserva.observacoes || "Nenhuma"}\n\n` +
    `Aguardo a confirmação.`;

  enviarWhats.href =
    `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(textoWhats)}`;

  sucesso.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  sucesso.focus();
}


/* =========================================
   19. NOVO AGENDAMENTO E CANCELAMENTO
========================================= */
function cancelarAgendamento(idReserva, veioDaTelaSucesso = false) {
  const reservas = carregarDados(CHAVE_RESERVAS);

  const indice = reservas.findIndex(
    (item) => String(item.id) === String(idReserva)
  );

  if (indice === -1) {
    alert("Agendamento não encontrado.");
    return false;
  }

  const alvo = reservas[indice];

  const confirmarCancelamento = window.confirm(
    `Deseja cancelar o agendamento de ${alvo.nome}, no dia ${formatarDataBonita(alvo.data)} às ${alvo.horario}?`
  );

  if (!confirmarCancelamento) return false;

  reservas[indice] = {
    ...alvo,
    status: "cancelado",
    canceladoEm: new Date().toISOString()
  };

  if (!salvarDados(CHAVE_RESERVAS, reservas)) {
    alert("Não foi possível salvar o cancelamento.");
    return false;
  }

  if (String(ultimoAgendamentoId) === String(idReserva)) {
    ultimoAgendamentoId = null;
  }

  renderizarAgendamentos();
  atualizarHorarios();

  if (veioDaTelaSucesso) {
    sucesso.hidden = true;
    alert("Agendamento cancelado com sucesso!");
    $("#agendar").scrollIntoView({ behavior: "smooth" });
  } else {
    alert("Agendamento cancelado com sucesso!");
  }

  return true;

}
/* =========================================
   LISTA DE AGENDAMENTOS E CANCELAMENTO
========================================= */

function renderizarAgendamentos() {
  if (!meusAgendamentosSec || !listaAgendamentos) return;

  const reservas = carregarDados(CHAVE_RESERVAS).filter(
    (reserva) => reserva.status !== "cancelado"
  );

  listaAgendamentos.replaceChildren();

  if (reservas.length === 0) {
    meusAgendamentosSec.hidden = true;
    return;
  }

  meusAgendamentosSec.hidden = false;

  reservas.forEach((reserva) => {
    const card = document.createElement("article");
    card.className = "agendamento-card";

    const info = document.createElement("div");
    info.className = "agendamento-info";

    const titulo = document.createElement("strong");
    titulo.className = "agendamento-titulo";
    titulo.textContent =
      `${formatarDataBonita(reserva.data)} às ${reserva.horario} — ${reserva.servico}`;

    const detalhes = document.createElement("span");
    detalhes.textContent =
      `Cliente: ${reserva.nome} · Profissional: ${reserva.barbeiro} · Pagamento: ${reserva.pagamento || "A definir"}`;

    info.append(titulo, detalhes);

    const botaoCancelar = document.createElement("button");
    botaoCancelar.type = "button";
    botaoCancelar.className = "btn-cancelar";
    botaoCancelar.textContent = "Cancelar agendamento";

    botaoCancelar.addEventListener("click", () => {
      cancelarAgendamento(reserva.id);
    });

    card.append(info, botaoCancelar);
    listaAgendamentos.appendChild(card);
  });
}

/* CANCELAR PELO PAINEL DE SUCESSO */

if (cancelarUltimoBtn) {
  cancelarUltimoBtn.addEventListener("click", () => {
    if (ultimoAgendamentoId === null) {
      alert("Não foi possível identificar o agendamento.");
      return;
    }

    cancelarAgendamento(ultimoAgendamentoId, true);
  });
}

/* =========================================
   20. FEEDBACKS
========================================= */

function renderizarFeedbacks() {
  const feedbacks = carregarDados(CHAVE_FEEDBACKS);

  listaFeedbacks.replaceChildren();

  semFeedback.hidden = feedbacks.length > 0;

  feedbacks.slice().reverse().forEach((feedback) => {
    const item = document.createElement("article");
    item.className = "feedback-item";

    const nome = document.createElement("strong");
    nome.textContent = feedback.nome || "Cliente";

    const estrelas = document.createElement("div");
    estrelas.className = "feedback-estrelas";

    const nota = Math.min(
      5,
      Math.max(0, Number(feedback.nota) || 0)
    );

    estrelas.textContent =
      "★".repeat(nota) +
      "☆".repeat(5 - nota);

    estrelas.setAttribute(
      "aria-label",
      `${nota} de 5 estrelas`
    );

    const comentario = document.createElement("p");
    comentario.textContent = feedback.comentario || "";

    item.append(nome, estrelas, comentario);

    listaFeedbacks.appendChild(item);
  });
}

if (formFeedback) {
  formFeedback.addEventListener("submit", (evento) => {
    evento.preventDefault();

    erroFeedback.hidden = true;

    const nota = Number($("#nota").value);
    const comentario = $("#comentario").value.trim();
    const nome = $("#nomeFeedback").value.trim();

    if (!Number.isInteger(nota) || nota < 1 || nota > 5) {
      erroFeedback.textContent =
        "Escolha uma avaliação entre 1 e 5 estrelas.";

      erroFeedback.hidden = false;
      return;
    }

    if (comentario.length < 5) {
      erroFeedback.textContent =
        "Escreva um comentário com pelo menos 5 caracteres.";

      erroFeedback.hidden = false;
      return;
    }

    const feedbacks = carregarDados(CHAVE_FEEDBACKS);

    feedbacks.push({
      nota,
      comentario,
      nome,
      data: new Date().toISOString()
    });

    const salvou = salvarDados(CHAVE_FEEDBACKS, feedbacks);

    if (!salvou) {
      erroFeedback.textContent =
        "Não foi possível salvar sua avaliação neste navegador.";

      erroFeedback.hidden = false;
      return;
    }

    formFeedback.reset();

    renderizarFeedbacks();

    alert("Obrigado por compartilhar sua experiência!");
  });
}

renderizarFeedbacks();


/* =========================================
   21. LINKS DE CONTATO
========================================= */

function configurarLinks() {
  const zap = $("#zap");
  const mapa = $("#mapa");
  const insta = $("#insta");
  const ano = $("#ano");

  const mensagem =
    "Olá! Gostaria de saber mais sobre os serviços e agendamentos.";

  if (zap) {
    zap.href =
      `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(mensagem)}`;
  }

  if (mapa) {
    mapa.href =
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CFG.endereco)}`;
  }

  if (insta) {
    insta.href =
      `https://www.instagram.com/${CFG.instagram}/`;
  }

  if (ano) {
    ano.textContent = new Date().getFullYear();
  }
}

configurarLinks();


/* =========================================
   22. MENU PARA CELULAR
========================================= */

const burger = $("#burger");
const menu = $("#menu");

if (burger && menu) {
  burger.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");

    burger.setAttribute("aria-expanded", String(aberto));

    burger.setAttribute(
      "aria-label",
      aberto ? "Fechar menu" : "Abrir menu"
    );

    burger.textContent = aberto ? "✕" : "☰";
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("aberto");

      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Abrir menu");
      burger.textContent = "☰";
    });
  });

  document.addEventListener("keydown", (evento) => {
    if (
      evento.key === "Escape" &&
      menu.classList.contains("aberto")
    ) {
      menu.classList.remove("aberto");

      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Abrir menu");
      burger.textContent = "☰";

      burger.focus();
    }
  });
}
/* =========================================
   23. PAINEL DE ACESSIBILIDADE
========================================= */

const painelAcessibilidade = $("#painelAcessibilidade");
const abrirAcessibilidade = $("#abrirAcessibilidade");
const fecharAcessibilidade = $("#fecharAcessibilidade");

abrirAcessibilidade.addEventListener("click", () => {
  const aberto = painelAcessibilidade.hidden;

  painelAcessibilidade.hidden = !aberto;

  abrirAcessibilidade.setAttribute(
    "aria-expanded",
    String(aberto)
  );
});

fecharAcessibilidade.addEventListener("click", () => {
  painelAcessibilidade.hidden = true;

  abrirAcessibilidade.setAttribute("aria-expanded", "false");
});

let tamanhoTexto = 0;

function atualizarTamanhoTexto() {
  document.body.classList.remove(
    "texto-grande",
    "texto-pequeno"
  );

  const escala = 100 + (tamanhoTexto * 15);

  document.documentElement.style.fontSize = escala + "%";

  if (tamanhoTexto > 0) {
    document.body.classList.add("texto-grande");
  }

  if (tamanhoTexto < 0) {
    document.body.classList.add("texto-pequeno");
  }
}

document.querySelectorAll("[data-acessibilidade]").forEach((botao) => {
  botao.addEventListener("click", () => {
    const acao = botao.dataset.acessibilidade;

    switch (acao) {
      case "aumentar":
        tamanhoTexto = Math.min(tamanhoTexto + 1, 3);
        atualizarTamanhoTexto();
        break;

      case "diminuir":
        tamanhoTexto = Math.max(tamanhoTexto - 1, -1);
        atualizarTamanhoTexto();
        break;

      case "contraste":
        document.body.classList.toggle("alto-contraste");

        botao.setAttribute(
          "aria-pressed",
          String(document.body.classList.contains("alto-contraste"))
        );
        break;

      case "leitura":
        document.body.classList.toggle("leitura-confortavel");

        botao.setAttribute(
          "aria-pressed",
          String(document.body.classList.contains("leitura-confortavel"))
        );
        break;

      case "movimento":
        document.body.classList.toggle("reduzir-movimento");

        botao.setAttribute(
          "aria-pressed",
          String(document.body.classList.contains("reduzir-movimento"))
        );
        break;

      case "restaurar":
        tamanhoTexto = 0;

        document.body.classList.remove(
          "texto-grande",
          "texto-pequeno",
          "alto-contraste",
          "leitura-confortavel",
          "reduzir-movimento"
        );

        document.querySelectorAll(
          "[data-acessibilidade][aria-pressed]"
        ).forEach((item) => {
          item.setAttribute("aria-pressed", "false");
        });

        atualizarTamanhoTexto();
        break;
    }
  });
});


/* =========================================
   24. ATUALIZAÇÃO AUTOMÁTICA
========================================= */

function atualizarTudo() {
  atualizarStatus();
  configurarCalendario();
  atualizarHorarios();
  renderizarAgendamentos();
}

renderizarEquipe();
renderizarServicos();
preencherSelects();

atualizarTudo();

// Atualiza o status e os horários a cada minuto.
setInterval(() => {
  atualizarStatus();
  atualizarHorarios();
}, 60000);


/* =========================================
   CLUB DA BARBA — SCRIPT CARREGADO
========================================= */
/* BOTÃO FAZER OUTRO AGENDAMENTO */

document.addEventListener("DOMContentLoaded", () => {
  const botaoNovo = document.getElementById("novo");

  if (!botaoNovo) {
    console.error("Botão novo não encontrado.");
    return;
  }

  botaoNovo.addEventListener("click", () => {
    const formulario = document.getElementById("form");
    const confirmacao = document.getElementById("ok");
    const sucesso = document.getElementById("sucesso");
    const agendamento = document.getElementById("agendar");

    formulario.reset();

    horarioSelecionado = "";
    agendamentoTemporario = null;
    ultimoAgendamentoId = null;

    confirmacao.hidden = true;
    sucesso.hidden = true;
    formulario.hidden = false;

    limparErro();
    atualizarHorarios();

    agendamento.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

console.log("Club da Barba iniciado com sucesso!");
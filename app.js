/* ==========================================================================
   Z-OPS — Controle & Relatórios de Preventiva de TI (58 Setores • 12x36)
   ========================================================================== */

const STORAGE_KEY = 'zops_preventiva_ti_v3';
const SESSION_KEY = 'zops_preventiva_session_v3';

const SETORES_MATERNIDADE_INICIAIS = [
    { nome: 'ALA CIRURGICA', regraTurno: 'noite', funcPadrao: 'f2' },
    { nome: 'ALMOXARIFADO FARMACIA', regraTurno: 'qualquer', funcPadrao: 'f3' },
    { nome: 'ALMOXARIFADO GERAL', regraTurno: 'qualquer', funcPadrao: 'f3' },
    { nome: 'ALOJAMENTO CONJUNTO ROSA', regraTurno: 'noite', funcPadrao: 'f4' },
    { nome: 'ALOJAMENTO CONJUNTO VIOLETA', regraTurno: 'noite', funcPadrao: 'f4' },
    { nome: 'AUDITORIO', regraTurno: 'qualquer', funcPadrao: 'f4' },
    { nome: 'BANCO DE LEITE', regraTurno: 'noite', funcPadrao: 'f4' },
    { nome: 'CAF', regraTurno: 'qualquer', funcPadrao: 'f3' },
    { nome: 'CARTÓRIO', regraTurno: 'tarde', funcPadrao: 'f1' },
    { nome: 'CENTRO DE MATERIAL ESTERIL - CME', regraTurno: 'noite', funcPadrao: 'f2' },
    { nome: 'CENTRO DE PARTO NORMAL - CPN', regraTurno: 'noite', funcPadrao: 'f2' },
    { nome: 'CENTRO OBSTETRICO - CO', regraTurno: 'noite', funcPadrao: 'f2' },
    { nome: 'CONSULTORIO TRIAGEM', regraTurno: 'noite', funcPadrao: 'f2' },
    { nome: 'CONSULTORIOS 01 - AMBULATORIO', regraTurno: 'noite', funcPadrao: 'f2' },
    { nome: 'CONSULTORIOS 02 - EMERGENCIA', regraTurno: 'noite', funcPadrao: 'f2' },
    { nome: 'CONSULTORIOS 03 - ESPECIALIZADO', regraTurno: 'noite', funcPadrao: 'f2' },
    { nome: 'CONTROLADORIA/CONTAS MEDICAS', regraTurno: 'tarde', funcPadrao: 'f1' },
    { nome: 'COORDENAÇÃO ALCON', regraTurno: 'qualquer', funcPadrao: 'f3' },
    { nome: 'PRESCRIÇÃO MÉDICA NEONATAL - 2° ANDAR', regraTurno: 'qualquer', funcPadrao: 'f3' },
    { nome: 'COORDENAÇÃO BLOCO NEO', regraTurno: 'qualquer', funcPadrao: 'f3' },
    { nome: 'COORDENAÇÃO CENTRO DE PARTO NORMAL - CPN', regraTurno: 'qualquer', funcPadrao: 'f3' },
    { nome: 'COORDENAÇÃO CENTRO OBSTETRICO - CO', regraTurno: 'qualquer', funcPadrao: 'f3' },
    { nome: 'COORDENAÇÃO MÉDICA - 3° ANDAR', regraTurno: 'tarde', funcPadrao: 'f1' },
    { nome: 'COORDENAÇÃO NIR', regraTurno: 'qualquer', funcPadrao: 'f3' },
    { nome: 'CUIDADOS INTERMEDIARIOS - CI', regraTurno: 'noite', funcPadrao: 'f4' },
    { nome: 'DIRETORIA GERAL', regraTurno: 'tarde', funcPadrao: 'f1' },
    { nome: 'DIRETORIA TÉCNICA', regraTurno: 'tarde', funcPadrao: 'f1' },
    { nome: 'GERÊNCIA OPERACIONAL', regraTurno: 'tarde', funcPadrao: 'f1' },
    { nome: 'COORDENAÇÃO MULTIDISCIPLINAR', regraTurno: 'qualquer', funcPadrao: 'f3' },
    { nome: 'ESTABILIZAÇÃO', regraTurno: 'noite', funcPadrao: 'f2' },
    { nome: 'FARMACIA SATELITE - TÉRREO', regraTurno: 'noite', funcPadrao: 'f2' },
    { nome: 'FARMACIA SATELITE- 1° ANDAR', regraTurno: 'noite', funcPadrao: 'f4' },
    { nome: 'FARMACIA SATELITE - 2° ANDAR', regraTurno: 'noite', funcPadrao: 'f4' },
    { nome: 'FATURAMENTO/SAME', regraTurno: 'tarde', funcPadrao: 'f1' },
    { nome: 'FOLLOW-UP/FISIOTERAPIA - 1° ANDAR', regraTurno: 'noite', funcPadrao: 'f4' },
    { nome: 'TESTES DE BEBÊ/FONOAUDIOLOGIA - 2° ANDAR', regraTurno: 'noite', funcPadrao: 'f4' },
    { nome: 'LACTARIO - 2° ANDAR', regraTurno: 'noite', funcPadrao: 'f4' },
    { nome: 'MANUTENÇÃO/PATRIMONIO - TÉRREO', regraTurno: 'qualquer', funcPadrao: 'f3' },
    { nome: 'NIR - 2° ANDAR', regraTurno: 'qualquer', funcPadrao: 'f3' },
    { nome: 'NUTRIÇÃO CLINICA - 2° ANDAR', regraTurno: 'qualquer', funcPadrao: 'f3' },
    { nome: 'OBSERVAÇÃO - TÉRREO', regraTurno: 'noite', funcPadrao: 'f2' },
    { nome: 'PSICOLOGIA - 2° ANDAR', regraTurno: 'qualquer', funcPadrao: 'f3' },
    { nome: 'QUALIDADE/OUVIDORIA/NEP/NSP - 3° ANDAR', regraTurno: 'tarde', funcPadrao: 'f1' },
    { nome: 'RADIOLOGIA - 1° ANDAR', regraTurno: 'noite', funcPadrao: 'f2' },
    { nome: 'RECEPÇÃO URG/EMERG - TÉRREO', regraTurno: 'noite', funcPadrao: 'f2' },
    { nome: 'RH/DP - 3° ANDAR', regraTurno: 'tarde', funcPadrao: 'f1' },
    { nome: 'ROUPARIA/HIGIENIZAÇÃO - TÉRREO', regraTurno: 'qualquer', funcPadrao: 'f3' },
    { nome: 'SALA DE REUNIÃO - 3° ANDAR', regraTurno: 'tarde', funcPadrao: 'f1' },
    { nome: 'SALA DE VACINA - 2° ANDAR', regraTurno: 'noite', funcPadrao: 'f4' },
    { nome: 'SCIH/VIEP - 3° ANDAR', regraTurno: 'tarde', funcPadrao: 'f1' },
    { nome: 'SECRETARIO EXECUTIVO - 3° ANDAR', regraTurno: 'tarde', funcPadrao: 'f1' },
    { nome: 'SERVIÇO SOCIAL - TÉRREO', regraTurno: 'tarde', funcPadrao: 'f1' },
    { nome: 'SESMT - 3° ANDAR', regraTurno: 'tarde', funcPadrao: 'f1' },
    { nome: 'TECNOLOGIA DA INFORMAÇÃO - TI - 3° ANDAR', regraTurno: 'tarde', funcPadrao: 'f1' },
    { nome: 'UCINCA - 1° ANDAR', regraTurno: 'noite', funcPadrao: 'f4' },
    { nome: 'UCINCO -1° ANDAR', regraTurno: 'noite', funcPadrao: 'f4' },
    { nome: 'ULTRASSONOGRAFIA - USG - TÉRREO', regraTurno: 'noite', funcPadrao: 'f2' },
    { nome: 'UTIN - 1° ANDAR', regraTurno: 'noite', funcPadrao: 'f4' }
];

let estado = null;
let dataInicio = inicioMesISO();
let dataFim = fimMesISO();
let filtroTurnoGlobal = 'todos'; // 'todos' | 'tarde' | 'noite'
let filtroRapidoEscala = 'todos';
let filtroEmp = 'todos';

// Modo Técnico
let modoFuncionario = null;

// Modal Ficha & Canvas de Assinatura
let fichaAtual = null;
let sigStrokes = [];
let desenhando = false;

/* ===================== UTILITÁRIOS ===================== */
function hojeISO() {
    const d = new Date();
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function inicioMesISO() {
    const d = new Date();
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-01`;
}

function fimMesISO() {
    const d = new Date();
    const ult = new Date(d.getFullYear(), d.getMonth() + 1, 0);
    const p = n => String(n).padStart(2, '0');
    return `${ult.getFullYear()}-${p(ult.getMonth() + 1)}-${p(ult.getDate())}`;
}

function fmtDataBR(iso) {
    if (!iso) return '—';
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
}

function toBase64Url(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(str) {
    let b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
}

function escapeHtml(str = '') {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function labelRegraTurno(r) {
    if (r === 'noite') return '🌙 Somente Noite';
    if (r === 'tarde') return '☀️ Somente Tarde';
    return '🔄 Qualquer Turno';
}

function novaMaquinaVazia(base = {}) {
    return {
        dsk: base.dsk || '',
        modelo: base.modelo || '',
        monitor: base.monitor || '',
        patrimonio: base.patrimonio || '',
        disco: false,
        hardware: false,
        software: false,
        atualizacoes: false,
        status: 'ok',
        obs: '',
        chamado: ''
    };
}

function strokesParaSvg(strokes) {
    if (!strokes || !strokes.length) return '';
    const paths = strokes
        .filter(st => st.length > 1)
        .map(st => {
            const d = st.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt[0]},${pt[1]}`).join(' ');
            return `<path d="${d}" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
        }).join('');
    if (!paths) return '';
    return `<svg viewBox="0 0 560 145" xmlns="http://www.w3.org/2000/svg">${paths}</svg>`;
}

/* ===================== ESTADO INICIAL & STORAGE ===================== */
function criarEstadoInicial() {
    const funcionarios = [
        { id: 'f1', nome: 'Técnico 01 (Tarde)', cargo: 'Técnico de TI', turno: 'tarde', escala: 'par' },
        { id: 'f2', nome: 'Técnico 02 (Noite)', cargo: 'Técnico de TI', turno: 'noite', escala: 'par' },
        { id: 'f3', nome: 'Técnico 03 (Tarde)', cargo: 'Técnico de TI', turno: 'tarde', escala: 'impar' },
        { id: 'f4', nome: 'Técnico 04 (Noite)', cargo: 'Técnico de TI', turno: 'noite', escala: 'impar' }
    ];

    const setores = SETORES_MATERNIDADE_INICIAIS.map((item, idx) => ({
        id: `s${idx + 1}`,
        nome: item.nome,
        regraTurno: item.regraTurno,
        funcId: item.funcPadrao
    }));

    return {
        organizacao: 'Maternidade — Preventiva de TI',
        gerente: { usuario: 'gerente', senha: '1234' },
        funcionarios,
        setores,
        registros: [],   // Histórico de execuções por data
        inventario: {}   // Memória de máquinas por setorId
    };
}

function carregarEstado() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        estado = raw ? JSON.parse(raw) : criarEstadoInicial();
        if (!estado.setores || !estado.funcionarios) estado = criarEstadoInicial();
        if (!estado.registros) estado.registros = [];
        if (!estado.inventario) estado.inventario = {};
    } catch {
        estado = criarEstadoInicial();
    }
    salvarEstado();
}

function salvarEstado() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
}

function getRegistroNoPeriodo(setorId, listaRegistros, ini, fim) {
    const matches = listaRegistros.filter(r => r.setorId === setorId && r.data >= ini && r.data <= fim);
    if (!matches.length) return null;
    matches.sort((a, b) => (a.data > b.data ? -1 : 1));
    return matches[0];
}

function setorPassaFiltroTurno(setor, funcMap) {
    if (filtroTurnoGlobal === 'todos') return true;
    const f = funcMap[setor.funcId];
    if (setor.regraTurno === filtroTurnoGlobal) return true;
    if (setor.regraTurno === 'qualquer' && f && f.turno === filtroTurnoGlobal) return true;
    return false;
}

/* ===================== INICIALIZAÇÃO & ROTAS ===================== */
window.addEventListener('DOMContentLoaded', () => {
    carregarEstado();
    inicializarCanvasAssinatura();

    const hash = window.location.hash || '';
    if (hash.startsWith('#emp=')) {
        try {
            iniciarModoFuncionario(fromBase64Url(hash.slice(5)));
            return;
        } catch {
            mostrarToast('Link operacional inválido.');
        }
    }

    if (hash.startsWith('#ret=')) {
        try {
            sessionStorage.setItem('zops_ret_pendente', JSON.stringify(fromBase64Url(hash.slice(5))));
            history.replaceState(null, '', window.location.pathname);
        } catch {
            mostrarToast('Não foi possível ler o link de retorno.');
        }
    }

    if (sessionStorage.getItem(SESSION_KEY) === 'ok') {
        processarRetornoPendente();
        abrirPainelGestor();
    } else {
        mostrarTelaLogin();
    }
});

function mesclarRegistrosImportados(novos) {
    let qtd = 0;
    (novos || []).forEach(reg => {
        const idx = estado.registros.findIndex(x => x.setorId === reg.setorId && x.data === reg.data);
        if (idx >= 0) estado.registros[idx] = reg;
        else estado.registros.push(reg);

        if (reg.maquinas && reg.maquinas.length) {
            estado.inventario[reg.setorId] = reg.maquinas.map(m => ({
                dsk: m.dsk, modelo: m.modelo, monitor: m.monitor, patrimonio: m.patrimonio
            }));
        }
        qtd++;
    });
    salvarEstado();
    return qtd;
}

function processarRetornoPendente() {
    const raw = sessionStorage.getItem('zops_ret_pendente');
    if (!raw) return;
    try {
        const ret = JSON.parse(raw);
        const qtd = mesclarRegistrosImportados(ret.registros || []);
        mostrarToast(`${qtd} ficha(s) de ${ret.fn || 'técnico'} importada(s)!`);
    } finally {
        sessionStorage.removeItem('zops_ret_pendente');
    }
}

/* ===================== LOGIN ===================== */
function mostrarTelaLogin() {
    document.getElementById('viewLogin').classList.remove('hidden');
    document.getElementById('viewGestor').classList.add('hidden');
    document.getElementById('viewFuncionario').classList.add('hidden');
}

function fazerLogin(e) {
    e.preventDefault();
    const u = document.getElementById('loginUsuario').value.trim();
    const s = document.getElementById('loginSenha').value;
    if (u === estado.gerente.usuario && s === estado.gerente.senha) {
        sessionStorage.setItem(SESSION_KEY, 'ok');
        document.getElementById('loginErro').classList.add('hidden');
        processarRetornoPendente();
        abrirPainelGestor();
    } else {
        document.getElementById('loginErro').classList.remove('hidden');
    }
}

function fazerLogout() {
    sessionStorage.removeItem(SESSION_KEY);
    mostrarTelaLogin();
}

function abrirPainelGestor() {
    document.getElementById('viewLogin').classList.add('hidden');
    document.getElementById('viewFuncionario').classList.add('hidden');
    document.getElementById('viewGestor').classList.remove('hidden');

    document.getElementById('tituloOrganizacao').textContent = estado.organizacao;
    document.getElementById('filtroDataInicio').value = dataInicio;
    document.getElementById('filtroDataFim').value = dataFim;
    renderTudoGestor();
}

function abrirAbaGestor(aba) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === aba));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `aba-${aba}`));
}

/* ===================== PERÍODO LIVRE & TURNO GLOBAL ===================== */
function atualizarPeriodoLivre() {
    const ini = document.getElementById('filtroDataInicio').value;
    const fim = document.getElementById('filtroDataFim').value;
    if (ini && fim && ini <= fim) {
        dataInicio = ini;
        dataFim = fim;
        renderTudoGestor();
    }
}

function aplicarAtalhoPeriodo(dias) {
    const fim = new Date();
    const ini = new Date();
    ini.setDate(fim.getDate() - (dias - 1));
    const p = n => String(n).padStart(2, '0');
    dataInicio = `${ini.getFullYear()}-${p(ini.getMonth() + 1)}-${p(ini.getDate())}`;
    dataFim = hojeISO();
    document.getElementById('filtroDataInicio').value = dataInicio;
    document.getElementById('filtroDataFim').value = dataFim;
    renderTudoGestor();
}

function aplicarAtalhoMesAtual() {
    dataInicio = inicioMesISO();
    dataFim = fimMesISO();
    document.getElementById('filtroDataInicio').value = dataInicio;
    document.getElementById('filtroDataFim').value = dataFim;
    renderTudoGestor();
}

function setFiltroTurnoGlobal(turno) {
    filtroTurnoGlobal = turno;
    document.querySelectorAll('.period-type-btn').forEach(b => b.classList.toggle('active', b.dataset.turno === turno));
    renderTudoGestor();
}

/* ===================== RENDER GERAL & RELATÓRIOS ===================== */
function renderTudoGestor() {
    const diaHoje = new Date().getDate();
    const paridade = diaHoje % 2 === 0 ? 'par' : 'impar';
    const pill = document.getElementById('badgeParidadeHoje');
    pill.className = `parity-pill ${paridade}`;
    pill.textContent = `Hoje (Dia ${diaHoje}): ${paridade === 'par' ? 'DIA PAR' : 'DIA ÍMPAR'} (12x36)`;

    const labelTurno = filtroTurnoGlobal === 'todos' ? 'Tarde + Noite' : (filtroTurnoGlobal === 'tarde' ? 'Somente Tarde' : 'Somente Noite');
    document.getElementById('printTitulo').textContent = `${estado.organizacao} — Relatório Preventivo`;
    document.getElementById('printSubtitulo').textContent = `Período: ${fmtDataBR(dataInicio)} até ${fmtDataBR(dataFim)} • Turno: ${labelTurno}`;

    renderResumoTopo();
    renderRelatorios();
    popularSelectFiltroFunc();
    renderLinksEquipe();
    renderEscalaManual();
    renderSetoresConfig();
    renderEquipe();
}

function getDadosConsolidados() {
    const funcMap = Object.fromEntries(estado.funcionarios.map(f => [f.id, f]));
    const setoresVisiveis = estado.setores.filter(s => setorPassaFiltroTurno(s, funcMap));

    let concluidos = 0;
    let totalMaquinas = 0;
    let maqOk = 0;
    let maqProb = 0;
    const falhas = { disco: 0, hardware: 0, software: 0, atualizacoes: 0 };
    const ocorrencias = [];

    const itens = setoresVisiveis.map(s => {
        const reg = getRegistroNoPeriodo(s.id, estado.registros, dataInicio, dataFim);
        const assinado = Boolean(reg && reg.assinaturaSvg);
        if (assinado) concluidos++;

        if (reg && reg.maquinas) {
            reg.maquinas.forEach(m => {
                totalMaquinas++;
                if (m.status === 'problema') {
                    maqProb++;
                    if (!m.disco) falhas.disco++;
                    if (!m.hardware) falhas.hardware++;
                    if (!m.software) falhas.software++;
                    if (!m.atualizacoes) falhas.atualizacoes++;
                } else {
                    maqOk++;
                }
                if (m.status === 'problema' || (m.chamado && m.chamado.trim())) {
                    ocorrencias.push({ setor: s.nome, data: reg.data, tecnico: reg.tecnicoNome || '—', ...m });
                }
            });
        }

        return { setor: s, reg, assinado, func: funcMap[s.funcId] };
    });

    const total = setoresVisiveis.length;
    const faltam = total - concluidos;
    const pctFeito = total ? Math.round((concluidos / total) * 100) : 0;
    const pctFalta = 100 - pctFeito;

    return { itens, total, concluidos, faltam, pctFeito, pctFalta, totalMaquinas, maqOk, maqProb, falhas, ocorrencias, funcMap };
}

function renderResumoTopo() {
    const d = getDadosConsolidados();
    const badge = document.getElementById('badgeAlertas');
    badge.textContent = d.ocorrencias.length;
    badge.classList.toggle('hidden', d.ocorrencias.length === 0);

    document.getElementById('resumoPreventivaTopo').innerHTML = `
        <div class="stat-card success">
            <span>✅ Concluído</span>
            <strong>${d.pctFeito}%</strong>
            <small>${d.concluidos} de ${d.total} setores assinados</small>
        </div>
        <div class="stat-card warn">
            <span>⏳ Falta Concluir</span>
            <strong>${d.pctFalta}%</strong>
            <small>${d.faltam} setores pendentes</small>
        </div>
        <div class="stat-card">
            <span>💻 Máquinas Revisadas</span>
            <strong>${d.totalMaquinas}</strong>
            <small>${d.maqOk} OK • ${d.maqProb} com problema</small>
        </div>
        <div class="stat-card ${d.ocorrencias.length ? 'danger' : ''}">
            <span>🎫 Problemas / Chamados</span>
            <strong>${d.ocorrencias.length}</strong>
            <small>no período selecionado</small>
        </div>
    `;
}

function renderRelatorios() {
    const d = getDadosConsolidados();

    // 1. Produtividade por Técnico
    const prodMap = {};
    estado.funcionarios.forEach(f => {
        prodMap[f.id] = {
            nome: f.nome,
            turno: f.turno,
            escala: f.escala,
            atribuidos: estado.setores.filter(s => s.funcId === f.id).length,
            concluidos: 0,
            maquinas: 0,
            adiantados: 0
        };
    });

    d.itens.forEach(({ setor, reg, assinado }) => {
        if (!reg) return;
        const execId = reg.tecnicoId && prodMap[reg.tecnicoId] ? reg.tecnicoId : setor.funcId;
        if (execId && prodMap[execId]) {
            if (assinado) prodMap[execId].concluidos++;
            prodMap[execId].maquinas += (reg.maquinas || []).length;
            if (assinado && setor.funcId && execId !== setor.funcId) {
                prodMap[execId].adiantados++;
            }
        }
    });

    document.getElementById('tabelaProdutividadeEquipe').innerHTML = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Técnico</th>
                    <th>Turno / 12x36</th>
                    <th>Setores na fila</th>
                    <th>Concluídos</th>
                    <th>Adiantou de colega</th>
                    <th>Máquinas revisadas</th>
                </tr>
            </thead>
            <tbody>
                ${Object.values(prodMap).map(p => `
                    <tr>
                        <td><strong>${escapeHtml(p.nome)}</strong></td>
                        <td>${p.turno === 'noite' ? '🌙 Noite' : '☀️ Tarde'} • ${p.escala === 'par' ? 'Dia Par' : 'Dia Ímpar'}</td>
                        <td>${p.atribuidos}</td>
                        <td><strong style="color:var(--success)">${p.concluidos}</strong></td>
                        <td>${p.adiantados ? `<span class="pill mine">⚡ +${p.adiantados}</span>` : '0'}</td>
                        <td><strong>${p.maquinas}</strong></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;

    // 2. Raio-X de Problemas
    const maxFalha = Math.max(1, d.falhas.disco, d.falhas.hardware, d.falhas.software, d.falhas.atualizacoes);
    const itensRaioX = [
        { label: 'Disco', val: d.falhas.disco },
        { label: 'Hardware', val: d.falhas.hardware },
        { label: 'Software', val: d.falhas.software },
        { label: 'Atualizações', val: d.falhas.atualizacoes }
    ];
    document.getElementById('raioXProblemas').innerHTML = d.maqProb === 0
        ? `<p class="subtitle">Nenhuma máquina marcada com problema neste período.</p>`
        : itensRaioX.map(item => `
            <div class="bar-row">
                <div class="bar-row-head"><span>${item.label}</span><span>${item.val} ocorrência(s)</span></div>
                <div class="progress-track"><div class="progress-fill danger" style="width:${Math.round((item.val / maxFalha) * 100)}%"></div></div>
            </div>
        `).join('');

    // 3. Gargalo por Turno (Tarde vs Noite vs Qualquer)
    const grupos = [
        { key: 'tarde', label: '☀️ Somente Tarde' },
        { key: 'noite', label: '🌙 Somente Noite' },
        { key: 'qualquer', label: '🔄 Qualquer Turno' }
    ];
    document.getElementById('gargaloTurnos').innerHTML = grupos.map(g => {
        const sub = estado.setores.filter(s => s.regraTurno === g.key);
        const feitos = sub.filter(s => {
            const r = getRegistroNoPeriodo(s.id, estado.registros, dataInicio, dataFim);
            return Boolean(r && r.assinaturaSvg);
        }).length;
        const pct = sub.length ? Math.round((feitos / sub.length) * 100) : 0;
        return `
            <div class="bar-row">
                <div class="bar-row-head">
                    <span>${g.label}</span>
                    <span>${feitos}/${sub.length} (${pct}% • faltam ${sub.length - feitos})</span>
                </div>
                <div class="progress-track"><div class="progress-fill success" style="width:${pct}%"></div></div>
            </div>
        `;
    }).join('');

    // 4. Fila de Problemas & Chamados
    const elOcorr = document.getElementById('listaOcorrencias');
    elOcorr.innerHTML = d.ocorrencias.length ? d.ocorrencias.map(o => `
        <div class="ocorrencia-item ${o.status}">
            <div>
                <strong>${escapeHtml(o.setor)}</strong> — ${escapeHtml(o.dsk || 'Sem DSK')} ${o.patrimonio ? `(${escapeHtml(o.patrimonio)})` : ''}
                <p class="subtitle">Data: ${fmtDataBR(o.data)} • Técnico: ${escapeHtml(o.tecnico)} • Modelo: ${escapeHtml(o.modelo || '—')}</p>
                ${o.obs ? `<p style="font-size:0.84rem; margin-top:4px;">Obs: ${escapeHtml(o.obs)}</p>` : ''}
            </div>
            <div class="inline-actions">
                ${o.chamado ? `<span class="pill mine">🎫 Chamado: ${escapeHtml(o.chamado)}</span>` : ''}
                <span class="pill ${o.status === 'problema' ? 'danger' : 'success'}">${o.status === 'problema' ? '🚨 Problema' : '✅ OK'}</span>
            </div>
        </div>
    `).join('') : `<p class="subtitle">Nenhum problema ou chamado registrado neste período.</p>`;

    // 5. Detalhamento & Assinaturas por Setor
    const filtroSt = document.getElementById('filtroRelatorioStatus').value;
    const lista = d.itens.filter(x => {
        if (filtroSt === 'faltam') return !x.assinado;
        if (filtroSt === 'concluidos') return x.assinado;
        return true;
    });

    document.getElementById('resumoPorSetor').innerHTML = lista.map(({ setor, reg, assinado, func }) => `
        <div class="resumo-setor-row">
            <div>
                <strong>${escapeHtml(setor.nome)}</strong>
                <p class="subtitle">
                    ${labelRegraTurno(setor.regraTurno)} •
                    Responsável: ${escapeHtml(func?.nome || '—')}
                    ${reg ? ` • Executado em <strong>${fmtDataBR(reg.data)}</strong> por <strong>${escapeHtml(reg.tecnicoNome || '—')}</strong> (${(reg.maquinas || []).length} máq.)` : ''}
                </p>
            </div>
            <div class="inline-actions">
                ${assinado ? `
                    <div class="sig-preview-box">
                        ${reg.assinaturaSvg}
                        <small style="font-size:0.7rem; color:var(--muted);">${escapeHtml(reg.assinadoPor || 'Assinado')}</small>
                    </div>
                ` : `<span class="pill qualquer">⏳ Pendente</span>`}
                <button type="button" class="btn secondary small no-print" onclick="abrirModalFicha('${setor.id}')">📝 Ficha</button>
            </div>
        </div>
    `).join('') || `<p class="subtitle">Nenhum setor nesse filtro.</p>`;
}

/* ===================== EXPORTAR CSV (EXCEL) ===================== */
function exportarCSVPreventiva() {
    const d = getDadosConsolidados();
    const linhas = [
        ['Setor', 'Regra Turno', 'Status Setor', 'Data', 'Tecnico', 'Assinado Por', 'Equipamento (DSK)', 'Modelo/Serie', 'Monitor (MT)', 'Patrimonio (MQ)', 'Disco', 'Hardware', 'Software', 'Atualizacoes', 'Status Maquina', 'N Chamado', 'Observacao']
    ];

    d.itens.forEach(({ setor, reg, assinado }) => {
        const stSetor = assinado ? 'CONCLUIDO' : 'PENDENTE';
        if (!reg || !reg.maquinas || !reg.maquinas.length) {
            linhas.push([setor.nome, setor.regraTurno, stSetor, reg?.data || '', reg?.tecnicoNome || '', reg?.assinadoPor || '', '', '', '', '', '', '', '', '', '', '', '']);
        } else {
            reg.maquinas.forEach(m => {
                linhas.push([
                    setor.nome, setor.regraTurno, stSetor, reg.data || '', reg.tecnicoNome || '', reg.assinadoPor || '',
                    m.dsk, m.modelo, m.monitor, m.patrimonio,
                    m.disco ? 'OK' : '', m.hardware ? 'OK' : '', m.software ? 'OK' : '', m.atualizacoes ? 'OK' : '',
                    m.status === 'problema' ? 'PROBLEMA' : 'OK', m.chamado, m.obs
                ]);
            });
        }
    });

    const csv = '\uFEFF' + linhas.map(l => l.map(c => `"${String(c ?? '').replace(/"/g, '""')}"`).join(';')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `Z-OPS-Relatorio-${dataInicio}-a-${dataFim}.csv`;
    a.click();
    mostrarToast('Planilha Excel (.csv) baixada!');
}

/* ===================== ABA 2: ESCALA & LINKS ===================== */
function popularSelectFiltroFunc() {
    const sel = document.getElementById('filtroFuncEscala');
    const atual = sel.value || 'todos';
    sel.innerHTML = `<option value="todos">Todos os técnicos</option>` +
        estado.funcionarios.map(f => `<option value="${f.id}">${escapeHtml(f.nome)} (${f.escala === 'par' ? 'Par' : 'Ímpar'})</option>`).join('');
    sel.value = [...sel.options].some(o => o.value === atual) ? atual : 'todos';
}

function setFiltroRapidoEscala(f) {
    filtroRapidoEscala = f;
    document.querySelectorAll('#chipsFiltroEscala .chip').forEach(c => c.classList.toggle('active', c.dataset.filtro === f));
    renderEscalaManual();
}

function renderEscalaManual() {
    const busca = (document.getElementById('buscaSetorEscala').value || '').trim().toLowerCase();
    const fFunc = document.getElementById('filtroFuncEscala').value;
    const funcMap = Object.fromEntries(estado.funcionarios.map(f => [f.id, f]));

    const filtrados = estado.setores.filter(s => {
        if (!setorPassaFiltroTurno(s, funcMap)) return false;
        const reg = getRegistroNoPeriodo(s.id, estado.registros, dataInicio, dataFim);
        const feito = Boolean(reg && reg.assinaturaSvg);
        const func = funcMap[s.funcId];
        const conflito = func && s.regraTurno !== 'qualquer' && s.regraTurno !== func.turno;

        if (busca && !s.nome.toLowerCase().includes(busca)) return false;
        if (fFunc !== 'todos' && s.funcId !== fFunc) return false;
        if (filtroRapidoEscala === 'faltam' && feito) return false;
        if (filtroRapidoEscala === 'concluidos' && !feito) return false;
        if (filtroRapidoEscala === 'noite' && s.regraTurno !== 'noite') return false;
        if (filtroRapidoEscala === 'tarde' && s.regraTurno !== 'tarde') return false;
        if (filtroRapidoEscala === 'conflito' && !conflito) return false;
        return true;
    });

    document.getElementById('listaEscalaManual').innerHTML = filtrados.map(s => {
        const reg = getRegistroNoPeriodo(s.id, estado.registros, dataInicio, dataFim);
        const feito = Boolean(reg && reg.assinaturaSvg);
        const func = funcMap[s.funcId];
        const conflito = func && s.regraTurno !== 'qualquer' && s.regraTurno !== func.turno;

        return `
            <div class="escala-item ${feito ? 'done' : ''} ${conflito ? 'conflict' : ''}">
                <div class="escala-item-head">
                    <div>
                        <strong>${escapeHtml(s.nome)}</strong>
                        <div style="margin-top:4px; display:flex; gap:5px; flex-wrap:wrap;">
                            <span class="pill ${feito ? 'success' : 'qualquer'}">${feito ? `✍️ Assinado (${fmtDataBR(reg.data)})` : '⏳ Pendente'}</span>
                            <span class="pill ${s.regraTurno}">${labelRegraTurno(s.regraTurno)}</span>
                        </div>
                    </div>
                    <button type="button" class="btn secondary small no-print" onclick="abrirModalFicha('${s.id}')">📝 Ficha</button>
                </div>

                ${conflito ? `<div class="conflict-banner">⚠️ Conflito: setor ${labelRegraTurno(s.regraTurno)} atribuído a técnico da ${func.turno === 'noite' ? 'Noite' : 'Tarde'}.</div>` : ''}

                <div class="escala-controls no-print">
                    <label>
                        Responsável
                        <select onchange="alterarSetorCampo('${s.id}', 'funcId', this.value)">
                            <option value="">— Sem técnico —</option>
                            ${estado.funcionarios.map(f => `<option value="${f.id}" ${s.funcId === f.id ? 'selected' : ''}>${escapeHtml(f.nome)} (${f.turno === 'noite' ? 'Noite' : 'Tarde'})</option>`).join('')}
                        </select>
                    </label>
                    <label>
                        Regra de turno
                        <select onchange="alterarSetorCampo('${s.id}', 'regraTurno', this.value)">
                            <option value="noite" ${s.regraTurno === 'noite' ? 'selected' : ''}>🌙 Somente Noite</option>
                            <option value="tarde" ${s.regraTurno === 'tarde' ? 'selected' : ''}>☀️ Somente Tarde</option>
                            <option value="qualquer" ${s.regraTurno === 'qualquer' ? 'selected' : ''}>🔄 Qualquer Turno</option>
                        </select>
                    </label>
                </div>
            </div>
        `;
    }).join('') || `<p class="subtitle">Nenhum setor encontrado.</p>`;
}

function alterarSetorCampo(setorId, campo, valor) {
    const s = estado.setores.find(x => x.id === setorId);
    if (!s) return;
    s[campo] = valor;
    salvarEstado();
    renderTudoGestor();
}

function distribuirEquilibrado() {
    const noite = estado.funcionarios.filter(f => f.turno === 'noite');
    const tarde = estado.funcionarios.filter(f => f.turno === 'tarde');
    const todos = estado.funcionarios;
    if (!todos.length) return;

    const carga = Object.fromEntries(todos.map(f => [f.id, 0]));
    const menor = (pool) => (pool.length ? pool : todos).reduce((a, b) => carga[b.id] < carga[a.id] ? b : a);

    [...estado.setores]
        .sort((a, b) => (a.regraTurno === 'qualquer' ? 1 : 0) - (b.regraTurno === 'qualquer' ? 1 : 0))
        .forEach(s => {
            const esc = s.regraTurno === 'noite' ? menor(noite) : s.regraTurno === 'tarde' ? menor(tarde) : menor(todos);
            s.funcId = esc.id;
            carga[esc.id]++;
        });

    salvarEstado();
    renderTudoGestor();
    mostrarToast('Setores redistribuídos de forma equilibrada!');
}

/* ===================== LINKS DOS TÉCNICOS ===================== */
function gerarLinkFuncionario(func) {
    const payload = {
        o: estado.organizacao,
        ini: dataInicio,
        fim: dataFim,
        fi: func.id,
        fn: func.nome,
        ft: func.turno,
        fe: func.escala,
        fs: estado.funcionarios.map(f => ({ i: f.id, n: f.nome })),
        s: estado.setores.map(s => {
            const reg = getRegistroNoPeriodo(s.id, estado.registros, dataInicio, dataFim);
            return { i: s.id, n: s.nome, r: s.regraTurno, f: s.funcId, ok: Boolean(reg && reg.assinaturaSvg), dt: reg?.data || '' };
        })
    };
    const base = window.location.href.split('#')[0];
    return `${base}#emp=${toBase64Url(payload)}`;
}

function renderLinksEquipe() {
    document.getElementById('listaLinksEquipe').innerHTML = estado.funcionarios.map(f => {
        const meus = estado.setores.filter(s => s.funcId === f.id);
        const feitos = meus.filter(s => Boolean(getRegistroNoPeriodo(s.id, estado.registros, dataInicio, dataFim)?.assinaturaSvg)).length;
        return `
            <div class="link-card">
                <div>
                    <strong>${escapeHtml(f.nome)}</strong>
                    <p class="subtitle">${f.turno === 'noite' ? '🌙 Noite 12h' : '☀️ Tarde 12h'} • ${f.escala === 'par' ? 'Dia Par' : 'Dia Ímpar'}</p>
                    <p class="subtitle" style="margin-top:4px;"><strong>${meus.length}</strong> setores • <strong>${meus.length - feitos}</strong> faltando</p>
                </div>
                <div class="inline-actions">
                    <button class="btn primary small" onclick="enviarLinkWhatsApp('${f.id}')">💬 WhatsApp</button>
                    <button class="btn secondary small" onclick="copiarLinkFunc('${f.id}')">📋 Copiar</button>
                    <button class="btn secondary small" onclick="abrirLinkFunc('${f.id}')">🔗 Abrir</button>
                </div>
            </div>
        `;
    }).join('');
}

function copiarLinkFunc(id) {
    const f = estado.funcionarios.find(x => x.id === id);
    if (!f) return;
    navigator.clipboard.writeText(gerarLinkFuncionario(f)).then(() => mostrarToast(`Link de ${f.nome} copiado!`));
}

function abrirLinkFunc(id) {
    const f = estado.funcionarios.find(x => x.id === id);
    if (f) window.open(gerarLinkFuncionario(f), '_blank');
}

function enviarLinkWhatsApp(id) {
    const f = estado.funcionarios.find(x => x.id === id);
    if (!f) return;
    const msg = `Olá, ${f.nome}! Segue o painel Z-OPS de Preventiva (${fmtDataBR(dataInicio)} a ${fmtDataBR(dataFim)}):\n${gerarLinkFuncionario(f)}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
}

/* ===================== ABA 3 & 4: SETORES E EQUIPE ===================== */
function adicionarSetor() {
    const nome = document.getElementById('novoSetorNome').value.trim().toUpperCase();
    const regraTurno = document.getElementById('novoSetorTurno').value;
    if (!nome) return mostrarToast('Digite o nome do setor.');
    estado.setores.unshift({ id: `s_${Date.now()}`, nome, regraTurno, funcId: estado.funcionarios[0]?.id || '' });
    document.getElementById('novoSetorNome').value = '';
    salvarEstado();
    renderTudoGestor();
    mostrarToast('Setor adicionado!');
}

function renderSetoresConfig() {
    const busca = (document.getElementById('buscaSetorConfig')?.value || '').trim().toLowerCase();
    const lista = estado.setores.filter(s => !busca || s.nome.toLowerCase().includes(busca));
    document.getElementById('listaSetoresConfig').innerHTML = lista.map(s => `
        <div class="sector-config-card">
            <input type="text" value="${escapeHtml(s.nome)}" onchange="alterarSetorCampo('${s.id}', 'nome', this.value)" style="font-weight:700;">
            <div class="inline-actions">
                <select style="flex:1;" onchange="alterarSetorCampo('${s.id}', 'regraTurno', this.value)">
                    <option value="noite" ${s.regraTurno === 'noite' ? 'selected' : ''}>🌙 Somente Noite</option>
                    <option value="tarde" ${s.regraTurno === 'tarde' ? 'selected' : ''}>☀️ Somente Tarde</option>
                    <option value="qualquer" ${s.regraTurno === 'qualquer' ? 'selected' : ''}>🔄 Qualquer Turno</option>
                </select>
                <button type="button" class="btn danger small" onclick="removerSetor('${s.id}')">🗑️</button>
            </div>
        </div>
    `).join('');
}

function removerSetor(id) {
    if (!confirm('Remover este setor?')) return;
    estado.setores = estado.setores.filter(s => s.id !== id);
    salvarEstado();
    renderTudoGestor();
}

function adicionarFuncionario() {
    const nome = document.getElementById('novoFuncNome').value.trim();
    const cargo = document.getElementById('novoFuncCargo').value.trim() || 'Técnico de TI';
    const turno = document.getElementById('novoFuncTurno').value;
    const escala = document.getElementById('novoFuncEscala').value;
    if (!nome) return mostrarToast('Informe o nome.');
    estado.funcionarios.push({ id: `f_${Date.now()}`, nome, cargo, turno, escala });
    document.getElementById('novoFuncNome').value = '';
    document.getElementById('novoFuncCargo').value = '';
    salvarEstado();
    renderTudoGestor();
    mostrarToast('Técnico adicionado!');
}

function renderEquipe() {
    document.getElementById('listaEquipe').innerHTML = estado.funcionarios.map(f => `
        <div class="equipe-row">
            <input type="text" value="${escapeHtml(f.nome)}" onchange="atualizarFunc('${f.id}', 'nome', this.value)">
            <input type="text" value="${escapeHtml(f.cargo)}" onchange="atualizarFunc('${f.id}', 'cargo', this.value)">
            <select onchange="atualizarFunc('${f.id}', 'turno', this.value)">
                <option value="tarde" ${f.turno === 'tarde' ? 'selected' : ''}>☀️ Tarde (12h)</option>
                <option value="noite" ${f.turno === 'noite' ? 'selected' : ''}>🌙 Noite (12h)</option>
            </select>
            <select onchange="atualizarFunc('${f.id}', 'escala', this.value)">
                <option value="par" ${f.escala === 'par' ? 'selected' : ''}>📅 Dia Par</option>
                <option value="impar" ${f.escala === 'impar' ? 'selected' : ''}>📅 Dia Ímpar</option>
            </select>
            <button type="button" class="btn danger small" onclick="removerFunc('${f.id}')">🗑️</button>
        </div>
    `).join('');
}

function atualizarFunc(id, campo, valor) {
    const f = estado.funcionarios.find(x => x.id === id);
    if (!f) return;
    f[campo] = valor.trim();
    salvarEstado();
    renderTudoGestor();
}

function removerFunc(id) {
    if (!confirm('Remover técnico da equipe?')) return;
    estado.funcionarios = estado.funcionarios.filter(f => f.id !== id);
    estado.setores.forEach(s => { if (s.funcId === id) s.funcId = ''; });
    salvarEstado();
    renderTudoGestor();
}

/* ===================== MODO TÉCNICO (VÊ TODOS OS 58 SETORES) ===================== */
function iniciarModoFuncionario(payload) {
    const cacheKey = `zops_emp_v3_${payload.ini}_${payload.fim}_${payload.fi}`;
    let locais = [];
    try { locais = JSON.parse(localStorage.getItem(cacheKey) || '[]'); } catch { locais = []; }

    modoFuncionario = { payload, cacheKey, registrosLocais: locais };
    document.getElementById('viewLogin').classList.add('hidden');
    document.getElementById('viewGestor').classList.add('hidden');
    document.getElementById('viewFuncionario').classList.remove('hidden');

    document.getElementById('empTituloOrg').textContent = payload.o || 'Z-OPS Preventiva';
    document.getElementById('empSubtitulo').textContent = `Período: ${fmtDataBR(payload.ini)} até ${fmtDataBR(payload.fim)}`;
    document.getElementById('empBadgeTurno').textContent = `${payload.ft === 'noite' ? '🌙 Noite' : '☀️ Tarde'} • ${payload.fe === 'par' ? 'Dia Par' : 'Dia Ímpar'}`;
    document.getElementById('empNomeBanner').textContent = `⭐ ${payload.fn}`;

    renderModoFuncionario();
}

function setFiltroEmp(f) {
    filtroEmp = f;
    document.querySelectorAll('#chipsFiltroEmp .chip').forEach(c => c.classList.toggle('active', c.dataset.filtro === f));
    renderModoFuncionario();
}

function renderModoFuncionario() {
    const { payload, registrosLocais } = modoFuncionario;
    const funcNames = Object.fromEntries((payload.fs || []).map(x => [x.i, x.n]));
    const busca = (document.getElementById('buscaSetorEmp').value || '').trim().toLowerCase();

    const listaCompleta = payload.s.map(s => {
        const regLocal = registrosLocais.find(r => r.setorId === s.i);
        const concluido = Boolean((regLocal && regLocal.assinaturaSvg) || s.ok);
        return { ...s, regLocal, concluido, meu: s.f === payload.fi, respNome: funcNames[s.f] || 'Sem técnico' };
    });

    // Progresso Geral e Meu Progresso
    const totalGeral = listaCompleta.length;
    const feitosGeral = listaCompleta.filter(x => x.concluido).length;
    const pctGeral = totalGeral ? Math.round((feitosGeral / totalGeral) * 100) : 0;

    const meus = listaCompleta.filter(x => x.meu);
    const feitosMeu = meus.filter(x => x.concluido).length;
    const pctMeu = meus.length ? Math.round((feitosMeu / meus.length) * 100) : 0;

    document.getElementById('empProgressoGeralTexto').textContent = `${pctGeral}%`;
    document.getElementById('empBarraGeral').style.width = `${pctGeral}%`;
    document.getElementById('empFaltamGeralTexto').textContent = `${feitosGeral}/${totalGeral} concluídos • Faltam ${totalGeral - feitosGeral}`;

    document.getElementById('empProgressoMeuTexto').textContent = `${pctMeu}%`;
    document.getElementById('empBarraMeu').style.width = `${pctMeu}%`;
    document.getElementById('empFaltamMeuTexto').textContent = `${feitosMeu}/${meus.length} concluídos • Faltam ${meus.length - feitosMeu}`;

    const filtrados = listaCompleta
        .filter(s => {
            if (busca && !s.n.toLowerCase().includes(busca)) return false;
            if (filtroEmp === 'meus' && !s.meu) return false;
            if (filtroEmp === 'faltam' && s.concluido) return false;
            if (filtroEmp === 'adiantar' && (s.meu || s.concluido)) return false;
            if (filtroEmp === 'tarde' && s.r !== 'tarde') return false;
            if (filtroEmp === 'noite' && s.r !== 'noite') return false;
            if (filtroEmp === 'concluidos' && !s.concluido) return false;
            return true;
        })
        .sort((a, b) => (b.meu ? 1 : 0) - (a.meu ? 1 : 0));

    document.getElementById('listaSetoresFuncionario').innerHTML = filtrados.map(s => `
        <div class="emp-sector-card ${s.concluido ? 'done' : ''} ${s.meu ? 'is-mine' : ''}">
            <div class="escala-item-head">
                <div>
                    <strong>${escapeHtml(s.n)}</strong>
                    <div style="margin-top:4px; display:flex; gap:5px; flex-wrap:wrap;">
                        ${s.meu ? `<span class="pill mine">⭐ Seu setor</span>` : `<span class="pill qualquer">👤 ${escapeHtml(s.respNome)}</span>`}
                        <span class="pill ${s.r}">${labelRegraTurno(s.r)}</span>
                        <span class="pill ${s.concluido ? 'success' : 'qualquer'}">${s.concluido ? '✍️ Assinado' : '⏳ Pendente'}</span>
                    </div>
                </div>
                <button type="button" class="btn ${s.meu ? 'primary' : 'secondary'} small" onclick="abrirModalFicha('${s.i}')">
                    ${s.concluido ? '📝 Ver / Editar' : (s.meu ? '📝 Preencher' : '⚡ Adiantar')}
                </button>
            </div>
        </div>
    `).join('') || `<div class="card"><p class="subtitle">Nenhum setor encontrado nesse filtro.</p></div>`;
}

/* ===================== MODAL FICHA PREVENTIVA & ASSINATURA ===================== */
function abrirModalFicha(setorId) {
    let setorNome = '';
    let regExistente = null;
    let tecnicoPadraoId = '';
    let tecnicoPadraoNome = '';

    if (modoFuncionario) {
        const s = modoFuncionario.payload.s.find(x => x.i === setorId);
        if (!s) return;
        setorNome = s.n;
        regExistente = modoFuncionario.registrosLocais.find(r => r.setorId === setorId);
        tecnicoPadraoId = modoFuncionario.payload.fi;
        tecnicoPadraoNome = modoFuncionario.payload.fn;
    } else {
        const s = estado.setores.find(x => x.id === setorId);
        if (!s) return;
        setorNome = s.nome;
        regExistente = getRegistroNoPeriodo(setorId, estado.registros, dataInicio, dataFim);
        const f = estado.funcionarios.find(x => x.id === s.funcId);
        tecnicoPadraoId = f?.id || '';
        tecnicoPadraoNome = f?.nome || '';
    }

    // Memória de inventário caso ainda não haja máquinas lançadas nesse período
    let maquinas = [];
    if (regExistente && regExistente.maquinas && regExistente.maquinas.length) {
        maquinas = JSON.parse(JSON.stringify(regExistente.maquinas));
    } else if (!modoFuncionario && estado.inventario[setorId]?.length) {
        maquinas = estado.inventario[setorId].map(base => novaMaquinaVazia(base));
    } else {
        maquinas = [novaMaquinaVazia()];
    }

    fichaAtual = {
        setorId,
        setorNome,
        tecnicoId: regExistente?.tecnicoId || tecnicoPadraoId,
        maquinas,
        assinaturaSvgAnterior: regExistente?.assinaturaSvg || ''
    };

    document.getElementById('fichaSetorTitulo').textContent = setorNome;
    document.getElementById('fichaSetorSubtitulo').textContent = 'Preencha as máquinas revisadas e assine ao final para confirmar o setor.';
    document.getElementById('fichaNomeSetor').value = setorNome;
    document.getElementById('fichaNomeTecnico').value = regExistente?.tecnicoNome || tecnicoPadraoNome;
    document.getElementById('fichaDataExecucao').value = regExistente?.data || hojeISO();
    document.getElementById('fichaAssinadoPor').value = regExistente?.assinadoPor || '';

    renderMaquinasFicha();
    limparAssinaturaCanvas(true);
    document.getElementById('fichaAssinaturaInfo').textContent = fichaAtual.assinaturaSvgAnterior
        ? '✅ Este setor já possui assinatura salva. Desenhe novamente apenas se quiser substituir.'
        : '';

    document.getElementById('modalFichaSetor').classList.remove('hidden');
}

function fecharModalFicha() {
    document.getElementById('modalFichaSetor').classList.add('hidden');
    fichaAtual = null;
}

function adicionarMaquinaFicha() {
    fichaAtual.maquinas.push(novaMaquinaVazia());
    renderMaquinasFicha();
}

function removerMaquinaFicha(idx) {
    fichaAtual.maquinas.splice(idx, 1);
    renderMaquinasFicha();
}

function atualizarMaq(idx, campo, valor) {
    fichaAtual.maquinas[idx][campo] = valor;
    if (['disco', 'hardware', 'software', 'atualizacoes', 'status'].includes(campo)) {
        renderMaquinasFicha();
    }
}

function renderMaquinasFicha() {
    const container = document.getElementById('fichaListaMaquinas');
    container.innerHTML = fichaAtual.maquinas.map((m, i) => `
        <div class="machine-card">
            <div class="machine-card-head">
                <strong>Equipamento #${i + 1}</strong>
                ${fichaAtual.maquinas.length > 1 ? `<button type="button" class="icon-btn" onclick="removerMaquinaFicha(${i})">✕</button>` : ''}
            </div>

            <div class="machine-grid">
                <label class="field">
                    <span>Equipamento (DSK)</span>
                    <input type="text" placeholder="Ex: DSK-014" value="${escapeHtml(m.dsk)}" onchange="atualizarMaq(${i}, 'dsk', this.value)">
                </label>
                <label class="field">
                    <span>Modelo / N° de Série</span>
                    <input type="text" placeholder="Ex: Dell Optiplex / SN..." value="${escapeHtml(m.modelo)}" onchange="atualizarMaq(${i}, 'modelo', this.value)">
                </label>
                <label class="field">
                    <span>Monitor (MT-)</span>
                    <input type="text" placeholder="Ex: MT-102" value="${escapeHtml(m.monitor)}" onchange="atualizarMaq(${i}, 'monitor', this.value)">
                </label>
                <label class="field">
                    <span>Patrimônio (MQ-)</span>
                    <input type="text" placeholder="Ex: MQ-0458" value="${escapeHtml(m.patrimonio)}" onchange="atualizarMaq(${i}, 'patrimonio', this.value)">
                </label>
            </div>

            <div class="checks-row">
                ${[
                    ['disco', 'Disco'],
                    ['hardware', 'Hardware'],
                    ['software', 'Software'],
                    ['atualizacoes', 'Atualizações']
                ].map(([k, lbl]) => `
                    <label class="check-pill ${m[k] ? 'checked' : ''}">
                        <input type="checkbox" ${m[k] ? 'checked' : ''} onchange="atualizarMaq(${i}, '${k}', this.checked)">
                        ✓ ${lbl}
                    </label>
                `).join('')}
            </div>

            <div class="status-obs-grid">
                <div class="field">
                    <span>Status</span>
                    <div class="status-toggle">
                        <button type="button" class="status-opt ok ${m.status === 'ok' ? 'active' : ''}" onclick="atualizarMaq(${i}, 'status', 'ok')">✅ OK</button>
                        <button type="button" class="status-opt problema ${m.status === 'problema' ? 'active' : ''}" onclick="atualizarMaq(${i}, 'status', 'problema')">🚨 Problema</button>
                    </div>
                </div>
                <label class="field">
                    <span>N° do Chamado</span>
                    <input type="text" placeholder="Ex: #4521" value="${escapeHtml(m.chamado)}" onchange="atualizarMaq(${i}, 'chamado', this.value)">
                </label>
                <label class="field">
                    <span>Observação</span>
                    <input type="text" placeholder="Detalhes opcionais..." value="${escapeHtml(m.obs)}" onchange="atualizarMaq(${i}, 'obs', this.value)">
                </label>
            </div>
        </div>
    `).join('');
}

/* ===================== CANVAS DE ASSINATURA ===================== */
function inicializarCanvasAssinatura() {
    const canvas = document.getElementById('canvasAssinatura');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const getPos = (e) => {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return [Math.round((clientX - rect.left) * scaleX), Math.round((clientY - rect.top) * scaleY)];
    };

    const start = (e) => {
        e.preventDefault();
        desenhando = true;
        document.getElementById('sigPlaceholder').classList.add('hidden');
        const pt = getPos(e);
        sigStrokes.push([pt]);
        ctx.beginPath();
        ctx.moveTo(pt[0], pt[1]);
    };

    const move = (e) => {
        if (!desenhando) return;
        e.preventDefault();
        const pt = getPos(e);
        sigStrokes[sigStrokes.length - 1].push(pt);
        ctx.lineTo(pt[0], pt[1]);
        ctx.stroke();
    };

    const end = () => { desenhando = false; };

    canvas.addEventListener('mousedown', start);
    canvas.addEventListener('mousemove', move);
    window.addEventListener('mouseup', end);
    canvas.addEventListener('touchstart', start, { passive: false });
    canvas.addEventListener('touchmove', move, { passive: false });
    window.addEventListener('touchend', end);
}

function limparAssinaturaCanvas(manterAnterior = false) {
    const canvas = document.getElementById('canvasAssinatura');
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
    sigStrokes = [];
    document.getElementById('sigPlaceholder').classList.remove('hidden');
    if (!manterAnterior && fichaAtual) {
        fichaAtual.assinaturaSvgAnterior = '';
        document.getElementById('fichaAssinaturaInfo').textContent = '';
    }
}

function salvarFichaSetor() {
    const novaSig = strokesParaSvg(sigStrokes);
    const assinaturaSvg = novaSig || fichaAtual.assinaturaSvgAnterior || '';

    const registro = {
        setorId: fichaAtual.setorId,
        data: document.getElementById('fichaDataExecucao').value || hojeISO(),
        tecnicoId: fichaAtual.tecnicoId,
        tecnicoNome: document.getElementById('fichaNomeTecnico').value.trim(),
        assinadoPor: document.getElementById('fichaAssinadoPor').value.trim(),
        assinaturaSvg,
        maquinas: fichaAtual.maquinas
    };

    if (modoFuncionario) {
        const idx = modoFuncionario.registrosLocais.findIndex(r => r.setorId === registro.setorId);
        if (idx >= 0) modoFuncionario.registrosLocais[idx] = registro;
        else modoFuncionario.registrosLocais.push(registro);
        localStorage.setItem(modoFuncionario.cacheKey, JSON.stringify(modoFuncionario.registrosLocais));
        fecharModalFicha();
        renderModoFuncionario();
        mostrarToast(assinaturaSvg ? 'Setor assinado e salvo!' : 'Rascunho salvo (falta assinar).');
    } else {
        mesclarRegistrosImportados([registro]);
        fecharModalFicha();
        renderTudoGestor();
        mostrarToast(assinaturaSvg ? 'Ficha salva e setor concluído!' : 'Ficha salva como pendente.');
    }
}

/* ===================== RETORNO DO TÉCNICO AO SUPERVISOR ===================== */
function montarRetorno() {
    const { payload, registrosLocais } = modoFuncionario;
    const assinados = registrosLocais.filter(r => r.assinaturaSvg).length;
    const base = window.location.href.split('#')[0];
    const obj = { fn: payload.fn, registros: registrosLocais };
    const link = `${base}#ret=${toBase64Url(obj)}`;
    return {
        assinados,
        totalEditados: registrosLocais.length,
        obj,
        texto: `✅ Atualização Z-OPS\nTécnico: ${payload.fn}\nSetores assinados agora: ${assinados}\n\nAbrir para importar no painel:\n${link}`
    };
}

function abrirModalEnvioRetorno() {
    const r = montarRetorno();
    document.getElementById('resumoEnvioRetorno').textContent =
        `Você preencheu ${r.totalEditados} setor(es) (${r.assinados} assinado(s)). Envie pelo WhatsApp ou baixe o arquivo .json para o supervisor importar.`;
    document.getElementById('modalRetorno').classList.remove('hidden');
}

function fecharModalEnvioRetorno() {
    document.getElementById('modalRetorno').classList.add('hidden');
}

function enviarWhatsAppRetorno() {
    window.open(`https://wa.me/?text=${encodeURIComponent(montarRetorno().texto)}`, '_blank');
}

function copiarMensagemRetorno() {
    navigator.clipboard.writeText(montarRetorno().texto).then(() => mostrarToast('Mensagem com link copiada!'));
}

function baixarRetornoJSON() {
    const r = montarRetorno();
    const blob = new Blob([JSON.stringify(r.obj, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `retorno-zops-${hojeISO()}.json`;
    a.click();
    mostrarToast('Arquivo de retorno baixado!');
}

function importarRetornoArquivo(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const data = JSON.parse(reader.result);
            const qtd = mesclarRegistrosImportados(data.registros || []);
            renderTudoGestor();
            mostrarToast(`${qtd} ficha(s) importada(s) com sucesso!`);
        } catch {
            mostrarToast('Arquivo de retorno inválido.');
        }
    };
    reader.readAsText(file);
    e.target.value = '';
}

/* ===================== CONFIG, CONTA & BACKUP ===================== */
function abrirModalConta() {
    document.getElementById('inputOrganizacao').value = estado.organizacao;
    document.getElementById('configUsuario').value = estado.gerente.usuario;
    document.getElementById('configSenha').value = '';
    document.getElementById('modalConta').classList.remove('hidden');
}

function fecharModalConta() {
    document.getElementById('modalConta').classList.add('hidden');
}

function salvarConfigLocal(e) {
    e.preventDefault();
    estado.organizacao = document.getElementById('inputOrganizacao').value.trim();
    salvarEstado();
    document.getElementById('tituloOrganizacao').textContent = estado.organizacao;
    fecharModalConta();
    mostrarToast('Nome atualizado!');
}

function salvarContaGerente(e) {
    e.preventDefault();
    estado.gerente.usuario = document.getElementById('configUsuario').value.trim();
    estado.gerente.senha = document.getElementById('configSenha').value;
    salvarEstado();
    fecharModalConta();
    mostrarToast('Login e senha atualizados!');
}

function exportarBackupJSON() {
    const blob = new Blob([JSON.stringify(estado, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `zops-backup-${hojeISO()}.json`;
    a.click();
    mostrarToast('Backup completo exportado!');
}

function importarBackupJSON(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const d = JSON.parse(reader.result);
            if (!d.setores || !d.funcionarios) throw new Error();
            estado = d;
            salvarEstado();
            renderTudoGestor();
            fecharModalConta();
            mostrarToast('Backup restaurado!');
        } catch {
            mostrarToast('Backup inválido.');
        }
    };
    reader.readAsText(file);
    e.target.value = '';
}

function resetarSistema() {
    if (!confirm('Restaurar os 58 setores e 4 técnicos padrão?')) return;
    estado = criarEstadoInicial();
    salvarEstado();
    renderTudoGestor();
    fecharModalConta();
    mostrarToast('Sistema resetado com os 58 setores!');
}

let toastTimer = null;
function mostrarToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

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
let filtroTurnoGlobal = 'todos';
let filtroRapidoEscala = 'todos';
let filtroEmp = 'todos';

let modoFuncionario = null;
let fichaAtual = null;
let swapMaquinaIdx = null;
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
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function normalizarCodigo(str = '') {
    return String(str).trim().toUpperCase();
}

function labelRegraTurno(r) {
    if (r === 'noite') return 'Somente Noite';
    if (r === 'tarde') return 'Somente Tarde';
    return 'Qualquer Turno';
}

function resumoEquipamentoTexto(eq = {}) {
    const partes = [
        eq.dsk || 'Sem DSK',
        eq.patrimonio || '',
        eq.modelo || '',
        eq.monitor || ''
    ].filter(Boolean);
    return partes.join(' • ');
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
        chamado: '',
        historicoTrocas: []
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
    return `<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg">${paths}</svg>`;
}

/* ===================== INVENTÁRIO GLOBAL & BUSCA DE DSK ===================== */
function getMapaNomesSetores() {
    if (modoFuncionario) {
        return Object.fromEntries((modoFuncionario.payload.s || []).map(s => [s.i, s.n]));
    }
    return Object.fromEntries((estado?.setores || []).map(s => [s.id, s.nome]));
}

function getInventarioGlobalLista() {
    const nomesSetor = getMapaNomesSetores();
    const mapa = new Map();

    const registrarItem = (setorId, eq) => {
        const dskNorm = normalizarCodigo(eq.dsk);
        if (!dskNorm && !eq.patrimonio) return;
        const chave = dskNorm || `${setorId}::${normalizarCodigo(eq.patrimonio)}`;
        mapa.set(chave, {
            setorId,
            setorNome: nomesSetor[setorId] || setorId,
            dsk: (eq.dsk || '').trim(),
            modelo: (eq.modelo || '').trim(),
            monitor: (eq.monitor || '').trim(),
            patrimonio: (eq.patrimonio || '').trim()
        });
    };

    if (modoFuncionario) {
        (modoFuncionario.payload.inv || []).forEach(item => {
            registrarItem(item.s, { dsk: item.d, modelo: item.m, monitor: item.mt, patrimonio: item.mq });
        });
        (modoFuncionario.registrosLocais || []).forEach(reg => {
            (reg.maquinas || []).forEach(m => registrarItem(reg.setorId, m));
        });
    } else if (estado) {
        Object.entries(estado.inventario || {}).forEach(([setorId, lista]) => {
            (lista || []).forEach(eq => registrarItem(setorId, eq));
        });
    }

    return Array.from(mapa.values());
}

function buscarDskEmOutroSetor(dskDigitado, setorAtualId) {
    const alvo = normalizarCodigo(dskDigitado);
    if (!alvo) return null;
    const lista = getInventarioGlobalLista();
    return lista.find(item => normalizarCodigo(item.dsk) === alvo && item.setorId !== setorAtualId) || null;
}

function obterSugestoesDsk(termo, setorAtualId, excluirDsks = []) {
    const q = normalizarCodigo(termo);
    const excluidos = new Set(excluirDsks.map(normalizarCodigo).filter(Boolean));
    const lista = getInventarioGlobalLista().filter(item => {
        const d = normalizarCodigo(item.dsk);
        return d && !excluidos.has(d);
    });

    if (!q) {
        return lista
            .filter(item => item.setorId === setorAtualId)
            .slice(0, 8);
    }

    const batem = lista.filter(item =>
        normalizarCodigo(item.dsk).includes(q) ||
        normalizarCodigo(item.patrimonio).includes(q) ||
        normalizarCodigo(item.monitor).includes(q)
    );

    batem.sort((a, b) => {
        const aLocal = a.setorId === setorAtualId ? 0 : 1;
        const bLocal = b.setorId === setorAtualId ? 0 : 1;
        if (aLocal !== bLocal) return aLocal - bLocal;
        const aStarts = normalizarCodigo(a.dsk).startsWith(q) ? 0 : 1;
        const bStarts = normalizarCodigo(b.dsk).startsWith(q) ? 0 : 1;
        return aStarts - bStarts;
    });

    return batem.slice(0, 8);
}

function atualizarInventarioComRegistro(reg) {
    if (!reg || !reg.maquinas || !reg.maquinas.length) return;
    const dsksSalvos = new Set(reg.maquinas.map(m => normalizarCodigo(m.dsk)).filter(Boolean));

    if (dsksSalvos.size) {
        Object.keys(estado.inventario).forEach(outroSetorId => {
            if (outroSetorId === reg.setorId) return;
            estado.inventario[outroSetorId] = (estado.inventario[outroSetorId] || []).filter(
                eq => !dsksSalvos.has(normalizarCodigo(eq.dsk))
            );
        });
    }

    estado.inventario[reg.setorId] = reg.maquinas
        .filter(m => m.dsk || m.patrimonio || m.modelo || m.monitor)
        .map(m => ({
            dsk: (m.dsk || '').trim(),
            modelo: (m.modelo || '').trim(),
            monitor: (m.monitor || '').trim(),
            patrimonio: (m.patrimonio || '').trim()
        }));
}

/* ===================== ESTADO & STORAGE ===================== */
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
        registros: [],
        inventario: {}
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

/* ===================== INICIALIZAÇÃO ===================== */
window.addEventListener('DOMContentLoaded', () => {
    carregarEstado();
    inicializarCanvasAssinatura();
    configurarAutocompleteSwap();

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
        atualizarInventarioComRegistro(reg);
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

/* ===================== LOGIN & ABAS ===================== */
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

/* ===================== PERÍODO LIVRE & TURNO ===================== */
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
    document.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b.dataset.turno === turno));
    renderTudoGestor();
}

/* ===================== RENDER GERAL ===================== */
function renderTudoGestor() {
    const diaHoje = new Date().getDate();
    const paridade = diaHoje % 2 === 0 ? 'par' : 'impar';
    const pill = document.getElementById('badgeParidadeHoje');
    pill.className = `parity-tag ${paridade}`;
    pill.textContent = `Hoje (Dia ${diaHoje}) • ${paridade === 'par' ? 'Dia Par' : 'Dia Ímpar'}`;

    const labelTurno = filtroTurnoGlobal === 'todos' ? 'Tarde + Noite' : (filtroTurnoGlobal === 'tarde' ? 'Somente Tarde' : 'Somente Noite');
    document.getElementById('printTitulo').textContent = `${estado.organizacao} — Relatório Preventivo`;
    document.getElementById('printSubtitulo').textContent = `Período: ${fmtDataBR(dataInicio)} até ${fmtDataBR(dataFim)} • Turno: ${labelTurno}`;

    renderResumoTopo();
    renderRelatorios();
    popularSelectFiltroFunc();
    renderEscalaManual();
    renderEquipeLinks();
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
    const substituicoes = [];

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

                (m.historicoTrocas || []).forEach(tr => {
                    substituicoes.push({
                        setor: s.nome,
                        tecnico: reg.tecnicoNome || '—',
                        data: tr.data || reg.data,
                        motivo: tr.motivo || '',
                        chamado: tr.chamado || '',
                        origemOutroSetor: tr.origemOutroSetor || '',
                        antigo: tr.antigo || {},
                        novo: tr.novo || {}
                    });
                });
            });
        }

        return { setor: s, reg, assinado, func: funcMap[s.funcId] };
    });

    const total = setoresVisiveis.length;
    const faltam = total - concluidos;
    const pctFeito = total ? Math.round((concluidos / total) * 100) : 0;
    const pctFalta = 100 - pctFeito;

    return {
        itens, total, concluidos, faltam, pctFeito, pctFalta,
        totalMaquinas, maqOk, maqProb, falhas, ocorrencias, substituicoes, funcMap
    };
}

function renderResumoTopo() {
    const d = getDadosConsolidados();
    const badge = document.getElementById('badgeAlertas');
    badge.textContent = d.ocorrencias.length;
    badge.classList.toggle('hidden', d.ocorrencias.length === 0);

    document.getElementById('resumoPreventivaTopo').innerHTML = `
        <div class="hero-summary">
            <div class="hero-progress-row">
                <div>
                    <h2>Progresso da Preventiva (${fmtDataBR(dataInicio)} a ${fmtDataBR(dataFim)})</h2>
                    <p class="subtitle">${d.concluidos} de ${d.total} setores concluídos e assinados • Faltam ${d.faltam} (${d.pctFalta}%)</p>
                </div>
                <span class="hero-pct">${d.pctFeito}%</span>
            </div>
            <div class="progress-track lg">
                <div class="progress-fill success" style="width:${d.pctFeito}%"></div>
            </div>
            <div class="kpi-grid">
                <div class="kpi-item success">
                    <span>Concluídos</span>
                    <strong>${d.concluidos}</strong>
                    <small>${d.pctFeito}% do total</small>
                </div>
                <div class="kpi-item warn">
                    <span>Pendentes</span>
                    <strong>${d.faltam}</strong>
                    <small>${d.pctFalta}% faltando</small>
                </div>
                <div class="kpi-item">
                    <span>Máquinas Revisadas</span>
                    <strong>${d.totalMaquinas}</strong>
                    <small>${d.maqOk} OK • ${d.maqProb} problema(s)</small>
                </div>
                <div class="kpi-item ${d.substituicoes.length ? 'primary' : ''}">
                    <span>Substituições</span>
                    <strong>${d.substituicoes.length}</strong>
                    <small>trocas registradas</small>
                </div>
                <div class="kpi-item ${d.ocorrencias.length ? 'danger' : ''}">
                    <span>Problemas / Chamados</span>
                    <strong>${d.ocorrencias.length}</strong>
                    <small>no recorte atual</small>
                </div>
            </div>
        </div>
    `;
}

/* ===================== ABA 1: RELATÓRIOS ===================== */
function renderRelatorios() {
    const d = getDadosConsolidados();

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
                    <th>Turno / Escala</th>
                    <th>Fila</th>
                    <th>Concluídos</th>
                    <th>Adiantados</th>
                    <th>Máquinas</th>
                </tr>
            </thead>
            <tbody>
                ${Object.values(prodMap).map(p => `
                    <tr>
                        <td><strong>${escapeHtml(p.nome)}</strong></td>
                        <td>
                            <span class="pill ${p.turno}">${p.turno === 'noite' ? 'Noite' : 'Tarde'}</span>
                            <span class="pill qualquer no-dot">${p.escala === 'par' ? 'Dia Par' : 'Dia Ímpar'}</span>
                        </td>
                        <td>${p.atribuidos}</td>
                        <td><strong style="color:var(--success)">${p.concluidos}</strong></td>
                        <td>${p.adiantados ? `<span class="pill mine no-dot">+${p.adiantados}</span>` : '<span class="muted">0</span>'}</td>
                        <td><strong>${p.maquinas}</strong></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;

    const grupos = [
        { key: 'tarde', label: 'Somente Tarde' },
        { key: 'noite', label: 'Somente Noite' },
        { key: 'qualquer', label: 'Qualquer Turno' }
    ];
    document.getElementById('gargaloTurnos').innerHTML = grupos.map(g => {
        const sub = estado.setores.filter(s => s.regraTurno === g.key);
        const feitos = sub.filter(s => Boolean(getRegistroNoPeriodo(s.id, estado.registros, dataInicio, dataFim)?.assinaturaSvg)).length;
        const pct = sub.length ? Math.round((feitos / sub.length) * 100) : 0;
        return `
            <div class="bar-row">
                <div class="bar-row-head">
                    <span>${g.label}</span>
                    <span class="muted">${feitos}/${sub.length} (${pct}% • faltam ${sub.length - feitos})</span>
                </div>
                <div class="progress-track"><div class="progress-fill success" style="width:${pct}%"></div></div>
            </div>
        `;
    }).join('');

    const maxFalha = Math.max(1, d.falhas.disco, d.falhas.hardware, d.falhas.software, d.falhas.atualizacoes);
    const itensRaioX = [
        { label: 'Disco', val: d.falhas.disco },
        { label: 'Hardware', val: d.falhas.hardware },
        { label: 'Software', val: d.falhas.software },
        { label: 'Atualizações', val: d.falhas.atualizacoes }
    ];
    document.getElementById('raioXProblemas').innerHTML = d.maqProb === 0
        ? `<div class="empty-state">Nenhuma máquina marcada com problema neste período.</div>`
        : itensRaioX.map(item => `
            <div class="bar-row">
                <div class="bar-row-head"><span>${item.label}</span><span class="muted">${item.val} ocorrência(s)</span></div>
                <div class="progress-track"><div class="progress-fill danger" style="width:${Math.round((item.val / maxFalha) * 100)}%"></div></div>
            </div>
        `).join('');

    const elSubs = document.getElementById('listaSubstituicoes');
    elSubs.innerHTML = d.substituicoes.length ? d.substituicoes.map(t => `
        <div class="list-row swap-row">
            <div>
                <strong>${escapeHtml(t.setor)}</strong>
                <span class="muted"> • ${fmtDataBR(t.data)} • Técnico: ${escapeHtml(t.tecnico)}</span>
                <div class="swap-flow">
                    <span class="swap-chip old">${escapeHtml(resumoEquipamentoTexto(t.antigo))}</span>
                    <span class="muted">→</span>
                    <span class="swap-chip new">${escapeHtml(resumoEquipamentoTexto(t.novo))}</span>
                </div>
                ${t.origemOutroSetor ? `<p class="subtitle mt-6">Transferida de: <strong>${escapeHtml(t.origemOutroSetor)}</strong></p>` : ''}
                ${t.motivo ? `<p class="subtitle mt-6">Motivo: ${escapeHtml(t.motivo)}</p>` : ''}
            </div>
            <div class="inline-actions">
                ${t.chamado ? `<span class="pill mine no-dot">Chamado ${escapeHtml(t.chamado)}</span>` : ''}
                <span class="pill warn no-dot">Substituída</span>
            </div>
        </div>
    `).join('') : `<div class="empty-state">Nenhuma substituição de máquina registrada neste período.</div>`;

    const elOcorr = document.getElementById('listaOcorrencias');
    elOcorr.innerHTML = d.ocorrencias.length ? d.ocorrencias.map(o => `
        <div class="list-row ${o.status === 'problema' ? 'problem' : ''}">
            <div>
                <strong>${escapeHtml(o.setor)}</strong>
                <span class="muted"> — ${escapeHtml(o.dsk || 'Sem DSK')} ${o.patrimonio ? `(${escapeHtml(o.patrimonio)})` : ''}</span>
                <p class="subtitle">Data: ${fmtDataBR(o.data)} • Técnico: ${escapeHtml(o.tecnico)} • Modelo: ${escapeHtml(o.modelo || '—')}</p>
                ${o.obs ? `<p style="font-size:0.83rem; margin-top:4px;">${escapeHtml(o.obs)}</p>` : ''}
            </div>
            <div class="inline-actions">
                ${o.chamado ? `<span class="pill mine no-dot">Chamado ${escapeHtml(o.chamado)}</span>` : ''}
                <span class="pill ${o.status === 'problema' ? 'danger' : 'success'}">${o.status === 'problema' ? 'Problema' : 'OK'}</span>
            </div>
        </div>
    `).join('') : `<div class="empty-state">Nenhum problema ou chamado aberto neste período.</div>`;

    const filtroSt = document.getElementById('filtroRelatorioStatus').value;
    const lista = d.itens.filter(x => {
        if (filtroSt === 'faltam') return !x.assinado;
        if (filtroSt === 'concluidos') return x.assinado;
        return true;
    });

    document.getElementById('resumoPorSetor').innerHTML = lista.map(({ setor, reg, assinado, func }) => `
        <div class="list-row">
            <div>
                <strong>${escapeHtml(setor.nome)}</strong>
                <p class="subtitle">
                    ${labelRegraTurno(setor.regraTurno)} • Fila: ${escapeHtml(func?.nome || 'Não atribuído')}
                    ${reg ? ` • Feito em <strong>${fmtDataBR(reg.data)}</strong> por <strong>${escapeHtml(reg.tecnicoNome || '—')}</strong> (${(reg.maquinas || []).length} máq.)` : ''}
                </p>
            </div>
            <div class="inline-actions">
                ${assinado ? `
                    <div class="sig-thumb">
                        ${reg.assinaturaSvg}
                        <small>${escapeHtml(reg.assinadoPor || 'Assinado')}</small>
                    </div>
                ` : `<span class="pill warn">Pendente</span>`}
                <button type="button" class="btn secondary small no-print" onclick="abrirModalFicha('${setor.id}')">Ficha</button>
            </div>
        </div>
    `).join('') || `<div class="empty-state">Nenhum setor encontrado nesse filtro.</div>`;
}

function exportarCSVPreventiva() {
    const d = getDadosConsolidados();
    const linhas = [
        ['Setor', 'Regra Turno', 'Status Setor', 'Data', 'Tecnico', 'Assinado Por', 'Equipamento (DSK)', 'Modelo/Serie', 'Monitor (MT)', 'Patrimonio (MQ)', 'Disco', 'Hardware', 'Software', 'Atualizacoes', 'Status Maquina', 'N Chamado', 'Observacao', 'Substituicao']
    ];

    d.itens.forEach(({ setor, reg, assinado }) => {
        const stSetor = assinado ? 'CONCLUIDO' : 'PENDENTE';
        if (!reg || !reg.maquinas || !reg.maquinas.length) {
            linhas.push([setor.nome, setor.regraTurno, stSetor, reg?.data || '', reg?.tecnicoNome || '', reg?.assinadoPor || '', '', '', '', '', '', '', '', '', '', '', '', '']);
        } else {
            reg.maquinas.forEach(m => {
                const trocasTxt = (m.historicoTrocas || [])
                    .map(t => `[${fmtDataBR(t.data)}] ${resumoEquipamentoTexto(t.antigo)} -> ${resumoEquipamentoTexto(t.novo)} (${t.motivo || 'Sem motivo'}${t.origemOutroSetor ? ` | De: ${t.origemOutroSetor}` : ''})`)
                    .join(' | ');
                linhas.push([
                    setor.nome, setor.regraTurno, stSetor, reg.data || '', reg.tecnicoNome || '', reg.assinadoPor || '',
                    m.dsk, m.modelo, m.monitor, m.patrimonio,
                    m.disco ? 'OK' : '', m.hardware ? 'OK' : '', m.software ? 'OK' : '', m.atualizacoes ? 'OK' : '',
                    m.status === 'problema' ? 'PROBLEMA' : 'OK', m.chamado, m.obs, trocasTxt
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
    mostrarToast('Planilha Excel (.csv) exportada!');
}

/* ===================== ABA 2: SETORES & FICHAS ===================== */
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

    document.getElementById('contadorSetoresFiltrados').textContent = filtrados.length;

    document.getElementById('listaEscalaManual').innerHTML = filtrados.map(s => {
        const reg = getRegistroNoPeriodo(s.id, estado.registros, dataInicio, dataFim);
        const feito = Boolean(reg && reg.assinaturaSvg);
        const func = funcMap[s.funcId];
        const conflito = func && s.regraTurno !== 'qualquer' && s.regraTurno !== func.turno;

        return `
            <div class="sector-card ${feito ? 'done' : ''} ${conflito ? 'conflict' : ''}">
                <div class="sector-card-top">
                    <div>
                        <div class="sector-name">${escapeHtml(s.nome)}</div>
                        <div class="sector-tags">
                            <span class="pill ${feito ? 'success' : 'warn'}">${feito ? `Assinado ${fmtDataBR(reg.data)}` : 'Pendente'}</span>
                            <span class="pill ${s.regraTurno}">${labelRegraTurno(s.regraTurno)}</span>
                        </div>
                    </div>
                    <button type="button" class="btn ${feito ? 'secondary' : 'primary'} small no-print" onclick="abrirModalFicha('${s.id}')">
                        ${feito ? 'Ver Ficha' : 'Abrir Ficha'}
                    </button>
                </div>

                ${conflito ? `<div class="conflict-note">Atenção: regra "${labelRegraTurno(s.regraTurno)}" com técnico da ${func.turno === 'noite' ? 'Noite' : 'Tarde'}.</div>` : ''}

                <div class="sector-controls no-print">
                    <select aria-label="Responsável" onchange="alterarSetorCampo('${s.id}', 'funcId', this.value)">
                        <option value="">Sem técnico</option>
                        ${estado.funcionarios.map(f => `<option value="${f.id}" ${s.funcId === f.id ? 'selected' : ''}>${escapeHtml(f.nome)}</option>`).join('')}
                    </select>
                    <select aria-label="Regra de turno" onchange="alterarSetorCampo('${s.id}', 'regraTurno', this.value)">
                        <option value="noite" ${s.regraTurno === 'noite' ? 'selected' : ''}>Somente Noite</option>
                        <option value="tarde" ${s.regraTurno === 'tarde' ? 'selected' : ''}>Somente Tarde</option>
                        <option value="qualquer" ${s.regraTurno === 'qualquer' ? 'selected' : ''}>Qualquer Turno</option>
                    </select>
                    <button type="button" class="icon-btn" title="Remover setor" onclick="removerSetor('${s.id}')">✕</button>
                </div>
            </div>
        `;
    }).join('') || `<div class="empty-state">Nenhum setor encontrado com esses filtros.</div>`;
}

function alterarSetorCampo(setorId, campo, valor) {
    const s = estado.setores.find(x => x.id === setorId);
    if (!s) return;
    s[campo] = valor;
    salvarEstado();
    renderTudoGestor();
}

function removerSetor(id) {
    const s = estado.setores.find(x => x.id === id);
    if (!s || !confirm(`Remover o setor "${s.nome}"?`)) return;
    estado.setores = estado.setores.filter(x => x.id !== id);
    salvarEstado();
    renderTudoGestor();
    mostrarToast('Setor removido.');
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

function abrirModalNovoSetor() {
    document.getElementById('novoSetorNome').value = '';
    document.getElementById('novoSetorTurno').value = 'qualquer';
    document.getElementById('novoSetorFunc').innerHTML =
        `<option value="">Sem técnico</option>` +
        estado.funcionarios.map(f => `<option value="${f.id}">${escapeHtml(f.nome)}</option>`).join('');
    document.getElementById('modalNovoSetor').classList.remove('hidden');
}

function fecharModalNovoSetor() {
    document.getElementById('modalNovoSetor').classList.add('hidden');
}

function salvarNovoSetor(e) {
    e.preventDefault();
    const nome = document.getElementById('novoSetorNome').value.trim().toUpperCase();
    if (!nome) return;
    estado.setores.unshift({
        id: `s_${Date.now()}`,
        nome,
        regraTurno: document.getElementById('novoSetorTurno').value,
        funcId: document.getElementById('novoSetorFunc').value
    });
    salvarEstado();
    fecharModalNovoSetor();
    renderTudoGestor();
    mostrarToast('Setor adicionado!');
}

/* ===================== ABA 3: EQUIPE & LINKS ===================== */
function gerarLinkFuncionario(func) {
    const invCompacto = [];
    Object.entries(estado.inventario || {}).forEach(([setorId, lista]) => {
        (lista || []).forEach(eq => {
            if (!eq.dsk && !eq.patrimonio) return;
            invCompacto.push({
                s: setorId,
                d: eq.dsk || '',
                m: eq.modelo || '',
                mt: eq.monitor || '',
                mq: eq.patrimonio || ''
            });
        });
    });

    const payload = {
        o: estado.organizacao,
        ini: dataInicio,
        fim: dataFim,
        fi: func.id,
        fn: func.nome,
        ft: func.turno,
        fe: func.escala,
        fs: estado.funcionarios.map(f => ({ i: f.id, n: f.nome })),
        inv: invCompacto,
        s: estado.setores.map(s => {
            const reg = getRegistroNoPeriodo(s.id, estado.registros, dataInicio, dataFim);
            return { i: s.id, n: s.nome, r: s.regraTurno, f: s.funcId, ok: Boolean(reg && reg.assinaturaSvg), dt: reg?.data || '' };
        })
    };
    const base = window.location.href.split('#')[0];
    return `${base}#emp=${toBase64Url(payload)}`;
}

function renderEquipeLinks() {
    const paridadeHoje = new Date().getDate() % 2 === 0 ? 'par' : 'impar';

    document.getElementById('listaEquipeLinks').innerHTML = estado.funcionarios.map(f => {
        const meus = estado.setores.filter(s => s.funcId === f.id);
        const feitos = meus.filter(s => Boolean(getRegistroNoPeriodo(s.id, estado.registros, dataInicio, dataFim)?.assinaturaSvg)).length;
        const pct = meus.length ? Math.round((feitos / meus.length) * 100) : 0;
        const dePlantao = f.escala === paridadeHoje;

        return `
            <div class="team-card ${dePlantao ? 'on-duty' : ''}">
                <div class="team-card-head">
                    <div style="flex:1;">
                        <input type="text" class="team-name-input" value="${escapeHtml(f.nome)}"
                            onchange="atualizarFunc('${f.id}', 'nome', this.value)" title="Clique para renomear">
                        <div class="sector-tags">
                            ${dePlantao ? `<span class="pill success">De plantão hoje</span>` : ''}
                            <span class="pill ${f.turno}">${f.turno === 'noite' ? 'Noite 12h' : 'Tarde 12h'}</span>
                            <span class="pill qualquer no-dot">${f.escala === 'par' ? 'Dia Par' : 'Dia Ímpar'}</span>
                        </div>
                    </div>
                    <button type="button" class="icon-btn" title="Remover técnico" onclick="removerFunc('${f.id}')">✕</button>
                </div>

                <div>
                    <div class="bar-row-head">
                        <span>Fila: ${feitos}/${meus.length} setores</span>
                        <span class="muted">Faltam ${meus.length - feitos} (${pct}%)</span>
                    </div>
                    <div class="progress-track"><div class="progress-fill success" style="width:${pct}%"></div></div>
                </div>

                <div class="team-selects">
                    <select onchange="atualizarFunc('${f.id}', 'turno', this.value)">
                        <option value="tarde" ${f.turno === 'tarde' ? 'selected' : ''}>Turno Tarde</option>
                        <option value="noite" ${f.turno === 'noite' ? 'selected' : ''}>Turno Noite</option>
                    </select>
                    <select onchange="atualizarFunc('${f.id}', 'escala', this.value)">
                        <option value="par" ${f.escala === 'par' ? 'selected' : ''}>Dia Par (12x36)</option>
                        <option value="impar" ${f.escala === 'impar' ? 'selected' : ''}>Dia Ímpar (12x36)</option>
                    </select>
                </div>

                <div class="inline-actions">
                    <button class="btn primary small" style="flex:1;" onclick="enviarLinkWhatsApp('${f.id}')">WhatsApp</button>
                    <button class="btn secondary small" onclick="copiarLinkFunc('${f.id}')">Copiar Link</button>
                    <button class="btn ghost small" onclick="abrirLinkFunc('${f.id}')">Testar</button>
                </div>
            </div>
        `;
    }).join('');
}

function atualizarFunc(id, campo, valor) {
    const f = estado.funcionarios.find(x => x.id === id);
    if (!f) return;
    f[campo] = valor.trim();
    salvarEstado();
    renderTudoGestor();
}

function removerFunc(id) {
    const f = estado.funcionarios.find(x => x.id === id);
    if (!f || !confirm(`Remover "${f.nome}" da equipe?`)) return;
    estado.funcionarios = estado.funcionarios.filter(x => x.id !== id);
    estado.setores.forEach(s => { if (s.funcId === id) s.funcId = ''; });
    salvarEstado();
    renderTudoGestor();
}

function abrirModalNovoTecnico() {
    document.getElementById('novoFuncNome').value = '';
    document.getElementById('modalNovoTecnico').classList.remove('hidden');
}

function fecharModalNovoTecnico() {
    document.getElementById('modalNovoTecnico').classList.add('hidden');
}

function salvarNovoTecnico(e) {
    e.preventDefault();
    const nome = document.getElementById('novoFuncNome').value.trim();
    if (!nome) return;
    estado.funcionarios.push({
        id: `f_${Date.now()}`,
        nome,
        cargo: document.getElementById('novoFuncCargo').value.trim() || 'Técnico de TI',
        turno: document.getElementById('novoFuncTurno').value,
        escala: document.getElementById('novoFuncEscala').value
    });
    salvarEstado();
    fecharModalNovoTecnico();
    renderTudoGestor();
    mostrarToast('Técnico adicionado!');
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

/* ===================== MODO TÉCNICO (LINK SEM SENHA) ===================== */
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
    document.getElementById('empBadgeTurno').textContent = `${payload.ft === 'noite' ? 'Noite' : 'Tarde'} • ${payload.fe === 'par' ? 'Dia Par' : 'Dia Ímpar'}`;
    document.getElementById('empNomeBanner').textContent = `Minha fila (${payload.fn})`;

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

    const totalGeral = listaCompleta.length;
    const feitosGeral = listaCompleta.filter(x => x.concluido).length;
    const pctGeral = totalGeral ? Math.round((feitosGeral / totalGeral) * 100) : 0;

    const meus = listaCompleta.filter(x => x.meu);
    const feitosMeu = meus.filter(x => x.concluido).length;
    const pctMeu = meus.length ? Math.round((feitosMeu / meus.length) * 100) : 0;

    document.getElementById('empProgressoGeralTexto').textContent = `${pctGeral}%`;
    document.getElementById('empBarraGeral').style.width = `${pctGeral}%`;
    document.getElementById('empFaltamGeralTexto').textContent = `${feitosGeral} de ${totalGeral} assinados • Faltam ${totalGeral - feitosGeral}`;

    document.getElementById('empProgressoMeuTexto').textContent = `${pctMeu}%`;
    document.getElementById('empBarraMeu').style.width = `${pctMeu}%`;
    document.getElementById('empFaltamMeuTexto').textContent = `${feitosMeu} de ${meus.length} assinados • Faltam ${meus.length - feitosMeu}`;

    const qtdEdit = registrosLocais.length;
    document.getElementById('empBtnEnviarTexto').textContent = qtdEdit
        ? `Enviar Atualização ao Supervisor (${qtdEdit} ficha${qtdEdit > 1 ? 's' : ''})`
        : 'Enviar Atualização ao Supervisor';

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
        <div class="sector-card ${s.concluido ? 'done' : ''} ${s.meu ? 'is-mine' : ''}">
            <div class="sector-card-top">
                <div>
                    <div class="sector-name">${escapeHtml(s.n)}</div>
                    <div class="sector-tags">
                        ${s.meu ? `<span class="pill mine no-dot">Sua fila</span>` : `<span class="pill qualquer no-dot">${escapeHtml(s.respNome)}</span>`}
                        <span class="pill ${s.r}">${labelRegraTurno(s.r)}</span>
                        <span class="pill ${s.concluido ? 'success' : 'warn'}">${s.concluido ? 'Assinado' : 'Pendente'}</span>
                    </div>
                </div>
                <button type="button" class="btn ${s.meu && !s.concluido ? 'primary' : 'secondary'} small" onclick="abrirModalFicha('${s.i}')">
                    ${s.concluido ? 'Ver Ficha' : (s.meu ? 'Preencher' : 'Adiantar')}
                </button>
            </div>
        </div>
    `).join('') || `<div class="empty-state">Nenhum setor encontrado nesse filtro.</div>`;
}

/* ===================== MODAL FICHA PREVENTIVA ===================== */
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

    let maquinas = [];
    if (regExistente && regExistente.maquinas && regExistente.maquinas.length) {
        maquinas = JSON.parse(JSON.stringify(regExistente.maquinas));
        maquinas.forEach(m => { if (!m.historicoTrocas) m.historicoTrocas = []; });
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
    document.getElementById('fichaNomeSetor').value = setorNome;
    document.getElementById('fichaNomeTecnico').value = regExistente?.tecnicoNome || tecnicoPadraoNome;
    document.getElementById('fichaDataExecucao').value = regExistente?.data || hojeISO();
    document.getElementById('fichaAssinadoPor').value = regExistente?.assinadoPor || '';

    renderMaquinasFicha();
    limparAssinaturaCanvas(true);

    const preview = document.getElementById('fichaAssinaturaPreview');
    if (fichaAtual.assinaturaSvgAnterior) {
        preview.classList.remove('hidden');
        preview.innerHTML = `<span>Assinatura salva neste setor (desenhe abaixo apenas se quiser substituir)</span>${fichaAtual.assinaturaSvgAnterior}`;
    } else {
        preview.classList.add('hidden');
        preview.innerHTML = '';
    }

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

function marcarTodosChecksMaq(idx) {
    const m = fichaAtual.maquinas[idx];
    const todosMarcados = m.disco && m.hardware && m.software && m.atualizacoes;
    m.disco = m.hardware = m.software = m.atualizacoes = !todosMarcados;
    renderMaquinasFicha();
}

function atualizarMaq(idx, campo, valor, reRender = false) {
    fichaAtual.maquinas[idx][campo] = valor;
    if (campo === 'dsk') {
        atualizarSugestoesMaquinaDOM(idx);
        return;
    }
    if (reRender) renderMaquinasFicha();
}

function construirHtmlSugestoesDsk(idx) {
    const m = fichaAtual.maquinas[idx];
    const outrosUsados = fichaAtual.maquinas
        .filter((_, j) => j !== idx)
        .map(x => x.dsk);

    const sugestoes = obterSugestoesDsk(m.dsk, fichaAtual.setorId, outrosUsados);
    const achadoOutroSetor = buscarDskEmOutroSetor(m.dsk, fichaAtual.setorId);

    let html = '';

    if (sugestoes.length) {
        const label = m.dsk.trim() ? 'Sugestões:' : 'Anteriores neste setor:';
        html += `
            <div class="dsk-suggest-bar">
                <span class="dsk-suggest-label">${label}</span>
                ${sugestoes.map(s => {
                    const ehLocal = s.setorId === fichaAtual.setorId;
                    const payloadAttr = encodeURIComponent(JSON.stringify(s));
                    return `
                        <button type="button" class="dsk-chip ${ehLocal ? 'local' : 'other'}"
                            onmousedown="event.preventDefault(); selecionarSugestaoMaq(${idx}, '${payloadAttr}')">
                            <span>${escapeHtml(s.dsk)}</span>
                            ${s.patrimonio ? `<small>${escapeHtml(s.patrimonio)}</small>` : ''}
                            ${!ehLocal ? `<small>• Em: ${escapeHtml(s.setorNome)}</small>` : ''}
                        </button>
                    `;
                }).join('')}
            </div>
        `;
    }

    if (achadoOutroSetor) {
        const payloadAttr = encodeURIComponent(JSON.stringify(achadoOutroSetor));
        const precisaPuxar = !m.modelo && !m.patrimonio && !m.monitor;
        html += `
            <div class="dsk-origin-alert">
                <span>
                    <strong>Encontrado em outro setor:</strong>
                    ${escapeHtml(achadoOutroSetor.dsk)} estava em <strong>${escapeHtml(achadoOutroSetor.setorNome)}</strong>.
                    Ao salvar, será transferido para este setor.
                </span>
                ${precisaPuxar ? `
                    <button type="button" class="pill-btn swap"
                        onclick="selecionarSugestaoMaq(${idx}, '${payloadAttr}')">
                        Puxar dados
                    </button>
                ` : ''}
            </div>
        `;
    }

    return html;
}

function atualizarSugestoesMaquinaDOM(idx) {
    const el = document.getElementById(`dskSuggestWrap_${idx}`);
    if (el) el.innerHTML = construirHtmlSugestoesDsk(idx);
}

function selecionarSugestaoMaq(idx, encodedItem) {
    const item = JSON.parse(decodeURIComponent(encodedItem));
    const m = fichaAtual.maquinas[idx];
    m.dsk = item.dsk || '';
    m.modelo = item.modelo || '';
    m.monitor = item.monitor || '';
    m.patrimonio = item.patrimonio || '';
    renderMaquinasFicha();

    if (item.setorId !== fichaAtual.setorId) {
        mostrarToast(`${item.dsk} puxado de "${item.setorNome}"!`);
    } else {
        mostrarToast(`Dados de ${item.dsk} preenchidos!`);
    }
}

function renderMaquinasFicha() {
    document.getElementById('fichaListaMaquinas').innerHTML = fichaAtual.maquinas.map((m, i) => {
        const ultimaTroca = (m.historicoTrocas || []).length ? m.historicoTrocas[m.historicoTrocas.length - 1] : null;
        return `
            <div class="machine-card">
                <div class="machine-head">
                    <strong>Equipamento #${i + 1}</strong>
                    <div class="inline-actions">
                        <button type="button" class="pill-btn swap" onclick="abrirModalSubstituir(${i})">Substituir</button>
                        <button type="button" class="pill-btn" onclick="marcarTodosChecksMaq(${i})">Marcar todos ✓</button>
                        ${fichaAtual.maquinas.length > 1 ? `<button type="button" class="icon-btn" onclick="removerMaquinaFicha(${i})" title="Remover equipamento">✕</button>` : ''}
                    </div>
                </div>

                ${ultimaTroca ? `
                    <div class="swap-banner">
                        <span>
                            <strong>Substituída em ${fmtDataBR(ultimaTroca.data)}:</strong>
                            saiu <em>${escapeHtml(resumoEquipamentoTexto(ultimaTroca.antigo))}</em> →
                            entrou <strong>${escapeHtml(resumoEquipamentoTexto(ultimaTroca.novo))}</strong>
                            ${ultimaTroca.origemOutroSetor ? ` (veio de ${escapeHtml(ultimaTroca.origemOutroSetor)})` : ''}
                            ${ultimaTroca.motivo ? ` • Motivo: ${escapeHtml(ultimaTroca.motivo)}` : ''}
                        </span>
                        <button type="button" class="pill-btn" onclick="desfazerUltimaTroca(${i})">Desfazer troca</button>
                    </div>
                ` : ''}

                <div class="machine-grid">
                    <label class="field dsk-field-wrap">
                        <span>Equipamento (DSK)</span>
                        <input type="text" placeholder="Ex: DSK-014" value="${escapeHtml(m.dsk)}"
                            oninput="atualizarMaq(${i}, 'dsk', this.value)"
                            onfocus="atualizarSugestoesMaquinaDOM(${i})">
                    </label>
                    <label class="field">
                        <span>Modelo / N° de Série</span>
                        <input type="text" placeholder="Ex: Dell Optiplex / SN..." value="${escapeHtml(m.modelo)}" oninput="atualizarMaq(${i}, 'modelo', this.value)">
                    </label>
                    <label class="field">
                        <span>Monitor (MT-)</span>
                        <input type="text" placeholder="Ex: MT-102" value="${escapeHtml(m.monitor)}" oninput="atualizarMaq(${i}, 'monitor', this.value)">
                    </label>
                    <label class="field">
                        <span>Patrimônio (MQ-)</span>
                        <input type="text" placeholder="Ex: MQ-0458" value="${escapeHtml(m.patrimonio)}" oninput="atualizarMaq(${i}, 'patrimonio', this.value)">
                    </label>
                </div>

                <div id="dskSuggestWrap_${i}">${construirHtmlSugestoesDsk(i)}</div>

                <div class="checks-row" style="margin-top:10px;">
                    ${[
                        ['disco', 'Disco'],
                        ['hardware', 'Hardware'],
                        ['software', 'Software'],
                        ['atualizacoes', 'Atualizações']
                    ].map(([k, lbl]) => `
                        <label class="check-pill ${m[k] ? 'checked' : ''}">
                            <input type="checkbox" ${m[k] ? 'checked' : ''} onchange="atualizarMaq(${i}, '${k}', this.checked, true)">
                            ${lbl}
                        </label>
                    `).join('')}
                </div>

                <div class="status-obs-grid">
                    <div class="field">
                        <span>Status</span>
                        <div class="status-toggle">
                            <button type="button" class="status-opt ok ${m.status === 'ok' ? 'active' : ''}" onclick="atualizarMaq(${i}, 'status', 'ok', true)">OK</button>
                            <button type="button" class="status-opt problema ${m.status === 'problema' ? 'active' : ''}" onclick="atualizarMaq(${i}, 'status', 'problema', true)">Problema</button>
                        </div>
                    </div>
                    <label class="field">
                        <span>N° do Chamado</span>
                        <input type="text" placeholder="Ex: #4521" value="${escapeHtml(m.chamado)}" oninput="atualizarMaq(${i}, 'chamado', this.value)">
                    </label>
                    <label class="field">
                        <span>Observação</span>
                        <input type="text" placeholder="Detalhes opcionais..." value="${escapeHtml(m.obs)}" oninput="atualizarMaq(${i}, 'obs', this.value)">
                    </label>
                </div>
            </div>
        `;
    }).join('');
}

/* ===================== MODAL: SUBSTITUIR EQUIPAMENTO ===================== */
function configurarAutocompleteSwap() {
    const input = document.getElementById('swapNovoDsk');
    if (!input || document.getElementById('swapDskSuggestWrap')) return;

    const wrap = document.createElement('div');
    wrap.id = 'swapDskSuggestWrap';
    input.closest('.grid-2').insertAdjacentElement('afterend', wrap);

    input.addEventListener('input', renderSugestoesSwapDsk);
    input.addEventListener('focus', renderSugestoesSwapDsk);
}

function renderSugestoesSwapDsk() {
    const wrap = document.getElementById('swapDskSuggestWrap');
    if (!wrap || !fichaAtual) return;

    const termo = document.getElementById('swapNovoDsk').value || '';
    const mAtual = fichaAtual.maquinas[swapMaquinaIdx];
    const sugestoes = obterSugestoesDsk(termo, fichaAtual.setorId, [mAtual?.dsk || '']);
    const outroSetor = buscarDskEmOutroSetor(termo, fichaAtual.setorId);

    let html = '';

    if (termo.trim() && sugestoes.length) {
        html += `
            <div class="dsk-suggest-bar" style="margin-top:0;">
                <span class="dsk-suggest-label">Inventário:</span>
                ${sugestoes.map(s => {
                    const ehLocal = s.setorId === fichaAtual.setorId;
                    const payloadAttr = encodeURIComponent(JSON.stringify(s));
                    return `
                        <button type="button" class="dsk-chip ${ehLocal ? 'local' : 'other'}"
                            onmousedown="event.preventDefault(); selecionarSugestaoSwap('${payloadAttr}')">
                            <span>${escapeHtml(s.dsk)}</span>
                            ${s.patrimonio ? `<small>${escapeHtml(s.patrimonio)}</small>` : ''}
                            ${!ehLocal ? `<small>• Em: ${escapeHtml(s.setorNome)}</small>` : ''}
                        </button>
                    `;
                }).join('')}
            </div>
        `;
    }

    if (outroSetor) {
        html += `
            <div class="dsk-origin-alert" style="margin-bottom:0;">
                <span>
                    <strong>Origem encontrada:</strong> ${escapeHtml(outroSetor.dsk)} estava em
                    <strong>${escapeHtml(outroSetor.setorNome)}</strong>. Ao confirmar e salvar a ficha, será transferido para ${escapeHtml(fichaAtual.setorNome)}.
                </span>
            </div>
        `;
    }

    wrap.innerHTML = html;
}

function selecionarSugestaoSwap(encodedItem) {
    const item = JSON.parse(decodeURIComponent(encodedItem));
    document.getElementById('swapNovoDsk').value = item.dsk || '';
    document.getElementById('swapNovoPatrimonio').value = item.patrimonio || '';
    document.getElementById('swapNovoModelo').value = item.modelo || '';
    const monitorAtual = document.getElementById('swapNovoMonitor').value.trim();
    if (!monitorAtual && item.monitor) {
        document.getElementById('swapNovoMonitor').value = item.monitor;
    }
    renderSugestoesSwapDsk();
    mostrarToast(`Dados de ${item.dsk} preenchidos!`);
}

function abrirModalSubstituir(idx) {
    swapMaquinaIdx = idx;
    const m = fichaAtual.maquinas[idx];

    document.getElementById('swapResumoAntigo').textContent = resumoEquipamentoTexto(m);
    document.getElementById('swapNovoDsk').value = '';
    document.getElementById('swapNovoPatrimonio').value = '';
    document.getElementById('swapNovoModelo').value = '';
    document.getElementById('swapNovoMonitor').value = m.monitor || '';
    document.getElementById('swapMotivo').value = m.obs || '';
    document.getElementById('swapChamado').value = m.chamado || '';
    document.getElementById('swapData').value = document.getElementById('fichaDataExecucao').value || hojeISO();

    renderSugestoesSwapDsk();
    document.getElementById('modalSubstituirMaquina').classList.remove('hidden');
}

function fecharModalSubstituir() {
    document.getElementById('modalSubstituirMaquina').classList.add('hidden');
    swapMaquinaIdx = null;
}

function confirmarSubstituicaoMaquina(e) {
    e.preventDefault();
    if (swapMaquinaIdx === null || !fichaAtual) return;

    const m = fichaAtual.maquinas[swapMaquinaIdx];
    const antigo = {
        dsk: m.dsk,
        modelo: m.modelo,
        monitor: m.monitor,
        patrimonio: m.patrimonio
    };

    const novo = {
        dsk: document.getElementById('swapNovoDsk').value.trim(),
        patrimonio: document.getElementById('swapNovoPatrimonio').value.trim(),
        modelo: document.getElementById('swapNovoModelo').value.trim(),
        monitor: document.getElementById('swapNovoMonitor').value.trim()
    };

    const motivo = document.getElementById('swapMotivo').value.trim();
    const chamado = document.getElementById('swapChamado').value.trim();
    const dataTroca = document.getElementById('swapData').value || hojeISO();
    const outroSetor = buscarDskEmOutroSetor(novo.dsk, fichaAtual.setorId);

    if (!m.historicoTrocas) m.historicoTrocas = [];
    m.historicoTrocas.push({
        data: dataTroca,
        motivo,
        chamado,
        origemOutroSetor: outroSetor ? outroSetor.setorNome : '',
        antigo,
        novo
    });

    m.dsk = novo.dsk;
    m.patrimonio = novo.patrimonio;
    m.modelo = novo.modelo;
    m.monitor = novo.monitor;
    m.disco = false;
    m.hardware = false;
    m.software = false;
    m.atualizacoes = false;
    m.status = 'ok';
    m.chamado = chamado;
    m.obs = `Substituiu ${antigo.dsk || antigo.patrimonio || 'máquina anterior'} (${motivo})${outroSetor ? ` — veio de ${outroSetor.setorNome}` : ''}`;

    fecharModalSubstituir();
    renderMaquinasFicha();
    mostrarToast('Substituição registrada! Confira a máquina nova e salve a ficha.');
}

function desfazerUltimaTroca(idx) {
    const m = fichaAtual.maquinas[idx];
    if (!m?.historicoTrocas?.length) return;
    const ultima = m.historicoTrocas.pop();
    m.dsk = ultima.antigo.dsk || '';
    m.patrimonio = ultima.antigo.patrimonio || '';
    m.modelo = ultima.antigo.modelo || '';
    m.monitor = ultima.antigo.monitor || '';
    renderMaquinasFicha();
    mostrarToast('Substituição desfeita.');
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
        const cx = e.touches ? e.touches[0].clientX : e.clientX;
        const cy = e.touches ? e.touches[0].clientY : e.clientY;
        return [Math.round((cx - rect.left) * scaleX), Math.round((cy - rect.top) * scaleY)];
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
        document.getElementById('fichaAssinaturaPreview').classList.add('hidden');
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

/* ===================== RETORNO AO SUPERVISOR ===================== */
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
        texto: `Atualização Z-OPS\nTécnico: ${payload.fn}\nSetores assinados: ${assinados}\n\nLink para importar no painel:\n${link}`
    };
}

function abrirModalEnvioRetorno() {
    const r = montarRetorno();
    document.getElementById('resumoEnvioRetorno').textContent =
        `Você registrou ${r.totalEditados} setor(es) (${r.assinados} assinado(s)). Envie o link pelo WhatsApp ou baixe o arquivo .json para o supervisor importar.`;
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
            mostrarToast(`${qtd} ficha(s) importada(s)!`);
        } catch {
            mostrarToast('Arquivo de retorno inválido.');
        }
    };
    reader.readAsText(file);
    e.target.value = '';
}

/* ===================== CONFIGURAÇÕES & BACKUP ===================== */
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
            mostrarToast('Arquivo de backup inválido.');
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
    mostrarToast('Sistema restaurado com os 58 setores!');
}

let toastTimer = null;
function mostrarToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

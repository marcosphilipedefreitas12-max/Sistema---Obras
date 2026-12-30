window.SIS_MOCK = (function () {
  var st = {
    obra: 'OBRA EXEMPLO', usuario: 'usuario', hoje: '2026-11-18', status: ['A fazer', 'Em andamento', 'Aguardando terceiros', 'Concluída'],
    pessoas: ['Ajudante Teste', 'usuario'],
    demandas: [
      { ID: 'D1', 'Título': 'Pedir PL01 R02 ao arquiteto', 'Descrição': 'Prancha do térreo está na R01', Origem: 'Projetista', Solicitante: 'Usuário', 'Responsável': 'usuario', Obra: 'OBRA EXEMPLO', Prioridade: 'Alta', Prazo: '2026-11-17', Status: 'A fazer', 'Histórico': '17/11 08:00 usuario: criou' },
      { ID: 'D2', 'Título': 'Projeto estrutural / tabela de aço', Origem: 'Projetista', 'Responsável': 'usuario', Prioridade: 'Alta', Prazo: '2026-11-20', Status: 'Aguardando terceiros' },
      { ID: 'D3', 'Título': 'Relatório semanal para a diretoria', Origem: 'Chefe / diretoria', 'Responsável': 'usuario', Prioridade: 'Média', Prazo: '2026-11-18', Status: 'Em andamento' },
      { ID: 'D4', 'Título': 'Reclamação de poeira do vizinho lote 015', Origem: 'Vizinho', 'Responsável': 'Ajudante Teste', Prioridade: 'Média', Prazo: '2026-11-25', Status: 'A fazer' },
      { ID: 'D5', 'Título': 'Vistoria cautelar dos vizinhos', Origem: 'Equipe da obra', 'Responsável': 'usuario', Prioridade: 'Baixa', Prazo: '2026-11-12', Status: 'Concluída' }],
    fornecedores: [
      { ID: 'F1', Nome: 'Engenharia Alfa', Tipo: 'Empreiteiro / prestador', 'Categoria / serviço': 'Vistoria cautelar', Telefone: '(31) 90000-0000', 'Nota prazo': 5, 'Nota qualidade': 4, 'Nota preço': 5, 'Situação': 'Ativo' },
      { ID: 'F2', Nome: 'Consultoria Beta', Tipo: 'Fornecedor', 'Categoria / serviço': 'Vistoria cautelar', 'Situação': 'Ativo' },
      { ID: 'F3', Nome: 'Topografia Gama', Tipo: 'Empreiteiro / prestador', 'Categoria / serviço': 'Topografia', 'Nota prazo': 4, 'Nota qualidade': 5, 'Situação': 'Ativo' }],
    interacoes: [{ ID: 'I1', Data: '2026-11-16', 'Fornecedor ID': 'F3', Fornecedor: 'Topografia Gama', Tipo: 'WhatsApp', Resumo: 'Combinou locação das estacas', 'Próximo passo': 'Confirmar data da locação', 'Data do próximo passo': '2026-11-18', 'Feito?': '', Autor: 'usuario' }],
    historico: {
      'engenharia alfa': { nome: 'Engenharia Alfa', cotacoes: [{ n: 'COT-001', data: '2026-11-10', servico: 'Vistoria Cautelar', valor: 5000, prazo: '20 corridos', escolhido: true }], contratos: [], medicoes: [], lancamentos: [], compras: [], servicos: ['Vistoria Cautelar'] },
      'consultoria beta': { nome: 'Consultoria Beta', cotacoes: [{ n: 'COT-001', data: '2026-11-10', servico: 'Vistoria Cautelar', valor: 15000, prazo: '20', escolhido: false }], contratos: [], medicoes: [], lancamentos: [], compras: [], servicos: [] },
      'topografia gama': { nome: 'Topografia Gama', cotacoes: [], contratos: [{ n: 'CT-001', servico: 'Mão de obra de topografia', forma: 'Diária', valor: 2200, medido: 1100, pct: 0.5 }], medicoes: [{ data: '2026-11-06', contrato: 'CT-001', periodo: 'out/26', liquido: 1100, pago: true }], lancamentos: [], compras: [], servicos: ['Topografia'] },
      'construtora delta': { nome: 'Construtora Delta', cotacoes: [{ n: 'COT-001', servico: 'Vistoria Cautelar', valor: 5000 }], contratos: [], medicoes: [], lancamentos: [], compras: [], servicos: [] },
      'serviços épsilon': { nome: 'Serviços Épsilon', cotacoes: [{ n: 'COT-001', servico: 'Vistoria Cautelar', valor: 6520 }], contratos: [], medicoes: [], lancamentos: [], compras: [], servicos: [] } }
  };
  var n = 10;
  // Tabelas fictícias: cada aba devolve colunas genéricas; o Diário tem colunas próprias para testar o formulário.
  var SEG = (function () { var d = new Date(st.hoje + 'T12:00:00'); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.toISOString().slice(0, 10); })();
  var CONSV = {}, IA = { ligado: false }, PERFIS = [], TAB = {}, PRES = { P: {} }, OB = [{ id: 'A1', nome: 'OBRA EXEMPLO', resp: 'Eng. Teste' }, { id: 'B2', nome: 'OBRA DOIS', resp: 'Eng. Outro' }];
  function tabela(id) {
    if (TAB[id]) return TAB[id];
    var col = function (i, nome, tipo, extra) { var c = { i: i, letra: String.fromCharCode(65 + i), nome: nome, ajuda: '', auto: false, tipo: tipo || 'texto', opcoes: [] }; for (var k in extra || {}) c[k] = extra[k]; return c; };
    var t = id === 'diario' ? {
      cols: [col(0, 'Data', 'data', { ajuda: 'Data do dia.' }), col(1, 'Clima manhã', 'texto', { opcoes: ['Bom', 'Nublado', 'Chuva fraca', 'Chuva forte'] }), col(2, 'Pedreiros', 'numero', { ajuda: 'Quantas pessoas de cada função trabalharam.' }),
             col(12, 'Serviços executados (onde e o quê)'), col(13, 'Ocorrências / visitas / acidentes'), col(4, 'Total efetivo', 'numero', { auto: true }), col(15, 'Fotos (link da pasta / imagem)')],
      linhas: [{ linha: 6, d: ['17/11/26', 'Bom', '3', 'Demolição do muro de divisa', '', '3'], v: { 0: '2026-11-17', 1: 'Bom', 2: 3, 12: 'Demolição do muro de divisa' } },
               { linha: 5, d: ['16/11/26', 'Nublado', '2', 'Demolição e limpeza do terreno', 'Limpeza do lado direito', '2'], v: { 0: '2026-11-16', 1: 'Nublado', 2: 2, 12: 'Demolição e limpeza do terreno', 13: 'Limpeza do lado direito' } },
               { linha: 4, d: ['20/10/26', 'Bom', '2', 'Demolição e limpeza do terreno', '', '2'], v: { 0: '2026-10-20', 1: 'Bom', 2: 2, 12: 'Demolição e limpeza do terreno' } }]
    } : {
      cols: [col(0, 'Item'), col(1, 'Descrição'), col(2, 'Valor', 'numero'), col(3, 'Status', 'texto', { opcoes: ['Aberto', 'Concluído'] })],
      linhas: [{ linha: 5, d: ['1', 'Registro de exemplo', '10', 'Aberto'], v: { 0: '1', 1: 'Registro de exemplo', 2: 10, 3: 'Aberto' } }]
    };
    if (id === 'planejamento') t = {
      cols: [col(0, 'Data (qualquer dia da semana)', 'data'), col(1, 'Atividade / serviço'), col(2, 'Local (pav. / unidade)'), col(3, 'Equipe / responsável'), col(4, 'Qtd planejada', 'numero'), col(5, 'Unid.'),
             col(6, 'O que precisa antes (restrição)', 'texto', { opcoes: ['Nenhuma', 'Material'] }), col(7, 'Restrição resolvida?', 'texto', { opcoes: ['S', 'N'] }), col(8, 'Concluída?', 'texto', { opcoes: ['S', 'Parcial', 'N'] }),
             col(9, 'Motivo (se não concluída)'), col(10, 'Observações'), col(13, 'Dias da semana')],
      linhas: [{ linha: 5, d: ['18/11/26', 'Alvenaria 2º pav.', 'Pav. 2', 'Equipe A', '120', 'm²', 'Material', 'N', '', '', '', 'Seg, Ter, Qua'], v: { 0: SEG, 1: 'Alvenaria 2º pav.', 2: 'Pav. 2', 3: 'Equipe A', 4: 120, 5: 'm²', 6: 'Material', 7: 'N', 13: 'Seg, Ter, Qua' } },
               { linha: 6, d: ['18/11/26', 'Limpeza do canteiro', 'Canteiro', 'Serventes', '', '', 'Nenhuma', '', 'S', '', '', ''], v: { 0: SEG, 1: 'Limpeza do canteiro', 2: 'Canteiro', 3: 'Serventes', 6: 'Nenhuma', 8: 'S' } }]
    };
    if (id === 'inspecoes') t = { cols: [col(0, 'Data', 'data'), col(1, 'Serviço'), col(2, 'Local (pav. / unidade)'), col(3, 'Inspetor')], linhas: [] };
    if (id === 'cotacoes') t = { cols: [col(0, 'Nº'), col(4, 'Serviço / material'), col(35, 'Fornecedor escolhido'), col(36, 'Valor fechado (R$)', 'numero', { auto: true }), col(38, 'Status', 'texto', { opcoes: ['Em cotação', 'Fechado'] }), col(39, 'Nº contrato / pedido')],
      linhas: [{ linha: 6, d: ['COT-001', 'Cimento CP-II', 'Fornecedor Exemplo', 'R$ 1.200,00', 'Fechado', ''], v: { 0: 'COT-001', 2: 'Estrutura', 4: 'Cimento CP-II', 5: 'sc', 6: 40, 35: 'Fornecedor Exemplo', 36: 1200, 38: 'Fechado' } }] };
    if (id === 'compras') t = { cols: [col(0, 'Nº', 'numero'), col(1, 'Material'), col(7, 'Fornecedor'), col(11, 'Valor (R$)', 'numero')],
      linhas: [{ linha: 5, d: ['1', 'Areia média', 'Areal Exemplo', '800'], v: { 0: 1, 1: 'Areia média', 2: 'Estrutura', 3: 6, 7: 'Areal Exemplo', 11: 800 } }] };
    if (id === 'concreto') {
      var nm = ['Data', 'NF / Romaneio', 'Usina / Fornecedor', 'Elemento / Pavimento', 'Eixos / Local Específico', 'Volume (m³)', 'fck Especificado (MPa)', 'Slump Projeto (cm)', 'Slump Aferido (cm)', 'Saída Usina', 'Chegada Obra', 'Início Descarga', 'Fim Descarga', 'Identificação dos CPs', 'Resistência 7d (MPa)', 'Resistência 28d (MPa)', 'Status', 'Responsável / Recebedor', 'Observações'];
      var tp = { 0: 'data', 5: 'numero', 6: 'numero', 8: 'numero', 9: 'hora', 10: 'hora', 11: 'hora', 12: 'hora', 14: 'numero', 15: 'numero' };
      var cc = nm.map(function (x, k) { return col(k + 1, x, tp[k] || 'texto', k === 16 ? { opcoes: ['Aprovado', 'Pendente', 'Reprovado'] } : {}); });
      var L = function (ln, a) { var v = {}; a.forEach(function (x, k) { if (x !== '' && x != null) v[k + 1] = x; }); return { linha: ln, d: a.map(function (x) { return x == null ? '' : String(x); }), v: v }; };
      t = { cols: cc, linhas: [
        L(9, ['2026-10-08', 'NF 1001', 'Usina Exemplo', 'Laje Pav 01', 'Eixos A–C / 1–3', 8, 30, '12 ± 2', 12, '07:10', '07:45', '07:55', '08:40', 'CP-01A / CP-01B', 22.1, 33.8, 'Aprovado', 'Engenharia', '']),
        L(10, ['2026-10-08', 'NF 1002', 'Usina Exemplo', 'Laje Pav 01', 'Eixos D–F / 1–3', 8, 30, '12 ± 2', 11, '07:50', '08:30', '08:40', '09:25', 'CP-02A / CP-02B', 23.0, 32.9, 'Aprovado', 'Engenharia', '']),
        L(11, ['2026-10-08', 'NF 1003', 'Usina Exemplo', 'Laje Pav 01', 'Eixos A–F / 4', 6, 30, '12 ± 2', 12.5, '08:35', '09:10', '09:20', '10:00', 'CP-03A / CP-03B', 21.6, 31.4, 'Aprovado', 'Engenharia', '']),
        L(12, ['2026-10-15', 'NF 1088', 'Usina Exemplo', 'Laje Pav 02', 'Eixos A–C / 1–2', 8, 30, '12 ± 2', 12, '06:50', '07:30', '07:40', '08:20', 'CP-04A / CP-04B', 22.4, 33.1, 'Aprovado', 'Engenharia', '']),
        L(13, ['2026-10-15', 'NF 1091', 'Usina Exemplo', 'Laje Pav 02', 'Eixos C–D / 3–4 (vigas V12 a V15)', 8, 30, '12 ± 2', 15, '07:30', '08:50', '09:10', '10:20', 'CP-05A / CP-05B', 19.2, 27.1, 'Pendente', 'Engenharia', 'Trânsito na chegada; água adicionada na obra?']),
        L(14, ['2026-10-15', 'NF 1095', 'Usina Exemplo', 'Laje Pav 02', 'Eixos E–F / 1–4', 7.5, 30, '12 ± 2', 11.5, '08:20', '09:00', '09:15', '10:00', 'CP-06A / CP-06B', 22.9, '', 'Pendente', 'Engenharia', '']),
        L(15, ['2026-11-12', 'NF 1210', 'Outra Usina', 'Pilares Pav 03', 'Pilares P01 a P10', 6, 35, '16 ± 2', 16, '13:00', '13:40', '13:50', '14:30', 'CP-07A / CP-07B', '', '', 'Pendente', 'Encarregado', ''])] };
    }
    t.id = id; t.aba = id; t.chave = 0; t.mostrar = []; t.livres = 100; t.novo = true;
    return (TAB[id] = t);
  }
  window.sisSS_ = function () { return SpreadsheetApp.getActiveSpreadsheet(); };
  window.SpreadsheetApp = { getActiveSpreadsheet: function () { return {
    getUrl: function () { return 'https://docs.google.com/spreadsheets/d/EXEMPLO/edit'; },
    getSheets: function () { return SIS_MODULOS.filter(function (m) { return m.aba; }).map(function (m, i) { return { getName: function () { return m.aba; }, getSheetId: function () { return i + 1; } }; }); } }; } };
  return function (fn, args) {
    args = args ? JSON.parse(JSON.stringify(args)) : [];
    var a = args[0];
    var obras = function () { return { acesso: { restrito: !!st.so, lista: st.so ? ['usuario@exemplo.com'] : [], souDono: true }, usuario: 'usuario', total: OB.length, temModelo: true, obras: OB.map(function (o) { return { id: o.id, nome: o.nome, resp: o.resp, url: 'https://docs.google.com/spreadsheets/d/' + o.id + '/edit' }; }) }; };
    if (fn === 'sisObras') return obras();
    if (fn === 'sisAcessoSistema') { if (a === 'so_eu') st.so = true; if (a === 'liberar') st.so = false; return obras().acesso; }
    if (fn === 'sisObraNova') { OB.push({ id: 'X' + (n++), nome: args[0], resp: args[1] }); return obras(); }
    if (fn === 'sisObraCadastrar') { OB.push({ id: 'Y' + (n++), nome: 'OBRA CADASTRADA', resp: args[1] }); return obras(); }
    if (fn === 'sisObraRemover') { OB = OB.filter(function (o) { return o.id !== a; }); return obras(); }
    if (fn === 'sisModeloDefinir') return obras();
    if (fn === 'sisAbaLer') return JSON.parse(JSON.stringify(tabela(a)));
    if (fn === 'sisConcretoPreparar') return JSON.parse(JSON.stringify(tabela('concreto')));
    if (fn === 'sisAbaSalvar') {
      var t = tabela(a), vals = args[2], l = args[1] || 100 + (n++), linha = t.linhas.filter(function (x) { return x.linha === l; })[0];
      if (!linha) { linha = { linha: l, d: t.cols.map(function () { return ''; }), v: {} }; t.linhas.unshift(linha); }
      Object.keys(vals).forEach(function (k) { linha.v[k] = vals[k]; linha.d[t.cols.map(function (c) { return c.i; }).indexOf(Number(k))] = vals[k]; });
      var r = JSON.parse(JSON.stringify(t)); r.salva = l; return r;
    }
    if (fn === 'sisAbaLimpar') { var t2 = tabela(a); t2.linhas = t2.linhas.filter(function (x) { return x.linha !== args[1]; }); return JSON.parse(JSON.stringify(t2)); }
    if (fn === 'sisPresenca') return { data: a || st.hoje, col: 8, primeira: '2026-09-01', pessoas: [
      { linha: 6, nome: 'Ajudante Teste', funcao: 'Servente', vinculo: 'Diarista', situacao: 'Ativo', valor: PRES.P[6] || '' },
      { linha: 7, nome: 'Pedreiro Teste', funcao: 'Pedreiro', vinculo: 'Prestador / empreiteiro', situacao: 'Ativo', valor: PRES.P[7] || '' }].map(function (p) { p.he = ((st.he || {})[(a || st.hoje) + '|' + p.linha]) || ''; return p; }),
      codigos: SIS_PRES_COD, heTipo: [0, 6].indexOf(new Date((a || st.hoje) + 'T12:00:00').getDay()) >= 0 ? (new Date((a || st.hoje) + 'T12:00:00').getDay() ? 'SAB' : 'DF') : 'UTIL', heRegras: HE_R() };
    if (fn === 'sisPresencaHE') { st.he = st.he || {}; var hh = Number(String(args[2] || 0).replace(',', '.')) || 0; if (hh) st.he[args[0] + '|' + args[1]] = hh; else delete st.he[args[0] + '|' + args[1]]; return hh; }
    if (fn === 'sisRelatorio') {
      var cabD = ['Data', 'Clima manhã', 'Clima tarde', 'Pedreiros', 'Serventes', 'Carpinteiro', 'Armadores', 'Bombeiro', 'Eletric.', 'Terceiros', 'Total efetivo', 'Equipamentos em obra', 'Serviços executados (onde e o quê)', 'Ocorrências / visitas / acidentes', 'Dia produtivo?'];
      var lin = function (d, n) { return [d, 'Bom', 'Bom', '3', '4', '', '', '', '', '', String(n), 'Betoneira', 'Alvenaria do 2º pavimento', n > 7 ? 'Visita do cliente' : '', 'Sim']; };
      var linhas = args[0] === 'rdo' ? [lin(args[1], 7)] : [lin('2026-11-16', 7), lin('2026-11-17', 9), lin('2026-11-18', 8)];
      return { tipo: args[0], de: args[1], ate: args[2], numero: 12, gerado: '19/11/2026 10:00', por: 'usuario',
        obra: { Obra: 'OBRA EXEMPLO', Engenheiro: 'Eng. Teste', 'Fase atual': 'Estrutura', 'Término previsto': '30/06/2028', 'Avanço físico real': '4,2%', 'Avanço físico previsto': '5,0%' },
        diario: { cab: cabD, linhas: linhas }, producao: { cab: ['Data', 'Serviço', 'Local (pav. / unidade)', 'Equipe / empreiteiro', 'Nº contrato (opcional)', 'Unid.', 'Quantidade executada', 'Nº de pessoas', 'Dias', 'Homens-dia'], linhas: [[args[1], 'Alvenaria', '2º pav.', 'Equipe A', '', 'm²', '42', '3', '1', '3']] },
        inspecoes: { cab: [], linhas: [] }, fvs: { cab: [], linhas: [] },
        presenca: { dias: [], porVinculo: { Diarista: 5 }, ausencias: [{ data: args[1], nome: 'Ajudante Teste', funcao: 'Servente', cod: 'A', desc: 'Atestado médico', obs: 'Consulta' }], homensDia: 21, faltas: 0 },
        custos: { total: 5000, porEtapa: { Estrutura: 5000 }, qtd: 2, orcamento: 'R$ 1.000.000', realizado: 'R$ 42.000', vencidas: 'R$ 0', aVencer7: 'R$ 3.000' },
        pendencias: [{ assunto: 'Compras atrasadas', qtd: 1 }], fotos: [] };
    }
    if (fn === 'sisPresencaMes') {
      var dias = []; for (var d = 1; d <= 30; d++) dias.push('2026-11-' + (d < 10 ? '0' : '') + d);
      var cod = function (i, base) { var w = new Date(dias[i] + 'T12:00:00').getDay(); return w === 0 || w === 6 ? '' : base(i); };
      return { mes: '2026-11', dias: dias, primeira: '2026-10-26', codigos: SIS_PRES_COD, pessoas: [
        { linha: 6, nome: 'Ajudante Teste', funcao: 'Servente', vinculo: 'Diarista', empresa: '', situacao: 'Ativo', v: dias.map(function (x, i) { return cod(i, function (j) { return j === 9 ? 'F' : j === 10 ? 'FJ' : 'P'; }); }), obs: dias.map(function (x, i) { return i === 10 ? 'Consulta' : ''; }) },
        { linha: 7, nome: 'Equipe Teste', funcao: 'Pedreiro', vinculo: 'Prestador / empreiteiro', empresa: 'Empreiteira Exemplo', situacao: 'Ativo', v: dias.map(function (x, i) { return cod(i, function (j) { return String(4 + j % 3); }); }), obs: dias.map(function () { return ''; }) }].map(function (p) { p.he = dias.map(function (d) { return ((st.he || {})[d + '|' + p.linha]) || ''; }); return p; }) };
    }
    function HE_R() { st.fich = st.fich || { pags: [] }; st.fich.cfg = st.fich.cfg || { adiant: 40, p: {} }; st.fich.cfg.he = st.fich.cfg.he || { util: 50, sab: 50, df: 100, divisor: 220, bloco: 3, parcial: 'inteiro' }; return st.fich.cfg.he; }
    if (/^sisUnidade(s|Servico|Evento|Pendencia)$/.test(fn)) {
      var U = st.un = st.un || (function () {
        var serv = ['2. Alvenaria', '3. Instalações hidráulicas', '4. Instalações elétricas', '5. Reboco', '6. Pintura'].map(function (n, k) { return { i: 4 + k, nome: n.replace(/^\d+\.\s*/, ''), rotulo: n }; });
        var lista = [], ln = 5, add = function (un, pav, tipo, feitos, extra) {
          lista.push(Object.assign({ linha: ln++, un: un, pav: pav, tipo: tipo, area: 50, pend: '', feitosN: feitos, vist: null, qual: [], hist: [], ini: {} }, extra || {})); };
        add('Loja 01', '01', 'Loja', 0); add('Loja 02', '01', 'Loja', 5, { vist: { aba: 'Vistoria Lojas', linha: 7, nc: 0, conf: 1, data: '2026-11-10', vistoriador: 'Eng. Exemplo', pend: '', resp: '', prazo: '', reinsp: '', sit: 'Liberada', entregue: '' } });
        ['01', '02', '03', '04'].forEach(function (f, k) { add('2' + f, '02', k % 2 ? 'Estúdio' : '1 quarto', [5, 3, 0, 5][k], k === 3 ? { vist: { aba: 'Vistoria Aptos', linha: 9, nc: 2, conf: .9, data: '2026-11-15', vistoriador: 'Eng. Exemplo', pend: 'Rejunte; tomada', resp: 'Equipe X', prazo: '2026-11-30', reinsp: '', sit: 'Com pendências', entregue: '' } } : {}); });
        ['01', '02', '03', '04'].forEach(function (f, k) { add('3' + f, '03', '1 quarto', [2, 0, 0, 1][k]); });
        return { serv: serv, lista: lista };
      })();
      if (fn === 'sisUnidadeServico') { var uu = U.lista.filter(function (x) { return x.linha === args[0]; })[0], k2 = args[1] - 4; uu.datas = uu.datas || {}; uu.datas[k2] = args[2]; uu.hist.unshift({ data: args[2] || st.hoje, un: uu.un, serv: U.serv[k2].nome, ev: args[2] ? 'Concluído' : 'Reaberto', pct: args[2] ? 100 : '', resp: args[3] || '', obs: args[4] || '', por: 'usuario' }); }
      if (fn === 'sisUnidadeEvento') { var ue = U.lista.filter(function (x) { return x.un === args[0]; })[0]; ue.hist.unshift({ data: args[3], un: ue.un, serv: args[1], ev: args[2], pct: args[4] === '' ? '' : Number(args[4]), resp: args[5], obs: args[6], por: 'usuario' }); }
      if (fn === 'sisUnidadePendencia') { var up = U.lista.filter(function (x) { return x.linha === args[0]; })[0]; up.pend = args[1]; up.hist.unshift({ data: st.hoje, un: up.un, serv: '', ev: args[1] ? 'Pendência' : 'Pendência resolvida', pct: '', resp: '', obs: args[1], por: 'usuario' }); }
      var uns = U.lista.map(function (x) {
        x.datas = x.datas || (function () { var d = {}; for (var q = 0; q < x.feitosN; q++) d[q] = '2026-11-' + (10 + q); return d; })();
        var serv = U.serv.map(function (sv, q) { var fimD = x.datas[q] || '', hs = x.hist.filter(function (h) { return h.serv === sv.nome; }), ini = hs.filter(function (h) { return h.ev === 'Iniciado'; }).map(function (h) { return h.data; })[0] || '';
          var ult = hs[0]; return { i: sv.i, fim: fimD, ini: ini, pct: fimD ? 1 : (ult && ult.pct !== '' ? ult.pct / 100 : 0), st: fimD ? 'concluido' : (ini || (ult && /Iniciado|Andamento|Reaberto/.test(ult.ev)) ? 'execucao' : 'nao'), resp: ult ? ult.resp : '', obs: ult ? ult.obs : '' }; });
        var feitos = serv.filter(function (z) { return z.st === 'concluido'; }).length, andando = serv.filter(function (z) { return z.st === 'execucao'; }).length;
        var vp = x.vist && /pend/i.test(x.vist.sit), vok = x.vist && /liberada|entregue/i.test(x.vist.sit);
        var stU = x.pend || vp ? 'pendencia' : feitos === serv.length ? (vok ? 'concluida' : 'vistoria') : feitos || andando ? 'execucao' : 'nao';
        var mot = []; if (x.pend) mot.push('Pendências anotadas na unidade'); if (vp) mot.push('Vistoria: ' + x.vist.sit + ' (' + x.vist.nc + ' NC)');
        return { linha: x.linha, un: x.un, pav: x.pav, tipo: x.tipo, area: x.area, pctPlan: '', vistFinal: '', pend: x.pend, serv: serv, feitos: feitos, andando: andando, pct: feitos / serv.length, st: stU, motivos: mot,
          inicio: '', ultimo: '', concluidaEm: stU === 'concluida' ? '2026-11-14' : '', vist: x.vist, qual: x.un === '204' ? [{ aba: 'Inspeções de Serviço', linha: 5, data: '2026-11-12', serv: 'Revestimento', local: 'Apto 204', res: 'Reprovado', oque: 'Peças ocas', resp: 'Equipe X', prazo: '2026-11-20', sit: 'Em aberto', aberta: true }] : [], hist: x.hist };
      });
      return JSON.parse(JSON.stringify({ hoje: st.hoje, obra: 'OBRA EXEMPLO', servicos: U.serv, unidades: uns, eventos: ['Iniciado', 'Andamento', 'Concluído'], temHistorico: true, regra: 'Regra de exemplo.' }));
    }
    if (fn === 'sisUnidadesNomes') return { unidades: [{ linha: 5, un: 'Loja 01', pav: '01', tipo: 'Loja' }, { linha: 6, un: '201', pav: '02', tipo: '1 quarto' }, { linha: 7, un: '202', pav: '02', tipo: 'Estúdio' }, { linha: 8, un: '301', pav: '03', tipo: '1 quarto' }, { linha: 9, un: '302', pav: '03', tipo: '1 quarto' }],
      servicos: [{ i: 4, nome: 'Alvenaria', rotulo: '2. Alvenaria' }, { i: 5, nome: 'Instalações hidráulicas', rotulo: '3. Instalações hidráulicas' }] };
    if (fn === 'sisUnidadesLote') { st.lote = args; return args[2].length; }
    if (fn === 'verLote') return st.lote;
    if (fn === 'sisCotacaoCompra') { st.compra = args[0]; TAB.cotacoes.linhas[0].v[39] = 'Compra nº 2'; return { compra: 2, linha: 6 }; }
    if (fn === 'sisComprasLancadas') return st.lancada ? { '1': 40 } : {};
    if (fn === 'sisCompraLancar') { if (st.lancada) throw new Error('Esta compra já foi lançada (linha 40 de Lançamentos).'); st.lancada = true; return { linha: 40 }; }
    if (/^sis(LinhaTempo|Tarefa)/.test(fn)) {
      var LTM = st.lt || (st.lt = (function () {
        var A = function (l, id, et, nome, resp, ini, fim, pct, status, dep) { return { linha: l, id: String(id), etapa: et, nome: nome, resp: resp, dep: dep || [], fixo: '', fixoFormula: false, dur: 10, ini: ini, fim: fim, pct: pct, status: status, obs: '' }; };
        return { hoje: st.hoje, inicioObra: '2026-09-01', feriados: ['2026-11-20'], motivos: ['Chuva', 'Falta de material', 'Falta de mão de obra', 'Serviço anterior atrasado', 'Projeto / revisão', 'Antecipação (frente liberada)', 'Outro'], temHistorico: true,
          equipes: ['Equipe estrutura', 'Equipe A — alvenaria', 'Reboco (empreiteiro)', 'Elétrica', 'Hidráulica'],
          ativ: [A(7, 1, 'Preliminares', 'Canteiro: tapume e barracão', 'Equipe A — alvenaria', '2026-09-01', '2026-09-14', 1, 'Concluído'),
            A(8, 2, 'Estrutura', 'Estrutura Pav 08', 'Equipe estrutura', '2026-11-02', '2026-11-13', 1, 'Concluído', ['1']),
            A(9, 3, 'Estrutura', 'Estrutura Pav 09', 'Equipe estrutura', '2026-11-04', '2026-11-17', 0.6, 'Atrasado', ['2']),
            A(10, 4, 'Estrutura', 'Estrutura Pav 10', 'Equipe estrutura', '2026-11-18', '2026-12-01', 0, 'Em andamento', ['3']),
            A(11, 5, 'Vedações', 'Alvenaria Pav 08', 'Equipe A — alvenaria', '2026-11-10', '2026-11-27', 0.35, 'Em andamento', ['2']),
            A(12, 6, 'Vedações', 'Alvenaria Pav 09', 'Equipe A — alvenaria', '2026-11-30', '2026-12-18', 0, 'Não iniciado', ['3']), 
            A(13, 7, 'Acabamento', 'Reboco / emboço interno', 'Reboco (empreiteiro)', '2026-11-09', '2026-12-11', 0.4, 'Em andamento'),
            A(14, 8, 'Acabamento', 'Contrapiso', '', '2026-12-02', '2026-12-15', 0, 'Não iniciado', ['7']),
            A(15, 9, 'Instalações', 'Instalações elétricas e hidráulicas embutidas', 'Elétrica', '2026-11-05', '2026-11-16', 0.5, 'Atrasado'),
            A(16, 10, 'Instalações', 'Prumadas e combate a incêndio', 'Hidráulica', '2026-11-16', '2026-11-27', 0.1, 'Em andamento'),
            A(17, 11, 'Acabamento', 'Fachada: reboco e revestimento', '', '', '', 0, 'Sem data', ['6']),
            A(18, 12, 'Acabamento', 'Forro de gesso', 'Reboco (empreiteiro)', '2026-11-20', '2026-12-04', 0, 'Não iniciado')],
          temDefasagem: true, hist: [{ quando: '2026-11-17T16:10', id: '3', ativ: 'Estrutura Pav 09', tipo: 'Atraso', texto: 'Chuva na segunda; concretagem passou para quinta.', motivo: 'Chuva', de: '', para: '', por: 'usuario' }],
          diario: { 'Estrutura Pav 09': [{ data: '2026-11-16', oc: 'Armação conferida pela FVS.' }, { data: '2026-11-13', oc: '' }] } };
      })());
      var ach = function (l) { return LTM.ativ.filter(function (x) { return x.linha === l; })[0]; };
      if (fn === 'sisTarefaMover') {
        var am = ach(args[0]), quando = st.hoje + 'T10:00';
        if (args[1] && !args[3]) throw new Error('Escolha o motivo do replanejamento.');
        if (args[2] !== null && args[2] !== undefined && args[2] !== am.resp) { LTM.hist.push({ quando: quando, id: am.id, ativ: am.nome, tipo: 'Equipe', texto: (am.resp || 'sem equipe') + ' → ' + (args[2] || 'sem equipe'), motivo: '', de: '', para: '', por: 'usuario' }); am.resp = args[2]; if (args[2] && LTM.equipes.indexOf(args[2]) < 0) LTM.equipes.push(args[2]); }
        if (args[1]) { var de = am.ini, nv = args[1] === 'dep' ? de : args[1], dur = am.ini && am.fim ? Math.round((new Date(am.fim) - new Date(am.ini)) / 864e5) : 9; am.ini = nv; am.fim = new Date(new Date(nv + 'T12:00:00Z').getTime() + dur * 864e5).toISOString().slice(0, 10); am.fixo = args[1] === 'dep' ? '' : nv; if (am.status === 'Sem data') am.status = 'Não iniciado';
          LTM.hist.push({ quando: quando, id: am.id, ativ: am.nome, tipo: 'Replanejamento', texto: args[4] || '', motivo: args[3], de: de, para: nv, por: 'usuario' }); }
        else if (args[4]) LTM.hist.push({ quando: quando, id: am.id, ativ: am.nome, tipo: 'Observação', texto: args[4], motivo: '', de: '', para: '', por: 'usuario' });
      }
      if (fn === 'sisTarefaRegistrar') { var ar = ach(args[0]); if (!args[2]) throw new Error('Escreva o que aconteceu.'); LTM.hist.push({ quando: st.hoje + 'T11:00', id: ar.id, ativ: ar.nome, tipo: args[1], texto: args[2], motivo: args[3] || '', de: '', para: '', por: 'usuario' }); }
      return JSON.parse(JSON.stringify(LTM));
    }
    if (fn === 'sisAtividades') return [{ etapa: 'Preliminares', atividade: 'Canteiro: tapume e barracão' }, { etapa: 'Infraestrutura', atividade: 'Demolição e limpeza do terreno' }, { etapa: 'Infraestrutura', atividade: 'Contenção das divisas' }, { etapa: 'Estrutura', atividade: 'Estrutura Pav 01 — Térreo' }];
    if (fn === 'sisDiarioPadronizar') return 1;
    if (fn === 'sisDiarioClassificar') { st.cls = args[0]; return args[0].length; }
    if (fn === 'verCls') return st.cls;
    if (fn === 'sisAtalhos') { st.atalhos = args[0]; return args[0]; }
    if (fn === 'sisPensao') { st.pens = st.pens || {}; var sv = args[0]; if (sv) { if (Number(sv.pens)) st.pens[sv.linha] = { pens: Number(sv.pens), base: sv.base }; else delete st.pens[sv.linha]; } return JSON.parse(JSON.stringify(st.pens)); }
    if (/^sisFichado/.test(fn) || (/^sisDiarista(Pago|Cancelar|Previsao)$/.test(fn) && st.fich && st.fich.pags.some(function (g) { return g.lanc === args[0]; }))) {
      var FI = st.fich = st.fich || { pags: [] };
      if (fn === 'sisFichadoLancar') FI.pags.push({ linha: args[0], mes: args[1], lanc: 100 + FI.pags.length, tipo: args[2], valor: Number(String(args[3]).replace(/\./g, '').replace(',', '.')), status: args[6] === 'Pago' ? 'Pago' : (args[6] || 'Lançado'), venc: args[4], pagoEm: args[6] === 'Pago' ? args[4] : '', forma: args[5] });
      if (fn === 'sisDiaristaPago') (function (lista) { var g = lista.filter(function (x) { return x.lanc === args[0]; })[0]; if (!g) return; var v = Number(String(args[2] || '').replace(/\./g, '').replace(',', '.')) || g.valor;
        if (v < g.valor - 0.005) { var nv = JSON.parse(JSON.stringify(g)); nv.lanc = g.lanc + 500; nv.valor = Math.round((g.valor - v) * 100) / 100; nv.status = 'Lançado'; nv.pagoEm = ''; lista.push(nv); g.valor = v; }
        g.status = 'Pago'; g.pagoEm = args[1]; })(FI.pags);
      if (fn === 'sisDiaristaPrevisao') FI.pags.forEach(function (g) { if (g.lanc === args[0]) { g.venc = args[1]; g.status = args[2]; } });
      if (fn === 'sisDiaristaCancelar') FI.pags.forEach(function (g) { if (g.lanc === args[0]) g.status = 'Cancelado'; });
      FI.cfg = FI.cfg || { adiant: 40, p: {} };
      HE_R();
      if (fn === 'sisFichadoConfig' && args[0] === -1) { var hv = args[1]; FI.cfg.he = { util: +hv.util, sab: +hv.sab, df: +hv.df, divisor: +hv.divisor, bloco: +hv.bloco, parcial: hv.parcial }; return FI.cfg; }
      if (fn === 'sisFichadoConfig') { if (args[0] === 0) FI.cfg.adiant = args[1].adiant; else FI.cfg.p[args[0]] = { vt: !!args[1].vt, dep: Number(args[1].dep) || 0 }; return FI.cfg; }
      var mesF = fn === 'sisFichados' ? args[0] : (FI.mes || '2026-11'); FI.mes = mesF;
      if (fn !== 'sisFichados' && fn !== 'sisFichadoLancar') return SIS_MOCK('sisDiaristas', []);
      return { mes: mesF, hoje: st.hoje, dias: [], cfg: FI.cfg, feriados: ['2026-11-02', '2026-11-15', '2026-11-20'], codigos: SIS_PRES_COD, tipos: { ADIANTAMENTO: 'Adiantamento (vale)', SALARIO: 'Salário do mês', BENEFICIOS: 'Vale-transporte / alimentação' }, pessoas: [
        { linha: 8, nome: 'Fichado Teste', funcao: 'Mestre de obras', vinculo: 'Fichado (CLT)', salario: 4200, admissao: '2026-08-03', saida: '', cont: { P: 14, '½': 1, F: 1, A: 2 }, datas: { F: ['2026-11-09'], A: ['2026-11-12', '2026-11-13'] }, obs: ['12/11 A: Atestado de 2 dias'], semPresenca: false, he: Object.keys(st.he || {}).filter(function (k) { return /\|8$/.test(k) && k.slice(0, 7) === mesF; }).map(function (k) {
          var d = k.slice(0, 10), w = new Date(d + 'T12:00:00').getDay(); return { data: d, horas: st.he[k], tipo: w === 0 || ['2026-11-02', '2026-11-15', '2026-11-20'].indexOf(d) >= 0 ? 'DF' : w === 6 ? 'SAB' : 'UTIL' }; }) },
        { linha: 9, nome: 'Novo Fichado', funcao: 'Engenheiro', vinculo: 'Fichado (CLT)', salario: 6000, admissao: '2026-11-17', saida: '', cont: { P: 2 }, datas: {}, obs: [], semPresenca: false, he: [] }
      ].map(function (p) { p.pagamentos = FI.pags.filter(function (g) { return g.linha === p.linha && g.mes === mesF; }); return p; }) };
    }
    if (/^sisDiarista/.test(fn)) {
      var DI = st.diar = st.diar || { ate: {}, pags: [] };
      var diasT = ['2026-11-03', '2026-11-04', '2026-11-05', '2026-11-06', '2026-11-10', '2026-11-11', '2026-11-12', '2026-11-13', '2026-11-16', '2026-11-17', '2026-11-18'];
      var monta = function () {
        var pes = [{ linha: 6, nome: 'Ajudante Teste', funcao: 'Servente', diaria: 150 }, { linha: 7, nome: 'Equipe Teste', funcao: 'Pedreiro', diaria: 250 }];
        return { hoje: st.hoje, heRegras: HE_R(), outras: [{ linha: 8, nome: 'Fichado Teste', vinculo: 'Fichado (CLT)' }], pessoas: pes.map(function (p) {
          var ps = DI.pags.filter(function (g) { return g.linha === p.linha && g.status !== 'Cancelado'; }), lim = DI.ate[p.linha] || st.hoje;
          var d = diasT.filter(function (x) { return x <= lim && !ps.some(function (g) { return x >= g.de && x <= g.ate; }); }).map(function (x, i) { return [x, i === 2 && p.linha === 6 ? 0.5 : 1]; });
          Object.keys(st.he || {}).filter(function (k) { return k.split('|')[1] === String(p.linha) && k.slice(0, 10) <= lim; }).forEach(function (k) { var w = Math.floor(st.he[k] / HE_R().bloco); if (w) d.push([k.slice(0, 10), w, 'HE', st.he[k]]); });
          d.sort(function (x, y) { return x[0] < y[0] ? -1 : 1; });
          var q = d.reduce(function (a, x) { return a + x[1]; }, 0);
          return Object.assign({ vinculo: 'Diarista', pagamento: 'Quinzenal', etapa: 'Infraestrutura', temPix: p.linha === 6, situacao: 'Ativo', diaristaAte: DI.ate[p.linha] || '', semPresenca: false, outros: [],
            aberto: { dias: d, qtd: q, valor: q * p.diaria, de: d.length ? d[0][0] : '', ate: d.length ? d[d.length - 1][0] : '' },
            pagamentos: DI.pags.filter(function (g) { return g.linha === p.linha; }) }, p);
        }) };
      };
      if (fn === 'sisDiaristaLancar') {
        var pp = monta().pessoas.filter(function (x) { return x.linha === args[0]; })[0], ds = pp.aberto.dias.filter(function (x) { return x[0] >= args[1] && x[0] <= args[2]; }), qq = ds.reduce(function (a, x) { return a + x[1]; }, 0);
        if (!qq) throw new Error('Não há diárias em aberto nesse período.');
        DI.pags.unshift({ linha: args[0], lanc: 10 + DI.pags.length, de: ds[0][0], ate: ds[ds.length - 1][0], dias: qq, valor: qq * pp.diaria, status: args[5] === true || args[5] === 'Pago' ? 'Pago' : (args[5] || 'Lançado'), venc: args[3], pagoEm: args[5] ? args[3] : '', forma: args[4] });
      }
      if (fn === 'sisDiaristaPago') (function (lista) { var g = lista.filter(function (x) { return x.lanc === args[0]; })[0]; if (!g) return; var v = Number(String(args[2] || '').replace(/\./g, '').replace(',', '.')) || g.valor;
        if (v < g.valor - 0.005) { var nv = JSON.parse(JSON.stringify(g)); nv.lanc = g.lanc + 500; nv.valor = Math.round((g.valor - v) * 100) / 100; nv.status = 'Lançado'; nv.pagoEm = ''; lista.push(nv); g.valor = v; }
        g.status = 'Pago'; g.pagoEm = args[1]; })(DI.pags);
      if (fn === 'sisDiaristaPrevisao') DI.pags.forEach(function (g) { if (g.lanc === args[0]) { g.venc = args[1]; g.status = args[2]; } });
      if (fn === 'sisDiaristaCancelar') DI.pags.forEach(function (g) { if (g.lanc === args[0]) g.status = 'Cancelado'; });
      if (fn === 'sisDiaristaAte') { if (args[1]) DI.ate[args[0]] = args[1]; else delete DI.ate[args[0]]; }
      return monta();
    }
    if (fn === 'sisPresencaMarcar') { PRES.P[args[0]] = args[2]; return true; }
    if (fn === 'sisSalvarDemanda') { if (!a.ID) { a.ID = 'D' + (n++); st.demandas.push(a); } else st.demandas = st.demandas.map(function (d) { return d.ID === a.ID ? a : d; }); }
    if (fn === 'sisSalvarFornecedor') { if (!a.ID) { a.ID = 'F' + (n++); st.fornecedores.push(a); } else st.fornecedores = st.fornecedores.map(function (d) { return d.ID === a.ID ? a : d; }); }
    if (fn === 'sisSalvarInteracao') { if (!a.ID) { a.ID = 'I' + (n++); a.Autor = 'usuario'; st.interacoes.push(a); } else st.interacoes = st.interacoes.map(function (d) { return d.ID === a.ID ? a : d; }); }
    if (fn === 'sisImportarFornecedores') { Object.keys(st.historico).forEach(function (k) { if (!st.fornecedores.some(function (f) { return f.Nome.toLowerCase() === k; })) st.fornecedores.push({ ID: 'F' + (n++), Nome: st.historico[k].nome, Tipo: 'Fornecedor', 'Situação': 'Ativo' }); }); }
    var r = JSON.parse(JSON.stringify(st)); if (fn === 'sisImportarFornecedores') r.importados = 2;
    if (fn === 'sisPlanReprogramar') { var tp = tabela('planejamento'); var r0 = JSON.parse(JSON.stringify(tp)); r0.copiadas = 1; return r0; }
    if (fn === 'sisIaConfig' || fn === 'sisIaSalvarConfig') { if (fn === 'sisIaSalvarConfig') IA.ligado = !!a.ligado; return { ligado: IA.ligado, temChave: IA.ligado, chaveFim: 'abcd', modelo: 'claude-haiku-5-5', modelos: [['claude-haiku-5-5', 'Haiku'], ['claude-sonnet-5-5', 'Sonnet']], limite: 300, usoMes: { perguntas: 0, entrada: 0, saida: 0, custoUS: 0 } }; }
    if (fn === 'sisIaPerguntar') return { texto: 'Resposta de **teste**.\n- item 1', propostas: [{ tipo: 'demanda', titulo: 'Nova demanda', dados: { 'Título': 'Comprar cimento', Status: 'A fazer' }, campos: [{ nome: 'Título', valor: 'Comprar cimento' }], resumo: 'Comprar cimento' }] };
    if (fn === 'sisExecPrazo') return a || '';
    if (fn === 'sisExecutivo') {
      var rl = SIS_MOCK('sisRelatorio', ['periodo', args[1], args[2]]);
      return { obraId: 'A1', obra: 'OBRA EXEMPLO', de: args[1], ate: args[2], hoje: st.hoje, custos: true, perfil: 'Administrador', admin: true, prazoContratual: '2028-12-31',
        'Engenheiro': 'Eng. Teste', 'Fase atual': 'Estrutura', 'Início da obra': '01/09/2026', 'Término previsto': '30/06/2028', 'Produtividade média — % da meta (30 dias)': '92%', 'FVS em aberto': '2', 'Inspeções de serviço reprovadas em aberto': '1', 'Compras atrasadas': '1', 'Lajes concluídas': '2', 'Total de lajes': '16', 'PPC médio 4 semanas': '75%',
        avanco: { real: 0.042, previsto: 0.05 },
        fin: { orcamento: 1000000, realizado: 60000, vencidas: 0, aVencer7: 3000, comprometido: 80000, contratado: 120000, medido: 40000, custoFichados: 10000, custoDiaristas: 5000, custoPrestadores: 20000, acimaOrcado: 1 },
        curva: [['2026-11-02', 0.02, 0.02], ['2026-11-09', 0.03, 0.028], ['2026-11-16', 0.04, 0.035], ['2026-11-23', 0.05, null], ['2026-11-30', 0.06, null]],
        crono: [{ etapa: 'Preliminares', ativ: 'Canteiro', resp: 'Eng. Teste', ini: '2026-09-01', fim: '2026-09-30', pct: 1, status: 'Concluído' }, { etapa: 'Fundação', ativ: 'Estacas', resp: 'Equipe A', ini: '2026-10-01', fim: '2026-11-10', pct: 0.6, status: 'Atrasado' }, { etapa: 'Estrutura', ativ: 'Lajes', resp: 'Equipe B', ini: '2026-12-01', fim: '2027-08-30', pct: 0, status: 'Não iniciado' }],
        diario: rl.diario, producao: rl.producao, presenca: rl.presenca, pendencias: rl.pendencias, inspecoes: rl.inspecoes, fvs: rl.fvs, custosPeriodo: rl.custos,
        custoMes: { '2026-10': { Fundação: 20000 }, '2026-11': { Fundação: 30000, Preliminares: 10000 } }, contasAbertas: [{ venc: '2026-11-20', desc: 'Concreto', valor: 4000 }],
        etapasOrc: [['Fundação', 200000, 50000], ['Preliminares', 30000, 10000]], planSemana: 0, motivos: { 'Material não chegou': 1 }, demandasAtrasadas: [], obras: [{ id: 'A1', nome: 'OBRA EXEMPLO' }, { id: 'B2', nome: 'OBRA DOIS' }] };
    }
    if (fn === 'sisOrcConfirmar') return !!a;
    if (fn === 'sisConsultaLer' || fn === 'sisConsultaGravar') {
      if (fn === 'sisConsultaGravar') CONSV[args[1] + ',' + args[2]] = args[3];
      var L = function (r, c, v) { return CONSV[r + ',' + c] != null ? CONSV[r + ',' + c] : v; };
      return { id: a, aba: a, ncol: 4, mesc: [], linhas: [
        [{ v: 'Título da aba' }, { v: '' }, { v: '' }, { v: '' }],
        [{ v: 'Explicação da aba de exemplo, com texto longo para ocupar a linha inteira da tabela.' }, { v: '' }, { v: '' }, { v: '' }],
        [{ v: 'Etapa', e: 2 }, { v: 'Orçado', e: 2 }, { v: 'Gasto', e: 2 }, { v: 'Saldo', e: 2 }],
        [{ v: 'Fundação' }, { v: L(4, 2, 'R$ 200.000,00') }, { v: 'R$ 50.000,00', f: 1 }, { v: 'R$ 150.000,00', f: 1 }],
        [{ v: 'Estrutura' }, { v: L(5, 2, 'R$ 400.000,00') }, { v: 'R$ 0,00', f: 1 }, { v: 'R$ 400.000,00', f: 1 }]] };
    }
    if (fn === 'sisFotos') return { fotos: [], pasta: '' };
    if (fn === 'sisFotoEnviar') return { pasta: 'https://drive.google.com/drive/folders/EXEMPLO', foto: { id: 'X' + (n++), nome: args[3], url: '#' } };
    if (fn === 'sisPerfis') return { lista: PERFIS, dono: 'usuario@exemplo.com', compartilhados: ['mestre@exemplo.com'], perfis: ['Administrador', 'Engenheiro', 'Encarregado', 'Consulta'], desc: { Administrador: 'Tudo.', Engenheiro: 'Tudo menos perfis.', Encarregado: 'Dia a dia, sem custos.', Consulta: 'Só vê.' } };
    if (fn === 'sisPerfisSalvar') { PERFIS = a; return SIS_MOCK('sisPerfis', []); }
    if (fn === 'sisRegistroLer') return { total: 3, linhas: [
      { quando: '2026-12-19 09:14:02', usuario: 'mestre@exemplo.com', acao: 'Marcou presença', tela: '', res: 'ok', det: '["2026-12-19",7,"P"]' },
      { quando: '2026-12-19 08:40:10', usuario: 'ana@exemplo.com', acao: 'Gravou registro', tela: 'Diário de Obra', res: 'erro', det: '[{"A":"2026-12-19"}] | Outra pessoa está gravando nesta obra agora.' },
      { quando: '2026-12-18 17:02:55', usuario: 'ana@exemplo.com', acao: 'Alterou perfis de acesso', tela: '', res: 'negado', det: '[] | Seu perfil (Encarregado) não permite esta ação.' }] };
    if (fn === 'sisBackupConfig') { var B = st.bk || (st.bk = { ativo: false, por: '', manter: 30, ultimo: null, pasta: '', meuGatilho: false, eu: 'usuario@exemplo.com' });
      if (a === 'ligar') { B.ativo = true; B.por = B.eu; B.meuGatilho = true; B.manter = args[1] || 30; B.pasta = 'https://drive.google.com/drive/folders/EXEMPLO'; }
      if (a === 'desligar') { B.ativo = false; B.meuGatilho = false; } if (a === 'manter') B.manter = args[1];
      return JSON.parse(JSON.stringify(B)); }
    if (fn === 'sisBackupAgora') { var B2 = st.bk || (st.bk = { manter: 30, eu: 'usuario@exemplo.com' }); B2.ultimo = { quando: st.hoje + ' 10:00', ok: 2, falhas: ['Obra Antiga: Sem acesso à planilha desta obra.'], por: 'usuario@exemplo.com' }; return B2.ultimo; }
    if (/^sisPlano/.test(fn)) { // planejamento da obra: guarda em memória como o servidor guarda nas abas
      var PS = st.po || (st.po = { revs: [], atv: {}, apo: [], sem: [] }), agora = st.hoje + ' 10:00';
      var plano = function () { return JSON.parse(JSON.stringify({ hoje: st.hoje, feriados: ['2026-11-20', '2026-12-25', '2027-01-01'], revs: PS.revs, atv: PS.atv, apo: PS.apo, sem: PS.sem, edita: true })); };
      if (fn === 'sisPlanoRascunho') { PS.revs = PS.revs.filter(function (r) { return r.rev !== 'R'; }); delete PS.atv.R; if (args[1].length) { PS.atv.R = args[1]; PS.revs.push({ rev: 'R', nome: 'Rascunho', sit: 'Rascunho', data: agora, inicio: a, corte: '', fim: '', n: args[1].length, por: 'usuario', obs: '' }); } }
      if (fn === 'sisPlanoPublicar') { var nv = PS.revs.filter(function (r) { return r.rev !== 'R'; }).length; PS.revs = PS.revs.filter(function (r) { return r.rev !== 'R'; }); delete PS.atv.R; PS.revs.forEach(function (r) { if (r.sit === 'Vigente') r.sit = 'Substituída'; });
        PS.revs.push({ rev: String(nv), nome: a, sit: nv ? 'Vigente' : 'Linha de base', data: agora, inicio: args[2], corte: args[3], fim: args[4], n: args[5].length, por: 'usuario', obs: args[1] }); PS.atv[String(nv)] = args[5]; }
      if (fn === 'sisPlanoFechar') { args[3].forEach(function (x) { PS.apo.push({ si: a, sf: args[1], id: x.id, n: x.n, st: x.st, ini: x.st === 'Não iniciada' ? '' : x.ini, fim: x.st === 'Concluída' ? x.fim : '', mot: x.mot, txt: x.txt, rev: args[2], por: 'usuario', em: agora }); });
        PS.sem.push({ si: a, sf: args[1], em: agora, por: 'usuario', rev: args[2], prev: args[4], conc: args[5], ppc: args[4] ? args[5] / args[4] : null, fim: args[6] }); }
      return plano();
    }
    if (fn === 'sisCarregar') {
      r.config = sisConfig_(); r.atalhos = st.atalhos || null;
      r.permissoes = { perfil: 'Administrador', descricao: 'Tudo.', grava: true, apaga: true, custos: true, admin: true, modulos: r.config.modulos.map(function (m) { return m.id; }) };
      r.inicio = { pend: [{ assunto: 'Boletos vencidos', qtd: 0 }, { assunto: 'Dias sem registro no Diário', qtd: 2 }, { assunto: 'Compras atrasadas', qtd: 1 }],
        painel: { avanco: { real: 0.042, previsto: 0.05 }, termino: '03/07/2029', atrasadas: 1,
          custo: { orcamento: 1000000, realizado: 42000, partes: [['Mão de obra e serviços', 30000], ['Material', 9000], ['Equipamento', 3000]] },
          pagar: [['Mês atual', 8000], ['Próximo mês', 12000], ['Daqui a 2 meses', 3000]], vencidas: 0,
          equipe: [['Pedreiros', 3], ['Serventes', 4], ['Carpinteiros', 2]],
          efetivo: [['2026-11-10', 6], ['2026-11-11', 8], ['2026-11-12', 9], ['2026-11-13', 7], ['2026-11-16', 9], ['2026-11-17', 10]],
          etapas: [['Preliminares', 60000, 30000], ['Fundação', 250000, 12000], ['Estrutura', 400000, 0]] },
        numeros: [{ campo: 'Avanço físico real', valor: '4,2%' }, { campo: 'Avanço físico previsto', valor: '5,0%' }, { campo: 'Orçamento (R$)', valor: 'R$ 1.000.000,00' }, { campo: 'Realizado (R$)', valor: 'R$ 42.000,00' }] };
    }
    return r;
  };
})();

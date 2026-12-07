/* ===== v22 · Ofício: Manufatura e Disegno, Caminhos visíveis, Rotina do ciclo 2 e ganchos =====
   Fonte: os docs "Manufatura Way — Codex dos Papéis" e "Disegno Way — Codex da Visão e do Projeto" e o pedido de 07/12/2026:
   manter Físico (Aesthetic), Manufatura, Disegno, idiomas (Lingua) e escrita (Ofício da Escrita do Flâneur), além de
   Navigation e Founder; o resto fica escondido nos Ajustes, com XP, nós e histórico guardados.
   · Caminhos visíveis: S.settings.vis = {off:[Caminhos], br:{Caminho:[vertentes]}}. Escondido não anda (E.reqOk) e some
     das listas (Status, Caminhos, Missões, Coleção, Lojas, Biblioteca, retrato das Sombras e Cidade).
   · Ranks E a S das duas Ways: as provas MF41…MF46 e DS46…DS51, em ordem (E.ofRank).
   · Especializações da Disegno: uma ativa por vez em S.dsg = {esp, log}; a Papelaria roda junto; o diário do Traço Próprio
     corre desde o início; o Coringa abre depois da primeira prova de mestre.
   · XP dupla dos nós com n.xw (soma no E.v21XP do 87).
   · Rotina: ciclo 2 a partir de 08/12/2026 (Disegno, Manufatura, Corpus e japonês na Onda 1); os dias do ciclo 1 seguem
     avaliados com os blocos do ciclo 1.
   · Migração (S.flags.v22): no save que já existia, aplica a configuração de dezembro e põe Disegno e Manufatura no foco. */
(function(){
  Object.assign(SYS.ICONS, {
    folio:'M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6zM9 3v18M4 7h3M4 11h3M4 15h3M12 8h5M12 12h5',
    nib:'M12 22L6 11l6-9 6 9zM12 2v11M10.5 14.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0'
  });

  var OF = SYS.OFICIO = {
    WAYS: ['manufatura', 'disegno'],
    DESDE: '2026-12-07',
    RANKS: {manufatura:['MF41','MF42','MF43','MF44','MF45','MF46'], disegno:['DS46','DS47','DS48','DS49','DS50','DS51']},
    LETRAS: ['—','E','D','C','B','A','S'],
    LIBERA: {
      manufatura:['Vender refis e cadernetas','Essential v1: A5, 3 capas, 4 miolos','Peças costuradas avulsas','Signature','Atelier com embalagem','Escala'],
      disegno:['O diário visual como hábito','Ícones e capas simples para a Manufatura; abre a Papelaria','A ficha de corte da capa dura; abre as Especializações','Capas próprias no Signature; abre o Traço Próprio','O Atelier com projeto desenhado','O título da Way']
    },
    VIS_V22: {off:['architect','mind'], br:{vitruviano:['mat','har','phi','pol'], flaneur:['obs','aca','pub']}},
    REGRAS: {
      manufatura:[
        ['Peça ou não conta','Toda sessão termina com algo físico: uma tira, um canto, uma página, um caderno.'],
        ['Diário de bancada','Cada peça vira foto e três linhas: o que foi, quanto tempo levou, o que melhorar.'],
        ['Sucata é munição','Peça errada vai para a caixa de sucata e volta como material de treino.'],
        ['XP dupla','Capa, ícone e lettering desenhados à mão contam na Disegno e na Manufatura; custo e valor percebido contam no Founder.'],
        ['Filtro do arco','Ferramenta nova só entra se tiver um treino que a use na mesma semana.'],
        ['Compre por fase','Cada fase do Arsenal só entra quando o rank anterior fechou: a loja trava os itens pelas provas.']
      ],
      disegno:[
        ['Sketchbook sempre junto','O diário de observação vive no bolso, não na gaveta.'],
        ['Fidelidade se mede','Toda cópia e todo desenho de memória passam pela sobreposição a 50%, e o desvio vai para o diário.'],
        ['Regra dos 50%','Metade do tempo de desenho é livre: é o que mantém a Way divertida.'],
        ['XP dupla','Capa, ícone, lettering, planificação e produto usados na Manufatura contam nas duas Ways.'],
        ['Filtro do arco','Livro ou curso novo só entra se tiver um exercício feito na mesma semana.'],
        ['Cópia é estudo','Arte de outro autor copiada não vai para produto à venda; fanart idem.']
      ]
    },
    RITMO: {
      manufatura:[['Diário','Um treino de bolso','15 a 45 min'],['Semanal','Uma peça inteira: caderno, capa ou caixa','2 a 4 h, de preferência no fim de semana'],['Mensal','A prova do rank, se o anterior estiver fechado','Um dia de bancada']],
      disegno:[['Diário','10 min de linha e um treino do ramo do dia: Visão num dia, Projeto no outro','30 a 45 min'],['Semanal','Uma peça completa: uma prancha de Bargue, uma capa ou um produto em 4 vistas','2 a 3 h'],['Mensal','A prova do rank, se o anterior estiver fechado','Uma tarde']]
    },
    BOLSO: {
      manufatura:[['2 min','Achar a fibra de um papel; trocar a lâmina; anotar uma ideia de layout.'],['15 min','10 tiras de 1 cm; um ícone vetorizado; uma página do caderno de amostras; dois cantos de revestimento.'],['30 min','Uma caderneta A6 em canoa; um layout novo no gerador; uma luva pequena; uma rodada do Bézier Game.']],
      disegno:[['2 min','Um contorno cego de algo na mesa; uma caixa girada; olhar um objeto 10 segundos e desenhar de memória.'],['15 min','Uma página de elipses; um estudo de valor em miniatura; um nome em lettering; 10 miniaturas de capa.'],['30 min','Uma cópia com sobreposição; três vistas cotadas de um objeto; um ciclo completo de memória com correção.']]
    },
    ARSENAL: [
      ['0 · Já na Infomax','Epson L15150 (gráfica), EcoTank (casa), computador','Produção na L15150 e testes na EcoTank; nenhuma das duas faz toner foil'],
      ['1 · Bancada (ranks E a C)','Base de corte, estilete, régua de aço, esquadro, dobradeira, sovela, agulhas, linha encerada, PVA, pincéis, prensa simples; papelão, Pólen, offset, percalux, gaze','Treino manual e primeiras peças costuradas'],
      ['2 · Essential (rank D)','Wire-o 3:1 conjugada, laminadora e BOPP, canteadeira, guilhotina A4','Produção do catálogo'],
      ['3 · Signature (rank B)','Cameo 5, caneta térmica, vinil, laser monocromática opcional só para o foil, vincadeira, guilhotina A3','Personalização e refile em lote'],
      ['4 · Atelier e escala','Hot stamping com clichês, prensa de encadernação, laser CO₂ numa fase futura','Couro, logos em lote, peças únicas']
    ],
    ESP_REGRAS: ['Uma ativa por vez: o ciclo dura de 8 a 12 semanas e fecha com a prova de mestre ou com uma pausa registrada.','A base não para: toda sessão começa com 10 a 15 minutos de caixas, elipses e um desenho de memória.','A Papelaria abre no rank D e roda junto com a ativa, porque é trabalho.','O diário de influências do Traço Próprio corre desde o primeiro dia; a especialização abre no rank B.','O Coringa só abre depois de uma prova de mestre. Generalista sem maestria é o “montei mil coisas e iniciei nada” com outro nome.']
  };
  var isOf = function(id){ return OF.WAYS.indexOf(id) >= 0; };

  /* ---------- diárias, selos, feitos ---------- */
  SYS.DAILIES.push(
    {id:'traco', n:'Traço', d:'10 min de linha e um treino da Disegno: Visão num dia, Projeto no outro.', way:'disegno', xp:3, cr:2, ic:'nib', def:0},
    {id:'bancada', n:'Bancada', d:'Um treino da Manufatura que termina em peça física, fotografada.', way:'manufatura', xp:3, cr:2, ic:'folio', def:0}
  );
  Object.assign(SYS.GATEACH, {
    mf_g1:{n:'Laboratório de Fibras', title:'Amostrista'}, mf_g2:{n:'O Miolo é o Produto', title:'Diagramador'},
    mf_g3:{n:'Arquivo Limpo', title:'Vetorista'}, mf_g4:{n:'Corte na Primeira', title:'Lâmina Silenciosa'},
    mf_g5:{n:'Lombada Reta', title:'Encadernador'}, mf_g6:{n:'Capa que Convence', title:'Revestidor'},
    mf_g7:{n:'Aguenta a Queda', title:'Caixeiro'}, mf_g8:{n:'Repete com Lucro', title:'Mestre de Produção'},
    mf_g9:{n:'Fábrica Viva', title:'The Paper Architect'},
    ds_g1:{n:'Olho no Objeto', title:'Observador'}, ds_g2:{n:'O Louvre na Cabeça', title:'Memorista'},
    ds_g3:{n:'Gira por Dentro', title:'Imaginador'}, ds_g4:{n:'Desvio Zero', title:'Copista Fiel'},
    ds_g5:{n:'Linha do Ombro', title:'Mão Firme'}, ds_g6:{n:'Dois Pontos de Fuga', title:'Perspectivista'},
    ds_g7:{n:'Língua da Fábrica', title:'Desenhista Técnico'}, ds_g8:{n:'Capa que Vende de Longe', title:'Letrista'},
    ds_g9:{n:'Desenho que Vende', title:'Designer de Produto'}, ds_g0:{n:'Disegno Interno e Esterno', title:'The Disegno'},
    de_g1:{n:'Escola de Leonardo', title:'Realista Clássico'}, de_g2:{n:'Folha de Codex', title:'Engenheiro do Traço'},
    de_g3:{n:'Identidade de Papel', title:'Ilustrador de Papelaria'}, de_g4:{n:'Prancha da Mata', title:'Ilustrador Botânico'},
    de_g5:{n:'A Caçada', title:'Caçador de Gestos'}, de_g6:{n:'Personagem Original', title:'Mangaká'},
    de_g7:{n:'O Traço que é Seu', title:'Traço Próprio'}, de_g8:{n:'Sete Assuntos, Sete Dias', title:'Coringa'}
  });
  SYS.FEATS.push(
    {id:'mf_venda1', way:'manufatura', n:'Primeira Venda', d:'Vendeu o primeiro caderno ou caderneta feito por você.', r:'uncommon', title:'Papeleiro'},
    {id:'mf_essential', way:'manufatura', n:'Essential no Ar', d:'O Essential v1 à venda: A5, 3 capas, 4 miolos, com preview na tela.', r:'rare', title:'Catálogo Vivo'},
    {id:'mf_aulas', way:'manufatura', n:'Volta às Aulas', d:'Vendeu um lote de cadernos na volta às aulas de janeiro.', r:'rare'},
    {id:'mf_atelier1', way:'manufatura', n:'Primeiro Atelier', d:'Projetou do zero com um cliente e entregou um caderno Atelier.', r:'epic', title:'Atelier'},
    {id:'ds_capa', way:'disegno', n:'Capa Própria à Venda', d:'Uma capa com desenho seu impressa e vendida.', r:'uncommon'},
    {id:'ds_cliente', way:'disegno', n:'Desenho que Vendeu', d:'Um cliente comprou a partir de um desenho feito na frente dele.', r:'rare', title:'Desenho que Vende'},
    {id:'ds_encomenda', way:'disegno', n:'Encomenda de Desenho', d:'Recebeu por um desenho sob encomenda.', r:'rare', title:'Comissionado'},
    {id:'ds_expo', way:'disegno', n:'Parede da Loja', d:'Uma série sua exposta na Infomax ou nas redes.', r:'rare'}
  );

  /* ---------- Caminhos visíveis ---------- */
  function vis(S){ var v = S && S.settings && S.settings.vis; return (v && v.off && v.br) ? v : {off:[], br:{}}; }
  E.wayOn = function(S, id){ return vis(S).off.indexOf(id) < 0; };
  E.brOn = function(S, wid, br){ return E.wayOn(S, wid) && (vis(S).br[wid] || []).indexOf(br) < 0; };
  E.arcOn = function(S, a){
    if (!a || !E.wayOn(S, a.way)) return false;
    if (a.br) return E.brOn(S, a.way, a.br);
    return !((vis(S).br[a.way] || []).length && !a.base);   /* arco de integração some quando o Caminho tem vertente escondida */
  };
  E.nodeOn = function(S, n){ var a = E.arcOf(n); return a ? E.arcOn(S, a) : E.wayOn(S, n.way); };
  E.visAlgo = function(S){ var v = vis(S); return v.off.length > 0 || Object.keys(v.br).some(function(k){ return (v.br[k] || []).length > 0; }); };
  SYS.waysOn = function(S){ S = S || App.S; return SYS.WAYS.filter(function(w){ return E.wayOn(S, w.id); }); };

  /* troca SYS.WAYS (e as vertentes de cada Caminho) pelas visíveis só durante a chamada */
  function soVisiveis(fn){
    return function(){
      var S = App.S; if (!S || !E.visAlgo(S)) return fn.apply(this, arguments);
      var all = SYS.WAYS, keep = [];
      var list = all.filter(function(w){ return E.wayOn(S, w.id); });
      list.forEach(function(w){ if (w.branches) { keep.push([w, w.branches]); w.branches = w.branches.filter(function(b){ return E.brOn(S, w.id, b.id); }); } });
      SYS.WAYS = list;
      try { return fn.apply(this, arguments); }
      finally { SYS.WAYS = all; keep.forEach(function(k){ k[0].branches = k[1]; }); }
    };
  }
  ['status', 'missoes', 'conquistas', 'titulos', 'lojas', 'biblioteca'].forEach(function(k){ if (App.V[k]) App.V[k] = soVisiveis(App.V[k]); });
  var listaCaminhos = soVisiveis(App.V.caminhos), oldCaminhos = App.V.caminhos;
  App.V.caminhos = function(){ var p = App.ui.param; if (p && App.way(p)) return oldCaminhos.apply(this, arguments); return listaCaminhos.apply(this, arguments); };
  if (E.sgRetrato) E.sgRetrato = soVisiveis(E.sgRetrato);

  /* nó escondido não anda; especialização trancada ou inativa também não */
  var oldReq = E.reqOk;
  E.reqOk = function(S, n){
    if (!oldReq(S, n)) return false;
    if (!E.nodeOn(S, n)) return false;
    if (S.settings.openWorld) return true;
    var a = E.arcOf(n);
    if (a && a.esp) return E.espNodeOk(S, n, a).ok;
    return true;
  };
  var oldLock = App.nodeLockMsg;
  App.nodeLockMsg = function(n){
    var msgs = oldLock(n), S = App.S, a = E.arcOf(n);
    if (!E.nodeOn(S, n)) msgs.push((E.wayOn(S, n.way) ? 'Vertente escondida' : 'Caminho escondido') + ' nos Ajustes do Perfil. Volte a mostrar para o nó andar; o progresso está guardado.');
    else if (!S.settings.openWorld && a && a.esp) { var r = E.espNodeOk(S, n, a); if (!r.ok) msgs.push(r.msg); }
    return msgs;
  };

  /* ---------- ranks E a S ---------- */
  E.ofRank = function(S, wid){
    var L = OF.RANKS[wid] || [], r = 0;
    for (var i = 0; i < L.length; i++) { var st = S.nodes && S.nodes[L[i]]; if (st && st.s === 'done') r = i + 1; else break; }
    return r;
  };
  E.ofRankLetra = function(S, wid){ return OF.LETRAS[E.ofRank(S, wid)]; };

  /* ---------- especializações da Disegno ---------- */
  var ESP = null;
  E.espArcs = function(){
    if (!ESP) ESP = Object.keys(E.ARC || {}).map(function(k){ return E.ARC[k]; }).filter(function(a){ return a.way === 'disegno' && a.esp; });
    return ESP;
  };
  E.espMestre = function(S, a){ return a.nodes.some(function(n){ var st = n.mestre && S.nodes[n.id]; return !!(st && st.s === 'done'); }); };
  E.espMestres = function(S){ return E.espArcs().filter(function(a){ return E.espMestre(S, a); }).map(function(a){ return a.esp.k; }); };
  E.espAberta = function(S, a){ return a.esp.ap ? E.espMestres(S).length > 0 : E.ofRank(S, 'disegno') >= a.esp.rank; };
  E.espAtiva = function(S){ return (S.dsg && S.dsg.esp) || null; };
  E.espEstado = function(S, a){
    if (E.espMestre(S, a)) return 'concluida';
    if (!E.espAberta(S, a)) return 'trancada';
    if (a.esp.junto) return 'junto';
    return E.espAtiva(S) === a.esp.k ? 'ativa' : 'disponivel';
  };
  E.espNodeOk = function(S, n, a){
    var e = a.esp;
    if (e.bg && e.bg.indexOf(n.id) >= 0) return {ok:true};
    if (!E.espAberta(S, a)) return {ok:false, msg: e.ap ? 'O Coringa abre depois da primeira prova de mestre de outra especialização.' : 'Abre no rank ' + OF.LETRAS[e.rank] + ' da Disegno (agora: ' + E.ofRankLetra(S, 'disegno') + ').'};
    var est = E.espEstado(S, a);
    if (est === 'junto' || est === 'ativa' || est === 'concluida') return {ok:true};
    var at = E.espAtiva(S), atArc = E.espArcs().filter(function(x){ return x.esp.k === at; })[0];
    return {ok:false, msg:'Especialização inativa: uma por vez. Ative em Disegno › Especializações' + (atArc ? ' (agora: ' + atArc.esp.nome + ')' : '') + '.'};
  };
  App.dsg = function(){ var S = App.S; var d = S.dsg || (S.dsg = {esp:null, log:[]}); if (!d.log) d.log = []; return d; };
  App.A.dsgAtiva = function(el){
    var S = App.S, k = el.getAttribute('data-k'), a = E.espArcs().filter(function(x){ return x.esp.k === k; })[0], d = App.dsg();
    if (!a || E.espEstado(S, a) !== 'disponivel') return;
    var at = E.espAtiva(S), atArc = E.espArcs().filter(function(x){ return x.esp.k === at; })[0];
    if (atArc && !E.espMestre(S, atArc)) { App.toast({t:'Uma por vez', s:'Feche ' + atArc.esp.nome + ' com a prova de mestre ou registre uma pausa antes.', ic:'lock'}); return; }
    d.esp = k; d.log.push({k:k, de:U.today()}); if (d.log.length > 60) d.log = d.log.slice(-60);
    App.commit(['core']); App.toast({t:a.esp.nome + ' ativa', s:'Ciclo de 8 a 12 semanas. A base não para.', ic:'star'});
  };
  App.A.dsgPausa = function(){
    var S = App.S, d = App.dsg(), at = d.esp; if (!at) return;
    var a = E.espArcs().filter(function(x){ return x.esp.k === at; })[0];
    d.log.push({k:at, ate:U.today(), fim:'pausa'}); d.esp = null;
    App.commit(['core']); App.toast({t:'Pausa registrada', s:(a ? a.esp.nome : at) + ' fica guardada. Outra especialização pode abrir.', ic:'moon'});
  };

  /* ---------- XP dupla dos nós (n.xw) ---------- */
  var oldV21 = E.v21XP;
  E.v21XP = function(S){
    var out = oldV21 ? oldV21(S) : [];
    Object.keys(S.nodes || {}).forEach(function(id){
      var n = E.NODE[id], st = S.nodes[id];
      if (!n || !n.xw || !st || st.s !== 'done' || !SYS.WAYMAP[n.xw] || n.xw === n.way) return;
      out.push({way:n.xw, br:null, xp:n.xp, m:'dupla'});
    });
    return out;
  };

  /* ---------- tela das Ways do Ofício ---------- */
  App.sombraN = function(id){ var M = SYS.SG && SYS.SG.MAP && SYS.SG.MAP[id]; return M ? M.n : id.charAt(0).toUpperCase() + id.slice(1); };
  App.ofStrip = function(w){
    var S = App.S, r = E.ofRank(S, w.id);
    var cards = w.arcs.filter(function(a){ return a.br && !a.esp; }).map(function(a){
      var ex = a.ex || ((w.exam || {})[a.br] || [])[0] || '', dn = a.nodes.filter(function(n){ var st = S.nodes[n.id]; return st && st.s === 'done'; }).length;
      return '<div class="disc" style="grid-template-columns:minmax(0,1fr) auto"><span><b>' + U.esc(a.n.replace(/^[IVX]+ · /, '')) + '</b><br><span class="faint" style="font-size:12.5px">examinadora: ' + U.esc(App.sombraN(ex)) + '</span></span><span class="mono dim" style="font-size:11.5px">' + dn + '/' + a.nodes.length + '</span></div>';
    }).join('');
    var at = w.id === 'disegno' ? E.espAtiva(S) : null, atArc = at ? E.espArcs().filter(function(x){ return x.esp.k === at; })[0] : null;
    var extra = w.id === 'disegno' ? '<span class="chip">' + U.icon('star') + (atArc ? 'Especialização ativa: ' + U.esc(atArc.esp.nome) : r >= 2 ? 'Especializações abertas' : 'Especializações no rank C') + '</span>' : '<span class="chip">' + U.icon('bag') + 'Arsenal por fase: a loja trava pelos ranks</span>';
    return '<section class="win ofstrip" style="--wc:' + w.color + '"><div class="win-h" style="color:' + w.color + '">' + U.icon(w.icon) + 'Rank ' + OF.LETRAS[r] + (r ? ' · ' + U.esc(E.NODE[OF.RANKS[w.id][r - 1]].t.split(' · ')[1] || '') : ' · a primeira prova é o rank E') + '<a class="act" href="#/caminhos/' + w.id + '/ranks">ranks →</a></div>'
      + '<div class="grid g2" style="gap:2px 18px">' + cards + '</div>'
      + '<div class="row" style="gap:6px;margin-top:10px"><span class="chip glow">Próxima prova: ' + (r < 6 ? U.esc(E.NODE[OF.RANKS[w.id][r]].t) : 'todas feitas') + '</span>' + extra + '</div></section>';
  };
  App.ranksPanel = function(w){
    var S = App.S, r = E.ofRank(S, w.id);
    var rows = OF.RANKS[w.id].map(function(id, i){
      var n = E.NODE[id], st = S.nodes[id], done = !!(st && st.s === 'done'), aberta = i === r;
      return '<div class="disc" style="grid-template-columns:auto minmax(0,1fr) auto;align-items:start"><b style="font-size:20px;color:' + (done ? 'var(--ok)' : aberta ? w.color : 'var(--faint)') + '">' + OF.LETRAS[i + 1] + '</b>'
        + '<span><b>' + U.esc(n.t) + '</b><br><span class="dim" style="font-size:13px">' + U.esc(n.q) + '</span><br><span class="faint" style="font-size:12.5px">Libera: ' + U.esc(OF.LIBERA[w.id][i]) + '</span></span>'
        + (done ? '<span class="chip ok">' + U.icon('check') + 'feita</span>' : '<button class="btn sm' + (aberta ? ' primary' : ' ghost') + '" data-a="openNode" data-id="' + id + '">' + U.icon(aberta ? 'sword' : 'lock') + (aberta ? 'Abrir a prova' : 'Ver') + '</button>') + '</div>';
    }).join('');
    return '<section class="win"><div class="win-h">' + U.icon('cert') + 'Ranks · ' + (r ? 'rank ' + OF.LETRAS[r] : 'sem rank ainda') + '</div>'
      + '<p class="dim" style="font-size:14px">' + (w.id === 'manufatura' ? 'Cada rank fecha com uma peça pronta, fotografada e registrada. Estudo sem peça não sobe rank. O rank D é o primeiro alvo: é ele que coloca o Essential à venda.' : 'Cada rank fecha com uma prova desenhada, fotografada e arquivada, sempre misturando Visão e Projeto. O rank D começa a XP dupla na Manufatura; o C abre as Especializações.') + '</p>'
      + '<div class="stack" style="gap:6px">' + rows + '</div></section>';
  };
  App.regrasPanel = function(w){
    var W = w.id, li = function(x){ return '<li><span><b>' + U.esc(x[0]) + '.</b> ' + U.esc(x[1]) + '</span></li>'; };
    var exams = w.arcs.filter(function(a){ return a.br && a.ex; }).map(function(a){ return '<li><span><b>' + U.esc(a.n.replace(/^[IVX]+ · /, '').replace(/^ESPECIALIZAÇÃO · /, '')) + '</b> · ' + U.esc(App.sombraN(a.ex)) + '</span></li>'; }).join('');
    if (W === 'manufatura') exams = w.branches.map(function(b){ return '<li><span><b>' + U.esc(b.n) + '</b> · ' + U.esc(App.sombraN(w.exam[b.id][0])) + '</span></li>'; }).join('');
    var h = '<section class="win"><div class="win-h">' + U.icon('shield') + 'Regras da Way</div><ul class="list">' + OF.REGRAS[W].map(li).join('') + '</ul></section>'
      + '<section class="win"><div class="win-h">' + U.icon('clock') + 'Ritmo</div><div class="stack" style="gap:6px">' + OF.RITMO[W].map(function(x){ return '<div class="disc" style="grid-template-columns:110px minmax(0,1fr) auto"><b>' + U.esc(x[0]) + '</b><span>' + U.esc(x[1]) + '</span><span class="faint mono" style="font-size:11.5px">' + U.esc(x[2]) + '</span></div>'; }).join('') + '</div>'
      + '<p class="faint" style="font-size:12.5px;margin-top:8px">A Rotina cobra o bloco do dia; o ritmo semanal e o mensal ficam aqui. No Codex quem cobra é a Lambda, a instrutora dos recrutas; no app, a banca das provas é das Sete Sombras.</p></section>'
      + '<section class="win"><div class="win-h">' + U.icon('bag') + 'Bolso · tempo morto da loja</div><div class="stack" style="gap:6px">' + OF.BOLSO[W].map(function(x){ return '<div class="disc" style="grid-template-columns:70px minmax(0,1fr)"><b>' + U.esc(x[0]) + '</b><span>' + U.esc(x[1]) + '</span></div>'; }).join('') + '</div></section>'
      + '<section class="win"><div class="win-h">' + U.icon('eye') + 'Examinadoras</div><ul class="list">' + exams + '</ul></section>';
    if (W === 'manufatura') h += '<section class="win"><div class="win-h">' + U.icon('layers') + 'Arsenal · compre por fase, não por desejo</div><div class="stack" style="gap:6px">' + OF.ARSENAL.map(function(x){ return '<div class="disc" style="grid-template-columns:150px minmax(0,1fr)"><b>' + U.esc(x[0]) + '</b><span>' + U.esc(x[1]) + '<br><span class="faint" style="font-size:12.5px">' + U.esc(x[2]) + '</span></span></div>'; }).join('') + '</div><p class="faint" style="font-size:12.5px;margin-top:8px">Preços de referência e lojas estão no Codex dos Papéis.</p></section>';
    if (W === 'disegno') h += '<section class="win"><div class="win-h">' + U.icon('star') + 'Regras das Especializações</div><ul class="list">' + OF.ESP_REGRAS.map(function(x){ return '<li><span>' + U.esc(x) + '</span></li>'; }).join('') + '</ul></section>';
    return '<div class="stack" style="gap:16px">' + h + '</div>';
  };
  App.espPanel = function(){
    var S = App.S, r = E.ofRank(S, 'disegno'), at = E.espAtiva(S), w = SYS.WAYMAP.disegno;
    var cards = E.espArcs().map(function(a){
      var est = E.espEstado(S, a), e = a.esp, boss = a.nodes.filter(function(n){ return n.mestre; })[0];
      var dn = a.nodes.filter(function(n){ var st = S.nodes[n.id]; return st && st.s === 'done'; }).length;
      var chip = {concluida:'<span class="chip ok">' + U.icon('check') + 'concluída</span>', trancada:'<span class="chip">' + U.icon('lock') + (e.ap ? 'depois de uma prova de mestre' : 'abre no rank ' + OF.LETRAS[e.rank]) + '</span>', junto:'<span class="chip glow">roda junto</span>', ativa:'<span class="chip glow">' + U.icon('star') + 'ativa</span>', disponivel:'<span class="chip">disponível</span>'}[est];
      var acao = est === 'disponivel' ? '<button class="btn sm" data-a="dsgAtiva" data-k="' + e.k + '">' + U.icon('plus') + 'Ativar</button>' : est === 'ativa' ? '<button class="btn sm ghost" data-a="dsgPausa">' + U.icon('moon') + 'Registrar pausa</button>' : '';
      var bg = e.bg && est === 'trancada' ? '<span class="faint" style="font-size:12px">O diário de influências já corre: ' + U.esc(e.bg.join(', ')) + '.</span>' : '';
      return '<div class="espcard' + (est === 'ativa' ? ' on' : '') + '" style="--wc:' + w.color + '"><div class="row between" style="flex-wrap:nowrap;gap:8px"><b>' + U.esc(e.nome) + '</b>' + chip + '</div>'
        + '<span class="faint" style="font-size:12.5px">examinadora: ' + U.esc(App.sombraN(a.ex)) + ' · ' + dn + '/' + a.nodes.length + ' nós</span>'
        + '<span class="dim" style="font-size:13px">Prova de mestre: ' + U.esc(boss ? boss.t.replace(/^Prova de mestre · /, '') : '') + '</span>' + bg + (acao ? '<div class="row">' + acao + '</div>' : '') + '</div>';
    }).join('');
    return '<section class="win"><div class="win-h">' + U.icon('star') + 'Especializações pós-base · rank ' + OF.LETRAS[r] + '</div>'
      + '<p class="dim" style="font-size:14px">A base te deixa desenhar qualquer coisa certo; as especializações, uma coisa de um jeito memorável. Uma ativa por vez; a Papelaria roda junto desde o rank D.</p>'
      + '<div class="espgrid">' + cards + '</div></section>';
  };

  var oldTabs = App.wayTabs;
  App.wayTabs = function(w){
    var t = oldTabs(w);
    if (w.id === 'vitruviano' && App.S && !E.brOn(App.S, 'vitruviano', 'mat')) t = t.filter(function(x){ return x[0] !== 'provas' && x[0] !== 'chefes'; });   /* abas da Mathematica */
    if (!isOf(w.id)) return t;
    var S = App.S, at = t.length - 1;   /* antes de Feitos */
    t.splice(at, 0, ['ranks', 'Ranks & Provas', 'cert', E.ofRankLetra(S, w.id)], ['regras', 'Regras', 'shield']);
    return t;
  };
  var oldTrail = App.wayTrail;
  App.wayTrail = function(w, br){
    if (isOf(w.id)) {
      var sub = App.ui.sub;
      if (sub === 'ranks') return App.ranksPanel(w);
      if (sub === 'regras') return App.regrasPanel(w);
      if (w.id === 'disegno' && br === 'esp') return App.espPanel() + oldTrail(w, br);
    }
    return oldTrail(w, br);
  };
  var oldWay = App.V.way;
  App.V.way = function(wid){
    var S = App.S, w = SYS.WAYMAP[wid]; if (!w || !S) return oldWay.apply(this, arguments);
    var on = E.wayOn(S, wid), br0 = w.branches, ar0 = w.arcs, html;
    if (on && E.visAlgo(S)) { if (br0) w.branches = br0.filter(function(b){ return E.brOn(S, wid, b.id); }); w.arcs = ar0.filter(function(a){ return E.arcOn(S, a); }); }
    try { html = oldWay.apply(this, arguments); } finally { w.branches = br0; w.arcs = ar0; }
    var cut = html.indexOf('</section>'); if (cut < 0) return html; cut += '</section>'.length;
    var extra = '';
    if (!on) extra += '<div class="callout warn" style="font-size:14px">' + U.icon('eye') + ' <b>Caminho escondido</b> nos Ajustes do Perfil. Tudo segue guardado, mas os nós não andam enquanto ele estiver escondido. <a href="#/perfil">Ajustes →</a></div>';
    else if ((vis(S).br[wid] || []).length) extra += '<p class="faint" style="font-size:12.5px;margin:-6px 0 0">' + U.icon('eye') + ' Vertentes escondidas nos Ajustes: ' + U.esc(vis(S).br[wid].map(function(b){ return (w.brmap[b] || {n:b}).n; }).join(', ')) + '.</p>';
    if (isOf(wid)) extra += App.ofStrip(w);
    return html.slice(0, cut) + extra + html.slice(cut);
  };

  /* ---------- Ajustes: Caminhos visíveis ---------- */
  App.visPanel = function(){
    var S = App.S;
    var rows = SYS.WAYS.map(function(w){
      var on = E.wayOn(S, w.id), brs = w.branches || [];
      return '<div class="visrow" style="--wc:' + w.color + '"><label class="check"><input type="checkbox" data-c="visWay" data-id="' + w.id + '"' + (on ? ' checked' : '') + '><span><b style="color:' + w.color + '">' + U.esc(w.name) + '</b> <span class="faint" style="font-size:12.5px">' + U.esc(w.pt) + '</span></span></label>'
        + (brs.length && on ? '<div class="row" style="gap:6px;margin:4px 0 0 30px">' + brs.map(function(b){ var bo = E.brOn(S, w.id, b.id); return '<label class="chip visbr' + (bo ? ' on' : '') + '"><input type="checkbox" data-c="visBr" data-id="' + w.id + '" data-k="' + b.id + '"' + (bo ? ' checked' : '') + '>' + U.esc(b.n) + '</label>'; }).join('') + '</div>' : '')
        + '</div>';
    }).join('');
    return '<section class="win" id="vispanel"><div class="win-h">' + U.icon('eye') + 'Caminhos visíveis</div>'
      + '<p class="dim" style="font-size:13.5px">Escondido não é apagado: XP, nós, selos e histórico ficam guardados, e o Caminho volta com um clique. Enquanto escondido, os nós dele não andam e ele some das listas, das missões e da Cidade.</p>'
      + '<div class="stack" style="gap:8px;margin-top:6px">' + rows + '</div>'
      + '<div class="row" style="gap:6px;margin-top:10px"><button class="btn sm ghost" data-a="visV22">Configuração de dezembro</button><button class="btn sm ghost" data-a="visTodos">Mostrar tudo</button></div></section>';
  };
  function visEd(){ var S = App.S; var v = S.settings.vis; if (!v || !v.off || !v.br) v = S.settings.vis = {off:[], br:{}}; return v; }
  App.C.visWay = function(el){
    var v = visEd(), id = el.getAttribute('data-id'), antes = v.off.slice();
    v.off = v.off.filter(function(x){ return x !== id; }); if (!el.checked) v.off.push(id);
    if (!SYS.waysOn(App.S).length) { v.off = antes; App.toast({t:'Sobrou pouco', s:'Pelo menos um Caminho fica visível.', ic:'alert'}); App.renderView(); return; }
    App.commit(['core']);
  };
  App.C.visBr = function(el){
    var v = visEd(), w = el.getAttribute('data-id'), b = el.getAttribute('data-k'), l = (v.br[w] || []).filter(function(x){ return x !== b; });
    if (!el.checked) l.push(b);
    var way = SYS.WAYMAP[w]; if (way && l.length >= (way.branches || []).length) { App.toast({t:'Uma vertente fica', s:'Para esconder tudo, esconda o Caminho inteiro.', ic:'alert'}); App.renderView(); return; }
    if (l.length) v.br[w] = l; else delete v.br[w];
    App.commit(['core']);
  };
  App.A.visV22 = function(){ App.S.settings.vis = JSON.parse(JSON.stringify(OF.VIS_V22)); App.commit(['core']); App.toast({t:'Configuração de dezembro', s:'Aesthetic, Manufatura, Disegno, Lingua, Ofício da Escrita, Navigation e Founder visíveis.', ic:'eye'}); };
  App.A.visTodos = function(){ App.S.settings.vis = {off:[], br:{}}; App.commit(['core']); App.toast({t:'Tudo visível', s:'Todos os Caminhos e vertentes de volta.', ic:'eye'}); };
  var oldPerfil = App.V.perfil;
  App.V.perfil = function(){
    var html = oldPerfil.apply(this, arguments), mark = html.indexOf('data-c="pOpenWorld"'), at = mark >= 0 ? html.lastIndexOf('<section', mark) : -1;
    return at >= 0 ? html.slice(0, at) + App.visPanel() + html.slice(at) : html + App.visPanel();
  };

  /* ---------- Cidade: portais só de Caminhos visíveis com bairro; rua de vertente escondida não puxa nó ---------- */
  E.cyOkWay = function(S, id){ return !!(E.cyDistOf && E.cyDistOf(id)) && E.wayOn(S, id); };
  if (E.cyWayW) { var oldW = E.cyWayW; E.cyWayW = function(S){ var l = oldW(S), ok = l.filter(function(x){ return E.cyOkWay(S, x.id); }); return ok.length ? ok : l; }; }
  if (E.cyMake) { var oldMake = E.cyMake; E.cyMake = function(C, S, R, o){ if (o && o.way && !E.cyOkWay(S, o.way)) { o = Object.assign({}, o); delete o.way; } return oldMake.call(this, C, S, R, o); }; }
  if (E.cyReavCheck) {
    var oldReav = E.cyReavCheck;
    E.cyReavCheck = function(C, S){
      var f = E.focusWays, x = E.fixedWays;
      E.focusWays = function(s){ return f(s).filter(function(id){ return E.cyOkWay(s, id); }); };
      E.fixedWays = function(s){ return x(s).filter(function(id){ return E.cyOkWay(s, id); }); };
      try { return oldReav.apply(this, arguments); } finally { E.focusWays = f; E.fixedWays = x; }
    };
  }
  if (E.cyRuaNode) { var oldRua = E.cyRuaNode; E.cyRuaNode = function(S, d, ri){ var sel = (d.sel || [])[ri] || {}, wid = sel.way || d.way; if (sel.br && !E.brOn(S, wid, sel.br)) return null; return oldRua.apply(this, arguments); }; }

  /* ---------- Rotina · ciclo 2 (desde 08/12/2026) ---------- */
  var R = SYS.ROT;
  if (R) {
    var C1 = {n:1, INICIO:R.INICIO, key:'ondas', BLOCOS:R.BLOCOS, ONDAS:R.ONDAS, BOLSO:R.BOLSO};
    var C2 = {n:2, INICIO:'2026-12-08', key:'ondas2',
      BLOCOS:[
        {id:'dis', onda:1, n:'Disegno · linha e o treino do ramo do dia', way:'disegno', br:null, d:'10 min de linha (Drawabox) e um treino: Visão num dia, Projeto no outro. 30 a 45 min.'},
        {id:'man', onda:1, n:'Manufatura · bancada', way:'manufatura', br:null, d:'Um treino da bancada. Toda sessão termina com algo físico, fotografado no diário de bancada.'},
        {id:'corpus', onda:1, n:'Treino do Corpus', way:'aesthetic', br:'cal', d:'A sessão do dia. Em dia ruim, mobilidade e técnica leve.'},
        {id:'jap', onda:1, n:'Japonês · kana e Anki', way:'vitruviano', br:'lin', d:'Kana escrito à mão e Anki em dia. A viagem é a meta: chegar lendo placa e cardápio.'},
        {id:'esc', onda:2, n:'Escrita · Ofício', way:'flaneur', br:'ofi', d:'Uma cena, um parágrafo reescrito ou uma redação: o português em maestria.'},
        {id:'eng', onda:3, n:'Inglês de verdade · escuta, fala e científico', way:'vitruviano', br:'lin', d:'Sair do inglês de internet: escutar sem legenda, falar em voz alta e, depois, ler e escrever ciência.'},
        {id:'zho', onda:5, n:'Chinês · pinyin e tons', way:'vitruviano', br:'lin', d:'Só depois do JLPT N4.'}
      ],
      ONDAS:[[1,'Disegno, Manufatura, treino do Corpus e japonês','Começa em 08/12: o recomeço com as Ways de plantar e colher'],[2,'Escrita: o Ofício do Flâneur','Português que escreve bem: cena, parágrafo e revisão'],[3,'Inglês de verdade: escuta, fala e inglês científico','Você já lê; agora é ouvir, falar e escrever ciência'],[4,'Eletrônica','Entra quando a Way da Eletrônica tiver o Codex dela'],[5,'Chinês','Só depois do JLPT N4']],
      BOLSO:[[2,'Um contorno cego de algo na mesa, ou olhar um objeto 10 segundos e desenhar de memória','Disegno',['dis']],[2,'Achar a fibra de um papel, trocar a lâmina ou anotar uma ideia de layout','Manufatura',['man']],[2,'Anki: kana e vocabulário de japonês, depois o inglês','Lingua',['jap','eng']],[5,'Uma caixa girada ou meia página de linhas fantasma','Disegno',['dis']],[10,'Kana escrito à mão','Lingua',['jap']],[15,'Uma página de elipses, um estudo de valor em miniatura ou um nome em lettering','Disegno',['dis']],[15,'10 tiras de 1 cm, um ícone vetorizado ou dois cantos de revestimento','Manufatura',['man']],[15,'Um parágrafo reescrito ou uma cena curta','Escrita',['esc']],[15,'Escuta em inglês sem legenda: um trecho de palestra ou podcast técnico, com shadowing','Lingua',['eng']],[30,'Uma cópia com sobreposição ou três vistas cotadas de um objeto','Disegno',['dis']],[30,'Uma caderneta A6 em canoa, um layout novo no gerador ou uma luva pequena','Manufatura',['man']],[30,'Uma lição do Genki ou do Tae Kim, com os exercícios','Lingua',['jap']]]
    };
    var MAPA = {}; C1.BLOCOS.concat(C2.BLOCOS).forEach(function(b){ MAPA[b.id] = b; });
    C1.MAP = MAPA; C2.MAP = MAPA;
    R.CICLOS = [C1, C2]; R.CICLO2 = C2;
    E.rotCiclo = function(day){ return (day || U.today()) >= C2.INICIO ? C2 : C1; };
    function usa(c){ R.BLOCOS = c.BLOCOS; R.ONDAS = c.ONDAS; R.BOLSO = c.BOLSO; R.MAP = c.MAP; }
    E.rotOndaDe = function(S, n, day){
      var c = E.rotCiclo(day), r = S.rot, o = r && r[c.key];
      if (c === C2 && n === 1 && !(o && o[1])) return C2.INICIO;
      return (o && o[n]) || null;
    };
    E.rotAtivos = function(S, day){ var c = E.rotCiclo(day); return c.BLOCOS.filter(function(b){ var d = E.rotOndaDe(S, b.onda, day); return d && d <= day; }); };
    var oldRot = App.rot;
    App.rot = function(){ var r = oldRot.apply(this, arguments); if (!r.ondas2) r.ondas2 = {1:C2.INICIO}; usa(E.rotCiclo(U.today())); return r; };
    var oldVRot = App.V.rotina;
    App.V.rotina = function(){
      var t = U.today(), c = E.rotCiclo(t); usa(c);
      var html = oldVRot.apply(this, arguments);
      if (c === C2 && t === C2.INICIO) html = html.replace(/<div class="callout fail"[^>]*>(?:(?!<\/div>)[\s\S])*Ontem falhou(?:(?!<\/div>)[\s\S])*<\/div>/, '');   /* recomeço: o primeiro dia do ciclo 2 não abre cobrando o ciclo 1 */
      var cut = html.indexOf('</section>'); if (cut < 0) return html; cut += '</section>'.length;
      var aviso = c === C1 ? '<div class="callout gate" style="font-size:14px">' + U.icon('wave') + ' <b>Ciclo 2 em ' + U.fmtDate(C2.INICIO) + '.</b> A Rotina recomeça com Disegno, Manufatura, Corpus e japonês na Onda 1; a escrita entra na Onda 2 e o inglês na 3. Os dias do ciclo 1 ficam no histórico como estão.</div>'
        : '<p class="faint" style="font-size:12.5px;margin:-4px 0 0">Ciclo 2 desde ' + U.fmtDate(C2.INICIO) + ': as Ways de plantar e colher. Os dias do ciclo 1 seguem avaliados com os blocos daquele ciclo.</p>';
      return html.slice(0, cut) + aviso + html.slice(cut);
    };
    var oldOnda = App.A.rotOnda;
    App.A.rotOnda = function(el){
      var S = App.S, t = U.today(), c = E.rotCiclo(t), n = +el.getAttribute('data-n');
      if (c === C1) return oldOnda.apply(this, arguments);
      if (n === 5 && !E.rotN4(S)) return;
      if (n === 4 && !SYS.WAYMAP.eletronica) { App.toast({t:'A Eletrônica ainda não tem Codex', s:'A Onda 4 entra quando a Way da Eletrônica existir.', ic:'clock'}); return; }
      var r = App.rot(); r.ondas2[n] = t; App.commit(['core']);
      App.toast({t:'Onda ' + n + ' ativa', s:'Um bloco novo entra. O resto continua igual.', ic:'wave'});
    };
    usa(E.rotCiclo(U.today()));
  }

  /* ---------- estado e migração ---------- */
  var oldNew = E.newState;
  E.newState = function(){ var s = oldNew.apply(this, arguments); s.settings.vis = {off:[], br:{}}; s.dsg = {esp:null, log:[]}; return s; };
  var oldMig = E.migrate;
  E.migrate = function(S){
    S = oldMig.apply(this, arguments);
    if (!S || !S.settings) return S;
    S.flags = S.flags || {};
    if (!S.settings.vis || !S.settings.vis.off || !S.settings.vis.br) S.settings.vis = {off:[], br:{}};
    if (!S.dsg) S.dsg = {esp:null, log:[]};
    if (!S.flags.v22 && U.today() >= OF.DESDE) {   /* o pedido é de 07/12/2026: antes disso (saves e testes antigos) nada muda */
      var novo = !Object.keys(S.nodes || {}).length && !Object.keys(S.daily || {}).length;
      if (novo) S.flags.v22 = {novo:1};
      else {
        S.settings.vis = JSON.parse(JSON.stringify(OF.VIS_V22));
        var ss = S.settings.season, antes = ss ? {focus:(ss.focus || []).slice(), fixed:(ss.fixed || []).slice()} : null;
        if (ss) {
          ss.fixed = ['aesthetic', 'vitruviano', 'flaneur', 'founder', 'navigation'].filter(function(id){ return SYS.WAYMAP[id]; });
          ss.focus = ['disegno', 'manufatura']; ss.main = 'disegno'; ss.a = 'manufatura'; ss.b = 'manufatura';
        }
        S.flags.v22 = {em:U.today(), antes:antes};
      }
    }
    return S;
  };

  /* ---------- estilo ---------- */
  var css = '.ofstrip .grid .disc{padding:5px 0}.espgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}'
    + '.espcard{display:flex;flex-direction:column;gap:6px;padding:12px;border:1px solid var(--line, rgba(255,255,255,.12));border-radius:10px}'
    + '.espcard.on{border-color:var(--wc);box-shadow:0 0 0 1px var(--wc) inset}.visrow{padding:6px 0;border-bottom:1px solid var(--line, rgba(255,255,255,.08))}'
    + '.chip.visbr{cursor:pointer;gap:6px}.chip.visbr input{margin:0}.chip.visbr:not(.on){opacity:.55}';
  var st = document.createElement('style'); st.id = 'v22css'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();

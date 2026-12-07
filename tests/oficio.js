/* v22 · Ofício: Manufatura e Disegno (estrutura, ranks, especializações, XP dupla), Caminhos visíveis nos Ajustes,
   migração do save real a partir de 07/12/2026 sem perder XP, Cidade só com Caminhos visíveis e a Rotina do ciclo 2. */
const L = require('./v14lib.js'); const { ok, sec, open, at, run } = L;
const FX = require('./fixtures/core_v20_yam.json');
const XP_REAL = 81;

const feito = (p, ids) => p.evaluate((ids) => { const A = SYS.App; ids.forEach(id => { A.S.nodes[id] = { s: 'done', d0: '2026-12-08', d1: '2026-12-08' }; }); SYS.Store.asAuto(() => A.commit(['core'])); }, ids);

(async () => {
  const b = await L.chromium.launch();

  sec('1 · estrutura das duas Ways do Ofício');
  let { p } = await open(b, '2026-12-08T10:00:00');
  let s = await p.evaluate(() => {
    const W = SYS.WAYMAP, m = W.manufatura, d = W.disegno, E = SYS.E;
    const nodes = w => w.arcs.reduce((x, a) => x.concat(a.nodes), []);
    const total = SYS.WAYS.reduce((x, w) => x + nodes(w).length, 0);
    const xw = nodes(m).concat(nodes(d)).filter(n => n.xw);
    return {
      ways: SYS.WAYS.map(w => w.id).join(','), mBr: m.branches.map(b => b.id).join(','), dBr: d.branches.map(b => b.id).join(','),
      mN: nodes(m).length, dN: nodes(d).length, unicos: total === Object.keys(E.NODE).length,
      semSelo: Object.values(E.ARC).filter(a => !a.gate).length, bad: SYS._bad.length,
      ranks: Object.keys(SYS.OFICIO.RANKS).map(k => SYS.OFICIO.RANKS[k].every(id => E.NODE[id] && E.NODE[id].boss)).join(','),
      reqN: ['MF42', 'MF46', 'DS47', 'DS51'].map(id => (E.NODE[id].reqN || []).join('')).join(','),
      esp: E.espArcs().map(a => a.esp.k).join(','), mestres: E.espArcs().every(a => a.nodes.filter(n => n.mestre && n.boss).length === 1),
      xwOk: xw.length > 8 && xw.every(n => W[n.xw] && n.xw !== n.way), exM: Object.keys(m.exam).length,
      books: Object.keys(SYS.LIB).filter(k => /^(mf|ds)[A-Z]/.test(k)).every(k => ['manufatura', 'disegno'].indexOf(SYS.LIB[k].w) >= 0),
      dailies: SYS.DAILIES.filter(x => x.id === 'traco' || x.id === 'bancada').map(x => x.way + ':' + x.def).join(','),
      shopReq: m.shop.concat(d.shop).filter(i => i.req).every(i => /^n_/.test(i.req) && E.NODE[i.req.slice(2)]),
      icons: !!(SYS.ICONS.folio && SYS.ICONS.nib), feats: SYS.FEATS.filter(f => f.way === 'manufatura' || f.way === 'disegno').length
    };
  });
  ok(s.ways === 'architect,flaneur,aesthetic,navigation,vitruviano,founder,manufatura,disegno,mind', 'Manufatura e Disegno entram depois do Founder: ' + s.ways);
  ok(s.mBr === 'mat,mio,vet,cor,enc,cap,crt,fab' && s.dBr === 'vis,pro,esp', 'Manufatura com as 8 vertentes do Codex; Disegno com Visão, Projeto e Especializações');
  ok(s.mN === 46 && s.dN === 94, 'nós: Manufatura ' + s.mN + ' (40 treinos + 6 provas), Disegno ' + s.dN + ' (45 + 6 provas + 43 das especializações)');
  ok(s.unicos && s.bad === 0 && s.semSelo === 0, 'nenhum ID repetido, nenhuma referência quebrada e todo arco com selo');
  ok(s.ranks === 'true,true' && s.reqN === 'MF41,MF45,DS46,DS50', 'provas de rank E a S como chefes, cada uma pedindo a anterior');
  ok(s.esp === 'realismo,engenho,papelaria,botanica,fauna,anime,traco,coringa' && s.mestres, 'oito especializações, cada uma com uma prova de mestre');
  ok(s.xwOk && s.exM === 9, 'XP dupla aponta para Caminhos que existem; examinadoras nas 8 vertentes e na banca de rank');
  ok(s.books && s.dailies === 'disegno:0,manufatura:0' && s.shopReq && s.icons && s.feats === 8, 'livros, diárias Traço e Bancada (desligadas), loja travada por nós reais, ícones e feitos');
  ok(p.errs.length === 0, 'sem erro de página: ' + p.errs.join(' | '));

  sec('2 · o save real migra em 07/12 sem perder XP; antes disso, nada muda');
  ({ p } = await open(b, '2026-11-20T10:00:00', (core) => { localStorage.setItem('sysasc.core.v1', JSON.stringify(core)); }, FX.core));
  s = await p.evaluate(() => ({ f: SYS.App.S.flags.v22 || null, off: SYS.App.S.settings.vis.off.join(','), main: SYS.App.S.settings.season.main }));
  ok(!s.f && s.off === '' && s.main === 'architect', 'em 20/11 o save fica como estava (sem a configuração de dezembro)');
  ({ p } = await open(b, '2026-12-07T15:00:00', (core) => { localStorage.setItem('sysasc.core.v1', JSON.stringify(core)); }, FX.core));
  s = await p.evaluate(() => {
    const A = SYS.App, S = A.S, ss = S.settings.season;
    return { xp: A.D.xp, w: A.D.wayXP, f: S.flags.v22, vis: JSON.stringify(S.settings.vis), foco: ss.focus.join(','), main: ss.main, fixed: ss.fixed.join(','), a01: S.nodes.A01.s, dailies: S.settings.dailies.join(',') };
  });
  ok(s.xp === XP_REAL && s.w.architect === 18 && s.w.manufatura === 0 && s.w.disegno === 0, 'XP total igual (' + s.xp + '): esconder não apaga nada');
  ok(s.vis === '{"off":["architect","mind"],"br":{"vitruviano":["mat","har","phi","pol"],"flaneur":["obs","aca","pub"]}}', 'configuração de dezembro: Architect e Mind escondidos; do Vitruviano só a Lingua; do Flâneur só o Ofício da Escrita');
  ok(s.foco === 'disegno,manufatura' && s.main === 'disegno' && s.fixed === 'aesthetic,vitruviano,flaneur,founder,navigation', 'foco: Disegno e Manufatura; fixos: Aesthetic, Vitruviano, Flâneur, Founder e Navigation');
  ok(s.f && s.f.em === '2026-12-07' && s.f.antes.focus.join(',') === 'architect,vitruviano,navigation', 'a migração guarda o foco antigo para voltar se quiser');
  ok(s.a01 === 'doing' && s.dailies === 'focus,move,read,log,cash', 'o A01 em andamento e as diárias ativas ficam como estavam');
  const again = await p.evaluate(() => { const S = SYS.App.S, x = JSON.stringify(S.settings); SYS.E.migrate(S); return JSON.stringify(S.settings) === x; });
  ok(again, 'migrar de novo não muda nada');

  sec('3 · Caminhos visíveis');
  await p.evaluate(() => { location.hash = '#/caminhos'; }); await L.routed(p, 'caminhos');
  s = await p.evaluate(() => { const v = document.getElementById('view'), chips = id => [...v.querySelectorAll('a.way[href$="/' + id + '"] .chip')].map(c => c.textContent.trim()).join('|'); return { cards: [...v.querySelectorAll('a.way')].map(a => a.getAttribute('href').split('/').pop()).join(','), vit: chips('vitruviano'), fla: chips('flaneur') }; });
  ok(s.cards === 'flaneur,aesthetic,navigation,vitruviano,founder,manufatura,disegno', 'a lista mostra só os sete visíveis: ' + s.cards);
  ok(!/Mathematica/.test(s.vit) && /Lingua/.test(s.vit) && /Ofício da Escrita/.test(s.fla) && !/Publicação/.test(s.fla), 'vertentes escondidas somem dos cartões (' + s.vit + ' · ' + s.fla + ')');
  await p.evaluate(() => { location.hash = '#/caminhos/vitruviano'; }); await L.routed(p, 'caminhos');
  s = await p.evaluate(() => { const E = SYS.E, S = SYS.App.S, v = document.getElementById('view').innerText, nx = E.nextNode(S, 'vitruviano'); return { tabs: [...document.querySelectorAll('#view .tabs a, #view .tabs button')].map(x => x.innerText.trim().split('\n')[0]).join('|'), next: nx && nx.br, txt: v, a01: E.reqOk(S, E.NODE.A01), l05: E.reqOk(S, E.NODE.L05), mt: E.reqOk(S, E.NODE.MT01) }; });
  ok(!/harmonia|provas|chefes/i.test(s.tabs) && /lingua/i.test(s.tabs), 'no Vitruviano só a aba da Lingua (sem as abas da Mathematica): ' + s.tabs);
  ok(s.next === 'lin' && s.l05 && !s.mt && !s.a01, 'Continuar aponta para a Lingua; nós de vertente ou Caminho escondido não andam');
  await p.evaluate(() => { location.hash = '#/caminhos/architect'; }); await L.routed(p, 'caminhos');
  s = await p.evaluate(() => ({ txt: document.getElementById('view').innerText, msg: SYS.App.nodeLockMsg(SYS.E.NODE.A02).join(' ') }));
  ok(/Caminho escondido/.test(s.txt) && /escondido nos Ajustes/.test(s.msg), 'Caminho escondido abre com o aviso e o nó explica por que não anda');
  await p.evaluate(() => { location.hash = '#/perfil'; }); await L.routed(p, 'perfil');
  s = await p.evaluate(() => ({ painel: !!document.getElementById('vispanel'), boxes: document.querySelectorAll('#vispanel input[data-c="visWay"]').length }));
  ok(s.painel && s.boxes === 9, 'painel Caminhos visíveis nos Ajustes, com os nove Caminhos');
  await p.evaluate(() => { const el = document.querySelector('#vispanel input[data-c="visWay"][data-id="architect"]'); el.checked = true; SYS.App.C.visWay(el); }); await run(p, 200);
  s = await p.evaluate(() => ({ on: SYS.E.wayOn(SYS.App.S, 'architect'), req: SYS.E.reqOk(SYS.App.S, SYS.E.NODE.A01), xp: SYS.App.D.xp }));
  ok(s.on && s.req && s.xp === XP_REAL, 'religar o Architect devolve tudo, sem mexer no XP');
  await p.evaluate(() => { const el = document.querySelector('#vispanel input[data-c="visBr"][data-id="vitruviano"][data-k="lin"]'); el.checked = false; SYS.App.C.visBr(el); }); await run(p, 200);
  ok(await p.evaluate(() => SYS.E.brOn(SYS.App.S, 'vitruviano', 'lin')), 'a última vertente visível não some (esconde-se o Caminho inteiro)');
  await p.evaluate(() => SYS.App.A.visV22()); await run(p, 200);
  ok(await p.evaluate(() => !SYS.E.wayOn(SYS.App.S, 'architect') && !SYS.E.wayOn(SYS.App.S, 'mind')), 'botão Configuração de dezembro volta ao combinado');
  s = await p.evaluate(() => ({ ww: SYS.E.cyWayW(SYS.App.S).map(x => x.id).join(','), rua: SYS.E.cyRuaNode(SYS.App.S, SYS.CITY.DIST.filter(d => d.id === 'galeria')[0], 0) }));
  ok(s.ww === 'flaneur,aesthetic,navigation,vitruviano,founder' && s.rua === null, 'Cidade: portais só de Caminhos visíveis com bairro; rua de vertente escondida não puxa nó (' + s.ww + ')');
  ok(p.errs.length === 0, 'sem erro de página: ' + p.errs.join(' | '));

  sec('4 · ranks, especializações e XP dupla');
  ({ p } = await open(b, '2026-12-08T10:00:00'));
  await p.evaluate(() => { const A = SYS.App; A.S.profile.name = 'Yam'; A.S.settings.motion = false; SYS.Store.asAuto(() => A.commit(['core'])); }); await run(p, 200);
  s = await p.evaluate(() => { const E = SYS.E, S = SYS.App.S; return { r: E.ofRank(S, 'manufatura'), mf42: E.reqOk(S, E.NODE.MF42), mf41: E.reqOk(S, E.NODE.MF41), de01: E.reqOk(S, E.NODE.DE01), de35: E.reqOk(S, E.NODE.DE35), msg: SYS.App.nodeLockMsg(E.NODE.DE01).join(' ') }; });
  ok(s.r === 0 && s.mf41 && !s.mf42, 'rank E primeiro: a prova do D espera a do E');
  ok(!s.de01 && s.de35 && /rank C/.test(s.msg), 'Especializações trancadas até o rank C; o diário do Traço Próprio já corre');
  await feito(p, ['MF41', 'DS46', 'DS47']); await run(p, 200);
  s = await p.evaluate(() => { const E = SYS.E, S = SYS.App.S; return { m: E.ofRankLetra(S, 'manufatura'), d: E.ofRankLetra(S, 'disegno'), pap: E.reqOk(S, E.NODE.DE14), rea: E.reqOk(S, E.NODE.DE01) }; });
  ok(s.m === 'E' && s.d === 'D' && s.pap && !s.rea, 'rank D da Disegno abre a Papelaria (roda junto); o resto espera o C');
  await feito(p, ['DS48']); await run(p, 200);
  await p.evaluate(() => { location.hash = '#/caminhos/disegno/esp'; }); await L.routed(p, 'caminhos');
  s = await p.evaluate(() => ({ cards: document.querySelectorAll('#view .espcard').length, ativar: document.querySelectorAll('#view [data-a="dsgAtiva"]').length }));
  ok(s.cards === 8 && s.ativar === 5, 'rank C: o painel mostra as oito e cinco prontas para ativar (Papelaria roda junto; Traço no B; Coringa depois de uma prova de mestre, também junto)');
  await p.evaluate(() => SYS.App.A.dsgAtiva({ getAttribute: () => 'realismo' })); await run(p, 200);
  await p.evaluate(() => SYS.App.A.dsgAtiva({ getAttribute: () => 'engenho' })); await run(p, 200);
  s = await p.evaluate(() => { const E = SYS.E, S = SYS.App.S; return { at: S.dsg.esp, rea: E.reqOk(S, E.NODE.DE01), eng: E.reqOk(S, E.NODE.DE08), msg: SYS.App.nodeLockMsg(E.NODE.DE08).join(' '), cor: E.reqOk(S, E.NODE.DE40) }; });
  ok(s.at === 'realismo' && s.rea && !s.eng && /uma por vez/.test(s.msg), 'uma ativa por vez: o Engenho espera o Realismo fechar ou pausar');
  ok(!s.cor, 'o Coringa segue trancado sem nenhuma prova de mestre');
  await feito(p, ['DE07']); await run(p, 200);
  await p.evaluate(() => SYS.App.A.dsgAtiva({ getAttribute: () => 'engenho' })); await run(p, 200);
  s = await p.evaluate(() => { const E = SYS.E, S = SYS.App.S; return { at: S.dsg.esp, est: E.espEstado(S, E.ARC['disegno:de1']), cor: E.reqOk(S, E.NODE.DE40) }; });
  ok(s.at === 'engenho' && s.est === 'concluida' && s.cor, 'prova de mestre feita: o Realismo fecha, o Engenho ativa e o Coringa abre');
  await p.evaluate(() => SYS.App.A.dsgPausa()); await run(p, 200);
  ok(await p.evaluate(() => SYS.App.S.dsg.esp === null && SYS.App.S.dsg.log.some(l => l.fim === 'pausa' && l.k === 'engenho')), 'pausa registrada no diário da Disegno');
  const x0 = await p.evaluate(() => ({ d: SYS.App.D.wayXP.disegno, m: SYS.App.D.wayXP.manufatura }));
  await feito(p, ['MF12']); await run(p, 200);
  const x1 = await p.evaluate(() => ({ d: SYS.App.D.wayXP.disegno, m: SYS.App.D.wayXP.manufatura, xp: SYS.E.NODE.MF12.xp }));
  ok(x1.m - x0.m === x1.xp && x1.d - x0.d === x1.xp, 'XP dupla: os 30 ícones contam na Manufatura e na Disegno (+' + x1.xp + ' em cada)');
  for (const r of ['caminhos/manufatura', 'caminhos/manufatura/ranks', 'caminhos/manufatura/regras', 'caminhos/manufatura/cap', 'caminhos/disegno/ranks', 'caminhos/disegno/regras', 'caminhos/disegno/vis', 'lojas/manufatura', 'biblioteca/disegno', 'missoes', 'status']) {
    await p.evaluate(h => { location.hash = '#/' + h; }, r); await run(p, 250);
    s = await p.evaluate(() => { const v = document.getElementById('view'); return { err: /Erro do Sistema/.test(v.innerText), len: v.innerHTML.length }; });
    ok(!s.err && s.len > 2000, 'tela ' + r + ' abre (' + s.len + ')');
  }
  s = await p.evaluate(() => { const v = document.getElementById('view').innerText; return v; });
  ok(p.errs.length === 0, 'sem erro de página: ' + p.errs.join(' | '));

  sec('5 · Rotina: ciclo 2 a partir de 08/12');
  ({ p } = await open(b, '2026-12-07T10:00:00'));
  await p.evaluate(() => { const A = SYS.App; A.S.profile.name = 'Yam'; A.S.settings.motion = false; SYS.Store.asAuto(() => A.commit(['core'])); }); await run(p, 200);
  await p.evaluate(() => { location.hash = '#/rotina'; }); await L.routed(p, 'rotina');
  s = await p.evaluate(() => ({ at: SYS.E.rotAtivos(SYS.App.S, SYS.U.today()).map(b => b.id).join(','), txt: document.getElementById('view').innerText }));
  ok(s.at === 'mat,jap,corpus' && /Ciclo 2 em/.test(s.txt), 'em 07/12 ainda vale o ciclo 1, com o aviso do recomeço');
  await p.evaluate(() => { SYS.App.A.rotBloco({ getAttribute: k => k === 'data-id' ? 'mat' : 'full' }); ['jap', 'corpus'].forEach(id => SYS.App.A.rotBloco({ getAttribute: k => k === 'data-id' ? id : 'min' })); }); await run(p, 100);
  await at(p, '2026-12-08T10:00:00');
  await p.evaluate(() => { location.hash = '#/status'; }); await L.routed(p, 'status');
  await p.evaluate(() => { location.hash = '#/rotina'; }); await L.routed(p, 'rotina');
  s = await p.evaluate(() => ({ at: SYS.E.rotAtivos(SYS.App.S, SYS.U.today()).map(b => b.id).join(','), ontem: SYS.E.rotDia(SYS.App.S, '2026-12-07'), txt: document.getElementById('view').innerText }));
  ok(s.at === 'dis,man,corpus,jap', 'em 08/12 a Onda 1 é Disegno, Manufatura, Corpus e japonês: ' + s.at);
  ok(s.ontem === 'minimo', 'o dia 07/12 segue avaliado com os blocos do ciclo 1 (' + s.ontem + ')');
  ok(!/Ontem falhou/.test(s.txt), 'o primeiro dia do ciclo 2 não abre cobrando o ciclo 1');
  ok(/contorno cego/i.test(s.txt) && /tiras de 1 cm/.test(s.txt) && !/Escuta em inglês/.test(s.txt) && !/problema de matemática/.test(s.txt), 'menu de bolso do ciclo 2: só o que pertence aos blocos ativos');
  ok(/Escrita: o Ofício do Flâneur/.test(s.txt), 'ondas do ciclo 2 na tela: a escrita na Onda 2');
  await p.evaluate(() => { ['dis', 'man', 'corpus', 'jap'].forEach(id => SYS.App.A.rotBloco({ getAttribute: k => k === 'data-id' ? id : 'min' })); }); await run(p, 100);
  ok(await p.evaluate(() => SYS.E.rotDia(SYS.App.S, SYS.U.today()) === 'minimo'), 'dia mínimo cumprido com os quatro blocos novos');
  await at(p, '2026-12-30T10:00:00');
  await p.evaluate(() => SYS.App.A.rotOnda({ getAttribute: () => '2' })); await run(p, 100);
  s = await p.evaluate(() => ({ o2: SYS.App.S.rot.ondas2[2], o1: (SYS.App.S.rot.ondas || {})[2] || null, at: SYS.E.rotAtivos(SYS.App.S, SYS.U.today()).map(b => b.id).join(',') }));
  ok(s.o2 === '2026-12-30' && s.at === 'dis,man,corpus,jap,esc', 'Onda 2 do ciclo 2 ativa a escrita: ' + s.at);
  await p.evaluate(() => SYS.App.A.rotOnda({ getAttribute: () => '4' })); await run(p, 100);
  ok(await p.evaluate(() => !SYS.App.S.rot.ondas2[4]), 'a Onda 4 (Eletrônica) espera a Way existir');
  ok(p.errs.length === 0, 'sem erro de página: ' + p.errs.join(' | '));

  await L.done(b);
})();

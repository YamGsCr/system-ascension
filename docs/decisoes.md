# Decisões da Cidade

Respostas dadas na lista **Decisões** da Bíblia da Cidade (8 de outubro de 2026), com o que cada uma vira no código.
Os números ficam em `SYS.CITY.CONF` (`src/70_city_data.js`), para mudar num lugar só.

| # | Pergunta | Resposta | No código |
|---|---|---|---|
| 1 | Economia de ◆ | equilibrar | Calibrado no Bloco 2 com os valores da Bíblia: na Licença E, quem fecha tudo o que nasce (uns 2,7 portais por dia) faz 46 ◆ por dia; quem fecha até 2 por dia, uns 29. Simulação de 60 dias em `tests/citymotor.js`. `CONF.econ` |
| 2 | Fundo de Recompensas | equilibrar pelo rank, com config | Feito no Bloco 3. Valor mensal pela Licença, como ponto de partida: E R$ 80, D 120, C 180, B 260, A 380, S 520 (`CY.FUNDO.porRank`). Editável na janela Fundo e vales. A sobra passa adiante até 2 meses de Fundo. O "Cofre" virou o botão Depositar no Fundo: dinheiro seu que entra por cima, sem mexer no valor mensal. |
| 3 | Tetos dos vales | manter; vale de Tempo limitado | Tetos de R$ 25 a R$ 800, dobrando por raridade. Vale de Tempo: no máximo 2 por mês. `CONF.vales` |
| 4 | Chaves na loja | subir o preço | Aplicado no Bloco 3: com a Cidade ligada, as chaves custam +50% na loja (arredondado de 5 em 5). Com a Cidade desligada, o preço antigo volta. `CONF.chaveMult` |
| 5 | Onde guardar a Cidade | 4º documento | Feito no Bloco 1: documento `city` na nuvem, com guarda de sincronização e limite de tamanho. |
| 6 | Ritmo | raid mensal | 3 portais por reset, 6 abertos no máximo, 1 raid por mês. `CONF.ritmo` |
| 7 | Portais físicos | sim | Regras de segurança confirmadas; treino vira um tipo de exercício próprio. |
| 8 | Custo da IA | *em aberto* | Vale o padrão da Bíblia: 3 gerações por dia. `CONF.iaPorDia` |
| 9 | Caixa recusada | *em aberto* | Vale o padrão da Bíblia: o sussurro fica sempre ligado. |
| 10 | Lista de Desejos | 5 itens | `CONF.desejos = 5` |
| 11 | Clãs | os 17 de uma vez | Abrem todos juntos, mas só quando o bloco de Facções for feito. |
| 12 | Juramento | como está | 1 clã por Estação, votos semanais no peso atual. |
| 13 | Estação 1 | na Noite dos Portais Vermelhos | A Estação 1 (Rachadura) conta a partir de 31/10/2026. O radar da aba Cidade já mostra a contagem. As mecânicas ligam quando o motor de portais chegar, no calendário que começou em 31/10. `CONF.estacao1` |
| 14 | Mistério das 3h33 | tudo bem | O Ato I pode mexer na interface do Sistema com uma linha de log falsa. |
| 15 | Companheiro | o nome Chiado fica | |
| 16 | Mudança de Classe | 4 classes | `CONF.classes = 4` |
| 17 | Raid com gente de verdade | depois | A raid é solo. |
| 18 | Nomes | *em aberto* | Ficam os nomes atuais da Bíblia. |
| 19 | Oficina | as 9 bancadas | Abre com as 9 de uma vez. `CONF.bancadas = 9` |
| 20 | Caminhos de estudo | só na Cidade | Contadores, Babel, Prumo e Contraponto ficam na Cidade, como perícia de uma skill, sem virar arco lateral dos Caminhos. |
| 21 | Histórias | ordem boa, em aberto | |
| 22 | Laços e Junções | bom, em aberto | |

## Escolhas do Bloco 3 (Recompensas)

Pontos em que a Bíblia depende de um sistema que ainda não existe. Ficaram assim até o bloco dele:

| Tema | Como ficou |
|---|---|
| Sirene | A Bíblia fala em quest emergencial. Sem o sistema de quests da Cidade, a Sirene abre um portal emergencial D de 24 h; perder sobe 1 nível de corrupção no bairro. |
| Únicas de raid, chefe e Mistério | Dado de Osso, Ampulheta, Molho do Zelador e Ponteiro Quebrado aparecem trancadas na galeria de únicas, com o lugar de onde vêm. Adaga, Lanterna e Manto já caem. |
| Lente e Bússola | Itens do Mercador. Funcionam se aparecerem no inventário; o Mercador chega no bloco dele. |
| Chave Dourada | Fica guardada até as Dungeons se mudarem para o Centro. |
| Relíquias cheias | Até 120 Relíquias comuns guardadas (únicas e de origem não contam). A 121ª vira materiais, como o vale que vira ◆ quando o inventário enche. Mantém o documento `city` longe do limite de 250 KB. |
| Retratos e cenas | A aba existe na Sala de Troféus e abre com as Facções e os Laços. |

Quando uma resposta em aberto for dada, ela entra aqui e no `CONF`.

## Escolhas do Shadow Garden (SG0 a SG4)

| Tema | Como ficou |
|---|---|
| Uma chave só | `settings.sombras` liga a atmosfera e a aba juntas. As funções do Sistema não mudam de nome, só a voz e o visual. |
| Número do agente | Tirado do save (criação e início), igual em todo aparelho; nunca 559, 664, 665 ou 666. |
| Obra | Nomes e lore só em termos gerais. Toda fala pronta é escrita do zero e o prompt proíbe repetir falas, bordões e cenas. Sigilos originais (letras gregas em moldura) até os retratos chegarem. |
| IA | Cada resposta custa uma chamada (perto de 3 mil tokens). Padrão de 20 por dia (10 a 40 nos Ajustes do Garden). Erro não conta no limite. Sem IA, a fala pronta "linha cifrada". |
| Memória | O modelo devolve, a cada resposta, o que ela sabe dele (até 600 caracteres). Só as 10 últimas mensagens vão no prompt. |
| Afinidade | Começa em 20 com a Alpha e 10 com as outras; cada resposta mexe ±2. Por enquanto só aparece; os efeitos ficam para os blocos de projetos. |
| Convocação | Aparece uma vez por sessão, depois dos pedidos da Zona e do level up; "agora não" adia 3 dias. |
| Fichas | Calibradas em nov/2026 com a wiki da Fandom (Beta, Gamma, Zeta; as outras páginas não abriram), TV Tropes, Wikipedia e MyAnimeList, resumidas com palavras próprias: fachada, tom, como fala, manias, relações no Garden, trato com o agente e limites. Manias entram no prompt com a regra de usar no máximo uma por resposta. |
| Romance | A devoção de cada uma é ao mestre Shadow; com o agente a relação é de trabalho, nunca romântica. |
| Limites por ficha | Delta nunca manda treino que machuca nem pula descanso; Eta nunca incentiva cortar sono ou risco à saúde; Gamma nunca sugere golpe ou enganar cliente. |

## Escolhas da v21 (Vitruviano, SGM-Opus e Rotina)

| Tema | Como ficou |
|---|---|
| Fonte | Doc "SGM-Opus · Arsenal de Recursos", aba Handoff; plano aprovado pelo Yam em 15/11/2026. |
| Ars Subtilior | Deixa de ser Way. Vira a vertente Harmonia do Vitruviano com os mesmos IDs; a "gramática" do Ars era a teoria musical e ficou na Harmonia. O nome segue como Shadow Level do Sonus. |
| Mind | Fica com Hiperfocos & Arquivos (a escrita criativa dele) e Jogos & Sistemas. Lógica, retórica e memória foram para a Lingua; filosofia, psicologia, Jung e atenção para a Philosophia; Ética & justiça para a Politeia. |
| Politeia (v21.1) | Saiu o foco em instituições (Constituição e município). Entrou discussão a frio: Ágora, Clássicos, Estado moderno, Esquerda e Direita na melhor versão com os críticos, Realpolitik e os laterais fora do eixo. O mapa de poder de uma instituição real ficou, como nó da Realpolitik. |
| Idiomas na Rotina (15/11) | O japonês entra na Onda 1, no lugar do inglês: o Yam já lê inglês e a viagem ao Japão vem antes. O inglês vai para a Onda 3 como "inglês de verdade" (escuta sem legenda, fala em voz alta e inglês científico); o arco do inglês foi reescrito com os mesmos IDs (L01 a L04). Muda a ordem do doc SGM-Opus. |
| Way físico | Não existe como Way: é a vertente Calistenia do Aesthetic. Os Títulos usam a Calistenia como o corpo. |
| Mythos | Vai para o Flâneur, onde já mora o worldbuilding. |
| Títulos | Prokopton no tier IV dos três (marco da tatuagem); Kalokagathia no tier máximo dos três (o ápice, como o termo pede). |
| Diária Registro | Era do Mind; foi para o Vitruviano com o histórico. |
| Marcos de era | Os que o doc dá entram prontos; os da v0.1 são escritos na tela antes de fechar a era. |
| Chefes | Medem, não passam: nota, data e condições, sem XP; simulados como Ommen Bannal. |

## Escolhas da v22 (Ofício: Manufatura e Disegno)

| Tema | Como ficou |
|---|---|
| Fonte | Docs "Manufatura Way — Codex dos Papéis" e "Disegno Way — Codex da Visão e do Projeto"; plano aprovado pelo Yam em 07/12/2026. |
| Ways que ficam | Aesthetic (Físico), Manufatura, Disegno, a Lingua do Vitruviano (idiomas e gramática), o Ofício da Escrita do Flâneur, Navigation e Founder. Architect e Mind, e as outras vertentes do Vitruviano e do Flâneur, ficam escondidos nos Ajustes, com XP e progresso guardados. |
| Eletrônica | Fica para quando o Codex dela existir. Na Rotina ela é a Onda 4, que não ativa sem a Way. |
| Lambda | Não é uma das Sete no app (sem ficha nem voz). Onde o Codex diz Lambda (Linha & Forma, Coringa, ritmo), a banca é a Alpha. |
| Botânica | A Eta ficou com o Engenho (a inventora); a Botânica foi para a Zeta, a observadora de campo. Igual no Codex. |
| Disegno no app | Três vertentes: Visão (Ver, Guardar, Imaginar, Reproduzir), Projeto (Linha & Forma, Perspectiva, Técnico, Composição, Produto) e Especializações. Cada arco guarda a examinadora do Codex. |
| Especializações | Uma ativa por vez (S.dsg). Abrem no rank C; a Papelaria no D e roda junto; o diário do Traço Próprio corre desde o início e a especialização abre no B; o Coringa abre depois da primeira prova de mestre e também roda junto, como tempero. |
| Ranks | As provas E a S das duas Ways são chefes em ordem (reqN). A loja da Manufatura trava o Arsenal pelas provas. |
| XP dupla | Nós com n.xw somam também no outro Caminho (capa, ícone, lettering, planificação e produto entre Disegno e Manufatura; custo e preço no Founder). |
| Rotina | Ciclo 2 desde 08/12/2026: Onda 1 com Disegno, Manufatura, Corpus e japonês; escrita na Onda 2; inglês na 3; Eletrônica na 4; chinês na 5, depois do N4. Os dias do ciclo 1 seguem avaliados com os blocos daquele ciclo. |
| Diárias | Traço e Bancada entram desligadas; as diárias ativas do Yam não mudaram. Ligam em Missões. |
| Cidade | Sem bairro novo por enquanto: os portais nascem só de Caminhos visíveis que têm bairro, e rua de vertente escondida não puxa nó. |

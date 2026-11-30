(function(){
  const preview=document.getElementById('preview');
  const input=document.getElementById('page-number');
  const counter=document.getElementById('page-counter');
  const C=window.VidaComponents;

  function field(label,lines=2){return C.field(label,lines)}
  function table(headers,rows=8){return C.table(headers,rows)}

  function pageMarkup(p){
    if(p.kind==='cover') return `<article class="page cover"><div class="page-inner"><div><div class="cover-mark">VO</div><h1 class="cover-title">VIDA<br>ORGANIZADA</h1><p class="cover-subtitle">PLANNER DIGITAL</p></div></div></article>`;
    if(p.kind==='backcover') return `<article class="page cover"><div class="page-inner"><div><h1 class="cover-title" style="font-size:42px">VIDA ORGANIZADA</h1><p class="prompt">Organize sua vida com intenção.</p><p class="cover-subtitle">REBEKA BATISTA</p></div></div></article>`;

    let body='';
    const h=C.header(p.category,p.name,p.number,p.provisional);

    if(p.kind==='presentation'||p.kind==='guide'){
      body=`<div class="grid two" style="margin-top:20px">${p.fields.map((x,i)=>field(i===0?'Introdução':x,i?2:4)).join('')}</div><div style="margin-top:28px">${C.prompt('Como aproveitar','Escolha um ritmo possível e personalize as páginas de acordo com sua rotina.')}</div>`;
    } else if(p.kind==='index'){
      body=`<div class="grid two" style="margin-top:18px">${p.fields.map((x,i)=>`<div class="field"><span class="field-label">SEÇÃO ${i+1}</span><div class="field-box"><strong>${x}</strong><br><span class="prompt">Páginas correspondentes no conteúdo</span></div></div>`).join('')}</div>`;
    } else if(p.kind==='daily'){
      body=`<div class="grid three"><div>${field('DATA')}</div><div>${field('DIA DA SEMANA')}</div><div>${field('HUMOR / ENERGIA')}</div></div><div style="margin-top:12px">${field('COMO QUERO QUE SEJA MEU DIA?',3)}</div><div class="grid three" style="margin-top:12px">${field('1ª PRIORIDADE',3)}${field('2ª PRIORIDADE',3)}${field('3ª PRIORIDADE',3)}</div><div style="margin-top:12px">${table(['HORÁRIO','PLANEjamento','COMPROMISSOS'],8)}</div><div class="grid two" style="margin-top:12px">${field('TAREFAS E CHECKLIST',4)}${field('REFEIÇÕES',4)}</div><div class="grid two" style="margin-top:12px">${field('HÁBITOS DO DIA',3)}${field('AVALIAÇÃO DO DIA',3)}</div>`;
    } else if(p.kind==='weekly'||p.kind==='meals'){
      body=`<div class="grid two"><div>${field(p.kind==='weekly'?'SEMANA DE REFERÊNCIA':'SEMANA DE REFERÊNCIA')}</div><div>${field(p.kind==='weekly'?'OBJETIVOS DA SEMANA':'LISTA DE INGREDIENTES',3)}</div></div><div style="margin-top:12px">${table(p.kind==='weekly'?['DIA','TAREFAS E COMPROMISSOS','PRIORIDADE']:['DIA','CAFÉ','ALMOÇO','Lanche','JANTAR'],7)}</div><div style="margin-top:12px" class="grid two">${field(p.kind==='weekly'?'TAREFAS IMPORTANTES':'OBSERVAÇÕES',5)}${field(p.kind==='weekly'?'PENDÊNCIAS E ANOTAÇÕES':'ITENS PARA COMPRAR',5)}</div>`;
    } else if(p.kind==='monthly'||p.kind==='birthdays'||p.kind==='tasks'||p.kind==='purchases'||p.kind==='subscriptions'||p.kind==='study'||p.kind==='studyTime'||p.kind==='bookList'||p.kind==='cleaning'||p.kind==='documents'||p.kind==='packing'||p.kind==='routine'){
      const headers=p.fields.slice(0,7); body=`<div class="grid two" style="margin-bottom:12px"><div>${field(p.fields[0],2)}</div><div>${field(p.fields[1],2)}</div></div>${table(headers,Math.min(12,8))}<div style="margin-top:12px" class="grid two">${field('ANOTAÇÕES',4)}${field('PRÓXIMOS PASSOS',4)}</div>`;
    } else if(p.kind==='finance'){
      body=`<div class="grid two"><div>${field('MÊS DE REFERÊNCIA')}</div><div>${field('OBSERVAÇÕES',3)}</div></div><div style="margin-top:12px"><h2 class="section-title">Receitas</h2>${table(['DESCRIÇÃO','DATA','VALOR'],5)}</div><div style="margin-top:12px"><h2 class="section-title">Despesas</h2>${table(['DESCRIÇÃO','CATEGORIA','DATA/VENCIMENTO','VALOR','STATUS'],8)}</div><div class="grid three" style="margin-top:12px">${field('TOTAL DE RECEITAS')}${field('TOTAL DE DESPESAS')}${field('SALDO FINAL = RECEITAS - DESPESAS')}</div>`;
    } else if(p.kind==='habits'){
      body=`<div class="grid two">${field('NOME DO HÁBITO')}${field('FREQUÊNCIA')}</div><div style="margin-top:12px">${table(['HÁBITO','SEG','TER','QUA','QUI','SEX','SÁB','DOM','PROGRESSO'],9)}</div><div style="margin-top:12px">${field('OBSERVAÇÕES',5)}</div>`;
    } else if(p.kind==='water'){
      body=`<div class="grid two">${field('META DIÁRIA PESSOAL')}${field('TOTAL DO DIA')}</div><div style="margin-top:12px">${table(['HORÁRIO','QUANTIDADE CONSUMIDA','HORÁRIO','QUANTIDADE CONSUMIDA'],8)}</div><div style="margin-top:12px"><h2 class="section-title">Acompanhamento semanal</h2>${table(['SEG','TER','QUA','QUI','SEX','SÁB','DOM','TOTAL'],2)}</div>${field('OBSERVAÇÕES',3)}`;
    } else if(p.kind==='morningNight'){
      body=`<div class="grid two"><div><h2 class="section-title">Manhã</h2>${field('HORÁRIO DE ACORDAR')}${field('ATIVIDADES DA MANHÃ',4)}${field('CUIDADOS PESSOAIS',3)}${field('PRIORIDADES MATINAIS',3)}</div><div><h2 class="section-title">Noite</h2>${field('ATIVIDADES NOTURNAS',4)}${field('PREPARAÇÃO PARA O PRÓXIMO DIA',4)}${field('HORÁRIO DE DORMIR')}</div></div>`;
    } else if(p.kind==='travel'){
      body=`<div class="grid two">${field('DESTINO')}${field('HOSPEDAGEM')}</div><div class="grid two" style="margin-top:12px">${field('DATA DE IDA')}${field('DATA DE VOLTA')}</div><div class="grid two" style="margin-top:12px">${field('TRANSPORTE')}${field('ORÇAMENTO')}</div><div style="margin-top:12px">${table(['DATA','HORÁRIO','ROTEIRO / ATIVIDADE','RESERVA'],7)}</div><div class="grid two" style="margin-top:12px">${field('DOCUMENTOS NECESSÁRIOS',5)}${field('OBSERVAÇÕES',5)}</div>`;
    } else if(p.kind==='mood'||p.kind==='wins'||p.kind==='monthlyReview'||p.kind==='weeklyReview'||p.kind==='selfCare'||p.kind==='bonus'){
      body=`<div class="grid two" style="margin-top:12px">${p.fields.map((x,i)=>field(x,i===p.fields.length-1?4:3)).join('')}</div><div style="margin-top:18px">${C.prompt('Sua pausa consciente','Reserve um momento tranquilo para responder com honestidade e sem julgamento.')}</div>`;
    } else {
      body=`<div class="grid two" style="margin-top:12px">${p.fields.slice(0,6).map((x,i)=>field(x,i>3?4:3)).join('')}</div><div style="margin-top:12px">${table(p.fields.length>=8?p.fields.slice(0,8):['ITEM','DETALHE','PRAZO','STATUS'],7)}</div><div class="grid two" style="margin-top:12px">${field('ANOTAÇÕES',4)}${field('PRÓXIMA AÇÃO',4)}</div>`;
    }

    return `<article class="page ${p.provisional?'provisional':''}"><div class="page-inner">${h}${body}</div>${C.footer(p.number)}</article>`;
  }

  function show(n){
    const p=window.VidaOrganizadaPages[n-1];
    preview.innerHTML=pageMarkup(p);
    input.value=n;
    counter.textContent=`Página ${n} de 43 — ${p.category}`;
    history.replaceState(null,'',`#${n}`);
  }

  document.getElementById('prev-page').onclick=()=>show(Math.max(1,Number(input.value)-1));
  document.getElementById('next-page').onclick=()=>show(Math.min(43,Number(input.value)+1));
  input.onchange=()=>show(Math.min(43,Math.max(1,Number(input.value)||1)));
  show(Math.min(43,Math.max(1,Number(location.hash.slice(1))||1)));
})();

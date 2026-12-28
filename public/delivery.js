'use strict'

function cityScene(){
    const tree=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">
        <rect x="-2.5" y="-33" width="5" height="34" rx="2" fill="#805342"/>
        <path d="M-16-41Q-14-65 0-65T16-41Q23-16 0-16T-16-41" fill="#55ae7e"/>
        <path d="M0-65Q14-65 16-41Q23-16 0-16Z" fill="#37926c"/>
        <path d="M0-9V-42m0 17 8-10m-8 1-6-7" fill="none" stroke="#24694e" stroke-width="2.4" stroke-linecap="round"/></g>`
    const wheel=x=>`<g transform="translate(${x} -9)"><circle r="10" fill="#252643"/><circle r="6" fill="#b6c5d5"/><g class="spokes"><path d="M0-5V5M-5 0H5" stroke="#77859a" stroke-width="1.8"/></g><circle r="2.5" fill="#fff"/></g>`
    const blocks=[[-4,53,36],[30,70,23],[76,64,26],[97,39,28],[124,54,28],[151,69,22],[172,48,34],[203,32,25],[232,64,27],[256,51,23],[285,74,32],[317,45,43]].map(([x,y,w],i)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${124-y}" rx="3" fill="${i%2?'#b7dce3':'#c4e3e5'}"/><path d="M6 8h${w-12}M6 18h${w-12}M6 28h${w-12}" stroke="#e5f4f0" stroke-width="4" stroke-dasharray="4 3"/></g>`).join('')
    return `<svg class="city" viewBox="0 0 354 185" role="img" aria-label="Animação da entrega de moto da loja até sua casa" xmlns="http://www.w3.org/2000/svg">
    <rect width="354" height="185" fill="#dff4fc"/>
    <circle cx="263" cy="31" r="23" fill="#ffdc83"/>
    <g class="clouds" fill="white">
    <path d="M8 25a9 9 0 0 1 9-9 14 14 0 0 1 27 0 9 9 0 0 1 12 9Z"/>
    <path d="M130 30a11 11 0 0 1 12-10 14 14 0 0 1 26 2 10 10 0 0 1 14 8Z"/>
    <path d="M228 42a7 7 0 0 1 10-7 11 11 0 0 1 21 1 8 8 0 0 1 9 6Z"/></g>
    ${blocks}
    <path d="M0 119Q35 105 62 116Q104 78 141 112Q154 96 180 109Q208 84 235 112T302 104T354 107V135H0" fill="#90cf98"/>
    <path d="M0 124Q35 113 48 119T87 122Q107 107 132 121Q167 104 190 120Q225 109 245 120T285 115T354 119V136H0" fill="#61b184"/>
    ${tree(98,132,.97)}${tree(246,131,.88)}${tree(350,134,1.2)}
    <rect y="130" width="354" height="10" fill="#efdbba"/>
    <path d="M0 135h354" fill="none" stroke="#fff4e2" stroke-width="4"/>
    <rect y="140" width="354" height="45" fill="#758094"/>
    <path d="M0 142h354M0 182h354" stroke="#626f84" stroke-width="4"/>
    <path d="M0 171h354" stroke="#fffbef" stroke-width="3" stroke-dasharray="18 13"/>
    <g transform="translate(7 49)">
        <rect y="6" width="78" height="76" rx="3" fill="#eeaa79"/>
        <rect x="3" y="6" width="72" height="76" fill="#ffe4bf"/>
        <rect x="8" y="38" width="25" height="44" rx="2" fill="#623e39"/>
        <rect x="11" y="41" width="19" height="30" fill="#86c3ca"/>
        <rect x="40" y="40" width="29" height="27" rx="1" fill="#70adba" stroke="#fff" stroke-width="3"/>
        <path d="M43 59l13-17m-8 22 17-22" stroke="#b2dce0" stroke-width="3"/>
        <rect x="5" width="68" height="23" rx="5" fill="#ed4121"/>
        <text x="39" y="16" text-anchor="middle" font-family="Outfit,sans-serif" font-size="16" font-weight="900" fill="#fff">Pediu!</text>
        ${Array.from({length:9},(_,i)=>`<path d="M${3+i*8} 22h8l${i-3} 10q-4.5 9-9 0Z" fill="${i%2?'#fff5dc':'#fa5a33'}"/>`).join('')}
        <rect x="36" y="68" width="36" height="3" fill="#bb6652"/>
        <circle cx="26" cy="62" r="1.6" fill="#fff5dc"/>
    </g>
    <g stroke-linecap="round"><path d="M118 131V84q0-9 9-9h5" stroke="#576275" stroke-width="3" fill="none"/><rect x="125" y="74" width="14" height="6" rx="3" fill="#405263"/>
    <path d="M173 129v-11m27 11v-11" stroke="#4b5260" stroke-width="4"/><path d="M168 120h37m-35-7h33" stroke="#b77552" stroke-width="5"/></g>
    <g transform="translate(263 47)">
        <path d="M55 23V8h11v28" fill="#ad6450"/><path d="M2 38 37 10 72 38V84H2Z" fill="#fff3dc"/>
        <path d="M-3 41 37 7 77 41" fill="none" stroke="#913e30" stroke-width="8" stroke-linejoin="round"/>
        <path d="M-4 37 37 3 78 37" fill="none" stroke="#f46944" stroke-width="7" stroke-linejoin="round"/>
        <rect x="43" y="47" width="21" height="37" rx="2" fill="#33867c"/><circle cx="48" cy="67" r="1.8" fill="#ffde94"/>
        <rect x="10" y="46" width="24" height="24" fill="#83c1cb" stroke="#e6b489" stroke-width="2"/>
        <path d="M22 46v24M10 58h24" stroke="#fff" stroke-width="2"/>
        <circle cx="37" cy="28" r="6" fill="#99cbd5" stroke="#e6b489" stroke-width="2"/>
        <path d="M-7 82Q-11 68 1 70Q8 61 13 75Q22 69 24 82Z" fill="#429660"/>
    </g>
    <g class="home-pin" transform="translate(300 25)"><path d="M0 18C-24-3-11-13 0-13S24-3 0 18" fill="#ee4124" stroke="white" stroke-width="2"/><circle cy="-1" r="5" fill="white"/></g>
    <g class="scooter"><g transform="translate(50 161)">
    <ellipse cx="-1" cy="0" rx="38" ry="4" fill="#3b435b" opacity=".45"/>
    ${wheel(-21)}${wheel(22)}
    <g class="suspension" stroke-linejoin="round" stroke-linecap="round">
        <path d="M16-32l6 23M-20-9H10" stroke="#292939" stroke-width="5"/>
        <path d="M-35-12q2-17 19-17H-5l8 15H9L16-32l8 2-7 21H-7Q-9-19-21-19q-7 0-14 7Z" fill="#f34520" stroke="#ab311c" stroke-width="1.6"/>
        <path d="M14-16Q24-24 32-13" stroke="#ff6538" stroke-width="4" fill="none"/>
        <path d="M-22-28H-5" stroke="#222840" stroke-width="5"/>
        <rect x="-37" y="-47" width="22" height="20" rx="3" fill="#ff512a" stroke="#ba3323" stroke-width="1.6"/>
        <path d="M-37-42h21M-30-37q4 6 8 0" stroke="#fff5e9" stroke-width="2" fill="none"/>
        <path d="M-8-32 5-28 1-16h6" stroke="#232642" stroke-width="7" fill="none"/>
        <path d="M-13-34Q-13-51-4-50L4-46 1-31Z" fill="#f54724"/>
        <path d="M-4-44 5-37 15-36" stroke="#f9ab79" stroke-width="4.6" fill="none"/>
        <path d="M-5-45 2-40" stroke="#ff672e" stroke-width="7"/>
        <path d="M12-35h6l3 6" stroke="#303149" stroke-width="3" fill="none"/>
        <rect x="18" y="-34" width="8" height="7" rx="2.5" fill="#ffdb78" stroke="#be4328" stroke-width="1.5"/>
        <path d="M-3-59h10v10q-1 3-8 1" fill="#f4a774"/>
        <path d="M-10-53Q-14-68 0-68Q10-68 11-58H1L-2-50H-9Z" fill="#ef3d20" stroke="#a73223" stroke-width="1.5"/>
        <path d="M-1-58H11L9-53H0Z" fill="#24334b"/>
        <path d="M-7-61q2-5 8-4" stroke="#ffac7d" fill="none" stroke-width="2"/>
    </g>
    <g class="wind" stroke="white" stroke-width="2" stroke-linecap="round"><path d="M-42-37h-12m9 7h-16m19 7h-9"/></g>
    </g></g>
    <g class="arrival" transform="translate(300 25)"><circle r="15" fill="#088657" stroke="white" stroke-width="2"/><path d="M-7 0l5 5 9-10" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>
    </svg>`
}



const deliverySteps=['Confirmado','Em preparo','A caminho','Entregue']
const deliveryEnds=[3000,8000,25000]
const deliveryText=['Pedido confirmado','Preparando seu pedido','A motinho está a caminho','Pedido entregue!']
const orderDuration=deliveryEnds[2]
const paymentModes=[
    ['Pix','pix','green','QR Code com confirmação automática em 5 segundos.'],
    ['Crédito','credit-card','violet','Crédito à vista no cartão virtual de demonstração.'],
    ['Débito','wallet','blue','Débito no cartão virtual de demonstração.'],
    ['Dinheiro','banknote','gold','Pagamento na entrega. Informe o troco se precisar.'],
    ['Cartão na entrega','nfc','ink','A maquininha vai até você. Pagamento na entrega.']
]
let cashDraft='',statusTimer=0,lastOrderStage=''
function paymentIcon(index){
    const [,glyph,tone]=paymentModes[index]
    return `<span class="pay-icon ${tone}">${icon(glyph)}</span>`
}
function payOptions(){
    return `<fieldset class="pay-options"><legend>Como quer pagar?</legend>${paymentModes.map(([name],i)=>`<label class="pay-tile">
    <input type="radio" name="pay" value="${name}" ${name===(draft||'Pix')?'checked':''}>
    ${paymentIcon(i)}<b>${name}</b><span class="radio-ring"></span></label>`).join('')}</fieldset>
    <div id="payHelp" aria-live="polite"></div>`
}
function selectedPay(){
    return sheet.querySelector('[name="pay"]:checked')?.value||'Pix'
}
function showPayHelp(){
    const i=paymentModes.findIndex(m=>m[0]===selectedPay())
    $('payHelp').innerHTML=`<small>${paymentModes[i][3]}</small>`+(i===3?`<label class="field">Troco para quanto? <input name="cash" inputmode="decimal" value="${safe(cashDraft)}" maxlength="8" placeholder="Sem troco"></label><small id="cashError" role="alert"></small>`:'')
    animateNode($('payHelp'),[{opacity:.5,translate:'0 -3rem'},{opacity:1,translate:'0 0'}],180)
}
function cashCents(){
    const input=cashDraft.trim().replace(',','.')
    if(!input)return 0
    if(!/^\d{1,5}(\.\d{1,2})?$/.test(input))return -1
    return Math.round(Number(input)*100)
}
function payAnimation(index){
    if(index===3)return `<div class="cash-art">${[0,1,2].map(i=>`<span style="--n:${i}">${icon('banknote')}<b>R$</b></span>`).join('')}</div>`
    if(index===4)return `<div class="terminal"><div>${icon('nfc')}</div><i></i><i></i><i></i><i></i><i></i><i></i></div>`
    return `<div class="demo-card ${index===2?'debit':''}"><strong>Pediu!</strong>${icon('nfc')}<span>•••• &nbsp; •••• &nbsp; •••• &nbsp; 0000</span><small>${paymentModes[index][0]} · Demonstração</small></div>`
}
function beginPayment(pay){
    if(!count()||paymentRun||modal!=='checkout')return
    const index=paymentModes.findIndex(m=>m[0]===pay)
    if(index<0)return
    if(index===0){beginPix();return}
    const total=summary().total
    const cash=index===3?cashCents():0
    if(index===3&&(cash<0||(cash!==0&&cash<total)||(cash===0&&cashDraft.trim()))){
        $('cashError').textContent='Informe pelo menos '+money(total)+' ou deixe em branco.'
        sheet.querySelector('[name="cash"]').focus()
        return
    }
    draft=pay
    const duration=index<=2?2700:2100
    openModal('paying',pay,`<div class="pix">
        <div class="payment-art">${payAnimation(index)}</div><strong>${money(total)}</strong>
        <h3>${index<=2?'Autorizando cartão…':'Confirmando pedido…'}</h3>
        <div class="progress"><div style="animation-duration:${duration}ms"></div></div>
        <small>${cash?'Troco de '+money(cash-total)+'. ':''}Simulação sem cobrança real.</small>
        ${btn('cancelPay','Cancelar e voltar','secondary')}</div>`)
    const run={}
    paymentRun=run
    run.timeout=setTimeout(()=>{
        if(paymentRun!==run||modal!=='paying')return
        stopPayment()
        submitOrder(pay,cash)
    },duration)
}
function deliveryStage(order){
    const elapsed=Math.max(0,Date.now()-(order.startedAt||0))
    const stage=deliveryEnds.filter(t=>elapsed>=t).length
    return {elapsed,stage,active:stage<3,seconds:Math.max(0,Math.ceil((orderDuration-elapsed)/1000))}
}
function trackPage(){
    const order=data.orders.find(o=>o.id===view.id)
    if(!order)return orders()
    const idx=paymentModes.findIndex(m=>m[0]===order.pay)
    const location=order.address
    const rows=order.lines.map(l=>`<div class="line">${photo(menu[l.id].photo)}<div class="grow"><b>${l.qty} × ${menu[l.id].name}</b><small>${menu[l.id].shop.name}</small>${(l.note||l.extras)?`<small class="wrap">${notesOf(l)}</small>`:''}</div><b>${money(priceOf(l))}</b></div>`).join('')
    return title('Pedido #'+order.id)+`<section id="journey"></section>
    <div class="receipt">
    <div class="receipt-line">${icon('map-pin')}<div class="grow"><small>Endereço de entrega</small><b class="wrap">${safe(location)}</b></div></div>
    <div class="receipt-line">${paymentIcon(Math.max(0,idx))}<div class="grow"><small>${idx>2?'Na entrega':'Pagamento aprovado'} · Simulação</small><b>${safe(order.pay)}</b></div><strong>${money(order.total)}</strong></div>
    ${order.cash?`<div class="between"><small>Troco para ${money(order.cash)}</small><b>${money(order.cash-order.total)}</b></div>`:''}
    <details><summary>Resumo do pedido (${order.lines.reduce((v,l)=>v+l.qty,0)})</summary>${rows}${order.receipt?`<div class="totals">
    <div class="between">Subtotal <b>${money(order.receipt.subtotal)}</b></div>
    ${order.receipt.off?`<div class="between discount">Desconto <b>−${money(order.receipt.off)}</b></div>`:''}
    <div class="between">Entrega <b>${money(order.receipt.fees)}</b></div>
    <div class="between">Total <b>${money(order.total)}</b></div></div>`:''}</details></div>
    <div id="postDelivery"></div><p class="simulation">Entrega ilustrativa · Nenhum pedido real foi enviado.</p>`
}
function timelineSection(state){
    const {stage,elapsed}=state
    return `<div class="track-head between"><h2 role="status">${deliveryText[stage]}</h2><span class="eta"></span></div>
    <div class="route stage-${stage}" style="--delay:${-Math.min(elapsed,orderDuration)}ms">${cityScene()}</div>
    <ol class="steps">${deliverySteps.map((label,i)=>`<li class="${i<=stage?'reached':''} ${i===stage?'current':''}" ${i===stage?'aria-current="step"':''}><span>${icon(i<stage?'check':['receipt-text','chef-hat','motorbike','package-check'][i])}</span>${label}</li>`).join('')}</ol>`
}
function ratingBlock(order){
    return `<div class="stars"><h3>${order.stars?'Obrigado pela avaliação!':'Como foi o pedido?'}</h3><div class="center">${[1,2,3,4,5].map(i=>btn('rate '+i,icon('star'),i<=order.stars?'lit':'',i+(i===1?' estrela':' estrelas'))).join('')}</div></div>
        <div class="row repeat-actions">${btn('replay',icon('refresh-cw')+'Rever trajeto','secondary grow')}${btn('repeat '+data.orders.indexOf(order),'Pedir de novo','primary grow')}</div>`
}
function orderHistory(){
    return title('Pedidos')+(data.orders.length?data.orders.map((o,i)=>{
        const {stage,active}=deliveryStage(o)
        const first=menu[o.lines[0].id]
        const shopsCount=new Set(o.lines.map(l=>menu[l.id].shop.id)).size
        const label=first.shop.name+(shopsCount>1?' + '+(shopsCount-1):'')
        return `<section class="panel history-item">
        ${btn('track '+o.id,`<span class="between"><b>Pedido #${o.id}</b><small class="history-state ${active?'live':''}" data-stage="${o.id}">${deliverySteps[stage]}</small></span>
        <span class="row recap">${photo(first.photo)}<span class="grow"><b>${label}</b><small>${safe(o.date)} · ${safe(o.pay)}</small></span><strong>${money(o.total)}</strong></span>`,'history-link')}
        <div class="between">${btn('track '+o.id,active?'Acompanhar':'Ver detalhes','link history-action')}${link('repeat '+i,'Pedir de novo')}</div></section>`
    }).join(''):empty('receipt-text','Nenhum pedido ainda','Seus pedidos simulados vão aparecer aqui.'))
}
function refreshDelivery(reset=false){
    clearTimeout(statusTimer)
    if(!key||view.page==='auth')return
    const latest=data.orders[0]
    const active=latest&&deliveryStage(latest).active
    nav.querySelector('[data-do="tab orders"]')?.classList.toggle('in-transit',!!active)
    const here=$('journey')
    let playing=false
    if(view.page==='track'&&here){
        const order=data.orders.find(o=>o.id===view.id)
        const state=deliveryStage(view.replayAt?{startedAt:view.replayAt}:order)
        playing=state.active
        if(reset||lastOrderStage!==state.stage||!here.firstChild){
            lastOrderStage=state.stage
            here.innerHTML=timelineSection(state)
            $('postDelivery').innerHTML=state.active?'':ratingBlock(order)
        }
        here.querySelector('.eta').textContent=state.active?`${state.seconds} s`:'Chegou!'
        if(!state.active)view.replayAt=0
    }
    if(view.page==='orders'){
        for(const el of main.querySelectorAll('.history-state.live')){
            const order=data.orders.find(o=>o.id===Number(el.dataset.stage))
            const state=deliveryStage(order)
            el.textContent=deliverySteps[state.stage]
            if(!state.active){
                el.classList.remove('live')
                el.closest('.history-item').querySelector('.history-action').textContent='Ver detalhes'
            }
        }
    }
    if(view.page==='home'&&$('currentOrder')){
        if(active){
            const state=deliveryStage(latest)
            if(!$('currentOrder').firstChild)$('currentOrder').innerHTML=btn('track '+latest.id,`${icon('motorbike')}<span class="grow"></span>${icon('chevron-right')}`,'order-alert row')
            $('currentOrder').querySelector('span').textContent=`#${latest.id} · ${deliverySteps[state.stage]} · ${state.seconds} s`
        }else $('currentOrder').innerHTML=''
    }
    if(active||playing)statusTimer=setTimeout(refreshDelivery,240)
}
function showCategories(){
    const ids=['b3','p4','s0','h1','d5','zpa2','zmx1','zcf1','zdr2','zgr1','zas0']
    openModal('categories','Todas as categorias',`<div class="cat-grid">${cats.map((name,i)=>btn('category '+i,photo(ids[i])+name)).join('')}</div>${btn('all','Ver o cardápio completo','secondary')}`)
}



const customizations=[
    [['Cheddar extra',300],['Fritas pequenas',750]],
    [['Borda de requeijão',750],['Muçarela extra',500]],
    [['Sachê de tarê',150],['Gengibre extra',200]],
    [['Molho da casa',150],['Porção de abacate',450]],
    [['Calda de chocolate',250],['Morangos frescos',450]],
    [['Parmesão ralado',300],['Pão de alho',500]],
    [['Guacamole',450],['Molho picante',150]],
    [['Mel',200],['Porção de frutas',500]],
    [['Mais 200 ml',400],['Gelo à parte',0]],
    [['Arroz branco',400],['Batata rústica',600]],
    [['Molho de pimenta',150],['Porção de arroz',400]]
]
function choices(p){
    if([9,19].includes(p.id))return [['Cheddar extra',300],['Molho da casa',150]]
    if([45,46].includes(p.id))return [['Dose de espresso',350],['Leite de aveia',300]]
    return customizations[p.shop.cat]
}
function extraPanel(p){
    return `<fieldset class="extras"><legend>Adicionais <small>Opcionais</small></legend>${choices(p).map(([name,cents],i)=>`<label><input type="checkbox" name="extra" value="${i}">${name}<small>${cents?'+ '+money(cents):'Grátis'}</small></label>`).join('')}</fieldset>`
}
function extrasOf(line){
    return choices(menu[line.id]).filter((_,i)=>((line.extras||0)&(1<<i))!==0)
}
function priceOf(line){
    return (menu[line.id].price+extrasOf(line).reduce((sum,pair)=>sum+pair[1],0))*line.qty
}
function notesOf(line){
    return safe([...extrasOf(line).map(([name])=>name),line.note].filter(Boolean).join(' · '))
}

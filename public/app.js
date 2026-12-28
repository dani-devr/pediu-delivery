'use strict'
const pictures={
  "b0": "./photos/b0.jpg",
  "b3": "./photos/b3.jpg",
  "b4": "./photos/b4.jpg",
  "b6": "./photos/b6.jpg",
  "b8": "./photos/b8.jpg",
  "b9": "./photos/b9.jpg",
  "b10": "./photos/b10.jpg",
  "p1": "./photos/p1.jpg",
  "p4": "./photos/p4.jpg",
  "p5": "./photos/p5.jpg",
  "s0": "./photos/s0.jpg",
  "s1": "./photos/s1.jpg",
  "s2": "./photos/s2.jpg",
  "s3": "./photos/s3.jpg",
  "s4": "./photos/s4.jpg",
  "s5": "./photos/s5.jpg",
  "h0": "./photos/h0.jpg",
  "h1": "./photos/h1.jpg",
  "h4": "./photos/h4.jpg",
  "d0": "./photos/d0.jpg",
  "d1": "./photos/d1.jpg",
  "d2": "./photos/d2.jpg",
  "d3": "./photos/d3.jpg",
  "d4": "./photos/d4.jpg",
  "d5": "./photos/d5.jpg",
  "f0": "./photos/f0.jpg",
  "f2": "./photos/f2.jpg",
  "zmx1": "./photos/zmx1.jpg",
  "zpa1": "./photos/zpa1.jpg",
  "zcf1": "./photos/zcf1.jpg",
  "zas0": "./photos/zas0.jpg",
  "zdr0": "./photos/zdr0.jpg",
  "zgr1": "./photos/zgr1.jpg",
  "zpa2": "./photos/zpa2.jpg",
  "zpa3": "./photos/zpa3.jpg",
  "zpa0": "./photos/zpa0.jpg",
  "zpa4": "./photos/zpa4.jpg",
  "zpa5": "./photos/zpa5.jpg",
  "zpa6": "./photos/zpa6.jpg",
  "zmx0": "./photos/zmx0.jpg",
  "zmx2": "./photos/zmx2.jpg",
  "zmx4": "./photos/zmx4.jpg",
  "zmx5": "./photos/zmx5.jpg",
  "zmx6": "./photos/zmx6.jpg",
  "zcf0": "./photos/zcf0.jpg",
  "zcf3": "./photos/zcf3.jpg",
  "zcf4": "./photos/zcf4.jpg",
  "zcf5": "./photos/zcf5.jpg",
  "zcf6": "./photos/zcf6.jpg",
  "zcf7": "./photos/zcf7.jpg",
  "zdr2": "./photos/zdr2.jpg",
  "zdr3": "./photos/zdr3.jpg",
  "zdr4": "./photos/zdr4.jpg",
  "zdr6": "./photos/zdr6.jpg",
  "zdr7": "./photos/zdr7.jpg",
  "zgr2": "./photos/zgr2.jpg",
  "zgr3": "./photos/zgr3.jpg",
  "zgr4": "./photos/zgr4.jpg",
  "zgr7": "./photos/zgr7.jpg",
  "zas1": "./photos/zas1.jpg",
  "zas2": "./photos/zas2.jpg",
  "zas4": "./photos/zas4.jpg",
  "zgr0": "./photos/zgr0.jpg"
}
const sources={
  "b0": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=85",
  "b3": "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=800&q=85",
  "b4": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=85",
  "b6": "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=800&q=85",
  "b8": "https://images.unsplash.com/photo-1607013251379-e6eecfffe234?w=800&q=85",
  "b9": "https://images.unsplash.com/photo-1550317138-10000687a72b?w=800&q=85",
  "b10": "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=800&q=85",
  "p1": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=85",
  "p4": "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&q=85",
  "p5": "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=800&q=85",
  "s0": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=85",
  "s1": "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=85",
  "s2": "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=85",
  "s3": "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=800&q=85",
  "s4": "https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?w=800&q=85",
  "s5": "https://images.unsplash.com/photo-1564489563601-c53cfc451e93?w=800&q=85",
  "h0": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=85",
  "h1": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=85",
  "h4": "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=800&q=85",
  "d0": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=85",
  "d1": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=85",
  "d2": "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=85",
  "d3": "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=85",
  "d4": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=85",
  "d5": "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=85",
  "f0": "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=85",
  "f2": "https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=800&q=85",
  "zmx1": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=720&q=80&fit=crop&fm=jpg",
  "zpa1": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=720&q=80&fit=crop&fm=jpg",
  "zcf1": "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=720&q=80&fit=crop&fm=jpg",
  "zas0": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=720&q=80&fit=crop&fm=jpg",
  "zdr0": "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=720&q=80&fit=crop&fm=jpg",
  "zgr1": "https://images.unsplash.com/photo-1544025162-d76694265947?w=720&q=80&fit=crop&fm=jpg",
  "zpa2": "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=720&q=80&fit=crop&fm=jpg",
  "zpa3": "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=720&q=80&fit=crop&fm=jpg",
  "zpa0": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=720&q=80&fit=crop&fm=jpg",
  "zpa4": "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=720&q=80&fit=crop&fm=jpg",
  "zpa5": "https://images.unsplash.com/photo-1516100882582-96c3a05fe590?w=720&q=80&fit=crop&fm=jpg",
  "zpa6": "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=720&q=80&fit=crop&fm=jpg",
  "zmx0": "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=720&q=80&fit=crop&fm=jpg",
  "zmx2": "https://images.unsplash.com/photo-1566740933430-b5e70b06d2d5?w=720&q=80&fit=crop&fm=jpg",
  "zmx4": "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=720&q=80&fit=crop&fm=jpg",
  "zmx5": "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=720&q=80&fit=crop&fm=jpg",
  "zmx6": "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=720&q=80&fit=crop&fm=jpg",
  "zcf0": "https://images.unsplash.com/photo-1494597564530-871f2b93ac55?w=720&q=80&fit=crop&fm=jpg",
  "zcf3": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=720&q=80&fit=crop&fm=jpg",
  "zcf4": "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=720&q=80&fit=crop&fm=jpg",
  "zcf5": "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=720&q=80&fit=crop&fm=jpg",
  "zcf6": "https://images.unsplash.com/photo-1444418776041-9c7e33cc5a9c?w=720&q=80&fit=crop&fm=jpg",
  "zcf7": "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=720&q=80&fit=crop&fm=jpg",
  "zdr2": "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=720&q=80&fit=crop&fm=jpg",
  "zdr3": "https://images.unsplash.com/photo-1556881286-fc6915169721?w=720&q=80&fit=crop&fm=jpg",
  "zdr4": "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=720&q=80&fit=crop&fm=jpg",
  "zdr6": "https://images.unsplash.com/photo-1546173159-315724a31696?w=720&q=80&fit=crop&fm=jpg",
  "zdr7": "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=720&q=80&fit=crop&fm=jpg",
  "zgr2": "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=720&q=80&fit=crop&fm=jpg",
  "zgr3": "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=720&q=80&fit=crop&fm=jpg",
  "zgr4": "https://images.unsplash.com/photo-1547592180-85f173990554?w=720&q=80&fit=crop&fm=jpg",
  "zgr7": "https://images.unsplash.com/photo-1562967914-608f82629710?w=720&q=80&fit=crop&fm=jpg",
  "zas1": "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=720&q=80&fit=crop&fm=jpg",
  "zas2": "https://images.unsplash.com/photo-1552611052-33e04de081de?w=720&q=80&fit=crop&fm=jpg",
  "zas4": "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=720&q=80&fit=crop&fm=jpg",
  "zgr0": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=720&q=80&fit=crop&fm=jpg"
}

const $ = id => document.getElementById(id)
const cats = ['Lanches','Pizza','Japonesa','Saudável','Doces','Massas','Mexicana','Café','Bebidas','Grelhados','Oriental']
const shops = [
    ['Brasa Burger',0,'4,9',20,499,'b6'],
    ['Forno Italiano',1,'4,8',25,0,'p5'],
    ['Nori Sushi',2,'4,9',30,599,'s1'],
    ['Verde Bowl',3,'4,7',15,0,'h0'],
    ['Doce Nuvem',4,'4,9',20,399,'d3'],
    ['Smash Club',0,'4,8',15,0,'b10'],
    ['Donut House',4,'4,7',20,499,'d5'],
    ['Maki San',2,'4,8',25,0,'s3'],
    ["Bella Massa",5,"4,9",25,0,"zpa1"],
    ["Casa do Taco",6,"4,8",20,399,"zmx1"],
    ["Manhã Café",7,"4,9",15,299,"zcf1"],
    ["Fruta Fresca",8,"4,8",15,0,"zdr2"],
    ["Na Brasa",9,"4,9",30,599,"zgr1"],
    ["Vapor & Wok",10,"4,8",25,499,"zas0"]
].map(([name,cat,stars,time,fee,cover],id)=>({id,name,cat,stars,time,fee,cover}))
const menu = [
    [0,'Brasa Bacon',2990,'b3','Hambúrguer bovino, cheddar derretido, bacon crocante e molho da casa no pão com gergelim.'],
    [1,'Pizza Pepperoni',4490,'p4','Molho de tomate, muçarela e pepperoni em massa de fermentação lenta. Grande, 8 fatias.'],
    [2,'Roll de Salmão',3290,'s0','Oito uramakis de salmão, cream cheese e cebolinha. Acompanha shoyu.'],
    [3,'Bowl Tropical',2590,'h1','Mix de folhas, tomate, milho, repolho roxo, edamame, ovos de codorna e tofu grelhado.'],
    [4,'Brownie Gelado',1890,'d2','Brownie de chocolate com sorvete de creme e calda de caramelo.'],
    [5,'Smash Duplo',2690,'b8','Dois hambúrgueres finos na chapa com queijo cheddar e molho especial no pão brioche.'],
    [6,'Dupla de Donuts',1690,'d5','Dois donuts com cobertura de chocolate, fios de chocolate branco e confeitos coloridos.'],
    [7,'Maki Especial',3490,'s4','Oito rolls com peixe fresco, abacate e cobertura de atum.'],
    [0,'Brasa Duplo',3590,'b0','Dois hambúrgueres artesanais, queijo, picles, tomate, cebola e molho rosé.'],
    [0,'Fritas Clássicas',1490,'f2','Batatas fritas sequinhas com sal e ketchup à parte. Porção de 250 g.'],
    [1,'Margherita',3990,'p1','Muçarela, tomate e folhas frescas de manjericão. Grande, 8 fatias.'],
    [1,'Pizza da Casa',4890,'b4','Frango, queijo e ervas frescas sobre massa artesanal. Grande, 8 fatias.'],
    [2,'Barca Nori',6990,'s1','Seleção do sushiman com sashimi, nigiri e rolls variados. Serve duas pessoas.'],
    [2,'Combinado Nori',3990,'s2','Doze peças variadas com peixe fresco, arroz japonês e alga nori.'],
    [3,'Salada da Horta',2290,'h0','Folhas verdes, grão-de-bico, abacate, cenoura ralada, rabanete e tomate-cereja.'],
    [3,'Bowl de Abacate',2790,'h4','Bowl de folhas, abacate fatiado, tomate e sementes. Acompanha molho cítrico.'],
    [4,'Bolo Trufado',1590,'d0','Fatia de bolo de chocolate com recheio cremoso e ganache.'],
    [4,'Taça de Sorvete',1990,'d1','Sorvete de creme com chocolate, chantilly e calda de chocolate.'],
    [5,'Smash Salada',2390,'b9','Carne bovina, ovo, bacon, queijo, alface e tomate no pão com gergelim.'],
    [5,'Fritas da Casa',1590,'f0','Batata frita com queijo ralado e ervas. Porção de 220 g.'],
    [6,'Mini Cupcakes',1790,'d3','Quatro bolinhos de baunilha com cobertura cremosa.'],
    [6,'Brownie Duplo',1490,'d4','Dois quadrados de brownie com chocolate meio amargo.'],
    [7,'Seleção de Nigiri',4290,'s3','Oito bolinhos de arroz japonês com coberturas variadas de peixes e frutos do mar.'],
    [7,'Hosomaki',1990,'s5','Oito enrolados finos de nori, arroz e pepino.'],
    [9,"Trio de Tacos",2890,"zmx1","Três tortilhas de milho com carne, tomate, cebola, coentro e limão."],
    [8,"Fettuccine",3490,"zpa1","Massa fresca na manteiga com tiras de carne, cogumelos e salsinha."],
    [10,"Panquecas",2190,"zcf1","Pilha de panquecas americanas com banana, mirtilos e mel."],
    [13,"Lámen da Casa",3590,"zas0","Caldo aromático, macarrão, ovo marinado, cenoura, cebolinha e gergelim."],
    [11,"Laranja Natural",990,"zdr0","Suco de laranjas frescas, espremido na hora. Copo de 400 ml."],
    [12,"Costela BBQ",5490,"zgr1","Costela assada lentamente com molho barbecue, batatas e salada."],
    [8,"Penne ao Sugo",2590,"zpa2","Penne al dente com molho de tomate artesanal e parmesão ralado."],
    [8,"Lasanha",3290,"zpa3","Camadas de massa, ragu de carne e muçarela gratinada. Porção individual."],
    [8,"Gravata ao Pesto",2690,"zpa0","Farfalle com pesto de manjericão, tomates e folhas frescas."],
    [8,"Penne Cremoso",2990,"zpa4","Penne ao molho branco com ervas e tomate em cubos."],
    [8,"Espaguete",2990,"zpa5","Espaguete com molho de tomate assado e azeite de manjericão."],
    [8,"Massa do Mar",4390,"zpa6","Espaguete salteado com camarões, tomate-cereja e ervas frescas."],
    [9,"Taco da Casa",1990,"zmx0","Tortilhas macias com carne grelhada, cebola roxa, ervas e pico de gallo."],
    [9,"Burrito Veggie",2490,"zmx2","Tortilha de trigo com feijão preto, alface, tomate fresco e salsa."],
    [9,"Nachos Supreme",2990,"zmx4","Chips crocantes com molho de queijo, carne temperada, tomate e creme azedo."],
    [9,"Tacos Verdes",2790,"zmx5","Carne na chapa, cebola, coentro, molho verde e limão. Três unidades."],
    [9,"Burrito de Carne",2890,"zmx6","Tortilha recheada com arroz, feijão, queijo, carne e folhas frescas."],
    [10,"Bowl de Frutas",1990,"zcf0","Iogurte batido com frutas, banana, framboesa, mirtilos e granola."],
    [10,"Croissant",1090,"zcf3","Croissant francês amanteigado de massa folhada, assado no dia."],
    [10,"Café Completo",2590,"zcf4","Pão tostado, ovo, salsicha dourada, tomate grelhado e folhas verdes."],
    [10,"French Toast",2390,"zcf5","Fatias de brioche douradas com banana, mirtilos e açúcar de confeiteiro."],
    [10,"Cappuccino",1190,"zcf6","Espresso, leite vaporizado e uma camada de espuma. Xícara de 180 ml."],
    [10,"Café Latte",1290,"zcf7","Dose de espresso com leite cremoso e espuma fina. Copo de 250 ml."],
    [11,"Frutas Vermelhas",1690,"zdr2","Smoothie gelado de morango, amora e mirtilo com hortelã. 400 ml."],
    [11,"Limonada",1090,"zdr3","Limonada refrescante com gelo, rodelas de limão e hortelã. 400 ml."],
    [11,"Abacaxi Gelado",1090,"zdr4","Abacaxi batido com água e gelo. Copo de 400 ml."],
    [11,"Manga e Limão",1290,"zdr6","Suco tropical de manga com um toque cítrico de limão. 400 ml."],
    [11,"Shake de Manga",1490,"zdr7","Vitamina gelada de manga madura com leite e iogurte. 400 ml."],
    [12,"Bisteca Tropical",3790,"zgr2","Bisteca suína com abacaxi grelhado, legumes e folhas."],
    [12,"Peixe na Grelha",4190,"zgr3","Filé de peixe grelhado com cenoura, legumes e limão."],
    [12,"Legumes e Grãos",2790,"zgr4","Bowl de legumes grelhados com grãos, folhas e vinagrete."],
    [12,"Frango Crocante",2890,"zgr7","Tiras de frango empanadas com molho da casa e folhas. 300 g."],
    [13,"Frango Karaage",2590,"zas1","Pedaços de frango marinados com gengibre, alho e shoyu. Porção de 250 g."],
    [13,"Lámen de Kani",3190,"zas2","Macarrão em caldo de missô com kani, cogumelos, alga e ovo."],
    [13,"Guioza no Vapor",2290,"zas4","Seis pastéis orientais cozidos no vapor, com carne suína, legumes e cebolinha."],
    [13,"Curry Indiano",3690,"zgr0","Seleção de curries com legumes, lentilhas e pão indiano."]
].map(([shop,name,price,photo,desc],id)=>({id,shop:shops[shop],name,price,photo,desc}))

const art = {
    b0:['100 82 578 475',800,665,'M178 300L165 260Q172 174 252 127Q328 80 419 87Q521 79 596 164Q642 204 646 276L621 299L632 326L647 346L647 361Q674 360 670 396L655 409L660 462L677 487L655 502L650 492L658 476L649 466L641 495L626 507L601 532Q576 549 388 554Q250 553 198 541L178 507L167 472L168 493L150 490L139 453L100 471L147 430L183 425L181 413L153 403L155 376L141 363Q134 322 178 300Z'],
    b9:['145 48 531 412',800,504,'M210 209Q167 77 330 52Q596 27 616 194L560 207L624 232L597 240Q650 274 603 309L658 308Q686 320 663 366Q677 410 611 392L609 364L580 383Q608 428 523 439L507 455L318 453Q207 444 222 390L180 454L200 348L188 344Q151 430 146 327Q145 255 196 280L220 268L247 222L268 216Z'],
    p4:['30 54 706 684',800,799,'M30 410Q46 92 351 56Q698 62 734 388Q742 680 450 736Q98 756 30 448Z'],
    s0:['44 118 359 286',800,533,'M47 333Q62 235 132 194L124 174L110 180L114 157L135 152L144 119L170 130L181 148L206 128L230 129L243 156L265 184L307 179Q392 195 401 286L384 314L363 363L295 374L294 395L76 403L69 390L82 339Z'],
    h1:['122 127 548 548',800,1000,'M396 127a274 274 0 1 1 -1 0Z'],
    d5:['132 181 505 407',800,1000,'M150 426Q94 339 242 222Q500 136 610 254L631 336Q665 468 505 544Q224 649 150 426Z']
}
function cut(id,prefix='') {
    const [box,w,h,path]=art[id]
    return `<svg aria-hidden="true" class="food-cut" viewBox="${box}"><defs><clipPath id="clip-${prefix}${id}"><path d="${path}"/></clipPath></defs><image href="${pictures[id]}" width="${w}" height="${h}" clip-path="url(#clip-${prefix}${id})"/></svg>`
}

const guestKey='pediu-local-1'
const sessionKey='pediu-active-v2'
const emptyAccount=()=>({address:'Rua das Flores, 123',name:'Minha conta',cart:[],favorites:[],orders:[]})
let key='',data=emptyAccount(),durable=true,busy=false
function save(){
    try{localStorage.setItem(key,JSON.stringify(data))}
    catch{durable=false;flash('As alterações ficarão só nesta sessão.')}
}
function enter(id){
    let state=emptyAccount()
    if(id===guestKey)state.name='Visitante'
    try{
        Object.assign(state,JSON.parse(localStorage.getItem(id)||'{}'))
        sessionStorage.setItem(sessionKey,id)
        durable=true
    }catch{durable=false}
    key=id
    data=state
    main.classList.remove('signin')
    nav.hidden=false
    slide=0
    go('home',{},true)
}
function leave(){
    try{sessionStorage.removeItem(sessionKey)}catch{}
    key=''
    clearTimeout(statusTimer)
    data=emptyAccount()
    pending=draft=null
    stack=[]
    previousFocus=null
    authPage()
}
function start(){
    let id=''
    try{id=sessionStorage.getItem(sessionKey)||''}catch{}
    if(id===guestKey||/^pediu-user-[a-f0-9]{64}$/.test(id))enter(id)
    else authPage()
}
function authPage(register=false){
    const cpf=$('cpf')?.value||''
    view={page:'auth'}
    nav.hidden=true
    nav.innerHTML=''
    appear?.disconnect()
    main.dataset.view='auth'
    main.classList.add('signin')
    main.innerHTML=`<div class="auth-art" aria-hidden="true">
        <div class="wordmark">Pediu!<svg viewBox="0 0 100 14"><path d="M4 3Q38 20 94 2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-width="5"/></svg></div>
        <svg class="decor" viewBox="0 0 390 255" fill="#fff2ae">
        <path d="M67 40q0 13 11 14q-11 1-11 14q-1-13-11-14Q66 53 67 40M339 100q0 10 9 11q-9 1-9 11q-1-10-9-11q8-1 9-11M85 83q0 6 5 7q-5 1-5 7q-1-6-5-7q4-1 5-7"/>
        <path d="M275 32l5 -11m4 20l11 -7m-7 18l12 1M106 142l-15 -6m21 -7l-11 -11m22 4l-3 -14" fill="none" stroke="#ffefa7" stroke-width="4" stroke-linecap="round"/></svg>
        ${cut('p4','access')}${cut('d5','access')}${cut('b0','access')}
    </div>
    <section class="auth-body">
    <h1>${register?'Criar conta':'Entrar na conta'}</h1>
    <p>Use um CPF e uma senha fictícios para testar.</p>
    <form id="authForm" autocomplete="off" novalidate>
    <label for="cpf">CPF</label>
    <div class="auth-input">${icon('id-card')}<input id="cpf" value="${safe(cpf)}" inputmode="numeric" autocomplete="off" maxlength="14" placeholder="000.000.000-00" required></div>
    <label for="secret">Senha</label>
    <div class="auth-input">${icon('lock-keyhole')}<input id="secret" type="password" autocomplete="new-password" maxlength="80" placeholder="${register?'Crie uma senha de 4 ou mais caracteres':'Digite sua senha'}" required>
    <button id="reveal" type="button" aria-label="Mostrar senha">${icon('eye')}</button></div>
    <div id="authError" role="alert"></div>
    <button class="primary" type="submit">${register?'Criar conta':'Entrar'}${icon('arrow-right')}</button>
    </form>
    <div class="auth-switch">${register?'Já tem conta?':'Ainda não tem conta?'} ${btn(register?'login':'register',register?'Entrar':'Cadastre-se','accent')}</div>
    <div class="auth-divider">ou</div>
    ${btn('guest','Continuar como visitante','guest')}
    </section>`
    main.scrollTop=0
    $('authForm').onsubmit=e=>{e.preventDefault();authenticate(register)}
    $('authForm').oninput=()=>{$('authError').textContent=''}
    $('cpf').oninput=e=>{
        const input=e.target
        const before=input.value.slice(0,input.selectionStart).replace(/\D/g,'').length
        const digits=input.value.replace(/\D/g,'').slice(0,11)
        input.value=digits.replace(/^(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2')
        const cursor=before+Number(before>3)+Number(before>6)+Number(before>9)
        input.setSelectionRange(cursor,cursor)
    }
    $('reveal').onclick=()=>{
        const show=$('secret').type==='password'
        $('secret').type=show?'text':'password'
        $('reveal').setAttribute('aria-label',show?'Ocultar senha':'Mostrar senha')
        $('reveal').innerHTML=icon(show?'eye-off':'eye')
    }
}
const asHex=buffer=>Array.from(new Uint8Array(buffer),v=>v.toString(16).padStart(2,'0')).join('')
async function authenticate(register){
    if(busy)return
    const digits=$('cpf').value.replace(/\D/g,'')
    const password=$('secret').value
    const error=message=>{$('authError').textContent=message}
    if(digits.length!==11)return error('Digite os 11 números do CPF fictício.')
    if(password.trim().length<4)return error('Use uma senha de pelo menos 4 caracteres.')
    if(!crypto.subtle)return error('Abra no Chrome ou continue como visitante.')
    const form=$('authForm')
    busy=true
    for(const el of main.querySelectorAll('input,button'))el.disabled=true
    try{
        const encode=text=>new TextEncoder().encode(text)
        const identity=asHex(await crypto.subtle.digest('SHA-256',encode('pediu-demo:'+digits)))
        const credentials='pediu-access-'+identity
        const stored=localStorage.getItem(credentials)
        if(register&&stored)return error('CPF já cadastrado. Selecione Entrar.')
        if(!register&&!stored)return error('CPF não cadastrado. Selecione Cadastre-se.')
        const record=stored?JSON.parse(stored):{salt:Array.from(crypto.getRandomValues(new Uint8Array(16)))}
        const material=await crypto.subtle.importKey('raw',encode(password),'PBKDF2',false,['deriveBits'])
        const verifier=asHex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:new Uint8Array(record.salt),iterations:600000,hash:'SHA-256'},material,256))
        if(register){
            if(localStorage.getItem(credentials))return error('CPF já cadastrado. Selecione Entrar.')
            localStorage.setItem(credentials,JSON.stringify({salt:record.salt,verifier}))
        }else if(verifier!==record.verifier)return error('Senha incorreta. Tente novamente.')
        enter('pediu-user-'+identity)
    }catch{
        if(form.isConnected)error('Acesso local indisponível. Entre como visitante.')
    }finally{
        busy=false
        if(form.isConnected)for(const el of main.querySelectorAll('input,button'))el.disabled=false
    }
}


const main=$('main'), sheet=$('sheet'), nav=$('nav')
const icon = n => `<svg class="icon" aria-hidden="true"><use href="#i-${n}"/></svg>`
const photo = id => `<img alt="" src="${pictures[id]}">`
const safe = s => String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))
const money = cents => (cents/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
const feeText = s => s.fee ? money(s.fee) : '<span class="free">Entrega grátis</span>'
const rating = s => `<span class="rating">${icon('star')}${s.stars}</span>`
const btn = (action,content,css='',label='') => `<button type="button" data-do="${action}" class="${css}" ${label?`aria-label="${safe(label)}"`:''}>${content}</button>`
const circle = (action,glyph,label,css='')=>btn(action,icon(glyph),'round '+css,label)
const link = (action,text) => btn(action,text+icon('chevron-right'),'link')
const heading = (text,action='',label='Ver todos') => `<div class="between heading"><h2>${text}</h2>${action?link(action,label):''}</div>`
const count = () => data.cart.reduce((a,b)=>a+b.qty,0)
const bag=cartButton
const jumpSearch=()=>'<button hidden class="round jump" data-do="jump" aria-label="Voltar à busca">'+icon('search')+'</button>'
const title = text => `<header>${circle('back','arrow-left','Voltar')}<h1>${text}</h1>${['shops','search'].includes(view.page)?jumpSearch():''}${bag()}</header>`
const tabs=[['home','Início','house'],['shops','Lojas','store'],['favorites','Favoritos','heart'],['orders','Pedidos','receipt-text'],['profile','Perfil','user-round']]
const fresh=()=>({cat:-1,q:'',fast:false,free:false,sort:'rank',limit:0})
let view={page:'home'}, stack=[], tab='home', slide=0, modal='', timer, pending, draft
function go(page,options={},asTab=false){
    if(asTab){stack=[];tab=page}
    else stack.push({...view,y:main.scrollTop})
    view={page,...fresh(),...options}
    render()
}
function back(){
    if(modal){closeModal();return}
    if(!stack.length){go('home',{},true);return}
    view=stack.pop()
    render()
}
function flash(message,cart=false,high=false){
    clearTimeout(timer)
    const el=$('toast')
    el.innerHTML=`<div class="between">${message}${cart?btn('cart','Ver carrinho'):''}</div>`
    el.classList.toggle('high',high)
    el.classList.add('visible')
    timer=setTimeout(()=>el.classList.remove('visible'),2400)
}
function empty(glyph,title,copy,action='tab home',label='Explorar pratos'){
    return `<div class="empty">${icon(glyph)}<h2>${title}</h2><p>${copy}</p>${btn(action,label,'primary')}</div>`
}
function searchbar(q=''){
    return `<div class="search"><label>${icon('search')}<input id="query" autocomplete="off" type="search" aria-label="Buscar pratos ou lojas" placeholder="Buscar pratos ou lojas" value="${safe(q)}"></label>${btn('filters',icon('adjust')+(view.fast||view.free||view.limit||view.sort&&view.sort!=='rank'?'<span class="count">1</span>':''),'adjust center','Filtros')}</div>`
}
function banner(){
    const first=!data.orders.length
    const offers=[
        first?['50% OFF','no primeiro pedido','Aproveitar','b0','','offer']:['Brasa Duplo','da Brasa Burger','Ver lanche','b0','classic','detail 8'],
        ['Noite de pizza','com entrega grátis','Ver loja','p4','pizza','store 1'],
        ['Hora do doce','donuts e sobremesas','Ver doces','d5','sweets','category 4']
    ]
    const [lead,desc,cta,id,cls,action]=offers[slide]
    const sparks='<svg class="sparks" aria-hidden="true" viewBox="0 0 354 143" fill="none" stroke="#fff4bd" stroke-width="3.5" stroke-linecap="round"><path d="M193 44l-11 -11M202 34l-3 -15M185 57l-13 -3"/><path d="M335 13q0 9 8 10q-8 1-8 10q-1-9-8-10q7-1 8-10M156 108q0 7 7 8q-7 1-7 8q0-7-7-8q7-1 7-8" fill="#fff6ca" stroke="none"/></svg>'
    return btn(action,`<strong>${lead}</strong><span class="tagline">${desc}</span><span class="cta">${cta}${icon('arrow-right')}</span>${cut(id,"hero")}${sparks}`,'hero '+cls)+`<div class="dots">${offers.map((o,i)=>btn('slide '+i,'',i===slide?'active':'','Destaque '+(i+1))).join('')}</div>`
}
function like(p){
    const on=data.favorites.includes(p.id)
    return circle('like '+p.id,'heart',(on?'Desfavoritar ':'Favoritar ')+p.name,'like'+(on?' liked':''))
}
function grid(items){
    return '<div class="grid">'+items.map(p=>`<article class="card">
    ${btn('detail '+p.id,`<span class="photo">${photo(p.photo)}${rating(p.shop)}</span><span class="info"><b>${p.name}</b><small>${p.shop.name}</small><span class="price">${money(p.price)}</span></span>`,'open')}
    ${like(p)}<div class="quick-slot" data-index="${p.id}">${quickControls(p)}</div></article>`).join('')+'</div>'
}
function shopList(list){
    return list.map(s=>btn('store '+s.id,`${photo(s.cover)}<span class="grow"><span class="between"><b>${s.name}</b>${rating(s)}</span><small>${cats[s.cat]} · ${s.time}–${s.time+10} min</small><small>${feeText(s)}</small></span>`,'shop')).join('')
}
function home(){
    const address=btn('address',`${icon('pin')}<span class="grow"><small>Entregar em</small><span class="row"><b>${safe(data.address)}</b>${icon('chevron-down')}</span></span>`,'address row')
    const chips=cats.slice(0,5).map((c,i)=>btn('category '+i,`<span style="--tint:${['#ffeddc','#fff2d9','#ffe8e4','#e5f5df','#ffe6ef'][i]}">${cut(['b9','p4','s0','h1','d5'][i])}</span>${c}`,'cat')).join('')
    return `<header>${address}${jumpSearch()}${bag()}</header>${searchbar()}<div id="currentOrder"></div><div id="promos">${banner()}</div><div class="cats">${chips}${btn('categories','<span>'+icon('layout-grid')+'</span>Mais','cat more-cats')}</div>${heading('Mais pedidos','all')}${grid(menu.slice(0,2))}${heading('Novidades','categories','Categorias')}${grid(menu.slice(24,28))}${heading('Lojas por perto','tab shops','Ver todas')}${shopList([shops[8],shops[9],shops[10],shops[13]])}${heading('Para você')}${grid([menu[2],menu[3],menu[28],menu[29],menu[4],menu[5]])}`
}



function results(){
    const q=normalize(view.q)
    const available=shops.filter(s=>(view.cat<0||s.cat===view.cat)&&(!view.fast||s.time<=20)&&(!view.free||!s.fee))
    const matches=s=>normalize(s.name+' '+cats[s.cat]).includes(q)
    const list=menu.filter(p=>available.includes(p.shop)&&(!view.limit||p.price<=view.limit)&&(matches(p.shop)||normalize(p.name+' '+p.desc).includes(q)))
    const stores=available.filter(s=>list.some(p=>p.shop===s)&&(!q||matches(s)||view.page==='shops'))
    if(view.sort==='price')list.sort((a,b)=>a.price-b.price)
    if(view.sort==='speed'){
        list.sort((a,b)=>a.shop.time-b.shop.time)
        stores.sort((a,b)=>a.time-b.time)
    }
    if(view.page==='shops')return stores.length?shopList(stores):empty('store','Nenhuma loja encontrada','Tente outra busca ou altere os filtros.','clear','Limpar filtros')
    if(!list.length)return empty('search','Nenhum resultado','Tente outro termo ou altere os filtros.','clear','Limpar busca e filtros')
    return (q&&stores.length?heading('Lojas')+shopList(stores):'')+heading(view.cat>=0?cats[view.cat]:q?'Pratos':'Todos os pratos')+grid(list)
}
function browse(){
    return title(view.page==='shops'?'Lojas':'Buscar')+searchbar(view.q)+`<div class="chips">${['Tudo',...cats].map((c,i)=>btn('select '+(i-1),c,view.cat===i-1?'selected':'')).join('')}</div><div id="results">${results()}</div>`
}

const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
const scrollBehavior=()=>reducedMotion.matches?'instant':'smooth'
function animateNode(node,frames,duration=250,delay=0){
    if(!node||reducedMotion.matches||!node.animate)return
    node.animate(frames,{duration,delay,easing:'cubic-bezier(.2,.76,.3,1)',fill:'backwards'})
}
const appear=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
    for(const entry of entries){
        if(!entry.isIntersecting)continue
        appear.unobserve(entry.target)
        if(!entry.target.isConnected||entry.boundingClientRect.top<entry.rootBounds.top)continue
        animateNode(entry.target,[{opacity:.45,translate:'0 13rem'},{opacity:1,translate:'0 0'}],320,entry.target.matches('.card:nth-child(even)')?40:0)
    }
},{root:main,threshold:.03}):null
function watchList(){
    appear?.disconnect()
    if(!appear||reducedMotion.matches)return
    const bottom=main.getBoundingClientRect().bottom
    for(const item of main.querySelectorAll('.shop,.card,.panel,.setting')){
        if(item.getBoundingClientRect().top>=bottom-4)appear.observe(item)
    }
}
let nextFrame=0
function applyScroll(){
    nextFrame=0
    const top=main.scrollTop
    const limit=main.scrollHeight-main.clientHeight
    const header=main.querySelector('header')
    if(!header)return
    const unit=main.clientWidth/390
    const progress=limit>0?Math.max(0,Math.min(1,top/limit)):0
    header.classList.toggle('raised',top>4)
    header.style.setProperty('--read',progress)
    const compact=header.querySelector('.jump')
    if(compact)compact.hidden=top<unit*110
    if(reducedMotion.matches)return
    const hero=main.querySelector('.hero,.cover-wrap')
    if(hero)hero.style.setProperty('--drift',Math.min(240,Math.max(0,top/unit))*.11+'rem')
}
function scheduleScroll(){
    if(!nextFrame)nextFrame=requestAnimationFrame(applyScroll)
}
main.addEventListener('scroll',scheduleScroll,{passive:true})
window.addEventListener('resize',scheduleScroll)
reducedMotion.addEventListener('change',()=>{
    if(reducedMotion.matches)for(const a of $('phone').getAnimations({subtree:true}))a.cancel()
    applyScroll()
    watchList()
})
function mountView(keep){
    const last=main.dataset.view
    main.dataset.view=view.page
    nav.style.setProperty('--position',tabs.findIndex(([id])=>id===tab))
    applyScroll()
    watchList()
    if(!keep&&last!==view.page)animateNode(main,[{opacity:.55},{opacity:1}],210)
}
function backToSearch(){
    if(view.page==='home')updateQuery('')
    else{
        main.scrollTo({top:0,behavior:scrollBehavior()})
        $('query').focus({preventScroll:true})
    }
}
function selectOffer(i){
    if(i===slide)return
    const right=(i-slide+3)%3===1
    slide=i
    const box=$('promos')
    const keyboard=box.contains(document.activeElement)&&document.activeElement.matches(':focus-visible')
    box.innerHTML=banner()
    applyScroll()
    if(keyboard)box.querySelector('.dots .active').focus({preventScroll:true})
    animateNode(box.querySelector('.hero'),[{opacity:.6,translate:(right?'12':'-12')+'rem 0'},{opacity:1,translate:'0 0'}],270)
    animateNode(box.querySelector('.hero .food-cut'),[{scale:.83,rotate:right?'9deg':'-9deg'},{scale:1,rotate:'0deg'}],400)
}
let drag=null
main.addEventListener('pointerdown',event=>{
    if(!event.isPrimary||event.button!==0||!event.target.closest('.hero'))return
    drag={id:event.pointerId,x:event.clientX,y:event.clientY}
    event.target.closest('.hero').setPointerCapture(event.pointerId)
})
main.addEventListener('pointercancel',()=>{drag=null})
main.addEventListener('pointerup',event=>{
    if(!drag||drag.id!==event.pointerId)return
    const dx=event.clientX-drag.x,dy=event.clientY-drag.y
    drag=null
    if(Math.abs(dx)<main.clientWidth*.09||Math.abs(dx)<Math.abs(dy))return
    selectOffer((slide+(dx>0?2:1))%3)
})
main.addEventListener('keydown',event=>{
    if(!event.target.closest('#promos')||!['ArrowLeft','ArrowRight'].includes(event.key))return
    event.preventDefault()
    selectOffer((slide+(event.key==='ArrowLeft'?2:1))%3)
})
function quickControls(p){
    const units=data.cart.find(line=>line.id===p.id&&!line.note&&!line.extras)?.qty||0
    const plus=circle('add '+p.id,'plus','Adicionar '+p.name,'add')
    if(!units)return plus
    return `<div class="quick">${circle('remove '+p.id,'minus','Retirar uma unidade de '+p.name,'remove')}<span>${units}</span>${plus}</div>`
}
function syncCart(){
    const prev=main.querySelector('.bag')
    const keyboard=prev===document.activeElement
    prev.outerHTML=bag()
    const target=main.querySelector('.bag')
    if(keyboard)target.focus({preventScroll:true})
    if(!modal)animateNode(target,[{scale:.95},{scale:1.065,offset:.45},{scale:1}],280)
    for(const holder of main.querySelectorAll('.quick-slot')){
        const product=menu[Number(holder.dataset.index)]
        const active=holder.contains(document.activeElement)&&document.activeElement.matches(':focus-visible')
        const old=document.activeElement.dataset.do
        holder.innerHTML=quickControls(product)
        if(active)(holder.querySelector(`[data-do="${old}"]`)||holder.querySelector('.add')).focus({preventScroll:true})
    }
    $('cartStatus').textContent=count()?`Carrinho com ${count()} ${count()===1?'item':'itens'}. Total ${money(summary().total)}`:'Carrinho vazio.'
}
function changeQty(index,delta){
    const line=data.cart[index]
    if(!line)return
    line.qty=Math.min(99,line.qty+delta)
    if(!line.qty)data.cart.splice(index,1)
    save()
    syncCart()
}
function cartButton(){
    const qty=count()
    if(!qty)return circle('cart','bag','Carrinho vazio','bag')
    const total=money(summary().total)
    return btn('cart',`${icon('bag')}<span class="bag-total">${total}</span><span class="count">${qty}</span>`,'round bag filled',`Carrinho, ${qty} ${qty===1?'item':'itens'}, total ${total}`)
}
function storePage(){
    const s=shops[view.id]
    return title(s.name)+`<div class="cover-wrap">
    ${photo(s.cover)}
    <div class="cover-info">
    <div class="between"><h2>${cats[s.cat]}</h2>${rating(s)}</div>
    <div class="row delivery">${icon('clock-3')}${s.time}–${s.time+10} min <span>·</span>${icon('bike')}${feeText(s)}</div>
    </div></div>${heading('Cardápio')}${grid(menu.filter(p=>p.shop===s))}`
}


let pull=null
function endPull(){
    pull=null
    sheet.style.translate=''
}
sheet.addEventListener('pointerdown',event=>{
    if(!event.isPrimary||event.button!==0||event.target.closest('button')||!event.target.closest('.sheethead'))return
    sheet.setPointerCapture(event.pointerId)
    pull={id:event.pointerId,y:event.clientY,dy:0}
})
sheet.addEventListener('pointermove',event=>{
    if(pull?.id!==event.pointerId)return
    pull.dy=Math.max(0,event.clientY-pull.y)
    if(!reducedMotion.matches)sheet.style.translate='0 '+pull.dy+'px'
})
function releasePull(event){
    if(pull?.id!==event.pointerId)return
    const distance=pull.dy
    endPull()
    if(event.type==='pointerup'&&distance>main.clientWidth*.17)dismiss()
    else if(distance)animateNode(sheet,[{translate:'0 '+distance+'px'},{translate:'0 0'}],180)
}
sheet.addEventListener('pointerup',releasePull)
sheet.addEventListener('lostpointercapture',releasePull)
sheet.addEventListener('pointercancel',releasePull)



function orders(){return orderHistory()}
function profile(){
    const setting=(act,g,t)=>btn(act,`${icon(g)}<span>${t}</span>${icon('chevron-right')}`,'setting')
    return title('Perfil')+`<div class="account"><div class="round">${icon('user-round')}</div><h2 class="wrap">${safe(data.name)}</h2>${btn('name','Editar nome','link')}</div>`+
        setting('address','map-pin','Endereço de entrega')+setting('tab favorites','heart','Meus favoritos')+setting('tab orders','receipt-text','Meus pedidos')+
        (appInstalled?'':setting('showInstall','download','Instalar o Pediu!'))+setting('sources','soup','Fotos e créditos')+setting('logout','log-out',key===guestKey?'Entrar ou criar conta':'Sair da conta')+`<div class="panel"><h3>Pediu!</h3><p class="muted">Demonstração local. Lojas e preços fictícios. Os pedidos não geram cobranças nem entregas reais. ${durable?'Dados salvos neste navegador.':'O navegador bloqueou o armazenamento local.'}</p></div>`
}
function render(keep=false){
    const y=keep?main.scrollTop:view.y||0
    const pages={home,track:trackPage,shops:browse,search:browse,store:storePage,orders,profile,
        favorites:()=>title('Favoritos')+(data.favorites.length?grid(data.favorites.map(id=>menu[id])):empty('heart','Salve seus pratos favoritos','Toque no coração de um prato para encontrá-lo aqui.'))}
    main.getAnimations().forEach(a=>a.cancel())
    main.innerHTML=pages[view.page]()
    main.scrollTop=y
    nav.innerHTML=tabs.map(([t,n,i])=>`<button data-do="tab ${t}" ${tab===t?'aria-current="page"':''}>${icon(t===tab&&t==='home'?'start':i)}${n}</button>`).join('')
    mountView(keep)
    refreshDelivery(true)
}
let previousFocus
function openModal(type,heading,content,retain=false){
    endPull()
    if(!modal)previousFocus=document.activeElement
    const scroll=retain?sheet.scrollTop:0
    modal=type
    main.inert=nav.inert=true
    $('layer').hidden=false
    sheet.innerHTML=`<div class="between sheethead"><h2 id="dialog-title">${heading}</h2>${circle('close','x','Fechar')}</div>${content}`
    sheet.scrollTop=scroll
    sheet.querySelector('.sheethead').classList.toggle('stuck',sheet.scrollTop>5)
    sheet.querySelector('button').focus({preventScroll:true})
}
function closeModal(){
    endPull()
    stopPayment()
    modal=''
    $('layer').hidden=true
    main.inert=nav.inert=false
    sheet.innerHTML=''
    if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true})
}
function filters(){
    const state=view.page==='home'?fresh():view
    const opt=(v,label,c)=>`<option value="${v}" ${v===c?'selected':''}>${label}</option>`
    const check=(k,label)=>`<label class="choice"><input name="${k}" type="checkbox" ${state[k]?'checked':''}>${label}</label>`
    openModal('filters','Filtros',`<form class="gap">
    <label class="field">Ordenar por<select name="sort">${opt('rank','Relevância',state.sort)}${view.page==='shops'?'':opt('price','Menor preço',state.sort)}${opt('speed','Entrega mais rápida',state.sort)}</select></label>
    <label class="field">Preço por prato<select name="limit">${[0,2000,3000,4000,5000].map(v=>opt(v,v?'Até '+money(v):'Qualquer preço',state.limit)).join('')}</select></label>
    ${check('free','Entrega grátis')}${check('fast','Entrega em até 30 minutos')}
    <div class="row">${btn('reset','Limpar','secondary')}<button class="primary">Aplicar filtros</button></div></form>`)
}
function edit(kind){
    const address=kind==='address'
    openModal(kind,address?'Endereço de entrega':'Editar nome',`<form class="gap"><label class="field">${address?'Rua, número e complemento':'Nome'}<input id="entry" required name="value" value="${safe(data[kind])}" maxlength="${address?110:36}" autocomplete="off"></label><small>${address?'Para testar, você pode usar um endereço fictício.':'Este nome fica no seu navegador.'}</small><button class="primary">Salvar</button></form>`)
    $('entry').select()
}
function stepper(qty,index=''){
    const edit=index===''
    return `<div class="qty"><button type="button" data-do="minus ${index}" aria-label="Diminuir quantidade" ${edit&&qty===1?'disabled':''}>${icon(!edit&&qty===1?'trash-2':'minus')}</button><b>${qty}</b>${circleButton(index,qty)}</div>`
}
function circleButton(index,qty){
    return `<button type="button" data-do="plus ${index}" aria-label="Aumentar quantidade" ${qty>=99?'disabled':''}>${icon('plus')}</button>`
}
function details(id){
    const p=menu[id]
    pending={id,qty:1,extras:0}
    openModal('detail',p.name,`<div class="gap">
    <img alt="${p.name}" class="detail" src="${pictures[p.photo]}">
    <div class="between">${link('store '+p.shop.id,p.shop.name)}${rating(p.shop)}</div>
    <p>${p.desc}</p><small>${p.shop.time}–${p.shop.time+10} min · ${feeText(p.shop)}</small>
    ${extraPanel(p)}<label class="field">Observações<textarea id="note" rows="2" maxlength="140" placeholder="Alguma preferência?"></textarea></label>
    <div class="row" id="detailActions">${detailActions()}</div></div>`)
}
function detailActions(){
    return stepper(pending.qty)+btn('confirmAdd','Adicionar · '+money(priceOf(pending)),'primary grow')
}
function addLines(items){
    const cart=data.cart.map(l=>({...l}))
    for(const item of items){
        const line=cart.find(l=>l.id===item.id&&l.note===item.note&&(l.extras||0)===(item.extras||0))
        if(line){
            if(line.qty+item.qty>99){flash('Limite de 99 unidades por item.');return false}
            line.qty+=item.qty
        }else cart.push({...item})
    }
    data.cart=cart
    save()
    if(modal)closeModal()
    syncCart()
    return true
}
function summary(){
    const subtotal=data.cart.reduce((a,l)=>a+priceOf(l),0)
    const groups=[...new Set(data.cart.map(l=>menu[l.id].shop))]
    const fees=groups.reduce((a,s)=>a+s.fee,0)
    const off=data.orders.length?0:Math.round(subtotal*.5)
    const total=subtotal+fees-off
    const totals=`<div class="totals"><div class="between">Subtotal<span>${money(subtotal)}</span></div>
    ${off?`<div class="between discount">Primeiro pedido (50%)<span>− ${money(off)}</span></div>`:''}
    ${groups.map(s=>`<div class="between">Entrega · ${s.name}<span>${s.fee?money(s.fee):'Grátis'}</span></div>`).join('')}
    <strong class="between">Total<span>${money(total)}</span></strong></div>`
    return {groups,totals,total,subtotal,fees,off}
}
function cartPage(keep=false){
    if(!count()){openModal('cart','Carrinho',empty('bag','Seu carrinho está vazio','Escolha um prato e toque em + para adicionar.','close','Continuar escolhendo'));return}
    const {groups,totals,total}=summary()
    const sections=groups.map(s=>`<div class="block"><div class="between">${link('store '+s.id,s.name)}<small>${s.time}–${s.time+10} min</small></div>`+
        data.cart.map((l,i)=>{
            const p=menu[l.id]
            if(p.shop!==s)return ''
            return `<div class="line">${photo(p.photo)}<div class="grow"><b>${p.name}</b><small>${money(priceOf(l))}</small><small class="wrap">${notesOf(l)}</small></div>${stepper(l.qty,i)}</div>`
        }).join('')+'</div>').join('')
    openModal('cart','Carrinho ('+count()+')',sections+totals+`<div class="gap cart-actions">${btn('checkout','Revisar pedido <b>'+money(total)+'</b>','primary')}${btn('close','Adicionar mais itens','link center')}</div>`,keep)
}

let paymentRun=null
function stopPayment(){
    if(!paymentRun)return
    clearTimeout(paymentRun.timeout)
    clearInterval(paymentRun.tick)
    paymentRun=null
}
function beginPix(){
    if(!count()||paymentRun||modal!=='checkout')return
    const qr=qrcode(0,'M')
    qr.addData('PEDIU DEMO - SEM VALOR DE PAGAMENTO - '+asHex(crypto.getRandomValues(new Uint8Array(10))))
    qr.make()
    openModal('pix','Pix simulado',`<div class="pix">
        <div class="status-pill">${icon('pix')}Aguardando pagamento</div>
        <strong>${money(summary().total)}</strong>
        <div class="qr-frame">${qr.createSvgTag({cellSize:5,scalable:true,title:'QR Code fictício, sem valor de pagamento'})}</div>
        <p>Confirmação automática em <b id="seconds">5 s</b></p>
        <div class="progress"><div></div></div>
        <small>QR Code de demonstração. Você não precisa escanear nem transferir dinheiro.</small>
        ${btn('cancelPay','Cancelar e voltar','secondary')}
    </div>`)
    const duration=5000
    const run={end:performance.now()+duration}
    paymentRun=run
    run.tick=setInterval(()=>{
        if(paymentRun!==run)return
        $('seconds').textContent=Math.max(1,Math.ceil((run.end-performance.now())/1000))+' s'
    },100)
    run.timeout=setTimeout(()=>{
        if(paymentRun!==run||modal!=='pix')return
        stopPayment()
        submitOrder('Pix')
    },duration)
}
function checkout(){
    const {totals,total}=summary()
    openModal('checkout','Revisar pedido',`<form class="gap review-form">
    <div class="row checkout-address">${icon('map-pin')}<div class="grow"><small>Entregar em</small><p class="wrap">${safe(data.address)}</p></div>${btn('editDelivery','Editar','link')}</div>
    ${payOptions()}
    <details class="cart-preview"><summary>Itens do pedido (${count()})</summary>${data.cart.map(l=>`<p>${l.qty} × ${menu[l.id].name}</p>`).join('')}</details>
    ${totals}<small class="demo-label">Simulação sem cobrança ou entrega real.</small>
    <div class="gap cart-actions"><button class="primary">Confirmar pedido <b>${money(total)}</b></button>${btn('cart','Voltar ao carrinho','link center')}</div></form>`)
    showPayHelp()
}
function submitOrder(pay,cash=0){
    if(!count())return
    const {subtotal,fees,off,total}=summary()
    const order={id:(data.orders[0]?.id||1000)+1,startedAt:Date.now(),date:new Date().toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}),pay,address:data.address,lines:data.cart,total,cash,receipt:{subtotal,fees,off}}
    data.orders.unshift(order)
    data.cart=[]
    draft=cashDraft=''
    save()
    closeModal()
    tab='orders'
    stack=[{page:'orders',y:0}]
    view={page:'track',id:order.id}
    render()
}
sheet.addEventListener('change',e=>{
    if(e.target.name==='extra'&&modal==='detail'){
        pending.extras=Array.from(sheet.querySelectorAll('[name="extra"]:checked')).reduce((mask,el)=>mask|(1<<Number(el.value)),0)
        $('detailActions').innerHTML=detailActions()
    }
    if(e.target.name==='pay'){
        draft=selectedPay()
        showPayHelp()
    }
})
sheet.addEventListener('input',e=>{if(e.target.name==='cash'){
    cashDraft=e.target.value
    $('cashError').textContent=''
}})

function applyFilters(changes){
    closeModal()
    if(view.page==='home')go('search',{...fresh(),...changes})
    else{Object.assign(view,changes,{y:0});render()}
}
function updateQuery(q){
    if(view.page==='home'){
        go('search',{...fresh(),q})
        $('query').focus({preventScroll:true})
        return
    }
    view.q=q
    $('results').innerHTML=results()
    main.scrollTop=0
    applyScroll()
    watchList()
}
main.addEventListener('input',e=>{if(e.target.id==='query')updateQuery(e.target.value)})
main.addEventListener('click',e=>{if(e.target.closest('.search label')&&view.page==='home'){e.preventDefault();updateQuery('')}})
main.addEventListener('keydown',e=>{if(e.target.id==='query'&&e.key==='Enter'){updateQuery(e.target.value);$('query').blur()}})
sheet.addEventListener('submit',e=>{
    e.preventDefault()
    const form=new FormData(e.target)
    if(modal==='filters'){
        applyFilters({free:form.has('free'),fast:form.has('fast'),limit:Number(form.get('limit')),sort:form.get('sort')})
    }else if(modal==='checkout'){
        beginPayment(form.get('pay'))
    }
    else if(modal==='name'||modal==='address'){
        const value=form.get('value').trim()
        if(!value){$('entry').focus();flash('Preencha o campo para salvar.');return}
        data[modal]=value
        save()
        closeModal()
        render(true)
        if(draft)checkout()
        else flash(durable?'Dados atualizados.':'Alterações disponíveis só nesta sessão.')
    }
})
function dismiss(){
    if(modal==='pix'||modal==='paying'){
        if(modal==='pix')draft='Pix'
        stopPayment()
        checkout()
        return
    }
    const reopen=draft&&modal==='address'
    closeModal()
    if(reopen)checkout()
    else draft=''
}
document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&modal)dismiss()
    else if(e.key==='Escape'&&stack.length&&document.activeElement?.id!=='query')back()
})
sheet.addEventListener('scroll',()=>sheet.querySelector('.sheethead')?.classList.toggle('stuck',sheet.scrollTop>5),{passive:true})
document.addEventListener('click',e=>{
    if(e.target===$('layer')){dismiss();return}
    const target=e.target.closest('[data-do]')
    if(!target)return
    $('toast').classList.remove('visible')
    const [act,arg]=target.dataset.do.split(' ')
    const id=Number(arg)
    switch(act){
        case 'register':authPage(true);break
        case 'installNow':requestInstall();break
        case 'showInstall':showInstall();break
        case 'login':authPage();break
        case 'guest':enter(guestKey);break
        case 'logout':leave();break
        case 'cancelPay':dismiss();break
        case 'back':back();break
        case 'close':dismiss();break
        case 'tab':
            closeModal()
            if(view.page===arg&&main.scrollTop>0)main.scrollTo({top:0,behavior:scrollBehavior()})
            else go(arg,{},true)
            break
        case 'cart':draft=cashDraft='';cartPage();break
        case 'address':case 'name':edit(act);break
        case 'editDelivery':draft=selectedPay();edit('address');break
        case 'checkout':checkout();break
        case 'slide':selectOffer(id);break
        case 'jump':backToSearch();break
        case 'offer':openModal('offer','50% no primeiro pedido',`<div class="gap"><p>O desconto entra automaticamente no carrinho e vale para todos os pratos. A entrega é calculada à parte, por loja.</p>${btn('all','Escolher pratos','primary')}</div>`);break
        case 'all':case 'category':closeModal();go('search',{...fresh(),cat:act==='all'?-1:id});break
        case 'select':view.cat=id;view.y=0;render();break
        case 'clear':applyFilters(fresh());break
        case 'reset':applyFilters({...fresh(),q:view.q||'',cat:view.cat??-1});break
        case 'filters':filters();break
        case 'store':
            closeModal()
            if(view.page!=='store'||view.id!==id)go('store',{id})
            break
        case 'detail':details(id);break
        case 'add':addLines([{id,qty:1,note:''}]);break
        case 'remove':changeQty(data.cart.findIndex(line=>line.id===id&&!line.note&&!line.extras),-1);break
        case 'confirmAdd':addLines([{...pending,note:$('note').value.trim()}]);break
        case 'like':{
            const found=data.favorites.indexOf(id)
            if(found<0)data.favorites.unshift(id)
            else data.favorites.splice(found,1)
            save()
            if(view.page==='favorites')render(true)
            else target.outerHTML=like(menu[id])
            break
        }
        case 'plus':case 'minus':{
            const delta=act==='plus'?1:-1
            if(modal==='detail'){
                pending.qty=Math.min(99,Math.max(1,pending.qty+delta))
                $('detailActions').innerHTML=detailActions()
            }else if(modal==='cart'){
                changeQty(id,delta)
                cartPage(true)
            }
            break
        }
        case 'categories':showCategories();break
        case 'track':go('track',{id});break
        case 'replay':
            view.replayAt=Date.now()
            refreshDelivery(true)
            main.scrollTop=0
            break
        case 'rate':{
            const order=data.orders.find(o=>o.id===view.id)
            if(!order||deliveryStage(order).active)break
            order.stars=id
            save()
            $('postDelivery').innerHTML=ratingBlock(order)
            break
        }
        case 'repeat':if(addLines(data.orders[id].lines))cartPage();break
        case 'sources':
            openModal('sources','Fotos e créditos',`<div class="gap"><p>Fotografias do Unsplash. Os links abrem as imagens originais na internet.</p>
            ${Object.entries(sources).map(([k,url])=>`<a href="${safe(url)}" target="_blank" rel="noopener noreferrer" class="line">${photo(k)}${menu.find(p=>p.photo===k)?.name||shops.find(s=>s.cover===k)?.name||'Foto de categoria'}</a>`).join('')}
            <p>Ícones Lucide. Tipografia Plus Jakarta Sans e Outfit.</p></div>`)
            break
    }
})
start()

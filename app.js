(function(){'use strict';
var $=function(i){return document.getElementById(i)},by={};P.forEach(function(p){by[p[0]]=p});var YO={'черный':'чёрный','желтый':'жёлтый','зеленый':'зелёный'};
var fmt=function(n){return String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0₽'};
var pl=function(n,a,b,c){var m=n%10,h=n%100;return m===1&&h!==11?a:m>1&&m<5&&(h<12||h>14)?b:c};
P.forEach(function(p){p[3]=YO[p[3]]||p[3]});var SZ=[104,110,116,122,128,134,140,146,152,158,164],TN={'коричневый':'#EBD9C6','серый':'#F3DDE1','фиолетовый':'#E2DAF0','синий':'#F4E3C4','розовый':'#DCE7EF','бордовый':'#F5D3D8','бежевый':'#D3DFE6','чёрный':'#E9E1D3','голубой':'#F6E4CE','жёлтый':'#D9E5EC','зелёный':'#EFE3D0','хаки':'#F1E6C9'};
var CAT=[['Все вещи','i019',function(){return 1}],['Кардиганы и\u00a0поло','m003',function(p){return /^(Кардиган|Джемпер|Поло)/.test(p[2])}],['Худи и\u00a0костюмы','i004',function(p){return /^(Худи|Костюм)/.test(p[2])}],['Футболки и\u00a0лонгсливы','i003',function(p){return /^(Футболка|Лонгслив)/.test(p[2])}],['Брюки и\u00a0шорты','i007',function(p){return /^(Брюки|Шорты)/.test(p[2])}],['Деним','s006',function(p){return /жинс/.test(p[2])}]];
var get=function(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},put=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
var H=get('is_h',0),C=get('is_c',[]).filter(function(x){return by[x[0]]}),cat=0,all=false,look=0;
var fit=function(p){return H?p[5].filter(function(x){return x>=H-2&&x<=H+7})[0]:0};
var name=function(p){return p[2]+', цвет\u00a0'+p[3]};
/* рост */
$('hs').innerHTML=SZ.map(function(s){return '<button data-h="'+s+'">'+s+'</button>'}).join('')+'<button data-h="0">любой</button>';
$('hsel').innerHTML='<option value="0">любой</option>'+SZ.map(function(s){return '<option value="'+s+'">'+s+' см</option>'}).join('');
function setH(h){H=h;all=false;var g=function(l){return l[3].every(function(x){return !H||fit(by[x])})};if(!g(LK[look]))LK.some(function(l,i){return g(l)&&(look=i,1)});put('is_h',h);draw()}
$('hs').onclick=function(e){if(e.target.dataset.h)setH(+e.target.dataset.h)};$('hsel').onchange=function(){setH(+this.value)};
/* каталог */
$('cats').innerHTML=CAT.map(function(c,i){return '<button data-c="'+i+'"><span>'+c[0]+'</span><img src="img/p_'+c[1]+'.webp" alt=""></button>'}).join('');
$('cats').onclick=function(e){var b=e.target.closest('button');if(b){cat=+b.dataset.c;all=false;draw()}};
var ORD=['m013','i019','s011','m008','i006','s010','m003','i005','m009','s008','i015','m011','s005','i021','m006','i014'];
var LIST=ORD.map(function(x){return by[x]}).concat(P.filter(function(p){return ORD.indexOf(p[0])<0}));
function sizes(p){var f=fit(p);return f?'<button class="go" data-add="'+p[0]+'" data-s="'+f+'">В\u00a0корзину, '+f+'</button>':p[5].map(function(s){return '<button data-add="'+p[0]+'" data-s="'+s+'" aria-label="'+name(p)+', размер '+s+', в корзину">'+s+'</button>'}).join('')}
function draw(){var L=LIST.filter(function(p){return CAT[cat][2](p)&&(!H||fit(p))}),N=all?L.length:8,tot=P.filter(function(p){return !H||fit(p)}).length;
 $('grid').innerHTML=L.slice(0,N).map(function(p){return '<li class="c"><button class="ci" data-p="'+p[0]+'" style="--tn:'+TN[p[3]]+'" aria-label="'+name(p)+', подробнее"><img class="a" src="img/p_'+p[0]+'.webp" alt=""></button><div class="cn"><div><b>'+p[2]+'</b><br><span>'+p[3]+'</span></div><strong>'+fmt(p[4])+'</strong></div><div class="cz">'+sizes(p)+'</div></li>'}).join('')||'<li class="none">На рост '+H+' в этой категории вещей нет. Посмотрите соседнюю.</li>';
 $('more').hidden=L.length<=N;$('more').textContent='Показать ещё '+(L.length-N);
 $('cnt').innerHTML=L.length+' '+pl(L.length,'вещь','вещи','вещей')+(H?' на\u00a0рост '+H+'<button id="rs">Сбросить рост</button>':'');if(H)$('rs').onclick=function(){setH(0)};
 $('cta').textContent=H?'Показать '+tot+' '+pl(tot,'вещь','вещи','вещей')+' на\u00a0рост '+H:'Смотреть все 44\u00a0вещи';$('hsel').value=H;
 document.querySelectorAll('[data-h]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.h===H)});document.querySelectorAll('[data-c]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.c===cat)});drawLook()}
$('more').onclick=function(){all=true;draw()};
/* точки на фото */
[['m008',17,47],['i020',40,59],['m010',58.5,42],['s005',58,72],['m013',79,41],['s002',77,67]].forEach(function(h){var p=by[h[0]],b=document.createElement('button');b.className='hot';b.dataset.p=h[0];b.style.left=h[1]+'%';b.style.top=h[2]+'%';b.setAttribute('aria-label',name(p)+', '+fmt(p[4]));b.innerHTML='<span><b>'+name(p)+'</b>'+fmt(p[4])+'</span>';$('ph').appendChild(b)});
/* образы */
var LK=[['Прогулка под дождём','rain','60% 60%',['m003','s009'],'Девочка с зонтом в бордовом кардигане и джинсовой юбке'],['Двор после школы','bench','30% 50%',['i016','i006','i009'],'Трое детей на скамейке в осеннем дворе'],['Тёплый вечер','night','32% 50%',['m008','m010','s004'],'Дети смеются на веранде вечером']];
$('tabs').innerHTML=LK.map(function(l,i){return '<button data-l="'+i+'">'+l[0]+'</button>'}).join('');
$('tabs').onclick=function(e){if(e.target.dataset.l){look=+e.target.dataset.l;drawLook(1)}};
function drawLook(an){var l=LK[look],I=$('lkimg'),ps=l[3].map(function(x){return by[x]}),ok=ps.filter(function(p){return !H||fit(p)}),sum=ok.reduce(function(a,p){return a+p[4]},0);
 if(I.getAttribute('src')!=='img/'+l[1]+'.webp')I.src='img/'+l[1]+'.webp';I.alt=l[4];I.style.setProperty('--op',l[2]);if(an){I.classList.remove('in');void I.offsetWidth;I.classList.add('in')}
 document.querySelectorAll('[data-l]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.l===look)});
 $('lkl').innerHTML=ps.map(function(p){var f=fit(p),no=H&&!f;return '<li><button data-p="'+p[0]+'"'+(no?' class="no"':'')+'><i style="--tn:'+TN[p[3]]+'"><img src="img/p_'+p[0]+'.webp" alt=""></i><span><b>'+name(p)+'</b><small>'+(no?'нет на рост '+H+', есть '+p[5][0]+'–'+p[5][p[5].length-1]:f?'размер '+f:'размеры '+p[5][0]+'–'+p[5][p[5].length-1])+'</small></span><strong>'+fmt(p[4])+'</strong></button></li>'}).join('');
 $('lksum').innerHTML=ok.length?fmt(sum)+'<small>'+ok.length+' '+pl(ok.length,'вещь','вещи','вещей')+(H?' на рост '+H:'')+'</small>':'<small>На рост '+H+' этого образа нет</small>';$('lkadd').hidden=!ok.length;$('lkadd').textContent=H?'Образ в\u00a0корзину':'Указать рост и\u00a0добавить'}
$('lkadd').onclick=function(){if(!H){toast('Сначала выберите рост');$('hs').scrollIntoView({block:'center'});$('hs').firstElementChild.focus({preventScroll:true});return}LK[look][3].forEach(function(x){var f=fit(by[x]);if(f)add(x,f,1)});bag();openCart()};
/* карточка */
var pick=0;
function openP(id){var p=by[id];pick=fit(p)||0;$('pd').innerHTML='<button class="x" data-x aria-label="Закрыть">×</button><div class="pg"><img src="img/f_'+id+'.webp" alt="'+name(p)+'"><div class="pi"><h2>'+p[2]+'</h2><p>Цвет: '+p[3]+'</p><p class="pr">'+fmt(p[4])+'</p><p>'+(H?(pick?'На рост '+H+' берите '+pick:'На рост '+H+' размера нет'):'Размер равен росту ребёнка в\u00a0сантиметрах')+'</p><div class="cz">'+p[5].map(function(s){return '<button data-k="'+s+'" aria-pressed="'+(s===pick)+'">'+s+'</button>'}).join('')+'</div><a href="https://ismirnova.ru/product/'+p[1]+'">Описание на\u00a0ismirnova.ru</a><button class="btn" data-buy="'+id+'">'+(pick?'В\u00a0корзину, размер '+pick:'Выберите размер')+'</button></div></div>';$('pd').showModal()}
$('pd').onclick=function(e){var t=e.target;if(t===this||t.closest('[data-x]'))return this.close();if(t.dataset.k){pick=+t.dataset.k;this.querySelectorAll('[data-k]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.k===pick)});this.querySelector('[data-buy]').textContent='В\u00a0корзину, размер '+pick}if(t.dataset.buy){if(!pick)return this.querySelector('[data-k]').focus();add(t.dataset.buy,pick);this.close()}};
document.addEventListener('click',function(e){var a=e.target.closest('[data-add]'),p=e.target.closest('[data-p]');if(a)add(a.dataset.add,+a.dataset.s);else if(p)openP(p.dataset.p)});
/* корзина */
function add(id,s,q){var x=C.filter(function(c){return c[0]===id&&c[1]===s})[0];if(x)x[2]++;else C.push([id,s,1]);bag();if(!q)toast(by[id][2]+', размер '+s+': в\u00a0корзине')}
function bag(){put('is_c',C);$('bagn').textContent=C.reduce(function(a,c){return a+c[2]},0);$('bag').classList.remove('pop');void $('bag').offsetWidth;$('bag').classList.add('pop')}
var tt;function toast(s){var t=$('toast');t.textContent=s;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},2200)}
function drawCart(m){var sum=C.reduce(function(a,c){return a+by[c[0]][4]*c[2]},0);$('cart').innerHTML='<button class="x" data-x aria-label="Закрыть">×</button><div class="ct"><h2>Корзина</h2>'+(C.length?'<ul>'+C.map(function(c,i){var p=by[c[0]];return '<li><i style="--tn:'+TN[p[3]]+'"><img src="img/p_'+p[0]+'.webp" alt=""></i><div><b>'+name(p)+'</b><small>размер '+c[1]+'</small><div class="qt"><button data-q="'+i+'" data-d="-1" aria-label="Меньше">−</button><span>'+c[2]+'</span><button data-q="'+i+'" data-d="1" aria-label="Больше">+</button></div></div><strong>'+fmt(p[4]*c[2])+'</strong></li>'}).join('')+'</ul><div class="cf"><p><span>Итого</span><span>'+fmt(sum)+'</span></p><p class="n">Доставка СДЭК от\u00a0335\u00a0₽, самовывоз в\u00a0Пятигорске бесплатно</p><button class="btn" data-o>Оформить заказ</button>'+(m?'<p class="n" role="status">Это концепт, заказ не\u00a0отправлен. На\u00a0рабочем сайте здесь откроется оплата.</p>':'')+'</div>':'<p>Пока пусто. Начните с\u00a0каталога: там 44\u00a0вещи.</p><div class="cf"><button class="btn" data-g>В\u00a0каталог</button></div>')+'</div>'}
function openCart(){drawCart();$('cart').showModal()}
$('bag').onclick=openCart;$('cart').onclick=function(e){var t=e.target;if(t===this||t.closest('[data-x]'))return this.close();if('g' in t.dataset){this.close();$('shop').scrollIntoView()}if('o' in t.dataset)drawCart(1);if(t.dataset.q){var c=C[+t.dataset.q];c[2]+=+t.dataset.d;if(c[2]<1)C.splice(+t.dataset.q,1);bag();drawCart()}};
draw();bag();
})();

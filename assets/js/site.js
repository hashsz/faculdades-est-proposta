/* Comportamentos do site. Sem dependências; funciona abrindo o arquivo direto do computador. */
(function(){
'use strict';
var d=document,html=d.documentElement,calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
var $=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
var lim=function(v,a,b){return Math.min(b,Math.max(a,v))};
var trecho=function(p,a,b){return lim((p-a)/(b-a),0,1)};
var suave=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};

/* cabeçalho */
var topo=$('.topo'),rapido=$('.rapido'),ultimo=scrollY;
function cabeca(){
  var y=scrollY,palco=$('.js-palco .palco'),livre=palco?palco.offsetHeight-innerHeight*.9:60;
  topo.classList.toggle('solido',y>(palco?livre:60));
  if(Math.abs(y-ultimo)>6){topo.classList.toggle('some',y>ultimo&&y>140);ultimo=y}
  if(rapido)rapido.classList.toggle('vem',y>innerHeight*.8&&y+innerHeight<html.scrollHeight-60);
}
addEventListener('scroll',cabeca,{passive:true});
var bm=$('.abre-menu'),gav=$('.gaveta'),estreito=matchMedia('(max-width:1120px)');
function menu(a){html.classList.toggle('menu-aberto',a);bm.setAttribute('aria-expanded',a);bm.textContent=a?'Fechar':'Menu';$$('main,footer').forEach(function(e){e.inert=a})}
bm.addEventListener('click',function(){menu(!html.classList.contains('menu-aberto'))});
estreito.addEventListener('change',function(){menu(false)});
var ja=$('.ja');
d.addEventListener('keydown',function(e){
  if(e.key!=='Escape')return;
  if(ja.open){ja.open=false;$('summary',ja).focus()}
  else if(html.classList.contains('menu-aberto')){menu(false);bm.focus()}
});
d.addEventListener('click',function(e){if(ja.open&&!ja.contains(e.target))ja.open=false});

/* revelações */
if(!calmo&&'IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px'});
  $$('[data-r]').forEach(function(e){io.observe(e)});
}else $$('[data-r]').forEach(function(e){e.classList.add('v')});

/* palco: as barras viram janelas do Prédio H e a foto se abre */
var palco=$('.palco');
if(palco&&!calmo){
  html.classList.add('js-palco');
  var fixo=$('.palco-fixo'),texto=$('.palco-texto'),barras=$$('.barra'),fach=$('.fachada'),fimg=$('img',fach),placa=$('.placa',palco),geo=null,pedido=0,extra=innerWidth<=760?.12:.27;
  function mede(){
    var W=fixo.clientWidth,H=fixo.clientHeight;
    geo={W:W,H:H,b:barras.map(function(b){return{x:b.offsetLeft,w:b.offsetWidth,y:b.offsetTop,i:b.offsetWidth*.5}})};
    extra=W<=760?.12:.27;
  }
  function pinta(){
    pedido=0;
    var p=lim(-palco.getBoundingClientRect().top/(palco.offsetHeight-geo.H),0,1);
    var W=geo.W,H=geo.H,ab=suave(trecho(p,.3,.74)),pts=[];
    geo.b.forEach(function(b,i){
      var e=suave(trecho(p,.02+i*.035,.24+i*.035));
      var y=H-(H-b.y)*e, l=b.x+(W*i/3-b.x)*ab, r=b.x+b.w+(W*(i+1)/3+1-b.x-b.w)*ab, t=y+(0-y)*ab, inc=b.i*(1-ab);
      if(e<=0){t=H;inc=0}
      barras[i].style.visibility=e>=1?'hidden':'';
      pts.push([l,H],[l,t+inc],[r,t],[r,H]);
    });
    fach.style.clipPath='polygon('+pts.map(function(q){return q[0].toFixed(1)+'px '+q[1].toFixed(1)+'px'}).join(',')+')';
    fimg.style.transform='translate3d('+(W*extra*(1-ab)).toFixed(1)+'px,0,0) scale('+(1.06-.06*ab).toFixed(4)+')';
    var s=trecho(p,.1,.36);
    texto.style.transform='translate3d(0,'+(-H*.16*s).toFixed(1)+'px,0)';texto.style.opacity=1-s;texto.style.visibility=s>=1?'hidden':'';
    fach.style.pointerEvents=p>.12?'auto':'none';
    placa.style.transform='translate3d(0,'+(102*(1-suave(trecho(p,.72,.92)))).toFixed(2)+'%,0)';
  }
  function pede(){if(!pedido)pedido=requestAnimationFrame(pinta)}
  mede();pinta();
  addEventListener('scroll',pede,{passive:true});
  addEventListener('resize',function(){mede();pede()});
  addEventListener('load',function(){mede();pede()});
  /* depois da entrada, o texto pertence à rolagem */
  setTimeout(function(){$$(':scope > *',texto).forEach(function(e){e.style.animation='none'})},1300);
}
cabeca();

/* graduações: um quadro só, a foto troca pela barra que sobe */
var quadro=$('.quadro');
if(quadro){
  var fotos=$$('img',quadro),z=1;
  $$('.grau').forEach(function(g,i){
    function vai(){
      var f=fotos[i];if(f.classList.contains('ativa'))return;
      fotos.forEach(function(o){o.classList.remove('antes');if(o.classList.contains('ativa')){o.classList.remove('ativa');o.classList.add('antes')}});
      f.style.zIndex=++z;f.getBoundingClientRect();f.classList.add('ativa');
    }
    g.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')vai()});
    g.addEventListener('focus',vai);
  });
}

/* frase que encontra o curso */
var frase=$('.frase');
if(frase&&window.EST_CURSOS){
  var sel=$$('select',frase),saida=$('.achados'),conta=$('.conta'),linhas=$$('[data-curso]');
  var guarda=function(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}};
  var url=new URLSearchParams(location.search);
  sel.forEach(function(s){var v=url.get(s.name)||(linhas.length?(s.name==='para'?'tudo':''):guarda('est-'+s.name));if(v&&$$('option',s).some(function(o){return o.value===v}))s.value=v});
  function serve(c,q){return (q.para==='tudo'||c.para.indexOf(q.para)>=0)&&(q.tema==='tudo'||c.tema.indexOf(q.tema)>=0)&&(q.modo==='tanto'||c.modo.indexOf(q.modo)>=0)}
  function acha(prim){
    var q={};sel.forEach(function(s){q[s.name]=s.value;if(!prim)guarda('est-'+s.name,s.value)});
    var r=window.EST_CURSOS.filter(function(c){return serve(c,q)});
    var n=r.length;
    if(saida){
      saida.replaceChildren.apply(saida,r.slice(0,3).map(function(c){
        var a=d.createElement('a');a.className='achado';a.href=c.url;
        [['b',c.nome],['span',c.resumo],['em',c.url.indexOf('http')?'Conhecer o curso':'Ver no site atual']].forEach(function(x){var e=d.createElement(x[0]);e.textContent=x[1];a.appendChild(e)});
        return a}));
      conta.innerHTML='';
      if(n){conta.append(n===1?'1 curso combina com a sua frase. ':n+' cursos combinam com a sua frase. ');var l=d.createElement('a');l.href='cursos.html?'+new URLSearchParams(q);l.textContent=n>3?'Ver os '+n:'Ver a lista completa';conta.append(l)}
      else{conta.append('Nenhum curso reúne essas três escolhas hoje. Troque uma delas ou ');var w=d.createElement('a');w.href='https://wa.me/555121111400';w.textContent='pergunte no WhatsApp';conta.append(w,'.')}
    }
    if(linhas.length){
      var muda=function(){
        linhas.forEach(function(li,i){li.hidden=!serve(window.EST_CURSOS[+li.dataset.curso],q)});
        $$('.grupo-c').forEach(function(g){g.hidden=!$$('[data-curso]',g).some(function(l){return !l.hidden})});
        $('.vazio').hidden=n>0;
        $('.quantos').textContent=n===1?'1 curso':n+' cursos';
      };
      if(!prim&&d.startViewTransition&&!calmo)d.startViewTransition(muda);else muda();
    }
  }
  sel.forEach(function(s){s.addEventListener('change',function(){acha(false)})});
  acha(true);
}

/* passeio pelo campus: rolagem nativa, com arraste no mouse */
$$('.trilho').forEach(function(t){
  var sec=t.closest('section'),bs=$$('.setas button',sec),x0=0,s0=0,vel=0,ux=0,ut=0,ativo=false,raf=0;
  function estado(){if(!bs.length)return;bs[0].disabled=t.scrollLeft<8;bs[1].disabled=t.scrollLeft+t.clientWidth>t.scrollWidth-8}
  bs.forEach(function(b,i){b.addEventListener('click',function(){t.scrollBy({left:(i?1:-1)*t.clientWidth*.62,behavior:calmo?'auto':'smooth'})})});
  t.addEventListener('scroll',estado,{passive:true});addEventListener('resize',estado);estado();
  t.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button)return;cancelAnimationFrame(raf);ativo=true;x0=ux=e.clientX;s0=t.scrollLeft;vel=0;ut=e.timeStamp;t.setPointerCapture(e.pointerId);t.classList.add('arrasta')});
  t.addEventListener('pointermove',function(e){if(!ativo)return;t.scrollLeft=s0-(e.clientX-x0);var dt=e.timeStamp-ut;if(dt>0){vel=.7*vel+.3*((e.clientX-ux)/dt);ux=e.clientX;ut=e.timeStamp}});
  function solta(e){
    if(!ativo)return;ativo=false;t.classList.remove('arrasta');
    if(calmo||e.timeStamp-ut>80)return;
    var v=-vel*16;(function anda(){t.scrollLeft+=v;v*=.95;if(Math.abs(v)>.4)raf=requestAnimationFrame(anda)})();
  }
  t.addEventListener('pointerup',solta);t.addEventListener('pointercancel',solta);
  t.addEventListener('wheel',function(){cancelAnimationFrame(raf)},{passive:true});
});

/* comparação antes e depois */
$$('.compara').forEach(function(c){
  var i=$('input',c),n=$('.novo',c),f=$('.fio',c);
  function p(){n.style.clipPath='inset(0 0 0 '+i.value+'%)';f.style.left=i.value+'%'}
  i.addEventListener('input',p);p();
});
})();

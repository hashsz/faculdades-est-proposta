/* Órgão tocável. "Castelo Forte" (Ein feste Burg), melodia de Martim Lutero,
   harmonização de J. S. Bach (coral final da cantata BWV 80). Obra em domínio público.
   Cada item de MUSICA é [tempo, nota, duração, voz]. Nada toca sem um clique. */
(function(){
'use strict';
var MUSICA=[[0,62,0.5,3],[0,66,0.5,2],[0,69,1.0,1],[0,74,1.0,0],[0.5,61,0.5,3],[0.5,64,0.5,2],[1.0,59,1.0,3],[1.0,62,0.5,2],[1.0,69,0.5,1],[1.0,74,1.0,0],[1.5,64,0.5,2],[1.5,67,0.5,1],[2.0,57,0.5,3],[2.0,66,0.5,1],[2.0,66,0.5,2],[2.0,74,1.0,0],[2.5,55,0.5,3],[2.5,64,0.5,1],[2.5,67,0.5,2],[3.0,54,0.5,3],[3.0,62,1.0,1],[3.0,69,0.5,0],[3.0,69,1.0,2],[3.5,55,0.5,3],[3.5,71,0.5,0],[4.0,54,0.5,3],[4.0,64,1.0,1],[4.0,67,1.0,2],[4.0,73,1.0,0],[4.5,52,0.5,3],[5.0,54,1.0,3],[5.0,57,0.5,1],[5.0,66,1.0,2],[5.0,74,0.5,0],[5.5,69,1.0,1],[5.5,73,0.5,0],[6.0,52,1.0,3],[6.0,59,0.5,2],[6.0,71,1.0,0],[6.5,64,0.5,2],[6.5,68,0.5,1],[7.0,45,1.0,3],[7.0,61,1.0,2],[7.0,64,1.0,1],[7.0,69,1.0,0],[8.0,47,1.0,3],[8.0,54,0.5,2],[8.0,71,1.0,1],[8.0,74,1.0,0],[8.5,56,0.5,2],[9.0,49,0.5,3],[9.0,57,1.0,2],[9.0,64,0.5,1],[9.0,73,1.0,0],[9.5,50,0.5,3],[9.5,66,0.5,1],[10.0,52,1.0,3],[10.0,64,0.5,2],[10.0,67,1.0,1],[10.0,71,1.0,0],[10.5,62,0.5,2],[11.0,54,1.0,3],[11.0,61,1.0,2],[11.0,66,0.5,1],[11.0,69,1.0,0],[11.5,64,0.5,1],[12.0,55,0.5,3],[12.0,59,0.5,2],[12.0,62,0.5,1],[12.0,71,0.5,0],[12.5,57,0.5,3],[12.5,61,0.5,1],[12.5,61,0.5,2],[12.5,69,0.5,0],[13.0,59,0.5,3],[13.0,59,1.0,1],[13.0,62,1.0,2],[13.0,67,0.5,0],[13.5,55,0.5,3],[13.5,66,0.5,0],[14.0,57,0.5,2],[14.0,57,0.5,3],[14.0,61,1.0,1],[14.0,64,1.0,0],[14.5,45,0.5,3],[14.5,55,0.5,2],[15.0,50,1.0,3],[15.0,54,1.0,2],[15.0,57,1.0,1],[15.0,62,1.0,0],[16.0,50,0.5,3],[16.0,54,0.5,2],[16.0,62,1.0,0],[16.0,62,1.0,1],[16.5,52,0.5,3],[16.5,55,0.5,2],[17.0,54,1.0,3],[17.0,57,0.5,2],[17.0,61,0.5,1],[17.0,69,1.0,0],[17.5,62,0.5,2],[17.5,66,0.5,1],[18.0,56,1.0,3],[18.0,61,0.5,2],[18.0,64,1.0,1],[18.0,71,1.0,0],[18.5,59,0.5,2],[19.0,57,0.5,3],[19.0,61,1.0,2],[19.0,64,0.5,1],[19.0,69,1.0,0],[19.5,50,0.5,3],[19.5,66,0.5,1],[20.0,52,1.0,3],[20.0,59,1.0,2],[20.0,64,1.0,1],[20.0,68,1.0,0],[21.0,45,2.0,3],[21.0,61,2.0,2],[21.0,64,2.0,1],[21.0,69,2.0,0],[23.0,47,1.0,3],[23.0,54,0.5,2],[23.0,62,1.0,0],[23.0,62,1.0,1],[23.5,55,0.5,2],[24.0,54,1.0,3],[24.0,57,1.0,2],[24.0,62,0.5,1],[24.0,69,1.0,0],[24.5,60,0.5,1],[25.0,55,1.0,3],[25.0,59,0.5,1],[25.0,62,1.0,2],[25.0,71,1.0,0],[25.5,62,0.5,1],[26.0,52,1.0,3],[26.0,64,1.0,2],[26.0,67,1.0,1],[26.0,73,1.0,0],[27.0,50,1.0,3],[27.0,57,1.0,2],[27.0,66,1.0,1],[27.0,74,1.0,0],[28.0,54,1.0,3],[28.0,57,1.0,2],[28.0,66,1.0,1],[28.0,73,1.0,0],[29.0,47,1.0,3],[29.0,57,0.5,2],[29.0,66,1.0,1],[29.0,74,1.0,0],[29.5,56,0.5,2],[30.0,49,1.0,3],[30.0,57,1.0,2],[30.0,64,0.5,1],[30.0,73,1.0,0],[30.5,69,0.5,1],[31.0,50,1.0,3],[31.0,57,1.0,2],[31.0,66,1.0,1],[31.0,71,2.0,0],[32.0,52,1.0,3],[32.0,56,1.0,2],[32.0,64,0.5,1],[32.5,62,0.5,1],[33.0,45,1.0,3],[33.0,52,1.0,2],[33.0,61,1.0,1],[33.0,69,1.0,0],[34.0,52,0.5,3],[34.0,55,0.5,2],[34.0,64,1.0,1],[34.0,71,1.0,0],[34.5,54,0.5,3],[34.5,57,0.5,2],[35.0,55,1.0,3],[35.0,59,0.5,2],[35.0,62,0.5,1],[35.0,71,1.0,0],[35.5,61,0.5,2],[35.5,64,0.5,1],[36.0,50,1.0,3],[36.0,62,0.5,2],[36.0,66,1.0,1],[36.0,69,1.0,0],[36.5,60,0.5,2],[37.0,51,1.0,3],[37.0,59,1.0,2],[37.0,66,1.0,1],[37.0,71,0.5,0],[37.5,69,0.5,0],[38.0,52,1.0,3],[38.0,59,1.0,2],[38.0,66,0.5,1],[38.0,67,1.0,0],[38.5,64,0.5,1],[39.0,47,1.0,3],[39.0,59,1.0,2],[39.0,63,1.0,1],[39.0,66,1.0,0],[40.0,47,1.0,3],[40.0,59,0.5,2],[40.0,66,1.0,1],[40.0,74,1.0,0],[40.5,57,0.5,2],[41.0,52,0.5,3],[41.0,55,0.5,2],[41.0,64,1.0,1],[41.0,73,1.0,0],[41.5,54,0.5,3],[41.5,57,0.5,2],[42.0,55,0.5,3],[42.0,59,1.0,2],[42.0,62,0.5,1],[42.0,71,1.0,0],[42.5,52,0.5,3],[42.5,67,0.5,1],[43.0,49,0.5,3],[43.0,64,0.5,2],[43.0,67,0.5,1],[43.0,69,1.0,0],[43.5,45,0.5,3],[43.5,61,0.5,2],[43.5,66,0.25,1],[43.75,64,0.25,1],[44.0,50,0.5,3],[44.0,62,1.0,2],[44.0,66,1.0,1],[44.0,71,0.5,0],[44.5,49,0.5,3],[44.5,69,0.5,0],[45.0,47,0.5,3],[45.0,62,1.0,2],[45.0,67,0.5,0],[45.0,67,0.5,1],[45.5,43,0.5,3],[45.5,59,0.5,1],[45.5,66,0.5,0],[46.0,45,1.0,3],[46.0,57,0.5,2],[46.0,61,1.0,1],[46.0,64,1.0,0],[46.5,55,0.5,2],[47.0,50,1.0,3],[47.0,54,1.0,2],[47.0,57,1.0,1],[47.0,62,1.0,0]];
var fole=document.querySelector('.fole'),bt=document.querySelector('.toca-hino');
if(!fole)return;
var NOMES=['dó','dó sustenido','ré','ré sustenido','mi','fá','fá sustenido','sol','sol sustenido','lá','lá sustenido','si'];
var FRENTE=[43,45,47,49,50,52,54,55,57,59,61,62,64,66,67,69,71,73,74],FUNDO=[51,56,60,63,68];
var tubos={},ctx=null,saida,onda,soando={},ordem=[],timers=[],tocando=false;

/* a nota mais grave fica no centro e as demais alternam para os lados, como na fachada de um órgão */
var lugares=[];FRENTE.forEach(function(n,i){if(i%2)lugares.unshift(n);else lugares.push(n)});
var N=lugares.length,passo=100/(N+.6);
function altura(n){return 30+66*Math.pow((74-n)/31,1.15)}
function cria(n,x,w,h,fundo){
  var b=document.createElement('button');b.type='button';b.className='tubo'+(fundo?' fundo':'');b.tabIndex=-1;b.dataset.n=n;
  b.setAttribute('aria-label',NOMES[n%12]+' '+(Math.floor(n/12)-1));
  b.style.cssText='left:'+x+'%;width:'+w+'%;height:'+h+'%';
  var i=document.createElement('i');i.style.setProperty('--inc','calc('+(w/2)+'vw)');b.appendChild(i);fole.appendChild(b);tubos[n]=b;return b;
}
FUNDO.forEach(function(n,k){var j=[4,6,9,12,14][k];cria(n,passo*(j+.3)+passo*.72,passo*.56,Math.min(99,altura(43+Math.abs(j-9)*2.6)+9),true)});
lugares.forEach(function(n,i){ordem.push(cria(n,passo*(i+.3)+passo*.09,passo*.82,altura(n),false))});
ordem[Math.floor(N/2)].tabIndex=0;

function liga(){
  if(ctx){if(ctx.state==='suspended')ctx.resume();return}
  var A=window.AudioContext||window.webkitAudioContext;if(!A)return;
  ctx=new A();
  var harm=[0,1,.62,.3,.34,.05,.16,.02,.14,0,.03,0,.05],re=new Float32Array(harm.length),im=new Float32Array(harm);
  onda=ctx.createPeriodicWave(re,im);
  /* reverberação de capela gerada na hora */
  var s=ctx.sampleRate,l=s*2.6|0,buf=ctx.createBuffer(2,l,s);
  for(var c=0;c<2;c++){var q=buf.getChannelData(c),ant=0;for(var i=0;i<l;i++){var t=i/l,r=(Math.random()*2-1)*Math.pow(1-t,3.2);ant+=(r-ant)*(.55-.4*t);q[i]=ant}}
  var conv=ctx.createConvolver();conv.buffer=buf;
  var seco=ctx.createGain(),molhado=ctx.createGain(),comp=ctx.createDynamicsCompressor(),lp=ctx.createBiquadFilter();
  lp.type='lowpass';lp.frequency.value=3600;seco.gain.value=.55;molhado.gain.value=.5;
  saida=ctx.createGain();saida.gain.value=.5;saida.connect(lp);lp.connect(seco);lp.connect(conv);conv.connect(molhado);seco.connect(comp);molhado.connect(comp);comp.connect(ctx.destination);
}
function soa(n,quando,dur,forca){
  if(!ctx)return null;
  var t=quando||ctx.currentTime,g=ctx.createGain(),f=440*Math.pow(2,(n-69)/12),os=[1,2.0].map(function(m,i){
    var o=ctx.createOscillator(),v=ctx.createGain();o.setPeriodicWave(onda);o.frequency.value=f*m;o.detune.value=i?3:-2;v.gain.value=i?.16:1;o.connect(v);v.connect(g);o.start(t);return o});
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(forca||.2,t+.045);g.connect(saida);
  function para(q){g.gain.cancelScheduledValues(q);g.gain.setValueAtTime(forca||.2,q);g.gain.linearRampToValueAtTime(0,q+.12);os.forEach(function(o){o.stop(q+.16)})}
  if(dur)para(t+dur);
  return function(){para(ctx.currentTime)};
}
var luz={};
function acende(n){luz[n]=(luz[n]||0)+1;tubos[n].classList.add('toca')}
function apaga(n){luz[n]=Math.max(0,(luz[n]||0)-1);if(!luz[n])tubos[n].classList.remove('toca')}
function aperta(n){if(soando[n])return;liga();soando[n]=soa(n,0,0,.24)||function(){};acende(n)}
function larga(n){if(!soando[n])return;soando[n]();delete soando[n];apaga(n)}
function largaTudo(){Object.keys(soando).forEach(function(n){larga(+n)})}

/* arrastar passa de um tubo para o outro */
var dedos={};
function sob(e){var b=document.elementFromPoint(e.clientX,e.clientY);b=b&&b.closest('.tubo');return b?+b.dataset.n:null}
fole.addEventListener('pointerdown',function(e){if(e.button)return;var n=sob(e);if(n==null)return;if(e.target.releasePointerCapture&&e.target.hasPointerCapture(e.pointerId))e.target.releasePointerCapture(e.pointerId);dedos[e.pointerId]=n;aperta(n)});
addEventListener('pointermove',function(e){if(!(e.pointerId in dedos))return;var n=sob(e);if(n===dedos[e.pointerId])return;if(dedos[e.pointerId]!=null)larga(dedos[e.pointerId]);dedos[e.pointerId]=n;if(n!=null)aperta(n)});
['pointerup','pointercancel'].forEach(function(k){addEventListener(k,function(e){if(e.pointerId in dedos){if(dedos[e.pointerId]!=null)larga(dedos[e.pointerId]);delete dedos[e.pointerId]}})});
/* teclado: setas andam entre os tubos, Enter ou espaço tocam */
fole.addEventListener('keydown',function(e){
  var i=ordem.indexOf(document.activeElement);if(i<0)return;
  var v={ArrowRight:1,ArrowLeft:-1}[e.key];
  if(v){e.preventDefault();largaTudo();var p=ordem[(i+v+N)%N];ordem[i].tabIndex=-1;p.tabIndex=0;p.focus()}
  else if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();aperta(+ordem[i].dataset.n)}
});
fole.addEventListener('keyup',function(e){if(e.key===' '||e.key==='Enter')largaTudo()});
fole.addEventListener('focusout',largaTudo);
addEventListener('blur',largaTudo);

function fim(){
  timers.forEach(clearTimeout);timers=[];tocando=false;
  Object.keys(luz).forEach(function(n){luz[n]=0;tubos[n].classList.remove('toca')});
  bt.setAttribute('aria-pressed','false');bt.lastChild.textContent='Ouvir Castelo Forte';
}
function para(){fim();if(ctx){var velha=saida;velha.gain.cancelScheduledValues(ctx.currentTime);velha.gain.setTargetAtTime(0,ctx.currentTime,.06);ctx=(function(c){setTimeout(function(){c.close()},900);return null})(ctx)}}
function toca(){
  liga();if(!ctx)return;tocando=true;bt.setAttribute('aria-pressed','true');bt.lastChild.textContent='Parar o hino';
  var bpm=.8,fermatas=[8,16,22,28,34,40],t0=ctx.currentTime+.15;
  function seg(t){var x=0;fermatas.forEach(function(f){if(t>=f)x+=.75});return t*bpm+x*bpm}
  MUSICA.forEach(function(e){
    var a=seg(e[0]),b=seg(e[0]+e[2]-.001)+.001*bpm;if(fermatas.indexOf(e[0]+e[2])>=0)b+=.5*bpm;if(e[0]+e[2]>=48)b+=1.4;
    var dur=Math.max(.12,b-a-.03);soa(e[1],t0+a,dur,e[3]===0?.2:e[3]===3?.19:.13);
    timers.push(setTimeout(function(){acende(e[1])},(a+.15)*1000),setTimeout(function(){apaga(e[1])},(a+.15+dur)*1000));
  });
  timers.push(setTimeout(fim,(seg(48)+2.2)*1000));
}
bt.addEventListener('click',function(){tocando?para():toca()});
document.addEventListener('visibilitychange',function(){if(document.hidden&&tocando)para()});
window.EST_ORGAO={tubos:tubos,tocando:function(){return tocando}};
})();

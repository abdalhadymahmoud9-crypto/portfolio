
(function(){
var boardEl=document.getElementById('pg-board'),startEl=document.getElementById('pg-start'),overEl=document.getElementById('pg-over'),
statusEl=document.getElementById('pg-status'),movesEl=document.getElementById('pg-moves'),
resignBtn=document.getElementById('pg-resign'),newBtn=document.getElementById('pg-new');
if(!boardEl)return;
var meClockEl=document.getElementById('pg-clock-me'),opClockEl=document.getElementById('pg-clock-op'),
timeMeEl=document.getElementById('pg-time-me'),timeOpEl=document.getElementById('pg-time-op');
var G={w:{k:'\u265A',q:'\u265B',r:'\u265C',b:'\u265D',n:'\u265E',p:'\u265F'}};
var game=null,Chess=null,worker=null,engineReady=null,me='w',sel=null,busy=false,over=true,lastMove=null,legal=[],promoEl=null,searchId=0;
var CLOCK_MS=300000,clockW=CLOCK_MS,clockB=CLOCK_MS,clockTimer=null,clockLast=0,clockRun=false;
var FILES='abcdefgh';
var PIECES={"p": "<g transform=\"translate(22.5 23) scale(1.15) translate(-22.5 -23)\"><circle cx=\"22.5\" cy=\"14.8\" r=\"5.2\"/><path d=\"M17.9 20.4h9.2l-1.1 3.4h-7z\"/><path d=\"M19.4 23.8c-1.8 3.2-4 5.4-5.4 7.4-1 1.4-1.4 2.6-1.4 4h19.8c0-1.4-.4-2.6-1.4-4-1.4-2-3.6-4.2-5.4-7.4z\"/><path d=\"M10.6 40.5h23.8c1 0 1.8-.8 1.8-1.8v-1.2c0-1-.8-1.8-1.8-1.8H10.6c-1 0-1.8.8-1.8 1.8v1.2c0 1 .8 1.8 1.8 1.8z\"/></g>", "r": "<g transform=\"translate(22.5 23) scale(1.15) translate(-22.5 -23)\"><path d=\"M11.6 9.8h4.2v3.6h4.2V9.8h5v3.6h4.2V9.8h4.2v8.6H11.6z\"/><rect x=\"11.6\" y=\"18.4\" width=\"22.8\" height=\"3.2\" rx=\"1.1\"/><path d=\"M13.2 21.6h19.6l-1.3 13.6H14.5z\"/><path class=\"l\" d=\"M13.6 32h18.8\"/><path d=\"M10.6 40.5h23.8c1 0 1.8-.8 1.8-1.8v-1.2c0-1-.8-1.8-1.8-1.8H10.6c-1 0-1.8.8-1.8 1.8v1.2c0 1 .8 1.8 1.8 1.8z\"/></g>", "n": "<g transform=\"translate(22.5 23) scale(1.15) translate(-22.5 -23)\"><path d=\"M13.6 35.2c0-5.2 1.3-8.8 3.9-11.6 1.3-1.4 2.4-2.4 2.8-3.6.4-1 .1-2.1-.7-2.9-1.5.3-2.8 1-3.9 1.9l-2.5-1.7c1.1-2.5 2.8-4.2 5.1-5l1.4-4.1 2 1.7 1.8-4.8 2.7 4.6c6.5 1.7 11 7.5 11 15.4v9.5z\"/><path class=\"l\" d=\"M21.2 12.6c4 1.9 7 5.3 8.5 9.7\"/><circle class=\"e\" cx=\"18.6\" cy=\"20\" r=\"1.25\"/><path d=\"M10.6 40.5h23.8c1 0 1.8-.8 1.8-1.8v-1.2c0-1-.8-1.8-1.8-1.8H10.6c-1 0-1.8.8-1.8 1.8v1.2c0 1 .8 1.8 1.8 1.8z\"/></g>", "b": "<g transform=\"translate(22.5 23) scale(1.15) translate(-22.5 -23)\"><circle cx=\"22.5\" cy=\"10\" r=\"2.5\"/><path d=\"M22.5 12.8c5.4 4.2 8.4 9 7 13.2-.6 2.1-2.3 3.2-3 4.8h-8c-.7-1.6-2.4-2.7-3-4.8-1.4-4.2 1.6-9 7-13.2z\"/><path class=\"l\" d=\"M22.5 16.8v5.6\"/><rect x=\"14.2\" y=\"28.4\" width=\"16.6\" height=\"3.4\" rx=\"1.3\"/><path d=\"M10.6 40.5h23.8c1 0 1.8-.8 1.8-1.8v-1.2c0-1-.8-1.8-1.8-1.8H10.6c-1 0-1.8.8-1.8 1.8v1.2c0 1 .8 1.8 1.8 1.8z\"/></g>", "q": "<g transform=\"translate(22.5 23) scale(1.15) translate(-22.5 -23)\"><path d=\"M12.4 24.6c-.5-4.4.2-7.6 2-10.8l3.8 4.8 3.3-7.4 3.3 7.4 3.8-4.8c1.8 3.2 2.5 6.4 2 10.8z\"/><circle cx=\"13.9\" cy=\"12.9\" r=\"2.1\"/><circle cx=\"18.4\" cy=\"10.2\" r=\"2.1\"/><circle cx=\"22.5\" cy=\"9.1\" r=\"2.1\"/><circle cx=\"26.6\" cy=\"10.2\" r=\"2.1\"/><circle cx=\"31.1\" cy=\"12.9\" r=\"2.1\"/><rect x=\"12.4\" y=\"24.6\" width=\"20.2\" height=\"3.3\" rx=\"1.2\"/><path d=\"M13.6 27.9h17.8c.4 2.8.2 5.2-.6 7.3H14.2c-.8-2.1-1-4.5-.6-7.3z\"/><path d=\"M10.6 40.5h23.8c1 0 1.8-.8 1.8-1.8v-1.2c0-1-.8-1.8-1.8-1.8H10.6c-1 0-1.8.8-1.8 1.8v1.2c0 1 .8 1.8 1.8 1.8z\"/></g>", "k": "<g transform=\"translate(22.5 23) scale(1.15) translate(-22.5 -23)\"><path d=\"M12.8 25c-.4-4.2.3-7.4 2-10.6l3.7 4.6 3.1-7.2 3.1 7.2 3.7-4.6c1.7 3.2 2.4 6.4 2 10.6z\"/><circle cx=\"14.4\" cy=\"14\" r=\"2\"/><circle cx=\"18.8\" cy=\"11.4\" r=\"2\"/><circle cx=\"26.2\" cy=\"11.4\" r=\"2\"/><circle cx=\"30.6\" cy=\"14\" r=\"2\"/><circle cx=\"22.5\" cy=\"9.2\" r=\"2.3\"/><rect x=\"12.8\" y=\"25\" width=\"19.4\" height=\"3.2\" rx=\"1.2\"/><path d=\"M13.8 28.2h17.4c.4 2.8.2 5.2-.6 7H14.4c-.8-1.8-1-4.2-.6-7z\"/><path d=\"M10.6 40.5h23.8c1 0 1.8-.8 1.8-1.8v-1.2c0-1-.8-1.8-1.8-1.8H10.6c-1 0-1.8.8-1.8 1.8v1.2c0 1 .8 1.8 1.8 1.8z\"/></g>"};
function glyph(t){return '<svg viewBox="0 0 45 45" aria-hidden="true">'+PIECES[t]+'</svg>'}
function sqName(r,c){return FILES[c]+(8-r)}
function draw(){
  var flip=me==='b',html='',chkSq=null;
  if(game.inCheck()){var t=game.turn();var b=game.board();for(var r=0;r<8;r++)for(var c=0;c<8;c++){var p=b[r][c];if(p&&p.type==='k'&&p.color===t)chkSq=p.square}}
  for(var i=0;i<64;i++){
    var rr=flip?7-Math.floor(i/8):Math.floor(i/8),cc=flip?7-i%8:i%8,n=sqName(rr,cc),p=game.get(n);
    var cls='pg-sq'+((rr+cc)%2?' d':'');
    if(lastMove&&(lastMove.from===n||lastMove.to===n))cls+=' last';
    if(sel===n)cls+=' sel';
    if(chkSq===n)cls+=' chk';
    var mv=legal.filter(function(m){return m.to===n})[0];
    if(mv)cls+=' mv'+(mv.captured?' cap':'');
    var inner='';
    if(i%8===0)inner+='<span class="pg-co r">'+(8-rr)+'</span>';
    if(i>=56)inner+='<span class="pg-co f">'+FILES[cc]+'</span>';
    if(p)inner+='<span class="pg-pc '+p.color+'">'+glyph(p.type)+'</span>';
    html+='<div class="'+cls+'" data-sq="'+n+'" role="button" aria-label="'+n+(p?' '+(p.color==='w'?T('أبيض','white'):T('أسود','black'))+' '+p.type:'')+'">'+inner+'</div>';
  }
  boardEl.innerHTML=html;
}
function setStatus(t,think){statusEl.textContent=t;statusEl.classList.toggle('pg-think',!!think)}
function fmtTime(ms){var t=Math.max(0,Math.ceil(ms/1000)),m=Math.floor(t/60),s=t%60;return (m<10?'0':'')+m+':'+(s<10?'0':'')+s}
function renderClocks(){
  if(!meClockEl)return;
  var mt=me==='w'?clockW:clockB,ot=me==='w'?clockB:clockW;
  timeMeEl.textContent=fmtTime(mt);timeOpEl.textContent=fmtTime(ot);
  var turn=game?game.turn():null,live=!!game&&!over;
  meClockEl.classList.toggle('on',live&&turn===me);
  opClockEl.classList.toggle('on',live&&turn!==me);
  meClockEl.classList.toggle('low',mt<=30000);
  opClockEl.classList.toggle('low',ot<=30000);
}
function stopClock(){clockRun=false;if(clockTimer){clearInterval(clockTimer);clockTimer=null}}
function startClock(){stopClock();clockLast=Date.now();clockRun=true;clockTimer=setInterval(tick,200)}
function tick(){
  if(!clockRun||over||!game)return;
  var now=Date.now(),d=now-clockLast;clockLast=now;
  if(game.turn()==='w'){clockW-=d}else{clockB-=d}
  if(clockW<=0||clockB<=0){clockW=Math.max(0,clockW);clockB=Math.max(0,clockB);renderClocks();stopClock();finish('timeout');return}
  renderClocks();
}
function renderMoves(){
  var h=game.history(),out='';
  for(var i=0;i<h.length;i+=2)out+='<li><span class="n">'+(i/2+1)+'.</span><span class="m">'+h[i]+'</span><span class="m">'+(h[i+1]||'')+'</span></li>';
  movesEl.innerHTML=out;movesEl.scrollTop=movesEl.scrollHeight;
}
function loadEngine(){
  if(engineReady)return engineReady;
  engineReady=new Promise(function(res,rej){
    var w;try{w=new Worker('/js/stockfish-18-lite-single.js#'+encodeURIComponent('https://unpkg.com/stockfish@18.0.8/bin/stockfish-18-lite-single.wasm'))}catch(e){rej(e);return}
    worker=w;var stage=0,t=setTimeout(function(){rej(new Error('timeout'))},90000);
    w.onerror=function(e){clearTimeout(t);rej(e)};
    w.onmessage=function(e){
      var s=typeof e.data==='string'?e.data:'';
      if(stage===0&&s.indexOf('uciok')>=0){stage=1;w.postMessage('setoption name Threads value 1');w.postMessage('setoption name Hash value 64');w.postMessage('isready')}
      else if(stage===1&&s.indexOf('readyok')>=0){stage=2;clearTimeout(t);w.onmessage=onEngine;res()}
    };
    w.postMessage('uci');
  });
  engineReady.catch(function(){engineReady=null;if(worker){worker.terminate();worker=null}});
  return engineReady;
}
function onEngine(e){
  var s=typeof e.data==='string'?e.data:'';
  if(s.indexOf('bestmove')!==0)return;
  if(!busy||over)return;
  var mv=s.split(' ')[1];busy=false;
  if(!mv||mv==='(none)')return;
  var m;try{m=game.move({from:mv.slice(0,2),to:mv.slice(2,4),promotion:mv[4]})}catch(err){m=null}
  if(!m){engineTurn();return}
  lastMove=m;afterMove();
}
function T(ar,en){return (document.documentElement.lang==='en')?en:ar}
var lastEnd=null;
window.__chessRelang=function(){
 try{
  if(lastEnd&&overEl&&!overEl.hidden){renderEnd(lastEnd[0],lastEnd[1],lastEnd[2]);return}
  if(!over&&game){if(busy)setStatus(T('المحرك بيفكر...','The engine is thinking...'),true);else setStatus(game.inCheck()?T('كش! دورك.','Check! Your move.'):T('دورك.','Your move.'));return}
  if(!game)setStatus(T('جاهز لما تكون جاهز.','Ready when you are.'));
 }catch(e){}
};
function engineTurn(){
  busy=true;setStatus(T('المحرك بيفكر...','The engine is thinking...'),true);
  worker.postMessage('position fen '+game.fen());
  worker.postMessage('go movetime 2500');
}
function afterMove(){
  sel=null;legal=[];draw();renderMoves();renderClocks();
  if(game.isGameOver()){finish();return}
  if(game.turn()===me){setStatus(game.inCheck()?T('كش! دورك.','Check! Your move.'):T('دورك.','Your move.'))}
  else engineTurn();
}
function stamp(){
  try{return new Date().toLocaleString(T('ar-EG','en-GB'),{dateStyle:'full',timeStyle:'medium'})}catch(e){return new Date().toString()}
}
function confetti(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var box=document.createElement('div');box.className='pg-confetti';box.setAttribute('aria-hidden','true');
  var cols=['#F5F5F7','#FF8A96','#FF4D5E','#FFD666','#58C48C','#fff'];
  for(var i=0;i<70;i++){
    var p=document.createElement('i');
    p.style.left=(Math.random()*100)+'%';
    p.style.background=cols[i%cols.length];
    p.style.width=(6+Math.random()*7)+'px';p.style.height=(8+Math.random()*10)+'px';
    p.style.animationDuration=(2.4+Math.random()*2.2)+'s';
    p.style.animationDelay=(Math.random()*0.9)+'s';
    p.style.setProperty('--dx',((Math.random()*2-1)*120)+'px');
    p.style.setProperty('--rot',(360+Math.random()*720)+'deg');
    box.appendChild(p);
  }
  document.body.appendChild(box);
  setTimeout(function(){box.remove()},6000);
}
function renderEnd(kind,demo,nMoves){
  lastEnd=[kind,demo,nMoves];
  over=true;busy=false;resignBtn.disabled=true;newBtn.disabled=false;startEl.hidden=true;stopClock();
  var title,body,win=kind==='win'||kind==='timeout-win',extra='';
  if(kind==='resign'){title=T('خسرت هذه الجولة','You lost this round');body=T('استسلمت. جرّب مرة تانية.','You resigned. Try again.')}
  else if(kind==='lose'){title=T('كش مات، المحرك كسب','Checkmate, the engine won');body=T('المحرك بأقصى قوته بيكسب كتير. جرّب مرة تانية.','The engine at full strength wins a lot. Try again.')}
  else if(kind==='draw'){title=T('تعادل','Draw');body=T('انتهت المباراة بالتعادل. الخصم مخصص للفائز فقط، جرّب مرة تانية.','The game ended in a draw. The discount is only for a win, try again.')}
  else if(kind==='timeout-lose'){title=T('خلص وقتك','Your time ran out');body=T('خمس دقايق خلصوا قبل ما تخلص المباراة. جرّب مرة تانية.','Five minutes ran out before the game finished. Try again.')}
  else if(kind==='timeout-win'){title=T('كسبت بالوقت','You won on time');body=T('وقت المحرك خلص قبل ما يخلصك.','The engine ran out of time before it finished you.')}
  else{
    title=T('مبروك، كسبت!','You won!');
    body=T('غلبت Stockfish بأقصى قوته. ليك خصم 25% على خدماتي.','You beat Stockfish at full strength. You get 25% off my services.');
    extra='<p class="pg-proof">'+T('<strong>خد لقطة شاشة (سكرين شوت) لهذه الشاشة</strong> وابعتها لي من قسم التواصل عشان أطبّق الخصم.','<strong>Take a screenshot of this screen</strong> and send it to me from the contact section so I can apply the discount.')+'</p><p class="pg-stamp" dir="auto">'+stamp()+(nMoves?' · '+nMoves+T(' نقلة',' moves'):'')+'</p>';
  }
  var badge=demo?'<p class="pg-demo">'+T('معاينة للتجربة فقط، مش فوز حقيقي','Preview only, not a real win')+'</p>':'';
  overEl.innerHTML=badge+'<h3>'+title+'</h3><p>'+body+'</p>'+extra+(win?'<a class="pg-btn pg-btn-main" href="#contact" style="text-decoration:none;display:inline-flex;align-items:center">'+T('تواصل معي','Contact me')+'</a>':'')+'<button type="button" class="pg-btn'+(win?'':' pg-btn-main')+'" id="pg-again">'+T('لعبة جديدة','New game')+'</button>';
  overEl.hidden=false;
  setStatus(win?T('فزت! الخصم 25% على خدماتي من نصيبك.','You won! The 25% discount on my services is yours.'):title);
  document.getElementById('pg-again').onclick=function(){if(demo)location.href=location.pathname;else reset()};
  if(win)confetti();
}
function finish(why){
  if(why==='resign'){renderEnd('resign');return}
  if(why==='timeout'){var meFlagged=(me==='w'?clockW:clockB)<=0;renderEnd(meFlagged?'timeout-lose':'timeout-win',false,Math.ceil(game.history().length/2));return}
  if(game.isCheckmate()){renderEnd(game.turn()!==me?'win':'lose',false,Math.ceil(game.history().length/2));return}
  renderEnd('draw');
}
function reset(){
  overEl.hidden=true;startEl.hidden=false;over=true;busy=false;sel=null;legal=[];lastMove=null;
  stopClock();clockW=CLOCK_MS;clockB=CLOCK_MS;
  resignBtn.disabled=true;newBtn.disabled=true;
  if(worker)worker.postMessage('stop');
  setStatus(T('جاهز لما تكون جاهز.','Ready when you are.'));movesEl.innerHTML='';
  game=Chess?new Chess():null;if(game){me='w';draw()}renderClocks();
}
function closePromo(){if(promoEl){promoEl.remove();promoEl=null}}
function askPromo(from,to){
  promoEl=document.createElement('div');promoEl.className='pg-promo';
  var row='';['q','r','b','n'].forEach(function(t){row+='<div class="pg-sq'+(t==='q'||t==='b'?'':' d')+'" data-p="'+t+'"><span class="pg-pc '+me+'">'+glyph(t)+'</span></div>'});
  promoEl.innerHTML='<p class="pg-start-t">'+T('ترقية البيدق إلى','Promote the pawn to')+'</p><div class="pg-promo-row" dir="ltr">'+row+'</div>';
  boardEl.parentNode.appendChild(promoEl);
  promoEl.onclick=function(e){var el=e.target.closest('[data-p]');if(!el)return;var p=el.getAttribute('data-p');closePromo();doMove(from,to,p)};
}
function doMove(from,to,promo){
  var m=game.move({from:from,to:to,promotion:promo});
  if(!m)return;lastMove=m;afterMove();
}
boardEl.addEventListener('click',function(e){
  var el=e.target.closest('.pg-sq');if(!el||over||busy||promoEl)return;
  var n=el.getAttribute('data-sq');
  var mv=legal.filter(function(m){return m.to===n});
  if(sel&&mv.length){
    if(mv[0].promotion){askPromo(sel,n)}else doMove(sel,n);
    return;
  }
  var p=game.get(n);
  if(p&&p.color===me&&game.turn()===me){sel=n;legal=game.moves({square:n,verbose:true})}
  else{sel=null;legal=[]}
  draw();
});
function begin(color){
  startEl.hidden=true;me=color;
  setStatus(T('بيتحمّل المحرك لأول مرة (حوالي 7 ميجا)، ممكن ياخد دقيقة...','Loading the engine for the first time (about 7 MB), this may take a minute...'),true);
  loadEngine().then(function(){
    game=new Chess();over=false;lastMove=null;sel=null;legal=[];busy=false;
    worker.postMessage('ucinewgame');
    resignBtn.disabled=false;newBtn.disabled=false;movesEl.innerHTML='';
    draw();
    clockW=CLOCK_MS;clockB=CLOCK_MS;renderClocks();startClock();
    if(me==='w')setStatus(T('أنت بالأبيض. ابدأ.','You are White. Start.'));else engineTurn();
  }).catch(function(){
    startEl.hidden=false;
    setStatus(T('تعذّر تحميل المحرك. اتأكد من الإنترنت وجرّب تاني.','The engine failed to load. Check your connection and try again.'));
  });
}
startEl.addEventListener('click',function(e){var b=e.target.closest('[data-color]');if(!b)return;
  if(Chess){game=game||new Chess();begin(b.getAttribute('data-color'));return}
  setStatus(T('بيتحمّل المحرك لأول مرة (حوالي 7 ميجا)، ممكن ياخد دقيقة...','Loading the engine for the first time (about 7 MB), this may take a minute...'),true);startEl.hidden=true;
  import('/js/chess-rules.js').then(function(m){Chess=m.Chess;begin(b.getAttribute('data-color'))}).catch(function(){startEl.hidden=false;setStatus(T('تعذّر التحميل. جرّب تاني.','Loading failed. Try again.'))});
});
resignBtn.addEventListener('click',function(){if(over)return;if(confirm(T('تستسلم؟','Resign?')))finish('resign')});
newBtn.addEventListener('click',function(){if(!over&&!confirm(T('تبدأ لعبة جديدة وتتخلى عن الحالية؟','Start a new game and abandon the current one?')))return;reset()});
var qd=(location.search.match(/[?&]demo=(win|lose)/)||[])[1];
// empty board preview without loading anything heavy
boardEl.innerHTML='';
var pre=['r','n','b','q','k','b','n','r'],h='';
for(var i=0;i<64;i++){var r=Math.floor(i/8),c=i%8,t=r===0?pre[c]:r===1?'p':r===6?'p':r===7?pre[c]:'',col=r<2?'b':'w';
  h+='<div class="pg-sq'+((r+c)%2?' d':'')+'">'+(t?'<span class="pg-pc '+col+'">'+glyph(t)+'</span>':'')+'</div>'}
boardEl.innerHTML=h;
renderClocks();
if(qd){renderEnd(qd,true,qd==='win'?23:0);var pl=document.getElementById('play');if(pl)setTimeout(function(){pl.scrollIntoView()},300)}
})();

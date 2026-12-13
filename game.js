'use strict';
const $=id=>document.getElementById(id);
const modes={
 pokemon:{label:'포켓몬',question:'어떤 포켓몬일까',bank:globalThis.CARDS,hint:'타입: '},
 ping:{label:'캐치! 티니핑',question:'어떤 티니핑일까',bank:globalThis.PINGS,hint:'이 친구를 나타내는 말: '},
 princess:{label:'애니 친구들',question:'어떤 친구일까',bank:[...globalThis.PRINCESSES,...globalThis.CARTOONS],hint:'나오는 이야기: '}
};
let mode=null,cards=[],N=10;
const decks={};
let firstPingRound=true;
const debutLegends=new Set(["ping-legend-eclipse","ping-legend-diana"]);
const mast=(heading,extra,label='PICTURE QUIZ')=>{
 const sign=document.createElement('span');sign.textContent='?';
 $('headline').replaceChildren(heading,sign);$('subtitle').textContent=extra;$('category').textContent=label;
};
const mix=xs=>{const a=[...xs];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const voice=$('name-voice');
let voiceEnabled=true;
function sayName(item){
 if(!voiceEnabled)return;
 const clip=globalThis.PokeNameClips?.[item.id]||globalThis.PingNameClips?.[item.id]||globalThis.PrincessNameClips?.[item.id]||globalThis.CartoonNameClips?.[item.id]||globalThis.ExtraPokeClips?.[item.id]||globalThis.ExtraCastClips?.[item.id]||globalThis.SeasonPingClips?.[item.id]||globalThis.LegendPingClips?.[item.id];
 if(!clip)return;
 voice.pause();voice.src='data:audio/mpeg;base64,'+clip;
 voice.play().catch(()=>{});
}
$('sound').onclick=()=>{
 voiceEnabled=!voiceEnabled;
 if(!voiceEnabled)voice.pause();
 $('sound').setAttribute('aria-pressed',String(voiceEnabled));
 $('sound').textContent=voiceEnabled?'🔊 소리 켜짐':'🔇 소리 꺼짐';
 if(voiceEnabled&&round?.solved)sayName(round.answer);
};
let seen=[],index=0,score=0,round=null;
function drawFrom(key,pool,n,skip=new Set()){
 const deck=decks[key]||[];
 if(deck.filter(c=>!skip.has(c.id)).length<n){const avoid=new Set([...deck.map(c=>c.id),...skip]);deck.push(...mix(pool.filter(c=>!avoid.has(c.id))));}
 const result=[];
 for(let i=0;i<deck.length&&result.length<n;){if(skip.has(deck[i].id))i++;else result.push(...deck.splice(i,1));}
 decks[key]=deck;
 return result;
}
function draw(){
 if(mode==='ping'){
  const spotlight=cards.filter(c=>c.featured);
  const featured=firstPingRound?spotlight.filter(c=>debutLegends.has(c.id)):drawFrom('ping-featured',spotlight,2);
  if(firstPingRound)decks['ping-featured']=mix(spotlight.filter(c=>!debutLegends.has(c.id)));
  firstPingRound=false;
  const featuredIds=new Set(featured.map(c=>c.id));
  const groups={};
  for(const entry of cards)(groups[entry.season||1]??=[]).push(entry);
  const ids=mix(Object.keys(groups)),counts=Object.fromEntries(ids.map(k=>[k,1]));
  const weighted=ids.flatMap(k=>Array(Math.floor(Math.sqrt(groups[k].length))).fill(k));
  for(let i=ids.length+featured.length;i<N;i++){
   const options=weighted.filter(k=>counts[k]<groups[k].filter(c=>!featuredIds.has(c.id)).length);
   if(!options.length)break;
   const k=options[Math.floor(Math.random()*options.length)];counts[k]++;
  }
  return mix([...featured,...ids.flatMap(k=>drawFrom('ping-season:'+k,groups[k],counts[k],featuredIds))]);
 }
 if(mode!=='princess')return drawFrom(mode,cards,N);
 const cartoons=globalThis.CARTOONS, n=Math.min(5,cartoons.length);
 return mix([...drawFrom('cartoons',cartoons,n),...drawFrom('disney',globalThis.PRINCESSES,N-n)]);
}
function initial(name){
 const letters='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
 return letters[Math.floor((name.charCodeAt(0)-0xac00)/588)]||'';
}
function paintStats(){
 $('score').textContent=score;
 $('progress').textContent=(index+1)+' / '+N;
 $('bar').style.setProperty('--questions',N);
 $('bar').replaceChildren(...Array.from({length:N},(_,i)=>{const node=document.createElement('span');node.className=seen[i]|| (i===index?'hot':'');return node;}));
}
function render(){
 const {answer,options,tried,solved,help}=round;
 $('card-num').textContent=String(index+1).padStart(2,'0');
 $('card').classList.toggle('reveal',solved);
 $('caption').textContent=solved?answer.mark+' '+answer.name:'이름을 맞혀 보세요';
 $('pokemon').alt=solved?answer.name:'이름을 맞힐 캐릭터 그림';
 const img='./art/'+answer.id+'.webp';
 if($('pokemon').getAttribute('src')!==img)$('pokemon').src=img;
 $('hint').hidden=solved||help;
 $('next').hidden=!solved;
 $('next').textContent=index===N-1?'결과 보기':'다음 카드';
 $('choices').replaceChildren(...options.map(item=>{
  const button=document.createElement('button');button.type='button';button.textContent=item.name;
  const isWrong=tried.has(item.id);
  button.className=solved&&item===answer?'yes':isWrong?'no':'';
  button.setAttribute('aria-pressed',String(isWrong||(solved&&item===answer)));
  button.onclick=()=>pick(item);return button;
 }));
 paintStats();
}
function newQuestion(){
 voice.pause();
 const answer=roundDeck[index],pool=mix(cards.filter(c=>c!==answer));
 const same=mode==='ping'?pool.filter(c=>c.season===answer.season).slice(0,2):[];
 const others=[...same,...pool.filter(c=>!same.includes(c))];
 round={answer,options:mix([answer,...others.slice(0,3)]),tried:new Set(),help:false,solved:false};
 $('message').textContent='정답이라고 생각하는 이름을 골라요.';
 render();
 const next=roundDeck[index+1];if(next){const pre=new Image();pre.src='./art/'+next.id+'.webp';}
}
function pick(item){
 if(round.solved||round.tried.has(item.id)){sayName(item);return;}
 if(item!==round.answer){
  round.tried.add(item.id);render();sayName(item);
  $('message').textContent='‘'+item.name+'’ 카드를 골랐어요. 그림을 보고 한 번 더 골라볼까요?';
  $('choices').querySelector('button:not(.no)')?.focus();return;
 }
 round.solved=true;const first=!round.tried.size&&!round.help;
 if(first)score++;
 seen[index]=first?'yes':'retry';render();
 $('message').textContent='맞았어요! 정답은 '+item.name+'!';sayName(item);
 $('next').focus();
}
$('hint').onclick=()=>{
 round.help=true;render();
 const detail=mode==='ping'&&round.answer.season?round.answer.season+'기에 만나는 친구':modes[mode].hint+round.answer.type;
 $('message').textContent='힌트: '+detail+' · 첫 글자 초성은 '+initial(round.answer.name)+'!';
 $('choices').querySelector('button:not(.no)')?.focus();
};
$('next').onclick=()=>{
 if(!round.solved)return;
 if(index===N-1){
  $('final-score').textContent='힌트 없이 첫 시도에 '+score+'개를 맞혔어요. (총 '+N+'문제)';
  $('play').hidden=true;$('summary').hidden=false;$('replay').focus();return;
 }
 index++;newQuestion();$('choices').querySelector('button')?.focus();
};
let roundDeck;
function start(which){
 if(!Object.hasOwn(modes,which))return;
 voice.pause();
 mode=which; const current=modes[mode];cards=current.bank;N=Math.min(10,cards.length);
 roundDeck=draw();index=score=0;seen=[];
 document.body.dataset.mode=which;
 mast(current.question,'카드의 그림을 보고 이름을 골라 보세요.',current.label);
 $('menu').hidden=true;$('summary').hidden=true;$('play').hidden=false;newQuestion();
 $('headline').focus();
}
function showMain(){
 voice.pause();round=null;mode=null;delete document.body.dataset.mode;
 mast('무슨 퀴즈를 할까','좋아하는 친구를 고르고, 카드 속 이름을 맞혀 보세요.');
 $('play').hidden=true;$('summary').hidden=true;$('menu').hidden=false;
 $('headline').focus();
}
$('home').onclick=showMain;
$('choose-mode').onclick=showMain;
$('start-pokemon').onclick=()=>start('pokemon');
$('start-ping').onclick=()=>start('ping');
$('start-princess').onclick=()=>start('princess');
$('replay').onclick=()=>start(mode);


for(const [key,id] of [['pokemon','start-pokemon'],['ping','start-ping'],['princess','start-princess']]){
 const note=$(id).querySelector('small');
 note.textContent=modes[key].bank.length+'장 · '+(key==='princess'?'디즈니와 만화 친구들':'퀴즈 시작');
}

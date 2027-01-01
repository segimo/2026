// 그림 퀴즈: 다섯 가지 놀이. 문제를 더하려면 CROPS(돋보기)와 STORY(숨은 이야기)에 줄을 추가합니다.
// CROPS: [작품 번호, 가로 위치, 세로 위치] 위치는 0에서 1 사이
const CROPS=[[4,.63,.45],[5,.57,.33],[9,.37,.9],[10,.49,.68],[11,.7,.82],[12,.37,.28],[23,.33,.18],[32,.26,.6],[33,.77,.3],[35,.72,.67],[43,.83,.46],[45,.35,.42],[58,.51,.36],[59,.58,.6],[60,.77,.3],[61,.55,.1],[64,.22,.16],[65,.2,.72],[77,.55,.25],[78,.5,.58],[79,.5,.6]];
// STORY: [작품 번호, 질문, 정답, 오답, 오답, 오답, 풀이]
const STORY=[
[21,'발로통은 이 알프스 풍경을 어디에서 그렸을까요?','프랑스 바닷가','알프스 산장','제네바 호숫가','빈의 작업실','바닷가 도시 옹플뢰르에서 그린, 머릿속의 알프스입니다.'],
[35,'이 그림 오른쪽에는 원래 책 읽는 여인이 있었습니다. 어떻게 사라졌을까요?','화가가 톱으로 잘라 냈다','도둑이 칼로 오려 갔다','불에 타 버렸다','물감으로 덮어 지웠다','벨티는 나무판을 톱으로 잘라 그 부분을 다른 그림으로 만들었습니다.'],
[15,'모네는 안개 낀 이 다리를 어디에서 보고 그렸을까요?','호텔 방','강 위의 배','다리 옆 카페','기차 안','런던 사보이 호텔 방에서 안개의 변화를 지켜보며 그렸습니다.'],
[39,'다리를 꼬고 선 이 신사의 직업은 무엇일까요?','미술관 관장','은행가','배우','의사','쿤스트하우스 취리히를 1909년부터 1950년까지 이끈 첫 관장입니다.'],
[10,'싸우러 온 두 편의 병사들이 둘러앉아 함께 먹은 것은 무엇일까요?','우유 수프','치즈 퐁뒤','감자 구이','양고기 스튜','한쪽이 우유를, 다른 쪽이 빵을 냈다고 전합니다. 싸움은 평화 조약으로 끝났습니다.'],
[52,'호들러의 이 숲에는 빈에서 가까이 지낸 어느 화가의 영향이 보입니다. 누구일까요?','클림트','고흐','르누아르','고갱','클림트의 풍경화처럼 돌과 잎이 무늬가 되어 화면을 채웁니다.'],
[64,'이 작품은 처음에 어떤 물건이었던 것으로 보일까요?','병풍 같은 가리개','옷장 문','무대 커튼','창문 덧문','뒤에 작가가 스스로 세 폭의 그림으로 바꾸었습니다.'],
[37,'여인이 들여다보는 샘 안쪽 그늘에는 무엇이 숨어 있을까요?','용을 닮은 짐승','황금 사과','잠든 아이','커다란 물고기','짐승이 그늘 속에 몸을 감고 있습니다. 그림을 열어 찾아보세요.'],
[43,'키르히너는 1935년 이 그림을 미술관에 직접 기증했습니다. 왜 그랬을까요?','미술관의 25주년을 축하하려고','친구의 결혼을 축하하려고','전시 입장료를 대신하려고','자기 생일을 기념하려고','그림 왼쪽 아래에 축하의 글도 써넣었습니다.'],
[45,'숲속에 낙타가 있습니다. 마케는 어디에서 낙타의 인상을 얻었을까요?','튀니지 여행','고향의 서커스','베를린의 동물원','어린이 그림책','1914년 봄, 파울 클레와 함께 튀니지를 여행했습니다.'],
[2,'이 빙하 그림은 원래 누구의 주문으로 그려졌을까요?','비단 제조업자','프랑스 국왕','알프스의 수도원','산악 안내인 모임','취리히의 비단 제조업자가 정원 홀을 꾸미려고 주문했습니다.'],
[61,'광대의 눈 밑에는 무엇이 그려져 있을까요?','붉은 눈물','노란 별','검은 나비','푸른 꽃','웃는 듯한 얼굴에 눈물 한 방울이 맺혀 있습니다.'],
[25,'그림 속 소녀 마고는 마티스와 어떤 사이일까요?','딸','여동생','제자','이웃집 아이','마고는 딸 마르그리트의 애칭입니다.'],
[34,'뵈클린은 어느 옛 그림에서 이 작품의 영감을 얻었을까요?','보티첼리의 〈봄〉','다빈치의 〈모나리자〉','라파엘로의 〈아테네 학당〉','미켈란젤로의 〈천지창조〉','봄을 사람의 모습으로 그리는 것은 뵈클린이 즐겨 다룬 주제입니다.'],
[77,'파에톤은 무엇을 하다가 하늘에서 떨어지고 있을까요?','태양 마차를 몰다가','밀랍 날개로 날다가','별을 따려다가','독수리를 타고 가다가','태양신의 아들임을 증명하려다 고삐를 놓쳤습니다. 밀랍 날개는 이카로스의 이야기입니다.'],
[79,'젊은 조각가 알베르토가 빚고 있는 얼굴은 누구일까요?','어머니','아버지','여동생','스승','어머니 안네타입니다. 이 장면을 그린 사람은 아버지 조반니입니다.'],
[54,'세잔의 이런 그림은 뒷날 어떤 미술로 이어졌을까요?','입체주의','낭만주의','바로크','로코코','자연을 덩어리와 면으로 다시 쌓은 생각이 입체주의로 이어졌습니다.'],
[53,'가운데 여인을 둘러싼 남자들은 왜 얼굴을 가리고 돌아설까요?','진실을 마주하기 싫어서','햇빛이 너무 눈부셔서','춤을 추는 중이라서','바람이 세게 불어서','제목이 〈진실〉입니다. 여인은 진실이고, 남자들은 진실을 피해 달아납니다.'],
[58,'그림 왼쪽 아래에 적힌 3-20은 무슨 뜻일까요?','그림을 그린 달과 해','그림의 가격','악보의 쪽수','화가의 생일','1920년 3월에 그렸다는 뜻입니다.'],
[49,'이 산봉우리 그림에서 산을 이루는 색은 거의 한 가지입니다. 무엇일까요?','파랑','초록','보라','갈색','그림을 열어 확인해 보세요. 진한 선 몇 줄만으로 거리가 생깁니다.']
];
function startQuiz(el){
 const KINDS={zoom:['그림 돋보기','그림의 작은 부분만 보고 작품을 맞힙니다.',15],who:['누구의 작품일까','그림을 보고 작가를 고릅니다.',5],old:['어느 쪽이 먼저일까','두 작품 가운데 먼저 만들어진 것을 고릅니다.',5],story:['숨은 이야기','그림에 얽힌 뜻밖의 이야기를 맞힙니다.',5],pair:['그림 짝 맞추기','카드를 뒤집어 같은 그림 여섯 쌍을 찾습니다.',0]};
 const have=WORKS.filter(w=>!w.noimg),by=n=>have.find(w=>w.n===n),year=w=>+w.y.slice(0,4),pic=w=>`img/${String(w.n).padStart(2,'0')}.jpg`,thumb=w=>`img/t${String(w.n).padStart(2,'0')}.jpg`;
 const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 const load=k=>{try{return+localStorage.getItem('quiz-'+k)||0}catch{return 0}},save=(k,v)=>{try{localStorage.setItem('quiz-'+k,v)}catch{}};
 let kind='',qs=[],at=0,score=0;
 const focus=()=>{const h=el.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true});scrollTo(0,0)};
 const best=k=>{const b=load(k);return b?(k==='pair'?`최고 기록 ${b}번 만에 완성`:`최고 기록 ${b}점`):''};
 function menu(go){kind='';el.innerHTML=`<h1>그림 퀴즈</h1><p class="sub">한 번에 다섯 문제씩, 문제는 할 때마다 바뀝니다.</p><div class="kinds">${Object.entries(KINDS).map(([k,[t,d]])=>`<button data-k="${k}"><strong>${t}</strong><span>${d}</span>${best(k)?`<small>${best(k)}</small>`:''}</button>`).join('')}</div>`;if(go)focus()}
 const pick=(list,f)=>mix(list).slice(0,5).map(f);
 function make(k){
  if(k==='zoom')return pick(CROPS.filter(c=>by(c[0])),c=>{const w=by(c[0]);return{w,c,lv:0,opts:mix([w,...mix(have.filter(x=>x!==w&&x.a!==w.a)).slice(0,3)]).map(x=>({t:`${x.t}<small>${x.a}</small>`,ok:x===w})),why:w.look}});
  if(k==='who'){const seen=new Set,one=mix(have).filter(w=>!seen.has(w.a)&&seen.add(w.a));return one.slice(0,5).map(w=>({w,opts:mix([w.a,...mix([...seen].filter(a=>a!==w.a)).slice(0,3)]).map(a=>({t:a,ok:a===w.a})),why:w.know}))}
  if(k==='old'){const used=new Set,out=[];for(const a of mix(have.filter(w=>w.n!==23))){if(out.length===5)break;if(used.has(a))continue;const b=mix(have).find(x=>x.n!==23&&x!==a&&!used.has(x)&&Math.abs(year(x)-year(a))>=12);if(!b)continue;used.add(a).add(b);const w=year(a)<year(b)?a:b;out.push({w,duo:[a,b]})}return out}
  return pick(STORY.filter(s=>by(s[0])),s=>({w:by(s[0]),ask:s[1],opts:mix(s.slice(2,6).map((t,i)=>({t,ok:!i}))),why:s[6]}))}
 function crop(q){const im=el.querySelector('.lens img'),f=()=>{const W=im.naturalWidth,H=im.naturalHeight;if(!W)return;const side=[.28,.5,.82][q.lv]*Math.min(W,H),lim=(c,L)=>Math.max(0,Math.min(L-side,c*L-side/2));im.style.cssText=`width:${W/side*100}%;left:${-lim(q.c[1],W)/side*100}%;top:${-lim(q.c[2],H)/side*100}%`};im.complete?f():im.onload=f}
 function ask(){const q=qs[at],ttl={zoom:'어느 작품의 한 부분일까요?',who:'누구의 작품일까요?',old:'어느 쪽이 먼저 만들어졌을까요?',story:q.ask}[kind];
  const top=kind==='zoom'?`<div class="lens"><img src="${pic(q.w)}" alt="그림의 한 부분"></div><p class="tip"><button id="wide" class="line">조금 더 넓게 보기</button><span id="pts"></span></p>`:kind==='old'?'':`<div class="shot"><img src="${pic(q.w)}" alt="${q.w.t}"></div>${kind==='who'?`<p class="tt">${q.w.t}</p>`:''}`;
  el.innerHTML=`<p class="step">${KINDS[kind][0]} <b>${at+1} / ${qs.length}</b></p><h1>${ttl}</h1>${top}<div class="${kind==='old'?'duo':'opts'}">${kind==='old'?q.duo.map((w,i)=>`<button data-i="${i}"><img src="${pic(w)}" alt=""><strong>${w.t}</strong><small>${w.a}</small></button>`).join(''):q.opts.map((o,i)=>`<button data-i="${i}">${o.t}</button>`).join('')}</div><div id="res" role="status"></div><p class="quit"><button id="menu">다른 퀴즈 고르기</button></p>`;
  if(kind==='zoom'){crop(q);points(q)}focus()}
 const points=q=>{el.querySelector('#pts').textContent=`지금 맞히면 ${3-q.lv}점`;el.querySelector('#wide').hidden=q.lv===2};
 function answer(i){const q=qs[at];if(q.done)return;q.done=1;const good=j=>kind==='old'?q.duo[j]===q.w:q.opts[j].ok,ok=good(i);if(ok)score+=kind==='zoom'?3-q.lv:1;
  el.querySelectorAll('[data-i]').forEach((b,j)=>{b.disabled=true;if(good(j)){b.classList.add('ok');b.insertAdjacentHTML('beforeend','<em>정답</em>')}else if(j===i){b.classList.add('no-ok');b.insertAdjacentHTML('beforeend','<em>고른 답</em>')}if(kind==='old')b.querySelector('small').textContent+=`, ${q.duo[j].y}`});
  if(kind==='zoom'){el.querySelector('.lens').className='shot';el.querySelector('.shot img').style.cssText='';el.querySelector('.tip').remove()}
  const old=kind==='old'?(o=>`${Math.abs(year(q.duo[0])-year(q.duo[1]))}년쯤 차이가 납니다. 먼저 나온 작품은 〈${q.w.t}〉입니다.`)():q.why;
  el.querySelector('#res').innerHTML=`<p class="mark">${ok?'맞았습니다!':'아쉬워요.'}</p>${kind==='zoom'?`<p class="tt">${q.w.t}, ${q.w.a}</p>`:''}<p>${old}</p><div class="acts"><button id="next" class="fill">${at+1<qs.length?'다음 문제':'결과 보기'}</button><a class="line" href="#work-${q.w.n}">작품 보기</a></div>`;
  const n=el.querySelector('#next');n.focus({preventScroll:true});el.querySelector('#res').scrollIntoView({block:'nearest'});}
 function end(text,sub,isBest){el.innerHTML=`<p class="step">${KINDS[kind][0]}</p><h1>${text}</h1><p class="sub">${sub}${isBest?' 새로운 최고 기록입니다!':''}</p><div class="acts"><button id="again" class="fill">한 번 더</button><button id="menu" class="line">다른 퀴즈 고르기</button></div>`;focus()}
 function finish(){const full=KINDS[kind][2],b=score>load(kind),r=score/full;if(b)save(kind,score);end(`${full}점 만점에 ${score}점`,r===1?'완벽합니다. 도슨트를 맡으셔도 되겠어요.':r>=.6?'훌륭합니다. 전시장에서 반가운 그림이 많겠어요.':'괜찮습니다. 작품을 둘러보고 다시 하면 점수가 쑥 오릅니다.',b)}
 let cards=[],open=[],turns=0,wait=0;
 function pairs(){const six=mix(have).slice(0,6);cards=mix([...six,...six]).map(w=>({w,up:0,won:0}));open=[];turns=0;wait=0;
  el.innerHTML=`<p class="step">${KINDS.pair[0]}</p><h1>같은 그림을 찾아보세요</h1><div class="deck">${cards.map((c,i)=>`<button data-c="${i}" aria-label="카드 ${i+1}, 뒤집지 않음"></button>`).join('')}</div><p id="say" role="status">카드를 두 장씩 뒤집으세요.</p><div class="acts"><button id="menu" class="line">다른 퀴즈 고르기</button></div>`;focus()}
 const paint=i=>{const c=cards[i],b=el.querySelector(`[data-c="${i}"]`);if(!b)return;const on=c.up||c.won;b.className=c.won?'won':on?'up':'';b.innerHTML=on?`<img src="${thumb(c.w)}" alt="">`:'';b.setAttribute('aria-label',`카드 ${i+1}, `+(on?c.w.t:'뒤집지 않음'))};
 function flip(i){if(wait||cards[i].up||cards[i].won)return;cards[i].up=1;open.push(i);paint(i);if(open.length<2)return;turns++;const[a,b]=open,say=el.querySelector('#say'),set=cards;open=[];
  if(cards[a].w===cards[b].w){cards[a].won=cards[b].won=1;paint(a);paint(b);const w=cards[a].w;say.innerHTML=`찾았습니다! <b>${w.t}</b>, ${w.a}`;
   if(cards.every(c=>c.won)){wait=1;setTimeout(()=>{if(cards!==set||kind!=='pair')return;const o=load('pair'),nb=!o||turns<o;if(nb)save('pair',turns);end(`${turns}번 만에 완성했습니다`,'여섯 쌍을 모두 찾았습니다.',nb)},1400)}}
  else{wait=1;say.textContent=`${turns}번 뒤집었습니다. 그림의 자리를 기억해 두세요.`;setTimeout(()=>{if(cards!==set)return;cards[a].up=cards[b].up=0;paint(a);paint(b);wait=0},1300)}}
 function play(k){kind=k;if(k==='pair')return pairs();qs=make(k);at=score=0;ask()}
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k)play(b.dataset.k);else if(b.dataset.i)answer(+b.dataset.i);else if(b.dataset.c)flip(+b.dataset.c);else if(b.id==='wide'){const q=qs[at];q.lv++;crop(q);points(q)}else if(b.id==='next'){++at<qs.length?ask():finish()}else if(b.id==='again')play(kind);else if(b.id==='menu')menu(1)};
 menu();return menu}

/* 첫 화면 포스터: 열 때마다 분위기(그림·문구·색·장식·음악)가 한 세트로 무작위로 바뀜 (최근 것은 피함) */
(()=>{const A=document.title.startsWith('아가톡'),pick=$('pick'),R=a=>a[Math.floor(Math.random()*a.length)];
 /* 위, 아래, 언덕 셋, 버튼·제목 */
 const T={pink:['#ffd6e3','#fff1ee','#f8b9cf','#fbd0ae','#d2c4f3','#c93a72'],blue:['#c9dcfb','#eef4ff','#a3c1f2','#bfd3fa','#cfc6f5','#3466bd'],sky:['#c8eefb','#effbff','#9bd8ef','#bdeadb','#c6d9f8','#14728f'],
  white:['#ffffff','#fffaf6','#fbe4ea','#fdf0dc','#e6eefa','#7a5646'],mint:['#cdf3e1','#f1fdf7','#a2ddc2','#d4edb0','#b9e2ee','#1f7a56'],lavender:['#e2d7fb','#f8f4ff','#c9b7f2','#f6c9dd','#bfd3fa','#6f50b8'],lemon:['#fff0bd','#fffbea','#fbd98a','#fbc8a8','#cfe8b8','#9a5a0c'],
  peach:['#ffe0c7','#fff6ec','#ffc7a1','#ffe1a6','#f9c7d3','#b04f18'],aqua:['#c3f2ef','#effcfb','#94dcd8','#bfe6fb','#fbe9b6','#0f746d'],night:['#cbcdf6','#f4f0ff','#b4b3ec','#cbc5f5','#f3cbe3','#574cad']};
 const M={hello:{c:["sky", "lemon", "white", "pink"],d:'·',m:["sunny", "hop"],t:["응애, 통역 들어갑니다", "옹알이도 대화예요", "울음에도 뜻이 있어요", "꺄르르, 접수 완료!", "엄마 아빠, 나 여기!"],s:[["안아줘!", "까꿍!", "안녕!"],["꺄르르", "반가워!", "여기 봐!"]]},
  play:{c:["mint", "lemon"],d:'⭐',m:["hop", "skip"],t:["딸랑딸랑, 신난다!", "오늘도 놀 준비 완료", "한 번만 더 흔들래요", "장난감은 못 참지"],s:[["딸랑!", "흔들흔들", "놀자!"],["짤랑짤랑", "신나요!", "또 할래"]]},
  snack:{c:["peach", "lemon"],d:'🍼',m:["snack", "hop"],t:["떡뻥 하나면 행복해요", "냠냠, 집중하는 중", "맘마 시간은 칼같이!", "볼이 빵빵해졌어요"],s:[["냠냠", "맘마!", "바삭!"],["오물오물", "더 줘요", "맛있어!"]]},
  bath:{c:["aqua", "sky"],d:'●',m:["splash", "sunny"],t:["첨벙첨벙, 목욕 시간", "오리 친구도 같이!", "뽀송해질 준비 완료", "물장구는 내가 최고"],s:[["첨벙!", "오리다!", "시원해!"],["뽀글뽀글", "거품이다", "꽥꽥!"]]},
  music:{c:["lavender", "mint"],d:'♪',m:["star", "skip"],t:["모빌 콘서트 시작!", "내 맘대로 부르는 노래", "반짝반짝, 눈이 커져요", "음악이 들려요"],s:[["오~?", "랄라", "우와!"],["반짝!", "라라라", "잡을래!"]]},
  tummy:{c:["lemon", "sky"],d:'🌼',m:["march", "hop"],t:["영차, 고개 들었어요", "배밀이 선수 입장!", "오늘은 터미타임", "세상이 새로워 보여요"],s:[["영차!", "으쌰", "나 봐요!"],["번쩍!", "힘내자", "앞으로!"]]},
  sleep:{c:["night", "lavender"],d:'★',m:["cloud", "star"],t:["쉿, 꿈나라 출장 중", "꿈에서 또 만나요", "자는 모습은 천사예요", "조금만 더 잘래요"],s:[["코~", "쿨쿨", "새근새근"],["코오~", "꿈꾸는 중", "쉿!"]]},
  rest:{c:["white", "peach"],d:'✨',m:["march", "sunny"],t:["앉아 있는 것도 실력", "오늘의 자리는 여기!", "사장님 포즈 완성", "푹신푹신, 좋아요"],s:[["에헴", "편안~", "앉았다!"],["푹신!", "좋아좋아", "여유~"]]},
  roll:{c:["pink", "white"],d:'♥',m:["heart", "cloud"],t:["김밥처럼 돌돌 말았어요", "포근함 한 줄 주세요", "세상에서 제일 따뜻해요", "돌돌 말려 행복해요"],s:[["포근~", "돌돌", "따끈따끈"],["쏘옥", "말랑", "포근포근"]]},
  yes:{c:["mint", "pink"],d:'·',m:["party", "drive"],t:["네에~ 부르셨어요?", "만세! 기분 최고예요", "대답은 내가 제일 빨라", "오늘도 힘차게 만세!"],s:[["네에~", "만세!", "여기요!"],["네네!", "만만세!", "저요!"]]}},PS=['boy','girl'];
 const F=['#ff9fb8','#ffd37a','#8fd8c0','#9cc4f5','#c9b1f3'],w=document.createElement('div');w.id='pst';w.setAttribute('aria-hidden','true');
 let fl='';for(let r=0;r<2;r++)for(let i=0;i<13;i++){const x=i*34-6+r*16,y=10+r*17+Math.sin((i+r*.5)/12*3.14)*26;fl+=`<path d="M${x} ${y}h24l-12 23z" fill="${F[(i+r*2)%5]}" opacity=".9"/>`}
 const cf='<div class="dc"></div><u class="mn"></u>';
 w.innerHTML=cf+'<b class="cl" style="left:-24px;top:17%"></b><b class="cl" style="right:-30px;top:27%;scale:1.2"></b><b class="cl" style="left:6%;top:45%;scale:.7"></b>'
  +`<svg class="fl" viewBox="0 0 430 80">${fl}<path d="M-5 9Q215 63 435 9M-5 26Q215 80 435 26" fill="none" stroke="#fff" stroke-width="3"/></svg>`
  +`<svg class="rb" viewBox="0 0 200 200">${F.map((c,i)=>`<circle cx="60" cy="150" r="${120-i*13}" fill="none" stroke="${c}" stroke-width="13" opacity=".5"/>`).join('')}</svg>`
  +'<svg class="hl" viewBox="0 0 400 200" preserveAspectRatio="none"><path d="M0 60Q50 10 110 45T230 45T400 35V200H0z" fill="var(--h1)"/><path d="M0 95Q70 130 150 90T300 90T400 80V200H0z" fill="var(--h2)"/><path d="M0 150Q60 110 130 140T270 140T400 130V200H0z" fill="var(--h3)"/></svg>';
 document.body.prepend(w);
 const st=document.createElement('style');st.textContent='#pst .dc i{width:auto;height:auto;border-radius:0;opacity:.8;font:normal 18px/1 Jua,sans-serif}#pst .dc i.c{width:11px;height:5px;border-radius:3px}#pst .dc i.b{border-radius:50%;background:#ffffffb8!important;box-shadow:inset 0 0 0 2px #fff}#pst .mn{display:none;position:absolute;right:16%;top:13%;width:64px;height:64px;border-radius:50%;box-shadow:inset -16px -6px 0 0 #ffe9a3;transform:rotate(-20deg)}#pst[data-m=sleep] .mn{display:block}#pst[data-m=sleep] .rb,body.in #pst .mn,body.in #pst .dc{display:none}@media(max-width:640px){#pst .mn{right:7%;top:17%;width:48px;height:48px}}@media(prefers-reduced-motion:no-preference){#pst .dc i{animation:dcf 5s ease-in-out infinite alternate}@keyframes dcf{to{translate:0 -14px;rotate:14deg}}#pick .pch.pp{animation:ppp .5s cubic-bezier(.2,1.5,.5,1)}@keyframes ppp{0%{transform:scale(.7);opacity:0}}}';document.head.append(st);
 const deco=d=>{const D=[...d],o=w.querySelector('.dc');o.textContent='';for(let i=0;i<16;i++){const e=document.createElement('i'),ch=D[i%D.length],c=F[i%5],y=(i*53+14)%72;let x=(i*37+5)%97;if(y>16&&y<48)x=x<50?x*.3:97-(97-x)*.3;/* 글씨 자리는 비움 */e.style.cssText=`left:${x}%;top:${y}%;animation-delay:${-i*.7}s;`;
   if(d==='·'){e.className='c';e.style.background=i%3?c:'#fff';e.style.transform=`rotate(${i*40}deg)`}else if(d==='●'){const z=9+i*7%20;e.className='b';e.style.width=e.style.height=z+'px'}else{e.textContent=ch;e.style.color=c;e.style.fontSize=13+i*5%12+'px'}o.append(e)}};
 const G=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch{return d}},S=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
 const fit=()=>{const h=$('pstT');h.style.fontSize='';const m=Math.min(innerWidth-24,700);if(h.scrollWidth>m||h.getBoundingClientRect().width>m)h.style.fontSize=parseFloat(getComputedStyle(h).fontSize)*m/Math.max(h.scrollWidth,h.getBoundingClientRect().width)*.98+'px'};
 let at=0;const paint=(force,want)=>{if(!force&&Date.now()-at<1500)return;at=Date.now();
  const past=G('pst_past','').split(',').filter(Boolean),hr=new Date().getHours();let ks=Object.keys(M).filter(x=>!past.includes(x));if((hr>=21||hr<6)&&ks.includes('sleep'))ks.push('sleep','sleep');
  const k=want||R(ks),m=M[k],lc=G('pst_last',''),cs=m.c.filter(x=>x!==lc),cn=R(cs.length?cs:m.c),c=T[cn],s=document.body.style;S('pst_past',[k,...past].slice(0,A?5:6).join());S('pst_last',cn);
  document.body.dataset.pst=cn;w.dataset.m=k;['--p1','--p2','--h1','--h2','--h3','--pa'].forEach((n,i)=>s.setProperty(n,c[i]));
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',c[0]);deco(m.d);
  const lt=G('pst_t',''),tt=m.t.filter(x=>x!==lt),t=R(tt);S('pst_t',t);$('pstT').textContent=t;fit();document.fonts?.ready.then(fit);
  pick.querySelectorAll('.say').forEach((e,i)=>e.textContent=R(m.s[i]));
  pick.querySelectorAll('.pch').forEach((e,i)=>{const u=k==='hello'?`img/poster_${PS[i]}.webp`:`img/mood/${k}_${PS[i]}.webp`,n=new Image;e.dataset.u=u;n.onload=()=>{if(e.dataset.u!==u)return;e.src=u;e.classList.remove('pp');void e.offsetWidth;e.classList.add('pp')};n.src=u});
  window.BGM?.mood(m.m)};
 $('dice')?.addEventListener('click',()=>paint(1));$('pstT').addEventListener('click',()=>paint(1));addEventListener('resize',fit);window.PST=k=>paint(1,k);
 /* 안쪽 화면: 같은 배경을 아이별 색으로 */
 const PC={boy:'sky',girl:'pink'},on=()=>{document.body.classList.toggle('in',pick.hidden);if(!pick.hidden)return paint();const c=T[PC[document.body.dataset.pet]];if(!c)return;at=0;['--p1','--p2','--h1','--h2','--h3','--pa'].forEach((n,i)=>document.body.style.setProperty(n,c[i]));document.querySelector('meta[name=theme-color]')?.setAttribute('content',c[0])};
 const _en=enter;enter=function(p){_en(p);on()};
 paint();let was=pick.hidden;new MutationObserver(()=>{if(was!==pick.hidden){was=pick.hidden;on()}}).observe(pick,{attributes:true,attributeFilter:['hidden']})})();

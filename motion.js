const one=q=>document.querySelector(q),all=q=>Array.from(document.querySelectorAll(q)),motion=matchMedia('(prefers-reduced-motion:no-preference)')
const data=[['Jumlah struk',395,349],['Rata-rata per struk',33390,31911],['Laba kotor',2258060,1868040]]
let current=-1
function show(i){
 if(i===current)return
 current=i
 let [title,a,b]=data[i]
 one('.chartTitle').textContent=title
 all('.row').forEach((r,j)=>{let v=j?b:a;r.querySelector('b').textContent=(i?'Rp':'')+v.toLocaleString('id-ID');r.querySelector('i').style.width=100*v/Math.max(a,b)+'%'})
 all('.tabs button').forEach((e,j)=>e.setAttribute('aria-pressed',i===j))
}
const beats=all('.beats article')
let manual=false
all('.tabs button').forEach((e,i)=>e.onclick=()=>{manual=true;show(i);const article=beats[i];const top=innerWidth<=800?one('.chart').offsetHeight+94:Math.max(80,(innerHeight-article.offsetHeight)/2);window.scrollBy({top:article.getBoundingClientRect().top-top,behavior:'instant'});requestAnimationFrame(()=>requestAnimationFrame(()=>manual=false))})
const hero=one('.hero'),chart=one('.chart')
let queued=false
function refresh(){
 queued=false
 const y=-hero.getBoundingClientRect().top
 if(motion.matches&&y<hero.offsetHeight){let progress=Math.max(0,y/hero.offsetHeight);hero.style.setProperty('--turn',progress*10+'deg');hero.style.setProperty('--dy',progress*(innerWidth<=800?-25:45)+'px');hero.style.setProperty('--drift',-progress*100+'px')}
 if(!manual){let target=innerWidth<=800?Math.max(innerHeight*.7,chart.offsetHeight+145):innerHeight*.54;let active=0;beats.forEach((e,i)=>{if(e.getBoundingClientRect().top<=target)active=i});show(active)}
}
function queue(){if(!queued){queued=true;requestAnimationFrame(refresh)}}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);refresh()
if(motion.matches&&'IntersectionObserver'in window){
 const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');obs.unobserve(e.target)}}),{threshold:.06})
 all('.reveal,.beats article,.plan,.screens,.end').forEach(e=>{e.classList.add('reveal','waiting');obs.observe(e)})
}
const shot=one('.screens img')
all('.options button').forEach(e=>e.onclick=()=>{all('.options button').forEach(t=>t.setAttribute('aria-pressed',t===e));shot.src=e.dataset.img+'.png';shot.alt=e.firstChild.textContent;shot.classList.remove('swap');void shot.offsetWidth;shot.classList.add('swap')})


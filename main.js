const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const rail=$('.rail'), cards=all('.card'), events=all('.events button'), popup=$('#player'), video=$('video')
const step=()=>cards[1].offsetLeft-cards[0].offsetLeft
function position(){
 let i=Math.round(rail.scrollLeft/step()),n=Math.max(1,Math.round(rail.clientWidth/step()))
 $('#prev').disabled=rail.scrollLeft<2
 $('#next').disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2
 $('#count').textContent=String(i+1).padStart(2,'0')+' – '+String(Math.min(10,i+n)).padStart(2,'0')+' / 10'
}
rail.onscroll=position
window.onresize=position
position()
for(const [i,key] of [[1,'next'],[-1,'prev']])$('#'+key).onclick=()=>rail.scrollBy({left:i*step(),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
const pdf=$('.report').href
events.forEach((el,i)=>el.onclick=()=>{
 events.forEach(b=>b.setAttribute('aria-pressed',b===el))
 $('.clock strong').textContent=el.querySelector('time').textContent
 $('#hand').style.transform='rotate('+(-125+250*[0,46,92,263][i]/263)+'deg)'
 $('.reading small').textContent='0'+(i+1)+' / 04'
 $('.reading h3').textContent=el.querySelector('span').textContent
 $('.reading p').textContent=el.dataset.line
 $('.reading a').textContent='BEA · p. '+el.dataset.page
 $('.reading a').href=pdf+'#page='+(Number(el.dataset.page)+2)
})
$('#play').onclick=()=>{popup.showModal();video.play().catch(()=>{})}
popup.onclose=()=>video.pause()
popup.onclick=e=>{if(e.target===popup)popup.close()}
const menu=$('.menu'),nav=$('nav')
function toggle(on){menu.setAttribute('aria-expanded',on);nav.classList.toggle('open',on);menu.textContent=on?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function mark(){
 let items=all('nav a'),active=items.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.35).pop()||items[0]
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)active=items.at(-1)
 items.forEach(a=>a.classList.toggle('active',a===active))
}
window.addEventListener('scroll',mark);mark()
function jump(){if(['#images','#music'].includes(location.hash))$(location.hash).open=true}
jump();window.addEventListener('hashchange',jump)
if(Date.now()<Date.parse('2026-12-20T18:00:00Z')){
 all('.full').forEach(a=>{a.textContent='Full film · 20 Dec 2026, 18:00 UTC ↗';a.href='https://www.youtube.com/@DisasterByDegrees'})
 const info=document.createElement('dialog');info.innerHTML='<form method="dialog"><strong>Film chapter</strong><button aria-label="Close">×</button></form><img style="width:100%;max-height:48vh;object-fit:cover" alt=""><h3></h3><p>Chapter links open on YouTube from 20 December 2026 at 18:00 UTC.</p><a class="full" href="#timeline">Explore the flight timeline ↓</a>'
 document.body.append(info)
 info.querySelector('a').onclick=()=>info.close()
 cards.forEach(card=>{
  card.setAttribute('aria-label','Preview chapter '+card.lastChild.textContent)
  card.onclick=e=>{e.preventDefault();info.querySelector('img').src=card.querySelector('img').src;info.querySelector('h3').textContent=card.querySelector('time').textContent+' / '+card.lastChild.textContent;info.showModal()}
 })
}

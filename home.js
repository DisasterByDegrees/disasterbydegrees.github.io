const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const scenes=all('#scenes img'), keys=all('.switch button:not(#motion)'), motion=$('#motion'), reduce=matchMedia('(prefers-reduced-motion:reduce)')
let index=0, timer, running=!reduce.matches
function choose(n){
 index=n
 scenes.forEach((img,i)=>{img.classList.toggle('on',i===n);keys[i].setAttribute('aria-pressed',String(i===n))})
 $('.caption').innerHTML='<em>0'+(n+1)+'</em> / 04 &nbsp; · &nbsp; '+['In orbit','Deep ocean','Energy','In flight'][n]
}
function cycle(){
 clearInterval(timer)
 motion.textContent=running?'Ⅱ':'▶'
 motion.setAttribute('aria-label',running?'Pause slideshow':'Play slideshow')
 if(running&&!document.hidden)timer=setInterval(()=>choose((index+1)%4),8500)
}
motion.onclick=()=>{running=!running;cycle()}
keys.forEach((b,i)=>b.onclick=()=>{running=false;cycle();choose(i)})
document.addEventListener('visibilitychange',cycle)
reduce.onchange=()=>{running=!reduce.matches;cycle()}
cycle()
const menu=$('.menu'),nav=$('nav')
function toggle(open){menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰';nav.classList.toggle('open',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
const info=[
 ['We follow the last minutes of a flight or a voyage. Each recorded time gives us a way to check what happened, what the crew could see and which questions remain open.','Air France 447 →','af447.html'],
 ['How much pressure can a body withstand? How long can it go without oxygen? We explore what changes inside us as conditions become extreme.','Explore ocean pressure ↓','#explore'],
 ['What would a coastal city look like if the water never receded? We build scenarios around real events and explain the assumptions that take us beyond the evidence.','How we tell these stories ↓','#about'],
 ['A fault in one part of a system can change what happens everywhere else. Follow the sequence of events to see how a failure spreads and where it could have stopped.','Explore the AF447 timeline →','af447.html#timeline']]
const dialog=$('#detail')
all('.posters button').forEach((button,i)=>button.onclick=()=>{
 const [p,link,url]=info[i]
 $('#detail small').textContent='Series / 0'+(i+1)
 $('#detail h2').textContent=button.querySelector('strong').textContent
 $('#detail p').textContent=p
 $('#detail a').href=url
 $('#detail a').textContent=link
 dialog.showModal()
})
$('#detail a').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
const slider=$('#depth')
for(let i=0;i<=50;i++){
 let tick=document.createElementNS('http://www.w3.org/2000/svg','path')
 tick.setAttribute('transform','rotate('+(i*5-125)+' 120 120)')
 tick.setAttribute('stroke',i%5?'#98aab9':'white')
 tick.setAttribute('stroke-width','2')
 tick.setAttribute('d','M120 15v'+(i%5?7:16))
 $('#ticks').append(tick)
}
slider.oninput=()=>{
 const m=Number(slider.value)
 $('#level').textContent=m.toLocaleString('en-US')+' m'
 $('#pressure').textContent=(1+m/10.06).toFixed(1)
 $('#needle').setAttribute('transform','rotate('+(-125+m/4)+' 120 120)')
 slider.setAttribute('aria-valuetext',m+' metres')
}
slider.oninput()
function highlight(){
 const links=all('#nav a')
 const active=scrollY+innerHeight>=document.documentElement.scrollHeight-1 ? links.at(-1) : links.filter(link=>$(link.hash).getBoundingClientRect().top<=innerHeight*.28).pop()||links[0]
 links.forEach(link=>link.classList.toggle('active',link===active))
}
window.addEventListener('scroll',highlight,{passive:true})
highlight()
window.addEventListener('hashchange',()=>{
 if(['#images','#music','#sources','#timeline','#chapters','#film','#af447'].includes(location.hash))location.replace('af447.html'+location.hash)
})

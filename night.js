const signal=document.querySelector('.signal')
function light(on){
 $('home').classList.toggle('off',!on)
 signal.setAttribute('aria-pressed',String(on))
 signal.querySelector('span').textContent=on?'●  Signal online':'○  Signal offline'
}
signal.onclick=()=>light(signal.getAttribute('aria-pressed')!=='true')
const cards=[...document.querySelectorAll('article')]
const groups={'All':cards,'Web':[cards[0],cards[1],cards[3],cards[5]],'Python & AI':[cards[2],cards[4]],'Interactive':[cards[1],cards[5]]}
for(const [name,group] of Object.entries(groups)){
 const b=document.createElement('button')
 b.textContent=name
 b.setAttribute('aria-pressed',String(name==='All'))
 b.onclick=()=>{for(const el of b.parentElement.children)el.setAttribute('aria-pressed',String(el===b));cards.forEach(c=>c.hidden=!group.includes(c))}
 document.querySelector('.filters').append(b)
}
const quick=$('quick')
for(const a of nav.children){let link=a.cloneNode(true);link.className='';link.textContent+=' ↗';link.onclick=()=>quick.close();quick.querySelector('div').append(link)}
$('jump').onclick=()=>quick.showModal()
document.addEventListener('keydown',e=>{if(e.key==='/'&&!document.querySelector('dialog[open]')&&!e.ctrlKey&&!e.metaKey){e.preventDefault();quick.showModal()}})

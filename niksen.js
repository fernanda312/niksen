function enc(){try{return JSON.parse(localStorage.niksen_enc||'[]')}catch(e){return[]}}
function guardarEnc(a){localStorage.niksen_enc=JSON.stringify(a);let n=a.reduce((s,i)=>s+i.qty,0);let c=document.getElementById('encCount');if(c)c.textContent=n>0?' ('+n+')':'';}
function adicionar(id,tam){let a=enc();let k=id+'|'+(tam||'');let f=a.find(i=>i.key===k);if(f)f.qty++;else a.push({key:k,id:id,tam:tam||'',qty:1});guardarEnc(a);let m=document.getElementById('addMsg');if(m)m.textContent='Adicionado à encomenda.';}
document.addEventListener('DOMContentLoaded',function(){
 guardarEnc(enc());
 // product cards in order correspond to window.produtos order; essenciais + buttons are last 11
 let cards=[...document.querySelectorAll('button.group')];
 cards.forEach(function(b,i){let p=(window.produtos||[])[i];if(!p)return;b.addEventListener('click',function(){location.href='produto.html?id='+encodeURIComponent(p.id);});let s=b.querySelector('span.absolute.inset-x-0');if(s)s.textContent='Ver peça';});
 let plus=[...document.querySelectorAll('li button')];
 let ess=(window.produtos||[]).slice(-11);
 plus.forEach(function(b,i){let p=ess[i];if(!p)return;b.title='Adicionar à encomenda';b.addEventListener('click',function(){adicionar(p.id,'');b.textContent='✓';setTimeout(()=>b.textContent='+',1200);});});
});

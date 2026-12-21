(function(){
var D=window.NATIVE_INDEX, rows=D.natives, q=document.getElementById('q'), ns=document.getElementById('ns'),
 ft=document.getElementById('f-tested'), fd=document.getElementById('f-desc'), fn=document.getElementById('f-never'),
 fh=document.getElementById('f-hide-never'), out=document.getElementById('results'), count=document.getElementById('count'),
 spaces=document.getElementById('spaces'), more=document.getElementById('more'), shown=200;
D.namespaces.forEach(function(n){var o=document.createElement('option');o.value=n;o.textContent=n;ns.appendChild(o);});
var hay=rows.map(function(r){var h=r[1].toLowerCase(),d=r[2].toLowerCase();
 return (r[0]+' '+r[3]+' '+h+' '+h.slice(2)+' '+d+' '+d.slice(2)).toLowerCase();});
function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function state(){var p=new URLSearchParams(location.hash.slice(1));q.value=p.get('q')||'';ns.value=p.get('ns')||'';
 ft.checked=p.has('tested');fd.checked=p.has('described');fn.checked=p.has('never');fh.checked=p.has('hidenever');}
function save(){var p=new URLSearchParams();if(q.value)p.set('q',q.value);if(ns.value)p.set('ns',ns.value);
 if(ft.checked)p.set('tested','');if(fd.checked)p.set('described','');if(fn.checked)p.set('never','');
 if(fh.checked)p.set('hidenever','');var s=p.toString();history.replaceState(null,'',s?'#'+s:location.pathname);}
function run(){
 var words=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean), space=ns.value, res=[];
 var any=words.length||space||ft.checked||fd.checked||fn.checked||fh.checked;
 spaces.style.display=any?'none':'';
 for(var i=0;i<rows.length;i++){var r=rows[i],f=r[4];
  if(space&&r[0].split('::')[0]!==space)continue;
  if(ft.checked&&!(f&1))continue; if(fd.checked&&!(f&2))continue; if(fn.checked&&!(f&4))continue; if(fh.checked&&(f&4))continue;
  var ok=true;for(var w=0;w<words.length;w++){if(hay[i].indexOf(words[w])<0){ok=false;break;}}
  if(!ok)continue;
  var score=0;if(words.length){var nm=r[0].toLowerCase(),bare=nm.split('::')[1],j=words.join('_');
   if(bare===j||nm===j||r[1].toLowerCase()===j)score=3;else if(bare.indexOf(j)===0)score=2;else if(nm.indexOf(j)>=0)score=1;}
  res.push([score,i]);}
 res.sort(function(a,b){return b[0]-a[0]||a[1]-b[1];});
 count.textContent=any?(res.length.toLocaleString()+' of '+rows.length.toLocaleString()+' natives'):(rows.length.toLocaleString()+' natives');
 var html=[];if(any){for(var k=0;k<Math.min(res.length,shown);k++){var r=rows[res[k][1]],f=r[4],p=r[0].split('::');
  html.push('<div class="row"><a href="'+r[5]+'"><span class="ns">'+esc(p[0])+'::</span><b>'+esc(p[1])+'</b></a> '+
   (f&4?'<span class="badge bad">DO NOT CALL</span>':'')+(f&1?'<span class="badge ok">tested</span>':'')+
   (f&2?'<span class="badge desc">described</span>':'')+(f&8&&!(f&4)?'<span class="badge warn">pitfalls</span>':'')+
   ' <span class="hash">'+esc(r[1])+'</span>'+(r[6]?'<div class="small muted">'+esc(r[6])+'</div>':'')+'</div>');}}
 out.innerHTML=html.join('');more.style.display=(any&&res.length>shown)?'':'none';save();}
var t;function later(){clearTimeout(t);shown=200;t=setTimeout(run,80);}
q.addEventListener('input',later);[ns,ft,fd,fn,fh].forEach(function(e){e.addEventListener('change',function(){shown=200;run();});});
more.addEventListener('click',function(){shown+=500;run();});
window.addEventListener('hashchange',function(){state();run();});
state();run();q.focus();
})();

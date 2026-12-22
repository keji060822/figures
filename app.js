'use strict';
const $=id=>document.getElementById(id);
const types=['全部图型','系统架构','流程与算法','折线与特性曲线','柱状与条形图','散点与相关性','分布与占比','热力与等高图','时序与波形','电路与逻辑','器件与工艺','版图与芯片实物','原理与概念','多面板对比'];
const storageKey='ycke-figures-v1',size=24;
let saved=new Set(),onlySaved=false,category=0,page=1,items=[],list=[],index=0,local=new Map(),timer;
try{saved=new Set(JSON.parse(localStorage.getItem(storageKey)||'[]'))}catch{}
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const message=t=>{const box=$('toast');($('detail').open?$('detail'):document.body).append(box);box.textContent=t;box.hidden=false;clearTimeout(timer);timer=setTimeout(()=>box.hidden=true,1900)};
function filter(){
 const terms=$('search').value.toLowerCase().trim().split(/\s+/);
 const match=items.filter(a=>(!onlySaved||saved.has(a.no))&&(!$('venue').value||a.v===$('venue').value)&&(!$('year').value||a.y===$('year').value)&&(!$('tone').value||a.tones.includes($('tone').value))&&terms.every(w=>a.search.includes(w)));
 const nums=types.map(()=>0);nums[0]=match.length;match.forEach(a=>nums[a.type]++);
 $('types').innerHTML=types.map((t,i)=>'<button data-cat="'+i+'" aria-pressed="'+(category===i)+'" class="'+(category===i?'on':'')+'">'+t+'<span>'+nums[i]+'</span></button>').join('');
 list=match.filter(a=>!category||a.type===category);
 if($('sort').value==='year')list.sort((a,b)=>b.y-a.y);
 if($('sort').value==='no')list.sort((a,b)=>a.no-b.no);
 page=1;render();
}
const preview=a=>local.has(a.no)?'<img alt="本地原图 '+a.no+'" loading="lazy" src="'+local.get(a.no)+'">':example(a);
function render(){
 const count=Math.ceil(list.length/size);page=Math.min(Math.max(1,page),count||1);
 $('amount').textContent=saved.size;$('saved').className=onlySaved?'yes':'';
 $('saved').setAttribute('aria-pressed',onlySaved);
 $('empty').hidden=!!list.length;
 $('count').textContent=(onlySaved?'我的收藏 · ':'')+types[category]+'　'+list.length.toLocaleString()+' 项';
 const start=(page-1)*size;
 $('grid').innerHTML=list.slice(start,start+size).map((a,i)=>
 '<article><button class="open" data-open="'+(i+start)+'"><span class="meta">'+esc(a.v)+' · '+a.y+'<span class="kind">'+types[a.type]+'</span></span><span class="art">'+preview(a)+'</span><span class="strip">'+a.pal.map(c=>'<i style="background:'+c+'"></i>').join('')+'</span><span class="paper">'+esc(a.title)+'</span><span class="code">#'+a.no+' · Fig. '+a.n+'<em>'+(local.has(a.no)?'本地原图':'配色示例')+' ↗</em></span></button><button data-like="'+a.no+'" aria-label="收藏 '+a.no+'" class="heart '+(saved.has(a.no)?'yes':'')+'" aria-pressed="'+saved.has(a.no)+'">'+(saved.has(a.no)?'♥':'♡')+'</button></article>').join('');
 let pg='';for(let i=1;i<=count;i++)if(i===1||i===count||Math.abs(i-page)<=1)pg+='<button class="'+(i===page?'on':'')+'" data-page="'+i+'">'+i+'</button>';else if(Math.abs(i-page)===2)pg+='…';
 $('pager').innerHTML=count>1?'<button data-page="'+(page-1)+'" '+(page===1?'disabled':'')+'>上一页</button>'+pg+'<button data-page="'+(page+1)+'" '+(page===count?'disabled':'')+'>下一页</button>':'';
}
function toggle(no){
 if(saved.has(no))saved.delete(no);else saved.add(no);
 try{localStorage.setItem(storageKey,JSON.stringify([...saved]))}catch{message('收藏仅在当前页面有效')}
 if($('detail').open){$('like').textContent=saved.has(no)?'♥ 已收藏':'♡ 收藏';return}
 const p=page;filter();page=p;render();
}
async function copy(value){
 try{await navigator.clipboard.writeText(value);message('已复制到剪贴板')}
 catch{window.prompt('请复制以下内容',value)}
}
function show(i){
 if(i<0||i>=list.length)return;index=i;const a=list[i],real=local.has(a.no);
 const source=a.doi?'https://doi.org/'+encodeURI(a.doi).replaceAll('#','%23'):'https://scholar.google.com/scholar?q='+encodeURIComponent(a.title);
 $('panel').innerHTML='<div class="head"><span>'+esc(a.v)+' '+a.y+'　/　Fig. '+a.n+'　/　'+types[a.type]+'</span><button id="like">'+(saved.has(a.no)?'♥ 已收藏':'♡ 收藏')+'</button></div><div class="art '+(real?'real':'')+'">'+preview(a)+'</div><p>'+(real?'原图来自你选择的本地文件夹':'原创配色示例 · 图形和数据仅供演示，论文原图请查阅来源')+'</p><div class="swatches">'+a.pal.map(c=>'<button data-color="'+c+'"><i style="background:'+c+'"></i>'+c+'</button>').join('')+'</div><h2>'+esc(a.title)+'</h2><p>'+[a.author,a.topic,'#'+a.no].filter(Boolean).map(esc).join('　·　')+'</p><div class="links"><a href="https://vault.ycke.cn/#'+a.no+'">登录查看此图 ↗</a><a href="'+esc(source)+'" target="_blank" rel="noopener noreferrer">'+(a.doi?'查看论文 DOI':'检索论文题名')+' ↗</a><button id="allcolors" class="light">复制全部色值</button>'+(real?'':'<button class="light" id="download">下载示例 SVG</button>')+'</div>';
 $('back').disabled=i===0;$('forward').disabled=i+1===list.length;
 $('like').onclick=()=>toggle(a.no);$('allcolors').onclick=()=>copy(a.pal.join(' '));
 if(!real)$('download').onclick=()=>{
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([example(a)],{type:'image/svg+xml'}));
 link.download='YCKE-palette-demo-'+a.no+'.svg';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),20000)};
 if(!$('detail').open)$('detail').showModal();$('detail').scrollTop=0;
}
function reset(){category=0;onlySaved=false;['year','venue','tone','sort','search'].forEach(id=>$(id).value='');filter()}
function setLocal(files){
 local.forEach(url=>URL.revokeObjectURL(url));local.clear();
 const known=new Set(items.map(a=>a.no));
 for(const f of files){
  const m=/^(\d{4})_[^/]+_Fig[\d-]+_p\d+\.png$/i.exec(f.name);
  if(m&&known.has(m[1])&&!local.has(m[1])&&f.type==='image/png')local.set(m[1],URL.createObjectURL(f))
 }
 $('personal').textContent=local.size?'本地原图 '+local.size:'本地原图';
 $('hint').textContent=local.size?'仅本机读取 · 未匹配的条目使用配色示例':'图形为原创配色示例，数据仅作演示';
 render();$('local').close();message(local.size?'已关联 '+local.size+' 张本地图':files.length?'未找到匹配的图集 PNG':'已断开本地图片');
}
function ready(rows){
 items=rows;
 for(const a of rows)a.search=[a.v,a.y,a.author,a.topic,a.title,a.doi,a.no,'Fig. '+a.n,types[a.type],...a.pal].join(' ').toLowerCase();
 for(const v of [...new Set(rows.map(a=>a.v))].sort())$('venue').add(new Option(v,v));
 for(const y of [...new Set(rows.map(a=>a.y))].sort().reverse())$('year').add(new Option(y,y));
 for(const t of ['蓝','青','绿','红','橙','黄','紫','粉','灰黑'])$('tone').add(new Option('含'+t+'色',t));
 for(const id of ['venue','year','tone','sort'])$(id).onchange=filter;
 $('search').oninput=filter;$('clear').onclick=reset;
 $('saved').onclick=()=>{onlySaved=!onlySaved;filter()};
 $('tags').onclick=e=>{if(e.target.tagName==='BUTTON'){reset();$('search').value=e.target.textContent;filter()}};
 $('types').onclick=e=>{const b=e.target.closest('button');if(b){category=Number(b.dataset.cat);filter()}};
 $('grid').onclick=e=>{const b=e.target.closest('button');if(b)b.dataset.like?toggle(b.dataset.like):show(Number(b.dataset.open))};
 $('pager').onclick=e=>{const b=e.target.closest('button');if(b){page=Number(b.dataset.page);render();$('results').scrollIntoView()}};
 $('back').onclick=()=>show(index-1);$('forward').onclick=()=>show(index+1);$('leave').onclick=()=>$('detail').close();
 $('detail').onkeydown=e=>{if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)};
 $('detail').onclose=()=>{const p=Math.floor(index/size)+1;if(onlySaved)filter();page=p;render()};
 $('panel').onclick=e=>{const b=e.target.closest('[data-color]');if(b)copy(b.dataset.color)};
 $('personal').onclick=()=>{$('detach').hidden=!local.size;$('local').showModal()};
 $('cancel').onclick=()=>$('local').close();$('detach').onclick=()=>setLocal([]);
 $('attach').onclick=async()=>{
 if(window.showDirectoryPicker){
  try{
   const folder=await window.showDirectoryPicker({mode:'read'});
   const files=[];
   async function read(dir,depth){
    for await(const entry of dir.values()){
     if(entry.kind==='file'&&/^[0-9]{4}_.+\.png$/i.test(entry.name))files.push(await entry.getFile());
     if(!depth&&entry.kind==='directory'&&/^(0[1-9]|1[0-3])_/.test(entry.name))await read(entry,1)
    }
   }
   await read(folder,0);
   if(!files.length){$('local').close();message('未找到匹配图片，请选择图集目录');return}
   setLocal(files)
  }catch(error){if(error.name!=='AbortError'){$('local').close();message('未能读取文件夹，请检查读取权限')}}
  return
 }
 const input=document.createElement('input');input.type='file';input.webkitdirectory=true;input.multiple=true;input.accept='image/png';input.onchange=()=>setLocal(input.files);input.click()};
 filter()
}
fetch('./catalog.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(ready).catch(()=>{$('count').textContent='数据暂未载入，请刷新重试。'});

let selectedVaultLink,connecting=false;
async function openVault(link){
 if(connecting)return;
 selectedVaultLink=link;
 connecting=true;
 const old=link.textContent,controller=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),5500);
 link.textContent='正在连接…';
 $('again').disabled=true;
 try{
  const res=await fetch('https://vault.ycke.cn/availability',{credentials:'omit',cache:'no-store',redirect:'error',signal:controller.signal});
  if(!res.ok||(await res.json()).service!=='ycke-vault')throw Error();
  $('unavailable').close();
  location.assign(link.href);
 }catch{
  if(!$('unavailable').open)$('unavailable').showModal();
 }finally{
  clearTimeout(timeout);connecting=false;link.textContent=old;$('again').disabled=false;
 }
}
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="https://vault.ycke.cn/"]');
 if(!link||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();openVault(link)
});
$('stay').onclick=()=>$('unavailable').close();
$('again').onclick=()=>openVault(selectedVaultLink);
$('localInstead').onclick=()=>{$('unavailable').close();$('detail').close();$('personal').click()};

'use strict';
(() => {
  const $=id=>document.getElementById(id), all=q=>Array.from(document.querySelectorAll(q));
  const {styles,palettes,materials,types,art,gestures,icon,icons}=window.UDL;
  const families={style:styles,palette:palettes,material:materials,type:types,art,gesture:gestures,icons:{outline:['轮廓'],solid:['实心']}};
  const label=(k,v)=>families[k][v][0];
  const artPath=v=>'art/'+v+'.svg';
  const fields=['material','palette','type','art','icons'];
  const shortMat={glass:'玻璃',paper:'纸张',metal:'金属',matte:'哑光',clay:'软陶',gloss:'亮面'};
  const shortArt={riso:'套印',line:'线描',flat:'扁平',night:'星夜',woodcut:'木刻',isometric:'等距'};
  function preset(style){
    const [, ,material,palette,type,art,icons]=styles[style];
    return {style,material,palette,type,art,icons};
  }
  function button(text,fn,cls=''){
    const b=document.createElement('button');
    b.type='button';b.textContent=text;b.className=cls;b.onclick=fn;return b
  }
  let current=preset('outdoor'), ref=null, comparing=false, mode='free', page='mix', category='全部', unmount=null;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  $('reduce').checked=reduced.matches;
  reduced.addEventListener('change',e=>{$('reduce').checked=e.matches;if(page==='play')mount()});
  function vars(c){
    const [,brand,signal,paper,ink]=palettes[c.palette];
    return {'--brand':brand,'--signal':signal,'--paper':paper,'--ink':ink,'--face':types[c.type][2]}
  }
  function custom(c){
    const base=preset(c.style);
    return fields.some(k=>base[k]!==c[k]);
  }
  function chosen(c){
    return label('style',c.style)+(custom(c)?' · 自选搭配':'');
  }
  function portrait(c){
    const v=vars(c), proof=$('picture').querySelector('.proof');
    for(const [k,val] of Object.entries(v)) $('picture').style.setProperty(k,val);
    $('poster').src=artPath(c.art);
    proof.dataset.surface=c.material;
    const saved=$('favorite').getAttribute('aria-pressed')==='true';
    $('favorite').innerHTML=icon('bookmark',saved?'solid':c.icons,'currentColor',21);
    $('favorite').setAttribute('aria-label',saved?'取消收藏':'收藏路线');
    $('chosen').textContent=chosen(c);
    $('note').textContent=!custom(c)?styles[c.style][1]:materials[c.material][0]+' · '+materials[c.material][2];
    $('preview-mark').hidden=!comparing;
    $('compare').setAttribute('aria-pressed',String(comparing));
    $('compare').textContent=comparing?'返回试搭':'查看原样';
    $('compare').disabled=!ref;
    $('pin').textContent=ref?'更新对照':'留作对照';
    $('pin').disabled=comparing;
    $('current-reset').disabled=comparing;
    $('mat-name').textContent=materials[c.material][1];
    $('pal-name').textContent=palettes[c.palette][0];
    $('art-name').textContent=art[c.art][0];
    for(const b of all('[data-options] button')){
      const k=b.parentElement.dataset.options;
      b.setAttribute('aria-pressed',String(b.dataset.key===(k==='gesture'?mode:c[k])));
      b.disabled=comparing&&k!=='gesture';
    }
  }
  function paint(){portrait(comparing?ref:current)}
  function choose(k,v){
    comparing=false;
    if(k==='style')current=preset(v);
    else if(k==='gesture')mode=v;
    else current[k]=v;
    paint();
    if(page==='play'&&k==='gesture')mount();
    if(page==='assets'&&k==='icons')renderIcons();
  }
  for(const wrap of all('[data-options]')){
    const k=wrap.dataset.options;
    for(const [v,[name]] of Object.entries(families[k])){
      const b=button(name,()=>choose(k,v));
      b.dataset.key=v;b.title=name;b.setAttribute('aria-label',name);
      if(k==='style'){
        const dot=document.createElement('span');
        dot.className='presetdot';
        const [,primary,accent,paper]=palettes[styles[v][3]];
        dot.style.background='linear-gradient(125deg,'+primary+' 47%,'+paper+' 48% 60%,'+accent+' 61%)';
        b.prepend(dot);
      }
      if(k==='material')b.innerHTML='<span class="samplebox"><i data-surface="'+v+'" class="udl-surface"></i></span><small>'+shortMat[v]+'</small>';
      if(k==='art')b.innerHTML='<img alt="" src="'+artPath(v)+'"><small>'+shortArt[v]+'</small>';
      if(k==='palette'){
        const [,brand,,paper]=palettes[v];
        b.innerHTML='<span></span>';b.firstChild.style.background=v==='graphite'?paper:brand;b.firstChild.style.color='white';
      }
      if(k==='type'){b.style.fontFamily=types[v][2];b.textContent=(v==='mono'?'12 ':'Aa ')+name.replace('宋体','')}
      if(k==='icons')b.innerHTML=icon('bookmark',v,'currentColor',16)+name;
      wrap.appendChild(b)
    }
  }
  $('favorite').onclick=()=>{
    const b=$('favorite');b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));paint()
  };
  $('route-open').onclick=()=>{
    const open=$('route-info').hidden;
    $('route-info').hidden=!open;$('route-open').setAttribute('aria-expanded',String(open));
    $('route-open').textContent=open?'收起 ↑':'看路线 ↗'
  };
  $('current-reset').onclick=()=>choose('style',current.style);
  $('pin').onclick=()=>{ref={...current};paint();$('preview-mark').textContent='已留作对照';$('preview-mark').hidden=false};
  $('compare').onclick=()=>{comparing=!comparing;$('preview-mark').textContent='对照样本';paint()};

  const alternative={
    free:['snap','随手放不替你决定位置。想把中间留出来，可以让卡片自己靠边。'],
    threshold:['gain','防误拖只管起步。想让整段都像有点分量，试试降低卡片跟手移动的比例。'],
    gain:['rubber','全程只走一半和到了尽头才吃力，是两种不同的阻力感。'],
    dial:['snap','分档在转动过程中逐格改变数值。贴边吸附是在放手时决定停靠位置。'],
    snap:['inertia','贴边看的是落点。惯性看的是松手速度，停下时可能仍在中间。'],
    spring:['rubber','从任何位置放手都回到起点。越界回弹只有拉过边界才会出现。'],
    rubber:['spring','越过边界才感觉到阻力，回来时停在边界。弹回原位则始终有一个固定起点。'],
    swipe:['free','换张后看到的是另一条内容。只想挪动同一张卡片时用随手放。'],
    reorder:['swipe','排序改变列表里的先后关系，横滑只切换当前看到的内容。'],
    inertia:['snap','惯性会沿着刚才的方向继续走，贴边吸附只会去预设的位置。']
  };
  let dialStepped=false;
  function detach(){
    if(unmount){
      const dial=document.querySelector('.ud-wheel');
      if(dial)dialStepped=dial.hasAttribute('data-stepped');
      unmount();unmount=null;
    }
  }
  function mount(){
    detach();
    const [title,english,desc,how]=gestures[mode], [near,diff]=alternative[mode];
    $('verb').textContent=title;$('term').textContent=english;
    $('gesture-detail').textContent=desc;$('demo-how').textContent=how;
    $('difference').textContent=diff;$('try-near').textContent='试试'+gestures[near][0]+' →';
    $('try-near').onclick=()=>choose('gesture',near);
    if(mode==='dial'){
      unmount=window.mountDial($('stage'),{reduced:$('reduce').checked});
      if(dialStepped)$('stage').querySelector('[data-mode="stepped"]').click();
      return;
    }
    unmount=window.mountGesture($('stage'),mode,{art:artPath(current.art),accent:current.palette==='graphite'?'#1D292F':palettes[current.palette][1],reduced:$('reduce').checked});
  }
  $('reduce').onchange=mount;$('replay').onclick=mount;
  // Look up a phrase locally. The displayed guesses remain user-selectable.
  const words=window.UIWords;
  const norm=x=>x.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  const aliases=[
    [/弹[到回]|回去|弹性|弹一|有弹/,'弹回 回弹 弹簧'],
    [/有点劲|有点重|有分量|吃力|费劲|使劲|有点沉|有阻力/,'拖动阻力 移动比例 越界阻尼 起拖'],
    [/起步|一碰|一抖|误触|轻碰|防误/,'起拖 防误拖 拖动阈值'],
    [/一格|咔[嗒哒]|刻度|拧|转盘/,'旋钮 分档 档位'],
    [/有点涩|像相机|防滑|车里|旋钮/,'滚花 防滑 哑光 旋钮'],
    [/好帅|帅一点|专业点|有点酷/,'精密 工业 克制'],
    [/奶油|软乎|软软|捏出来/,'黏土 软陶 手捏'],
    [/滑动|拖[动一下拽]|跟手|跟着手|挪一/,'拖动 拖拽 跟手 贴边 滑动'],
    [/有质感|高级|不土|高档|精致/,'高级 克制 精密'],
    [/像纸|纸感|纸质|有点糙|不光滑|纸的|糙纸|纸面/,'纸张 纸纹 颗粒'],
    [/书一|书的|杂志|书本|旧书|老书|文学|文艺/,'编辑风格 书卷气 衬线体 杂志感 木刻 孔版'],
    [/杂志|画报|刊物/,'编辑风格 杂志编辑 大标题 编辑感'],
    [/贴.*边|贴.*旁|吸住|靠.*边|停靠|吸到/,'边缘吸附 贴边吸附 磁吸'],
    [/别.*跑|不要.*跑|轻轻碰|跑到别处/,'拖动阈值 防误拖 随手放'],
    [/钢铁|汽车|旋钮|哑光|磨砂金属/,'工业 哑光 拉丝'],
    [/看[得到见清].{0,4}后面|透出|透过去|雾蒙蒙|雾面玻璃/,'磨砂玻璃 玻璃'],
    [/拖到头|到头|到顶|拉到底|越界|尽头|到了边/,'越界 橡皮筋 越界阻尼'],
    [/油墨|老海报|老画报|[老旧]车票|旅行票|印刷|油印|套色/,'孔版 套印 孔版印刷 复古 木刻 纸张'],
    [/晃眼|反光少|[别不没].{0,5}(亮面|亮闪|眩光|反光|发亮|高光|刺眼|镜子|镀铬)/,'哑光 消光 雾面 低调'],
    [/甩|停不下来/,'惯性'],
    [/轻飘飘|重一点|有重量/,'缓出 阻尼'],
    [/不要电竞|不.*电竞/,'克制 工业']
  ];
  function rank(row,raw){
    const query=norm(raw);
    if(!query)return 1;
    const [group,zh,en,say,def,keys,jump]=row;
    const titles=[zh,en,...keys.split(' '),group];
    if(jump)titles.push(label(...jump.split('=')));
    const direct=titles.map(norm), text=norm(say+def);
    if(direct.includes(query))return 200;
    let score=direct.some(t=>t.includes(query))?100:text.includes(query)?55:0;
    for(const t of direct)if(t.length>=2&&query.includes(t))score+=Math.min(t.length,8)*10;
    for(const [re,g] of aliases){
      if(re.test(query))for(const part of g.split(' '))if(direct.some(t=>t.includes(part)))score+=8;
    }
    if(jump==='gesture=rubber' && /到头|到顶|到底|越界|尽头|再.{0,2}扯/.test(query))score+=50;
    if(jump==='material=gloss'&&/[别不没].{0,5}(亮面|亮闪|眩光|反光|发亮|高光|刺眼|镜子|镀铬)/.test(query))return 0;
    if(jump==='style=digital'&&/[别不没].{0,5}(电竞|游戏|科幻|科技)/.test(query))return 0;
    if(!score&&query.length>3){
      for(let k=0;k<query.length-1;k++)if(direct.some(t=>t.includes(query.slice(k,k+2))))score+=2;
    }
    return score;
  }
  function browse(){
    for(const b of $('categories').children)b.setAttribute('aria-pressed',String(category===b.textContent));
    const hits=words.filter(w=>category==='全部'||w[0]===category)
      .map(w=>[rank(w,$('search').value),w]).filter(([v])=>v>0).sort((a,b)=>b[0]-a[0]);
    // Ignore coincidental two-character overlaps when a strong match exists.
    const floor=hits[0]?.[0]===200&&/^[a-z0-9]+$/.test(norm($('search').value))?200:hits[0]?.[0]>=8?6:0;
    while(hits.length&&hits[hits.length-1][0]<floor)hits.pop();
    $('count').textContent=hits.length+' 条';
    const target=$('matches');target.replaceChildren();
    if(!hits.length){
      const p=document.createElement('p');p.textContent='没找到这个说法。换成短词，或切回全部分类。';
      target.append(p,button('清除条件',()=>{category='全部';$('search').value='';browse();$('search').focus()},'action'));
    }
    for(const [, [group,zh,en,say,def,,jump]] of hits){
      const card=document.createElement('article');card.className='word';
      card.innerHTML='<small>'+group+'</small><blockquote>“'+say+'”</blockquote><div><h2>'+zh+'</h2><div class="latin">'+en+'</div></div><p>'+def+'</p>';
      if(jump){
        const a=document.createElement('a');a.className='text-link';a.href='#'+jump;
        a.textContent='试一试 · '+label(...jump.split('='))+' ↗';card.append(a)
      }
      target.append(card)
    }
  }
  for(const c of ['全部',...new Set(words.map(w=>w[0]))])$('categories').append(button(c,()=>{category=c;browse()}));
  $('search').oninput=browse;
  function saveFile(name,text,type='text/plain;charset=utf-8'){
    const a=document.createElement('a');const u=URL.createObjectURL(new Blob([text],{type}));
    a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)
  }
  // Local files have opaque origins. Use our packaged text to keep the page open.
  $('assets').addEventListener('click',e=>{
    const a=e.target.closest('a[download]');
    if(!a||!window.UDL.downloads)return;
    const key=a.getAttribute('href');
    if(!Object.hasOwn(window.UDL.downloads,key))return;
    e.preventDefault();
    saveFile(a.download,window.UDL.downloads[key],key.endsWith('.css')?'text/css;charset=utf-8':'image/svg+xml')
  });
  function renderIcons(){
    $('pictos').replaceChildren();
    for(const [id,[name]] of Object.entries(icons)){
      const kind=current.icons;
      const b=button('',()=>saveFile(id+'-'+kind+'.svg',icon(id,kind,'currentColor',24),'image/svg+xml'));
      b.innerHTML=icon(id,kind,'currentColor',28)+'<span>'+name+' ↓</span>';
      b.setAttribute('aria-label','下载'+name+label('icons',kind)+'图标 SVG');$('pictos').append(b)
    }
  }
  function exhibit(){
    const render=(id,data,build)=>{
      $(id).replaceChildren();
      for(const [v,values] of Object.entries(data)){
        const article=document.createElement('article');article.className='asset';
        article.innerHTML=build(v,...values);$(id).append(article)
      }
    };
    renderIcons();
    render('prints',art,(v,name,en,feature)=>'<img alt="'+name+' · 山湖小屋" src="'+artPath(v)+'"><div class="row"><h3>'+name+'</h3><a class="text-link" href="'+artPath(v)+'" download="lake-'+v+'.svg" aria-label="下载'+name+'插画">SVG ↓</a></div><p>'+feature+'</p><a class="text-link" href="#art='+v+'">用这幅画试搭 →</a>');
    render('swatches',palettes,(v,name,...cols)=>'<div class="palette-row">'+cols.map((c,i)=>'<span style="background:'+c+';color:'+cols[i<2?2:i===2?3:2]+'">'+c+'</span>').join('')+'</div><h3>'+name+'</h3><a class="text-link" href="#palette='+v+'">试用这组配色 →</a>');
    render('textures',materials,(v,name,en,desc)=>'<div class="asset-texture"><span class="udl-surface" data-surface="'+v+'">Aa</span></div><h3>'+name+'</h3><p>'+desc+'</p><a class="text-link" href="#material='+v+'">试用这种表面 →</a>')
  }
  $('json-save').onclick=()=>saveFile('palettes.json',JSON.stringify(Object.fromEntries(Object.entries(palettes).map(([slug,[name,brand,signal,paper,ink]])=>[slug,{name,brand,signal,paper,ink}])),null,2),'application/json');
  $('css-save').onclick=()=>{
    const c=current;
    const css=['/* '+chosen(c)+'，搭配 surfaces.css 使用。','   <div class="udl-choice udl-surface" data-surface="'+c.material+'">...</div>',
      '   插画 '+artPath(c.art)+'，图标 '+label('icons',c.icons)+'。 */','.udl-choice {',
      ...Object.entries(vars(c)).map(([k,v])=>'  '+k+': '+v+';'),'  font-family:var(--face);','}'].join('\n');
    saveFile('ui-choice.css',css,'text/css;charset=utf-8')
  };
  const checks=all('#includes input');
  function buildBrief(){
    const c=comparing?ref:current;
    const picked=checks.filter(b=>b.checked).map(b=>b.value);
    const [,brand,accent,bg,ink]=palettes[c.palette];
    const parts={
      material:'材质选'+label('material',c.material)+'。'+materials[c.material][2],
      palette:'配色选'+label('palette',c.palette)+'。主色 '+brand+'，强调色 '+accent+'，底色 '+bg+'，文字 '+ink+'。',
      type:'字体参考'+label('type',c.type)+'。',
      art:'插画参考'+label('art',c.art)+'。'+art[c.art][2],
      icons:'图标选'+label('icons',c.icons)+'风格。',
      motion:'手感参考「'+gestures[mode][0]+'」。'+gestures[mode][2]+($('reduce').checked?' 减弱动效，保留操作结果。':'')
    };
    if(mode==='dial'){
      const stepped=document.querySelector('.ud-wheel')?.hasAttribute('data-stepped')??dialStepped;
      parts.motion=stepped?'旋钮选分档调节。指针一格格转，到档就停。':'旋钮选连续调节。指针可以停在两个刻度之间。';
    }
    const lines=picked.map(k=>parts[k]);
    if(fields.every(k=>picked.includes(k)))lines.unshift('视觉参考 · '+chosen(c));
    if($('extra').value.trim())lines.push($('extra').value.trim());
    $('proposal').value=lines.join('\n');$('notice').textContent='';
    $('copy').disabled=$('txt-save').disabled=!lines.length;
  }
  let lastBriefPage=null;
  $('brief-open').onclick=()=>{
    const area=page==='play'?'play':'look';
    if(lastBriefPage!==area){
      for(const b of checks)b.checked=(b.value==='motion')===(area==='play');
    }
    lastBriefPage=area;
    buildBrief();$('brief').showModal()
  };
  $('close').onclick=()=>$('brief').close();
  $('includes').onchange=buildBrief;
  $('extra').oninput=buildBrief;
  $('txt-save').onclick=()=>saveFile('design-choice.txt',$('proposal').value);
  $('copy').onclick=async()=>{
    const field=$('proposal');
    try{await navigator.clipboard.writeText(field.value);$('notice').textContent='已复制'}
    catch{field.focus();field.select();$('notice').textContent='已选中文字，请用系统复制命令。'}
  };
  function showPage(hash){
    const params=new URLSearchParams(hash.slice(1));
    detach();
    comparing=false;
    const valid=k=>params.has(k)&&Object.hasOwn(families[k],params.get(k));
    const a=params.get('ref');
    if(a&&Object.hasOwn(styles,a)){
      ref=preset(a);
      current={...ref};
    }
    if(valid('style'))current=preset(params.get('style'));
    for(const k of fields)if(valid(k))current[k]=params.get(k);
    page=['words','assets','play'].find(k=>params.has(k))||'mix';
    if(valid('gesture')){
      page='play';mode=params.get('gesture');
      if(mode==='dial'&&['continuous','stepped'].includes(params.get('turn')))dialStepped=params.get('turn')==='stepped';
    }
    if(params.has('q')){
      page='words';category='全部';$('search').value=params.get('q').slice(0,128);
    }
    for(const tab of all('nav a')){
      if(tab.dataset.page===page)tab.setAttribute('aria-current','page');else tab.removeAttribute('aria-current')
    }
    for(const r of all('main>section'))r.hidden=r.id!==page;
    paint();
    if(page==='play')mount();
    if(page==='words')browse();
    if(page==='assets')exhibit();
    window.scrollTo(0,0);
  }
  addEventListener('hashchange',()=>showPage(location.hash));
  showPage(location.hash)
})();

(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const all = s => Array.from(document.querySelectorAll(s));
  const rig = $('.rig'), panels = all('.panel'), dots = all('.dots button');
  const modes = all('[data-mode]'), ranges = all('.dock input');
  const code = $('#code'), detail = $('#detail'), live = $('#live');
  let center = 1, mode = 'focus', active = false, css = '';
  const set = (el, attr, val) => el.setAttribute('aria-' + attr, String(val));
  const tidy = n => +n.toFixed(6);
  const px = v => +v.toFixed(2) + 'px';
  const preset = {focus:[30,180,1400],arc:[27,85,1400],flat:[0,0,1400]};
  const nameOf = el => el.getAttribute('aria-label');
  const positions = i => (i - center + 4) % 3 - 1;

  // Column-major CSS matrix. Projection belongs to the parent so all three
  // planes share the same optical center, including during interpolation.
  function matrix(x, z, yaw, scale) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    return [scale*c,0,-scale*s,0, 0,scale,0,0, s,0,c,0, x,0,z,1].map(tidy);
  }
  function place() {
    const [angle,depth,perspective] = ranges.map(el => Number(el.value));
    const W = rig.clientWidth, H = rig.clientHeight;
    if(!W || !H) return;
    const small = W < 700;
    const gap = Math.min(32,Math.max(13,W*.019));
    const yaw = (mode==='arc' ? -1 : 1) * angle * Math.PI/180;
    const sin = Math.sin(yaw), cos = Math.cos(yaw);
    // Solve for the width whose two projected outer edges fill the stage.
    // The left edge of the right-hand panel always clears the middle panel.
    function side(width) {
      const scale = Math.min(1,(perspective+depth)/(perspective+width*Math.abs(sin)/2));
      const half = width * scale / 2;
      const x = (width/2 + gap)*(perspective+depth-half*sin)/perspective + half*cos;
      const outer = (x+half*cos)*perspective/(perspective+depth+half*sin);
      return {x,scale,outer};
    }
    let lo=0, hi=W*.49;
    for(let n=0;n<18;n++){
      const w=(lo+hi)/2;
      if(side(w).outer>W/2) hi=w;
      else lo=w;
    }
    const w = Math.round(small ? W*.759 : lo);
    const h = Math.round(Math.min(H*.817, w * (small ? 1.18 : W < 970 ? .98 : .735)));
    const {x,scale} = side(w);
    const p = perspective;
    rig.style.perspective = p+'px';
    rig.style.setProperty('--w',w+'px');
    rig.style.setProperty('--h',h+'px');
    let rules = [
      '/* '+modes.find(m=>m.dataset.mode===mode).innerText+' · '+angle+'° tilt · '+depth+'px depth */',
      '.rig {',
      '  position: relative;',
      '  width: '+W+'px;',
      '  height: '+H+'px;',
      '  perspective: '+p+'px;',
      '  perspective-origin: 50% 50%;',
      '  transform-style: preserve-3d;',
      '}',
      '.rig > iframe {',
      '  position: absolute;',
      '  top: 50%; left: 50%;',
      '  width: '+w+'px; height: '+h+'px;',
      '  margin: '+px(-h/2)+' 0 0 '+px(-w/2)+';',
      '  border: none;',
      '  transform-origin: center;',
      '}'
    ];
    panels.forEach((el,i)=>{
      const k = positions(i);
      const m = matrix(x*k,k ? -depth : 0,yaw*k,k ? scale : 1);
      el.style.transform = 'matrix3d('+m.join(',')+')';
      el.dataset.place = k;
      const frame = el.querySelector('iframe');
      const ratio = Math.min(w/(small ? 490 : 850), (h-42)/520, 1);
      frame.style.width=px(w/ratio);
      frame.style.height=px(Math.max(1,h-42)/ratio);
      frame.style.transform='scale('+ratio+')';
      frame.tabIndex=active && !k ? 0 : -1;
      frame.inert=!active || !!k;
      const poster=el.querySelector('.poster');
      poster.hidden=active && !k;
      set(poster,'label',(k ? 'Focus ' : 'Open ')+nameOf(el));
      set(dots[i],'pressed',!k);
      $('.glow').style.setProperty(['--l','--c','--r'][k+1],getComputedStyle(el).getPropertyValue('--glare'));
      rules.push('.rig > .'+el.dataset.id+' {','  transform: matrix3d(');
      for(let j=0;j<4;j++) rules.push('    '+m.slice(j*4,j*4+4).join(', ')+(j===3?'':','));
      rules.push('  );','}');
    });
    css=rules.join('\n');
    if(code.open) $('#code pre').textContent=css;
    ranges.forEach(el=>{
      el.style.setProperty('--fill',100*(el.value-el.min)/(el.max-el.min)+'%');
      el.previousElementSibling.querySelector('output').textContent=el.value+el.dataset.unit;
      set(el,'valuetext',el.value+(el.id==='tilt'?' degrees':' pixels'));
    });
    modes.forEach(b=>set(b,'pressed',b.dataset.mode===mode));
  }
  function select(i){
    center = (i+3)%3;
    rig.classList.remove('nofx');
    place();
  }
  function applyMode(key) {
    mode=key;
    ranges.forEach((el,i)=>el.value=preset[mode][i]);
    place();
  }
  function updateLive(enabled) {
    active = enabled;
    set(live,'checked',active);
    rig.classList.toggle('live',active);
    for(const el of panels) {
      const frame = el.querySelector('iframe');
      if(active) frame.src = frame.dataset.url;
      else frame.removeAttribute('src');
      el.querySelector('.live-label').hidden=!active;
    }
    place();
  }
  function openFrame(i) {
    const el=panels[i];
    const frame=el.querySelector('iframe').cloneNode(false);
    frame.removeAttribute('style');
    frame.inert=false;
    frame.tabIndex=0;
    frame.loading='eager';
    frame.src=frame.dataset.url;
    $('#detailTitle').textContent=nameOf(el);
    $('#detail a').href=frame.src;
    $('.full').replaceChildren(frame);
    detail.showModal();
    $('#detail .close').focus();
  }
  detail.addEventListener('close',()=>$('.full').replaceChildren());
  for(const dialog of [code,detail]){
    dialog.querySelector('.close').onclick=()=>dialog.close();
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  }
  live.onclick=()=>updateLive(!active);
  $('#showcode').onclick=()=>{
    $('#code pre').textContent=css;
    $('#code [role=status]').textContent='';
    code.showModal();
  };
  $('#copy').onclick=async()=>{
    const status=$('#code [role=status]');
    try{await navigator.clipboard.writeText(css);status.textContent='CSS copied'}
    catch{
      const r=document.createRange();
      r.selectNodeContents($('#code pre'));
      getSelection().removeAllRanges();
      getSelection().addRange(r);
      status.textContent='Selected. Press Ctrl or ⌘ + C to copy.';
    }
  };
  $('#prev').onclick=()=>select(center-1);
  $('#next').onclick=()=>select(center+1);
  $('#reset').onclick=()=>{
    center=1; applyMode('focus');
  };
  for(const b of modes) b.onclick=()=>applyMode(b.dataset.mode);
  for(const r of ranges) r.oninput=()=>{
    if(mode==='flat' && r.id!=='perspective')mode='focus';
    rig.classList.add('nofx'); place();
    requestAnimationFrame(()=>rig.classList.remove('nofx'));
  };
  panels.forEach((el,i)=>{
    el.querySelector('.poster').onclick=()=>center===i ? openFrame(i) : select(i);
    el.querySelector('.expand').onclick=()=>openFrame(i);
    dots[i].onclick=()=>select(i);
  });
  document.addEventListener('keydown',e=>{
    if($('dialog[open]')||e.target instanceof HTMLInputElement||e.ctrlKey||e.metaKey||e.altKey)return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault(); select(center+(e.key==='ArrowLeft'?-1:1));
    }
  });
  // Do not intercept gestures inside a live iframe.
  let start=null, consumed=false;
  const viewer=$('.viewer');
  viewer.addEventListener('pointerdown',e=>{
    if(e.button!==0||e.target.closest('.expand'))return;
    start=[e.clientX,e.clientY];consumed=false;
  });
  viewer.addEventListener('pointercancel',()=>start=null);
  viewer.addEventListener('pointerup',e=>{
    if(!start)return;
    const dx=e.clientX-start[0],dy=e.clientY-start[1];
    if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.4) {
      select(center+(dx<0?1:-1));consumed=true;
    }
    start=null;
  });
  viewer.addEventListener('click',e=>{
    if(consumed && e.detail){e.stopPropagation();consumed=false}
  },true);
  new ResizeObserver(place).observe(rig);
  if(new URLSearchParams(location.search).get('live')==='1') updateLive(true);
  else place();
  requestAnimationFrame(()=>requestAnimationFrame(()=>rig.classList.add('ready')));
})();

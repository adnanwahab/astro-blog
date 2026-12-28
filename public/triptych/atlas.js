(() => {
  const signals = [
    ['West Exchange','89.6','Market dispatch','“Found a box of memories on the last tram. If you recognize the smell of rain on warm concrete, come down to platform six.”'],
    ['Central Spire','104.2','Civic relay','“The clock on the tower just struck thirteen. Keep the lifts running. Someone upstairs is still trying to get home.”'],
    ['East Viaduct','107.7','Midnight courier','“We turned off the streetlights for a minute and saw stars reflected in the river. Meet me here tomorrow. Same time.”']
  ];
  if (window.self!==window.top) document.body.classList.add('embedded');
  const buttons = [...document.querySelectorAll('[data-index]')];
  const bars = [...document.querySelectorAll('.spectrum i')];
  let current = 1;
  function tune(i) {
    current = (i+signals.length)%signals.length;
    const [name,freq,kind,log] = signals[current];
    for(const b of buttons) b.setAttribute('aria-pressed',String(Number(b.dataset.index)===current));
    document.querySelector('h2').textContent=name;
    document.querySelector('#band').textContent=freq+' MHz';
    document.querySelector('#kind').textContent=kind;
    document.querySelector('#log').textContent=log;
    bars.forEach((bar,j)=>{
      const t = j/bars.length;
      const peak = Math.exp(-Math.pow((t-(current+1)/4)*8,2));
      bar.style.setProperty('--amplitude',(5+(32+peak*63)*Math.abs(Math.cos(j*8.71+i)*Math.sin(j*1.3+i)))+'%');
    });
  }
  buttons.forEach(b=>b.onclick=()=>tune(Number(b.dataset.index)));
  document.addEventListener('keydown',e=>{
    if(document.querySelector('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight')tune(current+(e.key==='ArrowRight'?1:-1));
  });
  tune(current);
})();

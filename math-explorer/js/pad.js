const Pad=(()=>{
  const c=document.getElementById('pad'), x=c.getContext('2d');
  let tool='pen', down=false;
  const fit=()=>{ if(!c.clientWidth) return;
    const old=document.createElement('canvas'); old.width=c.width; old.height=c.height; old.getContext('2d').drawImage(c,0,0);
    c.width=c.clientWidth; c.height=c.clientHeight; x.drawImage(old,0,0); };
  const at=e=>[e.offsetX,e.offsetY];
  c.onpointerdown=e=>{down=true;c.setPointerCapture(e.pointerId);x.beginPath();x.moveTo(...at(e));};
  c.onpointermove=e=>{if(!down)return;x.globalCompositeOperation=tool==='pen'?'source-over':'destination-out';x.lineWidth=tool==='pen'?4:24;x.lineCap='round';x.strokeStyle='#1d2b53';x.lineTo(...at(e));x.stroke();};
  c.onpointerup=c.onpointercancel=()=>down=false;
  addEventListener('resize',fit);
  return {fit,clear:()=>x.clearRect(0,0,c.width,c.height),use:t=>tool=t};
})();

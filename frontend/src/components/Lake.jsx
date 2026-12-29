import { useEffect, useRef } from "react";

// Project the hills, old city and near shore at different depths.
// Reuse the landscape buffer for the water's displaced reflection.
export default function Lake({ paused }) {
  const canvas = useRef(null);
  const time = useRef(0);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const land = document.createElement("canvas");
    const g = land.getContext("2d");
    let w,h,shore,ratio,x=0,y=0,tx=0,ty=0,frame,prev=0,visible=false;
    let rebuild=true, lastOffset, night;
    const rings=[];
    function ripple(event) {
      if (paused || event.target.closest("button,a")) return;
      const rect=el.getBoundingClientRect();
      const a=event.clientX-rect.left,b=event.clientY-rect.top;
      if (b<shore || b>h || a<0 || a>w) return;
      if (rings.length===7) rings.shift();
      rings.push({a,b,start:time.current});
    }
    const dots=Array.from({length:100},(_,i)=>[noise(i),noise(i+130),noise(i+350)]);
    function noise(i) {
      const f=Math.sin(i*123.67+3.2)*43758.5453;
      return f-Math.floor(f);
    }
    function disk(c,a,b,r,color) {
      c.fillStyle=color;
      c.beginPath(); c.arc(a,b,r,0,2*Math.PI); c.fill();
    }
    function polygon(c,points,color) {
      c.fillStyle=color;
      c.beginPath();
      points.forEach(([a,b])=>c.lineTo(a,b));
      c.closePath();c.fill();
    }
    function city(offset,sunX,sunY,r) {
      const sky=g.createLinearGradient(0,0,0,shore);
      const colors=night ? ["#080e20","#222444","#704466","#d38676"] : ["#261933","#81425d","#ec836e","#ffd697"];
      colors.forEach((color,i)=>sky.addColorStop([0,.4,.79,1][i],color));
      g.fillStyle=sky;g.fillRect(0,0,w,h);
      const glow=g.createRadialGradient(sunX,sunY,0,sunX,sunY,r*3.7);
      glow.addColorStop(0,night?"#dfbafa66":"#ffdd8ecc");glow.addColorStop(1,"#ffab7300");
      g.fillStyle=glow;g.fillRect(0,0,w,h);
      disk(g,sunX,sunY,r,night?"#fff1dc":"#fff2bd");
      for(let j=0;j<22;j++) {
        g.fillStyle=night?"#ceb1e619":"#ffcf9838";
        g.fillRect(noise(j+45)*w-.1*w,shore*(.32+.56*noise(j+60)),w*(.06+.2*noise(j+4)),.5+noise(j)*2);
      }
      const unit=Math.min(w/1080,h/650);
      for(let k=0;k<3;k++) {
        const ridge=[[-70,shore]];
        for(let a=-70;a<w+90;a+=5) {
          const b=a+offset*(k+1)*.18;
          const elevation=(93-30*k+22*Math.sin(b/136+k*2)+11*Math.cos(b/48+k)+noise(a)*5)*unit;
          ridge.push([a,shore-elevation]);
        }
        ridge.push([w+90,shore]);
        polygon(g,ridge,(night?["#684660","#493655","#26223d"]:["#bb6166","#8c455d","#582c4c"])[k]);
      }
      g.save();
      g.translate(w*(w<750?.78:.77)-offset,shore);
      g.scale(unit,unit);
      const ink=night?"#121326":"#301b35";
      for(let i=-130;i<90;i++) {
        const a=i*12,b=-8-noise(i)*26;
        g.fillStyle=ink;g.fillRect(a,b,13,-b);
        for(let j=0;j<4;j++) {
          g.fillStyle=noise(i*7+j)>.66?"#ffc385":"#603750";
          g.fillRect(a+2+j%2*5,b+4+Math.floor(j/2)*5,2,1.6);
        }
      }
      function dome(a,b,s) {
        g.save();g.translate(a,b);g.scale(s,s);
        g.fillStyle=ink;g.beginPath();g.moveTo(-21,0);
        g.bezierCurveTo(-34,-24,-7,-28,0,-43);
        g.bezierCurveTo(7,-28,34,-24,21,0);
        g.fill();g.fillRect(-1,-52,2,20);
        g.fillRect(-22,-2,44,21);g.restore();
      }
      g.fillStyle=ink;g.fillRect(-75,-64,150,65);
      dome(0,-75,1.14);dome(-48,-66,.71);dome(48,-66,.71);
      for(const a of [-82,82]) {
        g.fillRect(a-6,-139,12,140);
        for(const b of [-127,-98,-65]) g.fillRect(a-9,b,18,4);
        dome(a,-140,.34);
        g.fillStyle="#ffd79b";g.fillRect(a-1,-136,2,7);g.fillStyle=ink;
      }
      for(let i=-5;i<=5;i++) {
        const a=i*13;
        disk(g,a,-46,3.5,"#efab76");g.fillRect(a-3.5,-46,7,13);
      }
      g.restore();
      g.fillStyle=ink;g.fillRect(0,shore-5,w,6);
    }
    function paint() {
      const t=time.current;
      x+=(tx-x)*.06;y+=(ty-y)*.06;
      const offset=Math.round((x*15+window.scrollY*.055)*2)/2;
      const narrow=w<750;
      const sx=w*(narrow?.66:.705)-offset*.25;
      const sy=shore-h*(narrow?.126:.235);
      const r=Math.min(w*.123,h*.115);
      if(rebuild || offset!==lastOffset) {
        city(offset,sx,sy,r);lastOffset=offset;rebuild=false;
      }
      ctx.drawImage(land,0,0,w,h);
      for(const [a,b,d] of dots) {
        ctx.globalAlpha=(.55+.4*Math.sin(t*1.4+60*b))*(night?1:.65);
        disk(ctx,a*w-x*d*11,b*shore*.66-y*d*8,d+.25,"#fff8e3");
      }
      ctx.globalAlpha=1;
      // Render reflected strips with progressively longer waves toward the viewer.
      const depth=h-shore;
      for(let j=0;j<depth;j+=2) {
        const p=j/depth;
        const dx=(Math.sin(72*p-t*2)+Math.cos(181*p+t)+Math.sin(421*p-t))*p*10;
        ctx.drawImage(land,0,(shore-j-2)*ratio,land.width,2.5*ratio,dx-30,shore+j,w+60,2.5);
      }
      const shade=ctx.createLinearGradient(0,shore,0,h);
      shade.addColorStop(0,"#25193144");shade.addColorStop(1,"#100f24f5");
      ctx.fillStyle=shade;ctx.fillRect(0,shore,w,depth);
      for(let i=0;i<245;i++) {
        const p=noise(i+70);
        const a=sx+(noise(i)-.5)*r*(.6+p*1.8)+Math.sin(i+t)*9;
        ctx.globalAlpha=(.48+.45*Math.sin(i+t*2))*(1-p*.72);
        ctx.fillStyle=night?"#d5cafa":"#ffcf87";
        ctx.fillRect(a,shore+depth*p,2+noise(i+9)*28,1+p);
      }
      ctx.globalAlpha=1;
      ctx.strokeStyle="#291931";ctx.lineWidth=1.6;
      for(let i=0;i<9;i++) {
        const a=w*(1.18-((t*.012+i*.017)%1.4)), b=sy-28+noise(i)*52+Math.sin(t+i)*4;
        const wing=4*Math.sin(t*4+i);
        ctx.beginPath();ctx.moveTo(a-7,b-wing);ctx.quadraticCurveTo(a-2,b-3,a,b+2);
        ctx.quadraticCurveTo(a+2,b-3,a+7,b-wing);ctx.stroke();
      }
      for (let i=rings.length-1;i>=0;i--) {
        const {a,b,start}=rings[i];
        const age=t-start;
        if (age>2) {rings.splice(i,1);continue;}
        ctx.strokeStyle=night?"#e6dfff":"#ffe5ac";
        ctx.lineWidth=1.2;
        for (let j=0;j<3;j++) {
          const radius=age*63-j*13;
          if (radius<=0) continue;
          ctx.globalAlpha=(1-age/2)*.85;
          ctx.beginPath();ctx.ellipse(a,b,radius,Math.min(b-shore,radius*.19),0,0,2*Math.PI);
          ctx.stroke();
        }
      }
      ctx.globalAlpha=1;
      ctx.save();
      ctx.translate(w*(narrow?.53:.62)+Math.sin(t*.23)*22-offset*1.8,shore+depth*.4+Math.sin(t*1.6)*2);
      ctx.scale(narrow?.63:1,narrow?.63:1);ctx.rotate(Math.sin(t*1.7)*.035);
      polygon(ctx,[[-36,0],[33,0],[18,9],[-21,9]],"#150f23");
      polygon(ctx,[[0,-4],[0,-48],[-26,-4]],"#fff0ca");
      polygon(ctx,[[3,-4],[3,-40],[23,-4]],"#dd845f");
      ctx.restore();
    }
    function loop(now) {
      if(!visible || document.hidden || paused) return;
      if(now-prev>30) {
        time.current+=Math.min(.06,(now-prev)/1000);
        prev=now;paint();
      }
      frame=requestAnimationFrame(loop);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      night=document.documentElement.dataset.theme==="dark";
      rebuild=true;
      if(visible && !document.hidden) {paint();if(!paused) frame=requestAnimationFrame(loop);}
    }
    function size() {
      w=el.clientWidth;h=el.clientHeight;
      ratio=Math.min(devicePixelRatio,1.5,2100/w);
      shore=Math.round(h*(w<750?.76:.68));
      el.width=land.width=Math.round(w*ratio);
      el.height=land.height=Math.round(h*ratio);
      [ctx,g].forEach(c=>c.scale(ratio,ratio));refresh();
    }
    function move(e) {tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;}
    const view=new IntersectionObserver(([e])=>{visible=e.isIntersecting;refresh();});
    const theme=new MutationObserver(refresh);
    const resize=new ResizeObserver(size);
    size();resize.observe(el);view.observe(el);
    theme.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
    window.addEventListener("pointermove",move);
    window.addEventListener("pointerdown",ripple);
    document.addEventListener("visibilitychange",refresh);
    return ()=>{
      cancelAnimationFrame(frame);view.disconnect();theme.disconnect();resize.disconnect();
      window.removeEventListener("pointermove",move);
      window.removeEventListener("pointerdown",ripple);
      document.removeEventListener("visibilitychange",refresh);
    };
  },[paused]);
  return <canvas className="lake" ref={canvas} aria-hidden="true"/>;
}

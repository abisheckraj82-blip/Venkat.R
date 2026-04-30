// ─── HAMBURGER MENU ───
const hamburger = document.getElementById('navHamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });
  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ─── CURSOR ───
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX; my=e.clientY;
  cursor.style.left=mx+'px'; cursor.style.top=my+'px';
});
function animRing(){
  rx+=(mx-rx)*.12; ry+=(my-ry)*.12;
  ring.style.left=rx+'px'; ring.style.top=ry+'px';
  requestAnimationFrame(animRing);
}
animRing();
document.querySelectorAll('a,button').forEach(el=>{
  el.addEventListener('mouseenter',()=>{
    cursor.style.width='20px'; cursor.style.height='20px';
    ring.style.width='60px'; ring.style.height='60px';
  });
  el.addEventListener('mouseleave',()=>{
    cursor.style.width='12px'; cursor.style.height='12px';
    ring.style.width='40px'; ring.style.height='40px';
  });
});

// ─── PARTICLES ───
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let W,H,particles=[];

function resize(){
  W=canvas.width=window.innerWidth;
  H=canvas.height=window.innerHeight;
}
resize();
window.addEventListener('resize',resize);

class Particle {
  constructor(){this.reset(true);}
  reset(initial=false){
    this.x=Math.random()*W;
    this.y=initial?Math.random()*H:H+10;
    this.vy=-(Math.random()*.8+.2);
    this.vx=(Math.random()-.5)*.3;
    this.size=Math.random()*2+.5;
    this.life=Math.random();
    this.maxLife=Math.random()*.6+.4;
    this.color=Math.random()>.5?
      `rgba(201,168,76,${Math.random()*.6+.2})`:
      `rgba(79,195,247,${Math.random()*.5+.1})`;
  }
  update(){
    this.x+=this.vx; this.y+=this.vy;
    this.life-=.002;
    if(this.life<=0||this.y<-10) this.reset();
  }
  draw(){
    ctx.save();
    ctx.globalAlpha=this.life/this.maxLife;
    ctx.fillStyle=this.color;
    ctx.shadowColor=this.color;
    ctx.shadowBlur=8;
    ctx.beginPath();
    ctx.arc(this.x,this.y,this.size,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }
}

for(let i=0;i<120;i++) particles.push(new Particle());

function animParticles(){
  ctx.clearRect(0,0,W,H);
  particles.forEach(p=>{p.update();p.draw();});
  requestAnimationFrame(animParticles);
}
animParticles();

// ─── REVEAL ON SCROLL ───
const reveals = document.querySelectorAll('.reveal');
function checkReveal(){
  reveals.forEach(el=>{
    const rect=el.getBoundingClientRect();
    if(rect.top<window.innerHeight*.88) el.classList.add('active');
  });
  // Reiatsu bars
  document.querySelectorAll('.reiatsu-bar-fill').forEach(bar=>{
    const rect=bar.getBoundingClientRect();
    if(rect.top<window.innerHeight*.95 && bar.style.width===''){
      bar.style.width=bar.dataset.width;
    }
  });
}
window.addEventListener('scroll',checkReveal);
checkReveal();

// ─── CLICK SPARK ───
document.addEventListener('click',e=>{
  const colors=['#f5d06a','#4fc3f7','#ffffff','#c9a84c'];
  for(let i=0;i<14;i++){
    const spark=document.createElement('div');
    const angle=Math.random()*Math.PI*2;
    const dist=Math.random()*80+30;
    const size=Math.random()*4+2;
    spark.style.cssText=`
      position:fixed;
      left:${e.clientX}px;
      top:${e.clientY}px;
      width:${size}px;height:${size}px;
      border-radius:50%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      pointer-events:none;
      z-index:99999;
      box-shadow:0 0 6px currentColor;
    `;
    document.body.appendChild(spark);
    spark.animate([
      {transform:'translate(-50%,-50%) translate(0,0)',opacity:1},
      {transform:`translate(-50%,-50%) translate(${Math.cos(angle)*dist}px,${Math.sin(angle)*dist}px)`,opacity:0}
    ],{duration:600,easing:'ease-out'}).onfinish=()=>spark.remove();
  }
});

// ─── BANKAI EASTER EGG (press B) ───
let bankaiActive=false;
document.addEventListener('keydown',e=>{
  if(e.key==='b'||e.key==='B'){
    bankaiActive=!bankaiActive;
    document.body.style.filter=bankaiActive?
      'hue-rotate(30deg) brightness(1.1) contrast(1.05)':'';
    if(bankaiActive){
      const flash=document.createElement('div');
      flash.style.cssText='position:fixed;inset:0;background:white;z-index:99999;pointer-events:none;';
      document.body.appendChild(flash);
      flash.animate([{opacity:1},{opacity:0}],{duration:400}).onfinish=()=>flash.remove();
    }
  }
});
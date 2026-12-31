const PASSWORD="20/12/2006";
const screens=[...document.querySelectorAll(".screen")];
function show(id){screens.forEach(s=>s.classList.toggle("active",s.id===id));window.scrollTo({top:0,behavior:"smooth"});setTimeout(reveal,80);if(id==="countdown")updateCountdown();}
function reveal(){document.querySelectorAll(".screen.active .reveal").forEach((el,i)=>setTimeout(()=>el.classList.add("show"),i*130));}
document.getElementById("unlock").addEventListener("click",unlock);
document.getElementById("password").addEventListener("keydown",e=>{if(e.key==="Enter")unlock()});
function unlock(){const v=document.getElementById("password").value.trim();if(v===PASSWORD){document.getElementById("passError").textContent="";show("welcome");burst(30)}else{document.getElementById("passError").textContent="مش دي كلمة السر يا نسمتي… جرّبي تاني ❤️";document.getElementById("password").animate([{transform:"translateX(0)"},{transform:"translateX(-7px)"},{transform:"translateX(7px)"},{transform:"translateX(0)"}],{duration:260});}}
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.go)));
document.getElementById("restart").addEventListener("click",()=>show("gate"));
document.querySelectorAll(".wish-star").forEach(s=>s.addEventListener("click",()=>{document.getElementById("wishText").textContent=s.dataset.wish;s.style.color="#fff";burst(16)}));
const target=new Date("2027-01-01T00:00:00");
function updateCountdown(){let diff=Math.max(0,target-Date.now());let d=Math.floor(diff/86400000);let h=Math.floor(diff/3600000)%24;let m=Math.floor(diff/60000)%60;let sec=Math.floor(diff/1000)%60;["days","hours","minutes","seconds"].forEach((id,i)=>document.getElementById(id).textContent=String([d,h,m,sec][i]).padStart(2,"0"));if(diff===0)document.getElementById("countMessage").textContent="السنة الجديدة وصلت… يا رب تكون سنة حلوة عليكي يا نسمة.";}
setInterval(updateCountdown,1000);updateCountdown();
function burst(count=55){const holder=document.getElementById("fireworks");for(let i=0;i<count;i++){let el=document.createElement("i");el.className="spark";let a=Math.random()*Math.PI*2,dist=50+Math.random()*180;el.style.left=(30+Math.random()*40)+"%";el.style.top=(25+Math.random()*45)+"%";el.style.setProperty("--x",Math.cos(a)*dist+"px");el.style.setProperty("--y",Math.sin(a)*dist+"px");el.style.color=["#f8d99b","#eab6d2","#c9b7ff","#fff1d5"][i%4];holder.appendChild(el);setTimeout(()=>el.remove(),1600)}}
document.getElementById("fireBtn").addEventListener("click",()=>burst(110));
const music=document.getElementById("music"),soundBtn=document.getElementById("soundBtn");soundBtn.addEventListener("click",async()=>{try{if(music.paused){await music.play();soundBtn.innerHTML="♫ <span>إيقاف</span>"}else{music.pause();soundBtn.innerHTML="♫ <span>الصوت</span>"}}catch(e){soundBtn.querySelector("span").textContent="أضيفي music.mp3"}});
// Starfield canvas: lightweight, responsive, no external libraries.
const canvas=document.getElementById("sky"),ctx=canvas.getContext("2d");let stars=[];
function resize(){let dpr=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);stars=Array.from({length:Math.min(190,Math.floor(innerWidth*innerHeight/6500))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.35+.25,a:Math.random()*.65+.2,v:Math.random()*.008+.002}));}
function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);for(const s of stars){s.a+=s.v;if(s.a>.9||s.a<.15)s.v*=-1;ctx.globalAlpha=s.a;ctx.fillStyle="#fff0cf";ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;requestAnimationFrame(draw)}addEventListener("resize",resize);resize();draw();reveal();
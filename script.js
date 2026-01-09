const book = document.getElementById("book");

const pageFlip = new St.PageFlip(book,{
  width:380,
  height:560,
  size:"stretch",
  maxShadowOpacity:0.5,
  mobileScrollSupport:true
});

pageFlip.loadFromHTML(document.querySelectorAll(".page"));

pageFlip.on("flip",()=>{
  document.getElementById("flipSound").play();
  document.body.style.animation="bgFade 1s";
});

/* Load month pages */
document.querySelectorAll(".page").forEach(page=>{
  fetch(page.dataset.src)
    .then(res=>res.text())
    .then(data=>page.innerHTML=data);
});

/* Floating hearts */
const floating=document.getElementById("floating");
const icons=["❤️","🌸","🌹"];

setInterval(()=>{
  const s=document.createElement("span");
  s.innerText=icons[Math.floor(Math.random()*icons.length)];
  s.style.left=Math.random()*100+"vw";
  s.style.fontSize=(16+Math.random()*10)+"px";
  s.style.animationDuration=(6+Math.random()*6)+"s";
  floating.appendChild(s);
  setTimeout(()=>s.remove(),12000);
},600);

/* Cursor sparkle */
document.addEventListener("mousemove",e=>{
  const d=document.createElement("div");
  d.style.position="fixed";
  d.style.left=e.clientX+"px";
  d.style.top=e.clientY+"px";
  d.style.width="5px";
  d.style.height="5px";
  d.style.borderRadius="50%";
  d.style.background="rgba(255,150,200,0.8)";
  d.style.pointerEvents="none";
  d.style.zIndex="9999";
  document.body.appendChild(d);
  setTimeout(()=>d.remove(),300);
});
(function(){
  var key="dynalite-contact-popup";
  var box=document.getElementById("contact-popup");
  if(!box) return;
  try{ if(sessionStorage.getItem(key)==="1") return; }catch(e){}
  function shut(){ try{sessionStorage.setItem(key,"1");}catch(e){} box.hidden=true; document.body.style.overflow=""; }
  box.addEventListener("click",function(ev){ if(ev.target===box) shut(); });
  box.querySelectorAll("[data-close]").forEach(function(el){ el.addEventListener("click",shut); });
  document.addEventListener("keydown",function(ev){ if(ev.key==="Escape"&&!box.hidden) shut(); });
  setTimeout(function(){ box.hidden=false; document.body.style.overflow="hidden"; var x=box.querySelector("[data-close]"); if(x) x.focus(); }, 800);
})();

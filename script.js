
/*   Mobile navigation*/
(() => {
  "use strict";
  const menu=document.querySelector(".menu-toggle");
  const nav=document.querySelector("#navigation");
  if(!menu||!nav)return;
  const mobile=window.matchMedia("(max-width:760px)");
  function setOpen(open){
    nav.classList.toggle("is-open",open);
    menu.setAttribute("aria-expanded",String(open));
    menu.textContent=open?"Close":"Menu";
  }
  function sync(){
    menu.hidden=!mobile.matches;
    setOpen(false);
  }
  menu.addEventListener("click",()=>setOpen(menu.getAttribute("aria-expanded")!=="true"));
  nav.addEventListener("click",event=>{
    if(mobile.matches&&event.target.closest("a"))setOpen(false);
  });
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&menu.getAttribute("aria-expanded")==="true"){
      setOpen(false);
      menu.focus();
    }
  });
  if(mobile.addEventListener)mobile.addEventListener("change",sync);
  else mobile.addListener(sync);
  document.documentElement.classList.add("js");
  sync();
})();

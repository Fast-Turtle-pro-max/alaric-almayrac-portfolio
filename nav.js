document.addEventListener("DOMContentLoaded",function(){
  var fr=document.documentElement.lang==="fr";
  var b=document.getElementById("menu-toggle"),h=document.querySelector(".site-header");
  if(b&&h){b.addEventListener("click",function(){var o=h.classList.toggle("open");b.setAttribute("aria-expanded",o);});}
  /* Si aucune application mail n'est configurée, le lien mailto ne fait rien : on copie donc aussi l'adresse. */
  function toast(t){var d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},4000);}
  document.querySelectorAll("a.pill[href^='mailto:'],a.btn[href^='mailto:']").forEach(function(a){
    a.addEventListener("click",function(){
      var addr=a.getAttribute("href").replace("mailto:","").split("?")[0];
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(addr).then(function(){toast((fr?"Adresse copiée : ":"Email address copied: ")+addr)}).catch(function(){toast(addr)});
      }else{toast(addr)}
    });
  });
  /* Les points de la frise et des niveaux de langues apparaissent un à un au défilement */
  if(document.documentElement.classList.contains("fx")){
    var io=new IntersectionObserver(function(es){
      var k=0;
      es.forEach(function(e){
        if(e.isIntersecting){e.target.style.setProperty("--d",(k*140)+"ms");k++;e.target.classList.add("in");io.unobserve(e.target);}
      });
    },{threshold:0.4,rootMargin:"0px 0px -8% 0px"});
    document.querySelectorAll(".timeline .item,.lv .row").forEach(function(el){io.observe(el)});
  }
  /* Ombre sous le menu quand la page défile */
  if(h){var sc=function(){h.classList.toggle("scrolled",window.scrollY>4)};sc();addEventListener("scroll",sc,{passive:true});}
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Mémoriser le choix de langue (clic sur EN / FR) */
  document.querySelectorAll(".lang a").forEach(function(a){
    var set=function(){try{localStorage.setItem("lang",a.getAttribute("hreflang"))}catch(e){}};
    a.addEventListener("click",set);a.addEventListener("auxclick",set);
  });
  /* Barre de progression + bouton « retour en haut » */
  var bar=document.createElement("div");bar.className="progress";bar.setAttribute("aria-hidden","true");document.body.appendChild(bar);
  var up=null;
  if(!document.getElementById("flight")){
    up=document.createElement("button");up.type="button";up.className="to-top";
    up.setAttribute("aria-label",fr?"Retour en haut":"Back to top");
    up.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    document.body.appendChild(up);
    up.addEventListener("click",function(){window.scrollTo({top:0,behavior:reduce?"auto":"smooth"})});
  }
  var tick=false;
  function prog(){
    tick=false;
    var max=document.documentElement.scrollHeight-window.innerHeight,y=window.scrollY;
    bar.style.transform="scaleX("+(max>0?Math.min(1,y/max):0)+")";
    if(up)up.classList.toggle("show",y>600&&max>window.innerHeight*1.2);
  }
  prog();
  addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(prog)}},{passive:true});
  addEventListener("resize",prog);
  /* Compteurs animés des chiffres clés */
  var figs=document.querySelectorAll(".figs b");
  if(figs.length&&!reduce&&"IntersectionObserver" in window){
    var co=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting)return;
        co.unobserve(e.target);
        var b=e.target,to=+b.dataset.to,span=b.querySelector(".n"),t0=null,delay=(+b.dataset.i)*140;
        function step(ts){
          if(t0===null)t0=ts;
          var p=Math.min(1,Math.max(0,(ts-t0-delay)/1100)),ease=1-Math.pow(1-p,3);
          span.textContent=Math.round(to*ease);
          if(p<1)requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    },{threshold:0.6});
    figs.forEach(function(b,i){
      var m=b.textContent.trim().match(/^(\d+)(.*)$/);
      if(!m)return;
      b.setAttribute("aria-label",b.textContent.trim());
      b.dataset.to=m[1];b.dataset.i=i;
      b.textContent="";
      var sp=document.createElement("span");sp.className="n";sp.setAttribute("aria-hidden","true");sp.textContent="0";
      b.appendChild(sp);b.appendChild(document.createTextNode(m[2]));
      co.observe(b);
    });
  }
});

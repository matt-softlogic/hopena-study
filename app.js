/* Wakarua public page: photo gallery and lightbox. */
(function(){
  "use strict";
  var CAPTIONS={
    1:"Port side, at anchor.",2:"Under sail.",3:"Raised port helm under the hard bimini.",
    4:"Aft cockpit lounge and table.",5:"Saloon, galley up, looking aft to the cockpit.",6:"Galley.",
    7:"Refrigeration in the galley.",8:"Owner’s berth in the starboard hull.",9:"Owner’s hull, desk and storage.",
    10:"Owner’s head.",11:"Owner’s head and shower compartment.",12:"Port guest cabin.",13:"Second port cabin.",
    14:"Port head.",15:"Port shower or second head.",16:"Owner’s-version layout drawing.",
    17:"Sailplan drawing. Class artwork, not a photograph of this boat."
  };
  var N=17, WIDE={1:1,2:1,3:1,16:1,17:1}, DRAW={16:1,17:1};
  var CREDIT=" Photo: West Coast Multihulls listing.";
  function src(i){return "photos/"+(i<10?"0":"")+i+".jpg";}
  var g=document.getElementById("gallery");
  if(g){
    var html="";
    for(var i=1;i<=N;i++){
      html+='<figure class="'+(WIDE[i]?"wide ":"")+(DRAW[i]?"draw":"")+'"><button type="button" data-lb="'+i+'" aria-label="Enlarge: '+CAPTIONS[i]+'"><img src="'+src(i)+'" alt="'+CAPTIONS[i]+'" loading="lazy"></button><span>'+CAPTIONS[i]+'</span></figure>';
    }
    g.innerHTML=html;
  }
  var lb=document.getElementById("lightbox");
  if(!lb) return;
  var img=lb.querySelector("img"), cap=lb.querySelector("figcaption"), cur=1, last=null;
  function show(i){cur=(i+N-1)%N+1; img.src=src(cur); img.alt=CAPTIONS[cur]; cap.textContent=cur+" of "+N+" · "+CAPTIONS[cur]+CREDIT;}
  function open(i){last=document.activeElement; show(i); lb.hidden=false; document.body.style.overflow="hidden"; lb.querySelector(".x").focus();}
  function close(){lb.hidden=true; document.body.style.overflow=""; if(last) last.focus();}
  document.addEventListener("click",function(e){
    var t=e.target.closest&&e.target.closest("[data-lb]");
    if(t&&!lb.contains(t)){e.preventDefault(); open(parseInt(t.getAttribute("data-lb"),10));}
  });
  lb.querySelector(".x").addEventListener("click",close);
  lb.querySelector(".prev").addEventListener("click",function(){show(cur-1);});
  lb.querySelector(".next").addEventListener("click",function(){show(cur+1);});
  lb.addEventListener("click",function(e){if(e.target===lb) close();});
  document.addEventListener("keydown",function(e){
    if(lb.hidden) return;
    if(e.key==="Escape") close(); else if(e.key==="ArrowLeft") show(cur-1); else if(e.key==="ArrowRight") show(cur+1);
  });
  var x0=null;
  lb.addEventListener("touchstart",function(e){x0=e.touches[0].clientX;},{passive:true});
  lb.addEventListener("touchend",function(e){if(x0===null) return; var dx=e.changedTouches[0].clientX-x0; if(Math.abs(dx)>40) show(cur+(dx<0?1:-1)); x0=null;});
})();

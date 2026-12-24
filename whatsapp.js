(function(){
  var t=document.getElementById("whatsappTooltip"),f=document.getElementById("whatsappFloat");
  if(!t||!f)return;
  // This file's stylesheet loads late; turn the fade on only once the label is already hidden
  window.addEventListener("load",function(){void t.offsetWidth;t.classList.add("fades")});
  // Phones are too narrow for both labels at once: wait for "Call Now" to fade out, then show this one
  function show(){t.classList.add("mobile-show");setTimeout(function(){t.classList.remove("mobile-show")},4000)}
  if(window.innerWidth<=960){
    var c=document.getElementById("callLabel");
    if(c&&!c.classList.contains("hidden")&&window.MutationObserver){
      var o=new MutationObserver(function(){if(c.classList.contains("hidden")){o.disconnect();setTimeout(show,500)}});
      o.observe(c,{attributes:true,attributeFilter:["class"]});
    }else show();
  }
  var ft=document.querySelector("footer");
  if(!ft)return;
  window.addEventListener("scroll",function(){f.classList.toggle("at-footer",ft.getBoundingClientRect().top<window.innerHeight)});
})();

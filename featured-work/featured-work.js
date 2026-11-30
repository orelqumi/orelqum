(function(){
  /* ===== EDIT YOUR PROJECTS HERE ===== */
  var PROJECTS=[
    {name:"Safi Nourish Co",cats:["Website Development"],desc:"Website for Safi Nourish Co.",tags:[],url:"https://safi-nourish-co.pages.dev/"},
    {name:"Savens Adult Family Home",cats:["Website Development"],desc:"Website for an adult family home with a contact page.",tags:[],url:"https://savensadultfamilyhome.github.io/contact.html"},
    {name:"HIT Kenya",cats:["Website Development","Branding"],desc:"Events and entertainment platform website.",tags:["Brand identity"],url:"https://hitkenyaevents-debug.github.io/hit_kenya/index.html"},
    {name:"Nuga Best",cats:["Website Development"],desc:"Website for a wellness centre on Thika Road, Nairobi.",tags:[],url:"https://nugabestnairobithikaroad-stack.github.io/nuga-best/"},
    {name:"Tusonge Digital",cats:["Website Development"],desc:"Website for a digital agency in Kenya.",tags:[],url:"https://tusongedigital.co.ke/"}
    /* Optional: add image:"your-screenshot.jpg" to any project to use your own screenshot */
  ];
  var FILTERS=["All","Website Development","Application Development","Branding","Digital Marketing","Video Production"];
  /* ==================================== */

  var grid=document.getElementById("fw-grid"),bar=document.getElementById("fw-filters");
  function shot(u){return "https://s0.wp.com/mshots/v1/"+encodeURIComponent(u)+"?w=800&h=500";}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}

  PROJECTS.forEach(function(p){
    var c=document.createElement("article");c.className="fw-card";c.dataset.cats=p.cats.join("|");
    c.innerHTML='<img class="fw-img" loading="lazy" alt="Screenshot of '+esc(p.name)+'" src="'+esc(p.image||shot(p.url))+'">'+
      '<div class="fw-body"><h3 class="fw-name">'+esc(p.name)+'</h3><p class="fw-cat">'+esc(p.cats.join(" · "))+'</p>'+
      '<p class="fw-desc">'+esc(p.desc)+'</p>'+
      (p.tags.length?'<div class="fw-tags">'+p.tags.map(function(t){return '<span class="fw-tag">'+esc(t)+'</span>';}).join("")+'</div>':"")+
      (p.url?'<a class="fw-link" href="'+esc(p.url)+'" target="_blank" rel="noopener">Visit website <span aria-hidden="true">↗</span></a>':"")+'</div>';
    grid.appendChild(c);
  });

  FILTERS.forEach(function(f,i){
    var b=document.createElement("button");b.type="button";b.className="fw-pill";b.textContent=f;
    b.setAttribute("aria-pressed",i===0?"true":"false");
    b.addEventListener("click",function(){
      bar.querySelectorAll(".fw-pill").forEach(function(x){x.setAttribute("aria-pressed","false");});
      b.setAttribute("aria-pressed","true");
      grid.querySelectorAll(".fw-card").forEach(function(c){
        var show=f==="All"||c.dataset.cats.split("|").indexOf(f)>-1;
        c.classList.toggle("fw-hide",!show);
      });
    });
    bar.appendChild(b);
  });
})();

/* Adds a cover photo to cards that had none. Layout otherwise unchanged. */
(function(){
  var H='assets/hub/', C='assets/covers/';
  var MAP=[
    ['content.html',H+'v2/card-content.webp'],
    ['codes.html',H+'v2/card-codes.webp'],
    ['specs.html',H+'v2/card-specs.webp'],
    ['products.html',H+'v2/card-products.webp'],
    ['favorites.html',H+'v2/card-fav.webp'],
    ['encyclopedia.html',C+'v2/schedules-reference.webp'],
    ['software-guide',C+'v2/software-guide.webp'],
    ['mailto:',H+'v2/card-mail.webp'],
    ['wa.me',H+'v2/card-wa.webp'],
    ['tel:',H+'v2/card-call.webp']
  ];
  var THEORY={'الشرح الكهربائي':H+'v2/card-theory-elec.webp','الشرح الميكانيكي':H+'v2/card-theory-mech.webp'};
  function src(a){
    var h=(a.getAttribute('href')||'');
    if(h.indexOf('theory.html')===0){var t=(a.querySelector('h3')||{}).textContent||'';return THEORY[t.trim()]||null;}
    if(a.classList.contains('hub-card')&&h.indexOf('favorites')<0&&!/المفضلة/.test(a.textContent))return null;
    if(a.classList.contains('hub-card')) return H+'v2/card-fav.webp';
    for(var i=0;i<MAP.length;i++) if(h.indexOf(MAP[i][0])>-1) return MAP[i][1];
    return null;
  }
  function run(){
    if(/\/(index\.html)?$/.test(location.pathname)) document.querySelectorAll('img[src*="v3/boq-fire.webp"]').forEach(function(i){i.src='assets/covers/v3/boq-fire-alnaqeeb.webp';});
    document.querySelectorAll('a.cat-card,a.lib-card,a.hub-card').forEach(function(a){
      if(a.dataset.cc||a.querySelector('img,.hub-card-media'))return;
      var s=src(a); if(!s)return; a.dataset.cc='1';
      var d=document.createElement('div'); d.className=a.classList.contains('hub-card')?'hub-card-media':'card-cover-media';
      var i=document.createElement('img'); i.src=s; i.alt=''; i.loading='lazy'; d.appendChild(i);
      a.insertBefore(d,a.firstChild);
    });
  }
  var st=document.createElement('style');
  st.textContent='.card-cover-media{margin:-1px -1px 14px;height:110px;overflow:hidden;border-radius:inherit;border-end-start-radius:0;border-end-end-radius:0}.card-cover-media img{width:100%;height:100%;object-fit:cover;display:block}';
  document.head.appendChild(st);
  run();
  document.addEventListener('DOMContentLoaded',run);
  new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true});
})();

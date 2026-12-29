(function(){
  var C = window.HO_CONFIG || {}, IG = 'https://www.instagram.com/hosurofficial';
  var $ = function(s){return document.querySelector(s)}, $$ = function(s){return [].slice.call(document.querySelectorAll(s))};
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(tag, text, props){var e=document.createElement(tag); if(text)e.textContent=text; for(var k in props)e[k]=props[k]; return e}
  function ext(href, text){return el('a', text, {href:href, target:'_blank', rel:'noopener'})}
  var safe = function(u){return /^https:\/\//.test(u||'') ? u : ''};

  $('#year').textContent = new Date().getFullYear();

  /* channels */
  var list = [['Instagram',IG,'@hosurofficial, our main page'],['YouTube',C.youtube],['WhatsApp',C.whatsappChannel],['Telegram',C.telegram],['Facebook',C.facebook],['X (Twitter)',C.twitter],['Threads','https://www.threads.com/@hosurofficial','@hosurofficial']];
  list.forEach(function(c){
    var url = safe(c[1]);
    var a = ext(url || IG, c[0]); a.appendChild(el('small', url ? (c[2] || 'Follow us') : 'Link on our Instagram profile'));
    $('#channels').appendChild(a);
    $('#social').appendChild(ext(url || IG, c[0]));
  });

  /* direct contact */
  var num = String(C.whatsapp||'').replace(/\D/g,''), mail = C.email || '';
  function line(label, value, href){
    var row = href ? ext(href) : el('div'); row.appendChild(el('span',label)); row.appendChild(el('b',value)); $('#direct').appendChild(row);
  }
  line('Instagram message','@hosurofficial','https://ig.me/m/hosurofficial');
  if(num) line('WhatsApp','+'+num,'https://wa.me/'+num);
  if(mail) line('Email',mail,'mailto:'+mail);
  line('Based in','Hosur, Tamil Nadu');

  /* enquiry */
  $$('a[data-type]').forEach(function(a){a.addEventListener('click',function(){$('#f-type').value=a.dataset.type; $('#ready').hidden=true; $('#form').hidden=false})});
  function copy(text){
    var fail=function(){var r=document.createRange(); r.selectNodeContents($('#out')); var s=getSelection(); s.removeAllRanges(); s.addRange(r); $('#status').textContent='Select and copy the text above, then paste it into your message.'};
    try{navigator.clipboard.writeText(text).then(function(){$('#status').textContent='Copied. Paste it into the chat and press send.'},fail)}catch(e){fail()}
  }
  $('#form').addEventListener('submit',function(e){
    e.preventDefault();
    var name=$('#f-name').value.trim(), phone=$('#f-phone').value.trim(), biz=$('#f-biz').value.trim(), msg=$('#f-msg').value.trim();
    var bad = !name ? ['#f-name','Add your name.'] : phone.replace(/\D/g,'').length<10 ? ['#f-phone','Add a phone number with at least 10 digits.'] : !msg ? ['#f-msg','Add a few details about your enquiry.'] : null;
    $('#err').hidden=!bad; if(bad){$('#err').textContent=bad[1]; $(bad[0]).focus(); return}
    var text='Hi HosurOfficial,\n\nEnquiry: '+$('#f-type').value+'\nName: '+name+(biz?'\nBusiness: '+biz:'')+'\nPhone: '+phone+'\n\n'+msg;
    $('#out').textContent=text; $('#status').textContent='';
    var box=$('#send'); box.textContent='';
    function btn(node,cls){node.className='btn '+(cls||''); box.appendChild(node); return node}
    if(num) btn(ext('https://wa.me/'+num+'?text='+encodeURIComponent(text),'Send on WhatsApp'),'gold');
    if(mail) btn(ext('mailto:'+mail+'?subject='+encodeURIComponent('Enquiry: '+$('#f-type').value)+'&body='+encodeURIComponent(text),'Send by email'));
    var ig=btn(ext('https://ig.me/m/hosurofficial', num?'Instagram message':'Copy and open Instagram'), num?'':'gold');
    ig.addEventListener('click',function(){copy(text)});
    var c=btn(el('button','Copy text',{type:'button'})); c.addEventListener('click',function(){copy(text)});
    var back=btn(el('button','Edit',{type:'button'})); back.addEventListener('click',function(){$('#ready').hidden=true; $('#form').hidden=false});
    $('#form').hidden=true; $('#ready').hidden=false; $('#ready').scrollIntoView({block:'center'});
  });

  /* feed filter */
  $$('.chips button').forEach(function(b){b.addEventListener('click',function(){
    $$('.chips button').forEach(function(x){x.setAttribute('aria-pressed', x===b)});
    $$('.post').forEach(function(p){p.hidden = b.dataset.f!=='all' && p.dataset.c.split(' ').indexOf(b.dataset.f)<0});
  })});

  /* Hosur, in four scripts */
  var words=$$('.tongues span'), i=0;
  if(!calm) setInterval(function(){i=(i+1)%words.length; words.forEach(function(w){w.style.transform='translateY(-'+i*100+'%)'})},2200);

  /* count up when the reach figure arrives */
  if(!calm && 'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){ if(!en[0].isIntersecting) return; io.disconnect();
      var t0=null; requestAnimationFrame(function step(t){t0=t0||t; var k=Math.min(1,(t-t0)/1600); $('#num').textContent=Math.round(132*(1-Math.pow(1-k,3))); if(k<1) requestAnimationFrame(step)});
    },{threshold:.5}); io.observe($('.big'));
  }

  /* scroll: progress, arch parallax, statement reading, nav state, mobile dock */
  var st=$('#statement');
  st.innerHTML=st.textContent.split(' ').map(function(w){return '<span>'+w.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</span>'}).join(' ');
  var spans=$$('#statement span'), arches=$$('.arch'), links=$$('nav a'), tick=false;
  function onScroll(){
    tick=false; var y=scrollY, h=innerHeight;
    $('#progress').style.transform='scaleX('+(y/Math.max(1,document.documentElement.scrollHeight-h))+')';
    $('#dock').classList.toggle('show', y>500 && $('#contact').getBoundingClientRect().top>h*.6);
    var cur=''; links.forEach(function(a){var s=$(a.getAttribute('href')); if(s.getBoundingClientRect().top<h*.4) cur=a.getAttribute('href')});
    links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')===cur)});
    if(calm) return;
    if(innerWidth>920 && y<h*1.4) arches.forEach(function(a){a.style.transform='translateY('+(y*a.dataset.speed)+'px)'});
    var r=st.getBoundingClientRect(), p=Math.min(1,Math.max(0,(h*.92-r.top)/(h*.55)));
    spans.forEach(function(s,n){s.style.opacity = n/spans.length<p ? 1 : .22});
  }
  addEventListener('scroll',function(){if(!tick){tick=true; requestAnimationFrame(onScroll)}},{passive:true});
  addEventListener('resize',onScroll); onScroll();

  /* optional integrations (hosted site only) */
  function load(src){var s=el('script',null,{src:src,async:true}); document.body.appendChild(s)}
  var reels=(C.reels||[]).filter(safe);
  if(reels.length){reels.forEach(function(u){var q=el('blockquote',null,{className:'instagram-media'}); q.setAttribute('data-instgrm-permalink',u); q.appendChild(ext(u,'View this reel on Instagram')); $('#reels').appendChild(q)}); load('https://www.instagram.com/embed.js')}
  if(/^G-[A-Z0-9]+$/.test(C.analyticsId||'')){window.dataLayer=window.dataLayer||[]; window.gtag=function(){dataLayer.push(arguments)}; gtag('js',new Date()); gtag('config',C.analyticsId); load('https://www.googletagmanager.com/gtag/js?id='+C.analyticsId)}
})();

(function(){
  var b=document.querySelector('.menubtn'), n=document.getElementById('nav');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu';});}

  // Highlight the service area in view
  var links=[].slice.call(document.querySelectorAll('.sindex a[href^="#"]'));
  if(links.length&&'IntersectionObserver' in window){
    var map={}; links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a;});
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){links.forEach(function(a){a.classList.remove('on')});var a=map[en.target.id];if(a)a.classList.add('on');}})},{rootMargin:'-30% 0px -60% 0px'});
    document.querySelectorAll('.svc').forEach(function(s){io.observe(s)});
  }

  // Quote form -> WhatsApp
  var f=document.getElementById('qform');
  if(f){
    var p=new URLSearchParams(location.search).get('service'), sel=document.getElementById('svcsel');
    if(p&&sel){var found=[].slice.call(sel.options).find(function(o){return o.text===p}); if(found){sel.value=found.value||found.text;} else {var t=f.querySelector('textarea'); if(t&&!t.value) t.value=p+': ';}}
    f.addEventListener('submit',function(ev){
      ev.preventDefault();
      var d=new FormData(f), name=(d.get('name')||'').trim(), det=(d.get('details')||'').trim(), err=document.getElementById('ferr');
      if(!name||!det){err.hidden=false; (name?f.details:f.name).focus(); return;}
      err.hidden=true;
      var lines=['Hello MMC, I would like a quote.','','Name: '+name];
      if(d.get('company'))lines.push('Company: '+d.get('company'));
      if(d.get('city'))lines.push('City/country: '+d.get('city'));
      if(d.get('service'))lines.push('Service: '+d.get('service'));
      lines.push('','Details: '+det);
      window.open('https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener');
    });
  }
})();
(function(){
  var chips=[].slice.call(document.querySelectorAll('.ichip')), out=document.getElementById('iout'), P=window.MMC_PRODUCTS||{};
  if(!chips.length||!out)return;
  function show(c){
    chips.forEach(function(x){x.classList.toggle('on',x===c);x.setAttribute('aria-pressed',x===c)});
    var names=c.dataset.p.split(', ');
    out.innerHTML='<h3>For '+c.textContent.toLowerCase()+'</h3>'+names.map(function(n){var p=P[n]||{};return '<a href="#'+(p.a||'')+'"><b>'+n+'</b><span>'+(p.d||'')+'</span></a>'}).join('');
  }
  chips.forEach(function(c){c.addEventListener('click',function(){show(c)})});
  show(chips[0]);
})();
/* ===== Booking popup ===== */
(function(){
  var btns=[].slice.call(document.querySelectorAll('[data-book]'));
  var EMAIL_ENDPOINT='https://formsubmit.co/ajax/mmuaz08303@gmail.com';
  var WA='923065335468';
  var SLOTS=['10:00','11:00','12:00','14:00','15:00','16:00','17:00','18:00'];
  var MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};

  var wrap=document.createElement('div');
  wrap.className='bk'; wrap.hidden=true;
  wrap.innerHTML=
   '<div class="bk-scrim" data-close></div>'+
   '<div class="bk-dialog" role="dialog" aria-modal="true" aria-labelledby="bk-title">'+
    '<div class="bk-bg" aria-hidden="true"><div class="bk-art"></div></div>'+
    '<div class="bk-panel">'+
     '<button class="bk-x" type="button" data-close aria-label="Close">×</button>'+
     '<div class="bk-head"><span class="bk-prod" id="bk-prod"></span><h2 id="bk-title">Book a meeting</h2><p>Pick a time that suits you. We will confirm by email or WhatsApp.</p>'+
      '<ol class="bk-steps"><li class="on">Date &amp; time</li><li>Your details</li><li>Done</li></ol></div>'+
     '<form class="bk-form" novalidate>'+
      '<section class="bk-step" data-step="1">'+
       '<div class="bkcal"><div class="cal-h"><button type="button" class="cal-nav" data-m="-1" aria-label="Previous month">‹</button><b class="cal-t"></b><button type="button" class="cal-nav" data-m="1" aria-label="Next month">›</button></div>'+
        '<div class="cal-w"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div><div class="cal-g" role="grid"></div></div>'+
       '<div class="slots"><p class="lbl">Available times <small>(Pakistan time)</small></p><div class="slot-g"></div></div>'+
       '<fieldset class="mtype"><legend class="lbl">Meeting type</legend>'+
        '<label><input type="radio" name="meeting_type" value="Google Meet video call" checked><span>Video call</span></label>'+
        '<label><input type="radio" name="meeting_type" value="WhatsApp call"><span>WhatsApp call</span></label>'+
        '<label><input type="radio" name="meeting_type" value="Office visit (Lahore)"><span>Office visit</span></label></fieldset>'+
       '<p class="bk-err" data-err="1" hidden>Choose a date and a time to continue.</p>'+
       '<div class="bk-act"><button type="button" class="btn btn-ink" data-next>Continue</button></div>'+
      '</section>'+
      '<section class="bk-step" data-step="2" hidden>'+
       '<div class="bk-when"></div>'+
       '<div class="g2"><label>Full name<input name="name" autocomplete="name" required></label><label>Company<input name="company" autocomplete="organization"></label></div>'+
       '<div class="g2"><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Phone / WhatsApp<input name="phone" type="tel" autocomplete="tel" required></label></div>'+
       '<div class="g2"><label>City or country<input name="city" autocomplete="address-level2"></label><label>Business type<select name="industry"><option value="">Choose one</option><option>Retail / supermarket</option><option>Wholesale / distribution</option><option>Manufacturing / textile</option><option>Construction / HVAC / contractor</option><option>Restaurant / cafe</option><option>Pharmacy</option><option>School / college</option><option>Hospital / clinic</option><option>Real estate</option><option>Hotel</option><option>Logistics / transport</option><option>E-commerce</option><option>Services / agency</option><option>Other</option></select></label></div>'+
       '<div class="g2"><label>Number of users<select name="users"><option>1–5</option><option>6–20</option><option>21–50</option><option>50+</option></select></label><label>Branches<select name="branches"><option>1</option><option>2–5</option><option>6+</option></select></label></div>'+
       '<label>What would you like to discuss?<textarea name="message" rows="3" placeholder="Your current software, main problems, and what you want the system to do"></textarea></label>'+
       '<input type="text" name="_honey" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">'+
       '<p class="bk-err" data-err="2" hidden>Add your name, a valid email and a phone number.</p>'+
       '<div class="bk-act"><button type="button" class="btn btn-line" data-back>Back</button><button type="submit" class="btn btn-ink">Book meeting</button></div>'+
      '</section>'+
      '<section class="bk-step bk-done" data-step="3" hidden>'+
       '<div class="tick" aria-hidden="true"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg></div>'+
       '<h3>Meeting requested</h3><p class="bk-sum"></p>'+
       '<div class="bk-act"><a class="btn btn-ink" target="_blank" rel="noopener" data-gcal>Add to Google Calendar</a><button type="button" class="btn btn-line" data-close>Close</button></div>'+
      '</section>'+
      '<section class="bk-step" data-step="4" hidden>'+
       '<h3>We could not send your request</h3><p>Your internet connection may have dropped. Send the same details on WhatsApp instead and we will confirm your meeting.</p>'+
       '<div class="bk-act"><a class="btn btn-ink" target="_blank" rel="noopener" data-wa>Send on WhatsApp</a><button type="button" class="btn btn-line" data-retry>Try again</button></div>'+
      '</section>'+
     '</form>'+
    '</div>'+
   '</div>';
  document.body.appendChild(wrap);

  var form=wrap.querySelector('form'), art=wrap.querySelector('.bk-art'), prodEl=wrap.querySelector('#bk-prod');
  var calG=wrap.querySelector('.cal-g'), calT=wrap.querySelector('.cal-t'), slotG=wrap.querySelector('.slot-g');
  var steps=[].slice.call(wrap.querySelectorAll('.bk-step')), stepLis=[].slice.call(wrap.querySelectorAll('.bk-steps li'));
  var today=new Date(); today.setHours(0,0,0,0);
  var view=new Date(today.getFullYear(),today.getMonth(),1), pick=null, slot=null, product='', lastFocus=null;

  function go(n){steps.forEach(function(s){s.hidden=s.dataset.step!=n});stepLis.forEach(function(l,i){l.classList.toggle('on',i<Math.min(n,3))});var f=wrap.querySelector('.bk-step[data-step="'+n+'"] input:not([type=radio]):not(.hp),.bk-step[data-step="'+n+'"] button');if(f&&n!=1)f.focus();}
  function fmt(d){return d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}
  function drawCal(){
    calT.textContent=MONTHS[view.getMonth()]+' '+view.getFullYear();
    var first=(new Date(view.getFullYear(),view.getMonth(),1).getDay()+6)%7, days=new Date(view.getFullYear(),view.getMonth()+1,0).getDate(), h='';
    for(var i=0;i<first;i++)h+='<span></span>';
    for(var d=1;d<=days;d++){var dt=new Date(view.getFullYear(),view.getMonth(),d), off=dt<=today||dt.getDay()===0, sel=pick&&dt.getTime()===pick.getTime();
      h+='<button type="button" class="day'+(sel?' sel':'')+'" data-d="'+d+'"'+(off?' disabled':'')+' aria-label="'+fmt(dt)+'"'+(sel?' aria-pressed="true"':'')+'>'+d+'</button>';}
    calG.innerHTML=h;
    wrap.querySelector('[data-m="-1"]').disabled=view<=new Date(today.getFullYear(),today.getMonth(),1);
  }
  function drawSlots(){
    if(!pick){slotG.innerHTML='<p class="muted">Choose a date first.</p>';return}
    var sat=pick.getDay()===6;
    slotG.innerHTML=SLOTS.filter(function(t){return !sat||t<'15:00'}).map(function(t){return '<button type="button" class="slot'+(t===slot?' sel':'')+'" data-t="'+t+'">'+t+'</button>'}).join('');
  }
  calG.addEventListener('click',function(e){var b=e.target.closest('.day');if(!b||b.disabled)return;pick=new Date(view.getFullYear(),view.getMonth(),+b.dataset.d);slot=null;drawCal();drawSlots();});
  wrap.querySelectorAll('.cal-nav').forEach(function(b){b.addEventListener('click',function(){view=new Date(view.getFullYear(),view.getMonth()+(+b.dataset.m),1);drawCal();})});
  slotG.addEventListener('click',function(e){var b=e.target.closest('.slot');if(!b)return;slot=b.dataset.t;drawSlots();});

  function when(){return fmt(pick)+' at '+slot+' (PKT)'}
  wrap.querySelector('[data-next]').addEventListener('click',function(){
    var err=wrap.querySelector('[data-err="1"]'); if(!pick||!slot){err.hidden=false;return} err.hidden=true;
    wrap.querySelector('.bk-when').innerHTML='<b>'+esc(when())+'</b><span>'+esc(form.meeting_type.value)+'</span><button type="button" data-back>Change</button>';
    go(2);
  });
  wrap.addEventListener('click',function(e){
    if(e.target.closest('[data-back]'))go(1);
    if(e.target.closest('[data-retry]'))go(2);
    if(e.target.closest('[data-close]'))close();
  });

  function gcal(){
    // chosen time is Pakistan time (UTC+5); convert to UTC for Google Calendar
    var p=slot.split(':'), s=new Date(Date.UTC(pick.getFullYear(),pick.getMonth(),pick.getDate(),+p[0]-5,+p[1])), e=new Date(s.getTime()+30*60000);
    var z=function(d){return d.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'};
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('MMC meeting: '+product)+'&dates='+z(s)+'/'+z(e)+'&details='+encodeURIComponent(form.meeting_type.value+' with MMC Financial & Technology Services about '+product+'.');
  }
  form.addEventListener('submit',function(ev){
    ev.preventDefault();
    var err=wrap.querySelector('[data-err="2"]'), ok=form.name.value.trim()&&/^\S+@\S+\.\S+$/.test(form.email.value.trim())&&form.phone.value.trim().length>6;
    if(!ok){err.hidden=false;return} err.hidden=true;
    if(form._honey.value)return;
    var btn=form.querySelector('[type=submit]'); btn.disabled=true; btn.textContent='Sending…';
    var data={_subject:'New meeting request: '+product+' – '+form.name.value.trim(),_template:'table',_captcha:'false',
      Product:product,'Meeting date & time':when(),'Meeting type':form.meeting_type.value,Name:form.name.value.trim(),Company:form.company.value,Email:form.email.value.trim(),
      'Phone / WhatsApp':form.phone.value.trim(),'City / country':form.city.value,'Business type':form.industry.value,Users:form.users.value,Branches:form.branches.value,Message:form.message.value,_replyto:form.email.value.trim()};
    var waText='Hello MMC, I would like to book a meeting about '+product+'.\nDate: '+when()+'\nType: '+form.meeting_type.value+'\nName: '+data.Name+'\nCompany: '+data.Company+'\nPhone: '+data['Phone / WhatsApp']+'\nEmail: '+data.Email+'\n'+data.Message;
    wrap.querySelector('[data-wa]').href='https://wa.me/'+WA+'?text='+encodeURIComponent(waText);
    fetch(EMAIL_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)})
     .then(function(r){return r.json().then(function(j){if(!r.ok||String(j.success)==='false')throw j;})})
     .then(function(){wrap.querySelector('.bk-sum').textContent='Thank you, '+data.Name.split(' ')[0]+'. Your '+form.meeting_type.value.toLowerCase()+' about '+product+' is requested for '+when()+'. We will confirm at '+data.Email+'.';wrap.querySelector('[data-gcal]').href=gcal();go(3);})
     .catch(function(){go(4)})
     .then(function(){btn.disabled=false;btn.textContent='Book meeting'});
  });

  function open(name,src){
    product=name; prodEl.textContent=name; lastFocus=document.activeElement;
    art.innerHTML=''; var host=src&&src.closest('article,section'), mk=host&&host.querySelector('.mk');
    if(mk){var c1=mk.cloneNode(true),c2=mk.cloneNode(true);c1.classList.add('a1');c2.classList.add('a2');art.appendChild(c1);art.appendChild(c2);}
    pick=null;slot=null;view=new Date(today.getFullYear(),today.getMonth(),1);form.reset();drawCal();drawSlots();
    wrap.querySelectorAll('.bk-err').forEach(function(x){x.hidden=true});
    go(1); wrap.hidden=false; document.documentElement.classList.add('bk-lock');
    requestAnimationFrame(function(){wrap.classList.add('in');wrap.querySelector('.bk-x').focus();});
  }
  function close(){wrap.classList.remove('in');document.documentElement.classList.remove('bk-lock');setTimeout(function(){wrap.hidden=true;if(lastFocus)lastFocus.focus();},220);}
  document.addEventListener('keydown',function(e){
    if(wrap.hidden)return;
    if(e.key==='Escape')close();
    if(e.key==='Tab'){var f=[].slice.call(wrap.querySelectorAll('.bk-panel button:not([disabled]),.bk-panel input:not(.hp),.bk-panel select,.bk-panel textarea,.bk-panel a[href]')).filter(function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
  });
  btns.forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();open(b.dataset.book,b)})});
  window.MMCBook=function(n){open(n||'a consultation',null)};
})();
/* reveal + counters */
(function(){
  var els=[].slice.call(document.querySelectorAll('.rv,.svc,.gcard,.show'));
  els.forEach(function(e){e.classList.add('rv')});
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){var el=en.target;var sib=[].slice.call(el.parentNode.children).filter(function(x){return x.classList.contains('rv')});el.style.transitionDelay=Math.min(sib.indexOf(el),5)*70+'ms';el.classList.add('in');io.unobserve(el)}})},{rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(e){io.observe(e)});
  var cs=[].slice.call(document.querySelectorAll('[data-count]'));
  var co=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;var el=en.target,to=+el.dataset.count,t0=performance.now();co.unobserve(el);
    (function step(t){var p=Math.min((t-t0)/1400,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)})(t0)})});
  cs.forEach(function(c){co.observe(c)});
})();

/* ===== MMC Assistant chat bot ===== */
(function(){
  var fab=document.querySelector('.botfab'); if(!fab) return;
  var KB=window.MMC_KB||{fin:[],tech:[],prod:[],ind:[]};
  var WA='923065335468';
  var wa=function(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t)};
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var box=document.createElement('section'); box.className='bot'; box.hidden=true; box.setAttribute('aria-label','MMC Assistant chat');
  box.innerHTML='<header class="bot-h"><div class="bot-av">M<i></i></div><div><b>MMC Assistant</b><small>Usually replies instantly</small></div><button type="button" class="bot-x" aria-label="Close chat">×</button></header>'+
   '<div class="bot-log" role="log" aria-live="polite"></div>'+
   '<div class="bot-chips"></div>'+
   '<form class="bot-in"><input type="text" placeholder="Ask about tax, ERP, apps, prices…" aria-label="Type your message" autocomplete="off"><button type="submit" aria-label="Send">➤</button></form>';
  document.body.appendChild(box);
  var log=box.querySelector('.bot-log'), chips=box.querySelector('.bot-chips'), form=box.querySelector('.bot-in'), inp=form.querySelector('input'), started=false;

  function add(html,who){var m=document.createElement('div');m.className='msg m-'+(who||'bot');m.innerHTML=html;log.appendChild(m);log.scrollTop=log.scrollHeight;return m}
  function typing(cb){var t=add('<span class="typing"><i></i><i></i><i></i></span>','bot');setTimeout(function(){t.remove();cb()},650+Math.random()*450)}
  function setChips(list){chips.innerHTML=list.map(function(c){return '<button type="button" data-q="'+esc(c)+'">'+esc(c)+'</button>'}).join('')}
  function cards(items){return '<div class="bcards">'+items.map(function(x){return '<a href="'+x.u+'"><b>'+esc(x.n)+'</b><span>'+esc(x.d)+'</span></a>'}).join('')+'</div>'}
  var actions='<div class="bacts"><button type="button" data-act="book">📅 Book a meeting</button><a href="'+wa('Hello MMC, I have a question.')+'" target="_blank" rel="noopener">💬 WhatsApp us</a></div>';

  var SYN={tax:['tax','taxes','return','returns','fbr','ntn','atl','wealth','filer','gosh','notice','withholding','wht','income','gushwara','gosh','iris'],
   salestax:['sales tax','stn','strn','pra','srb','kpra','annex','e-invoice','einvoice','invoice','invoicing'],
   books:['bookkeeping','books','accounts','accounting','ledger','hisab','hisaab','reconciliation','closing','statements','financial statements','quickbooks','xero','tally'],
   payroll:['payroll','salary','salaries','tankhwa','tankhwah','eobi','attendance','zkteco','biometric','payslip'],
   audit:['audit','auditor','internal audit','stock audit','assurance','ca','chartered'],
   secp:['secp','company','incorporation','registration','register','llp','partnership','pvt','private limited','smc','ngo'],
   software:['software','custom','develop','development','system','banwana','banwani','banana','api','automation','desktop'],
   web:['website','web','site','wordpress','shopify','ecommerce','e-commerce','store','landing','seo'],
   app:['app','apps','android','ios','mobile','flutter'],
   erp:['erp','odoo','inventory','stock','warehouse','pos','point of sale','crm','hrm'],
   ai:['ai','chatbot','bot','machine learning','power bi','dashboard','automation','zapier'],
   cloud:['cloud','hosting','server','aws','azure','deploy','backup'],
   price:['price','prices','pricing','cost','fee','fees','charges','kitna','kitne','rate','rates','budget','paise','paisay','quote','quotation'],
   contact:['contact','whatsapp','phone','number','call','email','reach','baat'],
   book:['meeting','meet','appointment','book','schedule','demo','call me','consultation'],
   where:['where','location','office','lahore','city','address','kahan'],
   hours:['time','timing','hours','open','available','kab'],
   about:['who are you','about','mmc','company','team','experience'],
   hi:['hi','hello','hey','salam','assalam','aoa','assalamualaikum','salaam'],
   thanks:['thanks','thank','shukriya','jazakallah','ok','okay','great']};
  function has(q,k){return SYN[k].some(function(w){return new RegExp('(^|[^a-z])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'($|[^a-z])').test(q)})}
  function search(q){
    var words=q.split(/[^a-z0-9]+/).filter(function(w){return w.length>2&&['the','and','for','you','can','with','what','need','want','about','mujhe','chahiye','hai','karna','karni'].indexOf(w)<0});
    if(!words.length) return [];
    var all=[].concat(KB.prod,KB.tech,KB.fin), scored=all.map(function(x){var t=(x.n+' '+x.d+' '+x.i.join(' ')).toLowerCase(),s=0;words.forEach(function(w){if(x.n.toLowerCase().indexOf(w)>=0)s+=3;else if(t.indexOf(w)>=0)s+=1});return {x:x,s:s}});
    return scored.filter(function(o){return o.s>0}).sort(function(a,b){return b.s-a.s}).slice(0,3).map(function(o){return o.x});
  }
  function find(arr,name){return arr.filter(function(x){return x.n===name})[0]}
  function reply(raw){
    var q=' '+raw.toLowerCase().trim()+' ';
    var r=null, ch=['Tax return help','Build my website','ERP for my business','Prices','Book a meeting'];
    var stem=function(w){return w.slice(0,Math.max(4,Math.min(w.length-1,6)))};
    var GEN=['software','services','service','management','business','companies','company','connector','warehouse','online','editions','other','solutions'];
    var prodHit=KB.prod.filter(function(p){return p.n.replace(/^MMC /,'').toLowerCase().split(/[^a-z]+/).some(function(w){return w.length>2&&GEN.indexOf(w)<0&&(w.length<=4?new RegExp('(^|[^a-z])'+w+'($|[^a-z])').test(q):q.indexOf(stem(w))>=0)})});
    var ind=KB.ind.filter(function(i){return i.n.toLowerCase().split(/[^a-z]+/).some(function(w){return w.length>4&&GEN.indexOf(w)<0&&q.indexOf(stem(w))>=0})})[0];
    if(has(q,'hi')&&q.length<20) r='Hi! 👋 I am the MMC Assistant. I can help with accounts, tax, audit, payroll, software, websites, apps and ERP. What do you need today?';
    else if(has(q,'thanks')&&q.length<25) {r='Happy to help! Anything else? You can also talk to our team directly.'+actions;}
    else if(has(q,'book')) {r='Let\'s set up a meeting. Pick a date and time that suits you 👇'+actions; setTimeout(function(){window.MMCBook&&window.MMCBook('a consultation')},700);}
    else if(has(q,'price')) r='Every job gets a <b>fixed quote</b> after a quick chat, so you only pay for what you need. Fees depend on scope: for example the number of transactions, branches or app screens. Tell us a little about your business and we will send a clear price, usually within a day.'+actions;
    else if(has(q,'contact')) r='You can WhatsApp us at <b>0306 5335468</b>, or book a video call, WhatsApp call or office visit in Lahore.'+actions;
    else if(has(q,'where')) r='We are based in <b>Lahore, Pakistan</b> and work online with clients across Pakistan, the UAE, UK and USA. Office visits can be booked in Lahore.'+actions;
    else if(has(q,'hours')) r='Meetings are available <b>Monday to Saturday</b>, 10:00 to 18:00 Pakistan time (Saturday until 14:00). WhatsApp messages are answered quickly.'+actions;
    else if(has(q,'about')&&!has(q,'software')) r='<b>MMC Financial &amp; Technology Services</b> is an accounting firm and a software house in one company: '+KB.fin.length+' financial service areas, '+KB.tech.length+' technology areas and 20 MMC software products. <a href="/about">More about us</a>';
    else if(prodHit.length&&prodHit.length<=3&&!has(q,'tax')&&!has(q,'web')) r='Here is the right fit for you:'+cards(prodHit)+actions;
    else if(ind) {var ps=ind.p.split(', ').map(function(n){return find(KB.prod,n)}).filter(Boolean); r='For <b>'+esc(ind.n.toLowerCase())+'</b>, most businesses start with:'+cards(ps)+actions;}
    else if(has(q,'audit')) {r='We do internal audits, stock audits, fixed asset verification and audit preparation. Statutory audits under the Companies Act are signed by ICAP-licensed firms; we prepare your records and coordinate with them.'+cards([find(KB.fin,'Audit & Assurance')].filter(Boolean));}
    else if(has(q,'salestax')) r='Sales tax is covered end to end: STRN registration (FBR, PRA, SRB, KPRA, BRA), monthly returns with Annex A and C, refunds, and FBR/PRA e-invoicing integration for your POS.'+cards([find(KB.fin,'Sales Tax Services'),find(KB.prod,'MMC E-Invoicing Connector')].filter(Boolean));
    else if(has(q,'tax')) r='We handle income tax for individuals, AOPs and companies: NTN, returns, wealth statements, ATL, withholding statements and replies to FBR notices.'+cards([find(KB.fin,'Income Tax Services')].filter(Boolean))+actions;
    else if(has(q,'payroll')) r='Payroll can run straight from your biometric attendance machine (ZKTeco), with advances, fines, overtime, salary tax and EOBI handled.'+cards([find(KB.fin,'Payroll Services'),find(KB.prod,'MMC HRM & Payroll')].filter(Boolean));
    else if(has(q,'secp')) r='We register companies (Private Ltd, SMC, Public), LLPs, partnerships and NGOs, and handle annual SECP filings.'+cards([find(KB.fin,'Corporate & SECP Services')].filter(Boolean));
    else if(has(q,'books')) r='Monthly bookkeeping, reconciliations, closing and IFRS financial statements, in QuickBooks, Xero, Odoo, Tally or your own ERP.'+cards([find(KB.fin,'Bookkeeping & Accounting'),find(KB.fin,'Financial Reporting')].filter(Boolean));
    else if(has(q,'erp')) r='Our ERP and business software range covers accounts, stock, POS, CRM and HR, set up for your business:'+cards(['MMC ERP','MMC POS','MMC CRM'].map(function(n){return find(KB.prod,n)}).filter(Boolean))+'<p class="bsm"><a href="/products">See all 20 products</a></p>';
    else if(has(q,'web')) r='We build business websites, e-commerce stores (Shopify, WooCommerce, custom), portals and landing pages, with SEO basics and WhatsApp enquiries.'+cards([find(KB.tech,'Web Development'),find(KB.tech,'Digital Marketing')].filter(Boolean))+actions;
    else if(has(q,'app')) r='Android, iOS and cross-platform (Flutter, React Native) apps, including field-staff and technician apps.'+cards([find(KB.tech,'Mobile App Development')].filter(Boolean))+actions;
    else if(has(q,'ai')) r='We build AI chatbots, Power BI dashboards and workflow automation that removes repetitive work.'+cards([find(KB.tech,'AI, Data & Automation')].filter(Boolean));
    else if(has(q,'cloud')) r='Cloud hosting on AWS, Azure and Google Cloud, server set-up, backups and migrations.'+cards([find(KB.tech,'Cloud & DevOps')].filter(Boolean));
    else if(has(q,'software')) r='Our software house builds custom software, ERP, web and mobile apps around how your business works.'+cards([find(KB.tech,'Custom Software Development'),find(KB.tech,'ERP & Business Solutions')].filter(Boolean))+actions;
    if(!r){var hits=search(q); r=hits.length?'Here is what matches your question:'+cards(hits)+actions:'I am not sure about that one yet, but our team can answer it. Send it on WhatsApp or book a quick call 👇'+actions;}
    return {html:r,chips:ch};
  }
  function ask(text){
    if(!text.trim())return; add(esc(text),'me'); inp.value=''; chips.innerHTML='';
    typing(function(){var o=reply(text);add(o.html,'bot');setChips(o.chips)});
  }
  function openBot(){
    box.hidden=false; fab.setAttribute('aria-expanded','true'); fab.classList.add('on');
    requestAnimationFrame(function(){box.classList.add('in')});
    if(!started){started=true; typing(function(){add('Hi! 👋 I am the <b>MMC Assistant</b>. Ask me anything about accounts, tax, audit, software, websites, apps or ERP. You can type in English or Roman Urdu.','bot');setChips(['Tax return help','Build my website','ERP for my business','Prices','Book a meeting','Talk to a human'])});}
    setTimeout(function(){inp.focus()},250);
  }
  function closeBot(){box.classList.remove('in');fab.setAttribute('aria-expanded','false');fab.classList.remove('on');setTimeout(function(){box.hidden=true},220);fab.focus()}
  fab.addEventListener('click',function(){box.hidden?openBot():closeBot()});
  box.querySelector('.bot-x').addEventListener('click',closeBot);
  form.addEventListener('submit',function(e){e.preventDefault();ask(inp.value)});
  box.addEventListener('click',function(e){
    var c=e.target.closest('[data-q]'); if(c){ if(c.dataset.q==='Talk to a human'){window.open(wa('Hello MMC, I would like to talk to someone.'),'_blank','noopener');return} ask(c.dataset.q);}
    if(e.target.closest('[data-act="book"]')&&window.MMCBook){window.MMCBook('a consultation')}
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!box.hidden&&document.querySelector('.bk')&&document.querySelector('.bk').hidden)closeBot()});
  setTimeout(function(){var seen=false;try{seen=!!sessionStorage.getItem('mmcbot');sessionStorage.setItem('mmcbot','1')}catch(e){} if(box.hidden&&!seen)fab.classList.add('nudge');},6000);
})();

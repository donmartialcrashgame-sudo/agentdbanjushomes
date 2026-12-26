/* DBH Agent Portal — ONE shared sidebar for every agent page. */
(function(){
  const NAV=[
    ['dashboard.html','fa-gauge-high','Overview','dashboard'],
    ['properties.html','fa-house','My Properties','propertiesNav'],
    ['add-property.html','fa-house-circle-plus','Add Property','addPropertyNav'],
    ['activity.html','fa-chart-line','Activity & Reports','activityNav'],
    ['enquiries.html','fa-flag','Complaints & Reports','enquiriesNav'],
    ['payment-result.html','fa-file-invoice-dollar','Payment Receipts',''],
    ['wallet.html','svg-wallet','Agent Wallet',''],
    ['agent-documents.html','fa-id-card','Verification',''],
    ['notifications.html','fa-bell','Notifications',''],
    ['inspection-bookings.html','fa-calendar-check','Inspection Bookings',''],
    ['settings.html','fa-user-gear','My Profile & Settings','']
  ];

  function sidebarMarkup(){
    return '<div class="agent">'+
      '<div class="avatar"><i class="fa-solid fa-user"></i></div>'+
      '<strong id="name">Loading...</strong>'+
      '<small id="email">Loading...</small>'+
      '<div class="status-row"><span class="status-dot" aria-hidden="true"></span><div class="status" id="status">PENDING</div>'+
      '<img id="verifiedBadge" class="verified-badge" src="assets/images/verified-badge.svg" alt="Verified agent badge" title="Verified agent"></div>'+
      '</div>'+
      '<nav class="nav" id="agentNav">'+
      NAV.map(function(n){
        var extra=n[3] ? ' id="'+n[3]+'"' : '';
        var icon=n[1]==='svg-wallet'?'<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h3"/></svg>':'<i class="fa-solid '+n[1]+'"></i>';
        return '<a'+extra+' href="'+n[0].replace(/\.html$/,'')+'" data-page="'+n[0]+'">'+icon+'<span>'+n[2]+'</span></a>';
      }).join('')+
      '</nav>';
  }

  function injectStyles(){
    if(document.getElementById('dbhSharedSidebarStyle')) return;
    const style=document.createElement('style');
    style.id='dbhSharedSidebarStyle';
    style.textContent=
      ':root{--dbh-blue:#0b63ce;--dbh-deep:#062b52;--dbh-soft:#eff6ff}'+
      '#dbhSidebar{background:linear-gradient(180deg,#fff 0%,#fbfdff 100%)!important;border-right:1px solid #e2e8f0!important;padding:18px 13px!important;overflow:auto!important;scrollbar-width:thin!important;box-shadow:4px 0 24px rgba(6,43,82,.035)!important}'+
      '#dbhSidebar .agent{position:relative!important;overflow:hidden!important;background:linear-gradient(145deg,#031d39 0%,#062b52 42%,#0b63ce 100%)!important;color:#fff!important;border-radius:20px!important;padding:17px!important;margin:0 0 17px!important;box-shadow:0 14px 30px rgba(6,43,82,.18)!important;animation:dbhSideCard .55s cubic-bezier(.2,.8,.2,1) both!important}'+
      '#dbhSidebar .agent:before{content:"";position:absolute;inset:-45% -20% auto auto;width:150px;height:150px;border-radius:50%;background:rgba(255,255,255,.09);filter:blur(2px);pointer-events:none!important}'+
      '#dbhSidebar .agent:after{content:"";position:absolute;left:-40px;bottom:-70px;width:150px;height:150px;border-radius:50%;background:rgba(255,255,255,.05);pointer-events:none!important}'+
      '#dbhSidebar .agent .avatar{position:relative!important;z-index:1!important;width:45px!important;height:45px!important;border-radius:14px!important;background:rgba(255,255,255,.14)!important;border:1px solid rgba(255,255,255,.16)!important;display:grid!important;place-items:center!important;margin:0 0 12px!important;font-size:18px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 8px 18px rgba(0,0,0,.12)!important;animation:dbhAvatarFloat 3.5s ease-in-out infinite!important}'+
      '#dbhSidebar .agent strong{position:relative!important;z-index:1!important;display:block!important;font-size:13px!important;line-height:1.35!important;color:#fff!important;margin:0!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}'+
      '#dbhSidebar .agent small{position:relative!important;z-index:1!important;display:block!important;font-size:9px!important;line-height:1.3!important;color:#bfdbfe!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;margin:4px 0 0!important}'+
      '#dbhSidebar .status-row{position:relative!important;z-index:1!important;display:flex!important;align-items:center!important;gap:7px!important;margin-top:11px!important}'+
      '#dbhSidebar .status-dot{width:7px!important;height:7px!important;border-radius:50%!important;background:#f59e0b!important;box-shadow:0 0 0 3px rgba(255,255,255,.1),0 0 12px rgba(245,158,11,.55)!important;flex:0 0 7px!important;animation:dbhPulse 2s ease-in-out infinite!important}'+
      '#dbhSidebar .status{position:static!important;display:inline-flex!important;align-items:center!important;width:auto!important;height:auto!important;min-height:0!important;padding:5px 8px!important;margin:0!important;border-radius:999px!important;background:rgba(255,255,255,.12)!important;border:1px solid rgba(255,255,255,.1)!important;color:#dbeafe!important;font-size:8px!important;font-weight:900!important;line-height:1!important;text-transform:uppercase!important;box-shadow:none!important;white-space:nowrap!important}'+
      '#dbhSidebar .verified-badge{display:none!important;width:29px!important;height:29px!important;max-width:29px!important;max-height:29px!important;min-width:29px!important;min-height:29px!important;object-fit:contain!important;position:static!important;margin:0 0 0 2px!important;padding:0!important;filter:drop-shadow(0 4px 8px rgba(0,0,0,.3))!important;animation:dbhBadgeIn .35s ease both!important}'+
      '#dbhSidebar .verified-badge.show{display:block!important}'+
      '#dbhSidebar .nav{display:grid!important;gap:5px!important;margin:0!important;padding:0!important;list-style:none!important}'+
      '#dbhSidebar .nav a{box-sizing:border-box!important;width:100%!important;min-height:44px!important;padding:11px 12px!important;margin:0!important;border-radius:13px!important;color:#526275!important;background:transparent!important;border:1px solid transparent!important;font-size:11px!important;font-weight:800!important;line-height:1.2!important;display:flex!important;align-items:center!important;gap:11px!important;text-decoration:none!important;position:relative!important;transition:background .2s ease,color .2s ease,transform .2s ease,box-shadow .2s ease!important;animation:dbhNavIn .35s both!important}'+
      '#dbhSidebar .nav a:nth-child(2){animation-delay:.03s!important}#dbhSidebar .nav a:nth-child(3){animation-delay:.06s!important}#dbhSidebar .nav a:nth-child(4){animation-delay:.09s!important}#dbhSidebar .nav a:nth-child(5){animation-delay:.12s!important}#dbhSidebar .nav a:nth-child(6){animation-delay:.15s!important}#dbhSidebar .nav a:nth-child(7){animation-delay:.18s!important}#dbhSidebar .nav a:nth-child(8){animation-delay:.21s!important}#dbhSidebar .nav a:nth-child(9){animation-delay:.24s!important}#dbhSidebar .nav a:nth-child(10){animation-delay:.27s!important}'+
      '#dbhSidebar .nav a:before{content:"";position:absolute;left:0;top:8px;bottom:8px;width:3px;border-radius:99px;background:var(--dbh-blue);transform:scaleY(0);transition:transform .2s ease!important}'+
      '#dbhSidebar .nav a i:first-child,#dbhSidebar .nav a>svg:first-child{width:19px!important;min-width:19px!important;height:16px!important;text-align:center!important;color:inherit!important;font-size:13px!important;transition:transform .2s ease,color .2s ease!important;flex:0 0 19px!important}#dbhSidebar .nav a>svg:first-child{display:block!important;overflow:visible!important}'+
      '#dbhSidebar .nav a span{display:block!important;flex:1!important;white-space:nowrap!important}'+
      '#dbhSidebar .nav a.active{background:linear-gradient(90deg,#eaf3ff,#f7fbff)!important;color:var(--dbh-blue)!important;border-color:#dbeafe!important;box-shadow:0 7px 18px rgba(11,99,206,.08)!important}'+
      '#dbhSidebar .nav a.active:before{transform:scaleY(1)!important}'+
      '#dbhSidebar .nav a.active i:first-child,#dbhSidebar .nav a.active>svg:first-child{transform:translateX(1px) scale(1.05)!important}'+
      '#dbhSidebar .nav a:hover{background:#f5f9ff!important;color:var(--dbh-blue)!important;transform:translateX(2px)!important}'+
      '#dbhSidebar .nav a:hover i:first-child,#dbhSidebar .nav a:hover>svg:first-child{transform:scale(1.08)!important}'+
      '#dbhSidebar .nav a.disabled{opacity:.52!important;cursor:not-allowed!important;transform:none!important}'+
      '#dbhSidebar .nav a.disabled:hover{background:transparent!important;color:#526275!important}'+
      '#dbhSidebar .nav .lock{margin-left:auto!important;color:#94a3b8!important;font-size:9px!important;width:auto!important;min-width:auto!important}'+
      '.dbh-sidebar-overlay{display:none;position:fixed;inset:72px 0 0 0;background:rgba(2,18,35,.38);backdrop-filter:blur(2px);z-index:99;opacity:0;transition:opacity .2s ease!important}'+
      '.dbh-sidebar-overlay.show{display:block;opacity:1}'+
      '@keyframes dbhSideCard{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}'+
      '@keyframes dbhNavIn{from{opacity:0;transform:translateX(-7px)}to{opacity:1;transform:none}}'+
      '@keyframes dbhAvatarFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}'+
      '@keyframes dbhPulse{0%,100%{box-shadow:0 0 0 3px rgba(255,255,255,.1),0 0 8px rgba(245,158,11,.3)}50%{box-shadow:0 0 0 4px rgba(255,255,255,.1),0 0 15px rgba(245,158,11,.7)}}'+
      '@keyframes dbhBadgeIn{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}'+
      '#dbhSidebar .nav a:hover i:first-child{animation:dbhIconPop .45s ease both!important}'+
      '#dbhSidebar .nav a.active i:first-child{animation:dbhIconFloat 2.4s ease-in-out infinite!important}'+
      '.top .iconbtn i,.top .icon i,.top-actions .icon i,.top-actions .bell i{transition:transform .2s ease,color .2s ease!important}'+
      '.top .iconbtn:hover i,.top .icon:hover i,.top-actions .icon:hover i,.top-actions .bell:hover i{transform:translateY(-2px) scale(1.08)!important}'+
      '.btn i,.paybtn i,.dismissbtn i,.hero-btn i,.quick-icon i,.staticon i,.head-icon i,.ico i,.empty i{transition:transform .25s ease!important}'+
      '.btn:hover i,.paybtn:hover i,.dismissbtn:hover i,.hero-btn:hover i,.quick-card:hover .quick-icon i,.stat:hover .staticon i,.setting-card:hover .head-icon i,.item:hover .ico i{transform:translateY(-2px) scale(1.08)!important}'+
      '.pagehead .eyebrow,.page-head .eyebrow,.welcome .eyebrow{animation:dbhEyebrow 2.8s ease-in-out infinite!important}'+
      '@keyframes dbhIconPop{0%{transform:scale(1)}45%{transform:scale(1.2) rotate(-4deg)}100%{transform:scale(1)}}'+
      '@keyframes dbhIconFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}'+
      '@keyframes dbhEyebrow{0%,100%{opacity:.82}50%{opacity:1;letter-spacing:.17em}}'+
      '#dbhSidebar.dbh-floating-sidebar{position:fixed!important;left:0!important;top:0!important;width:250px!important;height:100vh!important;z-index:100!important}#dbhSidebar.dbh-floating-sidebar~.dbh-sidebar-overlay{z-index:99!important}.dbh-floating-sidebar~.top,.dbh-floating-sidebar~.wrap{margin-left:250px!important;width:calc(100% - 250px)!important}'+
      '#dbhBottomNav{display:none}'+
      '@media(max-width:900px){#dbhSidebar{display:none!important}#dbhSidebar.open{display:none!important}.dbh-sidebar-overlay{display:none!important}#dbhBottomNav{position:fixed!important;left:0!important;right:0!important;bottom:0!important;z-index:500!important;display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:4px!important;padding:8px 8px calc(8px + env(safe-area-inset-bottom))!important;background:rgba(255,255,255,.97)!important;border-top:1px solid #dbe5f0!important;box-shadow:0 -10px 30px rgba(6,43,82,.09)!important;backdrop-filter:blur(18px)!important}#dbhBottomNav a{min-width:0!important;min-height:54px!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:4px!important;border-radius:13px!important;color:#718096!important;text-decoration:none!important;font-size:9px!important;font-weight:850!important;line-height:1.1!important}#dbhBottomNav a i{font-size:17px!important;line-height:1!important}#dbhBottomNav a.active{color:#0b63ce!important;background:#edf5ff!important}#dbhBottomNav a.disabled{opacity:.4!important;pointer-events:none!important}body{padding-bottom:calc(78px + env(safe-area-inset-bottom))!important}.top .menu-btn,.top #dbhMenu,.top .mobile-menu{display:none!important}.dbh-floating-sidebar~.wrap,.dbh-floating-sidebar~main{margin-left:0!important;width:100%!important}}'+
      '@media(prefers-reduced-motion:reduce){#dbhSidebar *,#dbhSidebar *:before,#dbhSidebar *:after{animation:none!important;transition:none!important}}';
    document.head.appendChild(style);
    const guard=document.createElement('style');guard.id='dbhSharedSidebarViewportGuard';guard.textContent="\n/* Keep the shared agent navigation inside its viewport on small screens. */\na.disabled[aria-disabled=\"true\"]{pointer-events:auto!important;cursor:not-allowed!important}#dbhSidebar{box-sizing:border-box!important;max-width:100vw!important;overscroll-behavior:contain!important}#dbhSidebar .nav a span{min-width:0!important;overflow-wrap:anywhere!important}#dbhSidebar .nav a .lock{flex:0 0 auto!important}@media(max-width:900px){#dbhSidebar{left:-275px!important;top:68px!important;width:min(260px,86vw)!important;max-width:86vw!important;height:calc(100dvh - 68px)!important;max-height:calc(100dvh - 68px)!important;padding-bottom:calc(18px + env(safe-area-inset-bottom))!important}#dbhSidebar.open{left:0!important}.dbh-sidebar-overlay{position:fixed!important;inset:68px 0 0!important;z-index:99!important;background:rgba(3,20,38,.42)!important;backdrop-filter:blur(2px)!important}}";document.head.appendChild(guard);
  }

  function init(){
    let side=document.getElementById('dbhSidebar');
    if(!side){
      side=document.createElement('aside');
      side.id='dbhSidebar';
      side.className='side';
      const shell=document.querySelector('.shell,.layout');
      if(shell) shell.insertBefore(side,shell.firstElementChild);
      else document.body.insertBefore(side,document.body.firstChild);
    }
    side.innerHTML=sidebarMarkup();

  function cleanInternalPageLinks(root){
    (root||document).querySelectorAll('a[href]').forEach(function(anchor){
      const raw=anchor.getAttribute('href');
      if(!raw||raw.charAt(0)==='#'||/^(?:[a-z]+:|\/\/)/i.test(raw))return;
      const hash=raw.indexOf('#')>=0?raw.slice(raw.indexOf('#')):'';
      const query=raw.indexOf('?')>=0?raw.slice(raw.indexOf('?'),raw.indexOf('#')>=0?raw.indexOf('#'):undefined):'';
      const path=raw.split(/[?#]/)[0];
      if(/\.html$/i.test(path))anchor.setAttribute('href',path.slice(0,-5)+query+hash);
    });
  }
  cleanInternalPageLinks();
  if(window.MutationObserver){
    const routeObserver=new MutationObserver(function(records){
      records.forEach(function(record){
        if(record.type==='attributes'&&record.target.matches&&record.target.matches('a[href]'))cleanInternalPageLinks(record.target.parentNode||document);
        record.addedNodes&&record.addedNodes.forEach(function(node){if(node.nodeType===1){if(node.matches&&node.matches('a[href]'))cleanInternalPageLinks(node.parentNode||document);else cleanInternalPageLinks(node);}});
      });
    });
    routeObserver.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});
  }

    injectStyles();
    let bottom=document.getElementById('dbhBottomNav');
    if(!bottom){bottom=document.createElement('nav');bottom.id='dbhBottomNav';bottom.setAttribute('aria-label','Main navigation');bottom.innerHTML='<a href="dashboard" data-bottom-page="dashboard.html"><i class="fa-solid fa-house"></i><span>Home</span></a><a href="properties" data-bottom-page="properties.html"><i class="fa-solid fa-building"></i><span>My Properties</span></a><a href="agent-documents" data-bottom-page="agent-documents.html"><i class="fa-solid fa-shield-halved"></i><span>Verification</span></a><a href="settings" data-bottom-page="settings.html"><i class="fa-solid fa-user"></i><span>Me</span></a>';document.body.appendChild(bottom);}

    const inLayout=!!side.closest('.shell,.layout');
    side.classList.toggle('dbh-floating-sidebar',!inLayout);

    let overlay=document.getElementById('dbhSidebarOverlay');
    if(!overlay){
      overlay=document.createElement('div');
      overlay.id='dbhSidebarOverlay';
      overlay.className='dbh-sidebar-overlay';
      document.body.appendChild(overlay);
    }
    const menu=document.getElementById('dbhMenu');
    const closeSidebar=function(){side.classList.remove('open');overlay.classList.remove('show')};
    if(!side.dataset.disabledLinksWired){side.dataset.disabledLinksWired='1';side.addEventListener('click',function(e){const link=e.target.closest('a[aria-disabled="true"]');if(link){e.preventDefault();e.stopPropagation();}});}
    if(menu && !menu.dataset.wired){
      menu.dataset.wired='1';
      menu.addEventListener('click',function(e){e.preventDefault();side.classList.toggle('open');overlay.classList.toggle('show',side.classList.contains('open'));});
    }
    if(!overlay.dataset.wired){
      overlay.dataset.wired='1';
      overlay.addEventListener('click',closeSidebar);
    }
    document.addEventListener('click',function(e){
      if(window.innerWidth<=900 && side.classList.contains('open') && !side.contains(e.target) && !menu?.contains(e.target)) closeSidebar();
    });
    window.addEventListener('resize',function(){if(window.innerWidth>900) closeSidebar();});


    const page=((location.pathname.split('/').pop()||'dashboard').toLowerCase().replace(/\.html$/,'')+'.html');
    document.querySelectorAll('#dbhSidebar nav a[data-page]').forEach(function(a){
      a.classList.toggle('active',a.dataset.page===page||(page==='view-receipt.html'&&a.dataset.page==='payment-result.html'));
    });
    const bottomActive=['properties.html','add-property.html','activity.html','activity-detail.html','enquiries.html','inspection-bookings.html'].includes(page)?'properties.html':['agent-documents.html','agent-document-view.html'].includes(page)?'agent-documents.html':['settings.html','wallet.html','withdraw.html'].includes(page)?'settings.html':'dashboard.html';
    bottom.querySelectorAll('a[data-bottom-page]').forEach(function(a){a.classList.toggle('active',a.dataset.bottomPage===bottomActive);if(a.dataset.bottomPage===bottomActive)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    bottom.addEventListener('click',function(e){const link=e.target.closest('a.disabled');if(link){e.preventDefault();e.stopPropagation();}});

    const statusEl=document.getElementById('status');
    const badge=document.getElementById('verifiedBadge');
    const dot=document.querySelector('#dbhSidebar .status-dot');
    function syncVerificationBadge(){
      const value=String(statusEl?.textContent||'').trim().toLowerCase();
      const verified=['verified','approved','active'].includes(value);
      if(badge) badge.classList.toggle('show',verified);
      if(dot){
        dot.style.background=verified?'#22c55e':value==='rejected'||value==='suspended'?'#ef4444':'#f59e0b';
      }
    }
    syncVerificationBadge();
    window.DBHAgentSidebar={
      setAccess:function(open){
        document.querySelectorAll('#dbhSidebar a[data-page]').forEach(function(link){
          const gated=['properties.html','add-property.html','activity.html','enquiries.html'].includes(link.dataset.page);
          if(!gated) return;
          let lock=link.querySelector('.lock');
          if(open){
            link.classList.remove('disabled');
            link.classList.add('unlocked');
            link.href=link.dataset.page.replace(/\.html$/,'');
            link.removeAttribute('aria-disabled');
            if(lock) lock.remove();
            if(link.dataset.page==='properties.html'){const b=bottom.querySelector('[data-bottom-page="properties.html"]');if(b)b.classList.remove('disabled');}
          }else{
            link.classList.add('disabled');
            link.classList.remove('unlocked');
            link.href='#';
            link.setAttribute('aria-disabled','true');
            if(!lock){lock=document.createElement('i');lock.className='fa-solid fa-lock lock';link.appendChild(lock);}
            if(link.dataset.page==='properties.html'){const b=bottom.querySelector('[data-bottom-page="properties.html"]');if(b)b.classList.add('disabled');}
          }
        });
      }
    };
    async function loadAgentProfile(){
      try{
        if(!window.supabase||!window.supabase.createClient) return;
        const client=window.DBHSupabaseClient||(window.DBHSupabaseClient=window.supabase.createClient('https://cpgajlsyuieeengdnamy.supabase.co','sb_publishable_fbcJT-QGKyZg0tDkpbDkOQ_CcQf2ugW'));
        const sessionResult=await client.auth.getSession();
        const session=sessionResult&&sessionResult.data&&sessionResult.data.session;
        if(!session) return;
        const uid=session.user.id;
        const schedule=await client.from('agent_working_hours').select('weekly_hours').eq('user_id',uid).maybeSingle();
        const hours=schedule.data?.weekly_hours||{};
        const scheduleReady=!schedule.error&&Object.values(hours).some(function(day){return day&&day.closed===false&&day.open&&day.close});
        const currentPage=((location.pathname.split('/').pop()||'dashboard').toLowerCase().replace(/\.html$/,'')+'.html');
        const gatedPages=['properties.html','add-property.html','activity.html','enquiries.html'];
        if(!scheduleReady&&gatedPages.includes(currentPage)){location.replace('/dashboard');return;}
        const q=await client.from('agent_applications').select('full_name,email,status,session_status,created_at').eq('user_id',uid).order('created_at',{ascending:false}).limit(1).maybeSingle();
        const a=q&&q.data;
        const nameEl=document.getElementById('name'),emailEl=document.getElementById('email');
        if(nameEl) nameEl.textContent=(a&&a.full_name)||session.user.user_metadata?.full_name||session.user.email?.split('@')[0]||'DBH Agent';
        if(emailEl) emailEl.textContent=(a&&a.email)||session.user.email||'';
        if(statusEl){const sessionStatus=String(a&&a.session_status||'active').toLowerCase();statusEl.textContent=['banned','suspended','disabled','inactive'].includes(sessionStatus)?sessionStatus.toUpperCase():String(a&&a.status||'PENDING').replaceAll('_',' ').toUpperCase();}
        syncVerificationBadge();
      }catch(err){ console.warn('DBH sidebar profile load failed:',err); }
    }
    loadAgentProfile();

    if(statusEl && window.MutationObserver){
      new MutationObserver(syncVerificationBadge).observe(statusEl,{childList:true,subtree:true,characterData:true});
    }
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init);
  else init();
})();

/* Load the reusable guide on pages using the shared agent app. */
(function(){if(document.getElementById('dbhUniversalGuideScript'))return;var s=document.createElement('script');s.id='dbhUniversalGuideScript';s.src='assets/js/page-guide.js?v=20261013-guide-all';s.defer=true;document.head.appendChild(s);})();
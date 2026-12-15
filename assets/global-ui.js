/* IMRAN Institute global controls */
(()=> {
 if(document.getElementById('ici-global-bar')) return;
 const languages=[['en','English'],['ha','Hausa'],['ar','العربية'],['fr','Français'],['es','Español'],['pt','Português'],['zh-CN','中文'],['hi','हिन्दी'],['ur','اردو'],['sw','Kiswahili'],['de','Deutsch'],['ja','日本語'],['yo','Yorùbá'],['ig','Igbo']];
 const bar=document.createElement('div');bar.id='ici-global-bar';bar.className='ici-global-bar';
 bar.innerHTML='<div class="ici-ad-banner"><span>🎓 ADMISSIONS & PROFESSIONAL TRAINING</span><a href="index.html#courses">Explore our courses and start learning today →</a></div><div class="ici-global-inner"><div class="ici-controls-spacer"></div><div class="ici-control"><label for="ici-language">🌐 Language</label><select id="ici-language" aria-label="Choose website language"></select></div><div class="ici-control"><label for="ici-theme">🎨 Theme</label><select id="ici-theme" aria-label="Choose website theme"><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></div><div id="ici-translate-engine" hidden></div></div>';
 document.body.insertBefore(bar,document.body.firstChild);
 const lang=bar.querySelector('#ici-language');
 languages.forEach(([code,name])=>{const o=document.createElement('option');o.value=code;o.textContent=name;lang.appendChild(o)});
 const theme=bar.querySelector('#ici-theme');theme.value=localStorage.getItem('ici-theme')||'system';
 const applyTheme=v=>document.body.classList.toggle('ici-dark',v==='dark'||(v==='system'&&matchMedia('(prefers-color-scheme: dark)').matches));
 applyTheme(theme.value);theme.addEventListener('change',()=>{localStorage.setItem('ici-theme',theme.value);applyTheme(theme.value)});
 matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if((localStorage.getItem('ici-theme')||'system')==='system')applyTheme('system')});
 const setCookie=(n,v)=>{document.cookie=n+'='+v+';path=/;max-age=31536000;SameSite=Lax'};
 const getCurrent=()=>{const m=document.cookie.match(/(?:^|; )googtrans=([^;]+)/);if(!m)return 'en';const p=decodeURIComponent(m[1]).split('/');return p[2]||'en'};
 lang.value=getCurrent();
 const setFounderLanguage=()=>{const ha=lang.value==='ha';document.querySelectorAll('.founder-hausa').forEach(el=>el.hidden=!ha);document.querySelectorAll('.founder-hausa-title').forEach(el=>el.hidden=!ha);document.querySelectorAll('.founder-english,.founder-english-title').forEach(el=>el.hidden=ha);};
 setFounderLanguage();
 const hideGoogleBar=()=>{document.querySelectorAll('iframe.goog-te-banner-frame,.goog-te-banner-frame.skiptranslate,body>.skiptranslate,body>.goog-te-spinner-pos').forEach(el=>{el.style.setProperty('display','none','important');el.style.setProperty('visibility','hidden','important');el.style.setProperty('height','0','important')});document.body.style.setProperty('top','0px','important');document.documentElement.style.setProperty('top','0px','important')};
 const loadTranslate=()=>{if(window.google?.translate?.TranslateElement){if(!document.querySelector('.goog-te-combo'))new google.translate.TranslateElement({pageLanguage:'en',includedLanguages:languages.filter(x=>x[0]!=='en').map(x=>x[0]).join(','),autoDisplay:false},'ici-translate-engine');return}if(document.getElementById('ici-google-translate-script'))return;window.googleTranslateElementInit=()=>{new google.translate.TranslateElement({pageLanguage:'en',includedLanguages:languages.filter(x=>x[0]!=='en').map(x=>x[0]).join(','),autoDisplay:false},'ici-translate-engine');hideGoogleBar()};const s=document.createElement('script');s.id='ici-google-translate-script';s.src='https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';s.async=true;document.head.appendChild(s)};
 lang.addEventListener('change',()=>{const code=lang.value;if(code==='en'){document.cookie='googtrans=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT';document.cookie='googtrans=;path=/;domain='+location.hostname+';expires=Thu, 01 Jan 1970 00:00:00 GMT'}else setCookie('googtrans','/en/'+code);location.reload()});
 if(lang.value==='ar'||lang.value==='ur')document.documentElement.dir='rtl';else document.documentElement.dir='ltr';
 loadTranslate();hideGoogleBar();new MutationObserver(hideGoogleBar).observe(document.documentElement,{childList:true,subtree:true});setInterval(hideGoogleBar,500);
})();
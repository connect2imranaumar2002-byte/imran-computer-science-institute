/* IMRAN Institute global language and theme controls.
   Translations are provided by Google Translate; review important/legal text before relying on machine translation. */
(()=>{
 if(document.getElementById('ici-global-bar'))return;
 const languages=[
  ['en','English'],['ha','Hausa'],['ar','العربية'],['fr','Français'],['es','Español'],
  ['pt','Português'],['zh-CN','中文'],['hi','हिन्दी'],['ur','اردو'],['sw','Kiswahili'],
  ['de','Deutsch'],['ja','日本語'],['yo','Yorùbá'],['ig','Igbo']
 ];
 const bar=document.createElement('div');bar.className='ici-global-bar';bar.id='ici-global-bar';
 bar.innerHTML='<div class="ici-global-inner"><a class="ici-promo" href="index.html#courses">IMRAN INSTITUTE · Explore courses · Build your digital future →</a><div class="ici-control"><label for="ici-language">🌐 Language</label><select id="ici-language" aria-label="Choose website language"></select></div><div class="ici-control"><label for="ici-theme">🎨 Theme</label><select id="ici-theme" aria-label="Choose website theme"><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></div><div id="ici-translate-engine" hidden></div><button class="ici-ad-dismiss" type="button" aria-label="Hide announcement" title="Hide announcement">×</button></div>';
 const first=document.body.firstElementChild;
 document.body.insertBefore(bar,first);
 const lang=bar.querySelector('#ici-language');
 languages.forEach(([code,name])=>{const o=document.createElement('option');o.value=code;o.textContent=name;lang.appendChild(o)});
 const theme=bar.querySelector('#ici-theme');
 const savedTheme=localStorage.getItem('ici-theme')||'system';theme.value=savedTheme;
 const applyTheme=value=>{const dark=value==='dark'||(value==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);document.body.classList.toggle('ici-dark',dark)};
 applyTheme(savedTheme);
 theme.addEventListener('change',()=>{localStorage.setItem('ici-theme',theme.value);applyTheme(theme.value)});
 matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if((localStorage.getItem('ici-theme')||'system')==='system')applyTheme('system')});
 bar.querySelector('.ici-ad-dismiss').addEventListener('click',()=>bar.remove());
 const setCookie=(name,value)=>{document.cookie=name+'='+value+';path=/;max-age=31536000;SameSite=Lax'};
 const chooseLanguage=code=>{
  if(code==='en'){document.cookie='googtrans=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT';document.cookie='googtrans=;path=/;domain='+location.hostname+';expires=Thu, 01 Jan 1970 00:00:00 GMT';location.reload();return}
  setCookie('googtrans','/en/'+code);
  const combo=document.querySelector('.goog-te-combo');
  if(combo){combo.value=code;combo.dispatchEvent(new Event('change'))}
  else{lang.value=code;loadTranslate()}
  if(code==='ar'||code==='ur'){document.documentElement.dir='rtl'}else{document.documentElement.dir='ltr'}
 };
 const loadTranslate=()=>{
  if(window.google?.translate?.TranslateElement){
   if(!document.querySelector('.goog-te-combo'))new google.translate.TranslateElement({pageLanguage:'en',includedLanguages:languages.map(x=>x[0]).filter(x=>x!=='en').join(','),autoDisplay:false},'ici-translate-engine');
   setTimeout(()=>{const combo=document.querySelector('.goog-te-combo');if(combo&&lang.value!=='en'){combo.value=lang.value;combo.dispatchEvent(new Event('change'))}},900);
   return;
  }
  if(document.getElementById('ici-google-translate-script'))return;
  window.googleTranslateElementInit=()=>{new google.translate.TranslateElement({pageLanguage:'en',includedLanguages:languages.map(x=>x[0]).filter(x=>x!=='en').join(','),autoDisplay:false},'ici-translate-engine');setTimeout(()=>{const combo=document.querySelector('.goog-te-combo');if(combo&&lang.value!=='en'){combo.value=lang.value;combo.dispatchEvent(new Event('change'))}},700)};
  const script=document.createElement('script');script.id='ici-google-translate-script';script.src='https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';script.async=true;document.head.appendChild(script);
 };
 lang.addEventListener('change',()=>chooseLanguage(lang.value));
 const match=document.cookie.match(/(?:^|; )googtrans=([^;]+)/);
 if(match){const parts=decodeURIComponent(match[1]).split('/');const selected=parts[2];if(languages.some(x=>x[0]===selected)){lang.value=selected;if(selected==='ar'||selected==='ur')document.documentElement.dir='rtl';}}
 loadTranslate();
})();
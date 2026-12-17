(()=>{
  if(!('speechSynthesis' in window))return;
  const synth=window.speechSynthesis;
  const personal=new URLSearchParams(location.search).get('persoenlich')==='1';
  const voiceKey='core2_personal_voice_v1';
  const preferred=/(katja|hedda|amala|elke|anna|petra|vicki|helena|helene|marlene|katrin|nicole|female|weiblich|frau)/i;
  const male=/(stefan|conrad|klaus|markus|martin|hans|yannick|ralf|male|männlich)/i;
  function germanVoices(){
    return synth.getVoices().filter(v=>/^de(?:[-_]|$)/i.test(v.lang)).sort((a,b)=>score(b)-score(a)||a.name.localeCompare(b.name,'de'));
  }
  function score(v){
    const name=v.name;
    return (preferred.test(name)?100:male.test(name)?-100:/google deutsch/i.test(name)?35:0)+(/natural|online|premium|enhanced|neural/i.test(name)?10:0);
  }
  function chosenVoice(){
    let saved='';try{saved=localStorage.getItem(voiceKey)||''}catch(e){}
    const list=germanVoices();
    return list.find(v=>v.voiceURI===saved)||list[0];
  }
  function sentence(s){
    s=String(s||'').trim();
    return s?(/[.!?…]$/.test(s)?s:s+'.'):'';
  }
  let current=null;
  function stop(){synth.cancel();current=null;}
  function clearVoiceListener(){if(window.core2VoiceListener&&typeof synth.removeEventListener==='function'){synth.removeEventListener('voiceschanged',window.core2VoiceListener);window.core2VoiceListener=null;}}
  function say(message){
    stop();
    if(!message)return;
    const u=new SpeechSynthesisUtterance(message);
    u.lang='de-DE';u.rate=0.9;u.pitch=1;
    const voices=synth.getVoices();
    const german=voices.find(v=>v.lang.toLowerCase()==='de-de')||voices.find(v=>v.lang.toLowerCase().startsWith('de'));
    if(personal){
      u.rate=0.96;u.pitch=1.04;
      const voice=chosenVoice();if(voice)u.voice=voice;
    }else if(german)u.voice=german;
    current=u;u.onend=()=>{if(current===u)current=null};
    synth.speak(u);
  }
  function question(){
    if(!train||!train.items)return;
    const q=train.items[train.index];if(!q)return;
    if(personal){
      const options=q.options.map(([letter,value])=>'Antwort '+letter+': '+sentence(value)).join(' ');
      say(sentence(q.prompt)+' '+options);return;
    }
    say('Frage '+q.n+'. '+q.prompt+'. '+q.options.map(([letter,answer])=>'Antwort '+letter+': '+answer+'.').join(' '));
  }
  function answer(){
    if(!train||!train.checked)return;
    const q=train.items[train.index];if(!q)return;
    if(personal){
      const solutions=q.answers.map(letter=>{const option=q.options.find(o=>o[0]===letter);return sentence('Antwort '+letter+': '+(option?option[1]:''))}).join(' ');
      say((q.answers.length===1?'Richtig ist: ':'Die richtigen Antworten sind: ')+solutions+' '+(q.explanation?'Zur Erklärung: '+sentence(q.explanation):'Eine zusätzliche Erklärung ist nicht hinterlegt.'));return;
    }
    const correct=q.answers.map(letter=>{const option=q.options.find(o=>o[0]===letter);return 'Antwort '+letter+': '+(option?option[1]:'')}).join('. ');
    say('Richtige Antwort: '+correct+'. Erklärung: '+(q.explanation||'Für diese Frage ist keine zusätzliche Erklärung hinterlegt.'));
  }
  window.core2ReadQuestion=question;
  window.core2ReadAnswer=answer;
  window.core2StopSpeech=stop;
  const oldRender=renderTraining;
  renderTraining=function(){
    stop();if(personal)clearVoiceListener();oldRender();
    if(!train||!train.items||!train.items[train.index])return;
    const card=app.querySelector('section.card');if(!card)return;
    const bar=document.createElement('div');bar.className='actions';
    bar.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin:14px 0';
    const btn=(label,fn)=>{const b=document.createElement('button');b.type='button';b.className='btn secondary';b.textContent=label;b.onclick=fn;bar.appendChild(b)};
    btn('🔊 Frage und Antworten vorlesen',question);
    if(train.checked)btn('🔊 Richtige Antwort + Erklärung',answer);
    btn('⏹ Stopp',stop);
    if(personal){
      const wrap=document.createElement('label');
      wrap.style.cssText='display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:14px;width:100%';
      wrap.textContent='Sprechstimme: ';
      const select=document.createElement('select');
      select.setAttribute('aria-label','Deutsche Sprechstimme wählen');
      select.style.cssText='max-width:100%;padding:8px;color:var(--text);background:var(--card);border:1px solid var(--line);border-radius:8px';
      function updateVoices(){
        const list=germanVoices(),voice=chosenVoice();select.replaceChildren();
        const auto=document.createElement('option');auto.value='';auto.textContent=list.length?(voice?'Automatisch (bevorzugt weiblich)':'Automatisch'):'Systemstimme (keine deutsche Auswahl verfügbar)';
        select.appendChild(auto);
        for(const v of list){const opt=document.createElement('option');opt.value=v.voiceURI;opt.textContent=v.name;select.appendChild(opt)}
        let saved='';try{saved=localStorage.getItem(voiceKey)||''}catch(e){}
        select.value=list.some(v=>v.voiceURI===saved)?saved:'';
      }
      select.onchange=()=>{try{localStorage.setItem(voiceKey,select.value)}catch(e){}stop();};
      updateVoices();wrap.appendChild(select);bar.appendChild(wrap);
      if(typeof synth.addEventListener==='function'){
        window.core2VoiceListener=updateVoices;synth.addEventListener('voiceschanged',updateVoices);
      }
      btn('Stimme anhören',()=>say('Hallo Sabine. Lass uns die nächste Frage in Ruhe gemeinsam durchgehen.'));
    }
    const nav=card.querySelector('.nav');if(nav)card.insertBefore(bar,nav);else card.appendChild(bar);
  };
  const oldHome=home;home=function(){stop();if(personal)clearVoiceListener();return oldHome.apply(this,arguments)};
  const oldNext=trainNext;trainNext=function(){stop();return oldNext.apply(this,arguments)};
  if(train&&train.items&&train.items[train.index])renderTraining();
})();
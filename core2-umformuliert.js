(()=>{
const REWRITES={"2":"Du unterstützt jemanden an einem älteren Linux-Rechner von deinem Windows-Laptop aus. Du sollst seinen Bildschirm sehen und direkt in seiner laufenden Sitzung helfen können. Welche Technik passt?","3":"Ein PC erreicht den Domänenserver per Ping und kommt ins Internet. Trotzdem lässt er sich nicht in die Domäne aufnehmen, weil diese angeblich unbekannt ist. Was überprüfst oder korrigierst du?","4":"In einer Firma müssen veraltete Switches ersetzt werden. Welcher Schritt gehört an den Anfang dieses Vorhabens?","5":"Nach einer Auslandsreise klappt die Anmeldung mit dem zweiten Faktor auf dem Smartphone nicht mehr. Womit beginnst du die Fehlersuche?","6":"Du suchst Sicherheitsinformationen zu einer USV. Was findest du im zugehörigen Sicherheitsdatenblatt?","7":"Beim Start erscheint plötzlich 'OS Not Found'. Am PC steckt auch ein USB-Stick. Was prüfst du zuerst?","8":"Warum werden Mitarbeitende darin geschult, BitLocker To Go zu nutzen?","9":"Eine Firma will feststellen und aufzeichnen, wer einen geschützten Bereich betritt. Welche Technik hilft?","10":"Ein Hersteller kündigt an, für eine Betriebssystemversion keine Sicherheitsupdates mehr zu liefern. Was ist der Grund?","11":"Du sollst unterschiedliche angepasste Betriebssystem-Images auf 800 Geräte mehrerer Hersteller und Nutzergruppen verteilen. Welche Methode eignet sich?","12":"Ein Angreifer schickt einem Opfer eine unerwartete betrügerische Textnachricht aufs Handy. Wie heißt diese Angriffsmethode?","13":"Die Anmeldung am zentralen Firmenportal funktioniert, aber eine einzelne Cloud-Anwendung bleibt trotz SSO unzugänglich. Was sollte der Support als Nächstes empfehlen?","14":"Mehrere Bürorechner sind nachweislich von Schadsoftware betroffen. Was ist der nächste sinnvolle Schritt des Technikers?","15":"Mit welchem Linux-Kommando lassen sich Aufgaben mit Administratorrechten ausführen?","16":"Eine frisch installierte Anwendung zeigt keine Daten vom lokalen Datenbankserver an. Mit welchem Kommandozeilenwerkzeug gehst du der Verbindung nach?","17":"Nach einem Phishing-Vorfall wurde ein betroffenes Gerät neu installiert; aktuelle Schutzsoftware und Quarantäne sind bestätigt. Was folgt im Ablauf der Vorfallsbehandlung?","18":"Eine Schwachstelle wird bereits angegriffen, obwohl es noch keinen Patch dagegen gibt. Wie nennt man das?","20":"Du möchtest die Spracheingabe unter Windows einrichten. Wo beziehungsweise mit welcher Einstellung erledigst du das?","21":"Eine Anwendung startet auf einem neuen Windows-PC nicht, weil .NET Framework 3.5 fehlt. Was ist die geeignete Abhilfe?","22":"Ein Bildbearbeitungsprogramm zeigt bestimmte Funktionen erst nach einer Anmeldung an, die der Mitarbeiter nicht hat. Wie löst du das?","23":"Firmenhandys enthalten vertrauliche Daten. Auch wenn der Verlust zunächst unbemerkt bleibt, sollen Fremde nicht darauf zugreifen können. Welche Schutzmaßnahme eignet sich?","24":"Windows 10 soll möglichst schnell auf Windows 11 aktualisiert werden, ohne persönliche Dateien zu verlieren. Welcher Weg passt?","25":"Helpdesk-Tickets enthalten oft weder Kontaktdaten noch Gerätenummern oder genaue Fehlerbeschreibungen. Welche verbindliche Maßnahme hilft dagegen?","26":"Ein Programm wird nach längerer Laufzeit immer träger, ohne abzustürzen oder eine Fehlermeldung zu zeigen. Welches Werkzeug nutzt du zur Diagnose?","27":"Welches Dateisystem ist typisch für Linux?","28":"Du möchtest alle Daten eines Datenträgers dauerhaft unlesbar machen, das Laufwerk aber anschließend weiterverwenden. Welche Methode wählst du?","29":"Seit einem Smartphone-Systemupdate öffnet sich die Firmen-Mail-App nicht mehr. Ein Neustart half nicht. Was dürfte das Problem beheben?","30":"Neben dem echten Firmen-WLAN taucht ein offenes Funknetz mit identischem Namen auf. Internet geht, interne Dateifreigaben nicht. Welche Angriffsart liegt nahe?","31":"Der Internetzugriff soll auf einem kleinen Firmenrouter nach Website-Kategorien eingeschränkt werden. Welche Routerfunktion brauchst du?","32":"Weil Beschäftigte ihre Handy-PINs weitergeben, soll eine sicherere Displaysperre eingeführt werden. Welche Technik bietet sich an?","33":"Ein getrenntes Netzlaufwerk wurde per Fernwartung repariert, ist aber am Folgetag erneut weg. Was sollte der Support nun tun?","34":"Welches Regelwerk beschreibt den Beschäftigten, was sie mit IT-Ressourcen des Unternehmens tun dürfen?","35":"Viele Arbeitsplätze sollen möglichst schnell mit einem Betriebssystem eingerichtet werden. Welche Bereitstellungsmethode ist sinnvoll?","36":"Im Homeoffice kommt jemand mit dem Firmenlaptop nicht an die Dateien im Unternehmensnetz. Welche Netzwerkeinstellung beziehungsweise Verbindung ist zu prüfen?","37":"Ein Dienst startet zunächst, beendet sich aber während eines bestimmten Ablaufs. Mit welchem Tool findest du Hinweise auf die Ursache?","38":"Bei einer Programminstallation wird ohne deutlichen Hinweis zusätzliche unerwünschte Software mitgeliefert. Wie nennt man dieses Vorgehen?"};
const personal=new URLSearchParams(location.search).get('persoenlich')==='1';
const mixedTopic='Gemischtes Training';
const rewrittenTopic='umschrieben';
const rewrite=q=>({...q,prompt:REWRITES[q.n]});
const originalStart=startTraining;
startTraining=function(topic){
 if(topic!==rewrittenTopic&&!(personal&&topic===mixedTopic))return originalStart.apply(this,arguments);
 const eligible=BANK.filter(q=>REWRITES[q.n]);
 let pool;
 if(topic===mixedTopic){
  const count=Math.min(eligible.length,Math.floor(BANK.length/2));
  const rewritten=shuffle(eligible).slice(0,count);
  const used=new Set(rewritten.map(q=>q.n));
  const originals=shuffle(BANK.filter(q=>!used.has(q.n))).slice(0,count);
  pool=[];
  for(let i=0;i<count;i++)pool.push(...shuffle([rewrite(rewritten[i]),originals[i]]));
 }else{pool=shuffle(eligible.map(rewrite));}
 if(!pool.length)return alert('Für diesen Modus sind keine Fragen vorhanden.');
 train={topic,items:pool,index:0,selected:[],checked:false,correct:0,ok:false};renderTraining();
};
const oldHome=home;
home=function(){oldHome.apply(this,arguments);const hero=app.querySelector('.hero')||app.querySelector('.card');if(!hero)return;
 const box=document.createElement('div');box.className='modecard';box.style.cssText='margin:16px auto;max-width:650px';
 if(personal){
  const count=Math.min(BANK.filter(q=>REWRITES[q.n]).length,Math.floor(BANK.length/2));
  box.innerHTML='<h3>🧠 Persönliches Fragentraining</h3><p>Originalfragen und umformulierte Fragen – mit Vorlesefunktion, Lösungen und Erklärungen.</p><div class="actions" style="flex-wrap:wrap;gap:8px"><button class="btn primary" onclick="startTraining(\'Gemischtes Training\')">50:50 – gemischte Fragen ('+(count*2)+')</button><button class="btn secondary" onclick="startTraining(\'all\')">Nur Originalfragen</button><button class="btn secondary" onclick="startTraining(\'umschrieben\')">Nur umformulierte Fragen</button></div>';
 }else{
  box.innerHTML='<h3>🧠 Wissenstest – anders gefragt</h3><p>Zusätzliche, neu formulierte Übungsfragen mit denselben Fachthemen und Lösungen. Originalfragen bleiben unverändert. Aktuell '+Object.keys(REWRITES).length+' Übungsfragen.</p><button class="btn primary" onclick="startTraining(\'umschrieben\')">Gemischte Übungsfragen starten</button>';
 }
 hero.appendChild(box);
};
const isExtra=t=>t===rewrittenTopic||t===mixedTopic;
const oldMark=markTrainProgress;markTrainProgress=function(n,t){if(isExtra(t))return;return oldMark.apply(this,arguments)};
const oldClear=clearTrainError;clearTrainError=function(n){if(train&&isExtra(train.topic))return;return oldClear.apply(this,arguments)};
const oldAdd=addTrainError;addTrainError=function(n){if(train&&isExtra(train.topic))return;return oldAdd.apply(this,arguments)};
if(personal){
 const oldRender=renderTraining;
 renderTraining=function(){
  oldRender.apply(this,arguments);
  const q=train&&train.items&&train.items[train.index];
  if(q&&isExtra(train.topic)){
   const label=app.querySelector('.qnum');
   if(label)label.textContent='FRAGE '+q.n;
   if(train.topic===rewrittenTopic){const stat=app.querySelector('.trainstat');if(stat)stat.textContent=stat.textContent.replace('umschrieben','Umformulierte Fragen');}
  }
 };
 const oldDone=trainingDone;
 trainingDone=function(){
  oldDone.apply(this,arguments);
  if(!train||!isExtra(train.topic))return;
  const actions=app.querySelector('.resultbox .actions');
  if(!actions)return;
  const again=document.createElement('button');again.className='btn primary';again.textContent='Diesen Modus erneut starten';const topic=train.topic;again.onclick=()=>startTraining(topic);actions.prepend(again);
 };
}
home();
})();
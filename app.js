// Demonstração offline: todos os valores são fictícios e gerados neste dispositivo.
const $ = id => document.getElementById(id);
const state = { channel: "CANAL A", samples: [], timer: null };
let audioContext = null;
const fmt = n => Number(n).toLocaleString("pt-BR",{maximumFractionDigits:1});
const clock = () => new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",second:"2-digit"});
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}
function playAlert(){
  if(!$("soundAlert").checked)return;
  try{
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    audioContext=audioContext||new C();if(audioContext.state==="suspended")audioContext.resume();
    const o=audioContext.createOscillator(),g=audioContext.createGain();o.type="sine";o.frequency.value=740;
    g.gain.setValueAtTime(.0001,audioContext.currentTime);g.gain.exponentialRampToValueAtTime(.09,audioContext.currentTime+.02);g.gain.exponentialRampToValueAtTime(.0001,audioContext.currentTime+.2);
    o.connect(g);g.connect(audioContext.destination);o.start();o.stop(audioContext.currentTime+.21);
  }catch(e){console.info("Áudio não disponível",e)}
}
function notify(title,body,enabled=true){
  if(!$("alertsEnabled").checked||!enabled)return;
  toast(title+" · "+body);playAlert();
  if("Notification"in window&&Notification.permission==="granted"){
    navigator.serviceWorker?.ready.then(reg=>reg.showNotification(title,{body,tag:title,icon:"icon-192.png"})).catch(()=>{});
  }
}
function makeSample(){
  const start=100+Math.random()*900, delta=(Math.random()-.48)*start*.16;
  return {time:Date.now(),volume:Math.round(200+Math.random()*9800),open:start,close:Math.max(1,start+delta)};
}
function average(items){return items.length?items.reduce((s,x)=>s+x.volume,0)/items.length:0}
function renderEvent(prefix,item){
  if(!item)return;
  $(prefix+"Volume").textContent=fmt(item.volume)+" unidades";
  $(prefix+"Time").textContent=new Date(item.time).toLocaleTimeString("pt-BR");
  const change=(item.close-item.open)/item.open*100;
  $(prefix+"Change").textContent=(change>=0?"+":"")+fmt(change)+"%";
  $(prefix+"Open").textContent=fmt(item.open);
  $(prefix+"Close").textContent=fmt(item.close);
}
function render(){
  const positives=state.samples.filter(x=>x.close>=x.open),negatives=state.samples.filter(x=>x.close<x.open);
  renderEvent("buy",positives.reduce((a,b)=>!a||b.volume>a.volume?b:a,null));
  renderEvent("sell",negatives.reduce((a,b)=>!a||b.volume>a.volume?b:a,null));
  const last=state.samples[state.samples.length-1],mean=average(state.samples.slice(0,-1));
  $("lastVolume").textContent=fmt(last.volume)+" unidades";
  $("averageVolume").textContent="Média: "+fmt(mean);
  $("volumeMeter").style.width=Math.min(100,mean?last.volume/mean*25:0)+"%";
  $("volumeComparison").textContent=mean?fmt(last.volume/mean*100)+"% da média das amostras anteriores. Valores fictícios.":"Aguardando mais amostras.";
  $("updatedAt").textContent=clock();
}
function addSample(announce=true){
  const sample=makeSample();state.samples.push(sample);if(state.samples.length>40)state.samples.shift();render();
  if(announce)notify("Nova amostra simulada",state.channel+" · "+fmt(sample.volume)+" unidades",$("updateAlert").checked);
}
function chooseChannel(name){
  state.channel=name.toUpperCase();$("activeSymbol").textContent=state.channel;
  state.samples=[];for(let i=0;i<12;i++)state.samples.push(makeSample());render();
  $("searchResults").hidden=true;$("symbolSearch").value="";
  $("statusText").textContent="Simulador ativo · "+state.channel;
  toast("Canal de demonstração alterado.");
}
function searchChannels(){
  const q=$("symbolSearch").value.trim().toUpperCase();
  const channels=["CANAL A","CANAL B","CANAL C"].filter(x=>x.includes(q));
  const box=$("searchResults");box.innerHTML="";
  channels.forEach(name=>{const b=document.createElement("button");b.className="result-item";const strong=document.createElement("strong");strong.textContent=name;const small=document.createElement("small");small.textContent="Dados fictícios";b.append(strong,small);b.addEventListener("click",()=>chooseChannel(name));box.append(b)});
  box.hidden=!channels.length;if(!channels.length)toast("Use Canal A, Canal B ou Canal C.");
}
async function enableNotifications(){
  if(!("Notification"in window)){toast("Notificações não suportadas; os avisos na tela continuam funcionando.");return}
  try{
    if(window.AudioContext||window.webkitAudioContext){const C=window.AudioContext||window.webkitAudioContext;audioContext=audioContext||new C();if(audioContext.state==="suspended")await audioContext.resume()}
    const permission=await Notification.requestPermission();
    toast(permission==="granted"?"Permissão de notificação concedida.":"Permissão não concedida.");
    if(permission==="granted")notify("Teste de notificação","O aplicativo de demonstração está funcionando.");
  }catch(e){toast("Não foi possível solicitar a permissão.")}
}
$("searchButton").addEventListener("click",searchChannels);
$("symbolSearch").addEventListener("keydown",e=>{if(e.key==="Enter")searchChannels()});
$("clearSearch").addEventListener("click",()=>{$("symbolSearch").value="";$("searchResults").hidden=true});
$("enableNotifications").addEventListener("click",enableNotifications);
$("alertsButton").addEventListener("click",enableNotifications);
$("simulateFailure").addEventListener("click",()=>notify("Falha simulada","Este aviso é apenas um teste local.",$("failureAlert").checked));
if("serviceWorker"in navigator)navigator.serviceWorker.register("./sw.js").catch(()=>{});
for(let i=0;i<12;i++)state.samples.push(makeSample());
render();
if($("connectionAlert").checked)notify("Simulador iniciado","Dados fictícios carregados.",true);
state.timer=setInterval(()=>addSample(true),8000);

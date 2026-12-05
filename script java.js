// ===== CONFIG: replace null with your real values. Nothing here is guessed. =====
const CONFIG={
  transport:"serial",          // TODO "http" | "websocket" | "serial" (can also be set on the Settings page)
  endpoint:"http://192.168.4.1/api/status",           // TODO e.g. "http://192.168.4.1/api/status" (no passwords or keys in the URL)
  serialBaud:115200,         // TODO only for serial
  updateIntervalMs:1000,   // TODO
  intervalLimits:{min:null,max:null}, // TODO safe range for the update interval from firmware (page falls back to 500 to 60000 ms)
  sensor:"MLX90614",
  // JSON key in each ESP32 message for each reading. Leave null if the firmware does not send it.
  fields:{temperature:"temperature",voltage:null,current:null,soc:null,cellTemps:null,mode:"mode",outputs:"outputs",battery:null},
  units:{temperature:"°C",voltage:null,current:null}, // TODO e.g. "°C","V","A"
  warningLimit:null, criticalLimit:null,              // TODO same unit as temperature
  // Battery options: ONLY batteries your firmware/project documents support. Each entry:
  // {id (the value the ESP32 reports), name, chemistry, description, nominalVoltage, capacityAh, series, parallel,
  //  sensors (text), warningLimit, criticalLimit, units:{temperature,voltage,current}, readings:["temperature",…],
  //  configPayload:{…} (ONLY if the ESP32 must be told; omit for website-only)}. Use null for anything unconfirmed.
  batteries:[
   {"id": "ola-s1x-s1pro-old", "name": "Ola Electric · S1 X, S1 Pro (older)", "chemistry": "NMC, 2170", "description": "Temperature references supplied by the project owner. Warning and critical limits are calculated from the outer surface danger sign (critical = that value, warning = 5 °C below). You can override them on this page.", "references": [{"label": "Inner self-heating reference", "value": "90 °C"}, {"label": "Inner thermal runaway range", "value": "150 °C"}, {"label": "Outer surface danger sign", "value": "Above 68 °C"}], "criticalLimit": 68.0, "warningLimit": 63.0, "units": {"temperature": "°C"}, "limitsNote": "calculated by this website: critical = outer surface danger value, warning = 5 °C below it"},
   {"id": "ola-s1plus-s1xplus-roadsterxplus", "name": "Ola Electric · S1 Pro+, S1 X+, Roadster X+", "chemistry": "NMC, 4680", "description": "Temperature references supplied by the project owner. Warning and critical limits are calculated from the outer surface danger sign (critical = that value, warning = 5 °C below). You can override them on this page.", "references": [{"label": "Inner self-heating reference", "value": "85 °C"}, {"label": "Inner thermal runaway range", "value": "140 °C"}, {"label": "Outer surface danger sign", "value": "Above 62 °C"}], "criticalLimit": 62.0, "warningLimit": 57.0, "units": {"temperature": "°C"}, "limitsNote": "calculated by this website: critical = outer surface danger value, warning = 5 °C below it"},
   {"id": "ather-450-rizta-nmc", "name": "Ather Energy · 450, Rizta", "chemistry": "NMC", "description": "Temperature references supplied by the project owner. Warning and critical limits are calculated from the outer surface danger sign (critical = that value, warning = 5 °C below). You can override them on this page.", "references": [{"label": "Inner self-heating reference", "value": "95 °C"}, {"label": "Inner thermal runaway range", "value": "160 °C"}, {"label": "Outer surface danger sign", "value": "Above 70 °C"}], "criticalLimit": 70.0, "warningLimit": 65.0, "units": {"temperature": "°C"}, "limitsNote": "calculated by this website: critical = outer surface danger value, warning = 5 °C below it"},
   {"id": "ather-rizta-lfp", "name": "Ather Energy · Rizta", "chemistry": "LFP", "description": "Temperature references supplied by the project owner. Warning and critical limits are calculated from the outer surface danger sign (critical = that value, warning = 5 °C below). You can override them on this page.", "references": [{"label": "Inner self-heating reference", "value": "120 °C"}, {"label": "Inner thermal runaway range", "value": "230 °C"}, {"label": "Outer surface danger sign", "value": "Above 80 °C"}], "criticalLimit": 80.0, "warningLimit": 75.0, "units": {"temperature": "°C"}, "limitsNote": "calculated by this website: critical = outer surface danger value, warning = 5 °C below it"},
   {"id": "tvs-iqube", "name": "TVS Motor · iQube", "chemistry": "NMC*", "description": "Temperature references supplied by the project owner. Warning and critical limits are calculated from the outer surface danger sign (critical = that value, warning = 5 °C below). You can override them on this page.", "references": [{"label": "Inner self-heating reference", "value": "92 °C"}, {"label": "Inner thermal runaway range", "value": "155 °C"}, {"label": "Outer surface danger sign", "value": "Above 66 °C"}], "criticalLimit": 66.0, "warningLimit": 61.0, "units": {"temperature": "°C"}, "limitsNote": "calculated by this website: critical = outer surface danger value, warning = 5 °C below it"},
   {"id": "bajaj-chetak", "name": "Bajaj Auto · Chetak", "chemistry": "NMC*", "description": "Temperature references supplied by the project owner. Warning and critical limits are calculated from the outer surface danger sign (critical = that value, warning = 5 °C below). You can override them on this page.", "references": [{"label": "Inner self-heating reference", "value": "87 °C"}, {"label": "Inner thermal runaway range", "value": "145 °C"}, {"label": "Outer surface danger sign", "value": "Above 64 °C"}], "criticalLimit": 64.0, "warningLimit": 59.0, "units": {"temperature": "°C"}, "limitsNote": "calculated by this website: critical = outer surface danger value, warning = 5 °C below it"},
   {"id": "hero-vida-v1-vx2", "name": "Hero MotoCorp · Vida V1, VX2", "chemistry": "NMC*", "description": "Temperature references supplied by the project owner. Warning and critical limits are calculated from the outer surface danger sign (critical = that value, warning = 5 °C below). You can override them on this page.", "references": [{"label": "Inner self-heating reference", "value": "100 °C"}, {"label": "Inner thermal runaway range", "value": "170 °C"}, {"label": "Outer surface danger sign", "value": "Above 72 °C"}], "criticalLimit": 72.0, "warningLimit": 67.0, "units": {"temperature": "°C"}, "limitsNote": "calculated by this website: critical = outer surface danger value, warning = 5 °C below it"},
   {"id": "ampere-magnus-nexus", "name": "Ampere (Greaves) · Magnus, Nexus", "chemistry": "LFP", "description": "Temperature references supplied by the project owner. Warning and critical limits are calculated from the outer surface danger sign (critical = that value, warning = 5 °C below). You can override them on this page.", "references": [{"label": "Inner self-heating reference", "value": "130 °C"}, {"label": "Inner thermal runaway range", "value": "250 °C"}, {"label": "Outer surface danger sign", "value": "Above 85 °C"}], "criticalLimit": 85.0, "warningLimit": 80.0, "units": {"temperature": "°C"}, "limitsNote": "calculated by this website: critical = outer surface danger value, warning = 5 °C below it"},
   {"id": "revolt-rv", "name": "Revolt · RV series", "chemistry": "NMC*", "description": "Temperature references supplied by the project owner. Warning and critical limits are calculated from the outer surface danger sign (critical = that value, warning = 5 °C below). You can override them on this page.", "references": [{"label": "Inner self-heating reference", "value": "88 °C"}, {"label": "Inner thermal runaway range", "value": "148 °C"}, {"label": "Outer surface danger sign", "value": "Above 65 °C"}], "criticalLimit": 65.0, "warningLimit": 60.0, "units": {"temperature": "°C"}, "limitsNote": "calculated by this website: critical = outer surface danger value, warning = 5 °C below it"},
   {"id": "simple-one", "name": "Simple Energy · Simple One", "chemistry": "NMC*", "description": "Temperature references supplied by the project owner. Warning and critical limits are calculated from the outer surface danger sign (critical = that value, warning = 5 °C below). You can override them on this page.", "references": [{"label": "Inner self-heating reference", "value": "80 °C"}, {"label": "Inner thermal runaway range", "value": "135 °C"}, {"label": "Outer surface danger sign", "value": "Above 60 °C"}], "criticalLimit": 60.0, "warningLimit": 55.0, "units": {"temperature": "°C"}, "limitsNote": "calculated by this website: critical = outer surface danger value, warning = 5 °C below it"}
  ],
  customBattery:null, // ONLY if firmware supports it: {limits:{nominalVoltage:{min,max},capacityAh:{…},series:{…},parallel:{…},warningLimit:{…},criticalLimit:{…}},configPayload:v=>({…})}
  coolingHardware:"none",  // your notes: no automatic cooling yet; buzzer only
  modeValues:{auto:null,manual:null},                 // TODO the exact strings your firmware reports for each mode
  // Only list controls your firmware really supports. payload is sent as JSON.
  controls:{
    autoMode:null,         // e.g. {payload:{cmd:"mode",value:"auto"}}
    manualMode:null,       // e.g. {payload:{cmd:"mode",value:"manual"}}
    outputs:[{id:"buzzer",label:"Buzzer"},{id:"fan",label:"Fan / motor"}],            // e.g. {id:"fan",label:"Fan",on:{cmd:"fan",value:1},off:{cmd:"fan",value:0}}
    setpoints:[],          // e.g. {id:"x",label:"…",min:<from firmware>,max:<from firmware>,step:1,send:v=>({cmd:"…",value:v})}
    emergencyStop:null     // only with a tested, safe firmware command: {payload:{cmd:"estop"}}
  }
};
const DEMO={units:{temperature:"°C",voltage:"V",current:"A"},warn:45,crit:55,interval:1000,
  modeValues:{auto:"auto (simulated)",manual:"manual (simulated)"},
  controls:{autoMode:{payload:{cmd:"auto"}},manualMode:{payload:{cmd:"manual"}},
    outputs:[{id:"fan",label:"Fan (simulated)",on:{cmd:"fan",v:1},off:{cmd:"fan",v:0}}],emergencyStop:null}};
// ===============================================================================
DEMO.batteries=[
 {id:"demo-a",name:"Simulated battery A (demo only)",chemistry:"Simulated",description:"Placeholder so you can preview this page. Not a real battery.",warningLimit:45,criticalLimit:55,configPayload:{cmd:"battery",id:"demo-a"}},
 {id:"demo-b",name:"Simulated battery B (demo only)",chemistry:"Simulated",description:"Placeholder with lower limits, website-only selection. Not a real battery.",warningLimit:40,criticalLimit:50}];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const H=(id,h)=>{const e=$(id);if(e&&e._h!==h){e.innerHTML=h;e._h=h;}};
const tip=t=>`<span class="tip" tabindex="0" role="note" title="${esc(t)}" aria-label="${esc(t)}">?</span>`;
const tm=t=>new Date(t).toLocaleTimeString();
let S={};try{S=JSON.parse(localStorage.getItem("evcfg")||"{}")}catch(e){}
const save=()=>{try{localStorage.setItem("evcfg",JSON.stringify(S))}catch(e){}};
const eff=k=>(S[k]!==undefined&&S[k]!==null&&S[k]!=="")?S[k]:CONFIG[k];
const M=[{k:"temperature",l:"Temperature",t:"Battery surface temperature from the MLX90614 infrared sensor."},
 {k:"voltage",l:"Voltage",t:"Pack voltage reported by the ESP32."},
 {k:"current",l:"Current",t:"Pack current. Sign convention is defined by your firmware."}];
let st={demo:false,link:"off",at:0,v:{},mode:null,out:{},soc:null,cells:null,err:"",errAt:0,lastOk:0,msgs:0,bad:0,miss:{},start:Date.now()};
let hist=[],events=[],cmds=[],acked=new Set(),conn=null,paused=null,shown=new Set(S.charts||["temperature","voltage","current"]),prev={h:null,s:null,lvl:false,mode:undefined};
const fkey=k=>st.demo?k:CONFIG.fields[k];
const mk=()=>st.demo?"demo":"live",batList=()=>st.demo?CONFIG.batteries.concat(DEMO.batteries):CONFIG.batteries;
function activeBat(){const v=(S.bat||{})[mk()];if(!v)return null;if(typeof v==="object")return v.custom;return batList().find(x=>x.id===v)||null}
const active=()=>M.filter(m=>fkey(m.k)&&(!activeBat()||!activeBat().readings||activeBat().readings.includes(m.k)));
const baseUnit=k=>(activeBat()&&activeBat().units&&activeBat().units[k])??(st.demo?DEMO.units[k]:CONFIG.units[k]);
const useF=()=>S.tu==="F"&&baseUnit("temperature")==="°C";
const cvt=(k,v)=>v==null?v:(k==="temperature"&&useF()?v*1.8+32:v);
const unit=k=>k==="temperature"&&useF()?"°F":baseUnit(k);
const fmt=(k,v)=>v==null?"MISSING":cvt(k,v).toFixed(k==="current"?2:1)+" "+(unit(k)||"(unit not set)");
const lim=()=>{const b=activeBat(),u=b&&(S.lim||{})[mk()+":"+b.id],ok=!!(u&&u.w!=null&&u.c!=null),bl=!!(b&&b.warningLimit!=null&&b.criticalLimit!=null);
 const w=ok?u.w:bl?b.warningLimit:(st.demo?DEMO.warn:CONFIG.warningLimit),c=ok?u.c:bl?b.criticalLimit:(st.demo?DEMO.crit:CONFIG.criticalLimit);
 return{w,c,iv:st.demo?DEMO.interval:eff("updateIntervalMs"),src:ok?"your limits for "+b.name:bl?(b.limitsNote||"limits defined by the battery entry"):st.demo?"demo, simulated":"CONFIG"}};
const ctl=()=>st.demo?DEMO.controls:CONFIG.controls;
const modeVals=()=>st.demo?DEMO.modeValues:CONFIG.modeValues;
function missing(){const m=[];if(st.demo)return m;const tr=eff("transport");
 if(!tr)m.push("transport");else if(tr==="serial"){if(!eff("serialBaud"))m.push("serialBaud")}else if(!eff("endpoint"))m.push("endpoint");
 if(!eff("updateIntervalMs"))m.push("updateIntervalMs");if(!CONFIG.fields.temperature)m.push("fields.temperature");
 {const l=lim();if(l.w==null||l.c==null)m.push("warning/critical limits (set them on the Select Battery page)")}return m;}
function log(type,msg,src="Website"){events.unshift({t:Date.now(),type,msg,src});if(events.length>500)events.pop();}
function status(){const c=lim();if(missing().length)return"unconfigured";
 if(!st.at||st.link==="error"||st.link==="off")return"disconnected";
 if(Date.now()-st.at>3*c.iv)return"stale";
 const v=st.v.temperature;if(v==null)return"disconnected";return v>=c.c?"critical":v>=c.w?"warning":"normal";}
const LABEL={normal:"NORMAL",warning:"WARNING",critical:"CRITICAL",disconnected:"DISCONNECTED",stale:"STALE",unconfigured:"NOT CONFIGURED"};
const NOTE={normal:"Below the warning limit.",warning:"At or above the warning limit.",critical:"At or above the critical limit.",disconnected:"No live reading. Use Reconnect.",stale:"Last reading is old. Do not rely on it.",unconfigured:"Complete the configuration before relying on this page."};
const live=s=>s==="normal"||s==="warning"||s==="critical";
function notify(t){if(!S.notify||!("Notification" in window)||Notification.permission!=="granted")return;try{new Notification("EV battery: "+t)}catch(e){}}
function track(){const s=status(),h=live(s)?"live":s;
 if(prev.h!==h&&!(prev.h===null&&h==="disconnected"))log("connection",h==="live"?"Receiving live data":h==="stale"?"Data went stale":h==="disconnected"?"Disconnected":"Configuration incomplete");
 if(h==="live"){if(prev.s!==s&&(s!=="normal"||prev.lvl)){const m="Temperature "+s+" ("+fmt("temperature",st.v.temperature)+")";log("threshold",m,"Website (configured limit)");if(s!=="normal")notify(m);}prev.lvl=s!=="normal";prev.s=s;}
 prev.h=h;}
function alerts(){const a=[],s=status();
 if(s==="warning"||s==="critical")a.push({id:"temp-"+s,lvl:s,msg:"Temperature "+fmt("temperature",st.v.temperature)+" is at or above the "+s+" limit."});
 if(s==="disconnected"&&st.at)a.push({id:"lost",lvl:"critical",msg:"Connection lost. No live data."});
 if(s==="stale")a.push({id:"stale",lvl:"warning",msg:"Data is stale."});
 if(live(s))active().forEach(m=>{if(st.v[m.k]==null)a.push({id:"miss-"+m.k,lvl:"warning",msg:m.l+" reading is missing from the latest message."})});
 const ids=new Set(a.map(x=>x.id));acked.forEach(i=>{if(!ids.has(i))acked.delete(i)});return a;}

// ---------- communication layer ----------
function ingest(raw){let o;try{o=typeof raw==="string"?JSON.parse(raw):raw}catch(e){st.bad++;return fail("Malformed message: not valid JSON.")}
 if(!o||typeof o!=="object"||Array.isArray(o)){st.bad++;return fail("Malformed message: expected a JSON object.")}
 const now=Date.now(),row={t:now};
 for(const m of active()){const v=o[fkey(m.k)];if(typeof v==="number"&&isFinite(v))row[m.k]=v;else{row[m.k]=null;st.miss[m.k]=(st.miss[m.k]||0)+1;}}
 if(row.temperature==null){st.bad++;return fail("Malformed message: temperature missing or not a number.")}
 st.v=row;st.at=now;st.lastOk=now;st.link="connected";st.err="";st.msgs++;
 st.mode=o[fkey("mode")]??null;st.batId=o[fkey("battery")]??null;const ou=o[fkey("outputs")];st.out=ou&&typeof ou==="object"?ou:{};
 const sc=o[fkey("soc")],ce=o[fkey("cellTemps")];st.soc=typeof sc==="number"?sc:null;st.cells=Array.isArray(ce)?ce:null;
 if(prev.mode!==undefined&&st.mode!==prev.mode)log("mode","Mode is now "+(st.mode??"unknown"),"ESP32 (reported mode)");prev.mode=st.mode;
 hist.push(row);if(hist.length>20000)hist.shift();track();render();}
function fail(m){st.err=m;st.errAt=Date.now();st.link="error";track();render();}
function stop(){if(conn){conn.stop();conn=null}}
function start(){stop();st.demo=$("mode").value==="demo";Object.assign(st,{link:"off",at:0,v:{},mode:null,out:{},soc:null,cells:null,err:"",msgs:0,bad:0,miss:{},start:Date.now()});
 hist=[];pend=null;batMsg=null;prev.mode=undefined;prev.h=null;prev.s=null;prev.lvl=false;paused=null;
 log("connection",st.demo?"Demo mode started (simulated data)":"Connecting to ESP32");
 if(!missing().length){st.link="connecting";const tr=eff("transport");conn=st.demo?demoConn():tr==="http"?httpConn():tr==="websocket"?wsConn():serialConn();}
 render();}
function demoConn(){let n=0,mode="auto",fan=false,bat=null;
 const id=setInterval(()=>{n++;const T=38+12*Math.sin(n/25)+Math.random()*.6;if(mode==="auto")fan=T>40;
  ingest({temperature:+T.toFixed(1),voltage:+(48.2-n*.002+Math.random()*.1).toFixed(1),current:+(12+4*Math.sin(n/9)+Math.random()*.3).toFixed(2),soc:Math.max(5,Math.round(80-n/20)),cellTemps:[T-.6,T,T+.4].map(x=>+x.toFixed(1)),mode:DEMO.modeValues[mode],outputs:{fan},battery:bat});},DEMO.interval);
 return{stop:()=>clearInterval(id),send:async p=>{if(p.cmd==="auto")mode="auto";else if(p.cmd==="manual")mode="manual";else if(p.cmd==="fan"&&mode==="manual")fan=!!p.v;else if(p.cmd==="battery")bat=p.id;return{state:"accepted",detail:"simulated, not sent to hardware"}}};}
function httpConn(){let on=true,fails=0,url=eff("endpoint"),iv=eff("updateIntervalMs");
 const tick=async()=>{if(!on)return;const c=new AbortController(),to=setTimeout(()=>c.abort(),Math.max(1500,iv));
  try{const r=await fetch(url,{signal:c.signal});if(!r.ok)throw new Error("HTTP "+r.status);ingest(await r.text());fails=st.link==="connected"?0:fails}
  catch(e){fails++;fail(e.name==="AbortError"?"Request timed out.":"Cannot reach ESP32: "+e.message+(location.protocol==="https:"?" (this page is https: allow Insecure content in the browser site settings, or use USB)":""))}finally{clearTimeout(to);if(on){if(fails>=8){on=false;fail("Stopped retrying after 8 failed attempts. Press Reconnect.")}else setTimeout(tick,Math.min(iv*2**fails,30000))}}};tick();
 return{stop:()=>{on=false},send:async p=>{const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(p)});return r.ok?{state:"accepted",detail:"firmware answered HTTP "+r.status}:{state:"rejected",detail:"firmware answered HTTP "+r.status}}};}
function wsConn(){const ws=new WebSocket(eff("endpoint"));ws.onopen=()=>{st.link="connected";render()};ws.onmessage=e=>ingest(e.data);
 ws.onerror=()=>fail("WebSocket error.");ws.onclose=()=>{if(st.link!=="error")st.link="off";track();render()};
 return{stop:()=>{ws.onclose=null;ws.close()},send:async p=>{if(ws.readyState!==1)throw new Error("socket not open");ws.send(JSON.stringify(p));return{state:"sent",detail:"no acknowledgment: firmware reply not configured"}}};}
function serialConn(){let port,w,on=true;
 if(!("serial" in navigator)){fail("Web Serial is not supported in this browser. Use Chrome or Edge on desktop.");return{stop(){},send:async()=>{throw new Error("no serial")}}}
 (async()=>{try{port=await navigator.serial.requestPort();await port.open({baudRate:+eff("serialBaud")});
  const enc=new TextEncoderStream();enc.readable.pipeTo(port.writable);w=enc.writable.getWriter();
  const dec=new TextDecoderStream();port.readable.pipeTo(dec.writable);const rd=dec.readable.getReader();let b="";
  while(on){const{value,done}=await rd.read();if(done)break;b+=value;let i;while((i=b.indexOf("\n"))>=0){const l=b.slice(0,i).trim();b=b.slice(i+1);if(l&&l[0]==="{")ingest(l)}}
 }catch(e){fail("Serial: "+e.message)}})();
 return{stop:()=>{on=false;try{port&&port.close()}catch(e){}},send:async p=>{if(!w)throw new Error("port not open");await w.write(JSON.stringify(p)+"\n");return{state:"sent",detail:"no acknowledgment: firmware reply not configured"}}};}

// ---------- controls ----------
function ask(t,yes){$("dlgText").textContent=t;$("dlg").showModal();$("dlg").onclose=()=>{if($("dlg").returnValue==="yes")yes()}}
let acts=[];
async function run(a){let r;try{const x=await conn.send(a.payload);r={ok:x.state!=="rejected",msg:a.label+": "+x.state.toUpperCase()+" ("+x.detail+")"}}catch(e){r={ok:false,msg:a.label+": FAILED to send, "+e.message}}
 cmds.unshift({t:Date.now(),...r});log("control",r.msg);render();}
function ctlHtml(){const c=ctl(),s=status(),ok=live(s)&&conn,mv=modeVals();acts=[];let h="";
 const add=(a)=>{acts.push(a);return acts.length-1};
 const isMan=c.manualMode?(mv.manual!=null&&st.mode===mv.manual):true;
 if(c.autoMode&&c.manualMode){h+=`<p>Operating mode: <b>${esc(st.mode??"unknown")}</b>${tip("Automatic: the firmware decides. Manual: you set outputs yourself.")}</p><div class="row">`+
  `<button data-a="${add({label:"Switch to automatic mode",payload:c.autoMode.payload,confirm:"Switch to automatic mode?"})}" ${ok?"":"disabled"}>Automatic</button>`+
  `<button data-a="${add({label:"Switch to manual mode",payload:c.manualMode.payload,confirm:"Switch to manual mode? Cooling will no longer be controlled automatically."})}" ${ok?"":"disabled"}>Manual</button></div>`;}
 else h+=`<p class="mu">Operating mode: <b>${esc(st.mode??"unknown")}</b>. Mode switching is not configured for this firmware.</p>`;
 if(c.outputs.length){h+=`<h2 style="margin-top:12px">Outputs${tip("State comes from the ESP32. Manual commands work only in manual mode.")}</h2>`;
  c.outputs.forEach(o=>{const v=st.out[o.id],t=v===true||v===1?"ON":v===false||v===0?"OFF":"UNKNOWN",en=ok&&isMan;
   h+=`<div class="row" style="margin:6px 0"><b>${esc(o.label)}</b> <span class="badge ${t==="ON"?"on":"off"}">${t}</span>`+
   (o.on?`<button data-a="${add({label:o.label+" on",payload:o.on})}" ${en?"":"disabled"}>Turn on</button>`:"")+
   (o.off?`<button data-a="${add({label:o.label+" off",payload:o.off,confirm:"Turn off "+o.label+"? This stops cooling."})}" ${en?"":"disabled"}>Turn off</button>`:"")+`</div>`;});
  if(c.manualMode&&!isMan)h+=`<p class="mu">Switch to manual mode to control outputs.</p>`;}
 else h+=`<p class="mu">No cooling outputs configured${CONFIG.coolingHardware==="none"&&!st.demo?" (no cooling hardware installed)":""}.</p>`;
 (c.setpoints||[]).forEach(sp=>{const okr=sp.min!=null&&sp.max!=null;h+=`<div class="row" style="margin:6px 0"><label>${esc(sp.label)} (${sp.min??"?"} to ${sp.max??"?"})<input type="number" id="sp-${esc(sp.id)}" step="${sp.step||1}"></label><button data-sp="${acts.length}" ${ok&&okr?"":"disabled"}>Apply</button></div>`+(okr?"":`<p class="mu">Not configured: safe min/max from firmware required.</p>`);acts.push({sp})});
 if(c.emergencyStop&&!st.demo)h+=`<p><button class="danger" data-a="${add({label:"Emergency stop",payload:c.emergencyStop.payload,confirm:"Trigger EMERGENCY STOP? This shuts the system down."})}" ${ok?"":"disabled"}>EMERGENCY STOP</button></p>`;
 else h+=`<p class="mu">Emergency stop: not available (no tested firmware command configured).</p>`;
 h+=`<p><button data-rc="1">Reconnect</button></p>`;
 if(!ok)h+=`<p class="s-disconnected">Controls are disabled until live data is flowing.</p>`;return h;}

// ---------- render ----------
const PAGES=["overview","battery","live","controls","alerts","history","settings","diag"],NAMES=["Overview","Select Battery","Live Monitoring","Controls","Alerts and Events","History and Reports","Settings","Diagnostics"];
const page=()=>PAGES.includes(location.hash.slice(1))?location.hash.slice(1):"overview";
function rows(){const end=paused||Date.now(),r=+$("range").value;return hist.filter(h=>h.t<=end&&(r===0||h.t>=end-r));}
function stat(rs,k){const v=rs.map(r=>r[k]).filter(x=>x!=null);return v.length?{n:v.length,min:Math.min(...v),max:Math.max(...v),avg:v.reduce((a,b)=>a+b,0)/v.length}:null;}
function render(){const s=status(),p=page(),L=lim(),m=missing();
 document.querySelectorAll("section[id^=p-]").forEach(e=>e.hidden=e.id!=="p-"+p);
 H("nav",PAGES.map((x,i)=>`<a href="#${x}" ${x===p?'aria-current="page"':""}>${NAMES[i]}</a>`).join(""));
 $("demoBanner").hidden=!st.demo;$("cfgBanner").hidden=!m.length;$("cfgBanner").textContent=m.length?"Live mode needs: "+m.join(", ")+". Set them in CONFIG or on the Settings page.":"";
 $("err").hidden=!st.err;$("err").textContent=st.err?st.err+" (at "+tm(st.errAt)+")":"";
 const show=k=>S.layout!=="custom"||!(S.hide||{})[k];
 const al=alerts(),un=al.filter(a=>!acked.has(a.id));
 const fresh=st.demo&&st.at?"SIMULATED":live(s)?"LIVE":s==="stale"?"STALE":"NO DATA";
 const tcls=live(s)||s==="stale"?"s-"+s:"s-disconnected";
 let o=`<div class="panel s-${s}" style="grid-column:1/-1"><h2>Battery temperature${tip(M[0].t)}</h2><div class="row" style="justify-content:space-between"><div><div class="big ${tcls}">${s==="disconnected"||s==="unconfigured"?"--":fmt("temperature",st.v.temperature)}</div><span class="badge s-${s}">${LABEL[s]}</span> <span class="mu">${NOTE[s]}</span></div>`+
  `<div class="ring ${live(s)?"s-"+s:""}" style="--p:${live(s)&&L.c?Math.min(1,Math.max(0,st.v.temperature/L.c))*360:0}deg" role="img" aria-label="Temperature as a share of the critical limit"><i>${live(s)&&L.c?Math.round(Math.min(1,Math.max(0,st.v.temperature/L.c))*100)+"%<br>of critical":"no<br>gauge"}</i></div>`+
  `<div><span class="badge ${fresh==="LIVE"?"on":fresh==="SIMULATED"?"s-unconfigured":"off"}">${fresh}</span><p class="mu" style="margin:6px 0 0">Latest reading: ${st.at?tm(st.at):"never"}</p></div></div>`+
  `<p class="mu" style="margin:6px 0 0">Warning ${L.w==null?"not set":cvt("temperature",L.w).toFixed(1)+" "+(unit("temperature")||"")} · Critical ${L.c==null?"not set":cvt("temperature",L.c).toFixed(1)+" "+(unit("temperature")||"")}<span class="mu"> (${esc(L.src)})</span></p>${batLine()}</div>`;
 if(un.length)o+=`<div class="banner crit" style="grid-column:1/-1"><a href="#alerts" style="color:inherit">${un.length} unacknowledged alert${un.length>1?"s":""}: ${esc(un[0].msg)}</a></div>`;
 active().filter(x=>x.k!=="temperature"&&show(x.k)).forEach(x=>{const v=st.v[x.k];o+=`<div class="panel"><h2>${x.l}${tip(x.t)}</h2><div class="big ${live(s)?(v==null?"s-warning":""):"s-disconnected"}">${live(s)||s==="stale"?fmt(x.k,v):"--"}</div><p class="mu" style="margin:4px 0 0">${st.at?"as of "+tm(st.at):"no data"}</p></div>`});
 const outs=ctl().outputs;
 if(show("cooling"))o+=`<div class="panel"><h2>Cooling${tip("On/off state of each cooling output, as reported by the ESP32.")}</h2>`+(outs.length?outs.map(x=>{const v=st.out[x.id];const t=v===true||v===1?"ON":v===false||v===0?"OFF":"UNKNOWN";return`<p style="margin:4px 0">${esc(x.label)} <span class="badge ${t==="ON"?"on":"off"}">${t}</span></p>`}).join(""):`<p class="mu">${CONFIG.coolingHardware==="none"&&!st.demo?"No cooling hardware installed.":"No outputs configured."}</p>`)+`</div>`;
 if(show("system"))o+=`<div class="panel"><h2>System</h2><dl><dt>Mode</dt><dd>${esc(st.mode??"unknown")}</dd><dt>ESP32 link</dt><dd>${{connected:"Connected",connecting:"Connecting…",error:"Error",off:"Not connected"}[st.link]}</dd><dt>Sensor</dt><dd>${st.demo?"simulated":esc(CONFIG.sensor)}</dd></dl></div>`;
 const na=M.filter(x=>!fkey(x.k)).map(x=>x.l);
 if(na.length&&show("notprov"))o+=`<div class="panel"><h2>Not provided by firmware</h2><p class="mu" style="margin:0">${na.join(", ")}</p></div>`;
 if((st.soc!=null||st.cells)&&show("battery"))o+=`<div class="panel"><h2>Battery details${tip("Shown only because the ESP32 sent them.")}</h2>${st.soc!=null?`<p style="margin:4px 0">State of charge: <b>${st.soc} %</b></p>`:""}${st.cells?`<p style="margin:4px 0">Cell temperatures: ${st.cells.map(c=>typeof c==="number"?cvt("temperature",c).toFixed(1)+" "+(unit("temperature")||""):"MISSING").join(", ")}</p>`:""}</div>`;
 H("p-overview",o);
 // live
 const act=active();H("series",act.map(x=>`<label><input type="checkbox" data-k="${x.k}" ${shown.has(x.k)?"checked":""}>${x.l}</label>`).join(""));
 H("charts",act.map(x=>`<canvas id="cv-${x.k}" ${shown.has(x.k)?"":"hidden"} role="img" aria-label="${x.l} over time"></canvas>`).join("")||`<p class="mu">No readings configured.</p>`);
 const rs=rows();
 H("stats",`<table><thead><tr><th>Reading</th><th>Min</th><th>Max</th><th>Average</th><th>Samples</th></tr></thead><tbody>`+act.filter(x=>shown.has(x.k)).map(x=>{const a=stat(rs,x.k);return a?`<tr><td>${x.l}</td><td>${fmt(x.k,a.min)}</td><td>${fmt(x.k,a.max)}</td><td>${fmt(x.k,a.avg)}</td><td>${a.n}</td></tr>`:`<tr><td>${x.l}</td><td colspan=4>no data</td></tr>`}).join("")+`</tbody></table>`);
 const cols=act.filter(x=>!S.cols||S.cols[x.k]!==false),tsv=$("tsort").value,tfv=$("tfilt").value;
 let tr=rs.filter(r=>tfv==="miss"?act.some(x=>r[x.k]==null):tfv==="warn"?(L.w!=null&&r.temperature>=L.w):true);
 tr=tr.slice().sort(tsv==="old"?(a,b)=>a.t-b.t:tsv==="hi"?(a,b)=>b.temperature-a.temperature:(a,b)=>b.t-a.t).slice(0,60);
 H("table",`<table><thead><tr><th>Received (website clock)</th>${cols.map(x=>`<th>${x.l}</th>`).join("")}</tr></thead><tbody>`+tr.map(r=>`<tr><td>${tm(r.t)}</td>${cols.map(x=>`<td>${fmt(x.k,r[x.k])}</td>`).join("")}</tr>`).join("")+`</tbody></table>`+(tr.length?"":`<p class="mu">No rows match.</p>`)+(st.demo?`<p class="mu">SIMULATED DATA</p>`:""));
 $("pause").textContent=paused?"Resume charts":"Pause charts";$("pause").setAttribute("aria-pressed",!!paused);
 H("ctl",ctlHtml());
 H("cmdres",cmds.length?cmds.slice(0,6).map(c=>`<div class="${c.ok?"":"s-critical"}">${tm(c.t)} ${esc(c.msg)}</div>`).join(""):"No commands sent yet.");
 H("alertList",al.length?al.map(a=>`<div class="row" style="margin:6px 0"><span class="badge s-${a.lvl}">${a.lvl.toUpperCase()}</span> ${esc(a.msg)} ${acked.has(a.id)?`<span class="mu">Acknowledged</span>`:`<button data-ack="${a.id}">Acknowledge</button>`}</div>`).join(""):`<p class="mu">No active alerts.</p>`);
 const nb=$("notifyBtn"),nok="Notification" in window;nb.textContent=S.notify?"Disable notifications":"Enable notifications";nb.setAttribute("aria-pressed",!!S.notify);
 $("notifyNote").textContent=!nok?"Not supported in this browser.":Notification.permission==="denied"?"Blocked in browser settings.":S.notify?"Alerts will notify while this page is open.":"Off";
 const f=$("evf").value,ev=events.filter(e=>!f||e.type===f);
 H("events",ev.length?`<table><thead><tr><th>Time</th><th>Type</th><th>Source</th><th>Event</th></tr></thead><tbody>`+ev.slice(0,150).map(e=>`<tr><td>${tm(e.t)}</td><td>${e.type}</td><td>${esc(e.src)}</td><td>${esc(e.msg)}</td></tr>`).join("")+`</tbody></table>`:`<p class="mu">No events yet.</p>`);
 const d=Math.floor((Date.now()-st.start)/1000),ts=stat(hist,"temperature");
 H("session",`<dl><dt>Source</dt><dd>${st.demo?"Simulated (demo)":"Live ESP32"}</dd><dt>Duration</dt><dd>${Math.floor(d/3600)}h ${Math.floor(d%3600/60)}m ${d%60}s</dd><dt>Messages</dt><dd>${st.msgs} received, ${st.bad} malformed</dd>`+
  `<dt>Temperature</dt><dd>${ts?"min "+fmt("temperature",ts.min)+", max "+fmt("temperature",ts.max)+", avg "+fmt("temperature",ts.avg):"no data"}</dd>`+
  act.map(x=>`<dt>Missing ${x.l.toLowerCase()}</dt><dd>${st.miss[x.k]||0} readings</dd>`).join("")+`</dl>`);
 H("diag",`<dl><dt>Method</dt><dd>${st.demo?"Demo":esc(eff("transport")||"not set")}</dd><dt>Link</dt><dd>${st.link}</dd><dt>Last success</dt><dd>${st.lastOk?tm(st.lastOk):"never"}</dd><dt>Last error</dt><dd>${st.err?esc(st.err):"none"}</dd><dt>Interval</dt><dd>${lim().iv??"not set"} ms</dd></dl>`);
 renderBattery();
 {const rr=repRows(),a=rr[0],z=rr[rr.length-1];H("rep",rr.length?`<table><tbody><tr><th>Samples</th><td>${rr.length}</td></tr><tr><th>First</th><td>${new Date(a.t).toLocaleString()}</td></tr><tr><th>Last</th><td>${new Date(z.t).toLocaleString()}</td></tr>`+active().map(x=>{const q=stat(rr,x.k);return q?`<tr><th>${x.l}</th><td>min ${fmt(x.k,q.min)}, max ${fmt(x.k,q.max)}, avg ${fmt(x.k,q.avg)}</td></tr>`:""}).join("")+`</tbody></table>`+(st.demo?`<p class="mu">SIMULATED DATA</p>`:""):`<p class="mu">No collected data in this range.</p>`)}
 {const ks=["temperature","voltage","current","soc","cellTemps","mode","outputs"],ex={temperature:"<number>",voltage:"<number>",current:"<number>",soc:"<number>",cellTemps:"[<number>, …]",mode:"<text>",outputs:"{ id: true or false }"},ob={},nc=[];ks.forEach(k=>{const key=fkey(k);key?ob[key]=ex[k]:nc.push(k)});
 H("fmtbox",`<p class="mu">One JSON object per update (HTTP body, WebSocket message, or one serial line). Keys come from CONFIG.fields${st.demo?" (demo uses fixed names)":""}.</p><pre>${esc(JSON.stringify(ob,null,2))}</pre>`+(nc.length?`<p class="mu">Not configured: ${nc.join(", ")}</p>`:""))}
 if(p==="live")drawAll(rs);
}
function drawAll(rs){const end=paused||Date.now(),r=+$("range").value,t0=r?end-r:(rs[0]?rs[0].t:end-1);
 active().forEach(m=>{const cv=$("cv-"+m.k);if(!cv||cv.hidden)return;const dpr=devicePixelRatio||1,W=cv.clientWidth,Hh=cv.clientHeight;cv.width=W*dpr;cv.height=Hh*dpr;
  const g=cv.getContext("2d"),cs=getComputedStyle(document.documentElement);g.scale(dpr,dpr);g.font="12px sans-serif";
  const rs2=rs.map(x=>({t:x.t,[m.k]:cvt(m.k,x[m.k])})),pts=rs2.filter(x=>x[m.k]!=null);g.fillStyle=cs.getPropertyValue("--mu");g.fillText(m.l+" ("+(unit(m.k)||"unit not set")+")"+(st.demo?" · simulated":"")+(paused?" · paused":""),44,12);
  if(pts.length<2){g.fillText("Waiting for data…",44,40);return}
  const L=lim();let lo=Math.min(...pts.map(x=>x[m.k])),hi=Math.max(...pts.map(x=>x[m.k]));
  const th=m.k==="temperature"?[[cvt("temperature",L.w),cs.getPropertyValue("--warn")],[cvt("temperature",L.c),cs.getPropertyValue("--crit")]]:[];th.forEach(([v])=>{if(v!=null){lo=Math.min(lo,v);hi=Math.max(hi,v)}});
  if(hi===lo){hi+=1;lo-=1}const pad=(hi-lo)*.1;lo-=pad;hi+=pad;
  const X=t=>44+(t-t0)/(end-t0||1)*(W-52),Y=v=>Hh-18-(v-lo)/(hi-lo)*(Hh-36);
  g.strokeStyle=cs.getPropertyValue("--line");for(let i=0;i<=3;i++){const v=lo+(hi-lo)*i/3,y=Y(v);g.beginPath();g.moveTo(44,y);g.lineTo(W-8,y);g.stroke();g.fillText(v.toFixed(m.k==="current"?1:0),4,y+4)}
  th.forEach(([v,c])=>{if(v!=null){g.strokeStyle=c;g.setLineDash([6,4]);g.beginPath();g.moveTo(44,Y(v));g.lineTo(W-8,Y(v));g.stroke();g.setLineDash([])}});
  g.strokeStyle=cs.getPropertyValue("--acc");g.lineWidth=2;g.beginPath();let pen=false;rs2.forEach(x=>{if(x[m.k]==null){pen=false;return}pen?g.lineTo(X(x.t),Y(x[m.k])):g.moveTo(X(x.t),Y(x[m.k]));pen=true});g.stroke();});}

// ---------- battery selection ----------
let pend=null,batMsg=null,limKey=null;
function batConf(b){if(!fkey("battery"))return"Selected in website only. ESP32 confirmation is not configured (CONFIG.fields.battery).";
 if(!st.at)return"Selected in website. Waiting for ESP32 data to confirm.";if(st.batId==null)return"Selected in website. The ESP32 did not report a battery.";
 return st.batId===b.id?"Confirmed by ESP32 (it reports “"+st.batId+"”).":"MISMATCH: ESP32 reports “"+st.batId+"”, website has “"+b.id+"”."}
function batLine(){const b=activeBat();if(!b&&!batList().length)return`<p class="mu" style="margin:6px 0 0">Battery options not configured.</p>`;
 return`<p style="margin:6px 0 0">Battery: <b>${b?esc(b.name):"none selected"}</b> <span class="mu">${b?esc(batConf(b)):""}</span> <a href="#battery">${b?"Change":"Select battery"}</a>${b&&(lim().w==null||lim().c==null)?` · <a href="#battery">Set warning and critical limits</a>`:""}</p>`}
function specDl(b){const u=(b.units&&b.units.temperature)||(st.demo?DEMO.units.temperature:CONFIG.units.temperature)||"";
 const r=(l,v,x)=>`<dt>${l}</dt><dd>${v==null?'<span class="mu">Not specified</span>':esc(v)+(x?" "+x:"")}</dd>`;
 return`<dl>${r("Chemistry",b.chemistry)}${r("Nominal voltage",b.nominalVoltage,"V")}${r("Capacity",b.capacityAh,"Ah")}${r("Series cells",b.series)}${r("Parallel cells",b.parallel)}${r("Temperature sensors",b.sensors)}${r("Warning limit",b.warningLimit,u)}${r("Critical limit",b.criticalLimit,u)}${(b.references||[]).map(x=>r(x.label,x.value)).join("")}</dl>`}
function reviewHtml(){const b=pend,cfg=!!b.configPayload;
 return`<p style="margin:0"><b>${esc(b.name)}</b>${b.custom?" (custom)":""}</p>`+specDl(b)+
 `<p class="${cfg?"s-warning":"mu"}"><b>${cfg?"This sends a configuration command to the ESP32.":"Website display settings only."}</b> ${cfg?"You will be asked to confirm. The result (accepted, rejected, failed, or sent without acknowledgment) is shown here. The selection is saved only if the command is not rejected or failed.":"No command is sent. Units, sensor cards and temperature limits on this website change; the ESP32 is not told."}</p>`+
 `<p class="mu">Selecting a battery does not show that it is connected, compatible, or protected.</p><div class="row"><button data-bapply="1" ${cfg&&!conn?"disabled":""}>${cfg?"Send to ESP32 and apply":"Apply in website"}</button><button data-bcancel="1">Cancel</button></div>`+(cfg&&!conn?`<p class="s-disconnected">Connect to the ESP32 first.</p>`:"")}
function applyBat(){const b=pend;if(!b)return;
 if(b.configPayload&&!conn){batMsg={ok:false,msg:"Connect to the ESP32 first. This battery also sends a configuration command."};pend=null;render();return}
 const go=async()=>{if(b.configPayload){let r;try{const x=await conn.send(b.configPayload);r={state:x.state,detail:x.detail}}catch(e){r={state:"failed",detail:e.message}}
   log("control","Battery configuration “"+b.name+"”: "+r.state.toUpperCase()+" ("+r.detail+")");
   if(r.state==="rejected"||r.state==="failed"){batMsg={ok:false,msg:"ESP32 did not accept the configuration ("+r.state+": "+r.detail+"). Selection not changed."};render();return}
   batMsg={ok:true,msg:"Configuration command "+r.state.toUpperCase()+" ("+r.detail+")."+(r.state==="sent"?" No acknowledgment, so the ESP32 is not confirmed to have changed.":"")}}
  else batMsg={ok:true,msg:"Selection saved in this website only. No command was sent to the ESP32."};
  S.bat=S.bat||{};S.bat[mk()]=b.custom?{custom:b.spec}:b.id;save();log("control","Battery selected in website: "+b.name);pend=null;render();try{window.scrollTo({top:0,behavior:"smooth"})}catch(e){}};
 b.configPayload?ask("Send the battery configuration for “"+b.name+"” to the ESP32? This reconfigures the device.",go):go()}
function renderBattery(){const bl=batList(),q=($("bsearch").value||"").toLowerCase(),b=activeBat();
 const note=`<p class="mu" style="margin:6px 0 0">Choosing a battery here does not change or protect the physical battery.</p>`;
 H("batActive",(b?`<p style="margin:0"><b>${esc(b.name)}</b></p><p class="mu" style="margin:4px 0">${esc(batConf(b))}</p>`:`<p class="mu" style="margin:0">${bl.length?"No battery selected.":"Battery options not configured."}</p>`)+(batMsg?`<p class="${batMsg.ok?"":"s-critical"}" role="status">${esc(batMsg.msg)}</p>`:"")+note);
 H("batset",(b?`<p style="margin:0"><b>${esc(b.name)}</b> <span class="mu">${esc(batConf(b))}</span></p>`:`<p class="mu" style="margin:0">${bl.length?"No battery selected.":"Battery options not configured."}</p>`)+`<p style="margin:6px 0 0"><a href="#battery">${b?"Change battery":"Select battery"}</a></p>`);
 H("batList",bl.length?(bl.map((x,i)=>({x,i})).filter(({x})=>(x.name+" "+(x.chemistry||"")+" "+(x.description||"")).toLowerCase().includes(q)).map(({x,i})=>
  `<div class="panel ${b&&b.id===x.id?"s-normal":""}"><h2 style="color:var(--tx)">${esc(x.name)} ${b&&b.id===x.id?'<span class="badge on">ACTIVE</span>':""}</h2><p class="mu" style="margin:0 0 6px">${esc(x.description||"No description provided.")}</p>${specDl(x)}<p class="mu" style="margin:6px 0">${x.configPayload?"Also sends a configuration command to the ESP32.":"Website display only."}</p><button data-bsel="${i}">${x.configPayload?"Send to ESP32 and apply":"Apply in website"}</button></div>`).join("")||`<p class="mu">No battery matches your search.</p>`)
  :`<div><p><b>Battery options not configured.</b></p><p class="mu">To enable selection, provide a list from your firmware or project documents in CONFIG.batteries. Each entry needs: id (the value the ESP32 reports), name, and only confirmed specs (chemistry, nominal voltage, capacity, series/parallel cells, sensor setup, warning and critical limits). Add configPayload if the ESP32 must be told, and set CONFIG.fields.battery if it reports the active battery.</p></div>`);
{const lp=$("limP");lp.hidden=!b;if(b){const key=mk()+":"+b.id,L=lim();
  if(limKey!==key){limKey=key;const u=(S.lim||{})[key];$("lim-w").value=u?u.w:"";$("lim-c").value=u?u.c:""}
  const un=baseUnit("temperature")||"unit not set";
  H("limRef",`<p style="margin:0">Reference values for this battery: ${(b.references||[]).map(x=>esc(x.label)+": "+esc(x.value)).join(" · ")||"none supplied"}.</p><p style="margin:6px 0 0">These are not alarm limits. The MLX90614 reads the battery surface, so enter limits validated for surface readings (in ${esc(un)}). Saved in this browser only; the ESP32 is not told.</p><p style="margin:6px 0 0">Currently used: warning ${L.w==null?"not set":L.w}, critical ${L.c==null?"not set":L.c} <span class="mu">(${esc(L.src)})</span></p>`)}}
 $("batCustomP").hidden=!(!st.demo&&CONFIG.customBattery);$("batReviewP").hidden=true}
$("bsearch").oninput=render;
$("lim-save").onclick=()=>{const b=activeBat();if(!b)return;const w=parseFloat($("lim-w").value),c=parseFloat($("lim-c").value),e=[];
 if(!isFinite(w)||!isFinite(c))e.push("Enter both a warning and a critical limit.");
 else{if(w<-20||c>150||w<-20||c<-20||w>150)e.push("Limits must be between -20 and 150.");if(w>=c)e.push("Warning must be below critical.")}
 $("lim-err").innerHTML=e.map(x=>"• "+esc(x)).join("<br>");if(e.length)return;
 S.lim=S.lim||{};S.lim[mk()+":"+b.id]={w,c};save();log("control","Warning/critical limits set for "+b.name+": "+w+" / "+c);limKey=null;render()};
$("lim-clear").onclick=()=>{const b=activeBat();if(!b)return;if(S.lim)delete S.lim[mk()+":"+b.id];save();$("lim-err").textContent="";limKey=null;render()};
$("cu-review").onclick=()=>{const cb=CONFIG.customBattery;if(!cb)return;const e=[],L=cb.limits||{},v={name:$("cu-name").value.trim(),nominalVoltage:parseFloat($("cu-v").value),capacityAh:parseFloat($("cu-ah").value),series:parseInt($("cu-s").value,10),parallel:parseInt($("cu-p").value,10),warningLimit:parseFloat($("cu-w").value),criticalLimit:parseFloat($("cu-c").value)};
 if(!v.name||v.name.length>40)e.push("Enter a name (up to 40 characters).");
 ["nominalVoltage","capacityAh","series","parallel","warningLimit","criticalLimit"].forEach(k=>{const l=L[k],x=v[k];if(!l||l.min==null||l.max==null){e.push(k+": documented limits are not configured in CONFIG.customBattery.limits.");return}
  if(!isFinite(x)||x<l.min||x>l.max)e.push(k+" must be between "+l.min+" and "+l.max+".");else if((k==="series"||k==="parallel")&&!Number.isInteger(x))e.push(k+" must be a whole number.")});
 if(isFinite(v.warningLimit)&&isFinite(v.criticalLimit)&&v.warningLimit>=v.criticalLimit)e.push("Warning limit must be below the critical limit.");
 $("cu-err").innerHTML=e.map(x=>"• "+esc(x)).join("<br>");if(e.length)return;
 const sp={...v,id:"custom",chemistry:null,sensors:null};pend={...sp,custom:true,spec:sp,configPayload:cb.configPayload?cb.configPayload(v):null};batMsg=null;applyBat()};

// ---------- settings ----------
const CARDS=[["voltage","Voltage"],["current","Current"],["cooling","Cooling"],["system","System"],["battery","Battery details"],["notprov","Not-provided list"]];
let tk;function sched(){clearInterval(tk);tk=setInterval(()=>{track();render()},S.ui||1000)}
function setDemo(b){S.demo=b;save();$("mode").value=b?"demo":"live";const w=$("w-demo");if(w)w.checked=b;start()}
function fillForm(){$("s-tr").value=eff("transport")||"";$("s-ep").value=eff("endpoint")||"";$("s-bd").value=eff("serialBaud")||"";$("s-iv").value=eff("updateIntervalMs")||"";
 $("w-th").value=S.theme||"";$("w-tu").value=S.tu||"C";$("w-ly").value=S.layout||"standard";$("w-rg").value=S.range||"300000";$("range").value=S.range||"300000";$("w-ui").value=S.ui||1000;$("w-demo").checked=!!S.demo;
 $("w-cards").innerHTML='<legend>Overview cards (customizable layout)</legend>'+CARDS.map(([k,l])=>`<label><input type="checkbox" data-card="${k}" ${(S.hide||{})[k]?"":"checked"}>${l}</label>`).join("");
 $("w-cols").innerHTML='<legend>Data table columns</legend>'+M.map(m=>`<label><input type="checkbox" data-col="${m.k}" ${!S.cols||S.cols[m.k]!==false?"checked":""}>${m.l}</label>`).join("");}
$("wf").onsubmit=e=>e.preventDefault();
$("wf").onchange=ev=>{const t=ev.target;
 if(t.id==="w-th"){S.theme=t.value||null;theme()}else if(t.id==="w-tu")S.tu=t.value;else if(t.id==="w-ly")S.layout=t.value;
 else if(t.id==="w-rg"){S.range=t.value;$("range").value=t.value}else if(t.id==="w-ui"){S.ui=+t.value;sched()}
 else if(t.id==="w-demo"){setDemo(t.checked);return}
 else if(t.dataset.card){S.hide=S.hide||{};S.hide[t.dataset.card]=!t.checked}
 else if(t.dataset.col){S.cols=S.cols||{};S.cols[t.dataset.col]=t.checked}
 save();render();};
const IL=()=>({min:CONFIG.intervalLimits.min??500,max:CONFIG.intervalLimits.max??60000});
function validate(v){const e=[],l=IL();
 if(!v.transport)e.push("Choose a communication method.");
 if(v.transport==="http"&&!/^https?:\/\/[^\s]+$/i.test(v.endpoint))e.push("HTTP address must start with http:// or https://.");
 if(v.transport==="websocket"&&!/^wss?:\/\/[^\s]+$/i.test(v.endpoint))e.push("WebSocket address must start with ws:// or wss://.");
 if(v.endpoint&&(/\/\/[^/]*@/.test(v.endpoint)||/[?&](key|token|password|pass|secret|apikey)=/i.test(v.endpoint)))e.push("Remove credentials or keys from the address. Secrets must not be stored in the browser.");
 if(v.transport==="serial"&&!v.serialBaud)e.push("Choose a baud rate for serial.");
 if(!Number.isInteger(v.interval)||v.interval<l.min||v.interval>l.max)e.push("Update interval must be a whole number from "+l.min+" to "+l.max+" ms"+(CONFIG.intervalLimits.min==null?" (page default; set CONFIG.intervalLimits to your firmware's safe range).":"."));return e;}
$("sf").onsubmit=ev=>{ev.preventDefault();const v={transport:$("s-tr").value,endpoint:$("s-ep").value.trim(),serialBaud:$("s-bd").value,interval:parseInt($("s-iv").value,10)};
 const e=validate(v);$("s-err").innerHTML=e.map(x=>"• "+esc(x)).join("<br>");if(e.length)return;
 S.transport=v.transport;S.endpoint=v.transport==="serial"?"":v.endpoint;S.serialBaud=v.transport==="serial"?+v.serialBaud:null;S.updateIntervalMs=v.interval;save();
 log("control","Connection settings saved");start();$("s-err").textContent="Saved.";};
$("s-reset").onclick=()=>{["transport","endpoint","serialBaud","updateIntervalMs"].forEach(k=>delete S[k]);save();fillForm();$("s-err").textContent="Connection settings reset.";start();};
$("ctest").onclick=async()=>{const o=$("ctres");o.textContent="Testing…";
 if(st.demo){o.textContent="Demo mode: no device is contacted.";return}
 if(missing().length){o.textContent="Not configured: "+missing().join(", ");return}
 if(eff("transport")==="http"){const c=new AbortController(),to=setTimeout(()=>c.abort(),4000);
  try{const r=await fetch(eff("endpoint"),{signal:c.signal});const j=await r.json();o.textContent=!r.ok?"ESP32 answered HTTP "+r.status:typeof j[CONFIG.fields.temperature]==="number"?"OK: valid temperature field received.":"Reached the ESP32 but the temperature field is missing. Check CONFIG.fields."}
  catch(e){o.textContent=e.name==="AbortError"?"Timed out after 4 s.":"Failed: "+e.message+". Browsers block http:// requests from https:// pages; load this page from the ESP32 or use USB serial."}finally{clearTimeout(to)}}
 else o.textContent="Link state: "+st.link+(st.at?". Last data "+tm(st.at)+".":". No data received yet.");};
function repRows(){const f=$("rfrom").value,t=$("rto").value,a=f?new Date(f).getTime():0,b=t?new Date(t).getTime():Infinity;return hist.filter(h=>h.t>=a&&h.t<=b)}
function doExport(rs,box){const ks=active().map(x=>x.k);
 const c="# source: "+(st.demo?"SIMULATED DATA":"live ESP32 data collected by this website")+"\n# timestamps are website receive times (ISO, UTC)\n"+(activeBat()?"# battery (selected in website): "+String(activeBat().name).replace(/[\r\n]/g," ")+"\n":"")+"timestamp,"+ks.map(k=>k+" ("+(unit(k)||"unit not set")+")").join(",")+"\n"+rs.map(r=>new Date(r.t).toISOString()+","+ks.map(k=>cvt(k,r[k])??"").join(",")).join("\n")+"\n";
 const bx=$(box);bx.value=c;bx.hidden=false;bx.select();
 try{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([c],{type:"text/csv"}));a.download="ev-battery-readings.csv";a.click();}catch(e){}}
// ---------- events ----------
document.addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b)return;
 if(b.dataset.rc){start();return}
 if(b.dataset.bsel){const bt=batList()[+b.dataset.bsel];if(bt){pend={...bt,spec:bt};batMsg=null;applyBat()}return}
 if(b.dataset.bapply){applyBat();return}
 if(b.dataset.bcancel){pend=null;render();return}
 if(b.dataset.sp!==undefined){const sp=acts[+b.dataset.sp].sp,v=parseFloat($("sp-"+sp.id).value);
  if(!isFinite(v)||v<sp.min||v>sp.max){cmds.unshift({t:Date.now(),ok:false,msg:sp.label+": value must be between "+sp.min+" and "+sp.max});render();return}
  ask("Set "+sp.label+" to "+v+"? This changes ESP32 behavior.",()=>run({label:sp.label+" = "+v,payload:sp.send(v)}));return}
 if(b.dataset.a!==undefined){const a=acts[+b.dataset.a];if(a)a.confirm?ask(a.confirm,()=>run(a)):run(a);}
 if(b.dataset.ack){acked.add(b.dataset.ack);render();}});
$("series").onchange=ev=>{const k=ev.target.dataset.k;if(!k)return;ev.target.checked?shown.add(k):shown.delete(k);S.charts=[...shown];save();render();};
$("pause").onclick=()=>{paused=paused?null:Date.now();render();};
$("range").onchange=render;$("evf").onchange=render;$("mode").onchange=()=>setDemo($("mode").value==="demo");$("tsort").onchange=render;$("tfilt").onchange=render;$("reconnect").onclick=start;$("reconnect2").onclick=start;
$("export").onclick=()=>doExport(rows(),"csvbox");$("rexp").onclick=()=>doExport(repRows(),"csvbox2");
$("notifyBtn").onclick=()=>{if(S.notify){S.notify=false;save();render();return}
 if(!("Notification" in window))return;try{Notification.requestPermission().then(p=>{S.notify=p==="granted";save();render()})}catch(e){}};
function theme(){const d=document.documentElement;if(S.theme)d.dataset.theme=S.theme;else delete d.dataset.theme}
$("theme").onclick=()=>{const dark=S.theme?S.theme==="dark":!matchMedia("(prefers-color-scheme:light)").matches;S.theme=dark?"light":"dark";save();theme();render();};
addEventListener("hashchange",render);addEventListener("resize",render);
theme();$("mode").value=S.demo?"demo":"live";fillForm();sched();start();

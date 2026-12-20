(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))o(l);new MutationObserver(l=>{for(const r of l)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&o(a)}).observe(document,{childList:!0,subtree:!0});function t(l){const r={};return l.integrity&&(r.integrity=l.integrity),l.referrerPolicy&&(r.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?r.credentials="include":l.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(l){if(l.ep)return;l.ep=!0;const r=t(l);fetch(l.href,r)}})();const N="Macintosh",S=/Linux|X11/i.test(N)&&!/Android/i.test(N)?"linux":/Mac|iPhone|iPad/i.test(N)?"macos":"windows",O=S==="macos",I=S==="linux",Qe=S==="windows",Ye=O?"macOS":I?"Linux":"Windows";function Z(n,e=S){return!Array.isArray(n)||n.length===0||n.includes(e)}function pe(n,e=S){const t=n?.overrides?.[e];if(!t)return n;const{overrides:o,...l}=n;return{...l,...t}}function Xe(n,e=S){const t=e==="macos",o=e==="linux";switch(n){case 16:return t?"⇧ Shift":"Shift";case 17:return t?"⌃ Control":"Ctrl";case 18:return t?"⌥ Option":"Alt";case 91:case 92:return t?"⌘ Command":o?"Super":"Win";default:return null}}const te=[{value:"ctrl c",label:"Copy (Ctrl+C)"},{value:"ctrl x",label:"Cut (Ctrl+X)"},{value:"ctrl v",label:"Paste (Ctrl+V)"},{value:"ctrl z",label:"Undo (Ctrl+Z)"},{value:"ctrl y",label:"Redo (Ctrl+Y)"},{value:"ctrl s",label:"Save (Ctrl+S)"},{value:"ctrl a",label:"Select All (Ctrl+A)"},{value:"ctrl f",label:"Find (Ctrl+F)"},{value:"ctrl n",label:"New (Ctrl+N)"},{value:"ctrl o",label:"Open (Ctrl+O)"},{value:"ctrl p",label:"Print (Ctrl+P)"},{value:"ctrl b",label:"Bold (Ctrl+B)"},{value:"ctrl i",label:"Italic (Ctrl+I)"},{value:"ctrl d",label:"Bookmark / Duplicate (Ctrl+D)"},{value:"ctrl t",label:"New Tab (Ctrl+T)"},{value:"ctrl shift t",label:"Reopen Tab (Ctrl+Shift+T)"},{value:"ctrl w",label:"Close Tab (Ctrl+W)"},{value:"ctrl r",label:"Refresh (Ctrl+R)"},{value:"ctrl l",label:"Address Bar (Ctrl+L)"},{value:"alt left",label:"Back (Alt+←)"},{value:"alt right",label:"Forward (Alt+→)"},{value:"alt f4",label:"Close Window (Alt+F4)"},{value:"f5",label:"Refresh (F5)"},{value:"f11",label:"Full Screen (F11)"},{value:"printscreen",label:"Screenshot (Print Screen)"},{value:"win shift s",label:"Snip & Sketch (Win+Shift+S)"},{value:"win v",label:"Clipboard History (Win+V)"},{value:"win e",label:"File Explorer (Win+E)"},{value:"win r",label:"Run Dialog (Win+R)"},{value:"win i",label:"Settings (Win+I)"},{value:"win d",label:"Show Desktop (Win+D)"},{value:"win tab",label:"Task View (Win+Tab)"},{value:"win a",label:"Action Center (Win+A)"},{value:"win x",label:"Quick Link Menu (Win+X)"},{value:"win h",label:"Voice Typing (Win+H)"},{value:"win p",label:"Project / Display (Win+P)"},{value:"win period",label:"Emoji Picker (Win+.)"},{value:"win space",label:"Switch Input Language (Win+Space)"},{value:"win l",label:"Lock Screen (Win+L)"}],ge=[{value:"cmd c",label:"Copy (⌘C)"},{value:"cmd x",label:"Cut (⌘X)"},{value:"cmd v",label:"Paste (⌘V)"},{value:"cmd z",label:"Undo (⌘Z)"},{value:"cmd shift z",label:"Redo (⇧⌘Z)"},{value:"cmd s",label:"Save (⌘S)"},{value:"cmd a",label:"Select All (⌘A)"},{value:"cmd f",label:"Find (⌘F)"},{value:"cmd n",label:"New (⌘N)"},{value:"cmd o",label:"Open (⌘O)"},{value:"cmd p",label:"Print (⌘P)"},{value:"cmd b",label:"Bold (⌘B)"},{value:"cmd i",label:"Italic (⌘I)"},{value:"cmd t",label:"New Tab (⌘T)"},{value:"cmd shift t",label:"Reopen Tab (⇧⌘T)"},{value:"cmd w",label:"Close Tab / Window (⌘W)"},{value:"cmd r",label:"Refresh (⌘R)"},{value:"cmd l",label:"Address Bar (⌘L)"},{value:"cmd lbracket",label:"Back (⌘[)"},{value:"cmd rbracket",label:"Forward (⌘])"},{value:"cmd q",label:"Quit App (⌘Q)"},{value:"cmd h",label:"Hide App (⌘H)"},{value:"cmd m",label:"Minimize (⌘M)"},{value:"ctrl cmd f",label:"Full Screen (⌃⌘F)"},{value:"cmd space",label:"Spotlight (⌘Space)"},{value:"cmd shift 3",label:"Screenshot Screen (⇧⌘3)"},{value:"cmd shift 4",label:"Screenshot Area (⇧⌘4)"},{value:"cmd shift 5",label:"Screenshot Toolbar (⇧⌘5)"},{value:"f11",label:"Show Desktop (F11)"},{value:"ctrl up",label:"Mission Control (⌃↑)"},{value:"ctrl down",label:"App Windows (⌃↓)"},{value:"ctrl cmd space",label:"Emoji Picker (⌃⌘Space)"},{value:"cmd alt esc",label:"Force Quit (⌥⌘Esc)"},{value:"ctrl cmd q",label:"Lock Screen (⌃⌘Q)"}],ve=[...te.filter(n=>!n.value.startsWith("win")&&n.value!=="printscreen"),{value:"alt tab",label:"Switch Windows (Alt+Tab)"},{value:"super",label:"Activities / App Menu (Super)"},{value:"printscreen",label:"Screenshot (Print Screen)"},{value:"ctrl alt t",label:"Terminal (Ctrl+Alt+T)"}];function U(n,e){return[{key:"preset",label:"Shortcut",type:"select",default:n,options:[...e,{value:"__custom__",label:"Custom…"}]},{key:"keys",label:"Custom keys",type:"keybind",showIf:{key:"preset",equals:"__custom__"}}]}const we=O?U("cmd c",ge):U("ctrl c",I?ve:te),K={pluginId:"nervedeck-actions",pluginName:"NerveDeck Actions",pluginIcon:"rocket",setupRequired:!1,setupInputs:[]},ke=[{id:"launch",label:"Launch App",icon:"rocket",type:"button",native:"launch",inputs:[{key:"path",label:"App",type:"combobox",source:"installed_apps",placeholder:O?"Pick an installed app or type a path to an .app or program":I?"Pick an installed app or type a program or .desktop path":"Type an executable path or pick an installed app"},{key:"cwd",label:"Start in (working directory)",type:"readonly"},{key:"args",label:"Arguments (one per line)",type:"textarea",placeholders:!0},{key:"focus_if_open",label:"Focus if already open",type:"checkbox"}]},{id:"windows-settings",label:"Windows Settings",overrides:{macos:{label:"System Settings"},linux:{label:"System Settings"}},icon:"settings",type:"button",native:"launch",inputs:null},{id:"open-terminal",label:"Open Terminal",icon:"square-terminal",type:"button",native:"launch",inputs:null},{id:"open-path",label:"Open File / Folder",icon:"folder-open",type:"button",native:"launch",inputs:[{key:"path",label:"Path",type:"text",placeholder:O||I?"~/Documents":"C:\\Users\\me\\Documents"},{key:"isDirectory",label:"This is a directory",type:"checkbox"}]},{id:"open-explorer",label:"Open Explorer (This PC)",overrides:{macos:{label:"Open Finder"},linux:{label:"Open Files (Home)"}},icon:"folder-open",type:"button",native:"launch",inputs:null},{id:"keybind",label:"Keyboard Shortcut",icon:"keyboard",type:"button",native:"sendkeys",inputs:we},{id:"play-pause",label:"Play / Pause",icon:"play",type:"button",native:"sendkeys",inputs:null},{id:"next-track",label:"Next Track",icon:"skip-forward",type:"button",native:"sendkeys",inputs:null},{id:"prev-track",label:"Previous Track",icon:"skip-back",type:"button",native:"sendkeys",inputs:null},{id:"seek-forward",platforms:["windows","linux"],label:"Skip Ahead",icon:"skip-forward",type:"button",native:"media-seek",inputs:[{key:"preset",label:"Seconds",type:"select",default:"10",options:[{value:"5",label:"5 seconds"},{value:"10",label:"10 seconds"},{value:"15",label:"15 seconds"},{value:"30",label:"30 seconds"},{value:"60",label:"60 seconds"},{value:"__custom__",label:"Custom…"}]},{key:"custom",label:"Custom seconds",type:"text",placeholder:"10",showIf:{key:"preset",equals:"__custom__"}}]},{id:"seek-backward",platforms:["windows","linux"],label:"Skip Back",icon:"skip-back",type:"button",native:"media-seek",inputs:[{key:"preset",label:"Seconds",type:"select",default:"10",options:[{value:"5",label:"5 seconds"},{value:"10",label:"10 seconds"},{value:"15",label:"15 seconds"},{value:"30",label:"30 seconds"},{value:"60",label:"60 seconds"},{value:"__custom__",label:"Custom…"}]},{key:"custom",label:"Custom seconds",type:"text",placeholder:"10",showIf:{key:"preset",equals:"__custom__"}}]},{id:"vol-up",label:"Volume Up",icon:"volume-2",type:"button",native:"sendkeys",inputs:null},{id:"vol-down",label:"Volume Down",icon:"volume-1",type:"button",native:"sendkeys",inputs:null},{id:"mute",label:"Mute",icon:"volume-x",type:"button",native:"sendkeys",inputs:null},{id:"volume",label:"Volume",icon:"volume-2",type:"slider",native:"volume-set",min:0,max:100,step:2,unit:"%",inputs:null},{id:"run",label:"Run Command",icon:"square-terminal",type:"button",native:"run",inputs:[{key:"command",label:"Command",type:"text",placeholder:"echo {selection}",placeholders:!0},{key:"visible",label:O?"Run in a Terminal window":I?"Run in a terminal window":"Show console window",type:"checkbox"}]},{id:"delay",label:"Delay",icon:"timer",type:"button",native:"delay",inputs:[{key:"ms",label:"Wait (milliseconds)",type:"text",default:"500",placeholder:"500"}]},{id:"lock",label:"Lock",icon:"lock",type:"button",native:"run",inputs:null},{id:"sleep",label:"Sleep",icon:"moon-star",type:"button",native:"run",inputs:null},{id:"shutdown",label:"Shut Down",icon:"power",type:"button",native:"run",inputs:null},{id:"restart",label:"Restart",icon:"rotate-cw",type:"button",native:"run",inputs:null},{id:"signout",label:"Sign Out",icon:"log-out",type:"button",native:"run",inputs:null,overrides:{macos:{label:"Log Out"},linux:{label:"Log Out"}}},{id:"empty-recycle",label:"Empty Recycle Bin",icon:"trash-2",type:"button",native:"run",inputs:null,overrides:{macos:{label:"Empty Trash"},linux:{label:"Empty Trash"}}},{id:"screenshot",label:"Screenshot",icon:"camera",type:"button",native:"sendkeys",inputs:null},{id:"open-url",label:"Open URL",icon:"globe",type:"button",native:"run",inputs:[{key:"preset",label:"Site",type:"select",default:"https://www.google.com",options:[{value:"https://www.google.com",label:"Google"},{value:"https://github.com",label:"GitHub"},{value:"https://www.youtube.com",label:"YouTube"},{value:"__custom__",label:"Custom…"}]},{key:"url",label:"Custom URL",type:"text",placeholder:"https://www.google.com/search?q={selection}",placeholders:!0,showIf:{key:"preset",equals:"__custom__"}}]},{id:"launch-shortcut",platforms:["windows"],label:"Launch Shortcut",icon:"link-2",type:"button",native:"launch-shortcut",inputs:[{key:"shortcut_path",label:"Shortcut file (.lnk or .url)",type:"file",placeholder:"C:\\Users\\me\\Desktop\\App.lnk"},{key:"resolved_target",label:"Resolves to",type:"readonly"}]}],oe="keybind";let j=[],L=new Map,V=new Map;function E(n,e){return e?e.startsWith("icon:lucide/")?e.slice(12):e.startsWith("icon:")?null:/\.(png|svg|jpe?g|gif|webp|ico)$/i.test(e)&&!e.includes("/")?`${n}/${e}`:e:null}function q(n,e){return!e||typeof e!="object"||e.icon==null?e??null:{...e,icon:E(n,e.icon)}}function le(n,e,t,o,l,r=null){const a=pe(n);return{id:a.id,label:a.label??a.id,icon:E(e,a.icon),inputs:a.inputs??[],type:a.type??"button",native:a.native??null,states:Array.isArray(a.states)?a.states.map(d=>q(e,d)):null,released:q(e,a.released),held:q(e,a.held),min:a.min??null,max:a.max??null,step:a.step??null,unit:a.unit??null,platforms:Array.isArray(a.platforms)?a.platforms:null,needs:Array.isArray(a.needs)?a.needs:[],disabled:r??a.disabled??null,supported:Z(l)&&Z(a.platforms),pluginId:e,pluginName:t,pluginIcon:o}}function me(){const{pluginId:n,pluginName:e,pluginIcon:t}=K,o=ke.map(l=>le(l,n,e,t));j.push({...K,items:o,supported:!0});for(const l of o)L.has(l.id)||L.set(l.id,l),V.set(`${n}/${l.id}`,l)}function e1(n){j=[],L=new Map,V=new Map,me();const e=n?.plugins??[];for(const t of e){const o=t.manifest??{},l=o.id;if(l==="nervedeck-actions")continue;const r=E(l,o.icon),a=!!o.setup_required,d=Array.isArray(o.setup_inputs)?o.setup_inputs:[],h=(Array.isArray(t.actions?.actions)?t.actions.actions:[]).map(m=>le(m,l,o.name??l,r,o.platforms,t.policy?.disabled)),x=Z(o.platforms),b=Array.isArray(t.companions)?t.companions:[];j.push({pluginId:l,pluginName:o.name??l,pluginIcon:r,setupRequired:a,setupInputs:d,companions:b,items:h,supported:x});for(const m of h)L.has(m.id)||L.set(m.id,m),V.set(`${l}/${m.id}`,m)}}function n1(n){return j.filter(e=>e.supported).map(e=>({pluginId:e.pluginId,pluginName:e.pluginName,pluginIcon:e.pluginIcon,setupRequired:e.setupRequired,items:e.items.filter(t=>t.supported&&!t.disabled).filter(t=>!n||[n].flat().includes(t.type)).map(t=>({id:t.id,icon:t.icon,label:t.label,type:t.type}))})).filter(e=>e.items.length)}function $(n){return ye().filter(e=>e.type===n&&e.supported)}function P(n){return n==="button"?ie(oe)??$("button")[0]??null:$(n)[0]??null}function fe(){return j.map(n=>({pluginId:n.pluginId,pluginName:n.pluginName,pluginIcon:n.pluginIcon,setupRequired:n.setupRequired,setupInputs:n.setupInputs,companions:n.companions,supported:n.supported}))}function t1(n){return fe().find(e=>e.pluginId===n)??null}function ye(){return[...L.values()]}function ie(n){return V.get(n)??L.get(n)??null}function o1(n,e){const t=n.showIf;if(!t)return!0;const o=e?.[t.key],l=o&&typeof o=="object"&&o!==null&&"value"in o?o.value:o;return"equals"in t?l===t.equals:"in"in t?Array.isArray(t.in)&&t.in.includes(l):"truthy"in t?!!l===t.truthy:!0}function T(n,e){const t={...e??{}};for(const o of n?.inputs??[])t[o.key]===void 0&&o.default!==void 0&&(t[o.key]=o.default);return t}function l1(){return{label:"",icon:null,show_title:!1,kind:{type:"empty"}}}function i1(){return{label:"Back",icon:"↩",show_title:!0,kind:{type:"back"}}}function s1(n,e=""){const t=ie(n)??P("button");if(!t){const o=(n??oe).replace(/^[^/]+\//,"");return{label:e||"Button",icon:null,kind:{type:"button",plugin:null,action_type:o,inputs:{}}}}return{label:e||t.label,icon:t.icon,kind:{type:"button",plugin:t.pluginId??null,action_type:t.id,inputs:T(t,{})}}}function be(n){return{value:n.value,label:n.label??n.value,icon:n.icon??null}}function Le(n){const e=n?.states;return Array.isArray(e)&&e.length>=1?e.map(be):[{value:"off",label:"Off",icon:"○"},{value:"on",label:"On",icon:"●"}]}function xe(n){const e=Le(n);return{plugin:n?.pluginId??null,action_type:n?.id??null,inputs:n?T(n,{}):{},default_state:e[0].value,states:e}}function a1(n="Toggle"){const e=P("toggle"),t=xe(e);return{label:n||e?.label||"Toggle",icon:e?.icon??null,kind:{type:"toggle",...t}}}function r1(n="Hold"){const e=P("hold");return{label:n||e?.label||"Hold",icon:e?.icon??null,kind:{type:"hold",plugin:e?.pluginId??null,action_type:e?.id??null,inputs:e?T(e,{}):{},released:J(e?.released,"Idle","○"),held:J(e?.held,"Holding","●")}}}function J(n,e,t){return{label:n?.label??e,icon:n?.icon??t}}function d1(n="Dynamic Wheel"){const e=P("wheel");return{label:n||e?.label||"Dynamic Wheel",icon:e?.icon??null,kind:{type:"dynamic_wheel",plugin:e?.pluginId??null,action_type:e?.id??null,inputs:e?T(e,{}):{}}}}function c1(n="Slider",{deck:e=!0}={}){const t=P("slider");return{label:n||t?.label||"Slider",icon:t?.icon??null,kind:{type:"slider",plugin:t?.pluginId??null,action_type:t?.id??null,inputs:t?T(t,{}):{},min:t?.min??0,max:t?.max??100,step:t?.step??1,unit:t?.unit??null,...e?{span:{axis:"row",length:2}}:{}}}}function u1(n){return{label:"",icon:null,show_title:!1,kind:{type:"slider_span",owner:n}}}function h1(n,e,t){const o=se(e),l=n?.kind;let r=n?.icon??null,a=n?.label??"";if(l?.type==="toggle"){const d=l.states??[],p=x=>d.find(b=>b.value===x),h=p(o.state)??p(l.default_state)??d[0]??null;r=h?.icon??n?.icon??null,a=h?.label??n?.label??""}else if(l?.type==="hold"){const d=o.state==="held"?l.held:l.released;r=d?.icon??n?.icon??null,a=d?.label??n?.label??""}return o.icon!=null&&(r=l?.plugin?E(l.plugin,o.icon):o.icon),o.label!=null&&(a=o.label),{icon:r,label:a,error:o.error}}function p1(n,e){const t=se(e),o=n?.kind?.min??0,l=t.state!=null?Number(t.state):NaN;return Number.isFinite(l)?l:o}function se(n){return n==null?{state:null,error:null,label:null,icon:null}:typeof n=="string"?{state:n,error:null,label:null,icon:null}:{state:n.state??null,error:n.error??null,label:n.label??null,icon:n.icon??null}}const Me={"obs/obs-logo.svg":{kind:"image",svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="#302E31"/><svg x="43.52" y="43.52" width="168.96" height="168.96" viewBox="0 0 24 24"><g fill="#fff"><path d="M12,24C5.383,24,0,18.617,0,12S5.383,0,12,0s12,5.383,12,12S18.617,24,12,24z M12,1.109 C5.995,1.109,1.11,5.995,1.11,12C1.11,18.005,5.995,22.89,12,22.89S22.89,18.005,22.89,12C22.89,5.995,18.005,1.109,12,1.109z M6.182,5.99c0.352-1.698,1.503-3.229,3.05-3.996c-0.269,0.273-0.595,0.483-0.844,0.78c-1.02,1.1-1.48,2.692-1.199,4.156 c0.355,2.235,2.455,4.06,4.732,4.028c1.765,0.079,3.485-0.937,4.348-2.468c1.848,0.063,3.645,1.017,4.7,2.548 c0.54,0.799,0.962,1.736,0.991,2.711c-0.342-1.295-1.202-2.446-2.375-3.095c-1.135-0.639-2.529-0.802-3.772-0.425 c-1.56,0.448-2.849,1.723-3.293,3.293c-0.377,1.25-0.216,2.628,0.377,3.772c-0.825,1.429-2.315,2.449-3.932,2.756 c-1.244,0.261-2.551,0.059-3.709-0.464c1.036,0.302,2.161,0.355,3.191-0.011c1.381-0.457,2.522-1.567,3.024-2.935 c0.556-1.49,0.345-3.261-0.591-4.54c-0.7-1.007-1.803-1.717-3.002-1.969c-0.38-0.068-0.764-0.098-1.148-0.134 c-0.611-1.231-0.834-2.66-0.528-3.996L6.182,5.99z"/></g></svg></svg>'},circle:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
</svg>`},square:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
</svg>`},"circle-dot":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <circle cx="12" cy="12" r="1" />
</svg>`},"circle-pause":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <line x1="10" x2="10" y1="15" y2="9" />
  <line x1="14" x2="14" y1="15" y2="9" />
</svg>`},play:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <polygon points="6 3 20 12 6 21 6 3" />
</svg>`},pause:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="14" y="4" width="4" height="16" rx="1" />
  <rect x="6" y="4" width="4" height="16" rx="1" />
</svg>`},"bookmark-plus":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
  <line x1="12" x2="12" y1="7" y2="13" />
  <line x1="15" x2="9" y1="10" y2="10" />
</svg>`},"radio-tower":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9" />
  <path d="M7.8 4.7a6.14 6.14 0 0 0-.8 7.5" />
  <circle cx="12" cy="9" r="2" />
  <path d="M16.2 4.8c2 2 2.26 5.11.8 7.47" />
  <path d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1" />
  <path d="M9.5 18h5" />
  <path d="m8 22 4-11 4 11" />
</svg>`},webcam:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="10" r="8" />
  <circle cx="12" cy="10" r="3" />
  <path d="M7 22h10" />
  <path d="M12 22v-4" />
</svg>`},history:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />
  <path d="M12 7v5l4 2" />
</svg>`},save:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
  <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
  <path d="M7 3v4a1 1 0 0 0 1 1h7" />
</svg>`},layers:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
  <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
  <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
</svg>`},"user-round":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="8" r="5" />
  <path d="M20 21a8 8 0 0 0-16 0" />
</svg>`},"layout-grid":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="7" height="7" x="3" y="3" rx="1" />
  <rect width="7" height="7" x="14" y="3" rx="1" />
  <rect width="7" height="7" x="14" y="14" rx="1" />
  <rect width="7" height="7" x="3" y="14" rx="1" />
</svg>`},eye:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
  <circle cx="12" cy="12" r="3" />
</svg>`},"eye-off":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
  <path d="m2 2 20 20" />
</svg>`},"sliders-vertical":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="4" x2="4" y1="21" y2="14" />
  <line x1="4" x2="4" y1="10" y2="3" />
  <line x1="12" x2="12" y1="21" y2="12" />
  <line x1="12" x2="12" y1="8" y2="3" />
  <line x1="20" x2="20" y1="21" y2="16" />
  <line x1="20" x2="20" y1="12" y2="3" />
  <line x1="2" x2="6" y1="14" y2="14" />
  <line x1="10" x2="14" y1="8" y2="8" />
  <line x1="18" x2="22" y1="16" y2="16" />
</svg>`},"volume-2":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
  <path d="M16 9a5 5 0 0 1 0 6" />
  <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
</svg>`},"volume-x":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
  <line x1="22" x2="16" y1="9" y2="15" />
  <line x1="16" x2="22" y1="9" y2="15" />
</svg>`},"circle-play":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <polygon points="10 8 16 12 10 16 10 8" />
</svg>`},"square-split-horizontal":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3" />
  <path d="M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3" />
  <line x1="12" x2="12" y1="4" y2="20" />
</svg>`},"arrow-left-right":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 3 4 7l4 4" />
  <path d="M4 7h16" />
  <path d="m16 21 4-4-4-4" />
  <path d="M20 17H4" />
</svg>`},filter:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
</svg>`},check:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>`},x:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>`},camera:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
  <circle cx="12" cy="13" r="3" />
</svg>`},"arrow-right":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="m12 5 7 7-7 7" />
</svg>`},"undo-2":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 14 4 9l5-5" />
  <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" />
</svg>`},"monitor-play":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 7.75a.75.75 0 0 1 1.142-.638l3.664 2.249a.75.75 0 0 1 0 1.278l-3.664 2.25a.75.75 0 0 1-1.142-.64z" />
  <path d="M12 17v4" />
  <path d="M8 21h8" />
  <rect x="2" y="3" width="20" height="14" rx="2" />
</svg>`},gauge:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12 14 4-4" />
  <path d="M3.34 19a10 10 0 1 1 17.32 0" />
</svg>`},globe:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
  <path d="M2 12h20" />
</svg>`},"discord/discord-logo.svg":{kind:"image",svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="#5865F2"/><svg x="48.64" y="48.64" width="158.72" height="158.72" viewBox="0 0 256 199"><path d="M216.856 16.597A208.502 208.502 0 0 0 164.042 0c-2.275 4.113-4.933 9.645-6.766 14.046-19.692-2.961-39.203-2.961-58.533 0-1.832-4.4-4.55-9.933-6.846-14.046a207.809 207.809 0 0 0-52.855 16.638C5.618 67.147-3.443 116.4 1.087 164.956c22.169 16.555 43.653 26.612 64.775 33.193A161.094 161.094 0 0 0 79.735 175.3a136.413 136.413 0 0 1-21.846-10.632 108.636 108.636 0 0 0 5.356-4.237c42.122 19.702 87.89 19.702 129.51 0a131.66 131.66 0 0 0 5.355 4.237 136.07 136.07 0 0 1-21.886 10.653c4.006 8.02 8.638 15.67 13.873 22.848 21.142-6.58 42.646-16.637 64.815-33.213 5.316-56.288-9.08-105.09-38.056-148.36ZM85.474 135.095c-12.645 0-23.015-11.805-23.015-26.18s10.149-26.2 23.015-26.2c12.867 0 23.236 11.804 23.015 26.2.02 14.375-10.148 26.18-23.015 26.18Zm85.051 0c-12.645 0-23.014-11.805-23.014-26.18s10.148-26.2 23.014-26.2c12.867 0 23.236 11.804 23.015 26.2 0 14.375-10.148 26.18-23.015 26.18Z" fill="#fff"/></svg></svg>'},mic:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
  <line x1="12" x2="12" y1="19" y2="22" />
</svg>`},"mic-off":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="2" x2="22" y1="2" y2="22" />
  <path d="M18.89 13.23A7.12 7.12 0 0 0 19 12v-2" />
  <path d="M5 10v2a7 7 0 0 0 12 5" />
  <path d="M15 9.34V5a3 3 0 0 0-5.68-1.33" />
  <path d="M9 9v3a3 3 0 0 0 5.12 2.12" />
  <line x1="12" x2="12" y1="19" y2="22" />
</svg>`},headphones:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
</svg>`},"headphone-off":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 14h-1.343" />
  <path d="M9.128 3.47A9 9 0 0 1 21 12v3.343" />
  <path d="m2 2 20 20" />
  <path d="M20.414 20.414A2 2 0 0 1 19 21h-1a2 2 0 0 1-2-2v-3" />
  <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 2.636-6.364" />
</svg>`},"audio-lines":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 10v3" />
  <path d="M6 6v11" />
  <path d="M10 3v18" />
  <path d="M14 8v7" />
  <path d="M18 5v13" />
  <path d="M22 10v3" />
</svg>`},keyboard:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 8h.01" />
  <path d="M12 12h.01" />
  <path d="M14 8h.01" />
  <path d="M16 12h.01" />
  <path d="M18 8h.01" />
  <path d="M6 8h.01" />
  <path d="M7 16h10" />
  <path d="M8 12h.01" />
  <rect width="20" height="16" x="2" y="4" rx="2" />
</svg>`},"phone-off":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91" />
  <line x1="22" x2="2" y1="2" y2="22" />
</svg>`},hash:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="4" x2="20" y1="9" y2="9" />
  <line x1="4" x2="20" y1="15" y2="15" />
  <line x1="10" x2="8" y1="3" y2="21" />
  <line x1="16" x2="14" y1="3" y2="21" />
</svg>`},"video-off":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196" />
  <path d="M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" />
  <path d="m2 2 20 20" />
</svg>`},video:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
  <rect x="2" y="6" width="14" height="12" rx="2" />
</svg>`},"screen-share-off":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" />
  <path d="M8 21h8" />
  <path d="M12 17v4" />
  <path d="m22 3-5 5" />
  <path d="m17 3 5 5" />
</svg>`},"screen-share":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" />
  <path d="M8 21h8" />
  <path d="M12 17v4" />
  <path d="m17 8 5-5" />
  <path d="M17 3h5v5" />
</svg>`},headset:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />
  <path d="M21 16v2a4 4 0 0 1-4 4h-5" />
</svg>`},"audio-waveform":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2" />
</svg>`},bell:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
</svg>`},"spotify/app-icon.svg":{kind:"image",svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1ED760"/><stop offset="1" stop-color="#1ED760"/></linearGradient>
    <linearGradient id="shine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.22"/><stop offset="0.5" stop-color="#fff" stop-opacity="0"/></linearGradient>
  </defs>
  <path d="M512.0 256.0L512.0 306.7L511.9 322.9L511.9 334.7L511.8 344.2L511.6 352.5L511.4 359.7L511.2 366.3L511.0 372.3L510.7 377.9L510.4 383.1L510.1 388.0L509.7 392.6L509.4 397.0L508.9 401.1L508.5 405.1L508.0 408.9L507.5 412.5L506.9 416.0L506.3 419.4L505.7 422.7L505.1 425.8L504.4 428.9L503.7 431.8L502.9 434.6L502.1 437.4L501.3 440.1L500.5 442.7L499.6 445.2L498.6 447.6L497.7 450.0L496.7 452.3L495.7 454.6L494.6 456.8L493.5 458.9L492.4 461.0L491.2 463.0L490.0 464.9L488.7 466.9L487.4 468.7L486.1 470.5L484.7 472.3L483.3 474.0L481.9 475.7L480.4 477.3L478.9 478.9L477.3 480.4L475.7 481.9L474.0 483.3L472.3 484.7L470.5 486.1L468.7 487.4L466.9 488.7L464.9 490.0L463.0 491.2L461.0 492.4L458.9 493.5L456.8 494.6L454.6 495.7L452.3 496.7L450.0 497.7L447.6 498.6L445.2 499.6L442.7 500.5L440.1 501.3L437.4 502.1L434.6 502.9L431.8 503.7L428.9 504.4L425.8 505.1L422.7 505.7L419.4 506.3L416.0 506.9L412.5 507.5L408.9 508.0L405.1 508.5L401.1 508.9L397.0 509.4L392.6 509.7L388.0 510.1L383.1 510.4L377.9 510.7L372.3 511.0L366.3 511.2L359.7 511.4L352.5 511.6L344.2 511.8L334.7 511.9L322.9 511.9L306.7 512.0L256.0 512.0L205.3 512.0L189.1 511.9L177.3 511.9L167.8 511.8L159.5 511.6L152.3 511.4L145.7 511.2L139.7 511.0L134.1 510.7L128.9 510.4L124.0 510.1L119.4 509.7L115.0 509.4L110.9 508.9L106.9 508.5L103.1 508.0L99.5 507.5L96.0 506.9L92.6 506.3L89.3 505.7L86.2 505.1L83.1 504.4L80.2 503.7L77.4 502.9L74.6 502.1L71.9 501.3L69.3 500.5L66.8 499.6L64.4 498.6L62.0 497.7L59.7 496.7L57.4 495.7L55.2 494.6L53.1 493.5L51.0 492.4L49.0 491.2L47.1 490.0L45.1 488.7L43.3 487.4L41.5 486.1L39.7 484.7L38.0 483.3L36.3 481.9L34.7 480.4L33.1 478.9L31.6 477.3L30.1 475.7L28.7 474.0L27.3 472.3L25.9 470.5L24.6 468.7L23.3 466.9L22.0 464.9L20.8 463.0L19.6 461.0L18.5 458.9L17.4 456.8L16.3 454.6L15.3 452.3L14.3 450.0L13.4 447.6L12.4 445.2L11.5 442.7L10.7 440.1L9.9 437.4L9.1 434.6L8.3 431.8L7.6 428.9L6.9 425.8L6.3 422.7L5.7 419.4L5.1 416.0L4.5 412.5L4.0 408.9L3.5 405.1L3.1 401.1L2.6 397.0L2.3 392.6L1.9 388.0L1.6 383.1L1.3 377.9L1.0 372.3L0.8 366.3L0.6 359.7L0.4 352.5L0.2 344.2L0.1 334.7L0.1 322.9L0.0 306.7L0.0 256.0L0.0 205.3L0.1 189.1L0.1 177.3L0.2 167.8L0.4 159.5L0.6 152.3L0.8 145.7L1.0 139.7L1.3 134.1L1.6 128.9L1.9 124.0L2.3 119.4L2.6 115.0L3.1 110.9L3.5 106.9L4.0 103.1L4.5 99.5L5.1 96.0L5.7 92.6L6.3 89.3L6.9 86.2L7.6 83.1L8.3 80.2L9.1 77.4L9.9 74.6L10.7 71.9L11.5 69.3L12.4 66.8L13.4 64.4L14.3 62.0L15.3 59.7L16.3 57.4L17.4 55.2L18.5 53.1L19.6 51.0L20.8 49.0L22.0 47.1L23.3 45.1L24.6 43.3L25.9 41.5L27.3 39.7L28.7 38.0L30.1 36.3L31.6 34.7L33.1 33.1L34.7 31.6L36.3 30.1L38.0 28.7L39.7 27.3L41.5 25.9L43.3 24.6L45.1 23.3L47.1 22.0L49.0 20.8L51.0 19.6L53.1 18.5L55.2 17.4L57.4 16.3L59.7 15.3L62.0 14.3L64.4 13.4L66.8 12.4L69.3 11.5L71.9 10.7L74.6 9.9L77.4 9.1L80.2 8.3L83.1 7.6L86.2 6.9L89.3 6.3L92.6 5.7L96.0 5.1L99.5 4.5L103.1 4.0L106.9 3.5L110.9 3.1L115.0 2.6L119.4 2.3L124.0 1.9L128.9 1.6L134.1 1.3L139.7 1.0L145.7 0.8L152.3 0.6L159.5 0.4L167.8 0.2L177.3 0.1L189.1 0.1L205.3 0.0L256.0 0.0L306.7 0.0L322.9 0.1L334.7 0.1L344.2 0.2L352.5 0.4L359.7 0.6L366.3 0.8L372.3 1.0L377.9 1.3L383.1 1.6L388.0 1.9L392.6 2.3L397.0 2.6L401.1 3.1L405.1 3.5L408.9 4.0L412.5 4.5L416.0 5.1L419.4 5.7L422.7 6.3L425.8 6.9L428.9 7.6L431.8 8.3L434.6 9.1L437.4 9.9L440.1 10.7L442.7 11.5L445.2 12.4L447.6 13.4L450.0 14.3L452.3 15.3L454.6 16.3L456.8 17.4L458.9 18.5L461.0 19.6L463.0 20.8L464.9 22.0L466.9 23.3L468.7 24.6L470.5 25.9L472.3 27.3L474.0 28.7L475.7 30.1L477.3 31.6L478.9 33.1L480.4 34.7L481.9 36.3L483.3 38.0L484.7 39.7L486.1 41.5L487.4 43.3L488.7 45.1L490.0 47.1L491.2 49.0L492.4 51.0L493.5 53.1L494.6 55.2L495.7 57.4L496.7 59.7L497.7 62.0L498.6 64.4L499.6 66.8L500.5 69.3L501.3 71.9L502.1 74.6L502.9 77.4L503.7 80.2L504.4 83.1L505.1 86.2L505.7 89.3L506.3 92.6L506.9 96.0L507.5 99.5L508.0 103.1L508.5 106.9L508.9 110.9L509.4 115.0L509.7 119.4L510.1 124.0L510.4 128.9L510.7 134.1L511.0 139.7L511.2 145.7L511.4 152.3L511.6 159.5L511.8 167.8L511.9 177.3L511.9 189.1L512.0 205.3Z" fill="url(#bg)"/>
  <path d="M512.0 256.0L512.0 306.7L511.9 322.9L511.9 334.7L511.8 344.2L511.6 352.5L511.4 359.7L511.2 366.3L511.0 372.3L510.7 377.9L510.4 383.1L510.1 388.0L509.7 392.6L509.4 397.0L508.9 401.1L508.5 405.1L508.0 408.9L507.5 412.5L506.9 416.0L506.3 419.4L505.7 422.7L505.1 425.8L504.4 428.9L503.7 431.8L502.9 434.6L502.1 437.4L501.3 440.1L500.5 442.7L499.6 445.2L498.6 447.6L497.7 450.0L496.7 452.3L495.7 454.6L494.6 456.8L493.5 458.9L492.4 461.0L491.2 463.0L490.0 464.9L488.7 466.9L487.4 468.7L486.1 470.5L484.7 472.3L483.3 474.0L481.9 475.7L480.4 477.3L478.9 478.9L477.3 480.4L475.7 481.9L474.0 483.3L472.3 484.7L470.5 486.1L468.7 487.4L466.9 488.7L464.9 490.0L463.0 491.2L461.0 492.4L458.9 493.5L456.8 494.6L454.6 495.7L452.3 496.7L450.0 497.7L447.6 498.6L445.2 499.6L442.7 500.5L440.1 501.3L437.4 502.1L434.6 502.9L431.8 503.7L428.9 504.4L425.8 505.1L422.7 505.7L419.4 506.3L416.0 506.9L412.5 507.5L408.9 508.0L405.1 508.5L401.1 508.9L397.0 509.4L392.6 509.7L388.0 510.1L383.1 510.4L377.9 510.7L372.3 511.0L366.3 511.2L359.7 511.4L352.5 511.6L344.2 511.8L334.7 511.9L322.9 511.9L306.7 512.0L256.0 512.0L205.3 512.0L189.1 511.9L177.3 511.9L167.8 511.8L159.5 511.6L152.3 511.4L145.7 511.2L139.7 511.0L134.1 510.7L128.9 510.4L124.0 510.1L119.4 509.7L115.0 509.4L110.9 508.9L106.9 508.5L103.1 508.0L99.5 507.5L96.0 506.9L92.6 506.3L89.3 505.7L86.2 505.1L83.1 504.4L80.2 503.7L77.4 502.9L74.6 502.1L71.9 501.3L69.3 500.5L66.8 499.6L64.4 498.6L62.0 497.7L59.7 496.7L57.4 495.7L55.2 494.6L53.1 493.5L51.0 492.4L49.0 491.2L47.1 490.0L45.1 488.7L43.3 487.4L41.5 486.1L39.7 484.7L38.0 483.3L36.3 481.9L34.7 480.4L33.1 478.9L31.6 477.3L30.1 475.7L28.7 474.0L27.3 472.3L25.9 470.5L24.6 468.7L23.3 466.9L22.0 464.9L20.8 463.0L19.6 461.0L18.5 458.9L17.4 456.8L16.3 454.6L15.3 452.3L14.3 450.0L13.4 447.6L12.4 445.2L11.5 442.7L10.7 440.1L9.9 437.4L9.1 434.6L8.3 431.8L7.6 428.9L6.9 425.8L6.3 422.7L5.7 419.4L5.1 416.0L4.5 412.5L4.0 408.9L3.5 405.1L3.1 401.1L2.6 397.0L2.3 392.6L1.9 388.0L1.6 383.1L1.3 377.9L1.0 372.3L0.8 366.3L0.6 359.7L0.4 352.5L0.2 344.2L0.1 334.7L0.1 322.9L0.0 306.7L0.0 256.0L0.0 205.3L0.1 189.1L0.1 177.3L0.2 167.8L0.4 159.5L0.6 152.3L0.8 145.7L1.0 139.7L1.3 134.1L1.6 128.9L1.9 124.0L2.3 119.4L2.6 115.0L3.1 110.9L3.5 106.9L4.0 103.1L4.5 99.5L5.1 96.0L5.7 92.6L6.3 89.3L6.9 86.2L7.6 83.1L8.3 80.2L9.1 77.4L9.9 74.6L10.7 71.9L11.5 69.3L12.4 66.8L13.4 64.4L14.3 62.0L15.3 59.7L16.3 57.4L17.4 55.2L18.5 53.1L19.6 51.0L20.8 49.0L22.0 47.1L23.3 45.1L24.6 43.3L25.9 41.5L27.3 39.7L28.7 38.0L30.1 36.3L31.6 34.7L33.1 33.1L34.7 31.6L36.3 30.1L38.0 28.7L39.7 27.3L41.5 25.9L43.3 24.6L45.1 23.3L47.1 22.0L49.0 20.8L51.0 19.6L53.1 18.5L55.2 17.4L57.4 16.3L59.7 15.3L62.0 14.3L64.4 13.4L66.8 12.4L69.3 11.5L71.9 10.7L74.6 9.9L77.4 9.1L80.2 8.3L83.1 7.6L86.2 6.9L89.3 6.3L92.6 5.7L96.0 5.1L99.5 4.5L103.1 4.0L106.9 3.5L110.9 3.1L115.0 2.6L119.4 2.3L124.0 1.9L128.9 1.6L134.1 1.3L139.7 1.0L145.7 0.8L152.3 0.6L159.5 0.4L167.8 0.2L177.3 0.1L189.1 0.1L205.3 0.0L256.0 0.0L306.7 0.0L322.9 0.1L334.7 0.1L344.2 0.2L352.5 0.4L359.7 0.6L366.3 0.8L372.3 1.0L377.9 1.3L383.1 1.6L388.0 1.9L392.6 2.3L397.0 2.6L401.1 3.1L405.1 3.5L408.9 4.0L412.5 4.5L416.0 5.1L419.4 5.7L422.7 6.3L425.8 6.9L428.9 7.6L431.8 8.3L434.6 9.1L437.4 9.9L440.1 10.7L442.7 11.5L445.2 12.4L447.6 13.4L450.0 14.3L452.3 15.3L454.6 16.3L456.8 17.4L458.9 18.5L461.0 19.6L463.0 20.8L464.9 22.0L466.9 23.3L468.7 24.6L470.5 25.9L472.3 27.3L474.0 28.7L475.7 30.1L477.3 31.6L478.9 33.1L480.4 34.7L481.9 36.3L483.3 38.0L484.7 39.7L486.1 41.5L487.4 43.3L488.7 45.1L490.0 47.1L491.2 49.0L492.4 51.0L493.5 53.1L494.6 55.2L495.7 57.4L496.7 59.7L497.7 62.0L498.6 64.4L499.6 66.8L500.5 69.3L501.3 71.9L502.1 74.6L502.9 77.4L503.7 80.2L504.4 83.1L505.1 86.2L505.7 89.3L506.3 92.6L506.9 96.0L507.5 99.5L508.0 103.1L508.5 106.9L508.9 110.9L509.4 115.0L509.7 119.4L510.1 124.0L510.4 128.9L510.7 134.1L511.0 139.7L511.2 145.7L511.4 152.3L511.6 159.5L511.8 167.8L511.9 177.3L511.9 189.1L512.0 205.3Z" fill="url(#shine)"/>
  <path transform="translate(102.40 102.40) scale(12.8000)" d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" fill="#ffffff"/>
</svg>`},"skip-forward":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <polygon points="5 4 15 12 5 20 5 4" />
  <line x1="19" x2="19" y1="5" y2="19" />
</svg>`},"skip-back":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <polygon points="19 20 9 12 19 4 19 20" />
  <line x1="5" x2="5" y1="19" y2="5" />
</svg>`},music:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 18V5l12-2v13" />
  <circle cx="6" cy="18" r="3" />
  <circle cx="18" cy="16" r="3" />
</svg>`},heart:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
</svg>`},shuffle:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m18 14 4 4-4 4" />
  <path d="m18 2 4 4-4 4" />
  <path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22" />
  <path d="M2 6h1.972a4 4 0 0 1 3.6 2.2" />
  <path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45" />
</svg>`},repeat:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m17 2 4 4-4 4" />
  <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
  <path d="m7 22-4-4 4-4" />
  <path d="M21 13v1a4 4 0 0 1-4 4H3" />
</svg>`},"repeat-1":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m17 2 4 4-4 4" />
  <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
  <path d="m7 22-4-4 4-4" />
  <path d="M21 13v1a4 4 0 0 1-4 4H3" />
  <path d="M11 10h1v4" />
</svg>`},"monitor-speaker":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5.5 20H8" />
  <path d="M17 9h.01" />
  <rect width="10" height="16" x="12" y="4" rx="2" />
  <path d="M8 6H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h4" />
  <circle cx="17" cy="15" r="1" />
</svg>`},"list-music":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 15V6" />
  <path d="M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
  <path d="M12 12H3" />
  <path d="M16 6H3" />
  <path d="M12 18H3" />
</svg>`},"list-plus":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 12H3" />
  <path d="M16 6H3" />
  <path d="M16 18H3" />
  <path d="M18 9v6" />
  <path d="M21 12h-6" />
</svg>`},"list-end":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 12H3" />
  <path d="M16 6H3" />
  <path d="M10 18H3" />
  <path d="M21 6v10a2 2 0 0 1-2 2h-5" />
  <path d="m16 16-2 2 2 2" />
</svg>`},"message-square":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
</svg>`},eraser:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21" />
  <path d="M22 21H7" />
  <path d="m5 11 9 9" />
</svg>`},smile:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M8 14s1.5 2 4 2 4-2 4-2" />
  <line x1="9" x2="9.01" y1="9" y2="9" />
  <line x1="15" x2="15.01" y1="9" y2="9" />
</svg>`},"message-circle":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
</svg>`},"user-check":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
  <circle cx="9" cy="7" r="4" />
  <polyline points="16 11 18 13 22 9" />
</svg>`},star:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
</svg>`},hourglass:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 22h14" />
  <path d="M5 2h14" />
  <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
  <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
</svg>`},megaphone:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m3 11 18-5v12L3 14v-3z" />
  <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
</svg>`},pencil:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  <path d="m15 5 4 4" />
</svg>`},clapperboard:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z" />
  <path d="m6.2 5.3 3.1 3.9" />
  <path d="m12.4 3.4 3.1 4" />
  <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
</svg>`},radio:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" />
  <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" />
  <circle cx="12" cy="12" r="2" />
  <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" />
  <path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" />
</svg>`},lightbulb:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
  <path d="M9 18h6" />
  <path d="M10 22h4" />
</svg>`},"lightbulb-off":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5" />
  <path d="m2 2 20 20" />
  <path d="M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5" />
  <path d="M9 18h6" />
  <path d="M10 22h4" />
</svg>`},sun:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="4" />
  <path d="M12 2v2" />
  <path d="M12 20v2" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="m17.66 17.66 1.41 1.41" />
  <path d="M2 12h2" />
  <path d="M20 12h2" />
  <path d="m6.34 17.66-1.41 1.41" />
  <path d="m19.07 4.93-1.41 1.41" />
</svg>`},thermometer:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
</svg>`},palette:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
  <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
  <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
  <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
</svg>`},battery:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="16" height="10" x="2" y="7" rx="2" ry="2" />
  <line x1="22" x2="22" y1="11" y2="13" />
</svg>`},sparkles:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
  <path d="M20 3v4" />
  <path d="M22 5h-4" />
  <path d="M4 17v2" />
  <path d="M5 18H3" />
</svg>`},rocket:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
  <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
  <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
  <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
</svg>`},settings:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
  <circle cx="12" cy="12" r="3" />
</svg>`},"square-terminal":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m7 11 2-2-2-2" />
  <path d="M11 13h4" />
  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
</svg>`},"folder-open":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />
</svg>`},"volume-1":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
  <path d="M16 9a5 5 0 0 1 0 6" />
</svg>`},timer:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="10" x2="14" y1="2" y2="2" />
  <line x1="12" x2="15" y1="14" y2="11" />
  <circle cx="12" cy="14" r="8" />
</svg>`},lock:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
</svg>`},"moon-star":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9" />
  <path d="M20 3v4" />
  <path d="M22 5h-4" />
</svg>`},power:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 2v10" />
  <path d="M18.4 6.6a9 9 0 1 1-12.77.04" />
</svg>`},"rotate-cw":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />
</svg>`},"log-out":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
  <polyline points="16 17 21 12 16 7" />
  <line x1="21" x2="9" y1="12" y2="12" />
</svg>`},"trash-2":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 6h18" />
  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
  <line x1="10" x2="10" y1="11" y2="17" />
  <line x1="14" x2="14" y1="11" y2="17" />
</svg>`},"link-2":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 17H7A5 5 0 0 1 7 7h2" />
  <path d="M15 7h2a5 5 0 1 1 0 10h-2" />
  <line x1="8" x2="16" y1="12" y2="12" />
</svg>`},"toggle-left":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="12" x="2" y="6" rx="6" ry="6" />
  <circle cx="8" cy="12" r="2" />
</svg>`},activity:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
</svg>`},"alarm-clock":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="13" r="8" />
  <path d="M12 9v4l2 2" />
  <path d="M5 3 2 6" />
  <path d="m22 6-3-3" />
  <path d="M6.38 18.7 4 21" />
  <path d="M17.64 18.67 20 21" />
</svg>`},"app-window":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="2" y="4" width="20" height="16" rx="2" />
  <path d="M10 4v4" />
  <path d="M2 8h20" />
  <path d="M6 4v4" />
</svg>`},"arrow-down-to-line":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 17V3" />
  <path d="m6 11 6 6 6-6" />
  <path d="M19 21H5" />
</svg>`},"badge-dollar-sign":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
  <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
  <path d="M12 18V6" />
</svg>`},bookmark:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
</svg>`},brain:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
  <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
  <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
  <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
  <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
  <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
  <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
  <path d="M6 18a4 4 0 0 1-1.967-.516" />
  <path d="M19.967 17.484A4 4 0 0 1 18 18" />
</svg>`},"brand/blender.svg":{kind:"image",svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="#ffffff"/><svg x="48.6" y="48.6" width="158.7" height="158.7" viewBox="0 0 24 24"><path fill="#E87D0D" d="M12.51 13.214c.046-.8.438-1.506 1.03-2.006a3.424 3.424 0 0 1 2.212-.79c.85 0 1.631.3 2.211.79.592.5.983 1.206 1.028 2.005.045.823-.285 1.586-.865 2.153a3.389 3.389 0 0 1-2.374.938 3.393 3.393 0 0 1-2.376-.938c-.58-.567-.91-1.33-.865-2.152M7.35 14.831c.006.314.106.922.256 1.398a7.372 7.372 0 0 0 1.593 2.757 8.227 8.227 0 0 0 2.787 2.001 8.947 8.947 0 0 0 3.66.76 8.964 8.964 0 0 0 3.657-.772 8.285 8.285 0 0 0 2.785-2.01 7.428 7.428 0 0 0 1.592-2.762 6.964 6.964 0 0 0 .25-3.074 7.123 7.123 0 0 0-1.016-2.779 7.764 7.764 0 0 0-1.852-2.043h.002L13.566 2.55l-.02-.015c-.492-.378-1.319-.376-1.86.002-.547.382-.609 1.015-.123 1.415l-.001.001 3.126 2.543-9.53.01h-.013c-.788.001-1.545.518-1.695 1.172-.154.665.38 1.217 1.2 1.22V8.9l4.83-.01-8.62 6.617-.034.025c-.813.622-1.075 1.658-.563 2.313.52.667 1.625.668 2.447.004L7.414 14s-.069.52-.063.831zm12.09 1.741c-.97.988-2.326 1.548-3.795 1.55-1.47.004-2.827-.552-3.797-1.538a4.51 4.51 0 0 1-1.036-1.622 4.282 4.282 0 0 1 .282-3.519 4.702 4.702 0 0 1 1.153-1.371c.942-.768 2.141-1.183 3.396-1.185 1.256-.002 2.455.41 3.398 1.175.48.391.87.854 1.152 1.367a4.28 4.28 0 0 1 .522 1.706 4.236 4.236 0 0 1-.239 1.811 4.54 4.54 0 0 1-1.035 1.626"/></svg></svg>'},"brand/claude.svg":{kind:"image",svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="#D97757"/><svg x="48.6" y="48.6" width="158.7" height="158.7" viewBox="0 0 24 24"><path fill="#ffffff" d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></svg></svg>'},"brand/discord.svg":{kind:"image",svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="#5865F2"/><svg x="48.64" y="48.64" width="158.72" height="158.72" viewBox="0 0 256 199"><path d="M216.856 16.597A208.502 208.502 0 0 0 164.042 0c-2.275 4.113-4.933 9.645-6.766 14.046-19.692-2.961-39.203-2.961-58.533 0-1.832-4.4-4.55-9.933-6.846-14.046a207.809 207.809 0 0 0-52.855 16.638C5.618 67.147-3.443 116.4 1.087 164.956c22.169 16.555 43.653 26.612 64.775 33.193A161.094 161.094 0 0 0 79.735 175.3a136.413 136.413 0 0 1-21.846-10.632 108.636 108.636 0 0 0 5.356-4.237c42.122 19.702 87.89 19.702 129.51 0a131.66 131.66 0 0 0 5.355 4.237 136.07 136.07 0 0 1-21.886 10.653c4.006 8.02 8.638 15.67 13.873 22.848 21.142-6.58 42.646-16.637 64.815-33.213 5.316-56.288-9.08-105.09-38.056-148.36ZM85.474 135.095c-12.645 0-23.015-11.805-23.015-26.18s10.149-26.2 23.015-26.2c12.867 0 23.236 11.804 23.015 26.2.02 14.375-10.148 26.18-23.015 26.18Zm85.051 0c-12.645 0-23.014-11.805-23.014-26.18s10.148-26.2 23.014-26.2c12.867 0 23.236 11.804 23.015 26.2 0 14.375-10.148 26.18-23.015 26.18Z" fill="#fff"/></svg></svg>'},"brand/figma.svg":{kind:"image",svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="#1E1E1E"/><svg x="48.6" y="48.6" width="158.7" height="158.7" viewBox="0 0 24 24"><path fill="#F24E1E" d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"/></svg></svg>'},"brand/firefox.svg":{kind:"image",svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="#20123A"/><svg x="48.6" y="48.6" width="158.7" height="158.7" viewBox="0 0 24 24"><path fill="#FF7139" d="M8.824 7.287c.008 0 .004 0 0 0zm-2.8-1.4c.006 0 .003 0 0 0zm16.754 2.161c-.505-1.215-1.53-2.528-2.333-2.943.654 1.283 1.033 2.57 1.177 3.53l.002.02c-1.314-3.278-3.544-4.6-5.366-7.477-.091-.147-.184-.292-.273-.446a3.545 3.545 0 01-.13-.24 2.118 2.118 0 01-.172-.46.03.03 0 00-.027-.03.038.038 0 00-.021 0l-.006.001a.037.037 0 00-.01.005L15.624 0c-2.585 1.515-3.657 4.168-3.932 5.856a6.197 6.197 0 00-2.305.587.297.297 0 00-.147.37c.057.162.24.24.396.17a5.622 5.622 0 012.008-.523l.067-.005a5.847 5.847 0 011.957.222l.095.03a5.816 5.816 0 01.616.228c.08.036.16.073.238.112l.107.055a5.835 5.835 0 01.368.211 5.953 5.953 0 012.034 2.104c-.62-.437-1.733-.868-2.803-.681 4.183 2.09 3.06 9.292-2.737 9.02a5.164 5.164 0 01-1.513-.292 4.42 4.42 0 01-.538-.232c-1.42-.735-2.593-2.121-2.74-3.806 0 0 .537-2 3.845-2 .357 0 1.38-.998 1.398-1.287-.005-.095-2.029-.9-2.817-1.677-.422-.416-.622-.616-.8-.767a3.47 3.47 0 00-.301-.227 5.388 5.388 0 01-.032-2.842c-1.195.544-2.124 1.403-2.8 2.163h-.006c-.46-.584-.428-2.51-.402-2.913-.006-.025-.343.176-.389.206-.406.29-.787.616-1.136.974-.397.403-.76.839-1.085 1.303a9.816 9.816 0 00-1.562 3.52c-.003.013-.11.487-.19 1.073-.013.09-.026.181-.037.272a7.8 7.8 0 00-.069.667l-.002.034-.023.387-.001.06C.386 18.795 5.593 24 12.016 24c5.752 0 10.527-4.176 11.463-9.661.02-.149.035-.298.052-.448.232-1.994-.025-4.09-.753-5.844z"/></svg></svg>'},"brand/obs.svg":{kind:"image",svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="#302E31"/><svg x="43.52" y="43.52" width="168.96" height="168.96" viewBox="0 0 24 24"><g fill="#fff"><path d="M12,24C5.383,24,0,18.617,0,12S5.383,0,12,0s12,5.383,12,12S18.617,24,12,24z M12,1.109 C5.995,1.109,1.11,5.995,1.11,12C1.11,18.005,5.995,22.89,12,22.89S22.89,18.005,22.89,12C22.89,5.995,18.005,1.109,12,1.109z M6.182,5.99c0.352-1.698,1.503-3.229,3.05-3.996c-0.269,0.273-0.595,0.483-0.844,0.78c-1.02,1.1-1.48,2.692-1.199,4.156 c0.355,2.235,2.455,4.06,4.732,4.028c1.765,0.079,3.485-0.937,4.348-2.468c1.848,0.063,3.645,1.017,4.7,2.548 c0.54,0.799,0.962,1.736,0.991,2.711c-0.342-1.295-1.202-2.446-2.375-3.095c-1.135-0.639-2.529-0.802-3.772-0.425 c-1.56,0.448-2.849,1.723-3.293,3.293c-0.377,1.25-0.216,2.628,0.377,3.772c-0.825,1.429-2.315,2.449-3.932,2.756 c-1.244,0.261-2.551,0.059-3.709-0.464c1.036,0.302,2.161,0.355,3.191-0.011c1.381-0.457,2.522-1.567,3.024-2.935 c0.556-1.49,0.345-3.261-0.591-4.54c-0.7-1.007-1.803-1.717-3.002-1.969c-0.38-0.068-0.764-0.098-1.148-0.134 c-0.611-1.231-0.834-2.66-0.528-3.996L6.182,5.99z"/></g></svg></svg>'},"brand/safari.svg":{kind:"image",svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="#ffffff"/><svg x="48.6" y="48.6" width="158.7" height="158.7" viewBox="0 0 24 24"><path fill="#006CFF" d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm-.004.953h.006c.063 0 .113.05.113.113v1.842c0 .063-.05.113-.113.113h-.006a.112.112 0 0 1-.113-.113V1.066c0-.063.05-.113.113-.113zm-.941.041c.056.001.104.046.11.104l.077.918a.112.112 0 0 1-.101.12h-.01a.11.11 0 0 1-.12-.1l-.08-.919a.112.112 0 0 1 .102-.12h.01l.012-.003zm1.892 0H12.965a.113.113 0 0 1 .103.121l-.08.92a.111.111 0 0 1-.12.102h-.009a.111.111 0 0 1-.101-.121l.078-.92a.112.112 0 0 1 .111-.102zm-2.838.123a.11.11 0 0 1 .106.092l.32 1.818c.01.06-.03.119-.09.13l-.01.001a.111.111 0 0 1-.128-.09l-.32-1.818a.111.111 0 0 1 .09-.129l.01-.002a.103.103 0 0 1 .022-.002zm3.784.002h.021l.008.002c.061.01.102.07.092.131l-.32 1.814c-.011.062-.07.101-.132.09h-.005a.113.113 0 0 1-.092-.13l.32-1.815a.111.111 0 0 1 .108-.092zm-4.715.203c.048.002.09.035.103.084l.239.893a.112.112 0 0 1-.079.139l-.005.001a.114.114 0 0 1-.14-.08l-.237-.894a.11.11 0 0 1 .078-.137l.006-.002a.123.123 0 0 1 .035-.004zm5.644 0a.11.11 0 0 1 .033.004l.006.002c.06.016.097.079.08.139l-.24.892a.112.112 0 0 1-.137.08l-.005-.002a.114.114 0 0 1-.08-.138l.24-.893a.112.112 0 0 1 .103-.084zm-6.562.285a.11.11 0 0 1 .107.073L9 3.42a.107.107 0 0 1-.064.139l-.012.005a.11.11 0 0 1-.14-.066L8.15 1.76a.11.11 0 0 1 .065-.14l.014-.005a.106.106 0 0 1 .03-.008zm7.469.002c.014 0 .028.001.042.006l.012.006c.057.02.087.082.067.139l-.633 1.738a.11.11 0 0 1-.14.066l-.013-.003A.11.11 0 0 1 15 3.42l.633-1.738a.108.108 0 0 1 .096-.073zm-8.352.366a.112.112 0 0 1 .105.064l.393.838a.112.112 0 0 1-.055.148l-.008.004a.11.11 0 0 1-.146-.054l-.395-.838a.112.112 0 0 1 .055-.149l.008-.004a.11.11 0 0 1 .043-.01zm9.246 0a.11.11 0 0 1 .043.01l.006.003a.11.11 0 0 1 .053.149l-.391.838a.112.112 0 0 1-.148.054l-.006-.002a.112.112 0 0 1-.055-.148l.393-.84a.112.112 0 0 1 .105-.064zm-10.092.44c.04-.002.08.018.102.056l.922 1.597a.113.113 0 0 1-.041.155l-.006.002a.113.113 0 0 1-.154-.041l-.922-1.598a.113.113 0 0 1 .04-.154l.007-.002a.11.11 0 0 1 .052-.016zm10.94.001c.018 0 .035.004.052.014l.004.002a.114.114 0 0 1 .041.156l-.923 1.596a.114.114 0 0 1-.157.04l-.004-.001a.112.112 0 0 1-.04-.155l.925-1.595a.113.113 0 0 1 .102-.057zM5.729 2.93a.11.11 0 0 1 .093.047l.532.753a.114.114 0 0 1-.028.159l-.004.002a.114.114 0 0 1-.158-.028l-.531-.752a.114.114 0 0 1 .027-.158l.006-.002a.113.113 0 0 1 .063-.021zm12.542 0a.11.11 0 0 1 .063.02l.006.003a.112.112 0 0 1 .027.156l-.531.756a.112.112 0 0 1-.156.028l-.006-.004a.112.112 0 0 1-.028-.157l.532-.755a.11.11 0 0 1 .093-.047zm.747.578a.11.11 0 0 1 .08.027l.006.004c.047.04.053.111.013.158L17.932 5.11a.11.11 0 0 1-.157.016l-.005-.006a.11.11 0 0 1-.014-.156l1.185-1.414a.114.114 0 0 1 .077-.041zM4.984 3.51a.11.11 0 0 1 .077.039L6.244 4.96a.112.112 0 0 1-.014.158l-.003.004a.112.112 0 0 1-.159-.014L4.883 3.697a.112.112 0 0 1 .013-.158l.006-.004a.111.111 0 0 1 .082-.025zm-.714.64c.027 0 .055.01.076.032l.658.66a.107.107 0 0 1 0 .152l-.01.01a.107.107 0 0 1-.152 0l-.66-.658a.11.11 0 0 1 0-.155l.01-.01a.111.111 0 0 1 .078-.03zm15.462 0c.028 0 .055.01.077.032l.007.007a.109.109 0 0 1 0 .155l-.658.66a.109.109 0 0 1-.154 0l-.008-.008a.109.109 0 0 1 0-.154l.658-.66a.11.11 0 0 1 .078-.032zm.707.66c.038 0 .071.02.092.075a.112.112 0 0 1-.023.117l-7.606 8.08c-3.084 2.024-6.149 4.04-9.222 6.05-.078.051-.17.082-.211-.028a.112.112 0 0 1 .023-.118l7.594-8.08c3.084-2.023 6.161-4.039 9.234-6.049a.247.247 0 0 1 .12-.046zm-16.824.045a.109.109 0 0 1 .08.026l1.416 1.187a.11.11 0 0 1 .014.157l-.006.005a.11.11 0 0 1-.156.014L3.549 5.057a.109.109 0 0 1-.014-.155l.006-.007a.108.108 0 0 1 .074-.04zm17.336.756c.036 0 .072.017.094.05l.004.003a.114.114 0 0 1-.028.158l-.753.53a.112.112 0 0 1-.157-.028l-.004-.004a.114.114 0 0 1 .028-.158l.754-.53a.113.113 0 0 1 .062-.02zm-17.904.002c.02 0 .042.007.06.02l.76.531c.05.035.06.103.026.152l-.006.01a.109.109 0 0 1-.153.026l-.76-.532a.109.109 0 0 1-.025-.152l.006-.01a.108.108 0 0 1 .092-.045zm-.512.803c.018 0 .036.006.053.016l1.596.923a.111.111 0 0 1 .04.153l-.003.006a.111.111 0 0 1-.153.04L2.473 6.63a.111.111 0 0 1-.041-.152l.004-.006a.11.11 0 0 1 .1-.055zm18.932 0a.11.11 0 0 1 .1.055l.001.004a.113.113 0 0 1-.04.154l-1.596.926a.113.113 0 0 1-.155-.041l-.002-.004a.113.113 0 0 1 .041-.155l1.596-.925a.115.115 0 0 1 .055-.014zm-19.373.846c.014 0 .029.003.043.01l.838.392a.11.11 0 0 1 .052.147l-.004.01a.11.11 0 0 1-.146.052l-.838-.393a.11.11 0 0 1-.053-.146l.004-.01a.109.109 0 0 1 .104-.062zm19.81.002a.11.11 0 0 1 .106.062l.002.008a.11.11 0 0 1-.053.146l-.838.393a.11.11 0 0 1-.146-.053l-.004-.008a.11.11 0 0 1 .052-.146l.838-.393a.11.11 0 0 1 .043-.01zm-20.183.88c.014 0 .028.001.043.006l1.732.631a.112.112 0 0 1 .067.145l-.002.006a.11.11 0 0 1-.143.066l-1.732-.63a.113.113 0 0 1-.069-.145l.002-.004a.115.115 0 0 1 .102-.074zm20.549 0a.113.113 0 0 1 .11.075l.003.004a.115.115 0 0 1-.069.146l-1.732.629a.112.112 0 0 1-.145-.066l-.001-.006a.113.113 0 0 1 .068-.145l1.732-.63a.11.11 0 0 1 .034-.006zm-20.836.909a.11.11 0 0 1 .033.004l.892.24c.06.016.096.077.08.137l-.002.007a.11.11 0 0 1-.136.079l-.895-.239a.113.113 0 0 1-.078-.138l.002-.006a.113.113 0 0 1 .104-.084zm21.13.002a.115.115 0 0 1 .106.084v.004a.112.112 0 0 1-.078.138l-.893.239a.112.112 0 0 1-.138-.079v-.005a.112.112 0 0 1 .078-.14l.892-.237a.11.11 0 0 1 .033-.004zm-21.335.93.023.001 1.814.323c.062.01.101.069.09.13v.006a.111.111 0 0 1-.13.09l-1.815-.322a.113.113 0 0 1-.092-.131l.002-.006a.11.11 0 0 1 .108-.092zm21.519.001h.022c.052.002.1.038.109.092v.006c.01.062-.03.12-.092.13l-1.814.321a.113.113 0 0 1-.131-.092v-.005a.113.113 0 0 1 .092-.131l1.814-.32zm-21.644.944h.011l.922.084a.11.11 0 0 1 .102.119l-.002.01a.11.11 0 0 1-.121.1l-.922-.083a.11.11 0 0 1-.1-.12v-.009a.111.111 0 0 1 .11-.101zm21.779.002h.012c.056 0 .106.043.11.101v.008a.111.111 0 0 1-.1.121l-.923.08a.111.111 0 0 1-.12-.101v-.008a.111.111 0 0 1 .1-.121l.92-.08zm-11.82.73L6.091 16.95c2.02-1.324 4.039-2.646 6.066-3.976l-1.095-1.31zm11.87.219c.063 0 .114.05.114.113v.004c0 .063-.05.113-.113.113l-1.844.004a.113.113 0 0 1-.113-.113v-.004c0-.063.05-.113.113-.113l1.844-.004zm-21.869.002h1.844c.062 0 .112.05.112.111v.008c0 .062-.05.111-.112.111H1.064a.111.111 0 0 1-.11-.111v-.008c0-.061.049-.111.11-.111zm.952.875h.011a.11.11 0 0 1 .11.101v.006a.111.111 0 0 1-.102.121l-.922.08a.11.11 0 0 1-.119-.101l-.002-.006a.111.111 0 0 1 .102-.121l.922-.08zm19.955 0h.011l.922.08a.11.11 0 0 1 .102.119v.008a.112.112 0 0 1-.121.101l-.922-.08a.11.11 0 0 1-.102-.119v-.008a.111.111 0 0 1 .11-.101zm-18.924.705c.053.001.098.04.107.094l.002.004c.011.061-.03.12-.092.13l-1.812.32a.113.113 0 0 1-.13-.091v-.004a.115.115 0 0 1 .09-.133l1.811-.318a.117.117 0 0 1 .024-.002zm17.902 0c.008 0 .016 0 .024.002l1.816.32c.061.011.1.07.09.131v.004a.113.113 0 0 1-.131.092l-1.816-.32a.112.112 0 0 1-.09-.131v-.004a.113.113 0 0 1 .107-.094zM2.332 14.477a.11.11 0 0 1 .104.082l.002.005c.016.06-.02.121-.08.137l-.891.24a.112.112 0 0 1-.137-.08l-.002-.006a.112.112 0 0 1 .08-.136l.89-.239a.112.112 0 0 1 .034-.003zm19.332 0c.011 0 .024 0 .035.003l.893.239c.06.016.096.077.08.136l-.002.006a.111.111 0 0 1-.137.078l-.894-.238a.111.111 0 0 1-.078-.137l.002-.005a.109.109 0 0 1 .101-.082zm-18.213.517a.11.11 0 0 1 .11.074l.002.004a.112.112 0 0 1-.067.145l-1.732.63a.113.113 0 0 1-.145-.068l-.002-.004a.113.113 0 0 1 .069-.144L3.418 15a.11.11 0 0 1 .033-.006zm17.086 0c.015 0 .029 0 .043.006l1.734.63a.111.111 0 0 1 .067.143l-.002.008a.111.111 0 0 1-.143.067l-1.734-.631a.111.111 0 0 1-.066-.143l.002-.008a.111.111 0 0 1 .1-.072zM2.92 16.117a.109.109 0 0 1 .103.063l.004.01a.108.108 0 0 1-.052.144l-.838.393a.11.11 0 0 1-.147-.055l-.004-.008a.11.11 0 0 1 .053-.146l.838-.391a.112.112 0 0 1 .043-.01zm18.158 0a.11.11 0 0 1 .043.01l.838.39c.056.027.08.093.055.149l-.002.004a.112.112 0 0 1-.149.055l-.838-.391a.112.112 0 0 1-.054-.148l.002-.004a.112.112 0 0 1 .105-.065zm-16.957.315c.04-.001.078.02.1.056l.004.004a.11.11 0 0 1-.041.153l-1.596.921a.113.113 0 0 1-.154-.04l-.002-.005a.113.113 0 0 1 .04-.154l1.596-.922a.109.109 0 0 1 .053-.013zm15.756 0c.018 0 .036.004.053.013l1.597.924a.11.11 0 0 1 .041.152l-.002.004a.11.11 0 0 1-.152.041l-1.598-.921a.113.113 0 0 1-.04-.155l.001-.002a.111.111 0 0 1 .1-.056zm.328 1.193a.11.11 0 0 1 .06.021l.758.534c.05.035.061.102.026.152l-.004.008a.111.111 0 0 1-.154.027l-.756-.535a.109.109 0 0 1-.028-.152l.006-.008a.11.11 0 0 1 .092-.047zm-16.412.002c.035 0 .072.016.094.047l.004.008a.109.109 0 0 1-.028.152l-.756.531a.108.108 0 0 1-.152-.025l-.006-.008a.109.109 0 0 1 .028-.152l.755-.534a.107.107 0 0 1 .061-.019zm15.162.102a.112.112 0 0 1 .082.025l1.414 1.187a.11.11 0 0 1 .014.157l-.004.004a.113.113 0 0 1-.158.013L18.89 17.93a.11.11 0 0 1-.014-.157l.004-.005a.108.108 0 0 1 .074-.04zm-12.812 1.12a.11.11 0 0 1 .08.026l.007.008a.11.11 0 0 1 .014.154L5.06 20.451a.11.11 0 0 1-.155.012l-.008-.006a.11.11 0 0 1-.013-.154l1.185-1.414a.11.11 0 0 1 .075-.04zm11.703 0c.032 0 .065.015.088.042l1.181 1.41c.04.048.035.12-.013.16l-.002.002a.114.114 0 0 1-.16-.014l-1.182-1.41a.114.114 0 0 1 .013-.16l.002-.002a.115.115 0 0 1 .073-.027zm-12.928.114c.027 0 .054.01.074.031l.014.012a.107.107 0 0 1 0 .15l-.662.66a.105.105 0 0 1-.149 0l-.011-.011a.105.105 0 0 1 0-.149l.66-.662a.105.105 0 0 1 .074-.031zm14.164 0c.027 0 .053.01.074.031l.66.662a.106.106 0 0 1 0 .15l-.011.012a.106.106 0 0 1-.15-.002l-.66-.66a.106.106 0 0 1 .001-.15l.01-.012a.108.108 0 0 1 .076-.031zm-11.627.797c.018 0 .034.006.05.015l.007.004a.11.11 0 0 1 .04.15l-.921 1.598a.11.11 0 0 1-.15.041l-.008-.004a.111.111 0 0 1-.04-.152l.922-1.596a.113.113 0 0 1 .1-.056zm9.088.002a.11.11 0 0 1 .1.054l.925 1.596a.113.113 0 0 1-.04.154h-.005a.11.11 0 0 1-.152-.039l-.926-1.595a.113.113 0 0 1 .041-.155l.004-.002a.108.108 0 0 1 .053-.013zm-10.285.324c.021 0 .043.008.062.021l.004.002c.051.036.063.106.028.157l-.53.755a.112.112 0 0 1-.156.028l-.004-.002a.112.112 0 0 1-.027-.156l.53-.756a.113.113 0 0 1 .093-.05zm11.484.002c.036 0 .072.015.094.047l.53.756c.035.05.023.12-.028.156l-.004.002a.112.112 0 0 1-.156-.028l-.53-.755a.112.112 0 0 1 .028-.157l.004-.002a.112.112 0 0 1 .062-.02zm-8.863.342a.11.11 0 0 1 .043.006l.012.005c.056.02.084.081.064.137l-.633 1.74a.105.105 0 0 1-.136.063l-.014-.004a.106.106 0 0 1-.065-.137l.633-1.74a.107.107 0 0 1 .096-.07zm6.232 0a.107.107 0 0 1 .106.07l.633 1.738a.107.107 0 0 1-.065.137l-.015.006a.107.107 0 0 1-.137-.065L15 20.578a.107.107 0 0 1 .064-.137l.014-.005a.117.117 0 0 1 .033-.006zm-4.695.41c.008 0 .014 0 .021.002l.006.002c.062.01.101.067.09.129l-.318 1.812a.113.113 0 0 1-.131.092l-.004-.002a.111.111 0 0 1-.092-.129l.32-1.812a.113.113 0 0 1 .108-.094zm3.146.002c.008-.002.015 0 .022 0a.111.111 0 0 1 .107.092l.32 1.812c.012.061-.03.12-.091.131l-.004.002a.113.113 0 0 1-.13-.092l-.321-1.812a.113.113 0 0 1 .092-.131l.005-.002zm-5.79.119a.11.11 0 0 1 .042.01l.004.002a.114.114 0 0 1 .055.15l-.393.834a.112.112 0 0 1-.148.055l-.004-.002a.112.112 0 0 1-.055-.149l.393-.836a.112.112 0 0 1 .105-.064zm8.458 0a.108.108 0 0 1 .104.062l.39.84a.11.11 0 0 1-.052.147l-.008.004a.11.11 0 0 1-.146-.055l-.391-.838a.11.11 0 0 1 .053-.146l.008-.004a.11.11 0 0 1 .042-.01zm-4.236.018H12c.063 0 .115.05.115.113l.002 1.84c0 .063-.05.113-.113.113h-.006a.113.113 0 0 1-.113-.113l-.004-1.838c0-.063.05-.115.113-.115zm-2.592.578c.011 0 .022 0 .034.004l.005.002c.06.016.095.077.079.136l-.24.893a.111.111 0 0 1-.137.078l-.006-.002a.111.111 0 0 1-.078-.137l.24-.89a.113.113 0 0 1 .103-.084zm5.196.002a.11.11 0 0 1 .103.082l.24.89a.11.11 0 0 1-.078.137l-.006.002a.11.11 0 0 1-.136-.078l-.24-.89a.11.11 0 0 1 .078-.138l.005-.002a.112.112 0 0 1 .034-.003zm-3.475.302h.01l.008.002c.061.006.107.06.101.121l-.08.92a.112.112 0 0 1-.121.102h-.008a.11.11 0 0 1-.1-.121l.08-.922a.111.111 0 0 1 .11-.102zm1.736 0h.02a.11.11 0 0 1 .107.102l.08.924a.11.11 0 0 1-.101.119l-.008.002a.11.11 0 0 1-.12-.102l-.08-.924a.112.112 0 0 1 .102-.12z"/></svg></svg>'},"brand/spotify.svg":{kind:"image",svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="#191414"/><svg x="48.6" y="48.6" width="158.7" height="158.7" viewBox="0 0 24 24"><path fill="#1ED760" d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg></svg>'},"brand/steam.svg":{kind:"image",svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="#1B2838"/><svg x="48.6" y="48.6" width="158.7" height="158.7" viewBox="0 0 24 24"><path fill="#ffffff" d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z"/></svg></svg>'},"brand/vscode.svg":{kind:"image",svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><rect width="256" height="256" fill="#1e1e1e"/><svg x="48.64" y="48.64" width="158.72" height="158.72" viewBox="0 0 100 100"><mask id="va" width="100" height="100" x="0" y="0" mask-type="alpha" maskUnits="userSpaceOnUse"><path fill="#fff" fill-rule="evenodd" d="M70.912 99.317a6.223 6.223 0 0 0 4.96-.19l20.589-9.907A6.25 6.25 0 0 0 100 83.587V16.413a6.25 6.25 0 0 0-3.54-5.632L75.874.874a6.226 6.226 0 0 0-7.104 1.21L29.355 38.04 12.187 25.01a4.162 4.162 0 0 0-5.318.236l-5.506 5.009a4.168 4.168 0 0 0-.004 6.162L16.247 50 1.36 63.583a4.168 4.168 0 0 0 .004 6.162l5.506 5.01a4.162 4.162 0 0 0 5.318.236l17.168-13.032L68.77 97.917a6.217 6.217 0 0 0 2.143 1.4ZM75.015 27.3 45.11 50l29.906 22.701V27.3Z" clip-rule="evenodd"/></mask><g mask="url(#va)"><path fill="#0065A9" d="M96.461 10.796 75.857.876a6.23 6.23 0 0 0-7.107 1.207l-67.451 61.5a4.167 4.167 0 0 0 .004 6.162l5.51 5.009a4.167 4.167 0 0 0 5.32.236l81.228-61.62c2.725-2.067 6.639-.124 6.639 3.297v-.24a6.25 6.25 0 0 0-3.539-5.63Z"/><g filter="url(#vb)"><path fill="#007ACC" d="m96.461 89.204-20.604 9.92a6.229 6.229 0 0 1-7.107-1.207l-67.451-61.5a4.167 4.167 0 0 1 .004-6.162l5.51-5.009a4.167 4.167 0 0 1 5.32-.236l81.228 61.62c2.725 2.067 6.639.124 6.639-3.297v.24a6.25 6.25 0 0 1-3.539 5.63Z"/></g><g filter="url(#vc)"><path fill="#1F9CF0" d="M75.858 99.126a6.232 6.232 0 0 1-7.108-1.21c2.306 2.307 6.25.674 6.25-2.588V4.672c0-3.262-3.944-4.895-6.25-2.589a6.232 6.232 0 0 1 7.108-1.21l20.6 9.908A6.25 6.25 0 0 1 100 16.413v67.174a6.25 6.25 0 0 1-3.541 5.633l-20.601 9.906Z"/></g><path fill="url(#vd)" fill-rule="evenodd" d="M70.851 99.317a6.224 6.224 0 0 0 4.96-.19L96.4 89.22a6.25 6.25 0 0 0 3.54-5.633V16.413a6.25 6.25 0 0 0-3.54-5.632L75.812.874a6.226 6.226 0 0 0-7.104 1.21L29.294 38.04 12.126 25.01a4.162 4.162 0 0 0-5.317.236l-5.507 5.009a4.168 4.168 0 0 0-.004 6.162L16.186 50 1.298 63.583a4.168 4.168 0 0 0 .004 6.162l5.507 5.009a4.162 4.162 0 0 0 5.317.236L29.294 61.96l39.414 35.958a6.218 6.218 0 0 0 2.143 1.4ZM74.954 27.3 45.048 50l29.906 22.701V27.3Z" clip-rule="evenodd" opacity=".25" style="mix-blend-mode:overlay"/></g><defs><filter id="vb" width="116.727" height="92.246" x="-8.394" y="15.829" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"/><feOffset/><feGaussianBlur stdDeviation="4.167"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/><feBlend in2="BackgroundImageFix" mode="overlay" result="effect1_dropShadow"/><feBlend in="SourceGraphic" in2="effect1_dropShadow" result="shape"/></filter><filter id="vc" width="47.917" height="116.151" x="60.417" y="-8.076" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"/><feOffset/><feGaussianBlur stdDeviation="4.167"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/><feBlend in2="BackgroundImageFix" mode="overlay" result="effect1_dropShadow"/><feBlend in="SourceGraphic" in2="effect1_dropShadow" result="shape"/></filter><linearGradient id="vd" x1="49.939" x2="49.939" y1=".258" y2="99.742" gradientUnits="userSpaceOnUse"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs></svg></svg>'},bug:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m8 2 1.88 1.88" />
  <path d="M14.12 3.88 16 2" />
  <path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" />
  <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6" />
  <path d="M12 20v-9" />
  <path d="M6.53 9C4.6 8.8 3 7.1 3 5" />
  <path d="M6 13H2" />
  <path d="M3 21c0-2.1 1.7-3.9 3.8-4" />
  <path d="M20.97 5c0 2.1-1.6 3.8-3.5 4" />
  <path d="M22 13h-4" />
  <path d="M17.2 17c2.1.1 3.8 1.9 3.8 4" />
</svg>`},cast:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" />
  <path d="M2 12a9 9 0 0 1 8 8" />
  <path d="M2 16a5 5 0 0 1 4 4" />
  <line x1="2" x2="2.01" y1="20" y2="20" />
</svg>`},"chart-bar":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 3v16a2 2 0 0 0 2 2h16" />
  <path d="M7 16h8" />
  <path d="M7 11h12" />
  <path d="M7 6h3" />
</svg>`},"circle-stop":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <rect x="9" y="9" width="6" height="6" rx="1" />
</svg>`},"cloud-sun":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 2v2" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="M20 12h2" />
  <path d="m19.07 4.93-1.41 1.41" />
  <path d="M15.947 12.65a4 4 0 0 0-5.925-4.128" />
  <path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z" />
</svg>`},coffee:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 2v2" />
  <path d="M14 2v2" />
  <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
  <path d="M6 2v2" />
</svg>`},compass:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
  <circle cx="12" cy="12" r="10" />
</svg>`},cpu:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="16" height="16" x="4" y="4" rx="2" />
  <rect width="6" height="6" x="9" y="9" rx="1" />
  <path d="M15 2v2" />
  <path d="M15 20v2" />
  <path d="M2 15h2" />
  <path d="M2 9h2" />
  <path d="M20 15h2" />
  <path d="M20 9h2" />
  <path d="M9 2v2" />
  <path d="M9 20v2" />
</svg>`},download:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <polyline points="7 10 12 15 17 10" />
  <line x1="12" x2="12" y1="15" y2="3" />
</svg>`},drum:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m2 2 8 8" />
  <path d="m22 2-8 8" />
  <ellipse cx="12" cy="9" rx="10" ry="5" />
  <path d="M7 13.4v7.9" />
  <path d="M12 14v8" />
  <path d="M17 13.4v7.9" />
  <path d="M2 9v8a10 5 0 0 0 20 0V9" />
</svg>`},dumbbell:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14.4 14.4 9.6 9.6" />
  <path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z" />
  <path d="m21.5 21.5-1.4-1.4" />
  <path d="M3.9 3.9 2.5 2.5" />
  <path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z" />
</svg>`},film:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M7 3v18" />
  <path d="M3 7.5h4" />
  <path d="M3 12h18" />
  <path d="M3 16.5h4" />
  <path d="M17 3v18" />
  <path d="M17 7.5h4" />
  <path d="M17 16.5h4" />
</svg>`},flag:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
  <line x1="4" x2="4" y1="22" y2="15" />
</svg>`},folder:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
</svg>`},"folder-heart":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.5" />
  <path d="M13.9 17.45c-1.2-1.2-1.14-2.8-.2-3.73a2.43 2.43 0 0 1 3.44 0l.36.34.34-.34a2.43 2.43 0 0 1 3.45-.01c.95.95 1 2.53-.2 3.74L17.5 21Z" />
</svg>`},frown:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
  <line x1="9" x2="9.01" y1="9" y2="9" />
  <line x1="15" x2="15.01" y1="9" y2="9" />
</svg>`},"gamepad-2":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="6" x2="10" y1="11" y2="11" />
  <line x1="8" x2="8" y1="9" y2="13" />
  <line x1="15" x2="15.01" y1="12" y2="12" />
  <line x1="18" x2="18.01" y1="10" y2="10" />
  <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" />
</svg>`},"git-branch":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="6" x2="6" y1="3" y2="15" />
  <circle cx="18" cy="6" r="3" />
  <circle cx="6" cy="18" r="3" />
  <path d="M18 9a9 9 0 0 1-9 9" />
</svg>`},"git-commit-horizontal":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="3" />
  <line x1="3" x2="9" y1="12" y2="12" />
  <line x1="15" x2="21" y1="12" y2="12" />
</svg>`},"git-fork":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="18" r="3" />
  <circle cx="6" cy="6" r="3" />
  <circle cx="18" cy="6" r="3" />
  <path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9" />
  <path d="M12 12v3" />
</svg>`},hammer:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9" />
  <path d="m18 15 4-4" />
  <path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" />
</svg>`},"hand-heart":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
  <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
  <path d="m2 15 6 6" />
  <path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z" />
</svg>`},"heart-handshake":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  <path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66" />
  <path d="m18 15-2-2" />
  <path d="m15 18-2-2" />
</svg>`},image:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
  <circle cx="9" cy="9" r="2" />
  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
</svg>`},lamp:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 2h8l4 10H4L8 2Z" />
  <path d="M12 12v6" />
  <path d="M8 22v-2c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2H8Z" />
</svg>`},"lamp-desk":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m14 5-3 3 2 7 8-8-7-2Z" />
  <path d="m14 5-3 3-3-3 3-3 3 3Z" />
  <path d="M9.5 6.5 4 12l3 6" />
  <path d="M3 22v-2c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2H3Z" />
</svg>`},"layout-dashboard":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="7" height="9" x="3" y="3" rx="1" />
  <rect width="7" height="5" x="14" y="3" rx="1" />
  <rect width="7" height="9" x="14" y="12" rx="1" />
  <rect width="7" height="5" x="3" y="16" rx="1" />
</svg>`},"list-checks":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m3 17 2 2 4-4" />
  <path d="m3 7 2 2 4-4" />
  <path d="M13 6h8" />
  <path d="M13 12h8" />
  <path d="M13 18h8" />
</svg>`},mail:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="16" x="2" y="4" rx="2" />
  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
</svg>`},"maximize-2":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <polyline points="15 3 21 3 21 9" />
  <polyline points="9 21 3 21 3 15" />
  <line x1="21" x2="14" y1="3" y2="10" />
  <line x1="3" x2="10" y1="21" y2="14" />
</svg>`},"memory-stick":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 19v-3" />
  <path d="M10 19v-3" />
  <path d="M14 19v-3" />
  <path d="M18 19v-3" />
  <path d="M8 11V9" />
  <path d="M16 11V9" />
  <path d="M12 11V9" />
  <path d="M2 15h20" />
  <path d="M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1.1a2 2 0 0 0 0 3.837V17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5.1a2 2 0 0 0 0-3.837Z" />
</svg>`},"mic-vocal":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12" />
  <path d="M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2-2.072-.356-2.775-3.369-1.5-4.5" />
  <circle cx="16" cy="7" r="5" />
</svg>`},microchip:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 12h2" />
  <path d="M18 16h2" />
  <path d="M18 20h2" />
  <path d="M18 4h2" />
  <path d="M18 8h2" />
  <path d="M4 12h2" />
  <path d="M4 16h2" />
  <path d="M4 20h2" />
  <path d="M4 4h2" />
  <path d="M4 8h2" />
  <path d="M8 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-1.5c-.276 0-.494.227-.562.495a2 2 0 0 1-3.876 0C9.994 2.227 9.776 2 9.5 2z" />
</svg>`},monitor:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="14" x="2" y="3" rx="2" />
  <line x1="8" x2="16" y1="21" y2="21" />
  <line x1="12" x2="12" y1="17" y2="21" />
</svg>`},moon:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
</svg>`},"notebook-pen":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
  <path d="M2 6h4" />
  <path d="M2 10h4" />
  <path d="M2 14h4" />
  <path d="M2 18h4" />
  <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
</svg>`},"panel-left":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M9 3v18" />
</svg>`},"panel-right":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M15 3v18" />
</svg>`},popcorn:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 8a2 2 0 0 0 0-4 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0 0 4" />
  <path d="M10 22 9 8" />
  <path d="m14 22 1-14" />
  <path d="M20 8c.5 0 .9.4.8 1l-2.6 12c-.1.5-.7 1-1.2 1H7c-.6 0-1.1-.4-1.2-1L3.2 9c-.1-.6.3-1 .8-1Z" />
</svg>`},"redo-2":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 14 5-5-5-5" />
  <path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13" />
</svg>`},scissors:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="6" cy="6" r="3" />
  <path d="M8.12 8.12 12 12" />
  <path d="M20 4 8.12 15.88" />
  <circle cx="6" cy="18" r="3" />
  <path d="M14.8 14.8 20 20" />
</svg>`},speaker:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="16" height="20" x="4" y="2" rx="2" />
  <path d="M12 6h.01" />
  <circle cx="12" cy="14" r="4" />
  <path d="M12 14h.01" />
</svg>`},"square-arrow-right":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M8 12h8" />
  <path d="m12 16 4-4-4-4" />
</svg>`},"sun-medium":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="4" />
  <path d="M12 3v1" />
  <path d="M12 20v1" />
  <path d="M3 12h1" />
  <path d="M20 12h1" />
  <path d="m18.364 5.636-.707.707" />
  <path d="m6.343 17.657-.707.707" />
  <path d="m5.636 5.636.707.707" />
  <path d="m17.657 17.657.707.707" />
</svg>`},"swatch-book":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z" />
  <path d="M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7" />
  <path d="M 7 17h.01" />
  <path d="m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8" />
</svg>`},terminal:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <polyline points="4 17 10 11 4 5" />
  <line x1="12" x2="20" y1="19" y2="19" />
</svg>`},"thermometer-sun":{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 9a4 4 0 0 0-2 7.5" />
  <path d="M12 3v2" />
  <path d="m6.6 18.4-1.4 1.4" />
  <path d="M20 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
  <path d="M4 13H2" />
  <path d="M6.34 7.34 4.93 5.93" />
</svg>`},turtle:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12 10 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a8 8 0 1 0-16 0v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3l2-4h4Z" />
  <path d="M4.82 7.9 8 10" />
  <path d="M15.18 7.9 12 10" />
  <path d="M16.93 10H20a2 2 0 0 1 0 4H2" />
</svg>`},upload:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <polyline points="17 8 12 3 7 8" />
  <line x1="12" x2="12" y1="3" y2="15" />
</svg>`},users:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
  <circle cx="9" cy="7" r="4" />
  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
</svg>`},wifi:{kind:"lucide",svg:`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 20h.01" />
  <path d="M2 8.82a15 15 0 0 1 20 0" />
  <path d="M5 12.859a10 10 0 0 1 14 0" />
  <path d="M8.5 16.429a5 5 0 0 1 7 0" />
</svg>`}},Se={plugins:[{manifest:{id:"obs",name:"OBS Studio",icon:"obs-logo.svg",description:"Control OBS Studio — record, stream, scenes, sources & more.",version:"1.2.0"},actions:{actions:[{id:"obs-record-ed72741a",label:"Record",type:"toggle",icon:"circle",inputs:[],states:[{value:"stopped",label:"Record Off",icon:"square"},{value:"recording",label:"Recording",icon:"circle-dot"}]},{id:"obs-record-pause-4244b8ea",label:"Record Pause",type:"toggle",icon:"circle-pause",inputs:[],states:[{value:"recording",label:"Recording",icon:"play"},{value:"paused",label:"Paused",icon:"pause"}]},{id:"obs-chapter-marker-4be527eb",label:"Chapter Marker",type:"button",icon:"bookmark-plus",inputs:[{key:"chapterName",label:"Chapter Name",type:"text",placeholder:"Chapter 1"}]},{id:"obs-stream-7bf73cfe",label:"Stream",type:"toggle",icon:"radio-tower",inputs:[],states:[{value:"stopped",label:"Offline",icon:"circle"},{value:"streaming",label:"Live",icon:"circle-dot"}]},{id:"obs-virtual-cam-104c20ef",label:"Virtual Camera",type:"toggle",icon:"webcam",inputs:[],states:[{value:"off",label:"Virtual Cam Off",icon:"circle"},{value:"on",label:"Virtual Cam On",icon:"circle-dot"}]},{id:"obs-replay-buffer-3f4dff76",label:"Replay Buffer",type:"toggle",icon:"history",inputs:[],states:[{value:"stopped",label:"Buffer Off",icon:"circle"},{value:"active",label:"Buffer On",icon:"circle-dot"}]},{id:"obs-replay-buffer-save-96e7eed3",label:"Save Replay",type:"button",icon:"save",inputs:[]},{id:"obs-scene-collection-20fdb0a6",label:"Scene Collection",type:"button",icon:"layers",inputs:[{key:"collection",label:"Scene Collection",type:"select",query:"get-scene-collections"}]},{id:"obs-profile-60a18746",label:"Profile",type:"button",icon:"user-round",inputs:[{key:"profile",label:"Profile",type:"select",query:"get-profiles"}]},{id:"obs-scene-a2ac83d5",label:"Scene",type:"button",icon:"layout-grid",inputs:[{key:"scene",label:"Scene",type:"select",query:"get-scenes"}]},{id:"obs-source-visibility-bca6aa1e",label:"Source Visibility",type:"toggle",icon:"eye",inputs:[{key:"scene",label:"Scene",type:"select",query:"get-scenes"},{key:"source",label:"Source",type:"select",query:{id:"get-scene-items",args:["scene"]},showIf:{key:"scene",truthy:!0}}],states:[{value:"visible",label:"Visible",icon:"eye"},{value:"hidden",label:"Hidden",icon:"eye-off"}]},{id:"obs-audio-mixer-668159b4",label:"Audio Mixer",type:"toggle",icon:"sliders-vertical",inputs:[{key:"source",label:"Audio Source",type:"select",query:"get-audio-inputs"}],states:[{value:"unmuted",label:"Unmuted",icon:"volume-2"},{value:"muted",label:"Muted",icon:"volume-x"}]},{id:"obs-media-source-control-5717acb6",label:"Media Source Control",type:"button",icon:"circle-play",inputs:[{key:"source",label:"Media Source",type:"select",query:"get-media-sources"},{key:"action",label:"Action",type:"select",options:[{value:"OBS_WEBSOCKET_MEDIA_INPUT_ACTION_PLAY",label:"Play"},{value:"OBS_WEBSOCKET_MEDIA_INPUT_ACTION_PAUSE",label:"Pause"},{value:"OBS_WEBSOCKET_MEDIA_INPUT_ACTION_STOP",label:"Stop"},{value:"OBS_WEBSOCKET_MEDIA_INPUT_ACTION_RESTART",label:"Restart"},{value:"OBS_WEBSOCKET_MEDIA_INPUT_ACTION_NEXT",label:"Next"},{value:"OBS_WEBSOCKET_MEDIA_INPUT_ACTION_PREVIOUS",label:"Previous"}]}]},{id:"obs-studio-mode-1d66ebda",label:"Studio Mode",type:"toggle",icon:"square-split-horizontal",inputs:[],states:[{value:"off",label:"Studio Off",icon:"circle"},{value:"on",label:"Studio On",icon:"circle-dot"}]},{id:"obs-transition-6e59d0f1",label:"Transition",type:"button",icon:"arrow-left-right",inputs:[{key:"transition",label:"Transition",type:"select",query:"get-transitions"},{key:"duration",label:"Duration (ms)",type:"text",placeholder:"300"}]},{id:"obs-filter-fd1631fa",label:"Filter",type:"toggle",icon:"filter",inputs:[{key:"source",label:"Source",type:"select",query:"get-sources"},{key:"filter",label:"Filter",type:"select",query:{id:"get-filters",args:["source"]},showIf:{key:"source",truthy:!0}}],states:[{value:"enabled",label:"Filter On",icon:"check"},{value:"disabled",label:"Filter Off",icon:"x"}]},{id:"obs-screenshot-13eff773",label:"Screenshot",type:"button",icon:"camera",inputs:[{key:"source",label:"Source",type:"select",query:"get-sources"},{key:"imageFormat",label:"Format",type:"select",options:[{value:"png",label:"PNG"},{value:"jpg",label:"JPEG"},{value:"bmp",label:"BMP"}]},{key:"imagePath",label:"Save Path",type:"text",placeholder:"C:\\screenshots\\shot.png"},{key:"imageWidth",label:"Width (px)",type:"text",placeholder:"1920"},{key:"imageHeight",label:"Height (px)",type:"text",placeholder:"1080"}]},{id:"obs-scene-transition-c99f754c",label:"Scene Transition",type:"button",icon:"arrow-right",inputs:[]},{id:"obs-previous-scene-40cd2fa3",label:"Previous Scene",type:"button",icon:"undo-2",inputs:[]},{id:"obs-preview-scene-48dd77b6",label:"Preview Scene",type:"button",icon:"monitor-play",inputs:[{key:"scene",label:"Preview Scene",type:"select",query:"get-scenes"}]},{id:"obs-source-volume-8d3b1f9f",label:"Source Volume",type:"slider",icon:"volume-2",inputs:[{key:"source",label:"Audio Source",type:"select",query:"get-audio-inputs"},{key:"step",label:"Step (%)",type:"text",placeholder:"5",default:"5"}],min:0,max:100,step:1,unit:"%"},{id:"obs-stats-de414a1a",label:"OBS Stats",type:"button",icon:"gauge",inputs:[{key:"stat",label:"Show",type:"select",options:[{value:"cpu",label:"OBS CPU usage"},{value:"fps",label:"Frames per second"},{value:"dropped",label:"Dropped frames (output)"},{value:"skipped",label:"Skipped frames (render)"}],default:"cpu"}]},{id:"obs-browser-source-3539f26e",label:"Browser Source",type:"button",icon:"globe",inputs:[{key:"source",label:"Browser Source",type:"select",query:"get-browser-sources"},{key:"url",label:"Set URL (optional)",type:"text",placeholder:"https://…"}]}]}},{manifest:{id:"discord",name:"Discord",icon:"discord-logo.svg",description:"Control Discord — mute, deafen, PTT, channels, volume, soundboard & more.",version:"1.3.0"},actions:{actions:[{id:"discord-mute-7a489323",label:"Mute",type:"toggle",icon:"mic",inputs:[],states:[{value:"unmuted",label:"Unmuted",icon:"mic"},{value:"muted",label:"Muted",icon:"mic-off"}]},{id:"discord-deafen-603baf7b",label:"Deafen",type:"toggle",icon:"headphones",inputs:[],states:[{value:"undeafened",label:"Undeafened",icon:"headphones"},{value:"deafened",label:"Deafened",icon:"headphone-off"}]},{id:"discord-push-to-talk-2696ac30",label:"Push to Talk",type:"hold",icon:"mic-off",inputs:[],released:{label:"Idle",icon:"mic-off"},held:{label:"Talking",icon:"mic"}},{id:"discord-push-to-mute-38618631",label:"Push to Mute",type:"hold",icon:"mic",inputs:[],released:{label:"Active",icon:"mic"},held:{label:"Muted",icon:"mic-off"}},{id:"discord-voice-mode-toggle-bfd559e1",label:"Voice Input Mode",type:"toggle",icon:"audio-lines",inputs:[],states:[{value:"VOICE_ACTIVITY",label:"Voice Activity",icon:"audio-lines"},{value:"PUSH_TO_TALK",label:"Push to Talk",icon:"keyboard"}]},{id:"discord-join-voice-channel-9bd9896e",label:"Join Voice Channel",type:"toggle",icon:"volume-2",inputs:[{key:"guildId",label:"Server",type:"select",query:"discord-get-guilds"},{key:"channelId",label:"Voice Channel",type:"select",query:{id:"discord-get-voice-channels",args:["guildId"]},showIf:{key:"guildId",truthy:!0}},{key:"force",label:"Force Join (auto-disconnect current channel first)",type:"checkbox",default:!0}],states:[{value:"idle",label:"Join",icon:"volume-2"},{value:"in",label:"In Channel",icon:"audio-lines"}]},{id:"discord-leave-voice-channel-163b1b68",label:"Leave Voice Channel",type:"toggle",icon:"phone-off",inputs:[],states:[{value:"idle",label:"Not in Call",icon:"phone-off"},{value:"in-call",label:"In Call — Disconnect",icon:"phone-off"}]},{id:"discord-text-channel-fbfa568e",label:"Text Channel",type:"button",icon:"hash",inputs:[{key:"guildId",label:"Server",type:"select",query:"discord-get-guilds"},{key:"channelId",label:"Text Channel",type:"select",query:{id:"discord-get-text-channels",args:["guildId"]},showIf:{key:"guildId",truthy:!0}}]},{id:"discord-server-jump-9ad2f831",label:"Server Jump",type:"button",icon:"hash",inputs:[{key:"guildId",label:"Server",type:"select",query:"discord-get-guilds"},{key:"channelId",label:"Landing Channel (optional)",type:"select",query:{id:"discord-get-text-channels",args:["guildId"]},showIf:{key:"guildId",truthy:!0}}]},{id:"discord-open-direct-message-fb442af7",label:"Open Direct Message",type:"button",icon:"hash",inputs:[{key:"friendId",label:"Friend",type:"select",query:"discord-get-friends"}]},{id:"discord-video-toggle-afe8a8ec",label:"Video Toggle",type:"toggle",icon:"video-off",inputs:[],states:[{value:"off",label:"Camera Off",icon:"video-off"},{value:"on",label:"Camera On",icon:"video"}]},{id:"discord-stream-toggle-08e6a7d0",label:"Stream Toggle",type:"toggle",icon:"screen-share-off",inputs:[],states:[{value:"off",label:"Share Off",icon:"screen-share-off"},{value:"on",label:"Sharing",icon:"screen-share"}]},{id:"discord-volume-control-6328f34e",label:"Volume Control",type:"button",icon:"volume-2",inputs:[{key:"device",label:"Device",type:"select",options:[{value:"output",label:"Output (Speakers/Headphones)"},{value:"input",label:"Input (Microphone)"},{value:"both",label:"Both"}]},{key:"mode",label:"Mode",type:"select",options:[{value:"adjust",label:"Adjust by step"},{value:"set",label:"Set exact value"},{value:"mute",label:"Toggle mute"}]},{key:"step",label:"Step / Target Volume (0–200)",type:"text",placeholder:"10",showIf:{key:"mode",in:["adjust","set"]}}]},{id:"discord-output-volume-993e8f49",label:"Output Volume",type:"slider",icon:"volume-2",inputs:[],min:0,max:200,step:1,unit:"%"},{id:"discord-user-volume-control-34af6f48",label:"User Volume",type:"button",icon:"volume-2",inputs:[{key:"userId",label:"Call Member",type:"select",query:"discord-get-current-voice-users"},{key:"mode",label:"Mode",type:"select",options:[{value:"adjust",label:"Adjust by step"},{value:"set",label:"Set exact value"},{value:"mute",label:"Toggle mute"}]},{key:"step",label:"Step / Target (0–200)",type:"text",placeholder:"10",showIf:{key:"mode",in:["adjust","set"]}}]},{id:"discord-set-audio-device-8946eede",label:"Set Audio Device",type:"button",icon:"headset",inputs:[{key:"deviceType",label:"Device Type",type:"select",options:[{value:"output",label:"Output (Speakers)"},{value:"input",label:"Input (Microphone)"},{value:"both",label:"Both"}]},{key:"deviceId",label:"Device",type:"select",query:{id:"discord-get-audio-devices",args:["deviceType"]}}]},{id:"discord-soundboard-a7fbd098",label:"Soundboard",type:"button",icon:"audio-waveform",inputs:[{key:"guildId",label:"Sound Source",type:"select",options:[{value:"__default__",label:"Discord Default Sounds"}],default:"__default__",query:"discord-get-guilds-with-default-sounds"},{key:"soundId",label:"Sound",type:"select",query:{id:"discord-get-soundboard-sounds",args:["guildId"]}}]},{id:"discord-voice-channel-wheel-81870d2d",label:"Voice Channels",type:"wheel",icon:"volume-2",inputs:[{key:"guildId",label:"Server",type:"select",query:"discord-get-guilds"},{key:"force",label:"Force Join",type:"checkbox",default:!0}]},{id:"discord-call-member-mute-wheel-762f81cd",label:"Call Member Mute",type:"wheel",icon:"mic",inputs:[]},{id:"discord-activity-preset-83b6825a",label:"Activity Preset",type:"button",icon:"discord-logo.svg",inputs:[{key:"details",label:"Details",type:"text",placeholder:"Pair programming"},{key:"stateText",label:"State",type:"text",placeholder:"In NerveDeck"},{key:"clearExisting",label:"Clear current activity instead",type:"checkbox",default:!1}]},{id:"discord-soundboard-wheel-95bfb8d1",label:"Soundboard Wheel",type:"wheel",icon:"audio-waveform",inputs:[{key:"guildId",label:"Sound Source",type:"select",options:[{value:"__default__",label:"Discord Default Sounds"}],default:"__default__",query:"discord-get-guilds-with-default-sounds"}]},{id:"discord-notifications-dd81edcc",label:"Notifications",type:"toggle",icon:"bell",inputs:[{key:"onPress",label:"On Press Action",type:"select",options:[{value:"nothing",label:"Do nothing"},{value:"clear",label:"Clear count"},{value:"open_channel",label:"Open most recent channel"}]}],states:[{value:"none",label:"No Alerts",icon:"bell"},{value:"active",label:"Unread!",icon:"bell"}]}]}},{manifest:{id:"spotify",name:"Spotify",icon:"app-icon.svg",description:"Play, pause, skip and now playing for the Spotify desktop app; likes, shuffle, repeat, volume, devices, playlists and the queue with your own Spotify app.",version:"1.3.1"},actions:{actions:[{id:"spotify-play-pause-d77d199a",label:"Play / Pause",type:"toggle",icon:"play",inputs:[],states:[{value:"paused",label:"Paused",icon:"play"},{value:"playing",label:"Playing",icon:"pause"}]},{id:"spotify-next-fd90e8b4",label:"Next Track",type:"button",icon:"skip-forward",inputs:[]},{id:"spotify-previous-d6cb8ade",label:"Previous Track",type:"button",icon:"skip-back",inputs:[]},{id:"spotify-now-playing-6e941857",label:"Now Playing",type:"button",icon:"music",inputs:[]},{id:"spotify-like-c51eb717",label:"Like Song",type:"toggle",icon:"heart",inputs:[],states:[{value:"not-liked",label:"Not Liked",icon:"heart-plus"},{value:"liked",label:"Liked",icon:"heart"}]},{id:"spotify-shuffle-dafecc75",label:"Shuffle",type:"toggle",icon:"shuffle",inputs:[],states:[{value:"off",label:"Shuffle Off",icon:"arrow-right"},{value:"on",label:"Shuffle On",icon:"shuffle"}]},{id:"spotify-repeat-e73c77e6",label:"Repeat",type:"toggle",icon:"repeat",inputs:[],states:[{value:"off",label:"Repeat Off",icon:"arrow-right"},{value:"context",label:"Repeat All",icon:"repeat"},{value:"track",label:"Repeat One",icon:"repeat-1"}]},{id:"spotify-volume-55e54e39",label:"Spotify Volume",type:"slider",icon:"volume-2",inputs:[{key:"step",label:"Step (%)",type:"text",placeholder:"5",default:"5"}],min:0,max:100,step:1,unit:"%"},{id:"spotify-device-61d181a6",label:"Play On Device",type:"button",icon:"monitor-speaker",inputs:[{key:"device",label:"Device",type:"combobox",query:"get-devices",help:"A Spotify Connect device: this computer, a phone, a speaker. It must have Spotify open."}]},{id:"spotify-devices-wheel-1c7173d2",label:"Devices",type:"wheel",icon:"monitor-speaker",inputs:[]},{id:"spotify-play-playlist-a19a3259",label:"Play Playlist",type:"button",icon:"list-music",inputs:[{key:"playlist",label:"Playlist",type:"combobox",query:"get-playlists"}]},{id:"spotify-add-to-playlist-019842e0",label:"Add Song to Playlist",type:"button",icon:"list-plus",inputs:[{key:"playlist",label:"Playlist",type:"combobox",query:"get-playlists"}]},{id:"spotify-add-to-queue-df82ba5f",label:"Add to Queue",type:"button",icon:"list-end",inputs:[{key:"link",label:"Song or episode link",type:"text",placeholder:"https://open.spotify.com/track/…",placeholders:!0,help:"A Spotify link or URI (spotify:track:…). {clipboard} queues the link you copied."}]},{id:"spotify-playlists-wheel-958bc002",label:"Playlists",type:"wheel",icon:"list-music",inputs:[]}]}},{manifest:{id:"twitch",name:"Twitch",icon:"twitch",description:"Chat, chat modes, ads, stream info, markers, clips, viewers and live channels on Twitch.",version:"1.1.0"},actions:{actions:[{id:"twitch-chat-message-0d8fb9ed",label:"Chat Message",type:"button",icon:"message-square",inputs:[{key:"message",label:"Message",type:"textarea",placeholder:"Follow me on …"}]},{id:"twitch-clear-chat-b10e79a8",label:"Clear Chat",type:"button",icon:"eraser",inputs:[]},{id:"twitch-emote-only-78e275d1",label:"Emote-Only Chat",type:"toggle",icon:"smile",inputs:[],states:[{value:"off",label:"Off",icon:"message-circle"},{value:"on",label:"On",icon:"smile"}]},{id:"twitch-follower-only-cf0be792",label:"Follower-Only Chat",type:"toggle",icon:"user-check",inputs:[],states:[{value:"off",label:"Off",icon:"message-circle"},{value:"on",label:"On",icon:"user-check"}]},{id:"twitch-sub-only-65014f8c",label:"Subscriber-Only Chat",type:"toggle",icon:"star",inputs:[],states:[{value:"off",label:"Off",icon:"message-circle"},{value:"on",label:"On",icon:"star"}]},{id:"twitch-slow-mode-1c1086e4",label:"Slow Mode",type:"toggle",icon:"hourglass",inputs:[{key:"seconds",label:"Seconds between messages",type:"text",placeholder:"30",default:"30"}],states:[{value:"off",label:"Off",icon:"message-circle"},{value:"on",label:"On",icon:"hourglass"}]},{id:"twitch-ad-break-2589cdbb",label:"Run Ad",type:"button",icon:"megaphone",inputs:[{key:"length",label:"Length",type:"select",options:[{value:"30",label:"30 s"},{value:"60",label:"1 min"},{value:"90",label:"1 min 30 s"},{value:"120",label:"2 min"},{value:"150",label:"2 min 30 s"},{value:"180",label:"3 min"}],default:"60"}]},{id:"twitch-stream-info-e03cbeb6",label:"Stream Info",type:"button",icon:"pencil",inputs:[{key:"title",label:"Title (empty keeps it)",type:"text"},{key:"category",label:"Category (empty keeps it)",type:"text",placeholder:"Just Chatting"}]},{id:"twitch-marker-4527abc3",label:"Stream Marker",type:"button",icon:"bookmark-plus",inputs:[{key:"description",label:"Description (optional)",type:"text"}]},{id:"twitch-create-clip-c25ad0ed",label:"Create Clip",type:"button",icon:"clapperboard",inputs:[{key:"open",label:"Open the clip editor",type:"checkbox"}]},{id:"twitch-viewers-9b976266",label:"Viewer Count",type:"button",icon:"eye",inputs:[]},{id:"twitch-channel-live-62078723",label:"Channel Monitor",type:"toggle",icon:"radio",inputs:[{key:"channel",label:"Channel",type:"text",placeholder:"streamer name"}],states:[{value:"offline",label:"Offline",icon:"radio"},{value:"live",label:"Live",icon:"circle-dot"}]}]}},{manifest:{id:"elgato-lights",name:"Elgato Lights",icon:"lamp",description:"Key Light, Ring Light and Light Strip: power, brightness, temperature and color.",version:"1.1.0"},actions:{actions:[{id:"elgato-lights-power-a5198065",label:"Power",type:"toggle",icon:"lightbulb",inputs:[{key:"light",label:"Light",type:"select",query:"get-lights",default:"__all__"}],states:[{value:"off",label:"Off",icon:"lightbulb-off"},{value:"on",label:"On",icon:"lightbulb"}]},{id:"elgato-lights-brightness-7a13ef21",label:"Brightness",type:"slider",icon:"sun",inputs:[{key:"light",label:"Light",type:"select",query:"get-lights",default:"__all__"},{key:"step",label:"Step (%)",type:"text",placeholder:"5",default:"5"}],min:0,max:100,step:1,unit:"%"},{id:"elgato-lights-set-brightness-fe0f99b3",label:"Set Brightness",type:"button",icon:"sun",inputs:[{key:"light",label:"Light",type:"select",query:"get-lights",default:"__all__"},{key:"value",label:"Brightness (%)",type:"text",placeholder:"50",default:"50"}]},{id:"elgato-lights-temperature-6ab40412",label:"Temperature",type:"slider",icon:"thermometer",inputs:[{key:"light",label:"Light",type:"select",query:"get-lights",default:"__all__"},{key:"step",label:"Step (K)",type:"text",placeholder:"100",default:"100"}],min:2900,max:7e3,step:50,unit:"K"},{id:"elgato-lights-set-temperature-2a4bb305",label:"Set Temperature",type:"button",icon:"thermometer",inputs:[{key:"light",label:"Light",type:"select",query:"get-lights",default:"__all__"},{key:"value",label:"Temperature (K, 2900–7000)",type:"text",placeholder:"5000",default:"5000"}]},{id:"elgato-lights-set-color-9bb40ea1",label:"Set Color (Light Strip)",type:"button",icon:"palette",inputs:[{key:"light",label:"Light",type:"select",query:"get-lights",default:"__all__"},{key:"color",label:"Color (#RRGGBB)",type:"text",placeholder:"#FF8800",default:"#FF8800"}]},{id:"elgato-lights-battery-a2c842d1",label:"Battery (Key Light Mini)",type:"button",icon:"battery",inputs:[{key:"light",label:"Light",type:"select",query:"get-lights"}]}]}},{manifest:{id:"hue",name:"Philips Hue",icon:"lamp-ceiling",description:"Hue lights, rooms and zones: power, brightness, color temperature, color and scenes.",version:"1.0.0"},actions:{actions:[{id:"hue-power-c803a9e3",label:"Power",type:"toggle",icon:"lightbulb",inputs:[{key:"target",label:"Light, room or zone",type:"select",query:"targets",default:"group:0"}],states:[{value:"off",label:"Off",icon:"lightbulb-off"},{value:"on",label:"On",icon:"lightbulb"}]},{id:"hue-brightness-62ca1d61",label:"Brightness",type:"slider",icon:"sun",inputs:[{key:"target",label:"Light, room or zone",type:"select",query:"targets",default:"group:0"},{key:"step",label:"Step (%)",type:"text",placeholder:"5",default:"5"}],min:0,max:100,step:1,unit:"%"},{id:"hue-set-brightness-af3d1c18",label:"Set Brightness",type:"button",icon:"sun",inputs:[{key:"target",label:"Light, room or zone",type:"select",query:"targets",default:"group:0"},{key:"value",label:"Brightness (%)",type:"text",placeholder:"50",default:"50"}]},{id:"hue-temperature-6c1a79b9",label:"Color Temperature",type:"slider",icon:"thermometer",inputs:[{key:"target",label:"Light, room or zone",type:"select",query:"targets",default:"group:0"},{key:"step",label:"Step (K)",type:"text",placeholder:"100",default:"100"}],min:2e3,max:6500,step:100,unit:"K"},{id:"hue-set-color-f33ad4bb",label:"Set Color",type:"button",icon:"palette",inputs:[{key:"target",label:"Light, room or zone",type:"select",query:"targets",default:"group:0"},{key:"color",label:"Color (#RRGGBB)",type:"text",placeholder:"#FF8800",default:"#FF8800"}]},{id:"hue-scene-771cabe1",label:"Scene",type:"button",icon:"sparkles",inputs:[{key:"scene",label:"Scene",type:"select",query:"scenes"}]},{id:"hue-scenes-wheel-827e9a21",label:"Scenes Wheel",type:"wheel",icon:"sparkles",inputs:[{key:"room",label:"Room or zone",type:"select",query:"rooms",default:"0"}]}]}}]};let R=0;const f=n=>`${n.toLowerCase().replace(/[^a-z0-9]+/g,"-")}-${++R}`,i=(n,e,t,o={})=>({id:f(n),label:n,icon:e,note:t,kind:{type:"button",plugin:o.plugin??"nervedeck-actions",action_type:o.action??"demo",inputs:{}}}),g=(n,e,t,o,l={})=>({id:l.id??f(n),label:n,icon:e,note:t,kind:{type:"toggle",plugin:l.plugin??"nervedeck-actions",action_type:"demo",inputs:{},default_state:o[0][0],states:o.map(([r,a,d])=>({value:r,label:a,icon:d}))}}),k=(n,e,t,{min:o=0,max:l=100,step:r=1,unit:a="%",id:d}={})=>({id:d??f(n),label:n,icon:e,note:t,kind:{type:"slider",plugin:"nervedeck-actions",action_type:"demo",inputs:{},min:o,max:l,step:r,unit:a}}),Ce=(n,e,t,o)=>({id:f(n),label:n,icon:e,note:t,kind:{type:"dynamic",plugin:"nervedeck-actions",action_type:"demo",inputs:{},sample:o}}),Be=(n,e,t,o)=>({id:f(n),label:n,icon:e,note:t,kind:{type:"multi",actions:[],sets:o}}),_e=(n,e,t)=>({id:f(n),label:n,icon:e,kind:{type:"link",profile_id:t}}),v=(n,e,t)=>({id:f(n),label:n,icon:e,kind:{type:"folder",items:t}}),y=(n,e,t,o,l={})=>({id:n,name:e,icon:t,keybind:null,auto_open:l.auto_open??null,placement:{mode:"cursor"},anchored:!1,hover_mode:!1,items:o}),C=(n="discord")=>g("Mute","mic","Discord · local RPC pipe. No keystroke, works while you're in a game.",[["unmuted","Mute","mic"],["muted","Muted","mic-off"]],{id:"discord-mute",plugin:n}),ae=()=>g("Deafen","headphones","Discord · local RPC pipe",[["off","Deafen","headphones"],["on","Deafened","headphone-off"]],{id:"discord-deafen",plugin:"discord"}),re={macos:{windows:v("Windows","app-window",[i("Left Half","panel-left","macOS Tools · Accessibility API"),i("Right Half","panel-right","macOS Tools · Accessibility API"),i("Fill","maximize-2","macOS Tools · Accessibility API"),i("Next Display","monitor","macOS Tools · Accessibility API"),i("Mission Control","layout-dashboard","macOS · Mission Control"),i("Next Space","square-arrow-right","macOS Tools · Spaces")]),next:()=>i("Next Space","square-arrow-right","macOS Tools · Spaces"),lock:i("Lock Screen","lock","macOS · SACLockScreenImmediate"),screenshot:i("Screenshot","camera","macOS · the Screenshot app"),focus:g("Focus","moon","macOS · Do Not Disturb",[["off","Focus","moon"],["on","Focus On","moon-star"]]),browser:i("Safari","brand/safari.svg","Launch app · focuses it when already open"),terminal:i("Terminal","square-terminal","Launch app"),files:i("Finder","folder-open","Launch app")},windows:{windows:v("Windows","app-window",[i("Snap Left","panel-left","Windows Tools · Win32 window API"),i("Snap Right","panel-right","Windows Tools · Win32 window API"),i("Maximize","maximize-2","Windows Tools · Win32 window API"),i("Next Display","monitor","Windows Tools · Win32 window API"),i("Task View","layout-dashboard","Windows · Task View"),i("Next Desktop","square-arrow-right","Windows Tools · virtual desktops")]),next:()=>i("Next Desktop","square-arrow-right","Windows Tools · virtual desktops"),lock:i("Lock","lock","Windows · LockWorkStation"),screenshot:i("Snip","scissors","Windows · ms-screenclip:"),focus:g("Focus","moon","Windows · Focus session",[["off","Focus","moon"],["on","Focus On","moon-star"]]),browser:i("Firefox","brand/firefox.svg","Launch app · focuses it when already open"),terminal:i("Terminal","square-terminal","Launch app"),files:i("Explorer","folder-open","Launch app")},linux:{windows:v("Windows","app-window",[i("Tile Left","panel-left","Linux Tools · KWin script / GNOME extension"),i("Tile Right","panel-right","Linux Tools · KWin script / GNOME extension"),i("Maximize","maximize-2","Linux Tools · KWin / GNOME Shell"),i("Next Display","monitor","Linux Tools · KWin / GNOME Shell"),i("Overview","layout-dashboard","Linux Tools · KWin / GNOME Shell"),i("Next Workspace","square-arrow-right","Linux Tools · D-Bus")]),next:()=>i("Next Workspace","square-arrow-right","Linux Tools · D-Bus"),lock:i("Lock","lock","Linux · logind over D-Bus"),screenshot:i("Screenshot","camera","Linux · the screenshot portal"),focus:g("Do Not Disturb","moon","Linux · notifications over D-Bus",[["off","Do Not Disturb","moon"],["on","Quiet","moon-star"]]),browser:i("Firefox","brand/firefox.svg","Launch app · focuses it when already open"),terminal:i("Terminal","square-terminal","Launch app"),files:i("Files","folder-open","Launch app")}};function Ae(n){const e=re[n];return y("desktop","Everyday","sparkles",[i("Play / Pause","play","Media key → the OS media session"),i("Next","skip-forward","Media key → the OS media session"),k("Volume","volume-2","System volume · the OS audio API",{id:"system-volume"}),C(),e.screenshot,v("Apps","layout-grid",[e.browser,i("VS Code","brand/vscode.svg","Launch app"),i("Spotify","brand/spotify.svg","Launch app"),i("Discord","brand/discord.svg","Launch app"),e.terminal,v("Creative","palette",[i("Figma","brand/figma.svg","Launch app"),i("Blender","brand/blender.svg","Launch app"),i("OBS Studio","brand/obs.svg","Launch app"),v("Projects","folder-heart",[i("Album Art","image","Open file"),i("Launch Video","clapperboard","Open file"),i("Brand Kit","swatch-book","Open folder"),i("Storyboard","film","Open file")])]),e.files]),e.windows,e.focus,e.lock])}const Oe=()=>y("discord","Discord","brand/discord.svg",[C(),ae(),v("Voice","volume-2",[i("General","hash","Discord · join voice channel"),i("Squad","gamepad-2","Discord · join voice channel"),i("Music","music","Discord · join voice channel"),i("Leave","phone-off","Discord · leave voice")]),v("Soundboard","audio-lines",[i("Airhorn","megaphone","Discord · soundboard"),i("Applause","hand-heart","Discord · soundboard"),i("Drumroll","drum","Discord · soundboard"),i("Sad Trombone","frown","Discord · soundboard")]),g("Camera","video","Discord · camera toggle",[["off","Camera","video-off"],["on","Camera On","video"]],{plugin:"discord"}),g("Go Live","cast","Discord · screen share",[["off","Go Live","cast"],["on","Sharing","screen-share"]],{plugin:"discord"}),k("Voice Volume","speaker","Discord · output volume",{id:"discord-volume"}),i("Push to Talk","mic-vocal","Discord · hold action: talks while held")],{auto_open:{process:"Discord"}}),Ie=n=>y("game","In Game","gamepad-2",[C(),k("Game Volume","volume-2","Per-app volume · just this game, not the system",{id:"game-volume"}),v("Music","music",[i("Play / Pause","play","Spotify · SMTC / AppleScript / MPRIS"),i("Next","skip-forward","Spotify · SMTC / AppleScript / MPRIS"),g("Like","heart","Spotify · Web API",[["off","Like","heart"],["on","Liked","heart-handshake"]],{plugin:"spotify"}),k("Music Volume","volume-1","Spotify · per-app volume",{id:"music-volume"})]),i("Save Replay","history","OBS · replay buffer over obs-websocket"),i("Clip","scissors","OBS · chapter marker"),ae(),re[n].next(),v("Squad","users",[i("Join Squad","gamepad-2","Discord · join voice channel"),i("Airhorn","megaphone","Discord · soundboard"),i("Leave","phone-off","Discord · leave voice")])],{auto_open:{process:"game"}}),je=()=>y("obs","OBS Studio","brand/obs.svg",[g("Go Live","radio","OBS · obs-websocket v5, live state on the item",[["off","Go Live","radio"],["on","LIVE","radio-tower"]],{plugin:"obs"}),g("Record","circle-dot","OBS · obs-websocket v5",[["off","Record","circle-dot"],["on","Recording","circle-stop"]],{plugin:"obs"}),v("Scenes","clapperboard",[i("Camera","video","OBS · switch scene"),i("Screen","monitor","OBS · switch scene"),i("Be Right Back","coffee","OBS · switch scene"),i("Starting Soon","timer","OBS · switch scene")]),i("Save Replay","history","OBS · replay buffer"),C(),i("Marker","bookmark","OBS · chapter marker"),g("Virtual Cam","webcam","OBS · virtual camera",[["off","Virtual Cam","webcam"],["on","Cam On","camera"]],{plugin:"obs"}),k("Mic Gain","mic-vocal","OBS · audio mixer",{id:"obs-mic"})],{auto_open:{process:"obs"}}),Pe=n=>y("vscode","VS Code","brand/vscode.svg",[i("Command Palette","terminal","VS Code · NerveDeck companion extension"),v("Debug","bug",[i("Start","play","VS Code · debug API"),i("Step Over","redo-2","VS Code · debug API"),i("Step Into","arrow-down-to-line","VS Code · debug API"),i("Stop","square","VS Code · debug API")]),i("Claude 42%","brand/claude.svg","AI Stats · your plan's usage, live on the item"),i("CPU 23%","cpu","System Stats · live on the item"),i("GPU 61%","microchip","System Stats · live on the item"),i("RAM 18 GB","memory-stick","System Stats · live on the item"),v("Git","git-branch",[i("Commit","git-commit-horizontal","VS Code · source control"),i("Push","upload","VS Code · source control"),i("Pull","download","VS Code · source control"),i("Branches","git-fork","VS Code · source control")]),i("Run Task","list-checks","VS Code · tasks API")],{auto_open:{process:"Code"}}),Te=()=>y("spotify","Spotify","brand/spotify.svg",[i("Play / Pause","play","Spotify · SMTC / AppleScript / MPRIS"),i("Next","skip-forward","Spotify · SMTC / AppleScript / MPRIS"),g("Like","heart","Spotify · Web API",[["off","Like","heart"],["on","Liked","heart-handshake"]],{plugin:"spotify"}),k("Volume","volume-2","Spotify · per-app volume",{id:"music-volume"}),v("Playlists","list-music",[i("Focus","brain","Spotify · Web API"),i("Gym","dumbbell","Spotify · Web API"),i("Chill","moon","Spotify · Web API"),i("Discover","compass","Spotify · Web API")]),g("Shuffle","shuffle","Spotify · Web API",[["off","Shuffle","shuffle"],["on","Shuffle On","shuffle"]],{plugin:"spotify"}),i("Previous","skip-back","Spotify · SMTC / AppleScript / MPRIS")],{auto_open:{process:"Spotify"}}),ze=()=>y("tour","Everyday","sparkles",[i("Screenshot","camera","The system's own screenshot tool"),C(),v("Music","music",[i("Play / Pause","play","Spotify · SMTC / AppleScript / MPRIS"),i("Next","skip-forward","Spotify · SMTC / AppleScript / MPRIS"),g("Like","heart","Spotify · Web API",[["off","Like","heart"],["on","Liked","heart-handshake"]],{plugin:"spotify"}),k("Volume","volume-2","Spotify · per-app volume, set as you sweep",{id:"music-volume"})]),Ce("Windows","app-window","Switch window · the list is read when the ring opens",[{id:"w-code",label:"VS Code",icon:"brand/vscode.svg"},{id:"w-spotify",label:"Spotify",icon:"brand/spotify.svg"},{id:"w-discord",label:"Discord",icon:"brand/discord.svg"},{id:"w-figma",label:"Figma",icon:"brand/figma.svg"},{id:"w-terminal",label:"Terminal",icon:"square-terminal"}]),Be("Start Stream","rocket","Workflow · go live, start recording, unmute",[["tour-live","on"],["tour-rec","on"],["discord-mute","unmuted"]]),_e("Streaming","clapperboard","tour-stream"),i("Lock","lock","The system's own lock call")]),De=()=>y("tour-stream","Streaming","radio-tower",[g("Go Live","radio","OBS · obs-websocket v5, live state on the item",[["off","Go Live","radio"],["on","LIVE","radio-tower"]],{id:"tour-live",plugin:"obs"}),g("Record","circle-dot","OBS · obs-websocket v5",[["off","Record","circle-dot"],["on","Recording","circle-stop"]],{id:"tour-rec",plugin:"obs"}),v("Scenes","clapperboard",[i("Camera","video","OBS · switch scene"),i("Screen","monitor","OBS · switch scene"),i("Be Right Back","coffee","OBS · switch scene")]),C(),i("Marker","bookmark","OBS · chapter marker"),k("Mic Gain","mic-vocal","OBS · audio mixer",{id:"obs-mic"})]);function de(n="macos"){R=0;const e=[Ae(n),Oe(),Ie(n),je(),Pe(),Te(),ze(),De()];return Object.fromEntries(e.map(t=>[t.id,t]))}const ce={"system-volume":{state:40},"game-volume":{state:70},"music-volume":{state:55},"discord-volume":{state:80},"obs-mic":{state:65}},s=(n,e,t,o={})=>({id:f(n),label:n,icon:e,note:t,show_title:!e.startsWith("brand/"),kind:{type:"button",plugin:"nervedeck-actions",action_type:"demo",inputs:{}},...o}),M=(n,e,t,o,l={})=>({...g(n,e,t,o,l),show_title:!0}),Q=(n,e,t,o,l=2)=>({...k(n,e,t,{id:o}),show_title:!0,kind:{...k(n,e,t,{id:o}).kind,span:{axis:"row",length:l}}}),_={span:!0},ue=()=>({live:M("Go Live","radio","OBS · obs-websocket",[["off","Live","radio"],["on","On Air","radio-tower"]],{id:"deck-live"}),rec:M("Record","circle-dot","OBS · obs-websocket",[["off","Rec","circle-dot"],["on","REC","circle-stop"]],{id:"deck-rec"}),replay:s("Replay","history","OBS · replay buffer"),marker:s("Mark","bookmark","OBS · chapter marker"),cam:s("Cam","video","OBS · switch scene"),screen:s("Screen","monitor","OBS · switch scene"),brb:s("BRB","coffee","OBS · switch scene"),soon:s("Soon","timer","OBS · switch scene"),mute:M("Mute","mic","Discord · local RPC",[["unmuted","Mic","mic"],["muted","Muted","mic-off"]],{id:"discord-mute"}),deafen:M("Deafen","headphones","Discord · local RPC",[["off","Deaf","headphones"],["on","Deaf","headphone-off"]],{id:"discord-deafen"}),horn:s("Horn","megaphone","Discord · soundboard"),discord:s("Discord","brand/discord.svg","Launch app"),light:M("Key Light","lamp-desk","Elgato · LAN HTTP",[["on","Light","lamp-desk"],["off","Off","lamp"]],{id:"deck-light"}),hue:s("Hue","lightbulb","Philips Hue · bridge local API"),ad:s("Ad","badge-dollar-sign","Twitch · Helix API"),clip:s("Clip","scissors","Twitch · Helix API"),play:s("Play","play","Spotify · media session"),next:s("Next","skip-forward","Spotify · media session"),like:M("Like","heart","Spotify · Web API",[["off","Like","heart"],["on","Liked","heart-handshake"]],{id:"spotify-like"}),spotify:s("Spotify","brand/spotify.svg","Launch app"),shot:s("Shot","camera","System screenshot tool"),lock:s("Lock","lock","OS lock screen"),code:s("VS Code","brand/vscode.svg","Launch app"),steam:s("Steam","brand/steam.svg","Launch app"),gameVol:Q("Game","gamepad-2","Per-app volume","game-volume"),musicVol:Q("Music","music","Spotify · per-app volume","music-volume")});function g1(n="phone"){R=1e3;const e=ue();if(n==="phone")return[e.live,e.rec,e.replay,e.marker,e.cam,e.screen,e.brb,e.soon,e.mute,e.deafen,e.horn,e.discord,e.gameVol,_,e.musicVol,_,e.light,e.hue,e.play,e.next,e.like,e.spotify,e.shot,e.lock];const o={chat:s("Chat","message-square","Twitch · chat mode"),emote:s("Emote","smile","Twitch · emote-only mode"),poll:s("Poll","chart-bar","Twitch · Helix API"),raid:s("Raid","users","Twitch · Helix API"),vcam:s("V-Cam","webcam","OBS · virtual camera"),stats:s("Stats","activity","OBS · stream stats"),gen:s("Lobby","hash","Discord · voice channel"),squad:s("Squad","gamepad-2","Discord · voice channel"),leave:s("Leave","phone-off","Discord · leave voice"),applause:s("Clap","hand-heart","Discord · soundboard"),ring:s("Ring","sun","Elgato · ring light"),warm:s("Warm","thermometer-sun","Elgato · colour temperature"),movie:s("Movie","popcorn","Philips Hue · scene"),focus:s("Focus","lamp","Philips Hue · scene"),prev:s("Prev","skip-back","Spotify · media session"),shuffle:s("Mix","shuffle","Spotify · Web API"),term:s("Term","square-terminal","Launch app"),debug:s("Debug","bug","VS Code · debug API"),build:s("Build","hammer","VS Code · tasks API"),claude:s("Claude","brand/claude.svg","AI Stats · plan usage"),figma:s("Figma","brand/figma.svg","Launch app"),browser:s("Firefox","brand/firefox.svg","Launch app"),snapL:s("Left","panel-left","Window tools"),snapR:s("Right","panel-right","Window tools"),max:s("Max","maximize-2","Window tools"),dnd:s("Quiet","moon","Do not disturb"),weather:s("12°","cloud-sun","Weather · Open-Meteo"),clock:s("Timer","alarm-clock","Clocks · timer"),volUp:s("Vol +","volume-2","System volume"),volDown:s("Vol −","volume-1","System volume"),bright:s("Bright","sun-medium","Display brightness"),sleep:s("Sleep","power","OS sleep"),notes:s("Notes","notebook-pen","Open file"),mail:s("Mail","mail","Launch app"),cal:s("Today","calendar","Launch app"),folder:s("Work","folder-open","Open folder"),deck2:s("Scenes","folder","Deck folder"),page2:s("Page 2","layers","Deck folder"),settings:s("Prefs","settings","Opens NerveDeck"),help:s("Help","circle-help","Opens the docs")},l=[e.live,e.rec,e.replay,e.marker,o.vcam,o.stats,o.chat,o.emote,e.cam,e.screen,e.brb,e.soon,o.deck2,o.poll,o.raid,e.ad,e.mute,e.deafen,e.horn,e.discord,o.gen,o.squad,o.leave,o.applause,e.gameVol,_,e.musicVol,_,o.volUp,o.volDown,o.bright,o.sleep,e.light,e.hue,e.play,e.next,o.ring,o.warm,o.movie,o.focus,e.like,e.spotify,e.shot,e.lock,o.prev,o.shuffle,o.notes,o.mail,e.clip,e.code,e.steam,o.term,o.debug,o.build,o.claude,o.figma,o.browser,o.snapL,o.snapR,o.max,o.dnd,o.weather,o.clock,o.settings];return n==="wide"?l.slice(0,32):l}const c=(n,e,t)=>({...n,kind:{...n.kind,plugin:e,action_type:t}}),Y=(n,e,t)=>({...n,kind:{...n.kind,size:{cols:e,rows:t}}}),X=(n,e,t,o,l,r,a)=>c({...k(n,e,t,{id:o}),show_title:!0,kind:{...k(n,e,t,{id:o}).kind,span:{axis:"col",length:l}}},r,a);function Ve(){R=2e3;const n=ue(),e=(d,p,h)=>s(d,p,h),t=c(Y({...n.live,label:"Go Live"},2,2),"obs","obs-stream-7bf73cfe"),o=c(Y({...n.spotify,show_title:!1},2,2),"spotify","spotify-now-playing-6e941857"),l=_,r=[t,l,c(n.rec,"obs","obs-record-ed72741a"),c(n.replay,"obs","obs-replay-buffer-save-96e7eed3"),c(n.mute,"discord","discord-mute-7a489323"),c(n.deafen,"discord","discord-deafen-603baf7b"),X("Game","gamepad-2","Per-app volume","game-volume",3,"obs","obs-source-volume-8d3b1f9f"),X("Music","music","Spotify · per-app volume","music-volume",3,"obs","obs-source-volume-8d3b1f9f"),l,l,c(n.cam,"obs","obs-scene-a2ac83d5"),c(n.screen,"obs","obs-scene-a2ac83d5"),c(n.brb,"obs","obs-scene-a2ac83d5"),c(n.soon,"obs","obs-scene-a2ac83d5"),l,l,o,l,c(n.light,"elgato-lights","elgato-lights-power-a5198065"),c(n.hue,"hue","hue-power-c803a9e3"),c(n.horn,"discord","discord-soundboard-a7fbd098"),n.discord,l,l,l,l,c(n.play,"spotify","spotify-play-pause-d77d199a"),c(n.next,"spotify","spotify-next-fd90e8b4"),n.like,c(n.marker,"obs","obs-chapter-marker-4be527eb"),n.shot,n.lock,c(e("V-Cam","webcam","OBS · virtual camera"),"obs","obs-virtual-cam-104c20ef"),c(e("Stats","activity","OBS · stream stats"),"obs","obs-stats-de414a1a"),c(e("Emote","smile","Twitch · emote-only mode"),"twitch","twitch-emote-only-78e275d1"),c(e("Slow","turtle","Twitch · slow mode"),"twitch","twitch-slow-mode-1c1086e4"),c(n.ad,"twitch","twitch-ad-break-2589cdbb"),c(n.clip,"twitch","twitch-create-clip-c25ad0ed"),c(e("Mark","flag","Twitch · stream marker"),"twitch","twitch-marker-4527abc3"),c(e("Viewers","users","Twitch · viewers"),"twitch","twitch-viewers-9b976266"),c(e("Lobby","hash","Discord · voice channel"),"discord","discord-join-voice-channel-9bd9896e"),c(e("Leave","phone-off","Discord · leave voice"),"discord","discord-leave-voice-channel-163b1b68"),c(e("Video","video","Discord · camera"),"discord","discord-video-toggle-afe8a8ec"),c(e("Share","screen-share","Discord · go live"),"discord","discord-stream-toggle-08e6a7d0"),c(e("Ring","sun","Elgato · brightness"),"elgato-lights","elgato-lights-set-brightness-fe0f99b3"),c(e("Warm","thermometer-sun","Elgato · colour temperature"),"elgato-lights","elgato-lights-set-temperature-2a4bb305"),c(e("Movie","popcorn","Philips Hue · scene"),"hue","hue-scene-771cabe1"),c(e("Focus","lamp","Philips Hue · scene"),"hue","hue-scene-771cabe1"),c(e("Prev","skip-back","Spotify · media session"),"spotify","spotify-previous-d6cb8ade"),e("Notes","notebook-pen","Open file"),e("Mail","mail","Launch app"),e("Term","square-terminal","Launch app"),n.code,n.steam,e("Claude","brand/claude.svg","AI Stats · plan usage"),e("Figma","brand/figma.svg","Launch app"),e("Firefox","brand/firefox.svg","Launch app"),e("Left","panel-left","Window tools"),e("Right","panel-right","Window tools"),e("Max","maximize-2","Window tools"),e("Quiet","moon","Do not disturb"),e("12°","cloud-sun","Weather · Open-Meteo"),e("Timer","alarm-clock","Clocks · timer"),e("Prefs","settings","Opens NerveDeck")];if(r.length!==64)throw new Error(`deckGrid: ${r.length} cells, want 64`);const a=r.map((d,p)=>d||{id:`empty-${p}`,label:"",icon:null,show_title:!1,kind:{type:"empty"}});return r.forEach((d,p)=>{if(!d||d.span)return;const h=d.kind??{},x=h.type==="slider"&&h.span?h.span.axis==="col"?[1,h.span.length]:[h.span.length,1]:h.size?[h.size.cols,h.size.rows]:[1,1];for(let b=0;b<x[1];b++)for(let m=0;m<x[0];m++){const B=p+b*8+m;if(B!==p){if(!r[B]?.span)throw new Error(`deckGrid: cell ${B} under ${d.label} isn't free`);a[B]={id:`span-${B}`,label:"",icon:null,kind:{type:"slider_span",owner:d.id}}}}}),a}function He(){const n=Ve(),e=()=>Array.from({length:64},(o,l)=>({id:`empty-${l}`,label:"",icon:null,show_title:!1,kind:{type:"empty"}})),t=(o,l,r,a)=>({id:o,name:l,icon:r,show_labels:!0,auto_open:null,slices:a});return[t("stream","Streaming","radio",n),t("desk","Desktop","monitor",e()),t("music","Music","music",e()),t("meetings","Meetings","video",e())]}const A=new Map;async function v1(n,e){return A.has(n)||A.set(n,new Set),A.get(n).add(e),()=>A.get(n)?.delete(e)}function he(n,e){for(const t of A.get(n)??[])t({event:n,payload:e})}const z=new URLSearchParams(location.search),u={os:z.get("os")||"macos",theme:z.get("theme")||"nervedeck-dark",preset:z.get("preset")||null,profiles:de(z.get("os")||"macos"),states:structuredClone(ce),decks:Object.fromEntries(He().map(n=>[n.id,n])),onExecute:()=>{},onClose:()=>{},onReady:()=>{}};function w1(n){u.os=n,u.profiles=de(n)}function k1(){const n=u.states;u.states=structuredClone(ce);for(const e of new Set([...Object.keys(n),...Object.keys(u.states)])){const t=u.states[e]?.state??H(e)?.kind?.default_state??null;he("slice-state",{instance_id:e,state:t})}}function H(n,e=Object.values(u.profiles).flatMap(t=>t.items)){for(const t of e){if(t.id===n)return t;const o=t.kind?.items&&H(n,t.kind.items);if(o)return o}return null}function W(n,e){u.states[n]={...u.states[n]??{},state:e},he("slice-state",{instance_id:n,...u.states[n]})}function Ee(n,e=null,t=null){const o=n.kind??{};let l=null;if(o.type==="multi")for(const[a,d]of o.sets??[])W(a,d);const r=t!=null?o.sample?.find(a=>a.id===t):null;if(r)return u.onExecute({item:{...n,label:r.label},value:e,state:l,view:{label:r.label,icon:r.icon}});if(o.type==="toggle"){const a=u.states[n.id]?.state??o.default_state,d=o.states.findIndex(p=>p.value===a);l=o.states[(d+1)%o.states.length].value,W(n.id,l)}else o.type==="slider"&&e!=null&&(l=e,W(n.id,e));u.onExecute({item:n,value:e,state:l,view:Re(n)})}function Re(n){const e=n.kind??{};if(e.type!=="toggle")return{label:n.label,icon:n.icon};const t=u.states[n.id]?.state??e.default_state,o=e.states.find(l=>l.value===t)??e.states[0];return{label:o.label,icon:o.icon,state:t}}const Ne={light:"#1d1d1f",dark:"#f5f5f7"},ee=n=>`data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(n)))}`,F=new Map;async function qe(n){return/^[a-z0-9]+(-[a-z0-9]+)*$/.test(n)?(F.has(n)||F.set(n,fetch(`/lucide/${n}.svg`).then(e=>e.ok?e.text():null).then(e=>e&&e.replace(/<!--[\s\S]*?-->/g,"").trim()).catch(()=>null)),F.get(n)):null}async function We(n,e){if(n.startsWith("data:image/"))return n;let t=Me[n];if(!t){const o=await qe(n);if(!o)return null;t={kind:"lucide",svg:o}}return t.kind==="lucide"?e==="inline"?t.svg:ee(t.svg.replaceAll("currentColor",Ne[e==="dark"?"dark":"light"])):ee(t.svg)}const Fe=()=>({first_run_done:!0,onboarding_done:!0,terms_accepted:"sandbox",overlay:{theme:u.theme,themePresets:u.preset?{[u.theme]:u.preset}:{},showKeyHints:!1,numberKeys:!1}});async function Ge(n,e){switch(n){case"get_settings":return JSON.stringify(Fe());case"get_overlay_profile":return structuredClone(u.profiles[e.id]??u.profiles.desktop);case"get_states":return JSON.stringify(u.states);case"get_icons_for_refs":return JSON.stringify(Object.fromEntries((await Promise.all(e.refs.map(async t=>[t,await We(t,e.theme)]))).filter(([,t])=>t)));case"execute_overlay_item":{const t=H(e.itemId);return t&&Ee(t,e.value,e.childId??null),null}case"overlay_close":return u.onClose(),null;case"overlay_ready":return u.onReady(),null;case"get_license_status":return{state:"activated",terms_ok:!0};case"get_plugins":return JSON.stringify(Se);case"load_notifications":return"[]";case"get_overlay_index":return{default_profile:"desktop",profiles:Object.values(u.profiles).map(({items:o,...l})=>l)};case"get_deck_index":{const t=Object.values(u.decks);return{default_profile:t[0].id,profiles:t.map(({slices:o,...l})=>l)}}case"get_deck_profile":return structuredClone(u.decks[e.id]??Object.values(u.decks)[0]);case"save_deck_profile":return u.decks[e.profile.id]=structuredClone(e.profile),null;case"get_plugin_statuses":case"list_plugins":return"[]";case"get_dynamic_wheel":return{slices:structuredClone(H(e.instanceId)?.kind?.sample??[])};default:return null}}const m1=(n,e={})=>Ge(n,e),w=32,G=new Map,D={mode:"glyph",fill:null},ne=(()=>{const e=w-3,t=w>>1,o=w>>2,l=w-1-(w>>2);return[[2,2],[e,2],[2,e],[e,e],[t,2],[t,e],[2,t],[e,t],[o,2],[l,2],[o,e],[l,e],[2,o],[2,l],[e,o],[e,l]]})();function Ze(n){const e=document.createElement("canvas");e.width=w,e.height=w;const t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(n,0,0,w,w);const{data:o}=t.getImageData(0,0,w,w),l=[];for(const[d,p]of ne){const h=(p*w+d)*4;o[h+3]>=200&&l.push([o[h],o[h+1],o[h+2]])}if(l.length<ne.length/2)return D;const r=[0,1,2].map(d=>Math.round(l.reduce((p,h)=>p+h[d],0)/l.length));return l.every(d=>Math.max(...d.map((p,h)=>Math.abs(p-r[h])))<=28)?{mode:"fill",fill:`rgb(${r[0]}, ${r[1]}, ${r[2]})`}:{mode:"cover",fill:null}}function Ue(n){return!n||n.startsWith("<svg")?Promise.resolve(D):(G.has(n)||G.set(n,new Promise(e=>{const t=new Image;n.startsWith("data:")||(t.crossOrigin="anonymous"),t.onload=()=>{try{e(Ze(t))}catch{e(D)}},t.onerror=()=>e(D),t.src=n})),G.get(n))}function f1(n,e){Ue(e).then(({mode:t,fill:o})=>{t!=="glyph"&&(n.dataset.iconMode=t,o&&n.style.setProperty("--icon-fill",o))})}const Ke=new Set(["slider","dynamic"]),$e=new Set(["empty","slider_span","back"]);function Je(n){const e=n?.items??[];return e.length===1&&Ke.has(e[0]?.kind?.type)?e[0]:null}function y1(n){const e=(n?.slices??[]).filter(t=>!$e.has(t?.kind?.type??"empty"));return e.length===1&&e[0].kind.type==="dynamic_wheel"?e[0]:null}const b1=n=>n?.open_action?Je(n):null;export{s1 as A,d1 as B,c1 as C,r1 as D,J as E,a1 as F,Le as G,e1 as H,Me as I,l1 as J,u1 as K,b1 as L,i1 as M,Ue as N,Je as O,S as P,P as Q,p1 as R,Z as S,Ye as T,W as a,h1 as b,qe as c,g1 as d,w1 as e,H as f,he as g,Ge as h,k1 as i,m1 as j,f1 as k,v1 as l,E as m,O as n,o1 as o,I as p,t1 as q,Ee as r,u as s,ie as t,n1 as u,Re as v,T as w,Xe as x,Qe as y,y1 as z};

import{i as f,n as m,r as U,a as v,u as z,b as Ae,g as _,x as g,t as b,c as Le,f as se,d as De,e as Ie,h as Me,l as it,j as at}from"./site-structure-ZxQqrMaH.js";function K(t){return t=t||[],Array.isArray(t)?t:[t]}function x(t){return`[Vaadin.Router] ${t}`}function ot(t){if(typeof t!="object")return String(t);const e=Object.prototype.toString.call(t).match(/ (.*)\]$/)[1];return e==="Object"||e==="Array"?`${e} ${JSON.stringify(t)}`:e}const Z="module",Q="nomodule",le=[Z,Q];function be(t){if(!t.match(/.+\.[m]?js$/))throw new Error(x(`Unsupported type for bundle "${t}": .js or .mjs expected.`))}function je(t){if(!t||!w(t.path))throw new Error(x('Expected route config to be an object with a "path" string property, or an array of such objects'));const e=t.bundle,r=["component","redirect","bundle"];if(!k(t.action)&&!Array.isArray(t.children)&&!k(t.children)&&!Y(e)&&!r.some(a=>w(t[a])))throw new Error(x(`Expected route config "${t.path}" to include either "${r.join('", "')}" or "action" function but none found.`));if(e)if(w(e))be(e);else if(le.some(a=>a in e))le.forEach(a=>a in e&&be(e[a]));else throw new Error(x('Expected route bundle to include either "'+Q+'" or "'+Z+'" keys, or both'));t.redirect&&["bundle","component"].forEach(a=>{a in t&&console.warn(x(`Route config "${t.path}" has both "redirect" and "${a}" properties, and "redirect" will always override the latter. Did you mean to only use "${a}"?`))})}function ye(t){K(t).forEach(e=>je(e))}function _e(t,e){let r=document.head.querySelector('script[src="'+t+'"][async]');return r||(r=document.createElement("script"),r.setAttribute("src",t),e===Z?r.setAttribute("type",Z):e===Q&&r.setAttribute(Q,""),r.async=!0),new Promise((a,n)=>{r.onreadystatechange=r.onload=i=>{r.__dynamicImportLoaded=!0,a(i)},r.onerror=i=>{r.parentNode&&r.parentNode.removeChild(r),n(i)},r.parentNode===null?document.head.appendChild(r):r.__dynamicImportLoaded&&a()})}function st(t){return w(t)?_e(t):Promise.race(le.filter(e=>e in t).map(e=>_e(t[e],e)))}function M(t,e){return!window.dispatchEvent(new CustomEvent(`vaadin-router-${t}`,{cancelable:t==="go",detail:e}))}function Y(t){return typeof t=="object"&&!!t}function k(t){return typeof t=="function"}function w(t){return typeof t=="string"}function Be(t){const e=new Error(x(`Page not found (${t.pathname})`));return e.context=t,e.code=404,e}const T=new class{};function lt(t){const e=t.port,r=t.protocol,i=r==="http:"&&e==="80"||r==="https:"&&e==="443"?t.hostname:t.host;return`${r}//${i}`}function we(t){if(t.defaultPrevented||t.button!==0||t.shiftKey||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.target;const r=t.composedPath?t.composedPath():t.path||[];for(let c=0;c<r.length;c++){const s=r[c];if(s.nodeName&&s.nodeName.toLowerCase()==="a"){e=s;break}}for(;e&&e.nodeName.toLowerCase()!=="a";)e=e.parentNode;if(!e||e.nodeName.toLowerCase()!=="a"||e.target&&e.target.toLowerCase()!=="_self"||e.hasAttribute("download")||e.hasAttribute("router-ignore")||e.pathname===window.location.pathname&&e.hash!==""||(e.origin||lt(e))!==window.location.origin)return;const{pathname:n,search:i,hash:o}=e;M("go",{pathname:n,search:i,hash:o})&&(t.preventDefault(),t&&t.type==="click"&&window.scrollTo(0,0))}const ct={activate(){window.document.addEventListener("click",we)},inactivate(){window.document.removeEventListener("click",we)}},dt=/Trident/.test(navigator.userAgent);dt&&!k(window.PopStateEvent)&&(window.PopStateEvent=function(t,e){e=e||{};var r=document.createEvent("Event");return r.initEvent(t,!!e.bubbles,!!e.cancelable),r.state=e.state||null,r},window.PopStateEvent.prototype=window.Event.prototype);function xe(t){if(t.state==="vaadin-router-ignore")return;const{pathname:e,search:r,hash:a}=window.location;M("go",{pathname:e,search:r,hash:a})}const ut={activate(){window.addEventListener("popstate",xe)},inactivate(){window.removeEventListener("popstate",xe)}};var D=Ve,gt=ge,ht=vt,pt=We,mt=Ne,Fe="/",Ue="./",ft=new RegExp(["(\\\\.)","(?:\\:(\\w+)(?:\\(((?:\\\\.|[^\\\\()])+)\\))?|\\(((?:\\\\.|[^\\\\()])+)\\))([+*?])?"].join("|"),"g");function ge(t,e){for(var r=[],a=0,n=0,i="",o=e&&e.delimiter||Fe,c=e&&e.delimiters||Ue,s=!1,l;(l=ft.exec(t))!==null;){var u=l[0],h=l[1],d=l.index;if(i+=t.slice(n,d),n=d+u.length,h){i+=h[1],s=!0;continue}var p="",me=t[n],Xe=l[2],Je=l[3],et=l[4],H=l[5];if(!s&&i.length){var ae=i.length-1;c.indexOf(i[ae])>-1&&(p=i[ae],i=i.slice(0,ae))}i&&(r.push(i),i="",s=!1);var tt=p!==""&&me!==void 0&&me!==p,rt=H==="+"||H==="*",nt=H==="?"||H==="*",fe=p||o,ve=Je||et;r.push({name:Xe||a++,prefix:p,delimiter:fe,optional:nt,repeat:rt,partial:tt,pattern:ve?bt(ve):"[^"+R(fe)+"]+?"})}return(i||n<t.length)&&r.push(i+t.substr(n)),r}function vt(t,e){return We(ge(t,e))}function We(t){for(var e=new Array(t.length),r=0;r<t.length;r++)typeof t[r]=="object"&&(e[r]=new RegExp("^(?:"+t[r].pattern+")$"));return function(a,n){for(var i="",o=n&&n.encode||encodeURIComponent,c=0;c<t.length;c++){var s=t[c];if(typeof s=="string"){i+=s;continue}var l=a?a[s.name]:void 0,u;if(Array.isArray(l)){if(!s.repeat)throw new TypeError('Expected "'+s.name+'" to not repeat, but got array');if(l.length===0){if(s.optional)continue;throw new TypeError('Expected "'+s.name+'" to not be empty')}for(var h=0;h<l.length;h++){if(u=o(l[h],s),!e[c].test(u))throw new TypeError('Expected all "'+s.name+'" to match "'+s.pattern+'"');i+=(h===0?s.prefix:s.delimiter)+u}continue}if(typeof l=="string"||typeof l=="number"||typeof l=="boolean"){if(u=o(String(l),s),!e[c].test(u))throw new TypeError('Expected "'+s.name+'" to match "'+s.pattern+'", but got "'+u+'"');i+=s.prefix+u;continue}if(s.optional){s.partial&&(i+=s.prefix);continue}throw new TypeError('Expected "'+s.name+'" to be '+(s.repeat?"an array":"a string"))}return i}}function R(t){return t.replace(/([.+*?=^!:${}()[\]|/\\])/g,"\\$1")}function bt(t){return t.replace(/([=!:$/()])/g,"\\$1")}function He(t){return t&&t.sensitive?"":"i"}function yt(t,e){if(!e)return t;var r=t.source.match(/\((?!\?)/g);if(r)for(var a=0;a<r.length;a++)e.push({name:a,prefix:null,delimiter:null,optional:!1,repeat:!1,partial:!1,pattern:null});return t}function _t(t,e,r){for(var a=[],n=0;n<t.length;n++)a.push(Ve(t[n],e,r).source);return new RegExp("(?:"+a.join("|")+")",He(r))}function wt(t,e,r){return Ne(ge(t,r),e,r)}function Ne(t,e,r){r=r||{};for(var a=r.strict,n=r.start!==!1,i=r.end!==!1,o=R(r.delimiter||Fe),c=r.delimiters||Ue,s=[].concat(r.endsWith||[]).map(R).concat("$").join("|"),l=n?"^":"",u=t.length===0,h=0;h<t.length;h++){var d=t[h];if(typeof d=="string")l+=R(d),u=h===t.length-1&&c.indexOf(d[d.length-1])>-1;else{var p=d.repeat?"(?:"+d.pattern+")(?:"+R(d.delimiter)+"(?:"+d.pattern+"))*":d.pattern;e&&e.push(d),d.optional?d.partial?l+=R(d.prefix)+"("+p+")?":l+="(?:"+R(d.prefix)+"("+p+"))?":l+=R(d.prefix)+"("+p+")"}}return i?(a||(l+="(?:"+o+")?"),l+=s==="$"?"$":"(?="+s+")"):(a||(l+="(?:"+o+"(?="+s+"))?"),u||(l+="(?="+o+"|"+s+")")),new RegExp(l,He(r))}function Ve(t,e,r){return t instanceof RegExp?yt(t,e):Array.isArray(t)?_t(t,e,r):wt(t,e,r)}D.parse=gt;D.compile=ht;D.tokensToFunction=pt;D.tokensToRegExp=mt;const{hasOwnProperty:xt}=Object.prototype,ce=new Map;ce.set("|false",{keys:[],pattern:/(?:)/});function $e(t){try{return decodeURIComponent(t)}catch{return t}}function $t(t,e,r,a,n){r=!!r;const i=`${t}|${r}`;let o=ce.get(i);if(!o){const l=[];o={keys:l,pattern:D(t,l,{end:r,strict:t===""})},ce.set(i,o)}const c=o.pattern.exec(e);if(!c)return null;const s=Object.assign({},n);for(let l=1;l<c.length;l++){const u=o.keys[l-1],h=u.name,d=c[l];(d!==void 0||!xt.call(s,h))&&(u.repeat?s[h]=d?d.split(u.delimiter).map($e):[]:s[h]=d&&$e(d))}return{path:c[0],keys:(a||[]).concat(o.keys),params:s}}function Ge(t,e,r,a,n){let i,o,c=0,s=t.path||"";return s.charAt(0)==="/"&&(r&&(s=s.substr(1)),r=!0),{next(l){if(t===l)return{done:!0};const u=t.__children=t.__children||t.children;if(!i&&(i=$t(s,e,!u,a,n),i))return{done:!1,value:{route:t,keys:i.keys,params:i.params,path:i.path}};if(i&&u)for(;c<u.length;){if(!o){const d=u[c];d.parent=t;let p=i.path.length;p>0&&e.charAt(p)==="/"&&(p+=1),o=Ge(d,e.substr(p),r,i.keys,i.params)}const h=o.next(l);if(!h.done)return{done:!1,value:h.value};o=null,c++}return{done:!0}}}}function St(t){if(k(t.route.action))return t.route.action(t)}function Rt(t,e){let r=e;for(;r;)if(r=r.parent,r===t)return!0;return!1}function Pt(t){let e=`Path '${t.pathname}' is not properly resolved due to an error.`;const r=(t.route||{}).path;return r&&(e+=` Resolution had failed on route: '${r}'`),e}function Et(t,e){const{route:r,path:a}=e;if(r&&!r.__synthetic){const n={path:a,route:r};if(!t.chain)t.chain=[];else if(r.parent){let i=t.chain.length;for(;i--&&t.chain[i].route&&t.chain[i].route!==r.parent;)t.chain.pop()}t.chain.push(n)}}class j{constructor(e,r={}){if(Object(e)!==e)throw new TypeError("Invalid routes");this.baseUrl=r.baseUrl||"",this.errorHandler=r.errorHandler,this.resolveRoute=r.resolveRoute||St,this.context=Object.assign({resolver:this},r.context),this.root=Array.isArray(e)?{path:"",__children:e,parent:null,__synthetic:!0}:e,this.root.parent=null}getRoutes(){return[...this.root.__children]}setRoutes(e){ye(e);const r=[...K(e)];this.root.__children=r}addRoutes(e){return ye(e),this.root.__children.push(...K(e)),this.getRoutes()}removeRoutes(){this.setRoutes([])}resolve(e){const r=Object.assign({},this.context,w(e)?{pathname:e}:e),a=Ge(this.root,this.__normalizePathname(r.pathname),this.baseUrl),n=this.resolveRoute;let i=null,o=null,c=r;function s(l,u=i.value.route,h){const d=h===null&&i.value.route;return i=o||a.next(d),o=null,!l&&(i.done||!Rt(u,i.value.route))?(o=i,Promise.resolve(T)):i.done?Promise.reject(Be(r)):(c=Object.assign(c?{chain:c.chain?c.chain.slice(0):[]}:{},r,i.value),Et(c,i.value),Promise.resolve(n(c)).then(p=>p!=null&&p!==T?(c.result=p.result||p,c):s(l,u,p)))}return r.next=s,Promise.resolve().then(()=>s(!0,this.root)).catch(l=>{const u=Pt(c);if(l?console.warn(u):l=new Error(u),l.context=l.context||c,l instanceof DOMException||(l.code=l.code||500),this.errorHandler)return c.result=this.errorHandler(l),c;throw l})}static __createUrl(e,r){return new URL(e,r)}get __effectiveBaseUrl(){return this.baseUrl?this.constructor.__createUrl(this.baseUrl,document.baseURI||document.URL).href.replace(/[^\/]*$/,""):""}__normalizePathname(e){if(!this.baseUrl)return e;const r=this.__effectiveBaseUrl,a=this.constructor.__createUrl(e,r).href;if(a.slice(0,r.length)===r)return a.slice(r.length)}}j.pathToRegexp=D;const{pathToRegexp:Se}=j,Re=new Map;function qe(t,e,r){const a=e.name||e.component;if(a&&(t.has(a)?t.get(a).push(e):t.set(a,[e])),Array.isArray(r))for(let n=0;n<r.length;n++){const i=r[n];i.parent=e,qe(t,i,i.__children||i.children)}}function Pe(t,e){const r=t.get(e);if(r&&r.length>1)throw new Error(`Duplicate route with name "${e}". Try seting unique 'name' route properties.`);return r&&r[0]}function Ee(t){let e=t.path;return e=Array.isArray(e)?e[0]:e,e!==void 0?e:""}function zt(t,e={}){if(!(t instanceof j))throw new TypeError("An instance of Resolver is expected");const r=new Map;return(a,n)=>{let i=Pe(r,a);if(!i&&(r.clear(),qe(r,t.root,t.root.__children),i=Pe(r,a),!i))throw new Error(`Route "${a}" not found`);let o=Re.get(i.fullPath);if(!o){let s=Ee(i),l=i.parent;for(;l;){const p=Ee(l);p&&(s=p.replace(/\/$/,"")+"/"+s.replace(/^\//,"")),l=l.parent}const u=Se.parse(s),h=Se.tokensToFunction(u),d=Object.create(null);for(let p=0;p<u.length;p++)w(u[p])||(d[u[p].name]=!0);o={toPath:h,keys:d},Re.set(s,o),i.fullPath=s}let c=o.toPath(n,e)||"/";if(e.stringifyQueryParams&&n){const s={},l=Object.keys(n);for(let h=0;h<l.length;h++){const d=l[h];o.keys[d]||(s[d]=n[d])}const u=e.stringifyQueryParams(s);u&&(c+=u.charAt(0)==="?"?u:`?${u}`)}return c}}let ze=[];function kt(t){ze.forEach(e=>e.inactivate()),t.forEach(e=>e.activate()),ze=t}const Ct=t=>{const e=getComputedStyle(t).getPropertyValue("animation-name");return e&&e!=="none"},Ot=(t,e)=>{const r=()=>{t.removeEventListener("animationend",r),e()};t.addEventListener("animationend",r)};function ke(t,e){return t.classList.add(e),new Promise(r=>{if(Ct(t)){const a=t.getBoundingClientRect(),n=`height: ${a.bottom-a.top}px; width: ${a.right-a.left}px`;t.setAttribute("style",`position: absolute; ${n}`),Ot(t,()=>{t.classList.remove(e),t.removeAttribute("style"),r()})}else t.classList.remove(e),r()})}const Tt=256;function oe(t){return t!=null}function At(t){const e=Object.assign({},t);return delete e.next,e}function y({pathname:t="",search:e="",hash:r="",chain:a=[],params:n={},redirectFrom:i,resolver:o},c){const s=a.map(l=>l.route);return{baseUrl:o&&o.baseUrl||"",pathname:t,search:e,hash:r,routes:s,route:c||s.length&&s[s.length-1]||null,params:n,redirectFrom:i,getUrl:(l={})=>G(P.pathToRegexp.compile(Ke(s))(Object.assign({},n,l)),o)}}function Ce(t,e){const r=Object.assign({},t.params);return{redirect:{pathname:e,from:t.pathname,params:r}}}function Lt(t,e){e.location=y(t);const r=t.chain.map(a=>a.route).indexOf(t.route);return t.chain[r].element=e,e}function V(t,e,r){if(k(t))return t.apply(r,e)}function Oe(t,e,r){return a=>{if(a&&(a.cancel||a.redirect))return a;if(r)return V(r[t],e,r)}}function Dt(t,e){if(!Array.isArray(t)&&!Y(t))throw new Error(x(`Incorrect "children" value for the route ${e.path}: expected array or object, but got ${t}`));e.__children=[];const r=K(t);for(let a=0;a<r.length;a++)je(r[a]),e.__children.push(r[a])}function N(t){if(t&&t.length){const e=t[0].parentNode;for(let r=0;r<t.length;r++)e.removeChild(t[r])}}function G(t,e){const r=e.__effectiveBaseUrl;return r?e.constructor.__createUrl(t.replace(/^\//,""),r).pathname:t}function Ke(t){return t.map(e=>e.path).reduce((e,r)=>r.length?e.replace(/\/$/,"")+"/"+r.replace(/^\//,""):e,"")}class P extends j{constructor(e,r){const a=document.head.querySelector("base"),n=a&&a.getAttribute("href");super([],Object.assign({baseUrl:n&&j.__createUrl(n,document.URL).pathname.replace(/[^\/]*$/,"")},r)),this.resolveRoute=o=>this.__resolveRoute(o);const i=P.NavigationTrigger;P.setTriggers.apply(P,Object.keys(i).map(o=>i[o])),this.baseUrl,this.ready,this.ready=Promise.resolve(e),this.location,this.location=y({resolver:this}),this.__lastStartedRenderId=0,this.__navigationEventHandler=this.__onNavigationEvent.bind(this),this.setOutlet(e),this.subscribe(),this.__createdByRouter=new WeakMap,this.__addedByRouter=new WeakMap}__resolveRoute(e){const r=e.route;let a=Promise.resolve();k(r.children)&&(a=a.then(()=>r.children(At(e))).then(i=>{!oe(i)&&!k(r.children)&&(i=r.children),Dt(i,r)}));const n={redirect:i=>Ce(e,i),component:i=>{const o=document.createElement(i);return this.__createdByRouter.set(o,!0),o}};return a.then(()=>{if(this.__isLatestRender(e))return V(r.action,[e,n],r)}).then(i=>{if(oe(i)&&(i instanceof HTMLElement||i.redirect||i===T))return i;if(w(r.redirect))return n.redirect(r.redirect);if(r.bundle)return st(r.bundle).then(()=>{},()=>{throw new Error(x(`Bundle not found: ${r.bundle}. Check if the file name is correct`))})}).then(i=>{if(oe(i))return i;if(w(r.component))return n.component(r.component)})}setOutlet(e){e&&this.__ensureOutlet(e),this.__outlet=e}getOutlet(){return this.__outlet}setRoutes(e,r=!1){return this.__previousContext=void 0,this.__urlForName=void 0,super.setRoutes(e),r||this.__onNavigationEvent(),this.ready}render(e,r){const a=++this.__lastStartedRenderId,n=Object.assign({search:"",hash:""},w(e)?{pathname:e}:e,{__renderId:a});return this.ready=this.resolve(n).then(i=>this.__fullyResolveChain(i)).then(i=>{if(this.__isLatestRender(i)){const o=this.__previousContext;if(i===o)return this.__updateBrowserHistory(o,!0),this.location;if(this.location=y(i),r&&this.__updateBrowserHistory(i,a===1),M("location-changed",{router:this,location:this.location}),i.__skipAttach)return this.__copyUnchangedElements(i,o),this.__previousContext=i,this.location;this.__addAppearingContent(i,o);const c=this.__animateIfNeeded(i);return this.__runOnAfterEnterCallbacks(i),this.__runOnAfterLeaveCallbacks(i,o),c.then(()=>{if(this.__isLatestRender(i))return this.__removeDisappearingContent(),this.__previousContext=i,this.location})}}).catch(i=>{if(a===this.__lastStartedRenderId)throw r&&this.__updateBrowserHistory(n),N(this.__outlet&&this.__outlet.children),this.location=y(Object.assign(n,{resolver:this})),M("error",Object.assign({router:this,error:i},n)),i}),this.ready}__fullyResolveChain(e,r=e){return this.__findComponentContextAfterAllRedirects(r).then(a=>{const i=a!==r?a:e,c=G(Ke(a.chain),a.resolver)===a.pathname,s=(l,u=l.route,h)=>l.next(void 0,u,h).then(d=>d===null||d===T?c?l:u.parent!==null?s(l,u.parent,d):d:d);return s(a).then(l=>{if(l===null||l===T)throw Be(i);return l&&l!==T&&l!==a?this.__fullyResolveChain(i,l):this.__amendWithOnBeforeCallbacks(a)})})}__findComponentContextAfterAllRedirects(e){const r=e.result;return r instanceof HTMLElement?(Lt(e,r),Promise.resolve(e)):r.redirect?this.__redirect(r.redirect,e.__redirectCount,e.__renderId).then(a=>this.__findComponentContextAfterAllRedirects(a)):r instanceof Error?Promise.reject(r):Promise.reject(new Error(x(`Invalid route resolution result for path "${e.pathname}". Expected redirect object or HTML element, but got: "${ot(r)}". Double check the action return value for the route.`)))}__amendWithOnBeforeCallbacks(e){return this.__runOnBeforeCallbacks(e).then(r=>r===this.__previousContext||r===e?r:this.__fullyResolveChain(r))}__runOnBeforeCallbacks(e){const r=this.__previousContext||{},a=r.chain||[],n=e.chain;let i=Promise.resolve();const o=()=>({cancel:!0}),c=s=>Ce(e,s);if(e.__divergedChainIndex=0,e.__skipAttach=!1,a.length){for(let s=0;s<Math.min(a.length,n.length)&&!(a[s].route!==n[s].route||a[s].path!==n[s].path&&a[s].element!==n[s].element||!this.__isReusableElement(a[s].element,n[s].element));s=++e.__divergedChainIndex);if(e.__skipAttach=n.length===a.length&&e.__divergedChainIndex==n.length&&this.__isReusableElement(e.result,r.result),e.__skipAttach){for(let s=n.length-1;s>=0;s--)i=this.__runOnBeforeLeaveCallbacks(i,e,{prevent:o},a[s]);for(let s=0;s<n.length;s++)i=this.__runOnBeforeEnterCallbacks(i,e,{prevent:o,redirect:c},n[s]),a[s].element.location=y(e,a[s].route)}else for(let s=a.length-1;s>=e.__divergedChainIndex;s--)i=this.__runOnBeforeLeaveCallbacks(i,e,{prevent:o},a[s])}if(!e.__skipAttach)for(let s=0;s<n.length;s++)s<e.__divergedChainIndex?s<a.length&&a[s].element&&(a[s].element.location=y(e,a[s].route)):(i=this.__runOnBeforeEnterCallbacks(i,e,{prevent:o,redirect:c},n[s]),n[s].element&&(n[s].element.location=y(e,n[s].route)));return i.then(s=>{if(s){if(s.cancel)return this.__previousContext.__renderId=e.__renderId,this.__previousContext;if(s.redirect)return this.__redirect(s.redirect,e.__redirectCount,e.__renderId)}return e})}__runOnBeforeLeaveCallbacks(e,r,a,n){const i=y(r);return e.then(o=>{if(this.__isLatestRender(r))return Oe("onBeforeLeave",[i,a,this],n.element)(o)}).then(o=>{if(!(o||{}).redirect)return o})}__runOnBeforeEnterCallbacks(e,r,a,n){const i=y(r,n.route);return e.then(o=>{if(this.__isLatestRender(r))return Oe("onBeforeEnter",[i,a,this],n.element)(o)})}__isReusableElement(e,r){return e&&r?this.__createdByRouter.get(e)&&this.__createdByRouter.get(r)?e.localName===r.localName:e===r:!1}__isLatestRender(e){return e.__renderId===this.__lastStartedRenderId}__redirect(e,r,a){if(r>Tt)throw new Error(x(`Too many redirects when rendering ${e.from}`));return this.resolve({pathname:this.urlForPath(e.pathname,e.params),redirectFrom:e.from,__redirectCount:(r||0)+1,__renderId:a})}__ensureOutlet(e=this.__outlet){if(!(e instanceof Node))throw new TypeError(x(`Expected router outlet to be a valid DOM Node (but got ${e})`))}__updateBrowserHistory({pathname:e,search:r="",hash:a=""},n){if(window.location.pathname!==e||window.location.search!==r||window.location.hash!==a){const i=n?"replaceState":"pushState";window.history[i](null,document.title,e+r+a),window.dispatchEvent(new PopStateEvent("popstate",{state:"vaadin-router-ignore"}))}}__copyUnchangedElements(e,r){let a=this.__outlet;for(let n=0;n<e.__divergedChainIndex;n++){const i=r&&r.chain[n].element;if(i)if(i.parentNode===a)e.chain[n].element=i,a=i;else break}return a}__addAppearingContent(e,r){this.__ensureOutlet(),this.__removeAppearingContent();const a=this.__copyUnchangedElements(e,r);this.__appearingContent=[],this.__disappearingContent=Array.from(a.children).filter(i=>this.__addedByRouter.get(i)&&i!==e.result);let n=a;for(let i=e.__divergedChainIndex;i<e.chain.length;i++){const o=e.chain[i].element;o&&(n.appendChild(o),this.__addedByRouter.set(o,!0),n===a&&this.__appearingContent.push(o),n=o)}}__removeDisappearingContent(){this.__disappearingContent&&N(this.__disappearingContent),this.__disappearingContent=null,this.__appearingContent=null}__removeAppearingContent(){this.__disappearingContent&&this.__appearingContent&&(N(this.__appearingContent),this.__disappearingContent=null,this.__appearingContent=null)}__runOnAfterLeaveCallbacks(e,r){if(r)for(let a=r.chain.length-1;a>=e.__divergedChainIndex&&this.__isLatestRender(e);a--){const n=r.chain[a].element;if(n)try{const i=y(e);V(n.onAfterLeave,[i,{},r.resolver],n)}finally{this.__disappearingContent.indexOf(n)>-1&&N(n.children)}}}__runOnAfterEnterCallbacks(e){for(let r=e.__divergedChainIndex;r<e.chain.length&&this.__isLatestRender(e);r++){const a=e.chain[r].element||{},n=y(e,e.chain[r].route);V(a.onAfterEnter,[n,{},e.resolver],a)}}__animateIfNeeded(e){const r=(this.__disappearingContent||[])[0],a=(this.__appearingContent||[])[0],n=[],i=e.chain;let o;for(let c=i.length;c>0;c--)if(i[c-1].route.animate){o=i[c-1].route.animate;break}if(r&&a&&o){const c=Y(o)&&o.leave||"leaving",s=Y(o)&&o.enter||"entering";n.push(ke(r,c)),n.push(ke(a,s))}return Promise.all(n).then(()=>e)}subscribe(){window.addEventListener("vaadin-router-go",this.__navigationEventHandler)}unsubscribe(){window.removeEventListener("vaadin-router-go",this.__navigationEventHandler)}__onNavigationEvent(e){const{pathname:r,search:a,hash:n}=e?e.detail:window.location;w(this.__normalizePathname(r))&&(e&&e.preventDefault&&e.preventDefault(),this.render({pathname:r,search:a,hash:n},!0))}static setTriggers(...e){kt(e)}urlForName(e,r){return this.__urlForName||(this.__urlForName=zt(this)),G(this.__urlForName(e,r),this)}urlForPath(e,r){return G(P.pathToRegexp.compile(e)(r),this)}static go(e){const{pathname:r,search:a,hash:n}=w(e)?this.__createUrl(e,"http://a"):e;return M("go",{pathname:r,search:a,hash:n})}}const It=/\/\*[\*!]\s+vaadin-dev-mode:start([\s\S]*)vaadin-dev-mode:end\s+\*\*\//i,q=window.Vaadin&&window.Vaadin.Flow&&window.Vaadin.Flow.clients;function Mt(){function t(){return!0}return Ze(t)}function jt(){try{return Bt()?!0:Ft()?q?!Ut():!Mt():!1}catch{return!1}}function Bt(){return localStorage.getItem("vaadin.developmentmode.force")}function Ft(){return["localhost","127.0.0.1"].indexOf(window.location.hostname)>=0}function Ut(){return!!(q&&Object.keys(q).map(e=>q[e]).filter(e=>e.productionMode).length>0)}function Ze(t,e){if(typeof t!="function")return;const r=It.exec(t.toString());if(r)try{t=new Function(r[1])}catch(a){console.log("vaadin-development-mode-detector: uncommentAndRun() failed",a)}return t(e)}window.Vaadin=window.Vaadin||{};const Te=function(t,e){if(window.Vaadin.developmentMode)return Ze(t,e)};window.Vaadin.developmentMode===void 0&&(window.Vaadin.developmentMode=jt());function Wt(){}const Ht=function(){if(typeof Te=="function")return Te(Wt)};window.Vaadin=window.Vaadin||{};window.Vaadin.registrations=window.Vaadin.registrations||[];window.Vaadin.registrations.push({is:"@vaadin/router",version:"1.7.4"});Ht();P.NavigationTrigger={POPSTATE:ut,CLICK:ct};var Nt=Object.defineProperty,Vt=Object.getOwnPropertyDescriptor,ne=(t,e,r,a)=>{for(var n=a>1?void 0:a?Vt(e,r):e,i=t.length-1,o;i>=0;i--)(o=t[i])&&(n=(a?o(e,r,n):o(n))||n);return a&&n&&Nt(e,r,n),n};let A=class extends v{constructor(){super(...arguments),this.lang="ru",this.mobileMenuOpen=!1,this.regionsDropdownOpen=!1,this.handleOutsideClick=t=>{t.composedPath().includes(this)||this.closeDropdowns()}}get currentLang(){if(this.lang)return this.lang;const t=window.location.pathname;return t.startsWith("/en")?"en":t.startsWith("/de")?"de":"ru"}getTexts(){const t=this.currentLang;return{home:z.nav.home[t],europe:z.nav.europe[t],auto:z.nav.auto[t],b2b:z.nav.b2b[t]}}getB2BPath(){switch(this.currentLang){case"en":return"/en/international-cargo/";case"de":return"/de/internationale-fracht/";default:return"/ru/mezhdunarodnye-perevozki-gruzov/"}}getAutoPath(){switch(this.currentLang){case"en":return"/en/auto-delivery/";case"de":return"/de/autolieferung/";default:return"/ru/dostavka-avto/"}}toggleMobileMenu(){this.mobileMenuOpen=!this.mobileMenuOpen}toggleRegionsDropdown(t){t.preventDefault(),this.regionsDropdownOpen=!this.regionsDropdownOpen}closeDropdowns(){this.regionsDropdownOpen=!1}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this.handleOutsideClick)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this.handleOutsideClick)}render(){const t=this.getTexts(),e=`/${this.currentLang}`;return g`
      <header class="container">
        <a href="${e}/" class="logo">
          <span>MovingSite</span> 🚛
        </a>
        
        <button class="mobile-toggle" @click=${this.toggleMobileMenu}>
          ${this.mobileMenuOpen?"✕":"☰"}
        </button>
        
        <nav class=${this.mobileMenuOpen?"open":""}>
          <a href="${e}/">${t.home}</a>
          
          <!-- Dropdown с регионами -->
          <div class="dropdown ${this.regionsDropdownOpen?"open":""}">
            <a href="#" class="dropdown-trigger" @click=${this.toggleRegionsDropdown}>
              ${t.europe}
            </a>
            <div class="dropdown-menu">
              ${Ae.map(r=>g`
                <a href="${e}/${r.slug}/">
                  ${_(r,this.currentLang)}
                </a>
              `)}
            </div>
          </div>
          
          <a href="${this.getAutoPath()}">${t.auto}</a>
          
          <div class="separator"></div>
          
          <a href="${this.getB2BPath()}" class="b2b-link">
            ${t.b2b}
          </a>
        </nav>

        <div class="lang-switcher">
          <a href="/ru/" class="lang-link ${this.currentLang==="ru"?"active":""}">RU</a>
          <a href="/en/" class="lang-link ${this.currentLang==="en"?"active":""}">EN</a>
          <a href="/de/" class="lang-link ${this.currentLang==="de"?"active":""}">DE</a>
        </div>
      </header>
    `}};A.styles=f`
    :host {
      display: block;
      height: var(--header-height, 80px);
      background: #fff;
      border-bottom: 1px solid var(--color-border);
      position: sticky;
      top: 0;
      z-index: 100;
    }
    
    .container {
      max-width: var(--container-width);
      margin: 0 auto;
      padding: 0 2rem;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    
    /* Логотип */
    .logo {
      font-weight: 800;
      font-size: 1.5rem;
      color: var(--color-primary);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    /* Навигация */
    nav {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    nav a {
      color: var(--color-text);
      text-decoration: none;
      font-weight: 500;
      transition: color 0.2s;
      padding: 0.5rem 1rem;
      border-radius: 6px;
    }
    
    nav a:hover {
      color: var(--color-primary);
      background: var(--color-bg-secondary);
    }

    /* Dropdown для регионов */
    .dropdown {
      position: relative;
    }
    
    .dropdown-trigger {
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }
    
    .dropdown-trigger::after {
      content: '▼';
      font-size: 0.6rem;
      transition: transform 0.2s;
    }
    
    .dropdown.open .dropdown-trigger::after {
      transform: rotate(180deg);
    }
    
    .dropdown-menu {
      position: absolute;
      top: 100%;
      left: 0;
      background: white;
      border-radius: 8px;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
      padding: 0.5rem;
      min-width: 200px;
      display: none;
      z-index: 100;
    }
    
    .dropdown.open .dropdown-menu {
      display: block;
    }
    
    .dropdown-menu a {
      display: block;
      padding: 0.75rem 1rem;
      color: var(--color-text);
      text-decoration: none;
      border-radius: 4px;
      font-weight: 400;
    }
    
    .dropdown-menu a:hover {
      background: var(--color-bg-secondary);
      color: var(--color-primary);
    }
    
    /* Разделитель */
    .separator {
      width: 1px;
      height: 24px;
      background: var(--color-border);
      margin: 0 0.5rem;
    }
    
    /* Спец. стиль для B2B ссылки */
    .b2b-link {
      color: var(--color-text-secondary) !important;
      font-size: 0.9rem;
      border: 1px solid var(--color-border);
      padding: 6px 12px !important;
      border-radius: 6px;
    }
    
    .b2b-link:hover {
      background: var(--color-bg-secondary);
      color: var(--color-text) !important;
    }

    /* Языковой переключатель */
    .lang-switcher {
      margin-left: 1rem;
      padding-left: 1rem;
      border-left: 1px solid var(--color-border);
      display: flex;
      gap: 0.25rem;
    }
    
    .lang-link {
      font-weight: 600;
      color: var(--color-text-secondary);
      text-decoration: none;
      font-size: 0.85rem;
      padding: 6px 8px;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.2s;
    }
    
    .lang-link:hover {
      color: var(--color-primary);
      background: var(--color-bg-secondary);
    }
    
    .lang-link.active {
      color: var(--color-primary);
      background: rgba(37, 99, 235, 0.1);
    }

    /* Мобильное меню */
    .mobile-toggle {
      display: none;
      background: none;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      padding: 0.5rem;
    }

    @media (max-width: 900px) {
      .mobile-toggle {
        display: block;
      }
      
      nav {
        display: none;
        position: absolute;
        top: var(--header-height, 80px);
        left: 0;
        right: 0;
        background: white;
        flex-direction: column;
        padding: 1rem;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      }
      
      nav.open {
        display: flex;
      }
      
      nav a {
        width: 100%;
        text-align: left;
      }
      
      .separator {
        width: 100%;
        height: 1px;
        margin: 0.5rem 0;
      }
      
      .b2b-link {
        width: auto;
        align-self: flex-start;
      }
      
      .lang-switcher {
        margin: 1rem 0 0;
        padding: 1rem 0 0;
        border-left: none;
        border-top: 1px solid var(--color-border);
        width: 100%;
        justify-content: flex-start;
      }
    }
  `;ne([m({type:String})],A.prototype,"lang",2);ne([U()],A.prototype,"mobileMenuOpen",2);ne([U()],A.prototype,"regionsDropdownOpen",2);A=ne([b("app-header")],A);var Gt=Object.getOwnPropertyDescriptor,qt=(t,e,r,a)=>{for(var n=a>1?void 0:a?Gt(e,r):e,i=t.length-1,o;i>=0;i--)(o=t[i])&&(n=o(n)||n);return n};let de=class extends v{render(){return g`
      <footer class="container">
        <p>© 2025 International Moving. All rights reserved.</p>
      </footer>
    `}};de.styles=f`
    :host {
      display: block;
      background: var(--color-secondary);
      padding: 2rem 0;
      margin-top: auto;
    }
    .container {
      max-width: var(--container-width);
      margin: 0 auto;
      padding: 0 2rem;
      text-align: center;
      color: var(--color-text-secondary);
    }
  `;de=qt([b("app-footer")],de);var Kt=Object.defineProperty,Zt=Object.getOwnPropertyDescriptor,he=(t,e,r,a)=>{for(var n=a>1?void 0:a?Zt(e,r):e,i=t.length-1,o;i>=0;i--)(o=t[i])&&(n=(a?o(e,r,n):o(n))||n);return a&&n&&Kt(e,r,n),n};let B=class extends v{constructor(){super(...arguments),this.href="",this.variant="primary"}render(){return this.href?g`
        <a href="${this.href}" class="btn btn-${this.variant}">
          <slot></slot>
        </a>
      `:g`
      <button class="btn btn-${this.variant}">
        <slot></slot>
      </button>
    `}};B.styles=f`
    :host {
      display: inline-block;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 32px;
      font-size: 1.1rem;
      font-weight: 600;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s ease;
      text-decoration: none;
      border: none;
      font-family: inherit;
    }

    /* Оранжевая кнопка (CTA) */
    .btn-primary {
      background-color: var(--color-accent, #f97316);
      color: white;
      box-shadow: 0 4px 6px -1px rgba(249, 115, 22, 0.3);
    }
    .btn-primary:hover {
      background-color: #ea580c; /* Чуть темнее */
      transform: translateY(-1px);
    }

    /* Второстепенная кнопка */
    .btn-secondary {
      background-color: var(--color-secondary);
      color: var(--color-text);
    }
  `;he([m({type:String})],B.prototype,"href",2);he([m({type:String})],B.prototype,"variant",2);B=he([b("ui-button")],B);var Qt=Object.defineProperty,Yt=Object.getOwnPropertyDescriptor,E=(t,e,r,a)=>{for(var n=a>1?void 0:a?Yt(e,r):e,i=t.length-1,o;i>=0;i--)(o=t[i])&&(n=(a?o(e,r,n):o(n))||n);return a&&n&&Qt(e,r,n),n};let $=class extends v{constructor(){super(...arguments),this.lang="ru",this.type="b2c",this.items=[],this.regionSlug="",this.countrySlug="",this.citySlug="",this.b2bService=""}getBreadcrumbItems(){if(this.items.length>0)return this.items;const t=`/${this.lang}`,e=[];switch(this.type){case"b2c":e.push({label:z.breadcrumbs.internationalMoving[this.lang],href:`${t}/`});break;case"b2b":e.push({label:z.breadcrumbs.cargoTransportation[this.lang],href:`${t}/mezhdunarodnye-perevozki-gruzov/`}),this.b2bService&&e.push({label:this.b2bService});break;case"auto":e.push({label:z.breadcrumbs.autoDelivery[this.lang],href:`${t}/dostavka-avto/`});break}if(this.type==="b2c"||this.type==="auto"){if(this.regionSlug){const r=Le(this.regionSlug);r&&e.push({label:_(r,this.lang),href:this.countrySlug||this.citySlug?`${t}/${this.regionSlug}/`:void 0})}if(this.countrySlug){const r=se(this.countrySlug);r&&e.push({label:_(r.country,this.lang),href:this.citySlug?`${t}/${r.region.slug}/${this.countrySlug}/`:void 0})}if(this.citySlug){const r=De(this.citySlug);r&&e.push({label:_(r.city,this.lang)})}}return e}render(){const t=this.getBreadcrumbItems();return t.length===0?g``:g`
      <nav aria-label="Breadcrumb" itemscope itemtype="https://schema.org/BreadcrumbList">
        ${t.map((e,r)=>g`
          <span itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
            ${e.href&&r<t.length-1?g`
                  <a href="${e.href}" itemprop="item">
                    <span itemprop="name">${e.label}</span>
                  </a>
                `:g`
                  <span class="current" itemprop="name">${e.label}</span>
                `}
            <meta itemprop="position" content="${r+1}" />
          </span>
          ${r<t.length-1?g`<span class="separator" aria-hidden="true">/</span>`:""}
        `)}
      </nav>
    `}};$.styles=f`
    :host {
      display: block;
      font-size: 0.9rem;
      color: var(--color-text-secondary, #6b7280);
      margin-bottom: 1rem;
    }
    
    nav {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
    }
    
    a {
      color: var(--color-text-secondary, #6b7280);
      text-decoration: none;
      transition: color 0.2s;
    }
    
    a:hover {
      color: var(--color-primary, #2563eb);
      text-decoration: underline;
    }
    
    .separator {
      color: var(--color-border, #e5e7eb);
      margin: 0 0.25rem;
    }
    
    .current {
      color: var(--color-text, #1f2937);
      font-weight: 500;
    }

    /* Schema.org разметка для SEO */
    [itemprop="name"] {
      display: inline;
    }
  `;E([m({type:String})],$.prototype,"lang",2);E([m({type:String})],$.prototype,"type",2);E([m({type:Array})],$.prototype,"items",2);E([m({type:String})],$.prototype,"regionSlug",2);E([m({type:String})],$.prototype,"countrySlug",2);E([m({type:String})],$.prototype,"citySlug",2);E([m({type:String})],$.prototype,"b2bService",2);$=E([b("site-breadcrumbs")],$);var Xt=Object.defineProperty,Jt=Object.getOwnPropertyDescriptor,O=(t,e,r,a)=>{for(var n=a>1?void 0:a?Jt(e,r):e,i=t.length-1,o;i>=0;i--)(o=t[i])&&(n=(a?o(e,r,n):o(n))||n);return a&&n&&Xt(e,r,n),n};let S=class extends v{constructor(){super(...arguments),this.lang="ru",this.title="",this.subtitle="",this.regionSlug="",this.countrySlug="",this.citySlug=""}getTexts(){const t=this.lang==="ru",e=this.lang==="en";return{defaultTitle:t?"Международный переезд под ключ":e?"Turnkey International Moving":"Schlüsselfertiger Internationaler Umzug",defaultSubtitle:t?"Организуем перевозку личных вещей в любую точку мира. Таможенное оформление включено.":e?"We organize transportation of personal belongings anywhere in the world. Customs clearance included.":"Wir organisieren den Transport persönlicher Gegenstände überall auf der Welt. Zollabfertigung inklusive.",pricesFrom:t?"Цены от 150€/м³":e?"Prices from 150€/m³":"Preise ab 150€/m³",deliveryFrom:t?"Сроки от 7 дней":e?"Delivery from 7 days":"Lieferung ab 7 Tagen",doorToDoor:t?"Упаковка «От двери до двери»":e?"Door-to-door packing":"Tür-zu-Tür-Verpackung",calculateBtn:t?"Рассчитать стоимость":e?"Get Quote":"Angebot anfordern",googleRating:"⭐ 5.0 Google Maps",iamMember:t?"🏆 Член IAM":e?"🏆 IAM Member":"🏆 IAM-Mitglied",movesCount:t?"📦 587 переездов":e?"📦 587 moves":"📦 587 Umzüge"}}render(){const t=this.getTexts(),e=`/${this.lang}`;return g`
      <section class="container">
        <div class="content">
          <div class="breadcrumbs-wrapper">
            <site-breadcrumbs 
              type="b2c" 
              .lang=${this.lang}
              .regionSlug=${this.regionSlug}
              .countrySlug=${this.countrySlug}
              .citySlug=${this.citySlug}
            ></site-breadcrumbs>
          </div>

          <h1>${this.title||t.defaultTitle}</h1>
          
          <div class="subtitle">
            ${this.subtitle||t.defaultSubtitle}
          </div>

          <ul class="benefits-list">
            <li>${t.pricesFrom}</li>
            <li>${t.deliveryFrom}</li>
            <li>${t.doorToDoor}</li>
          </ul>

          <div class="trust-badges">
            <div class="badge">${t.googleRating}</div>
            <div class="badge">${t.iamMember}</div>
            <div class="badge">${t.movesCount}</div>
          </div>

          <ui-button href="${e}/calculate/" variant="primary">
            ${t.calculateBtn}
          </ui-button>
        </div>

        <div class="gallery">
          <div class="gallery-item">🚛</div>
          <div class="gallery-item">📦</div>
          <div class="gallery-item">🏠</div>
        </div>
      </section>
    `}};S.styles=f`
    :host {
      display: block;
      background: linear-gradient(to right, #f0f9ff, #ffffff);
      overflow: hidden;
    }
    
    .container {
      max-width: var(--container-width, 1280px);
      margin: 0 auto;
      padding: 2rem 2rem 3rem;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      align-items: center;
      /* Высота подогнана под 720px экран минус хедер */
      min-height: calc(720px - var(--header-height, 80px) - 4rem);
    }

    /* Хлебные крошки */
    .breadcrumbs-wrapper {
      margin-bottom: 1rem;
    }

    /* Левая часть: Текст */
    .content h1 {
      font-size: 2.75rem;
      line-height: 1.15;
      color: var(--color-text);
      margin-bottom: 1rem;
      font-weight: 700;
    }
    
    .subtitle {
      font-size: 1.15rem;
      color: var(--color-text-secondary);
      margin-bottom: 1.5rem;
      line-height: 1.6;
    }

    .benefits-list {
      list-style: none;
      padding: 0;
      margin: 1.5rem 0;
    }

    .benefits-list li {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 0.75rem;
      font-size: 1rem;
      color: var(--color-text);
    }

    .benefits-list li::before {
      content: '✓';
      display: flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      background: #dcfce7;
      color: #16a34a;
      border-radius: 50%;
      font-weight: 700;
      font-size: 0.8rem;
    }
    
    .trust-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 2rem;
      font-size: 0.9rem;
      color: var(--color-text-secondary);
    }
    
    .badge {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: white;
      padding: 0.5rem 1rem;
      border-radius: 50px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }

    /* Правая часть: Галерея */
    .gallery {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-template-rows: repeat(2, 180px);
      gap: 1rem;
    }
    
    .gallery-item {
      background-color: #cbd5e1;
      border-radius: 12px;
      overflow: hidden;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
    }
    
    .gallery-item img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    /* Делаем главное фото большим */
    .gallery-item:first-child {
      grid-column: span 2;
      grid-row: span 2;
      background: linear-gradient(135deg, #93c5fd 0%, #60a5fa 100%);
      font-size: 4rem;
    }

    /* Адаптивность для мобильных */
    @media (max-width: 1024px) {
      .container {
        grid-template-columns: 1fr;
        padding: 1.5rem;
        gap: 2rem;
        min-height: auto;
      }
      
      .content h1 {
        font-size: 2rem;
      }
      
      .gallery {
        grid-template-columns: repeat(3, 1fr);
        grid-template-rows: 120px 120px;
      }
      
      .gallery-item:first-child {
        font-size: 3rem;
      }
    }

    @media (max-width: 600px) {
      .content h1 {
        font-size: 1.75rem;
      }
      
      .subtitle {
        font-size: 1rem;
      }
      
      .trust-badges {
        gap: 0.5rem;
      }
      
      .badge {
        padding: 0.4rem 0.75rem;
        font-size: 0.8rem;
      }
      
      .gallery {
        display: none; /* На маленьких экранах скрываем галерею */
      }
    }
  `;O([m({type:String})],S.prototype,"lang",2);O([m({type:String})],S.prototype,"title",2);O([m({type:String})],S.prototype,"subtitle",2);O([m({type:String})],S.prototype,"regionSlug",2);O([m({type:String})],S.prototype,"countrySlug",2);O([m({type:String})],S.prototype,"citySlug",2);S=O([b("hero-section")],S);var er=Object.defineProperty,tr=Object.getOwnPropertyDescriptor,Qe=(t,e,r,a)=>{for(var n=a>1?void 0:a?tr(e,r):e,i=t.length-1,o;i>=0;i--)(o=t[i])&&(n=(a?o(e,r,n):o(n))||n);return a&&n&&er(e,r,n),n};let X=class extends v{constructor(){super(...arguments),this.lang="ru"}getFeatures(){const t=this.lang==="ru",e=this.lang==="en";return[{icon:"🛡️",title:t?"Страхование 100%":e?"100% Insurance":"100% Versicherung",desc:t?"Полная страховка груза от всех рисков. Работаем с надежными европейскими страховщиками.":e?"Full cargo insurance against all risks. We work with reliable European insurers.":"Volle Frachtversicherung gegen alle Risiken. Wir arbeiten mit zuverlässigen europäischen Versicherern."},{icon:"📑",title:t?"Таможня без проблем":e?"Hassle-free Customs":"Problemloser Zoll",desc:t?"Берем на себя всё оформление. Знаем требования таможни РФ, ЕС и США. Никаких задержек.":e?"We handle all paperwork. We know customs requirements for Russia, EU, and USA. No delays.":"Wir übernehmen alle Formalitäten. Wir kennen die Zollanforderungen für Russland, EU und USA. Keine Verzögerungen."},{icon:"📦",title:t?'Упаковка "Музейная"':e?"Museum-grade Packing":"Museumsqualität Verpackung",desc:t?"Используем 5 видов защитных материалов. Ваши вещи доедут целыми, даже хрусталь.":e?"We use 5 types of protective materials. Your belongings will arrive intact, even crystal.":"Wir verwenden 5 Arten von Schutzmaterialien. Ihre Sachen kommen unversehrt an, sogar Kristall."},{icon:"🚀",title:t?"Точные сроки":e?"Precise Timing":"Genaue Termine",desc:t?"Фиксируем даты загрузки и выгрузки в договоре. Предусмотрены штрафы за опоздание.":e?"Loading and unloading dates are fixed in the contract. Penalties for delays included.":"Lade- und Entladetermine sind im Vertrag festgelegt. Vertragsstrafen bei Verzögerung inklusive."}]}getTitle(){return this.lang==="ru"?"Почему доверяют нам?":this.lang==="en"?"Why Trust Us?":"Warum uns vertrauen?"}render(){const t=this.getFeatures();return g`
      <section class="container">
        <h2>${this.getTitle()}</h2>
        <div class="grid">
          ${t.map(e=>g`
            <div class="feature">
              <span class="icon">${e.icon}</span>
              <h3>${e.title}</h3>
              <p>${e.desc}</p>
            </div>
          `)}
        </div>
      </section>
    `}};X.styles=f`
    :host {
      display: block;
      padding: 4rem 0;
      background-color: #fff;
    }
    .container {
      max-width: var(--container-width);
      margin: 0 auto;
      padding: 0 2rem;
    }
    h2 {
      text-align: center;
      font-size: 2rem;
      margin-bottom: 3rem;
      color: var(--color-text);
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }
    .feature {
      text-align: center;
      padding: 1.5rem;
      border-radius: 8px;
      transition: transform 0.2s;
    }
    .feature:hover {
      transform: translateY(-5px);
    }
    .icon {
      font-size: 3rem;
      margin-bottom: 1rem;
      display: block;
    }
    h3 {
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: var(--color-text);
    }
    p {
      color: var(--color-text-secondary);
      font-size: 0.95rem;
      line-height: 1.5;
    }
  `;Qe([m({type:String})],X.prototype,"lang",2);X=Qe([b("features-section")],X);var rr=Object.defineProperty,nr=Object.getOwnPropertyDescriptor,I=(t,e,r,a)=>{for(var n=a>1?void 0:a?nr(e,r):e,i=t.length-1,o;i>=0;i--)(o=t[i])&&(n=(a?o(e,r,n):o(n))||n);return a&&n&&rr(e,r,n),n};let J=class extends v{constructor(){super(...arguments),this.lang="ru"}getTexts(){const t=this.lang==="ru",e=this.lang==="en";return{title:t?"🧮 Рассчитать стоимость переезда":e?"🧮 Calculate Moving Cost":"🧮 Umzugskosten berechnen",subtitle:t?"Получите предварительный расчет стоимости и сроков за 1 минуту":e?"Get a preliminary cost and time estimate in 1 minute":"Erhalten Sie eine vorläufige Kosten- und Zeitschätzung in 1 Minute",from:t?"Откуда: Германия":e?"From: Germany":"Von: Deutschland",to:t?"Куда: Россия":e?"To: Russia":"Nach: Russland",weight:t?"Вес: 100 кг":e?"Weight: 100 kg":"Gewicht: 100 kg",button:t?"Рассчитать стоимость":e?"Calculate Cost":"Kosten berechnen"}}render(){const t=this.getTexts();return g`
      <div class="container">
        <h3>${t.title}</h3>
        <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">${t.subtitle}</p>
        <div class="mock-inputs">
          <div class="input-box">${t.from}</div>
          <div class="input-box">${t.to}</div>
          <div class="input-box">${t.weight}</div>
        </div>
        <button>${t.button}</button>
      </div>
    `}};J.styles=f`
    :host { display: block; padding: 4rem 0; background: var(--color-bg-secondary); }
    .container { 
      max-width: 800px; 
      margin: 0 auto; 
      padding: 2rem; 
      background: white; 
      border-radius: 12px; 
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); 
      text-align: center; 
    }
    .mock-inputs { display: flex; gap: 1rem; margin: 1.5rem 0; justify-content: center; flex-wrap: wrap; }
    .input-box { 
      background: #f1f5f9; 
      height: 48px; 
      flex: 1; 
      min-width: 200px;
      border-radius: 6px; 
      border: 1px solid #e2e8f0;
      display: flex;
      align-items: center;
      padding-left: 1rem;
      color: #94a3b8;
      font-size: 0.9rem;
    }
    button {
      background-color: var(--color-primary);
      color: white;
      padding: 12px 32px;
      border-radius: 8px;
      font-weight: 600;
      font-size: 1rem;
      transition: background 0.2s;
    }
    button:hover { background-color: var(--color-primary-dark); }
  `;I([m({type:String})],J.prototype,"lang",2);J=I([b("seo-calculator")],J);let ee=class extends v{constructor(){super(...arguments),this.lang="ru"}getTexts(){const t=this.lang==="ru",e=this.lang==="en";return{title:t?"💰 Примерные цены на перевозку":e?"💰 Estimated Moving Prices":"💰 Geschätzte Umzugspreise",volume:t?"Объем груза":e?"Cargo Volume":"Frachtvolumen",route:t?"Маршрут":"Route",delivery:t?"Срок доставки":e?"Delivery Time":"Lieferzeit",price:t?"Цена (ориентировочно)":e?"Price (estimated)":"Preis (geschätzt)",personal:t?"Личные вещи":e?"Personal items":"Persönliche Gegenstände",oneRoom:t?"1-комн. кв":e?"1-room apt":"1-Zimmer-Whg",threeRoom:t?"3-комн. кв":e?"3-room apt":"3-Zimmer-Whg",sedan:t?"Автомобиль (Седан)":e?"Car (Sedan)":"Auto (Limousine)",days:t?"дней":e?"days":"Tage",day:t?"день":e?"day":"Tag",from:t?"от":e?"from":"ab",disclaimer:t?"* Цены ориентировочные и зависят от выбранного пакета услуг, сезона и точного маршрута.":e?"* Prices are estimates and depend on the service package, season, and exact route.":"* Preise sind Schätzungen und hängen vom Servicepaket, der Saison und der genauen Route ab."}}render(){const t=this.getTexts();return g`
      <div class="container">
        <h2>${t.title}</h2>
        <table>
          <thead>
            <tr>
              <th>${t.volume}</th>
              <th>${t.route}</th>
              <th>${t.delivery}</th>
              <th>${t.price}</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>5 м³ (${t.personal})</td><td>Berlin → Moscow</td><td>10-14 ${t.days}</td><td>${t.from} 1200 €</td></tr>
            <tr><td>10 м³ (${t.oneRoom})</td><td>Berlin → Moscow</td><td>10-14 ${t.days}</td><td>${t.from} 2100 €</td></tr>
            <tr><td>30 м³ (${t.threeRoom})</td><td>Berlin → Moscow</td><td>14-21 ${t.days}</td><td>${t.from} 4500 €</td></tr>
            <tr><td>${t.sedan}</td><td>Germany → Russia</td><td>14-21 ${t.days}</td><td>${t.from} 2500 €</td></tr>
          </tbody>
        </table>
        <p style="font-size:0.85rem; color:#666; margin-top:1rem; text-align: center;">
          ${t.disclaimer}
        </p>
      </div>
    `}};ee.styles=f`
    :host { display: block; padding: 4rem 0; background: #fff; }
    .container { max-width: var(--container-width); margin: 0 auto; padding: 0 2rem; }
    h2 { text-align: center; margin-bottom: 2rem; }
    table { width: 100%; border-collapse: collapse; margin-top: 1rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    th, td { border: 1px solid #e2e8f0; padding: 16px; text-align: left; }
    th { background: #f8fafc; font-weight: 600; color: var(--color-text); }
    tr:nth-child(even) { background-color: #f8fafc; }
    
    @media (max-width: 768px) {
      .container { overflow-x: auto; }
      table { min-width: 600px; }
    }
  `;I([m({type:String})],ee.prototype,"lang",2);ee=I([b("seo-price-table")],ee);let te=class extends v{constructor(){super(...arguments),this.lang="ru"}getFAQs(){const t=this.lang==="ru",e=this.lang==="en";return[{q:t?"Какие документы нужны для таможни?":e?"What documents are needed for customs?":"Welche Dokumente werden für den Zoll benötigt?",a:t?"Для оформления личных вещей потребуется копия загранпаспорта, подробная опись вещей (на двух языках) и документы, подтверждающие смену места жительства (ВНЖ, рабочий контракт или прописка).":e?"For personal belongings, you will need a passport copy, detailed inventory (in two languages), and documents confirming change of residence (residence permit, work contract, or registration).":"Für persönliche Gegenstände benötigen Sie eine Passkopie, ein detailliertes Inventar (in zwei Sprachen) und Dokumente, die den Wohnsitzwechsel bestätigen (Aufenthaltsgenehmigung, Arbeitsvertrag oder Anmeldung)."},{q:t?"Как упаковать хрупкие вещи?":e?"How to pack fragile items?":"Wie verpackt man zerbrechliche Gegenstände?",a:t?"Мы рекомендуем доверить упаковку хрупких вещей (посуда, техника, зеркала) нашим специалистам. Мы используем специальную пузырчатую пленку, уголки и деревянные обрешетки для максимальной защиты.":e?"We recommend entrusting the packing of fragile items (dishes, electronics, mirrors) to our specialists. We use special bubble wrap, corner protectors, and wooden crates for maximum protection.":"Wir empfehlen, das Verpacken zerbrechlicher Gegenstände (Geschirr, Elektronik, Spiegel) unseren Spezialisten anzuvertrauen. Wir verwenden spezielle Luftpolsterfolie, Eckenschutz und Holzkisten für maximalen Schutz."},{q:t?"Входят ли таможенные пошлины в стоимость?":e?"Are customs duties included in the price?":"Sind Zollgebühren im Preis inbegriffen?",a:t?"Обычно таможенные пошлины оплачиваются отдельно, так как они зависят от оценочной стоимости груза и статуса владельца. Однако при переезде на ПМЖ часто можно получить освобождение от уплаты пошлин. Мы проконсультируем вас по этому вопросу.":e?"Usually customs duties are paid separately as they depend on the assessed value of the cargo and owner's status. However, when moving permanently, you can often get duty exemptions. We will advise you on this matter.":"Normalerweise werden Zollgebühren separat bezahlt, da sie vom geschätzten Wert der Fracht und dem Status des Eigentümers abhängen. Bei einem dauerhaften Umzug können Sie jedoch oft Zollbefreiungen erhalten. Wir beraten Sie in dieser Angelegenheit."}]}getTitle(){return this.lang==="ru"?"Частые вопросы":this.lang==="en"?"Frequently Asked Questions":"Häufig gestellte Fragen"}render(){const t=this.getFAQs();return g`
      <div class="container">
        <h2>${this.getTitle()}</h2>
        ${t.map(e=>g`
          <details>
            <summary>${e.q}</summary>
            <div class="answer">${e.a}</div>
          </details>
        `)}
      </div>
    `}};te.styles=f`
    :host { display: block; padding: 4rem 0; background: #fff; }
    .container { max-width: 800px; margin: 0 auto; padding: 0 2rem; }
    h2 { text-align: center; margin-bottom: 2.5rem; }
    
    details { 
      margin-bottom: 1rem; 
      border: 1px solid #e2e8f0; 
      border-radius: 8px;
      overflow: hidden;
    }
    summary { 
      cursor: pointer; 
      font-weight: 600; 
      padding: 1.2rem; 
      background: #f8fafc;
      list-style: none;
      position: relative;
    }
    summary::-webkit-details-marker { display: none; }
    summary::after {
      content: '+'; 
      position: absolute; 
      right: 1.2rem; 
      font-size: 1.5rem; 
      font-weight: 300;
    }
    details[open] summary::after { content: '−'; }
    
    .answer { padding: 1.5rem; line-height: 1.6; color: var(--color-text-secondary); border-top: 1px solid #e2e8f0; }
  `;I([m({type:String})],te.prototype,"lang",2);te=I([b("seo-faq")],te);var ir=Object.defineProperty,ar=Object.getOwnPropertyDescriptor,Ye=(t,e,r,a)=>{for(var n=a>1?void 0:a?ar(e,r):e,i=t.length-1,o;i>=0;i--)(o=t[i])&&(n=(a?o(e,r,n):o(n))||n);return a&&n&&ir(e,r,n),n};let re=class extends v{constructor(){super(...arguments),this.lang="ru"}connectedCallback(){super.connectedCallback(),this.lang=Ie(window.location.pathname)}getTexts(){const t=this.lang==="ru",e=this.lang==="en";return{heroTitle:t?"Международный переезд под ключ":e?"Turnkey International Moving":"Schlüsselfertiger Internationaler Umzug",heroSubtitle:t?"Организуем перевозку личных вещей в любую точку мира. Таможенное оформление включено. Доставим ваши вещи «от двери до двери» без нервов и скрытых доплат.":e?"We organize transportation of personal belongings anywhere in the world. Customs clearance included. We deliver your belongings door-to-door with no stress or hidden fees.":"Wir organisieren den Transport von persönlichen Gegenständen überall auf der Welt. Zollabfertigung inklusive. Wir liefern Ihre Sachen von Tür zu Tür ohne Stress oder versteckte Gebühren.",directionsTitle:t?"Популярные направления":e?"Popular Destinations":"Beliebte Ziele",directionsSubtitle:t?"Выберите направление переезда":e?"Choose your moving direction":"Wählen Sie Ihre Umzugsrichtung",regionsTitle:t?"Регионы":e?"Regions":"Regionen",warning:t?"⚠️ Важно: Мы не занимаемся отправкой отдельных посылок, документов и товаров из интернет-магазинов. Наша специализация — международные квартирные переезды и перевозка личных вещей (от 100 кг).":e?"⚠️ Important: We do not handle individual parcels, documents, or online store items. Our specialization is international residential moves and personal belongings transportation (from 100 kg).":"⚠️ Wichtig: Wir bearbeiten keine einzelnen Pakete, Dokumente oder Online-Shop-Artikel. Unsere Spezialisierung sind internationale Wohnungsumzüge und Transport persönlicher Gegenstände (ab 100 kg).",fromPrice:t?"от":e?"from":"ab"}}getRegionEmoji(t){switch(t){case"evropa":return"🇪🇺";case"rossiya":return"🇷🇺";case"ssha":return"🇺🇸";case"oae":return"🇦🇪";default:return"🌍"}}render(){const t=this.getTexts(),e=`/${this.lang}`;return g`
      <hero-section
        .lang=${this.lang}
        title=${t.heroTitle}
        subtitle=${t.heroSubtitle}
      ></hero-section>

      <!-- Популярные направления -->
      <section class="directions-section">
        <div class="container">
          <h2>${t.directionsTitle}</h2>
          <p class="directions-subtitle">${t.directionsSubtitle}</p>
          
          <div class="directions-grid">
            ${Me.slice(0,6).map(r=>g`
              <a href="${e}/${r.slug}/" class="direction-card">
                <div class="direction-icon">
                  ${this.getRegionEmoji(r.fromRegion)} → ${this.getRegionEmoji(r.toRegion)}
                </div>
                <div class="direction-content">
                  <h3>${r.title[this.lang]}</h3>
                  <p>${t.fromPrice} 1200 €</p>
                </div>
              </a>
            `)}
          </div>
        </div>
      </section>

      <!-- Регионы -->
      <section class="regions-section">
        <div class="container">
          <h2>${t.regionsTitle}</h2>
          
          <div class="regions-grid">
            ${Ae.map(r=>g`
              <a href="${e}/${r.slug}/" class="region-card">
                <div class="region-emoji">${this.getRegionEmoji(r.slug)}</div>
                <div class="region-name">${_(r,this.lang)}</div>
              </a>
            `)}
          </div>
        </div>
      </section>

      <features-section .lang=${this.lang}></features-section>

      <seo-calculator .lang=${this.lang}></seo-calculator>

      <seo-price-table .lang=${this.lang}></seo-price-table>

      <div class="warning-banner">
        <strong>${t.warning}</strong>
      </div>

      <seo-faq .lang=${this.lang}></seo-faq>
    `}};re.styles=f`
    :host {
      display: block;
    }
    
    /* Стиль для желтого блока-предупреждения (требование руководителя) */
    .warning-banner {
      background: #fffbeb; 
      border-top: 1px solid #fcd34d;
      border-bottom: 1px solid #fcd34d;
      color: #92400e; 
      padding: 1.5rem 2rem; 
      text-align: center; 
      margin-top: 0;
    }

    /* Секция направлений */
    .directions-section {
      padding: 4rem 0;
      background: var(--color-bg-secondary, #f9fafb);
    }

    .container {
      max-width: var(--container-width, 1280px);
      margin: 0 auto;
      padding: 0 2rem;
    }

    .directions-section h2 {
      text-align: center;
      font-size: 2rem;
      margin-bottom: 1rem;
      color: var(--color-text);
    }

    .directions-subtitle {
      text-align: center;
      color: var(--color-text-secondary);
      margin-bottom: 3rem;
    }

    .directions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .direction-card {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      text-decoration: none;
      color: inherit;
      transition: all 0.2s;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .direction-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    }

    .direction-icon {
      font-size: 2.5rem;
    }

    .direction-content h3 {
      font-size: 1.1rem;
      color: var(--color-text);
      margin-bottom: 0.25rem;
    }

    .direction-content p {
      font-size: 0.9rem;
      color: var(--color-text-secondary);
    }

    /* Секция регионов */
    .regions-section {
      padding: 4rem 0;
      background: white;
    }

    .regions-section h2 {
      text-align: center;
      font-size: 2rem;
      margin-bottom: 3rem;
    }

    .regions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
    }

    .region-card {
      background: var(--color-bg-secondary);
      border-radius: 10px;
      padding: 1.5rem;
      text-align: center;
      text-decoration: none;
      color: var(--color-text);
      transition: all 0.2s;
    }

    .region-card:hover {
      background: #e0f2fe;
      transform: translateY(-2px);
    }

    .region-emoji {
      font-size: 2rem;
      margin-bottom: 0.5rem;
    }

    .region-name {
      font-weight: 600;
    }
  `;Ye([m({type:String})],re.prototype,"lang",2);re=Ye([b("home-page")],re);var or=Object.getOwnPropertyDescriptor,sr=(t,e,r,a)=>{for(var n=a>1?void 0:a?or(e,r):e,i=t.length-1,o;i>=0;i--)(o=t[i])&&(n=o(n)||n);return n};let ue=class extends v{getFlag(t){switch(t){case"ru":return"🇷🇺";case"en":return"🇬🇧";case"de":return"🇩🇪";default:return"🌐"}}render(){return g`
      <div class="container">
        <div class="logo">🚛</div>
        
        <h1>International Moving</h1>
        <p class="subtitle">
          Международные переезды и доставка личных вещей по всему миру
        </p>

        <div class="language-grid">
          ${it.map(t=>g`
            <a href="/${t.code}/" class="language-card">
              <div class="flag">${this.getFlag(t.code)}</div>
              <div class="lang-name">${t.nativeName}</div>
              <div class="native-name">${t.name}</div>
            </a>
          `)}
        </div>

        <p class="footer-text">
          <span class="company-name">MovingSite</span> — 
          Professional international relocation services since 2010
        </p>
      </div>
    `}};ue.styles=f`
    :host {
      display: block;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 4rem 2rem;
      text-align: center;
    }

    .logo {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    h1 {
      color: white;
      font-size: 2.5rem;
      margin-bottom: 0.5rem;
      font-weight: 700;
    }

    .subtitle {
      color: rgba(255, 255, 255, 0.85);
      font-size: 1.25rem;
      margin-bottom: 3rem;
    }

    .language-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-bottom: 3rem;
    }

    .language-card {
      background: white;
      border-radius: 16px;
      padding: 2rem;
      text-decoration: none;
      color: inherit;
      transition: all 0.3s ease;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }

    .language-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.2);
    }

    .flag {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .lang-name {
      font-size: 1.5rem;
      font-weight: 700;
      color: #1f2937;
      margin-bottom: 0.25rem;
    }

    .native-name {
      color: #6b7280;
      font-size: 1rem;
    }

    .footer-text {
      color: rgba(255, 255, 255, 0.7);
      font-size: 0.9rem;
    }

    .company-name {
      color: white;
      font-weight: 600;
    }

    @media (max-width: 600px) {
      h1 {
        font-size: 1.75rem;
      }
      
      .subtitle {
        font-size: 1rem;
      }
      
      .language-grid {
        grid-template-columns: 1fr;
      }
    }
  `;ue=sr([b("language-hub")],ue);var lr=Object.defineProperty,cr=Object.getOwnPropertyDescriptor,pe=(t,e,r,a)=>{for(var n=a>1?void 0:a?cr(e,r):e,i=t.length-1,o;i>=0;i--)(o=t[i])&&(n=(a?o(e,r,n):o(n))||n);return a&&n&&lr(e,r,n),n};let F=class extends v{constructor(){super(...arguments),this.lang="ru",this.serviceSlug=""}getServiceIcon(t){switch(t){case"kontejnernye-perevozki":return"🚢";case"aviaperevozki":return"✈️";case"negabarit":return"🏗️";case"oborudovanie":return"⚙️";default:return"📦"}}getTexts(){const t=this.lang==="ru",e=this.lang==="en";return{badge:t?"Для корпоративных клиентов":e?"For Business Clients":"Für Geschäftskunden",title:t?"Международные перевозки грузов":e?"International Cargo Transportation":"Internationale Frachtbeförderung",subtitle:t?"Комплексные логистические решения для бизнеса. Контейнерные, авиа и автомобильные перевозки.":e?"Comprehensive logistics solutions for business. Container, air and road freight.":"Umfassende Logistiklösungen für Unternehmen. Container-, Luft- und Straßenfracht.",servicesTitle:t?"Наши услуги":e?"Our Services":"Unsere Dienstleistungen",advantagesTitle:t?"Преимущества для бизнеса":e?"Business Advantages":"Geschäftsvorteile",ctaTitle:t?"Нужна консультация?":e?"Need a Consultation?":"Beratung benötigt?",ctaSubtitle:t?"Наши специалисты подберут оптимальное решение для вашего груза":e?"Our specialists will find the optimal solution for your cargo":"Unsere Spezialisten finden die optimale Lösung für Ihre Fracht",ctaButton:t?"Получить предложение":e?"Get Quote":"Angebot anfordern"}}getAdvantages(){const t=this.lang==="ru",e=this.lang==="en";return[{icon:"📊",title:t?"Прозрачные тарифы":e?"Transparent Rates":"Transparente Tarife",desc:t?"Все расходы озвучиваем заранее":e?"All costs disclosed upfront":"Alle Kosten im Voraus offengelegt"},{icon:"🔒",title:t?"Страхование груза":e?"Cargo Insurance":"Frachtversicherung",desc:t?"Полная страховка от всех рисков":e?"Full coverage against all risks":"Vollständige Risikoabdeckung"},{icon:"📞",title:t?"Персональный менеджер":e?"Personal Manager":"Persönlicher Manager",desc:t?"Один контакт на весь проект":e?"One contact for the whole project":"Ein Ansprechpartner für das gesamte Projekt"},{icon:"📈",title:t?"Отслеживание онлайн":e?"Online Tracking":"Online-Verfolgung",desc:t?"Статус груза в реальном времени":e?"Real-time cargo status":"Echtzeit-Frachtstatus"}]}render(){const t=this.getTexts(),e=this.getAdvantages(),r=`/${this.lang}`;return g`
      <!-- Hero Section -->
      <section class="hero">
        <div class="container">
          <site-breadcrumbs 
            type="b2b" 
            .lang=${this.lang}
          ></site-breadcrumbs>

          <div class="b2b-badge">🏢 ${t.badge}</div>
          
          <h1>${t.title}</h1>
          <p class="hero-subtitle">${t.subtitle}</p>

          <ui-button variant="primary" href="${r}/mezhdunarodnye-perevozki-gruzov/kontakt/">
            ${t.ctaButton}
          </ui-button>
        </div>
      </section>

      <!-- Services Section -->
      <section class="services-section">
        <div class="container">
          <h2>${t.servicesTitle}</h2>
          
          <div class="services-grid">
            ${at.map(a=>g`
              <a 
                href="${r}/mezhdunarodnye-perevozki-gruzov/${a.slug}/" 
                class="service-card"
              >
                <div class="service-icon">${this.getServiceIcon(a.slug)}</div>
                <h3>${_(a,this.lang)}</h3>
                <p>${a.description[this.lang]}</p>
              </a>
            `)}
          </div>
        </div>
      </section>

      <!-- Advantages Section -->
      <section class="advantages">
        <div class="container">
          <h2>${t.advantagesTitle}</h2>
          
          <div class="advantages-grid">
            ${e.map(a=>g`
              <div class="advantage">
                <div class="advantage-icon">${a.icon}</div>
                <h3>${a.title}</h3>
                <p>${a.desc}</p>
              </div>
            `)}
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="cta-section">
        <div class="container">
          <h2>${t.ctaTitle}</h2>
          <p>${t.ctaSubtitle}</p>
          <ui-button variant="primary" href="${r}/mezhdunarodnye-perevozki-gruzov/kontakt/">
            ${t.ctaButton}
          </ui-button>
        </div>
      </section>
    `}};F.styles=f`
    :host {
      display: block;
    }

    /* Hero секция для B2B - отличается от B2C дизайном */
    .hero {
      background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
      color: white;
      padding: 3rem 0;
    }

    .container {
      max-width: var(--container-width, 1280px);
      margin: 0 auto;
      padding: 0 2rem;
    }

    /* Переопределяем стили хлебных крошек для темного фона */
    .hero site-breadcrumbs {
      --color-text-secondary: rgba(255, 255, 255, 0.7);
      --color-primary: #60a5fa;
      --color-text: white;
      --color-border: rgba(255, 255, 255, 0.3);
    }

    .hero h1 {
      font-size: 2.5rem;
      margin-bottom: 1rem;
      font-weight: 700;
    }

    .hero-subtitle {
      font-size: 1.25rem;
      color: rgba(255, 255, 255, 0.85);
      margin-bottom: 2rem;
      max-width: 600px;
    }

    .b2b-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(59, 130, 246, 0.2);
      color: #60a5fa;
      padding: 0.5rem 1rem;
      border-radius: 50px;
      font-size: 0.9rem;
      font-weight: 500;
      margin-bottom: 1.5rem;
    }

    /* Сетка услуг */
    .services-section {
      padding: 4rem 0;
      background: var(--color-bg-secondary, #f9fafb);
    }

    .services-section h2 {
      text-align: center;
      font-size: 2rem;
      margin-bottom: 3rem;
      color: var(--color-text);
    }

    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .service-card {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      text-decoration: none;
      color: inherit;
      display: block;
    }

    .service-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    }

    .service-icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    .service-card h3 {
      font-size: 1.25rem;
      color: var(--color-text);
      margin-bottom: 0.5rem;
    }

    .service-card p {
      color: var(--color-text-secondary);
      font-size: 0.95rem;
      line-height: 1.5;
    }

    /* Секция преимуществ B2B */
    .advantages {
      padding: 4rem 0;
      background: white;
    }

    .advantages h2 {
      text-align: center;
      font-size: 2rem;
      margin-bottom: 3rem;
    }

    .advantages-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }

    .advantage {
      text-align: center;
    }

    .advantage-icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    .advantage h3 {
      font-size: 1.1rem;
      margin-bottom: 0.5rem;
      color: var(--color-text);
    }

    .advantage p {
      color: var(--color-text-secondary);
      font-size: 0.9rem;
    }

    /* CTA секция */
    .cta-section {
      padding: 4rem 0;
      background: #1e293b;
      color: white;
      text-align: center;
    }

    .cta-section h2 {
      font-size: 2rem;
      margin-bottom: 1rem;
    }

    .cta-section p {
      color: rgba(255, 255, 255, 0.8);
      margin-bottom: 2rem;
    }

    @media (max-width: 768px) {
      .hero h1 {
        font-size: 1.75rem;
      }

      .hero-subtitle {
        font-size: 1rem;
      }
    }
  `;pe([m({type:String})],F.prototype,"lang",2);pe([m({type:String})],F.prototype,"serviceSlug",2);F=pe([b("b2b-page")],F);var dr=Object.defineProperty,ur=Object.getOwnPropertyDescriptor,W=(t,e,r,a)=>{for(var n=a>1?void 0:a?ur(e,r):e,i=t.length-1,o;i>=0;i--)(o=t[i])&&(n=(a?o(e,r,n):o(n))||n);return a&&n&&dr(e,r,n),n};let C=class extends v{constructor(){super(...arguments),this.lang="ru",this.regionSlug="",this.countrySlug="",this.citySlug=""}get currentRegion(){return Le(this.regionSlug)}get currentCountry(){if(!this.countrySlug)return;const t=se(this.countrySlug);return t==null?void 0:t.country}get currentCity(){if(!this.citySlug)return;const t=De(this.citySlug);return t==null?void 0:t.city}getPageTitle(){const t=this.lang==="ru",e=this.lang==="en";if(this.currentCity){const r=_(this.currentCity,this.lang);return t?`Перевозка личных вещей из ${r}`:e?`Moving from ${r}`:`Umzug von ${r}`}if(this.currentCountry){const r=_(this.currentCountry,this.lang);return t?`Перевозка личных вещей из ${r} в Россию`:e?`Moving from ${r} to Russia`:`Umzug von ${r} nach Russland`}if(this.currentRegion){const r=_(this.currentRegion,this.lang);return t?`Международный переезд из ${r}`:e?`International Moving from ${r}`:`Internationaler Umzug aus ${r}`}return t?"Международный переезд":e?"International Moving":"Internationaler Umzug"}getPageSubtitle(){const t=this.lang==="ru",e=this.lang==="en";return t?"Официальный переезд с полным таможенным оформлением. Доставим ваши вещи «от двери до двери» без нервов и скрытых доплат.":e?"Official relocation with full customs clearance. We deliver your belongings door-to-door with no stress or hidden fees.":"Offizieller Umzug mit vollständiger Zollabfertigung. Wir liefern Ihre Sachen von Tür zu Tür ohne Stress oder versteckte Gebühren."}getRegionEmoji(){switch(this.regionSlug){case"evropa":return"🇪🇺";case"rossiya":return"🇷🇺";case"ssha":return"🇺🇸";case"oae":return"🇦🇪";default:return"🌍"}}getTexts(){const t=this.lang==="ru",e=this.lang==="en";return{countries:t?"Страны":e?"Countries":"Länder",cities:t?"Города":e?"Cities":"Städte",popularCities:t?"Популярные города":e?"Popular Cities":"Beliebte Städte",routes:t?"Популярные маршруты":e?"Popular Routes":"Beliebte Routen",calculate:t?"Рассчитать стоимость":e?"Get Quote":"Angebot anfordern",warning:t?"⚠️ Важно: Мы не занимаемся отправкой отдельных посылок, документов и товаров из интернет-магазинов. Наша специализация — международные квартирные переезды и перевозка личных вещей (от 100 кг).":e?"⚠️ Important: We do not handle individual parcels, documents, or online store items. Our specialization is international residential moves and personal belongings transportation (from 100 kg).":"⚠️ Wichtig: Wir bearbeiten keine einzelnen Pakete, Dokumente oder Online-Shop-Artikel. Unsere Spezialisierung sind internationale Wohnungsumzüge und der Transport persönlicher Gegenstände (ab 100 kg).",deliveries:t?"переездов":e?"moves":"Umzüge",years:t?"лет опыта":e?"years experience":"Jahre Erfahrung",satisfaction:t?"довольных":e?"satisfied":"zufrieden"}}renderCountriesOrCities(){const t=this.getTexts(),e=`/${this.lang}`;if(this.currentRegion&&!this.countrySlug)return g`
        <section class="geo-section">
          <div class="container">
            <h2>${t.countries}</h2>
            <div class="geo-grid">
              ${this.currentRegion.countries.map(r=>g`
                <a 
                  href="${e}/${this.regionSlug}/${r.slug}/" 
                  class="geo-card has-page"
                >
                  <span class="geo-icon">🏳️</span>
                  <span class="geo-name">${_(r,this.lang)}</span>
                </a>
              `)}
            </div>
          </div>
        </section>
      `;if(this.currentCountry){const r=se(this.countrySlug);if(!r)return g``;const a=this.currentCountry.cities.slice(0,20);return g`
        <section class="geo-section">
          <div class="container">
            <h2>${t.popularCities}</h2>
            <div class="geo-grid">
              ${a.map(n=>{const i=n.hasPage?`${e}/${r.region.slug}/${this.countrySlug}/${n.slug}/`:"#";return g`
                  <a 
                    href="${i}" 
                    class="geo-card ${n.hasPage?"has-page":"no-page"}"
                    @click=${o=>!n.hasPage&&o.preventDefault()}
                  >
                    <span class="geo-icon">📍</span>
                    <span class="geo-name">${_(n,this.lang)}</span>
                  </a>
                `})}
            </div>
          </div>
        </section>
      `}return g``}renderRoutes(){const t=this.getTexts(),e=`/${this.lang}`,r=Me.filter(a=>this.regionSlug?a.fromRegion===this.regionSlug||a.toRegion===this.regionSlug:!0).slice(0,6);return r.length===0?g``:g`
      <section class="routes-section">
        <div class="container">
          <h2>${t.routes}</h2>
          <div class="routes-grid">
            ${r.map(a=>g`
              <a href="${e}/${a.slug}/" class="route-card">
                <div class="route-title">${a.title[this.lang]}</div>
                <div class="route-meta">
                  ${this.lang==="ru"?"от 1200 € • 10-14 дней":this.lang==="en"?"from 1200 € • 10-14 days":"ab 1200 € • 10-14 Tage"}
                </div>
              </a>
            `)}
          </div>
        </div>
      </section>
    `}render(){const t=this.getTexts(),e=`/${this.lang}`;return g`
      <!-- Hero Section -->
      <section class="hero">
        <div class="container">
          <site-breadcrumbs 
            type="b2c" 
            .lang=${this.lang}
            .regionSlug=${this.regionSlug}
            .countrySlug=${this.countrySlug}
            .citySlug=${this.citySlug}
          ></site-breadcrumbs>

          <div class="hero-content">
            <div>
              <h1>${this.getPageTitle()}</h1>
              <p class="subtitle">${this.getPageSubtitle()}</p>

              <div class="stats">
                <div class="stat">
                  <div class="stat-value">587+</div>
                  <div class="stat-label">${t.deliveries}</div>
                </div>
                <div class="stat">
                  <div class="stat-value">15</div>
                  <div class="stat-label">${t.years}</div>
                </div>
                <div class="stat">
                  <div class="stat-value">99%</div>
                  <div class="stat-label">${t.satisfaction}</div>
                </div>
              </div>

              <ui-button variant="primary" href="${e}/calculate/">
                ${t.calculate}
              </ui-button>
            </div>

            <div class="hero-image">
              ${this.getRegionEmoji()}
            </div>
          </div>
        </div>
      </section>

      <!-- География (страны или города) -->
      ${this.renderCountriesOrCities()}

      <!-- Маршруты -->
      ${this.renderRoutes()}

      <!-- Features -->
      <features-section></features-section>

      <!-- Калькулятор -->
      <seo-calculator></seo-calculator>

      <!-- Предупреждение о посылках -->
      <div class="warning-banner">
        ${t.warning}
      </div>

      <!-- FAQ -->
      <seo-faq></seo-faq>
    `}};C.styles=f`
    :host {
      display: block;
    }

    .hero {
      background: linear-gradient(to right, #f0f9ff, #ffffff);
      padding: 3rem 0;
    }

    .container {
      max-width: var(--container-width, 1280px);
      margin: 0 auto;
      padding: 0 2rem;
    }

    .hero-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
    }

    h1 {
      font-size: 2.5rem;
      line-height: 1.2;
      color: var(--color-text);
      margin-bottom: 1rem;
    }

    .subtitle {
      font-size: 1.2rem;
      color: var(--color-text-secondary);
      margin-bottom: 2rem;
      line-height: 1.6;
    }

    .stats {
      display: flex;
      gap: 2rem;
      margin-bottom: 2rem;
    }

    .stat {
      text-align: center;
    }

    .stat-value {
      font-size: 2rem;
      font-weight: 700;
      color: var(--color-primary);
    }

    .stat-label {
      font-size: 0.85rem;
      color: var(--color-text-secondary);
    }

    .hero-image {
      background: linear-gradient(135deg, #93c5fd 0%, #60a5fa 100%);
      border-radius: 20px;
      height: 400px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 6rem;
    }

    /* Секция со странами/городами */
    .geo-section {
      padding: 4rem 0;
      background: var(--color-bg-secondary);
    }

    .geo-section h2 {
      font-size: 1.75rem;
      margin-bottom: 2rem;
      color: var(--color-text);
    }

    .geo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 1rem;
    }

    .geo-card {
      background: white;
      padding: 1.25rem;
      border-radius: 10px;
      text-decoration: none;
      color: var(--color-text);
      transition: all 0.2s;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
    }

    .geo-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }

    .geo-card.has-page {
      border-left: 3px solid var(--color-primary);
    }

    .geo-card.no-page {
      color: var(--color-text-secondary);
      cursor: default;
    }

    .geo-icon {
      font-size: 1.5rem;
    }

    .geo-name {
      font-weight: 500;
    }

    /* Секция маршрутов */
    .routes-section {
      padding: 4rem 0;
      background: white;
    }

    .routes-section h2 {
      font-size: 1.75rem;
      margin-bottom: 2rem;
    }

    .routes-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .route-card {
      background: var(--color-bg-secondary);
      padding: 1.5rem;
      border-radius: 12px;
      text-decoration: none;
      color: var(--color-text);
      transition: all 0.2s;
    }

    .route-card:hover {
      background: #e0f2fe;
    }

    .route-title {
      font-weight: 600;
      font-size: 1.1rem;
      margin-bottom: 0.5rem;
    }

    .route-meta {
      font-size: 0.9rem;
      color: var(--color-text-secondary);
    }

    /* Важное предупреждение */
    .warning-banner {
      background: #fffbeb;
      border: 1px solid #fcd34d;
      color: #92400e;
      padding: 1.5rem 2rem;
      text-align: center;
      margin: 0;
    }

    @media (max-width: 900px) {
      .hero-content {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      h1 {
        font-size: 1.75rem;
      }

      .hero-image {
        height: 250px;
        font-size: 4rem;
      }

      .stats {
        flex-wrap: wrap;
        gap: 1rem;
      }
    }
  `;W([m({type:String})],C.prototype,"lang",2);W([m({type:String})],C.prototype,"regionSlug",2);W([m({type:String})],C.prototype,"countrySlug",2);W([m({type:String})],C.prototype,"citySlug",2);C=W([b("region-page")],C);var gr=Object.defineProperty,hr=Object.getOwnPropertyDescriptor,ie=(t,e,r,a)=>{for(var n=a>1?void 0:a?hr(e,r):e,i=t.length-1,o;i>=0;i--)(o=t[i])&&(n=(a?o(e,r,n):o(n))||n);return a&&n&&gr(e,r,n),n};let L=class extends v{constructor(){super(...arguments),this.currentPath="/",this.showHeader=!0,this.currentLang="ru"}firstUpdated(){this.initRouter()}initRouter(){var a;const t=(a=this.shadowRoot)==null?void 0:a.getElementById("outlet");if(!t)return;const e=new P(t),r=this;e.setRoutes([{path:"/",component:"language-hub",action:()=>{r.showHeader=!1,r.handleRouteChange("/")}},{path:"/ru",redirect:"/ru/"},{path:"/ru/",component:"home-page",action:()=>{r.setLang("ru"),r.showHeader=!0,r.handleRouteChange("/ru/")}},{path:"/ru/mezhdunarodnye-perevozki-gruzov/(.*)?",component:"b2b-page",action:n=>{r.setLang("ru"),r.showHeader=!0,r.handleRouteChange(n.pathname),setTimeout(()=>{var o;const i=(o=r.shadowRoot)==null?void 0:o.querySelector("b2b-page");if(i){i.lang="ru";const c=n.params[0];i.serviceSlug=typeof c=="string"?c:""}},0)}},{path:"/ru/dostavka-avto/(.*)?",component:"region-page",action:n=>{r.setLang("ru"),r.handleRouteChange(n.pathname);const i=n.params[0];r.setRegionPageParams("ru","","","",typeof i=="string"?i:"")}},{path:"/ru/:region/",component:"region-page",action:n=>{r.setLang("ru"),r.handleRouteChange(n.pathname);const i=n.params.region;r.setRegionPageParams("ru",typeof i=="string"?i:"","","")}},{path:"/ru/:region/:country/",component:"region-page",action:n=>{r.setLang("ru"),r.handleRouteChange(n.pathname);const i=n.params.region,o=n.params.country;r.setRegionPageParams("ru",typeof i=="string"?i:"",typeof o=="string"?o:"","")}},{path:"/ru/:region/:country/:city/",component:"region-page",action:n=>{r.setLang("ru"),r.handleRouteChange(n.pathname);const i=n.params.region,o=n.params.country,c=n.params.city;r.setRegionPageParams("ru",typeof i=="string"?i:"",typeof o=="string"?o:"",typeof c=="string"?c:"")}},{path:"/en",redirect:"/en/"},{path:"/en/",component:"home-page",action:()=>{r.setLang("en"),r.showHeader=!0,r.handleRouteChange("/en/")}},{path:"/en/international-cargo/(.*)?",component:"b2b-page",action:n=>{r.setLang("en"),r.showHeader=!0,r.handleRouteChange(n.pathname)}},{path:"/en/:region/",component:"region-page",action:n=>{r.setLang("en"),r.handleRouteChange(n.pathname);const i=n.params.region;r.setRegionPageParams("en",typeof i=="string"?i:"","","")}},{path:"/en/:region/:country/",component:"region-page",action:n=>{r.setLang("en"),r.handleRouteChange(n.pathname);const i=n.params.region,o=n.params.country;r.setRegionPageParams("en",typeof i=="string"?i:"",typeof o=="string"?o:"","")}},{path:"/en/:region/:country/:city/",component:"region-page",action:n=>{r.setLang("en"),r.handleRouteChange(n.pathname);const i=n.params.region,o=n.params.country,c=n.params.city;r.setRegionPageParams("en",typeof i=="string"?i:"",typeof o=="string"?o:"",typeof c=="string"?c:"")}},{path:"/de",redirect:"/de/"},{path:"/de/",component:"home-page",action:()=>{r.setLang("de"),r.showHeader=!0,r.handleRouteChange("/de/")}},{path:"/de/internationale-fracht/(.*)?",component:"b2b-page",action:n=>{r.setLang("de"),r.showHeader=!0,r.handleRouteChange(n.pathname)}},{path:"/de/:region/",component:"region-page",action:n=>{r.setLang("de"),r.handleRouteChange(n.pathname);const i=n.params.region;r.setRegionPageParams("de",typeof i=="string"?i:"","","")}},{path:"/de/:region/:country/",component:"region-page",action:n=>{r.setLang("de"),r.handleRouteChange(n.pathname);const i=n.params.region,o=n.params.country;r.setRegionPageParams("de",typeof i=="string"?i:"",typeof o=="string"?o:"","")}},{path:"/de/:region/:country/:city/",component:"region-page",action:n=>{r.setLang("de"),r.handleRouteChange(n.pathname);const i=n.params.region,o=n.params.country,c=n.params.city;r.setRegionPageParams("de",typeof i=="string"?i:"",typeof o=="string"?o:"",typeof c=="string"?c:"")}},{path:"(.*)",component:"home-page",action:()=>{r.showHeader=!0,r.handleRouteChange(window.location.pathname)}}])}setLang(t){this.currentLang=t,document.documentElement.lang=t}setRegionPageParams(t,e,r,a,n){this.showHeader=!0,setTimeout(()=>{var o;const i=(o=this.shadowRoot)==null?void 0:o.querySelector("region-page");i&&(i.lang=t,i.regionSlug=e,i.countrySlug=r,i.citySlug=a)},0)}handleRouteChange(t){this.currentPath=t,this.currentLang=Ie(this.currentPath),this.currentPath==="/"?this.setAttribute("hide-chrome",""):this.removeAttribute("hide-chrome"),this.updateHreflangTags()}updateHreflangTags(){document.querySelectorAll("link[hreflang]").forEach(a=>a.remove());const t=this.currentPath.replace(/^\/(ru|en|de)/,""),e=document.head,r=document.createElement("link");r.rel="alternate",r.hreflang="x-default",r.href=window.location.origin+"/",e.appendChild(r),["ru","en","de"].forEach(a=>{const n=document.createElement("link");n.rel="alternate",n.hreflang=a,n.href=window.location.origin+"/"+a+t,e.appendChild(n)})}updated(t){super.updated(t),t.has("showHeader")&&(this.showHeader?this.removeAttribute("hide-chrome"):this.setAttribute("hide-chrome",""))}render(){return g`
      <app-header .lang=${this.currentLang}></app-header>
      <main id="outlet"></main>
      <app-footer></app-footer>
    `}};L.styles=f`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    main {
      flex: 1;
    }
    
    /* Скрываем хедер и футер на языковом хабе */
    :host([hide-chrome]) app-header,
    :host([hide-chrome]) app-footer {
      display: none;
    }
  `;ie([U()],L.prototype,"currentPath",2);ie([U()],L.prototype,"showHeader",2);ie([U()],L.prototype,"currentLang",2);L=ie([b("app-public")],L);document.querySelector("#app").innerHTML="<app-public></app-public>";

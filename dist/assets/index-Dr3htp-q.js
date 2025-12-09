(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function t(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=t(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const X=globalThis,Ae=X.ShadowRoot&&(X.ShadyCSS===void 0||X.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,xe=Symbol(),Le=new WeakMap;let st=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==xe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(Ae&&e===void 0){const n=t!==void 0&&t.length===1;n&&(e=Le.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&Le.set(t,e))}return e}toString(){return this.cssText}};const St=r=>new st(typeof r=="string"?r:r+"",void 0,xe),b=(r,...e)=>{const t=r.length===1?r[0]:e.reduce(((n,i,o)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[o+1]),r[0]);return new st(t,r,xe)},Ct=(r,e)=>{if(Ae)r.adoptedStyleSheets=e.map((t=>t instanceof CSSStyleSheet?t:t.styleSheet));else for(const t of e){const n=document.createElement("style"),i=X.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=t.cssText,r.appendChild(n)}},Ne=Ae?r=>r:r=>r instanceof CSSStyleSheet?(e=>{let t="";for(const n of e.cssRules)t+=n.cssText;return St(t)})(r):r;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Ut,defineProperty:Tt,getOwnPropertyDescriptor:Mt,getOwnPropertyNames:Lt,getOwnPropertySymbols:Nt,getPrototypeOf:Ht}=Object,x=globalThis,He=x.trustedTypes,It=He?He.emptyScript:"",ce=x.reactiveElementPolyfillSupport,j=(r,e)=>r,ee={toAttribute(r,e){switch(e){case Boolean:r=r?It:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,e){let t=r;switch(e){case Boolean:t=r!==null;break;case Number:t=r===null?null:Number(r);break;case Object:case Array:try{t=JSON.parse(r)}catch{t=null}}return t}},Pe=(r,e)=>!Ut(r,e),Ie={attribute:!0,type:String,converter:ee,reflect:!1,useDefault:!1,hasChanged:Pe};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),x.litPropertyMetadata??(x.litPropertyMetadata=new WeakMap);let T=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Ie){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const n=Symbol(),i=this.getPropertyDescriptor(e,n,t);i!==void 0&&Tt(this.prototype,e,i)}}static getPropertyDescriptor(e,t,n){const{get:i,set:o}=Mt(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:i,set(s){const c=i==null?void 0:i.call(this);o==null||o.call(this,s),this.requestUpdate(e,c,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Ie}static _$Ei(){if(this.hasOwnProperty(j("elementProperties")))return;const e=Ht(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(j("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(j("properties"))){const t=this.properties,n=[...Lt(t),...Nt(t)];for(const i of n)this.createProperty(i,t[i])}const e=this[Symbol.metadata];if(e!==null){const t=litPropertyMetadata.get(e);if(t!==void 0)for(const[n,i]of t)this.elementProperties.set(n,i)}this._$Eh=new Map;for(const[t,n]of this.elementProperties){const i=this._$Eu(t,n);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const n=new Set(e.flat(1/0).reverse());for(const i of n)t.unshift(Ne(i))}else e!==void 0&&t.push(Ne(e));return t}static _$Eu(e,t){const n=t.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var e;this._$ES=new Promise((t=>this.enableUpdating=t)),this._$AL=new Map,this._$E_(),this.requestUpdate(),(e=this.constructor.l)==null||e.forEach((t=>t(this)))}addController(e){var t;(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&((t=e.hostConnected)==null||t.call(e))}removeController(e){var t;(t=this._$EO)==null||t.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ct(e,this.constructor.elementStyles),e}connectedCallback(){var e;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(e=this._$EO)==null||e.forEach((t=>{var n;return(n=t.hostConnected)==null?void 0:n.call(t)}))}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$EO)==null||e.forEach((t=>{var n;return(n=t.hostDisconnected)==null?void 0:n.call(t)}))}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){var o;const n=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,n);if(i!==void 0&&n.reflect===!0){const s=(((o=n.converter)==null?void 0:o.toAttribute)!==void 0?n.converter:ee).toAttribute(t,n.type);this._$Em=e,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(e,t){var o,s;const n=this.constructor,i=n._$Eh.get(e);if(i!==void 0&&this._$Em!==i){const c=n.getPropertyOptions(i),a=typeof c.converter=="function"?{fromAttribute:c.converter}:((o=c.converter)==null?void 0:o.fromAttribute)!==void 0?c.converter:ee;this._$Em=i;const l=a.fromAttribute(t,c.type);this[i]=l??((s=this._$Ej)==null?void 0:s.get(i))??l,this._$Em=null}}requestUpdate(e,t,n){var i;if(e!==void 0){const o=this.constructor,s=this[e];if(n??(n=o.getPropertyOptions(e)),!((n.hasChanged??Pe)(s,t)||n.useDefault&&n.reflect&&s===((i=this._$Ej)==null?void 0:i.get(e))&&!this.hasAttribute(o._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:i,wrapped:o},s){n&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,s??t??this[e]),o!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var n;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[o,s]of this._$Ep)this[o]=s;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[o,s]of i){const{wrapped:c}=s,a=this[o];c!==!0||this._$AL.has(o)||a===void 0||this.C(o,void 0,s,a)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),(n=this._$EO)==null||n.forEach((i=>{var o;return(o=i.hostUpdate)==null?void 0:o.call(i)})),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){var t;(t=this._$EO)==null||t.forEach((n=>{var i;return(i=n.hostUpdated)==null?void 0:i.call(n)})),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach((t=>this._$ET(t,this[t])))),this._$EM()}updated(e){}firstUpdated(e){}};T.elementStyles=[],T.shadowRootOptions={mode:"open"},T[j("elementProperties")]=new Map,T[j("finalized")]=new Map,ce==null||ce({ReactiveElement:T}),(x.reactiveElementVersions??(x.reactiveElementVersions=[])).push("2.1.1");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const D=globalThis,te=D.trustedTypes,je=te?te.createPolicy("lit-html",{createHTML:r=>r}):void 0,at="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,lt="?"+E,jt=`<${lt}>`,C=document,B=()=>C.createComment(""),z=r=>r===null||typeof r!="object"&&typeof r!="function",Oe=Array.isArray,Dt=r=>Oe(r)||typeof(r==null?void 0:r[Symbol.iterator])=="function",de=`[ 	
\f\r]`,I=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,De=/-->/g,ke=/>/g,O=RegExp(`>|${de}(?:([^\\s"'>=/]+)(${de}*=${de}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Be=/'/g,ze=/"/g,ct=/^(?:script|style|textarea|title)$/i,kt=r=>(e,...t)=>({_$litType$:r,strings:e,values:t}),y=kt(1),L=Symbol.for("lit-noChange"),f=Symbol.for("lit-nothing"),Fe=new WeakMap,R=C.createTreeWalker(C,129);function dt(r,e){if(!Oe(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return je!==void 0?je.createHTML(e):e}const Bt=(r,e)=>{const t=r.length-1,n=[];let i,o=e===2?"<svg>":e===3?"<math>":"",s=I;for(let c=0;c<t;c++){const a=r[c];let l,d,h=-1,u=0;for(;u<a.length&&(s.lastIndex=u,d=s.exec(a),d!==null);)u=s.lastIndex,s===I?d[1]==="!--"?s=De:d[1]!==void 0?s=ke:d[2]!==void 0?(ct.test(d[2])&&(i=RegExp("</"+d[2],"g")),s=O):d[3]!==void 0&&(s=O):s===O?d[0]===">"?(s=i??I,h=-1):d[1]===void 0?h=-2:(h=s.lastIndex-d[2].length,l=d[1],s=d[3]===void 0?O:d[3]==='"'?ze:Be):s===ze||s===Be?s=O:s===De||s===ke?s=I:(s=O,i=void 0);const p=s===O&&r[c+1].startsWith("/>")?" ":"";o+=s===I?a+jt:h>=0?(n.push(l),a.slice(0,h)+at+a.slice(h)+E+p):a+E+(h===-2?c:p)}return[dt(r,o+(r[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]};class F{constructor({strings:e,_$litType$:t},n){let i;this.parts=[];let o=0,s=0;const c=e.length-1,a=this.parts,[l,d]=Bt(e,t);if(this.el=F.createElement(l,n),R.currentNode=this.el.content,t===2||t===3){const h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=R.nextNode())!==null&&a.length<c;){if(i.nodeType===1){if(i.hasAttributes())for(const h of i.getAttributeNames())if(h.endsWith(at)){const u=d[s++],p=i.getAttribute(h).split(E),P=/([.?@])?(.*)/.exec(u);a.push({type:1,index:o,name:P[2],strings:p,ctor:P[1]==="."?Ft:P[1]==="?"?Vt:P[1]==="@"?qt:se}),i.removeAttribute(h)}else h.startsWith(E)&&(a.push({type:6,index:o}),i.removeAttribute(h));if(ct.test(i.tagName)){const h=i.textContent.split(E),u=h.length-1;if(u>0){i.textContent=te?te.emptyScript:"";for(let p=0;p<u;p++)i.append(h[p],B()),R.nextNode(),a.push({type:2,index:++o});i.append(h[u],B())}}}else if(i.nodeType===8)if(i.data===lt)a.push({type:2,index:o});else{let h=-1;for(;(h=i.data.indexOf(E,h+1))!==-1;)a.push({type:7,index:o}),h+=E.length-1}o++}}static createElement(e,t){const n=C.createElement("template");return n.innerHTML=e,n}}function N(r,e,t=r,n){var s,c;if(e===L)return e;let i=n!==void 0?(s=t._$Co)==null?void 0:s[n]:t._$Cl;const o=z(e)?void 0:e._$litDirective$;return(i==null?void 0:i.constructor)!==o&&((c=i==null?void 0:i._$AO)==null||c.call(i,!1),o===void 0?i=void 0:(i=new o(r),i._$AT(r,t,n)),n!==void 0?(t._$Co??(t._$Co=[]))[n]=i:t._$Cl=i),i!==void 0&&(e=N(r,i._$AS(r,e.values),i,n)),e}class zt{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:n}=this._$AD,i=((e==null?void 0:e.creationScope)??C).importNode(t,!0);R.currentNode=i;let o=R.nextNode(),s=0,c=0,a=n[0];for(;a!==void 0;){if(s===a.index){let l;a.type===2?l=new K(o,o.nextSibling,this,e):a.type===1?l=new a.ctor(o,a.name,a.strings,this,e):a.type===6&&(l=new Wt(o,this,e)),this._$AV.push(l),a=n[++c]}s!==(a==null?void 0:a.index)&&(o=R.nextNode(),s++)}return R.currentNode=C,i}p(e){let t=0;for(const n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}}class K{get _$AU(){var e;return((e=this._$AM)==null?void 0:e._$AU)??this._$Cv}constructor(e,t,n,i){this.type=2,this._$AH=f,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=i,this._$Cv=(i==null?void 0:i.isConnected)??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return t!==void 0&&(e==null?void 0:e.nodeType)===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=N(this,e,t),z(e)?e===f||e==null||e===""?(this._$AH!==f&&this._$AR(),this._$AH=f):e!==this._$AH&&e!==L&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Dt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==f&&z(this._$AH)?this._$AA.nextSibling.data=e:this.T(C.createTextNode(e)),this._$AH=e}$(e){var o;const{values:t,_$litType$:n}=e,i=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=F.createElement(dt(n.h,n.h[0]),this.options)),n);if(((o=this._$AH)==null?void 0:o._$AD)===i)this._$AH.p(t);else{const s=new zt(i,this),c=s.u(this.options);s.p(t),this.T(c),this._$AH=s}}_$AC(e){let t=Fe.get(e.strings);return t===void 0&&Fe.set(e.strings,t=new F(e)),t}k(e){Oe(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let n,i=0;for(const o of e)i===t.length?t.push(n=new K(this.O(B()),this.O(B()),this,this.options)):n=t[i],n._$AI(o),i++;i<t.length&&(this._$AR(n&&n._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){var n;for((n=this._$AP)==null?void 0:n.call(this,!1,!0,t);e!==this._$AB;){const i=e.nextSibling;e.remove(),e=i}}setConnected(e){var t;this._$AM===void 0&&(this._$Cv=e,(t=this._$AP)==null||t.call(this,e))}}class se{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,i,o){this.type=1,this._$AH=f,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=o,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=f}_$AI(e,t=this,n,i){const o=this.strings;let s=!1;if(o===void 0)e=N(this,e,t,0),s=!z(e)||e!==this._$AH&&e!==L,s&&(this._$AH=e);else{const c=e;let a,l;for(e=o[0],a=0;a<o.length-1;a++)l=N(this,c[n+a],t,a),l===L&&(l=this._$AH[a]),s||(s=!z(l)||l!==this._$AH[a]),l===f?e=f:e!==f&&(e+=(l??"")+o[a+1]),this._$AH[a]=l}s&&!i&&this.j(e)}j(e){e===f?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class Ft extends se{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===f?void 0:e}}class Vt extends se{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==f)}}class qt extends se{constructor(e,t,n,i,o){super(e,t,n,i,o),this.type=5}_$AI(e,t=this){if((e=N(this,e,t,0)??f)===L)return;const n=this._$AH,i=e===f&&n!==f||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,o=e!==f&&(n===f||i);i&&this.element.removeEventListener(this.name,this,n),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var t;typeof this._$AH=="function"?this._$AH.call(((t=this.options)==null?void 0:t.host)??this.element,e):this._$AH.handleEvent(e)}}class Wt{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){N(this,e)}}const he=D.litHtmlPolyfillSupport;he==null||he(F,K),(D.litHtmlVersions??(D.litHtmlVersions=[])).push("3.3.1");const Kt=(r,e,t)=>{const n=(t==null?void 0:t.renderBefore)??e;let i=n._$litPart$;if(i===void 0){const o=(t==null?void 0:t.renderBefore)??null;n._$litPart$=i=new K(e.insertBefore(B(),o),o,void 0,t??{})}return i._$AI(r),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const S=globalThis;class g extends T{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t;const e=super.createRenderRoot();return(t=this.renderOptions).renderBefore??(t.renderBefore=e.firstChild),e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Kt(t,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)==null||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)==null||e.setConnected(!1)}render(){return L}}var ot;g._$litElement$=!0,g.finalized=!0,(ot=S.litElementHydrateSupport)==null||ot.call(S,{LitElement:g});const ue=S.litElementPolyfillSupport;ue==null||ue({LitElement:g});(S.litElementVersions??(S.litElementVersions=[])).push("4.2.1");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const $=r=>(e,t)=>{t!==void 0?t.addInitializer((()=>{customElements.define(r,e)})):customElements.define(r,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Gt={attribute:!0,type:String,converter:ee,reflect:!1,hasChanged:Pe},Jt=(r=Gt,e,t)=>{const{kind:n,metadata:i}=t;let o=globalThis.litPropertyMetadata.get(i);if(o===void 0&&globalThis.litPropertyMetadata.set(i,o=new Map),n==="setter"&&((r=Object.create(r)).wrapped=!0),o.set(t.name,r),n==="accessor"){const{name:s}=t;return{set(c){const a=e.get.call(this);e.set.call(this,c),this.requestUpdate(s,a,r)},init(c){return c!==void 0&&this.C(s,void 0,r,c),c}}}if(n==="setter"){const{name:s}=t;return function(c){const a=this[s];e.call(this,c),this.requestUpdate(s,a,r)}}throw Error("Unsupported decorator location: "+n)};function ae(r){return(e,t)=>typeof t=="object"?Jt(r,e,t):((n,i,o)=>{const s=i.hasOwnProperty(o);return i.constructor.createProperty(o,n),s?Object.getOwnPropertyDescriptor(i,o):void 0})(r,e,t)}function re(r){return r=r||[],Array.isArray(r)?r:[r]}function v(r){return`[Vaadin.Router] ${r}`}function Xt(r){if(typeof r!="object")return String(r);const e=Object.prototype.toString.call(r).match(/ (.*)\]$/)[1];return e==="Object"||e==="Array"?`${e} ${JSON.stringify(r)}`:e}const ne="module",ie="nomodule",fe=[ne,ie];function Ve(r){if(!r.match(/.+\.[m]?js$/))throw new Error(v(`Unsupported type for bundle "${r}": .js or .mjs expected.`))}function ht(r){if(!r||!_(r.path))throw new Error(v('Expected route config to be an object with a "path" string property, or an array of such objects'));const e=r.bundle,t=["component","redirect","bundle"];if(!U(r.action)&&!Array.isArray(r.children)&&!U(r.children)&&!oe(e)&&!t.some(n=>_(r[n])))throw new Error(v(`Expected route config "${r.path}" to include either "${t.join('", "')}" or "action" function but none found.`));if(e)if(_(e))Ve(e);else if(fe.some(n=>n in e))fe.forEach(n=>n in e&&Ve(e[n]));else throw new Error(v('Expected route bundle to include either "'+ie+'" or "'+ne+'" keys, or both'));r.redirect&&["bundle","component"].forEach(n=>{n in r&&console.warn(v(`Route config "${r.path}" has both "redirect" and "${n}" properties, and "redirect" will always override the latter. Did you mean to only use "${n}"?`))})}function qe(r){re(r).forEach(e=>ht(e))}function We(r,e){let t=document.head.querySelector('script[src="'+r+'"][async]');return t||(t=document.createElement("script"),t.setAttribute("src",r),e===ne?t.setAttribute("type",ne):e===ie&&t.setAttribute(ie,""),t.async=!0),new Promise((n,i)=>{t.onreadystatechange=t.onload=o=>{t.__dynamicImportLoaded=!0,n(o)},t.onerror=o=>{t.parentNode&&t.parentNode.removeChild(t),i(o)},t.parentNode===null?document.head.appendChild(t):t.__dynamicImportLoaded&&n()})}function Qt(r){return _(r)?We(r):Promise.race(fe.filter(e=>e in r).map(e=>We(r[e],e)))}function k(r,e){return!window.dispatchEvent(new CustomEvent(`vaadin-router-${r}`,{cancelable:r==="go",detail:e}))}function oe(r){return typeof r=="object"&&!!r}function U(r){return typeof r=="function"}function _(r){return typeof r=="string"}function ut(r){const e=new Error(v(`Page not found (${r.pathname})`));return e.context=r,e.code=404,e}const M=new class{};function Yt(r){const e=r.port,t=r.protocol,o=t==="http:"&&e==="80"||t==="https:"&&e==="443"?r.hostname:r.host;return`${t}//${o}`}function Ke(r){if(r.defaultPrevented||r.button!==0||r.shiftKey||r.ctrlKey||r.altKey||r.metaKey)return;let e=r.target;const t=r.composedPath?r.composedPath():r.path||[];for(let c=0;c<t.length;c++){const a=t[c];if(a.nodeName&&a.nodeName.toLowerCase()==="a"){e=a;break}}for(;e&&e.nodeName.toLowerCase()!=="a";)e=e.parentNode;if(!e||e.nodeName.toLowerCase()!=="a"||e.target&&e.target.toLowerCase()!=="_self"||e.hasAttribute("download")||e.hasAttribute("router-ignore")||e.pathname===window.location.pathname&&e.hash!==""||(e.origin||Yt(e))!==window.location.origin)return;const{pathname:i,search:o,hash:s}=e;k("go",{pathname:i,search:o,hash:s})&&(r.preventDefault(),r&&r.type==="click"&&window.scrollTo(0,0))}const Zt={activate(){window.document.addEventListener("click",Ke)},inactivate(){window.document.removeEventListener("click",Ke)}},er=/Trident/.test(navigator.userAgent);er&&!U(window.PopStateEvent)&&(window.PopStateEvent=function(r,e){e=e||{};var t=document.createEvent("Event");return t.initEvent(r,!!e.bubbles,!!e.cancelable),t.state=e.state||null,t},window.PopStateEvent.prototype=window.Event.prototype);function Ge(r){if(r.state==="vaadin-router-ignore")return;const{pathname:e,search:t,hash:n}=window.location;k("go",{pathname:e,search:t,hash:n})}const tr={activate(){window.addEventListener("popstate",Ge)},inactivate(){window.removeEventListener("popstate",Ge)}};var H=vt,rr=Re,nr=ar,ir=gt,or=_t,pt="/",ft="./",sr=new RegExp(["(\\\\.)","(?:\\:(\\w+)(?:\\(((?:\\\\.|[^\\\\()])+)\\))?|\\(((?:\\\\.|[^\\\\()])+)\\))([+*?])?"].join("|"),"g");function Re(r,e){for(var t=[],n=0,i=0,o="",s=e&&e.delimiter||pt,c=e&&e.delimiters||ft,a=!1,l;(l=sr.exec(r))!==null;){var d=l[0],h=l[1],u=l.index;if(o+=r.slice(i,u),i=u+d.length,h){o+=h[1],a=!0;continue}var p="",P=r[i],Et=l[2],At=l[3],xt=l[4],G=l[5];if(!a&&o.length){var le=o.length-1;c.indexOf(o[le])>-1&&(p=o[le],o=o.slice(0,le))}o&&(t.push(o),o="",a=!1);var Pt=p!==""&&P!==void 0&&P!==p,Ot=G==="+"||G==="*",Rt=G==="?"||G==="*",Te=p||s,Me=At||xt;t.push({name:Et||n++,prefix:p,delimiter:Te,optional:Rt,repeat:Ot,partial:Pt,pattern:Me?lr(Me):"[^"+w(Te)+"]+?"})}return(o||i<r.length)&&t.push(o+r.substr(i)),t}function ar(r,e){return gt(Re(r,e))}function gt(r){for(var e=new Array(r.length),t=0;t<r.length;t++)typeof r[t]=="object"&&(e[t]=new RegExp("^(?:"+r[t].pattern+")$"));return function(n,i){for(var o="",s=i&&i.encode||encodeURIComponent,c=0;c<r.length;c++){var a=r[c];if(typeof a=="string"){o+=a;continue}var l=n?n[a.name]:void 0,d;if(Array.isArray(l)){if(!a.repeat)throw new TypeError('Expected "'+a.name+'" to not repeat, but got array');if(l.length===0){if(a.optional)continue;throw new TypeError('Expected "'+a.name+'" to not be empty')}for(var h=0;h<l.length;h++){if(d=s(l[h],a),!e[c].test(d))throw new TypeError('Expected all "'+a.name+'" to match "'+a.pattern+'"');o+=(h===0?a.prefix:a.delimiter)+d}continue}if(typeof l=="string"||typeof l=="number"||typeof l=="boolean"){if(d=s(String(l),a),!e[c].test(d))throw new TypeError('Expected "'+a.name+'" to match "'+a.pattern+'", but got "'+d+'"');o+=a.prefix+d;continue}if(a.optional){a.partial&&(o+=a.prefix);continue}throw new TypeError('Expected "'+a.name+'" to be '+(a.repeat?"an array":"a string"))}return o}}function w(r){return r.replace(/([.+*?=^!:${}()[\]|/\\])/g,"\\$1")}function lr(r){return r.replace(/([=!:$/()])/g,"\\$1")}function mt(r){return r&&r.sensitive?"":"i"}function cr(r,e){if(!e)return r;var t=r.source.match(/\((?!\?)/g);if(t)for(var n=0;n<t.length;n++)e.push({name:n,prefix:null,delimiter:null,optional:!1,repeat:!1,partial:!1,pattern:null});return r}function dr(r,e,t){for(var n=[],i=0;i<r.length;i++)n.push(vt(r[i],e,t).source);return new RegExp("(?:"+n.join("|")+")",mt(t))}function hr(r,e,t){return _t(Re(r,t),e,t)}function _t(r,e,t){t=t||{};for(var n=t.strict,i=t.start!==!1,o=t.end!==!1,s=w(t.delimiter||pt),c=t.delimiters||ft,a=[].concat(t.endsWith||[]).map(w).concat("$").join("|"),l=i?"^":"",d=r.length===0,h=0;h<r.length;h++){var u=r[h];if(typeof u=="string")l+=w(u),d=h===r.length-1&&c.indexOf(u[u.length-1])>-1;else{var p=u.repeat?"(?:"+u.pattern+")(?:"+w(u.delimiter)+"(?:"+u.pattern+"))*":u.pattern;e&&e.push(u),u.optional?u.partial?l+=w(u.prefix)+"("+p+")?":l+="(?:"+w(u.prefix)+"("+p+"))?":l+=w(u.prefix)+"("+p+")"}}return o?(n||(l+="(?:"+s+")?"),l+=a==="$"?"$":"(?="+a+")"):(n||(l+="(?:"+s+"(?="+a+"))?"),d||(l+="(?="+s+"|"+a+")")),new RegExp(l,mt(t))}function vt(r,e,t){return r instanceof RegExp?cr(r,e):Array.isArray(r)?dr(r,e,t):hr(r,e,t)}H.parse=rr;H.compile=nr;H.tokensToFunction=ir;H.tokensToRegExp=or;const{hasOwnProperty:ur}=Object.prototype,ge=new Map;ge.set("|false",{keys:[],pattern:/(?:)/});function Je(r){try{return decodeURIComponent(r)}catch{return r}}function pr(r,e,t,n,i){t=!!t;const o=`${r}|${t}`;let s=ge.get(o);if(!s){const l=[];s={keys:l,pattern:H(r,l,{end:t,strict:r===""})},ge.set(o,s)}const c=s.pattern.exec(e);if(!c)return null;const a=Object.assign({},i);for(let l=1;l<c.length;l++){const d=s.keys[l-1],h=d.name,u=c[l];(u!==void 0||!ur.call(a,h))&&(d.repeat?a[h]=u?u.split(d.delimiter).map(Je):[]:a[h]=u&&Je(u))}return{path:c[0],keys:(n||[]).concat(s.keys),params:a}}function yt(r,e,t,n,i){let o,s,c=0,a=r.path||"";return a.charAt(0)==="/"&&(t&&(a=a.substr(1)),t=!0),{next(l){if(r===l)return{done:!0};const d=r.__children=r.__children||r.children;if(!o&&(o=pr(a,e,!d,n,i),o))return{done:!1,value:{route:r,keys:o.keys,params:o.params,path:o.path}};if(o&&d)for(;c<d.length;){if(!s){const u=d[c];u.parent=r;let p=o.path.length;p>0&&e.charAt(p)==="/"&&(p+=1),s=yt(u,e.substr(p),t,o.keys,o.params)}const h=s.next(l);if(!h.done)return{done:!1,value:h.value};s=null,c++}return{done:!0}}}}function fr(r){if(U(r.route.action))return r.route.action(r)}function gr(r,e){let t=e;for(;t;)if(t=t.parent,t===r)return!0;return!1}function mr(r){let e=`Path '${r.pathname}' is not properly resolved due to an error.`;const t=(r.route||{}).path;return t&&(e+=` Resolution had failed on route: '${t}'`),e}function _r(r,e){const{route:t,path:n}=e;if(t&&!t.__synthetic){const i={path:n,route:t};if(!r.chain)r.chain=[];else if(t.parent){let o=r.chain.length;for(;o--&&r.chain[o].route&&r.chain[o].route!==t.parent;)r.chain.pop()}r.chain.push(i)}}class V{constructor(e,t={}){if(Object(e)!==e)throw new TypeError("Invalid routes");this.baseUrl=t.baseUrl||"",this.errorHandler=t.errorHandler,this.resolveRoute=t.resolveRoute||fr,this.context=Object.assign({resolver:this},t.context),this.root=Array.isArray(e)?{path:"",__children:e,parent:null,__synthetic:!0}:e,this.root.parent=null}getRoutes(){return[...this.root.__children]}setRoutes(e){qe(e);const t=[...re(e)];this.root.__children=t}addRoutes(e){return qe(e),this.root.__children.push(...re(e)),this.getRoutes()}removeRoutes(){this.setRoutes([])}resolve(e){const t=Object.assign({},this.context,_(e)?{pathname:e}:e),n=yt(this.root,this.__normalizePathname(t.pathname),this.baseUrl),i=this.resolveRoute;let o=null,s=null,c=t;function a(l,d=o.value.route,h){const u=h===null&&o.value.route;return o=s||n.next(u),s=null,!l&&(o.done||!gr(d,o.value.route))?(s=o,Promise.resolve(M)):o.done?Promise.reject(ut(t)):(c=Object.assign(c?{chain:c.chain?c.chain.slice(0):[]}:{},t,o.value),_r(c,o.value),Promise.resolve(i(c)).then(p=>p!=null&&p!==M?(c.result=p.result||p,c):a(l,d,p)))}return t.next=a,Promise.resolve().then(()=>a(!0,this.root)).catch(l=>{const d=mr(c);if(l?console.warn(d):l=new Error(d),l.context=l.context||c,l instanceof DOMException||(l.code=l.code||500),this.errorHandler)return c.result=this.errorHandler(l),c;throw l})}static __createUrl(e,t){return new URL(e,t)}get __effectiveBaseUrl(){return this.baseUrl?this.constructor.__createUrl(this.baseUrl,document.baseURI||document.URL).href.replace(/[^\/]*$/,""):""}__normalizePathname(e){if(!this.baseUrl)return e;const t=this.__effectiveBaseUrl,n=this.constructor.__createUrl(e,t).href;if(n.slice(0,t.length)===t)return n.slice(t.length)}}V.pathToRegexp=H;const{pathToRegexp:Xe}=V,Qe=new Map;function bt(r,e,t){const n=e.name||e.component;if(n&&(r.has(n)?r.get(n).push(e):r.set(n,[e])),Array.isArray(t))for(let i=0;i<t.length;i++){const o=t[i];o.parent=e,bt(r,o,o.__children||o.children)}}function Ye(r,e){const t=r.get(e);if(t&&t.length>1)throw new Error(`Duplicate route with name "${e}". Try seting unique 'name' route properties.`);return t&&t[0]}function Ze(r){let e=r.path;return e=Array.isArray(e)?e[0]:e,e!==void 0?e:""}function vr(r,e={}){if(!(r instanceof V))throw new TypeError("An instance of Resolver is expected");const t=new Map;return(n,i)=>{let o=Ye(t,n);if(!o&&(t.clear(),bt(t,r.root,r.root.__children),o=Ye(t,n),!o))throw new Error(`Route "${n}" not found`);let s=Qe.get(o.fullPath);if(!s){let a=Ze(o),l=o.parent;for(;l;){const p=Ze(l);p&&(a=p.replace(/\/$/,"")+"/"+a.replace(/^\//,"")),l=l.parent}const d=Xe.parse(a),h=Xe.tokensToFunction(d),u=Object.create(null);for(let p=0;p<d.length;p++)_(d[p])||(u[d[p].name]=!0);s={toPath:h,keys:u},Qe.set(a,s),o.fullPath=a}let c=s.toPath(i,e)||"/";if(e.stringifyQueryParams&&i){const a={},l=Object.keys(i);for(let h=0;h<l.length;h++){const u=l[h];s.keys[u]||(a[u]=i[u])}const d=e.stringifyQueryParams(a);d&&(c+=d.charAt(0)==="?"?d:`?${d}`)}return c}}let et=[];function yr(r){et.forEach(e=>e.inactivate()),r.forEach(e=>e.activate()),et=r}const br=r=>{const e=getComputedStyle(r).getPropertyValue("animation-name");return e&&e!=="none"},$r=(r,e)=>{const t=()=>{r.removeEventListener("animationend",t),e()};r.addEventListener("animationend",t)};function tt(r,e){return r.classList.add(e),new Promise(t=>{if(br(r)){const n=r.getBoundingClientRect(),i=`height: ${n.bottom-n.top}px; width: ${n.right-n.left}px`;r.setAttribute("style",`position: absolute; ${i}`),$r(r,()=>{r.classList.remove(e),r.removeAttribute("style"),t()})}else r.classList.remove(e),t()})}const wr=256;function pe(r){return r!=null}function Er(r){const e=Object.assign({},r);return delete e.next,e}function m({pathname:r="",search:e="",hash:t="",chain:n=[],params:i={},redirectFrom:o,resolver:s},c){const a=n.map(l=>l.route);return{baseUrl:s&&s.baseUrl||"",pathname:r,search:e,hash:t,routes:a,route:c||a.length&&a[a.length-1]||null,params:i,redirectFrom:o,getUrl:(l={})=>Y(A.pathToRegexp.compile($t(a))(Object.assign({},i,l)),s)}}function rt(r,e){const t=Object.assign({},r.params);return{redirect:{pathname:e,from:r.pathname,params:t}}}function Ar(r,e){e.location=m(r);const t=r.chain.map(n=>n.route).indexOf(r.route);return r.chain[t].element=e,e}function Q(r,e,t){if(U(r))return r.apply(t,e)}function nt(r,e,t){return n=>{if(n&&(n.cancel||n.redirect))return n;if(t)return Q(t[r],e,t)}}function xr(r,e){if(!Array.isArray(r)&&!oe(r))throw new Error(v(`Incorrect "children" value for the route ${e.path}: expected array or object, but got ${r}`));e.__children=[];const t=re(r);for(let n=0;n<t.length;n++)ht(t[n]),e.__children.push(t[n])}function J(r){if(r&&r.length){const e=r[0].parentNode;for(let t=0;t<r.length;t++)e.removeChild(r[t])}}function Y(r,e){const t=e.__effectiveBaseUrl;return t?e.constructor.__createUrl(r.replace(/^\//,""),t).pathname:r}function $t(r){return r.map(e=>e.path).reduce((e,t)=>t.length?e.replace(/\/$/,"")+"/"+t.replace(/^\//,""):e,"")}class A extends V{constructor(e,t){const n=document.head.querySelector("base"),i=n&&n.getAttribute("href");super([],Object.assign({baseUrl:i&&V.__createUrl(i,document.URL).pathname.replace(/[^\/]*$/,"")},t)),this.resolveRoute=s=>this.__resolveRoute(s);const o=A.NavigationTrigger;A.setTriggers.apply(A,Object.keys(o).map(s=>o[s])),this.baseUrl,this.ready,this.ready=Promise.resolve(e),this.location,this.location=m({resolver:this}),this.__lastStartedRenderId=0,this.__navigationEventHandler=this.__onNavigationEvent.bind(this),this.setOutlet(e),this.subscribe(),this.__createdByRouter=new WeakMap,this.__addedByRouter=new WeakMap}__resolveRoute(e){const t=e.route;let n=Promise.resolve();U(t.children)&&(n=n.then(()=>t.children(Er(e))).then(o=>{!pe(o)&&!U(t.children)&&(o=t.children),xr(o,t)}));const i={redirect:o=>rt(e,o),component:o=>{const s=document.createElement(o);return this.__createdByRouter.set(s,!0),s}};return n.then(()=>{if(this.__isLatestRender(e))return Q(t.action,[e,i],t)}).then(o=>{if(pe(o)&&(o instanceof HTMLElement||o.redirect||o===M))return o;if(_(t.redirect))return i.redirect(t.redirect);if(t.bundle)return Qt(t.bundle).then(()=>{},()=>{throw new Error(v(`Bundle not found: ${t.bundle}. Check if the file name is correct`))})}).then(o=>{if(pe(o))return o;if(_(t.component))return i.component(t.component)})}setOutlet(e){e&&this.__ensureOutlet(e),this.__outlet=e}getOutlet(){return this.__outlet}setRoutes(e,t=!1){return this.__previousContext=void 0,this.__urlForName=void 0,super.setRoutes(e),t||this.__onNavigationEvent(),this.ready}render(e,t){const n=++this.__lastStartedRenderId,i=Object.assign({search:"",hash:""},_(e)?{pathname:e}:e,{__renderId:n});return this.ready=this.resolve(i).then(o=>this.__fullyResolveChain(o)).then(o=>{if(this.__isLatestRender(o)){const s=this.__previousContext;if(o===s)return this.__updateBrowserHistory(s,!0),this.location;if(this.location=m(o),t&&this.__updateBrowserHistory(o,n===1),k("location-changed",{router:this,location:this.location}),o.__skipAttach)return this.__copyUnchangedElements(o,s),this.__previousContext=o,this.location;this.__addAppearingContent(o,s);const c=this.__animateIfNeeded(o);return this.__runOnAfterEnterCallbacks(o),this.__runOnAfterLeaveCallbacks(o,s),c.then(()=>{if(this.__isLatestRender(o))return this.__removeDisappearingContent(),this.__previousContext=o,this.location})}}).catch(o=>{if(n===this.__lastStartedRenderId)throw t&&this.__updateBrowserHistory(i),J(this.__outlet&&this.__outlet.children),this.location=m(Object.assign(i,{resolver:this})),k("error",Object.assign({router:this,error:o},i)),o}),this.ready}__fullyResolveChain(e,t=e){return this.__findComponentContextAfterAllRedirects(t).then(n=>{const o=n!==t?n:e,c=Y($t(n.chain),n.resolver)===n.pathname,a=(l,d=l.route,h)=>l.next(void 0,d,h).then(u=>u===null||u===M?c?l:d.parent!==null?a(l,d.parent,u):u:u);return a(n).then(l=>{if(l===null||l===M)throw ut(o);return l&&l!==M&&l!==n?this.__fullyResolveChain(o,l):this.__amendWithOnBeforeCallbacks(n)})})}__findComponentContextAfterAllRedirects(e){const t=e.result;return t instanceof HTMLElement?(Ar(e,t),Promise.resolve(e)):t.redirect?this.__redirect(t.redirect,e.__redirectCount,e.__renderId).then(n=>this.__findComponentContextAfterAllRedirects(n)):t instanceof Error?Promise.reject(t):Promise.reject(new Error(v(`Invalid route resolution result for path "${e.pathname}". Expected redirect object or HTML element, but got: "${Xt(t)}". Double check the action return value for the route.`)))}__amendWithOnBeforeCallbacks(e){return this.__runOnBeforeCallbacks(e).then(t=>t===this.__previousContext||t===e?t:this.__fullyResolveChain(t))}__runOnBeforeCallbacks(e){const t=this.__previousContext||{},n=t.chain||[],i=e.chain;let o=Promise.resolve();const s=()=>({cancel:!0}),c=a=>rt(e,a);if(e.__divergedChainIndex=0,e.__skipAttach=!1,n.length){for(let a=0;a<Math.min(n.length,i.length)&&!(n[a].route!==i[a].route||n[a].path!==i[a].path&&n[a].element!==i[a].element||!this.__isReusableElement(n[a].element,i[a].element));a=++e.__divergedChainIndex);if(e.__skipAttach=i.length===n.length&&e.__divergedChainIndex==i.length&&this.__isReusableElement(e.result,t.result),e.__skipAttach){for(let a=i.length-1;a>=0;a--)o=this.__runOnBeforeLeaveCallbacks(o,e,{prevent:s},n[a]);for(let a=0;a<i.length;a++)o=this.__runOnBeforeEnterCallbacks(o,e,{prevent:s,redirect:c},i[a]),n[a].element.location=m(e,n[a].route)}else for(let a=n.length-1;a>=e.__divergedChainIndex;a--)o=this.__runOnBeforeLeaveCallbacks(o,e,{prevent:s},n[a])}if(!e.__skipAttach)for(let a=0;a<i.length;a++)a<e.__divergedChainIndex?a<n.length&&n[a].element&&(n[a].element.location=m(e,n[a].route)):(o=this.__runOnBeforeEnterCallbacks(o,e,{prevent:s,redirect:c},i[a]),i[a].element&&(i[a].element.location=m(e,i[a].route)));return o.then(a=>{if(a){if(a.cancel)return this.__previousContext.__renderId=e.__renderId,this.__previousContext;if(a.redirect)return this.__redirect(a.redirect,e.__redirectCount,e.__renderId)}return e})}__runOnBeforeLeaveCallbacks(e,t,n,i){const o=m(t);return e.then(s=>{if(this.__isLatestRender(t))return nt("onBeforeLeave",[o,n,this],i.element)(s)}).then(s=>{if(!(s||{}).redirect)return s})}__runOnBeforeEnterCallbacks(e,t,n,i){const o=m(t,i.route);return e.then(s=>{if(this.__isLatestRender(t))return nt("onBeforeEnter",[o,n,this],i.element)(s)})}__isReusableElement(e,t){return e&&t?this.__createdByRouter.get(e)&&this.__createdByRouter.get(t)?e.localName===t.localName:e===t:!1}__isLatestRender(e){return e.__renderId===this.__lastStartedRenderId}__redirect(e,t,n){if(t>wr)throw new Error(v(`Too many redirects when rendering ${e.from}`));return this.resolve({pathname:this.urlForPath(e.pathname,e.params),redirectFrom:e.from,__redirectCount:(t||0)+1,__renderId:n})}__ensureOutlet(e=this.__outlet){if(!(e instanceof Node))throw new TypeError(v(`Expected router outlet to be a valid DOM Node (but got ${e})`))}__updateBrowserHistory({pathname:e,search:t="",hash:n=""},i){if(window.location.pathname!==e||window.location.search!==t||window.location.hash!==n){const o=i?"replaceState":"pushState";window.history[o](null,document.title,e+t+n),window.dispatchEvent(new PopStateEvent("popstate",{state:"vaadin-router-ignore"}))}}__copyUnchangedElements(e,t){let n=this.__outlet;for(let i=0;i<e.__divergedChainIndex;i++){const o=t&&t.chain[i].element;if(o)if(o.parentNode===n)e.chain[i].element=o,n=o;else break}return n}__addAppearingContent(e,t){this.__ensureOutlet(),this.__removeAppearingContent();const n=this.__copyUnchangedElements(e,t);this.__appearingContent=[],this.__disappearingContent=Array.from(n.children).filter(o=>this.__addedByRouter.get(o)&&o!==e.result);let i=n;for(let o=e.__divergedChainIndex;o<e.chain.length;o++){const s=e.chain[o].element;s&&(i.appendChild(s),this.__addedByRouter.set(s,!0),i===n&&this.__appearingContent.push(s),i=s)}}__removeDisappearingContent(){this.__disappearingContent&&J(this.__disappearingContent),this.__disappearingContent=null,this.__appearingContent=null}__removeAppearingContent(){this.__disappearingContent&&this.__appearingContent&&(J(this.__appearingContent),this.__disappearingContent=null,this.__appearingContent=null)}__runOnAfterLeaveCallbacks(e,t){if(t)for(let n=t.chain.length-1;n>=e.__divergedChainIndex&&this.__isLatestRender(e);n--){const i=t.chain[n].element;if(i)try{const o=m(e);Q(i.onAfterLeave,[o,{},t.resolver],i)}finally{this.__disappearingContent.indexOf(i)>-1&&J(i.children)}}}__runOnAfterEnterCallbacks(e){for(let t=e.__divergedChainIndex;t<e.chain.length&&this.__isLatestRender(e);t++){const n=e.chain[t].element||{},i=m(e,e.chain[t].route);Q(n.onAfterEnter,[i,{},e.resolver],n)}}__animateIfNeeded(e){const t=(this.__disappearingContent||[])[0],n=(this.__appearingContent||[])[0],i=[],o=e.chain;let s;for(let c=o.length;c>0;c--)if(o[c-1].route.animate){s=o[c-1].route.animate;break}if(t&&n&&s){const c=oe(s)&&s.leave||"leaving",a=oe(s)&&s.enter||"entering";i.push(tt(t,c)),i.push(tt(n,a))}return Promise.all(i).then(()=>e)}subscribe(){window.addEventListener("vaadin-router-go",this.__navigationEventHandler)}unsubscribe(){window.removeEventListener("vaadin-router-go",this.__navigationEventHandler)}__onNavigationEvent(e){const{pathname:t,search:n,hash:i}=e?e.detail:window.location;_(this.__normalizePathname(t))&&(e&&e.preventDefault&&e.preventDefault(),this.render({pathname:t,search:n,hash:i},!0))}static setTriggers(...e){yr(e)}urlForName(e,t){return this.__urlForName||(this.__urlForName=vr(this)),Y(this.__urlForName(e,t),this)}urlForPath(e,t){return Y(A.pathToRegexp.compile(e)(t),this)}static go(e){const{pathname:t,search:n,hash:i}=_(e)?this.__createUrl(e,"http://a"):e;return k("go",{pathname:t,search:n,hash:i})}}const Pr=/\/\*[\*!]\s+vaadin-dev-mode:start([\s\S]*)vaadin-dev-mode:end\s+\*\*\//i,Z=window.Vaadin&&window.Vaadin.Flow&&window.Vaadin.Flow.clients;function Or(){function r(){return!0}return wt(r)}function Rr(){try{return Sr()?!0:Cr()?Z?!Ur():!Or():!1}catch{return!1}}function Sr(){return localStorage.getItem("vaadin.developmentmode.force")}function Cr(){return["localhost","127.0.0.1"].indexOf(window.location.hostname)>=0}function Ur(){return!!(Z&&Object.keys(Z).map(e=>Z[e]).filter(e=>e.productionMode).length>0)}function wt(r,e){if(typeof r!="function")return;const t=Pr.exec(r.toString());if(t)try{r=new Function(t[1])}catch(n){console.log("vaadin-development-mode-detector: uncommentAndRun() failed",n)}return r(e)}window.Vaadin=window.Vaadin||{};const it=function(r,e){if(window.Vaadin.developmentMode)return wt(r,e)};window.Vaadin.developmentMode===void 0&&(window.Vaadin.developmentMode=Rr());function Tr(){}const Mr=function(){if(typeof it=="function")return it(Tr)};window.Vaadin=window.Vaadin||{};window.Vaadin.registrations=window.Vaadin.registrations||[];window.Vaadin.registrations.push({is:"@vaadin/router",version:"1.7.4"});Mr();A.NavigationTrigger={POPSTATE:tr,CLICK:Zt};var Lr=Object.getOwnPropertyDescriptor,Nr=(r,e,t,n)=>{for(var i=n>1?void 0:n?Lr(e,t):e,o=r.length-1,s;o>=0;o--)(s=r[o])&&(i=s(i)||i);return i};let me=class extends g{get currentLang(){const r=window.location.pathname;return r.startsWith("/en")?"EN":r.startsWith("/de")?"DE":"RU"}render(){return y`
      <header class="container">
        <a href="/ru/" class="logo">
          <span>MovingSite</span> 🚛
        </a>
        
        <nav>
          <a href="/ru/">Главная</a>
          <a href="/ru/evropa/">Европа</a>
          <a href="/ru/dostavka-avto/">Авто</a>
          
          <span style="margin: 0 1rem; color: #eee;">|</span>
          
          <a href="/ru/mezhdunarodnye-perevozki-gruzov/" class="b2b-link">
            Для бизнеса (B2B)
          </a>
        </nav>

        <div class="lang-switcher">
          <a href="/ru/" class="lang-link ${this.currentLang==="RU"?"active":""}">RU</a>
          <a href="/en/" class="lang-link ${this.currentLang==="EN"?"active":""}">EN</a>
          <a href="/de/" class="lang-link ${this.currentLang==="DE"?"active":""}">DE</a>
        </div>
      </header>
    `}};me.styles=b`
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
    }
    nav a {
      margin-left: 1.5rem;
      color: var(--color-text);
      text-decoration: none;
      font-weight: 500;
      transition: color 0.2s;
    }
    nav a:hover {
      color: var(--color-primary);
    }
    
    /* Спец. стиль для B2B ссылки */
    .b2b-link {
      color: var(--color-text-secondary);
      font-size: 0.9rem;
      border: 1px solid var(--color-border);
      padding: 6px 12px;
      border-radius: 6px;
    }
    .b2b-link:hover {
      background: var(--color-bg-secondary);
      color: var(--color-text);
    }

    /* Языковой переключатель */
    .lang-switcher {
      margin-left: 2rem;
      padding-left: 2rem;
      border-left: 1px solid var(--color-border);
      display: flex;
      gap: 0.5rem;
    }
    .lang-link {
      font-weight: 600;
      color: var(--color-text-secondary);
      text-decoration: none;
      font-size: 0.85rem;
      padding: 4px;
      cursor: pointer;
    }
    .lang-link:hover {
      color: var(--color-primary);
    }
    .lang-link.active {
      color: var(--color-primary);
      text-decoration: underline;
    }

    /* Мобильное меню (скрыто на десктопе, пока упрощенно) */
    @media (max-width: 768px) {
      .b2b-link, .lang-switcher { display: none; } /* Временно скрываем сложное на мобиле */
    }
  `;me=Nr([$("app-header")],me);var Hr=Object.getOwnPropertyDescriptor,Ir=(r,e,t,n)=>{for(var i=n>1?void 0:n?Hr(e,t):e,o=r.length-1,s;o>=0;o--)(s=r[o])&&(i=s(i)||i);return i};let _e=class extends g{render(){return y`
      <footer class="container">
        <p>© 2025 International Moving. All rights reserved.</p>
      </footer>
    `}};_e.styles=b`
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
  `;_e=Ir([$("app-footer")],_e);var jr=Object.defineProperty,Dr=Object.getOwnPropertyDescriptor,Se=(r,e,t,n)=>{for(var i=n>1?void 0:n?Dr(e,t):e,o=r.length-1,s;o>=0;o--)(s=r[o])&&(i=(n?s(e,t,i):s(i))||i);return n&&i&&jr(e,t,i),i};let q=class extends g{constructor(){super(...arguments),this.href="",this.variant="primary"}render(){return this.href?y`
        <a href="${this.href}" class="btn btn-${this.variant}">
          <slot></slot>
        </a>
      `:y`
      <button class="btn btn-${this.variant}">
        <slot></slot>
      </button>
    `}};q.styles=b`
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
  `;Se([ae({type:String})],q.prototype,"href",2);Se([ae({type:String})],q.prototype,"variant",2);q=Se([$("ui-button")],q);var kr=Object.defineProperty,Br=Object.getOwnPropertyDescriptor,Ce=(r,e,t,n)=>{for(var i=n>1?void 0:n?Br(e,t):e,o=r.length-1,s;o>=0;o--)(s=r[o])&&(i=(n?s(e,t,i):s(i))||i);return n&&i&&kr(e,t,i),i};let W=class extends g{constructor(){super(...arguments),this.title="",this.subtitle=""}render(){return y`
      <section class="container">
        <div class="content">
          <div style="font-size: 0.9rem; color: var(--color-text-secondary); margin-bottom: 1rem;">
            Международный переезд / Европа / Германия
          </div>

          <h1>${this.title||"Международный переезд под ключ"}</h1>
          
          <div class="subtitle">
            ${this.subtitle||"Организуем перевозку личных вещей в любую точку мира. Таможенное оформление включено."}
            <ul style="margin-top: 1rem; padding-left: 1.2rem;">
              <li>Цены от 150€/м³</li>
              <li>Сроки от 7 дней</li>
              <li>Упаковка "От двери до двери"</li>
            </ul>
          </div>

          <div class="trust-badges">
            <div class="badge">⭐ 5.0 Google Maps</div>
            <div class="badge">🏆 Член IAM</div>
            <div class="badge">📦 587 переездов</div>
          </div>

          <ui-button href="/calculate" variant="primary">
            Рассчитать стоимость
          </ui-button>
        </div>

        <div class="gallery">
          <div class="gallery-item"></div> <div class="gallery-item"></div>
          <div class="gallery-item"></div>
        </div>
      </section>
    `}};W.styles=b`
    :host {
      display: block;
      background: linear-gradient(to right, #f0f9ff, #ffffff);
      overflow: hidden; /* Чтобы ничего не вылезало */
    }
    .container {
      max-width: var(--container-width);
      margin: 0 auto;
      padding: 3rem 2rem;
      display: grid;
      grid-template-columns: 1fr 1fr; /* Две колонки */
      gap: 4rem;
      align-items: center;
      min-height: 600px; /* Высота для десктопа */
    }

    /* Левая часть: Текст */
    .content h1 {
      font-size: 3rem;
      line-height: 1.1;
      color: var(--color-text);
      margin-bottom: 1rem;
    }
    .subtitle {
      font-size: 1.25rem;
      color: var(--color-text-secondary);
      margin-bottom: 2rem;
      line-height: 1.5;
    }
    
    .trust-badges {
      display: flex;
      gap: 1.5rem;
      margin-bottom: 2.5rem;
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

    /* Правая часть: Галерея (Сетка) */
    .gallery {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-template-rows: repeat(2, 200px);
      gap: 1rem;
    }
    
    .gallery-item {
      background-color: #cbd5e1; /* Серый цвет вместо фото пока */
      border-radius: 12px;
      overflow: hidden;
      position: relative;
    }
    .gallery-item img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    /* Делаем одно фото большим */
    .gallery-item:first-child {
      grid-column: span 2;
      grid-row: span 2;
      background-color: #93c5fd; /* Голубой акцент */
    }

    /* Адаптивность для мобильных */
    @media (max-width: 900px) {
      .container {
        grid-template-columns: 1fr; /* Одна колонка */
        padding: 2rem 1.5rem;
        gap: 2rem;
      }
      .content h1 {
        font-size: 2.2rem;
      }
      .gallery {
        display: none; /* На мобильном можно скрыть галерею или упростить */
      }
    }
  `;Ce([ae({type:String})],W.prototype,"title",2);Ce([ae({type:String})],W.prototype,"subtitle",2);W=Ce([$("hero-section")],W);var zr=Object.getOwnPropertyDescriptor,Fr=(r,e,t,n)=>{for(var i=n>1?void 0:n?zr(e,t):e,o=r.length-1,s;o>=0;o--)(s=r[o])&&(i=s(i)||i);return i};let ve=class extends g{render(){return y`
      <section class="container">
        <h2>Почему доверяют нам?</h2>
        <div class="grid">
          <div class="feature">
            <span class="icon">🛡️</span>
            <h3>Страхование 100%</h3>
            <p>Полная страховка груза от всех рисков. Работаем с надежными европейскими страховщиками.</p>
          </div>
          <div class="feature">
            <span class="icon">📑</span>
            <h3>Таможня без проблем</h3>
            <p>Берем на себя всё оформление. Знаем требования таможни РФ, ЕС и США. Никаких задержек.</p>
          </div>
          <div class="feature">
            <span class="icon">📦</span>
            <h3>Упаковка "Музейная"</h3>
            <p>Используем 5 видов защитных материалов. Ваши вещи доедут целыми, даже хрусталь.</p>
          </div>
          <div class="feature">
            <span class="icon">🚀</span>
            <h3>Точные сроки</h3>
            <p>Фиксируем даты загрузки и выгрузки в договоре. Предусмотрены штрафы за опоздание.</p>
          </div>
        </div>
      </section>
    `}};ve.styles=b`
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
  `;ve=Fr([$("features-section")],ve);var Vr=Object.getOwnPropertyDescriptor,Ue=(r,e,t,n)=>{for(var i=n>1?void 0:n?Vr(e,t):e,o=r.length-1,s;o>=0;o--)(s=r[o])&&(i=s(i)||i);return i};let ye=class extends g{render(){return y`
      <div class="container">
        <h3>🧮 Рассчитать стоимость переезда</h3>
        <p style="color: var(--color-text-secondary); margin-bottom: 1rem;">Получите предварительный расчет стоимости и сроков за 1 минуту</p>
        <div class="mock-inputs">
          <div class="input-box">Откуда: Германия</div>
          <div class="input-box">Куда: Россия</div>
          <div class="input-box">Вес: 100 кг</div>
        </div>
        <button>Рассчитать стоимость</button>
      </div>
    `}};ye.styles=b`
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
  `;ye=Ue([$("seo-calculator")],ye);let be=class extends g{render(){return y`
      <div class="container">
        <h2>💰 Примерные цены на перевозку</h2>
        <table>
          <thead>
            <tr>
              <th>Объем груза</th>
              <th>Маршрут</th>
              <th>Срок доставки</th>
              <th>Цена (ориентировочно)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>5 м³ (Личные вещи)</td><td>Берлин → Москва</td><td>10-14 дней</td><td>от 1200 €</td></tr>
            <tr><td>10 м³ (1-комн. кв)</td><td>Берлин → Москва</td><td>10-14 дней</td><td>от 2100 €</td></tr>
            <tr><td>30 м³ (3-комн. кв)</td><td>Берлин → Москва</td><td>14-21 день</td><td>от 4500 €</td></tr>
            <tr><td>Автомобиль (Седан)</td><td>Германия → Россия</td><td>14-21 день</td><td>от 2500 €</td></tr>
          </tbody>
        </table>
        <p style="font-size:0.85rem; color:#666; margin-top:1rem; text-align: center;">
          * Цены ориентировочные и зависят от выбранного пакета услуг, сезона и точного маршрута.
        </p>
      </div>
    `}};be.styles=b`
    :host { display: block; padding: 4rem 0; background: #fff; }
    .container { max-width: var(--container-width); margin: 0 auto; padding: 0 2rem; }
    h2 { text-align: center; margin-bottom: 2rem; }
    table { width: 100%; border-collapse: collapse; margin-top: 1rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    th, td { border: 1px solid #e2e8f0; padding: 16px; text-align: left; }
    th { background: #f8fafc; font-weight: 600; color: var(--color-text); }
    tr:nth-child(even) { background-color: #f8fafc; }
    
    @media (max-width: 768px) {
      .container { overflow-x: auto; } /* Прокрутка для таблицы на мобильных */
      table { min-width: 600px; }
    }
  `;be=Ue([$("seo-price-table")],be);let $e=class extends g{render(){return y`
      <div class="container">
        <h2>Частые вопросы</h2>
        <details>
          <summary>Какие документы нужны для таможни?</summary>
          <div class="answer">Для оформления личных вещей потребуется копия загранпаспорта, подробная опись вещей (на двух языках) и документы, подтверждающие смену места жительства (ВНЖ, рабочий контракт или прописка).</div>
        </details>
        <details>
          <summary>Как упаковать хрупкие вещи?</summary>
          <div class="answer">Мы рекомендуем доверить упаковку хрупких вещей (посуда, техника, зеркала) нашим специалистам. Мы используем специальную пузырчатую пленку, уголки и деревянные обрешетки для максимальной защиты.</div>
        </details>
        <details>
          <summary>Входят ли таможенные пошлины в стоимость?</summary>
          <div class="answer">Обычно таможенные пошлины оплачиваются отдельно, так как они зависят от оценочной стоимости груза и статуса владельца. Однако при переезде на ПМЖ часто можно получить освобождение от уплаты пошлин. Мы проконсультируем вас по этому вопросу.</div>
        </details>
      </div>
    `}};$e.styles=b`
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
      list-style: none; /* Убираем стандартный треугольник */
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
  `;$e=Ue([$("seo-faq")],$e);var qr=Object.getOwnPropertyDescriptor,Wr=(r,e,t,n)=>{for(var i=n>1?void 0:n?qr(e,t):e,o=r.length-1,s;o>=0;o--)(s=r[o])&&(i=s(i)||i);return i};let we=class extends g{render(){return y`
      <hero-section
        title="Перевозка личных вещей из Германии в Россию"
        subtitle="Официальный переезд с полным таможенным оформлением. Доставим ваши вещи «от двери до двери» без нервов и скрытых доплат."
      ></hero-section>

      <features-section></features-section>

      <seo-calculator></seo-calculator>

      <seo-price-table></seo-price-table>

      <div class="warning-banner">
        <strong>⚠️ Важно:</strong> Мы не занимаемся отправкой отдельных посылок, документов и товаров из интернет-магазинов. <br>
        Наша специализация — международные квартирные переезды и перевозка личных вещей (от 100 кг).
      </div>

      <seo-faq></seo-faq>
    `}};we.styles=b`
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
  `;we=Wr([$("home-page")],we);var Kr=Object.getOwnPropertyDescriptor,Gr=(r,e,t,n)=>{for(var i=n>1?void 0:n?Kr(e,t):e,o=r.length-1,s;o>=0;o--)(s=r[o])&&(i=s(i)||i);return i};let Ee=class extends g{firstUpdated(){var t;const r=(t=this.shadowRoot)==null?void 0:t.getElementById("outlet");new A(r).setRoutes([{path:"/",component:"home-page"},{path:"/ru",component:"home-page"},{path:"(.*)",component:"home-page"}])}render(){return y`
      <app-header></app-header>
      <main id="outlet"></main>
      <app-footer></app-footer>
    `}};Ee.styles=b`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    main {
      flex: 1;
    }
  `;Ee=Gr([$("app-public")],Ee);document.querySelector("#app").innerHTML="<app-public></app-public>";

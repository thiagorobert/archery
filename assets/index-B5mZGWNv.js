var F3=Object.defineProperty;var W3=(e,t,n)=>t in e?F3(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var xn=(e,t,n)=>W3(e,typeof t!="symbol"?t+"":t,n);import{r as b,d as O,R as zr,a as Z3,l as t0,m as n0,f as r0}from"./styled-components-D2aWOkoA.js";import{r as Qf,a as VO,g as ni}from"./react-vendor-9sitkZcQ.js";import{T as Yo,a as Ts,t as Qg,D as Jg,b as FO,V as Jf,p as Mr,g as Wa,S as a0,B as Q3,c as J3,l as WO,r as e_,d as t_,e as n_,s as ln,F as r_,f as Fa,I as i0,h as Jh,i as a_,j as ss,k as qw,m as i_,n as o_,o as vc,q as Hw,u as yc,v as dr,w as Cr,x as Yw,y as bc,z as xc,A as l_,C as Kw,E as em,G as s_,H as tm,J as Gw,K as Xw,L as u_,M as c_,N as f_,O as d_,R as p_,P as h_,Q as m_,U as g_,W as v_,_ as y_,X as b_,Y as Vw}from"./utils-BnsxVU6e.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();var nm={exports:{}},us={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fw;function x_(){if(Fw)return us;Fw=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(r,o,l){var u=null;if(l!==void 0&&(u=""+l),o.key!==void 0&&(u=""+o.key),"key"in o){l={};for(var f in o)f!=="key"&&(l[f]=o[f])}else l=o;return o=l.ref,{$$typeof:e,type:r,key:u,ref:o!==void 0?o:null,props:l}}return us.Fragment=t,us.jsx=n,us.jsxs=n,us}var Ww;function w_(){return Ww||(Ww=1,nm.exports=x_()),nm.exports}var x=w_(),rm={exports:{}},cs={},am={exports:{}},im={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zw;function S_(){return Zw||(Zw=1,(function(e){function t($,G){var ie=$.length;$.push(G);e:for(;0<ie;){var ce=ie-1>>>1,Se=$[ce];if(0<o(Se,G))$[ce]=G,$[ie]=Se,ie=ce;else break e}}function n($){return $.length===0?null:$[0]}function r($){if($.length===0)return null;var G=$[0],ie=$.pop();if(ie!==G){$[0]=ie;e:for(var ce=0,Se=$.length,Ue=Se>>>1;ce<Ue;){var we=2*(ce+1)-1,ke=$[we],Le=we+1,Ie=$[Le];if(0>o(ke,ie))Le<Se&&0>o(Ie,ke)?($[ce]=Ie,$[Le]=ie,ce=Le):($[ce]=ke,$[we]=ie,ce=we);else if(Le<Se&&0>o(Ie,ie))$[ce]=Ie,$[Le]=ie,ce=Le;else break e}}return G}function o($,G){var ie=$.sortIndex-G.sortIndex;return ie!==0?ie:$.id-G.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var l=performance;e.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();e.unstable_now=function(){return u.now()-f}}var d=[],p=[],h=1,g=null,y=3,w=!1,E=!1,S=!1,A=!1,T=typeof setTimeout=="function"?setTimeout:null,M=typeof clearTimeout=="function"?clearTimeout:null,k=typeof setImmediate<"u"?setImmediate:null;function P($){for(var G=n(p);G!==null;){if(G.callback===null)r(p);else if(G.startTime<=$)r(p),G.sortIndex=G.expirationTime,t(d,G);else break;G=n(p)}}function _($){if(S=!1,P($),!E)if(n(d)!==null)E=!0,z||(z=!0,V());else{var G=n(p);G!==null&&ge(_,G.startTime-$)}}var z=!1,R=-1,q=5,J=-1;function re(){return A?!0:!(e.unstable_now()-J<q)}function K(){if(A=!1,z){var $=e.unstable_now();J=$;var G=!0;try{e:{E=!1,S&&(S=!1,M(R),R=-1),w=!0;var ie=y;try{t:{for(P($),g=n(d);g!==null&&!(g.expirationTime>$&&re());){var ce=g.callback;if(typeof ce=="function"){g.callback=null,y=g.priorityLevel;var Se=ce(g.expirationTime<=$);if($=e.unstable_now(),typeof Se=="function"){g.callback=Se,P($),G=!0;break t}g===n(d)&&r(d),P($)}else r(d);g=n(d)}if(g!==null)G=!0;else{var Ue=n(p);Ue!==null&&ge(_,Ue.startTime-$),G=!1}}break e}finally{g=null,y=ie,w=!1}G=void 0}}finally{G?V():z=!1}}}var V;if(typeof k=="function")V=function(){k(K)};else if(typeof MessageChannel<"u"){var ue=new MessageChannel,fe=ue.port2;ue.port1.onmessage=K,V=function(){fe.postMessage(null)}}else V=function(){T(K,0)};function ge($,G){R=T(function(){$(e.unstable_now())},G)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function($){$.callback=null},e.unstable_forceFrameRate=function($){0>$||125<$||(q=0<$?Math.floor(1e3/$):5)},e.unstable_getCurrentPriorityLevel=function(){return y},e.unstable_next=function($){switch(y){case 1:case 2:case 3:var G=3;break;default:G=y}var ie=y;y=G;try{return $()}finally{y=ie}},e.unstable_requestPaint=function(){A=!0},e.unstable_runWithPriority=function($,G){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var ie=y;y=$;try{return G()}finally{y=ie}},e.unstable_scheduleCallback=function($,G,ie){var ce=e.unstable_now();switch(typeof ie=="object"&&ie!==null?(ie=ie.delay,ie=typeof ie=="number"&&0<ie?ce+ie:ce):ie=ce,$){case 1:var Se=-1;break;case 2:Se=250;break;case 5:Se=1073741823;break;case 4:Se=1e4;break;default:Se=5e3}return Se=ie+Se,$={id:h++,callback:G,priorityLevel:$,startTime:ie,expirationTime:Se,sortIndex:-1},ie>ce?($.sortIndex=ie,t(p,$),n(d)===null&&$===n(p)&&(S?(M(R),R=-1):S=!0,ge(_,ie-ce))):($.sortIndex=Se,t(d,$),E||w||(E=!0,z||(z=!0,V()))),$},e.unstable_shouldYield=re,e.unstable_wrapCallback=function($){var G=y;return function(){var ie=y;y=G;try{return $.apply(this,arguments)}finally{y=ie}}}})(im)),im}var Qw;function E_(){return Qw||(Qw=1,am.exports=S_()),am.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jw;function A_(){if(Jw)return cs;Jw=1;var e=E_(),t=Qf(),n=VO();function r(a){var i="https://react.dev/errors/"+a;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var s=2;s<arguments.length;s++)i+="&args[]="+encodeURIComponent(arguments[s])}return"Minified React error #"+a+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(a){return!(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)}function l(a){var i=a,s=a;if(a.alternate)for(;i.return;)i=i.return;else{a=i;do i=a,(i.flags&4098)!==0&&(s=i.return),a=i.return;while(a)}return i.tag===3?s:null}function u(a){if(a.tag===13){var i=a.memoizedState;if(i===null&&(a=a.alternate,a!==null&&(i=a.memoizedState)),i!==null)return i.dehydrated}return null}function f(a){if(l(a)!==a)throw Error(r(188))}function d(a){var i=a.alternate;if(!i){if(i=l(a),i===null)throw Error(r(188));return i!==a?null:a}for(var s=a,c=i;;){var m=s.return;if(m===null)break;var v=m.alternate;if(v===null){if(c=m.return,c!==null){s=c;continue}break}if(m.child===v.child){for(v=m.child;v;){if(v===s)return f(m),a;if(v===c)return f(m),i;v=v.sibling}throw Error(r(188))}if(s.return!==c.return)s=m,c=v;else{for(var j=!1,C=m.child;C;){if(C===s){j=!0,s=m,c=v;break}if(C===c){j=!0,c=m,s=v;break}C=C.sibling}if(!j){for(C=v.child;C;){if(C===s){j=!0,s=v,c=m;break}if(C===c){j=!0,c=v,s=m;break}C=C.sibling}if(!j)throw Error(r(189))}}if(s.alternate!==c)throw Error(r(190))}if(s.tag!==3)throw Error(r(188));return s.stateNode.current===s?a:i}function p(a){var i=a.tag;if(i===5||i===26||i===27||i===6)return a;for(a=a.child;a!==null;){if(i=p(a),i!==null)return i;a=a.sibling}return null}var h=Object.assign,g=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),A=Symbol.for("react.profiler"),T=Symbol.for("react.provider"),M=Symbol.for("react.consumer"),k=Symbol.for("react.context"),P=Symbol.for("react.forward_ref"),_=Symbol.for("react.suspense"),z=Symbol.for("react.suspense_list"),R=Symbol.for("react.memo"),q=Symbol.for("react.lazy"),J=Symbol.for("react.activity"),re=Symbol.for("react.memo_cache_sentinel"),K=Symbol.iterator;function V(a){return a===null||typeof a!="object"?null:(a=K&&a[K]||a["@@iterator"],typeof a=="function"?a:null)}var ue=Symbol.for("react.client.reference");function fe(a){if(a==null)return null;if(typeof a=="function")return a.$$typeof===ue?null:a.displayName||a.name||null;if(typeof a=="string")return a;switch(a){case E:return"Fragment";case A:return"Profiler";case S:return"StrictMode";case _:return"Suspense";case z:return"SuspenseList";case J:return"Activity"}if(typeof a=="object")switch(a.$$typeof){case w:return"Portal";case k:return(a.displayName||"Context")+".Provider";case M:return(a._context.displayName||"Context")+".Consumer";case P:var i=a.render;return a=a.displayName,a||(a=i.displayName||i.name||"",a=a!==""?"ForwardRef("+a+")":"ForwardRef"),a;case R:return i=a.displayName||null,i!==null?i:fe(a.type)||"Memo";case q:i=a._payload,a=a._init;try{return fe(a(i))}catch{}}return null}var ge=Array.isArray,$=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ie={pending:!1,data:null,method:null,action:null},ce=[],Se=-1;function Ue(a){return{current:a}}function we(a){0>Se||(a.current=ce[Se],ce[Se]=null,Se--)}function ke(a,i){Se++,ce[Se]=a.current,a.current=i}var Le=Ue(null),Ie=Ue(null),At=Ue(null),In=Ue(null);function qn(a,i){switch(ke(At,i),ke(Ie,a),ke(Le,null),i.nodeType){case 9:case 11:a=(a=i.documentElement)&&(a=a.namespaceURI)?gw(a):0;break;default:if(a=i.tagName,i=i.namespaceURI)i=gw(i),a=vw(i,a);else switch(a){case"svg":a=1;break;case"math":a=2;break;default:a=0}}we(Le),ke(Le,a)}function ne(){we(Le),we(Ie),we(At)}function Te(a){a.memoizedState!==null&&ke(In,a);var i=Le.current,s=vw(i,a.type);i!==s&&(ke(Ie,a),ke(Le,s))}function Me(a){Ie.current===a&&(we(Le),we(Ie)),In.current===a&&(we(In),rs._currentValue=ie)}var ae=Object.prototype.hasOwnProperty,lt=e.unstable_scheduleCallback,ze=e.unstable_cancelCallback,yt=e.unstable_shouldYield,kt=e.unstable_requestPaint,st=e.unstable_now,X=e.unstable_getCurrentPriorityLevel,te=e.unstable_ImmediatePriority,Z=e.unstable_UserBlockingPriority,W=e.unstable_NormalPriority,oe=e.unstable_LowPriority,le=e.unstable_IdlePriority,se=e.log,_e=e.unstable_setDisableYieldValue,de=null,xe=null;function me(a){if(typeof se=="function"&&_e(a),xe&&typeof xe.setStrictMode=="function")try{xe.setStrictMode(de,a)}catch{}}var Ce=Math.clz32?Math.clz32:Oe,$e=Math.log,nt=Math.LN2;function Oe(a){return a>>>=0,a===0?32:31-($e(a)/nt|0)|0}var Ge=256,We=4194304;function Qt(a){var i=a&42;if(i!==0)return i;switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return a&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return a}}function sr(a,i,s){var c=a.pendingLanes;if(c===0)return 0;var m=0,v=a.suspendedLanes,j=a.pingedLanes;a=a.warmLanes;var C=c&134217727;return C!==0?(c=C&~v,c!==0?m=Qt(c):(j&=C,j!==0?m=Qt(j):s||(s=C&~a,s!==0&&(m=Qt(s))))):(C=c&~v,C!==0?m=Qt(C):j!==0?m=Qt(j):s||(s=c&~a,s!==0&&(m=Qt(s)))),m===0?0:i!==0&&i!==m&&(i&v)===0&&(v=m&-m,s=i&-i,v>=s||v===32&&(s&4194048)!==0)?i:m}function On(a,i){return(a.pendingLanes&~(a.suspendedLanes&~a.pingedLanes)&i)===0}function Jt(a,i){switch(a){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Lr(){var a=Ge;return Ge<<=1,(Ge&4194048)===0&&(Ge=256),a}function Br(){var a=We;return We<<=1,(We&62914560)===0&&(We=4194304),a}function si(a){for(var i=[],s=0;31>s;s++)i.push(a);return i}function ct(a,i){a.pendingLanes|=i,i!==268435456&&(a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0)}function Sa(a,i,s,c,m,v){var j=a.pendingLanes;a.pendingLanes=s,a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0,a.expiredLanes&=s,a.entangledLanes&=s,a.errorRecoveryDisabledLanes&=s,a.shellSuspendCounter=0;var C=a.entanglements,D=a.expirationTimes,U=a.hiddenUpdates;for(s=j&~s;0<s;){var F=31-Ce(s),ee=1<<F;C[F]=0,D[F]=-1;var I=U[F];if(I!==null)for(U[F]=null,F=0;F<I.length;F++){var H=I[F];H!==null&&(H.lane&=-536870913)}s&=~ee}c!==0&&ou(a,c,0),v!==0&&m===0&&a.tag!==0&&(a.suspendedLanes|=v&~(j&~i))}function ou(a,i,s){a.pendingLanes|=i,a.suspendedLanes&=~i;var c=31-Ce(i);a.entangledLanes|=i,a.entanglements[c]=a.entanglements[c]|1073741824|s&4194090}function Xi(a,i){var s=a.entangledLanes|=i;for(a=a.entanglements;s;){var c=31-Ce(s),m=1<<c;m&i|a[c]&i&&(a[c]|=i),s&=~m}}function Hd(a){switch(a){case 2:a=1;break;case 8:a=4;break;case 32:a=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:a=128;break;case 268435456:a=134217728;break;default:a=0}return a}function Yd(a){return a&=-a,2<a?8<a?(a&134217727)!==0?32:268435456:8:2}function rb(){var a=G.p;return a!==0?a:(a=window.event,a===void 0?32:Nw(a.type))}function LM(a,i){var s=G.p;try{return G.p=a,i()}finally{G.p=s}}var Ea=Math.random().toString(36).slice(2),en="__reactFiber$"+Ea,mn="__reactProps$"+Ea,Vi="__reactContainer$"+Ea,Kd="__reactEvents$"+Ea,BM="__reactListeners$"+Ea,UM="__reactHandles$"+Ea,ab="__reactResources$"+Ea,hl="__reactMarker$"+Ea;function Gd(a){delete a[en],delete a[mn],delete a[Kd],delete a[BM],delete a[UM]}function Fi(a){var i=a[en];if(i)return i;for(var s=a.parentNode;s;){if(i=s[Vi]||s[en]){if(s=i.alternate,i.child!==null||s!==null&&s.child!==null)for(a=ww(a);a!==null;){if(s=a[en])return s;a=ww(a)}return i}a=s,s=a.parentNode}return null}function Wi(a){if(a=a[en]||a[Vi]){var i=a.tag;if(i===5||i===6||i===13||i===26||i===27||i===3)return a}return null}function ml(a){var i=a.tag;if(i===5||i===26||i===27||i===6)return a.stateNode;throw Error(r(33))}function Zi(a){var i=a[ab];return i||(i=a[ab]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function Lt(a){a[hl]=!0}var ib=new Set,ob={};function ui(a,i){Qi(a,i),Qi(a+"Capture",i)}function Qi(a,i){for(ob[a]=i,a=0;a<i.length;a++)ib.add(i[a])}var IM=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),lb={},sb={};function qM(a){return ae.call(sb,a)?!0:ae.call(lb,a)?!1:IM.test(a)?sb[a]=!0:(lb[a]=!0,!1)}function lu(a,i,s){if(qM(i))if(s===null)a.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":a.removeAttribute(i);return;case"boolean":var c=i.toLowerCase().slice(0,5);if(c!=="data-"&&c!=="aria-"){a.removeAttribute(i);return}}a.setAttribute(i,""+s)}}function su(a,i,s){if(s===null)a.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(i);return}a.setAttribute(i,""+s)}}function Ur(a,i,s,c){if(c===null)a.removeAttribute(s);else{switch(typeof c){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(s);return}a.setAttributeNS(i,s,""+c)}}var Xd,ub;function Ji(a){if(Xd===void 0)try{throw Error()}catch(s){var i=s.stack.trim().match(/\n( *(at )?)/);Xd=i&&i[1]||"",ub=-1<s.stack.indexOf(`
    at`)?" (<anonymous>)":-1<s.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Xd+a+ub}var Vd=!1;function Fd(a,i){if(!a||Vd)return"";Vd=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var c={DetermineComponentFrameRoot:function(){try{if(i){var ee=function(){throw Error()};if(Object.defineProperty(ee.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ee,[])}catch(H){var I=H}Reflect.construct(a,[],ee)}else{try{ee.call()}catch(H){I=H}a.call(ee.prototype)}}else{try{throw Error()}catch(H){I=H}(ee=a())&&typeof ee.catch=="function"&&ee.catch(function(){})}}catch(H){if(H&&I&&typeof H.stack=="string")return[H.stack,I.stack]}return[null,null]}};c.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var m=Object.getOwnPropertyDescriptor(c.DetermineComponentFrameRoot,"name");m&&m.configurable&&Object.defineProperty(c.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var v=c.DetermineComponentFrameRoot(),j=v[0],C=v[1];if(j&&C){var D=j.split(`
`),U=C.split(`
`);for(m=c=0;c<D.length&&!D[c].includes("DetermineComponentFrameRoot");)c++;for(;m<U.length&&!U[m].includes("DetermineComponentFrameRoot");)m++;if(c===D.length||m===U.length)for(c=D.length-1,m=U.length-1;1<=c&&0<=m&&D[c]!==U[m];)m--;for(;1<=c&&0<=m;c--,m--)if(D[c]!==U[m]){if(c!==1||m!==1)do if(c--,m--,0>m||D[c]!==U[m]){var F=`
`+D[c].replace(" at new "," at ");return a.displayName&&F.includes("<anonymous>")&&(F=F.replace("<anonymous>",a.displayName)),F}while(1<=c&&0<=m);break}}}finally{Vd=!1,Error.prepareStackTrace=s}return(s=a?a.displayName||a.name:"")?Ji(s):""}function HM(a){switch(a.tag){case 26:case 27:case 5:return Ji(a.type);case 16:return Ji("Lazy");case 13:return Ji("Suspense");case 19:return Ji("SuspenseList");case 0:case 15:return Fd(a.type,!1);case 11:return Fd(a.type.render,!1);case 1:return Fd(a.type,!0);case 31:return Ji("Activity");default:return""}}function cb(a){try{var i="";do i+=HM(a),a=a.return;while(a);return i}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}function Hn(a){switch(typeof a){case"bigint":case"boolean":case"number":case"string":case"undefined":return a;case"object":return a;default:return""}}function fb(a){var i=a.type;return(a=a.nodeName)&&a.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function YM(a){var i=fb(a)?"checked":"value",s=Object.getOwnPropertyDescriptor(a.constructor.prototype,i),c=""+a[i];if(!a.hasOwnProperty(i)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var m=s.get,v=s.set;return Object.defineProperty(a,i,{configurable:!0,get:function(){return m.call(this)},set:function(j){c=""+j,v.call(this,j)}}),Object.defineProperty(a,i,{enumerable:s.enumerable}),{getValue:function(){return c},setValue:function(j){c=""+j},stopTracking:function(){a._valueTracker=null,delete a[i]}}}}function uu(a){a._valueTracker||(a._valueTracker=YM(a))}function db(a){if(!a)return!1;var i=a._valueTracker;if(!i)return!0;var s=i.getValue(),c="";return a&&(c=fb(a)?a.checked?"true":"false":a.value),a=c,a!==s?(i.setValue(a),!0):!1}function cu(a){if(a=a||(typeof document<"u"?document:void 0),typeof a>"u")return null;try{return a.activeElement||a.body}catch{return a.body}}var KM=/[\n"\\]/g;function Yn(a){return a.replace(KM,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function Wd(a,i,s,c,m,v,j,C){a.name="",j!=null&&typeof j!="function"&&typeof j!="symbol"&&typeof j!="boolean"?a.type=j:a.removeAttribute("type"),i!=null?j==="number"?(i===0&&a.value===""||a.value!=i)&&(a.value=""+Hn(i)):a.value!==""+Hn(i)&&(a.value=""+Hn(i)):j!=="submit"&&j!=="reset"||a.removeAttribute("value"),i!=null?Zd(a,j,Hn(i)):s!=null?Zd(a,j,Hn(s)):c!=null&&a.removeAttribute("value"),m==null&&v!=null&&(a.defaultChecked=!!v),m!=null&&(a.checked=m&&typeof m!="function"&&typeof m!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?a.name=""+Hn(C):a.removeAttribute("name")}function pb(a,i,s,c,m,v,j,C){if(v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(a.type=v),i!=null||s!=null){if(!(v!=="submit"&&v!=="reset"||i!=null))return;s=s!=null?""+Hn(s):"",i=i!=null?""+Hn(i):s,C||i===a.value||(a.value=i),a.defaultValue=i}c=c??m,c=typeof c!="function"&&typeof c!="symbol"&&!!c,a.checked=C?a.checked:!!c,a.defaultChecked=!!c,j!=null&&typeof j!="function"&&typeof j!="symbol"&&typeof j!="boolean"&&(a.name=j)}function Zd(a,i,s){i==="number"&&cu(a.ownerDocument)===a||a.defaultValue===""+s||(a.defaultValue=""+s)}function eo(a,i,s,c){if(a=a.options,i){i={};for(var m=0;m<s.length;m++)i["$"+s[m]]=!0;for(s=0;s<a.length;s++)m=i.hasOwnProperty("$"+a[s].value),a[s].selected!==m&&(a[s].selected=m),m&&c&&(a[s].defaultSelected=!0)}else{for(s=""+Hn(s),i=null,m=0;m<a.length;m++){if(a[m].value===s){a[m].selected=!0,c&&(a[m].defaultSelected=!0);return}i!==null||a[m].disabled||(i=a[m])}i!==null&&(i.selected=!0)}}function hb(a,i,s){if(i!=null&&(i=""+Hn(i),i!==a.value&&(a.value=i),s==null)){a.defaultValue!==i&&(a.defaultValue=i);return}a.defaultValue=s!=null?""+Hn(s):""}function mb(a,i,s,c){if(i==null){if(c!=null){if(s!=null)throw Error(r(92));if(ge(c)){if(1<c.length)throw Error(r(93));c=c[0]}s=c}s==null&&(s=""),i=s}s=Hn(i),a.defaultValue=s,c=a.textContent,c===s&&c!==""&&c!==null&&(a.value=c)}function to(a,i){if(i){var s=a.firstChild;if(s&&s===a.lastChild&&s.nodeType===3){s.nodeValue=i;return}}a.textContent=i}var GM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function gb(a,i,s){var c=i.indexOf("--")===0;s==null||typeof s=="boolean"||s===""?c?a.setProperty(i,""):i==="float"?a.cssFloat="":a[i]="":c?a.setProperty(i,s):typeof s!="number"||s===0||GM.has(i)?i==="float"?a.cssFloat=s:a[i]=(""+s).trim():a[i]=s+"px"}function vb(a,i,s){if(i!=null&&typeof i!="object")throw Error(r(62));if(a=a.style,s!=null){for(var c in s)!s.hasOwnProperty(c)||i!=null&&i.hasOwnProperty(c)||(c.indexOf("--")===0?a.setProperty(c,""):c==="float"?a.cssFloat="":a[c]="");for(var m in i)c=i[m],i.hasOwnProperty(m)&&s[m]!==c&&gb(a,m,c)}else for(var v in i)i.hasOwnProperty(v)&&gb(a,v,i[v])}function Qd(a){if(a.indexOf("-")===-1)return!1;switch(a){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var XM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),VM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function fu(a){return VM.test(""+a)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":a}var Jd=null;function ep(a){return a=a.target||a.srcElement||window,a.correspondingUseElement&&(a=a.correspondingUseElement),a.nodeType===3?a.parentNode:a}var no=null,ro=null;function yb(a){var i=Wi(a);if(i&&(a=i.stateNode)){var s=a[mn]||null;e:switch(a=i.stateNode,i.type){case"input":if(Wd(a,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name),i=s.name,s.type==="radio"&&i!=null){for(s=a;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll('input[name="'+Yn(""+i)+'"][type="radio"]'),i=0;i<s.length;i++){var c=s[i];if(c!==a&&c.form===a.form){var m=c[mn]||null;if(!m)throw Error(r(90));Wd(c,m.value,m.defaultValue,m.defaultValue,m.checked,m.defaultChecked,m.type,m.name)}}for(i=0;i<s.length;i++)c=s[i],c.form===a.form&&db(c)}break e;case"textarea":hb(a,s.value,s.defaultValue);break e;case"select":i=s.value,i!=null&&eo(a,!!s.multiple,i,!1)}}}var tp=!1;function bb(a,i,s){if(tp)return a(i,s);tp=!0;try{var c=a(i);return c}finally{if(tp=!1,(no!==null||ro!==null)&&(Wu(),no&&(i=no,a=ro,ro=no=null,yb(i),a)))for(i=0;i<a.length;i++)yb(a[i])}}function gl(a,i){var s=a.stateNode;if(s===null)return null;var c=s[mn]||null;if(c===null)return null;s=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(a=a.type,c=!(a==="button"||a==="input"||a==="select"||a==="textarea")),a=!c;break e;default:a=!1}if(a)return null;if(s&&typeof s!="function")throw Error(r(231,i,typeof s));return s}var Ir=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),np=!1;if(Ir)try{var vl={};Object.defineProperty(vl,"passive",{get:function(){np=!0}}),window.addEventListener("test",vl,vl),window.removeEventListener("test",vl,vl)}catch{np=!1}var Aa=null,rp=null,du=null;function xb(){if(du)return du;var a,i=rp,s=i.length,c,m="value"in Aa?Aa.value:Aa.textContent,v=m.length;for(a=0;a<s&&i[a]===m[a];a++);var j=s-a;for(c=1;c<=j&&i[s-c]===m[v-c];c++);return du=m.slice(a,1<c?1-c:void 0)}function pu(a){var i=a.keyCode;return"charCode"in a?(a=a.charCode,a===0&&i===13&&(a=13)):a=i,a===10&&(a=13),32<=a||a===13?a:0}function hu(){return!0}function wb(){return!1}function gn(a){function i(s,c,m,v,j){this._reactName=s,this._targetInst=m,this.type=c,this.nativeEvent=v,this.target=j,this.currentTarget=null;for(var C in a)a.hasOwnProperty(C)&&(s=a[C],this[C]=s?s(v):v[C]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?hu:wb,this.isPropagationStopped=wb,this}return h(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=hu)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=hu)},persist:function(){},isPersistent:hu}),i}var ci={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},mu=gn(ci),yl=h({},ci,{view:0,detail:0}),FM=gn(yl),ap,ip,bl,gu=h({},yl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:lp,button:0,buttons:0,relatedTarget:function(a){return a.relatedTarget===void 0?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){return"movementX"in a?a.movementX:(a!==bl&&(bl&&a.type==="mousemove"?(ap=a.screenX-bl.screenX,ip=a.screenY-bl.screenY):ip=ap=0,bl=a),ap)},movementY:function(a){return"movementY"in a?a.movementY:ip}}),Sb=gn(gu),WM=h({},gu,{dataTransfer:0}),ZM=gn(WM),QM=h({},yl,{relatedTarget:0}),op=gn(QM),JM=h({},ci,{animationName:0,elapsedTime:0,pseudoElement:0}),e4=gn(JM),t4=h({},ci,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),n4=gn(t4),r4=h({},ci,{data:0}),Eb=gn(r4),a4={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},i4={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},o4={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function l4(a){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(a):(a=o4[a])?!!i[a]:!1}function lp(){return l4}var s4=h({},yl,{key:function(a){if(a.key){var i=a4[a.key]||a.key;if(i!=="Unidentified")return i}return a.type==="keypress"?(a=pu(a),a===13?"Enter":String.fromCharCode(a)):a.type==="keydown"||a.type==="keyup"?i4[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:lp,charCode:function(a){return a.type==="keypress"?pu(a):0},keyCode:function(a){return a.type==="keydown"||a.type==="keyup"?a.keyCode:0},which:function(a){return a.type==="keypress"?pu(a):a.type==="keydown"||a.type==="keyup"?a.keyCode:0}}),u4=gn(s4),c4=h({},gu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ab=gn(c4),f4=h({},yl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:lp}),d4=gn(f4),p4=h({},ci,{propertyName:0,elapsedTime:0,pseudoElement:0}),h4=gn(p4),m4=h({},gu,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),g4=gn(m4),v4=h({},ci,{newState:0,oldState:0}),y4=gn(v4),b4=[9,13,27,32],sp=Ir&&"CompositionEvent"in window,xl=null;Ir&&"documentMode"in document&&(xl=document.documentMode);var x4=Ir&&"TextEvent"in window&&!xl,Ob=Ir&&(!sp||xl&&8<xl&&11>=xl),jb=" ",Tb=!1;function Cb(a,i){switch(a){case"keyup":return b4.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function kb(a){return a=a.detail,typeof a=="object"&&"data"in a?a.data:null}var ao=!1;function w4(a,i){switch(a){case"compositionend":return kb(i);case"keypress":return i.which!==32?null:(Tb=!0,jb);case"textInput":return a=i.data,a===jb&&Tb?null:a;default:return null}}function S4(a,i){if(ao)return a==="compositionend"||!sp&&Cb(a,i)?(a=xb(),du=rp=Aa=null,ao=!1,a):null;switch(a){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Ob&&i.locale!=="ko"?null:i.data;default:return null}}var E4={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Mb(a){var i=a&&a.nodeName&&a.nodeName.toLowerCase();return i==="input"?!!E4[a.type]:i==="textarea"}function _b(a,i,s,c){no?ro?ro.push(c):ro=[c]:no=c,i=nc(i,"onChange"),0<i.length&&(s=new mu("onChange","change",null,s,c),a.push({event:s,listeners:i}))}var wl=null,Sl=null;function A4(a){fw(a,0)}function vu(a){var i=ml(a);if(db(i))return a}function Pb(a,i){if(a==="change")return i}var Db=!1;if(Ir){var up;if(Ir){var cp="oninput"in document;if(!cp){var zb=document.createElement("div");zb.setAttribute("oninput","return;"),cp=typeof zb.oninput=="function"}up=cp}else up=!1;Db=up&&(!document.documentMode||9<document.documentMode)}function Rb(){wl&&(wl.detachEvent("onpropertychange",Nb),Sl=wl=null)}function Nb(a){if(a.propertyName==="value"&&vu(Sl)){var i=[];_b(i,Sl,a,ep(a)),bb(A4,i)}}function O4(a,i,s){a==="focusin"?(Rb(),wl=i,Sl=s,wl.attachEvent("onpropertychange",Nb)):a==="focusout"&&Rb()}function j4(a){if(a==="selectionchange"||a==="keyup"||a==="keydown")return vu(Sl)}function T4(a,i){if(a==="click")return vu(i)}function C4(a,i){if(a==="input"||a==="change")return vu(i)}function k4(a,i){return a===i&&(a!==0||1/a===1/i)||a!==a&&i!==i}var jn=typeof Object.is=="function"?Object.is:k4;function El(a,i){if(jn(a,i))return!0;if(typeof a!="object"||a===null||typeof i!="object"||i===null)return!1;var s=Object.keys(a),c=Object.keys(i);if(s.length!==c.length)return!1;for(c=0;c<s.length;c++){var m=s[c];if(!ae.call(i,m)||!jn(a[m],i[m]))return!1}return!0}function $b(a){for(;a&&a.firstChild;)a=a.firstChild;return a}function Lb(a,i){var s=$b(a);a=0;for(var c;s;){if(s.nodeType===3){if(c=a+s.textContent.length,a<=i&&c>=i)return{node:s,offset:i-a};a=c}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=$b(s)}}function Bb(a,i){return a&&i?a===i?!0:a&&a.nodeType===3?!1:i&&i.nodeType===3?Bb(a,i.parentNode):"contains"in a?a.contains(i):a.compareDocumentPosition?!!(a.compareDocumentPosition(i)&16):!1:!1}function Ub(a){a=a!=null&&a.ownerDocument!=null&&a.ownerDocument.defaultView!=null?a.ownerDocument.defaultView:window;for(var i=cu(a.document);i instanceof a.HTMLIFrameElement;){try{var s=typeof i.contentWindow.location.href=="string"}catch{s=!1}if(s)a=i.contentWindow;else break;i=cu(a.document)}return i}function fp(a){var i=a&&a.nodeName&&a.nodeName.toLowerCase();return i&&(i==="input"&&(a.type==="text"||a.type==="search"||a.type==="tel"||a.type==="url"||a.type==="password")||i==="textarea"||a.contentEditable==="true")}var M4=Ir&&"documentMode"in document&&11>=document.documentMode,io=null,dp=null,Al=null,pp=!1;function Ib(a,i,s){var c=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;pp||io==null||io!==cu(c)||(c=io,"selectionStart"in c&&fp(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Al&&El(Al,c)||(Al=c,c=nc(dp,"onSelect"),0<c.length&&(i=new mu("onSelect","select",null,i,s),a.push({event:i,listeners:c}),i.target=io)))}function fi(a,i){var s={};return s[a.toLowerCase()]=i.toLowerCase(),s["Webkit"+a]="webkit"+i,s["Moz"+a]="moz"+i,s}var oo={animationend:fi("Animation","AnimationEnd"),animationiteration:fi("Animation","AnimationIteration"),animationstart:fi("Animation","AnimationStart"),transitionrun:fi("Transition","TransitionRun"),transitionstart:fi("Transition","TransitionStart"),transitioncancel:fi("Transition","TransitionCancel"),transitionend:fi("Transition","TransitionEnd")},hp={},qb={};Ir&&(qb=document.createElement("div").style,"AnimationEvent"in window||(delete oo.animationend.animation,delete oo.animationiteration.animation,delete oo.animationstart.animation),"TransitionEvent"in window||delete oo.transitionend.transition);function di(a){if(hp[a])return hp[a];if(!oo[a])return a;var i=oo[a],s;for(s in i)if(i.hasOwnProperty(s)&&s in qb)return hp[a]=i[s];return a}var Hb=di("animationend"),Yb=di("animationiteration"),Kb=di("animationstart"),_4=di("transitionrun"),P4=di("transitionstart"),D4=di("transitioncancel"),Gb=di("transitionend"),Xb=new Map,mp="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");mp.push("scrollEnd");function ur(a,i){Xb.set(a,i),ui(i,[a])}var Vb=new WeakMap;function Kn(a,i){if(typeof a=="object"&&a!==null){var s=Vb.get(a);return s!==void 0?s:(i={value:a,source:i,stack:cb(i)},Vb.set(a,i),i)}return{value:a,source:i,stack:cb(i)}}var Gn=[],lo=0,gp=0;function yu(){for(var a=lo,i=gp=lo=0;i<a;){var s=Gn[i];Gn[i++]=null;var c=Gn[i];Gn[i++]=null;var m=Gn[i];Gn[i++]=null;var v=Gn[i];if(Gn[i++]=null,c!==null&&m!==null){var j=c.pending;j===null?m.next=m:(m.next=j.next,j.next=m),c.pending=m}v!==0&&Fb(s,m,v)}}function bu(a,i,s,c){Gn[lo++]=a,Gn[lo++]=i,Gn[lo++]=s,Gn[lo++]=c,gp|=c,a.lanes|=c,a=a.alternate,a!==null&&(a.lanes|=c)}function vp(a,i,s,c){return bu(a,i,s,c),xu(a)}function so(a,i){return bu(a,null,null,i),xu(a)}function Fb(a,i,s){a.lanes|=s;var c=a.alternate;c!==null&&(c.lanes|=s);for(var m=!1,v=a.return;v!==null;)v.childLanes|=s,c=v.alternate,c!==null&&(c.childLanes|=s),v.tag===22&&(a=v.stateNode,a===null||a._visibility&1||(m=!0)),a=v,v=v.return;return a.tag===3?(v=a.stateNode,m&&i!==null&&(m=31-Ce(s),a=v.hiddenUpdates,c=a[m],c===null?a[m]=[i]:c.push(i),i.lane=s|536870912),v):null}function xu(a){if(50<Fl)throw Fl=0,Eh=null,Error(r(185));for(var i=a.return;i!==null;)a=i,i=a.return;return a.tag===3?a.stateNode:null}var uo={};function z4(a,i,s,c){this.tag=a,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Tn(a,i,s,c){return new z4(a,i,s,c)}function yp(a){return a=a.prototype,!(!a||!a.isReactComponent)}function qr(a,i){var s=a.alternate;return s===null?(s=Tn(a.tag,i,a.key,a.mode),s.elementType=a.elementType,s.type=a.type,s.stateNode=a.stateNode,s.alternate=a,a.alternate=s):(s.pendingProps=i,s.type=a.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=a.flags&65011712,s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,i=a.dependencies,s.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},s.sibling=a.sibling,s.index=a.index,s.ref=a.ref,s.refCleanup=a.refCleanup,s}function Wb(a,i){a.flags&=65011714;var s=a.alternate;return s===null?(a.childLanes=0,a.lanes=i,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=s.childLanes,a.lanes=s.lanes,a.child=s.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=s.memoizedProps,a.memoizedState=s.memoizedState,a.updateQueue=s.updateQueue,a.type=s.type,i=s.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),a}function wu(a,i,s,c,m,v){var j=0;if(c=a,typeof a=="function")yp(a)&&(j=1);else if(typeof a=="string")j=N3(a,s,Le.current)?26:a==="html"||a==="head"||a==="body"?27:5;else e:switch(a){case J:return a=Tn(31,s,i,m),a.elementType=J,a.lanes=v,a;case E:return pi(s.children,m,v,i);case S:j=8,m|=24;break;case A:return a=Tn(12,s,i,m|2),a.elementType=A,a.lanes=v,a;case _:return a=Tn(13,s,i,m),a.elementType=_,a.lanes=v,a;case z:return a=Tn(19,s,i,m),a.elementType=z,a.lanes=v,a;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case T:case k:j=10;break e;case M:j=9;break e;case P:j=11;break e;case R:j=14;break e;case q:j=16,c=null;break e}j=29,s=Error(r(130,a===null?"null":typeof a,"")),c=null}return i=Tn(j,s,i,m),i.elementType=a,i.type=c,i.lanes=v,i}function pi(a,i,s,c){return a=Tn(7,a,c,i),a.lanes=s,a}function bp(a,i,s){return a=Tn(6,a,null,i),a.lanes=s,a}function xp(a,i,s){return i=Tn(4,a.children!==null?a.children:[],a.key,i),i.lanes=s,i.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation},i}var co=[],fo=0,Su=null,Eu=0,Xn=[],Vn=0,hi=null,Hr=1,Yr="";function mi(a,i){co[fo++]=Eu,co[fo++]=Su,Su=a,Eu=i}function Zb(a,i,s){Xn[Vn++]=Hr,Xn[Vn++]=Yr,Xn[Vn++]=hi,hi=a;var c=Hr;a=Yr;var m=32-Ce(c)-1;c&=~(1<<m),s+=1;var v=32-Ce(i)+m;if(30<v){var j=m-m%5;v=(c&(1<<j)-1).toString(32),c>>=j,m-=j,Hr=1<<32-Ce(i)+m|s<<m|c,Yr=v+a}else Hr=1<<v|s<<m|c,Yr=a}function wp(a){a.return!==null&&(mi(a,1),Zb(a,1,0))}function Sp(a){for(;a===Su;)Su=co[--fo],co[fo]=null,Eu=co[--fo],co[fo]=null;for(;a===hi;)hi=Xn[--Vn],Xn[Vn]=null,Yr=Xn[--Vn],Xn[Vn]=null,Hr=Xn[--Vn],Xn[Vn]=null}var on=null,bt=null,Ye=!1,gi=null,Er=!1,Ep=Error(r(519));function vi(a){var i=Error(r(418,""));throw Tl(Kn(i,a)),Ep}function Qb(a){var i=a.stateNode,s=a.type,c=a.memoizedProps;switch(i[en]=a,i[mn]=c,s){case"dialog":Ne("cancel",i),Ne("close",i);break;case"iframe":case"object":case"embed":Ne("load",i);break;case"video":case"audio":for(s=0;s<Zl.length;s++)Ne(Zl[s],i);break;case"source":Ne("error",i);break;case"img":case"image":case"link":Ne("error",i),Ne("load",i);break;case"details":Ne("toggle",i);break;case"input":Ne("invalid",i),pb(i,c.value,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name,!0),uu(i);break;case"select":Ne("invalid",i);break;case"textarea":Ne("invalid",i),mb(i,c.value,c.defaultValue,c.children),uu(i)}s=c.children,typeof s!="string"&&typeof s!="number"&&typeof s!="bigint"||i.textContent===""+s||c.suppressHydrationWarning===!0||mw(i.textContent,s)?(c.popover!=null&&(Ne("beforetoggle",i),Ne("toggle",i)),c.onScroll!=null&&Ne("scroll",i),c.onScrollEnd!=null&&Ne("scrollend",i),c.onClick!=null&&(i.onclick=rc),i=!0):i=!1,i||vi(a)}function Jb(a){for(on=a.return;on;)switch(on.tag){case 5:case 13:Er=!1;return;case 27:case 3:Er=!0;return;default:on=on.return}}function Ol(a){if(a!==on)return!1;if(!Ye)return Jb(a),Ye=!0,!1;var i=a.tag,s;if((s=i!==3&&i!==27)&&((s=i===5)&&(s=a.type,s=!(s!=="form"&&s!=="button")||Bh(a.type,a.memoizedProps)),s=!s),s&&bt&&vi(a),Jb(a),i===13){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(r(317));e:{for(a=a.nextSibling,i=0;a;){if(a.nodeType===8)if(s=a.data,s==="/$"){if(i===0){bt=fr(a.nextSibling);break e}i--}else s!=="$"&&s!=="$!"&&s!=="$?"||i++;a=a.nextSibling}bt=null}}else i===27?(i=bt,Ua(a.type)?(a=Hh,Hh=null,bt=a):bt=i):bt=on?fr(a.stateNode.nextSibling):null;return!0}function jl(){bt=on=null,Ye=!1}function ex(){var a=gi;return a!==null&&(bn===null?bn=a:bn.push.apply(bn,a),gi=null),a}function Tl(a){gi===null?gi=[a]:gi.push(a)}var Ap=Ue(null),yi=null,Kr=null;function Oa(a,i,s){ke(Ap,i._currentValue),i._currentValue=s}function Gr(a){a._currentValue=Ap.current,we(Ap)}function Op(a,i,s){for(;a!==null;){var c=a.alternate;if((a.childLanes&i)!==i?(a.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),a===s)break;a=a.return}}function jp(a,i,s,c){var m=a.child;for(m!==null&&(m.return=a);m!==null;){var v=m.dependencies;if(v!==null){var j=m.child;v=v.firstContext;e:for(;v!==null;){var C=v;v=m;for(var D=0;D<i.length;D++)if(C.context===i[D]){v.lanes|=s,C=v.alternate,C!==null&&(C.lanes|=s),Op(v.return,s,a),c||(j=null);break e}v=C.next}}else if(m.tag===18){if(j=m.return,j===null)throw Error(r(341));j.lanes|=s,v=j.alternate,v!==null&&(v.lanes|=s),Op(j,s,a),j=null}else j=m.child;if(j!==null)j.return=m;else for(j=m;j!==null;){if(j===a){j=null;break}if(m=j.sibling,m!==null){m.return=j.return,j=m;break}j=j.return}m=j}}function Cl(a,i,s,c){a=null;for(var m=i,v=!1;m!==null;){if(!v){if((m.flags&524288)!==0)v=!0;else if((m.flags&262144)!==0)break}if(m.tag===10){var j=m.alternate;if(j===null)throw Error(r(387));if(j=j.memoizedProps,j!==null){var C=m.type;jn(m.pendingProps.value,j.value)||(a!==null?a.push(C):a=[C])}}else if(m===In.current){if(j=m.alternate,j===null)throw Error(r(387));j.memoizedState.memoizedState!==m.memoizedState.memoizedState&&(a!==null?a.push(rs):a=[rs])}m=m.return}a!==null&&jp(i,a,s,c),i.flags|=262144}function Au(a){for(a=a.firstContext;a!==null;){if(!jn(a.context._currentValue,a.memoizedValue))return!0;a=a.next}return!1}function bi(a){yi=a,Kr=null,a=a.dependencies,a!==null&&(a.firstContext=null)}function tn(a){return tx(yi,a)}function Ou(a,i){return yi===null&&bi(a),tx(a,i)}function tx(a,i){var s=i._currentValue;if(i={context:i,memoizedValue:s,next:null},Kr===null){if(a===null)throw Error(r(308));Kr=i,a.dependencies={lanes:0,firstContext:i},a.flags|=524288}else Kr=Kr.next=i;return s}var R4=typeof AbortController<"u"?AbortController:function(){var a=[],i=this.signal={aborted:!1,addEventListener:function(s,c){a.push(c)}};this.abort=function(){i.aborted=!0,a.forEach(function(s){return s()})}},N4=e.unstable_scheduleCallback,$4=e.unstable_NormalPriority,Mt={$$typeof:k,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Tp(){return{controller:new R4,data:new Map,refCount:0}}function kl(a){a.refCount--,a.refCount===0&&N4($4,function(){a.controller.abort()})}var Ml=null,Cp=0,po=0,ho=null;function L4(a,i){if(Ml===null){var s=Ml=[];Cp=0,po=Mh(),ho={status:"pending",value:void 0,then:function(c){s.push(c)}}}return Cp++,i.then(nx,nx),i}function nx(){if(--Cp===0&&Ml!==null){ho!==null&&(ho.status="fulfilled");var a=Ml;Ml=null,po=0,ho=null;for(var i=0;i<a.length;i++)(0,a[i])()}}function B4(a,i){var s=[],c={status:"pending",value:null,reason:null,then:function(m){s.push(m)}};return a.then(function(){c.status="fulfilled",c.value=i;for(var m=0;m<s.length;m++)(0,s[m])(i)},function(m){for(c.status="rejected",c.reason=m,m=0;m<s.length;m++)(0,s[m])(void 0)}),c}var rx=$.S;$.S=function(a,i){typeof i=="object"&&i!==null&&typeof i.then=="function"&&L4(a,i),rx!==null&&rx(a,i)};var xi=Ue(null);function kp(){var a=xi.current;return a!==null?a:it.pooledCache}function ju(a,i){i===null?ke(xi,xi.current):ke(xi,i.pool)}function ax(){var a=kp();return a===null?null:{parent:Mt._currentValue,pool:a}}var _l=Error(r(460)),ix=Error(r(474)),Tu=Error(r(542)),Mp={then:function(){}};function ox(a){return a=a.status,a==="fulfilled"||a==="rejected"}function Cu(){}function lx(a,i,s){switch(s=a[s],s===void 0?a.push(i):s!==i&&(i.then(Cu,Cu),i=s),i.status){case"fulfilled":return i.value;case"rejected":throw a=i.reason,ux(a),a;default:if(typeof i.status=="string")i.then(Cu,Cu);else{if(a=it,a!==null&&100<a.shellSuspendCounter)throw Error(r(482));a=i,a.status="pending",a.then(function(c){if(i.status==="pending"){var m=i;m.status="fulfilled",m.value=c}},function(c){if(i.status==="pending"){var m=i;m.status="rejected",m.reason=c}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw a=i.reason,ux(a),a}throw Pl=i,_l}}var Pl=null;function sx(){if(Pl===null)throw Error(r(459));var a=Pl;return Pl=null,a}function ux(a){if(a===_l||a===Tu)throw Error(r(483))}var ja=!1;function _p(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Pp(a,i){a=a.updateQueue,i.updateQueue===a&&(i.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,callbacks:null})}function Ta(a){return{lane:a,tag:0,payload:null,callback:null,next:null}}function Ca(a,i,s){var c=a.updateQueue;if(c===null)return null;if(c=c.shared,(Xe&2)!==0){var m=c.pending;return m===null?i.next=i:(i.next=m.next,m.next=i),c.pending=i,i=xu(a),Fb(a,null,s),i}return bu(a,c,i,s),xu(a)}function Dl(a,i,s){if(i=i.updateQueue,i!==null&&(i=i.shared,(s&4194048)!==0)){var c=i.lanes;c&=a.pendingLanes,s|=c,i.lanes=s,Xi(a,s)}}function Dp(a,i){var s=a.updateQueue,c=a.alternate;if(c!==null&&(c=c.updateQueue,s===c)){var m=null,v=null;if(s=s.firstBaseUpdate,s!==null){do{var j={lane:s.lane,tag:s.tag,payload:s.payload,callback:null,next:null};v===null?m=v=j:v=v.next=j,s=s.next}while(s!==null);v===null?m=v=i:v=v.next=i}else m=v=i;s={baseState:c.baseState,firstBaseUpdate:m,lastBaseUpdate:v,shared:c.shared,callbacks:c.callbacks},a.updateQueue=s;return}a=s.lastBaseUpdate,a===null?s.firstBaseUpdate=i:a.next=i,s.lastBaseUpdate=i}var zp=!1;function zl(){if(zp){var a=ho;if(a!==null)throw a}}function Rl(a,i,s,c){zp=!1;var m=a.updateQueue;ja=!1;var v=m.firstBaseUpdate,j=m.lastBaseUpdate,C=m.shared.pending;if(C!==null){m.shared.pending=null;var D=C,U=D.next;D.next=null,j===null?v=U:j.next=U,j=D;var F=a.alternate;F!==null&&(F=F.updateQueue,C=F.lastBaseUpdate,C!==j&&(C===null?F.firstBaseUpdate=U:C.next=U,F.lastBaseUpdate=D))}if(v!==null){var ee=m.baseState;j=0,F=U=D=null,C=v;do{var I=C.lane&-536870913,H=I!==C.lane;if(H?(Be&I)===I:(c&I)===I){I!==0&&I===po&&(zp=!0),F!==null&&(F=F.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});e:{var je=a,Ee=C;I=i;var Je=s;switch(Ee.tag){case 1:if(je=Ee.payload,typeof je=="function"){ee=je.call(Je,ee,I);break e}ee=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=Ee.payload,I=typeof je=="function"?je.call(Je,ee,I):je,I==null)break e;ee=h({},ee,I);break e;case 2:ja=!0}}I=C.callback,I!==null&&(a.flags|=64,H&&(a.flags|=8192),H=m.callbacks,H===null?m.callbacks=[I]:H.push(I))}else H={lane:I,tag:C.tag,payload:C.payload,callback:C.callback,next:null},F===null?(U=F=H,D=ee):F=F.next=H,j|=I;if(C=C.next,C===null){if(C=m.shared.pending,C===null)break;H=C,C=H.next,H.next=null,m.lastBaseUpdate=H,m.shared.pending=null}}while(!0);F===null&&(D=ee),m.baseState=D,m.firstBaseUpdate=U,m.lastBaseUpdate=F,v===null&&(m.shared.lanes=0),Na|=j,a.lanes=j,a.memoizedState=ee}}function cx(a,i){if(typeof a!="function")throw Error(r(191,a));a.call(i)}function fx(a,i){var s=a.callbacks;if(s!==null)for(a.callbacks=null,a=0;a<s.length;a++)cx(s[a],i)}var mo=Ue(null),ku=Ue(0);function dx(a,i){a=Jr,ke(ku,a),ke(mo,i),Jr=a|i.baseLanes}function Rp(){ke(ku,Jr),ke(mo,mo.current)}function Np(){Jr=ku.current,we(mo),we(ku)}var ka=0,Pe=null,Ze=null,Ot=null,Mu=!1,go=!1,wi=!1,_u=0,Nl=0,vo=null,U4=0;function wt(){throw Error(r(321))}function $p(a,i){if(i===null)return!1;for(var s=0;s<i.length&&s<a.length;s++)if(!jn(a[s],i[s]))return!1;return!0}function Lp(a,i,s,c,m,v){return ka=v,Pe=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,$.H=a===null||a.memoizedState===null?Fx:Wx,wi=!1,v=s(c,m),wi=!1,go&&(v=hx(i,s,c,m)),px(a),v}function px(a){$.H=$u;var i=Ze!==null&&Ze.next!==null;if(ka=0,Ot=Ze=Pe=null,Mu=!1,Nl=0,vo=null,i)throw Error(r(300));a===null||Bt||(a=a.dependencies,a!==null&&Au(a)&&(Bt=!0))}function hx(a,i,s,c){Pe=a;var m=0;do{if(go&&(vo=null),Nl=0,go=!1,25<=m)throw Error(r(301));if(m+=1,Ot=Ze=null,a.updateQueue!=null){var v=a.updateQueue;v.lastEffect=null,v.events=null,v.stores=null,v.memoCache!=null&&(v.memoCache.index=0)}$.H=X4,v=i(s,c)}while(go);return v}function I4(){var a=$.H,i=a.useState()[0];return i=typeof i.then=="function"?$l(i):i,a=a.useState()[0],(Ze!==null?Ze.memoizedState:null)!==a&&(Pe.flags|=1024),i}function Bp(){var a=_u!==0;return _u=0,a}function Up(a,i,s){i.updateQueue=a.updateQueue,i.flags&=-2053,a.lanes&=~s}function Ip(a){if(Mu){for(a=a.memoizedState;a!==null;){var i=a.queue;i!==null&&(i.pending=null),a=a.next}Mu=!1}ka=0,Ot=Ze=Pe=null,go=!1,Nl=_u=0,vo=null}function vn(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ot===null?Pe.memoizedState=Ot=a:Ot=Ot.next=a,Ot}function jt(){if(Ze===null){var a=Pe.alternate;a=a!==null?a.memoizedState:null}else a=Ze.next;var i=Ot===null?Pe.memoizedState:Ot.next;if(i!==null)Ot=i,Ze=a;else{if(a===null)throw Pe.alternate===null?Error(r(467)):Error(r(310));Ze=a,a={memoizedState:Ze.memoizedState,baseState:Ze.baseState,baseQueue:Ze.baseQueue,queue:Ze.queue,next:null},Ot===null?Pe.memoizedState=Ot=a:Ot=Ot.next=a}return Ot}function qp(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $l(a){var i=Nl;return Nl+=1,vo===null&&(vo=[]),a=lx(vo,a,i),i=Pe,(Ot===null?i.memoizedState:Ot.next)===null&&(i=i.alternate,$.H=i===null||i.memoizedState===null?Fx:Wx),a}function Pu(a){if(a!==null&&typeof a=="object"){if(typeof a.then=="function")return $l(a);if(a.$$typeof===k)return tn(a)}throw Error(r(438,String(a)))}function Hp(a){var i=null,s=Pe.updateQueue;if(s!==null&&(i=s.memoCache),i==null){var c=Pe.alternate;c!==null&&(c=c.updateQueue,c!==null&&(c=c.memoCache,c!=null&&(i={data:c.data.map(function(m){return m.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),s===null&&(s=qp(),Pe.updateQueue=s),s.memoCache=i,s=i.data[i.index],s===void 0)for(s=i.data[i.index]=Array(a),c=0;c<a;c++)s[c]=re;return i.index++,s}function Xr(a,i){return typeof i=="function"?i(a):i}function Du(a){var i=jt();return Yp(i,Ze,a)}function Yp(a,i,s){var c=a.queue;if(c===null)throw Error(r(311));c.lastRenderedReducer=s;var m=a.baseQueue,v=c.pending;if(v!==null){if(m!==null){var j=m.next;m.next=v.next,v.next=j}i.baseQueue=m=v,c.pending=null}if(v=a.baseState,m===null)a.memoizedState=v;else{i=m.next;var C=j=null,D=null,U=i,F=!1;do{var ee=U.lane&-536870913;if(ee!==U.lane?(Be&ee)===ee:(ka&ee)===ee){var I=U.revertLane;if(I===0)D!==null&&(D=D.next={lane:0,revertLane:0,action:U.action,hasEagerState:U.hasEagerState,eagerState:U.eagerState,next:null}),ee===po&&(F=!0);else if((ka&I)===I){U=U.next,I===po&&(F=!0);continue}else ee={lane:0,revertLane:U.revertLane,action:U.action,hasEagerState:U.hasEagerState,eagerState:U.eagerState,next:null},D===null?(C=D=ee,j=v):D=D.next=ee,Pe.lanes|=I,Na|=I;ee=U.action,wi&&s(v,ee),v=U.hasEagerState?U.eagerState:s(v,ee)}else I={lane:ee,revertLane:U.revertLane,action:U.action,hasEagerState:U.hasEagerState,eagerState:U.eagerState,next:null},D===null?(C=D=I,j=v):D=D.next=I,Pe.lanes|=ee,Na|=ee;U=U.next}while(U!==null&&U!==i);if(D===null?j=v:D.next=C,!jn(v,a.memoizedState)&&(Bt=!0,F&&(s=ho,s!==null)))throw s;a.memoizedState=v,a.baseState=j,a.baseQueue=D,c.lastRenderedState=v}return m===null&&(c.lanes=0),[a.memoizedState,c.dispatch]}function Kp(a){var i=jt(),s=i.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var c=s.dispatch,m=s.pending,v=i.memoizedState;if(m!==null){s.pending=null;var j=m=m.next;do v=a(v,j.action),j=j.next;while(j!==m);jn(v,i.memoizedState)||(Bt=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),s.lastRenderedState=v}return[v,c]}function mx(a,i,s){var c=Pe,m=jt(),v=Ye;if(v){if(s===void 0)throw Error(r(407));s=s()}else s=i();var j=!jn((Ze||m).memoizedState,s);j&&(m.memoizedState=s,Bt=!0),m=m.queue;var C=yx.bind(null,c,m,a);if(Ll(2048,8,C,[a]),m.getSnapshot!==i||j||Ot!==null&&Ot.memoizedState.tag&1){if(c.flags|=2048,yo(9,zu(),vx.bind(null,c,m,s,i),null),it===null)throw Error(r(349));v||(ka&124)!==0||gx(c,i,s)}return s}function gx(a,i,s){a.flags|=16384,a={getSnapshot:i,value:s},i=Pe.updateQueue,i===null?(i=qp(),Pe.updateQueue=i,i.stores=[a]):(s=i.stores,s===null?i.stores=[a]:s.push(a))}function vx(a,i,s,c){i.value=s,i.getSnapshot=c,bx(i)&&xx(a)}function yx(a,i,s){return s(function(){bx(i)&&xx(a)})}function bx(a){var i=a.getSnapshot;a=a.value;try{var s=i();return!jn(a,s)}catch{return!0}}function xx(a){var i=so(a,2);i!==null&&Pn(i,a,2)}function Gp(a){var i=vn();if(typeof a=="function"){var s=a;if(a=s(),wi){me(!0);try{s()}finally{me(!1)}}}return i.memoizedState=i.baseState=a,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xr,lastRenderedState:a},i}function wx(a,i,s,c){return a.baseState=s,Yp(a,Ze,typeof c=="function"?c:Xr)}function q4(a,i,s,c,m){if(Nu(a))throw Error(r(485));if(a=i.action,a!==null){var v={payload:m,action:a,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(j){v.listeners.push(j)}};$.T!==null?s(!0):v.isTransition=!1,c(v),s=i.pending,s===null?(v.next=i.pending=v,Sx(i,v)):(v.next=s.next,i.pending=s.next=v)}}function Sx(a,i){var s=i.action,c=i.payload,m=a.state;if(i.isTransition){var v=$.T,j={};$.T=j;try{var C=s(m,c),D=$.S;D!==null&&D(j,C),Ex(a,i,C)}catch(U){Xp(a,i,U)}finally{$.T=v}}else try{v=s(m,c),Ex(a,i,v)}catch(U){Xp(a,i,U)}}function Ex(a,i,s){s!==null&&typeof s=="object"&&typeof s.then=="function"?s.then(function(c){Ax(a,i,c)},function(c){return Xp(a,i,c)}):Ax(a,i,s)}function Ax(a,i,s){i.status="fulfilled",i.value=s,Ox(i),a.state=s,i=a.pending,i!==null&&(s=i.next,s===i?a.pending=null:(s=s.next,i.next=s,Sx(a,s)))}function Xp(a,i,s){var c=a.pending;if(a.pending=null,c!==null){c=c.next;do i.status="rejected",i.reason=s,Ox(i),i=i.next;while(i!==c)}a.action=null}function Ox(a){a=a.listeners;for(var i=0;i<a.length;i++)(0,a[i])()}function jx(a,i){return i}function Tx(a,i){if(Ye){var s=it.formState;if(s!==null){e:{var c=Pe;if(Ye){if(bt){t:{for(var m=bt,v=Er;m.nodeType!==8;){if(!v){m=null;break t}if(m=fr(m.nextSibling),m===null){m=null;break t}}v=m.data,m=v==="F!"||v==="F"?m:null}if(m){bt=fr(m.nextSibling),c=m.data==="F!";break e}}vi(c)}c=!1}c&&(i=s[0])}}return s=vn(),s.memoizedState=s.baseState=i,c={pending:null,lanes:0,dispatch:null,lastRenderedReducer:jx,lastRenderedState:i},s.queue=c,s=Gx.bind(null,Pe,c),c.dispatch=s,c=Gp(!1),v=Qp.bind(null,Pe,!1,c.queue),c=vn(),m={state:i,dispatch:null,action:a,pending:null},c.queue=m,s=q4.bind(null,Pe,m,v,s),m.dispatch=s,c.memoizedState=a,[i,s,!1]}function Cx(a){var i=jt();return kx(i,Ze,a)}function kx(a,i,s){if(i=Yp(a,i,jx)[0],a=Du(Xr)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var c=$l(i)}catch(j){throw j===_l?Tu:j}else c=i;i=jt();var m=i.queue,v=m.dispatch;return s!==i.memoizedState&&(Pe.flags|=2048,yo(9,zu(),H4.bind(null,m,s),null)),[c,v,a]}function H4(a,i){a.action=i}function Mx(a){var i=jt(),s=Ze;if(s!==null)return kx(i,s,a);jt(),i=i.memoizedState,s=jt();var c=s.queue.dispatch;return s.memoizedState=a,[i,c,!1]}function yo(a,i,s,c){return a={tag:a,create:s,deps:c,inst:i,next:null},i=Pe.updateQueue,i===null&&(i=qp(),Pe.updateQueue=i),s=i.lastEffect,s===null?i.lastEffect=a.next=a:(c=s.next,s.next=a,a.next=c,i.lastEffect=a),a}function zu(){return{destroy:void 0,resource:void 0}}function _x(){return jt().memoizedState}function Ru(a,i,s,c){var m=vn();c=c===void 0?null:c,Pe.flags|=a,m.memoizedState=yo(1|i,zu(),s,c)}function Ll(a,i,s,c){var m=jt();c=c===void 0?null:c;var v=m.memoizedState.inst;Ze!==null&&c!==null&&$p(c,Ze.memoizedState.deps)?m.memoizedState=yo(i,v,s,c):(Pe.flags|=a,m.memoizedState=yo(1|i,v,s,c))}function Px(a,i){Ru(8390656,8,a,i)}function Dx(a,i){Ll(2048,8,a,i)}function zx(a,i){return Ll(4,2,a,i)}function Rx(a,i){return Ll(4,4,a,i)}function Nx(a,i){if(typeof i=="function"){a=a();var s=i(a);return function(){typeof s=="function"?s():i(null)}}if(i!=null)return a=a(),i.current=a,function(){i.current=null}}function $x(a,i,s){s=s!=null?s.concat([a]):null,Ll(4,4,Nx.bind(null,i,a),s)}function Vp(){}function Lx(a,i){var s=jt();i=i===void 0?null:i;var c=s.memoizedState;return i!==null&&$p(i,c[1])?c[0]:(s.memoizedState=[a,i],a)}function Bx(a,i){var s=jt();i=i===void 0?null:i;var c=s.memoizedState;if(i!==null&&$p(i,c[1]))return c[0];if(c=a(),wi){me(!0);try{a()}finally{me(!1)}}return s.memoizedState=[c,i],c}function Fp(a,i,s){return s===void 0||(ka&1073741824)!==0?a.memoizedState=i:(a.memoizedState=s,a=q1(),Pe.lanes|=a,Na|=a,s)}function Ux(a,i,s,c){return jn(s,i)?s:mo.current!==null?(a=Fp(a,s,c),jn(a,i)||(Bt=!0),a):(ka&42)===0?(Bt=!0,a.memoizedState=s):(a=q1(),Pe.lanes|=a,Na|=a,i)}function Ix(a,i,s,c,m){var v=G.p;G.p=v!==0&&8>v?v:8;var j=$.T,C={};$.T=C,Qp(a,!1,i,s);try{var D=m(),U=$.S;if(U!==null&&U(C,D),D!==null&&typeof D=="object"&&typeof D.then=="function"){var F=B4(D,c);Bl(a,i,F,_n(a))}else Bl(a,i,c,_n(a))}catch(ee){Bl(a,i,{then:function(){},status:"rejected",reason:ee},_n())}finally{G.p=v,$.T=j}}function Y4(){}function Wp(a,i,s,c){if(a.tag!==5)throw Error(r(476));var m=qx(a).queue;Ix(a,m,i,ie,s===null?Y4:function(){return Hx(a),s(c)})}function qx(a){var i=a.memoizedState;if(i!==null)return i;i={memoizedState:ie,baseState:ie,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xr,lastRenderedState:ie},next:null};var s={};return i.next={memoizedState:s,baseState:s,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xr,lastRenderedState:s},next:null},a.memoizedState=i,a=a.alternate,a!==null&&(a.memoizedState=i),i}function Hx(a){var i=qx(a).next.queue;Bl(a,i,{},_n())}function Zp(){return tn(rs)}function Yx(){return jt().memoizedState}function Kx(){return jt().memoizedState}function K4(a){for(var i=a.return;i!==null;){switch(i.tag){case 24:case 3:var s=_n();a=Ta(s);var c=Ca(i,a,s);c!==null&&(Pn(c,i,s),Dl(c,i,s)),i={cache:Tp()},a.payload=i;return}i=i.return}}function G4(a,i,s){var c=_n();s={lane:c,revertLane:0,action:s,hasEagerState:!1,eagerState:null,next:null},Nu(a)?Xx(i,s):(s=vp(a,i,s,c),s!==null&&(Pn(s,a,c),Vx(s,i,c)))}function Gx(a,i,s){var c=_n();Bl(a,i,s,c)}function Bl(a,i,s,c){var m={lane:c,revertLane:0,action:s,hasEagerState:!1,eagerState:null,next:null};if(Nu(a))Xx(i,m);else{var v=a.alternate;if(a.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var j=i.lastRenderedState,C=v(j,s);if(m.hasEagerState=!0,m.eagerState=C,jn(C,j))return bu(a,i,m,0),it===null&&yu(),!1}catch{}finally{}if(s=vp(a,i,m,c),s!==null)return Pn(s,a,c),Vx(s,i,c),!0}return!1}function Qp(a,i,s,c){if(c={lane:2,revertLane:Mh(),action:c,hasEagerState:!1,eagerState:null,next:null},Nu(a)){if(i)throw Error(r(479))}else i=vp(a,s,c,2),i!==null&&Pn(i,a,2)}function Nu(a){var i=a.alternate;return a===Pe||i!==null&&i===Pe}function Xx(a,i){go=Mu=!0;var s=a.pending;s===null?i.next=i:(i.next=s.next,s.next=i),a.pending=i}function Vx(a,i,s){if((s&4194048)!==0){var c=i.lanes;c&=a.pendingLanes,s|=c,i.lanes=s,Xi(a,s)}}var $u={readContext:tn,use:Pu,useCallback:wt,useContext:wt,useEffect:wt,useImperativeHandle:wt,useLayoutEffect:wt,useInsertionEffect:wt,useMemo:wt,useReducer:wt,useRef:wt,useState:wt,useDebugValue:wt,useDeferredValue:wt,useTransition:wt,useSyncExternalStore:wt,useId:wt,useHostTransitionStatus:wt,useFormState:wt,useActionState:wt,useOptimistic:wt,useMemoCache:wt,useCacheRefresh:wt},Fx={readContext:tn,use:Pu,useCallback:function(a,i){return vn().memoizedState=[a,i===void 0?null:i],a},useContext:tn,useEffect:Px,useImperativeHandle:function(a,i,s){s=s!=null?s.concat([a]):null,Ru(4194308,4,Nx.bind(null,i,a),s)},useLayoutEffect:function(a,i){return Ru(4194308,4,a,i)},useInsertionEffect:function(a,i){Ru(4,2,a,i)},useMemo:function(a,i){var s=vn();i=i===void 0?null:i;var c=a();if(wi){me(!0);try{a()}finally{me(!1)}}return s.memoizedState=[c,i],c},useReducer:function(a,i,s){var c=vn();if(s!==void 0){var m=s(i);if(wi){me(!0);try{s(i)}finally{me(!1)}}}else m=i;return c.memoizedState=c.baseState=m,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:m},c.queue=a,a=a.dispatch=G4.bind(null,Pe,a),[c.memoizedState,a]},useRef:function(a){var i=vn();return a={current:a},i.memoizedState=a},useState:function(a){a=Gp(a);var i=a.queue,s=Gx.bind(null,Pe,i);return i.dispatch=s,[a.memoizedState,s]},useDebugValue:Vp,useDeferredValue:function(a,i){var s=vn();return Fp(s,a,i)},useTransition:function(){var a=Gp(!1);return a=Ix.bind(null,Pe,a.queue,!0,!1),vn().memoizedState=a,[!1,a]},useSyncExternalStore:function(a,i,s){var c=Pe,m=vn();if(Ye){if(s===void 0)throw Error(r(407));s=s()}else{if(s=i(),it===null)throw Error(r(349));(Be&124)!==0||gx(c,i,s)}m.memoizedState=s;var v={value:s,getSnapshot:i};return m.queue=v,Px(yx.bind(null,c,v,a),[a]),c.flags|=2048,yo(9,zu(),vx.bind(null,c,v,s,i),null),s},useId:function(){var a=vn(),i=it.identifierPrefix;if(Ye){var s=Yr,c=Hr;s=(c&~(1<<32-Ce(c)-1)).toString(32)+s,i="«"+i+"R"+s,s=_u++,0<s&&(i+="H"+s.toString(32)),i+="»"}else s=U4++,i="«"+i+"r"+s.toString(32)+"»";return a.memoizedState=i},useHostTransitionStatus:Zp,useFormState:Tx,useActionState:Tx,useOptimistic:function(a){var i=vn();i.memoizedState=i.baseState=a;var s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=s,i=Qp.bind(null,Pe,!0,s),s.dispatch=i,[a,i]},useMemoCache:Hp,useCacheRefresh:function(){return vn().memoizedState=K4.bind(null,Pe)}},Wx={readContext:tn,use:Pu,useCallback:Lx,useContext:tn,useEffect:Dx,useImperativeHandle:$x,useInsertionEffect:zx,useLayoutEffect:Rx,useMemo:Bx,useReducer:Du,useRef:_x,useState:function(){return Du(Xr)},useDebugValue:Vp,useDeferredValue:function(a,i){var s=jt();return Ux(s,Ze.memoizedState,a,i)},useTransition:function(){var a=Du(Xr)[0],i=jt().memoizedState;return[typeof a=="boolean"?a:$l(a),i]},useSyncExternalStore:mx,useId:Yx,useHostTransitionStatus:Zp,useFormState:Cx,useActionState:Cx,useOptimistic:function(a,i){var s=jt();return wx(s,Ze,a,i)},useMemoCache:Hp,useCacheRefresh:Kx},X4={readContext:tn,use:Pu,useCallback:Lx,useContext:tn,useEffect:Dx,useImperativeHandle:$x,useInsertionEffect:zx,useLayoutEffect:Rx,useMemo:Bx,useReducer:Kp,useRef:_x,useState:function(){return Kp(Xr)},useDebugValue:Vp,useDeferredValue:function(a,i){var s=jt();return Ze===null?Fp(s,a,i):Ux(s,Ze.memoizedState,a,i)},useTransition:function(){var a=Kp(Xr)[0],i=jt().memoizedState;return[typeof a=="boolean"?a:$l(a),i]},useSyncExternalStore:mx,useId:Yx,useHostTransitionStatus:Zp,useFormState:Mx,useActionState:Mx,useOptimistic:function(a,i){var s=jt();return Ze!==null?wx(s,Ze,a,i):(s.baseState=a,[a,s.queue.dispatch])},useMemoCache:Hp,useCacheRefresh:Kx},bo=null,Ul=0;function Lu(a){var i=Ul;return Ul+=1,bo===null&&(bo=[]),lx(bo,a,i)}function Il(a,i){i=i.props.ref,a.ref=i!==void 0?i:null}function Bu(a,i){throw i.$$typeof===g?Error(r(525)):(a=Object.prototype.toString.call(i),Error(r(31,a==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":a)))}function Zx(a){var i=a._init;return i(a._payload)}function Qx(a){function i(L,N){if(a){var B=L.deletions;B===null?(L.deletions=[N],L.flags|=16):B.push(N)}}function s(L,N){if(!a)return null;for(;N!==null;)i(L,N),N=N.sibling;return null}function c(L){for(var N=new Map;L!==null;)L.key!==null?N.set(L.key,L):N.set(L.index,L),L=L.sibling;return N}function m(L,N){return L=qr(L,N),L.index=0,L.sibling=null,L}function v(L,N,B){return L.index=B,a?(B=L.alternate,B!==null?(B=B.index,B<N?(L.flags|=67108866,N):B):(L.flags|=67108866,N)):(L.flags|=1048576,N)}function j(L){return a&&L.alternate===null&&(L.flags|=67108866),L}function C(L,N,B,Q){return N===null||N.tag!==6?(N=bp(B,L.mode,Q),N.return=L,N):(N=m(N,B),N.return=L,N)}function D(L,N,B,Q){var he=B.type;return he===E?F(L,N,B.props.children,Q,B.key):N!==null&&(N.elementType===he||typeof he=="object"&&he!==null&&he.$$typeof===q&&Zx(he)===N.type)?(N=m(N,B.props),Il(N,B),N.return=L,N):(N=wu(B.type,B.key,B.props,null,L.mode,Q),Il(N,B),N.return=L,N)}function U(L,N,B,Q){return N===null||N.tag!==4||N.stateNode.containerInfo!==B.containerInfo||N.stateNode.implementation!==B.implementation?(N=xp(B,L.mode,Q),N.return=L,N):(N=m(N,B.children||[]),N.return=L,N)}function F(L,N,B,Q,he){return N===null||N.tag!==7?(N=pi(B,L.mode,Q,he),N.return=L,N):(N=m(N,B),N.return=L,N)}function ee(L,N,B){if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return N=bp(""+N,L.mode,B),N.return=L,N;if(typeof N=="object"&&N!==null){switch(N.$$typeof){case y:return B=wu(N.type,N.key,N.props,null,L.mode,B),Il(B,N),B.return=L,B;case w:return N=xp(N,L.mode,B),N.return=L,N;case q:var Q=N._init;return N=Q(N._payload),ee(L,N,B)}if(ge(N)||V(N))return N=pi(N,L.mode,B,null),N.return=L,N;if(typeof N.then=="function")return ee(L,Lu(N),B);if(N.$$typeof===k)return ee(L,Ou(L,N),B);Bu(L,N)}return null}function I(L,N,B,Q){var he=N!==null?N.key:null;if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return he!==null?null:C(L,N,""+B,Q);if(typeof B=="object"&&B!==null){switch(B.$$typeof){case y:return B.key===he?D(L,N,B,Q):null;case w:return B.key===he?U(L,N,B,Q):null;case q:return he=B._init,B=he(B._payload),I(L,N,B,Q)}if(ge(B)||V(B))return he!==null?null:F(L,N,B,Q,null);if(typeof B.then=="function")return I(L,N,Lu(B),Q);if(B.$$typeof===k)return I(L,N,Ou(L,B),Q);Bu(L,B)}return null}function H(L,N,B,Q,he){if(typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint")return L=L.get(B)||null,C(N,L,""+Q,he);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case y:return L=L.get(Q.key===null?B:Q.key)||null,D(N,L,Q,he);case w:return L=L.get(Q.key===null?B:Q.key)||null,U(N,L,Q,he);case q:var De=Q._init;return Q=De(Q._payload),H(L,N,B,Q,he)}if(ge(Q)||V(Q))return L=L.get(B)||null,F(N,L,Q,he,null);if(typeof Q.then=="function")return H(L,N,B,Lu(Q),he);if(Q.$$typeof===k)return H(L,N,B,Ou(N,Q),he);Bu(N,Q)}return null}function je(L,N,B,Q){for(var he=null,De=null,ve=N,Ae=N=0,It=null;ve!==null&&Ae<B.length;Ae++){ve.index>Ae?(It=ve,ve=null):It=ve.sibling;var qe=I(L,ve,B[Ae],Q);if(qe===null){ve===null&&(ve=It);break}a&&ve&&qe.alternate===null&&i(L,ve),N=v(qe,N,Ae),De===null?he=qe:De.sibling=qe,De=qe,ve=It}if(Ae===B.length)return s(L,ve),Ye&&mi(L,Ae),he;if(ve===null){for(;Ae<B.length;Ae++)ve=ee(L,B[Ae],Q),ve!==null&&(N=v(ve,N,Ae),De===null?he=ve:De.sibling=ve,De=ve);return Ye&&mi(L,Ae),he}for(ve=c(ve);Ae<B.length;Ae++)It=H(ve,L,Ae,B[Ae],Q),It!==null&&(a&&It.alternate!==null&&ve.delete(It.key===null?Ae:It.key),N=v(It,N,Ae),De===null?he=It:De.sibling=It,De=It);return a&&ve.forEach(function(Ka){return i(L,Ka)}),Ye&&mi(L,Ae),he}function Ee(L,N,B,Q){if(B==null)throw Error(r(151));for(var he=null,De=null,ve=N,Ae=N=0,It=null,qe=B.next();ve!==null&&!qe.done;Ae++,qe=B.next()){ve.index>Ae?(It=ve,ve=null):It=ve.sibling;var Ka=I(L,ve,qe.value,Q);if(Ka===null){ve===null&&(ve=It);break}a&&ve&&Ka.alternate===null&&i(L,ve),N=v(Ka,N,Ae),De===null?he=Ka:De.sibling=Ka,De=Ka,ve=It}if(qe.done)return s(L,ve),Ye&&mi(L,Ae),he;if(ve===null){for(;!qe.done;Ae++,qe=B.next())qe=ee(L,qe.value,Q),qe!==null&&(N=v(qe,N,Ae),De===null?he=qe:De.sibling=qe,De=qe);return Ye&&mi(L,Ae),he}for(ve=c(ve);!qe.done;Ae++,qe=B.next())qe=H(ve,L,Ae,qe.value,Q),qe!==null&&(a&&qe.alternate!==null&&ve.delete(qe.key===null?Ae:qe.key),N=v(qe,N,Ae),De===null?he=qe:De.sibling=qe,De=qe);return a&&ve.forEach(function(V3){return i(L,V3)}),Ye&&mi(L,Ae),he}function Je(L,N,B,Q){if(typeof B=="object"&&B!==null&&B.type===E&&B.key===null&&(B=B.props.children),typeof B=="object"&&B!==null){switch(B.$$typeof){case y:e:{for(var he=B.key;N!==null;){if(N.key===he){if(he=B.type,he===E){if(N.tag===7){s(L,N.sibling),Q=m(N,B.props.children),Q.return=L,L=Q;break e}}else if(N.elementType===he||typeof he=="object"&&he!==null&&he.$$typeof===q&&Zx(he)===N.type){s(L,N.sibling),Q=m(N,B.props),Il(Q,B),Q.return=L,L=Q;break e}s(L,N);break}else i(L,N);N=N.sibling}B.type===E?(Q=pi(B.props.children,L.mode,Q,B.key),Q.return=L,L=Q):(Q=wu(B.type,B.key,B.props,null,L.mode,Q),Il(Q,B),Q.return=L,L=Q)}return j(L);case w:e:{for(he=B.key;N!==null;){if(N.key===he)if(N.tag===4&&N.stateNode.containerInfo===B.containerInfo&&N.stateNode.implementation===B.implementation){s(L,N.sibling),Q=m(N,B.children||[]),Q.return=L,L=Q;break e}else{s(L,N);break}else i(L,N);N=N.sibling}Q=xp(B,L.mode,Q),Q.return=L,L=Q}return j(L);case q:return he=B._init,B=he(B._payload),Je(L,N,B,Q)}if(ge(B))return je(L,N,B,Q);if(V(B)){if(he=V(B),typeof he!="function")throw Error(r(150));return B=he.call(B),Ee(L,N,B,Q)}if(typeof B.then=="function")return Je(L,N,Lu(B),Q);if(B.$$typeof===k)return Je(L,N,Ou(L,B),Q);Bu(L,B)}return typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint"?(B=""+B,N!==null&&N.tag===6?(s(L,N.sibling),Q=m(N,B),Q.return=L,L=Q):(s(L,N),Q=bp(B,L.mode,Q),Q.return=L,L=Q),j(L)):s(L,N)}return function(L,N,B,Q){try{Ul=0;var he=Je(L,N,B,Q);return bo=null,he}catch(ve){if(ve===_l||ve===Tu)throw ve;var De=Tn(29,ve,null,L.mode);return De.lanes=Q,De.return=L,De}finally{}}}var xo=Qx(!0),Jx=Qx(!1),Fn=Ue(null),Ar=null;function Ma(a){var i=a.alternate;ke(_t,_t.current&1),ke(Fn,a),Ar===null&&(i===null||mo.current!==null||i.memoizedState!==null)&&(Ar=a)}function e1(a){if(a.tag===22){if(ke(_t,_t.current),ke(Fn,a),Ar===null){var i=a.alternate;i!==null&&i.memoizedState!==null&&(Ar=a)}}else _a()}function _a(){ke(_t,_t.current),ke(Fn,Fn.current)}function Vr(a){we(Fn),Ar===a&&(Ar=null),we(_t)}var _t=Ue(0);function Uu(a){for(var i=a;i!==null;){if(i.tag===13){var s=i.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||qh(s)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===a)break;for(;i.sibling===null;){if(i.return===null||i.return===a)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function Jp(a,i,s,c){i=a.memoizedState,s=s(c,i),s=s==null?i:h({},i,s),a.memoizedState=s,a.lanes===0&&(a.updateQueue.baseState=s)}var eh={enqueueSetState:function(a,i,s){a=a._reactInternals;var c=_n(),m=Ta(c);m.payload=i,s!=null&&(m.callback=s),i=Ca(a,m,c),i!==null&&(Pn(i,a,c),Dl(i,a,c))},enqueueReplaceState:function(a,i,s){a=a._reactInternals;var c=_n(),m=Ta(c);m.tag=1,m.payload=i,s!=null&&(m.callback=s),i=Ca(a,m,c),i!==null&&(Pn(i,a,c),Dl(i,a,c))},enqueueForceUpdate:function(a,i){a=a._reactInternals;var s=_n(),c=Ta(s);c.tag=2,i!=null&&(c.callback=i),i=Ca(a,c,s),i!==null&&(Pn(i,a,s),Dl(i,a,s))}};function t1(a,i,s,c,m,v,j){return a=a.stateNode,typeof a.shouldComponentUpdate=="function"?a.shouldComponentUpdate(c,v,j):i.prototype&&i.prototype.isPureReactComponent?!El(s,c)||!El(m,v):!0}function n1(a,i,s,c){a=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(s,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(s,c),i.state!==a&&eh.enqueueReplaceState(i,i.state,null)}function Si(a,i){var s=i;if("ref"in i){s={};for(var c in i)c!=="ref"&&(s[c]=i[c])}if(a=a.defaultProps){s===i&&(s=h({},s));for(var m in a)s[m]===void 0&&(s[m]=a[m])}return s}var Iu=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}};function r1(a){Iu(a)}function a1(a){}function i1(a){Iu(a)}function qu(a,i){try{var s=a.onUncaughtError;s(i.value,{componentStack:i.stack})}catch(c){setTimeout(function(){throw c})}}function o1(a,i,s){try{var c=a.onCaughtError;c(s.value,{componentStack:s.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(m){setTimeout(function(){throw m})}}function th(a,i,s){return s=Ta(s),s.tag=3,s.payload={element:null},s.callback=function(){qu(a,i)},s}function l1(a){return a=Ta(a),a.tag=3,a}function s1(a,i,s,c){var m=s.type.getDerivedStateFromError;if(typeof m=="function"){var v=c.value;a.payload=function(){return m(v)},a.callback=function(){o1(i,s,c)}}var j=s.stateNode;j!==null&&typeof j.componentDidCatch=="function"&&(a.callback=function(){o1(i,s,c),typeof m!="function"&&($a===null?$a=new Set([this]):$a.add(this));var C=c.stack;this.componentDidCatch(c.value,{componentStack:C!==null?C:""})})}function V4(a,i,s,c,m){if(s.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){if(i=s.alternate,i!==null&&Cl(i,s,m,!0),s=Fn.current,s!==null){switch(s.tag){case 13:return Ar===null?Oh():s.alternate===null&&xt===0&&(xt=3),s.flags&=-257,s.flags|=65536,s.lanes=m,c===Mp?s.flags|=16384:(i=s.updateQueue,i===null?s.updateQueue=new Set([c]):i.add(c),Th(a,c,m)),!1;case 22:return s.flags|=65536,c===Mp?s.flags|=16384:(i=s.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([c])},s.updateQueue=i):(s=i.retryQueue,s===null?i.retryQueue=new Set([c]):s.add(c)),Th(a,c,m)),!1}throw Error(r(435,s.tag))}return Th(a,c,m),Oh(),!1}if(Ye)return i=Fn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=m,c!==Ep&&(a=Error(r(422),{cause:c}),Tl(Kn(a,s)))):(c!==Ep&&(i=Error(r(423),{cause:c}),Tl(Kn(i,s))),a=a.current.alternate,a.flags|=65536,m&=-m,a.lanes|=m,c=Kn(c,s),m=th(a.stateNode,c,m),Dp(a,m),xt!==4&&(xt=2)),!1;var v=Error(r(520),{cause:c});if(v=Kn(v,s),Vl===null?Vl=[v]:Vl.push(v),xt!==4&&(xt=2),i===null)return!0;c=Kn(c,s),s=i;do{switch(s.tag){case 3:return s.flags|=65536,a=m&-m,s.lanes|=a,a=th(s.stateNode,c,a),Dp(s,a),!1;case 1:if(i=s.type,v=s.stateNode,(s.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&($a===null||!$a.has(v))))return s.flags|=65536,m&=-m,s.lanes|=m,m=l1(m),s1(m,a,s,c),Dp(s,m),!1}s=s.return}while(s!==null);return!1}var u1=Error(r(461)),Bt=!1;function Gt(a,i,s,c){i.child=a===null?Jx(i,null,s,c):xo(i,a.child,s,c)}function c1(a,i,s,c,m){s=s.render;var v=i.ref;if("ref"in c){var j={};for(var C in c)C!=="ref"&&(j[C]=c[C])}else j=c;return bi(i),c=Lp(a,i,s,j,v,m),C=Bp(),a!==null&&!Bt?(Up(a,i,m),Fr(a,i,m)):(Ye&&C&&wp(i),i.flags|=1,Gt(a,i,c,m),i.child)}function f1(a,i,s,c,m){if(a===null){var v=s.type;return typeof v=="function"&&!yp(v)&&v.defaultProps===void 0&&s.compare===null?(i.tag=15,i.type=v,d1(a,i,v,c,m)):(a=wu(s.type,null,c,i,i.mode,m),a.ref=i.ref,a.return=i,i.child=a)}if(v=a.child,!uh(a,m)){var j=v.memoizedProps;if(s=s.compare,s=s!==null?s:El,s(j,c)&&a.ref===i.ref)return Fr(a,i,m)}return i.flags|=1,a=qr(v,c),a.ref=i.ref,a.return=i,i.child=a}function d1(a,i,s,c,m){if(a!==null){var v=a.memoizedProps;if(El(v,c)&&a.ref===i.ref)if(Bt=!1,i.pendingProps=c=v,uh(a,m))(a.flags&131072)!==0&&(Bt=!0);else return i.lanes=a.lanes,Fr(a,i,m)}return nh(a,i,s,c,m)}function p1(a,i,s){var c=i.pendingProps,m=c.children,v=a!==null?a.memoizedState:null;if(c.mode==="hidden"){if((i.flags&128)!==0){if(c=v!==null?v.baseLanes|s:s,a!==null){for(m=i.child=a.child,v=0;m!==null;)v=v|m.lanes|m.childLanes,m=m.sibling;i.childLanes=v&~c}else i.childLanes=0,i.child=null;return h1(a,i,c,s)}if((s&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},a!==null&&ju(i,v!==null?v.cachePool:null),v!==null?dx(i,v):Rp(),e1(i);else return i.lanes=i.childLanes=536870912,h1(a,i,v!==null?v.baseLanes|s:s,s)}else v!==null?(ju(i,v.cachePool),dx(i,v),_a(),i.memoizedState=null):(a!==null&&ju(i,null),Rp(),_a());return Gt(a,i,m,s),i.child}function h1(a,i,s,c){var m=kp();return m=m===null?null:{parent:Mt._currentValue,pool:m},i.memoizedState={baseLanes:s,cachePool:m},a!==null&&ju(i,null),Rp(),e1(i),a!==null&&Cl(a,i,c,!0),null}function Hu(a,i){var s=i.ref;if(s===null)a!==null&&a.ref!==null&&(i.flags|=4194816);else{if(typeof s!="function"&&typeof s!="object")throw Error(r(284));(a===null||a.ref!==s)&&(i.flags|=4194816)}}function nh(a,i,s,c,m){return bi(i),s=Lp(a,i,s,c,void 0,m),c=Bp(),a!==null&&!Bt?(Up(a,i,m),Fr(a,i,m)):(Ye&&c&&wp(i),i.flags|=1,Gt(a,i,s,m),i.child)}function m1(a,i,s,c,m,v){return bi(i),i.updateQueue=null,s=hx(i,c,s,m),px(a),c=Bp(),a!==null&&!Bt?(Up(a,i,v),Fr(a,i,v)):(Ye&&c&&wp(i),i.flags|=1,Gt(a,i,s,v),i.child)}function g1(a,i,s,c,m){if(bi(i),i.stateNode===null){var v=uo,j=s.contextType;typeof j=="object"&&j!==null&&(v=tn(j)),v=new s(c,v),i.memoizedState=v.state!==null&&v.state!==void 0?v.state:null,v.updater=eh,i.stateNode=v,v._reactInternals=i,v=i.stateNode,v.props=c,v.state=i.memoizedState,v.refs={},_p(i),j=s.contextType,v.context=typeof j=="object"&&j!==null?tn(j):uo,v.state=i.memoizedState,j=s.getDerivedStateFromProps,typeof j=="function"&&(Jp(i,s,j,c),v.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof v.getSnapshotBeforeUpdate=="function"||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(j=v.state,typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount(),j!==v.state&&eh.enqueueReplaceState(v,v.state,null),Rl(i,c,v,m),zl(),v.state=i.memoizedState),typeof v.componentDidMount=="function"&&(i.flags|=4194308),c=!0}else if(a===null){v=i.stateNode;var C=i.memoizedProps,D=Si(s,C);v.props=D;var U=v.context,F=s.contextType;j=uo,typeof F=="object"&&F!==null&&(j=tn(F));var ee=s.getDerivedStateFromProps;F=typeof ee=="function"||typeof v.getSnapshotBeforeUpdate=="function",C=i.pendingProps!==C,F||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(C||U!==j)&&n1(i,v,c,j),ja=!1;var I=i.memoizedState;v.state=I,Rl(i,c,v,m),zl(),U=i.memoizedState,C||I!==U||ja?(typeof ee=="function"&&(Jp(i,s,ee,c),U=i.memoizedState),(D=ja||t1(i,s,D,c,I,U,j))?(F||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount()),typeof v.componentDidMount=="function"&&(i.flags|=4194308)):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=U),v.props=c,v.state=U,v.context=j,c=D):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{v=i.stateNode,Pp(a,i),j=i.memoizedProps,F=Si(s,j),v.props=F,ee=i.pendingProps,I=v.context,U=s.contextType,D=uo,typeof U=="object"&&U!==null&&(D=tn(U)),C=s.getDerivedStateFromProps,(U=typeof C=="function"||typeof v.getSnapshotBeforeUpdate=="function")||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(j!==ee||I!==D)&&n1(i,v,c,D),ja=!1,I=i.memoizedState,v.state=I,Rl(i,c,v,m),zl();var H=i.memoizedState;j!==ee||I!==H||ja||a!==null&&a.dependencies!==null&&Au(a.dependencies)?(typeof C=="function"&&(Jp(i,s,C,c),H=i.memoizedState),(F=ja||t1(i,s,F,c,I,H,D)||a!==null&&a.dependencies!==null&&Au(a.dependencies))?(U||typeof v.UNSAFE_componentWillUpdate!="function"&&typeof v.componentWillUpdate!="function"||(typeof v.componentWillUpdate=="function"&&v.componentWillUpdate(c,H,D),typeof v.UNSAFE_componentWillUpdate=="function"&&v.UNSAFE_componentWillUpdate(c,H,D)),typeof v.componentDidUpdate=="function"&&(i.flags|=4),typeof v.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof v.componentDidUpdate!="function"||j===a.memoizedProps&&I===a.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||j===a.memoizedProps&&I===a.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=H),v.props=c,v.state=H,v.context=D,c=F):(typeof v.componentDidUpdate!="function"||j===a.memoizedProps&&I===a.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||j===a.memoizedProps&&I===a.memoizedState||(i.flags|=1024),c=!1)}return v=c,Hu(a,i),c=(i.flags&128)!==0,v||c?(v=i.stateNode,s=c&&typeof s.getDerivedStateFromError!="function"?null:v.render(),i.flags|=1,a!==null&&c?(i.child=xo(i,a.child,null,m),i.child=xo(i,null,s,m)):Gt(a,i,s,m),i.memoizedState=v.state,a=i.child):a=Fr(a,i,m),a}function v1(a,i,s,c){return jl(),i.flags|=256,Gt(a,i,s,c),i.child}var rh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ah(a){return{baseLanes:a,cachePool:ax()}}function ih(a,i,s){return a=a!==null?a.childLanes&~s:0,i&&(a|=Wn),a}function y1(a,i,s){var c=i.pendingProps,m=!1,v=(i.flags&128)!==0,j;if((j=v)||(j=a!==null&&a.memoizedState===null?!1:(_t.current&2)!==0),j&&(m=!0,i.flags&=-129),j=(i.flags&32)!==0,i.flags&=-33,a===null){if(Ye){if(m?Ma(i):_a(),Ye){var C=bt,D;if(D=C){e:{for(D=C,C=Er;D.nodeType!==8;){if(!C){C=null;break e}if(D=fr(D.nextSibling),D===null){C=null;break e}}C=D}C!==null?(i.memoizedState={dehydrated:C,treeContext:hi!==null?{id:Hr,overflow:Yr}:null,retryLane:536870912,hydrationErrors:null},D=Tn(18,null,null,0),D.stateNode=C,D.return=i,i.child=D,on=i,bt=null,D=!0):D=!1}D||vi(i)}if(C=i.memoizedState,C!==null&&(C=C.dehydrated,C!==null))return qh(C)?i.lanes=32:i.lanes=536870912,null;Vr(i)}return C=c.children,c=c.fallback,m?(_a(),m=i.mode,C=Yu({mode:"hidden",children:C},m),c=pi(c,m,s,null),C.return=i,c.return=i,C.sibling=c,i.child=C,m=i.child,m.memoizedState=ah(s),m.childLanes=ih(a,j,s),i.memoizedState=rh,c):(Ma(i),oh(i,C))}if(D=a.memoizedState,D!==null&&(C=D.dehydrated,C!==null)){if(v)i.flags&256?(Ma(i),i.flags&=-257,i=lh(a,i,s)):i.memoizedState!==null?(_a(),i.child=a.child,i.flags|=128,i=null):(_a(),m=c.fallback,C=i.mode,c=Yu({mode:"visible",children:c.children},C),m=pi(m,C,s,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,xo(i,a.child,null,s),c=i.child,c.memoizedState=ah(s),c.childLanes=ih(a,j,s),i.memoizedState=rh,i=m);else if(Ma(i),qh(C)){if(j=C.nextSibling&&C.nextSibling.dataset,j)var U=j.dgst;j=U,c=Error(r(419)),c.stack="",c.digest=j,Tl({value:c,source:null,stack:null}),i=lh(a,i,s)}else if(Bt||Cl(a,i,s,!1),j=(s&a.childLanes)!==0,Bt||j){if(j=it,j!==null&&(c=s&-s,c=(c&42)!==0?1:Hd(c),c=(c&(j.suspendedLanes|s))!==0?0:c,c!==0&&c!==D.retryLane))throw D.retryLane=c,so(a,c),Pn(j,a,c),u1;C.data==="$?"||Oh(),i=lh(a,i,s)}else C.data==="$?"?(i.flags|=192,i.child=a.child,i=null):(a=D.treeContext,bt=fr(C.nextSibling),on=i,Ye=!0,gi=null,Er=!1,a!==null&&(Xn[Vn++]=Hr,Xn[Vn++]=Yr,Xn[Vn++]=hi,Hr=a.id,Yr=a.overflow,hi=i),i=oh(i,c.children),i.flags|=4096);return i}return m?(_a(),m=c.fallback,C=i.mode,D=a.child,U=D.sibling,c=qr(D,{mode:"hidden",children:c.children}),c.subtreeFlags=D.subtreeFlags&65011712,U!==null?m=qr(U,m):(m=pi(m,C,s,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,C=a.child.memoizedState,C===null?C=ah(s):(D=C.cachePool,D!==null?(U=Mt._currentValue,D=D.parent!==U?{parent:U,pool:U}:D):D=ax(),C={baseLanes:C.baseLanes|s,cachePool:D}),m.memoizedState=C,m.childLanes=ih(a,j,s),i.memoizedState=rh,c):(Ma(i),s=a.child,a=s.sibling,s=qr(s,{mode:"visible",children:c.children}),s.return=i,s.sibling=null,a!==null&&(j=i.deletions,j===null?(i.deletions=[a],i.flags|=16):j.push(a)),i.child=s,i.memoizedState=null,s)}function oh(a,i){return i=Yu({mode:"visible",children:i},a.mode),i.return=a,a.child=i}function Yu(a,i){return a=Tn(22,a,null,i),a.lanes=0,a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},a}function lh(a,i,s){return xo(i,a.child,null,s),a=oh(i,i.pendingProps.children),a.flags|=2,i.memoizedState=null,a}function b1(a,i,s){a.lanes|=i;var c=a.alternate;c!==null&&(c.lanes|=i),Op(a.return,i,s)}function sh(a,i,s,c,m){var v=a.memoizedState;v===null?a.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:s,tailMode:m}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=c,v.tail=s,v.tailMode=m)}function x1(a,i,s){var c=i.pendingProps,m=c.revealOrder,v=c.tail;if(Gt(a,i,c.children,s),c=_t.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(a!==null&&(a.flags&128)!==0)e:for(a=i.child;a!==null;){if(a.tag===13)a.memoizedState!==null&&b1(a,s,i);else if(a.tag===19)b1(a,s,i);else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break e;for(;a.sibling===null;){if(a.return===null||a.return===i)break e;a=a.return}a.sibling.return=a.return,a=a.sibling}c&=1}switch(ke(_t,c),m){case"forwards":for(s=i.child,m=null;s!==null;)a=s.alternate,a!==null&&Uu(a)===null&&(m=s),s=s.sibling;s=m,s===null?(m=i.child,i.child=null):(m=s.sibling,s.sibling=null),sh(i,!1,m,s,v);break;case"backwards":for(s=null,m=i.child,i.child=null;m!==null;){if(a=m.alternate,a!==null&&Uu(a)===null){i.child=m;break}a=m.sibling,m.sibling=s,s=m,m=a}sh(i,!0,s,null,v);break;case"together":sh(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Fr(a,i,s){if(a!==null&&(i.dependencies=a.dependencies),Na|=i.lanes,(s&i.childLanes)===0)if(a!==null){if(Cl(a,i,s,!1),(s&i.childLanes)===0)return null}else return null;if(a!==null&&i.child!==a.child)throw Error(r(153));if(i.child!==null){for(a=i.child,s=qr(a,a.pendingProps),i.child=s,s.return=i;a.sibling!==null;)a=a.sibling,s=s.sibling=qr(a,a.pendingProps),s.return=i;s.sibling=null}return i.child}function uh(a,i){return(a.lanes&i)!==0?!0:(a=a.dependencies,!!(a!==null&&Au(a)))}function F4(a,i,s){switch(i.tag){case 3:qn(i,i.stateNode.containerInfo),Oa(i,Mt,a.memoizedState.cache),jl();break;case 27:case 5:Te(i);break;case 4:qn(i,i.stateNode.containerInfo);break;case 10:Oa(i,i.type,i.memoizedProps.value);break;case 13:var c=i.memoizedState;if(c!==null)return c.dehydrated!==null?(Ma(i),i.flags|=128,null):(s&i.child.childLanes)!==0?y1(a,i,s):(Ma(i),a=Fr(a,i,s),a!==null?a.sibling:null);Ma(i);break;case 19:var m=(a.flags&128)!==0;if(c=(s&i.childLanes)!==0,c||(Cl(a,i,s,!1),c=(s&i.childLanes)!==0),m){if(c)return x1(a,i,s);i.flags|=128}if(m=i.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),ke(_t,_t.current),c)break;return null;case 22:case 23:return i.lanes=0,p1(a,i,s);case 24:Oa(i,Mt,a.memoizedState.cache)}return Fr(a,i,s)}function w1(a,i,s){if(a!==null)if(a.memoizedProps!==i.pendingProps)Bt=!0;else{if(!uh(a,s)&&(i.flags&128)===0)return Bt=!1,F4(a,i,s);Bt=(a.flags&131072)!==0}else Bt=!1,Ye&&(i.flags&1048576)!==0&&Zb(i,Eu,i.index);switch(i.lanes=0,i.tag){case 16:e:{a=i.pendingProps;var c=i.elementType,m=c._init;if(c=m(c._payload),i.type=c,typeof c=="function")yp(c)?(a=Si(c,a),i.tag=1,i=g1(null,i,c,a,s)):(i.tag=0,i=nh(null,i,c,a,s));else{if(c!=null){if(m=c.$$typeof,m===P){i.tag=11,i=c1(null,i,c,a,s);break e}else if(m===R){i.tag=14,i=f1(null,i,c,a,s);break e}}throw i=fe(c)||c,Error(r(306,i,""))}}return i;case 0:return nh(a,i,i.type,i.pendingProps,s);case 1:return c=i.type,m=Si(c,i.pendingProps),g1(a,i,c,m,s);case 3:e:{if(qn(i,i.stateNode.containerInfo),a===null)throw Error(r(387));c=i.pendingProps;var v=i.memoizedState;m=v.element,Pp(a,i),Rl(i,c,null,s);var j=i.memoizedState;if(c=j.cache,Oa(i,Mt,c),c!==v.cache&&jp(i,[Mt],s,!0),zl(),c=j.element,v.isDehydrated)if(v={element:c,isDehydrated:!1,cache:j.cache},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){i=v1(a,i,c,s);break e}else if(c!==m){m=Kn(Error(r(424)),i),Tl(m),i=v1(a,i,c,s);break e}else{switch(a=i.stateNode.containerInfo,a.nodeType){case 9:a=a.body;break;default:a=a.nodeName==="HTML"?a.ownerDocument.body:a}for(bt=fr(a.firstChild),on=i,Ye=!0,gi=null,Er=!0,s=Jx(i,null,c,s),i.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling}else{if(jl(),c===m){i=Fr(a,i,s);break e}Gt(a,i,c,s)}i=i.child}return i;case 26:return Hu(a,i),a===null?(s=Ow(i.type,null,i.pendingProps,null))?i.memoizedState=s:Ye||(s=i.type,a=i.pendingProps,c=ac(At.current).createElement(s),c[en]=i,c[mn]=a,Vt(c,s,a),Lt(c),i.stateNode=c):i.memoizedState=Ow(i.type,a.memoizedProps,i.pendingProps,a.memoizedState),null;case 27:return Te(i),a===null&&Ye&&(c=i.stateNode=Sw(i.type,i.pendingProps,At.current),on=i,Er=!0,m=bt,Ua(i.type)?(Hh=m,bt=fr(c.firstChild)):bt=m),Gt(a,i,i.pendingProps.children,s),Hu(a,i),a===null&&(i.flags|=4194304),i.child;case 5:return a===null&&Ye&&((m=c=bt)&&(c=E3(c,i.type,i.pendingProps,Er),c!==null?(i.stateNode=c,on=i,bt=fr(c.firstChild),Er=!1,m=!0):m=!1),m||vi(i)),Te(i),m=i.type,v=i.pendingProps,j=a!==null?a.memoizedProps:null,c=v.children,Bh(m,v)?c=null:j!==null&&Bh(m,j)&&(i.flags|=32),i.memoizedState!==null&&(m=Lp(a,i,I4,null,null,s),rs._currentValue=m),Hu(a,i),Gt(a,i,c,s),i.child;case 6:return a===null&&Ye&&((a=s=bt)&&(s=A3(s,i.pendingProps,Er),s!==null?(i.stateNode=s,on=i,bt=null,a=!0):a=!1),a||vi(i)),null;case 13:return y1(a,i,s);case 4:return qn(i,i.stateNode.containerInfo),c=i.pendingProps,a===null?i.child=xo(i,null,c,s):Gt(a,i,c,s),i.child;case 11:return c1(a,i,i.type,i.pendingProps,s);case 7:return Gt(a,i,i.pendingProps,s),i.child;case 8:return Gt(a,i,i.pendingProps.children,s),i.child;case 12:return Gt(a,i,i.pendingProps.children,s),i.child;case 10:return c=i.pendingProps,Oa(i,i.type,c.value),Gt(a,i,c.children,s),i.child;case 9:return m=i.type._context,c=i.pendingProps.children,bi(i),m=tn(m),c=c(m),i.flags|=1,Gt(a,i,c,s),i.child;case 14:return f1(a,i,i.type,i.pendingProps,s);case 15:return d1(a,i,i.type,i.pendingProps,s);case 19:return x1(a,i,s);case 31:return c=i.pendingProps,s=i.mode,c={mode:c.mode,children:c.children},a===null?(s=Yu(c,s),s.ref=i.ref,i.child=s,s.return=i,i=s):(s=qr(a.child,c),s.ref=i.ref,i.child=s,s.return=i,i=s),i;case 22:return p1(a,i,s);case 24:return bi(i),c=tn(Mt),a===null?(m=kp(),m===null&&(m=it,v=Tp(),m.pooledCache=v,v.refCount++,v!==null&&(m.pooledCacheLanes|=s),m=v),i.memoizedState={parent:c,cache:m},_p(i),Oa(i,Mt,m)):((a.lanes&s)!==0&&(Pp(a,i),Rl(i,null,null,s),zl()),m=a.memoizedState,v=i.memoizedState,m.parent!==c?(m={parent:c,cache:c},i.memoizedState=m,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=m),Oa(i,Mt,c)):(c=v.cache,Oa(i,Mt,c),c!==m.cache&&jp(i,[Mt],s,!0))),Gt(a,i,i.pendingProps.children,s),i.child;case 29:throw i.pendingProps}throw Error(r(156,i.tag))}function Wr(a){a.flags|=4}function S1(a,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)a.flags&=-16777217;else if(a.flags|=16777216,!Mw(i)){if(i=Fn.current,i!==null&&((Be&4194048)===Be?Ar!==null:(Be&62914560)!==Be&&(Be&536870912)===0||i!==Ar))throw Pl=Mp,ix;a.flags|=8192}}function Ku(a,i){i!==null&&(a.flags|=4),a.flags&16384&&(i=a.tag!==22?Br():536870912,a.lanes|=i,Ao|=i)}function ql(a,i){if(!Ye)switch(a.tailMode){case"hidden":i=a.tail;for(var s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?a.tail=null:s.sibling=null;break;case"collapsed":s=a.tail;for(var c=null;s!==null;)s.alternate!==null&&(c=s),s=s.sibling;c===null?i||a.tail===null?a.tail=null:a.tail.sibling=null:c.sibling=null}}function gt(a){var i=a.alternate!==null&&a.alternate.child===a.child,s=0,c=0;if(i)for(var m=a.child;m!==null;)s|=m.lanes|m.childLanes,c|=m.subtreeFlags&65011712,c|=m.flags&65011712,m.return=a,m=m.sibling;else for(m=a.child;m!==null;)s|=m.lanes|m.childLanes,c|=m.subtreeFlags,c|=m.flags,m.return=a,m=m.sibling;return a.subtreeFlags|=c,a.childLanes=s,i}function W4(a,i,s){var c=i.pendingProps;switch(Sp(i),i.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gt(i),null;case 1:return gt(i),null;case 3:return s=i.stateNode,c=null,a!==null&&(c=a.memoizedState.cache),i.memoizedState.cache!==c&&(i.flags|=2048),Gr(Mt),ne(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(a===null||a.child===null)&&(Ol(i)?Wr(i):a===null||a.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ex())),gt(i),null;case 26:return s=i.memoizedState,a===null?(Wr(i),s!==null?(gt(i),S1(i,s)):(gt(i),i.flags&=-16777217)):s?s!==a.memoizedState?(Wr(i),gt(i),S1(i,s)):(gt(i),i.flags&=-16777217):(a.memoizedProps!==c&&Wr(i),gt(i),i.flags&=-16777217),null;case 27:Me(i),s=At.current;var m=i.type;if(a!==null&&i.stateNode!=null)a.memoizedProps!==c&&Wr(i);else{if(!c){if(i.stateNode===null)throw Error(r(166));return gt(i),null}a=Le.current,Ol(i)?Qb(i):(a=Sw(m,c,s),i.stateNode=a,Wr(i))}return gt(i),null;case 5:if(Me(i),s=i.type,a!==null&&i.stateNode!=null)a.memoizedProps!==c&&Wr(i);else{if(!c){if(i.stateNode===null)throw Error(r(166));return gt(i),null}if(a=Le.current,Ol(i))Qb(i);else{switch(m=ac(At.current),a){case 1:a=m.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=m.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=m.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=m.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=m.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof c.is=="string"?m.createElement("select",{is:c.is}):m.createElement("select"),c.multiple?a.multiple=!0:c.size&&(a.size=c.size);break;default:a=typeof c.is=="string"?m.createElement(s,{is:c.is}):m.createElement(s)}}a[en]=i,a[mn]=c;e:for(m=i.child;m!==null;){if(m.tag===5||m.tag===6)a.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===i)break e;for(;m.sibling===null;){if(m.return===null||m.return===i)break e;m=m.return}m.sibling.return=m.return,m=m.sibling}i.stateNode=a;e:switch(Vt(a,s,c),s){case"button":case"input":case"select":case"textarea":a=!!c.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Wr(i)}}return gt(i),i.flags&=-16777217,null;case 6:if(a&&i.stateNode!=null)a.memoizedProps!==c&&Wr(i);else{if(typeof c!="string"&&i.stateNode===null)throw Error(r(166));if(a=At.current,Ol(i)){if(a=i.stateNode,s=i.memoizedProps,c=null,m=on,m!==null)switch(m.tag){case 27:case 5:c=m.memoizedProps}a[en]=i,a=!!(a.nodeValue===s||c!==null&&c.suppressHydrationWarning===!0||mw(a.nodeValue,s)),a||vi(i)}else a=ac(a).createTextNode(c),a[en]=i,i.stateNode=a}return gt(i),null;case 13:if(c=i.memoizedState,a===null||a.memoizedState!==null&&a.memoizedState.dehydrated!==null){if(m=Ol(i),c!==null&&c.dehydrated!==null){if(a===null){if(!m)throw Error(r(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(r(317));m[en]=i}else jl(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;gt(i),m=!1}else m=ex(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=m),m=!0;if(!m)return i.flags&256?(Vr(i),i):(Vr(i),null)}if(Vr(i),(i.flags&128)!==0)return i.lanes=s,i;if(s=c!==null,a=a!==null&&a.memoizedState!==null,s){c=i.child,m=null,c.alternate!==null&&c.alternate.memoizedState!==null&&c.alternate.memoizedState.cachePool!==null&&(m=c.alternate.memoizedState.cachePool.pool);var v=null;c.memoizedState!==null&&c.memoizedState.cachePool!==null&&(v=c.memoizedState.cachePool.pool),v!==m&&(c.flags|=2048)}return s!==a&&s&&(i.child.flags|=8192),Ku(i,i.updateQueue),gt(i),null;case 4:return ne(),a===null&&zh(i.stateNode.containerInfo),gt(i),null;case 10:return Gr(i.type),gt(i),null;case 19:if(we(_t),m=i.memoizedState,m===null)return gt(i),null;if(c=(i.flags&128)!==0,v=m.rendering,v===null)if(c)ql(m,!1);else{if(xt!==0||a!==null&&(a.flags&128)!==0)for(a=i.child;a!==null;){if(v=Uu(a),v!==null){for(i.flags|=128,ql(m,!1),a=v.updateQueue,i.updateQueue=a,Ku(i,a),i.subtreeFlags=0,a=s,s=i.child;s!==null;)Wb(s,a),s=s.sibling;return ke(_t,_t.current&1|2),i.child}a=a.sibling}m.tail!==null&&st()>Vu&&(i.flags|=128,c=!0,ql(m,!1),i.lanes=4194304)}else{if(!c)if(a=Uu(v),a!==null){if(i.flags|=128,c=!0,a=a.updateQueue,i.updateQueue=a,Ku(i,a),ql(m,!0),m.tail===null&&m.tailMode==="hidden"&&!v.alternate&&!Ye)return gt(i),null}else 2*st()-m.renderingStartTime>Vu&&s!==536870912&&(i.flags|=128,c=!0,ql(m,!1),i.lanes=4194304);m.isBackwards?(v.sibling=i.child,i.child=v):(a=m.last,a!==null?a.sibling=v:i.child=v,m.last=v)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=st(),i.sibling=null,a=_t.current,ke(_t,c?a&1|2:a&1),i):(gt(i),null);case 22:case 23:return Vr(i),Np(),c=i.memoizedState!==null,a!==null?a.memoizedState!==null!==c&&(i.flags|=8192):c&&(i.flags|=8192),c?(s&536870912)!==0&&(i.flags&128)===0&&(gt(i),i.subtreeFlags&6&&(i.flags|=8192)):gt(i),s=i.updateQueue,s!==null&&Ku(i,s.retryQueue),s=null,a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(s=a.memoizedState.cachePool.pool),c=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(c=i.memoizedState.cachePool.pool),c!==s&&(i.flags|=2048),a!==null&&we(xi),null;case 24:return s=null,a!==null&&(s=a.memoizedState.cache),i.memoizedState.cache!==s&&(i.flags|=2048),Gr(Mt),gt(i),null;case 25:return null;case 30:return null}throw Error(r(156,i.tag))}function Z4(a,i){switch(Sp(i),i.tag){case 1:return a=i.flags,a&65536?(i.flags=a&-65537|128,i):null;case 3:return Gr(Mt),ne(),a=i.flags,(a&65536)!==0&&(a&128)===0?(i.flags=a&-65537|128,i):null;case 26:case 27:case 5:return Me(i),null;case 13:if(Vr(i),a=i.memoizedState,a!==null&&a.dehydrated!==null){if(i.alternate===null)throw Error(r(340));jl()}return a=i.flags,a&65536?(i.flags=a&-65537|128,i):null;case 19:return we(_t),null;case 4:return ne(),null;case 10:return Gr(i.type),null;case 22:case 23:return Vr(i),Np(),a!==null&&we(xi),a=i.flags,a&65536?(i.flags=a&-65537|128,i):null;case 24:return Gr(Mt),null;case 25:return null;default:return null}}function E1(a,i){switch(Sp(i),i.tag){case 3:Gr(Mt),ne();break;case 26:case 27:case 5:Me(i);break;case 4:ne();break;case 13:Vr(i);break;case 19:we(_t);break;case 10:Gr(i.type);break;case 22:case 23:Vr(i),Np(),a!==null&&we(xi);break;case 24:Gr(Mt)}}function Hl(a,i){try{var s=i.updateQueue,c=s!==null?s.lastEffect:null;if(c!==null){var m=c.next;s=m;do{if((s.tag&a)===a){c=void 0;var v=s.create,j=s.inst;c=v(),j.destroy=c}s=s.next}while(s!==m)}}catch(C){rt(i,i.return,C)}}function Pa(a,i,s){try{var c=i.updateQueue,m=c!==null?c.lastEffect:null;if(m!==null){var v=m.next;c=v;do{if((c.tag&a)===a){var j=c.inst,C=j.destroy;if(C!==void 0){j.destroy=void 0,m=i;var D=s,U=C;try{U()}catch(F){rt(m,D,F)}}}c=c.next}while(c!==v)}}catch(F){rt(i,i.return,F)}}function A1(a){var i=a.updateQueue;if(i!==null){var s=a.stateNode;try{fx(i,s)}catch(c){rt(a,a.return,c)}}}function O1(a,i,s){s.props=Si(a.type,a.memoizedProps),s.state=a.memoizedState;try{s.componentWillUnmount()}catch(c){rt(a,i,c)}}function Yl(a,i){try{var s=a.ref;if(s!==null){switch(a.tag){case 26:case 27:case 5:var c=a.stateNode;break;case 30:c=a.stateNode;break;default:c=a.stateNode}typeof s=="function"?a.refCleanup=s(c):s.current=c}}catch(m){rt(a,i,m)}}function Or(a,i){var s=a.ref,c=a.refCleanup;if(s!==null)if(typeof c=="function")try{c()}catch(m){rt(a,i,m)}finally{a.refCleanup=null,a=a.alternate,a!=null&&(a.refCleanup=null)}else if(typeof s=="function")try{s(null)}catch(m){rt(a,i,m)}else s.current=null}function j1(a){var i=a.type,s=a.memoizedProps,c=a.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":s.autoFocus&&c.focus();break e;case"img":s.src?c.src=s.src:s.srcSet&&(c.srcset=s.srcSet)}}catch(m){rt(a,a.return,m)}}function ch(a,i,s){try{var c=a.stateNode;y3(c,a.type,s,i),c[mn]=i}catch(m){rt(a,a.return,m)}}function T1(a){return a.tag===5||a.tag===3||a.tag===26||a.tag===27&&Ua(a.type)||a.tag===4}function fh(a){e:for(;;){for(;a.sibling===null;){if(a.return===null||T1(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;a.tag!==5&&a.tag!==6&&a.tag!==18;){if(a.tag===27&&Ua(a.type)||a.flags&2||a.child===null||a.tag===4)continue e;a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}function dh(a,i,s){var c=a.tag;if(c===5||c===6)a=a.stateNode,i?(s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s).insertBefore(a,i):(i=s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s,i.appendChild(a),s=s._reactRootContainer,s!=null||i.onclick!==null||(i.onclick=rc));else if(c!==4&&(c===27&&Ua(a.type)&&(s=a.stateNode,i=null),a=a.child,a!==null))for(dh(a,i,s),a=a.sibling;a!==null;)dh(a,i,s),a=a.sibling}function Gu(a,i,s){var c=a.tag;if(c===5||c===6)a=a.stateNode,i?s.insertBefore(a,i):s.appendChild(a);else if(c!==4&&(c===27&&Ua(a.type)&&(s=a.stateNode),a=a.child,a!==null))for(Gu(a,i,s),a=a.sibling;a!==null;)Gu(a,i,s),a=a.sibling}function C1(a){var i=a.stateNode,s=a.memoizedProps;try{for(var c=a.type,m=i.attributes;m.length;)i.removeAttributeNode(m[0]);Vt(i,c,s),i[en]=a,i[mn]=s}catch(v){rt(a,a.return,v)}}var Zr=!1,St=!1,ph=!1,k1=typeof WeakSet=="function"?WeakSet:Set,Ut=null;function Q4(a,i){if(a=a.containerInfo,$h=cc,a=Ub(a),fp(a)){if("selectionStart"in a)var s={start:a.selectionStart,end:a.selectionEnd};else e:{s=(s=a.ownerDocument)&&s.defaultView||window;var c=s.getSelection&&s.getSelection();if(c&&c.rangeCount!==0){s=c.anchorNode;var m=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{s.nodeType,v.nodeType}catch{s=null;break e}var j=0,C=-1,D=-1,U=0,F=0,ee=a,I=null;t:for(;;){for(var H;ee!==s||m!==0&&ee.nodeType!==3||(C=j+m),ee!==v||c!==0&&ee.nodeType!==3||(D=j+c),ee.nodeType===3&&(j+=ee.nodeValue.length),(H=ee.firstChild)!==null;)I=ee,ee=H;for(;;){if(ee===a)break t;if(I===s&&++U===m&&(C=j),I===v&&++F===c&&(D=j),(H=ee.nextSibling)!==null)break;ee=I,I=ee.parentNode}ee=H}s=C===-1||D===-1?null:{start:C,end:D}}else s=null}s=s||{start:0,end:0}}else s=null;for(Lh={focusedElem:a,selectionRange:s},cc=!1,Ut=i;Ut!==null;)if(i=Ut,a=i.child,(i.subtreeFlags&1024)!==0&&a!==null)a.return=i,Ut=a;else for(;Ut!==null;){switch(i=Ut,v=i.alternate,a=i.flags,i.tag){case 0:break;case 11:case 15:break;case 1:if((a&1024)!==0&&v!==null){a=void 0,s=i,m=v.memoizedProps,v=v.memoizedState,c=s.stateNode;try{var je=Si(s.type,m,s.elementType===s.type);a=c.getSnapshotBeforeUpdate(je,v),c.__reactInternalSnapshotBeforeUpdate=a}catch(Ee){rt(s,s.return,Ee)}}break;case 3:if((a&1024)!==0){if(a=i.stateNode.containerInfo,s=a.nodeType,s===9)Ih(a);else if(s===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Ih(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((a&1024)!==0)throw Error(r(163))}if(a=i.sibling,a!==null){a.return=i.return,Ut=a;break}Ut=i.return}}function M1(a,i,s){var c=s.flags;switch(s.tag){case 0:case 11:case 15:Da(a,s),c&4&&Hl(5,s);break;case 1:if(Da(a,s),c&4)if(a=s.stateNode,i===null)try{a.componentDidMount()}catch(j){rt(s,s.return,j)}else{var m=Si(s.type,i.memoizedProps);i=i.memoizedState;try{a.componentDidUpdate(m,i,a.__reactInternalSnapshotBeforeUpdate)}catch(j){rt(s,s.return,j)}}c&64&&A1(s),c&512&&Yl(s,s.return);break;case 3:if(Da(a,s),c&64&&(a=s.updateQueue,a!==null)){if(i=null,s.child!==null)switch(s.child.tag){case 27:case 5:i=s.child.stateNode;break;case 1:i=s.child.stateNode}try{fx(a,i)}catch(j){rt(s,s.return,j)}}break;case 27:i===null&&c&4&&C1(s);case 26:case 5:Da(a,s),i===null&&c&4&&j1(s),c&512&&Yl(s,s.return);break;case 12:Da(a,s);break;case 13:Da(a,s),c&4&&D1(a,s),c&64&&(a=s.memoizedState,a!==null&&(a=a.dehydrated,a!==null&&(s=l3.bind(null,s),O3(a,s))));break;case 22:if(c=s.memoizedState!==null||Zr,!c){i=i!==null&&i.memoizedState!==null||St,m=Zr;var v=St;Zr=c,(St=i)&&!v?za(a,s,(s.subtreeFlags&8772)!==0):Da(a,s),Zr=m,St=v}break;case 30:break;default:Da(a,s)}}function _1(a){var i=a.alternate;i!==null&&(a.alternate=null,_1(i)),a.child=null,a.deletions=null,a.sibling=null,a.tag===5&&(i=a.stateNode,i!==null&&Gd(i)),a.stateNode=null,a.return=null,a.dependencies=null,a.memoizedProps=null,a.memoizedState=null,a.pendingProps=null,a.stateNode=null,a.updateQueue=null}var ft=null,yn=!1;function Qr(a,i,s){for(s=s.child;s!==null;)P1(a,i,s),s=s.sibling}function P1(a,i,s){if(xe&&typeof xe.onCommitFiberUnmount=="function")try{xe.onCommitFiberUnmount(de,s)}catch{}switch(s.tag){case 26:St||Or(s,i),Qr(a,i,s),s.memoizedState?s.memoizedState.count--:s.stateNode&&(s=s.stateNode,s.parentNode.removeChild(s));break;case 27:St||Or(s,i);var c=ft,m=yn;Ua(s.type)&&(ft=s.stateNode,yn=!1),Qr(a,i,s),Jl(s.stateNode),ft=c,yn=m;break;case 5:St||Or(s,i);case 6:if(c=ft,m=yn,ft=null,Qr(a,i,s),ft=c,yn=m,ft!==null)if(yn)try{(ft.nodeType===9?ft.body:ft.nodeName==="HTML"?ft.ownerDocument.body:ft).removeChild(s.stateNode)}catch(v){rt(s,i,v)}else try{ft.removeChild(s.stateNode)}catch(v){rt(s,i,v)}break;case 18:ft!==null&&(yn?(a=ft,xw(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,s.stateNode),ls(a)):xw(ft,s.stateNode));break;case 4:c=ft,m=yn,ft=s.stateNode.containerInfo,yn=!0,Qr(a,i,s),ft=c,yn=m;break;case 0:case 11:case 14:case 15:St||Pa(2,s,i),St||Pa(4,s,i),Qr(a,i,s);break;case 1:St||(Or(s,i),c=s.stateNode,typeof c.componentWillUnmount=="function"&&O1(s,i,c)),Qr(a,i,s);break;case 21:Qr(a,i,s);break;case 22:St=(c=St)||s.memoizedState!==null,Qr(a,i,s),St=c;break;default:Qr(a,i,s)}}function D1(a,i){if(i.memoizedState===null&&(a=i.alternate,a!==null&&(a=a.memoizedState,a!==null&&(a=a.dehydrated,a!==null))))try{ls(a)}catch(s){rt(i,i.return,s)}}function J4(a){switch(a.tag){case 13:case 19:var i=a.stateNode;return i===null&&(i=a.stateNode=new k1),i;case 22:return a=a.stateNode,i=a._retryCache,i===null&&(i=a._retryCache=new k1),i;default:throw Error(r(435,a.tag))}}function hh(a,i){var s=J4(a);i.forEach(function(c){var m=s3.bind(null,a,c);s.has(c)||(s.add(c),c.then(m,m))})}function Cn(a,i){var s=i.deletions;if(s!==null)for(var c=0;c<s.length;c++){var m=s[c],v=a,j=i,C=j;e:for(;C!==null;){switch(C.tag){case 27:if(Ua(C.type)){ft=C.stateNode,yn=!1;break e}break;case 5:ft=C.stateNode,yn=!1;break e;case 3:case 4:ft=C.stateNode.containerInfo,yn=!0;break e}C=C.return}if(ft===null)throw Error(r(160));P1(v,j,m),ft=null,yn=!1,v=m.alternate,v!==null&&(v.return=null),m.return=null}if(i.subtreeFlags&13878)for(i=i.child;i!==null;)z1(i,a),i=i.sibling}var cr=null;function z1(a,i){var s=a.alternate,c=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:Cn(i,a),kn(a),c&4&&(Pa(3,a,a.return),Hl(3,a),Pa(5,a,a.return));break;case 1:Cn(i,a),kn(a),c&512&&(St||s===null||Or(s,s.return)),c&64&&Zr&&(a=a.updateQueue,a!==null&&(c=a.callbacks,c!==null&&(s=a.shared.hiddenCallbacks,a.shared.hiddenCallbacks=s===null?c:s.concat(c))));break;case 26:var m=cr;if(Cn(i,a),kn(a),c&512&&(St||s===null||Or(s,s.return)),c&4){var v=s!==null?s.memoizedState:null;if(c=a.memoizedState,s===null)if(c===null)if(a.stateNode===null){e:{c=a.type,s=a.memoizedProps,m=m.ownerDocument||m;t:switch(c){case"title":v=m.getElementsByTagName("title")[0],(!v||v[hl]||v[en]||v.namespaceURI==="http://www.w3.org/2000/svg"||v.hasAttribute("itemprop"))&&(v=m.createElement(c),m.head.insertBefore(v,m.querySelector("head > title"))),Vt(v,c,s),v[en]=a,Lt(v),c=v;break e;case"link":var j=Cw("link","href",m).get(c+(s.href||""));if(j){for(var C=0;C<j.length;C++)if(v=j[C],v.getAttribute("href")===(s.href==null||s.href===""?null:s.href)&&v.getAttribute("rel")===(s.rel==null?null:s.rel)&&v.getAttribute("title")===(s.title==null?null:s.title)&&v.getAttribute("crossorigin")===(s.crossOrigin==null?null:s.crossOrigin)){j.splice(C,1);break t}}v=m.createElement(c),Vt(v,c,s),m.head.appendChild(v);break;case"meta":if(j=Cw("meta","content",m).get(c+(s.content||""))){for(C=0;C<j.length;C++)if(v=j[C],v.getAttribute("content")===(s.content==null?null:""+s.content)&&v.getAttribute("name")===(s.name==null?null:s.name)&&v.getAttribute("property")===(s.property==null?null:s.property)&&v.getAttribute("http-equiv")===(s.httpEquiv==null?null:s.httpEquiv)&&v.getAttribute("charset")===(s.charSet==null?null:s.charSet)){j.splice(C,1);break t}}v=m.createElement(c),Vt(v,c,s),m.head.appendChild(v);break;default:throw Error(r(468,c))}v[en]=a,Lt(v),c=v}a.stateNode=c}else kw(m,a.type,a.stateNode);else a.stateNode=Tw(m,c,a.memoizedProps);else v!==c?(v===null?s.stateNode!==null&&(s=s.stateNode,s.parentNode.removeChild(s)):v.count--,c===null?kw(m,a.type,a.stateNode):Tw(m,c,a.memoizedProps)):c===null&&a.stateNode!==null&&ch(a,a.memoizedProps,s.memoizedProps)}break;case 27:Cn(i,a),kn(a),c&512&&(St||s===null||Or(s,s.return)),s!==null&&c&4&&ch(a,a.memoizedProps,s.memoizedProps);break;case 5:if(Cn(i,a),kn(a),c&512&&(St||s===null||Or(s,s.return)),a.flags&32){m=a.stateNode;try{to(m,"")}catch(H){rt(a,a.return,H)}}c&4&&a.stateNode!=null&&(m=a.memoizedProps,ch(a,m,s!==null?s.memoizedProps:m)),c&1024&&(ph=!0);break;case 6:if(Cn(i,a),kn(a),c&4){if(a.stateNode===null)throw Error(r(162));c=a.memoizedProps,s=a.stateNode;try{s.nodeValue=c}catch(H){rt(a,a.return,H)}}break;case 3:if(lc=null,m=cr,cr=ic(i.containerInfo),Cn(i,a),cr=m,kn(a),c&4&&s!==null&&s.memoizedState.isDehydrated)try{ls(i.containerInfo)}catch(H){rt(a,a.return,H)}ph&&(ph=!1,R1(a));break;case 4:c=cr,cr=ic(a.stateNode.containerInfo),Cn(i,a),kn(a),cr=c;break;case 12:Cn(i,a),kn(a);break;case 13:Cn(i,a),kn(a),a.child.flags&8192&&a.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(xh=st()),c&4&&(c=a.updateQueue,c!==null&&(a.updateQueue=null,hh(a,c)));break;case 22:m=a.memoizedState!==null;var D=s!==null&&s.memoizedState!==null,U=Zr,F=St;if(Zr=U||m,St=F||D,Cn(i,a),St=F,Zr=U,kn(a),c&8192)e:for(i=a.stateNode,i._visibility=m?i._visibility&-2:i._visibility|1,m&&(s===null||D||Zr||St||Ei(a)),s=null,i=a;;){if(i.tag===5||i.tag===26){if(s===null){D=s=i;try{if(v=D.stateNode,m)j=v.style,typeof j.setProperty=="function"?j.setProperty("display","none","important"):j.display="none";else{C=D.stateNode;var ee=D.memoizedProps.style,I=ee!=null&&ee.hasOwnProperty("display")?ee.display:null;C.style.display=I==null||typeof I=="boolean"?"":(""+I).trim()}}catch(H){rt(D,D.return,H)}}}else if(i.tag===6){if(s===null){D=i;try{D.stateNode.nodeValue=m?"":D.memoizedProps}catch(H){rt(D,D.return,H)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===a)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===a)break e;for(;i.sibling===null;){if(i.return===null||i.return===a)break e;s===i&&(s=null),i=i.return}s===i&&(s=null),i.sibling.return=i.return,i=i.sibling}c&4&&(c=a.updateQueue,c!==null&&(s=c.retryQueue,s!==null&&(c.retryQueue=null,hh(a,s))));break;case 19:Cn(i,a),kn(a),c&4&&(c=a.updateQueue,c!==null&&(a.updateQueue=null,hh(a,c)));break;case 30:break;case 21:break;default:Cn(i,a),kn(a)}}function kn(a){var i=a.flags;if(i&2){try{for(var s,c=a.return;c!==null;){if(T1(c)){s=c;break}c=c.return}if(s==null)throw Error(r(160));switch(s.tag){case 27:var m=s.stateNode,v=fh(a);Gu(a,v,m);break;case 5:var j=s.stateNode;s.flags&32&&(to(j,""),s.flags&=-33);var C=fh(a);Gu(a,C,j);break;case 3:case 4:var D=s.stateNode.containerInfo,U=fh(a);dh(a,U,D);break;default:throw Error(r(161))}}catch(F){rt(a,a.return,F)}a.flags&=-3}i&4096&&(a.flags&=-4097)}function R1(a){if(a.subtreeFlags&1024)for(a=a.child;a!==null;){var i=a;R1(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),a=a.sibling}}function Da(a,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)M1(a,i.alternate,i),i=i.sibling}function Ei(a){for(a=a.child;a!==null;){var i=a;switch(i.tag){case 0:case 11:case 14:case 15:Pa(4,i,i.return),Ei(i);break;case 1:Or(i,i.return);var s=i.stateNode;typeof s.componentWillUnmount=="function"&&O1(i,i.return,s),Ei(i);break;case 27:Jl(i.stateNode);case 26:case 5:Or(i,i.return),Ei(i);break;case 22:i.memoizedState===null&&Ei(i);break;case 30:Ei(i);break;default:Ei(i)}a=a.sibling}}function za(a,i,s){for(s=s&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var c=i.alternate,m=a,v=i,j=v.flags;switch(v.tag){case 0:case 11:case 15:za(m,v,s),Hl(4,v);break;case 1:if(za(m,v,s),c=v,m=c.stateNode,typeof m.componentDidMount=="function")try{m.componentDidMount()}catch(U){rt(c,c.return,U)}if(c=v,m=c.updateQueue,m!==null){var C=c.stateNode;try{var D=m.shared.hiddenCallbacks;if(D!==null)for(m.shared.hiddenCallbacks=null,m=0;m<D.length;m++)cx(D[m],C)}catch(U){rt(c,c.return,U)}}s&&j&64&&A1(v),Yl(v,v.return);break;case 27:C1(v);case 26:case 5:za(m,v,s),s&&c===null&&j&4&&j1(v),Yl(v,v.return);break;case 12:za(m,v,s);break;case 13:za(m,v,s),s&&j&4&&D1(m,v);break;case 22:v.memoizedState===null&&za(m,v,s),Yl(v,v.return);break;case 30:break;default:za(m,v,s)}i=i.sibling}}function mh(a,i){var s=null;a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(s=a.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(a!=null&&a.refCount++,s!=null&&kl(s))}function gh(a,i){a=null,i.alternate!==null&&(a=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==a&&(i.refCount++,a!=null&&kl(a))}function jr(a,i,s,c){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)N1(a,i,s,c),i=i.sibling}function N1(a,i,s,c){var m=i.flags;switch(i.tag){case 0:case 11:case 15:jr(a,i,s,c),m&2048&&Hl(9,i);break;case 1:jr(a,i,s,c);break;case 3:jr(a,i,s,c),m&2048&&(a=null,i.alternate!==null&&(a=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==a&&(i.refCount++,a!=null&&kl(a)));break;case 12:if(m&2048){jr(a,i,s,c),a=i.stateNode;try{var v=i.memoizedProps,j=v.id,C=v.onPostCommit;typeof C=="function"&&C(j,i.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(D){rt(i,i.return,D)}}else jr(a,i,s,c);break;case 13:jr(a,i,s,c);break;case 23:break;case 22:v=i.stateNode,j=i.alternate,i.memoizedState!==null?v._visibility&2?jr(a,i,s,c):Kl(a,i):v._visibility&2?jr(a,i,s,c):(v._visibility|=2,wo(a,i,s,c,(i.subtreeFlags&10256)!==0)),m&2048&&mh(j,i);break;case 24:jr(a,i,s,c),m&2048&&gh(i.alternate,i);break;default:jr(a,i,s,c)}}function wo(a,i,s,c,m){for(m=m&&(i.subtreeFlags&10256)!==0,i=i.child;i!==null;){var v=a,j=i,C=s,D=c,U=j.flags;switch(j.tag){case 0:case 11:case 15:wo(v,j,C,D,m),Hl(8,j);break;case 23:break;case 22:var F=j.stateNode;j.memoizedState!==null?F._visibility&2?wo(v,j,C,D,m):Kl(v,j):(F._visibility|=2,wo(v,j,C,D,m)),m&&U&2048&&mh(j.alternate,j);break;case 24:wo(v,j,C,D,m),m&&U&2048&&gh(j.alternate,j);break;default:wo(v,j,C,D,m)}i=i.sibling}}function Kl(a,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var s=a,c=i,m=c.flags;switch(c.tag){case 22:Kl(s,c),m&2048&&mh(c.alternate,c);break;case 24:Kl(s,c),m&2048&&gh(c.alternate,c);break;default:Kl(s,c)}i=i.sibling}}var Gl=8192;function So(a){if(a.subtreeFlags&Gl)for(a=a.child;a!==null;)$1(a),a=a.sibling}function $1(a){switch(a.tag){case 26:So(a),a.flags&Gl&&a.memoizedState!==null&&L3(cr,a.memoizedState,a.memoizedProps);break;case 5:So(a);break;case 3:case 4:var i=cr;cr=ic(a.stateNode.containerInfo),So(a),cr=i;break;case 22:a.memoizedState===null&&(i=a.alternate,i!==null&&i.memoizedState!==null?(i=Gl,Gl=16777216,So(a),Gl=i):So(a));break;default:So(a)}}function L1(a){var i=a.alternate;if(i!==null&&(a=i.child,a!==null)){i.child=null;do i=a.sibling,a.sibling=null,a=i;while(a!==null)}}function Xl(a){var i=a.deletions;if((a.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var c=i[s];Ut=c,U1(c,a)}L1(a)}if(a.subtreeFlags&10256)for(a=a.child;a!==null;)B1(a),a=a.sibling}function B1(a){switch(a.tag){case 0:case 11:case 15:Xl(a),a.flags&2048&&Pa(9,a,a.return);break;case 3:Xl(a);break;case 12:Xl(a);break;case 22:var i=a.stateNode;a.memoizedState!==null&&i._visibility&2&&(a.return===null||a.return.tag!==13)?(i._visibility&=-3,Xu(a)):Xl(a);break;default:Xl(a)}}function Xu(a){var i=a.deletions;if((a.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var c=i[s];Ut=c,U1(c,a)}L1(a)}for(a=a.child;a!==null;){switch(i=a,i.tag){case 0:case 11:case 15:Pa(8,i,i.return),Xu(i);break;case 22:s=i.stateNode,s._visibility&2&&(s._visibility&=-3,Xu(i));break;default:Xu(i)}a=a.sibling}}function U1(a,i){for(;Ut!==null;){var s=Ut;switch(s.tag){case 0:case 11:case 15:Pa(8,s,i);break;case 23:case 22:if(s.memoizedState!==null&&s.memoizedState.cachePool!==null){var c=s.memoizedState.cachePool.pool;c!=null&&c.refCount++}break;case 24:kl(s.memoizedState.cache)}if(c=s.child,c!==null)c.return=s,Ut=c;else e:for(s=a;Ut!==null;){c=Ut;var m=c.sibling,v=c.return;if(_1(c),c===s){Ut=null;break e}if(m!==null){m.return=v,Ut=m;break e}Ut=v}}}var e3={getCacheForType:function(a){var i=tn(Mt),s=i.data.get(a);return s===void 0&&(s=a(),i.data.set(a,s)),s}},t3=typeof WeakMap=="function"?WeakMap:Map,Xe=0,it=null,Re=null,Be=0,Ve=0,Mn=null,Ra=!1,Eo=!1,vh=!1,Jr=0,xt=0,Na=0,Ai=0,yh=0,Wn=0,Ao=0,Vl=null,bn=null,bh=!1,xh=0,Vu=1/0,Fu=null,$a=null,Xt=0,La=null,Oo=null,jo=0,wh=0,Sh=null,I1=null,Fl=0,Eh=null;function _n(){if((Xe&2)!==0&&Be!==0)return Be&-Be;if($.T!==null){var a=po;return a!==0?a:Mh()}return rb()}function q1(){Wn===0&&(Wn=(Be&536870912)===0||Ye?Lr():536870912);var a=Fn.current;return a!==null&&(a.flags|=32),Wn}function Pn(a,i,s){(a===it&&(Ve===2||Ve===9)||a.cancelPendingCommit!==null)&&(To(a,0),Ba(a,Be,Wn,!1)),ct(a,s),((Xe&2)===0||a!==it)&&(a===it&&((Xe&2)===0&&(Ai|=s),xt===4&&Ba(a,Be,Wn,!1)),Tr(a))}function H1(a,i,s){if((Xe&6)!==0)throw Error(r(327));var c=!s&&(i&124)===0&&(i&a.expiredLanes)===0||On(a,i),m=c?a3(a,i):jh(a,i,!0),v=c;do{if(m===0){Eo&&!c&&Ba(a,i,0,!1);break}else{if(s=a.current.alternate,v&&!n3(s)){m=jh(a,i,!1),v=!1;continue}if(m===2){if(v=i,a.errorRecoveryDisabledLanes&v)var j=0;else j=a.pendingLanes&-536870913,j=j!==0?j:j&536870912?536870912:0;if(j!==0){i=j;e:{var C=a;m=Vl;var D=C.current.memoizedState.isDehydrated;if(D&&(To(C,j).flags|=256),j=jh(C,j,!1),j!==2){if(vh&&!D){C.errorRecoveryDisabledLanes|=v,Ai|=v,m=4;break e}v=bn,bn=m,v!==null&&(bn===null?bn=v:bn.push.apply(bn,v))}m=j}if(v=!1,m!==2)continue}}if(m===1){To(a,0),Ba(a,i,0,!0);break}e:{switch(c=a,v=m,v){case 0:case 1:throw Error(r(345));case 4:if((i&4194048)!==i)break;case 6:Ba(c,i,Wn,!Ra);break e;case 2:bn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((i&62914560)===i&&(m=xh+300-st(),10<m)){if(Ba(c,i,Wn,!Ra),sr(c,0,!0)!==0)break e;c.timeoutHandle=yw(Y1.bind(null,c,s,bn,Fu,bh,i,Wn,Ai,Ao,Ra,v,2,-0,0),m);break e}Y1(c,s,bn,Fu,bh,i,Wn,Ai,Ao,Ra,v,0,-0,0)}}break}while(!0);Tr(a)}function Y1(a,i,s,c,m,v,j,C,D,U,F,ee,I,H){if(a.timeoutHandle=-1,ee=i.subtreeFlags,(ee&8192||(ee&16785408)===16785408)&&(ns={stylesheets:null,count:0,unsuspend:$3},$1(i),ee=B3(),ee!==null)){a.cancelPendingCommit=ee(Z1.bind(null,a,i,v,s,c,m,j,C,D,F,1,I,H)),Ba(a,v,j,!U);return}Z1(a,i,v,s,c,m,j,C,D)}function n3(a){for(var i=a;;){var s=i.tag;if((s===0||s===11||s===15)&&i.flags&16384&&(s=i.updateQueue,s!==null&&(s=s.stores,s!==null)))for(var c=0;c<s.length;c++){var m=s[c],v=m.getSnapshot;m=m.value;try{if(!jn(v(),m))return!1}catch{return!1}}if(s=i.child,i.subtreeFlags&16384&&s!==null)s.return=i,i=s;else{if(i===a)break;for(;i.sibling===null;){if(i.return===null||i.return===a)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Ba(a,i,s,c){i&=~yh,i&=~Ai,a.suspendedLanes|=i,a.pingedLanes&=~i,c&&(a.warmLanes|=i),c=a.expirationTimes;for(var m=i;0<m;){var v=31-Ce(m),j=1<<v;c[v]=-1,m&=~j}s!==0&&ou(a,s,i)}function Wu(){return(Xe&6)===0?(Wl(0),!1):!0}function Ah(){if(Re!==null){if(Ve===0)var a=Re.return;else a=Re,Kr=yi=null,Ip(a),bo=null,Ul=0,a=Re;for(;a!==null;)E1(a.alternate,a),a=a.return;Re=null}}function To(a,i){var s=a.timeoutHandle;s!==-1&&(a.timeoutHandle=-1,x3(s)),s=a.cancelPendingCommit,s!==null&&(a.cancelPendingCommit=null,s()),Ah(),it=a,Re=s=qr(a.current,null),Be=i,Ve=0,Mn=null,Ra=!1,Eo=On(a,i),vh=!1,Ao=Wn=yh=Ai=Na=xt=0,bn=Vl=null,bh=!1,(i&8)!==0&&(i|=i&32);var c=a.entangledLanes;if(c!==0)for(a=a.entanglements,c&=i;0<c;){var m=31-Ce(c),v=1<<m;i|=a[m],c&=~v}return Jr=i,yu(),s}function K1(a,i){Pe=null,$.H=$u,i===_l||i===Tu?(i=sx(),Ve=3):i===ix?(i=sx(),Ve=4):Ve=i===u1?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,Mn=i,Re===null&&(xt=1,qu(a,Kn(i,a.current)))}function G1(){var a=$.H;return $.H=$u,a===null?$u:a}function X1(){var a=$.A;return $.A=e3,a}function Oh(){xt=4,Ra||(Be&4194048)!==Be&&Fn.current!==null||(Eo=!0),(Na&134217727)===0&&(Ai&134217727)===0||it===null||Ba(it,Be,Wn,!1)}function jh(a,i,s){var c=Xe;Xe|=2;var m=G1(),v=X1();(it!==a||Be!==i)&&(Fu=null,To(a,i)),i=!1;var j=xt;e:do try{if(Ve!==0&&Re!==null){var C=Re,D=Mn;switch(Ve){case 8:Ah(),j=6;break e;case 3:case 2:case 9:case 6:Fn.current===null&&(i=!0);var U=Ve;if(Ve=0,Mn=null,Co(a,C,D,U),s&&Eo){j=0;break e}break;default:U=Ve,Ve=0,Mn=null,Co(a,C,D,U)}}r3(),j=xt;break}catch(F){K1(a,F)}while(!0);return i&&a.shellSuspendCounter++,Kr=yi=null,Xe=c,$.H=m,$.A=v,Re===null&&(it=null,Be=0,yu()),j}function r3(){for(;Re!==null;)V1(Re)}function a3(a,i){var s=Xe;Xe|=2;var c=G1(),m=X1();it!==a||Be!==i?(Fu=null,Vu=st()+500,To(a,i)):Eo=On(a,i);e:do try{if(Ve!==0&&Re!==null){i=Re;var v=Mn;t:switch(Ve){case 1:Ve=0,Mn=null,Co(a,i,v,1);break;case 2:case 9:if(ox(v)){Ve=0,Mn=null,F1(i);break}i=function(){Ve!==2&&Ve!==9||it!==a||(Ve=7),Tr(a)},v.then(i,i);break e;case 3:Ve=7;break e;case 4:Ve=5;break e;case 7:ox(v)?(Ve=0,Mn=null,F1(i)):(Ve=0,Mn=null,Co(a,i,v,7));break;case 5:var j=null;switch(Re.tag){case 26:j=Re.memoizedState;case 5:case 27:var C=Re;if(!j||Mw(j)){Ve=0,Mn=null;var D=C.sibling;if(D!==null)Re=D;else{var U=C.return;U!==null?(Re=U,Zu(U)):Re=null}break t}}Ve=0,Mn=null,Co(a,i,v,5);break;case 6:Ve=0,Mn=null,Co(a,i,v,6);break;case 8:Ah(),xt=6;break e;default:throw Error(r(462))}}i3();break}catch(F){K1(a,F)}while(!0);return Kr=yi=null,$.H=c,$.A=m,Xe=s,Re!==null?0:(it=null,Be=0,yu(),xt)}function i3(){for(;Re!==null&&!yt();)V1(Re)}function V1(a){var i=w1(a.alternate,a,Jr);a.memoizedProps=a.pendingProps,i===null?Zu(a):Re=i}function F1(a){var i=a,s=i.alternate;switch(i.tag){case 15:case 0:i=m1(s,i,i.pendingProps,i.type,void 0,Be);break;case 11:i=m1(s,i,i.pendingProps,i.type.render,i.ref,Be);break;case 5:Ip(i);default:E1(s,i),i=Re=Wb(i,Jr),i=w1(s,i,Jr)}a.memoizedProps=a.pendingProps,i===null?Zu(a):Re=i}function Co(a,i,s,c){Kr=yi=null,Ip(i),bo=null,Ul=0;var m=i.return;try{if(V4(a,m,i,s,Be)){xt=1,qu(a,Kn(s,a.current)),Re=null;return}}catch(v){if(m!==null)throw Re=m,v;xt=1,qu(a,Kn(s,a.current)),Re=null;return}i.flags&32768?(Ye||c===1?a=!0:Eo||(Be&536870912)!==0?a=!1:(Ra=a=!0,(c===2||c===9||c===3||c===6)&&(c=Fn.current,c!==null&&c.tag===13&&(c.flags|=16384))),W1(i,a)):Zu(i)}function Zu(a){var i=a;do{if((i.flags&32768)!==0){W1(i,Ra);return}a=i.return;var s=W4(i.alternate,i,Jr);if(s!==null){Re=s;return}if(i=i.sibling,i!==null){Re=i;return}Re=i=a}while(i!==null);xt===0&&(xt=5)}function W1(a,i){do{var s=Z4(a.alternate,a);if(s!==null){s.flags&=32767,Re=s;return}if(s=a.return,s!==null&&(s.flags|=32768,s.subtreeFlags=0,s.deletions=null),!i&&(a=a.sibling,a!==null)){Re=a;return}Re=a=s}while(a!==null);xt=6,Re=null}function Z1(a,i,s,c,m,v,j,C,D){a.cancelPendingCommit=null;do Qu();while(Xt!==0);if((Xe&6)!==0)throw Error(r(327));if(i!==null){if(i===a.current)throw Error(r(177));if(v=i.lanes|i.childLanes,v|=gp,Sa(a,s,v,j,C,D),a===it&&(Re=it=null,Be=0),Oo=i,La=a,jo=s,wh=v,Sh=m,I1=c,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(a.callbackNode=null,a.callbackPriority=0,u3(W,function(){return nw(),null})):(a.callbackNode=null,a.callbackPriority=0),c=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||c){c=$.T,$.T=null,m=G.p,G.p=2,j=Xe,Xe|=4;try{Q4(a,i,s)}finally{Xe=j,G.p=m,$.T=c}}Xt=1,Q1(),J1(),ew()}}function Q1(){if(Xt===1){Xt=0;var a=La,i=Oo,s=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||s){s=$.T,$.T=null;var c=G.p;G.p=2;var m=Xe;Xe|=4;try{z1(i,a);var v=Lh,j=Ub(a.containerInfo),C=v.focusedElem,D=v.selectionRange;if(j!==C&&C&&C.ownerDocument&&Bb(C.ownerDocument.documentElement,C)){if(D!==null&&fp(C)){var U=D.start,F=D.end;if(F===void 0&&(F=U),"selectionStart"in C)C.selectionStart=U,C.selectionEnd=Math.min(F,C.value.length);else{var ee=C.ownerDocument||document,I=ee&&ee.defaultView||window;if(I.getSelection){var H=I.getSelection(),je=C.textContent.length,Ee=Math.min(D.start,je),Je=D.end===void 0?Ee:Math.min(D.end,je);!H.extend&&Ee>Je&&(j=Je,Je=Ee,Ee=j);var L=Lb(C,Ee),N=Lb(C,Je);if(L&&N&&(H.rangeCount!==1||H.anchorNode!==L.node||H.anchorOffset!==L.offset||H.focusNode!==N.node||H.focusOffset!==N.offset)){var B=ee.createRange();B.setStart(L.node,L.offset),H.removeAllRanges(),Ee>Je?(H.addRange(B),H.extend(N.node,N.offset)):(B.setEnd(N.node,N.offset),H.addRange(B))}}}}for(ee=[],H=C;H=H.parentNode;)H.nodeType===1&&ee.push({element:H,left:H.scrollLeft,top:H.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<ee.length;C++){var Q=ee[C];Q.element.scrollLeft=Q.left,Q.element.scrollTop=Q.top}}cc=!!$h,Lh=$h=null}finally{Xe=m,G.p=c,$.T=s}}a.current=i,Xt=2}}function J1(){if(Xt===2){Xt=0;var a=La,i=Oo,s=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||s){s=$.T,$.T=null;var c=G.p;G.p=2;var m=Xe;Xe|=4;try{M1(a,i.alternate,i)}finally{Xe=m,G.p=c,$.T=s}}Xt=3}}function ew(){if(Xt===4||Xt===3){Xt=0,kt();var a=La,i=Oo,s=jo,c=I1;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?Xt=5:(Xt=0,Oo=La=null,tw(a,a.pendingLanes));var m=a.pendingLanes;if(m===0&&($a=null),Yd(s),i=i.stateNode,xe&&typeof xe.onCommitFiberRoot=="function")try{xe.onCommitFiberRoot(de,i,void 0,(i.current.flags&128)===128)}catch{}if(c!==null){i=$.T,m=G.p,G.p=2,$.T=null;try{for(var v=a.onRecoverableError,j=0;j<c.length;j++){var C=c[j];v(C.value,{componentStack:C.stack})}}finally{$.T=i,G.p=m}}(jo&3)!==0&&Qu(),Tr(a),m=a.pendingLanes,(s&4194090)!==0&&(m&42)!==0?a===Eh?Fl++:(Fl=0,Eh=a):Fl=0,Wl(0)}}function tw(a,i){(a.pooledCacheLanes&=i)===0&&(i=a.pooledCache,i!=null&&(a.pooledCache=null,kl(i)))}function Qu(a){return Q1(),J1(),ew(),nw()}function nw(){if(Xt!==5)return!1;var a=La,i=wh;wh=0;var s=Yd(jo),c=$.T,m=G.p;try{G.p=32>s?32:s,$.T=null,s=Sh,Sh=null;var v=La,j=jo;if(Xt=0,Oo=La=null,jo=0,(Xe&6)!==0)throw Error(r(331));var C=Xe;if(Xe|=4,B1(v.current),N1(v,v.current,j,s),Xe=C,Wl(0,!1),xe&&typeof xe.onPostCommitFiberRoot=="function")try{xe.onPostCommitFiberRoot(de,v)}catch{}return!0}finally{G.p=m,$.T=c,tw(a,i)}}function rw(a,i,s){i=Kn(s,i),i=th(a.stateNode,i,2),a=Ca(a,i,2),a!==null&&(ct(a,2),Tr(a))}function rt(a,i,s){if(a.tag===3)rw(a,a,s);else for(;i!==null;){if(i.tag===3){rw(i,a,s);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&($a===null||!$a.has(c))){a=Kn(s,a),s=l1(2),c=Ca(i,s,2),c!==null&&(s1(s,c,i,a),ct(c,2),Tr(c));break}}i=i.return}}function Th(a,i,s){var c=a.pingCache;if(c===null){c=a.pingCache=new t3;var m=new Set;c.set(i,m)}else m=c.get(i),m===void 0&&(m=new Set,c.set(i,m));m.has(s)||(vh=!0,m.add(s),a=o3.bind(null,a,i,s),i.then(a,a))}function o3(a,i,s){var c=a.pingCache;c!==null&&c.delete(i),a.pingedLanes|=a.suspendedLanes&s,a.warmLanes&=~s,it===a&&(Be&s)===s&&(xt===4||xt===3&&(Be&62914560)===Be&&300>st()-xh?(Xe&2)===0&&To(a,0):yh|=s,Ao===Be&&(Ao=0)),Tr(a)}function aw(a,i){i===0&&(i=Br()),a=so(a,i),a!==null&&(ct(a,i),Tr(a))}function l3(a){var i=a.memoizedState,s=0;i!==null&&(s=i.retryLane),aw(a,s)}function s3(a,i){var s=0;switch(a.tag){case 13:var c=a.stateNode,m=a.memoizedState;m!==null&&(s=m.retryLane);break;case 19:c=a.stateNode;break;case 22:c=a.stateNode._retryCache;break;default:throw Error(r(314))}c!==null&&c.delete(i),aw(a,s)}function u3(a,i){return lt(a,i)}var Ju=null,ko=null,Ch=!1,ec=!1,kh=!1,Oi=0;function Tr(a){a!==ko&&a.next===null&&(ko===null?Ju=ko=a:ko=ko.next=a),ec=!0,Ch||(Ch=!0,f3())}function Wl(a,i){if(!kh&&ec){kh=!0;do for(var s=!1,c=Ju;c!==null;){if(a!==0){var m=c.pendingLanes;if(m===0)var v=0;else{var j=c.suspendedLanes,C=c.pingedLanes;v=(1<<31-Ce(42|a)+1)-1,v&=m&~(j&~C),v=v&201326741?v&201326741|1:v?v|2:0}v!==0&&(s=!0,sw(c,v))}else v=Be,v=sr(c,c===it?v:0,c.cancelPendingCommit!==null||c.timeoutHandle!==-1),(v&3)===0||On(c,v)||(s=!0,sw(c,v));c=c.next}while(s);kh=!1}}function c3(){iw()}function iw(){ec=Ch=!1;var a=0;Oi!==0&&(b3()&&(a=Oi),Oi=0);for(var i=st(),s=null,c=Ju;c!==null;){var m=c.next,v=ow(c,i);v===0?(c.next=null,s===null?Ju=m:s.next=m,m===null&&(ko=s)):(s=c,(a!==0||(v&3)!==0)&&(ec=!0)),c=m}Wl(a)}function ow(a,i){for(var s=a.suspendedLanes,c=a.pingedLanes,m=a.expirationTimes,v=a.pendingLanes&-62914561;0<v;){var j=31-Ce(v),C=1<<j,D=m[j];D===-1?((C&s)===0||(C&c)!==0)&&(m[j]=Jt(C,i)):D<=i&&(a.expiredLanes|=C),v&=~C}if(i=it,s=Be,s=sr(a,a===i?s:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),c=a.callbackNode,s===0||a===i&&(Ve===2||Ve===9)||a.cancelPendingCommit!==null)return c!==null&&c!==null&&ze(c),a.callbackNode=null,a.callbackPriority=0;if((s&3)===0||On(a,s)){if(i=s&-s,i===a.callbackPriority)return i;switch(c!==null&&ze(c),Yd(s)){case 2:case 8:s=Z;break;case 32:s=W;break;case 268435456:s=le;break;default:s=W}return c=lw.bind(null,a),s=lt(s,c),a.callbackPriority=i,a.callbackNode=s,i}return c!==null&&c!==null&&ze(c),a.callbackPriority=2,a.callbackNode=null,2}function lw(a,i){if(Xt!==0&&Xt!==5)return a.callbackNode=null,a.callbackPriority=0,null;var s=a.callbackNode;if(Qu()&&a.callbackNode!==s)return null;var c=Be;return c=sr(a,a===it?c:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),c===0?null:(H1(a,c,i),ow(a,st()),a.callbackNode!=null&&a.callbackNode===s?lw.bind(null,a):null)}function sw(a,i){if(Qu())return null;H1(a,i,!0)}function f3(){w3(function(){(Xe&6)!==0?lt(te,c3):iw()})}function Mh(){return Oi===0&&(Oi=Lr()),Oi}function uw(a){return a==null||typeof a=="symbol"||typeof a=="boolean"?null:typeof a=="function"?a:fu(""+a)}function cw(a,i){var s=i.ownerDocument.createElement("input");return s.name=i.name,s.value=i.value,a.id&&s.setAttribute("form",a.id),i.parentNode.insertBefore(s,i),a=new FormData(a),s.parentNode.removeChild(s),a}function d3(a,i,s,c,m){if(i==="submit"&&s&&s.stateNode===m){var v=uw((m[mn]||null).action),j=c.submitter;j&&(i=(i=j[mn]||null)?uw(i.formAction):j.getAttribute("formAction"),i!==null&&(v=i,j=null));var C=new mu("action","action",null,c,m);a.push({event:C,listeners:[{instance:null,listener:function(){if(c.defaultPrevented){if(Oi!==0){var D=j?cw(m,j):new FormData(m);Wp(s,{pending:!0,data:D,method:m.method,action:v},null,D)}}else typeof v=="function"&&(C.preventDefault(),D=j?cw(m,j):new FormData(m),Wp(s,{pending:!0,data:D,method:m.method,action:v},v,D))},currentTarget:m}]})}}for(var _h=0;_h<mp.length;_h++){var Ph=mp[_h],p3=Ph.toLowerCase(),h3=Ph[0].toUpperCase()+Ph.slice(1);ur(p3,"on"+h3)}ur(Hb,"onAnimationEnd"),ur(Yb,"onAnimationIteration"),ur(Kb,"onAnimationStart"),ur("dblclick","onDoubleClick"),ur("focusin","onFocus"),ur("focusout","onBlur"),ur(_4,"onTransitionRun"),ur(P4,"onTransitionStart"),ur(D4,"onTransitionCancel"),ur(Gb,"onTransitionEnd"),Qi("onMouseEnter",["mouseout","mouseover"]),Qi("onMouseLeave",["mouseout","mouseover"]),Qi("onPointerEnter",["pointerout","pointerover"]),Qi("onPointerLeave",["pointerout","pointerover"]),ui("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ui("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ui("onBeforeInput",["compositionend","keypress","textInput","paste"]),ui("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ui("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ui("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),m3=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Zl));function fw(a,i){i=(i&4)!==0;for(var s=0;s<a.length;s++){var c=a[s],m=c.event;c=c.listeners;e:{var v=void 0;if(i)for(var j=c.length-1;0<=j;j--){var C=c[j],D=C.instance,U=C.currentTarget;if(C=C.listener,D!==v&&m.isPropagationStopped())break e;v=C,m.currentTarget=U;try{v(m)}catch(F){Iu(F)}m.currentTarget=null,v=D}else for(j=0;j<c.length;j++){if(C=c[j],D=C.instance,U=C.currentTarget,C=C.listener,D!==v&&m.isPropagationStopped())break e;v=C,m.currentTarget=U;try{v(m)}catch(F){Iu(F)}m.currentTarget=null,v=D}}}}function Ne(a,i){var s=i[Kd];s===void 0&&(s=i[Kd]=new Set);var c=a+"__bubble";s.has(c)||(dw(i,a,2,!1),s.add(c))}function Dh(a,i,s){var c=0;i&&(c|=4),dw(s,a,c,i)}var tc="_reactListening"+Math.random().toString(36).slice(2);function zh(a){if(!a[tc]){a[tc]=!0,ib.forEach(function(s){s!=="selectionchange"&&(m3.has(s)||Dh(s,!1,a),Dh(s,!0,a))});var i=a.nodeType===9?a:a.ownerDocument;i===null||i[tc]||(i[tc]=!0,Dh("selectionchange",!1,i))}}function dw(a,i,s,c){switch(Nw(i)){case 2:var m=q3;break;case 8:m=H3;break;default:m=Vh}s=m.bind(null,i,s,a),m=void 0,!np||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(m=!0),c?m!==void 0?a.addEventListener(i,s,{capture:!0,passive:m}):a.addEventListener(i,s,!0):m!==void 0?a.addEventListener(i,s,{passive:m}):a.addEventListener(i,s,!1)}function Rh(a,i,s,c,m){var v=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var j=c.tag;if(j===3||j===4){var C=c.stateNode.containerInfo;if(C===m)break;if(j===4)for(j=c.return;j!==null;){var D=j.tag;if((D===3||D===4)&&j.stateNode.containerInfo===m)return;j=j.return}for(;C!==null;){if(j=Fi(C),j===null)return;if(D=j.tag,D===5||D===6||D===26||D===27){c=v=j;continue e}C=C.parentNode}}c=c.return}bb(function(){var U=v,F=ep(s),ee=[];e:{var I=Xb.get(a);if(I!==void 0){var H=mu,je=a;switch(a){case"keypress":if(pu(s)===0)break e;case"keydown":case"keyup":H=u4;break;case"focusin":je="focus",H=op;break;case"focusout":je="blur",H=op;break;case"beforeblur":case"afterblur":H=op;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":H=Sb;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":H=ZM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":H=d4;break;case Hb:case Yb:case Kb:H=e4;break;case Gb:H=h4;break;case"scroll":case"scrollend":H=FM;break;case"wheel":H=g4;break;case"copy":case"cut":case"paste":H=n4;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":H=Ab;break;case"toggle":case"beforetoggle":H=y4}var Ee=(i&4)!==0,Je=!Ee&&(a==="scroll"||a==="scrollend"),L=Ee?I!==null?I+"Capture":null:I;Ee=[];for(var N=U,B;N!==null;){var Q=N;if(B=Q.stateNode,Q=Q.tag,Q!==5&&Q!==26&&Q!==27||B===null||L===null||(Q=gl(N,L),Q!=null&&Ee.push(Ql(N,Q,B))),Je)break;N=N.return}0<Ee.length&&(I=new H(I,je,null,s,F),ee.push({event:I,listeners:Ee}))}}if((i&7)===0){e:{if(I=a==="mouseover"||a==="pointerover",H=a==="mouseout"||a==="pointerout",I&&s!==Jd&&(je=s.relatedTarget||s.fromElement)&&(Fi(je)||je[Vi]))break e;if((H||I)&&(I=F.window===F?F:(I=F.ownerDocument)?I.defaultView||I.parentWindow:window,H?(je=s.relatedTarget||s.toElement,H=U,je=je?Fi(je):null,je!==null&&(Je=l(je),Ee=je.tag,je!==Je||Ee!==5&&Ee!==27&&Ee!==6)&&(je=null)):(H=null,je=U),H!==je)){if(Ee=Sb,Q="onMouseLeave",L="onMouseEnter",N="mouse",(a==="pointerout"||a==="pointerover")&&(Ee=Ab,Q="onPointerLeave",L="onPointerEnter",N="pointer"),Je=H==null?I:ml(H),B=je==null?I:ml(je),I=new Ee(Q,N+"leave",H,s,F),I.target=Je,I.relatedTarget=B,Q=null,Fi(F)===U&&(Ee=new Ee(L,N+"enter",je,s,F),Ee.target=B,Ee.relatedTarget=Je,Q=Ee),Je=Q,H&&je)t:{for(Ee=H,L=je,N=0,B=Ee;B;B=Mo(B))N++;for(B=0,Q=L;Q;Q=Mo(Q))B++;for(;0<N-B;)Ee=Mo(Ee),N--;for(;0<B-N;)L=Mo(L),B--;for(;N--;){if(Ee===L||L!==null&&Ee===L.alternate)break t;Ee=Mo(Ee),L=Mo(L)}Ee=null}else Ee=null;H!==null&&pw(ee,I,H,Ee,!1),je!==null&&Je!==null&&pw(ee,Je,je,Ee,!0)}}e:{if(I=U?ml(U):window,H=I.nodeName&&I.nodeName.toLowerCase(),H==="select"||H==="input"&&I.type==="file")var he=Pb;else if(Mb(I))if(Db)he=C4;else{he=j4;var De=O4}else H=I.nodeName,!H||H.toLowerCase()!=="input"||I.type!=="checkbox"&&I.type!=="radio"?U&&Qd(U.elementType)&&(he=Pb):he=T4;if(he&&(he=he(a,U))){_b(ee,he,s,F);break e}De&&De(a,I,U),a==="focusout"&&U&&I.type==="number"&&U.memoizedProps.value!=null&&Zd(I,"number",I.value)}switch(De=U?ml(U):window,a){case"focusin":(Mb(De)||De.contentEditable==="true")&&(io=De,dp=U,Al=null);break;case"focusout":Al=dp=io=null;break;case"mousedown":pp=!0;break;case"contextmenu":case"mouseup":case"dragend":pp=!1,Ib(ee,s,F);break;case"selectionchange":if(M4)break;case"keydown":case"keyup":Ib(ee,s,F)}var ve;if(sp)e:{switch(a){case"compositionstart":var Ae="onCompositionStart";break e;case"compositionend":Ae="onCompositionEnd";break e;case"compositionupdate":Ae="onCompositionUpdate";break e}Ae=void 0}else ao?Cb(a,s)&&(Ae="onCompositionEnd"):a==="keydown"&&s.keyCode===229&&(Ae="onCompositionStart");Ae&&(Ob&&s.locale!=="ko"&&(ao||Ae!=="onCompositionStart"?Ae==="onCompositionEnd"&&ao&&(ve=xb()):(Aa=F,rp="value"in Aa?Aa.value:Aa.textContent,ao=!0)),De=nc(U,Ae),0<De.length&&(Ae=new Eb(Ae,a,null,s,F),ee.push({event:Ae,listeners:De}),ve?Ae.data=ve:(ve=kb(s),ve!==null&&(Ae.data=ve)))),(ve=x4?w4(a,s):S4(a,s))&&(Ae=nc(U,"onBeforeInput"),0<Ae.length&&(De=new Eb("onBeforeInput","beforeinput",null,s,F),ee.push({event:De,listeners:Ae}),De.data=ve)),d3(ee,a,U,s,F)}fw(ee,i)})}function Ql(a,i,s){return{instance:a,listener:i,currentTarget:s}}function nc(a,i){for(var s=i+"Capture",c=[];a!==null;){var m=a,v=m.stateNode;if(m=m.tag,m!==5&&m!==26&&m!==27||v===null||(m=gl(a,s),m!=null&&c.unshift(Ql(a,m,v)),m=gl(a,i),m!=null&&c.push(Ql(a,m,v))),a.tag===3)return c;a=a.return}return[]}function Mo(a){if(a===null)return null;do a=a.return;while(a&&a.tag!==5&&a.tag!==27);return a||null}function pw(a,i,s,c,m){for(var v=i._reactName,j=[];s!==null&&s!==c;){var C=s,D=C.alternate,U=C.stateNode;if(C=C.tag,D!==null&&D===c)break;C!==5&&C!==26&&C!==27||U===null||(D=U,m?(U=gl(s,v),U!=null&&j.unshift(Ql(s,U,D))):m||(U=gl(s,v),U!=null&&j.push(Ql(s,U,D)))),s=s.return}j.length!==0&&a.push({event:i,listeners:j})}var g3=/\r\n?/g,v3=/\u0000|\uFFFD/g;function hw(a){return(typeof a=="string"?a:""+a).replace(g3,`
`).replace(v3,"")}function mw(a,i){return i=hw(i),hw(a)===i}function rc(){}function Qe(a,i,s,c,m,v){switch(s){case"children":typeof c=="string"?i==="body"||i==="textarea"&&c===""||to(a,c):(typeof c=="number"||typeof c=="bigint")&&i!=="body"&&to(a,""+c);break;case"className":su(a,"class",c);break;case"tabIndex":su(a,"tabindex",c);break;case"dir":case"role":case"viewBox":case"width":case"height":su(a,s,c);break;case"style":vb(a,c,v);break;case"data":if(i!=="object"){su(a,"data",c);break}case"src":case"href":if(c===""&&(i!=="a"||s!=="href")){a.removeAttribute(s);break}if(c==null||typeof c=="function"||typeof c=="symbol"||typeof c=="boolean"){a.removeAttribute(s);break}c=fu(""+c),a.setAttribute(s,c);break;case"action":case"formAction":if(typeof c=="function"){a.setAttribute(s,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof v=="function"&&(s==="formAction"?(i!=="input"&&Qe(a,i,"name",m.name,m,null),Qe(a,i,"formEncType",m.formEncType,m,null),Qe(a,i,"formMethod",m.formMethod,m,null),Qe(a,i,"formTarget",m.formTarget,m,null)):(Qe(a,i,"encType",m.encType,m,null),Qe(a,i,"method",m.method,m,null),Qe(a,i,"target",m.target,m,null)));if(c==null||typeof c=="symbol"||typeof c=="boolean"){a.removeAttribute(s);break}c=fu(""+c),a.setAttribute(s,c);break;case"onClick":c!=null&&(a.onclick=rc);break;case"onScroll":c!=null&&Ne("scroll",a);break;case"onScrollEnd":c!=null&&Ne("scrollend",a);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(r(61));if(s=c.__html,s!=null){if(m.children!=null)throw Error(r(60));a.innerHTML=s}}break;case"multiple":a.multiple=c&&typeof c!="function"&&typeof c!="symbol";break;case"muted":a.muted=c&&typeof c!="function"&&typeof c!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(c==null||typeof c=="function"||typeof c=="boolean"||typeof c=="symbol"){a.removeAttribute("xlink:href");break}s=fu(""+c),a.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":c!=null&&typeof c!="function"&&typeof c!="symbol"?a.setAttribute(s,""+c):a.removeAttribute(s);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":c&&typeof c!="function"&&typeof c!="symbol"?a.setAttribute(s,""):a.removeAttribute(s);break;case"capture":case"download":c===!0?a.setAttribute(s,""):c!==!1&&c!=null&&typeof c!="function"&&typeof c!="symbol"?a.setAttribute(s,c):a.removeAttribute(s);break;case"cols":case"rows":case"size":case"span":c!=null&&typeof c!="function"&&typeof c!="symbol"&&!isNaN(c)&&1<=c?a.setAttribute(s,c):a.removeAttribute(s);break;case"rowSpan":case"start":c==null||typeof c=="function"||typeof c=="symbol"||isNaN(c)?a.removeAttribute(s):a.setAttribute(s,c);break;case"popover":Ne("beforetoggle",a),Ne("toggle",a),lu(a,"popover",c);break;case"xlinkActuate":Ur(a,"http://www.w3.org/1999/xlink","xlink:actuate",c);break;case"xlinkArcrole":Ur(a,"http://www.w3.org/1999/xlink","xlink:arcrole",c);break;case"xlinkRole":Ur(a,"http://www.w3.org/1999/xlink","xlink:role",c);break;case"xlinkShow":Ur(a,"http://www.w3.org/1999/xlink","xlink:show",c);break;case"xlinkTitle":Ur(a,"http://www.w3.org/1999/xlink","xlink:title",c);break;case"xlinkType":Ur(a,"http://www.w3.org/1999/xlink","xlink:type",c);break;case"xmlBase":Ur(a,"http://www.w3.org/XML/1998/namespace","xml:base",c);break;case"xmlLang":Ur(a,"http://www.w3.org/XML/1998/namespace","xml:lang",c);break;case"xmlSpace":Ur(a,"http://www.w3.org/XML/1998/namespace","xml:space",c);break;case"is":lu(a,"is",c);break;case"innerText":case"textContent":break;default:(!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(s=XM.get(s)||s,lu(a,s,c))}}function Nh(a,i,s,c,m,v){switch(s){case"style":vb(a,c,v);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(r(61));if(s=c.__html,s!=null){if(m.children!=null)throw Error(r(60));a.innerHTML=s}}break;case"children":typeof c=="string"?to(a,c):(typeof c=="number"||typeof c=="bigint")&&to(a,""+c);break;case"onScroll":c!=null&&Ne("scroll",a);break;case"onScrollEnd":c!=null&&Ne("scrollend",a);break;case"onClick":c!=null&&(a.onclick=rc);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ob.hasOwnProperty(s))e:{if(s[0]==="o"&&s[1]==="n"&&(m=s.endsWith("Capture"),i=s.slice(2,m?s.length-7:void 0),v=a[mn]||null,v=v!=null?v[s]:null,typeof v=="function"&&a.removeEventListener(i,v,m),typeof c=="function")){typeof v!="function"&&v!==null&&(s in a?a[s]=null:a.hasAttribute(s)&&a.removeAttribute(s)),a.addEventListener(i,c,m);break e}s in a?a[s]=c:c===!0?a.setAttribute(s,""):lu(a,s,c)}}}function Vt(a,i,s){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ne("error",a),Ne("load",a);var c=!1,m=!1,v;for(v in s)if(s.hasOwnProperty(v)){var j=s[v];if(j!=null)switch(v){case"src":c=!0;break;case"srcSet":m=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,i));default:Qe(a,i,v,j,s,null)}}m&&Qe(a,i,"srcSet",s.srcSet,s,null),c&&Qe(a,i,"src",s.src,s,null);return;case"input":Ne("invalid",a);var C=v=j=m=null,D=null,U=null;for(c in s)if(s.hasOwnProperty(c)){var F=s[c];if(F!=null)switch(c){case"name":m=F;break;case"type":j=F;break;case"checked":D=F;break;case"defaultChecked":U=F;break;case"value":v=F;break;case"defaultValue":C=F;break;case"children":case"dangerouslySetInnerHTML":if(F!=null)throw Error(r(137,i));break;default:Qe(a,i,c,F,s,null)}}pb(a,v,C,D,U,j,m,!1),uu(a);return;case"select":Ne("invalid",a),c=j=v=null;for(m in s)if(s.hasOwnProperty(m)&&(C=s[m],C!=null))switch(m){case"value":v=C;break;case"defaultValue":j=C;break;case"multiple":c=C;default:Qe(a,i,m,C,s,null)}i=v,s=j,a.multiple=!!c,i!=null?eo(a,!!c,i,!1):s!=null&&eo(a,!!c,s,!0);return;case"textarea":Ne("invalid",a),v=m=c=null;for(j in s)if(s.hasOwnProperty(j)&&(C=s[j],C!=null))switch(j){case"value":c=C;break;case"defaultValue":m=C;break;case"children":v=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(r(91));break;default:Qe(a,i,j,C,s,null)}mb(a,c,m,v),uu(a);return;case"option":for(D in s)if(s.hasOwnProperty(D)&&(c=s[D],c!=null))switch(D){case"selected":a.selected=c&&typeof c!="function"&&typeof c!="symbol";break;default:Qe(a,i,D,c,s,null)}return;case"dialog":Ne("beforetoggle",a),Ne("toggle",a),Ne("cancel",a),Ne("close",a);break;case"iframe":case"object":Ne("load",a);break;case"video":case"audio":for(c=0;c<Zl.length;c++)Ne(Zl[c],a);break;case"image":Ne("error",a),Ne("load",a);break;case"details":Ne("toggle",a);break;case"embed":case"source":case"link":Ne("error",a),Ne("load",a);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(U in s)if(s.hasOwnProperty(U)&&(c=s[U],c!=null))switch(U){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,i));default:Qe(a,i,U,c,s,null)}return;default:if(Qd(i)){for(F in s)s.hasOwnProperty(F)&&(c=s[F],c!==void 0&&Nh(a,i,F,c,s,void 0));return}}for(C in s)s.hasOwnProperty(C)&&(c=s[C],c!=null&&Qe(a,i,C,c,s,null))}function y3(a,i,s,c){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var m=null,v=null,j=null,C=null,D=null,U=null,F=null;for(H in s){var ee=s[H];if(s.hasOwnProperty(H)&&ee!=null)switch(H){case"checked":break;case"value":break;case"defaultValue":D=ee;default:c.hasOwnProperty(H)||Qe(a,i,H,null,c,ee)}}for(var I in c){var H=c[I];if(ee=s[I],c.hasOwnProperty(I)&&(H!=null||ee!=null))switch(I){case"type":v=H;break;case"name":m=H;break;case"checked":U=H;break;case"defaultChecked":F=H;break;case"value":j=H;break;case"defaultValue":C=H;break;case"children":case"dangerouslySetInnerHTML":if(H!=null)throw Error(r(137,i));break;default:H!==ee&&Qe(a,i,I,H,c,ee)}}Wd(a,j,C,D,U,F,v,m);return;case"select":H=j=C=I=null;for(v in s)if(D=s[v],s.hasOwnProperty(v)&&D!=null)switch(v){case"value":break;case"multiple":H=D;default:c.hasOwnProperty(v)||Qe(a,i,v,null,c,D)}for(m in c)if(v=c[m],D=s[m],c.hasOwnProperty(m)&&(v!=null||D!=null))switch(m){case"value":I=v;break;case"defaultValue":C=v;break;case"multiple":j=v;default:v!==D&&Qe(a,i,m,v,c,D)}i=C,s=j,c=H,I!=null?eo(a,!!s,I,!1):!!c!=!!s&&(i!=null?eo(a,!!s,i,!0):eo(a,!!s,s?[]:"",!1));return;case"textarea":H=I=null;for(C in s)if(m=s[C],s.hasOwnProperty(C)&&m!=null&&!c.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:Qe(a,i,C,null,c,m)}for(j in c)if(m=c[j],v=s[j],c.hasOwnProperty(j)&&(m!=null||v!=null))switch(j){case"value":I=m;break;case"defaultValue":H=m;break;case"children":break;case"dangerouslySetInnerHTML":if(m!=null)throw Error(r(91));break;default:m!==v&&Qe(a,i,j,m,c,v)}hb(a,I,H);return;case"option":for(var je in s)if(I=s[je],s.hasOwnProperty(je)&&I!=null&&!c.hasOwnProperty(je))switch(je){case"selected":a.selected=!1;break;default:Qe(a,i,je,null,c,I)}for(D in c)if(I=c[D],H=s[D],c.hasOwnProperty(D)&&I!==H&&(I!=null||H!=null))switch(D){case"selected":a.selected=I&&typeof I!="function"&&typeof I!="symbol";break;default:Qe(a,i,D,I,c,H)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Ee in s)I=s[Ee],s.hasOwnProperty(Ee)&&I!=null&&!c.hasOwnProperty(Ee)&&Qe(a,i,Ee,null,c,I);for(U in c)if(I=c[U],H=s[U],c.hasOwnProperty(U)&&I!==H&&(I!=null||H!=null))switch(U){case"children":case"dangerouslySetInnerHTML":if(I!=null)throw Error(r(137,i));break;default:Qe(a,i,U,I,c,H)}return;default:if(Qd(i)){for(var Je in s)I=s[Je],s.hasOwnProperty(Je)&&I!==void 0&&!c.hasOwnProperty(Je)&&Nh(a,i,Je,void 0,c,I);for(F in c)I=c[F],H=s[F],!c.hasOwnProperty(F)||I===H||I===void 0&&H===void 0||Nh(a,i,F,I,c,H);return}}for(var L in s)I=s[L],s.hasOwnProperty(L)&&I!=null&&!c.hasOwnProperty(L)&&Qe(a,i,L,null,c,I);for(ee in c)I=c[ee],H=s[ee],!c.hasOwnProperty(ee)||I===H||I==null&&H==null||Qe(a,i,ee,I,c,H)}var $h=null,Lh=null;function ac(a){return a.nodeType===9?a:a.ownerDocument}function gw(a){switch(a){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function vw(a,i){if(a===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return a===1&&i==="foreignObject"?0:a}function Bh(a,i){return a==="textarea"||a==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Uh=null;function b3(){var a=window.event;return a&&a.type==="popstate"?a===Uh?!1:(Uh=a,!0):(Uh=null,!1)}var yw=typeof setTimeout=="function"?setTimeout:void 0,x3=typeof clearTimeout=="function"?clearTimeout:void 0,bw=typeof Promise=="function"?Promise:void 0,w3=typeof queueMicrotask=="function"?queueMicrotask:typeof bw<"u"?function(a){return bw.resolve(null).then(a).catch(S3)}:yw;function S3(a){setTimeout(function(){throw a})}function Ua(a){return a==="head"}function xw(a,i){var s=i,c=0,m=0;do{var v=s.nextSibling;if(a.removeChild(s),v&&v.nodeType===8)if(s=v.data,s==="/$"){if(0<c&&8>c){s=c;var j=a.ownerDocument;if(s&1&&Jl(j.documentElement),s&2&&Jl(j.body),s&4)for(s=j.head,Jl(s),j=s.firstChild;j;){var C=j.nextSibling,D=j.nodeName;j[hl]||D==="SCRIPT"||D==="STYLE"||D==="LINK"&&j.rel.toLowerCase()==="stylesheet"||s.removeChild(j),j=C}}if(m===0){a.removeChild(v),ls(i);return}m--}else s==="$"||s==="$?"||s==="$!"?m++:c=s.charCodeAt(0)-48;else c=0;s=v}while(s);ls(i)}function Ih(a){var i=a.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var s=i;switch(i=i.nextSibling,s.nodeName){case"HTML":case"HEAD":case"BODY":Ih(s),Gd(s);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(s.rel.toLowerCase()==="stylesheet")continue}a.removeChild(s)}}function E3(a,i,s,c){for(;a.nodeType===1;){var m=s;if(a.nodeName.toLowerCase()!==i.toLowerCase()){if(!c&&(a.nodeName!=="INPUT"||a.type!=="hidden"))break}else if(c){if(!a[hl])switch(i){case"meta":if(!a.hasAttribute("itemprop"))break;return a;case"link":if(v=a.getAttribute("rel"),v==="stylesheet"&&a.hasAttribute("data-precedence"))break;if(v!==m.rel||a.getAttribute("href")!==(m.href==null||m.href===""?null:m.href)||a.getAttribute("crossorigin")!==(m.crossOrigin==null?null:m.crossOrigin)||a.getAttribute("title")!==(m.title==null?null:m.title))break;return a;case"style":if(a.hasAttribute("data-precedence"))break;return a;case"script":if(v=a.getAttribute("src"),(v!==(m.src==null?null:m.src)||a.getAttribute("type")!==(m.type==null?null:m.type)||a.getAttribute("crossorigin")!==(m.crossOrigin==null?null:m.crossOrigin))&&v&&a.hasAttribute("async")&&!a.hasAttribute("itemprop"))break;return a;default:return a}}else if(i==="input"&&a.type==="hidden"){var v=m.name==null?null:""+m.name;if(m.type==="hidden"&&a.getAttribute("name")===v)return a}else return a;if(a=fr(a.nextSibling),a===null)break}return null}function A3(a,i,s){if(i==="")return null;for(;a.nodeType!==3;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!s||(a=fr(a.nextSibling),a===null))return null;return a}function qh(a){return a.data==="$!"||a.data==="$?"&&a.ownerDocument.readyState==="complete"}function O3(a,i){var s=a.ownerDocument;if(a.data!=="$?"||s.readyState==="complete")i();else{var c=function(){i(),s.removeEventListener("DOMContentLoaded",c)};s.addEventListener("DOMContentLoaded",c),a._reactRetry=c}}function fr(a){for(;a!=null;a=a.nextSibling){var i=a.nodeType;if(i===1||i===3)break;if(i===8){if(i=a.data,i==="$"||i==="$!"||i==="$?"||i==="F!"||i==="F")break;if(i==="/$")return null}}return a}var Hh=null;function ww(a){a=a.previousSibling;for(var i=0;a;){if(a.nodeType===8){var s=a.data;if(s==="$"||s==="$!"||s==="$?"){if(i===0)return a;i--}else s==="/$"&&i++}a=a.previousSibling}return null}function Sw(a,i,s){switch(i=ac(s),a){case"html":if(a=i.documentElement,!a)throw Error(r(452));return a;case"head":if(a=i.head,!a)throw Error(r(453));return a;case"body":if(a=i.body,!a)throw Error(r(454));return a;default:throw Error(r(451))}}function Jl(a){for(var i=a.attributes;i.length;)a.removeAttributeNode(i[0]);Gd(a)}var Zn=new Map,Ew=new Set;function ic(a){return typeof a.getRootNode=="function"?a.getRootNode():a.nodeType===9?a:a.ownerDocument}var ea=G.d;G.d={f:j3,r:T3,D:C3,C:k3,L:M3,m:_3,X:D3,S:P3,M:z3};function j3(){var a=ea.f(),i=Wu();return a||i}function T3(a){var i=Wi(a);i!==null&&i.tag===5&&i.type==="form"?Hx(i):ea.r(a)}var _o=typeof document>"u"?null:document;function Aw(a,i,s){var c=_o;if(c&&typeof i=="string"&&i){var m=Yn(i);m='link[rel="'+a+'"][href="'+m+'"]',typeof s=="string"&&(m+='[crossorigin="'+s+'"]'),Ew.has(m)||(Ew.add(m),a={rel:a,crossOrigin:s,href:i},c.querySelector(m)===null&&(i=c.createElement("link"),Vt(i,"link",a),Lt(i),c.head.appendChild(i)))}}function C3(a){ea.D(a),Aw("dns-prefetch",a,null)}function k3(a,i){ea.C(a,i),Aw("preconnect",a,i)}function M3(a,i,s){ea.L(a,i,s);var c=_o;if(c&&a&&i){var m='link[rel="preload"][as="'+Yn(i)+'"]';i==="image"&&s&&s.imageSrcSet?(m+='[imagesrcset="'+Yn(s.imageSrcSet)+'"]',typeof s.imageSizes=="string"&&(m+='[imagesizes="'+Yn(s.imageSizes)+'"]')):m+='[href="'+Yn(a)+'"]';var v=m;switch(i){case"style":v=Po(a);break;case"script":v=Do(a)}Zn.has(v)||(a=h({rel:"preload",href:i==="image"&&s&&s.imageSrcSet?void 0:a,as:i},s),Zn.set(v,a),c.querySelector(m)!==null||i==="style"&&c.querySelector(es(v))||i==="script"&&c.querySelector(ts(v))||(i=c.createElement("link"),Vt(i,"link",a),Lt(i),c.head.appendChild(i)))}}function _3(a,i){ea.m(a,i);var s=_o;if(s&&a){var c=i&&typeof i.as=="string"?i.as:"script",m='link[rel="modulepreload"][as="'+Yn(c)+'"][href="'+Yn(a)+'"]',v=m;switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":v=Do(a)}if(!Zn.has(v)&&(a=h({rel:"modulepreload",href:a},i),Zn.set(v,a),s.querySelector(m)===null)){switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(s.querySelector(ts(v)))return}c=s.createElement("link"),Vt(c,"link",a),Lt(c),s.head.appendChild(c)}}}function P3(a,i,s){ea.S(a,i,s);var c=_o;if(c&&a){var m=Zi(c).hoistableStyles,v=Po(a);i=i||"default";var j=m.get(v);if(!j){var C={loading:0,preload:null};if(j=c.querySelector(es(v)))C.loading=5;else{a=h({rel:"stylesheet",href:a,"data-precedence":i},s),(s=Zn.get(v))&&Yh(a,s);var D=j=c.createElement("link");Lt(D),Vt(D,"link",a),D._p=new Promise(function(U,F){D.onload=U,D.onerror=F}),D.addEventListener("load",function(){C.loading|=1}),D.addEventListener("error",function(){C.loading|=2}),C.loading|=4,oc(j,i,c)}j={type:"stylesheet",instance:j,count:1,state:C},m.set(v,j)}}}function D3(a,i){ea.X(a,i);var s=_o;if(s&&a){var c=Zi(s).hoistableScripts,m=Do(a),v=c.get(m);v||(v=s.querySelector(ts(m)),v||(a=h({src:a,async:!0},i),(i=Zn.get(m))&&Kh(a,i),v=s.createElement("script"),Lt(v),Vt(v,"link",a),s.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},c.set(m,v))}}function z3(a,i){ea.M(a,i);var s=_o;if(s&&a){var c=Zi(s).hoistableScripts,m=Do(a),v=c.get(m);v||(v=s.querySelector(ts(m)),v||(a=h({src:a,async:!0,type:"module"},i),(i=Zn.get(m))&&Kh(a,i),v=s.createElement("script"),Lt(v),Vt(v,"link",a),s.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},c.set(m,v))}}function Ow(a,i,s,c){var m=(m=At.current)?ic(m):null;if(!m)throw Error(r(446));switch(a){case"meta":case"title":return null;case"style":return typeof s.precedence=="string"&&typeof s.href=="string"?(i=Po(s.href),s=Zi(m).hoistableStyles,c=s.get(i),c||(c={type:"style",instance:null,count:0,state:null},s.set(i,c)),c):{type:"void",instance:null,count:0,state:null};case"link":if(s.rel==="stylesheet"&&typeof s.href=="string"&&typeof s.precedence=="string"){a=Po(s.href);var v=Zi(m).hoistableStyles,j=v.get(a);if(j||(m=m.ownerDocument||m,j={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},v.set(a,j),(v=m.querySelector(es(a)))&&!v._p&&(j.instance=v,j.state.loading=5),Zn.has(a)||(s={rel:"preload",as:"style",href:s.href,crossOrigin:s.crossOrigin,integrity:s.integrity,media:s.media,hrefLang:s.hrefLang,referrerPolicy:s.referrerPolicy},Zn.set(a,s),v||R3(m,a,s,j.state))),i&&c===null)throw Error(r(528,""));return j}if(i&&c!==null)throw Error(r(529,""));return null;case"script":return i=s.async,s=s.src,typeof s=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=Do(s),s=Zi(m).hoistableScripts,c=s.get(i),c||(c={type:"script",instance:null,count:0,state:null},s.set(i,c)),c):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,a))}}function Po(a){return'href="'+Yn(a)+'"'}function es(a){return'link[rel="stylesheet"]['+a+"]"}function jw(a){return h({},a,{"data-precedence":a.precedence,precedence:null})}function R3(a,i,s,c){a.querySelector('link[rel="preload"][as="style"]['+i+"]")?c.loading=1:(i=a.createElement("link"),c.preload=i,i.addEventListener("load",function(){return c.loading|=1}),i.addEventListener("error",function(){return c.loading|=2}),Vt(i,"link",s),Lt(i),a.head.appendChild(i))}function Do(a){return'[src="'+Yn(a)+'"]'}function ts(a){return"script[async]"+a}function Tw(a,i,s){if(i.count++,i.instance===null)switch(i.type){case"style":var c=a.querySelector('style[data-href~="'+Yn(s.href)+'"]');if(c)return i.instance=c,Lt(c),c;var m=h({},s,{"data-href":s.href,"data-precedence":s.precedence,href:null,precedence:null});return c=(a.ownerDocument||a).createElement("style"),Lt(c),Vt(c,"style",m),oc(c,s.precedence,a),i.instance=c;case"stylesheet":m=Po(s.href);var v=a.querySelector(es(m));if(v)return i.state.loading|=4,i.instance=v,Lt(v),v;c=jw(s),(m=Zn.get(m))&&Yh(c,m),v=(a.ownerDocument||a).createElement("link"),Lt(v);var j=v;return j._p=new Promise(function(C,D){j.onload=C,j.onerror=D}),Vt(v,"link",c),i.state.loading|=4,oc(v,s.precedence,a),i.instance=v;case"script":return v=Do(s.src),(m=a.querySelector(ts(v)))?(i.instance=m,Lt(m),m):(c=s,(m=Zn.get(v))&&(c=h({},s),Kh(c,m)),a=a.ownerDocument||a,m=a.createElement("script"),Lt(m),Vt(m,"link",c),a.head.appendChild(m),i.instance=m);case"void":return null;default:throw Error(r(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(c=i.instance,i.state.loading|=4,oc(c,s.precedence,a));return i.instance}function oc(a,i,s){for(var c=s.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),m=c.length?c[c.length-1]:null,v=m,j=0;j<c.length;j++){var C=c[j];if(C.dataset.precedence===i)v=C;else if(v!==m)break}v?v.parentNode.insertBefore(a,v.nextSibling):(i=s.nodeType===9?s.head:s,i.insertBefore(a,i.firstChild))}function Yh(a,i){a.crossOrigin==null&&(a.crossOrigin=i.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=i.referrerPolicy),a.title==null&&(a.title=i.title)}function Kh(a,i){a.crossOrigin==null&&(a.crossOrigin=i.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=i.referrerPolicy),a.integrity==null&&(a.integrity=i.integrity)}var lc=null;function Cw(a,i,s){if(lc===null){var c=new Map,m=lc=new Map;m.set(s,c)}else m=lc,c=m.get(s),c||(c=new Map,m.set(s,c));if(c.has(a))return c;for(c.set(a,null),s=s.getElementsByTagName(a),m=0;m<s.length;m++){var v=s[m];if(!(v[hl]||v[en]||a==="link"&&v.getAttribute("rel")==="stylesheet")&&v.namespaceURI!=="http://www.w3.org/2000/svg"){var j=v.getAttribute(i)||"";j=a+j;var C=c.get(j);C?C.push(v):c.set(j,[v])}}return c}function kw(a,i,s){a=a.ownerDocument||a,a.head.insertBefore(s,i==="title"?a.querySelector("head > title"):null)}function N3(a,i,s){if(s===1||i.itemProp!=null)return!1;switch(a){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return a=i.disabled,typeof i.precedence=="string"&&a==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function Mw(a){return!(a.type==="stylesheet"&&(a.state.loading&3)===0)}var ns=null;function $3(){}function L3(a,i,s){if(ns===null)throw Error(r(475));var c=ns;if(i.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var m=Po(s.href),v=a.querySelector(es(m));if(v){a=v._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(c.count++,c=sc.bind(c),a.then(c,c)),i.state.loading|=4,i.instance=v,Lt(v);return}v=a.ownerDocument||a,s=jw(s),(m=Zn.get(m))&&Yh(s,m),v=v.createElement("link"),Lt(v);var j=v;j._p=new Promise(function(C,D){j.onload=C,j.onerror=D}),Vt(v,"link",s),i.instance=v}c.stylesheets===null&&(c.stylesheets=new Map),c.stylesheets.set(i,a),(a=i.state.preload)&&(i.state.loading&3)===0&&(c.count++,i=sc.bind(c),a.addEventListener("load",i),a.addEventListener("error",i))}}function B3(){if(ns===null)throw Error(r(475));var a=ns;return a.stylesheets&&a.count===0&&Gh(a,a.stylesheets),0<a.count?function(i){var s=setTimeout(function(){if(a.stylesheets&&Gh(a,a.stylesheets),a.unsuspend){var c=a.unsuspend;a.unsuspend=null,c()}},6e4);return a.unsuspend=i,function(){a.unsuspend=null,clearTimeout(s)}}:null}function sc(){if(this.count--,this.count===0){if(this.stylesheets)Gh(this,this.stylesheets);else if(this.unsuspend){var a=this.unsuspend;this.unsuspend=null,a()}}}var uc=null;function Gh(a,i){a.stylesheets=null,a.unsuspend!==null&&(a.count++,uc=new Map,i.forEach(U3,a),uc=null,sc.call(a))}function U3(a,i){if(!(i.state.loading&4)){var s=uc.get(a);if(s)var c=s.get(null);else{s=new Map,uc.set(a,s);for(var m=a.querySelectorAll("link[data-precedence],style[data-precedence]"),v=0;v<m.length;v++){var j=m[v];(j.nodeName==="LINK"||j.getAttribute("media")!=="not all")&&(s.set(j.dataset.precedence,j),c=j)}c&&s.set(null,c)}m=i.instance,j=m.getAttribute("data-precedence"),v=s.get(j)||c,v===c&&s.set(null,m),s.set(j,m),this.count++,c=sc.bind(this),m.addEventListener("load",c),m.addEventListener("error",c),v?v.parentNode.insertBefore(m,v.nextSibling):(a=a.nodeType===9?a.head:a,a.insertBefore(m,a.firstChild)),i.state.loading|=4}}var rs={$$typeof:k,Provider:null,Consumer:null,_currentValue:ie,_currentValue2:ie,_threadCount:0};function I3(a,i,s,c,m,v,j,C){this.tag=1,this.containerInfo=a,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=si(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=si(0),this.hiddenUpdates=si(null),this.identifierPrefix=c,this.onUncaughtError=m,this.onCaughtError=v,this.onRecoverableError=j,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=C,this.incompleteTransitions=new Map}function _w(a,i,s,c,m,v,j,C,D,U,F,ee){return a=new I3(a,i,s,j,C,D,U,ee),i=1,v===!0&&(i|=24),v=Tn(3,null,null,i),a.current=v,v.stateNode=a,i=Tp(),i.refCount++,a.pooledCache=i,i.refCount++,v.memoizedState={element:c,isDehydrated:s,cache:i},_p(v),a}function Pw(a){return a?(a=uo,a):uo}function Dw(a,i,s,c,m,v){m=Pw(m),c.context===null?c.context=m:c.pendingContext=m,c=Ta(i),c.payload={element:s},v=v===void 0?null:v,v!==null&&(c.callback=v),s=Ca(a,c,i),s!==null&&(Pn(s,a,i),Dl(s,a,i))}function zw(a,i){if(a=a.memoizedState,a!==null&&a.dehydrated!==null){var s=a.retryLane;a.retryLane=s!==0&&s<i?s:i}}function Xh(a,i){zw(a,i),(a=a.alternate)&&zw(a,i)}function Rw(a){if(a.tag===13){var i=so(a,67108864);i!==null&&Pn(i,a,67108864),Xh(a,67108864)}}var cc=!0;function q3(a,i,s,c){var m=$.T;$.T=null;var v=G.p;try{G.p=2,Vh(a,i,s,c)}finally{G.p=v,$.T=m}}function H3(a,i,s,c){var m=$.T;$.T=null;var v=G.p;try{G.p=8,Vh(a,i,s,c)}finally{G.p=v,$.T=m}}function Vh(a,i,s,c){if(cc){var m=Fh(c);if(m===null)Rh(a,i,c,fc,s),$w(a,c);else if(K3(m,a,i,s,c))c.stopPropagation();else if($w(a,c),i&4&&-1<Y3.indexOf(a)){for(;m!==null;){var v=Wi(m);if(v!==null)switch(v.tag){case 3:if(v=v.stateNode,v.current.memoizedState.isDehydrated){var j=Qt(v.pendingLanes);if(j!==0){var C=v;for(C.pendingLanes|=2,C.entangledLanes|=2;j;){var D=1<<31-Ce(j);C.entanglements[1]|=D,j&=~D}Tr(v),(Xe&6)===0&&(Vu=st()+500,Wl(0))}}break;case 13:C=so(v,2),C!==null&&Pn(C,v,2),Wu(),Xh(v,2)}if(v=Fh(c),v===null&&Rh(a,i,c,fc,s),v===m)break;m=v}m!==null&&c.stopPropagation()}else Rh(a,i,c,null,s)}}function Fh(a){return a=ep(a),Wh(a)}var fc=null;function Wh(a){if(fc=null,a=Fi(a),a!==null){var i=l(a);if(i===null)a=null;else{var s=i.tag;if(s===13){if(a=u(i),a!==null)return a;a=null}else if(s===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;a=null}else i!==a&&(a=null)}}return fc=a,null}function Nw(a){switch(a){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(X()){case te:return 2;case Z:return 8;case W:case oe:return 32;case le:return 268435456;default:return 32}default:return 32}}var Zh=!1,Ia=null,qa=null,Ha=null,as=new Map,is=new Map,Ya=[],Y3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function $w(a,i){switch(a){case"focusin":case"focusout":Ia=null;break;case"dragenter":case"dragleave":qa=null;break;case"mouseover":case"mouseout":Ha=null;break;case"pointerover":case"pointerout":as.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":is.delete(i.pointerId)}}function os(a,i,s,c,m,v){return a===null||a.nativeEvent!==v?(a={blockedOn:i,domEventName:s,eventSystemFlags:c,nativeEvent:v,targetContainers:[m]},i!==null&&(i=Wi(i),i!==null&&Rw(i)),a):(a.eventSystemFlags|=c,i=a.targetContainers,m!==null&&i.indexOf(m)===-1&&i.push(m),a)}function K3(a,i,s,c,m){switch(i){case"focusin":return Ia=os(Ia,a,i,s,c,m),!0;case"dragenter":return qa=os(qa,a,i,s,c,m),!0;case"mouseover":return Ha=os(Ha,a,i,s,c,m),!0;case"pointerover":var v=m.pointerId;return as.set(v,os(as.get(v)||null,a,i,s,c,m)),!0;case"gotpointercapture":return v=m.pointerId,is.set(v,os(is.get(v)||null,a,i,s,c,m)),!0}return!1}function Lw(a){var i=Fi(a.target);if(i!==null){var s=l(i);if(s!==null){if(i=s.tag,i===13){if(i=u(s),i!==null){a.blockedOn=i,LM(a.priority,function(){if(s.tag===13){var c=_n();c=Hd(c);var m=so(s,c);m!==null&&Pn(m,s,c),Xh(s,c)}});return}}else if(i===3&&s.stateNode.current.memoizedState.isDehydrated){a.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}a.blockedOn=null}function dc(a){if(a.blockedOn!==null)return!1;for(var i=a.targetContainers;0<i.length;){var s=Fh(a.nativeEvent);if(s===null){s=a.nativeEvent;var c=new s.constructor(s.type,s);Jd=c,s.target.dispatchEvent(c),Jd=null}else return i=Wi(s),i!==null&&Rw(i),a.blockedOn=s,!1;i.shift()}return!0}function Bw(a,i,s){dc(a)&&s.delete(i)}function G3(){Zh=!1,Ia!==null&&dc(Ia)&&(Ia=null),qa!==null&&dc(qa)&&(qa=null),Ha!==null&&dc(Ha)&&(Ha=null),as.forEach(Bw),is.forEach(Bw)}function pc(a,i){a.blockedOn===i&&(a.blockedOn=null,Zh||(Zh=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,G3)))}var hc=null;function Uw(a){hc!==a&&(hc=a,e.unstable_scheduleCallback(e.unstable_NormalPriority,function(){hc===a&&(hc=null);for(var i=0;i<a.length;i+=3){var s=a[i],c=a[i+1],m=a[i+2];if(typeof c!="function"){if(Wh(c||s)===null)continue;break}var v=Wi(s);v!==null&&(a.splice(i,3),i-=3,Wp(v,{pending:!0,data:m,method:s.method,action:c},c,m))}}))}function ls(a){function i(D){return pc(D,a)}Ia!==null&&pc(Ia,a),qa!==null&&pc(qa,a),Ha!==null&&pc(Ha,a),as.forEach(i),is.forEach(i);for(var s=0;s<Ya.length;s++){var c=Ya[s];c.blockedOn===a&&(c.blockedOn=null)}for(;0<Ya.length&&(s=Ya[0],s.blockedOn===null);)Lw(s),s.blockedOn===null&&Ya.shift();if(s=(a.ownerDocument||a).$$reactFormReplay,s!=null)for(c=0;c<s.length;c+=3){var m=s[c],v=s[c+1],j=m[mn]||null;if(typeof v=="function")j||Uw(s);else if(j){var C=null;if(v&&v.hasAttribute("formAction")){if(m=v,j=v[mn]||null)C=j.formAction;else if(Wh(m)!==null)continue}else C=j.action;typeof C=="function"?s[c+1]=C:(s.splice(c,3),c-=3),Uw(s)}}}function Qh(a){this._internalRoot=a}mc.prototype.render=Qh.prototype.render=function(a){var i=this._internalRoot;if(i===null)throw Error(r(409));var s=i.current,c=_n();Dw(s,c,a,i,null,null)},mc.prototype.unmount=Qh.prototype.unmount=function(){var a=this._internalRoot;if(a!==null){this._internalRoot=null;var i=a.containerInfo;Dw(a.current,2,null,a,null,null),Wu(),i[Vi]=null}};function mc(a){this._internalRoot=a}mc.prototype.unstable_scheduleHydration=function(a){if(a){var i=rb();a={blockedOn:null,target:a,priority:i};for(var s=0;s<Ya.length&&i!==0&&i<Ya[s].priority;s++);Ya.splice(s,0,a),s===0&&Lw(a)}};var Iw=t.version;if(Iw!=="19.1.1")throw Error(r(527,Iw,"19.1.1"));G.findDOMNode=function(a){var i=a._reactInternals;if(i===void 0)throw typeof a.render=="function"?Error(r(188)):(a=Object.keys(a).join(","),Error(r(268,a)));return a=d(i),a=a!==null?p(a):null,a=a===null?null:a.stateNode,a};var X3={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:$,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var gc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!gc.isDisabled&&gc.supportsFiber)try{de=gc.inject(X3),xe=gc}catch{}}return cs.createRoot=function(a,i){if(!o(a))throw Error(r(299));var s=!1,c="",m=r1,v=a1,j=i1,C=null;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onUncaughtError!==void 0&&(m=i.onUncaughtError),i.onCaughtError!==void 0&&(v=i.onCaughtError),i.onRecoverableError!==void 0&&(j=i.onRecoverableError),i.unstable_transitionCallbacks!==void 0&&(C=i.unstable_transitionCallbacks)),i=_w(a,1,!1,null,null,s,c,m,v,j,C,null),a[Vi]=i.current,zh(a),new Qh(i)},cs.hydrateRoot=function(a,i,s){if(!o(a))throw Error(r(299));var c=!1,m="",v=r1,j=a1,C=i1,D=null,U=null;return s!=null&&(s.unstable_strictMode===!0&&(c=!0),s.identifierPrefix!==void 0&&(m=s.identifierPrefix),s.onUncaughtError!==void 0&&(v=s.onUncaughtError),s.onCaughtError!==void 0&&(j=s.onCaughtError),s.onRecoverableError!==void 0&&(C=s.onRecoverableError),s.unstable_transitionCallbacks!==void 0&&(D=s.unstable_transitionCallbacks),s.formState!==void 0&&(U=s.formState)),i=_w(a,1,!0,i,s??null,c,m,v,j,C,D,U),i.context=Pw(null),s=i.current,c=_n(),c=Hd(c),m=Ta(c),m.callback=null,Ca(s,m,c),s=c,i.current.lanes=s,ct(i,s),Tr(i),a[Vi]=i.current,zh(a),new mc(i)},cs.version="19.1.1",cs}var eS;function O_(){if(eS)return rm.exports;eS=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch{}}return e(),rm.exports=A_(),rm.exports}var j_=O_();/**
 * react-router v7.9.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var tS="popstate";function T_(e={}){function t(r,o){let{pathname:l,search:u,hash:f}=r.location;return ev("",{pathname:l,search:u,hash:f},o.state&&o.state.usr||null,o.state&&o.state.key||"default")}function n(r,o){return typeof o=="string"?o:Ms(o)}return k_(t,n,null,e)}function ht(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function vr(e,t){if(!e)try{throw new Error(t)}catch{}}function C_(){return Math.random().toString(36).substring(2,10)}function nS(e,t){return{usr:e.state,key:e.key,idx:t}}function ev(e,t,n=null,r){return{pathname:typeof e=="string"?e:e.pathname,search:"",hash:"",...typeof t=="string"?tl(t):t,state:n,key:t&&t.key||r||C_()}}function Ms({pathname:e="/",search:t="",hash:n=""}){return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),n&&n!=="#"&&(e+=n.charAt(0)==="#"?n:"#"+n),e}function tl(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf("?");r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function k_(e,t,n,r={}){let{window:o=document.defaultView,v5Compat:l=!1}=r,u=o.history,f="POP",d=null,p=h();p==null&&(p=0,u.replaceState({...u.state,idx:p},""));function h(){return(u.state||{idx:null}).idx}function g(){f="POP";let A=h(),T=A==null?null:A-p;p=A,d&&d({action:f,location:S.location,delta:T})}function y(A,T){f="PUSH";let M=ev(S.location,A,T);p=h()+1;let k=nS(M,p),P=S.createHref(M);try{u.pushState(k,"",P)}catch(_){if(_ instanceof DOMException&&_.name==="DataCloneError")throw _;o.location.assign(P)}l&&d&&d({action:f,location:S.location,delta:1})}function w(A,T){f="REPLACE";let M=ev(S.location,A,T);p=h();let k=nS(M,p),P=S.createHref(M);u.replaceState(k,"",P),l&&d&&d({action:f,location:S.location,delta:0})}function E(A){return M_(A)}let S={get action(){return f},get location(){return e(o,u)},listen(A){if(d)throw new Error("A history only accepts one active listener");return o.addEventListener(tS,g),d=A,()=>{o.removeEventListener(tS,g),d=null}},createHref(A){return t(o,A)},createURL:E,encodeLocation(A){let T=E(A);return{pathname:T.pathname,search:T.search,hash:T.hash}},push:y,replace:w,go(A){return u.go(A)}};return S}function M_(e,t=!1){let n="http://localhost";typeof window<"u"&&(n=window.location.origin!=="null"?window.location.origin:window.location.href),ht(n,"No window.location.(origin|href) available to create URL");let r=typeof e=="string"?e:Ms(e);return r=r.replace(/ $/,"%20"),!t&&r.startsWith("//")&&(r=n+r),new URL(r,n)}function ZO(e,t,n="/"){return __(e,t,n,!1)}function __(e,t,n,r){let o=typeof t=="string"?tl(t):t,l=ca(o.pathname||"/",n);if(l==null)return null;let u=QO(e);P_(u);let f=null;for(let d=0;f==null&&d<u.length;++d){let p=H_(l);f=I_(u[d],p,r)}return f}function QO(e,t=[],n=[],r="",o=!1){let l=(u,f,d=o,p)=>{let h={relativePath:p===void 0?u.path||"":p,caseSensitive:u.caseSensitive===!0,childrenIndex:f,route:u};if(h.relativePath.startsWith("/")){if(!h.relativePath.startsWith(r)&&d)return;ht(h.relativePath.startsWith(r),`Absolute route path "${h.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),h.relativePath=h.relativePath.slice(r.length)}let g=la([r,h.relativePath]),y=n.concat(h);u.children&&u.children.length>0&&(ht(u.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${g}".`),QO(u.children,t,y,g,d)),!(u.path==null&&!u.index)&&t.push({path:g,score:B_(g,u.index),routesMeta:y})};return e.forEach((u,f)=>{if(u.path===""||!u.path?.includes("?"))l(u,f);else for(let d of JO(u.path))l(u,f,!0,d)}),t}function JO(e){let t=e.split("/");if(t.length===0)return[];let[n,...r]=t,o=n.endsWith("?"),l=n.replace(/\?$/,"");if(r.length===0)return o?[l,""]:[l];let u=JO(r.join("/")),f=[];return f.push(...u.map(d=>d===""?l:[l,d].join("/"))),o&&f.push(...u),f.map(d=>e.startsWith("/")&&d===""?"/":d)}function P_(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:U_(t.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}var D_=/^:[\w-]+$/,z_=3,R_=2,N_=1,$_=10,L_=-2,rS=e=>e==="*";function B_(e,t){let n=e.split("/"),r=n.length;return n.some(rS)&&(r+=L_),t&&(r+=R_),n.filter(o=>!rS(o)).reduce((o,l)=>o+(D_.test(l)?z_:l===""?N_:$_),r)}function U_(e,t){return e.length===t.length&&e.slice(0,-1).every((r,o)=>r===t[o])?e[e.length-1]-t[t.length-1]:0}function I_(e,t,n=!1){let{routesMeta:r}=e,o={},l="/",u=[];for(let f=0;f<r.length;++f){let d=r[f],p=f===r.length-1,h=l==="/"?t:t.slice(l.length)||"/",g=sf({path:d.relativePath,caseSensitive:d.caseSensitive,end:p},h),y=d.route;if(!g&&p&&n&&!r[r.length-1].route.index&&(g=sf({path:d.relativePath,caseSensitive:d.caseSensitive,end:!1},h)),!g)return null;Object.assign(o,g.params),u.push({params:o,pathname:la([l,g.pathname]),pathnameBase:X_(la([l,g.pathnameBase])),route:y}),g.pathnameBase!=="/"&&(l=la([l,g.pathnameBase]))}return u}function sf(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=q_(e.path,e.caseSensitive,e.end),o=t.match(n);if(!o)return null;let l=o[0],u=l.replace(/(.)\/+$/,"$1"),f=o.slice(1);return{params:r.reduce((p,{paramName:h,isOptional:g},y)=>{if(h==="*"){let E=f[y]||"";u=l.slice(0,l.length-E.length).replace(/(.)\/+$/,"$1")}const w=f[y];return g&&!w?p[h]=void 0:p[h]=(w||"").replace(/%2F/g,"/"),p},{}),pathname:l,pathnameBase:u,pattern:e}}function q_(e,t=!1,n=!0){vr(e==="*"||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let r=[],o="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(u,f,d)=>(r.push({paramName:f,isOptional:d!=null}),d?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return e.endsWith("*")?(r.push({paramName:"*"}),o+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?o+="\\/*$":e!==""&&e!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,t?void 0:"i"),r]}function H_(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return vr(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function ca(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);return r&&r!=="/"?null:e.slice(n)||"/"}function Y_(e,t="/"){let{pathname:n,search:r="",hash:o=""}=typeof e=="string"?tl(e):e;return{pathname:n?n.startsWith("/")?n:K_(n,t):t,search:V_(r),hash:F_(o)}}function K_(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(o=>{o===".."?n.length>1&&n.pop():o!=="."&&n.push(o)}),n.length>1?n.join("/"):"/"}function om(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function G_(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function o0(e){let t=G_(e);return t.map((n,r)=>r===t.length-1?n.pathname:n.pathnameBase)}function l0(e,t,n,r=!1){let o;typeof e=="string"?o=tl(e):(o={...e},ht(!o.pathname||!o.pathname.includes("?"),om("?","pathname","search",o)),ht(!o.pathname||!o.pathname.includes("#"),om("#","pathname","hash",o)),ht(!o.search||!o.search.includes("#"),om("#","search","hash",o)));let l=e===""||o.pathname==="",u=l?"/":o.pathname,f;if(u==null)f=n;else{let g=t.length-1;if(!r&&u.startsWith("..")){let y=u.split("/");for(;y[0]==="..";)y.shift(),g-=1;o.pathname=y.join("/")}f=g>=0?t[g]:"/"}let d=Y_(o,f),p=u&&u!=="/"&&u.endsWith("/"),h=(l||u===".")&&n.endsWith("/");return!d.pathname.endsWith("/")&&(p||h)&&(d.pathname+="/"),d}var la=e=>e.join("/").replace(/\/\/+/g,"/"),X_=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),V_=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,F_=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function W_(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}var ej=["POST","PUT","PATCH","DELETE"];new Set(ej);var Z_=["GET",...ej];new Set(Z_);var nl=b.createContext(null);nl.displayName="DataRouter";var ed=b.createContext(null);ed.displayName="DataRouterState";b.createContext(!1);var tj=b.createContext({isTransitioning:!1});tj.displayName="ViewTransition";var Q_=b.createContext(new Map);Q_.displayName="Fetchers";var J_=b.createContext(null);J_.displayName="Await";var wr=b.createContext(null);wr.displayName="Navigation";var qs=b.createContext(null);qs.displayName="Location";var $r=b.createContext({outlet:null,matches:[],isDataRoute:!1});$r.displayName="Route";var s0=b.createContext(null);s0.displayName="RouteError";function eP(e,{relative:t}={}){ht(rl(),"useHref() may be used only in the context of a <Router> component.");let{basename:n,navigator:r}=b.useContext(wr),{hash:o,pathname:l,search:u}=Hs(e,{relative:t}),f=l;return n!=="/"&&(f=l==="/"?n:la([n,l])),r.createHref({pathname:f,search:u,hash:o})}function rl(){return b.useContext(qs)!=null}function ri(){return ht(rl(),"useLocation() may be used only in the context of a <Router> component."),b.useContext(qs).location}var nj="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function rj(e){b.useContext(wr).static||b.useLayoutEffect(e)}function aj(){let{isDataRoute:e}=b.useContext($r);return e?pP():tP()}function tP(){ht(rl(),"useNavigate() may be used only in the context of a <Router> component.");let e=b.useContext(nl),{basename:t,navigator:n}=b.useContext(wr),{matches:r}=b.useContext($r),{pathname:o}=ri(),l=JSON.stringify(o0(r)),u=b.useRef(!1);return rj(()=>{u.current=!0}),b.useCallback((d,p={})=>{if(vr(u.current,nj),!u.current)return;if(typeof d=="number"){n.go(d);return}let h=l0(d,JSON.parse(l),o,p.relative==="path");e==null&&t!=="/"&&(h.pathname=h.pathname==="/"?t:la([t,h.pathname])),(p.replace?n.replace:n.push)(h,p.state,p)},[t,n,l,o,e])}b.createContext(null);function Hs(e,{relative:t}={}){let{matches:n}=b.useContext($r),{pathname:r}=ri(),o=JSON.stringify(o0(n));return b.useMemo(()=>l0(e,JSON.parse(o),r,t==="path"),[e,o,r,t])}function nP(e,t){return ij(e,t)}function ij(e,t,n,r,o){ht(rl(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:l}=b.useContext(wr),{matches:u}=b.useContext($r),f=u[u.length-1],d=f?f.params:{},p=f?f.pathname:"/",h=f?f.pathnameBase:"/",g=f&&f.route;{let M=g&&g.path||"";oj(p,!g||M.endsWith("*")||M.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${M}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${M}"> to <Route path="${M==="/"?"*":`${M}/*`}">.`)}let y=ri(),w;if(t){let M=typeof t=="string"?tl(t):t;ht(h==="/"||M.pathname?.startsWith(h),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${h}" but pathname "${M.pathname}" was given in the \`location\` prop.`),w=M}else w=y;let E=w.pathname||"/",S=E;if(h!=="/"){let M=h.replace(/^\//,"").split("/");S="/"+E.replace(/^\//,"").split("/").slice(M.length).join("/")}let A=ZO(e,{pathname:S});vr(g||A!=null,`No routes matched location "${w.pathname}${w.search}${w.hash}" `),vr(A==null||A[A.length-1].route.element!==void 0||A[A.length-1].route.Component!==void 0||A[A.length-1].route.lazy!==void 0,`Matched leaf route at location "${w.pathname}${w.search}${w.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let T=lP(A&&A.map(M=>Object.assign({},M,{params:Object.assign({},d,M.params),pathname:la([h,l.encodeLocation?l.encodeLocation(M.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathname]),pathnameBase:M.pathnameBase==="/"?h:la([h,l.encodeLocation?l.encodeLocation(M.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathnameBase])})),u,n,r,o);return t&&T?b.createElement(qs.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...w},navigationType:"POP"}},T):T}function rP(){let e=dP(),t=W_(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r="rgba(200,200,200, 0.5)",o={padding:"0.5rem",backgroundColor:r},l={padding:"2px 4px",backgroundColor:r},u=null;return u=b.createElement(b.Fragment,null,b.createElement("p",null,"💿 Hey developer 👋"),b.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",b.createElement("code",{style:l},"ErrorBoundary")," or"," ",b.createElement("code",{style:l},"errorElement")," prop on your route.")),b.createElement(b.Fragment,null,b.createElement("h2",null,"Unexpected Application Error!"),b.createElement("h3",{style:{fontStyle:"italic"}},t),n?b.createElement("pre",{style:o},n):null,u)}var aP=b.createElement(rP,null),iP=class extends b.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.unstable_onError&&this.props.unstable_onError(e,t)}render(){return this.state.error!==void 0?b.createElement($r.Provider,{value:this.props.routeContext},b.createElement(s0.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function oP({routeContext:e,match:t,children:n}){let r=b.useContext(nl);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),b.createElement($r.Provider,{value:e},n)}function lP(e,t=[],n=null,r=null,o=null){if(e==null){if(!n)return null;if(n.errors)e=n.matches;else if(t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let l=e,u=n?.errors;if(u!=null){let p=l.findIndex(h=>h.route.id&&u?.[h.route.id]!==void 0);ht(p>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(u).join(",")}`),l=l.slice(0,Math.min(l.length,p+1))}let f=!1,d=-1;if(n)for(let p=0;p<l.length;p++){let h=l[p];if((h.route.HydrateFallback||h.route.hydrateFallbackElement)&&(d=p),h.route.id){let{loaderData:g,errors:y}=n,w=h.route.loader&&!g.hasOwnProperty(h.route.id)&&(!y||y[h.route.id]===void 0);if(h.route.lazy||w){f=!0,d>=0?l=l.slice(0,d+1):l=[l[0]];break}}}return l.reduceRight((p,h,g)=>{let y,w=!1,E=null,S=null;n&&(y=u&&h.route.id?u[h.route.id]:void 0,E=h.route.errorElement||aP,f&&(d<0&&g===0?(oj("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),w=!0,S=null):d===g&&(w=!0,S=h.route.hydrateFallbackElement||null)));let A=t.concat(l.slice(0,g+1)),T=()=>{let M;return y?M=E:w?M=S:h.route.Component?M=b.createElement(h.route.Component,null):h.route.element?M=h.route.element:M=p,b.createElement(oP,{match:h,routeContext:{outlet:p,matches:A,isDataRoute:n!=null},children:M})};return n&&(h.route.ErrorBoundary||h.route.errorElement||g===0)?b.createElement(iP,{location:n.location,revalidation:n.revalidation,component:E,error:y,children:T(),routeContext:{outlet:null,matches:A,isDataRoute:!0},unstable_onError:r}):T()},null)}function u0(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function sP(e){let t=b.useContext(nl);return ht(t,u0(e)),t}function uP(e){let t=b.useContext(ed);return ht(t,u0(e)),t}function cP(e){let t=b.useContext($r);return ht(t,u0(e)),t}function c0(e){let t=cP(e),n=t.matches[t.matches.length-1];return ht(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function fP(){return c0("useRouteId")}function dP(){let e=b.useContext(s0),t=uP("useRouteError"),n=c0("useRouteError");return e!==void 0?e:t.errors?.[n]}function pP(){let{router:e}=sP("useNavigate"),t=c0("useNavigate"),n=b.useRef(!1);return rj(()=>{n.current=!0}),b.useCallback(async(o,l={})=>{vr(n.current,nj),n.current&&(typeof o=="number"?e.navigate(o):await e.navigate(o,{fromRouteId:t,...l}))},[e,t])}var aS={};function oj(e,t,n){!t&&!aS[e]&&(aS[e]=!0,vr(!1,n))}b.memo(hP);function hP({routes:e,future:t,state:n,unstable_onError:r}){return ij(e,void 0,n,r,t)}function mP({to:e,replace:t,state:n,relative:r}){ht(rl(),"<Navigate> may be used only in the context of a <Router> component.");let{static:o}=b.useContext(wr);vr(!o,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:l}=b.useContext($r),{pathname:u}=ri(),f=aj(),d=l0(e,o0(l),u,r==="path"),p=JSON.stringify(d);return b.useEffect(()=>{f(JSON.parse(p),{replace:t,state:n,relative:r})},[f,p,r,t,n]),null}function tv(e){ht(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function gP({basename:e="/",children:t=null,location:n,navigationType:r="POP",navigator:o,static:l=!1}){ht(!rl(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let u=e.replace(/^\/*/,"/"),f=b.useMemo(()=>({basename:u,navigator:o,static:l,future:{}}),[u,o,l]);typeof n=="string"&&(n=tl(n));let{pathname:d="/",search:p="",hash:h="",state:g=null,key:y="default"}=n,w=b.useMemo(()=>{let E=ca(d,u);return E==null?null:{location:{pathname:E,search:p,hash:h,state:g,key:y},navigationType:r}},[u,d,p,h,g,y,r]);return vr(w!=null,`<Router basename="${u}"> is not able to match the URL "${d}${p}${h}" because it does not start with the basename, so the <Router> won't render anything.`),w==null?null:b.createElement(wr.Provider,{value:f},b.createElement(qs.Provider,{children:t,value:w}))}function vP({children:e,location:t}){return nP(nv(e),t)}function nv(e,t=[]){let n=[];return b.Children.forEach(e,(r,o)=>{if(!b.isValidElement(r))return;let l=[...t,o];if(r.type===b.Fragment){n.push.apply(n,nv(r.props.children,l));return}ht(r.type===tv,`[${typeof r.type=="string"?r.type:r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),ht(!r.props.index||!r.props.children,"An index route cannot have child routes.");let u={id:r.props.id||l.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,middleware:r.props.middleware,loader:r.props.loader,action:r.props.action,hydrateFallbackElement:r.props.hydrateFallbackElement,HydrateFallback:r.props.HydrateFallback,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.hasErrorBoundary===!0||r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(u.children=nv(r.props.children,l)),n.push(u)}),n}var ef="get",tf="application/x-www-form-urlencoded";function td(e){return e!=null&&typeof e.tagName=="string"}function yP(e){return td(e)&&e.tagName.toLowerCase()==="button"}function bP(e){return td(e)&&e.tagName.toLowerCase()==="form"}function xP(e){return td(e)&&e.tagName.toLowerCase()==="input"}function wP(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function SP(e,t){return e.button===0&&(!t||t==="_self")&&!wP(e)}var wc=null;function EP(){if(wc===null)try{new FormData(document.createElement("form"),0),wc=!1}catch{wc=!0}return wc}var AP=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function lm(e){return e!=null&&!AP.has(e)?(vr(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${tf}"`),null):e}function OP(e,t){let n,r,o,l,u;if(bP(e)){let f=e.getAttribute("action");r=f?ca(f,t):null,n=e.getAttribute("method")||ef,o=lm(e.getAttribute("enctype"))||tf,l=new FormData(e)}else if(yP(e)||xP(e)&&(e.type==="submit"||e.type==="image")){let f=e.form;if(f==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let d=e.getAttribute("formaction")||f.getAttribute("action");if(r=d?ca(d,t):null,n=e.getAttribute("formmethod")||f.getAttribute("method")||ef,o=lm(e.getAttribute("formenctype"))||lm(f.getAttribute("enctype"))||tf,l=new FormData(f,e),!EP()){let{name:p,type:h,value:g}=e;if(h==="image"){let y=p?`${p}.`:"";l.append(`${y}x`,"0"),l.append(`${y}y`,"0")}else p&&l.append(p,g)}}else{if(td(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');n=ef,r=null,o=tf,u=e}return l&&o==="text/plain"&&(u=l,l=void 0),{action:r,method:n.toLowerCase(),encType:o,formData:l,body:u}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function f0(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function jP(e,t,n){let r=typeof e=="string"?new URL(e,typeof window>"u"?"server://singlefetch/":window.location.origin):e;return r.pathname==="/"?r.pathname=`_root.${n}`:t&&ca(r.pathname,t)==="/"?r.pathname=`${t.replace(/\/$/,"")}/_root.${n}`:r.pathname=`${r.pathname.replace(/\/$/,"")}.${n}`,r}async function TP(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch{return window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function CP(e){return e==null?!1:e.href==null?e.rel==="preload"&&typeof e.imageSrcSet=="string"&&typeof e.imageSizes=="string":typeof e.rel=="string"&&typeof e.href=="string"}async function kP(e,t,n){let r=await Promise.all(e.map(async o=>{let l=t.routes[o.route.id];if(l){let u=await TP(l,n);return u.links?u.links():[]}return[]}));return DP(r.flat(1).filter(CP).filter(o=>o.rel==="stylesheet"||o.rel==="preload").map(o=>o.rel==="stylesheet"?{...o,rel:"prefetch",as:"style"}:{...o,rel:"prefetch"}))}function iS(e,t,n,r,o,l){let u=(d,p)=>n[p]?d.route.id!==n[p].route.id:!0,f=(d,p)=>n[p].pathname!==d.pathname||n[p].route.path?.endsWith("*")&&n[p].params["*"]!==d.params["*"];return l==="assets"?t.filter((d,p)=>u(d,p)||f(d,p)):l==="data"?t.filter((d,p)=>{let h=r.routes[d.route.id];if(!h||!h.hasLoader)return!1;if(u(d,p)||f(d,p))return!0;if(d.route.shouldRevalidate){let g=d.route.shouldRevalidate({currentUrl:new URL(o.pathname+o.search+o.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:d.params,defaultShouldRevalidate:!0});if(typeof g=="boolean")return g}return!0}):[]}function MP(e,t,{includeHydrateFallback:n}={}){return _P(e.map(r=>{let o=t.routes[r.route.id];if(!o)return[];let l=[o.module];return o.clientActionModule&&(l=l.concat(o.clientActionModule)),o.clientLoaderModule&&(l=l.concat(o.clientLoaderModule)),n&&o.hydrateFallbackModule&&(l=l.concat(o.hydrateFallbackModule)),o.imports&&(l=l.concat(o.imports)),l}).flat(1))}function _P(e){return[...new Set(e)]}function PP(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function DP(e,t){let n=new Set;return new Set(t),e.reduce((r,o)=>{let l=JSON.stringify(PP(o));return n.has(l)||(n.add(l),r.push({key:l,link:o})),r},[])}function lj(){let e=b.useContext(nl);return f0(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}function zP(){let e=b.useContext(ed);return f0(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}var d0=b.createContext(void 0);d0.displayName="FrameworkContext";function sj(){let e=b.useContext(d0);return f0(e,"You must render this element inside a <HydratedRouter> element"),e}function RP(e,t){let n=b.useContext(d0),[r,o]=b.useState(!1),[l,u]=b.useState(!1),{onFocus:f,onBlur:d,onMouseEnter:p,onMouseLeave:h,onTouchStart:g}=t,y=b.useRef(null);b.useEffect(()=>{if(e==="render"&&u(!0),e==="viewport"){let S=T=>{T.forEach(M=>{u(M.isIntersecting)})},A=new IntersectionObserver(S,{threshold:.5});return y.current&&A.observe(y.current),()=>{A.disconnect()}}},[e]),b.useEffect(()=>{if(r){let S=setTimeout(()=>{u(!0)},100);return()=>{clearTimeout(S)}}},[r]);let w=()=>{o(!0)},E=()=>{o(!1),u(!1)};return n?e!=="intent"?[l,y,{}]:[l,y,{onFocus:fs(f,w),onBlur:fs(d,E),onMouseEnter:fs(p,w),onMouseLeave:fs(h,E),onTouchStart:fs(g,w)}]:[!1,y,{}]}function fs(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function NP({page:e,...t}){let{router:n}=lj(),r=b.useMemo(()=>ZO(n.routes,e,n.basename),[n.routes,e,n.basename]);return r?b.createElement(LP,{page:e,matches:r,...t}):null}function $P(e){let{manifest:t,routeModules:n}=sj(),[r,o]=b.useState([]);return b.useEffect(()=>{let l=!1;return kP(e,t,n).then(u=>{l||o(u)}),()=>{l=!0}},[e,t,n]),r}function LP({page:e,matches:t,...n}){let r=ri(),{manifest:o,routeModules:l}=sj(),{basename:u}=lj(),{loaderData:f,matches:d}=zP(),p=b.useMemo(()=>iS(e,t,d,o,r,"data"),[e,t,d,o,r]),h=b.useMemo(()=>iS(e,t,d,o,r,"assets"),[e,t,d,o,r]),g=b.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let E=new Set,S=!1;if(t.forEach(T=>{let M=o.routes[T.route.id];!M||!M.hasLoader||(!p.some(k=>k.route.id===T.route.id)&&T.route.id in f&&l[T.route.id]?.shouldRevalidate||M.hasClientLoader?S=!0:E.add(T.route.id))}),E.size===0)return[];let A=jP(e,u,"data");return S&&E.size>0&&A.searchParams.set("_routes",t.filter(T=>E.has(T.route.id)).map(T=>T.route.id).join(",")),[A.pathname+A.search]},[u,f,r,o,p,t,e,l]),y=b.useMemo(()=>MP(h,o),[h,o]),w=$P(h);return b.createElement(b.Fragment,null,g.map(E=>b.createElement("link",{key:E,rel:"prefetch",as:"fetch",href:E,...n})),y.map(E=>b.createElement("link",{key:E,rel:"modulepreload",href:E,...n})),w.map(({key:E,link:S})=>b.createElement("link",{key:E,nonce:n.nonce,...S})))}function BP(...e){return t=>{e.forEach(n=>{typeof n=="function"?n(t):n!=null&&(n.current=t)})}}var uj=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{uj&&(window.__reactRouterVersion="7.9.4")}catch{}function UP({basename:e,children:t,window:n}){let r=b.useRef();r.current==null&&(r.current=T_({window:n,v5Compat:!0}));let o=r.current,[l,u]=b.useState({action:o.action,location:o.location}),f=b.useCallback(d=>{b.startTransition(()=>u(d))},[u]);return b.useLayoutEffect(()=>o.listen(f),[o,f]),b.createElement(gP,{basename:e,children:t,location:l.location,navigationType:l.action,navigator:o})}var cj=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,fj=b.forwardRef(function({onClick:t,discover:n="render",prefetch:r="none",relative:o,reloadDocument:l,replace:u,state:f,target:d,to:p,preventScrollReset:h,viewTransition:g,...y},w){let{basename:E}=b.useContext(wr),S=typeof p=="string"&&cj.test(p),A,T=!1;if(typeof p=="string"&&S&&(A=p,uj))try{let J=new URL(window.location.href),re=p.startsWith("//")?new URL(J.protocol+p):new URL(p),K=ca(re.pathname,E);re.origin===J.origin&&K!=null?p=K+re.search+re.hash:T=!0}catch{vr(!1,`<Link to="${p}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let M=eP(p,{relative:o}),[k,P,_]=RP(r,y),z=YP(p,{replace:u,state:f,target:d,preventScrollReset:h,relative:o,viewTransition:g});function R(J){t&&t(J),J.defaultPrevented||z(J)}let q=b.createElement("a",{...y,..._,href:A||M,onClick:T||l?t:R,ref:BP(w,P),target:d,"data-discover":!S&&n==="render"?"true":void 0});return k&&!S?b.createElement(b.Fragment,null,q,b.createElement(NP,{page:M})):q});fj.displayName="Link";var IP=b.forwardRef(function({"aria-current":t="page",caseSensitive:n=!1,className:r="",end:o=!1,style:l,to:u,viewTransition:f,children:d,...p},h){let g=Hs(u,{relative:p.relative}),y=ri(),w=b.useContext(ed),{navigator:E,basename:S}=b.useContext(wr),A=w!=null&&FP(g)&&f===!0,T=E.encodeLocation?E.encodeLocation(g).pathname:g.pathname,M=y.pathname,k=w&&w.navigation&&w.navigation.location?w.navigation.location.pathname:null;n||(M=M.toLowerCase(),k=k?k.toLowerCase():null,T=T.toLowerCase()),k&&S&&(k=ca(k,S)||k);const P=T!=="/"&&T.endsWith("/")?T.length-1:T.length;let _=M===T||!o&&M.startsWith(T)&&M.charAt(P)==="/",z=k!=null&&(k===T||!o&&k.startsWith(T)&&k.charAt(T.length)==="/"),R={isActive:_,isPending:z,isTransitioning:A},q=_?t:void 0,J;typeof r=="function"?J=r(R):J=[r,_?"active":null,z?"pending":null,A?"transitioning":null].filter(Boolean).join(" ");let re=typeof l=="function"?l(R):l;return b.createElement(fj,{...p,"aria-current":q,className:J,ref:h,style:re,to:u,viewTransition:f},typeof d=="function"?d(R):d)});IP.displayName="NavLink";var qP=b.forwardRef(({discover:e="render",fetcherKey:t,navigate:n,reloadDocument:r,replace:o,state:l,method:u=ef,action:f,onSubmit:d,relative:p,preventScrollReset:h,viewTransition:g,...y},w)=>{let E=XP(),S=VP(f,{relative:p}),A=u.toLowerCase()==="get"?"get":"post",T=typeof f=="string"&&cj.test(f),M=k=>{if(d&&d(k),k.defaultPrevented)return;k.preventDefault();let P=k.nativeEvent.submitter,_=P?.getAttribute("formmethod")||u;E(P||k.currentTarget,{fetcherKey:t,method:_,navigate:n,replace:o,state:l,relative:p,preventScrollReset:h,viewTransition:g})};return b.createElement("form",{ref:w,method:A,action:S,onSubmit:r?d:M,...y,"data-discover":!T&&e==="render"?"true":void 0})});qP.displayName="Form";function HP(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function dj(e){let t=b.useContext(nl);return ht(t,HP(e)),t}function YP(e,{target:t,replace:n,state:r,preventScrollReset:o,relative:l,viewTransition:u}={}){let f=aj(),d=ri(),p=Hs(e,{relative:l});return b.useCallback(h=>{if(SP(h,t)){h.preventDefault();let g=n!==void 0?n:Ms(d)===Ms(p);f(e,{replace:g,state:r,preventScrollReset:o,relative:l,viewTransition:u})}},[d,f,p,n,r,t,e,o,l,u])}var KP=0,GP=()=>`__${String(++KP)}__`;function XP(){let{router:e}=dj("useSubmit"),{basename:t}=b.useContext(wr),n=fP();return b.useCallback(async(r,o={})=>{let{action:l,method:u,encType:f,formData:d,body:p}=OP(r,t);if(o.navigate===!1){let h=o.fetcherKey||GP();await e.fetch(h,n,o.action||l,{preventScrollReset:o.preventScrollReset,formData:d,body:p,formMethod:o.method||u,formEncType:o.encType||f,flushSync:o.flushSync})}else await e.navigate(o.action||l,{preventScrollReset:o.preventScrollReset,formData:d,body:p,formMethod:o.method||u,formEncType:o.encType||f,replace:o.replace,state:o.state,fromRouteId:n,flushSync:o.flushSync,viewTransition:o.viewTransition})},[e,t,n])}function VP(e,{relative:t}={}){let{basename:n}=b.useContext(wr),r=b.useContext($r);ht(r,"useFormAction must be used inside a RouteContext");let[o]=r.matches.slice(-1),l={...Hs(e||".",{relative:t})},u=ri();if(e==null){l.search=u.search;let f=new URLSearchParams(l.search),d=f.getAll("index");if(d.some(h=>h==="")){f.delete("index"),d.filter(g=>g).forEach(g=>f.append("index",g));let h=f.toString();l.search=h?`?${h}`:""}}return(!e||e===".")&&o.route.index&&(l.search=l.search?l.search.replace(/^\?/,"?index&"):"?index"),n!=="/"&&(l.pathname=l.pathname==="/"?n:la([n,l.pathname])),Ms(l)}function FP(e,{relative:t}={}){let n=b.useContext(tj);ht(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=dj("useViewTransitionState"),o=Hs(e,{relative:t});if(!n.isTransitioning)return!1;let l=ca(n.currentLocation.pathname,r)||n.currentLocation.pathname,u=ca(n.nextLocation.pathname,r)||n.nextLocation.pathname;return sf(o.pathname,u)!=null||sf(o.pathname,l)!=null}var pj=VO();const oS=1.1,zo={markerRadius:6,markerStroke:2,scoreFont:10,scoreStroke:.5,ringNumberFont:14,centerXFont:12};function WP({width:e,height:t,expansionFactor:n,arrows:r,arrowMargin:o}){const l=e*n,u=t*n,f=l/2,d=u/2;let p=e*oS/2,h=t*oS/2;for(const g of r)p=Math.max(p,Math.abs(g.x-f)+o),h=Math.max(h,Math.abs(g.y-d)+o);return p=Math.min(p,l/2),h=Math.min(h,u/2),{x:f-p,y:d-h,width:2*p,height:2*h}}function ZP(e,t){return!e||e.width<=0||e.height<=0?null:Math.min(e.width/t.width,e.height/t.height)}const QP=O.div`
  background: #f8f9fa;
  padding: 0;
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
`,JP=O.svg`
  display: block;
  cursor: crosshair;
  user-select: none;
  border: none;
  background: #f8f9fa;
  width: 100%;
  height: 100%;
`,ds=O.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`,eD=O.circle`
  stroke: ${e=>e.$isX?"#ff0000":"#ff6b6b"};
  fill: ${e=>e.$isX?"#ff0000":"#ff6b6b"};
  opacity: 0.9;
`,tD=O.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  fill: white;
  stroke: #000000;
  pointer-events: none;
  user-select: none;
`,nD=O.circle`
  fill: none;
  stroke: ${Yo.RING_LINE};
  pointer-events: none;
`,rD=({size:e,arrows:t,onTargetClick:n,width:r=300,height:o=300,showNumbers:l=!0,expansionFactor:u=1.5,"data-testid":f})=>{const d=Ts[e],p=r*u,h=o*u,g=p/2,y=h/2,w=r/d.totalDiameter,E=t.map(R=>{const q=Qg(R.x,R.y,r,o,e);return{arrow:R,x:q.x+(p-r)/2,y:q.y+(h-o)/2}}),S=WP({width:r,height:o,expansionFactor:u,arrows:E,arrowMargin:r*.03}),A=[S.x,S.y,S.width,S.height].join(" "),T=b.useRef(null),[M,k]=b.useState(null);b.useLayoutEffect(()=>{const R=T.current;if(!R)return;const q=()=>{const re=R.getBoundingClientRect();k(K=>K&&K.width===re.width&&K.height===re.height?K:{width:re.width,height:re.height})};if(q(),typeof ResizeObserver>"u")return window.addEventListener("resize",q),()=>window.removeEventListener("resize",q);const J=new ResizeObserver(q);return J.observe(R),()=>J.disconnect()},[]);const P=1/(ZP(M,S)??1),_=R=>{const q=R.currentTarget,J=q.getScreenCTM();if(!J)return;const re=q.createSVGPoint();re.x=R.clientX,re.y=R.clientY;const{x:K,y:V}=re.matrixTransform(J.inverse());!Number.isFinite(K)||!Number.isFinite(V)||K<0||V<0||K>p||V>h||n(K,V)},z=[...d.rings].sort((R,q)=>q.outerRadius-R.outerRadius);return x.jsx(QP,{"data-testid":f,children:x.jsxs(JP,{ref:T,viewBox:A,onClick:_,children:[x.jsx("circle",{cx:g,cy:y,r:d.totalDiameter/2*w,fill:"#ffffff"}),z.map(R=>x.jsx("g",{children:x.jsx("circle",{cx:g,cy:y,r:R.outerRadius*w,fill:R.color,stroke:Yo.RING_LINE,strokeWidth:(R.ring%2===1?2:1)*P})},R.ring)),x.jsx(nD,{cx:g,cy:y,r:d.xRingRadius*w,strokeWidth:P,strokeDasharray:`${3*P}, ${3*P}`}),l&&d.rings.map(R=>{const q=(R.innerRadius+R.outerRadius)/2*w,J=R.color===Yo.WHITE?"#000000":"#ffffff",re=Math.min(zo.ringNumberFont*P,(R.outerRadius-R.innerRadius)*w*.9);return x.jsxs("g",{children:[x.jsx(ds,{x:g,y:y-q,fontSize:re,fill:J,"data-ring-number":"true",children:R.score}),x.jsx(ds,{x:g,y:y+q,fontSize:re,fill:J,"data-ring-number":"true",children:R.score}),x.jsx(ds,{x:g-q,y,fontSize:re,fill:J,"data-ring-number":"true",children:R.score}),x.jsx(ds,{x:g+q,y,fontSize:re,fill:J,"data-ring-number":"true",children:R.score})]},`text-${R.ring}`)}),x.jsx(ds,{x:g,y,fontSize:zo.centerXFont*P,fill:"#000000",fontWeight:"bold",children:"X"}),E.map(({arrow:R,x:q,y:J})=>x.jsxs("g",{"data-arrow":"true",children:[x.jsx(eD,{cx:q,cy:J,r:zo.markerRadius*P,strokeWidth:zo.markerStroke*P,$isX:R.isX,"data-arrow":"true"}),x.jsx(tD,{x:q,y:J,fontSize:zo.scoreFont*P,strokeWidth:zo.scoreStroke*P,children:R.isX?"X":R.score})]},R.id))]})})},aD=O.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`,iD=O.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  text-align: center;
`,oD=O.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: 8px;
  margin-bottom: 0;
`,Ro=O.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`,No=O.div`
  font-size: 10px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 2px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,$o=O.div`
  font-size: ${e=>{switch(e.$size){case"small":return"12px";case"large":return"20px";default:return"16px"}}};
  font-weight: 700;
  color: ${e=>e.$color||"#1f2937"};
  line-height: 1.2;
`,lD=({session:e})=>x.jsxs(aD,{children:[x.jsx(iD,{children:"Session Statistics"}),x.jsxs(oD,{children:[x.jsxs(Ro,{children:[x.jsx(No,{children:"Total Score"}),x.jsx($o,{$color:"#1f2937","data-testid":"current-score",children:e.totalScore})]}),x.jsxs(Ro,{children:[x.jsx(No,{children:"Average"}),x.jsx($o,{$color:"#10b981",children:e.average.toFixed(1)})]}),x.jsxs(Ro,{children:[x.jsx(No,{children:"X-Count"}),x.jsx($o,{$color:"#ef4444",children:e.xCount})]}),x.jsxs(Ro,{children:[x.jsx(No,{children:"10-Count"}),x.jsx($o,{$color:"#3b82f6",children:e.tenCount})]}),x.jsxs(Ro,{children:[x.jsx(No,{children:"Arrows"}),x.jsx($o,{children:e.arrowCount})]}),x.jsxs(Ro,{children:[x.jsx(No,{children:"Ends"}),x.jsx($o,{children:e.ends.length})]})]})]}),sD=FO.bowType,uD=Jg.find(e=>e.label==="18m")||Jg[1],cD=FO.targetSize,sm={defaultBowType:sD,defaultDistance:uD,defaultTargetSize:cD},fD=Jf.displayName.minLength,Uo=Jf.displayName.maxLength,dD=Jf.displayName.pattern,Sc={displayName:Jf.displayName.messages},hj=b.createContext(void 0);function p0(){const e=b.useContext(hj);if(e===void 0)throw new Error("useAppInit must be used within AppInitializationProvider");return e}function lS(e){const t={};if(e.displayName!==void 0){const n=e.displayName.trim();n.length>0?n.length<fD?t.displayName=Sc.displayName.tooShort:n.length>Uo?t.displayName=Sc.displayName.tooLong:dD.test(n)||(t.displayName=Sc.displayName.invalid):e.displayName.length>Uo&&(t.displayName=Sc.displayName.tooLong)}return t}function nd(){const{profile:e,isLoading:t,refreshProfile:n}=p0(),[r,o]=b.useState({}),l=b.useCallback(d=>lS({displayName:d}).displayName||null,[]),u=b.useCallback(async d=>{const p=lS(d);if(o(p),Object.keys(p).length>0)return!1;try{const h={displayName:d.displayName.trim(),defaultBowType:d.defaultBowType,defaultDistance:d.defaultDistance,defaultTargetSize:d.defaultTargetSize};return await Mr.createOrUpdateProfile(h),await n(),o({}),setTimeout(async()=>{try{const g=await Mr.getProfile();if(g){const y={...g,createdAt:g.createdAt||Date.now(),updatedAt:g.updatedAt||Date.now()};window.dispatchEvent(new CustomEvent("profileUpdated",{detail:{profile:y}}))}}catch{}},100),!0}catch{return!1}},[n]),f=b.useCallback(async()=>{try{o({})}catch{}},[]);return{profile:e,isLoading:t,validationErrors:r,hasProfile:e!==null,saveProfile:u,validateDisplayName:l,clearProfile:f}}function rd(){const{profile:e}=nd();return{defaultBowType:e?.defaultBowType||sm.defaultBowType,defaultDistance:e?.defaultDistance||sm.defaultDistance,defaultTargetSize:e?.defaultTargetSize||sm.defaultTargetSize,profileUpdatedAt:e?.updatedAt||0}}function ta(e){return`/archery/${e.replace(/^\//,"")}`}const sS={compound:{type:"compound",displayName:"Compound",iconPath:ta("/images/bow/ic_bow_compound_black_24dp.svg"),isCompetitionBow:!0},recurve:{type:"recurve",displayName:"Recurve",iconPath:ta("/images/bow/ic_bow_recurve_black_24dp.svg"),isCompetitionBow:!0},barebow:{type:"barebow",displayName:"Barebow",iconPath:ta("/images/bow/ic_bow_bare_black_24dp.svg"),isCompetitionBow:!0},longbow:{type:"longbow",displayName:"Longbow",iconPath:ta("/images/bow/ic_bow_long_black_24dp.svg"),isCompetitionBow:!1},horse:{type:"horse",displayName:"Horse",iconPath:ta("/images/bow/ic_bow_horse_black_24dp.svg"),isCompetitionBow:!1},yumi:{type:"yumi",displayName:"Yumi",iconPath:ta("/images/bow/ic_bow_yumi_black_24dp.svg"),isCompetitionBow:!1}};function h0(e,t){const{defaultBowType:n}=rd(),[r,o]=b.useState(n);b.useEffect(()=>{o(n)},[n]),b.useEffect(()=>{const p=h=>{const g=h.detail.profile;o(g.defaultBowType)};return window.addEventListener("profileUpdated",p),()=>window.removeEventListener("profileUpdated",p)},[]);const l=e?.arrows&&e.arrows.length>0&&e.bowType?e.bowType:r,u=Object.values(sS),f=b.useCallback(p=>{o(p),t?.(p)},[t]),d=sS[l];return{selectedBowType:l,selectedBowTypeConfig:d,availableBowTypes:u,selectBowType:f}}const uS=O.div`
  width: ${e=>e.$size}px;
  height: ${e=>e.$size}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,pD=O.img`
  width: ${e=>e.$size}px;
  height: ${e=>e.$size}px;
  object-fit: contain;
  transition: opacity 0.2s ease;

  &.loading {
    opacity: 0.5;
  }

  &.error {
    opacity: 0.3;
  }
`,hD=O.div`
  width: ${e=>e.$size}px;
  height: ${e=>e.$size}px;
  background: #e5e7eb;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  font-size: ${e=>e.$size*.3}px;
  font-weight: 600;
`,m0=({iconPath:e,alt:t,size:n=24,className:r})=>{const[o,l]=b.useState("loading"),u=()=>{l("loaded")},f=()=>{l("error")},d=t.charAt(0).toUpperCase();return o==="error"?x.jsx(uS,{$size:n,className:r,children:x.jsx(hD,{$size:n,title:t,children:d})}):x.jsx(uS,{$size:n,className:r,children:x.jsx(pD,{src:e,alt:t,$size:n,className:o,onLoad:u,onError:f})})},mD=O.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: ${e=>e.$isOpen?"flex":"none"};
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;

  @media (max-width: 768px) {
    align-items: flex-end;
    justify-content: stretch;
    padding: 0;
  }
`,gD=O.div`
  background: #ffffff;
  border-radius: 12px;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  min-width: 320px;
  max-width: 480px;
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  /* Header stays put, the options scroll; the close button sits in here */
  position: relative;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    border-radius: 12px 12px 0 0;
    max-height: 70vh;
    margin: 0;
  }

  /* Phones turned sideways: use more of the short screen */
  @media (max-height: 500px) {
    max-height: 90vh;
    max-height: 90dvh;
  }
`,vD=O.div`
  flex: none;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,yD=O.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,bD=O.div`
  padding: 20px 24px 24px;
  min-height: 0;
  overflow-y: auto;
`,xD=O.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,wD=O.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 12px;
  border-radius: 8px;
  background: ${e=>e.$isSelected?"#dbeafe":"#f9fafb"};
  border: 2px solid ${e=>e.$isSelected?"#3b82f6":"#e5e7eb"};
  color: ${e=>e.$isSelected?"#1e40af":"#374151"};
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 80px;

  &:hover:not(:disabled) {
    background: ${e=>e.$isSelected?"#bfdbfe":"#f3f4f6"};
    border-color: ${e=>e.$isSelected?"#2563eb":"#9ca3af"};
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    min-height: 72px;
    padding: 12px 8px;
  }
`,SD=O.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,ED=O.button`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
  border: none;
  background: none;
  color: #6b7280;
  cursor: pointer;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`,mj=({isOpen:e,selectedBowType:t,availableBowTypes:n,onSelect:r,onClose:o})=>{const l=b.useRef(null),u=b.useRef({});b.useEffect(()=>{if(!e)return;const p=g=>{g.key==="Escape"&&o()},h=g=>{l.current&&!l.current.contains(g.target)&&o()};return document.addEventListener("keydown",p),document.addEventListener("mousedown",h),()=>{document.removeEventListener("keydown",p),document.removeEventListener("mousedown",h)}},[e,o]),b.useEffect(()=>{if(e){const p=u.current[t];p?p.focus():l.current?.querySelector("button[data-bow-type]")?.focus()}},[e,t]);const f=p=>{r(p),o()},d=p=>{const h=p.target;if(!h.closest('[role="radio"]'))return;const g=h.getAttribute("data-bow-type"),y=n.findIndex(S=>S.type===g);if(y===-1)return;const w=window.innerWidth<=768?2:3;let E=-1;switch(p.key){case"Enter":case" ":p.preventDefault(),f(g);return;case"ArrowRight":p.preventDefault(),E=(y+1)%n.length;break;case"ArrowLeft":p.preventDefault(),E=(y-1+n.length)%n.length;break;case"ArrowDown":p.preventDefault(),E=y+w,E>=n.length&&(E=E%w,E>=n.length&&(E=n.length-1));break;case"ArrowUp":p.preventDefault(),E=y-w,E<0&&(E=Math.floor((n.length-1)/w)*w+y%w,E>=n.length&&(E=n.length-1));break;default:return}if(E!==-1){const S=n[E].type;u.current[S]?.focus()}};return e?x.jsx(mD,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"bow-type-modal-title",children:x.jsxs(gD,{ref:l,children:[x.jsxs(vD,{children:[x.jsx(yD,{id:"bow-type-modal-title",children:"Select Bow Type"}),x.jsx(ED,{onClick:o,"aria-label":"Close bow type selector",title:"Close",children:"×"})]}),x.jsx(bD,{children:x.jsx(xD,{role:"radiogroup","aria-labelledby":"bow-type-modal-title",onKeyDown:d,children:n.map(p=>x.jsxs(wD,{ref:h=>{u.current[p.type]=h},$isSelected:t===p.type,onClick:()=>f(p.type),"data-bow-type":p.type,role:"radio","aria-checked":t===p.type,"aria-label":`Select ${p.displayName} bow`,title:`Select ${p.displayName} bow`,children:[x.jsx(m0,{iconPath:p.iconPath,alt:`${p.displayName} bow icon`,size:32}),x.jsx(SD,{children:p.displayName})]},p.type))})})]})}):null},AD=O.button`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    background: #f3f4f6;
    border-color: #9ca3af;
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`,OD=O.div`
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 8px;
  color: #6b7280;
  line-height: 1;

  &::after {
    content: '▼';
    transform: scale(0.7);
  }
`,jD=O.div`
  position: relative;
  display: flex;
  align-items: center;
`,TD=b.memo(({className:e,"data-testid":t})=>{const{selectedBowType:n,selectedBowTypeConfig:r,availableBowTypes:o,selectBowType:l}=h0(),[u,f]=b.useState(!1),d=()=>{f(!0)},p=()=>{f(!1)},h=g=>{l(g)};return x.jsxs(jD,{className:e,"data-testid":t,children:[x.jsxs(AD,{onClick:d,"aria-label":`Current bow type: ${r.displayName}. Click to change bow type.`,title:`Current: ${r.displayName} bow`,"data-testid":"bow-type-selector-button",children:[x.jsx(m0,{iconPath:r.iconPath,alt:`${r.displayName} bow`,size:28}),x.jsx("span",{style:{position:"absolute",left:"-9999px"},children:r.displayName}),x.jsx(OD,{"aria-hidden":"true"})]}),x.jsx(mj,{isOpen:u,selectedBowType:n,availableBowTypes:o,onSelect:h,onClose:p})]})}),cS={"40cm":{size:"40cm",displayName:"40cm",description:"Indoor target (small)",diameter:Ts["40cm"].totalDiameter},"80cm":{size:"80cm",displayName:"80cm",description:"Indoor target (large)",diameter:Ts["80cm"].totalDiameter},"122cm":{size:"122cm",displayName:"122cm",description:"Outdoor target",diameter:Ts["122cm"].totalDiameter}};function gj(e,t){const{defaultTargetSize:n}=rd(),[r,o]=b.useState(n);b.useEffect(()=>{o(n)},[n]),b.useEffect(()=>{const p=h=>{const g=h.detail.profile;o(g.defaultTargetSize)};return window.addEventListener("profileUpdated",p),()=>window.removeEventListener("profileUpdated",p)},[]);const l=e?.targetSize??r,u=Object.values(cS),f=b.useCallback(p=>{o(p),t?.(p)},[t]),d=cS[l];return{selectedTargetSize:l,selectedTargetConfig:d,availableTargetSizes:u,selectTargetSize:f}}const CD=O.div`
  width: ${e=>e.$iconSize}px;
  height: ${e=>e.$iconSize}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,kD=O.div`
  width: ${e=>{const t={"40cm":.5,"80cm":.75,"122cm":1};return e.$iconSize*t[e.$targetSize]}}px;
  height: ${e=>{const t={"40cm":.5,"80cm":.75,"122cm":1};return e.$iconSize*t[e.$targetSize]}}px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    #ffd700 0%,
    #ffd700 20%,
    #cc0000 20%,
    #cc0000 40%,
    #0066cc 40%,
    #0066cc 60%,
    #000000 60%,
    #000000 80%,
    #ffffff 80%,
    #ffffff 100%
  );
  border: 1px solid #000000;
  position: relative;
  transition: all 0.2s ease;
`,g0=({size:e,iconSize:t=24,className:n})=>x.jsx(CD,{$iconSize:t,className:n,children:x.jsx(kD,{$iconSize:t,$targetSize:e})}),MD=O.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: ${e=>e.$isOpen?"flex":"none"};
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;

  @media (max-width: 768px) {
    align-items: flex-end;
    justify-content: stretch;
    padding: 0;
  }
`,_D=O.div`
  background: #ffffff;
  border-radius: 12px;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  min-width: 320px;
  max-width: 480px;
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  /* Header stays put, the options scroll; the close button sits in here */
  position: relative;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    border-radius: 12px 12px 0 0;
    max-height: 70vh;
    margin: 0;
  }

  /* Phones turned sideways: use more of the short screen */
  @media (max-height: 500px) {
    max-height: 90vh;
    max-height: 90dvh;
  }
`,PD=O.div`
  flex: none;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,DD=O.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,zD=O.div`
  padding: 20px 24px 24px;
  min-height: 0;
  overflow-y: auto;
`,RD=O.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
`,ND=O.button`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border-radius: 8px;
  background: ${e=>e.$isSelected?"#dbeafe":"#f9fafb"};
  border: 2px solid ${e=>e.$isSelected?"#3b82f6":"#e5e7eb"};
  color: ${e=>e.$isSelected?"#1e40af":"#374151"};
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
  width: 100%;

  &:hover:not(:disabled) {
    background: ${e=>e.$isSelected?"#bfdbfe":"#f3f4f6"};
    border-color: ${e=>e.$isSelected?"#2563eb":"#9ca3af"};
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`,$D=O.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`,LD=O.span`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
`,BD=O.span`
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.2;
`,UD=O.button`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
  border: none;
  background: none;
  color: #6b7280;
  cursor: pointer;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`,vj=({isOpen:e,selectedTargetSize:t,availableTargetSizes:n,onSelect:r,onClose:o})=>{const l=b.useRef(null),u=b.useRef({});b.useEffect(()=>{if(!e)return;const p=g=>{g.key==="Escape"&&o()},h=g=>{l.current&&!l.current.contains(g.target)&&o()};return document.addEventListener("keydown",p),document.addEventListener("mousedown",h),()=>{document.removeEventListener("keydown",p),document.removeEventListener("mousedown",h)}},[e,o]),b.useEffect(()=>{if(e){const p=u.current[t];p?p.focus():l.current?.querySelector("button[data-target-size]")?.focus()}},[e,t]);const f=p=>{r(p),o()},d=p=>{const h=p.target;if(!h.closest('[role="radio"]'))return;const g=h.getAttribute("data-target-size"),y=n.findIndex(E=>E.size===g);if(y===-1)return;let w=-1;switch(p.key){case"Enter":case" ":p.preventDefault(),f(g);return;case"ArrowDown":p.preventDefault(),w=(y+1)%n.length;break;case"ArrowUp":p.preventDefault(),w=(y-1+n.length)%n.length;break;default:return}if(w!==-1){const E=n[w].size;u.current[E]?.focus()}};return e?x.jsx(MD,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"target-size-modal-title",children:x.jsxs(_D,{ref:l,children:[x.jsxs(PD,{children:[x.jsx(DD,{id:"target-size-modal-title",children:"Select Target Size"}),x.jsx(UD,{onClick:o,"aria-label":"Close target size selector",title:"Close",children:"×"})]}),x.jsx(zD,{children:x.jsx(RD,{role:"radiogroup","aria-labelledby":"target-size-modal-title",onKeyDown:d,children:n.map(p=>x.jsxs(ND,{ref:h=>{u.current[p.size]=h},$isSelected:t===p.size,onClick:()=>f(p.size),"data-target-size":p.size,"data-testid":`target-size-option-${p.size}`,role:"radio","aria-checked":t===p.size,"aria-label":`Select ${p.displayName} target size. ${p.description}.`,title:`Select ${p.displayName} target size`,children:[x.jsx(g0,{size:p.size,iconSize:40}),x.jsxs($D,{children:[x.jsx(LD,{children:p.displayName}),x.jsx(BD,{children:p.description})]})]},p.size))})})]})}):null},ID=O.button`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    background: #f3f4f6;
    border-color: #9ca3af;
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`,qD=O.div`
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 8px;
  color: #6b7280;
  line-height: 1;

  &::after {
    content: '▼';
    transform: scale(0.7);
  }
`,HD=O.div`
  position: relative;
  display: flex;
  align-items: center;
`,YD=b.memo(({currentEnd:e,onSelect:t,className:n,"data-testid":r})=>{const{selectedTargetSize:o,selectedTargetConfig:l,availableTargetSizes:u,selectTargetSize:f}=gj(e,t),[d,p]=b.useState(!1),h=()=>{p(!0)},g=()=>{p(!1)},y=w=>{f(w)};return x.jsxs(HD,{className:n,"data-testid":r,children:[x.jsxs(ID,{onClick:h,role:"button","aria-haspopup":"dialog","aria-label":`Current target size: ${l.displayName}. Click to change target size.`,title:`Current: ${l.displayName} target`,"data-testid":"target-size-selector-button",children:[x.jsx(g0,{size:o,iconSize:28}),x.jsx("span",{style:{position:"absolute",left:"-9999px"},children:l.displayName}),x.jsx(qD,{"aria-hidden":"true"})]}),x.jsx(vj,{isOpen:d,selectedTargetSize:o,availableTargetSizes:u,onSelect:y,onClose:g})]})});function yj(){const{profilePictureUrl:e,profilePictureMetadata:t,isLoading:n,refreshProfilePicture:r}=p0(),[o,l]=b.useState(null),[u,f]=b.useState(null),d=b.useCallback(async w=>{try{if(w.size>5*1024*1024)throw new Error("File size too large. Maximum size is 5MB.");if(!["image/jpeg","image/png","image/webp"].includes(w.type))throw new Error("Only JPEG, PNG, and WebP images are allowed.");try{return await Mr.uploadProfilePicture(w),await r(),u&&URL.revokeObjectURL(u),l(null),f(null),!0}catch(S){const A=S;if(A.message?.includes("profile")||A.status===404){const T=URL.createObjectURL(w);return l(w),f(T),!0}else throw S}}catch{return!1}},[u,r]),p=b.useCallback(async()=>{try{return await Mr.deleteProfilePicture(),await r(),!0}catch{return!1}},[r]),h=b.useCallback(async()=>{if(!o)return!1;try{return await Mr.uploadProfilePicture(o),u&&URL.revokeObjectURL(u),l(null),f(null),await r(),!0}catch{return!1}},[o,u,r]),g=b.useCallback(()=>{u&&URL.revokeObjectURL(u),l(null),f(null)},[u]),y=u||e;return{profilePictureUrl:y,metadata:t,isLoading:n,hasProfilePicture:y!==null,hasTemporaryImage:o!==null,uploadProfilePicture:d,deleteProfilePicture:p,saveTemporaryImage:h,clearTemporaryImage:g}}const Ko=new Map;async function rv(e,t){try{const n=Ko.get(e);if(n)return n;const r=await fetch(e,{headers:{"X-Session-Token":t}});if(!r.ok)return null;const o=await r.blob(),l=URL.createObjectURL(o);return Ko.set(e,l),l}catch{return null}}function bj(e){return Ko.get(e)}function av(e,t){Ko.set(e,t)}function KD(){Ko.forEach(e=>URL.revokeObjectURL(e)),Ko.clear()}const aQ=Object.freeze(Object.defineProperty({__proto__:null,cacheBlobUrl:av,clearBlobUrlCache:KD,getCachedBlobUrl:bj,preloadImageToCache:rv},Symbol.toStringTag,{value:"Module"})),GD=O.img`
  /* Inherit all styling from parent */
`,v0=O.div`
  width: 100%;
  aspect-ratio: 4/3;
  background: #f3f4f6;
  border: 2px dashed #d1d5db;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  font-size: 14px;
  font-weight: 500;
  min-height: 150px; /* Ensure visibility */
  position: relative;
  z-index: 1;
`,XD=O(v0)`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
`,VD=O(v0)`
  background: #fef2f2;
  border: 2px dashed #fca5a5;
  color: #dc2626;
`,y0=({src:e,alt:t,className:n,onError:r,sessionToken:o,style:l,onLoad:u,draggable:f,"data-testid":d})=>{const[p,h]=b.useState(null),[g,y]=b.useState(!1),[w,E]=b.useState(!0),S=b.useRef(null),A=b.useRef("");return b.useEffect(()=>{if(!e){E(!1);return}const T=bj(e);if(T){h(T),y(!1),E(!1),A.current=e;return}return E(!0),y(!1),A.current=e,S.current&&S.current.abort(),S.current=new AbortController,(async()=>{try{const k=o||await Wa();if(!k)throw new Error("No session token available");const P=await fetch(e,{headers:{"X-Session-Token":k},signal:S.current?.signal});if(!P.ok)throw new Error(`HTTP ${P.status}`);const _=await P.blob(),z=URL.createObjectURL(_);av(e,z),h(z),y(!1),E(!1)}catch(k){if(k instanceof Error&&k.name==="AbortError")return;try{const P=await fetch(e,{signal:S.current?.signal});if(!P.ok)throw new Error(`HTTP ${P.status}`);const _=await P.blob(),z=URL.createObjectURL(_);av(e,z),h(z),y(!1),E(!1)}catch(P){if(P instanceof Error&&P.name==="AbortError")return;Wa().then(_=>{}),y(!0),E(!1),r?.()}}})(),()=>{S.current&&S.current.abort()}},[e,o,r]),w?x.jsx(XD,{className:n,style:l,children:"Loading image..."}):g?x.jsx(VD,{className:n,style:l,children:"Failed to load image"}):p?x.jsx(GD,{src:p,alt:t,className:n,style:l,onLoad:u,draggable:f,"data-testid":d}):x.jsx(v0,{className:n,children:"No image available"})},FD=O.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 2px solid ${e=>e.$hasProfile?"#3b82f6":"#e5e7eb"};
  border-radius: 8px;
  background: ${e=>e.$hasProfile?"#dbeafe":"#ffffff"};
  color: ${e=>e.$hasProfile?"#1e40af":"#6b7280"};
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;

  &:hover:not(:disabled) {
    background: ${e=>e.$hasProfile?"#bfdbfe":"#f3f4f6"};
    border-color: ${e=>e.$hasProfile?"#2563eb":"#9ca3af"};
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    width: 44px;
    height: 44px;
  }
`,WD=O.img`
  width: 20px;
  height: 20px;
  object-fit: contain;

  @media (max-width: 768px) {
    width: 18px;
    height: 18px;
  }
`,ZD=O.span`
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 1;
  color: #1e40af; /* Matching the hasProfile color */

  @media (max-width: 768px) {
    font-size: 14px;
  }
`,QD=O(y0)`
  width: 100%;
  height: 100%;
  border-radius: 6px; /* Match button border radius minus 2px */
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
`,JD=O.svg`
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  fill: currentColor;
  opacity: ${e=>e.$hasProfile?1:.7};

  @media (max-width: 768px) {
    width: 10px;
    height: 10px;
    bottom: 1px;
    right: 1px;
  }
`,ez=b.memo(zr.forwardRef(({onClick:e,className:t,"data-testid":n},r)=>{const{profile:o}=nd(),{profilePictureUrl:l,hasProfilePicture:u}=yj(),[f,d]=b.useState(null),[p,h]=b.useState(!1);b.useEffect(()=>{const S=A=>{d(A.detail.profile)};return window.addEventListener("profileUpdated",S),()=>window.removeEventListener("profileUpdated",S)},[]),b.useEffect(()=>{h(!1)},[l]);const g=f||o,y=g!==null,w=S=>{const A=S.split(" ").filter(Boolean);return A.length===0?"":A.length===1?A[0][0].toUpperCase():(A[0][0]+A[A.length-1][0]).toUpperCase()},E=()=>u&&l&&!p?x.jsx(QD,{src:l,alt:"Profile Picture",onError:()=>{h(!0)}}):y&&g?.displayName?x.jsx(ZD,{children:w(g.displayName)}):x.jsx(WD,{src:ta("/images/silhouette.png"),alt:"Profile Silhouette"});return x.jsxs(FD,{ref:r,$hasProfile:y||u,onClick:e,className:t,"data-testid":n,"aria-label":y?"Edit profile":"Create profile",title:y?"Edit profile":"Create profile",children:[E(),x.jsx(JD,{$hasProfile:y||u,viewBox:"0 0 24 24",role:"img","aria-hidden":"true",children:x.jsx("path",{d:"M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"})})]})}));function b0(e,t,n){const{defaultDistance:r}=rd(),[o,l]=b.useState(r);b.useEffect(()=>{l(r)},[r]),b.useEffect(()=>{const p=h=>{const g=h.detail.profile;l(g.defaultDistance)};return window.addEventListener("profileUpdated",p),()=>window.removeEventListener("profileUpdated",p)},[]);const u=e?.arrows&&e.arrows.length>0&&e.distance?e.distance:n??o,f=Jg,d=b.useCallback(p=>{l(p),t?.(p)},[t]);return{selectedDistance:u,availableDistances:f,selectDistance:d}}const tz=O.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: ${e=>e.$isOpen?"flex":"none"};
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;

  @media (max-width: 768px) {
    align-items: flex-end;
    justify-content: stretch;
    padding: 0;
  }
`,nz=O.div`
  background: #ffffff;
  border-radius: 12px;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  min-width: 320px;
  max-width: 480px;
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  /* Header stays put, the options scroll; the close button sits in here */
  position: relative;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    border-radius: 12px 12px 0 0;
    max-height: 70vh;
    margin: 0;
  }

  /* Phones turned sideways: use more of the short screen */
  @media (max-height: 500px) {
    max-height: 90vh;
    max-height: 90dvh;
  }
`,rz=O.div`
  flex: none;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,az=O.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,iz=O.div`
  padding: 20px 24px 24px;
  min-height: 0;
  overflow-y: auto;
`,oz=O.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,lz=O.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px 12px;
  border-radius: 8px;
  background: ${e=>e.$isSelected?"#dbeafe":"#f9fafb"};
  border: 2px solid ${e=>e.$isSelected?"#3b82f6":"#e5e7eb"};
  color: ${e=>e.$isSelected?"#1e40af":"#374151"};
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 80px;

  &:hover:not(:disabled) {
    background: ${e=>e.$isSelected?"#bfdbfe":"#f3f4f6"};
    border-color: ${e=>e.$isSelected?"#2563eb":"#9ca3af"};
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    min-height: 72px;
    padding: 12px 8px;
  }
`,sz=O.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,uz=O.button`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
  border: none;
  background: none;
  color: #6b7280;
  cursor: pointer;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`,xj=({isOpen:e,selectedDistance:t,availableDistances:n,onSelect:r,onClose:o})=>{const l=b.useRef(null),u=b.useRef({});b.useEffect(()=>{if(!e)return;const p=g=>{g.key==="Escape"&&o()},h=g=>{l.current&&!l.current.contains(g.target)&&o()};return document.addEventListener("keydown",p),document.addEventListener("mousedown",h),()=>{document.removeEventListener("keydown",p),document.removeEventListener("mousedown",h)}},[e,o]),b.useEffect(()=>{if(e){const p=u.current[t.label];p&&p.focus()}},[e,t]);const f=p=>{r(p),o()},d=p=>{const h=p.target;if(!h.closest('[role="radio"]'))return;const g=h.getAttribute("data-distance"),y=n.findIndex(S=>S.label===g);if(y===-1)return;let w=-1;const E=window.innerWidth<=768?2:3;switch(p.key){case"Enter":case" ":p.preventDefault(),f(n[y]);return;case"ArrowRight":p.preventDefault(),w=(y+1)%n.length;break;case"ArrowLeft":p.preventDefault(),w=(y-1+n.length)%n.length;break;case"ArrowDown":p.preventDefault(),w=y+E,w>=n.length&&(w=w%E,w>=n.length&&(w=n.length-1));break;case"ArrowUp":p.preventDefault(),w=y-E,w<0&&(w=Math.floor((n.length-1)/E)*E+y%E,w>=n.length&&(w=n.length-1));break;default:return}if(w!==-1){const S=n[w];u.current[S.label]?.focus()}};return e?x.jsx(tz,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"distance-modal-title",children:x.jsxs(nz,{ref:l,children:[x.jsxs(rz,{children:[x.jsx(az,{id:"distance-modal-title",children:"Select Distance"}),x.jsx(uz,{onClick:o,"aria-label":"Close distance selector",title:"Close",children:"×"})]}),x.jsx(iz,{children:x.jsx(oz,{role:"radiogroup","aria-labelledby":"distance-modal-title",onKeyDown:d,children:n.map(p=>x.jsx(lz,{ref:h=>{u.current[p.label]=h},$isSelected:t.label===p.label,onClick:()=>f(p),"data-distance":p.label,role:"radio","aria-checked":t.label===p.label,"aria-label":`Select ${p.label}`,title:`Select ${p.label}`,children:x.jsx(sz,{children:p.label})},p.label))})})]})}):null},cz=O.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
`,fz=O.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
`,dz=O.div`
  position: relative;
  flex: none;
  width: 112px;
  height: 112px;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid #e5e7eb;
  background: #f9fafb;
  display: flex;
  align-items: center;
  justify-content: center;
`,pz=O(y0)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,hz=O.div`
  width: 64px;
  height: 64px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 56px;
`,mz=O.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: center;
`,um=O.button`
  padding: 6px 16px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  min-height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  ${e=>{switch(e.$variant){case"primary":return`
          background: #3b82f6;
          color: #ffffff;
          &:hover:not(:disabled) {
            background: #2563eb;
          }
          &:disabled {
            background: #9ca3af;
            cursor: not-allowed;
          }
        `;case"danger":return`
          background: #ef4444;
          color: #ffffff;
          &:hover:not(:disabled) {
            background: #dc2626;
          }
          &:disabled {
            background: #9ca3af;
            cursor: not-allowed;
          }
        `;default:return`
          background: #ffffff;
          color: #374151;
          border: 1px solid #d1d5db;
          &:hover:not(:disabled) {
            background: #f3f4f6;
            border-color: #9ca3af;
          }
          &:disabled {
            background: #f9fafb;
            color: #9ca3af;
            cursor: not-allowed;
          }
        `}}}

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`,gz=O.input`
  display: none;
`,cm=O.div`
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-top: 2px solid transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`,vz=O.div`
  font-size: 12px;
  color: #ef4444;
`,yz=O.div`
  font-size: 12px;
  color: #6b7280;
  max-width: 200px;

  @media (max-width: 768px) {
    display: none;
  }
`,bz=({className:e})=>{const{profilePictureUrl:t,hasProfilePicture:n,isLoading:r,uploadProfilePicture:o,deleteProfilePicture:l,saveTemporaryImage:u,hasTemporaryImage:f}=yj(),d=b.useRef(null),[p,h]=b.useState(null),[g,y]=b.useState(!1),w=b.useCallback(()=>{h("Failed to load profile picture")},[]);zr.useEffect(()=>{const T=async()=>{if(f)try{await u()}catch{}};if(f)return window.addEventListener("profileUpdated",T),()=>window.removeEventListener("profileUpdated",T)},[f,u]);const E=()=>{h(null),d.current?.click()},S=async T=>{const M=T.target.files?.[0];if(M){y(!0),h(null);try{await o(M)||h("Failed to upload profile picture")}catch(k){h(k instanceof Error?k.message:"Upload failed")}finally{y(!1),d.current&&(d.current.value="")}}},A=async()=>{y(!0),h(null);try{await l()||h("Failed to delete profile picture")}catch(T){h(T instanceof Error?T.message:"Delete failed")}finally{y(!1)}};return x.jsxs(cz,{className:e,"data-testid":"profile-picture-upload",children:[x.jsx(dz,{"data-testid":"profile-picture-container",children:n&&t?x.jsx(pz,{src:t,alt:"Profile Picture",onError:w,"data-testid":"profile-picture-preview"}):x.jsx(hz,{"data-testid":"profile-picture-placeholder",children:"👤"})}),x.jsxs(fz,{children:[x.jsx(mz,{children:n?x.jsxs(x.Fragment,{children:[x.jsx(um,{type:"button",$variant:"secondary",onClick:E,disabled:r||g,"data-testid":"change-photo-button",children:g?x.jsx(cm,{}):"Change"}),x.jsx(um,{type:"button",$variant:"danger",onClick:A,disabled:r||g,"data-testid":"remove-photo-button",children:g?x.jsx(cm,{}):"Remove"})]}):x.jsx(um,{type:"button",$variant:"primary",onClick:E,disabled:r||g,"data-testid":"add-photo-button",children:g?x.jsx(cm,{}):"Add Photo"})}),x.jsx(yz,{children:"Supports JPEG, PNG, WebP up to 5MB"}),p&&x.jsx(vz,{"data-testid":"upload-error",children:p})]}),x.jsx(gz,{ref:d,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:S})]})};function xz(){navigator.storage?.persist&&navigator.storage.persisted().then(e=>e?!0:navigator.storage.persist()).then(e=>{}).catch(e=>{})}const wj="Data is stored on this device — export to back up; on iPhone, add to Home Screen to keep it.",Sj=a0.backupFormat,Ej=1;class nf extends Error{}const x0=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),ad=e=>typeof e=="string",Pr=e=>typeof e=="string"&&e.length>0,dt=e=>typeof e=="number"&&Number.isFinite(e),Cs=e=>Number.isInteger(e)&&e>=0,uf=e=>typeof e=="boolean",wz=e=>e===null||dt(e),fS=e=>e===void 0||dt(e),Sz=e=>e==null||ad(e),Aj=e=>t=>typeof t=="string"&&e.includes(t),Oj=Aj(Q3),jj=Aj(J3),Tj=e=>typeof e=="string"&&/\d/.test(e),Ez=e=>Number.isInteger(e)&&e>=0&&e<=10;[...Array.from({length:21},(e,t)=>t)];const Cj=e=>typeof e=="string"&&/^data:[^,]*;base64,/.test(e),Az={id:Pr,display_name:ad,default_bow_type:Oj,default_distance:Tj,default_target_size:jj,created_at:dt,updated_at:dt},Oz={id:Pr,start_time:dt,end_time:wz,total_score:dt,arrow_count:Cs,x_count:Cs,ten_count:Cs,average:dt,is_complete:uf,round_id:Sz,created_at:dt,seq:dt},jz={id:Pr,session_id:Pr,end_number:Cs,end_total:dt,num_arrows:Cs,target_size:jj,distance:Tj,bow_type:Oj,created_at:dt,seq:dt},Tz={id:Pr,end_id:Pr,x_coord:dt,y_coord:dt,score:Ez,is_x_ring:uf,is_miss:uf,hit_timestamp:dt,created_at:dt,seq:dt},Cz={id:Pr,dataUrl:Cj,mimeType:ad,fileSize:dt,width:dt,height:dt,createdAt:dt,updatedAt:dt},kz={id:Pr,endId:Pr,sessionId:Pr,dataUrl:Cj,mimeType:ad,fileSize:dt,width:fS,height:fS,createdAt:dt,isSynced:e=>e===void 0||uf(e)};function aa(e){throw new nf(`This backup is damaged (${e}).`)}function w0(e,t,n){x0(e)||aa(`${n} is not a record`);for(const[r,o]of Object.entries(t))o(e[r])||aa(`${n}.${r} is missing or invalid`);return e}function rf(e,t,n){Array.isArray(e)||aa(`${n} is missing`);const r=new Set;return e.map((o,l)=>{const u=w0(o,t,`${n}[${l}]`);return r.has(u.id)&&aa(`${n}[${l}].id is a duplicate`),r.add(u.id),u})}function Mz(e){x0(e)||aa("data is missing");const t=e.user===null||e.user===void 0?null:w0(e.user,Az,"user"),n=rf(e.sessions,Oz,"sessions"),r=rf(e.ends,jz,"ends"),o=rf(e.arrows,Tz,"arrows");(!Number.isInteger(e.seq)||e.seq<1)&&aa("seq is missing or invalid");const l=new Set(n.map(f=>f.id));r.forEach((f,d)=>{l.has(f.session_id)||aa(`ends[${d}] refers to a missing session`)});const u=new Set(r.map(f=>f.id));return o.forEach((f,d)=>{u.has(f.end_id)||aa(`arrows[${d}] refers to a missing end`)}),{user:t,sessions:n,ends:r,arrows:o,seq:e.seq}}function _z(e){const t=Sj;let n;try{n=JSON.parse(e)}catch{throw new nf("This file is not valid JSON.")}if(!x0(n)||n.format!==t)throw new nf("This file is not an AIrcherlog backup.");const{version:r}=n;if((typeof r!="number"||!Number.isInteger(r)||r<1)&&aa("version is missing or invalid"),r>Ej)throw new nf("This backup was made by a newer version of the app. Update the app and try again.");const o=Mz(n.data),l=n.profilePicture===null||n.profilePicture===void 0?null:w0(n.profilePicture,Cz,"profilePicture"),u=n.endPictures===void 0?[]:rf(n.endPictures,kz,"endPictures");return{format:t,version:r,exportedAt:String(n.exportedAt??""),data:o,profilePicture:l,endPictures:u}}function Pz(e){return new Promise((t,n)=>{const r=new FileReader;r.onload=()=>t(String(r.result)),r.onerror=()=>n(r.error),r.readAsDataURL(e)})}async function Dz(e){return(await fetch(e)).blob()}async function dS(e){const{blob:t,...n}=e;return{...n,dataUrl:await Pz(t)}}async function pS(e){const{dataUrl:t,...n}=e;return{...n,blob:await Dz(t)}}async function zz(){const[e,t,n]=await Promise.all([WO().exportData(),t_(),n_()]);return{format:Sj,version:Ej,exportedAt:new Date().toISOString(),data:e,profilePicture:t?await dS(t):null,endPictures:await Promise.all(n.map(dS))}}async function Rz(){const e=await zz(),t=new Blob([JSON.stringify(e)],{type:"application/json"}),n=URL.createObjectURL(t),r=document.createElement("a");r.href=n,r.download=`${a0.backupFilePrefix}-${e.exportedAt.slice(0,10)}.json`,document.body.appendChild(r),r.click(),document.body.removeChild(r),setTimeout(()=>URL.revokeObjectURL(n),1e4)}async function Nz(e){let t,n;try{t=e.profilePicture?await pS(e.profilePicture):null,n=(await Promise.all(e.endPictures.map(pS))).map(r=>({...r,isSynced:!0}))}catch{throw new Error("Import failed: the pictures in this backup are damaged. Nothing was changed.")}try{await WO().replaceData(e.data,[{kind:"attachment",key:"profilePicture",value:t}])}catch{throw new Error("Import failed (storage error). The data on this device is unchanged.")}try{await e_(n)}catch{throw new Error("Sessions were imported, but the end pictures could not be saved. Import the same file again to finish.")}}const $z=O.div`
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;
`,Lz=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
`,Bz=O.p`
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #4b5563;
`,Uz=O.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`,hS=O.button`
  padding: 8px 14px;
  border-radius: 6px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  color: #1f2937;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: #f3f4f6;
  }

  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`,Iz=O.p`
  margin: 8px 0 0 0;
  font-size: 13px;
  color: ${e=>e.$error?"#dc2626":"#047857"};
`;function qz(){const e=b.useRef(null),[t,n]=b.useState(!1),[r,o]=b.useState(null),l=async()=>{n(!0),o(null);try{await Rz(),o({message:"Backup file downloaded.",error:!1})}catch{o({message:"Export failed.",error:!0})}finally{n(!1)}},u=async f=>{o(null);let d;try{d=_z(await f.text())}catch(h){o({message:h instanceof Error?h.message:"Invalid file.",error:!0});return}const p=d.data.sessions.length;if(window.confirm(`Replace all data on this device with this backup (${p} session${p===1?"":"s"})? Data not in the backup will be lost.`)){n(!0);try{await Nz(d),window.location.reload()}catch(h){o({message:h instanceof Error?h.message:"Import failed.",error:!0}),n(!1)}}};return x.jsxs($z,{"data-testid":"local-data-section",children:[x.jsx(Lz,{children:"Your data"}),x.jsx(Bz,{children:wj}),x.jsxs(Uz,{children:[x.jsx(hS,{type:"button",onClick:l,disabled:t,"data-testid":"export-data-button",children:"Export data"}),x.jsx(hS,{type:"button",onClick:()=>e.current?.click(),disabled:t,"data-testid":"import-data-button",children:"Import data"}),x.jsx("input",{ref:e,type:"file",accept:"application/json,.json",style:{display:"none"},"data-testid":"import-data-input",onChange:f=>{const d=f.target.files?.[0];f.target.value="",d&&u(d)}})]}),r&&x.jsx(Iz,{$error:r.error,role:"status",children:r.message})]})}const Hz=O.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: ${e=>e.$isOpen?"flex":"none"};
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;
  /* Performance optimization */
  will-change: opacity;
  backface-visibility: hidden;
  /* Prevent scroll chaining */
  overscroll-behavior: contain;

  @media (max-height: 500px) {
    padding: 0;
  }

  @media (max-width: 768px) {
    align-items: flex-end;
    justify-content: stretch;
    padding: 0;
    /* Prevent pull-to-refresh on mobile */
    touch-action: none;
  }
`,Yz=O.div`
  background: #ffffff;
  border-radius: 12px;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  min-width: 320px;
  max-width: 480px;
  width: 100%;
  /* Never taller than the screen (dvh: mobile browser chrome included). The
     body scrolls inside; the header and the Save/Cancel footer stay put. */
  max-height: calc(100vh - 32px);
  max-height: calc(100dvh - 32px);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  /* Performance optimization */
  will-change: transform;
  backface-visibility: hidden;
  transform: translateZ(0);

  @media (max-width: 768px) {
    border-radius: 12px 12px 0 0;
    max-height: 100vh;
    max-height: 100dvh;
    margin: 0;
    /* Allow vertical scrolling but prevent other touch gestures */
    touch-action: pan-y;
    /* Use fixed positioning on mobile to prevent keyboard issues */
    position: relative;
  }

  @media (max-height: 500px) {
    max-height: 100vh;
    max-height: 100dvh;
  }
`,Kz=O.div`
  flex: none;
  padding: 16px 24px 12px;
  border-bottom: 1px solid #e5e7eb;
  position: relative;

  @media (max-width: 768px), (max-height: 500px) {
    padding: 12px 20px 10px;
  }
`,Gz=O.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,Xz=O.button`
  position: absolute;
  top: 50%;
  right: 16px;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  border: none;
  background: none;
  color: #6b7280;
  cursor: pointer;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  font-size: 18px;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`,Vz=O.form`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
`,Fz=O.div`
  padding: 16px 24px;
  overflow-y: auto;
  flex: 1 1 auto;
  min-height: 0;
  -webkit-overflow-scrolling: touch;
  /* Prevent scroll chaining on mobile */
  overscroll-behavior: contain;
  /* Improve scrolling performance */
  will-change: scroll-position;

  @media (max-width: 768px), (max-height: 500px) {
    padding: 12px 20px;
  }
`,fm=O.div`
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 768px), (max-height: 500px) {
    margin-bottom: 12px;
  }
`,Wz=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 10px 0;

  @media (max-width: 768px) {
    font-size: 15px;
    margin: 0 0 8px 0;
  }
`,Zz=O.div`
  margin-bottom: 12px;

  &:last-child {
    margin-bottom: 0;
  }
`,Qz=O.label`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 6px;
`,Jz=O.input`
  width: 100%;
  padding: 10px 14px;
  border: 2px solid ${e=>e.$hasError?"#ef4444":"#e5e7eb"};
  border-radius: 8px;
  font-size: 14px;
  color: #1f2937;
  background: #ffffff;
  transition: all 0.2s ease;
  caret-color: #3b82f6; /* Override global transparent caret */

  &:focus {
    outline: none;
    border-color: ${e=>e.$hasError?"#ef4444":"#3b82f6"};
    box-shadow: 0 0 0 3px
      ${e=>e.$hasError?"rgba(239, 68, 68, 0.1)":"rgba(59, 130, 246, 0.1)"};
  }

  &::placeholder {
    color: #9ca3af;
  }
`,e8=O.div`
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
`,t8=O.span`
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`,n8=O.div`
  flex: none;
  display: flex;
  gap: 12px;
  padding: 12px 24px;
  border-top: 1px solid #e5e7eb;
  background: #ffffff;

  @media (max-width: 768px), (max-height: 500px) {
    padding: 10px 20px;
    gap: 8px;
  }
`,mS=O.button`
  flex: 1;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  ${e=>e.$variant==="primary"?`
    background: #3b82f6;
    color: #ffffff;
    border: 2px solid #3b82f6;

    &:hover:not(:disabled) {
      background: #2563eb;
      border-color: #2563eb;
    }

    &:disabled {
      background: #ffffff;
      border-color: #d1d5db;
      cursor: not-allowed;
    }
  `:`
    background: #ffffff;
    color: #374151;
    border: 2px solid #e5e7eb;

    &:hover:not(:disabled) {
      background: #f3f4f6;
      border-color: #9ca3af;
    }
  `}

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }
`,r8=O.div`
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-top: 2px solid transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`,a8=O.div`
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: center;
  padding: 12px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;

  @media (max-width: 768px) {
    padding: 12px;
    gap: 8px;
    margin-bottom: 0;
  }
`,dm=O.div`
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  text-align: center;
  margin-top: 8px;
`,pm=O.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`,S0=O.button`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  font-weight: bold;
  font-size: 0.8rem;
  color: #374151;

  &:hover {
    background: #f3f4f6;
    border-color: #9ca3af;
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`,E0=O.div`
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 8px;
  color: #6b7280;
  line-height: 1;

  &::after {
    content: '▼';
    transform: scale(0.7);
  }
`,i8=({selectedBowType:e,availableBowTypes:t,onSelect:n,"data-testid":r})=>{const[o,l]=b.useState(!1),u=t.find(f=>f.type===e);return x.jsxs("div",{"data-testid":r,children:[x.jsxs(S0,{type:"button",onClick:()=>l(!0),"aria-label":`Current bow type: ${u?.displayName}. Click to change bow type.`,title:`Current: ${u?.displayName} bow`,"data-testid":"bow-type-selector-button",children:[x.jsx(m0,{iconPath:u?.iconPath||ta("/images/bow/ic_bow_recurve_black_24dp.svg"),alt:`${u?.displayName} bow`,size:28}),x.jsx("span",{style:{position:"absolute",left:"-9999px"},children:u?.displayName}),x.jsx(E0,{"aria-hidden":"true"})]}),x.jsx(mj,{isOpen:o,selectedBowType:e,availableBowTypes:t,onSelect:n,onClose:()=>l(!1)})]})},o8=({selectedDistance:e,availableDistances:t,onSelect:n,"data-testid":r})=>{const[o,l]=b.useState(!1),u=e?.label||"Select Distance";return x.jsxs("div",{"data-testid":r,children:[x.jsxs(S0,{type:"button",onClick:()=>l(!0),"aria-label":`Current distance: ${u}. Click to change distance.`,title:`Current: ${u}`,"data-testid":"distance-selector-button",children:[u,x.jsx("span",{style:{position:"absolute",left:"-9999px"},children:u}),x.jsx(E0,{"aria-hidden":"true"})]}),x.jsx(xj,{isOpen:o,selectedDistance:e,availableDistances:t,onSelect:n,onClose:()=>l(!1)})]})},l8=({selectedTargetSize:e,availableTargetSizes:t,onSelect:n,"data-testid":r})=>{const[o,l]=b.useState(!1),u=t.find(f=>f.size===e);return x.jsxs("div",{"data-testid":r,children:[x.jsxs(S0,{type:"button",onClick:()=>l(!0),"aria-label":`Current target size: ${u?.displayName}. Click to change target size.`,title:`Current: ${u?.displayName} target`,"data-testid":"target-size-selector-button",children:[x.jsx(g0,{size:e,iconSize:28}),x.jsx("span",{style:{position:"absolute",left:"-9999px"},children:u?.displayName}),x.jsx(E0,{"aria-hidden":"true"})]}),x.jsx(vj,{isOpen:o,selectedTargetSize:e,availableTargetSizes:t,onSelect:n,onClose:()=>l(!1)})]})},s8=b.memo(({isOpen:e,onClose:t,triggerElementRef:n})=>{const r=b.useRef(null),o=b.useRef(null),l=b.useRef(null),u=b.useRef(null),{profile:f,saveProfile:d,validationErrors:p,validateDisplayName:h}=nd(),{availableBowTypes:g,selectedBowType:y}=h0(),{availableDistances:w,selectedDistance:E}=b0(),{availableTargetSizes:S,selectedTargetSize:A}=gj(),[T,M]=b.useState({displayName:"",defaultBowType:y,defaultDistance:E,defaultTargetSize:A}),[k,P]=b.useState(!1),[_,z]=b.useState(!1),[R,q]=b.useState(null);b.useEffect(()=>{e&&requestAnimationFrame(()=>{M({displayName:f?.displayName||"",defaultBowType:y,defaultDistance:E||w[0]||{value:18,label:"18m"},defaultTargetSize:A}),z(!1),q(null)})},[e,f,y,E,A,w]),b.useEffect(()=>{if(T.displayName.length>Uo)q(`Display name must be no more than ${Uo} characters`);else{const $=h(T.displayName);q($)}},[T.displayName,h]),b.useEffect(()=>{!e&&n?.current&&n.current.focus()},[e,n]),b.useEffect(()=>{if(!e)return;const $={overflow:document.body.style.overflow,position:document.body.style.position,width:document.body.style.width};return document.body.style.overflow="hidden",document.body.style.position="fixed",document.body.style.width="100%",()=>{document.body.style.overflow=$.overflow,document.body.style.position=$.position,document.body.style.width=$.width}},[e]),b.useEffect(()=>{if(!e)return;const $=r.current?.querySelector("[data-modal-body]");if(!$)return;let G;const ie=()=>{if(document.activeElement instanceof HTMLElement){const ce=document.activeElement.tagName.toLowerCase();(ce==="input"||ce==="textarea")&&(clearTimeout(G),G=setTimeout(()=>{document.activeElement.blur()},100))}};return $.addEventListener("scroll",ie,{passive:!0}),()=>{$.removeEventListener("scroll",ie),clearTimeout(G)}},[e]),b.useEffect(()=>{if(!e)return;const $=ie=>{if(ie.key==="Escape"){t();return}if(ie.key==="Tab"){const ce=r.current?.querySelectorAll('input, select, button:not([disabled]), a[href], [tabindex="0"]');if(ce&&ce.length>0){const Se=ce[0],Ue=ce[ce.length-1];ie.shiftKey&&document.activeElement===Se?(ie.preventDefault(),Ue.focus()):!ie.shiftKey&&document.activeElement===Ue&&(ie.preventDefault(),Se.focus())}}},G=ie=>{r.current&&!r.current.contains(ie.target)&&t()};return document.addEventListener("keydown",$),document.addEventListener("mousedown",G),()=>{document.removeEventListener("keydown",$),document.removeEventListener("mousedown",G)}},[e,t]),b.useEffect(()=>{e&&u.current&&requestAnimationFrame(()=>{u.current?.focus()})},[e]);const J=b.useCallback(($,G)=>{M(ie=>{const ce={...ie,[$]:G};return z(!0),ce})},[]),re=async $=>{$.preventDefault(),P(!0);try{await d(T)&&(z(!1),t(),window.dispatchEvent(new CustomEvent("profileSaveSuccess",{detail:{message:"Profile updated successfully"}})))}finally{P(!1)}},K=()=>{t()},V=R||p.displayName,fe=T.displayName.length>Uo,ge=_&&!k&&!fe;return e?x.jsx(Hz,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"profile-modal-title",children:x.jsxs(Yz,{ref:r,"data-testid":"profile-modal",children:[x.jsxs(Kz,{children:[x.jsx(Gz,{id:"profile-modal-title",children:"Edit Profile"}),x.jsx(Xz,{ref:u,onClick:t,"aria-label":"Close profile editor",title:"Close",children:"×"})]}),x.jsxs(Vz,{onSubmit:re,children:[x.jsxs(Fz,{"data-modal-body":!0,children:[x.jsx(fm,{children:x.jsx(bz,{})}),x.jsx(fm,{children:x.jsxs(Zz,{children:[x.jsx(Qz,{htmlFor:"displayName",children:"Name"}),x.jsx(Jz,{ref:o,id:"displayName",type:"text",value:T.displayName,onChange:$=>J("displayName",$.target.value),placeholder:"Enter your name",maxLength:Uo+10,$hasError:!!V,"aria-describedby":V?"displayName-error":void 0}),V&&x.jsxs(e8,{id:"displayName-error",role:"alert",children:[x.jsx(t8,{children:"⚠"}),V]})]})}),x.jsxs(fm,{children:[x.jsx(Wz,{children:"Archery Preferences"}),x.jsxs(a8,{children:[x.jsxs(pm,{children:[x.jsx(i8,{selectedBowType:T.defaultBowType,availableBowTypes:g,onSelect:$=>J("defaultBowType",$),"data-testid":"profile-bow-type-selector"}),x.jsx(dm,{children:"Bow Type"})]}),x.jsxs(pm,{children:[x.jsx(o8,{selectedDistance:T.defaultDistance,availableDistances:w,onSelect:$=>J("defaultDistance",$),"data-testid":"profile-distance-selector"}),x.jsx(dm,{children:"Distance"})]}),x.jsxs(pm,{children:[x.jsx(l8,{selectedTargetSize:T.defaultTargetSize,availableTargetSizes:S,onSelect:$=>J("defaultTargetSize",$),"data-testid":"profile-target-size-selector"}),x.jsx(dm,{children:"Target Size"})]})]})]}),x.jsx(qz,{})]}),x.jsxs(n8,{"data-testid":"profile-modal-footer",children:[x.jsx(mS,{ref:l,type:"submit",$variant:"primary",disabled:!ge,"aria-label":"Save",title:"Save",children:k?x.jsx(r8,{}):x.jsx("span",{style:{color:"#10b981"},children:"✓"})}),x.jsxs(mS,{type:"button",$variant:"secondary",onClick:K,disabled:k,"aria-label":"Cancel",title:"Cancel",children:[x.jsx("span",{style:{color:"#ef4444"},children:"✕"}),x.jsx("span",{style:{position:"absolute",left:"-9999px"},children:"Cancel"})]})]})]})]})}):null});function u8(e,t=!0){const[n,r]=b.useState({bowType:"all",distance:"all",targetSize:"all",timeRangeType:"sessions",timeRangeValue:10}),[o,l]=b.useState(null),[u,f]=b.useState(!1),[d,p]=b.useState(null),h=b.useCallback(async()=>{f(!0),p(null);try{const y=await ln.getMetrics(n);l(y)}catch(y){const w=y instanceof Error?y.message:"Failed to fetch metrics";p(w)}finally{f(!1)}},[n]),g=b.useCallback(async()=>{await h()},[h]);return b.useEffect(()=>{t&&h()},[h,t]),{data:o,loading:u,error:d,filters:n,setFilters:r,refetch:g}}const c8=O.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,f8=O.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,d8=O.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;

  @media (max-width: 768px) {
    /* minmax(0, ...): a select is as wide as its longest option, which
       must not widen the column past a 320px screen */
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
`,Ec=O.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Ac=O.label`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.3px;
`,Oc=O.select`
  padding: 10px 12px;
  font-size: 14px;
  color: #1f2937;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #d1d5db;
  }

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  @media (max-width: 768px) {
    padding: 12px;
  }
`,p8=O.input`
  padding: 10px 12px;
  font-size: 14px;
  color: #1f2937;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #d1d5db;
  }

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  @media (max-width: 768px) {
    padding: 12px;
  }
`,h8=O.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`,m8=O.button`
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;

  &:hover {
    background: #f9fafb;
    border-color: #d1d5db;
    color: #1f2937;
  }

  &:active {
    transform: scale(0.98);
  }

  @media (max-width: 768px) {
    padding: 12px;
    width: 100%;
  }
`,g8=O.div`
  display: flex;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`,v8=({filters:e,onFiltersChange:t})=>{const n=d=>{t({...e,bowType:d.target.value})},r=d=>{t({...e,distance:d.target.value})},o=d=>{t({...e,targetSize:d.target.value})},l=d=>{t({...e,timeRangeType:d.target.value})},u=d=>{const p=parseInt(d.target.value,10);!isNaN(p)&&p>0&&t({...e,timeRangeValue:p})},f=()=>{t({bowType:"all",distance:"all",targetSize:"all",timeRangeType:"sessions",timeRangeValue:10})};return x.jsxs(c8,{children:[x.jsx(f8,{children:"Filter Metrics"}),x.jsxs(d8,{children:[x.jsxs(Ec,{children:[x.jsx(Ac,{htmlFor:"bow-type-filter",children:"Bow Type"}),x.jsxs(Oc,{id:"bow-type-filter",value:e.bowType,onChange:n,children:[x.jsx("option",{value:"all",children:"All Bow Types"}),x.jsx("option",{value:"compound",children:"Compound"}),x.jsx("option",{value:"recurve",children:"Recurve"}),x.jsx("option",{value:"barebow",children:"Barebow"}),x.jsx("option",{value:"longbow",children:"Longbow"}),x.jsx("option",{value:"horse",children:"Horse Bow"}),x.jsx("option",{value:"yumi",children:"Yumi"})]})]}),x.jsxs(Ec,{children:[x.jsx(Ac,{htmlFor:"distance-filter",children:"Distance"}),x.jsxs(Oc,{id:"distance-filter",value:e.distance,onChange:r,children:[x.jsx("option",{value:"all",children:"All Distances"}),x.jsx("option",{value:"18",children:"18m"}),x.jsx("option",{value:"25",children:"25m"}),x.jsx("option",{value:"30",children:"30m"}),x.jsx("option",{value:"50",children:"50m"}),x.jsx("option",{value:"60",children:"60m"}),x.jsx("option",{value:"70",children:"70m"}),x.jsx("option",{value:"90",children:"90m"})]})]}),x.jsxs(Ec,{children:[x.jsx(Ac,{htmlFor:"target-size-filter",children:"Target Size"}),x.jsxs(Oc,{id:"target-size-filter",value:e.targetSize,onChange:o,children:[x.jsx("option",{value:"all",children:"All Target Sizes"}),x.jsx("option",{value:"40cm",children:"40cm"}),x.jsx("option",{value:"80cm",children:"80cm"}),x.jsx("option",{value:"122cm",children:"122cm"})]})]}),x.jsxs(Ec,{children:[x.jsx(Ac,{htmlFor:"time-range-filter",children:"Time Range"}),x.jsxs(h8,{children:[x.jsxs(Oc,{id:"time-range-filter",value:e.timeRangeType,onChange:l,children:[x.jsx("option",{value:"sessions",children:"Sessions"}),x.jsx("option",{value:"days",children:"Days"})]}),x.jsx(p8,{type:"number",min:"1",value:e.timeRangeValue,onChange:u,placeholder:"Value"})]})]})]}),x.jsx(g8,{children:x.jsx(m8,{onClick:f,children:"Reset to Defaults"})})]})},y8=O.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,jc=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }

  @media (max-width: 768px) {
    padding: 16px;
  }
`,ps=O.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
`,Tc=O.div`
  font-size: 36px;
  font-weight: 700;
  color: ${e=>e.$color||"#1f2937"};
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`,hm=O.span`
  font-size: 20px;
  font-weight: 600;
  margin-left: 4px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`,b8=({summary:e})=>{const t=(r,o=1)=>r.toFixed(o),n=r=>r.toFixed(1);return x.jsxs(y8,{children:[x.jsxs(jc,{"data-testid":"average-stat",children:[x.jsx(ps,{children:"Average Per Arrow"}),x.jsx(Tc,{$color:"#10b981",children:t(e.averagePerArrow,2)})]}),x.jsxs(jc,{"data-testid":"x-rate-stat",children:[x.jsx(ps,{children:"X-Ring Rate"}),x.jsxs(Tc,{$color:"#ef4444",children:[n(e.xRate),x.jsx(hm,{children:"%"})]})]}),x.jsxs(jc,{"data-testid":"ten-rate-stat",children:[x.jsx(ps,{children:"10-Ring Rate"}),x.jsxs(Tc,{$color:"#3b82f6",children:[n(e.tenRate),x.jsx(hm,{children:"%"})]})]}),x.jsxs(jc,{"data-testid":"miss-rate-stat",children:[x.jsx(ps,{children:"Miss Rate"}),x.jsxs(Tc,{$color:"#6b7280",children:[n(e.missRate),x.jsx(hm,{children:"%"})]}),x.jsxs(ps,{children:[e.missCountTotal," ",e.missCountTotal===1?"miss":"misses"]})]})]})};function kj(e){var t,n,r="";if(typeof e=="string"||typeof e=="number")r+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=kj(e[t]))&&(r&&(r+=" "),r+=n)}else for(n in e)e[n]&&(r&&(r+=" "),r+=n);return r}function tt(){for(var e,t,n=0,r="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=kj(e))&&(r&&(r+=" "),r+=t);return r}var x8=["dangerouslySetInnerHTML","onCopy","onCopyCapture","onCut","onCutCapture","onPaste","onPasteCapture","onCompositionEnd","onCompositionEndCapture","onCompositionStart","onCompositionStartCapture","onCompositionUpdate","onCompositionUpdateCapture","onFocus","onFocusCapture","onBlur","onBlurCapture","onChange","onChangeCapture","onBeforeInput","onBeforeInputCapture","onInput","onInputCapture","onReset","onResetCapture","onSubmit","onSubmitCapture","onInvalid","onInvalidCapture","onLoad","onLoadCapture","onError","onErrorCapture","onKeyDown","onKeyDownCapture","onKeyPress","onKeyPressCapture","onKeyUp","onKeyUpCapture","onAbort","onAbortCapture","onCanPlay","onCanPlayCapture","onCanPlayThrough","onCanPlayThroughCapture","onDurationChange","onDurationChangeCapture","onEmptied","onEmptiedCapture","onEncrypted","onEncryptedCapture","onEnded","onEndedCapture","onLoadedData","onLoadedDataCapture","onLoadedMetadata","onLoadedMetadataCapture","onLoadStart","onLoadStartCapture","onPause","onPauseCapture","onPlay","onPlayCapture","onPlaying","onPlayingCapture","onProgress","onProgressCapture","onRateChange","onRateChangeCapture","onSeeked","onSeekedCapture","onSeeking","onSeekingCapture","onStalled","onStalledCapture","onSuspend","onSuspendCapture","onTimeUpdate","onTimeUpdateCapture","onVolumeChange","onVolumeChangeCapture","onWaiting","onWaitingCapture","onAuxClick","onAuxClickCapture","onClick","onClickCapture","onContextMenu","onContextMenuCapture","onDoubleClick","onDoubleClickCapture","onDrag","onDragCapture","onDragEnd","onDragEndCapture","onDragEnter","onDragEnterCapture","onDragExit","onDragExitCapture","onDragLeave","onDragLeaveCapture","onDragOver","onDragOverCapture","onDragStart","onDragStartCapture","onDrop","onDropCapture","onMouseDown","onMouseDownCapture","onMouseEnter","onMouseLeave","onMouseMove","onMouseMoveCapture","onMouseOut","onMouseOutCapture","onMouseOver","onMouseOverCapture","onMouseUp","onMouseUpCapture","onSelect","onSelectCapture","onTouchCancel","onTouchCancelCapture","onTouchEnd","onTouchEndCapture","onTouchMove","onTouchMoveCapture","onTouchStart","onTouchStartCapture","onPointerDown","onPointerDownCapture","onPointerMove","onPointerMoveCapture","onPointerUp","onPointerUpCapture","onPointerCancel","onPointerCancelCapture","onPointerEnter","onPointerEnterCapture","onPointerLeave","onPointerLeaveCapture","onPointerOver","onPointerOverCapture","onPointerOut","onPointerOutCapture","onGotPointerCapture","onGotPointerCaptureCapture","onLostPointerCapture","onLostPointerCaptureCapture","onScroll","onScrollCapture","onWheel","onWheelCapture","onAnimationStart","onAnimationStartCapture","onAnimationEnd","onAnimationEndCapture","onAnimationIteration","onAnimationIterationCapture","onTransitionEnd","onTransitionEndCapture"];function A0(e){if(typeof e!="string")return!1;var t=x8;return t.includes(e)}var w8=["aria-activedescendant","aria-atomic","aria-autocomplete","aria-busy","aria-checked","aria-colcount","aria-colindex","aria-colspan","aria-controls","aria-current","aria-describedby","aria-details","aria-disabled","aria-errormessage","aria-expanded","aria-flowto","aria-haspopup","aria-hidden","aria-invalid","aria-keyshortcuts","aria-label","aria-labelledby","aria-level","aria-live","aria-modal","aria-multiline","aria-multiselectable","aria-orientation","aria-owns","aria-placeholder","aria-posinset","aria-pressed","aria-readonly","aria-relevant","aria-required","aria-roledescription","aria-rowcount","aria-rowindex","aria-rowspan","aria-selected","aria-setsize","aria-sort","aria-valuemax","aria-valuemin","aria-valuenow","aria-valuetext","className","color","height","id","lang","max","media","method","min","name","style","target","width","role","tabIndex","accentHeight","accumulate","additive","alignmentBaseline","allowReorder","alphabetic","amplitude","arabicForm","ascent","attributeName","attributeType","autoReverse","azimuth","baseFrequency","baselineShift","baseProfile","bbox","begin","bias","by","calcMode","capHeight","clip","clipPath","clipPathUnits","clipRule","colorInterpolation","colorInterpolationFilters","colorProfile","colorRendering","contentScriptType","contentStyleType","cursor","cx","cy","d","decelerate","descent","diffuseConstant","direction","display","divisor","dominantBaseline","dur","dx","dy","edgeMode","elevation","enableBackground","end","exponent","externalResourcesRequired","fill","fillOpacity","fillRule","filter","filterRes","filterUnits","floodColor","floodOpacity","focusable","fontFamily","fontSize","fontSizeAdjust","fontStretch","fontStyle","fontVariant","fontWeight","format","from","fx","fy","g1","g2","glyphName","glyphOrientationHorizontal","glyphOrientationVertical","glyphRef","gradientTransform","gradientUnits","hanging","horizAdvX","horizOriginX","href","ideographic","imageRendering","in2","in","intercept","k1","k2","k3","k4","k","kernelMatrix","kernelUnitLength","kerning","keyPoints","keySplines","keyTimes","lengthAdjust","letterSpacing","lightingColor","limitingConeAngle","local","markerEnd","markerHeight","markerMid","markerStart","markerUnits","markerWidth","mask","maskContentUnits","maskUnits","mathematical","mode","numOctaves","offset","opacity","operator","order","orient","orientation","origin","overflow","overlinePosition","overlineThickness","paintOrder","panose1","pathLength","patternContentUnits","patternTransform","patternUnits","pointerEvents","pointsAtX","pointsAtY","pointsAtZ","preserveAlpha","preserveAspectRatio","primitiveUnits","r","radius","refX","refY","renderingIntent","repeatCount","repeatDur","requiredExtensions","requiredFeatures","restart","result","rotate","rx","ry","seed","shapeRendering","slope","spacing","specularConstant","specularExponent","speed","spreadMethod","startOffset","stdDeviation","stemh","stemv","stitchTiles","stopColor","stopOpacity","strikethroughPosition","strikethroughThickness","string","stroke","strokeDasharray","strokeDashoffset","strokeLinecap","strokeLinejoin","strokeMiterlimit","strokeOpacity","strokeWidth","surfaceScale","systemLanguage","tableValues","targetX","targetY","textAnchor","textDecoration","textLength","textRendering","to","transform","u1","u2","underlinePosition","underlineThickness","unicode","unicodeBidi","unicodeRange","unitsPerEm","vAlphabetic","values","vectorEffect","version","vertAdvY","vertOriginX","vertOriginY","vHanging","vIdeographic","viewTarget","visibility","vMathematical","widths","wordSpacing","writingMode","x1","x2","x","xChannelSelector","xHeight","xlinkActuate","xlinkArcrole","xlinkHref","xlinkRole","xlinkShow","xlinkTitle","xlinkType","xmlBase","xmlLang","xmlns","xmlnsXlink","xmlSpace","y1","y2","y","yChannelSelector","z","zoomAndPan","ref","key","angle"];function Mj(e){if(typeof e!="string")return!1;var t=w8;return t.includes(e)}function _j(e){return typeof e=="string"&&e.startsWith("data-")}function yr(e){var t=Object.entries(e).filter(n=>{var[r]=n;return Mj(r)||_j(r)});return Object.fromEntries(t)}function Ys(e){if(e==null)return null;if(b.isValidElement(e)&&typeof e.props=="object"&&e.props!==null){var t=e.props;return yr(t)}return typeof e=="object"&&!Array.isArray(e)?yr(e):null}function fn(e){var t=Object.entries(e).filter(n=>{var[r]=n;return Mj(r)||_j(r)||A0(r)});return Object.fromEntries(t)}function S8(e){return e==null?null:b.isValidElement(e)?fn(e.props):typeof e=="object"&&!Array.isArray(e)?fn(e):null}var E8=["children","width","height","viewBox","className","style","title","desc"];function iv(){return iv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},iv.apply(null,arguments)}function A8(e,t){if(e==null)return{};var n,r,o=O8(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function O8(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var Pj=b.forwardRef((e,t)=>{var{children:n,width:r,height:o,viewBox:l,className:u,style:f,title:d,desc:p}=e,h=A8(e,E8),g=l||{width:r,height:o,x:0,y:0},y=tt("recharts-surface",u);return b.createElement("svg",iv({},fn(h),{className:y,width:r,height:o,style:f,viewBox:"".concat(g.x," ").concat(g.y," ").concat(g.width," ").concat(g.height),ref:t}),b.createElement("title",null,d),b.createElement("desc",null,p),n)}),j8=["children","className"];function ov(){return ov=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},ov.apply(null,arguments)}function T8(e,t){if(e==null)return{};var n,r,o=C8(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function C8(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var br=b.forwardRef((e,t)=>{var{children:n,className:r}=e,o=T8(e,j8),l=tt("recharts-layer",r);return b.createElement("g",ov({className:l},fn(o),{ref:t}),n)}),k8=b.createContext(null);function ot(e){return function(){return e}}const Dj=Math.cos,cf=Math.sin,Sr=Math.sqrt,ff=Math.PI,id=2*ff,lv=Math.PI,sv=2*lv,ji=1e-6,M8=sv-ji;function zj(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function _8(e){let t=Math.floor(e);if(!(t>=0))throw new Error(`invalid digits: ${e}`);if(t>15)return zj;const n=10**t;return function(r){this._+=r[0];for(let o=1,l=r.length;o<l;++o)this._+=Math.round(arguments[o]*n)/n+r[o]}}class P8{constructor(t){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=t==null?zj:_8(t)}moveTo(t,n){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(t,n){this._append`L${this._x1=+t},${this._y1=+n}`}quadraticCurveTo(t,n,r,o){this._append`Q${+t},${+n},${this._x1=+r},${this._y1=+o}`}bezierCurveTo(t,n,r,o,l,u){this._append`C${+t},${+n},${+r},${+o},${this._x1=+l},${this._y1=+u}`}arcTo(t,n,r,o,l){if(t=+t,n=+n,r=+r,o=+o,l=+l,l<0)throw new Error(`negative radius: ${l}`);let u=this._x1,f=this._y1,d=r-t,p=o-n,h=u-t,g=f-n,y=h*h+g*g;if(this._x1===null)this._append`M${this._x1=t},${this._y1=n}`;else if(y>ji)if(!(Math.abs(g*d-p*h)>ji)||!l)this._append`L${this._x1=t},${this._y1=n}`;else{let w=r-u,E=o-f,S=d*d+p*p,A=w*w+E*E,T=Math.sqrt(S),M=Math.sqrt(y),k=l*Math.tan((lv-Math.acos((S+y-A)/(2*T*M)))/2),P=k/M,_=k/T;Math.abs(P-1)>ji&&this._append`L${t+P*h},${n+P*g}`,this._append`A${l},${l},0,0,${+(g*w>h*E)},${this._x1=t+_*d},${this._y1=n+_*p}`}}arc(t,n,r,o,l,u){if(t=+t,n=+n,r=+r,u=!!u,r<0)throw new Error(`negative radius: ${r}`);let f=r*Math.cos(o),d=r*Math.sin(o),p=t+f,h=n+d,g=1^u,y=u?o-l:l-o;this._x1===null?this._append`M${p},${h}`:(Math.abs(this._x1-p)>ji||Math.abs(this._y1-h)>ji)&&this._append`L${p},${h}`,r&&(y<0&&(y=y%sv+sv),y>M8?this._append`A${r},${r},0,1,${g},${t-f},${n-d}A${r},${r},0,1,${g},${this._x1=p},${this._y1=h}`:y>ji&&this._append`A${r},${r},0,${+(y>=lv)},${g},${this._x1=t+r*Math.cos(l)},${this._y1=n+r*Math.sin(l)}`)}rect(t,n,r,o){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${r=+r}v${+o}h${-r}Z`}toString(){return this._}}function O0(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{const r=Math.floor(n);if(!(r>=0))throw new RangeError(`invalid digits: ${n}`);t=r}return e},()=>new P8(t)}function j0(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Rj(e){this._context=e}Rj.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:this._context.lineTo(e,t);break}}};function od(e){return new Rj(e)}function Nj(e){return e[0]}function $j(e){return e[1]}function Lj(e,t){var n=ot(!0),r=null,o=od,l=null,u=O0(f);e=typeof e=="function"?e:e===void 0?Nj:ot(e),t=typeof t=="function"?t:t===void 0?$j:ot(t);function f(d){var p,h=(d=j0(d)).length,g,y=!1,w;for(r==null&&(l=o(w=u())),p=0;p<=h;++p)!(p<h&&n(g=d[p],p,d))===y&&((y=!y)?l.lineStart():l.lineEnd()),y&&l.point(+e(g,p,d),+t(g,p,d));if(w)return l=null,w+""||null}return f.x=function(d){return arguments.length?(e=typeof d=="function"?d:ot(+d),f):e},f.y=function(d){return arguments.length?(t=typeof d=="function"?d:ot(+d),f):t},f.defined=function(d){return arguments.length?(n=typeof d=="function"?d:ot(!!d),f):n},f.curve=function(d){return arguments.length?(o=d,r!=null&&(l=o(r)),f):o},f.context=function(d){return arguments.length?(d==null?r=l=null:l=o(r=d),f):r},f}function Cc(e,t,n){var r=null,o=ot(!0),l=null,u=od,f=null,d=O0(p);e=typeof e=="function"?e:e===void 0?Nj:ot(+e),t=typeof t=="function"?t:ot(t===void 0?0:+t),n=typeof n=="function"?n:n===void 0?$j:ot(+n);function p(g){var y,w,E,S=(g=j0(g)).length,A,T=!1,M,k=new Array(S),P=new Array(S);for(l==null&&(f=u(M=d())),y=0;y<=S;++y){if(!(y<S&&o(A=g[y],y,g))===T)if(T=!T)w=y,f.areaStart(),f.lineStart();else{for(f.lineEnd(),f.lineStart(),E=y-1;E>=w;--E)f.point(k[E],P[E]);f.lineEnd(),f.areaEnd()}T&&(k[y]=+e(A,y,g),P[y]=+t(A,y,g),f.point(r?+r(A,y,g):k[y],n?+n(A,y,g):P[y]))}if(M)return f=null,M+""||null}function h(){return Lj().defined(o).curve(u).context(l)}return p.x=function(g){return arguments.length?(e=typeof g=="function"?g:ot(+g),r=null,p):e},p.x0=function(g){return arguments.length?(e=typeof g=="function"?g:ot(+g),p):e},p.x1=function(g){return arguments.length?(r=g==null?null:typeof g=="function"?g:ot(+g),p):r},p.y=function(g){return arguments.length?(t=typeof g=="function"?g:ot(+g),n=null,p):t},p.y0=function(g){return arguments.length?(t=typeof g=="function"?g:ot(+g),p):t},p.y1=function(g){return arguments.length?(n=g==null?null:typeof g=="function"?g:ot(+g),p):n},p.lineX0=p.lineY0=function(){return h().x(e).y(t)},p.lineY1=function(){return h().x(e).y(n)},p.lineX1=function(){return h().x(r).y(t)},p.defined=function(g){return arguments.length?(o=typeof g=="function"?g:ot(!!g),p):o},p.curve=function(g){return arguments.length?(u=g,l!=null&&(f=u(l)),p):u},p.context=function(g){return arguments.length?(g==null?l=f=null:f=u(l=g),p):l},p}class Bj{constructor(t,n){this._context=t,this._x=n}areaStart(){this._line=0}areaEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line}point(t,n){switch(t=+t,n=+n,this._point){case 0:{this._point=1,this._line?this._context.lineTo(t,n):this._context.moveTo(t,n);break}case 1:this._point=2;default:{this._x?this._context.bezierCurveTo(this._x0=(this._x0+t)/2,this._y0,this._x0,n,t,n):this._context.bezierCurveTo(this._x0,this._y0=(this._y0+n)/2,t,this._y0,t,n);break}}this._x0=t,this._y0=n}}function D8(e){return new Bj(e,!0)}function z8(e){return new Bj(e,!1)}const T0={draw(e,t){const n=Sr(t/ff);e.moveTo(n,0),e.arc(0,0,n,0,id)}},R8={draw(e,t){const n=Sr(t/5)/2;e.moveTo(-3*n,-n),e.lineTo(-n,-n),e.lineTo(-n,-3*n),e.lineTo(n,-3*n),e.lineTo(n,-n),e.lineTo(3*n,-n),e.lineTo(3*n,n),e.lineTo(n,n),e.lineTo(n,3*n),e.lineTo(-n,3*n),e.lineTo(-n,n),e.lineTo(-3*n,n),e.closePath()}},Uj=Sr(1/3),N8=Uj*2,$8={draw(e,t){const n=Sr(t/N8),r=n*Uj;e.moveTo(0,-n),e.lineTo(r,0),e.lineTo(0,n),e.lineTo(-r,0),e.closePath()}},L8={draw(e,t){const n=Sr(t),r=-n/2;e.rect(r,r,n,n)}},B8=.8908130915292852,Ij=cf(ff/10)/cf(7*ff/10),U8=cf(id/10)*Ij,I8=-Dj(id/10)*Ij,q8={draw(e,t){const n=Sr(t*B8),r=U8*n,o=I8*n;e.moveTo(0,-n),e.lineTo(r,o);for(let l=1;l<5;++l){const u=id*l/5,f=Dj(u),d=cf(u);e.lineTo(d*n,-f*n),e.lineTo(f*r-d*o,d*r+f*o)}e.closePath()}},mm=Sr(3),H8={draw(e,t){const n=-Sr(t/(mm*3));e.moveTo(0,n*2),e.lineTo(-mm*n,-n),e.lineTo(mm*n,-n),e.closePath()}},Qn=-.5,Jn=Sr(3)/2,uv=1/Sr(12),Y8=(uv/2+1)*3,K8={draw(e,t){const n=Sr(t/Y8),r=n/2,o=n*uv,l=r,u=n*uv+n,f=-l,d=u;e.moveTo(r,o),e.lineTo(l,u),e.lineTo(f,d),e.lineTo(Qn*r-Jn*o,Jn*r+Qn*o),e.lineTo(Qn*l-Jn*u,Jn*l+Qn*u),e.lineTo(Qn*f-Jn*d,Jn*f+Qn*d),e.lineTo(Qn*r+Jn*o,Qn*o-Jn*r),e.lineTo(Qn*l+Jn*u,Qn*u-Jn*l),e.lineTo(Qn*f+Jn*d,Qn*d-Jn*f),e.closePath()}};function G8(e,t){let n=null,r=O0(o);e=typeof e=="function"?e:ot(e||T0),t=typeof t=="function"?t:ot(t===void 0?64:+t);function o(){let l;if(n||(n=l=r()),e.apply(this,arguments).draw(n,+t.apply(this,arguments)),l)return n=null,l+""||null}return o.type=function(l){return arguments.length?(e=typeof l=="function"?l:ot(l),o):e},o.size=function(l){return arguments.length?(t=typeof l=="function"?l:ot(+l),o):t},o.context=function(l){return arguments.length?(n=l??null,o):n},o}function df(){}function pf(e,t,n){e._context.bezierCurveTo((2*e._x0+e._x1)/3,(2*e._y0+e._y1)/3,(e._x0+2*e._x1)/3,(e._y0+2*e._y1)/3,(e._x0+4*e._x1+t)/6,(e._y0+4*e._y1+n)/6)}function qj(e){this._context=e}qj.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:pf(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:pf(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function X8(e){return new qj(e)}function Hj(e){this._context=e}Hj.prototype={areaStart:df,areaEnd:df,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._y0=this._y1=this._y2=this._y3=this._y4=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x2,this._y2),this._context.closePath();break}case 2:{this._context.moveTo((this._x2+2*this._x3)/3,(this._y2+2*this._y3)/3),this._context.lineTo((this._x3+2*this._x2)/3,(this._y3+2*this._y2)/3),this._context.closePath();break}case 3:{this.point(this._x2,this._y2),this.point(this._x3,this._y3),this.point(this._x4,this._y4);break}}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x2=e,this._y2=t;break;case 1:this._point=2,this._x3=e,this._y3=t;break;case 2:this._point=3,this._x4=e,this._y4=t,this._context.moveTo((this._x0+4*this._x1+e)/6,(this._y0+4*this._y1+t)/6);break;default:pf(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function V8(e){return new Hj(e)}function Yj(e){this._context=e}Yj.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3;var n=(this._x0+4*this._x1+e)/6,r=(this._y0+4*this._y1+t)/6;this._line?this._context.lineTo(n,r):this._context.moveTo(n,r);break;case 3:this._point=4;default:pf(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function F8(e){return new Yj(e)}function Kj(e){this._context=e}Kj.prototype={areaStart:df,areaEnd:df,lineStart:function(){this._point=0},lineEnd:function(){this._point&&this._context.closePath()},point:function(e,t){e=+e,t=+t,this._point?this._context.lineTo(e,t):(this._point=1,this._context.moveTo(e,t))}};function W8(e){return new Kj(e)}function gS(e){return e<0?-1:1}function vS(e,t,n){var r=e._x1-e._x0,o=t-e._x1,l=(e._y1-e._y0)/(r||o<0&&-0),u=(n-e._y1)/(o||r<0&&-0),f=(l*o+u*r)/(r+o);return(gS(l)+gS(u))*Math.min(Math.abs(l),Math.abs(u),.5*Math.abs(f))||0}function yS(e,t){var n=e._x1-e._x0;return n?(3*(e._y1-e._y0)/n-t)/2:t}function gm(e,t,n){var r=e._x0,o=e._y0,l=e._x1,u=e._y1,f=(l-r)/3;e._context.bezierCurveTo(r+f,o+f*t,l-f,u-f*n,l,u)}function hf(e){this._context=e}hf.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:gm(this,this._t0,yS(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){var n=NaN;if(e=+e,t=+t,!(e===this._x1&&t===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,gm(this,yS(this,n=vS(this,e,t)),n);break;default:gm(this,this._t0,n=vS(this,e,t));break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t,this._t0=n}}};function Gj(e){this._context=new Xj(e)}(Gj.prototype=Object.create(hf.prototype)).point=function(e,t){hf.prototype.point.call(this,t,e)};function Xj(e){this._context=e}Xj.prototype={moveTo:function(e,t){this._context.moveTo(t,e)},closePath:function(){this._context.closePath()},lineTo:function(e,t){this._context.lineTo(t,e)},bezierCurveTo:function(e,t,n,r,o,l){this._context.bezierCurveTo(t,e,r,n,l,o)}};function Z8(e){return new hf(e)}function Q8(e){return new Gj(e)}function Vj(e){this._context=e}Vj.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=[],this._y=[]},lineEnd:function(){var e=this._x,t=this._y,n=e.length;if(n)if(this._line?this._context.lineTo(e[0],t[0]):this._context.moveTo(e[0],t[0]),n===2)this._context.lineTo(e[1],t[1]);else for(var r=bS(e),o=bS(t),l=0,u=1;u<n;++l,++u)this._context.bezierCurveTo(r[0][l],o[0][l],r[1][l],o[1][l],e[u],t[u]);(this._line||this._line!==0&&n===1)&&this._context.closePath(),this._line=1-this._line,this._x=this._y=null},point:function(e,t){this._x.push(+e),this._y.push(+t)}};function bS(e){var t,n=e.length-1,r,o=new Array(n),l=new Array(n),u=new Array(n);for(o[0]=0,l[0]=2,u[0]=e[0]+2*e[1],t=1;t<n-1;++t)o[t]=1,l[t]=4,u[t]=4*e[t]+2*e[t+1];for(o[n-1]=2,l[n-1]=7,u[n-1]=8*e[n-1]+e[n],t=1;t<n;++t)r=o[t]/l[t-1],l[t]-=r,u[t]-=r*u[t-1];for(o[n-1]=u[n-1]/l[n-1],t=n-2;t>=0;--t)o[t]=(u[t]-o[t+1])/l[t];for(l[n-1]=(e[n]+o[n-1])/2,t=0;t<n-1;++t)l[t]=2*e[t+1]-o[t+1];return[o,l]}function J8(e){return new Vj(e)}function ld(e,t){this._context=e,this._t=t}ld.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=this._y=NaN,this._point=0},lineEnd:function(){0<this._t&&this._t<1&&this._point===2&&this._context.lineTo(this._x,this._y),(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line>=0&&(this._t=1-this._t,this._line=1-this._line)},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:{if(this._t<=0)this._context.lineTo(this._x,t),this._context.lineTo(e,t);else{var n=this._x*(1-this._t)+e*this._t;this._context.lineTo(n,this._y),this._context.lineTo(n,t)}break}}this._x=e,this._y=t}};function eR(e){return new ld(e,.5)}function tR(e){return new ld(e,0)}function nR(e){return new ld(e,1)}function Go(e,t){if((u=e.length)>1)for(var n=1,r,o,l=e[t[0]],u,f=l.length;n<u;++n)for(o=l,l=e[t[n]],r=0;r<f;++r)l[r][1]+=l[r][0]=isNaN(o[r][1])?o[r][0]:o[r][1]}function cv(e){for(var t=e.length,n=new Array(t);--t>=0;)n[t]=t;return n}function rR(e,t){return e[t]}function aR(e){const t=[];return t.key=e,t}function iR(){var e=ot([]),t=cv,n=Go,r=rR;function o(l){var u=Array.from(e.apply(this,arguments),aR),f,d=u.length,p=-1,h;for(const g of l)for(f=0,++p;f<d;++f)(u[f][p]=[0,+r(g,u[f].key,p,l)]).data=g;for(f=0,h=j0(t(u));f<d;++f)u[h[f]].index=f;return n(u,h),u}return o.keys=function(l){return arguments.length?(e=typeof l=="function"?l:ot(Array.from(l)),o):e},o.value=function(l){return arguments.length?(r=typeof l=="function"?l:ot(+l),o):r},o.order=function(l){return arguments.length?(t=l==null?cv:typeof l=="function"?l:ot(Array.from(l)),o):t},o.offset=function(l){return arguments.length?(n=l??Go,o):n},o}function oR(e,t){if((r=e.length)>0){for(var n,r,o=0,l=e[0].length,u;o<l;++o){for(u=n=0;n<r;++n)u+=e[n][o][1]||0;if(u)for(n=0;n<r;++n)e[n][o][1]/=u}Go(e,t)}}function lR(e,t){if((o=e.length)>0){for(var n=0,r=e[t[0]],o,l=r.length;n<l;++n){for(var u=0,f=0;u<o;++u)f+=e[u][n][1]||0;r[n][1]+=r[n][0]=-f/2}Go(e,t)}}function sR(e,t){if(!(!((u=e.length)>0)||!((l=(o=e[t[0]]).length)>0))){for(var n=0,r=1,o,l,u;r<l;++r){for(var f=0,d=0,p=0;f<u;++f){for(var h=e[t[f]],g=h[r][1]||0,y=h[r-1][1]||0,w=(g-y)/2,E=0;E<f;++E){var S=e[t[E]],A=S[r][1]||0,T=S[r-1][1]||0;w+=A-T}d+=g,p+=w*g}o[r-1][1]+=o[r-1][0]=n,d&&(n-=p/d)}o[r-1][1]+=o[r-1][0]=n,Go(e,t)}}var vm={},ym={},xS;function uR(){return xS||(xS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==="__proto__"}e.isUnsafeProperty=t})(ym)),ym}var bm={},wS;function Fj(){return wS||(wS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){switch(typeof n){case"number":case"symbol":return!1;case"string":return n.includes(".")||n.includes("[")||n.includes("]")}}e.isDeepKey=t})(bm)),bm}var xm={},SS;function C0(){return SS||(SS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="string"||typeof n=="symbol"?n:Object.is(n?.valueOf?.(),-0)?"-0":String(n)}e.toKey=t})(xm)),xm}var wm={},Sm={},ES;function cR(){return ES||(ES=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){if(n==null)return"";if(typeof n=="string")return n;if(Array.isArray(n))return n.map(t).join(",");const r=String(n);return r==="0"&&Object.is(Number(n),-0)?"-0":r}e.toString=t})(Sm)),Sm}var AS;function k0(){return AS||(AS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=cR(),n=C0();function r(o){if(Array.isArray(o))return o.map(n.toKey);if(typeof o=="symbol")return[o];o=t.toString(o);const l=[],u=o.length;if(u===0)return l;let f=0,d="",p="",h=!1;for(o.charCodeAt(0)===46&&(l.push(""),f++);f<u;){const g=o[f];p?g==="\\"&&f+1<u?(f++,d+=o[f]):g===p?p="":d+=g:h?g==='"'||g==="'"?p=g:g==="]"?(h=!1,l.push(d),d=""):d+=g:g==="["?(h=!0,d&&(l.push(d),d="")):g==="."?d&&(l.push(d),d=""):d+=g,f++}return d&&l.push(d),l}e.toPath=r})(wm)),wm}var OS;function M0(){return OS||(OS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=uR(),n=Fj(),r=C0(),o=k0();function l(f,d,p){if(f==null)return p;switch(typeof d){case"string":{if(t.isUnsafeProperty(d))return p;const h=f[d];return h===void 0?n.isDeepKey(d)?l(f,o.toPath(d),p):p:h}case"number":case"symbol":{typeof d=="number"&&(d=r.toKey(d));const h=f[d];return h===void 0?p:h}default:{if(Array.isArray(d))return u(f,d,p);if(Object.is(d?.valueOf(),-0)?d="-0":d=String(d),t.isUnsafeProperty(d))return p;const h=f[d];return h===void 0?p:h}}}function u(f,d,p){if(d.length===0)return p;let h=f;for(let g=0;g<d.length;g++){if(h==null||t.isUnsafeProperty(d[g]))return p;h=h[d[g]]}return h===void 0?p:h}e.get=l})(vm)),vm}var Em,jS;function fR(){return jS||(jS=1,Em=M0().get),Em}var dR=fR();const Xo=ni(dR);var Sn=e=>e===0?0:e>0?1:-1,ar=e=>typeof e=="number"&&e!=+e,fa=e=>typeof e=="string"&&e.indexOf("%")===e.length-1,be=e=>(typeof e=="number"||e instanceof Number)&&!ar(e),Rr=e=>be(e)||typeof e=="string",pR=0,_s=e=>{var t=++pR;return"".concat(e||"").concat(t)},xr=function(t,n){var r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1;if(!be(t)&&typeof t!="string")return r;var l;if(fa(t)){if(n==null)return r;var u=t.indexOf("%");l=n*parseFloat(t.slice(0,u))/100}else l=+t;return ar(l)&&(l=r),o&&n!=null&&l>n&&(l=n),l},Wj=e=>{if(!Array.isArray(e))return!1;for(var t=e.length,n={},r=0;r<t;r++)if(!n[e[r]])n[e[r]]=!0;else return!0;return!1};function Tt(e,t,n){return be(e)&&be(t)?e+n*(t-e):t}function Zj(e,t,n){if(!(!e||!e.length))return e.find(r=>r&&(typeof t=="function"?t(r):Xo(r,t))===n)}var mt=e=>e===null||typeof e>"u",Ks=e=>mt(e)?e:"".concat(e.charAt(0).toUpperCase()).concat(e.slice(1)),hR=["type","size","sizeType"];function fv(){return fv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},fv.apply(null,arguments)}function TS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function CS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?TS(Object(n),!0).forEach(function(r){mR(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):TS(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function mR(e,t,n){return(t=gR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function gR(e){var t=vR(e,"string");return typeof t=="symbol"?t:t+""}function vR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function yR(e,t){if(e==null)return{};var n,r,o=bR(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function bR(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var Qj={symbolCircle:T0,symbolCross:R8,symbolDiamond:$8,symbolSquare:L8,symbolStar:q8,symbolTriangle:H8,symbolWye:K8},xR=Math.PI/180,wR=e=>{var t="symbol".concat(Ks(e));return Qj[t]||T0},SR=(e,t,n)=>{if(t==="area")return e;switch(n){case"cross":return 5*e*e/9;case"diamond":return .5*e*e/Math.sqrt(3);case"square":return e*e;case"star":{var r=18*xR;return 1.25*e*e*(Math.tan(r)-Math.tan(r*2)*Math.tan(r)**2)}case"triangle":return Math.sqrt(3)*e*e/4;case"wye":return(21-10*Math.sqrt(3))*e*e/8;default:return Math.PI*e*e/4}},ER=(e,t)=>{Qj["symbol".concat(Ks(e))]=t},Jj=e=>{var{type:t="circle",size:n=64,sizeType:r="area"}=e,o=yR(e,hR),l=CS(CS({},o),{},{type:t,size:n,sizeType:r}),u="circle";typeof t=="string"&&(u=t);var f=()=>{var y=wR(u),w=G8().type(y).size(SR(n,r,u)),E=w();if(E!==null)return E},{className:d,cx:p,cy:h}=l,g=fn(l);return p===+p&&h===+h&&n===+n?b.createElement("path",fv({},g,{className:tt("recharts-symbols",d),transform:"translate(".concat(p,", ").concat(h,")"),d:f()})):null};Jj.registerSymbol=ER;var _0=(e,t)=>{if(!e||typeof e=="function"||typeof e=="boolean")return null;var n=e;if(b.isValidElement(e)&&(n=e.props),typeof n!="object"&&typeof n!="function")return null;var r={};return Object.keys(n).forEach(o=>{A0(o)&&(r[o]=(l=>n[o](n,l)))}),r},AR=(e,t,n)=>r=>(e(t,n,r),null),P0=(e,t,n)=>{if(e===null||typeof e!="object"&&typeof e!="function")return null;var r=null;return Object.keys(e).forEach(o=>{var l=e[o];A0(o)&&typeof l=="function"&&(r||(r={}),r[o]=AR(l,t,n))}),r},Am={},Om={},kS;function OR(){return kS||(kS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,r){const o=new Map;for(let l=0;l<n.length;l++){const u=n[l],f=r(u);o.has(f)||o.set(f,u)}return Array.from(o.values())}e.uniqBy=t})(Om)),Om}var jm={},MS;function eT(){return MS||(MS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n}e.identity=t})(jm)),jm}var Tm={},Cm={},km={},_S;function jR(){return _S||(_S=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Number.isSafeInteger(n)&&n>=0}e.isLength=t})(km)),km}var PS;function D0(){return PS||(PS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=jR();function n(r){return r!=null&&typeof r!="function"&&t.isLength(r.length)}e.isArrayLike=n})(Cm)),Cm}var Mm={},DS;function TR(){return DS||(DS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="object"&&n!==null}e.isObjectLike=t})(Mm)),Mm}var zS;function CR(){return zS||(zS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=D0(),n=TR();function r(o){return n.isObjectLike(o)&&t.isArrayLike(o)}e.isArrayLikeObject=r})(Tm)),Tm}var _m={},Pm={},RS;function kR(){return RS||(RS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=M0();function n(r){return function(o){return t.get(o,r)}}e.property=n})(Pm)),Pm}var Dm={},zm={},Rm={},Nm={},NS;function tT(){return NS||(NS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n!==null&&(typeof n=="object"||typeof n=="function")}e.isObject=t})(Nm)),Nm}var $m={},$S;function nT(){return $S||($S=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null||typeof n!="object"&&typeof n!="function"}e.isPrimitive=t})($m)),$m}var Lm={},LS;function rT(){return LS||(LS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,r){return n===r||Number.isNaN(n)&&Number.isNaN(r)}e.eq=t})(Lm)),Lm}var BS;function MR(){return BS||(BS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=z0(),n=tT(),r=nT(),o=rT();function l(g,y,w){return typeof w!="function"?t.isMatch(g,y):u(g,y,function E(S,A,T,M,k,P){const _=w(S,A,T,M,k,P);return _!==void 0?!!_:u(S,A,E,P)},new Map)}function u(g,y,w,E){if(y===g)return!0;switch(typeof y){case"object":return f(g,y,w,E);case"function":return Object.keys(y).length>0?u(g,{...y},w,E):o.eq(g,y);default:return n.isObject(g)?typeof y=="string"?y==="":!0:o.eq(g,y)}}function f(g,y,w,E){if(y==null)return!0;if(Array.isArray(y))return p(g,y,w,E);if(y instanceof Map)return d(g,y,w,E);if(y instanceof Set)return h(g,y,w,E);const S=Object.keys(y);if(g==null)return S.length===0;if(S.length===0)return!0;if(E&&E.has(y))return E.get(y)===g;E&&E.set(y,g);try{for(let A=0;A<S.length;A++){const T=S[A];if(!r.isPrimitive(g)&&!(T in g)||y[T]===void 0&&g[T]!==void 0||y[T]===null&&g[T]!==null||!w(g[T],y[T],T,g,y,E))return!1}return!0}finally{E&&E.delete(y)}}function d(g,y,w,E){if(y.size===0)return!0;if(!(g instanceof Map))return!1;for(const[S,A]of y.entries()){const T=g.get(S);if(w(T,A,S,g,y,E)===!1)return!1}return!0}function p(g,y,w,E){if(y.length===0)return!0;if(!Array.isArray(g))return!1;const S=new Set;for(let A=0;A<y.length;A++){const T=y[A];let M=!1;for(let k=0;k<g.length;k++){if(S.has(k))continue;const P=g[k];let _=!1;if(w(P,T,A,g,y,E)&&(_=!0),_){S.add(k),M=!0;break}}if(!M)return!1}return!0}function h(g,y,w,E){return y.size===0?!0:g instanceof Set?p([...g],[...y],w,E):!1}e.isMatchWith=l,e.isSetMatch=h})(Rm)),Rm}var US;function z0(){return US||(US=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=MR();function n(r,o){return t.isMatchWith(r,o,()=>{})}e.isMatch=n})(zm)),zm}var Bm={},Um={},Im={},IS;function _R(){return IS||(IS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Object.getOwnPropertySymbols(n).filter(r=>Object.prototype.propertyIsEnumerable.call(n,r))}e.getSymbols=t})(Im)),Im}var qm={},qS;function aT(){return qS||(qS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null?n===void 0?"[object Undefined]":"[object Null]":Object.prototype.toString.call(n)}e.getTag=t})(qm)),qm}var Hm={},HS;function iT(){return HS||(HS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t="[object RegExp]",n="[object String]",r="[object Number]",o="[object Boolean]",l="[object Arguments]",u="[object Symbol]",f="[object Date]",d="[object Map]",p="[object Set]",h="[object Array]",g="[object Function]",y="[object ArrayBuffer]",w="[object Object]",E="[object Error]",S="[object DataView]",A="[object Uint8Array]",T="[object Uint8ClampedArray]",M="[object Uint16Array]",k="[object Uint32Array]",P="[object BigUint64Array]",_="[object Int8Array]",z="[object Int16Array]",R="[object Int32Array]",q="[object BigInt64Array]",J="[object Float32Array]",re="[object Float64Array]";e.argumentsTag=l,e.arrayBufferTag=y,e.arrayTag=h,e.bigInt64ArrayTag=q,e.bigUint64ArrayTag=P,e.booleanTag=o,e.dataViewTag=S,e.dateTag=f,e.errorTag=E,e.float32ArrayTag=J,e.float64ArrayTag=re,e.functionTag=g,e.int16ArrayTag=z,e.int32ArrayTag=R,e.int8ArrayTag=_,e.mapTag=d,e.numberTag=r,e.objectTag=w,e.regexpTag=t,e.setTag=p,e.stringTag=n,e.symbolTag=u,e.uint16ArrayTag=M,e.uint32ArrayTag=k,e.uint8ArrayTag=A,e.uint8ClampedArrayTag=T})(Hm)),Hm}var Ym={},YS;function PR(){return YS||(YS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}e.isTypedArray=t})(Ym)),Ym}var KS;function oT(){return KS||(KS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=_R(),n=aT(),r=iT(),o=nT(),l=PR();function u(h,g){return f(h,void 0,h,new Map,g)}function f(h,g,y,w=new Map,E=void 0){const S=E?.(h,g,y,w);if(S!==void 0)return S;if(o.isPrimitive(h))return h;if(w.has(h))return w.get(h);if(Array.isArray(h)){const A=new Array(h.length);w.set(h,A);for(let T=0;T<h.length;T++)A[T]=f(h[T],T,y,w,E);return Object.hasOwn(h,"index")&&(A.index=h.index),Object.hasOwn(h,"input")&&(A.input=h.input),A}if(h instanceof Date)return new Date(h.getTime());if(h instanceof RegExp){const A=new RegExp(h.source,h.flags);return A.lastIndex=h.lastIndex,A}if(h instanceof Map){const A=new Map;w.set(h,A);for(const[T,M]of h)A.set(T,f(M,T,y,w,E));return A}if(h instanceof Set){const A=new Set;w.set(h,A);for(const T of h)A.add(f(T,void 0,y,w,E));return A}if(typeof Buffer<"u"&&Buffer.isBuffer(h))return h.subarray();if(l.isTypedArray(h)){const A=new(Object.getPrototypeOf(h)).constructor(h.length);w.set(h,A);for(let T=0;T<h.length;T++)A[T]=f(h[T],T,y,w,E);return A}if(h instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&h instanceof SharedArrayBuffer)return h.slice(0);if(h instanceof DataView){const A=new DataView(h.buffer.slice(0),h.byteOffset,h.byteLength);return w.set(h,A),d(A,h,y,w,E),A}if(typeof File<"u"&&h instanceof File){const A=new File([h],h.name,{type:h.type});return w.set(h,A),d(A,h,y,w,E),A}if(typeof Blob<"u"&&h instanceof Blob){const A=new Blob([h],{type:h.type});return w.set(h,A),d(A,h,y,w,E),A}if(h instanceof Error){const A=new h.constructor;return w.set(h,A),A.message=h.message,A.name=h.name,A.stack=h.stack,A.cause=h.cause,d(A,h,y,w,E),A}if(h instanceof Boolean){const A=new Boolean(h.valueOf());return w.set(h,A),d(A,h,y,w,E),A}if(h instanceof Number){const A=new Number(h.valueOf());return w.set(h,A),d(A,h,y,w,E),A}if(h instanceof String){const A=new String(h.valueOf());return w.set(h,A),d(A,h,y,w,E),A}if(typeof h=="object"&&p(h)){const A=Object.create(Object.getPrototypeOf(h));return w.set(h,A),d(A,h,y,w,E),A}return h}function d(h,g,y=h,w,E){const S=[...Object.keys(g),...t.getSymbols(g)];for(let A=0;A<S.length;A++){const T=S[A],M=Object.getOwnPropertyDescriptor(h,T);(M==null||M.writable)&&(h[T]=f(g[T],T,y,w,E))}}function p(h){switch(n.getTag(h)){case r.argumentsTag:case r.arrayTag:case r.arrayBufferTag:case r.dataViewTag:case r.booleanTag:case r.dateTag:case r.float32ArrayTag:case r.float64ArrayTag:case r.int8ArrayTag:case r.int16ArrayTag:case r.int32ArrayTag:case r.mapTag:case r.numberTag:case r.objectTag:case r.regexpTag:case r.setTag:case r.stringTag:case r.symbolTag:case r.uint8ArrayTag:case r.uint8ClampedArrayTag:case r.uint16ArrayTag:case r.uint32ArrayTag:return!0;default:return!1}}e.cloneDeepWith=u,e.cloneDeepWithImpl=f,e.copyProperties=d})(Um)),Um}var GS;function DR(){return GS||(GS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=oT();function n(r){return t.cloneDeepWithImpl(r,void 0,r,new Map,void 0)}e.cloneDeep=n})(Bm)),Bm}var XS;function zR(){return XS||(XS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=z0(),n=DR();function r(o){return o=n.cloneDeep(o),l=>t.isMatch(l,o)}e.matches=r})(Dm)),Dm}var Km={},Gm={},Xm={},VS;function RR(){return VS||(VS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=oT(),n=iT();function r(o,l){return t.cloneDeepWith(o,(u,f,d,p)=>{const h=l?.(u,f,d,p);if(h!==void 0)return h;if(typeof o=="object")switch(Object.prototype.toString.call(o)){case n.numberTag:case n.stringTag:case n.booleanTag:{const g=new o.constructor(o?.valueOf());return t.copyProperties(g,o),g}case n.argumentsTag:{const g={};return t.copyProperties(g,o),g.length=o.length,g[Symbol.iterator]=o[Symbol.iterator],g}default:return}})}e.cloneDeepWith=r})(Xm)),Xm}var FS;function NR(){return FS||(FS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=RR();function n(r){return t.cloneDeepWith(r)}e.cloneDeep=n})(Gm)),Gm}var Vm={},Fm={},WS;function lT(){return WS||(WS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=/^(?:0|[1-9]\d*)$/;function n(r,o=Number.MAX_SAFE_INTEGER){switch(typeof r){case"number":return Number.isInteger(r)&&r>=0&&r<o;case"symbol":return!1;case"string":return t.test(r)}}e.isIndex=n})(Fm)),Fm}var Wm={},ZS;function $R(){return ZS||(ZS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=aT();function n(r){return r!==null&&typeof r=="object"&&t.getTag(r)==="[object Arguments]"}e.isArguments=n})(Wm)),Wm}var QS;function LR(){return QS||(QS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Fj(),n=lT(),r=$R(),o=k0();function l(u,f){let d;if(Array.isArray(f)?d=f:typeof f=="string"&&t.isDeepKey(f)&&u?.[f]==null?d=o.toPath(f):d=[f],d.length===0)return!1;let p=u;for(let h=0;h<d.length;h++){const g=d[h];if((p==null||!Object.hasOwn(p,g))&&!((Array.isArray(p)||r.isArguments(p))&&n.isIndex(g)&&g<p.length))return!1;p=p[g]}return!0}e.has=l})(Vm)),Vm}var JS;function BR(){return JS||(JS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=z0(),n=C0(),r=NR(),o=M0(),l=LR();function u(f,d){switch(typeof f){case"object":{Object.is(f?.valueOf(),-0)&&(f="-0");break}case"number":{f=n.toKey(f);break}}return d=r.cloneDeep(d),function(p){const h=o.get(p,f);return h===void 0?l.has(p,f):d===void 0?h===void 0:t.isMatch(h,d)}}e.matchesProperty=u})(Km)),Km}var e2;function UR(){return e2||(e2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=eT(),n=kR(),r=zR(),o=BR();function l(u){if(u==null)return t.identity;switch(typeof u){case"function":return u;case"object":return Array.isArray(u)&&u.length===2?o.matchesProperty(u[0],u[1]):r.matches(u);case"string":case"symbol":case"number":return n.property(u)}}e.iteratee=l})(_m)),_m}var t2;function IR(){return t2||(t2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=OR(),n=eT(),r=CR(),o=UR();function l(u,f=n.identity){return r.isArrayLikeObject(u)?t.uniqBy(Array.from(u),o.iteratee(f)):[]}e.uniqBy=l})(Am)),Am}var Zm,n2;function qR(){return n2||(n2=1,Zm=IR().uniqBy),Zm}var HR=qR();const r2=ni(HR);function YR(e,t,n){return t===!0?r2(e,n):typeof t=="function"?r2(e,t):e}var Qm={exports:{}},Jm={},eg={exports:{}},tg={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var a2;function KR(){if(a2)return tg;a2=1;var e=Qf();function t(g,y){return g===y&&(g!==0||1/g===1/y)||g!==g&&y!==y}var n=typeof Object.is=="function"?Object.is:t,r=e.useState,o=e.useEffect,l=e.useLayoutEffect,u=e.useDebugValue;function f(g,y){var w=y(),E=r({inst:{value:w,getSnapshot:y}}),S=E[0].inst,A=E[1];return l(function(){S.value=w,S.getSnapshot=y,d(S)&&A({inst:S})},[g,w,y]),o(function(){return d(S)&&A({inst:S}),g(function(){d(S)&&A({inst:S})})},[g]),u(w),w}function d(g){var y=g.getSnapshot;g=g.value;try{var w=y();return!n(g,w)}catch{return!0}}function p(g,y){return y()}var h=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?p:f;return tg.useSyncExternalStore=e.useSyncExternalStore!==void 0?e.useSyncExternalStore:h,tg}var i2;function GR(){return i2||(i2=1,eg.exports=KR()),eg.exports}/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var o2;function XR(){if(o2)return Jm;o2=1;var e=Qf(),t=GR();function n(p,h){return p===h&&(p!==0||1/p===1/h)||p!==p&&h!==h}var r=typeof Object.is=="function"?Object.is:n,o=t.useSyncExternalStore,l=e.useRef,u=e.useEffect,f=e.useMemo,d=e.useDebugValue;return Jm.useSyncExternalStoreWithSelector=function(p,h,g,y,w){var E=l(null);if(E.current===null){var S={hasValue:!1,value:null};E.current=S}else S=E.current;E=f(function(){function T(z){if(!M){if(M=!0,k=z,z=y(z),w!==void 0&&S.hasValue){var R=S.value;if(w(R,z))return P=R}return P=z}if(R=P,r(k,z))return R;var q=y(z);return w!==void 0&&w(R,q)?(k=z,R):(k=z,P=q)}var M=!1,k,P,_=g===void 0?null:g;return[function(){return T(h())},_===null?void 0:function(){return T(_())}]},[h,g,y,w]);var A=o(p,E[0],E[1]);return u(function(){S.hasValue=!0,S.value=A},[A]),d(A),A},Jm}var l2;function VR(){return l2||(l2=1,Qm.exports=XR()),Qm.exports}var FR=VR(),R0=b.createContext(null),WR=e=>e,Dt=()=>{var e=b.useContext(R0);return e?e.store.dispatch:WR},af=()=>{},ZR=()=>af,QR=(e,t)=>e===t;function ye(e){var t=b.useContext(R0);return FR.useSyncExternalStoreWithSelector(t?t.subscription.addNestedSub:ZR,t?t.store.getState:af,t?t.store.getState:af,t?e:af,QR)}function JR(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function eN(e,t=`expected an object, instead received ${typeof e}`){if(typeof e!="object")throw new TypeError(t)}function tN(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){const n=e.map(r=>typeof r=="function"?`function ${r.name||"unnamed"}()`:typeof r).join(", ");throw new TypeError(`${t}[${n}]`)}}var s2=e=>Array.isArray(e)?e:[e];function nN(e){const t=Array.isArray(e[0])?e[0]:e;return tN(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function rN(e,t){const n=[],{length:r}=e;for(let o=0;o<r;o++)n.push(e[o].apply(null,t));return n}var aN=class{constructor(e){this.value=e}deref(){return this.value}},iN=typeof WeakRef<"u"?WeakRef:aN,oN=0,u2=1;function kc(){return{s:oN,v:void 0,o:null,p:null}}function sT(e,t={}){let n=kc();const{resultEqualityCheck:r}=t;let o,l=0;function u(){let f=n;const{length:d}=arguments;for(let g=0,y=d;g<y;g++){const w=arguments[g];if(typeof w=="function"||typeof w=="object"&&w!==null){let E=f.o;E===null&&(f.o=E=new WeakMap);const S=E.get(w);S===void 0?(f=kc(),E.set(w,f)):f=S}else{let E=f.p;E===null&&(f.p=E=new Map);const S=E.get(w);S===void 0?(f=kc(),E.set(w,f)):f=S}}const p=f;let h;if(f.s===u2)h=f.v;else if(h=e.apply(null,arguments),l++,r){const g=o?.deref?.()??o;g!=null&&r(g,h)&&(h=g,l!==0&&l--),o=typeof h=="object"&&h!==null||typeof h=="function"?new iN(h):h}return p.s=u2,p.v=h,h}return u.clearCache=()=>{n=kc(),u.resetResultsCount()},u.resultsCount=()=>l,u.resetResultsCount=()=>{l=0},u}function lN(e,...t){const n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,r=(...o)=>{let l=0,u=0,f,d={},p=o.pop();typeof p=="object"&&(d=p,p=o.pop()),JR(p,`createSelector expects an output function after the inputs, but received: [${typeof p}]`);const h={...n,...d},{memoize:g,memoizeOptions:y=[],argsMemoize:w=sT,argsMemoizeOptions:E=[]}=h,S=s2(y),A=s2(E),T=nN(o),M=g(function(){return l++,p.apply(null,arguments)},...S),k=w(function(){u++;const _=rN(T,arguments);return f=M.apply(null,_),f},...A);return Object.assign(k,{resultFunc:p,memoizedResultFunc:M,dependencies:T,dependencyRecomputations:()=>u,resetDependencyRecomputations:()=>{u=0},lastResult:()=>f,recomputations:()=>l,resetRecomputations:()=>{l=0},memoize:g,argsMemoize:w})};return Object.assign(r,{withTypes:()=>r}),r}var Y=lN(sT),sN=Object.assign((e,t=Y)=>{eN(e,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`);const n=Object.keys(e),r=n.map(l=>e[l]);return t(r,(...l)=>l.reduce((u,f,d)=>(u[n[d]]=f,u),{}))},{withTypes:()=>sN}),ng={},rg={},ag={},c2;function uN(){return c2||(c2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(r){return typeof r=="symbol"?1:r===null?2:r===void 0?3:r!==r?4:0}const n=(r,o,l)=>{if(r!==o){const u=t(r),f=t(o);if(u===f&&u===0){if(r<o)return l==="desc"?1:-1;if(r>o)return l==="desc"?-1:1}return l==="desc"?f-u:u-f}return 0};e.compareValues=n})(ag)),ag}var ig={},og={},f2;function uT(){return f2||(f2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="symbol"||n instanceof Symbol}e.isSymbol=t})(og)),og}var d2;function cN(){return d2||(d2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=uT(),n=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,r=/^\w*$/;function o(l,u){return Array.isArray(l)?!1:typeof l=="number"||typeof l=="boolean"||l==null||t.isSymbol(l)?!0:typeof l=="string"&&(r.test(l)||!n.test(l))||u!=null&&Object.hasOwn(u,l)}e.isKey=o})(ig)),ig}var p2;function fN(){return p2||(p2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=uN(),n=cN(),r=k0();function o(l,u,f,d){if(l==null)return[];f=d?void 0:f,Array.isArray(l)||(l=Object.values(l)),Array.isArray(u)||(u=u==null?[null]:[u]),u.length===0&&(u=[null]),Array.isArray(f)||(f=f==null?[]:[f]),f=f.map(w=>String(w));const p=(w,E)=>{let S=w;for(let A=0;A<E.length&&S!=null;++A)S=S[E[A]];return S},h=(w,E)=>E==null||w==null?E:typeof w=="object"&&"key"in w?Object.hasOwn(E,w.key)?E[w.key]:p(E,w.path):typeof w=="function"?w(E):Array.isArray(w)?p(E,w):typeof E=="object"?E[w]:E,g=u.map(w=>(Array.isArray(w)&&w.length===1&&(w=w[0]),w==null||typeof w=="function"||Array.isArray(w)||n.isKey(w)?w:{key:w,path:r.toPath(w)}));return l.map(w=>({original:w,criteria:g.map(E=>h(E,w))})).slice().sort((w,E)=>{for(let S=0;S<g.length;S++){const A=t.compareValues(w.criteria[S],E.criteria[S],f[S]);if(A!==0)return A}return 0}).map(w=>w.original)}e.orderBy=o})(rg)),rg}var lg={},h2;function dN(){return h2||(h2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,r=1){const o=[],l=Math.floor(r),u=(f,d)=>{for(let p=0;p<f.length;p++){const h=f[p];Array.isArray(h)&&d<l?u(h,d+1):o.push(h)}};return u(n,0),o}e.flatten=t})(lg)),lg}var sg={},m2;function cT(){return m2||(m2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=lT(),n=D0(),r=tT(),o=rT();function l(u,f,d){return r.isObject(d)&&(typeof f=="number"&&n.isArrayLike(d)&&t.isIndex(f)&&f<d.length||typeof f=="string"&&f in d)?o.eq(d[f],u):!1}e.isIterateeCall=l})(sg)),sg}var g2;function pN(){return g2||(g2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=fN(),n=dN(),r=cT();function o(l,...u){const f=u.length;return f>1&&r.isIterateeCall(l,u[0],u[1])?u=[]:f>2&&r.isIterateeCall(u[0],u[1],u[2])&&(u=[u[0]]),t.orderBy(l,n.flatten(u),["asc"])}e.sortBy=o})(ng)),ng}var ug,v2;function hN(){return v2||(v2=1,ug=pN().sortBy),ug}var mN=hN();const sd=ni(mN);var fT=e=>e.legend.settings,gN=e=>e.legend.size,vN=e=>e.legend.payload;Y([vN,fT],(e,t)=>{var{itemSorter:n}=t,r=e.flat(1);return n?sd(r,n):r});var Mc=1;function yN(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],[t,n]=b.useState({height:0,left:0,top:0,width:0}),r=b.useCallback(o=>{if(o!=null){var l=o.getBoundingClientRect(),u={height:l.height,left:l.left,top:l.top,width:l.width};(Math.abs(u.height-t.height)>Mc||Math.abs(u.left-t.left)>Mc||Math.abs(u.top-t.top)>Mc||Math.abs(u.width-t.width)>Mc)&&n({height:u.height,left:u.left,top:u.top,width:u.width})}},[t.width,t.height,t.top,t.left,...e]);return[t,r]}function Ft(e){return`Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var bN=typeof Symbol=="function"&&Symbol.observable||"@@observable",y2=bN,cg=()=>Math.random().toString(36).substring(7).split("").join("."),xN={INIT:`@@redux/INIT${cg()}`,REPLACE:`@@redux/REPLACE${cg()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${cg()}`},mf=xN;function N0(e){if(typeof e!="object"||e===null)return!1;let t=e;for(;Object.getPrototypeOf(t)!==null;)t=Object.getPrototypeOf(t);return Object.getPrototypeOf(e)===t||Object.getPrototypeOf(e)===null}function dT(e,t,n){if(typeof e!="function")throw new Error(Ft(2));if(typeof t=="function"&&typeof n=="function"||typeof n=="function"&&typeof arguments[3]=="function")throw new Error(Ft(0));if(typeof t=="function"&&typeof n>"u"&&(n=t,t=void 0),typeof n<"u"){if(typeof n!="function")throw new Error(Ft(1));return n(dT)(e,t)}let r=e,o=t,l=new Map,u=l,f=0,d=!1;function p(){u===l&&(u=new Map,l.forEach((A,T)=>{u.set(T,A)}))}function h(){if(d)throw new Error(Ft(3));return o}function g(A){if(typeof A!="function")throw new Error(Ft(4));if(d)throw new Error(Ft(5));let T=!0;p();const M=f++;return u.set(M,A),function(){if(T){if(d)throw new Error(Ft(6));T=!1,p(),u.delete(M),l=null}}}function y(A){if(!N0(A))throw new Error(Ft(7));if(typeof A.type>"u")throw new Error(Ft(8));if(typeof A.type!="string")throw new Error(Ft(17));if(d)throw new Error(Ft(9));try{d=!0,o=r(o,A)}finally{d=!1}return(l=u).forEach(M=>{M()}),A}function w(A){if(typeof A!="function")throw new Error(Ft(10));r=A,y({type:mf.REPLACE})}function E(){const A=g;return{subscribe(T){if(typeof T!="object"||T===null)throw new Error(Ft(11));function M(){const P=T;P.next&&P.next(h())}return M(),{unsubscribe:A(M)}},[y2](){return this}}}return y({type:mf.INIT}),{dispatch:y,subscribe:g,getState:h,replaceReducer:w,[y2]:E}}function wN(e){Object.keys(e).forEach(t=>{const n=e[t];if(typeof n(void 0,{type:mf.INIT})>"u")throw new Error(Ft(12));if(typeof n(void 0,{type:mf.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(Ft(13))})}function pT(e){const t=Object.keys(e),n={};for(let l=0;l<t.length;l++){const u=t[l];typeof e[u]=="function"&&(n[u]=e[u])}const r=Object.keys(n);let o;try{wN(n)}catch(l){o=l}return function(u={},f){if(o)throw o;let d=!1;const p={};for(let h=0;h<r.length;h++){const g=r[h],y=n[g],w=u[g],E=y(w,f);if(typeof E>"u")throw f&&f.type,new Error(Ft(14));p[g]=E,d=d||E!==w}return d=d||r.length!==Object.keys(u).length,d?p:u}}function gf(...e){return e.length===0?t=>t:e.length===1?e[0]:e.reduce((t,n)=>(...r)=>t(n(...r)))}function SN(...e){return t=>(n,r)=>{const o=t(n,r);let l=()=>{throw new Error(Ft(15))};const u={getState:o.getState,dispatch:(d,...p)=>l(d,...p)},f=e.map(d=>d(u));return l=gf(...f)(o.dispatch),{...o,dispatch:l}}}function hT(e){return N0(e)&&"type"in e&&typeof e.type=="string"}var mT=Symbol.for("immer-nothing"),b2=Symbol.for("immer-draftable"),Bn=Symbol.for("immer-state");function mr(e,...t){throw new Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)}var Vo=Object.getPrototypeOf;function Ni(e){return!!e&&!!e[Bn]}function da(e){return e?gT(e)||Array.isArray(e)||!!e[b2]||!!e.constructor?.[b2]||Gs(e)||cd(e):!1}var EN=Object.prototype.constructor.toString();function gT(e){if(!e||typeof e!="object")return!1;const t=Vo(e);if(t===null)return!0;const n=Object.hasOwnProperty.call(t,"constructor")&&t.constructor;return n===Object?!0:typeof n=="function"&&Function.toString.call(n)===EN}function vf(e,t){ud(e)===0?Reflect.ownKeys(e).forEach(n=>{t(n,e[n],e)}):e.forEach((n,r)=>t(r,n,e))}function ud(e){const t=e[Bn];return t?t.type_:Array.isArray(e)?1:Gs(e)?2:cd(e)?3:0}function dv(e,t){return ud(e)===2?e.has(t):Object.prototype.hasOwnProperty.call(e,t)}function vT(e,t,n){const r=ud(e);r===2?e.set(t,n):r===3?e.add(n):e[t]=n}function AN(e,t){return e===t?e!==0||1/e===1/t:e!==e&&t!==t}function Gs(e){return e instanceof Map}function cd(e){return e instanceof Set}function Ti(e){return e.copy_||e.base_}function pv(e,t){if(Gs(e))return new Map(e);if(cd(e))return new Set(e);if(Array.isArray(e))return Array.prototype.slice.call(e);const n=gT(e);if(t===!0||t==="class_only"&&!n){const r=Object.getOwnPropertyDescriptors(e);delete r[Bn];let o=Reflect.ownKeys(r);for(let l=0;l<o.length;l++){const u=o[l],f=r[u];f.writable===!1&&(f.writable=!0,f.configurable=!0),(f.get||f.set)&&(r[u]={configurable:!0,writable:!0,enumerable:f.enumerable,value:e[u]})}return Object.create(Vo(e),r)}else{const r=Vo(e);if(r!==null&&n)return{...e};const o=Object.create(r);return Object.assign(o,e)}}function $0(e,t=!1){return fd(e)||Ni(e)||!da(e)||(ud(e)>1&&Object.defineProperties(e,{set:{value:_c},add:{value:_c},clear:{value:_c},delete:{value:_c}}),Object.freeze(e),t&&Object.values(e).forEach(n=>$0(n,!0))),e}function _c(){mr(2)}function fd(e){return Object.isFrozen(e)}var ON={};function $i(e){const t=ON[e];return t||mr(0,e),t}var Ps;function yT(){return Ps}function jN(e,t){return{drafts_:[],parent_:e,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0}}function x2(e,t){t&&($i("Patches"),e.patches_=[],e.inversePatches_=[],e.patchListener_=t)}function hv(e){mv(e),e.drafts_.forEach(TN),e.drafts_=null}function mv(e){e===Ps&&(Ps=e.parent_)}function w2(e){return Ps=jN(Ps,e)}function TN(e){const t=e[Bn];t.type_===0||t.type_===1?t.revoke_():t.revoked_=!0}function S2(e,t){t.unfinalizedDrafts_=t.drafts_.length;const n=t.drafts_[0];return e!==void 0&&e!==n?(n[Bn].modified_&&(hv(t),mr(4)),da(e)&&(e=yf(t,e),t.parent_||bf(t,e)),t.patches_&&$i("Patches").generateReplacementPatches_(n[Bn].base_,e,t.patches_,t.inversePatches_)):e=yf(t,n,[]),hv(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),e!==mT?e:void 0}function yf(e,t,n){if(fd(t))return t;const r=t[Bn];if(!r)return vf(t,(o,l)=>E2(e,r,t,o,l,n)),t;if(r.scope_!==e)return t;if(!r.modified_)return bf(e,r.base_,!0),r.base_;if(!r.finalized_){r.finalized_=!0,r.scope_.unfinalizedDrafts_--;const o=r.copy_;let l=o,u=!1;r.type_===3&&(l=new Set(o),o.clear(),u=!0),vf(l,(f,d)=>E2(e,r,o,f,d,n,u)),bf(e,o,!1),n&&e.patches_&&$i("Patches").generatePatches_(r,n,e.patches_,e.inversePatches_)}return r.copy_}function E2(e,t,n,r,o,l,u){if(Ni(o)){const f=l&&t&&t.type_!==3&&!dv(t.assigned_,r)?l.concat(r):void 0,d=yf(e,o,f);if(vT(n,r,d),Ni(d))e.canAutoFreeze_=!1;else return}else u&&n.add(o);if(da(o)&&!fd(o)){if(!e.immer_.autoFreeze_&&e.unfinalizedDrafts_<1)return;yf(e,o),(!t||!t.scope_.parent_)&&typeof r!="symbol"&&(Gs(n)?n.has(r):Object.prototype.propertyIsEnumerable.call(n,r))&&bf(e,o)}}function bf(e,t,n=!1){!e.parent_&&e.immer_.autoFreeze_&&e.canAutoFreeze_&&$0(t,n)}function CN(e,t){const n=Array.isArray(e),r={type_:n?1:0,scope_:t?t.scope_:yT(),modified_:!1,finalized_:!1,assigned_:{},parent_:t,base_:e,draft_:null,copy_:null,revoke_:null,isManual_:!1};let o=r,l=L0;n&&(o=[r],l=Ds);const{revoke:u,proxy:f}=Proxy.revocable(o,l);return r.draft_=f,r.revoke_=u,f}var L0={get(e,t){if(t===Bn)return e;const n=Ti(e);if(!dv(n,t))return kN(e,n,t);const r=n[t];return e.finalized_||!da(r)?r:r===fg(e.base_,t)?(dg(e),e.copy_[t]=vv(r,e)):r},has(e,t){return t in Ti(e)},ownKeys(e){return Reflect.ownKeys(Ti(e))},set(e,t,n){const r=bT(Ti(e),t);if(r?.set)return r.set.call(e.draft_,n),!0;if(!e.modified_){const o=fg(Ti(e),t),l=o?.[Bn];if(l&&l.base_===n)return e.copy_[t]=n,e.assigned_[t]=!1,!0;if(AN(n,o)&&(n!==void 0||dv(e.base_,t)))return!0;dg(e),gv(e)}return e.copy_[t]===n&&(n!==void 0||t in e.copy_)||Number.isNaN(n)&&Number.isNaN(e.copy_[t])||(e.copy_[t]=n,e.assigned_[t]=!0),!0},deleteProperty(e,t){return fg(e.base_,t)!==void 0||t in e.base_?(e.assigned_[t]=!1,dg(e),gv(e)):delete e.assigned_[t],e.copy_&&delete e.copy_[t],!0},getOwnPropertyDescriptor(e,t){const n=Ti(e),r=Reflect.getOwnPropertyDescriptor(n,t);return r&&{writable:!0,configurable:e.type_!==1||t!=="length",enumerable:r.enumerable,value:n[t]}},defineProperty(){mr(11)},getPrototypeOf(e){return Vo(e.base_)},setPrototypeOf(){mr(12)}},Ds={};vf(L0,(e,t)=>{Ds[e]=function(){return arguments[0]=arguments[0][0],t.apply(this,arguments)}});Ds.deleteProperty=function(e,t){return Ds.set.call(this,e,t,void 0)};Ds.set=function(e,t,n){return L0.set.call(this,e[0],t,n,e[0])};function fg(e,t){const n=e[Bn];return(n?Ti(n):e)[t]}function kN(e,t,n){const r=bT(t,n);return r?"value"in r?r.value:r.get?.call(e.draft_):void 0}function bT(e,t){if(!(t in e))return;let n=Vo(e);for(;n;){const r=Object.getOwnPropertyDescriptor(n,t);if(r)return r;n=Vo(n)}}function gv(e){e.modified_||(e.modified_=!0,e.parent_&&gv(e.parent_))}function dg(e){e.copy_||(e.copy_=pv(e.base_,e.scope_.immer_.useStrictShallowCopy_))}var MN=class{constructor(e){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.produce=(t,n,r)=>{if(typeof t=="function"&&typeof n!="function"){const l=n;n=t;const u=this;return function(d=l,...p){return u.produce(d,h=>n.call(this,h,...p))}}typeof n!="function"&&mr(6),r!==void 0&&typeof r!="function"&&mr(7);let o;if(da(t)){const l=w2(this),u=vv(t,void 0);let f=!0;try{o=n(u),f=!1}finally{f?hv(l):mv(l)}return x2(l,r),S2(o,l)}else if(!t||typeof t!="object"){if(o=n(t),o===void 0&&(o=t),o===mT&&(o=void 0),this.autoFreeze_&&$0(o,!0),r){const l=[],u=[];$i("Patches").generateReplacementPatches_(t,o,l,u),r(l,u)}return o}else mr(1,t)},this.produceWithPatches=(t,n)=>{if(typeof t=="function")return(u,...f)=>this.produceWithPatches(u,d=>t(d,...f));let r,o;return[this.produce(t,n,(u,f)=>{r=u,o=f}),r,o]},typeof e?.autoFreeze=="boolean"&&this.setAutoFreeze(e.autoFreeze),typeof e?.useStrictShallowCopy=="boolean"&&this.setUseStrictShallowCopy(e.useStrictShallowCopy)}createDraft(e){da(e)||mr(8),Ni(e)&&(e=sa(e));const t=w2(this),n=vv(e,void 0);return n[Bn].isManual_=!0,mv(t),n}finishDraft(e,t){const n=e&&e[Bn];(!n||!n.isManual_)&&mr(9);const{scope_:r}=n;return x2(r,t),S2(void 0,r)}setAutoFreeze(e){this.autoFreeze_=e}setUseStrictShallowCopy(e){this.useStrictShallowCopy_=e}applyPatches(e,t){let n;for(n=t.length-1;n>=0;n--){const o=t[n];if(o.path.length===0&&o.op==="replace"){e=o.value;break}}n>-1&&(t=t.slice(n+1));const r=$i("Patches").applyPatches_;return Ni(e)?r(e,t):this.produce(e,o=>r(o,t))}};function vv(e,t){const n=Gs(e)?$i("MapSet").proxyMap_(e,t):cd(e)?$i("MapSet").proxySet_(e,t):CN(e,t);return(t?t.scope_:yT()).drafts_.push(n),n}function sa(e){return Ni(e)||mr(10,e),xT(e)}function xT(e){if(!da(e)||fd(e))return e;const t=e[Bn];let n;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,n=pv(e,t.scope_.immer_.useStrictShallowCopy_)}else n=pv(e,!0);return vf(n,(r,o)=>{vT(n,r,xT(o))}),t&&(t.finalized_=!1),n}var _N=new MN,wT=_N.produce;function ST(e){return({dispatch:n,getState:r})=>o=>l=>typeof l=="function"?l(n,r,e):o(l)}var PN=ST(),DN=ST,zN=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?gf:gf.apply(null,arguments)};function ir(e,t){function n(...r){if(t){let o=t(...r);if(!o)throw new Error(Ln(0));return{type:e,payload:o.payload,..."meta"in o&&{meta:o.meta},..."error"in o&&{error:o.error}}}return{type:e,payload:r[0]}}return n.toString=()=>`${e}`,n.type=e,n.match=r=>hT(r)&&r.type===e,n}var ET=class Os extends Array{constructor(...t){super(...t),Object.setPrototypeOf(this,Os.prototype)}static get[Symbol.species](){return Os}concat(...t){return super.concat.apply(this,t)}prepend(...t){return t.length===1&&Array.isArray(t[0])?new Os(...t[0].concat(this)):new Os(...t.concat(this))}};function A2(e){return da(e)?wT(e,()=>{}):e}function Pc(e,t,n){return e.has(t)?e.get(t):e.set(t,n(t)).get(t)}function RN(e){return typeof e=="boolean"}var NN=()=>function(t){const{thunk:n=!0,immutableCheck:r=!0,serializableCheck:o=!0,actionCreatorCheck:l=!0}=t??{};let u=new ET;return n&&(RN(n)?u.push(PN):u.push(DN(n.extraArgument))),u},AT="RTK_autoBatch",sn=()=>e=>({payload:e,meta:{[AT]:!0}}),O2=e=>t=>{setTimeout(t,e)},OT=(e={type:"raf"})=>t=>(...n)=>{const r=t(...n);let o=!0,l=!1,u=!1;const f=new Set,d=e.type==="tick"?queueMicrotask:e.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:O2(10):e.type==="callback"?e.queueNotification:O2(e.timeout),p=()=>{u=!1,l&&(l=!1,f.forEach(h=>h()))};return Object.assign({},r,{subscribe(h){const g=()=>o&&h(),y=r.subscribe(g);return f.add(h),()=>{y(),f.delete(h)}},dispatch(h){try{return o=!h?.meta?.[AT],l=!o,l&&(u||(u=!0,d(p))),r.dispatch(h)}finally{o=!0}}})},$N=e=>function(n){const{autoBatch:r=!0}=n??{};let o=new ET(e);return r&&o.push(OT(typeof r=="object"?r:void 0)),o};function LN(e){const t=NN(),{reducer:n=void 0,middleware:r,devTools:o=!0,preloadedState:l=void 0,enhancers:u=void 0}=e||{};let f;if(typeof n=="function")f=n;else if(N0(n))f=pT(n);else throw new Error(Ln(1));let d;typeof r=="function"?d=r(t):d=t();let p=gf;o&&(p=zN({trace:!1,...typeof o=="object"&&o}));const h=SN(...d),g=$N(h);let y=typeof u=="function"?u(g):g();const w=p(...y);return dT(f,l,w)}function jT(e){const t={},n=[];let r;const o={addCase(l,u){const f=typeof l=="string"?l:l.type;if(!f)throw new Error(Ln(28));if(f in t)throw new Error(Ln(29));return t[f]=u,o},addAsyncThunk(l,u){return u.pending&&(t[l.pending.type]=u.pending),u.rejected&&(t[l.rejected.type]=u.rejected),u.fulfilled&&(t[l.fulfilled.type]=u.fulfilled),u.settled&&n.push({matcher:l.settled,reducer:u.settled}),o},addMatcher(l,u){return n.push({matcher:l,reducer:u}),o},addDefaultCase(l){return r=l,o}};return e(o),[t,n,r]}function BN(e){return typeof e=="function"}function UN(e,t){let[n,r,o]=jT(t),l;if(BN(e))l=()=>A2(e());else{const f=A2(e);l=()=>f}function u(f=l(),d){let p=[n[d.type],...r.filter(({matcher:h})=>h(d)).map(({reducer:h})=>h)];return p.filter(h=>!!h).length===0&&(p=[o]),p.reduce((h,g)=>{if(g)if(Ni(h)){const w=g(h,d);return w===void 0?h:w}else{if(da(h))return wT(h,y=>g(y,d));{const y=g(h,d);if(y===void 0){if(h===null)return h;throw Error("A case reducer on a non-draftable value must not return undefined")}return y}}return h},f)}return u.getInitialState=l,u}var IN="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",qN=(e=21)=>{let t="",n=e;for(;n--;)t+=IN[Math.random()*64|0];return t},HN=Symbol.for("rtk-slice-createasyncthunk");function YN(e,t){return`${e}/${t}`}function KN({creators:e}={}){const t=e?.asyncThunk?.[HN];return function(r){const{name:o,reducerPath:l=o}=r;if(!o)throw new Error(Ln(11));const u=(typeof r.reducers=="function"?r.reducers(XN()):r.reducers)||{},f=Object.keys(u),d={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},p={addCase(k,P){const _=typeof k=="string"?k:k.type;if(!_)throw new Error(Ln(12));if(_ in d.sliceCaseReducersByType)throw new Error(Ln(13));return d.sliceCaseReducersByType[_]=P,p},addMatcher(k,P){return d.sliceMatchers.push({matcher:k,reducer:P}),p},exposeAction(k,P){return d.actionCreators[k]=P,p},exposeCaseReducer(k,P){return d.sliceCaseReducersByName[k]=P,p}};f.forEach(k=>{const P=u[k],_={reducerName:k,type:YN(o,k),createNotation:typeof r.reducers=="function"};FN(P)?ZN(_,P,p,t):VN(_,P,p)});function h(){const[k={},P=[],_=void 0]=typeof r.extraReducers=="function"?jT(r.extraReducers):[r.extraReducers],z={...k,...d.sliceCaseReducersByType};return UN(r.initialState,R=>{for(let q in z)R.addCase(q,z[q]);for(let q of d.sliceMatchers)R.addMatcher(q.matcher,q.reducer);for(let q of P)R.addMatcher(q.matcher,q.reducer);_&&R.addDefaultCase(_)})}const g=k=>k,y=new Map,w=new WeakMap;let E;function S(k,P){return E||(E=h()),E(k,P)}function A(){return E||(E=h()),E.getInitialState()}function T(k,P=!1){function _(R){let q=R[k];return typeof q>"u"&&P&&(q=Pc(w,_,A)),q}function z(R=g){const q=Pc(y,P,()=>new WeakMap);return Pc(q,R,()=>{const J={};for(const[re,K]of Object.entries(r.selectors??{}))J[re]=GN(K,R,()=>Pc(w,R,A),P);return J})}return{reducerPath:k,getSelectors:z,get selectors(){return z(_)},selectSlice:_}}const M={name:o,reducer:S,actions:d.actionCreators,caseReducers:d.sliceCaseReducersByName,getInitialState:A,...T(l),injectInto(k,{reducerPath:P,..._}={}){const z=P??l;return k.inject({reducerPath:z,reducer:S},_),{...M,...T(z,!0)}}};return M}}function GN(e,t,n,r){function o(l,...u){let f=t(l);return typeof f>"u"&&r&&(f=n()),e(f,...u)}return o.unwrapped=e,o}var Un=KN();function XN(){function e(t,n){return{_reducerDefinitionType:"asyncThunk",payloadCreator:t,...n}}return e.withTypes=()=>e,{reducer(t){return Object.assign({[t.name](...n){return t(...n)}}[t.name],{_reducerDefinitionType:"reducer"})},preparedReducer(t,n){return{_reducerDefinitionType:"reducerWithPrepare",prepare:t,reducer:n}},asyncThunk:e}}function VN({type:e,reducerName:t,createNotation:n},r,o){let l,u;if("reducer"in r){if(n&&!WN(r))throw new Error(Ln(17));l=r.reducer,u=r.prepare}else l=r;o.addCase(e,l).exposeCaseReducer(t,l).exposeAction(t,u?ir(e,u):ir(e))}function FN(e){return e._reducerDefinitionType==="asyncThunk"}function WN(e){return e._reducerDefinitionType==="reducerWithPrepare"}function ZN({type:e,reducerName:t},n,r,o){if(!o)throw new Error(Ln(18));const{payloadCreator:l,fulfilled:u,pending:f,rejected:d,settled:p,options:h}=n,g=o(e,l,h);r.exposeAction(t,g),u&&r.addCase(g.fulfilled,u),f&&r.addCase(g.pending,f),d&&r.addCase(g.rejected,d),p&&r.addMatcher(g.settled,p),r.exposeCaseReducer(t,{fulfilled:u||Dc,pending:f||Dc,rejected:d||Dc,settled:p||Dc})}function Dc(){}var QN="task",TT="listener",CT="completed",B0="cancelled",JN=`task-${B0}`,e5=`task-${CT}`,yv=`${TT}-${B0}`,t5=`${TT}-${CT}`,dd=class{constructor(e){xn(this,"name","TaskAbortError");xn(this,"message");this.code=e,this.message=`${QN} ${B0} (reason: ${e})`}},U0=(e,t)=>{if(typeof e!="function")throw new TypeError(Ln(32))},xf=()=>{},kT=(e,t=xf)=>(e.catch(t),e),MT=(e,t)=>(e.addEventListener("abort",t,{once:!0}),()=>e.removeEventListener("abort",t)),Pi=(e,t)=>{const n=e.signal;n.aborted||("reason"in n||Object.defineProperty(n,"reason",{enumerable:!0,value:t,configurable:!0,writable:!0}),e.abort(t))},Di=e=>{if(e.aborted){const{reason:t}=e;throw new dd(t)}};function _T(e,t){let n=xf;return new Promise((r,o)=>{const l=()=>o(new dd(e.reason));if(e.aborted){l();return}n=MT(e,l),t.finally(()=>n()).then(r,o)}).finally(()=>{n=xf})}var n5=async(e,t)=>{try{return await Promise.resolve(),{status:"ok",value:await e()}}catch(n){return{status:n instanceof dd?"cancelled":"rejected",error:n}}finally{t?.()}},wf=e=>t=>kT(_T(e,t).then(n=>(Di(e),n))),PT=e=>{const t=wf(e);return n=>t(new Promise(r=>setTimeout(r,n)))},{assign:qo}=Object,j2={},I0="listenerMiddleware",r5=(e,t)=>{const n=r=>MT(e,()=>Pi(r,e.reason));return(r,o)=>{U0(r);const l=new AbortController;n(l);const u=n5(async()=>{Di(e),Di(l.signal);const f=await r({pause:wf(l.signal),delay:PT(l.signal),signal:l.signal});return Di(l.signal),f},()=>Pi(l,e5));return o?.autoJoin&&t.push(u.catch(xf)),{result:wf(e)(u),cancel(){Pi(l,JN)}}}},a5=(e,t)=>{const n=async(r,o)=>{Di(t);let l=()=>{};const f=[new Promise((d,p)=>{let h=e({predicate:r,effect:(g,y)=>{y.unsubscribe(),d([g,y.getState(),y.getOriginalState()])}});l=()=>{h(),p()}})];o!=null&&f.push(new Promise(d=>setTimeout(d,o,null)));try{const d=await _T(t,Promise.race(f));return Di(t),d}finally{l()}};return(r,o)=>kT(n(r,o))},DT=e=>{let{type:t,actionCreator:n,matcher:r,predicate:o,effect:l}=e;if(t)o=ir(t).match;else if(n)t=n.type,o=n.match;else if(r)o=r;else if(!o)throw new Error(Ln(21));return U0(l),{predicate:o,type:t,effect:l}},zT=qo(e=>{const{type:t,predicate:n,effect:r}=DT(e);return{id:qN(),effect:r,type:t,predicate:n,pending:new Set,unsubscribe:()=>{throw new Error(Ln(22))}}},{withTypes:()=>zT}),T2=(e,t)=>{const{type:n,effect:r,predicate:o}=DT(t);return Array.from(e.values()).find(l=>(typeof n=="string"?l.type===n:l.predicate===o)&&l.effect===r)},bv=e=>{e.pending.forEach(t=>{Pi(t,yv)})},i5=(e,t)=>()=>{for(const n of t.keys())bv(n);e.clear()},C2=(e,t,n)=>{try{e(t,n)}catch(r){setTimeout(()=>{throw r},0)}},RT=qo(ir(`${I0}/add`),{withTypes:()=>RT}),o5=ir(`${I0}/removeAll`),NT=qo(ir(`${I0}/remove`),{withTypes:()=>NT}),l5=(...e)=>{},Xs=(e={})=>{const t=new Map,n=new Map,r=w=>{const E=n.get(w)??0;n.set(w,E+1)},o=w=>{const E=n.get(w)??1;E===1?n.delete(w):n.set(w,E-1)},{extra:l,onError:u=l5}=e;U0(u);const f=w=>(w.unsubscribe=()=>t.delete(w.id),t.set(w.id,w),E=>{w.unsubscribe(),E?.cancelActive&&bv(w)}),d=w=>{const E=T2(t,w)??zT(w);return f(E)};qo(d,{withTypes:()=>d});const p=w=>{const E=T2(t,w);return E&&(E.unsubscribe(),w.cancelActive&&bv(E)),!!E};qo(p,{withTypes:()=>p});const h=async(w,E,S,A)=>{const T=new AbortController,M=a5(d,T.signal),k=[];try{w.pending.add(T),r(w),await Promise.resolve(w.effect(E,qo({},S,{getOriginalState:A,condition:(P,_)=>M(P,_).then(Boolean),take:M,delay:PT(T.signal),pause:wf(T.signal),extra:l,signal:T.signal,fork:r5(T.signal,k),unsubscribe:w.unsubscribe,subscribe:()=>{t.set(w.id,w)},cancelActiveListeners:()=>{w.pending.forEach((P,_,z)=>{P!==T&&(Pi(P,yv),z.delete(P))})},cancel:()=>{Pi(T,yv),w.pending.delete(T)},throwIfCancelled:()=>{Di(T.signal)}})))}catch(P){P instanceof dd||C2(u,P,{raisedBy:"effect"})}finally{await Promise.all(k),Pi(T,t5),o(w),w.pending.delete(T)}},g=i5(t,n);return{middleware:w=>E=>S=>{if(!hT(S))return E(S);if(RT.match(S))return d(S.payload);if(o5.match(S)){g();return}if(NT.match(S))return p(S.payload);let A=w.getState();const T=()=>{if(A===j2)throw new Error(Ln(23));return A};let M;try{if(M=E(S),t.size>0){const k=w.getState(),P=Array.from(t.values());for(const _ of P){let z=!1;try{z=_.predicate(S,k,A)}catch(R){z=!1,C2(u,R,{raisedBy:"predicate"})}z&&h(_,S,w,T)}}}finally{A=j2}return M},startListening:d,stopListening:p,clearListeners:g}};function Ln(e){return`Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var s5={layoutType:"horizontal",width:0,height:0,margin:{top:5,right:5,bottom:5,left:5},scale:1},$T=Un({name:"chartLayout",initialState:s5,reducers:{setLayout(e,t){e.layoutType=t.payload},setChartSize(e,t){e.width=t.payload.width,e.height=t.payload.height},setMargin(e,t){var n,r,o,l;e.margin.top=(n=t.payload.top)!==null&&n!==void 0?n:0,e.margin.right=(r=t.payload.right)!==null&&r!==void 0?r:0,e.margin.bottom=(o=t.payload.bottom)!==null&&o!==void 0?o:0,e.margin.left=(l=t.payload.left)!==null&&l!==void 0?l:0},setScale(e,t){e.scale=t.payload}}}),{setMargin:u5,setLayout:c5,setChartSize:f5,setScale:d5}=$T.actions,p5=$T.reducer;function k2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function M2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?k2(Object(n),!0).forEach(function(r){h5(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):k2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function h5(e,t,n){return(t=m5(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function m5(e){var t=g5(e,"string");return typeof t=="symbol"?t:t+""}function g5(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Sf=Math.PI/180,v5=e=>e*180/Math.PI,Zt=(e,t,n,r)=>({x:e+Math.cos(-Sf*r)*n,y:t+Math.sin(-Sf*r)*n}),y5=function(t,n){var r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{top:0,right:0,bottom:0,left:0};return Math.min(Math.abs(t-(r.left||0)-(r.right||0)),Math.abs(n-(r.top||0)-(r.bottom||0)))/2},b5=(e,t)=>{var{x:n,y:r}=e,{x:o,y:l}=t;return Math.sqrt((n-o)**2+(r-l)**2)},x5=(e,t)=>{var{x:n,y:r}=e,{cx:o,cy:l}=t,u=b5({x:n,y:r},{x:o,y:l});if(u<=0)return{radius:u,angle:0};var f=(n-o)/u,d=Math.acos(f);return r>l&&(d=2*Math.PI-d),{radius:u,angle:v5(d),angleInRadian:d}},w5=e=>{var{startAngle:t,endAngle:n}=e,r=Math.floor(t/360),o=Math.floor(n/360),l=Math.min(r,o);return{startAngle:t-l*360,endAngle:n-l*360}},S5=(e,t)=>{var{startAngle:n,endAngle:r}=t,o=Math.floor(n/360),l=Math.floor(r/360),u=Math.min(o,l);return e+u*360},E5=(e,t)=>{var{x:n,y:r}=e,{radius:o,angle:l}=x5({x:n,y:r},t),{innerRadius:u,outerRadius:f}=t;if(o<u||o>f||o===0)return null;var{startAngle:d,endAngle:p}=w5(t),h=l,g;if(d<=p){for(;h>p;)h-=360;for(;h<d;)h+=360;g=h>=d&&h<=p}else{for(;h>d;)h-=360;for(;h<p;)h+=360;g=h>=p&&h<=d}return g?M2(M2({},t),{},{radius:o,angle:S5(h,t)}):null};function LT(e,t,n){return Array.isArray(e)&&e&&t+n!==0?e.slice(t,n+1):e}function _2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function nr(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?_2(Object(n),!0).forEach(function(r){A5(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):_2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function A5(e,t,n){return(t=O5(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function O5(e){var t=j5(e,"string");return typeof t=="symbol"?t:t+""}function j5(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Ht(e,t,n){return mt(e)||mt(t)?n:Rr(t)?Xo(e,t,n):typeof t=="function"?t(e):n}var T5=(e,t,n,r,o)=>{var l,u=-1,f=(l=t?.length)!==null&&l!==void 0?l:0;if(f<=1||e==null)return 0;if(r==="angleAxis"&&o!=null&&Math.abs(Math.abs(o[1]-o[0])-360)<=1e-6)for(var d=0;d<f;d++){var p=d>0?n[d-1].coordinate:n[f-1].coordinate,h=n[d].coordinate,g=d>=f-1?n[0].coordinate:n[d+1].coordinate,y=void 0;if(Sn(h-p)!==Sn(g-h)){var w=[];if(Sn(g-h)===Sn(o[1]-o[0])){y=g;var E=h+o[1]-o[0];w[0]=Math.min(E,(E+p)/2),w[1]=Math.max(E,(E+p)/2)}else{y=p;var S=g+o[1]-o[0];w[0]=Math.min(h,(S+h)/2),w[1]=Math.max(h,(S+h)/2)}var A=[Math.min(h,(y+h)/2),Math.max(h,(y+h)/2)];if(e>A[0]&&e<=A[1]||e>=w[0]&&e<=w[1]){({index:u}=n[d]);break}}else{var T=Math.min(p,g),M=Math.max(p,g);if(e>(T+h)/2&&e<=(M+h)/2){({index:u}=n[d]);break}}}else if(t){for(var k=0;k<f;k++)if(k===0&&e<=(t[k].coordinate+t[k+1].coordinate)/2||k>0&&k<f-1&&e>(t[k].coordinate+t[k-1].coordinate)/2&&e<=(t[k].coordinate+t[k+1].coordinate)/2||k===f-1&&e>(t[k].coordinate+t[k-1].coordinate)/2){({index:u}=t[k]);break}}return u},C5=(e,t,n)=>{if(t&&n){var{width:r,height:o}=n,{align:l,verticalAlign:u,layout:f}=t;if((f==="vertical"||f==="horizontal"&&u==="middle")&&l!=="center"&&be(e[l]))return nr(nr({},e),{},{[l]:e[l]+(r||0)});if((f==="horizontal"||f==="vertical"&&l==="center")&&u!=="middle"&&be(e[u]))return nr(nr({},e),{},{[u]:e[u]+(o||0)})}return e},ai=(e,t)=>e==="horizontal"&&t==="xAxis"||e==="vertical"&&t==="yAxis"||e==="centric"&&t==="angleAxis"||e==="radial"&&t==="radiusAxis",BT=(e,t,n,r)=>{if(r)return e.map(f=>f.coordinate);var o,l,u=e.map(f=>(f.coordinate===t&&(o=!0),f.coordinate===n&&(l=!0),f.coordinate));return o||u.push(t),l||u.push(n),u},UT=(e,t,n)=>{if(!e)return null;var{duplicateDomain:r,type:o,range:l,scale:u,realScaleType:f,isCategorical:d,categoricalDomain:p,tickCount:h,ticks:g,niceTicks:y,axisType:w}=e;if(!u)return null;var E=f==="scaleBand"&&u.bandwidth?u.bandwidth()/2:2,S=o==="category"&&u.bandwidth?u.bandwidth()/E:0;if(S=w==="angleAxis"&&l&&l.length>=2?Sn(l[0]-l[1])*2*S:S,g||y){var A=(g||y||[]).map((T,M)=>{var k=r?r.indexOf(T):T;return{coordinate:u(k)+S,value:T,offset:S,index:M}});return A.filter(T=>!ar(T.coordinate))}return d&&p?p.map((T,M)=>({coordinate:u(T)+S,value:T,index:M,offset:S})):u.ticks&&h!=null?u.ticks(h).map((T,M)=>({coordinate:u(T)+S,value:T,offset:S,index:M})):u.domain().map((T,M)=>({coordinate:u(T)+S,value:r?r[T]:T,index:M,offset:S}))},P2=1e-4,k5=e=>{var t=e.domain();if(!(!t||t.length<=2)){var n=t.length,r=e.range(),o=Math.min(r[0],r[1])-P2,l=Math.max(r[0],r[1])+P2,u=e(t[0]),f=e(t[n-1]);(u<o||u>l||f<o||f>l)&&e.domain([t[0],t[n-1]])}},M5=(e,t)=>{if(!t||t.length!==2||!be(t[0])||!be(t[1]))return e;var n=Math.min(t[0],t[1]),r=Math.max(t[0],t[1]),o=[e[0],e[1]];return(!be(e[0])||e[0]<n)&&(o[0]=n),(!be(e[1])||e[1]>r)&&(o[1]=r),o[0]>r&&(o[0]=r),o[1]<n&&(o[1]=n),o},_5=e=>{var t=e.length;if(!(t<=0))for(var n=0,r=e[0].length;n<r;++n)for(var o=0,l=0,u=0;u<t;++u){var f=ar(e[u][n][1])?e[u][n][0]:e[u][n][1];f>=0?(e[u][n][0]=o,e[u][n][1]=o+f,o=e[u][n][1]):(e[u][n][0]=l,e[u][n][1]=l+f,l=e[u][n][1])}},P5=e=>{var t=e.length;if(!(t<=0))for(var n=0,r=e[0].length;n<r;++n)for(var o=0,l=0;l<t;++l){var u=ar(e[l][n][1])?e[l][n][0]:e[l][n][1];u>=0?(e[l][n][0]=o,e[l][n][1]=o+u,o=e[l][n][1]):(e[l][n][0]=0,e[l][n][1]=0)}},D5={sign:_5,expand:oR,none:Go,silhouette:lR,wiggle:sR,positive:P5},z5=(e,t,n)=>{var r=D5[n],o=iR().keys(t).value((l,u)=>+Ht(l,u,0)).order(cv).offset(r);return o(e)};function R5(e){return e==null?void 0:String(e)}function D2(e){var{axis:t,ticks:n,bandSize:r,entry:o,index:l,dataKey:u}=e;if(t.type==="category"){if(!t.allowDuplicatedCategory&&t.dataKey&&!mt(o[t.dataKey])){var f=Zj(n,"value",o[t.dataKey]);if(f)return f.coordinate+r/2}return n[l]?n[l].coordinate+r/2:null}var d=Ht(o,mt(u)?t.dataKey:u);return mt(d)?null:t.scale(d)}var z2=e=>{var{axis:t,ticks:n,offset:r,bandSize:o,entry:l,index:u}=e;if(t.type==="category")return n[u]?n[u].coordinate+r:null;var f=Ht(l,t.dataKey,t.scale.domain()[u]);return mt(f)?null:t.scale(f)-o/2+r},N5=e=>{var{numericAxis:t}=e,n=t.scale.domain();if(t.type==="number"){var r=Math.min(n[0],n[1]),o=Math.max(n[0],n[1]);return r<=0&&o>=0?0:o<0?o:r}return n[0]},$5=e=>{var t=e.flat(2).filter(be);return[Math.min(...t),Math.max(...t)]},L5=e=>[e[0]===1/0?0:e[0],e[1]===-1/0?0:e[1]],B5=(e,t,n)=>{if(e!=null)return L5(Object.keys(e).reduce((r,o)=>{var l=e[o],{stackedData:u}=l,f=u.reduce((d,p)=>{var h=LT(p,t,n),g=$5(h);return[Math.min(d[0],g[0]),Math.max(d[1],g[1])]},[1/0,-1/0]);return[Math.min(f[0],r[0]),Math.max(f[1],r[1])]},[1/0,-1/0]))},R2=/^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,N2=/^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,zs=(e,t,n)=>{if(e&&e.scale&&e.scale.bandwidth){var r=e.scale.bandwidth();if(!n||r>0)return r}if(e&&t&&t.length>=2){for(var o=sd(t,h=>h.coordinate),l=1/0,u=1,f=o.length;u<f;u++){var d=o[u],p=o[u-1];l=Math.min((d.coordinate||0)-(p.coordinate||0),l)}return l===1/0?0:l}return n?void 0:0};function $2(e){var{tooltipEntrySettings:t,dataKey:n,payload:r,value:o,name:l}=e;return nr(nr({},t),{},{dataKey:n,payload:r,value:o,name:l})}function pd(e,t){if(e)return String(e);if(typeof t=="string")return t}function U5(e,t,n,r,o){if(n==="horizontal"||n==="vertical"){var l=e>=o.left&&e<=o.left+o.width&&t>=o.top&&t<=o.top+o.height;return l?{x:e,y:t}:null}return r?E5({x:e,y:t},r):null}var I5=(e,t,n,r)=>{var o=t.find(p=>p&&p.index===n);if(o){if(e==="horizontal")return{x:o.coordinate,y:r.y};if(e==="vertical")return{x:r.x,y:o.coordinate};if(e==="centric"){var l=o.coordinate,{radius:u}=r;return nr(nr(nr({},r),Zt(r.cx,r.cy,u,l)),{},{angle:l,radius:u})}var f=o.coordinate,{angle:d}=r;return nr(nr(nr({},r),Zt(r.cx,r.cy,f,d)),{},{angle:d,radius:f})}return{x:0,y:0}},q5=(e,t)=>t==="horizontal"?e.x:t==="vertical"?e.y:t==="centric"?e.angle:e.radius,ga=e=>e.layout.width,va=e=>e.layout.height,H5=e=>e.layout.scale,IT=e=>e.layout.margin,hd=Y(e=>e.cartesianAxis.xAxis,e=>Object.values(e)),md=Y(e=>e.cartesianAxis.yAxis,e=>Object.values(e)),Y5="data-recharts-item-index",K5="data-recharts-item-data-key",Vs=60;function L2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function zc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?L2(Object(n),!0).forEach(function(r){G5(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):L2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function G5(e,t,n){return(t=X5(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function X5(e){var t=V5(e,"string");return typeof t=="symbol"?t:t+""}function V5(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var F5=e=>e.brush.height;function W5(e){var t=md(e);return t.reduce((n,r)=>{if(r.orientation==="left"&&!r.mirror&&!r.hide){var o=typeof r.width=="number"?r.width:Vs;return n+o}return n},0)}function Z5(e){var t=md(e);return t.reduce((n,r)=>{if(r.orientation==="right"&&!r.mirror&&!r.hide){var o=typeof r.width=="number"?r.width:Vs;return n+o}return n},0)}function Q5(e){var t=hd(e);return t.reduce((n,r)=>r.orientation==="top"&&!r.mirror&&!r.hide?n+r.height:n,0)}function J5(e){var t=hd(e);return t.reduce((n,r)=>r.orientation==="bottom"&&!r.mirror&&!r.hide?n+r.height:n,0)}var Yt=Y([ga,va,IT,F5,W5,Z5,Q5,J5,fT,gN],(e,t,n,r,o,l,u,f,d,p)=>{var h={left:(n.left||0)+o,right:(n.right||0)+l},g={top:(n.top||0)+u,bottom:(n.bottom||0)+f},y=zc(zc({},g),h),w=y.bottom;y.bottom+=r,y=C5(y,d,p);var E=e-y.left-y.right,S=t-y.top-y.bottom;return zc(zc({brushBottom:w},y),{},{width:Math.max(E,0),height:Math.max(S,0)})}),e$=Y(Yt,e=>({x:e.left,y:e.top,width:e.width,height:e.height})),q0=Y(ga,va,(e,t)=>({x:0,y:0,width:e,height:t})),t$=b.createContext(null),pn=()=>b.useContext(t$)!=null,gd=e=>e.brush,vd=Y([gd,Yt,IT],(e,t,n)=>({height:e.height,x:be(e.x)?e.x:t.left,y:be(e.y)?e.y:t.top+t.height+t.brushBottom-(n?.bottom||0),width:be(e.width)?e.width:t.width})),pg={},hg={},mg={},B2;function n$(){return B2||(B2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,r,{signal:o,edges:l}={}){let u,f=null;const d=l!=null&&l.includes("leading"),p=l==null||l.includes("trailing"),h=()=>{f!==null&&(n.apply(u,f),u=void 0,f=null)},g=()=>{p&&h(),S()};let y=null;const w=()=>{y!=null&&clearTimeout(y),y=setTimeout(()=>{y=null,g()},r)},E=()=>{y!==null&&(clearTimeout(y),y=null)},S=()=>{E(),u=void 0,f=null},A=()=>{h()},T=function(...M){if(o?.aborted)return;u=this,f=M;const k=y==null;w(),d&&k&&h()};return T.schedule=w,T.cancel=S,T.flush=A,o?.addEventListener("abort",S,{once:!0}),T}e.debounce=t})(mg)),mg}var U2;function r$(){return U2||(U2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=n$();function n(r,o=0,l={}){typeof l!="object"&&(l={});const{leading:u=!1,trailing:f=!0,maxWait:d}=l,p=Array(2);u&&(p[0]="leading"),f&&(p[1]="trailing");let h,g=null;const y=t.debounce(function(...S){h=r.apply(this,S),g=null},o,{edges:p}),w=function(...S){return d!=null&&(g===null&&(g=Date.now()),Date.now()-g>=d)?(h=r.apply(this,S),g=Date.now(),y.cancel(),y.schedule(),h):(y.apply(this,S),h)},E=()=>(y.flush(),h);return w.cancel=y.cancel,w.flush=E,w}e.debounce=n})(hg)),hg}var I2;function a$(){return I2||(I2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=r$();function n(r,o=0,l={}){const{leading:u=!0,trailing:f=!0}=l;return t.debounce(r,o,{leading:u,maxWait:o,trailing:f})}e.throttle=n})(pg)),pg}var gg,q2;function i$(){return q2||(q2=1,gg=a$().throttle),gg}var o$=i$();const l$=ni(o$);var Ef=function(t,n){for(var r=arguments.length,o=new Array(r>2?r-2:0),l=2;l<r;l++)o[l-2]=arguments[l]},qT=(e,t,n)=>{var{width:r="100%",height:o="100%",aspect:l,maxHeight:u}=n,f=fa(r)?e:Number(r),d=fa(o)?t:Number(o);return l&&l>0&&(f?d=f/l:d&&(f=d*l),u&&d>u&&(d=u)),{calculatedWidth:f,calculatedHeight:d}},s$={width:0,height:0,overflow:"visible"},u$={width:0,overflowX:"visible"},c$={height:0,overflowY:"visible"},f$={},d$=e=>{var{width:t,height:n}=e,r=fa(t),o=fa(n);return r&&o?s$:r?u$:o?c$:f$};function p$(e){var{width:t,height:n,aspect:r}=e,o=t,l=n;return o===void 0&&l===void 0?(o="100%",l="100%"):o===void 0?o=r&&r>0?void 0:"100%":l===void 0&&(l=r&&r>0?void 0:"100%"),{width:o,height:l}}function an(e){return Number.isFinite(e)}function Fo(e){return typeof e=="number"&&e>0&&Number.isFinite(e)}function xv(){return xv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},xv.apply(null,arguments)}function H2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Y2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?H2(Object(n),!0).forEach(function(r){h$(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):H2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function h$(e,t,n){return(t=m$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function m$(e){var t=g$(e,"string");return typeof t=="symbol"?t:t+""}function g$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var HT=b.createContext({width:-1,height:-1});function YT(e){var{children:t,width:n,height:r}=e,o=b.useMemo(()=>({width:n,height:r}),[n,r]);return n<=0||r<=0?null:b.createElement(HT.Provider,{value:o},t)}var H0=()=>b.useContext(HT),v$=b.forwardRef((e,t)=>{var{aspect:n,initialDimension:r={width:-1,height:-1},width:o,height:l,minWidth:u=0,minHeight:f,maxHeight:d,children:p,debounce:h=0,id:g,className:y,onResize:w,style:E={}}=e,S=b.useRef(null),A=b.useRef();A.current=w,b.useImperativeHandle(t,()=>S.current);var[T,M]=b.useState({containerWidth:r.width,containerHeight:r.height}),k=b.useCallback((q,J)=>{M(re=>{var K=Math.round(q),V=Math.round(J);return re.containerWidth===K&&re.containerHeight===V?re:{containerWidth:K,containerHeight:V}})},[]);b.useEffect(()=>{var q=V=>{var ue,{width:fe,height:ge}=V[0].contentRect;k(fe,ge),(ue=A.current)===null||ue===void 0||ue.call(A,fe,ge)};h>0&&(q=l$(q,h,{trailing:!0,leading:!1}));var J=new ResizeObserver(q),{width:re,height:K}=S.current.getBoundingClientRect();return k(re,K),J.observe(S.current),()=>{J.disconnect()}},[k,h]);var{containerWidth:P,containerHeight:_}=T;Ef(!n||n>0,"The aspect(%s) must be greater than zero.",n);var{calculatedWidth:z,calculatedHeight:R}=qT(P,_,{width:o,height:l,aspect:n,maxHeight:d});return Ef(z>0||R>0,`The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`,z,R,o,l,u,f,n),b.createElement("div",{id:g?"".concat(g):void 0,className:tt("recharts-responsive-container",y),style:Y2(Y2({},E),{},{width:o,height:l,minWidth:u,minHeight:f,maxHeight:d}),ref:S},b.createElement("div",{style:d$({width:o,height:l})},b.createElement(YT,{width:z,height:R},p)))}),KT=b.forwardRef((e,t)=>{var n=H0();if(Fo(n.width)&&Fo(n.height))return e.children;var{width:r,height:o}=p$({width:e.width,height:e.height,aspect:e.aspect}),{calculatedWidth:l,calculatedHeight:u}=qT(void 0,void 0,{width:r,height:o,aspect:e.aspect,maxHeight:e.maxHeight});return be(l)&&be(u)?b.createElement(YT,{width:l,height:u},e.children):b.createElement(v$,xv({},e,{width:r,height:o,ref:t}))}),yd=()=>{var e,t=pn(),n=ye(e$),r=ye(vd),o=(e=ye(gd))===null||e===void 0?void 0:e.padding;return!t||!r||!o?n:{width:r.width-o.left-o.right,height:r.height-o.top-o.bottom,x:o.left,y:o.top}},y$={top:0,bottom:0,left:0,right:0,width:0,height:0,brushBottom:0},GT=()=>{var e;return(e=ye(Yt))!==null&&e!==void 0?e:y$},XT=()=>ye(ga),VT=()=>ye(va),Ke=e=>e.layout.layoutType,bd=()=>ye(Ke),xd=e=>{var t=Dt(),n=pn(),{width:r,height:o}=e,l=H0(),u=r,f=o;return l&&(u=l.width>0?l.width:r,f=l.height>0?l.height:o),b.useEffect(()=>{!n&&Fo(u)&&Fo(f)&&t(f5({width:u,height:f}))},[t,n,u,f]),null},b$={settings:{layout:"horizontal",align:"center",verticalAlign:"middle",itemSorter:"value"},size:{width:0,height:0},payload:[]},FT=Un({name:"legend",initialState:b$,reducers:{setLegendSize(e,t){e.size.width=t.payload.width,e.size.height=t.payload.height},setLegendSettings(e,t){e.settings.align=t.payload.align,e.settings.layout=t.payload.layout,e.settings.verticalAlign=t.payload.verticalAlign,e.settings.itemSorter=t.payload.itemSorter},addLegendPayload:{reducer(e,t){e.payload.push(t.payload)},prepare:sn()},removeLegendPayload:{reducer(e,t){var n=sa(e).payload.indexOf(t.payload);n>-1&&e.payload.splice(n,1)},prepare:sn()}}}),{setLegendSize:iQ,setLegendSettings:oQ,addLegendPayload:x$,removeLegendPayload:w$}=FT.actions,S$=FT.reducer;function wv(){return wv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},wv.apply(null,arguments)}function K2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function vg(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?K2(Object(n),!0).forEach(function(r){E$(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):K2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function E$(e,t,n){return(t=A$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function A$(e){var t=O$(e,"string");return typeof t=="symbol"?t:t+""}function O$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function j$(e){return Array.isArray(e)&&Rr(e[0])&&Rr(e[1])?e.join(" ~ "):e}var T$=e=>{var{separator:t=" : ",contentStyle:n={},itemStyle:r={},labelStyle:o={},payload:l,formatter:u,itemSorter:f,wrapperClassName:d,labelClassName:p,label:h,labelFormatter:g,accessibilityLayer:y=!1}=e,w=()=>{if(l&&l.length){var _={padding:0,margin:0},z=(f?sd(l,f):l).map((R,q)=>{if(R.type==="none")return null;var J=R.formatter||u||j$,{value:re,name:K}=R,V=re,ue=K;if(J){var fe=J(re,K,R,q,l);if(Array.isArray(fe))[V,ue]=fe;else if(fe!=null)V=fe;else return null}var ge=vg({display:"block",paddingTop:4,paddingBottom:4,color:R.color||"#000"},r);return b.createElement("li",{className:"recharts-tooltip-item",key:"tooltip-item-".concat(q),style:ge},Rr(ue)?b.createElement("span",{className:"recharts-tooltip-item-name"},ue):null,Rr(ue)?b.createElement("span",{className:"recharts-tooltip-item-separator"},t):null,b.createElement("span",{className:"recharts-tooltip-item-value"},V),b.createElement("span",{className:"recharts-tooltip-item-unit"},R.unit||""))});return b.createElement("ul",{className:"recharts-tooltip-item-list",style:_},z)}return null},E=vg({margin:0,padding:10,backgroundColor:"#fff",border:"1px solid #ccc",whiteSpace:"nowrap"},n),S=vg({margin:0},o),A=!mt(h),T=A?h:"",M=tt("recharts-default-tooltip",d),k=tt("recharts-tooltip-label",p);A&&g&&l!==void 0&&l!==null&&(T=g(h,l));var P=y?{role:"status","aria-live":"assertive"}:{};return b.createElement("div",wv({className:M,style:E},P),b.createElement("p",{className:k,style:S},b.isValidElement(T)?T:"".concat(T)),w())},hs="recharts-tooltip-wrapper",C$={visibility:"hidden"};function k$(e){var{coordinate:t,translateX:n,translateY:r}=e;return tt(hs,{["".concat(hs,"-right")]:be(n)&&t&&be(t.x)&&n>=t.x,["".concat(hs,"-left")]:be(n)&&t&&be(t.x)&&n<t.x,["".concat(hs,"-bottom")]:be(r)&&t&&be(t.y)&&r>=t.y,["".concat(hs,"-top")]:be(r)&&t&&be(t.y)&&r<t.y})}function G2(e){var{allowEscapeViewBox:t,coordinate:n,key:r,offsetTopLeft:o,position:l,reverseDirection:u,tooltipDimension:f,viewBox:d,viewBoxDimension:p}=e;if(l&&be(l[r]))return l[r];var h=n[r]-f-(o>0?o:0),g=n[r]+o;if(t[r])return u[r]?h:g;var y=d[r];if(y==null)return 0;if(u[r]){var w=h,E=y;return w<E?Math.max(g,y):Math.max(h,y)}if(p==null)return 0;var S=g+f,A=y+p;return S>A?Math.max(h,y):Math.max(g,y)}function M$(e){var{translateX:t,translateY:n,useTranslate3d:r}=e;return{transform:r?"translate3d(".concat(t,"px, ").concat(n,"px, 0)"):"translate(".concat(t,"px, ").concat(n,"px)")}}function _$(e){var{allowEscapeViewBox:t,coordinate:n,offsetTopLeft:r,position:o,reverseDirection:l,tooltipBox:u,useTranslate3d:f,viewBox:d}=e,p,h,g;return u.height>0&&u.width>0&&n?(h=G2({allowEscapeViewBox:t,coordinate:n,key:"x",offsetTopLeft:r,position:o,reverseDirection:l,tooltipDimension:u.width,viewBox:d,viewBoxDimension:d.width}),g=G2({allowEscapeViewBox:t,coordinate:n,key:"y",offsetTopLeft:r,position:o,reverseDirection:l,tooltipDimension:u.height,viewBox:d,viewBoxDimension:d.height}),p=M$({translateX:h,translateY:g,useTranslate3d:f})):p=C$,{cssProperties:p,cssClasses:k$({translateX:h,translateY:g,coordinate:n})}}function X2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Rc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?X2(Object(n),!0).forEach(function(r){Sv(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):X2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function Sv(e,t,n){return(t=P$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function P$(e){var t=D$(e,"string");return typeof t=="symbol"?t:t+""}function D$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class z$ extends b.PureComponent{constructor(){super(...arguments),Sv(this,"state",{dismissed:!1,dismissedAtCoordinate:{x:0,y:0}}),Sv(this,"handleKeyDown",t=>{if(t.key==="Escape"){var n,r,o,l;this.setState({dismissed:!0,dismissedAtCoordinate:{x:(n=(r=this.props.coordinate)===null||r===void 0?void 0:r.x)!==null&&n!==void 0?n:0,y:(o=(l=this.props.coordinate)===null||l===void 0?void 0:l.y)!==null&&o!==void 0?o:0}})}})}componentDidMount(){document.addEventListener("keydown",this.handleKeyDown)}componentWillUnmount(){document.removeEventListener("keydown",this.handleKeyDown)}componentDidUpdate(){var t,n;this.state.dismissed&&(((t=this.props.coordinate)===null||t===void 0?void 0:t.x)!==this.state.dismissedAtCoordinate.x||((n=this.props.coordinate)===null||n===void 0?void 0:n.y)!==this.state.dismissedAtCoordinate.y)&&(this.state.dismissed=!1)}render(){var{active:t,allowEscapeViewBox:n,animationDuration:r,animationEasing:o,children:l,coordinate:u,hasPayload:f,isAnimationActive:d,offset:p,position:h,reverseDirection:g,useTranslate3d:y,viewBox:w,wrapperStyle:E,lastBoundingBox:S,innerRef:A,hasPortalFromProps:T}=this.props,{cssClasses:M,cssProperties:k}=_$({allowEscapeViewBox:n,coordinate:u,offsetTopLeft:p,position:h,reverseDirection:g,tooltipBox:{height:S.height,width:S.width},useTranslate3d:y,viewBox:w}),P=T?{}:Rc(Rc({transition:d&&t?"transform ".concat(r,"ms ").concat(o):void 0},k),{},{pointerEvents:"none",visibility:!this.state.dismissed&&t&&f?"visible":"hidden",position:"absolute",top:0,left:0}),_=Rc(Rc({},P),{},{visibility:!this.state.dismissed&&t&&f?"visible":"hidden"},E);return b.createElement("div",{xmlns:"http://www.w3.org/1999/xhtml",tabIndex:-1,className:M,style:_,ref:A},l)}}var R$=()=>!(typeof window<"u"&&window.document&&window.document.createElement&&window.setTimeout),Yi={devToolsEnabled:!1,isSsr:R$()},WT=()=>ye(e=>e.rootProps.accessibilityLayer);function Ev(){return Ev=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Ev.apply(null,arguments)}function V2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function F2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?V2(Object(n),!0).forEach(function(r){N$(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):V2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function N$(e,t,n){return(t=$$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function $$(e){var t=L$(e,"string");return typeof t=="symbol"?t:t+""}function L$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var W2={curveBasisClosed:V8,curveBasisOpen:F8,curveBasis:X8,curveBumpX:D8,curveBumpY:z8,curveLinearClosed:W8,curveLinear:od,curveMonotoneX:Z8,curveMonotoneY:Q8,curveNatural:J8,curveStep:eR,curveStepAfter:nR,curveStepBefore:tR},Nc=e=>an(e.x)&&an(e.y),ms=e=>e.x,gs=e=>e.y,B$=(e,t)=>{if(typeof e=="function")return e;var n="curve".concat(Ks(e));return(n==="curveMonotone"||n==="curveBump")&&t?W2["".concat(n).concat(t==="vertical"?"Y":"X")]:W2[n]||od},U$=e=>{var{type:t="linear",points:n=[],baseLine:r,layout:o,connectNulls:l=!1}=e,u=B$(t,o),f=l?n.filter(Nc):n,d;if(Array.isArray(r)){var p=l?r.filter(g=>Nc(g)):r,h=f.map((g,y)=>F2(F2({},g),{},{base:p[y]}));return o==="vertical"?d=Cc().y(gs).x1(ms).x0(g=>g.base.x):d=Cc().x(ms).y1(gs).y0(g=>g.base.y),d.defined(Nc).curve(u),d(h)}return o==="vertical"&&be(r)?d=Cc().y(gs).x1(ms).x0(r):be(r)?d=Cc().x(ms).y1(gs).y0(r):d=Lj().x(ms).y(gs),d.defined(Nc).curve(u),d(f)},ZT=e=>{var{className:t,points:n,path:r,pathRef:o}=e;if((!n||!n.length)&&!r)return null;var l=n&&n.length?U$(e):r;return b.createElement("path",Ev({},yr(e),_0(e),{className:tt("recharts-curve",t),d:l===null?void 0:l,ref:o}))},I$=["x","y","top","left","width","height","className"];function Av(){return Av=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Av.apply(null,arguments)}function Z2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function q$(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Z2(Object(n),!0).forEach(function(r){H$(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Z2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function H$(e,t,n){return(t=Y$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Y$(e){var t=K$(e,"string");return typeof t=="symbol"?t:t+""}function K$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function G$(e,t){if(e==null)return{};var n,r,o=X$(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function X$(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var V$=(e,t,n,r,o,l)=>"M".concat(e,",").concat(o,"v").concat(r,"M").concat(l,",").concat(t,"h").concat(n),F$=e=>{var{x:t=0,y:n=0,top:r=0,left:o=0,width:l=0,height:u=0,className:f}=e,d=G$(e,I$),p=q$({x:t,y:n,top:r,left:o,width:l,height:u},d);return!be(t)||!be(n)||!be(l)||!be(u)||!be(r)||!be(o)?null:b.createElement("path",Av({},fn(p),{className:tt("recharts-cross",f),d:V$(t,n,l,u,r,o)}))};function W$(e,t,n,r){var o=r/2;return{stroke:"none",fill:"#ccc",x:e==="horizontal"?t.x-o:n.left+.5,y:e==="horizontal"?n.top+.5:t.y-o,width:e==="horizontal"?r:n.width-1,height:e==="horizontal"?n.height-1:r}}function Q2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Z$(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Q2(Object(n),!0).forEach(function(r){Q$(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Q2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function Q$(e,t,n){return(t=J$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function J$(e){var t=e7(e,"string");return typeof t=="symbol"?t:t+""}function e7(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function An(e,t){var n=Z$({},e),r=t,o=Object.keys(t),l=o.reduce((u,f)=>(u[f]===void 0&&r[f]!==void 0&&(u[f]=r[f]),u),n);return l}function t7(){}function n7(e){return e!=null}function J2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function eE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?J2(Object(n),!0).forEach(function(r){r7(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):J2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function r7(e,t,n){return(t=a7(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function a7(e){var t=i7(e,"string");return typeof t=="symbol"?t:t+""}function i7(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var o7=e=>e.replace(/([A-Z])/g,t=>"-".concat(t.toLowerCase())),QT=(e,t,n)=>e.map(r=>"".concat(o7(r)," ").concat(t,"ms ").concat(n)).join(","),l7=(e,t)=>[Object.keys(e),Object.keys(t)].reduce((n,r)=>n.filter(o=>r.includes(o))),Rs=(e,t)=>Object.keys(t).reduce((n,r)=>eE(eE({},n),{},{[r]:e(r,t[r])}),{});function tE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Wt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?tE(Object(n),!0).forEach(function(r){s7(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):tE(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function s7(e,t,n){return(t=u7(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function u7(e){var t=c7(e,"string");return typeof t=="symbol"?t:t+""}function c7(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Af=(e,t,n)=>e+(t-e)*n,Ov=e=>{var{from:t,to:n}=e;return t!==n},JT=(e,t,n)=>{var r=Rs((o,l)=>{if(Ov(l)){var[u,f]=e(l.from,l.to,l.velocity);return Wt(Wt({},l),{},{from:u,velocity:f})}return l},t);return n<1?Rs((o,l)=>Ov(l)?Wt(Wt({},l),{},{velocity:Af(l.velocity,r[o].velocity,n),from:Af(l.from,r[o].from,n)}):l,t):JT(e,r,n-1)};function f7(e,t,n,r,o,l){var u,f=r.reduce((y,w)=>Wt(Wt({},y),{},{[w]:{from:e[w],velocity:0,to:t[w]}}),{}),d=()=>Rs((y,w)=>w.from,f),p=()=>!Object.values(f).filter(Ov).length,h=null,g=y=>{u||(u=y);var w=y-u,E=w/n.dt;f=JT(n,f,E),o(Wt(Wt(Wt({},e),t),d())),u=y,p()||(h=l.setTimeout(g))};return()=>(h=l.setTimeout(g),()=>{h()})}function d7(e,t,n,r,o,l,u){var f=null,d=o.reduce((g,y)=>Wt(Wt({},g),{},{[y]:[e[y],t[y]]}),{}),p,h=g=>{p||(p=g);var y=(g-p)/r,w=Rs((S,A)=>Af(...A,n(y)),d);if(l(Wt(Wt(Wt({},e),t),w)),y<1)f=u.setTimeout(h);else{var E=Rs((S,A)=>Af(...A,n(1)),d);l(Wt(Wt(Wt({},e),t),E))}};return()=>(f=u.setTimeout(h),()=>{f()})}const p7=(e,t,n,r,o,l)=>{var u=l7(e,t);return n.isStepper===!0?f7(e,t,n,u,o,l):d7(e,t,n,r,u,o,l)};var Of=1e-4,eC=(e,t)=>[0,3*e,3*t-6*e,3*e-3*t+1],tC=(e,t)=>e.map((n,r)=>n*t**r).reduce((n,r)=>n+r),nE=(e,t)=>n=>{var r=eC(e,t);return tC(r,n)},h7=(e,t)=>n=>{var r=eC(e,t),o=[...r.map((l,u)=>l*u).slice(1),0];return tC(o,n)},rE=function(){for(var t,n,r,o,l=arguments.length,u=new Array(l),f=0;f<l;f++)u[f]=arguments[f];if(u.length===1)switch(u[0]){case"linear":[t,r,n,o]=[0,0,1,1];break;case"ease":[t,r,n,o]=[.25,.1,.25,1];break;case"ease-in":[t,r,n,o]=[.42,0,1,1];break;case"ease-out":[t,r,n,o]=[.42,0,.58,1];break;case"ease-in-out":[t,r,n,o]=[0,0,.58,1];break;default:{var d=u[0].split("(");d[0]==="cubic-bezier"&&d[1].split(")")[0].split(",").length===4&&([t,r,n,o]=d[1].split(")")[0].split(",").map(E=>parseFloat(E)))}}else u.length===4&&([t,r,n,o]=u);var p=nE(t,n),h=nE(r,o),g=h7(t,n),y=E=>E>1?1:E<0?0:E,w=E=>{for(var S=E>1?1:E,A=S,T=0;T<8;++T){var M=p(A)-S,k=g(A);if(Math.abs(M-S)<Of||k<Of)return h(A);A=y(A-M/k)}return h(A)};return w.isStepper=!1,w},m7=function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},{stiff:n=100,damping:r=8,dt:o=17}=t,l=(u,f,d)=>{var p=-(u-f)*n,h=d*r,g=d+(p-h)*o/1e3,y=d*o/1e3+u;return Math.abs(y-f)<Of&&Math.abs(g)<Of?[f,0]:[y,g]};return l.isStepper=!0,l.dt=o,l},g7=e=>{if(typeof e=="string")switch(e){case"ease":case"ease-in-out":case"ease-out":case"ease-in":case"linear":return rE(e);case"spring":return m7();default:if(e.split("(")[0]==="cubic-bezier")return rE(e)}return typeof e=="function"?e:null};function v7(e){var t,n=()=>null,r=!1,o=null,l=u=>{if(!r){if(Array.isArray(u)){if(!u.length)return;var f=u,[d,...p]=f;if(typeof d=="number"){o=e.setTimeout(l.bind(null,p),d);return}l(d),o=e.setTimeout(l.bind(null,p));return}typeof u=="string"&&(t=u,n(t)),typeof u=="object"&&(t=u,n(t)),typeof u=="function"&&u()}};return{stop:()=>{r=!0},start:u=>{r=!1,o&&(o(),o=null),l(u)},subscribe:u=>(n=u,()=>{n=()=>null}),getTimeoutController:()=>e}}class y7{setTimeout(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,r=performance.now(),o=null,l=u=>{u-r>=n?t(u):typeof requestAnimationFrame=="function"&&(o=requestAnimationFrame(l))};return o=requestAnimationFrame(l),()=>{cancelAnimationFrame(o)}}}function b7(){return v7(new y7)}var x7=b.createContext(b7);function w7(e,t){var n=b.useContext(x7);return b.useMemo(()=>t??n(e),[e,t,n])}var S7={begin:0,duration:1e3,easing:"ease",isActive:!0,canBegin:!0,onAnimationEnd:()=>{},onAnimationStart:()=>{}},aE={t:0},yg={t:1};function wd(e){var t=An(e,S7),{isActive:n,canBegin:r,duration:o,easing:l,begin:u,onAnimationEnd:f,onAnimationStart:d,children:p}=t,h=w7(t.animationId,t.animationManager),[g,y]=b.useState(n?aE:yg),w=b.useRef(null);return b.useEffect(()=>{n||y(yg)},[n]),b.useEffect(()=>{if(!n||!r)return t7;var E=p7(aE,yg,g7(l),o,y,h.getTimeoutController()),S=()=>{w.current=E()};return h.start([d,u,S,o,f]),()=>{h.stop(),w.current&&w.current(),f()}},[n,r,o,l,u,d,f,h]),p(g.t)}function Sd(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"animation-",n=b.useRef(_s(t)),r=b.useRef(e);return r.current!==e&&(n.current=_s(t),r.current=e),n.current}var E7=["radius"],A7=["radius"];function iE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function oE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?iE(Object(n),!0).forEach(function(r){O7(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):iE(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function O7(e,t,n){return(t=j7(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function j7(e){var t=T7(e,"string");return typeof t=="symbol"?t:t+""}function T7(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function jf(){return jf=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},jf.apply(null,arguments)}function lE(e,t){if(e==null)return{};var n,r,o=C7(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function C7(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var sE=(e,t,n,r,o)=>{var l=Math.min(Math.abs(n)/2,Math.abs(r)/2),u=r>=0?1:-1,f=n>=0?1:-1,d=r>=0&&n>=0||r<0&&n<0?1:0,p;if(l>0&&o instanceof Array){for(var h=[0,0,0,0],g=0,y=4;g<y;g++)h[g]=o[g]>l?l:o[g];p="M".concat(e,",").concat(t+u*h[0]),h[0]>0&&(p+="A ".concat(h[0],",").concat(h[0],",0,0,").concat(d,",").concat(e+f*h[0],",").concat(t)),p+="L ".concat(e+n-f*h[1],",").concat(t),h[1]>0&&(p+="A ".concat(h[1],",").concat(h[1],",0,0,").concat(d,`,
        `).concat(e+n,",").concat(t+u*h[1])),p+="L ".concat(e+n,",").concat(t+r-u*h[2]),h[2]>0&&(p+="A ".concat(h[2],",").concat(h[2],",0,0,").concat(d,`,
        `).concat(e+n-f*h[2],",").concat(t+r)),p+="L ".concat(e+f*h[3],",").concat(t+r),h[3]>0&&(p+="A ".concat(h[3],",").concat(h[3],",0,0,").concat(d,`,
        `).concat(e,",").concat(t+r-u*h[3])),p+="Z"}else if(l>0&&o===+o&&o>0){var w=Math.min(l,o);p="M ".concat(e,",").concat(t+u*w,`
            A `).concat(w,",").concat(w,",0,0,").concat(d,",").concat(e+f*w,",").concat(t,`
            L `).concat(e+n-f*w,",").concat(t,`
            A `).concat(w,",").concat(w,",0,0,").concat(d,",").concat(e+n,",").concat(t+u*w,`
            L `).concat(e+n,",").concat(t+r-u*w,`
            A `).concat(w,",").concat(w,",0,0,").concat(d,",").concat(e+n-f*w,",").concat(t+r,`
            L `).concat(e+f*w,",").concat(t+r,`
            A `).concat(w,",").concat(w,",0,0,").concat(d,",").concat(e,",").concat(t+r-u*w," Z")}else p="M ".concat(e,",").concat(t," h ").concat(n," v ").concat(r," h ").concat(-n," Z");return p},k7={x:0,y:0,width:0,height:0,radius:0,isAnimationActive:!1,isUpdateAnimationActive:!1,animationBegin:0,animationDuration:1500,animationEasing:"ease"},nC=e=>{var t=An(e,k7),n=b.useRef(null),[r,o]=b.useState(-1);b.useEffect(()=>{if(n.current&&n.current.getTotalLength)try{var G=n.current.getTotalLength();G&&o(G)}catch{}},[]);var{x:l,y:u,width:f,height:d,radius:p,className:h}=t,{animationEasing:g,animationDuration:y,animationBegin:w,isAnimationActive:E,isUpdateAnimationActive:S}=t,A=b.useRef(f),T=b.useRef(d),M=b.useRef(l),k=b.useRef(u),P=b.useMemo(()=>({x:l,y:u,width:f,height:d,radius:p}),[l,u,f,d,p]),_=Sd(P,"rectangle-");if(l!==+l||u!==+u||f!==+f||d!==+d||f===0||d===0)return null;var z=tt("recharts-rectangle",h);if(!S){var R=fn(t),{radius:q}=R,J=lE(R,E7);return b.createElement("path",jf({},J,{radius:typeof p=="number"?p:void 0,className:z,d:sE(l,u,f,d,p)}))}var re=A.current,K=T.current,V=M.current,ue=k.current,fe="0px ".concat(r===-1?1:r,"px"),ge="".concat(r,"px 0px"),$=QT(["strokeDasharray"],y,typeof g=="string"?g:void 0);return b.createElement(wd,{animationId:_,key:_,canBegin:r>0,duration:y,easing:g,isActive:S,begin:w},G=>{var ie=Tt(re,f,G),ce=Tt(K,d,G),Se=Tt(V,l,G),Ue=Tt(ue,u,G);n.current&&(A.current=ie,T.current=ce,M.current=Se,k.current=Ue);var we;E?G>0?we={transition:$,strokeDasharray:ge}:we={strokeDasharray:fe}:we={strokeDasharray:ge};var ke=fn(t),{radius:Le}=ke,Ie=lE(ke,A7);return b.createElement("path",jf({},Ie,{radius:typeof p=="number"?p:void 0,className:z,d:sE(Se,Ue,ie,ce,p),ref:n,style:oE(oE({},we),t.style)}))})};function rC(e){var{cx:t,cy:n,radius:r,startAngle:o,endAngle:l}=e,u=Zt(t,n,r,o),f=Zt(t,n,r,l);return{points:[u,f],cx:t,cy:n,radius:r,startAngle:o,endAngle:l}}function jv(){return jv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},jv.apply(null,arguments)}var M7=(e,t)=>{var n=Sn(t-e),r=Math.min(Math.abs(t-e),359.999);return n*r},$c=e=>{var{cx:t,cy:n,radius:r,angle:o,sign:l,isExternal:u,cornerRadius:f,cornerIsExternal:d}=e,p=f*(u?1:-1)+r,h=Math.asin(f/p)/Sf,g=d?o:o+l*h,y=Zt(t,n,p,g),w=Zt(t,n,r,g),E=d?o-l*h:o,S=Zt(t,n,p*Math.cos(h*Sf),E);return{center:y,circleTangency:w,lineTangency:S,theta:h}},aC=e=>{var{cx:t,cy:n,innerRadius:r,outerRadius:o,startAngle:l,endAngle:u}=e,f=M7(l,u),d=l+f,p=Zt(t,n,o,l),h=Zt(t,n,o,d),g="M ".concat(p.x,",").concat(p.y,`
    A `).concat(o,",").concat(o,`,0,
    `).concat(+(Math.abs(f)>180),",").concat(+(l>d),`,
    `).concat(h.x,",").concat(h.y,`
  `);if(r>0){var y=Zt(t,n,r,l),w=Zt(t,n,r,d);g+="L ".concat(w.x,",").concat(w.y,`
            A `).concat(r,",").concat(r,`,0,
            `).concat(+(Math.abs(f)>180),",").concat(+(l<=d),`,
            `).concat(y.x,",").concat(y.y," Z")}else g+="L ".concat(t,",").concat(n," Z");return g},_7=e=>{var{cx:t,cy:n,innerRadius:r,outerRadius:o,cornerRadius:l,forceCornerRadius:u,cornerIsExternal:f,startAngle:d,endAngle:p}=e,h=Sn(p-d),{circleTangency:g,lineTangency:y,theta:w}=$c({cx:t,cy:n,radius:o,angle:d,sign:h,cornerRadius:l,cornerIsExternal:f}),{circleTangency:E,lineTangency:S,theta:A}=$c({cx:t,cy:n,radius:o,angle:p,sign:-h,cornerRadius:l,cornerIsExternal:f}),T=f?Math.abs(d-p):Math.abs(d-p)-w-A;if(T<0)return u?"M ".concat(y.x,",").concat(y.y,`
        a`).concat(l,",").concat(l,",0,0,1,").concat(l*2,`,0
        a`).concat(l,",").concat(l,",0,0,1,").concat(-l*2,`,0
      `):aC({cx:t,cy:n,innerRadius:r,outerRadius:o,startAngle:d,endAngle:p});var M="M ".concat(y.x,",").concat(y.y,`
    A`).concat(l,",").concat(l,",0,0,").concat(+(h<0),",").concat(g.x,",").concat(g.y,`
    A`).concat(o,",").concat(o,",0,").concat(+(T>180),",").concat(+(h<0),",").concat(E.x,",").concat(E.y,`
    A`).concat(l,",").concat(l,",0,0,").concat(+(h<0),",").concat(S.x,",").concat(S.y,`
  `);if(r>0){var{circleTangency:k,lineTangency:P,theta:_}=$c({cx:t,cy:n,radius:r,angle:d,sign:h,isExternal:!0,cornerRadius:l,cornerIsExternal:f}),{circleTangency:z,lineTangency:R,theta:q}=$c({cx:t,cy:n,radius:r,angle:p,sign:-h,isExternal:!0,cornerRadius:l,cornerIsExternal:f}),J=f?Math.abs(d-p):Math.abs(d-p)-_-q;if(J<0&&l===0)return"".concat(M,"L").concat(t,",").concat(n,"Z");M+="L".concat(R.x,",").concat(R.y,`
      A`).concat(l,",").concat(l,",0,0,").concat(+(h<0),",").concat(z.x,",").concat(z.y,`
      A`).concat(r,",").concat(r,",0,").concat(+(J>180),",").concat(+(h>0),",").concat(k.x,",").concat(k.y,`
      A`).concat(l,",").concat(l,",0,0,").concat(+(h<0),",").concat(P.x,",").concat(P.y,"Z")}else M+="L".concat(t,",").concat(n,"Z");return M},P7={cx:0,cy:0,innerRadius:0,outerRadius:0,startAngle:0,endAngle:0,cornerRadius:0,forceCornerRadius:!1,cornerIsExternal:!1},iC=e=>{var t=An(e,P7),{cx:n,cy:r,innerRadius:o,outerRadius:l,cornerRadius:u,forceCornerRadius:f,cornerIsExternal:d,startAngle:p,endAngle:h,className:g}=t;if(l<o||p===h)return null;var y=tt("recharts-sector",g),w=l-o,E=xr(u,w,0,!0),S;return E>0&&Math.abs(p-h)<360?S=_7({cx:n,cy:r,innerRadius:o,outerRadius:l,cornerRadius:Math.min(E,w/2),forceCornerRadius:f,cornerIsExternal:d,startAngle:p,endAngle:h}):S=aC({cx:n,cy:r,innerRadius:o,outerRadius:l,startAngle:p,endAngle:h}),b.createElement("path",jv({},fn(t),{className:y,d:S}))};function D7(e,t,n){var r,o,l,u;if(e==="horizontal")r=t.x,l=r,o=n.top,u=n.top+n.height;else if(e==="vertical")o=t.y,u=o,r=n.left,l=n.left+n.width;else if(t.cx!=null&&t.cy!=null)if(e==="centric"){var{cx:f,cy:d,innerRadius:p,outerRadius:h,angle:g}=t,y=Zt(f,d,p,g),w=Zt(f,d,h,g);r=y.x,o=y.y,l=w.x,u=w.y}else return rC(t);return[{x:r,y:o},{x:l,y:u}]}var bg={},xg={},wg={},uE;function z7(){return uE||(uE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=uT();function n(r){return t.isSymbol(r)?NaN:Number(r)}e.toNumber=n})(wg)),wg}var cE;function R7(){return cE||(cE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=z7();function n(r){return r?(r=t.toNumber(r),r===1/0||r===-1/0?(r<0?-1:1)*Number.MAX_VALUE:r===r?r:0):r===0?r:0}e.toFinite=n})(xg)),xg}var fE;function N7(){return fE||(fE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=cT(),n=R7();function r(o,l,u){u&&typeof u!="number"&&t.isIterateeCall(o,l,u)&&(l=u=void 0),o=n.toFinite(o),l===void 0?(l=o,o=0):l=n.toFinite(l),u=u===void 0?o<l?1:-1:n.toFinite(u);const f=Math.max(Math.ceil((l-o)/(u||1)),0),d=new Array(f);for(let p=0;p<f;p++)d[p]=o,o+=u;return d}e.range=r})(bg)),bg}var Sg,dE;function $7(){return dE||(dE=1,Sg=N7().range),Sg}var L7=$7();const oC=ni(L7);function Za(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function B7(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Y0(e){let t,n,r;e.length!==2?(t=Za,n=(f,d)=>Za(e(f),d),r=(f,d)=>e(f)-d):(t=e===Za||e===B7?e:U7,n=e,r=e);function o(f,d,p=0,h=f.length){if(p<h){if(t(d,d)!==0)return h;do{const g=p+h>>>1;n(f[g],d)<0?p=g+1:h=g}while(p<h)}return p}function l(f,d,p=0,h=f.length){if(p<h){if(t(d,d)!==0)return h;do{const g=p+h>>>1;n(f[g],d)<=0?p=g+1:h=g}while(p<h)}return p}function u(f,d,p=0,h=f.length){const g=o(f,d,p,h-1);return g>p&&r(f[g-1],d)>-r(f[g],d)?g-1:g}return{left:o,center:u,right:l}}function U7(){return 0}function lC(e){return e===null?NaN:+e}function*I7(e,t){for(let n of e)n!=null&&(n=+n)>=n&&(yield n)}const q7=Y0(Za),Fs=q7.right;Y0(lC).center;class pE extends Map{constructor(t,n=K7){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),t!=null)for(const[r,o]of t)this.set(r,o)}get(t){return super.get(hE(this,t))}has(t){return super.has(hE(this,t))}set(t,n){return super.set(H7(this,t),n)}delete(t){return super.delete(Y7(this,t))}}function hE({_intern:e,_key:t},n){const r=t(n);return e.has(r)?e.get(r):n}function H7({_intern:e,_key:t},n){const r=t(n);return e.has(r)?e.get(r):(e.set(r,n),n)}function Y7({_intern:e,_key:t},n){const r=t(n);return e.has(r)&&(n=e.get(r),e.delete(r)),n}function K7(e){return e!==null&&typeof e=="object"?e.valueOf():e}function G7(e=Za){if(e===Za)return sC;if(typeof e!="function")throw new TypeError("compare is not a function");return(t,n)=>{const r=e(t,n);return r||r===0?r:(e(n,n)===0)-(e(t,t)===0)}}function sC(e,t){return(e==null||!(e>=e))-(t==null||!(t>=t))||(e<t?-1:e>t?1:0)}const X7=Math.sqrt(50),V7=Math.sqrt(10),F7=Math.sqrt(2);function Tf(e,t,n){const r=(t-e)/Math.max(0,n),o=Math.floor(Math.log10(r)),l=r/Math.pow(10,o),u=l>=X7?10:l>=V7?5:l>=F7?2:1;let f,d,p;return o<0?(p=Math.pow(10,-o)/u,f=Math.round(e*p),d=Math.round(t*p),f/p<e&&++f,d/p>t&&--d,p=-p):(p=Math.pow(10,o)*u,f=Math.round(e/p),d=Math.round(t/p),f*p<e&&++f,d*p>t&&--d),d<f&&.5<=n&&n<2?Tf(e,t,n*2):[f,d,p]}function Tv(e,t,n){if(t=+t,e=+e,n=+n,!(n>0))return[];if(e===t)return[e];const r=t<e,[o,l,u]=r?Tf(t,e,n):Tf(e,t,n);if(!(l>=o))return[];const f=l-o+1,d=new Array(f);if(r)if(u<0)for(let p=0;p<f;++p)d[p]=(l-p)/-u;else for(let p=0;p<f;++p)d[p]=(l-p)*u;else if(u<0)for(let p=0;p<f;++p)d[p]=(o+p)/-u;else for(let p=0;p<f;++p)d[p]=(o+p)*u;return d}function Cv(e,t,n){return t=+t,e=+e,n=+n,Tf(e,t,n)[2]}function kv(e,t,n){t=+t,e=+e,n=+n;const r=t<e,o=r?Cv(t,e,n):Cv(e,t,n);return(r?-1:1)*(o<0?1/-o:o)}function mE(e,t){let n;for(const r of e)r!=null&&(n<r||n===void 0&&r>=r)&&(n=r);return n}function gE(e,t){let n;for(const r of e)r!=null&&(n>r||n===void 0&&r>=r)&&(n=r);return n}function uC(e,t,n=0,r=1/0,o){if(t=Math.floor(t),n=Math.floor(Math.max(0,n)),r=Math.floor(Math.min(e.length-1,r)),!(n<=t&&t<=r))return e;for(o=o===void 0?sC:G7(o);r>n;){if(r-n>600){const d=r-n+1,p=t-n+1,h=Math.log(d),g=.5*Math.exp(2*h/3),y=.5*Math.sqrt(h*g*(d-g)/d)*(p-d/2<0?-1:1),w=Math.max(n,Math.floor(t-p*g/d+y)),E=Math.min(r,Math.floor(t+(d-p)*g/d+y));uC(e,t,w,E,o)}const l=e[t];let u=n,f=r;for(vs(e,n,t),o(e[r],l)>0&&vs(e,n,r);u<f;){for(vs(e,u,f),++u,--f;o(e[u],l)<0;)++u;for(;o(e[f],l)>0;)--f}o(e[n],l)===0?vs(e,n,f):(++f,vs(e,f,r)),f<=t&&(n=f+1),t<=f&&(r=f-1)}return e}function vs(e,t,n){const r=e[t];e[t]=e[n],e[n]=r}function W7(e,t,n){if(e=Float64Array.from(I7(e)),!(!(r=e.length)||isNaN(t=+t))){if(t<=0||r<2)return gE(e);if(t>=1)return mE(e);var r,o=(r-1)*t,l=Math.floor(o),u=mE(uC(e,l).subarray(0,l+1)),f=gE(e.subarray(l+1));return u+(f-u)*(o-l)}}function Z7(e,t,n=lC){if(!(!(r=e.length)||isNaN(t=+t))){if(t<=0||r<2)return+n(e[0],0,e);if(t>=1)return+n(e[r-1],r-1,e);var r,o=(r-1)*t,l=Math.floor(o),u=+n(e[l],l,e),f=+n(e[l+1],l+1,e);return u+(f-u)*(o-l)}}function Q7(e,t,n){e=+e,t=+t,n=(o=arguments.length)<2?(t=e,e=0,1):o<3?1:+n;for(var r=-1,o=Math.max(0,Math.ceil((t-e)/n))|0,l=new Array(o);++r<o;)l[r]=e+r*n;return l}function lr(e,t){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(t).domain(e);break}return this}function ya(e,t){switch(arguments.length){case 0:break;case 1:{typeof e=="function"?this.interpolator(e):this.range(e);break}default:{this.domain(e),typeof t=="function"?this.interpolator(t):this.range(t);break}}return this}const Mv=Symbol("implicit");function K0(){var e=new pE,t=[],n=[],r=Mv;function o(l){let u=e.get(l);if(u===void 0){if(r!==Mv)return r;e.set(l,u=t.push(l)-1)}return n[u%n.length]}return o.domain=function(l){if(!arguments.length)return t.slice();t=[],e=new pE;for(const u of l)e.has(u)||e.set(u,t.push(u)-1);return o},o.range=function(l){return arguments.length?(n=Array.from(l),o):n.slice()},o.unknown=function(l){return arguments.length?(r=l,o):r},o.copy=function(){return K0(t,n).unknown(r)},lr.apply(o,arguments),o}function G0(){var e=K0().unknown(void 0),t=e.domain,n=e.range,r=0,o=1,l,u,f=!1,d=0,p=0,h=.5;delete e.unknown;function g(){var y=t().length,w=o<r,E=w?o:r,S=w?r:o;l=(S-E)/Math.max(1,y-d+p*2),f&&(l=Math.floor(l)),E+=(S-E-l*(y-d))*h,u=l*(1-d),f&&(E=Math.round(E),u=Math.round(u));var A=Q7(y).map(function(T){return E+l*T});return n(w?A.reverse():A)}return e.domain=function(y){return arguments.length?(t(y),g()):t()},e.range=function(y){return arguments.length?([r,o]=y,r=+r,o=+o,g()):[r,o]},e.rangeRound=function(y){return[r,o]=y,r=+r,o=+o,f=!0,g()},e.bandwidth=function(){return u},e.step=function(){return l},e.round=function(y){return arguments.length?(f=!!y,g()):f},e.padding=function(y){return arguments.length?(d=Math.min(1,p=+y),g()):d},e.paddingInner=function(y){return arguments.length?(d=Math.min(1,y),g()):d},e.paddingOuter=function(y){return arguments.length?(p=+y,g()):p},e.align=function(y){return arguments.length?(h=Math.max(0,Math.min(1,y)),g()):h},e.copy=function(){return G0(t(),[r,o]).round(f).paddingInner(d).paddingOuter(p).align(h)},lr.apply(g(),arguments)}function cC(e){var t=e.copy;return e.padding=e.paddingOuter,delete e.paddingInner,delete e.paddingOuter,e.copy=function(){return cC(t())},e}function J7(){return cC(G0.apply(null,arguments).paddingInner(1))}function X0(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function fC(e,t){var n=Object.create(e.prototype);for(var r in t)n[r]=t[r];return n}function Ws(){}var Ns=.7,Cf=1/Ns,Ho="\\s*([+-]?\\d+)\\s*",$s="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Dr="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",eL=/^#([0-9a-f]{3,8})$/,tL=new RegExp(`^rgb\\(${Ho},${Ho},${Ho}\\)$`),nL=new RegExp(`^rgb\\(${Dr},${Dr},${Dr}\\)$`),rL=new RegExp(`^rgba\\(${Ho},${Ho},${Ho},${$s}\\)$`),aL=new RegExp(`^rgba\\(${Dr},${Dr},${Dr},${$s}\\)$`),iL=new RegExp(`^hsl\\(${$s},${Dr},${Dr}\\)$`),oL=new RegExp(`^hsla\\(${$s},${Dr},${Dr},${$s}\\)$`),vE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};X0(Ws,Ls,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:yE,formatHex:yE,formatHex8:lL,formatHsl:sL,formatRgb:bE,toString:bE});function yE(){return this.rgb().formatHex()}function lL(){return this.rgb().formatHex8()}function sL(){return dC(this).formatHsl()}function bE(){return this.rgb().formatRgb()}function Ls(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=eL.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?xE(t):n===3?new En(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Lc(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Lc(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=tL.exec(e))?new En(t[1],t[2],t[3],1):(t=nL.exec(e))?new En(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=rL.exec(e))?Lc(t[1],t[2],t[3],t[4]):(t=aL.exec(e))?Lc(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=iL.exec(e))?EE(t[1],t[2]/100,t[3]/100,1):(t=oL.exec(e))?EE(t[1],t[2]/100,t[3]/100,t[4]):vE.hasOwnProperty(e)?xE(vE[e]):e==="transparent"?new En(NaN,NaN,NaN,0):null}function xE(e){return new En(e>>16&255,e>>8&255,e&255,1)}function Lc(e,t,n,r){return r<=0&&(e=t=n=NaN),new En(e,t,n,r)}function uL(e){return e instanceof Ws||(e=Ls(e)),e?(e=e.rgb(),new En(e.r,e.g,e.b,e.opacity)):new En}function _v(e,t,n,r){return arguments.length===1?uL(e):new En(e,t,n,r??1)}function En(e,t,n,r){this.r=+e,this.g=+t,this.b=+n,this.opacity=+r}X0(En,_v,fC(Ws,{brighter(e){return e=e==null?Cf:Math.pow(Cf,e),new En(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Ns:Math.pow(Ns,e),new En(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new En(zi(this.r),zi(this.g),zi(this.b),kf(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:wE,formatHex:wE,formatHex8:cL,formatRgb:SE,toString:SE}));function wE(){return`#${ki(this.r)}${ki(this.g)}${ki(this.b)}`}function cL(){return`#${ki(this.r)}${ki(this.g)}${ki(this.b)}${ki((isNaN(this.opacity)?1:this.opacity)*255)}`}function SE(){const e=kf(this.opacity);return`${e===1?"rgb(":"rgba("}${zi(this.r)}, ${zi(this.g)}, ${zi(this.b)}${e===1?")":`, ${e})`}`}function kf(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function zi(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function ki(e){return e=zi(e),(e<16?"0":"")+e.toString(16)}function EE(e,t,n,r){return r<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new gr(e,t,n,r)}function dC(e){if(e instanceof gr)return new gr(e.h,e.s,e.l,e.opacity);if(e instanceof Ws||(e=Ls(e)),!e)return new gr;if(e instanceof gr)return e;e=e.rgb();var t=e.r/255,n=e.g/255,r=e.b/255,o=Math.min(t,n,r),l=Math.max(t,n,r),u=NaN,f=l-o,d=(l+o)/2;return f?(t===l?u=(n-r)/f+(n<r)*6:n===l?u=(r-t)/f+2:u=(t-n)/f+4,f/=d<.5?l+o:2-l-o,u*=60):f=d>0&&d<1?0:u,new gr(u,f,d,e.opacity)}function fL(e,t,n,r){return arguments.length===1?dC(e):new gr(e,t,n,r??1)}function gr(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}X0(gr,fL,fC(Ws,{brighter(e){return e=e==null?Cf:Math.pow(Cf,e),new gr(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Ns:Math.pow(Ns,e),new gr(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*t,o=2*n-r;return new En(Eg(e>=240?e-240:e+120,o,r),Eg(e,o,r),Eg(e<120?e+240:e-120,o,r),this.opacity)},clamp(){return new gr(AE(this.h),Bc(this.s),Bc(this.l),kf(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const e=kf(this.opacity);return`${e===1?"hsl(":"hsla("}${AE(this.h)}, ${Bc(this.s)*100}%, ${Bc(this.l)*100}%${e===1?")":`, ${e})`}`}}));function AE(e){return e=(e||0)%360,e<0?e+360:e}function Bc(e){return Math.max(0,Math.min(1,e||0))}function Eg(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}const V0=e=>()=>e;function dL(e,t){return function(n){return e+n*t}}function pL(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(r){return Math.pow(e+r*t,n)}}function hL(e){return(e=+e)==1?pC:function(t,n){return n-t?pL(t,n,e):V0(isNaN(t)?n:t)}}function pC(e,t){var n=t-e;return n?dL(e,n):V0(isNaN(e)?t:e)}const OE=(function e(t){var n=hL(t);function r(o,l){var u=n((o=_v(o)).r,(l=_v(l)).r),f=n(o.g,l.g),d=n(o.b,l.b),p=pC(o.opacity,l.opacity);return function(h){return o.r=u(h),o.g=f(h),o.b=d(h),o.opacity=p(h),o+""}}return r.gamma=e,r})(1);function mL(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,r=t.slice(),o;return function(l){for(o=0;o<n;++o)r[o]=e[o]*(1-l)+t[o]*l;return r}}function gL(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function vL(e,t){var n=t?t.length:0,r=e?Math.min(n,e.length):0,o=new Array(r),l=new Array(n),u;for(u=0;u<r;++u)o[u]=al(e[u],t[u]);for(;u<n;++u)l[u]=t[u];return function(f){for(u=0;u<r;++u)l[u]=o[u](f);return l}}function yL(e,t){var n=new Date;return e=+e,t=+t,function(r){return n.setTime(e*(1-r)+t*r),n}}function Mf(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function bL(e,t){var n={},r={},o;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(o in t)o in e?n[o]=al(e[o],t[o]):r[o]=t[o];return function(l){for(o in n)r[o]=n[o](l);return r}}var Pv=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Ag=new RegExp(Pv.source,"g");function xL(e){return function(){return e}}function wL(e){return function(t){return e(t)+""}}function SL(e,t){var n=Pv.lastIndex=Ag.lastIndex=0,r,o,l,u=-1,f=[],d=[];for(e=e+"",t=t+"";(r=Pv.exec(e))&&(o=Ag.exec(t));)(l=o.index)>n&&(l=t.slice(n,l),f[u]?f[u]+=l:f[++u]=l),(r=r[0])===(o=o[0])?f[u]?f[u]+=o:f[++u]=o:(f[++u]=null,d.push({i:u,x:Mf(r,o)})),n=Ag.lastIndex;return n<t.length&&(l=t.slice(n),f[u]?f[u]+=l:f[++u]=l),f.length<2?d[0]?wL(d[0].x):xL(t):(t=d.length,function(p){for(var h=0,g;h<t;++h)f[(g=d[h]).i]=g.x(p);return f.join("")})}function al(e,t){var n=typeof t,r;return t==null||n==="boolean"?V0(t):(n==="number"?Mf:n==="string"?(r=Ls(t))?(t=r,OE):SL:t instanceof Ls?OE:t instanceof Date?yL:gL(t)?mL:Array.isArray(t)?vL:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?bL:Mf)(e,t)}function F0(e,t){return e=+e,t=+t,function(n){return Math.round(e*(1-n)+t*n)}}function EL(e,t){t===void 0&&(t=e,e=al);for(var n=0,r=t.length-1,o=t[0],l=new Array(r<0?0:r);n<r;)l[n]=e(o,o=t[++n]);return function(u){var f=Math.max(0,Math.min(r-1,Math.floor(u*=r)));return l[f](u-f)}}function AL(e){return function(){return e}}function _f(e){return+e}var jE=[0,1];function cn(e){return e}function Dv(e,t){return(t-=e=+e)?function(n){return(n-e)/t}:AL(isNaN(t)?NaN:.5)}function OL(e,t){var n;return e>t&&(n=e,e=t,t=n),function(r){return Math.max(e,Math.min(t,r))}}function jL(e,t,n){var r=e[0],o=e[1],l=t[0],u=t[1];return o<r?(r=Dv(o,r),l=n(u,l)):(r=Dv(r,o),l=n(l,u)),function(f){return l(r(f))}}function TL(e,t,n){var r=Math.min(e.length,t.length)-1,o=new Array(r),l=new Array(r),u=-1;for(e[r]<e[0]&&(e=e.slice().reverse(),t=t.slice().reverse());++u<r;)o[u]=Dv(e[u],e[u+1]),l[u]=n(t[u],t[u+1]);return function(f){var d=Fs(e,f,1,r)-1;return l[d](o[d](f))}}function Zs(e,t){return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())}function Ed(){var e=jE,t=jE,n=al,r,o,l,u=cn,f,d,p;function h(){var y=Math.min(e.length,t.length);return u!==cn&&(u=OL(e[0],e[y-1])),f=y>2?TL:jL,d=p=null,g}function g(y){return y==null||isNaN(y=+y)?l:(d||(d=f(e.map(r),t,n)))(r(u(y)))}return g.invert=function(y){return u(o((p||(p=f(t,e.map(r),Mf)))(y)))},g.domain=function(y){return arguments.length?(e=Array.from(y,_f),h()):e.slice()},g.range=function(y){return arguments.length?(t=Array.from(y),h()):t.slice()},g.rangeRound=function(y){return t=Array.from(y),n=F0,h()},g.clamp=function(y){return arguments.length?(u=y?!0:cn,h()):u!==cn},g.interpolate=function(y){return arguments.length?(n=y,h()):n},g.unknown=function(y){return arguments.length?(l=y,g):l},function(y,w){return r=y,o=w,h()}}function W0(){return Ed()(cn,cn)}function CL(e){return Math.abs(e=Math.round(e))>=1e21?e.toLocaleString("en").replace(/,/g,""):e.toString(10)}function Pf(e,t){if((n=(e=t?e.toExponential(t-1):e.toExponential()).indexOf("e"))<0)return null;var n,r=e.slice(0,n);return[r.length>1?r[0]+r.slice(2):r,+e.slice(n+1)]}function Wo(e){return e=Pf(Math.abs(e)),e?e[1]:NaN}function kL(e,t){return function(n,r){for(var o=n.length,l=[],u=0,f=e[0],d=0;o>0&&f>0&&(d+f+1>r&&(f=Math.max(1,r-d)),l.push(n.substring(o-=f,o+f)),!((d+=f+1)>r));)f=e[u=(u+1)%e.length];return l.reverse().join(t)}}function ML(e){return function(t){return t.replace(/[0-9]/g,function(n){return e[+n]})}}var _L=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function Bs(e){if(!(t=_L.exec(e)))throw new Error("invalid format: "+e);var t;return new Z0({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}Bs.prototype=Z0.prototype;function Z0(e){this.fill=e.fill===void 0?" ":e.fill+"",this.align=e.align===void 0?">":e.align+"",this.sign=e.sign===void 0?"-":e.sign+"",this.symbol=e.symbol===void 0?"":e.symbol+"",this.zero=!!e.zero,this.width=e.width===void 0?void 0:+e.width,this.comma=!!e.comma,this.precision=e.precision===void 0?void 0:+e.precision,this.trim=!!e.trim,this.type=e.type===void 0?"":e.type+""}Z0.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function PL(e){e:for(var t=e.length,n=1,r=-1,o;n<t;++n)switch(e[n]){case".":r=o=n;break;case"0":r===0&&(r=n),o=n;break;default:if(!+e[n])break e;r>0&&(r=0);break}return r>0?e.slice(0,r)+e.slice(o+1):e}var hC;function DL(e,t){var n=Pf(e,t);if(!n)return e+"";var r=n[0],o=n[1],l=o-(hC=Math.max(-8,Math.min(8,Math.floor(o/3)))*3)+1,u=r.length;return l===u?r:l>u?r+new Array(l-u+1).join("0"):l>0?r.slice(0,l)+"."+r.slice(l):"0."+new Array(1-l).join("0")+Pf(e,Math.max(0,t+l-1))[0]}function TE(e,t){var n=Pf(e,t);if(!n)return e+"";var r=n[0],o=n[1];return o<0?"0."+new Array(-o).join("0")+r:r.length>o+1?r.slice(0,o+1)+"."+r.slice(o+1):r+new Array(o-r.length+2).join("0")}const CE={"%":(e,t)=>(e*100).toFixed(t),b:e=>Math.round(e).toString(2),c:e=>e+"",d:CL,e:(e,t)=>e.toExponential(t),f:(e,t)=>e.toFixed(t),g:(e,t)=>e.toPrecision(t),o:e=>Math.round(e).toString(8),p:(e,t)=>TE(e*100,t),r:TE,s:DL,X:e=>Math.round(e).toString(16).toUpperCase(),x:e=>Math.round(e).toString(16)};function kE(e){return e}var ME=Array.prototype.map,_E=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function zL(e){var t=e.grouping===void 0||e.thousands===void 0?kE:kL(ME.call(e.grouping,Number),e.thousands+""),n=e.currency===void 0?"":e.currency[0]+"",r=e.currency===void 0?"":e.currency[1]+"",o=e.decimal===void 0?".":e.decimal+"",l=e.numerals===void 0?kE:ML(ME.call(e.numerals,String)),u=e.percent===void 0?"%":e.percent+"",f=e.minus===void 0?"−":e.minus+"",d=e.nan===void 0?"NaN":e.nan+"";function p(g){g=Bs(g);var y=g.fill,w=g.align,E=g.sign,S=g.symbol,A=g.zero,T=g.width,M=g.comma,k=g.precision,P=g.trim,_=g.type;_==="n"?(M=!0,_="g"):CE[_]||(k===void 0&&(k=12),P=!0,_="g"),(A||y==="0"&&w==="=")&&(A=!0,y="0",w="=");var z=S==="$"?n:S==="#"&&/[boxX]/.test(_)?"0"+_.toLowerCase():"",R=S==="$"?r:/[%p]/.test(_)?u:"",q=CE[_],J=/[defgprs%]/.test(_);k=k===void 0?6:/[gprs]/.test(_)?Math.max(1,Math.min(21,k)):Math.max(0,Math.min(20,k));function re(K){var V=z,ue=R,fe,ge,$;if(_==="c")ue=q(K)+ue,K="";else{K=+K;var G=K<0||1/K<0;if(K=isNaN(K)?d:q(Math.abs(K),k),P&&(K=PL(K)),G&&+K==0&&E!=="+"&&(G=!1),V=(G?E==="("?E:f:E==="-"||E==="("?"":E)+V,ue=(_==="s"?_E[8+hC/3]:"")+ue+(G&&E==="("?")":""),J){for(fe=-1,ge=K.length;++fe<ge;)if($=K.charCodeAt(fe),48>$||$>57){ue=($===46?o+K.slice(fe+1):K.slice(fe))+ue,K=K.slice(0,fe);break}}}M&&!A&&(K=t(K,1/0));var ie=V.length+K.length+ue.length,ce=ie<T?new Array(T-ie+1).join(y):"";switch(M&&A&&(K=t(ce+K,ce.length?T-ue.length:1/0),ce=""),w){case"<":K=V+K+ue+ce;break;case"=":K=V+ce+K+ue;break;case"^":K=ce.slice(0,ie=ce.length>>1)+V+K+ue+ce.slice(ie);break;default:K=ce+V+K+ue;break}return l(K)}return re.toString=function(){return g+""},re}function h(g,y){var w=p((g=Bs(g),g.type="f",g)),E=Math.max(-8,Math.min(8,Math.floor(Wo(y)/3)))*3,S=Math.pow(10,-E),A=_E[8+E/3];return function(T){return w(S*T)+A}}return{format:p,formatPrefix:h}}var Uc,Q0,mC;RL({thousands:",",grouping:[3],currency:["$",""]});function RL(e){return Uc=zL(e),Q0=Uc.format,mC=Uc.formatPrefix,Uc}function NL(e){return Math.max(0,-Wo(Math.abs(e)))}function $L(e,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(Wo(t)/3)))*3-Wo(Math.abs(e)))}function LL(e,t){return e=Math.abs(e),t=Math.abs(t)-e,Math.max(0,Wo(t)-Wo(e))+1}function gC(e,t,n,r){var o=kv(e,t,n),l;switch(r=Bs(r??",f"),r.type){case"s":{var u=Math.max(Math.abs(e),Math.abs(t));return r.precision==null&&!isNaN(l=$L(o,u))&&(r.precision=l),mC(r,u)}case"":case"e":case"g":case"p":case"r":{r.precision==null&&!isNaN(l=LL(o,Math.max(Math.abs(e),Math.abs(t))))&&(r.precision=l-(r.type==="e"));break}case"f":case"%":{r.precision==null&&!isNaN(l=NL(o))&&(r.precision=l-(r.type==="%")*2);break}}return Q0(r)}function ii(e){var t=e.domain;return e.ticks=function(n){var r=t();return Tv(r[0],r[r.length-1],n??10)},e.tickFormat=function(n,r){var o=t();return gC(o[0],o[o.length-1],n??10,r)},e.nice=function(n){n==null&&(n=10);var r=t(),o=0,l=r.length-1,u=r[o],f=r[l],d,p,h=10;for(f<u&&(p=u,u=f,f=p,p=o,o=l,l=p);h-- >0;){if(p=Cv(u,f,n),p===d)return r[o]=u,r[l]=f,t(r);if(p>0)u=Math.floor(u/p)*p,f=Math.ceil(f/p)*p;else if(p<0)u=Math.ceil(u*p)/p,f=Math.floor(f*p)/p;else break;d=p}return e},e}function vC(){var e=W0();return e.copy=function(){return Zs(e,vC())},lr.apply(e,arguments),ii(e)}function yC(e){var t;function n(r){return r==null||isNaN(r=+r)?t:r}return n.invert=n,n.domain=n.range=function(r){return arguments.length?(e=Array.from(r,_f),n):e.slice()},n.unknown=function(r){return arguments.length?(t=r,n):t},n.copy=function(){return yC(e).unknown(t)},e=arguments.length?Array.from(e,_f):[0,1],ii(n)}function bC(e,t){e=e.slice();var n=0,r=e.length-1,o=e[n],l=e[r],u;return l<o&&(u=n,n=r,r=u,u=o,o=l,l=u),e[n]=t.floor(o),e[r]=t.ceil(l),e}function PE(e){return Math.log(e)}function DE(e){return Math.exp(e)}function BL(e){return-Math.log(-e)}function UL(e){return-Math.exp(-e)}function IL(e){return isFinite(e)?+("1e"+e):e<0?0:e}function qL(e){return e===10?IL:e===Math.E?Math.exp:t=>Math.pow(e,t)}function HL(e){return e===Math.E?Math.log:e===10&&Math.log10||e===2&&Math.log2||(e=Math.log(e),t=>Math.log(t)/e)}function zE(e){return(t,n)=>-e(-t,n)}function J0(e){const t=e(PE,DE),n=t.domain;let r=10,o,l;function u(){return o=HL(r),l=qL(r),n()[0]<0?(o=zE(o),l=zE(l),e(BL,UL)):e(PE,DE),t}return t.base=function(f){return arguments.length?(r=+f,u()):r},t.domain=function(f){return arguments.length?(n(f),u()):n()},t.ticks=f=>{const d=n();let p=d[0],h=d[d.length-1];const g=h<p;g&&([p,h]=[h,p]);let y=o(p),w=o(h),E,S;const A=f==null?10:+f;let T=[];if(!(r%1)&&w-y<A){if(y=Math.floor(y),w=Math.ceil(w),p>0){for(;y<=w;++y)for(E=1;E<r;++E)if(S=y<0?E/l(-y):E*l(y),!(S<p)){if(S>h)break;T.push(S)}}else for(;y<=w;++y)for(E=r-1;E>=1;--E)if(S=y>0?E/l(-y):E*l(y),!(S<p)){if(S>h)break;T.push(S)}T.length*2<A&&(T=Tv(p,h,A))}else T=Tv(y,w,Math.min(w-y,A)).map(l);return g?T.reverse():T},t.tickFormat=(f,d)=>{if(f==null&&(f=10),d==null&&(d=r===10?"s":","),typeof d!="function"&&(!(r%1)&&(d=Bs(d)).precision==null&&(d.trim=!0),d=Q0(d)),f===1/0)return d;const p=Math.max(1,r*f/t.ticks().length);return h=>{let g=h/l(Math.round(o(h)));return g*r<r-.5&&(g*=r),g<=p?d(h):""}},t.nice=()=>n(bC(n(),{floor:f=>l(Math.floor(o(f))),ceil:f=>l(Math.ceil(o(f)))})),t}function xC(){const e=J0(Ed()).domain([1,10]);return e.copy=()=>Zs(e,xC()).base(e.base()),lr.apply(e,arguments),e}function RE(e){return function(t){return Math.sign(t)*Math.log1p(Math.abs(t/e))}}function NE(e){return function(t){return Math.sign(t)*Math.expm1(Math.abs(t))*e}}function ey(e){var t=1,n=e(RE(t),NE(t));return n.constant=function(r){return arguments.length?e(RE(t=+r),NE(t)):t},ii(n)}function wC(){var e=ey(Ed());return e.copy=function(){return Zs(e,wC()).constant(e.constant())},lr.apply(e,arguments)}function $E(e){return function(t){return t<0?-Math.pow(-t,e):Math.pow(t,e)}}function YL(e){return e<0?-Math.sqrt(-e):Math.sqrt(e)}function KL(e){return e<0?-e*e:e*e}function ty(e){var t=e(cn,cn),n=1;function r(){return n===1?e(cn,cn):n===.5?e(YL,KL):e($E(n),$E(1/n))}return t.exponent=function(o){return arguments.length?(n=+o,r()):n},ii(t)}function ny(){var e=ty(Ed());return e.copy=function(){return Zs(e,ny()).exponent(e.exponent())},lr.apply(e,arguments),e}function GL(){return ny.apply(null,arguments).exponent(.5)}function LE(e){return Math.sign(e)*e*e}function XL(e){return Math.sign(e)*Math.sqrt(Math.abs(e))}function SC(){var e=W0(),t=[0,1],n=!1,r;function o(l){var u=XL(e(l));return isNaN(u)?r:n?Math.round(u):u}return o.invert=function(l){return e.invert(LE(l))},o.domain=function(l){return arguments.length?(e.domain(l),o):e.domain()},o.range=function(l){return arguments.length?(e.range((t=Array.from(l,_f)).map(LE)),o):t.slice()},o.rangeRound=function(l){return o.range(l).round(!0)},o.round=function(l){return arguments.length?(n=!!l,o):n},o.clamp=function(l){return arguments.length?(e.clamp(l),o):e.clamp()},o.unknown=function(l){return arguments.length?(r=l,o):r},o.copy=function(){return SC(e.domain(),t).round(n).clamp(e.clamp()).unknown(r)},lr.apply(o,arguments),ii(o)}function EC(){var e=[],t=[],n=[],r;function o(){var u=0,f=Math.max(1,t.length);for(n=new Array(f-1);++u<f;)n[u-1]=Z7(e,u/f);return l}function l(u){return u==null||isNaN(u=+u)?r:t[Fs(n,u)]}return l.invertExtent=function(u){var f=t.indexOf(u);return f<0?[NaN,NaN]:[f>0?n[f-1]:e[0],f<n.length?n[f]:e[e.length-1]]},l.domain=function(u){if(!arguments.length)return e.slice();e=[];for(let f of u)f!=null&&!isNaN(f=+f)&&e.push(f);return e.sort(Za),o()},l.range=function(u){return arguments.length?(t=Array.from(u),o()):t.slice()},l.unknown=function(u){return arguments.length?(r=u,l):r},l.quantiles=function(){return n.slice()},l.copy=function(){return EC().domain(e).range(t).unknown(r)},lr.apply(l,arguments)}function AC(){var e=0,t=1,n=1,r=[.5],o=[0,1],l;function u(d){return d!=null&&d<=d?o[Fs(r,d,0,n)]:l}function f(){var d=-1;for(r=new Array(n);++d<n;)r[d]=((d+1)*t-(d-n)*e)/(n+1);return u}return u.domain=function(d){return arguments.length?([e,t]=d,e=+e,t=+t,f()):[e,t]},u.range=function(d){return arguments.length?(n=(o=Array.from(d)).length-1,f()):o.slice()},u.invertExtent=function(d){var p=o.indexOf(d);return p<0?[NaN,NaN]:p<1?[e,r[0]]:p>=n?[r[n-1],t]:[r[p-1],r[p]]},u.unknown=function(d){return arguments.length&&(l=d),u},u.thresholds=function(){return r.slice()},u.copy=function(){return AC().domain([e,t]).range(o).unknown(l)},lr.apply(ii(u),arguments)}function OC(){var e=[.5],t=[0,1],n,r=1;function o(l){return l!=null&&l<=l?t[Fs(e,l,0,r)]:n}return o.domain=function(l){return arguments.length?(e=Array.from(l),r=Math.min(e.length,t.length-1),o):e.slice()},o.range=function(l){return arguments.length?(t=Array.from(l),r=Math.min(e.length,t.length-1),o):t.slice()},o.invertExtent=function(l){var u=t.indexOf(l);return[e[u-1],e[u]]},o.unknown=function(l){return arguments.length?(n=l,o):n},o.copy=function(){return OC().domain(e).range(t).unknown(n)},lr.apply(o,arguments)}const Og=new Date,jg=new Date;function zt(e,t,n,r){function o(l){return e(l=arguments.length===0?new Date:new Date(+l)),l}return o.floor=l=>(e(l=new Date(+l)),l),o.ceil=l=>(e(l=new Date(l-1)),t(l,1),e(l),l),o.round=l=>{const u=o(l),f=o.ceil(l);return l-u<f-l?u:f},o.offset=(l,u)=>(t(l=new Date(+l),u==null?1:Math.floor(u)),l),o.range=(l,u,f)=>{const d=[];if(l=o.ceil(l),f=f==null?1:Math.floor(f),!(l<u)||!(f>0))return d;let p;do d.push(p=new Date(+l)),t(l,f),e(l);while(p<l&&l<u);return d},o.filter=l=>zt(u=>{if(u>=u)for(;e(u),!l(u);)u.setTime(u-1)},(u,f)=>{if(u>=u)if(f<0)for(;++f<=0;)for(;t(u,-1),!l(u););else for(;--f>=0;)for(;t(u,1),!l(u););}),n&&(o.count=(l,u)=>(Og.setTime(+l),jg.setTime(+u),e(Og),e(jg),Math.floor(n(Og,jg))),o.every=l=>(l=Math.floor(l),!isFinite(l)||!(l>0)?null:l>1?o.filter(r?u=>r(u)%l===0:u=>o.count(0,u)%l===0):o)),o}const Df=zt(()=>{},(e,t)=>{e.setTime(+e+t)},(e,t)=>t-e);Df.every=e=>(e=Math.floor(e),!isFinite(e)||!(e>0)?null:e>1?zt(t=>{t.setTime(Math.floor(t/e)*e)},(t,n)=>{t.setTime(+t+n*e)},(t,n)=>(n-t)/e):Df);Df.range;const ia=1e3,rr=ia*60,oa=rr*60,pa=oa*24,ry=pa*7,BE=pa*30,Tg=pa*365,Mi=zt(e=>{e.setTime(e-e.getMilliseconds())},(e,t)=>{e.setTime(+e+t*ia)},(e,t)=>(t-e)/ia,e=>e.getUTCSeconds());Mi.range;const ay=zt(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*ia)},(e,t)=>{e.setTime(+e+t*rr)},(e,t)=>(t-e)/rr,e=>e.getMinutes());ay.range;const iy=zt(e=>{e.setUTCSeconds(0,0)},(e,t)=>{e.setTime(+e+t*rr)},(e,t)=>(t-e)/rr,e=>e.getUTCMinutes());iy.range;const oy=zt(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*ia-e.getMinutes()*rr)},(e,t)=>{e.setTime(+e+t*oa)},(e,t)=>(t-e)/oa,e=>e.getHours());oy.range;const ly=zt(e=>{e.setUTCMinutes(0,0,0)},(e,t)=>{e.setTime(+e+t*oa)},(e,t)=>(t-e)/oa,e=>e.getUTCHours());ly.range;const Qs=zt(e=>e.setHours(0,0,0,0),(e,t)=>e.setDate(e.getDate()+t),(e,t)=>(t-e-(t.getTimezoneOffset()-e.getTimezoneOffset())*rr)/pa,e=>e.getDate()-1);Qs.range;const Ad=zt(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/pa,e=>e.getUTCDate()-1);Ad.range;const jC=zt(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/pa,e=>Math.floor(e/pa));jC.range;function Ki(e){return zt(t=>{t.setDate(t.getDate()-(t.getDay()+7-e)%7),t.setHours(0,0,0,0)},(t,n)=>{t.setDate(t.getDate()+n*7)},(t,n)=>(n-t-(n.getTimezoneOffset()-t.getTimezoneOffset())*rr)/ry)}const Od=Ki(0),zf=Ki(1),VL=Ki(2),FL=Ki(3),Zo=Ki(4),WL=Ki(5),ZL=Ki(6);Od.range;zf.range;VL.range;FL.range;Zo.range;WL.range;ZL.range;function Gi(e){return zt(t=>{t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+7-e)%7),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCDate(t.getUTCDate()+n*7)},(t,n)=>(n-t)/ry)}const jd=Gi(0),Rf=Gi(1),QL=Gi(2),JL=Gi(3),Qo=Gi(4),e9=Gi(5),t9=Gi(6);jd.range;Rf.range;QL.range;JL.range;Qo.range;e9.range;t9.range;const sy=zt(e=>{e.setDate(1),e.setHours(0,0,0,0)},(e,t)=>{e.setMonth(e.getMonth()+t)},(e,t)=>t.getMonth()-e.getMonth()+(t.getFullYear()-e.getFullYear())*12,e=>e.getMonth());sy.range;const uy=zt(e=>{e.setUTCDate(1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCMonth(e.getUTCMonth()+t)},(e,t)=>t.getUTCMonth()-e.getUTCMonth()+(t.getUTCFullYear()-e.getUTCFullYear())*12,e=>e.getUTCMonth());uy.range;const ha=zt(e=>{e.setMonth(0,1),e.setHours(0,0,0,0)},(e,t)=>{e.setFullYear(e.getFullYear()+t)},(e,t)=>t.getFullYear()-e.getFullYear(),e=>e.getFullYear());ha.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:zt(t=>{t.setFullYear(Math.floor(t.getFullYear()/e)*e),t.setMonth(0,1),t.setHours(0,0,0,0)},(t,n)=>{t.setFullYear(t.getFullYear()+n*e)});ha.range;const ma=zt(e=>{e.setUTCMonth(0,1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCFullYear(e.getUTCFullYear()+t)},(e,t)=>t.getUTCFullYear()-e.getUTCFullYear(),e=>e.getUTCFullYear());ma.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:zt(t=>{t.setUTCFullYear(Math.floor(t.getUTCFullYear()/e)*e),t.setUTCMonth(0,1),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCFullYear(t.getUTCFullYear()+n*e)});ma.range;function TC(e,t,n,r,o,l){const u=[[Mi,1,ia],[Mi,5,5*ia],[Mi,15,15*ia],[Mi,30,30*ia],[l,1,rr],[l,5,5*rr],[l,15,15*rr],[l,30,30*rr],[o,1,oa],[o,3,3*oa],[o,6,6*oa],[o,12,12*oa],[r,1,pa],[r,2,2*pa],[n,1,ry],[t,1,BE],[t,3,3*BE],[e,1,Tg]];function f(p,h,g){const y=h<p;y&&([p,h]=[h,p]);const w=g&&typeof g.range=="function"?g:d(p,h,g),E=w?w.range(p,+h+1):[];return y?E.reverse():E}function d(p,h,g){const y=Math.abs(h-p)/g,w=Y0(([,,A])=>A).right(u,y);if(w===u.length)return e.every(kv(p/Tg,h/Tg,g));if(w===0)return Df.every(Math.max(kv(p,h,g),1));const[E,S]=u[y/u[w-1][2]<u[w][2]/y?w-1:w];return E.every(S)}return[f,d]}const[n9,r9]=TC(ma,uy,jd,jC,ly,iy),[a9,i9]=TC(ha,sy,Od,Qs,oy,ay);function Cg(e){if(0<=e.y&&e.y<100){var t=new Date(-1,e.m,e.d,e.H,e.M,e.S,e.L);return t.setFullYear(e.y),t}return new Date(e.y,e.m,e.d,e.H,e.M,e.S,e.L)}function kg(e){if(0<=e.y&&e.y<100){var t=new Date(Date.UTC(-1,e.m,e.d,e.H,e.M,e.S,e.L));return t.setUTCFullYear(e.y),t}return new Date(Date.UTC(e.y,e.m,e.d,e.H,e.M,e.S,e.L))}function ys(e,t,n){return{y:e,m:t,d:n,H:0,M:0,S:0,L:0}}function o9(e){var t=e.dateTime,n=e.date,r=e.time,o=e.periods,l=e.days,u=e.shortDays,f=e.months,d=e.shortMonths,p=bs(o),h=xs(o),g=bs(l),y=xs(l),w=bs(u),E=xs(u),S=bs(f),A=xs(f),T=bs(d),M=xs(d),k={a:G,A:ie,b:ce,B:Se,c:null,d:KE,e:KE,f:k9,g:B9,G:I9,H:j9,I:T9,j:C9,L:CC,m:M9,M:_9,p:Ue,q:we,Q:VE,s:FE,S:P9,u:D9,U:z9,V:R9,w:N9,W:$9,x:null,X:null,y:L9,Y:U9,Z:q9,"%":XE},P={a:ke,A:Le,b:Ie,B:At,c:null,d:GE,e:GE,f:G9,g:nB,G:aB,H:H9,I:Y9,j:K9,L:MC,m:X9,M:V9,p:In,q:qn,Q:VE,s:FE,S:F9,u:W9,U:Z9,V:Q9,w:J9,W:eB,x:null,X:null,y:tB,Y:rB,Z:iB,"%":XE},_={a:re,A:K,b:V,B:ue,c:fe,d:HE,e:HE,f:S9,g:qE,G:IE,H:YE,I:YE,j:y9,L:w9,m:v9,M:b9,p:J,q:g9,Q:A9,s:O9,S:x9,u:f9,U:d9,V:p9,w:c9,W:h9,x:ge,X:$,y:qE,Y:IE,Z:m9,"%":E9};k.x=z(n,k),k.X=z(r,k),k.c=z(t,k),P.x=z(n,P),P.X=z(r,P),P.c=z(t,P);function z(ne,Te){return function(Me){var ae=[],lt=-1,ze=0,yt=ne.length,kt,st,X;for(Me instanceof Date||(Me=new Date(+Me));++lt<yt;)ne.charCodeAt(lt)===37&&(ae.push(ne.slice(ze,lt)),(st=UE[kt=ne.charAt(++lt)])!=null?kt=ne.charAt(++lt):st=kt==="e"?" ":"0",(X=Te[kt])&&(kt=X(Me,st)),ae.push(kt),ze=lt+1);return ae.push(ne.slice(ze,lt)),ae.join("")}}function R(ne,Te){return function(Me){var ae=ys(1900,void 0,1),lt=q(ae,ne,Me+="",0),ze,yt;if(lt!=Me.length)return null;if("Q"in ae)return new Date(ae.Q);if("s"in ae)return new Date(ae.s*1e3+("L"in ae?ae.L:0));if(Te&&!("Z"in ae)&&(ae.Z=0),"p"in ae&&(ae.H=ae.H%12+ae.p*12),ae.m===void 0&&(ae.m="q"in ae?ae.q:0),"V"in ae){if(ae.V<1||ae.V>53)return null;"w"in ae||(ae.w=1),"Z"in ae?(ze=kg(ys(ae.y,0,1)),yt=ze.getUTCDay(),ze=yt>4||yt===0?Rf.ceil(ze):Rf(ze),ze=Ad.offset(ze,(ae.V-1)*7),ae.y=ze.getUTCFullYear(),ae.m=ze.getUTCMonth(),ae.d=ze.getUTCDate()+(ae.w+6)%7):(ze=Cg(ys(ae.y,0,1)),yt=ze.getDay(),ze=yt>4||yt===0?zf.ceil(ze):zf(ze),ze=Qs.offset(ze,(ae.V-1)*7),ae.y=ze.getFullYear(),ae.m=ze.getMonth(),ae.d=ze.getDate()+(ae.w+6)%7)}else("W"in ae||"U"in ae)&&("w"in ae||(ae.w="u"in ae?ae.u%7:"W"in ae?1:0),yt="Z"in ae?kg(ys(ae.y,0,1)).getUTCDay():Cg(ys(ae.y,0,1)).getDay(),ae.m=0,ae.d="W"in ae?(ae.w+6)%7+ae.W*7-(yt+5)%7:ae.w+ae.U*7-(yt+6)%7);return"Z"in ae?(ae.H+=ae.Z/100|0,ae.M+=ae.Z%100,kg(ae)):Cg(ae)}}function q(ne,Te,Me,ae){for(var lt=0,ze=Te.length,yt=Me.length,kt,st;lt<ze;){if(ae>=yt)return-1;if(kt=Te.charCodeAt(lt++),kt===37){if(kt=Te.charAt(lt++),st=_[kt in UE?Te.charAt(lt++):kt],!st||(ae=st(ne,Me,ae))<0)return-1}else if(kt!=Me.charCodeAt(ae++))return-1}return ae}function J(ne,Te,Me){var ae=p.exec(Te.slice(Me));return ae?(ne.p=h.get(ae[0].toLowerCase()),Me+ae[0].length):-1}function re(ne,Te,Me){var ae=w.exec(Te.slice(Me));return ae?(ne.w=E.get(ae[0].toLowerCase()),Me+ae[0].length):-1}function K(ne,Te,Me){var ae=g.exec(Te.slice(Me));return ae?(ne.w=y.get(ae[0].toLowerCase()),Me+ae[0].length):-1}function V(ne,Te,Me){var ae=T.exec(Te.slice(Me));return ae?(ne.m=M.get(ae[0].toLowerCase()),Me+ae[0].length):-1}function ue(ne,Te,Me){var ae=S.exec(Te.slice(Me));return ae?(ne.m=A.get(ae[0].toLowerCase()),Me+ae[0].length):-1}function fe(ne,Te,Me){return q(ne,t,Te,Me)}function ge(ne,Te,Me){return q(ne,n,Te,Me)}function $(ne,Te,Me){return q(ne,r,Te,Me)}function G(ne){return u[ne.getDay()]}function ie(ne){return l[ne.getDay()]}function ce(ne){return d[ne.getMonth()]}function Se(ne){return f[ne.getMonth()]}function Ue(ne){return o[+(ne.getHours()>=12)]}function we(ne){return 1+~~(ne.getMonth()/3)}function ke(ne){return u[ne.getUTCDay()]}function Le(ne){return l[ne.getUTCDay()]}function Ie(ne){return d[ne.getUTCMonth()]}function At(ne){return f[ne.getUTCMonth()]}function In(ne){return o[+(ne.getUTCHours()>=12)]}function qn(ne){return 1+~~(ne.getUTCMonth()/3)}return{format:function(ne){var Te=z(ne+="",k);return Te.toString=function(){return ne},Te},parse:function(ne){var Te=R(ne+="",!1);return Te.toString=function(){return ne},Te},utcFormat:function(ne){var Te=z(ne+="",P);return Te.toString=function(){return ne},Te},utcParse:function(ne){var Te=R(ne+="",!0);return Te.toString=function(){return ne},Te}}}var UE={"-":"",_:" ",0:"0"},Kt=/^\s*\d+/,l9=/^%/,s9=/[\\^$*+?|[\]().{}]/g;function He(e,t,n){var r=e<0?"-":"",o=(r?-e:e)+"",l=o.length;return r+(l<n?new Array(n-l+1).join(t)+o:o)}function u9(e){return e.replace(s9,"\\$&")}function bs(e){return new RegExp("^(?:"+e.map(u9).join("|")+")","i")}function xs(e){return new Map(e.map((t,n)=>[t.toLowerCase(),n]))}function c9(e,t,n){var r=Kt.exec(t.slice(n,n+1));return r?(e.w=+r[0],n+r[0].length):-1}function f9(e,t,n){var r=Kt.exec(t.slice(n,n+1));return r?(e.u=+r[0],n+r[0].length):-1}function d9(e,t,n){var r=Kt.exec(t.slice(n,n+2));return r?(e.U=+r[0],n+r[0].length):-1}function p9(e,t,n){var r=Kt.exec(t.slice(n,n+2));return r?(e.V=+r[0],n+r[0].length):-1}function h9(e,t,n){var r=Kt.exec(t.slice(n,n+2));return r?(e.W=+r[0],n+r[0].length):-1}function IE(e,t,n){var r=Kt.exec(t.slice(n,n+4));return r?(e.y=+r[0],n+r[0].length):-1}function qE(e,t,n){var r=Kt.exec(t.slice(n,n+2));return r?(e.y=+r[0]+(+r[0]>68?1900:2e3),n+r[0].length):-1}function m9(e,t,n){var r=/^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n,n+6));return r?(e.Z=r[1]?0:-(r[2]+(r[3]||"00")),n+r[0].length):-1}function g9(e,t,n){var r=Kt.exec(t.slice(n,n+1));return r?(e.q=r[0]*3-3,n+r[0].length):-1}function v9(e,t,n){var r=Kt.exec(t.slice(n,n+2));return r?(e.m=r[0]-1,n+r[0].length):-1}function HE(e,t,n){var r=Kt.exec(t.slice(n,n+2));return r?(e.d=+r[0],n+r[0].length):-1}function y9(e,t,n){var r=Kt.exec(t.slice(n,n+3));return r?(e.m=0,e.d=+r[0],n+r[0].length):-1}function YE(e,t,n){var r=Kt.exec(t.slice(n,n+2));return r?(e.H=+r[0],n+r[0].length):-1}function b9(e,t,n){var r=Kt.exec(t.slice(n,n+2));return r?(e.M=+r[0],n+r[0].length):-1}function x9(e,t,n){var r=Kt.exec(t.slice(n,n+2));return r?(e.S=+r[0],n+r[0].length):-1}function w9(e,t,n){var r=Kt.exec(t.slice(n,n+3));return r?(e.L=+r[0],n+r[0].length):-1}function S9(e,t,n){var r=Kt.exec(t.slice(n,n+6));return r?(e.L=Math.floor(r[0]/1e3),n+r[0].length):-1}function E9(e,t,n){var r=l9.exec(t.slice(n,n+1));return r?n+r[0].length:-1}function A9(e,t,n){var r=Kt.exec(t.slice(n));return r?(e.Q=+r[0],n+r[0].length):-1}function O9(e,t,n){var r=Kt.exec(t.slice(n));return r?(e.s=+r[0],n+r[0].length):-1}function KE(e,t){return He(e.getDate(),t,2)}function j9(e,t){return He(e.getHours(),t,2)}function T9(e,t){return He(e.getHours()%12||12,t,2)}function C9(e,t){return He(1+Qs.count(ha(e),e),t,3)}function CC(e,t){return He(e.getMilliseconds(),t,3)}function k9(e,t){return CC(e,t)+"000"}function M9(e,t){return He(e.getMonth()+1,t,2)}function _9(e,t){return He(e.getMinutes(),t,2)}function P9(e,t){return He(e.getSeconds(),t,2)}function D9(e){var t=e.getDay();return t===0?7:t}function z9(e,t){return He(Od.count(ha(e)-1,e),t,2)}function kC(e){var t=e.getDay();return t>=4||t===0?Zo(e):Zo.ceil(e)}function R9(e,t){return e=kC(e),He(Zo.count(ha(e),e)+(ha(e).getDay()===4),t,2)}function N9(e){return e.getDay()}function $9(e,t){return He(zf.count(ha(e)-1,e),t,2)}function L9(e,t){return He(e.getFullYear()%100,t,2)}function B9(e,t){return e=kC(e),He(e.getFullYear()%100,t,2)}function U9(e,t){return He(e.getFullYear()%1e4,t,4)}function I9(e,t){var n=e.getDay();return e=n>=4||n===0?Zo(e):Zo.ceil(e),He(e.getFullYear()%1e4,t,4)}function q9(e){var t=e.getTimezoneOffset();return(t>0?"-":(t*=-1,"+"))+He(t/60|0,"0",2)+He(t%60,"0",2)}function GE(e,t){return He(e.getUTCDate(),t,2)}function H9(e,t){return He(e.getUTCHours(),t,2)}function Y9(e,t){return He(e.getUTCHours()%12||12,t,2)}function K9(e,t){return He(1+Ad.count(ma(e),e),t,3)}function MC(e,t){return He(e.getUTCMilliseconds(),t,3)}function G9(e,t){return MC(e,t)+"000"}function X9(e,t){return He(e.getUTCMonth()+1,t,2)}function V9(e,t){return He(e.getUTCMinutes(),t,2)}function F9(e,t){return He(e.getUTCSeconds(),t,2)}function W9(e){var t=e.getUTCDay();return t===0?7:t}function Z9(e,t){return He(jd.count(ma(e)-1,e),t,2)}function _C(e){var t=e.getUTCDay();return t>=4||t===0?Qo(e):Qo.ceil(e)}function Q9(e,t){return e=_C(e),He(Qo.count(ma(e),e)+(ma(e).getUTCDay()===4),t,2)}function J9(e){return e.getUTCDay()}function eB(e,t){return He(Rf.count(ma(e)-1,e),t,2)}function tB(e,t){return He(e.getUTCFullYear()%100,t,2)}function nB(e,t){return e=_C(e),He(e.getUTCFullYear()%100,t,2)}function rB(e,t){return He(e.getUTCFullYear()%1e4,t,4)}function aB(e,t){var n=e.getUTCDay();return e=n>=4||n===0?Qo(e):Qo.ceil(e),He(e.getUTCFullYear()%1e4,t,4)}function iB(){return"+0000"}function XE(){return"%"}function VE(e){return+e}function FE(e){return Math.floor(+e/1e3)}var Lo,PC,DC;oB({dateTime:"%x, %X",date:"%-m/%-d/%Y",time:"%-I:%M:%S %p",periods:["AM","PM"],days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],shortDays:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],months:["January","February","March","April","May","June","July","August","September","October","November","December"],shortMonths:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]});function oB(e){return Lo=o9(e),PC=Lo.format,Lo.parse,DC=Lo.utcFormat,Lo.utcParse,Lo}function lB(e){return new Date(e)}function sB(e){return e instanceof Date?+e:+new Date(+e)}function cy(e,t,n,r,o,l,u,f,d,p){var h=W0(),g=h.invert,y=h.domain,w=p(".%L"),E=p(":%S"),S=p("%I:%M"),A=p("%I %p"),T=p("%a %d"),M=p("%b %d"),k=p("%B"),P=p("%Y");function _(z){return(d(z)<z?w:f(z)<z?E:u(z)<z?S:l(z)<z?A:r(z)<z?o(z)<z?T:M:n(z)<z?k:P)(z)}return h.invert=function(z){return new Date(g(z))},h.domain=function(z){return arguments.length?y(Array.from(z,sB)):y().map(lB)},h.ticks=function(z){var R=y();return e(R[0],R[R.length-1],z??10)},h.tickFormat=function(z,R){return R==null?_:p(R)},h.nice=function(z){var R=y();return(!z||typeof z.range!="function")&&(z=t(R[0],R[R.length-1],z??10)),z?y(bC(R,z)):h},h.copy=function(){return Zs(h,cy(e,t,n,r,o,l,u,f,d,p))},h}function uB(){return lr.apply(cy(a9,i9,ha,sy,Od,Qs,oy,ay,Mi,PC).domain([new Date(2e3,0,1),new Date(2e3,0,2)]),arguments)}function cB(){return lr.apply(cy(n9,r9,ma,uy,jd,Ad,ly,iy,Mi,DC).domain([Date.UTC(2e3,0,1),Date.UTC(2e3,0,2)]),arguments)}function Td(){var e=0,t=1,n,r,o,l,u=cn,f=!1,d;function p(g){return g==null||isNaN(g=+g)?d:u(o===0?.5:(g=(l(g)-n)*o,f?Math.max(0,Math.min(1,g)):g))}p.domain=function(g){return arguments.length?([e,t]=g,n=l(e=+e),r=l(t=+t),o=n===r?0:1/(r-n),p):[e,t]},p.clamp=function(g){return arguments.length?(f=!!g,p):f},p.interpolator=function(g){return arguments.length?(u=g,p):u};function h(g){return function(y){var w,E;return arguments.length?([w,E]=y,u=g(w,E),p):[u(0),u(1)]}}return p.range=h(al),p.rangeRound=h(F0),p.unknown=function(g){return arguments.length?(d=g,p):d},function(g){return l=g,n=g(e),r=g(t),o=n===r?0:1/(r-n),p}}function oi(e,t){return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown())}function zC(){var e=ii(Td()(cn));return e.copy=function(){return oi(e,zC())},ya.apply(e,arguments)}function RC(){var e=J0(Td()).domain([1,10]);return e.copy=function(){return oi(e,RC()).base(e.base())},ya.apply(e,arguments)}function NC(){var e=ey(Td());return e.copy=function(){return oi(e,NC()).constant(e.constant())},ya.apply(e,arguments)}function fy(){var e=ty(Td());return e.copy=function(){return oi(e,fy()).exponent(e.exponent())},ya.apply(e,arguments)}function fB(){return fy.apply(null,arguments).exponent(.5)}function $C(){var e=[],t=cn;function n(r){if(r!=null&&!isNaN(r=+r))return t((Fs(e,r,1)-1)/(e.length-1))}return n.domain=function(r){if(!arguments.length)return e.slice();e=[];for(let o of r)o!=null&&!isNaN(o=+o)&&e.push(o);return e.sort(Za),n},n.interpolator=function(r){return arguments.length?(t=r,n):t},n.range=function(){return e.map((r,o)=>t(o/(e.length-1)))},n.quantiles=function(r){return Array.from({length:r+1},(o,l)=>W7(e,l/r))},n.copy=function(){return $C(t).domain(e)},ya.apply(n,arguments)}function Cd(){var e=0,t=.5,n=1,r=1,o,l,u,f,d,p=cn,h,g=!1,y;function w(S){return isNaN(S=+S)?y:(S=.5+((S=+h(S))-l)*(r*S<r*l?f:d),p(g?Math.max(0,Math.min(1,S)):S))}w.domain=function(S){return arguments.length?([e,t,n]=S,o=h(e=+e),l=h(t=+t),u=h(n=+n),f=o===l?0:.5/(l-o),d=l===u?0:.5/(u-l),r=l<o?-1:1,w):[e,t,n]},w.clamp=function(S){return arguments.length?(g=!!S,w):g},w.interpolator=function(S){return arguments.length?(p=S,w):p};function E(S){return function(A){var T,M,k;return arguments.length?([T,M,k]=A,p=EL(S,[T,M,k]),w):[p(0),p(.5),p(1)]}}return w.range=E(al),w.rangeRound=E(F0),w.unknown=function(S){return arguments.length?(y=S,w):y},function(S){return h=S,o=S(e),l=S(t),u=S(n),f=o===l?0:.5/(l-o),d=l===u?0:.5/(u-l),r=l<o?-1:1,w}}function LC(){var e=ii(Cd()(cn));return e.copy=function(){return oi(e,LC())},ya.apply(e,arguments)}function BC(){var e=J0(Cd()).domain([.1,1,10]);return e.copy=function(){return oi(e,BC()).base(e.base())},ya.apply(e,arguments)}function UC(){var e=ey(Cd());return e.copy=function(){return oi(e,UC()).constant(e.constant())},ya.apply(e,arguments)}function dy(){var e=ty(Cd());return e.copy=function(){return oi(e,dy()).exponent(e.exponent())},ya.apply(e,arguments)}function dB(){return dy.apply(null,arguments).exponent(.5)}const js=Object.freeze(Object.defineProperty({__proto__:null,scaleBand:G0,scaleDiverging:LC,scaleDivergingLog:BC,scaleDivergingPow:dy,scaleDivergingSqrt:dB,scaleDivergingSymlog:UC,scaleIdentity:yC,scaleImplicit:Mv,scaleLinear:vC,scaleLog:xC,scaleOrdinal:K0,scalePoint:J7,scalePow:ny,scaleQuantile:EC,scaleQuantize:AC,scaleRadial:SC,scaleSequential:zC,scaleSequentialLog:RC,scaleSequentialPow:fy,scaleSequentialQuantile:$C,scaleSequentialSqrt:fB,scaleSequentialSymlog:NC,scaleSqrt:GL,scaleSymlog:wC,scaleThreshold:OC,scaleTime:uB,scaleUtc:cB,tickFormat:gC},Symbol.toStringTag,{value:"Module"}));var li=e=>e.chartData,pB=Y([li],e=>{var t=e.chartData!=null?e.chartData.length-1:0;return{chartData:e.chartData,computedData:e.computedData,dataEndIndex:t,dataStartIndex:0}}),kd=(e,t,n,r)=>r?pB(e):li(e);function Li(e){if(Array.isArray(e)&&e.length===2){var[t,n]=e;if(an(t)&&an(n))return!0}return!1}function WE(e,t,n){return n?e:[Math.min(e[0],t[0]),Math.max(e[1],t[1])]}function IC(e,t){if(t&&typeof e!="function"&&Array.isArray(e)&&e.length===2){var[n,r]=e,o,l;if(an(n))o=n;else if(typeof n=="function")return;if(an(r))l=r;else if(typeof r=="function")return;var u=[o,l];if(Li(u))return u}}function hB(e,t,n){if(!(!n&&t==null)){if(typeof e=="function"&&t!=null)try{var r=e(t,n);if(Li(r))return WE(r,t,n)}catch{}if(Array.isArray(e)&&e.length===2){var[o,l]=e,u,f;if(o==="auto")t!=null&&(u=Math.min(...t));else if(be(o))u=o;else if(typeof o=="function")try{t!=null&&(u=o(t?.[0]))}catch{}else if(typeof o=="string"&&R2.test(o)){var d=R2.exec(o);if(d==null||t==null)u=void 0;else{var p=+d[1];u=t[0]-p}}else u=t?.[0];if(l==="auto")t!=null&&(f=Math.max(...t));else if(be(l))f=l;else if(typeof l=="function")try{t!=null&&(f=l(t?.[1]))}catch{}else if(typeof l=="string"&&N2.test(l)){var h=N2.exec(l);if(h==null||t==null)f=void 0;else{var g=+h[1];f=t[1]+g}}else f=t?.[1];var y=[u,f];if(Li(y))return t==null?y:WE(y,t,n)}}}var il=1e9,mB={precision:20,rounding:4,toExpNeg:-7,toExpPos:21,LN10:"2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"},hy,pt=!0,or="[DecimalError] ",Ri=or+"Invalid argument: ",py=or+"Exponent out of range: ",ol=Math.floor,Ci=Math.pow,gB=/^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,$n,qt=1e7,ut=7,qC=9007199254740991,Nf=ol(qC/ut),pe={};pe.absoluteValue=pe.abs=function(){var e=new this.constructor(this);return e.s&&(e.s=1),e};pe.comparedTo=pe.cmp=function(e){var t,n,r,o,l=this;if(e=new l.constructor(e),l.s!==e.s)return l.s||-e.s;if(l.e!==e.e)return l.e>e.e^l.s<0?1:-1;for(r=l.d.length,o=e.d.length,t=0,n=r<o?r:o;t<n;++t)if(l.d[t]!==e.d[t])return l.d[t]>e.d[t]^l.s<0?1:-1;return r===o?0:r>o^l.s<0?1:-1};pe.decimalPlaces=pe.dp=function(){var e=this,t=e.d.length-1,n=(t-e.e)*ut;if(t=e.d[t],t)for(;t%10==0;t/=10)n--;return n<0?0:n};pe.dividedBy=pe.div=function(e){return ua(this,new this.constructor(e))};pe.dividedToIntegerBy=pe.idiv=function(e){var t=this,n=t.constructor;return at(ua(t,new n(e),0,1),n.precision)};pe.equals=pe.eq=function(e){return!this.cmp(e)};pe.exponent=function(){return Ct(this)};pe.greaterThan=pe.gt=function(e){return this.cmp(e)>0};pe.greaterThanOrEqualTo=pe.gte=function(e){return this.cmp(e)>=0};pe.isInteger=pe.isint=function(){return this.e>this.d.length-2};pe.isNegative=pe.isneg=function(){return this.s<0};pe.isPositive=pe.ispos=function(){return this.s>0};pe.isZero=function(){return this.s===0};pe.lessThan=pe.lt=function(e){return this.cmp(e)<0};pe.lessThanOrEqualTo=pe.lte=function(e){return this.cmp(e)<1};pe.logarithm=pe.log=function(e){var t,n=this,r=n.constructor,o=r.precision,l=o+5;if(e===void 0)e=new r(10);else if(e=new r(e),e.s<1||e.eq($n))throw Error(or+"NaN");if(n.s<1)throw Error(or+(n.s?"NaN":"-Infinity"));return n.eq($n)?new r(0):(pt=!1,t=ua(Us(n,l),Us(e,l),l),pt=!0,at(t,o))};pe.minus=pe.sub=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?KC(t,e):HC(t,(e.s=-e.s,e))};pe.modulo=pe.mod=function(e){var t,n=this,r=n.constructor,o=r.precision;if(e=new r(e),!e.s)throw Error(or+"NaN");return n.s?(pt=!1,t=ua(n,e,0,1).times(e),pt=!0,n.minus(t)):at(new r(n),o)};pe.naturalExponential=pe.exp=function(){return YC(this)};pe.naturalLogarithm=pe.ln=function(){return Us(this)};pe.negated=pe.neg=function(){var e=new this.constructor(this);return e.s=-e.s||0,e};pe.plus=pe.add=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?HC(t,e):KC(t,(e.s=-e.s,e))};pe.precision=pe.sd=function(e){var t,n,r,o=this;if(e!==void 0&&e!==!!e&&e!==1&&e!==0)throw Error(Ri+e);if(t=Ct(o)+1,r=o.d.length-1,n=r*ut+1,r=o.d[r],r){for(;r%10==0;r/=10)n--;for(r=o.d[0];r>=10;r/=10)n++}return e&&t>n?t:n};pe.squareRoot=pe.sqrt=function(){var e,t,n,r,o,l,u,f=this,d=f.constructor;if(f.s<1){if(!f.s)return new d(0);throw Error(or+"NaN")}for(e=Ct(f),pt=!1,o=Math.sqrt(+f),o==0||o==1/0?(t=_r(f.d),(t.length+e)%2==0&&(t+="0"),o=Math.sqrt(t),e=ol((e+1)/2)-(e<0||e%2),o==1/0?t="5e"+e:(t=o.toExponential(),t=t.slice(0,t.indexOf("e")+1)+e),r=new d(t)):r=new d(o.toString()),n=d.precision,o=u=n+3;;)if(l=r,r=l.plus(ua(f,l,u+2)).times(.5),_r(l.d).slice(0,u)===(t=_r(r.d)).slice(0,u)){if(t=t.slice(u-3,u+1),o==u&&t=="4999"){if(at(l,n+1,0),l.times(l).eq(f)){r=l;break}}else if(t!="9999")break;u+=4}return pt=!0,at(r,n)};pe.times=pe.mul=function(e){var t,n,r,o,l,u,f,d,p,h=this,g=h.constructor,y=h.d,w=(e=new g(e)).d;if(!h.s||!e.s)return new g(0);for(e.s*=h.s,n=h.e+e.e,d=y.length,p=w.length,d<p&&(l=y,y=w,w=l,u=d,d=p,p=u),l=[],u=d+p,r=u;r--;)l.push(0);for(r=p;--r>=0;){for(t=0,o=d+r;o>r;)f=l[o]+w[r]*y[o-r-1]+t,l[o--]=f%qt|0,t=f/qt|0;l[o]=(l[o]+t)%qt|0}for(;!l[--u];)l.pop();return t?++n:l.shift(),e.d=l,e.e=n,pt?at(e,g.precision):e};pe.toDecimalPlaces=pe.todp=function(e,t){var n=this,r=n.constructor;return n=new r(n),e===void 0?n:(Nr(e,0,il),t===void 0?t=r.rounding:Nr(t,0,8),at(n,e+Ct(n)+1,t))};pe.toExponential=function(e,t){var n,r=this,o=r.constructor;return e===void 0?n=Bi(r,!0):(Nr(e,0,il),t===void 0?t=o.rounding:Nr(t,0,8),r=at(new o(r),e+1,t),n=Bi(r,!0,e+1)),n};pe.toFixed=function(e,t){var n,r,o=this,l=o.constructor;return e===void 0?Bi(o):(Nr(e,0,il),t===void 0?t=l.rounding:Nr(t,0,8),r=at(new l(o),e+Ct(o)+1,t),n=Bi(r.abs(),!1,e+Ct(r)+1),o.isneg()&&!o.isZero()?"-"+n:n)};pe.toInteger=pe.toint=function(){var e=this,t=e.constructor;return at(new t(e),Ct(e)+1,t.rounding)};pe.toNumber=function(){return+this};pe.toPower=pe.pow=function(e){var t,n,r,o,l,u,f=this,d=f.constructor,p=12,h=+(e=new d(e));if(!e.s)return new d($n);if(f=new d(f),!f.s){if(e.s<1)throw Error(or+"Infinity");return f}if(f.eq($n))return f;if(r=d.precision,e.eq($n))return at(f,r);if(t=e.e,n=e.d.length-1,u=t>=n,l=f.s,u){if((n=h<0?-h:h)<=qC){for(o=new d($n),t=Math.ceil(r/ut+4),pt=!1;n%2&&(o=o.times(f),QE(o.d,t)),n=ol(n/2),n!==0;)f=f.times(f),QE(f.d,t);return pt=!0,e.s<0?new d($n).div(o):at(o,r)}}else if(l<0)throw Error(or+"NaN");return l=l<0&&e.d[Math.max(t,n)]&1?-1:1,f.s=1,pt=!1,o=e.times(Us(f,r+p)),pt=!0,o=YC(o),o.s=l,o};pe.toPrecision=function(e,t){var n,r,o=this,l=o.constructor;return e===void 0?(n=Ct(o),r=Bi(o,n<=l.toExpNeg||n>=l.toExpPos)):(Nr(e,1,il),t===void 0?t=l.rounding:Nr(t,0,8),o=at(new l(o),e,t),n=Ct(o),r=Bi(o,e<=n||n<=l.toExpNeg,e)),r};pe.toSignificantDigits=pe.tosd=function(e,t){var n=this,r=n.constructor;return e===void 0?(e=r.precision,t=r.rounding):(Nr(e,1,il),t===void 0?t=r.rounding:Nr(t,0,8)),at(new r(n),e,t)};pe.toString=pe.valueOf=pe.val=pe.toJSON=pe[Symbol.for("nodejs.util.inspect.custom")]=function(){var e=this,t=Ct(e),n=e.constructor;return Bi(e,t<=n.toExpNeg||t>=n.toExpPos)};function HC(e,t){var n,r,o,l,u,f,d,p,h=e.constructor,g=h.precision;if(!e.s||!t.s)return t.s||(t=new h(e)),pt?at(t,g):t;if(d=e.d,p=t.d,u=e.e,o=t.e,d=d.slice(),l=u-o,l){for(l<0?(r=d,l=-l,f=p.length):(r=p,o=u,f=d.length),u=Math.ceil(g/ut),f=u>f?u+1:f+1,l>f&&(l=f,r.length=1),r.reverse();l--;)r.push(0);r.reverse()}for(f=d.length,l=p.length,f-l<0&&(l=f,r=p,p=d,d=r),n=0;l;)n=(d[--l]=d[l]+p[l]+n)/qt|0,d[l]%=qt;for(n&&(d.unshift(n),++o),f=d.length;d[--f]==0;)d.pop();return t.d=d,t.e=o,pt?at(t,g):t}function Nr(e,t,n){if(e!==~~e||e<t||e>n)throw Error(Ri+e)}function _r(e){var t,n,r,o=e.length-1,l="",u=e[0];if(o>0){for(l+=u,t=1;t<o;t++)r=e[t]+"",n=ut-r.length,n&&(l+=Ga(n)),l+=r;u=e[t],r=u+"",n=ut-r.length,n&&(l+=Ga(n))}else if(u===0)return"0";for(;u%10===0;)u/=10;return l+u}var ua=(function(){function e(r,o){var l,u=0,f=r.length;for(r=r.slice();f--;)l=r[f]*o+u,r[f]=l%qt|0,u=l/qt|0;return u&&r.unshift(u),r}function t(r,o,l,u){var f,d;if(l!=u)d=l>u?1:-1;else for(f=d=0;f<l;f++)if(r[f]!=o[f]){d=r[f]>o[f]?1:-1;break}return d}function n(r,o,l){for(var u=0;l--;)r[l]-=u,u=r[l]<o[l]?1:0,r[l]=u*qt+r[l]-o[l];for(;!r[0]&&r.length>1;)r.shift()}return function(r,o,l,u){var f,d,p,h,g,y,w,E,S,A,T,M,k,P,_,z,R,q,J=r.constructor,re=r.s==o.s?1:-1,K=r.d,V=o.d;if(!r.s)return new J(r);if(!o.s)throw Error(or+"Division by zero");for(d=r.e-o.e,R=V.length,_=K.length,w=new J(re),E=w.d=[],p=0;V[p]==(K[p]||0);)++p;if(V[p]>(K[p]||0)&&--d,l==null?M=l=J.precision:u?M=l+(Ct(r)-Ct(o))+1:M=l,M<0)return new J(0);if(M=M/ut+2|0,p=0,R==1)for(h=0,V=V[0],M++;(p<_||h)&&M--;p++)k=h*qt+(K[p]||0),E[p]=k/V|0,h=k%V|0;else{for(h=qt/(V[0]+1)|0,h>1&&(V=e(V,h),K=e(K,h),R=V.length,_=K.length),P=R,S=K.slice(0,R),A=S.length;A<R;)S[A++]=0;q=V.slice(),q.unshift(0),z=V[0],V[1]>=qt/2&&++z;do h=0,f=t(V,S,R,A),f<0?(T=S[0],R!=A&&(T=T*qt+(S[1]||0)),h=T/z|0,h>1?(h>=qt&&(h=qt-1),g=e(V,h),y=g.length,A=S.length,f=t(g,S,y,A),f==1&&(h--,n(g,R<y?q:V,y))):(h==0&&(f=h=1),g=V.slice()),y=g.length,y<A&&g.unshift(0),n(S,g,A),f==-1&&(A=S.length,f=t(V,S,R,A),f<1&&(h++,n(S,R<A?q:V,A))),A=S.length):f===0&&(h++,S=[0]),E[p++]=h,f&&S[0]?S[A++]=K[P]||0:(S=[K[P]],A=1);while((P++<_||S[0]!==void 0)&&M--)}return E[0]||E.shift(),w.e=d,at(w,u?l+Ct(w)+1:l)}})();function YC(e,t){var n,r,o,l,u,f,d=0,p=0,h=e.constructor,g=h.precision;if(Ct(e)>16)throw Error(py+Ct(e));if(!e.s)return new h($n);for(pt=!1,f=g,u=new h(.03125);e.abs().gte(.1);)e=e.times(u),p+=5;for(r=Math.log(Ci(2,p))/Math.LN10*2+5|0,f+=r,n=o=l=new h($n),h.precision=f;;){if(o=at(o.times(e),f),n=n.times(++d),u=l.plus(ua(o,n,f)),_r(u.d).slice(0,f)===_r(l.d).slice(0,f)){for(;p--;)l=at(l.times(l),f);return h.precision=g,t==null?(pt=!0,at(l,g)):l}l=u}}function Ct(e){for(var t=e.e*ut,n=e.d[0];n>=10;n/=10)t++;return t}function Mg(e,t,n){if(t>e.LN10.sd())throw pt=!0,n&&(e.precision=n),Error(or+"LN10 precision limit exceeded");return at(new e(e.LN10),t)}function Ga(e){for(var t="";e--;)t+="0";return t}function Us(e,t){var n,r,o,l,u,f,d,p,h,g=1,y=10,w=e,E=w.d,S=w.constructor,A=S.precision;if(w.s<1)throw Error(or+(w.s?"NaN":"-Infinity"));if(w.eq($n))return new S(0);if(t==null?(pt=!1,p=A):p=t,w.eq(10))return t==null&&(pt=!0),Mg(S,p);if(p+=y,S.precision=p,n=_r(E),r=n.charAt(0),l=Ct(w),Math.abs(l)<15e14){for(;r<7&&r!=1||r==1&&n.charAt(1)>3;)w=w.times(e),n=_r(w.d),r=n.charAt(0),g++;l=Ct(w),r>1?(w=new S("0."+n),l++):w=new S(r+"."+n.slice(1))}else return d=Mg(S,p+2,A).times(l+""),w=Us(new S(r+"."+n.slice(1)),p-y).plus(d),S.precision=A,t==null?(pt=!0,at(w,A)):w;for(f=u=w=ua(w.minus($n),w.plus($n),p),h=at(w.times(w),p),o=3;;){if(u=at(u.times(h),p),d=f.plus(ua(u,new S(o),p)),_r(d.d).slice(0,p)===_r(f.d).slice(0,p))return f=f.times(2),l!==0&&(f=f.plus(Mg(S,p+2,A).times(l+""))),f=ua(f,new S(g),p),S.precision=A,t==null?(pt=!0,at(f,A)):f;f=d,o+=2}}function ZE(e,t){var n,r,o;for((n=t.indexOf("."))>-1&&(t=t.replace(".","")),(r=t.search(/e/i))>0?(n<0&&(n=r),n+=+t.slice(r+1),t=t.substring(0,r)):n<0&&(n=t.length),r=0;t.charCodeAt(r)===48;)++r;for(o=t.length;t.charCodeAt(o-1)===48;)--o;if(t=t.slice(r,o),t){if(o-=r,n=n-r-1,e.e=ol(n/ut),e.d=[],r=(n+1)%ut,n<0&&(r+=ut),r<o){for(r&&e.d.push(+t.slice(0,r)),o-=ut;r<o;)e.d.push(+t.slice(r,r+=ut));t=t.slice(r),r=ut-t.length}else r-=o;for(;r--;)t+="0";if(e.d.push(+t),pt&&(e.e>Nf||e.e<-Nf))throw Error(py+n)}else e.s=0,e.e=0,e.d=[0];return e}function at(e,t,n){var r,o,l,u,f,d,p,h,g=e.d;for(u=1,l=g[0];l>=10;l/=10)u++;if(r=t-u,r<0)r+=ut,o=t,p=g[h=0];else{if(h=Math.ceil((r+1)/ut),l=g.length,h>=l)return e;for(p=l=g[h],u=1;l>=10;l/=10)u++;r%=ut,o=r-ut+u}if(n!==void 0&&(l=Ci(10,u-o-1),f=p/l%10|0,d=t<0||g[h+1]!==void 0||p%l,d=n<4?(f||d)&&(n==0||n==(e.s<0?3:2)):f>5||f==5&&(n==4||d||n==6&&(r>0?o>0?p/Ci(10,u-o):0:g[h-1])%10&1||n==(e.s<0?8:7))),t<1||!g[0])return d?(l=Ct(e),g.length=1,t=t-l-1,g[0]=Ci(10,(ut-t%ut)%ut),e.e=ol(-t/ut)||0):(g.length=1,g[0]=e.e=e.s=0),e;if(r==0?(g.length=h,l=1,h--):(g.length=h+1,l=Ci(10,ut-r),g[h]=o>0?(p/Ci(10,u-o)%Ci(10,o)|0)*l:0),d)for(;;)if(h==0){(g[0]+=l)==qt&&(g[0]=1,++e.e);break}else{if(g[h]+=l,g[h]!=qt)break;g[h--]=0,l=1}for(r=g.length;g[--r]===0;)g.pop();if(pt&&(e.e>Nf||e.e<-Nf))throw Error(py+Ct(e));return e}function KC(e,t){var n,r,o,l,u,f,d,p,h,g,y=e.constructor,w=y.precision;if(!e.s||!t.s)return t.s?t.s=-t.s:t=new y(e),pt?at(t,w):t;if(d=e.d,g=t.d,r=t.e,p=e.e,d=d.slice(),u=p-r,u){for(h=u<0,h?(n=d,u=-u,f=g.length):(n=g,r=p,f=d.length),o=Math.max(Math.ceil(w/ut),f)+2,u>o&&(u=o,n.length=1),n.reverse(),o=u;o--;)n.push(0);n.reverse()}else{for(o=d.length,f=g.length,h=o<f,h&&(f=o),o=0;o<f;o++)if(d[o]!=g[o]){h=d[o]<g[o];break}u=0}for(h&&(n=d,d=g,g=n,t.s=-t.s),f=d.length,o=g.length-f;o>0;--o)d[f++]=0;for(o=g.length;o>u;){if(d[--o]<g[o]){for(l=o;l&&d[--l]===0;)d[l]=qt-1;--d[l],d[o]+=qt}d[o]-=g[o]}for(;d[--f]===0;)d.pop();for(;d[0]===0;d.shift())--r;return d[0]?(t.d=d,t.e=r,pt?at(t,w):t):new y(0)}function Bi(e,t,n){var r,o=Ct(e),l=_r(e.d),u=l.length;return t?(n&&(r=n-u)>0?l=l.charAt(0)+"."+l.slice(1)+Ga(r):u>1&&(l=l.charAt(0)+"."+l.slice(1)),l=l+(o<0?"e":"e+")+o):o<0?(l="0."+Ga(-o-1)+l,n&&(r=n-u)>0&&(l+=Ga(r))):o>=u?(l+=Ga(o+1-u),n&&(r=n-o-1)>0&&(l=l+"."+Ga(r))):((r=o+1)<u&&(l=l.slice(0,r)+"."+l.slice(r)),n&&(r=n-u)>0&&(o+1===u&&(l+="."),l+=Ga(r))),e.s<0?"-"+l:l}function QE(e,t){if(e.length>t)return e.length=t,!0}function GC(e){var t,n,r;function o(l){var u=this;if(!(u instanceof o))return new o(l);if(u.constructor=o,l instanceof o){u.s=l.s,u.e=l.e,u.d=(l=l.d)?l.slice():l;return}if(typeof l=="number"){if(l*0!==0)throw Error(Ri+l);if(l>0)u.s=1;else if(l<0)l=-l,u.s=-1;else{u.s=0,u.e=0,u.d=[0];return}if(l===~~l&&l<1e7){u.e=0,u.d=[l];return}return ZE(u,l.toString())}else if(typeof l!="string")throw Error(Ri+l);if(l.charCodeAt(0)===45?(l=l.slice(1),u.s=-1):u.s=1,gB.test(l))ZE(u,l);else throw Error(Ri+l)}if(o.prototype=pe,o.ROUND_UP=0,o.ROUND_DOWN=1,o.ROUND_CEIL=2,o.ROUND_FLOOR=3,o.ROUND_HALF_UP=4,o.ROUND_HALF_DOWN=5,o.ROUND_HALF_EVEN=6,o.ROUND_HALF_CEIL=7,o.ROUND_HALF_FLOOR=8,o.clone=GC,o.config=o.set=vB,e===void 0&&(e={}),e)for(r=["precision","rounding","toExpNeg","toExpPos","LN10"],t=0;t<r.length;)e.hasOwnProperty(n=r[t++])||(e[n]=this[n]);return o.config(e),o}function vB(e){if(!e||typeof e!="object")throw Error(or+"Object expected");var t,n,r,o=["precision",1,il,"rounding",0,8,"toExpNeg",-1/0,0,"toExpPos",0,1/0];for(t=0;t<o.length;t+=3)if((r=e[n=o[t]])!==void 0)if(ol(r)===r&&r>=o[t+1]&&r<=o[t+2])this[n]=r;else throw Error(Ri+n+": "+r);if((r=e[n="LN10"])!==void 0)if(r==Math.LN10)this[n]=new this(r);else throw Error(Ri+n+": "+r);return this}var hy=GC(mB);$n=new hy(1);const Fe=hy;var yB=e=>e,XC={},VC=e=>e===XC,JE=e=>function t(){return arguments.length===0||arguments.length===1&&VC(arguments.length<=0?void 0:arguments[0])?t:e(...arguments)},FC=(e,t)=>e===1?t:JE(function(){for(var n=arguments.length,r=new Array(n),o=0;o<n;o++)r[o]=arguments[o];var l=r.filter(u=>u!==XC).length;return l>=e?t(...r):FC(e-l,JE(function(){for(var u=arguments.length,f=new Array(u),d=0;d<u;d++)f[d]=arguments[d];var p=r.map(h=>VC(h)?f.shift():h);return t(...p,...f)}))}),Md=e=>FC(e.length,e),zv=(e,t)=>{for(var n=[],r=e;r<t;++r)n[r-e]=r;return n},bB=Md((e,t)=>Array.isArray(t)?t.map(e):Object.keys(t).map(n=>t[n]).map(e)),xB=function(){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r];if(!n.length)return yB;var o=n.reverse(),l=o[0],u=o.slice(1);return function(){return u.reduce((f,d)=>d(f),l(...arguments))}},Rv=e=>Array.isArray(e)?e.reverse():e.split("").reverse().join(""),WC=e=>{var t=null,n=null;return function(){for(var r=arguments.length,o=new Array(r),l=0;l<r;l++)o[l]=arguments[l];return t&&o.every((u,f)=>{var d;return u===((d=t)===null||d===void 0?void 0:d[f])})||(t=o,n=e(...o)),n}};function ZC(e){var t;return e===0?t=1:t=Math.floor(new Fe(e).abs().log(10).toNumber())+1,t}function QC(e,t,n){for(var r=new Fe(e),o=0,l=[];r.lt(t)&&o<1e5;)l.push(r.toNumber()),r=r.add(n),o++;return l}Md((e,t,n)=>{var r=+e,o=+t;return r+n*(o-r)});Md((e,t,n)=>{var r=t-+e;return r=r||1/0,(n-e)/r});Md((e,t,n)=>{var r=t-+e;return r=r||1/0,Math.max(0,Math.min(1,(n-e)/r))});var JC=e=>{var[t,n]=e,[r,o]=[t,n];return t>n&&([r,o]=[n,t]),[r,o]},ek=(e,t,n)=>{if(e.lte(0))return new Fe(0);var r=ZC(e.toNumber()),o=new Fe(10).pow(r),l=e.div(o),u=r!==1?.05:.1,f=new Fe(Math.ceil(l.div(u).toNumber())).add(n).mul(u),d=f.mul(o);return t?new Fe(d.toNumber()):new Fe(Math.ceil(d.toNumber()))},wB=(e,t,n)=>{var r=new Fe(1),o=new Fe(e);if(!o.isint()&&n){var l=Math.abs(e);l<1?(r=new Fe(10).pow(ZC(e)-1),o=new Fe(Math.floor(o.div(r).toNumber())).mul(r)):l>1&&(o=new Fe(Math.floor(e)))}else e===0?o=new Fe(Math.floor((t-1)/2)):n||(o=new Fe(Math.floor(e)));var u=Math.floor((t-1)/2),f=xB(bB(d=>o.add(new Fe(d-u).mul(r)).toNumber()),zv);return f(0,t)},tk=function(t,n,r,o){var l=arguments.length>4&&arguments[4]!==void 0?arguments[4]:0;if(!Number.isFinite((n-t)/(r-1)))return{step:new Fe(0),tickMin:new Fe(0),tickMax:new Fe(0)};var u=ek(new Fe(n).sub(t).div(r-1),o,l),f;t<=0&&n>=0?f=new Fe(0):(f=new Fe(t).add(n).div(2),f=f.sub(new Fe(f).mod(u)));var d=Math.ceil(f.sub(t).div(u).toNumber()),p=Math.ceil(new Fe(n).sub(f).div(u).toNumber()),h=d+p+1;return h>r?tk(t,n,r,o,l+1):(h<r&&(p=n>0?p+(r-h):p,d=n>0?d:d+(r-h)),{step:u,tickMin:f.sub(new Fe(d).mul(u)),tickMax:f.add(new Fe(p).mul(u))})};function SB(e){var[t,n]=e,r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:6,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,l=Math.max(r,2),[u,f]=JC([t,n]);if(u===-1/0||f===1/0){var d=f===1/0?[u,...zv(0,r-1).map(()=>1/0)]:[...zv(0,r-1).map(()=>-1/0),f];return t>n?Rv(d):d}if(u===f)return wB(u,r,o);var{step:p,tickMin:h,tickMax:g}=tk(u,f,l,o,0),y=QC(h,g.add(new Fe(.1).mul(p)),p);return t>n?Rv(y):y}function EB(e,t){var[n,r]=e,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,[l,u]=JC([n,r]);if(l===-1/0||u===1/0)return[n,r];if(l===u)return[l];var f=Math.max(t,2),d=ek(new Fe(u).sub(l).div(f-1),o,0),p=[...QC(new Fe(l),new Fe(u),d),u];return o===!1&&(p=p.map(h=>Math.round(h))),n>r?Rv(p):p}var AB=WC(SB),OB=WC(EB),nk=e=>e.rootProps.maxBarSize,jB=e=>e.rootProps.barGap,rk=e=>e.rootProps.barCategoryGap,TB=e=>e.rootProps.barSize,_d=e=>e.rootProps.stackOffset,my=e=>e.options.chartName,gy=e=>e.rootProps.syncId,ak=e=>e.rootProps.syncMethod,vy=e=>e.options.eventEmitter,na={allowDuplicatedCategory:!0,angleAxisId:0,reversed:!1,scale:"auto",tick:!0,type:"category"},Rn={allowDataOverflow:!1,allowDuplicatedCategory:!0,radiusAxisId:0,scale:"auto",tick:!0,tickCount:5,type:"number"},Pd=(e,t)=>{if(!(!e||!t))return e!=null&&e.reversed?[t[1],t[0]]:t},CB={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:!1,dataKey:void 0,domain:void 0,id:na.angleAxisId,includeHidden:!1,name:void 0,reversed:na.reversed,scale:na.scale,tick:na.tick,tickCount:void 0,ticks:void 0,type:na.type,unit:void 0},kB={allowDataOverflow:Rn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:Rn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:Rn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:Rn.scale,tick:Rn.tick,tickCount:Rn.tickCount,ticks:void 0,type:Rn.type,unit:void 0},MB={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:na.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:na.angleAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:na.scale,tick:na.tick,tickCount:void 0,ticks:void 0,type:"number",unit:void 0},_B={allowDataOverflow:Rn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:Rn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:Rn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:Rn.scale,tick:Rn.tick,tickCount:Rn.tickCount,ticks:void 0,type:"category",unit:void 0},yy=(e,t)=>e.polarAxis.angleAxis[t]!=null?e.polarAxis.angleAxis[t]:e.layout.layoutType==="radial"?MB:CB,by=(e,t)=>e.polarAxis.radiusAxis[t]!=null?e.polarAxis.radiusAxis[t]:e.layout.layoutType==="radial"?_B:kB,Dd=e=>e.polarOptions,xy=Y([ga,va,Yt],y5),ik=Y([Dd,xy],(e,t)=>{if(e!=null)return xr(e.innerRadius,t,0)}),ok=Y([Dd,xy],(e,t)=>{if(e!=null)return xr(e.outerRadius,t,t*.8)}),PB=e=>{if(e==null)return[0,0];var{startAngle:t,endAngle:n}=e;return[t,n]},lk=Y([Dd],PB);Y([yy,lk],Pd);var sk=Y([xy,ik,ok],(e,t,n)=>{if(!(e==null||t==null||n==null))return[t,n]});Y([by,sk],Pd);var uk=Y([Ke,Dd,ik,ok,ga,va],(e,t,n,r,o,l)=>{if(!(e!=="centric"&&e!=="radial"||t==null||n==null||r==null)){var{cx:u,cy:f,startAngle:d,endAngle:p}=t;return{cx:xr(u,o,o/2),cy:xr(f,l,l/2),innerRadius:n,outerRadius:r,startAngle:d,endAngle:p,clockWise:!1}}}),Rt=(e,t)=>t,zd=(e,t,n)=>n;function wy(e){return e?.id}var Nt=e=>{var t=Ke(e);return t==="horizontal"?"xAxis":t==="vertical"?"yAxis":t==="centric"?"angleAxis":"radiusAxis"},ll=e=>e.tooltip.settings.axisId,$t=e=>{var t=Nt(e),n=ll(e);return Js(e,t,n)},ck=Y([$t],e=>e?.dataKey);function fk(e,t,n){var{chartData:r=[]}=t,{allowDuplicatedCategory:o,dataKey:l}=n,u=new Map;return e.forEach(f=>{var d,p=(d=f.data)!==null&&d!==void 0?d:r;if(!(p==null||p.length===0)){var h=wy(f);p.forEach((g,y)=>{var w=l==null||o?y:String(Ht(g,l,null)),E=Ht(g,f.dataKey,0),S;u.has(w)?S=u.get(w):S={},Object.assign(S,{[h]:E}),u.set(w,S)})}}),Array.from(u.values())}function Rd(e){return e.stackId!=null&&e.dataKey!=null}var Nd=(e,t)=>e===t?!0:e==null||t==null?!1:e[0]===t[0]&&e[1]===t[1];function $d(e,t){return Array.isArray(e)&&Array.isArray(t)&&e.length===0&&t.length===0?!0:e===t}function eA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function $f(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?eA(Object(n),!0).forEach(function(r){DB(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):eA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function DB(e,t,n){return(t=zB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function zB(e){var t=RB(e,"string");return typeof t=="symbol"?t:t+""}function RB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Nv=[0,"auto"],Dn={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:void 0,height:30,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"bottom",padding:{left:0,right:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"category",unit:void 0},dk=(e,t)=>e.cartesianAxis.xAxis[t],ba=(e,t)=>{var n=dk(e,t);return n??Dn},zn={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:Nv,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"left",padding:{top:0,bottom:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"number",unit:void 0,width:Vs},pk=(e,t)=>e.cartesianAxis.yAxis[t],xa=(e,t)=>{var n=pk(e,t);return n??zn},NB={domain:[0,"auto"],includeHidden:!1,reversed:!1,allowDataOverflow:!1,allowDuplicatedCategory:!1,dataKey:void 0,id:0,name:"",range:[64,64],scale:"auto",type:"number",unit:""},Sy=(e,t)=>{var n=e.cartesianAxis.zAxis[t];return n??NB},hn=(e,t,n)=>{switch(t){case"xAxis":return ba(e,n);case"yAxis":return xa(e,n);case"zAxis":return Sy(e,n);case"angleAxis":return yy(e,n);case"radiusAxis":return by(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},$B=(e,t,n)=>{switch(t){case"xAxis":return ba(e,n);case"yAxis":return xa(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},Js=(e,t,n)=>{switch(t){case"xAxis":return ba(e,n);case"yAxis":return xa(e,n);case"angleAxis":return yy(e,n);case"radiusAxis":return by(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},hk=e=>e.graphicalItems.cartesianItems.some(t=>t.type==="bar")||e.graphicalItems.polarItems.some(t=>t.type==="radialBar");function mk(e,t){return n=>{switch(e){case"xAxis":return"xAxisId"in n&&n.xAxisId===t;case"yAxis":return"yAxisId"in n&&n.yAxisId===t;case"zAxis":return"zAxisId"in n&&n.zAxisId===t;case"angleAxis":return"angleAxisId"in n&&n.angleAxisId===t;case"radiusAxis":return"radiusAxisId"in n&&n.radiusAxisId===t;default:return!1}}}var Ld=e=>e.graphicalItems.cartesianItems,LB=Y([Rt,zd],mk),gk=(e,t,n)=>e.filter(n).filter(r=>t?.includeHidden===!0?!0:!r.hide),eu=Y([Ld,hn,LB],gk,{memoizeOptions:{resultEqualityCheck:$d}}),vk=Y([eu],e=>e.filter(t=>t.type==="area"||t.type==="bar").filter(Rd)),yk=e=>e.filter(t=>!("stackId"in t)||t.stackId===void 0),BB=Y([eu],yk),bk=e=>e.map(t=>t.data).filter(Boolean).flat(1),UB=Y([eu],bk,{memoizeOptions:{resultEqualityCheck:$d}}),xk=(e,t)=>{var{chartData:n=[],dataStartIndex:r,dataEndIndex:o}=t;return e.length>0?e:n.slice(r,o+1)},Ey=Y([UB,kd],xk),wk=(e,t,n)=>t?.dataKey!=null?e.map(r=>({value:Ht(r,t.dataKey)})):n.length>0?n.map(r=>r.dataKey).flatMap(r=>e.map(o=>({value:Ht(o,r)}))):e.map(r=>({value:r})),Bd=Y([Ey,hn,eu],wk);function Sk(e,t){switch(e){case"xAxis":return t.direction==="x";case"yAxis":return t.direction==="y";default:return!1}}function of(e){if(Rr(e)||e instanceof Date){var t=Number(e);if(an(t))return t}}function tA(e){if(Array.isArray(e)){var t=[of(e[0]),of(e[1])];return Li(t)?t:void 0}var n=of(e);if(n!=null)return[n,n]}function sl(e){return e.map(of).filter(n7)}function IB(e,t,n){return!n||typeof t!="number"||ar(t)?[]:n.length?sl(n.flatMap(r=>{var o=Ht(e,r.dataKey),l,u;if(Array.isArray(o)?[l,u]=o:l=u=o,!(!an(l)||!an(u)))return[t-l,t+u]})):[]}var qB=Y([vk,kd,$t],fk),Ek=(e,t,n)=>{var r={},o=t.reduce((l,u)=>(u.stackId==null||(l[u.stackId]==null&&(l[u.stackId]=[]),l[u.stackId].push(u)),l),r);return Object.fromEntries(Object.entries(o).map(l=>{var[u,f]=l,d=f.map(wy);return[u,{stackedData:z5(e,d,n),graphicalItems:f}]}))},$v=Y([qB,vk,_d],Ek),Ak=(e,t,n,r)=>{var{dataStartIndex:o,dataEndIndex:l}=t;if(r==null&&n!=="zAxis"){var u=B5(e,o,l);if(!(u!=null&&u[0]===0&&u[1]===0))return u}},HB=Y([hn],e=>e.allowDataOverflow),Ay=e=>{var t;if(e==null||!("domain"in e))return Nv;if(e.domain!=null)return e.domain;if(e.ticks!=null){if(e.type==="number"){var n=sl(e.ticks);return[Math.min(...n),Math.max(...n)]}if(e.type==="category")return e.ticks.map(String)}return(t=e?.domain)!==null&&t!==void 0?t:Nv},Ok=Y([hn],Ay),jk=Y([Ok,HB],IC),YB=Y([$v,li,Rt,jk],Ak,{memoizeOptions:{resultEqualityCheck:Nd}}),Oy=e=>e.errorBars,KB=(e,t,n)=>e.flatMap(r=>t[r.id]).filter(Boolean).filter(r=>Sk(n,r)),Lf=function(){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r];var o=n.filter(Boolean);if(o.length!==0){var l=o.flat(),u=Math.min(...l),f=Math.max(...l);return[u,f]}},Tk=(e,t,n,r,o)=>{var l,u;if(n.length>0&&e.forEach(f=>{n.forEach(d=>{var p,h,g=(p=r[d.id])===null||p===void 0?void 0:p.filter(T=>Sk(o,T)),y=Ht(f,(h=t.dataKey)!==null&&h!==void 0?h:d.dataKey),w=IB(f,y,g);if(w.length>=2){var E=Math.min(...w),S=Math.max(...w);(l==null||E<l)&&(l=E),(u==null||S>u)&&(u=S)}var A=tA(y);A!=null&&(l=l==null?A[0]:Math.min(l,A[0]),u=u==null?A[1]:Math.max(u,A[1]))})}),t?.dataKey!=null&&e.forEach(f=>{var d=tA(Ht(f,t.dataKey));d!=null&&(l=l==null?d[0]:Math.min(l,d[0]),u=u==null?d[1]:Math.max(u,d[1]))}),an(l)&&an(u))return[l,u]},GB=Y([Ey,hn,BB,Oy,Rt],Tk,{memoizeOptions:{resultEqualityCheck:Nd}});function XB(e){var{value:t}=e;if(Rr(t)||t instanceof Date)return t}var VB=(e,t,n)=>{var r=e.map(XB).filter(o=>o!=null);return n&&(t.dataKey==null||t.allowDuplicatedCategory&&Wj(r))?oC(0,e.length):t.allowDuplicatedCategory?r:Array.from(new Set(r))},Ck=e=>e.referenceElements.dots,ul=(e,t,n)=>e.filter(r=>r.ifOverflow==="extendDomain").filter(r=>t==="xAxis"?r.xAxisId===n:r.yAxisId===n),FB=Y([Ck,Rt,zd],ul),kk=e=>e.referenceElements.areas,WB=Y([kk,Rt,zd],ul),Mk=e=>e.referenceElements.lines,ZB=Y([Mk,Rt,zd],ul),_k=(e,t)=>{var n=sl(e.map(r=>t==="xAxis"?r.x:r.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},QB=Y(FB,Rt,_k),Pk=(e,t)=>{var n=sl(e.flatMap(r=>[t==="xAxis"?r.x1:r.y1,t==="xAxis"?r.x2:r.y2]));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},JB=Y([WB,Rt],Pk),Dk=(e,t)=>{var n=sl(e.map(r=>t==="xAxis"?r.x:r.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},eU=Y(ZB,Rt,Dk),tU=Y(QB,eU,JB,(e,t,n)=>Lf(e,n,t)),zk=(e,t,n,r,o,l,u,f)=>{if(n!=null)return n;var d=u==="vertical"&&f==="xAxis"||u==="horizontal"&&f==="yAxis",p=d?Lf(r,l,o):Lf(l,o);return hB(t,p,e.allowDataOverflow)},nU=Y([hn,Ok,jk,YB,GB,tU,Ke,Rt],zk,{memoizeOptions:{resultEqualityCheck:Nd}}),rU=[0,1],Rk=(e,t,n,r,o,l,u)=>{if(!((e==null||n==null||n.length===0)&&u===void 0)){var{dataKey:f,type:d}=e,p=ai(t,l);return p&&f==null?oC(0,n.length):d==="category"?VB(r,e,p):o==="expand"?rU:u}},jy=Y([hn,Ke,Ey,Bd,_d,Rt,nU],Rk),Nk=(e,t,n,r,o)=>{if(e!=null){var{scale:l,type:u}=e;if(l==="auto")return t==="radial"&&o==="radiusAxis"?"band":t==="radial"&&o==="angleAxis"?"linear":u==="category"&&r&&(r.indexOf("LineChart")>=0||r.indexOf("AreaChart")>=0||r.indexOf("ComposedChart")>=0&&!n)?"point":u==="category"?"band":"linear";if(typeof l=="string"){var f="scale".concat(Ks(l));return f in js?f:"point"}}},tu=Y([hn,Ke,hk,my,Rt],Nk);function aU(e){if(e!=null){if(e in js)return js[e]();var t="scale".concat(Ks(e));if(t in js)return js[t]()}}function Ty(e,t,n,r){if(!(n==null||r==null)){if(typeof e.scale=="function")return e.scale.copy().domain(n).range(r);var o=aU(t);if(o!=null){var l=o.domain(n).range(r);return k5(l),l}}}var $k=(e,t,n)=>{var r=Ay(t);if(!(n!=="auto"&&n!=="linear")){if(t!=null&&t.tickCount&&Array.isArray(r)&&(r[0]==="auto"||r[1]==="auto")&&Li(e))return AB(e,t.tickCount,t.allowDecimals);if(t!=null&&t.tickCount&&t.type==="number"&&Li(e))return OB(e,t.tickCount,t.allowDecimals)}},Cy=Y([jy,Js,tu],$k),Lk=(e,t,n,r)=>{if(r!=="angleAxis"&&e?.type==="number"&&Li(t)&&Array.isArray(n)&&n.length>0){var o=t[0],l=n[0],u=t[1],f=n[n.length-1];return[Math.min(o,l),Math.max(u,f)]}return t},iU=Y([hn,jy,Cy,Rt],Lk),oU=Y(Bd,hn,(e,t)=>{if(!(!t||t.type!=="number")){var n=1/0,r=Array.from(sl(e.map(f=>f.value))).sort((f,d)=>f-d);if(r.length<2)return 1/0;var o=r[r.length-1]-r[0];if(o===0)return 1/0;for(var l=0;l<r.length-1;l++){var u=r[l+1]-r[l];n=Math.min(n,u)}return n/o}}),Bk=Y(oU,Ke,rk,Yt,(e,t,n,r)=>r,(e,t,n,r,o)=>{if(!an(e))return 0;var l=t==="vertical"?r.height:r.width;if(o==="gap")return e*l/2;if(o==="no-gap"){var u=xr(n,e*l),f=e*l/2;return f-u-(f-u)/l*u}return 0}),lU=(e,t)=>{var n=ba(e,t);return n==null||typeof n.padding!="string"?0:Bk(e,"xAxis",t,n.padding)},sU=(e,t)=>{var n=xa(e,t);return n==null||typeof n.padding!="string"?0:Bk(e,"yAxis",t,n.padding)},uU=Y(ba,lU,(e,t)=>{var n,r;if(e==null)return{left:0,right:0};var{padding:o}=e;return typeof o=="string"?{left:t,right:t}:{left:((n=o.left)!==null&&n!==void 0?n:0)+t,right:((r=o.right)!==null&&r!==void 0?r:0)+t}}),cU=Y(xa,sU,(e,t)=>{var n,r;if(e==null)return{top:0,bottom:0};var{padding:o}=e;return typeof o=="string"?{top:t,bottom:t}:{top:((n=o.top)!==null&&n!==void 0?n:0)+t,bottom:((r=o.bottom)!==null&&r!==void 0?r:0)+t}}),fU=Y([Yt,uU,vd,gd,(e,t,n)=>n],(e,t,n,r,o)=>{var{padding:l}=r;return o?[l.left,n.width-l.right]:[e.left+t.left,e.left+e.width-t.right]}),dU=Y([Yt,Ke,cU,vd,gd,(e,t,n)=>n],(e,t,n,r,o,l)=>{var{padding:u}=o;return l?[r.height-u.bottom,u.top]:t==="horizontal"?[e.top+e.height-n.bottom,e.top+n.top]:[e.top+n.top,e.top+e.height-n.bottom]}),nu=(e,t,n,r)=>{var o;switch(t){case"xAxis":return fU(e,n,r);case"yAxis":return dU(e,n,r);case"zAxis":return(o=Sy(e,n))===null||o===void 0?void 0:o.range;case"angleAxis":return lk(e);case"radiusAxis":return sk(e,n);default:return}},Uk=Y([hn,nu],Pd),cl=Y([hn,tu,iU,Uk],Ty);Y([eu,Oy,Rt],KB);function Ik(e,t){return e.id<t.id?-1:e.id>t.id?1:0}var Ud=(e,t)=>t,Id=(e,t,n)=>n,pU=Y(hd,Ud,Id,(e,t,n)=>e.filter(r=>r.orientation===t).filter(r=>r.mirror===n).sort(Ik)),hU=Y(md,Ud,Id,(e,t,n)=>e.filter(r=>r.orientation===t).filter(r=>r.mirror===n).sort(Ik)),qk=(e,t)=>({width:e.width,height:t.height}),mU=(e,t)=>{var n=typeof t.width=="number"?t.width:Vs;return{width:n,height:e.height}},Hk=Y(Yt,ba,qk),gU=(e,t,n)=>{switch(t){case"top":return e.top;case"bottom":return n-e.bottom;default:return 0}},vU=(e,t,n)=>{switch(t){case"left":return e.left;case"right":return n-e.right;default:return 0}},yU=Y(va,Yt,pU,Ud,Id,(e,t,n,r,o)=>{var l={},u;return n.forEach(f=>{var d=qk(t,f);u==null&&(u=gU(t,r,e));var p=r==="top"&&!o||r==="bottom"&&o;l[f.id]=u-Number(p)*d.height,u+=(p?-1:1)*d.height}),l}),bU=Y(ga,Yt,hU,Ud,Id,(e,t,n,r,o)=>{var l={},u;return n.forEach(f=>{var d=mU(t,f);u==null&&(u=vU(t,r,e));var p=r==="left"&&!o||r==="right"&&o;l[f.id]=u-Number(p)*d.width,u+=(p?-1:1)*d.width}),l}),xU=(e,t)=>{var n=ba(e,t);if(n!=null)return yU(e,n.orientation,n.mirror)},wU=Y([Yt,ba,xU,(e,t)=>t],(e,t,n,r)=>{if(t!=null){var o=n?.[r];return o==null?{x:e.left,y:0}:{x:e.left,y:o}}}),SU=(e,t)=>{var n=xa(e,t);if(n!=null)return bU(e,n.orientation,n.mirror)},EU=Y([Yt,xa,SU,(e,t)=>t],(e,t,n,r)=>{if(t!=null){var o=n?.[r];return o==null?{x:0,y:e.top}:{x:o,y:e.top}}}),Yk=Y(Yt,xa,(e,t)=>{var n=typeof t.width=="number"?t.width:Vs;return{width:n,height:e.height}}),nA=(e,t,n)=>{switch(t){case"xAxis":return Hk(e,n).width;case"yAxis":return Yk(e,n).height;default:return}},Kk=(e,t,n,r)=>{if(n!=null){var{allowDuplicatedCategory:o,type:l,dataKey:u}=n,f=ai(e,r),d=t.map(p=>p.value);if(u&&f&&l==="category"&&o&&Wj(d))return d}},ky=Y([Ke,Bd,hn,Rt],Kk),Gk=(e,t,n,r)=>{if(!(n==null||n.dataKey==null)){var{type:o,scale:l}=n,u=ai(e,r);if(u&&(o==="number"||l!=="auto"))return t.map(f=>f.value)}},My=Y([Ke,Bd,Js,Rt],Gk),rA=Y([Ke,$B,tu,cl,ky,My,nu,Cy,Rt],(e,t,n,r,o,l,u,f,d)=>{if(t==null)return null;var p=ai(e,d);return{angle:t.angle,interval:t.interval,minTickGap:t.minTickGap,orientation:t.orientation,tick:t.tick,tickCount:t.tickCount,tickFormatter:t.tickFormatter,ticks:t.ticks,type:t.type,unit:t.unit,axisType:d,categoricalDomain:l,duplicateDomain:o,isCategorical:p,niceTicks:f,range:u,realScaleType:n,scale:r}}),AU=(e,t,n,r,o,l,u,f,d)=>{if(!(t==null||r==null)){var p=ai(e,d),{type:h,ticks:g,tickCount:y}=t,w=n==="scaleBand"&&typeof r.bandwidth=="function"?r.bandwidth()/2:2,E=h==="category"&&r.bandwidth?r.bandwidth()/w:0;E=d==="angleAxis"&&l!=null&&l.length>=2?Sn(l[0]-l[1])*2*E:E;var S=g||o;if(S){var A=S.map((T,M)=>{var k=u?u.indexOf(T):T;return{index:M,coordinate:r(k)+E,value:T,offset:E}});return A.filter(T=>!ar(T.coordinate))}return p&&f?f.map((T,M)=>({coordinate:r(T)+E,value:T,index:M,offset:E})):r.ticks?r.ticks(y).map(T=>({coordinate:r(T)+E,value:T,offset:E})):r.domain().map((T,M)=>({coordinate:r(T)+E,value:u?u[T]:T,index:M,offset:E}))}},Xk=Y([Ke,Js,tu,cl,Cy,nu,ky,My,Rt],AU),OU=(e,t,n,r,o,l,u)=>{if(!(t==null||n==null||r==null||r[0]===r[1])){var f=ai(e,u),{tickCount:d}=t,p=0;return p=u==="angleAxis"&&r?.length>=2?Sn(r[0]-r[1])*2*p:p,f&&l?l.map((h,g)=>({coordinate:n(h)+p,value:h,index:g,offset:p})):n.ticks?n.ticks(d).map(h=>({coordinate:n(h)+p,value:h,offset:p})):n.domain().map((h,g)=>({coordinate:n(h)+p,value:o?o[h]:h,index:g,offset:p}))}},Ja=Y([Ke,Js,cl,nu,ky,My,Rt],OU),ei=Y(hn,cl,(e,t)=>{if(!(e==null||t==null))return $f($f({},e),{},{scale:t})}),jU=Y([hn,tu,jy,Uk],Ty);Y((e,t,n)=>Sy(e,n),jU,(e,t)=>{if(!(e==null||t==null))return $f($f({},e),{},{scale:t})});var TU=Y([Ke,hd,md],(e,t,n)=>{switch(e){case"horizontal":return t.some(r=>r.reversed)?"right-to-left":"left-to-right";case"vertical":return n.some(r=>r.reversed)?"bottom-to-top":"top-to-bottom";case"centric":case"radial":return"left-to-right";default:return}}),Vk=e=>e.options.defaultTooltipEventType,Fk=e=>e.options.validateTooltipEventTypes;function Wk(e,t,n){if(e==null)return t;var r=e?"axis":"item";return n==null?t:n.includes(r)?r:t}function _y(e,t){var n=Vk(e),r=Fk(e);return Wk(t,n,r)}function CU(e){return ye(t=>_y(t,e))}var Zk=(e,t)=>{var n,r=Number(t);if(!(ar(r)||t==null))return r>=0?e==null||(n=e[r])===null||n===void 0?void 0:n.value:void 0},kU=e=>e.tooltip.settings,Va={active:!1,index:null,dataKey:void 0,coordinate:void 0},MU={itemInteraction:{click:Va,hover:Va},axisInteraction:{click:Va,hover:Va},keyboardInteraction:Va,syncInteraction:{active:!1,index:null,dataKey:void 0,label:void 0,coordinate:void 0,sourceViewBox:void 0},tooltipItemPayloads:[],settings:{shared:void 0,trigger:"hover",axisId:0,active:!1,defaultIndex:void 0}},Qk=Un({name:"tooltip",initialState:MU,reducers:{addTooltipEntrySettings:{reducer(e,t){e.tooltipItemPayloads.push(t.payload)},prepare:sn()},removeTooltipEntrySettings:{reducer(e,t){var n=sa(e).tooltipItemPayloads.indexOf(t.payload);n>-1&&e.tooltipItemPayloads.splice(n,1)},prepare:sn()},setTooltipSettingsState(e,t){e.settings=t.payload},setActiveMouseOverItemIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.itemInteraction.hover.active=!0,e.itemInteraction.hover.index=t.payload.activeIndex,e.itemInteraction.hover.dataKey=t.payload.activeDataKey,e.itemInteraction.hover.coordinate=t.payload.activeCoordinate},mouseLeaveChart(e){e.itemInteraction.hover.active=!1,e.axisInteraction.hover.active=!1},mouseLeaveItem(e){e.itemInteraction.hover.active=!1},setActiveClickItemIndex(e,t){e.syncInteraction.active=!1,e.itemInteraction.click.active=!0,e.keyboardInteraction.active=!1,e.itemInteraction.click.index=t.payload.activeIndex,e.itemInteraction.click.dataKey=t.payload.activeDataKey,e.itemInteraction.click.coordinate=t.payload.activeCoordinate},setMouseOverAxisIndex(e,t){e.syncInteraction.active=!1,e.axisInteraction.hover.active=!0,e.keyboardInteraction.active=!1,e.axisInteraction.hover.index=t.payload.activeIndex,e.axisInteraction.hover.dataKey=t.payload.activeDataKey,e.axisInteraction.hover.coordinate=t.payload.activeCoordinate},setMouseClickAxisIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.axisInteraction.click.active=!0,e.axisInteraction.click.index=t.payload.activeIndex,e.axisInteraction.click.dataKey=t.payload.activeDataKey,e.axisInteraction.click.coordinate=t.payload.activeCoordinate},setSyncInteraction(e,t){e.syncInteraction=t.payload},setKeyboardInteraction(e,t){e.keyboardInteraction.active=t.payload.active,e.keyboardInteraction.index=t.payload.activeIndex,e.keyboardInteraction.coordinate=t.payload.activeCoordinate,e.keyboardInteraction.dataKey=t.payload.activeDataKey}}}),{addTooltipEntrySettings:_U,removeTooltipEntrySettings:PU,setTooltipSettingsState:DU,setActiveMouseOverItemIndex:Jk,mouseLeaveItem:zU,mouseLeaveChart:e6,setActiveClickItemIndex:RU,setMouseOverAxisIndex:t6,setMouseClickAxisIndex:NU,setSyncInteraction:Lv,setKeyboardInteraction:Bv}=Qk.actions,$U=Qk.reducer;function aA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Ic(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?aA(Object(n),!0).forEach(function(r){LU(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):aA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function LU(e,t,n){return(t=BU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function BU(e){var t=UU(e,"string");return typeof t=="symbol"?t:t+""}function UU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function IU(e,t,n){return t==="axis"?n==="click"?e.axisInteraction.click:e.axisInteraction.hover:n==="click"?e.itemInteraction.click:e.itemInteraction.hover}function qU(e){return e.index!=null}var n6=(e,t,n,r)=>{if(t==null)return Va;var o=IU(e,t,n);if(o==null)return Va;if(o.active)return o;if(e.keyboardInteraction.active)return e.keyboardInteraction;if(e.syncInteraction.active&&e.syncInteraction.index!=null)return e.syncInteraction;var l=e.settings.active===!0;if(qU(o)){if(l)return Ic(Ic({},o),{},{active:!0})}else if(r!=null)return{active:!0,coordinate:void 0,dataKey:void 0,index:r};return Ic(Ic({},Va),{},{coordinate:o.coordinate})},Py=(e,t)=>{var n=e?.index;if(n==null)return null;var r=Number(n);if(!an(r))return n;var o=0,l=1/0;return t.length>0&&(l=t.length-1),String(Math.max(o,Math.min(r,l)))},r6=(e,t,n,r,o,l,u,f)=>{if(!(l==null||f==null)){var d=u[0],p=d==null?void 0:f(d.positions,l);if(p!=null)return p;var h=o?.[Number(l)];if(h)switch(n){case"horizontal":return{x:h.coordinate,y:(r.top+t)/2};default:return{x:(r.left+e)/2,y:h.coordinate}}}},a6=(e,t,n,r)=>{if(t==="axis")return e.tooltipItemPayloads;if(e.tooltipItemPayloads.length===0)return[];var o;return n==="hover"?o=e.itemInteraction.hover.dataKey:o=e.itemInteraction.click.dataKey,o==null&&r!=null?[e.tooltipItemPayloads[0]]:e.tooltipItemPayloads.filter(l=>{var u;return((u=l.settings)===null||u===void 0?void 0:u.dataKey)===o})},ru=e=>e.options.tooltipPayloadSearcher,fl=e=>e.tooltip;function iA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function oA(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?iA(Object(n),!0).forEach(function(r){HU(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):iA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function HU(e,t,n){return(t=YU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function YU(e){var t=KU(e,"string");return typeof t=="symbol"?t:t+""}function KU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function GU(e,t){return e??t}var i6=(e,t,n,r,o,l,u)=>{if(!(t==null||l==null)){var{chartData:f,computedData:d,dataStartIndex:p,dataEndIndex:h}=n,g=[];return e.reduce((y,w)=>{var E,{dataDefinedOnItem:S,settings:A}=w,T=GU(S,f),M=Array.isArray(T)?LT(T,p,h):T,k=(E=A?.dataKey)!==null&&E!==void 0?E:r,P=A?.nameKey,_;if(r&&Array.isArray(M)&&!Array.isArray(M[0])&&u==="axis"?_=Zj(M,r,o):_=l(M,t,d,P),Array.isArray(_))_.forEach(R=>{var q=oA(oA({},A),{},{name:R.name,unit:R.unit,color:void 0,fill:void 0});y.push($2({tooltipEntrySettings:q,dataKey:R.dataKey,payload:R.payload,value:Ht(R.payload,R.dataKey),name:R.name}))});else{var z;y.push($2({tooltipEntrySettings:A,dataKey:k,payload:_,value:Ht(_,k),name:(z=Ht(_,P))!==null&&z!==void 0?z:A?.name}))}return y},g)}},Dy=Y([$t,Ke,hk,my,Nt],Nk),XU=Y([e=>e.graphicalItems.cartesianItems,e=>e.graphicalItems.polarItems],(e,t)=>[...e,...t]),VU=Y([Nt,ll],mk),au=Y([XU,$t,VU],gk,{memoizeOptions:{resultEqualityCheck:$d}}),FU=Y([au],e=>e.filter(Rd)),WU=Y([au],bk,{memoizeOptions:{resultEqualityCheck:$d}}),dl=Y([WU,li],xk),ZU=Y([FU,li,$t],fk),zy=Y([dl,$t,au],wk),o6=Y([$t],Ay),QU=Y([$t],e=>e.allowDataOverflow),l6=Y([o6,QU],IC),JU=Y([au],e=>e.filter(Rd)),eI=Y([ZU,JU,_d],Ek),tI=Y([eI,li,Nt,l6],Ak),nI=Y([au],yk),rI=Y([dl,$t,nI,Oy,Nt],Tk,{memoizeOptions:{resultEqualityCheck:Nd}}),aI=Y([Ck,Nt,ll],ul),iI=Y([aI,Nt],_k),oI=Y([kk,Nt,ll],ul),lI=Y([oI,Nt],Pk),sI=Y([Mk,Nt,ll],ul),uI=Y([sI,Nt],Dk),cI=Y([iI,uI,lI],Lf),fI=Y([$t,o6,l6,tI,rI,cI,Ke,Nt],zk),s6=Y([$t,Ke,dl,zy,_d,Nt,fI],Rk),dI=Y([s6,$t,Dy],$k),pI=Y([$t,s6,dI,Nt],Lk),u6=e=>{var t=Nt(e),n=ll(e),r=!1;return nu(e,t,n,r)},c6=Y([$t,u6],Pd),f6=Y([$t,Dy,pI,c6],Ty),hI=Y([Ke,zy,$t,Nt],Kk),mI=Y([Ke,zy,$t,Nt],Gk),gI=(e,t,n,r,o,l,u,f)=>{if(t){var{type:d}=t,p=ai(e,f);if(r){var h=n==="scaleBand"&&r.bandwidth?r.bandwidth()/2:2,g=d==="category"&&r.bandwidth?r.bandwidth()/h:0;return g=f==="angleAxis"&&o!=null&&o?.length>=2?Sn(o[0]-o[1])*2*g:g,p&&u?u.map((y,w)=>({coordinate:r(y)+g,value:y,index:w,offset:g})):r.domain().map((y,w)=>({coordinate:r(y)+g,value:l?l[y]:y,index:w,offset:g}))}}},wa=Y([Ke,$t,Dy,f6,u6,hI,mI,Nt],gI),Ry=Y([Vk,Fk,kU],(e,t,n)=>Wk(n.shared,e,t)),d6=e=>e.tooltip.settings.trigger,Ny=e=>e.tooltip.settings.defaultIndex,qd=Y([fl,Ry,d6,Ny],n6),Ui=Y([qd,dl],Py),p6=Y([wa,Ui],Zk),h6=Y([qd],e=>{if(e)return e.dataKey}),m6=Y([fl,Ry,d6,Ny],a6),vI=Y([ga,va,Ke,Yt,wa,Ny,m6,ru],r6),yI=Y([qd,vI],(e,t)=>e!=null&&e.coordinate?e.coordinate:t),bI=Y([qd],e=>e.active),xI=Y([m6,Ui,li,ck,p6,ru,Ry],i6),wI=Y([xI],e=>{if(e!=null){var t=e.map(n=>n.payload).filter(n=>n!=null);return Array.from(new Set(t))}});function lA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function sA(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?lA(Object(n),!0).forEach(function(r){SI(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):lA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function SI(e,t,n){return(t=EI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function EI(e){var t=AI(e,"string");return typeof t=="symbol"?t:t+""}function AI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var OI=()=>ye($t),jI=()=>{var e=OI(),t=ye(wa),n=ye(f6);return zs(sA(sA({},e),{},{scale:n}),t)},TI=()=>ye(my),$y=(e,t)=>t,g6=(e,t,n)=>n,Ly=(e,t,n,r)=>r,CI=Y(wa,e=>sd(e,t=>t.coordinate)),By=Y([fl,$y,g6,Ly],n6),v6=Y([By,dl],Py),kI=(e,t,n)=>{if(t!=null){var r=fl(e);return t==="axis"?n==="hover"?r.axisInteraction.hover.dataKey:r.axisInteraction.click.dataKey:n==="hover"?r.itemInteraction.hover.dataKey:r.itemInteraction.click.dataKey}},y6=Y([fl,$y,g6,Ly],a6),Bf=Y([ga,va,Ke,Yt,wa,Ly,y6,ru],r6),MI=Y([By,Bf],(e,t)=>{var n;return(n=e.coordinate)!==null&&n!==void 0?n:t}),b6=Y(wa,v6,Zk),_I=Y([y6,v6,li,ck,b6,ru,$y],i6),PI=Y([By],e=>({isActive:e.active,activeIndex:e.index})),DI=(e,t,n,r,o,l,u,f)=>{if(!(!e||!t||!r||!o||!l)){var d=U5(e.chartX,e.chartY,t,n,f);if(d){var p=q5(d,t),h=T5(p,u,l,r,o),g=I5(t,l,h,d);return{activeIndex:String(h),activeCoordinate:g}}}};function Uv(){return Uv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Uv.apply(null,arguments)}function uA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function qc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?uA(Object(n),!0).forEach(function(r){zI(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):uA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function zI(e,t,n){return(t=RI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function RI(e){var t=NI(e,"string");return typeof t=="symbol"?t:t+""}function NI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function $I(e){var{coordinate:t,payload:n,index:r,offset:o,tooltipAxisBandSize:l,layout:u,cursor:f,tooltipEventType:d,chartName:p}=e,h=t,g=n,y=r;if(!f||!h||p!=="ScatterChart"&&d!=="axis")return null;var w,E;if(p==="ScatterChart")w=h,E=F$;else if(p==="BarChart")w=W$(u,h,o,l),E=nC;else if(u==="radial"){var{cx:S,cy:A,radius:T,startAngle:M,endAngle:k}=rC(h);w={cx:S,cy:A,startAngle:M,endAngle:k,innerRadius:T,outerRadius:T},E=iC}else w={points:D7(u,h,o)},E=ZT;var P=typeof f=="object"&&"className"in f?f.className:void 0,_=qc(qc(qc(qc({stroke:"#ccc",pointerEvents:"none"},o),w),Ys(f)),{},{payload:g,payloadIndex:y,className:tt("recharts-tooltip-cursor",P)});return b.isValidElement(f)?b.cloneElement(f,_):b.createElement(E,_)}function LI(e){var t=jI(),n=GT(),r=bd(),o=TI();return b.createElement($I,Uv({},e,{coordinate:e.coordinate,index:e.index,payload:e.payload,offset:n,layout:r,tooltipAxisBandSize:t,chartName:o}))}var x6=b.createContext(null),BI=()=>b.useContext(x6),_g={exports:{}},cA;function UI(){return cA||(cA=1,(function(e){var t=Object.prototype.hasOwnProperty,n="~";function r(){}Object.create&&(r.prototype=Object.create(null),new r().__proto__||(n=!1));function o(d,p,h){this.fn=d,this.context=p,this.once=h||!1}function l(d,p,h,g,y){if(typeof h!="function")throw new TypeError("The listener must be a function");var w=new o(h,g||d,y),E=n?n+p:p;return d._events[E]?d._events[E].fn?d._events[E]=[d._events[E],w]:d._events[E].push(w):(d._events[E]=w,d._eventsCount++),d}function u(d,p){--d._eventsCount===0?d._events=new r:delete d._events[p]}function f(){this._events=new r,this._eventsCount=0}f.prototype.eventNames=function(){var p=[],h,g;if(this._eventsCount===0)return p;for(g in h=this._events)t.call(h,g)&&p.push(n?g.slice(1):g);return Object.getOwnPropertySymbols?p.concat(Object.getOwnPropertySymbols(h)):p},f.prototype.listeners=function(p){var h=n?n+p:p,g=this._events[h];if(!g)return[];if(g.fn)return[g.fn];for(var y=0,w=g.length,E=new Array(w);y<w;y++)E[y]=g[y].fn;return E},f.prototype.listenerCount=function(p){var h=n?n+p:p,g=this._events[h];return g?g.fn?1:g.length:0},f.prototype.emit=function(p,h,g,y,w,E){var S=n?n+p:p;if(!this._events[S])return!1;var A=this._events[S],T=arguments.length,M,k;if(A.fn){switch(A.once&&this.removeListener(p,A.fn,void 0,!0),T){case 1:return A.fn.call(A.context),!0;case 2:return A.fn.call(A.context,h),!0;case 3:return A.fn.call(A.context,h,g),!0;case 4:return A.fn.call(A.context,h,g,y),!0;case 5:return A.fn.call(A.context,h,g,y,w),!0;case 6:return A.fn.call(A.context,h,g,y,w,E),!0}for(k=1,M=new Array(T-1);k<T;k++)M[k-1]=arguments[k];A.fn.apply(A.context,M)}else{var P=A.length,_;for(k=0;k<P;k++)switch(A[k].once&&this.removeListener(p,A[k].fn,void 0,!0),T){case 1:A[k].fn.call(A[k].context);break;case 2:A[k].fn.call(A[k].context,h);break;case 3:A[k].fn.call(A[k].context,h,g);break;case 4:A[k].fn.call(A[k].context,h,g,y);break;default:if(!M)for(_=1,M=new Array(T-1);_<T;_++)M[_-1]=arguments[_];A[k].fn.apply(A[k].context,M)}}return!0},f.prototype.on=function(p,h,g){return l(this,p,h,g,!1)},f.prototype.once=function(p,h,g){return l(this,p,h,g,!0)},f.prototype.removeListener=function(p,h,g,y){var w=n?n+p:p;if(!this._events[w])return this;if(!h)return u(this,w),this;var E=this._events[w];if(E.fn)E.fn===h&&(!y||E.once)&&(!g||E.context===g)&&u(this,w);else{for(var S=0,A=[],T=E.length;S<T;S++)(E[S].fn!==h||y&&!E[S].once||g&&E[S].context!==g)&&A.push(E[S]);A.length?this._events[w]=A.length===1?A[0]:A:u(this,w)}return this},f.prototype.removeAllListeners=function(p){var h;return p?(h=n?n+p:p,this._events[h]&&u(this,h)):(this._events=new r,this._eventsCount=0),this},f.prototype.off=f.prototype.removeListener,f.prototype.addListener=f.prototype.on,f.prefixed=n,f.EventEmitter=f,e.exports=f})(_g)),_g.exports}var II=UI();const qI=ni(II);var Is=new qI,Iv="recharts.syncEvent.tooltip",fA="recharts.syncEvent.brush";function w6(e,t){if(t){var n=Number.parseInt(t,10);if(!ar(n))return e?.[n]}}var HI={chartName:"",tooltipPayloadSearcher:void 0,eventEmitter:void 0,defaultTooltipEventType:"axis"},S6=Un({name:"options",initialState:HI,reducers:{createEventEmitter:e=>{e.eventEmitter==null&&(e.eventEmitter=Symbol("rechartsEventEmitter"))}}}),YI=S6.reducer,{createEventEmitter:KI}=S6.actions;function GI(e){return e.tooltip.syncInteraction}var XI={chartData:void 0,computedData:void 0,dataStartIndex:0,dataEndIndex:0},E6=Un({name:"chartData",initialState:XI,reducers:{setChartData(e,t){if(e.chartData=t.payload,t.payload==null){e.dataStartIndex=0,e.dataEndIndex=0;return}t.payload.length>0&&e.dataEndIndex!==t.payload.length-1&&(e.dataEndIndex=t.payload.length-1)},setComputedData(e,t){e.computedData=t.payload},setDataStartEndIndexes(e,t){var{startIndex:n,endIndex:r}=t.payload;n!=null&&(e.dataStartIndex=n),r!=null&&(e.dataEndIndex=r)}}}),{setChartData:dA,setDataStartEndIndexes:VI,setComputedData:lQ}=E6.actions,FI=E6.reducer,WI=["x","y"];function pA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Bo(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?pA(Object(n),!0).forEach(function(r){ZI(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):pA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function ZI(e,t,n){return(t=QI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function QI(e){var t=JI(e,"string");return typeof t=="symbol"?t:t+""}function JI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function eq(e,t){if(e==null)return{};var n,r,o=tq(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function tq(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var A6=()=>{};function nq(){var e=ye(gy),t=ye(vy),n=Dt(),r=ye(ak),o=ye(wa),l=bd(),u=yd(),f=ye(d=>d.rootProps.className);b.useEffect(()=>{if(e==null)return A6;var d=(p,h,g)=>{if(t!==g&&e===p){if(r==="index"){var y;if(u&&h!==null&&h!==void 0&&(y=h.payload)!==null&&y!==void 0&&y.coordinate&&h.payload.sourceViewBox){var w=h.payload.coordinate,{x:E,y:S}=w,A=eq(w,WI),{x:T,y:M,width:k,height:P}=h.payload.sourceViewBox,_=Bo(Bo({},A),{},{x:u.x+(k?(E-T)/k:0)*u.width,y:u.y+(P?(S-M)/P:0)*u.height});n(Bo(Bo({},h),{},{payload:Bo(Bo({},h.payload),{},{coordinate:_})}))}else n(h);return}if(o!=null){var z;if(typeof r=="function"){var R={activeTooltipIndex:h.payload.index==null?void 0:Number(h.payload.index),isTooltipActive:h.payload.active,activeIndex:h.payload.index==null?void 0:Number(h.payload.index),activeLabel:h.payload.label,activeDataKey:h.payload.dataKey,activeCoordinate:h.payload.coordinate},q=r(o,R);z=o[q]}else r==="value"&&(z=o.find($=>String($.value)===h.payload.label));var{coordinate:J}=h.payload;if(z==null||h.payload.active===!1||J==null||u==null){n(Lv({active:!1,coordinate:void 0,dataKey:void 0,index:null,label:void 0,sourceViewBox:void 0}));return}var{x:re,y:K}=J,V=Math.min(re,u.x+u.width),ue=Math.min(K,u.y+u.height),fe={x:l==="horizontal"?z.coordinate:V,y:l==="horizontal"?ue:z.coordinate},ge=Lv({active:h.payload.active,coordinate:fe,dataKey:h.payload.dataKey,index:String(z.index),label:h.payload.label,sourceViewBox:h.payload.sourceViewBox});n(ge)}}};return Is.on(Iv,d),()=>{Is.off(Iv,d)}},[f,n,t,e,r,o,l,u])}function rq(){var e=ye(gy),t=ye(vy),n=Dt();b.useEffect(()=>{if(e==null)return A6;var r=(o,l,u)=>{t!==u&&e===o&&n(VI(l))};return Is.on(fA,r),()=>{Is.off(fA,r)}},[n,t,e])}function aq(){var e=Dt();b.useEffect(()=>{e(KI())},[e]),nq(),rq()}function iq(e,t,n,r,o,l){var u=ye(w=>kI(w,e,t)),f=ye(vy),d=ye(gy),p=ye(ak),h=ye(GI),g=h?.active,y=yd();b.useEffect(()=>{if(!g&&d!=null&&f!=null){var w=Lv({active:l,coordinate:n,dataKey:u,index:o,label:typeof r=="number"?String(r):r,sourceViewBox:y});Is.emit(Iv,d,w,f)}},[g,n,u,o,r,f,d,p,l,y])}function hA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function mA(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?hA(Object(n),!0).forEach(function(r){oq(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):hA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function oq(e,t,n){return(t=lq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function lq(e){var t=sq(e,"string");return typeof t=="symbol"?t:t+""}function sq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function uq(e){return e.dataKey}function cq(e,t){return b.isValidElement(e)?b.cloneElement(e,t):typeof e=="function"?b.createElement(e,t):b.createElement(T$,t)}var gA=[],fq={allowEscapeViewBox:{x:!1,y:!1},animationDuration:400,animationEasing:"ease",axisId:0,contentStyle:{},cursor:!0,filterNull:!0,isAnimationActive:!Yi.isSsr,itemSorter:"name",itemStyle:{},labelStyle:{},offset:10,reverseDirection:{x:!1,y:!1},separator:" : ",trigger:"hover",useTranslate3d:!1,wrapperStyle:{}};function O6(e){var t=An(e,fq),{active:n,allowEscapeViewBox:r,animationDuration:o,animationEasing:l,content:u,filterNull:f,isAnimationActive:d,offset:p,payloadUniqBy:h,position:g,reverseDirection:y,useTranslate3d:w,wrapperStyle:E,cursor:S,shared:A,trigger:T,defaultIndex:M,portal:k,axisId:P}=t,_=Dt(),z=typeof M=="number"?String(M):M;b.useEffect(()=>{_(DU({shared:A,trigger:T,axisId:P,active:n,defaultIndex:z}))},[_,A,T,P,n,z]);var R=yd(),q=WT(),J=CU(A),{activeIndex:re,isActive:K}=ye(Ie=>PI(Ie,J,T,z)),V=ye(Ie=>_I(Ie,J,T,z)),ue=ye(Ie=>b6(Ie,J,T,z)),fe=ye(Ie=>MI(Ie,J,T,z)),ge=V,$=BI(),G=n??K,[ie,ce]=yN([ge,G]),Se=J==="axis"?ue:void 0;iq(J,T,fe,Se,re,G);var Ue=k??$;if(Ue==null)return null;var we=ge??gA;G||(we=gA),f&&we.length&&(we=YR(ge.filter(Ie=>Ie.value!=null&&(Ie.hide!==!0||t.includeHidden)),h,uq));var ke=we.length>0,Le=b.createElement(z$,{allowEscapeViewBox:r,animationDuration:o,animationEasing:l,isAnimationActive:d,active:G,coordinate:fe,hasPayload:ke,offset:p,position:g,reverseDirection:y,useTranslate3d:w,viewBox:R,wrapperStyle:E,lastBoundingBox:ie,innerRef:ce,hasPortalFromProps:!!k},cq(u,mA(mA({},t),{},{payload:we,label:Se,active:G,coordinate:fe,accessibilityLayer:q})));return b.createElement(b.Fragment,null,pj.createPortal(Le,Ue),G&&b.createElement(LI,{cursor:S,tooltipEventType:J,coordinate:fe,payload:ge,index:re}))}var j6=e=>null;j6.displayName="Cell";function dq(e,t,n){return(t=pq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function pq(e){var t=hq(e,"string");return typeof t=="symbol"?t:t+""}function hq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class mq{constructor(t){dq(this,"cache",new Map),this.maxSize=t}get(t){var n=this.cache.get(t);return n!==void 0&&(this.cache.delete(t),this.cache.set(t,n)),n}set(t,n){if(this.cache.has(t))this.cache.delete(t);else if(this.cache.size>=this.maxSize){var r=this.cache.keys().next().value;this.cache.delete(r)}this.cache.set(t,n)}clear(){this.cache.clear()}size(){return this.cache.size}}function vA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function gq(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?vA(Object(n),!0).forEach(function(r){vq(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):vA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function vq(e,t,n){return(t=yq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function yq(e){var t=bq(e,"string");return typeof t=="symbol"?t:t+""}function bq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var xq={cacheSize:2e3,enableCache:!0},T6=gq({},xq),yA=new mq(T6.cacheSize),wq={position:"absolute",top:"-20000px",left:0,padding:0,margin:0,border:"none",whiteSpace:"pre"},bA="recharts_measurement_span";function Sq(e,t){var n=t.fontSize||"",r=t.fontFamily||"",o=t.fontWeight||"",l=t.fontStyle||"",u=t.letterSpacing||"",f=t.textTransform||"";return"".concat(e,"|").concat(n,"|").concat(r,"|").concat(o,"|").concat(l,"|").concat(u,"|").concat(f)}var xA=(e,t)=>{try{var n=document.getElementById(bA);n||(n=document.createElement("span"),n.setAttribute("id",bA),n.setAttribute("aria-hidden","true"),document.body.appendChild(n)),Object.assign(n.style,wq,t),n.textContent="".concat(e);var r=n.getBoundingClientRect();return{width:r.width,height:r.height}}catch{return{width:0,height:0}}},ks=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t==null||Yi.isSsr)return{width:0,height:0};if(!T6.enableCache)return xA(t,n);var r=Sq(t,n),o=yA.get(r);if(o)return o;var l=xA(t,n);return yA.set(r,l),l},wA=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,SA=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,Eq=/^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,Aq=/(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,C6={cm:96/2.54,mm:96/25.4,pt:96/72,pc:96/6,in:96,Q:96/(2.54*40),px:1},Oq=Object.keys(C6),Io="NaN";function jq(e,t){return e*C6[t]}class wn{static parse(t){var n,[,r,o]=(n=Aq.exec(t))!==null&&n!==void 0?n:[];return new wn(parseFloat(r),o??"")}constructor(t,n){this.num=t,this.unit=n,this.num=t,this.unit=n,ar(t)&&(this.unit=""),n!==""&&!Eq.test(n)&&(this.num=NaN,this.unit=""),Oq.includes(n)&&(this.num=jq(t,n),this.unit="px")}add(t){return this.unit!==t.unit?new wn(NaN,""):new wn(this.num+t.num,this.unit)}subtract(t){return this.unit!==t.unit?new wn(NaN,""):new wn(this.num-t.num,this.unit)}multiply(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new wn(NaN,""):new wn(this.num*t.num,this.unit||t.unit)}divide(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new wn(NaN,""):new wn(this.num/t.num,this.unit||t.unit)}toString(){return"".concat(this.num).concat(this.unit)}isNaN(){return ar(this.num)}}function k6(e){if(e.includes(Io))return Io;for(var t=e;t.includes("*")||t.includes("/");){var n,[,r,o,l]=(n=wA.exec(t))!==null&&n!==void 0?n:[],u=wn.parse(r??""),f=wn.parse(l??""),d=o==="*"?u.multiply(f):u.divide(f);if(d.isNaN())return Io;t=t.replace(wA,d.toString())}for(;t.includes("+")||/.-\d+(?:\.\d+)?/.test(t);){var p,[,h,g,y]=(p=SA.exec(t))!==null&&p!==void 0?p:[],w=wn.parse(h??""),E=wn.parse(y??""),S=g==="+"?w.add(E):w.subtract(E);if(S.isNaN())return Io;t=t.replace(SA,S.toString())}return t}var EA=/\(([^()]*)\)/;function Tq(e){for(var t=e,n;(n=EA.exec(t))!=null;){var[,r]=n;t=t.replace(EA,k6(r))}return t}function Cq(e){var t=e.replace(/\s+/g,"");return t=Tq(t),t=k6(t),t}function kq(e){try{return Cq(e)}catch{return Io}}function Pg(e){var t=kq(e.slice(5,-1));return t===Io?"":t}var Mq=["x","y","lineHeight","capHeight","scaleToFit","textAnchor","verticalAnchor","fill"],_q=["dx","dy","angle","className","breakAll"];function qv(){return qv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},qv.apply(null,arguments)}function AA(e,t){if(e==null)return{};var n,r,o=Pq(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function Pq(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var M6=/[ \f\n\r\t\v\u2028\u2029]+/,_6=e=>{var{children:t,breakAll:n,style:r}=e;try{var o=[];mt(t)||(n?o=t.toString().split(""):o=t.toString().split(M6));var l=o.map(f=>({word:f,width:ks(f,r).width})),u=n?0:ks(" ",r).width;return{wordsWithComputedWidth:l,spaceWidth:u}}catch{return null}},Dq=(e,t,n,r,o)=>{var{maxLines:l,children:u,style:f,breakAll:d}=e,p=be(l),h=u,g=function(){var K=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];return K.reduce((V,ue)=>{var{word:fe,width:ge}=ue,$=V[V.length-1];if($&&(r==null||o||$.width+ge+n<Number(r)))$.words.push(fe),$.width+=ge+n;else{var G={words:[fe],width:ge};V.push(G)}return V},[])},y=g(t),w=re=>re.reduce((K,V)=>K.width>V.width?K:V);if(!p||o)return y;var E=y.length>l||w(y).width>Number(r);if(!E)return y;for(var S="…",A=re=>{var K=h.slice(0,re),V=_6({breakAll:d,style:f,children:K+S}).wordsWithComputedWidth,ue=g(V),fe=ue.length>l||w(ue).width>Number(r);return[fe,ue]},T=0,M=h.length-1,k=0,P;T<=M&&k<=h.length-1;){var _=Math.floor((T+M)/2),z=_-1,[R,q]=A(z),[J]=A(_);if(!R&&!J&&(T=_+1),R&&J&&(M=_-1),!R&&J){P=q;break}k++}return P||y},OA=e=>{var t=mt(e)?[]:e.toString().split(M6);return[{words:t}]},zq=e=>{var{width:t,scaleToFit:n,children:r,style:o,breakAll:l,maxLines:u}=e;if((t||n)&&!Yi.isSsr){var f,d,p=_6({breakAll:l,children:r,style:o});if(p){var{wordsWithComputedWidth:h,spaceWidth:g}=p;f=h,d=g}else return OA(r);return Dq({breakAll:l,children:r,maxLines:u,style:o},f,d,t,n)}return OA(r)},jA="#808080",Uy=b.forwardRef((e,t)=>{var{x:n=0,y:r=0,lineHeight:o="1em",capHeight:l="0.71em",scaleToFit:u=!1,textAnchor:f="start",verticalAnchor:d="end",fill:p=jA}=e,h=AA(e,Mq),g=b.useMemo(()=>zq({breakAll:h.breakAll,children:h.children,maxLines:h.maxLines,scaleToFit:u,style:h.style,width:h.width}),[h.breakAll,h.children,h.maxLines,u,h.style,h.width]),{dx:y,dy:w,angle:E,className:S,breakAll:A}=h,T=AA(h,_q);if(!Rr(n)||!Rr(r)||g.length===0)return null;var M=n+(be(y)?y:0),k=r+(be(w)?w:0),P;switch(d){case"start":P=Pg("calc(".concat(l,")"));break;case"middle":P=Pg("calc(".concat((g.length-1)/2," * -").concat(o," + (").concat(l," / 2))"));break;default:P=Pg("calc(".concat(g.length-1," * -").concat(o,")"));break}var _=[];if(u){var z=g[0].width,{width:R}=h;_.push("scale(".concat(be(R)?R/z:1,")"))}return E&&_.push("rotate(".concat(E,", ").concat(M,", ").concat(k,")")),_.length&&(T.transform=_.join(" ")),b.createElement("text",qv({},fn(T),{ref:t,x:M,y:k,className:tt("recharts-text",S),textAnchor:f,fill:p.includes("url")?jA:p}),g.map((q,J)=>{var re=q.words.join(A?"":" ");return b.createElement("tspan",{x:M,dy:J===0?P:o,key:"".concat(re,"-").concat(J)},re)}))});Uy.displayName="Text";var Rq=["labelRef"];function Nq(e,t){if(e==null)return{};var n,r,o=$q(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function $q(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function TA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Et(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?TA(Object(n),!0).forEach(function(r){Lq(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):TA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function Lq(e,t,n){return(t=Bq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Bq(e){var t=Uq(e,"string");return typeof t=="symbol"?t:t+""}function Uq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function ra(){return ra=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},ra.apply(null,arguments)}var P6=b.createContext(null),Iq=e=>{var{x:t,y:n,width:r,height:o,children:l}=e,u=b.useMemo(()=>({x:t,y:n,width:r,height:o}),[t,n,r,o]);return b.createElement(P6.Provider,{value:u},l)},D6=()=>{var e=b.useContext(P6),t=yd();return e||t},qq=b.createContext(null),Hq=()=>{var e=b.useContext(qq),t=ye(uk);return e||t},Yq=e=>{var{value:t,formatter:n}=e,r=mt(e.children)?t:e.children;return typeof n=="function"?n(r):r},Iy=e=>e!=null&&typeof e=="function",Kq=(e,t)=>{var n=Sn(t-e),r=Math.min(Math.abs(t-e),360);return n*r},Gq=(e,t,n,r,o)=>{var{offset:l,className:u}=e,{cx:f,cy:d,innerRadius:p,outerRadius:h,startAngle:g,endAngle:y,clockWise:w}=o,E=(p+h)/2,S=Kq(g,y),A=S>=0?1:-1,T,M;switch(t){case"insideStart":T=g+A*l,M=w;break;case"insideEnd":T=y-A*l,M=!w;break;case"end":T=y+A*l,M=w;break;default:throw new Error("Unsupported position ".concat(t))}M=S<=0?M:!M;var k=Zt(f,d,E,T),P=Zt(f,d,E,T+(M?1:-1)*359),_="M".concat(k.x,",").concat(k.y,`
    A`).concat(E,",").concat(E,",0,1,").concat(M?0:1,`,
    `).concat(P.x,",").concat(P.y),z=mt(e.id)?_s("recharts-radial-line-"):e.id;return b.createElement("text",ra({},r,{dominantBaseline:"central",className:tt("recharts-radial-bar-label",u)}),b.createElement("defs",null,b.createElement("path",{id:z,d:_})),b.createElement("textPath",{xlinkHref:"#".concat(z)},n))},Xq=(e,t,n)=>{var{cx:r,cy:o,innerRadius:l,outerRadius:u,startAngle:f,endAngle:d}=e,p=(f+d)/2;if(n==="outside"){var{x:h,y:g}=Zt(r,o,u+t,p);return{x:h,y:g,textAnchor:h>=r?"start":"end",verticalAnchor:"middle"}}if(n==="center")return{x:r,y:o,textAnchor:"middle",verticalAnchor:"middle"};if(n==="centerTop")return{x:r,y:o,textAnchor:"middle",verticalAnchor:"start"};if(n==="centerBottom")return{x:r,y:o,textAnchor:"middle",verticalAnchor:"end"};var y=(l+u)/2,{x:w,y:E}=Zt(r,o,y,p);return{x:w,y:E,textAnchor:"middle",verticalAnchor:"middle"}},z6=e=>"cx"in e&&be(e.cx),Vq=(e,t)=>{var{parentViewBox:n,offset:r,position:o}=e,l;n!=null&&!z6(n)&&(l=n);var{x:u,y:f,width:d,height:p}=t,h=p>=0?1:-1,g=h*r,y=h>0?"end":"start",w=h>0?"start":"end",E=d>=0?1:-1,S=E*r,A=E>0?"end":"start",T=E>0?"start":"end";if(o==="top"){var M={x:u+d/2,y:f-h*r,textAnchor:"middle",verticalAnchor:y};return Et(Et({},M),l?{height:Math.max(f-l.y,0),width:d}:{})}if(o==="bottom"){var k={x:u+d/2,y:f+p+g,textAnchor:"middle",verticalAnchor:w};return Et(Et({},k),l?{height:Math.max(l.y+l.height-(f+p),0),width:d}:{})}if(o==="left"){var P={x:u-S,y:f+p/2,textAnchor:A,verticalAnchor:"middle"};return Et(Et({},P),l?{width:Math.max(P.x-l.x,0),height:p}:{})}if(o==="right"){var _={x:u+d+S,y:f+p/2,textAnchor:T,verticalAnchor:"middle"};return Et(Et({},_),l?{width:Math.max(l.x+l.width-_.x,0),height:p}:{})}var z=l?{width:d,height:p}:{};return o==="insideLeft"?Et({x:u+S,y:f+p/2,textAnchor:T,verticalAnchor:"middle"},z):o==="insideRight"?Et({x:u+d-S,y:f+p/2,textAnchor:A,verticalAnchor:"middle"},z):o==="insideTop"?Et({x:u+d/2,y:f+g,textAnchor:"middle",verticalAnchor:w},z):o==="insideBottom"?Et({x:u+d/2,y:f+p-g,textAnchor:"middle",verticalAnchor:y},z):o==="insideTopLeft"?Et({x:u+S,y:f+g,textAnchor:T,verticalAnchor:w},z):o==="insideTopRight"?Et({x:u+d-S,y:f+g,textAnchor:A,verticalAnchor:w},z):o==="insideBottomLeft"?Et({x:u+S,y:f+p-g,textAnchor:T,verticalAnchor:y},z):o==="insideBottomRight"?Et({x:u+d-S,y:f+p-g,textAnchor:A,verticalAnchor:y},z):o&&typeof o=="object"&&(be(o.x)||fa(o.x))&&(be(o.y)||fa(o.y))?Et({x:u+xr(o.x,d),y:f+xr(o.y,p),textAnchor:"end",verticalAnchor:"end"},z):Et({x:u+d/2,y:f+p/2,textAnchor:"middle",verticalAnchor:"middle"},z)},Fq={offset:5};function Xa(e){var t=An(e,Fq),{viewBox:n,position:r,value:o,children:l,content:u,className:f="",textBreakAll:d,labelRef:p}=t,h=Hq(),g=D6(),y=r==="center"?g:h??g,w=n||y;if(!w||mt(o)&&mt(l)&&!b.isValidElement(u)&&typeof u!="function")return null;var E=Et(Et({},t),{},{viewBox:w});if(b.isValidElement(u)){var{labelRef:S}=E,A=Nq(E,Rq);return b.cloneElement(u,A)}var T;if(typeof u=="function"){if(T=b.createElement(u,E),b.isValidElement(T))return T}else T=Yq(t);var M=z6(w),k=fn(t);if(M&&(r==="insideStart"||r==="insideEnd"||r==="end"))return Gq(t,r,T,k,w);var P=M?Xq(w,t.offset,t.position):Vq(t,w);return b.createElement(Uy,ra({ref:p,className:tt("recharts-label",f)},k,P,{breakAll:d}),T)}Xa.displayName="Label";var Wq=(e,t,n)=>{if(!e)return null;var r={viewBox:t,labelRef:n};return e===!0?b.createElement(Xa,ra({key:"label-implicit"},r)):Rr(e)?b.createElement(Xa,ra({key:"label-implicit",value:e},r)):b.isValidElement(e)?e.type===Xa?b.cloneElement(e,Et({key:"label-implicit"},r)):b.createElement(Xa,ra({key:"label-implicit",content:e},r)):Iy(e)?b.createElement(Xa,ra({key:"label-implicit",content:e},r)):e&&typeof e=="object"?b.createElement(Xa,ra({},e,{key:"label-implicit"},r)):null};function Zq(e){var{label:t,labelRef:n}=e,r=D6();return Wq(t,r,n)||null}var Dg={},zg={},CA;function Qq(){return CA||(CA=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n[n.length-1]}e.last=t})(zg)),zg}var Rg={},kA;function Jq(){return kA||(kA=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Array.isArray(n)?n:Array.from(n)}e.toArray=t})(Rg)),Rg}var MA;function eH(){return MA||(MA=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Qq(),n=Jq(),r=D0();function o(l){if(r.isArrayLike(l))return t.last(n.toArray(l))}e.last=o})(Dg)),Dg}var Ng,_A;function tH(){return _A||(_A=1,Ng=eH().last),Ng}var nH=tH();const rH=ni(nH);var aH=["valueAccessor"],iH=["dataKey","clockWise","id","textBreakAll"];function Uf(){return Uf=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Uf.apply(null,arguments)}function PA(e,t){if(e==null)return{};var n,r,o=oH(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function oH(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var lH=e=>Array.isArray(e.value)?rH(e.value):e.value,R6=b.createContext(void 0),N6=R6.Provider,$6=b.createContext(void 0);$6.Provider;function sH(){return b.useContext(R6)}function uH(){return b.useContext($6)}function lf(e){var{valueAccessor:t=lH}=e,n=PA(e,aH),{dataKey:r,clockWise:o,id:l,textBreakAll:u}=n,f=PA(n,iH),d=sH(),p=uH(),h=d||p;return!h||!h.length?null:b.createElement(br,{className:"recharts-label-list"},h.map((g,y)=>{var w,E=mt(r)?t(g,y):Ht(g&&g.payload,r),S=mt(l)?{}:{id:"".concat(l,"-").concat(y)};return b.createElement(Xa,Uf({key:"label-".concat(y)},fn(g),f,S,{fill:(w=n.fill)!==null&&w!==void 0?w:g.fill,parentViewBox:g.parentViewBox,value:E,textBreakAll:u,viewBox:g.viewBox,index:y}))}))}lf.displayName="LabelList";function L6(e){var{label:t}=e;return t?t===!0?b.createElement(lf,{key:"labelList-implicit"}):b.isValidElement(t)||Iy(t)?b.createElement(lf,{key:"labelList-implicit",content:t}):typeof t=="object"?b.createElement(lf,Uf({key:"labelList-implicit"},t,{type:String(t.type)})):null:null}function Hv(){return Hv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Hv.apply(null,arguments)}var B6=e=>{var{cx:t,cy:n,r,className:o}=e,l=tt("recharts-dot",o);return t===+t&&n===+n&&r===+r?b.createElement("circle",Hv({},yr(e),_0(e),{className:l,cx:t,cy:n,r})):null},cH={radiusAxis:{},angleAxis:{}},U6=Un({name:"polarAxis",initialState:cH,reducers:{addRadiusAxis(e,t){e.radiusAxis[t.payload.id]=t.payload},removeRadiusAxis(e,t){delete e.radiusAxis[t.payload.id]},addAngleAxis(e,t){e.angleAxis[t.payload.id]=t.payload},removeAngleAxis(e,t){delete e.angleAxis[t.payload.id]}}}),{addRadiusAxis:sQ,removeRadiusAxis:uQ,addAngleAxis:cQ,removeAngleAxis:fQ}=U6.actions,fH=U6.reducer,$g={exports:{}},et={};/**
 * @license React
 * react-is.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var DA;function dH(){if(DA)return et;DA=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.consumer"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),p=Symbol.for("react.suspense_list"),h=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),y=Symbol.for("react.view_transition"),w=Symbol.for("react.client.reference");function E(S){if(typeof S=="object"&&S!==null){var A=S.$$typeof;switch(A){case e:switch(S=S.type,S){case n:case o:case r:case d:case p:case y:return S;default:switch(S=S&&S.$$typeof,S){case u:case f:case g:case h:return S;case l:return S;default:return A}}case t:return A}}}return et.ContextConsumer=l,et.ContextProvider=u,et.Element=e,et.ForwardRef=f,et.Fragment=n,et.Lazy=g,et.Memo=h,et.Portal=t,et.Profiler=o,et.StrictMode=r,et.Suspense=d,et.SuspenseList=p,et.isContextConsumer=function(S){return E(S)===l},et.isContextProvider=function(S){return E(S)===u},et.isElement=function(S){return typeof S=="object"&&S!==null&&S.$$typeof===e},et.isForwardRef=function(S){return E(S)===f},et.isFragment=function(S){return E(S)===n},et.isLazy=function(S){return E(S)===g},et.isMemo=function(S){return E(S)===h},et.isPortal=function(S){return E(S)===t},et.isProfiler=function(S){return E(S)===o},et.isStrictMode=function(S){return E(S)===r},et.isSuspense=function(S){return E(S)===d},et.isSuspenseList=function(S){return E(S)===p},et.isValidElementType=function(S){return typeof S=="string"||typeof S=="function"||S===n||S===o||S===r||S===d||S===p||typeof S=="object"&&S!==null&&(S.$$typeof===g||S.$$typeof===h||S.$$typeof===u||S.$$typeof===l||S.$$typeof===f||S.$$typeof===w||S.getModuleId!==void 0)},et.typeOf=E,et}var zA;function pH(){return zA||(zA=1,$g.exports=dH()),$g.exports}var hH=pH(),RA=e=>typeof e=="string"?e:e?e.displayName||e.name||"Component":"",NA=null,Lg=null,I6=e=>{if(e===NA&&Array.isArray(Lg))return Lg;var t=[];return b.Children.forEach(e,n=>{mt(n)||(hH.isFragment(n)?t=t.concat(I6(n.props.children)):t.push(n))}),Lg=t,NA=e,t};function mH(e,t){var n=[],r=[];return Array.isArray(t)?r=t.map(o=>RA(o)):r=[RA(t)],I6(e).forEach(o=>{var l=Xo(o,"type.displayName")||Xo(o,"type.name");r.indexOf(l)!==-1&&n.push(o)}),n}var q6=e=>e&&typeof e=="object"&&"clipDot"in e?!!e.clipDot:!0,Bg={},$A;function gH(){return $A||($A=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){if(typeof n!="object"||n==null)return!1;if(Object.getPrototypeOf(n)===null)return!0;if(Object.prototype.toString.call(n)!=="[object Object]"){const o=n[Symbol.toStringTag];return o==null||!Object.getOwnPropertyDescriptor(n,Symbol.toStringTag)?.writable?!1:n.toString()===`[object ${o}]`}let r=n;for(;Object.getPrototypeOf(r)!==null;)r=Object.getPrototypeOf(r);return Object.getPrototypeOf(n)===r}e.isPlainObject=t})(Bg)),Bg}var Ug,LA;function vH(){return LA||(LA=1,Ug=gH().isPlainObject),Ug}var yH=vH();const bH=ni(yH);function BA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function UA(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?BA(Object(n),!0).forEach(function(r){xH(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):BA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function xH(e,t,n){return(t=wH(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function wH(e){var t=SH(e,"string");return typeof t=="symbol"?t:t+""}function SH(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function If(){return If=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},If.apply(null,arguments)}var IA=(e,t,n,r,o)=>{var l=n-r,u;return u="M ".concat(e,",").concat(t),u+="L ".concat(e+n,",").concat(t),u+="L ".concat(e+n-l/2,",").concat(t+o),u+="L ".concat(e+n-l/2-r,",").concat(t+o),u+="L ".concat(e,",").concat(t," Z"),u},EH={x:0,y:0,upperWidth:0,lowerWidth:0,height:0,isUpdateAnimationActive:!1,animationBegin:0,animationDuration:1500,animationEasing:"ease"},AH=e=>{var t=An(e,EH),{x:n,y:r,upperWidth:o,lowerWidth:l,height:u,className:f}=t,{animationEasing:d,animationDuration:p,animationBegin:h,isUpdateAnimationActive:g}=t,y=b.useRef(null),[w,E]=b.useState(-1),S=b.useRef(o),A=b.useRef(l),T=b.useRef(u),M=b.useRef(n),k=b.useRef(r),P=Sd(e,"trapezoid-");if(b.useEffect(()=>{if(y.current&&y.current.getTotalLength)try{var fe=y.current.getTotalLength();fe&&E(fe)}catch{}},[]),n!==+n||r!==+r||o!==+o||l!==+l||u!==+u||o===0&&l===0||u===0)return null;var _=tt("recharts-trapezoid",f);if(!g)return b.createElement("g",null,b.createElement("path",If({},fn(t),{className:_,d:IA(n,r,o,l,u)})));var z=S.current,R=A.current,q=T.current,J=M.current,re=k.current,K="0px ".concat(w===-1?1:w,"px"),V="".concat(w,"px 0px"),ue=QT(["strokeDasharray"],p,d);return b.createElement(wd,{animationId:P,key:P,canBegin:w>0,duration:p,easing:d,isActive:g,begin:h},fe=>{var ge=Tt(z,o,fe),$=Tt(R,l,fe),G=Tt(q,u,fe),ie=Tt(J,n,fe),ce=Tt(re,r,fe);y.current&&(S.current=ge,A.current=$,T.current=G,M.current=ie,k.current=ce);var Se=fe>0?{transition:ue,strokeDasharray:V}:{strokeDasharray:K};return b.createElement("path",If({},fn(t),{className:_,d:IA(ie,ce,ge,$,G),ref:y,style:UA(UA({},Se),t.style)}))})},OH=["option","shapeType","propTransformer","activeClassName","isActive"];function jH(e,t){if(e==null)return{};var n,r,o=TH(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function TH(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function qA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function qf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?qA(Object(n),!0).forEach(function(r){CH(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):qA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function CH(e,t,n){return(t=kH(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function kH(e){var t=MH(e,"string");return typeof t=="symbol"?t:t+""}function MH(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function _H(e,t){return qf(qf({},t),e)}function PH(e,t){return e==="symbols"}function HA(e){var{shapeType:t,elementProps:n}=e;switch(t){case"rectangle":return b.createElement(nC,n);case"trapezoid":return b.createElement(AH,n);case"sector":return b.createElement(iC,n);case"symbols":if(PH(t))return b.createElement(Jj,n);break;default:return null}}function DH(e){return b.isValidElement(e)?e.props:e}function zH(e){var{option:t,shapeType:n,propTransformer:r=_H,activeClassName:o="recharts-active-shape",isActive:l}=e,u=jH(e,OH),f;if(b.isValidElement(t))f=b.cloneElement(t,qf(qf({},u),DH(t)));else if(typeof t=="function")f=t(u);else if(bH(t)&&typeof t!="boolean"){var d=r(t,u);f=b.createElement(HA,{shapeType:n,elementProps:d})}else{var p=u;f=b.createElement(HA,{shapeType:n,elementProps:p})}return l?b.createElement(br,{className:o},f):f}var H6=(e,t)=>{var n=Dt();return(r,o)=>l=>{e?.(r,o,l),n(Jk({activeIndex:String(o),activeDataKey:t,activeCoordinate:r.tooltipPosition}))}},Y6=e=>{var t=Dt();return(n,r)=>o=>{e?.(n,r,o),t(zU())}},K6=(e,t)=>{var n=Dt();return(r,o)=>l=>{e?.(r,o,l),n(RU({activeIndex:String(o),activeDataKey:t,activeCoordinate:r.tooltipPosition}))}};function G6(e){var{fn:t,args:n}=e,r=Dt(),o=pn();return b.useLayoutEffect(()=>{if(!o){var l=t(n);return r(_U(l)),()=>{r(PU(l))}}},[t,n,r,o]),null}var RH=()=>{};function X6(e){var{legendPayload:t}=e,n=Dt(),r=pn();return b.useLayoutEffect(()=>r?RH:(n(x$(t)),()=>{n(w$(t))}),[n,r,t]),null}var Ig,NH=()=>{var[e]=b.useState(()=>_s("uid-"));return e},$H=(Ig=Z3.useId)!==null&&Ig!==void 0?Ig:NH;function LH(e,t){var n=$H();return t||(e?"".concat(e,"-").concat(n):n)}var BH=b.createContext(void 0),V6=e=>{var{id:t,type:n,children:r}=e,o=LH("recharts-".concat(n),t);return b.createElement(BH.Provider,{value:o},r(o))},UH={cartesianItems:[],polarItems:[]},F6=Un({name:"graphicalItems",initialState:UH,reducers:{addCartesianGraphicalItem:{reducer(e,t){e.cartesianItems.push(t.payload)},prepare:sn()},replaceCartesianGraphicalItem:{reducer(e,t){var{prev:n,next:r}=t.payload,o=sa(e).cartesianItems.indexOf(n);o>-1&&(e.cartesianItems[o]=r)},prepare:sn()},removeCartesianGraphicalItem:{reducer(e,t){var n=sa(e).cartesianItems.indexOf(t.payload);n>-1&&e.cartesianItems.splice(n,1)},prepare:sn()},addPolarGraphicalItem:{reducer(e,t){e.polarItems.push(t.payload)},prepare:sn()},removePolarGraphicalItem:{reducer(e,t){var n=sa(e).polarItems.indexOf(t.payload);n>-1&&e.polarItems.splice(n,1)},prepare:sn()}}}),{addCartesianGraphicalItem:IH,replaceCartesianGraphicalItem:qH,removeCartesianGraphicalItem:HH,addPolarGraphicalItem:dQ,removePolarGraphicalItem:pQ}=F6.actions,YH=F6.reducer;function W6(e){var t=Dt(),n=b.useRef(null);return b.useLayoutEffect(()=>{n.current===null?t(IH(e)):n.current!==e&&t(qH({prev:n.current,next:e})),n.current=e},[t,e]),b.useLayoutEffect(()=>()=>{n.current&&(t(HH(n.current)),n.current=null)},[t]),null}function YA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function KA(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?YA(Object(n),!0).forEach(function(r){KH(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):YA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function KH(e,t,n){return(t=GH(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function GH(e){var t=XH(e,"string");return typeof t=="symbol"?t:t+""}function XH(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var VH={xAxis:{},yAxis:{},zAxis:{}},Z6=Un({name:"cartesianAxis",initialState:VH,reducers:{addXAxis:{reducer(e,t){e.xAxis[t.payload.id]=t.payload},prepare:sn()},removeXAxis:{reducer(e,t){delete e.xAxis[t.payload.id]},prepare:sn()},addYAxis:{reducer(e,t){e.yAxis[t.payload.id]=t.payload},prepare:sn()},removeYAxis:{reducer(e,t){delete e.yAxis[t.payload.id]},prepare:sn()},addZAxis:{reducer(e,t){e.zAxis[t.payload.id]=t.payload},prepare:sn()},removeZAxis:{reducer(e,t){delete e.zAxis[t.payload.id]},prepare:sn()},updateYAxisWidth(e,t){var{id:n,width:r}=t.payload,o=e.yAxis[n];if(o){var l=o.widthHistory||[];if(l.length===3&&l[0]===l[2]&&r===l[1]&&r!==o.width&&Math.abs(r-l[0])<=1)return;var u=[...l,r].slice(-3);e.yAxis[n]=KA(KA({},e.yAxis[n]),{},{width:r,widthHistory:u})}}}}),{addXAxis:FH,removeXAxis:WH,addYAxis:ZH,removeYAxis:QH,addZAxis:hQ,removeZAxis:mQ,updateYAxisWidth:JH}=Z6.actions,eY=Z6.reducer,tY=Y([Yt],e=>{if(e)return{top:e.top,bottom:e.bottom,left:e.left,right:e.right}}),nY=Y([tY,ga,va],(e,t,n)=>{if(!(!e||t==null||n==null))return{x:e.left,y:e.top,width:Math.max(0,t-e.left-e.right),height:Math.max(0,n-e.top-e.bottom)}}),qy=()=>ye(nY),rY=()=>ye(wI);function GA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function XA(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?GA(Object(n),!0).forEach(function(r){aY(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):GA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function aY(e,t,n){return(t=iY(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function iY(e){var t=oY(e,"string");return typeof t=="symbol"?t:t+""}function oY(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var lY=e=>{var{point:t,childIndex:n,mainColor:r,activeDot:o,dataKey:l}=e;if(o===!1||t.x==null||t.y==null)return null;var u=XA(XA({index:n,dataKey:l,cx:t.x,cy:t.y,r:4,fill:r??"none",strokeWidth:2,stroke:"#fff",payload:t.payload,value:t.value},Ys(o)),_0(o)),f;return b.isValidElement(o)?f=b.cloneElement(o,u):typeof o=="function"?f=o(u):f=b.createElement(B6,u),b.createElement(br,{className:"recharts-active-dot"},f)};function sY(e){var{points:t,mainColor:n,activeDot:r,itemDataKey:o}=e,l=ye(Ui),u=rY();if(t==null||u==null)return null;var f=t.find(d=>u.includes(d.payload));return mt(f)?null:lY({point:f,childIndex:Number(l),mainColor:n,dataKey:o,activeDot:r})}var uY="Invariant failed";function cY(e,t){throw new Error(uY)}var fY=["x","y"];function Yv(){return Yv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Yv.apply(null,arguments)}function VA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function ws(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?VA(Object(n),!0).forEach(function(r){dY(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):VA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function dY(e,t,n){return(t=pY(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function pY(e){var t=hY(e,"string");return typeof t=="symbol"?t:t+""}function hY(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function mY(e,t){if(e==null)return{};var n,r,o=gY(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function gY(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function vY(e,t){var{x:n,y:r}=e,o=mY(e,fY),l="".concat(n),u=parseInt(l,10),f="".concat(r),d=parseInt(f,10),p="".concat(t.height||o.height),h=parseInt(p,10),g="".concat(t.width||o.width),y=parseInt(g,10);return ws(ws(ws(ws(ws({},t),o),u?{x:u}:{}),d?{y:d}:{}),{},{height:h,width:y,name:t.name,radius:t.radius})}function Hy(e){return b.createElement(zH,Yv({shapeType:"rectangle",propTransformer:vY,activeClassName:"recharts-active-bar"},e))}var yY=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return(r,o)=>{if(be(t))return t;var l=be(r)||mt(r);return l?t(r,o):(l||cY(),n)}},bY={},Q6=Un({name:"errorBars",initialState:bY,reducers:{addErrorBar:(e,t)=>{var{itemId:n,errorBar:r}=t.payload;e[n]||(e[n]=[]),e[n].push(r)},replaceErrorBar:(e,t)=>{var{itemId:n,prev:r,next:o}=t.payload;e[n]&&(e[n]=e[n].map(l=>l.dataKey===r.dataKey&&l.direction===r.direction?o:l))},removeErrorBar:(e,t)=>{var{itemId:n,errorBar:r}=t.payload;e[n]&&(e[n]=e[n].filter(o=>o.dataKey!==r.dataKey||o.direction!==r.direction))}}}),{addErrorBar:gQ,replaceErrorBar:vQ,removeErrorBar:yQ}=Q6.actions,xY=Q6.reducer,wY=["children"];function SY(e,t){if(e==null)return{};var n,r,o=EY(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function EY(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var AY={data:[],xAxisId:"xAxis-0",yAxisId:"yAxis-0",dataPointFormatter:()=>({x:0,y:0,value:0}),errorBarOffset:0},OY=b.createContext(AY);function J6(e){var{children:t}=e,n=SY(e,wY);return b.createElement(OY.Provider,{value:n},t)}function Yy(e,t){var n,r,o=ye(p=>ba(p,e)),l=ye(p=>xa(p,t)),u=(n=o?.allowDataOverflow)!==null&&n!==void 0?n:Dn.allowDataOverflow,f=(r=l?.allowDataOverflow)!==null&&r!==void 0?r:zn.allowDataOverflow,d=u||f;return{needClip:d,needClipX:u,needClipY:f}}function eM(e){var{xAxisId:t,yAxisId:n,clipPathId:r}=e,o=qy(),{needClipX:l,needClipY:u,needClip:f}=Yy(t,n);if(!f)return null;var{x:d,y:p,width:h,height:g}=o;return b.createElement("clipPath",{id:"clipPath-".concat(r)},b.createElement("rect",{x:l?d:d-h/2,y:u?p:p-g/2,width:l?h:h*2,height:u?g:g*2}))}var jY=["onMouseEnter","onMouseLeave","onClick"],TY=["value","background","tooltipPosition"],CY=["id"],kY=["onMouseEnter","onClick","onMouseLeave"];function ti(){return ti=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},ti.apply(null,arguments)}function FA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function un(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?FA(Object(n),!0).forEach(function(r){MY(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):FA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function MY(e,t,n){return(t=_Y(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function _Y(e){var t=PY(e,"string");return typeof t=="symbol"?t:t+""}function PY(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Hf(e,t){if(e==null)return{};var n,r,o=DY(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function DY(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var zY=e=>{var{dataKey:t,name:n,fill:r,legendType:o,hide:l}=e;return[{inactive:l,dataKey:t,type:o,color:r,value:pd(n,t),payload:e}]};function RY(e){var{dataKey:t,stroke:n,strokeWidth:r,fill:o,name:l,hide:u,unit:f}=e;return{dataDefinedOnItem:void 0,positions:void 0,settings:{stroke:n,strokeWidth:r,fill:o,dataKey:t,nameKey:void 0,name:pd(l,t),hide:u,type:e.tooltipType,color:e.fill,unit:f}}}function NY(e){var t=ye(Ui),{data:n,dataKey:r,background:o,allOtherBarProps:l}=e,{onMouseEnter:u,onMouseLeave:f,onClick:d}=l,p=Hf(l,jY),h=H6(u,r),g=Y6(f),y=K6(d,r);if(!o||n==null)return null;var w=Ys(o);return b.createElement(b.Fragment,null,n.map((E,S)=>{var{value:A,background:T,tooltipPosition:M}=E,k=Hf(E,TY);if(!T)return null;var P=h(E,S),_=g(E,S),z=y(E,S),R=un(un(un(un(un({option:o,isActive:String(S)===t},k),{},{fill:"#eee"},T),w),P0(p,E,S)),{},{onMouseEnter:P,onMouseLeave:_,onClick:z,dataKey:r,index:S,className:"recharts-bar-background-rectangle"});return b.createElement(Hy,ti({key:"background-bar-".concat(S)},R))}))}function $Y(e){var{showLabels:t,children:n,rects:r}=e,o=r?.map(l=>{var u={x:l.x,y:l.y,width:l.width,height:l.height};return un(un({},u),{},{value:l.value,payload:l.payload,parentViewBox:l.parentViewBox,viewBox:u,fill:l.fill})});return b.createElement(N6,{value:t?o:void 0},n)}function LY(e){var{shape:t,activeBar:n,baseProps:r,entry:o,index:l,dataKey:u}=e,f=ye(Ui),d=ye(h6),p=n&&String(l)===f&&(d==null||u===d),h=p?n:t;return b.createElement(Hy,ti({},r,{name:String(r.name)},o,{isActive:p,option:h,index:l,dataKey:u}))}function BY(e){var{shape:t,baseProps:n,entry:r,index:o,dataKey:l}=e;return b.createElement(Hy,ti({},n,{name:String(n.name)},r,{isActive:!1,option:t,index:o,dataKey:l}))}function UY(e){var{data:t,props:n}=e,r=yr(n),{id:o}=r,l=Hf(r,CY),{shape:u,dataKey:f,activeBar:d}=n,{onMouseEnter:p,onClick:h,onMouseLeave:g}=n,y=Hf(n,kY),w=H6(p,f),E=Y6(g),S=K6(h,f);return t?b.createElement(b.Fragment,null,t.map((A,T)=>b.createElement(br,ti({key:"rectangle-".concat(A?.x,"-").concat(A?.y,"-").concat(A?.value,"-").concat(T),className:"recharts-bar-rectangle"},P0(y,A,T),{onMouseEnter:w(A,T),onMouseLeave:E(A,T),onClick:S(A,T)}),d?b.createElement(LY,{shape:u,activeBar:d,baseProps:l,entry:A,index:T,dataKey:f}):b.createElement(BY,{shape:u,baseProps:l,entry:A,index:T,dataKey:f})))):null}function IY(e){var{props:t,previousRectanglesRef:n}=e,{data:r,layout:o,isAnimationActive:l,animationBegin:u,animationDuration:f,animationEasing:d,onAnimationEnd:p,onAnimationStart:h}=t,g=n.current,y=Sd(t,"recharts-bar-"),[w,E]=b.useState(!1),S=!w,A=b.useCallback(()=>{typeof p=="function"&&p(),E(!1)},[p]),T=b.useCallback(()=>{typeof h=="function"&&h(),E(!0)},[h]);return b.createElement($Y,{showLabels:S,rects:r},b.createElement(wd,{animationId:y,begin:u,duration:f,isActive:l,easing:d,onAnimationEnd:A,onAnimationStart:T,key:y},M=>{var k=M===1?r:r?.map((P,_)=>{var z=g&&g[_];if(z)return un(un({},P),{},{x:Tt(z.x,P.x,M),y:Tt(z.y,P.y,M),width:Tt(z.width,P.width,M),height:Tt(z.height,P.height,M)});if(o==="horizontal"){var R=Tt(0,P.height,M);return un(un({},P),{},{y:P.y+P.height-R,height:R})}var q=Tt(0,P.width,M);return un(un({},P),{},{width:q})});return M>0&&(n.current=k??null),k==null?null:b.createElement(br,null,b.createElement(UY,{props:t,data:k}))}),b.createElement(L6,{label:t.label}),t.children)}function qY(e){var t=b.useRef(null);return b.createElement(IY,{previousRectanglesRef:t,props:e})}var tM=0,HY=(e,t)=>{var n=Array.isArray(e.value)?e.value[1]:e.value;return{x:e.x,y:e.y,value:n,errorVal:Ht(e,t)}};class YY extends b.PureComponent{render(){var{hide:t,data:n,dataKey:r,className:o,xAxisId:l,yAxisId:u,needClip:f,background:d,id:p}=this.props;if(t||n==null)return null;var h=tt("recharts-bar",o),g=p;return b.createElement(br,{className:h,id:p},f&&b.createElement("defs",null,b.createElement(eM,{clipPathId:g,xAxisId:l,yAxisId:u})),b.createElement(br,{className:"recharts-bar-rectangles",clipPath:f?"url(#clipPath-".concat(g,")"):void 0},b.createElement(NY,{data:n,dataKey:r,background:d,allOtherBarProps:this.props}),b.createElement(qY,this.props)))}}var KY={activeBar:!1,animationBegin:0,animationDuration:400,animationEasing:"ease",hide:!1,isAnimationActive:!Yi.isSsr,legendType:"rect",minPointSize:tM,xAxisId:0,yAxisId:0};function GY(e){var{xAxisId:t,yAxisId:n,hide:r,legendType:o,minPointSize:l,activeBar:u,animationBegin:f,animationDuration:d,animationEasing:p,isAnimationActive:h}=e,{needClip:g}=Yy(t,n),y=bd(),w=pn(),E=mH(e.children,j6),S=ye(M=>xK(M,t,n,w,e.id,E));if(y!=="vertical"&&y!=="horizontal")return null;var A,T=S?.[0];return T==null||T.height==null||T.width==null?A=0:A=y==="vertical"?T.height/2:T.width/2,b.createElement(J6,{xAxisId:t,yAxisId:n,data:S,dataPointFormatter:HY,errorBarOffset:A},b.createElement(YY,ti({},e,{layout:y,needClip:g,data:S,xAxisId:t,yAxisId:n,hide:r,legendType:o,minPointSize:l,activeBar:u,animationBegin:f,animationDuration:d,animationEasing:p,isAnimationActive:h})))}function XY(e){var{layout:t,barSettings:{dataKey:n,minPointSize:r},pos:o,bandSize:l,xAxis:u,yAxis:f,xAxisTicks:d,yAxisTicks:p,stackedData:h,displayedData:g,offset:y,cells:w,parentViewBox:E}=e,S=t==="horizontal"?f:u,A=h?S.scale.domain():null,T=N5({numericAxis:S});return g.map((M,k)=>{var P,_,z,R,q,J;h?P=M5(h[k],A):(P=Ht(M,n),Array.isArray(P)||(P=[T,P]));var re=yY(r,tM)(P[1],k);if(t==="horizontal"){var K,[V,ue]=[f.scale(P[0]),f.scale(P[1])];_=z2({axis:u,ticks:d,bandSize:l,offset:o.offset,entry:M,index:k}),z=(K=ue??V)!==null&&K!==void 0?K:void 0,R=o.size;var fe=V-ue;if(q=ar(fe)?0:fe,J={x:_,y:y.top,width:R,height:y.height},Math.abs(re)>0&&Math.abs(q)<Math.abs(re)){var ge=Sn(q||re)*(Math.abs(re)-Math.abs(q));z-=ge,q+=ge}}else{var[$,G]=[u.scale(P[0]),u.scale(P[1])];if(_=$,z=z2({axis:f,ticks:p,bandSize:l,offset:o.offset,entry:M,index:k}),R=G-$,q=o.size,J={x:y.left,y:z,width:y.width,height:q},Math.abs(re)>0&&Math.abs(R)<Math.abs(re)){var ie=Sn(R||re)*(Math.abs(re)-Math.abs(R));R+=ie}}if(_==null||z==null||R==null||q==null)return null;var ce=un(un({},M),{},{x:_,y:z,width:R,height:q,value:h?P:P[1],payload:M,background:J,tooltipPosition:{x:_+R/2,y:z+q/2},parentViewBox:E},w&&w[k]&&w[k].props);return ce}).filter(Boolean)}function VY(e){var t=An(e,KY),n=pn();return b.createElement(V6,{id:t.id,type:"bar"},r=>b.createElement(b.Fragment,null,b.createElement(X6,{legendPayload:zY(t)}),b.createElement(G6,{fn:RY,args:t}),b.createElement(W6,{type:"bar",id:r,data:void 0,xAxisId:t.xAxisId,yAxisId:t.yAxisId,zAxisId:0,dataKey:t.dataKey,stackId:R5(t.stackId),hide:t.hide,barSize:t.barSize,minPointSize:t.minPointSize,maxBarSize:t.maxBarSize,isPanorama:n}),b.createElement(GY,ti({},t,{id:r}))))}var nM=b.memo(VY);nM.displayName="Bar";function WA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Hc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?WA(Object(n),!0).forEach(function(r){FY(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):WA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function FY(e,t,n){return(t=WY(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function WY(e){var t=ZY(e,"string");return typeof t=="symbol"?t:t+""}function ZY(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var QY=(e,t)=>t,JY=(e,t,n)=>n,eK=(e,t,n,r)=>r,tK=(e,t,n,r,o)=>o,iu=Y([Ld,tK],(e,t)=>e.filter(n=>n.type==="bar").find(n=>n.id===t)),nK=Y([iu],e=>e?.maxBarSize),rK=(e,t,n,r,o,l)=>l,ZA=(e,t,n)=>{var r=n??e;if(!mt(r))return xr(r,t,0)},aK=Y([Ke,Ld,QY,JY,eK],(e,t,n,r,o)=>t.filter(l=>e==="horizontal"?l.xAxisId===n:l.yAxisId===r).filter(l=>l.isPanorama===o).filter(l=>l.hide===!1).filter(l=>l.type==="bar")),iK=(e,t,n,r)=>{var o=Ke(e);return o==="horizontal"?$v(e,"yAxis",n,r):$v(e,"xAxis",t,r)},oK=(e,t,n)=>{var r=Ke(e);return r==="horizontal"?nA(e,"xAxis",t):nA(e,"yAxis",n)},lK=(e,t,n)=>{var r={},o=e.filter(Rd),l=e.filter(p=>p.stackId==null),u=o.reduce((p,h)=>(p[h.stackId]||(p[h.stackId]=[]),p[h.stackId].push(h),p),r),f=Object.entries(u).map(p=>{var[h,g]=p,y=g.map(E=>E.dataKey),w=ZA(t,n,g[0].barSize);return{stackId:h,dataKeys:y,barSize:w}}),d=l.map(p=>{var h=[p.dataKey].filter(y=>y!=null),g=ZA(t,n,p.barSize);return{stackId:void 0,dataKeys:h,barSize:g}});return[...f,...d]},sK=Y([aK,TB,oK],lK),uK=(e,t,n,r,o)=>{var l,u,f=iu(e,t,n,r,o);if(f!=null){var d=Ke(e),p=nk(e),{maxBarSize:h}=f,g=mt(h)?p:h,y,w;return d==="horizontal"?(y=ei(e,"xAxis",t,r),w=Ja(e,"xAxis",t,r)):(y=ei(e,"yAxis",n,r),w=Ja(e,"yAxis",n,r)),(l=(u=zs(y,w,!0))!==null&&u!==void 0?u:g)!==null&&l!==void 0?l:0}},rM=(e,t,n,r)=>{var o=Ke(e),l,u;return o==="horizontal"?(l=ei(e,"xAxis",t,r),u=Ja(e,"xAxis",t,r)):(l=ei(e,"yAxis",n,r),u=Ja(e,"yAxis",n,r)),zs(l,u)};function cK(e,t,n,r,o){var l=r.length;if(!(l<1)){var u=xr(e,n,0,!0),f,d=[];if(an(r[0].barSize)){var p=!1,h=n/l,g=r.reduce((T,M)=>T+(M.barSize||0),0);g+=(l-1)*u,g>=n&&(g-=(l-1)*u,u=0),g>=n&&h>0&&(p=!0,h*=.9,g=l*h);var y=(n-g)/2>>0,w={offset:y-u,size:0};f=r.reduce((T,M)=>{var k,P={stackId:M.stackId,dataKeys:M.dataKeys,position:{offset:w.offset+w.size+u,size:p?h:(k=M.barSize)!==null&&k!==void 0?k:0}},_=[...T,P];return w=_[_.length-1].position,_},d)}else{var E=xr(t,n,0,!0);n-2*E-(l-1)*u<=0&&(u=0);var S=(n-2*E-(l-1)*u)/l;S>1&&(S>>=0);var A=an(o)?Math.min(S,o):S;f=r.reduce((T,M,k)=>[...T,{stackId:M.stackId,dataKeys:M.dataKeys,position:{offset:E+(S+u)*k+(S-A)/2,size:A}}],d)}return f}}var fK=(e,t,n,r,o,l,u)=>{var f=mt(u)?t:u,d=cK(n,r,o!==l?o:l,e,f);return o!==l&&d!=null&&(d=d.map(p=>Hc(Hc({},p),{},{position:Hc(Hc({},p.position),{},{offset:p.position.offset-o/2})}))),d},dK=Y([sK,nk,jB,rk,uK,rM,nK],fK),pK=(e,t,n,r)=>ei(e,"xAxis",t,r),hK=(e,t,n,r)=>ei(e,"yAxis",n,r),mK=(e,t,n,r)=>Ja(e,"xAxis",t,r),gK=(e,t,n,r)=>Ja(e,"yAxis",n,r),vK=Y([dK,iu],(e,t)=>{if(!(e==null||t==null)){var n=e.find(r=>r.stackId===t.stackId&&t.dataKey!=null&&r.dataKeys.includes(t.dataKey));if(n!=null)return n.position}}),yK=(e,t)=>{var n=wy(t);if(!(!e||n==null||t==null)){var{stackId:r}=t;if(r!=null){var o=e[r];if(o){var{stackedData:l}=o;if(l)return l.find(u=>u.key===n)}}}},bK=Y([iK,iu],yK),xK=Y([Yt,q0,pK,hK,mK,gK,vK,Ke,kd,rM,bK,iu,rK],(e,t,n,r,o,l,u,f,d,p,h,g,y)=>{var{chartData:w,dataStartIndex:E,dataEndIndex:S}=d;if(!(g==null||u==null||t==null||f!=="horizontal"&&f!=="vertical"||n==null||r==null||o==null||l==null||p==null)){var{data:A}=g,T;if(A!=null&&A.length>0?T=A:T=w?.slice(E,S+1),T!=null)return XY({layout:f,barSettings:g,pos:u,parentViewBox:t,bandSize:p,xAxis:n,yAxis:r,xAxisTicks:o,yAxisTicks:l,stackedData:h,displayedData:T,offset:e,cells:y})}}),wK=e=>{var{chartData:t}=e,n=Dt(),r=pn();return b.useEffect(()=>r?()=>{}:(n(dA(t)),()=>{n(dA(void 0))}),[t,n,r]),null},QA={x:0,y:0,width:0,height:0,padding:{top:0,right:0,bottom:0,left:0}},aM=Un({name:"brush",initialState:QA,reducers:{setBrushSettings(e,t){return t.payload==null?QA:t.payload}}}),{setBrushSettings:bQ}=aM.actions,SK=aM.reducer;function EK(e,t,n){return(t=AK(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function AK(e){var t=OK(e,"string");return typeof t=="symbol"?t:t+""}function OK(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class Ky{static create(t){return new Ky(t)}constructor(t){this.scale=t}get domain(){return this.scale.domain}get range(){return this.scale.range}get rangeMin(){return this.range()[0]}get rangeMax(){return this.range()[1]}get bandwidth(){return this.scale.bandwidth}apply(t){var{bandAware:n,position:r}=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t!==void 0){if(r)switch(r){case"start":return this.scale(t);case"middle":{var o=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+o}case"end":{var l=this.bandwidth?this.bandwidth():0;return this.scale(t)+l}default:return this.scale(t)}if(n){var u=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+u}return this.scale(t)}}isInRange(t){var n=this.range(),r=n[0],o=n[n.length-1];return r<=o?t>=r&&t<=o:t>=o&&t<=r}}EK(Ky,"EPS",1e-4);function jK(e){return(e%180+180)%180}var TK=function(t){var{width:n,height:r}=t,o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,l=jK(o),u=l*Math.PI/180,f=Math.atan(r/n),d=u>f&&u<Math.PI-f?r/Math.sin(u):n/Math.cos(u);return Math.abs(d)},CK={dots:[],areas:[],lines:[]},iM=Un({name:"referenceElements",initialState:CK,reducers:{addDot:(e,t)=>{e.dots.push(t.payload)},removeDot:(e,t)=>{var n=sa(e).dots.findIndex(r=>r===t.payload);n!==-1&&e.dots.splice(n,1)},addArea:(e,t)=>{e.areas.push(t.payload)},removeArea:(e,t)=>{var n=sa(e).areas.findIndex(r=>r===t.payload);n!==-1&&e.areas.splice(n,1)},addLine:(e,t)=>{e.lines.push(t.payload)},removeLine:(e,t)=>{var n=sa(e).lines.findIndex(r=>r===t.payload);n!==-1&&e.lines.splice(n,1)}}}),{addDot:xQ,removeDot:wQ,addArea:SQ,removeArea:EQ,addLine:AQ,removeLine:OQ}=iM.actions,kK=iM.reducer,MK=b.createContext(void 0),_K=e=>{var{children:t}=e,[n]=b.useState("".concat(_s("recharts"),"-clip")),r=qy();if(r==null)return null;var{x:o,y:l,width:u,height:f}=r;return b.createElement(MK.Provider,{value:n},b.createElement("defs",null,b.createElement("clipPath",{id:n},b.createElement("rect",{x:o,y:l,height:f,width:u}))),t)};function Jo(e,t){for(var n in e)if({}.hasOwnProperty.call(e,n)&&(!{}.hasOwnProperty.call(t,n)||e[n]!==t[n]))return!1;for(var r in t)if({}.hasOwnProperty.call(t,r)&&!{}.hasOwnProperty.call(e,r))return!1;return!0}function oM(e,t,n){if(t<1)return[];if(t===1&&n===void 0)return e;for(var r=[],o=0;o<e.length;o+=t)r.push(e[o]);return r}function PK(e,t,n){var r={width:e.width+t.width,height:e.height+t.height};return TK(r,n)}function DK(e,t,n){var r=n==="width",{x:o,y:l,width:u,height:f}=e;return t===1?{start:r?o:l,end:r?o+u:l+f}:{start:r?o+u:l+f,end:r?o:l}}function Yf(e,t,n,r,o){if(e*t<e*r||e*t>e*o)return!1;var l=n();return e*(t-e*l/2-r)>=0&&e*(t+e*l/2-o)<=0}function zK(e,t){return oM(e,t+1)}function RK(e,t,n,r,o){for(var l=(r||[]).slice(),{start:u,end:f}=t,d=0,p=1,h=u,g=function(){var E=r?.[d];if(E===void 0)return{v:oM(r,p)};var S=d,A,T=()=>(A===void 0&&(A=n(E,S)),A),M=E.coordinate,k=d===0||Yf(e,M,T,h,f);k||(d=0,h=u,p+=1),k&&(h=M+e*(T()/2+o),d+=p)},y;p<=l.length;)if(y=g(),y)return y.v;return[]}function JA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function nn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?JA(Object(n),!0).forEach(function(r){NK(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):JA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function NK(e,t,n){return(t=$K(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function $K(e){var t=LK(e,"string");return typeof t=="symbol"?t:t+""}function LK(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function BK(e,t,n,r,o){for(var l=(r||[]).slice(),u=l.length,{start:f}=t,{end:d}=t,p=function(y){var w=l[y],E,S=()=>(E===void 0&&(E=n(w,y)),E);if(y===u-1){var A=e*(w.coordinate+e*S()/2-d);l[y]=w=nn(nn({},w),{},{tickCoord:A>0?w.coordinate-A*e:w.coordinate})}else l[y]=w=nn(nn({},w),{},{tickCoord:w.coordinate});var T=Yf(e,w.tickCoord,S,f,d);T&&(d=w.tickCoord-e*(S()/2+o),l[y]=nn(nn({},w),{},{isShow:!0}))},h=u-1;h>=0;h--)p(h);return l}function UK(e,t,n,r,o,l){var u=(r||[]).slice(),f=u.length,{start:d,end:p}=t;if(l){var h=r[f-1],g=n(h,f-1),y=e*(h.coordinate+e*g/2-p);u[f-1]=h=nn(nn({},h),{},{tickCoord:y>0?h.coordinate-y*e:h.coordinate});var w=Yf(e,h.tickCoord,()=>g,d,p);w&&(p=h.tickCoord-e*(g/2+o),u[f-1]=nn(nn({},h),{},{isShow:!0}))}for(var E=l?f-1:f,S=function(M){var k=u[M],P,_=()=>(P===void 0&&(P=n(k,M)),P);if(M===0){var z=e*(k.coordinate-e*_()/2-d);u[M]=k=nn(nn({},k),{},{tickCoord:z<0?k.coordinate-z*e:k.coordinate})}else u[M]=k=nn(nn({},k),{},{tickCoord:k.coordinate});var R=Yf(e,k.tickCoord,_,d,p);R&&(d=k.tickCoord+e*(_()/2+o),u[M]=nn(nn({},k),{},{isShow:!0}))},A=0;A<E;A++)S(A);return u}function Gy(e,t,n){var{tick:r,ticks:o,viewBox:l,minTickGap:u,orientation:f,interval:d,tickFormatter:p,unit:h,angle:g}=e;if(!o||!o.length||!r)return[];if(be(d)||Yi.isSsr){var y;return(y=zK(o,be(d)?d:0))!==null&&y!==void 0?y:[]}var w=[],E=f==="top"||f==="bottom"?"width":"height",S=h&&E==="width"?ks(h,{fontSize:t,letterSpacing:n}):{width:0,height:0},A=(k,P)=>{var _=typeof p=="function"?p(k.value,P):k.value;return E==="width"?PK(ks(_,{fontSize:t,letterSpacing:n}),S,g):ks(_,{fontSize:t,letterSpacing:n})[E]},T=o.length>=2?Sn(o[1].coordinate-o[0].coordinate):1,M=DK(l,T,E);return d==="equidistantPreserveStart"?RK(T,M,A,o,u):(d==="preserveStart"||d==="preserveStartEnd"?w=UK(T,M,A,o,u,d==="preserveStartEnd"):w=BK(T,M,A,o,u),w.filter(k=>k.isShow))}var IK=e=>{var{ticks:t,label:n,labelGapWithTick:r=5,tickSize:o=0,tickMargin:l=0}=e,u=0;if(t){Array.from(t).forEach(h=>{if(h){var g=h.getBoundingClientRect();g.width>u&&(u=g.width)}});var f=n?n.getBoundingClientRect().width:0,d=o+l,p=u+d+f+(n?r:0);return Math.round(p)}return 0},qK=["axisLine","width","height","className","hide","ticks"],HK=["viewBox"],YK=["viewBox"];function Kv(e,t){if(e==null)return{};var n,r,o=KK(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function KK(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function Ii(){return Ii=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Ii.apply(null,arguments)}function eO(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Pt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?eO(Object(n),!0).forEach(function(r){GK(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):eO(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function GK(e,t,n){return(t=XK(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function XK(e){var t=VK(e,"string");return typeof t=="symbol"?t:t+""}function VK(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Xy={x:0,y:0,width:0,height:0,viewBox:{x:0,y:0,width:0,height:0},orientation:"bottom",ticks:[],stroke:"#666",tickLine:!0,axisLine:!0,tick:!0,mirror:!1,minTickGap:5,tickSize:6,tickMargin:2,interval:"preserveEnd"};function FK(e){var{x:t,y:n,width:r,height:o,orientation:l,mirror:u,axisLine:f,otherSvgProps:d}=e;if(!f)return null;var p=Pt(Pt(Pt({},d),yr(f)),{},{fill:"none"});if(l==="top"||l==="bottom"){var h=+(l==="top"&&!u||l==="bottom"&&u);p=Pt(Pt({},p),{},{x1:t,y1:n+h*o,x2:t+r,y2:n+h*o})}else{var g=+(l==="left"&&!u||l==="right"&&u);p=Pt(Pt({},p),{},{x1:t+g*r,y1:n,x2:t+g*r,y2:n+o})}return b.createElement("line",Ii({},p,{className:tt("recharts-cartesian-axis-line",Xo(f,"className"))}))}function WK(e,t,n,r,o,l,u,f,d){var p,h,g,y,w,E,S=f?-1:1,A=e.tickSize||u,T=be(e.tickCoord)?e.tickCoord:e.coordinate;switch(l){case"top":p=h=e.coordinate,y=n+ +!f*o,g=y-S*A,E=g-S*d,w=T;break;case"left":g=y=e.coordinate,h=t+ +!f*r,p=h-S*A,w=p-S*d,E=T;break;case"right":g=y=e.coordinate,h=t+ +f*r,p=h+S*A,w=p+S*d,E=T;break;default:p=h=e.coordinate,y=n+ +f*o,g=y+S*A,E=g+S*d,w=T;break}return{line:{x1:p,y1:g,x2:h,y2:y},tick:{x:w,y:E}}}function ZK(e,t){switch(e){case"left":return t?"start":"end";case"right":return t?"end":"start";default:return"middle"}}function QK(e,t){switch(e){case"left":case"right":return"middle";case"top":return t?"start":"end";default:return t?"end":"start"}}function JK(e){var{option:t,tickProps:n,value:r}=e,o,l=tt(n.className,"recharts-cartesian-axis-tick-value");if(b.isValidElement(t))o=b.cloneElement(t,Pt(Pt({},n),{},{className:l}));else if(typeof t=="function")o=t(Pt(Pt({},n),{},{className:l}));else{var u="recharts-cartesian-axis-tick-value";typeof t!="boolean"&&(u=tt(u,t?.className)),o=b.createElement(Uy,Ii({},n,{className:u}),r)}return o}function eG(e){var{ticks:t=[],tick:n,tickLine:r,stroke:o,tickFormatter:l,unit:u,padding:f,tickTextProps:d,orientation:p,mirror:h,x:g,y,width:w,height:E,tickSize:S,tickMargin:A,fontSize:T,letterSpacing:M,getTicksConfig:k,events:P}=e,_=Gy(Pt(Pt({},k),{},{ticks:t}),T,M),z=ZK(p,h),R=QK(p,h),q=yr(k),J=Ys(n),re={};typeof r=="object"&&(re=r);var K=Pt(Pt({},q),{},{fill:"none"},re),V=_.map((ue,fe)=>{var{line:ge,tick:$}=WK(ue,g,y,w,E,p,S,h,A),G=Pt(Pt(Pt(Pt({textAnchor:z,verticalAnchor:R},q),{},{stroke:"none",fill:o},J),$),{},{index:fe,payload:ue,visibleTicksCount:_.length,tickFormatter:l,padding:f},d);return b.createElement(br,Ii({className:"recharts-cartesian-axis-tick",key:"tick-".concat(ue.value,"-").concat(ue.coordinate,"-").concat(ue.tickCoord)},P0(P,ue,fe)),r&&b.createElement("line",Ii({},K,ge,{className:tt("recharts-cartesian-axis-tick-line",Xo(r,"className"))})),n&&b.createElement(JK,{option:n,tickProps:G,value:"".concat(typeof l=="function"?l(ue.value,fe):ue.value).concat(u||"")}))});return V.length>0?b.createElement("g",{className:"recharts-cartesian-axis-ticks"},V):null}var tG=b.forwardRef((e,t)=>{var{axisLine:n,width:r,height:o,className:l,hide:u,ticks:f}=e,d=Kv(e,qK),[p,h]=b.useState(""),[g,y]=b.useState(""),w=b.useRef(null);b.useImperativeHandle(t,()=>({getCalculatedWidth:()=>{var S;return IK({ticks:w.current,label:(S=e.labelRef)===null||S===void 0?void 0:S.current,labelGapWithTick:5,tickSize:e.tickSize,tickMargin:e.tickMargin})}}));var E=b.useCallback(S=>{if(S){var A=S.getElementsByClassName("recharts-cartesian-axis-tick-value");w.current=A;var T=A[0];if(T){var M=window.getComputedStyle(T),k=M.fontSize,P=M.letterSpacing;(k!==p||P!==g)&&(h(k),y(P))}}},[p,g]);return u||r!=null&&r<=0||o!=null&&o<=0?null:b.createElement(br,{className:tt("recharts-cartesian-axis",l),ref:E},b.createElement(FK,{x:e.x,y:e.y,width:r,height:o,orientation:e.orientation,mirror:e.mirror,axisLine:n,otherSvgProps:yr(e)}),b.createElement(eG,{ticks:f,tick:e.tick,tickLine:e.tickLine,stroke:e.stroke,tickFormatter:e.tickFormatter,unit:e.unit,padding:e.padding,tickTextProps:e.tickTextProps,orientation:e.orientation,mirror:e.mirror,x:e.x,y:e.y,width:e.width,height:e.height,tickSize:e.tickSize,tickMargin:e.tickMargin,fontSize:p,letterSpacing:g,getTicksConfig:e,events:d}),b.createElement(Iq,{x:e.x,y:e.y,width:e.width,height:e.height},b.createElement(Zq,{label:e.label,labelRef:e.labelRef}),e.children))}),nG=b.memo(tG,(e,t)=>{var{viewBox:n}=e,r=Kv(e,HK),{viewBox:o}=t,l=Kv(t,YK);return Jo(n,o)&&Jo(r,l)}),Vy=b.forwardRef((e,t)=>{var n=An(e,Xy);return b.createElement(nG,Ii({},n,{ref:t}))});Vy.displayName="CartesianAxis";var rG=["x1","y1","x2","y2","key"],aG=["offset"],iG=["xAxisId","yAxisId"],oG=["xAxisId","yAxisId"];function tO(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function rn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?tO(Object(n),!0).forEach(function(r){lG(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):tO(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function lG(e,t,n){return(t=sG(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function sG(e){var t=uG(e,"string");return typeof t=="symbol"?t:t+""}function uG(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function _i(){return _i=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},_i.apply(null,arguments)}function Kf(e,t){if(e==null)return{};var n,r,o=cG(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function cG(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var fG=e=>{var{fill:t}=e;if(!t||t==="none")return null;var{fillOpacity:n,x:r,y:o,width:l,height:u,ry:f}=e;return b.createElement("rect",{x:r,y:o,ry:f,width:l,height:u,stroke:"none",fill:t,fillOpacity:n,className:"recharts-cartesian-grid-bg"})};function lM(e,t){var n;if(b.isValidElement(e))n=b.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var{x1:r,y1:o,x2:l,y2:u,key:f}=t,d=Kf(t,rG),p=yr(d),{offset:h}=p,g=Kf(p,aG);n=b.createElement("line",_i({},g,{x1:r,y1:o,x2:l,y2:u,fill:"none",key:f}))}return n}function dG(e){var{x:t,width:n,horizontal:r=!0,horizontalPoints:o}=e;if(!r||!o||!o.length)return null;var{xAxisId:l,yAxisId:u}=e,f=Kf(e,iG),d=o.map((p,h)=>{var g=rn(rn({},f),{},{x1:t,y1:p,x2:t+n,y2:p,key:"line-".concat(h),index:h});return lM(r,g)});return b.createElement("g",{className:"recharts-cartesian-grid-horizontal"},d)}function pG(e){var{y:t,height:n,vertical:r=!0,verticalPoints:o}=e;if(!r||!o||!o.length)return null;var{xAxisId:l,yAxisId:u}=e,f=Kf(e,oG),d=o.map((p,h)=>{var g=rn(rn({},f),{},{x1:p,y1:t,x2:p,y2:t+n,key:"line-".concat(h),index:h});return lM(r,g)});return b.createElement("g",{className:"recharts-cartesian-grid-vertical"},d)}function hG(e){var{horizontalFill:t,fillOpacity:n,x:r,y:o,width:l,height:u,horizontalPoints:f,horizontal:d=!0}=e;if(!d||!t||!t.length)return null;var p=f.map(g=>Math.round(g+o-o)).sort((g,y)=>g-y);o!==p[0]&&p.unshift(0);var h=p.map((g,y)=>{var w=!p[y+1],E=w?o+u-g:p[y+1]-g;if(E<=0)return null;var S=y%t.length;return b.createElement("rect",{key:"react-".concat(y),y:g,x:r,height:E,width:l,stroke:"none",fill:t[S],fillOpacity:n,className:"recharts-cartesian-grid-bg"})});return b.createElement("g",{className:"recharts-cartesian-gridstripes-horizontal"},h)}function mG(e){var{vertical:t=!0,verticalFill:n,fillOpacity:r,x:o,y:l,width:u,height:f,verticalPoints:d}=e;if(!t||!n||!n.length)return null;var p=d.map(g=>Math.round(g+o-o)).sort((g,y)=>g-y);o!==p[0]&&p.unshift(0);var h=p.map((g,y)=>{var w=!p[y+1],E=w?o+u-g:p[y+1]-g;if(E<=0)return null;var S=y%n.length;return b.createElement("rect",{key:"react-".concat(y),x:g,y:l,width:E,height:f,stroke:"none",fill:n[S],fillOpacity:r,className:"recharts-cartesian-grid-bg"})});return b.createElement("g",{className:"recharts-cartesian-gridstripes-vertical"},h)}var gG=(e,t)=>{var{xAxis:n,width:r,height:o,offset:l}=e;return BT(Gy(rn(rn(rn({},Xy),n),{},{ticks:UT(n),viewBox:{x:0,y:0,width:r,height:o}})),l.left,l.left+l.width,t)},vG=(e,t)=>{var{yAxis:n,width:r,height:o,offset:l}=e;return BT(Gy(rn(rn(rn({},Xy),n),{},{ticks:UT(n),viewBox:{x:0,y:0,width:r,height:o}})),l.top,l.top+l.height,t)},yG={horizontal:!0,vertical:!0,horizontalPoints:[],verticalPoints:[],stroke:"#ccc",fill:"none",verticalFill:[],horizontalFill:[],xAxisId:0,yAxisId:0};function Fy(e){var t=XT(),n=VT(),r=GT(),o=rn(rn({},An(e,yG)),{},{x:be(e.x)?e.x:r.left,y:be(e.y)?e.y:r.top,width:be(e.width)?e.width:r.width,height:be(e.height)?e.height:r.height}),{xAxisId:l,yAxisId:u,x:f,y:d,width:p,height:h,syncWithTicks:g,horizontalValues:y,verticalValues:w}=o,E=pn(),S=ye(J=>rA(J,"xAxis",l,E)),A=ye(J=>rA(J,"yAxis",u,E));if(!be(p)||p<=0||!be(h)||h<=0||!be(f)||f!==+f||!be(d)||d!==+d)return null;var T=o.verticalCoordinatesGenerator||gG,M=o.horizontalCoordinatesGenerator||vG,{horizontalPoints:k,verticalPoints:P}=o;if((!k||!k.length)&&typeof M=="function"){var _=y&&y.length,z=M({yAxis:A?rn(rn({},A),{},{ticks:_?y:A.ticks}):void 0,width:t,height:n,offset:r},_?!0:g);Ef(Array.isArray(z),"horizontalCoordinatesGenerator should return Array but instead it returned [".concat(typeof z,"]")),Array.isArray(z)&&(k=z)}if((!P||!P.length)&&typeof T=="function"){var R=w&&w.length,q=T({xAxis:S?rn(rn({},S),{},{ticks:R?w:S.ticks}):void 0,width:t,height:n,offset:r},R?!0:g);Ef(Array.isArray(q),"verticalCoordinatesGenerator should return Array but instead it returned [".concat(typeof q,"]")),Array.isArray(q)&&(P=q)}return b.createElement("g",{className:"recharts-cartesian-grid"},b.createElement(fG,{fill:o.fill,fillOpacity:o.fillOpacity,x:o.x,y:o.y,width:o.width,height:o.height,ry:o.ry}),b.createElement(hG,_i({},o,{horizontalPoints:k})),b.createElement(mG,_i({},o,{verticalPoints:P})),b.createElement(dG,_i({},o,{offset:r,horizontalPoints:k,xAxis:S,yAxis:A})),b.createElement(pG,_i({},o,{offset:r,verticalPoints:P,xAxis:S,yAxis:A})))}Fy.displayName="CartesianGrid";var sM=(e,t,n,r)=>ei(e,"xAxis",t,r),uM=(e,t,n,r)=>Ja(e,"xAxis",t,r),cM=(e,t,n,r)=>ei(e,"yAxis",n,r),fM=(e,t,n,r)=>Ja(e,"yAxis",n,r),bG=Y([Ke,sM,cM,uM,fM],(e,t,n,r,o)=>ai(e,"xAxis")?zs(t,r,!1):zs(n,o,!1)),xG=(e,t,n,r,o)=>o;function wG(e){return e.type==="line"}var SG=Y([Ld,xG],(e,t)=>e.filter(wG).find(n=>n.id===t)),EG=Y([Ke,sM,cM,uM,fM,SG,bG,kd],(e,t,n,r,o,l,u,f)=>{var{chartData:d,dataStartIndex:p,dataEndIndex:h}=f;if(!(l==null||t==null||n==null||r==null||o==null||r.length===0||o.length===0||u==null)){var{dataKey:g,data:y}=l,w;if(y!=null&&y.length>0?w=y:w=d?.slice(p,h+1),w!=null)return GG({layout:e,xAxis:t,yAxis:n,xAxisTicks:r,yAxisTicks:o,dataKey:g,bandSize:u,displayedData:w})}});function AG(e){var t=Ys(e),n=3,r=2;if(t!=null){var{r:o,strokeWidth:l}=t,u=Number(o),f=Number(l);return(Number.isNaN(u)||u<0)&&(u=n),(Number.isNaN(f)||f<0)&&(f=r),{r:u,strokeWidth:f}}return{r:n,strokeWidth:r}}var OG=["id"],jG=["type","layout","connectNulls","needClip"],TG=["activeDot","animateNewValues","animationBegin","animationDuration","animationEasing","connectNulls","dot","hide","isAnimationActive","label","legendType","xAxisId","yAxisId","id"];function nO(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Nn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?nO(Object(n),!0).forEach(function(r){CG(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):nO(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function CG(e,t,n){return(t=kG(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function kG(e){var t=MG(e,"string");return typeof t=="symbol"?t:t+""}function MG(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Wy(e,t){if(e==null)return{};var n,r,o=_G(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function _G(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function qi(){return qi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},qi.apply(null,arguments)}var PG=e=>{var{dataKey:t,name:n,stroke:r,legendType:o,hide:l}=e;return[{inactive:l,dataKey:t,type:o,color:r,value:pd(n,t),payload:e}]};function DG(e){var{dataKey:t,data:n,stroke:r,strokeWidth:o,fill:l,name:u,hide:f,unit:d}=e;return{dataDefinedOnItem:n,positions:void 0,settings:{stroke:r,strokeWidth:o,fill:l,dataKey:t,nameKey:void 0,name:pd(u,t),hide:f,type:e.tooltipType,color:e.stroke,unit:d}}}var dM=(e,t)=>"".concat(t,"px ").concat(e-t,"px");function zG(e,t){for(var n=e.length%2!==0?[...e,0]:e,r=[],o=0;o<t;++o)r=[...r,...n];return r}var RG=(e,t,n)=>{var r=n.reduce((g,y)=>g+y);if(!r)return dM(t,e);for(var o=Math.floor(e/r),l=e%r,u=t-e,f=[],d=0,p=0;d<n.length;p+=n[d],++d)if(p+n[d]>l){f=[...n.slice(0,d),l-p];break}var h=f.length%2===0?[0,u]:[u];return[...zG(n,o),...f,...h].map(g=>"".concat(g,"px")).join(", ")};function NG(e,t){var n;if(b.isValidElement(e))n=b.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var r=tt("recharts-line-dot",typeof e!="boolean"?e.className:"");n=b.createElement(B6,qi({},t,{className:r}))}return n}function $G(e,t){return e==null?!1:t?!0:e.length===1}function LG(e){var{clipPathId:t,points:n,props:r}=e,{dot:o,dataKey:l,needClip:u}=r;if(!$G(n,o))return null;var{id:f}=r,d=Wy(r,OG),p=q6(o),h=yr(d),g=S8(o),y=n.map((E,S)=>{var A=Nn(Nn(Nn({key:"dot-".concat(S),r:3},h),g),{},{index:S,cx:E.x,cy:E.y,dataKey:l,value:E.value,payload:E.payload,points:n});return NG(o,A)}),w={clipPath:u?"url(#clipPath-".concat(p?"":"dots-").concat(t,")"):void 0};return b.createElement(br,qi({className:"recharts-line-dots",key:"dots"},w),y)}function BG(e){var{showLabels:t,children:n,points:r}=e,o=b.useMemo(()=>r?.map(l=>{var u={x:l.x,y:l.y,width:0,height:0};return Nn(Nn({},u),{},{value:l.value,payload:l.payload,viewBox:u,parentViewBox:void 0,fill:void 0})}),[r]);return b.createElement(N6,{value:t?o:null},n)}function rO(e){var{clipPathId:t,pathRef:n,points:r,strokeDasharray:o,props:l}=e,{type:u,layout:f,connectNulls:d,needClip:p}=l,h=Wy(l,jG),g=Nn(Nn({},fn(h)),{},{fill:"none",className:"recharts-line-curve",clipPath:p?"url(#clipPath-".concat(t,")"):void 0,points:r,type:u,layout:f,connectNulls:d,strokeDasharray:o??l.strokeDasharray});return b.createElement(b.Fragment,null,r?.length>1&&b.createElement(ZT,qi({},g,{pathRef:n})),b.createElement(LG,{points:r,clipPathId:t,props:l}))}function UG(e){try{return e&&e.getTotalLength&&e.getTotalLength()||0}catch{return 0}}function IG(e){var{clipPathId:t,props:n,pathRef:r,previousPointsRef:o,longestAnimatedLengthRef:l}=e,{points:u,strokeDasharray:f,isAnimationActive:d,animationBegin:p,animationDuration:h,animationEasing:g,animateNewValues:y,width:w,height:E,onAnimationEnd:S,onAnimationStart:A}=n,T=o.current,M=Sd(n,"recharts-line-"),[k,P]=b.useState(!1),_=!k,z=b.useCallback(()=>{typeof S=="function"&&S(),P(!1)},[S]),R=b.useCallback(()=>{typeof A=="function"&&A(),P(!0)},[A]),q=UG(r.current),J=l.current;return b.createElement(BG,{points:u,showLabels:_},n.children,b.createElement(wd,{animationId:M,begin:p,duration:h,isActive:d,easing:g,onAnimationEnd:z,onAnimationStart:R,key:M},re=>{var K=Tt(J,q+J,re),V=Math.min(K,q),ue;if(d)if(f){var fe="".concat(f).split(/[,\s]+/gim).map(G=>parseFloat(G));ue=RG(V,q,fe)}else ue=dM(q,V);else ue=f==null?void 0:String(f);if(T){var ge=T.length/u.length,$=re===1?u:u.map((G,ie)=>{var ce=Math.floor(ie*ge);if(T[ce]){var Se=T[ce];return Nn(Nn({},G),{},{x:Tt(Se.x,G.x,re),y:Tt(Se.y,G.y,re)})}return y?Nn(Nn({},G),{},{x:Tt(w*2,G.x,re),y:Tt(E/2,G.y,re)}):Nn(Nn({},G),{},{x:G.x,y:G.y})});return o.current=$,b.createElement(rO,{props:n,points:$,clipPathId:t,pathRef:r,strokeDasharray:ue})}return re>0&&q>0&&(o.current=u,l.current=V),b.createElement(rO,{props:n,points:u,clipPathId:t,pathRef:r,strokeDasharray:ue})}),b.createElement(L6,{label:n.label}))}function qG(e){var{clipPathId:t,props:n}=e,r=b.useRef(null),o=b.useRef(0),l=b.useRef(null);return b.createElement(IG,{props:n,clipPathId:t,previousPointsRef:r,longestAnimatedLengthRef:o,pathRef:l})}var HG=(e,t)=>({x:e.x,y:e.y,value:e.value,errorVal:Ht(e.payload,t)});class YG extends b.Component{render(){var{hide:t,dot:n,points:r,className:o,xAxisId:l,yAxisId:u,top:f,left:d,width:p,height:h,id:g,needClip:y}=this.props;if(t)return null;var w=tt("recharts-line",o),E=g,{r:S,strokeWidth:A}=AG(n),T=q6(n),M=S*2+A;return b.createElement(b.Fragment,null,b.createElement(br,{className:w},y&&b.createElement("defs",null,b.createElement(eM,{clipPathId:E,xAxisId:l,yAxisId:u}),!T&&b.createElement("clipPath",{id:"clipPath-dots-".concat(E)},b.createElement("rect",{x:d-M/2,y:f-M/2,width:p+M,height:h+M}))),b.createElement(J6,{xAxisId:l,yAxisId:u,data:r,dataPointFormatter:HG,errorBarOffset:0},b.createElement(qG,{props:this.props,clipPathId:E}))),b.createElement(sY,{activeDot:this.props.activeDot,points:r,mainColor:this.props.stroke,itemDataKey:this.props.dataKey}))}}var pM={activeDot:!0,animateNewValues:!0,animationBegin:0,animationDuration:1500,animationEasing:"ease",connectNulls:!1,dot:!0,fill:"#fff",hide:!1,isAnimationActive:!Yi.isSsr,label:!1,legendType:"line",stroke:"#3182bd",strokeWidth:1,xAxisId:0,yAxisId:0};function KG(e){var t=An(e,pM),{activeDot:n,animateNewValues:r,animationBegin:o,animationDuration:l,animationEasing:u,connectNulls:f,dot:d,hide:p,isAnimationActive:h,label:g,legendType:y,xAxisId:w,yAxisId:E,id:S}=t,A=Wy(t,TG),{needClip:T}=Yy(w,E),M=qy(),k=bd(),P=pn(),_=ye(re=>EG(re,w,E,P,S));if(k!=="horizontal"&&k!=="vertical"||_==null||M==null)return null;var{height:z,width:R,x:q,y:J}=M;return b.createElement(YG,qi({},A,{id:S,connectNulls:f,dot:d,activeDot:n,animateNewValues:r,animationBegin:o,animationDuration:l,animationEasing:u,isAnimationActive:h,hide:p,label:g,legendType:y,xAxisId:w,yAxisId:E,points:_,layout:k,height:z,width:R,left:q,top:J,needClip:T}))}function GG(e){var{layout:t,xAxis:n,yAxis:r,xAxisTicks:o,yAxisTicks:l,dataKey:u,bandSize:f,displayedData:d}=e;return d.map((p,h)=>{var g=Ht(p,u);if(t==="horizontal"){var y=D2({axis:n,ticks:o,bandSize:f,entry:p,index:h}),w=mt(g)?null:r.scale(g);return{x:y,y:w,value:g,payload:p}}var E=mt(g)?null:n.scale(g),S=D2({axis:r,ticks:l,bandSize:f,entry:p,index:h});return E==null||S==null?null:{x:E,y:S,value:g,payload:p}}).filter(Boolean)}function XG(e){var t=An(e,pM),n=pn();return b.createElement(V6,{id:t.id,type:"line"},r=>b.createElement(b.Fragment,null,b.createElement(X6,{legendPayload:PG(t)}),b.createElement(G6,{fn:DG,args:t}),b.createElement(W6,{type:"line",id:r,data:t.data,xAxisId:t.xAxisId,yAxisId:t.yAxisId,zAxisId:0,dataKey:t.dataKey,hide:t.hide,isPanorama:n}),b.createElement(KG,qi({},t,{id:r}))))}var hM=b.memo(XG);hM.displayName="Line";var VG=["dangerouslySetInnerHTML","ticks"],FG=["id"],WG=["domain"],ZG=["domain"];function Gv(){return Gv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Gv.apply(null,arguments)}function Gf(e,t){if(e==null)return{};var n,r,o=QG(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function QG(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function JG(e){var t=Dt();return b.useLayoutEffect(()=>(t(FH(e)),()=>{t(WH(e))}),[e,t]),null}var eX=e=>{var{xAxisId:t,className:n}=e,r=ye(q0),o=pn(),l="xAxis",u=ye(A=>cl(A,l,t,o)),f=ye(A=>Xk(A,l,t,o)),d=ye(A=>Hk(A,t)),p=ye(A=>wU(A,t)),h=ye(A=>dk(A,t));if(d==null||p==null||h==null)return null;var{dangerouslySetInnerHTML:g,ticks:y}=e,w=Gf(e,VG),{id:E}=h,S=Gf(h,FG);return b.createElement(Vy,Gv({},w,S,{scale:u,x:p.x,y:p.y,width:d.width,height:d.height,className:tt("recharts-".concat(l," ").concat(l),n),viewBox:r,ticks:f}))},tX={allowDataOverflow:Dn.allowDataOverflow,allowDecimals:Dn.allowDecimals,allowDuplicatedCategory:Dn.allowDuplicatedCategory,height:Dn.height,hide:!1,mirror:Dn.mirror,orientation:Dn.orientation,padding:Dn.padding,reversed:Dn.reversed,scale:Dn.scale,tickCount:Dn.tickCount,type:Dn.type,xAxisId:0},nX=e=>{var t,n,r,o,l,u=An(e,tX);return b.createElement(b.Fragment,null,b.createElement(JG,{interval:(t=u.interval)!==null&&t!==void 0?t:"preserveEnd",id:u.xAxisId,scale:u.scale,type:u.type,padding:u.padding,allowDataOverflow:u.allowDataOverflow,domain:u.domain,dataKey:u.dataKey,allowDuplicatedCategory:u.allowDuplicatedCategory,allowDecimals:u.allowDecimals,tickCount:u.tickCount,includeHidden:(n=u.includeHidden)!==null&&n!==void 0?n:!1,reversed:u.reversed,ticks:u.ticks,height:u.height,orientation:u.orientation,mirror:u.mirror,hide:u.hide,unit:u.unit,name:u.name,angle:(r=u.angle)!==null&&r!==void 0?r:0,minTickGap:(o=u.minTickGap)!==null&&o!==void 0?o:5,tick:(l=u.tick)!==null&&l!==void 0?l:!0,tickFormatter:u.tickFormatter}),b.createElement(eX,u))},rX=(e,t)=>{var{domain:n}=e,r=Gf(e,WG),{domain:o}=t,l=Gf(t,ZG);return Jo(r,l)?Array.isArray(n)&&n.length===2&&Array.isArray(o)&&o.length===2?n[0]===o[0]&&n[1]===o[1]:Jo({domain:n},{domain:o}):!1},Zy=b.memo(nX,rX);Zy.displayName="XAxis";var aX=["dangerouslySetInnerHTML","ticks"],iX=["id"],oX=["domain"],lX=["domain"];function Xv(){return Xv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Xv.apply(null,arguments)}function Xf(e,t){if(e==null)return{};var n,r,o=sX(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function sX(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function uX(e){var t=Dt();return b.useLayoutEffect(()=>(t(ZH(e)),()=>{t(QH(e))}),[e,t]),null}var cX=e=>{var{yAxisId:t,className:n,width:r,label:o}=e,l=b.useRef(null),u=b.useRef(null),f=ye(q0),d=pn(),p=Dt(),h="yAxis",g=ye(_=>cl(_,h,t,d)),y=ye(_=>Yk(_,t)),w=ye(_=>EU(_,t)),E=ye(_=>Xk(_,h,t,d)),S=ye(_=>pk(_,t));if(b.useLayoutEffect(()=>{if(!(r!=="auto"||!y||Iy(o)||b.isValidElement(o)||S==null)){var _=l.current;if(_){var z=_.getCalculatedWidth();Math.round(y.width)!==Math.round(z)&&p(JH({id:t,width:z}))}}},[E,y,p,o,t,r,S]),y==null||w==null||S==null)return null;var{dangerouslySetInnerHTML:A,ticks:T}=e,M=Xf(e,aX),{id:k}=S,P=Xf(S,iX);return b.createElement(Vy,Xv({},M,P,{ref:l,labelRef:u,scale:g,x:w.x,y:w.y,tickTextProps:r==="auto"?{width:void 0}:{width:r},width:y.width,height:y.height,className:tt("recharts-".concat(h," ").concat(h),n),viewBox:f,ticks:E}))},fX={allowDataOverflow:zn.allowDataOverflow,allowDecimals:zn.allowDecimals,allowDuplicatedCategory:zn.allowDuplicatedCategory,hide:!1,mirror:zn.mirror,orientation:zn.orientation,padding:zn.padding,reversed:zn.reversed,scale:zn.scale,tickCount:zn.tickCount,type:zn.type,width:zn.width,yAxisId:0},dX=e=>{var t,n,r,o,l,u=An(e,fX);return b.createElement(b.Fragment,null,b.createElement(uX,{interval:(t=u.interval)!==null&&t!==void 0?t:"preserveEnd",id:u.yAxisId,scale:u.scale,type:u.type,domain:u.domain,allowDataOverflow:u.allowDataOverflow,dataKey:u.dataKey,allowDuplicatedCategory:u.allowDuplicatedCategory,allowDecimals:u.allowDecimals,tickCount:u.tickCount,padding:u.padding,includeHidden:(n=u.includeHidden)!==null&&n!==void 0?n:!1,reversed:u.reversed,ticks:u.ticks,width:u.width,orientation:u.orientation,mirror:u.mirror,hide:u.hide,unit:u.unit,name:u.name,angle:(r=u.angle)!==null&&r!==void 0?r:0,minTickGap:(o=u.minTickGap)!==null&&o!==void 0?o:5,tick:(l=u.tick)!==null&&l!==void 0?l:!0,tickFormatter:u.tickFormatter}),b.createElement(cX,u))},pX=(e,t)=>{var{domain:n}=e,r=Xf(e,oX),{domain:o}=t,l=Xf(t,lX);return Jo(r,l)?Array.isArray(n)&&n.length===2&&Array.isArray(o)&&o.length===2?n[0]===o[0]&&n[1]===o[1]:Jo({domain:n},{domain:o}):!1},Qy=b.memo(dX,pX);Qy.displayName="YAxis";var qg={exports:{}},Hg={};/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var aO;function hX(){if(aO)return Hg;aO=1;var e=Qf();function t(d,p){return d===p&&(d!==0||1/d===1/p)||d!==d&&p!==p}var n=typeof Object.is=="function"?Object.is:t,r=e.useSyncExternalStore,o=e.useRef,l=e.useEffect,u=e.useMemo,f=e.useDebugValue;return Hg.useSyncExternalStoreWithSelector=function(d,p,h,g,y){var w=o(null);if(w.current===null){var E={hasValue:!1,value:null};w.current=E}else E=w.current;w=u(function(){function A(_){if(!T){if(T=!0,M=_,_=g(_),y!==void 0&&E.hasValue){var z=E.value;if(y(z,_))return k=z}return k=_}if(z=k,n(M,_))return z;var R=g(_);return y!==void 0&&y(z,R)?(M=_,z):(M=_,k=R)}var T=!1,M,k,P=h===void 0?null:h;return[function(){return A(p())},P===null?void 0:function(){return A(P())}]},[p,h,g,y]);var S=r(d,w[0],w[1]);return l(function(){E.hasValue=!0,E.value=S},[S]),f(S),S},Hg}var iO;function mX(){return iO||(iO=1,qg.exports=hX()),qg.exports}mX();function gX(e){e()}function vX(){let e=null,t=null;return{clear(){e=null,t=null},notify(){gX(()=>{let n=e;for(;n;)n.callback(),n=n.next})},get(){const n=[];let r=e;for(;r;)n.push(r),r=r.next;return n},subscribe(n){let r=!0;const o=t={callback:n,next:null,prev:t};return o.prev?o.prev.next=o:e=o,function(){!r||e===null||(r=!1,o.next?o.next.prev=o.prev:t=o.prev,o.prev?o.prev.next=o.next:e=o.next)}}}}var oO={notify(){},get:()=>[]};function yX(e,t){let n,r=oO,o=0,l=!1;function u(S){h();const A=r.subscribe(S);let T=!1;return()=>{T||(T=!0,A(),g())}}function f(){r.notify()}function d(){E.onStateChange&&E.onStateChange()}function p(){return l}function h(){o++,n||(n=e.subscribe(d),r=vX())}function g(){o--,n&&o===0&&(n(),n=void 0,r.clear(),r=oO)}function y(){l||(l=!0,h())}function w(){l&&(l=!1,g())}const E={addNestedSub:u,notifyNestedSubs:f,handleChangeWrapper:d,isSubscribed:p,trySubscribe:y,tryUnsubscribe:w,getListeners:()=>r};return E}var bX=()=>typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",xX=bX(),wX=()=>typeof navigator<"u"&&navigator.product==="ReactNative",SX=wX(),EX=()=>xX||SX?b.useLayoutEffect:b.useEffect,AX=EX(),Yg=Symbol.for("react-redux-context"),Kg=typeof globalThis<"u"?globalThis:{};function OX(){if(!b.createContext)return{};const e=Kg[Yg]??(Kg[Yg]=new Map);let t=e.get(b.createContext);return t||(t=b.createContext(null),e.set(b.createContext,t)),t}var jX=OX();function TX(e){const{children:t,context:n,serverState:r,store:o}=e,l=b.useMemo(()=>{const d=yX(o);return{store:o,subscription:d,getServerState:r?()=>r:void 0}},[o,r]),u=b.useMemo(()=>o.getState(),[o]);AX(()=>{const{subscription:d}=l;return d.onStateChange=d.notifyNestedSubs,d.trySubscribe(),u!==o.getState()&&d.notifyNestedSubs(),()=>{d.tryUnsubscribe(),d.onStateChange=void 0}},[l,u]);const f=n||jX;return b.createElement(f.Provider,{value:l},t)}var CX=TX,kX=(e,t)=>t,Jy=Y([kX,Ke,uk,Nt,c6,wa,CI,Yt],DI),eb=e=>{var t=e.currentTarget.getBoundingClientRect(),n=t.width/e.currentTarget.offsetWidth,r=t.height/e.currentTarget.offsetHeight;return{chartX:Math.round((e.clientX-t.left)/n),chartY:Math.round((e.clientY-t.top)/r)}},mM=ir("mouseClick"),gM=Xs();gM.startListening({actionCreator:mM,effect:(e,t)=>{var n=e.payload,r=Jy(t.getState(),eb(n));r?.activeIndex!=null&&t.dispatch(NU({activeIndex:r.activeIndex,activeDataKey:void 0,activeCoordinate:r.activeCoordinate}))}});var Vv=ir("mouseMove"),vM=Xs();vM.startListening({actionCreator:Vv,effect:(e,t)=>{var n=e.payload,r=t.getState(),o=_y(r,r.tooltip.settings.shared),l=Jy(r,eb(n));o==="axis"&&(l?.activeIndex!=null?t.dispatch(t6({activeIndex:l.activeIndex,activeDataKey:void 0,activeCoordinate:l.activeCoordinate})):t.dispatch(e6()))}});var lO={accessibilityLayer:!0,barCategoryGap:"10%",barGap:4,barSize:void 0,className:void 0,maxBarSize:void 0,stackOffset:"none",syncId:void 0,syncMethod:"index"},yM=Un({name:"rootProps",initialState:lO,reducers:{updateOptions:(e,t)=>{var n;e.accessibilityLayer=t.payload.accessibilityLayer,e.barCategoryGap=t.payload.barCategoryGap,e.barGap=(n=t.payload.barGap)!==null&&n!==void 0?n:lO.barGap,e.barSize=t.payload.barSize,e.maxBarSize=t.payload.maxBarSize,e.stackOffset=t.payload.stackOffset,e.syncId=t.payload.syncId,e.syncMethod=t.payload.syncMethod,e.className=t.payload.className}}}),MX=yM.reducer,{updateOptions:_X}=yM.actions,bM=Un({name:"polarOptions",initialState:null,reducers:{updatePolarOptions:(e,t)=>t.payload}}),{updatePolarOptions:jQ}=bM.actions,PX=bM.reducer,xM=ir("keyDown"),wM=ir("focus"),tb=Xs();tb.startListening({actionCreator:xM,effect:(e,t)=>{var n=t.getState(),r=n.rootProps.accessibilityLayer!==!1;if(r){var{keyboardInteraction:o}=n.tooltip,l=e.payload;if(!(l!=="ArrowRight"&&l!=="ArrowLeft"&&l!=="Enter")){var u=Number(Py(o,dl(n))),f=wa(n);if(l==="Enter"){var d=Bf(n,"axis","hover",String(o.index));t.dispatch(Bv({active:!o.active,activeIndex:o.index,activeDataKey:o.dataKey,activeCoordinate:d}));return}var p=TU(n),h=p==="left-to-right"?1:-1,g=l==="ArrowRight"?1:-1,y=u+g*h;if(!(f==null||y>=f.length||y<0)){var w=Bf(n,"axis","hover",String(y));t.dispatch(Bv({active:!0,activeIndex:y.toString(),activeDataKey:void 0,activeCoordinate:w}))}}}}});tb.startListening({actionCreator:wM,effect:(e,t)=>{var n=t.getState(),r=n.rootProps.accessibilityLayer!==!1;if(r){var{keyboardInteraction:o}=n.tooltip;if(!o.active&&o.index==null){var l="0",u=Bf(n,"axis","hover",String(l));t.dispatch(Bv({activeDataKey:void 0,active:!0,activeIndex:l,activeCoordinate:u}))}}}});var er=ir("externalEvent"),SM=Xs();SM.startListening({actionCreator:er,effect:(e,t)=>{if(e.payload.handler!=null){var n=t.getState(),r={activeCoordinate:yI(n),activeDataKey:h6(n),activeIndex:Ui(n),activeLabel:p6(n),activeTooltipIndex:Ui(n),isTooltipActive:bI(n)};e.payload.handler(r,e.payload.reactEvent)}}});var DX=Y([fl],e=>e.tooltipItemPayloads),zX=Y([DX,ru,(e,t,n)=>t,(e,t,n)=>n],(e,t,n,r)=>{var o=e.find(f=>f.settings.dataKey===r);if(o!=null){var{positions:l}=o;if(l!=null){var u=t(l,n);return u}}}),EM=ir("touchMove"),AM=Xs();AM.startListening({actionCreator:EM,effect:(e,t)=>{var n=e.payload,r=t.getState(),o=_y(r,r.tooltip.settings.shared);if(o==="axis"){var l=Jy(r,eb({clientX:n.touches[0].clientX,clientY:n.touches[0].clientY,currentTarget:n.currentTarget}));l?.activeIndex!=null&&t.dispatch(t6({activeIndex:l.activeIndex,activeDataKey:void 0,activeCoordinate:l.activeCoordinate}))}else if(o==="item"){var u,f=n.touches[0],d=document.elementFromPoint(f.clientX,f.clientY);if(!d||!d.getAttribute)return;var p=d.getAttribute(Y5),h=(u=d.getAttribute(K5))!==null&&u!==void 0?u:void 0,g=zX(t.getState(),p,h);t.dispatch(Jk({activeDataKey:h,activeIndex:p,activeCoordinate:g}))}}});var RX=pT({brush:SK,cartesianAxis:eY,chartData:FI,errorBars:xY,graphicalItems:YH,layout:p5,legend:S$,options:YI,polarAxis:fH,polarOptions:PX,referenceElements:kK,rootProps:MX,tooltip:$U}),NX=function(t){return LN({reducer:RX,preloadedState:t,middleware:n=>n({serializableCheck:!1}).concat([gM.middleware,vM.middleware,tb.middleware,SM.middleware,AM.middleware]),enhancers:n=>{var r=n;return typeof n=="function"&&(r=n()),r.concat(OT({type:"raf"}))},devTools:Yi.devToolsEnabled})};function $X(e){var{preloadedState:t,children:n,reduxStoreName:r}=e,o=pn(),l=b.useRef(null);if(o)return n;l.current==null&&(l.current=NX(t));var u=R0;return b.createElement(CX,{context:u,store:l.current},n)}function LX(e){var{layout:t,margin:n}=e,r=Dt(),o=pn();return b.useEffect(()=>{o||(r(c5(t)),r(u5(n)))},[r,o,t,n]),null}function BX(e){var t=Dt();return b.useEffect(()=>{t(_X(e))},[t,e]),null}var UX=["children"];function IX(e,t){if(e==null)return{};var n,r,o=qX(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function qX(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function Vf(){return Vf=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Vf.apply(null,arguments)}var HX={width:"100%",height:"100%",display:"block"},YX=b.forwardRef((e,t)=>{var n=XT(),r=VT(),o=WT();if(!Fo(n)||!Fo(r))return null;var{children:l,otherAttributes:u,title:f,desc:d}=e,p,h;return typeof u.tabIndex=="number"?p=u.tabIndex:p=o?0:void 0,typeof u.role=="string"?h=u.role:h=o?"application":void 0,b.createElement(Pj,Vf({},u,{title:f,desc:d,role:h,tabIndex:p,width:n,height:r,style:HX,ref:t}),l)}),KX=e=>{var{children:t}=e,n=ye(vd);if(!n)return null;var{width:r,height:o,y:l,x:u}=n;return b.createElement(Pj,{width:r,height:o,x:u,y:l},t)},sO=b.forwardRef((e,t)=>{var{children:n}=e,r=IX(e,UX),o=pn();return o?b.createElement(KX,null,n):b.createElement(YX,Vf({ref:t},r),n)});function GX(){var e=Dt(),[t,n]=b.useState(null),r=ye(H5);return b.useEffect(()=>{if(t!=null){var o=t.getBoundingClientRect(),l=o.width/t.offsetWidth;an(l)&&l!==r&&e(d5(l))}},[t,e,r]),n}function uO(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function XX(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?uO(Object(n),!0).forEach(function(r){VX(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):uO(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function VX(e,t,n){return(t=FX(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function FX(e){var t=WX(e,"string");return typeof t=="symbol"?t:t+""}function WX(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Hi(){return Hi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Hi.apply(null,arguments)}var ZX=()=>(aq(),null);function Ff(e){if(typeof e=="number")return e;if(typeof e=="string"){var t=parseFloat(e);if(!Number.isNaN(t))return t}return 0}var QX=b.forwardRef((e,t)=>{var n,r,o=b.useRef(null),[l,u]=b.useState({containerWidth:Ff((n=e.style)===null||n===void 0?void 0:n.width),containerHeight:Ff((r=e.style)===null||r===void 0?void 0:r.height)}),f=b.useCallback((p,h)=>{u(g=>{var y=Math.round(p),w=Math.round(h);return g.containerWidth===y&&g.containerHeight===w?g:{containerWidth:y,containerHeight:w}})},[]),d=b.useCallback(p=>{if(typeof t=="function"&&t(p),p!=null){var{width:h,height:g}=p.getBoundingClientRect();f(h,g);var y=E=>{var{width:S,height:A}=E[0].contentRect;f(S,A)},w=new ResizeObserver(y);w.observe(p),o.current=w}},[t,f]);return b.useEffect(()=>()=>{var p=o.current;p?.disconnect()},[f]),b.createElement(b.Fragment,null,b.createElement(xd,{width:l.containerWidth,height:l.containerHeight}),b.createElement("div",Hi({ref:d},e)))}),JX=b.forwardRef((e,t)=>{var{width:n,height:r}=e,[o,l]=b.useState({containerWidth:Ff(n),containerHeight:Ff(r)}),u=b.useCallback((d,p)=>{l(h=>{var g=Math.round(d),y=Math.round(p);return h.containerWidth===g&&h.containerHeight===y?h:{containerWidth:g,containerHeight:y}})},[]),f=b.useCallback(d=>{if(typeof t=="function"&&t(d),d!=null){var{width:p,height:h}=d.getBoundingClientRect();u(p,h)}},[t,u]);return b.createElement(b.Fragment,null,b.createElement(xd,{width:o.containerWidth,height:o.containerHeight}),b.createElement("div",Hi({ref:f},e)))}),eV=b.forwardRef((e,t)=>{var{width:n,height:r}=e;return b.createElement(b.Fragment,null,b.createElement(xd,{width:n,height:r}),b.createElement("div",Hi({ref:t},e)))}),tV=b.forwardRef((e,t)=>{var{width:n,height:r}=e;return fa(n)||fa(r)?b.createElement(JX,Hi({},e,{ref:t})):b.createElement(eV,Hi({},e,{ref:t}))});function nV(e){return e===!0?QX:tV}var rV=b.forwardRef((e,t)=>{var{children:n,className:r,height:o,onClick:l,onContextMenu:u,onDoubleClick:f,onMouseDown:d,onMouseEnter:p,onMouseLeave:h,onMouseMove:g,onMouseUp:y,onTouchEnd:w,onTouchMove:E,onTouchStart:S,style:A,width:T,responsive:M,dispatchTouchEvents:k=!0}=e,P=b.useRef(null),_=Dt(),[z,R]=b.useState(null),[q,J]=b.useState(null),re=GX(),K=H0(),V=K?.width>0?K.width:T,ue=K?.height>0?K.height:o,fe=b.useCallback(ne=>{re(ne),typeof t=="function"&&t(ne),R(ne),J(ne),ne!=null&&(P.current=ne)},[re,t,R,J]),ge=b.useCallback(ne=>{_(mM(ne)),_(er({handler:l,reactEvent:ne}))},[_,l]),$=b.useCallback(ne=>{_(Vv(ne)),_(er({handler:p,reactEvent:ne}))},[_,p]),G=b.useCallback(ne=>{_(e6()),_(er({handler:h,reactEvent:ne}))},[_,h]),ie=b.useCallback(ne=>{_(Vv(ne)),_(er({handler:g,reactEvent:ne}))},[_,g]),ce=b.useCallback(()=>{_(wM())},[_]),Se=b.useCallback(ne=>{_(xM(ne.key))},[_]),Ue=b.useCallback(ne=>{_(er({handler:u,reactEvent:ne}))},[_,u]),we=b.useCallback(ne=>{_(er({handler:f,reactEvent:ne}))},[_,f]),ke=b.useCallback(ne=>{_(er({handler:d,reactEvent:ne}))},[_,d]),Le=b.useCallback(ne=>{_(er({handler:y,reactEvent:ne}))},[_,y]),Ie=b.useCallback(ne=>{_(er({handler:S,reactEvent:ne}))},[_,S]),At=b.useCallback(ne=>{k&&_(EM(ne)),_(er({handler:E,reactEvent:ne}))},[_,k,E]),In=b.useCallback(ne=>{_(er({handler:w,reactEvent:ne}))},[_,w]),qn=nV(M);return b.createElement(x6.Provider,{value:z},b.createElement(k8.Provider,{value:q},b.createElement(qn,{width:V??A?.width,height:ue??A?.height,className:tt("recharts-wrapper",r),style:XX({position:"relative",cursor:"default",width:V,height:ue},A),onClick:ge,onContextMenu:Ue,onDoubleClick:we,onFocus:ce,onKeyDown:Se,onMouseDown:ke,onMouseEnter:$,onMouseLeave:G,onMouseMove:ie,onMouseUp:Le,onTouchEnd:In,onTouchMove:At,onTouchStart:Ie,ref:fe},b.createElement(ZX,null),n)))}),aV=["width","height","responsive","children","className","style","compact","title","desc"];function iV(e,t){if(e==null)return{};var n,r,o=oV(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function oV(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var lV=b.forwardRef((e,t)=>{var{width:n,height:r,responsive:o,children:l,className:u,style:f,compact:d,title:p,desc:h}=e,g=iV(e,aV),y=yr(g);return d?b.createElement(b.Fragment,null,b.createElement(xd,{width:n,height:r}),b.createElement(sO,{otherAttributes:y,title:p,desc:h},l)):b.createElement(rV,{className:u,style:f,width:n,height:r,responsive:o,onClick:e.onClick,onMouseLeave:e.onMouseLeave,onMouseEnter:e.onMouseEnter,onMouseMove:e.onMouseMove,onMouseDown:e.onMouseDown,onMouseUp:e.onMouseUp,onContextMenu:e.onContextMenu,onDoubleClick:e.onDoubleClick,onTouchStart:e.onTouchStart,onTouchMove:e.onTouchMove,onTouchEnd:e.onTouchEnd},b.createElement(sO,{otherAttributes:y,title:p,desc:h,ref:t},b.createElement(_K,null,l)))});function Fv(){return Fv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Fv.apply(null,arguments)}var sV={top:5,right:5,bottom:5,left:5},uV={accessibilityLayer:!0,layout:"horizontal",stackOffset:"none",barCategoryGap:"10%",barGap:4,margin:sV,reverseStackOrder:!1,syncMethod:"index",responsive:!1},OM=b.forwardRef(function(t,n){var r,o=An(t.categoricalChartProps,uV),{chartName:l,defaultTooltipEventType:u,validateTooltipEventTypes:f,tooltipPayloadSearcher:d,categoricalChartProps:p}=t,h={chartName:l,defaultTooltipEventType:u,validateTooltipEventTypes:f,tooltipPayloadSearcher:d,eventEmitter:void 0};return b.createElement($X,{preloadedState:{options:h},reduxStoreName:(r=p.id)!==null&&r!==void 0?r:l},b.createElement(wK,{chartData:p.data}),b.createElement(LX,{layout:o.layout,margin:o.margin}),b.createElement(BX,{accessibilityLayer:o.accessibilityLayer,barCategoryGap:o.barCategoryGap,maxBarSize:o.maxBarSize,stackOffset:o.stackOffset,barGap:o.barGap,barSize:o.barSize,syncId:o.syncId,syncMethod:o.syncMethod,className:o.className}),b.createElement(lV,Fv({},o,{ref:n})))}),cV=["axis"],fV=b.forwardRef((e,t)=>b.createElement(OM,{chartName:"LineChart",defaultTooltipEventType:"axis",validateTooltipEventTypes:cV,tooltipPayloadSearcher:w6,categoricalChartProps:e,ref:t})),dV=["axis","item"],pV=b.forwardRef((e,t)=>b.createElement(OM,{chartName:"BarChart",defaultTooltipEventType:"axis",validateTooltipEventTypes:dV,tooltipPayloadSearcher:w6,categoricalChartProps:e,ref:t}));const cO=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,fO=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`,hV=O.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
`,mV=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`,gV=O.div`
  font-size: 12px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
`,Gg=O.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;

  &:last-child {
    margin-bottom: 0;
  }
`,Xg=O.span`
  font-weight: 600;
  color: #1f2937;
`,vV=e=>{const{active:t,payload:n}=e;if(!t||!n||!n.length)return null;const r=n[0].payload;return x.jsxs(mV,{children:[x.jsxs(gV,{children:["Session ",r.sessionNumber]}),x.jsxs(Gg,{children:["Date: ",x.jsx(Xg,{children:r.date})]}),x.jsxs(Gg,{children:["Average:"," ",x.jsx(Xg,{children:r.averagePerArrow.toFixed(2)})]}),x.jsxs(Gg,{children:["Score: ",x.jsx(Xg,{children:r.totalScore})," (",r.arrowCount," arrows)"]})]})},yV=({sessions:e,onSessionClick:t})=>{const n=e.map((o,l)=>({sessionNumber:l+1,averagePerArrow:o.average,sessionId:o.id,date:new Date(o.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric"}),totalScore:o.totalScore,arrowCount:o.arrowCount})).reverse(),r=o=>{t&&t(o.sessionId)};return e.length===0?x.jsxs(cO,{children:[x.jsx(fO,{children:"Session Consistency"}),x.jsx(hV,{children:"No session data available. Start recording sessions to see your consistency trends!"})]}):x.jsxs(cO,{children:[x.jsx(fO,{children:"Session Consistency"}),x.jsx(KT,{width:"100%",height:300,children:x.jsxs(fV,{data:n,margin:{top:5,right:20,left:0,bottom:5},children:[x.jsx(Fy,{strokeDasharray:"3 3",stroke:"#e5e7eb"}),x.jsx(Zy,{dataKey:"sessionNumber",label:{value:"Session Number",position:"insideBottom",offset:-5,style:{fontSize:12,fill:"#6b7280"}},tick:{fontSize:12,fill:"#6b7280"},stroke:"#9ca3af"}),x.jsx(Qy,{label:{value:"Average Per Arrow",angle:-90,position:"insideLeft",style:{fontSize:12,fill:"#6b7280"}},tick:{fontSize:12,fill:"#6b7280"},stroke:"#9ca3af",domain:[0,10]}),x.jsx(O6,{content:x.jsx(vV,{}),cursor:{stroke:"#3b82f6",strokeWidth:2}}),x.jsx(hM,{type:"monotone",dataKey:"averagePerArrow",stroke:"#3b82f6",strokeWidth:2,dot:{fill:"#3b82f6",r:4,cursor:t?"pointer":"default"},activeDot:{r:6,fill:"#2563eb",cursor:t?"pointer":"default",onClick:o=>{t&&o&&typeof o=="object"&&r(o)}}})]})})]})},bV=O.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f3f4f6;
  border-radius: 12px;
  padding: 0;
  position: relative;
  overflow: hidden;
  pointer-events: none;

  @media (max-width: 768px) {
    border-radius: 8px;
  }
`,xV=O.svg`
  user-select: none;
  border: none;
  border-radius: 12px;
  background: #f3f4f6;
  width: 100%;
  height: 100%;
  cursor: default;

  @media (max-width: 768px) {
    border-radius: 8px;
  }
`,Ss=O.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`,wV=O.circle`
  stroke: ${e=>e.$isMiss?"#9ca3af":e.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${e=>e.$isMiss?"#6b7280":e.$isX?"#ff0000":"#ff6b6b"};
  opacity: ${e=>e.$isMiss?.7:.9};
`,SV=O.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  font-size: 10px;
  text-anchor: middle;
  dominant-baseline: central;
  fill: white;
  stroke: ${e=>e.$isMiss?"#374151":"#000000"};
  stroke-width: 0.5;
  pointer-events: none;
  user-select: none;
`,EV=O.circle`
  fill: none;
  stroke: ${Yo.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`,nb=({size:e,arrows:t,width:n=300,height:r=300,showNumbers:o=!0,showArrowScores:l=!0,expansionFactor:u=1.5,centroid:f=null,"data-testid":d})=>{const p=Ts[e],h=n*u,g=r*u,y=h/2,w=g/2,E=n/p.totalDiameter,S=[...p.rings].sort((A,T)=>T.outerRadius-A.outerRadius);return x.jsx(bV,{"data-testid":d,children:x.jsxs(xV,{width:h,height:g,viewBox:`0 0 ${h} ${g}`,children:[x.jsx("circle",{cx:y,cy:w,r:p.totalDiameter/2*E,fill:"#ffffff"}),S.map(A=>x.jsx("g",{children:x.jsx("circle",{cx:y,cy:w,r:A.outerRadius*E,fill:A.color,stroke:Yo.RING_LINE,strokeWidth:A.ring%2===1?2:1})},A.ring)),x.jsx(EV,{cx:y,cy:w,r:p.xRingRadius*E}),o&&p.rings.map(A=>{const T=(A.innerRadius+A.outerRadius)/2*E,M=A.color===Yo.WHITE?"#000000":"#ffffff",k=14;return x.jsxs("g",{children:[x.jsx(Ss,{x:y,y:w-T,fontSize:k,fill:M,children:A.score}),x.jsx(Ss,{x:y,y:w+T,fontSize:k,fill:M,children:A.score}),x.jsx(Ss,{x:y-T,y:w,fontSize:k,fill:M,children:A.score}),x.jsx(Ss,{x:y+T,y:w,fontSize:k,fill:M,children:A.score})]},`text-${A.ring}`)}),x.jsx(Ss,{x:y,y:w,fontSize:12,fill:"#000000",fontWeight:"bold",children:"X"}),t.map(A=>{const T=Qg(A.x,A.y,n,r,e),M=T.x+(h-n)/2,k=T.y+(g-r)/2;return x.jsxs("g",{"data-arrow":"true",children:[x.jsx(wV,{cx:M,cy:k,r:6,$isX:A.isX,$isMiss:A.isMiss,"data-arrow":"true"}),l&&x.jsx(SV,{x:M,y:k,$isMiss:A.isMiss,children:A.isMiss?"M":A.isX?"X":A.score})]},A.id)}),f&&(()=>{const A=Qg(f.x,f.y,n,r,e),T=A.x+(h-n)/2,M=A.y+(g-r)/2;return x.jsxs("g",{"data-testid":"group-centre-marker",pointerEvents:"none",opacity:.75,children:[x.jsx("line",{x1:T-12,y1:M,x2:T+12,y2:M,stroke:"#111827",strokeWidth:2}),x.jsx("line",{x1:T,y1:M-12,x2:T,y2:M+12,stroke:"#111827",strokeWidth:2}),x.jsx("circle",{cx:T,cy:M,r:5,fill:"none",stroke:"#ffffff",strokeWidth:2})]})})()]})})},dO=O.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Yc=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #3b82f6;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
`,Kc=O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`,Gc=O.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 4px;
`,Xc=O.span`
  cursor: help;
  color: #9ca3af;
  font-size: 14px;
`,Vc=O.div`
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
`,Fc=O.span`
  font-size: 16px;
  font-weight: 600;
  color: #6b7280;
  margin-left: 4px;
`,AV=O.div`
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-transform: capitalize;
  background: ${e=>{switch(e.$assessment){case"excellent":return"#d1fae5";case"good":return"#dbeafe";case"fair":return"#fef3c7";case"needs-work":return"#fee2e2";default:return"#f3f4f6"}}};
  color: ${e=>{switch(e.$assessment){case"excellent":return"#065f46";case"good":return"#1e40af";case"fair":return"#92400e";case"needs-work":return"#991b1b";default:return"#374151"}}};
`,OV=O.div`
  margin-top: 4px;
`,jV=O.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`,TV=O.div`
  font-size: 13px;
  color: #6b7280;
  text-align: center;
`,CV=O.div`
  position: absolute;
  background: #1f2937;
  color: #ffffff;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 12px;
  max-width: 200px;
  z-index: 1000;
  pointer-events: none;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`,Wc=O.div`
  position: relative;
`,kV=({metrics:e})=>{const[t,n]=b.useState(null),r=u=>f=>{const d=f.currentTarget.getBoundingClientRect();n({text:u,x:d.left+d.width/2,y:d.top-10})},o=()=>{n(null)};if(!e)return x.jsx(dO,{children:x.jsxs(jV,{children:["Select a session to view grouping analysis.",x.jsx("br",{}),"Requires at least 3 arrows to calculate grouping metrics."]})});const l=u=>u.toFixed(2);return x.jsxs(dO,{children:[x.jsx(Wc,{children:x.jsxs(Yc,{children:[x.jsx(Kc,{children:x.jsxs(Gc,{children:["Mean Radius (MR)",x.jsx(Xc,{onMouseEnter:r("Average distance of all arrows from the group center"),onMouseLeave:o,children:"ⓘ"})]})}),x.jsxs(Vc,{children:[l(e.meanRadius),x.jsx(Fc,{children:"cm"})]})]})}),x.jsx(Wc,{children:x.jsxs(Yc,{children:[x.jsx(Kc,{children:x.jsxs(Gc,{children:["CEP",x.jsx(Xc,{onMouseEnter:r("Circular Error Probable: radius containing 50% of arrows (≈ 0.94 × MR)"),onMouseLeave:o,children:"ⓘ"})]})}),x.jsxs(Vc,{children:[l(e.cep),x.jsx(Fc,{children:"cm"})]})]})}),x.jsx(Wc,{children:x.jsxs(Yc,{children:[x.jsx(Kc,{children:x.jsxs(Gc,{children:["Radial SD",x.jsx(Xc,{onMouseEnter:r("Standard deviation of arrow distances from center"),onMouseLeave:o,children:"ⓘ"})]})}),x.jsxs(Vc,{children:[l(e.radialStdDev),x.jsx(Fc,{children:"cm"})]})]})}),x.jsx(Wc,{children:x.jsxs(Yc,{children:[x.jsx(Kc,{children:x.jsxs(Gc,{children:["Extreme Spread",x.jsx(Xc,{onMouseEnter:r("Maximum distance between any two arrows in the group"),onMouseLeave:o,children:"ⓘ"})]})}),x.jsxs(Vc,{children:[l(e.extremeSpread),x.jsx(Fc,{children:"cm"})]})]})}),e.missCount?x.jsxs(TV,{"data-testid":"grouping-miss-count",children:[e.missCount," ",e.missCount===1?"miss":"misses"," not included in these metrics"]}):null,x.jsx(OV,{children:x.jsx(AV,{$assessment:e.assessment,children:e.assessment.replace("-"," ")})}),t&&x.jsx(CV,{style:{left:t.x,top:t.y,transform:"translateX(-50%) translateY(-100%)"},children:t.text})]})},jM=6,MV=3,_V=.01,PV=new Set(["recurve","compound"]);function DV(e){return e.every(t=>t===void 0||PV.has(t))}function zV(e,t){return e/2*(Math.pow(t,-2/e)-1)}function RV(e){const{x:t,y:n}=e.centroid,r=Math.hypot(t,n),o=NV(t,n),{vertical:l,horizontal:u}=$V(r,o),f=e.arrowCount,d=(r_[e.targetSize]??40)/20,p=f>=jM,h=e.radialStdDev>0?(f-1)*r*r/(e.radialStdDev*e.radialStdDev):r>0?1/0:0,g=f>=2&&h>zV(2*(f-1),_V)&&r>=d/4,y=p&&g,w=[l,u].filter(Boolean).join("-"),E=[l==="high"?"up":l==="low"?"down":null,u].filter(Boolean),S=[l==="high"?"down":l==="low"?"up":null,u==="left"?"right":u==="right"?"left":null].filter(Boolean),A=e.sighted??!0;return{dx:t,dy:n,distance:r,clock:o,vertical:l,horizontal:u,meaningful:y,reason:p?g?null:"centred":"too-few-arrows",description:y?`Group is ${r.toFixed(1)} cm ${w} (${o} o'clock)`:null,hint:y?A?`Move sight ${E.join(" and ")}`:`Aim ${S.join(" and ")}`:null}}function NV(e,t){if(e===0&&t===0)return 12;const n=Math.atan2(e,-t),r=Math.round((n+2*Math.PI)%(2*Math.PI)/(Math.PI/6));return r===0?12:r}function $V(e,t){if(e===0)return{vertical:null,horizontal:null};const n=t===3||t===9?null:t>=4&&t<=8?"low":"high",r=t===12||t===6?null:t<6?"right":"left";return{vertical:n,horizontal:r}}const LV=O.div`
  margin-top: 16px;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
`,BV=O.div`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 8px;
`,pO=O.div`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
`,UV=O.div`
  margin-top: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #1d4ed8;
`,Vg=O.div`
  margin-top: 8px;
  font-size: 13px;
  color: #6b7280;
`,IV=({group:e,sighted:t})=>{const n=RV({...e,sighted:t}),r=e.missCount>0?x.jsxs(Vg,{"data-testid":"group-offset-misses",children:[e.missCount," ",e.missCount===1?"miss is":"misses are"," not included: the true offset may be larger."]}):null;return x.jsxs(LV,{"data-testid":"group-offset-card",children:[x.jsxs(BV,{children:["Group centre (",e.targetSize," at ",e.distance,")"]}),n.meaningful?x.jsxs(x.Fragment,{children:[x.jsx(pO,{"data-testid":"group-offset",children:n.description}),x.jsx(UV,{"data-testid":"sight-hint",children:n.hint}),x.jsxs(Vg,{children:[t?"Move the sight toward the group.":"No sight on this bow: move your point of aim away from the group."," ","Check with another end before a big change; ends shot before and after a change in this session are averaged together."]}),r]}):x.jsxs(x.Fragment,{children:[x.jsxs(pO,{"data-testid":"group-offset",children:[n.distance.toFixed(1)," cm from the X (",n.clock," ","o'clock)"]}),x.jsx(Vg,{"data-testid":"sight-hint-unavailable",children:n.reason==="too-few-arrows"?`${t?"A sight":"An aiming"} hint needs at least ${jM} arrows on this face and distance.`:`Not clearly off centre for a group this scattered: no ${t?"sight":"aim"} change needed yet.`}),r]})]})};function Zc(e){return`${e.distance}|${e.targetSize}`}const hO=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,mO=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`,gO=O.div`
  margin-bottom: 20px;
`,vO=O.select`
  width: 100%;
  padding: 10px 12px;
  font-size: 14px;
  color: #1f2937;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #d1d5db;
  }

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  @media (max-width: 768px) {
    padding: 12px;
  }
`,qV=O.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`,HV=O.div`
  display: flex;
  flex-direction: column;
`,YV=O.div`
  display: flex;
  flex-direction: column;
`,KV=O.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`,GV=O.div`
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 300px;

  @media (max-width: 768px) {
    min-height: 250px;
  }
`,TM=({data:e})=>{const[t,n]=b.useState(""),[r,o]=b.useState(""),l=e.sessions.filter(S=>{const A=e.groupingMetrics[S.id];return A&&A.arrowCount>=3});zr.useEffect(()=>{l.length>0&&!t&&n(l[0].id)},[l,t]);const u=l.find(S=>S.id===t),d=(u?e.groupingMetrics[u.id]:void 0)?.groups??[],p=d.find(S=>Zc(S)===r)??d[0]??null,h=p?(u?.ends??[]).filter(S=>S.arrows.length>0&&(S.targetSize??"40cm")===p.targetSize&&(S.distance?.label??"unknown")===p.distance):[],g=h.flatMap(S=>S.arrows).filter(S=>!S.isMiss&&S.score>0),y=DV(h.map(S=>S.bowType)),w=!!p&&p.arrowCount>=MV,E=p?.targetSize??"40cm";return l.length===0?x.jsxs(hO,{children:[x.jsx(mO,{children:"Grouping Analysis"}),x.jsxs(KV,{children:["No sessions with sufficient data for grouping analysis.",x.jsx("br",{}),"Grouping metrics require at least 3 arrows per session."]})]}):x.jsxs(hO,{children:[x.jsx(mO,{children:"Grouping Analysis"}),x.jsx(gO,{children:x.jsx(vO,{value:t,onChange:S=>{n(S.target.value),o("")},children:l.map((S,A)=>{const T=new Date(S.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});return x.jsxs("option",{value:S.id,children:["Session ",l.length-A,": ",T," (",S.arrowCount," arrows, ",S.totalScore," points)"]},S.id)})})}),d.length>1&&x.jsx(gO,{children:x.jsx(vO,{"aria-label":"Face and distance","data-testid":"grouping-face-select",value:p?Zc(p):"",onChange:S=>o(S.target.value),children:d.map(S=>x.jsxs("option",{value:Zc(S),children:[S.targetSize," at ",S.distance," (",S.arrowCount," ","arrows)"]},Zc(S)))})}),x.jsxs(qV,{children:[x.jsx(HV,{children:x.jsx(GV,{children:u&&x.jsx(nb,{size:E,arrows:g,width:400,height:400,showNumbers:!1,showArrowScores:!0,centroid:w&&p?p.centroid:null})})}),x.jsxs(YV,{children:[x.jsx(kV,{metrics:p&&p.arrowCount>=3?p:null}),w&&p&&x.jsx(IV,{group:p,sighted:y})]})]})]})},XV=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,VV=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`,FV=O.div`
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`,Fg=O.h4`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin: 0 0 8px 0;
`,WV=O.div`
  display: grid;
  grid-template-columns: 28px 1fr 72px;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #374151;
  margin-bottom: 4px;
`,ZV=O.div`
  background: #f3f4f6;
  border-radius: 4px;
  height: 14px;
  overflow: hidden;
`,QV=O.div`
  width: ${e=>e.$width}%;
  height: 100%;
  background: ${e=>e.$color};
`,JV=O.span`
  text-align: right;
  font-variant-numeric: tabular-nums;
`,eF=O.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  color: #374151;

  th,
  td {
    padding: 4px 6px;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
  th:first-child,
  td:first-child {
    text-align: left;
  }
  thead th {
    color: #6b7280;
    font-weight: 600;
    border-bottom: 1px solid #e5e7eb;
  }
`,yO=O.p`
  font-size: 12px;
  color: #6b7280;
  margin: 8px 0 0 0;
`,tF=O.p`
  font-size: 14px;
  color: #374151;
  margin: 0 0 12px 0;
`,nF={X:"#eab308",10:"#facc15",9:"#fde047",8:"#ef4444",7:"#f87171",6:"#3b82f6",5:"#60a5fa",4:"#1f2937",3:"#4b5563",2:"#d1d5db",1:"#e5e7eb",M:"#9ca3af"};function rF(e){const t=e%100>=11&&e%100<=13?"th":{1:"st",2:"nd",3:"rd"}[e%10]??"th";return`${e}${t}`}const aF=({breakdown:e})=>{if(!e||e.arrowCount===0)return null;const t=e.byPosition.some(r=>r.arrowCount!==e.byPosition[0].arrowCount),n=Math.max(...e.zones.map(r=>r.count),1);return x.jsxs(XV,{"data-testid":"score-breakdown",children:[x.jsx(VV,{children:"Score Breakdown"}),x.jsxs(FV,{children:[x.jsxs("div",{children:[x.jsxs(Fg,{children:["Rings hit (",e.arrowCount," arrows)"]}),e.zones.map(r=>x.jsxs(WV,{"data-testid":`zone-row-${r.zone}`,children:[x.jsx("span",{children:r.zone}),x.jsx(ZV,{children:x.jsx(QV,{$width:r.count/n*100,$color:nF[r.zone]??"#9ca3af"})}),x.jsxs(JV,{"data-testid":`zone-count-${r.zone}`,children:[r.count," · ",r.percent.toFixed(0),"%"]})]},r.zone))]}),x.jsxs("div",{children:[x.jsx(Fg,{children:"Misses"}),x.jsxs(tF,{"data-testid":"breakdown-miss-rate",children:[e.missCount," of ",e.arrowCount," arrows (",e.missRate.toFixed(1),"%)"]}),x.jsx(Fg,{children:"Average by arrow in the end"}),x.jsxs(eF,{"data-testid":"position-table",children:[x.jsx("thead",{children:x.jsxs("tr",{children:[x.jsx("th",{children:"Arrow"}),x.jsx("th",{children:"Average"}),x.jsx("th",{children:"n"})]})}),x.jsx("tbody",{children:e.byPosition.map(r=>x.jsxs("tr",{"data-testid":`position-row-${r.position}`,children:[x.jsx("td",{children:rF(r.position)}),x.jsx("td",{children:r.average.toFixed(2)}),x.jsx("td",{children:r.arrowCount})]},r.position))})]}),x.jsx(yO,{children:"Small samples vary a lot: compare positions only when n is large."}),t&&x.jsx(yO,{"data-testid":"position-mixed-ends",children:"Ends of different sizes: later positions come only from the longer ends, so compare them with care."})]})]})]})},iF=20,oF=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`,lF=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`,sF=O.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  color: #374151;

  th {
    text-align: left;
    font-size: 12px;
    font-weight: 600;
    color: #6b7280;
    padding: 8px;
    border-bottom: 2px solid #e5e7eb;
  }

  td {
    padding: 10px 8px;
    border-bottom: 1px solid #f3f4f6;
  }

  @media (max-width: 768px) {
    font-size: 12px;

    th,
    td {
      padding: 6px 4px;
    }
  }
`,uF=O.tr`
  cursor: pointer;

  &:hover,
  &:focus {
    background: #eff6ff;
    outline: none;
  }
`,bO=O.span`
  color: #9ca3af;
  font-size: 12px;
`,Wg=O.div`
  text-align: center;
  padding: 32px 16px;
  color: #6b7280;
  font-size: 14px;
`,cF=O.div`
  font-size: 12px;
  color: #1d4ed8;
`,fF=O.span`
  display: inline-block;
  margin-left: 6px;
  padding: 1px 6px;
  font-size: 11px;
  font-weight: 700;
  color: #92400e;
  background: #fef3c7;
  border-radius: 999px;
`,dF=O.button`
  display: block;
  margin: 16px auto 0;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 600;
  color: #3b82f6;
  background: #ffffff;
  border: 2px solid #3b82f6;
  border-radius: 8px;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }
`;function pF(e){return new Date(e).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}const hF={recurve:"Recurve",compound:"Compound",barebow:"Barebow",longbow:"Longbow",horse:"Horse bow",yumi:"Yumi"},mF=({onSessionClick:e})=>{const[t,n]=b.useState([]),[r,o]=b.useState(1),[l,u]=b.useState(0),[f,d]=b.useState(!0),[p,h]=b.useState(null),g=b.useCallback(async y=>{d(!0),h(null);try{const w=await ln.getHistory({page:y,limit:iF});n(E=>y===1?w.sessions:[...E,...w.sessions]),o(y),u(w.pagination.totalPages)}catch(w){h(w instanceof Error?w.message:"Failed to load history")}finally{d(!1)}},[]);return b.useEffect(()=>{g(1)},[g]),x.jsxs(oF,{"data-testid":"session-history",children:[x.jsx(lF,{children:"Session History"}),p&&x.jsx(Wg,{children:p}),!p&&!f&&t.length===0&&x.jsx(Wg,{children:"No sessions yet. Shoot an end to start your history."}),t.length>0&&x.jsxs(sF,{children:[x.jsx("thead",{children:x.jsxs("tr",{children:[x.jsx("th",{children:"Date"}),x.jsx("th",{children:"Face"}),x.jsx("th",{children:"Distance"}),x.jsx("th",{children:"Bow"}),x.jsx("th",{children:"Score"}),x.jsx("th",{children:"Arrows"}),x.jsx("th",{children:"Avg"})]})}),x.jsx("tbody",{children:t.map(y=>{const w=y.setups[0],E=new Set(y.setups.map(S=>S.targetSize)).size-1;return x.jsxs(uF,{"data-testid":"session-history-row",tabIndex:0,onClick:()=>e(y.id),onKeyDown:S=>{(S.key==="Enter"||S.key===" ")&&(S.preventDefault(),e(y.id))},children:[x.jsxs("td",{children:[pF(y.startTime),!y.isComplete&&x.jsxs(x.Fragment,{children:[" ",x.jsx(bO,{children:"(in progress)"})]}),y.roundName&&x.jsx(cF,{"data-testid":"session-history-round",children:y.roundName})]}),x.jsxs("td",{children:[w?.targetSize??"—",E>0&&x.jsxs(bO,{children:[" +",E]})]}),x.jsx("td",{children:w?.distance??"—"}),x.jsx("td",{children:w?hF[w.bowType]??w.bowType:"—"}),x.jsxs("td",{children:[x.jsx("span",{"data-testid":"session-history-score",children:y.totalScore}),y.personalBests.length>0&&x.jsx(fF,{"data-testid":"session-history-pb",title:y.personalBests.join(`
`),children:"PB"})]}),x.jsx("td",{children:y.arrowCount}),x.jsx("td",{children:y.average.toFixed(2)})]},y.id)})})]}),f&&x.jsx(Wg,{children:"Loading history..."}),!f&&r<l&&x.jsx(dF,{onClick:()=>g(r+1),children:"Show more"})]})},xO=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`,wO=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`,gF=O.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  color: #374151;

  th,
  td {
    padding: 8px;
    text-align: right;
    border-bottom: 1px solid #f3f4f6;
  }

  th:first-child,
  td:first-child {
    text-align: left;
  }

  th {
    font-size: 12px;
    color: #6b7280;
  }
`,vF=O.p`
  font-size: 14px;
  color: #1f2937;
  margin: 12px 0 0 0;
`,SO=O.p`
  font-size: 12px;
  color: #6b7280;
  margin: 8px 0 0 0;
`;function EO(e){if(e.length===0)return"";const t=e[0],n=e[e.length-1];return t===n?`end ${t}`:`ends ${t}–${n}`}function Qc(e){return e===null?"—":`${e.toFixed(1)} cm`}const yF=({fatigue:e})=>{if(!e)return x.jsxs(xO,{"data-testid":"fatigue-split",children:[x.jsx(wO,{children:"Fatigue Split"}),x.jsx(SO,{children:"Needs at least two finished ends."})]});const{firstHalf:t,secondHalf:n}=e,r=e.averagePerArrowChange,o=Math.abs(r)<.05?"Score held steady from the first half to the second.":`Score per arrow ${r<0?"dropped":"rose"} by ${Math.abs(r).toFixed(2)} in the second half.`,l=e.meanRadiusChange,u=l===null?null:Math.abs(l)<.05?"Group size held steady.":`Group ${l>0?"opened up":"tightened"} by ${Math.abs(l).toFixed(1)} cm (MR).`;return x.jsxs(xO,{"data-testid":"fatigue-split",children:[x.jsx(wO,{children:"Fatigue Split"}),x.jsxs(gF,{children:[x.jsx("thead",{children:x.jsxs("tr",{children:[x.jsx("th",{}),x.jsx("th",{children:"Avg / arrow"}),x.jsx("th",{children:"Avg / end"}),x.jsx("th",{children:"MR"}),x.jsx("th",{children:"CEP"})]})}),x.jsxs("tbody",{children:[x.jsxs("tr",{"data-testid":"fatigue-first-half",children:[x.jsxs("td",{children:["First half (",EO(t.endNumbers),")"]}),x.jsx("td",{children:t.averagePerArrow.toFixed(2)}),x.jsx("td",{children:t.averageEnd.toFixed(1)}),x.jsx("td",{children:Qc(t.meanRadius)}),x.jsx("td",{children:Qc(t.cep)})]}),x.jsxs("tr",{"data-testid":"fatigue-second-half",children:[x.jsxs("td",{children:["Second half (",EO(n.endNumbers),")"]}),x.jsx("td",{children:n.averagePerArrow.toFixed(2)}),x.jsx("td",{children:n.averageEnd.toFixed(1)}),x.jsx("td",{children:Qc(n.meanRadius)}),x.jsx("td",{children:Qc(n.cep)})]})]})]}),x.jsxs(vF,{"data-testid":"fatigue-summary",children:[o," ",u]}),x.jsxs(SO,{children:[e.middleEndNumber!==null&&`End ${e.middleEndNumber} sits in the middle and counts in neither half. `,"MR and CEP use the ",e.targetSize," face at ",e.distance," only, misses left out; a half needs 3 arrows there."]})]})},bF=O.button`
  background: transparent;
  border: none;
  color: #3b82f6;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  /* Finger-sized on touch screens */
  min-height: 40px;
  padding: 4px 0;
  margin-bottom: 4px;
`,AO=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`,OO=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`,xF=O.div`
  font-size: 14px;
  color: #1d4ed8;
  margin: -4px 0 12px 0;
`,wF=O.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px 32px;
  font-size: 14px;
  color: #6b7280;

  strong {
    color: #1f2937;
    font-size: 18px;
    display: block;
  }
`,SF=O.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  color: #374151;

  th {
    text-align: left;
    font-size: 12px;
    color: #6b7280;
    padding: 6px 8px;
    border-bottom: 2px solid #e5e7eb;
  }

  td {
    padding: 8px;
    border-bottom: 1px solid #f3f4f6;
  }
`,Zg=O.div`
  text-align: center;
  padding: 40px 16px;
  color: #6b7280;
`;function EF(e){return e.isMiss||e.score===0?"M":e.isX?"X":String(e.score)}function AF(e){return e.slice().sort((t,n)=>n.score-t.score||Number(n.isX)-Number(t.isX)).map(EF).join(" ")}const OF=({sessionId:e,onBack:t})=>{const[n,r]=b.useState(null),[o,l]=b.useState(null);b.useEffect(()=>{let S=!1;return r(null),l(null),ln.getSession(e).then(A=>{S||r(A)}).catch(A=>{S||l(A instanceof Error?A.message:"Failed to load")}),()=>{S=!0}},[e]);const u=x.jsx(bF,{onClick:t,"data-testid":"session-detail-back",children:"← Back"});if(o)return x.jsxs("div",{"data-testid":"session-detail",children:[u,x.jsx(Zg,{children:o})]});if(!n)return x.jsxs("div",{"data-testid":"session-detail",children:[u,x.jsx(Zg,{children:"Loading session..."})]});const f=n.ends.filter(S=>S.arrows.length>0),d=f.reduce((S,A)=>S+A.endTotal,0),p=f.reduce((S,A)=>S+A.arrows.length,0),h=f.reduce((S,A)=>S+A.arrows.filter(T=>T.isX).length,0),y=new Set(f.map(S=>`${S.targetSize}|${S.distance?.label}`)).size>1,w=f.map(S=>({end:S.endNumber,score:S.endTotal,perArrow:S.arrows.length>0?S.endTotal/S.arrows.length:0})),E=new Date(n.startTime).toLocaleString("en-US",{month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"});return x.jsxs("div",{"data-testid":"session-detail",children:[u,x.jsxs(AO,{children:[x.jsxs(OO,{children:["Session of ",E]}),Fa(n.roundId)&&x.jsxs(xF,{"data-testid":"session-detail-round",children:[Fa(n.roundId).name,": ",d," of"," ",Fa(n.roundId).maxScore]}),x.jsxs(wF,{children:[x.jsxs("div",{children:[x.jsx("strong",{"data-testid":"session-detail-score",children:d}),"score"]}),x.jsxs("div",{children:[x.jsx("strong",{children:p}),"arrows"]}),x.jsxs("div",{children:[x.jsx("strong",{children:p>0?(d/p).toFixed(2):"0.00"}),"per arrow"]}),x.jsxs("div",{children:[x.jsx("strong",{children:h}),"Xs"]}),n.endStats&&n.endStats.endScores.length>1&&x.jsxs("div",{children:[x.jsx("strong",{children:n.endStats.stdDev.toFixed(1)}),"end SD"]})]})]}),x.jsxs(AO,{children:[x.jsx(OO,{children:"Ends"}),f.length===0?x.jsx(Zg,{children:"No arrows in this session."}):x.jsxs(x.Fragment,{children:[x.jsx(KT,{width:"100%",height:220,children:x.jsxs(pV,{data:w,margin:{top:5,right:10,left:0,bottom:5},children:[x.jsx(Fy,{strokeDasharray:"3 3",stroke:"#e5e7eb"}),x.jsx(Zy,{dataKey:"end",tick:{fontSize:12}}),x.jsx(Qy,{tick:{fontSize:12},allowDecimals:!1}),x.jsx(O6,{formatter:S=>[String(S),"End score"],labelFormatter:S=>`End ${S}`}),x.jsx(nM,{dataKey:"score",fill:"#3b82f6",radius:[4,4,0,0]})]})}),x.jsxs(SF,{"data-testid":"session-detail-ends",children:[x.jsx("thead",{children:x.jsxs("tr",{children:[x.jsx("th",{children:"End"}),x.jsx("th",{children:"Arrows"}),y&&x.jsx("th",{children:"Face / distance"}),x.jsx("th",{children:"Total"})]})}),x.jsx("tbody",{children:f.map(S=>x.jsxs("tr",{"data-testid":"session-detail-end-row",children:[x.jsx("td",{children:S.endNumber}),x.jsx("td",{children:AF(S.arrows)}),y&&x.jsxs("td",{children:[S.targetSize," at ",S.distance?.label]}),x.jsx("td",{children:S.endTotal})]},S.id))})]})]})]}),x.jsx(yF,{fatigue:n.fatigue}),x.jsx(TM,{data:{sessions:[n],groupingMetrics:n.groupingMetrics?{[n.id]:n.groupingMetrics}:{}}})]})},jF=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`,TF=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`,jO=O.h4`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin: 16px 0 8px 0;
`,TO=O.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  color: #374151;

  th {
    text-align: left;
    font-size: 12px;
    color: #6b7280;
    padding: 6px 8px;
    border-bottom: 2px solid #e5e7eb;
  }

  td {
    padding: 8px;
    border-bottom: 1px solid #f3f4f6;
  }
`,CF=O.button`
  background: none;
  border: none;
  /* The tap area fills the row's height (the cell's padding), so it is
     finger-sized without taking room or overlapping the next row's link */
  padding: 8px 0;
  margin: -8px 0;
  color: #3b82f6;
  cursor: pointer;
  font-size: 14px;
`,CO=O.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`;function kO(e){return new Date(e).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}const kF=({onSessionClick:e})=>{const[t,n]=b.useState(null),[r,o]=b.useState(null);b.useEffect(()=>{let u=!1;return ln.getPersonalBests().then(f=>{u||n(f)}).catch(f=>{u||o(f instanceof Error?f.message:"Failed to load")}),()=>{u=!0}},[]);const l=(u,f)=>e?x.jsx(CF,{onClick:()=>e(u),children:kO(f)}):kO(f);return x.jsxs(jF,{"data-testid":"personal-bests",children:[x.jsx(TF,{children:"Personal Bests"}),r&&x.jsx(CO,{children:r}),t&&t.rounds.length===0&&t.setups.length===0&&x.jsx(CO,{children:"No personal bests yet."}),t&&t.rounds.length>0&&x.jsxs(x.Fragment,{children:[x.jsx(jO,{children:"Rounds"}),x.jsxs(TO,{children:[x.jsx("thead",{children:x.jsxs("tr",{children:[x.jsx("th",{children:"Round"}),x.jsx("th",{children:"Best"}),x.jsx("th",{children:"10s / Xs"}),x.jsx("th",{children:"Shot"}),x.jsx("th",{children:"Date"})]})}),x.jsx("tbody",{children:t.rounds.map(u=>x.jsxs("tr",{"data-testid":"pb-round-row",children:[x.jsx("td",{children:u.name}),x.jsxs("td",{"data-testid":"pb-round-score",children:[u.score," / ",u.maxScore]}),x.jsxs("td",{children:[u.tenCount," / ",u.xCount]}),x.jsxs("td",{children:[u.attempts,"×"]}),x.jsx("td",{children:l(u.sessionId,u.startTime)})]},u.roundId))})]})]}),t&&t.setups.length>0&&x.jsxs(x.Fragment,{children:[x.jsx(jO,{children:"By distance and face"}),x.jsxs(TO,{children:[x.jsx("thead",{children:x.jsxs("tr",{children:[x.jsx("th",{children:"Distance / face"}),x.jsx("th",{children:"Best end"}),x.jsx("th",{children:"Most Xs in a session"})]})}),x.jsx("tbody",{children:t.setups.map(u=>x.jsxs("tr",{"data-testid":"pb-setup-row",children:[x.jsxs("td",{children:[u.distance," · ",u.targetSize]}),x.jsx("td",{children:u.bestEnds.map(f=>x.jsxs("div",{children:[f.score," (",f.arrowsPerEnd," arrows),"," ",l(f.sessionId,f.startTime)]},f.arrowsPerEnd))}),x.jsx("td",{children:u.mostXs?x.jsxs(x.Fragment,{children:[u.mostXs.xCount,","," ",l(u.mostXs.sessionId,u.mostXs.startTime)]}):"—"})]},`${u.distance}|${u.targetSize}`))})]})]})]})},MF=O.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: ${e=>e.$isOpen?"flex":"none"};
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 0;
    align-items: flex-start;
  }
`,_F=O.div`
  background: #ffffff;
  border-radius: 16px;
  width: 100%;
  max-width: 1200px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);

  @media (max-width: 768px) {
    max-height: 100vh;
    border-radius: 0;
    height: 100vh;
  }
`,PF=O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 2px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,DF=O.h2`
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`,zF=O.button`
  background: transparent;
  border: none;
  font-size: 28px;
  color: #6b7280;
  cursor: pointer;
  padding: 4px 8px;
  line-height: 1;
  transition: all 0.2s ease;
  border-radius: 8px;

  &:hover {
    background: #f3f4f6;
    color: #1f2937;
  }

  &:active {
    transform: scale(0.95);
  }
`,RF=O.div`
  overflow-y: auto;
  padding: 24px;
  flex: 1;

  @media (max-width: 768px) {
    padding: 16px;
  }

  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: #f3f4f6;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #9ca3af;
  }
`,NF=O.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 80px 20px;
  color: #6b7280;
  font-size: 16px;
`,$F=O.div`
  padding: 40px 20px;
  text-align: center;
`,LF=O.h3`
  font-size: 18px;
  font-weight: 600;
  color: #ef4444;
  margin: 0 0 12px 0;
`,BF=O.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`,UF=O.button`
  margin-top: 16px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
  background: #3b82f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #2563eb;
  }

  &:active {
    transform: scale(0.98);
  }
`,IF=O.div`
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  border-bottom: 2px solid #e5e7eb;
`,MO=O.button`
  background: transparent;
  border: none;
  border-bottom: 3px solid
    ${e=>e.$active?"#3b82f6":"transparent"};
  margin-bottom: -2px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 600;
  color: ${e=>e.$active?"#1f2937":"#6b7280"};
  cursor: pointer;
`,qF=({isOpen:e,onClose:t})=>{const[n,r]=b.useState("overview"),[o,l]=b.useState(null),u=b.useRef(null),f=b.useRef(0),d=A=>{f.current=u.current?.scrollTop??0,l(A)};b.useLayoutEffect(()=>{u.current&&(u.current.scrollTop=o?0:f.current)},[o]);const{data:p,loading:h,error:g,filters:y,setFilters:w,refetch:E}=u8(void 0,e&&n==="overview");b.useEffect(()=>{e||(l(null),r("overview"))},[e]),b.useEffect(()=>{const A=T=>{T.key==="Escape"&&e&&(o?l(null):t())};return e&&(document.addEventListener("keydown",A),document.body.style.overflow="hidden"),()=>{document.removeEventListener("keydown",A),document.body.style.overflow="unset"}},[e,t,o]);const S=A=>{A.target===A.currentTarget&&t()};return e?x.jsx(MF,{$isOpen:e,onClick:S,children:x.jsxs(_F,{children:[x.jsxs(PF,{children:[x.jsx(DF,{children:"Performance Metrics"}),x.jsx(zF,{onClick:t,"aria-label":"Close modal",children:"×"})]}),x.jsxs(RF,{ref:u,children:[o&&x.jsx(OF,{sessionId:o,onBack:()=>l(null)}),x.jsxs("div",{hidden:o!==null,children:[x.jsxs(IF,{role:"tablist",children:[x.jsx(MO,{role:"tab","aria-selected":n==="overview",$active:n==="overview","data-testid":"metrics-tab-overview",onClick:()=>r("overview"),children:"Overview"}),x.jsx(MO,{role:"tab","aria-selected":n==="history",$active:n==="history","data-testid":"metrics-tab-history",onClick:()=>r("history"),children:"History"})]}),n==="history"?x.jsx(mF,{onSessionClick:d}):x.jsxs(x.Fragment,{children:[x.jsx(v8,{filters:y,onFiltersChange:w}),h&&x.jsx(NF,{children:"Loading metrics..."}),g&&x.jsxs($F,{children:[x.jsx(LF,{children:"Error Loading Metrics"}),x.jsx(BF,{children:g}),x.jsx(UF,{onClick:E,children:"Retry"})]}),!h&&!g&&p&&x.jsxs(x.Fragment,{children:[x.jsx(b8,{summary:p.summary}),x.jsx(yV,{sessions:p.sessions,onSessionClick:d}),x.jsx(aF,{breakdown:p.breakdown}),x.jsx(kF,{onSessionClick:d}),x.jsx(TM,{data:p})]})]})]})]})]})}):null},HF=O.button`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #3b82f6;
  border: 2px solid #2563eb;
  color: #ffffff;
  font-size: 20px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  &:hover {
    background: #2563eb;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  }

  &:active {
    transform: translateY(0);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  @media (max-width: 768px) {
    width: 40px;
    height: 40px;
    font-size: 18px;
  }
`,_O=()=>{const[e,t]=b.useState(!1),n=b.useRef(null),r=()=>{t(!0)},o=()=>{t(!1)};return x.jsxs(x.Fragment,{children:[x.jsx(HF,{ref:n,onClick:r,"aria-label":"View Performance Metrics",title:"View Performance Metrics","data-testid":"metrics-button",children:"📊"}),x.jsx(qF,{isOpen:e,onClose:o})]})};class YF{constructor(){xn(this,"listeners",new Set);xn(this,"_isOnline",i0);xn(this,"handleOnline",()=>{this._isOnline=!0,this.notifyListeners(!0)});xn(this,"handleOffline",()=>{this._isOnline=!1,this.notifyListeners(!1)})}async verifyConnectivity(){}get isOnline(){return this._isOnline}addListener(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}notifyListeners(t){this.listeners.forEach(n=>{try{n(t)}catch{}})}async checkConnectivity(){return await this.verifyConnectivity(),this._isOnline}destroy(){window.removeEventListener("online",this.handleOnline),window.removeEventListener("offline",this.handleOffline),this.listeners.clear()}}const Qa=new YF;function KF(){const[e,t]=zr.useState(Qa.isOnline);return zr.useEffect(()=>Qa.addListener(t),[]),e}function pr(){return Qa.isOnline}function GF(e,t){return t?e.sessionToken&&e.sessionToken!==t?{action:"drop",reason:"token-mismatch"}:!e.sessionToken&&e.type!=="upload-picture"?{action:"drop",reason:"no-item-token"}:{action:"replay",token:e.sessionToken??t}:{action:"defer"}}function XF(e){return{"Content-Type":"application/json","X-Session-Token":e}}const PO=5,VF=1e3,FF=6e4;class WF{constructor(){xn(this,"listeners",new Set);xn(this,"isSyncing",!1);xn(this,"pendingCount",0);xn(this,"lastSyncTime");xn(this,"lastError");xn(this,"syncIntervalId");xn(this,"handleNetworkChange",t=>{t&&!this.isSyncing&&setTimeout(()=>this.syncAll(),1e3)});Qa.addListener(this.handleNetworkChange),this.updatePendingCount(),this.syncIntervalId=window.setInterval(()=>{Qa.isOnline&&!this.isSyncing&&this.syncAll()},3e4)}async updatePendingCount(){try{const t=await Jh();this.pendingCount=t.length,this.notifyListeners()}catch{}}getStatus(){return{isSyncing:this.isSyncing,pendingCount:this.pendingCount,lastSyncTime:this.lastSyncTime,lastError:this.lastError}}addListener(t){return this.listeners.add(t),t(this.getStatus()),()=>{this.listeners.delete(t)}}notifyListeners(){const t=this.getStatus();this.listeners.forEach(n=>{try{n(t)}catch{}})}async syncAll(){if(!this.isSyncing&&Qa.isOnline){this.isSyncing=!0,this.lastError=void 0,this.notifyListeners();try{const t=await Jh();if(t.length===0)return;const n=t.sort((r,o)=>r.timestamp-o.timestamp);for(const r of n)await this.syncItem(r);this.lastSyncTime=Date.now()}catch(t){this.lastError=t instanceof Error?t.message:"Unknown error"}finally{this.isSyncing=!1,await this.updatePendingCount()}}}async syncItem(t){const n=a_(t);try{const r=await Wa(),o=GF(n,r);if(o.action==="defer")return;if(o.action==="drop"){await ss(n.id);return}if(n.type==="upload-picture")await this.syncPictureUpload(n,o.token);else{const l=await fetch(n.endpoint,{method:n.method,headers:XF(o.token),body:JSON.stringify(n.data)});if(!l.ok){if(l.status===401||l.status===403){const u=await l.json().catch(()=>({}));if(u.code!=="ORIGIN_NOT_ALLOWED"&&(u.code==="SESSION_NOT_FOUND"||u.error?.includes("expired")||u.error?.includes("invalid"))){await ss(n.id);return}}throw new Error(`HTTP ${l.status}: ${l.statusText}`)}await ss(n.id)}}catch(r){if(n.retryCount+=1,n.lastError=r instanceof Error?r.message:"Unknown error",n.retryCount>=PO)await qw(n);else{const o=Math.min(VF*Math.pow(2,n.retryCount),FF);await qw(n),await new Promise(l=>setTimeout(l,o))}}}async syncPictureUpload(t,n){try{const r=t.data,{pictureId:o,sessionId:l,endId:u}=r,f=await i_(o);if(!f)throw new Error(`Picture ${o} not found in offline storage`);if(!f.blob)throw new Error(`Picture ${o} has no blob data`);const d=new FormData,p=new File([f.blob],`picture_${o}.jpg`,{type:f.mimeType});d.append("endPicture",p);const h=await fetch(t.endpoint,{method:"POST",headers:{"X-Session-Token":n},body:d});if(!h.ok){const y=await h.text();throw new Error(`HTTP ${h.status}: ${h.statusText} - ${y}`)}const g=await h.json();await o_(o),await ss(t.id)}catch(r){throw r}}async triggerSync(){return this.syncAll()}async clearFailedSyncs(){const t=await Jh();for(const n of t)n.retryCount>=PO&&await ss(n.id);await this.updatePendingCount()}destroy(){this.syncIntervalId&&clearInterval(this.syncIntervalId),this.listeners.clear()}}const Wf=new WF;function ZF(){const[e,t]=zr.useState(Wf.getStatus());return zr.useEffect(()=>Wf.addListener(t),[]),e}function QF(){return Wf.triggerSync()}function JF(e,t){return e.score!==t.score||e.isX!==t.isX}function eW(e,t,n){const r=e.totalScore-t.score+n.score;return{...e,totalScore:r,xCount:e.xCount-(t.isX?1:0)+(n.isX?1:0),tenCount:e.tenCount-(t.score===10?1:0)+(n.score===10?1:0),average:e.arrowCount>0?r/e.arrowCount:0}}function tW(e,t,n){let r=!1;const o=e.ends.map(f=>{if(!f.arrows.some(p=>p.id===t&&JF(p,n)))return f;r=!0;const d=f.arrows.map(p=>p.id===t?{...p,score:n.score,isX:n.isX,isMiss:n.score===0}:p);return{...f,arrows:d,endTotal:d.reduce((p,h)=>p+h.score,0)}});if(!r)return e;const l=o.flatMap(f=>f.arrows),u=o.reduce((f,d)=>f+d.endTotal,0);return{...e,ends:o,totalScore:u,arrowCount:l.length,xCount:l.filter(f=>f.isX).length,tenCount:l.filter(f=>f.score===10).length,average:l.length>0?u/l.length:0}}const hr=e=>e.startsWith("offline_");function DO(e,t,n){const r=e.ends.map(f=>t.includes(f.id)&&f.arrows.some(d=>d.id===n.id)?{...f,arrows:f.arrows.filter(d=>d.id!==n.id),endTotal:f.endTotal-n.score}:f),o=r.flatMap(f=>f.arrows),l=r.reduce((f,d)=>f+d.endTotal,0),u=o.length;return{...e,ends:r,totalScore:l,arrowCount:u,xCount:o.filter(f=>f.isX).length,tenCount:o.filter(f=>f.score===10).length,average:u>0?l/u:0}}function nW(e){const{targetSize:t,distance:n}=e,[r,o]=b.useState(null),[l,u]=b.useState(!0),f=b.useMemo(()=>r&&r.ends[r.ends.length-1]||null,[r]),d=r?.isComplete||!1,p=Fa(r?.roundId),h=!!(p&&f&&(f.arrows.length>=p.arrowsPerEnd||(r?.ends??[]).filter(X=>X.targetSize===p.targetSize&&X.distance?.label===p.distance.label).reduce((X,te)=>X+te.arrows.length,0)>=p.arrows)),g=!!(f&&!l&&!h),y=f?f.arrows.length>0:!1,w=b.useRef(null);b.useLayoutEffect(()=>{w.current=r},[r]);const E=b.useRef(!1),[S,A]=b.useState(!1),T=b.useRef(!1),M=b.useRef(null),k=b.useRef(null);b.useEffect(()=>{r&&(k.current=Fa(r.roundId)?.id??null)},[r?.id,r?.roundId]);const P=b.useRef(new Map),_=b.useRef(new Map),z=b.useRef(Promise.resolve()),R=b.useRef(Promise.resolve()),q=b.useRef(new Map),J=b.useRef(Promise.resolve()),re=b.useRef(new Set),K=b.useCallback(X=>P.current.get(X)??X,[]),V=b.useCallback(X=>{const te=z.current.then(X);return z.current=te.catch(()=>{}),te},[]),ue=b.useCallback((X,te,Z)=>{const W=X.map(K);if(W.every(se=>!hr(se)))return Z(W);const oe=W.map(se=>hr(se)?_.current.get(se):Promise.resolve(se));if(oe.some(se=>!se))return null;const le=R.current.then(async()=>{const se=await Promise.all(oe);return se.some(_e=>!_e)?null:Z(se)});return R.current=le.catch(()=>{}),le},[K]),fe=b.useCallback(async(X,te,Z)=>{const W=await vc(X);for(const oe of W)await Hw({...oe,endId:te,sessionId:Z??oe.sessionId})},[]),ge=b.useCallback(async X=>{const te=(await yc(X)).sort((Z,W)=>Z.endNumber-W.endNumber);return Promise.all(te.map(async Z=>({end:Z,arrows:(await vc(Z.id)).filter(W=>!W.isSynced&&!q.current.has(W.id)).sort((W,oe)=>W.timestamp-oe.timestamp)})))},[]),$=b.useCallback(async X=>{const te=await dr(X);return te?(await ge(X)).some(({arrows:W})=>W.length>0)?(te.isSynced&&await Cr({...te,isSynced:!1}),!1):(te.isSynced||await Cr({...te,isSynced:!0}),!0):!1},[ge]),G=b.useCallback(async(X,te)=>{if(!te)return;const Z=await dr(X);Z&&Z.backendStartTime!==te&&await Cr({...Z,backendStartTime:te})},[]),ie=b.useCallback(async(X,te,{markSynced:Z,backendStartTime:W})=>{const oe=te.get(X.sessionId);await V(async()=>{try{await Yw(X.sessionId,oe),await G(oe,W);for(const[le,se]of te)le!==X.sessionId&&(await bc(le,se),await fe(le,se,oe));Z&&await $(oe),await xc(te)}catch{}te.forEach((le,se)=>P.current.set(se,le))}),o(le=>!le||le.id!==X.sessionId?le:{...le,id:oe,ends:le.ends.map(se=>te.has(se.id)?{...se,id:te.get(se.id)}:se)})},[V,fe,$,G]),ce=b.useCallback(async(X,te)=>{const Z=te?{score:te.score,isX:te.isX}:void 0,W=await l_(X,te?.id??void 0,Z);if(!W||!Z)return;const oe=await dr(W.sessionId);oe&&await Cr(eW(oe,W,Z)),o(le=>le&&tW(le,X,Z))},[]),Se=b.useCallback(async(X,te)=>{let Z=()=>{};const W=await V(async()=>{const le=await Kw(X);return!le||le.isSynced?null:(q.current.set(X,new Promise(se=>{Z=se})),le)});if(!W)return!1;let oe=null;try{const le=await em.addArrow(te,{x:W.x,y:W.y,score:W.score,isX:W.isX,isMiss:W.score===0,timestamp:W.timestamp,...W.targetSize?{targetSize:W.targetSize}:{}});return oe=le?.id??null,await V(()=>ce(X,le)),!0}finally{q.current.delete(X),Z(oe)}},[V,ce]),Ue=b.useCallback(async X=>{const te=X.id,Z=await ge(te);let W=0;const oe=Z.some(({end:se,arrows:_e})=>_e.length>0&&!hr(K(se.id)));let le=null;if(oe)try{const se=await ln.getSession(te);le=new Map(se.ends.map(_e=>[_e.id,[..._e.arrows]]))}catch(se){return se instanceof s_&&se.status===404?(await V(async()=>{const _e=await dr(te);_e&&!_e.isSynced&&await Cr({..._e,isSynced:!0})}),"orphaned"):Z.reduce((_e,de)=>_e+de.arrows.length,0)}for(let se=0;se<Z.length;se++){const{end:_e,arrows:de}=Z[se];if(de.length===0)continue;let xe=K(_e.id);if(hr(xe)){const $e=_.current.get(_e.id);xe=$e&&await $e||xe}if(hr(xe))try{const $e=await ln.createEnd(te,{bowType:X.settings.bowType,distance:X.settings.distance,targetSize:X.settings.targetSize});if(!$e.id)throw new Error("No end id returned");const nt=_e.id,Oe=$e.id;await V(async()=>{await bc(nt,Oe),await fe(nt,Oe),await xc(new Map([[nt,Oe]])),P.current.set(nt,Oe)}),_.current.delete(nt),xe=Oe}catch{W+=Z.slice(se).reduce((nt,Oe)=>nt+Oe.arrows.length,0);break}let me=0;const Ce=le?.get(xe)??[];for(const $e of de){const nt=Ce.findIndex(Oe=>Oe.timestamp===$e.timestamp);if(nt!==-1){const[Oe]=Ce.splice(nt,1);await V(()=>ce($e.id,Oe));continue}try{await Se($e.id,xe)&&me++}catch{W++}}me>0&&(X.isComplete||se<Z.length-1)&&await ln.finishEnd(te,xe).catch($e=>{})}return W},[ge,K,V,fe,Se,ce]),we=b.useCallback(X=>{const te=J.current.then(async()=>{await Promise.allSettled([...q.current.values()]);let Z=await dr(X);if(!Z||Z.isSynced)return;if(hr(Z.id)){if(!Z.isComplete||re.current.has(Z.id))return;const oe=Z.id,le=(await yc(oe)).sort((xe,me)=>xe.endNumber-me.endNumber);if(le.length===0)return;const se=await tm.createInitialSession({targetSize:Z.settings.targetSize,bowType:Z.settings.bowType,distance:{value:parseInt(Z.settings.distance.replace(/[^0-9]/g,""),10),label:Z.settings.distance},roundId:Z.settings.roundId??null}),_e=se.session.id,de=new Map([[oe,_e],[le[0].id,se.initialEnd.id]]);if(await V(async()=>{await Yw(oe,_e),await G(_e,se.session.startTime||Date.now()),await bc(le[0].id,se.initialEnd.id),await fe(le[0].id,se.initialEnd.id,_e),await xc(de),de.forEach((xe,me)=>P.current.set(me,xe))}),Z=await dr(_e),!Z)return}const W=await Ue(Z);if(W!=="orphaned"){if(W>0)throw new Error(`${W} arrow(s) of session ${Z.id} not uploaded yet`);if(Z.isComplete){await ln.updateSession(Z.id,{endTime:Math.max(Z.endTime??Z.lastModified,(Z.backendStartTime??0)+1),isComplete:!0});const oe=Z.id;await V(()=>$(oe))}}});return J.current=te.catch(()=>{}),te},[V,fe,Ue,$,G]),ke=b.useCallback((X,te)=>{X.backendState="pending",re.current.add(X.sessionId);const Z=(async()=>{let W;try{const oe=await tm.createInitialSession(te);W={sessionId:oe.session.id,endId:oe.initialEnd.id,startTime:oe.session.startTime}}catch{return X.backendState="local",_.current.delete(X.sessionId),_.current.delete(X.endId),re.current.delete(X.sessionId),null}return await ie(X,new Map([[X.sessionId,W.sessionId],[X.endId,W.endId]]),{markSynced:!0,backendStartTime:W.startTime}),X.backendState="created",re.current.delete(X.sessionId),W})();_.current.set(X.sessionId,Z.then(W=>W?.sessionId??null)),_.current.set(X.endId,Z.then(W=>W?.endId??null))},[ie]),Le=b.useCallback(X=>{if(X.backendState!=="local"||!pr())return;X.backendState="pending",re.current.add(X.sessionId);let te=()=>{};const Z=new Promise(le=>{te=le}),W=[],oe=()=>{X.backendState="local",W.forEach(le=>_.current.delete(le)),re.current.delete(X.sessionId),te(null)};(async()=>{const le=await V(async()=>{const Ce=await dr(X.sessionId);if(!Ce||Ce.isComplete)return null;const $e=(await yc(X.sessionId)).sort((Oe,Ge)=>Oe.endNumber-Ge.endNumber),nt=await Promise.all($e.map(async Oe=>({end:Oe,arrows:(await vc(Oe.id)).sort((Ge,We)=>Ge.timestamp-We.timestamp)})));for(const Oe of[X.sessionId,...$e.map(Ge=>Ge.id)])W.push(Oe),_.current.set(Oe,Z.then(Ge=>Ge?.get(Oe)??null));return{record:Ce,endsWithArrows:nt}});if(!le||le.endsWithArrows.length===0){oe(),we(X.sessionId).catch(Ce=>{});return}const se=le.record.settings;let _e;try{_e=await tm.createInitialSession({targetSize:se.targetSize,bowType:se.bowType,distance:{value:parseInt(se.distance.replace(/[^0-9]/g,""),10),label:se.distance},roundId:se.roundId??null})}catch{oe();return}const de=_e.session.id,xe=new Map([[X.sessionId,de]]),{endsWithArrows:me}=le;for(let Ce=0;Ce<me.length;Ce++){const{end:$e,arrows:nt}=me[Ce];try{const Oe=Ce===0?_e.initialEnd.id:(await ln.createEnd(de,{bowType:se.bowType,distance:se.distance,targetSize:se.targetSize})).id;xe.set($e.id,Oe);for(const Ge of nt)try{await Se(Ge.id,Oe)}catch{}Ce<me.length-1&&await ln.finishEnd(de,Oe).catch(Ge=>{})}catch{break}}await ie(X,xe,{markSynced:!1,backendStartTime:_e.session.startTime}),X.backendState="created",re.current.delete(X.sessionId),te(xe),Wf.triggerSync().catch(()=>{}),we(de).catch(Ce=>{})})().catch(le=>{X.backendState==="pending"&&oe()})},[V,ie,we,Se]),Ie=b.useCallback((X,te)=>{const Z=M.current;if(!Z||Z.sessionId!==X.id)return;const W={targetSize:te.targetSize||t,bowType:te.bowType||e.bowType||"recurve",distance:te.distance||n,roundId:X.roundId??null};if(!Z.localPersist){const oe=Date.now();Z.localPersist=V(async()=>{await Cr({id:Z.sessionId,startTime:Z.startTime,totalScore:0,arrowCount:0,xCount:0,tenCount:0,average:0,isComplete:!1,isSynced:!1,lastModified:oe,settings:{bowType:W.bowType||"recurve",distance:W.distance.label,targetSize:W.targetSize,roundId:W.roundId??null},endIds:[Z.endId]}),await Gw({id:Z.endId,sessionId:Z.sessionId,endNumber:1,arrowIds:[],isSynced:!1,lastModified:oe})}),Z.localPersist.catch(le=>{})}Z.backendState==="none"?pr()?ke(Z,W):Z.backendState="local":Z.backendState==="local"&&Le(Z)},[V,ke,Le,t,n,e.bowType]),At=b.useCallback(async(X=!1)=>{if(!(!X&&r)&&!(!X&&T.current)){T.current=!0,u(!0);try{const te=pr();if(!X)try{const de=await Xw();if(de.length>0&&te){const me=de.filter(Ce=>Ce.isComplete||!hr(Ce.id));me.length>0&&Promise.all(me.map(Ce=>we(Ce.id).catch($e=>{}))).then(()=>{})}const xe=de.filter(me=>!me.isComplete);if(xe.length>0){const me=xe.sort((Oe,Ge)=>Ge.lastModified-Oe.lastModified)[0],Ce=await yc(me.id),$e=await Promise.all(Ce.map(async Oe=>{const We=(await vc(Oe.id)).map(Jt=>({id:Jt.id,x:Jt.x,y:Jt.y,score:Jt.score,isX:Jt.isX,isMiss:Jt.score===0,timestamp:Jt.timestamp})),Qt=We.reduce((Jt,Lr)=>Jt+Lr.score,0),sr=parseInt(me.settings.distance,10),On=me.settings.distance.replace(/^\d+/,"");return{id:Oe.id,endNumber:Oe.endNumber,endTotal:Qt,arrows:We,bowType:me.settings.bowType,distance:{value:sr,label:me.settings.distance,unit:On},targetSize:me.settings.targetSize,numArrows:We.length}}));$e.sort((Oe,Ge)=>Oe.endNumber-Ge.endNumber);const nt={id:me.id,startTime:me.startTime,endTime:me.endTime,totalScore:me.totalScore,arrowCount:me.arrowCount,xCount:me.xCount,tenCount:me.tenCount,average:me.average,ends:$e,isComplete:me.isComplete,roundId:me.settings.roundId??null};M.current=null,o(nt),u(!1),T.current=!1;return}}catch{}const Z=`offline_session_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,W=`offline_end_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,oe=Date.now(),le=Fa(k.current),se={id:W,endNumber:1,endTotal:0,arrows:[],bowType:e.bowType||"recurve",distance:le?.distance??e.distance,targetSize:le?.targetSize??e.targetSize,numArrows:0},_e={id:Z,startTime:oe,endTime:void 0,totalScore:0,arrowCount:0,xCount:0,tenCount:0,average:0,ends:[se],isComplete:!1,roundId:k.current};M.current={sessionId:Z,endId:W,startTime:oe,localPersist:null,backendState:"none"},o(_e),u(!1)}catch{u(!1),T.current=!1}finally{T.current=!1}}},[r,e,we]),In=b.useCallback(async(X,te,Z,W)=>{if(!f||!r)return;const oe=f.targetSize??t,{x:le,y:se}=u_(X,te,Z,W,oe),_e=c_(le,se,oe),de={id:`arrow_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,x:le,y:se,score:_e.score,isX:_e.isX,isMiss:_e.score===0,timestamp:Date.now()};Ie(r,f);let xe=null,me=null;const Ce=pr();Ce&&q.current.set(de.id,new Promise(Oe=>{xe=Ge=>{q.current.delete(de.id),Oe(Ge)}}));const $e=()=>{const Oe=xe;xe=null,Oe?.(me)},nt=()=>V(async()=>{const Oe=await dr(K(r.id));Oe?.isSynced&&await Cr({...Oe,isSynced:!1})}).catch(()=>{});try{await V(async()=>{const We=K(r.id),Qt=K(f.id),sr={id:de.id,endId:Qt,sessionId:We,score:de.score,isX:de.isX,x:de.x,y:de.y,timestamp:de.timestamp,isSynced:!1,targetSize:oe};await Hw(sr);const On=!hr(We),Jt=pr(),Lr=await dr(We),Br=Lr??r,si=On&&Jt&&Lr?.isSynced===!0,ct=Br.totalScore+de.score,Sa=Br.arrowCount+1,ou={id:We,startTime:r.startTime,endTime:r.endTime,totalScore:ct,arrowCount:Sa,xCount:Br.xCount+(de.isX?1:0),tenCount:Br.tenCount+(de.score===10?1:0),average:ct/Sa,isComplete:r.isComplete,isSynced:!!si,lastModified:Date.now(),settings:{bowType:f.bowType||"recurve",distance:f.distance?.label||n.label,targetSize:f.targetSize||t,roundId:r.roundId??null},endIds:r.ends.map(Xi=>Xi.id).filter(Xi=>Xi!==void 0).map(K)};await Cr(ou)});const Oe=[f.id,K(f.id)];o(We=>{if(!We)return We;const Qt=We.ends.map(ct=>Oe.includes(ct.id)?{...ct,arrows:[...ct.arrows,de],endTotal:ct.endTotal+de.score}:ct),sr=Qt.reduce((ct,Sa)=>ct+Sa.endTotal,0),On=Qt.reduce((ct,Sa)=>ct+Sa.arrows.length,0),Jt=Qt.flatMap(ct=>ct.arrows),Lr=Jt.filter(ct=>ct.isX).length,Br=Jt.filter(ct=>ct.score===10).length,si=On>0?sr/On:0;return{...We,ends:Qt,totalScore:sr,arrowCount:On,xCount:Lr,tenCount:Br,average:si}});const Ge=Ce&&pr()&&f.id?ue([f.id],"arrow",([We])=>em.addArrow(We,{x:de.x,y:de.y,score:de.score,isX:de.isX,isMiss:de.isMiss,timestamp:de.timestamp,targetSize:oe})):null;Ge?Ge.then(async We=>{if(!We){await nt();return}me=We.id??null,await V(()=>ce(de.id,We))}).catch(async We=>{await nt()}).finally($e):(await nt(),$e())}catch{$e()}},[f,r,t,n,Ie,V,K,ue,ce]),qn=b.useCallback(async()=>{if(E.current)return;const X=w.current,te=X?.ends[X.ends.length-1];if(!X||!te||te.arrows.length===0)return;const Z=te.arrows[te.arrows.length-1];E.current=!0,A(!0);try{let W,oe;await V(async()=>{W=(await Kw(Z.id))?.backendId,oe=q.current.get(Z.id),await f_(Z.id);const se=K(X.id),_e=!hr(se),de=pr(),xe=await dr(se),me=xe??X,Ce=_e&&de&&xe?.isSynced===!0,$e=Math.max(me.arrowCount-1,0),nt=me.totalScore-Z.score,Oe={id:se,startTime:X.startTime,endTime:X.endTime,totalScore:nt,arrowCount:$e,xCount:me.xCount-(Z.isX?1:0),tenCount:me.tenCount-(Z.score===10?1:0),average:$e>0?nt/$e:0,isComplete:X.isComplete,isSynced:!!Ce,lastModified:Date.now(),settings:{bowType:te.bowType||"recurve",distance:te.distance?.label||n.label,targetSize:te.targetSize||t,roundId:X.roundId??null},endIds:X.ends.map(Ge=>Ge.id).filter(Ge=>Ge!==void 0).map(K)};await Cr(Oe)});const le=[te.id,K(te.id)];if(w.current=DO(X,le,Z),o(se=>se&&DO(se,le,Z)),pr()){const se=async de=>{const xe=K(de);return hr(xe)?await _.current.get(de)??null:xe};(async()=>{let de=W??(oe?await oe:null);if(!de&&te.id){const xe=await se(X.id),me=await se(te.id);if(!xe||!me)return"not on backend";de=(await ln.getSession(xe)).ends.find($e=>$e.id===me)?.arrows.find($e=>$e.timestamp===Z.timestamp)?.id??null}return de?(await em.removeArrow(de),"removed"):"not on backend"})().then(de=>{}).catch(de=>{})}}catch(W){throw W}finally{E.current=!1,A(!1)}},[n,t,V,K]),ne=b.useCallback(async()=>{if(!(!f||f.arrows.length===0||!r))try{const X=`offline_end_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,te=f.endNumber+1,Z={id:X,endNumber:te,endTotal:0,arrows:[],bowType:f.bowType,distance:f.distance,targetSize:f.targetSize,numArrows:0};await V(()=>Gw({id:X,sessionId:K(r.id),endNumber:te,arrowIds:[],isSynced:!1,lastModified:Date.now()}));const W=[f.id,K(f.id)];if(o(oe=>oe&&{...oe,ends:[...oe.ends.map(le=>W.includes(le.id)?{...le,numArrows:le.arrows.length}:le),Z]}),pr()&&f.id){const oe=ue([r.id,f.id],"finish end",async([le,se])=>{await ln.finishEnd(le,se);const de=(await ln.createEnd(le,{bowType:f.bowType,distance:f.distance?.label||"18m",targetSize:f.targetSize})).id;return de?(await V(async()=>{await bc(X,de),await fe(X,de),await xc(new Map([[X,de]])),P.current.set(X,de)}),o(xe=>xe&&{...xe,ends:xe.ends.map(me=>me.id===X?{...me,id:de}:me)}),de):null});if(oe){const le=oe.catch(se=>null);_.current.set(X,le),await le}}}catch{}},[f,r,V,K,fe,ue]),Te=b.useCallback(async()=>{if(r)try{const X=Date.now();o(te=>{if(!te)return te;const W=f&&f.arrows.length===0?te.ends.slice(0,-1):te.ends;return{...te,ends:W,endTime:X,isComplete:!0}}),await V(async()=>{const te=K(r.id),Z=await dr(te);Z&&(Z.endTime=X,Z.isComplete=!0,Z.lastModified=Date.now(),Z.isSynced=!1,await Cr(Z))}),pr()&&(ue([r.id],"session finish",([Z])=>we(Z))??we(K(r.id))).then(()=>{}).catch(Z=>{})}catch{}},[r,f,V,K,ue,we]),Me=b.useRef(!1),ae=b.useCallback(async()=>{Me.current=!0,T.current=!1,o(null),u(!0);try{await At(!0)}catch{o(null)}finally{u(!1),Me.current=!1}},[At]),lt=b.useRef(!1);b.useEffect(()=>{if(!r&&l&&!lt.current&&!Me.current){lt.current=!0;const X=setTimeout(()=>{l&&!r&&(u(!1),lt.current=!1)},1e4);At().catch(te=>{u(!1),lt.current=!1}).finally(()=>{clearTimeout(X)})}},[r,l,At]);const ze=b.useCallback(async(X,te,Z)=>{if(!(!f||!r||!f.id))try{const W=[f.id,K(f.id)];o(oe=>oe&&{...oe,ends:oe.ends.map(le=>W.includes(le.id)?{...le,bowType:X,distance:te,targetSize:Z}:le)}),pr()&&ue([r.id,f.id],"end settings",([oe,le])=>ln.updateEnd(oe,le,{targetSize:Z,distance:te.label,bowType:X}))?.then(oe=>{}).catch(oe=>{})}catch{}},[f,r,K,ue]);b.useEffect(()=>{const X=async()=>{const te=M.current;te&&te.backendState==="local"&&Le(te);try{const W=(await Xw()).filter(oe=>oe.isComplete||!hr(oe.id));W.length>0&&await Promise.all(W.map(oe=>we(oe.id).catch(le=>{})))}catch{}};return window.addEventListener("online",X),()=>{window.removeEventListener("online",X)}},[we,Le]);const yt=b.useCallback(X=>{const te=M.current;return!!(X&&!X.isComplete&&X.ends.every(Z=>Z.arrows.length===0)&&te&&te.sessionId===X.id&&te.backendState==="none"&&!te.localPersist)},[]),kt=yt(r),st=b.useCallback(X=>{const te=w.current;if(!yt(te))return!1;const Z=Fa(X)?.id??null;return k.current=Z,o(W=>W&&te&&W.id===te.id?{...W,roundId:Z}:W),!0},[yt]);return{session:r,currentEnd:f,isLoading:l,isSessionComplete:d,canAddArrow:g,canFinishEnd:y,startSession:At,addArrow:In,removeLastArrow:qn,isUndoing:S,finishCurrentEnd:ne,finishSession:Te,resetSession:ae,updateCurrentEndSettings:ze,round:p,canSetRound:kt,setRound:st}}const rW=O.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 16px;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  font-size: 14px;
  color: #374151;
  /* Never wider than the screen: on phones a wider element zooms the
     whole page out (the select is as wide as its longest option) */
  min-width: 0;
  max-width: 100%;
  box-sizing: border-box;
  overflow-wrap: anywhere;
`,zO=O.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 20px;
`,aW=O.select`
  padding: 6px 8px;
  font-size: 14px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  background: #ffffff;
  color: #1f2937;
  flex: 1 1 0;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  text-overflow: ellipsis;

  &:disabled {
    color: #6b7280;
    background: #f9fafb;
  }
`,RO=O.span`
  strong {
    color: #1f2937;
  }
`,iW=O.span`
  font-weight: 600;
  color: ${e=>e.$ahead===null?"#6b7280":e.$ahead?"#059669":"#dc2626"};
`,NO=O.div`
  font-weight: 600;
  color: #1d4ed8;
`,oW=O.div`
  font-size: 12px;
  color: #6b7280;
`,lW=({round:e,ends:t,canChange:n,onSelect:r,best:o})=>{const l=e?d_(e,t,o):null,u=l?.pbPaceDiff??null;return x.jsxs(rW,{"data-testid":"round-panel",children:[x.jsxs(zO,{children:[x.jsx("label",{htmlFor:"round-select",children:"Round"}),x.jsxs(aW,{id:"round-select","data-testid":"round-select",value:e?.id??"",disabled:!n,title:n?void 0:"Finish this session to choose a round",onChange:f=>r(f.target.value||null),children:[x.jsx("option",{value:"",children:"Free practice"}),p_.map(f=>x.jsxs("option",{value:f.id,children:[f.name," · ",f.targetSize," at ",f.distance.label]},f.id))]})]}),e&&l&&x.jsxs(x.Fragment,{children:[x.jsxs(zO,{"data-testid":"round-progress",children:[x.jsxs(RO,{children:["Arrows"," ",x.jsxs("strong",{"data-testid":"round-arrows",children:[l.arrowsShot,"/",e.arrows]})," ","(",l.arrowsLeft," left)"]}),x.jsxs(RO,{children:["Score ",x.jsx("strong",{"data-testid":"round-score",children:l.score})," ","/ ",e.maxScore]}),x.jsx(iW,{$ahead:u===null?null:u>=0,children:x.jsx("span",{"data-testid":"round-pb-pace",children:o&&l.pbPaceScore!==null?`PB pace ${l.pbPaceScore} (${u>=0?"+":""}${u})`:"No PB yet"})})]}),l.complete?x.jsx(NO,{"data-testid":"round-hint",children:"Round complete: Finish Session to record it."}):l.endFull?x.jsxs(NO,{"data-testid":"round-hint",children:["End complete (",e.arrowsPerEnd," arrows): Finish End."]}):null,x.jsxs(oW,{children:[e.arrowsPerEnd," arrows an end, ",e.ends," ends ·"," ",e.divisions," · ",e.source,e.note?` · ${e.note}`:""]})]})]})},vt="(orientation: landscape) and (max-height: 500px)",CM=t0`
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
`,sW=t0`
  @media ${vt} {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(min(240px, 50%), 42%);
    grid-template-rows: auto minmax(0, 1fr) auto;
    grid-template-areas:
      'target header'
      'target .'
      'target controls';
  }
`,kM=e=>t0`
  grid-area: target;
  flex: 1 1 0;
  min-height: min(240px, 40dvh);
  min-width: 0;
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  overflow: hidden;

  /* Side-column layout: if the column outgrows the screen and it scrolls,
     the target stays one screen tall and in view. */
  @media ${e} {
    align-self: start;
    position: sticky;
    top: 0;
    height: calc(100dvh - 24px);
  }
`,uW=kM(vt),MM=a0.localNoteDismissedKey,el="--local-note-space",cW=8,fW=O.div`
  position: fixed;
  left: var(--local-note-left, 50%);
  right: var(--local-note-right, auto);
  bottom: calc(8px + env(safe-area-inset-bottom, 0px));
  transform: var(--local-note-transform, translateX(-50%));
  z-index: 900;
  width: var(--local-note-width, max-content);
  max-width: var(--local-note-max-width, min(92vw, 420px));
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 8px 10px 8px 12px;
  border-radius: 10px;
  background: rgba(31, 41, 55, 0.92);
  color: #f9fafb;
  font-size: 12px;
  line-height: 1.4;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
`,dW=O.button`
  flex: none;
  border: none;
  background: transparent;
  color: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  width: 40px;
  height: 40px;
  margin: -12px -10px -12px -12px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
`;function pW(){try{return localStorage.getItem(MM)==="1"}catch{return!1}}function hW(){const[e,t]=b.useState(pW),n=b.useRef(null);if(b.useLayoutEffect(()=>{const o=n.current;if(!o)return;const l=document.documentElement,u=()=>{const d=window.innerHeight-o.getBoundingClientRect().top+cW;l.style.setProperty(el,`${Math.max(0,Math.ceil(d))}px`)};u(),window.addEventListener("resize",u);const f=typeof ResizeObserver>"u"?null:new ResizeObserver(u);return f?.observe(o),()=>{window.removeEventListener("resize",u),f?.disconnect(),l.style.removeProperty(el)}},[e]),e)return null;const r=()=>{try{localStorage.setItem(MM,"1")}catch{}t(!0)};return x.jsxs(fW,{ref:n,role:"note","data-testid":"local-mode-note",children:[x.jsx("span",{children:wj}),x.jsx(dW,{type:"button",onClick:r,"aria-label":"Dismiss note","data-testid":"local-mode-note-dismiss",children:"×"})]})}const mW=O.button`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  font-weight: bold;
  font-size: 0.8rem;
  color: #374151;

  &:hover {
    background: #f3f4f6;
    border-color: #9ca3af;
    transform: translateY(-1px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`,gW=O.div`
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 8px;
  color: #6b7280;
  line-height: 1;

  &::after {
    content: '▼';
    transform: scale(0.7);
  }
`,vW=O.div`
  position: relative;
  display: flex;
  align-items: center;
`,yW=b.memo(({currentEnd:e,onSelect:t,fixedDistance:n,className:r,"data-testid":o})=>{const{selectedDistance:l,availableDistances:u,selectDistance:f}=b0(e,t,n),[d,p]=b.useState(!1),h=()=>{p(!0)},g=()=>{p(!1)},y=async w=>{await f(w)};return x.jsxs(vW,{className:r,"data-testid":o,children:[x.jsxs(mW,{onClick:h,role:"button","aria-haspopup":"dialog","aria-label":`Current distance: ${l.label}. Click to change distance.`,title:`Current: ${l.label}`,"data-testid":"distance-selector-button",children:[l.label,x.jsx(gW,{"aria-hidden":"true"})]}),x.jsx(xj,{isOpen:d,selectedDistance:l,availableDistances:u,onSelect:y,onClose:g})]})});function Wv(){return!i0}const bW=(e,t)=>{const[n,r]=b.useState([]),[o,l]=b.useState(!1),[u,f]=b.useState(null),d=b.useRef(new Set),p=b.useCallback(async()=>{if(!(!e||!t)){l(!0),f(null);try{const w=(await h_(t)).map(S=>{const A=URL.createObjectURL(S.blob);return d.current.add(A),{id:S.id,endId:S.endId,mimeType:S.mimeType,fileSize:S.fileSize,width:S.width||0,height:S.height||0,url:A,createdAt:S.createdAt,updatedAt:S.createdAt}});r(w);const E=Wv()}catch(y){const w=y instanceof Error?y.message:"Failed to fetch end pictures";f(w)}finally{l(!1)}}},[e,t]),h=b.useCallback(async y=>{if(!e||!t)return f("Missing session/end information"),!1;if(!["image/jpeg","image/jpg","image/png","image/webp","image/heic","image/heif"].includes(y.type.toLowerCase())){const E=`Invalid file type: ${y.type}. Please upload an image file (JPEG, PNG, WebP, or HEIC).`;return f(E),!1}try{const E=`offline_picture_${Date.now()}_${Math.random().toString(36).substr(2,9)}`;let S,A;try{const _=await createImageBitmap(y);S=_.width,A=_.height,_.close()}catch{}const T={id:E,endId:t,sessionId:e,blob:y,mimeType:y.type,fileSize:y.size,width:S,height:A,createdAt:Date.now(),isSynced:!1};await g_(T);const M=URL.createObjectURL(y);d.current.add(M);const k={id:E,endId:t,mimeType:y.type,fileSize:y.size,width:S||0,height:A||0,url:M,createdAt:T.createdAt,updatedAt:T.createdAt};r(_=>[..._,k]);const P=Wv();return!0}catch(E){const S=E instanceof Error?E.message:"Upload failed";return f(S),!1}},[e,t]),g=b.useCallback(async y=>{const w=await Wa();if(!w||!e||!t)return f("Missing authentication or session/end information"),!1;try{const S=await(await fetch(`${m_}/sessions/${e}/ends/${t}/pictures/${y}`,{method:"DELETE",headers:{"X-Session-Token":w}})).json();if(!S.success)throw new Error(S.error||"Failed to delete picture");return r(A=>{const T=A.find(M=>M.id===y);return T&&T.url.startsWith("blob:")&&(URL.revokeObjectURL(T.url),d.current.delete(T.url)),A.filter(M=>M.id!==y)}),!0}catch(E){const S=E instanceof Error?E.message:"Delete failed";return f(S),!1}},[e,t]);return b.useEffect(()=>{p()},[p]),b.useEffect(()=>{const y=d.current;return()=>{y.forEach(w=>{w.startsWith("blob:")&&URL.revokeObjectURL(w)}),y.clear()}},[]),{pictures:n,isLoading:o,error:u,uploadEndPicture:h,deleteEndPicture:g,refetch:p}},xW=e=>{const[t,n]=b.useState([]),[r,o]=b.useState(!1),[l,u]=b.useState(null),f=b.useRef(new Set),d=b.useCallback(async()=>{if(e){o(!0),u(null);try{const p=await v_(e),{getEndsForSession:h}=await y_(async()=>{const{getEndsForSession:S}=await import("./utils-BnsxVU6e.js").then(A=>A.Z);return{getEndsForSession:S}},[]),g=await h(e),y=new Map(g.map(S=>[S.id,S.endNumber])),w=p.map(S=>{const A=URL.createObjectURL(S.blob);return f.current.add(A),{id:S.id,endId:S.endId,endNumber:y.get(S.endId)||0,mimeType:S.mimeType,fileSize:S.fileSize,width:S.width||0,height:S.height||0,url:A,createdAt:S.createdAt,updatedAt:S.createdAt}});n(w);const E=Wv()}catch(p){const h=p instanceof Error?p.message:"Failed to fetch session pictures";u(h)}finally{o(!1)}}},[e]);return b.useEffect(()=>{d()},[d]),b.useEffect(()=>{const p=f.current;return()=>{p.forEach(h=>{h.startsWith("blob:")&&URL.revokeObjectURL(h)}),p.clear()}},[]),{pictures:t,isLoading:r,error:l,refetch:d}},_M=({src:e,alt:t,className:n,style:r,onLoad:o,"data-testid":l})=>/^(blob|data):/.test(e)?x.jsx("img",{src:e,alt:t,className:n,style:r,onLoad:o,draggable:!1,"data-testid":l}):x.jsx(y0,{src:e,alt:t,className:n,style:r,onLoad:o,draggable:!1,"data-testid":l});function wW(e){return e.flatMap(t=>t.photos)}function SW(e,t){const n=e.findIndex(r=>r.key===t);return n<0?null:n}function EW(e,t,n){return n<=0?0:Math.min(n-1,Math.max(0,e+t))}function AW(e,t){return`${e+1} / ${t}`}const $O=50;function OW(e,t){const n=Math.abs(e),r=Math.abs(t);return n>=$O&&n>2*r?e<0?"next":"previous":t>=2*$O&&t>2*n?"close":null}function jW(e,t,n){return t<=0?-1:e<0?n?t-1:0:(e+(n?t-1:1))%t}function PM(e){const{width:t,height:n}=e;return!t||!n||t<=0||n<=0?null:t/n}const TW=O.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: flex-start;
  min-width: 0;
`,CW=O.button`
  display: block;
  flex: none;
  height: var(--photo-h, 140px);
  max-width: 100%;
  padding: 0;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  background: #f3f4f6;
  cursor: zoom-in;

  &:hover {
    border-color: #9ca3af;
  }

  &:focus-visible {
    outline: 3px solid #3b82f6;
    outline-offset: 2px;
  }
`,kW=O(_M)`
  display: block;
  height: 100%;
  width: auto;
  min-width: calc(var(--photo-h, 140px) / 2);
  max-width: min(100%, calc(var(--photo-h, 140px) * 2));
  object-fit: cover;
`,Zv=({photos:e,onOpen:t,testId:n,className:r})=>e.length===0?null:x.jsx(TW,{className:r,"data-testid":"photo-strip",children:e.map(o=>{const l=PM(o);return x.jsx(CW,{type:"button",onClick:u=>{u.currentTarget.focus(),t(o)},"aria-label":`View ${o.alt}`,title:"View full size","data-testid":n,children:x.jsx(kW,{src:o.url,alt:o.alt,style:l?{aspectRatio:`auto ${l}`}:void 0})},o.key)})}),MW=O.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  flex-direction: column;
  background: rgba(10, 10, 12, 0.97);
  color: #f9fafb;
  outline: none;
  padding: env(safe-area-inset-top) env(safe-area-inset-right)
    env(safe-area-inset-bottom) env(safe-area-inset-left);
`,_W=O.div`
  flex: none;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 8px 6px 16px;
`,PW=O.h2`
  flex: 1 1 auto;
  min-width: 0;
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
  overflow-wrap: anywhere;
`,DW=O.span`
  flex: none;
  font-size: 14px;
  color: #d1d5db;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,DM=O.button`
  flex: none;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.14);
  color: #ffffff;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.26);
  }

  &:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
  }
`,zW=O.div`
  position: relative;
  flex: 1 1 0;
  min-height: 0;
  touch-action: ${e=>e.$zoomed?"auto":"pinch-zoom"};
`,RW=O.div`
  position: absolute;
  inset: 4px 8px 8px;
  display: grid;
  place-items: center;
  container-type: size;
`,NW=O(_M)`
  display: block;
  max-width: 100cqw;
  max-height: 100cqh;
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;
`;function $W(e){if(e)return{width:`min(100cqw, ${100*e}cqh)`,height:"auto",aspectRatio:String(e)}}const LO=O(DM)`
  position: absolute;
  top: 50%;
  ${e=>e.$side}: 8px;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  font-size: 34px;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.35);

  &:hover {
    background: rgba(0, 0, 0, 0.7);
  }

  &:disabled {
    visibility: hidden;
  }
`,Zf=()=>(window.visualViewport?.scale??1)>1.01;function LW(){const[e,t]=b.useState(Zf);return b.useEffect(()=>{const n=window.visualViewport;if(!n)return;const r=()=>t(Zf());return n.addEventListener("resize",r),()=>n.removeEventListener("resize",r)},[]),e}const BW='button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';let Es=null;const BO="photoViewer";function UW(e){const t=b.useId(),n=b.useRef(e);b.useEffect(()=>{n.current=e}),b.useEffect(()=>{Es!==null&&(clearTimeout(Es),Es=null);const r=()=>window.history.state?.[BO]===t;r()||window.history.pushState({...window.history.state,[BO]:t},"");let o=!1;const l=()=>{r()||(o=!0,n.current())};return window.addEventListener("popstate",l),()=>{window.removeEventListener("popstate",l),!o&&(Es=setTimeout(()=>{Es=null,r()&&window.history.back()},0))}},[t])}const IW=({photos:e,index:t,onIndexChange:n,onClose:r})=>{const o=b.useId(),l=b.useRef(null),u=b.useRef(null),f=b.useRef(null),d=b.useRef(null),p=b.useRef(new Set),h=b.useRef(!1),[g,y]=b.useState({}),w=LW(),E=e.length,S=e[Math.min(Math.max(t,0),E-1)],A=b.useCallback(z=>{const R=EW(t,z,E);R!==t&&n(R)},[t,E,n]);if(UW(r),b.useEffect(()=>{const z=document.activeElement instanceof HTMLElement?document.activeElement:null;l.current?.focus();const R=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=R,z?.isConnected&&z.focus()}},[]),b.useEffect(()=>{const z=l.current;z&&!z.contains(document.activeElement)&&z.focus()},[t]),b.useEffect(()=>{const z=R=>{if(R.key==="Escape")R.preventDefault(),R.stopPropagation(),r();else if(R.key==="ArrowRight")R.preventDefault(),A(1);else if(R.key==="ArrowLeft")R.preventDefault(),A(-1);else if(R.key==="Tab"&&l.current){const q=Array.from(l.current.querySelectorAll(BW)).filter(K=>K.getClientRects().length>0),J=q.indexOf(document.activeElement),re=jW(J,q.length,R.shiftKey);R.preventDefault(),q[re]?.focus()}};return document.addEventListener("keydown",z,!0),()=>document.removeEventListener("keydown",z,!0)},[A,r]),!S)return null;const T=g[S.key]??PM(S)??null,M=z=>{if(h.current){h.current=!1;return}const R=z.target;(R===l.current||R===u.current||R===f.current)&&r()},k=z=>{h.current=!1,z.pointerType!=="mouse"&&(p.current.add(z.pointerId),d.current=p.current.size>1||Zf()?null:{x:z.clientX,y:z.clientY,id:z.pointerId})},P=z=>{p.current.delete(z.pointerId),d.current?.id===z.pointerId&&(d.current=null)},_=z=>{p.current.delete(z.pointerId);const R=d.current;if(d.current=null,!R||R.id!==z.pointerId||Zf())return;const q=OW(z.clientX-R.x,z.clientY-R.y);q&&(h.current=!0,setTimeout(()=>{q==="close"?r():A(q==="next"?1:-1)},0))};return pj.createPortal(x.jsxs(MW,{ref:l,role:"dialog","aria-modal":"true","aria-labelledby":o,tabIndex:-1,onClick:M,"data-testid":"photo-viewer",children:[x.jsxs(_W,{children:[x.jsx(PW,{id:o,"data-testid":"photo-viewer-caption",children:S.caption}),E>1&&x.jsx(DW,{"data-testid":"photo-viewer-counter",children:AW(t,E)}),x.jsx(DM,{type:"button",onClick:r,"aria-label":"Close",title:"Close (Esc)","data-testid":"photo-viewer-close",children:"×"})]}),x.jsxs(zW,{ref:u,$zoomed:w,onPointerDown:k,onPointerUp:_,onPointerCancel:P,children:[x.jsx(RW,{ref:f,"data-testid":"photo-viewer-stage",children:x.jsx(NW,{src:S.url,alt:S.alt,style:$W(T),onLoad:z=>{const R=z.currentTarget;if(!R.naturalWidth||!R.naturalHeight)return;const q=R.naturalWidth/R.naturalHeight;y(J=>J[S.key]===q?J:{...J,[S.key]:q})},"data-testid":"photo-viewer-image"},S.key)}),E>1&&x.jsxs(x.Fragment,{children:[x.jsx(LO,{type:"button",$side:"left",onClick:()=>A(-1),disabled:t<=0,"aria-label":"Previous photo",title:"Previous (←)","data-testid":"photo-viewer-prev",children:"‹"}),x.jsx(LO,{type:"button",$side:"right",onClick:()=>A(1),disabled:t>=E-1,"aria-label":"Next photo",title:"Next (→)","data-testid":"photo-viewer-next",children:"›"})]})]})]}),document.body)};function qW(e){return`End ${e.endNumber} · ${e.endTotal} point${e.endTotal===1?"":"s"}`}const HW="Other photo";function YW(e,t){const n=[...e].sort((d,p)=>d.endNumber-p.endNumber),r=new Map(n.map(d=>[d.id,d])),o=new Map(n.map(d=>[d.endNumber,d])),l=new Map,u=[],f=[...t].sort((d,p)=>(d.createdAt??0)-(p.createdAt??0));for(const d of f){const p=r.get(d.endId)??(d.endNumber>0?o.get(d.endNumber):void 0);if(!p){u.push({key:d.id,url:d.url,alt:"Session picture",caption:HW,width:d.width||void 0,height:d.height||void 0});continue}l.set(p,[...l.get(p)??[],{key:d.id,url:d.url,alt:`End ${p.endNumber} picture`,caption:qW(p),width:d.width||void 0,height:d.height||void 0}])}return{ends:n.map(d=>({end:d,photos:l.get(d)??[]})),others:u}}const KW=O.div`
  /* Target (and picture) height: smaller on phones */
  --end-size: 150px;
  --photo-h: var(--end-size);
  background: #ffffff;
  border-radius: 12px;
  padding: 12px;
  border: 1px solid #e5e7eb;
  box-sizing: border-box;
  overflow: auto;

  @media (max-width: 768px), (max-height: 500px) {
    --end-size: 120px;
    padding: 8px;
  }

  /* Phones turned sideways: a row of ends fits beside the statistics */
  @media (max-height: 500px) {
    --end-size: 100px;
  }
`,GW=O.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 10px;

  @media (max-width: 768px), (max-height: 500px) {
    gap: 8px;
  }
`,zM=O.li`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 8px;
  max-width: 100%;
  min-width: 0;
  padding: 6px;
  box-sizing: border-box;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
`,XW=O.button`
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 0;
  border: none;
  background: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
  border-radius: 6px;

  &:focus-visible {
    outline: 3px solid #3b82f6;
    outline-offset: 2px;
  }
`,UO=O.span`
  font-size: 12px;
  font-weight: 600;
  color: #1f2937;
  white-space: nowrap;
`,VW=O(zM)`
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
`,FW=O.span`
  display: block;
  width: var(--end-size);
  height: var(--end-size);
`,WW=O.div`
  text-align: center;
  color: #9ca3af;
  font-style: italic;
  padding: 40px 20px;
  font-size: 16px;
`,ZW=({ends:e,pictures:t,onSelectEnd:n,className:r})=>{const{ends:o,others:l}=b.useMemo(()=>YW(e,t),[e,t]),u=b.useMemo(()=>wW([...o,{photos:l}]),[o,l]),[f,d]=b.useState(null),p=h=>d(SW(u,h));return f!==null&&u.length===0&&d(null),x.jsxs(KW,{className:r,"data-testid":"summary-ends",children:[o.length===0?x.jsx(WW,{children:"No ends in this session."}):x.jsxs(GW,{children:[o.map(({end:h,photos:g})=>x.jsxs(zM,{"data-testid":"summary-end","data-end-number":h.endNumber,children:[x.jsxs(XW,{type:"button",onClick:()=>n(h),title:"Show this end","aria-label":`End ${h.endNumber} - ${h.endTotal} points: show this end`,children:[x.jsxs(UO,{"data-testid":"summary-end-label",children:["End ",h.endNumber," - ",h.endTotal," points"]}),x.jsx(FW,{"data-testid":"summary-end-target",children:x.jsx(nb,{size:h.targetSize||"122cm",arrows:h.arrows,width:300,height:300,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})})]}),x.jsx(Zv,{photos:g,onOpen:y=>p(y.key),testId:"end-photo"})]},h.id)),l.length>0&&x.jsxs(VW,{"data-testid":"summary-other-photos",children:[x.jsx(UO,{children:"Other photos"}),x.jsx(Zv,{photos:l,onOpen:h=>p(h.key),testId:"other-photo"})]})]}),f!==null&&u.length>0&&x.jsx(IW,{photos:u,index:Math.min(f,u.length-1),onIndexChange:d,onClose:()=>d(null)})]})},Qv=({title:e,subtitle:t,showSpinner:n=!1})=>x.jsxs("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"#f8f9fa",gap:"16px"},children:[n&&x.jsxs(x.Fragment,{children:[x.jsx("div",{style:{width:"48px",height:"48px",border:"4px solid #e5e7eb",borderTopColor:"#3b82f6",borderRadius:"50%",animation:"spin 1s linear infinite"}}),x.jsx("style",{children:`
            @keyframes spin {
              to {
                transform: rotate(360deg);
              }
            }
          `})]}),x.jsxs("div",{style:{textAlign:"center"},children:[x.jsx("h1",{style:{fontSize:"20px",fontWeight:700,color:"#1f2937",margin:0},children:e}),t&&x.jsx("div",{style:{fontSize:"14px",color:"#6b7280",marginTop:"8px"},children:t})]})]}),QW=O.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 16px;
  margin: 0 auto;
  min-height: 100vh;
  background: #f8f9fa;
  width: 100%;

  @media (max-width: 768px) {
    padding: 8px;
    gap: 12px;
  }
`,JW=O.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 20px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 12px 16px;
  }
`,eZ=O.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,tZ=O.h1`
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,nZ=O.div`
  font-size: 14px;
  color: #6b7280;
`,rZ=O.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  width: 100%;

  @media (max-width: 768px) {
    justify-content: space-between;
    width: 100%;
  }
`,IO=O.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,Jv=`${vt}, (orientation: landscape) and (min-aspect-ratio: 6/5)`,aZ=O(QW)`
  ${CM}
  --pad-y: 12px;
  --pad-bottom: max(var(--pad-y), var(${el}, 0px));
  gap: 12px;
  padding: var(--pad-y) 16px var(--pad-bottom);

  @media (max-width: 768px) {
    --pad-y: 8px;
    padding: var(--pad-y) 8px var(--pad-bottom);
    gap: 8px;
  }

  /* Side column: fitScreen's sideColumnOnShortLandscape grid, plus the round
     panel under the action bar, so a round's progress and notes never push
     the buttons down. The column stops at 400px (what a large phone turned
     sideways gives it): on wide screens the extra width goes to the
     target's area, which leaves room for a miss beside the face. */
  @media ${Jv} {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(
        min(240px, 50%),
        min(42%, 400px)
      );
    grid-template-rows: auto minmax(0, 1fr) auto auto;
    grid-template-areas:
      'target header'
      'target .'
      'target controls'
      'target round';
  }
`,iZ=O(JW)`
  flex: none;
  grid-area: header;
  position: relative;

  @media ${vt} {
    padding: 8px 12px;
    gap: 8px;
  }
`,oZ=O.a`
  position: absolute;
  top: 14px;
  right: 20px;
  font-size: 12px;
  line-height: 16px;
  color: #6b7280;
  text-decoration: none;

  &:hover,
  &:focus-visible {
    color: #374151;
    text-decoration: underline;
  }

  @media (max-width: 768px) {
    top: 10px;
    right: 16px;
  }

  @media ${vt} {
    top: 8px;
    right: 12px;
  }
`,lZ=O.div`
  ${kM(Jv)}

  @media ${Jv} {
    height: calc(100dvh - var(--pad-y) - var(--pad-bottom));
  }
`,sZ=O.div`
  grid-area: round;
  min-width: 0;
`,qO=O.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,uZ=O.div`
  flex: none;
  grid-area: controls;
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 12px;
    border-radius: 8px;
  }
`,Jc=O.button`
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 44px;
  border: 2px solid;

  @media (max-width: 768px) {
    font-size: 13px;
    padding: 8px 16px;
    min-height: 40px;
  }

  ${e=>e.$isConnected==="left"?"border-top-right-radius: 0; border-bottom-right-radius: 0; border-right: 1px solid;":e.$isConnected==="right"?"border-top-left-radius: 0; border-bottom-left-radius: 0; border-left: 1px solid;":""}

  ${e=>{switch(e.$variant){case"primary":return`
          background: #3b82f6;
          border-color: #2563eb;
          color: #ffffff;

          &:hover:not(:disabled) {
            background: #2563eb;
            border-color: #1d4ed8;
          }
        `;case"danger":return`
          background: #ef4444;
          border-color: #dc2626;
          color: #ffffff;

          &:hover:not(:disabled) {
            background: #dc2626;
            border-color: #b91c1c;
          }
        `;default:return`
          background: #f9fafb;
          border-color: #d1d5db;
          color: #374151;

          &:hover:not(:disabled) {
            background: #f3f4f6;
            border-color: #9ca3af;
          }
        `}}}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }
`,cZ=O.div`
  display: flex;
  align-items: center;
`,fZ=O.button`
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 44px;
  border: 2px solid;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    font-size: 13px;
    padding: 8px 12px;
    min-height: 40px;
  }

  ${e=>e.$isConnected==="left"?"border-top-right-radius: 0; border-bottom-right-radius: 0; border-right: 1px solid;":e.$isConnected==="right"?"border-top-left-radius: 0; border-bottom-left-radius: 0; border-left: 1px solid;":""}

  ${e=>{switch(e.$variant){case"primary":return`
          background: #3b82f6;
          border-color: #2563eb;
          color: #ffffff;

          &:hover:not(:disabled) {
            background: #2563eb;
            border-color: #1d4ed8;
          }
        `;case"danger":return`
          background: #ef4444;
          border-color: #dc2626;
          color: #ffffff;

          &:hover:not(:disabled) {
            background: #dc2626;
            border-color: #b91c1c;
          }
        `;default:return`
          background: #f9fafb;
          border-color: #d1d5db;
          color: #374151;

          &:hover:not(:disabled) {
            background: #f3f4f6;
            border-color: #9ca3af;
          }
        `}}}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }
`,dZ=O.input`
  display: none;
`,pZ=O.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;

  @media (max-height: 500px) {
    padding: 8px;
  }
`,hZ=O.div`
  background: #f9fafb;
  border-radius: 8px;
  padding: 0;
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  max-height: 90dvh;
  overflow: auto;
  display: flex;
  flex-direction: column;
  border: 1px solid #e5e7eb;
`,mZ=O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,gZ=O.h2`
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`,vZ=O.button`
  background: none;
  border: none;
  font-size: 28px;
  color: #6b7280;
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;

  &:hover {
    background: #f3f4f6;
    color: #1f2937;
  }
`,yZ=O.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f9fafb;
  padding: 20px;
`,bZ=O.div`
  width: min(100%, calc(90dvh - 150px));
`,xZ=O.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  font-size: 11px;
  color: #6b7280;
  background: #ffffff;
  border-top: 1px solid #e5e7eb;

  span {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .distance {
    color: #10b981;
    font-weight: 600;
  }

  .bow-type {
    color: #3b82f6;
    font-weight: 600;
  }

  .target-size {
    color: #8b5cf6;
    font-weight: 600;
  }
`,wZ=O.div`
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 8px
    max(8px, env(safe-area-inset-bottom, 0px), var(${el}, 0px));
  overflow-y: auto;
  background: #f8f9fa;
`,SZ=O(ZW)`
  flex: 0 1 auto;
  min-height: min(160px, 40dvh);
`,EZ=O.div`
  flex: none;
  display: flex;
  justify-content: center;
  margin-top: auto;
`,AZ=({targetSize:e,endType:t})=>{const{defaultBowType:n,defaultDistance:r,defaultTargetSize:o,profileUpdatedAt:l}=rd(),u=b.useMemo(()=>({targetSize:e,endType:t,bowType:n,distance:r}),[e,t,n,r]),{session:f,currentEnd:d,isLoading:p,isSessionComplete:h,canAddArrow:g,canFinishEnd:y,addArrow:w,removeLastArrow:E,isUndoing:S,finishCurrentEnd:A,finishSession:T,resetSession:M,updateCurrentEndSettings:k,round:P,canSetRound:_,setRound:z}=nW(u),R=b.useCallback(W=>{if(!z(W))return;const oe=Fa(W);d&&k(d.bowType||n,oe?.distance??r,oe?.targetSize??o)},[z,k,d,n,r,o]);b.useEffect(()=>{!P||!d||d.arrows.length>0||d.targetSize===P.targetSize&&d.distance?.label===P.distance.label||k(d.bowType||n,P.distance,P.targetSize)},[P,d?.id,d?.arrows.length,d?.targetSize,d?.distance?.label]);const[q,J]=b.useState([]);b.useEffect(()=>{if(!P)return;let W=!1;return ln.getPersonalBests().then(oe=>{W||J(oe.rounds)}).catch(()=>{}),()=>{W=!0}},[P,h]);const re=P?q.find(W=>W.roundId===P.id)??null:null,K=b.useCallback(W=>{d&&k(W,d.distance||{value:18,label:"18m"},d.targetSize||e)},[k,d,e]),V=b.useCallback(W=>{d&&k(d.bowType||"compound",W,d.targetSize||e)},[k,d,e]),ue=b.useCallback(W=>{d&&k(d.bowType||"compound",d.distance||{value:18,label:"18m"},W)},[k,d]);h0(d,K);const{selectedDistance:fe}=b0(d,V,P?.distance);nd();const[ge,$]=b.useState(!1);b.useEffect(()=>{d&&(!d.arrows||d.arrows.length===0)&&l>0&&k(n,P?.distance??r,P?.targetSize??o)},[n,r,o,l,d?.id,d?.arrows?.length]);const G=b.useRef(null),ie=b.useRef(null),[ce,Se]=b.useState(!1),{uploadEndPicture:Ue}=bW(f?.id||"",d?.id||""),we=d?.targetSize??e,ke=()=>{const W=window.innerWidth,oe=W<=768;if(W<=480){const se=W*.95;return{width:se,height:se}}else if(oe){const se=W*.95;return{width:se,height:se}}return{width:800,height:800}},[Le,Ie]=b.useState(ke());b.useEffect(()=>{const W=()=>{Ie(ke())};return window.addEventListener("resize",W),()=>window.removeEventListener("resize",W)},[]);const At=(W,oe)=>{if(!g)return;const le=Le.width,se=Le.height,_e=ze?1.3:1.8,de=le*_e,xe=se*_e,me=(de-le)/2,Ce=(xe-se)/2,$e=W-me,nt=oe-Ce;w($e,nt,le,se)},In=()=>{y&&A()},qn=()=>{T()},ne=()=>{M()},Te=()=>{$(!0)},Me=()=>{$(!1)},ae=()=>{y&&d?.id&&f?.id&&ie.current?.click()},lt=async W=>{const oe=W.target.files?.[0];if(oe&&y){Se(!0);try{await Ue(oe)&&A()}catch{}finally{Se(!1),ie.current&&(ie.current.value="")}}},[ze,yt]=b.useState(()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));b.useLayoutEffect(()=>{const W=()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<=768;yt(W());const oe=()=>{yt(W())};return window.addEventListener("resize",oe),()=>window.removeEventListener("resize",oe)},[]);const{pictures:kt}=xW(h&&f?f.id:""),[st,X]=b.useState(!1),[te,Z]=b.useState(null);return b.useEffect(()=>{if(h&&!st){const W=setTimeout(()=>{X(!0)},300);return()=>clearTimeout(W)}else!h&&st&&X(!1)},[h,st]),p||!f?x.jsx(Qv,{title:"Loading Session...",subtitle:"Setting up your practice session"}):h?st?x.jsxs(wZ,{children:[x.jsx("div",{style:{flex:"none"},children:x.jsx(lD,{session:f})}),x.jsx(SZ,{ends:f.ends,pictures:kt,onSelectEnd:Z}),x.jsx(EZ,{children:x.jsxs(qO,{style:{padding:"8px",background:"#ffffff",borderTop:"1px solid #e5e7eb"},children:[x.jsx(_O,{}),x.jsx(Jc,{$variant:"primary",onClick:ne,children:"Start New Session"})]})}),te&&x.jsx(pZ,{onClick:()=>Z(null),children:x.jsxs(hZ,{onClick:W=>W.stopPropagation(),children:[x.jsxs(mZ,{children:[x.jsxs(gZ,{children:["End ",te.endNumber," - ",te.endTotal," points"]}),x.jsx(vZ,{onClick:()=>Z(null),children:"×"})]}),x.jsx(yZ,{children:x.jsx(bZ,{children:x.jsx(nb,{size:te.targetSize||"122cm",arrows:te.arrows,width:500,height:500,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})})}),x.jsxs(xZ,{children:[x.jsx("span",{children:x.jsx("span",{className:"distance",children:te.distance?.label||"18m"})}),x.jsx("span",{children:"•"}),x.jsx("span",{children:x.jsx("span",{className:"bow-type",children:te.bowType||"recurve"})}),x.jsx("span",{children:"•"}),x.jsx("span",{children:x.jsx("span",{className:"target-size",children:te.targetSize||"122cm"})})]})]})})]}):x.jsx(Qv,{title:"Session Complete!",subtitle:"Preparing your results..."}):x.jsxs(aZ,{children:[x.jsxs(iZ,{children:[x.jsx(oZ,{href:ta("about/"),"data-testid":"about-link",children:"About"}),x.jsxs(eZ,{children:[x.jsx(tZ,{children:"Practice Session"}),x.jsxs(nZ,{children:[x.jsx("span",{"data-testid":"session-target-size",children:we})," ","target -"," ",x.jsx("span",{"data-testid":"session-distance",children:fe.label})," ","-"," ",x.jsx("span",{"data-testid":"session-arrow-count",children:d?.arrows.length||0})," ","arrows - end #",x.jsx("span",{"data-testid":"session-end-number",children:d?.endNumber||1})]})]}),x.jsxs(rZ,{children:[x.jsxs(IO,{children:[x.jsx(YD,{currentEnd:d,onSelect:ue,"data-testid":"target-size-selector"}),x.jsx(TD,{"data-testid":"bow-type-selector"}),x.jsx(yW,{currentEnd:d,onSelect:V,fixedDistance:P?.distance,"data-testid":"distance-selector"})]}),x.jsxs(IO,{children:[x.jsx(_O,{}),x.jsx(ez,{ref:G,onClick:Te,"data-testid":"profile-button"})]})]})]}),x.jsxs(lZ,{"data-testid":"target-container",children:[x.jsx(rD,{size:we,arrows:d?.arrows||[],onTargetClick:At,width:Le.width,height:Le.height,showNumbers:!ze,expansionFactor:ze?1.3:1.8,"data-testid":"target"}),x.jsx(dZ,{ref:ie,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:lt,capture:ze?"environment":void 0})]}),x.jsx(uZ,{children:x.jsxs(qO,{children:[x.jsx(Jc,{onClick:E,disabled:!d||d.arrows.length===0||S,children:"Undo"}),x.jsxs(cZ,{children:[x.jsx(Jc,{$variant:"primary",$isConnected:"left",onClick:In,disabled:!y||ce,children:ce?"Uploading...":"Finish End"}),x.jsx(fZ,{$variant:"primary",$isConnected:"right",onClick:ae,disabled:!y||ce,title:"Take picture and finish end","data-testid":"camera-finish-end-button",children:"📷"})]}),x.jsx(Jc,{$variant:"danger",onClick:qn,children:"Finish Session"})]})}),x.jsx(sZ,{children:x.jsx(lW,{round:P,ends:f?.ends??[],canChange:_,onSelect:R,best:re})}),x.jsx(s8,{isOpen:ge,onClose:Me,triggerElementRef:G})]})};O.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;O.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  border: 1px solid #e5e7eb;
`;O.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 20px;
`;O.div`
  color: #3b82f6;
  cursor: pointer;
  padding: 12px 16px;
  border-radius: 8px;
  transition: all 0.2s ease;
  font-weight: 500;
  background: #f8f9fa;
  border: 1px solid #e5e7eb;
  font-size: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  &:hover {
    background: #e5e7eb;
    color: #2563eb;
    border-color: #3b82f6;
  }
`;O.button`
  color: white;
  background: #dc2626;
  cursor: pointer;
  padding: 12px 16px;
  border-radius: 8px;
  transition: all 0.2s ease;
  font-weight: 600;
  border: 2px solid #dc2626;
  font-size: 14px;
  width: 100%;
  text-align: center;
  grid-column: 1 / -1;

  &:hover {
    background: #b91c1c;
    border-color: #b91c1c;
    box-shadow: 0 4px 6px -1px rgba(220, 38, 38, 0.3);
  }

  &:active {
    transform: translateY(1px);
  }
`;O.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 16px;
  color: #6b7280;
`;O.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin-bottom: 20px;
`;O.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;O.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;O.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;O.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #6b7280;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`;O.div`
  margin-bottom: 24px;
`;O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;O.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;O.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;O.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;O.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;O.span`
  color: #9ca3af;
  font-style: italic;
`;O.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;O.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;O.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;O.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #6b7280;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`;O.div`
  margin-bottom: 24px;
`;O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;O.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;O.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;O.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;O.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;O.span`
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;

  ${e=>e.variant==="complete"?`
      background: #dcfce7;
      color: #166534;
      border: 1px solid #bbf7d0;
    `:`
      background: #fef3c7;
      color: #92400e;
      border: 1px solid #fde68a;
    `}
`;O.span`
  color: #9ca3af;
  font-style: italic;
`;O.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;O.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;O.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;O.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #6b7280;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`;O.div`
  margin-bottom: 24px;
`;O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;O.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;O.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;O.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;O.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;O.span`
  display: inline-block;
  padding: 6px 12px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: bold;

  ${e=>e.score===10?`
      background: #dcfce7;
      color: #166534;
      border: 2px solid #bbf7d0;
    `:e.score>=8?`
      background: #dbeafe;
      color: #1d4ed8;
      border: 2px solid #bfdbfe;
    `:e.score>=6?`
      background: #fef3c7;
      color: #92400e;
      border: 2px solid #fde68a;
    `:e.score>0?`
      background: #fed7d7;
      color: #c53030;
      border: 2px solid #fbb6ce;
    `:`
      background: #f3f4f6;
      color: #374151;
      border: 2px solid #d1d5db;
    `}
`;O.span`
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  margin-left: 8px;

  ${e=>e.variant==="x-ring"?`
      background: #dcfce7;
      color: #166534;
      border: 1px solid #bbf7d0;
    `:e.variant==="miss"?`
      background: #fef2f2;
      color: #dc2626;
      border: 1px solid #fecaca;
    `:`
      background: #dbeafe;
      color: #1d4ed8;
      border: 1px solid #bfdbfe;
    `}
`;O.div`
  background: #f3f4f6;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 16px;
  margin-top: 12px;
  text-align: center;
`;O.div`
  font-family: 'Courier New', monospace;
  font-size: 16px;
  font-weight: bold;
  color: #374151;
`;O.span`
  color: #9ca3af;
  font-style: italic;
`;O.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;O.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;O.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;O.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #6b7280;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`;O.div`
  margin-bottom: 24px;
`;O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;O.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;O.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;O.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;O.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;O.span`
  color: #9ca3af;
  font-style: italic;
`;O.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;O.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 700px;
  width: 90%;
  max-height: 85vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;O.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;O.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #6b7280;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 6px;
  transition: all 0.2s ease;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`;O.div`
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }
`;O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;O.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;O.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;O.label`
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;O.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;O.span`
  color: #9ca3af;
  font-style: italic;
`;O.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  min-height: 200px;
`;O.img`
  max-width: 100%;
  max-height: 400px;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
`;O.div`
  width: 32px;
  height: 32px;
  border: 3px solid #e5e7eb;
  border-top: 3px solid #3b82f6;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;O.div`
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-top: 2px solid transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;O.div`
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
  padding: 12px;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 16px;
`;O.div`
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  color: #166534;
  padding: 12px;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 16px;
`;O.span`
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;

  ${e=>{switch(e.$mimeType){case"image/jpeg":return`
          background: #fef3c7;
          color: #d97706;
          border: 1px solid #fde68a;
        `;case"image/png":return`
          background: #dbeafe;
          color: #1d4ed8;
          border: 1px solid #bfdbfe;
        `;case"image/webp":return`
          background: #dcfce7;
          color: #059669;
          border: 1px solid #bbf7d0;
        `;default:return`
          background: #f3f4f6;
          color: #374151;
          border: 1px solid #d1d5db;
        `}}}
`;O.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
  margin-top: 8px;
`;O.button`
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 6px;
  border: 1px solid transparent;

  ${e=>{switch(e.$variant){case"danger":return`
          background: #ef4444;
          color: #ffffff;
          border-color: #ef4444;
          &:hover:not(:disabled) {
            background: #dc2626;
            border-color: #dc2626;
          }
          &:disabled {
            background: #f87171;
            border-color: #f87171;
            cursor: not-allowed;
          }
        `;default:return`
          background: #ffffff;
          color: #374151;
          border-color: #d1d5db;
          &:hover:not(:disabled) {
            background: #f3f4f6;
            border-color: #9ca3af;
          }
          &:disabled {
            background: #f9fafb;
            color: #9ca3af;
            cursor: not-allowed;
          }
        `}}}

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`;O.button`
  padding: 4px;
  background: white;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  cursor: ${e=>e.$hasOnClick?"pointer":"default"};
  transition: all 0.2s ease;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;

  &:hover {
    ${e=>e.$hasOnClick&&`
      background: #f9fafb;
      border-color: #9ca3af;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    `}
  }

  &:active {
    ${e=>e.$hasOnClick&&`
      transform: scale(0.98);
    `}
  }
`;O.div`
  width: 70px;
  height: 70px;
`;O.span`
  font-size: 10px;
  color: #6b7280;
  font-weight: 500;
  white-space: nowrap;
`;O.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;O.div`
  background: white;
  border-radius: 12px;
  padding: 20px 40px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    padding: 15px 20px;
    flex-direction: column;
    gap: 15px;
    align-items: stretch;
  }
`;O.button`
  padding: 8px 16px;
  background: #f9fafb;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  color: #374151;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background: #f3f4f6;
  }
`;O.h1`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
  flex: 1;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;O.button`
  padding: 8px 16px;
  background: #10b981;
  border: none;
  border-radius: 6px;
  color: white;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;

  &:hover {
    background: #059669;
  }
`;O.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
`;O.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 16px 0;
`;O.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
`;O.input`
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  background: white;
  color: #1f2937;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;O.select`
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  background: white;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;O.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`;O.button`
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;

  ${e=>e.$variant==="primary"?`
    background: #3b82f6;
    color: white;
    border: 1px solid #3b82f6;
    &:hover { background: #2563eb; }
  `:`
    background: #f9fafb;
    color: #374151;
    border: 1px solid #d1d5db;
    &:hover { background: #f3f4f6; }
  `}

  @media (max-width: 768px) {
    flex: 1;
  }
`;O.div`
  background: white;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
`;O.div`
  background: #f9fafb;
  padding: 16px 20px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;O.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;O.span`
  font-size: 14px;
  color: #6b7280;
`;O.table`
  width: 100%;
  border-collapse: collapse;
`;O.thead`
  background: #f9fafb;
`;O.tbody``;O.tr`
  border-bottom: 1px solid #f3f4f6;

  &:hover {
    background: #f9fafb;
  }
`;O.th`
  padding: 12px 16px;
  text-align: left;
  font-size: 14px;
  font-weight: bold;
  color: #374151;
  border-bottom: 1px solid #e5e7eb;
`;O.td`
  padding: 12px 16px;
  font-size: 12px;
  color: #4b5563;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;O.span`
  padding: 4px 8px;
  border-radius: 10px;
  font-size: 10px;
  font-weight: 500;

  ${e=>{switch(e.$status){case"active":return`
          background: #dbeafe;
          color: #1d4ed8;
          border: 1px solid #bfdbfe;
        `;case"complete":return`
          background: #dcfce7;
          color: #059669;
          border: 1px solid #bbf7d0;
        `;default:return`
          background: #fef3c7;
          color: #d97706;
          border: 1px solid #fde68a;
        `}}}
`;O.button`
  padding: 4px 8px;
  background: #f9fafb;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  color: #374151;
  cursor: pointer;
  font-size: 10px;

  &:hover {
    background: #f3f4f6;
  }
`;O.button`
  padding: 4px;
  background: white;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 70px;
  height: 70px;

  &:hover {
    background: #f9fafb;
    border-color: #9ca3af;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;O.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: conic-gradient(
    from 0deg,
    #ffd700 0deg 90deg,
    #cc0000 90deg 180deg,
    #0066cc 180deg 270deg,
    #000000 270deg 360deg
  );
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  &::before {
    content: '👁';
    font-size: 20px;
    position: absolute;
    background: white;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;O.button`
  padding: 4px 8px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 4px;
  color: #dc2626;
  cursor: pointer;
  font-size: 10px;
  margin-left: 4px;

  &:hover {
    background: #fee2e2;
    border-color: #f87171;
  }

  &:active {
    background: #fecaca;
  }
`;O.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-top: 1px solid #e5e7eb;
  background: #f9fafb;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
  }
`;O.span`
  font-size: 14px;
  color: #6b7280;
`;O.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;O.button`
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  border: 1px solid #d1d5db;

  ${e=>e.$active?`
    background: #3b82f6;
    color: white;
    border-color: #3b82f6;
  `:`
    background: #f9fafb;
    color: #374151;
    &:hover { background: #f3f4f6; }
  `}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;O.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 16px;
  color: #6b7280;
`;O.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin-bottom: 20px;
`;O.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;

  @media (min-width: 769px) {
    display: none;
  }
`;O.div`
  font-size: 12px;
  margin-bottom: 8px;

  strong {
    color: #1f2937;
    font-weight: 500;
  }

  span {
    color: #6b7280;
  }
`;O.div`
  @media (max-width: 768px) {
    display: none;
  }
`;O.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;O.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;O.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;O.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #6b7280;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }
`;O.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;O.div`
  background: white;
  border-radius: 12px;
  padding: 20px 40px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    padding: 15px 20px;
    flex-direction: column;
    gap: 15px;
    align-items: stretch;
  }
`;O.button`
  padding: 8px 16px;
  background: #f9fafb;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  color: #374151;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background: #f3f4f6;
  }
`;O.h1`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
  flex: 1;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;O.button`
  padding: 8px 16px;
  background: #10b981;
  border: none;
  border-radius: 6px;
  color: white;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;

  &:hover {
    background: #059669;
  }
`;O.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
`;O.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 16px 0;
`;O.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
`;O.input`
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  background: white;
  color: #1f2937;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;O.select`
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  background: white;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;O.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`;O.button`
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;

  ${e=>e.variant==="primary"?`
    background: #3b82f6;
    color: white;
    border: 1px solid #3b82f6;
    &:hover { background: #2563eb; }
  `:`
    background: #f9fafb;
    color: #374151;
    border: 1px solid #d1d5db;
    &:hover { background: #f3f4f6; }
  `}

  @media (max-width: 768px) {
    flex: 1;
  }
`;O.div`
  background: white;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
`;O.div`
  background: #f9fafb;
  padding: 16px 20px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;O.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;O.span`
  font-size: 14px;
  color: #6b7280;
`;O.table`
  width: 100%;
  border-collapse: collapse;
`;O.thead`
  background: #f9fafb;
`;O.tbody``;O.tr`
  border-bottom: 1px solid #f3f4f6;

  &:hover {
    background: #f9fafb;
  }
`;O.th`
  padding: 12px 16px;
  text-align: left;
  font-size: 14px;
  font-weight: bold;
  color: #374151;
  border-bottom: 1px solid #e5e7eb;
`;O.td`
  padding: 12px 16px;
  font-size: 12px;
  color: #4b5563;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;O.span`
  padding: 4px 8px;
  border-radius: 10px;
  font-size: 10px;
  font-weight: 500;

  ${e=>e.actionType.includes("delete")?`
        background: #fecaca;
        color: #dc2626;
        border: 1px solid #f87171;
      `:e.actionType.includes("reset")?`
        background: #fef3c7;
        color: #d97706;
        border: 1px solid #fde68a;
      `:e.actionType.includes("view")||e.actionType.includes("health")?`
        background: #dbeafe;
        color: #1d4ed8;
        border: 1px solid #bfdbfe;
      `:e.actionType.includes("export")?`
        background: #dcfce7;
        color: #059669;
        border: 1px solid #bbf7d0;
      `:`
        background: #f3f4f6;
        color: #374151;
        border: 1px solid #d1d5db;
      `}
`;O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-top: 1px solid #e5e7eb;
  background: #f9fafb;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
  }
`;O.span`
  font-size: 14px;
  color: #6b7280;
`;O.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;O.button`
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  border: 1px solid #d1d5db;

  ${e=>e.active?`
    background: #3b82f6;
    color: white;
    border-color: #3b82f6;
  `:`
    background: #f9fafb;
    color: #374151;
    &:hover { background: #f3f4f6; }
  `}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;O.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 16px;
  color: #6b7280;
`;O.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin-bottom: 20px;
`;O.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;

  @media (min-width: 769px) {
    display: none;
  }
`;O.div`
  font-size: 12px;
  margin-bottom: 8px;

  strong {
    color: #1f2937;
    font-weight: 500;
  }

  span {
    color: #6b7280;
  }
`;O.div`
  @media (max-width: 768px) {
    display: none;
  }
`;O.div`
  max-width: 200px;
  font-size: 11px;
  color: #6b7280;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  &:hover {
    white-space: normal;
    overflow: visible;
    background: #f3f4f6;
    padding: 4px;
    border-radius: 4px;
  }
`;O.div`
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
`;O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;O.h2`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;O.button`
  padding: 8px 16px;
  border-radius: 6px;
  background: #f9fafb;
  color: #374151;
  border: 1px solid #d1d5db;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;

  &:hover {
    background: #f3f4f6;
  }
`;O.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
`;O.h3`
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`;O.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
`;O.div`
  background: #f9fafb;
  border-radius: 8px;
  padding: 16px;
  border: 1px solid #e5e7eb;
`;O.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;O.div`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
`;O.button`
  padding: 10px 20px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
  margin-right: 12px;

  ${e=>e.$variant==="danger"?`
    background: #ef4444;
    color: white;
    &:hover { background: #dc2626; }
  `:`
    background: #3b82f6;
    color: white;
    &:hover { background: #2563eb; }
  `}

  &:disabled {
    background: #d1d5db;
    cursor: not-allowed;
  }
`;O.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
`;O.th`
  text-align: left;
  padding: 12px;
  background: #f9fafb;
  border-bottom: 2px solid #e5e7eb;
  color: #6b7280;
  font-weight: 600;
`;O.td`
  padding: 12px;
  border-bottom: 1px solid #e5e7eb;
  color: #1f2937;
`;O.span`
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;

  ${e=>{switch(e.$variant){case"success":return"background: #d1fae5; color: #065f46;";case"warning":return"background: #fef3c7; color: #92400e;";case"error":return"background: #fee2e2; color: #991b1b;"}}}
`;O.div`
  text-align: center;
  padding: 40px;
  color: #6b7280;
`;O.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding-bottom: 60px;
`;O.div`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #1f2937;
  color: #e5e7eb;
  padding: 8px 16px;
  font-family: 'Courier New', monospace;
  font-size: 11px;
  border-top: 2px solid #374151;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;O.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;O.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${e=>{switch(e.$status){case"online":return"#10b981";case"offline":return"#ef4444";case"checking":return"#f59e0b"}}};
  box-shadow: 0 0 8px
    ${e=>{switch(e.$status){case"online":return"rgba(16, 185, 129, 0.6)";case"offline":return"rgba(239, 68, 68, 0.6)";case"checking":return"rgba(245, 158, 11, 0.6)"}}};
`;O.nav`
  background: white;
  border-bottom: 1px solid #e5e7eb;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;

  @media (max-width: 768px) {
    padding: 0 10px;
    flex-direction: column;
    height: auto;
    padding: 10px;
    gap: 10px;
  }
`;O.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;O.h1`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;O.span`
  background: #ef4444;
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
`;O.h1`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;O.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: space-between;
  }
`;O.button`
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;

  ${e=>{switch(e.$variant){case"primary":return`
          background: #3b82f6;
          color: white;
          &:hover { background: #2563eb; }
        `;case"danger":return`
          background: #ef4444;
          color: white;
          &:hover { background: #dc2626; }
        `;default:return`
          background: #f9fafb;
          color: #374151;
          border: 1px solid #d1d5db;
          &:hover { background: #f3f4f6; }
        `}}}

  @media (max-width: 768px) {
    padding: 6px 12px;
    font-size: 12px;
  }
`;O.button`
  position: relative;
  padding: 8px;
  border-radius: 6px;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  ${e=>{switch(e.$variant){case"primary":return`
          background: #3b82f6;
          color: white;
          &:hover { background: #2563eb; }
        `;case"danger":return`
          background: #ef4444;
          color: white;
          &:hover { background: #dc2626; }
        `;default:return`
          background: #f9fafb;
          color: #374151;
          border: 1px solid #d1d5db;
          &:hover { background: #f3f4f6; }
        `}}}

  &::after {
    content: attr(data-tooltip);
    position: absolute;
    bottom: -35px;
    left: 50%;
    transform: translateX(-50%);
    background: #1f2937;
    color: white;
    padding: 6px 12px;
    border-radius: 6px;
    font-size: 12px;
    white-space: nowrap;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s ease;
    z-index: 1000;
  }

  &:hover::after {
    opacity: 1;
  }

  @media (max-width: 768px) {
    padding: 6px;
  }
`;O.button`
  display: none;
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: #374151;

  @media (max-width: 768px) {
    display: block;
  }
`;O.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: ${e=>e.$isOpen?"flex":"none"};
  justify-content: flex-end;

  @media (min-width: 769px) {
    display: none;
  }
`;O.div`
  width: 280px;
  height: 100%;
  background: white;
  padding: 20px;
  box-shadow: -4px 0 12px rgba(0, 0, 0, 0.15);
  overflow-y: auto;
`;O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;O.h2`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;O.button`
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #6b7280;
`;O.button`
  width: 100%;
  padding: 12px 16px;
  text-align: left;
  background: ${e=>e.$active?"#f0f9ff":"transparent"};
  border: 1px solid ${e=>e.$active?"#bfdbfe":"transparent"};
  border-radius: 8px;
  color: ${e=>e.$active?"#1d4ed8":"#374151"};
  cursor: pointer;
  margin-bottom: 8px;
  font-size: 14px;
  transition: all 0.2s ease;

  &:hover {
    background: #f9fafb;
  }
`;O.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin: 20px;
`;O.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: ${e=>e.$isOpen?"flex":"none"};
  justify-content: center;
  align-items: center;
  z-index: 1001;
`;O.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 400px;
  width: 90%;
  margin: 20px;
`;O.h3`
  font-size: 18px;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 16px 0;
`;O.input`
  width: 100%;
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 16px;
  background: white;
  color: #1f2937;

  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;O.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;
`;const OZ=n0`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`,jZ=n0`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`,TZ=O.div`
  position: fixed;
  top: 20px;
  right: 20px;
  background: #10b981;
  color: white;
  padding: 12px 16px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  display: ${e=>e.$isVisible?"flex":"none"};
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 500;
  z-index: 1001;
  min-width: 200px;
  max-width: 400px;
  animation: ${e=>e.$isExiting?jZ:OZ} 0.3s ease-out;

  @media (max-width: 768px) {
    top: 16px;
    right: 16px;
    left: 16px;
    min-width: auto;
  }
`,CZ=O.span`
  font-size: 16px;
  color: white;
`,kZ=({message:e,isVisible:t,onClose:n,duration:r=1e3})=>{const[o,l]=b.useState(!1);return b.useEffect(()=>{if(t){l(!1);const u=setTimeout(()=>{l(!0),setTimeout(n,300)},r);return()=>clearTimeout(u)}},[t,r,n]),t?x.jsxs(TZ,{$isVisible:t,$isExiting:o,"data-testid":"toast-notification",children:[x.jsx(CZ,{children:"✓"}),e]}):null};function MZ(){const e=KF(),t=ZF(),[n,r]=zr.useState(!1);zr.useEffect(()=>{if(t.pendingCount>0||t.isSyncing)r(!0);else{const l=setTimeout(()=>r(!1),3e3);return()=>clearTimeout(l)}},[t.pendingCount,t.isSyncing]);const o=()=>{QF()};return e&&!n?null:x.jsxs("div",{className:"offline-indicator",children:[!e&&x.jsxs("div",{className:"network-status offline",children:[x.jsx("span",{className:"status-icon",children:"⚠️"}),x.jsx("span",{className:"status-text",children:"You are offline. Your practice data will be saved locally and synced when you're back online."})]}),n&&x.jsxs("div",{className:`sync-status ${t.isSyncing?"syncing":t.lastError?"error":"pending"}`,children:[t.isSyncing&&x.jsxs(x.Fragment,{children:[x.jsx("span",{className:"sync-icon spinning",children:"🔄"}),x.jsx("span",{className:"sync-text",children:"Syncing..."})]}),!t.isSyncing&&t.pendingCount>0&&x.jsxs(x.Fragment,{children:[x.jsx("span",{className:"sync-icon",children:"📤"}),x.jsxs("span",{className:"sync-text",children:[t.pendingCount," item",t.pendingCount!==1?"s":""," pending sync"]}),e&&x.jsx("button",{className:"retry-button",onClick:o,"aria-label":"Retry sync",children:"Retry"})]}),!t.isSyncing&&t.pendingCount===0&&t.lastSyncTime&&x.jsxs(x.Fragment,{children:[x.jsx("span",{className:"sync-icon",children:"✅"}),x.jsx("span",{className:"sync-text",children:"All data synced"})]}),t.lastError&&x.jsxs("span",{className:"sync-error",title:t.lastError,children:["Error: ",t.lastError]})]})]})}function HO(e){return e.url}function _Z(){const[e,t]=b.useState({isInitialized:!1,isLoading:!0,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});b.useEffect(()=>{let o=!0;const l=async f=>{if(Qa.isOnline)try{performance.mark("init-data-fetch-start");const[d,p]=await Promise.allSettled([Mr.getProfile(),Mr.getProfilePictureMetadata()]);if(performance.mark("init-data-fetch-end"),performance.measure("init-data-fetch","init-data-fetch-start","init-data-fetch-end"),!o)return;if(d.status==="rejected"){const w=d.reason;if(w instanceof Error&&(w.message.includes("401")||w.message.includes("Unauthorized")||w.message.includes("Invalid session token")||w.message.toLowerCase().includes("invalid token"))){b_(),o&&t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});return}}const h=d.status==="fulfilled"&&d.value?{...d.value,createdAt:d.value.createdAt||Date.now(),updatedAt:d.value.updatedAt||Date.now()}:null,g=p.status==="fulfilled"&&p.value?p.value:null,y=g?HO(g):null;if(!o)return;t({isInitialized:!0,isLoading:!1,profile:h,profilePictureUrl:y,profilePictureMetadata:g,sessionToken:f}),performance.mark("app-init-complete"),performance.measure("app-init-total","app-init-start","app-init-complete"),y&&f&&rv(y,f).catch(w=>{})}catch{if(!o)return;t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:f})}};return(async()=>{performance.mark("app-init-start"),performance.mark("token-fetch-start");const f=await Wa();performance.mark("token-fetch-end"),performance.measure("token-fetch","token-fetch-start","token-fetch-end"),o&&(t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:f}),Qa.isOnline&&(f?l(f).catch(d=>{}):Mr.getProfile().then(async()=>{const d=await Wa();d&&o&&await l(d)}).catch(d=>{})))})(),()=>{o=!1}},[]);const n=b.useCallback(async()=>{try{const o=await Mr.getProfile();if(o){const l={...o,createdAt:o.createdAt||Date.now(),updatedAt:o.updatedAt||Date.now()};t(u=>({...u,profile:l}))}else t(l=>({...l,profile:null}))}catch{t(l=>({...l,profile:null}))}},[]),r=b.useCallback(async()=>{try{const o=await Mr.getProfilePictureMetadata();if(o){const l=HO(o);t(f=>({...f,profilePictureUrl:l,profilePictureMetadata:o}));const u=await Wa();u&&rv(l,u).catch(f=>{})}else t(l=>({...l,profilePictureUrl:null,profilePictureMetadata:null}))}catch{t(l=>({...l,profilePictureUrl:null,profilePictureMetadata:null}))}},[]);return{...e,refreshProfile:n,refreshProfilePicture:r}}function PZ({children:e}){const t=_Z();return x.jsx(hj.Provider,{value:t,children:e})}const tr={innerBull:.635,outerBull:1.59,trebleInner:9.9,trebleOuter:10.7,doubleInner:16.2,doubleOuter:17,radius:22.55},DZ=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],YO=25,kr={black:"#1f1f1f",cream:"#f3e6c4",red:"#d62828",green:"#1b7a3a",surround:"#111111",wire:"#9ca3af"},zZ=tr.radius;function As(e,t){const n=t*Math.PI/180;return`${(e*Math.sin(n)).toFixed(4)} ${(-e*Math.cos(n)).toFixed(4)}`}function RZ(e,t,n,r){return`M${As(e,n)} L${As(t,n)} A${t} ${t} 0 0 1 ${As(t,r)} L${As(e,r)} A${e} ${e} 0 0 0 ${As(e,n)} Z`}function KO(e){const t=tr.doubleOuter+2.7,n=e*Math.PI/180;return{x:t*Math.sin(n),y:-t*Math.cos(n)}}const NZ=[{r0:tr.outerBull,r1:tr.trebleInner,scoring:!1,name:"s"},{r0:tr.trebleInner,r1:tr.trebleOuter,scoring:!0,name:"t"},{r0:tr.trebleOuter,r1:tr.doubleInner,scoring:!1,name:"s"},{r0:tr.doubleInner,r1:tr.doubleOuter,scoring:!0,name:"d"}];zr.memo(function(){return x.jsxs("g",{children:[x.jsx("circle",{r:zZ,fill:kr.surround}),DZ.map((t,n)=>{const r=n*18-9,o=n*18+9,l=n%2===0;return x.jsxs("g",{children:[NZ.map(({r0:u,r1:f,scoring:d,name:p})=>x.jsx("path",{d:RZ(u,f,r,o),fill:d?l?kr.red:kr.green:l?kr.black:kr.cream,stroke:kr.wire,strokeWidth:.05},`${p}${u}`)),x.jsx("text",{x:KO(n*18).x,y:KO(n*18).y,fill:"#f9fafb",fontSize:2.6,fontWeight:700,textAnchor:"middle",dominantBaseline:"central",style:{userSelect:"none",pointerEvents:"none"},children:t})]},t)}),x.jsx("circle",{r:tr.outerBull,fill:kr.green,stroke:kr.wire,strokeWidth:.05}),x.jsx("circle",{r:tr.innerBull,fill:kr.red,stroke:kr.wire,strokeWidth:.05})]})});[...[20,19,18,17,16,15,14,13,12,11,10].map(e=>({segment:e,multiplier:3})),...Array.from({length:20},(e,t)=>({segment:20-t,multiplier:1})),...[9,8,7,6,5,4,3,2,1].map(e=>({segment:e,multiplier:3}))];const $Z=O.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  table-layout: fixed;
  font-size: var(--cs-font, 14px);
  color: #1f2937;

  th,
  td {
    padding: 0 4px;
    height: var(--cs-row, 21px);
    text-align: center;
    line-height: 1;
  }

  thead th {
    height: var(--cs-head, 24px);
    font-size: calc(var(--cs-font, 14px) - 1px);
    font-weight: 700;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    border-radius: 6px 6px 0 0;
  }

  thead th:first-child {
    width: 3.2em;
  }

  th[scope='row'] {
    text-align: left;
    font-weight: 700;
    color: #374151;
  }

  tbody tr + tr > * {
    border-top: 1px solid #f3f4f6;
  }

  tbody tr[data-dead='true'] {
    opacity: 0.4;
  }

  tbody tr[data-dead='true'] th {
    text-decoration: line-through;
  }

  tfoot > tr:first-child > * {
    border-top: 2px solid #e5e7eb;
  }

  tfoot td {
    font-weight: 800;
    font-size: calc(var(--cs-font, 14px) + 1px);
  }

  tfoot tr.minor td,
  tfoot tr.minor th {
    font-size: calc(var(--cs-font, 14px) - 1px);
    font-weight: 600;
    color: #4b5563;
  }
`;O($Z)`
  th,
  td {
    padding: 0 1px;
  }

  thead th:first-child {
    width: 22%;
  }

  thead th {
    border-radius: 0;
    font-size: calc(var(--cs-font, 14px) - 2px);
    text-overflow: clip;
  }

  tbody th[scope='row'] {
    padding: 0 4px;
  }

  tbody th[scope='row'] {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    border-radius: 6px 0 0 6px;
  }

  tbody tr + tr > * {
    border-top: 1px solid #f3f4f6;
  }

  [data-dead='true'] {
    opacity: 0.4;
  }

  thead th[data-dead='true'] {
    text-decoration: line-through;
  }

  td.points {
    font-weight: 800;
    font-size: calc(var(--cs-font, 14px) + 1px);
    border-left: 2px solid #e5e7eb;
  }
`;O.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`;O.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  width: min(420px, 100%);
  display: flex;
  flex-direction: column;
  gap: 12px;
`;O.h2`
  margin: 0;
  font-size: 16px;
  color: #1f2937;
`;O.div`
  display: flex;
  gap: 6px;
`;O.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
`;O.button`
  flex: 1;
  padding: 10px 0;
  font-size: 15px;
  font-weight: 600;
  border-radius: 8px;
  border: 1px solid ${e=>e.$active?"#14532d":"#d1d5db"};
  background: ${e=>e.$active?"#14532d":"#f9fafb"};
  color: ${e=>e.$active?"#ffffff":"#1f2937"};
  cursor: pointer;
`;O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`;O.div`
  font-size: 22px;
  font-weight: 800;
  color: #14532d;
`;O.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`;O.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  width: min(460px, 100%);
  max-height: 90vh;
  overflow: auto;
`;O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;O.h2`
  margin: 0;
  font-size: 18px;
  color: #14532d;
`;O.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`;O.div`
  display: flex;
  gap: 16px;
  font-size: 13px;

  a {
    color: #6b7280;
  }
`;const dn="#14532d";r0`
  #root {
    width: 100%;
  }
`;O.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 10px 8px 80px;
  min-height: 100vh;
  background: #f8f9fa;
`;const RM=O.div`
  width: 100%;
  max-width: 820px;
  padding: 10px 14px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
`,LZ=O.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
`;O.h1`
  margin: 0;
  font-size: 20px;
  color: ${dn};
`;const BZ=O.div`
  font-size: 13px;
  color: #6b7280;
`,UZ=O.button`
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid
    ${e=>e.$variant==="primary"?dn:e.$variant==="danger"?"#dc2626":"#d1d5db"};
  background: ${e=>e.$variant==="primary"?dn:e.$variant==="danger"?"#ef4444":"#ffffff"};
  color: ${e=>e.$variant?"#ffffff":"#1f2937"};

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;O.span`
  min-width: 44px;
  text-align: center;
  padding: 4px 6px;
  border-radius: 6px;
  font-weight: 600;
  background: ${e=>e.$empty?"#f3f4f6":"#dcfce7"};
  color: ${e=>e.$empty?"#9ca3af":dn};
`;O.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 8px;
`;O.div`
  background: #f9fafb;
  border-radius: 12px;
  padding: 14px;
  width: min(640px, 100%);
  max-height: 94vh;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;O.h2`
  margin: 0;
  font-size: 18px;
  color: ${dn};
`;O.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`;O.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;

  select {
    padding: 6px 8px;
    border-radius: 6px;
    border: 1px solid #d1d5db;
    font-size: 14px;
    background: #ffffff;
  }
`;O.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px;
`;O.div`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 8px 10px;

  .value {
    font-size: 22px;
    font-weight: 800;
    color: #111827;
  }

  .label {
    font-size: 12px;
    color: #6b7280;
  }
`;O.div`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 10px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
`;O.p`
  margin: 0;
  font-size: 12px;
  color: #6b7280;
`;O.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;

  li {
    display: flex;
    gap: 8px;
    align-items: baseline;
    flex-wrap: wrap;
    padding: 6px 10px;
    font-size: 14px;
  }

  li + li {
    border-top: 1px solid #f3f4f6;
  }

  .date {
    color: #6b7280;
    font-size: 12px;
    min-width: 84px;
  }

  .game {
    font-weight: 700;
    color: #1f2937;
  }

  .result {
    color: #374151;
  }
`;O.h3`
  margin: 0;
  font-size: 15px;
  color: ${dn};
`;O.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 12px;
`;O.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 14px 16px;
  width: min(460px, 100%);
  max-height: calc(100dvh - 24px);
  overflow: auto;
`;O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;O.h2`
  margin: 0;
  font-size: 18px;
  color: ${dn};
`;O.button`
  border: none;
  background: none;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  color: #6b7280;
`;O.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin: 12px 0;

  @media (max-width: 360px) {
    grid-template-columns: 1fr;
  }
`;O.button`
  text-align: left;
  padding: 10px 12px;
  border-radius: 10px;
  border: 2px solid ${e=>e.$active?dn:"#e5e7eb"};
  background: ${e=>e.$active?"#f0fdf4":"#ffffff"};
  cursor: pointer;

  strong {
    display: block;
    font-size: 16px;
    color: #1f2937;
  }

  span {
    font-size: 12px;
    color: #6b7280;
  }
`;O.label`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  margin: 4px 0 12px;
`;O.p`
  margin: 0 0 10px;
  font-size: 13px;
  line-height: 1.4;
  color: #374151;
  background: #f9fafb;
  border-radius: 8px;
  padding: 8px 10px;
`;O.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 12px;
`;O.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #374151;
`;O.button`
  width: 38px;
  height: 36px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid ${e=>e.$active?dn:"#d1d5db"};
  background: ${e=>e.$active?dn:"#ffffff"};
  color: ${e=>e.$active?"#ffffff":"#1f2937"};
`;O.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;

  input {
    width: 100%;
    box-sizing: border-box;
    padding: 8px 10px;
    border-radius: 8px;
    border: 1px solid #d1d5db;
    font-size: 15px;
  }
`;O.p`
  margin: 0 0 10px;
  font-size: 13px;
  color: #92400e;
`;O.div`
  font-size: 32px;
  font-weight: 800;
  min-width: 90px;
  color: ${dn};

  @media ${vt} {
    font-size: 24px;
    min-width: 50px;
  }
`;O.div`
  display: flex;
  gap: 6px;
  align-items: center;
  font-size: 15px;
  color: #374151;
`;O.div`
  font-size: 44px;
  font-weight: 800;
  line-height: 1;
  color: #111827;

  @media ${vt} {
    font-size: 30px;
  }
`;O.div`
  font-size: 15px;
  font-weight: 600;
  color: ${dn};
`;O.span`
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
  background: ${e=>e.$tone==="bust"?"#dc2626":dn};
`;O.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
`;const GO="(100vw - 2 * var(--darts-pad-x))",IZ=`max(min(240px, ${GO} * 0.5), ${GO} * 0.42, min(100vw - 100dvh - 20px, 520px))`,qZ="clamp(200px, 30vw, 280px)";r0`
  @media ${vt} {
    :root {
      --darts-pad-x: 16px;
      --darts-side: ${e=>e.$cricket?qZ:IZ};
      --local-note-left: auto;
      --local-note-right: var(--darts-pad-x);
      --local-note-transform: none;
      --local-note-width: var(--darts-side);
      --local-note-max-width: none;
    }
  }

  @media ${vt} and (max-width: 768px) {
    :root {
      --darts-pad-x: 8px;
    }
  }
`;O.div`
  ${CM}
  --pad-y: 12px;
  --pad-bottom: max(var(--pad-y), var(${el}, 0px));
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: var(--pad-y) 16px var(--pad-bottom);
  background: #f8f9fa;

  @media (max-width: 768px) {
    --pad-y: 8px;
    padding: var(--pad-y) 8px var(--pad-bottom);
    gap: 8px;
  }

  ${sW}

  @media ${vt} {
    --pad-bottom: var(--pad-y);
    gap: 6px 8px;
    grid-template-columns: minmax(0, 1fr) var(--darts-side);
  }
`;const pl="(min-width: 769px) and (min-height: 501px)";O.div`
  grid-area: header;
  flex: none;
  width: 100%;
  max-width: 820px;
  display: flex;
  flex-direction: column;
  gap: inherit;

  @media ${pl} {
    margin-top: auto;
  }

  /* Side column: compact cards, so they and the buttons fit beside the
     board (and above the note) on the shortest phones */
  @media ${vt} {
    gap: 6px;

    > * {
      padding: 6px 10px;
    }

    h1 {
      font-size: 17px;
    }

    [data-testid='visit-slot'] {
      min-width: 34px;
      padding: 3px 4px;
    }

    [data-testid='visit-total'] {
      white-space: nowrap;
    }
  }
`;O(BZ)`
  @media ${vt}, (max-height: 600px) {
    display: none;
  }
`;O(LZ)`
  /* Side column: one line, so the buttons never drop to a line of their own
     (40px more on the shortest phones). The visit line wraps instead, and
     a game name too long for the column shrinks to an ellipsis. */
  @media ${vt} {
    flex-wrap: nowrap;
    gap: 6px;
  }
`;O.div`
  min-width: 0;

  .nowrap {
    white-space: nowrap;
  }
`;O.div`
  ${uW}
  width: 100%;

  @media ${pl} {
    max-height: calc(100vw - 32px);
  }

  /* One screen tall, less the screen's padding (the note is under the side
     column, not the board) */
  @media ${vt} {
    height: calc(100dvh - 2 * var(--pad-y));
  }
`;O.div`
  grid-area: controls;
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;

  @media ${pl} {
    margin-bottom: auto;
  }

  /* Phones: the four buttons on one row (the narrowest with short labels) */
  @media (max-width: 480px) {
    button {
      padding: 10px 12px;
      font-size: 14px;
    }
  }

  .short {
    display: none;
  }

  @media (max-width: 360px) {
    > div {
      gap: 6px;
    }

    .long {
      display: none;
    }

    .short {
      display: inline;
    }
  }

  /* Side column: smaller buttons, and clear of the local data note under
     the column (the screen's padding is part of its room) */
  @media ${vt} {
    margin-bottom: max(0px, var(${el}, 0px) - var(--pad-y));

    button {
      padding: 9px 10px;
      font-size: 14px;
    }
  }
`;O.div`
  color: #b91c1c;
  font-size: 13px;
`;O.ol`
  --photo-h: 140px;
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;

  @media ${vt} {
    --photo-h: 120px;
  }

  @media (max-width: 480px) {
    --photo-h: 150px;
  }
`;O.li`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 6px 0;
  border-bottom: 1px solid #f3f4f6;
`;O(Zv)`
  margin-left: 6px;

  @media (max-width: 480px) {
    flex-basis: 100%;
    margin-left: 0;
  }
`;const NM=`(max-width: 480px), ${vt}`;O.span`
  @media ${NM} {
    display: none;
  }
`;O(UZ)`
  @media ${NM} {
    padding: 10px 12px;
  }

  @media ${vt} {
    padding: 6px 10px;
  }
`;O.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 0 0 2px -8px;
  padding: 2px 8px;
  border: 1px solid #bbf7d0;
  border-radius: 8px;
  background: #f0fdf4;
  cursor: pointer;
  font: inherit;
  color: inherit;

  &:hover {
    border-color: ${dn};
  }

  .chevron {
    font-size: 14px;
    color: ${dn};
  }

  .name {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @media ${vt} {
    max-width: calc(100% + 6px);
    gap: 4px;
    margin-left: -6px;
    padding: 2px 6px;
  }
`;O.div`
  font-size: 20px;
  font-weight: 800;
  line-height: 1.2;

  @media ${vt} {
    font-size: 17px;
  }
`;O.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;O.button`
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid #d1d5db;
  background: #ffffff;
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  cursor: pointer;
  white-space: nowrap;
`;O.div`
  font-size: 15px;
  font-weight: 600;
  line-height: 1.6;
  color: #374151;
  opacity: 0.65;

  @media ${vt} {
    font-size: 14px;
  }
`;O(RM)`
  @media ${vt} {
    [data-testid='aim-button'] {
      padding: 4px 8px;
      font-size: 13px;
    }
  }
`;const HZ="calc(52px + var(--score-cols) * 64px)",YZ="calc(60px + var(--score-cols) * 48px)",KZ="calc(68px + var(--score-cols) * 84px)",GZ="calc(84px + var(--score-cols) * 104px)",XZ="(orientation: landscape) and (min-height: 700px)",VZ="(orientation: landscape) and (min-height: 950px)",FZ=`${pl} and (orientation: portrait)`,$M="(orientation: portrait) and (max-width: 768px)";O.div`
  grid-area: target;
  --score-width: ${HZ};
  width: 100%;
  min-width: 0;
  flex: 1 1 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;

  @media ${$M} {
    --cs-row: 24px;
  }

  /* Desktop windows taller than wide: grouped with the cards and buttons */
  @media ${pl} and (orientation: portrait) {
    flex: 0 1 auto;
  }

  @media (orientation: landscape) {
    flex: 1 1 0;
    min-height: 240px;
    flex-direction: row;
    gap: 12px;
    container-type: size;
  }

  @media ${XZ}, ${FZ} {
    --score-width: ${KZ};
    --cs-row: 30px;
    --cs-head: 34px;
    --cs-font: 17px;
    --cs-mark: 24px;
    gap: 20px;
  }

  @media ${VZ} {
    --score-width: ${GZ};
    --cs-row: 40px;
    --cs-head: 44px;
    --cs-font: 21px;
    --cs-mark: 30px;
    gap: 28px;
  }

  /* Side column layout: one screen tall (less the screen's padding; the
     local data note is under the side column), in view if the column
     scrolls; narrow player columns */
  @media ${vt} {
    --score-width: ${YZ};
    --cs-font: 13px;
    align-self: start;
    position: sticky;
    top: 0;
    height: calc(100dvh - 2 * var(--pad-y));
    min-height: 0;
  }
`;O.div`
  position: relative;
  width: 100%;
  min-width: 0;
  /* Below the scoreboard: the rest of the height, never less than this
     (then the screen scrolls) */
  flex: 1 1 0;
  min-height: min(240px, 40dvh);
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  overflow: hidden;

  /* Desktop windows taller than wide: as wide as the screen */
  @media ${pl} and (orientation: portrait) {
    flex: 0 1 auto;
    aspect-ratio: 1;
  }

  @media (orientation: landscape) {
    order: -1;
    flex: none;
    min-height: 0;
    aspect-ratio: auto;
    width: min(100cqh, 100cqw - var(--score-width) - 12px);
    height: min(100cqh, 100cqw - var(--score-width) - 12px);
  }
`;O(RM)`
  flex: none;
  width: 100%;
  max-width: 480px;
  padding: 6px 8px;

  @media ${$M} {
    max-width: 560px;
  }

  @media (orientation: landscape) {
    width: var(--score-width);
    max-width: none;
  }
`;const WZ=n0`
  0% { opacity: 0; }
  12% { opacity: 1; }
  70% { opacity: 1; }
  100% { opacity: 0; }
`;O.div`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  padding: 10px 22px;
  border-radius: 999px;
  color: #ffffff;
  font-size: 24px;
  font-weight: 800;
  white-space: nowrap;
  pointer-events: none;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.35);
  animation: ${WZ} 1.8s ease forwards;
`;const XO=r0`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: #f8f9fa;
    color: #1f2937;
    line-height: 1.5;
  }

  html {
    height: 100%;
  }

  #root {
    min-height: 100vh;
  }
`,ZZ=O.div`
  min-height: 100vh;
  background: #f8f9fa;
`;function QZ(){const{isInitialized:e,isLoading:t}=p0(),n=Vw.targetSize,r=Vw.endType,[o,l]=b.useState({message:"",isVisible:!1});b.useEffect(()=>{const f=d=>{l({message:d.detail.message,isVisible:!0})};return window.addEventListener("profileSaveSuccess",f),()=>window.removeEventListener("profileSaveSuccess",f)},[]);const u=()=>{l(f=>({...f,isVisible:!1}))};return!e||t?x.jsxs(x.Fragment,{children:[x.jsx(XO,{}),x.jsx(Qv,{title:"Loading AIrcherlog...",showSpinner:!0})]}):x.jsxs(ZZ,{children:[x.jsx(XO,{}),x.jsx(MZ,{}),x.jsx(hW,{}),x.jsxs(vP,{children:[x.jsx(tv,{path:"/",element:x.jsx(AZ,{targetSize:n,endType:r})}),x.jsx(tv,{path:"*",element:x.jsx(mP,{to:"/",replace:!0})})]}),x.jsx(kZ,{message:o.message,isVisible:o.isVisible,onClose:u,duration:1e3})]})}function JZ(){return x.jsx(PZ,{children:x.jsx(QZ,{})})}const e0="/archery/";Wa().catch(e=>{});xz();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register(`${e0}sw.js`,{scope:e0}).then(e=>{}).catch(e=>{})});j_.createRoot(document.getElementById("root")).render(x.jsx(b.StrictMode,{children:x.jsx(UP,{basename:e0.replace(/\/$/,"")||void 0,children:x.jsx(JZ,{})})}));export{aQ as i};

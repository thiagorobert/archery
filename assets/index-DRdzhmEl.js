var j4=Object.defineProperty;var T4=(e,t,n)=>t in e?j4(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var yn=(e,t,n)=>T4(e,typeof t!="symbol"?t+"":t,n);import{r as b,d as O,R as Pr,a as C4,m as DO,f as k4}from"./styled-components-BGXhcDSk.js";import{r as Xf,a as zO,g as ti}from"./react-vendor-9sitkZcQ.js";import{T as Ho,a as Es,t as Xg,D as Vg,b as RO,V as Vf,p as Cr,g as Fa,S as Fv,B as M4,c as _4,l as NO,r as P4,d as D4,e as z4,s as on,F as R4,f as Va,I as Wv,h as Vh,i as N4,j as is,k as Pw,m as $4,n as L4,o as pc,q as Dw,u as hc,v as cr,w as jr,x as zw,y as mc,z as gc,A as B4,C as Rw,E as Fh,G as U4,H as Wh,J as Nw,K as $w,L as I4,M as q4,N as H4,O as Y4,R as K4,P as G4,Q as X4,U as V4,W as F4,_ as W4,X as Z4,Y as Lw}from"./utils-C3IPHK8D.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();var Zh={exports:{}},os={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bw;function Q4(){if(Bw)return os;Bw=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(r,o,l){var u=null;if(l!==void 0&&(u=""+l),o.key!==void 0&&(u=""+o.key),"key"in o){l={};for(var f in o)f!=="key"&&(l[f]=o[f])}else l=o;return o=l.ref,{$$typeof:e,type:r,key:u,ref:o!==void 0?o:null,props:l}}return os.Fragment=t,os.jsx=n,os.jsxs=n,os}var Uw;function J4(){return Uw||(Uw=1,Zh.exports=Q4()),Zh.exports}var w=J4(),Qh={exports:{}},ls={},Jh={exports:{}},em={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iw;function e_(){return Iw||(Iw=1,(function(e){function t($,G){var ie=$.length;$.push(G);e:for(;0<ie;){var ce=ie-1>>>1,Se=$[ce];if(0<o(Se,G))$[ce]=G,$[ie]=Se,ie=ce;else break e}}function n($){return $.length===0?null:$[0]}function r($){if($.length===0)return null;var G=$[0],ie=$.pop();if(ie!==G){$[0]=ie;e:for(var ce=0,Se=$.length,Ue=Se>>>1;ce<Ue;){var we=2*(ce+1)-1,Me=$[we],Le=we+1,Ie=$[Le];if(0>o(Me,ie))Le<Se&&0>o(Ie,Me)?($[ce]=Ie,$[Le]=ie,ce=Le):($[ce]=Me,$[we]=ie,ce=we);else if(Le<Se&&0>o(Ie,ie))$[ce]=Ie,$[Le]=ie,ce=Le;else break e}}return G}function o($,G){var ie=$.sortIndex-G.sortIndex;return ie!==0?ie:$.id-G.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var l=performance;e.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();e.unstable_now=function(){return u.now()-f}}var d=[],p=[],h=1,g=null,y=3,x=!1,A=!1,S=!1,E=!1,T=typeof setTimeout=="function"?setTimeout:null,k=typeof clearTimeout=="function"?clearTimeout:null,M=typeof setImmediate<"u"?setImmediate:null;function P($){for(var G=n(p);G!==null;){if(G.callback===null)r(p);else if(G.startTime<=$)r(p),G.sortIndex=G.expirationTime,t(d,G);else break;G=n(p)}}function _($){if(S=!1,P($),!A)if(n(d)!==null)A=!0,R||(R=!0,V());else{var G=n(p);G!==null&&ge(_,G.startTime-$)}}var R=!1,N=-1,H=5,te=-1;function re(){return E?!0:!(e.unstable_now()-te<H)}function K(){if(E=!1,R){var $=e.unstable_now();te=$;var G=!0;try{e:{A=!1,S&&(S=!1,k(N),N=-1),x=!0;var ie=y;try{t:{for(P($),g=n(d);g!==null&&!(g.expirationTime>$&&re());){var ce=g.callback;if(typeof ce=="function"){g.callback=null,y=g.priorityLevel;var Se=ce(g.expirationTime<=$);if($=e.unstable_now(),typeof Se=="function"){g.callback=Se,P($),G=!0;break t}g===n(d)&&r(d),P($)}else r(d);g=n(d)}if(g!==null)G=!0;else{var Ue=n(p);Ue!==null&&ge(_,Ue.startTime-$),G=!1}}break e}finally{g=null,y=ie,x=!1}G=void 0}}finally{G?V():R=!1}}}var V;if(typeof M=="function")V=function(){M(K)};else if(typeof MessageChannel<"u"){var ue=new MessageChannel,fe=ue.port2;ue.port1.onmessage=K,V=function(){fe.postMessage(null)}}else V=function(){T(K,0)};function ge($,G){N=T(function(){$(e.unstable_now())},G)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function($){$.callback=null},e.unstable_forceFrameRate=function($){0>$||125<$||(H=0<$?Math.floor(1e3/$):5)},e.unstable_getCurrentPriorityLevel=function(){return y},e.unstable_next=function($){switch(y){case 1:case 2:case 3:var G=3;break;default:G=y}var ie=y;y=G;try{return $()}finally{y=ie}},e.unstable_requestPaint=function(){E=!0},e.unstable_runWithPriority=function($,G){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var ie=y;y=$;try{return G()}finally{y=ie}},e.unstable_scheduleCallback=function($,G,ie){var ce=e.unstable_now();switch(typeof ie=="object"&&ie!==null?(ie=ie.delay,ie=typeof ie=="number"&&0<ie?ce+ie:ce):ie=ce,$){case 1:var Se=-1;break;case 2:Se=250;break;case 5:Se=1073741823;break;case 4:Se=1e4;break;default:Se=5e3}return Se=ie+Se,$={id:h++,callback:G,priorityLevel:$,startTime:ie,expirationTime:Se,sortIndex:-1},ie>ce?($.sortIndex=ie,t(p,$),n(d)===null&&$===n(p)&&(S?(k(N),N=-1):S=!0,ge(_,ie-ce))):($.sortIndex=Se,t(d,$),A||x||(A=!0,R||(R=!0,V()))),$},e.unstable_shouldYield=re,e.unstable_wrapCallback=function($){var G=y;return function(){var ie=y;y=G;try{return $.apply(this,arguments)}finally{y=ie}}}})(em)),em}var qw;function t_(){return qw||(qw=1,Jh.exports=e_()),Jh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hw;function n_(){if(Hw)return ls;Hw=1;var e=t_(),t=Xf(),n=zO();function r(a){var i="https://react.dev/errors/"+a;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var s=2;s<arguments.length;s++)i+="&args[]="+encodeURIComponent(arguments[s])}return"Minified React error #"+a+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(a){return!(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)}function l(a){var i=a,s=a;if(a.alternate)for(;i.return;)i=i.return;else{a=i;do i=a,(i.flags&4098)!==0&&(s=i.return),a=i.return;while(a)}return i.tag===3?s:null}function u(a){if(a.tag===13){var i=a.memoizedState;if(i===null&&(a=a.alternate,a!==null&&(i=a.memoizedState)),i!==null)return i.dehydrated}return null}function f(a){if(l(a)!==a)throw Error(r(188))}function d(a){var i=a.alternate;if(!i){if(i=l(a),i===null)throw Error(r(188));return i!==a?null:a}for(var s=a,c=i;;){var m=s.return;if(m===null)break;var v=m.alternate;if(v===null){if(c=m.return,c!==null){s=c;continue}break}if(m.child===v.child){for(v=m.child;v;){if(v===s)return f(m),a;if(v===c)return f(m),i;v=v.sibling}throw Error(r(188))}if(s.return!==c.return)s=m,c=v;else{for(var j=!1,C=m.child;C;){if(C===s){j=!0,s=m,c=v;break}if(C===c){j=!0,c=m,s=v;break}C=C.sibling}if(!j){for(C=v.child;C;){if(C===s){j=!0,s=v,c=m;break}if(C===c){j=!0,c=v,s=m;break}C=C.sibling}if(!j)throw Error(r(189))}}if(s.alternate!==c)throw Error(r(190))}if(s.tag!==3)throw Error(r(188));return s.stateNode.current===s?a:i}function p(a){var i=a.tag;if(i===5||i===26||i===27||i===6)return a;for(a=a.child;a!==null;){if(i=p(a),i!==null)return i;a=a.sibling}return null}var h=Object.assign,g=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),x=Symbol.for("react.portal"),A=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),E=Symbol.for("react.profiler"),T=Symbol.for("react.provider"),k=Symbol.for("react.consumer"),M=Symbol.for("react.context"),P=Symbol.for("react.forward_ref"),_=Symbol.for("react.suspense"),R=Symbol.for("react.suspense_list"),N=Symbol.for("react.memo"),H=Symbol.for("react.lazy"),te=Symbol.for("react.activity"),re=Symbol.for("react.memo_cache_sentinel"),K=Symbol.iterator;function V(a){return a===null||typeof a!="object"?null:(a=K&&a[K]||a["@@iterator"],typeof a=="function"?a:null)}var ue=Symbol.for("react.client.reference");function fe(a){if(a==null)return null;if(typeof a=="function")return a.$$typeof===ue?null:a.displayName||a.name||null;if(typeof a=="string")return a;switch(a){case A:return"Fragment";case E:return"Profiler";case S:return"StrictMode";case _:return"Suspense";case R:return"SuspenseList";case te:return"Activity"}if(typeof a=="object")switch(a.$$typeof){case x:return"Portal";case M:return(a.displayName||"Context")+".Provider";case k:return(a._context.displayName||"Context")+".Consumer";case P:var i=a.render;return a=a.displayName,a||(a=i.displayName||i.name||"",a=a!==""?"ForwardRef("+a+")":"ForwardRef"),a;case N:return i=a.displayName||null,i!==null?i:fe(a.type)||"Memo";case H:i=a._payload,a=a._init;try{return fe(a(i))}catch{}}return null}var ge=Array.isArray,$=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ie={pending:!1,data:null,method:null,action:null},ce=[],Se=-1;function Ue(a){return{current:a}}function we(a){0>Se||(a.current=ce[Se],ce[Se]=null,Se--)}function Me(a,i){Se++,ce[Se]=a.current,a.current=i}var Le=Ue(null),Ie=Ue(null),At=Ue(null),Bn=Ue(null);function Un(a,i){switch(Me(At,i),Me(Ie,a),Me(Le,null),i.nodeType){case 9:case 11:a=(a=i.documentElement)&&(a=a.namespaceURI)?ow(a):0;break;default:if(a=i.tagName,i=i.namespaceURI)i=ow(i),a=lw(i,a);else switch(a){case"svg":a=1;break;case"math":a=2;break;default:a=0}}we(Le),Me(Le,a)}function ee(){we(Le),we(Ie),we(At)}function Ce(a){a.memoizedState!==null&&Me(Bn,a);var i=Le.current,s=lw(i,a.type);i!==s&&(Me(Ie,a),Me(Le,s))}function _e(a){Ie.current===a&&(we(Le),we(Ie)),Bn.current===a&&(we(Bn),es._currentValue=ie)}var ae=Object.prototype.hasOwnProperty,lt=e.unstable_scheduleCallback,ze=e.unstable_cancelCallback,vt=e.unstable_shouldYield,xt=e.unstable_requestPaint,mt=e.unstable_now,X=e.unstable_getCurrentPriorityLevel,ne=e.unstable_ImmediatePriority,F=e.unstable_UserBlockingPriority,le=e.unstable_NormalPriority,W=e.unstable_LowPriority,oe=e.unstable_IdlePriority,se=e.log,je=e.unstable_setDisableYieldValue,de=null,xe=null;function me(a){if(typeof se=="function"&&je(a),xe&&typeof xe.setStrictMode=="function")try{xe.setStrictMode(de,a)}catch{}}var ke=Math.clz32?Math.clz32:Ae,$e=Math.log,nt=Math.LN2;function Ae(a){return a>>>=0,a===0?32:31-($e(a)/nt|0)|0}var Ge=256,We=4194304;function Zt(a){var i=a&42;if(i!==0)return i;switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return a&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return a}}function or(a,i,s){var c=a.pendingLanes;if(c===0)return 0;var m=0,v=a.suspendedLanes,j=a.pingedLanes;a=a.warmLanes;var C=c&134217727;return C!==0?(c=C&~v,c!==0?m=Zt(c):(j&=C,j!==0?m=Zt(j):s||(s=C&~a,s!==0&&(m=Zt(s))))):(C=c&~v,C!==0?m=Zt(C):j!==0?m=Zt(j):s||(s=c&~a,s!==0&&(m=Zt(s)))),m===0?0:i!==0&&i!==m&&(i&v)===0&&(v=m&-m,s=i&-i,v>=s||v===32&&(s&4194048)!==0)?i:m}function En(a,i){return(a.pendingLanes&~(a.suspendedLanes&~a.pingedLanes)&i)===0}function Qt(a,i){switch(a){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Nr(){var a=Ge;return Ge<<=1,(Ge&4194048)===0&&(Ge=256),a}function $r(){var a=We;return We<<=1,(We&62914560)===0&&(We=4194304),a}function li(a){for(var i=[],s=0;31>s;s++)i.push(a);return i}function ut(a,i){a.pendingLanes|=i,i!==268435456&&(a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0)}function wa(a,i,s,c,m,v){var j=a.pendingLanes;a.pendingLanes=s,a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0,a.expiredLanes&=s,a.entangledLanes&=s,a.errorRecoveryDisabledLanes&=s,a.shellSuspendCounter=0;var C=a.entanglements,D=a.expirationTimes,U=a.hiddenUpdates;for(s=j&~s;0<s;){var Z=31-ke(s),J=1<<Z;C[Z]=0,D[Z]=-1;var I=U[Z];if(I!==null)for(U[Z]=null,Z=0;Z<I.length;Z++){var q=I[Z];q!==null&&(q.lane&=-536870913)}s&=~J}c!==0&&nu(a,c,0),v!==0&&m===0&&a.tag!==0&&(a.suspendedLanes|=v&~(j&~i))}function nu(a,i,s){a.pendingLanes|=i,a.suspendedLanes&=~i;var c=31-ke(i);a.entangledLanes|=i,a.entanglements[c]=a.entanglements[c]|1073741824|s&4194090}function Gi(a,i){var s=a.entangledLanes|=i;for(a=a.entanglements;s;){var c=31-ke(s),m=1<<c;m&i|a[c]&i&&(a[c]|=i),s&=~m}}function Ld(a){switch(a){case 2:a=1;break;case 8:a=4;break;case 32:a=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:a=128;break;case 268435456:a=134217728;break;default:a=0}return a}function Bd(a){return a&=-a,2<a?8<a?(a&134217727)!==0?32:268435456:8:2}function Xy(){var a=G.p;return a!==0?a:(a=window.event,a===void 0?32:jw(a.type))}function mM(a,i){var s=G.p;try{return G.p=a,i()}finally{G.p=s}}var Sa=Math.random().toString(36).slice(2),Jt="__reactFiber$"+Sa,pn="__reactProps$"+Sa,Xi="__reactContainer$"+Sa,Ud="__reactEvents$"+Sa,gM="__reactListeners$"+Sa,vM="__reactHandles$"+Sa,Vy="__reactResources$"+Sa,fl="__reactMarker$"+Sa;function Id(a){delete a[Jt],delete a[pn],delete a[Ud],delete a[gM],delete a[vM]}function Vi(a){var i=a[Jt];if(i)return i;for(var s=a.parentNode;s;){if(i=s[Xi]||s[Jt]){if(s=i.alternate,i.child!==null||s!==null&&s.child!==null)for(a=fw(a);a!==null;){if(s=a[Jt])return s;a=fw(a)}return i}a=s,s=a.parentNode}return null}function Fi(a){if(a=a[Jt]||a[Xi]){var i=a.tag;if(i===5||i===6||i===13||i===26||i===27||i===3)return a}return null}function dl(a){var i=a.tag;if(i===5||i===26||i===27||i===6)return a.stateNode;throw Error(r(33))}function Wi(a){var i=a[Vy];return i||(i=a[Vy]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function $t(a){a[fl]=!0}var Fy=new Set,Wy={};function si(a,i){Zi(a,i),Zi(a+"Capture",i)}function Zi(a,i){for(Wy[a]=i,a=0;a<i.length;a++)Fy.add(i[a])}var yM=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Zy={},Qy={};function bM(a){return ae.call(Qy,a)?!0:ae.call(Zy,a)?!1:yM.test(a)?Qy[a]=!0:(Zy[a]=!0,!1)}function ru(a,i,s){if(bM(i))if(s===null)a.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":a.removeAttribute(i);return;case"boolean":var c=i.toLowerCase().slice(0,5);if(c!=="data-"&&c!=="aria-"){a.removeAttribute(i);return}}a.setAttribute(i,""+s)}}function au(a,i,s){if(s===null)a.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(i);return}a.setAttribute(i,""+s)}}function Lr(a,i,s,c){if(c===null)a.removeAttribute(s);else{switch(typeof c){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(s);return}a.setAttributeNS(i,s,""+c)}}var qd,Jy;function Qi(a){if(qd===void 0)try{throw Error()}catch(s){var i=s.stack.trim().match(/\n( *(at )?)/);qd=i&&i[1]||"",Jy=-1<s.stack.indexOf(`
    at`)?" (<anonymous>)":-1<s.stack.indexOf("@")?"@unknown:0:0":""}return`
`+qd+a+Jy}var Hd=!1;function Yd(a,i){if(!a||Hd)return"";Hd=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var c={DetermineComponentFrameRoot:function(){try{if(i){var J=function(){throw Error()};if(Object.defineProperty(J.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(J,[])}catch(q){var I=q}Reflect.construct(a,[],J)}else{try{J.call()}catch(q){I=q}a.call(J.prototype)}}else{try{throw Error()}catch(q){I=q}(J=a())&&typeof J.catch=="function"&&J.catch(function(){})}}catch(q){if(q&&I&&typeof q.stack=="string")return[q.stack,I.stack]}return[null,null]}};c.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var m=Object.getOwnPropertyDescriptor(c.DetermineComponentFrameRoot,"name");m&&m.configurable&&Object.defineProperty(c.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var v=c.DetermineComponentFrameRoot(),j=v[0],C=v[1];if(j&&C){var D=j.split(`
`),U=C.split(`
`);for(m=c=0;c<D.length&&!D[c].includes("DetermineComponentFrameRoot");)c++;for(;m<U.length&&!U[m].includes("DetermineComponentFrameRoot");)m++;if(c===D.length||m===U.length)for(c=D.length-1,m=U.length-1;1<=c&&0<=m&&D[c]!==U[m];)m--;for(;1<=c&&0<=m;c--,m--)if(D[c]!==U[m]){if(c!==1||m!==1)do if(c--,m--,0>m||D[c]!==U[m]){var Z=`
`+D[c].replace(" at new "," at ");return a.displayName&&Z.includes("<anonymous>")&&(Z=Z.replace("<anonymous>",a.displayName)),Z}while(1<=c&&0<=m);break}}}finally{Hd=!1,Error.prepareStackTrace=s}return(s=a?a.displayName||a.name:"")?Qi(s):""}function xM(a){switch(a.tag){case 26:case 27:case 5:return Qi(a.type);case 16:return Qi("Lazy");case 13:return Qi("Suspense");case 19:return Qi("SuspenseList");case 0:case 15:return Yd(a.type,!1);case 11:return Yd(a.type.render,!1);case 1:return Yd(a.type,!0);case 31:return Qi("Activity");default:return""}}function eb(a){try{var i="";do i+=xM(a),a=a.return;while(a);return i}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}function In(a){switch(typeof a){case"bigint":case"boolean":case"number":case"string":case"undefined":return a;case"object":return a;default:return""}}function tb(a){var i=a.type;return(a=a.nodeName)&&a.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function wM(a){var i=tb(a)?"checked":"value",s=Object.getOwnPropertyDescriptor(a.constructor.prototype,i),c=""+a[i];if(!a.hasOwnProperty(i)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var m=s.get,v=s.set;return Object.defineProperty(a,i,{configurable:!0,get:function(){return m.call(this)},set:function(j){c=""+j,v.call(this,j)}}),Object.defineProperty(a,i,{enumerable:s.enumerable}),{getValue:function(){return c},setValue:function(j){c=""+j},stopTracking:function(){a._valueTracker=null,delete a[i]}}}}function iu(a){a._valueTracker||(a._valueTracker=wM(a))}function nb(a){if(!a)return!1;var i=a._valueTracker;if(!i)return!0;var s=i.getValue(),c="";return a&&(c=tb(a)?a.checked?"true":"false":a.value),a=c,a!==s?(i.setValue(a),!0):!1}function ou(a){if(a=a||(typeof document<"u"?document:void 0),typeof a>"u")return null;try{return a.activeElement||a.body}catch{return a.body}}var SM=/[\n"\\]/g;function qn(a){return a.replace(SM,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function Kd(a,i,s,c,m,v,j,C){a.name="",j!=null&&typeof j!="function"&&typeof j!="symbol"&&typeof j!="boolean"?a.type=j:a.removeAttribute("type"),i!=null?j==="number"?(i===0&&a.value===""||a.value!=i)&&(a.value=""+In(i)):a.value!==""+In(i)&&(a.value=""+In(i)):j!=="submit"&&j!=="reset"||a.removeAttribute("value"),i!=null?Gd(a,j,In(i)):s!=null?Gd(a,j,In(s)):c!=null&&a.removeAttribute("value"),m==null&&v!=null&&(a.defaultChecked=!!v),m!=null&&(a.checked=m&&typeof m!="function"&&typeof m!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?a.name=""+In(C):a.removeAttribute("name")}function rb(a,i,s,c,m,v,j,C){if(v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(a.type=v),i!=null||s!=null){if(!(v!=="submit"&&v!=="reset"||i!=null))return;s=s!=null?""+In(s):"",i=i!=null?""+In(i):s,C||i===a.value||(a.value=i),a.defaultValue=i}c=c??m,c=typeof c!="function"&&typeof c!="symbol"&&!!c,a.checked=C?a.checked:!!c,a.defaultChecked=!!c,j!=null&&typeof j!="function"&&typeof j!="symbol"&&typeof j!="boolean"&&(a.name=j)}function Gd(a,i,s){i==="number"&&ou(a.ownerDocument)===a||a.defaultValue===""+s||(a.defaultValue=""+s)}function Ji(a,i,s,c){if(a=a.options,i){i={};for(var m=0;m<s.length;m++)i["$"+s[m]]=!0;for(s=0;s<a.length;s++)m=i.hasOwnProperty("$"+a[s].value),a[s].selected!==m&&(a[s].selected=m),m&&c&&(a[s].defaultSelected=!0)}else{for(s=""+In(s),i=null,m=0;m<a.length;m++){if(a[m].value===s){a[m].selected=!0,c&&(a[m].defaultSelected=!0);return}i!==null||a[m].disabled||(i=a[m])}i!==null&&(i.selected=!0)}}function ab(a,i,s){if(i!=null&&(i=""+In(i),i!==a.value&&(a.value=i),s==null)){a.defaultValue!==i&&(a.defaultValue=i);return}a.defaultValue=s!=null?""+In(s):""}function ib(a,i,s,c){if(i==null){if(c!=null){if(s!=null)throw Error(r(92));if(ge(c)){if(1<c.length)throw Error(r(93));c=c[0]}s=c}s==null&&(s=""),i=s}s=In(i),a.defaultValue=s,c=a.textContent,c===s&&c!==""&&c!==null&&(a.value=c)}function eo(a,i){if(i){var s=a.firstChild;if(s&&s===a.lastChild&&s.nodeType===3){s.nodeValue=i;return}}a.textContent=i}var EM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ob(a,i,s){var c=i.indexOf("--")===0;s==null||typeof s=="boolean"||s===""?c?a.setProperty(i,""):i==="float"?a.cssFloat="":a[i]="":c?a.setProperty(i,s):typeof s!="number"||s===0||EM.has(i)?i==="float"?a.cssFloat=s:a[i]=(""+s).trim():a[i]=s+"px"}function lb(a,i,s){if(i!=null&&typeof i!="object")throw Error(r(62));if(a=a.style,s!=null){for(var c in s)!s.hasOwnProperty(c)||i!=null&&i.hasOwnProperty(c)||(c.indexOf("--")===0?a.setProperty(c,""):c==="float"?a.cssFloat="":a[c]="");for(var m in i)c=i[m],i.hasOwnProperty(m)&&s[m]!==c&&ob(a,m,c)}else for(var v in i)i.hasOwnProperty(v)&&ob(a,v,i[v])}function Xd(a){if(a.indexOf("-")===-1)return!1;switch(a){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var AM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),OM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function lu(a){return OM.test(""+a)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":a}var Vd=null;function Fd(a){return a=a.target||a.srcElement||window,a.correspondingUseElement&&(a=a.correspondingUseElement),a.nodeType===3?a.parentNode:a}var to=null,no=null;function sb(a){var i=Fi(a);if(i&&(a=i.stateNode)){var s=a[pn]||null;e:switch(a=i.stateNode,i.type){case"input":if(Kd(a,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name),i=s.name,s.type==="radio"&&i!=null){for(s=a;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll('input[name="'+qn(""+i)+'"][type="radio"]'),i=0;i<s.length;i++){var c=s[i];if(c!==a&&c.form===a.form){var m=c[pn]||null;if(!m)throw Error(r(90));Kd(c,m.value,m.defaultValue,m.defaultValue,m.checked,m.defaultChecked,m.type,m.name)}}for(i=0;i<s.length;i++)c=s[i],c.form===a.form&&nb(c)}break e;case"textarea":ab(a,s.value,s.defaultValue);break e;case"select":i=s.value,i!=null&&Ji(a,!!s.multiple,i,!1)}}}var Wd=!1;function ub(a,i,s){if(Wd)return a(i,s);Wd=!0;try{var c=a(i);return c}finally{if(Wd=!1,(to!==null||no!==null)&&(Gu(),to&&(i=to,a=no,no=to=null,sb(i),a)))for(i=0;i<a.length;i++)sb(a[i])}}function pl(a,i){var s=a.stateNode;if(s===null)return null;var c=s[pn]||null;if(c===null)return null;s=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(a=a.type,c=!(a==="button"||a==="input"||a==="select"||a==="textarea")),a=!c;break e;default:a=!1}if(a)return null;if(s&&typeof s!="function")throw Error(r(231,i,typeof s));return s}var Br=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zd=!1;if(Br)try{var hl={};Object.defineProperty(hl,"passive",{get:function(){Zd=!0}}),window.addEventListener("test",hl,hl),window.removeEventListener("test",hl,hl)}catch{Zd=!1}var Ea=null,Qd=null,su=null;function cb(){if(su)return su;var a,i=Qd,s=i.length,c,m="value"in Ea?Ea.value:Ea.textContent,v=m.length;for(a=0;a<s&&i[a]===m[a];a++);var j=s-a;for(c=1;c<=j&&i[s-c]===m[v-c];c++);return su=m.slice(a,1<c?1-c:void 0)}function uu(a){var i=a.keyCode;return"charCode"in a?(a=a.charCode,a===0&&i===13&&(a=13)):a=i,a===10&&(a=13),32<=a||a===13?a:0}function cu(){return!0}function fb(){return!1}function hn(a){function i(s,c,m,v,j){this._reactName=s,this._targetInst=m,this.type=c,this.nativeEvent=v,this.target=j,this.currentTarget=null;for(var C in a)a.hasOwnProperty(C)&&(s=a[C],this[C]=s?s(v):v[C]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?cu:fb,this.isPropagationStopped=fb,this}return h(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=cu)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=cu)},persist:function(){},isPersistent:cu}),i}var ui={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fu=hn(ui),ml=h({},ui,{view:0,detail:0}),jM=hn(ml),Jd,ep,gl,du=h({},ml,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:np,button:0,buttons:0,relatedTarget:function(a){return a.relatedTarget===void 0?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){return"movementX"in a?a.movementX:(a!==gl&&(gl&&a.type==="mousemove"?(Jd=a.screenX-gl.screenX,ep=a.screenY-gl.screenY):ep=Jd=0,gl=a),Jd)},movementY:function(a){return"movementY"in a?a.movementY:ep}}),db=hn(du),TM=h({},du,{dataTransfer:0}),CM=hn(TM),kM=h({},ml,{relatedTarget:0}),tp=hn(kM),MM=h({},ui,{animationName:0,elapsedTime:0,pseudoElement:0}),_M=hn(MM),PM=h({},ui,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),DM=hn(PM),zM=h({},ui,{data:0}),pb=hn(zM),RM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},NM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$M={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function LM(a){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(a):(a=$M[a])?!!i[a]:!1}function np(){return LM}var BM=h({},ml,{key:function(a){if(a.key){var i=RM[a.key]||a.key;if(i!=="Unidentified")return i}return a.type==="keypress"?(a=uu(a),a===13?"Enter":String.fromCharCode(a)):a.type==="keydown"||a.type==="keyup"?NM[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:np,charCode:function(a){return a.type==="keypress"?uu(a):0},keyCode:function(a){return a.type==="keydown"||a.type==="keyup"?a.keyCode:0},which:function(a){return a.type==="keypress"?uu(a):a.type==="keydown"||a.type==="keyup"?a.keyCode:0}}),UM=hn(BM),IM=h({},du,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),hb=hn(IM),qM=h({},ml,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:np}),HM=hn(qM),YM=h({},ui,{propertyName:0,elapsedTime:0,pseudoElement:0}),KM=hn(YM),GM=h({},du,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),XM=hn(GM),VM=h({},ui,{newState:0,oldState:0}),FM=hn(VM),WM=[9,13,27,32],rp=Br&&"CompositionEvent"in window,vl=null;Br&&"documentMode"in document&&(vl=document.documentMode);var ZM=Br&&"TextEvent"in window&&!vl,mb=Br&&(!rp||vl&&8<vl&&11>=vl),gb=" ",vb=!1;function yb(a,i){switch(a){case"keyup":return WM.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function bb(a){return a=a.detail,typeof a=="object"&&"data"in a?a.data:null}var ro=!1;function QM(a,i){switch(a){case"compositionend":return bb(i);case"keypress":return i.which!==32?null:(vb=!0,gb);case"textInput":return a=i.data,a===gb&&vb?null:a;default:return null}}function JM(a,i){if(ro)return a==="compositionend"||!rp&&yb(a,i)?(a=cb(),su=Qd=Ea=null,ro=!1,a):null;switch(a){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return mb&&i.locale!=="ko"?null:i.data;default:return null}}var e3={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xb(a){var i=a&&a.nodeName&&a.nodeName.toLowerCase();return i==="input"?!!e3[a.type]:i==="textarea"}function wb(a,i,s,c){to?no?no.push(c):no=[c]:to=c,i=Qu(i,"onChange"),0<i.length&&(s=new fu("onChange","change",null,s,c),a.push({event:s,listeners:i}))}var yl=null,bl=null;function t3(a){tw(a,0)}function pu(a){var i=dl(a);if(nb(i))return a}function Sb(a,i){if(a==="change")return i}var Eb=!1;if(Br){var ap;if(Br){var ip="oninput"in document;if(!ip){var Ab=document.createElement("div");Ab.setAttribute("oninput","return;"),ip=typeof Ab.oninput=="function"}ap=ip}else ap=!1;Eb=ap&&(!document.documentMode||9<document.documentMode)}function Ob(){yl&&(yl.detachEvent("onpropertychange",jb),bl=yl=null)}function jb(a){if(a.propertyName==="value"&&pu(bl)){var i=[];wb(i,bl,a,Fd(a)),ub(t3,i)}}function n3(a,i,s){a==="focusin"?(Ob(),yl=i,bl=s,yl.attachEvent("onpropertychange",jb)):a==="focusout"&&Ob()}function r3(a){if(a==="selectionchange"||a==="keyup"||a==="keydown")return pu(bl)}function a3(a,i){if(a==="click")return pu(i)}function i3(a,i){if(a==="input"||a==="change")return pu(i)}function o3(a,i){return a===i&&(a!==0||1/a===1/i)||a!==a&&i!==i}var An=typeof Object.is=="function"?Object.is:o3;function xl(a,i){if(An(a,i))return!0;if(typeof a!="object"||a===null||typeof i!="object"||i===null)return!1;var s=Object.keys(a),c=Object.keys(i);if(s.length!==c.length)return!1;for(c=0;c<s.length;c++){var m=s[c];if(!ae.call(i,m)||!An(a[m],i[m]))return!1}return!0}function Tb(a){for(;a&&a.firstChild;)a=a.firstChild;return a}function Cb(a,i){var s=Tb(a);a=0;for(var c;s;){if(s.nodeType===3){if(c=a+s.textContent.length,a<=i&&c>=i)return{node:s,offset:i-a};a=c}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=Tb(s)}}function kb(a,i){return a&&i?a===i?!0:a&&a.nodeType===3?!1:i&&i.nodeType===3?kb(a,i.parentNode):"contains"in a?a.contains(i):a.compareDocumentPosition?!!(a.compareDocumentPosition(i)&16):!1:!1}function Mb(a){a=a!=null&&a.ownerDocument!=null&&a.ownerDocument.defaultView!=null?a.ownerDocument.defaultView:window;for(var i=ou(a.document);i instanceof a.HTMLIFrameElement;){try{var s=typeof i.contentWindow.location.href=="string"}catch{s=!1}if(s)a=i.contentWindow;else break;i=ou(a.document)}return i}function op(a){var i=a&&a.nodeName&&a.nodeName.toLowerCase();return i&&(i==="input"&&(a.type==="text"||a.type==="search"||a.type==="tel"||a.type==="url"||a.type==="password")||i==="textarea"||a.contentEditable==="true")}var l3=Br&&"documentMode"in document&&11>=document.documentMode,ao=null,lp=null,wl=null,sp=!1;function _b(a,i,s){var c=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;sp||ao==null||ao!==ou(c)||(c=ao,"selectionStart"in c&&op(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),wl&&xl(wl,c)||(wl=c,c=Qu(lp,"onSelect"),0<c.length&&(i=new fu("onSelect","select",null,i,s),a.push({event:i,listeners:c}),i.target=ao)))}function ci(a,i){var s={};return s[a.toLowerCase()]=i.toLowerCase(),s["Webkit"+a]="webkit"+i,s["Moz"+a]="moz"+i,s}var io={animationend:ci("Animation","AnimationEnd"),animationiteration:ci("Animation","AnimationIteration"),animationstart:ci("Animation","AnimationStart"),transitionrun:ci("Transition","TransitionRun"),transitionstart:ci("Transition","TransitionStart"),transitioncancel:ci("Transition","TransitionCancel"),transitionend:ci("Transition","TransitionEnd")},up={},Pb={};Br&&(Pb=document.createElement("div").style,"AnimationEvent"in window||(delete io.animationend.animation,delete io.animationiteration.animation,delete io.animationstart.animation),"TransitionEvent"in window||delete io.transitionend.transition);function fi(a){if(up[a])return up[a];if(!io[a])return a;var i=io[a],s;for(s in i)if(i.hasOwnProperty(s)&&s in Pb)return up[a]=i[s];return a}var Db=fi("animationend"),zb=fi("animationiteration"),Rb=fi("animationstart"),s3=fi("transitionrun"),u3=fi("transitionstart"),c3=fi("transitioncancel"),Nb=fi("transitionend"),$b=new Map,cp="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cp.push("scrollEnd");function lr(a,i){$b.set(a,i),si(i,[a])}var Lb=new WeakMap;function Hn(a,i){if(typeof a=="object"&&a!==null){var s=Lb.get(a);return s!==void 0?s:(i={value:a,source:i,stack:eb(i)},Lb.set(a,i),i)}return{value:a,source:i,stack:eb(i)}}var Yn=[],oo=0,fp=0;function hu(){for(var a=oo,i=fp=oo=0;i<a;){var s=Yn[i];Yn[i++]=null;var c=Yn[i];Yn[i++]=null;var m=Yn[i];Yn[i++]=null;var v=Yn[i];if(Yn[i++]=null,c!==null&&m!==null){var j=c.pending;j===null?m.next=m:(m.next=j.next,j.next=m),c.pending=m}v!==0&&Bb(s,m,v)}}function mu(a,i,s,c){Yn[oo++]=a,Yn[oo++]=i,Yn[oo++]=s,Yn[oo++]=c,fp|=c,a.lanes|=c,a=a.alternate,a!==null&&(a.lanes|=c)}function dp(a,i,s,c){return mu(a,i,s,c),gu(a)}function lo(a,i){return mu(a,null,null,i),gu(a)}function Bb(a,i,s){a.lanes|=s;var c=a.alternate;c!==null&&(c.lanes|=s);for(var m=!1,v=a.return;v!==null;)v.childLanes|=s,c=v.alternate,c!==null&&(c.childLanes|=s),v.tag===22&&(a=v.stateNode,a===null||a._visibility&1||(m=!0)),a=v,v=v.return;return a.tag===3?(v=a.stateNode,m&&i!==null&&(m=31-ke(s),a=v.hiddenUpdates,c=a[m],c===null?a[m]=[i]:c.push(i),i.lane=s|536870912),v):null}function gu(a){if(50<Gl)throw Gl=0,yh=null,Error(r(185));for(var i=a.return;i!==null;)a=i,i=a.return;return a.tag===3?a.stateNode:null}var so={};function f3(a,i,s,c){this.tag=a,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function On(a,i,s,c){return new f3(a,i,s,c)}function pp(a){return a=a.prototype,!(!a||!a.isReactComponent)}function Ur(a,i){var s=a.alternate;return s===null?(s=On(a.tag,i,a.key,a.mode),s.elementType=a.elementType,s.type=a.type,s.stateNode=a.stateNode,s.alternate=a,a.alternate=s):(s.pendingProps=i,s.type=a.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=a.flags&65011712,s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,i=a.dependencies,s.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},s.sibling=a.sibling,s.index=a.index,s.ref=a.ref,s.refCleanup=a.refCleanup,s}function Ub(a,i){a.flags&=65011714;var s=a.alternate;return s===null?(a.childLanes=0,a.lanes=i,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=s.childLanes,a.lanes=s.lanes,a.child=s.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=s.memoizedProps,a.memoizedState=s.memoizedState,a.updateQueue=s.updateQueue,a.type=s.type,i=s.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),a}function vu(a,i,s,c,m,v){var j=0;if(c=a,typeof a=="function")pp(a)&&(j=1);else if(typeof a=="string")j=p4(a,s,Le.current)?26:a==="html"||a==="head"||a==="body"?27:5;else e:switch(a){case te:return a=On(31,s,i,m),a.elementType=te,a.lanes=v,a;case A:return di(s.children,m,v,i);case S:j=8,m|=24;break;case E:return a=On(12,s,i,m|2),a.elementType=E,a.lanes=v,a;case _:return a=On(13,s,i,m),a.elementType=_,a.lanes=v,a;case R:return a=On(19,s,i,m),a.elementType=R,a.lanes=v,a;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case T:case M:j=10;break e;case k:j=9;break e;case P:j=11;break e;case N:j=14;break e;case H:j=16,c=null;break e}j=29,s=Error(r(130,a===null?"null":typeof a,"")),c=null}return i=On(j,s,i,m),i.elementType=a,i.type=c,i.lanes=v,i}function di(a,i,s,c){return a=On(7,a,c,i),a.lanes=s,a}function hp(a,i,s){return a=On(6,a,null,i),a.lanes=s,a}function mp(a,i,s){return i=On(4,a.children!==null?a.children:[],a.key,i),i.lanes=s,i.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation},i}var uo=[],co=0,yu=null,bu=0,Kn=[],Gn=0,pi=null,Ir=1,qr="";function hi(a,i){uo[co++]=bu,uo[co++]=yu,yu=a,bu=i}function Ib(a,i,s){Kn[Gn++]=Ir,Kn[Gn++]=qr,Kn[Gn++]=pi,pi=a;var c=Ir;a=qr;var m=32-ke(c)-1;c&=~(1<<m),s+=1;var v=32-ke(i)+m;if(30<v){var j=m-m%5;v=(c&(1<<j)-1).toString(32),c>>=j,m-=j,Ir=1<<32-ke(i)+m|s<<m|c,qr=v+a}else Ir=1<<v|s<<m|c,qr=a}function gp(a){a.return!==null&&(hi(a,1),Ib(a,1,0))}function vp(a){for(;a===yu;)yu=uo[--co],uo[co]=null,bu=uo[--co],uo[co]=null;for(;a===pi;)pi=Kn[--Gn],Kn[Gn]=null,qr=Kn[--Gn],Kn[Gn]=null,Ir=Kn[--Gn],Kn[Gn]=null}var an=null,yt=null,Ye=!1,mi=null,wr=!1,yp=Error(r(519));function gi(a){var i=Error(r(418,""));throw Al(Hn(i,a)),yp}function qb(a){var i=a.stateNode,s=a.type,c=a.memoizedProps;switch(i[Jt]=a,i[pn]=c,s){case"dialog":Ne("cancel",i),Ne("close",i);break;case"iframe":case"object":case"embed":Ne("load",i);break;case"video":case"audio":for(s=0;s<Vl.length;s++)Ne(Vl[s],i);break;case"source":Ne("error",i);break;case"img":case"image":case"link":Ne("error",i),Ne("load",i);break;case"details":Ne("toggle",i);break;case"input":Ne("invalid",i),rb(i,c.value,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name,!0),iu(i);break;case"select":Ne("invalid",i);break;case"textarea":Ne("invalid",i),ib(i,c.value,c.defaultValue,c.children),iu(i)}s=c.children,typeof s!="string"&&typeof s!="number"&&typeof s!="bigint"||i.textContent===""+s||c.suppressHydrationWarning===!0||iw(i.textContent,s)?(c.popover!=null&&(Ne("beforetoggle",i),Ne("toggle",i)),c.onScroll!=null&&Ne("scroll",i),c.onScrollEnd!=null&&Ne("scrollend",i),c.onClick!=null&&(i.onclick=Ju),i=!0):i=!1,i||gi(a)}function Hb(a){for(an=a.return;an;)switch(an.tag){case 5:case 13:wr=!1;return;case 27:case 3:wr=!0;return;default:an=an.return}}function Sl(a){if(a!==an)return!1;if(!Ye)return Hb(a),Ye=!0,!1;var i=a.tag,s;if((s=i!==3&&i!==27)&&((s=i===5)&&(s=a.type,s=!(s!=="form"&&s!=="button")||zh(a.type,a.memoizedProps)),s=!s),s&&yt&&gi(a),Hb(a),i===13){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(r(317));e:{for(a=a.nextSibling,i=0;a;){if(a.nodeType===8)if(s=a.data,s==="/$"){if(i===0){yt=ur(a.nextSibling);break e}i--}else s!=="$"&&s!=="$!"&&s!=="$?"||i++;a=a.nextSibling}yt=null}}else i===27?(i=yt,Ba(a.type)?(a=Lh,Lh=null,yt=a):yt=i):yt=an?ur(a.stateNode.nextSibling):null;return!0}function El(){yt=an=null,Ye=!1}function Yb(){var a=mi;return a!==null&&(vn===null?vn=a:vn.push.apply(vn,a),mi=null),a}function Al(a){mi===null?mi=[a]:mi.push(a)}var bp=Ue(null),vi=null,Hr=null;function Aa(a,i,s){Me(bp,i._currentValue),i._currentValue=s}function Yr(a){a._currentValue=bp.current,we(bp)}function xp(a,i,s){for(;a!==null;){var c=a.alternate;if((a.childLanes&i)!==i?(a.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),a===s)break;a=a.return}}function wp(a,i,s,c){var m=a.child;for(m!==null&&(m.return=a);m!==null;){var v=m.dependencies;if(v!==null){var j=m.child;v=v.firstContext;e:for(;v!==null;){var C=v;v=m;for(var D=0;D<i.length;D++)if(C.context===i[D]){v.lanes|=s,C=v.alternate,C!==null&&(C.lanes|=s),xp(v.return,s,a),c||(j=null);break e}v=C.next}}else if(m.tag===18){if(j=m.return,j===null)throw Error(r(341));j.lanes|=s,v=j.alternate,v!==null&&(v.lanes|=s),xp(j,s,a),j=null}else j=m.child;if(j!==null)j.return=m;else for(j=m;j!==null;){if(j===a){j=null;break}if(m=j.sibling,m!==null){m.return=j.return,j=m;break}j=j.return}m=j}}function Ol(a,i,s,c){a=null;for(var m=i,v=!1;m!==null;){if(!v){if((m.flags&524288)!==0)v=!0;else if((m.flags&262144)!==0)break}if(m.tag===10){var j=m.alternate;if(j===null)throw Error(r(387));if(j=j.memoizedProps,j!==null){var C=m.type;An(m.pendingProps.value,j.value)||(a!==null?a.push(C):a=[C])}}else if(m===Bn.current){if(j=m.alternate,j===null)throw Error(r(387));j.memoizedState.memoizedState!==m.memoizedState.memoizedState&&(a!==null?a.push(es):a=[es])}m=m.return}a!==null&&wp(i,a,s,c),i.flags|=262144}function xu(a){for(a=a.firstContext;a!==null;){if(!An(a.context._currentValue,a.memoizedValue))return!0;a=a.next}return!1}function yi(a){vi=a,Hr=null,a=a.dependencies,a!==null&&(a.firstContext=null)}function en(a){return Kb(vi,a)}function wu(a,i){return vi===null&&yi(a),Kb(a,i)}function Kb(a,i){var s=i._currentValue;if(i={context:i,memoizedValue:s,next:null},Hr===null){if(a===null)throw Error(r(308));Hr=i,a.dependencies={lanes:0,firstContext:i},a.flags|=524288}else Hr=Hr.next=i;return s}var d3=typeof AbortController<"u"?AbortController:function(){var a=[],i=this.signal={aborted:!1,addEventListener:function(s,c){a.push(c)}};this.abort=function(){i.aborted=!0,a.forEach(function(s){return s()})}},p3=e.unstable_scheduleCallback,h3=e.unstable_NormalPriority,kt={$$typeof:M,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Sp(){return{controller:new d3,data:new Map,refCount:0}}function jl(a){a.refCount--,a.refCount===0&&p3(h3,function(){a.controller.abort()})}var Tl=null,Ep=0,fo=0,po=null;function m3(a,i){if(Tl===null){var s=Tl=[];Ep=0,fo=Oh(),po={status:"pending",value:void 0,then:function(c){s.push(c)}}}return Ep++,i.then(Gb,Gb),i}function Gb(){if(--Ep===0&&Tl!==null){po!==null&&(po.status="fulfilled");var a=Tl;Tl=null,fo=0,po=null;for(var i=0;i<a.length;i++)(0,a[i])()}}function g3(a,i){var s=[],c={status:"pending",value:null,reason:null,then:function(m){s.push(m)}};return a.then(function(){c.status="fulfilled",c.value=i;for(var m=0;m<s.length;m++)(0,s[m])(i)},function(m){for(c.status="rejected",c.reason=m,m=0;m<s.length;m++)(0,s[m])(void 0)}),c}var Xb=$.S;$.S=function(a,i){typeof i=="object"&&i!==null&&typeof i.then=="function"&&m3(a,i),Xb!==null&&Xb(a,i)};var bi=Ue(null);function Ap(){var a=bi.current;return a!==null?a:it.pooledCache}function Su(a,i){i===null?Me(bi,bi.current):Me(bi,i.pool)}function Vb(){var a=Ap();return a===null?null:{parent:kt._currentValue,pool:a}}var Cl=Error(r(460)),Fb=Error(r(474)),Eu=Error(r(542)),Op={then:function(){}};function Wb(a){return a=a.status,a==="fulfilled"||a==="rejected"}function Au(){}function Zb(a,i,s){switch(s=a[s],s===void 0?a.push(i):s!==i&&(i.then(Au,Au),i=s),i.status){case"fulfilled":return i.value;case"rejected":throw a=i.reason,Jb(a),a;default:if(typeof i.status=="string")i.then(Au,Au);else{if(a=it,a!==null&&100<a.shellSuspendCounter)throw Error(r(482));a=i,a.status="pending",a.then(function(c){if(i.status==="pending"){var m=i;m.status="fulfilled",m.value=c}},function(c){if(i.status==="pending"){var m=i;m.status="rejected",m.reason=c}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw a=i.reason,Jb(a),a}throw kl=i,Cl}}var kl=null;function Qb(){if(kl===null)throw Error(r(459));var a=kl;return kl=null,a}function Jb(a){if(a===Cl||a===Eu)throw Error(r(483))}var Oa=!1;function jp(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Tp(a,i){a=a.updateQueue,i.updateQueue===a&&(i.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,callbacks:null})}function ja(a){return{lane:a,tag:0,payload:null,callback:null,next:null}}function Ta(a,i,s){var c=a.updateQueue;if(c===null)return null;if(c=c.shared,(Xe&2)!==0){var m=c.pending;return m===null?i.next=i:(i.next=m.next,m.next=i),c.pending=i,i=gu(a),Bb(a,null,s),i}return mu(a,c,i,s),gu(a)}function Ml(a,i,s){if(i=i.updateQueue,i!==null&&(i=i.shared,(s&4194048)!==0)){var c=i.lanes;c&=a.pendingLanes,s|=c,i.lanes=s,Gi(a,s)}}function Cp(a,i){var s=a.updateQueue,c=a.alternate;if(c!==null&&(c=c.updateQueue,s===c)){var m=null,v=null;if(s=s.firstBaseUpdate,s!==null){do{var j={lane:s.lane,tag:s.tag,payload:s.payload,callback:null,next:null};v===null?m=v=j:v=v.next=j,s=s.next}while(s!==null);v===null?m=v=i:v=v.next=i}else m=v=i;s={baseState:c.baseState,firstBaseUpdate:m,lastBaseUpdate:v,shared:c.shared,callbacks:c.callbacks},a.updateQueue=s;return}a=s.lastBaseUpdate,a===null?s.firstBaseUpdate=i:a.next=i,s.lastBaseUpdate=i}var kp=!1;function _l(){if(kp){var a=po;if(a!==null)throw a}}function Pl(a,i,s,c){kp=!1;var m=a.updateQueue;Oa=!1;var v=m.firstBaseUpdate,j=m.lastBaseUpdate,C=m.shared.pending;if(C!==null){m.shared.pending=null;var D=C,U=D.next;D.next=null,j===null?v=U:j.next=U,j=D;var Z=a.alternate;Z!==null&&(Z=Z.updateQueue,C=Z.lastBaseUpdate,C!==j&&(C===null?Z.firstBaseUpdate=U:C.next=U,Z.lastBaseUpdate=D))}if(v!==null){var J=m.baseState;j=0,Z=U=D=null,C=v;do{var I=C.lane&-536870913,q=I!==C.lane;if(q?(Be&I)===I:(c&I)===I){I!==0&&I===fo&&(kp=!0),Z!==null&&(Z=Z.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});e:{var Te=a,Ee=C;I=i;var Je=s;switch(Ee.tag){case 1:if(Te=Ee.payload,typeof Te=="function"){J=Te.call(Je,J,I);break e}J=Te;break e;case 3:Te.flags=Te.flags&-65537|128;case 0:if(Te=Ee.payload,I=typeof Te=="function"?Te.call(Je,J,I):Te,I==null)break e;J=h({},J,I);break e;case 2:Oa=!0}}I=C.callback,I!==null&&(a.flags|=64,q&&(a.flags|=8192),q=m.callbacks,q===null?m.callbacks=[I]:q.push(I))}else q={lane:I,tag:C.tag,payload:C.payload,callback:C.callback,next:null},Z===null?(U=Z=q,D=J):Z=Z.next=q,j|=I;if(C=C.next,C===null){if(C=m.shared.pending,C===null)break;q=C,C=q.next,q.next=null,m.lastBaseUpdate=q,m.shared.pending=null}}while(!0);Z===null&&(D=J),m.baseState=D,m.firstBaseUpdate=U,m.lastBaseUpdate=Z,v===null&&(m.shared.lanes=0),Ra|=j,a.lanes=j,a.memoizedState=J}}function ex(a,i){if(typeof a!="function")throw Error(r(191,a));a.call(i)}function tx(a,i){var s=a.callbacks;if(s!==null)for(a.callbacks=null,a=0;a<s.length;a++)ex(s[a],i)}var ho=Ue(null),Ou=Ue(0);function nx(a,i){a=Zr,Me(Ou,a),Me(ho,i),Zr=a|i.baseLanes}function Mp(){Me(Ou,Zr),Me(ho,ho.current)}function _p(){Zr=Ou.current,we(ho),we(Ou)}var Ca=0,Pe=null,Ze=null,Ot=null,ju=!1,mo=!1,xi=!1,Tu=0,Dl=0,go=null,v3=0;function wt(){throw Error(r(321))}function Pp(a,i){if(i===null)return!1;for(var s=0;s<i.length&&s<a.length;s++)if(!An(a[s],i[s]))return!1;return!0}function Dp(a,i,s,c,m,v){return Ca=v,Pe=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,$.H=a===null||a.memoizedState===null?Bx:Ux,xi=!1,v=s(c,m),xi=!1,mo&&(v=ax(i,s,c,m)),rx(a),v}function rx(a){$.H=Du;var i=Ze!==null&&Ze.next!==null;if(Ca=0,Ot=Ze=Pe=null,ju=!1,Dl=0,go=null,i)throw Error(r(300));a===null||Lt||(a=a.dependencies,a!==null&&xu(a)&&(Lt=!0))}function ax(a,i,s,c){Pe=a;var m=0;do{if(mo&&(go=null),Dl=0,mo=!1,25<=m)throw Error(r(301));if(m+=1,Ot=Ze=null,a.updateQueue!=null){var v=a.updateQueue;v.lastEffect=null,v.events=null,v.stores=null,v.memoCache!=null&&(v.memoCache.index=0)}$.H=A3,v=i(s,c)}while(mo);return v}function y3(){var a=$.H,i=a.useState()[0];return i=typeof i.then=="function"?zl(i):i,a=a.useState()[0],(Ze!==null?Ze.memoizedState:null)!==a&&(Pe.flags|=1024),i}function zp(){var a=Tu!==0;return Tu=0,a}function Rp(a,i,s){i.updateQueue=a.updateQueue,i.flags&=-2053,a.lanes&=~s}function Np(a){if(ju){for(a=a.memoizedState;a!==null;){var i=a.queue;i!==null&&(i.pending=null),a=a.next}ju=!1}Ca=0,Ot=Ze=Pe=null,mo=!1,Dl=Tu=0,go=null}function mn(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ot===null?Pe.memoizedState=Ot=a:Ot=Ot.next=a,Ot}function jt(){if(Ze===null){var a=Pe.alternate;a=a!==null?a.memoizedState:null}else a=Ze.next;var i=Ot===null?Pe.memoizedState:Ot.next;if(i!==null)Ot=i,Ze=a;else{if(a===null)throw Pe.alternate===null?Error(r(467)):Error(r(310));Ze=a,a={memoizedState:Ze.memoizedState,baseState:Ze.baseState,baseQueue:Ze.baseQueue,queue:Ze.queue,next:null},Ot===null?Pe.memoizedState=Ot=a:Ot=Ot.next=a}return Ot}function $p(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function zl(a){var i=Dl;return Dl+=1,go===null&&(go=[]),a=Zb(go,a,i),i=Pe,(Ot===null?i.memoizedState:Ot.next)===null&&(i=i.alternate,$.H=i===null||i.memoizedState===null?Bx:Ux),a}function Cu(a){if(a!==null&&typeof a=="object"){if(typeof a.then=="function")return zl(a);if(a.$$typeof===M)return en(a)}throw Error(r(438,String(a)))}function Lp(a){var i=null,s=Pe.updateQueue;if(s!==null&&(i=s.memoCache),i==null){var c=Pe.alternate;c!==null&&(c=c.updateQueue,c!==null&&(c=c.memoCache,c!=null&&(i={data:c.data.map(function(m){return m.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),s===null&&(s=$p(),Pe.updateQueue=s),s.memoCache=i,s=i.data[i.index],s===void 0)for(s=i.data[i.index]=Array(a),c=0;c<a;c++)s[c]=re;return i.index++,s}function Kr(a,i){return typeof i=="function"?i(a):i}function ku(a){var i=jt();return Bp(i,Ze,a)}function Bp(a,i,s){var c=a.queue;if(c===null)throw Error(r(311));c.lastRenderedReducer=s;var m=a.baseQueue,v=c.pending;if(v!==null){if(m!==null){var j=m.next;m.next=v.next,v.next=j}i.baseQueue=m=v,c.pending=null}if(v=a.baseState,m===null)a.memoizedState=v;else{i=m.next;var C=j=null,D=null,U=i,Z=!1;do{var J=U.lane&-536870913;if(J!==U.lane?(Be&J)===J:(Ca&J)===J){var I=U.revertLane;if(I===0)D!==null&&(D=D.next={lane:0,revertLane:0,action:U.action,hasEagerState:U.hasEagerState,eagerState:U.eagerState,next:null}),J===fo&&(Z=!0);else if((Ca&I)===I){U=U.next,I===fo&&(Z=!0);continue}else J={lane:0,revertLane:U.revertLane,action:U.action,hasEagerState:U.hasEagerState,eagerState:U.eagerState,next:null},D===null?(C=D=J,j=v):D=D.next=J,Pe.lanes|=I,Ra|=I;J=U.action,xi&&s(v,J),v=U.hasEagerState?U.eagerState:s(v,J)}else I={lane:J,revertLane:U.revertLane,action:U.action,hasEagerState:U.hasEagerState,eagerState:U.eagerState,next:null},D===null?(C=D=I,j=v):D=D.next=I,Pe.lanes|=J,Ra|=J;U=U.next}while(U!==null&&U!==i);if(D===null?j=v:D.next=C,!An(v,a.memoizedState)&&(Lt=!0,Z&&(s=po,s!==null)))throw s;a.memoizedState=v,a.baseState=j,a.baseQueue=D,c.lastRenderedState=v}return m===null&&(c.lanes=0),[a.memoizedState,c.dispatch]}function Up(a){var i=jt(),s=i.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var c=s.dispatch,m=s.pending,v=i.memoizedState;if(m!==null){s.pending=null;var j=m=m.next;do v=a(v,j.action),j=j.next;while(j!==m);An(v,i.memoizedState)||(Lt=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),s.lastRenderedState=v}return[v,c]}function ix(a,i,s){var c=Pe,m=jt(),v=Ye;if(v){if(s===void 0)throw Error(r(407));s=s()}else s=i();var j=!An((Ze||m).memoizedState,s);j&&(m.memoizedState=s,Lt=!0),m=m.queue;var C=sx.bind(null,c,m,a);if(Rl(2048,8,C,[a]),m.getSnapshot!==i||j||Ot!==null&&Ot.memoizedState.tag&1){if(c.flags|=2048,vo(9,Mu(),lx.bind(null,c,m,s,i),null),it===null)throw Error(r(349));v||(Ca&124)!==0||ox(c,i,s)}return s}function ox(a,i,s){a.flags|=16384,a={getSnapshot:i,value:s},i=Pe.updateQueue,i===null?(i=$p(),Pe.updateQueue=i,i.stores=[a]):(s=i.stores,s===null?i.stores=[a]:s.push(a))}function lx(a,i,s,c){i.value=s,i.getSnapshot=c,ux(i)&&cx(a)}function sx(a,i,s){return s(function(){ux(i)&&cx(a)})}function ux(a){var i=a.getSnapshot;a=a.value;try{var s=i();return!An(a,s)}catch{return!0}}function cx(a){var i=lo(a,2);i!==null&&Mn(i,a,2)}function Ip(a){var i=mn();if(typeof a=="function"){var s=a;if(a=s(),xi){me(!0);try{s()}finally{me(!1)}}}return i.memoizedState=i.baseState=a,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kr,lastRenderedState:a},i}function fx(a,i,s,c){return a.baseState=s,Bp(a,Ze,typeof c=="function"?c:Kr)}function b3(a,i,s,c,m){if(Pu(a))throw Error(r(485));if(a=i.action,a!==null){var v={payload:m,action:a,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(j){v.listeners.push(j)}};$.T!==null?s(!0):v.isTransition=!1,c(v),s=i.pending,s===null?(v.next=i.pending=v,dx(i,v)):(v.next=s.next,i.pending=s.next=v)}}function dx(a,i){var s=i.action,c=i.payload,m=a.state;if(i.isTransition){var v=$.T,j={};$.T=j;try{var C=s(m,c),D=$.S;D!==null&&D(j,C),px(a,i,C)}catch(U){qp(a,i,U)}finally{$.T=v}}else try{v=s(m,c),px(a,i,v)}catch(U){qp(a,i,U)}}function px(a,i,s){s!==null&&typeof s=="object"&&typeof s.then=="function"?s.then(function(c){hx(a,i,c)},function(c){return qp(a,i,c)}):hx(a,i,s)}function hx(a,i,s){i.status="fulfilled",i.value=s,mx(i),a.state=s,i=a.pending,i!==null&&(s=i.next,s===i?a.pending=null:(s=s.next,i.next=s,dx(a,s)))}function qp(a,i,s){var c=a.pending;if(a.pending=null,c!==null){c=c.next;do i.status="rejected",i.reason=s,mx(i),i=i.next;while(i!==c)}a.action=null}function mx(a){a=a.listeners;for(var i=0;i<a.length;i++)(0,a[i])()}function gx(a,i){return i}function vx(a,i){if(Ye){var s=it.formState;if(s!==null){e:{var c=Pe;if(Ye){if(yt){t:{for(var m=yt,v=wr;m.nodeType!==8;){if(!v){m=null;break t}if(m=ur(m.nextSibling),m===null){m=null;break t}}v=m.data,m=v==="F!"||v==="F"?m:null}if(m){yt=ur(m.nextSibling),c=m.data==="F!";break e}}gi(c)}c=!1}c&&(i=s[0])}}return s=mn(),s.memoizedState=s.baseState=i,c={pending:null,lanes:0,dispatch:null,lastRenderedReducer:gx,lastRenderedState:i},s.queue=c,s=Nx.bind(null,Pe,c),c.dispatch=s,c=Ip(!1),v=Xp.bind(null,Pe,!1,c.queue),c=mn(),m={state:i,dispatch:null,action:a,pending:null},c.queue=m,s=b3.bind(null,Pe,m,v,s),m.dispatch=s,c.memoizedState=a,[i,s,!1]}function yx(a){var i=jt();return bx(i,Ze,a)}function bx(a,i,s){if(i=Bp(a,i,gx)[0],a=ku(Kr)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var c=zl(i)}catch(j){throw j===Cl?Eu:j}else c=i;i=jt();var m=i.queue,v=m.dispatch;return s!==i.memoizedState&&(Pe.flags|=2048,vo(9,Mu(),x3.bind(null,m,s),null)),[c,v,a]}function x3(a,i){a.action=i}function xx(a){var i=jt(),s=Ze;if(s!==null)return bx(i,s,a);jt(),i=i.memoizedState,s=jt();var c=s.queue.dispatch;return s.memoizedState=a,[i,c,!1]}function vo(a,i,s,c){return a={tag:a,create:s,deps:c,inst:i,next:null},i=Pe.updateQueue,i===null&&(i=$p(),Pe.updateQueue=i),s=i.lastEffect,s===null?i.lastEffect=a.next=a:(c=s.next,s.next=a,a.next=c,i.lastEffect=a),a}function Mu(){return{destroy:void 0,resource:void 0}}function wx(){return jt().memoizedState}function _u(a,i,s,c){var m=mn();c=c===void 0?null:c,Pe.flags|=a,m.memoizedState=vo(1|i,Mu(),s,c)}function Rl(a,i,s,c){var m=jt();c=c===void 0?null:c;var v=m.memoizedState.inst;Ze!==null&&c!==null&&Pp(c,Ze.memoizedState.deps)?m.memoizedState=vo(i,v,s,c):(Pe.flags|=a,m.memoizedState=vo(1|i,v,s,c))}function Sx(a,i){_u(8390656,8,a,i)}function Ex(a,i){Rl(2048,8,a,i)}function Ax(a,i){return Rl(4,2,a,i)}function Ox(a,i){return Rl(4,4,a,i)}function jx(a,i){if(typeof i=="function"){a=a();var s=i(a);return function(){typeof s=="function"?s():i(null)}}if(i!=null)return a=a(),i.current=a,function(){i.current=null}}function Tx(a,i,s){s=s!=null?s.concat([a]):null,Rl(4,4,jx.bind(null,i,a),s)}function Hp(){}function Cx(a,i){var s=jt();i=i===void 0?null:i;var c=s.memoizedState;return i!==null&&Pp(i,c[1])?c[0]:(s.memoizedState=[a,i],a)}function kx(a,i){var s=jt();i=i===void 0?null:i;var c=s.memoizedState;if(i!==null&&Pp(i,c[1]))return c[0];if(c=a(),xi){me(!0);try{a()}finally{me(!1)}}return s.memoizedState=[c,i],c}function Yp(a,i,s){return s===void 0||(Ca&1073741824)!==0?a.memoizedState=i:(a.memoizedState=s,a=P1(),Pe.lanes|=a,Ra|=a,s)}function Mx(a,i,s,c){return An(s,i)?s:ho.current!==null?(a=Yp(a,s,c),An(a,i)||(Lt=!0),a):(Ca&42)===0?(Lt=!0,a.memoizedState=s):(a=P1(),Pe.lanes|=a,Ra|=a,i)}function _x(a,i,s,c,m){var v=G.p;G.p=v!==0&&8>v?v:8;var j=$.T,C={};$.T=C,Xp(a,!1,i,s);try{var D=m(),U=$.S;if(U!==null&&U(C,D),D!==null&&typeof D=="object"&&typeof D.then=="function"){var Z=g3(D,c);Nl(a,i,Z,kn(a))}else Nl(a,i,c,kn(a))}catch(J){Nl(a,i,{then:function(){},status:"rejected",reason:J},kn())}finally{G.p=v,$.T=j}}function w3(){}function Kp(a,i,s,c){if(a.tag!==5)throw Error(r(476));var m=Px(a).queue;_x(a,m,i,ie,s===null?w3:function(){return Dx(a),s(c)})}function Px(a){var i=a.memoizedState;if(i!==null)return i;i={memoizedState:ie,baseState:ie,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kr,lastRenderedState:ie},next:null};var s={};return i.next={memoizedState:s,baseState:s,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kr,lastRenderedState:s},next:null},a.memoizedState=i,a=a.alternate,a!==null&&(a.memoizedState=i),i}function Dx(a){var i=Px(a).next.queue;Nl(a,i,{},kn())}function Gp(){return en(es)}function zx(){return jt().memoizedState}function Rx(){return jt().memoizedState}function S3(a){for(var i=a.return;i!==null;){switch(i.tag){case 24:case 3:var s=kn();a=ja(s);var c=Ta(i,a,s);c!==null&&(Mn(c,i,s),Ml(c,i,s)),i={cache:Sp()},a.payload=i;return}i=i.return}}function E3(a,i,s){var c=kn();s={lane:c,revertLane:0,action:s,hasEagerState:!1,eagerState:null,next:null},Pu(a)?$x(i,s):(s=dp(a,i,s,c),s!==null&&(Mn(s,a,c),Lx(s,i,c)))}function Nx(a,i,s){var c=kn();Nl(a,i,s,c)}function Nl(a,i,s,c){var m={lane:c,revertLane:0,action:s,hasEagerState:!1,eagerState:null,next:null};if(Pu(a))$x(i,m);else{var v=a.alternate;if(a.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var j=i.lastRenderedState,C=v(j,s);if(m.hasEagerState=!0,m.eagerState=C,An(C,j))return mu(a,i,m,0),it===null&&hu(),!1}catch{}finally{}if(s=dp(a,i,m,c),s!==null)return Mn(s,a,c),Lx(s,i,c),!0}return!1}function Xp(a,i,s,c){if(c={lane:2,revertLane:Oh(),action:c,hasEagerState:!1,eagerState:null,next:null},Pu(a)){if(i)throw Error(r(479))}else i=dp(a,s,c,2),i!==null&&Mn(i,a,2)}function Pu(a){var i=a.alternate;return a===Pe||i!==null&&i===Pe}function $x(a,i){mo=ju=!0;var s=a.pending;s===null?i.next=i:(i.next=s.next,s.next=i),a.pending=i}function Lx(a,i,s){if((s&4194048)!==0){var c=i.lanes;c&=a.pendingLanes,s|=c,i.lanes=s,Gi(a,s)}}var Du={readContext:en,use:Cu,useCallback:wt,useContext:wt,useEffect:wt,useImperativeHandle:wt,useLayoutEffect:wt,useInsertionEffect:wt,useMemo:wt,useReducer:wt,useRef:wt,useState:wt,useDebugValue:wt,useDeferredValue:wt,useTransition:wt,useSyncExternalStore:wt,useId:wt,useHostTransitionStatus:wt,useFormState:wt,useActionState:wt,useOptimistic:wt,useMemoCache:wt,useCacheRefresh:wt},Bx={readContext:en,use:Cu,useCallback:function(a,i){return mn().memoizedState=[a,i===void 0?null:i],a},useContext:en,useEffect:Sx,useImperativeHandle:function(a,i,s){s=s!=null?s.concat([a]):null,_u(4194308,4,jx.bind(null,i,a),s)},useLayoutEffect:function(a,i){return _u(4194308,4,a,i)},useInsertionEffect:function(a,i){_u(4,2,a,i)},useMemo:function(a,i){var s=mn();i=i===void 0?null:i;var c=a();if(xi){me(!0);try{a()}finally{me(!1)}}return s.memoizedState=[c,i],c},useReducer:function(a,i,s){var c=mn();if(s!==void 0){var m=s(i);if(xi){me(!0);try{s(i)}finally{me(!1)}}}else m=i;return c.memoizedState=c.baseState=m,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:m},c.queue=a,a=a.dispatch=E3.bind(null,Pe,a),[c.memoizedState,a]},useRef:function(a){var i=mn();return a={current:a},i.memoizedState=a},useState:function(a){a=Ip(a);var i=a.queue,s=Nx.bind(null,Pe,i);return i.dispatch=s,[a.memoizedState,s]},useDebugValue:Hp,useDeferredValue:function(a,i){var s=mn();return Yp(s,a,i)},useTransition:function(){var a=Ip(!1);return a=_x.bind(null,Pe,a.queue,!0,!1),mn().memoizedState=a,[!1,a]},useSyncExternalStore:function(a,i,s){var c=Pe,m=mn();if(Ye){if(s===void 0)throw Error(r(407));s=s()}else{if(s=i(),it===null)throw Error(r(349));(Be&124)!==0||ox(c,i,s)}m.memoizedState=s;var v={value:s,getSnapshot:i};return m.queue=v,Sx(sx.bind(null,c,v,a),[a]),c.flags|=2048,vo(9,Mu(),lx.bind(null,c,v,s,i),null),s},useId:function(){var a=mn(),i=it.identifierPrefix;if(Ye){var s=qr,c=Ir;s=(c&~(1<<32-ke(c)-1)).toString(32)+s,i="«"+i+"R"+s,s=Tu++,0<s&&(i+="H"+s.toString(32)),i+="»"}else s=v3++,i="«"+i+"r"+s.toString(32)+"»";return a.memoizedState=i},useHostTransitionStatus:Gp,useFormState:vx,useActionState:vx,useOptimistic:function(a){var i=mn();i.memoizedState=i.baseState=a;var s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=s,i=Xp.bind(null,Pe,!0,s),s.dispatch=i,[a,i]},useMemoCache:Lp,useCacheRefresh:function(){return mn().memoizedState=S3.bind(null,Pe)}},Ux={readContext:en,use:Cu,useCallback:Cx,useContext:en,useEffect:Ex,useImperativeHandle:Tx,useInsertionEffect:Ax,useLayoutEffect:Ox,useMemo:kx,useReducer:ku,useRef:wx,useState:function(){return ku(Kr)},useDebugValue:Hp,useDeferredValue:function(a,i){var s=jt();return Mx(s,Ze.memoizedState,a,i)},useTransition:function(){var a=ku(Kr)[0],i=jt().memoizedState;return[typeof a=="boolean"?a:zl(a),i]},useSyncExternalStore:ix,useId:zx,useHostTransitionStatus:Gp,useFormState:yx,useActionState:yx,useOptimistic:function(a,i){var s=jt();return fx(s,Ze,a,i)},useMemoCache:Lp,useCacheRefresh:Rx},A3={readContext:en,use:Cu,useCallback:Cx,useContext:en,useEffect:Ex,useImperativeHandle:Tx,useInsertionEffect:Ax,useLayoutEffect:Ox,useMemo:kx,useReducer:Up,useRef:wx,useState:function(){return Up(Kr)},useDebugValue:Hp,useDeferredValue:function(a,i){var s=jt();return Ze===null?Yp(s,a,i):Mx(s,Ze.memoizedState,a,i)},useTransition:function(){var a=Up(Kr)[0],i=jt().memoizedState;return[typeof a=="boolean"?a:zl(a),i]},useSyncExternalStore:ix,useId:zx,useHostTransitionStatus:Gp,useFormState:xx,useActionState:xx,useOptimistic:function(a,i){var s=jt();return Ze!==null?fx(s,Ze,a,i):(s.baseState=a,[a,s.queue.dispatch])},useMemoCache:Lp,useCacheRefresh:Rx},yo=null,$l=0;function zu(a){var i=$l;return $l+=1,yo===null&&(yo=[]),Zb(yo,a,i)}function Ll(a,i){i=i.props.ref,a.ref=i!==void 0?i:null}function Ru(a,i){throw i.$$typeof===g?Error(r(525)):(a=Object.prototype.toString.call(i),Error(r(31,a==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":a)))}function Ix(a){var i=a._init;return i(a._payload)}function qx(a){function i(L,z){if(a){var B=L.deletions;B===null?(L.deletions=[z],L.flags|=16):B.push(z)}}function s(L,z){if(!a)return null;for(;z!==null;)i(L,z),z=z.sibling;return null}function c(L){for(var z=new Map;L!==null;)L.key!==null?z.set(L.key,L):z.set(L.index,L),L=L.sibling;return z}function m(L,z){return L=Ur(L,z),L.index=0,L.sibling=null,L}function v(L,z,B){return L.index=B,a?(B=L.alternate,B!==null?(B=B.index,B<z?(L.flags|=67108866,z):B):(L.flags|=67108866,z)):(L.flags|=1048576,z)}function j(L){return a&&L.alternate===null&&(L.flags|=67108866),L}function C(L,z,B,Q){return z===null||z.tag!==6?(z=hp(B,L.mode,Q),z.return=L,z):(z=m(z,B),z.return=L,z)}function D(L,z,B,Q){var he=B.type;return he===A?Z(L,z,B.props.children,Q,B.key):z!==null&&(z.elementType===he||typeof he=="object"&&he!==null&&he.$$typeof===H&&Ix(he)===z.type)?(z=m(z,B.props),Ll(z,B),z.return=L,z):(z=vu(B.type,B.key,B.props,null,L.mode,Q),Ll(z,B),z.return=L,z)}function U(L,z,B,Q){return z===null||z.tag!==4||z.stateNode.containerInfo!==B.containerInfo||z.stateNode.implementation!==B.implementation?(z=mp(B,L.mode,Q),z.return=L,z):(z=m(z,B.children||[]),z.return=L,z)}function Z(L,z,B,Q,he){return z===null||z.tag!==7?(z=di(B,L.mode,Q,he),z.return=L,z):(z=m(z,B),z.return=L,z)}function J(L,z,B){if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return z=hp(""+z,L.mode,B),z.return=L,z;if(typeof z=="object"&&z!==null){switch(z.$$typeof){case y:return B=vu(z.type,z.key,z.props,null,L.mode,B),Ll(B,z),B.return=L,B;case x:return z=mp(z,L.mode,B),z.return=L,z;case H:var Q=z._init;return z=Q(z._payload),J(L,z,B)}if(ge(z)||V(z))return z=di(z,L.mode,B,null),z.return=L,z;if(typeof z.then=="function")return J(L,zu(z),B);if(z.$$typeof===M)return J(L,wu(L,z),B);Ru(L,z)}return null}function I(L,z,B,Q){var he=z!==null?z.key:null;if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return he!==null?null:C(L,z,""+B,Q);if(typeof B=="object"&&B!==null){switch(B.$$typeof){case y:return B.key===he?D(L,z,B,Q):null;case x:return B.key===he?U(L,z,B,Q):null;case H:return he=B._init,B=he(B._payload),I(L,z,B,Q)}if(ge(B)||V(B))return he!==null?null:Z(L,z,B,Q,null);if(typeof B.then=="function")return I(L,z,zu(B),Q);if(B.$$typeof===M)return I(L,z,wu(L,B),Q);Ru(L,B)}return null}function q(L,z,B,Q,he){if(typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint")return L=L.get(B)||null,C(z,L,""+Q,he);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case y:return L=L.get(Q.key===null?B:Q.key)||null,D(z,L,Q,he);case x:return L=L.get(Q.key===null?B:Q.key)||null,U(z,L,Q,he);case H:var De=Q._init;return Q=De(Q._payload),q(L,z,B,Q,he)}if(ge(Q)||V(Q))return L=L.get(B)||null,Z(z,L,Q,he,null);if(typeof Q.then=="function")return q(L,z,B,zu(Q),he);if(Q.$$typeof===M)return q(L,z,B,wu(z,Q),he);Ru(z,Q)}return null}function Te(L,z,B,Q){for(var he=null,De=null,ve=z,Oe=z=0,Ut=null;ve!==null&&Oe<B.length;Oe++){ve.index>Oe?(Ut=ve,ve=null):Ut=ve.sibling;var qe=I(L,ve,B[Oe],Q);if(qe===null){ve===null&&(ve=Ut);break}a&&ve&&qe.alternate===null&&i(L,ve),z=v(qe,z,Oe),De===null?he=qe:De.sibling=qe,De=qe,ve=Ut}if(Oe===B.length)return s(L,ve),Ye&&hi(L,Oe),he;if(ve===null){for(;Oe<B.length;Oe++)ve=J(L,B[Oe],Q),ve!==null&&(z=v(ve,z,Oe),De===null?he=ve:De.sibling=ve,De=ve);return Ye&&hi(L,Oe),he}for(ve=c(ve);Oe<B.length;Oe++)Ut=q(ve,L,Oe,B[Oe],Q),Ut!==null&&(a&&Ut.alternate!==null&&ve.delete(Ut.key===null?Oe:Ut.key),z=v(Ut,z,Oe),De===null?he=Ut:De.sibling=Ut,De=Ut);return a&&ve.forEach(function(Ya){return i(L,Ya)}),Ye&&hi(L,Oe),he}function Ee(L,z,B,Q){if(B==null)throw Error(r(151));for(var he=null,De=null,ve=z,Oe=z=0,Ut=null,qe=B.next();ve!==null&&!qe.done;Oe++,qe=B.next()){ve.index>Oe?(Ut=ve,ve=null):Ut=ve.sibling;var Ya=I(L,ve,qe.value,Q);if(Ya===null){ve===null&&(ve=Ut);break}a&&ve&&Ya.alternate===null&&i(L,ve),z=v(Ya,z,Oe),De===null?he=Ya:De.sibling=Ya,De=Ya,ve=Ut}if(qe.done)return s(L,ve),Ye&&hi(L,Oe),he;if(ve===null){for(;!qe.done;Oe++,qe=B.next())qe=J(L,qe.value,Q),qe!==null&&(z=v(qe,z,Oe),De===null?he=qe:De.sibling=qe,De=qe);return Ye&&hi(L,Oe),he}for(ve=c(ve);!qe.done;Oe++,qe=B.next())qe=q(ve,L,Oe,qe.value,Q),qe!==null&&(a&&qe.alternate!==null&&ve.delete(qe.key===null?Oe:qe.key),z=v(qe,z,Oe),De===null?he=qe:De.sibling=qe,De=qe);return a&&ve.forEach(function(O4){return i(L,O4)}),Ye&&hi(L,Oe),he}function Je(L,z,B,Q){if(typeof B=="object"&&B!==null&&B.type===A&&B.key===null&&(B=B.props.children),typeof B=="object"&&B!==null){switch(B.$$typeof){case y:e:{for(var he=B.key;z!==null;){if(z.key===he){if(he=B.type,he===A){if(z.tag===7){s(L,z.sibling),Q=m(z,B.props.children),Q.return=L,L=Q;break e}}else if(z.elementType===he||typeof he=="object"&&he!==null&&he.$$typeof===H&&Ix(he)===z.type){s(L,z.sibling),Q=m(z,B.props),Ll(Q,B),Q.return=L,L=Q;break e}s(L,z);break}else i(L,z);z=z.sibling}B.type===A?(Q=di(B.props.children,L.mode,Q,B.key),Q.return=L,L=Q):(Q=vu(B.type,B.key,B.props,null,L.mode,Q),Ll(Q,B),Q.return=L,L=Q)}return j(L);case x:e:{for(he=B.key;z!==null;){if(z.key===he)if(z.tag===4&&z.stateNode.containerInfo===B.containerInfo&&z.stateNode.implementation===B.implementation){s(L,z.sibling),Q=m(z,B.children||[]),Q.return=L,L=Q;break e}else{s(L,z);break}else i(L,z);z=z.sibling}Q=mp(B,L.mode,Q),Q.return=L,L=Q}return j(L);case H:return he=B._init,B=he(B._payload),Je(L,z,B,Q)}if(ge(B))return Te(L,z,B,Q);if(V(B)){if(he=V(B),typeof he!="function")throw Error(r(150));return B=he.call(B),Ee(L,z,B,Q)}if(typeof B.then=="function")return Je(L,z,zu(B),Q);if(B.$$typeof===M)return Je(L,z,wu(L,B),Q);Ru(L,B)}return typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint"?(B=""+B,z!==null&&z.tag===6?(s(L,z.sibling),Q=m(z,B),Q.return=L,L=Q):(s(L,z),Q=hp(B,L.mode,Q),Q.return=L,L=Q),j(L)):s(L,z)}return function(L,z,B,Q){try{$l=0;var he=Je(L,z,B,Q);return yo=null,he}catch(ve){if(ve===Cl||ve===Eu)throw ve;var De=On(29,ve,null,L.mode);return De.lanes=Q,De.return=L,De}finally{}}}var bo=qx(!0),Hx=qx(!1),Xn=Ue(null),Sr=null;function ka(a){var i=a.alternate;Me(Mt,Mt.current&1),Me(Xn,a),Sr===null&&(i===null||ho.current!==null||i.memoizedState!==null)&&(Sr=a)}function Yx(a){if(a.tag===22){if(Me(Mt,Mt.current),Me(Xn,a),Sr===null){var i=a.alternate;i!==null&&i.memoizedState!==null&&(Sr=a)}}else Ma()}function Ma(){Me(Mt,Mt.current),Me(Xn,Xn.current)}function Gr(a){we(Xn),Sr===a&&(Sr=null),we(Mt)}var Mt=Ue(0);function Nu(a){for(var i=a;i!==null;){if(i.tag===13){var s=i.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||$h(s)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===a)break;for(;i.sibling===null;){if(i.return===null||i.return===a)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function Vp(a,i,s,c){i=a.memoizedState,s=s(c,i),s=s==null?i:h({},i,s),a.memoizedState=s,a.lanes===0&&(a.updateQueue.baseState=s)}var Fp={enqueueSetState:function(a,i,s){a=a._reactInternals;var c=kn(),m=ja(c);m.payload=i,s!=null&&(m.callback=s),i=Ta(a,m,c),i!==null&&(Mn(i,a,c),Ml(i,a,c))},enqueueReplaceState:function(a,i,s){a=a._reactInternals;var c=kn(),m=ja(c);m.tag=1,m.payload=i,s!=null&&(m.callback=s),i=Ta(a,m,c),i!==null&&(Mn(i,a,c),Ml(i,a,c))},enqueueForceUpdate:function(a,i){a=a._reactInternals;var s=kn(),c=ja(s);c.tag=2,i!=null&&(c.callback=i),i=Ta(a,c,s),i!==null&&(Mn(i,a,s),Ml(i,a,s))}};function Kx(a,i,s,c,m,v,j){return a=a.stateNode,typeof a.shouldComponentUpdate=="function"?a.shouldComponentUpdate(c,v,j):i.prototype&&i.prototype.isPureReactComponent?!xl(s,c)||!xl(m,v):!0}function Gx(a,i,s,c){a=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(s,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(s,c),i.state!==a&&Fp.enqueueReplaceState(i,i.state,null)}function wi(a,i){var s=i;if("ref"in i){s={};for(var c in i)c!=="ref"&&(s[c]=i[c])}if(a=a.defaultProps){s===i&&(s=h({},s));for(var m in a)s[m]===void 0&&(s[m]=a[m])}return s}var $u=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}};function Xx(a){$u(a)}function Vx(a){}function Fx(a){$u(a)}function Lu(a,i){try{var s=a.onUncaughtError;s(i.value,{componentStack:i.stack})}catch(c){setTimeout(function(){throw c})}}function Wx(a,i,s){try{var c=a.onCaughtError;c(s.value,{componentStack:s.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(m){setTimeout(function(){throw m})}}function Wp(a,i,s){return s=ja(s),s.tag=3,s.payload={element:null},s.callback=function(){Lu(a,i)},s}function Zx(a){return a=ja(a),a.tag=3,a}function Qx(a,i,s,c){var m=s.type.getDerivedStateFromError;if(typeof m=="function"){var v=c.value;a.payload=function(){return m(v)},a.callback=function(){Wx(i,s,c)}}var j=s.stateNode;j!==null&&typeof j.componentDidCatch=="function"&&(a.callback=function(){Wx(i,s,c),typeof m!="function"&&(Na===null?Na=new Set([this]):Na.add(this));var C=c.stack;this.componentDidCatch(c.value,{componentStack:C!==null?C:""})})}function O3(a,i,s,c,m){if(s.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){if(i=s.alternate,i!==null&&Ol(i,s,m,!0),s=Xn.current,s!==null){switch(s.tag){case 13:return Sr===null?xh():s.alternate===null&&bt===0&&(bt=3),s.flags&=-257,s.flags|=65536,s.lanes=m,c===Op?s.flags|=16384:(i=s.updateQueue,i===null?s.updateQueue=new Set([c]):i.add(c),Sh(a,c,m)),!1;case 22:return s.flags|=65536,c===Op?s.flags|=16384:(i=s.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([c])},s.updateQueue=i):(s=i.retryQueue,s===null?i.retryQueue=new Set([c]):s.add(c)),Sh(a,c,m)),!1}throw Error(r(435,s.tag))}return Sh(a,c,m),xh(),!1}if(Ye)return i=Xn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=m,c!==yp&&(a=Error(r(422),{cause:c}),Al(Hn(a,s)))):(c!==yp&&(i=Error(r(423),{cause:c}),Al(Hn(i,s))),a=a.current.alternate,a.flags|=65536,m&=-m,a.lanes|=m,c=Hn(c,s),m=Wp(a.stateNode,c,m),Cp(a,m),bt!==4&&(bt=2)),!1;var v=Error(r(520),{cause:c});if(v=Hn(v,s),Kl===null?Kl=[v]:Kl.push(v),bt!==4&&(bt=2),i===null)return!0;c=Hn(c,s),s=i;do{switch(s.tag){case 3:return s.flags|=65536,a=m&-m,s.lanes|=a,a=Wp(s.stateNode,c,a),Cp(s,a),!1;case 1:if(i=s.type,v=s.stateNode,(s.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Na===null||!Na.has(v))))return s.flags|=65536,m&=-m,s.lanes|=m,m=Zx(m),Qx(m,a,s,c),Cp(s,m),!1}s=s.return}while(s!==null);return!1}var Jx=Error(r(461)),Lt=!1;function Kt(a,i,s,c){i.child=a===null?Hx(i,null,s,c):bo(i,a.child,s,c)}function e1(a,i,s,c,m){s=s.render;var v=i.ref;if("ref"in c){var j={};for(var C in c)C!=="ref"&&(j[C]=c[C])}else j=c;return yi(i),c=Dp(a,i,s,j,v,m),C=zp(),a!==null&&!Lt?(Rp(a,i,m),Xr(a,i,m)):(Ye&&C&&gp(i),i.flags|=1,Kt(a,i,c,m),i.child)}function t1(a,i,s,c,m){if(a===null){var v=s.type;return typeof v=="function"&&!pp(v)&&v.defaultProps===void 0&&s.compare===null?(i.tag=15,i.type=v,n1(a,i,v,c,m)):(a=vu(s.type,null,c,i,i.mode,m),a.ref=i.ref,a.return=i,i.child=a)}if(v=a.child,!ah(a,m)){var j=v.memoizedProps;if(s=s.compare,s=s!==null?s:xl,s(j,c)&&a.ref===i.ref)return Xr(a,i,m)}return i.flags|=1,a=Ur(v,c),a.ref=i.ref,a.return=i,i.child=a}function n1(a,i,s,c,m){if(a!==null){var v=a.memoizedProps;if(xl(v,c)&&a.ref===i.ref)if(Lt=!1,i.pendingProps=c=v,ah(a,m))(a.flags&131072)!==0&&(Lt=!0);else return i.lanes=a.lanes,Xr(a,i,m)}return Zp(a,i,s,c,m)}function r1(a,i,s){var c=i.pendingProps,m=c.children,v=a!==null?a.memoizedState:null;if(c.mode==="hidden"){if((i.flags&128)!==0){if(c=v!==null?v.baseLanes|s:s,a!==null){for(m=i.child=a.child,v=0;m!==null;)v=v|m.lanes|m.childLanes,m=m.sibling;i.childLanes=v&~c}else i.childLanes=0,i.child=null;return a1(a,i,c,s)}if((s&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},a!==null&&Su(i,v!==null?v.cachePool:null),v!==null?nx(i,v):Mp(),Yx(i);else return i.lanes=i.childLanes=536870912,a1(a,i,v!==null?v.baseLanes|s:s,s)}else v!==null?(Su(i,v.cachePool),nx(i,v),Ma(),i.memoizedState=null):(a!==null&&Su(i,null),Mp(),Ma());return Kt(a,i,m,s),i.child}function a1(a,i,s,c){var m=Ap();return m=m===null?null:{parent:kt._currentValue,pool:m},i.memoizedState={baseLanes:s,cachePool:m},a!==null&&Su(i,null),Mp(),Yx(i),a!==null&&Ol(a,i,c,!0),null}function Bu(a,i){var s=i.ref;if(s===null)a!==null&&a.ref!==null&&(i.flags|=4194816);else{if(typeof s!="function"&&typeof s!="object")throw Error(r(284));(a===null||a.ref!==s)&&(i.flags|=4194816)}}function Zp(a,i,s,c,m){return yi(i),s=Dp(a,i,s,c,void 0,m),c=zp(),a!==null&&!Lt?(Rp(a,i,m),Xr(a,i,m)):(Ye&&c&&gp(i),i.flags|=1,Kt(a,i,s,m),i.child)}function i1(a,i,s,c,m,v){return yi(i),i.updateQueue=null,s=ax(i,c,s,m),rx(a),c=zp(),a!==null&&!Lt?(Rp(a,i,v),Xr(a,i,v)):(Ye&&c&&gp(i),i.flags|=1,Kt(a,i,s,v),i.child)}function o1(a,i,s,c,m){if(yi(i),i.stateNode===null){var v=so,j=s.contextType;typeof j=="object"&&j!==null&&(v=en(j)),v=new s(c,v),i.memoizedState=v.state!==null&&v.state!==void 0?v.state:null,v.updater=Fp,i.stateNode=v,v._reactInternals=i,v=i.stateNode,v.props=c,v.state=i.memoizedState,v.refs={},jp(i),j=s.contextType,v.context=typeof j=="object"&&j!==null?en(j):so,v.state=i.memoizedState,j=s.getDerivedStateFromProps,typeof j=="function"&&(Vp(i,s,j,c),v.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof v.getSnapshotBeforeUpdate=="function"||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(j=v.state,typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount(),j!==v.state&&Fp.enqueueReplaceState(v,v.state,null),Pl(i,c,v,m),_l(),v.state=i.memoizedState),typeof v.componentDidMount=="function"&&(i.flags|=4194308),c=!0}else if(a===null){v=i.stateNode;var C=i.memoizedProps,D=wi(s,C);v.props=D;var U=v.context,Z=s.contextType;j=so,typeof Z=="object"&&Z!==null&&(j=en(Z));var J=s.getDerivedStateFromProps;Z=typeof J=="function"||typeof v.getSnapshotBeforeUpdate=="function",C=i.pendingProps!==C,Z||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(C||U!==j)&&Gx(i,v,c,j),Oa=!1;var I=i.memoizedState;v.state=I,Pl(i,c,v,m),_l(),U=i.memoizedState,C||I!==U||Oa?(typeof J=="function"&&(Vp(i,s,J,c),U=i.memoizedState),(D=Oa||Kx(i,s,D,c,I,U,j))?(Z||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount()),typeof v.componentDidMount=="function"&&(i.flags|=4194308)):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=U),v.props=c,v.state=U,v.context=j,c=D):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{v=i.stateNode,Tp(a,i),j=i.memoizedProps,Z=wi(s,j),v.props=Z,J=i.pendingProps,I=v.context,U=s.contextType,D=so,typeof U=="object"&&U!==null&&(D=en(U)),C=s.getDerivedStateFromProps,(U=typeof C=="function"||typeof v.getSnapshotBeforeUpdate=="function")||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(j!==J||I!==D)&&Gx(i,v,c,D),Oa=!1,I=i.memoizedState,v.state=I,Pl(i,c,v,m),_l();var q=i.memoizedState;j!==J||I!==q||Oa||a!==null&&a.dependencies!==null&&xu(a.dependencies)?(typeof C=="function"&&(Vp(i,s,C,c),q=i.memoizedState),(Z=Oa||Kx(i,s,Z,c,I,q,D)||a!==null&&a.dependencies!==null&&xu(a.dependencies))?(U||typeof v.UNSAFE_componentWillUpdate!="function"&&typeof v.componentWillUpdate!="function"||(typeof v.componentWillUpdate=="function"&&v.componentWillUpdate(c,q,D),typeof v.UNSAFE_componentWillUpdate=="function"&&v.UNSAFE_componentWillUpdate(c,q,D)),typeof v.componentDidUpdate=="function"&&(i.flags|=4),typeof v.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof v.componentDidUpdate!="function"||j===a.memoizedProps&&I===a.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||j===a.memoizedProps&&I===a.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=q),v.props=c,v.state=q,v.context=D,c=Z):(typeof v.componentDidUpdate!="function"||j===a.memoizedProps&&I===a.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||j===a.memoizedProps&&I===a.memoizedState||(i.flags|=1024),c=!1)}return v=c,Bu(a,i),c=(i.flags&128)!==0,v||c?(v=i.stateNode,s=c&&typeof s.getDerivedStateFromError!="function"?null:v.render(),i.flags|=1,a!==null&&c?(i.child=bo(i,a.child,null,m),i.child=bo(i,null,s,m)):Kt(a,i,s,m),i.memoizedState=v.state,a=i.child):a=Xr(a,i,m),a}function l1(a,i,s,c){return El(),i.flags|=256,Kt(a,i,s,c),i.child}var Qp={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Jp(a){return{baseLanes:a,cachePool:Vb()}}function eh(a,i,s){return a=a!==null?a.childLanes&~s:0,i&&(a|=Vn),a}function s1(a,i,s){var c=i.pendingProps,m=!1,v=(i.flags&128)!==0,j;if((j=v)||(j=a!==null&&a.memoizedState===null?!1:(Mt.current&2)!==0),j&&(m=!0,i.flags&=-129),j=(i.flags&32)!==0,i.flags&=-33,a===null){if(Ye){if(m?ka(i):Ma(),Ye){var C=yt,D;if(D=C){e:{for(D=C,C=wr;D.nodeType!==8;){if(!C){C=null;break e}if(D=ur(D.nextSibling),D===null){C=null;break e}}C=D}C!==null?(i.memoizedState={dehydrated:C,treeContext:pi!==null?{id:Ir,overflow:qr}:null,retryLane:536870912,hydrationErrors:null},D=On(18,null,null,0),D.stateNode=C,D.return=i,i.child=D,an=i,yt=null,D=!0):D=!1}D||gi(i)}if(C=i.memoizedState,C!==null&&(C=C.dehydrated,C!==null))return $h(C)?i.lanes=32:i.lanes=536870912,null;Gr(i)}return C=c.children,c=c.fallback,m?(Ma(),m=i.mode,C=Uu({mode:"hidden",children:C},m),c=di(c,m,s,null),C.return=i,c.return=i,C.sibling=c,i.child=C,m=i.child,m.memoizedState=Jp(s),m.childLanes=eh(a,j,s),i.memoizedState=Qp,c):(ka(i),th(i,C))}if(D=a.memoizedState,D!==null&&(C=D.dehydrated,C!==null)){if(v)i.flags&256?(ka(i),i.flags&=-257,i=nh(a,i,s)):i.memoizedState!==null?(Ma(),i.child=a.child,i.flags|=128,i=null):(Ma(),m=c.fallback,C=i.mode,c=Uu({mode:"visible",children:c.children},C),m=di(m,C,s,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,bo(i,a.child,null,s),c=i.child,c.memoizedState=Jp(s),c.childLanes=eh(a,j,s),i.memoizedState=Qp,i=m);else if(ka(i),$h(C)){if(j=C.nextSibling&&C.nextSibling.dataset,j)var U=j.dgst;j=U,c=Error(r(419)),c.stack="",c.digest=j,Al({value:c,source:null,stack:null}),i=nh(a,i,s)}else if(Lt||Ol(a,i,s,!1),j=(s&a.childLanes)!==0,Lt||j){if(j=it,j!==null&&(c=s&-s,c=(c&42)!==0?1:Ld(c),c=(c&(j.suspendedLanes|s))!==0?0:c,c!==0&&c!==D.retryLane))throw D.retryLane=c,lo(a,c),Mn(j,a,c),Jx;C.data==="$?"||xh(),i=nh(a,i,s)}else C.data==="$?"?(i.flags|=192,i.child=a.child,i=null):(a=D.treeContext,yt=ur(C.nextSibling),an=i,Ye=!0,mi=null,wr=!1,a!==null&&(Kn[Gn++]=Ir,Kn[Gn++]=qr,Kn[Gn++]=pi,Ir=a.id,qr=a.overflow,pi=i),i=th(i,c.children),i.flags|=4096);return i}return m?(Ma(),m=c.fallback,C=i.mode,D=a.child,U=D.sibling,c=Ur(D,{mode:"hidden",children:c.children}),c.subtreeFlags=D.subtreeFlags&65011712,U!==null?m=Ur(U,m):(m=di(m,C,s,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,C=a.child.memoizedState,C===null?C=Jp(s):(D=C.cachePool,D!==null?(U=kt._currentValue,D=D.parent!==U?{parent:U,pool:U}:D):D=Vb(),C={baseLanes:C.baseLanes|s,cachePool:D}),m.memoizedState=C,m.childLanes=eh(a,j,s),i.memoizedState=Qp,c):(ka(i),s=a.child,a=s.sibling,s=Ur(s,{mode:"visible",children:c.children}),s.return=i,s.sibling=null,a!==null&&(j=i.deletions,j===null?(i.deletions=[a],i.flags|=16):j.push(a)),i.child=s,i.memoizedState=null,s)}function th(a,i){return i=Uu({mode:"visible",children:i},a.mode),i.return=a,a.child=i}function Uu(a,i){return a=On(22,a,null,i),a.lanes=0,a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},a}function nh(a,i,s){return bo(i,a.child,null,s),a=th(i,i.pendingProps.children),a.flags|=2,i.memoizedState=null,a}function u1(a,i,s){a.lanes|=i;var c=a.alternate;c!==null&&(c.lanes|=i),xp(a.return,i,s)}function rh(a,i,s,c,m){var v=a.memoizedState;v===null?a.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:s,tailMode:m}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=c,v.tail=s,v.tailMode=m)}function c1(a,i,s){var c=i.pendingProps,m=c.revealOrder,v=c.tail;if(Kt(a,i,c.children,s),c=Mt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(a!==null&&(a.flags&128)!==0)e:for(a=i.child;a!==null;){if(a.tag===13)a.memoizedState!==null&&u1(a,s,i);else if(a.tag===19)u1(a,s,i);else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break e;for(;a.sibling===null;){if(a.return===null||a.return===i)break e;a=a.return}a.sibling.return=a.return,a=a.sibling}c&=1}switch(Me(Mt,c),m){case"forwards":for(s=i.child,m=null;s!==null;)a=s.alternate,a!==null&&Nu(a)===null&&(m=s),s=s.sibling;s=m,s===null?(m=i.child,i.child=null):(m=s.sibling,s.sibling=null),rh(i,!1,m,s,v);break;case"backwards":for(s=null,m=i.child,i.child=null;m!==null;){if(a=m.alternate,a!==null&&Nu(a)===null){i.child=m;break}a=m.sibling,m.sibling=s,s=m,m=a}rh(i,!0,s,null,v);break;case"together":rh(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Xr(a,i,s){if(a!==null&&(i.dependencies=a.dependencies),Ra|=i.lanes,(s&i.childLanes)===0)if(a!==null){if(Ol(a,i,s,!1),(s&i.childLanes)===0)return null}else return null;if(a!==null&&i.child!==a.child)throw Error(r(153));if(i.child!==null){for(a=i.child,s=Ur(a,a.pendingProps),i.child=s,s.return=i;a.sibling!==null;)a=a.sibling,s=s.sibling=Ur(a,a.pendingProps),s.return=i;s.sibling=null}return i.child}function ah(a,i){return(a.lanes&i)!==0?!0:(a=a.dependencies,!!(a!==null&&xu(a)))}function j3(a,i,s){switch(i.tag){case 3:Un(i,i.stateNode.containerInfo),Aa(i,kt,a.memoizedState.cache),El();break;case 27:case 5:Ce(i);break;case 4:Un(i,i.stateNode.containerInfo);break;case 10:Aa(i,i.type,i.memoizedProps.value);break;case 13:var c=i.memoizedState;if(c!==null)return c.dehydrated!==null?(ka(i),i.flags|=128,null):(s&i.child.childLanes)!==0?s1(a,i,s):(ka(i),a=Xr(a,i,s),a!==null?a.sibling:null);ka(i);break;case 19:var m=(a.flags&128)!==0;if(c=(s&i.childLanes)!==0,c||(Ol(a,i,s,!1),c=(s&i.childLanes)!==0),m){if(c)return c1(a,i,s);i.flags|=128}if(m=i.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Me(Mt,Mt.current),c)break;return null;case 22:case 23:return i.lanes=0,r1(a,i,s);case 24:Aa(i,kt,a.memoizedState.cache)}return Xr(a,i,s)}function f1(a,i,s){if(a!==null)if(a.memoizedProps!==i.pendingProps)Lt=!0;else{if(!ah(a,s)&&(i.flags&128)===0)return Lt=!1,j3(a,i,s);Lt=(a.flags&131072)!==0}else Lt=!1,Ye&&(i.flags&1048576)!==0&&Ib(i,bu,i.index);switch(i.lanes=0,i.tag){case 16:e:{a=i.pendingProps;var c=i.elementType,m=c._init;if(c=m(c._payload),i.type=c,typeof c=="function")pp(c)?(a=wi(c,a),i.tag=1,i=o1(null,i,c,a,s)):(i.tag=0,i=Zp(null,i,c,a,s));else{if(c!=null){if(m=c.$$typeof,m===P){i.tag=11,i=e1(null,i,c,a,s);break e}else if(m===N){i.tag=14,i=t1(null,i,c,a,s);break e}}throw i=fe(c)||c,Error(r(306,i,""))}}return i;case 0:return Zp(a,i,i.type,i.pendingProps,s);case 1:return c=i.type,m=wi(c,i.pendingProps),o1(a,i,c,m,s);case 3:e:{if(Un(i,i.stateNode.containerInfo),a===null)throw Error(r(387));c=i.pendingProps;var v=i.memoizedState;m=v.element,Tp(a,i),Pl(i,c,null,s);var j=i.memoizedState;if(c=j.cache,Aa(i,kt,c),c!==v.cache&&wp(i,[kt],s,!0),_l(),c=j.element,v.isDehydrated)if(v={element:c,isDehydrated:!1,cache:j.cache},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){i=l1(a,i,c,s);break e}else if(c!==m){m=Hn(Error(r(424)),i),Al(m),i=l1(a,i,c,s);break e}else{switch(a=i.stateNode.containerInfo,a.nodeType){case 9:a=a.body;break;default:a=a.nodeName==="HTML"?a.ownerDocument.body:a}for(yt=ur(a.firstChild),an=i,Ye=!0,mi=null,wr=!0,s=Hx(i,null,c,s),i.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling}else{if(El(),c===m){i=Xr(a,i,s);break e}Kt(a,i,c,s)}i=i.child}return i;case 26:return Bu(a,i),a===null?(s=mw(i.type,null,i.pendingProps,null))?i.memoizedState=s:Ye||(s=i.type,a=i.pendingProps,c=ec(At.current).createElement(s),c[Jt]=i,c[pn]=a,Xt(c,s,a),$t(c),i.stateNode=c):i.memoizedState=mw(i.type,a.memoizedProps,i.pendingProps,a.memoizedState),null;case 27:return Ce(i),a===null&&Ye&&(c=i.stateNode=dw(i.type,i.pendingProps,At.current),an=i,wr=!0,m=yt,Ba(i.type)?(Lh=m,yt=ur(c.firstChild)):yt=m),Kt(a,i,i.pendingProps.children,s),Bu(a,i),a===null&&(i.flags|=4194304),i.child;case 5:return a===null&&Ye&&((m=c=yt)&&(c=e4(c,i.type,i.pendingProps,wr),c!==null?(i.stateNode=c,an=i,yt=ur(c.firstChild),wr=!1,m=!0):m=!1),m||gi(i)),Ce(i),m=i.type,v=i.pendingProps,j=a!==null?a.memoizedProps:null,c=v.children,zh(m,v)?c=null:j!==null&&zh(m,j)&&(i.flags|=32),i.memoizedState!==null&&(m=Dp(a,i,y3,null,null,s),es._currentValue=m),Bu(a,i),Kt(a,i,c,s),i.child;case 6:return a===null&&Ye&&((a=s=yt)&&(s=t4(s,i.pendingProps,wr),s!==null?(i.stateNode=s,an=i,yt=null,a=!0):a=!1),a||gi(i)),null;case 13:return s1(a,i,s);case 4:return Un(i,i.stateNode.containerInfo),c=i.pendingProps,a===null?i.child=bo(i,null,c,s):Kt(a,i,c,s),i.child;case 11:return e1(a,i,i.type,i.pendingProps,s);case 7:return Kt(a,i,i.pendingProps,s),i.child;case 8:return Kt(a,i,i.pendingProps.children,s),i.child;case 12:return Kt(a,i,i.pendingProps.children,s),i.child;case 10:return c=i.pendingProps,Aa(i,i.type,c.value),Kt(a,i,c.children,s),i.child;case 9:return m=i.type._context,c=i.pendingProps.children,yi(i),m=en(m),c=c(m),i.flags|=1,Kt(a,i,c,s),i.child;case 14:return t1(a,i,i.type,i.pendingProps,s);case 15:return n1(a,i,i.type,i.pendingProps,s);case 19:return c1(a,i,s);case 31:return c=i.pendingProps,s=i.mode,c={mode:c.mode,children:c.children},a===null?(s=Uu(c,s),s.ref=i.ref,i.child=s,s.return=i,i=s):(s=Ur(a.child,c),s.ref=i.ref,i.child=s,s.return=i,i=s),i;case 22:return r1(a,i,s);case 24:return yi(i),c=en(kt),a===null?(m=Ap(),m===null&&(m=it,v=Sp(),m.pooledCache=v,v.refCount++,v!==null&&(m.pooledCacheLanes|=s),m=v),i.memoizedState={parent:c,cache:m},jp(i),Aa(i,kt,m)):((a.lanes&s)!==0&&(Tp(a,i),Pl(i,null,null,s),_l()),m=a.memoizedState,v=i.memoizedState,m.parent!==c?(m={parent:c,cache:c},i.memoizedState=m,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=m),Aa(i,kt,c)):(c=v.cache,Aa(i,kt,c),c!==m.cache&&wp(i,[kt],s,!0))),Kt(a,i,i.pendingProps.children,s),i.child;case 29:throw i.pendingProps}throw Error(r(156,i.tag))}function Vr(a){a.flags|=4}function d1(a,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)a.flags&=-16777217;else if(a.flags|=16777216,!xw(i)){if(i=Xn.current,i!==null&&((Be&4194048)===Be?Sr!==null:(Be&62914560)!==Be&&(Be&536870912)===0||i!==Sr))throw kl=Op,Fb;a.flags|=8192}}function Iu(a,i){i!==null&&(a.flags|=4),a.flags&16384&&(i=a.tag!==22?$r():536870912,a.lanes|=i,Eo|=i)}function Bl(a,i){if(!Ye)switch(a.tailMode){case"hidden":i=a.tail;for(var s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?a.tail=null:s.sibling=null;break;case"collapsed":s=a.tail;for(var c=null;s!==null;)s.alternate!==null&&(c=s),s=s.sibling;c===null?i||a.tail===null?a.tail=null:a.tail.sibling=null:c.sibling=null}}function gt(a){var i=a.alternate!==null&&a.alternate.child===a.child,s=0,c=0;if(i)for(var m=a.child;m!==null;)s|=m.lanes|m.childLanes,c|=m.subtreeFlags&65011712,c|=m.flags&65011712,m.return=a,m=m.sibling;else for(m=a.child;m!==null;)s|=m.lanes|m.childLanes,c|=m.subtreeFlags,c|=m.flags,m.return=a,m=m.sibling;return a.subtreeFlags|=c,a.childLanes=s,i}function T3(a,i,s){var c=i.pendingProps;switch(vp(i),i.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gt(i),null;case 1:return gt(i),null;case 3:return s=i.stateNode,c=null,a!==null&&(c=a.memoizedState.cache),i.memoizedState.cache!==c&&(i.flags|=2048),Yr(kt),ee(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(a===null||a.child===null)&&(Sl(i)?Vr(i):a===null||a.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Yb())),gt(i),null;case 26:return s=i.memoizedState,a===null?(Vr(i),s!==null?(gt(i),d1(i,s)):(gt(i),i.flags&=-16777217)):s?s!==a.memoizedState?(Vr(i),gt(i),d1(i,s)):(gt(i),i.flags&=-16777217):(a.memoizedProps!==c&&Vr(i),gt(i),i.flags&=-16777217),null;case 27:_e(i),s=At.current;var m=i.type;if(a!==null&&i.stateNode!=null)a.memoizedProps!==c&&Vr(i);else{if(!c){if(i.stateNode===null)throw Error(r(166));return gt(i),null}a=Le.current,Sl(i)?qb(i):(a=dw(m,c,s),i.stateNode=a,Vr(i))}return gt(i),null;case 5:if(_e(i),s=i.type,a!==null&&i.stateNode!=null)a.memoizedProps!==c&&Vr(i);else{if(!c){if(i.stateNode===null)throw Error(r(166));return gt(i),null}if(a=Le.current,Sl(i))qb(i);else{switch(m=ec(At.current),a){case 1:a=m.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=m.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=m.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=m.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=m.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof c.is=="string"?m.createElement("select",{is:c.is}):m.createElement("select"),c.multiple?a.multiple=!0:c.size&&(a.size=c.size);break;default:a=typeof c.is=="string"?m.createElement(s,{is:c.is}):m.createElement(s)}}a[Jt]=i,a[pn]=c;e:for(m=i.child;m!==null;){if(m.tag===5||m.tag===6)a.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===i)break e;for(;m.sibling===null;){if(m.return===null||m.return===i)break e;m=m.return}m.sibling.return=m.return,m=m.sibling}i.stateNode=a;e:switch(Xt(a,s,c),s){case"button":case"input":case"select":case"textarea":a=!!c.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Vr(i)}}return gt(i),i.flags&=-16777217,null;case 6:if(a&&i.stateNode!=null)a.memoizedProps!==c&&Vr(i);else{if(typeof c!="string"&&i.stateNode===null)throw Error(r(166));if(a=At.current,Sl(i)){if(a=i.stateNode,s=i.memoizedProps,c=null,m=an,m!==null)switch(m.tag){case 27:case 5:c=m.memoizedProps}a[Jt]=i,a=!!(a.nodeValue===s||c!==null&&c.suppressHydrationWarning===!0||iw(a.nodeValue,s)),a||gi(i)}else a=ec(a).createTextNode(c),a[Jt]=i,i.stateNode=a}return gt(i),null;case 13:if(c=i.memoizedState,a===null||a.memoizedState!==null&&a.memoizedState.dehydrated!==null){if(m=Sl(i),c!==null&&c.dehydrated!==null){if(a===null){if(!m)throw Error(r(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(r(317));m[Jt]=i}else El(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;gt(i),m=!1}else m=Yb(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=m),m=!0;if(!m)return i.flags&256?(Gr(i),i):(Gr(i),null)}if(Gr(i),(i.flags&128)!==0)return i.lanes=s,i;if(s=c!==null,a=a!==null&&a.memoizedState!==null,s){c=i.child,m=null,c.alternate!==null&&c.alternate.memoizedState!==null&&c.alternate.memoizedState.cachePool!==null&&(m=c.alternate.memoizedState.cachePool.pool);var v=null;c.memoizedState!==null&&c.memoizedState.cachePool!==null&&(v=c.memoizedState.cachePool.pool),v!==m&&(c.flags|=2048)}return s!==a&&s&&(i.child.flags|=8192),Iu(i,i.updateQueue),gt(i),null;case 4:return ee(),a===null&&kh(i.stateNode.containerInfo),gt(i),null;case 10:return Yr(i.type),gt(i),null;case 19:if(we(Mt),m=i.memoizedState,m===null)return gt(i),null;if(c=(i.flags&128)!==0,v=m.rendering,v===null)if(c)Bl(m,!1);else{if(bt!==0||a!==null&&(a.flags&128)!==0)for(a=i.child;a!==null;){if(v=Nu(a),v!==null){for(i.flags|=128,Bl(m,!1),a=v.updateQueue,i.updateQueue=a,Iu(i,a),i.subtreeFlags=0,a=s,s=i.child;s!==null;)Ub(s,a),s=s.sibling;return Me(Mt,Mt.current&1|2),i.child}a=a.sibling}m.tail!==null&&mt()>Yu&&(i.flags|=128,c=!0,Bl(m,!1),i.lanes=4194304)}else{if(!c)if(a=Nu(v),a!==null){if(i.flags|=128,c=!0,a=a.updateQueue,i.updateQueue=a,Iu(i,a),Bl(m,!0),m.tail===null&&m.tailMode==="hidden"&&!v.alternate&&!Ye)return gt(i),null}else 2*mt()-m.renderingStartTime>Yu&&s!==536870912&&(i.flags|=128,c=!0,Bl(m,!1),i.lanes=4194304);m.isBackwards?(v.sibling=i.child,i.child=v):(a=m.last,a!==null?a.sibling=v:i.child=v,m.last=v)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=mt(),i.sibling=null,a=Mt.current,Me(Mt,c?a&1|2:a&1),i):(gt(i),null);case 22:case 23:return Gr(i),_p(),c=i.memoizedState!==null,a!==null?a.memoizedState!==null!==c&&(i.flags|=8192):c&&(i.flags|=8192),c?(s&536870912)!==0&&(i.flags&128)===0&&(gt(i),i.subtreeFlags&6&&(i.flags|=8192)):gt(i),s=i.updateQueue,s!==null&&Iu(i,s.retryQueue),s=null,a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(s=a.memoizedState.cachePool.pool),c=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(c=i.memoizedState.cachePool.pool),c!==s&&(i.flags|=2048),a!==null&&we(bi),null;case 24:return s=null,a!==null&&(s=a.memoizedState.cache),i.memoizedState.cache!==s&&(i.flags|=2048),Yr(kt),gt(i),null;case 25:return null;case 30:return null}throw Error(r(156,i.tag))}function C3(a,i){switch(vp(i),i.tag){case 1:return a=i.flags,a&65536?(i.flags=a&-65537|128,i):null;case 3:return Yr(kt),ee(),a=i.flags,(a&65536)!==0&&(a&128)===0?(i.flags=a&-65537|128,i):null;case 26:case 27:case 5:return _e(i),null;case 13:if(Gr(i),a=i.memoizedState,a!==null&&a.dehydrated!==null){if(i.alternate===null)throw Error(r(340));El()}return a=i.flags,a&65536?(i.flags=a&-65537|128,i):null;case 19:return we(Mt),null;case 4:return ee(),null;case 10:return Yr(i.type),null;case 22:case 23:return Gr(i),_p(),a!==null&&we(bi),a=i.flags,a&65536?(i.flags=a&-65537|128,i):null;case 24:return Yr(kt),null;case 25:return null;default:return null}}function p1(a,i){switch(vp(i),i.tag){case 3:Yr(kt),ee();break;case 26:case 27:case 5:_e(i);break;case 4:ee();break;case 13:Gr(i);break;case 19:we(Mt);break;case 10:Yr(i.type);break;case 22:case 23:Gr(i),_p(),a!==null&&we(bi);break;case 24:Yr(kt)}}function Ul(a,i){try{var s=i.updateQueue,c=s!==null?s.lastEffect:null;if(c!==null){var m=c.next;s=m;do{if((s.tag&a)===a){c=void 0;var v=s.create,j=s.inst;c=v(),j.destroy=c}s=s.next}while(s!==m)}}catch(C){rt(i,i.return,C)}}function _a(a,i,s){try{var c=i.updateQueue,m=c!==null?c.lastEffect:null;if(m!==null){var v=m.next;c=v;do{if((c.tag&a)===a){var j=c.inst,C=j.destroy;if(C!==void 0){j.destroy=void 0,m=i;var D=s,U=C;try{U()}catch(Z){rt(m,D,Z)}}}c=c.next}while(c!==v)}}catch(Z){rt(i,i.return,Z)}}function h1(a){var i=a.updateQueue;if(i!==null){var s=a.stateNode;try{tx(i,s)}catch(c){rt(a,a.return,c)}}}function m1(a,i,s){s.props=wi(a.type,a.memoizedProps),s.state=a.memoizedState;try{s.componentWillUnmount()}catch(c){rt(a,i,c)}}function Il(a,i){try{var s=a.ref;if(s!==null){switch(a.tag){case 26:case 27:case 5:var c=a.stateNode;break;case 30:c=a.stateNode;break;default:c=a.stateNode}typeof s=="function"?a.refCleanup=s(c):s.current=c}}catch(m){rt(a,i,m)}}function Er(a,i){var s=a.ref,c=a.refCleanup;if(s!==null)if(typeof c=="function")try{c()}catch(m){rt(a,i,m)}finally{a.refCleanup=null,a=a.alternate,a!=null&&(a.refCleanup=null)}else if(typeof s=="function")try{s(null)}catch(m){rt(a,i,m)}else s.current=null}function g1(a){var i=a.type,s=a.memoizedProps,c=a.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":s.autoFocus&&c.focus();break e;case"img":s.src?c.src=s.src:s.srcSet&&(c.srcset=s.srcSet)}}catch(m){rt(a,a.return,m)}}function ih(a,i,s){try{var c=a.stateNode;F3(c,a.type,s,i),c[pn]=i}catch(m){rt(a,a.return,m)}}function v1(a){return a.tag===5||a.tag===3||a.tag===26||a.tag===27&&Ba(a.type)||a.tag===4}function oh(a){e:for(;;){for(;a.sibling===null;){if(a.return===null||v1(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;a.tag!==5&&a.tag!==6&&a.tag!==18;){if(a.tag===27&&Ba(a.type)||a.flags&2||a.child===null||a.tag===4)continue e;a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}function lh(a,i,s){var c=a.tag;if(c===5||c===6)a=a.stateNode,i?(s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s).insertBefore(a,i):(i=s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s,i.appendChild(a),s=s._reactRootContainer,s!=null||i.onclick!==null||(i.onclick=Ju));else if(c!==4&&(c===27&&Ba(a.type)&&(s=a.stateNode,i=null),a=a.child,a!==null))for(lh(a,i,s),a=a.sibling;a!==null;)lh(a,i,s),a=a.sibling}function qu(a,i,s){var c=a.tag;if(c===5||c===6)a=a.stateNode,i?s.insertBefore(a,i):s.appendChild(a);else if(c!==4&&(c===27&&Ba(a.type)&&(s=a.stateNode),a=a.child,a!==null))for(qu(a,i,s),a=a.sibling;a!==null;)qu(a,i,s),a=a.sibling}function y1(a){var i=a.stateNode,s=a.memoizedProps;try{for(var c=a.type,m=i.attributes;m.length;)i.removeAttributeNode(m[0]);Xt(i,c,s),i[Jt]=a,i[pn]=s}catch(v){rt(a,a.return,v)}}var Fr=!1,St=!1,sh=!1,b1=typeof WeakSet=="function"?WeakSet:Set,Bt=null;function k3(a,i){if(a=a.containerInfo,Ph=oc,a=Mb(a),op(a)){if("selectionStart"in a)var s={start:a.selectionStart,end:a.selectionEnd};else e:{s=(s=a.ownerDocument)&&s.defaultView||window;var c=s.getSelection&&s.getSelection();if(c&&c.rangeCount!==0){s=c.anchorNode;var m=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{s.nodeType,v.nodeType}catch{s=null;break e}var j=0,C=-1,D=-1,U=0,Z=0,J=a,I=null;t:for(;;){for(var q;J!==s||m!==0&&J.nodeType!==3||(C=j+m),J!==v||c!==0&&J.nodeType!==3||(D=j+c),J.nodeType===3&&(j+=J.nodeValue.length),(q=J.firstChild)!==null;)I=J,J=q;for(;;){if(J===a)break t;if(I===s&&++U===m&&(C=j),I===v&&++Z===c&&(D=j),(q=J.nextSibling)!==null)break;J=I,I=J.parentNode}J=q}s=C===-1||D===-1?null:{start:C,end:D}}else s=null}s=s||{start:0,end:0}}else s=null;for(Dh={focusedElem:a,selectionRange:s},oc=!1,Bt=i;Bt!==null;)if(i=Bt,a=i.child,(i.subtreeFlags&1024)!==0&&a!==null)a.return=i,Bt=a;else for(;Bt!==null;){switch(i=Bt,v=i.alternate,a=i.flags,i.tag){case 0:break;case 11:case 15:break;case 1:if((a&1024)!==0&&v!==null){a=void 0,s=i,m=v.memoizedProps,v=v.memoizedState,c=s.stateNode;try{var Te=wi(s.type,m,s.elementType===s.type);a=c.getSnapshotBeforeUpdate(Te,v),c.__reactInternalSnapshotBeforeUpdate=a}catch(Ee){rt(s,s.return,Ee)}}break;case 3:if((a&1024)!==0){if(a=i.stateNode.containerInfo,s=a.nodeType,s===9)Nh(a);else if(s===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Nh(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((a&1024)!==0)throw Error(r(163))}if(a=i.sibling,a!==null){a.return=i.return,Bt=a;break}Bt=i.return}}function x1(a,i,s){var c=s.flags;switch(s.tag){case 0:case 11:case 15:Pa(a,s),c&4&&Ul(5,s);break;case 1:if(Pa(a,s),c&4)if(a=s.stateNode,i===null)try{a.componentDidMount()}catch(j){rt(s,s.return,j)}else{var m=wi(s.type,i.memoizedProps);i=i.memoizedState;try{a.componentDidUpdate(m,i,a.__reactInternalSnapshotBeforeUpdate)}catch(j){rt(s,s.return,j)}}c&64&&h1(s),c&512&&Il(s,s.return);break;case 3:if(Pa(a,s),c&64&&(a=s.updateQueue,a!==null)){if(i=null,s.child!==null)switch(s.child.tag){case 27:case 5:i=s.child.stateNode;break;case 1:i=s.child.stateNode}try{tx(a,i)}catch(j){rt(s,s.return,j)}}break;case 27:i===null&&c&4&&y1(s);case 26:case 5:Pa(a,s),i===null&&c&4&&g1(s),c&512&&Il(s,s.return);break;case 12:Pa(a,s);break;case 13:Pa(a,s),c&4&&E1(a,s),c&64&&(a=s.memoizedState,a!==null&&(a=a.dehydrated,a!==null&&(s=L3.bind(null,s),n4(a,s))));break;case 22:if(c=s.memoizedState!==null||Fr,!c){i=i!==null&&i.memoizedState!==null||St,m=Fr;var v=St;Fr=c,(St=i)&&!v?Da(a,s,(s.subtreeFlags&8772)!==0):Pa(a,s),Fr=m,St=v}break;case 30:break;default:Pa(a,s)}}function w1(a){var i=a.alternate;i!==null&&(a.alternate=null,w1(i)),a.child=null,a.deletions=null,a.sibling=null,a.tag===5&&(i=a.stateNode,i!==null&&Id(i)),a.stateNode=null,a.return=null,a.dependencies=null,a.memoizedProps=null,a.memoizedState=null,a.pendingProps=null,a.stateNode=null,a.updateQueue=null}var ct=null,gn=!1;function Wr(a,i,s){for(s=s.child;s!==null;)S1(a,i,s),s=s.sibling}function S1(a,i,s){if(xe&&typeof xe.onCommitFiberUnmount=="function")try{xe.onCommitFiberUnmount(de,s)}catch{}switch(s.tag){case 26:St||Er(s,i),Wr(a,i,s),s.memoizedState?s.memoizedState.count--:s.stateNode&&(s=s.stateNode,s.parentNode.removeChild(s));break;case 27:St||Er(s,i);var c=ct,m=gn;Ba(s.type)&&(ct=s.stateNode,gn=!1),Wr(a,i,s),Wl(s.stateNode),ct=c,gn=m;break;case 5:St||Er(s,i);case 6:if(c=ct,m=gn,ct=null,Wr(a,i,s),ct=c,gn=m,ct!==null)if(gn)try{(ct.nodeType===9?ct.body:ct.nodeName==="HTML"?ct.ownerDocument.body:ct).removeChild(s.stateNode)}catch(v){rt(s,i,v)}else try{ct.removeChild(s.stateNode)}catch(v){rt(s,i,v)}break;case 18:ct!==null&&(gn?(a=ct,cw(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,s.stateNode),as(a)):cw(ct,s.stateNode));break;case 4:c=ct,m=gn,ct=s.stateNode.containerInfo,gn=!0,Wr(a,i,s),ct=c,gn=m;break;case 0:case 11:case 14:case 15:St||_a(2,s,i),St||_a(4,s,i),Wr(a,i,s);break;case 1:St||(Er(s,i),c=s.stateNode,typeof c.componentWillUnmount=="function"&&m1(s,i,c)),Wr(a,i,s);break;case 21:Wr(a,i,s);break;case 22:St=(c=St)||s.memoizedState!==null,Wr(a,i,s),St=c;break;default:Wr(a,i,s)}}function E1(a,i){if(i.memoizedState===null&&(a=i.alternate,a!==null&&(a=a.memoizedState,a!==null&&(a=a.dehydrated,a!==null))))try{as(a)}catch(s){rt(i,i.return,s)}}function M3(a){switch(a.tag){case 13:case 19:var i=a.stateNode;return i===null&&(i=a.stateNode=new b1),i;case 22:return a=a.stateNode,i=a._retryCache,i===null&&(i=a._retryCache=new b1),i;default:throw Error(r(435,a.tag))}}function uh(a,i){var s=M3(a);i.forEach(function(c){var m=B3.bind(null,a,c);s.has(c)||(s.add(c),c.then(m,m))})}function jn(a,i){var s=i.deletions;if(s!==null)for(var c=0;c<s.length;c++){var m=s[c],v=a,j=i,C=j;e:for(;C!==null;){switch(C.tag){case 27:if(Ba(C.type)){ct=C.stateNode,gn=!1;break e}break;case 5:ct=C.stateNode,gn=!1;break e;case 3:case 4:ct=C.stateNode.containerInfo,gn=!0;break e}C=C.return}if(ct===null)throw Error(r(160));S1(v,j,m),ct=null,gn=!1,v=m.alternate,v!==null&&(v.return=null),m.return=null}if(i.subtreeFlags&13878)for(i=i.child;i!==null;)A1(i,a),i=i.sibling}var sr=null;function A1(a,i){var s=a.alternate,c=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:jn(i,a),Tn(a),c&4&&(_a(3,a,a.return),Ul(3,a),_a(5,a,a.return));break;case 1:jn(i,a),Tn(a),c&512&&(St||s===null||Er(s,s.return)),c&64&&Fr&&(a=a.updateQueue,a!==null&&(c=a.callbacks,c!==null&&(s=a.shared.hiddenCallbacks,a.shared.hiddenCallbacks=s===null?c:s.concat(c))));break;case 26:var m=sr;if(jn(i,a),Tn(a),c&512&&(St||s===null||Er(s,s.return)),c&4){var v=s!==null?s.memoizedState:null;if(c=a.memoizedState,s===null)if(c===null)if(a.stateNode===null){e:{c=a.type,s=a.memoizedProps,m=m.ownerDocument||m;t:switch(c){case"title":v=m.getElementsByTagName("title")[0],(!v||v[fl]||v[Jt]||v.namespaceURI==="http://www.w3.org/2000/svg"||v.hasAttribute("itemprop"))&&(v=m.createElement(c),m.head.insertBefore(v,m.querySelector("head > title"))),Xt(v,c,s),v[Jt]=a,$t(v),c=v;break e;case"link":var j=yw("link","href",m).get(c+(s.href||""));if(j){for(var C=0;C<j.length;C++)if(v=j[C],v.getAttribute("href")===(s.href==null||s.href===""?null:s.href)&&v.getAttribute("rel")===(s.rel==null?null:s.rel)&&v.getAttribute("title")===(s.title==null?null:s.title)&&v.getAttribute("crossorigin")===(s.crossOrigin==null?null:s.crossOrigin)){j.splice(C,1);break t}}v=m.createElement(c),Xt(v,c,s),m.head.appendChild(v);break;case"meta":if(j=yw("meta","content",m).get(c+(s.content||""))){for(C=0;C<j.length;C++)if(v=j[C],v.getAttribute("content")===(s.content==null?null:""+s.content)&&v.getAttribute("name")===(s.name==null?null:s.name)&&v.getAttribute("property")===(s.property==null?null:s.property)&&v.getAttribute("http-equiv")===(s.httpEquiv==null?null:s.httpEquiv)&&v.getAttribute("charset")===(s.charSet==null?null:s.charSet)){j.splice(C,1);break t}}v=m.createElement(c),Xt(v,c,s),m.head.appendChild(v);break;default:throw Error(r(468,c))}v[Jt]=a,$t(v),c=v}a.stateNode=c}else bw(m,a.type,a.stateNode);else a.stateNode=vw(m,c,a.memoizedProps);else v!==c?(v===null?s.stateNode!==null&&(s=s.stateNode,s.parentNode.removeChild(s)):v.count--,c===null?bw(m,a.type,a.stateNode):vw(m,c,a.memoizedProps)):c===null&&a.stateNode!==null&&ih(a,a.memoizedProps,s.memoizedProps)}break;case 27:jn(i,a),Tn(a),c&512&&(St||s===null||Er(s,s.return)),s!==null&&c&4&&ih(a,a.memoizedProps,s.memoizedProps);break;case 5:if(jn(i,a),Tn(a),c&512&&(St||s===null||Er(s,s.return)),a.flags&32){m=a.stateNode;try{eo(m,"")}catch(q){rt(a,a.return,q)}}c&4&&a.stateNode!=null&&(m=a.memoizedProps,ih(a,m,s!==null?s.memoizedProps:m)),c&1024&&(sh=!0);break;case 6:if(jn(i,a),Tn(a),c&4){if(a.stateNode===null)throw Error(r(162));c=a.memoizedProps,s=a.stateNode;try{s.nodeValue=c}catch(q){rt(a,a.return,q)}}break;case 3:if(rc=null,m=sr,sr=tc(i.containerInfo),jn(i,a),sr=m,Tn(a),c&4&&s!==null&&s.memoizedState.isDehydrated)try{as(i.containerInfo)}catch(q){rt(a,a.return,q)}sh&&(sh=!1,O1(a));break;case 4:c=sr,sr=tc(a.stateNode.containerInfo),jn(i,a),Tn(a),sr=c;break;case 12:jn(i,a),Tn(a);break;case 13:jn(i,a),Tn(a),a.child.flags&8192&&a.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(mh=mt()),c&4&&(c=a.updateQueue,c!==null&&(a.updateQueue=null,uh(a,c)));break;case 22:m=a.memoizedState!==null;var D=s!==null&&s.memoizedState!==null,U=Fr,Z=St;if(Fr=U||m,St=Z||D,jn(i,a),St=Z,Fr=U,Tn(a),c&8192)e:for(i=a.stateNode,i._visibility=m?i._visibility&-2:i._visibility|1,m&&(s===null||D||Fr||St||Si(a)),s=null,i=a;;){if(i.tag===5||i.tag===26){if(s===null){D=s=i;try{if(v=D.stateNode,m)j=v.style,typeof j.setProperty=="function"?j.setProperty("display","none","important"):j.display="none";else{C=D.stateNode;var J=D.memoizedProps.style,I=J!=null&&J.hasOwnProperty("display")?J.display:null;C.style.display=I==null||typeof I=="boolean"?"":(""+I).trim()}}catch(q){rt(D,D.return,q)}}}else if(i.tag===6){if(s===null){D=i;try{D.stateNode.nodeValue=m?"":D.memoizedProps}catch(q){rt(D,D.return,q)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===a)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===a)break e;for(;i.sibling===null;){if(i.return===null||i.return===a)break e;s===i&&(s=null),i=i.return}s===i&&(s=null),i.sibling.return=i.return,i=i.sibling}c&4&&(c=a.updateQueue,c!==null&&(s=c.retryQueue,s!==null&&(c.retryQueue=null,uh(a,s))));break;case 19:jn(i,a),Tn(a),c&4&&(c=a.updateQueue,c!==null&&(a.updateQueue=null,uh(a,c)));break;case 30:break;case 21:break;default:jn(i,a),Tn(a)}}function Tn(a){var i=a.flags;if(i&2){try{for(var s,c=a.return;c!==null;){if(v1(c)){s=c;break}c=c.return}if(s==null)throw Error(r(160));switch(s.tag){case 27:var m=s.stateNode,v=oh(a);qu(a,v,m);break;case 5:var j=s.stateNode;s.flags&32&&(eo(j,""),s.flags&=-33);var C=oh(a);qu(a,C,j);break;case 3:case 4:var D=s.stateNode.containerInfo,U=oh(a);lh(a,U,D);break;default:throw Error(r(161))}}catch(Z){rt(a,a.return,Z)}a.flags&=-3}i&4096&&(a.flags&=-4097)}function O1(a){if(a.subtreeFlags&1024)for(a=a.child;a!==null;){var i=a;O1(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),a=a.sibling}}function Pa(a,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)x1(a,i.alternate,i),i=i.sibling}function Si(a){for(a=a.child;a!==null;){var i=a;switch(i.tag){case 0:case 11:case 14:case 15:_a(4,i,i.return),Si(i);break;case 1:Er(i,i.return);var s=i.stateNode;typeof s.componentWillUnmount=="function"&&m1(i,i.return,s),Si(i);break;case 27:Wl(i.stateNode);case 26:case 5:Er(i,i.return),Si(i);break;case 22:i.memoizedState===null&&Si(i);break;case 30:Si(i);break;default:Si(i)}a=a.sibling}}function Da(a,i,s){for(s=s&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var c=i.alternate,m=a,v=i,j=v.flags;switch(v.tag){case 0:case 11:case 15:Da(m,v,s),Ul(4,v);break;case 1:if(Da(m,v,s),c=v,m=c.stateNode,typeof m.componentDidMount=="function")try{m.componentDidMount()}catch(U){rt(c,c.return,U)}if(c=v,m=c.updateQueue,m!==null){var C=c.stateNode;try{var D=m.shared.hiddenCallbacks;if(D!==null)for(m.shared.hiddenCallbacks=null,m=0;m<D.length;m++)ex(D[m],C)}catch(U){rt(c,c.return,U)}}s&&j&64&&h1(v),Il(v,v.return);break;case 27:y1(v);case 26:case 5:Da(m,v,s),s&&c===null&&j&4&&g1(v),Il(v,v.return);break;case 12:Da(m,v,s);break;case 13:Da(m,v,s),s&&j&4&&E1(m,v);break;case 22:v.memoizedState===null&&Da(m,v,s),Il(v,v.return);break;case 30:break;default:Da(m,v,s)}i=i.sibling}}function ch(a,i){var s=null;a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(s=a.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(a!=null&&a.refCount++,s!=null&&jl(s))}function fh(a,i){a=null,i.alternate!==null&&(a=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==a&&(i.refCount++,a!=null&&jl(a))}function Ar(a,i,s,c){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)j1(a,i,s,c),i=i.sibling}function j1(a,i,s,c){var m=i.flags;switch(i.tag){case 0:case 11:case 15:Ar(a,i,s,c),m&2048&&Ul(9,i);break;case 1:Ar(a,i,s,c);break;case 3:Ar(a,i,s,c),m&2048&&(a=null,i.alternate!==null&&(a=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==a&&(i.refCount++,a!=null&&jl(a)));break;case 12:if(m&2048){Ar(a,i,s,c),a=i.stateNode;try{var v=i.memoizedProps,j=v.id,C=v.onPostCommit;typeof C=="function"&&C(j,i.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(D){rt(i,i.return,D)}}else Ar(a,i,s,c);break;case 13:Ar(a,i,s,c);break;case 23:break;case 22:v=i.stateNode,j=i.alternate,i.memoizedState!==null?v._visibility&2?Ar(a,i,s,c):ql(a,i):v._visibility&2?Ar(a,i,s,c):(v._visibility|=2,xo(a,i,s,c,(i.subtreeFlags&10256)!==0)),m&2048&&ch(j,i);break;case 24:Ar(a,i,s,c),m&2048&&fh(i.alternate,i);break;default:Ar(a,i,s,c)}}function xo(a,i,s,c,m){for(m=m&&(i.subtreeFlags&10256)!==0,i=i.child;i!==null;){var v=a,j=i,C=s,D=c,U=j.flags;switch(j.tag){case 0:case 11:case 15:xo(v,j,C,D,m),Ul(8,j);break;case 23:break;case 22:var Z=j.stateNode;j.memoizedState!==null?Z._visibility&2?xo(v,j,C,D,m):ql(v,j):(Z._visibility|=2,xo(v,j,C,D,m)),m&&U&2048&&ch(j.alternate,j);break;case 24:xo(v,j,C,D,m),m&&U&2048&&fh(j.alternate,j);break;default:xo(v,j,C,D,m)}i=i.sibling}}function ql(a,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var s=a,c=i,m=c.flags;switch(c.tag){case 22:ql(s,c),m&2048&&ch(c.alternate,c);break;case 24:ql(s,c),m&2048&&fh(c.alternate,c);break;default:ql(s,c)}i=i.sibling}}var Hl=8192;function wo(a){if(a.subtreeFlags&Hl)for(a=a.child;a!==null;)T1(a),a=a.sibling}function T1(a){switch(a.tag){case 26:wo(a),a.flags&Hl&&a.memoizedState!==null&&m4(sr,a.memoizedState,a.memoizedProps);break;case 5:wo(a);break;case 3:case 4:var i=sr;sr=tc(a.stateNode.containerInfo),wo(a),sr=i;break;case 22:a.memoizedState===null&&(i=a.alternate,i!==null&&i.memoizedState!==null?(i=Hl,Hl=16777216,wo(a),Hl=i):wo(a));break;default:wo(a)}}function C1(a){var i=a.alternate;if(i!==null&&(a=i.child,a!==null)){i.child=null;do i=a.sibling,a.sibling=null,a=i;while(a!==null)}}function Yl(a){var i=a.deletions;if((a.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var c=i[s];Bt=c,M1(c,a)}C1(a)}if(a.subtreeFlags&10256)for(a=a.child;a!==null;)k1(a),a=a.sibling}function k1(a){switch(a.tag){case 0:case 11:case 15:Yl(a),a.flags&2048&&_a(9,a,a.return);break;case 3:Yl(a);break;case 12:Yl(a);break;case 22:var i=a.stateNode;a.memoizedState!==null&&i._visibility&2&&(a.return===null||a.return.tag!==13)?(i._visibility&=-3,Hu(a)):Yl(a);break;default:Yl(a)}}function Hu(a){var i=a.deletions;if((a.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var c=i[s];Bt=c,M1(c,a)}C1(a)}for(a=a.child;a!==null;){switch(i=a,i.tag){case 0:case 11:case 15:_a(8,i,i.return),Hu(i);break;case 22:s=i.stateNode,s._visibility&2&&(s._visibility&=-3,Hu(i));break;default:Hu(i)}a=a.sibling}}function M1(a,i){for(;Bt!==null;){var s=Bt;switch(s.tag){case 0:case 11:case 15:_a(8,s,i);break;case 23:case 22:if(s.memoizedState!==null&&s.memoizedState.cachePool!==null){var c=s.memoizedState.cachePool.pool;c!=null&&c.refCount++}break;case 24:jl(s.memoizedState.cache)}if(c=s.child,c!==null)c.return=s,Bt=c;else e:for(s=a;Bt!==null;){c=Bt;var m=c.sibling,v=c.return;if(w1(c),c===s){Bt=null;break e}if(m!==null){m.return=v,Bt=m;break e}Bt=v}}}var _3={getCacheForType:function(a){var i=en(kt),s=i.data.get(a);return s===void 0&&(s=a(),i.data.set(a,s)),s}},P3=typeof WeakMap=="function"?WeakMap:Map,Xe=0,it=null,Re=null,Be=0,Ve=0,Cn=null,za=!1,So=!1,dh=!1,Zr=0,bt=0,Ra=0,Ei=0,ph=0,Vn=0,Eo=0,Kl=null,vn=null,hh=!1,mh=0,Yu=1/0,Ku=null,Na=null,Gt=0,$a=null,Ao=null,Oo=0,gh=0,vh=null,_1=null,Gl=0,yh=null;function kn(){if((Xe&2)!==0&&Be!==0)return Be&-Be;if($.T!==null){var a=fo;return a!==0?a:Oh()}return Xy()}function P1(){Vn===0&&(Vn=(Be&536870912)===0||Ye?Nr():536870912);var a=Xn.current;return a!==null&&(a.flags|=32),Vn}function Mn(a,i,s){(a===it&&(Ve===2||Ve===9)||a.cancelPendingCommit!==null)&&(jo(a,0),La(a,Be,Vn,!1)),ut(a,s),((Xe&2)===0||a!==it)&&(a===it&&((Xe&2)===0&&(Ei|=s),bt===4&&La(a,Be,Vn,!1)),Or(a))}function D1(a,i,s){if((Xe&6)!==0)throw Error(r(327));var c=!s&&(i&124)===0&&(i&a.expiredLanes)===0||En(a,i),m=c?R3(a,i):wh(a,i,!0),v=c;do{if(m===0){So&&!c&&La(a,i,0,!1);break}else{if(s=a.current.alternate,v&&!D3(s)){m=wh(a,i,!1),v=!1;continue}if(m===2){if(v=i,a.errorRecoveryDisabledLanes&v)var j=0;else j=a.pendingLanes&-536870913,j=j!==0?j:j&536870912?536870912:0;if(j!==0){i=j;e:{var C=a;m=Kl;var D=C.current.memoizedState.isDehydrated;if(D&&(jo(C,j).flags|=256),j=wh(C,j,!1),j!==2){if(dh&&!D){C.errorRecoveryDisabledLanes|=v,Ei|=v,m=4;break e}v=vn,vn=m,v!==null&&(vn===null?vn=v:vn.push.apply(vn,v))}m=j}if(v=!1,m!==2)continue}}if(m===1){jo(a,0),La(a,i,0,!0);break}e:{switch(c=a,v=m,v){case 0:case 1:throw Error(r(345));case 4:if((i&4194048)!==i)break;case 6:La(c,i,Vn,!za);break e;case 2:vn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((i&62914560)===i&&(m=mh+300-mt(),10<m)){if(La(c,i,Vn,!za),or(c,0,!0)!==0)break e;c.timeoutHandle=sw(z1.bind(null,c,s,vn,Ku,hh,i,Vn,Ei,Eo,za,v,2,-0,0),m);break e}z1(c,s,vn,Ku,hh,i,Vn,Ei,Eo,za,v,0,-0,0)}}break}while(!0);Or(a)}function z1(a,i,s,c,m,v,j,C,D,U,Z,J,I,q){if(a.timeoutHandle=-1,J=i.subtreeFlags,(J&8192||(J&16785408)===16785408)&&(Jl={stylesheets:null,count:0,unsuspend:h4},T1(i),J=g4(),J!==null)){a.cancelPendingCommit=J(I1.bind(null,a,i,v,s,c,m,j,C,D,Z,1,I,q)),La(a,v,j,!U);return}I1(a,i,v,s,c,m,j,C,D)}function D3(a){for(var i=a;;){var s=i.tag;if((s===0||s===11||s===15)&&i.flags&16384&&(s=i.updateQueue,s!==null&&(s=s.stores,s!==null)))for(var c=0;c<s.length;c++){var m=s[c],v=m.getSnapshot;m=m.value;try{if(!An(v(),m))return!1}catch{return!1}}if(s=i.child,i.subtreeFlags&16384&&s!==null)s.return=i,i=s;else{if(i===a)break;for(;i.sibling===null;){if(i.return===null||i.return===a)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function La(a,i,s,c){i&=~ph,i&=~Ei,a.suspendedLanes|=i,a.pingedLanes&=~i,c&&(a.warmLanes|=i),c=a.expirationTimes;for(var m=i;0<m;){var v=31-ke(m),j=1<<v;c[v]=-1,m&=~j}s!==0&&nu(a,s,i)}function Gu(){return(Xe&6)===0?(Xl(0),!1):!0}function bh(){if(Re!==null){if(Ve===0)var a=Re.return;else a=Re,Hr=vi=null,Np(a),yo=null,$l=0,a=Re;for(;a!==null;)p1(a.alternate,a),a=a.return;Re=null}}function jo(a,i){var s=a.timeoutHandle;s!==-1&&(a.timeoutHandle=-1,Z3(s)),s=a.cancelPendingCommit,s!==null&&(a.cancelPendingCommit=null,s()),bh(),it=a,Re=s=Ur(a.current,null),Be=i,Ve=0,Cn=null,za=!1,So=En(a,i),dh=!1,Eo=Vn=ph=Ei=Ra=bt=0,vn=Kl=null,hh=!1,(i&8)!==0&&(i|=i&32);var c=a.entangledLanes;if(c!==0)for(a=a.entanglements,c&=i;0<c;){var m=31-ke(c),v=1<<m;i|=a[m],c&=~v}return Zr=i,hu(),s}function R1(a,i){Pe=null,$.H=Du,i===Cl||i===Eu?(i=Qb(),Ve=3):i===Fb?(i=Qb(),Ve=4):Ve=i===Jx?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,Cn=i,Re===null&&(bt=1,Lu(a,Hn(i,a.current)))}function N1(){var a=$.H;return $.H=Du,a===null?Du:a}function $1(){var a=$.A;return $.A=_3,a}function xh(){bt=4,za||(Be&4194048)!==Be&&Xn.current!==null||(So=!0),(Ra&134217727)===0&&(Ei&134217727)===0||it===null||La(it,Be,Vn,!1)}function wh(a,i,s){var c=Xe;Xe|=2;var m=N1(),v=$1();(it!==a||Be!==i)&&(Ku=null,jo(a,i)),i=!1;var j=bt;e:do try{if(Ve!==0&&Re!==null){var C=Re,D=Cn;switch(Ve){case 8:bh(),j=6;break e;case 3:case 2:case 9:case 6:Xn.current===null&&(i=!0);var U=Ve;if(Ve=0,Cn=null,To(a,C,D,U),s&&So){j=0;break e}break;default:U=Ve,Ve=0,Cn=null,To(a,C,D,U)}}z3(),j=bt;break}catch(Z){R1(a,Z)}while(!0);return i&&a.shellSuspendCounter++,Hr=vi=null,Xe=c,$.H=m,$.A=v,Re===null&&(it=null,Be=0,hu()),j}function z3(){for(;Re!==null;)L1(Re)}function R3(a,i){var s=Xe;Xe|=2;var c=N1(),m=$1();it!==a||Be!==i?(Ku=null,Yu=mt()+500,jo(a,i)):So=En(a,i);e:do try{if(Ve!==0&&Re!==null){i=Re;var v=Cn;t:switch(Ve){case 1:Ve=0,Cn=null,To(a,i,v,1);break;case 2:case 9:if(Wb(v)){Ve=0,Cn=null,B1(i);break}i=function(){Ve!==2&&Ve!==9||it!==a||(Ve=7),Or(a)},v.then(i,i);break e;case 3:Ve=7;break e;case 4:Ve=5;break e;case 7:Wb(v)?(Ve=0,Cn=null,B1(i)):(Ve=0,Cn=null,To(a,i,v,7));break;case 5:var j=null;switch(Re.tag){case 26:j=Re.memoizedState;case 5:case 27:var C=Re;if(!j||xw(j)){Ve=0,Cn=null;var D=C.sibling;if(D!==null)Re=D;else{var U=C.return;U!==null?(Re=U,Xu(U)):Re=null}break t}}Ve=0,Cn=null,To(a,i,v,5);break;case 6:Ve=0,Cn=null,To(a,i,v,6);break;case 8:bh(),bt=6;break e;default:throw Error(r(462))}}N3();break}catch(Z){R1(a,Z)}while(!0);return Hr=vi=null,$.H=c,$.A=m,Xe=s,Re!==null?0:(it=null,Be=0,hu(),bt)}function N3(){for(;Re!==null&&!vt();)L1(Re)}function L1(a){var i=f1(a.alternate,a,Zr);a.memoizedProps=a.pendingProps,i===null?Xu(a):Re=i}function B1(a){var i=a,s=i.alternate;switch(i.tag){case 15:case 0:i=i1(s,i,i.pendingProps,i.type,void 0,Be);break;case 11:i=i1(s,i,i.pendingProps,i.type.render,i.ref,Be);break;case 5:Np(i);default:p1(s,i),i=Re=Ub(i,Zr),i=f1(s,i,Zr)}a.memoizedProps=a.pendingProps,i===null?Xu(a):Re=i}function To(a,i,s,c){Hr=vi=null,Np(i),yo=null,$l=0;var m=i.return;try{if(O3(a,m,i,s,Be)){bt=1,Lu(a,Hn(s,a.current)),Re=null;return}}catch(v){if(m!==null)throw Re=m,v;bt=1,Lu(a,Hn(s,a.current)),Re=null;return}i.flags&32768?(Ye||c===1?a=!0:So||(Be&536870912)!==0?a=!1:(za=a=!0,(c===2||c===9||c===3||c===6)&&(c=Xn.current,c!==null&&c.tag===13&&(c.flags|=16384))),U1(i,a)):Xu(i)}function Xu(a){var i=a;do{if((i.flags&32768)!==0){U1(i,za);return}a=i.return;var s=T3(i.alternate,i,Zr);if(s!==null){Re=s;return}if(i=i.sibling,i!==null){Re=i;return}Re=i=a}while(i!==null);bt===0&&(bt=5)}function U1(a,i){do{var s=C3(a.alternate,a);if(s!==null){s.flags&=32767,Re=s;return}if(s=a.return,s!==null&&(s.flags|=32768,s.subtreeFlags=0,s.deletions=null),!i&&(a=a.sibling,a!==null)){Re=a;return}Re=a=s}while(a!==null);bt=6,Re=null}function I1(a,i,s,c,m,v,j,C,D){a.cancelPendingCommit=null;do Vu();while(Gt!==0);if((Xe&6)!==0)throw Error(r(327));if(i!==null){if(i===a.current)throw Error(r(177));if(v=i.lanes|i.childLanes,v|=fp,wa(a,s,v,j,C,D),a===it&&(Re=it=null,Be=0),Ao=i,$a=a,Oo=s,gh=v,vh=m,_1=c,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(a.callbackNode=null,a.callbackPriority=0,U3(le,function(){return G1(),null})):(a.callbackNode=null,a.callbackPriority=0),c=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||c){c=$.T,$.T=null,m=G.p,G.p=2,j=Xe,Xe|=4;try{k3(a,i,s)}finally{Xe=j,G.p=m,$.T=c}}Gt=1,q1(),H1(),Y1()}}function q1(){if(Gt===1){Gt=0;var a=$a,i=Ao,s=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||s){s=$.T,$.T=null;var c=G.p;G.p=2;var m=Xe;Xe|=4;try{A1(i,a);var v=Dh,j=Mb(a.containerInfo),C=v.focusedElem,D=v.selectionRange;if(j!==C&&C&&C.ownerDocument&&kb(C.ownerDocument.documentElement,C)){if(D!==null&&op(C)){var U=D.start,Z=D.end;if(Z===void 0&&(Z=U),"selectionStart"in C)C.selectionStart=U,C.selectionEnd=Math.min(Z,C.value.length);else{var J=C.ownerDocument||document,I=J&&J.defaultView||window;if(I.getSelection){var q=I.getSelection(),Te=C.textContent.length,Ee=Math.min(D.start,Te),Je=D.end===void 0?Ee:Math.min(D.end,Te);!q.extend&&Ee>Je&&(j=Je,Je=Ee,Ee=j);var L=Cb(C,Ee),z=Cb(C,Je);if(L&&z&&(q.rangeCount!==1||q.anchorNode!==L.node||q.anchorOffset!==L.offset||q.focusNode!==z.node||q.focusOffset!==z.offset)){var B=J.createRange();B.setStart(L.node,L.offset),q.removeAllRanges(),Ee>Je?(q.addRange(B),q.extend(z.node,z.offset)):(B.setEnd(z.node,z.offset),q.addRange(B))}}}}for(J=[],q=C;q=q.parentNode;)q.nodeType===1&&J.push({element:q,left:q.scrollLeft,top:q.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<J.length;C++){var Q=J[C];Q.element.scrollLeft=Q.left,Q.element.scrollTop=Q.top}}oc=!!Ph,Dh=Ph=null}finally{Xe=m,G.p=c,$.T=s}}a.current=i,Gt=2}}function H1(){if(Gt===2){Gt=0;var a=$a,i=Ao,s=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||s){s=$.T,$.T=null;var c=G.p;G.p=2;var m=Xe;Xe|=4;try{x1(a,i.alternate,i)}finally{Xe=m,G.p=c,$.T=s}}Gt=3}}function Y1(){if(Gt===4||Gt===3){Gt=0,xt();var a=$a,i=Ao,s=Oo,c=_1;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?Gt=5:(Gt=0,Ao=$a=null,K1(a,a.pendingLanes));var m=a.pendingLanes;if(m===0&&(Na=null),Bd(s),i=i.stateNode,xe&&typeof xe.onCommitFiberRoot=="function")try{xe.onCommitFiberRoot(de,i,void 0,(i.current.flags&128)===128)}catch{}if(c!==null){i=$.T,m=G.p,G.p=2,$.T=null;try{for(var v=a.onRecoverableError,j=0;j<c.length;j++){var C=c[j];v(C.value,{componentStack:C.stack})}}finally{$.T=i,G.p=m}}(Oo&3)!==0&&Vu(),Or(a),m=a.pendingLanes,(s&4194090)!==0&&(m&42)!==0?a===yh?Gl++:(Gl=0,yh=a):Gl=0,Xl(0)}}function K1(a,i){(a.pooledCacheLanes&=i)===0&&(i=a.pooledCache,i!=null&&(a.pooledCache=null,jl(i)))}function Vu(a){return q1(),H1(),Y1(),G1()}function G1(){if(Gt!==5)return!1;var a=$a,i=gh;gh=0;var s=Bd(Oo),c=$.T,m=G.p;try{G.p=32>s?32:s,$.T=null,s=vh,vh=null;var v=$a,j=Oo;if(Gt=0,Ao=$a=null,Oo=0,(Xe&6)!==0)throw Error(r(331));var C=Xe;if(Xe|=4,k1(v.current),j1(v,v.current,j,s),Xe=C,Xl(0,!1),xe&&typeof xe.onPostCommitFiberRoot=="function")try{xe.onPostCommitFiberRoot(de,v)}catch{}return!0}finally{G.p=m,$.T=c,K1(a,i)}}function X1(a,i,s){i=Hn(s,i),i=Wp(a.stateNode,i,2),a=Ta(a,i,2),a!==null&&(ut(a,2),Or(a))}function rt(a,i,s){if(a.tag===3)X1(a,a,s);else for(;i!==null;){if(i.tag===3){X1(i,a,s);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Na===null||!Na.has(c))){a=Hn(s,a),s=Zx(2),c=Ta(i,s,2),c!==null&&(Qx(s,c,i,a),ut(c,2),Or(c));break}}i=i.return}}function Sh(a,i,s){var c=a.pingCache;if(c===null){c=a.pingCache=new P3;var m=new Set;c.set(i,m)}else m=c.get(i),m===void 0&&(m=new Set,c.set(i,m));m.has(s)||(dh=!0,m.add(s),a=$3.bind(null,a,i,s),i.then(a,a))}function $3(a,i,s){var c=a.pingCache;c!==null&&c.delete(i),a.pingedLanes|=a.suspendedLanes&s,a.warmLanes&=~s,it===a&&(Be&s)===s&&(bt===4||bt===3&&(Be&62914560)===Be&&300>mt()-mh?(Xe&2)===0&&jo(a,0):ph|=s,Eo===Be&&(Eo=0)),Or(a)}function V1(a,i){i===0&&(i=$r()),a=lo(a,i),a!==null&&(ut(a,i),Or(a))}function L3(a){var i=a.memoizedState,s=0;i!==null&&(s=i.retryLane),V1(a,s)}function B3(a,i){var s=0;switch(a.tag){case 13:var c=a.stateNode,m=a.memoizedState;m!==null&&(s=m.retryLane);break;case 19:c=a.stateNode;break;case 22:c=a.stateNode._retryCache;break;default:throw Error(r(314))}c!==null&&c.delete(i),V1(a,s)}function U3(a,i){return lt(a,i)}var Fu=null,Co=null,Eh=!1,Wu=!1,Ah=!1,Ai=0;function Or(a){a!==Co&&a.next===null&&(Co===null?Fu=Co=a:Co=Co.next=a),Wu=!0,Eh||(Eh=!0,q3())}function Xl(a,i){if(!Ah&&Wu){Ah=!0;do for(var s=!1,c=Fu;c!==null;){if(a!==0){var m=c.pendingLanes;if(m===0)var v=0;else{var j=c.suspendedLanes,C=c.pingedLanes;v=(1<<31-ke(42|a)+1)-1,v&=m&~(j&~C),v=v&201326741?v&201326741|1:v?v|2:0}v!==0&&(s=!0,Q1(c,v))}else v=Be,v=or(c,c===it?v:0,c.cancelPendingCommit!==null||c.timeoutHandle!==-1),(v&3)===0||En(c,v)||(s=!0,Q1(c,v));c=c.next}while(s);Ah=!1}}function I3(){F1()}function F1(){Wu=Eh=!1;var a=0;Ai!==0&&(W3()&&(a=Ai),Ai=0);for(var i=mt(),s=null,c=Fu;c!==null;){var m=c.next,v=W1(c,i);v===0?(c.next=null,s===null?Fu=m:s.next=m,m===null&&(Co=s)):(s=c,(a!==0||(v&3)!==0)&&(Wu=!0)),c=m}Xl(a)}function W1(a,i){for(var s=a.suspendedLanes,c=a.pingedLanes,m=a.expirationTimes,v=a.pendingLanes&-62914561;0<v;){var j=31-ke(v),C=1<<j,D=m[j];D===-1?((C&s)===0||(C&c)!==0)&&(m[j]=Qt(C,i)):D<=i&&(a.expiredLanes|=C),v&=~C}if(i=it,s=Be,s=or(a,a===i?s:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),c=a.callbackNode,s===0||a===i&&(Ve===2||Ve===9)||a.cancelPendingCommit!==null)return c!==null&&c!==null&&ze(c),a.callbackNode=null,a.callbackPriority=0;if((s&3)===0||En(a,s)){if(i=s&-s,i===a.callbackPriority)return i;switch(c!==null&&ze(c),Bd(s)){case 2:case 8:s=F;break;case 32:s=le;break;case 268435456:s=oe;break;default:s=le}return c=Z1.bind(null,a),s=lt(s,c),a.callbackPriority=i,a.callbackNode=s,i}return c!==null&&c!==null&&ze(c),a.callbackPriority=2,a.callbackNode=null,2}function Z1(a,i){if(Gt!==0&&Gt!==5)return a.callbackNode=null,a.callbackPriority=0,null;var s=a.callbackNode;if(Vu()&&a.callbackNode!==s)return null;var c=Be;return c=or(a,a===it?c:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),c===0?null:(D1(a,c,i),W1(a,mt()),a.callbackNode!=null&&a.callbackNode===s?Z1.bind(null,a):null)}function Q1(a,i){if(Vu())return null;D1(a,i,!0)}function q3(){Q3(function(){(Xe&6)!==0?lt(ne,I3):F1()})}function Oh(){return Ai===0&&(Ai=Nr()),Ai}function J1(a){return a==null||typeof a=="symbol"||typeof a=="boolean"?null:typeof a=="function"?a:lu(""+a)}function ew(a,i){var s=i.ownerDocument.createElement("input");return s.name=i.name,s.value=i.value,a.id&&s.setAttribute("form",a.id),i.parentNode.insertBefore(s,i),a=new FormData(a),s.parentNode.removeChild(s),a}function H3(a,i,s,c,m){if(i==="submit"&&s&&s.stateNode===m){var v=J1((m[pn]||null).action),j=c.submitter;j&&(i=(i=j[pn]||null)?J1(i.formAction):j.getAttribute("formAction"),i!==null&&(v=i,j=null));var C=new fu("action","action",null,c,m);a.push({event:C,listeners:[{instance:null,listener:function(){if(c.defaultPrevented){if(Ai!==0){var D=j?ew(m,j):new FormData(m);Kp(s,{pending:!0,data:D,method:m.method,action:v},null,D)}}else typeof v=="function"&&(C.preventDefault(),D=j?ew(m,j):new FormData(m),Kp(s,{pending:!0,data:D,method:m.method,action:v},v,D))},currentTarget:m}]})}}for(var jh=0;jh<cp.length;jh++){var Th=cp[jh],Y3=Th.toLowerCase(),K3=Th[0].toUpperCase()+Th.slice(1);lr(Y3,"on"+K3)}lr(Db,"onAnimationEnd"),lr(zb,"onAnimationIteration"),lr(Rb,"onAnimationStart"),lr("dblclick","onDoubleClick"),lr("focusin","onFocus"),lr("focusout","onBlur"),lr(s3,"onTransitionRun"),lr(u3,"onTransitionStart"),lr(c3,"onTransitionCancel"),lr(Nb,"onTransitionEnd"),Zi("onMouseEnter",["mouseout","mouseover"]),Zi("onMouseLeave",["mouseout","mouseover"]),Zi("onPointerEnter",["pointerout","pointerover"]),Zi("onPointerLeave",["pointerout","pointerover"]),si("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),si("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),si("onBeforeInput",["compositionend","keypress","textInput","paste"]),si("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),si("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),si("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Vl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),G3=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Vl));function tw(a,i){i=(i&4)!==0;for(var s=0;s<a.length;s++){var c=a[s],m=c.event;c=c.listeners;e:{var v=void 0;if(i)for(var j=c.length-1;0<=j;j--){var C=c[j],D=C.instance,U=C.currentTarget;if(C=C.listener,D!==v&&m.isPropagationStopped())break e;v=C,m.currentTarget=U;try{v(m)}catch(Z){$u(Z)}m.currentTarget=null,v=D}else for(j=0;j<c.length;j++){if(C=c[j],D=C.instance,U=C.currentTarget,C=C.listener,D!==v&&m.isPropagationStopped())break e;v=C,m.currentTarget=U;try{v(m)}catch(Z){$u(Z)}m.currentTarget=null,v=D}}}}function Ne(a,i){var s=i[Ud];s===void 0&&(s=i[Ud]=new Set);var c=a+"__bubble";s.has(c)||(nw(i,a,2,!1),s.add(c))}function Ch(a,i,s){var c=0;i&&(c|=4),nw(s,a,c,i)}var Zu="_reactListening"+Math.random().toString(36).slice(2);function kh(a){if(!a[Zu]){a[Zu]=!0,Fy.forEach(function(s){s!=="selectionchange"&&(G3.has(s)||Ch(s,!1,a),Ch(s,!0,a))});var i=a.nodeType===9?a:a.ownerDocument;i===null||i[Zu]||(i[Zu]=!0,Ch("selectionchange",!1,i))}}function nw(a,i,s,c){switch(jw(i)){case 2:var m=b4;break;case 8:m=x4;break;default:m=Hh}s=m.bind(null,i,s,a),m=void 0,!Zd||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(m=!0),c?m!==void 0?a.addEventListener(i,s,{capture:!0,passive:m}):a.addEventListener(i,s,!0):m!==void 0?a.addEventListener(i,s,{passive:m}):a.addEventListener(i,s,!1)}function Mh(a,i,s,c,m){var v=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var j=c.tag;if(j===3||j===4){var C=c.stateNode.containerInfo;if(C===m)break;if(j===4)for(j=c.return;j!==null;){var D=j.tag;if((D===3||D===4)&&j.stateNode.containerInfo===m)return;j=j.return}for(;C!==null;){if(j=Vi(C),j===null)return;if(D=j.tag,D===5||D===6||D===26||D===27){c=v=j;continue e}C=C.parentNode}}c=c.return}ub(function(){var U=v,Z=Fd(s),J=[];e:{var I=$b.get(a);if(I!==void 0){var q=fu,Te=a;switch(a){case"keypress":if(uu(s)===0)break e;case"keydown":case"keyup":q=UM;break;case"focusin":Te="focus",q=tp;break;case"focusout":Te="blur",q=tp;break;case"beforeblur":case"afterblur":q=tp;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":q=db;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":q=CM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":q=HM;break;case Db:case zb:case Rb:q=_M;break;case Nb:q=KM;break;case"scroll":case"scrollend":q=jM;break;case"wheel":q=XM;break;case"copy":case"cut":case"paste":q=DM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":q=hb;break;case"toggle":case"beforetoggle":q=FM}var Ee=(i&4)!==0,Je=!Ee&&(a==="scroll"||a==="scrollend"),L=Ee?I!==null?I+"Capture":null:I;Ee=[];for(var z=U,B;z!==null;){var Q=z;if(B=Q.stateNode,Q=Q.tag,Q!==5&&Q!==26&&Q!==27||B===null||L===null||(Q=pl(z,L),Q!=null&&Ee.push(Fl(z,Q,B))),Je)break;z=z.return}0<Ee.length&&(I=new q(I,Te,null,s,Z),J.push({event:I,listeners:Ee}))}}if((i&7)===0){e:{if(I=a==="mouseover"||a==="pointerover",q=a==="mouseout"||a==="pointerout",I&&s!==Vd&&(Te=s.relatedTarget||s.fromElement)&&(Vi(Te)||Te[Xi]))break e;if((q||I)&&(I=Z.window===Z?Z:(I=Z.ownerDocument)?I.defaultView||I.parentWindow:window,q?(Te=s.relatedTarget||s.toElement,q=U,Te=Te?Vi(Te):null,Te!==null&&(Je=l(Te),Ee=Te.tag,Te!==Je||Ee!==5&&Ee!==27&&Ee!==6)&&(Te=null)):(q=null,Te=U),q!==Te)){if(Ee=db,Q="onMouseLeave",L="onMouseEnter",z="mouse",(a==="pointerout"||a==="pointerover")&&(Ee=hb,Q="onPointerLeave",L="onPointerEnter",z="pointer"),Je=q==null?I:dl(q),B=Te==null?I:dl(Te),I=new Ee(Q,z+"leave",q,s,Z),I.target=Je,I.relatedTarget=B,Q=null,Vi(Z)===U&&(Ee=new Ee(L,z+"enter",Te,s,Z),Ee.target=B,Ee.relatedTarget=Je,Q=Ee),Je=Q,q&&Te)t:{for(Ee=q,L=Te,z=0,B=Ee;B;B=ko(B))z++;for(B=0,Q=L;Q;Q=ko(Q))B++;for(;0<z-B;)Ee=ko(Ee),z--;for(;0<B-z;)L=ko(L),B--;for(;z--;){if(Ee===L||L!==null&&Ee===L.alternate)break t;Ee=ko(Ee),L=ko(L)}Ee=null}else Ee=null;q!==null&&rw(J,I,q,Ee,!1),Te!==null&&Je!==null&&rw(J,Je,Te,Ee,!0)}}e:{if(I=U?dl(U):window,q=I.nodeName&&I.nodeName.toLowerCase(),q==="select"||q==="input"&&I.type==="file")var he=Sb;else if(xb(I))if(Eb)he=i3;else{he=r3;var De=n3}else q=I.nodeName,!q||q.toLowerCase()!=="input"||I.type!=="checkbox"&&I.type!=="radio"?U&&Xd(U.elementType)&&(he=Sb):he=a3;if(he&&(he=he(a,U))){wb(J,he,s,Z);break e}De&&De(a,I,U),a==="focusout"&&U&&I.type==="number"&&U.memoizedProps.value!=null&&Gd(I,"number",I.value)}switch(De=U?dl(U):window,a){case"focusin":(xb(De)||De.contentEditable==="true")&&(ao=De,lp=U,wl=null);break;case"focusout":wl=lp=ao=null;break;case"mousedown":sp=!0;break;case"contextmenu":case"mouseup":case"dragend":sp=!1,_b(J,s,Z);break;case"selectionchange":if(l3)break;case"keydown":case"keyup":_b(J,s,Z)}var ve;if(rp)e:{switch(a){case"compositionstart":var Oe="onCompositionStart";break e;case"compositionend":Oe="onCompositionEnd";break e;case"compositionupdate":Oe="onCompositionUpdate";break e}Oe=void 0}else ro?yb(a,s)&&(Oe="onCompositionEnd"):a==="keydown"&&s.keyCode===229&&(Oe="onCompositionStart");Oe&&(mb&&s.locale!=="ko"&&(ro||Oe!=="onCompositionStart"?Oe==="onCompositionEnd"&&ro&&(ve=cb()):(Ea=Z,Qd="value"in Ea?Ea.value:Ea.textContent,ro=!0)),De=Qu(U,Oe),0<De.length&&(Oe=new pb(Oe,a,null,s,Z),J.push({event:Oe,listeners:De}),ve?Oe.data=ve:(ve=bb(s),ve!==null&&(Oe.data=ve)))),(ve=ZM?QM(a,s):JM(a,s))&&(Oe=Qu(U,"onBeforeInput"),0<Oe.length&&(De=new pb("onBeforeInput","beforeinput",null,s,Z),J.push({event:De,listeners:Oe}),De.data=ve)),H3(J,a,U,s,Z)}tw(J,i)})}function Fl(a,i,s){return{instance:a,listener:i,currentTarget:s}}function Qu(a,i){for(var s=i+"Capture",c=[];a!==null;){var m=a,v=m.stateNode;if(m=m.tag,m!==5&&m!==26&&m!==27||v===null||(m=pl(a,s),m!=null&&c.unshift(Fl(a,m,v)),m=pl(a,i),m!=null&&c.push(Fl(a,m,v))),a.tag===3)return c;a=a.return}return[]}function ko(a){if(a===null)return null;do a=a.return;while(a&&a.tag!==5&&a.tag!==27);return a||null}function rw(a,i,s,c,m){for(var v=i._reactName,j=[];s!==null&&s!==c;){var C=s,D=C.alternate,U=C.stateNode;if(C=C.tag,D!==null&&D===c)break;C!==5&&C!==26&&C!==27||U===null||(D=U,m?(U=pl(s,v),U!=null&&j.unshift(Fl(s,U,D))):m||(U=pl(s,v),U!=null&&j.push(Fl(s,U,D)))),s=s.return}j.length!==0&&a.push({event:i,listeners:j})}var X3=/\r\n?/g,V3=/\u0000|\uFFFD/g;function aw(a){return(typeof a=="string"?a:""+a).replace(X3,`
`).replace(V3,"")}function iw(a,i){return i=aw(i),aw(a)===i}function Ju(){}function Qe(a,i,s,c,m,v){switch(s){case"children":typeof c=="string"?i==="body"||i==="textarea"&&c===""||eo(a,c):(typeof c=="number"||typeof c=="bigint")&&i!=="body"&&eo(a,""+c);break;case"className":au(a,"class",c);break;case"tabIndex":au(a,"tabindex",c);break;case"dir":case"role":case"viewBox":case"width":case"height":au(a,s,c);break;case"style":lb(a,c,v);break;case"data":if(i!=="object"){au(a,"data",c);break}case"src":case"href":if(c===""&&(i!=="a"||s!=="href")){a.removeAttribute(s);break}if(c==null||typeof c=="function"||typeof c=="symbol"||typeof c=="boolean"){a.removeAttribute(s);break}c=lu(""+c),a.setAttribute(s,c);break;case"action":case"formAction":if(typeof c=="function"){a.setAttribute(s,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof v=="function"&&(s==="formAction"?(i!=="input"&&Qe(a,i,"name",m.name,m,null),Qe(a,i,"formEncType",m.formEncType,m,null),Qe(a,i,"formMethod",m.formMethod,m,null),Qe(a,i,"formTarget",m.formTarget,m,null)):(Qe(a,i,"encType",m.encType,m,null),Qe(a,i,"method",m.method,m,null),Qe(a,i,"target",m.target,m,null)));if(c==null||typeof c=="symbol"||typeof c=="boolean"){a.removeAttribute(s);break}c=lu(""+c),a.setAttribute(s,c);break;case"onClick":c!=null&&(a.onclick=Ju);break;case"onScroll":c!=null&&Ne("scroll",a);break;case"onScrollEnd":c!=null&&Ne("scrollend",a);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(r(61));if(s=c.__html,s!=null){if(m.children!=null)throw Error(r(60));a.innerHTML=s}}break;case"multiple":a.multiple=c&&typeof c!="function"&&typeof c!="symbol";break;case"muted":a.muted=c&&typeof c!="function"&&typeof c!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(c==null||typeof c=="function"||typeof c=="boolean"||typeof c=="symbol"){a.removeAttribute("xlink:href");break}s=lu(""+c),a.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":c!=null&&typeof c!="function"&&typeof c!="symbol"?a.setAttribute(s,""+c):a.removeAttribute(s);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":c&&typeof c!="function"&&typeof c!="symbol"?a.setAttribute(s,""):a.removeAttribute(s);break;case"capture":case"download":c===!0?a.setAttribute(s,""):c!==!1&&c!=null&&typeof c!="function"&&typeof c!="symbol"?a.setAttribute(s,c):a.removeAttribute(s);break;case"cols":case"rows":case"size":case"span":c!=null&&typeof c!="function"&&typeof c!="symbol"&&!isNaN(c)&&1<=c?a.setAttribute(s,c):a.removeAttribute(s);break;case"rowSpan":case"start":c==null||typeof c=="function"||typeof c=="symbol"||isNaN(c)?a.removeAttribute(s):a.setAttribute(s,c);break;case"popover":Ne("beforetoggle",a),Ne("toggle",a),ru(a,"popover",c);break;case"xlinkActuate":Lr(a,"http://www.w3.org/1999/xlink","xlink:actuate",c);break;case"xlinkArcrole":Lr(a,"http://www.w3.org/1999/xlink","xlink:arcrole",c);break;case"xlinkRole":Lr(a,"http://www.w3.org/1999/xlink","xlink:role",c);break;case"xlinkShow":Lr(a,"http://www.w3.org/1999/xlink","xlink:show",c);break;case"xlinkTitle":Lr(a,"http://www.w3.org/1999/xlink","xlink:title",c);break;case"xlinkType":Lr(a,"http://www.w3.org/1999/xlink","xlink:type",c);break;case"xmlBase":Lr(a,"http://www.w3.org/XML/1998/namespace","xml:base",c);break;case"xmlLang":Lr(a,"http://www.w3.org/XML/1998/namespace","xml:lang",c);break;case"xmlSpace":Lr(a,"http://www.w3.org/XML/1998/namespace","xml:space",c);break;case"is":ru(a,"is",c);break;case"innerText":case"textContent":break;default:(!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(s=AM.get(s)||s,ru(a,s,c))}}function _h(a,i,s,c,m,v){switch(s){case"style":lb(a,c,v);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(r(61));if(s=c.__html,s!=null){if(m.children!=null)throw Error(r(60));a.innerHTML=s}}break;case"children":typeof c=="string"?eo(a,c):(typeof c=="number"||typeof c=="bigint")&&eo(a,""+c);break;case"onScroll":c!=null&&Ne("scroll",a);break;case"onScrollEnd":c!=null&&Ne("scrollend",a);break;case"onClick":c!=null&&(a.onclick=Ju);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Wy.hasOwnProperty(s))e:{if(s[0]==="o"&&s[1]==="n"&&(m=s.endsWith("Capture"),i=s.slice(2,m?s.length-7:void 0),v=a[pn]||null,v=v!=null?v[s]:null,typeof v=="function"&&a.removeEventListener(i,v,m),typeof c=="function")){typeof v!="function"&&v!==null&&(s in a?a[s]=null:a.hasAttribute(s)&&a.removeAttribute(s)),a.addEventListener(i,c,m);break e}s in a?a[s]=c:c===!0?a.setAttribute(s,""):ru(a,s,c)}}}function Xt(a,i,s){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ne("error",a),Ne("load",a);var c=!1,m=!1,v;for(v in s)if(s.hasOwnProperty(v)){var j=s[v];if(j!=null)switch(v){case"src":c=!0;break;case"srcSet":m=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,i));default:Qe(a,i,v,j,s,null)}}m&&Qe(a,i,"srcSet",s.srcSet,s,null),c&&Qe(a,i,"src",s.src,s,null);return;case"input":Ne("invalid",a);var C=v=j=m=null,D=null,U=null;for(c in s)if(s.hasOwnProperty(c)){var Z=s[c];if(Z!=null)switch(c){case"name":m=Z;break;case"type":j=Z;break;case"checked":D=Z;break;case"defaultChecked":U=Z;break;case"value":v=Z;break;case"defaultValue":C=Z;break;case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(r(137,i));break;default:Qe(a,i,c,Z,s,null)}}rb(a,v,C,D,U,j,m,!1),iu(a);return;case"select":Ne("invalid",a),c=j=v=null;for(m in s)if(s.hasOwnProperty(m)&&(C=s[m],C!=null))switch(m){case"value":v=C;break;case"defaultValue":j=C;break;case"multiple":c=C;default:Qe(a,i,m,C,s,null)}i=v,s=j,a.multiple=!!c,i!=null?Ji(a,!!c,i,!1):s!=null&&Ji(a,!!c,s,!0);return;case"textarea":Ne("invalid",a),v=m=c=null;for(j in s)if(s.hasOwnProperty(j)&&(C=s[j],C!=null))switch(j){case"value":c=C;break;case"defaultValue":m=C;break;case"children":v=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(r(91));break;default:Qe(a,i,j,C,s,null)}ib(a,c,m,v),iu(a);return;case"option":for(D in s)if(s.hasOwnProperty(D)&&(c=s[D],c!=null))switch(D){case"selected":a.selected=c&&typeof c!="function"&&typeof c!="symbol";break;default:Qe(a,i,D,c,s,null)}return;case"dialog":Ne("beforetoggle",a),Ne("toggle",a),Ne("cancel",a),Ne("close",a);break;case"iframe":case"object":Ne("load",a);break;case"video":case"audio":for(c=0;c<Vl.length;c++)Ne(Vl[c],a);break;case"image":Ne("error",a),Ne("load",a);break;case"details":Ne("toggle",a);break;case"embed":case"source":case"link":Ne("error",a),Ne("load",a);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(U in s)if(s.hasOwnProperty(U)&&(c=s[U],c!=null))switch(U){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,i));default:Qe(a,i,U,c,s,null)}return;default:if(Xd(i)){for(Z in s)s.hasOwnProperty(Z)&&(c=s[Z],c!==void 0&&_h(a,i,Z,c,s,void 0));return}}for(C in s)s.hasOwnProperty(C)&&(c=s[C],c!=null&&Qe(a,i,C,c,s,null))}function F3(a,i,s,c){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var m=null,v=null,j=null,C=null,D=null,U=null,Z=null;for(q in s){var J=s[q];if(s.hasOwnProperty(q)&&J!=null)switch(q){case"checked":break;case"value":break;case"defaultValue":D=J;default:c.hasOwnProperty(q)||Qe(a,i,q,null,c,J)}}for(var I in c){var q=c[I];if(J=s[I],c.hasOwnProperty(I)&&(q!=null||J!=null))switch(I){case"type":v=q;break;case"name":m=q;break;case"checked":U=q;break;case"defaultChecked":Z=q;break;case"value":j=q;break;case"defaultValue":C=q;break;case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(r(137,i));break;default:q!==J&&Qe(a,i,I,q,c,J)}}Kd(a,j,C,D,U,Z,v,m);return;case"select":q=j=C=I=null;for(v in s)if(D=s[v],s.hasOwnProperty(v)&&D!=null)switch(v){case"value":break;case"multiple":q=D;default:c.hasOwnProperty(v)||Qe(a,i,v,null,c,D)}for(m in c)if(v=c[m],D=s[m],c.hasOwnProperty(m)&&(v!=null||D!=null))switch(m){case"value":I=v;break;case"defaultValue":C=v;break;case"multiple":j=v;default:v!==D&&Qe(a,i,m,v,c,D)}i=C,s=j,c=q,I!=null?Ji(a,!!s,I,!1):!!c!=!!s&&(i!=null?Ji(a,!!s,i,!0):Ji(a,!!s,s?[]:"",!1));return;case"textarea":q=I=null;for(C in s)if(m=s[C],s.hasOwnProperty(C)&&m!=null&&!c.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:Qe(a,i,C,null,c,m)}for(j in c)if(m=c[j],v=s[j],c.hasOwnProperty(j)&&(m!=null||v!=null))switch(j){case"value":I=m;break;case"defaultValue":q=m;break;case"children":break;case"dangerouslySetInnerHTML":if(m!=null)throw Error(r(91));break;default:m!==v&&Qe(a,i,j,m,c,v)}ab(a,I,q);return;case"option":for(var Te in s)if(I=s[Te],s.hasOwnProperty(Te)&&I!=null&&!c.hasOwnProperty(Te))switch(Te){case"selected":a.selected=!1;break;default:Qe(a,i,Te,null,c,I)}for(D in c)if(I=c[D],q=s[D],c.hasOwnProperty(D)&&I!==q&&(I!=null||q!=null))switch(D){case"selected":a.selected=I&&typeof I!="function"&&typeof I!="symbol";break;default:Qe(a,i,D,I,c,q)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Ee in s)I=s[Ee],s.hasOwnProperty(Ee)&&I!=null&&!c.hasOwnProperty(Ee)&&Qe(a,i,Ee,null,c,I);for(U in c)if(I=c[U],q=s[U],c.hasOwnProperty(U)&&I!==q&&(I!=null||q!=null))switch(U){case"children":case"dangerouslySetInnerHTML":if(I!=null)throw Error(r(137,i));break;default:Qe(a,i,U,I,c,q)}return;default:if(Xd(i)){for(var Je in s)I=s[Je],s.hasOwnProperty(Je)&&I!==void 0&&!c.hasOwnProperty(Je)&&_h(a,i,Je,void 0,c,I);for(Z in c)I=c[Z],q=s[Z],!c.hasOwnProperty(Z)||I===q||I===void 0&&q===void 0||_h(a,i,Z,I,c,q);return}}for(var L in s)I=s[L],s.hasOwnProperty(L)&&I!=null&&!c.hasOwnProperty(L)&&Qe(a,i,L,null,c,I);for(J in c)I=c[J],q=s[J],!c.hasOwnProperty(J)||I===q||I==null&&q==null||Qe(a,i,J,I,c,q)}var Ph=null,Dh=null;function ec(a){return a.nodeType===9?a:a.ownerDocument}function ow(a){switch(a){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function lw(a,i){if(a===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return a===1&&i==="foreignObject"?0:a}function zh(a,i){return a==="textarea"||a==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Rh=null;function W3(){var a=window.event;return a&&a.type==="popstate"?a===Rh?!1:(Rh=a,!0):(Rh=null,!1)}var sw=typeof setTimeout=="function"?setTimeout:void 0,Z3=typeof clearTimeout=="function"?clearTimeout:void 0,uw=typeof Promise=="function"?Promise:void 0,Q3=typeof queueMicrotask=="function"?queueMicrotask:typeof uw<"u"?function(a){return uw.resolve(null).then(a).catch(J3)}:sw;function J3(a){setTimeout(function(){throw a})}function Ba(a){return a==="head"}function cw(a,i){var s=i,c=0,m=0;do{var v=s.nextSibling;if(a.removeChild(s),v&&v.nodeType===8)if(s=v.data,s==="/$"){if(0<c&&8>c){s=c;var j=a.ownerDocument;if(s&1&&Wl(j.documentElement),s&2&&Wl(j.body),s&4)for(s=j.head,Wl(s),j=s.firstChild;j;){var C=j.nextSibling,D=j.nodeName;j[fl]||D==="SCRIPT"||D==="STYLE"||D==="LINK"&&j.rel.toLowerCase()==="stylesheet"||s.removeChild(j),j=C}}if(m===0){a.removeChild(v),as(i);return}m--}else s==="$"||s==="$?"||s==="$!"?m++:c=s.charCodeAt(0)-48;else c=0;s=v}while(s);as(i)}function Nh(a){var i=a.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var s=i;switch(i=i.nextSibling,s.nodeName){case"HTML":case"HEAD":case"BODY":Nh(s),Id(s);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(s.rel.toLowerCase()==="stylesheet")continue}a.removeChild(s)}}function e4(a,i,s,c){for(;a.nodeType===1;){var m=s;if(a.nodeName.toLowerCase()!==i.toLowerCase()){if(!c&&(a.nodeName!=="INPUT"||a.type!=="hidden"))break}else if(c){if(!a[fl])switch(i){case"meta":if(!a.hasAttribute("itemprop"))break;return a;case"link":if(v=a.getAttribute("rel"),v==="stylesheet"&&a.hasAttribute("data-precedence"))break;if(v!==m.rel||a.getAttribute("href")!==(m.href==null||m.href===""?null:m.href)||a.getAttribute("crossorigin")!==(m.crossOrigin==null?null:m.crossOrigin)||a.getAttribute("title")!==(m.title==null?null:m.title))break;return a;case"style":if(a.hasAttribute("data-precedence"))break;return a;case"script":if(v=a.getAttribute("src"),(v!==(m.src==null?null:m.src)||a.getAttribute("type")!==(m.type==null?null:m.type)||a.getAttribute("crossorigin")!==(m.crossOrigin==null?null:m.crossOrigin))&&v&&a.hasAttribute("async")&&!a.hasAttribute("itemprop"))break;return a;default:return a}}else if(i==="input"&&a.type==="hidden"){var v=m.name==null?null:""+m.name;if(m.type==="hidden"&&a.getAttribute("name")===v)return a}else return a;if(a=ur(a.nextSibling),a===null)break}return null}function t4(a,i,s){if(i==="")return null;for(;a.nodeType!==3;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!s||(a=ur(a.nextSibling),a===null))return null;return a}function $h(a){return a.data==="$!"||a.data==="$?"&&a.ownerDocument.readyState==="complete"}function n4(a,i){var s=a.ownerDocument;if(a.data!=="$?"||s.readyState==="complete")i();else{var c=function(){i(),s.removeEventListener("DOMContentLoaded",c)};s.addEventListener("DOMContentLoaded",c),a._reactRetry=c}}function ur(a){for(;a!=null;a=a.nextSibling){var i=a.nodeType;if(i===1||i===3)break;if(i===8){if(i=a.data,i==="$"||i==="$!"||i==="$?"||i==="F!"||i==="F")break;if(i==="/$")return null}}return a}var Lh=null;function fw(a){a=a.previousSibling;for(var i=0;a;){if(a.nodeType===8){var s=a.data;if(s==="$"||s==="$!"||s==="$?"){if(i===0)return a;i--}else s==="/$"&&i++}a=a.previousSibling}return null}function dw(a,i,s){switch(i=ec(s),a){case"html":if(a=i.documentElement,!a)throw Error(r(452));return a;case"head":if(a=i.head,!a)throw Error(r(453));return a;case"body":if(a=i.body,!a)throw Error(r(454));return a;default:throw Error(r(451))}}function Wl(a){for(var i=a.attributes;i.length;)a.removeAttributeNode(i[0]);Id(a)}var Fn=new Map,pw=new Set;function tc(a){return typeof a.getRootNode=="function"?a.getRootNode():a.nodeType===9?a:a.ownerDocument}var Qr=G.d;G.d={f:r4,r:a4,D:i4,C:o4,L:l4,m:s4,X:c4,S:u4,M:f4};function r4(){var a=Qr.f(),i=Gu();return a||i}function a4(a){var i=Fi(a);i!==null&&i.tag===5&&i.type==="form"?Dx(i):Qr.r(a)}var Mo=typeof document>"u"?null:document;function hw(a,i,s){var c=Mo;if(c&&typeof i=="string"&&i){var m=qn(i);m='link[rel="'+a+'"][href="'+m+'"]',typeof s=="string"&&(m+='[crossorigin="'+s+'"]'),pw.has(m)||(pw.add(m),a={rel:a,crossOrigin:s,href:i},c.querySelector(m)===null&&(i=c.createElement("link"),Xt(i,"link",a),$t(i),c.head.appendChild(i)))}}function i4(a){Qr.D(a),hw("dns-prefetch",a,null)}function o4(a,i){Qr.C(a,i),hw("preconnect",a,i)}function l4(a,i,s){Qr.L(a,i,s);var c=Mo;if(c&&a&&i){var m='link[rel="preload"][as="'+qn(i)+'"]';i==="image"&&s&&s.imageSrcSet?(m+='[imagesrcset="'+qn(s.imageSrcSet)+'"]',typeof s.imageSizes=="string"&&(m+='[imagesizes="'+qn(s.imageSizes)+'"]')):m+='[href="'+qn(a)+'"]';var v=m;switch(i){case"style":v=_o(a);break;case"script":v=Po(a)}Fn.has(v)||(a=h({rel:"preload",href:i==="image"&&s&&s.imageSrcSet?void 0:a,as:i},s),Fn.set(v,a),c.querySelector(m)!==null||i==="style"&&c.querySelector(Zl(v))||i==="script"&&c.querySelector(Ql(v))||(i=c.createElement("link"),Xt(i,"link",a),$t(i),c.head.appendChild(i)))}}function s4(a,i){Qr.m(a,i);var s=Mo;if(s&&a){var c=i&&typeof i.as=="string"?i.as:"script",m='link[rel="modulepreload"][as="'+qn(c)+'"][href="'+qn(a)+'"]',v=m;switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":v=Po(a)}if(!Fn.has(v)&&(a=h({rel:"modulepreload",href:a},i),Fn.set(v,a),s.querySelector(m)===null)){switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(s.querySelector(Ql(v)))return}c=s.createElement("link"),Xt(c,"link",a),$t(c),s.head.appendChild(c)}}}function u4(a,i,s){Qr.S(a,i,s);var c=Mo;if(c&&a){var m=Wi(c).hoistableStyles,v=_o(a);i=i||"default";var j=m.get(v);if(!j){var C={loading:0,preload:null};if(j=c.querySelector(Zl(v)))C.loading=5;else{a=h({rel:"stylesheet",href:a,"data-precedence":i},s),(s=Fn.get(v))&&Bh(a,s);var D=j=c.createElement("link");$t(D),Xt(D,"link",a),D._p=new Promise(function(U,Z){D.onload=U,D.onerror=Z}),D.addEventListener("load",function(){C.loading|=1}),D.addEventListener("error",function(){C.loading|=2}),C.loading|=4,nc(j,i,c)}j={type:"stylesheet",instance:j,count:1,state:C},m.set(v,j)}}}function c4(a,i){Qr.X(a,i);var s=Mo;if(s&&a){var c=Wi(s).hoistableScripts,m=Po(a),v=c.get(m);v||(v=s.querySelector(Ql(m)),v||(a=h({src:a,async:!0},i),(i=Fn.get(m))&&Uh(a,i),v=s.createElement("script"),$t(v),Xt(v,"link",a),s.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},c.set(m,v))}}function f4(a,i){Qr.M(a,i);var s=Mo;if(s&&a){var c=Wi(s).hoistableScripts,m=Po(a),v=c.get(m);v||(v=s.querySelector(Ql(m)),v||(a=h({src:a,async:!0,type:"module"},i),(i=Fn.get(m))&&Uh(a,i),v=s.createElement("script"),$t(v),Xt(v,"link",a),s.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},c.set(m,v))}}function mw(a,i,s,c){var m=(m=At.current)?tc(m):null;if(!m)throw Error(r(446));switch(a){case"meta":case"title":return null;case"style":return typeof s.precedence=="string"&&typeof s.href=="string"?(i=_o(s.href),s=Wi(m).hoistableStyles,c=s.get(i),c||(c={type:"style",instance:null,count:0,state:null},s.set(i,c)),c):{type:"void",instance:null,count:0,state:null};case"link":if(s.rel==="stylesheet"&&typeof s.href=="string"&&typeof s.precedence=="string"){a=_o(s.href);var v=Wi(m).hoistableStyles,j=v.get(a);if(j||(m=m.ownerDocument||m,j={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},v.set(a,j),(v=m.querySelector(Zl(a)))&&!v._p&&(j.instance=v,j.state.loading=5),Fn.has(a)||(s={rel:"preload",as:"style",href:s.href,crossOrigin:s.crossOrigin,integrity:s.integrity,media:s.media,hrefLang:s.hrefLang,referrerPolicy:s.referrerPolicy},Fn.set(a,s),v||d4(m,a,s,j.state))),i&&c===null)throw Error(r(528,""));return j}if(i&&c!==null)throw Error(r(529,""));return null;case"script":return i=s.async,s=s.src,typeof s=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=Po(s),s=Wi(m).hoistableScripts,c=s.get(i),c||(c={type:"script",instance:null,count:0,state:null},s.set(i,c)),c):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,a))}}function _o(a){return'href="'+qn(a)+'"'}function Zl(a){return'link[rel="stylesheet"]['+a+"]"}function gw(a){return h({},a,{"data-precedence":a.precedence,precedence:null})}function d4(a,i,s,c){a.querySelector('link[rel="preload"][as="style"]['+i+"]")?c.loading=1:(i=a.createElement("link"),c.preload=i,i.addEventListener("load",function(){return c.loading|=1}),i.addEventListener("error",function(){return c.loading|=2}),Xt(i,"link",s),$t(i),a.head.appendChild(i))}function Po(a){return'[src="'+qn(a)+'"]'}function Ql(a){return"script[async]"+a}function vw(a,i,s){if(i.count++,i.instance===null)switch(i.type){case"style":var c=a.querySelector('style[data-href~="'+qn(s.href)+'"]');if(c)return i.instance=c,$t(c),c;var m=h({},s,{"data-href":s.href,"data-precedence":s.precedence,href:null,precedence:null});return c=(a.ownerDocument||a).createElement("style"),$t(c),Xt(c,"style",m),nc(c,s.precedence,a),i.instance=c;case"stylesheet":m=_o(s.href);var v=a.querySelector(Zl(m));if(v)return i.state.loading|=4,i.instance=v,$t(v),v;c=gw(s),(m=Fn.get(m))&&Bh(c,m),v=(a.ownerDocument||a).createElement("link"),$t(v);var j=v;return j._p=new Promise(function(C,D){j.onload=C,j.onerror=D}),Xt(v,"link",c),i.state.loading|=4,nc(v,s.precedence,a),i.instance=v;case"script":return v=Po(s.src),(m=a.querySelector(Ql(v)))?(i.instance=m,$t(m),m):(c=s,(m=Fn.get(v))&&(c=h({},s),Uh(c,m)),a=a.ownerDocument||a,m=a.createElement("script"),$t(m),Xt(m,"link",c),a.head.appendChild(m),i.instance=m);case"void":return null;default:throw Error(r(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(c=i.instance,i.state.loading|=4,nc(c,s.precedence,a));return i.instance}function nc(a,i,s){for(var c=s.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),m=c.length?c[c.length-1]:null,v=m,j=0;j<c.length;j++){var C=c[j];if(C.dataset.precedence===i)v=C;else if(v!==m)break}v?v.parentNode.insertBefore(a,v.nextSibling):(i=s.nodeType===9?s.head:s,i.insertBefore(a,i.firstChild))}function Bh(a,i){a.crossOrigin==null&&(a.crossOrigin=i.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=i.referrerPolicy),a.title==null&&(a.title=i.title)}function Uh(a,i){a.crossOrigin==null&&(a.crossOrigin=i.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=i.referrerPolicy),a.integrity==null&&(a.integrity=i.integrity)}var rc=null;function yw(a,i,s){if(rc===null){var c=new Map,m=rc=new Map;m.set(s,c)}else m=rc,c=m.get(s),c||(c=new Map,m.set(s,c));if(c.has(a))return c;for(c.set(a,null),s=s.getElementsByTagName(a),m=0;m<s.length;m++){var v=s[m];if(!(v[fl]||v[Jt]||a==="link"&&v.getAttribute("rel")==="stylesheet")&&v.namespaceURI!=="http://www.w3.org/2000/svg"){var j=v.getAttribute(i)||"";j=a+j;var C=c.get(j);C?C.push(v):c.set(j,[v])}}return c}function bw(a,i,s){a=a.ownerDocument||a,a.head.insertBefore(s,i==="title"?a.querySelector("head > title"):null)}function p4(a,i,s){if(s===1||i.itemProp!=null)return!1;switch(a){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return a=i.disabled,typeof i.precedence=="string"&&a==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function xw(a){return!(a.type==="stylesheet"&&(a.state.loading&3)===0)}var Jl=null;function h4(){}function m4(a,i,s){if(Jl===null)throw Error(r(475));var c=Jl;if(i.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var m=_o(s.href),v=a.querySelector(Zl(m));if(v){a=v._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(c.count++,c=ac.bind(c),a.then(c,c)),i.state.loading|=4,i.instance=v,$t(v);return}v=a.ownerDocument||a,s=gw(s),(m=Fn.get(m))&&Bh(s,m),v=v.createElement("link"),$t(v);var j=v;j._p=new Promise(function(C,D){j.onload=C,j.onerror=D}),Xt(v,"link",s),i.instance=v}c.stylesheets===null&&(c.stylesheets=new Map),c.stylesheets.set(i,a),(a=i.state.preload)&&(i.state.loading&3)===0&&(c.count++,i=ac.bind(c),a.addEventListener("load",i),a.addEventListener("error",i))}}function g4(){if(Jl===null)throw Error(r(475));var a=Jl;return a.stylesheets&&a.count===0&&Ih(a,a.stylesheets),0<a.count?function(i){var s=setTimeout(function(){if(a.stylesheets&&Ih(a,a.stylesheets),a.unsuspend){var c=a.unsuspend;a.unsuspend=null,c()}},6e4);return a.unsuspend=i,function(){a.unsuspend=null,clearTimeout(s)}}:null}function ac(){if(this.count--,this.count===0){if(this.stylesheets)Ih(this,this.stylesheets);else if(this.unsuspend){var a=this.unsuspend;this.unsuspend=null,a()}}}var ic=null;function Ih(a,i){a.stylesheets=null,a.unsuspend!==null&&(a.count++,ic=new Map,i.forEach(v4,a),ic=null,ac.call(a))}function v4(a,i){if(!(i.state.loading&4)){var s=ic.get(a);if(s)var c=s.get(null);else{s=new Map,ic.set(a,s);for(var m=a.querySelectorAll("link[data-precedence],style[data-precedence]"),v=0;v<m.length;v++){var j=m[v];(j.nodeName==="LINK"||j.getAttribute("media")!=="not all")&&(s.set(j.dataset.precedence,j),c=j)}c&&s.set(null,c)}m=i.instance,j=m.getAttribute("data-precedence"),v=s.get(j)||c,v===c&&s.set(null,m),s.set(j,m),this.count++,c=ac.bind(this),m.addEventListener("load",c),m.addEventListener("error",c),v?v.parentNode.insertBefore(m,v.nextSibling):(a=a.nodeType===9?a.head:a,a.insertBefore(m,a.firstChild)),i.state.loading|=4}}var es={$$typeof:M,Provider:null,Consumer:null,_currentValue:ie,_currentValue2:ie,_threadCount:0};function y4(a,i,s,c,m,v,j,C){this.tag=1,this.containerInfo=a,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=li(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=li(0),this.hiddenUpdates=li(null),this.identifierPrefix=c,this.onUncaughtError=m,this.onCaughtError=v,this.onRecoverableError=j,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=C,this.incompleteTransitions=new Map}function ww(a,i,s,c,m,v,j,C,D,U,Z,J){return a=new y4(a,i,s,j,C,D,U,J),i=1,v===!0&&(i|=24),v=On(3,null,null,i),a.current=v,v.stateNode=a,i=Sp(),i.refCount++,a.pooledCache=i,i.refCount++,v.memoizedState={element:c,isDehydrated:s,cache:i},jp(v),a}function Sw(a){return a?(a=so,a):so}function Ew(a,i,s,c,m,v){m=Sw(m),c.context===null?c.context=m:c.pendingContext=m,c=ja(i),c.payload={element:s},v=v===void 0?null:v,v!==null&&(c.callback=v),s=Ta(a,c,i),s!==null&&(Mn(s,a,i),Ml(s,a,i))}function Aw(a,i){if(a=a.memoizedState,a!==null&&a.dehydrated!==null){var s=a.retryLane;a.retryLane=s!==0&&s<i?s:i}}function qh(a,i){Aw(a,i),(a=a.alternate)&&Aw(a,i)}function Ow(a){if(a.tag===13){var i=lo(a,67108864);i!==null&&Mn(i,a,67108864),qh(a,67108864)}}var oc=!0;function b4(a,i,s,c){var m=$.T;$.T=null;var v=G.p;try{G.p=2,Hh(a,i,s,c)}finally{G.p=v,$.T=m}}function x4(a,i,s,c){var m=$.T;$.T=null;var v=G.p;try{G.p=8,Hh(a,i,s,c)}finally{G.p=v,$.T=m}}function Hh(a,i,s,c){if(oc){var m=Yh(c);if(m===null)Mh(a,i,c,lc,s),Tw(a,c);else if(S4(m,a,i,s,c))c.stopPropagation();else if(Tw(a,c),i&4&&-1<w4.indexOf(a)){for(;m!==null;){var v=Fi(m);if(v!==null)switch(v.tag){case 3:if(v=v.stateNode,v.current.memoizedState.isDehydrated){var j=Zt(v.pendingLanes);if(j!==0){var C=v;for(C.pendingLanes|=2,C.entangledLanes|=2;j;){var D=1<<31-ke(j);C.entanglements[1]|=D,j&=~D}Or(v),(Xe&6)===0&&(Yu=mt()+500,Xl(0))}}break;case 13:C=lo(v,2),C!==null&&Mn(C,v,2),Gu(),qh(v,2)}if(v=Yh(c),v===null&&Mh(a,i,c,lc,s),v===m)break;m=v}m!==null&&c.stopPropagation()}else Mh(a,i,c,null,s)}}function Yh(a){return a=Fd(a),Kh(a)}var lc=null;function Kh(a){if(lc=null,a=Vi(a),a!==null){var i=l(a);if(i===null)a=null;else{var s=i.tag;if(s===13){if(a=u(i),a!==null)return a;a=null}else if(s===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;a=null}else i!==a&&(a=null)}}return lc=a,null}function jw(a){switch(a){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(X()){case ne:return 2;case F:return 8;case le:case W:return 32;case oe:return 268435456;default:return 32}default:return 32}}var Gh=!1,Ua=null,Ia=null,qa=null,ts=new Map,ns=new Map,Ha=[],w4="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Tw(a,i){switch(a){case"focusin":case"focusout":Ua=null;break;case"dragenter":case"dragleave":Ia=null;break;case"mouseover":case"mouseout":qa=null;break;case"pointerover":case"pointerout":ts.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ns.delete(i.pointerId)}}function rs(a,i,s,c,m,v){return a===null||a.nativeEvent!==v?(a={blockedOn:i,domEventName:s,eventSystemFlags:c,nativeEvent:v,targetContainers:[m]},i!==null&&(i=Fi(i),i!==null&&Ow(i)),a):(a.eventSystemFlags|=c,i=a.targetContainers,m!==null&&i.indexOf(m)===-1&&i.push(m),a)}function S4(a,i,s,c,m){switch(i){case"focusin":return Ua=rs(Ua,a,i,s,c,m),!0;case"dragenter":return Ia=rs(Ia,a,i,s,c,m),!0;case"mouseover":return qa=rs(qa,a,i,s,c,m),!0;case"pointerover":var v=m.pointerId;return ts.set(v,rs(ts.get(v)||null,a,i,s,c,m)),!0;case"gotpointercapture":return v=m.pointerId,ns.set(v,rs(ns.get(v)||null,a,i,s,c,m)),!0}return!1}function Cw(a){var i=Vi(a.target);if(i!==null){var s=l(i);if(s!==null){if(i=s.tag,i===13){if(i=u(s),i!==null){a.blockedOn=i,mM(a.priority,function(){if(s.tag===13){var c=kn();c=Ld(c);var m=lo(s,c);m!==null&&Mn(m,s,c),qh(s,c)}});return}}else if(i===3&&s.stateNode.current.memoizedState.isDehydrated){a.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}a.blockedOn=null}function sc(a){if(a.blockedOn!==null)return!1;for(var i=a.targetContainers;0<i.length;){var s=Yh(a.nativeEvent);if(s===null){s=a.nativeEvent;var c=new s.constructor(s.type,s);Vd=c,s.target.dispatchEvent(c),Vd=null}else return i=Fi(s),i!==null&&Ow(i),a.blockedOn=s,!1;i.shift()}return!0}function kw(a,i,s){sc(a)&&s.delete(i)}function E4(){Gh=!1,Ua!==null&&sc(Ua)&&(Ua=null),Ia!==null&&sc(Ia)&&(Ia=null),qa!==null&&sc(qa)&&(qa=null),ts.forEach(kw),ns.forEach(kw)}function uc(a,i){a.blockedOn===i&&(a.blockedOn=null,Gh||(Gh=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,E4)))}var cc=null;function Mw(a){cc!==a&&(cc=a,e.unstable_scheduleCallback(e.unstable_NormalPriority,function(){cc===a&&(cc=null);for(var i=0;i<a.length;i+=3){var s=a[i],c=a[i+1],m=a[i+2];if(typeof c!="function"){if(Kh(c||s)===null)continue;break}var v=Fi(s);v!==null&&(a.splice(i,3),i-=3,Kp(v,{pending:!0,data:m,method:s.method,action:c},c,m))}}))}function as(a){function i(D){return uc(D,a)}Ua!==null&&uc(Ua,a),Ia!==null&&uc(Ia,a),qa!==null&&uc(qa,a),ts.forEach(i),ns.forEach(i);for(var s=0;s<Ha.length;s++){var c=Ha[s];c.blockedOn===a&&(c.blockedOn=null)}for(;0<Ha.length&&(s=Ha[0],s.blockedOn===null);)Cw(s),s.blockedOn===null&&Ha.shift();if(s=(a.ownerDocument||a).$$reactFormReplay,s!=null)for(c=0;c<s.length;c+=3){var m=s[c],v=s[c+1],j=m[pn]||null;if(typeof v=="function")j||Mw(s);else if(j){var C=null;if(v&&v.hasAttribute("formAction")){if(m=v,j=v[pn]||null)C=j.formAction;else if(Kh(m)!==null)continue}else C=j.action;typeof C=="function"?s[c+1]=C:(s.splice(c,3),c-=3),Mw(s)}}}function Xh(a){this._internalRoot=a}fc.prototype.render=Xh.prototype.render=function(a){var i=this._internalRoot;if(i===null)throw Error(r(409));var s=i.current,c=kn();Ew(s,c,a,i,null,null)},fc.prototype.unmount=Xh.prototype.unmount=function(){var a=this._internalRoot;if(a!==null){this._internalRoot=null;var i=a.containerInfo;Ew(a.current,2,null,a,null,null),Gu(),i[Xi]=null}};function fc(a){this._internalRoot=a}fc.prototype.unstable_scheduleHydration=function(a){if(a){var i=Xy();a={blockedOn:null,target:a,priority:i};for(var s=0;s<Ha.length&&i!==0&&i<Ha[s].priority;s++);Ha.splice(s,0,a),s===0&&Cw(a)}};var _w=t.version;if(_w!=="19.1.1")throw Error(r(527,_w,"19.1.1"));G.findDOMNode=function(a){var i=a._reactInternals;if(i===void 0)throw typeof a.render=="function"?Error(r(188)):(a=Object.keys(a).join(","),Error(r(268,a)));return a=d(i),a=a!==null?p(a):null,a=a===null?null:a.stateNode,a};var A4={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:$,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var dc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!dc.isDisabled&&dc.supportsFiber)try{de=dc.inject(A4),xe=dc}catch{}}return ls.createRoot=function(a,i){if(!o(a))throw Error(r(299));var s=!1,c="",m=Xx,v=Vx,j=Fx,C=null;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onUncaughtError!==void 0&&(m=i.onUncaughtError),i.onCaughtError!==void 0&&(v=i.onCaughtError),i.onRecoverableError!==void 0&&(j=i.onRecoverableError),i.unstable_transitionCallbacks!==void 0&&(C=i.unstable_transitionCallbacks)),i=ww(a,1,!1,null,null,s,c,m,v,j,C,null),a[Xi]=i.current,kh(a),new Xh(i)},ls.hydrateRoot=function(a,i,s){if(!o(a))throw Error(r(299));var c=!1,m="",v=Xx,j=Vx,C=Fx,D=null,U=null;return s!=null&&(s.unstable_strictMode===!0&&(c=!0),s.identifierPrefix!==void 0&&(m=s.identifierPrefix),s.onUncaughtError!==void 0&&(v=s.onUncaughtError),s.onCaughtError!==void 0&&(j=s.onCaughtError),s.onRecoverableError!==void 0&&(C=s.onRecoverableError),s.unstable_transitionCallbacks!==void 0&&(D=s.unstable_transitionCallbacks),s.formState!==void 0&&(U=s.formState)),i=ww(a,1,!0,i,s??null,c,m,v,j,C,D,U),i.context=Sw(null),s=i.current,c=kn(),c=Ld(c),m=ja(c),m.callback=null,Ta(s,m,c),s=c,i.current.lanes=s,ut(i,s),Or(i),a[Xi]=i.current,kh(a),new fc(i)},ls.version="19.1.1",ls}var Yw;function r_(){if(Yw)return Qh.exports;Yw=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch{}}return e(),Qh.exports=n_(),Qh.exports}var a_=r_();/**
 * react-router v7.9.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Kw="popstate";function i_(e={}){function t(r,o){let{pathname:l,search:u,hash:f}=r.location;return Fg("",{pathname:l,search:u,hash:f},o.state&&o.state.usr||null,o.state&&o.state.key||"default")}function n(r,o){return typeof o=="string"?o:js(o)}return l_(t,n,null,e)}function pt(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function mr(e,t){if(!e)try{throw new Error(t)}catch{}}function o_(){return Math.random().toString(36).substring(2,10)}function Gw(e,t){return{usr:e.state,key:e.key,idx:t}}function Fg(e,t,n=null,r){return{pathname:typeof e=="string"?e:e.pathname,search:"",hash:"",...typeof t=="string"?Jo(t):t,state:n,key:t&&t.key||r||o_()}}function js({pathname:e="/",search:t="",hash:n=""}){return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),n&&n!=="#"&&(e+=n.charAt(0)==="#"?n:"#"+n),e}function Jo(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf("?");r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function l_(e,t,n,r={}){let{window:o=document.defaultView,v5Compat:l=!1}=r,u=o.history,f="POP",d=null,p=h();p==null&&(p=0,u.replaceState({...u.state,idx:p},""));function h(){return(u.state||{idx:null}).idx}function g(){f="POP";let E=h(),T=E==null?null:E-p;p=E,d&&d({action:f,location:S.location,delta:T})}function y(E,T){f="PUSH";let k=Fg(S.location,E,T);p=h()+1;let M=Gw(k,p),P=S.createHref(k);try{u.pushState(M,"",P)}catch(_){if(_ instanceof DOMException&&_.name==="DataCloneError")throw _;o.location.assign(P)}l&&d&&d({action:f,location:S.location,delta:1})}function x(E,T){f="REPLACE";let k=Fg(S.location,E,T);p=h();let M=Gw(k,p),P=S.createHref(k);u.replaceState(M,"",P),l&&d&&d({action:f,location:S.location,delta:0})}function A(E){return s_(E)}let S={get action(){return f},get location(){return e(o,u)},listen(E){if(d)throw new Error("A history only accepts one active listener");return o.addEventListener(Kw,g),d=E,()=>{o.removeEventListener(Kw,g),d=null}},createHref(E){return t(o,E)},createURL:A,encodeLocation(E){let T=A(E);return{pathname:T.pathname,search:T.search,hash:T.hash}},push:y,replace:x,go(E){return u.go(E)}};return S}function s_(e,t=!1){let n="http://localhost";typeof window<"u"&&(n=window.location.origin!=="null"?window.location.origin:window.location.href),pt(n,"No window.location.(origin|href) available to create URL");let r=typeof e=="string"?e:js(e);return r=r.replace(/ $/,"%20"),!t&&r.startsWith("//")&&(r=n+r),new URL(r,n)}function $O(e,t,n="/"){return u_(e,t,n,!1)}function u_(e,t,n,r){let o=typeof t=="string"?Jo(t):t,l=sa(o.pathname||"/",n);if(l==null)return null;let u=LO(e);c_(u);let f=null;for(let d=0;f==null&&d<u.length;++d){let p=w_(l);f=b_(u[d],p,r)}return f}function LO(e,t=[],n=[],r="",o=!1){let l=(u,f,d=o,p)=>{let h={relativePath:p===void 0?u.path||"":p,caseSensitive:u.caseSensitive===!0,childrenIndex:f,route:u};if(h.relativePath.startsWith("/")){if(!h.relativePath.startsWith(r)&&d)return;pt(h.relativePath.startsWith(r),`Absolute route path "${h.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),h.relativePath=h.relativePath.slice(r.length)}let g=ia([r,h.relativePath]),y=n.concat(h);u.children&&u.children.length>0&&(pt(u.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${g}".`),LO(u.children,t,y,g,d)),!(u.path==null&&!u.index)&&t.push({path:g,score:v_(g,u.index),routesMeta:y})};return e.forEach((u,f)=>{if(u.path===""||!u.path?.includes("?"))l(u,f);else for(let d of BO(u.path))l(u,f,!0,d)}),t}function BO(e){let t=e.split("/");if(t.length===0)return[];let[n,...r]=t,o=n.endsWith("?"),l=n.replace(/\?$/,"");if(r.length===0)return o?[l,""]:[l];let u=BO(r.join("/")),f=[];return f.push(...u.map(d=>d===""?l:[l,d].join("/"))),o&&f.push(...u),f.map(d=>e.startsWith("/")&&d===""?"/":d)}function c_(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:y_(t.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}var f_=/^:[\w-]+$/,d_=3,p_=2,h_=1,m_=10,g_=-2,Xw=e=>e==="*";function v_(e,t){let n=e.split("/"),r=n.length;return n.some(Xw)&&(r+=g_),t&&(r+=p_),n.filter(o=>!Xw(o)).reduce((o,l)=>o+(f_.test(l)?d_:l===""?h_:m_),r)}function y_(e,t){return e.length===t.length&&e.slice(0,-1).every((r,o)=>r===t[o])?e[e.length-1]-t[t.length-1]:0}function b_(e,t,n=!1){let{routesMeta:r}=e,o={},l="/",u=[];for(let f=0;f<r.length;++f){let d=r[f],p=f===r.length-1,h=l==="/"?t:t.slice(l.length)||"/",g=rf({path:d.relativePath,caseSensitive:d.caseSensitive,end:p},h),y=d.route;if(!g&&p&&n&&!r[r.length-1].route.index&&(g=rf({path:d.relativePath,caseSensitive:d.caseSensitive,end:!1},h)),!g)return null;Object.assign(o,g.params),u.push({params:o,pathname:ia([l,g.pathname]),pathnameBase:O_(ia([l,g.pathnameBase])),route:y}),g.pathnameBase!=="/"&&(l=ia([l,g.pathnameBase]))}return u}function rf(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=x_(e.path,e.caseSensitive,e.end),o=t.match(n);if(!o)return null;let l=o[0],u=l.replace(/(.)\/+$/,"$1"),f=o.slice(1);return{params:r.reduce((p,{paramName:h,isOptional:g},y)=>{if(h==="*"){let A=f[y]||"";u=l.slice(0,l.length-A.length).replace(/(.)\/+$/,"$1")}const x=f[y];return g&&!x?p[h]=void 0:p[h]=(x||"").replace(/%2F/g,"/"),p},{}),pathname:l,pathnameBase:u,pattern:e}}function x_(e,t=!1,n=!0){mr(e==="*"||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let r=[],o="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(u,f,d)=>(r.push({paramName:f,isOptional:d!=null}),d?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return e.endsWith("*")?(r.push({paramName:"*"}),o+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?o+="\\/*$":e!==""&&e!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,t?void 0:"i"),r]}function w_(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return mr(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function sa(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);return r&&r!=="/"?null:e.slice(n)||"/"}function S_(e,t="/"){let{pathname:n,search:r="",hash:o=""}=typeof e=="string"?Jo(e):e;return{pathname:n?n.startsWith("/")?n:E_(n,t):t,search:j_(r),hash:T_(o)}}function E_(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(o=>{o===".."?n.length>1&&n.pop():o!=="."&&n.push(o)}),n.length>1?n.join("/"):"/"}function tm(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function A_(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function Zv(e){let t=A_(e);return t.map((n,r)=>r===t.length-1?n.pathname:n.pathnameBase)}function Qv(e,t,n,r=!1){let o;typeof e=="string"?o=Jo(e):(o={...e},pt(!o.pathname||!o.pathname.includes("?"),tm("?","pathname","search",o)),pt(!o.pathname||!o.pathname.includes("#"),tm("#","pathname","hash",o)),pt(!o.search||!o.search.includes("#"),tm("#","search","hash",o)));let l=e===""||o.pathname==="",u=l?"/":o.pathname,f;if(u==null)f=n;else{let g=t.length-1;if(!r&&u.startsWith("..")){let y=u.split("/");for(;y[0]==="..";)y.shift(),g-=1;o.pathname=y.join("/")}f=g>=0?t[g]:"/"}let d=S_(o,f),p=u&&u!=="/"&&u.endsWith("/"),h=(l||u===".")&&n.endsWith("/");return!d.pathname.endsWith("/")&&(p||h)&&(d.pathname+="/"),d}var ia=e=>e.join("/").replace(/\/\/+/g,"/"),O_=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),j_=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,T_=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function C_(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}var UO=["POST","PUT","PATCH","DELETE"];new Set(UO);var k_=["GET",...UO];new Set(k_);var el=b.createContext(null);el.displayName="DataRouter";var Ff=b.createContext(null);Ff.displayName="DataRouterState";b.createContext(!1);var IO=b.createContext({isTransitioning:!1});IO.displayName="ViewTransition";var M_=b.createContext(new Map);M_.displayName="Fetchers";var __=b.createContext(null);__.displayName="Await";var br=b.createContext(null);br.displayName="Navigation";var Ls=b.createContext(null);Ls.displayName="Location";var Rr=b.createContext({outlet:null,matches:[],isDataRoute:!1});Rr.displayName="Route";var Jv=b.createContext(null);Jv.displayName="RouteError";function P_(e,{relative:t}={}){pt(tl(),"useHref() may be used only in the context of a <Router> component.");let{basename:n,navigator:r}=b.useContext(br),{hash:o,pathname:l,search:u}=Bs(e,{relative:t}),f=l;return n!=="/"&&(f=l==="/"?n:ia([n,l])),r.createHref({pathname:f,search:u,hash:o})}function tl(){return b.useContext(Ls)!=null}function ni(){return pt(tl(),"useLocation() may be used only in the context of a <Router> component."),b.useContext(Ls).location}var qO="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function HO(e){b.useContext(br).static||b.useLayoutEffect(e)}function YO(){let{isDataRoute:e}=b.useContext(Rr);return e?K_():D_()}function D_(){pt(tl(),"useNavigate() may be used only in the context of a <Router> component.");let e=b.useContext(el),{basename:t,navigator:n}=b.useContext(br),{matches:r}=b.useContext(Rr),{pathname:o}=ni(),l=JSON.stringify(Zv(r)),u=b.useRef(!1);return HO(()=>{u.current=!0}),b.useCallback((d,p={})=>{if(mr(u.current,qO),!u.current)return;if(typeof d=="number"){n.go(d);return}let h=Qv(d,JSON.parse(l),o,p.relative==="path");e==null&&t!=="/"&&(h.pathname=h.pathname==="/"?t:ia([t,h.pathname])),(p.replace?n.replace:n.push)(h,p.state,p)},[t,n,l,o,e])}b.createContext(null);function Bs(e,{relative:t}={}){let{matches:n}=b.useContext(Rr),{pathname:r}=ni(),o=JSON.stringify(Zv(n));return b.useMemo(()=>Qv(e,JSON.parse(o),r,t==="path"),[e,o,r,t])}function z_(e,t){return KO(e,t)}function KO(e,t,n,r,o){pt(tl(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:l}=b.useContext(br),{matches:u}=b.useContext(Rr),f=u[u.length-1],d=f?f.params:{},p=f?f.pathname:"/",h=f?f.pathnameBase:"/",g=f&&f.route;{let k=g&&g.path||"";GO(p,!g||k.endsWith("*")||k.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${k}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${k}"> to <Route path="${k==="/"?"*":`${k}/*`}">.`)}let y=ni(),x;if(t){let k=typeof t=="string"?Jo(t):t;pt(h==="/"||k.pathname?.startsWith(h),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${h}" but pathname "${k.pathname}" was given in the \`location\` prop.`),x=k}else x=y;let A=x.pathname||"/",S=A;if(h!=="/"){let k=h.replace(/^\//,"").split("/");S="/"+A.replace(/^\//,"").split("/").slice(k.length).join("/")}let E=$O(e,{pathname:S});mr(g||E!=null,`No routes matched location "${x.pathname}${x.search}${x.hash}" `),mr(E==null||E[E.length-1].route.element!==void 0||E[E.length-1].route.Component!==void 0||E[E.length-1].route.lazy!==void 0,`Matched leaf route at location "${x.pathname}${x.search}${x.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let T=B_(E&&E.map(k=>Object.assign({},k,{params:Object.assign({},d,k.params),pathname:ia([h,l.encodeLocation?l.encodeLocation(k.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:k.pathname]),pathnameBase:k.pathnameBase==="/"?h:ia([h,l.encodeLocation?l.encodeLocation(k.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:k.pathnameBase])})),u,n,r,o);return t&&T?b.createElement(Ls.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...x},navigationType:"POP"}},T):T}function R_(){let e=Y_(),t=C_(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r="rgba(200,200,200, 0.5)",o={padding:"0.5rem",backgroundColor:r},l={padding:"2px 4px",backgroundColor:r},u=null;return u=b.createElement(b.Fragment,null,b.createElement("p",null,"💿 Hey developer 👋"),b.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",b.createElement("code",{style:l},"ErrorBoundary")," or"," ",b.createElement("code",{style:l},"errorElement")," prop on your route.")),b.createElement(b.Fragment,null,b.createElement("h2",null,"Unexpected Application Error!"),b.createElement("h3",{style:{fontStyle:"italic"}},t),n?b.createElement("pre",{style:o},n):null,u)}var N_=b.createElement(R_,null),$_=class extends b.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.unstable_onError&&this.props.unstable_onError(e,t)}render(){return this.state.error!==void 0?b.createElement(Rr.Provider,{value:this.props.routeContext},b.createElement(Jv.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function L_({routeContext:e,match:t,children:n}){let r=b.useContext(el);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),b.createElement(Rr.Provider,{value:e},n)}function B_(e,t=[],n=null,r=null,o=null){if(e==null){if(!n)return null;if(n.errors)e=n.matches;else if(t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let l=e,u=n?.errors;if(u!=null){let p=l.findIndex(h=>h.route.id&&u?.[h.route.id]!==void 0);pt(p>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(u).join(",")}`),l=l.slice(0,Math.min(l.length,p+1))}let f=!1,d=-1;if(n)for(let p=0;p<l.length;p++){let h=l[p];if((h.route.HydrateFallback||h.route.hydrateFallbackElement)&&(d=p),h.route.id){let{loaderData:g,errors:y}=n,x=h.route.loader&&!g.hasOwnProperty(h.route.id)&&(!y||y[h.route.id]===void 0);if(h.route.lazy||x){f=!0,d>=0?l=l.slice(0,d+1):l=[l[0]];break}}}return l.reduceRight((p,h,g)=>{let y,x=!1,A=null,S=null;n&&(y=u&&h.route.id?u[h.route.id]:void 0,A=h.route.errorElement||N_,f&&(d<0&&g===0?(GO("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),x=!0,S=null):d===g&&(x=!0,S=h.route.hydrateFallbackElement||null)));let E=t.concat(l.slice(0,g+1)),T=()=>{let k;return y?k=A:x?k=S:h.route.Component?k=b.createElement(h.route.Component,null):h.route.element?k=h.route.element:k=p,b.createElement(L_,{match:h,routeContext:{outlet:p,matches:E,isDataRoute:n!=null},children:k})};return n&&(h.route.ErrorBoundary||h.route.errorElement||g===0)?b.createElement($_,{location:n.location,revalidation:n.revalidation,component:A,error:y,children:T(),routeContext:{outlet:null,matches:E,isDataRoute:!0},unstable_onError:r}):T()},null)}function e0(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function U_(e){let t=b.useContext(el);return pt(t,e0(e)),t}function I_(e){let t=b.useContext(Ff);return pt(t,e0(e)),t}function q_(e){let t=b.useContext(Rr);return pt(t,e0(e)),t}function t0(e){let t=q_(e),n=t.matches[t.matches.length-1];return pt(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function H_(){return t0("useRouteId")}function Y_(){let e=b.useContext(Jv),t=I_("useRouteError"),n=t0("useRouteError");return e!==void 0?e:t.errors?.[n]}function K_(){let{router:e}=U_("useNavigate"),t=t0("useNavigate"),n=b.useRef(!1);return HO(()=>{n.current=!0}),b.useCallback(async(o,l={})=>{mr(n.current,qO),n.current&&(typeof o=="number"?e.navigate(o):await e.navigate(o,{fromRouteId:t,...l}))},[e,t])}var Vw={};function GO(e,t,n){!t&&!Vw[e]&&(Vw[e]=!0,mr(!1,n))}b.memo(G_);function G_({routes:e,future:t,state:n,unstable_onError:r}){return KO(e,void 0,n,r,t)}function X_({to:e,replace:t,state:n,relative:r}){pt(tl(),"<Navigate> may be used only in the context of a <Router> component.");let{static:o}=b.useContext(br);mr(!o,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:l}=b.useContext(Rr),{pathname:u}=ni(),f=YO(),d=Qv(e,Zv(l),u,r==="path"),p=JSON.stringify(d);return b.useEffect(()=>{f(JSON.parse(p),{replace:t,state:n,relative:r})},[f,p,r,t,n]),null}function Wg(e){pt(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function V_({basename:e="/",children:t=null,location:n,navigationType:r="POP",navigator:o,static:l=!1}){pt(!tl(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let u=e.replace(/^\/*/,"/"),f=b.useMemo(()=>({basename:u,navigator:o,static:l,future:{}}),[u,o,l]);typeof n=="string"&&(n=Jo(n));let{pathname:d="/",search:p="",hash:h="",state:g=null,key:y="default"}=n,x=b.useMemo(()=>{let A=sa(d,u);return A==null?null:{location:{pathname:A,search:p,hash:h,state:g,key:y},navigationType:r}},[u,d,p,h,g,y,r]);return mr(x!=null,`<Router basename="${u}"> is not able to match the URL "${d}${p}${h}" because it does not start with the basename, so the <Router> won't render anything.`),x==null?null:b.createElement(br.Provider,{value:f},b.createElement(Ls.Provider,{children:t,value:x}))}function F_({children:e,location:t}){return z_(Zg(e),t)}function Zg(e,t=[]){let n=[];return b.Children.forEach(e,(r,o)=>{if(!b.isValidElement(r))return;let l=[...t,o];if(r.type===b.Fragment){n.push.apply(n,Zg(r.props.children,l));return}pt(r.type===Wg,`[${typeof r.type=="string"?r.type:r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),pt(!r.props.index||!r.props.children,"An index route cannot have child routes.");let u={id:r.props.id||l.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,middleware:r.props.middleware,loader:r.props.loader,action:r.props.action,hydrateFallbackElement:r.props.hydrateFallbackElement,HydrateFallback:r.props.HydrateFallback,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.hasErrorBoundary===!0||r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(u.children=Zg(r.props.children,l)),n.push(u)}),n}var Wc="get",Zc="application/x-www-form-urlencoded";function Wf(e){return e!=null&&typeof e.tagName=="string"}function W_(e){return Wf(e)&&e.tagName.toLowerCase()==="button"}function Z_(e){return Wf(e)&&e.tagName.toLowerCase()==="form"}function Q_(e){return Wf(e)&&e.tagName.toLowerCase()==="input"}function J_(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function eP(e,t){return e.button===0&&(!t||t==="_self")&&!J_(e)}var vc=null;function tP(){if(vc===null)try{new FormData(document.createElement("form"),0),vc=!1}catch{vc=!0}return vc}var nP=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function nm(e){return e!=null&&!nP.has(e)?(mr(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Zc}"`),null):e}function rP(e,t){let n,r,o,l,u;if(Z_(e)){let f=e.getAttribute("action");r=f?sa(f,t):null,n=e.getAttribute("method")||Wc,o=nm(e.getAttribute("enctype"))||Zc,l=new FormData(e)}else if(W_(e)||Q_(e)&&(e.type==="submit"||e.type==="image")){let f=e.form;if(f==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let d=e.getAttribute("formaction")||f.getAttribute("action");if(r=d?sa(d,t):null,n=e.getAttribute("formmethod")||f.getAttribute("method")||Wc,o=nm(e.getAttribute("formenctype"))||nm(f.getAttribute("enctype"))||Zc,l=new FormData(f,e),!tP()){let{name:p,type:h,value:g}=e;if(h==="image"){let y=p?`${p}.`:"";l.append(`${y}x`,"0"),l.append(`${y}y`,"0")}else p&&l.append(p,g)}}else{if(Wf(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');n=Wc,r=null,o=Zc,u=e}return l&&o==="text/plain"&&(u=l,l=void 0),{action:r,method:n.toLowerCase(),encType:o,formData:l,body:u}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function n0(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function aP(e,t,n){let r=typeof e=="string"?new URL(e,typeof window>"u"?"server://singlefetch/":window.location.origin):e;return r.pathname==="/"?r.pathname=`_root.${n}`:t&&sa(r.pathname,t)==="/"?r.pathname=`${t.replace(/\/$/,"")}/_root.${n}`:r.pathname=`${r.pathname.replace(/\/$/,"")}.${n}`,r}async function iP(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch{return window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function oP(e){return e==null?!1:e.href==null?e.rel==="preload"&&typeof e.imageSrcSet=="string"&&typeof e.imageSizes=="string":typeof e.rel=="string"&&typeof e.href=="string"}async function lP(e,t,n){let r=await Promise.all(e.map(async o=>{let l=t.routes[o.route.id];if(l){let u=await iP(l,n);return u.links?u.links():[]}return[]}));return fP(r.flat(1).filter(oP).filter(o=>o.rel==="stylesheet"||o.rel==="preload").map(o=>o.rel==="stylesheet"?{...o,rel:"prefetch",as:"style"}:{...o,rel:"prefetch"}))}function Fw(e,t,n,r,o,l){let u=(d,p)=>n[p]?d.route.id!==n[p].route.id:!0,f=(d,p)=>n[p].pathname!==d.pathname||n[p].route.path?.endsWith("*")&&n[p].params["*"]!==d.params["*"];return l==="assets"?t.filter((d,p)=>u(d,p)||f(d,p)):l==="data"?t.filter((d,p)=>{let h=r.routes[d.route.id];if(!h||!h.hasLoader)return!1;if(u(d,p)||f(d,p))return!0;if(d.route.shouldRevalidate){let g=d.route.shouldRevalidate({currentUrl:new URL(o.pathname+o.search+o.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:d.params,defaultShouldRevalidate:!0});if(typeof g=="boolean")return g}return!0}):[]}function sP(e,t,{includeHydrateFallback:n}={}){return uP(e.map(r=>{let o=t.routes[r.route.id];if(!o)return[];let l=[o.module];return o.clientActionModule&&(l=l.concat(o.clientActionModule)),o.clientLoaderModule&&(l=l.concat(o.clientLoaderModule)),n&&o.hydrateFallbackModule&&(l=l.concat(o.hydrateFallbackModule)),o.imports&&(l=l.concat(o.imports)),l}).flat(1))}function uP(e){return[...new Set(e)]}function cP(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function fP(e,t){let n=new Set;return new Set(t),e.reduce((r,o)=>{let l=JSON.stringify(cP(o));return n.has(l)||(n.add(l),r.push({key:l,link:o})),r},[])}function XO(){let e=b.useContext(el);return n0(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}function dP(){let e=b.useContext(Ff);return n0(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}var r0=b.createContext(void 0);r0.displayName="FrameworkContext";function VO(){let e=b.useContext(r0);return n0(e,"You must render this element inside a <HydratedRouter> element"),e}function pP(e,t){let n=b.useContext(r0),[r,o]=b.useState(!1),[l,u]=b.useState(!1),{onFocus:f,onBlur:d,onMouseEnter:p,onMouseLeave:h,onTouchStart:g}=t,y=b.useRef(null);b.useEffect(()=>{if(e==="render"&&u(!0),e==="viewport"){let S=T=>{T.forEach(k=>{u(k.isIntersecting)})},E=new IntersectionObserver(S,{threshold:.5});return y.current&&E.observe(y.current),()=>{E.disconnect()}}},[e]),b.useEffect(()=>{if(r){let S=setTimeout(()=>{u(!0)},100);return()=>{clearTimeout(S)}}},[r]);let x=()=>{o(!0)},A=()=>{o(!1),u(!1)};return n?e!=="intent"?[l,y,{}]:[l,y,{onFocus:ss(f,x),onBlur:ss(d,A),onMouseEnter:ss(p,x),onMouseLeave:ss(h,A),onTouchStart:ss(g,x)}]:[!1,y,{}]}function ss(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function hP({page:e,...t}){let{router:n}=XO(),r=b.useMemo(()=>$O(n.routes,e,n.basename),[n.routes,e,n.basename]);return r?b.createElement(gP,{page:e,matches:r,...t}):null}function mP(e){let{manifest:t,routeModules:n}=VO(),[r,o]=b.useState([]);return b.useEffect(()=>{let l=!1;return lP(e,t,n).then(u=>{l||o(u)}),()=>{l=!0}},[e,t,n]),r}function gP({page:e,matches:t,...n}){let r=ni(),{manifest:o,routeModules:l}=VO(),{basename:u}=XO(),{loaderData:f,matches:d}=dP(),p=b.useMemo(()=>Fw(e,t,d,o,r,"data"),[e,t,d,o,r]),h=b.useMemo(()=>Fw(e,t,d,o,r,"assets"),[e,t,d,o,r]),g=b.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let A=new Set,S=!1;if(t.forEach(T=>{let k=o.routes[T.route.id];!k||!k.hasLoader||(!p.some(M=>M.route.id===T.route.id)&&T.route.id in f&&l[T.route.id]?.shouldRevalidate||k.hasClientLoader?S=!0:A.add(T.route.id))}),A.size===0)return[];let E=aP(e,u,"data");return S&&A.size>0&&E.searchParams.set("_routes",t.filter(T=>A.has(T.route.id)).map(T=>T.route.id).join(",")),[E.pathname+E.search]},[u,f,r,o,p,t,e,l]),y=b.useMemo(()=>sP(h,o),[h,o]),x=mP(h);return b.createElement(b.Fragment,null,g.map(A=>b.createElement("link",{key:A,rel:"prefetch",as:"fetch",href:A,...n})),y.map(A=>b.createElement("link",{key:A,rel:"modulepreload",href:A,...n})),x.map(({key:A,link:S})=>b.createElement("link",{key:A,nonce:n.nonce,...S})))}function vP(...e){return t=>{e.forEach(n=>{typeof n=="function"?n(t):n!=null&&(n.current=t)})}}var FO=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{FO&&(window.__reactRouterVersion="7.9.4")}catch{}function yP({basename:e,children:t,window:n}){let r=b.useRef();r.current==null&&(r.current=i_({window:n,v5Compat:!0}));let o=r.current,[l,u]=b.useState({action:o.action,location:o.location}),f=b.useCallback(d=>{b.startTransition(()=>u(d))},[u]);return b.useLayoutEffect(()=>o.listen(f),[o,f]),b.createElement(V_,{basename:e,children:t,location:l.location,navigationType:l.action,navigator:o})}var WO=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,ZO=b.forwardRef(function({onClick:t,discover:n="render",prefetch:r="none",relative:o,reloadDocument:l,replace:u,state:f,target:d,to:p,preventScrollReset:h,viewTransition:g,...y},x){let{basename:A}=b.useContext(br),S=typeof p=="string"&&WO.test(p),E,T=!1;if(typeof p=="string"&&S&&(E=p,FO))try{let te=new URL(window.location.href),re=p.startsWith("//")?new URL(te.protocol+p):new URL(p),K=sa(re.pathname,A);re.origin===te.origin&&K!=null?p=K+re.search+re.hash:T=!0}catch{mr(!1,`<Link to="${p}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let k=P_(p,{relative:o}),[M,P,_]=pP(r,y),R=SP(p,{replace:u,state:f,target:d,preventScrollReset:h,relative:o,viewTransition:g});function N(te){t&&t(te),te.defaultPrevented||R(te)}let H=b.createElement("a",{...y,..._,href:E||k,onClick:T||l?t:N,ref:vP(x,P),target:d,"data-discover":!S&&n==="render"?"true":void 0});return M&&!S?b.createElement(b.Fragment,null,H,b.createElement(hP,{page:k})):H});ZO.displayName="Link";var bP=b.forwardRef(function({"aria-current":t="page",caseSensitive:n=!1,className:r="",end:o=!1,style:l,to:u,viewTransition:f,children:d,...p},h){let g=Bs(u,{relative:p.relative}),y=ni(),x=b.useContext(Ff),{navigator:A,basename:S}=b.useContext(br),E=x!=null&&TP(g)&&f===!0,T=A.encodeLocation?A.encodeLocation(g).pathname:g.pathname,k=y.pathname,M=x&&x.navigation&&x.navigation.location?x.navigation.location.pathname:null;n||(k=k.toLowerCase(),M=M?M.toLowerCase():null,T=T.toLowerCase()),M&&S&&(M=sa(M,S)||M);const P=T!=="/"&&T.endsWith("/")?T.length-1:T.length;let _=k===T||!o&&k.startsWith(T)&&k.charAt(P)==="/",R=M!=null&&(M===T||!o&&M.startsWith(T)&&M.charAt(T.length)==="/"),N={isActive:_,isPending:R,isTransitioning:E},H=_?t:void 0,te;typeof r=="function"?te=r(N):te=[r,_?"active":null,R?"pending":null,E?"transitioning":null].filter(Boolean).join(" ");let re=typeof l=="function"?l(N):l;return b.createElement(ZO,{...p,"aria-current":H,className:te,ref:h,style:re,to:u,viewTransition:f},typeof d=="function"?d(N):d)});bP.displayName="NavLink";var xP=b.forwardRef(({discover:e="render",fetcherKey:t,navigate:n,reloadDocument:r,replace:o,state:l,method:u=Wc,action:f,onSubmit:d,relative:p,preventScrollReset:h,viewTransition:g,...y},x)=>{let A=OP(),S=jP(f,{relative:p}),E=u.toLowerCase()==="get"?"get":"post",T=typeof f=="string"&&WO.test(f),k=M=>{if(d&&d(M),M.defaultPrevented)return;M.preventDefault();let P=M.nativeEvent.submitter,_=P?.getAttribute("formmethod")||u;A(P||M.currentTarget,{fetcherKey:t,method:_,navigate:n,replace:o,state:l,relative:p,preventScrollReset:h,viewTransition:g})};return b.createElement("form",{ref:x,method:E,action:S,onSubmit:r?d:k,...y,"data-discover":!T&&e==="render"?"true":void 0})});xP.displayName="Form";function wP(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function QO(e){let t=b.useContext(el);return pt(t,wP(e)),t}function SP(e,{target:t,replace:n,state:r,preventScrollReset:o,relative:l,viewTransition:u}={}){let f=YO(),d=ni(),p=Bs(e,{relative:l});return b.useCallback(h=>{if(eP(h,t)){h.preventDefault();let g=n!==void 0?n:js(d)===js(p);f(e,{replace:g,state:r,preventScrollReset:o,relative:l,viewTransition:u})}},[d,f,p,n,r,t,e,o,l,u])}var EP=0,AP=()=>`__${String(++EP)}__`;function OP(){let{router:e}=QO("useSubmit"),{basename:t}=b.useContext(br),n=H_();return b.useCallback(async(r,o={})=>{let{action:l,method:u,encType:f,formData:d,body:p}=rP(r,t);if(o.navigate===!1){let h=o.fetcherKey||AP();await e.fetch(h,n,o.action||l,{preventScrollReset:o.preventScrollReset,formData:d,body:p,formMethod:o.method||u,formEncType:o.encType||f,flushSync:o.flushSync})}else await e.navigate(o.action||l,{preventScrollReset:o.preventScrollReset,formData:d,body:p,formMethod:o.method||u,formEncType:o.encType||f,replace:o.replace,state:o.state,fromRouteId:n,flushSync:o.flushSync,viewTransition:o.viewTransition})},[e,t,n])}function jP(e,{relative:t}={}){let{basename:n}=b.useContext(br),r=b.useContext(Rr);pt(r,"useFormAction must be used inside a RouteContext");let[o]=r.matches.slice(-1),l={...Bs(e||".",{relative:t})},u=ni();if(e==null){l.search=u.search;let f=new URLSearchParams(l.search),d=f.getAll("index");if(d.some(h=>h==="")){f.delete("index"),d.filter(g=>g).forEach(g=>f.append("index",g));let h=f.toString();l.search=h?`?${h}`:""}}return(!e||e===".")&&o.route.index&&(l.search=l.search?l.search.replace(/^\?/,"?index&"):"?index"),n!=="/"&&(l.pathname=l.pathname==="/"?n:ia([n,l.pathname])),js(l)}function TP(e,{relative:t}={}){let n=b.useContext(IO);pt(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=QO("useViewTransitionState"),o=Bs(e,{relative:t});if(!n.isTransitioning)return!1;let l=sa(n.currentLocation.pathname,r)||n.currentLocation.pathname,u=sa(n.nextLocation.pathname,r)||n.nextLocation.pathname;return rf(o.pathname,u)!=null||rf(o.pathname,l)!=null}var CP=zO();const Ww=1.1,Do={markerRadius:6,markerStroke:2,scoreFont:10,scoreStroke:.5,ringNumberFont:14,centerXFont:12};function kP({width:e,height:t,expansionFactor:n,arrows:r,arrowMargin:o}){const l=e*n,u=t*n,f=l/2,d=u/2;let p=e*Ww/2,h=t*Ww/2;for(const g of r)p=Math.max(p,Math.abs(g.x-f)+o),h=Math.max(h,Math.abs(g.y-d)+o);return p=Math.min(p,l/2),h=Math.min(h,u/2),{x:f-p,y:d-h,width:2*p,height:2*h}}function MP(e,t){return!e||e.width<=0||e.height<=0?null:Math.min(e.width/t.width,e.height/t.height)}const _P=O.div`
  background: #f8f9fa;
  padding: 0;
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
`,PP=O.svg`
  display: block;
  cursor: crosshair;
  user-select: none;
  border: none;
  background: #f8f9fa;
  width: 100%;
  height: 100%;
`,us=O.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`,DP=O.circle`
  stroke: ${e=>e.$isX?"#ff0000":"#ff6b6b"};
  fill: ${e=>e.$isX?"#ff0000":"#ff6b6b"};
  opacity: 0.9;
`,zP=O.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  fill: white;
  stroke: #000000;
  pointer-events: none;
  user-select: none;
`,RP=O.circle`
  fill: none;
  stroke: ${Ho.RING_LINE};
  pointer-events: none;
`,NP=({size:e,arrows:t,onTargetClick:n,width:r=300,height:o=300,showNumbers:l=!0,expansionFactor:u=1.5,"data-testid":f})=>{const d=Es[e],p=r*u,h=o*u,g=p/2,y=h/2,x=r/d.totalDiameter,A=t.map(N=>{const H=Xg(N.x,N.y,r,o,e);return{arrow:N,x:H.x+(p-r)/2,y:H.y+(h-o)/2}}),S=kP({width:r,height:o,expansionFactor:u,arrows:A,arrowMargin:r*.03}),E=[S.x,S.y,S.width,S.height].join(" "),T=b.useRef(null),[k,M]=b.useState(null);b.useLayoutEffect(()=>{const N=T.current;if(!N)return;const H=()=>{const re=N.getBoundingClientRect();M(K=>K&&K.width===re.width&&K.height===re.height?K:{width:re.width,height:re.height})};if(H(),typeof ResizeObserver>"u")return window.addEventListener("resize",H),()=>window.removeEventListener("resize",H);const te=new ResizeObserver(H);return te.observe(N),()=>te.disconnect()},[]);const P=1/(MP(k,S)??1),_=N=>{const H=N.currentTarget,te=H.getScreenCTM();if(!te)return;const re=H.createSVGPoint();re.x=N.clientX,re.y=N.clientY;const{x:K,y:V}=re.matrixTransform(te.inverse());!Number.isFinite(K)||!Number.isFinite(V)||K<0||V<0||K>p||V>h||n(K,V)},R=[...d.rings].sort((N,H)=>H.outerRadius-N.outerRadius);return w.jsx(_P,{"data-testid":f,children:w.jsxs(PP,{ref:T,viewBox:E,onClick:_,children:[w.jsx("circle",{cx:g,cy:y,r:d.totalDiameter/2*x,fill:"#ffffff"}),R.map(N=>w.jsx("g",{children:w.jsx("circle",{cx:g,cy:y,r:N.outerRadius*x,fill:N.color,stroke:Ho.RING_LINE,strokeWidth:(N.ring%2===1?2:1)*P})},N.ring)),w.jsx(RP,{cx:g,cy:y,r:d.xRingRadius*x,strokeWidth:P,strokeDasharray:`${3*P}, ${3*P}`}),l&&d.rings.map(N=>{const H=(N.innerRadius+N.outerRadius)/2*x,te=N.color===Ho.WHITE?"#000000":"#ffffff",re=Math.min(Do.ringNumberFont*P,(N.outerRadius-N.innerRadius)*x*.9);return w.jsxs("g",{children:[w.jsx(us,{x:g,y:y-H,fontSize:re,fill:te,"data-ring-number":"true",children:N.score}),w.jsx(us,{x:g,y:y+H,fontSize:re,fill:te,"data-ring-number":"true",children:N.score}),w.jsx(us,{x:g-H,y,fontSize:re,fill:te,"data-ring-number":"true",children:N.score}),w.jsx(us,{x:g+H,y,fontSize:re,fill:te,"data-ring-number":"true",children:N.score})]},`text-${N.ring}`)}),w.jsx(us,{x:g,y,fontSize:Do.centerXFont*P,fill:"#000000",fontWeight:"bold",children:"X"}),A.map(({arrow:N,x:H,y:te})=>w.jsxs("g",{"data-arrow":"true",children:[w.jsx(DP,{cx:H,cy:te,r:Do.markerRadius*P,strokeWidth:Do.markerStroke*P,$isX:N.isX,"data-arrow":"true"}),w.jsx(zP,{x:H,y:te,fontSize:Do.scoreFont*P,strokeWidth:Do.scoreStroke*P,children:N.isX?"X":N.score})]},N.id))]})})},$P=O.div`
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
`,LP=O.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  text-align: center;
`,BP=O.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: 8px;
  margin-bottom: 0;
`,zo=O.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`,Ro=O.div`
  font-size: 10px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 2px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,No=O.div`
  font-size: ${e=>{switch(e.$size){case"small":return"12px";case"large":return"20px";default:return"16px"}}};
  font-weight: 700;
  color: ${e=>e.$color||"#1f2937"};
  line-height: 1.2;
`,UP=({session:e})=>w.jsxs($P,{children:[w.jsx(LP,{children:"Session Statistics"}),w.jsxs(BP,{children:[w.jsxs(zo,{children:[w.jsx(Ro,{children:"Total Score"}),w.jsx(No,{$color:"#1f2937","data-testid":"current-score",children:e.totalScore})]}),w.jsxs(zo,{children:[w.jsx(Ro,{children:"Average"}),w.jsx(No,{$color:"#10b981",children:e.average.toFixed(1)})]}),w.jsxs(zo,{children:[w.jsx(Ro,{children:"X-Count"}),w.jsx(No,{$color:"#ef4444",children:e.xCount})]}),w.jsxs(zo,{children:[w.jsx(Ro,{children:"10-Count"}),w.jsx(No,{$color:"#3b82f6",children:e.tenCount})]}),w.jsxs(zo,{children:[w.jsx(Ro,{children:"Arrows"}),w.jsx(No,{children:e.arrowCount})]}),w.jsxs(zo,{children:[w.jsx(Ro,{children:"Ends"}),w.jsx(No,{children:e.ends.length})]})]})]}),IP=RO.bowType,qP=Vg.find(e=>e.label==="18m")||Vg[1],HP=RO.targetSize,rm={defaultBowType:IP,defaultDistance:qP,defaultTargetSize:HP},YP=Vf.displayName.minLength,Bo=Vf.displayName.maxLength,KP=Vf.displayName.pattern,yc={displayName:Vf.displayName.messages},JO=b.createContext(void 0);function a0(){const e=b.useContext(JO);if(e===void 0)throw new Error("useAppInit must be used within AppInitializationProvider");return e}function Zw(e){const t={};if(e.displayName!==void 0){const n=e.displayName.trim();n.length>0?n.length<YP?t.displayName=yc.displayName.tooShort:n.length>Bo?t.displayName=yc.displayName.tooLong:KP.test(n)||(t.displayName=yc.displayName.invalid):e.displayName.length>Bo&&(t.displayName=yc.displayName.tooLong)}return t}function Zf(){const{profile:e,isLoading:t,refreshProfile:n}=a0(),[r,o]=b.useState({}),l=b.useCallback(d=>Zw({displayName:d}).displayName||null,[]),u=b.useCallback(async d=>{const p=Zw(d);if(o(p),Object.keys(p).length>0)return!1;try{const h={displayName:d.displayName.trim(),defaultBowType:d.defaultBowType,defaultDistance:d.defaultDistance,defaultTargetSize:d.defaultTargetSize};return await Cr.createOrUpdateProfile(h),await n(),o({}),setTimeout(async()=>{try{const g=await Cr.getProfile();if(g){const y={...g,createdAt:g.createdAt||Date.now(),updatedAt:g.updatedAt||Date.now()};window.dispatchEvent(new CustomEvent("profileUpdated",{detail:{profile:y}}))}}catch{}},100),!0}catch{return!1}},[n]),f=b.useCallback(async()=>{try{o({})}catch{}},[]);return{profile:e,isLoading:t,validationErrors:r,hasProfile:e!==null,saveProfile:u,validateDisplayName:l,clearProfile:f}}function Qf(){const{profile:e}=Zf();return{defaultBowType:e?.defaultBowType||rm.defaultBowType,defaultDistance:e?.defaultDistance||rm.defaultDistance,defaultTargetSize:e?.defaultTargetSize||rm.defaultTargetSize,profileUpdatedAt:e?.updatedAt||0}}function Jr(e){return`/archery/${e.replace(/^\//,"")}`}const Qw={compound:{type:"compound",displayName:"Compound",iconPath:Jr("/images/bow/ic_bow_compound_black_24dp.svg"),isCompetitionBow:!0},recurve:{type:"recurve",displayName:"Recurve",iconPath:Jr("/images/bow/ic_bow_recurve_black_24dp.svg"),isCompetitionBow:!0},barebow:{type:"barebow",displayName:"Barebow",iconPath:Jr("/images/bow/ic_bow_bare_black_24dp.svg"),isCompetitionBow:!0},longbow:{type:"longbow",displayName:"Longbow",iconPath:Jr("/images/bow/ic_bow_long_black_24dp.svg"),isCompetitionBow:!1},horse:{type:"horse",displayName:"Horse",iconPath:Jr("/images/bow/ic_bow_horse_black_24dp.svg"),isCompetitionBow:!1},yumi:{type:"yumi",displayName:"Yumi",iconPath:Jr("/images/bow/ic_bow_yumi_black_24dp.svg"),isCompetitionBow:!1}};function i0(e,t){const{defaultBowType:n}=Qf(),[r,o]=b.useState(n);b.useEffect(()=>{o(n)},[n]),b.useEffect(()=>{const p=h=>{const g=h.detail.profile;o(g.defaultBowType)};return window.addEventListener("profileUpdated",p),()=>window.removeEventListener("profileUpdated",p)},[]);const l=e?.arrows&&e.arrows.length>0&&e.bowType?e.bowType:r,u=Object.values(Qw),f=b.useCallback(p=>{o(p),t?.(p)},[t]),d=Qw[l];return{selectedBowType:l,selectedBowTypeConfig:d,availableBowTypes:u,selectBowType:f}}const Jw=O.div`
  width: ${e=>e.$size}px;
  height: ${e=>e.$size}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,GP=O.img`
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
`,XP=O.div`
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
`,o0=({iconPath:e,alt:t,size:n=24,className:r})=>{const[o,l]=b.useState("loading"),u=()=>{l("loaded")},f=()=>{l("error")},d=t.charAt(0).toUpperCase();return o==="error"?w.jsx(Jw,{$size:n,className:r,children:w.jsx(XP,{$size:n,title:t,children:d})}):w.jsx(Jw,{$size:n,className:r,children:w.jsx(GP,{src:e,alt:t,$size:n,className:o,onLoad:u,onError:f})})},VP=O.div`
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
`,FP=O.div`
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

  @media (max-width: 768px) {
    border-radius: 12px 12px 0 0;
    max-height: 70vh;
    margin: 0;
  }
`,WP=O.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,ZP=O.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,QP=O.div`
  padding: 20px 24px 24px;
`,JP=O.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,eD=O.button`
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
`,tD=O.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,nD=O.button`
  position: absolute;
  top: 16px;
  right: 16px;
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

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`,ej=({isOpen:e,selectedBowType:t,availableBowTypes:n,onSelect:r,onClose:o})=>{const l=b.useRef(null),u=b.useRef({});b.useEffect(()=>{if(!e)return;const p=g=>{g.key==="Escape"&&o()},h=g=>{l.current&&!l.current.contains(g.target)&&o()};return document.addEventListener("keydown",p),document.addEventListener("mousedown",h),()=>{document.removeEventListener("keydown",p),document.removeEventListener("mousedown",h)}},[e,o]),b.useEffect(()=>{if(e){const p=u.current[t];p?p.focus():l.current?.querySelector("button[data-bow-type]")?.focus()}},[e,t]);const f=p=>{r(p),o()},d=p=>{const h=p.target;if(!h.closest('[role="radio"]'))return;const g=h.getAttribute("data-bow-type"),y=n.findIndex(S=>S.type===g);if(y===-1)return;const x=window.innerWidth<=768?2:3;let A=-1;switch(p.key){case"Enter":case" ":p.preventDefault(),f(g);return;case"ArrowRight":p.preventDefault(),A=(y+1)%n.length;break;case"ArrowLeft":p.preventDefault(),A=(y-1+n.length)%n.length;break;case"ArrowDown":p.preventDefault(),A=y+x,A>=n.length&&(A=A%x,A>=n.length&&(A=n.length-1));break;case"ArrowUp":p.preventDefault(),A=y-x,A<0&&(A=Math.floor((n.length-1)/x)*x+y%x,A>=n.length&&(A=n.length-1));break;default:return}if(A!==-1){const S=n[A].type;u.current[S]?.focus()}};return e?w.jsx(VP,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"bow-type-modal-title",children:w.jsxs(FP,{ref:l,children:[w.jsxs(WP,{children:[w.jsx(ZP,{id:"bow-type-modal-title",children:"Select Bow Type"}),w.jsx(nD,{onClick:o,"aria-label":"Close bow type selector",title:"Close",children:"×"})]}),w.jsx(QP,{children:w.jsx(JP,{role:"radiogroup","aria-labelledby":"bow-type-modal-title",onKeyDown:d,children:n.map(p=>w.jsxs(eD,{ref:h=>{u.current[p.type]=h},$isSelected:t===p.type,onClick:()=>f(p.type),"data-bow-type":p.type,role:"radio","aria-checked":t===p.type,"aria-label":`Select ${p.displayName} bow`,title:`Select ${p.displayName} bow`,children:[w.jsx(o0,{iconPath:p.iconPath,alt:`${p.displayName} bow icon`,size:32}),w.jsx(tD,{children:p.displayName})]},p.type))})})]})}):null},rD=O.button`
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
`,aD=O.div`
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
`,iD=O.div`
  position: relative;
  display: flex;
  align-items: center;
`,oD=b.memo(({className:e,"data-testid":t})=>{const{selectedBowType:n,selectedBowTypeConfig:r,availableBowTypes:o,selectBowType:l}=i0(),[u,f]=b.useState(!1),d=()=>{f(!0)},p=()=>{f(!1)},h=g=>{l(g)};return w.jsxs(iD,{className:e,"data-testid":t,children:[w.jsxs(rD,{onClick:d,"aria-label":`Current bow type: ${r.displayName}. Click to change bow type.`,title:`Current: ${r.displayName} bow`,"data-testid":"bow-type-selector-button",children:[w.jsx(o0,{iconPath:r.iconPath,alt:`${r.displayName} bow`,size:28}),w.jsx("span",{style:{position:"absolute",left:"-9999px"},children:r.displayName}),w.jsx(aD,{"aria-hidden":"true"})]}),w.jsx(ej,{isOpen:u,selectedBowType:n,availableBowTypes:o,onSelect:h,onClose:p})]})}),eS={"40cm":{size:"40cm",displayName:"40cm",description:"Indoor target (small)",diameter:Es["40cm"].totalDiameter},"80cm":{size:"80cm",displayName:"80cm",description:"Indoor target (large)",diameter:Es["80cm"].totalDiameter},"122cm":{size:"122cm",displayName:"122cm",description:"Outdoor target",diameter:Es["122cm"].totalDiameter}};function tj(e,t){const{defaultTargetSize:n}=Qf(),[r,o]=b.useState(n);b.useEffect(()=>{o(n)},[n]),b.useEffect(()=>{const p=h=>{const g=h.detail.profile;o(g.defaultTargetSize)};return window.addEventListener("profileUpdated",p),()=>window.removeEventListener("profileUpdated",p)},[]);const l=e?.targetSize??r,u=Object.values(eS),f=b.useCallback(p=>{o(p),t?.(p)},[t]),d=eS[l];return{selectedTargetSize:l,selectedTargetConfig:d,availableTargetSizes:u,selectTargetSize:f}}const lD=O.div`
  width: ${e=>e.$iconSize}px;
  height: ${e=>e.$iconSize}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,sD=O.div`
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
`,l0=({size:e,iconSize:t=24,className:n})=>w.jsx(lD,{$iconSize:t,className:n,children:w.jsx(sD,{$iconSize:t,$targetSize:e})}),uD=O.div`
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
`,cD=O.div`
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

  @media (max-width: 768px) {
    border-radius: 12px 12px 0 0;
    max-height: 70vh;
    margin: 0;
  }
`,fD=O.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,dD=O.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,pD=O.div`
  padding: 20px 24px 24px;
`,hD=O.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
`,mD=O.button`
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
`,gD=O.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`,vD=O.span`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
`,yD=O.span`
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.2;
`,bD=O.button`
  position: absolute;
  top: 16px;
  right: 16px;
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

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`,nj=({isOpen:e,selectedTargetSize:t,availableTargetSizes:n,onSelect:r,onClose:o})=>{const l=b.useRef(null),u=b.useRef({});b.useEffect(()=>{if(!e)return;const p=g=>{g.key==="Escape"&&o()},h=g=>{l.current&&!l.current.contains(g.target)&&o()};return document.addEventListener("keydown",p),document.addEventListener("mousedown",h),()=>{document.removeEventListener("keydown",p),document.removeEventListener("mousedown",h)}},[e,o]),b.useEffect(()=>{if(e){const p=u.current[t];p?p.focus():l.current?.querySelector("button[data-target-size]")?.focus()}},[e,t]);const f=p=>{r(p),o()},d=p=>{const h=p.target;if(!h.closest('[role="radio"]'))return;const g=h.getAttribute("data-target-size"),y=n.findIndex(A=>A.size===g);if(y===-1)return;let x=-1;switch(p.key){case"Enter":case" ":p.preventDefault(),f(g);return;case"ArrowDown":p.preventDefault(),x=(y+1)%n.length;break;case"ArrowUp":p.preventDefault(),x=(y-1+n.length)%n.length;break;default:return}if(x!==-1){const A=n[x].size;u.current[A]?.focus()}};return e?w.jsx(uD,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"target-size-modal-title",children:w.jsxs(cD,{ref:l,children:[w.jsxs(fD,{children:[w.jsx(dD,{id:"target-size-modal-title",children:"Select Target Size"}),w.jsx(bD,{onClick:o,"aria-label":"Close target size selector",title:"Close",children:"×"})]}),w.jsx(pD,{children:w.jsx(hD,{role:"radiogroup","aria-labelledby":"target-size-modal-title",onKeyDown:d,children:n.map(p=>w.jsxs(mD,{ref:h=>{u.current[p.size]=h},$isSelected:t===p.size,onClick:()=>f(p.size),"data-target-size":p.size,"data-testid":`target-size-option-${p.size}`,role:"radio","aria-checked":t===p.size,"aria-label":`Select ${p.displayName} target size. ${p.description}.`,title:`Select ${p.displayName} target size`,children:[w.jsx(l0,{size:p.size,iconSize:40}),w.jsxs(gD,{children:[w.jsx(vD,{children:p.displayName}),w.jsx(yD,{children:p.description})]})]},p.size))})})]})}):null},xD=O.button`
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
`,wD=O.div`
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
`,SD=O.div`
  position: relative;
  display: flex;
  align-items: center;
`,ED=b.memo(({currentEnd:e,onSelect:t,className:n,"data-testid":r})=>{const{selectedTargetSize:o,selectedTargetConfig:l,availableTargetSizes:u,selectTargetSize:f}=tj(e,t),[d,p]=b.useState(!1),h=()=>{p(!0)},g=()=>{p(!1)},y=x=>{f(x)};return w.jsxs(SD,{className:n,"data-testid":r,children:[w.jsxs(xD,{onClick:h,role:"button","aria-haspopup":"dialog","aria-label":`Current target size: ${l.displayName}. Click to change target size.`,title:`Current: ${l.displayName} target`,"data-testid":"target-size-selector-button",children:[w.jsx(l0,{size:o,iconSize:28}),w.jsx("span",{style:{position:"absolute",left:"-9999px"},children:l.displayName}),w.jsx(wD,{"aria-hidden":"true"})]}),w.jsx(nj,{isOpen:d,selectedTargetSize:o,availableTargetSizes:u,onSelect:y,onClose:g})]})});function rj(){const{profilePictureUrl:e,profilePictureMetadata:t,isLoading:n,refreshProfilePicture:r}=a0(),[o,l]=b.useState(null),[u,f]=b.useState(null),d=b.useCallback(async x=>{try{if(x.size>5*1024*1024)throw new Error("File size too large. Maximum size is 5MB.");if(!["image/jpeg","image/png","image/webp"].includes(x.type))throw new Error("Only JPEG, PNG, and WebP images are allowed.");try{return await Cr.uploadProfilePicture(x),await r(),u&&URL.revokeObjectURL(u),l(null),f(null),!0}catch(S){const E=S;if(E.message?.includes("profile")||E.status===404){const T=URL.createObjectURL(x);return l(x),f(T),!0}else throw S}}catch{return!1}},[u,r]),p=b.useCallback(async()=>{try{return await Cr.deleteProfilePicture(),await r(),!0}catch{return!1}},[r]),h=b.useCallback(async()=>{if(!o)return!1;try{return await Cr.uploadProfilePicture(o),u&&URL.revokeObjectURL(u),l(null),f(null),await r(),!0}catch{return!1}},[o,u,r]),g=b.useCallback(()=>{u&&URL.revokeObjectURL(u),l(null),f(null)},[u]),y=u||e;return{profilePictureUrl:y,metadata:t,isLoading:n,hasProfilePicture:y!==null,hasTemporaryImage:o!==null,uploadProfilePicture:d,deleteProfilePicture:p,saveTemporaryImage:h,clearTemporaryImage:g}}const Yo=new Map;async function Qg(e,t){try{const n=Yo.get(e);if(n)return n;const r=await fetch(e,{headers:{"X-Session-Token":t}});if(!r.ok)return null;const o=await r.blob(),l=URL.createObjectURL(o);return Yo.set(e,l),l}catch{return null}}function aj(e){return Yo.get(e)}function Jg(e,t){Yo.set(e,t)}function AD(){Yo.forEach(e=>URL.revokeObjectURL(e)),Yo.clear()}const XW=Object.freeze(Object.defineProperty({__proto__:null,cacheBlobUrl:Jg,clearBlobUrlCache:AD,getCachedBlobUrl:aj,preloadImageToCache:Qg},Symbol.toStringTag,{value:"Module"})),OD=O.img`
  /* Inherit all styling from parent */
`,s0=O.div`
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
`,jD=O(s0)`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
`,TD=O(s0)`
  background: #fef2f2;
  border: 2px dashed #fca5a5;
  color: #dc2626;
`,u0=({src:e,alt:t,className:n,onError:r,sessionToken:o})=>{const[l,u]=b.useState(null),[f,d]=b.useState(!1),[p,h]=b.useState(!0),g=b.useRef(null),y=b.useRef("");return b.useEffect(()=>{if(!e){h(!1);return}const x=aj(e);if(x){u(x),d(!1),h(!1),y.current=e;return}return h(!0),d(!1),y.current=e,g.current&&g.current.abort(),g.current=new AbortController,(async()=>{try{const S=o||await Fa();if(!S)throw new Error("No session token available");const E=await fetch(e,{headers:{"X-Session-Token":S},signal:g.current?.signal});if(!E.ok)throw new Error(`HTTP ${E.status}`);const T=await E.blob(),k=URL.createObjectURL(T);Jg(e,k),u(k),d(!1),h(!1)}catch(S){if(S instanceof Error&&S.name==="AbortError")return;try{const E=await fetch(e,{signal:g.current?.signal});if(!E.ok)throw new Error(`HTTP ${E.status}`);const T=await E.blob(),k=URL.createObjectURL(T);Jg(e,k),u(k),d(!1),h(!1)}catch(E){if(E instanceof Error&&E.name==="AbortError")return;Fa().then(T=>{}),d(!0),h(!1),r?.()}}})(),()=>{g.current&&g.current.abort()}},[e,o,r]),p?w.jsx(jD,{className:n,children:"Loading image..."}):f?w.jsx(TD,{className:n,children:"Failed to load image"}):l?w.jsx(OD,{src:l,alt:t,className:n}):w.jsx(s0,{className:n,children:"No image available"})},CD=O.button`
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
`,kD=O.img`
  width: 20px;
  height: 20px;
  object-fit: contain;

  @media (max-width: 768px) {
    width: 18px;
    height: 18px;
  }
`,MD=O.span`
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 1;
  color: #1e40af; /* Matching the hasProfile color */

  @media (max-width: 768px) {
    font-size: 14px;
  }
`,_D=O(u0)`
  width: 100%;
  height: 100%;
  border-radius: 6px; /* Match button border radius minus 2px */
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
`,PD=O.svg`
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
`,DD=b.memo(Pr.forwardRef(({onClick:e,className:t,"data-testid":n},r)=>{const{profile:o}=Zf(),{profilePictureUrl:l,hasProfilePicture:u}=rj(),[f,d]=b.useState(null),[p,h]=b.useState(!1);b.useEffect(()=>{const S=E=>{d(E.detail.profile)};return window.addEventListener("profileUpdated",S),()=>window.removeEventListener("profileUpdated",S)},[]),b.useEffect(()=>{h(!1)},[l]);const g=f||o,y=g!==null,x=S=>{const E=S.split(" ").filter(Boolean);return E.length===0?"":E.length===1?E[0][0].toUpperCase():(E[0][0]+E[E.length-1][0]).toUpperCase()},A=()=>u&&l&&!p?w.jsx(_D,{src:l,alt:"Profile Picture",onError:()=>{h(!0)}}):y&&g?.displayName?w.jsx(MD,{children:x(g.displayName)}):w.jsx(kD,{src:Jr("/images/silhouette.png"),alt:"Profile Silhouette"});return w.jsxs(CD,{ref:r,$hasProfile:y||u,onClick:e,className:t,"data-testid":n,"aria-label":y?"Edit profile":"Create profile",title:y?"Edit profile":"Create profile",children:[A(),w.jsx(PD,{$hasProfile:y||u,viewBox:"0 0 24 24",role:"img","aria-hidden":"true",children:w.jsx("path",{d:"M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"})})]})}));function c0(e,t,n){const{defaultDistance:r}=Qf(),[o,l]=b.useState(r);b.useEffect(()=>{l(r)},[r]),b.useEffect(()=>{const p=h=>{const g=h.detail.profile;l(g.defaultDistance)};return window.addEventListener("profileUpdated",p),()=>window.removeEventListener("profileUpdated",p)},[]);const u=e?.arrows&&e.arrows.length>0&&e.distance?e.distance:n??o,f=Vg,d=b.useCallback(p=>{l(p),t?.(p)},[t]);return{selectedDistance:u,availableDistances:f,selectDistance:d}}const zD=O.div`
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
`,RD=O.div`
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

  @media (max-width: 768px) {
    border-radius: 12px 12px 0 0;
    max-height: 70vh;
    margin: 0;
  }
`,ND=O.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,$D=O.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,LD=O.div`
  padding: 20px 24px 24px;
`,BD=O.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,UD=O.button`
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
`,ID=O.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,qD=O.button`
  position: absolute;
  top: 16px;
  right: 16px;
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

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`,ij=({isOpen:e,selectedDistance:t,availableDistances:n,onSelect:r,onClose:o})=>{const l=b.useRef(null),u=b.useRef({});b.useEffect(()=>{if(!e)return;const p=g=>{g.key==="Escape"&&o()},h=g=>{l.current&&!l.current.contains(g.target)&&o()};return document.addEventListener("keydown",p),document.addEventListener("mousedown",h),()=>{document.removeEventListener("keydown",p),document.removeEventListener("mousedown",h)}},[e,o]),b.useEffect(()=>{if(e){const p=u.current[t.label];p&&p.focus()}},[e,t]);const f=p=>{r(p),o()},d=p=>{const h=p.target;if(!h.closest('[role="radio"]'))return;const g=h.getAttribute("data-distance"),y=n.findIndex(S=>S.label===g);if(y===-1)return;let x=-1;const A=window.innerWidth<=768?2:3;switch(p.key){case"Enter":case" ":p.preventDefault(),f(n[y]);return;case"ArrowRight":p.preventDefault(),x=(y+1)%n.length;break;case"ArrowLeft":p.preventDefault(),x=(y-1+n.length)%n.length;break;case"ArrowDown":p.preventDefault(),x=y+A,x>=n.length&&(x=x%A,x>=n.length&&(x=n.length-1));break;case"ArrowUp":p.preventDefault(),x=y-A,x<0&&(x=Math.floor((n.length-1)/A)*A+y%A,x>=n.length&&(x=n.length-1));break;default:return}if(x!==-1){const S=n[x];u.current[S.label]?.focus()}};return e?w.jsx(zD,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"distance-modal-title",children:w.jsxs(RD,{ref:l,children:[w.jsxs(ND,{children:[w.jsx($D,{id:"distance-modal-title",children:"Select Distance"}),w.jsx(qD,{onClick:o,"aria-label":"Close distance selector",title:"Close",children:"×"})]}),w.jsx(LD,{children:w.jsx(BD,{role:"radiogroup","aria-labelledby":"distance-modal-title",onKeyDown:d,children:n.map(p=>w.jsx(UD,{ref:h=>{u.current[p.label]=h},$isSelected:t.label===p.label,onClick:()=>f(p),"data-distance":p.label,role:"radio","aria-checked":t.label===p.label,"aria-label":`Select ${p.label}`,title:`Select ${p.label}`,children:w.jsx(ID,{children:p.label})},p.label))})})]})}):null},HD=O.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
`,YD=O.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
`,KD=O.div`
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
`,GD=O(u0)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,XD=O.div`
  width: 64px;
  height: 64px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 56px;
`,VD=O.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: center;
`,am=O.button`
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
`,FD=O.input`
  display: none;
`,im=O.div`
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
`,WD=O.div`
  font-size: 12px;
  color: #ef4444;
`,ZD=O.div`
  font-size: 12px;
  color: #6b7280;
  max-width: 200px;

  @media (max-width: 768px) {
    display: none;
  }
`,QD=({className:e})=>{const{profilePictureUrl:t,hasProfilePicture:n,isLoading:r,uploadProfilePicture:o,deleteProfilePicture:l,saveTemporaryImage:u,hasTemporaryImage:f}=rj(),d=b.useRef(null),[p,h]=b.useState(null),[g,y]=b.useState(!1),x=b.useCallback(()=>{h("Failed to load profile picture")},[]);Pr.useEffect(()=>{const T=async()=>{if(f)try{await u()}catch{}};if(f)return window.addEventListener("profileUpdated",T),()=>window.removeEventListener("profileUpdated",T)},[f,u]);const A=()=>{h(null),d.current?.click()},S=async T=>{const k=T.target.files?.[0];if(k){y(!0),h(null);try{await o(k)||h("Failed to upload profile picture")}catch(M){h(M instanceof Error?M.message:"Upload failed")}finally{y(!1),d.current&&(d.current.value="")}}},E=async()=>{y(!0),h(null);try{await l()||h("Failed to delete profile picture")}catch(T){h(T instanceof Error?T.message:"Delete failed")}finally{y(!1)}};return w.jsxs(HD,{className:e,"data-testid":"profile-picture-upload",children:[w.jsx(KD,{"data-testid":"profile-picture-container",children:n&&t?w.jsx(GD,{src:t,alt:"Profile Picture",onError:x,"data-testid":"profile-picture-preview"}):w.jsx(XD,{"data-testid":"profile-picture-placeholder",children:"👤"})}),w.jsxs(YD,{children:[w.jsx(VD,{children:n?w.jsxs(w.Fragment,{children:[w.jsx(am,{type:"button",$variant:"secondary",onClick:A,disabled:r||g,"data-testid":"change-photo-button",children:g?w.jsx(im,{}):"Change"}),w.jsx(am,{type:"button",$variant:"danger",onClick:E,disabled:r||g,"data-testid":"remove-photo-button",children:g?w.jsx(im,{}):"Remove"})]}):w.jsx(am,{type:"button",$variant:"primary",onClick:A,disabled:r||g,"data-testid":"add-photo-button",children:g?w.jsx(im,{}):"Add Photo"})}),w.jsx(ZD,{children:"Supports JPEG, PNG, WebP up to 5MB"}),p&&w.jsx(WD,{"data-testid":"upload-error",children:p})]}),w.jsx(FD,{ref:d,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:S})]})};function JD(){navigator.storage?.persist&&navigator.storage.persisted().then(e=>e?!0:navigator.storage.persist()).then(e=>{}).catch(e=>{})}const oj="Data is stored on this device — export to back up; on iPhone, add to Home Screen to keep it.",lj=Fv.backupFormat,sj=1;class Qc extends Error{}const f0=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Jf=e=>typeof e=="string",Mr=e=>typeof e=="string"&&e.length>0,ft=e=>typeof e=="number"&&Number.isFinite(e),As=e=>Number.isInteger(e)&&e>=0,af=e=>typeof e=="boolean",ez=e=>e===null||ft(e),tS=e=>e===void 0||ft(e),tz=e=>e==null||Jf(e),uj=e=>t=>typeof t=="string"&&e.includes(t),cj=uj(M4),fj=uj(_4),dj=e=>typeof e=="string"&&/\d/.test(e),nz=e=>Number.isInteger(e)&&e>=0&&e<=10;[...Array.from({length:21},(e,t)=>t)];const pj=e=>typeof e=="string"&&/^data:[^,]*;base64,/.test(e),rz={id:Mr,display_name:Jf,default_bow_type:cj,default_distance:dj,default_target_size:fj,created_at:ft,updated_at:ft},az={id:Mr,start_time:ft,end_time:ez,total_score:ft,arrow_count:As,x_count:As,ten_count:As,average:ft,is_complete:af,round_id:tz,created_at:ft,seq:ft},iz={id:Mr,session_id:Mr,end_number:As,end_total:ft,num_arrows:As,target_size:fj,distance:dj,bow_type:cj,created_at:ft,seq:ft},oz={id:Mr,end_id:Mr,x_coord:ft,y_coord:ft,score:nz,is_x_ring:af,is_miss:af,hit_timestamp:ft,created_at:ft,seq:ft},lz={id:Mr,dataUrl:pj,mimeType:Jf,fileSize:ft,width:ft,height:ft,createdAt:ft,updatedAt:ft},sz={id:Mr,endId:Mr,sessionId:Mr,dataUrl:pj,mimeType:Jf,fileSize:ft,width:tS,height:tS,createdAt:ft,isSynced:e=>e===void 0||af(e)};function na(e){throw new Qc(`This backup is damaged (${e}).`)}function d0(e,t,n){f0(e)||na(`${n} is not a record`);for(const[r,o]of Object.entries(t))o(e[r])||na(`${n}.${r} is missing or invalid`);return e}function Jc(e,t,n){Array.isArray(e)||na(`${n} is missing`);const r=new Set;return e.map((o,l)=>{const u=d0(o,t,`${n}[${l}]`);return r.has(u.id)&&na(`${n}[${l}].id is a duplicate`),r.add(u.id),u})}function uz(e){f0(e)||na("data is missing");const t=e.user===null||e.user===void 0?null:d0(e.user,rz,"user"),n=Jc(e.sessions,az,"sessions"),r=Jc(e.ends,iz,"ends"),o=Jc(e.arrows,oz,"arrows");(!Number.isInteger(e.seq)||e.seq<1)&&na("seq is missing or invalid");const l=new Set(n.map(f=>f.id));r.forEach((f,d)=>{l.has(f.session_id)||na(`ends[${d}] refers to a missing session`)});const u=new Set(r.map(f=>f.id));return o.forEach((f,d)=>{u.has(f.end_id)||na(`arrows[${d}] refers to a missing end`)}),{user:t,sessions:n,ends:r,arrows:o,seq:e.seq}}function cz(e){const t=lj;let n;try{n=JSON.parse(e)}catch{throw new Qc("This file is not valid JSON.")}if(!f0(n)||n.format!==t)throw new Qc("This file is not an AIrcherlog backup.");const{version:r}=n;if((typeof r!="number"||!Number.isInteger(r)||r<1)&&na("version is missing or invalid"),r>sj)throw new Qc("This backup was made by a newer version of the app. Update the app and try again.");const o=uz(n.data),l=n.profilePicture===null||n.profilePicture===void 0?null:d0(n.profilePicture,lz,"profilePicture"),u=n.endPictures===void 0?[]:Jc(n.endPictures,sz,"endPictures");return{format:t,version:r,exportedAt:String(n.exportedAt??""),data:o,profilePicture:l,endPictures:u}}function fz(e){return new Promise((t,n)=>{const r=new FileReader;r.onload=()=>t(String(r.result)),r.onerror=()=>n(r.error),r.readAsDataURL(e)})}async function dz(e){return(await fetch(e)).blob()}async function nS(e){const{blob:t,...n}=e;return{...n,dataUrl:await fz(t)}}async function rS(e){const{dataUrl:t,...n}=e;return{...n,blob:await dz(t)}}async function pz(){const[e,t,n]=await Promise.all([NO().exportData(),D4(),z4()]);return{format:lj,version:sj,exportedAt:new Date().toISOString(),data:e,profilePicture:t?await nS(t):null,endPictures:await Promise.all(n.map(nS))}}async function hz(){const e=await pz(),t=new Blob([JSON.stringify(e)],{type:"application/json"}),n=URL.createObjectURL(t),r=document.createElement("a");r.href=n,r.download=`${Fv.backupFilePrefix}-${e.exportedAt.slice(0,10)}.json`,document.body.appendChild(r),r.click(),document.body.removeChild(r),setTimeout(()=>URL.revokeObjectURL(n),1e4)}async function mz(e){let t,n;try{t=e.profilePicture?await rS(e.profilePicture):null,n=(await Promise.all(e.endPictures.map(rS))).map(r=>({...r,isSynced:!0}))}catch{throw new Error("Import failed: the pictures in this backup are damaged. Nothing was changed.")}try{await NO().replaceData(e.data,[{kind:"attachment",key:"profilePicture",value:t}])}catch{throw new Error("Import failed (storage error). The data on this device is unchanged.")}try{await P4(n)}catch{throw new Error("Sessions were imported, but the end pictures could not be saved. Import the same file again to finish.")}}const gz=O.div`
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;
`,vz=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
`,yz=O.p`
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #4b5563;
`,bz=O.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`,aS=O.button`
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
`,xz=O.p`
  margin: 8px 0 0 0;
  font-size: 13px;
  color: ${e=>e.$error?"#dc2626":"#047857"};
`;function wz(){const e=b.useRef(null),[t,n]=b.useState(!1),[r,o]=b.useState(null),l=async()=>{n(!0),o(null);try{await hz(),o({message:"Backup file downloaded.",error:!1})}catch{o({message:"Export failed.",error:!0})}finally{n(!1)}},u=async f=>{o(null);let d;try{d=cz(await f.text())}catch(h){o({message:h instanceof Error?h.message:"Invalid file.",error:!0});return}const p=d.data.sessions.length;if(window.confirm(`Replace all data on this device with this backup (${p} session${p===1?"":"s"})? Data not in the backup will be lost.`)){n(!0);try{await mz(d),window.location.reload()}catch(h){o({message:h instanceof Error?h.message:"Import failed.",error:!0}),n(!1)}}};return w.jsxs(gz,{"data-testid":"local-data-section",children:[w.jsx(vz,{children:"Your data"}),w.jsx(yz,{children:oj}),w.jsxs(bz,{children:[w.jsx(aS,{type:"button",onClick:l,disabled:t,"data-testid":"export-data-button",children:"Export data"}),w.jsx(aS,{type:"button",onClick:()=>e.current?.click(),disabled:t,"data-testid":"import-data-button",children:"Import data"}),w.jsx("input",{ref:e,type:"file",accept:"application/json,.json",style:{display:"none"},"data-testid":"import-data-input",onChange:f=>{const d=f.target.files?.[0];f.target.value="",d&&u(d)}})]}),r&&w.jsx(xz,{$error:r.error,role:"status",children:r.message})]})}const Sz=O.div`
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
`,Ez=O.div`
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
`,Az=O.div`
  flex: none;
  padding: 16px 24px 12px;
  border-bottom: 1px solid #e5e7eb;
  position: relative;

  @media (max-width: 768px), (max-height: 500px) {
    padding: 12px 20px 10px;
  }
`,Oz=O.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,jz=O.button`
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
`,Tz=O.form`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
`,Cz=O.div`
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
`,om=O.div`
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 768px), (max-height: 500px) {
    margin-bottom: 12px;
  }
`,kz=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 10px 0;

  @media (max-width: 768px) {
    font-size: 15px;
    margin: 0 0 8px 0;
  }
`,Mz=O.div`
  margin-bottom: 12px;

  &:last-child {
    margin-bottom: 0;
  }
`,_z=O.label`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 6px;
`,Pz=O.input`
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
`,Dz=O.div`
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
`,zz=O.span`
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`,Rz=O.div`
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
`,iS=O.button`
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
`,Nz=O.div`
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
`,$z=O.div`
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
`,lm=O.div`
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  text-align: center;
  margin-top: 8px;
`,sm=O.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`,p0=O.button`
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
`,h0=O.div`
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
`,Lz=({selectedBowType:e,availableBowTypes:t,onSelect:n,"data-testid":r})=>{const[o,l]=b.useState(!1),u=t.find(f=>f.type===e);return w.jsxs("div",{"data-testid":r,children:[w.jsxs(p0,{type:"button",onClick:()=>l(!0),"aria-label":`Current bow type: ${u?.displayName}. Click to change bow type.`,title:`Current: ${u?.displayName} bow`,"data-testid":"bow-type-selector-button",children:[w.jsx(o0,{iconPath:u?.iconPath||Jr("/images/bow/ic_bow_recurve_black_24dp.svg"),alt:`${u?.displayName} bow`,size:28}),w.jsx("span",{style:{position:"absolute",left:"-9999px"},children:u?.displayName}),w.jsx(h0,{"aria-hidden":"true"})]}),w.jsx(ej,{isOpen:o,selectedBowType:e,availableBowTypes:t,onSelect:n,onClose:()=>l(!1)})]})},Bz=({selectedDistance:e,availableDistances:t,onSelect:n,"data-testid":r})=>{const[o,l]=b.useState(!1),u=e?.label||"Select Distance";return w.jsxs("div",{"data-testid":r,children:[w.jsxs(p0,{type:"button",onClick:()=>l(!0),"aria-label":`Current distance: ${u}. Click to change distance.`,title:`Current: ${u}`,"data-testid":"distance-selector-button",children:[u,w.jsx("span",{style:{position:"absolute",left:"-9999px"},children:u}),w.jsx(h0,{"aria-hidden":"true"})]}),w.jsx(ij,{isOpen:o,selectedDistance:e,availableDistances:t,onSelect:n,onClose:()=>l(!1)})]})},Uz=({selectedTargetSize:e,availableTargetSizes:t,onSelect:n,"data-testid":r})=>{const[o,l]=b.useState(!1),u=t.find(f=>f.size===e);return w.jsxs("div",{"data-testid":r,children:[w.jsxs(p0,{type:"button",onClick:()=>l(!0),"aria-label":`Current target size: ${u?.displayName}. Click to change target size.`,title:`Current: ${u?.displayName} target`,"data-testid":"target-size-selector-button",children:[w.jsx(l0,{size:e,iconSize:28}),w.jsx("span",{style:{position:"absolute",left:"-9999px"},children:u?.displayName}),w.jsx(h0,{"aria-hidden":"true"})]}),w.jsx(nj,{isOpen:o,selectedTargetSize:e,availableTargetSizes:t,onSelect:n,onClose:()=>l(!1)})]})},Iz=b.memo(({isOpen:e,onClose:t,triggerElementRef:n})=>{const r=b.useRef(null),o=b.useRef(null),l=b.useRef(null),u=b.useRef(null),{profile:f,saveProfile:d,validationErrors:p,validateDisplayName:h}=Zf(),{availableBowTypes:g,selectedBowType:y}=i0(),{availableDistances:x,selectedDistance:A}=c0(),{availableTargetSizes:S,selectedTargetSize:E}=tj(),[T,k]=b.useState({displayName:"",defaultBowType:y,defaultDistance:A,defaultTargetSize:E}),[M,P]=b.useState(!1),[_,R]=b.useState(!1),[N,H]=b.useState(null);b.useEffect(()=>{e&&requestAnimationFrame(()=>{k({displayName:f?.displayName||"",defaultBowType:y,defaultDistance:A||x[0]||{value:18,label:"18m"},defaultTargetSize:E}),R(!1),H(null)})},[e,f,y,A,E,x]),b.useEffect(()=>{if(T.displayName.length>Bo)H(`Display name must be no more than ${Bo} characters`);else{const $=h(T.displayName);H($)}},[T.displayName,h]),b.useEffect(()=>{!e&&n?.current&&n.current.focus()},[e,n]),b.useEffect(()=>{if(!e)return;const $={overflow:document.body.style.overflow,position:document.body.style.position,width:document.body.style.width};return document.body.style.overflow="hidden",document.body.style.position="fixed",document.body.style.width="100%",()=>{document.body.style.overflow=$.overflow,document.body.style.position=$.position,document.body.style.width=$.width}},[e]),b.useEffect(()=>{if(!e)return;const $=r.current?.querySelector("[data-modal-body]");if(!$)return;let G;const ie=()=>{if(document.activeElement instanceof HTMLElement){const ce=document.activeElement.tagName.toLowerCase();(ce==="input"||ce==="textarea")&&(clearTimeout(G),G=setTimeout(()=>{document.activeElement.blur()},100))}};return $.addEventListener("scroll",ie,{passive:!0}),()=>{$.removeEventListener("scroll",ie),clearTimeout(G)}},[e]),b.useEffect(()=>{if(!e)return;const $=ie=>{if(ie.key==="Escape"){t();return}if(ie.key==="Tab"){const ce=r.current?.querySelectorAll('input, select, button:not([disabled]), a[href], [tabindex="0"]');if(ce&&ce.length>0){const Se=ce[0],Ue=ce[ce.length-1];ie.shiftKey&&document.activeElement===Se?(ie.preventDefault(),Ue.focus()):!ie.shiftKey&&document.activeElement===Ue&&(ie.preventDefault(),Se.focus())}}},G=ie=>{r.current&&!r.current.contains(ie.target)&&t()};return document.addEventListener("keydown",$),document.addEventListener("mousedown",G),()=>{document.removeEventListener("keydown",$),document.removeEventListener("mousedown",G)}},[e,t]),b.useEffect(()=>{e&&u.current&&requestAnimationFrame(()=>{u.current?.focus()})},[e]);const te=b.useCallback(($,G)=>{k(ie=>{const ce={...ie,[$]:G};return R(!0),ce})},[]),re=async $=>{$.preventDefault(),P(!0);try{await d(T)&&(R(!1),t(),window.dispatchEvent(new CustomEvent("profileSaveSuccess",{detail:{message:"Profile updated successfully"}})))}finally{P(!1)}},K=()=>{t()},V=N||p.displayName,fe=T.displayName.length>Bo,ge=_&&!M&&!fe;return e?w.jsx(Sz,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"profile-modal-title",children:w.jsxs(Ez,{ref:r,"data-testid":"profile-modal",children:[w.jsxs(Az,{children:[w.jsx(Oz,{id:"profile-modal-title",children:"Edit Profile"}),w.jsx(jz,{ref:u,onClick:t,"aria-label":"Close profile editor",title:"Close",children:"×"})]}),w.jsxs(Tz,{onSubmit:re,children:[w.jsxs(Cz,{"data-modal-body":!0,children:[w.jsx(om,{children:w.jsx(QD,{})}),w.jsx(om,{children:w.jsxs(Mz,{children:[w.jsx(_z,{htmlFor:"displayName",children:"Name"}),w.jsx(Pz,{ref:o,id:"displayName",type:"text",value:T.displayName,onChange:$=>te("displayName",$.target.value),placeholder:"Enter your name",maxLength:Bo+10,$hasError:!!V,"aria-describedby":V?"displayName-error":void 0}),V&&w.jsxs(Dz,{id:"displayName-error",role:"alert",children:[w.jsx(zz,{children:"⚠"}),V]})]})}),w.jsxs(om,{children:[w.jsx(kz,{children:"Archery Preferences"}),w.jsxs($z,{children:[w.jsxs(sm,{children:[w.jsx(Lz,{selectedBowType:T.defaultBowType,availableBowTypes:g,onSelect:$=>te("defaultBowType",$),"data-testid":"profile-bow-type-selector"}),w.jsx(lm,{children:"Bow Type"})]}),w.jsxs(sm,{children:[w.jsx(Bz,{selectedDistance:T.defaultDistance,availableDistances:x,onSelect:$=>te("defaultDistance",$),"data-testid":"profile-distance-selector"}),w.jsx(lm,{children:"Distance"})]}),w.jsxs(sm,{children:[w.jsx(Uz,{selectedTargetSize:T.defaultTargetSize,availableTargetSizes:S,onSelect:$=>te("defaultTargetSize",$),"data-testid":"profile-target-size-selector"}),w.jsx(lm,{children:"Target Size"})]})]})]}),w.jsx(wz,{})]}),w.jsxs(Rz,{"data-testid":"profile-modal-footer",children:[w.jsx(iS,{ref:l,type:"submit",$variant:"primary",disabled:!ge,"aria-label":"Save",title:"Save",children:M?w.jsx(Nz,{}):w.jsx("span",{style:{color:"#10b981"},children:"✓"})}),w.jsxs(iS,{type:"button",$variant:"secondary",onClick:K,disabled:M,"aria-label":"Cancel",title:"Cancel",children:[w.jsx("span",{style:{color:"#ef4444"},children:"✕"}),w.jsx("span",{style:{position:"absolute",left:"-9999px"},children:"Cancel"})]})]})]})]})}):null});function qz(e,t=!0){const[n,r]=b.useState({bowType:"all",distance:"all",targetSize:"all",timeRangeType:"sessions",timeRangeValue:10}),[o,l]=b.useState(null),[u,f]=b.useState(!1),[d,p]=b.useState(null),h=b.useCallback(async()=>{f(!0),p(null);try{const y=await on.getMetrics(n);l(y)}catch(y){const x=y instanceof Error?y.message:"Failed to fetch metrics";p(x)}finally{f(!1)}},[n]),g=b.useCallback(async()=>{await h()},[h]);return b.useEffect(()=>{t&&h()},[h,t]),{data:o,loading:u,error:d,filters:n,setFilters:r,refetch:g}}const Hz=O.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,Yz=O.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,Kz=O.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,bc=O.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,xc=O.label`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.3px;
`,wc=O.select`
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
`,Gz=O.input`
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
`,Xz=O.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`,Vz=O.button`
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
`,Fz=O.div`
  display: flex;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`,Wz=({filters:e,onFiltersChange:t})=>{const n=d=>{t({...e,bowType:d.target.value})},r=d=>{t({...e,distance:d.target.value})},o=d=>{t({...e,targetSize:d.target.value})},l=d=>{t({...e,timeRangeType:d.target.value})},u=d=>{const p=parseInt(d.target.value,10);!isNaN(p)&&p>0&&t({...e,timeRangeValue:p})},f=()=>{t({bowType:"all",distance:"all",targetSize:"all",timeRangeType:"sessions",timeRangeValue:10})};return w.jsxs(Hz,{children:[w.jsx(Yz,{children:"Filter Metrics"}),w.jsxs(Kz,{children:[w.jsxs(bc,{children:[w.jsx(xc,{htmlFor:"bow-type-filter",children:"Bow Type"}),w.jsxs(wc,{id:"bow-type-filter",value:e.bowType,onChange:n,children:[w.jsx("option",{value:"all",children:"All Bow Types"}),w.jsx("option",{value:"compound",children:"Compound"}),w.jsx("option",{value:"recurve",children:"Recurve"}),w.jsx("option",{value:"barebow",children:"Barebow"}),w.jsx("option",{value:"longbow",children:"Longbow"}),w.jsx("option",{value:"horse",children:"Horse Bow"}),w.jsx("option",{value:"yumi",children:"Yumi"})]})]}),w.jsxs(bc,{children:[w.jsx(xc,{htmlFor:"distance-filter",children:"Distance"}),w.jsxs(wc,{id:"distance-filter",value:e.distance,onChange:r,children:[w.jsx("option",{value:"all",children:"All Distances"}),w.jsx("option",{value:"18",children:"18m"}),w.jsx("option",{value:"25",children:"25m"}),w.jsx("option",{value:"30",children:"30m"}),w.jsx("option",{value:"50",children:"50m"}),w.jsx("option",{value:"60",children:"60m"}),w.jsx("option",{value:"70",children:"70m"}),w.jsx("option",{value:"90",children:"90m"})]})]}),w.jsxs(bc,{children:[w.jsx(xc,{htmlFor:"target-size-filter",children:"Target Size"}),w.jsxs(wc,{id:"target-size-filter",value:e.targetSize,onChange:o,children:[w.jsx("option",{value:"all",children:"All Target Sizes"}),w.jsx("option",{value:"40cm",children:"40cm"}),w.jsx("option",{value:"80cm",children:"80cm"}),w.jsx("option",{value:"122cm",children:"122cm"})]})]}),w.jsxs(bc,{children:[w.jsx(xc,{htmlFor:"time-range-filter",children:"Time Range"}),w.jsxs(Xz,{children:[w.jsxs(wc,{id:"time-range-filter",value:e.timeRangeType,onChange:l,children:[w.jsx("option",{value:"sessions",children:"Sessions"}),w.jsx("option",{value:"days",children:"Days"})]}),w.jsx(Gz,{type:"number",min:"1",value:e.timeRangeValue,onChange:u,placeholder:"Value"})]})]})]}),w.jsx(Fz,{children:w.jsx(Vz,{onClick:f,children:"Reset to Defaults"})})]})},Zz=O.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,Sc=O.div`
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
`,cs=O.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
`,Ec=O.div`
  font-size: 36px;
  font-weight: 700;
  color: ${e=>e.$color||"#1f2937"};
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`,um=O.span`
  font-size: 20px;
  font-weight: 600;
  margin-left: 4px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`,Qz=({summary:e})=>{const t=(r,o=1)=>r.toFixed(o),n=r=>r.toFixed(1);return w.jsxs(Zz,{children:[w.jsxs(Sc,{"data-testid":"average-stat",children:[w.jsx(cs,{children:"Average Per Arrow"}),w.jsx(Ec,{$color:"#10b981",children:t(e.averagePerArrow,2)})]}),w.jsxs(Sc,{"data-testid":"x-rate-stat",children:[w.jsx(cs,{children:"X-Ring Rate"}),w.jsxs(Ec,{$color:"#ef4444",children:[n(e.xRate),w.jsx(um,{children:"%"})]})]}),w.jsxs(Sc,{"data-testid":"ten-rate-stat",children:[w.jsx(cs,{children:"10-Ring Rate"}),w.jsxs(Ec,{$color:"#3b82f6",children:[n(e.tenRate),w.jsx(um,{children:"%"})]})]}),w.jsxs(Sc,{"data-testid":"miss-rate-stat",children:[w.jsx(cs,{children:"Miss Rate"}),w.jsxs(Ec,{$color:"#6b7280",children:[n(e.missRate),w.jsx(um,{children:"%"})]}),w.jsxs(cs,{children:[e.missCountTotal," ",e.missCountTotal===1?"miss":"misses"]})]})]})};function hj(e){var t,n,r="";if(typeof e=="string"||typeof e=="number")r+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=hj(e[t]))&&(r&&(r+=" "),r+=n)}else for(n in e)e[n]&&(r&&(r+=" "),r+=n);return r}function tt(){for(var e,t,n=0,r="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=hj(e))&&(r&&(r+=" "),r+=t);return r}var Jz=["dangerouslySetInnerHTML","onCopy","onCopyCapture","onCut","onCutCapture","onPaste","onPasteCapture","onCompositionEnd","onCompositionEndCapture","onCompositionStart","onCompositionStartCapture","onCompositionUpdate","onCompositionUpdateCapture","onFocus","onFocusCapture","onBlur","onBlurCapture","onChange","onChangeCapture","onBeforeInput","onBeforeInputCapture","onInput","onInputCapture","onReset","onResetCapture","onSubmit","onSubmitCapture","onInvalid","onInvalidCapture","onLoad","onLoadCapture","onError","onErrorCapture","onKeyDown","onKeyDownCapture","onKeyPress","onKeyPressCapture","onKeyUp","onKeyUpCapture","onAbort","onAbortCapture","onCanPlay","onCanPlayCapture","onCanPlayThrough","onCanPlayThroughCapture","onDurationChange","onDurationChangeCapture","onEmptied","onEmptiedCapture","onEncrypted","onEncryptedCapture","onEnded","onEndedCapture","onLoadedData","onLoadedDataCapture","onLoadedMetadata","onLoadedMetadataCapture","onLoadStart","onLoadStartCapture","onPause","onPauseCapture","onPlay","onPlayCapture","onPlaying","onPlayingCapture","onProgress","onProgressCapture","onRateChange","onRateChangeCapture","onSeeked","onSeekedCapture","onSeeking","onSeekingCapture","onStalled","onStalledCapture","onSuspend","onSuspendCapture","onTimeUpdate","onTimeUpdateCapture","onVolumeChange","onVolumeChangeCapture","onWaiting","onWaitingCapture","onAuxClick","onAuxClickCapture","onClick","onClickCapture","onContextMenu","onContextMenuCapture","onDoubleClick","onDoubleClickCapture","onDrag","onDragCapture","onDragEnd","onDragEndCapture","onDragEnter","onDragEnterCapture","onDragExit","onDragExitCapture","onDragLeave","onDragLeaveCapture","onDragOver","onDragOverCapture","onDragStart","onDragStartCapture","onDrop","onDropCapture","onMouseDown","onMouseDownCapture","onMouseEnter","onMouseLeave","onMouseMove","onMouseMoveCapture","onMouseOut","onMouseOutCapture","onMouseOver","onMouseOverCapture","onMouseUp","onMouseUpCapture","onSelect","onSelectCapture","onTouchCancel","onTouchCancelCapture","onTouchEnd","onTouchEndCapture","onTouchMove","onTouchMoveCapture","onTouchStart","onTouchStartCapture","onPointerDown","onPointerDownCapture","onPointerMove","onPointerMoveCapture","onPointerUp","onPointerUpCapture","onPointerCancel","onPointerCancelCapture","onPointerEnter","onPointerEnterCapture","onPointerLeave","onPointerLeaveCapture","onPointerOver","onPointerOverCapture","onPointerOut","onPointerOutCapture","onGotPointerCapture","onGotPointerCaptureCapture","onLostPointerCapture","onLostPointerCaptureCapture","onScroll","onScrollCapture","onWheel","onWheelCapture","onAnimationStart","onAnimationStartCapture","onAnimationEnd","onAnimationEndCapture","onAnimationIteration","onAnimationIterationCapture","onTransitionEnd","onTransitionEndCapture"];function m0(e){if(typeof e!="string")return!1;var t=Jz;return t.includes(e)}var e8=["aria-activedescendant","aria-atomic","aria-autocomplete","aria-busy","aria-checked","aria-colcount","aria-colindex","aria-colspan","aria-controls","aria-current","aria-describedby","aria-details","aria-disabled","aria-errormessage","aria-expanded","aria-flowto","aria-haspopup","aria-hidden","aria-invalid","aria-keyshortcuts","aria-label","aria-labelledby","aria-level","aria-live","aria-modal","aria-multiline","aria-multiselectable","aria-orientation","aria-owns","aria-placeholder","aria-posinset","aria-pressed","aria-readonly","aria-relevant","aria-required","aria-roledescription","aria-rowcount","aria-rowindex","aria-rowspan","aria-selected","aria-setsize","aria-sort","aria-valuemax","aria-valuemin","aria-valuenow","aria-valuetext","className","color","height","id","lang","max","media","method","min","name","style","target","width","role","tabIndex","accentHeight","accumulate","additive","alignmentBaseline","allowReorder","alphabetic","amplitude","arabicForm","ascent","attributeName","attributeType","autoReverse","azimuth","baseFrequency","baselineShift","baseProfile","bbox","begin","bias","by","calcMode","capHeight","clip","clipPath","clipPathUnits","clipRule","colorInterpolation","colorInterpolationFilters","colorProfile","colorRendering","contentScriptType","contentStyleType","cursor","cx","cy","d","decelerate","descent","diffuseConstant","direction","display","divisor","dominantBaseline","dur","dx","dy","edgeMode","elevation","enableBackground","end","exponent","externalResourcesRequired","fill","fillOpacity","fillRule","filter","filterRes","filterUnits","floodColor","floodOpacity","focusable","fontFamily","fontSize","fontSizeAdjust","fontStretch","fontStyle","fontVariant","fontWeight","format","from","fx","fy","g1","g2","glyphName","glyphOrientationHorizontal","glyphOrientationVertical","glyphRef","gradientTransform","gradientUnits","hanging","horizAdvX","horizOriginX","href","ideographic","imageRendering","in2","in","intercept","k1","k2","k3","k4","k","kernelMatrix","kernelUnitLength","kerning","keyPoints","keySplines","keyTimes","lengthAdjust","letterSpacing","lightingColor","limitingConeAngle","local","markerEnd","markerHeight","markerMid","markerStart","markerUnits","markerWidth","mask","maskContentUnits","maskUnits","mathematical","mode","numOctaves","offset","opacity","operator","order","orient","orientation","origin","overflow","overlinePosition","overlineThickness","paintOrder","panose1","pathLength","patternContentUnits","patternTransform","patternUnits","pointerEvents","pointsAtX","pointsAtY","pointsAtZ","preserveAlpha","preserveAspectRatio","primitiveUnits","r","radius","refX","refY","renderingIntent","repeatCount","repeatDur","requiredExtensions","requiredFeatures","restart","result","rotate","rx","ry","seed","shapeRendering","slope","spacing","specularConstant","specularExponent","speed","spreadMethod","startOffset","stdDeviation","stemh","stemv","stitchTiles","stopColor","stopOpacity","strikethroughPosition","strikethroughThickness","string","stroke","strokeDasharray","strokeDashoffset","strokeLinecap","strokeLinejoin","strokeMiterlimit","strokeOpacity","strokeWidth","surfaceScale","systemLanguage","tableValues","targetX","targetY","textAnchor","textDecoration","textLength","textRendering","to","transform","u1","u2","underlinePosition","underlineThickness","unicode","unicodeBidi","unicodeRange","unitsPerEm","vAlphabetic","values","vectorEffect","version","vertAdvY","vertOriginX","vertOriginY","vHanging","vIdeographic","viewTarget","visibility","vMathematical","widths","wordSpacing","writingMode","x1","x2","x","xChannelSelector","xHeight","xlinkActuate","xlinkArcrole","xlinkHref","xlinkRole","xlinkShow","xlinkTitle","xlinkType","xmlBase","xmlLang","xmlns","xmlnsXlink","xmlSpace","y1","y2","y","yChannelSelector","z","zoomAndPan","ref","key","angle"];function mj(e){if(typeof e!="string")return!1;var t=e8;return t.includes(e)}function gj(e){return typeof e=="string"&&e.startsWith("data-")}function gr(e){var t=Object.entries(e).filter(n=>{var[r]=n;return mj(r)||gj(r)});return Object.fromEntries(t)}function Us(e){if(e==null)return null;if(b.isValidElement(e)&&typeof e.props=="object"&&e.props!==null){var t=e.props;return gr(t)}return typeof e=="object"&&!Array.isArray(e)?gr(e):null}function cn(e){var t=Object.entries(e).filter(n=>{var[r]=n;return mj(r)||gj(r)||m0(r)});return Object.fromEntries(t)}function t8(e){return e==null?null:b.isValidElement(e)?cn(e.props):typeof e=="object"&&!Array.isArray(e)?cn(e):null}var n8=["children","width","height","viewBox","className","style","title","desc"];function ev(){return ev=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},ev.apply(null,arguments)}function r8(e,t){if(e==null)return{};var n,r,o=a8(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function a8(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var vj=b.forwardRef((e,t)=>{var{children:n,width:r,height:o,viewBox:l,className:u,style:f,title:d,desc:p}=e,h=r8(e,n8),g=l||{width:r,height:o,x:0,y:0},y=tt("recharts-surface",u);return b.createElement("svg",ev({},cn(h),{className:y,width:r,height:o,style:f,viewBox:"".concat(g.x," ").concat(g.y," ").concat(g.width," ").concat(g.height),ref:t}),b.createElement("title",null,d),b.createElement("desc",null,p),n)}),i8=["children","className"];function tv(){return tv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},tv.apply(null,arguments)}function o8(e,t){if(e==null)return{};var n,r,o=l8(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function l8(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var vr=b.forwardRef((e,t)=>{var{children:n,className:r}=e,o=o8(e,i8),l=tt("recharts-layer",r);return b.createElement("g",tv({className:l},cn(o),{ref:t}),n)}),s8=b.createContext(null);function ot(e){return function(){return e}}const yj=Math.cos,of=Math.sin,xr=Math.sqrt,lf=Math.PI,ed=2*lf,nv=Math.PI,rv=2*nv,Oi=1e-6,u8=rv-Oi;function bj(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function c8(e){let t=Math.floor(e);if(!(t>=0))throw new Error(`invalid digits: ${e}`);if(t>15)return bj;const n=10**t;return function(r){this._+=r[0];for(let o=1,l=r.length;o<l;++o)this._+=Math.round(arguments[o]*n)/n+r[o]}}class f8{constructor(t){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=t==null?bj:c8(t)}moveTo(t,n){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(t,n){this._append`L${this._x1=+t},${this._y1=+n}`}quadraticCurveTo(t,n,r,o){this._append`Q${+t},${+n},${this._x1=+r},${this._y1=+o}`}bezierCurveTo(t,n,r,o,l,u){this._append`C${+t},${+n},${+r},${+o},${this._x1=+l},${this._y1=+u}`}arcTo(t,n,r,o,l){if(t=+t,n=+n,r=+r,o=+o,l=+l,l<0)throw new Error(`negative radius: ${l}`);let u=this._x1,f=this._y1,d=r-t,p=o-n,h=u-t,g=f-n,y=h*h+g*g;if(this._x1===null)this._append`M${this._x1=t},${this._y1=n}`;else if(y>Oi)if(!(Math.abs(g*d-p*h)>Oi)||!l)this._append`L${this._x1=t},${this._y1=n}`;else{let x=r-u,A=o-f,S=d*d+p*p,E=x*x+A*A,T=Math.sqrt(S),k=Math.sqrt(y),M=l*Math.tan((nv-Math.acos((S+y-E)/(2*T*k)))/2),P=M/k,_=M/T;Math.abs(P-1)>Oi&&this._append`L${t+P*h},${n+P*g}`,this._append`A${l},${l},0,0,${+(g*x>h*A)},${this._x1=t+_*d},${this._y1=n+_*p}`}}arc(t,n,r,o,l,u){if(t=+t,n=+n,r=+r,u=!!u,r<0)throw new Error(`negative radius: ${r}`);let f=r*Math.cos(o),d=r*Math.sin(o),p=t+f,h=n+d,g=1^u,y=u?o-l:l-o;this._x1===null?this._append`M${p},${h}`:(Math.abs(this._x1-p)>Oi||Math.abs(this._y1-h)>Oi)&&this._append`L${p},${h}`,r&&(y<0&&(y=y%rv+rv),y>u8?this._append`A${r},${r},0,1,${g},${t-f},${n-d}A${r},${r},0,1,${g},${this._x1=p},${this._y1=h}`:y>Oi&&this._append`A${r},${r},0,${+(y>=nv)},${g},${this._x1=t+r*Math.cos(l)},${this._y1=n+r*Math.sin(l)}`)}rect(t,n,r,o){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${r=+r}v${+o}h${-r}Z`}toString(){return this._}}function g0(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{const r=Math.floor(n);if(!(r>=0))throw new RangeError(`invalid digits: ${n}`);t=r}return e},()=>new f8(t)}function v0(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function xj(e){this._context=e}xj.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:this._context.lineTo(e,t);break}}};function td(e){return new xj(e)}function wj(e){return e[0]}function Sj(e){return e[1]}function Ej(e,t){var n=ot(!0),r=null,o=td,l=null,u=g0(f);e=typeof e=="function"?e:e===void 0?wj:ot(e),t=typeof t=="function"?t:t===void 0?Sj:ot(t);function f(d){var p,h=(d=v0(d)).length,g,y=!1,x;for(r==null&&(l=o(x=u())),p=0;p<=h;++p)!(p<h&&n(g=d[p],p,d))===y&&((y=!y)?l.lineStart():l.lineEnd()),y&&l.point(+e(g,p,d),+t(g,p,d));if(x)return l=null,x+""||null}return f.x=function(d){return arguments.length?(e=typeof d=="function"?d:ot(+d),f):e},f.y=function(d){return arguments.length?(t=typeof d=="function"?d:ot(+d),f):t},f.defined=function(d){return arguments.length?(n=typeof d=="function"?d:ot(!!d),f):n},f.curve=function(d){return arguments.length?(o=d,r!=null&&(l=o(r)),f):o},f.context=function(d){return arguments.length?(d==null?r=l=null:l=o(r=d),f):r},f}function Ac(e,t,n){var r=null,o=ot(!0),l=null,u=td,f=null,d=g0(p);e=typeof e=="function"?e:e===void 0?wj:ot(+e),t=typeof t=="function"?t:ot(t===void 0?0:+t),n=typeof n=="function"?n:n===void 0?Sj:ot(+n);function p(g){var y,x,A,S=(g=v0(g)).length,E,T=!1,k,M=new Array(S),P=new Array(S);for(l==null&&(f=u(k=d())),y=0;y<=S;++y){if(!(y<S&&o(E=g[y],y,g))===T)if(T=!T)x=y,f.areaStart(),f.lineStart();else{for(f.lineEnd(),f.lineStart(),A=y-1;A>=x;--A)f.point(M[A],P[A]);f.lineEnd(),f.areaEnd()}T&&(M[y]=+e(E,y,g),P[y]=+t(E,y,g),f.point(r?+r(E,y,g):M[y],n?+n(E,y,g):P[y]))}if(k)return f=null,k+""||null}function h(){return Ej().defined(o).curve(u).context(l)}return p.x=function(g){return arguments.length?(e=typeof g=="function"?g:ot(+g),r=null,p):e},p.x0=function(g){return arguments.length?(e=typeof g=="function"?g:ot(+g),p):e},p.x1=function(g){return arguments.length?(r=g==null?null:typeof g=="function"?g:ot(+g),p):r},p.y=function(g){return arguments.length?(t=typeof g=="function"?g:ot(+g),n=null,p):t},p.y0=function(g){return arguments.length?(t=typeof g=="function"?g:ot(+g),p):t},p.y1=function(g){return arguments.length?(n=g==null?null:typeof g=="function"?g:ot(+g),p):n},p.lineX0=p.lineY0=function(){return h().x(e).y(t)},p.lineY1=function(){return h().x(e).y(n)},p.lineX1=function(){return h().x(r).y(t)},p.defined=function(g){return arguments.length?(o=typeof g=="function"?g:ot(!!g),p):o},p.curve=function(g){return arguments.length?(u=g,l!=null&&(f=u(l)),p):u},p.context=function(g){return arguments.length?(g==null?l=f=null:f=u(l=g),p):l},p}class Aj{constructor(t,n){this._context=t,this._x=n}areaStart(){this._line=0}areaEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line}point(t,n){switch(t=+t,n=+n,this._point){case 0:{this._point=1,this._line?this._context.lineTo(t,n):this._context.moveTo(t,n);break}case 1:this._point=2;default:{this._x?this._context.bezierCurveTo(this._x0=(this._x0+t)/2,this._y0,this._x0,n,t,n):this._context.bezierCurveTo(this._x0,this._y0=(this._y0+n)/2,t,this._y0,t,n);break}}this._x0=t,this._y0=n}}function d8(e){return new Aj(e,!0)}function p8(e){return new Aj(e,!1)}const y0={draw(e,t){const n=xr(t/lf);e.moveTo(n,0),e.arc(0,0,n,0,ed)}},h8={draw(e,t){const n=xr(t/5)/2;e.moveTo(-3*n,-n),e.lineTo(-n,-n),e.lineTo(-n,-3*n),e.lineTo(n,-3*n),e.lineTo(n,-n),e.lineTo(3*n,-n),e.lineTo(3*n,n),e.lineTo(n,n),e.lineTo(n,3*n),e.lineTo(-n,3*n),e.lineTo(-n,n),e.lineTo(-3*n,n),e.closePath()}},Oj=xr(1/3),m8=Oj*2,g8={draw(e,t){const n=xr(t/m8),r=n*Oj;e.moveTo(0,-n),e.lineTo(r,0),e.lineTo(0,n),e.lineTo(-r,0),e.closePath()}},v8={draw(e,t){const n=xr(t),r=-n/2;e.rect(r,r,n,n)}},y8=.8908130915292852,jj=of(lf/10)/of(7*lf/10),b8=of(ed/10)*jj,x8=-yj(ed/10)*jj,w8={draw(e,t){const n=xr(t*y8),r=b8*n,o=x8*n;e.moveTo(0,-n),e.lineTo(r,o);for(let l=1;l<5;++l){const u=ed*l/5,f=yj(u),d=of(u);e.lineTo(d*n,-f*n),e.lineTo(f*r-d*o,d*r+f*o)}e.closePath()}},cm=xr(3),S8={draw(e,t){const n=-xr(t/(cm*3));e.moveTo(0,n*2),e.lineTo(-cm*n,-n),e.lineTo(cm*n,-n),e.closePath()}},Wn=-.5,Zn=xr(3)/2,av=1/xr(12),E8=(av/2+1)*3,A8={draw(e,t){const n=xr(t/E8),r=n/2,o=n*av,l=r,u=n*av+n,f=-l,d=u;e.moveTo(r,o),e.lineTo(l,u),e.lineTo(f,d),e.lineTo(Wn*r-Zn*o,Zn*r+Wn*o),e.lineTo(Wn*l-Zn*u,Zn*l+Wn*u),e.lineTo(Wn*f-Zn*d,Zn*f+Wn*d),e.lineTo(Wn*r+Zn*o,Wn*o-Zn*r),e.lineTo(Wn*l+Zn*u,Wn*u-Zn*l),e.lineTo(Wn*f+Zn*d,Wn*d-Zn*f),e.closePath()}};function O8(e,t){let n=null,r=g0(o);e=typeof e=="function"?e:ot(e||y0),t=typeof t=="function"?t:ot(t===void 0?64:+t);function o(){let l;if(n||(n=l=r()),e.apply(this,arguments).draw(n,+t.apply(this,arguments)),l)return n=null,l+""||null}return o.type=function(l){return arguments.length?(e=typeof l=="function"?l:ot(l),o):e},o.size=function(l){return arguments.length?(t=typeof l=="function"?l:ot(+l),o):t},o.context=function(l){return arguments.length?(n=l??null,o):n},o}function sf(){}function uf(e,t,n){e._context.bezierCurveTo((2*e._x0+e._x1)/3,(2*e._y0+e._y1)/3,(e._x0+2*e._x1)/3,(e._y0+2*e._y1)/3,(e._x0+4*e._x1+t)/6,(e._y0+4*e._y1+n)/6)}function Tj(e){this._context=e}Tj.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:uf(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:uf(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function j8(e){return new Tj(e)}function Cj(e){this._context=e}Cj.prototype={areaStart:sf,areaEnd:sf,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._y0=this._y1=this._y2=this._y3=this._y4=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x2,this._y2),this._context.closePath();break}case 2:{this._context.moveTo((this._x2+2*this._x3)/3,(this._y2+2*this._y3)/3),this._context.lineTo((this._x3+2*this._x2)/3,(this._y3+2*this._y2)/3),this._context.closePath();break}case 3:{this.point(this._x2,this._y2),this.point(this._x3,this._y3),this.point(this._x4,this._y4);break}}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x2=e,this._y2=t;break;case 1:this._point=2,this._x3=e,this._y3=t;break;case 2:this._point=3,this._x4=e,this._y4=t,this._context.moveTo((this._x0+4*this._x1+e)/6,(this._y0+4*this._y1+t)/6);break;default:uf(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function T8(e){return new Cj(e)}function kj(e){this._context=e}kj.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3;var n=(this._x0+4*this._x1+e)/6,r=(this._y0+4*this._y1+t)/6;this._line?this._context.lineTo(n,r):this._context.moveTo(n,r);break;case 3:this._point=4;default:uf(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function C8(e){return new kj(e)}function Mj(e){this._context=e}Mj.prototype={areaStart:sf,areaEnd:sf,lineStart:function(){this._point=0},lineEnd:function(){this._point&&this._context.closePath()},point:function(e,t){e=+e,t=+t,this._point?this._context.lineTo(e,t):(this._point=1,this._context.moveTo(e,t))}};function k8(e){return new Mj(e)}function oS(e){return e<0?-1:1}function lS(e,t,n){var r=e._x1-e._x0,o=t-e._x1,l=(e._y1-e._y0)/(r||o<0&&-0),u=(n-e._y1)/(o||r<0&&-0),f=(l*o+u*r)/(r+o);return(oS(l)+oS(u))*Math.min(Math.abs(l),Math.abs(u),.5*Math.abs(f))||0}function sS(e,t){var n=e._x1-e._x0;return n?(3*(e._y1-e._y0)/n-t)/2:t}function fm(e,t,n){var r=e._x0,o=e._y0,l=e._x1,u=e._y1,f=(l-r)/3;e._context.bezierCurveTo(r+f,o+f*t,l-f,u-f*n,l,u)}function cf(e){this._context=e}cf.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:fm(this,this._t0,sS(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){var n=NaN;if(e=+e,t=+t,!(e===this._x1&&t===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,fm(this,sS(this,n=lS(this,e,t)),n);break;default:fm(this,this._t0,n=lS(this,e,t));break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t,this._t0=n}}};function _j(e){this._context=new Pj(e)}(_j.prototype=Object.create(cf.prototype)).point=function(e,t){cf.prototype.point.call(this,t,e)};function Pj(e){this._context=e}Pj.prototype={moveTo:function(e,t){this._context.moveTo(t,e)},closePath:function(){this._context.closePath()},lineTo:function(e,t){this._context.lineTo(t,e)},bezierCurveTo:function(e,t,n,r,o,l){this._context.bezierCurveTo(t,e,r,n,l,o)}};function M8(e){return new cf(e)}function _8(e){return new _j(e)}function Dj(e){this._context=e}Dj.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=[],this._y=[]},lineEnd:function(){var e=this._x,t=this._y,n=e.length;if(n)if(this._line?this._context.lineTo(e[0],t[0]):this._context.moveTo(e[0],t[0]),n===2)this._context.lineTo(e[1],t[1]);else for(var r=uS(e),o=uS(t),l=0,u=1;u<n;++l,++u)this._context.bezierCurveTo(r[0][l],o[0][l],r[1][l],o[1][l],e[u],t[u]);(this._line||this._line!==0&&n===1)&&this._context.closePath(),this._line=1-this._line,this._x=this._y=null},point:function(e,t){this._x.push(+e),this._y.push(+t)}};function uS(e){var t,n=e.length-1,r,o=new Array(n),l=new Array(n),u=new Array(n);for(o[0]=0,l[0]=2,u[0]=e[0]+2*e[1],t=1;t<n-1;++t)o[t]=1,l[t]=4,u[t]=4*e[t]+2*e[t+1];for(o[n-1]=2,l[n-1]=7,u[n-1]=8*e[n-1]+e[n],t=1;t<n;++t)r=o[t]/l[t-1],l[t]-=r,u[t]-=r*u[t-1];for(o[n-1]=u[n-1]/l[n-1],t=n-2;t>=0;--t)o[t]=(u[t]-o[t+1])/l[t];for(l[n-1]=(e[n]+o[n-1])/2,t=0;t<n-1;++t)l[t]=2*e[t+1]-o[t+1];return[o,l]}function P8(e){return new Dj(e)}function nd(e,t){this._context=e,this._t=t}nd.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=this._y=NaN,this._point=0},lineEnd:function(){0<this._t&&this._t<1&&this._point===2&&this._context.lineTo(this._x,this._y),(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line>=0&&(this._t=1-this._t,this._line=1-this._line)},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:{if(this._t<=0)this._context.lineTo(this._x,t),this._context.lineTo(e,t);else{var n=this._x*(1-this._t)+e*this._t;this._context.lineTo(n,this._y),this._context.lineTo(n,t)}break}}this._x=e,this._y=t}};function D8(e){return new nd(e,.5)}function z8(e){return new nd(e,0)}function R8(e){return new nd(e,1)}function Ko(e,t){if((u=e.length)>1)for(var n=1,r,o,l=e[t[0]],u,f=l.length;n<u;++n)for(o=l,l=e[t[n]],r=0;r<f;++r)l[r][1]+=l[r][0]=isNaN(o[r][1])?o[r][0]:o[r][1]}function iv(e){for(var t=e.length,n=new Array(t);--t>=0;)n[t]=t;return n}function N8(e,t){return e[t]}function $8(e){const t=[];return t.key=e,t}function L8(){var e=ot([]),t=iv,n=Ko,r=N8;function o(l){var u=Array.from(e.apply(this,arguments),$8),f,d=u.length,p=-1,h;for(const g of l)for(f=0,++p;f<d;++f)(u[f][p]=[0,+r(g,u[f].key,p,l)]).data=g;for(f=0,h=v0(t(u));f<d;++f)u[h[f]].index=f;return n(u,h),u}return o.keys=function(l){return arguments.length?(e=typeof l=="function"?l:ot(Array.from(l)),o):e},o.value=function(l){return arguments.length?(r=typeof l=="function"?l:ot(+l),o):r},o.order=function(l){return arguments.length?(t=l==null?iv:typeof l=="function"?l:ot(Array.from(l)),o):t},o.offset=function(l){return arguments.length?(n=l??Ko,o):n},o}function B8(e,t){if((r=e.length)>0){for(var n,r,o=0,l=e[0].length,u;o<l;++o){for(u=n=0;n<r;++n)u+=e[n][o][1]||0;if(u)for(n=0;n<r;++n)e[n][o][1]/=u}Ko(e,t)}}function U8(e,t){if((o=e.length)>0){for(var n=0,r=e[t[0]],o,l=r.length;n<l;++n){for(var u=0,f=0;u<o;++u)f+=e[u][n][1]||0;r[n][1]+=r[n][0]=-f/2}Ko(e,t)}}function I8(e,t){if(!(!((u=e.length)>0)||!((l=(o=e[t[0]]).length)>0))){for(var n=0,r=1,o,l,u;r<l;++r){for(var f=0,d=0,p=0;f<u;++f){for(var h=e[t[f]],g=h[r][1]||0,y=h[r-1][1]||0,x=(g-y)/2,A=0;A<f;++A){var S=e[t[A]],E=S[r][1]||0,T=S[r-1][1]||0;x+=E-T}d+=g,p+=x*g}o[r-1][1]+=o[r-1][0]=n,d&&(n-=p/d)}o[r-1][1]+=o[r-1][0]=n,Ko(e,t)}}var dm={},pm={},cS;function q8(){return cS||(cS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==="__proto__"}e.isUnsafeProperty=t})(pm)),pm}var hm={},fS;function zj(){return fS||(fS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){switch(typeof n){case"number":case"symbol":return!1;case"string":return n.includes(".")||n.includes("[")||n.includes("]")}}e.isDeepKey=t})(hm)),hm}var mm={},dS;function b0(){return dS||(dS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="string"||typeof n=="symbol"?n:Object.is(n?.valueOf?.(),-0)?"-0":String(n)}e.toKey=t})(mm)),mm}var gm={},vm={},pS;function H8(){return pS||(pS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){if(n==null)return"";if(typeof n=="string")return n;if(Array.isArray(n))return n.map(t).join(",");const r=String(n);return r==="0"&&Object.is(Number(n),-0)?"-0":r}e.toString=t})(vm)),vm}var hS;function x0(){return hS||(hS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=H8(),n=b0();function r(o){if(Array.isArray(o))return o.map(n.toKey);if(typeof o=="symbol")return[o];o=t.toString(o);const l=[],u=o.length;if(u===0)return l;let f=0,d="",p="",h=!1;for(o.charCodeAt(0)===46&&(l.push(""),f++);f<u;){const g=o[f];p?g==="\\"&&f+1<u?(f++,d+=o[f]):g===p?p="":d+=g:h?g==='"'||g==="'"?p=g:g==="]"?(h=!1,l.push(d),d=""):d+=g:g==="["?(h=!0,d&&(l.push(d),d="")):g==="."?d&&(l.push(d),d=""):d+=g,f++}return d&&l.push(d),l}e.toPath=r})(gm)),gm}var mS;function w0(){return mS||(mS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=q8(),n=zj(),r=b0(),o=x0();function l(f,d,p){if(f==null)return p;switch(typeof d){case"string":{if(t.isUnsafeProperty(d))return p;const h=f[d];return h===void 0?n.isDeepKey(d)?l(f,o.toPath(d),p):p:h}case"number":case"symbol":{typeof d=="number"&&(d=r.toKey(d));const h=f[d];return h===void 0?p:h}default:{if(Array.isArray(d))return u(f,d,p);if(Object.is(d?.valueOf(),-0)?d="-0":d=String(d),t.isUnsafeProperty(d))return p;const h=f[d];return h===void 0?p:h}}}function u(f,d,p){if(d.length===0)return p;let h=f;for(let g=0;g<d.length;g++){if(h==null||t.isUnsafeProperty(d[g]))return p;h=h[d[g]]}return h===void 0?p:h}e.get=l})(dm)),dm}var ym,gS;function Y8(){return gS||(gS=1,ym=w0().get),ym}var K8=Y8();const Go=ti(K8);var xn=e=>e===0?0:e>0?1:-1,nr=e=>typeof e=="number"&&e!=+e,ua=e=>typeof e=="string"&&e.indexOf("%")===e.length-1,be=e=>(typeof e=="number"||e instanceof Number)&&!nr(e),Dr=e=>be(e)||typeof e=="string",G8=0,Ts=e=>{var t=++G8;return"".concat(e||"").concat(t)},yr=function(t,n){var r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1;if(!be(t)&&typeof t!="string")return r;var l;if(ua(t)){if(n==null)return r;var u=t.indexOf("%");l=n*parseFloat(t.slice(0,u))/100}else l=+t;return nr(l)&&(l=r),o&&n!=null&&l>n&&(l=n),l},Rj=e=>{if(!Array.isArray(e))return!1;for(var t=e.length,n={},r=0;r<t;r++)if(!n[e[r]])n[e[r]]=!0;else return!0;return!1};function Tt(e,t,n){return be(e)&&be(t)?e+n*(t-e):t}function Nj(e,t,n){if(!(!e||!e.length))return e.find(r=>r&&(typeof t=="function"?t(r):Go(r,t))===n)}var ht=e=>e===null||typeof e>"u",Is=e=>ht(e)?e:"".concat(e.charAt(0).toUpperCase()).concat(e.slice(1)),X8=["type","size","sizeType"];function ov(){return ov=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},ov.apply(null,arguments)}function vS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function yS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?vS(Object(n),!0).forEach(function(r){V8(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):vS(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function V8(e,t,n){return(t=F8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function F8(e){var t=W8(e,"string");return typeof t=="symbol"?t:t+""}function W8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Z8(e,t){if(e==null)return{};var n,r,o=Q8(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function Q8(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var $j={symbolCircle:y0,symbolCross:h8,symbolDiamond:g8,symbolSquare:v8,symbolStar:w8,symbolTriangle:S8,symbolWye:A8},J8=Math.PI/180,eR=e=>{var t="symbol".concat(Is(e));return $j[t]||y0},tR=(e,t,n)=>{if(t==="area")return e;switch(n){case"cross":return 5*e*e/9;case"diamond":return .5*e*e/Math.sqrt(3);case"square":return e*e;case"star":{var r=18*J8;return 1.25*e*e*(Math.tan(r)-Math.tan(r*2)*Math.tan(r)**2)}case"triangle":return Math.sqrt(3)*e*e/4;case"wye":return(21-10*Math.sqrt(3))*e*e/8;default:return Math.PI*e*e/4}},nR=(e,t)=>{$j["symbol".concat(Is(e))]=t},Lj=e=>{var{type:t="circle",size:n=64,sizeType:r="area"}=e,o=Z8(e,X8),l=yS(yS({},o),{},{type:t,size:n,sizeType:r}),u="circle";typeof t=="string"&&(u=t);var f=()=>{var y=eR(u),x=O8().type(y).size(tR(n,r,u)),A=x();if(A!==null)return A},{className:d,cx:p,cy:h}=l,g=cn(l);return p===+p&&h===+h&&n===+n?b.createElement("path",ov({},g,{className:tt("recharts-symbols",d),transform:"translate(".concat(p,", ").concat(h,")"),d:f()})):null};Lj.registerSymbol=nR;var S0=(e,t)=>{if(!e||typeof e=="function"||typeof e=="boolean")return null;var n=e;if(b.isValidElement(e)&&(n=e.props),typeof n!="object"&&typeof n!="function")return null;var r={};return Object.keys(n).forEach(o=>{m0(o)&&(r[o]=(l=>n[o](n,l)))}),r},rR=(e,t,n)=>r=>(e(t,n,r),null),E0=(e,t,n)=>{if(e===null||typeof e!="object"&&typeof e!="function")return null;var r=null;return Object.keys(e).forEach(o=>{var l=e[o];m0(o)&&typeof l=="function"&&(r||(r={}),r[o]=rR(l,t,n))}),r},bm={},xm={},bS;function aR(){return bS||(bS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,r){const o=new Map;for(let l=0;l<n.length;l++){const u=n[l],f=r(u);o.has(f)||o.set(f,u)}return Array.from(o.values())}e.uniqBy=t})(xm)),xm}var wm={},xS;function Bj(){return xS||(xS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n}e.identity=t})(wm)),wm}var Sm={},Em={},Am={},wS;function iR(){return wS||(wS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Number.isSafeInteger(n)&&n>=0}e.isLength=t})(Am)),Am}var SS;function A0(){return SS||(SS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=iR();function n(r){return r!=null&&typeof r!="function"&&t.isLength(r.length)}e.isArrayLike=n})(Em)),Em}var Om={},ES;function oR(){return ES||(ES=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="object"&&n!==null}e.isObjectLike=t})(Om)),Om}var AS;function lR(){return AS||(AS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=A0(),n=oR();function r(o){return n.isObjectLike(o)&&t.isArrayLike(o)}e.isArrayLikeObject=r})(Sm)),Sm}var jm={},Tm={},OS;function sR(){return OS||(OS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=w0();function n(r){return function(o){return t.get(o,r)}}e.property=n})(Tm)),Tm}var Cm={},km={},Mm={},_m={},jS;function Uj(){return jS||(jS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n!==null&&(typeof n=="object"||typeof n=="function")}e.isObject=t})(_m)),_m}var Pm={},TS;function Ij(){return TS||(TS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null||typeof n!="object"&&typeof n!="function"}e.isPrimitive=t})(Pm)),Pm}var Dm={},CS;function qj(){return CS||(CS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,r){return n===r||Number.isNaN(n)&&Number.isNaN(r)}e.eq=t})(Dm)),Dm}var kS;function uR(){return kS||(kS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=O0(),n=Uj(),r=Ij(),o=qj();function l(g,y,x){return typeof x!="function"?t.isMatch(g,y):u(g,y,function A(S,E,T,k,M,P){const _=x(S,E,T,k,M,P);return _!==void 0?!!_:u(S,E,A,P)},new Map)}function u(g,y,x,A){if(y===g)return!0;switch(typeof y){case"object":return f(g,y,x,A);case"function":return Object.keys(y).length>0?u(g,{...y},x,A):o.eq(g,y);default:return n.isObject(g)?typeof y=="string"?y==="":!0:o.eq(g,y)}}function f(g,y,x,A){if(y==null)return!0;if(Array.isArray(y))return p(g,y,x,A);if(y instanceof Map)return d(g,y,x,A);if(y instanceof Set)return h(g,y,x,A);const S=Object.keys(y);if(g==null)return S.length===0;if(S.length===0)return!0;if(A&&A.has(y))return A.get(y)===g;A&&A.set(y,g);try{for(let E=0;E<S.length;E++){const T=S[E];if(!r.isPrimitive(g)&&!(T in g)||y[T]===void 0&&g[T]!==void 0||y[T]===null&&g[T]!==null||!x(g[T],y[T],T,g,y,A))return!1}return!0}finally{A&&A.delete(y)}}function d(g,y,x,A){if(y.size===0)return!0;if(!(g instanceof Map))return!1;for(const[S,E]of y.entries()){const T=g.get(S);if(x(T,E,S,g,y,A)===!1)return!1}return!0}function p(g,y,x,A){if(y.length===0)return!0;if(!Array.isArray(g))return!1;const S=new Set;for(let E=0;E<y.length;E++){const T=y[E];let k=!1;for(let M=0;M<g.length;M++){if(S.has(M))continue;const P=g[M];let _=!1;if(x(P,T,E,g,y,A)&&(_=!0),_){S.add(M),k=!0;break}}if(!k)return!1}return!0}function h(g,y,x,A){return y.size===0?!0:g instanceof Set?p([...g],[...y],x,A):!1}e.isMatchWith=l,e.isSetMatch=h})(Mm)),Mm}var MS;function O0(){return MS||(MS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=uR();function n(r,o){return t.isMatchWith(r,o,()=>{})}e.isMatch=n})(km)),km}var zm={},Rm={},Nm={},_S;function cR(){return _S||(_S=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Object.getOwnPropertySymbols(n).filter(r=>Object.prototype.propertyIsEnumerable.call(n,r))}e.getSymbols=t})(Nm)),Nm}var $m={},PS;function Hj(){return PS||(PS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null?n===void 0?"[object Undefined]":"[object Null]":Object.prototype.toString.call(n)}e.getTag=t})($m)),$m}var Lm={},DS;function Yj(){return DS||(DS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t="[object RegExp]",n="[object String]",r="[object Number]",o="[object Boolean]",l="[object Arguments]",u="[object Symbol]",f="[object Date]",d="[object Map]",p="[object Set]",h="[object Array]",g="[object Function]",y="[object ArrayBuffer]",x="[object Object]",A="[object Error]",S="[object DataView]",E="[object Uint8Array]",T="[object Uint8ClampedArray]",k="[object Uint16Array]",M="[object Uint32Array]",P="[object BigUint64Array]",_="[object Int8Array]",R="[object Int16Array]",N="[object Int32Array]",H="[object BigInt64Array]",te="[object Float32Array]",re="[object Float64Array]";e.argumentsTag=l,e.arrayBufferTag=y,e.arrayTag=h,e.bigInt64ArrayTag=H,e.bigUint64ArrayTag=P,e.booleanTag=o,e.dataViewTag=S,e.dateTag=f,e.errorTag=A,e.float32ArrayTag=te,e.float64ArrayTag=re,e.functionTag=g,e.int16ArrayTag=R,e.int32ArrayTag=N,e.int8ArrayTag=_,e.mapTag=d,e.numberTag=r,e.objectTag=x,e.regexpTag=t,e.setTag=p,e.stringTag=n,e.symbolTag=u,e.uint16ArrayTag=k,e.uint32ArrayTag=M,e.uint8ArrayTag=E,e.uint8ClampedArrayTag=T})(Lm)),Lm}var Bm={},zS;function fR(){return zS||(zS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}e.isTypedArray=t})(Bm)),Bm}var RS;function Kj(){return RS||(RS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=cR(),n=Hj(),r=Yj(),o=Ij(),l=fR();function u(h,g){return f(h,void 0,h,new Map,g)}function f(h,g,y,x=new Map,A=void 0){const S=A?.(h,g,y,x);if(S!==void 0)return S;if(o.isPrimitive(h))return h;if(x.has(h))return x.get(h);if(Array.isArray(h)){const E=new Array(h.length);x.set(h,E);for(let T=0;T<h.length;T++)E[T]=f(h[T],T,y,x,A);return Object.hasOwn(h,"index")&&(E.index=h.index),Object.hasOwn(h,"input")&&(E.input=h.input),E}if(h instanceof Date)return new Date(h.getTime());if(h instanceof RegExp){const E=new RegExp(h.source,h.flags);return E.lastIndex=h.lastIndex,E}if(h instanceof Map){const E=new Map;x.set(h,E);for(const[T,k]of h)E.set(T,f(k,T,y,x,A));return E}if(h instanceof Set){const E=new Set;x.set(h,E);for(const T of h)E.add(f(T,void 0,y,x,A));return E}if(typeof Buffer<"u"&&Buffer.isBuffer(h))return h.subarray();if(l.isTypedArray(h)){const E=new(Object.getPrototypeOf(h)).constructor(h.length);x.set(h,E);for(let T=0;T<h.length;T++)E[T]=f(h[T],T,y,x,A);return E}if(h instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&h instanceof SharedArrayBuffer)return h.slice(0);if(h instanceof DataView){const E=new DataView(h.buffer.slice(0),h.byteOffset,h.byteLength);return x.set(h,E),d(E,h,y,x,A),E}if(typeof File<"u"&&h instanceof File){const E=new File([h],h.name,{type:h.type});return x.set(h,E),d(E,h,y,x,A),E}if(typeof Blob<"u"&&h instanceof Blob){const E=new Blob([h],{type:h.type});return x.set(h,E),d(E,h,y,x,A),E}if(h instanceof Error){const E=new h.constructor;return x.set(h,E),E.message=h.message,E.name=h.name,E.stack=h.stack,E.cause=h.cause,d(E,h,y,x,A),E}if(h instanceof Boolean){const E=new Boolean(h.valueOf());return x.set(h,E),d(E,h,y,x,A),E}if(h instanceof Number){const E=new Number(h.valueOf());return x.set(h,E),d(E,h,y,x,A),E}if(h instanceof String){const E=new String(h.valueOf());return x.set(h,E),d(E,h,y,x,A),E}if(typeof h=="object"&&p(h)){const E=Object.create(Object.getPrototypeOf(h));return x.set(h,E),d(E,h,y,x,A),E}return h}function d(h,g,y=h,x,A){const S=[...Object.keys(g),...t.getSymbols(g)];for(let E=0;E<S.length;E++){const T=S[E],k=Object.getOwnPropertyDescriptor(h,T);(k==null||k.writable)&&(h[T]=f(g[T],T,y,x,A))}}function p(h){switch(n.getTag(h)){case r.argumentsTag:case r.arrayTag:case r.arrayBufferTag:case r.dataViewTag:case r.booleanTag:case r.dateTag:case r.float32ArrayTag:case r.float64ArrayTag:case r.int8ArrayTag:case r.int16ArrayTag:case r.int32ArrayTag:case r.mapTag:case r.numberTag:case r.objectTag:case r.regexpTag:case r.setTag:case r.stringTag:case r.symbolTag:case r.uint8ArrayTag:case r.uint8ClampedArrayTag:case r.uint16ArrayTag:case r.uint32ArrayTag:return!0;default:return!1}}e.cloneDeepWith=u,e.cloneDeepWithImpl=f,e.copyProperties=d})(Rm)),Rm}var NS;function dR(){return NS||(NS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Kj();function n(r){return t.cloneDeepWithImpl(r,void 0,r,new Map,void 0)}e.cloneDeep=n})(zm)),zm}var $S;function pR(){return $S||($S=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=O0(),n=dR();function r(o){return o=n.cloneDeep(o),l=>t.isMatch(l,o)}e.matches=r})(Cm)),Cm}var Um={},Im={},qm={},LS;function hR(){return LS||(LS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Kj(),n=Yj();function r(o,l){return t.cloneDeepWith(o,(u,f,d,p)=>{const h=l?.(u,f,d,p);if(h!==void 0)return h;if(typeof o=="object")switch(Object.prototype.toString.call(o)){case n.numberTag:case n.stringTag:case n.booleanTag:{const g=new o.constructor(o?.valueOf());return t.copyProperties(g,o),g}case n.argumentsTag:{const g={};return t.copyProperties(g,o),g.length=o.length,g[Symbol.iterator]=o[Symbol.iterator],g}default:return}})}e.cloneDeepWith=r})(qm)),qm}var BS;function mR(){return BS||(BS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=hR();function n(r){return t.cloneDeepWith(r)}e.cloneDeep=n})(Im)),Im}var Hm={},Ym={},US;function Gj(){return US||(US=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=/^(?:0|[1-9]\d*)$/;function n(r,o=Number.MAX_SAFE_INTEGER){switch(typeof r){case"number":return Number.isInteger(r)&&r>=0&&r<o;case"symbol":return!1;case"string":return t.test(r)}}e.isIndex=n})(Ym)),Ym}var Km={},IS;function gR(){return IS||(IS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Hj();function n(r){return r!==null&&typeof r=="object"&&t.getTag(r)==="[object Arguments]"}e.isArguments=n})(Km)),Km}var qS;function vR(){return qS||(qS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=zj(),n=Gj(),r=gR(),o=x0();function l(u,f){let d;if(Array.isArray(f)?d=f:typeof f=="string"&&t.isDeepKey(f)&&u?.[f]==null?d=o.toPath(f):d=[f],d.length===0)return!1;let p=u;for(let h=0;h<d.length;h++){const g=d[h];if((p==null||!Object.hasOwn(p,g))&&!((Array.isArray(p)||r.isArguments(p))&&n.isIndex(g)&&g<p.length))return!1;p=p[g]}return!0}e.has=l})(Hm)),Hm}var HS;function yR(){return HS||(HS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=O0(),n=b0(),r=mR(),o=w0(),l=vR();function u(f,d){switch(typeof f){case"object":{Object.is(f?.valueOf(),-0)&&(f="-0");break}case"number":{f=n.toKey(f);break}}return d=r.cloneDeep(d),function(p){const h=o.get(p,f);return h===void 0?l.has(p,f):d===void 0?h===void 0:t.isMatch(h,d)}}e.matchesProperty=u})(Um)),Um}var YS;function bR(){return YS||(YS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Bj(),n=sR(),r=pR(),o=yR();function l(u){if(u==null)return t.identity;switch(typeof u){case"function":return u;case"object":return Array.isArray(u)&&u.length===2?o.matchesProperty(u[0],u[1]):r.matches(u);case"string":case"symbol":case"number":return n.property(u)}}e.iteratee=l})(jm)),jm}var KS;function xR(){return KS||(KS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=aR(),n=Bj(),r=lR(),o=bR();function l(u,f=n.identity){return r.isArrayLikeObject(u)?t.uniqBy(Array.from(u),o.iteratee(f)):[]}e.uniqBy=l})(bm)),bm}var Gm,GS;function wR(){return GS||(GS=1,Gm=xR().uniqBy),Gm}var SR=wR();const XS=ti(SR);function ER(e,t,n){return t===!0?XS(e,n):typeof t=="function"?XS(e,t):e}var Xm={exports:{}},Vm={},Fm={exports:{}},Wm={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var VS;function AR(){if(VS)return Wm;VS=1;var e=Xf();function t(g,y){return g===y&&(g!==0||1/g===1/y)||g!==g&&y!==y}var n=typeof Object.is=="function"?Object.is:t,r=e.useState,o=e.useEffect,l=e.useLayoutEffect,u=e.useDebugValue;function f(g,y){var x=y(),A=r({inst:{value:x,getSnapshot:y}}),S=A[0].inst,E=A[1];return l(function(){S.value=x,S.getSnapshot=y,d(S)&&E({inst:S})},[g,x,y]),o(function(){return d(S)&&E({inst:S}),g(function(){d(S)&&E({inst:S})})},[g]),u(x),x}function d(g){var y=g.getSnapshot;g=g.value;try{var x=y();return!n(g,x)}catch{return!0}}function p(g,y){return y()}var h=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?p:f;return Wm.useSyncExternalStore=e.useSyncExternalStore!==void 0?e.useSyncExternalStore:h,Wm}var FS;function OR(){return FS||(FS=1,Fm.exports=AR()),Fm.exports}/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var WS;function jR(){if(WS)return Vm;WS=1;var e=Xf(),t=OR();function n(p,h){return p===h&&(p!==0||1/p===1/h)||p!==p&&h!==h}var r=typeof Object.is=="function"?Object.is:n,o=t.useSyncExternalStore,l=e.useRef,u=e.useEffect,f=e.useMemo,d=e.useDebugValue;return Vm.useSyncExternalStoreWithSelector=function(p,h,g,y,x){var A=l(null);if(A.current===null){var S={hasValue:!1,value:null};A.current=S}else S=A.current;A=f(function(){function T(R){if(!k){if(k=!0,M=R,R=y(R),x!==void 0&&S.hasValue){var N=S.value;if(x(N,R))return P=N}return P=R}if(N=P,r(M,R))return N;var H=y(R);return x!==void 0&&x(N,H)?(M=R,N):(M=R,P=H)}var k=!1,M,P,_=g===void 0?null:g;return[function(){return T(h())},_===null?void 0:function(){return T(_())}]},[h,g,y,x]);var E=o(p,A[0],A[1]);return u(function(){S.hasValue=!0,S.value=E},[E]),d(E),E},Vm}var ZS;function TR(){return ZS||(ZS=1,Xm.exports=jR()),Xm.exports}var CR=TR(),j0=b.createContext(null),kR=e=>e,Pt=()=>{var e=b.useContext(j0);return e?e.store.dispatch:kR},ef=()=>{},MR=()=>ef,_R=(e,t)=>e===t;function ye(e){var t=b.useContext(j0);return CR.useSyncExternalStoreWithSelector(t?t.subscription.addNestedSub:MR,t?t.store.getState:ef,t?t.store.getState:ef,t?e:ef,_R)}function PR(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function DR(e,t=`expected an object, instead received ${typeof e}`){if(typeof e!="object")throw new TypeError(t)}function zR(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){const n=e.map(r=>typeof r=="function"?`function ${r.name||"unnamed"}()`:typeof r).join(", ");throw new TypeError(`${t}[${n}]`)}}var QS=e=>Array.isArray(e)?e:[e];function RR(e){const t=Array.isArray(e[0])?e[0]:e;return zR(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function NR(e,t){const n=[],{length:r}=e;for(let o=0;o<r;o++)n.push(e[o].apply(null,t));return n}var $R=class{constructor(e){this.value=e}deref(){return this.value}},LR=typeof WeakRef<"u"?WeakRef:$R,BR=0,JS=1;function Oc(){return{s:BR,v:void 0,o:null,p:null}}function Xj(e,t={}){let n=Oc();const{resultEqualityCheck:r}=t;let o,l=0;function u(){let f=n;const{length:d}=arguments;for(let g=0,y=d;g<y;g++){const x=arguments[g];if(typeof x=="function"||typeof x=="object"&&x!==null){let A=f.o;A===null&&(f.o=A=new WeakMap);const S=A.get(x);S===void 0?(f=Oc(),A.set(x,f)):f=S}else{let A=f.p;A===null&&(f.p=A=new Map);const S=A.get(x);S===void 0?(f=Oc(),A.set(x,f)):f=S}}const p=f;let h;if(f.s===JS)h=f.v;else if(h=e.apply(null,arguments),l++,r){const g=o?.deref?.()??o;g!=null&&r(g,h)&&(h=g,l!==0&&l--),o=typeof h=="object"&&h!==null||typeof h=="function"?new LR(h):h}return p.s=JS,p.v=h,h}return u.clearCache=()=>{n=Oc(),u.resetResultsCount()},u.resultsCount=()=>l,u.resetResultsCount=()=>{l=0},u}function UR(e,...t){const n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,r=(...o)=>{let l=0,u=0,f,d={},p=o.pop();typeof p=="object"&&(d=p,p=o.pop()),PR(p,`createSelector expects an output function after the inputs, but received: [${typeof p}]`);const h={...n,...d},{memoize:g,memoizeOptions:y=[],argsMemoize:x=Xj,argsMemoizeOptions:A=[]}=h,S=QS(y),E=QS(A),T=RR(o),k=g(function(){return l++,p.apply(null,arguments)},...S),M=x(function(){u++;const _=NR(T,arguments);return f=k.apply(null,_),f},...E);return Object.assign(M,{resultFunc:p,memoizedResultFunc:k,dependencies:T,dependencyRecomputations:()=>u,resetDependencyRecomputations:()=>{u=0},lastResult:()=>f,recomputations:()=>l,resetRecomputations:()=>{l=0},memoize:g,argsMemoize:x})};return Object.assign(r,{withTypes:()=>r}),r}var Y=UR(Xj),IR=Object.assign((e,t=Y)=>{DR(e,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`);const n=Object.keys(e),r=n.map(l=>e[l]);return t(r,(...l)=>l.reduce((u,f,d)=>(u[n[d]]=f,u),{}))},{withTypes:()=>IR}),Zm={},Qm={},Jm={},e2;function qR(){return e2||(e2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(r){return typeof r=="symbol"?1:r===null?2:r===void 0?3:r!==r?4:0}const n=(r,o,l)=>{if(r!==o){const u=t(r),f=t(o);if(u===f&&u===0){if(r<o)return l==="desc"?1:-1;if(r>o)return l==="desc"?-1:1}return l==="desc"?f-u:u-f}return 0};e.compareValues=n})(Jm)),Jm}var eg={},tg={},t2;function Vj(){return t2||(t2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="symbol"||n instanceof Symbol}e.isSymbol=t})(tg)),tg}var n2;function HR(){return n2||(n2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Vj(),n=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,r=/^\w*$/;function o(l,u){return Array.isArray(l)?!1:typeof l=="number"||typeof l=="boolean"||l==null||t.isSymbol(l)?!0:typeof l=="string"&&(r.test(l)||!n.test(l))||u!=null&&Object.hasOwn(u,l)}e.isKey=o})(eg)),eg}var r2;function YR(){return r2||(r2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=qR(),n=HR(),r=x0();function o(l,u,f,d){if(l==null)return[];f=d?void 0:f,Array.isArray(l)||(l=Object.values(l)),Array.isArray(u)||(u=u==null?[null]:[u]),u.length===0&&(u=[null]),Array.isArray(f)||(f=f==null?[]:[f]),f=f.map(x=>String(x));const p=(x,A)=>{let S=x;for(let E=0;E<A.length&&S!=null;++E)S=S[A[E]];return S},h=(x,A)=>A==null||x==null?A:typeof x=="object"&&"key"in x?Object.hasOwn(A,x.key)?A[x.key]:p(A,x.path):typeof x=="function"?x(A):Array.isArray(x)?p(A,x):typeof A=="object"?A[x]:A,g=u.map(x=>(Array.isArray(x)&&x.length===1&&(x=x[0]),x==null||typeof x=="function"||Array.isArray(x)||n.isKey(x)?x:{key:x,path:r.toPath(x)}));return l.map(x=>({original:x,criteria:g.map(A=>h(A,x))})).slice().sort((x,A)=>{for(let S=0;S<g.length;S++){const E=t.compareValues(x.criteria[S],A.criteria[S],f[S]);if(E!==0)return E}return 0}).map(x=>x.original)}e.orderBy=o})(Qm)),Qm}var ng={},a2;function KR(){return a2||(a2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,r=1){const o=[],l=Math.floor(r),u=(f,d)=>{for(let p=0;p<f.length;p++){const h=f[p];Array.isArray(h)&&d<l?u(h,d+1):o.push(h)}};return u(n,0),o}e.flatten=t})(ng)),ng}var rg={},i2;function Fj(){return i2||(i2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Gj(),n=A0(),r=Uj(),o=qj();function l(u,f,d){return r.isObject(d)&&(typeof f=="number"&&n.isArrayLike(d)&&t.isIndex(f)&&f<d.length||typeof f=="string"&&f in d)?o.eq(d[f],u):!1}e.isIterateeCall=l})(rg)),rg}var o2;function GR(){return o2||(o2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=YR(),n=KR(),r=Fj();function o(l,...u){const f=u.length;return f>1&&r.isIterateeCall(l,u[0],u[1])?u=[]:f>2&&r.isIterateeCall(u[0],u[1],u[2])&&(u=[u[0]]),t.orderBy(l,n.flatten(u),["asc"])}e.sortBy=o})(Zm)),Zm}var ag,l2;function XR(){return l2||(l2=1,ag=GR().sortBy),ag}var VR=XR();const rd=ti(VR);var Wj=e=>e.legend.settings,FR=e=>e.legend.size,WR=e=>e.legend.payload;Y([WR,Wj],(e,t)=>{var{itemSorter:n}=t,r=e.flat(1);return n?rd(r,n):r});var jc=1;function ZR(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],[t,n]=b.useState({height:0,left:0,top:0,width:0}),r=b.useCallback(o=>{if(o!=null){var l=o.getBoundingClientRect(),u={height:l.height,left:l.left,top:l.top,width:l.width};(Math.abs(u.height-t.height)>jc||Math.abs(u.left-t.left)>jc||Math.abs(u.top-t.top)>jc||Math.abs(u.width-t.width)>jc)&&n({height:u.height,left:u.left,top:u.top,width:u.width})}},[t.width,t.height,t.top,t.left,...e]);return[t,r]}function Vt(e){return`Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var QR=typeof Symbol=="function"&&Symbol.observable||"@@observable",s2=QR,ig=()=>Math.random().toString(36).substring(7).split("").join("."),JR={INIT:`@@redux/INIT${ig()}`,REPLACE:`@@redux/REPLACE${ig()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${ig()}`},ff=JR;function T0(e){if(typeof e!="object"||e===null)return!1;let t=e;for(;Object.getPrototypeOf(t)!==null;)t=Object.getPrototypeOf(t);return Object.getPrototypeOf(e)===t||Object.getPrototypeOf(e)===null}function Zj(e,t,n){if(typeof e!="function")throw new Error(Vt(2));if(typeof t=="function"&&typeof n=="function"||typeof n=="function"&&typeof arguments[3]=="function")throw new Error(Vt(0));if(typeof t=="function"&&typeof n>"u"&&(n=t,t=void 0),typeof n<"u"){if(typeof n!="function")throw new Error(Vt(1));return n(Zj)(e,t)}let r=e,o=t,l=new Map,u=l,f=0,d=!1;function p(){u===l&&(u=new Map,l.forEach((E,T)=>{u.set(T,E)}))}function h(){if(d)throw new Error(Vt(3));return o}function g(E){if(typeof E!="function")throw new Error(Vt(4));if(d)throw new Error(Vt(5));let T=!0;p();const k=f++;return u.set(k,E),function(){if(T){if(d)throw new Error(Vt(6));T=!1,p(),u.delete(k),l=null}}}function y(E){if(!T0(E))throw new Error(Vt(7));if(typeof E.type>"u")throw new Error(Vt(8));if(typeof E.type!="string")throw new Error(Vt(17));if(d)throw new Error(Vt(9));try{d=!0,o=r(o,E)}finally{d=!1}return(l=u).forEach(k=>{k()}),E}function x(E){if(typeof E!="function")throw new Error(Vt(10));r=E,y({type:ff.REPLACE})}function A(){const E=g;return{subscribe(T){if(typeof T!="object"||T===null)throw new Error(Vt(11));function k(){const P=T;P.next&&P.next(h())}return k(),{unsubscribe:E(k)}},[s2](){return this}}}return y({type:ff.INIT}),{dispatch:y,subscribe:g,getState:h,replaceReducer:x,[s2]:A}}function eN(e){Object.keys(e).forEach(t=>{const n=e[t];if(typeof n(void 0,{type:ff.INIT})>"u")throw new Error(Vt(12));if(typeof n(void 0,{type:ff.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(Vt(13))})}function Qj(e){const t=Object.keys(e),n={};for(let l=0;l<t.length;l++){const u=t[l];typeof e[u]=="function"&&(n[u]=e[u])}const r=Object.keys(n);let o;try{eN(n)}catch(l){o=l}return function(u={},f){if(o)throw o;let d=!1;const p={};for(let h=0;h<r.length;h++){const g=r[h],y=n[g],x=u[g],A=y(x,f);if(typeof A>"u")throw f&&f.type,new Error(Vt(14));p[g]=A,d=d||A!==x}return d=d||r.length!==Object.keys(u).length,d?p:u}}function df(...e){return e.length===0?t=>t:e.length===1?e[0]:e.reduce((t,n)=>(...r)=>t(n(...r)))}function tN(...e){return t=>(n,r)=>{const o=t(n,r);let l=()=>{throw new Error(Vt(15))};const u={getState:o.getState,dispatch:(d,...p)=>l(d,...p)},f=e.map(d=>d(u));return l=df(...f)(o.dispatch),{...o,dispatch:l}}}function Jj(e){return T0(e)&&"type"in e&&typeof e.type=="string"}var eT=Symbol.for("immer-nothing"),u2=Symbol.for("immer-draftable"),$n=Symbol.for("immer-state");function pr(e,...t){throw new Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)}var Xo=Object.getPrototypeOf;function Ri(e){return!!e&&!!e[$n]}function ca(e){return e?tT(e)||Array.isArray(e)||!!e[u2]||!!e.constructor?.[u2]||qs(e)||id(e):!1}var nN=Object.prototype.constructor.toString();function tT(e){if(!e||typeof e!="object")return!1;const t=Xo(e);if(t===null)return!0;const n=Object.hasOwnProperty.call(t,"constructor")&&t.constructor;return n===Object?!0:typeof n=="function"&&Function.toString.call(n)===nN}function pf(e,t){ad(e)===0?Reflect.ownKeys(e).forEach(n=>{t(n,e[n],e)}):e.forEach((n,r)=>t(r,n,e))}function ad(e){const t=e[$n];return t?t.type_:Array.isArray(e)?1:qs(e)?2:id(e)?3:0}function lv(e,t){return ad(e)===2?e.has(t):Object.prototype.hasOwnProperty.call(e,t)}function nT(e,t,n){const r=ad(e);r===2?e.set(t,n):r===3?e.add(n):e[t]=n}function rN(e,t){return e===t?e!==0||1/e===1/t:e!==e&&t!==t}function qs(e){return e instanceof Map}function id(e){return e instanceof Set}function ji(e){return e.copy_||e.base_}function sv(e,t){if(qs(e))return new Map(e);if(id(e))return new Set(e);if(Array.isArray(e))return Array.prototype.slice.call(e);const n=tT(e);if(t===!0||t==="class_only"&&!n){const r=Object.getOwnPropertyDescriptors(e);delete r[$n];let o=Reflect.ownKeys(r);for(let l=0;l<o.length;l++){const u=o[l],f=r[u];f.writable===!1&&(f.writable=!0,f.configurable=!0),(f.get||f.set)&&(r[u]={configurable:!0,writable:!0,enumerable:f.enumerable,value:e[u]})}return Object.create(Xo(e),r)}else{const r=Xo(e);if(r!==null&&n)return{...e};const o=Object.create(r);return Object.assign(o,e)}}function C0(e,t=!1){return od(e)||Ri(e)||!ca(e)||(ad(e)>1&&Object.defineProperties(e,{set:{value:Tc},add:{value:Tc},clear:{value:Tc},delete:{value:Tc}}),Object.freeze(e),t&&Object.values(e).forEach(n=>C0(n,!0))),e}function Tc(){pr(2)}function od(e){return Object.isFrozen(e)}var aN={};function Ni(e){const t=aN[e];return t||pr(0,e),t}var Cs;function rT(){return Cs}function iN(e,t){return{drafts_:[],parent_:e,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0}}function c2(e,t){t&&(Ni("Patches"),e.patches_=[],e.inversePatches_=[],e.patchListener_=t)}function uv(e){cv(e),e.drafts_.forEach(oN),e.drafts_=null}function cv(e){e===Cs&&(Cs=e.parent_)}function f2(e){return Cs=iN(Cs,e)}function oN(e){const t=e[$n];t.type_===0||t.type_===1?t.revoke_():t.revoked_=!0}function d2(e,t){t.unfinalizedDrafts_=t.drafts_.length;const n=t.drafts_[0];return e!==void 0&&e!==n?(n[$n].modified_&&(uv(t),pr(4)),ca(e)&&(e=hf(t,e),t.parent_||mf(t,e)),t.patches_&&Ni("Patches").generateReplacementPatches_(n[$n].base_,e,t.patches_,t.inversePatches_)):e=hf(t,n,[]),uv(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),e!==eT?e:void 0}function hf(e,t,n){if(od(t))return t;const r=t[$n];if(!r)return pf(t,(o,l)=>p2(e,r,t,o,l,n)),t;if(r.scope_!==e)return t;if(!r.modified_)return mf(e,r.base_,!0),r.base_;if(!r.finalized_){r.finalized_=!0,r.scope_.unfinalizedDrafts_--;const o=r.copy_;let l=o,u=!1;r.type_===3&&(l=new Set(o),o.clear(),u=!0),pf(l,(f,d)=>p2(e,r,o,f,d,n,u)),mf(e,o,!1),n&&e.patches_&&Ni("Patches").generatePatches_(r,n,e.patches_,e.inversePatches_)}return r.copy_}function p2(e,t,n,r,o,l,u){if(Ri(o)){const f=l&&t&&t.type_!==3&&!lv(t.assigned_,r)?l.concat(r):void 0,d=hf(e,o,f);if(nT(n,r,d),Ri(d))e.canAutoFreeze_=!1;else return}else u&&n.add(o);if(ca(o)&&!od(o)){if(!e.immer_.autoFreeze_&&e.unfinalizedDrafts_<1)return;hf(e,o),(!t||!t.scope_.parent_)&&typeof r!="symbol"&&(qs(n)?n.has(r):Object.prototype.propertyIsEnumerable.call(n,r))&&mf(e,o)}}function mf(e,t,n=!1){!e.parent_&&e.immer_.autoFreeze_&&e.canAutoFreeze_&&C0(t,n)}function lN(e,t){const n=Array.isArray(e),r={type_:n?1:0,scope_:t?t.scope_:rT(),modified_:!1,finalized_:!1,assigned_:{},parent_:t,base_:e,draft_:null,copy_:null,revoke_:null,isManual_:!1};let o=r,l=k0;n&&(o=[r],l=ks);const{revoke:u,proxy:f}=Proxy.revocable(o,l);return r.draft_=f,r.revoke_=u,f}var k0={get(e,t){if(t===$n)return e;const n=ji(e);if(!lv(n,t))return sN(e,n,t);const r=n[t];return e.finalized_||!ca(r)?r:r===og(e.base_,t)?(lg(e),e.copy_[t]=dv(r,e)):r},has(e,t){return t in ji(e)},ownKeys(e){return Reflect.ownKeys(ji(e))},set(e,t,n){const r=aT(ji(e),t);if(r?.set)return r.set.call(e.draft_,n),!0;if(!e.modified_){const o=og(ji(e),t),l=o?.[$n];if(l&&l.base_===n)return e.copy_[t]=n,e.assigned_[t]=!1,!0;if(rN(n,o)&&(n!==void 0||lv(e.base_,t)))return!0;lg(e),fv(e)}return e.copy_[t]===n&&(n!==void 0||t in e.copy_)||Number.isNaN(n)&&Number.isNaN(e.copy_[t])||(e.copy_[t]=n,e.assigned_[t]=!0),!0},deleteProperty(e,t){return og(e.base_,t)!==void 0||t in e.base_?(e.assigned_[t]=!1,lg(e),fv(e)):delete e.assigned_[t],e.copy_&&delete e.copy_[t],!0},getOwnPropertyDescriptor(e,t){const n=ji(e),r=Reflect.getOwnPropertyDescriptor(n,t);return r&&{writable:!0,configurable:e.type_!==1||t!=="length",enumerable:r.enumerable,value:n[t]}},defineProperty(){pr(11)},getPrototypeOf(e){return Xo(e.base_)},setPrototypeOf(){pr(12)}},ks={};pf(k0,(e,t)=>{ks[e]=function(){return arguments[0]=arguments[0][0],t.apply(this,arguments)}});ks.deleteProperty=function(e,t){return ks.set.call(this,e,t,void 0)};ks.set=function(e,t,n){return k0.set.call(this,e[0],t,n,e[0])};function og(e,t){const n=e[$n];return(n?ji(n):e)[t]}function sN(e,t,n){const r=aT(t,n);return r?"value"in r?r.value:r.get?.call(e.draft_):void 0}function aT(e,t){if(!(t in e))return;let n=Xo(e);for(;n;){const r=Object.getOwnPropertyDescriptor(n,t);if(r)return r;n=Xo(n)}}function fv(e){e.modified_||(e.modified_=!0,e.parent_&&fv(e.parent_))}function lg(e){e.copy_||(e.copy_=sv(e.base_,e.scope_.immer_.useStrictShallowCopy_))}var uN=class{constructor(e){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.produce=(t,n,r)=>{if(typeof t=="function"&&typeof n!="function"){const l=n;n=t;const u=this;return function(d=l,...p){return u.produce(d,h=>n.call(this,h,...p))}}typeof n!="function"&&pr(6),r!==void 0&&typeof r!="function"&&pr(7);let o;if(ca(t)){const l=f2(this),u=dv(t,void 0);let f=!0;try{o=n(u),f=!1}finally{f?uv(l):cv(l)}return c2(l,r),d2(o,l)}else if(!t||typeof t!="object"){if(o=n(t),o===void 0&&(o=t),o===eT&&(o=void 0),this.autoFreeze_&&C0(o,!0),r){const l=[],u=[];Ni("Patches").generateReplacementPatches_(t,o,l,u),r(l,u)}return o}else pr(1,t)},this.produceWithPatches=(t,n)=>{if(typeof t=="function")return(u,...f)=>this.produceWithPatches(u,d=>t(d,...f));let r,o;return[this.produce(t,n,(u,f)=>{r=u,o=f}),r,o]},typeof e?.autoFreeze=="boolean"&&this.setAutoFreeze(e.autoFreeze),typeof e?.useStrictShallowCopy=="boolean"&&this.setUseStrictShallowCopy(e.useStrictShallowCopy)}createDraft(e){ca(e)||pr(8),Ri(e)&&(e=oa(e));const t=f2(this),n=dv(e,void 0);return n[$n].isManual_=!0,cv(t),n}finishDraft(e,t){const n=e&&e[$n];(!n||!n.isManual_)&&pr(9);const{scope_:r}=n;return c2(r,t),d2(void 0,r)}setAutoFreeze(e){this.autoFreeze_=e}setUseStrictShallowCopy(e){this.useStrictShallowCopy_=e}applyPatches(e,t){let n;for(n=t.length-1;n>=0;n--){const o=t[n];if(o.path.length===0&&o.op==="replace"){e=o.value;break}}n>-1&&(t=t.slice(n+1));const r=Ni("Patches").applyPatches_;return Ri(e)?r(e,t):this.produce(e,o=>r(o,t))}};function dv(e,t){const n=qs(e)?Ni("MapSet").proxyMap_(e,t):id(e)?Ni("MapSet").proxySet_(e,t):lN(e,t);return(t?t.scope_:rT()).drafts_.push(n),n}function oa(e){return Ri(e)||pr(10,e),iT(e)}function iT(e){if(!ca(e)||od(e))return e;const t=e[$n];let n;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,n=sv(e,t.scope_.immer_.useStrictShallowCopy_)}else n=sv(e,!0);return pf(n,(r,o)=>{nT(n,r,iT(o))}),t&&(t.finalized_=!1),n}var cN=new uN,oT=cN.produce;function lT(e){return({dispatch:n,getState:r})=>o=>l=>typeof l=="function"?l(n,r,e):o(l)}var fN=lT(),dN=lT,pN=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?df:df.apply(null,arguments)};function rr(e,t){function n(...r){if(t){let o=t(...r);if(!o)throw new Error(Nn(0));return{type:e,payload:o.payload,..."meta"in o&&{meta:o.meta},..."error"in o&&{error:o.error}}}return{type:e,payload:r[0]}}return n.toString=()=>`${e}`,n.type=e,n.match=r=>Jj(r)&&r.type===e,n}var sT=class ws extends Array{constructor(...t){super(...t),Object.setPrototypeOf(this,ws.prototype)}static get[Symbol.species](){return ws}concat(...t){return super.concat.apply(this,t)}prepend(...t){return t.length===1&&Array.isArray(t[0])?new ws(...t[0].concat(this)):new ws(...t.concat(this))}};function h2(e){return ca(e)?oT(e,()=>{}):e}function Cc(e,t,n){return e.has(t)?e.get(t):e.set(t,n(t)).get(t)}function hN(e){return typeof e=="boolean"}var mN=()=>function(t){const{thunk:n=!0,immutableCheck:r=!0,serializableCheck:o=!0,actionCreatorCheck:l=!0}=t??{};let u=new sT;return n&&(hN(n)?u.push(fN):u.push(dN(n.extraArgument))),u},uT="RTK_autoBatch",ln=()=>e=>({payload:e,meta:{[uT]:!0}}),m2=e=>t=>{setTimeout(t,e)},cT=(e={type:"raf"})=>t=>(...n)=>{const r=t(...n);let o=!0,l=!1,u=!1;const f=new Set,d=e.type==="tick"?queueMicrotask:e.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:m2(10):e.type==="callback"?e.queueNotification:m2(e.timeout),p=()=>{u=!1,l&&(l=!1,f.forEach(h=>h()))};return Object.assign({},r,{subscribe(h){const g=()=>o&&h(),y=r.subscribe(g);return f.add(h),()=>{y(),f.delete(h)}},dispatch(h){try{return o=!h?.meta?.[uT],l=!o,l&&(u||(u=!0,d(p))),r.dispatch(h)}finally{o=!0}}})},gN=e=>function(n){const{autoBatch:r=!0}=n??{};let o=new sT(e);return r&&o.push(cT(typeof r=="object"?r:void 0)),o};function vN(e){const t=mN(),{reducer:n=void 0,middleware:r,devTools:o=!0,preloadedState:l=void 0,enhancers:u=void 0}=e||{};let f;if(typeof n=="function")f=n;else if(T0(n))f=Qj(n);else throw new Error(Nn(1));let d;typeof r=="function"?d=r(t):d=t();let p=df;o&&(p=pN({trace:!1,...typeof o=="object"&&o}));const h=tN(...d),g=gN(h);let y=typeof u=="function"?u(g):g();const x=p(...y);return Zj(f,l,x)}function fT(e){const t={},n=[];let r;const o={addCase(l,u){const f=typeof l=="string"?l:l.type;if(!f)throw new Error(Nn(28));if(f in t)throw new Error(Nn(29));return t[f]=u,o},addAsyncThunk(l,u){return u.pending&&(t[l.pending.type]=u.pending),u.rejected&&(t[l.rejected.type]=u.rejected),u.fulfilled&&(t[l.fulfilled.type]=u.fulfilled),u.settled&&n.push({matcher:l.settled,reducer:u.settled}),o},addMatcher(l,u){return n.push({matcher:l,reducer:u}),o},addDefaultCase(l){return r=l,o}};return e(o),[t,n,r]}function yN(e){return typeof e=="function"}function bN(e,t){let[n,r,o]=fT(t),l;if(yN(e))l=()=>h2(e());else{const f=h2(e);l=()=>f}function u(f=l(),d){let p=[n[d.type],...r.filter(({matcher:h})=>h(d)).map(({reducer:h})=>h)];return p.filter(h=>!!h).length===0&&(p=[o]),p.reduce((h,g)=>{if(g)if(Ri(h)){const x=g(h,d);return x===void 0?h:x}else{if(ca(h))return oT(h,y=>g(y,d));{const y=g(h,d);if(y===void 0){if(h===null)return h;throw Error("A case reducer on a non-draftable value must not return undefined")}return y}}return h},f)}return u.getInitialState=l,u}var xN="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",wN=(e=21)=>{let t="",n=e;for(;n--;)t+=xN[Math.random()*64|0];return t},SN=Symbol.for("rtk-slice-createasyncthunk");function EN(e,t){return`${e}/${t}`}function AN({creators:e}={}){const t=e?.asyncThunk?.[SN];return function(r){const{name:o,reducerPath:l=o}=r;if(!o)throw new Error(Nn(11));const u=(typeof r.reducers=="function"?r.reducers(jN()):r.reducers)||{},f=Object.keys(u),d={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},p={addCase(M,P){const _=typeof M=="string"?M:M.type;if(!_)throw new Error(Nn(12));if(_ in d.sliceCaseReducersByType)throw new Error(Nn(13));return d.sliceCaseReducersByType[_]=P,p},addMatcher(M,P){return d.sliceMatchers.push({matcher:M,reducer:P}),p},exposeAction(M,P){return d.actionCreators[M]=P,p},exposeCaseReducer(M,P){return d.sliceCaseReducersByName[M]=P,p}};f.forEach(M=>{const P=u[M],_={reducerName:M,type:EN(o,M),createNotation:typeof r.reducers=="function"};CN(P)?MN(_,P,p,t):TN(_,P,p)});function h(){const[M={},P=[],_=void 0]=typeof r.extraReducers=="function"?fT(r.extraReducers):[r.extraReducers],R={...M,...d.sliceCaseReducersByType};return bN(r.initialState,N=>{for(let H in R)N.addCase(H,R[H]);for(let H of d.sliceMatchers)N.addMatcher(H.matcher,H.reducer);for(let H of P)N.addMatcher(H.matcher,H.reducer);_&&N.addDefaultCase(_)})}const g=M=>M,y=new Map,x=new WeakMap;let A;function S(M,P){return A||(A=h()),A(M,P)}function E(){return A||(A=h()),A.getInitialState()}function T(M,P=!1){function _(N){let H=N[M];return typeof H>"u"&&P&&(H=Cc(x,_,E)),H}function R(N=g){const H=Cc(y,P,()=>new WeakMap);return Cc(H,N,()=>{const te={};for(const[re,K]of Object.entries(r.selectors??{}))te[re]=ON(K,N,()=>Cc(x,N,E),P);return te})}return{reducerPath:M,getSelectors:R,get selectors(){return R(_)},selectSlice:_}}const k={name:o,reducer:S,actions:d.actionCreators,caseReducers:d.sliceCaseReducersByName,getInitialState:E,...T(l),injectInto(M,{reducerPath:P,..._}={}){const R=P??l;return M.inject({reducerPath:R,reducer:S},_),{...k,...T(R,!0)}}};return k}}function ON(e,t,n,r){function o(l,...u){let f=t(l);return typeof f>"u"&&r&&(f=n()),e(f,...u)}return o.unwrapped=e,o}var Ln=AN();function jN(){function e(t,n){return{_reducerDefinitionType:"asyncThunk",payloadCreator:t,...n}}return e.withTypes=()=>e,{reducer(t){return Object.assign({[t.name](...n){return t(...n)}}[t.name],{_reducerDefinitionType:"reducer"})},preparedReducer(t,n){return{_reducerDefinitionType:"reducerWithPrepare",prepare:t,reducer:n}},asyncThunk:e}}function TN({type:e,reducerName:t,createNotation:n},r,o){let l,u;if("reducer"in r){if(n&&!kN(r))throw new Error(Nn(17));l=r.reducer,u=r.prepare}else l=r;o.addCase(e,l).exposeCaseReducer(t,l).exposeAction(t,u?rr(e,u):rr(e))}function CN(e){return e._reducerDefinitionType==="asyncThunk"}function kN(e){return e._reducerDefinitionType==="reducerWithPrepare"}function MN({type:e,reducerName:t},n,r,o){if(!o)throw new Error(Nn(18));const{payloadCreator:l,fulfilled:u,pending:f,rejected:d,settled:p,options:h}=n,g=o(e,l,h);r.exposeAction(t,g),u&&r.addCase(g.fulfilled,u),f&&r.addCase(g.pending,f),d&&r.addCase(g.rejected,d),p&&r.addMatcher(g.settled,p),r.exposeCaseReducer(t,{fulfilled:u||kc,pending:f||kc,rejected:d||kc,settled:p||kc})}function kc(){}var _N="task",dT="listener",pT="completed",M0="cancelled",PN=`task-${M0}`,DN=`task-${pT}`,pv=`${dT}-${M0}`,zN=`${dT}-${pT}`,ld=class{constructor(e){yn(this,"name","TaskAbortError");yn(this,"message");this.code=e,this.message=`${_N} ${M0} (reason: ${e})`}},_0=(e,t)=>{if(typeof e!="function")throw new TypeError(Nn(32))},gf=()=>{},hT=(e,t=gf)=>(e.catch(t),e),mT=(e,t)=>(e.addEventListener("abort",t,{once:!0}),()=>e.removeEventListener("abort",t)),_i=(e,t)=>{const n=e.signal;n.aborted||("reason"in n||Object.defineProperty(n,"reason",{enumerable:!0,value:t,configurable:!0,writable:!0}),e.abort(t))},Pi=e=>{if(e.aborted){const{reason:t}=e;throw new ld(t)}};function gT(e,t){let n=gf;return new Promise((r,o)=>{const l=()=>o(new ld(e.reason));if(e.aborted){l();return}n=mT(e,l),t.finally(()=>n()).then(r,o)}).finally(()=>{n=gf})}var RN=async(e,t)=>{try{return await Promise.resolve(),{status:"ok",value:await e()}}catch(n){return{status:n instanceof ld?"cancelled":"rejected",error:n}}finally{t?.()}},vf=e=>t=>hT(gT(e,t).then(n=>(Pi(e),n))),vT=e=>{const t=vf(e);return n=>t(new Promise(r=>setTimeout(r,n)))},{assign:Io}=Object,g2={},P0="listenerMiddleware",NN=(e,t)=>{const n=r=>mT(e,()=>_i(r,e.reason));return(r,o)=>{_0(r);const l=new AbortController;n(l);const u=RN(async()=>{Pi(e),Pi(l.signal);const f=await r({pause:vf(l.signal),delay:vT(l.signal),signal:l.signal});return Pi(l.signal),f},()=>_i(l,DN));return o?.autoJoin&&t.push(u.catch(gf)),{result:vf(e)(u),cancel(){_i(l,PN)}}}},$N=(e,t)=>{const n=async(r,o)=>{Pi(t);let l=()=>{};const f=[new Promise((d,p)=>{let h=e({predicate:r,effect:(g,y)=>{y.unsubscribe(),d([g,y.getState(),y.getOriginalState()])}});l=()=>{h(),p()}})];o!=null&&f.push(new Promise(d=>setTimeout(d,o,null)));try{const d=await gT(t,Promise.race(f));return Pi(t),d}finally{l()}};return(r,o)=>hT(n(r,o))},yT=e=>{let{type:t,actionCreator:n,matcher:r,predicate:o,effect:l}=e;if(t)o=rr(t).match;else if(n)t=n.type,o=n.match;else if(r)o=r;else if(!o)throw new Error(Nn(21));return _0(l),{predicate:o,type:t,effect:l}},bT=Io(e=>{const{type:t,predicate:n,effect:r}=yT(e);return{id:wN(),effect:r,type:t,predicate:n,pending:new Set,unsubscribe:()=>{throw new Error(Nn(22))}}},{withTypes:()=>bT}),v2=(e,t)=>{const{type:n,effect:r,predicate:o}=yT(t);return Array.from(e.values()).find(l=>(typeof n=="string"?l.type===n:l.predicate===o)&&l.effect===r)},hv=e=>{e.pending.forEach(t=>{_i(t,pv)})},LN=(e,t)=>()=>{for(const n of t.keys())hv(n);e.clear()},y2=(e,t,n)=>{try{e(t,n)}catch(r){setTimeout(()=>{throw r},0)}},xT=Io(rr(`${P0}/add`),{withTypes:()=>xT}),BN=rr(`${P0}/removeAll`),wT=Io(rr(`${P0}/remove`),{withTypes:()=>wT}),UN=(...e)=>{},Hs=(e={})=>{const t=new Map,n=new Map,r=x=>{const A=n.get(x)??0;n.set(x,A+1)},o=x=>{const A=n.get(x)??1;A===1?n.delete(x):n.set(x,A-1)},{extra:l,onError:u=UN}=e;_0(u);const f=x=>(x.unsubscribe=()=>t.delete(x.id),t.set(x.id,x),A=>{x.unsubscribe(),A?.cancelActive&&hv(x)}),d=x=>{const A=v2(t,x)??bT(x);return f(A)};Io(d,{withTypes:()=>d});const p=x=>{const A=v2(t,x);return A&&(A.unsubscribe(),x.cancelActive&&hv(A)),!!A};Io(p,{withTypes:()=>p});const h=async(x,A,S,E)=>{const T=new AbortController,k=$N(d,T.signal),M=[];try{x.pending.add(T),r(x),await Promise.resolve(x.effect(A,Io({},S,{getOriginalState:E,condition:(P,_)=>k(P,_).then(Boolean),take:k,delay:vT(T.signal),pause:vf(T.signal),extra:l,signal:T.signal,fork:NN(T.signal,M),unsubscribe:x.unsubscribe,subscribe:()=>{t.set(x.id,x)},cancelActiveListeners:()=>{x.pending.forEach((P,_,R)=>{P!==T&&(_i(P,pv),R.delete(P))})},cancel:()=>{_i(T,pv),x.pending.delete(T)},throwIfCancelled:()=>{Pi(T.signal)}})))}catch(P){P instanceof ld||y2(u,P,{raisedBy:"effect"})}finally{await Promise.all(M),_i(T,zN),o(x),x.pending.delete(T)}},g=LN(t,n);return{middleware:x=>A=>S=>{if(!Jj(S))return A(S);if(xT.match(S))return d(S.payload);if(BN.match(S)){g();return}if(wT.match(S))return p(S.payload);let E=x.getState();const T=()=>{if(E===g2)throw new Error(Nn(23));return E};let k;try{if(k=A(S),t.size>0){const M=x.getState(),P=Array.from(t.values());for(const _ of P){let R=!1;try{R=_.predicate(S,M,E)}catch(N){R=!1,y2(u,N,{raisedBy:"predicate"})}R&&h(_,S,x,T)}}}finally{E=g2}return k},startListening:d,stopListening:p,clearListeners:g}};function Nn(e){return`Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var IN={layoutType:"horizontal",width:0,height:0,margin:{top:5,right:5,bottom:5,left:5},scale:1},ST=Ln({name:"chartLayout",initialState:IN,reducers:{setLayout(e,t){e.layoutType=t.payload},setChartSize(e,t){e.width=t.payload.width,e.height=t.payload.height},setMargin(e,t){var n,r,o,l;e.margin.top=(n=t.payload.top)!==null&&n!==void 0?n:0,e.margin.right=(r=t.payload.right)!==null&&r!==void 0?r:0,e.margin.bottom=(o=t.payload.bottom)!==null&&o!==void 0?o:0,e.margin.left=(l=t.payload.left)!==null&&l!==void 0?l:0},setScale(e,t){e.scale=t.payload}}}),{setMargin:qN,setLayout:HN,setChartSize:YN,setScale:KN}=ST.actions,GN=ST.reducer;function b2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function x2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?b2(Object(n),!0).forEach(function(r){XN(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):b2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function XN(e,t,n){return(t=VN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function VN(e){var t=FN(e,"string");return typeof t=="symbol"?t:t+""}function FN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var yf=Math.PI/180,WN=e=>e*180/Math.PI,Wt=(e,t,n,r)=>({x:e+Math.cos(-yf*r)*n,y:t+Math.sin(-yf*r)*n}),ZN=function(t,n){var r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{top:0,right:0,bottom:0,left:0};return Math.min(Math.abs(t-(r.left||0)-(r.right||0)),Math.abs(n-(r.top||0)-(r.bottom||0)))/2},QN=(e,t)=>{var{x:n,y:r}=e,{x:o,y:l}=t;return Math.sqrt((n-o)**2+(r-l)**2)},JN=(e,t)=>{var{x:n,y:r}=e,{cx:o,cy:l}=t,u=QN({x:n,y:r},{x:o,y:l});if(u<=0)return{radius:u,angle:0};var f=(n-o)/u,d=Math.acos(f);return r>l&&(d=2*Math.PI-d),{radius:u,angle:WN(d),angleInRadian:d}},e5=e=>{var{startAngle:t,endAngle:n}=e,r=Math.floor(t/360),o=Math.floor(n/360),l=Math.min(r,o);return{startAngle:t-l*360,endAngle:n-l*360}},t5=(e,t)=>{var{startAngle:n,endAngle:r}=t,o=Math.floor(n/360),l=Math.floor(r/360),u=Math.min(o,l);return e+u*360},n5=(e,t)=>{var{x:n,y:r}=e,{radius:o,angle:l}=JN({x:n,y:r},t),{innerRadius:u,outerRadius:f}=t;if(o<u||o>f||o===0)return null;var{startAngle:d,endAngle:p}=e5(t),h=l,g;if(d<=p){for(;h>p;)h-=360;for(;h<d;)h+=360;g=h>=d&&h<=p}else{for(;h>d;)h-=360;for(;h<p;)h+=360;g=h>=p&&h<=d}return g?x2(x2({},t),{},{radius:o,angle:t5(h,t)}):null};function ET(e,t,n){return Array.isArray(e)&&e&&t+n!==0?e.slice(t,n+1):e}function w2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function er(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?w2(Object(n),!0).forEach(function(r){r5(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):w2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function r5(e,t,n){return(t=a5(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function a5(e){var t=i5(e,"string");return typeof t=="symbol"?t:t+""}function i5(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function qt(e,t,n){return ht(e)||ht(t)?n:Dr(t)?Go(e,t,n):typeof t=="function"?t(e):n}var o5=(e,t,n,r,o)=>{var l,u=-1,f=(l=t?.length)!==null&&l!==void 0?l:0;if(f<=1||e==null)return 0;if(r==="angleAxis"&&o!=null&&Math.abs(Math.abs(o[1]-o[0])-360)<=1e-6)for(var d=0;d<f;d++){var p=d>0?n[d-1].coordinate:n[f-1].coordinate,h=n[d].coordinate,g=d>=f-1?n[0].coordinate:n[d+1].coordinate,y=void 0;if(xn(h-p)!==xn(g-h)){var x=[];if(xn(g-h)===xn(o[1]-o[0])){y=g;var A=h+o[1]-o[0];x[0]=Math.min(A,(A+p)/2),x[1]=Math.max(A,(A+p)/2)}else{y=p;var S=g+o[1]-o[0];x[0]=Math.min(h,(S+h)/2),x[1]=Math.max(h,(S+h)/2)}var E=[Math.min(h,(y+h)/2),Math.max(h,(y+h)/2)];if(e>E[0]&&e<=E[1]||e>=x[0]&&e<=x[1]){({index:u}=n[d]);break}}else{var T=Math.min(p,g),k=Math.max(p,g);if(e>(T+h)/2&&e<=(k+h)/2){({index:u}=n[d]);break}}}else if(t){for(var M=0;M<f;M++)if(M===0&&e<=(t[M].coordinate+t[M+1].coordinate)/2||M>0&&M<f-1&&e>(t[M].coordinate+t[M-1].coordinate)/2&&e<=(t[M].coordinate+t[M+1].coordinate)/2||M===f-1&&e>(t[M].coordinate+t[M-1].coordinate)/2){({index:u}=t[M]);break}}return u},l5=(e,t,n)=>{if(t&&n){var{width:r,height:o}=n,{align:l,verticalAlign:u,layout:f}=t;if((f==="vertical"||f==="horizontal"&&u==="middle")&&l!=="center"&&be(e[l]))return er(er({},e),{},{[l]:e[l]+(r||0)});if((f==="horizontal"||f==="vertical"&&l==="center")&&u!=="middle"&&be(e[u]))return er(er({},e),{},{[u]:e[u]+(o||0)})}return e},ri=(e,t)=>e==="horizontal"&&t==="xAxis"||e==="vertical"&&t==="yAxis"||e==="centric"&&t==="angleAxis"||e==="radial"&&t==="radiusAxis",AT=(e,t,n,r)=>{if(r)return e.map(f=>f.coordinate);var o,l,u=e.map(f=>(f.coordinate===t&&(o=!0),f.coordinate===n&&(l=!0),f.coordinate));return o||u.push(t),l||u.push(n),u},OT=(e,t,n)=>{if(!e)return null;var{duplicateDomain:r,type:o,range:l,scale:u,realScaleType:f,isCategorical:d,categoricalDomain:p,tickCount:h,ticks:g,niceTicks:y,axisType:x}=e;if(!u)return null;var A=f==="scaleBand"&&u.bandwidth?u.bandwidth()/2:2,S=o==="category"&&u.bandwidth?u.bandwidth()/A:0;if(S=x==="angleAxis"&&l&&l.length>=2?xn(l[0]-l[1])*2*S:S,g||y){var E=(g||y||[]).map((T,k)=>{var M=r?r.indexOf(T):T;return{coordinate:u(M)+S,value:T,offset:S,index:k}});return E.filter(T=>!nr(T.coordinate))}return d&&p?p.map((T,k)=>({coordinate:u(T)+S,value:T,index:k,offset:S})):u.ticks&&h!=null?u.ticks(h).map((T,k)=>({coordinate:u(T)+S,value:T,offset:S,index:k})):u.domain().map((T,k)=>({coordinate:u(T)+S,value:r?r[T]:T,index:k,offset:S}))},S2=1e-4,s5=e=>{var t=e.domain();if(!(!t||t.length<=2)){var n=t.length,r=e.range(),o=Math.min(r[0],r[1])-S2,l=Math.max(r[0],r[1])+S2,u=e(t[0]),f=e(t[n-1]);(u<o||u>l||f<o||f>l)&&e.domain([t[0],t[n-1]])}},u5=(e,t)=>{if(!t||t.length!==2||!be(t[0])||!be(t[1]))return e;var n=Math.min(t[0],t[1]),r=Math.max(t[0],t[1]),o=[e[0],e[1]];return(!be(e[0])||e[0]<n)&&(o[0]=n),(!be(e[1])||e[1]>r)&&(o[1]=r),o[0]>r&&(o[0]=r),o[1]<n&&(o[1]=n),o},c5=e=>{var t=e.length;if(!(t<=0))for(var n=0,r=e[0].length;n<r;++n)for(var o=0,l=0,u=0;u<t;++u){var f=nr(e[u][n][1])?e[u][n][0]:e[u][n][1];f>=0?(e[u][n][0]=o,e[u][n][1]=o+f,o=e[u][n][1]):(e[u][n][0]=l,e[u][n][1]=l+f,l=e[u][n][1])}},f5=e=>{var t=e.length;if(!(t<=0))for(var n=0,r=e[0].length;n<r;++n)for(var o=0,l=0;l<t;++l){var u=nr(e[l][n][1])?e[l][n][0]:e[l][n][1];u>=0?(e[l][n][0]=o,e[l][n][1]=o+u,o=e[l][n][1]):(e[l][n][0]=0,e[l][n][1]=0)}},d5={sign:c5,expand:B8,none:Ko,silhouette:U8,wiggle:I8,positive:f5},p5=(e,t,n)=>{var r=d5[n],o=L8().keys(t).value((l,u)=>+qt(l,u,0)).order(iv).offset(r);return o(e)};function h5(e){return e==null?void 0:String(e)}function E2(e){var{axis:t,ticks:n,bandSize:r,entry:o,index:l,dataKey:u}=e;if(t.type==="category"){if(!t.allowDuplicatedCategory&&t.dataKey&&!ht(o[t.dataKey])){var f=Nj(n,"value",o[t.dataKey]);if(f)return f.coordinate+r/2}return n[l]?n[l].coordinate+r/2:null}var d=qt(o,ht(u)?t.dataKey:u);return ht(d)?null:t.scale(d)}var A2=e=>{var{axis:t,ticks:n,offset:r,bandSize:o,entry:l,index:u}=e;if(t.type==="category")return n[u]?n[u].coordinate+r:null;var f=qt(l,t.dataKey,t.scale.domain()[u]);return ht(f)?null:t.scale(f)-o/2+r},m5=e=>{var{numericAxis:t}=e,n=t.scale.domain();if(t.type==="number"){var r=Math.min(n[0],n[1]),o=Math.max(n[0],n[1]);return r<=0&&o>=0?0:o<0?o:r}return n[0]},g5=e=>{var t=e.flat(2).filter(be);return[Math.min(...t),Math.max(...t)]},v5=e=>[e[0]===1/0?0:e[0],e[1]===-1/0?0:e[1]],y5=(e,t,n)=>{if(e!=null)return v5(Object.keys(e).reduce((r,o)=>{var l=e[o],{stackedData:u}=l,f=u.reduce((d,p)=>{var h=ET(p,t,n),g=g5(h);return[Math.min(d[0],g[0]),Math.max(d[1],g[1])]},[1/0,-1/0]);return[Math.min(f[0],r[0]),Math.max(f[1],r[1])]},[1/0,-1/0]))},O2=/^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,j2=/^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,Ms=(e,t,n)=>{if(e&&e.scale&&e.scale.bandwidth){var r=e.scale.bandwidth();if(!n||r>0)return r}if(e&&t&&t.length>=2){for(var o=rd(t,h=>h.coordinate),l=1/0,u=1,f=o.length;u<f;u++){var d=o[u],p=o[u-1];l=Math.min((d.coordinate||0)-(p.coordinate||0),l)}return l===1/0?0:l}return n?void 0:0};function T2(e){var{tooltipEntrySettings:t,dataKey:n,payload:r,value:o,name:l}=e;return er(er({},t),{},{dataKey:n,payload:r,value:o,name:l})}function sd(e,t){if(e)return String(e);if(typeof t=="string")return t}function b5(e,t,n,r,o){if(n==="horizontal"||n==="vertical"){var l=e>=o.left&&e<=o.left+o.width&&t>=o.top&&t<=o.top+o.height;return l?{x:e,y:t}:null}return r?n5({x:e,y:t},r):null}var x5=(e,t,n,r)=>{var o=t.find(p=>p&&p.index===n);if(o){if(e==="horizontal")return{x:o.coordinate,y:r.y};if(e==="vertical")return{x:r.x,y:o.coordinate};if(e==="centric"){var l=o.coordinate,{radius:u}=r;return er(er(er({},r),Wt(r.cx,r.cy,u,l)),{},{angle:l,radius:u})}var f=o.coordinate,{angle:d}=r;return er(er(er({},r),Wt(r.cx,r.cy,f,d)),{},{angle:d,radius:f})}return{x:0,y:0}},w5=(e,t)=>t==="horizontal"?e.x:t==="vertical"?e.y:t==="centric"?e.angle:e.radius,ma=e=>e.layout.width,ga=e=>e.layout.height,S5=e=>e.layout.scale,jT=e=>e.layout.margin,ud=Y(e=>e.cartesianAxis.xAxis,e=>Object.values(e)),cd=Y(e=>e.cartesianAxis.yAxis,e=>Object.values(e)),E5="data-recharts-item-index",A5="data-recharts-item-data-key",Ys=60;function C2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Mc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?C2(Object(n),!0).forEach(function(r){O5(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):C2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function O5(e,t,n){return(t=j5(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function j5(e){var t=T5(e,"string");return typeof t=="symbol"?t:t+""}function T5(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var C5=e=>e.brush.height;function k5(e){var t=cd(e);return t.reduce((n,r)=>{if(r.orientation==="left"&&!r.mirror&&!r.hide){var o=typeof r.width=="number"?r.width:Ys;return n+o}return n},0)}function M5(e){var t=cd(e);return t.reduce((n,r)=>{if(r.orientation==="right"&&!r.mirror&&!r.hide){var o=typeof r.width=="number"?r.width:Ys;return n+o}return n},0)}function _5(e){var t=ud(e);return t.reduce((n,r)=>r.orientation==="top"&&!r.mirror&&!r.hide?n+r.height:n,0)}function P5(e){var t=ud(e);return t.reduce((n,r)=>r.orientation==="bottom"&&!r.mirror&&!r.hide?n+r.height:n,0)}var Ht=Y([ma,ga,jT,C5,k5,M5,_5,P5,Wj,FR],(e,t,n,r,o,l,u,f,d,p)=>{var h={left:(n.left||0)+o,right:(n.right||0)+l},g={top:(n.top||0)+u,bottom:(n.bottom||0)+f},y=Mc(Mc({},g),h),x=y.bottom;y.bottom+=r,y=l5(y,d,p);var A=e-y.left-y.right,S=t-y.top-y.bottom;return Mc(Mc({brushBottom:x},y),{},{width:Math.max(A,0),height:Math.max(S,0)})}),D5=Y(Ht,e=>({x:e.left,y:e.top,width:e.width,height:e.height})),D0=Y(ma,ga,(e,t)=>({x:0,y:0,width:e,height:t})),z5=b.createContext(null),fn=()=>b.useContext(z5)!=null,fd=e=>e.brush,dd=Y([fd,Ht,jT],(e,t,n)=>({height:e.height,x:be(e.x)?e.x:t.left,y:be(e.y)?e.y:t.top+t.height+t.brushBottom-(n?.bottom||0),width:be(e.width)?e.width:t.width})),sg={},ug={},cg={},k2;function R5(){return k2||(k2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,r,{signal:o,edges:l}={}){let u,f=null;const d=l!=null&&l.includes("leading"),p=l==null||l.includes("trailing"),h=()=>{f!==null&&(n.apply(u,f),u=void 0,f=null)},g=()=>{p&&h(),S()};let y=null;const x=()=>{y!=null&&clearTimeout(y),y=setTimeout(()=>{y=null,g()},r)},A=()=>{y!==null&&(clearTimeout(y),y=null)},S=()=>{A(),u=void 0,f=null},E=()=>{h()},T=function(...k){if(o?.aborted)return;u=this,f=k;const M=y==null;x(),d&&M&&h()};return T.schedule=x,T.cancel=S,T.flush=E,o?.addEventListener("abort",S,{once:!0}),T}e.debounce=t})(cg)),cg}var M2;function N5(){return M2||(M2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=R5();function n(r,o=0,l={}){typeof l!="object"&&(l={});const{leading:u=!1,trailing:f=!0,maxWait:d}=l,p=Array(2);u&&(p[0]="leading"),f&&(p[1]="trailing");let h,g=null;const y=t.debounce(function(...S){h=r.apply(this,S),g=null},o,{edges:p}),x=function(...S){return d!=null&&(g===null&&(g=Date.now()),Date.now()-g>=d)?(h=r.apply(this,S),g=Date.now(),y.cancel(),y.schedule(),h):(y.apply(this,S),h)},A=()=>(y.flush(),h);return x.cancel=y.cancel,x.flush=A,x}e.debounce=n})(ug)),ug}var _2;function $5(){return _2||(_2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=N5();function n(r,o=0,l={}){const{leading:u=!0,trailing:f=!0}=l;return t.debounce(r,o,{leading:u,maxWait:o,trailing:f})}e.throttle=n})(sg)),sg}var fg,P2;function L5(){return P2||(P2=1,fg=$5().throttle),fg}var B5=L5();const U5=ti(B5);var bf=function(t,n){for(var r=arguments.length,o=new Array(r>2?r-2:0),l=2;l<r;l++)o[l-2]=arguments[l]},TT=(e,t,n)=>{var{width:r="100%",height:o="100%",aspect:l,maxHeight:u}=n,f=ua(r)?e:Number(r),d=ua(o)?t:Number(o);return l&&l>0&&(f?d=f/l:d&&(f=d*l),u&&d>u&&(d=u)),{calculatedWidth:f,calculatedHeight:d}},I5={width:0,height:0,overflow:"visible"},q5={width:0,overflowX:"visible"},H5={height:0,overflowY:"visible"},Y5={},K5=e=>{var{width:t,height:n}=e,r=ua(t),o=ua(n);return r&&o?I5:r?q5:o?H5:Y5};function G5(e){var{width:t,height:n,aspect:r}=e,o=t,l=n;return o===void 0&&l===void 0?(o="100%",l="100%"):o===void 0?o=r&&r>0?void 0:"100%":l===void 0&&(l=r&&r>0?void 0:"100%"),{width:o,height:l}}function rn(e){return Number.isFinite(e)}function Vo(e){return typeof e=="number"&&e>0&&Number.isFinite(e)}function mv(){return mv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},mv.apply(null,arguments)}function D2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function z2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?D2(Object(n),!0).forEach(function(r){X5(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):D2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function X5(e,t,n){return(t=V5(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function V5(e){var t=F5(e,"string");return typeof t=="symbol"?t:t+""}function F5(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var CT=b.createContext({width:-1,height:-1});function kT(e){var{children:t,width:n,height:r}=e,o=b.useMemo(()=>({width:n,height:r}),[n,r]);return n<=0||r<=0?null:b.createElement(CT.Provider,{value:o},t)}var z0=()=>b.useContext(CT),W5=b.forwardRef((e,t)=>{var{aspect:n,initialDimension:r={width:-1,height:-1},width:o,height:l,minWidth:u=0,minHeight:f,maxHeight:d,children:p,debounce:h=0,id:g,className:y,onResize:x,style:A={}}=e,S=b.useRef(null),E=b.useRef();E.current=x,b.useImperativeHandle(t,()=>S.current);var[T,k]=b.useState({containerWidth:r.width,containerHeight:r.height}),M=b.useCallback((H,te)=>{k(re=>{var K=Math.round(H),V=Math.round(te);return re.containerWidth===K&&re.containerHeight===V?re:{containerWidth:K,containerHeight:V}})},[]);b.useEffect(()=>{var H=V=>{var ue,{width:fe,height:ge}=V[0].contentRect;M(fe,ge),(ue=E.current)===null||ue===void 0||ue.call(E,fe,ge)};h>0&&(H=U5(H,h,{trailing:!0,leading:!1}));var te=new ResizeObserver(H),{width:re,height:K}=S.current.getBoundingClientRect();return M(re,K),te.observe(S.current),()=>{te.disconnect()}},[M,h]);var{containerWidth:P,containerHeight:_}=T;bf(!n||n>0,"The aspect(%s) must be greater than zero.",n);var{calculatedWidth:R,calculatedHeight:N}=TT(P,_,{width:o,height:l,aspect:n,maxHeight:d});return bf(R>0||N>0,`The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`,R,N,o,l,u,f,n),b.createElement("div",{id:g?"".concat(g):void 0,className:tt("recharts-responsive-container",y),style:z2(z2({},A),{},{width:o,height:l,minWidth:u,minHeight:f,maxHeight:d}),ref:S},b.createElement("div",{style:K5({width:o,height:l})},b.createElement(kT,{width:R,height:N},p)))}),MT=b.forwardRef((e,t)=>{var n=z0();if(Vo(n.width)&&Vo(n.height))return e.children;var{width:r,height:o}=G5({width:e.width,height:e.height,aspect:e.aspect}),{calculatedWidth:l,calculatedHeight:u}=TT(void 0,void 0,{width:r,height:o,aspect:e.aspect,maxHeight:e.maxHeight});return be(l)&&be(u)?b.createElement(kT,{width:l,height:u},e.children):b.createElement(W5,mv({},e,{width:r,height:o,ref:t}))}),pd=()=>{var e,t=fn(),n=ye(D5),r=ye(dd),o=(e=ye(fd))===null||e===void 0?void 0:e.padding;return!t||!r||!o?n:{width:r.width-o.left-o.right,height:r.height-o.top-o.bottom,x:o.left,y:o.top}},Z5={top:0,bottom:0,left:0,right:0,width:0,height:0,brushBottom:0},_T=()=>{var e;return(e=ye(Ht))!==null&&e!==void 0?e:Z5},PT=()=>ye(ma),DT=()=>ye(ga),Ke=e=>e.layout.layoutType,hd=()=>ye(Ke),md=e=>{var t=Pt(),n=fn(),{width:r,height:o}=e,l=z0(),u=r,f=o;return l&&(u=l.width>0?l.width:r,f=l.height>0?l.height:o),b.useEffect(()=>{!n&&Vo(u)&&Vo(f)&&t(YN({width:u,height:f}))},[t,n,u,f]),null},Q5={settings:{layout:"horizontal",align:"center",verticalAlign:"middle",itemSorter:"value"},size:{width:0,height:0},payload:[]},zT=Ln({name:"legend",initialState:Q5,reducers:{setLegendSize(e,t){e.size.width=t.payload.width,e.size.height=t.payload.height},setLegendSettings(e,t){e.settings.align=t.payload.align,e.settings.layout=t.payload.layout,e.settings.verticalAlign=t.payload.verticalAlign,e.settings.itemSorter=t.payload.itemSorter},addLegendPayload:{reducer(e,t){e.payload.push(t.payload)},prepare:ln()},removeLegendPayload:{reducer(e,t){var n=oa(e).payload.indexOf(t.payload);n>-1&&e.payload.splice(n,1)},prepare:ln()}}}),{setLegendSize:VW,setLegendSettings:FW,addLegendPayload:J5,removeLegendPayload:e7}=zT.actions,t7=zT.reducer;function gv(){return gv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},gv.apply(null,arguments)}function R2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function dg(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?R2(Object(n),!0).forEach(function(r){n7(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):R2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function n7(e,t,n){return(t=r7(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function r7(e){var t=a7(e,"string");return typeof t=="symbol"?t:t+""}function a7(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function i7(e){return Array.isArray(e)&&Dr(e[0])&&Dr(e[1])?e.join(" ~ "):e}var o7=e=>{var{separator:t=" : ",contentStyle:n={},itemStyle:r={},labelStyle:o={},payload:l,formatter:u,itemSorter:f,wrapperClassName:d,labelClassName:p,label:h,labelFormatter:g,accessibilityLayer:y=!1}=e,x=()=>{if(l&&l.length){var _={padding:0,margin:0},R=(f?rd(l,f):l).map((N,H)=>{if(N.type==="none")return null;var te=N.formatter||u||i7,{value:re,name:K}=N,V=re,ue=K;if(te){var fe=te(re,K,N,H,l);if(Array.isArray(fe))[V,ue]=fe;else if(fe!=null)V=fe;else return null}var ge=dg({display:"block",paddingTop:4,paddingBottom:4,color:N.color||"#000"},r);return b.createElement("li",{className:"recharts-tooltip-item",key:"tooltip-item-".concat(H),style:ge},Dr(ue)?b.createElement("span",{className:"recharts-tooltip-item-name"},ue):null,Dr(ue)?b.createElement("span",{className:"recharts-tooltip-item-separator"},t):null,b.createElement("span",{className:"recharts-tooltip-item-value"},V),b.createElement("span",{className:"recharts-tooltip-item-unit"},N.unit||""))});return b.createElement("ul",{className:"recharts-tooltip-item-list",style:_},R)}return null},A=dg({margin:0,padding:10,backgroundColor:"#fff",border:"1px solid #ccc",whiteSpace:"nowrap"},n),S=dg({margin:0},o),E=!ht(h),T=E?h:"",k=tt("recharts-default-tooltip",d),M=tt("recharts-tooltip-label",p);E&&g&&l!==void 0&&l!==null&&(T=g(h,l));var P=y?{role:"status","aria-live":"assertive"}:{};return b.createElement("div",gv({className:k,style:A},P),b.createElement("p",{className:M,style:S},b.isValidElement(T)?T:"".concat(T)),x())},fs="recharts-tooltip-wrapper",l7={visibility:"hidden"};function s7(e){var{coordinate:t,translateX:n,translateY:r}=e;return tt(fs,{["".concat(fs,"-right")]:be(n)&&t&&be(t.x)&&n>=t.x,["".concat(fs,"-left")]:be(n)&&t&&be(t.x)&&n<t.x,["".concat(fs,"-bottom")]:be(r)&&t&&be(t.y)&&r>=t.y,["".concat(fs,"-top")]:be(r)&&t&&be(t.y)&&r<t.y})}function N2(e){var{allowEscapeViewBox:t,coordinate:n,key:r,offsetTopLeft:o,position:l,reverseDirection:u,tooltipDimension:f,viewBox:d,viewBoxDimension:p}=e;if(l&&be(l[r]))return l[r];var h=n[r]-f-(o>0?o:0),g=n[r]+o;if(t[r])return u[r]?h:g;var y=d[r];if(y==null)return 0;if(u[r]){var x=h,A=y;return x<A?Math.max(g,y):Math.max(h,y)}if(p==null)return 0;var S=g+f,E=y+p;return S>E?Math.max(h,y):Math.max(g,y)}function u7(e){var{translateX:t,translateY:n,useTranslate3d:r}=e;return{transform:r?"translate3d(".concat(t,"px, ").concat(n,"px, 0)"):"translate(".concat(t,"px, ").concat(n,"px)")}}function c7(e){var{allowEscapeViewBox:t,coordinate:n,offsetTopLeft:r,position:o,reverseDirection:l,tooltipBox:u,useTranslate3d:f,viewBox:d}=e,p,h,g;return u.height>0&&u.width>0&&n?(h=N2({allowEscapeViewBox:t,coordinate:n,key:"x",offsetTopLeft:r,position:o,reverseDirection:l,tooltipDimension:u.width,viewBox:d,viewBoxDimension:d.width}),g=N2({allowEscapeViewBox:t,coordinate:n,key:"y",offsetTopLeft:r,position:o,reverseDirection:l,tooltipDimension:u.height,viewBox:d,viewBoxDimension:d.height}),p=u7({translateX:h,translateY:g,useTranslate3d:f})):p=l7,{cssProperties:p,cssClasses:s7({translateX:h,translateY:g,coordinate:n})}}function $2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function _c(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?$2(Object(n),!0).forEach(function(r){vv(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):$2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function vv(e,t,n){return(t=f7(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function f7(e){var t=d7(e,"string");return typeof t=="symbol"?t:t+""}function d7(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class p7 extends b.PureComponent{constructor(){super(...arguments),vv(this,"state",{dismissed:!1,dismissedAtCoordinate:{x:0,y:0}}),vv(this,"handleKeyDown",t=>{if(t.key==="Escape"){var n,r,o,l;this.setState({dismissed:!0,dismissedAtCoordinate:{x:(n=(r=this.props.coordinate)===null||r===void 0?void 0:r.x)!==null&&n!==void 0?n:0,y:(o=(l=this.props.coordinate)===null||l===void 0?void 0:l.y)!==null&&o!==void 0?o:0}})}})}componentDidMount(){document.addEventListener("keydown",this.handleKeyDown)}componentWillUnmount(){document.removeEventListener("keydown",this.handleKeyDown)}componentDidUpdate(){var t,n;this.state.dismissed&&(((t=this.props.coordinate)===null||t===void 0?void 0:t.x)!==this.state.dismissedAtCoordinate.x||((n=this.props.coordinate)===null||n===void 0?void 0:n.y)!==this.state.dismissedAtCoordinate.y)&&(this.state.dismissed=!1)}render(){var{active:t,allowEscapeViewBox:n,animationDuration:r,animationEasing:o,children:l,coordinate:u,hasPayload:f,isAnimationActive:d,offset:p,position:h,reverseDirection:g,useTranslate3d:y,viewBox:x,wrapperStyle:A,lastBoundingBox:S,innerRef:E,hasPortalFromProps:T}=this.props,{cssClasses:k,cssProperties:M}=c7({allowEscapeViewBox:n,coordinate:u,offsetTopLeft:p,position:h,reverseDirection:g,tooltipBox:{height:S.height,width:S.width},useTranslate3d:y,viewBox:x}),P=T?{}:_c(_c({transition:d&&t?"transform ".concat(r,"ms ").concat(o):void 0},M),{},{pointerEvents:"none",visibility:!this.state.dismissed&&t&&f?"visible":"hidden",position:"absolute",top:0,left:0}),_=_c(_c({},P),{},{visibility:!this.state.dismissed&&t&&f?"visible":"hidden"},A);return b.createElement("div",{xmlns:"http://www.w3.org/1999/xhtml",tabIndex:-1,className:k,style:_,ref:E},l)}}var h7=()=>!(typeof window<"u"&&window.document&&window.document.createElement&&window.setTimeout),Hi={devToolsEnabled:!1,isSsr:h7()},RT=()=>ye(e=>e.rootProps.accessibilityLayer);function yv(){return yv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},yv.apply(null,arguments)}function L2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function B2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?L2(Object(n),!0).forEach(function(r){m7(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):L2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function m7(e,t,n){return(t=g7(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function g7(e){var t=v7(e,"string");return typeof t=="symbol"?t:t+""}function v7(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var U2={curveBasisClosed:T8,curveBasisOpen:C8,curveBasis:j8,curveBumpX:d8,curveBumpY:p8,curveLinearClosed:k8,curveLinear:td,curveMonotoneX:M8,curveMonotoneY:_8,curveNatural:P8,curveStep:D8,curveStepAfter:R8,curveStepBefore:z8},Pc=e=>rn(e.x)&&rn(e.y),ds=e=>e.x,ps=e=>e.y,y7=(e,t)=>{if(typeof e=="function")return e;var n="curve".concat(Is(e));return(n==="curveMonotone"||n==="curveBump")&&t?U2["".concat(n).concat(t==="vertical"?"Y":"X")]:U2[n]||td},b7=e=>{var{type:t="linear",points:n=[],baseLine:r,layout:o,connectNulls:l=!1}=e,u=y7(t,o),f=l?n.filter(Pc):n,d;if(Array.isArray(r)){var p=l?r.filter(g=>Pc(g)):r,h=f.map((g,y)=>B2(B2({},g),{},{base:p[y]}));return o==="vertical"?d=Ac().y(ps).x1(ds).x0(g=>g.base.x):d=Ac().x(ds).y1(ps).y0(g=>g.base.y),d.defined(Pc).curve(u),d(h)}return o==="vertical"&&be(r)?d=Ac().y(ps).x1(ds).x0(r):be(r)?d=Ac().x(ds).y1(ps).y0(r):d=Ej().x(ds).y(ps),d.defined(Pc).curve(u),d(f)},NT=e=>{var{className:t,points:n,path:r,pathRef:o}=e;if((!n||!n.length)&&!r)return null;var l=n&&n.length?b7(e):r;return b.createElement("path",yv({},gr(e),S0(e),{className:tt("recharts-curve",t),d:l===null?void 0:l,ref:o}))},x7=["x","y","top","left","width","height","className"];function bv(){return bv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},bv.apply(null,arguments)}function I2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function w7(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?I2(Object(n),!0).forEach(function(r){S7(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):I2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function S7(e,t,n){return(t=E7(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function E7(e){var t=A7(e,"string");return typeof t=="symbol"?t:t+""}function A7(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function O7(e,t){if(e==null)return{};var n,r,o=j7(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function j7(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var T7=(e,t,n,r,o,l)=>"M".concat(e,",").concat(o,"v").concat(r,"M").concat(l,",").concat(t,"h").concat(n),C7=e=>{var{x:t=0,y:n=0,top:r=0,left:o=0,width:l=0,height:u=0,className:f}=e,d=O7(e,x7),p=w7({x:t,y:n,top:r,left:o,width:l,height:u},d);return!be(t)||!be(n)||!be(l)||!be(u)||!be(r)||!be(o)?null:b.createElement("path",bv({},cn(p),{className:tt("recharts-cross",f),d:T7(t,n,l,u,r,o)}))};function k7(e,t,n,r){var o=r/2;return{stroke:"none",fill:"#ccc",x:e==="horizontal"?t.x-o:n.left+.5,y:e==="horizontal"?n.top+.5:t.y-o,width:e==="horizontal"?r:n.width-1,height:e==="horizontal"?n.height-1:r}}function q2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function M7(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?q2(Object(n),!0).forEach(function(r){_7(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):q2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function _7(e,t,n){return(t=P7(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function P7(e){var t=D7(e,"string");return typeof t=="symbol"?t:t+""}function D7(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Sn(e,t){var n=M7({},e),r=t,o=Object.keys(t),l=o.reduce((u,f)=>(u[f]===void 0&&r[f]!==void 0&&(u[f]=r[f]),u),n);return l}function z7(){}function R7(e){return e!=null}function H2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Y2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?H2(Object(n),!0).forEach(function(r){N7(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):H2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function N7(e,t,n){return(t=$7(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function $7(e){var t=L7(e,"string");return typeof t=="symbol"?t:t+""}function L7(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var B7=e=>e.replace(/([A-Z])/g,t=>"-".concat(t.toLowerCase())),$T=(e,t,n)=>e.map(r=>"".concat(B7(r)," ").concat(t,"ms ").concat(n)).join(","),U7=(e,t)=>[Object.keys(e),Object.keys(t)].reduce((n,r)=>n.filter(o=>r.includes(o))),_s=(e,t)=>Object.keys(t).reduce((n,r)=>Y2(Y2({},n),{},{[r]:e(r,t[r])}),{});function K2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Ft(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?K2(Object(n),!0).forEach(function(r){I7(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):K2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function I7(e,t,n){return(t=q7(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function q7(e){var t=H7(e,"string");return typeof t=="symbol"?t:t+""}function H7(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var xf=(e,t,n)=>e+(t-e)*n,xv=e=>{var{from:t,to:n}=e;return t!==n},LT=(e,t,n)=>{var r=_s((o,l)=>{if(xv(l)){var[u,f]=e(l.from,l.to,l.velocity);return Ft(Ft({},l),{},{from:u,velocity:f})}return l},t);return n<1?_s((o,l)=>xv(l)?Ft(Ft({},l),{},{velocity:xf(l.velocity,r[o].velocity,n),from:xf(l.from,r[o].from,n)}):l,t):LT(e,r,n-1)};function Y7(e,t,n,r,o,l){var u,f=r.reduce((y,x)=>Ft(Ft({},y),{},{[x]:{from:e[x],velocity:0,to:t[x]}}),{}),d=()=>_s((y,x)=>x.from,f),p=()=>!Object.values(f).filter(xv).length,h=null,g=y=>{u||(u=y);var x=y-u,A=x/n.dt;f=LT(n,f,A),o(Ft(Ft(Ft({},e),t),d())),u=y,p()||(h=l.setTimeout(g))};return()=>(h=l.setTimeout(g),()=>{h()})}function K7(e,t,n,r,o,l,u){var f=null,d=o.reduce((g,y)=>Ft(Ft({},g),{},{[y]:[e[y],t[y]]}),{}),p,h=g=>{p||(p=g);var y=(g-p)/r,x=_s((S,E)=>xf(...E,n(y)),d);if(l(Ft(Ft(Ft({},e),t),x)),y<1)f=u.setTimeout(h);else{var A=_s((S,E)=>xf(...E,n(1)),d);l(Ft(Ft(Ft({},e),t),A))}};return()=>(f=u.setTimeout(h),()=>{f()})}const G7=(e,t,n,r,o,l)=>{var u=U7(e,t);return n.isStepper===!0?Y7(e,t,n,u,o,l):K7(e,t,n,r,u,o,l)};var wf=1e-4,BT=(e,t)=>[0,3*e,3*t-6*e,3*e-3*t+1],UT=(e,t)=>e.map((n,r)=>n*t**r).reduce((n,r)=>n+r),G2=(e,t)=>n=>{var r=BT(e,t);return UT(r,n)},X7=(e,t)=>n=>{var r=BT(e,t),o=[...r.map((l,u)=>l*u).slice(1),0];return UT(o,n)},X2=function(){for(var t,n,r,o,l=arguments.length,u=new Array(l),f=0;f<l;f++)u[f]=arguments[f];if(u.length===1)switch(u[0]){case"linear":[t,r,n,o]=[0,0,1,1];break;case"ease":[t,r,n,o]=[.25,.1,.25,1];break;case"ease-in":[t,r,n,o]=[.42,0,1,1];break;case"ease-out":[t,r,n,o]=[.42,0,.58,1];break;case"ease-in-out":[t,r,n,o]=[0,0,.58,1];break;default:{var d=u[0].split("(");d[0]==="cubic-bezier"&&d[1].split(")")[0].split(",").length===4&&([t,r,n,o]=d[1].split(")")[0].split(",").map(A=>parseFloat(A)))}}else u.length===4&&([t,r,n,o]=u);var p=G2(t,n),h=G2(r,o),g=X7(t,n),y=A=>A>1?1:A<0?0:A,x=A=>{for(var S=A>1?1:A,E=S,T=0;T<8;++T){var k=p(E)-S,M=g(E);if(Math.abs(k-S)<wf||M<wf)return h(E);E=y(E-k/M)}return h(E)};return x.isStepper=!1,x},V7=function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},{stiff:n=100,damping:r=8,dt:o=17}=t,l=(u,f,d)=>{var p=-(u-f)*n,h=d*r,g=d+(p-h)*o/1e3,y=d*o/1e3+u;return Math.abs(y-f)<wf&&Math.abs(g)<wf?[f,0]:[y,g]};return l.isStepper=!0,l.dt=o,l},F7=e=>{if(typeof e=="string")switch(e){case"ease":case"ease-in-out":case"ease-out":case"ease-in":case"linear":return X2(e);case"spring":return V7();default:if(e.split("(")[0]==="cubic-bezier")return X2(e)}return typeof e=="function"?e:null};function W7(e){var t,n=()=>null,r=!1,o=null,l=u=>{if(!r){if(Array.isArray(u)){if(!u.length)return;var f=u,[d,...p]=f;if(typeof d=="number"){o=e.setTimeout(l.bind(null,p),d);return}l(d),o=e.setTimeout(l.bind(null,p));return}typeof u=="string"&&(t=u,n(t)),typeof u=="object"&&(t=u,n(t)),typeof u=="function"&&u()}};return{stop:()=>{r=!0},start:u=>{r=!1,o&&(o(),o=null),l(u)},subscribe:u=>(n=u,()=>{n=()=>null}),getTimeoutController:()=>e}}class Z7{setTimeout(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,r=performance.now(),o=null,l=u=>{u-r>=n?t(u):typeof requestAnimationFrame=="function"&&(o=requestAnimationFrame(l))};return o=requestAnimationFrame(l),()=>{cancelAnimationFrame(o)}}}function Q7(){return W7(new Z7)}var J7=b.createContext(Q7);function e$(e,t){var n=b.useContext(J7);return b.useMemo(()=>t??n(e),[e,t,n])}var t$={begin:0,duration:1e3,easing:"ease",isActive:!0,canBegin:!0,onAnimationEnd:()=>{},onAnimationStart:()=>{}},V2={t:0},pg={t:1};function gd(e){var t=Sn(e,t$),{isActive:n,canBegin:r,duration:o,easing:l,begin:u,onAnimationEnd:f,onAnimationStart:d,children:p}=t,h=e$(t.animationId,t.animationManager),[g,y]=b.useState(n?V2:pg),x=b.useRef(null);return b.useEffect(()=>{n||y(pg)},[n]),b.useEffect(()=>{if(!n||!r)return z7;var A=G7(V2,pg,F7(l),o,y,h.getTimeoutController()),S=()=>{x.current=A()};return h.start([d,u,S,o,f]),()=>{h.stop(),x.current&&x.current(),f()}},[n,r,o,l,u,d,f,h]),p(g.t)}function vd(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"animation-",n=b.useRef(Ts(t)),r=b.useRef(e);return r.current!==e&&(n.current=Ts(t),r.current=e),n.current}var n$=["radius"],r$=["radius"];function F2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function W2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?F2(Object(n),!0).forEach(function(r){a$(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):F2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function a$(e,t,n){return(t=i$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function i$(e){var t=o$(e,"string");return typeof t=="symbol"?t:t+""}function o$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Sf(){return Sf=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Sf.apply(null,arguments)}function Z2(e,t){if(e==null)return{};var n,r,o=l$(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function l$(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var Q2=(e,t,n,r,o)=>{var l=Math.min(Math.abs(n)/2,Math.abs(r)/2),u=r>=0?1:-1,f=n>=0?1:-1,d=r>=0&&n>=0||r<0&&n<0?1:0,p;if(l>0&&o instanceof Array){for(var h=[0,0,0,0],g=0,y=4;g<y;g++)h[g]=o[g]>l?l:o[g];p="M".concat(e,",").concat(t+u*h[0]),h[0]>0&&(p+="A ".concat(h[0],",").concat(h[0],",0,0,").concat(d,",").concat(e+f*h[0],",").concat(t)),p+="L ".concat(e+n-f*h[1],",").concat(t),h[1]>0&&(p+="A ".concat(h[1],",").concat(h[1],",0,0,").concat(d,`,
        `).concat(e+n,",").concat(t+u*h[1])),p+="L ".concat(e+n,",").concat(t+r-u*h[2]),h[2]>0&&(p+="A ".concat(h[2],",").concat(h[2],",0,0,").concat(d,`,
        `).concat(e+n-f*h[2],",").concat(t+r)),p+="L ".concat(e+f*h[3],",").concat(t+r),h[3]>0&&(p+="A ".concat(h[3],",").concat(h[3],",0,0,").concat(d,`,
        `).concat(e,",").concat(t+r-u*h[3])),p+="Z"}else if(l>0&&o===+o&&o>0){var x=Math.min(l,o);p="M ".concat(e,",").concat(t+u*x,`
            A `).concat(x,",").concat(x,",0,0,").concat(d,",").concat(e+f*x,",").concat(t,`
            L `).concat(e+n-f*x,",").concat(t,`
            A `).concat(x,",").concat(x,",0,0,").concat(d,",").concat(e+n,",").concat(t+u*x,`
            L `).concat(e+n,",").concat(t+r-u*x,`
            A `).concat(x,",").concat(x,",0,0,").concat(d,",").concat(e+n-f*x,",").concat(t+r,`
            L `).concat(e+f*x,",").concat(t+r,`
            A `).concat(x,",").concat(x,",0,0,").concat(d,",").concat(e,",").concat(t+r-u*x," Z")}else p="M ".concat(e,",").concat(t," h ").concat(n," v ").concat(r," h ").concat(-n," Z");return p},s$={x:0,y:0,width:0,height:0,radius:0,isAnimationActive:!1,isUpdateAnimationActive:!1,animationBegin:0,animationDuration:1500,animationEasing:"ease"},IT=e=>{var t=Sn(e,s$),n=b.useRef(null),[r,o]=b.useState(-1);b.useEffect(()=>{if(n.current&&n.current.getTotalLength)try{var G=n.current.getTotalLength();G&&o(G)}catch{}},[]);var{x:l,y:u,width:f,height:d,radius:p,className:h}=t,{animationEasing:g,animationDuration:y,animationBegin:x,isAnimationActive:A,isUpdateAnimationActive:S}=t,E=b.useRef(f),T=b.useRef(d),k=b.useRef(l),M=b.useRef(u),P=b.useMemo(()=>({x:l,y:u,width:f,height:d,radius:p}),[l,u,f,d,p]),_=vd(P,"rectangle-");if(l!==+l||u!==+u||f!==+f||d!==+d||f===0||d===0)return null;var R=tt("recharts-rectangle",h);if(!S){var N=cn(t),{radius:H}=N,te=Z2(N,n$);return b.createElement("path",Sf({},te,{radius:typeof p=="number"?p:void 0,className:R,d:Q2(l,u,f,d,p)}))}var re=E.current,K=T.current,V=k.current,ue=M.current,fe="0px ".concat(r===-1?1:r,"px"),ge="".concat(r,"px 0px"),$=$T(["strokeDasharray"],y,typeof g=="string"?g:void 0);return b.createElement(gd,{animationId:_,key:_,canBegin:r>0,duration:y,easing:g,isActive:S,begin:x},G=>{var ie=Tt(re,f,G),ce=Tt(K,d,G),Se=Tt(V,l,G),Ue=Tt(ue,u,G);n.current&&(E.current=ie,T.current=ce,k.current=Se,M.current=Ue);var we;A?G>0?we={transition:$,strokeDasharray:ge}:we={strokeDasharray:fe}:we={strokeDasharray:ge};var Me=cn(t),{radius:Le}=Me,Ie=Z2(Me,r$);return b.createElement("path",Sf({},Ie,{radius:typeof p=="number"?p:void 0,className:R,d:Q2(Se,Ue,ie,ce,p),ref:n,style:W2(W2({},we),t.style)}))})};function qT(e){var{cx:t,cy:n,radius:r,startAngle:o,endAngle:l}=e,u=Wt(t,n,r,o),f=Wt(t,n,r,l);return{points:[u,f],cx:t,cy:n,radius:r,startAngle:o,endAngle:l}}function wv(){return wv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},wv.apply(null,arguments)}var u$=(e,t)=>{var n=xn(t-e),r=Math.min(Math.abs(t-e),359.999);return n*r},Dc=e=>{var{cx:t,cy:n,radius:r,angle:o,sign:l,isExternal:u,cornerRadius:f,cornerIsExternal:d}=e,p=f*(u?1:-1)+r,h=Math.asin(f/p)/yf,g=d?o:o+l*h,y=Wt(t,n,p,g),x=Wt(t,n,r,g),A=d?o-l*h:o,S=Wt(t,n,p*Math.cos(h*yf),A);return{center:y,circleTangency:x,lineTangency:S,theta:h}},HT=e=>{var{cx:t,cy:n,innerRadius:r,outerRadius:o,startAngle:l,endAngle:u}=e,f=u$(l,u),d=l+f,p=Wt(t,n,o,l),h=Wt(t,n,o,d),g="M ".concat(p.x,",").concat(p.y,`
    A `).concat(o,",").concat(o,`,0,
    `).concat(+(Math.abs(f)>180),",").concat(+(l>d),`,
    `).concat(h.x,",").concat(h.y,`
  `);if(r>0){var y=Wt(t,n,r,l),x=Wt(t,n,r,d);g+="L ".concat(x.x,",").concat(x.y,`
            A `).concat(r,",").concat(r,`,0,
            `).concat(+(Math.abs(f)>180),",").concat(+(l<=d),`,
            `).concat(y.x,",").concat(y.y," Z")}else g+="L ".concat(t,",").concat(n," Z");return g},c$=e=>{var{cx:t,cy:n,innerRadius:r,outerRadius:o,cornerRadius:l,forceCornerRadius:u,cornerIsExternal:f,startAngle:d,endAngle:p}=e,h=xn(p-d),{circleTangency:g,lineTangency:y,theta:x}=Dc({cx:t,cy:n,radius:o,angle:d,sign:h,cornerRadius:l,cornerIsExternal:f}),{circleTangency:A,lineTangency:S,theta:E}=Dc({cx:t,cy:n,radius:o,angle:p,sign:-h,cornerRadius:l,cornerIsExternal:f}),T=f?Math.abs(d-p):Math.abs(d-p)-x-E;if(T<0)return u?"M ".concat(y.x,",").concat(y.y,`
        a`).concat(l,",").concat(l,",0,0,1,").concat(l*2,`,0
        a`).concat(l,",").concat(l,",0,0,1,").concat(-l*2,`,0
      `):HT({cx:t,cy:n,innerRadius:r,outerRadius:o,startAngle:d,endAngle:p});var k="M ".concat(y.x,",").concat(y.y,`
    A`).concat(l,",").concat(l,",0,0,").concat(+(h<0),",").concat(g.x,",").concat(g.y,`
    A`).concat(o,",").concat(o,",0,").concat(+(T>180),",").concat(+(h<0),",").concat(A.x,",").concat(A.y,`
    A`).concat(l,",").concat(l,",0,0,").concat(+(h<0),",").concat(S.x,",").concat(S.y,`
  `);if(r>0){var{circleTangency:M,lineTangency:P,theta:_}=Dc({cx:t,cy:n,radius:r,angle:d,sign:h,isExternal:!0,cornerRadius:l,cornerIsExternal:f}),{circleTangency:R,lineTangency:N,theta:H}=Dc({cx:t,cy:n,radius:r,angle:p,sign:-h,isExternal:!0,cornerRadius:l,cornerIsExternal:f}),te=f?Math.abs(d-p):Math.abs(d-p)-_-H;if(te<0&&l===0)return"".concat(k,"L").concat(t,",").concat(n,"Z");k+="L".concat(N.x,",").concat(N.y,`
      A`).concat(l,",").concat(l,",0,0,").concat(+(h<0),",").concat(R.x,",").concat(R.y,`
      A`).concat(r,",").concat(r,",0,").concat(+(te>180),",").concat(+(h>0),",").concat(M.x,",").concat(M.y,`
      A`).concat(l,",").concat(l,",0,0,").concat(+(h<0),",").concat(P.x,",").concat(P.y,"Z")}else k+="L".concat(t,",").concat(n,"Z");return k},f$={cx:0,cy:0,innerRadius:0,outerRadius:0,startAngle:0,endAngle:0,cornerRadius:0,forceCornerRadius:!1,cornerIsExternal:!1},YT=e=>{var t=Sn(e,f$),{cx:n,cy:r,innerRadius:o,outerRadius:l,cornerRadius:u,forceCornerRadius:f,cornerIsExternal:d,startAngle:p,endAngle:h,className:g}=t;if(l<o||p===h)return null;var y=tt("recharts-sector",g),x=l-o,A=yr(u,x,0,!0),S;return A>0&&Math.abs(p-h)<360?S=c$({cx:n,cy:r,innerRadius:o,outerRadius:l,cornerRadius:Math.min(A,x/2),forceCornerRadius:f,cornerIsExternal:d,startAngle:p,endAngle:h}):S=HT({cx:n,cy:r,innerRadius:o,outerRadius:l,startAngle:p,endAngle:h}),b.createElement("path",wv({},cn(t),{className:y,d:S}))};function d$(e,t,n){var r,o,l,u;if(e==="horizontal")r=t.x,l=r,o=n.top,u=n.top+n.height;else if(e==="vertical")o=t.y,u=o,r=n.left,l=n.left+n.width;else if(t.cx!=null&&t.cy!=null)if(e==="centric"){var{cx:f,cy:d,innerRadius:p,outerRadius:h,angle:g}=t,y=Wt(f,d,p,g),x=Wt(f,d,h,g);r=y.x,o=y.y,l=x.x,u=x.y}else return qT(t);return[{x:r,y:o},{x:l,y:u}]}var hg={},mg={},gg={},J2;function p$(){return J2||(J2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Vj();function n(r){return t.isSymbol(r)?NaN:Number(r)}e.toNumber=n})(gg)),gg}var eE;function h$(){return eE||(eE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=p$();function n(r){return r?(r=t.toNumber(r),r===1/0||r===-1/0?(r<0?-1:1)*Number.MAX_VALUE:r===r?r:0):r===0?r:0}e.toFinite=n})(mg)),mg}var tE;function m$(){return tE||(tE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Fj(),n=h$();function r(o,l,u){u&&typeof u!="number"&&t.isIterateeCall(o,l,u)&&(l=u=void 0),o=n.toFinite(o),l===void 0?(l=o,o=0):l=n.toFinite(l),u=u===void 0?o<l?1:-1:n.toFinite(u);const f=Math.max(Math.ceil((l-o)/(u||1)),0),d=new Array(f);for(let p=0;p<f;p++)d[p]=o,o+=u;return d}e.range=r})(hg)),hg}var vg,nE;function g$(){return nE||(nE=1,vg=m$().range),vg}var v$=g$();const KT=ti(v$);function Wa(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function y$(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function R0(e){let t,n,r;e.length!==2?(t=Wa,n=(f,d)=>Wa(e(f),d),r=(f,d)=>e(f)-d):(t=e===Wa||e===y$?e:b$,n=e,r=e);function o(f,d,p=0,h=f.length){if(p<h){if(t(d,d)!==0)return h;do{const g=p+h>>>1;n(f[g],d)<0?p=g+1:h=g}while(p<h)}return p}function l(f,d,p=0,h=f.length){if(p<h){if(t(d,d)!==0)return h;do{const g=p+h>>>1;n(f[g],d)<=0?p=g+1:h=g}while(p<h)}return p}function u(f,d,p=0,h=f.length){const g=o(f,d,p,h-1);return g>p&&r(f[g-1],d)>-r(f[g],d)?g-1:g}return{left:o,center:u,right:l}}function b$(){return 0}function GT(e){return e===null?NaN:+e}function*x$(e,t){for(let n of e)n!=null&&(n=+n)>=n&&(yield n)}const w$=R0(Wa),Ks=w$.right;R0(GT).center;class rE extends Map{constructor(t,n=A$){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),t!=null)for(const[r,o]of t)this.set(r,o)}get(t){return super.get(aE(this,t))}has(t){return super.has(aE(this,t))}set(t,n){return super.set(S$(this,t),n)}delete(t){return super.delete(E$(this,t))}}function aE({_intern:e,_key:t},n){const r=t(n);return e.has(r)?e.get(r):n}function S$({_intern:e,_key:t},n){const r=t(n);return e.has(r)?e.get(r):(e.set(r,n),n)}function E$({_intern:e,_key:t},n){const r=t(n);return e.has(r)&&(n=e.get(r),e.delete(r)),n}function A$(e){return e!==null&&typeof e=="object"?e.valueOf():e}function O$(e=Wa){if(e===Wa)return XT;if(typeof e!="function")throw new TypeError("compare is not a function");return(t,n)=>{const r=e(t,n);return r||r===0?r:(e(n,n)===0)-(e(t,t)===0)}}function XT(e,t){return(e==null||!(e>=e))-(t==null||!(t>=t))||(e<t?-1:e>t?1:0)}const j$=Math.sqrt(50),T$=Math.sqrt(10),C$=Math.sqrt(2);function Ef(e,t,n){const r=(t-e)/Math.max(0,n),o=Math.floor(Math.log10(r)),l=r/Math.pow(10,o),u=l>=j$?10:l>=T$?5:l>=C$?2:1;let f,d,p;return o<0?(p=Math.pow(10,-o)/u,f=Math.round(e*p),d=Math.round(t*p),f/p<e&&++f,d/p>t&&--d,p=-p):(p=Math.pow(10,o)*u,f=Math.round(e/p),d=Math.round(t/p),f*p<e&&++f,d*p>t&&--d),d<f&&.5<=n&&n<2?Ef(e,t,n*2):[f,d,p]}function Sv(e,t,n){if(t=+t,e=+e,n=+n,!(n>0))return[];if(e===t)return[e];const r=t<e,[o,l,u]=r?Ef(t,e,n):Ef(e,t,n);if(!(l>=o))return[];const f=l-o+1,d=new Array(f);if(r)if(u<0)for(let p=0;p<f;++p)d[p]=(l-p)/-u;else for(let p=0;p<f;++p)d[p]=(l-p)*u;else if(u<0)for(let p=0;p<f;++p)d[p]=(o+p)/-u;else for(let p=0;p<f;++p)d[p]=(o+p)*u;return d}function Ev(e,t,n){return t=+t,e=+e,n=+n,Ef(e,t,n)[2]}function Av(e,t,n){t=+t,e=+e,n=+n;const r=t<e,o=r?Ev(t,e,n):Ev(e,t,n);return(r?-1:1)*(o<0?1/-o:o)}function iE(e,t){let n;for(const r of e)r!=null&&(n<r||n===void 0&&r>=r)&&(n=r);return n}function oE(e,t){let n;for(const r of e)r!=null&&(n>r||n===void 0&&r>=r)&&(n=r);return n}function VT(e,t,n=0,r=1/0,o){if(t=Math.floor(t),n=Math.floor(Math.max(0,n)),r=Math.floor(Math.min(e.length-1,r)),!(n<=t&&t<=r))return e;for(o=o===void 0?XT:O$(o);r>n;){if(r-n>600){const d=r-n+1,p=t-n+1,h=Math.log(d),g=.5*Math.exp(2*h/3),y=.5*Math.sqrt(h*g*(d-g)/d)*(p-d/2<0?-1:1),x=Math.max(n,Math.floor(t-p*g/d+y)),A=Math.min(r,Math.floor(t+(d-p)*g/d+y));VT(e,t,x,A,o)}const l=e[t];let u=n,f=r;for(hs(e,n,t),o(e[r],l)>0&&hs(e,n,r);u<f;){for(hs(e,u,f),++u,--f;o(e[u],l)<0;)++u;for(;o(e[f],l)>0;)--f}o(e[n],l)===0?hs(e,n,f):(++f,hs(e,f,r)),f<=t&&(n=f+1),t<=f&&(r=f-1)}return e}function hs(e,t,n){const r=e[t];e[t]=e[n],e[n]=r}function k$(e,t,n){if(e=Float64Array.from(x$(e)),!(!(r=e.length)||isNaN(t=+t))){if(t<=0||r<2)return oE(e);if(t>=1)return iE(e);var r,o=(r-1)*t,l=Math.floor(o),u=iE(VT(e,l).subarray(0,l+1)),f=oE(e.subarray(l+1));return u+(f-u)*(o-l)}}function M$(e,t,n=GT){if(!(!(r=e.length)||isNaN(t=+t))){if(t<=0||r<2)return+n(e[0],0,e);if(t>=1)return+n(e[r-1],r-1,e);var r,o=(r-1)*t,l=Math.floor(o),u=+n(e[l],l,e),f=+n(e[l+1],l+1,e);return u+(f-u)*(o-l)}}function _$(e,t,n){e=+e,t=+t,n=(o=arguments.length)<2?(t=e,e=0,1):o<3?1:+n;for(var r=-1,o=Math.max(0,Math.ceil((t-e)/n))|0,l=new Array(o);++r<o;)l[r]=e+r*n;return l}function ir(e,t){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(t).domain(e);break}return this}function va(e,t){switch(arguments.length){case 0:break;case 1:{typeof e=="function"?this.interpolator(e):this.range(e);break}default:{this.domain(e),typeof t=="function"?this.interpolator(t):this.range(t);break}}return this}const Ov=Symbol("implicit");function N0(){var e=new rE,t=[],n=[],r=Ov;function o(l){let u=e.get(l);if(u===void 0){if(r!==Ov)return r;e.set(l,u=t.push(l)-1)}return n[u%n.length]}return o.domain=function(l){if(!arguments.length)return t.slice();t=[],e=new rE;for(const u of l)e.has(u)||e.set(u,t.push(u)-1);return o},o.range=function(l){return arguments.length?(n=Array.from(l),o):n.slice()},o.unknown=function(l){return arguments.length?(r=l,o):r},o.copy=function(){return N0(t,n).unknown(r)},ir.apply(o,arguments),o}function $0(){var e=N0().unknown(void 0),t=e.domain,n=e.range,r=0,o=1,l,u,f=!1,d=0,p=0,h=.5;delete e.unknown;function g(){var y=t().length,x=o<r,A=x?o:r,S=x?r:o;l=(S-A)/Math.max(1,y-d+p*2),f&&(l=Math.floor(l)),A+=(S-A-l*(y-d))*h,u=l*(1-d),f&&(A=Math.round(A),u=Math.round(u));var E=_$(y).map(function(T){return A+l*T});return n(x?E.reverse():E)}return e.domain=function(y){return arguments.length?(t(y),g()):t()},e.range=function(y){return arguments.length?([r,o]=y,r=+r,o=+o,g()):[r,o]},e.rangeRound=function(y){return[r,o]=y,r=+r,o=+o,f=!0,g()},e.bandwidth=function(){return u},e.step=function(){return l},e.round=function(y){return arguments.length?(f=!!y,g()):f},e.padding=function(y){return arguments.length?(d=Math.min(1,p=+y),g()):d},e.paddingInner=function(y){return arguments.length?(d=Math.min(1,y),g()):d},e.paddingOuter=function(y){return arguments.length?(p=+y,g()):p},e.align=function(y){return arguments.length?(h=Math.max(0,Math.min(1,y)),g()):h},e.copy=function(){return $0(t(),[r,o]).round(f).paddingInner(d).paddingOuter(p).align(h)},ir.apply(g(),arguments)}function FT(e){var t=e.copy;return e.padding=e.paddingOuter,delete e.paddingInner,delete e.paddingOuter,e.copy=function(){return FT(t())},e}function P$(){return FT($0.apply(null,arguments).paddingInner(1))}function L0(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function WT(e,t){var n=Object.create(e.prototype);for(var r in t)n[r]=t[r];return n}function Gs(){}var Ps=.7,Af=1/Ps,qo="\\s*([+-]?\\d+)\\s*",Ds="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",_r="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",D$=/^#([0-9a-f]{3,8})$/,z$=new RegExp(`^rgb\\(${qo},${qo},${qo}\\)$`),R$=new RegExp(`^rgb\\(${_r},${_r},${_r}\\)$`),N$=new RegExp(`^rgba\\(${qo},${qo},${qo},${Ds}\\)$`),$$=new RegExp(`^rgba\\(${_r},${_r},${_r},${Ds}\\)$`),L$=new RegExp(`^hsl\\(${Ds},${_r},${_r}\\)$`),B$=new RegExp(`^hsla\\(${Ds},${_r},${_r},${Ds}\\)$`),lE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};L0(Gs,zs,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:sE,formatHex:sE,formatHex8:U$,formatHsl:I$,formatRgb:uE,toString:uE});function sE(){return this.rgb().formatHex()}function U$(){return this.rgb().formatHex8()}function I$(){return ZT(this).formatHsl()}function uE(){return this.rgb().formatRgb()}function zs(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=D$.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?cE(t):n===3?new wn(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?zc(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?zc(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=z$.exec(e))?new wn(t[1],t[2],t[3],1):(t=R$.exec(e))?new wn(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=N$.exec(e))?zc(t[1],t[2],t[3],t[4]):(t=$$.exec(e))?zc(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=L$.exec(e))?pE(t[1],t[2]/100,t[3]/100,1):(t=B$.exec(e))?pE(t[1],t[2]/100,t[3]/100,t[4]):lE.hasOwnProperty(e)?cE(lE[e]):e==="transparent"?new wn(NaN,NaN,NaN,0):null}function cE(e){return new wn(e>>16&255,e>>8&255,e&255,1)}function zc(e,t,n,r){return r<=0&&(e=t=n=NaN),new wn(e,t,n,r)}function q$(e){return e instanceof Gs||(e=zs(e)),e?(e=e.rgb(),new wn(e.r,e.g,e.b,e.opacity)):new wn}function jv(e,t,n,r){return arguments.length===1?q$(e):new wn(e,t,n,r??1)}function wn(e,t,n,r){this.r=+e,this.g=+t,this.b=+n,this.opacity=+r}L0(wn,jv,WT(Gs,{brighter(e){return e=e==null?Af:Math.pow(Af,e),new wn(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Ps:Math.pow(Ps,e),new wn(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new wn(Di(this.r),Di(this.g),Di(this.b),Of(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:fE,formatHex:fE,formatHex8:H$,formatRgb:dE,toString:dE}));function fE(){return`#${Ci(this.r)}${Ci(this.g)}${Ci(this.b)}`}function H$(){return`#${Ci(this.r)}${Ci(this.g)}${Ci(this.b)}${Ci((isNaN(this.opacity)?1:this.opacity)*255)}`}function dE(){const e=Of(this.opacity);return`${e===1?"rgb(":"rgba("}${Di(this.r)}, ${Di(this.g)}, ${Di(this.b)}${e===1?")":`, ${e})`}`}function Of(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function Di(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function Ci(e){return e=Di(e),(e<16?"0":"")+e.toString(16)}function pE(e,t,n,r){return r<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new hr(e,t,n,r)}function ZT(e){if(e instanceof hr)return new hr(e.h,e.s,e.l,e.opacity);if(e instanceof Gs||(e=zs(e)),!e)return new hr;if(e instanceof hr)return e;e=e.rgb();var t=e.r/255,n=e.g/255,r=e.b/255,o=Math.min(t,n,r),l=Math.max(t,n,r),u=NaN,f=l-o,d=(l+o)/2;return f?(t===l?u=(n-r)/f+(n<r)*6:n===l?u=(r-t)/f+2:u=(t-n)/f+4,f/=d<.5?l+o:2-l-o,u*=60):f=d>0&&d<1?0:u,new hr(u,f,d,e.opacity)}function Y$(e,t,n,r){return arguments.length===1?ZT(e):new hr(e,t,n,r??1)}function hr(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}L0(hr,Y$,WT(Gs,{brighter(e){return e=e==null?Af:Math.pow(Af,e),new hr(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Ps:Math.pow(Ps,e),new hr(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*t,o=2*n-r;return new wn(yg(e>=240?e-240:e+120,o,r),yg(e,o,r),yg(e<120?e+240:e-120,o,r),this.opacity)},clamp(){return new hr(hE(this.h),Rc(this.s),Rc(this.l),Of(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const e=Of(this.opacity);return`${e===1?"hsl(":"hsla("}${hE(this.h)}, ${Rc(this.s)*100}%, ${Rc(this.l)*100}%${e===1?")":`, ${e})`}`}}));function hE(e){return e=(e||0)%360,e<0?e+360:e}function Rc(e){return Math.max(0,Math.min(1,e||0))}function yg(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}const B0=e=>()=>e;function K$(e,t){return function(n){return e+n*t}}function G$(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(r){return Math.pow(e+r*t,n)}}function X$(e){return(e=+e)==1?QT:function(t,n){return n-t?G$(t,n,e):B0(isNaN(t)?n:t)}}function QT(e,t){var n=t-e;return n?K$(e,n):B0(isNaN(e)?t:e)}const mE=(function e(t){var n=X$(t);function r(o,l){var u=n((o=jv(o)).r,(l=jv(l)).r),f=n(o.g,l.g),d=n(o.b,l.b),p=QT(o.opacity,l.opacity);return function(h){return o.r=u(h),o.g=f(h),o.b=d(h),o.opacity=p(h),o+""}}return r.gamma=e,r})(1);function V$(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,r=t.slice(),o;return function(l){for(o=0;o<n;++o)r[o]=e[o]*(1-l)+t[o]*l;return r}}function F$(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function W$(e,t){var n=t?t.length:0,r=e?Math.min(n,e.length):0,o=new Array(r),l=new Array(n),u;for(u=0;u<r;++u)o[u]=nl(e[u],t[u]);for(;u<n;++u)l[u]=t[u];return function(f){for(u=0;u<r;++u)l[u]=o[u](f);return l}}function Z$(e,t){var n=new Date;return e=+e,t=+t,function(r){return n.setTime(e*(1-r)+t*r),n}}function jf(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function Q$(e,t){var n={},r={},o;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(o in t)o in e?n[o]=nl(e[o],t[o]):r[o]=t[o];return function(l){for(o in n)r[o]=n[o](l);return r}}var Tv=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,bg=new RegExp(Tv.source,"g");function J$(e){return function(){return e}}function eL(e){return function(t){return e(t)+""}}function tL(e,t){var n=Tv.lastIndex=bg.lastIndex=0,r,o,l,u=-1,f=[],d=[];for(e=e+"",t=t+"";(r=Tv.exec(e))&&(o=bg.exec(t));)(l=o.index)>n&&(l=t.slice(n,l),f[u]?f[u]+=l:f[++u]=l),(r=r[0])===(o=o[0])?f[u]?f[u]+=o:f[++u]=o:(f[++u]=null,d.push({i:u,x:jf(r,o)})),n=bg.lastIndex;return n<t.length&&(l=t.slice(n),f[u]?f[u]+=l:f[++u]=l),f.length<2?d[0]?eL(d[0].x):J$(t):(t=d.length,function(p){for(var h=0,g;h<t;++h)f[(g=d[h]).i]=g.x(p);return f.join("")})}function nl(e,t){var n=typeof t,r;return t==null||n==="boolean"?B0(t):(n==="number"?jf:n==="string"?(r=zs(t))?(t=r,mE):tL:t instanceof zs?mE:t instanceof Date?Z$:F$(t)?V$:Array.isArray(t)?W$:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?Q$:jf)(e,t)}function U0(e,t){return e=+e,t=+t,function(n){return Math.round(e*(1-n)+t*n)}}function nL(e,t){t===void 0&&(t=e,e=nl);for(var n=0,r=t.length-1,o=t[0],l=new Array(r<0?0:r);n<r;)l[n]=e(o,o=t[++n]);return function(u){var f=Math.max(0,Math.min(r-1,Math.floor(u*=r)));return l[f](u-f)}}function rL(e){return function(){return e}}function Tf(e){return+e}var gE=[0,1];function un(e){return e}function Cv(e,t){return(t-=e=+e)?function(n){return(n-e)/t}:rL(isNaN(t)?NaN:.5)}function aL(e,t){var n;return e>t&&(n=e,e=t,t=n),function(r){return Math.max(e,Math.min(t,r))}}function iL(e,t,n){var r=e[0],o=e[1],l=t[0],u=t[1];return o<r?(r=Cv(o,r),l=n(u,l)):(r=Cv(r,o),l=n(l,u)),function(f){return l(r(f))}}function oL(e,t,n){var r=Math.min(e.length,t.length)-1,o=new Array(r),l=new Array(r),u=-1;for(e[r]<e[0]&&(e=e.slice().reverse(),t=t.slice().reverse());++u<r;)o[u]=Cv(e[u],e[u+1]),l[u]=n(t[u],t[u+1]);return function(f){var d=Ks(e,f,1,r)-1;return l[d](o[d](f))}}function Xs(e,t){return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())}function yd(){var e=gE,t=gE,n=nl,r,o,l,u=un,f,d,p;function h(){var y=Math.min(e.length,t.length);return u!==un&&(u=aL(e[0],e[y-1])),f=y>2?oL:iL,d=p=null,g}function g(y){return y==null||isNaN(y=+y)?l:(d||(d=f(e.map(r),t,n)))(r(u(y)))}return g.invert=function(y){return u(o((p||(p=f(t,e.map(r),jf)))(y)))},g.domain=function(y){return arguments.length?(e=Array.from(y,Tf),h()):e.slice()},g.range=function(y){return arguments.length?(t=Array.from(y),h()):t.slice()},g.rangeRound=function(y){return t=Array.from(y),n=U0,h()},g.clamp=function(y){return arguments.length?(u=y?!0:un,h()):u!==un},g.interpolate=function(y){return arguments.length?(n=y,h()):n},g.unknown=function(y){return arguments.length?(l=y,g):l},function(y,x){return r=y,o=x,h()}}function I0(){return yd()(un,un)}function lL(e){return Math.abs(e=Math.round(e))>=1e21?e.toLocaleString("en").replace(/,/g,""):e.toString(10)}function Cf(e,t){if((n=(e=t?e.toExponential(t-1):e.toExponential()).indexOf("e"))<0)return null;var n,r=e.slice(0,n);return[r.length>1?r[0]+r.slice(2):r,+e.slice(n+1)]}function Fo(e){return e=Cf(Math.abs(e)),e?e[1]:NaN}function sL(e,t){return function(n,r){for(var o=n.length,l=[],u=0,f=e[0],d=0;o>0&&f>0&&(d+f+1>r&&(f=Math.max(1,r-d)),l.push(n.substring(o-=f,o+f)),!((d+=f+1)>r));)f=e[u=(u+1)%e.length];return l.reverse().join(t)}}function uL(e){return function(t){return t.replace(/[0-9]/g,function(n){return e[+n]})}}var cL=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function Rs(e){if(!(t=cL.exec(e)))throw new Error("invalid format: "+e);var t;return new q0({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}Rs.prototype=q0.prototype;function q0(e){this.fill=e.fill===void 0?" ":e.fill+"",this.align=e.align===void 0?">":e.align+"",this.sign=e.sign===void 0?"-":e.sign+"",this.symbol=e.symbol===void 0?"":e.symbol+"",this.zero=!!e.zero,this.width=e.width===void 0?void 0:+e.width,this.comma=!!e.comma,this.precision=e.precision===void 0?void 0:+e.precision,this.trim=!!e.trim,this.type=e.type===void 0?"":e.type+""}q0.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function fL(e){e:for(var t=e.length,n=1,r=-1,o;n<t;++n)switch(e[n]){case".":r=o=n;break;case"0":r===0&&(r=n),o=n;break;default:if(!+e[n])break e;r>0&&(r=0);break}return r>0?e.slice(0,r)+e.slice(o+1):e}var JT;function dL(e,t){var n=Cf(e,t);if(!n)return e+"";var r=n[0],o=n[1],l=o-(JT=Math.max(-8,Math.min(8,Math.floor(o/3)))*3)+1,u=r.length;return l===u?r:l>u?r+new Array(l-u+1).join("0"):l>0?r.slice(0,l)+"."+r.slice(l):"0."+new Array(1-l).join("0")+Cf(e,Math.max(0,t+l-1))[0]}function vE(e,t){var n=Cf(e,t);if(!n)return e+"";var r=n[0],o=n[1];return o<0?"0."+new Array(-o).join("0")+r:r.length>o+1?r.slice(0,o+1)+"."+r.slice(o+1):r+new Array(o-r.length+2).join("0")}const yE={"%":(e,t)=>(e*100).toFixed(t),b:e=>Math.round(e).toString(2),c:e=>e+"",d:lL,e:(e,t)=>e.toExponential(t),f:(e,t)=>e.toFixed(t),g:(e,t)=>e.toPrecision(t),o:e=>Math.round(e).toString(8),p:(e,t)=>vE(e*100,t),r:vE,s:dL,X:e=>Math.round(e).toString(16).toUpperCase(),x:e=>Math.round(e).toString(16)};function bE(e){return e}var xE=Array.prototype.map,wE=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function pL(e){var t=e.grouping===void 0||e.thousands===void 0?bE:sL(xE.call(e.grouping,Number),e.thousands+""),n=e.currency===void 0?"":e.currency[0]+"",r=e.currency===void 0?"":e.currency[1]+"",o=e.decimal===void 0?".":e.decimal+"",l=e.numerals===void 0?bE:uL(xE.call(e.numerals,String)),u=e.percent===void 0?"%":e.percent+"",f=e.minus===void 0?"−":e.minus+"",d=e.nan===void 0?"NaN":e.nan+"";function p(g){g=Rs(g);var y=g.fill,x=g.align,A=g.sign,S=g.symbol,E=g.zero,T=g.width,k=g.comma,M=g.precision,P=g.trim,_=g.type;_==="n"?(k=!0,_="g"):yE[_]||(M===void 0&&(M=12),P=!0,_="g"),(E||y==="0"&&x==="=")&&(E=!0,y="0",x="=");var R=S==="$"?n:S==="#"&&/[boxX]/.test(_)?"0"+_.toLowerCase():"",N=S==="$"?r:/[%p]/.test(_)?u:"",H=yE[_],te=/[defgprs%]/.test(_);M=M===void 0?6:/[gprs]/.test(_)?Math.max(1,Math.min(21,M)):Math.max(0,Math.min(20,M));function re(K){var V=R,ue=N,fe,ge,$;if(_==="c")ue=H(K)+ue,K="";else{K=+K;var G=K<0||1/K<0;if(K=isNaN(K)?d:H(Math.abs(K),M),P&&(K=fL(K)),G&&+K==0&&A!=="+"&&(G=!1),V=(G?A==="("?A:f:A==="-"||A==="("?"":A)+V,ue=(_==="s"?wE[8+JT/3]:"")+ue+(G&&A==="("?")":""),te){for(fe=-1,ge=K.length;++fe<ge;)if($=K.charCodeAt(fe),48>$||$>57){ue=($===46?o+K.slice(fe+1):K.slice(fe))+ue,K=K.slice(0,fe);break}}}k&&!E&&(K=t(K,1/0));var ie=V.length+K.length+ue.length,ce=ie<T?new Array(T-ie+1).join(y):"";switch(k&&E&&(K=t(ce+K,ce.length?T-ue.length:1/0),ce=""),x){case"<":K=V+K+ue+ce;break;case"=":K=V+ce+K+ue;break;case"^":K=ce.slice(0,ie=ce.length>>1)+V+K+ue+ce.slice(ie);break;default:K=ce+V+K+ue;break}return l(K)}return re.toString=function(){return g+""},re}function h(g,y){var x=p((g=Rs(g),g.type="f",g)),A=Math.max(-8,Math.min(8,Math.floor(Fo(y)/3)))*3,S=Math.pow(10,-A),E=wE[8+A/3];return function(T){return x(S*T)+E}}return{format:p,formatPrefix:h}}var Nc,H0,eC;hL({thousands:",",grouping:[3],currency:["$",""]});function hL(e){return Nc=pL(e),H0=Nc.format,eC=Nc.formatPrefix,Nc}function mL(e){return Math.max(0,-Fo(Math.abs(e)))}function gL(e,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(Fo(t)/3)))*3-Fo(Math.abs(e)))}function vL(e,t){return e=Math.abs(e),t=Math.abs(t)-e,Math.max(0,Fo(t)-Fo(e))+1}function tC(e,t,n,r){var o=Av(e,t,n),l;switch(r=Rs(r??",f"),r.type){case"s":{var u=Math.max(Math.abs(e),Math.abs(t));return r.precision==null&&!isNaN(l=gL(o,u))&&(r.precision=l),eC(r,u)}case"":case"e":case"g":case"p":case"r":{r.precision==null&&!isNaN(l=vL(o,Math.max(Math.abs(e),Math.abs(t))))&&(r.precision=l-(r.type==="e"));break}case"f":case"%":{r.precision==null&&!isNaN(l=mL(o))&&(r.precision=l-(r.type==="%")*2);break}}return H0(r)}function ai(e){var t=e.domain;return e.ticks=function(n){var r=t();return Sv(r[0],r[r.length-1],n??10)},e.tickFormat=function(n,r){var o=t();return tC(o[0],o[o.length-1],n??10,r)},e.nice=function(n){n==null&&(n=10);var r=t(),o=0,l=r.length-1,u=r[o],f=r[l],d,p,h=10;for(f<u&&(p=u,u=f,f=p,p=o,o=l,l=p);h-- >0;){if(p=Ev(u,f,n),p===d)return r[o]=u,r[l]=f,t(r);if(p>0)u=Math.floor(u/p)*p,f=Math.ceil(f/p)*p;else if(p<0)u=Math.ceil(u*p)/p,f=Math.floor(f*p)/p;else break;d=p}return e},e}function nC(){var e=I0();return e.copy=function(){return Xs(e,nC())},ir.apply(e,arguments),ai(e)}function rC(e){var t;function n(r){return r==null||isNaN(r=+r)?t:r}return n.invert=n,n.domain=n.range=function(r){return arguments.length?(e=Array.from(r,Tf),n):e.slice()},n.unknown=function(r){return arguments.length?(t=r,n):t},n.copy=function(){return rC(e).unknown(t)},e=arguments.length?Array.from(e,Tf):[0,1],ai(n)}function aC(e,t){e=e.slice();var n=0,r=e.length-1,o=e[n],l=e[r],u;return l<o&&(u=n,n=r,r=u,u=o,o=l,l=u),e[n]=t.floor(o),e[r]=t.ceil(l),e}function SE(e){return Math.log(e)}function EE(e){return Math.exp(e)}function yL(e){return-Math.log(-e)}function bL(e){return-Math.exp(-e)}function xL(e){return isFinite(e)?+("1e"+e):e<0?0:e}function wL(e){return e===10?xL:e===Math.E?Math.exp:t=>Math.pow(e,t)}function SL(e){return e===Math.E?Math.log:e===10&&Math.log10||e===2&&Math.log2||(e=Math.log(e),t=>Math.log(t)/e)}function AE(e){return(t,n)=>-e(-t,n)}function Y0(e){const t=e(SE,EE),n=t.domain;let r=10,o,l;function u(){return o=SL(r),l=wL(r),n()[0]<0?(o=AE(o),l=AE(l),e(yL,bL)):e(SE,EE),t}return t.base=function(f){return arguments.length?(r=+f,u()):r},t.domain=function(f){return arguments.length?(n(f),u()):n()},t.ticks=f=>{const d=n();let p=d[0],h=d[d.length-1];const g=h<p;g&&([p,h]=[h,p]);let y=o(p),x=o(h),A,S;const E=f==null?10:+f;let T=[];if(!(r%1)&&x-y<E){if(y=Math.floor(y),x=Math.ceil(x),p>0){for(;y<=x;++y)for(A=1;A<r;++A)if(S=y<0?A/l(-y):A*l(y),!(S<p)){if(S>h)break;T.push(S)}}else for(;y<=x;++y)for(A=r-1;A>=1;--A)if(S=y>0?A/l(-y):A*l(y),!(S<p)){if(S>h)break;T.push(S)}T.length*2<E&&(T=Sv(p,h,E))}else T=Sv(y,x,Math.min(x-y,E)).map(l);return g?T.reverse():T},t.tickFormat=(f,d)=>{if(f==null&&(f=10),d==null&&(d=r===10?"s":","),typeof d!="function"&&(!(r%1)&&(d=Rs(d)).precision==null&&(d.trim=!0),d=H0(d)),f===1/0)return d;const p=Math.max(1,r*f/t.ticks().length);return h=>{let g=h/l(Math.round(o(h)));return g*r<r-.5&&(g*=r),g<=p?d(h):""}},t.nice=()=>n(aC(n(),{floor:f=>l(Math.floor(o(f))),ceil:f=>l(Math.ceil(o(f)))})),t}function iC(){const e=Y0(yd()).domain([1,10]);return e.copy=()=>Xs(e,iC()).base(e.base()),ir.apply(e,arguments),e}function OE(e){return function(t){return Math.sign(t)*Math.log1p(Math.abs(t/e))}}function jE(e){return function(t){return Math.sign(t)*Math.expm1(Math.abs(t))*e}}function K0(e){var t=1,n=e(OE(t),jE(t));return n.constant=function(r){return arguments.length?e(OE(t=+r),jE(t)):t},ai(n)}function oC(){var e=K0(yd());return e.copy=function(){return Xs(e,oC()).constant(e.constant())},ir.apply(e,arguments)}function TE(e){return function(t){return t<0?-Math.pow(-t,e):Math.pow(t,e)}}function EL(e){return e<0?-Math.sqrt(-e):Math.sqrt(e)}function AL(e){return e<0?-e*e:e*e}function G0(e){var t=e(un,un),n=1;function r(){return n===1?e(un,un):n===.5?e(EL,AL):e(TE(n),TE(1/n))}return t.exponent=function(o){return arguments.length?(n=+o,r()):n},ai(t)}function X0(){var e=G0(yd());return e.copy=function(){return Xs(e,X0()).exponent(e.exponent())},ir.apply(e,arguments),e}function OL(){return X0.apply(null,arguments).exponent(.5)}function CE(e){return Math.sign(e)*e*e}function jL(e){return Math.sign(e)*Math.sqrt(Math.abs(e))}function lC(){var e=I0(),t=[0,1],n=!1,r;function o(l){var u=jL(e(l));return isNaN(u)?r:n?Math.round(u):u}return o.invert=function(l){return e.invert(CE(l))},o.domain=function(l){return arguments.length?(e.domain(l),o):e.domain()},o.range=function(l){return arguments.length?(e.range((t=Array.from(l,Tf)).map(CE)),o):t.slice()},o.rangeRound=function(l){return o.range(l).round(!0)},o.round=function(l){return arguments.length?(n=!!l,o):n},o.clamp=function(l){return arguments.length?(e.clamp(l),o):e.clamp()},o.unknown=function(l){return arguments.length?(r=l,o):r},o.copy=function(){return lC(e.domain(),t).round(n).clamp(e.clamp()).unknown(r)},ir.apply(o,arguments),ai(o)}function sC(){var e=[],t=[],n=[],r;function o(){var u=0,f=Math.max(1,t.length);for(n=new Array(f-1);++u<f;)n[u-1]=M$(e,u/f);return l}function l(u){return u==null||isNaN(u=+u)?r:t[Ks(n,u)]}return l.invertExtent=function(u){var f=t.indexOf(u);return f<0?[NaN,NaN]:[f>0?n[f-1]:e[0],f<n.length?n[f]:e[e.length-1]]},l.domain=function(u){if(!arguments.length)return e.slice();e=[];for(let f of u)f!=null&&!isNaN(f=+f)&&e.push(f);return e.sort(Wa),o()},l.range=function(u){return arguments.length?(t=Array.from(u),o()):t.slice()},l.unknown=function(u){return arguments.length?(r=u,l):r},l.quantiles=function(){return n.slice()},l.copy=function(){return sC().domain(e).range(t).unknown(r)},ir.apply(l,arguments)}function uC(){var e=0,t=1,n=1,r=[.5],o=[0,1],l;function u(d){return d!=null&&d<=d?o[Ks(r,d,0,n)]:l}function f(){var d=-1;for(r=new Array(n);++d<n;)r[d]=((d+1)*t-(d-n)*e)/(n+1);return u}return u.domain=function(d){return arguments.length?([e,t]=d,e=+e,t=+t,f()):[e,t]},u.range=function(d){return arguments.length?(n=(o=Array.from(d)).length-1,f()):o.slice()},u.invertExtent=function(d){var p=o.indexOf(d);return p<0?[NaN,NaN]:p<1?[e,r[0]]:p>=n?[r[n-1],t]:[r[p-1],r[p]]},u.unknown=function(d){return arguments.length&&(l=d),u},u.thresholds=function(){return r.slice()},u.copy=function(){return uC().domain([e,t]).range(o).unknown(l)},ir.apply(ai(u),arguments)}function cC(){var e=[.5],t=[0,1],n,r=1;function o(l){return l!=null&&l<=l?t[Ks(e,l,0,r)]:n}return o.domain=function(l){return arguments.length?(e=Array.from(l),r=Math.min(e.length,t.length-1),o):e.slice()},o.range=function(l){return arguments.length?(t=Array.from(l),r=Math.min(e.length,t.length-1),o):t.slice()},o.invertExtent=function(l){var u=t.indexOf(l);return[e[u-1],e[u]]},o.unknown=function(l){return arguments.length?(n=l,o):n},o.copy=function(){return cC().domain(e).range(t).unknown(n)},ir.apply(o,arguments)}const xg=new Date,wg=new Date;function Dt(e,t,n,r){function o(l){return e(l=arguments.length===0?new Date:new Date(+l)),l}return o.floor=l=>(e(l=new Date(+l)),l),o.ceil=l=>(e(l=new Date(l-1)),t(l,1),e(l),l),o.round=l=>{const u=o(l),f=o.ceil(l);return l-u<f-l?u:f},o.offset=(l,u)=>(t(l=new Date(+l),u==null?1:Math.floor(u)),l),o.range=(l,u,f)=>{const d=[];if(l=o.ceil(l),f=f==null?1:Math.floor(f),!(l<u)||!(f>0))return d;let p;do d.push(p=new Date(+l)),t(l,f),e(l);while(p<l&&l<u);return d},o.filter=l=>Dt(u=>{if(u>=u)for(;e(u),!l(u);)u.setTime(u-1)},(u,f)=>{if(u>=u)if(f<0)for(;++f<=0;)for(;t(u,-1),!l(u););else for(;--f>=0;)for(;t(u,1),!l(u););}),n&&(o.count=(l,u)=>(xg.setTime(+l),wg.setTime(+u),e(xg),e(wg),Math.floor(n(xg,wg))),o.every=l=>(l=Math.floor(l),!isFinite(l)||!(l>0)?null:l>1?o.filter(r?u=>r(u)%l===0:u=>o.count(0,u)%l===0):o)),o}const kf=Dt(()=>{},(e,t)=>{e.setTime(+e+t)},(e,t)=>t-e);kf.every=e=>(e=Math.floor(e),!isFinite(e)||!(e>0)?null:e>1?Dt(t=>{t.setTime(Math.floor(t/e)*e)},(t,n)=>{t.setTime(+t+n*e)},(t,n)=>(n-t)/e):kf);kf.range;const ra=1e3,tr=ra*60,aa=tr*60,fa=aa*24,V0=fa*7,kE=fa*30,Sg=fa*365,ki=Dt(e=>{e.setTime(e-e.getMilliseconds())},(e,t)=>{e.setTime(+e+t*ra)},(e,t)=>(t-e)/ra,e=>e.getUTCSeconds());ki.range;const F0=Dt(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*ra)},(e,t)=>{e.setTime(+e+t*tr)},(e,t)=>(t-e)/tr,e=>e.getMinutes());F0.range;const W0=Dt(e=>{e.setUTCSeconds(0,0)},(e,t)=>{e.setTime(+e+t*tr)},(e,t)=>(t-e)/tr,e=>e.getUTCMinutes());W0.range;const Z0=Dt(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*ra-e.getMinutes()*tr)},(e,t)=>{e.setTime(+e+t*aa)},(e,t)=>(t-e)/aa,e=>e.getHours());Z0.range;const Q0=Dt(e=>{e.setUTCMinutes(0,0,0)},(e,t)=>{e.setTime(+e+t*aa)},(e,t)=>(t-e)/aa,e=>e.getUTCHours());Q0.range;const Vs=Dt(e=>e.setHours(0,0,0,0),(e,t)=>e.setDate(e.getDate()+t),(e,t)=>(t-e-(t.getTimezoneOffset()-e.getTimezoneOffset())*tr)/fa,e=>e.getDate()-1);Vs.range;const bd=Dt(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/fa,e=>e.getUTCDate()-1);bd.range;const fC=Dt(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/fa,e=>Math.floor(e/fa));fC.range;function Yi(e){return Dt(t=>{t.setDate(t.getDate()-(t.getDay()+7-e)%7),t.setHours(0,0,0,0)},(t,n)=>{t.setDate(t.getDate()+n*7)},(t,n)=>(n-t-(n.getTimezoneOffset()-t.getTimezoneOffset())*tr)/V0)}const xd=Yi(0),Mf=Yi(1),TL=Yi(2),CL=Yi(3),Wo=Yi(4),kL=Yi(5),ML=Yi(6);xd.range;Mf.range;TL.range;CL.range;Wo.range;kL.range;ML.range;function Ki(e){return Dt(t=>{t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+7-e)%7),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCDate(t.getUTCDate()+n*7)},(t,n)=>(n-t)/V0)}const wd=Ki(0),_f=Ki(1),_L=Ki(2),PL=Ki(3),Zo=Ki(4),DL=Ki(5),zL=Ki(6);wd.range;_f.range;_L.range;PL.range;Zo.range;DL.range;zL.range;const J0=Dt(e=>{e.setDate(1),e.setHours(0,0,0,0)},(e,t)=>{e.setMonth(e.getMonth()+t)},(e,t)=>t.getMonth()-e.getMonth()+(t.getFullYear()-e.getFullYear())*12,e=>e.getMonth());J0.range;const ey=Dt(e=>{e.setUTCDate(1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCMonth(e.getUTCMonth()+t)},(e,t)=>t.getUTCMonth()-e.getUTCMonth()+(t.getUTCFullYear()-e.getUTCFullYear())*12,e=>e.getUTCMonth());ey.range;const da=Dt(e=>{e.setMonth(0,1),e.setHours(0,0,0,0)},(e,t)=>{e.setFullYear(e.getFullYear()+t)},(e,t)=>t.getFullYear()-e.getFullYear(),e=>e.getFullYear());da.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:Dt(t=>{t.setFullYear(Math.floor(t.getFullYear()/e)*e),t.setMonth(0,1),t.setHours(0,0,0,0)},(t,n)=>{t.setFullYear(t.getFullYear()+n*e)});da.range;const pa=Dt(e=>{e.setUTCMonth(0,1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCFullYear(e.getUTCFullYear()+t)},(e,t)=>t.getUTCFullYear()-e.getUTCFullYear(),e=>e.getUTCFullYear());pa.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:Dt(t=>{t.setUTCFullYear(Math.floor(t.getUTCFullYear()/e)*e),t.setUTCMonth(0,1),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCFullYear(t.getUTCFullYear()+n*e)});pa.range;function dC(e,t,n,r,o,l){const u=[[ki,1,ra],[ki,5,5*ra],[ki,15,15*ra],[ki,30,30*ra],[l,1,tr],[l,5,5*tr],[l,15,15*tr],[l,30,30*tr],[o,1,aa],[o,3,3*aa],[o,6,6*aa],[o,12,12*aa],[r,1,fa],[r,2,2*fa],[n,1,V0],[t,1,kE],[t,3,3*kE],[e,1,Sg]];function f(p,h,g){const y=h<p;y&&([p,h]=[h,p]);const x=g&&typeof g.range=="function"?g:d(p,h,g),A=x?x.range(p,+h+1):[];return y?A.reverse():A}function d(p,h,g){const y=Math.abs(h-p)/g,x=R0(([,,E])=>E).right(u,y);if(x===u.length)return e.every(Av(p/Sg,h/Sg,g));if(x===0)return kf.every(Math.max(Av(p,h,g),1));const[A,S]=u[y/u[x-1][2]<u[x][2]/y?x-1:x];return A.every(S)}return[f,d]}const[RL,NL]=dC(pa,ey,wd,fC,Q0,W0),[$L,LL]=dC(da,J0,xd,Vs,Z0,F0);function Eg(e){if(0<=e.y&&e.y<100){var t=new Date(-1,e.m,e.d,e.H,e.M,e.S,e.L);return t.setFullYear(e.y),t}return new Date(e.y,e.m,e.d,e.H,e.M,e.S,e.L)}function Ag(e){if(0<=e.y&&e.y<100){var t=new Date(Date.UTC(-1,e.m,e.d,e.H,e.M,e.S,e.L));return t.setUTCFullYear(e.y),t}return new Date(Date.UTC(e.y,e.m,e.d,e.H,e.M,e.S,e.L))}function ms(e,t,n){return{y:e,m:t,d:n,H:0,M:0,S:0,L:0}}function BL(e){var t=e.dateTime,n=e.date,r=e.time,o=e.periods,l=e.days,u=e.shortDays,f=e.months,d=e.shortMonths,p=gs(o),h=vs(o),g=gs(l),y=vs(l),x=gs(u),A=vs(u),S=gs(f),E=vs(f),T=gs(d),k=vs(d),M={a:G,A:ie,b:ce,B:Se,c:null,d:RE,e:RE,f:s9,g:y9,G:x9,H:i9,I:o9,j:l9,L:pC,m:u9,M:c9,p:Ue,q:we,Q:LE,s:BE,S:f9,u:d9,U:p9,V:h9,w:m9,W:g9,x:null,X:null,y:v9,Y:b9,Z:w9,"%":$E},P={a:Me,A:Le,b:Ie,B:At,c:null,d:NE,e:NE,f:O9,g:R9,G:$9,H:S9,I:E9,j:A9,L:mC,m:j9,M:T9,p:Bn,q:Un,Q:LE,s:BE,S:C9,u:k9,U:M9,V:_9,w:P9,W:D9,x:null,X:null,y:z9,Y:N9,Z:L9,"%":$E},_={a:re,A:K,b:V,B:ue,c:fe,d:DE,e:DE,f:t9,g:PE,G:_E,H:zE,I:zE,j:ZL,L:e9,m:WL,M:QL,p:te,q:FL,Q:r9,s:a9,S:JL,u:YL,U:KL,V:GL,w:HL,W:XL,x:ge,X:$,y:PE,Y:_E,Z:VL,"%":n9};M.x=R(n,M),M.X=R(r,M),M.c=R(t,M),P.x=R(n,P),P.X=R(r,P),P.c=R(t,P);function R(ee,Ce){return function(_e){var ae=[],lt=-1,ze=0,vt=ee.length,xt,mt,X;for(_e instanceof Date||(_e=new Date(+_e));++lt<vt;)ee.charCodeAt(lt)===37&&(ae.push(ee.slice(ze,lt)),(mt=ME[xt=ee.charAt(++lt)])!=null?xt=ee.charAt(++lt):mt=xt==="e"?" ":"0",(X=Ce[xt])&&(xt=X(_e,mt)),ae.push(xt),ze=lt+1);return ae.push(ee.slice(ze,lt)),ae.join("")}}function N(ee,Ce){return function(_e){var ae=ms(1900,void 0,1),lt=H(ae,ee,_e+="",0),ze,vt;if(lt!=_e.length)return null;if("Q"in ae)return new Date(ae.Q);if("s"in ae)return new Date(ae.s*1e3+("L"in ae?ae.L:0));if(Ce&&!("Z"in ae)&&(ae.Z=0),"p"in ae&&(ae.H=ae.H%12+ae.p*12),ae.m===void 0&&(ae.m="q"in ae?ae.q:0),"V"in ae){if(ae.V<1||ae.V>53)return null;"w"in ae||(ae.w=1),"Z"in ae?(ze=Ag(ms(ae.y,0,1)),vt=ze.getUTCDay(),ze=vt>4||vt===0?_f.ceil(ze):_f(ze),ze=bd.offset(ze,(ae.V-1)*7),ae.y=ze.getUTCFullYear(),ae.m=ze.getUTCMonth(),ae.d=ze.getUTCDate()+(ae.w+6)%7):(ze=Eg(ms(ae.y,0,1)),vt=ze.getDay(),ze=vt>4||vt===0?Mf.ceil(ze):Mf(ze),ze=Vs.offset(ze,(ae.V-1)*7),ae.y=ze.getFullYear(),ae.m=ze.getMonth(),ae.d=ze.getDate()+(ae.w+6)%7)}else("W"in ae||"U"in ae)&&("w"in ae||(ae.w="u"in ae?ae.u%7:"W"in ae?1:0),vt="Z"in ae?Ag(ms(ae.y,0,1)).getUTCDay():Eg(ms(ae.y,0,1)).getDay(),ae.m=0,ae.d="W"in ae?(ae.w+6)%7+ae.W*7-(vt+5)%7:ae.w+ae.U*7-(vt+6)%7);return"Z"in ae?(ae.H+=ae.Z/100|0,ae.M+=ae.Z%100,Ag(ae)):Eg(ae)}}function H(ee,Ce,_e,ae){for(var lt=0,ze=Ce.length,vt=_e.length,xt,mt;lt<ze;){if(ae>=vt)return-1;if(xt=Ce.charCodeAt(lt++),xt===37){if(xt=Ce.charAt(lt++),mt=_[xt in ME?Ce.charAt(lt++):xt],!mt||(ae=mt(ee,_e,ae))<0)return-1}else if(xt!=_e.charCodeAt(ae++))return-1}return ae}function te(ee,Ce,_e){var ae=p.exec(Ce.slice(_e));return ae?(ee.p=h.get(ae[0].toLowerCase()),_e+ae[0].length):-1}function re(ee,Ce,_e){var ae=x.exec(Ce.slice(_e));return ae?(ee.w=A.get(ae[0].toLowerCase()),_e+ae[0].length):-1}function K(ee,Ce,_e){var ae=g.exec(Ce.slice(_e));return ae?(ee.w=y.get(ae[0].toLowerCase()),_e+ae[0].length):-1}function V(ee,Ce,_e){var ae=T.exec(Ce.slice(_e));return ae?(ee.m=k.get(ae[0].toLowerCase()),_e+ae[0].length):-1}function ue(ee,Ce,_e){var ae=S.exec(Ce.slice(_e));return ae?(ee.m=E.get(ae[0].toLowerCase()),_e+ae[0].length):-1}function fe(ee,Ce,_e){return H(ee,t,Ce,_e)}function ge(ee,Ce,_e){return H(ee,n,Ce,_e)}function $(ee,Ce,_e){return H(ee,r,Ce,_e)}function G(ee){return u[ee.getDay()]}function ie(ee){return l[ee.getDay()]}function ce(ee){return d[ee.getMonth()]}function Se(ee){return f[ee.getMonth()]}function Ue(ee){return o[+(ee.getHours()>=12)]}function we(ee){return 1+~~(ee.getMonth()/3)}function Me(ee){return u[ee.getUTCDay()]}function Le(ee){return l[ee.getUTCDay()]}function Ie(ee){return d[ee.getUTCMonth()]}function At(ee){return f[ee.getUTCMonth()]}function Bn(ee){return o[+(ee.getUTCHours()>=12)]}function Un(ee){return 1+~~(ee.getUTCMonth()/3)}return{format:function(ee){var Ce=R(ee+="",M);return Ce.toString=function(){return ee},Ce},parse:function(ee){var Ce=N(ee+="",!1);return Ce.toString=function(){return ee},Ce},utcFormat:function(ee){var Ce=R(ee+="",P);return Ce.toString=function(){return ee},Ce},utcParse:function(ee){var Ce=N(ee+="",!0);return Ce.toString=function(){return ee},Ce}}}var ME={"-":"",_:" ",0:"0"},Yt=/^\s*\d+/,UL=/^%/,IL=/[\\^$*+?|[\]().{}]/g;function He(e,t,n){var r=e<0?"-":"",o=(r?-e:e)+"",l=o.length;return r+(l<n?new Array(n-l+1).join(t)+o:o)}function qL(e){return e.replace(IL,"\\$&")}function gs(e){return new RegExp("^(?:"+e.map(qL).join("|")+")","i")}function vs(e){return new Map(e.map((t,n)=>[t.toLowerCase(),n]))}function HL(e,t,n){var r=Yt.exec(t.slice(n,n+1));return r?(e.w=+r[0],n+r[0].length):-1}function YL(e,t,n){var r=Yt.exec(t.slice(n,n+1));return r?(e.u=+r[0],n+r[0].length):-1}function KL(e,t,n){var r=Yt.exec(t.slice(n,n+2));return r?(e.U=+r[0],n+r[0].length):-1}function GL(e,t,n){var r=Yt.exec(t.slice(n,n+2));return r?(e.V=+r[0],n+r[0].length):-1}function XL(e,t,n){var r=Yt.exec(t.slice(n,n+2));return r?(e.W=+r[0],n+r[0].length):-1}function _E(e,t,n){var r=Yt.exec(t.slice(n,n+4));return r?(e.y=+r[0],n+r[0].length):-1}function PE(e,t,n){var r=Yt.exec(t.slice(n,n+2));return r?(e.y=+r[0]+(+r[0]>68?1900:2e3),n+r[0].length):-1}function VL(e,t,n){var r=/^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n,n+6));return r?(e.Z=r[1]?0:-(r[2]+(r[3]||"00")),n+r[0].length):-1}function FL(e,t,n){var r=Yt.exec(t.slice(n,n+1));return r?(e.q=r[0]*3-3,n+r[0].length):-1}function WL(e,t,n){var r=Yt.exec(t.slice(n,n+2));return r?(e.m=r[0]-1,n+r[0].length):-1}function DE(e,t,n){var r=Yt.exec(t.slice(n,n+2));return r?(e.d=+r[0],n+r[0].length):-1}function ZL(e,t,n){var r=Yt.exec(t.slice(n,n+3));return r?(e.m=0,e.d=+r[0],n+r[0].length):-1}function zE(e,t,n){var r=Yt.exec(t.slice(n,n+2));return r?(e.H=+r[0],n+r[0].length):-1}function QL(e,t,n){var r=Yt.exec(t.slice(n,n+2));return r?(e.M=+r[0],n+r[0].length):-1}function JL(e,t,n){var r=Yt.exec(t.slice(n,n+2));return r?(e.S=+r[0],n+r[0].length):-1}function e9(e,t,n){var r=Yt.exec(t.slice(n,n+3));return r?(e.L=+r[0],n+r[0].length):-1}function t9(e,t,n){var r=Yt.exec(t.slice(n,n+6));return r?(e.L=Math.floor(r[0]/1e3),n+r[0].length):-1}function n9(e,t,n){var r=UL.exec(t.slice(n,n+1));return r?n+r[0].length:-1}function r9(e,t,n){var r=Yt.exec(t.slice(n));return r?(e.Q=+r[0],n+r[0].length):-1}function a9(e,t,n){var r=Yt.exec(t.slice(n));return r?(e.s=+r[0],n+r[0].length):-1}function RE(e,t){return He(e.getDate(),t,2)}function i9(e,t){return He(e.getHours(),t,2)}function o9(e,t){return He(e.getHours()%12||12,t,2)}function l9(e,t){return He(1+Vs.count(da(e),e),t,3)}function pC(e,t){return He(e.getMilliseconds(),t,3)}function s9(e,t){return pC(e,t)+"000"}function u9(e,t){return He(e.getMonth()+1,t,2)}function c9(e,t){return He(e.getMinutes(),t,2)}function f9(e,t){return He(e.getSeconds(),t,2)}function d9(e){var t=e.getDay();return t===0?7:t}function p9(e,t){return He(xd.count(da(e)-1,e),t,2)}function hC(e){var t=e.getDay();return t>=4||t===0?Wo(e):Wo.ceil(e)}function h9(e,t){return e=hC(e),He(Wo.count(da(e),e)+(da(e).getDay()===4),t,2)}function m9(e){return e.getDay()}function g9(e,t){return He(Mf.count(da(e)-1,e),t,2)}function v9(e,t){return He(e.getFullYear()%100,t,2)}function y9(e,t){return e=hC(e),He(e.getFullYear()%100,t,2)}function b9(e,t){return He(e.getFullYear()%1e4,t,4)}function x9(e,t){var n=e.getDay();return e=n>=4||n===0?Wo(e):Wo.ceil(e),He(e.getFullYear()%1e4,t,4)}function w9(e){var t=e.getTimezoneOffset();return(t>0?"-":(t*=-1,"+"))+He(t/60|0,"0",2)+He(t%60,"0",2)}function NE(e,t){return He(e.getUTCDate(),t,2)}function S9(e,t){return He(e.getUTCHours(),t,2)}function E9(e,t){return He(e.getUTCHours()%12||12,t,2)}function A9(e,t){return He(1+bd.count(pa(e),e),t,3)}function mC(e,t){return He(e.getUTCMilliseconds(),t,3)}function O9(e,t){return mC(e,t)+"000"}function j9(e,t){return He(e.getUTCMonth()+1,t,2)}function T9(e,t){return He(e.getUTCMinutes(),t,2)}function C9(e,t){return He(e.getUTCSeconds(),t,2)}function k9(e){var t=e.getUTCDay();return t===0?7:t}function M9(e,t){return He(wd.count(pa(e)-1,e),t,2)}function gC(e){var t=e.getUTCDay();return t>=4||t===0?Zo(e):Zo.ceil(e)}function _9(e,t){return e=gC(e),He(Zo.count(pa(e),e)+(pa(e).getUTCDay()===4),t,2)}function P9(e){return e.getUTCDay()}function D9(e,t){return He(_f.count(pa(e)-1,e),t,2)}function z9(e,t){return He(e.getUTCFullYear()%100,t,2)}function R9(e,t){return e=gC(e),He(e.getUTCFullYear()%100,t,2)}function N9(e,t){return He(e.getUTCFullYear()%1e4,t,4)}function $9(e,t){var n=e.getUTCDay();return e=n>=4||n===0?Zo(e):Zo.ceil(e),He(e.getUTCFullYear()%1e4,t,4)}function L9(){return"+0000"}function $E(){return"%"}function LE(e){return+e}function BE(e){return Math.floor(+e/1e3)}var $o,vC,yC;B9({dateTime:"%x, %X",date:"%-m/%-d/%Y",time:"%-I:%M:%S %p",periods:["AM","PM"],days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],shortDays:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],months:["January","February","March","April","May","June","July","August","September","October","November","December"],shortMonths:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]});function B9(e){return $o=BL(e),vC=$o.format,$o.parse,yC=$o.utcFormat,$o.utcParse,$o}function U9(e){return new Date(e)}function I9(e){return e instanceof Date?+e:+new Date(+e)}function ty(e,t,n,r,o,l,u,f,d,p){var h=I0(),g=h.invert,y=h.domain,x=p(".%L"),A=p(":%S"),S=p("%I:%M"),E=p("%I %p"),T=p("%a %d"),k=p("%b %d"),M=p("%B"),P=p("%Y");function _(R){return(d(R)<R?x:f(R)<R?A:u(R)<R?S:l(R)<R?E:r(R)<R?o(R)<R?T:k:n(R)<R?M:P)(R)}return h.invert=function(R){return new Date(g(R))},h.domain=function(R){return arguments.length?y(Array.from(R,I9)):y().map(U9)},h.ticks=function(R){var N=y();return e(N[0],N[N.length-1],R??10)},h.tickFormat=function(R,N){return N==null?_:p(N)},h.nice=function(R){var N=y();return(!R||typeof R.range!="function")&&(R=t(N[0],N[N.length-1],R??10)),R?y(aC(N,R)):h},h.copy=function(){return Xs(h,ty(e,t,n,r,o,l,u,f,d,p))},h}function q9(){return ir.apply(ty($L,LL,da,J0,xd,Vs,Z0,F0,ki,vC).domain([new Date(2e3,0,1),new Date(2e3,0,2)]),arguments)}function H9(){return ir.apply(ty(RL,NL,pa,ey,wd,bd,Q0,W0,ki,yC).domain([Date.UTC(2e3,0,1),Date.UTC(2e3,0,2)]),arguments)}function Sd(){var e=0,t=1,n,r,o,l,u=un,f=!1,d;function p(g){return g==null||isNaN(g=+g)?d:u(o===0?.5:(g=(l(g)-n)*o,f?Math.max(0,Math.min(1,g)):g))}p.domain=function(g){return arguments.length?([e,t]=g,n=l(e=+e),r=l(t=+t),o=n===r?0:1/(r-n),p):[e,t]},p.clamp=function(g){return arguments.length?(f=!!g,p):f},p.interpolator=function(g){return arguments.length?(u=g,p):u};function h(g){return function(y){var x,A;return arguments.length?([x,A]=y,u=g(x,A),p):[u(0),u(1)]}}return p.range=h(nl),p.rangeRound=h(U0),p.unknown=function(g){return arguments.length?(d=g,p):d},function(g){return l=g,n=g(e),r=g(t),o=n===r?0:1/(r-n),p}}function ii(e,t){return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown())}function bC(){var e=ai(Sd()(un));return e.copy=function(){return ii(e,bC())},va.apply(e,arguments)}function xC(){var e=Y0(Sd()).domain([1,10]);return e.copy=function(){return ii(e,xC()).base(e.base())},va.apply(e,arguments)}function wC(){var e=K0(Sd());return e.copy=function(){return ii(e,wC()).constant(e.constant())},va.apply(e,arguments)}function ny(){var e=G0(Sd());return e.copy=function(){return ii(e,ny()).exponent(e.exponent())},va.apply(e,arguments)}function Y9(){return ny.apply(null,arguments).exponent(.5)}function SC(){var e=[],t=un;function n(r){if(r!=null&&!isNaN(r=+r))return t((Ks(e,r,1)-1)/(e.length-1))}return n.domain=function(r){if(!arguments.length)return e.slice();e=[];for(let o of r)o!=null&&!isNaN(o=+o)&&e.push(o);return e.sort(Wa),n},n.interpolator=function(r){return arguments.length?(t=r,n):t},n.range=function(){return e.map((r,o)=>t(o/(e.length-1)))},n.quantiles=function(r){return Array.from({length:r+1},(o,l)=>k$(e,l/r))},n.copy=function(){return SC(t).domain(e)},va.apply(n,arguments)}function Ed(){var e=0,t=.5,n=1,r=1,o,l,u,f,d,p=un,h,g=!1,y;function x(S){return isNaN(S=+S)?y:(S=.5+((S=+h(S))-l)*(r*S<r*l?f:d),p(g?Math.max(0,Math.min(1,S)):S))}x.domain=function(S){return arguments.length?([e,t,n]=S,o=h(e=+e),l=h(t=+t),u=h(n=+n),f=o===l?0:.5/(l-o),d=l===u?0:.5/(u-l),r=l<o?-1:1,x):[e,t,n]},x.clamp=function(S){return arguments.length?(g=!!S,x):g},x.interpolator=function(S){return arguments.length?(p=S,x):p};function A(S){return function(E){var T,k,M;return arguments.length?([T,k,M]=E,p=nL(S,[T,k,M]),x):[p(0),p(.5),p(1)]}}return x.range=A(nl),x.rangeRound=A(U0),x.unknown=function(S){return arguments.length?(y=S,x):y},function(S){return h=S,o=S(e),l=S(t),u=S(n),f=o===l?0:.5/(l-o),d=l===u?0:.5/(u-l),r=l<o?-1:1,x}}function EC(){var e=ai(Ed()(un));return e.copy=function(){return ii(e,EC())},va.apply(e,arguments)}function AC(){var e=Y0(Ed()).domain([.1,1,10]);return e.copy=function(){return ii(e,AC()).base(e.base())},va.apply(e,arguments)}function OC(){var e=K0(Ed());return e.copy=function(){return ii(e,OC()).constant(e.constant())},va.apply(e,arguments)}function ry(){var e=G0(Ed());return e.copy=function(){return ii(e,ry()).exponent(e.exponent())},va.apply(e,arguments)}function K9(){return ry.apply(null,arguments).exponent(.5)}const Ss=Object.freeze(Object.defineProperty({__proto__:null,scaleBand:$0,scaleDiverging:EC,scaleDivergingLog:AC,scaleDivergingPow:ry,scaleDivergingSqrt:K9,scaleDivergingSymlog:OC,scaleIdentity:rC,scaleImplicit:Ov,scaleLinear:nC,scaleLog:iC,scaleOrdinal:N0,scalePoint:P$,scalePow:X0,scaleQuantile:sC,scaleQuantize:uC,scaleRadial:lC,scaleSequential:bC,scaleSequentialLog:xC,scaleSequentialPow:ny,scaleSequentialQuantile:SC,scaleSequentialSqrt:Y9,scaleSequentialSymlog:wC,scaleSqrt:OL,scaleSymlog:oC,scaleThreshold:cC,scaleTime:q9,scaleUtc:H9,tickFormat:tC},Symbol.toStringTag,{value:"Module"}));var oi=e=>e.chartData,G9=Y([oi],e=>{var t=e.chartData!=null?e.chartData.length-1:0;return{chartData:e.chartData,computedData:e.computedData,dataEndIndex:t,dataStartIndex:0}}),Ad=(e,t,n,r)=>r?G9(e):oi(e);function $i(e){if(Array.isArray(e)&&e.length===2){var[t,n]=e;if(rn(t)&&rn(n))return!0}return!1}function UE(e,t,n){return n?e:[Math.min(e[0],t[0]),Math.max(e[1],t[1])]}function jC(e,t){if(t&&typeof e!="function"&&Array.isArray(e)&&e.length===2){var[n,r]=e,o,l;if(rn(n))o=n;else if(typeof n=="function")return;if(rn(r))l=r;else if(typeof r=="function")return;var u=[o,l];if($i(u))return u}}function X9(e,t,n){if(!(!n&&t==null)){if(typeof e=="function"&&t!=null)try{var r=e(t,n);if($i(r))return UE(r,t,n)}catch{}if(Array.isArray(e)&&e.length===2){var[o,l]=e,u,f;if(o==="auto")t!=null&&(u=Math.min(...t));else if(be(o))u=o;else if(typeof o=="function")try{t!=null&&(u=o(t?.[0]))}catch{}else if(typeof o=="string"&&O2.test(o)){var d=O2.exec(o);if(d==null||t==null)u=void 0;else{var p=+d[1];u=t[0]-p}}else u=t?.[0];if(l==="auto")t!=null&&(f=Math.max(...t));else if(be(l))f=l;else if(typeof l=="function")try{t!=null&&(f=l(t?.[1]))}catch{}else if(typeof l=="string"&&j2.test(l)){var h=j2.exec(l);if(h==null||t==null)f=void 0;else{var g=+h[1];f=t[1]+g}}else f=t?.[1];var y=[u,f];if($i(y))return t==null?y:UE(y,t,n)}}}var rl=1e9,V9={precision:20,rounding:4,toExpNeg:-7,toExpPos:21,LN10:"2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"},iy,dt=!0,ar="[DecimalError] ",zi=ar+"Invalid argument: ",ay=ar+"Exponent out of range: ",al=Math.floor,Ti=Math.pow,F9=/^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,Rn,It=1e7,st=7,TC=9007199254740991,Pf=al(TC/st),pe={};pe.absoluteValue=pe.abs=function(){var e=new this.constructor(this);return e.s&&(e.s=1),e};pe.comparedTo=pe.cmp=function(e){var t,n,r,o,l=this;if(e=new l.constructor(e),l.s!==e.s)return l.s||-e.s;if(l.e!==e.e)return l.e>e.e^l.s<0?1:-1;for(r=l.d.length,o=e.d.length,t=0,n=r<o?r:o;t<n;++t)if(l.d[t]!==e.d[t])return l.d[t]>e.d[t]^l.s<0?1:-1;return r===o?0:r>o^l.s<0?1:-1};pe.decimalPlaces=pe.dp=function(){var e=this,t=e.d.length-1,n=(t-e.e)*st;if(t=e.d[t],t)for(;t%10==0;t/=10)n--;return n<0?0:n};pe.dividedBy=pe.div=function(e){return la(this,new this.constructor(e))};pe.dividedToIntegerBy=pe.idiv=function(e){var t=this,n=t.constructor;return at(la(t,new n(e),0,1),n.precision)};pe.equals=pe.eq=function(e){return!this.cmp(e)};pe.exponent=function(){return Ct(this)};pe.greaterThan=pe.gt=function(e){return this.cmp(e)>0};pe.greaterThanOrEqualTo=pe.gte=function(e){return this.cmp(e)>=0};pe.isInteger=pe.isint=function(){return this.e>this.d.length-2};pe.isNegative=pe.isneg=function(){return this.s<0};pe.isPositive=pe.ispos=function(){return this.s>0};pe.isZero=function(){return this.s===0};pe.lessThan=pe.lt=function(e){return this.cmp(e)<0};pe.lessThanOrEqualTo=pe.lte=function(e){return this.cmp(e)<1};pe.logarithm=pe.log=function(e){var t,n=this,r=n.constructor,o=r.precision,l=o+5;if(e===void 0)e=new r(10);else if(e=new r(e),e.s<1||e.eq(Rn))throw Error(ar+"NaN");if(n.s<1)throw Error(ar+(n.s?"NaN":"-Infinity"));return n.eq(Rn)?new r(0):(dt=!1,t=la(Ns(n,l),Ns(e,l),l),dt=!0,at(t,o))};pe.minus=pe.sub=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?MC(t,e):CC(t,(e.s=-e.s,e))};pe.modulo=pe.mod=function(e){var t,n=this,r=n.constructor,o=r.precision;if(e=new r(e),!e.s)throw Error(ar+"NaN");return n.s?(dt=!1,t=la(n,e,0,1).times(e),dt=!0,n.minus(t)):at(new r(n),o)};pe.naturalExponential=pe.exp=function(){return kC(this)};pe.naturalLogarithm=pe.ln=function(){return Ns(this)};pe.negated=pe.neg=function(){var e=new this.constructor(this);return e.s=-e.s||0,e};pe.plus=pe.add=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?CC(t,e):MC(t,(e.s=-e.s,e))};pe.precision=pe.sd=function(e){var t,n,r,o=this;if(e!==void 0&&e!==!!e&&e!==1&&e!==0)throw Error(zi+e);if(t=Ct(o)+1,r=o.d.length-1,n=r*st+1,r=o.d[r],r){for(;r%10==0;r/=10)n--;for(r=o.d[0];r>=10;r/=10)n++}return e&&t>n?t:n};pe.squareRoot=pe.sqrt=function(){var e,t,n,r,o,l,u,f=this,d=f.constructor;if(f.s<1){if(!f.s)return new d(0);throw Error(ar+"NaN")}for(e=Ct(f),dt=!1,o=Math.sqrt(+f),o==0||o==1/0?(t=kr(f.d),(t.length+e)%2==0&&(t+="0"),o=Math.sqrt(t),e=al((e+1)/2)-(e<0||e%2),o==1/0?t="5e"+e:(t=o.toExponential(),t=t.slice(0,t.indexOf("e")+1)+e),r=new d(t)):r=new d(o.toString()),n=d.precision,o=u=n+3;;)if(l=r,r=l.plus(la(f,l,u+2)).times(.5),kr(l.d).slice(0,u)===(t=kr(r.d)).slice(0,u)){if(t=t.slice(u-3,u+1),o==u&&t=="4999"){if(at(l,n+1,0),l.times(l).eq(f)){r=l;break}}else if(t!="9999")break;u+=4}return dt=!0,at(r,n)};pe.times=pe.mul=function(e){var t,n,r,o,l,u,f,d,p,h=this,g=h.constructor,y=h.d,x=(e=new g(e)).d;if(!h.s||!e.s)return new g(0);for(e.s*=h.s,n=h.e+e.e,d=y.length,p=x.length,d<p&&(l=y,y=x,x=l,u=d,d=p,p=u),l=[],u=d+p,r=u;r--;)l.push(0);for(r=p;--r>=0;){for(t=0,o=d+r;o>r;)f=l[o]+x[r]*y[o-r-1]+t,l[o--]=f%It|0,t=f/It|0;l[o]=(l[o]+t)%It|0}for(;!l[--u];)l.pop();return t?++n:l.shift(),e.d=l,e.e=n,dt?at(e,g.precision):e};pe.toDecimalPlaces=pe.todp=function(e,t){var n=this,r=n.constructor;return n=new r(n),e===void 0?n:(zr(e,0,rl),t===void 0?t=r.rounding:zr(t,0,8),at(n,e+Ct(n)+1,t))};pe.toExponential=function(e,t){var n,r=this,o=r.constructor;return e===void 0?n=Li(r,!0):(zr(e,0,rl),t===void 0?t=o.rounding:zr(t,0,8),r=at(new o(r),e+1,t),n=Li(r,!0,e+1)),n};pe.toFixed=function(e,t){var n,r,o=this,l=o.constructor;return e===void 0?Li(o):(zr(e,0,rl),t===void 0?t=l.rounding:zr(t,0,8),r=at(new l(o),e+Ct(o)+1,t),n=Li(r.abs(),!1,e+Ct(r)+1),o.isneg()&&!o.isZero()?"-"+n:n)};pe.toInteger=pe.toint=function(){var e=this,t=e.constructor;return at(new t(e),Ct(e)+1,t.rounding)};pe.toNumber=function(){return+this};pe.toPower=pe.pow=function(e){var t,n,r,o,l,u,f=this,d=f.constructor,p=12,h=+(e=new d(e));if(!e.s)return new d(Rn);if(f=new d(f),!f.s){if(e.s<1)throw Error(ar+"Infinity");return f}if(f.eq(Rn))return f;if(r=d.precision,e.eq(Rn))return at(f,r);if(t=e.e,n=e.d.length-1,u=t>=n,l=f.s,u){if((n=h<0?-h:h)<=TC){for(o=new d(Rn),t=Math.ceil(r/st+4),dt=!1;n%2&&(o=o.times(f),qE(o.d,t)),n=al(n/2),n!==0;)f=f.times(f),qE(f.d,t);return dt=!0,e.s<0?new d(Rn).div(o):at(o,r)}}else if(l<0)throw Error(ar+"NaN");return l=l<0&&e.d[Math.max(t,n)]&1?-1:1,f.s=1,dt=!1,o=e.times(Ns(f,r+p)),dt=!0,o=kC(o),o.s=l,o};pe.toPrecision=function(e,t){var n,r,o=this,l=o.constructor;return e===void 0?(n=Ct(o),r=Li(o,n<=l.toExpNeg||n>=l.toExpPos)):(zr(e,1,rl),t===void 0?t=l.rounding:zr(t,0,8),o=at(new l(o),e,t),n=Ct(o),r=Li(o,e<=n||n<=l.toExpNeg,e)),r};pe.toSignificantDigits=pe.tosd=function(e,t){var n=this,r=n.constructor;return e===void 0?(e=r.precision,t=r.rounding):(zr(e,1,rl),t===void 0?t=r.rounding:zr(t,0,8)),at(new r(n),e,t)};pe.toString=pe.valueOf=pe.val=pe.toJSON=pe[Symbol.for("nodejs.util.inspect.custom")]=function(){var e=this,t=Ct(e),n=e.constructor;return Li(e,t<=n.toExpNeg||t>=n.toExpPos)};function CC(e,t){var n,r,o,l,u,f,d,p,h=e.constructor,g=h.precision;if(!e.s||!t.s)return t.s||(t=new h(e)),dt?at(t,g):t;if(d=e.d,p=t.d,u=e.e,o=t.e,d=d.slice(),l=u-o,l){for(l<0?(r=d,l=-l,f=p.length):(r=p,o=u,f=d.length),u=Math.ceil(g/st),f=u>f?u+1:f+1,l>f&&(l=f,r.length=1),r.reverse();l--;)r.push(0);r.reverse()}for(f=d.length,l=p.length,f-l<0&&(l=f,r=p,p=d,d=r),n=0;l;)n=(d[--l]=d[l]+p[l]+n)/It|0,d[l]%=It;for(n&&(d.unshift(n),++o),f=d.length;d[--f]==0;)d.pop();return t.d=d,t.e=o,dt?at(t,g):t}function zr(e,t,n){if(e!==~~e||e<t||e>n)throw Error(zi+e)}function kr(e){var t,n,r,o=e.length-1,l="",u=e[0];if(o>0){for(l+=u,t=1;t<o;t++)r=e[t]+"",n=st-r.length,n&&(l+=Ka(n)),l+=r;u=e[t],r=u+"",n=st-r.length,n&&(l+=Ka(n))}else if(u===0)return"0";for(;u%10===0;)u/=10;return l+u}var la=(function(){function e(r,o){var l,u=0,f=r.length;for(r=r.slice();f--;)l=r[f]*o+u,r[f]=l%It|0,u=l/It|0;return u&&r.unshift(u),r}function t(r,o,l,u){var f,d;if(l!=u)d=l>u?1:-1;else for(f=d=0;f<l;f++)if(r[f]!=o[f]){d=r[f]>o[f]?1:-1;break}return d}function n(r,o,l){for(var u=0;l--;)r[l]-=u,u=r[l]<o[l]?1:0,r[l]=u*It+r[l]-o[l];for(;!r[0]&&r.length>1;)r.shift()}return function(r,o,l,u){var f,d,p,h,g,y,x,A,S,E,T,k,M,P,_,R,N,H,te=r.constructor,re=r.s==o.s?1:-1,K=r.d,V=o.d;if(!r.s)return new te(r);if(!o.s)throw Error(ar+"Division by zero");for(d=r.e-o.e,N=V.length,_=K.length,x=new te(re),A=x.d=[],p=0;V[p]==(K[p]||0);)++p;if(V[p]>(K[p]||0)&&--d,l==null?k=l=te.precision:u?k=l+(Ct(r)-Ct(o))+1:k=l,k<0)return new te(0);if(k=k/st+2|0,p=0,N==1)for(h=0,V=V[0],k++;(p<_||h)&&k--;p++)M=h*It+(K[p]||0),A[p]=M/V|0,h=M%V|0;else{for(h=It/(V[0]+1)|0,h>1&&(V=e(V,h),K=e(K,h),N=V.length,_=K.length),P=N,S=K.slice(0,N),E=S.length;E<N;)S[E++]=0;H=V.slice(),H.unshift(0),R=V[0],V[1]>=It/2&&++R;do h=0,f=t(V,S,N,E),f<0?(T=S[0],N!=E&&(T=T*It+(S[1]||0)),h=T/R|0,h>1?(h>=It&&(h=It-1),g=e(V,h),y=g.length,E=S.length,f=t(g,S,y,E),f==1&&(h--,n(g,N<y?H:V,y))):(h==0&&(f=h=1),g=V.slice()),y=g.length,y<E&&g.unshift(0),n(S,g,E),f==-1&&(E=S.length,f=t(V,S,N,E),f<1&&(h++,n(S,N<E?H:V,E))),E=S.length):f===0&&(h++,S=[0]),A[p++]=h,f&&S[0]?S[E++]=K[P]||0:(S=[K[P]],E=1);while((P++<_||S[0]!==void 0)&&k--)}return A[0]||A.shift(),x.e=d,at(x,u?l+Ct(x)+1:l)}})();function kC(e,t){var n,r,o,l,u,f,d=0,p=0,h=e.constructor,g=h.precision;if(Ct(e)>16)throw Error(ay+Ct(e));if(!e.s)return new h(Rn);for(dt=!1,f=g,u=new h(.03125);e.abs().gte(.1);)e=e.times(u),p+=5;for(r=Math.log(Ti(2,p))/Math.LN10*2+5|0,f+=r,n=o=l=new h(Rn),h.precision=f;;){if(o=at(o.times(e),f),n=n.times(++d),u=l.plus(la(o,n,f)),kr(u.d).slice(0,f)===kr(l.d).slice(0,f)){for(;p--;)l=at(l.times(l),f);return h.precision=g,t==null?(dt=!0,at(l,g)):l}l=u}}function Ct(e){for(var t=e.e*st,n=e.d[0];n>=10;n/=10)t++;return t}function Og(e,t,n){if(t>e.LN10.sd())throw dt=!0,n&&(e.precision=n),Error(ar+"LN10 precision limit exceeded");return at(new e(e.LN10),t)}function Ka(e){for(var t="";e--;)t+="0";return t}function Ns(e,t){var n,r,o,l,u,f,d,p,h,g=1,y=10,x=e,A=x.d,S=x.constructor,E=S.precision;if(x.s<1)throw Error(ar+(x.s?"NaN":"-Infinity"));if(x.eq(Rn))return new S(0);if(t==null?(dt=!1,p=E):p=t,x.eq(10))return t==null&&(dt=!0),Og(S,p);if(p+=y,S.precision=p,n=kr(A),r=n.charAt(0),l=Ct(x),Math.abs(l)<15e14){for(;r<7&&r!=1||r==1&&n.charAt(1)>3;)x=x.times(e),n=kr(x.d),r=n.charAt(0),g++;l=Ct(x),r>1?(x=new S("0."+n),l++):x=new S(r+"."+n.slice(1))}else return d=Og(S,p+2,E).times(l+""),x=Ns(new S(r+"."+n.slice(1)),p-y).plus(d),S.precision=E,t==null?(dt=!0,at(x,E)):x;for(f=u=x=la(x.minus(Rn),x.plus(Rn),p),h=at(x.times(x),p),o=3;;){if(u=at(u.times(h),p),d=f.plus(la(u,new S(o),p)),kr(d.d).slice(0,p)===kr(f.d).slice(0,p))return f=f.times(2),l!==0&&(f=f.plus(Og(S,p+2,E).times(l+""))),f=la(f,new S(g),p),S.precision=E,t==null?(dt=!0,at(f,E)):f;f=d,o+=2}}function IE(e,t){var n,r,o;for((n=t.indexOf("."))>-1&&(t=t.replace(".","")),(r=t.search(/e/i))>0?(n<0&&(n=r),n+=+t.slice(r+1),t=t.substring(0,r)):n<0&&(n=t.length),r=0;t.charCodeAt(r)===48;)++r;for(o=t.length;t.charCodeAt(o-1)===48;)--o;if(t=t.slice(r,o),t){if(o-=r,n=n-r-1,e.e=al(n/st),e.d=[],r=(n+1)%st,n<0&&(r+=st),r<o){for(r&&e.d.push(+t.slice(0,r)),o-=st;r<o;)e.d.push(+t.slice(r,r+=st));t=t.slice(r),r=st-t.length}else r-=o;for(;r--;)t+="0";if(e.d.push(+t),dt&&(e.e>Pf||e.e<-Pf))throw Error(ay+n)}else e.s=0,e.e=0,e.d=[0];return e}function at(e,t,n){var r,o,l,u,f,d,p,h,g=e.d;for(u=1,l=g[0];l>=10;l/=10)u++;if(r=t-u,r<0)r+=st,o=t,p=g[h=0];else{if(h=Math.ceil((r+1)/st),l=g.length,h>=l)return e;for(p=l=g[h],u=1;l>=10;l/=10)u++;r%=st,o=r-st+u}if(n!==void 0&&(l=Ti(10,u-o-1),f=p/l%10|0,d=t<0||g[h+1]!==void 0||p%l,d=n<4?(f||d)&&(n==0||n==(e.s<0?3:2)):f>5||f==5&&(n==4||d||n==6&&(r>0?o>0?p/Ti(10,u-o):0:g[h-1])%10&1||n==(e.s<0?8:7))),t<1||!g[0])return d?(l=Ct(e),g.length=1,t=t-l-1,g[0]=Ti(10,(st-t%st)%st),e.e=al(-t/st)||0):(g.length=1,g[0]=e.e=e.s=0),e;if(r==0?(g.length=h,l=1,h--):(g.length=h+1,l=Ti(10,st-r),g[h]=o>0?(p/Ti(10,u-o)%Ti(10,o)|0)*l:0),d)for(;;)if(h==0){(g[0]+=l)==It&&(g[0]=1,++e.e);break}else{if(g[h]+=l,g[h]!=It)break;g[h--]=0,l=1}for(r=g.length;g[--r]===0;)g.pop();if(dt&&(e.e>Pf||e.e<-Pf))throw Error(ay+Ct(e));return e}function MC(e,t){var n,r,o,l,u,f,d,p,h,g,y=e.constructor,x=y.precision;if(!e.s||!t.s)return t.s?t.s=-t.s:t=new y(e),dt?at(t,x):t;if(d=e.d,g=t.d,r=t.e,p=e.e,d=d.slice(),u=p-r,u){for(h=u<0,h?(n=d,u=-u,f=g.length):(n=g,r=p,f=d.length),o=Math.max(Math.ceil(x/st),f)+2,u>o&&(u=o,n.length=1),n.reverse(),o=u;o--;)n.push(0);n.reverse()}else{for(o=d.length,f=g.length,h=o<f,h&&(f=o),o=0;o<f;o++)if(d[o]!=g[o]){h=d[o]<g[o];break}u=0}for(h&&(n=d,d=g,g=n,t.s=-t.s),f=d.length,o=g.length-f;o>0;--o)d[f++]=0;for(o=g.length;o>u;){if(d[--o]<g[o]){for(l=o;l&&d[--l]===0;)d[l]=It-1;--d[l],d[o]+=It}d[o]-=g[o]}for(;d[--f]===0;)d.pop();for(;d[0]===0;d.shift())--r;return d[0]?(t.d=d,t.e=r,dt?at(t,x):t):new y(0)}function Li(e,t,n){var r,o=Ct(e),l=kr(e.d),u=l.length;return t?(n&&(r=n-u)>0?l=l.charAt(0)+"."+l.slice(1)+Ka(r):u>1&&(l=l.charAt(0)+"."+l.slice(1)),l=l+(o<0?"e":"e+")+o):o<0?(l="0."+Ka(-o-1)+l,n&&(r=n-u)>0&&(l+=Ka(r))):o>=u?(l+=Ka(o+1-u),n&&(r=n-o-1)>0&&(l=l+"."+Ka(r))):((r=o+1)<u&&(l=l.slice(0,r)+"."+l.slice(r)),n&&(r=n-u)>0&&(o+1===u&&(l+="."),l+=Ka(r))),e.s<0?"-"+l:l}function qE(e,t){if(e.length>t)return e.length=t,!0}function _C(e){var t,n,r;function o(l){var u=this;if(!(u instanceof o))return new o(l);if(u.constructor=o,l instanceof o){u.s=l.s,u.e=l.e,u.d=(l=l.d)?l.slice():l;return}if(typeof l=="number"){if(l*0!==0)throw Error(zi+l);if(l>0)u.s=1;else if(l<0)l=-l,u.s=-1;else{u.s=0,u.e=0,u.d=[0];return}if(l===~~l&&l<1e7){u.e=0,u.d=[l];return}return IE(u,l.toString())}else if(typeof l!="string")throw Error(zi+l);if(l.charCodeAt(0)===45?(l=l.slice(1),u.s=-1):u.s=1,F9.test(l))IE(u,l);else throw Error(zi+l)}if(o.prototype=pe,o.ROUND_UP=0,o.ROUND_DOWN=1,o.ROUND_CEIL=2,o.ROUND_FLOOR=3,o.ROUND_HALF_UP=4,o.ROUND_HALF_DOWN=5,o.ROUND_HALF_EVEN=6,o.ROUND_HALF_CEIL=7,o.ROUND_HALF_FLOOR=8,o.clone=_C,o.config=o.set=W9,e===void 0&&(e={}),e)for(r=["precision","rounding","toExpNeg","toExpPos","LN10"],t=0;t<r.length;)e.hasOwnProperty(n=r[t++])||(e[n]=this[n]);return o.config(e),o}function W9(e){if(!e||typeof e!="object")throw Error(ar+"Object expected");var t,n,r,o=["precision",1,rl,"rounding",0,8,"toExpNeg",-1/0,0,"toExpPos",0,1/0];for(t=0;t<o.length;t+=3)if((r=e[n=o[t]])!==void 0)if(al(r)===r&&r>=o[t+1]&&r<=o[t+2])this[n]=r;else throw Error(zi+n+": "+r);if((r=e[n="LN10"])!==void 0)if(r==Math.LN10)this[n]=new this(r);else throw Error(zi+n+": "+r);return this}var iy=_C(V9);Rn=new iy(1);const Fe=iy;var Z9=e=>e,PC={},DC=e=>e===PC,HE=e=>function t(){return arguments.length===0||arguments.length===1&&DC(arguments.length<=0?void 0:arguments[0])?t:e(...arguments)},zC=(e,t)=>e===1?t:HE(function(){for(var n=arguments.length,r=new Array(n),o=0;o<n;o++)r[o]=arguments[o];var l=r.filter(u=>u!==PC).length;return l>=e?t(...r):zC(e-l,HE(function(){for(var u=arguments.length,f=new Array(u),d=0;d<u;d++)f[d]=arguments[d];var p=r.map(h=>DC(h)?f.shift():h);return t(...p,...f)}))}),Od=e=>zC(e.length,e),kv=(e,t)=>{for(var n=[],r=e;r<t;++r)n[r-e]=r;return n},Q9=Od((e,t)=>Array.isArray(t)?t.map(e):Object.keys(t).map(n=>t[n]).map(e)),J9=function(){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r];if(!n.length)return Z9;var o=n.reverse(),l=o[0],u=o.slice(1);return function(){return u.reduce((f,d)=>d(f),l(...arguments))}},Mv=e=>Array.isArray(e)?e.reverse():e.split("").reverse().join(""),RC=e=>{var t=null,n=null;return function(){for(var r=arguments.length,o=new Array(r),l=0;l<r;l++)o[l]=arguments[l];return t&&o.every((u,f)=>{var d;return u===((d=t)===null||d===void 0?void 0:d[f])})||(t=o,n=e(...o)),n}};function NC(e){var t;return e===0?t=1:t=Math.floor(new Fe(e).abs().log(10).toNumber())+1,t}function $C(e,t,n){for(var r=new Fe(e),o=0,l=[];r.lt(t)&&o<1e5;)l.push(r.toNumber()),r=r.add(n),o++;return l}Od((e,t,n)=>{var r=+e,o=+t;return r+n*(o-r)});Od((e,t,n)=>{var r=t-+e;return r=r||1/0,(n-e)/r});Od((e,t,n)=>{var r=t-+e;return r=r||1/0,Math.max(0,Math.min(1,(n-e)/r))});var LC=e=>{var[t,n]=e,[r,o]=[t,n];return t>n&&([r,o]=[n,t]),[r,o]},BC=(e,t,n)=>{if(e.lte(0))return new Fe(0);var r=NC(e.toNumber()),o=new Fe(10).pow(r),l=e.div(o),u=r!==1?.05:.1,f=new Fe(Math.ceil(l.div(u).toNumber())).add(n).mul(u),d=f.mul(o);return t?new Fe(d.toNumber()):new Fe(Math.ceil(d.toNumber()))},eB=(e,t,n)=>{var r=new Fe(1),o=new Fe(e);if(!o.isint()&&n){var l=Math.abs(e);l<1?(r=new Fe(10).pow(NC(e)-1),o=new Fe(Math.floor(o.div(r).toNumber())).mul(r)):l>1&&(o=new Fe(Math.floor(e)))}else e===0?o=new Fe(Math.floor((t-1)/2)):n||(o=new Fe(Math.floor(e)));var u=Math.floor((t-1)/2),f=J9(Q9(d=>o.add(new Fe(d-u).mul(r)).toNumber()),kv);return f(0,t)},UC=function(t,n,r,o){var l=arguments.length>4&&arguments[4]!==void 0?arguments[4]:0;if(!Number.isFinite((n-t)/(r-1)))return{step:new Fe(0),tickMin:new Fe(0),tickMax:new Fe(0)};var u=BC(new Fe(n).sub(t).div(r-1),o,l),f;t<=0&&n>=0?f=new Fe(0):(f=new Fe(t).add(n).div(2),f=f.sub(new Fe(f).mod(u)));var d=Math.ceil(f.sub(t).div(u).toNumber()),p=Math.ceil(new Fe(n).sub(f).div(u).toNumber()),h=d+p+1;return h>r?UC(t,n,r,o,l+1):(h<r&&(p=n>0?p+(r-h):p,d=n>0?d:d+(r-h)),{step:u,tickMin:f.sub(new Fe(d).mul(u)),tickMax:f.add(new Fe(p).mul(u))})};function tB(e){var[t,n]=e,r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:6,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,l=Math.max(r,2),[u,f]=LC([t,n]);if(u===-1/0||f===1/0){var d=f===1/0?[u,...kv(0,r-1).map(()=>1/0)]:[...kv(0,r-1).map(()=>-1/0),f];return t>n?Mv(d):d}if(u===f)return eB(u,r,o);var{step:p,tickMin:h,tickMax:g}=UC(u,f,l,o,0),y=$C(h,g.add(new Fe(.1).mul(p)),p);return t>n?Mv(y):y}function nB(e,t){var[n,r]=e,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,[l,u]=LC([n,r]);if(l===-1/0||u===1/0)return[n,r];if(l===u)return[l];var f=Math.max(t,2),d=BC(new Fe(u).sub(l).div(f-1),o,0),p=[...$C(new Fe(l),new Fe(u),d),u];return o===!1&&(p=p.map(h=>Math.round(h))),n>r?Mv(p):p}var rB=RC(tB),aB=RC(nB),IC=e=>e.rootProps.maxBarSize,iB=e=>e.rootProps.barGap,qC=e=>e.rootProps.barCategoryGap,oB=e=>e.rootProps.barSize,jd=e=>e.rootProps.stackOffset,oy=e=>e.options.chartName,ly=e=>e.rootProps.syncId,HC=e=>e.rootProps.syncMethod,sy=e=>e.options.eventEmitter,ea={allowDuplicatedCategory:!0,angleAxisId:0,reversed:!1,scale:"auto",tick:!0,type:"category"},Dn={allowDataOverflow:!1,allowDuplicatedCategory:!0,radiusAxisId:0,scale:"auto",tick:!0,tickCount:5,type:"number"},Td=(e,t)=>{if(!(!e||!t))return e!=null&&e.reversed?[t[1],t[0]]:t},lB={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:!1,dataKey:void 0,domain:void 0,id:ea.angleAxisId,includeHidden:!1,name:void 0,reversed:ea.reversed,scale:ea.scale,tick:ea.tick,tickCount:void 0,ticks:void 0,type:ea.type,unit:void 0},sB={allowDataOverflow:Dn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:Dn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:Dn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:Dn.scale,tick:Dn.tick,tickCount:Dn.tickCount,ticks:void 0,type:Dn.type,unit:void 0},uB={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:ea.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:ea.angleAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:ea.scale,tick:ea.tick,tickCount:void 0,ticks:void 0,type:"number",unit:void 0},cB={allowDataOverflow:Dn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:Dn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:Dn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:Dn.scale,tick:Dn.tick,tickCount:Dn.tickCount,ticks:void 0,type:"category",unit:void 0},uy=(e,t)=>e.polarAxis.angleAxis[t]!=null?e.polarAxis.angleAxis[t]:e.layout.layoutType==="radial"?uB:lB,cy=(e,t)=>e.polarAxis.radiusAxis[t]!=null?e.polarAxis.radiusAxis[t]:e.layout.layoutType==="radial"?cB:sB,Cd=e=>e.polarOptions,fy=Y([ma,ga,Ht],ZN),YC=Y([Cd,fy],(e,t)=>{if(e!=null)return yr(e.innerRadius,t,0)}),KC=Y([Cd,fy],(e,t)=>{if(e!=null)return yr(e.outerRadius,t,t*.8)}),fB=e=>{if(e==null)return[0,0];var{startAngle:t,endAngle:n}=e;return[t,n]},GC=Y([Cd],fB);Y([uy,GC],Td);var XC=Y([fy,YC,KC],(e,t,n)=>{if(!(e==null||t==null||n==null))return[t,n]});Y([cy,XC],Td);var VC=Y([Ke,Cd,YC,KC,ma,ga],(e,t,n,r,o,l)=>{if(!(e!=="centric"&&e!=="radial"||t==null||n==null||r==null)){var{cx:u,cy:f,startAngle:d,endAngle:p}=t;return{cx:yr(u,o,o/2),cy:yr(f,l,l/2),innerRadius:n,outerRadius:r,startAngle:d,endAngle:p,clockWise:!1}}}),zt=(e,t)=>t,kd=(e,t,n)=>n;function dy(e){return e?.id}var Rt=e=>{var t=Ke(e);return t==="horizontal"?"xAxis":t==="vertical"?"yAxis":t==="centric"?"angleAxis":"radiusAxis"},il=e=>e.tooltip.settings.axisId,Nt=e=>{var t=Rt(e),n=il(e);return Fs(e,t,n)},FC=Y([Nt],e=>e?.dataKey);function WC(e,t,n){var{chartData:r=[]}=t,{allowDuplicatedCategory:o,dataKey:l}=n,u=new Map;return e.forEach(f=>{var d,p=(d=f.data)!==null&&d!==void 0?d:r;if(!(p==null||p.length===0)){var h=dy(f);p.forEach((g,y)=>{var x=l==null||o?y:String(qt(g,l,null)),A=qt(g,f.dataKey,0),S;u.has(x)?S=u.get(x):S={},Object.assign(S,{[h]:A}),u.set(x,S)})}}),Array.from(u.values())}function Md(e){return e.stackId!=null&&e.dataKey!=null}var _d=(e,t)=>e===t?!0:e==null||t==null?!1:e[0]===t[0]&&e[1]===t[1];function Pd(e,t){return Array.isArray(e)&&Array.isArray(t)&&e.length===0&&t.length===0?!0:e===t}function YE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Df(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?YE(Object(n),!0).forEach(function(r){dB(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):YE(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function dB(e,t,n){return(t=pB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function pB(e){var t=hB(e,"string");return typeof t=="symbol"?t:t+""}function hB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var _v=[0,"auto"],_n={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:void 0,height:30,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"bottom",padding:{left:0,right:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"category",unit:void 0},ZC=(e,t)=>e.cartesianAxis.xAxis[t],ya=(e,t)=>{var n=ZC(e,t);return n??_n},Pn={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:_v,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"left",padding:{top:0,bottom:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"number",unit:void 0,width:Ys},QC=(e,t)=>e.cartesianAxis.yAxis[t],ba=(e,t)=>{var n=QC(e,t);return n??Pn},mB={domain:[0,"auto"],includeHidden:!1,reversed:!1,allowDataOverflow:!1,allowDuplicatedCategory:!1,dataKey:void 0,id:0,name:"",range:[64,64],scale:"auto",type:"number",unit:""},py=(e,t)=>{var n=e.cartesianAxis.zAxis[t];return n??mB},dn=(e,t,n)=>{switch(t){case"xAxis":return ya(e,n);case"yAxis":return ba(e,n);case"zAxis":return py(e,n);case"angleAxis":return uy(e,n);case"radiusAxis":return cy(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},gB=(e,t,n)=>{switch(t){case"xAxis":return ya(e,n);case"yAxis":return ba(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},Fs=(e,t,n)=>{switch(t){case"xAxis":return ya(e,n);case"yAxis":return ba(e,n);case"angleAxis":return uy(e,n);case"radiusAxis":return cy(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},JC=e=>e.graphicalItems.cartesianItems.some(t=>t.type==="bar")||e.graphicalItems.polarItems.some(t=>t.type==="radialBar");function ek(e,t){return n=>{switch(e){case"xAxis":return"xAxisId"in n&&n.xAxisId===t;case"yAxis":return"yAxisId"in n&&n.yAxisId===t;case"zAxis":return"zAxisId"in n&&n.zAxisId===t;case"angleAxis":return"angleAxisId"in n&&n.angleAxisId===t;case"radiusAxis":return"radiusAxisId"in n&&n.radiusAxisId===t;default:return!1}}}var Dd=e=>e.graphicalItems.cartesianItems,vB=Y([zt,kd],ek),tk=(e,t,n)=>e.filter(n).filter(r=>t?.includeHidden===!0?!0:!r.hide),Ws=Y([Dd,dn,vB],tk,{memoizeOptions:{resultEqualityCheck:Pd}}),nk=Y([Ws],e=>e.filter(t=>t.type==="area"||t.type==="bar").filter(Md)),rk=e=>e.filter(t=>!("stackId"in t)||t.stackId===void 0),yB=Y([Ws],rk),ak=e=>e.map(t=>t.data).filter(Boolean).flat(1),bB=Y([Ws],ak,{memoizeOptions:{resultEqualityCheck:Pd}}),ik=(e,t)=>{var{chartData:n=[],dataStartIndex:r,dataEndIndex:o}=t;return e.length>0?e:n.slice(r,o+1)},hy=Y([bB,Ad],ik),ok=(e,t,n)=>t?.dataKey!=null?e.map(r=>({value:qt(r,t.dataKey)})):n.length>0?n.map(r=>r.dataKey).flatMap(r=>e.map(o=>({value:qt(o,r)}))):e.map(r=>({value:r})),zd=Y([hy,dn,Ws],ok);function lk(e,t){switch(e){case"xAxis":return t.direction==="x";case"yAxis":return t.direction==="y";default:return!1}}function tf(e){if(Dr(e)||e instanceof Date){var t=Number(e);if(rn(t))return t}}function KE(e){if(Array.isArray(e)){var t=[tf(e[0]),tf(e[1])];return $i(t)?t:void 0}var n=tf(e);if(n!=null)return[n,n]}function ol(e){return e.map(tf).filter(R7)}function xB(e,t,n){return!n||typeof t!="number"||nr(t)?[]:n.length?ol(n.flatMap(r=>{var o=qt(e,r.dataKey),l,u;if(Array.isArray(o)?[l,u]=o:l=u=o,!(!rn(l)||!rn(u)))return[t-l,t+u]})):[]}var wB=Y([nk,Ad,Nt],WC),sk=(e,t,n)=>{var r={},o=t.reduce((l,u)=>(u.stackId==null||(l[u.stackId]==null&&(l[u.stackId]=[]),l[u.stackId].push(u)),l),r);return Object.fromEntries(Object.entries(o).map(l=>{var[u,f]=l,d=f.map(dy);return[u,{stackedData:p5(e,d,n),graphicalItems:f}]}))},Pv=Y([wB,nk,jd],sk),uk=(e,t,n,r)=>{var{dataStartIndex:o,dataEndIndex:l}=t;if(r==null&&n!=="zAxis"){var u=y5(e,o,l);if(!(u!=null&&u[0]===0&&u[1]===0))return u}},SB=Y([dn],e=>e.allowDataOverflow),my=e=>{var t;if(e==null||!("domain"in e))return _v;if(e.domain!=null)return e.domain;if(e.ticks!=null){if(e.type==="number"){var n=ol(e.ticks);return[Math.min(...n),Math.max(...n)]}if(e.type==="category")return e.ticks.map(String)}return(t=e?.domain)!==null&&t!==void 0?t:_v},ck=Y([dn],my),fk=Y([ck,SB],jC),EB=Y([Pv,oi,zt,fk],uk,{memoizeOptions:{resultEqualityCheck:_d}}),gy=e=>e.errorBars,AB=(e,t,n)=>e.flatMap(r=>t[r.id]).filter(Boolean).filter(r=>lk(n,r)),zf=function(){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r];var o=n.filter(Boolean);if(o.length!==0){var l=o.flat(),u=Math.min(...l),f=Math.max(...l);return[u,f]}},dk=(e,t,n,r,o)=>{var l,u;if(n.length>0&&e.forEach(f=>{n.forEach(d=>{var p,h,g=(p=r[d.id])===null||p===void 0?void 0:p.filter(T=>lk(o,T)),y=qt(f,(h=t.dataKey)!==null&&h!==void 0?h:d.dataKey),x=xB(f,y,g);if(x.length>=2){var A=Math.min(...x),S=Math.max(...x);(l==null||A<l)&&(l=A),(u==null||S>u)&&(u=S)}var E=KE(y);E!=null&&(l=l==null?E[0]:Math.min(l,E[0]),u=u==null?E[1]:Math.max(u,E[1]))})}),t?.dataKey!=null&&e.forEach(f=>{var d=KE(qt(f,t.dataKey));d!=null&&(l=l==null?d[0]:Math.min(l,d[0]),u=u==null?d[1]:Math.max(u,d[1]))}),rn(l)&&rn(u))return[l,u]},OB=Y([hy,dn,yB,gy,zt],dk,{memoizeOptions:{resultEqualityCheck:_d}});function jB(e){var{value:t}=e;if(Dr(t)||t instanceof Date)return t}var TB=(e,t,n)=>{var r=e.map(jB).filter(o=>o!=null);return n&&(t.dataKey==null||t.allowDuplicatedCategory&&Rj(r))?KT(0,e.length):t.allowDuplicatedCategory?r:Array.from(new Set(r))},pk=e=>e.referenceElements.dots,ll=(e,t,n)=>e.filter(r=>r.ifOverflow==="extendDomain").filter(r=>t==="xAxis"?r.xAxisId===n:r.yAxisId===n),CB=Y([pk,zt,kd],ll),hk=e=>e.referenceElements.areas,kB=Y([hk,zt,kd],ll),mk=e=>e.referenceElements.lines,MB=Y([mk,zt,kd],ll),gk=(e,t)=>{var n=ol(e.map(r=>t==="xAxis"?r.x:r.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},_B=Y(CB,zt,gk),vk=(e,t)=>{var n=ol(e.flatMap(r=>[t==="xAxis"?r.x1:r.y1,t==="xAxis"?r.x2:r.y2]));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},PB=Y([kB,zt],vk),yk=(e,t)=>{var n=ol(e.map(r=>t==="xAxis"?r.x:r.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},DB=Y(MB,zt,yk),zB=Y(_B,DB,PB,(e,t,n)=>zf(e,n,t)),bk=(e,t,n,r,o,l,u,f)=>{if(n!=null)return n;var d=u==="vertical"&&f==="xAxis"||u==="horizontal"&&f==="yAxis",p=d?zf(r,l,o):zf(l,o);return X9(t,p,e.allowDataOverflow)},RB=Y([dn,ck,fk,EB,OB,zB,Ke,zt],bk,{memoizeOptions:{resultEqualityCheck:_d}}),NB=[0,1],xk=(e,t,n,r,o,l,u)=>{if(!((e==null||n==null||n.length===0)&&u===void 0)){var{dataKey:f,type:d}=e,p=ri(t,l);return p&&f==null?KT(0,n.length):d==="category"?TB(r,e,p):o==="expand"?NB:u}},vy=Y([dn,Ke,hy,zd,jd,zt,RB],xk),wk=(e,t,n,r,o)=>{if(e!=null){var{scale:l,type:u}=e;if(l==="auto")return t==="radial"&&o==="radiusAxis"?"band":t==="radial"&&o==="angleAxis"?"linear":u==="category"&&r&&(r.indexOf("LineChart")>=0||r.indexOf("AreaChart")>=0||r.indexOf("ComposedChart")>=0&&!n)?"point":u==="category"?"band":"linear";if(typeof l=="string"){var f="scale".concat(Is(l));return f in Ss?f:"point"}}},Zs=Y([dn,Ke,JC,oy,zt],wk);function $B(e){if(e!=null){if(e in Ss)return Ss[e]();var t="scale".concat(Is(e));if(t in Ss)return Ss[t]()}}function yy(e,t,n,r){if(!(n==null||r==null)){if(typeof e.scale=="function")return e.scale.copy().domain(n).range(r);var o=$B(t);if(o!=null){var l=o.domain(n).range(r);return s5(l),l}}}var Sk=(e,t,n)=>{var r=my(t);if(!(n!=="auto"&&n!=="linear")){if(t!=null&&t.tickCount&&Array.isArray(r)&&(r[0]==="auto"||r[1]==="auto")&&$i(e))return rB(e,t.tickCount,t.allowDecimals);if(t!=null&&t.tickCount&&t.type==="number"&&$i(e))return aB(e,t.tickCount,t.allowDecimals)}},by=Y([vy,Fs,Zs],Sk),Ek=(e,t,n,r)=>{if(r!=="angleAxis"&&e?.type==="number"&&$i(t)&&Array.isArray(n)&&n.length>0){var o=t[0],l=n[0],u=t[1],f=n[n.length-1];return[Math.min(o,l),Math.max(u,f)]}return t},LB=Y([dn,vy,by,zt],Ek),BB=Y(zd,dn,(e,t)=>{if(!(!t||t.type!=="number")){var n=1/0,r=Array.from(ol(e.map(f=>f.value))).sort((f,d)=>f-d);if(r.length<2)return 1/0;var o=r[r.length-1]-r[0];if(o===0)return 1/0;for(var l=0;l<r.length-1;l++){var u=r[l+1]-r[l];n=Math.min(n,u)}return n/o}}),Ak=Y(BB,Ke,qC,Ht,(e,t,n,r)=>r,(e,t,n,r,o)=>{if(!rn(e))return 0;var l=t==="vertical"?r.height:r.width;if(o==="gap")return e*l/2;if(o==="no-gap"){var u=yr(n,e*l),f=e*l/2;return f-u-(f-u)/l*u}return 0}),UB=(e,t)=>{var n=ya(e,t);return n==null||typeof n.padding!="string"?0:Ak(e,"xAxis",t,n.padding)},IB=(e,t)=>{var n=ba(e,t);return n==null||typeof n.padding!="string"?0:Ak(e,"yAxis",t,n.padding)},qB=Y(ya,UB,(e,t)=>{var n,r;if(e==null)return{left:0,right:0};var{padding:o}=e;return typeof o=="string"?{left:t,right:t}:{left:((n=o.left)!==null&&n!==void 0?n:0)+t,right:((r=o.right)!==null&&r!==void 0?r:0)+t}}),HB=Y(ba,IB,(e,t)=>{var n,r;if(e==null)return{top:0,bottom:0};var{padding:o}=e;return typeof o=="string"?{top:t,bottom:t}:{top:((n=o.top)!==null&&n!==void 0?n:0)+t,bottom:((r=o.bottom)!==null&&r!==void 0?r:0)+t}}),YB=Y([Ht,qB,dd,fd,(e,t,n)=>n],(e,t,n,r,o)=>{var{padding:l}=r;return o?[l.left,n.width-l.right]:[e.left+t.left,e.left+e.width-t.right]}),KB=Y([Ht,Ke,HB,dd,fd,(e,t,n)=>n],(e,t,n,r,o,l)=>{var{padding:u}=o;return l?[r.height-u.bottom,u.top]:t==="horizontal"?[e.top+e.height-n.bottom,e.top+n.top]:[e.top+n.top,e.top+e.height-n.bottom]}),Qs=(e,t,n,r)=>{var o;switch(t){case"xAxis":return YB(e,n,r);case"yAxis":return KB(e,n,r);case"zAxis":return(o=py(e,n))===null||o===void 0?void 0:o.range;case"angleAxis":return GC(e);case"radiusAxis":return XC(e,n);default:return}},Ok=Y([dn,Qs],Td),sl=Y([dn,Zs,LB,Ok],yy);Y([Ws,gy,zt],AB);function jk(e,t){return e.id<t.id?-1:e.id>t.id?1:0}var Rd=(e,t)=>t,Nd=(e,t,n)=>n,GB=Y(ud,Rd,Nd,(e,t,n)=>e.filter(r=>r.orientation===t).filter(r=>r.mirror===n).sort(jk)),XB=Y(cd,Rd,Nd,(e,t,n)=>e.filter(r=>r.orientation===t).filter(r=>r.mirror===n).sort(jk)),Tk=(e,t)=>({width:e.width,height:t.height}),VB=(e,t)=>{var n=typeof t.width=="number"?t.width:Ys;return{width:n,height:e.height}},Ck=Y(Ht,ya,Tk),FB=(e,t,n)=>{switch(t){case"top":return e.top;case"bottom":return n-e.bottom;default:return 0}},WB=(e,t,n)=>{switch(t){case"left":return e.left;case"right":return n-e.right;default:return 0}},ZB=Y(ga,Ht,GB,Rd,Nd,(e,t,n,r,o)=>{var l={},u;return n.forEach(f=>{var d=Tk(t,f);u==null&&(u=FB(t,r,e));var p=r==="top"&&!o||r==="bottom"&&o;l[f.id]=u-Number(p)*d.height,u+=(p?-1:1)*d.height}),l}),QB=Y(ma,Ht,XB,Rd,Nd,(e,t,n,r,o)=>{var l={},u;return n.forEach(f=>{var d=VB(t,f);u==null&&(u=WB(t,r,e));var p=r==="left"&&!o||r==="right"&&o;l[f.id]=u-Number(p)*d.width,u+=(p?-1:1)*d.width}),l}),JB=(e,t)=>{var n=ya(e,t);if(n!=null)return ZB(e,n.orientation,n.mirror)},eU=Y([Ht,ya,JB,(e,t)=>t],(e,t,n,r)=>{if(t!=null){var o=n?.[r];return o==null?{x:e.left,y:0}:{x:e.left,y:o}}}),tU=(e,t)=>{var n=ba(e,t);if(n!=null)return QB(e,n.orientation,n.mirror)},nU=Y([Ht,ba,tU,(e,t)=>t],(e,t,n,r)=>{if(t!=null){var o=n?.[r];return o==null?{x:0,y:e.top}:{x:o,y:e.top}}}),kk=Y(Ht,ba,(e,t)=>{var n=typeof t.width=="number"?t.width:Ys;return{width:n,height:e.height}}),GE=(e,t,n)=>{switch(t){case"xAxis":return Ck(e,n).width;case"yAxis":return kk(e,n).height;default:return}},Mk=(e,t,n,r)=>{if(n!=null){var{allowDuplicatedCategory:o,type:l,dataKey:u}=n,f=ri(e,r),d=t.map(p=>p.value);if(u&&f&&l==="category"&&o&&Rj(d))return d}},xy=Y([Ke,zd,dn,zt],Mk),_k=(e,t,n,r)=>{if(!(n==null||n.dataKey==null)){var{type:o,scale:l}=n,u=ri(e,r);if(u&&(o==="number"||l!=="auto"))return t.map(f=>f.value)}},wy=Y([Ke,zd,Fs,zt],_k),XE=Y([Ke,gB,Zs,sl,xy,wy,Qs,by,zt],(e,t,n,r,o,l,u,f,d)=>{if(t==null)return null;var p=ri(e,d);return{angle:t.angle,interval:t.interval,minTickGap:t.minTickGap,orientation:t.orientation,tick:t.tick,tickCount:t.tickCount,tickFormatter:t.tickFormatter,ticks:t.ticks,type:t.type,unit:t.unit,axisType:d,categoricalDomain:l,duplicateDomain:o,isCategorical:p,niceTicks:f,range:u,realScaleType:n,scale:r}}),rU=(e,t,n,r,o,l,u,f,d)=>{if(!(t==null||r==null)){var p=ri(e,d),{type:h,ticks:g,tickCount:y}=t,x=n==="scaleBand"&&typeof r.bandwidth=="function"?r.bandwidth()/2:2,A=h==="category"&&r.bandwidth?r.bandwidth()/x:0;A=d==="angleAxis"&&l!=null&&l.length>=2?xn(l[0]-l[1])*2*A:A;var S=g||o;if(S){var E=S.map((T,k)=>{var M=u?u.indexOf(T):T;return{index:k,coordinate:r(M)+A,value:T,offset:A}});return E.filter(T=>!nr(T.coordinate))}return p&&f?f.map((T,k)=>({coordinate:r(T)+A,value:T,index:k,offset:A})):r.ticks?r.ticks(y).map(T=>({coordinate:r(T)+A,value:T,offset:A})):r.domain().map((T,k)=>({coordinate:r(T)+A,value:u?u[T]:T,index:k,offset:A}))}},Pk=Y([Ke,Fs,Zs,sl,by,Qs,xy,wy,zt],rU),aU=(e,t,n,r,o,l,u)=>{if(!(t==null||n==null||r==null||r[0]===r[1])){var f=ri(e,u),{tickCount:d}=t,p=0;return p=u==="angleAxis"&&r?.length>=2?xn(r[0]-r[1])*2*p:p,f&&l?l.map((h,g)=>({coordinate:n(h)+p,value:h,index:g,offset:p})):n.ticks?n.ticks(d).map(h=>({coordinate:n(h)+p,value:h,offset:p})):n.domain().map((h,g)=>({coordinate:n(h)+p,value:o?o[h]:h,index:g,offset:p}))}},Qa=Y([Ke,Fs,sl,Qs,xy,wy,zt],aU),Ja=Y(dn,sl,(e,t)=>{if(!(e==null||t==null))return Df(Df({},e),{},{scale:t})}),iU=Y([dn,Zs,vy,Ok],yy);Y((e,t,n)=>py(e,n),iU,(e,t)=>{if(!(e==null||t==null))return Df(Df({},e),{},{scale:t})});var oU=Y([Ke,ud,cd],(e,t,n)=>{switch(e){case"horizontal":return t.some(r=>r.reversed)?"right-to-left":"left-to-right";case"vertical":return n.some(r=>r.reversed)?"bottom-to-top":"top-to-bottom";case"centric":case"radial":return"left-to-right";default:return}}),Dk=e=>e.options.defaultTooltipEventType,zk=e=>e.options.validateTooltipEventTypes;function Rk(e,t,n){if(e==null)return t;var r=e?"axis":"item";return n==null?t:n.includes(r)?r:t}function Sy(e,t){var n=Dk(e),r=zk(e);return Rk(t,n,r)}function lU(e){return ye(t=>Sy(t,e))}var Nk=(e,t)=>{var n,r=Number(t);if(!(nr(r)||t==null))return r>=0?e==null||(n=e[r])===null||n===void 0?void 0:n.value:void 0},sU=e=>e.tooltip.settings,Xa={active:!1,index:null,dataKey:void 0,coordinate:void 0},uU={itemInteraction:{click:Xa,hover:Xa},axisInteraction:{click:Xa,hover:Xa},keyboardInteraction:Xa,syncInteraction:{active:!1,index:null,dataKey:void 0,label:void 0,coordinate:void 0,sourceViewBox:void 0},tooltipItemPayloads:[],settings:{shared:void 0,trigger:"hover",axisId:0,active:!1,defaultIndex:void 0}},$k=Ln({name:"tooltip",initialState:uU,reducers:{addTooltipEntrySettings:{reducer(e,t){e.tooltipItemPayloads.push(t.payload)},prepare:ln()},removeTooltipEntrySettings:{reducer(e,t){var n=oa(e).tooltipItemPayloads.indexOf(t.payload);n>-1&&e.tooltipItemPayloads.splice(n,1)},prepare:ln()},setTooltipSettingsState(e,t){e.settings=t.payload},setActiveMouseOverItemIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.itemInteraction.hover.active=!0,e.itemInteraction.hover.index=t.payload.activeIndex,e.itemInteraction.hover.dataKey=t.payload.activeDataKey,e.itemInteraction.hover.coordinate=t.payload.activeCoordinate},mouseLeaveChart(e){e.itemInteraction.hover.active=!1,e.axisInteraction.hover.active=!1},mouseLeaveItem(e){e.itemInteraction.hover.active=!1},setActiveClickItemIndex(e,t){e.syncInteraction.active=!1,e.itemInteraction.click.active=!0,e.keyboardInteraction.active=!1,e.itemInteraction.click.index=t.payload.activeIndex,e.itemInteraction.click.dataKey=t.payload.activeDataKey,e.itemInteraction.click.coordinate=t.payload.activeCoordinate},setMouseOverAxisIndex(e,t){e.syncInteraction.active=!1,e.axisInteraction.hover.active=!0,e.keyboardInteraction.active=!1,e.axisInteraction.hover.index=t.payload.activeIndex,e.axisInteraction.hover.dataKey=t.payload.activeDataKey,e.axisInteraction.hover.coordinate=t.payload.activeCoordinate},setMouseClickAxisIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.axisInteraction.click.active=!0,e.axisInteraction.click.index=t.payload.activeIndex,e.axisInteraction.click.dataKey=t.payload.activeDataKey,e.axisInteraction.click.coordinate=t.payload.activeCoordinate},setSyncInteraction(e,t){e.syncInteraction=t.payload},setKeyboardInteraction(e,t){e.keyboardInteraction.active=t.payload.active,e.keyboardInteraction.index=t.payload.activeIndex,e.keyboardInteraction.coordinate=t.payload.activeCoordinate,e.keyboardInteraction.dataKey=t.payload.activeDataKey}}}),{addTooltipEntrySettings:cU,removeTooltipEntrySettings:fU,setTooltipSettingsState:dU,setActiveMouseOverItemIndex:Lk,mouseLeaveItem:pU,mouseLeaveChart:Bk,setActiveClickItemIndex:hU,setMouseOverAxisIndex:Uk,setMouseClickAxisIndex:mU,setSyncInteraction:Dv,setKeyboardInteraction:zv}=$k.actions,gU=$k.reducer;function VE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function $c(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?VE(Object(n),!0).forEach(function(r){vU(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):VE(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function vU(e,t,n){return(t=yU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function yU(e){var t=bU(e,"string");return typeof t=="symbol"?t:t+""}function bU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function xU(e,t,n){return t==="axis"?n==="click"?e.axisInteraction.click:e.axisInteraction.hover:n==="click"?e.itemInteraction.click:e.itemInteraction.hover}function wU(e){return e.index!=null}var Ik=(e,t,n,r)=>{if(t==null)return Xa;var o=xU(e,t,n);if(o==null)return Xa;if(o.active)return o;if(e.keyboardInteraction.active)return e.keyboardInteraction;if(e.syncInteraction.active&&e.syncInteraction.index!=null)return e.syncInteraction;var l=e.settings.active===!0;if(wU(o)){if(l)return $c($c({},o),{},{active:!0})}else if(r!=null)return{active:!0,coordinate:void 0,dataKey:void 0,index:r};return $c($c({},Xa),{},{coordinate:o.coordinate})},Ey=(e,t)=>{var n=e?.index;if(n==null)return null;var r=Number(n);if(!rn(r))return n;var o=0,l=1/0;return t.length>0&&(l=t.length-1),String(Math.max(o,Math.min(r,l)))},qk=(e,t,n,r,o,l,u,f)=>{if(!(l==null||f==null)){var d=u[0],p=d==null?void 0:f(d.positions,l);if(p!=null)return p;var h=o?.[Number(l)];if(h)switch(n){case"horizontal":return{x:h.coordinate,y:(r.top+t)/2};default:return{x:(r.left+e)/2,y:h.coordinate}}}},Hk=(e,t,n,r)=>{if(t==="axis")return e.tooltipItemPayloads;if(e.tooltipItemPayloads.length===0)return[];var o;return n==="hover"?o=e.itemInteraction.hover.dataKey:o=e.itemInteraction.click.dataKey,o==null&&r!=null?[e.tooltipItemPayloads[0]]:e.tooltipItemPayloads.filter(l=>{var u;return((u=l.settings)===null||u===void 0?void 0:u.dataKey)===o})},Js=e=>e.options.tooltipPayloadSearcher,ul=e=>e.tooltip;function FE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function WE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?FE(Object(n),!0).forEach(function(r){SU(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):FE(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function SU(e,t,n){return(t=EU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function EU(e){var t=AU(e,"string");return typeof t=="symbol"?t:t+""}function AU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function OU(e,t){return e??t}var Yk=(e,t,n,r,o,l,u)=>{if(!(t==null||l==null)){var{chartData:f,computedData:d,dataStartIndex:p,dataEndIndex:h}=n,g=[];return e.reduce((y,x)=>{var A,{dataDefinedOnItem:S,settings:E}=x,T=OU(S,f),k=Array.isArray(T)?ET(T,p,h):T,M=(A=E?.dataKey)!==null&&A!==void 0?A:r,P=E?.nameKey,_;if(r&&Array.isArray(k)&&!Array.isArray(k[0])&&u==="axis"?_=Nj(k,r,o):_=l(k,t,d,P),Array.isArray(_))_.forEach(N=>{var H=WE(WE({},E),{},{name:N.name,unit:N.unit,color:void 0,fill:void 0});y.push(T2({tooltipEntrySettings:H,dataKey:N.dataKey,payload:N.payload,value:qt(N.payload,N.dataKey),name:N.name}))});else{var R;y.push(T2({tooltipEntrySettings:E,dataKey:M,payload:_,value:qt(_,M),name:(R=qt(_,P))!==null&&R!==void 0?R:E?.name}))}return y},g)}},Ay=Y([Nt,Ke,JC,oy,Rt],wk),jU=Y([e=>e.graphicalItems.cartesianItems,e=>e.graphicalItems.polarItems],(e,t)=>[...e,...t]),TU=Y([Rt,il],ek),eu=Y([jU,Nt,TU],tk,{memoizeOptions:{resultEqualityCheck:Pd}}),CU=Y([eu],e=>e.filter(Md)),kU=Y([eu],ak,{memoizeOptions:{resultEqualityCheck:Pd}}),cl=Y([kU,oi],ik),MU=Y([CU,oi,Nt],WC),Oy=Y([cl,Nt,eu],ok),Kk=Y([Nt],my),_U=Y([Nt],e=>e.allowDataOverflow),Gk=Y([Kk,_U],jC),PU=Y([eu],e=>e.filter(Md)),DU=Y([MU,PU,jd],sk),zU=Y([DU,oi,Rt,Gk],uk),RU=Y([eu],rk),NU=Y([cl,Nt,RU,gy,Rt],dk,{memoizeOptions:{resultEqualityCheck:_d}}),$U=Y([pk,Rt,il],ll),LU=Y([$U,Rt],gk),BU=Y([hk,Rt,il],ll),UU=Y([BU,Rt],vk),IU=Y([mk,Rt,il],ll),qU=Y([IU,Rt],yk),HU=Y([LU,qU,UU],zf),YU=Y([Nt,Kk,Gk,zU,NU,HU,Ke,Rt],bk),Xk=Y([Nt,Ke,cl,Oy,jd,Rt,YU],xk),KU=Y([Xk,Nt,Ay],Sk),GU=Y([Nt,Xk,KU,Rt],Ek),Vk=e=>{var t=Rt(e),n=il(e),r=!1;return Qs(e,t,n,r)},Fk=Y([Nt,Vk],Td),Wk=Y([Nt,Ay,GU,Fk],yy),XU=Y([Ke,Oy,Nt,Rt],Mk),VU=Y([Ke,Oy,Nt,Rt],_k),FU=(e,t,n,r,o,l,u,f)=>{if(t){var{type:d}=t,p=ri(e,f);if(r){var h=n==="scaleBand"&&r.bandwidth?r.bandwidth()/2:2,g=d==="category"&&r.bandwidth?r.bandwidth()/h:0;return g=f==="angleAxis"&&o!=null&&o?.length>=2?xn(o[0]-o[1])*2*g:g,p&&u?u.map((y,x)=>({coordinate:r(y)+g,value:y,index:x,offset:g})):r.domain().map((y,x)=>({coordinate:r(y)+g,value:l?l[y]:y,index:x,offset:g}))}}},xa=Y([Ke,Nt,Ay,Wk,Vk,XU,VU,Rt],FU),jy=Y([Dk,zk,sU],(e,t,n)=>Rk(n.shared,e,t)),Zk=e=>e.tooltip.settings.trigger,Ty=e=>e.tooltip.settings.defaultIndex,$d=Y([ul,jy,Zk,Ty],Ik),Bi=Y([$d,cl],Ey),Qk=Y([xa,Bi],Nk),Jk=Y([$d],e=>{if(e)return e.dataKey}),e6=Y([ul,jy,Zk,Ty],Hk),WU=Y([ma,ga,Ke,Ht,xa,Ty,e6,Js],qk),ZU=Y([$d,WU],(e,t)=>e!=null&&e.coordinate?e.coordinate:t),QU=Y([$d],e=>e.active),JU=Y([e6,Bi,oi,FC,Qk,Js,jy],Yk),eI=Y([JU],e=>{if(e!=null){var t=e.map(n=>n.payload).filter(n=>n!=null);return Array.from(new Set(t))}});function ZE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function QE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?ZE(Object(n),!0).forEach(function(r){tI(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ZE(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function tI(e,t,n){return(t=nI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function nI(e){var t=rI(e,"string");return typeof t=="symbol"?t:t+""}function rI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var aI=()=>ye(Nt),iI=()=>{var e=aI(),t=ye(xa),n=ye(Wk);return Ms(QE(QE({},e),{},{scale:n}),t)},oI=()=>ye(oy),Cy=(e,t)=>t,t6=(e,t,n)=>n,ky=(e,t,n,r)=>r,lI=Y(xa,e=>rd(e,t=>t.coordinate)),My=Y([ul,Cy,t6,ky],Ik),n6=Y([My,cl],Ey),sI=(e,t,n)=>{if(t!=null){var r=ul(e);return t==="axis"?n==="hover"?r.axisInteraction.hover.dataKey:r.axisInteraction.click.dataKey:n==="hover"?r.itemInteraction.hover.dataKey:r.itemInteraction.click.dataKey}},r6=Y([ul,Cy,t6,ky],Hk),Rf=Y([ma,ga,Ke,Ht,xa,ky,r6,Js],qk),uI=Y([My,Rf],(e,t)=>{var n;return(n=e.coordinate)!==null&&n!==void 0?n:t}),a6=Y(xa,n6,Nk),cI=Y([r6,n6,oi,FC,a6,Js,Cy],Yk),fI=Y([My],e=>({isActive:e.active,activeIndex:e.index})),dI=(e,t,n,r,o,l,u,f)=>{if(!(!e||!t||!r||!o||!l)){var d=b5(e.chartX,e.chartY,t,n,f);if(d){var p=w5(d,t),h=o5(p,u,l,r,o),g=x5(t,l,h,d);return{activeIndex:String(h),activeCoordinate:g}}}};function Rv(){return Rv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Rv.apply(null,arguments)}function JE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Lc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?JE(Object(n),!0).forEach(function(r){pI(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):JE(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function pI(e,t,n){return(t=hI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function hI(e){var t=mI(e,"string");return typeof t=="symbol"?t:t+""}function mI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function gI(e){var{coordinate:t,payload:n,index:r,offset:o,tooltipAxisBandSize:l,layout:u,cursor:f,tooltipEventType:d,chartName:p}=e,h=t,g=n,y=r;if(!f||!h||p!=="ScatterChart"&&d!=="axis")return null;var x,A;if(p==="ScatterChart")x=h,A=C7;else if(p==="BarChart")x=k7(u,h,o,l),A=IT;else if(u==="radial"){var{cx:S,cy:E,radius:T,startAngle:k,endAngle:M}=qT(h);x={cx:S,cy:E,startAngle:k,endAngle:M,innerRadius:T,outerRadius:T},A=YT}else x={points:d$(u,h,o)},A=NT;var P=typeof f=="object"&&"className"in f?f.className:void 0,_=Lc(Lc(Lc(Lc({stroke:"#ccc",pointerEvents:"none"},o),x),Us(f)),{},{payload:g,payloadIndex:y,className:tt("recharts-tooltip-cursor",P)});return b.isValidElement(f)?b.cloneElement(f,_):b.createElement(A,_)}function vI(e){var t=iI(),n=_T(),r=hd(),o=oI();return b.createElement(gI,Rv({},e,{coordinate:e.coordinate,index:e.index,payload:e.payload,offset:n,layout:r,tooltipAxisBandSize:t,chartName:o}))}var i6=b.createContext(null),yI=()=>b.useContext(i6),jg={exports:{}},eA;function bI(){return eA||(eA=1,(function(e){var t=Object.prototype.hasOwnProperty,n="~";function r(){}Object.create&&(r.prototype=Object.create(null),new r().__proto__||(n=!1));function o(d,p,h){this.fn=d,this.context=p,this.once=h||!1}function l(d,p,h,g,y){if(typeof h!="function")throw new TypeError("The listener must be a function");var x=new o(h,g||d,y),A=n?n+p:p;return d._events[A]?d._events[A].fn?d._events[A]=[d._events[A],x]:d._events[A].push(x):(d._events[A]=x,d._eventsCount++),d}function u(d,p){--d._eventsCount===0?d._events=new r:delete d._events[p]}function f(){this._events=new r,this._eventsCount=0}f.prototype.eventNames=function(){var p=[],h,g;if(this._eventsCount===0)return p;for(g in h=this._events)t.call(h,g)&&p.push(n?g.slice(1):g);return Object.getOwnPropertySymbols?p.concat(Object.getOwnPropertySymbols(h)):p},f.prototype.listeners=function(p){var h=n?n+p:p,g=this._events[h];if(!g)return[];if(g.fn)return[g.fn];for(var y=0,x=g.length,A=new Array(x);y<x;y++)A[y]=g[y].fn;return A},f.prototype.listenerCount=function(p){var h=n?n+p:p,g=this._events[h];return g?g.fn?1:g.length:0},f.prototype.emit=function(p,h,g,y,x,A){var S=n?n+p:p;if(!this._events[S])return!1;var E=this._events[S],T=arguments.length,k,M;if(E.fn){switch(E.once&&this.removeListener(p,E.fn,void 0,!0),T){case 1:return E.fn.call(E.context),!0;case 2:return E.fn.call(E.context,h),!0;case 3:return E.fn.call(E.context,h,g),!0;case 4:return E.fn.call(E.context,h,g,y),!0;case 5:return E.fn.call(E.context,h,g,y,x),!0;case 6:return E.fn.call(E.context,h,g,y,x,A),!0}for(M=1,k=new Array(T-1);M<T;M++)k[M-1]=arguments[M];E.fn.apply(E.context,k)}else{var P=E.length,_;for(M=0;M<P;M++)switch(E[M].once&&this.removeListener(p,E[M].fn,void 0,!0),T){case 1:E[M].fn.call(E[M].context);break;case 2:E[M].fn.call(E[M].context,h);break;case 3:E[M].fn.call(E[M].context,h,g);break;case 4:E[M].fn.call(E[M].context,h,g,y);break;default:if(!k)for(_=1,k=new Array(T-1);_<T;_++)k[_-1]=arguments[_];E[M].fn.apply(E[M].context,k)}}return!0},f.prototype.on=function(p,h,g){return l(this,p,h,g,!1)},f.prototype.once=function(p,h,g){return l(this,p,h,g,!0)},f.prototype.removeListener=function(p,h,g,y){var x=n?n+p:p;if(!this._events[x])return this;if(!h)return u(this,x),this;var A=this._events[x];if(A.fn)A.fn===h&&(!y||A.once)&&(!g||A.context===g)&&u(this,x);else{for(var S=0,E=[],T=A.length;S<T;S++)(A[S].fn!==h||y&&!A[S].once||g&&A[S].context!==g)&&E.push(A[S]);E.length?this._events[x]=E.length===1?E[0]:E:u(this,x)}return this},f.prototype.removeAllListeners=function(p){var h;return p?(h=n?n+p:p,this._events[h]&&u(this,h)):(this._events=new r,this._eventsCount=0),this},f.prototype.off=f.prototype.removeListener,f.prototype.addListener=f.prototype.on,f.prefixed=n,f.EventEmitter=f,e.exports=f})(jg)),jg.exports}var xI=bI();const wI=ti(xI);var $s=new wI,Nv="recharts.syncEvent.tooltip",tA="recharts.syncEvent.brush";function o6(e,t){if(t){var n=Number.parseInt(t,10);if(!nr(n))return e?.[n]}}var SI={chartName:"",tooltipPayloadSearcher:void 0,eventEmitter:void 0,defaultTooltipEventType:"axis"},l6=Ln({name:"options",initialState:SI,reducers:{createEventEmitter:e=>{e.eventEmitter==null&&(e.eventEmitter=Symbol("rechartsEventEmitter"))}}}),EI=l6.reducer,{createEventEmitter:AI}=l6.actions;function OI(e){return e.tooltip.syncInteraction}var jI={chartData:void 0,computedData:void 0,dataStartIndex:0,dataEndIndex:0},s6=Ln({name:"chartData",initialState:jI,reducers:{setChartData(e,t){if(e.chartData=t.payload,t.payload==null){e.dataStartIndex=0,e.dataEndIndex=0;return}t.payload.length>0&&e.dataEndIndex!==t.payload.length-1&&(e.dataEndIndex=t.payload.length-1)},setComputedData(e,t){e.computedData=t.payload},setDataStartEndIndexes(e,t){var{startIndex:n,endIndex:r}=t.payload;n!=null&&(e.dataStartIndex=n),r!=null&&(e.dataEndIndex=r)}}}),{setChartData:nA,setDataStartEndIndexes:TI,setComputedData:WW}=s6.actions,CI=s6.reducer,kI=["x","y"];function rA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Lo(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?rA(Object(n),!0).forEach(function(r){MI(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):rA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function MI(e,t,n){return(t=_I(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function _I(e){var t=PI(e,"string");return typeof t=="symbol"?t:t+""}function PI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function DI(e,t){if(e==null)return{};var n,r,o=zI(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function zI(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var u6=()=>{};function RI(){var e=ye(ly),t=ye(sy),n=Pt(),r=ye(HC),o=ye(xa),l=hd(),u=pd(),f=ye(d=>d.rootProps.className);b.useEffect(()=>{if(e==null)return u6;var d=(p,h,g)=>{if(t!==g&&e===p){if(r==="index"){var y;if(u&&h!==null&&h!==void 0&&(y=h.payload)!==null&&y!==void 0&&y.coordinate&&h.payload.sourceViewBox){var x=h.payload.coordinate,{x:A,y:S}=x,E=DI(x,kI),{x:T,y:k,width:M,height:P}=h.payload.sourceViewBox,_=Lo(Lo({},E),{},{x:u.x+(M?(A-T)/M:0)*u.width,y:u.y+(P?(S-k)/P:0)*u.height});n(Lo(Lo({},h),{},{payload:Lo(Lo({},h.payload),{},{coordinate:_})}))}else n(h);return}if(o!=null){var R;if(typeof r=="function"){var N={activeTooltipIndex:h.payload.index==null?void 0:Number(h.payload.index),isTooltipActive:h.payload.active,activeIndex:h.payload.index==null?void 0:Number(h.payload.index),activeLabel:h.payload.label,activeDataKey:h.payload.dataKey,activeCoordinate:h.payload.coordinate},H=r(o,N);R=o[H]}else r==="value"&&(R=o.find($=>String($.value)===h.payload.label));var{coordinate:te}=h.payload;if(R==null||h.payload.active===!1||te==null||u==null){n(Dv({active:!1,coordinate:void 0,dataKey:void 0,index:null,label:void 0,sourceViewBox:void 0}));return}var{x:re,y:K}=te,V=Math.min(re,u.x+u.width),ue=Math.min(K,u.y+u.height),fe={x:l==="horizontal"?R.coordinate:V,y:l==="horizontal"?ue:R.coordinate},ge=Dv({active:h.payload.active,coordinate:fe,dataKey:h.payload.dataKey,index:String(R.index),label:h.payload.label,sourceViewBox:h.payload.sourceViewBox});n(ge)}}};return $s.on(Nv,d),()=>{$s.off(Nv,d)}},[f,n,t,e,r,o,l,u])}function NI(){var e=ye(ly),t=ye(sy),n=Pt();b.useEffect(()=>{if(e==null)return u6;var r=(o,l,u)=>{t!==u&&e===o&&n(TI(l))};return $s.on(tA,r),()=>{$s.off(tA,r)}},[n,t,e])}function $I(){var e=Pt();b.useEffect(()=>{e(AI())},[e]),RI(),NI()}function LI(e,t,n,r,o,l){var u=ye(x=>sI(x,e,t)),f=ye(sy),d=ye(ly),p=ye(HC),h=ye(OI),g=h?.active,y=pd();b.useEffect(()=>{if(!g&&d!=null&&f!=null){var x=Dv({active:l,coordinate:n,dataKey:u,index:o,label:typeof r=="number"?String(r):r,sourceViewBox:y});$s.emit(Nv,d,x,f)}},[g,n,u,o,r,f,d,p,l,y])}function aA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function iA(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?aA(Object(n),!0).forEach(function(r){BI(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):aA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function BI(e,t,n){return(t=UI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function UI(e){var t=II(e,"string");return typeof t=="symbol"?t:t+""}function II(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function qI(e){return e.dataKey}function HI(e,t){return b.isValidElement(e)?b.cloneElement(e,t):typeof e=="function"?b.createElement(e,t):b.createElement(o7,t)}var oA=[],YI={allowEscapeViewBox:{x:!1,y:!1},animationDuration:400,animationEasing:"ease",axisId:0,contentStyle:{},cursor:!0,filterNull:!0,isAnimationActive:!Hi.isSsr,itemSorter:"name",itemStyle:{},labelStyle:{},offset:10,reverseDirection:{x:!1,y:!1},separator:" : ",trigger:"hover",useTranslate3d:!1,wrapperStyle:{}};function c6(e){var t=Sn(e,YI),{active:n,allowEscapeViewBox:r,animationDuration:o,animationEasing:l,content:u,filterNull:f,isAnimationActive:d,offset:p,payloadUniqBy:h,position:g,reverseDirection:y,useTranslate3d:x,wrapperStyle:A,cursor:S,shared:E,trigger:T,defaultIndex:k,portal:M,axisId:P}=t,_=Pt(),R=typeof k=="number"?String(k):k;b.useEffect(()=>{_(dU({shared:E,trigger:T,axisId:P,active:n,defaultIndex:R}))},[_,E,T,P,n,R]);var N=pd(),H=RT(),te=lU(E),{activeIndex:re,isActive:K}=ye(Ie=>fI(Ie,te,T,R)),V=ye(Ie=>cI(Ie,te,T,R)),ue=ye(Ie=>a6(Ie,te,T,R)),fe=ye(Ie=>uI(Ie,te,T,R)),ge=V,$=yI(),G=n??K,[ie,ce]=ZR([ge,G]),Se=te==="axis"?ue:void 0;LI(te,T,fe,Se,re,G);var Ue=M??$;if(Ue==null)return null;var we=ge??oA;G||(we=oA),f&&we.length&&(we=ER(ge.filter(Ie=>Ie.value!=null&&(Ie.hide!==!0||t.includeHidden)),h,qI));var Me=we.length>0,Le=b.createElement(p7,{allowEscapeViewBox:r,animationDuration:o,animationEasing:l,isAnimationActive:d,active:G,coordinate:fe,hasPayload:Me,offset:p,position:g,reverseDirection:y,useTranslate3d:x,viewBox:N,wrapperStyle:A,lastBoundingBox:ie,innerRef:ce,hasPortalFromProps:!!M},HI(u,iA(iA({},t),{},{payload:we,label:Se,active:G,coordinate:fe,accessibilityLayer:H})));return b.createElement(b.Fragment,null,CP.createPortal(Le,Ue),G&&b.createElement(vI,{cursor:S,tooltipEventType:te,coordinate:fe,payload:ge,index:re}))}var f6=e=>null;f6.displayName="Cell";function KI(e,t,n){return(t=GI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function GI(e){var t=XI(e,"string");return typeof t=="symbol"?t:t+""}function XI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class VI{constructor(t){KI(this,"cache",new Map),this.maxSize=t}get(t){var n=this.cache.get(t);return n!==void 0&&(this.cache.delete(t),this.cache.set(t,n)),n}set(t,n){if(this.cache.has(t))this.cache.delete(t);else if(this.cache.size>=this.maxSize){var r=this.cache.keys().next().value;this.cache.delete(r)}this.cache.set(t,n)}clear(){this.cache.clear()}size(){return this.cache.size}}function lA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function FI(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?lA(Object(n),!0).forEach(function(r){WI(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):lA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function WI(e,t,n){return(t=ZI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ZI(e){var t=QI(e,"string");return typeof t=="symbol"?t:t+""}function QI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var JI={cacheSize:2e3,enableCache:!0},d6=FI({},JI),sA=new VI(d6.cacheSize),eq={position:"absolute",top:"-20000px",left:0,padding:0,margin:0,border:"none",whiteSpace:"pre"},uA="recharts_measurement_span";function tq(e,t){var n=t.fontSize||"",r=t.fontFamily||"",o=t.fontWeight||"",l=t.fontStyle||"",u=t.letterSpacing||"",f=t.textTransform||"";return"".concat(e,"|").concat(n,"|").concat(r,"|").concat(o,"|").concat(l,"|").concat(u,"|").concat(f)}var cA=(e,t)=>{try{var n=document.getElementById(uA);n||(n=document.createElement("span"),n.setAttribute("id",uA),n.setAttribute("aria-hidden","true"),document.body.appendChild(n)),Object.assign(n.style,eq,t),n.textContent="".concat(e);var r=n.getBoundingClientRect();return{width:r.width,height:r.height}}catch{return{width:0,height:0}}},Os=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t==null||Hi.isSsr)return{width:0,height:0};if(!d6.enableCache)return cA(t,n);var r=tq(t,n),o=sA.get(r);if(o)return o;var l=cA(t,n);return sA.set(r,l),l},fA=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,dA=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,nq=/^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,rq=/(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,p6={cm:96/2.54,mm:96/25.4,pt:96/72,pc:96/6,in:96,Q:96/(2.54*40),px:1},aq=Object.keys(p6),Uo="NaN";function iq(e,t){return e*p6[t]}class bn{static parse(t){var n,[,r,o]=(n=rq.exec(t))!==null&&n!==void 0?n:[];return new bn(parseFloat(r),o??"")}constructor(t,n){this.num=t,this.unit=n,this.num=t,this.unit=n,nr(t)&&(this.unit=""),n!==""&&!nq.test(n)&&(this.num=NaN,this.unit=""),aq.includes(n)&&(this.num=iq(t,n),this.unit="px")}add(t){return this.unit!==t.unit?new bn(NaN,""):new bn(this.num+t.num,this.unit)}subtract(t){return this.unit!==t.unit?new bn(NaN,""):new bn(this.num-t.num,this.unit)}multiply(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new bn(NaN,""):new bn(this.num*t.num,this.unit||t.unit)}divide(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new bn(NaN,""):new bn(this.num/t.num,this.unit||t.unit)}toString(){return"".concat(this.num).concat(this.unit)}isNaN(){return nr(this.num)}}function h6(e){if(e.includes(Uo))return Uo;for(var t=e;t.includes("*")||t.includes("/");){var n,[,r,o,l]=(n=fA.exec(t))!==null&&n!==void 0?n:[],u=bn.parse(r??""),f=bn.parse(l??""),d=o==="*"?u.multiply(f):u.divide(f);if(d.isNaN())return Uo;t=t.replace(fA,d.toString())}for(;t.includes("+")||/.-\d+(?:\.\d+)?/.test(t);){var p,[,h,g,y]=(p=dA.exec(t))!==null&&p!==void 0?p:[],x=bn.parse(h??""),A=bn.parse(y??""),S=g==="+"?x.add(A):x.subtract(A);if(S.isNaN())return Uo;t=t.replace(dA,S.toString())}return t}var pA=/\(([^()]*)\)/;function oq(e){for(var t=e,n;(n=pA.exec(t))!=null;){var[,r]=n;t=t.replace(pA,h6(r))}return t}function lq(e){var t=e.replace(/\s+/g,"");return t=oq(t),t=h6(t),t}function sq(e){try{return lq(e)}catch{return Uo}}function Tg(e){var t=sq(e.slice(5,-1));return t===Uo?"":t}var uq=["x","y","lineHeight","capHeight","scaleToFit","textAnchor","verticalAnchor","fill"],cq=["dx","dy","angle","className","breakAll"];function $v(){return $v=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},$v.apply(null,arguments)}function hA(e,t){if(e==null)return{};var n,r,o=fq(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function fq(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var m6=/[ \f\n\r\t\v\u2028\u2029]+/,g6=e=>{var{children:t,breakAll:n,style:r}=e;try{var o=[];ht(t)||(n?o=t.toString().split(""):o=t.toString().split(m6));var l=o.map(f=>({word:f,width:Os(f,r).width})),u=n?0:Os(" ",r).width;return{wordsWithComputedWidth:l,spaceWidth:u}}catch{return null}},dq=(e,t,n,r,o)=>{var{maxLines:l,children:u,style:f,breakAll:d}=e,p=be(l),h=u,g=function(){var K=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];return K.reduce((V,ue)=>{var{word:fe,width:ge}=ue,$=V[V.length-1];if($&&(r==null||o||$.width+ge+n<Number(r)))$.words.push(fe),$.width+=ge+n;else{var G={words:[fe],width:ge};V.push(G)}return V},[])},y=g(t),x=re=>re.reduce((K,V)=>K.width>V.width?K:V);if(!p||o)return y;var A=y.length>l||x(y).width>Number(r);if(!A)return y;for(var S="…",E=re=>{var K=h.slice(0,re),V=g6({breakAll:d,style:f,children:K+S}).wordsWithComputedWidth,ue=g(V),fe=ue.length>l||x(ue).width>Number(r);return[fe,ue]},T=0,k=h.length-1,M=0,P;T<=k&&M<=h.length-1;){var _=Math.floor((T+k)/2),R=_-1,[N,H]=E(R),[te]=E(_);if(!N&&!te&&(T=_+1),N&&te&&(k=_-1),!N&&te){P=H;break}M++}return P||y},mA=e=>{var t=ht(e)?[]:e.toString().split(m6);return[{words:t}]},pq=e=>{var{width:t,scaleToFit:n,children:r,style:o,breakAll:l,maxLines:u}=e;if((t||n)&&!Hi.isSsr){var f,d,p=g6({breakAll:l,children:r,style:o});if(p){var{wordsWithComputedWidth:h,spaceWidth:g}=p;f=h,d=g}else return mA(r);return dq({breakAll:l,children:r,maxLines:u,style:o},f,d,t,n)}return mA(r)},gA="#808080",_y=b.forwardRef((e,t)=>{var{x:n=0,y:r=0,lineHeight:o="1em",capHeight:l="0.71em",scaleToFit:u=!1,textAnchor:f="start",verticalAnchor:d="end",fill:p=gA}=e,h=hA(e,uq),g=b.useMemo(()=>pq({breakAll:h.breakAll,children:h.children,maxLines:h.maxLines,scaleToFit:u,style:h.style,width:h.width}),[h.breakAll,h.children,h.maxLines,u,h.style,h.width]),{dx:y,dy:x,angle:A,className:S,breakAll:E}=h,T=hA(h,cq);if(!Dr(n)||!Dr(r)||g.length===0)return null;var k=n+(be(y)?y:0),M=r+(be(x)?x:0),P;switch(d){case"start":P=Tg("calc(".concat(l,")"));break;case"middle":P=Tg("calc(".concat((g.length-1)/2," * -").concat(o," + (").concat(l," / 2))"));break;default:P=Tg("calc(".concat(g.length-1," * -").concat(o,")"));break}var _=[];if(u){var R=g[0].width,{width:N}=h;_.push("scale(".concat(be(N)?N/R:1,")"))}return A&&_.push("rotate(".concat(A,", ").concat(k,", ").concat(M,")")),_.length&&(T.transform=_.join(" ")),b.createElement("text",$v({},cn(T),{ref:t,x:k,y:M,className:tt("recharts-text",S),textAnchor:f,fill:p.includes("url")?gA:p}),g.map((H,te)=>{var re=H.words.join(E?"":" ");return b.createElement("tspan",{x:k,dy:te===0?P:o,key:"".concat(re,"-").concat(te)},re)}))});_y.displayName="Text";var hq=["labelRef"];function mq(e,t){if(e==null)return{};var n,r,o=gq(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function gq(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function vA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Et(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?vA(Object(n),!0).forEach(function(r){vq(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):vA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function vq(e,t,n){return(t=yq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function yq(e){var t=bq(e,"string");return typeof t=="symbol"?t:t+""}function bq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function ta(){return ta=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},ta.apply(null,arguments)}var v6=b.createContext(null),xq=e=>{var{x:t,y:n,width:r,height:o,children:l}=e,u=b.useMemo(()=>({x:t,y:n,width:r,height:o}),[t,n,r,o]);return b.createElement(v6.Provider,{value:u},l)},y6=()=>{var e=b.useContext(v6),t=pd();return e||t},wq=b.createContext(null),Sq=()=>{var e=b.useContext(wq),t=ye(VC);return e||t},Eq=e=>{var{value:t,formatter:n}=e,r=ht(e.children)?t:e.children;return typeof n=="function"?n(r):r},Py=e=>e!=null&&typeof e=="function",Aq=(e,t)=>{var n=xn(t-e),r=Math.min(Math.abs(t-e),360);return n*r},Oq=(e,t,n,r,o)=>{var{offset:l,className:u}=e,{cx:f,cy:d,innerRadius:p,outerRadius:h,startAngle:g,endAngle:y,clockWise:x}=o,A=(p+h)/2,S=Aq(g,y),E=S>=0?1:-1,T,k;switch(t){case"insideStart":T=g+E*l,k=x;break;case"insideEnd":T=y-E*l,k=!x;break;case"end":T=y+E*l,k=x;break;default:throw new Error("Unsupported position ".concat(t))}k=S<=0?k:!k;var M=Wt(f,d,A,T),P=Wt(f,d,A,T+(k?1:-1)*359),_="M".concat(M.x,",").concat(M.y,`
    A`).concat(A,",").concat(A,",0,1,").concat(k?0:1,`,
    `).concat(P.x,",").concat(P.y),R=ht(e.id)?Ts("recharts-radial-line-"):e.id;return b.createElement("text",ta({},r,{dominantBaseline:"central",className:tt("recharts-radial-bar-label",u)}),b.createElement("defs",null,b.createElement("path",{id:R,d:_})),b.createElement("textPath",{xlinkHref:"#".concat(R)},n))},jq=(e,t,n)=>{var{cx:r,cy:o,innerRadius:l,outerRadius:u,startAngle:f,endAngle:d}=e,p=(f+d)/2;if(n==="outside"){var{x:h,y:g}=Wt(r,o,u+t,p);return{x:h,y:g,textAnchor:h>=r?"start":"end",verticalAnchor:"middle"}}if(n==="center")return{x:r,y:o,textAnchor:"middle",verticalAnchor:"middle"};if(n==="centerTop")return{x:r,y:o,textAnchor:"middle",verticalAnchor:"start"};if(n==="centerBottom")return{x:r,y:o,textAnchor:"middle",verticalAnchor:"end"};var y=(l+u)/2,{x,y:A}=Wt(r,o,y,p);return{x,y:A,textAnchor:"middle",verticalAnchor:"middle"}},b6=e=>"cx"in e&&be(e.cx),Tq=(e,t)=>{var{parentViewBox:n,offset:r,position:o}=e,l;n!=null&&!b6(n)&&(l=n);var{x:u,y:f,width:d,height:p}=t,h=p>=0?1:-1,g=h*r,y=h>0?"end":"start",x=h>0?"start":"end",A=d>=0?1:-1,S=A*r,E=A>0?"end":"start",T=A>0?"start":"end";if(o==="top"){var k={x:u+d/2,y:f-h*r,textAnchor:"middle",verticalAnchor:y};return Et(Et({},k),l?{height:Math.max(f-l.y,0),width:d}:{})}if(o==="bottom"){var M={x:u+d/2,y:f+p+g,textAnchor:"middle",verticalAnchor:x};return Et(Et({},M),l?{height:Math.max(l.y+l.height-(f+p),0),width:d}:{})}if(o==="left"){var P={x:u-S,y:f+p/2,textAnchor:E,verticalAnchor:"middle"};return Et(Et({},P),l?{width:Math.max(P.x-l.x,0),height:p}:{})}if(o==="right"){var _={x:u+d+S,y:f+p/2,textAnchor:T,verticalAnchor:"middle"};return Et(Et({},_),l?{width:Math.max(l.x+l.width-_.x,0),height:p}:{})}var R=l?{width:d,height:p}:{};return o==="insideLeft"?Et({x:u+S,y:f+p/2,textAnchor:T,verticalAnchor:"middle"},R):o==="insideRight"?Et({x:u+d-S,y:f+p/2,textAnchor:E,verticalAnchor:"middle"},R):o==="insideTop"?Et({x:u+d/2,y:f+g,textAnchor:"middle",verticalAnchor:x},R):o==="insideBottom"?Et({x:u+d/2,y:f+p-g,textAnchor:"middle",verticalAnchor:y},R):o==="insideTopLeft"?Et({x:u+S,y:f+g,textAnchor:T,verticalAnchor:x},R):o==="insideTopRight"?Et({x:u+d-S,y:f+g,textAnchor:E,verticalAnchor:x},R):o==="insideBottomLeft"?Et({x:u+S,y:f+p-g,textAnchor:T,verticalAnchor:y},R):o==="insideBottomRight"?Et({x:u+d-S,y:f+p-g,textAnchor:E,verticalAnchor:y},R):o&&typeof o=="object"&&(be(o.x)||ua(o.x))&&(be(o.y)||ua(o.y))?Et({x:u+yr(o.x,d),y:f+yr(o.y,p),textAnchor:"end",verticalAnchor:"end"},R):Et({x:u+d/2,y:f+p/2,textAnchor:"middle",verticalAnchor:"middle"},R)},Cq={offset:5};function Ga(e){var t=Sn(e,Cq),{viewBox:n,position:r,value:o,children:l,content:u,className:f="",textBreakAll:d,labelRef:p}=t,h=Sq(),g=y6(),y=r==="center"?g:h??g,x=n||y;if(!x||ht(o)&&ht(l)&&!b.isValidElement(u)&&typeof u!="function")return null;var A=Et(Et({},t),{},{viewBox:x});if(b.isValidElement(u)){var{labelRef:S}=A,E=mq(A,hq);return b.cloneElement(u,E)}var T;if(typeof u=="function"){if(T=b.createElement(u,A),b.isValidElement(T))return T}else T=Eq(t);var k=b6(x),M=cn(t);if(k&&(r==="insideStart"||r==="insideEnd"||r==="end"))return Oq(t,r,T,M,x);var P=k?jq(x,t.offset,t.position):Tq(t,x);return b.createElement(_y,ta({ref:p,className:tt("recharts-label",f)},M,P,{breakAll:d}),T)}Ga.displayName="Label";var kq=(e,t,n)=>{if(!e)return null;var r={viewBox:t,labelRef:n};return e===!0?b.createElement(Ga,ta({key:"label-implicit"},r)):Dr(e)?b.createElement(Ga,ta({key:"label-implicit",value:e},r)):b.isValidElement(e)?e.type===Ga?b.cloneElement(e,Et({key:"label-implicit"},r)):b.createElement(Ga,ta({key:"label-implicit",content:e},r)):Py(e)?b.createElement(Ga,ta({key:"label-implicit",content:e},r)):e&&typeof e=="object"?b.createElement(Ga,ta({},e,{key:"label-implicit"},r)):null};function Mq(e){var{label:t,labelRef:n}=e,r=y6();return kq(t,r,n)||null}var Cg={},kg={},yA;function _q(){return yA||(yA=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n[n.length-1]}e.last=t})(kg)),kg}var Mg={},bA;function Pq(){return bA||(bA=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Array.isArray(n)?n:Array.from(n)}e.toArray=t})(Mg)),Mg}var xA;function Dq(){return xA||(xA=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=_q(),n=Pq(),r=A0();function o(l){if(r.isArrayLike(l))return t.last(n.toArray(l))}e.last=o})(Cg)),Cg}var _g,wA;function zq(){return wA||(wA=1,_g=Dq().last),_g}var Rq=zq();const Nq=ti(Rq);var $q=["valueAccessor"],Lq=["dataKey","clockWise","id","textBreakAll"];function Nf(){return Nf=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Nf.apply(null,arguments)}function SA(e,t){if(e==null)return{};var n,r,o=Bq(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function Bq(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var Uq=e=>Array.isArray(e.value)?Nq(e.value):e.value,x6=b.createContext(void 0),w6=x6.Provider,S6=b.createContext(void 0);S6.Provider;function Iq(){return b.useContext(x6)}function qq(){return b.useContext(S6)}function nf(e){var{valueAccessor:t=Uq}=e,n=SA(e,$q),{dataKey:r,clockWise:o,id:l,textBreakAll:u}=n,f=SA(n,Lq),d=Iq(),p=qq(),h=d||p;return!h||!h.length?null:b.createElement(vr,{className:"recharts-label-list"},h.map((g,y)=>{var x,A=ht(r)?t(g,y):qt(g&&g.payload,r),S=ht(l)?{}:{id:"".concat(l,"-").concat(y)};return b.createElement(Ga,Nf({key:"label-".concat(y)},cn(g),f,S,{fill:(x=n.fill)!==null&&x!==void 0?x:g.fill,parentViewBox:g.parentViewBox,value:A,textBreakAll:u,viewBox:g.viewBox,index:y}))}))}nf.displayName="LabelList";function E6(e){var{label:t}=e;return t?t===!0?b.createElement(nf,{key:"labelList-implicit"}):b.isValidElement(t)||Py(t)?b.createElement(nf,{key:"labelList-implicit",content:t}):typeof t=="object"?b.createElement(nf,Nf({key:"labelList-implicit"},t,{type:String(t.type)})):null:null}function Lv(){return Lv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Lv.apply(null,arguments)}var A6=e=>{var{cx:t,cy:n,r,className:o}=e,l=tt("recharts-dot",o);return t===+t&&n===+n&&r===+r?b.createElement("circle",Lv({},gr(e),S0(e),{className:l,cx:t,cy:n,r})):null},Hq={radiusAxis:{},angleAxis:{}},O6=Ln({name:"polarAxis",initialState:Hq,reducers:{addRadiusAxis(e,t){e.radiusAxis[t.payload.id]=t.payload},removeRadiusAxis(e,t){delete e.radiusAxis[t.payload.id]},addAngleAxis(e,t){e.angleAxis[t.payload.id]=t.payload},removeAngleAxis(e,t){delete e.angleAxis[t.payload.id]}}}),{addRadiusAxis:ZW,removeRadiusAxis:QW,addAngleAxis:JW,removeAngleAxis:eZ}=O6.actions,Yq=O6.reducer,Pg={exports:{}},et={};/**
 * @license React
 * react-is.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var EA;function Kq(){if(EA)return et;EA=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.consumer"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),p=Symbol.for("react.suspense_list"),h=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),y=Symbol.for("react.view_transition"),x=Symbol.for("react.client.reference");function A(S){if(typeof S=="object"&&S!==null){var E=S.$$typeof;switch(E){case e:switch(S=S.type,S){case n:case o:case r:case d:case p:case y:return S;default:switch(S=S&&S.$$typeof,S){case u:case f:case g:case h:return S;case l:return S;default:return E}}case t:return E}}}return et.ContextConsumer=l,et.ContextProvider=u,et.Element=e,et.ForwardRef=f,et.Fragment=n,et.Lazy=g,et.Memo=h,et.Portal=t,et.Profiler=o,et.StrictMode=r,et.Suspense=d,et.SuspenseList=p,et.isContextConsumer=function(S){return A(S)===l},et.isContextProvider=function(S){return A(S)===u},et.isElement=function(S){return typeof S=="object"&&S!==null&&S.$$typeof===e},et.isForwardRef=function(S){return A(S)===f},et.isFragment=function(S){return A(S)===n},et.isLazy=function(S){return A(S)===g},et.isMemo=function(S){return A(S)===h},et.isPortal=function(S){return A(S)===t},et.isProfiler=function(S){return A(S)===o},et.isStrictMode=function(S){return A(S)===r},et.isSuspense=function(S){return A(S)===d},et.isSuspenseList=function(S){return A(S)===p},et.isValidElementType=function(S){return typeof S=="string"||typeof S=="function"||S===n||S===o||S===r||S===d||S===p||typeof S=="object"&&S!==null&&(S.$$typeof===g||S.$$typeof===h||S.$$typeof===u||S.$$typeof===l||S.$$typeof===f||S.$$typeof===x||S.getModuleId!==void 0)},et.typeOf=A,et}var AA;function Gq(){return AA||(AA=1,Pg.exports=Kq()),Pg.exports}var Xq=Gq(),OA=e=>typeof e=="string"?e:e?e.displayName||e.name||"Component":"",jA=null,Dg=null,j6=e=>{if(e===jA&&Array.isArray(Dg))return Dg;var t=[];return b.Children.forEach(e,n=>{ht(n)||(Xq.isFragment(n)?t=t.concat(j6(n.props.children)):t.push(n))}),Dg=t,jA=e,t};function Vq(e,t){var n=[],r=[];return Array.isArray(t)?r=t.map(o=>OA(o)):r=[OA(t)],j6(e).forEach(o=>{var l=Go(o,"type.displayName")||Go(o,"type.name");r.indexOf(l)!==-1&&n.push(o)}),n}var T6=e=>e&&typeof e=="object"&&"clipDot"in e?!!e.clipDot:!0,zg={},TA;function Fq(){return TA||(TA=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){if(typeof n!="object"||n==null)return!1;if(Object.getPrototypeOf(n)===null)return!0;if(Object.prototype.toString.call(n)!=="[object Object]"){const o=n[Symbol.toStringTag];return o==null||!Object.getOwnPropertyDescriptor(n,Symbol.toStringTag)?.writable?!1:n.toString()===`[object ${o}]`}let r=n;for(;Object.getPrototypeOf(r)!==null;)r=Object.getPrototypeOf(r);return Object.getPrototypeOf(n)===r}e.isPlainObject=t})(zg)),zg}var Rg,CA;function Wq(){return CA||(CA=1,Rg=Fq().isPlainObject),Rg}var Zq=Wq();const Qq=ti(Zq);function kA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function MA(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?kA(Object(n),!0).forEach(function(r){Jq(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):kA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function Jq(e,t,n){return(t=eH(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function eH(e){var t=tH(e,"string");return typeof t=="symbol"?t:t+""}function tH(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function $f(){return $f=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},$f.apply(null,arguments)}var _A=(e,t,n,r,o)=>{var l=n-r,u;return u="M ".concat(e,",").concat(t),u+="L ".concat(e+n,",").concat(t),u+="L ".concat(e+n-l/2,",").concat(t+o),u+="L ".concat(e+n-l/2-r,",").concat(t+o),u+="L ".concat(e,",").concat(t," Z"),u},nH={x:0,y:0,upperWidth:0,lowerWidth:0,height:0,isUpdateAnimationActive:!1,animationBegin:0,animationDuration:1500,animationEasing:"ease"},rH=e=>{var t=Sn(e,nH),{x:n,y:r,upperWidth:o,lowerWidth:l,height:u,className:f}=t,{animationEasing:d,animationDuration:p,animationBegin:h,isUpdateAnimationActive:g}=t,y=b.useRef(null),[x,A]=b.useState(-1),S=b.useRef(o),E=b.useRef(l),T=b.useRef(u),k=b.useRef(n),M=b.useRef(r),P=vd(e,"trapezoid-");if(b.useEffect(()=>{if(y.current&&y.current.getTotalLength)try{var fe=y.current.getTotalLength();fe&&A(fe)}catch{}},[]),n!==+n||r!==+r||o!==+o||l!==+l||u!==+u||o===0&&l===0||u===0)return null;var _=tt("recharts-trapezoid",f);if(!g)return b.createElement("g",null,b.createElement("path",$f({},cn(t),{className:_,d:_A(n,r,o,l,u)})));var R=S.current,N=E.current,H=T.current,te=k.current,re=M.current,K="0px ".concat(x===-1?1:x,"px"),V="".concat(x,"px 0px"),ue=$T(["strokeDasharray"],p,d);return b.createElement(gd,{animationId:P,key:P,canBegin:x>0,duration:p,easing:d,isActive:g,begin:h},fe=>{var ge=Tt(R,o,fe),$=Tt(N,l,fe),G=Tt(H,u,fe),ie=Tt(te,n,fe),ce=Tt(re,r,fe);y.current&&(S.current=ge,E.current=$,T.current=G,k.current=ie,M.current=ce);var Se=fe>0?{transition:ue,strokeDasharray:V}:{strokeDasharray:K};return b.createElement("path",$f({},cn(t),{className:_,d:_A(ie,ce,ge,$,G),ref:y,style:MA(MA({},Se),t.style)}))})},aH=["option","shapeType","propTransformer","activeClassName","isActive"];function iH(e,t){if(e==null)return{};var n,r,o=oH(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function oH(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function PA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Lf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?PA(Object(n),!0).forEach(function(r){lH(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):PA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function lH(e,t,n){return(t=sH(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function sH(e){var t=uH(e,"string");return typeof t=="symbol"?t:t+""}function uH(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function cH(e,t){return Lf(Lf({},t),e)}function fH(e,t){return e==="symbols"}function DA(e){var{shapeType:t,elementProps:n}=e;switch(t){case"rectangle":return b.createElement(IT,n);case"trapezoid":return b.createElement(rH,n);case"sector":return b.createElement(YT,n);case"symbols":if(fH(t))return b.createElement(Lj,n);break;default:return null}}function dH(e){return b.isValidElement(e)?e.props:e}function pH(e){var{option:t,shapeType:n,propTransformer:r=cH,activeClassName:o="recharts-active-shape",isActive:l}=e,u=iH(e,aH),f;if(b.isValidElement(t))f=b.cloneElement(t,Lf(Lf({},u),dH(t)));else if(typeof t=="function")f=t(u);else if(Qq(t)&&typeof t!="boolean"){var d=r(t,u);f=b.createElement(DA,{shapeType:n,elementProps:d})}else{var p=u;f=b.createElement(DA,{shapeType:n,elementProps:p})}return l?b.createElement(vr,{className:o},f):f}var C6=(e,t)=>{var n=Pt();return(r,o)=>l=>{e?.(r,o,l),n(Lk({activeIndex:String(o),activeDataKey:t,activeCoordinate:r.tooltipPosition}))}},k6=e=>{var t=Pt();return(n,r)=>o=>{e?.(n,r,o),t(pU())}},M6=(e,t)=>{var n=Pt();return(r,o)=>l=>{e?.(r,o,l),n(hU({activeIndex:String(o),activeDataKey:t,activeCoordinate:r.tooltipPosition}))}};function _6(e){var{fn:t,args:n}=e,r=Pt(),o=fn();return b.useLayoutEffect(()=>{if(!o){var l=t(n);return r(cU(l)),()=>{r(fU(l))}}},[t,n,r,o]),null}var hH=()=>{};function P6(e){var{legendPayload:t}=e,n=Pt(),r=fn();return b.useLayoutEffect(()=>r?hH:(n(J5(t)),()=>{n(e7(t))}),[n,r,t]),null}var Ng,mH=()=>{var[e]=b.useState(()=>Ts("uid-"));return e},gH=(Ng=C4.useId)!==null&&Ng!==void 0?Ng:mH;function vH(e,t){var n=gH();return t||(e?"".concat(e,"-").concat(n):n)}var yH=b.createContext(void 0),D6=e=>{var{id:t,type:n,children:r}=e,o=vH("recharts-".concat(n),t);return b.createElement(yH.Provider,{value:o},r(o))},bH={cartesianItems:[],polarItems:[]},z6=Ln({name:"graphicalItems",initialState:bH,reducers:{addCartesianGraphicalItem:{reducer(e,t){e.cartesianItems.push(t.payload)},prepare:ln()},replaceCartesianGraphicalItem:{reducer(e,t){var{prev:n,next:r}=t.payload,o=oa(e).cartesianItems.indexOf(n);o>-1&&(e.cartesianItems[o]=r)},prepare:ln()},removeCartesianGraphicalItem:{reducer(e,t){var n=oa(e).cartesianItems.indexOf(t.payload);n>-1&&e.cartesianItems.splice(n,1)},prepare:ln()},addPolarGraphicalItem:{reducer(e,t){e.polarItems.push(t.payload)},prepare:ln()},removePolarGraphicalItem:{reducer(e,t){var n=oa(e).polarItems.indexOf(t.payload);n>-1&&e.polarItems.splice(n,1)},prepare:ln()}}}),{addCartesianGraphicalItem:xH,replaceCartesianGraphicalItem:wH,removeCartesianGraphicalItem:SH,addPolarGraphicalItem:tZ,removePolarGraphicalItem:nZ}=z6.actions,EH=z6.reducer;function R6(e){var t=Pt(),n=b.useRef(null);return b.useLayoutEffect(()=>{n.current===null?t(xH(e)):n.current!==e&&t(wH({prev:n.current,next:e})),n.current=e},[t,e]),b.useLayoutEffect(()=>()=>{n.current&&(t(SH(n.current)),n.current=null)},[t]),null}function zA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function RA(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?zA(Object(n),!0).forEach(function(r){AH(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):zA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function AH(e,t,n){return(t=OH(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function OH(e){var t=jH(e,"string");return typeof t=="symbol"?t:t+""}function jH(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var TH={xAxis:{},yAxis:{},zAxis:{}},N6=Ln({name:"cartesianAxis",initialState:TH,reducers:{addXAxis:{reducer(e,t){e.xAxis[t.payload.id]=t.payload},prepare:ln()},removeXAxis:{reducer(e,t){delete e.xAxis[t.payload.id]},prepare:ln()},addYAxis:{reducer(e,t){e.yAxis[t.payload.id]=t.payload},prepare:ln()},removeYAxis:{reducer(e,t){delete e.yAxis[t.payload.id]},prepare:ln()},addZAxis:{reducer(e,t){e.zAxis[t.payload.id]=t.payload},prepare:ln()},removeZAxis:{reducer(e,t){delete e.zAxis[t.payload.id]},prepare:ln()},updateYAxisWidth(e,t){var{id:n,width:r}=t.payload,o=e.yAxis[n];if(o){var l=o.widthHistory||[];if(l.length===3&&l[0]===l[2]&&r===l[1]&&r!==o.width&&Math.abs(r-l[0])<=1)return;var u=[...l,r].slice(-3);e.yAxis[n]=RA(RA({},e.yAxis[n]),{},{width:r,widthHistory:u})}}}}),{addXAxis:CH,removeXAxis:kH,addYAxis:MH,removeYAxis:_H,addZAxis:rZ,removeZAxis:aZ,updateYAxisWidth:PH}=N6.actions,DH=N6.reducer,zH=Y([Ht],e=>{if(e)return{top:e.top,bottom:e.bottom,left:e.left,right:e.right}}),RH=Y([zH,ma,ga],(e,t,n)=>{if(!(!e||t==null||n==null))return{x:e.left,y:e.top,width:Math.max(0,t-e.left-e.right),height:Math.max(0,n-e.top-e.bottom)}}),Dy=()=>ye(RH),NH=()=>ye(eI);function NA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function $A(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?NA(Object(n),!0).forEach(function(r){$H(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):NA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function $H(e,t,n){return(t=LH(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function LH(e){var t=BH(e,"string");return typeof t=="symbol"?t:t+""}function BH(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var UH=e=>{var{point:t,childIndex:n,mainColor:r,activeDot:o,dataKey:l}=e;if(o===!1||t.x==null||t.y==null)return null;var u=$A($A({index:n,dataKey:l,cx:t.x,cy:t.y,r:4,fill:r??"none",strokeWidth:2,stroke:"#fff",payload:t.payload,value:t.value},Us(o)),S0(o)),f;return b.isValidElement(o)?f=b.cloneElement(o,u):typeof o=="function"?f=o(u):f=b.createElement(A6,u),b.createElement(vr,{className:"recharts-active-dot"},f)};function IH(e){var{points:t,mainColor:n,activeDot:r,itemDataKey:o}=e,l=ye(Bi),u=NH();if(t==null||u==null)return null;var f=t.find(d=>u.includes(d.payload));return ht(f)?null:UH({point:f,childIndex:Number(l),mainColor:n,dataKey:o,activeDot:r})}var qH="Invariant failed";function HH(e,t){throw new Error(qH)}var YH=["x","y"];function Bv(){return Bv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Bv.apply(null,arguments)}function LA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function ys(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?LA(Object(n),!0).forEach(function(r){KH(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):LA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function KH(e,t,n){return(t=GH(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function GH(e){var t=XH(e,"string");return typeof t=="symbol"?t:t+""}function XH(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function VH(e,t){if(e==null)return{};var n,r,o=FH(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function FH(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function WH(e,t){var{x:n,y:r}=e,o=VH(e,YH),l="".concat(n),u=parseInt(l,10),f="".concat(r),d=parseInt(f,10),p="".concat(t.height||o.height),h=parseInt(p,10),g="".concat(t.width||o.width),y=parseInt(g,10);return ys(ys(ys(ys(ys({},t),o),u?{x:u}:{}),d?{y:d}:{}),{},{height:h,width:y,name:t.name,radius:t.radius})}function zy(e){return b.createElement(pH,Bv({shapeType:"rectangle",propTransformer:WH,activeClassName:"recharts-active-bar"},e))}var ZH=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0;return(r,o)=>{if(be(t))return t;var l=be(r)||ht(r);return l?t(r,o):(l||HH(),n)}},QH={},$6=Ln({name:"errorBars",initialState:QH,reducers:{addErrorBar:(e,t)=>{var{itemId:n,errorBar:r}=t.payload;e[n]||(e[n]=[]),e[n].push(r)},replaceErrorBar:(e,t)=>{var{itemId:n,prev:r,next:o}=t.payload;e[n]&&(e[n]=e[n].map(l=>l.dataKey===r.dataKey&&l.direction===r.direction?o:l))},removeErrorBar:(e,t)=>{var{itemId:n,errorBar:r}=t.payload;e[n]&&(e[n]=e[n].filter(o=>o.dataKey!==r.dataKey||o.direction!==r.direction))}}}),{addErrorBar:iZ,replaceErrorBar:oZ,removeErrorBar:lZ}=$6.actions,JH=$6.reducer,eY=["children"];function tY(e,t){if(e==null)return{};var n,r,o=nY(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function nY(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var rY={data:[],xAxisId:"xAxis-0",yAxisId:"yAxis-0",dataPointFormatter:()=>({x:0,y:0,value:0}),errorBarOffset:0},aY=b.createContext(rY);function L6(e){var{children:t}=e,n=tY(e,eY);return b.createElement(aY.Provider,{value:n},t)}function Ry(e,t){var n,r,o=ye(p=>ya(p,e)),l=ye(p=>ba(p,t)),u=(n=o?.allowDataOverflow)!==null&&n!==void 0?n:_n.allowDataOverflow,f=(r=l?.allowDataOverflow)!==null&&r!==void 0?r:Pn.allowDataOverflow,d=u||f;return{needClip:d,needClipX:u,needClipY:f}}function B6(e){var{xAxisId:t,yAxisId:n,clipPathId:r}=e,o=Dy(),{needClipX:l,needClipY:u,needClip:f}=Ry(t,n);if(!f)return null;var{x:d,y:p,width:h,height:g}=o;return b.createElement("clipPath",{id:"clipPath-".concat(r)},b.createElement("rect",{x:l?d:d-h/2,y:u?p:p-g/2,width:l?h:h*2,height:u?g:g*2}))}var iY=["onMouseEnter","onMouseLeave","onClick"],oY=["value","background","tooltipPosition"],lY=["id"],sY=["onMouseEnter","onClick","onMouseLeave"];function ei(){return ei=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},ei.apply(null,arguments)}function BA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function sn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?BA(Object(n),!0).forEach(function(r){uY(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):BA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function uY(e,t,n){return(t=cY(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function cY(e){var t=fY(e,"string");return typeof t=="symbol"?t:t+""}function fY(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Bf(e,t){if(e==null)return{};var n,r,o=dY(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function dY(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var pY=e=>{var{dataKey:t,name:n,fill:r,legendType:o,hide:l}=e;return[{inactive:l,dataKey:t,type:o,color:r,value:sd(n,t),payload:e}]};function hY(e){var{dataKey:t,stroke:n,strokeWidth:r,fill:o,name:l,hide:u,unit:f}=e;return{dataDefinedOnItem:void 0,positions:void 0,settings:{stroke:n,strokeWidth:r,fill:o,dataKey:t,nameKey:void 0,name:sd(l,t),hide:u,type:e.tooltipType,color:e.fill,unit:f}}}function mY(e){var t=ye(Bi),{data:n,dataKey:r,background:o,allOtherBarProps:l}=e,{onMouseEnter:u,onMouseLeave:f,onClick:d}=l,p=Bf(l,iY),h=C6(u,r),g=k6(f),y=M6(d,r);if(!o||n==null)return null;var x=Us(o);return b.createElement(b.Fragment,null,n.map((A,S)=>{var{value:E,background:T,tooltipPosition:k}=A,M=Bf(A,oY);if(!T)return null;var P=h(A,S),_=g(A,S),R=y(A,S),N=sn(sn(sn(sn(sn({option:o,isActive:String(S)===t},M),{},{fill:"#eee"},T),x),E0(p,A,S)),{},{onMouseEnter:P,onMouseLeave:_,onClick:R,dataKey:r,index:S,className:"recharts-bar-background-rectangle"});return b.createElement(zy,ei({key:"background-bar-".concat(S)},N))}))}function gY(e){var{showLabels:t,children:n,rects:r}=e,o=r?.map(l=>{var u={x:l.x,y:l.y,width:l.width,height:l.height};return sn(sn({},u),{},{value:l.value,payload:l.payload,parentViewBox:l.parentViewBox,viewBox:u,fill:l.fill})});return b.createElement(w6,{value:t?o:void 0},n)}function vY(e){var{shape:t,activeBar:n,baseProps:r,entry:o,index:l,dataKey:u}=e,f=ye(Bi),d=ye(Jk),p=n&&String(l)===f&&(d==null||u===d),h=p?n:t;return b.createElement(zy,ei({},r,{name:String(r.name)},o,{isActive:p,option:h,index:l,dataKey:u}))}function yY(e){var{shape:t,baseProps:n,entry:r,index:o,dataKey:l}=e;return b.createElement(zy,ei({},n,{name:String(n.name)},r,{isActive:!1,option:t,index:o,dataKey:l}))}function bY(e){var{data:t,props:n}=e,r=gr(n),{id:o}=r,l=Bf(r,lY),{shape:u,dataKey:f,activeBar:d}=n,{onMouseEnter:p,onClick:h,onMouseLeave:g}=n,y=Bf(n,sY),x=C6(p,f),A=k6(g),S=M6(h,f);return t?b.createElement(b.Fragment,null,t.map((E,T)=>b.createElement(vr,ei({key:"rectangle-".concat(E?.x,"-").concat(E?.y,"-").concat(E?.value,"-").concat(T),className:"recharts-bar-rectangle"},E0(y,E,T),{onMouseEnter:x(E,T),onMouseLeave:A(E,T),onClick:S(E,T)}),d?b.createElement(vY,{shape:u,activeBar:d,baseProps:l,entry:E,index:T,dataKey:f}):b.createElement(yY,{shape:u,baseProps:l,entry:E,index:T,dataKey:f})))):null}function xY(e){var{props:t,previousRectanglesRef:n}=e,{data:r,layout:o,isAnimationActive:l,animationBegin:u,animationDuration:f,animationEasing:d,onAnimationEnd:p,onAnimationStart:h}=t,g=n.current,y=vd(t,"recharts-bar-"),[x,A]=b.useState(!1),S=!x,E=b.useCallback(()=>{typeof p=="function"&&p(),A(!1)},[p]),T=b.useCallback(()=>{typeof h=="function"&&h(),A(!0)},[h]);return b.createElement(gY,{showLabels:S,rects:r},b.createElement(gd,{animationId:y,begin:u,duration:f,isActive:l,easing:d,onAnimationEnd:E,onAnimationStart:T,key:y},k=>{var M=k===1?r:r?.map((P,_)=>{var R=g&&g[_];if(R)return sn(sn({},P),{},{x:Tt(R.x,P.x,k),y:Tt(R.y,P.y,k),width:Tt(R.width,P.width,k),height:Tt(R.height,P.height,k)});if(o==="horizontal"){var N=Tt(0,P.height,k);return sn(sn({},P),{},{y:P.y+P.height-N,height:N})}var H=Tt(0,P.width,k);return sn(sn({},P),{},{width:H})});return k>0&&(n.current=M??null),M==null?null:b.createElement(vr,null,b.createElement(bY,{props:t,data:M}))}),b.createElement(E6,{label:t.label}),t.children)}function wY(e){var t=b.useRef(null);return b.createElement(xY,{previousRectanglesRef:t,props:e})}var U6=0,SY=(e,t)=>{var n=Array.isArray(e.value)?e.value[1]:e.value;return{x:e.x,y:e.y,value:n,errorVal:qt(e,t)}};class EY extends b.PureComponent{render(){var{hide:t,data:n,dataKey:r,className:o,xAxisId:l,yAxisId:u,needClip:f,background:d,id:p}=this.props;if(t||n==null)return null;var h=tt("recharts-bar",o),g=p;return b.createElement(vr,{className:h,id:p},f&&b.createElement("defs",null,b.createElement(B6,{clipPathId:g,xAxisId:l,yAxisId:u})),b.createElement(vr,{className:"recharts-bar-rectangles",clipPath:f?"url(#clipPath-".concat(g,")"):void 0},b.createElement(mY,{data:n,dataKey:r,background:d,allOtherBarProps:this.props}),b.createElement(wY,this.props)))}}var AY={activeBar:!1,animationBegin:0,animationDuration:400,animationEasing:"ease",hide:!1,isAnimationActive:!Hi.isSsr,legendType:"rect",minPointSize:U6,xAxisId:0,yAxisId:0};function OY(e){var{xAxisId:t,yAxisId:n,hide:r,legendType:o,minPointSize:l,activeBar:u,animationBegin:f,animationDuration:d,animationEasing:p,isAnimationActive:h}=e,{needClip:g}=Ry(t,n),y=hd(),x=fn(),A=Vq(e.children,f6),S=ye(k=>JY(k,t,n,x,e.id,A));if(y!=="vertical"&&y!=="horizontal")return null;var E,T=S?.[0];return T==null||T.height==null||T.width==null?E=0:E=y==="vertical"?T.height/2:T.width/2,b.createElement(L6,{xAxisId:t,yAxisId:n,data:S,dataPointFormatter:SY,errorBarOffset:E},b.createElement(EY,ei({},e,{layout:y,needClip:g,data:S,xAxisId:t,yAxisId:n,hide:r,legendType:o,minPointSize:l,activeBar:u,animationBegin:f,animationDuration:d,animationEasing:p,isAnimationActive:h})))}function jY(e){var{layout:t,barSettings:{dataKey:n,minPointSize:r},pos:o,bandSize:l,xAxis:u,yAxis:f,xAxisTicks:d,yAxisTicks:p,stackedData:h,displayedData:g,offset:y,cells:x,parentViewBox:A}=e,S=t==="horizontal"?f:u,E=h?S.scale.domain():null,T=m5({numericAxis:S});return g.map((k,M)=>{var P,_,R,N,H,te;h?P=u5(h[M],E):(P=qt(k,n),Array.isArray(P)||(P=[T,P]));var re=ZH(r,U6)(P[1],M);if(t==="horizontal"){var K,[V,ue]=[f.scale(P[0]),f.scale(P[1])];_=A2({axis:u,ticks:d,bandSize:l,offset:o.offset,entry:k,index:M}),R=(K=ue??V)!==null&&K!==void 0?K:void 0,N=o.size;var fe=V-ue;if(H=nr(fe)?0:fe,te={x:_,y:y.top,width:N,height:y.height},Math.abs(re)>0&&Math.abs(H)<Math.abs(re)){var ge=xn(H||re)*(Math.abs(re)-Math.abs(H));R-=ge,H+=ge}}else{var[$,G]=[u.scale(P[0]),u.scale(P[1])];if(_=$,R=A2({axis:f,ticks:p,bandSize:l,offset:o.offset,entry:k,index:M}),N=G-$,H=o.size,te={x:y.left,y:R,width:y.width,height:H},Math.abs(re)>0&&Math.abs(N)<Math.abs(re)){var ie=xn(N||re)*(Math.abs(re)-Math.abs(N));N+=ie}}if(_==null||R==null||N==null||H==null)return null;var ce=sn(sn({},k),{},{x:_,y:R,width:N,height:H,value:h?P:P[1],payload:k,background:te,tooltipPosition:{x:_+N/2,y:R+H/2},parentViewBox:A},x&&x[M]&&x[M].props);return ce}).filter(Boolean)}function TY(e){var t=Sn(e,AY),n=fn();return b.createElement(D6,{id:t.id,type:"bar"},r=>b.createElement(b.Fragment,null,b.createElement(P6,{legendPayload:pY(t)}),b.createElement(_6,{fn:hY,args:t}),b.createElement(R6,{type:"bar",id:r,data:void 0,xAxisId:t.xAxisId,yAxisId:t.yAxisId,zAxisId:0,dataKey:t.dataKey,stackId:h5(t.stackId),hide:t.hide,barSize:t.barSize,minPointSize:t.minPointSize,maxBarSize:t.maxBarSize,isPanorama:n}),b.createElement(OY,ei({},t,{id:r}))))}var I6=b.memo(TY);I6.displayName="Bar";function UA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Bc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?UA(Object(n),!0).forEach(function(r){CY(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):UA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function CY(e,t,n){return(t=kY(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function kY(e){var t=MY(e,"string");return typeof t=="symbol"?t:t+""}function MY(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var _Y=(e,t)=>t,PY=(e,t,n)=>n,DY=(e,t,n,r)=>r,zY=(e,t,n,r,o)=>o,tu=Y([Dd,zY],(e,t)=>e.filter(n=>n.type==="bar").find(n=>n.id===t)),RY=Y([tu],e=>e?.maxBarSize),NY=(e,t,n,r,o,l)=>l,IA=(e,t,n)=>{var r=n??e;if(!ht(r))return yr(r,t,0)},$Y=Y([Ke,Dd,_Y,PY,DY],(e,t,n,r,o)=>t.filter(l=>e==="horizontal"?l.xAxisId===n:l.yAxisId===r).filter(l=>l.isPanorama===o).filter(l=>l.hide===!1).filter(l=>l.type==="bar")),LY=(e,t,n,r)=>{var o=Ke(e);return o==="horizontal"?Pv(e,"yAxis",n,r):Pv(e,"xAxis",t,r)},BY=(e,t,n)=>{var r=Ke(e);return r==="horizontal"?GE(e,"xAxis",t):GE(e,"yAxis",n)},UY=(e,t,n)=>{var r={},o=e.filter(Md),l=e.filter(p=>p.stackId==null),u=o.reduce((p,h)=>(p[h.stackId]||(p[h.stackId]=[]),p[h.stackId].push(h),p),r),f=Object.entries(u).map(p=>{var[h,g]=p,y=g.map(A=>A.dataKey),x=IA(t,n,g[0].barSize);return{stackId:h,dataKeys:y,barSize:x}}),d=l.map(p=>{var h=[p.dataKey].filter(y=>y!=null),g=IA(t,n,p.barSize);return{stackId:void 0,dataKeys:h,barSize:g}});return[...f,...d]},IY=Y([$Y,oB,BY],UY),qY=(e,t,n,r,o)=>{var l,u,f=tu(e,t,n,r,o);if(f!=null){var d=Ke(e),p=IC(e),{maxBarSize:h}=f,g=ht(h)?p:h,y,x;return d==="horizontal"?(y=Ja(e,"xAxis",t,r),x=Qa(e,"xAxis",t,r)):(y=Ja(e,"yAxis",n,r),x=Qa(e,"yAxis",n,r)),(l=(u=Ms(y,x,!0))!==null&&u!==void 0?u:g)!==null&&l!==void 0?l:0}},q6=(e,t,n,r)=>{var o=Ke(e),l,u;return o==="horizontal"?(l=Ja(e,"xAxis",t,r),u=Qa(e,"xAxis",t,r)):(l=Ja(e,"yAxis",n,r),u=Qa(e,"yAxis",n,r)),Ms(l,u)};function HY(e,t,n,r,o){var l=r.length;if(!(l<1)){var u=yr(e,n,0,!0),f,d=[];if(rn(r[0].barSize)){var p=!1,h=n/l,g=r.reduce((T,k)=>T+(k.barSize||0),0);g+=(l-1)*u,g>=n&&(g-=(l-1)*u,u=0),g>=n&&h>0&&(p=!0,h*=.9,g=l*h);var y=(n-g)/2>>0,x={offset:y-u,size:0};f=r.reduce((T,k)=>{var M,P={stackId:k.stackId,dataKeys:k.dataKeys,position:{offset:x.offset+x.size+u,size:p?h:(M=k.barSize)!==null&&M!==void 0?M:0}},_=[...T,P];return x=_[_.length-1].position,_},d)}else{var A=yr(t,n,0,!0);n-2*A-(l-1)*u<=0&&(u=0);var S=(n-2*A-(l-1)*u)/l;S>1&&(S>>=0);var E=rn(o)?Math.min(S,o):S;f=r.reduce((T,k,M)=>[...T,{stackId:k.stackId,dataKeys:k.dataKeys,position:{offset:A+(S+u)*M+(S-E)/2,size:E}}],d)}return f}}var YY=(e,t,n,r,o,l,u)=>{var f=ht(u)?t:u,d=HY(n,r,o!==l?o:l,e,f);return o!==l&&d!=null&&(d=d.map(p=>Bc(Bc({},p),{},{position:Bc(Bc({},p.position),{},{offset:p.position.offset-o/2})}))),d},KY=Y([IY,IC,iB,qC,qY,q6,RY],YY),GY=(e,t,n,r)=>Ja(e,"xAxis",t,r),XY=(e,t,n,r)=>Ja(e,"yAxis",n,r),VY=(e,t,n,r)=>Qa(e,"xAxis",t,r),FY=(e,t,n,r)=>Qa(e,"yAxis",n,r),WY=Y([KY,tu],(e,t)=>{if(!(e==null||t==null)){var n=e.find(r=>r.stackId===t.stackId&&t.dataKey!=null&&r.dataKeys.includes(t.dataKey));if(n!=null)return n.position}}),ZY=(e,t)=>{var n=dy(t);if(!(!e||n==null||t==null)){var{stackId:r}=t;if(r!=null){var o=e[r];if(o){var{stackedData:l}=o;if(l)return l.find(u=>u.key===n)}}}},QY=Y([LY,tu],ZY),JY=Y([Ht,D0,GY,XY,VY,FY,WY,Ke,Ad,q6,QY,tu,NY],(e,t,n,r,o,l,u,f,d,p,h,g,y)=>{var{chartData:x,dataStartIndex:A,dataEndIndex:S}=d;if(!(g==null||u==null||t==null||f!=="horizontal"&&f!=="vertical"||n==null||r==null||o==null||l==null||p==null)){var{data:E}=g,T;if(E!=null&&E.length>0?T=E:T=x?.slice(A,S+1),T!=null)return jY({layout:f,barSettings:g,pos:u,parentViewBox:t,bandSize:p,xAxis:n,yAxis:r,xAxisTicks:o,yAxisTicks:l,stackedData:h,displayedData:T,offset:e,cells:y})}}),eK=e=>{var{chartData:t}=e,n=Pt(),r=fn();return b.useEffect(()=>r?()=>{}:(n(nA(t)),()=>{n(nA(void 0))}),[t,n,r]),null},qA={x:0,y:0,width:0,height:0,padding:{top:0,right:0,bottom:0,left:0}},H6=Ln({name:"brush",initialState:qA,reducers:{setBrushSettings(e,t){return t.payload==null?qA:t.payload}}}),{setBrushSettings:sZ}=H6.actions,tK=H6.reducer;function nK(e,t,n){return(t=rK(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function rK(e){var t=aK(e,"string");return typeof t=="symbol"?t:t+""}function aK(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class Ny{static create(t){return new Ny(t)}constructor(t){this.scale=t}get domain(){return this.scale.domain}get range(){return this.scale.range}get rangeMin(){return this.range()[0]}get rangeMax(){return this.range()[1]}get bandwidth(){return this.scale.bandwidth}apply(t){var{bandAware:n,position:r}=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t!==void 0){if(r)switch(r){case"start":return this.scale(t);case"middle":{var o=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+o}case"end":{var l=this.bandwidth?this.bandwidth():0;return this.scale(t)+l}default:return this.scale(t)}if(n){var u=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+u}return this.scale(t)}}isInRange(t){var n=this.range(),r=n[0],o=n[n.length-1];return r<=o?t>=r&&t<=o:t>=o&&t<=r}}nK(Ny,"EPS",1e-4);function iK(e){return(e%180+180)%180}var oK=function(t){var{width:n,height:r}=t,o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,l=iK(o),u=l*Math.PI/180,f=Math.atan(r/n),d=u>f&&u<Math.PI-f?r/Math.sin(u):n/Math.cos(u);return Math.abs(d)},lK={dots:[],areas:[],lines:[]},Y6=Ln({name:"referenceElements",initialState:lK,reducers:{addDot:(e,t)=>{e.dots.push(t.payload)},removeDot:(e,t)=>{var n=oa(e).dots.findIndex(r=>r===t.payload);n!==-1&&e.dots.splice(n,1)},addArea:(e,t)=>{e.areas.push(t.payload)},removeArea:(e,t)=>{var n=oa(e).areas.findIndex(r=>r===t.payload);n!==-1&&e.areas.splice(n,1)},addLine:(e,t)=>{e.lines.push(t.payload)},removeLine:(e,t)=>{var n=oa(e).lines.findIndex(r=>r===t.payload);n!==-1&&e.lines.splice(n,1)}}}),{addDot:uZ,removeDot:cZ,addArea:fZ,removeArea:dZ,addLine:pZ,removeLine:hZ}=Y6.actions,sK=Y6.reducer,uK=b.createContext(void 0),cK=e=>{var{children:t}=e,[n]=b.useState("".concat(Ts("recharts"),"-clip")),r=Dy();if(r==null)return null;var{x:o,y:l,width:u,height:f}=r;return b.createElement(uK.Provider,{value:n},b.createElement("defs",null,b.createElement("clipPath",{id:n},b.createElement("rect",{x:o,y:l,height:f,width:u}))),t)};function Qo(e,t){for(var n in e)if({}.hasOwnProperty.call(e,n)&&(!{}.hasOwnProperty.call(t,n)||e[n]!==t[n]))return!1;for(var r in t)if({}.hasOwnProperty.call(t,r)&&!{}.hasOwnProperty.call(e,r))return!1;return!0}function K6(e,t,n){if(t<1)return[];if(t===1&&n===void 0)return e;for(var r=[],o=0;o<e.length;o+=t)r.push(e[o]);return r}function fK(e,t,n){var r={width:e.width+t.width,height:e.height+t.height};return oK(r,n)}function dK(e,t,n){var r=n==="width",{x:o,y:l,width:u,height:f}=e;return t===1?{start:r?o:l,end:r?o+u:l+f}:{start:r?o+u:l+f,end:r?o:l}}function Uf(e,t,n,r,o){if(e*t<e*r||e*t>e*o)return!1;var l=n();return e*(t-e*l/2-r)>=0&&e*(t+e*l/2-o)<=0}function pK(e,t){return K6(e,t+1)}function hK(e,t,n,r,o){for(var l=(r||[]).slice(),{start:u,end:f}=t,d=0,p=1,h=u,g=function(){var A=r?.[d];if(A===void 0)return{v:K6(r,p)};var S=d,E,T=()=>(E===void 0&&(E=n(A,S)),E),k=A.coordinate,M=d===0||Uf(e,k,T,h,f);M||(d=0,h=u,p+=1),M&&(h=k+e*(T()/2+o),d+=p)},y;p<=l.length;)if(y=g(),y)return y.v;return[]}function HA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function tn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?HA(Object(n),!0).forEach(function(r){mK(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):HA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function mK(e,t,n){return(t=gK(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function gK(e){var t=vK(e,"string");return typeof t=="symbol"?t:t+""}function vK(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function yK(e,t,n,r,o){for(var l=(r||[]).slice(),u=l.length,{start:f}=t,{end:d}=t,p=function(y){var x=l[y],A,S=()=>(A===void 0&&(A=n(x,y)),A);if(y===u-1){var E=e*(x.coordinate+e*S()/2-d);l[y]=x=tn(tn({},x),{},{tickCoord:E>0?x.coordinate-E*e:x.coordinate})}else l[y]=x=tn(tn({},x),{},{tickCoord:x.coordinate});var T=Uf(e,x.tickCoord,S,f,d);T&&(d=x.tickCoord-e*(S()/2+o),l[y]=tn(tn({},x),{},{isShow:!0}))},h=u-1;h>=0;h--)p(h);return l}function bK(e,t,n,r,o,l){var u=(r||[]).slice(),f=u.length,{start:d,end:p}=t;if(l){var h=r[f-1],g=n(h,f-1),y=e*(h.coordinate+e*g/2-p);u[f-1]=h=tn(tn({},h),{},{tickCoord:y>0?h.coordinate-y*e:h.coordinate});var x=Uf(e,h.tickCoord,()=>g,d,p);x&&(p=h.tickCoord-e*(g/2+o),u[f-1]=tn(tn({},h),{},{isShow:!0}))}for(var A=l?f-1:f,S=function(k){var M=u[k],P,_=()=>(P===void 0&&(P=n(M,k)),P);if(k===0){var R=e*(M.coordinate-e*_()/2-d);u[k]=M=tn(tn({},M),{},{tickCoord:R<0?M.coordinate-R*e:M.coordinate})}else u[k]=M=tn(tn({},M),{},{tickCoord:M.coordinate});var N=Uf(e,M.tickCoord,_,d,p);N&&(d=M.tickCoord+e*(_()/2+o),u[k]=tn(tn({},M),{},{isShow:!0}))},E=0;E<A;E++)S(E);return u}function $y(e,t,n){var{tick:r,ticks:o,viewBox:l,minTickGap:u,orientation:f,interval:d,tickFormatter:p,unit:h,angle:g}=e;if(!o||!o.length||!r)return[];if(be(d)||Hi.isSsr){var y;return(y=pK(o,be(d)?d:0))!==null&&y!==void 0?y:[]}var x=[],A=f==="top"||f==="bottom"?"width":"height",S=h&&A==="width"?Os(h,{fontSize:t,letterSpacing:n}):{width:0,height:0},E=(M,P)=>{var _=typeof p=="function"?p(M.value,P):M.value;return A==="width"?fK(Os(_,{fontSize:t,letterSpacing:n}),S,g):Os(_,{fontSize:t,letterSpacing:n})[A]},T=o.length>=2?xn(o[1].coordinate-o[0].coordinate):1,k=dK(l,T,A);return d==="equidistantPreserveStart"?hK(T,k,E,o,u):(d==="preserveStart"||d==="preserveStartEnd"?x=bK(T,k,E,o,u,d==="preserveStartEnd"):x=yK(T,k,E,o,u),x.filter(M=>M.isShow))}var xK=e=>{var{ticks:t,label:n,labelGapWithTick:r=5,tickSize:o=0,tickMargin:l=0}=e,u=0;if(t){Array.from(t).forEach(h=>{if(h){var g=h.getBoundingClientRect();g.width>u&&(u=g.width)}});var f=n?n.getBoundingClientRect().width:0,d=o+l,p=u+d+f+(n?r:0);return Math.round(p)}return 0},wK=["axisLine","width","height","className","hide","ticks"],SK=["viewBox"],EK=["viewBox"];function Uv(e,t){if(e==null)return{};var n,r,o=AK(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function AK(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function Ui(){return Ui=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Ui.apply(null,arguments)}function YA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function _t(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?YA(Object(n),!0).forEach(function(r){OK(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):YA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function OK(e,t,n){return(t=jK(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function jK(e){var t=TK(e,"string");return typeof t=="symbol"?t:t+""}function TK(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Ly={x:0,y:0,width:0,height:0,viewBox:{x:0,y:0,width:0,height:0},orientation:"bottom",ticks:[],stroke:"#666",tickLine:!0,axisLine:!0,tick:!0,mirror:!1,minTickGap:5,tickSize:6,tickMargin:2,interval:"preserveEnd"};function CK(e){var{x:t,y:n,width:r,height:o,orientation:l,mirror:u,axisLine:f,otherSvgProps:d}=e;if(!f)return null;var p=_t(_t(_t({},d),gr(f)),{},{fill:"none"});if(l==="top"||l==="bottom"){var h=+(l==="top"&&!u||l==="bottom"&&u);p=_t(_t({},p),{},{x1:t,y1:n+h*o,x2:t+r,y2:n+h*o})}else{var g=+(l==="left"&&!u||l==="right"&&u);p=_t(_t({},p),{},{x1:t+g*r,y1:n,x2:t+g*r,y2:n+o})}return b.createElement("line",Ui({},p,{className:tt("recharts-cartesian-axis-line",Go(f,"className"))}))}function kK(e,t,n,r,o,l,u,f,d){var p,h,g,y,x,A,S=f?-1:1,E=e.tickSize||u,T=be(e.tickCoord)?e.tickCoord:e.coordinate;switch(l){case"top":p=h=e.coordinate,y=n+ +!f*o,g=y-S*E,A=g-S*d,x=T;break;case"left":g=y=e.coordinate,h=t+ +!f*r,p=h-S*E,x=p-S*d,A=T;break;case"right":g=y=e.coordinate,h=t+ +f*r,p=h+S*E,x=p+S*d,A=T;break;default:p=h=e.coordinate,y=n+ +f*o,g=y+S*E,A=g+S*d,x=T;break}return{line:{x1:p,y1:g,x2:h,y2:y},tick:{x,y:A}}}function MK(e,t){switch(e){case"left":return t?"start":"end";case"right":return t?"end":"start";default:return"middle"}}function _K(e,t){switch(e){case"left":case"right":return"middle";case"top":return t?"start":"end";default:return t?"end":"start"}}function PK(e){var{option:t,tickProps:n,value:r}=e,o,l=tt(n.className,"recharts-cartesian-axis-tick-value");if(b.isValidElement(t))o=b.cloneElement(t,_t(_t({},n),{},{className:l}));else if(typeof t=="function")o=t(_t(_t({},n),{},{className:l}));else{var u="recharts-cartesian-axis-tick-value";typeof t!="boolean"&&(u=tt(u,t?.className)),o=b.createElement(_y,Ui({},n,{className:u}),r)}return o}function DK(e){var{ticks:t=[],tick:n,tickLine:r,stroke:o,tickFormatter:l,unit:u,padding:f,tickTextProps:d,orientation:p,mirror:h,x:g,y,width:x,height:A,tickSize:S,tickMargin:E,fontSize:T,letterSpacing:k,getTicksConfig:M,events:P}=e,_=$y(_t(_t({},M),{},{ticks:t}),T,k),R=MK(p,h),N=_K(p,h),H=gr(M),te=Us(n),re={};typeof r=="object"&&(re=r);var K=_t(_t({},H),{},{fill:"none"},re),V=_.map((ue,fe)=>{var{line:ge,tick:$}=kK(ue,g,y,x,A,p,S,h,E),G=_t(_t(_t(_t({textAnchor:R,verticalAnchor:N},H),{},{stroke:"none",fill:o},te),$),{},{index:fe,payload:ue,visibleTicksCount:_.length,tickFormatter:l,padding:f},d);return b.createElement(vr,Ui({className:"recharts-cartesian-axis-tick",key:"tick-".concat(ue.value,"-").concat(ue.coordinate,"-").concat(ue.tickCoord)},E0(P,ue,fe)),r&&b.createElement("line",Ui({},K,ge,{className:tt("recharts-cartesian-axis-tick-line",Go(r,"className"))})),n&&b.createElement(PK,{option:n,tickProps:G,value:"".concat(typeof l=="function"?l(ue.value,fe):ue.value).concat(u||"")}))});return V.length>0?b.createElement("g",{className:"recharts-cartesian-axis-ticks"},V):null}var zK=b.forwardRef((e,t)=>{var{axisLine:n,width:r,height:o,className:l,hide:u,ticks:f}=e,d=Uv(e,wK),[p,h]=b.useState(""),[g,y]=b.useState(""),x=b.useRef(null);b.useImperativeHandle(t,()=>({getCalculatedWidth:()=>{var S;return xK({ticks:x.current,label:(S=e.labelRef)===null||S===void 0?void 0:S.current,labelGapWithTick:5,tickSize:e.tickSize,tickMargin:e.tickMargin})}}));var A=b.useCallback(S=>{if(S){var E=S.getElementsByClassName("recharts-cartesian-axis-tick-value");x.current=E;var T=E[0];if(T){var k=window.getComputedStyle(T),M=k.fontSize,P=k.letterSpacing;(M!==p||P!==g)&&(h(M),y(P))}}},[p,g]);return u||r!=null&&r<=0||o!=null&&o<=0?null:b.createElement(vr,{className:tt("recharts-cartesian-axis",l),ref:A},b.createElement(CK,{x:e.x,y:e.y,width:r,height:o,orientation:e.orientation,mirror:e.mirror,axisLine:n,otherSvgProps:gr(e)}),b.createElement(DK,{ticks:f,tick:e.tick,tickLine:e.tickLine,stroke:e.stroke,tickFormatter:e.tickFormatter,unit:e.unit,padding:e.padding,tickTextProps:e.tickTextProps,orientation:e.orientation,mirror:e.mirror,x:e.x,y:e.y,width:e.width,height:e.height,tickSize:e.tickSize,tickMargin:e.tickMargin,fontSize:p,letterSpacing:g,getTicksConfig:e,events:d}),b.createElement(xq,{x:e.x,y:e.y,width:e.width,height:e.height},b.createElement(Mq,{label:e.label,labelRef:e.labelRef}),e.children))}),RK=b.memo(zK,(e,t)=>{var{viewBox:n}=e,r=Uv(e,SK),{viewBox:o}=t,l=Uv(t,EK);return Qo(n,o)&&Qo(r,l)}),By=b.forwardRef((e,t)=>{var n=Sn(e,Ly);return b.createElement(RK,Ui({},n,{ref:t}))});By.displayName="CartesianAxis";var NK=["x1","y1","x2","y2","key"],$K=["offset"],LK=["xAxisId","yAxisId"],BK=["xAxisId","yAxisId"];function KA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function nn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?KA(Object(n),!0).forEach(function(r){UK(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):KA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function UK(e,t,n){return(t=IK(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function IK(e){var t=qK(e,"string");return typeof t=="symbol"?t:t+""}function qK(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Mi(){return Mi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Mi.apply(null,arguments)}function If(e,t){if(e==null)return{};var n,r,o=HK(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function HK(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var YK=e=>{var{fill:t}=e;if(!t||t==="none")return null;var{fillOpacity:n,x:r,y:o,width:l,height:u,ry:f}=e;return b.createElement("rect",{x:r,y:o,ry:f,width:l,height:u,stroke:"none",fill:t,fillOpacity:n,className:"recharts-cartesian-grid-bg"})};function G6(e,t){var n;if(b.isValidElement(e))n=b.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var{x1:r,y1:o,x2:l,y2:u,key:f}=t,d=If(t,NK),p=gr(d),{offset:h}=p,g=If(p,$K);n=b.createElement("line",Mi({},g,{x1:r,y1:o,x2:l,y2:u,fill:"none",key:f}))}return n}function KK(e){var{x:t,width:n,horizontal:r=!0,horizontalPoints:o}=e;if(!r||!o||!o.length)return null;var{xAxisId:l,yAxisId:u}=e,f=If(e,LK),d=o.map((p,h)=>{var g=nn(nn({},f),{},{x1:t,y1:p,x2:t+n,y2:p,key:"line-".concat(h),index:h});return G6(r,g)});return b.createElement("g",{className:"recharts-cartesian-grid-horizontal"},d)}function GK(e){var{y:t,height:n,vertical:r=!0,verticalPoints:o}=e;if(!r||!o||!o.length)return null;var{xAxisId:l,yAxisId:u}=e,f=If(e,BK),d=o.map((p,h)=>{var g=nn(nn({},f),{},{x1:p,y1:t,x2:p,y2:t+n,key:"line-".concat(h),index:h});return G6(r,g)});return b.createElement("g",{className:"recharts-cartesian-grid-vertical"},d)}function XK(e){var{horizontalFill:t,fillOpacity:n,x:r,y:o,width:l,height:u,horizontalPoints:f,horizontal:d=!0}=e;if(!d||!t||!t.length)return null;var p=f.map(g=>Math.round(g+o-o)).sort((g,y)=>g-y);o!==p[0]&&p.unshift(0);var h=p.map((g,y)=>{var x=!p[y+1],A=x?o+u-g:p[y+1]-g;if(A<=0)return null;var S=y%t.length;return b.createElement("rect",{key:"react-".concat(y),y:g,x:r,height:A,width:l,stroke:"none",fill:t[S],fillOpacity:n,className:"recharts-cartesian-grid-bg"})});return b.createElement("g",{className:"recharts-cartesian-gridstripes-horizontal"},h)}function VK(e){var{vertical:t=!0,verticalFill:n,fillOpacity:r,x:o,y:l,width:u,height:f,verticalPoints:d}=e;if(!t||!n||!n.length)return null;var p=d.map(g=>Math.round(g+o-o)).sort((g,y)=>g-y);o!==p[0]&&p.unshift(0);var h=p.map((g,y)=>{var x=!p[y+1],A=x?o+u-g:p[y+1]-g;if(A<=0)return null;var S=y%n.length;return b.createElement("rect",{key:"react-".concat(y),x:g,y:l,width:A,height:f,stroke:"none",fill:n[S],fillOpacity:r,className:"recharts-cartesian-grid-bg"})});return b.createElement("g",{className:"recharts-cartesian-gridstripes-vertical"},h)}var FK=(e,t)=>{var{xAxis:n,width:r,height:o,offset:l}=e;return AT($y(nn(nn(nn({},Ly),n),{},{ticks:OT(n),viewBox:{x:0,y:0,width:r,height:o}})),l.left,l.left+l.width,t)},WK=(e,t)=>{var{yAxis:n,width:r,height:o,offset:l}=e;return AT($y(nn(nn(nn({},Ly),n),{},{ticks:OT(n),viewBox:{x:0,y:0,width:r,height:o}})),l.top,l.top+l.height,t)},ZK={horizontal:!0,vertical:!0,horizontalPoints:[],verticalPoints:[],stroke:"#ccc",fill:"none",verticalFill:[],horizontalFill:[],xAxisId:0,yAxisId:0};function Uy(e){var t=PT(),n=DT(),r=_T(),o=nn(nn({},Sn(e,ZK)),{},{x:be(e.x)?e.x:r.left,y:be(e.y)?e.y:r.top,width:be(e.width)?e.width:r.width,height:be(e.height)?e.height:r.height}),{xAxisId:l,yAxisId:u,x:f,y:d,width:p,height:h,syncWithTicks:g,horizontalValues:y,verticalValues:x}=o,A=fn(),S=ye(te=>XE(te,"xAxis",l,A)),E=ye(te=>XE(te,"yAxis",u,A));if(!be(p)||p<=0||!be(h)||h<=0||!be(f)||f!==+f||!be(d)||d!==+d)return null;var T=o.verticalCoordinatesGenerator||FK,k=o.horizontalCoordinatesGenerator||WK,{horizontalPoints:M,verticalPoints:P}=o;if((!M||!M.length)&&typeof k=="function"){var _=y&&y.length,R=k({yAxis:E?nn(nn({},E),{},{ticks:_?y:E.ticks}):void 0,width:t,height:n,offset:r},_?!0:g);bf(Array.isArray(R),"horizontalCoordinatesGenerator should return Array but instead it returned [".concat(typeof R,"]")),Array.isArray(R)&&(M=R)}if((!P||!P.length)&&typeof T=="function"){var N=x&&x.length,H=T({xAxis:S?nn(nn({},S),{},{ticks:N?x:S.ticks}):void 0,width:t,height:n,offset:r},N?!0:g);bf(Array.isArray(H),"verticalCoordinatesGenerator should return Array but instead it returned [".concat(typeof H,"]")),Array.isArray(H)&&(P=H)}return b.createElement("g",{className:"recharts-cartesian-grid"},b.createElement(YK,{fill:o.fill,fillOpacity:o.fillOpacity,x:o.x,y:o.y,width:o.width,height:o.height,ry:o.ry}),b.createElement(XK,Mi({},o,{horizontalPoints:M})),b.createElement(VK,Mi({},o,{verticalPoints:P})),b.createElement(KK,Mi({},o,{offset:r,horizontalPoints:M,xAxis:S,yAxis:E})),b.createElement(GK,Mi({},o,{offset:r,verticalPoints:P,xAxis:S,yAxis:E})))}Uy.displayName="CartesianGrid";var X6=(e,t,n,r)=>Ja(e,"xAxis",t,r),V6=(e,t,n,r)=>Qa(e,"xAxis",t,r),F6=(e,t,n,r)=>Ja(e,"yAxis",n,r),W6=(e,t,n,r)=>Qa(e,"yAxis",n,r),QK=Y([Ke,X6,F6,V6,W6],(e,t,n,r,o)=>ri(e,"xAxis")?Ms(t,r,!1):Ms(n,o,!1)),JK=(e,t,n,r,o)=>o;function eG(e){return e.type==="line"}var tG=Y([Dd,JK],(e,t)=>e.filter(eG).find(n=>n.id===t)),nG=Y([Ke,X6,F6,V6,W6,tG,QK,Ad],(e,t,n,r,o,l,u,f)=>{var{chartData:d,dataStartIndex:p,dataEndIndex:h}=f;if(!(l==null||t==null||n==null||r==null||o==null||r.length===0||o.length===0||u==null)){var{dataKey:g,data:y}=l,x;if(y!=null&&y.length>0?x=y:x=d?.slice(p,h+1),x!=null)return OG({layout:e,xAxis:t,yAxis:n,xAxisTicks:r,yAxisTicks:o,dataKey:g,bandSize:u,displayedData:x})}});function rG(e){var t=Us(e),n=3,r=2;if(t!=null){var{r:o,strokeWidth:l}=t,u=Number(o),f=Number(l);return(Number.isNaN(u)||u<0)&&(u=n),(Number.isNaN(f)||f<0)&&(f=r),{r:u,strokeWidth:f}}return{r:n,strokeWidth:r}}var aG=["id"],iG=["type","layout","connectNulls","needClip"],oG=["activeDot","animateNewValues","animationBegin","animationDuration","animationEasing","connectNulls","dot","hide","isAnimationActive","label","legendType","xAxisId","yAxisId","id"];function GA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function zn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?GA(Object(n),!0).forEach(function(r){lG(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):GA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function lG(e,t,n){return(t=sG(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function sG(e){var t=uG(e,"string");return typeof t=="symbol"?t:t+""}function uG(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Iy(e,t){if(e==null)return{};var n,r,o=cG(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function cG(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function Ii(){return Ii=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Ii.apply(null,arguments)}var fG=e=>{var{dataKey:t,name:n,stroke:r,legendType:o,hide:l}=e;return[{inactive:l,dataKey:t,type:o,color:r,value:sd(n,t),payload:e}]};function dG(e){var{dataKey:t,data:n,stroke:r,strokeWidth:o,fill:l,name:u,hide:f,unit:d}=e;return{dataDefinedOnItem:n,positions:void 0,settings:{stroke:r,strokeWidth:o,fill:l,dataKey:t,nameKey:void 0,name:sd(u,t),hide:f,type:e.tooltipType,color:e.stroke,unit:d}}}var Z6=(e,t)=>"".concat(t,"px ").concat(e-t,"px");function pG(e,t){for(var n=e.length%2!==0?[...e,0]:e,r=[],o=0;o<t;++o)r=[...r,...n];return r}var hG=(e,t,n)=>{var r=n.reduce((g,y)=>g+y);if(!r)return Z6(t,e);for(var o=Math.floor(e/r),l=e%r,u=t-e,f=[],d=0,p=0;d<n.length;p+=n[d],++d)if(p+n[d]>l){f=[...n.slice(0,d),l-p];break}var h=f.length%2===0?[0,u]:[u];return[...pG(n,o),...f,...h].map(g=>"".concat(g,"px")).join(", ")};function mG(e,t){var n;if(b.isValidElement(e))n=b.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var r=tt("recharts-line-dot",typeof e!="boolean"?e.className:"");n=b.createElement(A6,Ii({},t,{className:r}))}return n}function gG(e,t){return e==null?!1:t?!0:e.length===1}function vG(e){var{clipPathId:t,points:n,props:r}=e,{dot:o,dataKey:l,needClip:u}=r;if(!gG(n,o))return null;var{id:f}=r,d=Iy(r,aG),p=T6(o),h=gr(d),g=t8(o),y=n.map((A,S)=>{var E=zn(zn(zn({key:"dot-".concat(S),r:3},h),g),{},{index:S,cx:A.x,cy:A.y,dataKey:l,value:A.value,payload:A.payload,points:n});return mG(o,E)}),x={clipPath:u?"url(#clipPath-".concat(p?"":"dots-").concat(t,")"):void 0};return b.createElement(vr,Ii({className:"recharts-line-dots",key:"dots"},x),y)}function yG(e){var{showLabels:t,children:n,points:r}=e,o=b.useMemo(()=>r?.map(l=>{var u={x:l.x,y:l.y,width:0,height:0};return zn(zn({},u),{},{value:l.value,payload:l.payload,viewBox:u,parentViewBox:void 0,fill:void 0})}),[r]);return b.createElement(w6,{value:t?o:null},n)}function XA(e){var{clipPathId:t,pathRef:n,points:r,strokeDasharray:o,props:l}=e,{type:u,layout:f,connectNulls:d,needClip:p}=l,h=Iy(l,iG),g=zn(zn({},cn(h)),{},{fill:"none",className:"recharts-line-curve",clipPath:p?"url(#clipPath-".concat(t,")"):void 0,points:r,type:u,layout:f,connectNulls:d,strokeDasharray:o??l.strokeDasharray});return b.createElement(b.Fragment,null,r?.length>1&&b.createElement(NT,Ii({},g,{pathRef:n})),b.createElement(vG,{points:r,clipPathId:t,props:l}))}function bG(e){try{return e&&e.getTotalLength&&e.getTotalLength()||0}catch{return 0}}function xG(e){var{clipPathId:t,props:n,pathRef:r,previousPointsRef:o,longestAnimatedLengthRef:l}=e,{points:u,strokeDasharray:f,isAnimationActive:d,animationBegin:p,animationDuration:h,animationEasing:g,animateNewValues:y,width:x,height:A,onAnimationEnd:S,onAnimationStart:E}=n,T=o.current,k=vd(n,"recharts-line-"),[M,P]=b.useState(!1),_=!M,R=b.useCallback(()=>{typeof S=="function"&&S(),P(!1)},[S]),N=b.useCallback(()=>{typeof E=="function"&&E(),P(!0)},[E]),H=bG(r.current),te=l.current;return b.createElement(yG,{points:u,showLabels:_},n.children,b.createElement(gd,{animationId:k,begin:p,duration:h,isActive:d,easing:g,onAnimationEnd:R,onAnimationStart:N,key:k},re=>{var K=Tt(te,H+te,re),V=Math.min(K,H),ue;if(d)if(f){var fe="".concat(f).split(/[,\s]+/gim).map(G=>parseFloat(G));ue=hG(V,H,fe)}else ue=Z6(H,V);else ue=f==null?void 0:String(f);if(T){var ge=T.length/u.length,$=re===1?u:u.map((G,ie)=>{var ce=Math.floor(ie*ge);if(T[ce]){var Se=T[ce];return zn(zn({},G),{},{x:Tt(Se.x,G.x,re),y:Tt(Se.y,G.y,re)})}return y?zn(zn({},G),{},{x:Tt(x*2,G.x,re),y:Tt(A/2,G.y,re)}):zn(zn({},G),{},{x:G.x,y:G.y})});return o.current=$,b.createElement(XA,{props:n,points:$,clipPathId:t,pathRef:r,strokeDasharray:ue})}return re>0&&H>0&&(o.current=u,l.current=V),b.createElement(XA,{props:n,points:u,clipPathId:t,pathRef:r,strokeDasharray:ue})}),b.createElement(E6,{label:n.label}))}function wG(e){var{clipPathId:t,props:n}=e,r=b.useRef(null),o=b.useRef(0),l=b.useRef(null);return b.createElement(xG,{props:n,clipPathId:t,previousPointsRef:r,longestAnimatedLengthRef:o,pathRef:l})}var SG=(e,t)=>({x:e.x,y:e.y,value:e.value,errorVal:qt(e.payload,t)});class EG extends b.Component{render(){var{hide:t,dot:n,points:r,className:o,xAxisId:l,yAxisId:u,top:f,left:d,width:p,height:h,id:g,needClip:y}=this.props;if(t)return null;var x=tt("recharts-line",o),A=g,{r:S,strokeWidth:E}=rG(n),T=T6(n),k=S*2+E;return b.createElement(b.Fragment,null,b.createElement(vr,{className:x},y&&b.createElement("defs",null,b.createElement(B6,{clipPathId:A,xAxisId:l,yAxisId:u}),!T&&b.createElement("clipPath",{id:"clipPath-dots-".concat(A)},b.createElement("rect",{x:d-k/2,y:f-k/2,width:p+k,height:h+k}))),b.createElement(L6,{xAxisId:l,yAxisId:u,data:r,dataPointFormatter:SG,errorBarOffset:0},b.createElement(wG,{props:this.props,clipPathId:A}))),b.createElement(IH,{activeDot:this.props.activeDot,points:r,mainColor:this.props.stroke,itemDataKey:this.props.dataKey}))}}var Q6={activeDot:!0,animateNewValues:!0,animationBegin:0,animationDuration:1500,animationEasing:"ease",connectNulls:!1,dot:!0,fill:"#fff",hide:!1,isAnimationActive:!Hi.isSsr,label:!1,legendType:"line",stroke:"#3182bd",strokeWidth:1,xAxisId:0,yAxisId:0};function AG(e){var t=Sn(e,Q6),{activeDot:n,animateNewValues:r,animationBegin:o,animationDuration:l,animationEasing:u,connectNulls:f,dot:d,hide:p,isAnimationActive:h,label:g,legendType:y,xAxisId:x,yAxisId:A,id:S}=t,E=Iy(t,oG),{needClip:T}=Ry(x,A),k=Dy(),M=hd(),P=fn(),_=ye(re=>nG(re,x,A,P,S));if(M!=="horizontal"&&M!=="vertical"||_==null||k==null)return null;var{height:R,width:N,x:H,y:te}=k;return b.createElement(EG,Ii({},E,{id:S,connectNulls:f,dot:d,activeDot:n,animateNewValues:r,animationBegin:o,animationDuration:l,animationEasing:u,isAnimationActive:h,hide:p,label:g,legendType:y,xAxisId:x,yAxisId:A,points:_,layout:M,height:R,width:N,left:H,top:te,needClip:T}))}function OG(e){var{layout:t,xAxis:n,yAxis:r,xAxisTicks:o,yAxisTicks:l,dataKey:u,bandSize:f,displayedData:d}=e;return d.map((p,h)=>{var g=qt(p,u);if(t==="horizontal"){var y=E2({axis:n,ticks:o,bandSize:f,entry:p,index:h}),x=ht(g)?null:r.scale(g);return{x:y,y:x,value:g,payload:p}}var A=ht(g)?null:n.scale(g),S=E2({axis:r,ticks:l,bandSize:f,entry:p,index:h});return A==null||S==null?null:{x:A,y:S,value:g,payload:p}}).filter(Boolean)}function jG(e){var t=Sn(e,Q6),n=fn();return b.createElement(D6,{id:t.id,type:"line"},r=>b.createElement(b.Fragment,null,b.createElement(P6,{legendPayload:fG(t)}),b.createElement(_6,{fn:dG,args:t}),b.createElement(R6,{type:"line",id:r,data:t.data,xAxisId:t.xAxisId,yAxisId:t.yAxisId,zAxisId:0,dataKey:t.dataKey,hide:t.hide,isPanorama:n}),b.createElement(AG,Ii({},t,{id:r}))))}var J6=b.memo(jG);J6.displayName="Line";var TG=["dangerouslySetInnerHTML","ticks"],CG=["id"],kG=["domain"],MG=["domain"];function Iv(){return Iv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Iv.apply(null,arguments)}function qf(e,t){if(e==null)return{};var n,r,o=_G(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function _G(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function PG(e){var t=Pt();return b.useLayoutEffect(()=>(t(CH(e)),()=>{t(kH(e))}),[e,t]),null}var DG=e=>{var{xAxisId:t,className:n}=e,r=ye(D0),o=fn(),l="xAxis",u=ye(E=>sl(E,l,t,o)),f=ye(E=>Pk(E,l,t,o)),d=ye(E=>Ck(E,t)),p=ye(E=>eU(E,t)),h=ye(E=>ZC(E,t));if(d==null||p==null||h==null)return null;var{dangerouslySetInnerHTML:g,ticks:y}=e,x=qf(e,TG),{id:A}=h,S=qf(h,CG);return b.createElement(By,Iv({},x,S,{scale:u,x:p.x,y:p.y,width:d.width,height:d.height,className:tt("recharts-".concat(l," ").concat(l),n),viewBox:r,ticks:f}))},zG={allowDataOverflow:_n.allowDataOverflow,allowDecimals:_n.allowDecimals,allowDuplicatedCategory:_n.allowDuplicatedCategory,height:_n.height,hide:!1,mirror:_n.mirror,orientation:_n.orientation,padding:_n.padding,reversed:_n.reversed,scale:_n.scale,tickCount:_n.tickCount,type:_n.type,xAxisId:0},RG=e=>{var t,n,r,o,l,u=Sn(e,zG);return b.createElement(b.Fragment,null,b.createElement(PG,{interval:(t=u.interval)!==null&&t!==void 0?t:"preserveEnd",id:u.xAxisId,scale:u.scale,type:u.type,padding:u.padding,allowDataOverflow:u.allowDataOverflow,domain:u.domain,dataKey:u.dataKey,allowDuplicatedCategory:u.allowDuplicatedCategory,allowDecimals:u.allowDecimals,tickCount:u.tickCount,includeHidden:(n=u.includeHidden)!==null&&n!==void 0?n:!1,reversed:u.reversed,ticks:u.ticks,height:u.height,orientation:u.orientation,mirror:u.mirror,hide:u.hide,unit:u.unit,name:u.name,angle:(r=u.angle)!==null&&r!==void 0?r:0,minTickGap:(o=u.minTickGap)!==null&&o!==void 0?o:5,tick:(l=u.tick)!==null&&l!==void 0?l:!0,tickFormatter:u.tickFormatter}),b.createElement(DG,u))},NG=(e,t)=>{var{domain:n}=e,r=qf(e,kG),{domain:o}=t,l=qf(t,MG);return Qo(r,l)?Array.isArray(n)&&n.length===2&&Array.isArray(o)&&o.length===2?n[0]===o[0]&&n[1]===o[1]:Qo({domain:n},{domain:o}):!1},qy=b.memo(RG,NG);qy.displayName="XAxis";var $G=["dangerouslySetInnerHTML","ticks"],LG=["id"],BG=["domain"],UG=["domain"];function qv(){return qv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},qv.apply(null,arguments)}function Hf(e,t){if(e==null)return{};var n,r,o=IG(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function IG(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function qG(e){var t=Pt();return b.useLayoutEffect(()=>(t(MH(e)),()=>{t(_H(e))}),[e,t]),null}var HG=e=>{var{yAxisId:t,className:n,width:r,label:o}=e,l=b.useRef(null),u=b.useRef(null),f=ye(D0),d=fn(),p=Pt(),h="yAxis",g=ye(_=>sl(_,h,t,d)),y=ye(_=>kk(_,t)),x=ye(_=>nU(_,t)),A=ye(_=>Pk(_,h,t,d)),S=ye(_=>QC(_,t));if(b.useLayoutEffect(()=>{if(!(r!=="auto"||!y||Py(o)||b.isValidElement(o)||S==null)){var _=l.current;if(_){var R=_.getCalculatedWidth();Math.round(y.width)!==Math.round(R)&&p(PH({id:t,width:R}))}}},[A,y,p,o,t,r,S]),y==null||x==null||S==null)return null;var{dangerouslySetInnerHTML:E,ticks:T}=e,k=Hf(e,$G),{id:M}=S,P=Hf(S,LG);return b.createElement(By,qv({},k,P,{ref:l,labelRef:u,scale:g,x:x.x,y:x.y,tickTextProps:r==="auto"?{width:void 0}:{width:r},width:y.width,height:y.height,className:tt("recharts-".concat(h," ").concat(h),n),viewBox:f,ticks:A}))},YG={allowDataOverflow:Pn.allowDataOverflow,allowDecimals:Pn.allowDecimals,allowDuplicatedCategory:Pn.allowDuplicatedCategory,hide:!1,mirror:Pn.mirror,orientation:Pn.orientation,padding:Pn.padding,reversed:Pn.reversed,scale:Pn.scale,tickCount:Pn.tickCount,type:Pn.type,width:Pn.width,yAxisId:0},KG=e=>{var t,n,r,o,l,u=Sn(e,YG);return b.createElement(b.Fragment,null,b.createElement(qG,{interval:(t=u.interval)!==null&&t!==void 0?t:"preserveEnd",id:u.yAxisId,scale:u.scale,type:u.type,domain:u.domain,allowDataOverflow:u.allowDataOverflow,dataKey:u.dataKey,allowDuplicatedCategory:u.allowDuplicatedCategory,allowDecimals:u.allowDecimals,tickCount:u.tickCount,padding:u.padding,includeHidden:(n=u.includeHidden)!==null&&n!==void 0?n:!1,reversed:u.reversed,ticks:u.ticks,width:u.width,orientation:u.orientation,mirror:u.mirror,hide:u.hide,unit:u.unit,name:u.name,angle:(r=u.angle)!==null&&r!==void 0?r:0,minTickGap:(o=u.minTickGap)!==null&&o!==void 0?o:5,tick:(l=u.tick)!==null&&l!==void 0?l:!0,tickFormatter:u.tickFormatter}),b.createElement(HG,u))},GG=(e,t)=>{var{domain:n}=e,r=Hf(e,BG),{domain:o}=t,l=Hf(t,UG);return Qo(r,l)?Array.isArray(n)&&n.length===2&&Array.isArray(o)&&o.length===2?n[0]===o[0]&&n[1]===o[1]:Qo({domain:n},{domain:o}):!1},Hy=b.memo(KG,GG);Hy.displayName="YAxis";var $g={exports:{}},Lg={};/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var VA;function XG(){if(VA)return Lg;VA=1;var e=Xf();function t(d,p){return d===p&&(d!==0||1/d===1/p)||d!==d&&p!==p}var n=typeof Object.is=="function"?Object.is:t,r=e.useSyncExternalStore,o=e.useRef,l=e.useEffect,u=e.useMemo,f=e.useDebugValue;return Lg.useSyncExternalStoreWithSelector=function(d,p,h,g,y){var x=o(null);if(x.current===null){var A={hasValue:!1,value:null};x.current=A}else A=x.current;x=u(function(){function E(_){if(!T){if(T=!0,k=_,_=g(_),y!==void 0&&A.hasValue){var R=A.value;if(y(R,_))return M=R}return M=_}if(R=M,n(k,_))return R;var N=g(_);return y!==void 0&&y(R,N)?(k=_,R):(k=_,M=N)}var T=!1,k,M,P=h===void 0?null:h;return[function(){return E(p())},P===null?void 0:function(){return E(P())}]},[p,h,g,y]);var S=r(d,x[0],x[1]);return l(function(){A.hasValue=!0,A.value=S},[S]),f(S),S},Lg}var FA;function VG(){return FA||(FA=1,$g.exports=XG()),$g.exports}VG();function FG(e){e()}function WG(){let e=null,t=null;return{clear(){e=null,t=null},notify(){FG(()=>{let n=e;for(;n;)n.callback(),n=n.next})},get(){const n=[];let r=e;for(;r;)n.push(r),r=r.next;return n},subscribe(n){let r=!0;const o=t={callback:n,next:null,prev:t};return o.prev?o.prev.next=o:e=o,function(){!r||e===null||(r=!1,o.next?o.next.prev=o.prev:t=o.prev,o.prev?o.prev.next=o.next:e=o.next)}}}}var WA={notify(){},get:()=>[]};function ZG(e,t){let n,r=WA,o=0,l=!1;function u(S){h();const E=r.subscribe(S);let T=!1;return()=>{T||(T=!0,E(),g())}}function f(){r.notify()}function d(){A.onStateChange&&A.onStateChange()}function p(){return l}function h(){o++,n||(n=e.subscribe(d),r=WG())}function g(){o--,n&&o===0&&(n(),n=void 0,r.clear(),r=WA)}function y(){l||(l=!0,h())}function x(){l&&(l=!1,g())}const A={addNestedSub:u,notifyNestedSubs:f,handleChangeWrapper:d,isSubscribed:p,trySubscribe:y,tryUnsubscribe:x,getListeners:()=>r};return A}var QG=()=>typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",JG=QG(),eX=()=>typeof navigator<"u"&&navigator.product==="ReactNative",tX=eX(),nX=()=>JG||tX?b.useLayoutEffect:b.useEffect,rX=nX(),Bg=Symbol.for("react-redux-context"),Ug=typeof globalThis<"u"?globalThis:{};function aX(){if(!b.createContext)return{};const e=Ug[Bg]??(Ug[Bg]=new Map);let t=e.get(b.createContext);return t||(t=b.createContext(null),e.set(b.createContext,t)),t}var iX=aX();function oX(e){const{children:t,context:n,serverState:r,store:o}=e,l=b.useMemo(()=>{const d=ZG(o);return{store:o,subscription:d,getServerState:r?()=>r:void 0}},[o,r]),u=b.useMemo(()=>o.getState(),[o]);rX(()=>{const{subscription:d}=l;return d.onStateChange=d.notifyNestedSubs,d.trySubscribe(),u!==o.getState()&&d.notifyNestedSubs(),()=>{d.tryUnsubscribe(),d.onStateChange=void 0}},[l,u]);const f=n||iX;return b.createElement(f.Provider,{value:l},t)}var lX=oX,sX=(e,t)=>t,Yy=Y([sX,Ke,VC,Rt,Fk,xa,lI,Ht],dI),Ky=e=>{var t=e.currentTarget.getBoundingClientRect(),n=t.width/e.currentTarget.offsetWidth,r=t.height/e.currentTarget.offsetHeight;return{chartX:Math.round((e.clientX-t.left)/n),chartY:Math.round((e.clientY-t.top)/r)}},eM=rr("mouseClick"),tM=Hs();tM.startListening({actionCreator:eM,effect:(e,t)=>{var n=e.payload,r=Yy(t.getState(),Ky(n));r?.activeIndex!=null&&t.dispatch(mU({activeIndex:r.activeIndex,activeDataKey:void 0,activeCoordinate:r.activeCoordinate}))}});var Hv=rr("mouseMove"),nM=Hs();nM.startListening({actionCreator:Hv,effect:(e,t)=>{var n=e.payload,r=t.getState(),o=Sy(r,r.tooltip.settings.shared),l=Yy(r,Ky(n));o==="axis"&&(l?.activeIndex!=null?t.dispatch(Uk({activeIndex:l.activeIndex,activeDataKey:void 0,activeCoordinate:l.activeCoordinate})):t.dispatch(Bk()))}});var ZA={accessibilityLayer:!0,barCategoryGap:"10%",barGap:4,barSize:void 0,className:void 0,maxBarSize:void 0,stackOffset:"none",syncId:void 0,syncMethod:"index"},rM=Ln({name:"rootProps",initialState:ZA,reducers:{updateOptions:(e,t)=>{var n;e.accessibilityLayer=t.payload.accessibilityLayer,e.barCategoryGap=t.payload.barCategoryGap,e.barGap=(n=t.payload.barGap)!==null&&n!==void 0?n:ZA.barGap,e.barSize=t.payload.barSize,e.maxBarSize=t.payload.maxBarSize,e.stackOffset=t.payload.stackOffset,e.syncId=t.payload.syncId,e.syncMethod=t.payload.syncMethod,e.className=t.payload.className}}}),uX=rM.reducer,{updateOptions:cX}=rM.actions,aM=Ln({name:"polarOptions",initialState:null,reducers:{updatePolarOptions:(e,t)=>t.payload}}),{updatePolarOptions:mZ}=aM.actions,fX=aM.reducer,iM=rr("keyDown"),oM=rr("focus"),Gy=Hs();Gy.startListening({actionCreator:iM,effect:(e,t)=>{var n=t.getState(),r=n.rootProps.accessibilityLayer!==!1;if(r){var{keyboardInteraction:o}=n.tooltip,l=e.payload;if(!(l!=="ArrowRight"&&l!=="ArrowLeft"&&l!=="Enter")){var u=Number(Ey(o,cl(n))),f=xa(n);if(l==="Enter"){var d=Rf(n,"axis","hover",String(o.index));t.dispatch(zv({active:!o.active,activeIndex:o.index,activeDataKey:o.dataKey,activeCoordinate:d}));return}var p=oU(n),h=p==="left-to-right"?1:-1,g=l==="ArrowRight"?1:-1,y=u+g*h;if(!(f==null||y>=f.length||y<0)){var x=Rf(n,"axis","hover",String(y));t.dispatch(zv({active:!0,activeIndex:y.toString(),activeDataKey:void 0,activeCoordinate:x}))}}}}});Gy.startListening({actionCreator:oM,effect:(e,t)=>{var n=t.getState(),r=n.rootProps.accessibilityLayer!==!1;if(r){var{keyboardInteraction:o}=n.tooltip;if(!o.active&&o.index==null){var l="0",u=Rf(n,"axis","hover",String(l));t.dispatch(zv({activeDataKey:void 0,active:!0,activeIndex:l,activeCoordinate:u}))}}}});var Qn=rr("externalEvent"),lM=Hs();lM.startListening({actionCreator:Qn,effect:(e,t)=>{if(e.payload.handler!=null){var n=t.getState(),r={activeCoordinate:ZU(n),activeDataKey:Jk(n),activeIndex:Bi(n),activeLabel:Qk(n),activeTooltipIndex:Bi(n),isTooltipActive:QU(n)};e.payload.handler(r,e.payload.reactEvent)}}});var dX=Y([ul],e=>e.tooltipItemPayloads),pX=Y([dX,Js,(e,t,n)=>t,(e,t,n)=>n],(e,t,n,r)=>{var o=e.find(f=>f.settings.dataKey===r);if(o!=null){var{positions:l}=o;if(l!=null){var u=t(l,n);return u}}}),sM=rr("touchMove"),uM=Hs();uM.startListening({actionCreator:sM,effect:(e,t)=>{var n=e.payload,r=t.getState(),o=Sy(r,r.tooltip.settings.shared);if(o==="axis"){var l=Yy(r,Ky({clientX:n.touches[0].clientX,clientY:n.touches[0].clientY,currentTarget:n.currentTarget}));l?.activeIndex!=null&&t.dispatch(Uk({activeIndex:l.activeIndex,activeDataKey:void 0,activeCoordinate:l.activeCoordinate}))}else if(o==="item"){var u,f=n.touches[0],d=document.elementFromPoint(f.clientX,f.clientY);if(!d||!d.getAttribute)return;var p=d.getAttribute(E5),h=(u=d.getAttribute(A5))!==null&&u!==void 0?u:void 0,g=pX(t.getState(),p,h);t.dispatch(Lk({activeDataKey:h,activeIndex:p,activeCoordinate:g}))}}});var hX=Qj({brush:tK,cartesianAxis:DH,chartData:CI,errorBars:JH,graphicalItems:EH,layout:GN,legend:t7,options:EI,polarAxis:Yq,polarOptions:fX,referenceElements:sK,rootProps:uX,tooltip:gU}),mX=function(t){return vN({reducer:hX,preloadedState:t,middleware:n=>n({serializableCheck:!1}).concat([tM.middleware,nM.middleware,Gy.middleware,lM.middleware,uM.middleware]),enhancers:n=>{var r=n;return typeof n=="function"&&(r=n()),r.concat(cT({type:"raf"}))},devTools:Hi.devToolsEnabled})};function gX(e){var{preloadedState:t,children:n,reduxStoreName:r}=e,o=fn(),l=b.useRef(null);if(o)return n;l.current==null&&(l.current=mX(t));var u=j0;return b.createElement(lX,{context:u,store:l.current},n)}function vX(e){var{layout:t,margin:n}=e,r=Pt(),o=fn();return b.useEffect(()=>{o||(r(HN(t)),r(qN(n)))},[r,o,t,n]),null}function yX(e){var t=Pt();return b.useEffect(()=>{t(cX(e))},[t,e]),null}var bX=["children"];function xX(e,t){if(e==null)return{};var n,r,o=wX(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function wX(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function Yf(){return Yf=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Yf.apply(null,arguments)}var SX={width:"100%",height:"100%",display:"block"},EX=b.forwardRef((e,t)=>{var n=PT(),r=DT(),o=RT();if(!Vo(n)||!Vo(r))return null;var{children:l,otherAttributes:u,title:f,desc:d}=e,p,h;return typeof u.tabIndex=="number"?p=u.tabIndex:p=o?0:void 0,typeof u.role=="string"?h=u.role:h=o?"application":void 0,b.createElement(vj,Yf({},u,{title:f,desc:d,role:h,tabIndex:p,width:n,height:r,style:SX,ref:t}),l)}),AX=e=>{var{children:t}=e,n=ye(dd);if(!n)return null;var{width:r,height:o,y:l,x:u}=n;return b.createElement(vj,{width:r,height:o,x:u,y:l},t)},QA=b.forwardRef((e,t)=>{var{children:n}=e,r=xX(e,bX),o=fn();return o?b.createElement(AX,null,n):b.createElement(EX,Yf({ref:t},r),n)});function OX(){var e=Pt(),[t,n]=b.useState(null),r=ye(S5);return b.useEffect(()=>{if(t!=null){var o=t.getBoundingClientRect(),l=o.width/t.offsetWidth;rn(l)&&l!==r&&e(KN(l))}},[t,e,r]),n}function JA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function jX(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?JA(Object(n),!0).forEach(function(r){TX(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):JA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function TX(e,t,n){return(t=CX(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function CX(e){var t=kX(e,"string");return typeof t=="symbol"?t:t+""}function kX(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function qi(){return qi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},qi.apply(null,arguments)}var MX=()=>($I(),null);function Kf(e){if(typeof e=="number")return e;if(typeof e=="string"){var t=parseFloat(e);if(!Number.isNaN(t))return t}return 0}var _X=b.forwardRef((e,t)=>{var n,r,o=b.useRef(null),[l,u]=b.useState({containerWidth:Kf((n=e.style)===null||n===void 0?void 0:n.width),containerHeight:Kf((r=e.style)===null||r===void 0?void 0:r.height)}),f=b.useCallback((p,h)=>{u(g=>{var y=Math.round(p),x=Math.round(h);return g.containerWidth===y&&g.containerHeight===x?g:{containerWidth:y,containerHeight:x}})},[]),d=b.useCallback(p=>{if(typeof t=="function"&&t(p),p!=null){var{width:h,height:g}=p.getBoundingClientRect();f(h,g);var y=A=>{var{width:S,height:E}=A[0].contentRect;f(S,E)},x=new ResizeObserver(y);x.observe(p),o.current=x}},[t,f]);return b.useEffect(()=>()=>{var p=o.current;p?.disconnect()},[f]),b.createElement(b.Fragment,null,b.createElement(md,{width:l.containerWidth,height:l.containerHeight}),b.createElement("div",qi({ref:d},e)))}),PX=b.forwardRef((e,t)=>{var{width:n,height:r}=e,[o,l]=b.useState({containerWidth:Kf(n),containerHeight:Kf(r)}),u=b.useCallback((d,p)=>{l(h=>{var g=Math.round(d),y=Math.round(p);return h.containerWidth===g&&h.containerHeight===y?h:{containerWidth:g,containerHeight:y}})},[]),f=b.useCallback(d=>{if(typeof t=="function"&&t(d),d!=null){var{width:p,height:h}=d.getBoundingClientRect();u(p,h)}},[t,u]);return b.createElement(b.Fragment,null,b.createElement(md,{width:o.containerWidth,height:o.containerHeight}),b.createElement("div",qi({ref:f},e)))}),DX=b.forwardRef((e,t)=>{var{width:n,height:r}=e;return b.createElement(b.Fragment,null,b.createElement(md,{width:n,height:r}),b.createElement("div",qi({ref:t},e)))}),zX=b.forwardRef((e,t)=>{var{width:n,height:r}=e;return ua(n)||ua(r)?b.createElement(PX,qi({},e,{ref:t})):b.createElement(DX,qi({},e,{ref:t}))});function RX(e){return e===!0?_X:zX}var NX=b.forwardRef((e,t)=>{var{children:n,className:r,height:o,onClick:l,onContextMenu:u,onDoubleClick:f,onMouseDown:d,onMouseEnter:p,onMouseLeave:h,onMouseMove:g,onMouseUp:y,onTouchEnd:x,onTouchMove:A,onTouchStart:S,style:E,width:T,responsive:k,dispatchTouchEvents:M=!0}=e,P=b.useRef(null),_=Pt(),[R,N]=b.useState(null),[H,te]=b.useState(null),re=OX(),K=z0(),V=K?.width>0?K.width:T,ue=K?.height>0?K.height:o,fe=b.useCallback(ee=>{re(ee),typeof t=="function"&&t(ee),N(ee),te(ee),ee!=null&&(P.current=ee)},[re,t,N,te]),ge=b.useCallback(ee=>{_(eM(ee)),_(Qn({handler:l,reactEvent:ee}))},[_,l]),$=b.useCallback(ee=>{_(Hv(ee)),_(Qn({handler:p,reactEvent:ee}))},[_,p]),G=b.useCallback(ee=>{_(Bk()),_(Qn({handler:h,reactEvent:ee}))},[_,h]),ie=b.useCallback(ee=>{_(Hv(ee)),_(Qn({handler:g,reactEvent:ee}))},[_,g]),ce=b.useCallback(()=>{_(oM())},[_]),Se=b.useCallback(ee=>{_(iM(ee.key))},[_]),Ue=b.useCallback(ee=>{_(Qn({handler:u,reactEvent:ee}))},[_,u]),we=b.useCallback(ee=>{_(Qn({handler:f,reactEvent:ee}))},[_,f]),Me=b.useCallback(ee=>{_(Qn({handler:d,reactEvent:ee}))},[_,d]),Le=b.useCallback(ee=>{_(Qn({handler:y,reactEvent:ee}))},[_,y]),Ie=b.useCallback(ee=>{_(Qn({handler:S,reactEvent:ee}))},[_,S]),At=b.useCallback(ee=>{M&&_(sM(ee)),_(Qn({handler:A,reactEvent:ee}))},[_,M,A]),Bn=b.useCallback(ee=>{_(Qn({handler:x,reactEvent:ee}))},[_,x]),Un=RX(k);return b.createElement(i6.Provider,{value:R},b.createElement(s8.Provider,{value:H},b.createElement(Un,{width:V??E?.width,height:ue??E?.height,className:tt("recharts-wrapper",r),style:jX({position:"relative",cursor:"default",width:V,height:ue},E),onClick:ge,onContextMenu:Ue,onDoubleClick:we,onFocus:ce,onKeyDown:Se,onMouseDown:Me,onMouseEnter:$,onMouseLeave:G,onMouseMove:ie,onMouseUp:Le,onTouchEnd:Bn,onTouchMove:At,onTouchStart:Ie,ref:fe},b.createElement(MX,null),n)))}),$X=["width","height","responsive","children","className","style","compact","title","desc"];function LX(e,t){if(e==null)return{};var n,r,o=BX(e,t);if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(e);for(r=0;r<l.length;r++)n=l[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function BX(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var UX=b.forwardRef((e,t)=>{var{width:n,height:r,responsive:o,children:l,className:u,style:f,compact:d,title:p,desc:h}=e,g=LX(e,$X),y=gr(g);return d?b.createElement(b.Fragment,null,b.createElement(md,{width:n,height:r}),b.createElement(QA,{otherAttributes:y,title:p,desc:h},l)):b.createElement(NX,{className:u,style:f,width:n,height:r,responsive:o,onClick:e.onClick,onMouseLeave:e.onMouseLeave,onMouseEnter:e.onMouseEnter,onMouseMove:e.onMouseMove,onMouseDown:e.onMouseDown,onMouseUp:e.onMouseUp,onContextMenu:e.onContextMenu,onDoubleClick:e.onDoubleClick,onTouchStart:e.onTouchStart,onTouchMove:e.onTouchMove,onTouchEnd:e.onTouchEnd},b.createElement(QA,{otherAttributes:y,title:p,desc:h,ref:t},b.createElement(cK,null,l)))});function Yv(){return Yv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Yv.apply(null,arguments)}var IX={top:5,right:5,bottom:5,left:5},qX={accessibilityLayer:!0,layout:"horizontal",stackOffset:"none",barCategoryGap:"10%",barGap:4,margin:IX,reverseStackOrder:!1,syncMethod:"index",responsive:!1},cM=b.forwardRef(function(t,n){var r,o=Sn(t.categoricalChartProps,qX),{chartName:l,defaultTooltipEventType:u,validateTooltipEventTypes:f,tooltipPayloadSearcher:d,categoricalChartProps:p}=t,h={chartName:l,defaultTooltipEventType:u,validateTooltipEventTypes:f,tooltipPayloadSearcher:d,eventEmitter:void 0};return b.createElement(gX,{preloadedState:{options:h},reduxStoreName:(r=p.id)!==null&&r!==void 0?r:l},b.createElement(eK,{chartData:p.data}),b.createElement(vX,{layout:o.layout,margin:o.margin}),b.createElement(yX,{accessibilityLayer:o.accessibilityLayer,barCategoryGap:o.barCategoryGap,maxBarSize:o.maxBarSize,stackOffset:o.stackOffset,barGap:o.barGap,barSize:o.barSize,syncId:o.syncId,syncMethod:o.syncMethod,className:o.className}),b.createElement(UX,Yv({},o,{ref:n})))}),HX=["axis"],YX=b.forwardRef((e,t)=>b.createElement(cM,{chartName:"LineChart",defaultTooltipEventType:"axis",validateTooltipEventTypes:HX,tooltipPayloadSearcher:o6,categoricalChartProps:e,ref:t})),KX=["axis","item"],GX=b.forwardRef((e,t)=>b.createElement(cM,{chartName:"BarChart",defaultTooltipEventType:"axis",validateTooltipEventTypes:KX,tooltipPayloadSearcher:o6,categoricalChartProps:e,ref:t}));const eO=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,tO=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`,XX=O.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
`,VX=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`,FX=O.div`
  font-size: 12px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
`,Ig=O.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;

  &:last-child {
    margin-bottom: 0;
  }
`,qg=O.span`
  font-weight: 600;
  color: #1f2937;
`,WX=e=>{const{active:t,payload:n}=e;if(!t||!n||!n.length)return null;const r=n[0].payload;return w.jsxs(VX,{children:[w.jsxs(FX,{children:["Session ",r.sessionNumber]}),w.jsxs(Ig,{children:["Date: ",w.jsx(qg,{children:r.date})]}),w.jsxs(Ig,{children:["Average:"," ",w.jsx(qg,{children:r.averagePerArrow.toFixed(2)})]}),w.jsxs(Ig,{children:["Score: ",w.jsx(qg,{children:r.totalScore})," (",r.arrowCount," arrows)"]})]})},ZX=({sessions:e,onSessionClick:t})=>{const n=e.map((o,l)=>({sessionNumber:l+1,averagePerArrow:o.average,sessionId:o.id,date:new Date(o.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric"}),totalScore:o.totalScore,arrowCount:o.arrowCount})).reverse(),r=o=>{t&&t(o.sessionId)};return e.length===0?w.jsxs(eO,{children:[w.jsx(tO,{children:"Session Consistency"}),w.jsx(XX,{children:"No session data available. Start recording sessions to see your consistency trends!"})]}):w.jsxs(eO,{children:[w.jsx(tO,{children:"Session Consistency"}),w.jsx(MT,{width:"100%",height:300,children:w.jsxs(YX,{data:n,margin:{top:5,right:20,left:0,bottom:5},children:[w.jsx(Uy,{strokeDasharray:"3 3",stroke:"#e5e7eb"}),w.jsx(qy,{dataKey:"sessionNumber",label:{value:"Session Number",position:"insideBottom",offset:-5,style:{fontSize:12,fill:"#6b7280"}},tick:{fontSize:12,fill:"#6b7280"},stroke:"#9ca3af"}),w.jsx(Hy,{label:{value:"Average Per Arrow",angle:-90,position:"insideLeft",style:{fontSize:12,fill:"#6b7280"}},tick:{fontSize:12,fill:"#6b7280"},stroke:"#9ca3af",domain:[0,10]}),w.jsx(c6,{content:w.jsx(WX,{}),cursor:{stroke:"#3b82f6",strokeWidth:2}}),w.jsx(J6,{type:"monotone",dataKey:"averagePerArrow",stroke:"#3b82f6",strokeWidth:2,dot:{fill:"#3b82f6",r:4,cursor:t?"pointer":"default"},activeDot:{r:6,fill:"#2563eb",cursor:t?"pointer":"default",onClick:o=>{t&&o&&typeof o=="object"&&r(o)}}})]})})]})},QX=O.div`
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
`,JX=O.svg`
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
`,bs=O.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`,eV=O.circle`
  stroke: ${e=>e.$isMiss?"#9ca3af":e.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${e=>e.$isMiss?"#6b7280":e.$isX?"#ff0000":"#ff6b6b"};
  opacity: ${e=>e.$isMiss?.7:.9};
`,tV=O.text`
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
`,nV=O.circle`
  fill: none;
  stroke: ${Ho.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`,Kv=({size:e,arrows:t,width:n=300,height:r=300,showNumbers:o=!0,showArrowScores:l=!0,expansionFactor:u=1.5,centroid:f=null,"data-testid":d})=>{const p=Es[e],h=n*u,g=r*u,y=h/2,x=g/2,A=n/p.totalDiameter,S=[...p.rings].sort((E,T)=>T.outerRadius-E.outerRadius);return w.jsx(QX,{"data-testid":d,children:w.jsxs(JX,{width:h,height:g,viewBox:`0 0 ${h} ${g}`,children:[w.jsx("circle",{cx:y,cy:x,r:p.totalDiameter/2*A,fill:"#ffffff"}),S.map(E=>w.jsx("g",{children:w.jsx("circle",{cx:y,cy:x,r:E.outerRadius*A,fill:E.color,stroke:Ho.RING_LINE,strokeWidth:E.ring%2===1?2:1})},E.ring)),w.jsx(nV,{cx:y,cy:x,r:p.xRingRadius*A}),o&&p.rings.map(E=>{const T=(E.innerRadius+E.outerRadius)/2*A,k=E.color===Ho.WHITE?"#000000":"#ffffff",M=14;return w.jsxs("g",{children:[w.jsx(bs,{x:y,y:x-T,fontSize:M,fill:k,children:E.score}),w.jsx(bs,{x:y,y:x+T,fontSize:M,fill:k,children:E.score}),w.jsx(bs,{x:y-T,y:x,fontSize:M,fill:k,children:E.score}),w.jsx(bs,{x:y+T,y:x,fontSize:M,fill:k,children:E.score})]},`text-${E.ring}`)}),w.jsx(bs,{x:y,y:x,fontSize:12,fill:"#000000",fontWeight:"bold",children:"X"}),t.map(E=>{const T=Xg(E.x,E.y,n,r,e),k=T.x+(h-n)/2,M=T.y+(g-r)/2;return w.jsxs("g",{"data-arrow":"true",children:[w.jsx(eV,{cx:k,cy:M,r:6,$isX:E.isX,$isMiss:E.isMiss,"data-arrow":"true"}),l&&w.jsx(tV,{x:k,y:M,$isMiss:E.isMiss,children:E.isMiss?"M":E.isX?"X":E.score})]},E.id)}),f&&(()=>{const E=Xg(f.x,f.y,n,r,e),T=E.x+(h-n)/2,k=E.y+(g-r)/2;return w.jsxs("g",{"data-testid":"group-centre-marker",pointerEvents:"none",opacity:.75,children:[w.jsx("line",{x1:T-12,y1:k,x2:T+12,y2:k,stroke:"#111827",strokeWidth:2}),w.jsx("line",{x1:T,y1:k-12,x2:T,y2:k+12,stroke:"#111827",strokeWidth:2}),w.jsx("circle",{cx:T,cy:k,r:5,fill:"none",stroke:"#ffffff",strokeWidth:2})]})})()]})})},nO=O.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Uc=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #3b82f6;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
`,Ic=O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`,qc=O.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 4px;
`,Hc=O.span`
  cursor: help;
  color: #9ca3af;
  font-size: 14px;
`,Yc=O.div`
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
`,Kc=O.span`
  font-size: 16px;
  font-weight: 600;
  color: #6b7280;
  margin-left: 4px;
`,rV=O.div`
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-transform: capitalize;
  background: ${e=>{switch(e.$assessment){case"excellent":return"#d1fae5";case"good":return"#dbeafe";case"fair":return"#fef3c7";case"needs-work":return"#fee2e2";default:return"#f3f4f6"}}};
  color: ${e=>{switch(e.$assessment){case"excellent":return"#065f46";case"good":return"#1e40af";case"fair":return"#92400e";case"needs-work":return"#991b1b";default:return"#374151"}}};
`,aV=O.div`
  margin-top: 4px;
`,iV=O.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`,oV=O.div`
  font-size: 13px;
  color: #6b7280;
  text-align: center;
`,lV=O.div`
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
`,Gc=O.div`
  position: relative;
`,sV=({metrics:e})=>{const[t,n]=b.useState(null),r=u=>f=>{const d=f.currentTarget.getBoundingClientRect();n({text:u,x:d.left+d.width/2,y:d.top-10})},o=()=>{n(null)};if(!e)return w.jsx(nO,{children:w.jsxs(iV,{children:["Select a session to view grouping analysis.",w.jsx("br",{}),"Requires at least 3 arrows to calculate grouping metrics."]})});const l=u=>u.toFixed(2);return w.jsxs(nO,{children:[w.jsx(Gc,{children:w.jsxs(Uc,{children:[w.jsx(Ic,{children:w.jsxs(qc,{children:["Mean Radius (MR)",w.jsx(Hc,{onMouseEnter:r("Average distance of all arrows from the group center"),onMouseLeave:o,children:"ⓘ"})]})}),w.jsxs(Yc,{children:[l(e.meanRadius),w.jsx(Kc,{children:"cm"})]})]})}),w.jsx(Gc,{children:w.jsxs(Uc,{children:[w.jsx(Ic,{children:w.jsxs(qc,{children:["CEP",w.jsx(Hc,{onMouseEnter:r("Circular Error Probable: radius containing 50% of arrows (≈ 0.94 × MR)"),onMouseLeave:o,children:"ⓘ"})]})}),w.jsxs(Yc,{children:[l(e.cep),w.jsx(Kc,{children:"cm"})]})]})}),w.jsx(Gc,{children:w.jsxs(Uc,{children:[w.jsx(Ic,{children:w.jsxs(qc,{children:["Radial SD",w.jsx(Hc,{onMouseEnter:r("Standard deviation of arrow distances from center"),onMouseLeave:o,children:"ⓘ"})]})}),w.jsxs(Yc,{children:[l(e.radialStdDev),w.jsx(Kc,{children:"cm"})]})]})}),w.jsx(Gc,{children:w.jsxs(Uc,{children:[w.jsx(Ic,{children:w.jsxs(qc,{children:["Extreme Spread",w.jsx(Hc,{onMouseEnter:r("Maximum distance between any two arrows in the group"),onMouseLeave:o,children:"ⓘ"})]})}),w.jsxs(Yc,{children:[l(e.extremeSpread),w.jsx(Kc,{children:"cm"})]})]})}),e.missCount?w.jsxs(oV,{"data-testid":"grouping-miss-count",children:[e.missCount," ",e.missCount===1?"miss":"misses"," not included in these metrics"]}):null,w.jsx(aV,{children:w.jsx(rV,{$assessment:e.assessment,children:e.assessment.replace("-"," ")})}),t&&w.jsx(lV,{style:{left:t.x,top:t.y,transform:"translateX(-50%) translateY(-100%)"},children:t.text})]})},fM=6,uV=3,cV=.01,fV=new Set(["recurve","compound"]);function dV(e){return e.every(t=>t===void 0||fV.has(t))}function pV(e,t){return e/2*(Math.pow(t,-2/e)-1)}function hV(e){const{x:t,y:n}=e.centroid,r=Math.hypot(t,n),o=mV(t,n),{vertical:l,horizontal:u}=gV(r,o),f=e.arrowCount,d=(R4[e.targetSize]??40)/20,p=f>=fM,h=e.radialStdDev>0?(f-1)*r*r/(e.radialStdDev*e.radialStdDev):r>0?1/0:0,g=f>=2&&h>pV(2*(f-1),cV)&&r>=d/4,y=p&&g,x=[l,u].filter(Boolean).join("-"),A=[l==="high"?"up":l==="low"?"down":null,u].filter(Boolean),S=[l==="high"?"down":l==="low"?"up":null,u==="left"?"right":u==="right"?"left":null].filter(Boolean),E=e.sighted??!0;return{dx:t,dy:n,distance:r,clock:o,vertical:l,horizontal:u,meaningful:y,reason:p?g?null:"centred":"too-few-arrows",description:y?`Group is ${r.toFixed(1)} cm ${x} (${o} o'clock)`:null,hint:y?E?`Move sight ${A.join(" and ")}`:`Aim ${S.join(" and ")}`:null}}function mV(e,t){if(e===0&&t===0)return 12;const n=Math.atan2(e,-t),r=Math.round((n+2*Math.PI)%(2*Math.PI)/(Math.PI/6));return r===0?12:r}function gV(e,t){if(e===0)return{vertical:null,horizontal:null};const n=t===3||t===9?null:t>=4&&t<=8?"low":"high",r=t===12||t===6?null:t<6?"right":"left";return{vertical:n,horizontal:r}}const vV=O.div`
  margin-top: 16px;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
`,yV=O.div`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 8px;
`,rO=O.div`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
`,bV=O.div`
  margin-top: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #1d4ed8;
`,Hg=O.div`
  margin-top: 8px;
  font-size: 13px;
  color: #6b7280;
`,xV=({group:e,sighted:t})=>{const n=hV({...e,sighted:t}),r=e.missCount>0?w.jsxs(Hg,{"data-testid":"group-offset-misses",children:[e.missCount," ",e.missCount===1?"miss is":"misses are"," not included: the true offset may be larger."]}):null;return w.jsxs(vV,{"data-testid":"group-offset-card",children:[w.jsxs(yV,{children:["Group centre (",e.targetSize," at ",e.distance,")"]}),n.meaningful?w.jsxs(w.Fragment,{children:[w.jsx(rO,{"data-testid":"group-offset",children:n.description}),w.jsx(bV,{"data-testid":"sight-hint",children:n.hint}),w.jsxs(Hg,{children:[t?"Move the sight toward the group.":"No sight on this bow: move your point of aim away from the group."," ","Check with another end before a big change; ends shot before and after a change in this session are averaged together."]}),r]}):w.jsxs(w.Fragment,{children:[w.jsxs(rO,{"data-testid":"group-offset",children:[n.distance.toFixed(1)," cm from the X (",n.clock," ","o'clock)"]}),w.jsx(Hg,{"data-testid":"sight-hint-unavailable",children:n.reason==="too-few-arrows"?`${t?"A sight":"An aiming"} hint needs at least ${fM} arrows on this face and distance.`:`Not clearly off centre for a group this scattered: no ${t?"sight":"aim"} change needed yet.`}),r]})]})};function Xc(e){return`${e.distance}|${e.targetSize}`}const aO=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,iO=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`,oO=O.div`
  margin-bottom: 20px;
`,lO=O.select`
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
`,wV=O.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`,SV=O.div`
  display: flex;
  flex-direction: column;
`,EV=O.div`
  display: flex;
  flex-direction: column;
`,AV=O.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`,OV=O.div`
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
`,dM=({data:e})=>{const[t,n]=b.useState(""),[r,o]=b.useState(""),l=e.sessions.filter(S=>{const E=e.groupingMetrics[S.id];return E&&E.arrowCount>=3});Pr.useEffect(()=>{l.length>0&&!t&&n(l[0].id)},[l,t]);const u=l.find(S=>S.id===t),d=(u?e.groupingMetrics[u.id]:void 0)?.groups??[],p=d.find(S=>Xc(S)===r)??d[0]??null,h=p?(u?.ends??[]).filter(S=>S.arrows.length>0&&(S.targetSize??"40cm")===p.targetSize&&(S.distance?.label??"unknown")===p.distance):[],g=h.flatMap(S=>S.arrows).filter(S=>!S.isMiss&&S.score>0),y=dV(h.map(S=>S.bowType)),x=!!p&&p.arrowCount>=uV,A=p?.targetSize??"40cm";return l.length===0?w.jsxs(aO,{children:[w.jsx(iO,{children:"Grouping Analysis"}),w.jsxs(AV,{children:["No sessions with sufficient data for grouping analysis.",w.jsx("br",{}),"Grouping metrics require at least 3 arrows per session."]})]}):w.jsxs(aO,{children:[w.jsx(iO,{children:"Grouping Analysis"}),w.jsx(oO,{children:w.jsx(lO,{value:t,onChange:S=>{n(S.target.value),o("")},children:l.map((S,E)=>{const T=new Date(S.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});return w.jsxs("option",{value:S.id,children:["Session ",l.length-E,": ",T," (",S.arrowCount," arrows, ",S.totalScore," points)"]},S.id)})})}),d.length>1&&w.jsx(oO,{children:w.jsx(lO,{"aria-label":"Face and distance","data-testid":"grouping-face-select",value:p?Xc(p):"",onChange:S=>o(S.target.value),children:d.map(S=>w.jsxs("option",{value:Xc(S),children:[S.targetSize," at ",S.distance," (",S.arrowCount," ","arrows)"]},Xc(S)))})}),w.jsxs(wV,{children:[w.jsx(SV,{children:w.jsx(OV,{children:u&&w.jsx(Kv,{size:A,arrows:g,width:400,height:400,showNumbers:!1,showArrowScores:!0,centroid:x&&p?p.centroid:null})})}),w.jsxs(EV,{children:[w.jsx(sV,{metrics:p&&p.arrowCount>=3?p:null}),x&&p&&w.jsx(xV,{group:p,sighted:y})]})]})]})},jV=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,TV=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`,CV=O.div`
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`,Yg=O.h4`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin: 0 0 8px 0;
`,kV=O.div`
  display: grid;
  grid-template-columns: 28px 1fr 72px;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #374151;
  margin-bottom: 4px;
`,MV=O.div`
  background: #f3f4f6;
  border-radius: 4px;
  height: 14px;
  overflow: hidden;
`,_V=O.div`
  width: ${e=>e.$width}%;
  height: 100%;
  background: ${e=>e.$color};
`,PV=O.span`
  text-align: right;
  font-variant-numeric: tabular-nums;
`,DV=O.table`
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
`,sO=O.p`
  font-size: 12px;
  color: #6b7280;
  margin: 8px 0 0 0;
`,zV=O.p`
  font-size: 14px;
  color: #374151;
  margin: 0 0 12px 0;
`,RV={X:"#eab308",10:"#facc15",9:"#fde047",8:"#ef4444",7:"#f87171",6:"#3b82f6",5:"#60a5fa",4:"#1f2937",3:"#4b5563",2:"#d1d5db",1:"#e5e7eb",M:"#9ca3af"};function NV(e){const t=e%100>=11&&e%100<=13?"th":{1:"st",2:"nd",3:"rd"}[e%10]??"th";return`${e}${t}`}const $V=({breakdown:e})=>{if(!e||e.arrowCount===0)return null;const t=e.byPosition.some(r=>r.arrowCount!==e.byPosition[0].arrowCount),n=Math.max(...e.zones.map(r=>r.count),1);return w.jsxs(jV,{"data-testid":"score-breakdown",children:[w.jsx(TV,{children:"Score Breakdown"}),w.jsxs(CV,{children:[w.jsxs("div",{children:[w.jsxs(Yg,{children:["Rings hit (",e.arrowCount," arrows)"]}),e.zones.map(r=>w.jsxs(kV,{"data-testid":`zone-row-${r.zone}`,children:[w.jsx("span",{children:r.zone}),w.jsx(MV,{children:w.jsx(_V,{$width:r.count/n*100,$color:RV[r.zone]??"#9ca3af"})}),w.jsxs(PV,{"data-testid":`zone-count-${r.zone}`,children:[r.count," · ",r.percent.toFixed(0),"%"]})]},r.zone))]}),w.jsxs("div",{children:[w.jsx(Yg,{children:"Misses"}),w.jsxs(zV,{"data-testid":"breakdown-miss-rate",children:[e.missCount," of ",e.arrowCount," arrows (",e.missRate.toFixed(1),"%)"]}),w.jsx(Yg,{children:"Average by arrow in the end"}),w.jsxs(DV,{"data-testid":"position-table",children:[w.jsx("thead",{children:w.jsxs("tr",{children:[w.jsx("th",{children:"Arrow"}),w.jsx("th",{children:"Average"}),w.jsx("th",{children:"n"})]})}),w.jsx("tbody",{children:e.byPosition.map(r=>w.jsxs("tr",{"data-testid":`position-row-${r.position}`,children:[w.jsx("td",{children:NV(r.position)}),w.jsx("td",{children:r.average.toFixed(2)}),w.jsx("td",{children:r.arrowCount})]},r.position))})]}),w.jsx(sO,{children:"Small samples vary a lot: compare positions only when n is large."}),t&&w.jsx(sO,{"data-testid":"position-mixed-ends",children:"Ends of different sizes: later positions come only from the longer ends, so compare them with care."})]})]})]})},LV=20,BV=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`,UV=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`,IV=O.table`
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
`,qV=O.tr`
  cursor: pointer;

  &:hover,
  &:focus {
    background: #eff6ff;
    outline: none;
  }
`,uO=O.span`
  color: #9ca3af;
  font-size: 12px;
`,Kg=O.div`
  text-align: center;
  padding: 32px 16px;
  color: #6b7280;
  font-size: 14px;
`,HV=O.div`
  font-size: 12px;
  color: #1d4ed8;
`,YV=O.span`
  display: inline-block;
  margin-left: 6px;
  padding: 1px 6px;
  font-size: 11px;
  font-weight: 700;
  color: #92400e;
  background: #fef3c7;
  border-radius: 999px;
`,KV=O.button`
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
`;function GV(e){return new Date(e).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}const XV={recurve:"Recurve",compound:"Compound",barebow:"Barebow",longbow:"Longbow",horse:"Horse bow",yumi:"Yumi"},VV=({onSessionClick:e})=>{const[t,n]=b.useState([]),[r,o]=b.useState(1),[l,u]=b.useState(0),[f,d]=b.useState(!0),[p,h]=b.useState(null),g=b.useCallback(async y=>{d(!0),h(null);try{const x=await on.getHistory({page:y,limit:LV});n(A=>y===1?x.sessions:[...A,...x.sessions]),o(y),u(x.pagination.totalPages)}catch(x){h(x instanceof Error?x.message:"Failed to load history")}finally{d(!1)}},[]);return b.useEffect(()=>{g(1)},[g]),w.jsxs(BV,{"data-testid":"session-history",children:[w.jsx(UV,{children:"Session History"}),p&&w.jsx(Kg,{children:p}),!p&&!f&&t.length===0&&w.jsx(Kg,{children:"No sessions yet. Shoot an end to start your history."}),t.length>0&&w.jsxs(IV,{children:[w.jsx("thead",{children:w.jsxs("tr",{children:[w.jsx("th",{children:"Date"}),w.jsx("th",{children:"Face"}),w.jsx("th",{children:"Distance"}),w.jsx("th",{children:"Bow"}),w.jsx("th",{children:"Score"}),w.jsx("th",{children:"Arrows"}),w.jsx("th",{children:"Avg"})]})}),w.jsx("tbody",{children:t.map(y=>{const x=y.setups[0],A=new Set(y.setups.map(S=>S.targetSize)).size-1;return w.jsxs(qV,{"data-testid":"session-history-row",tabIndex:0,onClick:()=>e(y.id),onKeyDown:S=>{(S.key==="Enter"||S.key===" ")&&(S.preventDefault(),e(y.id))},children:[w.jsxs("td",{children:[GV(y.startTime),!y.isComplete&&w.jsxs(w.Fragment,{children:[" ",w.jsx(uO,{children:"(in progress)"})]}),y.roundName&&w.jsx(HV,{"data-testid":"session-history-round",children:y.roundName})]}),w.jsxs("td",{children:[x?.targetSize??"—",A>0&&w.jsxs(uO,{children:[" +",A]})]}),w.jsx("td",{children:x?.distance??"—"}),w.jsx("td",{children:x?XV[x.bowType]??x.bowType:"—"}),w.jsxs("td",{children:[w.jsx("span",{"data-testid":"session-history-score",children:y.totalScore}),y.personalBests.length>0&&w.jsx(YV,{"data-testid":"session-history-pb",title:y.personalBests.join(`
`),children:"PB"})]}),w.jsx("td",{children:y.arrowCount}),w.jsx("td",{children:y.average.toFixed(2)})]},y.id)})})]}),f&&w.jsx(Kg,{children:"Loading history..."}),!f&&r<l&&w.jsx(KV,{onClick:()=>g(r+1),children:"Show more"})]})},cO=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`,fO=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`,FV=O.table`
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
`,WV=O.p`
  font-size: 14px;
  color: #1f2937;
  margin: 12px 0 0 0;
`,dO=O.p`
  font-size: 12px;
  color: #6b7280;
  margin: 8px 0 0 0;
`;function pO(e){if(e.length===0)return"";const t=e[0],n=e[e.length-1];return t===n?`end ${t}`:`ends ${t}–${n}`}function Vc(e){return e===null?"—":`${e.toFixed(1)} cm`}const ZV=({fatigue:e})=>{if(!e)return w.jsxs(cO,{"data-testid":"fatigue-split",children:[w.jsx(fO,{children:"Fatigue Split"}),w.jsx(dO,{children:"Needs at least two finished ends."})]});const{firstHalf:t,secondHalf:n}=e,r=e.averagePerArrowChange,o=Math.abs(r)<.05?"Score held steady from the first half to the second.":`Score per arrow ${r<0?"dropped":"rose"} by ${Math.abs(r).toFixed(2)} in the second half.`,l=e.meanRadiusChange,u=l===null?null:Math.abs(l)<.05?"Group size held steady.":`Group ${l>0?"opened up":"tightened"} by ${Math.abs(l).toFixed(1)} cm (MR).`;return w.jsxs(cO,{"data-testid":"fatigue-split",children:[w.jsx(fO,{children:"Fatigue Split"}),w.jsxs(FV,{children:[w.jsx("thead",{children:w.jsxs("tr",{children:[w.jsx("th",{}),w.jsx("th",{children:"Avg / arrow"}),w.jsx("th",{children:"Avg / end"}),w.jsx("th",{children:"MR"}),w.jsx("th",{children:"CEP"})]})}),w.jsxs("tbody",{children:[w.jsxs("tr",{"data-testid":"fatigue-first-half",children:[w.jsxs("td",{children:["First half (",pO(t.endNumbers),")"]}),w.jsx("td",{children:t.averagePerArrow.toFixed(2)}),w.jsx("td",{children:t.averageEnd.toFixed(1)}),w.jsx("td",{children:Vc(t.meanRadius)}),w.jsx("td",{children:Vc(t.cep)})]}),w.jsxs("tr",{"data-testid":"fatigue-second-half",children:[w.jsxs("td",{children:["Second half (",pO(n.endNumbers),")"]}),w.jsx("td",{children:n.averagePerArrow.toFixed(2)}),w.jsx("td",{children:n.averageEnd.toFixed(1)}),w.jsx("td",{children:Vc(n.meanRadius)}),w.jsx("td",{children:Vc(n.cep)})]})]})]}),w.jsxs(WV,{"data-testid":"fatigue-summary",children:[o," ",u]}),w.jsxs(dO,{children:[e.middleEndNumber!==null&&`End ${e.middleEndNumber} sits in the middle and counts in neither half. `,"MR and CEP use the ",e.targetSize," face at ",e.distance," only, misses left out; a half needs 3 arrows there."]})]})},QV=O.button`
  background: transparent;
  border: none;
  color: #3b82f6;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  padding: 4px 0;
  margin-bottom: 12px;
`,hO=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`,mO=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`,JV=O.div`
  font-size: 14px;
  color: #1d4ed8;
  margin: -4px 0 12px 0;
`,eF=O.div`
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
`,tF=O.table`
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
`,Gg=O.div`
  text-align: center;
  padding: 40px 16px;
  color: #6b7280;
`;function nF(e){return e.isMiss||e.score===0?"M":e.isX?"X":String(e.score)}function rF(e){return e.slice().sort((t,n)=>n.score-t.score||Number(n.isX)-Number(t.isX)).map(nF).join(" ")}const aF=({sessionId:e,onBack:t})=>{const[n,r]=b.useState(null),[o,l]=b.useState(null);b.useEffect(()=>{let S=!1;return r(null),l(null),on.getSession(e).then(E=>{S||r(E)}).catch(E=>{S||l(E instanceof Error?E.message:"Failed to load")}),()=>{S=!0}},[e]);const u=w.jsx(QV,{onClick:t,"data-testid":"session-detail-back",children:"← Back"});if(o)return w.jsxs("div",{"data-testid":"session-detail",children:[u,w.jsx(Gg,{children:o})]});if(!n)return w.jsxs("div",{"data-testid":"session-detail",children:[u,w.jsx(Gg,{children:"Loading session..."})]});const f=n.ends.filter(S=>S.arrows.length>0),d=f.reduce((S,E)=>S+E.endTotal,0),p=f.reduce((S,E)=>S+E.arrows.length,0),h=f.reduce((S,E)=>S+E.arrows.filter(T=>T.isX).length,0),y=new Set(f.map(S=>`${S.targetSize}|${S.distance?.label}`)).size>1,x=f.map(S=>({end:S.endNumber,score:S.endTotal,perArrow:S.arrows.length>0?S.endTotal/S.arrows.length:0})),A=new Date(n.startTime).toLocaleString("en-US",{month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"});return w.jsxs("div",{"data-testid":"session-detail",children:[u,w.jsxs(hO,{children:[w.jsxs(mO,{children:["Session of ",A]}),Va(n.roundId)&&w.jsxs(JV,{"data-testid":"session-detail-round",children:[Va(n.roundId).name,": ",d," of"," ",Va(n.roundId).maxScore]}),w.jsxs(eF,{children:[w.jsxs("div",{children:[w.jsx("strong",{"data-testid":"session-detail-score",children:d}),"score"]}),w.jsxs("div",{children:[w.jsx("strong",{children:p}),"arrows"]}),w.jsxs("div",{children:[w.jsx("strong",{children:p>0?(d/p).toFixed(2):"0.00"}),"per arrow"]}),w.jsxs("div",{children:[w.jsx("strong",{children:h}),"Xs"]}),n.endStats&&n.endStats.endScores.length>1&&w.jsxs("div",{children:[w.jsx("strong",{children:n.endStats.stdDev.toFixed(1)}),"end SD"]})]})]}),w.jsxs(hO,{children:[w.jsx(mO,{children:"Ends"}),f.length===0?w.jsx(Gg,{children:"No arrows in this session."}):w.jsxs(w.Fragment,{children:[w.jsx(MT,{width:"100%",height:220,children:w.jsxs(GX,{data:x,margin:{top:5,right:10,left:0,bottom:5},children:[w.jsx(Uy,{strokeDasharray:"3 3",stroke:"#e5e7eb"}),w.jsx(qy,{dataKey:"end",tick:{fontSize:12}}),w.jsx(Hy,{tick:{fontSize:12},allowDecimals:!1}),w.jsx(c6,{formatter:S=>[String(S),"End score"],labelFormatter:S=>`End ${S}`}),w.jsx(I6,{dataKey:"score",fill:"#3b82f6",radius:[4,4,0,0]})]})}),w.jsxs(tF,{"data-testid":"session-detail-ends",children:[w.jsx("thead",{children:w.jsxs("tr",{children:[w.jsx("th",{children:"End"}),w.jsx("th",{children:"Arrows"}),y&&w.jsx("th",{children:"Face / distance"}),w.jsx("th",{children:"Total"})]})}),w.jsx("tbody",{children:f.map(S=>w.jsxs("tr",{"data-testid":"session-detail-end-row",children:[w.jsx("td",{children:S.endNumber}),w.jsx("td",{children:rF(S.arrows)}),y&&w.jsxs("td",{children:[S.targetSize," at ",S.distance?.label]}),w.jsx("td",{children:S.endTotal})]},S.id))})]})]})]}),w.jsx(ZV,{fatigue:n.fatigue}),w.jsx(dM,{data:{sessions:[n],groupingMetrics:n.groupingMetrics?{[n.id]:n.groupingMetrics}:{}}})]})},iF=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`,oF=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`,gO=O.h4`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin: 16px 0 8px 0;
`,vO=O.table`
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
`,lF=O.button`
  background: none;
  border: none;
  padding: 0;
  color: #3b82f6;
  cursor: pointer;
  font-size: 14px;
`,yO=O.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`;function bO(e){return new Date(e).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}const sF=({onSessionClick:e})=>{const[t,n]=b.useState(null),[r,o]=b.useState(null);b.useEffect(()=>{let u=!1;return on.getPersonalBests().then(f=>{u||n(f)}).catch(f=>{u||o(f instanceof Error?f.message:"Failed to load")}),()=>{u=!0}},[]);const l=(u,f)=>e?w.jsx(lF,{onClick:()=>e(u),children:bO(f)}):bO(f);return w.jsxs(iF,{"data-testid":"personal-bests",children:[w.jsx(oF,{children:"Personal Bests"}),r&&w.jsx(yO,{children:r}),t&&t.rounds.length===0&&t.setups.length===0&&w.jsx(yO,{children:"No personal bests yet."}),t&&t.rounds.length>0&&w.jsxs(w.Fragment,{children:[w.jsx(gO,{children:"Rounds"}),w.jsxs(vO,{children:[w.jsx("thead",{children:w.jsxs("tr",{children:[w.jsx("th",{children:"Round"}),w.jsx("th",{children:"Best"}),w.jsx("th",{children:"10s / Xs"}),w.jsx("th",{children:"Shot"}),w.jsx("th",{children:"Date"})]})}),w.jsx("tbody",{children:t.rounds.map(u=>w.jsxs("tr",{"data-testid":"pb-round-row",children:[w.jsx("td",{children:u.name}),w.jsxs("td",{"data-testid":"pb-round-score",children:[u.score," / ",u.maxScore]}),w.jsxs("td",{children:[u.tenCount," / ",u.xCount]}),w.jsxs("td",{children:[u.attempts,"×"]}),w.jsx("td",{children:l(u.sessionId,u.startTime)})]},u.roundId))})]})]}),t&&t.setups.length>0&&w.jsxs(w.Fragment,{children:[w.jsx(gO,{children:"By distance and face"}),w.jsxs(vO,{children:[w.jsx("thead",{children:w.jsxs("tr",{children:[w.jsx("th",{children:"Distance / face"}),w.jsx("th",{children:"Best end"}),w.jsx("th",{children:"Most Xs in a session"})]})}),w.jsx("tbody",{children:t.setups.map(u=>w.jsxs("tr",{"data-testid":"pb-setup-row",children:[w.jsxs("td",{children:[u.distance," · ",u.targetSize]}),w.jsx("td",{children:u.bestEnds.map(f=>w.jsxs("div",{children:[f.score," (",f.arrowsPerEnd," arrows),"," ",l(f.sessionId,f.startTime)]},f.arrowsPerEnd))}),w.jsx("td",{children:u.mostXs?w.jsxs(w.Fragment,{children:[u.mostXs.xCount,","," ",l(u.mostXs.sessionId,u.mostXs.startTime)]}):"—"})]},`${u.distance}|${u.targetSize}`))})]})]})]})},uF=O.div`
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
`,cF=O.div`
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
`,fF=O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 2px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,dF=O.h2`
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`,pF=O.button`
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
`,hF=O.div`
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
`,mF=O.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 80px 20px;
  color: #6b7280;
  font-size: 16px;
`,gF=O.div`
  padding: 40px 20px;
  text-align: center;
`,vF=O.h3`
  font-size: 18px;
  font-weight: 600;
  color: #ef4444;
  margin: 0 0 12px 0;
`,yF=O.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`,bF=O.button`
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
`,xF=O.div`
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  border-bottom: 2px solid #e5e7eb;
`,xO=O.button`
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
`,wF=({isOpen:e,onClose:t})=>{const[n,r]=b.useState("overview"),[o,l]=b.useState(null),u=b.useRef(null),f=b.useRef(0),d=E=>{f.current=u.current?.scrollTop??0,l(E)};b.useLayoutEffect(()=>{u.current&&(u.current.scrollTop=o?0:f.current)},[o]);const{data:p,loading:h,error:g,filters:y,setFilters:x,refetch:A}=qz(void 0,e&&n==="overview");b.useEffect(()=>{e||(l(null),r("overview"))},[e]),b.useEffect(()=>{const E=T=>{T.key==="Escape"&&e&&(o?l(null):t())};return e&&(document.addEventListener("keydown",E),document.body.style.overflow="hidden"),()=>{document.removeEventListener("keydown",E),document.body.style.overflow="unset"}},[e,t,o]);const S=E=>{E.target===E.currentTarget&&t()};return e?w.jsx(uF,{$isOpen:e,onClick:S,children:w.jsxs(cF,{children:[w.jsxs(fF,{children:[w.jsx(dF,{children:"Performance Metrics"}),w.jsx(pF,{onClick:t,"aria-label":"Close modal",children:"×"})]}),w.jsxs(hF,{ref:u,children:[o&&w.jsx(aF,{sessionId:o,onBack:()=>l(null)}),w.jsxs("div",{hidden:o!==null,children:[w.jsxs(xF,{role:"tablist",children:[w.jsx(xO,{role:"tab","aria-selected":n==="overview",$active:n==="overview","data-testid":"metrics-tab-overview",onClick:()=>r("overview"),children:"Overview"}),w.jsx(xO,{role:"tab","aria-selected":n==="history",$active:n==="history","data-testid":"metrics-tab-history",onClick:()=>r("history"),children:"History"})]}),n==="history"?w.jsx(VV,{onSessionClick:d}):w.jsxs(w.Fragment,{children:[w.jsx(Wz,{filters:y,onFiltersChange:x}),h&&w.jsx(mF,{children:"Loading metrics..."}),g&&w.jsxs(gF,{children:[w.jsx(vF,{children:"Error Loading Metrics"}),w.jsx(yF,{children:g}),w.jsx(bF,{onClick:A,children:"Retry"})]}),!h&&!g&&p&&w.jsxs(w.Fragment,{children:[w.jsx(Qz,{summary:p.summary}),w.jsx(ZX,{sessions:p.sessions,onSessionClick:d}),w.jsx($V,{breakdown:p.breakdown}),w.jsx(sF,{onSessionClick:d}),w.jsx(dM,{data:p})]})]})]})]})]})}):null},SF=O.button`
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
`,wO=()=>{const[e,t]=b.useState(!1),n=b.useRef(null),r=()=>{t(!0)},o=()=>{t(!1)};return w.jsxs(w.Fragment,{children:[w.jsx(SF,{ref:n,onClick:r,"aria-label":"View Performance Metrics",title:"View Performance Metrics","data-testid":"metrics-button",children:"📊"}),w.jsx(wF,{isOpen:e,onClose:o})]})};class EF{constructor(){yn(this,"listeners",new Set);yn(this,"_isOnline",Wv);yn(this,"handleOnline",()=>{this._isOnline=!0,this.notifyListeners(!0)});yn(this,"handleOffline",()=>{this._isOnline=!1,this.notifyListeners(!1)})}async verifyConnectivity(){}get isOnline(){return this._isOnline}addListener(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}notifyListeners(t){this.listeners.forEach(n=>{try{n(t)}catch{}})}async checkConnectivity(){return await this.verifyConnectivity(),this._isOnline}destroy(){window.removeEventListener("online",this.handleOnline),window.removeEventListener("offline",this.handleOffline),this.listeners.clear()}}const Za=new EF;function AF(){const[e,t]=Pr.useState(Za.isOnline);return Pr.useEffect(()=>Za.addListener(t),[]),e}function fr(){return Za.isOnline}function OF(e,t){return t?e.sessionToken&&e.sessionToken!==t?{action:"drop",reason:"token-mismatch"}:!e.sessionToken&&e.type!=="upload-picture"?{action:"drop",reason:"no-item-token"}:{action:"replay",token:e.sessionToken??t}:{action:"defer"}}function jF(e){return{"Content-Type":"application/json","X-Session-Token":e}}const SO=5,TF=1e3,CF=6e4;class kF{constructor(){yn(this,"listeners",new Set);yn(this,"isSyncing",!1);yn(this,"pendingCount",0);yn(this,"lastSyncTime");yn(this,"lastError");yn(this,"syncIntervalId");yn(this,"handleNetworkChange",t=>{t&&!this.isSyncing&&setTimeout(()=>this.syncAll(),1e3)});Za.addListener(this.handleNetworkChange),this.updatePendingCount(),this.syncIntervalId=window.setInterval(()=>{Za.isOnline&&!this.isSyncing&&this.syncAll()},3e4)}async updatePendingCount(){try{const t=await Vh();this.pendingCount=t.length,this.notifyListeners()}catch{}}getStatus(){return{isSyncing:this.isSyncing,pendingCount:this.pendingCount,lastSyncTime:this.lastSyncTime,lastError:this.lastError}}addListener(t){return this.listeners.add(t),t(this.getStatus()),()=>{this.listeners.delete(t)}}notifyListeners(){const t=this.getStatus();this.listeners.forEach(n=>{try{n(t)}catch{}})}async syncAll(){if(!this.isSyncing&&Za.isOnline){this.isSyncing=!0,this.lastError=void 0,this.notifyListeners();try{const t=await Vh();if(t.length===0)return;const n=t.sort((r,o)=>r.timestamp-o.timestamp);for(const r of n)await this.syncItem(r);this.lastSyncTime=Date.now()}catch(t){this.lastError=t instanceof Error?t.message:"Unknown error"}finally{this.isSyncing=!1,await this.updatePendingCount()}}}async syncItem(t){const n=N4(t);try{const r=await Fa(),o=OF(n,r);if(o.action==="defer")return;if(o.action==="drop"){await is(n.id);return}if(n.type==="upload-picture")await this.syncPictureUpload(n,o.token);else{const l=await fetch(n.endpoint,{method:n.method,headers:jF(o.token),body:JSON.stringify(n.data)});if(!l.ok){if(l.status===401||l.status===403){const u=await l.json().catch(()=>({}));if(u.code!=="ORIGIN_NOT_ALLOWED"&&(u.code==="SESSION_NOT_FOUND"||u.error?.includes("expired")||u.error?.includes("invalid"))){await is(n.id);return}}throw new Error(`HTTP ${l.status}: ${l.statusText}`)}await is(n.id)}}catch(r){if(n.retryCount+=1,n.lastError=r instanceof Error?r.message:"Unknown error",n.retryCount>=SO)await Pw(n);else{const o=Math.min(TF*Math.pow(2,n.retryCount),CF);await Pw(n),await new Promise(l=>setTimeout(l,o))}}}async syncPictureUpload(t,n){try{const r=t.data,{pictureId:o,sessionId:l,endId:u}=r,f=await $4(o);if(!f)throw new Error(`Picture ${o} not found in offline storage`);if(!f.blob)throw new Error(`Picture ${o} has no blob data`);const d=new FormData,p=new File([f.blob],`picture_${o}.jpg`,{type:f.mimeType});d.append("endPicture",p);const h=await fetch(t.endpoint,{method:"POST",headers:{"X-Session-Token":n},body:d});if(!h.ok){const y=await h.text();throw new Error(`HTTP ${h.status}: ${h.statusText} - ${y}`)}const g=await h.json();await L4(o),await is(t.id)}catch(r){throw r}}async triggerSync(){return this.syncAll()}async clearFailedSyncs(){const t=await Vh();for(const n of t)n.retryCount>=SO&&await is(n.id);await this.updatePendingCount()}destroy(){this.syncIntervalId&&clearInterval(this.syncIntervalId),this.listeners.clear()}}const Gf=new kF;function MF(){const[e,t]=Pr.useState(Gf.getStatus());return Pr.useEffect(()=>Gf.addListener(t),[]),e}function _F(){return Gf.triggerSync()}function PF(e,t){return e.score!==t.score||e.isX!==t.isX}function DF(e,t,n){const r=e.totalScore-t.score+n.score;return{...e,totalScore:r,xCount:e.xCount-(t.isX?1:0)+(n.isX?1:0),tenCount:e.tenCount-(t.score===10?1:0)+(n.score===10?1:0),average:e.arrowCount>0?r/e.arrowCount:0}}function zF(e,t,n){let r=!1;const o=e.ends.map(f=>{if(!f.arrows.some(p=>p.id===t&&PF(p,n)))return f;r=!0;const d=f.arrows.map(p=>p.id===t?{...p,score:n.score,isX:n.isX,isMiss:n.score===0}:p);return{...f,arrows:d,endTotal:d.reduce((p,h)=>p+h.score,0)}});if(!r)return e;const l=o.flatMap(f=>f.arrows),u=o.reduce((f,d)=>f+d.endTotal,0);return{...e,ends:o,totalScore:u,arrowCount:l.length,xCount:l.filter(f=>f.isX).length,tenCount:l.filter(f=>f.score===10).length,average:l.length>0?u/l.length:0}}const dr=e=>e.startsWith("offline_");function EO(e,t,n){const r=e.ends.map(f=>t.includes(f.id)&&f.arrows.some(d=>d.id===n.id)?{...f,arrows:f.arrows.filter(d=>d.id!==n.id),endTotal:f.endTotal-n.score}:f),o=r.flatMap(f=>f.arrows),l=r.reduce((f,d)=>f+d.endTotal,0),u=o.length;return{...e,ends:r,totalScore:l,arrowCount:u,xCount:o.filter(f=>f.isX).length,tenCount:o.filter(f=>f.score===10).length,average:u>0?l/u:0}}function RF(e){const{targetSize:t,distance:n}=e,[r,o]=b.useState(null),[l,u]=b.useState(!0),f=b.useMemo(()=>r&&r.ends[r.ends.length-1]||null,[r]),d=r?.isComplete||!1,p=Va(r?.roundId),h=!!(p&&f&&(f.arrows.length>=p.arrowsPerEnd||(r?.ends??[]).filter(X=>X.targetSize===p.targetSize&&X.distance?.label===p.distance.label).reduce((X,ne)=>X+ne.arrows.length,0)>=p.arrows)),g=!!(f&&!l&&!h),y=f?f.arrows.length>0:!1,x=b.useRef(null);b.useLayoutEffect(()=>{x.current=r},[r]);const A=b.useRef(!1),[S,E]=b.useState(!1),T=b.useRef(!1),k=b.useRef(null),M=b.useRef(null);b.useEffect(()=>{r&&(M.current=Va(r.roundId)?.id??null)},[r?.id,r?.roundId]);const P=b.useRef(new Map),_=b.useRef(new Map),R=b.useRef(Promise.resolve()),N=b.useRef(Promise.resolve()),H=b.useRef(new Map),te=b.useRef(Promise.resolve()),re=b.useRef(new Set),K=b.useCallback(X=>P.current.get(X)??X,[]),V=b.useCallback(X=>{const ne=R.current.then(X);return R.current=ne.catch(()=>{}),ne},[]),ue=b.useCallback((X,ne,F)=>{const le=X.map(K);if(le.every(se=>!dr(se)))return F(le);const W=le.map(se=>dr(se)?_.current.get(se):Promise.resolve(se));if(W.some(se=>!se))return null;const oe=N.current.then(async()=>{const se=await Promise.all(W);return se.some(je=>!je)?null:F(se)});return N.current=oe.catch(()=>{}),oe},[K]),fe=b.useCallback(async(X,ne,F)=>{const le=await pc(X);for(const W of le)await Dw({...W,endId:ne,sessionId:F??W.sessionId})},[]),ge=b.useCallback(async X=>{const ne=(await hc(X)).sort((F,le)=>F.endNumber-le.endNumber);return Promise.all(ne.map(async F=>({end:F,arrows:(await pc(F.id)).filter(le=>!le.isSynced&&!H.current.has(le.id)).sort((le,W)=>le.timestamp-W.timestamp)})))},[]),$=b.useCallback(async X=>{const ne=await cr(X);return ne?(await ge(X)).some(({arrows:le})=>le.length>0)?(ne.isSynced&&await jr({...ne,isSynced:!1}),!1):(ne.isSynced||await jr({...ne,isSynced:!0}),!0):!1},[ge]),G=b.useCallback(async(X,ne)=>{if(!ne)return;const F=await cr(X);F&&F.backendStartTime!==ne&&await jr({...F,backendStartTime:ne})},[]),ie=b.useCallback(async(X,ne,{markSynced:F,backendStartTime:le})=>{const W=ne.get(X.sessionId);await V(async()=>{try{await zw(X.sessionId,W),await G(W,le);for(const[oe,se]of ne)oe!==X.sessionId&&(await mc(oe,se),await fe(oe,se,W));F&&await $(W),await gc(ne)}catch{}ne.forEach((oe,se)=>P.current.set(se,oe))}),o(oe=>!oe||oe.id!==X.sessionId?oe:{...oe,id:W,ends:oe.ends.map(se=>ne.has(se.id)?{...se,id:ne.get(se.id)}:se)})},[V,fe,$,G]),ce=b.useCallback(async(X,ne)=>{const F=ne?{score:ne.score,isX:ne.isX}:void 0,le=await B4(X,ne?.id??void 0,F);if(!le||!F)return;const W=await cr(le.sessionId);W&&await jr(DF(W,le,F)),o(oe=>oe&&zF(oe,X,F))},[]),Se=b.useCallback(async(X,ne)=>{let F=()=>{};const le=await V(async()=>{const oe=await Rw(X);return!oe||oe.isSynced?null:(H.current.set(X,new Promise(se=>{F=se})),oe)});if(!le)return!1;let W=null;try{const oe=await Fh.addArrow(ne,{x:le.x,y:le.y,score:le.score,isX:le.isX,isMiss:le.score===0,timestamp:le.timestamp,...le.targetSize?{targetSize:le.targetSize}:{}});return W=oe?.id??null,await V(()=>ce(X,oe)),!0}finally{H.current.delete(X),F(W)}},[V,ce]),Ue=b.useCallback(async X=>{const ne=X.id,F=await ge(ne);let le=0;const W=F.some(({end:se,arrows:je})=>je.length>0&&!dr(K(se.id)));let oe=null;if(W)try{const se=await on.getSession(ne);oe=new Map(se.ends.map(je=>[je.id,[...je.arrows]]))}catch(se){return se instanceof U4&&se.status===404?(await V(async()=>{const je=await cr(ne);je&&!je.isSynced&&await jr({...je,isSynced:!0})}),"orphaned"):F.reduce((je,de)=>je+de.arrows.length,0)}for(let se=0;se<F.length;se++){const{end:je,arrows:de}=F[se];if(de.length===0)continue;let xe=K(je.id);if(dr(xe)){const $e=_.current.get(je.id);xe=$e&&await $e||xe}if(dr(xe))try{const $e=await on.createEnd(ne,{bowType:X.settings.bowType,distance:X.settings.distance,targetSize:X.settings.targetSize});if(!$e.id)throw new Error("No end id returned");const nt=je.id,Ae=$e.id;await V(async()=>{await mc(nt,Ae),await fe(nt,Ae),await gc(new Map([[nt,Ae]])),P.current.set(nt,Ae)}),_.current.delete(nt),xe=Ae}catch{le+=F.slice(se).reduce((nt,Ae)=>nt+Ae.arrows.length,0);break}let me=0;const ke=oe?.get(xe)??[];for(const $e of de){const nt=ke.findIndex(Ae=>Ae.timestamp===$e.timestamp);if(nt!==-1){const[Ae]=ke.splice(nt,1);await V(()=>ce($e.id,Ae));continue}try{await Se($e.id,xe)&&me++}catch{le++}}me>0&&(X.isComplete||se<F.length-1)&&await on.finishEnd(ne,xe).catch($e=>{})}return le},[ge,K,V,fe,Se,ce]),we=b.useCallback(X=>{const ne=te.current.then(async()=>{await Promise.allSettled([...H.current.values()]);let F=await cr(X);if(!F||F.isSynced)return;if(dr(F.id)){if(!F.isComplete||re.current.has(F.id))return;const W=F.id,oe=(await hc(W)).sort((xe,me)=>xe.endNumber-me.endNumber);if(oe.length===0)return;const se=await Wh.createInitialSession({targetSize:F.settings.targetSize,bowType:F.settings.bowType,distance:{value:parseInt(F.settings.distance.replace(/[^0-9]/g,""),10),label:F.settings.distance},roundId:F.settings.roundId??null}),je=se.session.id,de=new Map([[W,je],[oe[0].id,se.initialEnd.id]]);if(await V(async()=>{await zw(W,je),await G(je,se.session.startTime||Date.now()),await mc(oe[0].id,se.initialEnd.id),await fe(oe[0].id,se.initialEnd.id,je),await gc(de),de.forEach((xe,me)=>P.current.set(me,xe))}),F=await cr(je),!F)return}const le=await Ue(F);if(le!=="orphaned"){if(le>0)throw new Error(`${le} arrow(s) of session ${F.id} not uploaded yet`);if(F.isComplete){await on.updateSession(F.id,{endTime:Math.max(F.endTime??F.lastModified,(F.backendStartTime??0)+1),isComplete:!0});const W=F.id;await V(()=>$(W))}}});return te.current=ne.catch(()=>{}),ne},[V,fe,Ue,$,G]),Me=b.useCallback((X,ne)=>{X.backendState="pending",re.current.add(X.sessionId);const F=(async()=>{let le;try{const W=await Wh.createInitialSession(ne);le={sessionId:W.session.id,endId:W.initialEnd.id,startTime:W.session.startTime}}catch{return X.backendState="local",_.current.delete(X.sessionId),_.current.delete(X.endId),re.current.delete(X.sessionId),null}return await ie(X,new Map([[X.sessionId,le.sessionId],[X.endId,le.endId]]),{markSynced:!0,backendStartTime:le.startTime}),X.backendState="created",re.current.delete(X.sessionId),le})();_.current.set(X.sessionId,F.then(le=>le?.sessionId??null)),_.current.set(X.endId,F.then(le=>le?.endId??null))},[ie]),Le=b.useCallback(X=>{if(X.backendState!=="local"||!fr())return;X.backendState="pending",re.current.add(X.sessionId);let ne=()=>{};const F=new Promise(oe=>{ne=oe}),le=[],W=()=>{X.backendState="local",le.forEach(oe=>_.current.delete(oe)),re.current.delete(X.sessionId),ne(null)};(async()=>{const oe=await V(async()=>{const ke=await cr(X.sessionId);if(!ke||ke.isComplete)return null;const $e=(await hc(X.sessionId)).sort((Ae,Ge)=>Ae.endNumber-Ge.endNumber),nt=await Promise.all($e.map(async Ae=>({end:Ae,arrows:(await pc(Ae.id)).sort((Ge,We)=>Ge.timestamp-We.timestamp)})));for(const Ae of[X.sessionId,...$e.map(Ge=>Ge.id)])le.push(Ae),_.current.set(Ae,F.then(Ge=>Ge?.get(Ae)??null));return{record:ke,endsWithArrows:nt}});if(!oe||oe.endsWithArrows.length===0){W(),we(X.sessionId).catch(ke=>{});return}const se=oe.record.settings;let je;try{je=await Wh.createInitialSession({targetSize:se.targetSize,bowType:se.bowType,distance:{value:parseInt(se.distance.replace(/[^0-9]/g,""),10),label:se.distance},roundId:se.roundId??null})}catch{W();return}const de=je.session.id,xe=new Map([[X.sessionId,de]]),{endsWithArrows:me}=oe;for(let ke=0;ke<me.length;ke++){const{end:$e,arrows:nt}=me[ke];try{const Ae=ke===0?je.initialEnd.id:(await on.createEnd(de,{bowType:se.bowType,distance:se.distance,targetSize:se.targetSize})).id;xe.set($e.id,Ae);for(const Ge of nt)try{await Se(Ge.id,Ae)}catch{}ke<me.length-1&&await on.finishEnd(de,Ae).catch(Ge=>{})}catch{break}}await ie(X,xe,{markSynced:!1,backendStartTime:je.session.startTime}),X.backendState="created",re.current.delete(X.sessionId),ne(xe),Gf.triggerSync().catch(()=>{}),we(de).catch(ke=>{})})().catch(oe=>{X.backendState==="pending"&&W()})},[V,ie,we,Se]),Ie=b.useCallback((X,ne)=>{const F=k.current;if(!F||F.sessionId!==X.id)return;const le={targetSize:ne.targetSize||t,bowType:ne.bowType||e.bowType||"recurve",distance:ne.distance||n,roundId:X.roundId??null};if(!F.localPersist){const W=Date.now();F.localPersist=V(async()=>{await jr({id:F.sessionId,startTime:F.startTime,totalScore:0,arrowCount:0,xCount:0,tenCount:0,average:0,isComplete:!1,isSynced:!1,lastModified:W,settings:{bowType:le.bowType||"recurve",distance:le.distance.label,targetSize:le.targetSize,roundId:le.roundId??null},endIds:[F.endId]}),await Nw({id:F.endId,sessionId:F.sessionId,endNumber:1,arrowIds:[],isSynced:!1,lastModified:W})}),F.localPersist.catch(oe=>{})}F.backendState==="none"?fr()?Me(F,le):F.backendState="local":F.backendState==="local"&&Le(F)},[V,Me,Le,t,n,e.bowType]),At=b.useCallback(async(X=!1)=>{if(!(!X&&r)&&!(!X&&T.current)){T.current=!0,u(!0);try{const ne=fr();if(!X)try{const de=await $w();if(de.length>0&&ne){const me=de.filter(ke=>ke.isComplete||!dr(ke.id));me.length>0&&Promise.all(me.map(ke=>we(ke.id).catch($e=>{}))).then(()=>{})}const xe=de.filter(me=>!me.isComplete);if(xe.length>0){const me=xe.sort((Ae,Ge)=>Ge.lastModified-Ae.lastModified)[0],ke=await hc(me.id),$e=await Promise.all(ke.map(async Ae=>{const We=(await pc(Ae.id)).map(Qt=>({id:Qt.id,x:Qt.x,y:Qt.y,score:Qt.score,isX:Qt.isX,isMiss:Qt.score===0,timestamp:Qt.timestamp})),Zt=We.reduce((Qt,Nr)=>Qt+Nr.score,0),or=parseInt(me.settings.distance,10),En=me.settings.distance.replace(/^\d+/,"");return{id:Ae.id,endNumber:Ae.endNumber,endTotal:Zt,arrows:We,bowType:me.settings.bowType,distance:{value:or,label:me.settings.distance,unit:En},targetSize:me.settings.targetSize,numArrows:We.length}}));$e.sort((Ae,Ge)=>Ae.endNumber-Ge.endNumber);const nt={id:me.id,startTime:me.startTime,endTime:me.endTime,totalScore:me.totalScore,arrowCount:me.arrowCount,xCount:me.xCount,tenCount:me.tenCount,average:me.average,ends:$e,isComplete:me.isComplete,roundId:me.settings.roundId??null};k.current=null,o(nt),u(!1),T.current=!1;return}}catch{}const F=`offline_session_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,le=`offline_end_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,W=Date.now(),oe=Va(M.current),se={id:le,endNumber:1,endTotal:0,arrows:[],bowType:e.bowType||"recurve",distance:oe?.distance??e.distance,targetSize:oe?.targetSize??e.targetSize,numArrows:0},je={id:F,startTime:W,endTime:void 0,totalScore:0,arrowCount:0,xCount:0,tenCount:0,average:0,ends:[se],isComplete:!1,roundId:M.current};k.current={sessionId:F,endId:le,startTime:W,localPersist:null,backendState:"none"},o(je),u(!1)}catch{u(!1),T.current=!1}finally{T.current=!1}}},[r,e,we]),Bn=b.useCallback(async(X,ne,F,le)=>{if(!f||!r)return;const W=f.targetSize??t,{x:oe,y:se}=I4(X,ne,F,le,W),je=q4(oe,se,W),de={id:`arrow_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,x:oe,y:se,score:je.score,isX:je.isX,isMiss:je.score===0,timestamp:Date.now()};Ie(r,f);let xe=null,me=null;const ke=fr();ke&&H.current.set(de.id,new Promise(Ae=>{xe=Ge=>{H.current.delete(de.id),Ae(Ge)}}));const $e=()=>{const Ae=xe;xe=null,Ae?.(me)},nt=()=>V(async()=>{const Ae=await cr(K(r.id));Ae?.isSynced&&await jr({...Ae,isSynced:!1})}).catch(()=>{});try{await V(async()=>{const We=K(r.id),Zt=K(f.id),or={id:de.id,endId:Zt,sessionId:We,score:de.score,isX:de.isX,x:de.x,y:de.y,timestamp:de.timestamp,isSynced:!1,targetSize:W};await Dw(or);const En=!dr(We),Qt=fr(),Nr=await cr(We),$r=Nr??r,li=En&&Qt&&Nr?.isSynced===!0,ut=$r.totalScore+de.score,wa=$r.arrowCount+1,nu={id:We,startTime:r.startTime,endTime:r.endTime,totalScore:ut,arrowCount:wa,xCount:$r.xCount+(de.isX?1:0),tenCount:$r.tenCount+(de.score===10?1:0),average:ut/wa,isComplete:r.isComplete,isSynced:!!li,lastModified:Date.now(),settings:{bowType:f.bowType||"recurve",distance:f.distance?.label||n.label,targetSize:f.targetSize||t,roundId:r.roundId??null},endIds:r.ends.map(Gi=>Gi.id).filter(Gi=>Gi!==void 0).map(K)};await jr(nu)});const Ae=[f.id,K(f.id)];o(We=>{if(!We)return We;const Zt=We.ends.map(ut=>Ae.includes(ut.id)?{...ut,arrows:[...ut.arrows,de],endTotal:ut.endTotal+de.score}:ut),or=Zt.reduce((ut,wa)=>ut+wa.endTotal,0),En=Zt.reduce((ut,wa)=>ut+wa.arrows.length,0),Qt=Zt.flatMap(ut=>ut.arrows),Nr=Qt.filter(ut=>ut.isX).length,$r=Qt.filter(ut=>ut.score===10).length,li=En>0?or/En:0;return{...We,ends:Zt,totalScore:or,arrowCount:En,xCount:Nr,tenCount:$r,average:li}});const Ge=ke&&fr()&&f.id?ue([f.id],"arrow",([We])=>Fh.addArrow(We,{x:de.x,y:de.y,score:de.score,isX:de.isX,isMiss:de.isMiss,timestamp:de.timestamp,targetSize:W})):null;Ge?Ge.then(async We=>{if(!We){await nt();return}me=We.id??null,await V(()=>ce(de.id,We))}).catch(async We=>{await nt()}).finally($e):(await nt(),$e())}catch{$e()}},[f,r,t,n,Ie,V,K,ue,ce]),Un=b.useCallback(async()=>{if(A.current)return;const X=x.current,ne=X?.ends[X.ends.length-1];if(!X||!ne||ne.arrows.length===0)return;const F=ne.arrows[ne.arrows.length-1];A.current=!0,E(!0);try{let le,W;await V(async()=>{le=(await Rw(F.id))?.backendId,W=H.current.get(F.id),await H4(F.id);const se=K(X.id),je=!dr(se),de=fr(),xe=await cr(se),me=xe??X,ke=je&&de&&xe?.isSynced===!0,$e=Math.max(me.arrowCount-1,0),nt=me.totalScore-F.score,Ae={id:se,startTime:X.startTime,endTime:X.endTime,totalScore:nt,arrowCount:$e,xCount:me.xCount-(F.isX?1:0),tenCount:me.tenCount-(F.score===10?1:0),average:$e>0?nt/$e:0,isComplete:X.isComplete,isSynced:!!ke,lastModified:Date.now(),settings:{bowType:ne.bowType||"recurve",distance:ne.distance?.label||n.label,targetSize:ne.targetSize||t,roundId:X.roundId??null},endIds:X.ends.map(Ge=>Ge.id).filter(Ge=>Ge!==void 0).map(K)};await jr(Ae)});const oe=[ne.id,K(ne.id)];if(x.current=EO(X,oe,F),o(se=>se&&EO(se,oe,F)),fr()){const se=async de=>{const xe=K(de);return dr(xe)?await _.current.get(de)??null:xe};(async()=>{let de=le??(W?await W:null);if(!de&&ne.id){const xe=await se(X.id),me=await se(ne.id);if(!xe||!me)return"not on backend";de=(await on.getSession(xe)).ends.find($e=>$e.id===me)?.arrows.find($e=>$e.timestamp===F.timestamp)?.id??null}return de?(await Fh.removeArrow(de),"removed"):"not on backend"})().then(de=>{}).catch(de=>{})}}catch(le){throw le}finally{A.current=!1,E(!1)}},[n,t,V,K]),ee=b.useCallback(async()=>{if(!(!f||f.arrows.length===0||!r))try{const X=`offline_end_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,ne=f.endNumber+1,F={id:X,endNumber:ne,endTotal:0,arrows:[],bowType:f.bowType,distance:f.distance,targetSize:f.targetSize,numArrows:0};await V(()=>Nw({id:X,sessionId:K(r.id),endNumber:ne,arrowIds:[],isSynced:!1,lastModified:Date.now()}));const le=[f.id,K(f.id)];if(o(W=>W&&{...W,ends:[...W.ends.map(oe=>le.includes(oe.id)?{...oe,numArrows:oe.arrows.length}:oe),F]}),fr()&&f.id){const W=ue([r.id,f.id],"finish end",async([oe,se])=>{await on.finishEnd(oe,se);const de=(await on.createEnd(oe,{bowType:f.bowType,distance:f.distance?.label||"18m",targetSize:f.targetSize})).id;return de?(await V(async()=>{await mc(X,de),await fe(X,de),await gc(new Map([[X,de]])),P.current.set(X,de)}),o(xe=>xe&&{...xe,ends:xe.ends.map(me=>me.id===X?{...me,id:de}:me)}),de):null});if(W){const oe=W.catch(se=>null);_.current.set(X,oe),await oe}}}catch{}},[f,r,V,K,fe,ue]),Ce=b.useCallback(async()=>{if(r)try{const X=Date.now();o(ne=>{if(!ne)return ne;const le=f&&f.arrows.length===0?ne.ends.slice(0,-1):ne.ends;return{...ne,ends:le,endTime:X,isComplete:!0}}),await V(async()=>{const ne=K(r.id),F=await cr(ne);F&&(F.endTime=X,F.isComplete=!0,F.lastModified=Date.now(),F.isSynced=!1,await jr(F))}),fr()&&(ue([r.id],"session finish",([F])=>we(F))??we(K(r.id))).then(()=>{}).catch(F=>{})}catch{}},[r,f,V,K,ue,we]),_e=b.useRef(!1),ae=b.useCallback(async()=>{_e.current=!0,T.current=!1,o(null),u(!0);try{await At(!0)}catch{o(null)}finally{u(!1),_e.current=!1}},[At]),lt=b.useRef(!1);b.useEffect(()=>{if(!r&&l&&!lt.current&&!_e.current){lt.current=!0;const X=setTimeout(()=>{l&&!r&&(u(!1),lt.current=!1)},1e4);At().catch(ne=>{u(!1),lt.current=!1}).finally(()=>{clearTimeout(X)})}},[r,l,At]);const ze=b.useCallback(async(X,ne,F)=>{if(!(!f||!r||!f.id))try{const le=[f.id,K(f.id)];o(W=>W&&{...W,ends:W.ends.map(oe=>le.includes(oe.id)?{...oe,bowType:X,distance:ne,targetSize:F}:oe)}),fr()&&ue([r.id,f.id],"end settings",([W,oe])=>on.updateEnd(W,oe,{targetSize:F,distance:ne.label,bowType:X}))?.then(W=>{}).catch(W=>{})}catch{}},[f,r,K,ue]);b.useEffect(()=>{const X=async()=>{const ne=k.current;ne&&ne.backendState==="local"&&Le(ne);try{const le=(await $w()).filter(W=>W.isComplete||!dr(W.id));le.length>0&&await Promise.all(le.map(W=>we(W.id).catch(oe=>{})))}catch{}};return window.addEventListener("online",X),()=>{window.removeEventListener("online",X)}},[we,Le]);const vt=b.useCallback(X=>{const ne=k.current;return!!(X&&!X.isComplete&&X.ends.every(F=>F.arrows.length===0)&&ne&&ne.sessionId===X.id&&ne.backendState==="none"&&!ne.localPersist)},[]),xt=vt(r),mt=b.useCallback(X=>{const ne=x.current;if(!vt(ne))return!1;const F=Va(X)?.id??null;return M.current=F,o(le=>le&&ne&&le.id===ne.id?{...le,roundId:F}:le),!0},[vt]);return{session:r,currentEnd:f,isLoading:l,isSessionComplete:d,canAddArrow:g,canFinishEnd:y,startSession:At,addArrow:Bn,removeLastArrow:Un,isUndoing:S,finishCurrentEnd:ee,finishSession:Ce,resetSession:ae,updateCurrentEndSettings:ze,round:p,canSetRound:xt,setRound:mt}}const NF=O.div`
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
`,AO=O.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 20px;
`,$F=O.select`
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
`,OO=O.span`
  strong {
    color: #1f2937;
  }
`,LF=O.span`
  font-weight: 600;
  color: ${e=>e.$ahead===null?"#6b7280":e.$ahead?"#059669":"#dc2626"};
`,jO=O.div`
  font-weight: 600;
  color: #1d4ed8;
`,BF=O.div`
  font-size: 12px;
  color: #6b7280;
`,UF=({round:e,ends:t,canChange:n,onSelect:r,best:o})=>{const l=e?Y4(e,t,o):null,u=l?.pbPaceDiff??null;return w.jsxs(NF,{"data-testid":"round-panel",children:[w.jsxs(AO,{children:[w.jsx("label",{htmlFor:"round-select",children:"Round"}),w.jsxs($F,{id:"round-select","data-testid":"round-select",value:e?.id??"",disabled:!n,title:n?void 0:"Finish this session to choose a round",onChange:f=>r(f.target.value||null),children:[w.jsx("option",{value:"",children:"Free practice"}),K4.map(f=>w.jsxs("option",{value:f.id,children:[f.name," · ",f.targetSize," at ",f.distance.label]},f.id))]})]}),e&&l&&w.jsxs(w.Fragment,{children:[w.jsxs(AO,{"data-testid":"round-progress",children:[w.jsxs(OO,{children:["Arrows"," ",w.jsxs("strong",{"data-testid":"round-arrows",children:[l.arrowsShot,"/",e.arrows]})," ","(",l.arrowsLeft," left)"]}),w.jsxs(OO,{children:["Score ",w.jsx("strong",{"data-testid":"round-score",children:l.score})," ","/ ",e.maxScore]}),w.jsx(LF,{$ahead:u===null?null:u>=0,children:w.jsx("span",{"data-testid":"round-pb-pace",children:o&&l.pbPaceScore!==null?`PB pace ${l.pbPaceScore} (${u>=0?"+":""}${u})`:"No PB yet"})})]}),l.complete?w.jsx(jO,{"data-testid":"round-hint",children:"Round complete: Finish Session to record it."}):l.endFull?w.jsxs(jO,{"data-testid":"round-hint",children:["End complete (",e.arrowsPerEnd," arrows): Finish End."]}):null,w.jsxs(BF,{children:[e.arrowsPerEnd," arrows an end, ",e.ends," ends ·"," ",e.divisions," · ",e.source,e.note?` · ${e.note}`:""]})]})]})},IF=O.button`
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
`,qF=O.div`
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
`,HF=O.div`
  position: relative;
  display: flex;
  align-items: center;
`,YF=b.memo(({currentEnd:e,onSelect:t,fixedDistance:n,className:r,"data-testid":o})=>{const{selectedDistance:l,availableDistances:u,selectDistance:f}=c0(e,t,n),[d,p]=b.useState(!1),h=()=>{p(!0)},g=()=>{p(!1)},y=async x=>{await f(x)};return w.jsxs(HF,{className:r,"data-testid":o,children:[w.jsxs(IF,{onClick:h,role:"button","aria-haspopup":"dialog","aria-label":`Current distance: ${l.label}. Click to change distance.`,title:`Current: ${l.label}`,"data-testid":"distance-selector-button",children:[l.label,w.jsx(qF,{"aria-hidden":"true"})]}),w.jsx(ij,{isOpen:d,selectedDistance:l,availableDistances:u,onSelect:y,onClose:g})]})});function Gv(){return!Wv}const KF=(e,t)=>{const[n,r]=b.useState([]),[o,l]=b.useState(!1),[u,f]=b.useState(null),d=b.useRef(new Set),p=b.useCallback(async()=>{if(!(!e||!t)){l(!0),f(null);try{const x=(await G4(t)).map(S=>{const E=URL.createObjectURL(S.blob);return d.current.add(E),{id:S.id,endId:S.endId,mimeType:S.mimeType,fileSize:S.fileSize,width:S.width||0,height:S.height||0,url:E,createdAt:S.createdAt,updatedAt:S.createdAt}});r(x);const A=Gv()}catch(y){const x=y instanceof Error?y.message:"Failed to fetch end pictures";f(x)}finally{l(!1)}}},[e,t]),h=b.useCallback(async y=>{if(!e||!t)return f("Missing session/end information"),!1;if(!["image/jpeg","image/jpg","image/png","image/webp","image/heic","image/heif"].includes(y.type.toLowerCase())){const A=`Invalid file type: ${y.type}. Please upload an image file (JPEG, PNG, WebP, or HEIC).`;return f(A),!1}try{const A=`offline_picture_${Date.now()}_${Math.random().toString(36).substr(2,9)}`;let S,E;try{const _=await createImageBitmap(y);S=_.width,E=_.height,_.close()}catch{}const T={id:A,endId:t,sessionId:e,blob:y,mimeType:y.type,fileSize:y.size,width:S,height:E,createdAt:Date.now(),isSynced:!1};await V4(T);const k=URL.createObjectURL(y);d.current.add(k);const M={id:A,endId:t,mimeType:y.type,fileSize:y.size,width:S||0,height:E||0,url:k,createdAt:T.createdAt,updatedAt:T.createdAt};r(_=>[..._,M]);const P=Gv();return!0}catch(A){const S=A instanceof Error?A.message:"Upload failed";return f(S),!1}},[e,t]),g=b.useCallback(async y=>{const x=await Fa();if(!x||!e||!t)return f("Missing authentication or session/end information"),!1;try{const S=await(await fetch(`${X4}/sessions/${e}/ends/${t}/pictures/${y}`,{method:"DELETE",headers:{"X-Session-Token":x}})).json();if(!S.success)throw new Error(S.error||"Failed to delete picture");return r(E=>{const T=E.find(k=>k.id===y);return T&&T.url.startsWith("blob:")&&(URL.revokeObjectURL(T.url),d.current.delete(T.url)),E.filter(k=>k.id!==y)}),!0}catch(A){const S=A instanceof Error?A.message:"Delete failed";return f(S),!1}},[e,t]);return b.useEffect(()=>{p()},[p]),b.useEffect(()=>{const y=d.current;return()=>{y.forEach(x=>{x.startsWith("blob:")&&URL.revokeObjectURL(x)}),y.clear()}},[]),{pictures:n,isLoading:o,error:u,uploadEndPicture:h,deleteEndPicture:g,refetch:p}},GF=e=>{const[t,n]=b.useState([]),[r,o]=b.useState(!1),[l,u]=b.useState(null),f=b.useRef(new Set),d=b.useCallback(async()=>{if(e){o(!0),u(null);try{const p=await F4(e),{getEndsForSession:h}=await W4(async()=>{const{getEndsForSession:S}=await import("./utils-C3IPHK8D.js").then(E=>E.Z);return{getEndsForSession:S}},[]),g=await h(e),y=new Map(g.map(S=>[S.id,S.endNumber])),x=p.map(S=>{const E=URL.createObjectURL(S.blob);return f.current.add(E),{id:S.id,endId:S.endId,endNumber:y.get(S.endId)||0,mimeType:S.mimeType,fileSize:S.fileSize,width:S.width||0,height:S.height||0,url:E,createdAt:S.createdAt,updatedAt:S.createdAt}});n(x);const A=Gv()}catch(p){const h=p instanceof Error?p.message:"Failed to fetch session pictures";u(h)}finally{o(!1)}}},[e]);return b.useEffect(()=>{d()},[d]),b.useEffect(()=>{const p=f.current;return()=>{p.forEach(h=>{h.startsWith("blob:")&&URL.revokeObjectURL(h)}),p.clear()}},[]),{pictures:t,isLoading:r,error:l,refetch:d}},Xv=({title:e,subtitle:t,showSpinner:n=!1})=>w.jsxs("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"#f8f9fa",gap:"16px"},children:[n&&w.jsxs(w.Fragment,{children:[w.jsx("div",{style:{width:"48px",height:"48px",border:"4px solid #e5e7eb",borderTopColor:"#3b82f6",borderRadius:"50%",animation:"spin 1s linear infinite"}}),w.jsx("style",{children:`
            @keyframes spin {
              to {
                transform: rotate(360deg);
              }
            }
          `})]}),w.jsxs("div",{style:{textAlign:"center"},children:[w.jsx("h1",{style:{fontSize:"20px",fontWeight:700,color:"#1f2937",margin:0},children:e}),t&&w.jsx("div",{style:{fontSize:"14px",color:"#6b7280",marginTop:"8px"},children:t})]})]}),pM=O.div`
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
`,XF=O.div`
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
`,VF=O.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,FF=O.h1`
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,WF=O.div`
  font-size: 14px;
  color: #6b7280;
`,ZF=O.div`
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
`,TO=O.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,QF=O(pM)`
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  min-height: 0;
  gap: 12px;
  padding: 12px 16px;
  overflow-x: hidden;
  overflow-y: auto;

  @media (max-width: 768px) {
    padding: 8px;
    gap: 8px;
  }

  @media (orientation: landscape) and (max-height: 500px) {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(min(240px, 50%), 42%);
    grid-template-rows: auto minmax(0, 1fr) auto;
    grid-template-areas:
      'target header'
      'target .'
      'target controls';
  }
`,JF=O(XF)`
  flex: none;
  grid-area: header;
  position: relative;

  @media (orientation: landscape) and (max-height: 500px) {
    padding: 8px 12px;
    gap: 8px;
  }
`,eW=O.a`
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

  @media (orientation: landscape) and (max-height: 500px) {
    top: 8px;
    right: 12px;
  }
`,tW=O.div`
  grid-area: target;
  flex: 1 1 0;
  min-height: min(240px, 40dvh);
  min-width: 0;
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  overflow: hidden;

  /* Side-column layout: if the column outgrows the screen and it scrolls,
     the target stays one screen tall and in view. */
  @media (orientation: landscape) and (max-height: 500px) {
    align-self: start;
    position: sticky;
    top: 0;
    height: calc(100dvh - 24px);
  }
`,CO=O.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,nW=O.div`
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
`,Fc=O.button`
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
`,rW=O.div`
  display: flex;
  align-items: center;
`,aW=O.button`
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
`,iW=O.input`
  display: none;
`,oW=O.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`,lW=O.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 8px;
  }
`,sW=O.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  background: #f9fafb;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`,uW=O.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,cW=O(u0)`
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;

  /* Ensure our placeholders are visible */
  > * {
    width: 100%;
    height: 100%;
  }
`,fW=O.div`
  text-align: center;
  color: #9ca3af;
  font-style: italic;
  padding: 40px 20px;
  font-size: 16px;
`,dW=O.div`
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
`,pW=O.div`
  background: #f9fafb;
  border-radius: 8px;
  padding: 0;
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border: 1px solid #e5e7eb;
`,hW=O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,mW=O.h2`
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`,gW=O.button`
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
`,vW=O.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f9fafb;
  padding: 20px;
`,yW=O.div`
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
`,bW=O.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`,xW=O.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 12px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
    gap: 8px;
  }
`,wW=O.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: #f9fafb;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`,SW=O.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,EW=({targetSize:e,endType:t})=>{const{defaultBowType:n,defaultDistance:r,defaultTargetSize:o,profileUpdatedAt:l}=Qf(),u=b.useMemo(()=>({targetSize:e,endType:t,bowType:n,distance:r}),[e,t,n,r]),{session:f,currentEnd:d,isLoading:p,isSessionComplete:h,canAddArrow:g,canFinishEnd:y,addArrow:x,removeLastArrow:A,isUndoing:S,finishCurrentEnd:E,finishSession:T,resetSession:k,updateCurrentEndSettings:M,round:P,canSetRound:_,setRound:R}=RF(u),N=b.useCallback(W=>{if(!R(W))return;const oe=Va(W);d&&M(d.bowType||n,oe?.distance??r,oe?.targetSize??o)},[R,M,d,n,r,o]);b.useEffect(()=>{!P||!d||d.arrows.length>0||d.targetSize===P.targetSize&&d.distance?.label===P.distance.label||M(d.bowType||n,P.distance,P.targetSize)},[P,d?.id,d?.arrows.length,d?.targetSize,d?.distance?.label]);const[H,te]=b.useState([]);b.useEffect(()=>{if(!P)return;let W=!1;return on.getPersonalBests().then(oe=>{W||te(oe.rounds)}).catch(()=>{}),()=>{W=!0}},[P,h]);const re=P?H.find(W=>W.roundId===P.id)??null:null,K=b.useCallback(W=>{d&&M(W,d.distance||{value:18,label:"18m"},d.targetSize||e)},[M,d,e]),V=b.useCallback(W=>{d&&M(d.bowType||"compound",W,d.targetSize||e)},[M,d,e]),ue=b.useCallback(W=>{d&&M(d.bowType||"compound",d.distance||{value:18,label:"18m"},W)},[M,d]);i0(d,K);const{selectedDistance:fe}=c0(d,V,P?.distance);Zf();const[ge,$]=b.useState(!1);b.useEffect(()=>{d&&(!d.arrows||d.arrows.length===0)&&l>0&&M(n,P?.distance??r,P?.targetSize??o)},[n,r,o,l,d?.id,d?.arrows?.length]);const G=b.useRef(null),ie=b.useRef(null),[ce,Se]=b.useState(!1),{uploadEndPicture:Ue}=KF(f?.id||"",d?.id||""),we=d?.targetSize??e,Me=()=>{const W=window.innerWidth,oe=W<=768;if(W<=480){const je=W*.95;return{width:je,height:je}}else if(oe){const je=W*.95;return{width:je,height:je}}return{width:800,height:800}},[Le,Ie]=b.useState(Me());b.useEffect(()=>{const W=()=>{Ie(Me())};return window.addEventListener("resize",W),()=>window.removeEventListener("resize",W)},[]);const At=(W,oe)=>{if(!g)return;const se=Le.width,je=Le.height,de=ze?1.3:1.8,xe=se*de,me=je*de,ke=(xe-se)/2,$e=(me-je)/2,nt=W-ke,Ae=oe-$e;x(nt,Ae,se,je)},Bn=()=>{y&&E()},Un=()=>{T()},ee=()=>{k()},Ce=()=>{$(!0)},_e=()=>{$(!1)},ae=()=>{y&&d?.id&&f?.id&&ie.current?.click()},lt=async W=>{const oe=W.target.files?.[0];if(oe&&y){Se(!0);try{await Ue(oe)&&E()}catch{}finally{Se(!1),ie.current&&(ie.current.value="")}}},[ze,vt]=b.useState(()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));b.useLayoutEffect(()=>{const W=()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<=768;vt(W());const oe=()=>{vt(W())};return window.addEventListener("resize",oe),()=>window.removeEventListener("resize",oe)},[]);const{pictures:xt,isLoading:mt}=GF(h&&f?f.id:""),[X,ne]=b.useState(!1),[F,le]=b.useState(null);return b.useEffect(()=>{if(h&&!X){const W=setTimeout(()=>{ne(!0)},300);return()=>clearTimeout(W)}else!h&&X&&ne(!1)},[h,X]),p||!f?w.jsx(Xv,{title:"Loading Session...",subtitle:"Setting up your practice session"}):h?X?w.jsxs(pM,{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",overflow:"hidden",padding:0,minHeight:"unset",height:"100dvh",gap:0},children:[w.jsx("div",{style:{height:"20dvh",flexShrink:0,padding:"8px"},children:w.jsx(UP,{session:f})}),w.jsx("div",{style:{height:!mt&&xt.length>0?"35dvh":"70dvh",flexShrink:0,padding:"0 8px"},children:w.jsx(bW,{children:f.ends.length>0?w.jsx(xW,{children:f.ends.map(W=>w.jsxs(wW,{onClick:()=>le(W),style:{cursor:"pointer"},children:[w.jsxs(SW,{children:["End ",W.endNumber," - ",W.endTotal," points"]}),w.jsx(Kv,{size:W.targetSize||"122cm",arrows:W.arrows,width:300,height:300,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})]},W.id))}):w.jsx(fW,{children:"No ends in this session."})})}),!mt&&xt.length>0&&w.jsx("div",{style:{height:"35dvh",flexShrink:0,padding:"0 8px"},children:w.jsx(oW,{children:w.jsx(lW,{children:xt.map(W=>{const oe=f.ends.find(se=>se.endNumber===W.endNumber);return w.jsxs(sW,{children:[w.jsxs(uW,{children:["End ",W.endNumber," - ",oe?.endTotal||0," points"]}),w.jsx(cW,{src:W.url,alt:`End ${W.endNumber} picture`,onError:()=>{}})]},W.id)})})})}),w.jsx("div",{style:{height:"10dvh",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"},children:w.jsxs(CO,{style:{padding:"8px",background:"#ffffff",borderTop:"1px solid #e5e7eb"},children:[w.jsx(wO,{}),w.jsx(Fc,{$variant:"primary",onClick:ee,children:"Start New Session"})]})}),F&&w.jsx(dW,{onClick:()=>le(null),children:w.jsxs(pW,{onClick:W=>W.stopPropagation(),children:[w.jsxs(hW,{children:[w.jsxs(mW,{children:["End ",F.endNumber," - ",F.endTotal," points"]}),w.jsx(gW,{onClick:()=>le(null),children:"×"})]}),w.jsx(vW,{children:w.jsx(Kv,{size:F.targetSize||"122cm",arrows:F.arrows,width:500,height:500,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})}),w.jsxs(yW,{children:[w.jsx("span",{children:w.jsx("span",{className:"distance",children:F.distance?.label||"18m"})}),w.jsx("span",{children:"•"}),w.jsx("span",{children:w.jsx("span",{className:"bow-type",children:F.bowType||"recurve"})}),w.jsx("span",{children:"•"}),w.jsx("span",{children:w.jsx("span",{className:"target-size",children:F.targetSize||"122cm"})})]})]})})]}):w.jsx(Xv,{title:"Session Complete!",subtitle:"Preparing your results..."}):w.jsxs(QF,{children:[w.jsxs(JF,{children:[w.jsx(eW,{href:Jr("about/"),"data-testid":"about-link",children:"About"}),w.jsxs(VF,{children:[w.jsx(FF,{children:"Practice Session"}),w.jsxs(WF,{children:[w.jsx("span",{"data-testid":"session-target-size",children:we})," ","target -"," ",w.jsx("span",{"data-testid":"session-distance",children:fe.label})," ","-"," ",w.jsx("span",{"data-testid":"session-arrow-count",children:d?.arrows.length||0})," ","arrows - end #",w.jsx("span",{"data-testid":"session-end-number",children:d?.endNumber||1})]})]}),w.jsxs(ZF,{children:[w.jsxs(TO,{children:[w.jsx(ED,{currentEnd:d,onSelect:ue,"data-testid":"target-size-selector"}),w.jsx(oD,{"data-testid":"bow-type-selector"}),w.jsx(YF,{currentEnd:d,onSelect:V,fixedDistance:P?.distance,"data-testid":"distance-selector"})]}),w.jsxs(TO,{children:[w.jsx(wO,{}),w.jsx(DD,{ref:G,onClick:Ce,"data-testid":"profile-button"})]})]})]}),w.jsxs(tW,{"data-testid":"target-container",children:[w.jsx(NP,{size:we,arrows:d?.arrows||[],onTargetClick:At,width:Le.width,height:Le.height,showNumbers:!ze,expansionFactor:ze?1.3:1.8,"data-testid":"target"}),w.jsx(iW,{ref:ie,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:lt,capture:ze?"environment":void 0})]}),w.jsx(nW,{children:w.jsxs(CO,{children:[w.jsx(Fc,{onClick:A,disabled:!d||d.arrows.length===0||S,children:"Undo"}),w.jsxs(rW,{children:[w.jsx(Fc,{$variant:"primary",$isConnected:"left",onClick:Bn,disabled:!y||ce,children:ce?"Uploading...":"Finish End"}),w.jsx(aW,{$variant:"primary",$isConnected:"right",onClick:ae,disabled:!y||ce,title:"Take picture and finish end","data-testid":"camera-finish-end-button",children:"📷"})]}),w.jsx(Fc,{$variant:"danger",onClick:Un,children:"Finish Session"})]})}),w.jsx(UF,{round:P,ends:f?.ends??[],canChange:_,onSelect:N,best:re}),w.jsx(Iz,{isOpen:ge,onClose:_e,triggerElementRef:G})]})};O.div`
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
`;const AW=DO`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`,OW=DO`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`,jW=O.div`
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
  animation: ${e=>e.$isExiting?OW:AW} 0.3s ease-out;

  @media (max-width: 768px) {
    top: 16px;
    right: 16px;
    left: 16px;
    min-width: auto;
  }
`,TW=O.span`
  font-size: 16px;
  color: white;
`,CW=({message:e,isVisible:t,onClose:n,duration:r=1e3})=>{const[o,l]=b.useState(!1);return b.useEffect(()=>{if(t){l(!1);const u=setTimeout(()=>{l(!0),setTimeout(n,300)},r);return()=>clearTimeout(u)}},[t,r,n]),t?w.jsxs(jW,{$isVisible:t,$isExiting:o,"data-testid":"toast-notification",children:[w.jsx(TW,{children:"✓"}),e]}):null};function kW(){const e=AF(),t=MF(),[n,r]=Pr.useState(!1);Pr.useEffect(()=>{if(t.pendingCount>0||t.isSyncing)r(!0);else{const l=setTimeout(()=>r(!1),3e3);return()=>clearTimeout(l)}},[t.pendingCount,t.isSyncing]);const o=()=>{_F()};return e&&!n?null:w.jsxs("div",{className:"offline-indicator",children:[!e&&w.jsxs("div",{className:"network-status offline",children:[w.jsx("span",{className:"status-icon",children:"⚠️"}),w.jsx("span",{className:"status-text",children:"You are offline. Your practice data will be saved locally and synced when you're back online."})]}),n&&w.jsxs("div",{className:`sync-status ${t.isSyncing?"syncing":t.lastError?"error":"pending"}`,children:[t.isSyncing&&w.jsxs(w.Fragment,{children:[w.jsx("span",{className:"sync-icon spinning",children:"🔄"}),w.jsx("span",{className:"sync-text",children:"Syncing..."})]}),!t.isSyncing&&t.pendingCount>0&&w.jsxs(w.Fragment,{children:[w.jsx("span",{className:"sync-icon",children:"📤"}),w.jsxs("span",{className:"sync-text",children:[t.pendingCount," item",t.pendingCount!==1?"s":""," pending sync"]}),e&&w.jsx("button",{className:"retry-button",onClick:o,"aria-label":"Retry sync",children:"Retry"})]}),!t.isSyncing&&t.pendingCount===0&&t.lastSyncTime&&w.jsxs(w.Fragment,{children:[w.jsx("span",{className:"sync-icon",children:"✅"}),w.jsx("span",{className:"sync-text",children:"All data synced"})]}),t.lastError&&w.jsxs("span",{className:"sync-error",title:t.lastError,children:["Error: ",t.lastError]})]})]})}function kO(e){return e.url}function MW(){const[e,t]=b.useState({isInitialized:!1,isLoading:!0,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});b.useEffect(()=>{let o=!0;const l=async f=>{if(Za.isOnline)try{performance.mark("init-data-fetch-start");const[d,p]=await Promise.allSettled([Cr.getProfile(),Cr.getProfilePictureMetadata()]);if(performance.mark("init-data-fetch-end"),performance.measure("init-data-fetch","init-data-fetch-start","init-data-fetch-end"),!o)return;if(d.status==="rejected"){const x=d.reason;if(x instanceof Error&&(x.message.includes("401")||x.message.includes("Unauthorized")||x.message.includes("Invalid session token")||x.message.toLowerCase().includes("invalid token"))){Z4(),o&&t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});return}}const h=d.status==="fulfilled"&&d.value?{...d.value,createdAt:d.value.createdAt||Date.now(),updatedAt:d.value.updatedAt||Date.now()}:null,g=p.status==="fulfilled"&&p.value?p.value:null,y=g?kO(g):null;if(!o)return;t({isInitialized:!0,isLoading:!1,profile:h,profilePictureUrl:y,profilePictureMetadata:g,sessionToken:f}),performance.mark("app-init-complete"),performance.measure("app-init-total","app-init-start","app-init-complete"),y&&f&&Qg(y,f).catch(x=>{})}catch{if(!o)return;t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:f})}};return(async()=>{performance.mark("app-init-start"),performance.mark("token-fetch-start");const f=await Fa();performance.mark("token-fetch-end"),performance.measure("token-fetch","token-fetch-start","token-fetch-end"),o&&(t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:f}),Za.isOnline&&(f?l(f).catch(d=>{}):Cr.getProfile().then(async()=>{const d=await Fa();d&&o&&await l(d)}).catch(d=>{})))})(),()=>{o=!1}},[]);const n=b.useCallback(async()=>{try{const o=await Cr.getProfile();if(o){const l={...o,createdAt:o.createdAt||Date.now(),updatedAt:o.updatedAt||Date.now()};t(u=>({...u,profile:l}))}else t(l=>({...l,profile:null}))}catch{t(l=>({...l,profile:null}))}},[]),r=b.useCallback(async()=>{try{const o=await Cr.getProfilePictureMetadata();if(o){const l=kO(o);t(f=>({...f,profilePictureUrl:l,profilePictureMetadata:o}));const u=await Fa();u&&Qg(l,u).catch(f=>{})}else t(l=>({...l,profilePictureUrl:null,profilePictureMetadata:null}))}catch{t(l=>({...l,profilePictureUrl:null,profilePictureMetadata:null}))}},[]);return{...e,refreshProfile:n,refreshProfilePicture:r}}function _W({children:e}){const t=MW();return w.jsx(JO.Provider,{value:t,children:e})}const hM=Fv.localNoteDismissedKey,PW=O.div`
  position: fixed;
  left: 50%;
  bottom: calc(8px + env(safe-area-inset-bottom, 0px));
  transform: translateX(-50%);
  z-index: 900;
  max-width: min(92vw, 420px);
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
`,DW=O.button`
  flex: none;
  border: none;
  background: transparent;
  color: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  padding: 0 2px;
`;function zW(){try{return localStorage.getItem(hM)==="1"}catch{return!1}}function RW(){const[e,t]=b.useState(zW);if(e)return null;const n=()=>{try{localStorage.setItem(hM,"1")}catch{}t(!0)};return w.jsxs(PW,{role:"note","data-testid":"local-mode-note",children:[w.jsx("span",{children:oj}),w.jsx(DW,{type:"button",onClick:n,"aria-label":"Dismiss note","data-testid":"local-mode-note-dismiss",children:"×"})]})}const Jn={innerBull:.635,outerBull:1.59,trebleInner:9.9,trebleOuter:10.7,doubleInner:16.2,doubleOuter:17,radius:22.55},NW=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],MO=25,Tr={black:"#1f1f1f",cream:"#f3e6c4",red:"#d62828",green:"#1b7a3a",surround:"#111111",wire:"#9ca3af"},$W=Jn.radius;function xs(e,t){const n=t*Math.PI/180;return`${(e*Math.sin(n)).toFixed(4)} ${(-e*Math.cos(n)).toFixed(4)}`}function LW(e,t,n,r){return`M${xs(e,n)} L${xs(t,n)} A${t} ${t} 0 0 1 ${xs(t,r)} L${xs(e,r)} A${e} ${e} 0 0 0 ${xs(e,n)} Z`}function _O(e){const t=Jn.doubleOuter+2.7,n=e*Math.PI/180;return{x:t*Math.sin(n),y:-t*Math.cos(n)}}const BW=[{r0:Jn.outerBull,r1:Jn.trebleInner,scoring:!1,name:"s"},{r0:Jn.trebleInner,r1:Jn.trebleOuter,scoring:!0,name:"t"},{r0:Jn.trebleOuter,r1:Jn.doubleInner,scoring:!1,name:"s"},{r0:Jn.doubleInner,r1:Jn.doubleOuter,scoring:!0,name:"d"}];Pr.memo(function(){return w.jsxs("g",{children:[w.jsx("circle",{r:$W,fill:Tr.surround}),NW.map((t,n)=>{const r=n*18-9,o=n*18+9,l=n%2===0;return w.jsxs("g",{children:[BW.map(({r0:u,r1:f,scoring:d,name:p})=>w.jsx("path",{d:LW(u,f,r,o),fill:d?l?Tr.red:Tr.green:l?Tr.black:Tr.cream,stroke:Tr.wire,strokeWidth:.05},`${p}${u}`)),w.jsx("text",{x:_O(n*18).x,y:_O(n*18).y,fill:"#f9fafb",fontSize:2.6,fontWeight:700,textAnchor:"middle",dominantBaseline:"central",style:{userSelect:"none",pointerEvents:"none"},children:t})]},t)}),w.jsx("circle",{r:Jn.outerBull,fill:Tr.green,stroke:Tr.wire,strokeWidth:.05}),w.jsx("circle",{r:Jn.innerBull,fill:Tr.red,stroke:Tr.wire,strokeWidth:.05})]})});O.div`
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
`;[...[20,19,18,17,16,15,14,13,12,11,10].map(e=>({segment:e,multiplier:3})),...Array.from({length:20},(e,t)=>({segment:20-t,multiplier:1})),...[9,8,7,6,5,4,3,2,1].map(e=>({segment:e,multiplier:3}))];const ha="#14532d";O.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 10px 8px 80px;
  min-height: 100vh;
  background: #f8f9fa;
`;O.div`
  width: 100%;
  max-width: 820px;
  padding: 10px 14px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
`;O.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
`;O.h1`
  margin: 0;
  font-size: 20px;
  color: ${ha};
`;O.div`
  font-size: 13px;
  color: #6b7280;
`;O.button`
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid
    ${e=>e.$variant==="primary"?ha:e.$variant==="danger"?"#dc2626":"#d1d5db"};
  background: ${e=>e.$variant==="primary"?ha:e.$variant==="danger"?"#ef4444":"#ffffff"};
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
  color: ${e=>e.$empty?"#9ca3af":ha};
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
  color: ${ha};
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
`;O.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 12px 0;
`;O.button`
  text-align: left;
  padding: 12px 14px;
  border-radius: 10px;
  border: 2px solid ${e=>e.$active?ha:"#e5e7eb"};
  background: ${e=>e.$active?"#f0fdf4":"#ffffff"};
  cursor: pointer;

  strong {
    display: block;
    font-size: 17px;
    color: #1f2937;
  }

  span {
    font-size: 13px;
    color: #6b7280;
  }
`;O.label`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  margin: 4px 0 12px;
`;O.div`
  font-size: 32px;
  font-weight: 800;
  min-width: 90px;
  color: ${ha};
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
`;O.div`
  font-size: 15px;
  font-weight: 600;
  color: ${ha};
`;O.span`
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
  background: ${e=>e.$tone==="bust"?"#dc2626":ha};
`;O.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
`;O.div`
  color: #b91c1c;
  font-size: 13px;
`;O.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;O.li`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 6px 0;
  border-bottom: 1px solid #f3f4f6;
`;O.img`
  width: 72px;
  height: 54px;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
`;const PO=k4`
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
`,UW=O.div`
  min-height: 100vh;
  background: #f8f9fa;
`;function IW(){const{isInitialized:e,isLoading:t}=a0(),n=Lw.targetSize,r=Lw.endType,[o,l]=b.useState({message:"",isVisible:!1});b.useEffect(()=>{const f=d=>{l({message:d.detail.message,isVisible:!0})};return window.addEventListener("profileSaveSuccess",f),()=>window.removeEventListener("profileSaveSuccess",f)},[]);const u=()=>{l(f=>({...f,isVisible:!1}))};return!e||t?w.jsxs(w.Fragment,{children:[w.jsx(PO,{}),w.jsx(Xv,{title:"Loading AIrcherlog...",showSpinner:!0})]}):w.jsxs(UW,{children:[w.jsx(PO,{}),w.jsx(kW,{}),w.jsx(RW,{}),w.jsxs(F_,{children:[w.jsx(Wg,{path:"/",element:w.jsx(EW,{targetSize:n,endType:r})}),w.jsx(Wg,{path:"*",element:w.jsx(X_,{to:"/",replace:!0})})]}),w.jsx(CW,{message:o.message,isVisible:o.isVisible,onClose:u,duration:1e3})]})}function qW(){return w.jsx(_W,{children:w.jsx(IW,{})})}const Vv="/archery/";Fa().catch(e=>{});JD();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register(`${Vv}sw.js`,{scope:Vv}).then(e=>{}).catch(e=>{})});a_.createRoot(document.getElementById("root")).render(w.jsx(b.StrictMode,{children:w.jsx(yP,{basename:Vv.replace(/\/$/,"")||void 0,children:w.jsx(qW,{})})}));export{XW as i};

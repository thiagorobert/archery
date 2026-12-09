var yk=Object.defineProperty;var bk=(e,t,n)=>t in e?yk(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var on=(e,t,n)=>bk(e,typeof t!="symbol"?t+"":t,n);import{r as x,d as T,R as Yr,a as xk,m as VE,f as wk}from"./styled-components-BGXhcDSk.js";import{r as ff,a as ZE,g as wi}from"./react-vendor-9sitkZcQ.js";import{T as xo,a as eu,t as QE,p as sr,g as _a,l as FE,r as Sk,b as Ek,c as Ak,s as Wn,I as Fg,d as op,e as Ok,f as Ul,h as D1,i as Tk,m as jk,j as Bc,k as z1,n as Ic,o as cr,q as zr,u as P1,v as qc,w as Hc,x as N1,y as lp,z as up,A as Ck,B as cp,C as R1,D as L1,E as Mk,F as kk,G as _k,H as Dk,J as zk,K as Pk,L as Nk,_ as Rk,M as Lk,N as $1}from"./utils-CSJjXcph.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const u of o)if(u.type==="childList")for(const s of u.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function n(o){const u={};return o.integrity&&(u.integrity=o.integrity),o.referrerPolicy&&(u.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?u.credentials="include":o.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(o){if(o.ep)return;o.ep=!0;const u=n(o);fetch(o.href,u)}})();var sp={exports:{}},Bl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var U1;function $k(){if(U1)return Bl;U1=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,o,u){var s=null;if(u!==void 0&&(s=""+u),o.key!==void 0&&(s=""+o.key),"key"in o){u={};for(var f in o)f!=="key"&&(u[f]=o[f])}else u=o;return o=u.ref,{$$typeof:e,type:a,key:s,ref:o!==void 0?o:null,props:u}}return Bl.Fragment=t,Bl.jsx=n,Bl.jsxs=n,Bl}var B1;function Uk(){return B1||(B1=1,sp.exports=$k()),sp.exports}var A=Uk(),fp={exports:{}},Il={},dp={exports:{}},hp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var I1;function Bk(){return I1||(I1=1,(function(e){function t($,X){var oe=$.length;$.push(X);e:for(;0<oe;){var fe=oe-1>>>1,Se=$[fe];if(0<o(Se,X))$[fe]=X,$[oe]=Se,oe=fe;else break e}}function n($){return $.length===0?null:$[0]}function a($){if($.length===0)return null;var X=$[0],oe=$.pop();if(oe!==X){$[0]=oe;e:for(var fe=0,Se=$.length,Re=Se>>>1;fe<Re;){var Oe=2*(fe+1)-1,je=$[Oe],qe=Oe+1,Be=$[qe];if(0>o(je,oe))qe<Se&&0>o(Be,je)?($[fe]=Be,$[qe]=oe,fe=qe):($[fe]=je,$[Oe]=oe,fe=Oe);else if(qe<Se&&0>o(Be,oe))$[fe]=Be,$[qe]=oe,fe=qe;else break e}}return X}function o($,X){var oe=$.sortIndex-X.sortIndex;return oe!==0?oe:$.id-X.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;e.unstable_now=function(){return u.now()}}else{var s=Date,f=s.now();e.unstable_now=function(){return s.now()-f}}var d=[],h=[],p=1,g=null,y=3,b=!1,E=!1,S=!1,w=!1,j=typeof setTimeout=="function"?setTimeout:null,M=typeof clearTimeout=="function"?clearTimeout:null,k=typeof setImmediate<"u"?setImmediate:null;function P($){for(var X=n(h);X!==null;){if(X.callback===null)a(h);else if(X.startTime<=$)a(h),X.sortIndex=X.expirationTime,t(d,X);else break;X=n(h)}}function D($){if(S=!1,P($),!E)if(n(d)!==null)E=!0,L||(L=!0,ae());else{var X=n(h);X!==null&&ye(D,X.startTime-$)}}var L=!1,Y=-1,Q=5,W=-1;function le(){return w?!0:!(e.unstable_now()-W<Q)}function te(){if(w=!1,L){var $=e.unstable_now();W=$;var X=!0;try{e:{E=!1,S&&(S=!1,M(Y),Y=-1),b=!0;var oe=y;try{t:{for(P($),g=n(d);g!==null&&!(g.expirationTime>$&&le());){var fe=g.callback;if(typeof fe=="function"){g.callback=null,y=g.priorityLevel;var Se=fe(g.expirationTime<=$);if($=e.unstable_now(),typeof Se=="function"){g.callback=Se,P($),X=!0;break t}g===n(d)&&a(d),P($)}else a(d);g=n(d)}if(g!==null)X=!0;else{var Re=n(h);Re!==null&&ye(D,Re.startTime-$),X=!1}}break e}finally{g=null,y=oe,b=!1}X=void 0}}finally{X?ae():L=!1}}}var ae;if(typeof k=="function")ae=function(){k(te)};else if(typeof MessageChannel<"u"){var ue=new MessageChannel,ge=ue.port2;ue.port1.onmessage=te,ae=function(){ge.postMessage(null)}}else ae=function(){j(te,0)};function ye($,X){Y=j(function(){$(e.unstable_now())},X)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function($){$.callback=null},e.unstable_forceFrameRate=function($){0>$||125<$||(Q=0<$?Math.floor(1e3/$):5)},e.unstable_getCurrentPriorityLevel=function(){return y},e.unstable_next=function($){switch(y){case 1:case 2:case 3:var X=3;break;default:X=y}var oe=y;y=X;try{return $()}finally{y=oe}},e.unstable_requestPaint=function(){w=!0},e.unstable_runWithPriority=function($,X){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var oe=y;y=$;try{return X()}finally{y=oe}},e.unstable_scheduleCallback=function($,X,oe){var fe=e.unstable_now();switch(typeof oe=="object"&&oe!==null?(oe=oe.delay,oe=typeof oe=="number"&&0<oe?fe+oe:fe):oe=fe,$){case 1:var Se=-1;break;case 2:Se=250;break;case 5:Se=1073741823;break;case 4:Se=1e4;break;default:Se=5e3}return Se=oe+Se,$={id:p++,callback:X,priorityLevel:$,startTime:oe,expirationTime:Se,sortIndex:-1},oe>fe?($.sortIndex=oe,t(h,$),n(d)===null&&$===n(h)&&(S?(M(Y),Y=-1):S=!0,ye(D,oe-fe))):($.sortIndex=Se,t(d,$),E||b||(E=!0,L||(L=!0,ae()))),$},e.unstable_shouldYield=le,e.unstable_wrapCallback=function($){var X=y;return function(){var oe=y;y=X;try{return $.apply(this,arguments)}finally{y=oe}}}})(hp)),hp}var q1;function Ik(){return q1||(q1=1,dp.exports=Bk()),dp.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var H1;function qk(){if(H1)return Il;H1=1;var e=Ik(),t=ff(),n=ZE();function a(r){var i="https://react.dev/errors/"+r;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)i+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+r+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(r){return!(!r||r.nodeType!==1&&r.nodeType!==9&&r.nodeType!==11)}function u(r){var i=r,l=r;if(r.alternate)for(;i.return;)i=i.return;else{r=i;do i=r,(i.flags&4098)!==0&&(l=i.return),r=i.return;while(r)}return i.tag===3?l:null}function s(r){if(r.tag===13){var i=r.memoizedState;if(i===null&&(r=r.alternate,r!==null&&(i=r.memoizedState)),i!==null)return i.dehydrated}return null}function f(r){if(u(r)!==r)throw Error(a(188))}function d(r){var i=r.alternate;if(!i){if(i=u(r),i===null)throw Error(a(188));return i!==r?null:r}for(var l=r,c=i;;){var m=l.return;if(m===null)break;var v=m.alternate;if(v===null){if(c=m.return,c!==null){l=c;continue}break}if(m.child===v.child){for(v=m.child;v;){if(v===l)return f(m),r;if(v===c)return f(m),i;v=v.sibling}throw Error(a(188))}if(l.return!==c.return)l=m,c=v;else{for(var O=!1,C=m.child;C;){if(C===l){O=!0,l=m,c=v;break}if(C===c){O=!0,c=m,l=v;break}C=C.sibling}if(!O){for(C=v.child;C;){if(C===l){O=!0,l=v,c=m;break}if(C===c){O=!0,c=v,l=m;break}C=C.sibling}if(!O)throw Error(a(189))}}if(l.alternate!==c)throw Error(a(190))}if(l.tag!==3)throw Error(a(188));return l.stateNode.current===l?r:i}function h(r){var i=r.tag;if(i===5||i===26||i===27||i===6)return r;for(r=r.child;r!==null;){if(i=h(r),i!==null)return i;r=r.sibling}return null}var p=Object.assign,g=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),w=Symbol.for("react.profiler"),j=Symbol.for("react.provider"),M=Symbol.for("react.consumer"),k=Symbol.for("react.context"),P=Symbol.for("react.forward_ref"),D=Symbol.for("react.suspense"),L=Symbol.for("react.suspense_list"),Y=Symbol.for("react.memo"),Q=Symbol.for("react.lazy"),W=Symbol.for("react.activity"),le=Symbol.for("react.memo_cache_sentinel"),te=Symbol.iterator;function ae(r){return r===null||typeof r!="object"?null:(r=te&&r[te]||r["@@iterator"],typeof r=="function"?r:null)}var ue=Symbol.for("react.client.reference");function ge(r){if(r==null)return null;if(typeof r=="function")return r.$$typeof===ue?null:r.displayName||r.name||null;if(typeof r=="string")return r;switch(r){case E:return"Fragment";case w:return"Profiler";case S:return"StrictMode";case D:return"Suspense";case L:return"SuspenseList";case W:return"Activity"}if(typeof r=="object")switch(r.$$typeof){case b:return"Portal";case k:return(r.displayName||"Context")+".Provider";case M:return(r._context.displayName||"Context")+".Consumer";case P:var i=r.render;return r=r.displayName,r||(r=i.displayName||i.name||"",r=r!==""?"ForwardRef("+r+")":"ForwardRef"),r;case Y:return i=r.displayName||null,i!==null?i:ge(r.type)||"Memo";case Q:i=r._payload,r=r._init;try{return ge(r(i))}catch{}}return null}var ye=Array.isArray,$=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},fe=[],Se=-1;function Re(r){return{current:r}}function Oe(r){0>Se||(r.current=fe[Se],fe[Se]=null,Se--)}function je(r,i){Se++,fe[Se]=r.current,r.current=i}var qe=Re(null),Be=Re(null),Ht=Re(null),zt=Re(null);function sn(r,i){switch(je(Ht,i),je(Be,r),je(qe,null),i.nodeType){case 9:case 11:r=(r=i.documentElement)&&(r=r.namespaceURI)?o1(r):0;break;default:if(r=i.tagName,i=i.namespaceURI)i=o1(i),r=l1(i,r);else switch(r){case"svg":r=1;break;case"math":r=2;break;default:r=0}}Oe(qe),je(qe,r)}function J(){Oe(qe),Oe(Be),Oe(Ht)}function Te(r){r.memoizedState!==null&&je(zt,r);var i=qe.current,l=l1(i,r.type);i!==l&&(je(Be,r),je(qe,l))}function q(r){Be.current===r&&(Oe(qe),Oe(Be)),zt.current===r&&(Oe(zt),Pl._currentValue=oe)}var N=Object.prototype.hasOwnProperty,K=e.unstable_scheduleCallback,ne=e.unstable_cancelCallback,V=e.unstable_shouldYield,ie=e.unstable_requestPaint,re=e.unstable_now,me=e.unstable_getCurrentPriorityLevel,de=e.unstable_ImmediatePriority,he=e.unstable_UserBlockingPriority,Ce=e.unstable_NormalPriority,He=e.unstable_LowPriority,ze=e.unstable_IdlePriority,Le=e.log,Ae=e.unstable_setDisableYieldValue,Ye=null,Pe=null;function Pt(r){if(typeof Le=="function"&&Ae(r),Pe&&typeof Pe.setStrictMode=="function")try{Pe.setStrictMode(Ye,r)}catch{}}var mt=Math.clz32?Math.clz32:Ai,Nt=Math.log,ra=Math.LN2;function Ai(r){return r>>>=0,r===0?32:31-(Nt(r)/ra|0)|0}var Gn=256,aa=4194304;function Je(r){var i=r&42;if(i!==0)return i;switch(r&-r){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return r&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return r}}function Kn(r,i,l){var c=r.pendingLanes;if(c===0)return 0;var m=0,v=r.suspendedLanes,O=r.pingedLanes;r=r.warmLanes;var C=c&134217727;return C!==0?(c=C&~v,c!==0?m=Je(c):(O&=C,O!==0?m=Je(O):l||(l=C&~r,l!==0&&(m=Je(l))))):(C=c&~v,C!==0?m=Je(C):O!==0?m=Je(O):l||(l=c&~r,l!==0&&(m=Je(l)))),m===0?0:i!==0&&i!==m&&(i&v)===0&&(v=m&-m,l=i&-i,v>=l||v===32&&(l&4194048)!==0)?i:m}function Ba(r,i){return(r.pendingLanes&~(r.suspendedLanes&~r.pingedLanes)&i)===0}function Ho(r,i){switch(r){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function H0(){var r=Gn;return Gn<<=1,(Gn&4194048)===0&&(Gn=256),r}function Y0(){var r=aa;return aa<<=1,(aa&62914560)===0&&(aa=4194304),r}function Zf(r){for(var i=[],l=0;31>l;l++)i.push(r);return i}function Yo(r,i){r.pendingLanes|=i,i!==268435456&&(r.suspendedLanes=0,r.pingedLanes=0,r.warmLanes=0)}function oM(r,i,l,c,m,v){var O=r.pendingLanes;r.pendingLanes=l,r.suspendedLanes=0,r.pingedLanes=0,r.warmLanes=0,r.expiredLanes&=l,r.entangledLanes&=l,r.errorRecoveryDisabledLanes&=l,r.shellSuspendCounter=0;var C=r.entanglements,_=r.expirationTimes,B=r.hiddenUpdates;for(l=O&~l;0<l;){var Z=31-mt(l),ee=1<<Z;C[Z]=0,_[Z]=-1;var I=B[Z];if(I!==null)for(B[Z]=null,Z=0;Z<I.length;Z++){var H=I[Z];H!==null&&(H.lane&=-536870913)}l&=~ee}c!==0&&G0(r,c,0),v!==0&&m===0&&r.tag!==0&&(r.suspendedLanes|=v&~(O&~i))}function G0(r,i,l){r.pendingLanes|=i,r.suspendedLanes&=~i;var c=31-mt(i);r.entangledLanes|=i,r.entanglements[c]=r.entanglements[c]|1073741824|l&4194090}function K0(r,i){var l=r.entangledLanes|=i;for(r=r.entanglements;l;){var c=31-mt(l),m=1<<c;m&i|r[c]&i&&(r[c]|=i),l&=~m}}function Qf(r){switch(r){case 2:r=1;break;case 8:r=4;break;case 32:r=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:r=128;break;case 268435456:r=134217728;break;default:r=0}return r}function Ff(r){return r&=-r,2<r?8<r?(r&134217727)!==0?32:268435456:8:2}function X0(){var r=X.p;return r!==0?r:(r=window.event,r===void 0?32:T1(r.type))}function lM(r,i){var l=X.p;try{return X.p=r,i()}finally{X.p=l}}var ia=Math.random().toString(36).slice(2),Yt="__reactFiber$"+ia,en="__reactProps$"+ia,Oi="__reactContainer$"+ia,Wf="__reactEvents$"+ia,uM="__reactListeners$"+ia,cM="__reactHandles$"+ia,V0="__reactResources$"+ia,Go="__reactMarker$"+ia;function Jf(r){delete r[Yt],delete r[en],delete r[Wf],delete r[uM],delete r[cM]}function Ti(r){var i=r[Yt];if(i)return i;for(var l=r.parentNode;l;){if(i=l[Oi]||l[Yt]){if(l=i.alternate,i.child!==null||l!==null&&l.child!==null)for(r=f1(r);r!==null;){if(l=r[Yt])return l;r=f1(r)}return i}r=l,l=r.parentNode}return null}function ji(r){if(r=r[Yt]||r[Oi]){var i=r.tag;if(i===5||i===6||i===13||i===26||i===27||i===3)return r}return null}function Ko(r){var i=r.tag;if(i===5||i===26||i===27||i===6)return r.stateNode;throw Error(a(33))}function Ci(r){var i=r[V0];return i||(i=r[V0]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function Tt(r){r[Go]=!0}var Z0=new Set,Q0={};function Ia(r,i){Mi(r,i),Mi(r+"Capture",i)}function Mi(r,i){for(Q0[r]=i,r=0;r<i.length;r++)Z0.add(i[r])}var sM=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),F0={},W0={};function fM(r){return N.call(W0,r)?!0:N.call(F0,r)?!1:sM.test(r)?W0[r]=!0:(F0[r]=!0,!1)}function ku(r,i,l){if(fM(i))if(l===null)r.removeAttribute(i);else{switch(typeof l){case"undefined":case"function":case"symbol":r.removeAttribute(i);return;case"boolean":var c=i.toLowerCase().slice(0,5);if(c!=="data-"&&c!=="aria-"){r.removeAttribute(i);return}}r.setAttribute(i,""+l)}}function _u(r,i,l){if(l===null)r.removeAttribute(i);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":r.removeAttribute(i);return}r.setAttribute(i,""+l)}}function yr(r,i,l,c){if(c===null)r.removeAttribute(l);else{switch(typeof c){case"undefined":case"function":case"symbol":case"boolean":r.removeAttribute(l);return}r.setAttributeNS(i,l,""+c)}}var ed,J0;function ki(r){if(ed===void 0)try{throw Error()}catch(l){var i=l.stack.trim().match(/\n( *(at )?)/);ed=i&&i[1]||"",J0=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ed+r+J0}var td=!1;function nd(r,i){if(!r||td)return"";td=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var c={DetermineComponentFrameRoot:function(){try{if(i){var ee=function(){throw Error()};if(Object.defineProperty(ee.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ee,[])}catch(H){var I=H}Reflect.construct(r,[],ee)}else{try{ee.call()}catch(H){I=H}r.call(ee.prototype)}}else{try{throw Error()}catch(H){I=H}(ee=r())&&typeof ee.catch=="function"&&ee.catch(function(){})}}catch(H){if(H&&I&&typeof H.stack=="string")return[H.stack,I.stack]}return[null,null]}};c.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var m=Object.getOwnPropertyDescriptor(c.DetermineComponentFrameRoot,"name");m&&m.configurable&&Object.defineProperty(c.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var v=c.DetermineComponentFrameRoot(),O=v[0],C=v[1];if(O&&C){var _=O.split(`
`),B=C.split(`
`);for(m=c=0;c<_.length&&!_[c].includes("DetermineComponentFrameRoot");)c++;for(;m<B.length&&!B[m].includes("DetermineComponentFrameRoot");)m++;if(c===_.length||m===B.length)for(c=_.length-1,m=B.length-1;1<=c&&0<=m&&_[c]!==B[m];)m--;for(;1<=c&&0<=m;c--,m--)if(_[c]!==B[m]){if(c!==1||m!==1)do if(c--,m--,0>m||_[c]!==B[m]){var Z=`
`+_[c].replace(" at new "," at ");return r.displayName&&Z.includes("<anonymous>")&&(Z=Z.replace("<anonymous>",r.displayName)),Z}while(1<=c&&0<=m);break}}}finally{td=!1,Error.prepareStackTrace=l}return(l=r?r.displayName||r.name:"")?ki(l):""}function dM(r){switch(r.tag){case 26:case 27:case 5:return ki(r.type);case 16:return ki("Lazy");case 13:return ki("Suspense");case 19:return ki("SuspenseList");case 0:case 15:return nd(r.type,!1);case 11:return nd(r.type.render,!1);case 1:return nd(r.type,!0);case 31:return ki("Activity");default:return""}}function ey(r){try{var i="";do i+=dM(r),r=r.return;while(r);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}function jn(r){switch(typeof r){case"bigint":case"boolean":case"number":case"string":case"undefined":return r;case"object":return r;default:return""}}function ty(r){var i=r.type;return(r=r.nodeName)&&r.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function hM(r){var i=ty(r)?"checked":"value",l=Object.getOwnPropertyDescriptor(r.constructor.prototype,i),c=""+r[i];if(!r.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var m=l.get,v=l.set;return Object.defineProperty(r,i,{configurable:!0,get:function(){return m.call(this)},set:function(O){c=""+O,v.call(this,O)}}),Object.defineProperty(r,i,{enumerable:l.enumerable}),{getValue:function(){return c},setValue:function(O){c=""+O},stopTracking:function(){r._valueTracker=null,delete r[i]}}}}function Du(r){r._valueTracker||(r._valueTracker=hM(r))}function ny(r){if(!r)return!1;var i=r._valueTracker;if(!i)return!0;var l=i.getValue(),c="";return r&&(c=ty(r)?r.checked?"true":"false":r.value),r=c,r!==l?(i.setValue(r),!0):!1}function zu(r){if(r=r||(typeof document<"u"?document:void 0),typeof r>"u")return null;try{return r.activeElement||r.body}catch{return r.body}}var pM=/[\n"\\]/g;function Cn(r){return r.replace(pM,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function rd(r,i,l,c,m,v,O,C){r.name="",O!=null&&typeof O!="function"&&typeof O!="symbol"&&typeof O!="boolean"?r.type=O:r.removeAttribute("type"),i!=null?O==="number"?(i===0&&r.value===""||r.value!=i)&&(r.value=""+jn(i)):r.value!==""+jn(i)&&(r.value=""+jn(i)):O!=="submit"&&O!=="reset"||r.removeAttribute("value"),i!=null?ad(r,O,jn(i)):l!=null?ad(r,O,jn(l)):c!=null&&r.removeAttribute("value"),m==null&&v!=null&&(r.defaultChecked=!!v),m!=null&&(r.checked=m&&typeof m!="function"&&typeof m!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?r.name=""+jn(C):r.removeAttribute("name")}function ry(r,i,l,c,m,v,O,C){if(v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(r.type=v),i!=null||l!=null){if(!(v!=="submit"&&v!=="reset"||i!=null))return;l=l!=null?""+jn(l):"",i=i!=null?""+jn(i):l,C||i===r.value||(r.value=i),r.defaultValue=i}c=c??m,c=typeof c!="function"&&typeof c!="symbol"&&!!c,r.checked=C?r.checked:!!c,r.defaultChecked=!!c,O!=null&&typeof O!="function"&&typeof O!="symbol"&&typeof O!="boolean"&&(r.name=O)}function ad(r,i,l){i==="number"&&zu(r.ownerDocument)===r||r.defaultValue===""+l||(r.defaultValue=""+l)}function _i(r,i,l,c){if(r=r.options,i){i={};for(var m=0;m<l.length;m++)i["$"+l[m]]=!0;for(l=0;l<r.length;l++)m=i.hasOwnProperty("$"+r[l].value),r[l].selected!==m&&(r[l].selected=m),m&&c&&(r[l].defaultSelected=!0)}else{for(l=""+jn(l),i=null,m=0;m<r.length;m++){if(r[m].value===l){r[m].selected=!0,c&&(r[m].defaultSelected=!0);return}i!==null||r[m].disabled||(i=r[m])}i!==null&&(i.selected=!0)}}function ay(r,i,l){if(i!=null&&(i=""+jn(i),i!==r.value&&(r.value=i),l==null)){r.defaultValue!==i&&(r.defaultValue=i);return}r.defaultValue=l!=null?""+jn(l):""}function iy(r,i,l,c){if(i==null){if(c!=null){if(l!=null)throw Error(a(92));if(ye(c)){if(1<c.length)throw Error(a(93));c=c[0]}l=c}l==null&&(l=""),i=l}l=jn(i),r.defaultValue=l,c=r.textContent,c===l&&c!==""&&c!==null&&(r.value=c)}function Di(r,i){if(i){var l=r.firstChild;if(l&&l===r.lastChild&&l.nodeType===3){l.nodeValue=i;return}}r.textContent=i}var mM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function oy(r,i,l){var c=i.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?c?r.setProperty(i,""):i==="float"?r.cssFloat="":r[i]="":c?r.setProperty(i,l):typeof l!="number"||l===0||mM.has(i)?i==="float"?r.cssFloat=l:r[i]=(""+l).trim():r[i]=l+"px"}function ly(r,i,l){if(i!=null&&typeof i!="object")throw Error(a(62));if(r=r.style,l!=null){for(var c in l)!l.hasOwnProperty(c)||i!=null&&i.hasOwnProperty(c)||(c.indexOf("--")===0?r.setProperty(c,""):c==="float"?r.cssFloat="":r[c]="");for(var m in i)c=i[m],i.hasOwnProperty(m)&&l[m]!==c&&oy(r,m,c)}else for(var v in i)i.hasOwnProperty(v)&&oy(r,v,i[v])}function id(r){if(r.indexOf("-")===-1)return!1;switch(r){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var gM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),vM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Pu(r){return vM.test(""+r)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":r}var od=null;function ld(r){return r=r.target||r.srcElement||window,r.correspondingUseElement&&(r=r.correspondingUseElement),r.nodeType===3?r.parentNode:r}var zi=null,Pi=null;function uy(r){var i=ji(r);if(i&&(r=i.stateNode)){var l=r[en]||null;e:switch(r=i.stateNode,i.type){case"input":if(rd(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),i=l.name,l.type==="radio"&&i!=null){for(l=r;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+Cn(""+i)+'"][type="radio"]'),i=0;i<l.length;i++){var c=l[i];if(c!==r&&c.form===r.form){var m=c[en]||null;if(!m)throw Error(a(90));rd(c,m.value,m.defaultValue,m.defaultValue,m.checked,m.defaultChecked,m.type,m.name)}}for(i=0;i<l.length;i++)c=l[i],c.form===r.form&&ny(c)}break e;case"textarea":ay(r,l.value,l.defaultValue);break e;case"select":i=l.value,i!=null&&_i(r,!!l.multiple,i,!1)}}}var ud=!1;function cy(r,i,l){if(ud)return r(i,l);ud=!0;try{var c=r(i);return c}finally{if(ud=!1,(zi!==null||Pi!==null)&&(bc(),zi&&(i=zi,r=Pi,Pi=zi=null,uy(i),r)))for(i=0;i<r.length;i++)uy(r[i])}}function Xo(r,i){var l=r.stateNode;if(l===null)return null;var c=l[en]||null;if(c===null)return null;l=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(r=r.type,c=!(r==="button"||r==="input"||r==="select"||r==="textarea")),r=!c;break e;default:r=!1}if(r)return null;if(l&&typeof l!="function")throw Error(a(231,i,typeof l));return l}var br=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),cd=!1;if(br)try{var Vo={};Object.defineProperty(Vo,"passive",{get:function(){cd=!0}}),window.addEventListener("test",Vo,Vo),window.removeEventListener("test",Vo,Vo)}catch{cd=!1}var oa=null,sd=null,Nu=null;function sy(){if(Nu)return Nu;var r,i=sd,l=i.length,c,m="value"in oa?oa.value:oa.textContent,v=m.length;for(r=0;r<l&&i[r]===m[r];r++);var O=l-r;for(c=1;c<=O&&i[l-c]===m[v-c];c++);return Nu=m.slice(r,1<c?1-c:void 0)}function Ru(r){var i=r.keyCode;return"charCode"in r?(r=r.charCode,r===0&&i===13&&(r=13)):r=i,r===10&&(r=13),32<=r||r===13?r:0}function Lu(){return!0}function fy(){return!1}function tn(r){function i(l,c,m,v,O){this._reactName=l,this._targetInst=m,this.type=c,this.nativeEvent=v,this.target=O,this.currentTarget=null;for(var C in r)r.hasOwnProperty(C)&&(l=r[C],this[C]=l?l(v):v[C]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?Lu:fy,this.isPropagationStopped=fy,this}return p(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Lu)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Lu)},persist:function(){},isPersistent:Lu}),i}var qa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(r){return r.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$u=tn(qa),Zo=p({},qa,{view:0,detail:0}),yM=tn(Zo),fd,dd,Qo,Uu=p({},Zo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pd,button:0,buttons:0,relatedTarget:function(r){return r.relatedTarget===void 0?r.fromElement===r.srcElement?r.toElement:r.fromElement:r.relatedTarget},movementX:function(r){return"movementX"in r?r.movementX:(r!==Qo&&(Qo&&r.type==="mousemove"?(fd=r.screenX-Qo.screenX,dd=r.screenY-Qo.screenY):dd=fd=0,Qo=r),fd)},movementY:function(r){return"movementY"in r?r.movementY:dd}}),dy=tn(Uu),bM=p({},Uu,{dataTransfer:0}),xM=tn(bM),wM=p({},Zo,{relatedTarget:0}),hd=tn(wM),SM=p({},qa,{animationName:0,elapsedTime:0,pseudoElement:0}),EM=tn(SM),AM=p({},qa,{clipboardData:function(r){return"clipboardData"in r?r.clipboardData:window.clipboardData}}),OM=tn(AM),TM=p({},qa,{data:0}),hy=tn(TM),jM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},CM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},MM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function kM(r){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(r):(r=MM[r])?!!i[r]:!1}function pd(){return kM}var _M=p({},Zo,{key:function(r){if(r.key){var i=jM[r.key]||r.key;if(i!=="Unidentified")return i}return r.type==="keypress"?(r=Ru(r),r===13?"Enter":String.fromCharCode(r)):r.type==="keydown"||r.type==="keyup"?CM[r.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pd,charCode:function(r){return r.type==="keypress"?Ru(r):0},keyCode:function(r){return r.type==="keydown"||r.type==="keyup"?r.keyCode:0},which:function(r){return r.type==="keypress"?Ru(r):r.type==="keydown"||r.type==="keyup"?r.keyCode:0}}),DM=tn(_M),zM=p({},Uu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),py=tn(zM),PM=p({},Zo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pd}),NM=tn(PM),RM=p({},qa,{propertyName:0,elapsedTime:0,pseudoElement:0}),LM=tn(RM),$M=p({},Uu,{deltaX:function(r){return"deltaX"in r?r.deltaX:"wheelDeltaX"in r?-r.wheelDeltaX:0},deltaY:function(r){return"deltaY"in r?r.deltaY:"wheelDeltaY"in r?-r.wheelDeltaY:"wheelDelta"in r?-r.wheelDelta:0},deltaZ:0,deltaMode:0}),UM=tn($M),BM=p({},qa,{newState:0,oldState:0}),IM=tn(BM),qM=[9,13,27,32],md=br&&"CompositionEvent"in window,Fo=null;br&&"documentMode"in document&&(Fo=document.documentMode);var HM=br&&"TextEvent"in window&&!Fo,my=br&&(!md||Fo&&8<Fo&&11>=Fo),gy=" ",vy=!1;function yy(r,i){switch(r){case"keyup":return qM.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function by(r){return r=r.detail,typeof r=="object"&&"data"in r?r.data:null}var Ni=!1;function YM(r,i){switch(r){case"compositionend":return by(i);case"keypress":return i.which!==32?null:(vy=!0,gy);case"textInput":return r=i.data,r===gy&&vy?null:r;default:return null}}function GM(r,i){if(Ni)return r==="compositionend"||!md&&yy(r,i)?(r=sy(),Nu=sd=oa=null,Ni=!1,r):null;switch(r){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return my&&i.locale!=="ko"?null:i.data;default:return null}}var KM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xy(r){var i=r&&r.nodeName&&r.nodeName.toLowerCase();return i==="input"?!!KM[r.type]:i==="textarea"}function wy(r,i,l,c){zi?Pi?Pi.push(c):Pi=[c]:zi=c,i=Oc(i,"onChange"),0<i.length&&(l=new $u("onChange","change",null,l,c),r.push({event:l,listeners:i}))}var Wo=null,Jo=null;function XM(r){t1(r,0)}function Bu(r){var i=Ko(r);if(ny(i))return r}function Sy(r,i){if(r==="change")return i}var Ey=!1;if(br){var gd;if(br){var vd="oninput"in document;if(!vd){var Ay=document.createElement("div");Ay.setAttribute("oninput","return;"),vd=typeof Ay.oninput=="function"}gd=vd}else gd=!1;Ey=gd&&(!document.documentMode||9<document.documentMode)}function Oy(){Wo&&(Wo.detachEvent("onpropertychange",Ty),Jo=Wo=null)}function Ty(r){if(r.propertyName==="value"&&Bu(Jo)){var i=[];wy(i,Jo,r,ld(r)),cy(XM,i)}}function VM(r,i,l){r==="focusin"?(Oy(),Wo=i,Jo=l,Wo.attachEvent("onpropertychange",Ty)):r==="focusout"&&Oy()}function ZM(r){if(r==="selectionchange"||r==="keyup"||r==="keydown")return Bu(Jo)}function QM(r,i){if(r==="click")return Bu(i)}function FM(r,i){if(r==="input"||r==="change")return Bu(i)}function WM(r,i){return r===i&&(r!==0||1/r===1/i)||r!==r&&i!==i}var fn=typeof Object.is=="function"?Object.is:WM;function el(r,i){if(fn(r,i))return!0;if(typeof r!="object"||r===null||typeof i!="object"||i===null)return!1;var l=Object.keys(r),c=Object.keys(i);if(l.length!==c.length)return!1;for(c=0;c<l.length;c++){var m=l[c];if(!N.call(i,m)||!fn(r[m],i[m]))return!1}return!0}function jy(r){for(;r&&r.firstChild;)r=r.firstChild;return r}function Cy(r,i){var l=jy(r);r=0;for(var c;l;){if(l.nodeType===3){if(c=r+l.textContent.length,r<=i&&c>=i)return{node:l,offset:i-r};r=c}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=jy(l)}}function My(r,i){return r&&i?r===i?!0:r&&r.nodeType===3?!1:i&&i.nodeType===3?My(r,i.parentNode):"contains"in r?r.contains(i):r.compareDocumentPosition?!!(r.compareDocumentPosition(i)&16):!1:!1}function ky(r){r=r!=null&&r.ownerDocument!=null&&r.ownerDocument.defaultView!=null?r.ownerDocument.defaultView:window;for(var i=zu(r.document);i instanceof r.HTMLIFrameElement;){try{var l=typeof i.contentWindow.location.href=="string"}catch{l=!1}if(l)r=i.contentWindow;else break;i=zu(r.document)}return i}function yd(r){var i=r&&r.nodeName&&r.nodeName.toLowerCase();return i&&(i==="input"&&(r.type==="text"||r.type==="search"||r.type==="tel"||r.type==="url"||r.type==="password")||i==="textarea"||r.contentEditable==="true")}var JM=br&&"documentMode"in document&&11>=document.documentMode,Ri=null,bd=null,tl=null,xd=!1;function _y(r,i,l){var c=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;xd||Ri==null||Ri!==zu(c)||(c=Ri,"selectionStart"in c&&yd(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),tl&&el(tl,c)||(tl=c,c=Oc(bd,"onSelect"),0<c.length&&(i=new $u("onSelect","select",null,i,l),r.push({event:i,listeners:c}),i.target=Ri)))}function Ha(r,i){var l={};return l[r.toLowerCase()]=i.toLowerCase(),l["Webkit"+r]="webkit"+i,l["Moz"+r]="moz"+i,l}var Li={animationend:Ha("Animation","AnimationEnd"),animationiteration:Ha("Animation","AnimationIteration"),animationstart:Ha("Animation","AnimationStart"),transitionrun:Ha("Transition","TransitionRun"),transitionstart:Ha("Transition","TransitionStart"),transitioncancel:Ha("Transition","TransitionCancel"),transitionend:Ha("Transition","TransitionEnd")},wd={},Dy={};br&&(Dy=document.createElement("div").style,"AnimationEvent"in window||(delete Li.animationend.animation,delete Li.animationiteration.animation,delete Li.animationstart.animation),"TransitionEvent"in window||delete Li.transitionend.transition);function Ya(r){if(wd[r])return wd[r];if(!Li[r])return r;var i=Li[r],l;for(l in i)if(i.hasOwnProperty(l)&&l in Dy)return wd[r]=i[l];return r}var zy=Ya("animationend"),Py=Ya("animationiteration"),Ny=Ya("animationstart"),e6=Ya("transitionrun"),t6=Ya("transitionstart"),n6=Ya("transitioncancel"),Ry=Ya("transitionend"),Ly=new Map,Sd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Sd.push("scrollEnd");function Xn(r,i){Ly.set(r,i),Ia(i,[r])}var $y=new WeakMap;function Mn(r,i){if(typeof r=="object"&&r!==null){var l=$y.get(r);return l!==void 0?l:(i={value:r,source:i,stack:ey(i)},$y.set(r,i),i)}return{value:r,source:i,stack:ey(i)}}var kn=[],$i=0,Ed=0;function Iu(){for(var r=$i,i=Ed=$i=0;i<r;){var l=kn[i];kn[i++]=null;var c=kn[i];kn[i++]=null;var m=kn[i];kn[i++]=null;var v=kn[i];if(kn[i++]=null,c!==null&&m!==null){var O=c.pending;O===null?m.next=m:(m.next=O.next,O.next=m),c.pending=m}v!==0&&Uy(l,m,v)}}function qu(r,i,l,c){kn[$i++]=r,kn[$i++]=i,kn[$i++]=l,kn[$i++]=c,Ed|=c,r.lanes|=c,r=r.alternate,r!==null&&(r.lanes|=c)}function Ad(r,i,l,c){return qu(r,i,l,c),Hu(r)}function Ui(r,i){return qu(r,null,null,i),Hu(r)}function Uy(r,i,l){r.lanes|=l;var c=r.alternate;c!==null&&(c.lanes|=l);for(var m=!1,v=r.return;v!==null;)v.childLanes|=l,c=v.alternate,c!==null&&(c.childLanes|=l),v.tag===22&&(r=v.stateNode,r===null||r._visibility&1||(m=!0)),r=v,v=v.return;return r.tag===3?(v=r.stateNode,m&&i!==null&&(m=31-mt(l),r=v.hiddenUpdates,c=r[m],c===null?r[m]=[i]:c.push(i),i.lane=l|536870912),v):null}function Hu(r){if(50<Tl)throw Tl=0,kh=null,Error(a(185));for(var i=r.return;i!==null;)r=i,i=r.return;return r.tag===3?r.stateNode:null}var Bi={};function r6(r,i,l,c){this.tag=r,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function dn(r,i,l,c){return new r6(r,i,l,c)}function Od(r){return r=r.prototype,!(!r||!r.isReactComponent)}function xr(r,i){var l=r.alternate;return l===null?(l=dn(r.tag,i,r.key,r.mode),l.elementType=r.elementType,l.type=r.type,l.stateNode=r.stateNode,l.alternate=r,r.alternate=l):(l.pendingProps=i,l.type=r.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=r.flags&65011712,l.childLanes=r.childLanes,l.lanes=r.lanes,l.child=r.child,l.memoizedProps=r.memoizedProps,l.memoizedState=r.memoizedState,l.updateQueue=r.updateQueue,i=r.dependencies,l.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},l.sibling=r.sibling,l.index=r.index,l.ref=r.ref,l.refCleanup=r.refCleanup,l}function By(r,i){r.flags&=65011714;var l=r.alternate;return l===null?(r.childLanes=0,r.lanes=i,r.child=null,r.subtreeFlags=0,r.memoizedProps=null,r.memoizedState=null,r.updateQueue=null,r.dependencies=null,r.stateNode=null):(r.childLanes=l.childLanes,r.lanes=l.lanes,r.child=l.child,r.subtreeFlags=0,r.deletions=null,r.memoizedProps=l.memoizedProps,r.memoizedState=l.memoizedState,r.updateQueue=l.updateQueue,r.type=l.type,i=l.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),r}function Yu(r,i,l,c,m,v){var O=0;if(c=r,typeof r=="function")Od(r)&&(O=1);else if(typeof r=="string")O=ik(r,l,qe.current)?26:r==="html"||r==="head"||r==="body"?27:5;else e:switch(r){case W:return r=dn(31,l,i,m),r.elementType=W,r.lanes=v,r;case E:return Ga(l.children,m,v,i);case S:O=8,m|=24;break;case w:return r=dn(12,l,i,m|2),r.elementType=w,r.lanes=v,r;case D:return r=dn(13,l,i,m),r.elementType=D,r.lanes=v,r;case L:return r=dn(19,l,i,m),r.elementType=L,r.lanes=v,r;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case j:case k:O=10;break e;case M:O=9;break e;case P:O=11;break e;case Y:O=14;break e;case Q:O=16,c=null;break e}O=29,l=Error(a(130,r===null?"null":typeof r,"")),c=null}return i=dn(O,l,i,m),i.elementType=r,i.type=c,i.lanes=v,i}function Ga(r,i,l,c){return r=dn(7,r,c,i),r.lanes=l,r}function Td(r,i,l){return r=dn(6,r,null,i),r.lanes=l,r}function jd(r,i,l){return i=dn(4,r.children!==null?r.children:[],r.key,i),i.lanes=l,i.stateNode={containerInfo:r.containerInfo,pendingChildren:null,implementation:r.implementation},i}var Ii=[],qi=0,Gu=null,Ku=0,_n=[],Dn=0,Ka=null,wr=1,Sr="";function Xa(r,i){Ii[qi++]=Ku,Ii[qi++]=Gu,Gu=r,Ku=i}function Iy(r,i,l){_n[Dn++]=wr,_n[Dn++]=Sr,_n[Dn++]=Ka,Ka=r;var c=wr;r=Sr;var m=32-mt(c)-1;c&=~(1<<m),l+=1;var v=32-mt(i)+m;if(30<v){var O=m-m%5;v=(c&(1<<O)-1).toString(32),c>>=O,m-=O,wr=1<<32-mt(i)+m|l<<m|c,Sr=v+r}else wr=1<<v|l<<m|c,Sr=r}function Cd(r){r.return!==null&&(Xa(r,1),Iy(r,1,0))}function Md(r){for(;r===Gu;)Gu=Ii[--qi],Ii[qi]=null,Ku=Ii[--qi],Ii[qi]=null;for(;r===Ka;)Ka=_n[--Dn],_n[Dn]=null,Sr=_n[--Dn],_n[Dn]=null,wr=_n[--Dn],_n[Dn]=null}var Zt=null,ct=null,Ie=!1,Va=null,ar=!1,kd=Error(a(519));function Za(r){var i=Error(a(418,""));throw al(Mn(i,r)),kd}function qy(r){var i=r.stateNode,l=r.type,c=r.memoizedProps;switch(i[Yt]=r,i[en]=c,l){case"dialog":De("cancel",i),De("close",i);break;case"iframe":case"object":case"embed":De("load",i);break;case"video":case"audio":for(l=0;l<Cl.length;l++)De(Cl[l],i);break;case"source":De("error",i);break;case"img":case"image":case"link":De("error",i),De("load",i);break;case"details":De("toggle",i);break;case"input":De("invalid",i),ry(i,c.value,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name,!0),Du(i);break;case"select":De("invalid",i);break;case"textarea":De("invalid",i),iy(i,c.value,c.defaultValue,c.children),Du(i)}l=c.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||i.textContent===""+l||c.suppressHydrationWarning===!0||i1(i.textContent,l)?(c.popover!=null&&(De("beforetoggle",i),De("toggle",i)),c.onScroll!=null&&De("scroll",i),c.onScrollEnd!=null&&De("scrollend",i),c.onClick!=null&&(i.onclick=Tc),i=!0):i=!1,i||Za(r)}function Hy(r){for(Zt=r.return;Zt;)switch(Zt.tag){case 5:case 13:ar=!1;return;case 27:case 3:ar=!0;return;default:Zt=Zt.return}}function nl(r){if(r!==Zt)return!1;if(!Ie)return Hy(r),Ie=!0,!1;var i=r.tag,l;if((l=i!==3&&i!==27)&&((l=i===5)&&(l=r.type,l=!(l!=="form"&&l!=="button")||Kh(r.type,r.memoizedProps)),l=!l),l&&ct&&Za(r),Hy(r),i===13){if(r=r.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(a(317));e:{for(r=r.nextSibling,i=0;r;){if(r.nodeType===8)if(l=r.data,l==="/$"){if(i===0){ct=Zn(r.nextSibling);break e}i--}else l!=="$"&&l!=="$!"&&l!=="$?"||i++;r=r.nextSibling}ct=null}}else i===27?(i=ct,Sa(r.type)?(r=Qh,Qh=null,ct=r):ct=i):ct=Zt?Zn(r.stateNode.nextSibling):null;return!0}function rl(){ct=Zt=null,Ie=!1}function Yy(){var r=Va;return r!==null&&(an===null?an=r:an.push.apply(an,r),Va=null),r}function al(r){Va===null?Va=[r]:Va.push(r)}var _d=Re(null),Qa=null,Er=null;function la(r,i,l){je(_d,i._currentValue),i._currentValue=l}function Ar(r){r._currentValue=_d.current,Oe(_d)}function Dd(r,i,l){for(;r!==null;){var c=r.alternate;if((r.childLanes&i)!==i?(r.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),r===l)break;r=r.return}}function zd(r,i,l,c){var m=r.child;for(m!==null&&(m.return=r);m!==null;){var v=m.dependencies;if(v!==null){var O=m.child;v=v.firstContext;e:for(;v!==null;){var C=v;v=m;for(var _=0;_<i.length;_++)if(C.context===i[_]){v.lanes|=l,C=v.alternate,C!==null&&(C.lanes|=l),Dd(v.return,l,r),c||(O=null);break e}v=C.next}}else if(m.tag===18){if(O=m.return,O===null)throw Error(a(341));O.lanes|=l,v=O.alternate,v!==null&&(v.lanes|=l),Dd(O,l,r),O=null}else O=m.child;if(O!==null)O.return=m;else for(O=m;O!==null;){if(O===r){O=null;break}if(m=O.sibling,m!==null){m.return=O.return,O=m;break}O=O.return}m=O}}function il(r,i,l,c){r=null;for(var m=i,v=!1;m!==null;){if(!v){if((m.flags&524288)!==0)v=!0;else if((m.flags&262144)!==0)break}if(m.tag===10){var O=m.alternate;if(O===null)throw Error(a(387));if(O=O.memoizedProps,O!==null){var C=m.type;fn(m.pendingProps.value,O.value)||(r!==null?r.push(C):r=[C])}}else if(m===zt.current){if(O=m.alternate,O===null)throw Error(a(387));O.memoizedState.memoizedState!==m.memoizedState.memoizedState&&(r!==null?r.push(Pl):r=[Pl])}m=m.return}r!==null&&zd(i,r,l,c),i.flags|=262144}function Xu(r){for(r=r.firstContext;r!==null;){if(!fn(r.context._currentValue,r.memoizedValue))return!0;r=r.next}return!1}function Fa(r){Qa=r,Er=null,r=r.dependencies,r!==null&&(r.firstContext=null)}function Gt(r){return Gy(Qa,r)}function Vu(r,i){return Qa===null&&Fa(r),Gy(r,i)}function Gy(r,i){var l=i._currentValue;if(i={context:i,memoizedValue:l,next:null},Er===null){if(r===null)throw Error(a(308));Er=i,r.dependencies={lanes:0,firstContext:i},r.flags|=524288}else Er=Er.next=i;return l}var a6=typeof AbortController<"u"?AbortController:function(){var r=[],i=this.signal={aborted:!1,addEventListener:function(l,c){r.push(c)}};this.abort=function(){i.aborted=!0,r.forEach(function(l){return l()})}},i6=e.unstable_scheduleCallback,o6=e.unstable_NormalPriority,bt={$$typeof:k,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Pd(){return{controller:new a6,data:new Map,refCount:0}}function ol(r){r.refCount--,r.refCount===0&&i6(o6,function(){r.controller.abort()})}var ll=null,Nd=0,Hi=0,Yi=null;function l6(r,i){if(ll===null){var l=ll=[];Nd=0,Hi=Lh(),Yi={status:"pending",value:void 0,then:function(c){l.push(c)}}}return Nd++,i.then(Ky,Ky),i}function Ky(){if(--Nd===0&&ll!==null){Yi!==null&&(Yi.status="fulfilled");var r=ll;ll=null,Hi=0,Yi=null;for(var i=0;i<r.length;i++)(0,r[i])()}}function u6(r,i){var l=[],c={status:"pending",value:null,reason:null,then:function(m){l.push(m)}};return r.then(function(){c.status="fulfilled",c.value=i;for(var m=0;m<l.length;m++)(0,l[m])(i)},function(m){for(c.status="rejected",c.reason=m,m=0;m<l.length;m++)(0,l[m])(void 0)}),c}var Xy=$.S;$.S=function(r,i){typeof i=="object"&&i!==null&&typeof i.then=="function"&&l6(r,i),Xy!==null&&Xy(r,i)};var Wa=Re(null);function Rd(){var r=Wa.current;return r!==null?r:et.pooledCache}function Zu(r,i){i===null?je(Wa,Wa.current):je(Wa,i.pool)}function Vy(){var r=Rd();return r===null?null:{parent:bt._currentValue,pool:r}}var ul=Error(a(460)),Zy=Error(a(474)),Qu=Error(a(542)),Ld={then:function(){}};function Qy(r){return r=r.status,r==="fulfilled"||r==="rejected"}function Fu(){}function Fy(r,i,l){switch(l=r[l],l===void 0?r.push(i):l!==i&&(i.then(Fu,Fu),i=l),i.status){case"fulfilled":return i.value;case"rejected":throw r=i.reason,Jy(r),r;default:if(typeof i.status=="string")i.then(Fu,Fu);else{if(r=et,r!==null&&100<r.shellSuspendCounter)throw Error(a(482));r=i,r.status="pending",r.then(function(c){if(i.status==="pending"){var m=i;m.status="fulfilled",m.value=c}},function(c){if(i.status==="pending"){var m=i;m.status="rejected",m.reason=c}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw r=i.reason,Jy(r),r}throw cl=i,ul}}var cl=null;function Wy(){if(cl===null)throw Error(a(459));var r=cl;return cl=null,r}function Jy(r){if(r===ul||r===Qu)throw Error(a(483))}var ua=!1;function $d(r){r.updateQueue={baseState:r.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ud(r,i){r=r.updateQueue,i.updateQueue===r&&(i.updateQueue={baseState:r.baseState,firstBaseUpdate:r.firstBaseUpdate,lastBaseUpdate:r.lastBaseUpdate,shared:r.shared,callbacks:null})}function ca(r){return{lane:r,tag:0,payload:null,callback:null,next:null}}function sa(r,i,l){var c=r.updateQueue;if(c===null)return null;if(c=c.shared,(Ge&2)!==0){var m=c.pending;return m===null?i.next=i:(i.next=m.next,m.next=i),c.pending=i,i=Hu(r),Uy(r,null,l),i}return qu(r,c,i,l),Hu(r)}function sl(r,i,l){if(i=i.updateQueue,i!==null&&(i=i.shared,(l&4194048)!==0)){var c=i.lanes;c&=r.pendingLanes,l|=c,i.lanes=l,K0(r,l)}}function Bd(r,i){var l=r.updateQueue,c=r.alternate;if(c!==null&&(c=c.updateQueue,l===c)){var m=null,v=null;if(l=l.firstBaseUpdate,l!==null){do{var O={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};v===null?m=v=O:v=v.next=O,l=l.next}while(l!==null);v===null?m=v=i:v=v.next=i}else m=v=i;l={baseState:c.baseState,firstBaseUpdate:m,lastBaseUpdate:v,shared:c.shared,callbacks:c.callbacks},r.updateQueue=l;return}r=l.lastBaseUpdate,r===null?l.firstBaseUpdate=i:r.next=i,l.lastBaseUpdate=i}var Id=!1;function fl(){if(Id){var r=Yi;if(r!==null)throw r}}function dl(r,i,l,c){Id=!1;var m=r.updateQueue;ua=!1;var v=m.firstBaseUpdate,O=m.lastBaseUpdate,C=m.shared.pending;if(C!==null){m.shared.pending=null;var _=C,B=_.next;_.next=null,O===null?v=B:O.next=B,O=_;var Z=r.alternate;Z!==null&&(Z=Z.updateQueue,C=Z.lastBaseUpdate,C!==O&&(C===null?Z.firstBaseUpdate=B:C.next=B,Z.lastBaseUpdate=_))}if(v!==null){var ee=m.baseState;O=0,Z=B=_=null,C=v;do{var I=C.lane&-536870913,H=I!==C.lane;if(H?(Ne&I)===I:(c&I)===I){I!==0&&I===Hi&&(Id=!0),Z!==null&&(Z=Z.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});e:{var Ee=r,be=C;I=i;var Qe=l;switch(be.tag){case 1:if(Ee=be.payload,typeof Ee=="function"){ee=Ee.call(Qe,ee,I);break e}ee=Ee;break e;case 3:Ee.flags=Ee.flags&-65537|128;case 0:if(Ee=be.payload,I=typeof Ee=="function"?Ee.call(Qe,ee,I):Ee,I==null)break e;ee=p({},ee,I);break e;case 2:ua=!0}}I=C.callback,I!==null&&(r.flags|=64,H&&(r.flags|=8192),H=m.callbacks,H===null?m.callbacks=[I]:H.push(I))}else H={lane:I,tag:C.tag,payload:C.payload,callback:C.callback,next:null},Z===null?(B=Z=H,_=ee):Z=Z.next=H,O|=I;if(C=C.next,C===null){if(C=m.shared.pending,C===null)break;H=C,C=H.next,H.next=null,m.lastBaseUpdate=H,m.shared.pending=null}}while(!0);Z===null&&(_=ee),m.baseState=_,m.firstBaseUpdate=B,m.lastBaseUpdate=Z,v===null&&(m.shared.lanes=0),ya|=O,r.lanes=O,r.memoizedState=ee}}function eb(r,i){if(typeof r!="function")throw Error(a(191,r));r.call(i)}function tb(r,i){var l=r.callbacks;if(l!==null)for(r.callbacks=null,r=0;r<l.length;r++)eb(l[r],i)}var Gi=Re(null),Wu=Re(0);function nb(r,i){r=_r,je(Wu,r),je(Gi,i),_r=r|i.baseLanes}function qd(){je(Wu,_r),je(Gi,Gi.current)}function Hd(){_r=Wu.current,Oe(Gi),Oe(Wu)}var fa=0,Me=null,Ve=null,gt=null,Ju=!1,Ki=!1,Ja=!1,ec=0,hl=0,Xi=null,c6=0;function dt(){throw Error(a(321))}function Yd(r,i){if(i===null)return!1;for(var l=0;l<i.length&&l<r.length;l++)if(!fn(r[l],i[l]))return!1;return!0}function Gd(r,i,l,c,m,v){return fa=v,Me=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,$.H=r===null||r.memoizedState===null?Ub:Bb,Ja=!1,v=l(c,m),Ja=!1,Ki&&(v=ab(i,l,c,m)),rb(r),v}function rb(r){$.H=oc;var i=Ve!==null&&Ve.next!==null;if(fa=0,gt=Ve=Me=null,Ju=!1,hl=0,Xi=null,i)throw Error(a(300));r===null||jt||(r=r.dependencies,r!==null&&Xu(r)&&(jt=!0))}function ab(r,i,l,c){Me=r;var m=0;do{if(Ki&&(Xi=null),hl=0,Ki=!1,25<=m)throw Error(a(301));if(m+=1,gt=Ve=null,r.updateQueue!=null){var v=r.updateQueue;v.lastEffect=null,v.events=null,v.stores=null,v.memoCache!=null&&(v.memoCache.index=0)}$.H=g6,v=i(l,c)}while(Ki);return v}function s6(){var r=$.H,i=r.useState()[0];return i=typeof i.then=="function"?pl(i):i,r=r.useState()[0],(Ve!==null?Ve.memoizedState:null)!==r&&(Me.flags|=1024),i}function Kd(){var r=ec!==0;return ec=0,r}function Xd(r,i,l){i.updateQueue=r.updateQueue,i.flags&=-2053,r.lanes&=~l}function Vd(r){if(Ju){for(r=r.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}Ju=!1}fa=0,gt=Ve=Me=null,Ki=!1,hl=ec=0,Xi=null}function nn(){var r={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gt===null?Me.memoizedState=gt=r:gt=gt.next=r,gt}function vt(){if(Ve===null){var r=Me.alternate;r=r!==null?r.memoizedState:null}else r=Ve.next;var i=gt===null?Me.memoizedState:gt.next;if(i!==null)gt=i,Ve=r;else{if(r===null)throw Me.alternate===null?Error(a(467)):Error(a(310));Ve=r,r={memoizedState:Ve.memoizedState,baseState:Ve.baseState,baseQueue:Ve.baseQueue,queue:Ve.queue,next:null},gt===null?Me.memoizedState=gt=r:gt=gt.next=r}return gt}function Zd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function pl(r){var i=hl;return hl+=1,Xi===null&&(Xi=[]),r=Fy(Xi,r,i),i=Me,(gt===null?i.memoizedState:gt.next)===null&&(i=i.alternate,$.H=i===null||i.memoizedState===null?Ub:Bb),r}function tc(r){if(r!==null&&typeof r=="object"){if(typeof r.then=="function")return pl(r);if(r.$$typeof===k)return Gt(r)}throw Error(a(438,String(r)))}function Qd(r){var i=null,l=Me.updateQueue;if(l!==null&&(i=l.memoCache),i==null){var c=Me.alternate;c!==null&&(c=c.updateQueue,c!==null&&(c=c.memoCache,c!=null&&(i={data:c.data.map(function(m){return m.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),l===null&&(l=Zd(),Me.updateQueue=l),l.memoCache=i,l=i.data[i.index],l===void 0)for(l=i.data[i.index]=Array(r),c=0;c<r;c++)l[c]=le;return i.index++,l}function Or(r,i){return typeof i=="function"?i(r):i}function nc(r){var i=vt();return Fd(i,Ve,r)}function Fd(r,i,l){var c=r.queue;if(c===null)throw Error(a(311));c.lastRenderedReducer=l;var m=r.baseQueue,v=c.pending;if(v!==null){if(m!==null){var O=m.next;m.next=v.next,v.next=O}i.baseQueue=m=v,c.pending=null}if(v=r.baseState,m===null)r.memoizedState=v;else{i=m.next;var C=O=null,_=null,B=i,Z=!1;do{var ee=B.lane&-536870913;if(ee!==B.lane?(Ne&ee)===ee:(fa&ee)===ee){var I=B.revertLane;if(I===0)_!==null&&(_=_.next={lane:0,revertLane:0,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),ee===Hi&&(Z=!0);else if((fa&I)===I){B=B.next,I===Hi&&(Z=!0);continue}else ee={lane:0,revertLane:B.revertLane,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null},_===null?(C=_=ee,O=v):_=_.next=ee,Me.lanes|=I,ya|=I;ee=B.action,Ja&&l(v,ee),v=B.hasEagerState?B.eagerState:l(v,ee)}else I={lane:ee,revertLane:B.revertLane,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null},_===null?(C=_=I,O=v):_=_.next=I,Me.lanes|=ee,ya|=ee;B=B.next}while(B!==null&&B!==i);if(_===null?O=v:_.next=C,!fn(v,r.memoizedState)&&(jt=!0,Z&&(l=Yi,l!==null)))throw l;r.memoizedState=v,r.baseState=O,r.baseQueue=_,c.lastRenderedState=v}return m===null&&(c.lanes=0),[r.memoizedState,c.dispatch]}function Wd(r){var i=vt(),l=i.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=r;var c=l.dispatch,m=l.pending,v=i.memoizedState;if(m!==null){l.pending=null;var O=m=m.next;do v=r(v,O.action),O=O.next;while(O!==m);fn(v,i.memoizedState)||(jt=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),l.lastRenderedState=v}return[v,c]}function ib(r,i,l){var c=Me,m=vt(),v=Ie;if(v){if(l===void 0)throw Error(a(407));l=l()}else l=i();var O=!fn((Ve||m).memoizedState,l);O&&(m.memoizedState=l,jt=!0),m=m.queue;var C=ub.bind(null,c,m,r);if(ml(2048,8,C,[r]),m.getSnapshot!==i||O||gt!==null&&gt.memoizedState.tag&1){if(c.flags|=2048,Vi(9,rc(),lb.bind(null,c,m,l,i),null),et===null)throw Error(a(349));v||(fa&124)!==0||ob(c,i,l)}return l}function ob(r,i,l){r.flags|=16384,r={getSnapshot:i,value:l},i=Me.updateQueue,i===null?(i=Zd(),Me.updateQueue=i,i.stores=[r]):(l=i.stores,l===null?i.stores=[r]:l.push(r))}function lb(r,i,l,c){i.value=l,i.getSnapshot=c,cb(i)&&sb(r)}function ub(r,i,l){return l(function(){cb(i)&&sb(r)})}function cb(r){var i=r.getSnapshot;r=r.value;try{var l=i();return!fn(r,l)}catch{return!0}}function sb(r){var i=Ui(r,2);i!==null&&vn(i,r,2)}function Jd(r){var i=nn();if(typeof r=="function"){var l=r;if(r=l(),Ja){Pt(!0);try{l()}finally{Pt(!1)}}}return i.memoizedState=i.baseState=r,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Or,lastRenderedState:r},i}function fb(r,i,l,c){return r.baseState=l,Fd(r,Ve,typeof c=="function"?c:Or)}function f6(r,i,l,c,m){if(ic(r))throw Error(a(485));if(r=i.action,r!==null){var v={payload:m,action:r,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(O){v.listeners.push(O)}};$.T!==null?l(!0):v.isTransition=!1,c(v),l=i.pending,l===null?(v.next=i.pending=v,db(i,v)):(v.next=l.next,i.pending=l.next=v)}}function db(r,i){var l=i.action,c=i.payload,m=r.state;if(i.isTransition){var v=$.T,O={};$.T=O;try{var C=l(m,c),_=$.S;_!==null&&_(O,C),hb(r,i,C)}catch(B){eh(r,i,B)}finally{$.T=v}}else try{v=l(m,c),hb(r,i,v)}catch(B){eh(r,i,B)}}function hb(r,i,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(c){pb(r,i,c)},function(c){return eh(r,i,c)}):pb(r,i,l)}function pb(r,i,l){i.status="fulfilled",i.value=l,mb(i),r.state=l,i=r.pending,i!==null&&(l=i.next,l===i?r.pending=null:(l=l.next,i.next=l,db(r,l)))}function eh(r,i,l){var c=r.pending;if(r.pending=null,c!==null){c=c.next;do i.status="rejected",i.reason=l,mb(i),i=i.next;while(i!==c)}r.action=null}function mb(r){r=r.listeners;for(var i=0;i<r.length;i++)(0,r[i])()}function gb(r,i){return i}function vb(r,i){if(Ie){var l=et.formState;if(l!==null){e:{var c=Me;if(Ie){if(ct){t:{for(var m=ct,v=ar;m.nodeType!==8;){if(!v){m=null;break t}if(m=Zn(m.nextSibling),m===null){m=null;break t}}v=m.data,m=v==="F!"||v==="F"?m:null}if(m){ct=Zn(m.nextSibling),c=m.data==="F!";break e}}Za(c)}c=!1}c&&(i=l[0])}}return l=nn(),l.memoizedState=l.baseState=i,c={pending:null,lanes:0,dispatch:null,lastRenderedReducer:gb,lastRenderedState:i},l.queue=c,l=Rb.bind(null,Me,c),c.dispatch=l,c=Jd(!1),v=ih.bind(null,Me,!1,c.queue),c=nn(),m={state:i,dispatch:null,action:r,pending:null},c.queue=m,l=f6.bind(null,Me,m,v,l),m.dispatch=l,c.memoizedState=r,[i,l,!1]}function yb(r){var i=vt();return bb(i,Ve,r)}function bb(r,i,l){if(i=Fd(r,i,gb)[0],r=nc(Or)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var c=pl(i)}catch(O){throw O===ul?Qu:O}else c=i;i=vt();var m=i.queue,v=m.dispatch;return l!==i.memoizedState&&(Me.flags|=2048,Vi(9,rc(),d6.bind(null,m,l),null)),[c,v,r]}function d6(r,i){r.action=i}function xb(r){var i=vt(),l=Ve;if(l!==null)return bb(i,l,r);vt(),i=i.memoizedState,l=vt();var c=l.queue.dispatch;return l.memoizedState=r,[i,c,!1]}function Vi(r,i,l,c){return r={tag:r,create:l,deps:c,inst:i,next:null},i=Me.updateQueue,i===null&&(i=Zd(),Me.updateQueue=i),l=i.lastEffect,l===null?i.lastEffect=r.next=r:(c=l.next,l.next=r,r.next=c,i.lastEffect=r),r}function rc(){return{destroy:void 0,resource:void 0}}function wb(){return vt().memoizedState}function ac(r,i,l,c){var m=nn();c=c===void 0?null:c,Me.flags|=r,m.memoizedState=Vi(1|i,rc(),l,c)}function ml(r,i,l,c){var m=vt();c=c===void 0?null:c;var v=m.memoizedState.inst;Ve!==null&&c!==null&&Yd(c,Ve.memoizedState.deps)?m.memoizedState=Vi(i,v,l,c):(Me.flags|=r,m.memoizedState=Vi(1|i,v,l,c))}function Sb(r,i){ac(8390656,8,r,i)}function Eb(r,i){ml(2048,8,r,i)}function Ab(r,i){return ml(4,2,r,i)}function Ob(r,i){return ml(4,4,r,i)}function Tb(r,i){if(typeof i=="function"){r=r();var l=i(r);return function(){typeof l=="function"?l():i(null)}}if(i!=null)return r=r(),i.current=r,function(){i.current=null}}function jb(r,i,l){l=l!=null?l.concat([r]):null,ml(4,4,Tb.bind(null,i,r),l)}function th(){}function Cb(r,i){var l=vt();i=i===void 0?null:i;var c=l.memoizedState;return i!==null&&Yd(i,c[1])?c[0]:(l.memoizedState=[r,i],r)}function Mb(r,i){var l=vt();i=i===void 0?null:i;var c=l.memoizedState;if(i!==null&&Yd(i,c[1]))return c[0];if(c=r(),Ja){Pt(!0);try{r()}finally{Pt(!1)}}return l.memoizedState=[c,i],c}function nh(r,i,l){return l===void 0||(fa&1073741824)!==0?r.memoizedState=i:(r.memoizedState=l,r=Dx(),Me.lanes|=r,ya|=r,l)}function kb(r,i,l,c){return fn(l,i)?l:Gi.current!==null?(r=nh(r,l,c),fn(r,i)||(jt=!0),r):(fa&42)===0?(jt=!0,r.memoizedState=l):(r=Dx(),Me.lanes|=r,ya|=r,i)}function _b(r,i,l,c,m){var v=X.p;X.p=v!==0&&8>v?v:8;var O=$.T,C={};$.T=C,ih(r,!1,i,l);try{var _=m(),B=$.S;if(B!==null&&B(C,_),_!==null&&typeof _=="object"&&typeof _.then=="function"){var Z=u6(_,c);gl(r,i,Z,gn(r))}else gl(r,i,c,gn(r))}catch(ee){gl(r,i,{then:function(){},status:"rejected",reason:ee},gn())}finally{X.p=v,$.T=O}}function h6(){}function rh(r,i,l,c){if(r.tag!==5)throw Error(a(476));var m=Db(r).queue;_b(r,m,i,oe,l===null?h6:function(){return zb(r),l(c)})}function Db(r){var i=r.memoizedState;if(i!==null)return i;i={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Or,lastRenderedState:oe},next:null};var l={};return i.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Or,lastRenderedState:l},next:null},r.memoizedState=i,r=r.alternate,r!==null&&(r.memoizedState=i),i}function zb(r){var i=Db(r).next.queue;gl(r,i,{},gn())}function ah(){return Gt(Pl)}function Pb(){return vt().memoizedState}function Nb(){return vt().memoizedState}function p6(r){for(var i=r.return;i!==null;){switch(i.tag){case 24:case 3:var l=gn();r=ca(l);var c=sa(i,r,l);c!==null&&(vn(c,i,l),sl(c,i,l)),i={cache:Pd()},r.payload=i;return}i=i.return}}function m6(r,i,l){var c=gn();l={lane:c,revertLane:0,action:l,hasEagerState:!1,eagerState:null,next:null},ic(r)?Lb(i,l):(l=Ad(r,i,l,c),l!==null&&(vn(l,r,c),$b(l,i,c)))}function Rb(r,i,l){var c=gn();gl(r,i,l,c)}function gl(r,i,l,c){var m={lane:c,revertLane:0,action:l,hasEagerState:!1,eagerState:null,next:null};if(ic(r))Lb(i,m);else{var v=r.alternate;if(r.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var O=i.lastRenderedState,C=v(O,l);if(m.hasEagerState=!0,m.eagerState=C,fn(C,O))return qu(r,i,m,0),et===null&&Iu(),!1}catch{}finally{}if(l=Ad(r,i,m,c),l!==null)return vn(l,r,c),$b(l,i,c),!0}return!1}function ih(r,i,l,c){if(c={lane:2,revertLane:Lh(),action:c,hasEagerState:!1,eagerState:null,next:null},ic(r)){if(i)throw Error(a(479))}else i=Ad(r,l,c,2),i!==null&&vn(i,r,2)}function ic(r){var i=r.alternate;return r===Me||i!==null&&i===Me}function Lb(r,i){Ki=Ju=!0;var l=r.pending;l===null?i.next=i:(i.next=l.next,l.next=i),r.pending=i}function $b(r,i,l){if((l&4194048)!==0){var c=i.lanes;c&=r.pendingLanes,l|=c,i.lanes=l,K0(r,l)}}var oc={readContext:Gt,use:tc,useCallback:dt,useContext:dt,useEffect:dt,useImperativeHandle:dt,useLayoutEffect:dt,useInsertionEffect:dt,useMemo:dt,useReducer:dt,useRef:dt,useState:dt,useDebugValue:dt,useDeferredValue:dt,useTransition:dt,useSyncExternalStore:dt,useId:dt,useHostTransitionStatus:dt,useFormState:dt,useActionState:dt,useOptimistic:dt,useMemoCache:dt,useCacheRefresh:dt},Ub={readContext:Gt,use:tc,useCallback:function(r,i){return nn().memoizedState=[r,i===void 0?null:i],r},useContext:Gt,useEffect:Sb,useImperativeHandle:function(r,i,l){l=l!=null?l.concat([r]):null,ac(4194308,4,Tb.bind(null,i,r),l)},useLayoutEffect:function(r,i){return ac(4194308,4,r,i)},useInsertionEffect:function(r,i){ac(4,2,r,i)},useMemo:function(r,i){var l=nn();i=i===void 0?null:i;var c=r();if(Ja){Pt(!0);try{r()}finally{Pt(!1)}}return l.memoizedState=[c,i],c},useReducer:function(r,i,l){var c=nn();if(l!==void 0){var m=l(i);if(Ja){Pt(!0);try{l(i)}finally{Pt(!1)}}}else m=i;return c.memoizedState=c.baseState=m,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:r,lastRenderedState:m},c.queue=r,r=r.dispatch=m6.bind(null,Me,r),[c.memoizedState,r]},useRef:function(r){var i=nn();return r={current:r},i.memoizedState=r},useState:function(r){r=Jd(r);var i=r.queue,l=Rb.bind(null,Me,i);return i.dispatch=l,[r.memoizedState,l]},useDebugValue:th,useDeferredValue:function(r,i){var l=nn();return nh(l,r,i)},useTransition:function(){var r=Jd(!1);return r=_b.bind(null,Me,r.queue,!0,!1),nn().memoizedState=r,[!1,r]},useSyncExternalStore:function(r,i,l){var c=Me,m=nn();if(Ie){if(l===void 0)throw Error(a(407));l=l()}else{if(l=i(),et===null)throw Error(a(349));(Ne&124)!==0||ob(c,i,l)}m.memoizedState=l;var v={value:l,getSnapshot:i};return m.queue=v,Sb(ub.bind(null,c,v,r),[r]),c.flags|=2048,Vi(9,rc(),lb.bind(null,c,v,l,i),null),l},useId:function(){var r=nn(),i=et.identifierPrefix;if(Ie){var l=Sr,c=wr;l=(c&~(1<<32-mt(c)-1)).toString(32)+l,i="«"+i+"R"+l,l=ec++,0<l&&(i+="H"+l.toString(32)),i+="»"}else l=c6++,i="«"+i+"r"+l.toString(32)+"»";return r.memoizedState=i},useHostTransitionStatus:ah,useFormState:vb,useActionState:vb,useOptimistic:function(r){var i=nn();i.memoizedState=i.baseState=r;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=l,i=ih.bind(null,Me,!0,l),l.dispatch=i,[r,i]},useMemoCache:Qd,useCacheRefresh:function(){return nn().memoizedState=p6.bind(null,Me)}},Bb={readContext:Gt,use:tc,useCallback:Cb,useContext:Gt,useEffect:Eb,useImperativeHandle:jb,useInsertionEffect:Ab,useLayoutEffect:Ob,useMemo:Mb,useReducer:nc,useRef:wb,useState:function(){return nc(Or)},useDebugValue:th,useDeferredValue:function(r,i){var l=vt();return kb(l,Ve.memoizedState,r,i)},useTransition:function(){var r=nc(Or)[0],i=vt().memoizedState;return[typeof r=="boolean"?r:pl(r),i]},useSyncExternalStore:ib,useId:Pb,useHostTransitionStatus:ah,useFormState:yb,useActionState:yb,useOptimistic:function(r,i){var l=vt();return fb(l,Ve,r,i)},useMemoCache:Qd,useCacheRefresh:Nb},g6={readContext:Gt,use:tc,useCallback:Cb,useContext:Gt,useEffect:Eb,useImperativeHandle:jb,useInsertionEffect:Ab,useLayoutEffect:Ob,useMemo:Mb,useReducer:Wd,useRef:wb,useState:function(){return Wd(Or)},useDebugValue:th,useDeferredValue:function(r,i){var l=vt();return Ve===null?nh(l,r,i):kb(l,Ve.memoizedState,r,i)},useTransition:function(){var r=Wd(Or)[0],i=vt().memoizedState;return[typeof r=="boolean"?r:pl(r),i]},useSyncExternalStore:ib,useId:Pb,useHostTransitionStatus:ah,useFormState:xb,useActionState:xb,useOptimistic:function(r,i){var l=vt();return Ve!==null?fb(l,Ve,r,i):(l.baseState=r,[r,l.queue.dispatch])},useMemoCache:Qd,useCacheRefresh:Nb},Zi=null,vl=0;function lc(r){var i=vl;return vl+=1,Zi===null&&(Zi=[]),Fy(Zi,r,i)}function yl(r,i){i=i.props.ref,r.ref=i!==void 0?i:null}function uc(r,i){throw i.$$typeof===g?Error(a(525)):(r=Object.prototype.toString.call(i),Error(a(31,r==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":r)))}function Ib(r){var i=r._init;return i(r._payload)}function qb(r){function i(R,z){if(r){var U=R.deletions;U===null?(R.deletions=[z],R.flags|=16):U.push(z)}}function l(R,z){if(!r)return null;for(;z!==null;)i(R,z),z=z.sibling;return null}function c(R){for(var z=new Map;R!==null;)R.key!==null?z.set(R.key,R):z.set(R.index,R),R=R.sibling;return z}function m(R,z){return R=xr(R,z),R.index=0,R.sibling=null,R}function v(R,z,U){return R.index=U,r?(U=R.alternate,U!==null?(U=U.index,U<z?(R.flags|=67108866,z):U):(R.flags|=67108866,z)):(R.flags|=1048576,z)}function O(R){return r&&R.alternate===null&&(R.flags|=67108866),R}function C(R,z,U,F){return z===null||z.tag!==6?(z=Td(U,R.mode,F),z.return=R,z):(z=m(z,U),z.return=R,z)}function _(R,z,U,F){var se=U.type;return se===E?Z(R,z,U.props.children,F,U.key):z!==null&&(z.elementType===se||typeof se=="object"&&se!==null&&se.$$typeof===Q&&Ib(se)===z.type)?(z=m(z,U.props),yl(z,U),z.return=R,z):(z=Yu(U.type,U.key,U.props,null,R.mode,F),yl(z,U),z.return=R,z)}function B(R,z,U,F){return z===null||z.tag!==4||z.stateNode.containerInfo!==U.containerInfo||z.stateNode.implementation!==U.implementation?(z=jd(U,R.mode,F),z.return=R,z):(z=m(z,U.children||[]),z.return=R,z)}function Z(R,z,U,F,se){return z===null||z.tag!==7?(z=Ga(U,R.mode,F,se),z.return=R,z):(z=m(z,U),z.return=R,z)}function ee(R,z,U){if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return z=Td(""+z,R.mode,U),z.return=R,z;if(typeof z=="object"&&z!==null){switch(z.$$typeof){case y:return U=Yu(z.type,z.key,z.props,null,R.mode,U),yl(U,z),U.return=R,U;case b:return z=jd(z,R.mode,U),z.return=R,z;case Q:var F=z._init;return z=F(z._payload),ee(R,z,U)}if(ye(z)||ae(z))return z=Ga(z,R.mode,U,null),z.return=R,z;if(typeof z.then=="function")return ee(R,lc(z),U);if(z.$$typeof===k)return ee(R,Vu(R,z),U);uc(R,z)}return null}function I(R,z,U,F){var se=z!==null?z.key:null;if(typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint")return se!==null?null:C(R,z,""+U,F);if(typeof U=="object"&&U!==null){switch(U.$$typeof){case y:return U.key===se?_(R,z,U,F):null;case b:return U.key===se?B(R,z,U,F):null;case Q:return se=U._init,U=se(U._payload),I(R,z,U,F)}if(ye(U)||ae(U))return se!==null?null:Z(R,z,U,F,null);if(typeof U.then=="function")return I(R,z,lc(U),F);if(U.$$typeof===k)return I(R,z,Vu(R,U),F);uc(R,U)}return null}function H(R,z,U,F,se){if(typeof F=="string"&&F!==""||typeof F=="number"||typeof F=="bigint")return R=R.get(U)||null,C(z,R,""+F,se);if(typeof F=="object"&&F!==null){switch(F.$$typeof){case y:return R=R.get(F.key===null?U:F.key)||null,_(z,R,F,se);case b:return R=R.get(F.key===null?U:F.key)||null,B(z,R,F,se);case Q:var ke=F._init;return F=ke(F._payload),H(R,z,U,F,se)}if(ye(F)||ae(F))return R=R.get(U)||null,Z(z,R,F,se,null);if(typeof F.then=="function")return H(R,z,U,lc(F),se);if(F.$$typeof===k)return H(R,z,U,Vu(z,F),se);uc(z,F)}return null}function Ee(R,z,U,F){for(var se=null,ke=null,pe=z,xe=z=0,Mt=null;pe!==null&&xe<U.length;xe++){pe.index>xe?(Mt=pe,pe=null):Mt=pe.sibling;var $e=I(R,pe,U[xe],F);if($e===null){pe===null&&(pe=Mt);break}r&&pe&&$e.alternate===null&&i(R,pe),z=v($e,z,xe),ke===null?se=$e:ke.sibling=$e,ke=$e,pe=Mt}if(xe===U.length)return l(R,pe),Ie&&Xa(R,xe),se;if(pe===null){for(;xe<U.length;xe++)pe=ee(R,U[xe],F),pe!==null&&(z=v(pe,z,xe),ke===null?se=pe:ke.sibling=pe,ke=pe);return Ie&&Xa(R,xe),se}for(pe=c(pe);xe<U.length;xe++)Mt=H(pe,R,xe,U[xe],F),Mt!==null&&(r&&Mt.alternate!==null&&pe.delete(Mt.key===null?xe:Mt.key),z=v(Mt,z,xe),ke===null?se=Mt:ke.sibling=Mt,ke=Mt);return r&&pe.forEach(function(ja){return i(R,ja)}),Ie&&Xa(R,xe),se}function be(R,z,U,F){if(U==null)throw Error(a(151));for(var se=null,ke=null,pe=z,xe=z=0,Mt=null,$e=U.next();pe!==null&&!$e.done;xe++,$e=U.next()){pe.index>xe?(Mt=pe,pe=null):Mt=pe.sibling;var ja=I(R,pe,$e.value,F);if(ja===null){pe===null&&(pe=Mt);break}r&&pe&&ja.alternate===null&&i(R,pe),z=v(ja,z,xe),ke===null?se=ja:ke.sibling=ja,ke=ja,pe=Mt}if($e.done)return l(R,pe),Ie&&Xa(R,xe),se;if(pe===null){for(;!$e.done;xe++,$e=U.next())$e=ee(R,$e.value,F),$e!==null&&(z=v($e,z,xe),ke===null?se=$e:ke.sibling=$e,ke=$e);return Ie&&Xa(R,xe),se}for(pe=c(pe);!$e.done;xe++,$e=U.next())$e=H(pe,R,xe,$e.value,F),$e!==null&&(r&&$e.alternate!==null&&pe.delete($e.key===null?xe:$e.key),z=v($e,z,xe),ke===null?se=$e:ke.sibling=$e,ke=$e);return r&&pe.forEach(function(vk){return i(R,vk)}),Ie&&Xa(R,xe),se}function Qe(R,z,U,F){if(typeof U=="object"&&U!==null&&U.type===E&&U.key===null&&(U=U.props.children),typeof U=="object"&&U!==null){switch(U.$$typeof){case y:e:{for(var se=U.key;z!==null;){if(z.key===se){if(se=U.type,se===E){if(z.tag===7){l(R,z.sibling),F=m(z,U.props.children),F.return=R,R=F;break e}}else if(z.elementType===se||typeof se=="object"&&se!==null&&se.$$typeof===Q&&Ib(se)===z.type){l(R,z.sibling),F=m(z,U.props),yl(F,U),F.return=R,R=F;break e}l(R,z);break}else i(R,z);z=z.sibling}U.type===E?(F=Ga(U.props.children,R.mode,F,U.key),F.return=R,R=F):(F=Yu(U.type,U.key,U.props,null,R.mode,F),yl(F,U),F.return=R,R=F)}return O(R);case b:e:{for(se=U.key;z!==null;){if(z.key===se)if(z.tag===4&&z.stateNode.containerInfo===U.containerInfo&&z.stateNode.implementation===U.implementation){l(R,z.sibling),F=m(z,U.children||[]),F.return=R,R=F;break e}else{l(R,z);break}else i(R,z);z=z.sibling}F=jd(U,R.mode,F),F.return=R,R=F}return O(R);case Q:return se=U._init,U=se(U._payload),Qe(R,z,U,F)}if(ye(U))return Ee(R,z,U,F);if(ae(U)){if(se=ae(U),typeof se!="function")throw Error(a(150));return U=se.call(U),be(R,z,U,F)}if(typeof U.then=="function")return Qe(R,z,lc(U),F);if(U.$$typeof===k)return Qe(R,z,Vu(R,U),F);uc(R,U)}return typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint"?(U=""+U,z!==null&&z.tag===6?(l(R,z.sibling),F=m(z,U),F.return=R,R=F):(l(R,z),F=Td(U,R.mode,F),F.return=R,R=F),O(R)):l(R,z)}return function(R,z,U,F){try{vl=0;var se=Qe(R,z,U,F);return Zi=null,se}catch(pe){if(pe===ul||pe===Qu)throw pe;var ke=dn(29,pe,null,R.mode);return ke.lanes=F,ke.return=R,ke}finally{}}}var Qi=qb(!0),Hb=qb(!1),zn=Re(null),ir=null;function da(r){var i=r.alternate;je(xt,xt.current&1),je(zn,r),ir===null&&(i===null||Gi.current!==null||i.memoizedState!==null)&&(ir=r)}function Yb(r){if(r.tag===22){if(je(xt,xt.current),je(zn,r),ir===null){var i=r.alternate;i!==null&&i.memoizedState!==null&&(ir=r)}}else ha()}function ha(){je(xt,xt.current),je(zn,zn.current)}function Tr(r){Oe(zn),ir===r&&(ir=null),Oe(xt)}var xt=Re(0);function cc(r){for(var i=r;i!==null;){if(i.tag===13){var l=i.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||Zh(l)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break;for(;i.sibling===null;){if(i.return===null||i.return===r)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function oh(r,i,l,c){i=r.memoizedState,l=l(c,i),l=l==null?i:p({},i,l),r.memoizedState=l,r.lanes===0&&(r.updateQueue.baseState=l)}var lh={enqueueSetState:function(r,i,l){r=r._reactInternals;var c=gn(),m=ca(c);m.payload=i,l!=null&&(m.callback=l),i=sa(r,m,c),i!==null&&(vn(i,r,c),sl(i,r,c))},enqueueReplaceState:function(r,i,l){r=r._reactInternals;var c=gn(),m=ca(c);m.tag=1,m.payload=i,l!=null&&(m.callback=l),i=sa(r,m,c),i!==null&&(vn(i,r,c),sl(i,r,c))},enqueueForceUpdate:function(r,i){r=r._reactInternals;var l=gn(),c=ca(l);c.tag=2,i!=null&&(c.callback=i),i=sa(r,c,l),i!==null&&(vn(i,r,l),sl(i,r,l))}};function Gb(r,i,l,c,m,v,O){return r=r.stateNode,typeof r.shouldComponentUpdate=="function"?r.shouldComponentUpdate(c,v,O):i.prototype&&i.prototype.isPureReactComponent?!el(l,c)||!el(m,v):!0}function Kb(r,i,l,c){r=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(l,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(l,c),i.state!==r&&lh.enqueueReplaceState(i,i.state,null)}function ei(r,i){var l=i;if("ref"in i){l={};for(var c in i)c!=="ref"&&(l[c]=i[c])}if(r=r.defaultProps){l===i&&(l=p({},l));for(var m in r)l[m]===void 0&&(l[m]=r[m])}return l}var sc=typeof reportError=="function"?reportError:function(r){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof r=="object"&&r!==null&&typeof r.message=="string"?String(r.message):String(r),error:r});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",r);return}};function Xb(r){sc(r)}function Vb(r){}function Zb(r){sc(r)}function fc(r,i){try{var l=r.onUncaughtError;l(i.value,{componentStack:i.stack})}catch(c){setTimeout(function(){throw c})}}function Qb(r,i,l){try{var c=r.onCaughtError;c(l.value,{componentStack:l.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(m){setTimeout(function(){throw m})}}function uh(r,i,l){return l=ca(l),l.tag=3,l.payload={element:null},l.callback=function(){fc(r,i)},l}function Fb(r){return r=ca(r),r.tag=3,r}function Wb(r,i,l,c){var m=l.type.getDerivedStateFromError;if(typeof m=="function"){var v=c.value;r.payload=function(){return m(v)},r.callback=function(){Qb(i,l,c)}}var O=l.stateNode;O!==null&&typeof O.componentDidCatch=="function"&&(r.callback=function(){Qb(i,l,c),typeof m!="function"&&(ba===null?ba=new Set([this]):ba.add(this));var C=c.stack;this.componentDidCatch(c.value,{componentStack:C!==null?C:""})})}function v6(r,i,l,c,m){if(l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){if(i=l.alternate,i!==null&&il(i,l,m,!0),l=zn.current,l!==null){switch(l.tag){case 13:return ir===null?Dh():l.alternate===null&&st===0&&(st=3),l.flags&=-257,l.flags|=65536,l.lanes=m,c===Ld?l.flags|=16384:(i=l.updateQueue,i===null?l.updateQueue=new Set([c]):i.add(c),Ph(r,c,m)),!1;case 22:return l.flags|=65536,c===Ld?l.flags|=16384:(i=l.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([c])},l.updateQueue=i):(l=i.retryQueue,l===null?i.retryQueue=new Set([c]):l.add(c)),Ph(r,c,m)),!1}throw Error(a(435,l.tag))}return Ph(r,c,m),Dh(),!1}if(Ie)return i=zn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=m,c!==kd&&(r=Error(a(422),{cause:c}),al(Mn(r,l)))):(c!==kd&&(i=Error(a(423),{cause:c}),al(Mn(i,l))),r=r.current.alternate,r.flags|=65536,m&=-m,r.lanes|=m,c=Mn(c,l),m=uh(r.stateNode,c,m),Bd(r,m),st!==4&&(st=2)),!1;var v=Error(a(520),{cause:c});if(v=Mn(v,l),Ol===null?Ol=[v]:Ol.push(v),st!==4&&(st=2),i===null)return!0;c=Mn(c,l),l=i;do{switch(l.tag){case 3:return l.flags|=65536,r=m&-m,l.lanes|=r,r=uh(l.stateNode,c,r),Bd(l,r),!1;case 1:if(i=l.type,v=l.stateNode,(l.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(ba===null||!ba.has(v))))return l.flags|=65536,m&=-m,l.lanes|=m,m=Fb(m),Wb(m,r,l,c),Bd(l,m),!1}l=l.return}while(l!==null);return!1}var Jb=Error(a(461)),jt=!1;function Rt(r,i,l,c){i.child=r===null?Hb(i,null,l,c):Qi(i,r.child,l,c)}function ex(r,i,l,c,m){l=l.render;var v=i.ref;if("ref"in c){var O={};for(var C in c)C!=="ref"&&(O[C]=c[C])}else O=c;return Fa(i),c=Gd(r,i,l,O,v,m),C=Kd(),r!==null&&!jt?(Xd(r,i,m),jr(r,i,m)):(Ie&&C&&Cd(i),i.flags|=1,Rt(r,i,c,m),i.child)}function tx(r,i,l,c,m){if(r===null){var v=l.type;return typeof v=="function"&&!Od(v)&&v.defaultProps===void 0&&l.compare===null?(i.tag=15,i.type=v,nx(r,i,v,c,m)):(r=Yu(l.type,null,c,i,i.mode,m),r.ref=i.ref,r.return=i,i.child=r)}if(v=r.child,!gh(r,m)){var O=v.memoizedProps;if(l=l.compare,l=l!==null?l:el,l(O,c)&&r.ref===i.ref)return jr(r,i,m)}return i.flags|=1,r=xr(v,c),r.ref=i.ref,r.return=i,i.child=r}function nx(r,i,l,c,m){if(r!==null){var v=r.memoizedProps;if(el(v,c)&&r.ref===i.ref)if(jt=!1,i.pendingProps=c=v,gh(r,m))(r.flags&131072)!==0&&(jt=!0);else return i.lanes=r.lanes,jr(r,i,m)}return ch(r,i,l,c,m)}function rx(r,i,l){var c=i.pendingProps,m=c.children,v=r!==null?r.memoizedState:null;if(c.mode==="hidden"){if((i.flags&128)!==0){if(c=v!==null?v.baseLanes|l:l,r!==null){for(m=i.child=r.child,v=0;m!==null;)v=v|m.lanes|m.childLanes,m=m.sibling;i.childLanes=v&~c}else i.childLanes=0,i.child=null;return ax(r,i,c,l)}if((l&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},r!==null&&Zu(i,v!==null?v.cachePool:null),v!==null?nb(i,v):qd(),Yb(i);else return i.lanes=i.childLanes=536870912,ax(r,i,v!==null?v.baseLanes|l:l,l)}else v!==null?(Zu(i,v.cachePool),nb(i,v),ha(),i.memoizedState=null):(r!==null&&Zu(i,null),qd(),ha());return Rt(r,i,m,l),i.child}function ax(r,i,l,c){var m=Rd();return m=m===null?null:{parent:bt._currentValue,pool:m},i.memoizedState={baseLanes:l,cachePool:m},r!==null&&Zu(i,null),qd(),Yb(i),r!==null&&il(r,i,c,!0),null}function dc(r,i){var l=i.ref;if(l===null)r!==null&&r.ref!==null&&(i.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(a(284));(r===null||r.ref!==l)&&(i.flags|=4194816)}}function ch(r,i,l,c,m){return Fa(i),l=Gd(r,i,l,c,void 0,m),c=Kd(),r!==null&&!jt?(Xd(r,i,m),jr(r,i,m)):(Ie&&c&&Cd(i),i.flags|=1,Rt(r,i,l,m),i.child)}function ix(r,i,l,c,m,v){return Fa(i),i.updateQueue=null,l=ab(i,c,l,m),rb(r),c=Kd(),r!==null&&!jt?(Xd(r,i,v),jr(r,i,v)):(Ie&&c&&Cd(i),i.flags|=1,Rt(r,i,l,v),i.child)}function ox(r,i,l,c,m){if(Fa(i),i.stateNode===null){var v=Bi,O=l.contextType;typeof O=="object"&&O!==null&&(v=Gt(O)),v=new l(c,v),i.memoizedState=v.state!==null&&v.state!==void 0?v.state:null,v.updater=lh,i.stateNode=v,v._reactInternals=i,v=i.stateNode,v.props=c,v.state=i.memoizedState,v.refs={},$d(i),O=l.contextType,v.context=typeof O=="object"&&O!==null?Gt(O):Bi,v.state=i.memoizedState,O=l.getDerivedStateFromProps,typeof O=="function"&&(oh(i,l,O,c),v.state=i.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof v.getSnapshotBeforeUpdate=="function"||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(O=v.state,typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount(),O!==v.state&&lh.enqueueReplaceState(v,v.state,null),dl(i,c,v,m),fl(),v.state=i.memoizedState),typeof v.componentDidMount=="function"&&(i.flags|=4194308),c=!0}else if(r===null){v=i.stateNode;var C=i.memoizedProps,_=ei(l,C);v.props=_;var B=v.context,Z=l.contextType;O=Bi,typeof Z=="object"&&Z!==null&&(O=Gt(Z));var ee=l.getDerivedStateFromProps;Z=typeof ee=="function"||typeof v.getSnapshotBeforeUpdate=="function",C=i.pendingProps!==C,Z||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(C||B!==O)&&Kb(i,v,c,O),ua=!1;var I=i.memoizedState;v.state=I,dl(i,c,v,m),fl(),B=i.memoizedState,C||I!==B||ua?(typeof ee=="function"&&(oh(i,l,ee,c),B=i.memoizedState),(_=ua||Gb(i,l,_,c,I,B,O))?(Z||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount()),typeof v.componentDidMount=="function"&&(i.flags|=4194308)):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=B),v.props=c,v.state=B,v.context=O,c=_):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{v=i.stateNode,Ud(r,i),O=i.memoizedProps,Z=ei(l,O),v.props=Z,ee=i.pendingProps,I=v.context,B=l.contextType,_=Bi,typeof B=="object"&&B!==null&&(_=Gt(B)),C=l.getDerivedStateFromProps,(B=typeof C=="function"||typeof v.getSnapshotBeforeUpdate=="function")||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(O!==ee||I!==_)&&Kb(i,v,c,_),ua=!1,I=i.memoizedState,v.state=I,dl(i,c,v,m),fl();var H=i.memoizedState;O!==ee||I!==H||ua||r!==null&&r.dependencies!==null&&Xu(r.dependencies)?(typeof C=="function"&&(oh(i,l,C,c),H=i.memoizedState),(Z=ua||Gb(i,l,Z,c,I,H,_)||r!==null&&r.dependencies!==null&&Xu(r.dependencies))?(B||typeof v.UNSAFE_componentWillUpdate!="function"&&typeof v.componentWillUpdate!="function"||(typeof v.componentWillUpdate=="function"&&v.componentWillUpdate(c,H,_),typeof v.UNSAFE_componentWillUpdate=="function"&&v.UNSAFE_componentWillUpdate(c,H,_)),typeof v.componentDidUpdate=="function"&&(i.flags|=4),typeof v.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof v.componentDidUpdate!="function"||O===r.memoizedProps&&I===r.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||O===r.memoizedProps&&I===r.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=H),v.props=c,v.state=H,v.context=_,c=Z):(typeof v.componentDidUpdate!="function"||O===r.memoizedProps&&I===r.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||O===r.memoizedProps&&I===r.memoizedState||(i.flags|=1024),c=!1)}return v=c,dc(r,i),c=(i.flags&128)!==0,v||c?(v=i.stateNode,l=c&&typeof l.getDerivedStateFromError!="function"?null:v.render(),i.flags|=1,r!==null&&c?(i.child=Qi(i,r.child,null,m),i.child=Qi(i,null,l,m)):Rt(r,i,l,m),i.memoizedState=v.state,r=i.child):r=jr(r,i,m),r}function lx(r,i,l,c){return rl(),i.flags|=256,Rt(r,i,l,c),i.child}var sh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function fh(r){return{baseLanes:r,cachePool:Vy()}}function dh(r,i,l){return r=r!==null?r.childLanes&~l:0,i&&(r|=Pn),r}function ux(r,i,l){var c=i.pendingProps,m=!1,v=(i.flags&128)!==0,O;if((O=v)||(O=r!==null&&r.memoizedState===null?!1:(xt.current&2)!==0),O&&(m=!0,i.flags&=-129),O=(i.flags&32)!==0,i.flags&=-33,r===null){if(Ie){if(m?da(i):ha(),Ie){var C=ct,_;if(_=C){e:{for(_=C,C=ar;_.nodeType!==8;){if(!C){C=null;break e}if(_=Zn(_.nextSibling),_===null){C=null;break e}}C=_}C!==null?(i.memoizedState={dehydrated:C,treeContext:Ka!==null?{id:wr,overflow:Sr}:null,retryLane:536870912,hydrationErrors:null},_=dn(18,null,null,0),_.stateNode=C,_.return=i,i.child=_,Zt=i,ct=null,_=!0):_=!1}_||Za(i)}if(C=i.memoizedState,C!==null&&(C=C.dehydrated,C!==null))return Zh(C)?i.lanes=32:i.lanes=536870912,null;Tr(i)}return C=c.children,c=c.fallback,m?(ha(),m=i.mode,C=hc({mode:"hidden",children:C},m),c=Ga(c,m,l,null),C.return=i,c.return=i,C.sibling=c,i.child=C,m=i.child,m.memoizedState=fh(l),m.childLanes=dh(r,O,l),i.memoizedState=sh,c):(da(i),hh(i,C))}if(_=r.memoizedState,_!==null&&(C=_.dehydrated,C!==null)){if(v)i.flags&256?(da(i),i.flags&=-257,i=ph(r,i,l)):i.memoizedState!==null?(ha(),i.child=r.child,i.flags|=128,i=null):(ha(),m=c.fallback,C=i.mode,c=hc({mode:"visible",children:c.children},C),m=Ga(m,C,l,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,Qi(i,r.child,null,l),c=i.child,c.memoizedState=fh(l),c.childLanes=dh(r,O,l),i.memoizedState=sh,i=m);else if(da(i),Zh(C)){if(O=C.nextSibling&&C.nextSibling.dataset,O)var B=O.dgst;O=B,c=Error(a(419)),c.stack="",c.digest=O,al({value:c,source:null,stack:null}),i=ph(r,i,l)}else if(jt||il(r,i,l,!1),O=(l&r.childLanes)!==0,jt||O){if(O=et,O!==null&&(c=l&-l,c=(c&42)!==0?1:Qf(c),c=(c&(O.suspendedLanes|l))!==0?0:c,c!==0&&c!==_.retryLane))throw _.retryLane=c,Ui(r,c),vn(O,r,c),Jb;C.data==="$?"||Dh(),i=ph(r,i,l)}else C.data==="$?"?(i.flags|=192,i.child=r.child,i=null):(r=_.treeContext,ct=Zn(C.nextSibling),Zt=i,Ie=!0,Va=null,ar=!1,r!==null&&(_n[Dn++]=wr,_n[Dn++]=Sr,_n[Dn++]=Ka,wr=r.id,Sr=r.overflow,Ka=i),i=hh(i,c.children),i.flags|=4096);return i}return m?(ha(),m=c.fallback,C=i.mode,_=r.child,B=_.sibling,c=xr(_,{mode:"hidden",children:c.children}),c.subtreeFlags=_.subtreeFlags&65011712,B!==null?m=xr(B,m):(m=Ga(m,C,l,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,C=r.child.memoizedState,C===null?C=fh(l):(_=C.cachePool,_!==null?(B=bt._currentValue,_=_.parent!==B?{parent:B,pool:B}:_):_=Vy(),C={baseLanes:C.baseLanes|l,cachePool:_}),m.memoizedState=C,m.childLanes=dh(r,O,l),i.memoizedState=sh,c):(da(i),l=r.child,r=l.sibling,l=xr(l,{mode:"visible",children:c.children}),l.return=i,l.sibling=null,r!==null&&(O=i.deletions,O===null?(i.deletions=[r],i.flags|=16):O.push(r)),i.child=l,i.memoizedState=null,l)}function hh(r,i){return i=hc({mode:"visible",children:i},r.mode),i.return=r,r.child=i}function hc(r,i){return r=dn(22,r,null,i),r.lanes=0,r.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},r}function ph(r,i,l){return Qi(i,r.child,null,l),r=hh(i,i.pendingProps.children),r.flags|=2,i.memoizedState=null,r}function cx(r,i,l){r.lanes|=i;var c=r.alternate;c!==null&&(c.lanes|=i),Dd(r.return,i,l)}function mh(r,i,l,c,m){var v=r.memoizedState;v===null?r.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:l,tailMode:m}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=c,v.tail=l,v.tailMode=m)}function sx(r,i,l){var c=i.pendingProps,m=c.revealOrder,v=c.tail;if(Rt(r,i,c.children,l),c=xt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(r!==null&&(r.flags&128)!==0)e:for(r=i.child;r!==null;){if(r.tag===13)r.memoizedState!==null&&cx(r,l,i);else if(r.tag===19)cx(r,l,i);else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===i)break e;for(;r.sibling===null;){if(r.return===null||r.return===i)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}c&=1}switch(je(xt,c),m){case"forwards":for(l=i.child,m=null;l!==null;)r=l.alternate,r!==null&&cc(r)===null&&(m=l),l=l.sibling;l=m,l===null?(m=i.child,i.child=null):(m=l.sibling,l.sibling=null),mh(i,!1,m,l,v);break;case"backwards":for(l=null,m=i.child,i.child=null;m!==null;){if(r=m.alternate,r!==null&&cc(r)===null){i.child=m;break}r=m.sibling,m.sibling=l,l=m,m=r}mh(i,!0,l,null,v);break;case"together":mh(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function jr(r,i,l){if(r!==null&&(i.dependencies=r.dependencies),ya|=i.lanes,(l&i.childLanes)===0)if(r!==null){if(il(r,i,l,!1),(l&i.childLanes)===0)return null}else return null;if(r!==null&&i.child!==r.child)throw Error(a(153));if(i.child!==null){for(r=i.child,l=xr(r,r.pendingProps),i.child=l,l.return=i;r.sibling!==null;)r=r.sibling,l=l.sibling=xr(r,r.pendingProps),l.return=i;l.sibling=null}return i.child}function gh(r,i){return(r.lanes&i)!==0?!0:(r=r.dependencies,!!(r!==null&&Xu(r)))}function y6(r,i,l){switch(i.tag){case 3:sn(i,i.stateNode.containerInfo),la(i,bt,r.memoizedState.cache),rl();break;case 27:case 5:Te(i);break;case 4:sn(i,i.stateNode.containerInfo);break;case 10:la(i,i.type,i.memoizedProps.value);break;case 13:var c=i.memoizedState;if(c!==null)return c.dehydrated!==null?(da(i),i.flags|=128,null):(l&i.child.childLanes)!==0?ux(r,i,l):(da(i),r=jr(r,i,l),r!==null?r.sibling:null);da(i);break;case 19:var m=(r.flags&128)!==0;if(c=(l&i.childLanes)!==0,c||(il(r,i,l,!1),c=(l&i.childLanes)!==0),m){if(c)return sx(r,i,l);i.flags|=128}if(m=i.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),je(xt,xt.current),c)break;return null;case 22:case 23:return i.lanes=0,rx(r,i,l);case 24:la(i,bt,r.memoizedState.cache)}return jr(r,i,l)}function fx(r,i,l){if(r!==null)if(r.memoizedProps!==i.pendingProps)jt=!0;else{if(!gh(r,l)&&(i.flags&128)===0)return jt=!1,y6(r,i,l);jt=(r.flags&131072)!==0}else jt=!1,Ie&&(i.flags&1048576)!==0&&Iy(i,Ku,i.index);switch(i.lanes=0,i.tag){case 16:e:{r=i.pendingProps;var c=i.elementType,m=c._init;if(c=m(c._payload),i.type=c,typeof c=="function")Od(c)?(r=ei(c,r),i.tag=1,i=ox(null,i,c,r,l)):(i.tag=0,i=ch(null,i,c,r,l));else{if(c!=null){if(m=c.$$typeof,m===P){i.tag=11,i=ex(null,i,c,r,l);break e}else if(m===Y){i.tag=14,i=tx(null,i,c,r,l);break e}}throw i=ge(c)||c,Error(a(306,i,""))}}return i;case 0:return ch(r,i,i.type,i.pendingProps,l);case 1:return c=i.type,m=ei(c,i.pendingProps),ox(r,i,c,m,l);case 3:e:{if(sn(i,i.stateNode.containerInfo),r===null)throw Error(a(387));c=i.pendingProps;var v=i.memoizedState;m=v.element,Ud(r,i),dl(i,c,null,l);var O=i.memoizedState;if(c=O.cache,la(i,bt,c),c!==v.cache&&zd(i,[bt],l,!0),fl(),c=O.element,v.isDehydrated)if(v={element:c,isDehydrated:!1,cache:O.cache},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){i=lx(r,i,c,l);break e}else if(c!==m){m=Mn(Error(a(424)),i),al(m),i=lx(r,i,c,l);break e}else{switch(r=i.stateNode.containerInfo,r.nodeType){case 9:r=r.body;break;default:r=r.nodeName==="HTML"?r.ownerDocument.body:r}for(ct=Zn(r.firstChild),Zt=i,Ie=!0,Va=null,ar=!0,l=Hb(i,null,c,l),i.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling}else{if(rl(),c===m){i=jr(r,i,l);break e}Rt(r,i,c,l)}i=i.child}return i;case 26:return dc(r,i),r===null?(l=m1(i.type,null,i.pendingProps,null))?i.memoizedState=l:Ie||(l=i.type,r=i.pendingProps,c=jc(Ht.current).createElement(l),c[Yt]=i,c[en]=r,$t(c,l,r),Tt(c),i.stateNode=c):i.memoizedState=m1(i.type,r.memoizedProps,i.pendingProps,r.memoizedState),null;case 27:return Te(i),r===null&&Ie&&(c=i.stateNode=d1(i.type,i.pendingProps,Ht.current),Zt=i,ar=!0,m=ct,Sa(i.type)?(Qh=m,ct=Zn(c.firstChild)):ct=m),Rt(r,i,i.pendingProps.children,l),dc(r,i),r===null&&(i.flags|=4194304),i.child;case 5:return r===null&&Ie&&((m=c=ct)&&(c=K6(c,i.type,i.pendingProps,ar),c!==null?(i.stateNode=c,Zt=i,ct=Zn(c.firstChild),ar=!1,m=!0):m=!1),m||Za(i)),Te(i),m=i.type,v=i.pendingProps,O=r!==null?r.memoizedProps:null,c=v.children,Kh(m,v)?c=null:O!==null&&Kh(m,O)&&(i.flags|=32),i.memoizedState!==null&&(m=Gd(r,i,s6,null,null,l),Pl._currentValue=m),dc(r,i),Rt(r,i,c,l),i.child;case 6:return r===null&&Ie&&((r=l=ct)&&(l=X6(l,i.pendingProps,ar),l!==null?(i.stateNode=l,Zt=i,ct=null,r=!0):r=!1),r||Za(i)),null;case 13:return ux(r,i,l);case 4:return sn(i,i.stateNode.containerInfo),c=i.pendingProps,r===null?i.child=Qi(i,null,c,l):Rt(r,i,c,l),i.child;case 11:return ex(r,i,i.type,i.pendingProps,l);case 7:return Rt(r,i,i.pendingProps,l),i.child;case 8:return Rt(r,i,i.pendingProps.children,l),i.child;case 12:return Rt(r,i,i.pendingProps.children,l),i.child;case 10:return c=i.pendingProps,la(i,i.type,c.value),Rt(r,i,c.children,l),i.child;case 9:return m=i.type._context,c=i.pendingProps.children,Fa(i),m=Gt(m),c=c(m),i.flags|=1,Rt(r,i,c,l),i.child;case 14:return tx(r,i,i.type,i.pendingProps,l);case 15:return nx(r,i,i.type,i.pendingProps,l);case 19:return sx(r,i,l);case 31:return c=i.pendingProps,l=i.mode,c={mode:c.mode,children:c.children},r===null?(l=hc(c,l),l.ref=i.ref,i.child=l,l.return=i,i=l):(l=xr(r.child,c),l.ref=i.ref,i.child=l,l.return=i,i=l),i;case 22:return rx(r,i,l);case 24:return Fa(i),c=Gt(bt),r===null?(m=Rd(),m===null&&(m=et,v=Pd(),m.pooledCache=v,v.refCount++,v!==null&&(m.pooledCacheLanes|=l),m=v),i.memoizedState={parent:c,cache:m},$d(i),la(i,bt,m)):((r.lanes&l)!==0&&(Ud(r,i),dl(i,null,null,l),fl()),m=r.memoizedState,v=i.memoizedState,m.parent!==c?(m={parent:c,cache:c},i.memoizedState=m,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=m),la(i,bt,c)):(c=v.cache,la(i,bt,c),c!==m.cache&&zd(i,[bt],l,!0))),Rt(r,i,i.pendingProps.children,l),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function Cr(r){r.flags|=4}function dx(r,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)r.flags&=-16777217;else if(r.flags|=16777216,!x1(i)){if(i=zn.current,i!==null&&((Ne&4194048)===Ne?ir!==null:(Ne&62914560)!==Ne&&(Ne&536870912)===0||i!==ir))throw cl=Ld,Zy;r.flags|=8192}}function pc(r,i){i!==null&&(r.flags|=4),r.flags&16384&&(i=r.tag!==22?Y0():536870912,r.lanes|=i,eo|=i)}function bl(r,i){if(!Ie)switch(r.tailMode){case"hidden":i=r.tail;for(var l=null;i!==null;)i.alternate!==null&&(l=i),i=i.sibling;l===null?r.tail=null:l.sibling=null;break;case"collapsed":l=r.tail;for(var c=null;l!==null;)l.alternate!==null&&(c=l),l=l.sibling;c===null?i||r.tail===null?r.tail=null:r.tail.sibling=null:c.sibling=null}}function ut(r){var i=r.alternate!==null&&r.alternate.child===r.child,l=0,c=0;if(i)for(var m=r.child;m!==null;)l|=m.lanes|m.childLanes,c|=m.subtreeFlags&65011712,c|=m.flags&65011712,m.return=r,m=m.sibling;else for(m=r.child;m!==null;)l|=m.lanes|m.childLanes,c|=m.subtreeFlags,c|=m.flags,m.return=r,m=m.sibling;return r.subtreeFlags|=c,r.childLanes=l,i}function b6(r,i,l){var c=i.pendingProps;switch(Md(i),i.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ut(i),null;case 1:return ut(i),null;case 3:return l=i.stateNode,c=null,r!==null&&(c=r.memoizedState.cache),i.memoizedState.cache!==c&&(i.flags|=2048),Ar(bt),J(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(r===null||r.child===null)&&(nl(i)?Cr(i):r===null||r.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Yy())),ut(i),null;case 26:return l=i.memoizedState,r===null?(Cr(i),l!==null?(ut(i),dx(i,l)):(ut(i),i.flags&=-16777217)):l?l!==r.memoizedState?(Cr(i),ut(i),dx(i,l)):(ut(i),i.flags&=-16777217):(r.memoizedProps!==c&&Cr(i),ut(i),i.flags&=-16777217),null;case 27:q(i),l=Ht.current;var m=i.type;if(r!==null&&i.stateNode!=null)r.memoizedProps!==c&&Cr(i);else{if(!c){if(i.stateNode===null)throw Error(a(166));return ut(i),null}r=qe.current,nl(i)?qy(i):(r=d1(m,c,l),i.stateNode=r,Cr(i))}return ut(i),null;case 5:if(q(i),l=i.type,r!==null&&i.stateNode!=null)r.memoizedProps!==c&&Cr(i);else{if(!c){if(i.stateNode===null)throw Error(a(166));return ut(i),null}if(r=qe.current,nl(i))qy(i);else{switch(m=jc(Ht.current),r){case 1:r=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:r=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":r=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":r=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":r=m.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof c.is=="string"?m.createElement("select",{is:c.is}):m.createElement("select"),c.multiple?r.multiple=!0:c.size&&(r.size=c.size);break;default:r=typeof c.is=="string"?m.createElement(l,{is:c.is}):m.createElement(l)}}r[Yt]=i,r[en]=c;e:for(m=i.child;m!==null;){if(m.tag===5||m.tag===6)r.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===i)break e;for(;m.sibling===null;){if(m.return===null||m.return===i)break e;m=m.return}m.sibling.return=m.return,m=m.sibling}i.stateNode=r;e:switch($t(r,l,c),l){case"button":case"input":case"select":case"textarea":r=!!c.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Cr(i)}}return ut(i),i.flags&=-16777217,null;case 6:if(r&&i.stateNode!=null)r.memoizedProps!==c&&Cr(i);else{if(typeof c!="string"&&i.stateNode===null)throw Error(a(166));if(r=Ht.current,nl(i)){if(r=i.stateNode,l=i.memoizedProps,c=null,m=Zt,m!==null)switch(m.tag){case 27:case 5:c=m.memoizedProps}r[Yt]=i,r=!!(r.nodeValue===l||c!==null&&c.suppressHydrationWarning===!0||i1(r.nodeValue,l)),r||Za(i)}else r=jc(r).createTextNode(c),r[Yt]=i,i.stateNode=r}return ut(i),null;case 13:if(c=i.memoizedState,r===null||r.memoizedState!==null&&r.memoizedState.dehydrated!==null){if(m=nl(i),c!==null&&c.dehydrated!==null){if(r===null){if(!m)throw Error(a(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(a(317));m[Yt]=i}else rl(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;ut(i),m=!1}else m=Yy(),r!==null&&r.memoizedState!==null&&(r.memoizedState.hydrationErrors=m),m=!0;if(!m)return i.flags&256?(Tr(i),i):(Tr(i),null)}if(Tr(i),(i.flags&128)!==0)return i.lanes=l,i;if(l=c!==null,r=r!==null&&r.memoizedState!==null,l){c=i.child,m=null,c.alternate!==null&&c.alternate.memoizedState!==null&&c.alternate.memoizedState.cachePool!==null&&(m=c.alternate.memoizedState.cachePool.pool);var v=null;c.memoizedState!==null&&c.memoizedState.cachePool!==null&&(v=c.memoizedState.cachePool.pool),v!==m&&(c.flags|=2048)}return l!==r&&l&&(i.child.flags|=8192),pc(i,i.updateQueue),ut(i),null;case 4:return J(),r===null&&Ih(i.stateNode.containerInfo),ut(i),null;case 10:return Ar(i.type),ut(i),null;case 19:if(Oe(xt),m=i.memoizedState,m===null)return ut(i),null;if(c=(i.flags&128)!==0,v=m.rendering,v===null)if(c)bl(m,!1);else{if(st!==0||r!==null&&(r.flags&128)!==0)for(r=i.child;r!==null;){if(v=cc(r),v!==null){for(i.flags|=128,bl(m,!1),r=v.updateQueue,i.updateQueue=r,pc(i,r),i.subtreeFlags=0,r=l,l=i.child;l!==null;)By(l,r),l=l.sibling;return je(xt,xt.current&1|2),i.child}r=r.sibling}m.tail!==null&&re()>vc&&(i.flags|=128,c=!0,bl(m,!1),i.lanes=4194304)}else{if(!c)if(r=cc(v),r!==null){if(i.flags|=128,c=!0,r=r.updateQueue,i.updateQueue=r,pc(i,r),bl(m,!0),m.tail===null&&m.tailMode==="hidden"&&!v.alternate&&!Ie)return ut(i),null}else 2*re()-m.renderingStartTime>vc&&l!==536870912&&(i.flags|=128,c=!0,bl(m,!1),i.lanes=4194304);m.isBackwards?(v.sibling=i.child,i.child=v):(r=m.last,r!==null?r.sibling=v:i.child=v,m.last=v)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=re(),i.sibling=null,r=xt.current,je(xt,c?r&1|2:r&1),i):(ut(i),null);case 22:case 23:return Tr(i),Hd(),c=i.memoizedState!==null,r!==null?r.memoizedState!==null!==c&&(i.flags|=8192):c&&(i.flags|=8192),c?(l&536870912)!==0&&(i.flags&128)===0&&(ut(i),i.subtreeFlags&6&&(i.flags|=8192)):ut(i),l=i.updateQueue,l!==null&&pc(i,l.retryQueue),l=null,r!==null&&r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(l=r.memoizedState.cachePool.pool),c=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(c=i.memoizedState.cachePool.pool),c!==l&&(i.flags|=2048),r!==null&&Oe(Wa),null;case 24:return l=null,r!==null&&(l=r.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),Ar(bt),ut(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function x6(r,i){switch(Md(i),i.tag){case 1:return r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 3:return Ar(bt),J(),r=i.flags,(r&65536)!==0&&(r&128)===0?(i.flags=r&-65537|128,i):null;case 26:case 27:case 5:return q(i),null;case 13:if(Tr(i),r=i.memoizedState,r!==null&&r.dehydrated!==null){if(i.alternate===null)throw Error(a(340));rl()}return r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 19:return Oe(xt),null;case 4:return J(),null;case 10:return Ar(i.type),null;case 22:case 23:return Tr(i),Hd(),r!==null&&Oe(Wa),r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 24:return Ar(bt),null;case 25:return null;default:return null}}function hx(r,i){switch(Md(i),i.tag){case 3:Ar(bt),J();break;case 26:case 27:case 5:q(i);break;case 4:J();break;case 13:Tr(i);break;case 19:Oe(xt);break;case 10:Ar(i.type);break;case 22:case 23:Tr(i),Hd(),r!==null&&Oe(Wa);break;case 24:Ar(bt)}}function xl(r,i){try{var l=i.updateQueue,c=l!==null?l.lastEffect:null;if(c!==null){var m=c.next;l=m;do{if((l.tag&r)===r){c=void 0;var v=l.create,O=l.inst;c=v(),O.destroy=c}l=l.next}while(l!==m)}}catch(C){Fe(i,i.return,C)}}function pa(r,i,l){try{var c=i.updateQueue,m=c!==null?c.lastEffect:null;if(m!==null){var v=m.next;c=v;do{if((c.tag&r)===r){var O=c.inst,C=O.destroy;if(C!==void 0){O.destroy=void 0,m=i;var _=l,B=C;try{B()}catch(Z){Fe(m,_,Z)}}}c=c.next}while(c!==v)}}catch(Z){Fe(i,i.return,Z)}}function px(r){var i=r.updateQueue;if(i!==null){var l=r.stateNode;try{tb(i,l)}catch(c){Fe(r,r.return,c)}}}function mx(r,i,l){l.props=ei(r.type,r.memoizedProps),l.state=r.memoizedState;try{l.componentWillUnmount()}catch(c){Fe(r,i,c)}}function wl(r,i){try{var l=r.ref;if(l!==null){switch(r.tag){case 26:case 27:case 5:var c=r.stateNode;break;case 30:c=r.stateNode;break;default:c=r.stateNode}typeof l=="function"?r.refCleanup=l(c):l.current=c}}catch(m){Fe(r,i,m)}}function or(r,i){var l=r.ref,c=r.refCleanup;if(l!==null)if(typeof c=="function")try{c()}catch(m){Fe(r,i,m)}finally{r.refCleanup=null,r=r.alternate,r!=null&&(r.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(m){Fe(r,i,m)}else l.current=null}function gx(r){var i=r.type,l=r.memoizedProps,c=r.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":l.autoFocus&&c.focus();break e;case"img":l.src?c.src=l.src:l.srcSet&&(c.srcset=l.srcSet)}}catch(m){Fe(r,r.return,m)}}function vh(r,i,l){try{var c=r.stateNode;I6(c,r.type,l,i),c[en]=i}catch(m){Fe(r,r.return,m)}}function vx(r){return r.tag===5||r.tag===3||r.tag===26||r.tag===27&&Sa(r.type)||r.tag===4}function yh(r){e:for(;;){for(;r.sibling===null;){if(r.return===null||vx(r.return))return null;r=r.return}for(r.sibling.return=r.return,r=r.sibling;r.tag!==5&&r.tag!==6&&r.tag!==18;){if(r.tag===27&&Sa(r.type)||r.flags&2||r.child===null||r.tag===4)continue e;r.child.return=r,r=r.child}if(!(r.flags&2))return r.stateNode}}function bh(r,i,l){var c=r.tag;if(c===5||c===6)r=r.stateNode,i?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(r,i):(i=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,i.appendChild(r),l=l._reactRootContainer,l!=null||i.onclick!==null||(i.onclick=Tc));else if(c!==4&&(c===27&&Sa(r.type)&&(l=r.stateNode,i=null),r=r.child,r!==null))for(bh(r,i,l),r=r.sibling;r!==null;)bh(r,i,l),r=r.sibling}function mc(r,i,l){var c=r.tag;if(c===5||c===6)r=r.stateNode,i?l.insertBefore(r,i):l.appendChild(r);else if(c!==4&&(c===27&&Sa(r.type)&&(l=r.stateNode),r=r.child,r!==null))for(mc(r,i,l),r=r.sibling;r!==null;)mc(r,i,l),r=r.sibling}function yx(r){var i=r.stateNode,l=r.memoizedProps;try{for(var c=r.type,m=i.attributes;m.length;)i.removeAttributeNode(m[0]);$t(i,c,l),i[Yt]=r,i[en]=l}catch(v){Fe(r,r.return,v)}}var Mr=!1,ht=!1,xh=!1,bx=typeof WeakSet=="function"?WeakSet:Set,Ct=null;function w6(r,i){if(r=r.containerInfo,Yh=zc,r=ky(r),yd(r)){if("selectionStart"in r)var l={start:r.selectionStart,end:r.selectionEnd};else e:{l=(l=r.ownerDocument)&&l.defaultView||window;var c=l.getSelection&&l.getSelection();if(c&&c.rangeCount!==0){l=c.anchorNode;var m=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{l.nodeType,v.nodeType}catch{l=null;break e}var O=0,C=-1,_=-1,B=0,Z=0,ee=r,I=null;t:for(;;){for(var H;ee!==l||m!==0&&ee.nodeType!==3||(C=O+m),ee!==v||c!==0&&ee.nodeType!==3||(_=O+c),ee.nodeType===3&&(O+=ee.nodeValue.length),(H=ee.firstChild)!==null;)I=ee,ee=H;for(;;){if(ee===r)break t;if(I===l&&++B===m&&(C=O),I===v&&++Z===c&&(_=O),(H=ee.nextSibling)!==null)break;ee=I,I=ee.parentNode}ee=H}l=C===-1||_===-1?null:{start:C,end:_}}else l=null}l=l||{start:0,end:0}}else l=null;for(Gh={focusedElem:r,selectionRange:l},zc=!1,Ct=i;Ct!==null;)if(i=Ct,r=i.child,(i.subtreeFlags&1024)!==0&&r!==null)r.return=i,Ct=r;else for(;Ct!==null;){switch(i=Ct,v=i.alternate,r=i.flags,i.tag){case 0:break;case 11:case 15:break;case 1:if((r&1024)!==0&&v!==null){r=void 0,l=i,m=v.memoizedProps,v=v.memoizedState,c=l.stateNode;try{var Ee=ei(l.type,m,l.elementType===l.type);r=c.getSnapshotBeforeUpdate(Ee,v),c.__reactInternalSnapshotBeforeUpdate=r}catch(be){Fe(l,l.return,be)}}break;case 3:if((r&1024)!==0){if(r=i.stateNode.containerInfo,l=r.nodeType,l===9)Vh(r);else if(l===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Vh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((r&1024)!==0)throw Error(a(163))}if(r=i.sibling,r!==null){r.return=i.return,Ct=r;break}Ct=i.return}}function xx(r,i,l){var c=l.flags;switch(l.tag){case 0:case 11:case 15:ma(r,l),c&4&&xl(5,l);break;case 1:if(ma(r,l),c&4)if(r=l.stateNode,i===null)try{r.componentDidMount()}catch(O){Fe(l,l.return,O)}else{var m=ei(l.type,i.memoizedProps);i=i.memoizedState;try{r.componentDidUpdate(m,i,r.__reactInternalSnapshotBeforeUpdate)}catch(O){Fe(l,l.return,O)}}c&64&&px(l),c&512&&wl(l,l.return);break;case 3:if(ma(r,l),c&64&&(r=l.updateQueue,r!==null)){if(i=null,l.child!==null)switch(l.child.tag){case 27:case 5:i=l.child.stateNode;break;case 1:i=l.child.stateNode}try{tb(r,i)}catch(O){Fe(l,l.return,O)}}break;case 27:i===null&&c&4&&yx(l);case 26:case 5:ma(r,l),i===null&&c&4&&gx(l),c&512&&wl(l,l.return);break;case 12:ma(r,l);break;case 13:ma(r,l),c&4&&Ex(r,l),c&64&&(r=l.memoizedState,r!==null&&(r=r.dehydrated,r!==null&&(l=k6.bind(null,l),V6(r,l))));break;case 22:if(c=l.memoizedState!==null||Mr,!c){i=i!==null&&i.memoizedState!==null||ht,m=Mr;var v=ht;Mr=c,(ht=i)&&!v?ga(r,l,(l.subtreeFlags&8772)!==0):ma(r,l),Mr=m,ht=v}break;case 30:break;default:ma(r,l)}}function wx(r){var i=r.alternate;i!==null&&(r.alternate=null,wx(i)),r.child=null,r.deletions=null,r.sibling=null,r.tag===5&&(i=r.stateNode,i!==null&&Jf(i)),r.stateNode=null,r.return=null,r.dependencies=null,r.memoizedProps=null,r.memoizedState=null,r.pendingProps=null,r.stateNode=null,r.updateQueue=null}var at=null,rn=!1;function kr(r,i,l){for(l=l.child;l!==null;)Sx(r,i,l),l=l.sibling}function Sx(r,i,l){if(Pe&&typeof Pe.onCommitFiberUnmount=="function")try{Pe.onCommitFiberUnmount(Ye,l)}catch{}switch(l.tag){case 26:ht||or(l,i),kr(r,i,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:ht||or(l,i);var c=at,m=rn;Sa(l.type)&&(at=l.stateNode,rn=!1),kr(r,i,l),kl(l.stateNode),at=c,rn=m;break;case 5:ht||or(l,i);case 6:if(c=at,m=rn,at=null,kr(r,i,l),at=c,rn=m,at!==null)if(rn)try{(at.nodeType===9?at.body:at.nodeName==="HTML"?at.ownerDocument.body:at).removeChild(l.stateNode)}catch(v){Fe(l,i,v)}else try{at.removeChild(l.stateNode)}catch(v){Fe(l,i,v)}break;case 18:at!==null&&(rn?(r=at,s1(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,l.stateNode),$l(r)):s1(at,l.stateNode));break;case 4:c=at,m=rn,at=l.stateNode.containerInfo,rn=!0,kr(r,i,l),at=c,rn=m;break;case 0:case 11:case 14:case 15:ht||pa(2,l,i),ht||pa(4,l,i),kr(r,i,l);break;case 1:ht||(or(l,i),c=l.stateNode,typeof c.componentWillUnmount=="function"&&mx(l,i,c)),kr(r,i,l);break;case 21:kr(r,i,l);break;case 22:ht=(c=ht)||l.memoizedState!==null,kr(r,i,l),ht=c;break;default:kr(r,i,l)}}function Ex(r,i){if(i.memoizedState===null&&(r=i.alternate,r!==null&&(r=r.memoizedState,r!==null&&(r=r.dehydrated,r!==null))))try{$l(r)}catch(l){Fe(i,i.return,l)}}function S6(r){switch(r.tag){case 13:case 19:var i=r.stateNode;return i===null&&(i=r.stateNode=new bx),i;case 22:return r=r.stateNode,i=r._retryCache,i===null&&(i=r._retryCache=new bx),i;default:throw Error(a(435,r.tag))}}function wh(r,i){var l=S6(r);i.forEach(function(c){var m=_6.bind(null,r,c);l.has(c)||(l.add(c),c.then(m,m))})}function hn(r,i){var l=i.deletions;if(l!==null)for(var c=0;c<l.length;c++){var m=l[c],v=r,O=i,C=O;e:for(;C!==null;){switch(C.tag){case 27:if(Sa(C.type)){at=C.stateNode,rn=!1;break e}break;case 5:at=C.stateNode,rn=!1;break e;case 3:case 4:at=C.stateNode.containerInfo,rn=!0;break e}C=C.return}if(at===null)throw Error(a(160));Sx(v,O,m),at=null,rn=!1,v=m.alternate,v!==null&&(v.return=null),m.return=null}if(i.subtreeFlags&13878)for(i=i.child;i!==null;)Ax(i,r),i=i.sibling}var Vn=null;function Ax(r,i){var l=r.alternate,c=r.flags;switch(r.tag){case 0:case 11:case 14:case 15:hn(i,r),pn(r),c&4&&(pa(3,r,r.return),xl(3,r),pa(5,r,r.return));break;case 1:hn(i,r),pn(r),c&512&&(ht||l===null||or(l,l.return)),c&64&&Mr&&(r=r.updateQueue,r!==null&&(c=r.callbacks,c!==null&&(l=r.shared.hiddenCallbacks,r.shared.hiddenCallbacks=l===null?c:l.concat(c))));break;case 26:var m=Vn;if(hn(i,r),pn(r),c&512&&(ht||l===null||or(l,l.return)),c&4){var v=l!==null?l.memoizedState:null;if(c=r.memoizedState,l===null)if(c===null)if(r.stateNode===null){e:{c=r.type,l=r.memoizedProps,m=m.ownerDocument||m;t:switch(c){case"title":v=m.getElementsByTagName("title")[0],(!v||v[Go]||v[Yt]||v.namespaceURI==="http://www.w3.org/2000/svg"||v.hasAttribute("itemprop"))&&(v=m.createElement(c),m.head.insertBefore(v,m.querySelector("head > title"))),$t(v,c,l),v[Yt]=r,Tt(v),c=v;break e;case"link":var O=y1("link","href",m).get(c+(l.href||""));if(O){for(var C=0;C<O.length;C++)if(v=O[C],v.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&v.getAttribute("rel")===(l.rel==null?null:l.rel)&&v.getAttribute("title")===(l.title==null?null:l.title)&&v.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){O.splice(C,1);break t}}v=m.createElement(c),$t(v,c,l),m.head.appendChild(v);break;case"meta":if(O=y1("meta","content",m).get(c+(l.content||""))){for(C=0;C<O.length;C++)if(v=O[C],v.getAttribute("content")===(l.content==null?null:""+l.content)&&v.getAttribute("name")===(l.name==null?null:l.name)&&v.getAttribute("property")===(l.property==null?null:l.property)&&v.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&v.getAttribute("charset")===(l.charSet==null?null:l.charSet)){O.splice(C,1);break t}}v=m.createElement(c),$t(v,c,l),m.head.appendChild(v);break;default:throw Error(a(468,c))}v[Yt]=r,Tt(v),c=v}r.stateNode=c}else b1(m,r.type,r.stateNode);else r.stateNode=v1(m,c,r.memoizedProps);else v!==c?(v===null?l.stateNode!==null&&(l=l.stateNode,l.parentNode.removeChild(l)):v.count--,c===null?b1(m,r.type,r.stateNode):v1(m,c,r.memoizedProps)):c===null&&r.stateNode!==null&&vh(r,r.memoizedProps,l.memoizedProps)}break;case 27:hn(i,r),pn(r),c&512&&(ht||l===null||or(l,l.return)),l!==null&&c&4&&vh(r,r.memoizedProps,l.memoizedProps);break;case 5:if(hn(i,r),pn(r),c&512&&(ht||l===null||or(l,l.return)),r.flags&32){m=r.stateNode;try{Di(m,"")}catch(H){Fe(r,r.return,H)}}c&4&&r.stateNode!=null&&(m=r.memoizedProps,vh(r,m,l!==null?l.memoizedProps:m)),c&1024&&(xh=!0);break;case 6:if(hn(i,r),pn(r),c&4){if(r.stateNode===null)throw Error(a(162));c=r.memoizedProps,l=r.stateNode;try{l.nodeValue=c}catch(H){Fe(r,r.return,H)}}break;case 3:if(kc=null,m=Vn,Vn=Cc(i.containerInfo),hn(i,r),Vn=m,pn(r),c&4&&l!==null&&l.memoizedState.isDehydrated)try{$l(i.containerInfo)}catch(H){Fe(r,r.return,H)}xh&&(xh=!1,Ox(r));break;case 4:c=Vn,Vn=Cc(r.stateNode.containerInfo),hn(i,r),pn(r),Vn=c;break;case 12:hn(i,r),pn(r);break;case 13:hn(i,r),pn(r),r.child.flags&8192&&r.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(jh=re()),c&4&&(c=r.updateQueue,c!==null&&(r.updateQueue=null,wh(r,c)));break;case 22:m=r.memoizedState!==null;var _=l!==null&&l.memoizedState!==null,B=Mr,Z=ht;if(Mr=B||m,ht=Z||_,hn(i,r),ht=Z,Mr=B,pn(r),c&8192)e:for(i=r.stateNode,i._visibility=m?i._visibility&-2:i._visibility|1,m&&(l===null||_||Mr||ht||ti(r)),l=null,i=r;;){if(i.tag===5||i.tag===26){if(l===null){_=l=i;try{if(v=_.stateNode,m)O=v.style,typeof O.setProperty=="function"?O.setProperty("display","none","important"):O.display="none";else{C=_.stateNode;var ee=_.memoizedProps.style,I=ee!=null&&ee.hasOwnProperty("display")?ee.display:null;C.style.display=I==null||typeof I=="boolean"?"":(""+I).trim()}}catch(H){Fe(_,_.return,H)}}}else if(i.tag===6){if(l===null){_=i;try{_.stateNode.nodeValue=m?"":_.memoizedProps}catch(H){Fe(_,_.return,H)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===r)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break e;for(;i.sibling===null;){if(i.return===null||i.return===r)break e;l===i&&(l=null),i=i.return}l===i&&(l=null),i.sibling.return=i.return,i=i.sibling}c&4&&(c=r.updateQueue,c!==null&&(l=c.retryQueue,l!==null&&(c.retryQueue=null,wh(r,l))));break;case 19:hn(i,r),pn(r),c&4&&(c=r.updateQueue,c!==null&&(r.updateQueue=null,wh(r,c)));break;case 30:break;case 21:break;default:hn(i,r),pn(r)}}function pn(r){var i=r.flags;if(i&2){try{for(var l,c=r.return;c!==null;){if(vx(c)){l=c;break}c=c.return}if(l==null)throw Error(a(160));switch(l.tag){case 27:var m=l.stateNode,v=yh(r);mc(r,v,m);break;case 5:var O=l.stateNode;l.flags&32&&(Di(O,""),l.flags&=-33);var C=yh(r);mc(r,C,O);break;case 3:case 4:var _=l.stateNode.containerInfo,B=yh(r);bh(r,B,_);break;default:throw Error(a(161))}}catch(Z){Fe(r,r.return,Z)}r.flags&=-3}i&4096&&(r.flags&=-4097)}function Ox(r){if(r.subtreeFlags&1024)for(r=r.child;r!==null;){var i=r;Ox(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),r=r.sibling}}function ma(r,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)xx(r,i.alternate,i),i=i.sibling}function ti(r){for(r=r.child;r!==null;){var i=r;switch(i.tag){case 0:case 11:case 14:case 15:pa(4,i,i.return),ti(i);break;case 1:or(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&mx(i,i.return,l),ti(i);break;case 27:kl(i.stateNode);case 26:case 5:or(i,i.return),ti(i);break;case 22:i.memoizedState===null&&ti(i);break;case 30:ti(i);break;default:ti(i)}r=r.sibling}}function ga(r,i,l){for(l=l&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var c=i.alternate,m=r,v=i,O=v.flags;switch(v.tag){case 0:case 11:case 15:ga(m,v,l),xl(4,v);break;case 1:if(ga(m,v,l),c=v,m=c.stateNode,typeof m.componentDidMount=="function")try{m.componentDidMount()}catch(B){Fe(c,c.return,B)}if(c=v,m=c.updateQueue,m!==null){var C=c.stateNode;try{var _=m.shared.hiddenCallbacks;if(_!==null)for(m.shared.hiddenCallbacks=null,m=0;m<_.length;m++)eb(_[m],C)}catch(B){Fe(c,c.return,B)}}l&&O&64&&px(v),wl(v,v.return);break;case 27:yx(v);case 26:case 5:ga(m,v,l),l&&c===null&&O&4&&gx(v),wl(v,v.return);break;case 12:ga(m,v,l);break;case 13:ga(m,v,l),l&&O&4&&Ex(m,v);break;case 22:v.memoizedState===null&&ga(m,v,l),wl(v,v.return);break;case 30:break;default:ga(m,v,l)}i=i.sibling}}function Sh(r,i){var l=null;r!==null&&r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(l=r.memoizedState.cachePool.pool),r=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(r=i.memoizedState.cachePool.pool),r!==l&&(r!=null&&r.refCount++,l!=null&&ol(l))}function Eh(r,i){r=null,i.alternate!==null&&(r=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==r&&(i.refCount++,r!=null&&ol(r))}function lr(r,i,l,c){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)Tx(r,i,l,c),i=i.sibling}function Tx(r,i,l,c){var m=i.flags;switch(i.tag){case 0:case 11:case 15:lr(r,i,l,c),m&2048&&xl(9,i);break;case 1:lr(r,i,l,c);break;case 3:lr(r,i,l,c),m&2048&&(r=null,i.alternate!==null&&(r=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==r&&(i.refCount++,r!=null&&ol(r)));break;case 12:if(m&2048){lr(r,i,l,c),r=i.stateNode;try{var v=i.memoizedProps,O=v.id,C=v.onPostCommit;typeof C=="function"&&C(O,i.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(_){Fe(i,i.return,_)}}else lr(r,i,l,c);break;case 13:lr(r,i,l,c);break;case 23:break;case 22:v=i.stateNode,O=i.alternate,i.memoizedState!==null?v._visibility&2?lr(r,i,l,c):Sl(r,i):v._visibility&2?lr(r,i,l,c):(v._visibility|=2,Fi(r,i,l,c,(i.subtreeFlags&10256)!==0)),m&2048&&Sh(O,i);break;case 24:lr(r,i,l,c),m&2048&&Eh(i.alternate,i);break;default:lr(r,i,l,c)}}function Fi(r,i,l,c,m){for(m=m&&(i.subtreeFlags&10256)!==0,i=i.child;i!==null;){var v=r,O=i,C=l,_=c,B=O.flags;switch(O.tag){case 0:case 11:case 15:Fi(v,O,C,_,m),xl(8,O);break;case 23:break;case 22:var Z=O.stateNode;O.memoizedState!==null?Z._visibility&2?Fi(v,O,C,_,m):Sl(v,O):(Z._visibility|=2,Fi(v,O,C,_,m)),m&&B&2048&&Sh(O.alternate,O);break;case 24:Fi(v,O,C,_,m),m&&B&2048&&Eh(O.alternate,O);break;default:Fi(v,O,C,_,m)}i=i.sibling}}function Sl(r,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var l=r,c=i,m=c.flags;switch(c.tag){case 22:Sl(l,c),m&2048&&Sh(c.alternate,c);break;case 24:Sl(l,c),m&2048&&Eh(c.alternate,c);break;default:Sl(l,c)}i=i.sibling}}var El=8192;function Wi(r){if(r.subtreeFlags&El)for(r=r.child;r!==null;)jx(r),r=r.sibling}function jx(r){switch(r.tag){case 26:Wi(r),r.flags&El&&r.memoizedState!==null&&lk(Vn,r.memoizedState,r.memoizedProps);break;case 5:Wi(r);break;case 3:case 4:var i=Vn;Vn=Cc(r.stateNode.containerInfo),Wi(r),Vn=i;break;case 22:r.memoizedState===null&&(i=r.alternate,i!==null&&i.memoizedState!==null?(i=El,El=16777216,Wi(r),El=i):Wi(r));break;default:Wi(r)}}function Cx(r){var i=r.alternate;if(i!==null&&(r=i.child,r!==null)){i.child=null;do i=r.sibling,r.sibling=null,r=i;while(r!==null)}}function Al(r){var i=r.deletions;if((r.flags&16)!==0){if(i!==null)for(var l=0;l<i.length;l++){var c=i[l];Ct=c,kx(c,r)}Cx(r)}if(r.subtreeFlags&10256)for(r=r.child;r!==null;)Mx(r),r=r.sibling}function Mx(r){switch(r.tag){case 0:case 11:case 15:Al(r),r.flags&2048&&pa(9,r,r.return);break;case 3:Al(r);break;case 12:Al(r);break;case 22:var i=r.stateNode;r.memoizedState!==null&&i._visibility&2&&(r.return===null||r.return.tag!==13)?(i._visibility&=-3,gc(r)):Al(r);break;default:Al(r)}}function gc(r){var i=r.deletions;if((r.flags&16)!==0){if(i!==null)for(var l=0;l<i.length;l++){var c=i[l];Ct=c,kx(c,r)}Cx(r)}for(r=r.child;r!==null;){switch(i=r,i.tag){case 0:case 11:case 15:pa(8,i,i.return),gc(i);break;case 22:l=i.stateNode,l._visibility&2&&(l._visibility&=-3,gc(i));break;default:gc(i)}r=r.sibling}}function kx(r,i){for(;Ct!==null;){var l=Ct;switch(l.tag){case 0:case 11:case 15:pa(8,l,i);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var c=l.memoizedState.cachePool.pool;c!=null&&c.refCount++}break;case 24:ol(l.memoizedState.cache)}if(c=l.child,c!==null)c.return=l,Ct=c;else e:for(l=r;Ct!==null;){c=Ct;var m=c.sibling,v=c.return;if(wx(c),c===l){Ct=null;break e}if(m!==null){m.return=v,Ct=m;break e}Ct=v}}}var E6={getCacheForType:function(r){var i=Gt(bt),l=i.data.get(r);return l===void 0&&(l=r(),i.data.set(r,l)),l}},A6=typeof WeakMap=="function"?WeakMap:Map,Ge=0,et=null,_e=null,Ne=0,Ke=0,mn=null,va=!1,Ji=!1,Ah=!1,_r=0,st=0,ya=0,ni=0,Oh=0,Pn=0,eo=0,Ol=null,an=null,Th=!1,jh=0,vc=1/0,yc=null,ba=null,Lt=0,xa=null,to=null,no=0,Ch=0,Mh=null,_x=null,Tl=0,kh=null;function gn(){if((Ge&2)!==0&&Ne!==0)return Ne&-Ne;if($.T!==null){var r=Hi;return r!==0?r:Lh()}return X0()}function Dx(){Pn===0&&(Pn=(Ne&536870912)===0||Ie?H0():536870912);var r=zn.current;return r!==null&&(r.flags|=32),Pn}function vn(r,i,l){(r===et&&(Ke===2||Ke===9)||r.cancelPendingCommit!==null)&&(ro(r,0),wa(r,Ne,Pn,!1)),Yo(r,l),((Ge&2)===0||r!==et)&&(r===et&&((Ge&2)===0&&(ni|=l),st===4&&wa(r,Ne,Pn,!1)),ur(r))}function zx(r,i,l){if((Ge&6)!==0)throw Error(a(327));var c=!l&&(i&124)===0&&(i&r.expiredLanes)===0||Ba(r,i),m=c?j6(r,i):zh(r,i,!0),v=c;do{if(m===0){Ji&&!c&&wa(r,i,0,!1);break}else{if(l=r.current.alternate,v&&!O6(l)){m=zh(r,i,!1),v=!1;continue}if(m===2){if(v=i,r.errorRecoveryDisabledLanes&v)var O=0;else O=r.pendingLanes&-536870913,O=O!==0?O:O&536870912?536870912:0;if(O!==0){i=O;e:{var C=r;m=Ol;var _=C.current.memoizedState.isDehydrated;if(_&&(ro(C,O).flags|=256),O=zh(C,O,!1),O!==2){if(Ah&&!_){C.errorRecoveryDisabledLanes|=v,ni|=v,m=4;break e}v=an,an=m,v!==null&&(an===null?an=v:an.push.apply(an,v))}m=O}if(v=!1,m!==2)continue}}if(m===1){ro(r,0),wa(r,i,0,!0);break}e:{switch(c=r,v=m,v){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:wa(c,i,Pn,!va);break e;case 2:an=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(m=jh+300-re(),10<m)){if(wa(c,i,Pn,!va),Kn(c,0,!0)!==0)break e;c.timeoutHandle=u1(Px.bind(null,c,l,an,yc,Th,i,Pn,ni,eo,va,v,2,-0,0),m);break e}Px(c,l,an,yc,Th,i,Pn,ni,eo,va,v,0,-0,0)}}break}while(!0);ur(r)}function Px(r,i,l,c,m,v,O,C,_,B,Z,ee,I,H){if(r.timeoutHandle=-1,ee=i.subtreeFlags,(ee&8192||(ee&16785408)===16785408)&&(zl={stylesheets:null,count:0,unsuspend:ok},jx(i),ee=uk(),ee!==null)){r.cancelPendingCommit=ee(Ix.bind(null,r,i,v,l,c,m,O,C,_,Z,1,I,H)),wa(r,v,O,!B);return}Ix(r,i,v,l,c,m,O,C,_)}function O6(r){for(var i=r;;){var l=i.tag;if((l===0||l===11||l===15)&&i.flags&16384&&(l=i.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var c=0;c<l.length;c++){var m=l[c],v=m.getSnapshot;m=m.value;try{if(!fn(v(),m))return!1}catch{return!1}}if(l=i.child,i.subtreeFlags&16384&&l!==null)l.return=i,i=l;else{if(i===r)break;for(;i.sibling===null;){if(i.return===null||i.return===r)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function wa(r,i,l,c){i&=~Oh,i&=~ni,r.suspendedLanes|=i,r.pingedLanes&=~i,c&&(r.warmLanes|=i),c=r.expirationTimes;for(var m=i;0<m;){var v=31-mt(m),O=1<<v;c[v]=-1,m&=~O}l!==0&&G0(r,l,i)}function bc(){return(Ge&6)===0?(jl(0),!1):!0}function _h(){if(_e!==null){if(Ke===0)var r=_e.return;else r=_e,Er=Qa=null,Vd(r),Zi=null,vl=0,r=_e;for(;r!==null;)hx(r.alternate,r),r=r.return;_e=null}}function ro(r,i){var l=r.timeoutHandle;l!==-1&&(r.timeoutHandle=-1,H6(l)),l=r.cancelPendingCommit,l!==null&&(r.cancelPendingCommit=null,l()),_h(),et=r,_e=l=xr(r.current,null),Ne=i,Ke=0,mn=null,va=!1,Ji=Ba(r,i),Ah=!1,eo=Pn=Oh=ni=ya=st=0,an=Ol=null,Th=!1,(i&8)!==0&&(i|=i&32);var c=r.entangledLanes;if(c!==0)for(r=r.entanglements,c&=i;0<c;){var m=31-mt(c),v=1<<m;i|=r[m],c&=~v}return _r=i,Iu(),l}function Nx(r,i){Me=null,$.H=oc,i===ul||i===Qu?(i=Wy(),Ke=3):i===Zy?(i=Wy(),Ke=4):Ke=i===Jb?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,mn=i,_e===null&&(st=1,fc(r,Mn(i,r.current)))}function Rx(){var r=$.H;return $.H=oc,r===null?oc:r}function Lx(){var r=$.A;return $.A=E6,r}function Dh(){st=4,va||(Ne&4194048)!==Ne&&zn.current!==null||(Ji=!0),(ya&134217727)===0&&(ni&134217727)===0||et===null||wa(et,Ne,Pn,!1)}function zh(r,i,l){var c=Ge;Ge|=2;var m=Rx(),v=Lx();(et!==r||Ne!==i)&&(yc=null,ro(r,i)),i=!1;var O=st;e:do try{if(Ke!==0&&_e!==null){var C=_e,_=mn;switch(Ke){case 8:_h(),O=6;break e;case 3:case 2:case 9:case 6:zn.current===null&&(i=!0);var B=Ke;if(Ke=0,mn=null,ao(r,C,_,B),l&&Ji){O=0;break e}break;default:B=Ke,Ke=0,mn=null,ao(r,C,_,B)}}T6(),O=st;break}catch(Z){Nx(r,Z)}while(!0);return i&&r.shellSuspendCounter++,Er=Qa=null,Ge=c,$.H=m,$.A=v,_e===null&&(et=null,Ne=0,Iu()),O}function T6(){for(;_e!==null;)$x(_e)}function j6(r,i){var l=Ge;Ge|=2;var c=Rx(),m=Lx();et!==r||Ne!==i?(yc=null,vc=re()+500,ro(r,i)):Ji=Ba(r,i);e:do try{if(Ke!==0&&_e!==null){i=_e;var v=mn;t:switch(Ke){case 1:Ke=0,mn=null,ao(r,i,v,1);break;case 2:case 9:if(Qy(v)){Ke=0,mn=null,Ux(i);break}i=function(){Ke!==2&&Ke!==9||et!==r||(Ke=7),ur(r)},v.then(i,i);break e;case 3:Ke=7;break e;case 4:Ke=5;break e;case 7:Qy(v)?(Ke=0,mn=null,Ux(i)):(Ke=0,mn=null,ao(r,i,v,7));break;case 5:var O=null;switch(_e.tag){case 26:O=_e.memoizedState;case 5:case 27:var C=_e;if(!O||x1(O)){Ke=0,mn=null;var _=C.sibling;if(_!==null)_e=_;else{var B=C.return;B!==null?(_e=B,xc(B)):_e=null}break t}}Ke=0,mn=null,ao(r,i,v,5);break;case 6:Ke=0,mn=null,ao(r,i,v,6);break;case 8:_h(),st=6;break e;default:throw Error(a(462))}}C6();break}catch(Z){Nx(r,Z)}while(!0);return Er=Qa=null,$.H=c,$.A=m,Ge=l,_e!==null?0:(et=null,Ne=0,Iu(),st)}function C6(){for(;_e!==null&&!V();)$x(_e)}function $x(r){var i=fx(r.alternate,r,_r);r.memoizedProps=r.pendingProps,i===null?xc(r):_e=i}function Ux(r){var i=r,l=i.alternate;switch(i.tag){case 15:case 0:i=ix(l,i,i.pendingProps,i.type,void 0,Ne);break;case 11:i=ix(l,i,i.pendingProps,i.type.render,i.ref,Ne);break;case 5:Vd(i);default:hx(l,i),i=_e=By(i,_r),i=fx(l,i,_r)}r.memoizedProps=r.pendingProps,i===null?xc(r):_e=i}function ao(r,i,l,c){Er=Qa=null,Vd(i),Zi=null,vl=0;var m=i.return;try{if(v6(r,m,i,l,Ne)){st=1,fc(r,Mn(l,r.current)),_e=null;return}}catch(v){if(m!==null)throw _e=m,v;st=1,fc(r,Mn(l,r.current)),_e=null;return}i.flags&32768?(Ie||c===1?r=!0:Ji||(Ne&536870912)!==0?r=!1:(va=r=!0,(c===2||c===9||c===3||c===6)&&(c=zn.current,c!==null&&c.tag===13&&(c.flags|=16384))),Bx(i,r)):xc(i)}function xc(r){var i=r;do{if((i.flags&32768)!==0){Bx(i,va);return}r=i.return;var l=b6(i.alternate,i,_r);if(l!==null){_e=l;return}if(i=i.sibling,i!==null){_e=i;return}_e=i=r}while(i!==null);st===0&&(st=5)}function Bx(r,i){do{var l=x6(r.alternate,r);if(l!==null){l.flags&=32767,_e=l;return}if(l=r.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!i&&(r=r.sibling,r!==null)){_e=r;return}_e=r=l}while(r!==null);st=6,_e=null}function Ix(r,i,l,c,m,v,O,C,_){r.cancelPendingCommit=null;do wc();while(Lt!==0);if((Ge&6)!==0)throw Error(a(327));if(i!==null){if(i===r.current)throw Error(a(177));if(v=i.lanes|i.childLanes,v|=Ed,oM(r,l,v,O,C,_),r===et&&(_e=et=null,Ne=0),to=i,xa=r,no=l,Ch=v,Mh=m,_x=c,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(r.callbackNode=null,r.callbackPriority=0,D6(Ce,function(){return Kx(),null})):(r.callbackNode=null,r.callbackPriority=0),c=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||c){c=$.T,$.T=null,m=X.p,X.p=2,O=Ge,Ge|=4;try{w6(r,i,l)}finally{Ge=O,X.p=m,$.T=c}}Lt=1,qx(),Hx(),Yx()}}function qx(){if(Lt===1){Lt=0;var r=xa,i=to,l=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||l){l=$.T,$.T=null;var c=X.p;X.p=2;var m=Ge;Ge|=4;try{Ax(i,r);var v=Gh,O=ky(r.containerInfo),C=v.focusedElem,_=v.selectionRange;if(O!==C&&C&&C.ownerDocument&&My(C.ownerDocument.documentElement,C)){if(_!==null&&yd(C)){var B=_.start,Z=_.end;if(Z===void 0&&(Z=B),"selectionStart"in C)C.selectionStart=B,C.selectionEnd=Math.min(Z,C.value.length);else{var ee=C.ownerDocument||document,I=ee&&ee.defaultView||window;if(I.getSelection){var H=I.getSelection(),Ee=C.textContent.length,be=Math.min(_.start,Ee),Qe=_.end===void 0?be:Math.min(_.end,Ee);!H.extend&&be>Qe&&(O=Qe,Qe=be,be=O);var R=Cy(C,be),z=Cy(C,Qe);if(R&&z&&(H.rangeCount!==1||H.anchorNode!==R.node||H.anchorOffset!==R.offset||H.focusNode!==z.node||H.focusOffset!==z.offset)){var U=ee.createRange();U.setStart(R.node,R.offset),H.removeAllRanges(),be>Qe?(H.addRange(U),H.extend(z.node,z.offset)):(U.setEnd(z.node,z.offset),H.addRange(U))}}}}for(ee=[],H=C;H=H.parentNode;)H.nodeType===1&&ee.push({element:H,left:H.scrollLeft,top:H.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<ee.length;C++){var F=ee[C];F.element.scrollLeft=F.left,F.element.scrollTop=F.top}}zc=!!Yh,Gh=Yh=null}finally{Ge=m,X.p=c,$.T=l}}r.current=i,Lt=2}}function Hx(){if(Lt===2){Lt=0;var r=xa,i=to,l=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||l){l=$.T,$.T=null;var c=X.p;X.p=2;var m=Ge;Ge|=4;try{xx(r,i.alternate,i)}finally{Ge=m,X.p=c,$.T=l}}Lt=3}}function Yx(){if(Lt===4||Lt===3){Lt=0,ie();var r=xa,i=to,l=no,c=_x;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?Lt=5:(Lt=0,to=xa=null,Gx(r,r.pendingLanes));var m=r.pendingLanes;if(m===0&&(ba=null),Ff(l),i=i.stateNode,Pe&&typeof Pe.onCommitFiberRoot=="function")try{Pe.onCommitFiberRoot(Ye,i,void 0,(i.current.flags&128)===128)}catch{}if(c!==null){i=$.T,m=X.p,X.p=2,$.T=null;try{for(var v=r.onRecoverableError,O=0;O<c.length;O++){var C=c[O];v(C.value,{componentStack:C.stack})}}finally{$.T=i,X.p=m}}(no&3)!==0&&wc(),ur(r),m=r.pendingLanes,(l&4194090)!==0&&(m&42)!==0?r===kh?Tl++:(Tl=0,kh=r):Tl=0,jl(0)}}function Gx(r,i){(r.pooledCacheLanes&=i)===0&&(i=r.pooledCache,i!=null&&(r.pooledCache=null,ol(i)))}function wc(r){return qx(),Hx(),Yx(),Kx()}function Kx(){if(Lt!==5)return!1;var r=xa,i=Ch;Ch=0;var l=Ff(no),c=$.T,m=X.p;try{X.p=32>l?32:l,$.T=null,l=Mh,Mh=null;var v=xa,O=no;if(Lt=0,to=xa=null,no=0,(Ge&6)!==0)throw Error(a(331));var C=Ge;if(Ge|=4,Mx(v.current),Tx(v,v.current,O,l),Ge=C,jl(0,!1),Pe&&typeof Pe.onPostCommitFiberRoot=="function")try{Pe.onPostCommitFiberRoot(Ye,v)}catch{}return!0}finally{X.p=m,$.T=c,Gx(r,i)}}function Xx(r,i,l){i=Mn(l,i),i=uh(r.stateNode,i,2),r=sa(r,i,2),r!==null&&(Yo(r,2),ur(r))}function Fe(r,i,l){if(r.tag===3)Xx(r,r,l);else for(;i!==null;){if(i.tag===3){Xx(i,r,l);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(ba===null||!ba.has(c))){r=Mn(l,r),l=Fb(2),c=sa(i,l,2),c!==null&&(Wb(l,c,i,r),Yo(c,2),ur(c));break}}i=i.return}}function Ph(r,i,l){var c=r.pingCache;if(c===null){c=r.pingCache=new A6;var m=new Set;c.set(i,m)}else m=c.get(i),m===void 0&&(m=new Set,c.set(i,m));m.has(l)||(Ah=!0,m.add(l),r=M6.bind(null,r,i,l),i.then(r,r))}function M6(r,i,l){var c=r.pingCache;c!==null&&c.delete(i),r.pingedLanes|=r.suspendedLanes&l,r.warmLanes&=~l,et===r&&(Ne&l)===l&&(st===4||st===3&&(Ne&62914560)===Ne&&300>re()-jh?(Ge&2)===0&&ro(r,0):Oh|=l,eo===Ne&&(eo=0)),ur(r)}function Vx(r,i){i===0&&(i=Y0()),r=Ui(r,i),r!==null&&(Yo(r,i),ur(r))}function k6(r){var i=r.memoizedState,l=0;i!==null&&(l=i.retryLane),Vx(r,l)}function _6(r,i){var l=0;switch(r.tag){case 13:var c=r.stateNode,m=r.memoizedState;m!==null&&(l=m.retryLane);break;case 19:c=r.stateNode;break;case 22:c=r.stateNode._retryCache;break;default:throw Error(a(314))}c!==null&&c.delete(i),Vx(r,l)}function D6(r,i){return K(r,i)}var Sc=null,io=null,Nh=!1,Ec=!1,Rh=!1,ri=0;function ur(r){r!==io&&r.next===null&&(io===null?Sc=io=r:io=io.next=r),Ec=!0,Nh||(Nh=!0,P6())}function jl(r,i){if(!Rh&&Ec){Rh=!0;do for(var l=!1,c=Sc;c!==null;){if(r!==0){var m=c.pendingLanes;if(m===0)var v=0;else{var O=c.suspendedLanes,C=c.pingedLanes;v=(1<<31-mt(42|r)+1)-1,v&=m&~(O&~C),v=v&201326741?v&201326741|1:v?v|2:0}v!==0&&(l=!0,Wx(c,v))}else v=Ne,v=Kn(c,c===et?v:0,c.cancelPendingCommit!==null||c.timeoutHandle!==-1),(v&3)===0||Ba(c,v)||(l=!0,Wx(c,v));c=c.next}while(l);Rh=!1}}function z6(){Zx()}function Zx(){Ec=Nh=!1;var r=0;ri!==0&&(q6()&&(r=ri),ri=0);for(var i=re(),l=null,c=Sc;c!==null;){var m=c.next,v=Qx(c,i);v===0?(c.next=null,l===null?Sc=m:l.next=m,m===null&&(io=l)):(l=c,(r!==0||(v&3)!==0)&&(Ec=!0)),c=m}jl(r)}function Qx(r,i){for(var l=r.suspendedLanes,c=r.pingedLanes,m=r.expirationTimes,v=r.pendingLanes&-62914561;0<v;){var O=31-mt(v),C=1<<O,_=m[O];_===-1?((C&l)===0||(C&c)!==0)&&(m[O]=Ho(C,i)):_<=i&&(r.expiredLanes|=C),v&=~C}if(i=et,l=Ne,l=Kn(r,r===i?l:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),c=r.callbackNode,l===0||r===i&&(Ke===2||Ke===9)||r.cancelPendingCommit!==null)return c!==null&&c!==null&&ne(c),r.callbackNode=null,r.callbackPriority=0;if((l&3)===0||Ba(r,l)){if(i=l&-l,i===r.callbackPriority)return i;switch(c!==null&&ne(c),Ff(l)){case 2:case 8:l=he;break;case 32:l=Ce;break;case 268435456:l=ze;break;default:l=Ce}return c=Fx.bind(null,r),l=K(l,c),r.callbackPriority=i,r.callbackNode=l,i}return c!==null&&c!==null&&ne(c),r.callbackPriority=2,r.callbackNode=null,2}function Fx(r,i){if(Lt!==0&&Lt!==5)return r.callbackNode=null,r.callbackPriority=0,null;var l=r.callbackNode;if(wc()&&r.callbackNode!==l)return null;var c=Ne;return c=Kn(r,r===et?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),c===0?null:(zx(r,c,i),Qx(r,re()),r.callbackNode!=null&&r.callbackNode===l?Fx.bind(null,r):null)}function Wx(r,i){if(wc())return null;zx(r,i,!0)}function P6(){Y6(function(){(Ge&6)!==0?K(de,z6):Zx()})}function Lh(){return ri===0&&(ri=H0()),ri}function Jx(r){return r==null||typeof r=="symbol"||typeof r=="boolean"?null:typeof r=="function"?r:Pu(""+r)}function e1(r,i){var l=i.ownerDocument.createElement("input");return l.name=i.name,l.value=i.value,r.id&&l.setAttribute("form",r.id),i.parentNode.insertBefore(l,i),r=new FormData(r),l.parentNode.removeChild(l),r}function N6(r,i,l,c,m){if(i==="submit"&&l&&l.stateNode===m){var v=Jx((m[en]||null).action),O=c.submitter;O&&(i=(i=O[en]||null)?Jx(i.formAction):O.getAttribute("formAction"),i!==null&&(v=i,O=null));var C=new $u("action","action",null,c,m);r.push({event:C,listeners:[{instance:null,listener:function(){if(c.defaultPrevented){if(ri!==0){var _=O?e1(m,O):new FormData(m);rh(l,{pending:!0,data:_,method:m.method,action:v},null,_)}}else typeof v=="function"&&(C.preventDefault(),_=O?e1(m,O):new FormData(m),rh(l,{pending:!0,data:_,method:m.method,action:v},v,_))},currentTarget:m}]})}}for(var $h=0;$h<Sd.length;$h++){var Uh=Sd[$h],R6=Uh.toLowerCase(),L6=Uh[0].toUpperCase()+Uh.slice(1);Xn(R6,"on"+L6)}Xn(zy,"onAnimationEnd"),Xn(Py,"onAnimationIteration"),Xn(Ny,"onAnimationStart"),Xn("dblclick","onDoubleClick"),Xn("focusin","onFocus"),Xn("focusout","onBlur"),Xn(e6,"onTransitionRun"),Xn(t6,"onTransitionStart"),Xn(n6,"onTransitionCancel"),Xn(Ry,"onTransitionEnd"),Mi("onMouseEnter",["mouseout","mouseover"]),Mi("onMouseLeave",["mouseout","mouseover"]),Mi("onPointerEnter",["pointerout","pointerover"]),Mi("onPointerLeave",["pointerout","pointerover"]),Ia("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ia("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ia("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ia("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ia("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ia("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Cl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),$6=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Cl));function t1(r,i){i=(i&4)!==0;for(var l=0;l<r.length;l++){var c=r[l],m=c.event;c=c.listeners;e:{var v=void 0;if(i)for(var O=c.length-1;0<=O;O--){var C=c[O],_=C.instance,B=C.currentTarget;if(C=C.listener,_!==v&&m.isPropagationStopped())break e;v=C,m.currentTarget=B;try{v(m)}catch(Z){sc(Z)}m.currentTarget=null,v=_}else for(O=0;O<c.length;O++){if(C=c[O],_=C.instance,B=C.currentTarget,C=C.listener,_!==v&&m.isPropagationStopped())break e;v=C,m.currentTarget=B;try{v(m)}catch(Z){sc(Z)}m.currentTarget=null,v=_}}}}function De(r,i){var l=i[Wf];l===void 0&&(l=i[Wf]=new Set);var c=r+"__bubble";l.has(c)||(n1(i,r,2,!1),l.add(c))}function Bh(r,i,l){var c=0;i&&(c|=4),n1(l,r,c,i)}var Ac="_reactListening"+Math.random().toString(36).slice(2);function Ih(r){if(!r[Ac]){r[Ac]=!0,Z0.forEach(function(l){l!=="selectionchange"&&($6.has(l)||Bh(l,!1,r),Bh(l,!0,r))});var i=r.nodeType===9?r:r.ownerDocument;i===null||i[Ac]||(i[Ac]=!0,Bh("selectionchange",!1,i))}}function n1(r,i,l,c){switch(T1(i)){case 2:var m=fk;break;case 8:m=dk;break;default:m=tp}l=m.bind(null,i,l,r),m=void 0,!cd||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(m=!0),c?m!==void 0?r.addEventListener(i,l,{capture:!0,passive:m}):r.addEventListener(i,l,!0):m!==void 0?r.addEventListener(i,l,{passive:m}):r.addEventListener(i,l,!1)}function qh(r,i,l,c,m){var v=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var O=c.tag;if(O===3||O===4){var C=c.stateNode.containerInfo;if(C===m)break;if(O===4)for(O=c.return;O!==null;){var _=O.tag;if((_===3||_===4)&&O.stateNode.containerInfo===m)return;O=O.return}for(;C!==null;){if(O=Ti(C),O===null)return;if(_=O.tag,_===5||_===6||_===26||_===27){c=v=O;continue e}C=C.parentNode}}c=c.return}cy(function(){var B=v,Z=ld(l),ee=[];e:{var I=Ly.get(r);if(I!==void 0){var H=$u,Ee=r;switch(r){case"keypress":if(Ru(l)===0)break e;case"keydown":case"keyup":H=DM;break;case"focusin":Ee="focus",H=hd;break;case"focusout":Ee="blur",H=hd;break;case"beforeblur":case"afterblur":H=hd;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":H=dy;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":H=xM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":H=NM;break;case zy:case Py:case Ny:H=EM;break;case Ry:H=LM;break;case"scroll":case"scrollend":H=yM;break;case"wheel":H=UM;break;case"copy":case"cut":case"paste":H=OM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":H=py;break;case"toggle":case"beforetoggle":H=IM}var be=(i&4)!==0,Qe=!be&&(r==="scroll"||r==="scrollend"),R=be?I!==null?I+"Capture":null:I;be=[];for(var z=B,U;z!==null;){var F=z;if(U=F.stateNode,F=F.tag,F!==5&&F!==26&&F!==27||U===null||R===null||(F=Xo(z,R),F!=null&&be.push(Ml(z,F,U))),Qe)break;z=z.return}0<be.length&&(I=new H(I,Ee,null,l,Z),ee.push({event:I,listeners:be}))}}if((i&7)===0){e:{if(I=r==="mouseover"||r==="pointerover",H=r==="mouseout"||r==="pointerout",I&&l!==od&&(Ee=l.relatedTarget||l.fromElement)&&(Ti(Ee)||Ee[Oi]))break e;if((H||I)&&(I=Z.window===Z?Z:(I=Z.ownerDocument)?I.defaultView||I.parentWindow:window,H?(Ee=l.relatedTarget||l.toElement,H=B,Ee=Ee?Ti(Ee):null,Ee!==null&&(Qe=u(Ee),be=Ee.tag,Ee!==Qe||be!==5&&be!==27&&be!==6)&&(Ee=null)):(H=null,Ee=B),H!==Ee)){if(be=dy,F="onMouseLeave",R="onMouseEnter",z="mouse",(r==="pointerout"||r==="pointerover")&&(be=py,F="onPointerLeave",R="onPointerEnter",z="pointer"),Qe=H==null?I:Ko(H),U=Ee==null?I:Ko(Ee),I=new be(F,z+"leave",H,l,Z),I.target=Qe,I.relatedTarget=U,F=null,Ti(Z)===B&&(be=new be(R,z+"enter",Ee,l,Z),be.target=U,be.relatedTarget=Qe,F=be),Qe=F,H&&Ee)t:{for(be=H,R=Ee,z=0,U=be;U;U=oo(U))z++;for(U=0,F=R;F;F=oo(F))U++;for(;0<z-U;)be=oo(be),z--;for(;0<U-z;)R=oo(R),U--;for(;z--;){if(be===R||R!==null&&be===R.alternate)break t;be=oo(be),R=oo(R)}be=null}else be=null;H!==null&&r1(ee,I,H,be,!1),Ee!==null&&Qe!==null&&r1(ee,Qe,Ee,be,!0)}}e:{if(I=B?Ko(B):window,H=I.nodeName&&I.nodeName.toLowerCase(),H==="select"||H==="input"&&I.type==="file")var se=Sy;else if(xy(I))if(Ey)se=FM;else{se=ZM;var ke=VM}else H=I.nodeName,!H||H.toLowerCase()!=="input"||I.type!=="checkbox"&&I.type!=="radio"?B&&id(B.elementType)&&(se=Sy):se=QM;if(se&&(se=se(r,B))){wy(ee,se,l,Z);break e}ke&&ke(r,I,B),r==="focusout"&&B&&I.type==="number"&&B.memoizedProps.value!=null&&ad(I,"number",I.value)}switch(ke=B?Ko(B):window,r){case"focusin":(xy(ke)||ke.contentEditable==="true")&&(Ri=ke,bd=B,tl=null);break;case"focusout":tl=bd=Ri=null;break;case"mousedown":xd=!0;break;case"contextmenu":case"mouseup":case"dragend":xd=!1,_y(ee,l,Z);break;case"selectionchange":if(JM)break;case"keydown":case"keyup":_y(ee,l,Z)}var pe;if(md)e:{switch(r){case"compositionstart":var xe="onCompositionStart";break e;case"compositionend":xe="onCompositionEnd";break e;case"compositionupdate":xe="onCompositionUpdate";break e}xe=void 0}else Ni?yy(r,l)&&(xe="onCompositionEnd"):r==="keydown"&&l.keyCode===229&&(xe="onCompositionStart");xe&&(my&&l.locale!=="ko"&&(Ni||xe!=="onCompositionStart"?xe==="onCompositionEnd"&&Ni&&(pe=sy()):(oa=Z,sd="value"in oa?oa.value:oa.textContent,Ni=!0)),ke=Oc(B,xe),0<ke.length&&(xe=new hy(xe,r,null,l,Z),ee.push({event:xe,listeners:ke}),pe?xe.data=pe:(pe=by(l),pe!==null&&(xe.data=pe)))),(pe=HM?YM(r,l):GM(r,l))&&(xe=Oc(B,"onBeforeInput"),0<xe.length&&(ke=new hy("onBeforeInput","beforeinput",null,l,Z),ee.push({event:ke,listeners:xe}),ke.data=pe)),N6(ee,r,B,l,Z)}t1(ee,i)})}function Ml(r,i,l){return{instance:r,listener:i,currentTarget:l}}function Oc(r,i){for(var l=i+"Capture",c=[];r!==null;){var m=r,v=m.stateNode;if(m=m.tag,m!==5&&m!==26&&m!==27||v===null||(m=Xo(r,l),m!=null&&c.unshift(Ml(r,m,v)),m=Xo(r,i),m!=null&&c.push(Ml(r,m,v))),r.tag===3)return c;r=r.return}return[]}function oo(r){if(r===null)return null;do r=r.return;while(r&&r.tag!==5&&r.tag!==27);return r||null}function r1(r,i,l,c,m){for(var v=i._reactName,O=[];l!==null&&l!==c;){var C=l,_=C.alternate,B=C.stateNode;if(C=C.tag,_!==null&&_===c)break;C!==5&&C!==26&&C!==27||B===null||(_=B,m?(B=Xo(l,v),B!=null&&O.unshift(Ml(l,B,_))):m||(B=Xo(l,v),B!=null&&O.push(Ml(l,B,_)))),l=l.return}O.length!==0&&r.push({event:i,listeners:O})}var U6=/\r\n?/g,B6=/\u0000|\uFFFD/g;function a1(r){return(typeof r=="string"?r:""+r).replace(U6,`
`).replace(B6,"")}function i1(r,i){return i=a1(i),a1(r)===i}function Tc(){}function Ze(r,i,l,c,m,v){switch(l){case"children":typeof c=="string"?i==="body"||i==="textarea"&&c===""||Di(r,c):(typeof c=="number"||typeof c=="bigint")&&i!=="body"&&Di(r,""+c);break;case"className":_u(r,"class",c);break;case"tabIndex":_u(r,"tabindex",c);break;case"dir":case"role":case"viewBox":case"width":case"height":_u(r,l,c);break;case"style":ly(r,c,v);break;case"data":if(i!=="object"){_u(r,"data",c);break}case"src":case"href":if(c===""&&(i!=="a"||l!=="href")){r.removeAttribute(l);break}if(c==null||typeof c=="function"||typeof c=="symbol"||typeof c=="boolean"){r.removeAttribute(l);break}c=Pu(""+c),r.setAttribute(l,c);break;case"action":case"formAction":if(typeof c=="function"){r.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof v=="function"&&(l==="formAction"?(i!=="input"&&Ze(r,i,"name",m.name,m,null),Ze(r,i,"formEncType",m.formEncType,m,null),Ze(r,i,"formMethod",m.formMethod,m,null),Ze(r,i,"formTarget",m.formTarget,m,null)):(Ze(r,i,"encType",m.encType,m,null),Ze(r,i,"method",m.method,m,null),Ze(r,i,"target",m.target,m,null)));if(c==null||typeof c=="symbol"||typeof c=="boolean"){r.removeAttribute(l);break}c=Pu(""+c),r.setAttribute(l,c);break;case"onClick":c!=null&&(r.onclick=Tc);break;case"onScroll":c!=null&&De("scroll",r);break;case"onScrollEnd":c!=null&&De("scrollend",r);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(a(61));if(l=c.__html,l!=null){if(m.children!=null)throw Error(a(60));r.innerHTML=l}}break;case"multiple":r.multiple=c&&typeof c!="function"&&typeof c!="symbol";break;case"muted":r.muted=c&&typeof c!="function"&&typeof c!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(c==null||typeof c=="function"||typeof c=="boolean"||typeof c=="symbol"){r.removeAttribute("xlink:href");break}l=Pu(""+c),r.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":c!=null&&typeof c!="function"&&typeof c!="symbol"?r.setAttribute(l,""+c):r.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":c&&typeof c!="function"&&typeof c!="symbol"?r.setAttribute(l,""):r.removeAttribute(l);break;case"capture":case"download":c===!0?r.setAttribute(l,""):c!==!1&&c!=null&&typeof c!="function"&&typeof c!="symbol"?r.setAttribute(l,c):r.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":c!=null&&typeof c!="function"&&typeof c!="symbol"&&!isNaN(c)&&1<=c?r.setAttribute(l,c):r.removeAttribute(l);break;case"rowSpan":case"start":c==null||typeof c=="function"||typeof c=="symbol"||isNaN(c)?r.removeAttribute(l):r.setAttribute(l,c);break;case"popover":De("beforetoggle",r),De("toggle",r),ku(r,"popover",c);break;case"xlinkActuate":yr(r,"http://www.w3.org/1999/xlink","xlink:actuate",c);break;case"xlinkArcrole":yr(r,"http://www.w3.org/1999/xlink","xlink:arcrole",c);break;case"xlinkRole":yr(r,"http://www.w3.org/1999/xlink","xlink:role",c);break;case"xlinkShow":yr(r,"http://www.w3.org/1999/xlink","xlink:show",c);break;case"xlinkTitle":yr(r,"http://www.w3.org/1999/xlink","xlink:title",c);break;case"xlinkType":yr(r,"http://www.w3.org/1999/xlink","xlink:type",c);break;case"xmlBase":yr(r,"http://www.w3.org/XML/1998/namespace","xml:base",c);break;case"xmlLang":yr(r,"http://www.w3.org/XML/1998/namespace","xml:lang",c);break;case"xmlSpace":yr(r,"http://www.w3.org/XML/1998/namespace","xml:space",c);break;case"is":ku(r,"is",c);break;case"innerText":case"textContent":break;default:(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")&&(l=gM.get(l)||l,ku(r,l,c))}}function Hh(r,i,l,c,m,v){switch(l){case"style":ly(r,c,v);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(a(61));if(l=c.__html,l!=null){if(m.children!=null)throw Error(a(60));r.innerHTML=l}}break;case"children":typeof c=="string"?Di(r,c):(typeof c=="number"||typeof c=="bigint")&&Di(r,""+c);break;case"onScroll":c!=null&&De("scroll",r);break;case"onScrollEnd":c!=null&&De("scrollend",r);break;case"onClick":c!=null&&(r.onclick=Tc);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Q0.hasOwnProperty(l))e:{if(l[0]==="o"&&l[1]==="n"&&(m=l.endsWith("Capture"),i=l.slice(2,m?l.length-7:void 0),v=r[en]||null,v=v!=null?v[l]:null,typeof v=="function"&&r.removeEventListener(i,v,m),typeof c=="function")){typeof v!="function"&&v!==null&&(l in r?r[l]=null:r.hasAttribute(l)&&r.removeAttribute(l)),r.addEventListener(i,c,m);break e}l in r?r[l]=c:c===!0?r.setAttribute(l,""):ku(r,l,c)}}}function $t(r,i,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":De("error",r),De("load",r);var c=!1,m=!1,v;for(v in l)if(l.hasOwnProperty(v)){var O=l[v];if(O!=null)switch(v){case"src":c=!0;break;case"srcSet":m=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Ze(r,i,v,O,l,null)}}m&&Ze(r,i,"srcSet",l.srcSet,l,null),c&&Ze(r,i,"src",l.src,l,null);return;case"input":De("invalid",r);var C=v=O=m=null,_=null,B=null;for(c in l)if(l.hasOwnProperty(c)){var Z=l[c];if(Z!=null)switch(c){case"name":m=Z;break;case"type":O=Z;break;case"checked":_=Z;break;case"defaultChecked":B=Z;break;case"value":v=Z;break;case"defaultValue":C=Z;break;case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(a(137,i));break;default:Ze(r,i,c,Z,l,null)}}ry(r,v,C,_,B,O,m,!1),Du(r);return;case"select":De("invalid",r),c=O=v=null;for(m in l)if(l.hasOwnProperty(m)&&(C=l[m],C!=null))switch(m){case"value":v=C;break;case"defaultValue":O=C;break;case"multiple":c=C;default:Ze(r,i,m,C,l,null)}i=v,l=O,r.multiple=!!c,i!=null?_i(r,!!c,i,!1):l!=null&&_i(r,!!c,l,!0);return;case"textarea":De("invalid",r),v=m=c=null;for(O in l)if(l.hasOwnProperty(O)&&(C=l[O],C!=null))switch(O){case"value":c=C;break;case"defaultValue":m=C;break;case"children":v=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(a(91));break;default:Ze(r,i,O,C,l,null)}iy(r,c,m,v),Du(r);return;case"option":for(_ in l)if(l.hasOwnProperty(_)&&(c=l[_],c!=null))switch(_){case"selected":r.selected=c&&typeof c!="function"&&typeof c!="symbol";break;default:Ze(r,i,_,c,l,null)}return;case"dialog":De("beforetoggle",r),De("toggle",r),De("cancel",r),De("close",r);break;case"iframe":case"object":De("load",r);break;case"video":case"audio":for(c=0;c<Cl.length;c++)De(Cl[c],r);break;case"image":De("error",r),De("load",r);break;case"details":De("toggle",r);break;case"embed":case"source":case"link":De("error",r),De("load",r);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(B in l)if(l.hasOwnProperty(B)&&(c=l[B],c!=null))switch(B){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Ze(r,i,B,c,l,null)}return;default:if(id(i)){for(Z in l)l.hasOwnProperty(Z)&&(c=l[Z],c!==void 0&&Hh(r,i,Z,c,l,void 0));return}}for(C in l)l.hasOwnProperty(C)&&(c=l[C],c!=null&&Ze(r,i,C,c,l,null))}function I6(r,i,l,c){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var m=null,v=null,O=null,C=null,_=null,B=null,Z=null;for(H in l){var ee=l[H];if(l.hasOwnProperty(H)&&ee!=null)switch(H){case"checked":break;case"value":break;case"defaultValue":_=ee;default:c.hasOwnProperty(H)||Ze(r,i,H,null,c,ee)}}for(var I in c){var H=c[I];if(ee=l[I],c.hasOwnProperty(I)&&(H!=null||ee!=null))switch(I){case"type":v=H;break;case"name":m=H;break;case"checked":B=H;break;case"defaultChecked":Z=H;break;case"value":O=H;break;case"defaultValue":C=H;break;case"children":case"dangerouslySetInnerHTML":if(H!=null)throw Error(a(137,i));break;default:H!==ee&&Ze(r,i,I,H,c,ee)}}rd(r,O,C,_,B,Z,v,m);return;case"select":H=O=C=I=null;for(v in l)if(_=l[v],l.hasOwnProperty(v)&&_!=null)switch(v){case"value":break;case"multiple":H=_;default:c.hasOwnProperty(v)||Ze(r,i,v,null,c,_)}for(m in c)if(v=c[m],_=l[m],c.hasOwnProperty(m)&&(v!=null||_!=null))switch(m){case"value":I=v;break;case"defaultValue":C=v;break;case"multiple":O=v;default:v!==_&&Ze(r,i,m,v,c,_)}i=C,l=O,c=H,I!=null?_i(r,!!l,I,!1):!!c!=!!l&&(i!=null?_i(r,!!l,i,!0):_i(r,!!l,l?[]:"",!1));return;case"textarea":H=I=null;for(C in l)if(m=l[C],l.hasOwnProperty(C)&&m!=null&&!c.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:Ze(r,i,C,null,c,m)}for(O in c)if(m=c[O],v=l[O],c.hasOwnProperty(O)&&(m!=null||v!=null))switch(O){case"value":I=m;break;case"defaultValue":H=m;break;case"children":break;case"dangerouslySetInnerHTML":if(m!=null)throw Error(a(91));break;default:m!==v&&Ze(r,i,O,m,c,v)}ay(r,I,H);return;case"option":for(var Ee in l)if(I=l[Ee],l.hasOwnProperty(Ee)&&I!=null&&!c.hasOwnProperty(Ee))switch(Ee){case"selected":r.selected=!1;break;default:Ze(r,i,Ee,null,c,I)}for(_ in c)if(I=c[_],H=l[_],c.hasOwnProperty(_)&&I!==H&&(I!=null||H!=null))switch(_){case"selected":r.selected=I&&typeof I!="function"&&typeof I!="symbol";break;default:Ze(r,i,_,I,c,H)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var be in l)I=l[be],l.hasOwnProperty(be)&&I!=null&&!c.hasOwnProperty(be)&&Ze(r,i,be,null,c,I);for(B in c)if(I=c[B],H=l[B],c.hasOwnProperty(B)&&I!==H&&(I!=null||H!=null))switch(B){case"children":case"dangerouslySetInnerHTML":if(I!=null)throw Error(a(137,i));break;default:Ze(r,i,B,I,c,H)}return;default:if(id(i)){for(var Qe in l)I=l[Qe],l.hasOwnProperty(Qe)&&I!==void 0&&!c.hasOwnProperty(Qe)&&Hh(r,i,Qe,void 0,c,I);for(Z in c)I=c[Z],H=l[Z],!c.hasOwnProperty(Z)||I===H||I===void 0&&H===void 0||Hh(r,i,Z,I,c,H);return}}for(var R in l)I=l[R],l.hasOwnProperty(R)&&I!=null&&!c.hasOwnProperty(R)&&Ze(r,i,R,null,c,I);for(ee in c)I=c[ee],H=l[ee],!c.hasOwnProperty(ee)||I===H||I==null&&H==null||Ze(r,i,ee,I,c,H)}var Yh=null,Gh=null;function jc(r){return r.nodeType===9?r:r.ownerDocument}function o1(r){switch(r){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function l1(r,i){if(r===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return r===1&&i==="foreignObject"?0:r}function Kh(r,i){return r==="textarea"||r==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Xh=null;function q6(){var r=window.event;return r&&r.type==="popstate"?r===Xh?!1:(Xh=r,!0):(Xh=null,!1)}var u1=typeof setTimeout=="function"?setTimeout:void 0,H6=typeof clearTimeout=="function"?clearTimeout:void 0,c1=typeof Promise=="function"?Promise:void 0,Y6=typeof queueMicrotask=="function"?queueMicrotask:typeof c1<"u"?function(r){return c1.resolve(null).then(r).catch(G6)}:u1;function G6(r){setTimeout(function(){throw r})}function Sa(r){return r==="head"}function s1(r,i){var l=i,c=0,m=0;do{var v=l.nextSibling;if(r.removeChild(l),v&&v.nodeType===8)if(l=v.data,l==="/$"){if(0<c&&8>c){l=c;var O=r.ownerDocument;if(l&1&&kl(O.documentElement),l&2&&kl(O.body),l&4)for(l=O.head,kl(l),O=l.firstChild;O;){var C=O.nextSibling,_=O.nodeName;O[Go]||_==="SCRIPT"||_==="STYLE"||_==="LINK"&&O.rel.toLowerCase()==="stylesheet"||l.removeChild(O),O=C}}if(m===0){r.removeChild(v),$l(i);return}m--}else l==="$"||l==="$?"||l==="$!"?m++:c=l.charCodeAt(0)-48;else c=0;l=v}while(l);$l(i)}function Vh(r){var i=r.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var l=i;switch(i=i.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":Vh(l),Jf(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}r.removeChild(l)}}function K6(r,i,l,c){for(;r.nodeType===1;){var m=l;if(r.nodeName.toLowerCase()!==i.toLowerCase()){if(!c&&(r.nodeName!=="INPUT"||r.type!=="hidden"))break}else if(c){if(!r[Go])switch(i){case"meta":if(!r.hasAttribute("itemprop"))break;return r;case"link":if(v=r.getAttribute("rel"),v==="stylesheet"&&r.hasAttribute("data-precedence"))break;if(v!==m.rel||r.getAttribute("href")!==(m.href==null||m.href===""?null:m.href)||r.getAttribute("crossorigin")!==(m.crossOrigin==null?null:m.crossOrigin)||r.getAttribute("title")!==(m.title==null?null:m.title))break;return r;case"style":if(r.hasAttribute("data-precedence"))break;return r;case"script":if(v=r.getAttribute("src"),(v!==(m.src==null?null:m.src)||r.getAttribute("type")!==(m.type==null?null:m.type)||r.getAttribute("crossorigin")!==(m.crossOrigin==null?null:m.crossOrigin))&&v&&r.hasAttribute("async")&&!r.hasAttribute("itemprop"))break;return r;default:return r}}else if(i==="input"&&r.type==="hidden"){var v=m.name==null?null:""+m.name;if(m.type==="hidden"&&r.getAttribute("name")===v)return r}else return r;if(r=Zn(r.nextSibling),r===null)break}return null}function X6(r,i,l){if(i==="")return null;for(;r.nodeType!==3;)if((r.nodeType!==1||r.nodeName!=="INPUT"||r.type!=="hidden")&&!l||(r=Zn(r.nextSibling),r===null))return null;return r}function Zh(r){return r.data==="$!"||r.data==="$?"&&r.ownerDocument.readyState==="complete"}function V6(r,i){var l=r.ownerDocument;if(r.data!=="$?"||l.readyState==="complete")i();else{var c=function(){i(),l.removeEventListener("DOMContentLoaded",c)};l.addEventListener("DOMContentLoaded",c),r._reactRetry=c}}function Zn(r){for(;r!=null;r=r.nextSibling){var i=r.nodeType;if(i===1||i===3)break;if(i===8){if(i=r.data,i==="$"||i==="$!"||i==="$?"||i==="F!"||i==="F")break;if(i==="/$")return null}}return r}var Qh=null;function f1(r){r=r.previousSibling;for(var i=0;r;){if(r.nodeType===8){var l=r.data;if(l==="$"||l==="$!"||l==="$?"){if(i===0)return r;i--}else l==="/$"&&i++}r=r.previousSibling}return null}function d1(r,i,l){switch(i=jc(l),r){case"html":if(r=i.documentElement,!r)throw Error(a(452));return r;case"head":if(r=i.head,!r)throw Error(a(453));return r;case"body":if(r=i.body,!r)throw Error(a(454));return r;default:throw Error(a(451))}}function kl(r){for(var i=r.attributes;i.length;)r.removeAttributeNode(i[0]);Jf(r)}var Nn=new Map,h1=new Set;function Cc(r){return typeof r.getRootNode=="function"?r.getRootNode():r.nodeType===9?r:r.ownerDocument}var Dr=X.d;X.d={f:Z6,r:Q6,D:F6,C:W6,L:J6,m:ek,X:nk,S:tk,M:rk};function Z6(){var r=Dr.f(),i=bc();return r||i}function Q6(r){var i=ji(r);i!==null&&i.tag===5&&i.type==="form"?zb(i):Dr.r(r)}var lo=typeof document>"u"?null:document;function p1(r,i,l){var c=lo;if(c&&typeof i=="string"&&i){var m=Cn(i);m='link[rel="'+r+'"][href="'+m+'"]',typeof l=="string"&&(m+='[crossorigin="'+l+'"]'),h1.has(m)||(h1.add(m),r={rel:r,crossOrigin:l,href:i},c.querySelector(m)===null&&(i=c.createElement("link"),$t(i,"link",r),Tt(i),c.head.appendChild(i)))}}function F6(r){Dr.D(r),p1("dns-prefetch",r,null)}function W6(r,i){Dr.C(r,i),p1("preconnect",r,i)}function J6(r,i,l){Dr.L(r,i,l);var c=lo;if(c&&r&&i){var m='link[rel="preload"][as="'+Cn(i)+'"]';i==="image"&&l&&l.imageSrcSet?(m+='[imagesrcset="'+Cn(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(m+='[imagesizes="'+Cn(l.imageSizes)+'"]')):m+='[href="'+Cn(r)+'"]';var v=m;switch(i){case"style":v=uo(r);break;case"script":v=co(r)}Nn.has(v)||(r=p({rel:"preload",href:i==="image"&&l&&l.imageSrcSet?void 0:r,as:i},l),Nn.set(v,r),c.querySelector(m)!==null||i==="style"&&c.querySelector(_l(v))||i==="script"&&c.querySelector(Dl(v))||(i=c.createElement("link"),$t(i,"link",r),Tt(i),c.head.appendChild(i)))}}function ek(r,i){Dr.m(r,i);var l=lo;if(l&&r){var c=i&&typeof i.as=="string"?i.as:"script",m='link[rel="modulepreload"][as="'+Cn(c)+'"][href="'+Cn(r)+'"]',v=m;switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":v=co(r)}if(!Nn.has(v)&&(r=p({rel:"modulepreload",href:r},i),Nn.set(v,r),l.querySelector(m)===null)){switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(Dl(v)))return}c=l.createElement("link"),$t(c,"link",r),Tt(c),l.head.appendChild(c)}}}function tk(r,i,l){Dr.S(r,i,l);var c=lo;if(c&&r){var m=Ci(c).hoistableStyles,v=uo(r);i=i||"default";var O=m.get(v);if(!O){var C={loading:0,preload:null};if(O=c.querySelector(_l(v)))C.loading=5;else{r=p({rel:"stylesheet",href:r,"data-precedence":i},l),(l=Nn.get(v))&&Fh(r,l);var _=O=c.createElement("link");Tt(_),$t(_,"link",r),_._p=new Promise(function(B,Z){_.onload=B,_.onerror=Z}),_.addEventListener("load",function(){C.loading|=1}),_.addEventListener("error",function(){C.loading|=2}),C.loading|=4,Mc(O,i,c)}O={type:"stylesheet",instance:O,count:1,state:C},m.set(v,O)}}}function nk(r,i){Dr.X(r,i);var l=lo;if(l&&r){var c=Ci(l).hoistableScripts,m=co(r),v=c.get(m);v||(v=l.querySelector(Dl(m)),v||(r=p({src:r,async:!0},i),(i=Nn.get(m))&&Wh(r,i),v=l.createElement("script"),Tt(v),$t(v,"link",r),l.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},c.set(m,v))}}function rk(r,i){Dr.M(r,i);var l=lo;if(l&&r){var c=Ci(l).hoistableScripts,m=co(r),v=c.get(m);v||(v=l.querySelector(Dl(m)),v||(r=p({src:r,async:!0,type:"module"},i),(i=Nn.get(m))&&Wh(r,i),v=l.createElement("script"),Tt(v),$t(v,"link",r),l.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},c.set(m,v))}}function m1(r,i,l,c){var m=(m=Ht.current)?Cc(m):null;if(!m)throw Error(a(446));switch(r){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(i=uo(l.href),l=Ci(m).hoistableStyles,c=l.get(i),c||(c={type:"style",instance:null,count:0,state:null},l.set(i,c)),c):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){r=uo(l.href);var v=Ci(m).hoistableStyles,O=v.get(r);if(O||(m=m.ownerDocument||m,O={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},v.set(r,O),(v=m.querySelector(_l(r)))&&!v._p&&(O.instance=v,O.state.loading=5),Nn.has(r)||(l={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},Nn.set(r,l),v||ak(m,r,l,O.state))),i&&c===null)throw Error(a(528,""));return O}if(i&&c!==null)throw Error(a(529,""));return null;case"script":return i=l.async,l=l.src,typeof l=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=co(l),l=Ci(m).hoistableScripts,c=l.get(i),c||(c={type:"script",instance:null,count:0,state:null},l.set(i,c)),c):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,r))}}function uo(r){return'href="'+Cn(r)+'"'}function _l(r){return'link[rel="stylesheet"]['+r+"]"}function g1(r){return p({},r,{"data-precedence":r.precedence,precedence:null})}function ak(r,i,l,c){r.querySelector('link[rel="preload"][as="style"]['+i+"]")?c.loading=1:(i=r.createElement("link"),c.preload=i,i.addEventListener("load",function(){return c.loading|=1}),i.addEventListener("error",function(){return c.loading|=2}),$t(i,"link",l),Tt(i),r.head.appendChild(i))}function co(r){return'[src="'+Cn(r)+'"]'}function Dl(r){return"script[async]"+r}function v1(r,i,l){if(i.count++,i.instance===null)switch(i.type){case"style":var c=r.querySelector('style[data-href~="'+Cn(l.href)+'"]');if(c)return i.instance=c,Tt(c),c;var m=p({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return c=(r.ownerDocument||r).createElement("style"),Tt(c),$t(c,"style",m),Mc(c,l.precedence,r),i.instance=c;case"stylesheet":m=uo(l.href);var v=r.querySelector(_l(m));if(v)return i.state.loading|=4,i.instance=v,Tt(v),v;c=g1(l),(m=Nn.get(m))&&Fh(c,m),v=(r.ownerDocument||r).createElement("link"),Tt(v);var O=v;return O._p=new Promise(function(C,_){O.onload=C,O.onerror=_}),$t(v,"link",c),i.state.loading|=4,Mc(v,l.precedence,r),i.instance=v;case"script":return v=co(l.src),(m=r.querySelector(Dl(v)))?(i.instance=m,Tt(m),m):(c=l,(m=Nn.get(v))&&(c=p({},l),Wh(c,m)),r=r.ownerDocument||r,m=r.createElement("script"),Tt(m),$t(m,"link",c),r.head.appendChild(m),i.instance=m);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(c=i.instance,i.state.loading|=4,Mc(c,l.precedence,r));return i.instance}function Mc(r,i,l){for(var c=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),m=c.length?c[c.length-1]:null,v=m,O=0;O<c.length;O++){var C=c[O];if(C.dataset.precedence===i)v=C;else if(v!==m)break}v?v.parentNode.insertBefore(r,v.nextSibling):(i=l.nodeType===9?l.head:l,i.insertBefore(r,i.firstChild))}function Fh(r,i){r.crossOrigin==null&&(r.crossOrigin=i.crossOrigin),r.referrerPolicy==null&&(r.referrerPolicy=i.referrerPolicy),r.title==null&&(r.title=i.title)}function Wh(r,i){r.crossOrigin==null&&(r.crossOrigin=i.crossOrigin),r.referrerPolicy==null&&(r.referrerPolicy=i.referrerPolicy),r.integrity==null&&(r.integrity=i.integrity)}var kc=null;function y1(r,i,l){if(kc===null){var c=new Map,m=kc=new Map;m.set(l,c)}else m=kc,c=m.get(l),c||(c=new Map,m.set(l,c));if(c.has(r))return c;for(c.set(r,null),l=l.getElementsByTagName(r),m=0;m<l.length;m++){var v=l[m];if(!(v[Go]||v[Yt]||r==="link"&&v.getAttribute("rel")==="stylesheet")&&v.namespaceURI!=="http://www.w3.org/2000/svg"){var O=v.getAttribute(i)||"";O=r+O;var C=c.get(O);C?C.push(v):c.set(O,[v])}}return c}function b1(r,i,l){r=r.ownerDocument||r,r.head.insertBefore(l,i==="title"?r.querySelector("head > title"):null)}function ik(r,i,l){if(l===1||i.itemProp!=null)return!1;switch(r){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return r=i.disabled,typeof i.precedence=="string"&&r==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function x1(r){return!(r.type==="stylesheet"&&(r.state.loading&3)===0)}var zl=null;function ok(){}function lk(r,i,l){if(zl===null)throw Error(a(475));var c=zl;if(i.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var m=uo(l.href),v=r.querySelector(_l(m));if(v){r=v._p,r!==null&&typeof r=="object"&&typeof r.then=="function"&&(c.count++,c=_c.bind(c),r.then(c,c)),i.state.loading|=4,i.instance=v,Tt(v);return}v=r.ownerDocument||r,l=g1(l),(m=Nn.get(m))&&Fh(l,m),v=v.createElement("link"),Tt(v);var O=v;O._p=new Promise(function(C,_){O.onload=C,O.onerror=_}),$t(v,"link",l),i.instance=v}c.stylesheets===null&&(c.stylesheets=new Map),c.stylesheets.set(i,r),(r=i.state.preload)&&(i.state.loading&3)===0&&(c.count++,i=_c.bind(c),r.addEventListener("load",i),r.addEventListener("error",i))}}function uk(){if(zl===null)throw Error(a(475));var r=zl;return r.stylesheets&&r.count===0&&Jh(r,r.stylesheets),0<r.count?function(i){var l=setTimeout(function(){if(r.stylesheets&&Jh(r,r.stylesheets),r.unsuspend){var c=r.unsuspend;r.unsuspend=null,c()}},6e4);return r.unsuspend=i,function(){r.unsuspend=null,clearTimeout(l)}}:null}function _c(){if(this.count--,this.count===0){if(this.stylesheets)Jh(this,this.stylesheets);else if(this.unsuspend){var r=this.unsuspend;this.unsuspend=null,r()}}}var Dc=null;function Jh(r,i){r.stylesheets=null,r.unsuspend!==null&&(r.count++,Dc=new Map,i.forEach(ck,r),Dc=null,_c.call(r))}function ck(r,i){if(!(i.state.loading&4)){var l=Dc.get(r);if(l)var c=l.get(null);else{l=new Map,Dc.set(r,l);for(var m=r.querySelectorAll("link[data-precedence],style[data-precedence]"),v=0;v<m.length;v++){var O=m[v];(O.nodeName==="LINK"||O.getAttribute("media")!=="not all")&&(l.set(O.dataset.precedence,O),c=O)}c&&l.set(null,c)}m=i.instance,O=m.getAttribute("data-precedence"),v=l.get(O)||c,v===c&&l.set(null,m),l.set(O,m),this.count++,c=_c.bind(this),m.addEventListener("load",c),m.addEventListener("error",c),v?v.parentNode.insertBefore(m,v.nextSibling):(r=r.nodeType===9?r.head:r,r.insertBefore(m,r.firstChild)),i.state.loading|=4}}var Pl={$$typeof:k,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function sk(r,i,l,c,m,v,O,C){this.tag=1,this.containerInfo=r,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Zf(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zf(0),this.hiddenUpdates=Zf(null),this.identifierPrefix=c,this.onUncaughtError=m,this.onCaughtError=v,this.onRecoverableError=O,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=C,this.incompleteTransitions=new Map}function w1(r,i,l,c,m,v,O,C,_,B,Z,ee){return r=new sk(r,i,l,O,C,_,B,ee),i=1,v===!0&&(i|=24),v=dn(3,null,null,i),r.current=v,v.stateNode=r,i=Pd(),i.refCount++,r.pooledCache=i,i.refCount++,v.memoizedState={element:c,isDehydrated:l,cache:i},$d(v),r}function S1(r){return r?(r=Bi,r):Bi}function E1(r,i,l,c,m,v){m=S1(m),c.context===null?c.context=m:c.pendingContext=m,c=ca(i),c.payload={element:l},v=v===void 0?null:v,v!==null&&(c.callback=v),l=sa(r,c,i),l!==null&&(vn(l,r,i),sl(l,r,i))}function A1(r,i){if(r=r.memoizedState,r!==null&&r.dehydrated!==null){var l=r.retryLane;r.retryLane=l!==0&&l<i?l:i}}function ep(r,i){A1(r,i),(r=r.alternate)&&A1(r,i)}function O1(r){if(r.tag===13){var i=Ui(r,67108864);i!==null&&vn(i,r,67108864),ep(r,67108864)}}var zc=!0;function fk(r,i,l,c){var m=$.T;$.T=null;var v=X.p;try{X.p=2,tp(r,i,l,c)}finally{X.p=v,$.T=m}}function dk(r,i,l,c){var m=$.T;$.T=null;var v=X.p;try{X.p=8,tp(r,i,l,c)}finally{X.p=v,$.T=m}}function tp(r,i,l,c){if(zc){var m=np(c);if(m===null)qh(r,i,c,Pc,l),j1(r,c);else if(pk(m,r,i,l,c))c.stopPropagation();else if(j1(r,c),i&4&&-1<hk.indexOf(r)){for(;m!==null;){var v=ji(m);if(v!==null)switch(v.tag){case 3:if(v=v.stateNode,v.current.memoizedState.isDehydrated){var O=Je(v.pendingLanes);if(O!==0){var C=v;for(C.pendingLanes|=2,C.entangledLanes|=2;O;){var _=1<<31-mt(O);C.entanglements[1]|=_,O&=~_}ur(v),(Ge&6)===0&&(vc=re()+500,jl(0))}}break;case 13:C=Ui(v,2),C!==null&&vn(C,v,2),bc(),ep(v,2)}if(v=np(c),v===null&&qh(r,i,c,Pc,l),v===m)break;m=v}m!==null&&c.stopPropagation()}else qh(r,i,c,null,l)}}function np(r){return r=ld(r),rp(r)}var Pc=null;function rp(r){if(Pc=null,r=Ti(r),r!==null){var i=u(r);if(i===null)r=null;else{var l=i.tag;if(l===13){if(r=s(i),r!==null)return r;r=null}else if(l===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;r=null}else i!==r&&(r=null)}}return Pc=r,null}function T1(r){switch(r){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(me()){case de:return 2;case he:return 8;case Ce:case He:return 32;case ze:return 268435456;default:return 32}default:return 32}}var ap=!1,Ea=null,Aa=null,Oa=null,Nl=new Map,Rl=new Map,Ta=[],hk="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function j1(r,i){switch(r){case"focusin":case"focusout":Ea=null;break;case"dragenter":case"dragleave":Aa=null;break;case"mouseover":case"mouseout":Oa=null;break;case"pointerover":case"pointerout":Nl.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Rl.delete(i.pointerId)}}function Ll(r,i,l,c,m,v){return r===null||r.nativeEvent!==v?(r={blockedOn:i,domEventName:l,eventSystemFlags:c,nativeEvent:v,targetContainers:[m]},i!==null&&(i=ji(i),i!==null&&O1(i)),r):(r.eventSystemFlags|=c,i=r.targetContainers,m!==null&&i.indexOf(m)===-1&&i.push(m),r)}function pk(r,i,l,c,m){switch(i){case"focusin":return Ea=Ll(Ea,r,i,l,c,m),!0;case"dragenter":return Aa=Ll(Aa,r,i,l,c,m),!0;case"mouseover":return Oa=Ll(Oa,r,i,l,c,m),!0;case"pointerover":var v=m.pointerId;return Nl.set(v,Ll(Nl.get(v)||null,r,i,l,c,m)),!0;case"gotpointercapture":return v=m.pointerId,Rl.set(v,Ll(Rl.get(v)||null,r,i,l,c,m)),!0}return!1}function C1(r){var i=Ti(r.target);if(i!==null){var l=u(i);if(l!==null){if(i=l.tag,i===13){if(i=s(l),i!==null){r.blockedOn=i,lM(r.priority,function(){if(l.tag===13){var c=gn();c=Qf(c);var m=Ui(l,c);m!==null&&vn(m,l,c),ep(l,c)}});return}}else if(i===3&&l.stateNode.current.memoizedState.isDehydrated){r.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}r.blockedOn=null}function Nc(r){if(r.blockedOn!==null)return!1;for(var i=r.targetContainers;0<i.length;){var l=np(r.nativeEvent);if(l===null){l=r.nativeEvent;var c=new l.constructor(l.type,l);od=c,l.target.dispatchEvent(c),od=null}else return i=ji(l),i!==null&&O1(i),r.blockedOn=l,!1;i.shift()}return!0}function M1(r,i,l){Nc(r)&&l.delete(i)}function mk(){ap=!1,Ea!==null&&Nc(Ea)&&(Ea=null),Aa!==null&&Nc(Aa)&&(Aa=null),Oa!==null&&Nc(Oa)&&(Oa=null),Nl.forEach(M1),Rl.forEach(M1)}function Rc(r,i){r.blockedOn===i&&(r.blockedOn=null,ap||(ap=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,mk)))}var Lc=null;function k1(r){Lc!==r&&(Lc=r,e.unstable_scheduleCallback(e.unstable_NormalPriority,function(){Lc===r&&(Lc=null);for(var i=0;i<r.length;i+=3){var l=r[i],c=r[i+1],m=r[i+2];if(typeof c!="function"){if(rp(c||l)===null)continue;break}var v=ji(l);v!==null&&(r.splice(i,3),i-=3,rh(v,{pending:!0,data:m,method:l.method,action:c},c,m))}}))}function $l(r){function i(_){return Rc(_,r)}Ea!==null&&Rc(Ea,r),Aa!==null&&Rc(Aa,r),Oa!==null&&Rc(Oa,r),Nl.forEach(i),Rl.forEach(i);for(var l=0;l<Ta.length;l++){var c=Ta[l];c.blockedOn===r&&(c.blockedOn=null)}for(;0<Ta.length&&(l=Ta[0],l.blockedOn===null);)C1(l),l.blockedOn===null&&Ta.shift();if(l=(r.ownerDocument||r).$$reactFormReplay,l!=null)for(c=0;c<l.length;c+=3){var m=l[c],v=l[c+1],O=m[en]||null;if(typeof v=="function")O||k1(l);else if(O){var C=null;if(v&&v.hasAttribute("formAction")){if(m=v,O=v[en]||null)C=O.formAction;else if(rp(m)!==null)continue}else C=O.action;typeof C=="function"?l[c+1]=C:(l.splice(c,3),c-=3),k1(l)}}}function ip(r){this._internalRoot=r}$c.prototype.render=ip.prototype.render=function(r){var i=this._internalRoot;if(i===null)throw Error(a(409));var l=i.current,c=gn();E1(l,c,r,i,null,null)},$c.prototype.unmount=ip.prototype.unmount=function(){var r=this._internalRoot;if(r!==null){this._internalRoot=null;var i=r.containerInfo;E1(r.current,2,null,r,null,null),bc(),i[Oi]=null}};function $c(r){this._internalRoot=r}$c.prototype.unstable_scheduleHydration=function(r){if(r){var i=X0();r={blockedOn:null,target:r,priority:i};for(var l=0;l<Ta.length&&i!==0&&i<Ta[l].priority;l++);Ta.splice(l,0,r),l===0&&C1(r)}};var _1=t.version;if(_1!=="19.1.1")throw Error(a(527,_1,"19.1.1"));X.findDOMNode=function(r){var i=r._reactInternals;if(i===void 0)throw typeof r.render=="function"?Error(a(188)):(r=Object.keys(r).join(","),Error(a(268,r)));return r=d(i),r=r!==null?h(r):null,r=r===null?null:r.stateNode,r};var gk={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:$,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Uc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Uc.isDisabled&&Uc.supportsFiber)try{Ye=Uc.inject(gk),Pe=Uc}catch{}}return Il.createRoot=function(r,i){if(!o(r))throw Error(a(299));var l=!1,c="",m=Xb,v=Vb,O=Zb,C=null;return i!=null&&(i.unstable_strictMode===!0&&(l=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onUncaughtError!==void 0&&(m=i.onUncaughtError),i.onCaughtError!==void 0&&(v=i.onCaughtError),i.onRecoverableError!==void 0&&(O=i.onRecoverableError),i.unstable_transitionCallbacks!==void 0&&(C=i.unstable_transitionCallbacks)),i=w1(r,1,!1,null,null,l,c,m,v,O,C,null),r[Oi]=i.current,Ih(r),new ip(i)},Il.hydrateRoot=function(r,i,l){if(!o(r))throw Error(a(299));var c=!1,m="",v=Xb,O=Vb,C=Zb,_=null,B=null;return l!=null&&(l.unstable_strictMode===!0&&(c=!0),l.identifierPrefix!==void 0&&(m=l.identifierPrefix),l.onUncaughtError!==void 0&&(v=l.onUncaughtError),l.onCaughtError!==void 0&&(O=l.onCaughtError),l.onRecoverableError!==void 0&&(C=l.onRecoverableError),l.unstable_transitionCallbacks!==void 0&&(_=l.unstable_transitionCallbacks),l.formState!==void 0&&(B=l.formState)),i=w1(r,1,!0,i,l??null,c,m,v,O,C,_,B),i.context=S1(null),l=i.current,c=gn(),c=Qf(c),m=ca(c),m.callback=null,sa(l,m,c),l=c,i.current.lanes=l,Yo(i,l),ur(i),r[Oi]=i.current,Ih(r),new $c(i)},Il.version="19.1.1",Il}var Y1;function Hk(){if(Y1)return fp.exports;Y1=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch{}}return e(),fp.exports=qk(),fp.exports}var Yk=Hk();/**
 * react-router v7.9.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var G1="popstate";function Gk(e={}){function t(a,o){let{pathname:u,search:s,hash:f}=a.location;return Jm("",{pathname:u,search:s,hash:f},o.state&&o.state.usr||null,o.state&&o.state.key||"default")}function n(a,o){return typeof o=="string"?o:ru(o)}return Xk(t,n,null,e)}function lt(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function tr(e,t){if(!e)try{throw new Error(t)}catch{}}function Kk(){return Math.random().toString(36).substring(2,10)}function K1(e,t){return{usr:e.state,key:e.key,idx:t}}function Jm(e,t,n=null,a){return{pathname:typeof e=="string"?e:e.pathname,search:"",hash:"",...typeof t=="string"?Mo(t):t,state:n,key:t&&t.key||a||Kk()}}function ru({pathname:e="/",search:t="",hash:n=""}){return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),n&&n!=="#"&&(e+=n.charAt(0)==="#"?n:"#"+n),e}function Mo(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let a=e.indexOf("?");a>=0&&(t.search=e.substring(a),e=e.substring(0,a)),e&&(t.pathname=e)}return t}function Xk(e,t,n,a={}){let{window:o=document.defaultView,v5Compat:u=!1}=a,s=o.history,f="POP",d=null,h=p();h==null&&(h=0,s.replaceState({...s.state,idx:h},""));function p(){return(s.state||{idx:null}).idx}function g(){f="POP";let w=p(),j=w==null?null:w-h;h=w,d&&d({action:f,location:S.location,delta:j})}function y(w,j){f="PUSH";let M=Jm(S.location,w,j);h=p()+1;let k=K1(M,h),P=S.createHref(M);try{s.pushState(k,"",P)}catch(D){if(D instanceof DOMException&&D.name==="DataCloneError")throw D;o.location.assign(P)}u&&d&&d({action:f,location:S.location,delta:1})}function b(w,j){f="REPLACE";let M=Jm(S.location,w,j);h=p();let k=K1(M,h),P=S.createHref(M);s.replaceState(k,"",P),u&&d&&d({action:f,location:S.location,delta:0})}function E(w){return Vk(w)}let S={get action(){return f},get location(){return e(o,s)},listen(w){if(d)throw new Error("A history only accepts one active listener");return o.addEventListener(G1,g),d=w,()=>{o.removeEventListener(G1,g),d=null}},createHref(w){return t(o,w)},createURL:E,encodeLocation(w){let j=E(w);return{pathname:j.pathname,search:j.search,hash:j.hash}},push:y,replace:b,go(w){return s.go(w)}};return S}function Vk(e,t=!1){let n="http://localhost";typeof window<"u"&&(n=window.location.origin!=="null"?window.location.origin:window.location.href),lt(n,"No window.location.(origin|href) available to create URL");let a=typeof e=="string"?e:ru(e);return a=a.replace(/ $/,"%20"),!t&&a.startsWith("//")&&(a=n+a),new URL(a,n)}function WE(e,t,n="/"){return Zk(e,t,n,!1)}function Zk(e,t,n,a){let o=typeof t=="string"?Mo(t):t,u=Gr(o.pathname||"/",n);if(u==null)return null;let s=JE(e);Qk(s);let f=null;for(let d=0;f==null&&d<s.length;++d){let h=l3(u);f=i3(s[d],h,a)}return f}function JE(e,t=[],n=[],a="",o=!1){let u=(s,f,d=o,h)=>{let p={relativePath:h===void 0?s.path||"":h,caseSensitive:s.caseSensitive===!0,childrenIndex:f,route:s};if(p.relativePath.startsWith("/")){if(!p.relativePath.startsWith(a)&&d)return;lt(p.relativePath.startsWith(a),`Absolute route path "${p.relativePath}" nested under path "${a}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),p.relativePath=p.relativePath.slice(a.length)}let g=Ir([a,p.relativePath]),y=n.concat(p);s.children&&s.children.length>0&&(lt(s.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${g}".`),JE(s.children,t,y,g,d)),!(s.path==null&&!s.index)&&t.push({path:g,score:r3(g,s.index),routesMeta:y})};return e.forEach((s,f)=>{if(s.path===""||!s.path?.includes("?"))u(s,f);else for(let d of eA(s.path))u(s,f,!0,d)}),t}function eA(e){let t=e.split("/");if(t.length===0)return[];let[n,...a]=t,o=n.endsWith("?"),u=n.replace(/\?$/,"");if(a.length===0)return o?[u,""]:[u];let s=eA(a.join("/")),f=[];return f.push(...s.map(d=>d===""?u:[u,d].join("/"))),o&&f.push(...s),f.map(d=>e.startsWith("/")&&d===""?"/":d)}function Qk(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:a3(t.routesMeta.map(a=>a.childrenIndex),n.routesMeta.map(a=>a.childrenIndex)))}var Fk=/^:[\w-]+$/,Wk=3,Jk=2,e3=1,t3=10,n3=-2,X1=e=>e==="*";function r3(e,t){let n=e.split("/"),a=n.length;return n.some(X1)&&(a+=n3),t&&(a+=Jk),n.filter(o=>!X1(o)).reduce((o,u)=>o+(Fk.test(u)?Wk:u===""?e3:t3),a)}function a3(e,t){return e.length===t.length&&e.slice(0,-1).every((a,o)=>a===t[o])?e[e.length-1]-t[t.length-1]:0}function i3(e,t,n=!1){let{routesMeta:a}=e,o={},u="/",s=[];for(let f=0;f<a.length;++f){let d=a[f],h=f===a.length-1,p=u==="/"?t:t.slice(u.length)||"/",g=Os({path:d.relativePath,caseSensitive:d.caseSensitive,end:h},p),y=d.route;if(!g&&h&&n&&!a[a.length-1].route.index&&(g=Os({path:d.relativePath,caseSensitive:d.caseSensitive,end:!1},p)),!g)return null;Object.assign(o,g.params),s.push({params:o,pathname:Ir([u,g.pathname]),pathnameBase:f3(Ir([u,g.pathnameBase])),route:y}),g.pathnameBase!=="/"&&(u=Ir([u,g.pathnameBase]))}return s}function Os(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,a]=o3(e.path,e.caseSensitive,e.end),o=t.match(n);if(!o)return null;let u=o[0],s=u.replace(/(.)\/+$/,"$1"),f=o.slice(1);return{params:a.reduce((h,{paramName:p,isOptional:g},y)=>{if(p==="*"){let E=f[y]||"";s=u.slice(0,u.length-E.length).replace(/(.)\/+$/,"$1")}const b=f[y];return g&&!b?h[p]=void 0:h[p]=(b||"").replace(/%2F/g,"/"),h},{}),pathname:u,pathnameBase:s,pattern:e}}function o3(e,t=!1,n=!0){tr(e==="*"||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let a=[],o="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(s,f,d)=>(a.push({paramName:f,isOptional:d!=null}),d?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return e.endsWith("*")?(a.push({paramName:"*"}),o+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?o+="\\/*$":e!==""&&e!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,t?void 0:"i"),a]}function l3(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return tr(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Gr(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,a=e.charAt(n);return a&&a!=="/"?null:e.slice(n)||"/"}function u3(e,t="/"){let{pathname:n,search:a="",hash:o=""}=typeof e=="string"?Mo(e):e;return{pathname:n?n.startsWith("/")?n:c3(n,t):t,search:d3(a),hash:h3(o)}}function c3(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(o=>{o===".."?n.length>1&&n.pop():o!=="."&&n.push(o)}),n.length>1?n.join("/"):"/"}function pp(e,t,n,a){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(a)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function s3(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function Wg(e){let t=s3(e);return t.map((n,a)=>a===t.length-1?n.pathname:n.pathnameBase)}function Jg(e,t,n,a=!1){let o;typeof e=="string"?o=Mo(e):(o={...e},lt(!o.pathname||!o.pathname.includes("?"),pp("?","pathname","search",o)),lt(!o.pathname||!o.pathname.includes("#"),pp("#","pathname","hash",o)),lt(!o.search||!o.search.includes("#"),pp("#","search","hash",o)));let u=e===""||o.pathname==="",s=u?"/":o.pathname,f;if(s==null)f=n;else{let g=t.length-1;if(!a&&s.startsWith("..")){let y=s.split("/");for(;y[0]==="..";)y.shift(),g-=1;o.pathname=y.join("/")}f=g>=0?t[g]:"/"}let d=u3(o,f),h=s&&s!=="/"&&s.endsWith("/"),p=(u||s===".")&&n.endsWith("/");return!d.pathname.endsWith("/")&&(h||p)&&(d.pathname+="/"),d}var Ir=e=>e.join("/").replace(/\/\/+/g,"/"),f3=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),d3=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,h3=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function p3(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}var tA=["POST","PUT","PATCH","DELETE"];new Set(tA);var m3=["GET",...tA];new Set(m3);var ko=x.createContext(null);ko.displayName="DataRouter";var df=x.createContext(null);df.displayName="DataRouterState";x.createContext(!1);var nA=x.createContext({isTransitioning:!1});nA.displayName="ViewTransition";var g3=x.createContext(new Map);g3.displayName="Fetchers";var v3=x.createContext(null);v3.displayName="Await";var rr=x.createContext(null);rr.displayName="Navigation";var mu=x.createContext(null);mu.displayName="Location";var vr=x.createContext({outlet:null,matches:[],isDataRoute:!1});vr.displayName="Route";var ev=x.createContext(null);ev.displayName="RouteError";function y3(e,{relative:t}={}){lt(_o(),"useHref() may be used only in the context of a <Router> component.");let{basename:n,navigator:a}=x.useContext(rr),{hash:o,pathname:u,search:s}=gu(e,{relative:t}),f=u;return n!=="/"&&(f=u==="/"?n:Ir([n,u])),a.createHref({pathname:f,search:s,hash:o})}function _o(){return x.useContext(mu)!=null}function Na(){return lt(_o(),"useLocation() may be used only in the context of a <Router> component."),x.useContext(mu).location}var rA="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function aA(e){x.useContext(rr).static||x.useLayoutEffect(e)}function iA(){let{isDataRoute:e}=x.useContext(vr);return e?_3():b3()}function b3(){lt(_o(),"useNavigate() may be used only in the context of a <Router> component.");let e=x.useContext(ko),{basename:t,navigator:n}=x.useContext(rr),{matches:a}=x.useContext(vr),{pathname:o}=Na(),u=JSON.stringify(Wg(a)),s=x.useRef(!1);return aA(()=>{s.current=!0}),x.useCallback((d,h={})=>{if(tr(s.current,rA),!s.current)return;if(typeof d=="number"){n.go(d);return}let p=Jg(d,JSON.parse(u),o,h.relative==="path");e==null&&t!=="/"&&(p.pathname=p.pathname==="/"?t:Ir([t,p.pathname])),(h.replace?n.replace:n.push)(p,h.state,h)},[t,n,u,o,e])}x.createContext(null);function gu(e,{relative:t}={}){let{matches:n}=x.useContext(vr),{pathname:a}=Na(),o=JSON.stringify(Wg(n));return x.useMemo(()=>Jg(e,JSON.parse(o),a,t==="path"),[e,o,a,t])}function x3(e,t){return oA(e,t)}function oA(e,t,n,a,o){lt(_o(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=x.useContext(rr),{matches:s}=x.useContext(vr),f=s[s.length-1],d=f?f.params:{},h=f?f.pathname:"/",p=f?f.pathnameBase:"/",g=f&&f.route;{let M=g&&g.path||"";lA(h,!g||M.endsWith("*")||M.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${h}" (under <Route path="${M}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${M}"> to <Route path="${M==="/"?"*":`${M}/*`}">.`)}let y=Na(),b;if(t){let M=typeof t=="string"?Mo(t):t;lt(p==="/"||M.pathname?.startsWith(p),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${p}" but pathname "${M.pathname}" was given in the \`location\` prop.`),b=M}else b=y;let E=b.pathname||"/",S=E;if(p!=="/"){let M=p.replace(/^\//,"").split("/");S="/"+E.replace(/^\//,"").split("/").slice(M.length).join("/")}let w=WE(e,{pathname:S});tr(g||w!=null,`No routes matched location "${b.pathname}${b.search}${b.hash}" `),tr(w==null||w[w.length-1].route.element!==void 0||w[w.length-1].route.Component!==void 0||w[w.length-1].route.lazy!==void 0,`Matched leaf route at location "${b.pathname}${b.search}${b.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let j=O3(w&&w.map(M=>Object.assign({},M,{params:Object.assign({},d,M.params),pathname:Ir([p,u.encodeLocation?u.encodeLocation(M.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathname]),pathnameBase:M.pathnameBase==="/"?p:Ir([p,u.encodeLocation?u.encodeLocation(M.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathnameBase])})),s,n,a,o);return t&&j?x.createElement(mu.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...b},navigationType:"POP"}},j):j}function w3(){let e=k3(),t=p3(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,a="rgba(200,200,200, 0.5)",o={padding:"0.5rem",backgroundColor:a},u={padding:"2px 4px",backgroundColor:a},s=null;return s=x.createElement(x.Fragment,null,x.createElement("p",null,"💿 Hey developer 👋"),x.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",x.createElement("code",{style:u},"ErrorBoundary")," or"," ",x.createElement("code",{style:u},"errorElement")," prop on your route.")),x.createElement(x.Fragment,null,x.createElement("h2",null,"Unexpected Application Error!"),x.createElement("h3",{style:{fontStyle:"italic"}},t),n?x.createElement("pre",{style:o},n):null,s)}var S3=x.createElement(w3,null),E3=class extends x.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.unstable_onError&&this.props.unstable_onError(e,t)}render(){return this.state.error!==void 0?x.createElement(vr.Provider,{value:this.props.routeContext},x.createElement(ev.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function A3({routeContext:e,match:t,children:n}){let a=x.useContext(ko);return a&&a.static&&a.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=t.route.id),x.createElement(vr.Provider,{value:e},n)}function O3(e,t=[],n=null,a=null,o=null){if(e==null){if(!n)return null;if(n.errors)e=n.matches;else if(t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let u=e,s=n?.errors;if(s!=null){let h=u.findIndex(p=>p.route.id&&s?.[p.route.id]!==void 0);lt(h>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(s).join(",")}`),u=u.slice(0,Math.min(u.length,h+1))}let f=!1,d=-1;if(n)for(let h=0;h<u.length;h++){let p=u[h];if((p.route.HydrateFallback||p.route.hydrateFallbackElement)&&(d=h),p.route.id){let{loaderData:g,errors:y}=n,b=p.route.loader&&!g.hasOwnProperty(p.route.id)&&(!y||y[p.route.id]===void 0);if(p.route.lazy||b){f=!0,d>=0?u=u.slice(0,d+1):u=[u[0]];break}}}return u.reduceRight((h,p,g)=>{let y,b=!1,E=null,S=null;n&&(y=s&&p.route.id?s[p.route.id]:void 0,E=p.route.errorElement||S3,f&&(d<0&&g===0?(lA("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),b=!0,S=null):d===g&&(b=!0,S=p.route.hydrateFallbackElement||null)));let w=t.concat(u.slice(0,g+1)),j=()=>{let M;return y?M=E:b?M=S:p.route.Component?M=x.createElement(p.route.Component,null):p.route.element?M=p.route.element:M=h,x.createElement(A3,{match:p,routeContext:{outlet:h,matches:w,isDataRoute:n!=null},children:M})};return n&&(p.route.ErrorBoundary||p.route.errorElement||g===0)?x.createElement(E3,{location:n.location,revalidation:n.revalidation,component:E,error:y,children:j(),routeContext:{outlet:null,matches:w,isDataRoute:!0},unstable_onError:a}):j()},null)}function tv(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function T3(e){let t=x.useContext(ko);return lt(t,tv(e)),t}function j3(e){let t=x.useContext(df);return lt(t,tv(e)),t}function C3(e){let t=x.useContext(vr);return lt(t,tv(e)),t}function nv(e){let t=C3(e),n=t.matches[t.matches.length-1];return lt(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function M3(){return nv("useRouteId")}function k3(){let e=x.useContext(ev),t=j3("useRouteError"),n=nv("useRouteError");return e!==void 0?e:t.errors?.[n]}function _3(){let{router:e}=T3("useNavigate"),t=nv("useNavigate"),n=x.useRef(!1);return aA(()=>{n.current=!0}),x.useCallback(async(o,u={})=>{tr(n.current,rA),n.current&&(typeof o=="number"?e.navigate(o):await e.navigate(o,{fromRouteId:t,...u}))},[e,t])}var V1={};function lA(e,t,n){!t&&!V1[e]&&(V1[e]=!0,tr(!1,n))}x.memo(D3);function D3({routes:e,future:t,state:n,unstable_onError:a}){return oA(e,void 0,n,a,t)}function z3({to:e,replace:t,state:n,relative:a}){lt(_o(),"<Navigate> may be used only in the context of a <Router> component.");let{static:o}=x.useContext(rr);tr(!o,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:u}=x.useContext(vr),{pathname:s}=Na(),f=iA(),d=Jg(e,Wg(u),s,a==="path"),h=JSON.stringify(d);return x.useEffect(()=>{f(JSON.parse(h),{replace:t,state:n,relative:a})},[f,h,a,t,n]),null}function eg(e){lt(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function P3({basename:e="/",children:t=null,location:n,navigationType:a="POP",navigator:o,static:u=!1}){lt(!_o(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let s=e.replace(/^\/*/,"/"),f=x.useMemo(()=>({basename:s,navigator:o,static:u,future:{}}),[s,o,u]);typeof n=="string"&&(n=Mo(n));let{pathname:d="/",search:h="",hash:p="",state:g=null,key:y="default"}=n,b=x.useMemo(()=>{let E=Gr(d,s);return E==null?null:{location:{pathname:E,search:h,hash:p,state:g,key:y},navigationType:a}},[s,d,h,p,g,y,a]);return tr(b!=null,`<Router basename="${s}"> is not able to match the URL "${d}${h}${p}" because it does not start with the basename, so the <Router> won't render anything.`),b==null?null:x.createElement(rr.Provider,{value:f},x.createElement(mu.Provider,{children:t,value:b}))}function N3({children:e,location:t}){return x3(tg(e),t)}function tg(e,t=[]){let n=[];return x.Children.forEach(e,(a,o)=>{if(!x.isValidElement(a))return;let u=[...t,o];if(a.type===x.Fragment){n.push.apply(n,tg(a.props.children,u));return}lt(a.type===eg,`[${typeof a.type=="string"?a.type:a.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),lt(!a.props.index||!a.props.children,"An index route cannot have child routes.");let s={id:a.props.id||u.join("-"),caseSensitive:a.props.caseSensitive,element:a.props.element,Component:a.props.Component,index:a.props.index,path:a.props.path,middleware:a.props.middleware,loader:a.props.loader,action:a.props.action,hydrateFallbackElement:a.props.hydrateFallbackElement,HydrateFallback:a.props.HydrateFallback,errorElement:a.props.errorElement,ErrorBoundary:a.props.ErrorBoundary,hasErrorBoundary:a.props.hasErrorBoundary===!0||a.props.ErrorBoundary!=null||a.props.errorElement!=null,shouldRevalidate:a.props.shouldRevalidate,handle:a.props.handle,lazy:a.props.lazy};a.props.children&&(s.children=tg(a.props.children,u)),n.push(s)}),n}var ys="get",bs="application/x-www-form-urlencoded";function hf(e){return e!=null&&typeof e.tagName=="string"}function R3(e){return hf(e)&&e.tagName.toLowerCase()==="button"}function L3(e){return hf(e)&&e.tagName.toLowerCase()==="form"}function $3(e){return hf(e)&&e.tagName.toLowerCase()==="input"}function U3(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function B3(e,t){return e.button===0&&(!t||t==="_self")&&!U3(e)}var Yc=null;function I3(){if(Yc===null)try{new FormData(document.createElement("form"),0),Yc=!1}catch{Yc=!0}return Yc}var q3=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function mp(e){return e!=null&&!q3.has(e)?(tr(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${bs}"`),null):e}function H3(e,t){let n,a,o,u,s;if(L3(e)){let f=e.getAttribute("action");a=f?Gr(f,t):null,n=e.getAttribute("method")||ys,o=mp(e.getAttribute("enctype"))||bs,u=new FormData(e)}else if(R3(e)||$3(e)&&(e.type==="submit"||e.type==="image")){let f=e.form;if(f==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let d=e.getAttribute("formaction")||f.getAttribute("action");if(a=d?Gr(d,t):null,n=e.getAttribute("formmethod")||f.getAttribute("method")||ys,o=mp(e.getAttribute("formenctype"))||mp(f.getAttribute("enctype"))||bs,u=new FormData(f,e),!I3()){let{name:h,type:p,value:g}=e;if(p==="image"){let y=h?`${h}.`:"";u.append(`${y}x`,"0"),u.append(`${y}y`,"0")}else h&&u.append(h,g)}}else{if(hf(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');n=ys,a=null,o=bs,s=e}return u&&o==="text/plain"&&(s=u,u=void 0),{action:a,method:n.toLowerCase(),encType:o,formData:u,body:s}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function rv(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Y3(e,t,n){let a=typeof e=="string"?new URL(e,typeof window>"u"?"server://singlefetch/":window.location.origin):e;return a.pathname==="/"?a.pathname=`_root.${n}`:t&&Gr(a.pathname,t)==="/"?a.pathname=`${t.replace(/\/$/,"")}/_root.${n}`:a.pathname=`${a.pathname.replace(/\/$/,"")}.${n}`,a}async function G3(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch{return window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function K3(e){return e==null?!1:e.href==null?e.rel==="preload"&&typeof e.imageSrcSet=="string"&&typeof e.imageSizes=="string":typeof e.rel=="string"&&typeof e.href=="string"}async function X3(e,t,n){let a=await Promise.all(e.map(async o=>{let u=t.routes[o.route.id];if(u){let s=await G3(u,n);return s.links?s.links():[]}return[]}));return F3(a.flat(1).filter(K3).filter(o=>o.rel==="stylesheet"||o.rel==="preload").map(o=>o.rel==="stylesheet"?{...o,rel:"prefetch",as:"style"}:{...o,rel:"prefetch"}))}function Z1(e,t,n,a,o,u){let s=(d,h)=>n[h]?d.route.id!==n[h].route.id:!0,f=(d,h)=>n[h].pathname!==d.pathname||n[h].route.path?.endsWith("*")&&n[h].params["*"]!==d.params["*"];return u==="assets"?t.filter((d,h)=>s(d,h)||f(d,h)):u==="data"?t.filter((d,h)=>{let p=a.routes[d.route.id];if(!p||!p.hasLoader)return!1;if(s(d,h)||f(d,h))return!0;if(d.route.shouldRevalidate){let g=d.route.shouldRevalidate({currentUrl:new URL(o.pathname+o.search+o.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:d.params,defaultShouldRevalidate:!0});if(typeof g=="boolean")return g}return!0}):[]}function V3(e,t,{includeHydrateFallback:n}={}){return Z3(e.map(a=>{let o=t.routes[a.route.id];if(!o)return[];let u=[o.module];return o.clientActionModule&&(u=u.concat(o.clientActionModule)),o.clientLoaderModule&&(u=u.concat(o.clientLoaderModule)),n&&o.hydrateFallbackModule&&(u=u.concat(o.hydrateFallbackModule)),o.imports&&(u=u.concat(o.imports)),u}).flat(1))}function Z3(e){return[...new Set(e)]}function Q3(e){let t={},n=Object.keys(e).sort();for(let a of n)t[a]=e[a];return t}function F3(e,t){let n=new Set;return new Set(t),e.reduce((a,o)=>{let u=JSON.stringify(Q3(o));return n.has(u)||(n.add(u),a.push({key:u,link:o})),a},[])}function uA(){let e=x.useContext(ko);return rv(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}function W3(){let e=x.useContext(df);return rv(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}var av=x.createContext(void 0);av.displayName="FrameworkContext";function cA(){let e=x.useContext(av);return rv(e,"You must render this element inside a <HydratedRouter> element"),e}function J3(e,t){let n=x.useContext(av),[a,o]=x.useState(!1),[u,s]=x.useState(!1),{onFocus:f,onBlur:d,onMouseEnter:h,onMouseLeave:p,onTouchStart:g}=t,y=x.useRef(null);x.useEffect(()=>{if(e==="render"&&s(!0),e==="viewport"){let S=j=>{j.forEach(M=>{s(M.isIntersecting)})},w=new IntersectionObserver(S,{threshold:.5});return y.current&&w.observe(y.current),()=>{w.disconnect()}}},[e]),x.useEffect(()=>{if(a){let S=setTimeout(()=>{s(!0)},100);return()=>{clearTimeout(S)}}},[a]);let b=()=>{o(!0)},E=()=>{o(!1),s(!1)};return n?e!=="intent"?[u,y,{}]:[u,y,{onFocus:ql(f,b),onBlur:ql(d,E),onMouseEnter:ql(h,b),onMouseLeave:ql(p,E),onTouchStart:ql(g,b)}]:[!1,y,{}]}function ql(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function e4({page:e,...t}){let{router:n}=uA(),a=x.useMemo(()=>WE(n.routes,e,n.basename),[n.routes,e,n.basename]);return a?x.createElement(n4,{page:e,matches:a,...t}):null}function t4(e){let{manifest:t,routeModules:n}=cA(),[a,o]=x.useState([]);return x.useEffect(()=>{let u=!1;return X3(e,t,n).then(s=>{u||o(s)}),()=>{u=!0}},[e,t,n]),a}function n4({page:e,matches:t,...n}){let a=Na(),{manifest:o,routeModules:u}=cA(),{basename:s}=uA(),{loaderData:f,matches:d}=W3(),h=x.useMemo(()=>Z1(e,t,d,o,a,"data"),[e,t,d,o,a]),p=x.useMemo(()=>Z1(e,t,d,o,a,"assets"),[e,t,d,o,a]),g=x.useMemo(()=>{if(e===a.pathname+a.search+a.hash)return[];let E=new Set,S=!1;if(t.forEach(j=>{let M=o.routes[j.route.id];!M||!M.hasLoader||(!h.some(k=>k.route.id===j.route.id)&&j.route.id in f&&u[j.route.id]?.shouldRevalidate||M.hasClientLoader?S=!0:E.add(j.route.id))}),E.size===0)return[];let w=Y3(e,s,"data");return S&&E.size>0&&w.searchParams.set("_routes",t.filter(j=>E.has(j.route.id)).map(j=>j.route.id).join(",")),[w.pathname+w.search]},[s,f,a,o,h,t,e,u]),y=x.useMemo(()=>V3(p,o),[p,o]),b=t4(p);return x.createElement(x.Fragment,null,g.map(E=>x.createElement("link",{key:E,rel:"prefetch",as:"fetch",href:E,...n})),y.map(E=>x.createElement("link",{key:E,rel:"modulepreload",href:E,...n})),b.map(({key:E,link:S})=>x.createElement("link",{key:E,nonce:n.nonce,...S})))}function r4(...e){return t=>{e.forEach(n=>{typeof n=="function"?n(t):n!=null&&(n.current=t)})}}var sA=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{sA&&(window.__reactRouterVersion="7.9.4")}catch{}function a4({basename:e,children:t,window:n}){let a=x.useRef();a.current==null&&(a.current=Gk({window:n,v5Compat:!0}));let o=a.current,[u,s]=x.useState({action:o.action,location:o.location}),f=x.useCallback(d=>{x.startTransition(()=>s(d))},[s]);return x.useLayoutEffect(()=>o.listen(f),[o,f]),x.createElement(P3,{basename:e,children:t,location:u.location,navigationType:u.action,navigator:o})}var fA=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,dA=x.forwardRef(function({onClick:t,discover:n="render",prefetch:a="none",relative:o,reloadDocument:u,replace:s,state:f,target:d,to:h,preventScrollReset:p,viewTransition:g,...y},b){let{basename:E}=x.useContext(rr),S=typeof h=="string"&&fA.test(h),w,j=!1;if(typeof h=="string"&&S&&(w=h,sA))try{let W=new URL(window.location.href),le=h.startsWith("//")?new URL(W.protocol+h):new URL(h),te=Gr(le.pathname,E);le.origin===W.origin&&te!=null?h=te+le.search+le.hash:j=!0}catch{tr(!1,`<Link to="${h}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let M=y3(h,{relative:o}),[k,P,D]=J3(a,y),L=u4(h,{replace:s,state:f,target:d,preventScrollReset:p,relative:o,viewTransition:g});function Y(W){t&&t(W),W.defaultPrevented||L(W)}let Q=x.createElement("a",{...y,...D,href:w||M,onClick:j||u?t:Y,ref:r4(b,P),target:d,"data-discover":!S&&n==="render"?"true":void 0});return k&&!S?x.createElement(x.Fragment,null,Q,x.createElement(e4,{page:M})):Q});dA.displayName="Link";var i4=x.forwardRef(function({"aria-current":t="page",caseSensitive:n=!1,className:a="",end:o=!1,style:u,to:s,viewTransition:f,children:d,...h},p){let g=gu(s,{relative:h.relative}),y=Na(),b=x.useContext(df),{navigator:E,basename:S}=x.useContext(rr),w=b!=null&&h4(g)&&f===!0,j=E.encodeLocation?E.encodeLocation(g).pathname:g.pathname,M=y.pathname,k=b&&b.navigation&&b.navigation.location?b.navigation.location.pathname:null;n||(M=M.toLowerCase(),k=k?k.toLowerCase():null,j=j.toLowerCase()),k&&S&&(k=Gr(k,S)||k);const P=j!=="/"&&j.endsWith("/")?j.length-1:j.length;let D=M===j||!o&&M.startsWith(j)&&M.charAt(P)==="/",L=k!=null&&(k===j||!o&&k.startsWith(j)&&k.charAt(j.length)==="/"),Y={isActive:D,isPending:L,isTransitioning:w},Q=D?t:void 0,W;typeof a=="function"?W=a(Y):W=[a,D?"active":null,L?"pending":null,w?"transitioning":null].filter(Boolean).join(" ");let le=typeof u=="function"?u(Y):u;return x.createElement(dA,{...h,"aria-current":Q,className:W,ref:p,style:le,to:s,viewTransition:f},typeof d=="function"?d(Y):d)});i4.displayName="NavLink";var o4=x.forwardRef(({discover:e="render",fetcherKey:t,navigate:n,reloadDocument:a,replace:o,state:u,method:s=ys,action:f,onSubmit:d,relative:h,preventScrollReset:p,viewTransition:g,...y},b)=>{let E=f4(),S=d4(f,{relative:h}),w=s.toLowerCase()==="get"?"get":"post",j=typeof f=="string"&&fA.test(f),M=k=>{if(d&&d(k),k.defaultPrevented)return;k.preventDefault();let P=k.nativeEvent.submitter,D=P?.getAttribute("formmethod")||s;E(P||k.currentTarget,{fetcherKey:t,method:D,navigate:n,replace:o,state:u,relative:h,preventScrollReset:p,viewTransition:g})};return x.createElement("form",{ref:b,method:w,action:S,onSubmit:a?d:M,...y,"data-discover":!j&&e==="render"?"true":void 0})});o4.displayName="Form";function l4(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function hA(e){let t=x.useContext(ko);return lt(t,l4(e)),t}function u4(e,{target:t,replace:n,state:a,preventScrollReset:o,relative:u,viewTransition:s}={}){let f=iA(),d=Na(),h=gu(e,{relative:u});return x.useCallback(p=>{if(B3(p,t)){p.preventDefault();let g=n!==void 0?n:ru(d)===ru(h);f(e,{replace:g,state:a,preventScrollReset:o,relative:u,viewTransition:s})}},[d,f,h,n,a,t,e,o,u,s])}var c4=0,s4=()=>`__${String(++c4)}__`;function f4(){let{router:e}=hA("useSubmit"),{basename:t}=x.useContext(rr),n=M3();return x.useCallback(async(a,o={})=>{let{action:u,method:s,encType:f,formData:d,body:h}=H3(a,t);if(o.navigate===!1){let p=o.fetcherKey||s4();await e.fetch(p,n,o.action||u,{preventScrollReset:o.preventScrollReset,formData:d,body:h,formMethod:o.method||s,formEncType:o.encType||f,flushSync:o.flushSync})}else await e.navigate(o.action||u,{preventScrollReset:o.preventScrollReset,formData:d,body:h,formMethod:o.method||s,formEncType:o.encType||f,replace:o.replace,state:o.state,fromRouteId:n,flushSync:o.flushSync,viewTransition:o.viewTransition})},[e,t,n])}function d4(e,{relative:t}={}){let{basename:n}=x.useContext(rr),a=x.useContext(vr);lt(a,"useFormAction must be used inside a RouteContext");let[o]=a.matches.slice(-1),u={...gu(e||".",{relative:t})},s=Na();if(e==null){u.search=s.search;let f=new URLSearchParams(u.search),d=f.getAll("index");if(d.some(p=>p==="")){f.delete("index"),d.filter(g=>g).forEach(g=>f.append("index",g));let p=f.toString();u.search=p?`?${p}`:""}}return(!e||e===".")&&o.route.index&&(u.search=u.search?u.search.replace(/^\?/,"?index&"):"?index"),n!=="/"&&(u.pathname=u.pathname==="/"?n:Ir([n,u.pathname])),ru(u)}function h4(e,{relative:t}={}){let n=x.useContext(nA);lt(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:a}=hA("useViewTransitionState"),o=gu(e,{relative:t});if(!n.isTransitioning)return!1;let u=Gr(n.currentLocation.pathname,a)||n.currentLocation.pathname,s=Gr(n.nextLocation.pathname,a)||n.nextLocation.pathname;return Os(o.pathname,s)!=null||Os(o.pathname,u)!=null}var p4=ZE();const m4=T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f8f9fa;
  padding: 0;
  position: relative;
  overflow: hidden;
  width: 100%;
  min-height: 500px;

  @media (max-width: 768px) {
    min-height: 400px;
  }
`,g4=T.svg`
  cursor: crosshair;
  user-select: none;
  border: none;
  background: #f8f9fa;
  width: 100%;
  height: 100%;
`,Hl=T.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`,v4=T.circle`
  stroke: ${e=>e.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${e=>e.$isX?"#ff0000":"#ff6b6b"};
  opacity: 0.9;
`,y4=T.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  font-size: 10px;
  text-anchor: middle;
  dominant-baseline: central;
  fill: white;
  stroke: #000000;
  stroke-width: 0.5;
  pointer-events: none;
  user-select: none;
`,b4=T.circle`
  fill: none;
  stroke: ${xo.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`,x4=({size:e,arrows:t,onTargetClick:n,width:a=300,height:o=300,showNumbers:u=!0,expansionFactor:s=1.5,"data-testid":f})=>{const d=eu[e],h=a*s,p=o*s,g=h/2,y=p/2,b=a/d.totalDiameter,E=w=>{const j=w.currentTarget,M=j.getScreenCTM();if(!M)return;const k=j.createSVGPoint();k.x=w.clientX,k.y=w.clientY;const{x:P,y:D}=k.matrixTransform(M.inverse());!Number.isFinite(P)||!Number.isFinite(D)||P<0||D<0||P>h||D>p||n(P,D)},S=[...d.rings].sort((w,j)=>j.outerRadius-w.outerRadius);return A.jsx(m4,{"data-testid":f,children:A.jsxs(g4,{width:h,height:p,viewBox:`0 0 ${h} ${p}`,onClick:E,children:[A.jsx("circle",{cx:g,cy:y,r:d.totalDiameter/2*b,fill:"#ffffff"}),S.map(w=>A.jsx("g",{children:A.jsx("circle",{cx:g,cy:y,r:w.outerRadius*b,fill:w.color,stroke:xo.RING_LINE,strokeWidth:w.ring%2===1?2:1})},w.ring)),A.jsx(b4,{cx:g,cy:y,r:d.xRingRadius*b}),u&&d.rings.map(w=>{const j=(w.innerRadius+w.outerRadius)/2*b,M=w.color===xo.WHITE?"#000000":"#ffffff",k=14;return A.jsxs("g",{children:[A.jsx(Hl,{x:g,y:y-j,fontSize:k,fill:M,children:w.score}),A.jsx(Hl,{x:g,y:y+j,fontSize:k,fill:M,children:w.score}),A.jsx(Hl,{x:g-j,y,fontSize:k,fill:M,children:w.score}),A.jsx(Hl,{x:g+j,y,fontSize:k,fill:M,children:w.score})]},`text-${w.ring}`)}),A.jsx(Hl,{x:g,y,fontSize:12,fill:"#000000",fontWeight:"bold",children:"X"}),t.map(w=>{const j=QE(w.x,w.y,a,o,e),M=j.x+(h-a)/2,k=j.y+(p-o)/2;return A.jsxs("g",{"data-arrow":"true",children:[A.jsx(v4,{cx:M,cy:k,r:6,$isX:w.isX,"data-arrow":"true"}),A.jsx(y4,{x:M,y:k,children:w.isX?"X":w.score})]},w.id)})]})})},w4=T.div`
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
`,S4=T.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  text-align: center;
`,E4=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: 8px;
  margin-bottom: 0;
`,so=T.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`,fo=T.div`
  font-size: 10px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 2px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,ho=T.div`
  font-size: ${e=>{switch(e.$size){case"small":return"12px";case"large":return"20px";default:return"16px"}}};
  font-weight: 700;
  color: ${e=>e.$color||"#1f2937"};
  line-height: 1.2;
`,A4=({session:e})=>A.jsxs(w4,{children:[A.jsx(S4,{children:"Session Statistics"}),A.jsxs(E4,{children:[A.jsxs(so,{children:[A.jsx(fo,{children:"Total Score"}),A.jsx(ho,{$color:"#1f2937","data-testid":"current-score",children:e.totalScore})]}),A.jsxs(so,{children:[A.jsx(fo,{children:"Average"}),A.jsx(ho,{$color:"#10b981",children:e.average.toFixed(1)})]}),A.jsxs(so,{children:[A.jsx(fo,{children:"X-Count"}),A.jsx(ho,{$color:"#ef4444",children:e.xCount})]}),A.jsxs(so,{children:[A.jsx(fo,{children:"10-Count"}),A.jsx(ho,{$color:"#3b82f6",children:e.tenCount})]}),A.jsxs(so,{children:[A.jsx(fo,{children:"Arrows"}),A.jsx(ho,{children:e.arrowCount})]}),A.jsxs(so,{children:[A.jsx(fo,{children:"Ends"}),A.jsx(ho,{children:e.ends.length})]})]})]}),O4=["compound","recurve","barebow","longbow","horse","yumi"],T4=["40cm","80cm","122cm"],Ts=[{value:10,label:"10m"},{value:18,label:"18m"},{value:20,label:"20m"},{value:30,label:"30m"},{value:40,label:"40m"},{value:50,label:"50m"},{value:60,label:"60m"},{value:70,label:"70m"},{value:90,label:"90m"}];Ts.map(e=>e.label);const pA={bowType:"recurve",targetSize:"122cm"},pf={displayName:{minLength:2,maxLength:50,pattern:/^[a-zA-Z0-9\s\-']*$/,messages:{invalid:"Display name can only contain letters, numbers, spaces, hyphens, and apostrophes",tooShort:"Display name must be at least 2 characters",tooLong:"Display name must be no more than 50 characters"}}},j4=pA.bowType,C4=Ts.find(e=>e.label==="18m")||Ts[1],M4=pA.targetSize,gp={defaultBowType:j4,defaultDistance:C4,defaultTargetSize:M4},k4=pf.displayName.minLength,go=pf.displayName.maxLength,_4=pf.displayName.pattern,Gc={displayName:pf.displayName.messages},mA=x.createContext(void 0);function iv(){const e=x.useContext(mA);if(e===void 0)throw new Error("useAppInit must be used within AppInitializationProvider");return e}function Q1(e){const t={};if(e.displayName!==void 0){const n=e.displayName.trim();n.length>0?n.length<k4?t.displayName=Gc.displayName.tooShort:n.length>go?t.displayName=Gc.displayName.tooLong:_4.test(n)||(t.displayName=Gc.displayName.invalid):e.displayName.length>go&&(t.displayName=Gc.displayName.tooLong)}return t}function mf(){const{profile:e,isLoading:t,refreshProfile:n}=iv(),[a,o]=x.useState({}),u=x.useCallback(d=>Q1({displayName:d}).displayName||null,[]),s=x.useCallback(async d=>{const h=Q1(d);if(o(h),Object.keys(h).length>0)return!1;try{const p={displayName:d.displayName.trim(),defaultBowType:d.defaultBowType,defaultDistance:d.defaultDistance,defaultTargetSize:d.defaultTargetSize};return await sr.createOrUpdateProfile(p),await n(),o({}),setTimeout(async()=>{try{const g=await sr.getProfile();if(g){const y={...g,createdAt:g.createdAt||Date.now(),updatedAt:g.updatedAt||Date.now()};window.dispatchEvent(new CustomEvent("profileUpdated",{detail:{profile:y}}))}}catch{}},100),!0}catch{return!1}},[n]),f=x.useCallback(async()=>{try{o({})}catch{}},[]);return{profile:e,isLoading:t,validationErrors:a,hasProfile:e!==null,saveProfile:s,validateDisplayName:u,clearProfile:f}}function gf(){const{profile:e}=mf();return{defaultBowType:e?.defaultBowType||gp.defaultBowType,defaultDistance:e?.defaultDistance||gp.defaultDistance,defaultTargetSize:e?.defaultTargetSize||gp.defaultTargetSize,profileUpdatedAt:e?.updatedAt||0}}function Pr(e){return`/archery/${e.replace(/^\//,"")}`}const F1={compound:{type:"compound",displayName:"Compound",iconPath:Pr("/images/bow/ic_bow_compound_black_24dp.svg"),isCompetitionBow:!0},recurve:{type:"recurve",displayName:"Recurve",iconPath:Pr("/images/bow/ic_bow_recurve_black_24dp.svg"),isCompetitionBow:!0},barebow:{type:"barebow",displayName:"Barebow",iconPath:Pr("/images/bow/ic_bow_bare_black_24dp.svg"),isCompetitionBow:!0},longbow:{type:"longbow",displayName:"Longbow",iconPath:Pr("/images/bow/ic_bow_long_black_24dp.svg"),isCompetitionBow:!1},horse:{type:"horse",displayName:"Horse",iconPath:Pr("/images/bow/ic_bow_horse_black_24dp.svg"),isCompetitionBow:!1},yumi:{type:"yumi",displayName:"Yumi",iconPath:Pr("/images/bow/ic_bow_yumi_black_24dp.svg"),isCompetitionBow:!1}};function ov(e,t){const{defaultBowType:n}=gf(),[a,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const h=p=>{const g=p.detail.profile;o(g.defaultBowType)};return window.addEventListener("profileUpdated",h),()=>window.removeEventListener("profileUpdated",h)},[]);const u=e?.arrows&&e.arrows.length>0&&e.bowType?e.bowType:a,s=Object.values(F1),f=x.useCallback(h=>{o(h),t?.(h)},[t]),d=F1[u];return{selectedBowType:u,selectedBowTypeConfig:d,availableBowTypes:s,selectBowType:f}}const W1=T.div`
  width: ${e=>e.$size}px;
  height: ${e=>e.$size}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,D4=T.img`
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
`,z4=T.div`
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
`,lv=({iconPath:e,alt:t,size:n=24,className:a})=>{const[o,u]=x.useState("loading"),s=()=>{u("loaded")},f=()=>{u("error")},d=t.charAt(0).toUpperCase();return o==="error"?A.jsx(W1,{$size:n,className:a,children:A.jsx(z4,{$size:n,title:t,children:d})}):A.jsx(W1,{$size:n,className:a,children:A.jsx(D4,{src:e,alt:t,$size:n,className:o,onLoad:s,onError:f})})},P4=T.div`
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
`,N4=T.div`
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
`,R4=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,L4=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,$4=T.div`
  padding: 20px 24px 24px;
`,U4=T.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,B4=T.button`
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
`,I4=T.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,q4=T.button`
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
`,gA=({isOpen:e,selectedBowType:t,availableBowTypes:n,onSelect:a,onClose:o})=>{const u=x.useRef(null),s=x.useRef({});x.useEffect(()=>{if(!e)return;const h=g=>{g.key==="Escape"&&o()},p=g=>{u.current&&!u.current.contains(g.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",p),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",p)}},[e,o]),x.useEffect(()=>{if(e){const h=s.current[t];h?h.focus():u.current?.querySelector("button[data-bow-type]")?.focus()}},[e,t]);const f=h=>{a(h),o()},d=h=>{const p=h.target;if(!p.closest('[role="radio"]'))return;const g=p.getAttribute("data-bow-type"),y=n.findIndex(S=>S.type===g);if(y===-1)return;const b=window.innerWidth<=768?2:3;let E=-1;switch(h.key){case"Enter":case" ":h.preventDefault(),f(g);return;case"ArrowRight":h.preventDefault(),E=(y+1)%n.length;break;case"ArrowLeft":h.preventDefault(),E=(y-1+n.length)%n.length;break;case"ArrowDown":h.preventDefault(),E=y+b,E>=n.length&&(E=E%b,E>=n.length&&(E=n.length-1));break;case"ArrowUp":h.preventDefault(),E=y-b,E<0&&(E=Math.floor((n.length-1)/b)*b+y%b,E>=n.length&&(E=n.length-1));break;default:return}if(E!==-1){const S=n[E].type;s.current[S]?.focus()}};return e?A.jsx(P4,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"bow-type-modal-title",children:A.jsxs(N4,{ref:u,children:[A.jsxs(R4,{children:[A.jsx(L4,{id:"bow-type-modal-title",children:"Select Bow Type"}),A.jsx(q4,{onClick:o,"aria-label":"Close bow type selector",title:"Close",children:"×"})]}),A.jsx($4,{children:A.jsx(U4,{role:"radiogroup","aria-labelledby":"bow-type-modal-title",onKeyDown:d,children:n.map(h=>A.jsxs(B4,{ref:p=>{s.current[h.type]=p},$isSelected:t===h.type,onClick:()=>f(h.type),"data-bow-type":h.type,role:"radio","aria-checked":t===h.type,"aria-label":`Select ${h.displayName} bow`,title:`Select ${h.displayName} bow`,children:[A.jsx(lv,{iconPath:h.iconPath,alt:`${h.displayName} bow icon`,size:32}),A.jsx(I4,{children:h.displayName})]},h.type))})})]})}):null},H4=T.button`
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
`,Y4=T.div`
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
`,G4=T.div`
  position: relative;
  display: flex;
  align-items: center;
`,K4=x.memo(({className:e,"data-testid":t})=>{const{selectedBowType:n,selectedBowTypeConfig:a,availableBowTypes:o,selectBowType:u}=ov(),[s,f]=x.useState(!1),d=()=>{f(!0)},h=()=>{f(!1)},p=g=>{u(g)};return A.jsxs(G4,{className:e,"data-testid":t,children:[A.jsxs(H4,{onClick:d,"aria-label":`Current bow type: ${a.displayName}. Click to change bow type.`,title:`Current: ${a.displayName} bow`,"data-testid":"bow-type-selector-button",children:[A.jsx(lv,{iconPath:a.iconPath,alt:`${a.displayName} bow`,size:28}),A.jsx("span",{style:{position:"absolute",left:"-9999px"},children:a.displayName}),A.jsx(Y4,{"aria-hidden":"true"})]}),A.jsx(gA,{isOpen:s,selectedBowType:n,availableBowTypes:o,onSelect:p,onClose:h})]})}),J1={"40cm":{size:"40cm",displayName:"40cm",description:"Indoor target (small)",diameter:eu["40cm"].totalDiameter},"80cm":{size:"80cm",displayName:"80cm",description:"Indoor target (large)",diameter:eu["80cm"].totalDiameter},"122cm":{size:"122cm",displayName:"122cm",description:"Outdoor target",diameter:eu["122cm"].totalDiameter}};function vA(e,t){const{defaultTargetSize:n}=gf(),[a,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const h=p=>{const g=p.detail.profile;o(g.defaultTargetSize)};return window.addEventListener("profileUpdated",h),()=>window.removeEventListener("profileUpdated",h)},[]);const u=e?.targetSize??a,s=Object.values(J1),f=x.useCallback(h=>{o(h),t?.(h)},[t]),d=J1[u];return{selectedTargetSize:u,selectedTargetConfig:d,availableTargetSizes:s,selectTargetSize:f}}const X4=T.div`
  width: ${e=>e.$iconSize}px;
  height: ${e=>e.$iconSize}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,V4=T.div`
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
`,uv=({size:e,iconSize:t=24,className:n})=>A.jsx(X4,{$iconSize:t,className:n,children:A.jsx(V4,{$iconSize:t,$targetSize:e})}),Z4=T.div`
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
`,Q4=T.div`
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
`,F4=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,W4=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,J4=T.div`
  padding: 20px 24px 24px;
`,e_=T.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
`,t_=T.button`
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
`,n_=T.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`,r_=T.span`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
`,a_=T.span`
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.2;
`,i_=T.button`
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
`,yA=({isOpen:e,selectedTargetSize:t,availableTargetSizes:n,onSelect:a,onClose:o})=>{const u=x.useRef(null),s=x.useRef({});x.useEffect(()=>{if(!e)return;const h=g=>{g.key==="Escape"&&o()},p=g=>{u.current&&!u.current.contains(g.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",p),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",p)}},[e,o]),x.useEffect(()=>{if(e){const h=s.current[t];h?h.focus():u.current?.querySelector("button[data-target-size]")?.focus()}},[e,t]);const f=h=>{a(h),o()},d=h=>{const p=h.target;if(!p.closest('[role="radio"]'))return;const g=p.getAttribute("data-target-size"),y=n.findIndex(E=>E.size===g);if(y===-1)return;let b=-1;switch(h.key){case"Enter":case" ":h.preventDefault(),f(g);return;case"ArrowDown":h.preventDefault(),b=(y+1)%n.length;break;case"ArrowUp":h.preventDefault(),b=(y-1+n.length)%n.length;break;default:return}if(b!==-1){const E=n[b].size;s.current[E]?.focus()}};return e?A.jsx(Z4,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"target-size-modal-title",children:A.jsxs(Q4,{ref:u,children:[A.jsxs(F4,{children:[A.jsx(W4,{id:"target-size-modal-title",children:"Select Target Size"}),A.jsx(i_,{onClick:o,"aria-label":"Close target size selector",title:"Close",children:"×"})]}),A.jsx(J4,{children:A.jsx(e_,{role:"radiogroup","aria-labelledby":"target-size-modal-title",onKeyDown:d,children:n.map(h=>A.jsxs(t_,{ref:p=>{s.current[h.size]=p},$isSelected:t===h.size,onClick:()=>f(h.size),"data-target-size":h.size,"data-testid":`target-size-option-${h.size}`,role:"radio","aria-checked":t===h.size,"aria-label":`Select ${h.displayName} target size. ${h.description}.`,title:`Select ${h.displayName} target size`,children:[A.jsx(uv,{size:h.size,iconSize:40}),A.jsxs(n_,{children:[A.jsx(r_,{children:h.displayName}),A.jsx(a_,{children:h.description})]})]},h.size))})})]})}):null},o_=T.button`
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
`,l_=T.div`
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
`,u_=T.div`
  position: relative;
  display: flex;
  align-items: center;
`,c_=x.memo(({currentEnd:e,onSelect:t,className:n,"data-testid":a})=>{const{selectedTargetSize:o,selectedTargetConfig:u,availableTargetSizes:s,selectTargetSize:f}=vA(e,t),[d,h]=x.useState(!1),p=()=>{h(!0)},g=()=>{h(!1)},y=b=>{f(b)};return A.jsxs(u_,{className:n,"data-testid":a,children:[A.jsxs(o_,{onClick:p,role:"button","aria-haspopup":"dialog","aria-label":`Current target size: ${u.displayName}. Click to change target size.`,title:`Current: ${u.displayName} target`,"data-testid":"target-size-selector-button",children:[A.jsx(uv,{size:o,iconSize:28}),A.jsx("span",{style:{position:"absolute",left:"-9999px"},children:u.displayName}),A.jsx(l_,{"aria-hidden":"true"})]}),A.jsx(yA,{isOpen:d,selectedTargetSize:o,availableTargetSizes:s,onSelect:y,onClose:g})]})});function bA(){const{profilePictureUrl:e,profilePictureMetadata:t,isLoading:n,refreshProfilePicture:a}=iv(),[o,u]=x.useState(null),[s,f]=x.useState(null),d=x.useCallback(async b=>{try{if(b.size>5*1024*1024)throw new Error("File size too large. Maximum size is 5MB.");if(!["image/jpeg","image/png","image/webp"].includes(b.type))throw new Error("Only JPEG, PNG, and WebP images are allowed.");try{return await sr.uploadProfilePicture(b),await a(),s&&URL.revokeObjectURL(s),u(null),f(null),!0}catch(S){const w=S;if(w.message?.includes("profile")||w.status===404){const j=URL.createObjectURL(b);return u(b),f(j),!0}else throw S}}catch{return!1}},[s,a]),h=x.useCallback(async()=>{try{return await sr.deleteProfilePicture(),await a(),!0}catch{return!1}},[a]),p=x.useCallback(async()=>{if(!o)return!1;try{return await sr.uploadProfilePicture(o),s&&URL.revokeObjectURL(s),u(null),f(null),await a(),!0}catch{return!1}},[o,s,a]),g=x.useCallback(()=>{s&&URL.revokeObjectURL(s),u(null),f(null)},[s]),y=s||e;return{profilePictureUrl:y,metadata:t,isLoading:n,hasProfilePicture:y!==null,hasTemporaryImage:o!==null,uploadProfilePicture:d,deleteProfilePicture:h,saveTemporaryImage:p,clearTemporaryImage:g}}const wo=new Map;async function ng(e,t){try{const n=wo.get(e);if(n)return n;const a=await fetch(e,{headers:{"X-Session-Token":t}});if(!a.ok)return null;const o=await a.blob(),u=URL.createObjectURL(o);return wo.set(e,u),u}catch{return null}}function xA(e){return wo.get(e)}function rg(e,t){wo.set(e,t)}function s_(){wo.forEach(e=>URL.revokeObjectURL(e)),wo.clear()}const qG=Object.freeze(Object.defineProperty({__proto__:null,cacheBlobUrl:rg,clearBlobUrlCache:s_,getCachedBlobUrl:xA,preloadImageToCache:ng},Symbol.toStringTag,{value:"Module"})),f_=T.img`
  /* Inherit all styling from parent */
`,cv=T.div`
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
`,d_=T(cv)`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
`,h_=T(cv)`
  background: #fef2f2;
  border: 2px dashed #fca5a5;
  color: #dc2626;
`,sv=({src:e,alt:t,className:n,onError:a,sessionToken:o})=>{const[u,s]=x.useState(null),[f,d]=x.useState(!1),[h,p]=x.useState(!0),g=x.useRef(null),y=x.useRef("");return x.useEffect(()=>{if(!e){p(!1);return}const b=xA(e);if(b){s(b),d(!1),p(!1),y.current=e;return}return p(!0),d(!1),y.current=e,g.current&&g.current.abort(),g.current=new AbortController,(async()=>{try{const S=o||await _a();if(!S)throw new Error("No session token available");const w=await fetch(e,{headers:{"X-Session-Token":S},signal:g.current?.signal});if(!w.ok)throw new Error(`HTTP ${w.status}`);const j=await w.blob(),M=URL.createObjectURL(j);rg(e,M),s(M),d(!1),p(!1)}catch(S){if(S instanceof Error&&S.name==="AbortError")return;try{const w=await fetch(e,{signal:g.current?.signal});if(!w.ok)throw new Error(`HTTP ${w.status}`);const j=await w.blob(),M=URL.createObjectURL(j);rg(e,M),s(M),d(!1),p(!1)}catch(w){if(w instanceof Error&&w.name==="AbortError")return;_a().then(j=>{}),d(!0),p(!1),a?.()}}})(),()=>{g.current&&g.current.abort()}},[e,o,a]),h?A.jsx(d_,{className:n,children:"Loading image..."}):f?A.jsx(h_,{className:n,children:"Failed to load image"}):u?A.jsx(f_,{src:u,alt:t,className:n}):A.jsx(cv,{className:n,children:"No image available"})},p_=T.button`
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
`,m_=T.img`
  width: 20px;
  height: 20px;
  object-fit: contain;

  @media (max-width: 768px) {
    width: 18px;
    height: 18px;
  }
`,g_=T.span`
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 1;
  color: #1e40af; /* Matching the hasProfile color */

  @media (max-width: 768px) {
    font-size: 14px;
  }
`,v_=T(sv)`
  width: 100%;
  height: 100%;
  border-radius: 6px; /* Match button border radius minus 2px */
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
`,y_=T.svg`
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
`,b_=x.memo(Yr.forwardRef(({onClick:e,className:t,"data-testid":n},a)=>{const{profile:o}=mf(),{profilePictureUrl:u,hasProfilePicture:s}=bA(),[f,d]=x.useState(null),[h,p]=x.useState(!1);x.useEffect(()=>{const S=w=>{d(w.detail.profile)};return window.addEventListener("profileUpdated",S),()=>window.removeEventListener("profileUpdated",S)},[]),x.useEffect(()=>{p(!1)},[u]);const g=f||o,y=g!==null,b=S=>{const w=S.split(" ").filter(Boolean);return w.length===0?"":w.length===1?w[0][0].toUpperCase():(w[0][0]+w[w.length-1][0]).toUpperCase()},E=()=>s&&u&&!h?A.jsx(v_,{src:u,alt:"Profile Picture",onError:()=>{p(!0)}}):y&&g?.displayName?A.jsx(g_,{children:b(g.displayName)}):A.jsx(m_,{src:Pr("/images/silhouette.png"),alt:"Profile Silhouette"});return A.jsxs(p_,{ref:a,$hasProfile:y||s,onClick:e,className:t,"data-testid":n,"aria-label":y?"Edit profile":"Create profile",title:y?"Edit profile":"Create profile",children:[E(),A.jsx(y_,{$hasProfile:y||s,viewBox:"0 0 24 24",role:"img","aria-hidden":"true",children:A.jsx("path",{d:"M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"})})]})}));function fv(e,t){const{defaultDistance:n}=gf(),[a,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const d=h=>{const p=h.detail.profile;o(p.defaultDistance)};return window.addEventListener("profileUpdated",d),()=>window.removeEventListener("profileUpdated",d)},[]);const u=e?.arrows&&e.arrows.length>0&&e.distance?e.distance:a,s=Ts,f=x.useCallback(d=>{o(d),t?.(d)},[t]);return{selectedDistance:u,availableDistances:s,selectDistance:f}}const x_=T.div`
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
`,w_=T.div`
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
`,S_=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,E_=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,A_=T.div`
  padding: 20px 24px 24px;
`,O_=T.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,T_=T.button`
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
`,j_=T.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,C_=T.button`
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
`,wA=({isOpen:e,selectedDistance:t,availableDistances:n,onSelect:a,onClose:o})=>{const u=x.useRef(null),s=x.useRef({});x.useEffect(()=>{if(!e)return;const h=g=>{g.key==="Escape"&&o()},p=g=>{u.current&&!u.current.contains(g.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",p),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",p)}},[e,o]),x.useEffect(()=>{if(e){const h=s.current[t.label];h&&h.focus()}},[e,t]);const f=h=>{a(h),o()},d=h=>{const p=h.target;if(!p.closest('[role="radio"]'))return;const g=p.getAttribute("data-distance"),y=n.findIndex(S=>S.label===g);if(y===-1)return;let b=-1;const E=window.innerWidth<=768?2:3;switch(h.key){case"Enter":case" ":h.preventDefault(),f(n[y]);return;case"ArrowRight":h.preventDefault(),b=(y+1)%n.length;break;case"ArrowLeft":h.preventDefault(),b=(y-1+n.length)%n.length;break;case"ArrowDown":h.preventDefault(),b=y+E,b>=n.length&&(b=b%E,b>=n.length&&(b=n.length-1));break;case"ArrowUp":h.preventDefault(),b=y-E,b<0&&(b=Math.floor((n.length-1)/E)*E+y%E,b>=n.length&&(b=n.length-1));break;default:return}if(b!==-1){const S=n[b];s.current[S.label]?.focus()}};return e?A.jsx(x_,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"distance-modal-title",children:A.jsxs(w_,{ref:u,children:[A.jsxs(S_,{children:[A.jsx(E_,{id:"distance-modal-title",children:"Select Distance"}),A.jsx(C_,{onClick:o,"aria-label":"Close distance selector",title:"Close",children:"×"})]}),A.jsx(A_,{children:A.jsx(O_,{role:"radiogroup","aria-labelledby":"distance-modal-title",onKeyDown:d,children:n.map(h=>A.jsx(T_,{ref:p=>{s.current[h.label]=p},$isSelected:t.label===h.label,onClick:()=>f(h),"data-distance":h.label,role:"radio","aria-checked":t.label===h.label,"aria-label":`Select ${h.label}`,title:`Select ${h.label}`,children:A.jsx(j_,{children:h.label})},h.label))})})]})}):null},M_=T.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`,k_=T.div`
  position: relative;
  width: 240px;
  height: 240px;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid #e5e7eb;
  background: #f9fafb;
  display: flex;
  align-items: center;
  justify-content: center;
`,__=T(sv)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,D_=T.div`
  width: 96px;
  height: 96px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 96px;
`,z_=T.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
`,vp=T.button`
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
`,P_=T.input`
  display: none;
`,yp=T.div`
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
`,N_=T.div`
  font-size: 12px;
  color: #ef4444;
  text-align: center;
  margin-top: 8px;
`,R_=T.div`
  font-size: 12px;
  color: #6b7280;
  text-align: center;
  max-width: 200px;

  @media (max-width: 768px) {
    display: none;
  }
`,L_=({className:e})=>{const{profilePictureUrl:t,hasProfilePicture:n,isLoading:a,uploadProfilePicture:o,deleteProfilePicture:u,saveTemporaryImage:s,hasTemporaryImage:f}=bA(),d=x.useRef(null),[h,p]=x.useState(null),[g,y]=x.useState(!1),b=x.useCallback(()=>{p("Failed to load profile picture")},[]);Yr.useEffect(()=>{const j=async()=>{if(f)try{await s()}catch{}};if(f)return window.addEventListener("profileUpdated",j),()=>window.removeEventListener("profileUpdated",j)},[f,s]);const E=()=>{p(null),d.current?.click()},S=async j=>{const M=j.target.files?.[0];if(M){y(!0),p(null);try{await o(M)||p("Failed to upload profile picture")}catch(k){p(k instanceof Error?k.message:"Upload failed")}finally{y(!1),d.current&&(d.current.value="")}}},w=async()=>{y(!0),p(null);try{await u()||p("Failed to delete profile picture")}catch(j){p(j instanceof Error?j.message:"Delete failed")}finally{y(!1)}};return A.jsxs(M_,{className:e,"data-testid":"profile-picture-upload",children:[A.jsx(k_,{"data-testid":"profile-picture-container",children:n&&t?A.jsx(__,{src:t,alt:"Profile Picture",onError:b,"data-testid":"profile-picture-preview"}):A.jsx(D_,{"data-testid":"profile-picture-placeholder",children:"👤"})}),A.jsx(z_,{children:n?A.jsxs(A.Fragment,{children:[A.jsx(vp,{type:"button",$variant:"secondary",onClick:E,disabled:a||g,"data-testid":"change-photo-button",children:g?A.jsx(yp,{}):"Change"}),A.jsx(vp,{type:"button",$variant:"danger",onClick:w,disabled:a||g,"data-testid":"remove-photo-button",children:g?A.jsx(yp,{}):"Remove"})]}):A.jsx(vp,{type:"button",$variant:"primary",onClick:E,disabled:a||g,"data-testid":"add-photo-button",children:g?A.jsx(yp,{}):"Add Photo"})}),A.jsx(R_,{children:"Supports JPEG, PNG, WebP up to 5MB"}),h&&A.jsx(N_,{"data-testid":"upload-error",children:h}),A.jsx(P_,{ref:d,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:S})]})};function $_(){navigator.storage?.persist&&navigator.storage.persisted().then(e=>e?!0:navigator.storage.persist()).then(e=>{}).catch(e=>{})}const SA="Data is stored on this device — export to back up; on iPhone, add to Home Screen to keep it.",ag="aircherlog-local-backup",EA=1;class xs extends Error{}const dv=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),hv=e=>typeof e=="string",dr=e=>typeof e=="string"&&e.length>0,it=e=>typeof e=="number"&&Number.isFinite(e),tu=e=>Number.isInteger(e)&&e>=0,js=e=>typeof e=="boolean",U_=e=>e===null||it(e),ew=e=>e===void 0||it(e),AA=e=>t=>typeof t=="string"&&e.includes(t),OA=AA(O4),TA=AA(T4),jA=e=>typeof e=="string"&&/\d/.test(e),B_=e=>Number.isInteger(e)&&e>=0&&e<=10,CA=e=>typeof e=="string"&&/^data:[^,]*;base64,/.test(e),I_={id:dr,display_name:hv,default_bow_type:OA,default_distance:jA,default_target_size:TA,created_at:it,updated_at:it},q_={id:dr,start_time:it,end_time:U_,total_score:it,arrow_count:tu,x_count:tu,ten_count:tu,average:it,is_complete:js,created_at:it,seq:it},H_={id:dr,session_id:dr,end_number:tu,end_total:it,num_arrows:tu,target_size:TA,distance:jA,bow_type:OA,created_at:it,seq:it},Y_={id:dr,end_id:dr,x_coord:it,y_coord:it,score:B_,is_x_ring:js,is_miss:js,hit_timestamp:it,created_at:it,seq:it},G_={id:dr,dataUrl:CA,mimeType:hv,fileSize:it,width:it,height:it,createdAt:it,updatedAt:it},K_={id:dr,endId:dr,sessionId:dr,dataUrl:CA,mimeType:hv,fileSize:it,width:ew,height:ew,createdAt:it,isSynced:e=>e===void 0||js(e)};function $r(e){throw new xs(`This backup is damaged (${e}).`)}function pv(e,t,n){dv(e)||$r(`${n} is not a record`);for(const[a,o]of Object.entries(t))o(e[a])||$r(`${n}.${a} is missing or invalid`);return e}function ws(e,t,n){Array.isArray(e)||$r(`${n} is missing`);const a=new Set;return e.map((o,u)=>{const s=pv(o,t,`${n}[${u}]`);return a.has(s.id)&&$r(`${n}[${u}].id is a duplicate`),a.add(s.id),s})}function X_(e){dv(e)||$r("data is missing");const t=e.user===null||e.user===void 0?null:pv(e.user,I_,"user"),n=ws(e.sessions,q_,"sessions"),a=ws(e.ends,H_,"ends"),o=ws(e.arrows,Y_,"arrows");(!Number.isInteger(e.seq)||e.seq<1)&&$r("seq is missing or invalid");const u=new Set(n.map(f=>f.id));a.forEach((f,d)=>{u.has(f.session_id)||$r(`ends[${d}] refers to a missing session`)});const s=new Set(a.map(f=>f.id));return o.forEach((f,d)=>{s.has(f.end_id)||$r(`arrows[${d}] refers to a missing end`)}),{user:t,sessions:n,ends:a,arrows:o,seq:e.seq}}function V_(e){let t;try{t=JSON.parse(e)}catch{throw new xs("This file is not valid JSON.")}if(!dv(t)||t.format!==ag)throw new xs("This file is not an AIrcherlog backup.");const{version:n}=t;if((typeof n!="number"||!Number.isInteger(n)||n<1)&&$r("version is missing or invalid"),n>EA)throw new xs("This backup was made by a newer version of the app. Update the app and try again.");const a=X_(t.data),o=t.profilePicture===null||t.profilePicture===void 0?null:pv(t.profilePicture,G_,"profilePicture"),u=t.endPictures===void 0?[]:ws(t.endPictures,K_,"endPictures");return{format:ag,version:n,exportedAt:String(t.exportedAt??""),data:a,profilePicture:o,endPictures:u}}function Z_(e){return new Promise((t,n)=>{const a=new FileReader;a.onload=()=>t(String(a.result)),a.onerror=()=>n(a.error),a.readAsDataURL(e)})}async function Q_(e){return(await fetch(e)).blob()}async function tw(e){const{blob:t,...n}=e;return{...n,dataUrl:await Z_(t)}}async function nw(e){const{dataUrl:t,...n}=e;return{...n,blob:await Q_(t)}}async function F_(){const[e,t,n]=await Promise.all([FE().exportData(),Ek(),Ak()]);return{format:ag,version:EA,exportedAt:new Date().toISOString(),data:e,profilePicture:t?await tw(t):null,endPictures:await Promise.all(n.map(tw))}}async function W_(){const e=await F_(),t=new Blob([JSON.stringify(e)],{type:"application/json"}),n=URL.createObjectURL(t),a=document.createElement("a");a.href=n,a.download=`aircherlog-backup-${e.exportedAt.slice(0,10)}.json`,document.body.appendChild(a),a.click(),document.body.removeChild(a),setTimeout(()=>URL.revokeObjectURL(n),1e4)}async function J_(e){let t,n;try{t=e.profilePicture?await nw(e.profilePicture):null,n=(await Promise.all(e.endPictures.map(nw))).map(a=>({...a,isSynced:!0}))}catch{throw new Error("Import failed: the pictures in this backup are damaged. Nothing was changed.")}try{await FE().replaceData(e.data,[{kind:"attachment",key:"profilePicture",value:t}])}catch{throw new Error("Import failed (storage error). The data on this device is unchanged.")}try{await Sk(n)}catch{throw new Error("Sessions were imported, but the end pictures could not be saved. Import the same file again to finish.")}}const eD=T.div`
  margin-bottom: 24px;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;

  @media (max-width: 768px) {
    margin-bottom: 16px;
  }
`,tD=T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
`,nD=T.p`
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #4b5563;
`,rD=T.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`,rw=T.button`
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
`,aD=T.p`
  margin: 8px 0 0 0;
  font-size: 13px;
  color: ${e=>e.$error?"#dc2626":"#047857"};
`;function iD(){const e=x.useRef(null),[t,n]=x.useState(!1),[a,o]=x.useState(null),u=async()=>{n(!0),o(null);try{await W_(),o({message:"Backup file downloaded.",error:!1})}catch{o({message:"Export failed.",error:!0})}finally{n(!1)}},s=async f=>{o(null);let d;try{d=V_(await f.text())}catch(p){o({message:p instanceof Error?p.message:"Invalid file.",error:!0});return}const h=d.data.sessions.length;if(window.confirm(`Replace all data on this device with this backup (${h} session${h===1?"":"s"})? Data not in the backup will be lost.`)){n(!0);try{await J_(d),window.location.reload()}catch(p){o({message:p instanceof Error?p.message:"Import failed.",error:!0}),n(!1)}}};return A.jsxs(eD,{"data-testid":"local-data-section",children:[A.jsx(tD,{children:"Your data"}),A.jsx(nD,{children:SA}),A.jsxs(rD,{children:[A.jsx(rw,{type:"button",onClick:u,disabled:t,"data-testid":"export-data-button",children:"Export data"}),A.jsx(rw,{type:"button",onClick:()=>e.current?.click(),disabled:t,"data-testid":"import-data-button",children:"Import data"}),A.jsx("input",{ref:e,type:"file",accept:"application/json,.json",style:{display:"none"},"data-testid":"import-data-input",onChange:f=>{const d=f.target.files?.[0];f.target.value="",d&&s(d)}})]}),a&&A.jsx(aD,{$error:a.error,role:"status",children:a.message})]})}const oD=T.div`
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

  @media (max-width: 768px) {
    align-items: flex-end;
    justify-content: stretch;
    padding: 0;
    /* Prevent pull-to-refresh on mobile */
    touch-action: none;
  }
`,lD=T.div`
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
  display: flex;
  flex-direction: column;
  /* Performance optimization */
  will-change: transform;
  backface-visibility: hidden;
  transform: translateZ(0);

  @media (max-width: 768px) {
    border-radius: 12px 12px 0 0;
    max-height: 85vh;
    margin: 0;
    /* Allow vertical scrolling but prevent other touch gestures */
    touch-action: pan-y;
    /* Use fixed positioning on mobile to prevent keyboard issues */
    position: relative;
  }
`,uD=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
  position: relative;

  @media (max-width: 768px) {
    padding: 16px 20px 12px;
  }
`,cD=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,sD=T.button`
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
  font-size: 18px;

  &:hover {
    background: #f3f4f6;
    color: #374151;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
  }
`,fD=T.div`
  padding: 20px 24px 24px;
  overflow-y: auto;
  flex: 1;
  -webkit-overflow-scrolling: touch;
  /* Prevent scroll chaining on mobile */
  overscroll-behavior: contain;
  /* Improve scrolling performance */
  will-change: scroll-position;

  @media (max-width: 768px) {
    padding: 16px 20px 20px;
  }
`,bp=T.div`
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 768px) {
    margin-bottom: 16px;
  }
`,dD=T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;

  @media (max-width: 768px) {
    font-size: 15px;
    margin: 0 0 12px 0;
  }
`,hD=T.div`
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }
`,pD=T.label`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
`,mD=T.input`
  width: 100%;
  padding: 12px 16px;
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
`,gD=T.div`
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
`,vD=T.span`
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`,yD=T.div`
  display: flex;
  gap: 12px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;

  @media (max-width: 768px) {
    margin-top: 16px;
    padding-top: 12px;
    gap: 8px;
  }
`,aw=T.button`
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
`,bD=T.a`
  display: block;
  width: fit-content;
  margin: 16px auto 0;
  font-size: 12px;
  color: #6b7280;
  text-decoration: none;

  &:hover,
  &:focus-visible {
    color: #374151;
    text-decoration: underline;
  }
`,xD=T.div`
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
`,wD=T.div`
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  margin-bottom: 16px;

  @media (max-width: 768px) {
    padding: 12px;
    gap: 8px;
    margin-bottom: 0;
  }
`,xp=T.div`
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  text-align: center;
  margin-top: 8px;
`,wp=T.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`,mv=T.button`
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
`,gv=T.div`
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
`,SD=({selectedBowType:e,availableBowTypes:t,onSelect:n,"data-testid":a})=>{const[o,u]=x.useState(!1),s=t.find(f=>f.type===e);return A.jsxs("div",{"data-testid":a,children:[A.jsxs(mv,{type:"button",onClick:()=>u(!0),"aria-label":`Current bow type: ${s?.displayName}. Click to change bow type.`,title:`Current: ${s?.displayName} bow`,"data-testid":"bow-type-selector-button",children:[A.jsx(lv,{iconPath:s?.iconPath||Pr("/images/bow/ic_bow_recurve_black_24dp.svg"),alt:`${s?.displayName} bow`,size:28}),A.jsx("span",{style:{position:"absolute",left:"-9999px"},children:s?.displayName}),A.jsx(gv,{"aria-hidden":"true"})]}),A.jsx(gA,{isOpen:o,selectedBowType:e,availableBowTypes:t,onSelect:n,onClose:()=>u(!1)})]})},ED=({selectedDistance:e,availableDistances:t,onSelect:n,"data-testid":a})=>{const[o,u]=x.useState(!1),s=e?.label||"Select Distance";return A.jsxs("div",{"data-testid":a,children:[A.jsxs(mv,{type:"button",onClick:()=>u(!0),"aria-label":`Current distance: ${s}. Click to change distance.`,title:`Current: ${s}`,"data-testid":"distance-selector-button",children:[s,A.jsx("span",{style:{position:"absolute",left:"-9999px"},children:s}),A.jsx(gv,{"aria-hidden":"true"})]}),A.jsx(wA,{isOpen:o,selectedDistance:e,availableDistances:t,onSelect:n,onClose:()=>u(!1)})]})},AD=({selectedTargetSize:e,availableTargetSizes:t,onSelect:n,"data-testid":a})=>{const[o,u]=x.useState(!1),s=t.find(f=>f.size===e);return A.jsxs("div",{"data-testid":a,children:[A.jsxs(mv,{type:"button",onClick:()=>u(!0),"aria-label":`Current target size: ${s?.displayName}. Click to change target size.`,title:`Current: ${s?.displayName} target`,"data-testid":"target-size-selector-button",children:[A.jsx(uv,{size:e,iconSize:28}),A.jsx("span",{style:{position:"absolute",left:"-9999px"},children:s?.displayName}),A.jsx(gv,{"aria-hidden":"true"})]}),A.jsx(yA,{isOpen:o,selectedTargetSize:e,availableTargetSizes:t,onSelect:n,onClose:()=>u(!1)})]})},OD=x.memo(({isOpen:e,onClose:t,triggerElementRef:n})=>{const a=x.useRef(null),o=x.useRef(null),u=x.useRef(null),s=x.useRef(null),{profile:f,saveProfile:d,validationErrors:h,validateDisplayName:p}=mf(),{availableBowTypes:g,selectedBowType:y}=ov(),{availableDistances:b,selectedDistance:E}=fv(),{availableTargetSizes:S,selectedTargetSize:w}=vA(),[j,M]=x.useState({displayName:"",defaultBowType:y,defaultDistance:E,defaultTargetSize:w}),[k,P]=x.useState(!1),[D,L]=x.useState(!1),[Y,Q]=x.useState(null);x.useEffect(()=>{e&&requestAnimationFrame(()=>{M({displayName:f?.displayName||"",defaultBowType:y,defaultDistance:E||b[0]||{value:18,label:"18m"},defaultTargetSize:w}),L(!1),Q(null)})},[e,f,y,E,w,b]),x.useEffect(()=>{if(j.displayName.length>go)Q(`Display name must be no more than ${go} characters`);else{const $=p(j.displayName);Q($)}},[j.displayName,p]),x.useEffect(()=>{!e&&n?.current&&n.current.focus()},[e,n]),x.useEffect(()=>{if(!e)return;const $={overflow:document.body.style.overflow,position:document.body.style.position,width:document.body.style.width};return document.body.style.overflow="hidden",document.body.style.position="fixed",document.body.style.width="100%",()=>{document.body.style.overflow=$.overflow,document.body.style.position=$.position,document.body.style.width=$.width}},[e]),x.useEffect(()=>{if(!e)return;const $=a.current?.querySelector("[data-modal-body]");if(!$)return;let X;const oe=()=>{if(document.activeElement instanceof HTMLElement){const fe=document.activeElement.tagName.toLowerCase();(fe==="input"||fe==="textarea")&&(clearTimeout(X),X=setTimeout(()=>{document.activeElement.blur()},100))}};return $.addEventListener("scroll",oe,{passive:!0}),()=>{$.removeEventListener("scroll",oe),clearTimeout(X)}},[e]),x.useEffect(()=>{if(!e)return;const $=oe=>{if(oe.key==="Escape"){t();return}if(oe.key==="Tab"){const fe=a.current?.querySelectorAll('input, select, button:not([disabled]), a[href], [tabindex="0"]');if(fe&&fe.length>0){const Se=fe[0],Re=fe[fe.length-1];oe.shiftKey&&document.activeElement===Se?(oe.preventDefault(),Re.focus()):!oe.shiftKey&&document.activeElement===Re&&(oe.preventDefault(),Se.focus())}}},X=oe=>{a.current&&!a.current.contains(oe.target)&&t()};return document.addEventListener("keydown",$),document.addEventListener("mousedown",X),()=>{document.removeEventListener("keydown",$),document.removeEventListener("mousedown",X)}},[e,t]),x.useEffect(()=>{e&&s.current&&requestAnimationFrame(()=>{s.current?.focus()})},[e]);const W=x.useCallback(($,X)=>{M(oe=>{const fe={...oe,[$]:X};return L(!0),fe})},[]),le=async $=>{$.preventDefault(),P(!0);try{await d(j)&&(L(!1),t(),window.dispatchEvent(new CustomEvent("profileSaveSuccess",{detail:{message:"Profile updated successfully"}})))}finally{P(!1)}},te=()=>{t()},ae=Y||h.displayName,ge=j.displayName.length>go,ye=D&&!k&&!ge;return e?A.jsx(oD,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"profile-modal-title",children:A.jsxs(lD,{ref:a,"data-testid":"profile-modal",children:[A.jsxs(uD,{children:[A.jsx(cD,{id:"profile-modal-title",children:"Edit Profile"}),A.jsx(sD,{ref:s,onClick:t,"aria-label":"Close profile editor",title:"Close",children:"×"})]}),A.jsxs(fD,{"data-modal-body":!0,children:[A.jsxs("form",{onSubmit:le,children:[A.jsx(bp,{children:A.jsx(L_,{})}),A.jsx(bp,{children:A.jsxs(hD,{children:[A.jsx(pD,{htmlFor:"displayName",children:"Name"}),A.jsx(mD,{ref:o,id:"displayName",type:"text",value:j.displayName,onChange:$=>W("displayName",$.target.value),placeholder:"Enter your name",maxLength:go+10,$hasError:!!ae,"aria-describedby":ae?"displayName-error":void 0}),ae&&A.jsxs(gD,{id:"displayName-error",role:"alert",children:[A.jsx(vD,{children:"⚠"}),ae]})]})}),A.jsxs(bp,{children:[A.jsx(dD,{children:"Archery Preferences"}),A.jsxs(wD,{children:[A.jsxs(wp,{children:[A.jsx(SD,{selectedBowType:j.defaultBowType,availableBowTypes:g,onSelect:$=>W("defaultBowType",$),"data-testid":"profile-bow-type-selector"}),A.jsx(xp,{children:"Bow Type"})]}),A.jsxs(wp,{children:[A.jsx(ED,{selectedDistance:j.defaultDistance,availableDistances:b,onSelect:$=>W("defaultDistance",$),"data-testid":"profile-distance-selector"}),A.jsx(xp,{children:"Distance"})]}),A.jsxs(wp,{children:[A.jsx(AD,{selectedTargetSize:j.defaultTargetSize,availableTargetSizes:S,onSelect:$=>W("defaultTargetSize",$),"data-testid":"profile-target-size-selector"}),A.jsx(xp,{children:"Target Size"})]})]})]}),A.jsx(iD,{}),A.jsxs(yD,{children:[A.jsx(aw,{ref:u,type:"submit",$variant:"primary",disabled:!ye,"aria-label":"Save",title:"Save",children:k?A.jsx(xD,{}):A.jsx("span",{style:{color:"#10b981"},children:"✓"})}),A.jsxs(aw,{type:"button",$variant:"secondary",onClick:te,disabled:k,"aria-label":"Cancel",title:"Cancel",children:[A.jsx("span",{style:{color:"#ef4444"},children:"✕"}),A.jsx("span",{style:{position:"absolute",left:"-9999px"},children:"Cancel"})]})]})]}),A.jsx(bD,{href:Pr("about/"),"data-testid":"about-link",children:"About"})]})]})}):null});function TD(e,t=!0){const[n,a]=x.useState({bowType:"all",distance:"all",targetSize:"all",timeRangeType:"sessions",timeRangeValue:10}),[o,u]=x.useState(null),[s,f]=x.useState(!1),[d,h]=x.useState(null),p=x.useCallback(async()=>{f(!0),h(null);try{const y=await Wn.getMetrics(n);u(y)}catch(y){const b=y instanceof Error?y.message:"Failed to fetch metrics";h(b)}finally{f(!1)}},[n]),g=x.useCallback(async()=>{await p()},[p]);return x.useEffect(()=>{t&&p()},[p,t]),{data:o,loading:s,error:d,filters:n,setFilters:a,refetch:g}}const jD=T.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,CD=T.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,MD=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,Kc=T.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Xc=T.label`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.3px;
`,Vc=T.select`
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
`,kD=T.input`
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
`,_D=T.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`,DD=T.button`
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
`,zD=T.div`
  display: flex;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`,PD=({filters:e,onFiltersChange:t})=>{const n=d=>{t({...e,bowType:d.target.value})},a=d=>{t({...e,distance:d.target.value})},o=d=>{t({...e,targetSize:d.target.value})},u=d=>{t({...e,timeRangeType:d.target.value})},s=d=>{const h=parseInt(d.target.value,10);!isNaN(h)&&h>0&&t({...e,timeRangeValue:h})},f=()=>{t({bowType:"all",distance:"all",targetSize:"all",timeRangeType:"sessions",timeRangeValue:10})};return A.jsxs(jD,{children:[A.jsx(CD,{children:"Filter Metrics"}),A.jsxs(MD,{children:[A.jsxs(Kc,{children:[A.jsx(Xc,{htmlFor:"bow-type-filter",children:"Bow Type"}),A.jsxs(Vc,{id:"bow-type-filter",value:e.bowType,onChange:n,children:[A.jsx("option",{value:"all",children:"All Bow Types"}),A.jsx("option",{value:"compound",children:"Compound"}),A.jsx("option",{value:"recurve",children:"Recurve"}),A.jsx("option",{value:"barebow",children:"Barebow"}),A.jsx("option",{value:"longbow",children:"Longbow"}),A.jsx("option",{value:"horse",children:"Horse Bow"}),A.jsx("option",{value:"yumi",children:"Yumi"})]})]}),A.jsxs(Kc,{children:[A.jsx(Xc,{htmlFor:"distance-filter",children:"Distance"}),A.jsxs(Vc,{id:"distance-filter",value:e.distance,onChange:a,children:[A.jsx("option",{value:"all",children:"All Distances"}),A.jsx("option",{value:"18",children:"18m"}),A.jsx("option",{value:"25",children:"25m"}),A.jsx("option",{value:"30",children:"30m"}),A.jsx("option",{value:"50",children:"50m"}),A.jsx("option",{value:"60",children:"60m"}),A.jsx("option",{value:"70",children:"70m"}),A.jsx("option",{value:"90",children:"90m"})]})]}),A.jsxs(Kc,{children:[A.jsx(Xc,{htmlFor:"target-size-filter",children:"Target Size"}),A.jsxs(Vc,{id:"target-size-filter",value:e.targetSize,onChange:o,children:[A.jsx("option",{value:"all",children:"All Target Sizes"}),A.jsx("option",{value:"40cm",children:"40cm"}),A.jsx("option",{value:"80cm",children:"80cm"}),A.jsx("option",{value:"122cm",children:"122cm"})]})]}),A.jsxs(Kc,{children:[A.jsx(Xc,{htmlFor:"time-range-filter",children:"Time Range"}),A.jsxs(_D,{children:[A.jsxs(Vc,{id:"time-range-filter",value:e.timeRangeType,onChange:u,children:[A.jsx("option",{value:"sessions",children:"Sessions"}),A.jsx("option",{value:"days",children:"Days"})]}),A.jsx(kD,{type:"number",min:"1",value:e.timeRangeValue,onChange:s,placeholder:"Value"})]})]})]}),A.jsx(zD,{children:A.jsx(DD,{onClick:f,children:"Reset to Defaults"})})]})},ND=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,Sp=T.div`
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
`,Ep=T.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
`,Ap=T.div`
  font-size: 36px;
  font-weight: 700;
  color: ${e=>e.$color||"#1f2937"};
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`,iw=T.span`
  font-size: 20px;
  font-weight: 600;
  margin-left: 4px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`,RD=({summary:e})=>{const t=(a,o=1)=>a.toFixed(o),n=a=>a.toFixed(1);return A.jsxs(ND,{children:[A.jsxs(Sp,{"data-testid":"average-stat",children:[A.jsx(Ep,{children:"Average Per Arrow"}),A.jsx(Ap,{$color:"#10b981",children:t(e.averagePerArrow,2)})]}),A.jsxs(Sp,{"data-testid":"x-rate-stat",children:[A.jsx(Ep,{children:"X-Ring Rate"}),A.jsxs(Ap,{$color:"#ef4444",children:[n(e.xRate),A.jsx(iw,{children:"%"})]})]}),A.jsxs(Sp,{"data-testid":"ten-rate-stat",children:[A.jsx(Ep,{children:"10-Ring Rate"}),A.jsxs(Ap,{$color:"#3b82f6",children:[n(e.tenRate),A.jsx(iw,{children:"%"})]})]})]})};function MA(e){var t,n,a="";if(typeof e=="string"||typeof e=="number")a+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=MA(e[t]))&&(a&&(a+=" "),a+=n)}else for(n in e)e[n]&&(a&&(a+=" "),a+=n);return a}function nt(){for(var e,t,n=0,a="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=MA(e))&&(a&&(a+=" "),a+=t);return a}var LD=["dangerouslySetInnerHTML","onCopy","onCopyCapture","onCut","onCutCapture","onPaste","onPasteCapture","onCompositionEnd","onCompositionEndCapture","onCompositionStart","onCompositionStartCapture","onCompositionUpdate","onCompositionUpdateCapture","onFocus","onFocusCapture","onBlur","onBlurCapture","onChange","onChangeCapture","onBeforeInput","onBeforeInputCapture","onInput","onInputCapture","onReset","onResetCapture","onSubmit","onSubmitCapture","onInvalid","onInvalidCapture","onLoad","onLoadCapture","onError","onErrorCapture","onKeyDown","onKeyDownCapture","onKeyPress","onKeyPressCapture","onKeyUp","onKeyUpCapture","onAbort","onAbortCapture","onCanPlay","onCanPlayCapture","onCanPlayThrough","onCanPlayThroughCapture","onDurationChange","onDurationChangeCapture","onEmptied","onEmptiedCapture","onEncrypted","onEncryptedCapture","onEnded","onEndedCapture","onLoadedData","onLoadedDataCapture","onLoadedMetadata","onLoadedMetadataCapture","onLoadStart","onLoadStartCapture","onPause","onPauseCapture","onPlay","onPlayCapture","onPlaying","onPlayingCapture","onProgress","onProgressCapture","onRateChange","onRateChangeCapture","onSeeked","onSeekedCapture","onSeeking","onSeekingCapture","onStalled","onStalledCapture","onSuspend","onSuspendCapture","onTimeUpdate","onTimeUpdateCapture","onVolumeChange","onVolumeChangeCapture","onWaiting","onWaitingCapture","onAuxClick","onAuxClickCapture","onClick","onClickCapture","onContextMenu","onContextMenuCapture","onDoubleClick","onDoubleClickCapture","onDrag","onDragCapture","onDragEnd","onDragEndCapture","onDragEnter","onDragEnterCapture","onDragExit","onDragExitCapture","onDragLeave","onDragLeaveCapture","onDragOver","onDragOverCapture","onDragStart","onDragStartCapture","onDrop","onDropCapture","onMouseDown","onMouseDownCapture","onMouseEnter","onMouseLeave","onMouseMove","onMouseMoveCapture","onMouseOut","onMouseOutCapture","onMouseOver","onMouseOverCapture","onMouseUp","onMouseUpCapture","onSelect","onSelectCapture","onTouchCancel","onTouchCancelCapture","onTouchEnd","onTouchEndCapture","onTouchMove","onTouchMoveCapture","onTouchStart","onTouchStartCapture","onPointerDown","onPointerDownCapture","onPointerMove","onPointerMoveCapture","onPointerUp","onPointerUpCapture","onPointerCancel","onPointerCancelCapture","onPointerEnter","onPointerEnterCapture","onPointerLeave","onPointerLeaveCapture","onPointerOver","onPointerOverCapture","onPointerOut","onPointerOutCapture","onGotPointerCapture","onGotPointerCaptureCapture","onLostPointerCapture","onLostPointerCaptureCapture","onScroll","onScrollCapture","onWheel","onWheelCapture","onAnimationStart","onAnimationStartCapture","onAnimationEnd","onAnimationEndCapture","onAnimationIteration","onAnimationIterationCapture","onTransitionEnd","onTransitionEndCapture"];function vv(e){if(typeof e!="string")return!1;var t=LD;return t.includes(e)}var $D=["aria-activedescendant","aria-atomic","aria-autocomplete","aria-busy","aria-checked","aria-colcount","aria-colindex","aria-colspan","aria-controls","aria-current","aria-describedby","aria-details","aria-disabled","aria-errormessage","aria-expanded","aria-flowto","aria-haspopup","aria-hidden","aria-invalid","aria-keyshortcuts","aria-label","aria-labelledby","aria-level","aria-live","aria-modal","aria-multiline","aria-multiselectable","aria-orientation","aria-owns","aria-placeholder","aria-posinset","aria-pressed","aria-readonly","aria-relevant","aria-required","aria-roledescription","aria-rowcount","aria-rowindex","aria-rowspan","aria-selected","aria-setsize","aria-sort","aria-valuemax","aria-valuemin","aria-valuenow","aria-valuetext","className","color","height","id","lang","max","media","method","min","name","style","target","width","role","tabIndex","accentHeight","accumulate","additive","alignmentBaseline","allowReorder","alphabetic","amplitude","arabicForm","ascent","attributeName","attributeType","autoReverse","azimuth","baseFrequency","baselineShift","baseProfile","bbox","begin","bias","by","calcMode","capHeight","clip","clipPath","clipPathUnits","clipRule","colorInterpolation","colorInterpolationFilters","colorProfile","colorRendering","contentScriptType","contentStyleType","cursor","cx","cy","d","decelerate","descent","diffuseConstant","direction","display","divisor","dominantBaseline","dur","dx","dy","edgeMode","elevation","enableBackground","end","exponent","externalResourcesRequired","fill","fillOpacity","fillRule","filter","filterRes","filterUnits","floodColor","floodOpacity","focusable","fontFamily","fontSize","fontSizeAdjust","fontStretch","fontStyle","fontVariant","fontWeight","format","from","fx","fy","g1","g2","glyphName","glyphOrientationHorizontal","glyphOrientationVertical","glyphRef","gradientTransform","gradientUnits","hanging","horizAdvX","horizOriginX","href","ideographic","imageRendering","in2","in","intercept","k1","k2","k3","k4","k","kernelMatrix","kernelUnitLength","kerning","keyPoints","keySplines","keyTimes","lengthAdjust","letterSpacing","lightingColor","limitingConeAngle","local","markerEnd","markerHeight","markerMid","markerStart","markerUnits","markerWidth","mask","maskContentUnits","maskUnits","mathematical","mode","numOctaves","offset","opacity","operator","order","orient","orientation","origin","overflow","overlinePosition","overlineThickness","paintOrder","panose1","pathLength","patternContentUnits","patternTransform","patternUnits","pointerEvents","pointsAtX","pointsAtY","pointsAtZ","preserveAlpha","preserveAspectRatio","primitiveUnits","r","radius","refX","refY","renderingIntent","repeatCount","repeatDur","requiredExtensions","requiredFeatures","restart","result","rotate","rx","ry","seed","shapeRendering","slope","spacing","specularConstant","specularExponent","speed","spreadMethod","startOffset","stdDeviation","stemh","stemv","stitchTiles","stopColor","stopOpacity","strikethroughPosition","strikethroughThickness","string","stroke","strokeDasharray","strokeDashoffset","strokeLinecap","strokeLinejoin","strokeMiterlimit","strokeOpacity","strokeWidth","surfaceScale","systemLanguage","tableValues","targetX","targetY","textAnchor","textDecoration","textLength","textRendering","to","transform","u1","u2","underlinePosition","underlineThickness","unicode","unicodeBidi","unicodeRange","unitsPerEm","vAlphabetic","values","vectorEffect","version","vertAdvY","vertOriginX","vertOriginY","vHanging","vIdeographic","viewTarget","visibility","vMathematical","widths","wordSpacing","writingMode","x1","x2","x","xChannelSelector","xHeight","xlinkActuate","xlinkArcrole","xlinkHref","xlinkRole","xlinkShow","xlinkTitle","xlinkType","xmlBase","xmlLang","xmlns","xmlnsXlink","xmlSpace","y1","y2","y","yChannelSelector","z","zoomAndPan","ref","key","angle"];function kA(e){if(typeof e!="string")return!1;var t=$D;return t.includes(e)}function _A(e){return typeof e=="string"&&e.startsWith("data-")}function pr(e){var t=Object.entries(e).filter(n=>{var[a]=n;return kA(a)||_A(a)});return Object.fromEntries(t)}function vf(e){if(e==null)return null;if(x.isValidElement(e)&&typeof e.props=="object"&&e.props!==null){var t=e.props;return pr(t)}return typeof e=="object"&&!Array.isArray(e)?pr(e):null}function Bn(e){var t=Object.entries(e).filter(n=>{var[a]=n;return kA(a)||_A(a)||vv(a)});return Object.fromEntries(t)}function UD(e){return e==null?null:x.isValidElement(e)?Bn(e.props):typeof e=="object"&&!Array.isArray(e)?Bn(e):null}var BD=["children","width","height","viewBox","className","style","title","desc"];function ig(){return ig=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},ig.apply(null,arguments)}function ID(e,t){if(e==null)return{};var n,a,o=qD(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function qD(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var DA=x.forwardRef((e,t)=>{var{children:n,width:a,height:o,viewBox:u,className:s,style:f,title:d,desc:h}=e,p=ID(e,BD),g=u||{width:a,height:o,x:0,y:0},y=nt("recharts-surface",s);return x.createElement("svg",ig({},Bn(p),{className:y,width:a,height:o,style:f,viewBox:"".concat(g.x," ").concat(g.y," ").concat(g.width," ").concat(g.height),ref:t}),x.createElement("title",null,d),x.createElement("desc",null,h),n)}),HD=["children","className"];function og(){return og=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},og.apply(null,arguments)}function YD(e,t){if(e==null)return{};var n,a,o=GD(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function GD(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var Do=x.forwardRef((e,t)=>{var{children:n,className:a}=e,o=YD(e,HD),u=nt("recharts-layer",a);return x.createElement("g",og({className:u},Bn(o),{ref:t}),n)}),KD=x.createContext(null);function ft(e){return function(){return e}}const lg=Math.PI,ug=2*lg,ai=1e-6,XD=ug-ai;function zA(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function VD(e){let t=Math.floor(e);if(!(t>=0))throw new Error(`invalid digits: ${e}`);if(t>15)return zA;const n=10**t;return function(a){this._+=a[0];for(let o=1,u=a.length;o<u;++o)this._+=Math.round(arguments[o]*n)/n+a[o]}}class ZD{constructor(t){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=t==null?zA:VD(t)}moveTo(t,n){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(t,n){this._append`L${this._x1=+t},${this._y1=+n}`}quadraticCurveTo(t,n,a,o){this._append`Q${+t},${+n},${this._x1=+a},${this._y1=+o}`}bezierCurveTo(t,n,a,o,u,s){this._append`C${+t},${+n},${+a},${+o},${this._x1=+u},${this._y1=+s}`}arcTo(t,n,a,o,u){if(t=+t,n=+n,a=+a,o=+o,u=+u,u<0)throw new Error(`negative radius: ${u}`);let s=this._x1,f=this._y1,d=a-t,h=o-n,p=s-t,g=f-n,y=p*p+g*g;if(this._x1===null)this._append`M${this._x1=t},${this._y1=n}`;else if(y>ai)if(!(Math.abs(g*d-h*p)>ai)||!u)this._append`L${this._x1=t},${this._y1=n}`;else{let b=a-s,E=o-f,S=d*d+h*h,w=b*b+E*E,j=Math.sqrt(S),M=Math.sqrt(y),k=u*Math.tan((lg-Math.acos((S+y-w)/(2*j*M)))/2),P=k/M,D=k/j;Math.abs(P-1)>ai&&this._append`L${t+P*p},${n+P*g}`,this._append`A${u},${u},0,0,${+(g*b>p*E)},${this._x1=t+D*d},${this._y1=n+D*h}`}}arc(t,n,a,o,u,s){if(t=+t,n=+n,a=+a,s=!!s,a<0)throw new Error(`negative radius: ${a}`);let f=a*Math.cos(o),d=a*Math.sin(o),h=t+f,p=n+d,g=1^s,y=s?o-u:u-o;this._x1===null?this._append`M${h},${p}`:(Math.abs(this._x1-h)>ai||Math.abs(this._y1-p)>ai)&&this._append`L${h},${p}`,a&&(y<0&&(y=y%ug+ug),y>XD?this._append`A${a},${a},0,1,${g},${t-f},${n-d}A${a},${a},0,1,${g},${this._x1=h},${this._y1=p}`:y>ai&&this._append`A${a},${a},0,${+(y>=lg)},${g},${this._x1=t+a*Math.cos(u)},${this._y1=n+a*Math.sin(u)}`)}rect(t,n,a,o){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${a=+a}v${+o}h${-a}Z`}toString(){return this._}}function PA(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{const a=Math.floor(n);if(!(a>=0))throw new RangeError(`invalid digits: ${n}`);t=a}return e},()=>new ZD(t)}function yv(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function NA(e){this._context=e}NA.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:this._context.lineTo(e,t);break}}};function yf(e){return new NA(e)}function RA(e){return e[0]}function LA(e){return e[1]}function $A(e,t){var n=ft(!0),a=null,o=yf,u=null,s=PA(f);e=typeof e=="function"?e:e===void 0?RA:ft(e),t=typeof t=="function"?t:t===void 0?LA:ft(t);function f(d){var h,p=(d=yv(d)).length,g,y=!1,b;for(a==null&&(u=o(b=s())),h=0;h<=p;++h)!(h<p&&n(g=d[h],h,d))===y&&((y=!y)?u.lineStart():u.lineEnd()),y&&u.point(+e(g,h,d),+t(g,h,d));if(b)return u=null,b+""||null}return f.x=function(d){return arguments.length?(e=typeof d=="function"?d:ft(+d),f):e},f.y=function(d){return arguments.length?(t=typeof d=="function"?d:ft(+d),f):t},f.defined=function(d){return arguments.length?(n=typeof d=="function"?d:ft(!!d),f):n},f.curve=function(d){return arguments.length?(o=d,a!=null&&(u=o(a)),f):o},f.context=function(d){return arguments.length?(d==null?a=u=null:u=o(a=d),f):a},f}function Zc(e,t,n){var a=null,o=ft(!0),u=null,s=yf,f=null,d=PA(h);e=typeof e=="function"?e:e===void 0?RA:ft(+e),t=typeof t=="function"?t:ft(t===void 0?0:+t),n=typeof n=="function"?n:n===void 0?LA:ft(+n);function h(g){var y,b,E,S=(g=yv(g)).length,w,j=!1,M,k=new Array(S),P=new Array(S);for(u==null&&(f=s(M=d())),y=0;y<=S;++y){if(!(y<S&&o(w=g[y],y,g))===j)if(j=!j)b=y,f.areaStart(),f.lineStart();else{for(f.lineEnd(),f.lineStart(),E=y-1;E>=b;--E)f.point(k[E],P[E]);f.lineEnd(),f.areaEnd()}j&&(k[y]=+e(w,y,g),P[y]=+t(w,y,g),f.point(a?+a(w,y,g):k[y],n?+n(w,y,g):P[y]))}if(M)return f=null,M+""||null}function p(){return $A().defined(o).curve(s).context(u)}return h.x=function(g){return arguments.length?(e=typeof g=="function"?g:ft(+g),a=null,h):e},h.x0=function(g){return arguments.length?(e=typeof g=="function"?g:ft(+g),h):e},h.x1=function(g){return arguments.length?(a=g==null?null:typeof g=="function"?g:ft(+g),h):a},h.y=function(g){return arguments.length?(t=typeof g=="function"?g:ft(+g),n=null,h):t},h.y0=function(g){return arguments.length?(t=typeof g=="function"?g:ft(+g),h):t},h.y1=function(g){return arguments.length?(n=g==null?null:typeof g=="function"?g:ft(+g),h):n},h.lineX0=h.lineY0=function(){return p().x(e).y(t)},h.lineY1=function(){return p().x(e).y(n)},h.lineX1=function(){return p().x(a).y(t)},h.defined=function(g){return arguments.length?(o=typeof g=="function"?g:ft(!!g),h):o},h.curve=function(g){return arguments.length?(s=g,u!=null&&(f=s(u)),h):s},h.context=function(g){return arguments.length?(g==null?u=f=null:f=s(u=g),h):u},h}class UA{constructor(t,n){this._context=t,this._x=n}areaStart(){this._line=0}areaEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line}point(t,n){switch(t=+t,n=+n,this._point){case 0:{this._point=1,this._line?this._context.lineTo(t,n):this._context.moveTo(t,n);break}case 1:this._point=2;default:{this._x?this._context.bezierCurveTo(this._x0=(this._x0+t)/2,this._y0,this._x0,n,t,n):this._context.bezierCurveTo(this._x0,this._y0=(this._y0+n)/2,t,this._y0,t,n);break}}this._x0=t,this._y0=n}}function QD(e){return new UA(e,!0)}function FD(e){return new UA(e,!1)}function Cs(){}function Ms(e,t,n){e._context.bezierCurveTo((2*e._x0+e._x1)/3,(2*e._y0+e._y1)/3,(e._x0+2*e._x1)/3,(e._y0+2*e._y1)/3,(e._x0+4*e._x1+t)/6,(e._y0+4*e._y1+n)/6)}function BA(e){this._context=e}BA.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:Ms(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:Ms(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function WD(e){return new BA(e)}function IA(e){this._context=e}IA.prototype={areaStart:Cs,areaEnd:Cs,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._y0=this._y1=this._y2=this._y3=this._y4=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x2,this._y2),this._context.closePath();break}case 2:{this._context.moveTo((this._x2+2*this._x3)/3,(this._y2+2*this._y3)/3),this._context.lineTo((this._x3+2*this._x2)/3,(this._y3+2*this._y2)/3),this._context.closePath();break}case 3:{this.point(this._x2,this._y2),this.point(this._x3,this._y3),this.point(this._x4,this._y4);break}}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x2=e,this._y2=t;break;case 1:this._point=2,this._x3=e,this._y3=t;break;case 2:this._point=3,this._x4=e,this._y4=t,this._context.moveTo((this._x0+4*this._x1+e)/6,(this._y0+4*this._y1+t)/6);break;default:Ms(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function JD(e){return new IA(e)}function qA(e){this._context=e}qA.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3;var n=(this._x0+4*this._x1+e)/6,a=(this._y0+4*this._y1+t)/6;this._line?this._context.lineTo(n,a):this._context.moveTo(n,a);break;case 3:this._point=4;default:Ms(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function ez(e){return new qA(e)}function HA(e){this._context=e}HA.prototype={areaStart:Cs,areaEnd:Cs,lineStart:function(){this._point=0},lineEnd:function(){this._point&&this._context.closePath()},point:function(e,t){e=+e,t=+t,this._point?this._context.lineTo(e,t):(this._point=1,this._context.moveTo(e,t))}};function tz(e){return new HA(e)}function ow(e){return e<0?-1:1}function lw(e,t,n){var a=e._x1-e._x0,o=t-e._x1,u=(e._y1-e._y0)/(a||o<0&&-0),s=(n-e._y1)/(o||a<0&&-0),f=(u*o+s*a)/(a+o);return(ow(u)+ow(s))*Math.min(Math.abs(u),Math.abs(s),.5*Math.abs(f))||0}function uw(e,t){var n=e._x1-e._x0;return n?(3*(e._y1-e._y0)/n-t)/2:t}function Op(e,t,n){var a=e._x0,o=e._y0,u=e._x1,s=e._y1,f=(u-a)/3;e._context.bezierCurveTo(a+f,o+f*t,u-f,s-f*n,u,s)}function ks(e){this._context=e}ks.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:Op(this,this._t0,uw(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){var n=NaN;if(e=+e,t=+t,!(e===this._x1&&t===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,Op(this,uw(this,n=lw(this,e,t)),n);break;default:Op(this,this._t0,n=lw(this,e,t));break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t,this._t0=n}}};function YA(e){this._context=new GA(e)}(YA.prototype=Object.create(ks.prototype)).point=function(e,t){ks.prototype.point.call(this,t,e)};function GA(e){this._context=e}GA.prototype={moveTo:function(e,t){this._context.moveTo(t,e)},closePath:function(){this._context.closePath()},lineTo:function(e,t){this._context.lineTo(t,e)},bezierCurveTo:function(e,t,n,a,o,u){this._context.bezierCurveTo(t,e,a,n,u,o)}};function nz(e){return new ks(e)}function rz(e){return new YA(e)}function KA(e){this._context=e}KA.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=[],this._y=[]},lineEnd:function(){var e=this._x,t=this._y,n=e.length;if(n)if(this._line?this._context.lineTo(e[0],t[0]):this._context.moveTo(e[0],t[0]),n===2)this._context.lineTo(e[1],t[1]);else for(var a=cw(e),o=cw(t),u=0,s=1;s<n;++u,++s)this._context.bezierCurveTo(a[0][u],o[0][u],a[1][u],o[1][u],e[s],t[s]);(this._line||this._line!==0&&n===1)&&this._context.closePath(),this._line=1-this._line,this._x=this._y=null},point:function(e,t){this._x.push(+e),this._y.push(+t)}};function cw(e){var t,n=e.length-1,a,o=new Array(n),u=new Array(n),s=new Array(n);for(o[0]=0,u[0]=2,s[0]=e[0]+2*e[1],t=1;t<n-1;++t)o[t]=1,u[t]=4,s[t]=4*e[t]+2*e[t+1];for(o[n-1]=2,u[n-1]=7,s[n-1]=8*e[n-1]+e[n],t=1;t<n;++t)a=o[t]/u[t-1],u[t]-=a,s[t]-=a*s[t-1];for(o[n-1]=s[n-1]/u[n-1],t=n-2;t>=0;--t)o[t]=(s[t]-o[t+1])/u[t];for(u[n-1]=(e[n]+o[n-1])/2,t=0;t<n-1;++t)u[t]=2*e[t+1]-o[t+1];return[o,u]}function az(e){return new KA(e)}function bf(e,t){this._context=e,this._t=t}bf.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=this._y=NaN,this._point=0},lineEnd:function(){0<this._t&&this._t<1&&this._point===2&&this._context.lineTo(this._x,this._y),(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line>=0&&(this._t=1-this._t,this._line=1-this._line)},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:{if(this._t<=0)this._context.lineTo(this._x,t),this._context.lineTo(e,t);else{var n=this._x*(1-this._t)+e*this._t;this._context.lineTo(n,this._y),this._context.lineTo(n,t)}break}}this._x=e,this._y=t}};function iz(e){return new bf(e,.5)}function oz(e){return new bf(e,0)}function lz(e){return new bf(e,1)}function So(e,t){if((s=e.length)>1)for(var n=1,a,o,u=e[t[0]],s,f=u.length;n<s;++n)for(o=u,u=e[t[n]],a=0;a<f;++a)u[a][1]+=u[a][0]=isNaN(o[a][1])?o[a][0]:o[a][1]}function cg(e){for(var t=e.length,n=new Array(t);--t>=0;)n[t]=t;return n}function uz(e,t){return e[t]}function cz(e){const t=[];return t.key=e,t}function sz(){var e=ft([]),t=cg,n=So,a=uz;function o(u){var s=Array.from(e.apply(this,arguments),cz),f,d=s.length,h=-1,p;for(const g of u)for(f=0,++h;f<d;++f)(s[f][h]=[0,+a(g,s[f].key,h,u)]).data=g;for(f=0,p=yv(t(s));f<d;++f)s[p[f]].index=f;return n(s,p),s}return o.keys=function(u){return arguments.length?(e=typeof u=="function"?u:ft(Array.from(u)),o):e},o.value=function(u){return arguments.length?(a=typeof u=="function"?u:ft(+u),o):a},o.order=function(u){return arguments.length?(t=u==null?cg:typeof u=="function"?u:ft(Array.from(u)),o):t},o.offset=function(u){return arguments.length?(n=u??So,o):n},o}function fz(e,t){if((a=e.length)>0){for(var n,a,o=0,u=e[0].length,s;o<u;++o){for(s=n=0;n<a;++n)s+=e[n][o][1]||0;if(s)for(n=0;n<a;++n)e[n][o][1]/=s}So(e,t)}}function dz(e,t){if((o=e.length)>0){for(var n=0,a=e[t[0]],o,u=a.length;n<u;++n){for(var s=0,f=0;s<o;++s)f+=e[s][n][1]||0;a[n][1]+=a[n][0]=-f/2}So(e,t)}}function hz(e,t){if(!(!((s=e.length)>0)||!((u=(o=e[t[0]]).length)>0))){for(var n=0,a=1,o,u,s;a<u;++a){for(var f=0,d=0,h=0;f<s;++f){for(var p=e[t[f]],g=p[a][1]||0,y=p[a-1][1]||0,b=(g-y)/2,E=0;E<f;++E){var S=e[t[E]],w=S[a][1]||0,j=S[a-1][1]||0;b+=w-j}d+=g,h+=b*g}o[a-1][1]+=o[a-1][0]=n,d&&(n-=h/d)}o[a-1][1]+=o[a-1][0]=n,So(e,t)}}var Tp={},jp={},sw;function pz(){return sw||(sw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==="__proto__"}e.isUnsafeProperty=t})(jp)),jp}var Cp={},fw;function XA(){return fw||(fw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){switch(typeof n){case"number":case"symbol":return!1;case"string":return n.includes(".")||n.includes("[")||n.includes("]")}}e.isDeepKey=t})(Cp)),Cp}var Mp={},dw;function bv(){return dw||(dw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="string"||typeof n=="symbol"?n:Object.is(n?.valueOf?.(),-0)?"-0":String(n)}e.toKey=t})(Mp)),Mp}var kp={},_p={},hw;function mz(){return hw||(hw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){if(n==null)return"";if(typeof n=="string")return n;if(Array.isArray(n))return n.map(t).join(",");const a=String(n);return a==="0"&&Object.is(Number(n),-0)?"-0":a}e.toString=t})(_p)),_p}var pw;function xv(){return pw||(pw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=mz(),n=bv();function a(o){if(Array.isArray(o))return o.map(n.toKey);if(typeof o=="symbol")return[o];o=t.toString(o);const u=[],s=o.length;if(s===0)return u;let f=0,d="",h="",p=!1;for(o.charCodeAt(0)===46&&(u.push(""),f++);f<s;){const g=o[f];h?g==="\\"&&f+1<s?(f++,d+=o[f]):g===h?h="":d+=g:p?g==='"'||g==="'"?h=g:g==="]"?(p=!1,u.push(d),d=""):d+=g:g==="["?(p=!0,d&&(u.push(d),d="")):g==="."?d&&(u.push(d),d=""):d+=g,f++}return d&&u.push(d),u}e.toPath=a})(kp)),kp}var mw;function wv(){return mw||(mw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=pz(),n=XA(),a=bv(),o=xv();function u(f,d,h){if(f==null)return h;switch(typeof d){case"string":{if(t.isUnsafeProperty(d))return h;const p=f[d];return p===void 0?n.isDeepKey(d)?u(f,o.toPath(d),h):h:p}case"number":case"symbol":{typeof d=="number"&&(d=a.toKey(d));const p=f[d];return p===void 0?h:p}default:{if(Array.isArray(d))return s(f,d,h);if(Object.is(d?.valueOf(),-0)?d="-0":d=String(d),t.isUnsafeProperty(d))return h;const p=f[d];return p===void 0?h:p}}}function s(f,d,h){if(d.length===0)return h;let p=f;for(let g=0;g<d.length;g++){if(p==null||t.isUnsafeProperty(d[g]))return h;p=p[d[g]]}return p===void 0?h:p}e.get=u})(Tp)),Tp}var Dp,gw;function gz(){return gw||(gw=1,Dp=wv().get),Dp}var vz=gz();const xf=wi(vz);var $n=e=>e===0?0:e>0?1:-1,nr=e=>typeof e=="number"&&e!=+e,Kr=e=>typeof e=="string"&&e.indexOf("%")===e.length-1,we=e=>(typeof e=="number"||e instanceof Number)&&!nr(e),mr=e=>we(e)||typeof e=="string",yz=0,au=e=>{var t=++yz;return"".concat(e||"").concat(t)},Pa=function(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1;if(!we(t)&&typeof t!="string")return a;var u;if(Kr(t)){if(n==null)return a;var s=t.indexOf("%");u=n*parseFloat(t.slice(0,s))/100}else u=+t;return nr(u)&&(u=a),o&&n!=null&&u>n&&(u=n),u},VA=e=>{if(!Array.isArray(e))return!1;for(var t=e.length,n={},a=0;a<t;a++)if(!n[e[a]])n[e[a]]=!0;else return!0;return!1};function Nr(e,t,n){return we(e)&&we(t)?e+n*(t-e):t}function ZA(e,t,n){if(!(!e||!e.length))return e.find(a=>a&&(typeof t=="function"?t(a):xf(a,t))===n)}var _t=e=>e===null||typeof e>"u",Sv=e=>_t(e)?e:"".concat(e.charAt(0).toUpperCase()).concat(e.slice(1)),Ev=(e,t)=>{if(!e||typeof e=="function"||typeof e=="boolean")return null;var n=e;if(x.isValidElement(e)&&(n=e.props),typeof n!="object"&&typeof n!="function")return null;var a={};return Object.keys(n).forEach(o=>{vv(o)&&(a[o]=(u=>n[o](n,u)))}),a},bz=(e,t,n)=>a=>(e(t,n,a),null),xz=(e,t,n)=>{if(e===null||typeof e!="object"&&typeof e!="function")return null;var a=null;return Object.keys(e).forEach(o=>{var u=e[o];vv(o)&&typeof u=="function"&&(a||(a={}),a[o]=bz(u,t,n))}),a},zp={},Pp={},vw;function wz(){return vw||(vw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a){const o=new Map;for(let u=0;u<n.length;u++){const s=n[u],f=a(s);o.has(f)||o.set(f,s)}return Array.from(o.values())}e.uniqBy=t})(Pp)),Pp}var Np={},yw;function QA(){return yw||(yw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n}e.identity=t})(Np)),Np}var Rp={},Lp={},$p={},bw;function Sz(){return bw||(bw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Number.isSafeInteger(n)&&n>=0}e.isLength=t})($p)),$p}var xw;function Av(){return xw||(xw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Sz();function n(a){return a!=null&&typeof a!="function"&&t.isLength(a.length)}e.isArrayLike=n})(Lp)),Lp}var Up={},ww;function Ez(){return ww||(ww=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="object"&&n!==null}e.isObjectLike=t})(Up)),Up}var Sw;function Az(){return Sw||(Sw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Av(),n=Ez();function a(o){return n.isObjectLike(o)&&t.isArrayLike(o)}e.isArrayLikeObject=a})(Rp)),Rp}var Bp={},Ip={},Ew;function Oz(){return Ew||(Ew=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=wv();function n(a){return function(o){return t.get(o,a)}}e.property=n})(Ip)),Ip}var qp={},Hp={},Yp={},Gp={},Aw;function FA(){return Aw||(Aw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n!==null&&(typeof n=="object"||typeof n=="function")}e.isObject=t})(Gp)),Gp}var Kp={},Ow;function WA(){return Ow||(Ow=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null||typeof n!="object"&&typeof n!="function"}e.isPrimitive=t})(Kp)),Kp}var Xp={},Tw;function JA(){return Tw||(Tw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a){return n===a||Number.isNaN(n)&&Number.isNaN(a)}e.eq=t})(Xp)),Xp}var jw;function Tz(){return jw||(jw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Ov(),n=FA(),a=WA(),o=JA();function u(g,y,b){return typeof b!="function"?t.isMatch(g,y):s(g,y,function E(S,w,j,M,k,P){const D=b(S,w,j,M,k,P);return D!==void 0?!!D:s(S,w,E,P)},new Map)}function s(g,y,b,E){if(y===g)return!0;switch(typeof y){case"object":return f(g,y,b,E);case"function":return Object.keys(y).length>0?s(g,{...y},b,E):o.eq(g,y);default:return n.isObject(g)?typeof y=="string"?y==="":!0:o.eq(g,y)}}function f(g,y,b,E){if(y==null)return!0;if(Array.isArray(y))return h(g,y,b,E);if(y instanceof Map)return d(g,y,b,E);if(y instanceof Set)return p(g,y,b,E);const S=Object.keys(y);if(g==null)return S.length===0;if(S.length===0)return!0;if(E&&E.has(y))return E.get(y)===g;E&&E.set(y,g);try{for(let w=0;w<S.length;w++){const j=S[w];if(!a.isPrimitive(g)&&!(j in g)||y[j]===void 0&&g[j]!==void 0||y[j]===null&&g[j]!==null||!b(g[j],y[j],j,g,y,E))return!1}return!0}finally{E&&E.delete(y)}}function d(g,y,b,E){if(y.size===0)return!0;if(!(g instanceof Map))return!1;for(const[S,w]of y.entries()){const j=g.get(S);if(b(j,w,S,g,y,E)===!1)return!1}return!0}function h(g,y,b,E){if(y.length===0)return!0;if(!Array.isArray(g))return!1;const S=new Set;for(let w=0;w<y.length;w++){const j=y[w];let M=!1;for(let k=0;k<g.length;k++){if(S.has(k))continue;const P=g[k];let D=!1;if(b(P,j,w,g,y,E)&&(D=!0),D){S.add(k),M=!0;break}}if(!M)return!1}return!0}function p(g,y,b,E){return y.size===0?!0:g instanceof Set?h([...g],[...y],b,E):!1}e.isMatchWith=u,e.isSetMatch=p})(Yp)),Yp}var Cw;function Ov(){return Cw||(Cw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Tz();function n(a,o){return t.isMatchWith(a,o,()=>{})}e.isMatch=n})(Hp)),Hp}var Vp={},Zp={},Qp={},Mw;function jz(){return Mw||(Mw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Object.getOwnPropertySymbols(n).filter(a=>Object.prototype.propertyIsEnumerable.call(n,a))}e.getSymbols=t})(Qp)),Qp}var Fp={},kw;function eO(){return kw||(kw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null?n===void 0?"[object Undefined]":"[object Null]":Object.prototype.toString.call(n)}e.getTag=t})(Fp)),Fp}var Wp={},_w;function tO(){return _w||(_w=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t="[object RegExp]",n="[object String]",a="[object Number]",o="[object Boolean]",u="[object Arguments]",s="[object Symbol]",f="[object Date]",d="[object Map]",h="[object Set]",p="[object Array]",g="[object Function]",y="[object ArrayBuffer]",b="[object Object]",E="[object Error]",S="[object DataView]",w="[object Uint8Array]",j="[object Uint8ClampedArray]",M="[object Uint16Array]",k="[object Uint32Array]",P="[object BigUint64Array]",D="[object Int8Array]",L="[object Int16Array]",Y="[object Int32Array]",Q="[object BigInt64Array]",W="[object Float32Array]",le="[object Float64Array]";e.argumentsTag=u,e.arrayBufferTag=y,e.arrayTag=p,e.bigInt64ArrayTag=Q,e.bigUint64ArrayTag=P,e.booleanTag=o,e.dataViewTag=S,e.dateTag=f,e.errorTag=E,e.float32ArrayTag=W,e.float64ArrayTag=le,e.functionTag=g,e.int16ArrayTag=L,e.int32ArrayTag=Y,e.int8ArrayTag=D,e.mapTag=d,e.numberTag=a,e.objectTag=b,e.regexpTag=t,e.setTag=h,e.stringTag=n,e.symbolTag=s,e.uint16ArrayTag=M,e.uint32ArrayTag=k,e.uint8ArrayTag=w,e.uint8ClampedArrayTag=j})(Wp)),Wp}var Jp={},Dw;function Cz(){return Dw||(Dw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}e.isTypedArray=t})(Jp)),Jp}var zw;function nO(){return zw||(zw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=jz(),n=eO(),a=tO(),o=WA(),u=Cz();function s(p,g){return f(p,void 0,p,new Map,g)}function f(p,g,y,b=new Map,E=void 0){const S=E?.(p,g,y,b);if(S!==void 0)return S;if(o.isPrimitive(p))return p;if(b.has(p))return b.get(p);if(Array.isArray(p)){const w=new Array(p.length);b.set(p,w);for(let j=0;j<p.length;j++)w[j]=f(p[j],j,y,b,E);return Object.hasOwn(p,"index")&&(w.index=p.index),Object.hasOwn(p,"input")&&(w.input=p.input),w}if(p instanceof Date)return new Date(p.getTime());if(p instanceof RegExp){const w=new RegExp(p.source,p.flags);return w.lastIndex=p.lastIndex,w}if(p instanceof Map){const w=new Map;b.set(p,w);for(const[j,M]of p)w.set(j,f(M,j,y,b,E));return w}if(p instanceof Set){const w=new Set;b.set(p,w);for(const j of p)w.add(f(j,void 0,y,b,E));return w}if(typeof Buffer<"u"&&Buffer.isBuffer(p))return p.subarray();if(u.isTypedArray(p)){const w=new(Object.getPrototypeOf(p)).constructor(p.length);b.set(p,w);for(let j=0;j<p.length;j++)w[j]=f(p[j],j,y,b,E);return w}if(p instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&p instanceof SharedArrayBuffer)return p.slice(0);if(p instanceof DataView){const w=new DataView(p.buffer.slice(0),p.byteOffset,p.byteLength);return b.set(p,w),d(w,p,y,b,E),w}if(typeof File<"u"&&p instanceof File){const w=new File([p],p.name,{type:p.type});return b.set(p,w),d(w,p,y,b,E),w}if(typeof Blob<"u"&&p instanceof Blob){const w=new Blob([p],{type:p.type});return b.set(p,w),d(w,p,y,b,E),w}if(p instanceof Error){const w=new p.constructor;return b.set(p,w),w.message=p.message,w.name=p.name,w.stack=p.stack,w.cause=p.cause,d(w,p,y,b,E),w}if(p instanceof Boolean){const w=new Boolean(p.valueOf());return b.set(p,w),d(w,p,y,b,E),w}if(p instanceof Number){const w=new Number(p.valueOf());return b.set(p,w),d(w,p,y,b,E),w}if(p instanceof String){const w=new String(p.valueOf());return b.set(p,w),d(w,p,y,b,E),w}if(typeof p=="object"&&h(p)){const w=Object.create(Object.getPrototypeOf(p));return b.set(p,w),d(w,p,y,b,E),w}return p}function d(p,g,y=p,b,E){const S=[...Object.keys(g),...t.getSymbols(g)];for(let w=0;w<S.length;w++){const j=S[w],M=Object.getOwnPropertyDescriptor(p,j);(M==null||M.writable)&&(p[j]=f(g[j],j,y,b,E))}}function h(p){switch(n.getTag(p)){case a.argumentsTag:case a.arrayTag:case a.arrayBufferTag:case a.dataViewTag:case a.booleanTag:case a.dateTag:case a.float32ArrayTag:case a.float64ArrayTag:case a.int8ArrayTag:case a.int16ArrayTag:case a.int32ArrayTag:case a.mapTag:case a.numberTag:case a.objectTag:case a.regexpTag:case a.setTag:case a.stringTag:case a.symbolTag:case a.uint8ArrayTag:case a.uint8ClampedArrayTag:case a.uint16ArrayTag:case a.uint32ArrayTag:return!0;default:return!1}}e.cloneDeepWith=s,e.cloneDeepWithImpl=f,e.copyProperties=d})(Zp)),Zp}var Pw;function Mz(){return Pw||(Pw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=nO();function n(a){return t.cloneDeepWithImpl(a,void 0,a,new Map,void 0)}e.cloneDeep=n})(Vp)),Vp}var Nw;function kz(){return Nw||(Nw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Ov(),n=Mz();function a(o){return o=n.cloneDeep(o),u=>t.isMatch(u,o)}e.matches=a})(qp)),qp}var em={},tm={},nm={},Rw;function _z(){return Rw||(Rw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=nO(),n=tO();function a(o,u){return t.cloneDeepWith(o,(s,f,d,h)=>{const p=u?.(s,f,d,h);if(p!==void 0)return p;if(typeof o=="object")switch(Object.prototype.toString.call(o)){case n.numberTag:case n.stringTag:case n.booleanTag:{const g=new o.constructor(o?.valueOf());return t.copyProperties(g,o),g}case n.argumentsTag:{const g={};return t.copyProperties(g,o),g.length=o.length,g[Symbol.iterator]=o[Symbol.iterator],g}default:return}})}e.cloneDeepWith=a})(nm)),nm}var Lw;function Dz(){return Lw||(Lw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=_z();function n(a){return t.cloneDeepWith(a)}e.cloneDeep=n})(tm)),tm}var rm={},am={},$w;function rO(){return $w||($w=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=/^(?:0|[1-9]\d*)$/;function n(a,o=Number.MAX_SAFE_INTEGER){switch(typeof a){case"number":return Number.isInteger(a)&&a>=0&&a<o;case"symbol":return!1;case"string":return t.test(a)}}e.isIndex=n})(am)),am}var im={},Uw;function zz(){return Uw||(Uw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=eO();function n(a){return a!==null&&typeof a=="object"&&t.getTag(a)==="[object Arguments]"}e.isArguments=n})(im)),im}var Bw;function Pz(){return Bw||(Bw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=XA(),n=rO(),a=zz(),o=xv();function u(s,f){let d;if(Array.isArray(f)?d=f:typeof f=="string"&&t.isDeepKey(f)&&s?.[f]==null?d=o.toPath(f):d=[f],d.length===0)return!1;let h=s;for(let p=0;p<d.length;p++){const g=d[p];if((h==null||!Object.hasOwn(h,g))&&!((Array.isArray(h)||a.isArguments(h))&&n.isIndex(g)&&g<h.length))return!1;h=h[g]}return!0}e.has=u})(rm)),rm}var Iw;function Nz(){return Iw||(Iw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Ov(),n=bv(),a=Dz(),o=wv(),u=Pz();function s(f,d){switch(typeof f){case"object":{Object.is(f?.valueOf(),-0)&&(f="-0");break}case"number":{f=n.toKey(f);break}}return d=a.cloneDeep(d),function(h){const p=o.get(h,f);return p===void 0?u.has(h,f):d===void 0?p===void 0:t.isMatch(p,d)}}e.matchesProperty=s})(em)),em}var qw;function Rz(){return qw||(qw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=QA(),n=Oz(),a=kz(),o=Nz();function u(s){if(s==null)return t.identity;switch(typeof s){case"function":return s;case"object":return Array.isArray(s)&&s.length===2?o.matchesProperty(s[0],s[1]):a.matches(s);case"string":case"symbol":case"number":return n.property(s)}}e.iteratee=u})(Bp)),Bp}var Hw;function Lz(){return Hw||(Hw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=wz(),n=QA(),a=Az(),o=Rz();function u(s,f=n.identity){return a.isArrayLikeObject(s)?t.uniqBy(Array.from(s),o.iteratee(f)):[]}e.uniqBy=u})(zp)),zp}var om,Yw;function $z(){return Yw||(Yw=1,om=Lz().uniqBy),om}var Uz=$z();const Gw=wi(Uz);function Bz(e,t,n){return t===!0?Gw(e,n):typeof t=="function"?Gw(e,t):e}var lm={exports:{}},um={},cm={exports:{}},sm={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kw;function Iz(){if(Kw)return sm;Kw=1;var e=ff();function t(g,y){return g===y&&(g!==0||1/g===1/y)||g!==g&&y!==y}var n=typeof Object.is=="function"?Object.is:t,a=e.useState,o=e.useEffect,u=e.useLayoutEffect,s=e.useDebugValue;function f(g,y){var b=y(),E=a({inst:{value:b,getSnapshot:y}}),S=E[0].inst,w=E[1];return u(function(){S.value=b,S.getSnapshot=y,d(S)&&w({inst:S})},[g,b,y]),o(function(){return d(S)&&w({inst:S}),g(function(){d(S)&&w({inst:S})})},[g]),s(b),b}function d(g){var y=g.getSnapshot;g=g.value;try{var b=y();return!n(g,b)}catch{return!0}}function h(g,y){return y()}var p=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?h:f;return sm.useSyncExternalStore=e.useSyncExternalStore!==void 0?e.useSyncExternalStore:p,sm}var Xw;function qz(){return Xw||(Xw=1,cm.exports=Iz()),cm.exports}/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vw;function Hz(){if(Vw)return um;Vw=1;var e=ff(),t=qz();function n(h,p){return h===p&&(h!==0||1/h===1/p)||h!==h&&p!==p}var a=typeof Object.is=="function"?Object.is:n,o=t.useSyncExternalStore,u=e.useRef,s=e.useEffect,f=e.useMemo,d=e.useDebugValue;return um.useSyncExternalStoreWithSelector=function(h,p,g,y,b){var E=u(null);if(E.current===null){var S={hasValue:!1,value:null};E.current=S}else S=E.current;E=f(function(){function j(L){if(!M){if(M=!0,k=L,L=y(L),b!==void 0&&S.hasValue){var Y=S.value;if(b(Y,L))return P=Y}return P=L}if(Y=P,a(k,L))return Y;var Q=y(L);return b!==void 0&&b(Y,Q)?(k=L,Y):(k=L,P=Q)}var M=!1,k,P,D=g===void 0?null:g;return[function(){return j(p())},D===null?void 0:function(){return j(D())}]},[p,g,y,b]);var w=o(h,E[0],E[1]);return s(function(){S.hasValue=!0,S.value=w},[w]),d(w),w},um}var Zw;function Yz(){return Zw||(Zw=1,lm.exports=Hz()),lm.exports}var Gz=Yz(),Tv=x.createContext(null),Kz=e=>e,Vt=()=>{var e=x.useContext(Tv);return e?e.store.dispatch:Kz},Ss=()=>{},Xz=()=>Ss,Vz=(e,t)=>e===t;function ve(e){var t=x.useContext(Tv);return Gz.useSyncExternalStoreWithSelector(t?t.subscription.addNestedSub:Xz,t?t.store.getState:Ss,t?t.store.getState:Ss,t?e:Ss,Vz)}function Zz(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function Qz(e,t=`expected an object, instead received ${typeof e}`){if(typeof e!="object")throw new TypeError(t)}function Fz(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){const n=e.map(a=>typeof a=="function"?`function ${a.name||"unnamed"}()`:typeof a).join(", ");throw new TypeError(`${t}[${n}]`)}}var Qw=e=>Array.isArray(e)?e:[e];function Wz(e){const t=Array.isArray(e[0])?e[0]:e;return Fz(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function Jz(e,t){const n=[],{length:a}=e;for(let o=0;o<a;o++)n.push(e[o].apply(null,t));return n}var eP=class{constructor(e){this.value=e}deref(){return this.value}},tP=typeof WeakRef<"u"?WeakRef:eP,nP=0,Fw=1;function Qc(){return{s:nP,v:void 0,o:null,p:null}}function aO(e,t={}){let n=Qc();const{resultEqualityCheck:a}=t;let o,u=0;function s(){let f=n;const{length:d}=arguments;for(let g=0,y=d;g<y;g++){const b=arguments[g];if(typeof b=="function"||typeof b=="object"&&b!==null){let E=f.o;E===null&&(f.o=E=new WeakMap);const S=E.get(b);S===void 0?(f=Qc(),E.set(b,f)):f=S}else{let E=f.p;E===null&&(f.p=E=new Map);const S=E.get(b);S===void 0?(f=Qc(),E.set(b,f)):f=S}}const h=f;let p;if(f.s===Fw)p=f.v;else if(p=e.apply(null,arguments),u++,a){const g=o?.deref?.()??o;g!=null&&a(g,p)&&(p=g,u!==0&&u--),o=typeof p=="object"&&p!==null||typeof p=="function"?new tP(p):p}return h.s=Fw,h.v=p,p}return s.clearCache=()=>{n=Qc(),s.resetResultsCount()},s.resultsCount=()=>u,s.resetResultsCount=()=>{u=0},s}function rP(e,...t){const n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,a=(...o)=>{let u=0,s=0,f,d={},h=o.pop();typeof h=="object"&&(d=h,h=o.pop()),Zz(h,`createSelector expects an output function after the inputs, but received: [${typeof h}]`);const p={...n,...d},{memoize:g,memoizeOptions:y=[],argsMemoize:b=aO,argsMemoizeOptions:E=[]}=p,S=Qw(y),w=Qw(E),j=Wz(o),M=g(function(){return u++,h.apply(null,arguments)},...S),k=b(function(){s++;const D=Jz(j,arguments);return f=M.apply(null,D),f},...w);return Object.assign(k,{resultFunc:h,memoizedResultFunc:M,dependencies:j,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>f,recomputations:()=>u,resetRecomputations:()=>{u=0},memoize:g,argsMemoize:b})};return Object.assign(a,{withTypes:()=>a}),a}var G=rP(aO),aP=Object.assign((e,t=G)=>{Qz(e,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`);const n=Object.keys(e),a=n.map(u=>e[u]);return t(a,(...u)=>u.reduce((s,f,d)=>(s[n[d]]=f,s),{}))},{withTypes:()=>aP}),fm={},dm={},hm={},Ww;function iP(){return Ww||(Ww=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(a){return typeof a=="symbol"?1:a===null?2:a===void 0?3:a!==a?4:0}const n=(a,o,u)=>{if(a!==o){const s=t(a),f=t(o);if(s===f&&s===0){if(a<o)return u==="desc"?1:-1;if(a>o)return u==="desc"?-1:1}return u==="desc"?f-s:s-f}return 0};e.compareValues=n})(hm)),hm}var pm={},mm={},Jw;function iO(){return Jw||(Jw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="symbol"||n instanceof Symbol}e.isSymbol=t})(mm)),mm}var eS;function oP(){return eS||(eS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=iO(),n=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,a=/^\w*$/;function o(u,s){return Array.isArray(u)?!1:typeof u=="number"||typeof u=="boolean"||u==null||t.isSymbol(u)?!0:typeof u=="string"&&(a.test(u)||!n.test(u))||s!=null&&Object.hasOwn(s,u)}e.isKey=o})(pm)),pm}var tS;function lP(){return tS||(tS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=iP(),n=oP(),a=xv();function o(u,s,f,d){if(u==null)return[];f=d?void 0:f,Array.isArray(u)||(u=Object.values(u)),Array.isArray(s)||(s=s==null?[null]:[s]),s.length===0&&(s=[null]),Array.isArray(f)||(f=f==null?[]:[f]),f=f.map(b=>String(b));const h=(b,E)=>{let S=b;for(let w=0;w<E.length&&S!=null;++w)S=S[E[w]];return S},p=(b,E)=>E==null||b==null?E:typeof b=="object"&&"key"in b?Object.hasOwn(E,b.key)?E[b.key]:h(E,b.path):typeof b=="function"?b(E):Array.isArray(b)?h(E,b):typeof E=="object"?E[b]:E,g=s.map(b=>(Array.isArray(b)&&b.length===1&&(b=b[0]),b==null||typeof b=="function"||Array.isArray(b)||n.isKey(b)?b:{key:b,path:a.toPath(b)}));return u.map(b=>({original:b,criteria:g.map(E=>p(E,b))})).slice().sort((b,E)=>{for(let S=0;S<g.length;S++){const w=t.compareValues(b.criteria[S],E.criteria[S],f[S]);if(w!==0)return w}return 0}).map(b=>b.original)}e.orderBy=o})(dm)),dm}var gm={},nS;function uP(){return nS||(nS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a=1){const o=[],u=Math.floor(a),s=(f,d)=>{for(let h=0;h<f.length;h++){const p=f[h];Array.isArray(p)&&d<u?s(p,d+1):o.push(p)}};return s(n,0),o}e.flatten=t})(gm)),gm}var vm={},rS;function oO(){return rS||(rS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=rO(),n=Av(),a=FA(),o=JA();function u(s,f,d){return a.isObject(d)&&(typeof f=="number"&&n.isArrayLike(d)&&t.isIndex(f)&&f<d.length||typeof f=="string"&&f in d)?o.eq(d[f],s):!1}e.isIterateeCall=u})(vm)),vm}var aS;function cP(){return aS||(aS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=lP(),n=uP(),a=oO();function o(u,...s){const f=s.length;return f>1&&a.isIterateeCall(u,s[0],s[1])?s=[]:f>2&&a.isIterateeCall(s[0],s[1],s[2])&&(s=[s[0]]),t.orderBy(u,n.flatten(s),["asc"])}e.sortBy=o})(fm)),fm}var ym,iS;function sP(){return iS||(iS=1,ym=cP().sortBy),ym}var fP=sP();const wf=wi(fP);var lO=e=>e.legend.settings,dP=e=>e.legend.size,hP=e=>e.legend.payload;G([hP,lO],(e,t)=>{var{itemSorter:n}=t,a=e.flat(1);return n?wf(a,n):a});var Fc=1;function pP(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],[t,n]=x.useState({height:0,left:0,top:0,width:0}),a=x.useCallback(o=>{if(o!=null){var u=o.getBoundingClientRect(),s={height:u.height,left:u.left,top:u.top,width:u.width};(Math.abs(s.height-t.height)>Fc||Math.abs(s.left-t.left)>Fc||Math.abs(s.top-t.top)>Fc||Math.abs(s.width-t.width)>Fc)&&n({height:s.height,left:s.left,top:s.top,width:s.width})}},[t.width,t.height,t.top,t.left,...e]);return[t,a]}function Ut(e){return`Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var mP=typeof Symbol=="function"&&Symbol.observable||"@@observable",oS=mP,bm=()=>Math.random().toString(36).substring(7).split("").join("."),gP={INIT:`@@redux/INIT${bm()}`,REPLACE:`@@redux/REPLACE${bm()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${bm()}`},_s=gP;function jv(e){if(typeof e!="object"||e===null)return!1;let t=e;for(;Object.getPrototypeOf(t)!==null;)t=Object.getPrototypeOf(t);return Object.getPrototypeOf(e)===t||Object.getPrototypeOf(e)===null}function uO(e,t,n){if(typeof e!="function")throw new Error(Ut(2));if(typeof t=="function"&&typeof n=="function"||typeof n=="function"&&typeof arguments[3]=="function")throw new Error(Ut(0));if(typeof t=="function"&&typeof n>"u"&&(n=t,t=void 0),typeof n<"u"){if(typeof n!="function")throw new Error(Ut(1));return n(uO)(e,t)}let a=e,o=t,u=new Map,s=u,f=0,d=!1;function h(){s===u&&(s=new Map,u.forEach((w,j)=>{s.set(j,w)}))}function p(){if(d)throw new Error(Ut(3));return o}function g(w){if(typeof w!="function")throw new Error(Ut(4));if(d)throw new Error(Ut(5));let j=!0;h();const M=f++;return s.set(M,w),function(){if(j){if(d)throw new Error(Ut(6));j=!1,h(),s.delete(M),u=null}}}function y(w){if(!jv(w))throw new Error(Ut(7));if(typeof w.type>"u")throw new Error(Ut(8));if(typeof w.type!="string")throw new Error(Ut(17));if(d)throw new Error(Ut(9));try{d=!0,o=a(o,w)}finally{d=!1}return(u=s).forEach(M=>{M()}),w}function b(w){if(typeof w!="function")throw new Error(Ut(10));a=w,y({type:_s.REPLACE})}function E(){const w=g;return{subscribe(j){if(typeof j!="object"||j===null)throw new Error(Ut(11));function M(){const P=j;P.next&&P.next(p())}return M(),{unsubscribe:w(M)}},[oS](){return this}}}return y({type:_s.INIT}),{dispatch:y,subscribe:g,getState:p,replaceReducer:b,[oS]:E}}function vP(e){Object.keys(e).forEach(t=>{const n=e[t];if(typeof n(void 0,{type:_s.INIT})>"u")throw new Error(Ut(12));if(typeof n(void 0,{type:_s.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(Ut(13))})}function cO(e){const t=Object.keys(e),n={};for(let u=0;u<t.length;u++){const s=t[u];typeof e[s]=="function"&&(n[s]=e[s])}const a=Object.keys(n);let o;try{vP(n)}catch(u){o=u}return function(s={},f){if(o)throw o;let d=!1;const h={};for(let p=0;p<a.length;p++){const g=a[p],y=n[g],b=s[g],E=y(b,f);if(typeof E>"u")throw f&&f.type,new Error(Ut(14));h[g]=E,d=d||E!==b}return d=d||a.length!==Object.keys(s).length,d?h:s}}function Ds(...e){return e.length===0?t=>t:e.length===1?e[0]:e.reduce((t,n)=>(...a)=>t(n(...a)))}function yP(...e){return t=>(n,a)=>{const o=t(n,a);let u=()=>{throw new Error(Ut(15))};const s={getState:o.getState,dispatch:(d,...h)=>u(d,...h)},f=e.map(d=>d(s));return u=Ds(...f)(o.dispatch),{...o,dispatch:u}}}function sO(e){return jv(e)&&"type"in e&&typeof e.type=="string"}var fO=Symbol.for("immer-nothing"),lS=Symbol.for("immer-draftable"),An=Symbol.for("immer-state");function Jn(e,...t){throw new Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)}var Eo=Object.getPrototypeOf;function pi(e){return!!e&&!!e[An]}function Xr(e){return e?dO(e)||Array.isArray(e)||!!e[lS]||!!e.constructor?.[lS]||vu(e)||Ef(e):!1}var bP=Object.prototype.constructor.toString();function dO(e){if(!e||typeof e!="object")return!1;const t=Eo(e);if(t===null)return!0;const n=Object.hasOwnProperty.call(t,"constructor")&&t.constructor;return n===Object?!0:typeof n=="function"&&Function.toString.call(n)===bP}function zs(e,t){Sf(e)===0?Reflect.ownKeys(e).forEach(n=>{t(n,e[n],e)}):e.forEach((n,a)=>t(a,n,e))}function Sf(e){const t=e[An];return t?t.type_:Array.isArray(e)?1:vu(e)?2:Ef(e)?3:0}function sg(e,t){return Sf(e)===2?e.has(t):Object.prototype.hasOwnProperty.call(e,t)}function hO(e,t,n){const a=Sf(e);a===2?e.set(t,n):a===3?e.add(n):e[t]=n}function xP(e,t){return e===t?e!==0||1/e===1/t:e!==e&&t!==t}function vu(e){return e instanceof Map}function Ef(e){return e instanceof Set}function ii(e){return e.copy_||e.base_}function fg(e,t){if(vu(e))return new Map(e);if(Ef(e))return new Set(e);if(Array.isArray(e))return Array.prototype.slice.call(e);const n=dO(e);if(t===!0||t==="class_only"&&!n){const a=Object.getOwnPropertyDescriptors(e);delete a[An];let o=Reflect.ownKeys(a);for(let u=0;u<o.length;u++){const s=o[u],f=a[s];f.writable===!1&&(f.writable=!0,f.configurable=!0),(f.get||f.set)&&(a[s]={configurable:!0,writable:!0,enumerable:f.enumerable,value:e[s]})}return Object.create(Eo(e),a)}else{const a=Eo(e);if(a!==null&&n)return{...e};const o=Object.create(a);return Object.assign(o,e)}}function Cv(e,t=!1){return Af(e)||pi(e)||!Xr(e)||(Sf(e)>1&&Object.defineProperties(e,{set:{value:Wc},add:{value:Wc},clear:{value:Wc},delete:{value:Wc}}),Object.freeze(e),t&&Object.values(e).forEach(n=>Cv(n,!0))),e}function Wc(){Jn(2)}function Af(e){return Object.isFrozen(e)}var wP={};function mi(e){const t=wP[e];return t||Jn(0,e),t}var iu;function pO(){return iu}function SP(e,t){return{drafts_:[],parent_:e,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0}}function uS(e,t){t&&(mi("Patches"),e.patches_=[],e.inversePatches_=[],e.patchListener_=t)}function dg(e){hg(e),e.drafts_.forEach(EP),e.drafts_=null}function hg(e){e===iu&&(iu=e.parent_)}function cS(e){return iu=SP(iu,e)}function EP(e){const t=e[An];t.type_===0||t.type_===1?t.revoke_():t.revoked_=!0}function sS(e,t){t.unfinalizedDrafts_=t.drafts_.length;const n=t.drafts_[0];return e!==void 0&&e!==n?(n[An].modified_&&(dg(t),Jn(4)),Xr(e)&&(e=Ps(t,e),t.parent_||Ns(t,e)),t.patches_&&mi("Patches").generateReplacementPatches_(n[An].base_,e,t.patches_,t.inversePatches_)):e=Ps(t,n,[]),dg(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),e!==fO?e:void 0}function Ps(e,t,n){if(Af(t))return t;const a=t[An];if(!a)return zs(t,(o,u)=>fS(e,a,t,o,u,n)),t;if(a.scope_!==e)return t;if(!a.modified_)return Ns(e,a.base_,!0),a.base_;if(!a.finalized_){a.finalized_=!0,a.scope_.unfinalizedDrafts_--;const o=a.copy_;let u=o,s=!1;a.type_===3&&(u=new Set(o),o.clear(),s=!0),zs(u,(f,d)=>fS(e,a,o,f,d,n,s)),Ns(e,o,!1),n&&e.patches_&&mi("Patches").generatePatches_(a,n,e.patches_,e.inversePatches_)}return a.copy_}function fS(e,t,n,a,o,u,s){if(pi(o)){const f=u&&t&&t.type_!==3&&!sg(t.assigned_,a)?u.concat(a):void 0,d=Ps(e,o,f);if(hO(n,a,d),pi(d))e.canAutoFreeze_=!1;else return}else s&&n.add(o);if(Xr(o)&&!Af(o)){if(!e.immer_.autoFreeze_&&e.unfinalizedDrafts_<1)return;Ps(e,o),(!t||!t.scope_.parent_)&&typeof a!="symbol"&&(vu(n)?n.has(a):Object.prototype.propertyIsEnumerable.call(n,a))&&Ns(e,o)}}function Ns(e,t,n=!1){!e.parent_&&e.immer_.autoFreeze_&&e.canAutoFreeze_&&Cv(t,n)}function AP(e,t){const n=Array.isArray(e),a={type_:n?1:0,scope_:t?t.scope_:pO(),modified_:!1,finalized_:!1,assigned_:{},parent_:t,base_:e,draft_:null,copy_:null,revoke_:null,isManual_:!1};let o=a,u=Mv;n&&(o=[a],u=ou);const{revoke:s,proxy:f}=Proxy.revocable(o,u);return a.draft_=f,a.revoke_=s,f}var Mv={get(e,t){if(t===An)return e;const n=ii(e);if(!sg(n,t))return OP(e,n,t);const a=n[t];return e.finalized_||!Xr(a)?a:a===xm(e.base_,t)?(wm(e),e.copy_[t]=mg(a,e)):a},has(e,t){return t in ii(e)},ownKeys(e){return Reflect.ownKeys(ii(e))},set(e,t,n){const a=mO(ii(e),t);if(a?.set)return a.set.call(e.draft_,n),!0;if(!e.modified_){const o=xm(ii(e),t),u=o?.[An];if(u&&u.base_===n)return e.copy_[t]=n,e.assigned_[t]=!1,!0;if(xP(n,o)&&(n!==void 0||sg(e.base_,t)))return!0;wm(e),pg(e)}return e.copy_[t]===n&&(n!==void 0||t in e.copy_)||Number.isNaN(n)&&Number.isNaN(e.copy_[t])||(e.copy_[t]=n,e.assigned_[t]=!0),!0},deleteProperty(e,t){return xm(e.base_,t)!==void 0||t in e.base_?(e.assigned_[t]=!1,wm(e),pg(e)):delete e.assigned_[t],e.copy_&&delete e.copy_[t],!0},getOwnPropertyDescriptor(e,t){const n=ii(e),a=Reflect.getOwnPropertyDescriptor(n,t);return a&&{writable:!0,configurable:e.type_!==1||t!=="length",enumerable:a.enumerable,value:n[t]}},defineProperty(){Jn(11)},getPrototypeOf(e){return Eo(e.base_)},setPrototypeOf(){Jn(12)}},ou={};zs(Mv,(e,t)=>{ou[e]=function(){return arguments[0]=arguments[0][0],t.apply(this,arguments)}});ou.deleteProperty=function(e,t){return ou.set.call(this,e,t,void 0)};ou.set=function(e,t,n){return Mv.set.call(this,e[0],t,n,e[0])};function xm(e,t){const n=e[An];return(n?ii(n):e)[t]}function OP(e,t,n){const a=mO(t,n);return a?"value"in a?a.value:a.get?.call(e.draft_):void 0}function mO(e,t){if(!(t in e))return;let n=Eo(e);for(;n;){const a=Object.getOwnPropertyDescriptor(n,t);if(a)return a;n=Eo(n)}}function pg(e){e.modified_||(e.modified_=!0,e.parent_&&pg(e.parent_))}function wm(e){e.copy_||(e.copy_=fg(e.base_,e.scope_.immer_.useStrictShallowCopy_))}var TP=class{constructor(e){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.produce=(t,n,a)=>{if(typeof t=="function"&&typeof n!="function"){const u=n;n=t;const s=this;return function(d=u,...h){return s.produce(d,p=>n.call(this,p,...h))}}typeof n!="function"&&Jn(6),a!==void 0&&typeof a!="function"&&Jn(7);let o;if(Xr(t)){const u=cS(this),s=mg(t,void 0);let f=!0;try{o=n(s),f=!1}finally{f?dg(u):hg(u)}return uS(u,a),sS(o,u)}else if(!t||typeof t!="object"){if(o=n(t),o===void 0&&(o=t),o===fO&&(o=void 0),this.autoFreeze_&&Cv(o,!0),a){const u=[],s=[];mi("Patches").generateReplacementPatches_(t,o,u,s),a(u,s)}return o}else Jn(1,t)},this.produceWithPatches=(t,n)=>{if(typeof t=="function")return(s,...f)=>this.produceWithPatches(s,d=>t(d,...f));let a,o;return[this.produce(t,n,(s,f)=>{a=s,o=f}),a,o]},typeof e?.autoFreeze=="boolean"&&this.setAutoFreeze(e.autoFreeze),typeof e?.useStrictShallowCopy=="boolean"&&this.setUseStrictShallowCopy(e.useStrictShallowCopy)}createDraft(e){Xr(e)||Jn(8),pi(e)&&(e=qr(e));const t=cS(this),n=mg(e,void 0);return n[An].isManual_=!0,hg(t),n}finishDraft(e,t){const n=e&&e[An];(!n||!n.isManual_)&&Jn(9);const{scope_:a}=n;return uS(a,t),sS(void 0,a)}setAutoFreeze(e){this.autoFreeze_=e}setUseStrictShallowCopy(e){this.useStrictShallowCopy_=e}applyPatches(e,t){let n;for(n=t.length-1;n>=0;n--){const o=t[n];if(o.path.length===0&&o.op==="replace"){e=o.value;break}}n>-1&&(t=t.slice(n+1));const a=mi("Patches").applyPatches_;return pi(e)?a(e,t):this.produce(e,o=>a(o,t))}};function mg(e,t){const n=vu(e)?mi("MapSet").proxyMap_(e,t):Ef(e)?mi("MapSet").proxySet_(e,t):AP(e,t);return(t?t.scope_:pO()).drafts_.push(n),n}function qr(e){return pi(e)||Jn(10,e),gO(e)}function gO(e){if(!Xr(e)||Af(e))return e;const t=e[An];let n;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,n=fg(e,t.scope_.immer_.useStrictShallowCopy_)}else n=fg(e,!0);return zs(n,(a,o)=>{hO(n,a,gO(o))}),t&&(t.finalized_=!1),n}var jP=new TP,vO=jP.produce;function yO(e){return({dispatch:n,getState:a})=>o=>u=>typeof u=="function"?u(n,a,e):o(u)}var CP=yO(),MP=yO,kP=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?Ds:Ds.apply(null,arguments)};function In(e,t){function n(...a){if(t){let o=t(...a);if(!o)throw new Error(En(0));return{type:e,payload:o.payload,..."meta"in o&&{meta:o.meta},..."error"in o&&{error:o.error}}}return{type:e,payload:a[0]}}return n.toString=()=>`${e}`,n.type=e,n.match=a=>sO(a)&&a.type===e,n}var bO=class Wl extends Array{constructor(...t){super(...t),Object.setPrototypeOf(this,Wl.prototype)}static get[Symbol.species](){return Wl}concat(...t){return super.concat.apply(this,t)}prepend(...t){return t.length===1&&Array.isArray(t[0])?new Wl(...t[0].concat(this)):new Wl(...t.concat(this))}};function dS(e){return Xr(e)?vO(e,()=>{}):e}function Jc(e,t,n){return e.has(t)?e.get(t):e.set(t,n(t)).get(t)}function _P(e){return typeof e=="boolean"}var DP=()=>function(t){const{thunk:n=!0,immutableCheck:a=!0,serializableCheck:o=!0,actionCreatorCheck:u=!0}=t??{};let s=new bO;return n&&(_P(n)?s.push(CP):s.push(MP(n.extraArgument))),s},xO="RTK_autoBatch",Qt=()=>e=>({payload:e,meta:{[xO]:!0}}),hS=e=>t=>{setTimeout(t,e)},wO=(e={type:"raf"})=>t=>(...n)=>{const a=t(...n);let o=!0,u=!1,s=!1;const f=new Set,d=e.type==="tick"?queueMicrotask:e.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:hS(10):e.type==="callback"?e.queueNotification:hS(e.timeout),h=()=>{s=!1,u&&(u=!1,f.forEach(p=>p()))};return Object.assign({},a,{subscribe(p){const g=()=>o&&p(),y=a.subscribe(g);return f.add(p),()=>{y(),f.delete(p)}},dispatch(p){try{return o=!p?.meta?.[xO],u=!o,u&&(s||(s=!0,d(h))),a.dispatch(p)}finally{o=!0}}})},zP=e=>function(n){const{autoBatch:a=!0}=n??{};let o=new bO(e);return a&&o.push(wO(typeof a=="object"?a:void 0)),o};function PP(e){const t=DP(),{reducer:n=void 0,middleware:a,devTools:o=!0,preloadedState:u=void 0,enhancers:s=void 0}=e||{};let f;if(typeof n=="function")f=n;else if(jv(n))f=cO(n);else throw new Error(En(1));let d;typeof a=="function"?d=a(t):d=t();let h=Ds;o&&(h=kP({trace:!1,...typeof o=="object"&&o}));const p=yP(...d),g=zP(p);let y=typeof s=="function"?s(g):g();const b=h(...y);return uO(f,u,b)}function SO(e){const t={},n=[];let a;const o={addCase(u,s){const f=typeof u=="string"?u:u.type;if(!f)throw new Error(En(28));if(f in t)throw new Error(En(29));return t[f]=s,o},addAsyncThunk(u,s){return s.pending&&(t[u.pending.type]=s.pending),s.rejected&&(t[u.rejected.type]=s.rejected),s.fulfilled&&(t[u.fulfilled.type]=s.fulfilled),s.settled&&n.push({matcher:u.settled,reducer:s.settled}),o},addMatcher(u,s){return n.push({matcher:u,reducer:s}),o},addDefaultCase(u){return a=u,o}};return e(o),[t,n,a]}function NP(e){return typeof e=="function"}function RP(e,t){let[n,a,o]=SO(t),u;if(NP(e))u=()=>dS(e());else{const f=dS(e);u=()=>f}function s(f=u(),d){let h=[n[d.type],...a.filter(({matcher:p})=>p(d)).map(({reducer:p})=>p)];return h.filter(p=>!!p).length===0&&(h=[o]),h.reduce((p,g)=>{if(g)if(pi(p)){const b=g(p,d);return b===void 0?p:b}else{if(Xr(p))return vO(p,y=>g(y,d));{const y=g(p,d);if(y===void 0){if(p===null)return p;throw Error("A case reducer on a non-draftable value must not return undefined")}return y}}return p},f)}return s.getInitialState=u,s}var LP="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",$P=(e=21)=>{let t="",n=e;for(;n--;)t+=LP[Math.random()*64|0];return t},UP=Symbol.for("rtk-slice-createasyncthunk");function BP(e,t){return`${e}/${t}`}function IP({creators:e}={}){const t=e?.asyncThunk?.[UP];return function(a){const{name:o,reducerPath:u=o}=a;if(!o)throw new Error(En(11));const s=(typeof a.reducers=="function"?a.reducers(HP()):a.reducers)||{},f=Object.keys(s),d={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},h={addCase(k,P){const D=typeof k=="string"?k:k.type;if(!D)throw new Error(En(12));if(D in d.sliceCaseReducersByType)throw new Error(En(13));return d.sliceCaseReducersByType[D]=P,h},addMatcher(k,P){return d.sliceMatchers.push({matcher:k,reducer:P}),h},exposeAction(k,P){return d.actionCreators[k]=P,h},exposeCaseReducer(k,P){return d.sliceCaseReducersByName[k]=P,h}};f.forEach(k=>{const P=s[k],D={reducerName:k,type:BP(o,k),createNotation:typeof a.reducers=="function"};GP(P)?XP(D,P,h,t):YP(D,P,h)});function p(){const[k={},P=[],D=void 0]=typeof a.extraReducers=="function"?SO(a.extraReducers):[a.extraReducers],L={...k,...d.sliceCaseReducersByType};return RP(a.initialState,Y=>{for(let Q in L)Y.addCase(Q,L[Q]);for(let Q of d.sliceMatchers)Y.addMatcher(Q.matcher,Q.reducer);for(let Q of P)Y.addMatcher(Q.matcher,Q.reducer);D&&Y.addDefaultCase(D)})}const g=k=>k,y=new Map,b=new WeakMap;let E;function S(k,P){return E||(E=p()),E(k,P)}function w(){return E||(E=p()),E.getInitialState()}function j(k,P=!1){function D(Y){let Q=Y[k];return typeof Q>"u"&&P&&(Q=Jc(b,D,w)),Q}function L(Y=g){const Q=Jc(y,P,()=>new WeakMap);return Jc(Q,Y,()=>{const W={};for(const[le,te]of Object.entries(a.selectors??{}))W[le]=qP(te,Y,()=>Jc(b,Y,w),P);return W})}return{reducerPath:k,getSelectors:L,get selectors(){return L(D)},selectSlice:D}}const M={name:o,reducer:S,actions:d.actionCreators,caseReducers:d.sliceCaseReducersByName,getInitialState:w,...j(u),injectInto(k,{reducerPath:P,...D}={}){const L=P??u;return k.inject({reducerPath:L,reducer:S},D),{...M,...j(L,!0)}}};return M}}function qP(e,t,n,a){function o(u,...s){let f=t(u);return typeof f>"u"&&a&&(f=n()),e(f,...s)}return o.unwrapped=e,o}var On=IP();function HP(){function e(t,n){return{_reducerDefinitionType:"asyncThunk",payloadCreator:t,...n}}return e.withTypes=()=>e,{reducer(t){return Object.assign({[t.name](...n){return t(...n)}}[t.name],{_reducerDefinitionType:"reducer"})},preparedReducer(t,n){return{_reducerDefinitionType:"reducerWithPrepare",prepare:t,reducer:n}},asyncThunk:e}}function YP({type:e,reducerName:t,createNotation:n},a,o){let u,s;if("reducer"in a){if(n&&!KP(a))throw new Error(En(17));u=a.reducer,s=a.prepare}else u=a;o.addCase(e,u).exposeCaseReducer(t,u).exposeAction(t,s?In(e,s):In(e))}function GP(e){return e._reducerDefinitionType==="asyncThunk"}function KP(e){return e._reducerDefinitionType==="reducerWithPrepare"}function XP({type:e,reducerName:t},n,a,o){if(!o)throw new Error(En(18));const{payloadCreator:u,fulfilled:s,pending:f,rejected:d,settled:h,options:p}=n,g=o(e,u,p);a.exposeAction(t,g),s&&a.addCase(g.fulfilled,s),f&&a.addCase(g.pending,f),d&&a.addCase(g.rejected,d),h&&a.addMatcher(g.settled,h),a.exposeCaseReducer(t,{fulfilled:s||es,pending:f||es,rejected:d||es,settled:h||es})}function es(){}var VP="task",EO="listener",AO="completed",kv="cancelled",ZP=`task-${kv}`,QP=`task-${AO}`,gg=`${EO}-${kv}`,FP=`${EO}-${AO}`,Of=class{constructor(e){on(this,"name","TaskAbortError");on(this,"message");this.code=e,this.message=`${VP} ${kv} (reason: ${e})`}},_v=(e,t)=>{if(typeof e!="function")throw new TypeError(En(32))},Rs=()=>{},OO=(e,t=Rs)=>(e.catch(t),e),TO=(e,t)=>(e.addEventListener("abort",t,{once:!0}),()=>e.removeEventListener("abort",t)),si=(e,t)=>{const n=e.signal;n.aborted||("reason"in n||Object.defineProperty(n,"reason",{enumerable:!0,value:t,configurable:!0,writable:!0}),e.abort(t))},fi=e=>{if(e.aborted){const{reason:t}=e;throw new Of(t)}};function jO(e,t){let n=Rs;return new Promise((a,o)=>{const u=()=>o(new Of(e.reason));if(e.aborted){u();return}n=TO(e,u),t.finally(()=>n()).then(a,o)}).finally(()=>{n=Rs})}var WP=async(e,t)=>{try{return await Promise.resolve(),{status:"ok",value:await e()}}catch(n){return{status:n instanceof Of?"cancelled":"rejected",error:n}}finally{t?.()}},Ls=e=>t=>OO(jO(e,t).then(n=>(fi(e),n))),CO=e=>{const t=Ls(e);return n=>t(new Promise(a=>setTimeout(a,n)))},{assign:yo}=Object,pS={},Dv="listenerMiddleware",JP=(e,t)=>{const n=a=>TO(e,()=>si(a,e.reason));return(a,o)=>{_v(a);const u=new AbortController;n(u);const s=WP(async()=>{fi(e),fi(u.signal);const f=await a({pause:Ls(u.signal),delay:CO(u.signal),signal:u.signal});return fi(u.signal),f},()=>si(u,QP));return o?.autoJoin&&t.push(s.catch(Rs)),{result:Ls(e)(s),cancel(){si(u,ZP)}}}},e8=(e,t)=>{const n=async(a,o)=>{fi(t);let u=()=>{};const f=[new Promise((d,h)=>{let p=e({predicate:a,effect:(g,y)=>{y.unsubscribe(),d([g,y.getState(),y.getOriginalState()])}});u=()=>{p(),h()}})];o!=null&&f.push(new Promise(d=>setTimeout(d,o,null)));try{const d=await jO(t,Promise.race(f));return fi(t),d}finally{u()}};return(a,o)=>OO(n(a,o))},MO=e=>{let{type:t,actionCreator:n,matcher:a,predicate:o,effect:u}=e;if(t)o=In(t).match;else if(n)t=n.type,o=n.match;else if(a)o=a;else if(!o)throw new Error(En(21));return _v(u),{predicate:o,type:t,effect:u}},kO=yo(e=>{const{type:t,predicate:n,effect:a}=MO(e);return{id:$P(),effect:a,type:t,predicate:n,pending:new Set,unsubscribe:()=>{throw new Error(En(22))}}},{withTypes:()=>kO}),mS=(e,t)=>{const{type:n,effect:a,predicate:o}=MO(t);return Array.from(e.values()).find(u=>(typeof n=="string"?u.type===n:u.predicate===o)&&u.effect===a)},vg=e=>{e.pending.forEach(t=>{si(t,gg)})},t8=(e,t)=>()=>{for(const n of t.keys())vg(n);e.clear()},gS=(e,t,n)=>{try{e(t,n)}catch(a){setTimeout(()=>{throw a},0)}},_O=yo(In(`${Dv}/add`),{withTypes:()=>_O}),n8=In(`${Dv}/removeAll`),DO=yo(In(`${Dv}/remove`),{withTypes:()=>DO}),r8=(...e)=>{},yu=(e={})=>{const t=new Map,n=new Map,a=b=>{const E=n.get(b)??0;n.set(b,E+1)},o=b=>{const E=n.get(b)??1;E===1?n.delete(b):n.set(b,E-1)},{extra:u,onError:s=r8}=e;_v(s);const f=b=>(b.unsubscribe=()=>t.delete(b.id),t.set(b.id,b),E=>{b.unsubscribe(),E?.cancelActive&&vg(b)}),d=b=>{const E=mS(t,b)??kO(b);return f(E)};yo(d,{withTypes:()=>d});const h=b=>{const E=mS(t,b);return E&&(E.unsubscribe(),b.cancelActive&&vg(E)),!!E};yo(h,{withTypes:()=>h});const p=async(b,E,S,w)=>{const j=new AbortController,M=e8(d,j.signal),k=[];try{b.pending.add(j),a(b),await Promise.resolve(b.effect(E,yo({},S,{getOriginalState:w,condition:(P,D)=>M(P,D).then(Boolean),take:M,delay:CO(j.signal),pause:Ls(j.signal),extra:u,signal:j.signal,fork:JP(j.signal,k),unsubscribe:b.unsubscribe,subscribe:()=>{t.set(b.id,b)},cancelActiveListeners:()=>{b.pending.forEach((P,D,L)=>{P!==j&&(si(P,gg),L.delete(P))})},cancel:()=>{si(j,gg),b.pending.delete(j)},throwIfCancelled:()=>{fi(j.signal)}})))}catch(P){P instanceof Of||gS(s,P,{raisedBy:"effect"})}finally{await Promise.all(k),si(j,FP),o(b),b.pending.delete(j)}},g=t8(t,n);return{middleware:b=>E=>S=>{if(!sO(S))return E(S);if(_O.match(S))return d(S.payload);if(n8.match(S)){g();return}if(DO.match(S))return h(S.payload);let w=b.getState();const j=()=>{if(w===pS)throw new Error(En(23));return w};let M;try{if(M=E(S),t.size>0){const k=b.getState(),P=Array.from(t.values());for(const D of P){let L=!1;try{L=D.predicate(S,k,w)}catch(Y){L=!1,gS(s,Y,{raisedBy:"predicate"})}L&&p(D,S,b,j)}}}finally{w=pS}return M},startListening:d,stopListening:h,clearListeners:g}};function En(e){return`Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var a8={layoutType:"horizontal",width:0,height:0,margin:{top:5,right:5,bottom:5,left:5},scale:1},zO=On({name:"chartLayout",initialState:a8,reducers:{setLayout(e,t){e.layoutType=t.payload},setChartSize(e,t){e.width=t.payload.width,e.height=t.payload.height},setMargin(e,t){var n,a,o,u;e.margin.top=(n=t.payload.top)!==null&&n!==void 0?n:0,e.margin.right=(a=t.payload.right)!==null&&a!==void 0?a:0,e.margin.bottom=(o=t.payload.bottom)!==null&&o!==void 0?o:0,e.margin.left=(u=t.payload.left)!==null&&u!==void 0?u:0},setScale(e,t){e.scale=t.payload}}}),{setMargin:i8,setLayout:o8,setChartSize:l8,setScale:u8}=zO.actions,c8=zO.reducer;function vS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function yS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?vS(Object(n),!0).forEach(function(a){s8(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):vS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function s8(e,t,n){return(t=f8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function f8(e){var t=d8(e,"string");return typeof t=="symbol"?t:t+""}function d8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var $s=Math.PI/180,h8=e=>e*180/Math.PI,It=(e,t,n,a)=>({x:e+Math.cos(-$s*a)*n,y:t+Math.sin(-$s*a)*n}),p8=function(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{top:0,right:0,bottom:0,left:0};return Math.min(Math.abs(t-(a.left||0)-(a.right||0)),Math.abs(n-(a.top||0)-(a.bottom||0)))/2},m8=(e,t)=>{var{x:n,y:a}=e,{x:o,y:u}=t;return Math.sqrt((n-o)**2+(a-u)**2)},g8=(e,t)=>{var{x:n,y:a}=e,{cx:o,cy:u}=t,s=m8({x:n,y:a},{x:o,y:u});if(s<=0)return{radius:s,angle:0};var f=(n-o)/s,d=Math.acos(f);return a>u&&(d=2*Math.PI-d),{radius:s,angle:h8(d),angleInRadian:d}},v8=e=>{var{startAngle:t,endAngle:n}=e,a=Math.floor(t/360),o=Math.floor(n/360),u=Math.min(a,o);return{startAngle:t-u*360,endAngle:n-u*360}},y8=(e,t)=>{var{startAngle:n,endAngle:a}=t,o=Math.floor(n/360),u=Math.floor(a/360),s=Math.min(o,u);return e+s*360},b8=(e,t)=>{var{x:n,y:a}=e,{radius:o,angle:u}=g8({x:n,y:a},t),{innerRadius:s,outerRadius:f}=t;if(o<s||o>f||o===0)return null;var{startAngle:d,endAngle:h}=v8(t),p=u,g;if(d<=h){for(;p>h;)p-=360;for(;p<d;)p+=360;g=p>=d&&p<=h}else{for(;p>d;)p-=360;for(;p<h;)p+=360;g=p>=h&&p<=d}return g?yS(yS({},t),{},{radius:o,angle:y8(p,t)}):null};function PO(e,t,n){return Array.isArray(e)&&e&&t+n!==0?e.slice(t,n+1):e}function bS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Ln(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?bS(Object(n),!0).forEach(function(a){x8(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):bS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function x8(e,t,n){return(t=w8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function w8(e){var t=S8(e,"string");return typeof t=="symbol"?t:t+""}function S8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Wt(e,t,n){return _t(e)||_t(t)?n:mr(t)?xf(e,t,n):typeof t=="function"?t(e):n}var E8=(e,t,n,a,o)=>{var u,s=-1,f=(u=t?.length)!==null&&u!==void 0?u:0;if(f<=1||e==null)return 0;if(a==="angleAxis"&&o!=null&&Math.abs(Math.abs(o[1]-o[0])-360)<=1e-6)for(var d=0;d<f;d++){var h=d>0?n[d-1].coordinate:n[f-1].coordinate,p=n[d].coordinate,g=d>=f-1?n[0].coordinate:n[d+1].coordinate,y=void 0;if($n(p-h)!==$n(g-p)){var b=[];if($n(g-p)===$n(o[1]-o[0])){y=g;var E=p+o[1]-o[0];b[0]=Math.min(E,(E+h)/2),b[1]=Math.max(E,(E+h)/2)}else{y=h;var S=g+o[1]-o[0];b[0]=Math.min(p,(S+p)/2),b[1]=Math.max(p,(S+p)/2)}var w=[Math.min(p,(y+p)/2),Math.max(p,(y+p)/2)];if(e>w[0]&&e<=w[1]||e>=b[0]&&e<=b[1]){({index:s}=n[d]);break}}else{var j=Math.min(h,g),M=Math.max(h,g);if(e>(j+p)/2&&e<=(M+p)/2){({index:s}=n[d]);break}}}else if(t){for(var k=0;k<f;k++)if(k===0&&e<=(t[k].coordinate+t[k+1].coordinate)/2||k>0&&k<f-1&&e>(t[k].coordinate+t[k-1].coordinate)/2&&e<=(t[k].coordinate+t[k+1].coordinate)/2||k===f-1&&e>(t[k].coordinate+t[k-1].coordinate)/2){({index:s}=t[k]);break}}return s},A8=(e,t,n)=>{if(t&&n){var{width:a,height:o}=n,{align:u,verticalAlign:s,layout:f}=t;if((f==="vertical"||f==="horizontal"&&s==="middle")&&u!=="center"&&we(e[u]))return Ln(Ln({},e),{},{[u]:e[u]+(a||0)});if((f==="horizontal"||f==="vertical"&&u==="center")&&s!=="middle"&&we(e[s]))return Ln(Ln({},e),{},{[s]:e[s]+(o||0)})}return e},Ra=(e,t)=>e==="horizontal"&&t==="xAxis"||e==="vertical"&&t==="yAxis"||e==="centric"&&t==="angleAxis"||e==="radial"&&t==="radiusAxis",NO=(e,t,n,a)=>{if(a)return e.map(f=>f.coordinate);var o,u,s=e.map(f=>(f.coordinate===t&&(o=!0),f.coordinate===n&&(u=!0),f.coordinate));return o||s.push(t),u||s.push(n),s},RO=(e,t,n)=>{if(!e)return null;var{duplicateDomain:a,type:o,range:u,scale:s,realScaleType:f,isCategorical:d,categoricalDomain:h,tickCount:p,ticks:g,niceTicks:y,axisType:b}=e;if(!s)return null;var E=f==="scaleBand"&&s.bandwidth?s.bandwidth()/2:2,S=o==="category"&&s.bandwidth?s.bandwidth()/E:0;if(S=b==="angleAxis"&&u&&u.length>=2?$n(u[0]-u[1])*2*S:S,g||y){var w=(g||y||[]).map((j,M)=>{var k=a?a.indexOf(j):j;return{coordinate:s(k)+S,value:j,offset:S,index:M}});return w.filter(j=>!nr(j.coordinate))}return d&&h?h.map((j,M)=>({coordinate:s(j)+S,value:j,index:M,offset:S})):s.ticks&&p!=null?s.ticks(p).map((j,M)=>({coordinate:s(j)+S,value:j,offset:S,index:M})):s.domain().map((j,M)=>({coordinate:s(j)+S,value:a?a[j]:j,index:M,offset:S}))},xS=1e-4,O8=e=>{var t=e.domain();if(!(!t||t.length<=2)){var n=t.length,a=e.range(),o=Math.min(a[0],a[1])-xS,u=Math.max(a[0],a[1])+xS,s=e(t[0]),f=e(t[n-1]);(s<o||s>u||f<o||f>u)&&e.domain([t[0],t[n-1]])}},T8=e=>{var t=e.length;if(!(t<=0))for(var n=0,a=e[0].length;n<a;++n)for(var o=0,u=0,s=0;s<t;++s){var f=nr(e[s][n][1])?e[s][n][0]:e[s][n][1];f>=0?(e[s][n][0]=o,e[s][n][1]=o+f,o=e[s][n][1]):(e[s][n][0]=u,e[s][n][1]=u+f,u=e[s][n][1])}},j8=e=>{var t=e.length;if(!(t<=0))for(var n=0,a=e[0].length;n<a;++n)for(var o=0,u=0;u<t;++u){var s=nr(e[u][n][1])?e[u][n][0]:e[u][n][1];s>=0?(e[u][n][0]=o,e[u][n][1]=o+s,o=e[u][n][1]):(e[u][n][0]=0,e[u][n][1]=0)}},C8={sign:T8,expand:fz,none:So,silhouette:dz,wiggle:hz,positive:j8},M8=(e,t,n)=>{var a=C8[n],o=sz().keys(t).value((u,s)=>+Wt(u,s,0)).order(cg).offset(a);return o(e)};function wS(e){var{axis:t,ticks:n,bandSize:a,entry:o,index:u,dataKey:s}=e;if(t.type==="category"){if(!t.allowDuplicatedCategory&&t.dataKey&&!_t(o[t.dataKey])){var f=ZA(n,"value",o[t.dataKey]);if(f)return f.coordinate+a/2}return n[u]?n[u].coordinate+a/2:null}var d=Wt(o,_t(s)?t.dataKey:s);return _t(d)?null:t.scale(d)}var k8=e=>{var t=e.flat(2).filter(we);return[Math.min(...t),Math.max(...t)]},_8=e=>[e[0]===1/0?0:e[0],e[1]===-1/0?0:e[1]],D8=(e,t,n)=>{if(e!=null)return _8(Object.keys(e).reduce((a,o)=>{var u=e[o],{stackedData:s}=u,f=s.reduce((d,h)=>{var p=PO(h,t,n),g=k8(p);return[Math.min(d[0],g[0]),Math.max(d[1],g[1])]},[1/0,-1/0]);return[Math.min(f[0],a[0]),Math.max(f[1],a[1])]},[1/0,-1/0]))},SS=/^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,ES=/^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,yg=(e,t,n)=>{if(e&&e.scale&&e.scale.bandwidth){var a=e.scale.bandwidth();if(!n||a>0)return a}if(e&&t&&t.length>=2){for(var o=wf(t,p=>p.coordinate),u=1/0,s=1,f=o.length;s<f;s++){var d=o[s],h=o[s-1];u=Math.min((d.coordinate||0)-(h.coordinate||0),u)}return u===1/0?0:u}return n?void 0:0};function AS(e){var{tooltipEntrySettings:t,dataKey:n,payload:a,value:o,name:u}=e;return Ln(Ln({},t),{},{dataKey:n,payload:a,value:o,name:u})}function LO(e,t){if(e)return String(e);if(typeof t=="string")return t}function z8(e,t,n,a,o){if(n==="horizontal"||n==="vertical"){var u=e>=o.left&&e<=o.left+o.width&&t>=o.top&&t<=o.top+o.height;return u?{x:e,y:t}:null}return a?b8({x:e,y:t},a):null}var P8=(e,t,n,a)=>{var o=t.find(h=>h&&h.index===n);if(o){if(e==="horizontal")return{x:o.coordinate,y:a.y};if(e==="vertical")return{x:a.x,y:o.coordinate};if(e==="centric"){var u=o.coordinate,{radius:s}=a;return Ln(Ln(Ln({},a),It(a.cx,a.cy,s,u)),{},{angle:u,radius:s})}var f=o.coordinate,{angle:d}=a;return Ln(Ln(Ln({},a),It(a.cx,a.cy,f,d)),{},{angle:d,radius:f})}return{x:0,y:0}},N8=(e,t)=>t==="horizontal"?e.x:t==="vertical"?e.y:t==="centric"?e.angle:e.radius,Fr=e=>e.layout.width,Wr=e=>e.layout.height,R8=e=>e.layout.scale,$O=e=>e.layout.margin,Tf=G(e=>e.cartesianAxis.xAxis,e=>Object.values(e)),jf=G(e=>e.cartesianAxis.yAxis,e=>Object.values(e)),L8="data-recharts-item-index",$8="data-recharts-item-data-key",bu=60;function OS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function ts(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?OS(Object(n),!0).forEach(function(a){U8(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):OS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function U8(e,t,n){return(t=B8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function B8(e){var t=I8(e,"string");return typeof t=="symbol"?t:t+""}function I8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var q8=e=>e.brush.height;function H8(e){var t=jf(e);return t.reduce((n,a)=>{if(a.orientation==="left"&&!a.mirror&&!a.hide){var o=typeof a.width=="number"?a.width:bu;return n+o}return n},0)}function Y8(e){var t=jf(e);return t.reduce((n,a)=>{if(a.orientation==="right"&&!a.mirror&&!a.hide){var o=typeof a.width=="number"?a.width:bu;return n+o}return n},0)}function G8(e){var t=Tf(e);return t.reduce((n,a)=>a.orientation==="top"&&!a.mirror&&!a.hide?n+a.height:n,0)}function K8(e){var t=Tf(e);return t.reduce((n,a)=>a.orientation==="bottom"&&!a.mirror&&!a.hide?n+a.height:n,0)}var qt=G([Fr,Wr,$O,q8,H8,Y8,G8,K8,lO,dP],(e,t,n,a,o,u,s,f,d,h)=>{var p={left:(n.left||0)+o,right:(n.right||0)+u},g={top:(n.top||0)+s,bottom:(n.bottom||0)+f},y=ts(ts({},g),p),b=y.bottom;y.bottom+=a,y=A8(y,d,h);var E=e-y.left-y.right,S=t-y.top-y.bottom;return ts(ts({brushBottom:b},y),{},{width:Math.max(E,0),height:Math.max(S,0)})}),X8=G(qt,e=>({x:e.left,y:e.top,width:e.width,height:e.height})),UO=G(Fr,Wr,(e,t)=>({x:0,y:0,width:e,height:t})),V8=x.createContext(null),Tn=()=>x.useContext(V8)!=null,Cf=e=>e.brush,Mf=G([Cf,qt,$O],(e,t,n)=>({height:e.height,x:we(e.x)?e.x:t.left,y:we(e.y)?e.y:t.top+t.height+t.brushBottom-(n?.bottom||0),width:we(e.width)?e.width:t.width})),Sm={},Em={},Am={},TS;function Z8(){return TS||(TS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a,{signal:o,edges:u}={}){let s,f=null;const d=u!=null&&u.includes("leading"),h=u==null||u.includes("trailing"),p=()=>{f!==null&&(n.apply(s,f),s=void 0,f=null)},g=()=>{h&&p(),S()};let y=null;const b=()=>{y!=null&&clearTimeout(y),y=setTimeout(()=>{y=null,g()},a)},E=()=>{y!==null&&(clearTimeout(y),y=null)},S=()=>{E(),s=void 0,f=null},w=()=>{p()},j=function(...M){if(o?.aborted)return;s=this,f=M;const k=y==null;b(),d&&k&&p()};return j.schedule=b,j.cancel=S,j.flush=w,o?.addEventListener("abort",S,{once:!0}),j}e.debounce=t})(Am)),Am}var jS;function Q8(){return jS||(jS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Z8();function n(a,o=0,u={}){typeof u!="object"&&(u={});const{leading:s=!1,trailing:f=!0,maxWait:d}=u,h=Array(2);s&&(h[0]="leading"),f&&(h[1]="trailing");let p,g=null;const y=t.debounce(function(...S){p=a.apply(this,S),g=null},o,{edges:h}),b=function(...S){return d!=null&&(g===null&&(g=Date.now()),Date.now()-g>=d)?(p=a.apply(this,S),g=Date.now(),y.cancel(),y.schedule(),p):(y.apply(this,S),p)},E=()=>(y.flush(),p);return b.cancel=y.cancel,b.flush=E,b}e.debounce=n})(Em)),Em}var CS;function F8(){return CS||(CS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Q8();function n(a,o=0,u={}){const{leading:s=!0,trailing:f=!0}=u;return t.debounce(a,o,{leading:s,maxWait:o,trailing:f})}e.throttle=n})(Sm)),Sm}var Om,MS;function W8(){return MS||(MS=1,Om=F8().throttle),Om}var J8=W8();const eN=wi(J8);var Us=function(t,n){for(var a=arguments.length,o=new Array(a>2?a-2:0),u=2;u<a;u++)o[u-2]=arguments[u]},BO=(e,t,n)=>{var{width:a="100%",height:o="100%",aspect:u,maxHeight:s}=n,f=Kr(a)?e:Number(a),d=Kr(o)?t:Number(o);return u&&u>0&&(f?d=f/u:d&&(f=d*u),s&&d>s&&(d=s)),{calculatedWidth:f,calculatedHeight:d}},tN={width:0,height:0,overflow:"visible"},nN={width:0,overflowX:"visible"},rN={height:0,overflowY:"visible"},aN={},iN=e=>{var{width:t,height:n}=e,a=Kr(t),o=Kr(n);return a&&o?tN:a?nN:o?rN:aN};function oN(e){var{width:t,height:n,aspect:a}=e,o=t,u=n;return o===void 0&&u===void 0?(o="100%",u="100%"):o===void 0?o=a&&a>0?void 0:"100%":u===void 0&&(u=a&&a>0?void 0:"100%"),{width:o,height:u}}function cn(e){return Number.isFinite(e)}function Ao(e){return typeof e=="number"&&e>0&&Number.isFinite(e)}function bg(){return bg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},bg.apply(null,arguments)}function kS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function _S(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?kS(Object(n),!0).forEach(function(a){lN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):kS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function lN(e,t,n){return(t=uN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function uN(e){var t=cN(e,"string");return typeof t=="symbol"?t:t+""}function cN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var IO=x.createContext({width:-1,height:-1});function qO(e){var{children:t,width:n,height:a}=e,o=x.useMemo(()=>({width:n,height:a}),[n,a]);return n<=0||a<=0?null:x.createElement(IO.Provider,{value:o},t)}var zv=()=>x.useContext(IO),sN=x.forwardRef((e,t)=>{var{aspect:n,initialDimension:a={width:-1,height:-1},width:o,height:u,minWidth:s=0,minHeight:f,maxHeight:d,children:h,debounce:p=0,id:g,className:y,onResize:b,style:E={}}=e,S=x.useRef(null),w=x.useRef();w.current=b,x.useImperativeHandle(t,()=>S.current);var[j,M]=x.useState({containerWidth:a.width,containerHeight:a.height}),k=x.useCallback((Q,W)=>{M(le=>{var te=Math.round(Q),ae=Math.round(W);return le.containerWidth===te&&le.containerHeight===ae?le:{containerWidth:te,containerHeight:ae}})},[]);x.useEffect(()=>{var Q=ae=>{var ue,{width:ge,height:ye}=ae[0].contentRect;k(ge,ye),(ue=w.current)===null||ue===void 0||ue.call(w,ge,ye)};p>0&&(Q=eN(Q,p,{trailing:!0,leading:!1}));var W=new ResizeObserver(Q),{width:le,height:te}=S.current.getBoundingClientRect();return k(le,te),W.observe(S.current),()=>{W.disconnect()}},[k,p]);var{containerWidth:P,containerHeight:D}=j;Us(!n||n>0,"The aspect(%s) must be greater than zero.",n);var{calculatedWidth:L,calculatedHeight:Y}=BO(P,D,{width:o,height:u,aspect:n,maxHeight:d});return Us(L>0||Y>0,`The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`,L,Y,o,u,s,f,n),x.createElement("div",{id:g?"".concat(g):void 0,className:nt("recharts-responsive-container",y),style:_S(_S({},E),{},{width:o,height:u,minWidth:s,minHeight:f,maxHeight:d}),ref:S},x.createElement("div",{style:iN({width:o,height:u})},x.createElement(qO,{width:L,height:Y},h)))}),fN=x.forwardRef((e,t)=>{var n=zv();if(Ao(n.width)&&Ao(n.height))return e.children;var{width:a,height:o}=oN({width:e.width,height:e.height,aspect:e.aspect}),{calculatedWidth:u,calculatedHeight:s}=BO(void 0,void 0,{width:a,height:o,aspect:e.aspect,maxHeight:e.maxHeight});return we(u)&&we(s)?x.createElement(qO,{width:u,height:s},e.children):x.createElement(sN,bg({},e,{width:a,height:o,ref:t}))}),kf=()=>{var e,t=Tn(),n=ve(X8),a=ve(Mf),o=(e=ve(Cf))===null||e===void 0?void 0:e.padding;return!t||!a||!o?n:{width:a.width-o.left-o.right,height:a.height-o.top-o.bottom,x:o.left,y:o.top}},dN={top:0,bottom:0,left:0,right:0,width:0,height:0,brushBottom:0},HO=()=>{var e;return(e=ve(qt))!==null&&e!==void 0?e:dN},YO=()=>ve(Fr),GO=()=>ve(Wr),rt=e=>e.layout.layoutType,Pv=()=>ve(rt),_f=e=>{var t=Vt(),n=Tn(),{width:a,height:o}=e,u=zv(),s=a,f=o;return u&&(s=u.width>0?u.width:a,f=u.height>0?u.height:o),x.useEffect(()=>{!n&&Ao(s)&&Ao(f)&&t(l8({width:s,height:f}))},[t,n,s,f]),null},hN={settings:{layout:"horizontal",align:"center",verticalAlign:"middle",itemSorter:"value"},size:{width:0,height:0},payload:[]},KO=On({name:"legend",initialState:hN,reducers:{setLegendSize(e,t){e.size.width=t.payload.width,e.size.height=t.payload.height},setLegendSettings(e,t){e.settings.align=t.payload.align,e.settings.layout=t.payload.layout,e.settings.verticalAlign=t.payload.verticalAlign,e.settings.itemSorter=t.payload.itemSorter},addLegendPayload:{reducer(e,t){e.payload.push(t.payload)},prepare:Qt()},removeLegendPayload:{reducer(e,t){var n=qr(e).payload.indexOf(t.payload);n>-1&&e.payload.splice(n,1)},prepare:Qt()}}}),{setLegendSize:HG,setLegendSettings:YG,addLegendPayload:pN,removeLegendPayload:mN}=KO.actions,gN=KO.reducer;function xg(){return xg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},xg.apply(null,arguments)}function DS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Tm(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?DS(Object(n),!0).forEach(function(a){vN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):DS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function vN(e,t,n){return(t=yN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function yN(e){var t=bN(e,"string");return typeof t=="symbol"?t:t+""}function bN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function xN(e){return Array.isArray(e)&&mr(e[0])&&mr(e[1])?e.join(" ~ "):e}var wN=e=>{var{separator:t=" : ",contentStyle:n={},itemStyle:a={},labelStyle:o={},payload:u,formatter:s,itemSorter:f,wrapperClassName:d,labelClassName:h,label:p,labelFormatter:g,accessibilityLayer:y=!1}=e,b=()=>{if(u&&u.length){var D={padding:0,margin:0},L=(f?wf(u,f):u).map((Y,Q)=>{if(Y.type==="none")return null;var W=Y.formatter||s||xN,{value:le,name:te}=Y,ae=le,ue=te;if(W){var ge=W(le,te,Y,Q,u);if(Array.isArray(ge))[ae,ue]=ge;else if(ge!=null)ae=ge;else return null}var ye=Tm({display:"block",paddingTop:4,paddingBottom:4,color:Y.color||"#000"},a);return x.createElement("li",{className:"recharts-tooltip-item",key:"tooltip-item-".concat(Q),style:ye},mr(ue)?x.createElement("span",{className:"recharts-tooltip-item-name"},ue):null,mr(ue)?x.createElement("span",{className:"recharts-tooltip-item-separator"},t):null,x.createElement("span",{className:"recharts-tooltip-item-value"},ae),x.createElement("span",{className:"recharts-tooltip-item-unit"},Y.unit||""))});return x.createElement("ul",{className:"recharts-tooltip-item-list",style:D},L)}return null},E=Tm({margin:0,padding:10,backgroundColor:"#fff",border:"1px solid #ccc",whiteSpace:"nowrap"},n),S=Tm({margin:0},o),w=!_t(p),j=w?p:"",M=nt("recharts-default-tooltip",d),k=nt("recharts-tooltip-label",h);w&&g&&u!==void 0&&u!==null&&(j=g(p,u));var P=y?{role:"status","aria-live":"assertive"}:{};return x.createElement("div",xg({className:M,style:E},P),x.createElement("p",{className:k,style:S},x.isValidElement(j)?j:"".concat(j)),b())},Yl="recharts-tooltip-wrapper",SN={visibility:"hidden"};function EN(e){var{coordinate:t,translateX:n,translateY:a}=e;return nt(Yl,{["".concat(Yl,"-right")]:we(n)&&t&&we(t.x)&&n>=t.x,["".concat(Yl,"-left")]:we(n)&&t&&we(t.x)&&n<t.x,["".concat(Yl,"-bottom")]:we(a)&&t&&we(t.y)&&a>=t.y,["".concat(Yl,"-top")]:we(a)&&t&&we(t.y)&&a<t.y})}function zS(e){var{allowEscapeViewBox:t,coordinate:n,key:a,offsetTopLeft:o,position:u,reverseDirection:s,tooltipDimension:f,viewBox:d,viewBoxDimension:h}=e;if(u&&we(u[a]))return u[a];var p=n[a]-f-(o>0?o:0),g=n[a]+o;if(t[a])return s[a]?p:g;var y=d[a];if(y==null)return 0;if(s[a]){var b=p,E=y;return b<E?Math.max(g,y):Math.max(p,y)}if(h==null)return 0;var S=g+f,w=y+h;return S>w?Math.max(p,y):Math.max(g,y)}function AN(e){var{translateX:t,translateY:n,useTranslate3d:a}=e;return{transform:a?"translate3d(".concat(t,"px, ").concat(n,"px, 0)"):"translate(".concat(t,"px, ").concat(n,"px)")}}function ON(e){var{allowEscapeViewBox:t,coordinate:n,offsetTopLeft:a,position:o,reverseDirection:u,tooltipBox:s,useTranslate3d:f,viewBox:d}=e,h,p,g;return s.height>0&&s.width>0&&n?(p=zS({allowEscapeViewBox:t,coordinate:n,key:"x",offsetTopLeft:a,position:o,reverseDirection:u,tooltipDimension:s.width,viewBox:d,viewBoxDimension:d.width}),g=zS({allowEscapeViewBox:t,coordinate:n,key:"y",offsetTopLeft:a,position:o,reverseDirection:u,tooltipDimension:s.height,viewBox:d,viewBoxDimension:d.height}),h=AN({translateX:p,translateY:g,useTranslate3d:f})):h=SN,{cssProperties:h,cssClasses:EN({translateX:p,translateY:g,coordinate:n})}}function PS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function ns(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?PS(Object(n),!0).forEach(function(a){wg(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):PS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function wg(e,t,n){return(t=TN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function TN(e){var t=jN(e,"string");return typeof t=="symbol"?t:t+""}function jN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class CN extends x.PureComponent{constructor(){super(...arguments),wg(this,"state",{dismissed:!1,dismissedAtCoordinate:{x:0,y:0}}),wg(this,"handleKeyDown",t=>{if(t.key==="Escape"){var n,a,o,u;this.setState({dismissed:!0,dismissedAtCoordinate:{x:(n=(a=this.props.coordinate)===null||a===void 0?void 0:a.x)!==null&&n!==void 0?n:0,y:(o=(u=this.props.coordinate)===null||u===void 0?void 0:u.y)!==null&&o!==void 0?o:0}})}})}componentDidMount(){document.addEventListener("keydown",this.handleKeyDown)}componentWillUnmount(){document.removeEventListener("keydown",this.handleKeyDown)}componentDidUpdate(){var t,n;this.state.dismissed&&(((t=this.props.coordinate)===null||t===void 0?void 0:t.x)!==this.state.dismissedAtCoordinate.x||((n=this.props.coordinate)===null||n===void 0?void 0:n.y)!==this.state.dismissedAtCoordinate.y)&&(this.state.dismissed=!1)}render(){var{active:t,allowEscapeViewBox:n,animationDuration:a,animationEasing:o,children:u,coordinate:s,hasPayload:f,isAnimationActive:d,offset:h,position:p,reverseDirection:g,useTranslate3d:y,viewBox:b,wrapperStyle:E,lastBoundingBox:S,innerRef:w,hasPortalFromProps:j}=this.props,{cssClasses:M,cssProperties:k}=ON({allowEscapeViewBox:n,coordinate:s,offsetTopLeft:h,position:p,reverseDirection:g,tooltipBox:{height:S.height,width:S.width},useTranslate3d:y,viewBox:b}),P=j?{}:ns(ns({transition:d&&t?"transform ".concat(a,"ms ").concat(o):void 0},k),{},{pointerEvents:"none",visibility:!this.state.dismissed&&t&&f?"visible":"hidden",position:"absolute",top:0,left:0}),D=ns(ns({},P),{},{visibility:!this.state.dismissed&&t&&f?"visible":"hidden"},E);return x.createElement("div",{xmlns:"http://www.w3.org/1999/xhtml",tabIndex:-1,className:M,style:D,ref:w},u)}}var MN=()=>!(typeof window<"u"&&window.document&&window.document.createElement&&window.setTimeout),zo={devToolsEnabled:!1,isSsr:MN()},XO=()=>ve(e=>e.rootProps.accessibilityLayer);function Sg(){return Sg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Sg.apply(null,arguments)}function NS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function RS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?NS(Object(n),!0).forEach(function(a){kN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):NS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function kN(e,t,n){return(t=_N(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function _N(e){var t=DN(e,"string");return typeof t=="symbol"?t:t+""}function DN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var LS={curveBasisClosed:JD,curveBasisOpen:ez,curveBasis:WD,curveBumpX:QD,curveBumpY:FD,curveLinearClosed:tz,curveLinear:yf,curveMonotoneX:nz,curveMonotoneY:rz,curveNatural:az,curveStep:iz,curveStepAfter:lz,curveStepBefore:oz},rs=e=>cn(e.x)&&cn(e.y),Gl=e=>e.x,Kl=e=>e.y,zN=(e,t)=>{if(typeof e=="function")return e;var n="curve".concat(Sv(e));return(n==="curveMonotone"||n==="curveBump")&&t?LS["".concat(n).concat(t==="vertical"?"Y":"X")]:LS[n]||yf},PN=e=>{var{type:t="linear",points:n=[],baseLine:a,layout:o,connectNulls:u=!1}=e,s=zN(t,o),f=u?n.filter(rs):n,d;if(Array.isArray(a)){var h=u?a.filter(g=>rs(g)):a,p=f.map((g,y)=>RS(RS({},g),{},{base:h[y]}));return o==="vertical"?d=Zc().y(Kl).x1(Gl).x0(g=>g.base.x):d=Zc().x(Gl).y1(Kl).y0(g=>g.base.y),d.defined(rs).curve(s),d(p)}return o==="vertical"&&we(a)?d=Zc().y(Kl).x1(Gl).x0(a):we(a)?d=Zc().x(Gl).y1(Kl).y0(a):d=$A().x(Gl).y(Kl),d.defined(rs).curve(s),d(f)},VO=e=>{var{className:t,points:n,path:a,pathRef:o}=e;if((!n||!n.length)&&!a)return null;var u=n&&n.length?PN(e):a;return x.createElement("path",Sg({},pr(e),Ev(e),{className:nt("recharts-curve",t),d:u===null?void 0:u,ref:o}))},NN=["x","y","top","left","width","height","className"];function Eg(){return Eg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Eg.apply(null,arguments)}function $S(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function RN(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?$S(Object(n),!0).forEach(function(a){LN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):$S(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function LN(e,t,n){return(t=$N(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function $N(e){var t=UN(e,"string");return typeof t=="symbol"?t:t+""}function UN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function BN(e,t){if(e==null)return{};var n,a,o=IN(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function IN(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var qN=(e,t,n,a,o,u)=>"M".concat(e,",").concat(o,"v").concat(a,"M").concat(u,",").concat(t,"h").concat(n),HN=e=>{var{x:t=0,y:n=0,top:a=0,left:o=0,width:u=0,height:s=0,className:f}=e,d=BN(e,NN),h=RN({x:t,y:n,top:a,left:o,width:u,height:s},d);return!we(t)||!we(n)||!we(u)||!we(s)||!we(a)||!we(o)?null:x.createElement("path",Eg({},Bn(h),{className:nt("recharts-cross",f),d:qN(t,n,u,s,a,o)}))};function YN(e,t,n,a){var o=a/2;return{stroke:"none",fill:"#ccc",x:e==="horizontal"?t.x-o:n.left+.5,y:e==="horizontal"?n.top+.5:t.y-o,width:e==="horizontal"?a:n.width-1,height:e==="horizontal"?n.height-1:a}}function US(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function GN(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?US(Object(n),!0).forEach(function(a){KN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):US(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function KN(e,t,n){return(t=XN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function XN(e){var t=VN(e,"string");return typeof t=="symbol"?t:t+""}function VN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Hn(e,t){var n=GN({},e),a=t,o=Object.keys(t),u=o.reduce((s,f)=>(s[f]===void 0&&a[f]!==void 0&&(s[f]=a[f]),s),n);return u}function ZN(){}function QN(e){return e!=null}function BS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function IS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?BS(Object(n),!0).forEach(function(a){FN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):BS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function FN(e,t,n){return(t=WN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function WN(e){var t=JN(e,"string");return typeof t=="symbol"?t:t+""}function JN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var eR=e=>e.replace(/([A-Z])/g,t=>"-".concat(t.toLowerCase())),tR=(e,t,n)=>e.map(a=>"".concat(eR(a)," ").concat(t,"ms ").concat(n)).join(","),nR=(e,t)=>[Object.keys(e),Object.keys(t)].reduce((n,a)=>n.filter(o=>a.includes(o))),lu=(e,t)=>Object.keys(t).reduce((n,a)=>IS(IS({},n),{},{[a]:e(a,t[a])}),{});function qS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Bt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?qS(Object(n),!0).forEach(function(a){rR(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):qS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function rR(e,t,n){return(t=aR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function aR(e){var t=iR(e,"string");return typeof t=="symbol"?t:t+""}function iR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Bs=(e,t,n)=>e+(t-e)*n,Ag=e=>{var{from:t,to:n}=e;return t!==n},ZO=(e,t,n)=>{var a=lu((o,u)=>{if(Ag(u)){var[s,f]=e(u.from,u.to,u.velocity);return Bt(Bt({},u),{},{from:s,velocity:f})}return u},t);return n<1?lu((o,u)=>Ag(u)?Bt(Bt({},u),{},{velocity:Bs(u.velocity,a[o].velocity,n),from:Bs(u.from,a[o].from,n)}):u,t):ZO(e,a,n-1)};function oR(e,t,n,a,o,u){var s,f=a.reduce((y,b)=>Bt(Bt({},y),{},{[b]:{from:e[b],velocity:0,to:t[b]}}),{}),d=()=>lu((y,b)=>b.from,f),h=()=>!Object.values(f).filter(Ag).length,p=null,g=y=>{s||(s=y);var b=y-s,E=b/n.dt;f=ZO(n,f,E),o(Bt(Bt(Bt({},e),t),d())),s=y,h()||(p=u.setTimeout(g))};return()=>(p=u.setTimeout(g),()=>{p()})}function lR(e,t,n,a,o,u,s){var f=null,d=o.reduce((g,y)=>Bt(Bt({},g),{},{[y]:[e[y],t[y]]}),{}),h,p=g=>{h||(h=g);var y=(g-h)/a,b=lu((S,w)=>Bs(...w,n(y)),d);if(u(Bt(Bt(Bt({},e),t),b)),y<1)f=s.setTimeout(p);else{var E=lu((S,w)=>Bs(...w,n(1)),d);u(Bt(Bt(Bt({},e),t),E))}};return()=>(f=s.setTimeout(p),()=>{f()})}const uR=(e,t,n,a,o,u)=>{var s=nR(e,t);return n.isStepper===!0?oR(e,t,n,s,o,u):lR(e,t,n,a,s,o,u)};var Is=1e-4,QO=(e,t)=>[0,3*e,3*t-6*e,3*e-3*t+1],FO=(e,t)=>e.map((n,a)=>n*t**a).reduce((n,a)=>n+a),HS=(e,t)=>n=>{var a=QO(e,t);return FO(a,n)},cR=(e,t)=>n=>{var a=QO(e,t),o=[...a.map((u,s)=>u*s).slice(1),0];return FO(o,n)},YS=function(){for(var t,n,a,o,u=arguments.length,s=new Array(u),f=0;f<u;f++)s[f]=arguments[f];if(s.length===1)switch(s[0]){case"linear":[t,a,n,o]=[0,0,1,1];break;case"ease":[t,a,n,o]=[.25,.1,.25,1];break;case"ease-in":[t,a,n,o]=[.42,0,1,1];break;case"ease-out":[t,a,n,o]=[.42,0,.58,1];break;case"ease-in-out":[t,a,n,o]=[0,0,.58,1];break;default:{var d=s[0].split("(");d[0]==="cubic-bezier"&&d[1].split(")")[0].split(",").length===4&&([t,a,n,o]=d[1].split(")")[0].split(",").map(E=>parseFloat(E)))}}else s.length===4&&([t,a,n,o]=s);var h=HS(t,n),p=HS(a,o),g=cR(t,n),y=E=>E>1?1:E<0?0:E,b=E=>{for(var S=E>1?1:E,w=S,j=0;j<8;++j){var M=h(w)-S,k=g(w);if(Math.abs(M-S)<Is||k<Is)return p(w);w=y(w-M/k)}return p(w)};return b.isStepper=!1,b},sR=function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},{stiff:n=100,damping:a=8,dt:o=17}=t,u=(s,f,d)=>{var h=-(s-f)*n,p=d*a,g=d+(h-p)*o/1e3,y=d*o/1e3+s;return Math.abs(y-f)<Is&&Math.abs(g)<Is?[f,0]:[y,g]};return u.isStepper=!0,u.dt=o,u},fR=e=>{if(typeof e=="string")switch(e){case"ease":case"ease-in-out":case"ease-out":case"ease-in":case"linear":return YS(e);case"spring":return sR();default:if(e.split("(")[0]==="cubic-bezier")return YS(e)}return typeof e=="function"?e:null};function dR(e){var t,n=()=>null,a=!1,o=null,u=s=>{if(!a){if(Array.isArray(s)){if(!s.length)return;var f=s,[d,...h]=f;if(typeof d=="number"){o=e.setTimeout(u.bind(null,h),d);return}u(d),o=e.setTimeout(u.bind(null,h));return}typeof s=="string"&&(t=s,n(t)),typeof s=="object"&&(t=s,n(t)),typeof s=="function"&&s()}};return{stop:()=>{a=!0},start:s=>{a=!1,o&&(o(),o=null),u(s)},subscribe:s=>(n=s,()=>{n=()=>null}),getTimeoutController:()=>e}}class hR{setTimeout(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,a=performance.now(),o=null,u=s=>{s-a>=n?t(s):typeof requestAnimationFrame=="function"&&(o=requestAnimationFrame(u))};return o=requestAnimationFrame(u),()=>{cancelAnimationFrame(o)}}}function pR(){return dR(new hR)}var mR=x.createContext(pR);function gR(e,t){var n=x.useContext(mR);return x.useMemo(()=>t??n(e),[e,t,n])}var vR={begin:0,duration:1e3,easing:"ease",isActive:!0,canBegin:!0,onAnimationEnd:()=>{},onAnimationStart:()=>{}},GS={t:0},jm={t:1};function WO(e){var t=Hn(e,vR),{isActive:n,canBegin:a,duration:o,easing:u,begin:s,onAnimationEnd:f,onAnimationStart:d,children:h}=t,p=gR(t.animationId,t.animationManager),[g,y]=x.useState(n?GS:jm),b=x.useRef(null);return x.useEffect(()=>{n||y(jm)},[n]),x.useEffect(()=>{if(!n||!a)return ZN;var E=uR(GS,jm,fR(u),o,y,p.getTimeoutController()),S=()=>{b.current=E()};return p.start([d,s,S,o,f]),()=>{p.stop(),b.current&&b.current(),f()}},[n,a,o,u,s,d,f,p]),h(g.t)}function JO(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"animation-",n=x.useRef(au(t)),a=x.useRef(e);return a.current!==e&&(n.current=au(t),a.current=e),n.current}var yR=["radius"],bR=["radius"];function KS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function XS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?KS(Object(n),!0).forEach(function(a){xR(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):KS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function xR(e,t,n){return(t=wR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function wR(e){var t=SR(e,"string");return typeof t=="symbol"?t:t+""}function SR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function qs(){return qs=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},qs.apply(null,arguments)}function VS(e,t){if(e==null)return{};var n,a,o=ER(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function ER(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var ZS=(e,t,n,a,o)=>{var u=Math.min(Math.abs(n)/2,Math.abs(a)/2),s=a>=0?1:-1,f=n>=0?1:-1,d=a>=0&&n>=0||a<0&&n<0?1:0,h;if(u>0&&o instanceof Array){for(var p=[0,0,0,0],g=0,y=4;g<y;g++)p[g]=o[g]>u?u:o[g];h="M".concat(e,",").concat(t+s*p[0]),p[0]>0&&(h+="A ".concat(p[0],",").concat(p[0],",0,0,").concat(d,",").concat(e+f*p[0],",").concat(t)),h+="L ".concat(e+n-f*p[1],",").concat(t),p[1]>0&&(h+="A ".concat(p[1],",").concat(p[1],",0,0,").concat(d,`,
        `).concat(e+n,",").concat(t+s*p[1])),h+="L ".concat(e+n,",").concat(t+a-s*p[2]),p[2]>0&&(h+="A ".concat(p[2],",").concat(p[2],",0,0,").concat(d,`,
        `).concat(e+n-f*p[2],",").concat(t+a)),h+="L ".concat(e+f*p[3],",").concat(t+a),p[3]>0&&(h+="A ".concat(p[3],",").concat(p[3],",0,0,").concat(d,`,
        `).concat(e,",").concat(t+a-s*p[3])),h+="Z"}else if(u>0&&o===+o&&o>0){var b=Math.min(u,o);h="M ".concat(e,",").concat(t+s*b,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+f*b,",").concat(t,`
            L `).concat(e+n-f*b,",").concat(t,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+n,",").concat(t+s*b,`
            L `).concat(e+n,",").concat(t+a-s*b,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+n-f*b,",").concat(t+a,`
            L `).concat(e+f*b,",").concat(t+a,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e,",").concat(t+a-s*b," Z")}else h="M ".concat(e,",").concat(t," h ").concat(n," v ").concat(a," h ").concat(-n," Z");return h},AR={x:0,y:0,width:0,height:0,radius:0,isAnimationActive:!1,isUpdateAnimationActive:!1,animationBegin:0,animationDuration:1500,animationEasing:"ease"},OR=e=>{var t=Hn(e,AR),n=x.useRef(null),[a,o]=x.useState(-1);x.useEffect(()=>{if(n.current&&n.current.getTotalLength)try{var X=n.current.getTotalLength();X&&o(X)}catch{}},[]);var{x:u,y:s,width:f,height:d,radius:h,className:p}=t,{animationEasing:g,animationDuration:y,animationBegin:b,isAnimationActive:E,isUpdateAnimationActive:S}=t,w=x.useRef(f),j=x.useRef(d),M=x.useRef(u),k=x.useRef(s),P=x.useMemo(()=>({x:u,y:s,width:f,height:d,radius:h}),[u,s,f,d,h]),D=JO(P,"rectangle-");if(u!==+u||s!==+s||f!==+f||d!==+d||f===0||d===0)return null;var L=nt("recharts-rectangle",p);if(!S){var Y=Bn(t),{radius:Q}=Y,W=VS(Y,yR);return x.createElement("path",qs({},W,{radius:typeof h=="number"?h:void 0,className:L,d:ZS(u,s,f,d,h)}))}var le=w.current,te=j.current,ae=M.current,ue=k.current,ge="0px ".concat(a===-1?1:a,"px"),ye="".concat(a,"px 0px"),$=tR(["strokeDasharray"],y,typeof g=="string"?g:void 0);return x.createElement(WO,{animationId:D,key:D,canBegin:a>0,duration:y,easing:g,isActive:S,begin:b},X=>{var oe=Nr(le,f,X),fe=Nr(te,d,X),Se=Nr(ae,u,X),Re=Nr(ue,s,X);n.current&&(w.current=oe,j.current=fe,M.current=Se,k.current=Re);var Oe;E?X>0?Oe={transition:$,strokeDasharray:ye}:Oe={strokeDasharray:ge}:Oe={strokeDasharray:ye};var je=Bn(t),{radius:qe}=je,Be=VS(je,bR);return x.createElement("path",qs({},Be,{radius:typeof h=="number"?h:void 0,className:L,d:ZS(Se,Re,oe,fe,h),ref:n,style:XS(XS({},Oe),t.style)}))})};function eT(e){var{cx:t,cy:n,radius:a,startAngle:o,endAngle:u}=e,s=It(t,n,a,o),f=It(t,n,a,u);return{points:[s,f],cx:t,cy:n,radius:a,startAngle:o,endAngle:u}}function Og(){return Og=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Og.apply(null,arguments)}var TR=(e,t)=>{var n=$n(t-e),a=Math.min(Math.abs(t-e),359.999);return n*a},as=e=>{var{cx:t,cy:n,radius:a,angle:o,sign:u,isExternal:s,cornerRadius:f,cornerIsExternal:d}=e,h=f*(s?1:-1)+a,p=Math.asin(f/h)/$s,g=d?o:o+u*p,y=It(t,n,h,g),b=It(t,n,a,g),E=d?o-u*p:o,S=It(t,n,h*Math.cos(p*$s),E);return{center:y,circleTangency:b,lineTangency:S,theta:p}},tT=e=>{var{cx:t,cy:n,innerRadius:a,outerRadius:o,startAngle:u,endAngle:s}=e,f=TR(u,s),d=u+f,h=It(t,n,o,u),p=It(t,n,o,d),g="M ".concat(h.x,",").concat(h.y,`
    A `).concat(o,",").concat(o,`,0,
    `).concat(+(Math.abs(f)>180),",").concat(+(u>d),`,
    `).concat(p.x,",").concat(p.y,`
  `);if(a>0){var y=It(t,n,a,u),b=It(t,n,a,d);g+="L ".concat(b.x,",").concat(b.y,`
            A `).concat(a,",").concat(a,`,0,
            `).concat(+(Math.abs(f)>180),",").concat(+(u<=d),`,
            `).concat(y.x,",").concat(y.y," Z")}else g+="L ".concat(t,",").concat(n," Z");return g},jR=e=>{var{cx:t,cy:n,innerRadius:a,outerRadius:o,cornerRadius:u,forceCornerRadius:s,cornerIsExternal:f,startAngle:d,endAngle:h}=e,p=$n(h-d),{circleTangency:g,lineTangency:y,theta:b}=as({cx:t,cy:n,radius:o,angle:d,sign:p,cornerRadius:u,cornerIsExternal:f}),{circleTangency:E,lineTangency:S,theta:w}=as({cx:t,cy:n,radius:o,angle:h,sign:-p,cornerRadius:u,cornerIsExternal:f}),j=f?Math.abs(d-h):Math.abs(d-h)-b-w;if(j<0)return s?"M ".concat(y.x,",").concat(y.y,`
        a`).concat(u,",").concat(u,",0,0,1,").concat(u*2,`,0
        a`).concat(u,",").concat(u,",0,0,1,").concat(-u*2,`,0
      `):tT({cx:t,cy:n,innerRadius:a,outerRadius:o,startAngle:d,endAngle:h});var M="M ".concat(y.x,",").concat(y.y,`
    A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(g.x,",").concat(g.y,`
    A`).concat(o,",").concat(o,",0,").concat(+(j>180),",").concat(+(p<0),",").concat(E.x,",").concat(E.y,`
    A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(S.x,",").concat(S.y,`
  `);if(a>0){var{circleTangency:k,lineTangency:P,theta:D}=as({cx:t,cy:n,radius:a,angle:d,sign:p,isExternal:!0,cornerRadius:u,cornerIsExternal:f}),{circleTangency:L,lineTangency:Y,theta:Q}=as({cx:t,cy:n,radius:a,angle:h,sign:-p,isExternal:!0,cornerRadius:u,cornerIsExternal:f}),W=f?Math.abs(d-h):Math.abs(d-h)-D-Q;if(W<0&&u===0)return"".concat(M,"L").concat(t,",").concat(n,"Z");M+="L".concat(Y.x,",").concat(Y.y,`
      A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(L.x,",").concat(L.y,`
      A`).concat(a,",").concat(a,",0,").concat(+(W>180),",").concat(+(p>0),",").concat(k.x,",").concat(k.y,`
      A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(P.x,",").concat(P.y,"Z")}else M+="L".concat(t,",").concat(n,"Z");return M},CR={cx:0,cy:0,innerRadius:0,outerRadius:0,startAngle:0,endAngle:0,cornerRadius:0,forceCornerRadius:!1,cornerIsExternal:!1},MR=e=>{var t=Hn(e,CR),{cx:n,cy:a,innerRadius:o,outerRadius:u,cornerRadius:s,forceCornerRadius:f,cornerIsExternal:d,startAngle:h,endAngle:p,className:g}=t;if(u<o||h===p)return null;var y=nt("recharts-sector",g),b=u-o,E=Pa(s,b,0,!0),S;return E>0&&Math.abs(h-p)<360?S=jR({cx:n,cy:a,innerRadius:o,outerRadius:u,cornerRadius:Math.min(E,b/2),forceCornerRadius:f,cornerIsExternal:d,startAngle:h,endAngle:p}):S=tT({cx:n,cy:a,innerRadius:o,outerRadius:u,startAngle:h,endAngle:p}),x.createElement("path",Og({},Bn(t),{className:y,d:S}))};function kR(e,t,n){var a,o,u,s;if(e==="horizontal")a=t.x,u=a,o=n.top,s=n.top+n.height;else if(e==="vertical")o=t.y,s=o,a=n.left,u=n.left+n.width;else if(t.cx!=null&&t.cy!=null)if(e==="centric"){var{cx:f,cy:d,innerRadius:h,outerRadius:p,angle:g}=t,y=It(f,d,h,g),b=It(f,d,p,g);a=y.x,o=y.y,u=b.x,s=b.y}else return eT(t);return[{x:a,y:o},{x:u,y:s}]}var Cm={},Mm={},km={},QS;function _R(){return QS||(QS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=iO();function n(a){return t.isSymbol(a)?NaN:Number(a)}e.toNumber=n})(km)),km}var FS;function DR(){return FS||(FS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=_R();function n(a){return a?(a=t.toNumber(a),a===1/0||a===-1/0?(a<0?-1:1)*Number.MAX_VALUE:a===a?a:0):a===0?a:0}e.toFinite=n})(Mm)),Mm}var WS;function zR(){return WS||(WS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=oO(),n=DR();function a(o,u,s){s&&typeof s!="number"&&t.isIterateeCall(o,u,s)&&(u=s=void 0),o=n.toFinite(o),u===void 0?(u=o,o=0):u=n.toFinite(u),s=s===void 0?o<u?1:-1:n.toFinite(s);const f=Math.max(Math.ceil((u-o)/(s||1)),0),d=new Array(f);for(let h=0;h<f;h++)d[h]=o,o+=s;return d}e.range=a})(Cm)),Cm}var _m,JS;function PR(){return JS||(JS=1,_m=zR().range),_m}var NR=PR();const nT=wi(NR);function Da(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function RR(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Nv(e){let t,n,a;e.length!==2?(t=Da,n=(f,d)=>Da(e(f),d),a=(f,d)=>e(f)-d):(t=e===Da||e===RR?e:LR,n=e,a=e);function o(f,d,h=0,p=f.length){if(h<p){if(t(d,d)!==0)return p;do{const g=h+p>>>1;n(f[g],d)<0?h=g+1:p=g}while(h<p)}return h}function u(f,d,h=0,p=f.length){if(h<p){if(t(d,d)!==0)return p;do{const g=h+p>>>1;n(f[g],d)<=0?h=g+1:p=g}while(h<p)}return h}function s(f,d,h=0,p=f.length){const g=o(f,d,h,p-1);return g>h&&a(f[g-1],d)>-a(f[g],d)?g-1:g}return{left:o,center:s,right:u}}function LR(){return 0}function rT(e){return e===null?NaN:+e}function*$R(e,t){for(let n of e)n!=null&&(n=+n)>=n&&(yield n)}const UR=Nv(Da),xu=UR.right;Nv(rT).center;class e2 extends Map{constructor(t,n=qR){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),t!=null)for(const[a,o]of t)this.set(a,o)}get(t){return super.get(t2(this,t))}has(t){return super.has(t2(this,t))}set(t,n){return super.set(BR(this,t),n)}delete(t){return super.delete(IR(this,t))}}function t2({_intern:e,_key:t},n){const a=t(n);return e.has(a)?e.get(a):n}function BR({_intern:e,_key:t},n){const a=t(n);return e.has(a)?e.get(a):(e.set(a,n),n)}function IR({_intern:e,_key:t},n){const a=t(n);return e.has(a)&&(n=e.get(a),e.delete(a)),n}function qR(e){return e!==null&&typeof e=="object"?e.valueOf():e}function HR(e=Da){if(e===Da)return aT;if(typeof e!="function")throw new TypeError("compare is not a function");return(t,n)=>{const a=e(t,n);return a||a===0?a:(e(n,n)===0)-(e(t,t)===0)}}function aT(e,t){return(e==null||!(e>=e))-(t==null||!(t>=t))||(e<t?-1:e>t?1:0)}const YR=Math.sqrt(50),GR=Math.sqrt(10),KR=Math.sqrt(2);function Hs(e,t,n){const a=(t-e)/Math.max(0,n),o=Math.floor(Math.log10(a)),u=a/Math.pow(10,o),s=u>=YR?10:u>=GR?5:u>=KR?2:1;let f,d,h;return o<0?(h=Math.pow(10,-o)/s,f=Math.round(e*h),d=Math.round(t*h),f/h<e&&++f,d/h>t&&--d,h=-h):(h=Math.pow(10,o)*s,f=Math.round(e/h),d=Math.round(t/h),f*h<e&&++f,d*h>t&&--d),d<f&&.5<=n&&n<2?Hs(e,t,n*2):[f,d,h]}function Tg(e,t,n){if(t=+t,e=+e,n=+n,!(n>0))return[];if(e===t)return[e];const a=t<e,[o,u,s]=a?Hs(t,e,n):Hs(e,t,n);if(!(u>=o))return[];const f=u-o+1,d=new Array(f);if(a)if(s<0)for(let h=0;h<f;++h)d[h]=(u-h)/-s;else for(let h=0;h<f;++h)d[h]=(u-h)*s;else if(s<0)for(let h=0;h<f;++h)d[h]=(o+h)/-s;else for(let h=0;h<f;++h)d[h]=(o+h)*s;return d}function jg(e,t,n){return t=+t,e=+e,n=+n,Hs(e,t,n)[2]}function Cg(e,t,n){t=+t,e=+e,n=+n;const a=t<e,o=a?jg(t,e,n):jg(e,t,n);return(a?-1:1)*(o<0?1/-o:o)}function n2(e,t){let n;for(const a of e)a!=null&&(n<a||n===void 0&&a>=a)&&(n=a);return n}function r2(e,t){let n;for(const a of e)a!=null&&(n>a||n===void 0&&a>=a)&&(n=a);return n}function iT(e,t,n=0,a=1/0,o){if(t=Math.floor(t),n=Math.floor(Math.max(0,n)),a=Math.floor(Math.min(e.length-1,a)),!(n<=t&&t<=a))return e;for(o=o===void 0?aT:HR(o);a>n;){if(a-n>600){const d=a-n+1,h=t-n+1,p=Math.log(d),g=.5*Math.exp(2*p/3),y=.5*Math.sqrt(p*g*(d-g)/d)*(h-d/2<0?-1:1),b=Math.max(n,Math.floor(t-h*g/d+y)),E=Math.min(a,Math.floor(t+(d-h)*g/d+y));iT(e,t,b,E,o)}const u=e[t];let s=n,f=a;for(Xl(e,n,t),o(e[a],u)>0&&Xl(e,n,a);s<f;){for(Xl(e,s,f),++s,--f;o(e[s],u)<0;)++s;for(;o(e[f],u)>0;)--f}o(e[n],u)===0?Xl(e,n,f):(++f,Xl(e,f,a)),f<=t&&(n=f+1),t<=f&&(a=f-1)}return e}function Xl(e,t,n){const a=e[t];e[t]=e[n],e[n]=a}function XR(e,t,n){if(e=Float64Array.from($R(e)),!(!(a=e.length)||isNaN(t=+t))){if(t<=0||a<2)return r2(e);if(t>=1)return n2(e);var a,o=(a-1)*t,u=Math.floor(o),s=n2(iT(e,u).subarray(0,u+1)),f=r2(e.subarray(u+1));return s+(f-s)*(o-u)}}function VR(e,t,n=rT){if(!(!(a=e.length)||isNaN(t=+t))){if(t<=0||a<2)return+n(e[0],0,e);if(t>=1)return+n(e[a-1],a-1,e);var a,o=(a-1)*t,u=Math.floor(o),s=+n(e[u],u,e),f=+n(e[u+1],u+1,e);return s+(f-s)*(o-u)}}function ZR(e,t,n){e=+e,t=+t,n=(o=arguments.length)<2?(t=e,e=0,1):o<3?1:+n;for(var a=-1,o=Math.max(0,Math.ceil((t-e)/n))|0,u=new Array(o);++a<o;)u[a]=e+a*n;return u}function Yn(e,t){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(t).domain(e);break}return this}function Jr(e,t){switch(arguments.length){case 0:break;case 1:{typeof e=="function"?this.interpolator(e):this.range(e);break}default:{this.domain(e),typeof t=="function"?this.interpolator(t):this.range(t);break}}return this}const Mg=Symbol("implicit");function Rv(){var e=new e2,t=[],n=[],a=Mg;function o(u){let s=e.get(u);if(s===void 0){if(a!==Mg)return a;e.set(u,s=t.push(u)-1)}return n[s%n.length]}return o.domain=function(u){if(!arguments.length)return t.slice();t=[],e=new e2;for(const s of u)e.has(s)||e.set(s,t.push(s)-1);return o},o.range=function(u){return arguments.length?(n=Array.from(u),o):n.slice()},o.unknown=function(u){return arguments.length?(a=u,o):a},o.copy=function(){return Rv(t,n).unknown(a)},Yn.apply(o,arguments),o}function Lv(){var e=Rv().unknown(void 0),t=e.domain,n=e.range,a=0,o=1,u,s,f=!1,d=0,h=0,p=.5;delete e.unknown;function g(){var y=t().length,b=o<a,E=b?o:a,S=b?a:o;u=(S-E)/Math.max(1,y-d+h*2),f&&(u=Math.floor(u)),E+=(S-E-u*(y-d))*p,s=u*(1-d),f&&(E=Math.round(E),s=Math.round(s));var w=ZR(y).map(function(j){return E+u*j});return n(b?w.reverse():w)}return e.domain=function(y){return arguments.length?(t(y),g()):t()},e.range=function(y){return arguments.length?([a,o]=y,a=+a,o=+o,g()):[a,o]},e.rangeRound=function(y){return[a,o]=y,a=+a,o=+o,f=!0,g()},e.bandwidth=function(){return s},e.step=function(){return u},e.round=function(y){return arguments.length?(f=!!y,g()):f},e.padding=function(y){return arguments.length?(d=Math.min(1,h=+y),g()):d},e.paddingInner=function(y){return arguments.length?(d=Math.min(1,y),g()):d},e.paddingOuter=function(y){return arguments.length?(h=+y,g()):h},e.align=function(y){return arguments.length?(p=Math.max(0,Math.min(1,y)),g()):p},e.copy=function(){return Lv(t(),[a,o]).round(f).paddingInner(d).paddingOuter(h).align(p)},Yn.apply(g(),arguments)}function oT(e){var t=e.copy;return e.padding=e.paddingOuter,delete e.paddingInner,delete e.paddingOuter,e.copy=function(){return oT(t())},e}function QR(){return oT(Lv.apply(null,arguments).paddingInner(1))}function $v(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function lT(e,t){var n=Object.create(e.prototype);for(var a in t)n[a]=t[a];return n}function wu(){}var uu=.7,Ys=1/uu,bo="\\s*([+-]?\\d+)\\s*",cu="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",hr="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",FR=/^#([0-9a-f]{3,8})$/,WR=new RegExp(`^rgb\\(${bo},${bo},${bo}\\)$`),JR=new RegExp(`^rgb\\(${hr},${hr},${hr}\\)$`),e5=new RegExp(`^rgba\\(${bo},${bo},${bo},${cu}\\)$`),t5=new RegExp(`^rgba\\(${hr},${hr},${hr},${cu}\\)$`),n5=new RegExp(`^hsl\\(${cu},${hr},${hr}\\)$`),r5=new RegExp(`^hsla\\(${cu},${hr},${hr},${cu}\\)$`),a2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};$v(wu,su,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:i2,formatHex:i2,formatHex8:a5,formatHsl:i5,formatRgb:o2,toString:o2});function i2(){return this.rgb().formatHex()}function a5(){return this.rgb().formatHex8()}function i5(){return uT(this).formatHsl()}function o2(){return this.rgb().formatRgb()}function su(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=FR.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?l2(t):n===3?new un(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?is(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?is(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=WR.exec(e))?new un(t[1],t[2],t[3],1):(t=JR.exec(e))?new un(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=e5.exec(e))?is(t[1],t[2],t[3],t[4]):(t=t5.exec(e))?is(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=n5.exec(e))?s2(t[1],t[2]/100,t[3]/100,1):(t=r5.exec(e))?s2(t[1],t[2]/100,t[3]/100,t[4]):a2.hasOwnProperty(e)?l2(a2[e]):e==="transparent"?new un(NaN,NaN,NaN,0):null}function l2(e){return new un(e>>16&255,e>>8&255,e&255,1)}function is(e,t,n,a){return a<=0&&(e=t=n=NaN),new un(e,t,n,a)}function o5(e){return e instanceof wu||(e=su(e)),e?(e=e.rgb(),new un(e.r,e.g,e.b,e.opacity)):new un}function kg(e,t,n,a){return arguments.length===1?o5(e):new un(e,t,n,a??1)}function un(e,t,n,a){this.r=+e,this.g=+t,this.b=+n,this.opacity=+a}$v(un,kg,lT(wu,{brighter(e){return e=e==null?Ys:Math.pow(Ys,e),new un(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?uu:Math.pow(uu,e),new un(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new un(di(this.r),di(this.g),di(this.b),Gs(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:u2,formatHex:u2,formatHex8:l5,formatRgb:c2,toString:c2}));function u2(){return`#${li(this.r)}${li(this.g)}${li(this.b)}`}function l5(){return`#${li(this.r)}${li(this.g)}${li(this.b)}${li((isNaN(this.opacity)?1:this.opacity)*255)}`}function c2(){const e=Gs(this.opacity);return`${e===1?"rgb(":"rgba("}${di(this.r)}, ${di(this.g)}, ${di(this.b)}${e===1?")":`, ${e})`}`}function Gs(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function di(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function li(e){return e=di(e),(e<16?"0":"")+e.toString(16)}function s2(e,t,n,a){return a<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new er(e,t,n,a)}function uT(e){if(e instanceof er)return new er(e.h,e.s,e.l,e.opacity);if(e instanceof wu||(e=su(e)),!e)return new er;if(e instanceof er)return e;e=e.rgb();var t=e.r/255,n=e.g/255,a=e.b/255,o=Math.min(t,n,a),u=Math.max(t,n,a),s=NaN,f=u-o,d=(u+o)/2;return f?(t===u?s=(n-a)/f+(n<a)*6:n===u?s=(a-t)/f+2:s=(t-n)/f+4,f/=d<.5?u+o:2-u-o,s*=60):f=d>0&&d<1?0:s,new er(s,f,d,e.opacity)}function u5(e,t,n,a){return arguments.length===1?uT(e):new er(e,t,n,a??1)}function er(e,t,n,a){this.h=+e,this.s=+t,this.l=+n,this.opacity=+a}$v(er,u5,lT(wu,{brighter(e){return e=e==null?Ys:Math.pow(Ys,e),new er(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?uu:Math.pow(uu,e),new er(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,a=n+(n<.5?n:1-n)*t,o=2*n-a;return new un(Dm(e>=240?e-240:e+120,o,a),Dm(e,o,a),Dm(e<120?e+240:e-120,o,a),this.opacity)},clamp(){return new er(f2(this.h),os(this.s),os(this.l),Gs(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const e=Gs(this.opacity);return`${e===1?"hsl(":"hsla("}${f2(this.h)}, ${os(this.s)*100}%, ${os(this.l)*100}%${e===1?")":`, ${e})`}`}}));function f2(e){return e=(e||0)%360,e<0?e+360:e}function os(e){return Math.max(0,Math.min(1,e||0))}function Dm(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}const Uv=e=>()=>e;function c5(e,t){return function(n){return e+n*t}}function s5(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(a){return Math.pow(e+a*t,n)}}function f5(e){return(e=+e)==1?cT:function(t,n){return n-t?s5(t,n,e):Uv(isNaN(t)?n:t)}}function cT(e,t){var n=t-e;return n?c5(e,n):Uv(isNaN(e)?t:e)}const d2=(function e(t){var n=f5(t);function a(o,u){var s=n((o=kg(o)).r,(u=kg(u)).r),f=n(o.g,u.g),d=n(o.b,u.b),h=cT(o.opacity,u.opacity);return function(p){return o.r=s(p),o.g=f(p),o.b=d(p),o.opacity=h(p),o+""}}return a.gamma=e,a})(1);function d5(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,a=t.slice(),o;return function(u){for(o=0;o<n;++o)a[o]=e[o]*(1-u)+t[o]*u;return a}}function h5(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function p5(e,t){var n=t?t.length:0,a=e?Math.min(n,e.length):0,o=new Array(a),u=new Array(n),s;for(s=0;s<a;++s)o[s]=Po(e[s],t[s]);for(;s<n;++s)u[s]=t[s];return function(f){for(s=0;s<a;++s)u[s]=o[s](f);return u}}function m5(e,t){var n=new Date;return e=+e,t=+t,function(a){return n.setTime(e*(1-a)+t*a),n}}function Ks(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function g5(e,t){var n={},a={},o;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(o in t)o in e?n[o]=Po(e[o],t[o]):a[o]=t[o];return function(u){for(o in n)a[o]=n[o](u);return a}}var _g=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,zm=new RegExp(_g.source,"g");function v5(e){return function(){return e}}function y5(e){return function(t){return e(t)+""}}function b5(e,t){var n=_g.lastIndex=zm.lastIndex=0,a,o,u,s=-1,f=[],d=[];for(e=e+"",t=t+"";(a=_g.exec(e))&&(o=zm.exec(t));)(u=o.index)>n&&(u=t.slice(n,u),f[s]?f[s]+=u:f[++s]=u),(a=a[0])===(o=o[0])?f[s]?f[s]+=o:f[++s]=o:(f[++s]=null,d.push({i:s,x:Ks(a,o)})),n=zm.lastIndex;return n<t.length&&(u=t.slice(n),f[s]?f[s]+=u:f[++s]=u),f.length<2?d[0]?y5(d[0].x):v5(t):(t=d.length,function(h){for(var p=0,g;p<t;++p)f[(g=d[p]).i]=g.x(h);return f.join("")})}function Po(e,t){var n=typeof t,a;return t==null||n==="boolean"?Uv(t):(n==="number"?Ks:n==="string"?(a=su(t))?(t=a,d2):b5:t instanceof su?d2:t instanceof Date?m5:h5(t)?d5:Array.isArray(t)?p5:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?g5:Ks)(e,t)}function Bv(e,t){return e=+e,t=+t,function(n){return Math.round(e*(1-n)+t*n)}}function x5(e,t){t===void 0&&(t=e,e=Po);for(var n=0,a=t.length-1,o=t[0],u=new Array(a<0?0:a);n<a;)u[n]=e(o,o=t[++n]);return function(s){var f=Math.max(0,Math.min(a-1,Math.floor(s*=a)));return u[f](s-f)}}function w5(e){return function(){return e}}function Xs(e){return+e}var h2=[0,1];function Ft(e){return e}function Dg(e,t){return(t-=e=+e)?function(n){return(n-e)/t}:w5(isNaN(t)?NaN:.5)}function S5(e,t){var n;return e>t&&(n=e,e=t,t=n),function(a){return Math.max(e,Math.min(t,a))}}function E5(e,t,n){var a=e[0],o=e[1],u=t[0],s=t[1];return o<a?(a=Dg(o,a),u=n(s,u)):(a=Dg(a,o),u=n(u,s)),function(f){return u(a(f))}}function A5(e,t,n){var a=Math.min(e.length,t.length)-1,o=new Array(a),u=new Array(a),s=-1;for(e[a]<e[0]&&(e=e.slice().reverse(),t=t.slice().reverse());++s<a;)o[s]=Dg(e[s],e[s+1]),u[s]=n(t[s],t[s+1]);return function(f){var d=xu(e,f,1,a)-1;return u[d](o[d](f))}}function Su(e,t){return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())}function Df(){var e=h2,t=h2,n=Po,a,o,u,s=Ft,f,d,h;function p(){var y=Math.min(e.length,t.length);return s!==Ft&&(s=S5(e[0],e[y-1])),f=y>2?A5:E5,d=h=null,g}function g(y){return y==null||isNaN(y=+y)?u:(d||(d=f(e.map(a),t,n)))(a(s(y)))}return g.invert=function(y){return s(o((h||(h=f(t,e.map(a),Ks)))(y)))},g.domain=function(y){return arguments.length?(e=Array.from(y,Xs),p()):e.slice()},g.range=function(y){return arguments.length?(t=Array.from(y),p()):t.slice()},g.rangeRound=function(y){return t=Array.from(y),n=Bv,p()},g.clamp=function(y){return arguments.length?(s=y?!0:Ft,p()):s!==Ft},g.interpolate=function(y){return arguments.length?(n=y,p()):n},g.unknown=function(y){return arguments.length?(u=y,g):u},function(y,b){return a=y,o=b,p()}}function Iv(){return Df()(Ft,Ft)}function O5(e){return Math.abs(e=Math.round(e))>=1e21?e.toLocaleString("en").replace(/,/g,""):e.toString(10)}function Vs(e,t){if((n=(e=t?e.toExponential(t-1):e.toExponential()).indexOf("e"))<0)return null;var n,a=e.slice(0,n);return[a.length>1?a[0]+a.slice(2):a,+e.slice(n+1)]}function Oo(e){return e=Vs(Math.abs(e)),e?e[1]:NaN}function T5(e,t){return function(n,a){for(var o=n.length,u=[],s=0,f=e[0],d=0;o>0&&f>0&&(d+f+1>a&&(f=Math.max(1,a-d)),u.push(n.substring(o-=f,o+f)),!((d+=f+1)>a));)f=e[s=(s+1)%e.length];return u.reverse().join(t)}}function j5(e){return function(t){return t.replace(/[0-9]/g,function(n){return e[+n]})}}var C5=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function fu(e){if(!(t=C5.exec(e)))throw new Error("invalid format: "+e);var t;return new qv({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}fu.prototype=qv.prototype;function qv(e){this.fill=e.fill===void 0?" ":e.fill+"",this.align=e.align===void 0?">":e.align+"",this.sign=e.sign===void 0?"-":e.sign+"",this.symbol=e.symbol===void 0?"":e.symbol+"",this.zero=!!e.zero,this.width=e.width===void 0?void 0:+e.width,this.comma=!!e.comma,this.precision=e.precision===void 0?void 0:+e.precision,this.trim=!!e.trim,this.type=e.type===void 0?"":e.type+""}qv.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function M5(e){e:for(var t=e.length,n=1,a=-1,o;n<t;++n)switch(e[n]){case".":a=o=n;break;case"0":a===0&&(a=n),o=n;break;default:if(!+e[n])break e;a>0&&(a=0);break}return a>0?e.slice(0,a)+e.slice(o+1):e}var sT;function k5(e,t){var n=Vs(e,t);if(!n)return e+"";var a=n[0],o=n[1],u=o-(sT=Math.max(-8,Math.min(8,Math.floor(o/3)))*3)+1,s=a.length;return u===s?a:u>s?a+new Array(u-s+1).join("0"):u>0?a.slice(0,u)+"."+a.slice(u):"0."+new Array(1-u).join("0")+Vs(e,Math.max(0,t+u-1))[0]}function p2(e,t){var n=Vs(e,t);if(!n)return e+"";var a=n[0],o=n[1];return o<0?"0."+new Array(-o).join("0")+a:a.length>o+1?a.slice(0,o+1)+"."+a.slice(o+1):a+new Array(o-a.length+2).join("0")}const m2={"%":(e,t)=>(e*100).toFixed(t),b:e=>Math.round(e).toString(2),c:e=>e+"",d:O5,e:(e,t)=>e.toExponential(t),f:(e,t)=>e.toFixed(t),g:(e,t)=>e.toPrecision(t),o:e=>Math.round(e).toString(8),p:(e,t)=>p2(e*100,t),r:p2,s:k5,X:e=>Math.round(e).toString(16).toUpperCase(),x:e=>Math.round(e).toString(16)};function g2(e){return e}var v2=Array.prototype.map,y2=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function _5(e){var t=e.grouping===void 0||e.thousands===void 0?g2:T5(v2.call(e.grouping,Number),e.thousands+""),n=e.currency===void 0?"":e.currency[0]+"",a=e.currency===void 0?"":e.currency[1]+"",o=e.decimal===void 0?".":e.decimal+"",u=e.numerals===void 0?g2:j5(v2.call(e.numerals,String)),s=e.percent===void 0?"%":e.percent+"",f=e.minus===void 0?"−":e.minus+"",d=e.nan===void 0?"NaN":e.nan+"";function h(g){g=fu(g);var y=g.fill,b=g.align,E=g.sign,S=g.symbol,w=g.zero,j=g.width,M=g.comma,k=g.precision,P=g.trim,D=g.type;D==="n"?(M=!0,D="g"):m2[D]||(k===void 0&&(k=12),P=!0,D="g"),(w||y==="0"&&b==="=")&&(w=!0,y="0",b="=");var L=S==="$"?n:S==="#"&&/[boxX]/.test(D)?"0"+D.toLowerCase():"",Y=S==="$"?a:/[%p]/.test(D)?s:"",Q=m2[D],W=/[defgprs%]/.test(D);k=k===void 0?6:/[gprs]/.test(D)?Math.max(1,Math.min(21,k)):Math.max(0,Math.min(20,k));function le(te){var ae=L,ue=Y,ge,ye,$;if(D==="c")ue=Q(te)+ue,te="";else{te=+te;var X=te<0||1/te<0;if(te=isNaN(te)?d:Q(Math.abs(te),k),P&&(te=M5(te)),X&&+te==0&&E!=="+"&&(X=!1),ae=(X?E==="("?E:f:E==="-"||E==="("?"":E)+ae,ue=(D==="s"?y2[8+sT/3]:"")+ue+(X&&E==="("?")":""),W){for(ge=-1,ye=te.length;++ge<ye;)if($=te.charCodeAt(ge),48>$||$>57){ue=($===46?o+te.slice(ge+1):te.slice(ge))+ue,te=te.slice(0,ge);break}}}M&&!w&&(te=t(te,1/0));var oe=ae.length+te.length+ue.length,fe=oe<j?new Array(j-oe+1).join(y):"";switch(M&&w&&(te=t(fe+te,fe.length?j-ue.length:1/0),fe=""),b){case"<":te=ae+te+ue+fe;break;case"=":te=ae+fe+te+ue;break;case"^":te=fe.slice(0,oe=fe.length>>1)+ae+te+ue+fe.slice(oe);break;default:te=fe+ae+te+ue;break}return u(te)}return le.toString=function(){return g+""},le}function p(g,y){var b=h((g=fu(g),g.type="f",g)),E=Math.max(-8,Math.min(8,Math.floor(Oo(y)/3)))*3,S=Math.pow(10,-E),w=y2[8+E/3];return function(j){return b(S*j)+w}}return{format:h,formatPrefix:p}}var ls,Hv,fT;D5({thousands:",",grouping:[3],currency:["$",""]});function D5(e){return ls=_5(e),Hv=ls.format,fT=ls.formatPrefix,ls}function z5(e){return Math.max(0,-Oo(Math.abs(e)))}function P5(e,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(Oo(t)/3)))*3-Oo(Math.abs(e)))}function N5(e,t){return e=Math.abs(e),t=Math.abs(t)-e,Math.max(0,Oo(t)-Oo(e))+1}function dT(e,t,n,a){var o=Cg(e,t,n),u;switch(a=fu(a??",f"),a.type){case"s":{var s=Math.max(Math.abs(e),Math.abs(t));return a.precision==null&&!isNaN(u=P5(o,s))&&(a.precision=u),fT(a,s)}case"":case"e":case"g":case"p":case"r":{a.precision==null&&!isNaN(u=N5(o,Math.max(Math.abs(e),Math.abs(t))))&&(a.precision=u-(a.type==="e"));break}case"f":case"%":{a.precision==null&&!isNaN(u=z5(o))&&(a.precision=u-(a.type==="%")*2);break}}return Hv(a)}function La(e){var t=e.domain;return e.ticks=function(n){var a=t();return Tg(a[0],a[a.length-1],n??10)},e.tickFormat=function(n,a){var o=t();return dT(o[0],o[o.length-1],n??10,a)},e.nice=function(n){n==null&&(n=10);var a=t(),o=0,u=a.length-1,s=a[o],f=a[u],d,h,p=10;for(f<s&&(h=s,s=f,f=h,h=o,o=u,u=h);p-- >0;){if(h=jg(s,f,n),h===d)return a[o]=s,a[u]=f,t(a);if(h>0)s=Math.floor(s/h)*h,f=Math.ceil(f/h)*h;else if(h<0)s=Math.ceil(s*h)/h,f=Math.floor(f*h)/h;else break;d=h}return e},e}function hT(){var e=Iv();return e.copy=function(){return Su(e,hT())},Yn.apply(e,arguments),La(e)}function pT(e){var t;function n(a){return a==null||isNaN(a=+a)?t:a}return n.invert=n,n.domain=n.range=function(a){return arguments.length?(e=Array.from(a,Xs),n):e.slice()},n.unknown=function(a){return arguments.length?(t=a,n):t},n.copy=function(){return pT(e).unknown(t)},e=arguments.length?Array.from(e,Xs):[0,1],La(n)}function mT(e,t){e=e.slice();var n=0,a=e.length-1,o=e[n],u=e[a],s;return u<o&&(s=n,n=a,a=s,s=o,o=u,u=s),e[n]=t.floor(o),e[a]=t.ceil(u),e}function b2(e){return Math.log(e)}function x2(e){return Math.exp(e)}function R5(e){return-Math.log(-e)}function L5(e){return-Math.exp(-e)}function $5(e){return isFinite(e)?+("1e"+e):e<0?0:e}function U5(e){return e===10?$5:e===Math.E?Math.exp:t=>Math.pow(e,t)}function B5(e){return e===Math.E?Math.log:e===10&&Math.log10||e===2&&Math.log2||(e=Math.log(e),t=>Math.log(t)/e)}function w2(e){return(t,n)=>-e(-t,n)}function Yv(e){const t=e(b2,x2),n=t.domain;let a=10,o,u;function s(){return o=B5(a),u=U5(a),n()[0]<0?(o=w2(o),u=w2(u),e(R5,L5)):e(b2,x2),t}return t.base=function(f){return arguments.length?(a=+f,s()):a},t.domain=function(f){return arguments.length?(n(f),s()):n()},t.ticks=f=>{const d=n();let h=d[0],p=d[d.length-1];const g=p<h;g&&([h,p]=[p,h]);let y=o(h),b=o(p),E,S;const w=f==null?10:+f;let j=[];if(!(a%1)&&b-y<w){if(y=Math.floor(y),b=Math.ceil(b),h>0){for(;y<=b;++y)for(E=1;E<a;++E)if(S=y<0?E/u(-y):E*u(y),!(S<h)){if(S>p)break;j.push(S)}}else for(;y<=b;++y)for(E=a-1;E>=1;--E)if(S=y>0?E/u(-y):E*u(y),!(S<h)){if(S>p)break;j.push(S)}j.length*2<w&&(j=Tg(h,p,w))}else j=Tg(y,b,Math.min(b-y,w)).map(u);return g?j.reverse():j},t.tickFormat=(f,d)=>{if(f==null&&(f=10),d==null&&(d=a===10?"s":","),typeof d!="function"&&(!(a%1)&&(d=fu(d)).precision==null&&(d.trim=!0),d=Hv(d)),f===1/0)return d;const h=Math.max(1,a*f/t.ticks().length);return p=>{let g=p/u(Math.round(o(p)));return g*a<a-.5&&(g*=a),g<=h?d(p):""}},t.nice=()=>n(mT(n(),{floor:f=>u(Math.floor(o(f))),ceil:f=>u(Math.ceil(o(f)))})),t}function gT(){const e=Yv(Df()).domain([1,10]);return e.copy=()=>Su(e,gT()).base(e.base()),Yn.apply(e,arguments),e}function S2(e){return function(t){return Math.sign(t)*Math.log1p(Math.abs(t/e))}}function E2(e){return function(t){return Math.sign(t)*Math.expm1(Math.abs(t))*e}}function Gv(e){var t=1,n=e(S2(t),E2(t));return n.constant=function(a){return arguments.length?e(S2(t=+a),E2(t)):t},La(n)}function vT(){var e=Gv(Df());return e.copy=function(){return Su(e,vT()).constant(e.constant())},Yn.apply(e,arguments)}function A2(e){return function(t){return t<0?-Math.pow(-t,e):Math.pow(t,e)}}function I5(e){return e<0?-Math.sqrt(-e):Math.sqrt(e)}function q5(e){return e<0?-e*e:e*e}function Kv(e){var t=e(Ft,Ft),n=1;function a(){return n===1?e(Ft,Ft):n===.5?e(I5,q5):e(A2(n),A2(1/n))}return t.exponent=function(o){return arguments.length?(n=+o,a()):n},La(t)}function Xv(){var e=Kv(Df());return e.copy=function(){return Su(e,Xv()).exponent(e.exponent())},Yn.apply(e,arguments),e}function H5(){return Xv.apply(null,arguments).exponent(.5)}function O2(e){return Math.sign(e)*e*e}function Y5(e){return Math.sign(e)*Math.sqrt(Math.abs(e))}function yT(){var e=Iv(),t=[0,1],n=!1,a;function o(u){var s=Y5(e(u));return isNaN(s)?a:n?Math.round(s):s}return o.invert=function(u){return e.invert(O2(u))},o.domain=function(u){return arguments.length?(e.domain(u),o):e.domain()},o.range=function(u){return arguments.length?(e.range((t=Array.from(u,Xs)).map(O2)),o):t.slice()},o.rangeRound=function(u){return o.range(u).round(!0)},o.round=function(u){return arguments.length?(n=!!u,o):n},o.clamp=function(u){return arguments.length?(e.clamp(u),o):e.clamp()},o.unknown=function(u){return arguments.length?(a=u,o):a},o.copy=function(){return yT(e.domain(),t).round(n).clamp(e.clamp()).unknown(a)},Yn.apply(o,arguments),La(o)}function bT(){var e=[],t=[],n=[],a;function o(){var s=0,f=Math.max(1,t.length);for(n=new Array(f-1);++s<f;)n[s-1]=VR(e,s/f);return u}function u(s){return s==null||isNaN(s=+s)?a:t[xu(n,s)]}return u.invertExtent=function(s){var f=t.indexOf(s);return f<0?[NaN,NaN]:[f>0?n[f-1]:e[0],f<n.length?n[f]:e[e.length-1]]},u.domain=function(s){if(!arguments.length)return e.slice();e=[];for(let f of s)f!=null&&!isNaN(f=+f)&&e.push(f);return e.sort(Da),o()},u.range=function(s){return arguments.length?(t=Array.from(s),o()):t.slice()},u.unknown=function(s){return arguments.length?(a=s,u):a},u.quantiles=function(){return n.slice()},u.copy=function(){return bT().domain(e).range(t).unknown(a)},Yn.apply(u,arguments)}function xT(){var e=0,t=1,n=1,a=[.5],o=[0,1],u;function s(d){return d!=null&&d<=d?o[xu(a,d,0,n)]:u}function f(){var d=-1;for(a=new Array(n);++d<n;)a[d]=((d+1)*t-(d-n)*e)/(n+1);return s}return s.domain=function(d){return arguments.length?([e,t]=d,e=+e,t=+t,f()):[e,t]},s.range=function(d){return arguments.length?(n=(o=Array.from(d)).length-1,f()):o.slice()},s.invertExtent=function(d){var h=o.indexOf(d);return h<0?[NaN,NaN]:h<1?[e,a[0]]:h>=n?[a[n-1],t]:[a[h-1],a[h]]},s.unknown=function(d){return arguments.length&&(u=d),s},s.thresholds=function(){return a.slice()},s.copy=function(){return xT().domain([e,t]).range(o).unknown(u)},Yn.apply(La(s),arguments)}function wT(){var e=[.5],t=[0,1],n,a=1;function o(u){return u!=null&&u<=u?t[xu(e,u,0,a)]:n}return o.domain=function(u){return arguments.length?(e=Array.from(u),a=Math.min(e.length,t.length-1),o):e.slice()},o.range=function(u){return arguments.length?(t=Array.from(u),a=Math.min(e.length,t.length-1),o):t.slice()},o.invertExtent=function(u){var s=t.indexOf(u);return[e[s-1],e[s]]},o.unknown=function(u){return arguments.length?(n=u,o):n},o.copy=function(){return wT().domain(e).range(t).unknown(n)},Yn.apply(o,arguments)}const Pm=new Date,Nm=new Date;function St(e,t,n,a){function o(u){return e(u=arguments.length===0?new Date:new Date(+u)),u}return o.floor=u=>(e(u=new Date(+u)),u),o.ceil=u=>(e(u=new Date(u-1)),t(u,1),e(u),u),o.round=u=>{const s=o(u),f=o.ceil(u);return u-s<f-u?s:f},o.offset=(u,s)=>(t(u=new Date(+u),s==null?1:Math.floor(s)),u),o.range=(u,s,f)=>{const d=[];if(u=o.ceil(u),f=f==null?1:Math.floor(f),!(u<s)||!(f>0))return d;let h;do d.push(h=new Date(+u)),t(u,f),e(u);while(h<u&&u<s);return d},o.filter=u=>St(s=>{if(s>=s)for(;e(s),!u(s);)s.setTime(s-1)},(s,f)=>{if(s>=s)if(f<0)for(;++f<=0;)for(;t(s,-1),!u(s););else for(;--f>=0;)for(;t(s,1),!u(s););}),n&&(o.count=(u,s)=>(Pm.setTime(+u),Nm.setTime(+s),e(Pm),e(Nm),Math.floor(n(Pm,Nm))),o.every=u=>(u=Math.floor(u),!isFinite(u)||!(u>0)?null:u>1?o.filter(a?s=>a(s)%u===0:s=>o.count(0,s)%u===0):o)),o}const Zs=St(()=>{},(e,t)=>{e.setTime(+e+t)},(e,t)=>t-e);Zs.every=e=>(e=Math.floor(e),!isFinite(e)||!(e>0)?null:e>1?St(t=>{t.setTime(Math.floor(t/e)*e)},(t,n)=>{t.setTime(+t+n*e)},(t,n)=>(n-t)/e):Zs);Zs.range;const Ur=1e3,Un=Ur*60,Br=Un*60,Vr=Br*24,Vv=Vr*7,T2=Vr*30,Rm=Vr*365,ui=St(e=>{e.setTime(e-e.getMilliseconds())},(e,t)=>{e.setTime(+e+t*Ur)},(e,t)=>(t-e)/Ur,e=>e.getUTCSeconds());ui.range;const Zv=St(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*Ur)},(e,t)=>{e.setTime(+e+t*Un)},(e,t)=>(t-e)/Un,e=>e.getMinutes());Zv.range;const Qv=St(e=>{e.setUTCSeconds(0,0)},(e,t)=>{e.setTime(+e+t*Un)},(e,t)=>(t-e)/Un,e=>e.getUTCMinutes());Qv.range;const Fv=St(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*Ur-e.getMinutes()*Un)},(e,t)=>{e.setTime(+e+t*Br)},(e,t)=>(t-e)/Br,e=>e.getHours());Fv.range;const Wv=St(e=>{e.setUTCMinutes(0,0,0)},(e,t)=>{e.setTime(+e+t*Br)},(e,t)=>(t-e)/Br,e=>e.getUTCHours());Wv.range;const Eu=St(e=>e.setHours(0,0,0,0),(e,t)=>e.setDate(e.getDate()+t),(e,t)=>(t-e-(t.getTimezoneOffset()-e.getTimezoneOffset())*Un)/Vr,e=>e.getDate()-1);Eu.range;const zf=St(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/Vr,e=>e.getUTCDate()-1);zf.range;const ST=St(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/Vr,e=>Math.floor(e/Vr));ST.range;function Si(e){return St(t=>{t.setDate(t.getDate()-(t.getDay()+7-e)%7),t.setHours(0,0,0,0)},(t,n)=>{t.setDate(t.getDate()+n*7)},(t,n)=>(n-t-(n.getTimezoneOffset()-t.getTimezoneOffset())*Un)/Vv)}const Pf=Si(0),Qs=Si(1),G5=Si(2),K5=Si(3),To=Si(4),X5=Si(5),V5=Si(6);Pf.range;Qs.range;G5.range;K5.range;To.range;X5.range;V5.range;function Ei(e){return St(t=>{t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+7-e)%7),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCDate(t.getUTCDate()+n*7)},(t,n)=>(n-t)/Vv)}const Nf=Ei(0),Fs=Ei(1),Z5=Ei(2),Q5=Ei(3),jo=Ei(4),F5=Ei(5),W5=Ei(6);Nf.range;Fs.range;Z5.range;Q5.range;jo.range;F5.range;W5.range;const Jv=St(e=>{e.setDate(1),e.setHours(0,0,0,0)},(e,t)=>{e.setMonth(e.getMonth()+t)},(e,t)=>t.getMonth()-e.getMonth()+(t.getFullYear()-e.getFullYear())*12,e=>e.getMonth());Jv.range;const e0=St(e=>{e.setUTCDate(1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCMonth(e.getUTCMonth()+t)},(e,t)=>t.getUTCMonth()-e.getUTCMonth()+(t.getUTCFullYear()-e.getUTCFullYear())*12,e=>e.getUTCMonth());e0.range;const Zr=St(e=>{e.setMonth(0,1),e.setHours(0,0,0,0)},(e,t)=>{e.setFullYear(e.getFullYear()+t)},(e,t)=>t.getFullYear()-e.getFullYear(),e=>e.getFullYear());Zr.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:St(t=>{t.setFullYear(Math.floor(t.getFullYear()/e)*e),t.setMonth(0,1),t.setHours(0,0,0,0)},(t,n)=>{t.setFullYear(t.getFullYear()+n*e)});Zr.range;const Qr=St(e=>{e.setUTCMonth(0,1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCFullYear(e.getUTCFullYear()+t)},(e,t)=>t.getUTCFullYear()-e.getUTCFullYear(),e=>e.getUTCFullYear());Qr.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:St(t=>{t.setUTCFullYear(Math.floor(t.getUTCFullYear()/e)*e),t.setUTCMonth(0,1),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCFullYear(t.getUTCFullYear()+n*e)});Qr.range;function ET(e,t,n,a,o,u){const s=[[ui,1,Ur],[ui,5,5*Ur],[ui,15,15*Ur],[ui,30,30*Ur],[u,1,Un],[u,5,5*Un],[u,15,15*Un],[u,30,30*Un],[o,1,Br],[o,3,3*Br],[o,6,6*Br],[o,12,12*Br],[a,1,Vr],[a,2,2*Vr],[n,1,Vv],[t,1,T2],[t,3,3*T2],[e,1,Rm]];function f(h,p,g){const y=p<h;y&&([h,p]=[p,h]);const b=g&&typeof g.range=="function"?g:d(h,p,g),E=b?b.range(h,+p+1):[];return y?E.reverse():E}function d(h,p,g){const y=Math.abs(p-h)/g,b=Nv(([,,w])=>w).right(s,y);if(b===s.length)return e.every(Cg(h/Rm,p/Rm,g));if(b===0)return Zs.every(Math.max(Cg(h,p,g),1));const[E,S]=s[y/s[b-1][2]<s[b][2]/y?b-1:b];return E.every(S)}return[f,d]}const[J5,e7]=ET(Qr,e0,Nf,ST,Wv,Qv),[t7,n7]=ET(Zr,Jv,Pf,Eu,Fv,Zv);function Lm(e){if(0<=e.y&&e.y<100){var t=new Date(-1,e.m,e.d,e.H,e.M,e.S,e.L);return t.setFullYear(e.y),t}return new Date(e.y,e.m,e.d,e.H,e.M,e.S,e.L)}function $m(e){if(0<=e.y&&e.y<100){var t=new Date(Date.UTC(-1,e.m,e.d,e.H,e.M,e.S,e.L));return t.setUTCFullYear(e.y),t}return new Date(Date.UTC(e.y,e.m,e.d,e.H,e.M,e.S,e.L))}function Vl(e,t,n){return{y:e,m:t,d:n,H:0,M:0,S:0,L:0}}function r7(e){var t=e.dateTime,n=e.date,a=e.time,o=e.periods,u=e.days,s=e.shortDays,f=e.months,d=e.shortMonths,h=Zl(o),p=Ql(o),g=Zl(u),y=Ql(u),b=Zl(s),E=Ql(s),S=Zl(f),w=Ql(f),j=Zl(d),M=Ql(d),k={a:X,A:oe,b:fe,B:Se,c:null,d:D2,e:D2,f:T7,g:R7,G:$7,H:E7,I:A7,j:O7,L:AT,m:j7,M:C7,p:Re,q:Oe,Q:N2,s:R2,S:M7,u:k7,U:_7,V:D7,w:z7,W:P7,x:null,X:null,y:N7,Y:L7,Z:U7,"%":P2},P={a:je,A:qe,b:Be,B:Ht,c:null,d:z2,e:z2,f:H7,g:J7,G:tL,H:B7,I:I7,j:q7,L:TT,m:Y7,M:G7,p:zt,q:sn,Q:N2,s:R2,S:K7,u:X7,U:V7,V:Z7,w:Q7,W:F7,x:null,X:null,y:W7,Y:eL,Z:nL,"%":P2},D={a:le,A:te,b:ae,B:ue,c:ge,d:k2,e:k2,f:b7,g:M2,G:C2,H:_2,I:_2,j:m7,L:y7,m:p7,M:g7,p:W,q:h7,Q:w7,s:S7,S:v7,u:u7,U:c7,V:s7,w:l7,W:f7,x:ye,X:$,y:M2,Y:C2,Z:d7,"%":x7};k.x=L(n,k),k.X=L(a,k),k.c=L(t,k),P.x=L(n,P),P.X=L(a,P),P.c=L(t,P);function L(J,Te){return function(q){var N=[],K=-1,ne=0,V=J.length,ie,re,me;for(q instanceof Date||(q=new Date(+q));++K<V;)J.charCodeAt(K)===37&&(N.push(J.slice(ne,K)),(re=j2[ie=J.charAt(++K)])!=null?ie=J.charAt(++K):re=ie==="e"?" ":"0",(me=Te[ie])&&(ie=me(q,re)),N.push(ie),ne=K+1);return N.push(J.slice(ne,K)),N.join("")}}function Y(J,Te){return function(q){var N=Vl(1900,void 0,1),K=Q(N,J,q+="",0),ne,V;if(K!=q.length)return null;if("Q"in N)return new Date(N.Q);if("s"in N)return new Date(N.s*1e3+("L"in N?N.L:0));if(Te&&!("Z"in N)&&(N.Z=0),"p"in N&&(N.H=N.H%12+N.p*12),N.m===void 0&&(N.m="q"in N?N.q:0),"V"in N){if(N.V<1||N.V>53)return null;"w"in N||(N.w=1),"Z"in N?(ne=$m(Vl(N.y,0,1)),V=ne.getUTCDay(),ne=V>4||V===0?Fs.ceil(ne):Fs(ne),ne=zf.offset(ne,(N.V-1)*7),N.y=ne.getUTCFullYear(),N.m=ne.getUTCMonth(),N.d=ne.getUTCDate()+(N.w+6)%7):(ne=Lm(Vl(N.y,0,1)),V=ne.getDay(),ne=V>4||V===0?Qs.ceil(ne):Qs(ne),ne=Eu.offset(ne,(N.V-1)*7),N.y=ne.getFullYear(),N.m=ne.getMonth(),N.d=ne.getDate()+(N.w+6)%7)}else("W"in N||"U"in N)&&("w"in N||(N.w="u"in N?N.u%7:"W"in N?1:0),V="Z"in N?$m(Vl(N.y,0,1)).getUTCDay():Lm(Vl(N.y,0,1)).getDay(),N.m=0,N.d="W"in N?(N.w+6)%7+N.W*7-(V+5)%7:N.w+N.U*7-(V+6)%7);return"Z"in N?(N.H+=N.Z/100|0,N.M+=N.Z%100,$m(N)):Lm(N)}}function Q(J,Te,q,N){for(var K=0,ne=Te.length,V=q.length,ie,re;K<ne;){if(N>=V)return-1;if(ie=Te.charCodeAt(K++),ie===37){if(ie=Te.charAt(K++),re=D[ie in j2?Te.charAt(K++):ie],!re||(N=re(J,q,N))<0)return-1}else if(ie!=q.charCodeAt(N++))return-1}return N}function W(J,Te,q){var N=h.exec(Te.slice(q));return N?(J.p=p.get(N[0].toLowerCase()),q+N[0].length):-1}function le(J,Te,q){var N=b.exec(Te.slice(q));return N?(J.w=E.get(N[0].toLowerCase()),q+N[0].length):-1}function te(J,Te,q){var N=g.exec(Te.slice(q));return N?(J.w=y.get(N[0].toLowerCase()),q+N[0].length):-1}function ae(J,Te,q){var N=j.exec(Te.slice(q));return N?(J.m=M.get(N[0].toLowerCase()),q+N[0].length):-1}function ue(J,Te,q){var N=S.exec(Te.slice(q));return N?(J.m=w.get(N[0].toLowerCase()),q+N[0].length):-1}function ge(J,Te,q){return Q(J,t,Te,q)}function ye(J,Te,q){return Q(J,n,Te,q)}function $(J,Te,q){return Q(J,a,Te,q)}function X(J){return s[J.getDay()]}function oe(J){return u[J.getDay()]}function fe(J){return d[J.getMonth()]}function Se(J){return f[J.getMonth()]}function Re(J){return o[+(J.getHours()>=12)]}function Oe(J){return 1+~~(J.getMonth()/3)}function je(J){return s[J.getUTCDay()]}function qe(J){return u[J.getUTCDay()]}function Be(J){return d[J.getUTCMonth()]}function Ht(J){return f[J.getUTCMonth()]}function zt(J){return o[+(J.getUTCHours()>=12)]}function sn(J){return 1+~~(J.getUTCMonth()/3)}return{format:function(J){var Te=L(J+="",k);return Te.toString=function(){return J},Te},parse:function(J){var Te=Y(J+="",!1);return Te.toString=function(){return J},Te},utcFormat:function(J){var Te=L(J+="",P);return Te.toString=function(){return J},Te},utcParse:function(J){var Te=Y(J+="",!0);return Te.toString=function(){return J},Te}}}var j2={"-":"",_:" ",0:"0"},Dt=/^\s*\d+/,a7=/^%/,i7=/[\\^$*+?|[\]().{}]/g;function Ue(e,t,n){var a=e<0?"-":"",o=(a?-e:e)+"",u=o.length;return a+(u<n?new Array(n-u+1).join(t)+o:o)}function o7(e){return e.replace(i7,"\\$&")}function Zl(e){return new RegExp("^(?:"+e.map(o7).join("|")+")","i")}function Ql(e){return new Map(e.map((t,n)=>[t.toLowerCase(),n]))}function l7(e,t,n){var a=Dt.exec(t.slice(n,n+1));return a?(e.w=+a[0],n+a[0].length):-1}function u7(e,t,n){var a=Dt.exec(t.slice(n,n+1));return a?(e.u=+a[0],n+a[0].length):-1}function c7(e,t,n){var a=Dt.exec(t.slice(n,n+2));return a?(e.U=+a[0],n+a[0].length):-1}function s7(e,t,n){var a=Dt.exec(t.slice(n,n+2));return a?(e.V=+a[0],n+a[0].length):-1}function f7(e,t,n){var a=Dt.exec(t.slice(n,n+2));return a?(e.W=+a[0],n+a[0].length):-1}function C2(e,t,n){var a=Dt.exec(t.slice(n,n+4));return a?(e.y=+a[0],n+a[0].length):-1}function M2(e,t,n){var a=Dt.exec(t.slice(n,n+2));return a?(e.y=+a[0]+(+a[0]>68?1900:2e3),n+a[0].length):-1}function d7(e,t,n){var a=/^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n,n+6));return a?(e.Z=a[1]?0:-(a[2]+(a[3]||"00")),n+a[0].length):-1}function h7(e,t,n){var a=Dt.exec(t.slice(n,n+1));return a?(e.q=a[0]*3-3,n+a[0].length):-1}function p7(e,t,n){var a=Dt.exec(t.slice(n,n+2));return a?(e.m=a[0]-1,n+a[0].length):-1}function k2(e,t,n){var a=Dt.exec(t.slice(n,n+2));return a?(e.d=+a[0],n+a[0].length):-1}function m7(e,t,n){var a=Dt.exec(t.slice(n,n+3));return a?(e.m=0,e.d=+a[0],n+a[0].length):-1}function _2(e,t,n){var a=Dt.exec(t.slice(n,n+2));return a?(e.H=+a[0],n+a[0].length):-1}function g7(e,t,n){var a=Dt.exec(t.slice(n,n+2));return a?(e.M=+a[0],n+a[0].length):-1}function v7(e,t,n){var a=Dt.exec(t.slice(n,n+2));return a?(e.S=+a[0],n+a[0].length):-1}function y7(e,t,n){var a=Dt.exec(t.slice(n,n+3));return a?(e.L=+a[0],n+a[0].length):-1}function b7(e,t,n){var a=Dt.exec(t.slice(n,n+6));return a?(e.L=Math.floor(a[0]/1e3),n+a[0].length):-1}function x7(e,t,n){var a=a7.exec(t.slice(n,n+1));return a?n+a[0].length:-1}function w7(e,t,n){var a=Dt.exec(t.slice(n));return a?(e.Q=+a[0],n+a[0].length):-1}function S7(e,t,n){var a=Dt.exec(t.slice(n));return a?(e.s=+a[0],n+a[0].length):-1}function D2(e,t){return Ue(e.getDate(),t,2)}function E7(e,t){return Ue(e.getHours(),t,2)}function A7(e,t){return Ue(e.getHours()%12||12,t,2)}function O7(e,t){return Ue(1+Eu.count(Zr(e),e),t,3)}function AT(e,t){return Ue(e.getMilliseconds(),t,3)}function T7(e,t){return AT(e,t)+"000"}function j7(e,t){return Ue(e.getMonth()+1,t,2)}function C7(e,t){return Ue(e.getMinutes(),t,2)}function M7(e,t){return Ue(e.getSeconds(),t,2)}function k7(e){var t=e.getDay();return t===0?7:t}function _7(e,t){return Ue(Pf.count(Zr(e)-1,e),t,2)}function OT(e){var t=e.getDay();return t>=4||t===0?To(e):To.ceil(e)}function D7(e,t){return e=OT(e),Ue(To.count(Zr(e),e)+(Zr(e).getDay()===4),t,2)}function z7(e){return e.getDay()}function P7(e,t){return Ue(Qs.count(Zr(e)-1,e),t,2)}function N7(e,t){return Ue(e.getFullYear()%100,t,2)}function R7(e,t){return e=OT(e),Ue(e.getFullYear()%100,t,2)}function L7(e,t){return Ue(e.getFullYear()%1e4,t,4)}function $7(e,t){var n=e.getDay();return e=n>=4||n===0?To(e):To.ceil(e),Ue(e.getFullYear()%1e4,t,4)}function U7(e){var t=e.getTimezoneOffset();return(t>0?"-":(t*=-1,"+"))+Ue(t/60|0,"0",2)+Ue(t%60,"0",2)}function z2(e,t){return Ue(e.getUTCDate(),t,2)}function B7(e,t){return Ue(e.getUTCHours(),t,2)}function I7(e,t){return Ue(e.getUTCHours()%12||12,t,2)}function q7(e,t){return Ue(1+zf.count(Qr(e),e),t,3)}function TT(e,t){return Ue(e.getUTCMilliseconds(),t,3)}function H7(e,t){return TT(e,t)+"000"}function Y7(e,t){return Ue(e.getUTCMonth()+1,t,2)}function G7(e,t){return Ue(e.getUTCMinutes(),t,2)}function K7(e,t){return Ue(e.getUTCSeconds(),t,2)}function X7(e){var t=e.getUTCDay();return t===0?7:t}function V7(e,t){return Ue(Nf.count(Qr(e)-1,e),t,2)}function jT(e){var t=e.getUTCDay();return t>=4||t===0?jo(e):jo.ceil(e)}function Z7(e,t){return e=jT(e),Ue(jo.count(Qr(e),e)+(Qr(e).getUTCDay()===4),t,2)}function Q7(e){return e.getUTCDay()}function F7(e,t){return Ue(Fs.count(Qr(e)-1,e),t,2)}function W7(e,t){return Ue(e.getUTCFullYear()%100,t,2)}function J7(e,t){return e=jT(e),Ue(e.getUTCFullYear()%100,t,2)}function eL(e,t){return Ue(e.getUTCFullYear()%1e4,t,4)}function tL(e,t){var n=e.getUTCDay();return e=n>=4||n===0?jo(e):jo.ceil(e),Ue(e.getUTCFullYear()%1e4,t,4)}function nL(){return"+0000"}function P2(){return"%"}function N2(e){return+e}function R2(e){return Math.floor(+e/1e3)}var po,CT,MT;rL({dateTime:"%x, %X",date:"%-m/%-d/%Y",time:"%-I:%M:%S %p",periods:["AM","PM"],days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],shortDays:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],months:["January","February","March","April","May","June","July","August","September","October","November","December"],shortMonths:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]});function rL(e){return po=r7(e),CT=po.format,po.parse,MT=po.utcFormat,po.utcParse,po}function aL(e){return new Date(e)}function iL(e){return e instanceof Date?+e:+new Date(+e)}function t0(e,t,n,a,o,u,s,f,d,h){var p=Iv(),g=p.invert,y=p.domain,b=h(".%L"),E=h(":%S"),S=h("%I:%M"),w=h("%I %p"),j=h("%a %d"),M=h("%b %d"),k=h("%B"),P=h("%Y");function D(L){return(d(L)<L?b:f(L)<L?E:s(L)<L?S:u(L)<L?w:a(L)<L?o(L)<L?j:M:n(L)<L?k:P)(L)}return p.invert=function(L){return new Date(g(L))},p.domain=function(L){return arguments.length?y(Array.from(L,iL)):y().map(aL)},p.ticks=function(L){var Y=y();return e(Y[0],Y[Y.length-1],L??10)},p.tickFormat=function(L,Y){return Y==null?D:h(Y)},p.nice=function(L){var Y=y();return(!L||typeof L.range!="function")&&(L=t(Y[0],Y[Y.length-1],L??10)),L?y(mT(Y,L)):p},p.copy=function(){return Su(p,t0(e,t,n,a,o,u,s,f,d,h))},p}function oL(){return Yn.apply(t0(t7,n7,Zr,Jv,Pf,Eu,Fv,Zv,ui,CT).domain([new Date(2e3,0,1),new Date(2e3,0,2)]),arguments)}function lL(){return Yn.apply(t0(J5,e7,Qr,e0,Nf,zf,Wv,Qv,ui,MT).domain([Date.UTC(2e3,0,1),Date.UTC(2e3,0,2)]),arguments)}function Rf(){var e=0,t=1,n,a,o,u,s=Ft,f=!1,d;function h(g){return g==null||isNaN(g=+g)?d:s(o===0?.5:(g=(u(g)-n)*o,f?Math.max(0,Math.min(1,g)):g))}h.domain=function(g){return arguments.length?([e,t]=g,n=u(e=+e),a=u(t=+t),o=n===a?0:1/(a-n),h):[e,t]},h.clamp=function(g){return arguments.length?(f=!!g,h):f},h.interpolator=function(g){return arguments.length?(s=g,h):s};function p(g){return function(y){var b,E;return arguments.length?([b,E]=y,s=g(b,E),h):[s(0),s(1)]}}return h.range=p(Po),h.rangeRound=p(Bv),h.unknown=function(g){return arguments.length?(d=g,h):d},function(g){return u=g,n=g(e),a=g(t),o=n===a?0:1/(a-n),h}}function $a(e,t){return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown())}function kT(){var e=La(Rf()(Ft));return e.copy=function(){return $a(e,kT())},Jr.apply(e,arguments)}function _T(){var e=Yv(Rf()).domain([1,10]);return e.copy=function(){return $a(e,_T()).base(e.base())},Jr.apply(e,arguments)}function DT(){var e=Gv(Rf());return e.copy=function(){return $a(e,DT()).constant(e.constant())},Jr.apply(e,arguments)}function n0(){var e=Kv(Rf());return e.copy=function(){return $a(e,n0()).exponent(e.exponent())},Jr.apply(e,arguments)}function uL(){return n0.apply(null,arguments).exponent(.5)}function zT(){var e=[],t=Ft;function n(a){if(a!=null&&!isNaN(a=+a))return t((xu(e,a,1)-1)/(e.length-1))}return n.domain=function(a){if(!arguments.length)return e.slice();e=[];for(let o of a)o!=null&&!isNaN(o=+o)&&e.push(o);return e.sort(Da),n},n.interpolator=function(a){return arguments.length?(t=a,n):t},n.range=function(){return e.map((a,o)=>t(o/(e.length-1)))},n.quantiles=function(a){return Array.from({length:a+1},(o,u)=>XR(e,u/a))},n.copy=function(){return zT(t).domain(e)},Jr.apply(n,arguments)}function Lf(){var e=0,t=.5,n=1,a=1,o,u,s,f,d,h=Ft,p,g=!1,y;function b(S){return isNaN(S=+S)?y:(S=.5+((S=+p(S))-u)*(a*S<a*u?f:d),h(g?Math.max(0,Math.min(1,S)):S))}b.domain=function(S){return arguments.length?([e,t,n]=S,o=p(e=+e),u=p(t=+t),s=p(n=+n),f=o===u?0:.5/(u-o),d=u===s?0:.5/(s-u),a=u<o?-1:1,b):[e,t,n]},b.clamp=function(S){return arguments.length?(g=!!S,b):g},b.interpolator=function(S){return arguments.length?(h=S,b):h};function E(S){return function(w){var j,M,k;return arguments.length?([j,M,k]=w,h=x5(S,[j,M,k]),b):[h(0),h(.5),h(1)]}}return b.range=E(Po),b.rangeRound=E(Bv),b.unknown=function(S){return arguments.length?(y=S,b):y},function(S){return p=S,o=S(e),u=S(t),s=S(n),f=o===u?0:.5/(u-o),d=u===s?0:.5/(s-u),a=u<o?-1:1,b}}function PT(){var e=La(Lf()(Ft));return e.copy=function(){return $a(e,PT())},Jr.apply(e,arguments)}function NT(){var e=Yv(Lf()).domain([.1,1,10]);return e.copy=function(){return $a(e,NT()).base(e.base())},Jr.apply(e,arguments)}function RT(){var e=Gv(Lf());return e.copy=function(){return $a(e,RT()).constant(e.constant())},Jr.apply(e,arguments)}function r0(){var e=Kv(Lf());return e.copy=function(){return $a(e,r0()).exponent(e.exponent())},Jr.apply(e,arguments)}function cL(){return r0.apply(null,arguments).exponent(.5)}const Jl=Object.freeze(Object.defineProperty({__proto__:null,scaleBand:Lv,scaleDiverging:PT,scaleDivergingLog:NT,scaleDivergingPow:r0,scaleDivergingSqrt:cL,scaleDivergingSymlog:RT,scaleIdentity:pT,scaleImplicit:Mg,scaleLinear:hT,scaleLog:gT,scaleOrdinal:Rv,scalePoint:QR,scalePow:Xv,scaleQuantile:bT,scaleQuantize:xT,scaleRadial:yT,scaleSequential:kT,scaleSequentialLog:_T,scaleSequentialPow:n0,scaleSequentialQuantile:zT,scaleSequentialSqrt:uL,scaleSequentialSymlog:DT,scaleSqrt:H5,scaleSymlog:vT,scaleThreshold:wT,scaleTime:oL,scaleUtc:lL,tickFormat:dT},Symbol.toStringTag,{value:"Module"}));var Ua=e=>e.chartData,sL=G([Ua],e=>{var t=e.chartData!=null?e.chartData.length-1:0;return{chartData:e.chartData,computedData:e.computedData,dataEndIndex:t,dataStartIndex:0}}),a0=(e,t,n,a)=>a?sL(e):Ua(e);function gi(e){if(Array.isArray(e)&&e.length===2){var[t,n]=e;if(cn(t)&&cn(n))return!0}return!1}function L2(e,t,n){return n?e:[Math.min(e[0],t[0]),Math.max(e[1],t[1])]}function LT(e,t){if(t&&typeof e!="function"&&Array.isArray(e)&&e.length===2){var[n,a]=e,o,u;if(cn(n))o=n;else if(typeof n=="function")return;if(cn(a))u=a;else if(typeof a=="function")return;var s=[o,u];if(gi(s))return s}}function fL(e,t,n){if(!(!n&&t==null)){if(typeof e=="function"&&t!=null)try{var a=e(t,n);if(gi(a))return L2(a,t,n)}catch{}if(Array.isArray(e)&&e.length===2){var[o,u]=e,s,f;if(o==="auto")t!=null&&(s=Math.min(...t));else if(we(o))s=o;else if(typeof o=="function")try{t!=null&&(s=o(t?.[0]))}catch{}else if(typeof o=="string"&&SS.test(o)){var d=SS.exec(o);if(d==null||t==null)s=void 0;else{var h=+d[1];s=t[0]-h}}else s=t?.[0];if(u==="auto")t!=null&&(f=Math.max(...t));else if(we(u))f=u;else if(typeof u=="function")try{t!=null&&(f=u(t?.[1]))}catch{}else if(typeof u=="string"&&ES.test(u)){var p=ES.exec(u);if(p==null||t==null)f=void 0;else{var g=+p[1];f=t[1]+g}}else f=t?.[1];var y=[s,f];if(gi(y))return t==null?y:L2(y,t,n)}}}var No=1e9,dL={precision:20,rounding:4,toExpNeg:-7,toExpPos:21,LN10:"2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"},o0,ot=!0,qn="[DecimalError] ",hi=qn+"Invalid argument: ",i0=qn+"Exponent out of range: ",Ro=Math.floor,oi=Math.pow,hL=/^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,Sn,kt=1e7,tt=7,$T=9007199254740991,Ws=Ro($T/tt),ce={};ce.absoluteValue=ce.abs=function(){var e=new this.constructor(this);return e.s&&(e.s=1),e};ce.comparedTo=ce.cmp=function(e){var t,n,a,o,u=this;if(e=new u.constructor(e),u.s!==e.s)return u.s||-e.s;if(u.e!==e.e)return u.e>e.e^u.s<0?1:-1;for(a=u.d.length,o=e.d.length,t=0,n=a<o?a:o;t<n;++t)if(u.d[t]!==e.d[t])return u.d[t]>e.d[t]^u.s<0?1:-1;return a===o?0:a>o^u.s<0?1:-1};ce.decimalPlaces=ce.dp=function(){var e=this,t=e.d.length-1,n=(t-e.e)*tt;if(t=e.d[t],t)for(;t%10==0;t/=10)n--;return n<0?0:n};ce.dividedBy=ce.div=function(e){return Hr(this,new this.constructor(e))};ce.dividedToIntegerBy=ce.idiv=function(e){var t=this,n=t.constructor;return We(Hr(t,new n(e),0,1),n.precision)};ce.equals=ce.eq=function(e){return!this.cmp(e)};ce.exponent=function(){return yt(this)};ce.greaterThan=ce.gt=function(e){return this.cmp(e)>0};ce.greaterThanOrEqualTo=ce.gte=function(e){return this.cmp(e)>=0};ce.isInteger=ce.isint=function(){return this.e>this.d.length-2};ce.isNegative=ce.isneg=function(){return this.s<0};ce.isPositive=ce.ispos=function(){return this.s>0};ce.isZero=function(){return this.s===0};ce.lessThan=ce.lt=function(e){return this.cmp(e)<0};ce.lessThanOrEqualTo=ce.lte=function(e){return this.cmp(e)<1};ce.logarithm=ce.log=function(e){var t,n=this,a=n.constructor,o=a.precision,u=o+5;if(e===void 0)e=new a(10);else if(e=new a(e),e.s<1||e.eq(Sn))throw Error(qn+"NaN");if(n.s<1)throw Error(qn+(n.s?"NaN":"-Infinity"));return n.eq(Sn)?new a(0):(ot=!1,t=Hr(du(n,u),du(e,u),u),ot=!0,We(t,o))};ce.minus=ce.sub=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?IT(t,e):UT(t,(e.s=-e.s,e))};ce.modulo=ce.mod=function(e){var t,n=this,a=n.constructor,o=a.precision;if(e=new a(e),!e.s)throw Error(qn+"NaN");return n.s?(ot=!1,t=Hr(n,e,0,1).times(e),ot=!0,n.minus(t)):We(new a(n),o)};ce.naturalExponential=ce.exp=function(){return BT(this)};ce.naturalLogarithm=ce.ln=function(){return du(this)};ce.negated=ce.neg=function(){var e=new this.constructor(this);return e.s=-e.s||0,e};ce.plus=ce.add=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?UT(t,e):IT(t,(e.s=-e.s,e))};ce.precision=ce.sd=function(e){var t,n,a,o=this;if(e!==void 0&&e!==!!e&&e!==1&&e!==0)throw Error(hi+e);if(t=yt(o)+1,a=o.d.length-1,n=a*tt+1,a=o.d[a],a){for(;a%10==0;a/=10)n--;for(a=o.d[0];a>=10;a/=10)n++}return e&&t>n?t:n};ce.squareRoot=ce.sqrt=function(){var e,t,n,a,o,u,s,f=this,d=f.constructor;if(f.s<1){if(!f.s)return new d(0);throw Error(qn+"NaN")}for(e=yt(f),ot=!1,o=Math.sqrt(+f),o==0||o==1/0?(t=fr(f.d),(t.length+e)%2==0&&(t+="0"),o=Math.sqrt(t),e=Ro((e+1)/2)-(e<0||e%2),o==1/0?t="5e"+e:(t=o.toExponential(),t=t.slice(0,t.indexOf("e")+1)+e),a=new d(t)):a=new d(o.toString()),n=d.precision,o=s=n+3;;)if(u=a,a=u.plus(Hr(f,u,s+2)).times(.5),fr(u.d).slice(0,s)===(t=fr(a.d)).slice(0,s)){if(t=t.slice(s-3,s+1),o==s&&t=="4999"){if(We(u,n+1,0),u.times(u).eq(f)){a=u;break}}else if(t!="9999")break;s+=4}return ot=!0,We(a,n)};ce.times=ce.mul=function(e){var t,n,a,o,u,s,f,d,h,p=this,g=p.constructor,y=p.d,b=(e=new g(e)).d;if(!p.s||!e.s)return new g(0);for(e.s*=p.s,n=p.e+e.e,d=y.length,h=b.length,d<h&&(u=y,y=b,b=u,s=d,d=h,h=s),u=[],s=d+h,a=s;a--;)u.push(0);for(a=h;--a>=0;){for(t=0,o=d+a;o>a;)f=u[o]+b[a]*y[o-a-1]+t,u[o--]=f%kt|0,t=f/kt|0;u[o]=(u[o]+t)%kt|0}for(;!u[--s];)u.pop();return t?++n:u.shift(),e.d=u,e.e=n,ot?We(e,g.precision):e};ce.toDecimalPlaces=ce.todp=function(e,t){var n=this,a=n.constructor;return n=new a(n),e===void 0?n:(gr(e,0,No),t===void 0?t=a.rounding:gr(t,0,8),We(n,e+yt(n)+1,t))};ce.toExponential=function(e,t){var n,a=this,o=a.constructor;return e===void 0?n=vi(a,!0):(gr(e,0,No),t===void 0?t=o.rounding:gr(t,0,8),a=We(new o(a),e+1,t),n=vi(a,!0,e+1)),n};ce.toFixed=function(e,t){var n,a,o=this,u=o.constructor;return e===void 0?vi(o):(gr(e,0,No),t===void 0?t=u.rounding:gr(t,0,8),a=We(new u(o),e+yt(o)+1,t),n=vi(a.abs(),!1,e+yt(a)+1),o.isneg()&&!o.isZero()?"-"+n:n)};ce.toInteger=ce.toint=function(){var e=this,t=e.constructor;return We(new t(e),yt(e)+1,t.rounding)};ce.toNumber=function(){return+this};ce.toPower=ce.pow=function(e){var t,n,a,o,u,s,f=this,d=f.constructor,h=12,p=+(e=new d(e));if(!e.s)return new d(Sn);if(f=new d(f),!f.s){if(e.s<1)throw Error(qn+"Infinity");return f}if(f.eq(Sn))return f;if(a=d.precision,e.eq(Sn))return We(f,a);if(t=e.e,n=e.d.length-1,s=t>=n,u=f.s,s){if((n=p<0?-p:p)<=$T){for(o=new d(Sn),t=Math.ceil(a/tt+4),ot=!1;n%2&&(o=o.times(f),U2(o.d,t)),n=Ro(n/2),n!==0;)f=f.times(f),U2(f.d,t);return ot=!0,e.s<0?new d(Sn).div(o):We(o,a)}}else if(u<0)throw Error(qn+"NaN");return u=u<0&&e.d[Math.max(t,n)]&1?-1:1,f.s=1,ot=!1,o=e.times(du(f,a+h)),ot=!0,o=BT(o),o.s=u,o};ce.toPrecision=function(e,t){var n,a,o=this,u=o.constructor;return e===void 0?(n=yt(o),a=vi(o,n<=u.toExpNeg||n>=u.toExpPos)):(gr(e,1,No),t===void 0?t=u.rounding:gr(t,0,8),o=We(new u(o),e,t),n=yt(o),a=vi(o,e<=n||n<=u.toExpNeg,e)),a};ce.toSignificantDigits=ce.tosd=function(e,t){var n=this,a=n.constructor;return e===void 0?(e=a.precision,t=a.rounding):(gr(e,1,No),t===void 0?t=a.rounding:gr(t,0,8)),We(new a(n),e,t)};ce.toString=ce.valueOf=ce.val=ce.toJSON=ce[Symbol.for("nodejs.util.inspect.custom")]=function(){var e=this,t=yt(e),n=e.constructor;return vi(e,t<=n.toExpNeg||t>=n.toExpPos)};function UT(e,t){var n,a,o,u,s,f,d,h,p=e.constructor,g=p.precision;if(!e.s||!t.s)return t.s||(t=new p(e)),ot?We(t,g):t;if(d=e.d,h=t.d,s=e.e,o=t.e,d=d.slice(),u=s-o,u){for(u<0?(a=d,u=-u,f=h.length):(a=h,o=s,f=d.length),s=Math.ceil(g/tt),f=s>f?s+1:f+1,u>f&&(u=f,a.length=1),a.reverse();u--;)a.push(0);a.reverse()}for(f=d.length,u=h.length,f-u<0&&(u=f,a=h,h=d,d=a),n=0;u;)n=(d[--u]=d[u]+h[u]+n)/kt|0,d[u]%=kt;for(n&&(d.unshift(n),++o),f=d.length;d[--f]==0;)d.pop();return t.d=d,t.e=o,ot?We(t,g):t}function gr(e,t,n){if(e!==~~e||e<t||e>n)throw Error(hi+e)}function fr(e){var t,n,a,o=e.length-1,u="",s=e[0];if(o>0){for(u+=s,t=1;t<o;t++)a=e[t]+"",n=tt-a.length,n&&(u+=Ca(n)),u+=a;s=e[t],a=s+"",n=tt-a.length,n&&(u+=Ca(n))}else if(s===0)return"0";for(;s%10===0;)s/=10;return u+s}var Hr=(function(){function e(a,o){var u,s=0,f=a.length;for(a=a.slice();f--;)u=a[f]*o+s,a[f]=u%kt|0,s=u/kt|0;return s&&a.unshift(s),a}function t(a,o,u,s){var f,d;if(u!=s)d=u>s?1:-1;else for(f=d=0;f<u;f++)if(a[f]!=o[f]){d=a[f]>o[f]?1:-1;break}return d}function n(a,o,u){for(var s=0;u--;)a[u]-=s,s=a[u]<o[u]?1:0,a[u]=s*kt+a[u]-o[u];for(;!a[0]&&a.length>1;)a.shift()}return function(a,o,u,s){var f,d,h,p,g,y,b,E,S,w,j,M,k,P,D,L,Y,Q,W=a.constructor,le=a.s==o.s?1:-1,te=a.d,ae=o.d;if(!a.s)return new W(a);if(!o.s)throw Error(qn+"Division by zero");for(d=a.e-o.e,Y=ae.length,D=te.length,b=new W(le),E=b.d=[],h=0;ae[h]==(te[h]||0);)++h;if(ae[h]>(te[h]||0)&&--d,u==null?M=u=W.precision:s?M=u+(yt(a)-yt(o))+1:M=u,M<0)return new W(0);if(M=M/tt+2|0,h=0,Y==1)for(p=0,ae=ae[0],M++;(h<D||p)&&M--;h++)k=p*kt+(te[h]||0),E[h]=k/ae|0,p=k%ae|0;else{for(p=kt/(ae[0]+1)|0,p>1&&(ae=e(ae,p),te=e(te,p),Y=ae.length,D=te.length),P=Y,S=te.slice(0,Y),w=S.length;w<Y;)S[w++]=0;Q=ae.slice(),Q.unshift(0),L=ae[0],ae[1]>=kt/2&&++L;do p=0,f=t(ae,S,Y,w),f<0?(j=S[0],Y!=w&&(j=j*kt+(S[1]||0)),p=j/L|0,p>1?(p>=kt&&(p=kt-1),g=e(ae,p),y=g.length,w=S.length,f=t(g,S,y,w),f==1&&(p--,n(g,Y<y?Q:ae,y))):(p==0&&(f=p=1),g=ae.slice()),y=g.length,y<w&&g.unshift(0),n(S,g,w),f==-1&&(w=S.length,f=t(ae,S,Y,w),f<1&&(p++,n(S,Y<w?Q:ae,w))),w=S.length):f===0&&(p++,S=[0]),E[h++]=p,f&&S[0]?S[w++]=te[P]||0:(S=[te[P]],w=1);while((P++<D||S[0]!==void 0)&&M--)}return E[0]||E.shift(),b.e=d,We(b,s?u+yt(b)+1:u)}})();function BT(e,t){var n,a,o,u,s,f,d=0,h=0,p=e.constructor,g=p.precision;if(yt(e)>16)throw Error(i0+yt(e));if(!e.s)return new p(Sn);for(ot=!1,f=g,s=new p(.03125);e.abs().gte(.1);)e=e.times(s),h+=5;for(a=Math.log(oi(2,h))/Math.LN10*2+5|0,f+=a,n=o=u=new p(Sn),p.precision=f;;){if(o=We(o.times(e),f),n=n.times(++d),s=u.plus(Hr(o,n,f)),fr(s.d).slice(0,f)===fr(u.d).slice(0,f)){for(;h--;)u=We(u.times(u),f);return p.precision=g,t==null?(ot=!0,We(u,g)):u}u=s}}function yt(e){for(var t=e.e*tt,n=e.d[0];n>=10;n/=10)t++;return t}function Um(e,t,n){if(t>e.LN10.sd())throw ot=!0,n&&(e.precision=n),Error(qn+"LN10 precision limit exceeded");return We(new e(e.LN10),t)}function Ca(e){for(var t="";e--;)t+="0";return t}function du(e,t){var n,a,o,u,s,f,d,h,p,g=1,y=10,b=e,E=b.d,S=b.constructor,w=S.precision;if(b.s<1)throw Error(qn+(b.s?"NaN":"-Infinity"));if(b.eq(Sn))return new S(0);if(t==null?(ot=!1,h=w):h=t,b.eq(10))return t==null&&(ot=!0),Um(S,h);if(h+=y,S.precision=h,n=fr(E),a=n.charAt(0),u=yt(b),Math.abs(u)<15e14){for(;a<7&&a!=1||a==1&&n.charAt(1)>3;)b=b.times(e),n=fr(b.d),a=n.charAt(0),g++;u=yt(b),a>1?(b=new S("0."+n),u++):b=new S(a+"."+n.slice(1))}else return d=Um(S,h+2,w).times(u+""),b=du(new S(a+"."+n.slice(1)),h-y).plus(d),S.precision=w,t==null?(ot=!0,We(b,w)):b;for(f=s=b=Hr(b.minus(Sn),b.plus(Sn),h),p=We(b.times(b),h),o=3;;){if(s=We(s.times(p),h),d=f.plus(Hr(s,new S(o),h)),fr(d.d).slice(0,h)===fr(f.d).slice(0,h))return f=f.times(2),u!==0&&(f=f.plus(Um(S,h+2,w).times(u+""))),f=Hr(f,new S(g),h),S.precision=w,t==null?(ot=!0,We(f,w)):f;f=d,o+=2}}function $2(e,t){var n,a,o;for((n=t.indexOf("."))>-1&&(t=t.replace(".","")),(a=t.search(/e/i))>0?(n<0&&(n=a),n+=+t.slice(a+1),t=t.substring(0,a)):n<0&&(n=t.length),a=0;t.charCodeAt(a)===48;)++a;for(o=t.length;t.charCodeAt(o-1)===48;)--o;if(t=t.slice(a,o),t){if(o-=a,n=n-a-1,e.e=Ro(n/tt),e.d=[],a=(n+1)%tt,n<0&&(a+=tt),a<o){for(a&&e.d.push(+t.slice(0,a)),o-=tt;a<o;)e.d.push(+t.slice(a,a+=tt));t=t.slice(a),a=tt-t.length}else a-=o;for(;a--;)t+="0";if(e.d.push(+t),ot&&(e.e>Ws||e.e<-Ws))throw Error(i0+n)}else e.s=0,e.e=0,e.d=[0];return e}function We(e,t,n){var a,o,u,s,f,d,h,p,g=e.d;for(s=1,u=g[0];u>=10;u/=10)s++;if(a=t-s,a<0)a+=tt,o=t,h=g[p=0];else{if(p=Math.ceil((a+1)/tt),u=g.length,p>=u)return e;for(h=u=g[p],s=1;u>=10;u/=10)s++;a%=tt,o=a-tt+s}if(n!==void 0&&(u=oi(10,s-o-1),f=h/u%10|0,d=t<0||g[p+1]!==void 0||h%u,d=n<4?(f||d)&&(n==0||n==(e.s<0?3:2)):f>5||f==5&&(n==4||d||n==6&&(a>0?o>0?h/oi(10,s-o):0:g[p-1])%10&1||n==(e.s<0?8:7))),t<1||!g[0])return d?(u=yt(e),g.length=1,t=t-u-1,g[0]=oi(10,(tt-t%tt)%tt),e.e=Ro(-t/tt)||0):(g.length=1,g[0]=e.e=e.s=0),e;if(a==0?(g.length=p,u=1,p--):(g.length=p+1,u=oi(10,tt-a),g[p]=o>0?(h/oi(10,s-o)%oi(10,o)|0)*u:0),d)for(;;)if(p==0){(g[0]+=u)==kt&&(g[0]=1,++e.e);break}else{if(g[p]+=u,g[p]!=kt)break;g[p--]=0,u=1}for(a=g.length;g[--a]===0;)g.pop();if(ot&&(e.e>Ws||e.e<-Ws))throw Error(i0+yt(e));return e}function IT(e,t){var n,a,o,u,s,f,d,h,p,g,y=e.constructor,b=y.precision;if(!e.s||!t.s)return t.s?t.s=-t.s:t=new y(e),ot?We(t,b):t;if(d=e.d,g=t.d,a=t.e,h=e.e,d=d.slice(),s=h-a,s){for(p=s<0,p?(n=d,s=-s,f=g.length):(n=g,a=h,f=d.length),o=Math.max(Math.ceil(b/tt),f)+2,s>o&&(s=o,n.length=1),n.reverse(),o=s;o--;)n.push(0);n.reverse()}else{for(o=d.length,f=g.length,p=o<f,p&&(f=o),o=0;o<f;o++)if(d[o]!=g[o]){p=d[o]<g[o];break}s=0}for(p&&(n=d,d=g,g=n,t.s=-t.s),f=d.length,o=g.length-f;o>0;--o)d[f++]=0;for(o=g.length;o>s;){if(d[--o]<g[o]){for(u=o;u&&d[--u]===0;)d[u]=kt-1;--d[u],d[o]+=kt}d[o]-=g[o]}for(;d[--f]===0;)d.pop();for(;d[0]===0;d.shift())--a;return d[0]?(t.d=d,t.e=a,ot?We(t,b):t):new y(0)}function vi(e,t,n){var a,o=yt(e),u=fr(e.d),s=u.length;return t?(n&&(a=n-s)>0?u=u.charAt(0)+"."+u.slice(1)+Ca(a):s>1&&(u=u.charAt(0)+"."+u.slice(1)),u=u+(o<0?"e":"e+")+o):o<0?(u="0."+Ca(-o-1)+u,n&&(a=n-s)>0&&(u+=Ca(a))):o>=s?(u+=Ca(o+1-s),n&&(a=n-o-1)>0&&(u=u+"."+Ca(a))):((a=o+1)<s&&(u=u.slice(0,a)+"."+u.slice(a)),n&&(a=n-s)>0&&(o+1===s&&(u+="."),u+=Ca(a))),e.s<0?"-"+u:u}function U2(e,t){if(e.length>t)return e.length=t,!0}function qT(e){var t,n,a;function o(u){var s=this;if(!(s instanceof o))return new o(u);if(s.constructor=o,u instanceof o){s.s=u.s,s.e=u.e,s.d=(u=u.d)?u.slice():u;return}if(typeof u=="number"){if(u*0!==0)throw Error(hi+u);if(u>0)s.s=1;else if(u<0)u=-u,s.s=-1;else{s.s=0,s.e=0,s.d=[0];return}if(u===~~u&&u<1e7){s.e=0,s.d=[u];return}return $2(s,u.toString())}else if(typeof u!="string")throw Error(hi+u);if(u.charCodeAt(0)===45?(u=u.slice(1),s.s=-1):s.s=1,hL.test(u))$2(s,u);else throw Error(hi+u)}if(o.prototype=ce,o.ROUND_UP=0,o.ROUND_DOWN=1,o.ROUND_CEIL=2,o.ROUND_FLOOR=3,o.ROUND_HALF_UP=4,o.ROUND_HALF_DOWN=5,o.ROUND_HALF_EVEN=6,o.ROUND_HALF_CEIL=7,o.ROUND_HALF_FLOOR=8,o.clone=qT,o.config=o.set=pL,e===void 0&&(e={}),e)for(a=["precision","rounding","toExpNeg","toExpPos","LN10"],t=0;t<a.length;)e.hasOwnProperty(n=a[t++])||(e[n]=this[n]);return o.config(e),o}function pL(e){if(!e||typeof e!="object")throw Error(qn+"Object expected");var t,n,a,o=["precision",1,No,"rounding",0,8,"toExpNeg",-1/0,0,"toExpPos",0,1/0];for(t=0;t<o.length;t+=3)if((a=e[n=o[t]])!==void 0)if(Ro(a)===a&&a>=o[t+1]&&a<=o[t+2])this[n]=a;else throw Error(hi+n+": "+a);if((a=e[n="LN10"])!==void 0)if(a==Math.LN10)this[n]=new this(a);else throw Error(hi+n+": "+a);return this}var o0=qT(dL);Sn=new o0(1);const Xe=o0;var mL=e=>e,HT={},YT=e=>e===HT,B2=e=>function t(){return arguments.length===0||arguments.length===1&&YT(arguments.length<=0?void 0:arguments[0])?t:e(...arguments)},GT=(e,t)=>e===1?t:B2(function(){for(var n=arguments.length,a=new Array(n),o=0;o<n;o++)a[o]=arguments[o];var u=a.filter(s=>s!==HT).length;return u>=e?t(...a):GT(e-u,B2(function(){for(var s=arguments.length,f=new Array(s),d=0;d<s;d++)f[d]=arguments[d];var h=a.map(p=>YT(p)?f.shift():p);return t(...h,...f)}))}),$f=e=>GT(e.length,e),zg=(e,t)=>{for(var n=[],a=e;a<t;++a)n[a-e]=a;return n},gL=$f((e,t)=>Array.isArray(t)?t.map(e):Object.keys(t).map(n=>t[n]).map(e)),vL=function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];if(!n.length)return mL;var o=n.reverse(),u=o[0],s=o.slice(1);return function(){return s.reduce((f,d)=>d(f),u(...arguments))}},Pg=e=>Array.isArray(e)?e.reverse():e.split("").reverse().join(""),KT=e=>{var t=null,n=null;return function(){for(var a=arguments.length,o=new Array(a),u=0;u<a;u++)o[u]=arguments[u];return t&&o.every((s,f)=>{var d;return s===((d=t)===null||d===void 0?void 0:d[f])})||(t=o,n=e(...o)),n}};function XT(e){var t;return e===0?t=1:t=Math.floor(new Xe(e).abs().log(10).toNumber())+1,t}function VT(e,t,n){for(var a=new Xe(e),o=0,u=[];a.lt(t)&&o<1e5;)u.push(a.toNumber()),a=a.add(n),o++;return u}$f((e,t,n)=>{var a=+e,o=+t;return a+n*(o-a)});$f((e,t,n)=>{var a=t-+e;return a=a||1/0,(n-e)/a});$f((e,t,n)=>{var a=t-+e;return a=a||1/0,Math.max(0,Math.min(1,(n-e)/a))});var ZT=e=>{var[t,n]=e,[a,o]=[t,n];return t>n&&([a,o]=[n,t]),[a,o]},QT=(e,t,n)=>{if(e.lte(0))return new Xe(0);var a=XT(e.toNumber()),o=new Xe(10).pow(a),u=e.div(o),s=a!==1?.05:.1,f=new Xe(Math.ceil(u.div(s).toNumber())).add(n).mul(s),d=f.mul(o);return t?new Xe(d.toNumber()):new Xe(Math.ceil(d.toNumber()))},yL=(e,t,n)=>{var a=new Xe(1),o=new Xe(e);if(!o.isint()&&n){var u=Math.abs(e);u<1?(a=new Xe(10).pow(XT(e)-1),o=new Xe(Math.floor(o.div(a).toNumber())).mul(a)):u>1&&(o=new Xe(Math.floor(e)))}else e===0?o=new Xe(Math.floor((t-1)/2)):n||(o=new Xe(Math.floor(e)));var s=Math.floor((t-1)/2),f=vL(gL(d=>o.add(new Xe(d-s).mul(a)).toNumber()),zg);return f(0,t)},FT=function(t,n,a,o){var u=arguments.length>4&&arguments[4]!==void 0?arguments[4]:0;if(!Number.isFinite((n-t)/(a-1)))return{step:new Xe(0),tickMin:new Xe(0),tickMax:new Xe(0)};var s=QT(new Xe(n).sub(t).div(a-1),o,u),f;t<=0&&n>=0?f=new Xe(0):(f=new Xe(t).add(n).div(2),f=f.sub(new Xe(f).mod(s)));var d=Math.ceil(f.sub(t).div(s).toNumber()),h=Math.ceil(new Xe(n).sub(f).div(s).toNumber()),p=d+h+1;return p>a?FT(t,n,a,o,u+1):(p<a&&(h=n>0?h+(a-p):h,d=n>0?d:d+(a-p)),{step:s,tickMin:f.sub(new Xe(d).mul(s)),tickMax:f.add(new Xe(h).mul(s))})};function bL(e){var[t,n]=e,a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:6,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,u=Math.max(a,2),[s,f]=ZT([t,n]);if(s===-1/0||f===1/0){var d=f===1/0?[s,...zg(0,a-1).map(()=>1/0)]:[...zg(0,a-1).map(()=>-1/0),f];return t>n?Pg(d):d}if(s===f)return yL(s,a,o);var{step:h,tickMin:p,tickMax:g}=FT(s,f,u,o,0),y=VT(p,g.add(new Xe(.1).mul(h)),h);return t>n?Pg(y):y}function xL(e,t){var[n,a]=e,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,[u,s]=ZT([n,a]);if(u===-1/0||s===1/0)return[n,a];if(u===s)return[u];var f=Math.max(t,2),d=QT(new Xe(s).sub(u).div(f-1),o,0),h=[...VT(new Xe(u),new Xe(s),d),s];return o===!1&&(h=h.map(p=>Math.round(p))),n>a?Pg(h):h}var wL=KT(bL),SL=KT(xL),EL=e=>e.rootProps.barCategoryGap,Uf=e=>e.rootProps.stackOffset,l0=e=>e.options.chartName,u0=e=>e.rootProps.syncId,WT=e=>e.rootProps.syncMethod,c0=e=>e.options.eventEmitter,Rr={allowDuplicatedCategory:!0,angleAxisId:0,reversed:!1,scale:"auto",tick:!0,type:"category"},xn={allowDataOverflow:!1,allowDuplicatedCategory:!0,radiusAxisId:0,scale:"auto",tick:!0,tickCount:5,type:"number"},Bf=(e,t)=>{if(!(!e||!t))return e!=null&&e.reversed?[t[1],t[0]]:t},AL={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:!1,dataKey:void 0,domain:void 0,id:Rr.angleAxisId,includeHidden:!1,name:void 0,reversed:Rr.reversed,scale:Rr.scale,tick:Rr.tick,tickCount:void 0,ticks:void 0,type:Rr.type,unit:void 0},OL={allowDataOverflow:xn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:xn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:xn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:xn.scale,tick:xn.tick,tickCount:xn.tickCount,ticks:void 0,type:xn.type,unit:void 0},TL={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:Rr.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:Rr.angleAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:Rr.scale,tick:Rr.tick,tickCount:void 0,ticks:void 0,type:"number",unit:void 0},jL={allowDataOverflow:xn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:xn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:xn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:xn.scale,tick:xn.tick,tickCount:xn.tickCount,ticks:void 0,type:"category",unit:void 0},s0=(e,t)=>e.polarAxis.angleAxis[t]!=null?e.polarAxis.angleAxis[t]:e.layout.layoutType==="radial"?TL:AL,f0=(e,t)=>e.polarAxis.radiusAxis[t]!=null?e.polarAxis.radiusAxis[t]:e.layout.layoutType==="radial"?jL:OL,If=e=>e.polarOptions,d0=G([Fr,Wr,qt],p8),JT=G([If,d0],(e,t)=>{if(e!=null)return Pa(e.innerRadius,t,0)}),ej=G([If,d0],(e,t)=>{if(e!=null)return Pa(e.outerRadius,t,t*.8)}),CL=e=>{if(e==null)return[0,0];var{startAngle:t,endAngle:n}=e;return[t,n]},tj=G([If],CL);G([s0,tj],Bf);var nj=G([d0,JT,ej],(e,t,n)=>{if(!(e==null||t==null||n==null))return[t,n]});G([f0,nj],Bf);var rj=G([rt,If,JT,ej,Fr,Wr],(e,t,n,a,o,u)=>{if(!(e!=="centric"&&e!=="radial"||t==null||n==null||a==null)){var{cx:s,cy:f,startAngle:d,endAngle:h}=t;return{cx:Pa(s,o,o/2),cy:Pa(f,u,u/2),innerRadius:n,outerRadius:a,startAngle:d,endAngle:h,clockWise:!1}}}),Et=(e,t)=>t,qf=(e,t,n)=>n;function aj(e){return e?.id}var At=e=>{var t=rt(e);return t==="horizontal"?"xAxis":t==="vertical"?"yAxis":t==="centric"?"angleAxis":"radiusAxis"},Lo=e=>e.tooltip.settings.axisId,Ot=e=>{var t=At(e),n=Lo(e);return Au(e,t,n)},ij=G([Ot],e=>e?.dataKey);function oj(e,t,n){var{chartData:a=[]}=t,{allowDuplicatedCategory:o,dataKey:u}=n,s=new Map;return e.forEach(f=>{var d,h=(d=f.data)!==null&&d!==void 0?d:a;if(!(h==null||h.length===0)){var p=aj(f);h.forEach((g,y)=>{var b=u==null||o?y:String(Wt(g,u,null)),E=Wt(g,f.dataKey,0),S;s.has(b)?S=s.get(b):S={},Object.assign(S,{[p]:E}),s.set(b,S)})}}),Array.from(s.values())}function h0(e){return e.stackId!=null&&e.dataKey!=null}var Hf=(e,t)=>e===t?!0:e==null||t==null?!1:e[0]===t[0]&&e[1]===t[1];function Yf(e,t){return Array.isArray(e)&&Array.isArray(t)&&e.length===0&&t.length===0?!0:e===t}function I2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Js(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?I2(Object(n),!0).forEach(function(a){ML(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):I2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function ML(e,t,n){return(t=kL(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function kL(e){var t=_L(e,"string");return typeof t=="symbol"?t:t+""}function _L(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Ng=[0,"auto"],yn={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:void 0,height:30,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"bottom",padding:{left:0,right:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"category",unit:void 0},lj=(e,t)=>e.cartesianAxis.xAxis[t],ea=(e,t)=>{var n=lj(e,t);return n??yn},bn={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:Ng,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"left",padding:{top:0,bottom:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"number",unit:void 0,width:bu},uj=(e,t)=>e.cartesianAxis.yAxis[t],ta=(e,t)=>{var n=uj(e,t);return n??bn},DL={domain:[0,"auto"],includeHidden:!1,reversed:!1,allowDataOverflow:!1,allowDuplicatedCategory:!1,dataKey:void 0,id:0,name:"",range:[64,64],scale:"auto",type:"number",unit:""},p0=(e,t)=>{var n=e.cartesianAxis.zAxis[t];return n??DL},Jt=(e,t,n)=>{switch(t){case"xAxis":return ea(e,n);case"yAxis":return ta(e,n);case"zAxis":return p0(e,n);case"angleAxis":return s0(e,n);case"radiusAxis":return f0(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},zL=(e,t,n)=>{switch(t){case"xAxis":return ea(e,n);case"yAxis":return ta(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},Au=(e,t,n)=>{switch(t){case"xAxis":return ea(e,n);case"yAxis":return ta(e,n);case"angleAxis":return s0(e,n);case"radiusAxis":return f0(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},cj=e=>e.graphicalItems.cartesianItems.some(t=>t.type==="bar")||e.graphicalItems.polarItems.some(t=>t.type==="radialBar");function sj(e,t){return n=>{switch(e){case"xAxis":return"xAxisId"in n&&n.xAxisId===t;case"yAxis":return"yAxisId"in n&&n.yAxisId===t;case"zAxis":return"zAxisId"in n&&n.zAxisId===t;case"angleAxis":return"angleAxisId"in n&&n.angleAxisId===t;case"radiusAxis":return"radiusAxisId"in n&&n.radiusAxisId===t;default:return!1}}}var fj=e=>e.graphicalItems.cartesianItems,PL=G([Et,qf],sj),dj=(e,t,n)=>e.filter(n).filter(a=>t?.includeHidden===!0?!0:!a.hide),Ou=G([fj,Jt,PL],dj,{memoizeOptions:{resultEqualityCheck:Yf}}),hj=G([Ou],e=>e.filter(t=>t.type==="area"||t.type==="bar").filter(h0)),pj=e=>e.filter(t=>!("stackId"in t)||t.stackId===void 0),NL=G([Ou],pj),mj=e=>e.map(t=>t.data).filter(Boolean).flat(1),RL=G([Ou],mj,{memoizeOptions:{resultEqualityCheck:Yf}}),gj=(e,t)=>{var{chartData:n=[],dataStartIndex:a,dataEndIndex:o}=t;return e.length>0?e:n.slice(a,o+1)},m0=G([RL,a0],gj),vj=(e,t,n)=>t?.dataKey!=null?e.map(a=>({value:Wt(a,t.dataKey)})):n.length>0?n.map(a=>a.dataKey).flatMap(a=>e.map(o=>({value:Wt(o,a)}))):e.map(a=>({value:a})),Gf=G([m0,Jt,Ou],vj);function yj(e,t){switch(e){case"xAxis":return t.direction==="x";case"yAxis":return t.direction==="y";default:return!1}}function Es(e){if(mr(e)||e instanceof Date){var t=Number(e);if(cn(t))return t}}function q2(e){if(Array.isArray(e)){var t=[Es(e[0]),Es(e[1])];return gi(t)?t:void 0}var n=Es(e);if(n!=null)return[n,n]}function $o(e){return e.map(Es).filter(QN)}function LL(e,t,n){return!n||typeof t!="number"||nr(t)?[]:n.length?$o(n.flatMap(a=>{var o=Wt(e,a.dataKey),u,s;if(Array.isArray(o)?[u,s]=o:u=s=o,!(!cn(u)||!cn(s)))return[t-u,t+s]})):[]}var $L=G([hj,a0,Ot],oj),bj=(e,t,n)=>{var a={},o=t.reduce((u,s)=>(s.stackId==null||(u[s.stackId]==null&&(u[s.stackId]=[]),u[s.stackId].push(s)),u),a);return Object.fromEntries(Object.entries(o).map(u=>{var[s,f]=u,d=f.map(aj);return[s,{stackedData:M8(e,d,n),graphicalItems:f}]}))},UL=G([$L,hj,Uf],bj),xj=(e,t,n,a)=>{var{dataStartIndex:o,dataEndIndex:u}=t;if(a==null&&n!=="zAxis"){var s=D8(e,o,u);if(!(s!=null&&s[0]===0&&s[1]===0))return s}},BL=G([Jt],e=>e.allowDataOverflow),g0=e=>{var t;if(e==null||!("domain"in e))return Ng;if(e.domain!=null)return e.domain;if(e.ticks!=null){if(e.type==="number"){var n=$o(e.ticks);return[Math.min(...n),Math.max(...n)]}if(e.type==="category")return e.ticks.map(String)}return(t=e?.domain)!==null&&t!==void 0?t:Ng},wj=G([Jt],g0),Sj=G([wj,BL],LT),IL=G([UL,Ua,Et,Sj],xj,{memoizeOptions:{resultEqualityCheck:Hf}}),v0=e=>e.errorBars,qL=(e,t,n)=>e.flatMap(a=>t[a.id]).filter(Boolean).filter(a=>yj(n,a)),ef=function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];var o=n.filter(Boolean);if(o.length!==0){var u=o.flat(),s=Math.min(...u),f=Math.max(...u);return[s,f]}},Ej=(e,t,n,a,o)=>{var u,s;if(n.length>0&&e.forEach(f=>{n.forEach(d=>{var h,p,g=(h=a[d.id])===null||h===void 0?void 0:h.filter(j=>yj(o,j)),y=Wt(f,(p=t.dataKey)!==null&&p!==void 0?p:d.dataKey),b=LL(f,y,g);if(b.length>=2){var E=Math.min(...b),S=Math.max(...b);(u==null||E<u)&&(u=E),(s==null||S>s)&&(s=S)}var w=q2(y);w!=null&&(u=u==null?w[0]:Math.min(u,w[0]),s=s==null?w[1]:Math.max(s,w[1]))})}),t?.dataKey!=null&&e.forEach(f=>{var d=q2(Wt(f,t.dataKey));d!=null&&(u=u==null?d[0]:Math.min(u,d[0]),s=s==null?d[1]:Math.max(s,d[1]))}),cn(u)&&cn(s))return[u,s]},HL=G([m0,Jt,NL,v0,Et],Ej,{memoizeOptions:{resultEqualityCheck:Hf}});function YL(e){var{value:t}=e;if(mr(t)||t instanceof Date)return t}var GL=(e,t,n)=>{var a=e.map(YL).filter(o=>o!=null);return n&&(t.dataKey==null||t.allowDuplicatedCategory&&VA(a))?nT(0,e.length):t.allowDuplicatedCategory?a:Array.from(new Set(a))},Aj=e=>e.referenceElements.dots,Uo=(e,t,n)=>e.filter(a=>a.ifOverflow==="extendDomain").filter(a=>t==="xAxis"?a.xAxisId===n:a.yAxisId===n),KL=G([Aj,Et,qf],Uo),Oj=e=>e.referenceElements.areas,XL=G([Oj,Et,qf],Uo),Tj=e=>e.referenceElements.lines,VL=G([Tj,Et,qf],Uo),jj=(e,t)=>{var n=$o(e.map(a=>t==="xAxis"?a.x:a.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},ZL=G(KL,Et,jj),Cj=(e,t)=>{var n=$o(e.flatMap(a=>[t==="xAxis"?a.x1:a.y1,t==="xAxis"?a.x2:a.y2]));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},QL=G([XL,Et],Cj),Mj=(e,t)=>{var n=$o(e.map(a=>t==="xAxis"?a.x:a.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},FL=G(VL,Et,Mj),WL=G(ZL,FL,QL,(e,t,n)=>ef(e,n,t)),kj=(e,t,n,a,o,u,s,f)=>{if(n!=null)return n;var d=s==="vertical"&&f==="xAxis"||s==="horizontal"&&f==="yAxis",h=d?ef(a,u,o):ef(u,o);return fL(t,h,e.allowDataOverflow)},JL=G([Jt,wj,Sj,IL,HL,WL,rt,Et],kj,{memoizeOptions:{resultEqualityCheck:Hf}}),e9=[0,1],_j=(e,t,n,a,o,u,s)=>{if(!((e==null||n==null||n.length===0)&&s===void 0)){var{dataKey:f,type:d}=e,h=Ra(t,u);return h&&f==null?nT(0,n.length):d==="category"?GL(a,e,h):o==="expand"?e9:s}},y0=G([Jt,rt,m0,Gf,Uf,Et,JL],_j),Dj=(e,t,n,a,o)=>{if(e!=null){var{scale:u,type:s}=e;if(u==="auto")return t==="radial"&&o==="radiusAxis"?"band":t==="radial"&&o==="angleAxis"?"linear":s==="category"&&a&&(a.indexOf("LineChart")>=0||a.indexOf("AreaChart")>=0||a.indexOf("ComposedChart")>=0&&!n)?"point":s==="category"?"band":"linear";if(typeof u=="string"){var f="scale".concat(Sv(u));return f in Jl?f:"point"}}},Tu=G([Jt,rt,cj,l0,Et],Dj);function t9(e){if(e!=null){if(e in Jl)return Jl[e]();var t="scale".concat(Sv(e));if(t in Jl)return Jl[t]()}}function b0(e,t,n,a){if(!(n==null||a==null)){if(typeof e.scale=="function")return e.scale.copy().domain(n).range(a);var o=t9(t);if(o!=null){var u=o.domain(n).range(a);return O8(u),u}}}var zj=(e,t,n)=>{var a=g0(t);if(!(n!=="auto"&&n!=="linear")){if(t!=null&&t.tickCount&&Array.isArray(a)&&(a[0]==="auto"||a[1]==="auto")&&gi(e))return wL(e,t.tickCount,t.allowDecimals);if(t!=null&&t.tickCount&&t.type==="number"&&gi(e))return SL(e,t.tickCount,t.allowDecimals)}},x0=G([y0,Au,Tu],zj),Pj=(e,t,n,a)=>{if(a!=="angleAxis"&&e?.type==="number"&&gi(t)&&Array.isArray(n)&&n.length>0){var o=t[0],u=n[0],s=t[1],f=n[n.length-1];return[Math.min(o,u),Math.max(s,f)]}return t},n9=G([Jt,y0,x0,Et],Pj),r9=G(Gf,Jt,(e,t)=>{if(!(!t||t.type!=="number")){var n=1/0,a=Array.from($o(e.map(f=>f.value))).sort((f,d)=>f-d);if(a.length<2)return 1/0;var o=a[a.length-1]-a[0];if(o===0)return 1/0;for(var u=0;u<a.length-1;u++){var s=a[u+1]-a[u];n=Math.min(n,s)}return n/o}}),Nj=G(r9,rt,EL,qt,(e,t,n,a)=>a,(e,t,n,a,o)=>{if(!cn(e))return 0;var u=t==="vertical"?a.height:a.width;if(o==="gap")return e*u/2;if(o==="no-gap"){var s=Pa(n,e*u),f=e*u/2;return f-s-(f-s)/u*s}return 0}),a9=(e,t)=>{var n=ea(e,t);return n==null||typeof n.padding!="string"?0:Nj(e,"xAxis",t,n.padding)},i9=(e,t)=>{var n=ta(e,t);return n==null||typeof n.padding!="string"?0:Nj(e,"yAxis",t,n.padding)},o9=G(ea,a9,(e,t)=>{var n,a;if(e==null)return{left:0,right:0};var{padding:o}=e;return typeof o=="string"?{left:t,right:t}:{left:((n=o.left)!==null&&n!==void 0?n:0)+t,right:((a=o.right)!==null&&a!==void 0?a:0)+t}}),l9=G(ta,i9,(e,t)=>{var n,a;if(e==null)return{top:0,bottom:0};var{padding:o}=e;return typeof o=="string"?{top:t,bottom:t}:{top:((n=o.top)!==null&&n!==void 0?n:0)+t,bottom:((a=o.bottom)!==null&&a!==void 0?a:0)+t}}),u9=G([qt,o9,Mf,Cf,(e,t,n)=>n],(e,t,n,a,o)=>{var{padding:u}=a;return o?[u.left,n.width-u.right]:[e.left+t.left,e.left+e.width-t.right]}),c9=G([qt,rt,l9,Mf,Cf,(e,t,n)=>n],(e,t,n,a,o,u)=>{var{padding:s}=o;return u?[a.height-s.bottom,s.top]:t==="horizontal"?[e.top+e.height-n.bottom,e.top+n.top]:[e.top+n.top,e.top+e.height-n.bottom]}),ju=(e,t,n,a)=>{var o;switch(t){case"xAxis":return u9(e,n,a);case"yAxis":return c9(e,n,a);case"zAxis":return(o=p0(e,n))===null||o===void 0?void 0:o.range;case"angleAxis":return tj(e);case"radiusAxis":return nj(e,n);default:return}},Rj=G([Jt,ju],Bf),Bo=G([Jt,Tu,n9,Rj],b0);G([Ou,v0,Et],qL);function Lj(e,t){return e.id<t.id?-1:e.id>t.id?1:0}var Kf=(e,t)=>t,Xf=(e,t,n)=>n,s9=G(Tf,Kf,Xf,(e,t,n)=>e.filter(a=>a.orientation===t).filter(a=>a.mirror===n).sort(Lj)),f9=G(jf,Kf,Xf,(e,t,n)=>e.filter(a=>a.orientation===t).filter(a=>a.mirror===n).sort(Lj)),$j=(e,t)=>({width:e.width,height:t.height}),d9=(e,t)=>{var n=typeof t.width=="number"?t.width:bu;return{width:n,height:e.height}},h9=G(qt,ea,$j),p9=(e,t,n)=>{switch(t){case"top":return e.top;case"bottom":return n-e.bottom;default:return 0}},m9=(e,t,n)=>{switch(t){case"left":return e.left;case"right":return n-e.right;default:return 0}},g9=G(Wr,qt,s9,Kf,Xf,(e,t,n,a,o)=>{var u={},s;return n.forEach(f=>{var d=$j(t,f);s==null&&(s=p9(t,a,e));var h=a==="top"&&!o||a==="bottom"&&o;u[f.id]=s-Number(h)*d.height,s+=(h?-1:1)*d.height}),u}),v9=G(Fr,qt,f9,Kf,Xf,(e,t,n,a,o)=>{var u={},s;return n.forEach(f=>{var d=d9(t,f);s==null&&(s=m9(t,a,e));var h=a==="left"&&!o||a==="right"&&o;u[f.id]=s-Number(h)*d.width,s+=(h?-1:1)*d.width}),u}),y9=(e,t)=>{var n=ea(e,t);if(n!=null)return g9(e,n.orientation,n.mirror)},b9=G([qt,ea,y9,(e,t)=>t],(e,t,n,a)=>{if(t!=null){var o=n?.[a];return o==null?{x:e.left,y:0}:{x:e.left,y:o}}}),x9=(e,t)=>{var n=ta(e,t);if(n!=null)return v9(e,n.orientation,n.mirror)},w9=G([qt,ta,x9,(e,t)=>t],(e,t,n,a)=>{if(t!=null){var o=n?.[a];return o==null?{x:0,y:e.top}:{x:o,y:e.top}}}),S9=G(qt,ta,(e,t)=>{var n=typeof t.width=="number"?t.width:bu;return{width:n,height:e.height}}),Uj=(e,t,n,a)=>{if(n!=null){var{allowDuplicatedCategory:o,type:u,dataKey:s}=n,f=Ra(e,a),d=t.map(h=>h.value);if(s&&f&&u==="category"&&o&&VA(d))return d}},w0=G([rt,Gf,Jt,Et],Uj),Bj=(e,t,n,a)=>{if(!(n==null||n.dataKey==null)){var{type:o,scale:u}=n,s=Ra(e,a);if(s&&(o==="number"||u!=="auto"))return t.map(f=>f.value)}},S0=G([rt,Gf,Au,Et],Bj),H2=G([rt,zL,Tu,Bo,w0,S0,ju,x0,Et],(e,t,n,a,o,u,s,f,d)=>{if(t==null)return null;var h=Ra(e,d);return{angle:t.angle,interval:t.interval,minTickGap:t.minTickGap,orientation:t.orientation,tick:t.tick,tickCount:t.tickCount,tickFormatter:t.tickFormatter,ticks:t.ticks,type:t.type,unit:t.unit,axisType:d,categoricalDomain:u,duplicateDomain:o,isCategorical:h,niceTicks:f,range:s,realScaleType:n,scale:a}}),E9=(e,t,n,a,o,u,s,f,d)=>{if(!(t==null||a==null)){var h=Ra(e,d),{type:p,ticks:g,tickCount:y}=t,b=n==="scaleBand"&&typeof a.bandwidth=="function"?a.bandwidth()/2:2,E=p==="category"&&a.bandwidth?a.bandwidth()/b:0;E=d==="angleAxis"&&u!=null&&u.length>=2?$n(u[0]-u[1])*2*E:E;var S=g||o;if(S){var w=S.map((j,M)=>{var k=s?s.indexOf(j):j;return{index:M,coordinate:a(k)+E,value:j,offset:E}});return w.filter(j=>!nr(j.coordinate))}return h&&f?f.map((j,M)=>({coordinate:a(j)+E,value:j,index:M,offset:E})):a.ticks?a.ticks(y).map(j=>({coordinate:a(j)+E,value:j,offset:E})):a.domain().map((j,M)=>({coordinate:a(j)+E,value:s?s[j]:j,index:M,offset:E}))}},Ij=G([rt,Au,Tu,Bo,x0,ju,w0,S0,Et],E9),A9=(e,t,n,a,o,u,s)=>{if(!(t==null||n==null||a==null||a[0]===a[1])){var f=Ra(e,s),{tickCount:d}=t,h=0;return h=s==="angleAxis"&&a?.length>=2?$n(a[0]-a[1])*2*h:h,f&&u?u.map((p,g)=>({coordinate:n(p)+h,value:p,index:g,offset:h})):n.ticks?n.ticks(d).map(p=>({coordinate:n(p)+h,value:p,offset:h})):n.domain().map((p,g)=>({coordinate:n(p)+h,value:o?o[p]:p,index:g,offset:h}))}},qj=G([rt,Au,Bo,ju,w0,S0,Et],A9),Hj=G(Jt,Bo,(e,t)=>{if(!(e==null||t==null))return Js(Js({},e),{},{scale:t})}),O9=G([Jt,Tu,y0,Rj],b0);G((e,t,n)=>p0(e,n),O9,(e,t)=>{if(!(e==null||t==null))return Js(Js({},e),{},{scale:t})});var T9=G([rt,Tf,jf],(e,t,n)=>{switch(e){case"horizontal":return t.some(a=>a.reversed)?"right-to-left":"left-to-right";case"vertical":return n.some(a=>a.reversed)?"bottom-to-top":"top-to-bottom";case"centric":case"radial":return"left-to-right";default:return}}),Yj=e=>e.options.defaultTooltipEventType,Gj=e=>e.options.validateTooltipEventTypes;function Kj(e,t,n){if(e==null)return t;var a=e?"axis":"item";return n==null?t:n.includes(a)?a:t}function E0(e,t){var n=Yj(e),a=Gj(e);return Kj(t,n,a)}function j9(e){return ve(t=>E0(t,e))}var Xj=(e,t)=>{var n,a=Number(t);if(!(nr(a)||t==null))return a>=0?e==null||(n=e[a])===null||n===void 0?void 0:n.value:void 0},C9=e=>e.tooltip.settings,ka={active:!1,index:null,dataKey:void 0,coordinate:void 0},M9={itemInteraction:{click:ka,hover:ka},axisInteraction:{click:ka,hover:ka},keyboardInteraction:ka,syncInteraction:{active:!1,index:null,dataKey:void 0,label:void 0,coordinate:void 0,sourceViewBox:void 0},tooltipItemPayloads:[],settings:{shared:void 0,trigger:"hover",axisId:0,active:!1,defaultIndex:void 0}},Vj=On({name:"tooltip",initialState:M9,reducers:{addTooltipEntrySettings:{reducer(e,t){e.tooltipItemPayloads.push(t.payload)},prepare:Qt()},removeTooltipEntrySettings:{reducer(e,t){var n=qr(e).tooltipItemPayloads.indexOf(t.payload);n>-1&&e.tooltipItemPayloads.splice(n,1)},prepare:Qt()},setTooltipSettingsState(e,t){e.settings=t.payload},setActiveMouseOverItemIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.itemInteraction.hover.active=!0,e.itemInteraction.hover.index=t.payload.activeIndex,e.itemInteraction.hover.dataKey=t.payload.activeDataKey,e.itemInteraction.hover.coordinate=t.payload.activeCoordinate},mouseLeaveChart(e){e.itemInteraction.hover.active=!1,e.axisInteraction.hover.active=!1},mouseLeaveItem(e){e.itemInteraction.hover.active=!1},setActiveClickItemIndex(e,t){e.syncInteraction.active=!1,e.itemInteraction.click.active=!0,e.keyboardInteraction.active=!1,e.itemInteraction.click.index=t.payload.activeIndex,e.itemInteraction.click.dataKey=t.payload.activeDataKey,e.itemInteraction.click.coordinate=t.payload.activeCoordinate},setMouseOverAxisIndex(e,t){e.syncInteraction.active=!1,e.axisInteraction.hover.active=!0,e.keyboardInteraction.active=!1,e.axisInteraction.hover.index=t.payload.activeIndex,e.axisInteraction.hover.dataKey=t.payload.activeDataKey,e.axisInteraction.hover.coordinate=t.payload.activeCoordinate},setMouseClickAxisIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.axisInteraction.click.active=!0,e.axisInteraction.click.index=t.payload.activeIndex,e.axisInteraction.click.dataKey=t.payload.activeDataKey,e.axisInteraction.click.coordinate=t.payload.activeCoordinate},setSyncInteraction(e,t){e.syncInteraction=t.payload},setKeyboardInteraction(e,t){e.keyboardInteraction.active=t.payload.active,e.keyboardInteraction.index=t.payload.activeIndex,e.keyboardInteraction.coordinate=t.payload.activeCoordinate,e.keyboardInteraction.dataKey=t.payload.activeDataKey}}}),{addTooltipEntrySettings:k9,removeTooltipEntrySettings:_9,setTooltipSettingsState:D9,setActiveMouseOverItemIndex:z9,mouseLeaveItem:GG,mouseLeaveChart:Zj,setActiveClickItemIndex:KG,setMouseOverAxisIndex:Qj,setMouseClickAxisIndex:P9,setSyncInteraction:Rg,setKeyboardInteraction:Lg}=Vj.actions,N9=Vj.reducer;function Y2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function us(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Y2(Object(n),!0).forEach(function(a){R9(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Y2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function R9(e,t,n){return(t=L9(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function L9(e){var t=$9(e,"string");return typeof t=="symbol"?t:t+""}function $9(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function U9(e,t,n){return t==="axis"?n==="click"?e.axisInteraction.click:e.axisInteraction.hover:n==="click"?e.itemInteraction.click:e.itemInteraction.hover}function B9(e){return e.index!=null}var Fj=(e,t,n,a)=>{if(t==null)return ka;var o=U9(e,t,n);if(o==null)return ka;if(o.active)return o;if(e.keyboardInteraction.active)return e.keyboardInteraction;if(e.syncInteraction.active&&e.syncInteraction.index!=null)return e.syncInteraction;var u=e.settings.active===!0;if(B9(o)){if(u)return us(us({},o),{},{active:!0})}else if(a!=null)return{active:!0,coordinate:void 0,dataKey:void 0,index:a};return us(us({},ka),{},{coordinate:o.coordinate})},A0=(e,t)=>{var n=e?.index;if(n==null)return null;var a=Number(n);if(!cn(a))return n;var o=0,u=1/0;return t.length>0&&(u=t.length-1),String(Math.max(o,Math.min(a,u)))},Wj=(e,t,n,a,o,u,s,f)=>{if(!(u==null||f==null)){var d=s[0],h=d==null?void 0:f(d.positions,u);if(h!=null)return h;var p=o?.[Number(u)];if(p)switch(n){case"horizontal":return{x:p.coordinate,y:(a.top+t)/2};default:return{x:(a.left+e)/2,y:p.coordinate}}}},Jj=(e,t,n,a)=>{if(t==="axis")return e.tooltipItemPayloads;if(e.tooltipItemPayloads.length===0)return[];var o;return n==="hover"?o=e.itemInteraction.hover.dataKey:o=e.itemInteraction.click.dataKey,o==null&&a!=null?[e.tooltipItemPayloads[0]]:e.tooltipItemPayloads.filter(u=>{var s;return((s=u.settings)===null||s===void 0?void 0:s.dataKey)===o})},Cu=e=>e.options.tooltipPayloadSearcher,Io=e=>e.tooltip;function G2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function K2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?G2(Object(n),!0).forEach(function(a){I9(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):G2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function I9(e,t,n){return(t=q9(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function q9(e){var t=H9(e,"string");return typeof t=="symbol"?t:t+""}function H9(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Y9(e,t){return e??t}var eC=(e,t,n,a,o,u,s)=>{if(!(t==null||u==null)){var{chartData:f,computedData:d,dataStartIndex:h,dataEndIndex:p}=n,g=[];return e.reduce((y,b)=>{var E,{dataDefinedOnItem:S,settings:w}=b,j=Y9(S,f),M=Array.isArray(j)?PO(j,h,p):j,k=(E=w?.dataKey)!==null&&E!==void 0?E:a,P=w?.nameKey,D;if(a&&Array.isArray(M)&&!Array.isArray(M[0])&&s==="axis"?D=ZA(M,a,o):D=u(M,t,d,P),Array.isArray(D))D.forEach(Y=>{var Q=K2(K2({},w),{},{name:Y.name,unit:Y.unit,color:void 0,fill:void 0});y.push(AS({tooltipEntrySettings:Q,dataKey:Y.dataKey,payload:Y.payload,value:Wt(Y.payload,Y.dataKey),name:Y.name}))});else{var L;y.push(AS({tooltipEntrySettings:w,dataKey:k,payload:D,value:Wt(D,k),name:(L=Wt(D,P))!==null&&L!==void 0?L:w?.name}))}return y},g)}},O0=G([Ot,rt,cj,l0,At],Dj),G9=G([e=>e.graphicalItems.cartesianItems,e=>e.graphicalItems.polarItems],(e,t)=>[...e,...t]),K9=G([At,Lo],sj),Mu=G([G9,Ot,K9],dj,{memoizeOptions:{resultEqualityCheck:Yf}}),X9=G([Mu],e=>e.filter(h0)),V9=G([Mu],mj,{memoizeOptions:{resultEqualityCheck:Yf}}),qo=G([V9,Ua],gj),Z9=G([X9,Ua,Ot],oj),T0=G([qo,Ot,Mu],vj),tC=G([Ot],g0),Q9=G([Ot],e=>e.allowDataOverflow),nC=G([tC,Q9],LT),F9=G([Mu],e=>e.filter(h0)),W9=G([Z9,F9,Uf],bj),J9=G([W9,Ua,At,nC],xj),e$=G([Mu],pj),t$=G([qo,Ot,e$,v0,At],Ej,{memoizeOptions:{resultEqualityCheck:Hf}}),n$=G([Aj,At,Lo],Uo),r$=G([n$,At],jj),a$=G([Oj,At,Lo],Uo),i$=G([a$,At],Cj),o$=G([Tj,At,Lo],Uo),l$=G([o$,At],Mj),u$=G([r$,l$,i$],ef),c$=G([Ot,tC,nC,J9,t$,u$,rt,At],kj),rC=G([Ot,rt,qo,T0,Uf,At,c$],_j),s$=G([rC,Ot,O0],zj),f$=G([Ot,rC,s$,At],Pj),aC=e=>{var t=At(e),n=Lo(e),a=!1;return ju(e,t,n,a)},iC=G([Ot,aC],Bf),oC=G([Ot,O0,f$,iC],b0),d$=G([rt,T0,Ot,At],Uj),h$=G([rt,T0,Ot,At],Bj),p$=(e,t,n,a,o,u,s,f)=>{if(t){var{type:d}=t,h=Ra(e,f);if(a){var p=n==="scaleBand"&&a.bandwidth?a.bandwidth()/2:2,g=d==="category"&&a.bandwidth?a.bandwidth()/p:0;return g=f==="angleAxis"&&o!=null&&o?.length>=2?$n(o[0]-o[1])*2*g:g,h&&s?s.map((y,b)=>({coordinate:a(y)+g,value:y,index:b,offset:g})):a.domain().map((y,b)=>({coordinate:a(y)+g,value:u?u[y]:y,index:b,offset:g}))}}},na=G([rt,Ot,O0,oC,aC,d$,h$,At],p$),j0=G([Yj,Gj,C9],(e,t,n)=>Kj(n.shared,e,t)),lC=e=>e.tooltip.settings.trigger,C0=e=>e.tooltip.settings.defaultIndex,Vf=G([Io,j0,lC,C0],Fj),hu=G([Vf,qo],A0),uC=G([na,hu],Xj),m$=G([Vf],e=>{if(e)return e.dataKey}),cC=G([Io,j0,lC,C0],Jj),g$=G([Fr,Wr,rt,qt,na,C0,cC,Cu],Wj),v$=G([Vf,g$],(e,t)=>e!=null&&e.coordinate?e.coordinate:t),y$=G([Vf],e=>e.active),b$=G([cC,hu,Ua,ij,uC,Cu,j0],eC),x$=G([b$],e=>{if(e!=null){var t=e.map(n=>n.payload).filter(n=>n!=null);return Array.from(new Set(t))}});function X2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function V2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?X2(Object(n),!0).forEach(function(a){w$(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):X2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function w$(e,t,n){return(t=S$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function S$(e){var t=E$(e,"string");return typeof t=="symbol"?t:t+""}function E$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var A$=()=>ve(Ot),O$=()=>{var e=A$(),t=ve(na),n=ve(oC);return yg(V2(V2({},e),{},{scale:n}),t)},T$=()=>ve(l0),M0=(e,t)=>t,sC=(e,t,n)=>n,k0=(e,t,n,a)=>a,j$=G(na,e=>wf(e,t=>t.coordinate)),_0=G([Io,M0,sC,k0],Fj),fC=G([_0,qo],A0),C$=(e,t,n)=>{if(t!=null){var a=Io(e);return t==="axis"?n==="hover"?a.axisInteraction.hover.dataKey:a.axisInteraction.click.dataKey:n==="hover"?a.itemInteraction.hover.dataKey:a.itemInteraction.click.dataKey}},dC=G([Io,M0,sC,k0],Jj),tf=G([Fr,Wr,rt,qt,na,k0,dC,Cu],Wj),M$=G([_0,tf],(e,t)=>{var n;return(n=e.coordinate)!==null&&n!==void 0?n:t}),hC=G(na,fC,Xj),k$=G([dC,fC,Ua,ij,hC,Cu,M0],eC),_$=G([_0],e=>({isActive:e.active,activeIndex:e.index})),D$=(e,t,n,a,o,u,s,f)=>{if(!(!e||!t||!a||!o||!u)){var d=z8(e.chartX,e.chartY,t,n,f);if(d){var h=N8(d,t),p=E8(h,s,u,a,o),g=P8(t,u,p,d);return{activeIndex:String(p),activeCoordinate:g}}}};function $g(){return $g=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},$g.apply(null,arguments)}function Z2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function cs(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Z2(Object(n),!0).forEach(function(a){z$(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Z2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function z$(e,t,n){return(t=P$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function P$(e){var t=N$(e,"string");return typeof t=="symbol"?t:t+""}function N$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function R$(e){var{coordinate:t,payload:n,index:a,offset:o,tooltipAxisBandSize:u,layout:s,cursor:f,tooltipEventType:d,chartName:h}=e,p=t,g=n,y=a;if(!f||!p||h!=="ScatterChart"&&d!=="axis")return null;var b,E;if(h==="ScatterChart")b=p,E=HN;else if(h==="BarChart")b=YN(s,p,o,u),E=OR;else if(s==="radial"){var{cx:S,cy:w,radius:j,startAngle:M,endAngle:k}=eT(p);b={cx:S,cy:w,startAngle:M,endAngle:k,innerRadius:j,outerRadius:j},E=MR}else b={points:kR(s,p,o)},E=VO;var P=typeof f=="object"&&"className"in f?f.className:void 0,D=cs(cs(cs(cs({stroke:"#ccc",pointerEvents:"none"},o),b),vf(f)),{},{payload:g,payloadIndex:y,className:nt("recharts-tooltip-cursor",P)});return x.isValidElement(f)?x.cloneElement(f,D):x.createElement(E,D)}function L$(e){var t=O$(),n=HO(),a=Pv(),o=T$();return x.createElement(R$,$g({},e,{coordinate:e.coordinate,index:e.index,payload:e.payload,offset:n,layout:a,tooltipAxisBandSize:t,chartName:o}))}var pC=x.createContext(null),$$=()=>x.useContext(pC),Bm={exports:{}},Q2;function U$(){return Q2||(Q2=1,(function(e){var t=Object.prototype.hasOwnProperty,n="~";function a(){}Object.create&&(a.prototype=Object.create(null),new a().__proto__||(n=!1));function o(d,h,p){this.fn=d,this.context=h,this.once=p||!1}function u(d,h,p,g,y){if(typeof p!="function")throw new TypeError("The listener must be a function");var b=new o(p,g||d,y),E=n?n+h:h;return d._events[E]?d._events[E].fn?d._events[E]=[d._events[E],b]:d._events[E].push(b):(d._events[E]=b,d._eventsCount++),d}function s(d,h){--d._eventsCount===0?d._events=new a:delete d._events[h]}function f(){this._events=new a,this._eventsCount=0}f.prototype.eventNames=function(){var h=[],p,g;if(this._eventsCount===0)return h;for(g in p=this._events)t.call(p,g)&&h.push(n?g.slice(1):g);return Object.getOwnPropertySymbols?h.concat(Object.getOwnPropertySymbols(p)):h},f.prototype.listeners=function(h){var p=n?n+h:h,g=this._events[p];if(!g)return[];if(g.fn)return[g.fn];for(var y=0,b=g.length,E=new Array(b);y<b;y++)E[y]=g[y].fn;return E},f.prototype.listenerCount=function(h){var p=n?n+h:h,g=this._events[p];return g?g.fn?1:g.length:0},f.prototype.emit=function(h,p,g,y,b,E){var S=n?n+h:h;if(!this._events[S])return!1;var w=this._events[S],j=arguments.length,M,k;if(w.fn){switch(w.once&&this.removeListener(h,w.fn,void 0,!0),j){case 1:return w.fn.call(w.context),!0;case 2:return w.fn.call(w.context,p),!0;case 3:return w.fn.call(w.context,p,g),!0;case 4:return w.fn.call(w.context,p,g,y),!0;case 5:return w.fn.call(w.context,p,g,y,b),!0;case 6:return w.fn.call(w.context,p,g,y,b,E),!0}for(k=1,M=new Array(j-1);k<j;k++)M[k-1]=arguments[k];w.fn.apply(w.context,M)}else{var P=w.length,D;for(k=0;k<P;k++)switch(w[k].once&&this.removeListener(h,w[k].fn,void 0,!0),j){case 1:w[k].fn.call(w[k].context);break;case 2:w[k].fn.call(w[k].context,p);break;case 3:w[k].fn.call(w[k].context,p,g);break;case 4:w[k].fn.call(w[k].context,p,g,y);break;default:if(!M)for(D=1,M=new Array(j-1);D<j;D++)M[D-1]=arguments[D];w[k].fn.apply(w[k].context,M)}}return!0},f.prototype.on=function(h,p,g){return u(this,h,p,g,!1)},f.prototype.once=function(h,p,g){return u(this,h,p,g,!0)},f.prototype.removeListener=function(h,p,g,y){var b=n?n+h:h;if(!this._events[b])return this;if(!p)return s(this,b),this;var E=this._events[b];if(E.fn)E.fn===p&&(!y||E.once)&&(!g||E.context===g)&&s(this,b);else{for(var S=0,w=[],j=E.length;S<j;S++)(E[S].fn!==p||y&&!E[S].once||g&&E[S].context!==g)&&w.push(E[S]);w.length?this._events[b]=w.length===1?w[0]:w:s(this,b)}return this},f.prototype.removeAllListeners=function(h){var p;return h?(p=n?n+h:h,this._events[p]&&s(this,p)):(this._events=new a,this._eventsCount=0),this},f.prototype.off=f.prototype.removeListener,f.prototype.addListener=f.prototype.on,f.prefixed=n,f.EventEmitter=f,e.exports=f})(Bm)),Bm.exports}var B$=U$();const I$=wi(B$);var pu=new I$,Ug="recharts.syncEvent.tooltip",F2="recharts.syncEvent.brush";function q$(e,t){if(t){var n=Number.parseInt(t,10);if(!nr(n))return e?.[n]}}var H$={chartName:"",tooltipPayloadSearcher:void 0,eventEmitter:void 0,defaultTooltipEventType:"axis"},mC=On({name:"options",initialState:H$,reducers:{createEventEmitter:e=>{e.eventEmitter==null&&(e.eventEmitter=Symbol("rechartsEventEmitter"))}}}),Y$=mC.reducer,{createEventEmitter:G$}=mC.actions;function K$(e){return e.tooltip.syncInteraction}var X$={chartData:void 0,computedData:void 0,dataStartIndex:0,dataEndIndex:0},gC=On({name:"chartData",initialState:X$,reducers:{setChartData(e,t){if(e.chartData=t.payload,t.payload==null){e.dataStartIndex=0,e.dataEndIndex=0;return}t.payload.length>0&&e.dataEndIndex!==t.payload.length-1&&(e.dataEndIndex=t.payload.length-1)},setComputedData(e,t){e.computedData=t.payload},setDataStartEndIndexes(e,t){var{startIndex:n,endIndex:a}=t.payload;n!=null&&(e.dataStartIndex=n),a!=null&&(e.dataEndIndex=a)}}}),{setChartData:W2,setDataStartEndIndexes:V$,setComputedData:XG}=gC.actions,Z$=gC.reducer,Q$=["x","y"];function J2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function mo(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?J2(Object(n),!0).forEach(function(a){F$(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):J2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function F$(e,t,n){return(t=W$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function W$(e){var t=J$(e,"string");return typeof t=="symbol"?t:t+""}function J$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function eU(e,t){if(e==null)return{};var n,a,o=tU(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function tU(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var vC=()=>{};function nU(){var e=ve(u0),t=ve(c0),n=Vt(),a=ve(WT),o=ve(na),u=Pv(),s=kf(),f=ve(d=>d.rootProps.className);x.useEffect(()=>{if(e==null)return vC;var d=(h,p,g)=>{if(t!==g&&e===h){if(a==="index"){var y;if(s&&p!==null&&p!==void 0&&(y=p.payload)!==null&&y!==void 0&&y.coordinate&&p.payload.sourceViewBox){var b=p.payload.coordinate,{x:E,y:S}=b,w=eU(b,Q$),{x:j,y:M,width:k,height:P}=p.payload.sourceViewBox,D=mo(mo({},w),{},{x:s.x+(k?(E-j)/k:0)*s.width,y:s.y+(P?(S-M)/P:0)*s.height});n(mo(mo({},p),{},{payload:mo(mo({},p.payload),{},{coordinate:D})}))}else n(p);return}if(o!=null){var L;if(typeof a=="function"){var Y={activeTooltipIndex:p.payload.index==null?void 0:Number(p.payload.index),isTooltipActive:p.payload.active,activeIndex:p.payload.index==null?void 0:Number(p.payload.index),activeLabel:p.payload.label,activeDataKey:p.payload.dataKey,activeCoordinate:p.payload.coordinate},Q=a(o,Y);L=o[Q]}else a==="value"&&(L=o.find($=>String($.value)===p.payload.label));var{coordinate:W}=p.payload;if(L==null||p.payload.active===!1||W==null||s==null){n(Rg({active:!1,coordinate:void 0,dataKey:void 0,index:null,label:void 0,sourceViewBox:void 0}));return}var{x:le,y:te}=W,ae=Math.min(le,s.x+s.width),ue=Math.min(te,s.y+s.height),ge={x:u==="horizontal"?L.coordinate:ae,y:u==="horizontal"?ue:L.coordinate},ye=Rg({active:p.payload.active,coordinate:ge,dataKey:p.payload.dataKey,index:String(L.index),label:p.payload.label,sourceViewBox:p.payload.sourceViewBox});n(ye)}}};return pu.on(Ug,d),()=>{pu.off(Ug,d)}},[f,n,t,e,a,o,u,s])}function rU(){var e=ve(u0),t=ve(c0),n=Vt();x.useEffect(()=>{if(e==null)return vC;var a=(o,u,s)=>{t!==s&&e===o&&n(V$(u))};return pu.on(F2,a),()=>{pu.off(F2,a)}},[n,t,e])}function aU(){var e=Vt();x.useEffect(()=>{e(G$())},[e]),nU(),rU()}function iU(e,t,n,a,o,u){var s=ve(b=>C$(b,e,t)),f=ve(c0),d=ve(u0),h=ve(WT),p=ve(K$),g=p?.active,y=kf();x.useEffect(()=>{if(!g&&d!=null&&f!=null){var b=Rg({active:u,coordinate:n,dataKey:s,index:o,label:typeof a=="number"?String(a):a,sourceViewBox:y});pu.emit(Ug,d,b,f)}},[g,n,s,o,a,f,d,h,u,y])}function eE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function tE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?eE(Object(n),!0).forEach(function(a){oU(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):eE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function oU(e,t,n){return(t=lU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function lU(e){var t=uU(e,"string");return typeof t=="symbol"?t:t+""}function uU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function cU(e){return e.dataKey}function sU(e,t){return x.isValidElement(e)?x.cloneElement(e,t):typeof e=="function"?x.createElement(e,t):x.createElement(wN,t)}var nE=[],fU={allowEscapeViewBox:{x:!1,y:!1},animationDuration:400,animationEasing:"ease",axisId:0,contentStyle:{},cursor:!0,filterNull:!0,isAnimationActive:!zo.isSsr,itemSorter:"name",itemStyle:{},labelStyle:{},offset:10,reverseDirection:{x:!1,y:!1},separator:" : ",trigger:"hover",useTranslate3d:!1,wrapperStyle:{}};function dU(e){var t=Hn(e,fU),{active:n,allowEscapeViewBox:a,animationDuration:o,animationEasing:u,content:s,filterNull:f,isAnimationActive:d,offset:h,payloadUniqBy:p,position:g,reverseDirection:y,useTranslate3d:b,wrapperStyle:E,cursor:S,shared:w,trigger:j,defaultIndex:M,portal:k,axisId:P}=t,D=Vt(),L=typeof M=="number"?String(M):M;x.useEffect(()=>{D(D9({shared:w,trigger:j,axisId:P,active:n,defaultIndex:L}))},[D,w,j,P,n,L]);var Y=kf(),Q=XO(),W=j9(w),{activeIndex:le,isActive:te}=ve(Be=>_$(Be,W,j,L)),ae=ve(Be=>k$(Be,W,j,L)),ue=ve(Be=>hC(Be,W,j,L)),ge=ve(Be=>M$(Be,W,j,L)),ye=ae,$=$$(),X=n??te,[oe,fe]=pP([ye,X]),Se=W==="axis"?ue:void 0;iU(W,j,ge,Se,le,X);var Re=k??$;if(Re==null)return null;var Oe=ye??nE;X||(Oe=nE),f&&Oe.length&&(Oe=Bz(ye.filter(Be=>Be.value!=null&&(Be.hide!==!0||t.includeHidden)),p,cU));var je=Oe.length>0,qe=x.createElement(CN,{allowEscapeViewBox:a,animationDuration:o,animationEasing:u,isAnimationActive:d,active:X,coordinate:ge,hasPayload:je,offset:h,position:g,reverseDirection:y,useTranslate3d:b,viewBox:Y,wrapperStyle:E,lastBoundingBox:oe,innerRef:fe,hasPortalFromProps:!!k},sU(s,tE(tE({},t),{},{payload:Oe,label:Se,active:X,coordinate:ge,accessibilityLayer:Q})));return x.createElement(x.Fragment,null,p4.createPortal(qe,Re),X&&x.createElement(L$,{cursor:S,tooltipEventType:W,coordinate:ge,payload:ye,index:le}))}function hU(e,t,n){return(t=pU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function pU(e){var t=mU(e,"string");return typeof t=="symbol"?t:t+""}function mU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class gU{constructor(t){hU(this,"cache",new Map),this.maxSize=t}get(t){var n=this.cache.get(t);return n!==void 0&&(this.cache.delete(t),this.cache.set(t,n)),n}set(t,n){if(this.cache.has(t))this.cache.delete(t);else if(this.cache.size>=this.maxSize){var a=this.cache.keys().next().value;this.cache.delete(a)}this.cache.set(t,n)}clear(){this.cache.clear()}size(){return this.cache.size}}function rE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function vU(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?rE(Object(n),!0).forEach(function(a){yU(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):rE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function yU(e,t,n){return(t=bU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function bU(e){var t=xU(e,"string");return typeof t=="symbol"?t:t+""}function xU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var wU={cacheSize:2e3,enableCache:!0},yC=vU({},wU),aE=new gU(yC.cacheSize),SU={position:"absolute",top:"-20000px",left:0,padding:0,margin:0,border:"none",whiteSpace:"pre"},iE="recharts_measurement_span";function EU(e,t){var n=t.fontSize||"",a=t.fontFamily||"",o=t.fontWeight||"",u=t.fontStyle||"",s=t.letterSpacing||"",f=t.textTransform||"";return"".concat(e,"|").concat(n,"|").concat(a,"|").concat(o,"|").concat(u,"|").concat(s,"|").concat(f)}var oE=(e,t)=>{try{var n=document.getElementById(iE);n||(n=document.createElement("span"),n.setAttribute("id",iE),n.setAttribute("aria-hidden","true"),document.body.appendChild(n)),Object.assign(n.style,SU,t),n.textContent="".concat(e);var a=n.getBoundingClientRect();return{width:a.width,height:a.height}}catch{return{width:0,height:0}}},nu=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t==null||zo.isSsr)return{width:0,height:0};if(!yC.enableCache)return oE(t,n);var a=EU(t,n),o=aE.get(a);if(o)return o;var u=oE(t,n);return aE.set(a,u),u},lE=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,uE=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,AU=/^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,OU=/(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,bC={cm:96/2.54,mm:96/25.4,pt:96/72,pc:96/6,in:96,Q:96/(2.54*40),px:1},TU=Object.keys(bC),vo="NaN";function jU(e,t){return e*bC[t]}class ln{static parse(t){var n,[,a,o]=(n=OU.exec(t))!==null&&n!==void 0?n:[];return new ln(parseFloat(a),o??"")}constructor(t,n){this.num=t,this.unit=n,this.num=t,this.unit=n,nr(t)&&(this.unit=""),n!==""&&!AU.test(n)&&(this.num=NaN,this.unit=""),TU.includes(n)&&(this.num=jU(t,n),this.unit="px")}add(t){return this.unit!==t.unit?new ln(NaN,""):new ln(this.num+t.num,this.unit)}subtract(t){return this.unit!==t.unit?new ln(NaN,""):new ln(this.num-t.num,this.unit)}multiply(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new ln(NaN,""):new ln(this.num*t.num,this.unit||t.unit)}divide(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new ln(NaN,""):new ln(this.num/t.num,this.unit||t.unit)}toString(){return"".concat(this.num).concat(this.unit)}isNaN(){return nr(this.num)}}function xC(e){if(e.includes(vo))return vo;for(var t=e;t.includes("*")||t.includes("/");){var n,[,a,o,u]=(n=lE.exec(t))!==null&&n!==void 0?n:[],s=ln.parse(a??""),f=ln.parse(u??""),d=o==="*"?s.multiply(f):s.divide(f);if(d.isNaN())return vo;t=t.replace(lE,d.toString())}for(;t.includes("+")||/.-\d+(?:\.\d+)?/.test(t);){var h,[,p,g,y]=(h=uE.exec(t))!==null&&h!==void 0?h:[],b=ln.parse(p??""),E=ln.parse(y??""),S=g==="+"?b.add(E):b.subtract(E);if(S.isNaN())return vo;t=t.replace(uE,S.toString())}return t}var cE=/\(([^()]*)\)/;function CU(e){for(var t=e,n;(n=cE.exec(t))!=null;){var[,a]=n;t=t.replace(cE,xC(a))}return t}function MU(e){var t=e.replace(/\s+/g,"");return t=CU(t),t=xC(t),t}function kU(e){try{return MU(e)}catch{return vo}}function Im(e){var t=kU(e.slice(5,-1));return t===vo?"":t}var _U=["x","y","lineHeight","capHeight","scaleToFit","textAnchor","verticalAnchor","fill"],DU=["dx","dy","angle","className","breakAll"];function Bg(){return Bg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Bg.apply(null,arguments)}function sE(e,t){if(e==null)return{};var n,a,o=zU(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function zU(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var wC=/[ \f\n\r\t\v\u2028\u2029]+/,SC=e=>{var{children:t,breakAll:n,style:a}=e;try{var o=[];_t(t)||(n?o=t.toString().split(""):o=t.toString().split(wC));var u=o.map(f=>({word:f,width:nu(f,a).width})),s=n?0:nu(" ",a).width;return{wordsWithComputedWidth:u,spaceWidth:s}}catch{return null}},PU=(e,t,n,a,o)=>{var{maxLines:u,children:s,style:f,breakAll:d}=e,h=we(u),p=s,g=function(){var te=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];return te.reduce((ae,ue)=>{var{word:ge,width:ye}=ue,$=ae[ae.length-1];if($&&(a==null||o||$.width+ye+n<Number(a)))$.words.push(ge),$.width+=ye+n;else{var X={words:[ge],width:ye};ae.push(X)}return ae},[])},y=g(t),b=le=>le.reduce((te,ae)=>te.width>ae.width?te:ae);if(!h||o)return y;var E=y.length>u||b(y).width>Number(a);if(!E)return y;for(var S="…",w=le=>{var te=p.slice(0,le),ae=SC({breakAll:d,style:f,children:te+S}).wordsWithComputedWidth,ue=g(ae),ge=ue.length>u||b(ue).width>Number(a);return[ge,ue]},j=0,M=p.length-1,k=0,P;j<=M&&k<=p.length-1;){var D=Math.floor((j+M)/2),L=D-1,[Y,Q]=w(L),[W]=w(D);if(!Y&&!W&&(j=D+1),Y&&W&&(M=D-1),!Y&&W){P=Q;break}k++}return P||y},fE=e=>{var t=_t(e)?[]:e.toString().split(wC);return[{words:t}]},NU=e=>{var{width:t,scaleToFit:n,children:a,style:o,breakAll:u,maxLines:s}=e;if((t||n)&&!zo.isSsr){var f,d,h=SC({breakAll:u,children:a,style:o});if(h){var{wordsWithComputedWidth:p,spaceWidth:g}=h;f=p,d=g}else return fE(a);return PU({breakAll:u,children:a,maxLines:s,style:o},f,d,t,n)}return fE(a)},dE="#808080",D0=x.forwardRef((e,t)=>{var{x:n=0,y:a=0,lineHeight:o="1em",capHeight:u="0.71em",scaleToFit:s=!1,textAnchor:f="start",verticalAnchor:d="end",fill:h=dE}=e,p=sE(e,_U),g=x.useMemo(()=>NU({breakAll:p.breakAll,children:p.children,maxLines:p.maxLines,scaleToFit:s,style:p.style,width:p.width}),[p.breakAll,p.children,p.maxLines,s,p.style,p.width]),{dx:y,dy:b,angle:E,className:S,breakAll:w}=p,j=sE(p,DU);if(!mr(n)||!mr(a)||g.length===0)return null;var M=n+(we(y)?y:0),k=a+(we(b)?b:0),P;switch(d){case"start":P=Im("calc(".concat(u,")"));break;case"middle":P=Im("calc(".concat((g.length-1)/2," * -").concat(o," + (").concat(u," / 2))"));break;default:P=Im("calc(".concat(g.length-1," * -").concat(o,")"));break}var D=[];if(s){var L=g[0].width,{width:Y}=p;D.push("scale(".concat(we(Y)?Y/L:1,")"))}return E&&D.push("rotate(".concat(E,", ").concat(M,", ").concat(k,")")),D.length&&(j.transform=D.join(" ")),x.createElement("text",Bg({},Bn(j),{ref:t,x:M,y:k,className:nt("recharts-text",S),textAnchor:f,fill:h.includes("url")?dE:h}),g.map((Q,W)=>{var le=Q.words.join(w?"":" ");return x.createElement("tspan",{x:M,dy:W===0?P:o,key:"".concat(le,"-").concat(W)},le)}))});D0.displayName="Text";var RU=["labelRef"];function LU(e,t){if(e==null)return{};var n,a,o=$U(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function $U(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function hE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function pt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?hE(Object(n),!0).forEach(function(a){UU(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):hE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function UU(e,t,n){return(t=BU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function BU(e){var t=IU(e,"string");return typeof t=="symbol"?t:t+""}function IU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Lr(){return Lr=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Lr.apply(null,arguments)}var EC=x.createContext(null),qU=e=>{var{x:t,y:n,width:a,height:o,children:u}=e,s=x.useMemo(()=>({x:t,y:n,width:a,height:o}),[t,n,a,o]);return x.createElement(EC.Provider,{value:s},u)},AC=()=>{var e=x.useContext(EC),t=kf();return e||t},HU=x.createContext(null),YU=()=>{var e=x.useContext(HU),t=ve(rj);return e||t},GU=e=>{var{value:t,formatter:n}=e,a=_t(e.children)?t:e.children;return typeof n=="function"?n(a):a},z0=e=>e!=null&&typeof e=="function",KU=(e,t)=>{var n=$n(t-e),a=Math.min(Math.abs(t-e),360);return n*a},XU=(e,t,n,a,o)=>{var{offset:u,className:s}=e,{cx:f,cy:d,innerRadius:h,outerRadius:p,startAngle:g,endAngle:y,clockWise:b}=o,E=(h+p)/2,S=KU(g,y),w=S>=0?1:-1,j,M;switch(t){case"insideStart":j=g+w*u,M=b;break;case"insideEnd":j=y-w*u,M=!b;break;case"end":j=y+w*u,M=b;break;default:throw new Error("Unsupported position ".concat(t))}M=S<=0?M:!M;var k=It(f,d,E,j),P=It(f,d,E,j+(M?1:-1)*359),D="M".concat(k.x,",").concat(k.y,`
    A`).concat(E,",").concat(E,",0,1,").concat(M?0:1,`,
    `).concat(P.x,",").concat(P.y),L=_t(e.id)?au("recharts-radial-line-"):e.id;return x.createElement("text",Lr({},a,{dominantBaseline:"central",className:nt("recharts-radial-bar-label",s)}),x.createElement("defs",null,x.createElement("path",{id:L,d:D})),x.createElement("textPath",{xlinkHref:"#".concat(L)},n))},VU=(e,t,n)=>{var{cx:a,cy:o,innerRadius:u,outerRadius:s,startAngle:f,endAngle:d}=e,h=(f+d)/2;if(n==="outside"){var{x:p,y:g}=It(a,o,s+t,h);return{x:p,y:g,textAnchor:p>=a?"start":"end",verticalAnchor:"middle"}}if(n==="center")return{x:a,y:o,textAnchor:"middle",verticalAnchor:"middle"};if(n==="centerTop")return{x:a,y:o,textAnchor:"middle",verticalAnchor:"start"};if(n==="centerBottom")return{x:a,y:o,textAnchor:"middle",verticalAnchor:"end"};var y=(u+s)/2,{x:b,y:E}=It(a,o,y,h);return{x:b,y:E,textAnchor:"middle",verticalAnchor:"middle"}},OC=e=>"cx"in e&&we(e.cx),ZU=(e,t)=>{var{parentViewBox:n,offset:a,position:o}=e,u;n!=null&&!OC(n)&&(u=n);var{x:s,y:f,width:d,height:h}=t,p=h>=0?1:-1,g=p*a,y=p>0?"end":"start",b=p>0?"start":"end",E=d>=0?1:-1,S=E*a,w=E>0?"end":"start",j=E>0?"start":"end";if(o==="top"){var M={x:s+d/2,y:f-p*a,textAnchor:"middle",verticalAnchor:y};return pt(pt({},M),u?{height:Math.max(f-u.y,0),width:d}:{})}if(o==="bottom"){var k={x:s+d/2,y:f+h+g,textAnchor:"middle",verticalAnchor:b};return pt(pt({},k),u?{height:Math.max(u.y+u.height-(f+h),0),width:d}:{})}if(o==="left"){var P={x:s-S,y:f+h/2,textAnchor:w,verticalAnchor:"middle"};return pt(pt({},P),u?{width:Math.max(P.x-u.x,0),height:h}:{})}if(o==="right"){var D={x:s+d+S,y:f+h/2,textAnchor:j,verticalAnchor:"middle"};return pt(pt({},D),u?{width:Math.max(u.x+u.width-D.x,0),height:h}:{})}var L=u?{width:d,height:h}:{};return o==="insideLeft"?pt({x:s+S,y:f+h/2,textAnchor:j,verticalAnchor:"middle"},L):o==="insideRight"?pt({x:s+d-S,y:f+h/2,textAnchor:w,verticalAnchor:"middle"},L):o==="insideTop"?pt({x:s+d/2,y:f+g,textAnchor:"middle",verticalAnchor:b},L):o==="insideBottom"?pt({x:s+d/2,y:f+h-g,textAnchor:"middle",verticalAnchor:y},L):o==="insideTopLeft"?pt({x:s+S,y:f+g,textAnchor:j,verticalAnchor:b},L):o==="insideTopRight"?pt({x:s+d-S,y:f+g,textAnchor:w,verticalAnchor:b},L):o==="insideBottomLeft"?pt({x:s+S,y:f+h-g,textAnchor:j,verticalAnchor:y},L):o==="insideBottomRight"?pt({x:s+d-S,y:f+h-g,textAnchor:w,verticalAnchor:y},L):o&&typeof o=="object"&&(we(o.x)||Kr(o.x))&&(we(o.y)||Kr(o.y))?pt({x:s+Pa(o.x,d),y:f+Pa(o.y,h),textAnchor:"end",verticalAnchor:"end"},L):pt({x:s+d/2,y:f+h/2,textAnchor:"middle",verticalAnchor:"middle"},L)},QU={offset:5};function Ma(e){var t=Hn(e,QU),{viewBox:n,position:a,value:o,children:u,content:s,className:f="",textBreakAll:d,labelRef:h}=t,p=YU(),g=AC(),y=a==="center"?g:p??g,b=n||y;if(!b||_t(o)&&_t(u)&&!x.isValidElement(s)&&typeof s!="function")return null;var E=pt(pt({},t),{},{viewBox:b});if(x.isValidElement(s)){var{labelRef:S}=E,w=LU(E,RU);return x.cloneElement(s,w)}var j;if(typeof s=="function"){if(j=x.createElement(s,E),x.isValidElement(j))return j}else j=GU(t);var M=OC(b),k=Bn(t);if(M&&(a==="insideStart"||a==="insideEnd"||a==="end"))return XU(t,a,j,k,b);var P=M?VU(b,t.offset,t.position):ZU(t,b);return x.createElement(D0,Lr({ref:h,className:nt("recharts-label",f)},k,P,{breakAll:d}),j)}Ma.displayName="Label";var FU=(e,t,n)=>{if(!e)return null;var a={viewBox:t,labelRef:n};return e===!0?x.createElement(Ma,Lr({key:"label-implicit"},a)):mr(e)?x.createElement(Ma,Lr({key:"label-implicit",value:e},a)):x.isValidElement(e)?e.type===Ma?x.cloneElement(e,pt({key:"label-implicit"},a)):x.createElement(Ma,Lr({key:"label-implicit",content:e},a)):z0(e)?x.createElement(Ma,Lr({key:"label-implicit",content:e},a)):e&&typeof e=="object"?x.createElement(Ma,Lr({},e,{key:"label-implicit"},a)):null};function WU(e){var{label:t,labelRef:n}=e,a=AC();return FU(t,a,n)||null}var qm={},Hm={},pE;function JU(){return pE||(pE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n[n.length-1]}e.last=t})(Hm)),Hm}var Ym={},mE;function eB(){return mE||(mE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Array.isArray(n)?n:Array.from(n)}e.toArray=t})(Ym)),Ym}var gE;function tB(){return gE||(gE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=JU(),n=eB(),a=Av();function o(u){if(a.isArrayLike(u))return t.last(n.toArray(u))}e.last=o})(qm)),qm}var Gm,vE;function nB(){return vE||(vE=1,Gm=tB().last),Gm}var rB=nB();const aB=wi(rB);var iB=["valueAccessor"],oB=["dataKey","clockWise","id","textBreakAll"];function nf(){return nf=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},nf.apply(null,arguments)}function yE(e,t){if(e==null)return{};var n,a,o=lB(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function lB(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var uB=e=>Array.isArray(e.value)?aB(e.value):e.value,TC=x.createContext(void 0),cB=TC.Provider,jC=x.createContext(void 0);jC.Provider;function sB(){return x.useContext(TC)}function fB(){return x.useContext(jC)}function As(e){var{valueAccessor:t=uB}=e,n=yE(e,iB),{dataKey:a,clockWise:o,id:u,textBreakAll:s}=n,f=yE(n,oB),d=sB(),h=fB(),p=d||h;return!p||!p.length?null:x.createElement(Do,{className:"recharts-label-list"},p.map((g,y)=>{var b,E=_t(a)?t(g,y):Wt(g&&g.payload,a),S=_t(u)?{}:{id:"".concat(u,"-").concat(y)};return x.createElement(Ma,nf({key:"label-".concat(y)},Bn(g),f,S,{fill:(b=n.fill)!==null&&b!==void 0?b:g.fill,parentViewBox:g.parentViewBox,value:E,textBreakAll:s,viewBox:g.viewBox,index:y}))}))}As.displayName="LabelList";function dB(e){var{label:t}=e;return t?t===!0?x.createElement(As,{key:"labelList-implicit"}):x.isValidElement(t)||z0(t)?x.createElement(As,{key:"labelList-implicit",content:t}):typeof t=="object"?x.createElement(As,nf({key:"labelList-implicit"},t,{type:String(t.type)})):null:null}function Ig(){return Ig=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Ig.apply(null,arguments)}var CC=e=>{var{cx:t,cy:n,r:a,className:o}=e,u=nt("recharts-dot",o);return t===+t&&n===+n&&a===+a?x.createElement("circle",Ig({},pr(e),Ev(e),{className:u,cx:t,cy:n,r:a})):null},hB={radiusAxis:{},angleAxis:{}},MC=On({name:"polarAxis",initialState:hB,reducers:{addRadiusAxis(e,t){e.radiusAxis[t.payload.id]=t.payload},removeRadiusAxis(e,t){delete e.radiusAxis[t.payload.id]},addAngleAxis(e,t){e.angleAxis[t.payload.id]=t.payload},removeAngleAxis(e,t){delete e.angleAxis[t.payload.id]}}}),{addRadiusAxis:VG,removeRadiusAxis:ZG,addAngleAxis:QG,removeAngleAxis:FG}=MC.actions,pB=MC.reducer,kC=e=>e&&typeof e=="object"&&"clipDot"in e?!!e.clipDot:!0;function mB(e){var{fn:t,args:n}=e,a=Vt(),o=Tn();return x.useLayoutEffect(()=>{if(!o){var u=t(n);return a(k9(u)),()=>{a(_9(u))}}},[t,n,a,o]),null}var gB=()=>{};function vB(e){var{legendPayload:t}=e,n=Vt(),a=Tn();return x.useLayoutEffect(()=>a?gB:(n(pN(t)),()=>{n(mN(t))}),[n,a,t]),null}var Km,yB=()=>{var[e]=x.useState(()=>au("uid-"));return e},bB=(Km=xk.useId)!==null&&Km!==void 0?Km:yB;function xB(e,t){var n=bB();return t||(e?"".concat(e,"-").concat(n):n)}var wB=x.createContext(void 0),SB=e=>{var{id:t,type:n,children:a}=e,o=xB("recharts-".concat(n),t);return x.createElement(wB.Provider,{value:o},a(o))},EB={cartesianItems:[],polarItems:[]},_C=On({name:"graphicalItems",initialState:EB,reducers:{addCartesianGraphicalItem:{reducer(e,t){e.cartesianItems.push(t.payload)},prepare:Qt()},replaceCartesianGraphicalItem:{reducer(e,t){var{prev:n,next:a}=t.payload,o=qr(e).cartesianItems.indexOf(n);o>-1&&(e.cartesianItems[o]=a)},prepare:Qt()},removeCartesianGraphicalItem:{reducer(e,t){var n=qr(e).cartesianItems.indexOf(t.payload);n>-1&&e.cartesianItems.splice(n,1)},prepare:Qt()},addPolarGraphicalItem:{reducer(e,t){e.polarItems.push(t.payload)},prepare:Qt()},removePolarGraphicalItem:{reducer(e,t){var n=qr(e).polarItems.indexOf(t.payload);n>-1&&e.polarItems.splice(n,1)},prepare:Qt()}}}),{addCartesianGraphicalItem:AB,replaceCartesianGraphicalItem:OB,removeCartesianGraphicalItem:TB,addPolarGraphicalItem:WG,removePolarGraphicalItem:JG}=_C.actions,jB=_C.reducer;function CB(e){var t=Vt(),n=x.useRef(null);return x.useLayoutEffect(()=>{n.current===null?t(AB(e)):n.current!==e&&t(OB({prev:n.current,next:e})),n.current=e},[t,e]),x.useLayoutEffect(()=>()=>{n.current&&(t(TB(n.current)),n.current=null)},[t]),null}function bE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function xE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?bE(Object(n),!0).forEach(function(a){MB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):bE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function MB(e,t,n){return(t=kB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function kB(e){var t=_B(e,"string");return typeof t=="symbol"?t:t+""}function _B(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var DB={xAxis:{},yAxis:{},zAxis:{}},DC=On({name:"cartesianAxis",initialState:DB,reducers:{addXAxis:{reducer(e,t){e.xAxis[t.payload.id]=t.payload},prepare:Qt()},removeXAxis:{reducer(e,t){delete e.xAxis[t.payload.id]},prepare:Qt()},addYAxis:{reducer(e,t){e.yAxis[t.payload.id]=t.payload},prepare:Qt()},removeYAxis:{reducer(e,t){delete e.yAxis[t.payload.id]},prepare:Qt()},addZAxis:{reducer(e,t){e.zAxis[t.payload.id]=t.payload},prepare:Qt()},removeZAxis:{reducer(e,t){delete e.zAxis[t.payload.id]},prepare:Qt()},updateYAxisWidth(e,t){var{id:n,width:a}=t.payload,o=e.yAxis[n];if(o){var u=o.widthHistory||[];if(u.length===3&&u[0]===u[2]&&a===u[1]&&a!==o.width&&Math.abs(a-u[0])<=1)return;var s=[...u,a].slice(-3);e.yAxis[n]=xE(xE({},e.yAxis[n]),{},{width:a,widthHistory:s})}}}}),{addXAxis:zB,removeXAxis:PB,addYAxis:NB,removeYAxis:RB,addZAxis:eK,removeZAxis:tK,updateYAxisWidth:LB}=DC.actions,$B=DC.reducer,UB=G([qt],e=>{if(e)return{top:e.top,bottom:e.bottom,left:e.left,right:e.right}}),BB=G([UB,Fr,Wr],(e,t,n)=>{if(!(!e||t==null||n==null))return{x:e.left,y:e.top,width:Math.max(0,t-e.left-e.right),height:Math.max(0,n-e.top-e.bottom)}}),P0=()=>ve(BB),IB=()=>ve(x$);function wE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function SE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?wE(Object(n),!0).forEach(function(a){qB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):wE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function qB(e,t,n){return(t=HB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function HB(e){var t=YB(e,"string");return typeof t=="symbol"?t:t+""}function YB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var GB=e=>{var{point:t,childIndex:n,mainColor:a,activeDot:o,dataKey:u}=e;if(o===!1||t.x==null||t.y==null)return null;var s=SE(SE({index:n,dataKey:u,cx:t.x,cy:t.y,r:4,fill:a??"none",strokeWidth:2,stroke:"#fff",payload:t.payload,value:t.value},vf(o)),Ev(o)),f;return x.isValidElement(o)?f=x.cloneElement(o,s):typeof o=="function"?f=o(s):f=x.createElement(CC,s),x.createElement(Do,{className:"recharts-active-dot"},f)};function KB(e){var{points:t,mainColor:n,activeDot:a,itemDataKey:o}=e,u=ve(hu),s=IB();if(t==null||s==null)return null;var f=t.find(d=>s.includes(d.payload));return _t(f)?null:GB({point:f,childIndex:Number(u),mainColor:n,dataKey:o,activeDot:a})}var XB={},zC=On({name:"errorBars",initialState:XB,reducers:{addErrorBar:(e,t)=>{var{itemId:n,errorBar:a}=t.payload;e[n]||(e[n]=[]),e[n].push(a)},replaceErrorBar:(e,t)=>{var{itemId:n,prev:a,next:o}=t.payload;e[n]&&(e[n]=e[n].map(u=>u.dataKey===a.dataKey&&u.direction===a.direction?o:u))},removeErrorBar:(e,t)=>{var{itemId:n,errorBar:a}=t.payload;e[n]&&(e[n]=e[n].filter(o=>o.dataKey!==a.dataKey||o.direction!==a.direction))}}}),{addErrorBar:nK,replaceErrorBar:rK,removeErrorBar:aK}=zC.actions,VB=zC.reducer,ZB=["children"];function QB(e,t){if(e==null)return{};var n,a,o=FB(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function FB(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var WB={data:[],xAxisId:"xAxis-0",yAxisId:"yAxis-0",dataPointFormatter:()=>({x:0,y:0,value:0}),errorBarOffset:0},JB=x.createContext(WB);function eI(e){var{children:t}=e,n=QB(e,ZB);return x.createElement(JB.Provider,{value:n},t)}function PC(e,t){var n,a,o=ve(h=>ea(h,e)),u=ve(h=>ta(h,t)),s=(n=o?.allowDataOverflow)!==null&&n!==void 0?n:yn.allowDataOverflow,f=(a=u?.allowDataOverflow)!==null&&a!==void 0?a:bn.allowDataOverflow,d=s||f;return{needClip:d,needClipX:s,needClipY:f}}function tI(e){var{xAxisId:t,yAxisId:n,clipPathId:a}=e,o=P0(),{needClipX:u,needClipY:s,needClip:f}=PC(t,n);if(!f)return null;var{x:d,y:h,width:p,height:g}=o;return x.createElement("clipPath",{id:"clipPath-".concat(a)},x.createElement("rect",{x:u?d:d-p/2,y:s?h:h-g/2,width:u?p:p*2,height:s?g:g*2}))}var nI=e=>{var{chartData:t}=e,n=Vt(),a=Tn();return x.useEffect(()=>a?()=>{}:(n(W2(t)),()=>{n(W2(void 0))}),[t,n,a]),null},EE={x:0,y:0,width:0,height:0,padding:{top:0,right:0,bottom:0,left:0}},NC=On({name:"brush",initialState:EE,reducers:{setBrushSettings(e,t){return t.payload==null?EE:t.payload}}}),{setBrushSettings:iK}=NC.actions,rI=NC.reducer;function aI(e,t,n){return(t=iI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function iI(e){var t=oI(e,"string");return typeof t=="symbol"?t:t+""}function oI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class N0{static create(t){return new N0(t)}constructor(t){this.scale=t}get domain(){return this.scale.domain}get range(){return this.scale.range}get rangeMin(){return this.range()[0]}get rangeMax(){return this.range()[1]}get bandwidth(){return this.scale.bandwidth}apply(t){var{bandAware:n,position:a}=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t!==void 0){if(a)switch(a){case"start":return this.scale(t);case"middle":{var o=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+o}case"end":{var u=this.bandwidth?this.bandwidth():0;return this.scale(t)+u}default:return this.scale(t)}if(n){var s=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+s}return this.scale(t)}}isInRange(t){var n=this.range(),a=n[0],o=n[n.length-1];return a<=o?t>=a&&t<=o:t>=o&&t<=a}}aI(N0,"EPS",1e-4);function lI(e){return(e%180+180)%180}var uI=function(t){var{width:n,height:a}=t,o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,u=lI(o),s=u*Math.PI/180,f=Math.atan(a/n),d=s>f&&s<Math.PI-f?a/Math.sin(s):n/Math.cos(s);return Math.abs(d)},cI={dots:[],areas:[],lines:[]},RC=On({name:"referenceElements",initialState:cI,reducers:{addDot:(e,t)=>{e.dots.push(t.payload)},removeDot:(e,t)=>{var n=qr(e).dots.findIndex(a=>a===t.payload);n!==-1&&e.dots.splice(n,1)},addArea:(e,t)=>{e.areas.push(t.payload)},removeArea:(e,t)=>{var n=qr(e).areas.findIndex(a=>a===t.payload);n!==-1&&e.areas.splice(n,1)},addLine:(e,t)=>{e.lines.push(t.payload)},removeLine:(e,t)=>{var n=qr(e).lines.findIndex(a=>a===t.payload);n!==-1&&e.lines.splice(n,1)}}}),{addDot:oK,removeDot:lK,addArea:uK,removeArea:cK,addLine:sK,removeLine:fK}=RC.actions,sI=RC.reducer,fI=x.createContext(void 0),dI=e=>{var{children:t}=e,[n]=x.useState("".concat(au("recharts"),"-clip")),a=P0();if(a==null)return null;var{x:o,y:u,width:s,height:f}=a;return x.createElement(fI.Provider,{value:n},x.createElement("defs",null,x.createElement("clipPath",{id:n},x.createElement("rect",{x:o,y:u,height:f,width:s}))),t)};function Co(e,t){for(var n in e)if({}.hasOwnProperty.call(e,n)&&(!{}.hasOwnProperty.call(t,n)||e[n]!==t[n]))return!1;for(var a in t)if({}.hasOwnProperty.call(t,a)&&!{}.hasOwnProperty.call(e,a))return!1;return!0}function LC(e,t,n){if(t<1)return[];if(t===1&&n===void 0)return e;for(var a=[],o=0;o<e.length;o+=t)a.push(e[o]);return a}function hI(e,t,n){var a={width:e.width+t.width,height:e.height+t.height};return uI(a,n)}function pI(e,t,n){var a=n==="width",{x:o,y:u,width:s,height:f}=e;return t===1?{start:a?o:u,end:a?o+s:u+f}:{start:a?o+s:u+f,end:a?o:u}}function rf(e,t,n,a,o){if(e*t<e*a||e*t>e*o)return!1;var u=n();return e*(t-e*u/2-a)>=0&&e*(t+e*u/2-o)<=0}function mI(e,t){return LC(e,t+1)}function gI(e,t,n,a,o){for(var u=(a||[]).slice(),{start:s,end:f}=t,d=0,h=1,p=s,g=function(){var E=a?.[d];if(E===void 0)return{v:LC(a,h)};var S=d,w,j=()=>(w===void 0&&(w=n(E,S)),w),M=E.coordinate,k=d===0||rf(e,M,j,p,f);k||(d=0,p=s,h+=1),k&&(p=M+e*(j()/2+o),d+=h)},y;h<=u.length;)if(y=g(),y)return y.v;return[]}function AE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Kt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?AE(Object(n),!0).forEach(function(a){vI(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):AE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function vI(e,t,n){return(t=yI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function yI(e){var t=bI(e,"string");return typeof t=="symbol"?t:t+""}function bI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function xI(e,t,n,a,o){for(var u=(a||[]).slice(),s=u.length,{start:f}=t,{end:d}=t,h=function(y){var b=u[y],E,S=()=>(E===void 0&&(E=n(b,y)),E);if(y===s-1){var w=e*(b.coordinate+e*S()/2-d);u[y]=b=Kt(Kt({},b),{},{tickCoord:w>0?b.coordinate-w*e:b.coordinate})}else u[y]=b=Kt(Kt({},b),{},{tickCoord:b.coordinate});var j=rf(e,b.tickCoord,S,f,d);j&&(d=b.tickCoord-e*(S()/2+o),u[y]=Kt(Kt({},b),{},{isShow:!0}))},p=s-1;p>=0;p--)h(p);return u}function wI(e,t,n,a,o,u){var s=(a||[]).slice(),f=s.length,{start:d,end:h}=t;if(u){var p=a[f-1],g=n(p,f-1),y=e*(p.coordinate+e*g/2-h);s[f-1]=p=Kt(Kt({},p),{},{tickCoord:y>0?p.coordinate-y*e:p.coordinate});var b=rf(e,p.tickCoord,()=>g,d,h);b&&(h=p.tickCoord-e*(g/2+o),s[f-1]=Kt(Kt({},p),{},{isShow:!0}))}for(var E=u?f-1:f,S=function(M){var k=s[M],P,D=()=>(P===void 0&&(P=n(k,M)),P);if(M===0){var L=e*(k.coordinate-e*D()/2-d);s[M]=k=Kt(Kt({},k),{},{tickCoord:L<0?k.coordinate-L*e:k.coordinate})}else s[M]=k=Kt(Kt({},k),{},{tickCoord:k.coordinate});var Y=rf(e,k.tickCoord,D,d,h);Y&&(d=k.tickCoord+e*(D()/2+o),s[M]=Kt(Kt({},k),{},{isShow:!0}))},w=0;w<E;w++)S(w);return s}function R0(e,t,n){var{tick:a,ticks:o,viewBox:u,minTickGap:s,orientation:f,interval:d,tickFormatter:h,unit:p,angle:g}=e;if(!o||!o.length||!a)return[];if(we(d)||zo.isSsr){var y;return(y=mI(o,we(d)?d:0))!==null&&y!==void 0?y:[]}var b=[],E=f==="top"||f==="bottom"?"width":"height",S=p&&E==="width"?nu(p,{fontSize:t,letterSpacing:n}):{width:0,height:0},w=(k,P)=>{var D=typeof h=="function"?h(k.value,P):k.value;return E==="width"?hI(nu(D,{fontSize:t,letterSpacing:n}),S,g):nu(D,{fontSize:t,letterSpacing:n})[E]},j=o.length>=2?$n(o[1].coordinate-o[0].coordinate):1,M=pI(u,j,E);return d==="equidistantPreserveStart"?gI(j,M,w,o,s):(d==="preserveStart"||d==="preserveStartEnd"?b=wI(j,M,w,o,s,d==="preserveStartEnd"):b=xI(j,M,w,o,s),b.filter(k=>k.isShow))}var SI=e=>{var{ticks:t,label:n,labelGapWithTick:a=5,tickSize:o=0,tickMargin:u=0}=e,s=0;if(t){Array.from(t).forEach(p=>{if(p){var g=p.getBoundingClientRect();g.width>s&&(s=g.width)}});var f=n?n.getBoundingClientRect().width:0,d=o+u,h=s+d+f+(n?a:0);return Math.round(h)}return 0},EI=["axisLine","width","height","className","hide","ticks"],AI=["viewBox"],OI=["viewBox"];function qg(e,t){if(e==null)return{};var n,a,o=TI(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function TI(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function yi(){return yi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},yi.apply(null,arguments)}function OE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function wt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?OE(Object(n),!0).forEach(function(a){jI(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):OE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function jI(e,t,n){return(t=CI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function CI(e){var t=MI(e,"string");return typeof t=="symbol"?t:t+""}function MI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var L0={x:0,y:0,width:0,height:0,viewBox:{x:0,y:0,width:0,height:0},orientation:"bottom",ticks:[],stroke:"#666",tickLine:!0,axisLine:!0,tick:!0,mirror:!1,minTickGap:5,tickSize:6,tickMargin:2,interval:"preserveEnd"};function kI(e){var{x:t,y:n,width:a,height:o,orientation:u,mirror:s,axisLine:f,otherSvgProps:d}=e;if(!f)return null;var h=wt(wt(wt({},d),pr(f)),{},{fill:"none"});if(u==="top"||u==="bottom"){var p=+(u==="top"&&!s||u==="bottom"&&s);h=wt(wt({},h),{},{x1:t,y1:n+p*o,x2:t+a,y2:n+p*o})}else{var g=+(u==="left"&&!s||u==="right"&&s);h=wt(wt({},h),{},{x1:t+g*a,y1:n,x2:t+g*a,y2:n+o})}return x.createElement("line",yi({},h,{className:nt("recharts-cartesian-axis-line",xf(f,"className"))}))}function _I(e,t,n,a,o,u,s,f,d){var h,p,g,y,b,E,S=f?-1:1,w=e.tickSize||s,j=we(e.tickCoord)?e.tickCoord:e.coordinate;switch(u){case"top":h=p=e.coordinate,y=n+ +!f*o,g=y-S*w,E=g-S*d,b=j;break;case"left":g=y=e.coordinate,p=t+ +!f*a,h=p-S*w,b=h-S*d,E=j;break;case"right":g=y=e.coordinate,p=t+ +f*a,h=p+S*w,b=h+S*d,E=j;break;default:h=p=e.coordinate,y=n+ +f*o,g=y+S*w,E=g+S*d,b=j;break}return{line:{x1:h,y1:g,x2:p,y2:y},tick:{x:b,y:E}}}function DI(e,t){switch(e){case"left":return t?"start":"end";case"right":return t?"end":"start";default:return"middle"}}function zI(e,t){switch(e){case"left":case"right":return"middle";case"top":return t?"start":"end";default:return t?"end":"start"}}function PI(e){var{option:t,tickProps:n,value:a}=e,o,u=nt(n.className,"recharts-cartesian-axis-tick-value");if(x.isValidElement(t))o=x.cloneElement(t,wt(wt({},n),{},{className:u}));else if(typeof t=="function")o=t(wt(wt({},n),{},{className:u}));else{var s="recharts-cartesian-axis-tick-value";typeof t!="boolean"&&(s=nt(s,t?.className)),o=x.createElement(D0,yi({},n,{className:s}),a)}return o}function NI(e){var{ticks:t=[],tick:n,tickLine:a,stroke:o,tickFormatter:u,unit:s,padding:f,tickTextProps:d,orientation:h,mirror:p,x:g,y,width:b,height:E,tickSize:S,tickMargin:w,fontSize:j,letterSpacing:M,getTicksConfig:k,events:P}=e,D=R0(wt(wt({},k),{},{ticks:t}),j,M),L=DI(h,p),Y=zI(h,p),Q=pr(k),W=vf(n),le={};typeof a=="object"&&(le=a);var te=wt(wt({},Q),{},{fill:"none"},le),ae=D.map((ue,ge)=>{var{line:ye,tick:$}=_I(ue,g,y,b,E,h,S,p,w),X=wt(wt(wt(wt({textAnchor:L,verticalAnchor:Y},Q),{},{stroke:"none",fill:o},W),$),{},{index:ge,payload:ue,visibleTicksCount:D.length,tickFormatter:u,padding:f},d);return x.createElement(Do,yi({className:"recharts-cartesian-axis-tick",key:"tick-".concat(ue.value,"-").concat(ue.coordinate,"-").concat(ue.tickCoord)},xz(P,ue,ge)),a&&x.createElement("line",yi({},te,ye,{className:nt("recharts-cartesian-axis-tick-line",xf(a,"className"))})),n&&x.createElement(PI,{option:n,tickProps:X,value:"".concat(typeof u=="function"?u(ue.value,ge):ue.value).concat(s||"")}))});return ae.length>0?x.createElement("g",{className:"recharts-cartesian-axis-ticks"},ae):null}var RI=x.forwardRef((e,t)=>{var{axisLine:n,width:a,height:o,className:u,hide:s,ticks:f}=e,d=qg(e,EI),[h,p]=x.useState(""),[g,y]=x.useState(""),b=x.useRef(null);x.useImperativeHandle(t,()=>({getCalculatedWidth:()=>{var S;return SI({ticks:b.current,label:(S=e.labelRef)===null||S===void 0?void 0:S.current,labelGapWithTick:5,tickSize:e.tickSize,tickMargin:e.tickMargin})}}));var E=x.useCallback(S=>{if(S){var w=S.getElementsByClassName("recharts-cartesian-axis-tick-value");b.current=w;var j=w[0];if(j){var M=window.getComputedStyle(j),k=M.fontSize,P=M.letterSpacing;(k!==h||P!==g)&&(p(k),y(P))}}},[h,g]);return s||a!=null&&a<=0||o!=null&&o<=0?null:x.createElement(Do,{className:nt("recharts-cartesian-axis",u),ref:E},x.createElement(kI,{x:e.x,y:e.y,width:a,height:o,orientation:e.orientation,mirror:e.mirror,axisLine:n,otherSvgProps:pr(e)}),x.createElement(NI,{ticks:f,tick:e.tick,tickLine:e.tickLine,stroke:e.stroke,tickFormatter:e.tickFormatter,unit:e.unit,padding:e.padding,tickTextProps:e.tickTextProps,orientation:e.orientation,mirror:e.mirror,x:e.x,y:e.y,width:e.width,height:e.height,tickSize:e.tickSize,tickMargin:e.tickMargin,fontSize:h,letterSpacing:g,getTicksConfig:e,events:d}),x.createElement(qU,{x:e.x,y:e.y,width:e.width,height:e.height},x.createElement(WU,{label:e.label,labelRef:e.labelRef}),e.children))}),LI=x.memo(RI,(e,t)=>{var{viewBox:n}=e,a=qg(e,AI),{viewBox:o}=t,u=qg(t,OI);return Co(n,o)&&Co(a,u)}),$0=x.forwardRef((e,t)=>{var n=Hn(e,L0);return x.createElement(LI,yi({},n,{ref:t}))});$0.displayName="CartesianAxis";var $I=["x1","y1","x2","y2","key"],UI=["offset"],BI=["xAxisId","yAxisId"],II=["xAxisId","yAxisId"];function TE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Xt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?TE(Object(n),!0).forEach(function(a){qI(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):TE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function qI(e,t,n){return(t=HI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function HI(e){var t=YI(e,"string");return typeof t=="symbol"?t:t+""}function YI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function ci(){return ci=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},ci.apply(null,arguments)}function af(e,t){if(e==null)return{};var n,a,o=GI(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function GI(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var KI=e=>{var{fill:t}=e;if(!t||t==="none")return null;var{fillOpacity:n,x:a,y:o,width:u,height:s,ry:f}=e;return x.createElement("rect",{x:a,y:o,ry:f,width:u,height:s,stroke:"none",fill:t,fillOpacity:n,className:"recharts-cartesian-grid-bg"})};function $C(e,t){var n;if(x.isValidElement(e))n=x.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var{x1:a,y1:o,x2:u,y2:s,key:f}=t,d=af(t,$I),h=pr(d),{offset:p}=h,g=af(h,UI);n=x.createElement("line",ci({},g,{x1:a,y1:o,x2:u,y2:s,fill:"none",key:f}))}return n}function XI(e){var{x:t,width:n,horizontal:a=!0,horizontalPoints:o}=e;if(!a||!o||!o.length)return null;var{xAxisId:u,yAxisId:s}=e,f=af(e,BI),d=o.map((h,p)=>{var g=Xt(Xt({},f),{},{x1:t,y1:h,x2:t+n,y2:h,key:"line-".concat(p),index:p});return $C(a,g)});return x.createElement("g",{className:"recharts-cartesian-grid-horizontal"},d)}function VI(e){var{y:t,height:n,vertical:a=!0,verticalPoints:o}=e;if(!a||!o||!o.length)return null;var{xAxisId:u,yAxisId:s}=e,f=af(e,II),d=o.map((h,p)=>{var g=Xt(Xt({},f),{},{x1:h,y1:t,x2:h,y2:t+n,key:"line-".concat(p),index:p});return $C(a,g)});return x.createElement("g",{className:"recharts-cartesian-grid-vertical"},d)}function ZI(e){var{horizontalFill:t,fillOpacity:n,x:a,y:o,width:u,height:s,horizontalPoints:f,horizontal:d=!0}=e;if(!d||!t||!t.length)return null;var h=f.map(g=>Math.round(g+o-o)).sort((g,y)=>g-y);o!==h[0]&&h.unshift(0);var p=h.map((g,y)=>{var b=!h[y+1],E=b?o+s-g:h[y+1]-g;if(E<=0)return null;var S=y%t.length;return x.createElement("rect",{key:"react-".concat(y),y:g,x:a,height:E,width:u,stroke:"none",fill:t[S],fillOpacity:n,className:"recharts-cartesian-grid-bg"})});return x.createElement("g",{className:"recharts-cartesian-gridstripes-horizontal"},p)}function QI(e){var{vertical:t=!0,verticalFill:n,fillOpacity:a,x:o,y:u,width:s,height:f,verticalPoints:d}=e;if(!t||!n||!n.length)return null;var h=d.map(g=>Math.round(g+o-o)).sort((g,y)=>g-y);o!==h[0]&&h.unshift(0);var p=h.map((g,y)=>{var b=!h[y+1],E=b?o+s-g:h[y+1]-g;if(E<=0)return null;var S=y%n.length;return x.createElement("rect",{key:"react-".concat(y),x:g,y:u,width:E,height:f,stroke:"none",fill:n[S],fillOpacity:a,className:"recharts-cartesian-grid-bg"})});return x.createElement("g",{className:"recharts-cartesian-gridstripes-vertical"},p)}var FI=(e,t)=>{var{xAxis:n,width:a,height:o,offset:u}=e;return NO(R0(Xt(Xt(Xt({},L0),n),{},{ticks:RO(n),viewBox:{x:0,y:0,width:a,height:o}})),u.left,u.left+u.width,t)},WI=(e,t)=>{var{yAxis:n,width:a,height:o,offset:u}=e;return NO(R0(Xt(Xt(Xt({},L0),n),{},{ticks:RO(n),viewBox:{x:0,y:0,width:a,height:o}})),u.top,u.top+u.height,t)},JI={horizontal:!0,vertical:!0,horizontalPoints:[],verticalPoints:[],stroke:"#ccc",fill:"none",verticalFill:[],horizontalFill:[],xAxisId:0,yAxisId:0};function UC(e){var t=YO(),n=GO(),a=HO(),o=Xt(Xt({},Hn(e,JI)),{},{x:we(e.x)?e.x:a.left,y:we(e.y)?e.y:a.top,width:we(e.width)?e.width:a.width,height:we(e.height)?e.height:a.height}),{xAxisId:u,yAxisId:s,x:f,y:d,width:h,height:p,syncWithTicks:g,horizontalValues:y,verticalValues:b}=o,E=Tn(),S=ve(W=>H2(W,"xAxis",u,E)),w=ve(W=>H2(W,"yAxis",s,E));if(!we(h)||h<=0||!we(p)||p<=0||!we(f)||f!==+f||!we(d)||d!==+d)return null;var j=o.verticalCoordinatesGenerator||FI,M=o.horizontalCoordinatesGenerator||WI,{horizontalPoints:k,verticalPoints:P}=o;if((!k||!k.length)&&typeof M=="function"){var D=y&&y.length,L=M({yAxis:w?Xt(Xt({},w),{},{ticks:D?y:w.ticks}):void 0,width:t,height:n,offset:a},D?!0:g);Us(Array.isArray(L),"horizontalCoordinatesGenerator should return Array but instead it returned [".concat(typeof L,"]")),Array.isArray(L)&&(k=L)}if((!P||!P.length)&&typeof j=="function"){var Y=b&&b.length,Q=j({xAxis:S?Xt(Xt({},S),{},{ticks:Y?b:S.ticks}):void 0,width:t,height:n,offset:a},Y?!0:g);Us(Array.isArray(Q),"verticalCoordinatesGenerator should return Array but instead it returned [".concat(typeof Q,"]")),Array.isArray(Q)&&(P=Q)}return x.createElement("g",{className:"recharts-cartesian-grid"},x.createElement(KI,{fill:o.fill,fillOpacity:o.fillOpacity,x:o.x,y:o.y,width:o.width,height:o.height,ry:o.ry}),x.createElement(ZI,ci({},o,{horizontalPoints:k})),x.createElement(QI,ci({},o,{verticalPoints:P})),x.createElement(XI,ci({},o,{offset:a,horizontalPoints:k,xAxis:S,yAxis:w})),x.createElement(VI,ci({},o,{offset:a,verticalPoints:P,xAxis:S,yAxis:w})))}UC.displayName="CartesianGrid";var BC=(e,t,n,a)=>Hj(e,"xAxis",t,a),IC=(e,t,n,a)=>qj(e,"xAxis",t,a),qC=(e,t,n,a)=>Hj(e,"yAxis",n,a),HC=(e,t,n,a)=>qj(e,"yAxis",n,a),eq=G([rt,BC,qC,IC,HC],(e,t,n,a,o)=>Ra(e,"xAxis")?yg(t,a,!1):yg(n,o,!1)),tq=(e,t,n,a,o)=>o;function nq(e){return e.type==="line"}var rq=G([fj,tq],(e,t)=>e.filter(nq).find(n=>n.id===t)),aq=G([rt,BC,qC,IC,HC,rq,eq,a0],(e,t,n,a,o,u,s,f)=>{var{chartData:d,dataStartIndex:h,dataEndIndex:p}=f;if(!(u==null||t==null||n==null||a==null||o==null||a.length===0||o.length===0||s==null)){var{dataKey:g,data:y}=u,b;if(y!=null&&y.length>0?b=y:b=d?.slice(h,p+1),b!=null)return jq({layout:e,xAxis:t,yAxis:n,xAxisTicks:a,yAxisTicks:o,dataKey:g,bandSize:s,displayedData:b})}});function iq(e){var t=vf(e),n=3,a=2;if(t!=null){var{r:o,strokeWidth:u}=t,s=Number(o),f=Number(u);return(Number.isNaN(s)||s<0)&&(s=n),(Number.isNaN(f)||f<0)&&(f=a),{r:s,strokeWidth:f}}return{r:n,strokeWidth:a}}var oq=["id"],lq=["type","layout","connectNulls","needClip"],uq=["activeDot","animateNewValues","animationBegin","animationDuration","animationEasing","connectNulls","dot","hide","isAnimationActive","label","legendType","xAxisId","yAxisId","id"];function jE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function wn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?jE(Object(n),!0).forEach(function(a){cq(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):jE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function cq(e,t,n){return(t=sq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function sq(e){var t=fq(e,"string");return typeof t=="symbol"?t:t+""}function fq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function U0(e,t){if(e==null)return{};var n,a,o=dq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function dq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function bi(){return bi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},bi.apply(null,arguments)}var hq=e=>{var{dataKey:t,name:n,stroke:a,legendType:o,hide:u}=e;return[{inactive:u,dataKey:t,type:o,color:a,value:LO(n,t),payload:e}]};function pq(e){var{dataKey:t,data:n,stroke:a,strokeWidth:o,fill:u,name:s,hide:f,unit:d}=e;return{dataDefinedOnItem:n,positions:void 0,settings:{stroke:a,strokeWidth:o,fill:u,dataKey:t,nameKey:void 0,name:LO(s,t),hide:f,type:e.tooltipType,color:e.stroke,unit:d}}}var YC=(e,t)=>"".concat(t,"px ").concat(e-t,"px");function mq(e,t){for(var n=e.length%2!==0?[...e,0]:e,a=[],o=0;o<t;++o)a=[...a,...n];return a}var gq=(e,t,n)=>{var a=n.reduce((g,y)=>g+y);if(!a)return YC(t,e);for(var o=Math.floor(e/a),u=e%a,s=t-e,f=[],d=0,h=0;d<n.length;h+=n[d],++d)if(h+n[d]>u){f=[...n.slice(0,d),u-h];break}var p=f.length%2===0?[0,s]:[s];return[...mq(n,o),...f,...p].map(g=>"".concat(g,"px")).join(", ")};function vq(e,t){var n;if(x.isValidElement(e))n=x.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var a=nt("recharts-line-dot",typeof e!="boolean"?e.className:"");n=x.createElement(CC,bi({},t,{className:a}))}return n}function yq(e,t){return e==null?!1:t?!0:e.length===1}function bq(e){var{clipPathId:t,points:n,props:a}=e,{dot:o,dataKey:u,needClip:s}=a;if(!yq(n,o))return null;var{id:f}=a,d=U0(a,oq),h=kC(o),p=pr(d),g=UD(o),y=n.map((E,S)=>{var w=wn(wn(wn({key:"dot-".concat(S),r:3},p),g),{},{index:S,cx:E.x,cy:E.y,dataKey:u,value:E.value,payload:E.payload,points:n});return vq(o,w)}),b={clipPath:s?"url(#clipPath-".concat(h?"":"dots-").concat(t,")"):void 0};return x.createElement(Do,bi({className:"recharts-line-dots",key:"dots"},b),y)}function xq(e){var{showLabels:t,children:n,points:a}=e,o=x.useMemo(()=>a?.map(u=>{var s={x:u.x,y:u.y,width:0,height:0};return wn(wn({},s),{},{value:u.value,payload:u.payload,viewBox:s,parentViewBox:void 0,fill:void 0})}),[a]);return x.createElement(cB,{value:t?o:null},n)}function CE(e){var{clipPathId:t,pathRef:n,points:a,strokeDasharray:o,props:u}=e,{type:s,layout:f,connectNulls:d,needClip:h}=u,p=U0(u,lq),g=wn(wn({},Bn(p)),{},{fill:"none",className:"recharts-line-curve",clipPath:h?"url(#clipPath-".concat(t,")"):void 0,points:a,type:s,layout:f,connectNulls:d,strokeDasharray:o??u.strokeDasharray});return x.createElement(x.Fragment,null,a?.length>1&&x.createElement(VO,bi({},g,{pathRef:n})),x.createElement(bq,{points:a,clipPathId:t,props:u}))}function wq(e){try{return e&&e.getTotalLength&&e.getTotalLength()||0}catch{return 0}}function Sq(e){var{clipPathId:t,props:n,pathRef:a,previousPointsRef:o,longestAnimatedLengthRef:u}=e,{points:s,strokeDasharray:f,isAnimationActive:d,animationBegin:h,animationDuration:p,animationEasing:g,animateNewValues:y,width:b,height:E,onAnimationEnd:S,onAnimationStart:w}=n,j=o.current,M=JO(n,"recharts-line-"),[k,P]=x.useState(!1),D=!k,L=x.useCallback(()=>{typeof S=="function"&&S(),P(!1)},[S]),Y=x.useCallback(()=>{typeof w=="function"&&w(),P(!0)},[w]),Q=wq(a.current),W=u.current;return x.createElement(xq,{points:s,showLabels:D},n.children,x.createElement(WO,{animationId:M,begin:h,duration:p,isActive:d,easing:g,onAnimationEnd:L,onAnimationStart:Y,key:M},le=>{var te=Nr(W,Q+W,le),ae=Math.min(te,Q),ue;if(d)if(f){var ge="".concat(f).split(/[,\s]+/gim).map(X=>parseFloat(X));ue=gq(ae,Q,ge)}else ue=YC(Q,ae);else ue=f==null?void 0:String(f);if(j){var ye=j.length/s.length,$=le===1?s:s.map((X,oe)=>{var fe=Math.floor(oe*ye);if(j[fe]){var Se=j[fe];return wn(wn({},X),{},{x:Nr(Se.x,X.x,le),y:Nr(Se.y,X.y,le)})}return y?wn(wn({},X),{},{x:Nr(b*2,X.x,le),y:Nr(E/2,X.y,le)}):wn(wn({},X),{},{x:X.x,y:X.y})});return o.current=$,x.createElement(CE,{props:n,points:$,clipPathId:t,pathRef:a,strokeDasharray:ue})}return le>0&&Q>0&&(o.current=s,u.current=ae),x.createElement(CE,{props:n,points:s,clipPathId:t,pathRef:a,strokeDasharray:ue})}),x.createElement(dB,{label:n.label}))}function Eq(e){var{clipPathId:t,props:n}=e,a=x.useRef(null),o=x.useRef(0),u=x.useRef(null);return x.createElement(Sq,{props:n,clipPathId:t,previousPointsRef:a,longestAnimatedLengthRef:o,pathRef:u})}var Aq=(e,t)=>({x:e.x,y:e.y,value:e.value,errorVal:Wt(e.payload,t)});class Oq extends x.Component{render(){var{hide:t,dot:n,points:a,className:o,xAxisId:u,yAxisId:s,top:f,left:d,width:h,height:p,id:g,needClip:y}=this.props;if(t)return null;var b=nt("recharts-line",o),E=g,{r:S,strokeWidth:w}=iq(n),j=kC(n),M=S*2+w;return x.createElement(x.Fragment,null,x.createElement(Do,{className:b},y&&x.createElement("defs",null,x.createElement(tI,{clipPathId:E,xAxisId:u,yAxisId:s}),!j&&x.createElement("clipPath",{id:"clipPath-dots-".concat(E)},x.createElement("rect",{x:d-M/2,y:f-M/2,width:h+M,height:p+M}))),x.createElement(eI,{xAxisId:u,yAxisId:s,data:a,dataPointFormatter:Aq,errorBarOffset:0},x.createElement(Eq,{props:this.props,clipPathId:E}))),x.createElement(KB,{activeDot:this.props.activeDot,points:a,mainColor:this.props.stroke,itemDataKey:this.props.dataKey}))}}var GC={activeDot:!0,animateNewValues:!0,animationBegin:0,animationDuration:1500,animationEasing:"ease",connectNulls:!1,dot:!0,fill:"#fff",hide:!1,isAnimationActive:!zo.isSsr,label:!1,legendType:"line",stroke:"#3182bd",strokeWidth:1,xAxisId:0,yAxisId:0};function Tq(e){var t=Hn(e,GC),{activeDot:n,animateNewValues:a,animationBegin:o,animationDuration:u,animationEasing:s,connectNulls:f,dot:d,hide:h,isAnimationActive:p,label:g,legendType:y,xAxisId:b,yAxisId:E,id:S}=t,w=U0(t,uq),{needClip:j}=PC(b,E),M=P0(),k=Pv(),P=Tn(),D=ve(le=>aq(le,b,E,P,S));if(k!=="horizontal"&&k!=="vertical"||D==null||M==null)return null;var{height:L,width:Y,x:Q,y:W}=M;return x.createElement(Oq,bi({},w,{id:S,connectNulls:f,dot:d,activeDot:n,animateNewValues:a,animationBegin:o,animationDuration:u,animationEasing:s,isAnimationActive:p,hide:h,label:g,legendType:y,xAxisId:b,yAxisId:E,points:D,layout:k,height:L,width:Y,left:Q,top:W,needClip:j}))}function jq(e){var{layout:t,xAxis:n,yAxis:a,xAxisTicks:o,yAxisTicks:u,dataKey:s,bandSize:f,displayedData:d}=e;return d.map((h,p)=>{var g=Wt(h,s);if(t==="horizontal"){var y=wS({axis:n,ticks:o,bandSize:f,entry:h,index:p}),b=_t(g)?null:a.scale(g);return{x:y,y:b,value:g,payload:h}}var E=_t(g)?null:n.scale(g),S=wS({axis:a,ticks:u,bandSize:f,entry:h,index:p});return E==null||S==null?null:{x:E,y:S,value:g,payload:h}}).filter(Boolean)}function Cq(e){var t=Hn(e,GC),n=Tn();return x.createElement(SB,{id:t.id,type:"line"},a=>x.createElement(x.Fragment,null,x.createElement(vB,{legendPayload:hq(t)}),x.createElement(mB,{fn:pq,args:t}),x.createElement(CB,{type:"line",id:a,data:t.data,xAxisId:t.xAxisId,yAxisId:t.yAxisId,zAxisId:0,dataKey:t.dataKey,hide:t.hide,isPanorama:n}),x.createElement(Tq,bi({},t,{id:a}))))}var KC=x.memo(Cq);KC.displayName="Line";var Mq=["dangerouslySetInnerHTML","ticks"],kq=["id"],_q=["domain"],Dq=["domain"];function Hg(){return Hg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Hg.apply(null,arguments)}function of(e,t){if(e==null)return{};var n,a,o=zq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function zq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Pq(e){var t=Vt();return x.useLayoutEffect(()=>(t(zB(e)),()=>{t(PB(e))}),[e,t]),null}var Nq=e=>{var{xAxisId:t,className:n}=e,a=ve(UO),o=Tn(),u="xAxis",s=ve(w=>Bo(w,u,t,o)),f=ve(w=>Ij(w,u,t,o)),d=ve(w=>h9(w,t)),h=ve(w=>b9(w,t)),p=ve(w=>lj(w,t));if(d==null||h==null||p==null)return null;var{dangerouslySetInnerHTML:g,ticks:y}=e,b=of(e,Mq),{id:E}=p,S=of(p,kq);return x.createElement($0,Hg({},b,S,{scale:s,x:h.x,y:h.y,width:d.width,height:d.height,className:nt("recharts-".concat(u," ").concat(u),n),viewBox:a,ticks:f}))},Rq={allowDataOverflow:yn.allowDataOverflow,allowDecimals:yn.allowDecimals,allowDuplicatedCategory:yn.allowDuplicatedCategory,height:yn.height,hide:!1,mirror:yn.mirror,orientation:yn.orientation,padding:yn.padding,reversed:yn.reversed,scale:yn.scale,tickCount:yn.tickCount,type:yn.type,xAxisId:0},Lq=e=>{var t,n,a,o,u,s=Hn(e,Rq);return x.createElement(x.Fragment,null,x.createElement(Pq,{interval:(t=s.interval)!==null&&t!==void 0?t:"preserveEnd",id:s.xAxisId,scale:s.scale,type:s.type,padding:s.padding,allowDataOverflow:s.allowDataOverflow,domain:s.domain,dataKey:s.dataKey,allowDuplicatedCategory:s.allowDuplicatedCategory,allowDecimals:s.allowDecimals,tickCount:s.tickCount,includeHidden:(n=s.includeHidden)!==null&&n!==void 0?n:!1,reversed:s.reversed,ticks:s.ticks,height:s.height,orientation:s.orientation,mirror:s.mirror,hide:s.hide,unit:s.unit,name:s.name,angle:(a=s.angle)!==null&&a!==void 0?a:0,minTickGap:(o=s.minTickGap)!==null&&o!==void 0?o:5,tick:(u=s.tick)!==null&&u!==void 0?u:!0,tickFormatter:s.tickFormatter}),x.createElement(Nq,s))},$q=(e,t)=>{var{domain:n}=e,a=of(e,_q),{domain:o}=t,u=of(t,Dq);return Co(a,u)?Array.isArray(n)&&n.length===2&&Array.isArray(o)&&o.length===2?n[0]===o[0]&&n[1]===o[1]:Co({domain:n},{domain:o}):!1},XC=x.memo(Lq,$q);XC.displayName="XAxis";var Uq=["dangerouslySetInnerHTML","ticks"],Bq=["id"],Iq=["domain"],qq=["domain"];function Yg(){return Yg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Yg.apply(null,arguments)}function lf(e,t){if(e==null)return{};var n,a,o=Hq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function Hq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Yq(e){var t=Vt();return x.useLayoutEffect(()=>(t(NB(e)),()=>{t(RB(e))}),[e,t]),null}var Gq=e=>{var{yAxisId:t,className:n,width:a,label:o}=e,u=x.useRef(null),s=x.useRef(null),f=ve(UO),d=Tn(),h=Vt(),p="yAxis",g=ve(D=>Bo(D,p,t,d)),y=ve(D=>S9(D,t)),b=ve(D=>w9(D,t)),E=ve(D=>Ij(D,p,t,d)),S=ve(D=>uj(D,t));if(x.useLayoutEffect(()=>{if(!(a!=="auto"||!y||z0(o)||x.isValidElement(o)||S==null)){var D=u.current;if(D){var L=D.getCalculatedWidth();Math.round(y.width)!==Math.round(L)&&h(LB({id:t,width:L}))}}},[E,y,h,o,t,a,S]),y==null||b==null||S==null)return null;var{dangerouslySetInnerHTML:w,ticks:j}=e,M=lf(e,Uq),{id:k}=S,P=lf(S,Bq);return x.createElement($0,Yg({},M,P,{ref:u,labelRef:s,scale:g,x:b.x,y:b.y,tickTextProps:a==="auto"?{width:void 0}:{width:a},width:y.width,height:y.height,className:nt("recharts-".concat(p," ").concat(p),n),viewBox:f,ticks:E}))},Kq={allowDataOverflow:bn.allowDataOverflow,allowDecimals:bn.allowDecimals,allowDuplicatedCategory:bn.allowDuplicatedCategory,hide:!1,mirror:bn.mirror,orientation:bn.orientation,padding:bn.padding,reversed:bn.reversed,scale:bn.scale,tickCount:bn.tickCount,type:bn.type,width:bn.width,yAxisId:0},Xq=e=>{var t,n,a,o,u,s=Hn(e,Kq);return x.createElement(x.Fragment,null,x.createElement(Yq,{interval:(t=s.interval)!==null&&t!==void 0?t:"preserveEnd",id:s.yAxisId,scale:s.scale,type:s.type,domain:s.domain,allowDataOverflow:s.allowDataOverflow,dataKey:s.dataKey,allowDuplicatedCategory:s.allowDuplicatedCategory,allowDecimals:s.allowDecimals,tickCount:s.tickCount,padding:s.padding,includeHidden:(n=s.includeHidden)!==null&&n!==void 0?n:!1,reversed:s.reversed,ticks:s.ticks,width:s.width,orientation:s.orientation,mirror:s.mirror,hide:s.hide,unit:s.unit,name:s.name,angle:(a=s.angle)!==null&&a!==void 0?a:0,minTickGap:(o=s.minTickGap)!==null&&o!==void 0?o:5,tick:(u=s.tick)!==null&&u!==void 0?u:!0,tickFormatter:s.tickFormatter}),x.createElement(Gq,s))},Vq=(e,t)=>{var{domain:n}=e,a=lf(e,Iq),{domain:o}=t,u=lf(t,qq);return Co(a,u)?Array.isArray(n)&&n.length===2&&Array.isArray(o)&&o.length===2?n[0]===o[0]&&n[1]===o[1]:Co({domain:n},{domain:o}):!1},VC=x.memo(Xq,Vq);VC.displayName="YAxis";var Xm={exports:{}},Vm={};/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ME;function Zq(){if(ME)return Vm;ME=1;var e=ff();function t(d,h){return d===h&&(d!==0||1/d===1/h)||d!==d&&h!==h}var n=typeof Object.is=="function"?Object.is:t,a=e.useSyncExternalStore,o=e.useRef,u=e.useEffect,s=e.useMemo,f=e.useDebugValue;return Vm.useSyncExternalStoreWithSelector=function(d,h,p,g,y){var b=o(null);if(b.current===null){var E={hasValue:!1,value:null};b.current=E}else E=b.current;b=s(function(){function w(D){if(!j){if(j=!0,M=D,D=g(D),y!==void 0&&E.hasValue){var L=E.value;if(y(L,D))return k=L}return k=D}if(L=k,n(M,D))return L;var Y=g(D);return y!==void 0&&y(L,Y)?(M=D,L):(M=D,k=Y)}var j=!1,M,k,P=p===void 0?null:p;return[function(){return w(h())},P===null?void 0:function(){return w(P())}]},[h,p,g,y]);var S=a(d,b[0],b[1]);return u(function(){E.hasValue=!0,E.value=S},[S]),f(S),S},Vm}var kE;function Qq(){return kE||(kE=1,Xm.exports=Zq()),Xm.exports}Qq();function Fq(e){e()}function Wq(){let e=null,t=null;return{clear(){e=null,t=null},notify(){Fq(()=>{let n=e;for(;n;)n.callback(),n=n.next})},get(){const n=[];let a=e;for(;a;)n.push(a),a=a.next;return n},subscribe(n){let a=!0;const o=t={callback:n,next:null,prev:t};return o.prev?o.prev.next=o:e=o,function(){!a||e===null||(a=!1,o.next?o.next.prev=o.prev:t=o.prev,o.prev?o.prev.next=o.next:e=o.next)}}}}var _E={notify(){},get:()=>[]};function Jq(e,t){let n,a=_E,o=0,u=!1;function s(S){p();const w=a.subscribe(S);let j=!1;return()=>{j||(j=!0,w(),g())}}function f(){a.notify()}function d(){E.onStateChange&&E.onStateChange()}function h(){return u}function p(){o++,n||(n=e.subscribe(d),a=Wq())}function g(){o--,n&&o===0&&(n(),n=void 0,a.clear(),a=_E)}function y(){u||(u=!0,p())}function b(){u&&(u=!1,g())}const E={addNestedSub:s,notifyNestedSubs:f,handleChangeWrapper:d,isSubscribed:h,trySubscribe:y,tryUnsubscribe:b,getListeners:()=>a};return E}var eH=()=>typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",tH=eH(),nH=()=>typeof navigator<"u"&&navigator.product==="ReactNative",rH=nH(),aH=()=>tH||rH?x.useLayoutEffect:x.useEffect,iH=aH(),Zm=Symbol.for("react-redux-context"),Qm=typeof globalThis<"u"?globalThis:{};function oH(){if(!x.createContext)return{};const e=Qm[Zm]??(Qm[Zm]=new Map);let t=e.get(x.createContext);return t||(t=x.createContext(null),e.set(x.createContext,t)),t}var lH=oH();function uH(e){const{children:t,context:n,serverState:a,store:o}=e,u=x.useMemo(()=>{const d=Jq(o);return{store:o,subscription:d,getServerState:a?()=>a:void 0}},[o,a]),s=x.useMemo(()=>o.getState(),[o]);iH(()=>{const{subscription:d}=u;return d.onStateChange=d.notifyNestedSubs,d.trySubscribe(),s!==o.getState()&&d.notifyNestedSubs(),()=>{d.tryUnsubscribe(),d.onStateChange=void 0}},[u,s]);const f=n||lH;return x.createElement(f.Provider,{value:u},t)}var cH=uH,sH=(e,t)=>t,B0=G([sH,rt,rj,At,iC,na,j$,qt],D$),I0=e=>{var t=e.currentTarget.getBoundingClientRect(),n=t.width/e.currentTarget.offsetWidth,a=t.height/e.currentTarget.offsetHeight;return{chartX:Math.round((e.clientX-t.left)/n),chartY:Math.round((e.clientY-t.top)/a)}},ZC=In("mouseClick"),QC=yu();QC.startListening({actionCreator:ZC,effect:(e,t)=>{var n=e.payload,a=B0(t.getState(),I0(n));a?.activeIndex!=null&&t.dispatch(P9({activeIndex:a.activeIndex,activeDataKey:void 0,activeCoordinate:a.activeCoordinate}))}});var Gg=In("mouseMove"),FC=yu();FC.startListening({actionCreator:Gg,effect:(e,t)=>{var n=e.payload,a=t.getState(),o=E0(a,a.tooltip.settings.shared),u=B0(a,I0(n));o==="axis"&&(u?.activeIndex!=null?t.dispatch(Qj({activeIndex:u.activeIndex,activeDataKey:void 0,activeCoordinate:u.activeCoordinate})):t.dispatch(Zj()))}});var DE={accessibilityLayer:!0,barCategoryGap:"10%",barGap:4,barSize:void 0,className:void 0,maxBarSize:void 0,stackOffset:"none",syncId:void 0,syncMethod:"index"},WC=On({name:"rootProps",initialState:DE,reducers:{updateOptions:(e,t)=>{var n;e.accessibilityLayer=t.payload.accessibilityLayer,e.barCategoryGap=t.payload.barCategoryGap,e.barGap=(n=t.payload.barGap)!==null&&n!==void 0?n:DE.barGap,e.barSize=t.payload.barSize,e.maxBarSize=t.payload.maxBarSize,e.stackOffset=t.payload.stackOffset,e.syncId=t.payload.syncId,e.syncMethod=t.payload.syncMethod,e.className=t.payload.className}}}),fH=WC.reducer,{updateOptions:dH}=WC.actions,JC=On({name:"polarOptions",initialState:null,reducers:{updatePolarOptions:(e,t)=>t.payload}}),{updatePolarOptions:dK}=JC.actions,hH=JC.reducer,eM=In("keyDown"),tM=In("focus"),q0=yu();q0.startListening({actionCreator:eM,effect:(e,t)=>{var n=t.getState(),a=n.rootProps.accessibilityLayer!==!1;if(a){var{keyboardInteraction:o}=n.tooltip,u=e.payload;if(!(u!=="ArrowRight"&&u!=="ArrowLeft"&&u!=="Enter")){var s=Number(A0(o,qo(n))),f=na(n);if(u==="Enter"){var d=tf(n,"axis","hover",String(o.index));t.dispatch(Lg({active:!o.active,activeIndex:o.index,activeDataKey:o.dataKey,activeCoordinate:d}));return}var h=T9(n),p=h==="left-to-right"?1:-1,g=u==="ArrowRight"?1:-1,y=s+g*p;if(!(f==null||y>=f.length||y<0)){var b=tf(n,"axis","hover",String(y));t.dispatch(Lg({active:!0,activeIndex:y.toString(),activeDataKey:void 0,activeCoordinate:b}))}}}}});q0.startListening({actionCreator:tM,effect:(e,t)=>{var n=t.getState(),a=n.rootProps.accessibilityLayer!==!1;if(a){var{keyboardInteraction:o}=n.tooltip;if(!o.active&&o.index==null){var u="0",s=tf(n,"axis","hover",String(u));t.dispatch(Lg({activeDataKey:void 0,active:!0,activeIndex:u,activeCoordinate:s}))}}}});var Rn=In("externalEvent"),nM=yu();nM.startListening({actionCreator:Rn,effect:(e,t)=>{if(e.payload.handler!=null){var n=t.getState(),a={activeCoordinate:v$(n),activeDataKey:m$(n),activeIndex:hu(n),activeLabel:uC(n),activeTooltipIndex:hu(n),isTooltipActive:y$(n)};e.payload.handler(a,e.payload.reactEvent)}}});var pH=G([Io],e=>e.tooltipItemPayloads),mH=G([pH,Cu,(e,t,n)=>t,(e,t,n)=>n],(e,t,n,a)=>{var o=e.find(f=>f.settings.dataKey===a);if(o!=null){var{positions:u}=o;if(u!=null){var s=t(u,n);return s}}}),rM=In("touchMove"),aM=yu();aM.startListening({actionCreator:rM,effect:(e,t)=>{var n=e.payload,a=t.getState(),o=E0(a,a.tooltip.settings.shared);if(o==="axis"){var u=B0(a,I0({clientX:n.touches[0].clientX,clientY:n.touches[0].clientY,currentTarget:n.currentTarget}));u?.activeIndex!=null&&t.dispatch(Qj({activeIndex:u.activeIndex,activeDataKey:void 0,activeCoordinate:u.activeCoordinate}))}else if(o==="item"){var s,f=n.touches[0],d=document.elementFromPoint(f.clientX,f.clientY);if(!d||!d.getAttribute)return;var h=d.getAttribute(L8),p=(s=d.getAttribute($8))!==null&&s!==void 0?s:void 0,g=mH(t.getState(),h,p);t.dispatch(z9({activeDataKey:p,activeIndex:h,activeCoordinate:g}))}}});var gH=cO({brush:rI,cartesianAxis:$B,chartData:Z$,errorBars:VB,graphicalItems:jB,layout:c8,legend:gN,options:Y$,polarAxis:pB,polarOptions:hH,referenceElements:sI,rootProps:fH,tooltip:N9}),vH=function(t){return PP({reducer:gH,preloadedState:t,middleware:n=>n({serializableCheck:!1}).concat([QC.middleware,FC.middleware,q0.middleware,nM.middleware,aM.middleware]),enhancers:n=>{var a=n;return typeof n=="function"&&(a=n()),a.concat(wO({type:"raf"}))},devTools:zo.devToolsEnabled})};function yH(e){var{preloadedState:t,children:n,reduxStoreName:a}=e,o=Tn(),u=x.useRef(null);if(o)return n;u.current==null&&(u.current=vH(t));var s=Tv;return x.createElement(cH,{context:s,store:u.current},n)}function bH(e){var{layout:t,margin:n}=e,a=Vt(),o=Tn();return x.useEffect(()=>{o||(a(o8(t)),a(i8(n)))},[a,o,t,n]),null}function xH(e){var t=Vt();return x.useEffect(()=>{t(dH(e))},[t,e]),null}var wH=["children"];function SH(e,t){if(e==null)return{};var n,a,o=EH(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function EH(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function uf(){return uf=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},uf.apply(null,arguments)}var AH={width:"100%",height:"100%",display:"block"},OH=x.forwardRef((e,t)=>{var n=YO(),a=GO(),o=XO();if(!Ao(n)||!Ao(a))return null;var{children:u,otherAttributes:s,title:f,desc:d}=e,h,p;return typeof s.tabIndex=="number"?h=s.tabIndex:h=o?0:void 0,typeof s.role=="string"?p=s.role:p=o?"application":void 0,x.createElement(DA,uf({},s,{title:f,desc:d,role:p,tabIndex:h,width:n,height:a,style:AH,ref:t}),u)}),TH=e=>{var{children:t}=e,n=ve(Mf);if(!n)return null;var{width:a,height:o,y:u,x:s}=n;return x.createElement(DA,{width:a,height:o,x:s,y:u},t)},zE=x.forwardRef((e,t)=>{var{children:n}=e,a=SH(e,wH),o=Tn();return o?x.createElement(TH,null,n):x.createElement(OH,uf({ref:t},a),n)});function jH(){var e=Vt(),[t,n]=x.useState(null),a=ve(R8);return x.useEffect(()=>{if(t!=null){var o=t.getBoundingClientRect(),u=o.width/t.offsetWidth;cn(u)&&u!==a&&e(u8(u))}},[t,e,a]),n}function PE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function CH(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?PE(Object(n),!0).forEach(function(a){MH(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):PE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function MH(e,t,n){return(t=kH(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function kH(e){var t=_H(e,"string");return typeof t=="symbol"?t:t+""}function _H(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function xi(){return xi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},xi.apply(null,arguments)}var DH=()=>(aU(),null);function cf(e){if(typeof e=="number")return e;if(typeof e=="string"){var t=parseFloat(e);if(!Number.isNaN(t))return t}return 0}var zH=x.forwardRef((e,t)=>{var n,a,o=x.useRef(null),[u,s]=x.useState({containerWidth:cf((n=e.style)===null||n===void 0?void 0:n.width),containerHeight:cf((a=e.style)===null||a===void 0?void 0:a.height)}),f=x.useCallback((h,p)=>{s(g=>{var y=Math.round(h),b=Math.round(p);return g.containerWidth===y&&g.containerHeight===b?g:{containerWidth:y,containerHeight:b}})},[]),d=x.useCallback(h=>{if(typeof t=="function"&&t(h),h!=null){var{width:p,height:g}=h.getBoundingClientRect();f(p,g);var y=E=>{var{width:S,height:w}=E[0].contentRect;f(S,w)},b=new ResizeObserver(y);b.observe(h),o.current=b}},[t,f]);return x.useEffect(()=>()=>{var h=o.current;h?.disconnect()},[f]),x.createElement(x.Fragment,null,x.createElement(_f,{width:u.containerWidth,height:u.containerHeight}),x.createElement("div",xi({ref:d},e)))}),PH=x.forwardRef((e,t)=>{var{width:n,height:a}=e,[o,u]=x.useState({containerWidth:cf(n),containerHeight:cf(a)}),s=x.useCallback((d,h)=>{u(p=>{var g=Math.round(d),y=Math.round(h);return p.containerWidth===g&&p.containerHeight===y?p:{containerWidth:g,containerHeight:y}})},[]),f=x.useCallback(d=>{if(typeof t=="function"&&t(d),d!=null){var{width:h,height:p}=d.getBoundingClientRect();s(h,p)}},[t,s]);return x.createElement(x.Fragment,null,x.createElement(_f,{width:o.containerWidth,height:o.containerHeight}),x.createElement("div",xi({ref:f},e)))}),NH=x.forwardRef((e,t)=>{var{width:n,height:a}=e;return x.createElement(x.Fragment,null,x.createElement(_f,{width:n,height:a}),x.createElement("div",xi({ref:t},e)))}),RH=x.forwardRef((e,t)=>{var{width:n,height:a}=e;return Kr(n)||Kr(a)?x.createElement(PH,xi({},e,{ref:t})):x.createElement(NH,xi({},e,{ref:t}))});function LH(e){return e===!0?zH:RH}var $H=x.forwardRef((e,t)=>{var{children:n,className:a,height:o,onClick:u,onContextMenu:s,onDoubleClick:f,onMouseDown:d,onMouseEnter:h,onMouseLeave:p,onMouseMove:g,onMouseUp:y,onTouchEnd:b,onTouchMove:E,onTouchStart:S,style:w,width:j,responsive:M,dispatchTouchEvents:k=!0}=e,P=x.useRef(null),D=Vt(),[L,Y]=x.useState(null),[Q,W]=x.useState(null),le=jH(),te=zv(),ae=te?.width>0?te.width:j,ue=te?.height>0?te.height:o,ge=x.useCallback(J=>{le(J),typeof t=="function"&&t(J),Y(J),W(J),J!=null&&(P.current=J)},[le,t,Y,W]),ye=x.useCallback(J=>{D(ZC(J)),D(Rn({handler:u,reactEvent:J}))},[D,u]),$=x.useCallback(J=>{D(Gg(J)),D(Rn({handler:h,reactEvent:J}))},[D,h]),X=x.useCallback(J=>{D(Zj()),D(Rn({handler:p,reactEvent:J}))},[D,p]),oe=x.useCallback(J=>{D(Gg(J)),D(Rn({handler:g,reactEvent:J}))},[D,g]),fe=x.useCallback(()=>{D(tM())},[D]),Se=x.useCallback(J=>{D(eM(J.key))},[D]),Re=x.useCallback(J=>{D(Rn({handler:s,reactEvent:J}))},[D,s]),Oe=x.useCallback(J=>{D(Rn({handler:f,reactEvent:J}))},[D,f]),je=x.useCallback(J=>{D(Rn({handler:d,reactEvent:J}))},[D,d]),qe=x.useCallback(J=>{D(Rn({handler:y,reactEvent:J}))},[D,y]),Be=x.useCallback(J=>{D(Rn({handler:S,reactEvent:J}))},[D,S]),Ht=x.useCallback(J=>{k&&D(rM(J)),D(Rn({handler:E,reactEvent:J}))},[D,k,E]),zt=x.useCallback(J=>{D(Rn({handler:b,reactEvent:J}))},[D,b]),sn=LH(M);return x.createElement(pC.Provider,{value:L},x.createElement(KD.Provider,{value:Q},x.createElement(sn,{width:ae??w?.width,height:ue??w?.height,className:nt("recharts-wrapper",a),style:CH({position:"relative",cursor:"default",width:ae,height:ue},w),onClick:ye,onContextMenu:Re,onDoubleClick:Oe,onFocus:fe,onKeyDown:Se,onMouseDown:je,onMouseEnter:$,onMouseLeave:X,onMouseMove:oe,onMouseUp:qe,onTouchEnd:zt,onTouchMove:Ht,onTouchStart:Be,ref:ge},x.createElement(DH,null),n)))}),UH=["width","height","responsive","children","className","style","compact","title","desc"];function BH(e,t){if(e==null)return{};var n,a,o=IH(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function IH(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var qH=x.forwardRef((e,t)=>{var{width:n,height:a,responsive:o,children:u,className:s,style:f,compact:d,title:h,desc:p}=e,g=BH(e,UH),y=pr(g);return d?x.createElement(x.Fragment,null,x.createElement(_f,{width:n,height:a}),x.createElement(zE,{otherAttributes:y,title:h,desc:p},u)):x.createElement($H,{className:s,style:f,width:n,height:a,responsive:o,onClick:e.onClick,onMouseLeave:e.onMouseLeave,onMouseEnter:e.onMouseEnter,onMouseMove:e.onMouseMove,onMouseDown:e.onMouseDown,onMouseUp:e.onMouseUp,onContextMenu:e.onContextMenu,onDoubleClick:e.onDoubleClick,onTouchStart:e.onTouchStart,onTouchMove:e.onTouchMove,onTouchEnd:e.onTouchEnd},x.createElement(zE,{otherAttributes:y,title:h,desc:p,ref:t},x.createElement(dI,null,u)))});function Kg(){return Kg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Kg.apply(null,arguments)}var HH={top:5,right:5,bottom:5,left:5},YH={accessibilityLayer:!0,layout:"horizontal",stackOffset:"none",barCategoryGap:"10%",barGap:4,margin:HH,reverseStackOrder:!1,syncMethod:"index",responsive:!1},GH=x.forwardRef(function(t,n){var a,o=Hn(t.categoricalChartProps,YH),{chartName:u,defaultTooltipEventType:s,validateTooltipEventTypes:f,tooltipPayloadSearcher:d,categoricalChartProps:h}=t,p={chartName:u,defaultTooltipEventType:s,validateTooltipEventTypes:f,tooltipPayloadSearcher:d,eventEmitter:void 0};return x.createElement(yH,{preloadedState:{options:p},reduxStoreName:(a=h.id)!==null&&a!==void 0?a:u},x.createElement(nI,{chartData:h.data}),x.createElement(bH,{layout:o.layout,margin:o.margin}),x.createElement(xH,{accessibilityLayer:o.accessibilityLayer,barCategoryGap:o.barCategoryGap,maxBarSize:o.maxBarSize,stackOffset:o.stackOffset,barGap:o.barGap,barSize:o.barSize,syncId:o.syncId,syncMethod:o.syncMethod,className:o.className}),x.createElement(qH,Kg({},o,{ref:n})))}),KH=["axis"],XH=x.forwardRef((e,t)=>x.createElement(GH,{chartName:"LineChart",defaultTooltipEventType:"axis",validateTooltipEventTypes:KH,tooltipPayloadSearcher:q$,categoricalChartProps:e,ref:t}));const NE=T.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,RE=T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`,VH=T.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
`,ZH=T.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`,QH=T.div`
  font-size: 12px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
`,Fm=T.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;

  &:last-child {
    margin-bottom: 0;
  }
`,Wm=T.span`
  font-weight: 600;
  color: #1f2937;
`,FH=e=>{const{active:t,payload:n}=e;if(!t||!n||!n.length)return null;const a=n[0].payload;return A.jsxs(ZH,{children:[A.jsxs(QH,{children:["Session ",a.sessionNumber]}),A.jsxs(Fm,{children:["Date: ",A.jsx(Wm,{children:a.date})]}),A.jsxs(Fm,{children:["Average:"," ",A.jsx(Wm,{children:a.averagePerArrow.toFixed(2)})]}),A.jsxs(Fm,{children:["Score: ",A.jsx(Wm,{children:a.totalScore})," (",a.arrowCount," arrows)"]})]})},WH=({sessions:e,onSessionClick:t})=>{const n=e.map((o,u)=>({sessionNumber:u+1,averagePerArrow:o.average,sessionId:o.id,date:new Date(o.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric"}),totalScore:o.totalScore,arrowCount:o.arrowCount})).reverse(),a=o=>{t&&t(o.sessionId)};return e.length===0?A.jsxs(NE,{children:[A.jsx(RE,{children:"Session Consistency"}),A.jsx(VH,{children:"No session data available. Start recording sessions to see your consistency trends!"})]}):A.jsxs(NE,{children:[A.jsx(RE,{children:"Session Consistency"}),A.jsx(fN,{width:"100%",height:300,children:A.jsxs(XH,{data:n,margin:{top:5,right:20,left:0,bottom:5},children:[A.jsx(UC,{strokeDasharray:"3 3",stroke:"#e5e7eb"}),A.jsx(XC,{dataKey:"sessionNumber",label:{value:"Session Number",position:"insideBottom",offset:-5,style:{fontSize:12,fill:"#6b7280"}},tick:{fontSize:12,fill:"#6b7280"},stroke:"#9ca3af"}),A.jsx(VC,{label:{value:"Average Per Arrow",angle:-90,position:"insideLeft",style:{fontSize:12,fill:"#6b7280"}},tick:{fontSize:12,fill:"#6b7280"},stroke:"#9ca3af",domain:[0,10]}),A.jsx(dU,{content:A.jsx(FH,{}),cursor:{stroke:"#3b82f6",strokeWidth:2}}),A.jsx(KC,{type:"monotone",dataKey:"averagePerArrow",stroke:"#3b82f6",strokeWidth:2,dot:{fill:"#3b82f6",r:4,cursor:t?"pointer":"default"},activeDot:{r:6,fill:"#2563eb",cursor:t?"pointer":"default",onClick:o=>{t&&o&&typeof o=="object"&&a(o)}}})]})})]})},JH=T.div`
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
`,eY=T.svg`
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
`,Fl=T.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`,tY=T.circle`
  stroke: ${e=>e.$isMiss?"#9ca3af":e.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${e=>e.$isMiss?"#6b7280":e.$isX?"#ff0000":"#ff6b6b"};
  opacity: ${e=>e.$isMiss?.7:.9};
`,nY=T.text`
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
`,rY=T.circle`
  fill: none;
  stroke: ${xo.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`,Xg=({size:e,arrows:t,width:n=300,height:a=300,showNumbers:o=!0,showArrowScores:u=!0,expansionFactor:s=1.5,"data-testid":f})=>{const d=eu[e],h=n*s,p=a*s,g=h/2,y=p/2,b=n/d.totalDiameter,E=[...d.rings].sort((S,w)=>w.outerRadius-S.outerRadius);return A.jsx(JH,{"data-testid":f,children:A.jsxs(eY,{width:h,height:p,viewBox:`0 0 ${h} ${p}`,children:[A.jsx("circle",{cx:g,cy:y,r:d.totalDiameter/2*b,fill:"#ffffff"}),E.map(S=>A.jsx("g",{children:A.jsx("circle",{cx:g,cy:y,r:S.outerRadius*b,fill:S.color,stroke:xo.RING_LINE,strokeWidth:S.ring%2===1?2:1})},S.ring)),A.jsx(rY,{cx:g,cy:y,r:d.xRingRadius*b}),o&&d.rings.map(S=>{const w=(S.innerRadius+S.outerRadius)/2*b,j=S.color===xo.WHITE?"#000000":"#ffffff",M=14;return A.jsxs("g",{children:[A.jsx(Fl,{x:g,y:y-w,fontSize:M,fill:j,children:S.score}),A.jsx(Fl,{x:g,y:y+w,fontSize:M,fill:j,children:S.score}),A.jsx(Fl,{x:g-w,y,fontSize:M,fill:j,children:S.score}),A.jsx(Fl,{x:g+w,y,fontSize:M,fill:j,children:S.score})]},`text-${S.ring}`)}),A.jsx(Fl,{x:g,y,fontSize:12,fill:"#000000",fontWeight:"bold",children:"X"}),t.map(S=>{const w=QE(S.x,S.y,n,a,e),j=w.x+(h-n)/2,M=w.y+(p-a)/2;return A.jsxs("g",{"data-arrow":"true",children:[A.jsx(tY,{cx:j,cy:M,r:6,$isX:S.isX,$isMiss:S.isMiss,"data-arrow":"true"}),u&&A.jsx(nY,{x:j,y:M,$isMiss:S.isMiss,children:S.isMiss?"M":S.isX?"X":S.score})]},S.id)})]})})},LE=T.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,ss=T.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #3b82f6;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
`,fs=T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`,ds=T.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 4px;
`,hs=T.span`
  cursor: help;
  color: #9ca3af;
  font-size: 14px;
`,ps=T.div`
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
`,ms=T.span`
  font-size: 16px;
  font-weight: 600;
  color: #6b7280;
  margin-left: 4px;
`,aY=T.div`
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-transform: capitalize;
  background: ${e=>{switch(e.$assessment){case"excellent":return"#d1fae5";case"good":return"#dbeafe";case"fair":return"#fef3c7";case"needs-work":return"#fee2e2";default:return"#f3f4f6"}}};
  color: ${e=>{switch(e.$assessment){case"excellent":return"#065f46";case"good":return"#1e40af";case"fair":return"#92400e";case"needs-work":return"#991b1b";default:return"#374151"}}};
`,iY=T.div`
  margin-top: 4px;
`,oY=T.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`,lY=T.div`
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
`,gs=T.div`
  position: relative;
`,uY=({metrics:e})=>{const[t,n]=x.useState(null),a=s=>f=>{const d=f.currentTarget.getBoundingClientRect();n({text:s,x:d.left+d.width/2,y:d.top-10})},o=()=>{n(null)};if(!e)return A.jsx(LE,{children:A.jsxs(oY,{children:["Select a session to view grouping analysis.",A.jsx("br",{}),"Requires at least 3 arrows to calculate grouping metrics."]})});const u=s=>s.toFixed(2);return A.jsxs(LE,{children:[A.jsx(gs,{children:A.jsxs(ss,{children:[A.jsx(fs,{children:A.jsxs(ds,{children:["Mean Radius (MR)",A.jsx(hs,{onMouseEnter:a("Average distance of all arrows from the group center"),onMouseLeave:o,children:"ⓘ"})]})}),A.jsxs(ps,{children:[u(e.meanRadius),A.jsx(ms,{children:"cm"})]})]})}),A.jsx(gs,{children:A.jsxs(ss,{children:[A.jsx(fs,{children:A.jsxs(ds,{children:["CEP",A.jsx(hs,{onMouseEnter:a("Circular Error Probable: radius containing 50% of arrows (≈ 0.94 × MR)"),onMouseLeave:o,children:"ⓘ"})]})}),A.jsxs(ps,{children:[u(e.cep),A.jsx(ms,{children:"cm"})]})]})}),A.jsx(gs,{children:A.jsxs(ss,{children:[A.jsx(fs,{children:A.jsxs(ds,{children:["Radial SD",A.jsx(hs,{onMouseEnter:a("Standard deviation of arrow distances from center"),onMouseLeave:o,children:"ⓘ"})]})}),A.jsxs(ps,{children:[u(e.radialStdDev),A.jsx(ms,{children:"cm"})]})]})}),A.jsx(gs,{children:A.jsxs(ss,{children:[A.jsx(fs,{children:A.jsxs(ds,{children:["Extreme Spread",A.jsx(hs,{onMouseEnter:a("Maximum distance between any two arrows in the group"),onMouseLeave:o,children:"ⓘ"})]})}),A.jsxs(ps,{children:[u(e.extremeSpread),A.jsx(ms,{children:"cm"})]})]})}),A.jsx(iY,{children:A.jsx(aY,{$assessment:e.assessment,children:e.assessment.replace("-"," ")})}),t&&A.jsx(lY,{style:{left:t.x,top:t.y,transform:"translateX(-50%) translateY(-100%)"},children:t.text})]})},$E=T.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,UE=T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`,cY=T.div`
  margin-bottom: 20px;
`,sY=T.select`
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
`,fY=T.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`,dY=T.div`
  display: flex;
  flex-direction: column;
`,hY=T.div`
  display: flex;
  flex-direction: column;
`,pY=T.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`,mY=T.div`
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
`,gY=({data:e})=>{const[t,n]=x.useState(""),a=e.sessions.filter(d=>e.groupingMetrics[d.id]&&d.arrowCount>=3);Yr.useEffect(()=>{a.length>0&&!t&&n(a[0].id)},[a,t]);const o=a.find(d=>d.id===t),u=o?e.groupingMetrics[o.id]:null,s=o?o.ends.flatMap(d=>d.arrows):[],f=o?.ends[0]?.targetSize||"40cm";return a.length===0?A.jsxs($E,{children:[A.jsx(UE,{children:"Grouping Analysis"}),A.jsxs(pY,{children:["No sessions with sufficient data for grouping analysis.",A.jsx("br",{}),"Grouping metrics require at least 3 arrows per session."]})]}):A.jsxs($E,{children:[A.jsx(UE,{children:"Grouping Analysis"}),A.jsx(cY,{children:A.jsx(sY,{value:t,onChange:d=>n(d.target.value),children:a.map((d,h)=>{const p=new Date(d.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});return A.jsxs("option",{value:d.id,children:["Session ",a.length-h,": ",p," (",d.arrowCount," arrows, ",d.totalScore," points)"]},d.id)})})}),A.jsxs(fY,{children:[A.jsx(dY,{children:A.jsx(mY,{children:o&&A.jsx(Xg,{size:f,arrows:s,width:400,height:400,showNumbers:!1,showArrowScores:!0})})}),A.jsx(hY,{children:A.jsx(uY,{metrics:u})})]})]})},vY=T.div`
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
`,yY=T.div`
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
`,bY=T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 2px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,xY=T.h2`
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`,wY=T.button`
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
`,SY=T.div`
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
`,EY=T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 80px 20px;
  color: #6b7280;
  font-size: 16px;
`,AY=T.div`
  padding: 40px 20px;
  text-align: center;
`,OY=T.h3`
  font-size: 18px;
  font-weight: 600;
  color: #ef4444;
  margin: 0 0 12px 0;
`,TY=T.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`,jY=T.button`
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
`,CY=({isOpen:e,onClose:t})=>{const{data:n,loading:a,error:o,filters:u,setFilters:s,refetch:f}=TD(void 0,e);x.useEffect(()=>{const h=p=>{p.key==="Escape"&&e&&t()};return e&&(document.addEventListener("keydown",h),document.body.style.overflow="hidden"),()=>{document.removeEventListener("keydown",h),document.body.style.overflow="unset"}},[e,t]);const d=h=>{h.target===h.currentTarget&&t()};return e?A.jsx(vY,{$isOpen:e,onClick:d,children:A.jsxs(yY,{children:[A.jsxs(bY,{children:[A.jsx(xY,{children:"Performance Metrics"}),A.jsx(wY,{onClick:t,"aria-label":"Close modal",children:"×"})]}),A.jsxs(SY,{children:[A.jsx(PD,{filters:u,onFiltersChange:s}),a&&A.jsx(EY,{children:"Loading metrics..."}),o&&A.jsxs(AY,{children:[A.jsx(OY,{children:"Error Loading Metrics"}),A.jsx(TY,{children:o}),A.jsx(jY,{onClick:f,children:"Retry"})]}),!a&&!o&&n&&A.jsxs(A.Fragment,{children:[A.jsx(RD,{summary:n.summary}),A.jsx(WH,{sessions:n.sessions}),A.jsx(gY,{data:n})]})]})]})}):null},MY=T.button`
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
`,BE=()=>{const[e,t]=x.useState(!1),n=x.useRef(null),a=()=>{t(!0)},o=()=>{t(!1)};return A.jsxs(A.Fragment,{children:[A.jsx(MY,{ref:n,onClick:a,"aria-label":"View Performance Metrics",title:"View Performance Metrics","data-testid":"metrics-button",children:"📊"}),A.jsx(CY,{isOpen:e,onClose:o})]})};class kY{constructor(){on(this,"listeners",new Set);on(this,"_isOnline",Fg);on(this,"handleOnline",()=>{this._isOnline=!0,this.notifyListeners(!0)});on(this,"handleOffline",()=>{this._isOnline=!1,this.notifyListeners(!1)})}async verifyConnectivity(){}get isOnline(){return this._isOnline}addListener(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}notifyListeners(t){this.listeners.forEach(n=>{try{n(t)}catch{}})}async checkConnectivity(){return await this.verifyConnectivity(),this._isOnline}destroy(){window.removeEventListener("online",this.handleOnline),window.removeEventListener("offline",this.handleOffline),this.listeners.clear()}}const za=new kY;function _Y(){const[e,t]=Yr.useState(za.isOnline);return Yr.useEffect(()=>za.addListener(t),[]),e}function Qn(){return za.isOnline}function DY(e,t){return t?e.sessionToken&&e.sessionToken!==t?{action:"drop",reason:"token-mismatch"}:!e.sessionToken&&e.type!=="upload-picture"?{action:"drop",reason:"no-item-token"}:{action:"replay",token:e.sessionToken??t}:{action:"defer"}}function zY(e){return{"Content-Type":"application/json","X-Session-Token":e}}const IE=5,PY=1e3,NY=6e4;class RY{constructor(){on(this,"listeners",new Set);on(this,"isSyncing",!1);on(this,"pendingCount",0);on(this,"lastSyncTime");on(this,"lastError");on(this,"syncIntervalId");on(this,"handleNetworkChange",t=>{t&&!this.isSyncing&&setTimeout(()=>this.syncAll(),1e3)});za.addListener(this.handleNetworkChange),this.updatePendingCount(),this.syncIntervalId=window.setInterval(()=>{za.isOnline&&!this.isSyncing&&this.syncAll()},3e4)}async updatePendingCount(){try{const t=await op();this.pendingCount=t.length,this.notifyListeners()}catch{}}getStatus(){return{isSyncing:this.isSyncing,pendingCount:this.pendingCount,lastSyncTime:this.lastSyncTime,lastError:this.lastError}}addListener(t){return this.listeners.add(t),t(this.getStatus()),()=>{this.listeners.delete(t)}}notifyListeners(){const t=this.getStatus();this.listeners.forEach(n=>{try{n(t)}catch{}})}async syncAll(){if(!this.isSyncing&&za.isOnline){this.isSyncing=!0,this.lastError=void 0,this.notifyListeners();try{const t=await op();if(t.length===0)return;const n=t.sort((a,o)=>a.timestamp-o.timestamp);for(const a of n)await this.syncItem(a);this.lastSyncTime=Date.now()}catch(t){this.lastError=t instanceof Error?t.message:"Unknown error"}finally{this.isSyncing=!1,await this.updatePendingCount()}}}async syncItem(t){const n=Ok(t);try{const a=await _a(),o=DY(n,a);if(o.action==="defer")return;if(o.action==="drop"){await Ul(n.id);return}if(n.type==="upload-picture")await this.syncPictureUpload(n,o.token);else{const u=await fetch(n.endpoint,{method:n.method,headers:zY(o.token),body:JSON.stringify(n.data)});if(!u.ok){if(u.status===401||u.status===403){const s=await u.json().catch(()=>({}));if(s.code!=="ORIGIN_NOT_ALLOWED"&&(s.code==="SESSION_NOT_FOUND"||s.error?.includes("expired")||s.error?.includes("invalid"))){await Ul(n.id);return}}throw new Error(`HTTP ${u.status}: ${u.statusText}`)}await Ul(n.id)}}catch(a){if(n.retryCount+=1,n.lastError=a instanceof Error?a.message:"Unknown error",n.retryCount>=IE)await D1(n);else{const o=Math.min(PY*Math.pow(2,n.retryCount),NY);await D1(n),await new Promise(u=>setTimeout(u,o))}}}async syncPictureUpload(t,n){try{const a=t.data,{pictureId:o,sessionId:u,endId:s}=a,f=await Tk(o);if(!f)throw new Error(`Picture ${o} not found in offline storage`);if(!f.blob)throw new Error(`Picture ${o} has no blob data`);const d=new FormData,h=new File([f.blob],`picture_${o}.jpg`,{type:f.mimeType});d.append("endPicture",h);const p=await fetch(t.endpoint,{method:"POST",headers:{"X-Session-Token":n},body:d});if(!p.ok){const y=await p.text();throw new Error(`HTTP ${p.status}: ${p.statusText} - ${y}`)}const g=await p.json();await jk(o),await Ul(t.id)}catch(a){throw a}}async triggerSync(){return this.syncAll()}async clearFailedSyncs(){const t=await op();for(const n of t)n.retryCount>=IE&&await Ul(n.id);await this.updatePendingCount()}destroy(){this.syncIntervalId&&clearInterval(this.syncIntervalId),this.listeners.clear()}}const sf=new RY;function LY(){const[e,t]=Yr.useState(sf.getStatus());return Yr.useEffect(()=>sf.addListener(t),[]),e}function $Y(){return sf.triggerSync()}const Fn=e=>e.startsWith("offline_");function qE(e,t,n){const a=e.ends.map(f=>t.includes(f.id)&&f.arrows.some(d=>d.id===n.id)?{...f,arrows:f.arrows.filter(d=>d.id!==n.id),endTotal:f.endTotal-n.score}:f),o=a.flatMap(f=>f.arrows),u=a.reduce((f,d)=>f+d.endTotal,0),s=o.length;return{...e,ends:a,totalScore:u,arrowCount:s,xCount:o.filter(f=>f.isX).length,tenCount:o.filter(f=>f.score===10).length,average:s>0?u/s:0}}function UY(e){const{targetSize:t,distance:n}=e,[a,o]=x.useState(null),[u,s]=x.useState(!0),f=x.useMemo(()=>a&&a.ends[a.ends.length-1]||null,[a]),d=a?.isComplete||!1,h=!!(f&&!u),p=f?f.arrows.length>0:!1,g=x.useRef(null);x.useLayoutEffect(()=>{g.current=a},[a]);const y=x.useRef(!1),[b,E]=x.useState(!1),S=x.useRef(!1),w=x.useRef(null),j=x.useRef(new Map),M=x.useRef(new Map),k=x.useRef(Promise.resolve()),P=x.useRef(Promise.resolve()),D=x.useRef(new Map),L=x.useRef(Promise.resolve()),Y=x.useRef(new Set),Q=x.useCallback(q=>j.current.get(q)??q,[]),W=x.useCallback(q=>{const N=k.current.then(q);return k.current=N.catch(()=>{}),N},[]),le=x.useCallback((q,N,K)=>{const ne=q.map(Q);if(ne.every(re=>!Fn(re)))return K(ne);const V=ne.map(re=>Fn(re)?M.current.get(re):Promise.resolve(re));if(V.some(re=>!re))return null;const ie=P.current.then(async()=>{const re=await Promise.all(V);return re.some(me=>!me)?null:K(re)});return P.current=ie.catch(()=>{}),ie},[Q]),te=x.useCallback(async(q,N,K)=>{const ne=await Bc(q);for(const V of ne)await z1({...V,endId:N,sessionId:K??V.sessionId})},[]),ae=x.useCallback(async q=>{const N=(await Ic(q)).sort((K,ne)=>K.endNumber-ne.endNumber);return Promise.all(N.map(async K=>({end:K,arrows:(await Bc(K.id)).filter(ne=>!ne.isSynced&&!D.current.has(ne.id)).sort((ne,V)=>ne.timestamp-V.timestamp)})))},[]),ue=x.useCallback(async q=>{const N=await cr(q);return N?(await ae(q)).some(({arrows:ne})=>ne.length>0)?(N.isSynced&&await zr({...N,isSynced:!1}),!1):(N.isSynced||await zr({...N,isSynced:!0}),!0):!1},[ae]),ge=x.useCallback(async(q,N)=>{if(!N)return;const K=await cr(q);K&&K.backendStartTime!==N&&await zr({...K,backendStartTime:N})},[]),ye=x.useCallback(async(q,N,{markSynced:K,backendStartTime:ne})=>{const V=N.get(q.sessionId);await W(async()=>{try{await P1(q.sessionId,V),await ge(V,ne);for(const[ie,re]of N)ie!==q.sessionId&&(await qc(ie,re),await te(ie,re,V));K&&await ue(V),await Hc(N)}catch{}N.forEach((ie,re)=>j.current.set(re,ie))}),o(ie=>!ie||ie.id!==q.sessionId?ie:{...ie,id:V,ends:ie.ends.map(re=>N.has(re.id)?{...re,id:N.get(re.id)}:re)})},[W,te,ue,ge]),$=x.useCallback(async(q,N)=>{let K=()=>{};const ne=await W(async()=>{const ie=await N1(q);return!ie||ie.isSynced?null:(D.current.set(q,new Promise(re=>{K=re})),ie)});if(!ne)return!1;let V=null;try{return V=(await lp.addArrow(N,{x:ne.x,y:ne.y,score:ne.score,isX:ne.isX,isMiss:ne.score===0,timestamp:ne.timestamp}))?.id??null,await W(()=>up(q,V??void 0)),!0}finally{D.current.delete(q),K(V)}},[W]),X=x.useCallback(async q=>{const N=q.id,K=await ae(N);let ne=0;const V=K.some(({end:re,arrows:me})=>me.length>0&&!Fn(Q(re.id)));let ie=null;if(V)try{const re=await Wn.getSession(N);ie=new Map(re.ends.map(me=>[me.id,[...me.arrows]]))}catch(re){return re instanceof Ck&&re.status===404?(await W(async()=>{const me=await cr(N);me&&!me.isSynced&&await zr({...me,isSynced:!0})}),"orphaned"):K.reduce((me,de)=>me+de.arrows.length,0)}for(let re=0;re<K.length;re++){const{end:me,arrows:de}=K[re];if(de.length===0)continue;let he=Q(me.id);if(Fn(he)){const ze=M.current.get(me.id);he=ze&&await ze||he}if(Fn(he))try{const ze=await Wn.createEnd(N,{bowType:q.settings.bowType,distance:q.settings.distance,targetSize:q.settings.targetSize});if(!ze.id)throw new Error("No end id returned");const Le=me.id,Ae=ze.id;await W(async()=>{await qc(Le,Ae),await te(Le,Ae),await Hc(new Map([[Le,Ae]])),j.current.set(Le,Ae)}),M.current.delete(Le),he=Ae}catch{ne+=K.slice(re).reduce((Le,Ae)=>Le+Ae.arrows.length,0);break}let Ce=0;const He=ie?.get(he)??[];for(const ze of de){const Le=He.findIndex(Ae=>Ae.timestamp===ze.timestamp);if(Le!==-1){const[Ae]=He.splice(Le,1);await W(()=>up(ze.id,Ae.id));continue}try{await $(ze.id,he)&&Ce++}catch{ne++}}Ce>0&&(q.isComplete||re<K.length-1)&&await Wn.finishEnd(N,he).catch(ze=>{})}return ne},[ae,Q,W,te,$]),oe=x.useCallback(q=>{const N=L.current.then(async()=>{await Promise.allSettled([...D.current.values()]);let K=await cr(q);if(!K||K.isSynced)return;if(Fn(K.id)){if(!K.isComplete||Y.current.has(K.id))return;const V=K.id,ie=(await Ic(V)).sort((he,Ce)=>he.endNumber-Ce.endNumber);if(ie.length===0)return;const re=await cp.createInitialSession({targetSize:K.settings.targetSize,bowType:K.settings.bowType,distance:{value:parseInt(K.settings.distance.replace(/[^0-9]/g,""),10),label:K.settings.distance}}),me=re.session.id,de=new Map([[V,me],[ie[0].id,re.initialEnd.id]]);if(await W(async()=>{await P1(V,me),await ge(me,re.session.startTime||Date.now()),await qc(ie[0].id,re.initialEnd.id),await te(ie[0].id,re.initialEnd.id,me),await Hc(de),de.forEach((he,Ce)=>j.current.set(Ce,he))}),K=await cr(me),!K)return}const ne=await X(K);if(ne!=="orphaned"){if(ne>0)throw new Error(`${ne} arrow(s) of session ${K.id} not uploaded yet`);if(K.isComplete){await Wn.updateSession(K.id,{endTime:Math.max(K.endTime??K.lastModified,(K.backendStartTime??0)+1),isComplete:!0});const V=K.id;await W(()=>ue(V))}}});return L.current=N.catch(()=>{}),N},[W,te,X,ue,ge]),fe=x.useCallback((q,N)=>{q.backendState="pending",Y.current.add(q.sessionId);const K=(async()=>{let ne;try{const V=await cp.createInitialSession(N);ne={sessionId:V.session.id,endId:V.initialEnd.id,startTime:V.session.startTime}}catch{return q.backendState="local",M.current.delete(q.sessionId),M.current.delete(q.endId),Y.current.delete(q.sessionId),null}return await ye(q,new Map([[q.sessionId,ne.sessionId],[q.endId,ne.endId]]),{markSynced:!0,backendStartTime:ne.startTime}),q.backendState="created",Y.current.delete(q.sessionId),ne})();M.current.set(q.sessionId,K.then(ne=>ne?.sessionId??null)),M.current.set(q.endId,K.then(ne=>ne?.endId??null))},[ye]),Se=x.useCallback(q=>{if(q.backendState!=="local"||!Qn())return;q.backendState="pending",Y.current.add(q.sessionId);let N=()=>{};const K=new Promise(ie=>{N=ie}),ne=[],V=()=>{q.backendState="local",ne.forEach(ie=>M.current.delete(ie)),Y.current.delete(q.sessionId),N(null)};(async()=>{const ie=await W(async()=>{const He=await cr(q.sessionId);if(!He||He.isComplete)return null;const ze=(await Ic(q.sessionId)).sort((Ae,Ye)=>Ae.endNumber-Ye.endNumber),Le=await Promise.all(ze.map(async Ae=>({end:Ae,arrows:(await Bc(Ae.id)).sort((Ye,Pe)=>Ye.timestamp-Pe.timestamp)})));for(const Ae of[q.sessionId,...ze.map(Ye=>Ye.id)])ne.push(Ae),M.current.set(Ae,K.then(Ye=>Ye?.get(Ae)??null));return{record:He,endsWithArrows:Le}});if(!ie||ie.endsWithArrows.length===0){V(),oe(q.sessionId).catch(He=>{});return}const re=ie.record.settings;let me;try{me=await cp.createInitialSession({targetSize:re.targetSize,bowType:re.bowType,distance:{value:parseInt(re.distance.replace(/[^0-9]/g,""),10),label:re.distance}})}catch{V();return}const de=me.session.id,he=new Map([[q.sessionId,de]]),{endsWithArrows:Ce}=ie;for(let He=0;He<Ce.length;He++){const{end:ze,arrows:Le}=Ce[He];try{const Ae=He===0?me.initialEnd.id:(await Wn.createEnd(de,{bowType:re.bowType,distance:re.distance,targetSize:re.targetSize})).id;he.set(ze.id,Ae);for(const Ye of Le)try{await $(Ye.id,Ae)}catch{}He<Ce.length-1&&await Wn.finishEnd(de,Ae).catch(Ye=>{})}catch{break}}await ye(q,he,{markSynced:!1,backendStartTime:me.session.startTime}),q.backendState="created",Y.current.delete(q.sessionId),N(he),sf.triggerSync().catch(()=>{}),oe(de).catch(He=>{})})().catch(ie=>{q.backendState==="pending"&&V()})},[W,ye,oe,$]),Re=x.useCallback((q,N)=>{const K=w.current;if(!K||K.sessionId!==q.id)return;const ne={targetSize:N.targetSize||t,bowType:N.bowType||e.bowType||"recurve",distance:N.distance||n};if(!K.localPersist){const V=Date.now();K.localPersist=W(async()=>{await zr({id:K.sessionId,startTime:K.startTime,totalScore:0,arrowCount:0,xCount:0,tenCount:0,average:0,isComplete:!1,isSynced:!1,lastModified:V,settings:{bowType:ne.bowType||"recurve",distance:ne.distance.label,targetSize:ne.targetSize},endIds:[K.endId]}),await R1({id:K.endId,sessionId:K.sessionId,endNumber:1,arrowIds:[],isSynced:!1,lastModified:V})}),K.localPersist.catch(ie=>{})}K.backendState==="none"?Qn()?fe(K,ne):K.backendState="local":K.backendState==="local"&&Se(K)},[W,fe,Se,t,n,e.bowType]),Oe=x.useCallback(async(q=!1)=>{if(!(!q&&a)&&!(!q&&S.current)){S.current=!0,s(!0);try{const N=Qn();if(!q)try{const me=await L1();if(me.length>0&&N){const he=me.filter(Ce=>Ce.isComplete||!Fn(Ce.id));he.length>0&&Promise.all(he.map(Ce=>oe(Ce.id).catch(He=>{}))).then(()=>{})}const de=me.filter(he=>!he.isComplete);if(de.length>0){const he=de.sort((Le,Ae)=>Ae.lastModified-Le.lastModified)[0],Ce=await Ic(he.id),He=await Promise.all(Ce.map(async Le=>{const Ye=(await Bc(Le.id)).map(Nt=>({id:Nt.id,x:Nt.x,y:Nt.y,score:Nt.score,isX:Nt.isX,isMiss:Nt.score===0,timestamp:Nt.timestamp})),Pe=Ye.reduce((Nt,ra)=>Nt+ra.score,0),Pt=parseInt(he.settings.distance,10),mt=he.settings.distance.replace(/^\d+/,"");return{id:Le.id,endNumber:Le.endNumber,endTotal:Pe,arrows:Ye,bowType:he.settings.bowType,distance:{value:Pt,label:he.settings.distance,unit:mt},targetSize:he.settings.targetSize,numArrows:Ye.length}}));He.sort((Le,Ae)=>Le.endNumber-Ae.endNumber);const ze={id:he.id,startTime:he.startTime,endTime:he.endTime,totalScore:he.totalScore,arrowCount:he.arrowCount,xCount:he.xCount,tenCount:he.tenCount,average:he.average,ends:He,isComplete:he.isComplete};w.current=null,o(ze),s(!1),S.current=!1;return}}catch{}const K=`offline_session_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,ne=`offline_end_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,V=Date.now(),ie={id:ne,endNumber:1,endTotal:0,arrows:[],bowType:e.bowType||"recurve",distance:e.distance,targetSize:e.targetSize,numArrows:0},re={id:K,startTime:V,endTime:void 0,totalScore:0,arrowCount:0,xCount:0,tenCount:0,average:0,ends:[ie],isComplete:!1};w.current={sessionId:K,endId:ne,startTime:V,localPersist:null,backendState:"none"},o(re),s(!1)}catch{s(!1),S.current=!1}finally{S.current=!1}}},[a,e,oe]),je=x.useCallback(async(q,N,K,ne)=>{if(!f||!a)return;const V=f.targetSize??t,{x:ie,y:re}=Mk(q,N,K,ne,V),me=kk(ie,re,V),de={id:`arrow_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,x:ie,y:re,score:me.score,isX:me.isX,isMiss:me.score===0,timestamp:Date.now()};Re(a,f);let he=null,Ce=null;const He=Qn();He&&D.current.set(de.id,new Promise(Ae=>{he=Ye=>{D.current.delete(de.id),Ae(Ye)}}));const ze=()=>{const Ae=he;he=null,Ae?.(Ce)},Le=()=>W(async()=>{const Ae=await cr(Q(a.id));Ae?.isSynced&&await zr({...Ae,isSynced:!1})}).catch(()=>{});try{await W(async()=>{const Pe=Q(a.id),Pt=Q(f.id),mt={id:de.id,endId:Pt,sessionId:Pe,score:de.score,isX:de.isX,x:de.x,y:de.y,timestamp:de.timestamp,isSynced:!1};await z1(mt);const Nt=!Fn(Pe),ra=Qn(),Ai=await cr(Pe),Gn=Ai??a,aa=Nt&&ra&&Ai?.isSynced===!0,Je=Gn.totalScore+de.score,Kn=Gn.arrowCount+1,Ba={id:Pe,startTime:a.startTime,endTime:a.endTime,totalScore:Je,arrowCount:Kn,xCount:Gn.xCount+(de.isX?1:0),tenCount:Gn.tenCount+(de.score===10?1:0),average:Je/Kn,isComplete:a.isComplete,isSynced:!!aa,lastModified:Date.now(),settings:{bowType:f.bowType||"recurve",distance:f.distance?.label||n.label,targetSize:f.targetSize||t},endIds:a.ends.map(Ho=>Ho.id).filter(Ho=>Ho!==void 0).map(Q)};await zr(Ba)});const Ae=[f.id,Q(f.id)];o(Pe=>{if(!Pe)return Pe;const Pt=Pe.ends.map(Je=>Ae.includes(Je.id)?{...Je,arrows:[...Je.arrows,de],endTotal:Je.endTotal+de.score}:Je),mt=Pt.reduce((Je,Kn)=>Je+Kn.endTotal,0),Nt=Pt.reduce((Je,Kn)=>Je+Kn.arrows.length,0),ra=Pt.flatMap(Je=>Je.arrows),Ai=ra.filter(Je=>Je.isX).length,Gn=ra.filter(Je=>Je.score===10).length,aa=Nt>0?mt/Nt:0;return{...Pe,ends:Pt,totalScore:mt,arrowCount:Nt,xCount:Ai,tenCount:Gn,average:aa}});const Ye=He&&Qn()&&f.id?le([f.id],"arrow",([Pe])=>lp.addArrow(Pe,{x:de.x,y:de.y,score:de.score,isX:de.isX,isMiss:de.isMiss,timestamp:de.timestamp})):null;Ye?Ye.then(async Pe=>{if(!Pe){await Le();return}Ce=Pe.id??null,await W(()=>up(de.id,Pe.id??void 0))}).catch(async Pe=>{await Le()}).finally(ze):(await Le(),ze())}catch{ze()}},[f,a,t,n,Re,W,Q,le]),qe=x.useCallback(async()=>{if(y.current)return;const q=g.current,N=q?.ends[q.ends.length-1];if(!q||!N||N.arrows.length===0)return;const K=N.arrows[N.arrows.length-1];y.current=!0,E(!0);try{let ne,V;await W(async()=>{ne=(await N1(K.id))?.backendId,V=D.current.get(K.id),await _k(K.id);const re=Q(q.id),me=!Fn(re),de=Qn(),he=await cr(re),Ce=he??q,He=me&&de&&he?.isSynced===!0,ze=Math.max(Ce.arrowCount-1,0),Le=Ce.totalScore-K.score,Ae={id:re,startTime:q.startTime,endTime:q.endTime,totalScore:Le,arrowCount:ze,xCount:Ce.xCount-(K.isX?1:0),tenCount:Ce.tenCount-(K.score===10?1:0),average:ze>0?Le/ze:0,isComplete:q.isComplete,isSynced:!!He,lastModified:Date.now(),settings:{bowType:N.bowType||"recurve",distance:N.distance?.label||n.label,targetSize:N.targetSize||t},endIds:q.ends.map(Ye=>Ye.id).filter(Ye=>Ye!==void 0).map(Q)};await zr(Ae)});const ie=[N.id,Q(N.id)];if(g.current=qE(q,ie,K),o(re=>re&&qE(re,ie,K)),Qn()){const re=async de=>{const he=Q(de);return Fn(he)?await M.current.get(de)??null:he};(async()=>{let de=ne??(V?await V:null);if(!de&&N.id){const he=await re(q.id),Ce=await re(N.id);if(!he||!Ce)return"not on backend";de=(await Wn.getSession(he)).ends.find(ze=>ze.id===Ce)?.arrows.find(ze=>ze.timestamp===K.timestamp)?.id??null}return de?(await lp.removeArrow(de),"removed"):"not on backend"})().then(de=>{}).catch(de=>{})}}catch(ne){throw ne}finally{y.current=!1,E(!1)}},[n,t,W,Q]),Be=x.useCallback(async()=>{if(!(!f||f.arrows.length===0||!a))try{const q=`offline_end_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,N=f.endNumber+1,K={id:q,endNumber:N,endTotal:0,arrows:[],bowType:f.bowType,distance:f.distance,targetSize:f.targetSize,numArrows:0};await W(()=>R1({id:q,sessionId:Q(a.id),endNumber:N,arrowIds:[],isSynced:!1,lastModified:Date.now()}));const ne=[f.id,Q(f.id)];if(o(V=>V&&{...V,ends:[...V.ends.map(ie=>ne.includes(ie.id)?{...ie,numArrows:ie.arrows.length}:ie),K]}),Qn()&&f.id){const V=le([a.id,f.id],"finish end",async([ie,re])=>{await Wn.finishEnd(ie,re);const de=(await Wn.createEnd(ie,{bowType:f.bowType,distance:f.distance?.label||"18m",targetSize:f.targetSize})).id;return de?(await W(async()=>{await qc(q,de),await te(q,de),await Hc(new Map([[q,de]])),j.current.set(q,de)}),o(he=>he&&{...he,ends:he.ends.map(Ce=>Ce.id===q?{...Ce,id:de}:Ce)}),de):null});if(V){const ie=V.catch(re=>null);M.current.set(q,ie),await ie}}}catch{}},[f,a,W,Q,te,le]),Ht=x.useCallback(async()=>{if(a)try{const q=Date.now();o(N=>{if(!N)return N;const ne=f&&f.arrows.length===0?N.ends.slice(0,-1):N.ends;return{...N,ends:ne,endTime:q,isComplete:!0}}),await W(async()=>{const N=Q(a.id),K=await cr(N);K&&(K.endTime=q,K.isComplete=!0,K.lastModified=Date.now(),K.isSynced=!1,await zr(K))}),Qn()&&(le([a.id],"session finish",([K])=>oe(K))??oe(Q(a.id))).then(()=>{}).catch(K=>{})}catch{}},[a,f,W,Q,le,oe]),zt=x.useRef(!1),sn=x.useCallback(async()=>{zt.current=!0,S.current=!1,o(null),s(!0);try{await Oe(!0)}catch{o(null)}finally{s(!1),zt.current=!1}},[Oe]),J=x.useRef(!1);x.useEffect(()=>{if(!a&&u&&!J.current&&!zt.current){J.current=!0;const q=setTimeout(()=>{u&&!a&&(s(!1),J.current=!1)},1e4);Oe().catch(N=>{s(!1),J.current=!1}).finally(()=>{clearTimeout(q)})}},[a,u,Oe]);const Te=x.useCallback(async(q,N,K)=>{if(!(!f||!a||!f.id))try{const ne=[f.id,Q(f.id)];o(V=>V&&{...V,ends:V.ends.map(ie=>ne.includes(ie.id)?{...ie,bowType:q,distance:N,targetSize:K}:ie)}),Qn()&&le([a.id,f.id],"end settings",([V,ie])=>Wn.updateEnd(V,ie,{targetSize:K,distance:N.label,bowType:q}))?.then(V=>{}).catch(V=>{})}catch{}},[f,a,Q,le]);return x.useEffect(()=>{const q=async()=>{const N=w.current;N&&N.backendState==="local"&&Se(N);try{const ne=(await L1()).filter(V=>V.isComplete||!Fn(V.id));ne.length>0&&await Promise.all(ne.map(V=>oe(V.id).catch(ie=>{})))}catch{}};return window.addEventListener("online",q),()=>{window.removeEventListener("online",q)}},[oe,Se]),{session:a,currentEnd:f,isLoading:u,isSessionComplete:d,canAddArrow:h,canFinishEnd:p,startSession:Oe,addArrow:je,removeLastArrow:qe,isUndoing:b,finishCurrentEnd:Be,finishSession:Ht,resetSession:sn,updateCurrentEndSettings:Te}}const BY=T.button`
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
`,IY=T.div`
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
`,qY=T.div`
  position: relative;
  display: flex;
  align-items: center;
`,HY=x.memo(({currentEnd:e,onSelect:t,className:n,"data-testid":a})=>{const{selectedDistance:o,availableDistances:u,selectDistance:s}=fv(e,t),[f,d]=x.useState(!1),h=()=>{d(!0)},p=()=>{d(!1)},g=async y=>{await s(y)};return A.jsxs(qY,{className:n,"data-testid":a,children:[A.jsxs(BY,{onClick:h,role:"button","aria-haspopup":"dialog","aria-label":`Current distance: ${o.label}. Click to change distance.`,title:`Current: ${o.label}`,"data-testid":"distance-selector-button",children:[o.label,A.jsx(IY,{"aria-hidden":"true"})]}),A.jsx(wA,{isOpen:f,selectedDistance:o,availableDistances:u,onSelect:g,onClose:p})]})});function Vg(){return!Fg}const YY=(e,t)=>{const[n,a]=x.useState([]),[o,u]=x.useState(!1),[s,f]=x.useState(null),d=x.useRef(new Set),h=x.useCallback(async()=>{if(!(!e||!t)){u(!0),f(null);try{const b=(await Dk(t)).map(S=>{const w=URL.createObjectURL(S.blob);return d.current.add(w),{id:S.id,endId:S.endId,mimeType:S.mimeType,fileSize:S.fileSize,width:S.width||0,height:S.height||0,url:w,createdAt:S.createdAt,updatedAt:S.createdAt}});a(b);const E=Vg()}catch(y){const b=y instanceof Error?y.message:"Failed to fetch end pictures";f(b)}finally{u(!1)}}},[e,t]),p=x.useCallback(async y=>{if(!e||!t)return f("Missing session/end information"),!1;if(!["image/jpeg","image/jpg","image/png","image/webp","image/heic","image/heif"].includes(y.type.toLowerCase())){const E=`Invalid file type: ${y.type}. Please upload an image file (JPEG, PNG, WebP, or HEIC).`;return f(E),!1}try{const E=`offline_picture_${Date.now()}_${Math.random().toString(36).substr(2,9)}`;let S,w;try{const D=await createImageBitmap(y);S=D.width,w=D.height,D.close()}catch{}const j={id:E,endId:t,sessionId:e,blob:y,mimeType:y.type,fileSize:y.size,width:S,height:w,createdAt:Date.now(),isSynced:!1};await Pk(j);const M=URL.createObjectURL(y);d.current.add(M);const k={id:E,endId:t,mimeType:y.type,fileSize:y.size,width:S||0,height:w||0,url:M,createdAt:j.createdAt,updatedAt:j.createdAt};a(D=>[...D,k]);const P=Vg();return!0}catch(E){const S=E instanceof Error?E.message:"Upload failed";return f(S),!1}},[e,t]),g=x.useCallback(async y=>{const b=await _a();if(!b||!e||!t)return f("Missing authentication or session/end information"),!1;try{const S=await(await fetch(`${zk}/sessions/${e}/ends/${t}/pictures/${y}`,{method:"DELETE",headers:{"X-Session-Token":b}})).json();if(!S.success)throw new Error(S.error||"Failed to delete picture");return a(w=>{const j=w.find(M=>M.id===y);return j&&j.url.startsWith("blob:")&&(URL.revokeObjectURL(j.url),d.current.delete(j.url)),w.filter(M=>M.id!==y)}),!0}catch(E){const S=E instanceof Error?E.message:"Delete failed";return f(S),!1}},[e,t]);return x.useEffect(()=>{h()},[h]),x.useEffect(()=>{const y=d.current;return()=>{y.forEach(b=>{b.startsWith("blob:")&&URL.revokeObjectURL(b)}),y.clear()}},[]),{pictures:n,isLoading:o,error:s,uploadEndPicture:p,deleteEndPicture:g,refetch:h}},GY=e=>{const[t,n]=x.useState([]),[a,o]=x.useState(!1),[u,s]=x.useState(null),f=x.useRef(new Set),d=x.useCallback(async()=>{if(e){o(!0),s(null);try{const h=await Nk(e),{getEndsForSession:p}=await Rk(async()=>{const{getEndsForSession:S}=await import("./utils-CSJjXcph.js").then(w=>w.O);return{getEndsForSession:S}},[]),g=await p(e),y=new Map(g.map(S=>[S.id,S.endNumber])),b=h.map(S=>{const w=URL.createObjectURL(S.blob);return f.current.add(w),{id:S.id,endId:S.endId,endNumber:y.get(S.endId)||0,mimeType:S.mimeType,fileSize:S.fileSize,width:S.width||0,height:S.height||0,url:w,createdAt:S.createdAt,updatedAt:S.createdAt}});n(b);const E=Vg()}catch(h){const p=h instanceof Error?h.message:"Failed to fetch session pictures";s(p)}finally{o(!1)}}},[e]);return x.useEffect(()=>{d()},[d]),x.useEffect(()=>{const h=f.current;return()=>{h.forEach(p=>{p.startsWith("blob:")&&URL.revokeObjectURL(p)}),h.clear()}},[]),{pictures:t,isLoading:a,error:u,refetch:d}},Zg=({title:e,subtitle:t,showSpinner:n=!1})=>A.jsxs("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"#f8f9fa",gap:"16px"},children:[n&&A.jsxs(A.Fragment,{children:[A.jsx("div",{style:{width:"48px",height:"48px",border:"4px solid #e5e7eb",borderTopColor:"#3b82f6",borderRadius:"50%",animation:"spin 1s linear infinite"}}),A.jsx("style",{children:`
            @keyframes spin {
              to {
                transform: rotate(360deg);
              }
            }
          `})]}),A.jsxs("div",{style:{textAlign:"center"},children:[A.jsx("h1",{style:{fontSize:"20px",fontWeight:700,color:"#1f2937",margin:0},children:e}),t&&A.jsx("div",{style:{fontSize:"14px",color:"#6b7280",marginTop:"8px"},children:t})]})]}),HE=T.div`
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
`,KY=T.div`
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
`,XY=T.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,VY=T.h1`
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,ZY=T.div`
  font-size: 14px;
  color: #6b7280;
`,QY=T.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  width: 100%;

  @media (max-width: 768px) {
    justify-content: space-between;
    width: 100%;
  }
`,YE=T.div`
  display: flex;
  gap: 12px;
  align-items: center;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,FY=T.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;

  @media (max-width: 768px) {
    gap: 16px;
  }
`,WY=T.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,JY=T.div`
  background: transparent;
  padding: 0;

  @media (max-width: 768px) {
    padding: 0;
  }
`,GE=T.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,eG=T.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 12px;
    border-radius: 8px;
  }
`,vs=T.button`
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
`,tG=T.div`
  display: flex;
  align-items: center;
`,nG=T.button`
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
`,rG=T.input`
  display: none;
`,aG=T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  overflow: hidden;
`,iG=T.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`,oG=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 8px;
  }
`,lG=T.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  background: #f9fafb;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`,uG=T.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,cG=T(sv)`
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;

  /* Ensure our placeholders are visible */
  > * {
    width: 100%;
    height: 100%;
  }
`,sG=T.div`
  text-align: center;
  color: #9ca3af;
  font-style: italic;
  padding: 40px 20px;
  font-size: 16px;
`,fG=T.div`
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
`,dG=T.div`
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
`,hG=T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,pG=T.h2`
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`,mG=T.button`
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
`,gG=T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f9fafb;
  padding: 20px;
`,vG=T.div`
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
`,yG=T.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`,bG=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 12px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
    gap: 8px;
  }
`,xG=T.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: #f9fafb;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`,wG=T.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,SG=({targetSize:e,endType:t})=>{const{defaultBowType:n,defaultDistance:a,defaultTargetSize:o,profileUpdatedAt:u}=gf(),s=x.useMemo(()=>({targetSize:e,endType:t,bowType:n,distance:a}),[e,t,n,a]),{session:f,currentEnd:d,isLoading:h,isSessionComplete:p,canAddArrow:g,canFinishEnd:y,addArrow:b,removeLastArrow:E,isUndoing:S,finishCurrentEnd:w,finishSession:j,resetSession:M,updateCurrentEndSettings:k}=UY(s),P=x.useCallback(V=>{d&&k(V,d.distance||{value:18,label:"18m"},d.targetSize||e)},[k,d,e]),D=x.useCallback(V=>{d&&k(d.bowType||"compound",V,d.targetSize||e)},[k,d,e]),L=x.useCallback(V=>{d&&k(d.bowType||"compound",d.distance||{value:18,label:"18m"},V)},[k,d]);ov(d,P);const{selectedDistance:Y}=fv(d,D);mf();const[Q,W]=x.useState(!1);x.useEffect(()=>{d&&(!d.arrows||d.arrows.length===0)&&u>0&&k(n,a,o)},[n,a,o,u,d?.id,d?.arrows?.length]);const le=x.useRef(null),te=x.useRef(null),[ae,ue]=x.useState(!1),{uploadEndPicture:ge}=YY(f?.id||"",d?.id||""),ye=d?.targetSize??e,$=()=>{const V=window.innerWidth,ie=V<=768;if(V<=480){const me=V*.95;return{width:me,height:me}}else if(ie){const me=V*.95;return{width:me,height:me}}return{width:800,height:800}},[X,oe]=x.useState($());x.useEffect(()=>{const V=()=>{oe($())};return window.addEventListener("resize",V),()=>window.removeEventListener("resize",V)},[]);const fe=(V,ie)=>{if(!g)return;const re=X.width,me=X.height,de=zt?1.3:1.8,he=re*de,Ce=me*de,He=(he-re)/2,ze=(Ce-me)/2,Le=V-He,Ae=ie-ze;b(Le,Ae,re,me)},Se=()=>{y&&w()},Re=()=>{j()},Oe=()=>{M()},je=()=>{W(!0)},qe=()=>{W(!1)},Be=()=>{y&&d?.id&&f?.id&&te.current?.click()},Ht=async V=>{const ie=V.target.files?.[0];if(ie&&y){ue(!0);try{await ge(ie)&&w()}catch{}finally{ue(!1),te.current&&(te.current.value="")}}},[zt,sn]=x.useState(()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));x.useLayoutEffect(()=>{const V=()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<=768;sn(V());const ie=()=>{sn(V())};return window.addEventListener("resize",ie),()=>window.removeEventListener("resize",ie)},[]);const{pictures:J,isLoading:Te}=GY(p&&f?f.id:""),[q,N]=x.useState(!1),[K,ne]=x.useState(null);return x.useEffect(()=>{if(p&&!q){const V=setTimeout(()=>{N(!0)},300);return()=>clearTimeout(V)}else!p&&q&&N(!1)},[p,q]),h||!f?A.jsx(Zg,{title:"Loading Session...",subtitle:"Setting up your practice session"}):p?q?A.jsxs(HE,{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",overflow:"hidden",padding:0,minHeight:"unset",height:"100dvh",gap:0},children:[A.jsx("div",{style:{height:"20dvh",flexShrink:0,padding:"8px"},children:A.jsx(A4,{session:f})}),A.jsx("div",{style:{height:!Te&&J.length>0?"35dvh":"70dvh",flexShrink:0,padding:"0 8px"},children:A.jsx(yG,{children:f.ends.length>0?A.jsx(bG,{children:f.ends.map(V=>A.jsxs(xG,{onClick:()=>ne(V),style:{cursor:"pointer"},children:[A.jsxs(wG,{children:["End ",V.endNumber," - ",V.endTotal," points"]}),A.jsx(Xg,{size:V.targetSize||"122cm",arrows:V.arrows,width:300,height:300,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})]},V.id))}):A.jsx(sG,{children:"No ends in this session."})})}),!Te&&J.length>0&&A.jsx("div",{style:{height:"35dvh",flexShrink:0,padding:"0 8px"},children:A.jsx(iG,{children:A.jsx(oG,{children:J.map(V=>{const ie=f.ends.find(re=>re.endNumber===V.endNumber);return A.jsxs(lG,{children:[A.jsxs(uG,{children:["End ",V.endNumber," - ",ie?.endTotal||0," points"]}),A.jsx(cG,{src:V.url,alt:`End ${V.endNumber} picture`,onError:()=>{}})]},V.id)})})})}),A.jsx("div",{style:{height:"10dvh",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"},children:A.jsxs(GE,{style:{padding:"8px",background:"#ffffff",borderTop:"1px solid #e5e7eb"},children:[A.jsx(BE,{}),A.jsx(vs,{$variant:"primary",onClick:Oe,children:"Start New Session"})]})}),K&&A.jsx(fG,{onClick:()=>ne(null),children:A.jsxs(dG,{onClick:V=>V.stopPropagation(),children:[A.jsxs(hG,{children:[A.jsxs(pG,{children:["End ",K.endNumber," - ",K.endTotal," points"]}),A.jsx(mG,{onClick:()=>ne(null),children:"×"})]}),A.jsx(gG,{children:A.jsx(Xg,{size:K.targetSize||"122cm",arrows:K.arrows,width:500,height:500,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})}),A.jsxs(vG,{children:[A.jsx("span",{children:A.jsx("span",{className:"distance",children:K.distance?.label||"18m"})}),A.jsx("span",{children:"•"}),A.jsx("span",{children:A.jsx("span",{className:"bow-type",children:K.bowType||"recurve"})}),A.jsx("span",{children:"•"}),A.jsx("span",{children:A.jsx("span",{className:"target-size",children:K.targetSize||"122cm"})})]})]})})]}):A.jsx(Zg,{title:"Session Complete!",subtitle:"Preparing your results..."}):A.jsxs(HE,{children:[A.jsxs(KY,{children:[A.jsxs(XY,{children:[A.jsx(VY,{children:"Practice Session"}),A.jsxs(ZY,{children:[A.jsx("span",{"data-testid":"session-target-size",children:ye})," ","target -"," ",A.jsx("span",{"data-testid":"session-distance",children:Y.label})," ","-"," ",A.jsx("span",{"data-testid":"session-arrow-count",children:d?.arrows.length||0})," ","arrows - end #",A.jsx("span",{"data-testid":"session-end-number",children:d?.endNumber||1})]})]}),A.jsxs(QY,{children:[A.jsxs(YE,{children:[A.jsx(c_,{currentEnd:d,onSelect:L,"data-testid":"target-size-selector"}),A.jsx(K4,{"data-testid":"bow-type-selector"}),A.jsx(HY,{currentEnd:d,onSelect:D,"data-testid":"distance-selector"})]}),A.jsxs(YE,{children:[A.jsx(BE,{}),A.jsx(b_,{ref:le,onClick:je,"data-testid":"profile-button"})]})]})]}),A.jsx(FY,{children:A.jsxs(WY,{children:[A.jsxs(JY,{children:[A.jsx(aG,{"data-testid":"target-container",children:A.jsx(x4,{size:ye,arrows:d?.arrows||[],onTargetClick:fe,width:X.width,height:X.height,showNumbers:!zt,expansionFactor:zt?1.3:1.8,"data-testid":"target"})}),A.jsx(rG,{ref:te,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:Ht,capture:zt?"environment":void 0})]}),A.jsx(eG,{children:A.jsxs(GE,{children:[A.jsx(vs,{onClick:E,disabled:!d||d.arrows.length===0||S,children:"Undo"}),A.jsxs(tG,{children:[A.jsx(vs,{$variant:"primary",$isConnected:"left",onClick:Se,disabled:!y||ae,children:ae?"Uploading...":"Finish End"}),A.jsx(nG,{$variant:"primary",$isConnected:"right",onClick:Be,disabled:!y||ae,title:"Take picture and finish end","data-testid":"camera-finish-end-button",children:"📷"})]}),A.jsx(vs,{$variant:"danger",onClick:Re,children:"Finish Session"})]})})]})}),A.jsx(OD,{isOpen:Q,onClose:qe,triggerElementRef:le})]})};T.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;T.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  border: 1px solid #e5e7eb;
`;T.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-top: 20px;
`;T.div`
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
`;T.button`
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
`;T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 16px;
  color: #6b7280;
`;T.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin-bottom: 20px;
`;T.div`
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
`;T.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;T.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;T.button`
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
`;T.div`
  margin-bottom: 24px;
`;T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;T.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;T.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;T.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;T.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;T.span`
  color: #9ca3af;
  font-style: italic;
`;T.div`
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
`;T.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;T.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;T.button`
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
`;T.div`
  margin-bottom: 24px;
`;T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;T.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;T.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;T.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;T.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;T.span`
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
`;T.span`
  color: #9ca3af;
  font-style: italic;
`;T.div`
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
`;T.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;T.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;T.button`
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
`;T.div`
  margin-bottom: 24px;
`;T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;T.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;T.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;T.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;T.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;T.span`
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
`;T.span`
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
`;T.div`
  background: #f3f4f6;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 16px;
  margin-top: 12px;
  text-align: center;
`;T.div`
  font-family: 'Courier New', monospace;
  font-size: 16px;
  font-weight: bold;
  color: #374151;
`;T.span`
  color: #9ca3af;
  font-style: italic;
`;T.div`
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
`;T.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;T.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;T.button`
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
`;T.div`
  margin-bottom: 24px;
`;T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;T.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;T.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;T.label`
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;T.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;T.span`
  color: #9ca3af;
  font-style: italic;
`;T.div`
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
`;T.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 700px;
  width: 90%;
  max-height: 85vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;T.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;T.button`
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
`;T.div`
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }
`;T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 12px 0;
`;T.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;T.div`
  background: #f9fafb;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;T.label`
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;T.div`
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
  word-break: break-all;
`;T.span`
  color: #9ca3af;
  font-style: italic;
`;T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  min-height: 200px;
`;T.img`
  max-width: 100%;
  max-height: 400px;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
`;T.div`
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
`;T.div`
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
`;T.div`
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
  padding: 12px;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 16px;
`;T.div`
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  color: #166534;
  padding: 12px;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 16px;
`;T.span`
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
`;T.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
  margin-top: 8px;
`;T.button`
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
`;T.button`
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
`;T.div`
  width: 70px;
  height: 70px;
`;T.span`
  font-size: 10px;
  color: #6b7280;
  font-weight: 500;
  white-space: nowrap;
`;T.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;T.div`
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
`;T.button`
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
`;T.h1`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
  flex: 1;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;T.button`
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
`;T.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
`;T.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 16px 0;
`;T.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
`;T.input`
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
`;T.select`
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
`;T.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`;T.button`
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
`;T.div`
  background: white;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
`;T.div`
  background: #f9fafb;
  padding: 16px 20px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;T.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;T.span`
  font-size: 14px;
  color: #6b7280;
`;T.table`
  width: 100%;
  border-collapse: collapse;
`;T.thead`
  background: #f9fafb;
`;T.tbody``;T.tr`
  border-bottom: 1px solid #f3f4f6;

  &:hover {
    background: #f9fafb;
  }
`;T.th`
  padding: 12px 16px;
  text-align: left;
  font-size: 14px;
  font-weight: bold;
  color: #374151;
  border-bottom: 1px solid #e5e7eb;
`;T.td`
  padding: 12px 16px;
  font-size: 12px;
  color: #4b5563;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;T.span`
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
`;T.button`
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
`;T.button`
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
`;T.div`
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
`;T.button`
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
`;T.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;T.div`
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
`;T.span`
  font-size: 14px;
  color: #6b7280;
`;T.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;T.button`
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
`;T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 16px;
  color: #6b7280;
`;T.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin-bottom: 20px;
`;T.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;

  @media (min-width: 769px) {
    display: none;
  }
`;T.div`
  font-size: 12px;
  margin-bottom: 8px;

  strong {
    color: #1f2937;
    font-weight: 500;
  }

  span {
    color: #6b7280;
  }
`;T.div`
  @media (max-width: 768px) {
    display: none;
  }
`;T.div`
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
`;T.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 600px;
  width: 90%;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  outline: none;
`;T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;T.h2`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;T.button`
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
`;T.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;T.div`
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
`;T.button`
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
`;T.h1`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
  flex: 1;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;T.button`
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
`;T.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
`;T.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 16px 0;
`;T.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
`;T.input`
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
`;T.select`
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
`;T.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`;T.button`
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
`;T.div`
  background: white;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
`;T.div`
  background: #f9fafb;
  padding: 16px 20px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;T.h3`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;T.span`
  font-size: 14px;
  color: #6b7280;
`;T.table`
  width: 100%;
  border-collapse: collapse;
`;T.thead`
  background: #f9fafb;
`;T.tbody``;T.tr`
  border-bottom: 1px solid #f3f4f6;

  &:hover {
    background: #f9fafb;
  }
`;T.th`
  padding: 12px 16px;
  text-align: left;
  font-size: 14px;
  font-weight: bold;
  color: #374151;
  border-bottom: 1px solid #e5e7eb;
`;T.td`
  padding: 12px 16px;
  font-size: 12px;
  color: #4b5563;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;T.span`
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
`;T.div`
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
`;T.span`
  font-size: 14px;
  color: #6b7280;
`;T.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;T.button`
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
`;T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 16px;
  color: #6b7280;
`;T.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin-bottom: 20px;
`;T.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;

  @media (min-width: 769px) {
    display: none;
  }
`;T.div`
  font-size: 12px;
  margin-bottom: 8px;

  strong {
    color: #1f2937;
    font-weight: 500;
  }

  span {
    color: #6b7280;
  }
`;T.div`
  @media (max-width: 768px) {
    display: none;
  }
`;T.div`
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
`;T.div`
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
`;T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;T.h2`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;T.button`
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
`;T.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
`;T.h3`
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`;T.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
`;T.div`
  background: #f9fafb;
  border-radius: 8px;
  padding: 16px;
  border: 1px solid #e5e7eb;
`;T.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;T.div`
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
`;T.button`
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
`;T.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
`;T.th`
  text-align: left;
  padding: 12px;
  background: #f9fafb;
  border-bottom: 2px solid #e5e7eb;
  color: #6b7280;
  font-weight: 600;
`;T.td`
  padding: 12px;
  border-bottom: 1px solid #e5e7eb;
  color: #1f2937;
`;T.span`
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;

  ${e=>{switch(e.$variant){case"success":return"background: #d1fae5; color: #065f46;";case"warning":return"background: #fef3c7; color: #92400e;";case"error":return"background: #fee2e2; color: #991b1b;"}}}
`;T.div`
  text-align: center;
  padding: 40px;
  color: #6b7280;
`;T.div`
  min-height: 100vh;
  background: #f8f9fa;
  padding-bottom: 60px;
`;T.div`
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
`;T.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;T.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${e=>{switch(e.$status){case"online":return"#10b981";case"offline":return"#ef4444";case"checking":return"#f59e0b"}}};
  box-shadow: 0 0 8px
    ${e=>{switch(e.$status){case"online":return"rgba(16, 185, 129, 0.6)";case"offline":return"rgba(239, 68, 68, 0.6)";case"checking":return"rgba(245, 158, 11, 0.6)"}}};
`;T.nav`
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
`;T.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;T.h1`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;T.span`
  background: #ef4444;
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
`;T.h1`
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;T.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: space-between;
  }
`;T.button`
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
`;T.button`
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
`;T.button`
  display: none;
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: #374151;

  @media (max-width: 768px) {
    display: block;
  }
`;T.div`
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
`;T.div`
  width: 280px;
  height: 100%;
  background: white;
  padding: 20px;
  box-shadow: -4px 0 12px rgba(0, 0, 0, 0.15);
  overflow-y: auto;
`;T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
`;T.h2`
  font-size: 16px;
  font-weight: bold;
  color: #1f2937;
  margin: 0;
`;T.button`
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #6b7280;
`;T.button`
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
`;T.div`
  background: #fecaca;
  color: #dc2626;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #f87171;
  margin: 20px;
`;T.div`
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
`;T.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 400px;
  width: 90%;
  margin: 20px;
`;T.h3`
  font-size: 18px;
  font-weight: bold;
  color: #1f2937;
  margin: 0 0 16px 0;
`;T.input`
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
`;T.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;
`;const EG=VE`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`,AG=VE`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`,OG=T.div`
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
  animation: ${e=>e.$isExiting?AG:EG} 0.3s ease-out;

  @media (max-width: 768px) {
    top: 16px;
    right: 16px;
    left: 16px;
    min-width: auto;
  }
`,TG=T.span`
  font-size: 16px;
  color: white;
`,jG=({message:e,isVisible:t,onClose:n,duration:a=1e3})=>{const[o,u]=x.useState(!1);return x.useEffect(()=>{if(t){u(!1);const s=setTimeout(()=>{u(!0),setTimeout(n,300)},a);return()=>clearTimeout(s)}},[t,a,n]),t?A.jsxs(OG,{$isVisible:t,$isExiting:o,"data-testid":"toast-notification",children:[A.jsx(TG,{children:"✓"}),e]}):null};function CG(){const e=_Y(),t=LY(),[n,a]=Yr.useState(!1);Yr.useEffect(()=>{if(t.pendingCount>0||t.isSyncing)a(!0);else{const u=setTimeout(()=>a(!1),3e3);return()=>clearTimeout(u)}},[t.pendingCount,t.isSyncing]);const o=()=>{$Y()};return e&&!n?null:A.jsxs("div",{className:"offline-indicator",children:[!e&&A.jsxs("div",{className:"network-status offline",children:[A.jsx("span",{className:"status-icon",children:"⚠️"}),A.jsx("span",{className:"status-text",children:"You are offline. Your practice data will be saved locally and synced when you're back online."})]}),n&&A.jsxs("div",{className:`sync-status ${t.isSyncing?"syncing":t.lastError?"error":"pending"}`,children:[t.isSyncing&&A.jsxs(A.Fragment,{children:[A.jsx("span",{className:"sync-icon spinning",children:"🔄"}),A.jsx("span",{className:"sync-text",children:"Syncing..."})]}),!t.isSyncing&&t.pendingCount>0&&A.jsxs(A.Fragment,{children:[A.jsx("span",{className:"sync-icon",children:"📤"}),A.jsxs("span",{className:"sync-text",children:[t.pendingCount," item",t.pendingCount!==1?"s":""," pending sync"]}),e&&A.jsx("button",{className:"retry-button",onClick:o,"aria-label":"Retry sync",children:"Retry"})]}),!t.isSyncing&&t.pendingCount===0&&t.lastSyncTime&&A.jsxs(A.Fragment,{children:[A.jsx("span",{className:"sync-icon",children:"✅"}),A.jsx("span",{className:"sync-text",children:"All data synced"})]}),t.lastError&&A.jsxs("span",{className:"sync-error",title:t.lastError,children:["Error: ",t.lastError]})]})]})}function KE(e){return e.url}function MG(){const[e,t]=x.useState({isInitialized:!1,isLoading:!0,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});x.useEffect(()=>{let o=!0;const u=async f=>{if(za.isOnline)try{performance.mark("init-data-fetch-start");const[d,h]=await Promise.allSettled([sr.getProfile(),sr.getProfilePictureMetadata()]);if(performance.mark("init-data-fetch-end"),performance.measure("init-data-fetch","init-data-fetch-start","init-data-fetch-end"),!o)return;if(d.status==="rejected"){const b=d.reason;if(b instanceof Error&&(b.message.includes("401")||b.message.includes("Unauthorized")||b.message.includes("Invalid session token")||b.message.toLowerCase().includes("invalid token"))){Lk(),o&&t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});return}}const p=d.status==="fulfilled"&&d.value?{...d.value,createdAt:d.value.createdAt||Date.now(),updatedAt:d.value.updatedAt||Date.now()}:null,g=h.status==="fulfilled"&&h.value?h.value:null,y=g?KE(g):null;if(!o)return;t({isInitialized:!0,isLoading:!1,profile:p,profilePictureUrl:y,profilePictureMetadata:g,sessionToken:f}),performance.mark("app-init-complete"),performance.measure("app-init-total","app-init-start","app-init-complete"),y&&f&&ng(y,f).catch(b=>{})}catch{if(!o)return;t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:f})}};return(async()=>{performance.mark("app-init-start"),performance.mark("token-fetch-start");const f=await _a();performance.mark("token-fetch-end"),performance.measure("token-fetch","token-fetch-start","token-fetch-end"),o&&(t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:f}),za.isOnline&&(f?u(f).catch(d=>{}):sr.getProfile().then(async()=>{const d=await _a();d&&o&&await u(d)}).catch(d=>{})))})(),()=>{o=!1}},[]);const n=x.useCallback(async()=>{try{const o=await sr.getProfile();if(o){const u={...o,createdAt:o.createdAt||Date.now(),updatedAt:o.updatedAt||Date.now()};t(s=>({...s,profile:u}))}else t(u=>({...u,profile:null}))}catch{t(u=>({...u,profile:null}))}},[]),a=x.useCallback(async()=>{try{const o=await sr.getProfilePictureMetadata();if(o){const u=KE(o);t(f=>({...f,profilePictureUrl:u,profilePictureMetadata:o}));const s=await _a();s&&ng(u,s).catch(f=>{})}else t(u=>({...u,profilePictureUrl:null,profilePictureMetadata:null}))}catch{t(u=>({...u,profilePictureUrl:null,profilePictureMetadata:null}))}},[]);return{...e,refreshProfile:n,refreshProfilePicture:a}}function kG({children:e}){const t=MG();return A.jsx(mA.Provider,{value:t,children:e})}const iM="aircherlog.localNoteDismissed",_G=T.div`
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
`,DG=T.button`
  flex: none;
  border: none;
  background: transparent;
  color: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  padding: 0 2px;
`;function zG(){try{return localStorage.getItem(iM)==="1"}catch{return!1}}function PG(){const[e,t]=x.useState(zG);if(e)return null;const n=()=>{try{localStorage.setItem(iM,"1")}catch{}t(!0)};return A.jsxs(_G,{role:"note","data-testid":"local-mode-note",children:[A.jsx("span",{children:SA}),A.jsx(DG,{type:"button",onClick:n,"aria-label":"Dismiss note","data-testid":"local-mode-note-dismiss",children:"×"})]})}const XE=wk`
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
`,NG=T.div`
  min-height: 100vh;
  background: #f8f9fa;
`;function RG(){const{isInitialized:e,isLoading:t}=iv(),n=$1.targetSize,a=$1.endType,[o,u]=x.useState({message:"",isVisible:!1});x.useEffect(()=>{const f=d=>{u({message:d.detail.message,isVisible:!0})};return window.addEventListener("profileSaveSuccess",f),()=>window.removeEventListener("profileSaveSuccess",f)},[]);const s=()=>{u(f=>({...f,isVisible:!1}))};return!e||t?A.jsxs(A.Fragment,{children:[A.jsx(XE,{}),A.jsx(Zg,{title:"Loading AIrcherlog...",showSpinner:!0})]}):A.jsxs(NG,{children:[A.jsx(XE,{}),A.jsx(CG,{}),A.jsx(PG,{}),A.jsxs(N3,{children:[A.jsx(eg,{path:"/",element:A.jsx(SG,{targetSize:n,endType:a})}),A.jsx(eg,{path:"*",element:A.jsx(z3,{to:"/",replace:!0})})]}),A.jsx(jG,{message:o.message,isVisible:o.isVisible,onClose:s,duration:1e3})]})}function LG(){return A.jsx(kG,{children:A.jsx(RG,{})})}const Qg="/archery/";_a().catch(e=>{});$_();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register(`${Qg}sw.js`,{scope:Qg}).then(e=>{}).catch(e=>{})});Yk.createRoot(document.getElementById("root")).render(A.jsx(x.StrictMode,{children:A.jsx(a4,{basename:Qg.replace(/\/$/,"")||void 0,children:A.jsx(LG,{})})}));export{qG as i};

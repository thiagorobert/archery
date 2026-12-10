var xk=Object.defineProperty;var wk=(e,t,n)=>t in e?xk(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var ln=(e,t,n)=>wk(e,typeof t!="symbol"?t+"":t,n);import{r as x,d as T,R as Kr,a as Sk,m as QE,f as Ek}from"./styled-components-BGXhcDSk.js";import{r as pf,a as FE,g as Si}from"./react-vendor-9sitkZcQ.js";import{T as wo,a as tu,t as WE,D as eg,b as JE,V as mf,p as dr,g as za,B as Ak,c as Ok,l as eA,r as Tk,d as jk,e as Ck,s as er,I as Jg,f as sp,h as Mk,i as Ul,j as z1,k as kk,m as _k,n as Ic,o as P1,q as qc,u as Fn,v as fr,w as N1,x as Hc,y as Yc,z as Dk,A as R1,C as fp,E as zk,F as dp,G as L1,H as $1,J as Pk,K as Nk,L as Rk,M as Lk,N as $k,O as Uk,P as Bk,_ as Ik,Q as qk,R as U1}from"./utils-CuqjysPV.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const u of o)if(u.type==="childList")for(const s of u.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function n(o){const u={};return o.integrity&&(u.integrity=o.integrity),o.referrerPolicy&&(u.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?u.credentials="include":o.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(o){if(o.ep)return;o.ep=!0;const u=n(o);fetch(o.href,u)}})();var hp={exports:{}},Bl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var B1;function Hk(){if(B1)return Bl;B1=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,o,u){var s=null;if(u!==void 0&&(s=""+u),o.key!==void 0&&(s=""+o.key),"key"in o){u={};for(var f in o)f!=="key"&&(u[f]=o[f])}else u=o;return o=u.ref,{$$typeof:e,type:a,key:s,ref:o!==void 0?o:null,props:u}}return Bl.Fragment=t,Bl.jsx=n,Bl.jsxs=n,Bl}var I1;function Yk(){return I1||(I1=1,hp.exports=Hk()),hp.exports}var A=Yk(),pp={exports:{}},Il={},mp={exports:{}},gp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var q1;function Gk(){return q1||(q1=1,(function(e){function t(L,K){var oe=L.length;L.push(K);e:for(;0<oe;){var ue=oe-1>>>1,Ae=L[ue];if(0<o(Ae,K))L[ue]=K,L[oe]=Ae,oe=ue;else break e}}function n(L){return L.length===0?null:L[0]}function a(L){if(L.length===0)return null;var K=L[0],oe=L.pop();if(oe!==K){L[0]=oe;e:for(var ue=0,Ae=L.length,Ne=Ae>>>1;ue<Ne;){var Ce=2*(ue+1)-1,Te=L[Ce],Ge=Ce+1,Ie=L[Ge];if(0>o(Te,oe))Ge<Ae&&0>o(Ie,Te)?(L[ue]=Ie,L[Ge]=oe,ue=Ge):(L[ue]=Te,L[Ce]=oe,ue=Ce);else if(Ge<Ae&&0>o(Ie,oe))L[ue]=Ie,L[Ge]=oe,ue=Ge;else break e}}return K}function o(L,K){var oe=L.sortIndex-K.sortIndex;return oe!==0?oe:L.id-K.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;e.unstable_now=function(){return u.now()}}else{var s=Date,f=s.now();e.unstable_now=function(){return s.now()-f}}var d=[],h=[],p=1,g=null,y=3,b=!1,S=!1,E=!1,w=!1,j=typeof setTimeout=="function"?setTimeout:null,M=typeof clearTimeout=="function"?clearTimeout:null,k=typeof setImmediate<"u"?setImmediate:null;function N(L){for(var K=n(h);K!==null;){if(K.callback===null)a(h);else if(K.startTime<=L)a(h),K.sortIndex=K.expirationTime,t(d,K);else break;K=n(h)}}function D(L){if(E=!1,N(L),!S)if(n(d)!==null)S=!0,$||($=!0,ae());else{var K=n(h);K!==null&&ve(D,K.startTime-L)}}var $=!1,Y=-1,Z=5,W=-1;function le(){return w?!0:!(e.unstable_now()-W<Z)}function te(){if(w=!1,$){var L=e.unstable_now();W=L;var K=!0;try{e:{S=!1,E&&(E=!1,M(Y),Y=-1),b=!0;var oe=y;try{t:{for(N(L),g=n(d);g!==null&&!(g.expirationTime>L&&le());){var ue=g.callback;if(typeof ue=="function"){g.callback=null,y=g.priorityLevel;var Ae=ue(g.expirationTime<=L);if(L=e.unstable_now(),typeof Ae=="function"){g.callback=Ae,N(L),K=!0;break t}g===n(d)&&a(d),N(L)}else a(d);g=n(d)}if(g!==null)K=!0;else{var Ne=n(h);Ne!==null&&ve(D,Ne.startTime-L),K=!1}}break e}finally{g=null,y=oe,b=!1}K=void 0}}finally{K?ae():$=!1}}}var ae;if(typeof k=="function")ae=function(){k(te)};else if(typeof MessageChannel<"u"){var ce=new MessageChannel,me=ce.port2;ce.port1.onmessage=te,ae=function(){me.postMessage(null)}}else ae=function(){j(te,0)};function ve(L,K){Y=j(function(){L(e.unstable_now())},K)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(L){L.callback=null},e.unstable_forceFrameRate=function(L){0>L||125<L||(Z=0<L?Math.floor(1e3/L):5)},e.unstable_getCurrentPriorityLevel=function(){return y},e.unstable_next=function(L){switch(y){case 1:case 2:case 3:var K=3;break;default:K=y}var oe=y;y=K;try{return L()}finally{y=oe}},e.unstable_requestPaint=function(){w=!0},e.unstable_runWithPriority=function(L,K){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var oe=y;y=L;try{return K()}finally{y=oe}},e.unstable_scheduleCallback=function(L,K,oe){var ue=e.unstable_now();switch(typeof oe=="object"&&oe!==null?(oe=oe.delay,oe=typeof oe=="number"&&0<oe?ue+oe:ue):oe=ue,L){case 1:var Ae=-1;break;case 2:Ae=250;break;case 5:Ae=1073741823;break;case 4:Ae=1e4;break;default:Ae=5e3}return Ae=oe+Ae,L={id:p++,callback:K,priorityLevel:L,startTime:oe,expirationTime:Ae,sortIndex:-1},oe>ue?(L.sortIndex=oe,t(h,L),n(d)===null&&L===n(h)&&(E?(M(Y),Y=-1):E=!0,ve(D,oe-ue))):(L.sortIndex=Ae,t(d,L),S||b||(S=!0,$||($=!0,ae()))),L},e.unstable_shouldYield=le,e.unstable_wrapCallback=function(L){var K=y;return function(){var oe=y;y=K;try{return L.apply(this,arguments)}finally{y=oe}}}})(gp)),gp}var H1;function Kk(){return H1||(H1=1,mp.exports=Gk()),mp.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Y1;function Xk(){if(Y1)return Il;Y1=1;var e=Kk(),t=pf(),n=FE();function a(r){var i="https://react.dev/errors/"+r;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)i+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+r+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(r){return!(!r||r.nodeType!==1&&r.nodeType!==9&&r.nodeType!==11)}function u(r){var i=r,l=r;if(r.alternate)for(;i.return;)i=i.return;else{r=i;do i=r,(i.flags&4098)!==0&&(l=i.return),r=i.return;while(r)}return i.tag===3?l:null}function s(r){if(r.tag===13){var i=r.memoizedState;if(i===null&&(r=r.alternate,r!==null&&(i=r.memoizedState)),i!==null)return i.dehydrated}return null}function f(r){if(u(r)!==r)throw Error(a(188))}function d(r){var i=r.alternate;if(!i){if(i=u(r),i===null)throw Error(a(188));return i!==r?null:r}for(var l=r,c=i;;){var m=l.return;if(m===null)break;var v=m.alternate;if(v===null){if(c=m.return,c!==null){l=c;continue}break}if(m.child===v.child){for(v=m.child;v;){if(v===l)return f(m),r;if(v===c)return f(m),i;v=v.sibling}throw Error(a(188))}if(l.return!==c.return)l=m,c=v;else{for(var O=!1,C=m.child;C;){if(C===l){O=!0,l=m,c=v;break}if(C===c){O=!0,c=m,l=v;break}C=C.sibling}if(!O){for(C=v.child;C;){if(C===l){O=!0,l=v,c=m;break}if(C===c){O=!0,c=v,l=m;break}C=C.sibling}if(!O)throw Error(a(189))}}if(l.alternate!==c)throw Error(a(190))}if(l.tag!==3)throw Error(a(188));return l.stateNode.current===l?r:i}function h(r){var i=r.tag;if(i===5||i===26||i===27||i===6)return r;for(r=r.child;r!==null;){if(i=h(r),i!==null)return i;r=r.sibling}return null}var p=Object.assign,g=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),S=Symbol.for("react.fragment"),E=Symbol.for("react.strict_mode"),w=Symbol.for("react.profiler"),j=Symbol.for("react.provider"),M=Symbol.for("react.consumer"),k=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),D=Symbol.for("react.suspense"),$=Symbol.for("react.suspense_list"),Y=Symbol.for("react.memo"),Z=Symbol.for("react.lazy"),W=Symbol.for("react.activity"),le=Symbol.for("react.memo_cache_sentinel"),te=Symbol.iterator;function ae(r){return r===null||typeof r!="object"?null:(r=te&&r[te]||r["@@iterator"],typeof r=="function"?r:null)}var ce=Symbol.for("react.client.reference");function me(r){if(r==null)return null;if(typeof r=="function")return r.$$typeof===ce?null:r.displayName||r.name||null;if(typeof r=="string")return r;switch(r){case S:return"Fragment";case w:return"Profiler";case E:return"StrictMode";case D:return"Suspense";case $:return"SuspenseList";case W:return"Activity"}if(typeof r=="object")switch(r.$$typeof){case b:return"Portal";case k:return(r.displayName||"Context")+".Provider";case M:return(r._context.displayName||"Context")+".Consumer";case N:var i=r.render;return r=r.displayName,r||(r=i.displayName||i.name||"",r=r!==""?"ForwardRef("+r+")":"ForwardRef"),r;case Y:return i=r.displayName||null,i!==null?i:me(r.type)||"Memo";case Z:i=r._payload,r=r._init;try{return me(r(i))}catch{}}return null}var ve=Array.isArray,L=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},ue=[],Ae=-1;function Ne(r){return{current:r}}function Ce(r){0>Ae||(r.current=ue[Ae],ue[Ae]=null,Ae--)}function Te(r,i){Ae++,ue[Ae]=r.current,r.current=i}var Ge=Ne(null),Ie=Ne(null),qt=Ne(null),Vt=Ne(null);function Zt(r,i){switch(Te(qt,i),Te(Ie,r),Te(Ge,null),i.nodeType){case 9:case 11:r=(r=i.documentElement)&&(r=r.namespaceURI)?l1(r):0;break;default:if(r=i.tagName,i=i.namespaceURI)i=l1(i),r=u1(i,r);else switch(r){case"svg":r=1;break;case"math":r=2;break;default:r=0}}Ce(Ge),Te(Ge,r)}function ee(){Ce(Ge),Ce(Ie),Ce(qt)}function Se(r){r.memoizedState!==null&&Te(Vt,r);var i=Ge.current,l=u1(i,r.type);i!==l&&(Te(Ie,r),Te(Ge,l))}function je(r){Ie.current===r&&(Ce(Ge),Ce(Ie)),Vt.current===r&&(Ce(Vt),Pl._currentValue=oe)}var z=Object.prototype.hasOwnProperty,F=e.unstable_scheduleCallback,H=e.unstable_cancelCallback,X=e.unstable_shouldYield,ne=e.unstable_requestPaint,re=e.unstable_now,ie=e.unstable_getCurrentPriorityLevel,Oe=e.unstable_ImmediatePriority,he=e.unstable_UserBlockingPriority,de=e.unstable_NormalPriority,Pe=e.unstable_LowPriority,He=e.unstable_IdlePriority,Re=e.log,$e=e.unstable_setDisableYieldValue,xe=null,_e=null;function Ye(r){if(typeof Re=="function"&&$e(r),_e&&typeof _e.setStrictMode=="function")try{_e.setStrictMode(xe,r)}catch{}}var st=Math.clz32?Math.clz32:oa,ia=Math.log,Pt=Math.LN2;function oa(r){return r>>>=0,r===0?32:31-(ia(r)/Pt|0)|0}var xr=256,Kn=4194304;function Xn(r){var i=r&42;if(i!==0)return i;switch(r&-r){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return r&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return r}}function ut(r,i,l){var c=r.pendingLanes;if(c===0)return 0;var m=0,v=r.suspendedLanes,O=r.pingedLanes;r=r.warmLanes;var C=c&134217727;return C!==0?(c=C&~v,c!==0?m=Xn(c):(O&=C,O!==0?m=Xn(O):l||(l=C&~r,l!==0&&(m=Xn(l))))):(C=c&~v,C!==0?m=Xn(C):O!==0?m=Xn(O):l||(l=c&~r,l!==0&&(m=Xn(l)))),m===0?0:i!==0&&i!==m&&(i&v)===0&&(v=m&-m,l=i&-i,v>=l||v===32&&(l&4194048)!==0)?i:m}function jn(r,i){return(r.pendingLanes&~(r.suspendedLanes&~r.pingedLanes)&i)===0}function Wf(r,i){switch(r){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Oi(){var r=xr;return xr<<=1,(xr&4194048)===0&&(xr=256),r}function G0(){var r=Kn;return Kn<<=1,(Kn&62914560)===0&&(Kn=4194304),r}function Jf(r){for(var i=[],l=0;31>l;l++)i.push(r);return i}function Yo(r,i){r.pendingLanes|=i,i!==268435456&&(r.suspendedLanes=0,r.pingedLanes=0,r.warmLanes=0)}function uM(r,i,l,c,m,v){var O=r.pendingLanes;r.pendingLanes=l,r.suspendedLanes=0,r.pingedLanes=0,r.warmLanes=0,r.expiredLanes&=l,r.entangledLanes&=l,r.errorRecoveryDisabledLanes&=l,r.shellSuspendCounter=0;var C=r.entanglements,_=r.expirationTimes,B=r.hiddenUpdates;for(l=O&~l;0<l;){var V=31-st(l),J=1<<V;C[V]=0,_[V]=-1;var I=B[V];if(I!==null)for(B[V]=null,V=0;V<I.length;V++){var q=I[V];q!==null&&(q.lane&=-536870913)}l&=~J}c!==0&&K0(r,c,0),v!==0&&m===0&&r.tag!==0&&(r.suspendedLanes|=v&~(O&~i))}function K0(r,i,l){r.pendingLanes|=i,r.suspendedLanes&=~i;var c=31-st(i);r.entangledLanes|=i,r.entanglements[c]=r.entanglements[c]|1073741824|l&4194090}function X0(r,i){var l=r.entangledLanes|=i;for(r=r.entanglements;l;){var c=31-st(l),m=1<<c;m&i|r[c]&i&&(r[c]|=i),l&=~m}}function ed(r){switch(r){case 2:r=1;break;case 8:r=4;break;case 32:r=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:r=128;break;case 268435456:r=134217728;break;default:r=0}return r}function td(r){return r&=-r,2<r?8<r?(r&134217727)!==0?32:268435456:8:2}function V0(){var r=K.p;return r!==0?r:(r=window.event,r===void 0?32:j1(r.type))}function cM(r,i){var l=K.p;try{return K.p=r,i()}finally{K.p=l}}var la=Math.random().toString(36).slice(2),Ht="__reactFiber$"+la,tn="__reactProps$"+la,Ti="__reactContainer$"+la,nd="__reactEvents$"+la,sM="__reactListeners$"+la,fM="__reactHandles$"+la,Z0="__reactResources$"+la,Go="__reactMarker$"+la;function rd(r){delete r[Ht],delete r[tn],delete r[nd],delete r[sM],delete r[fM]}function ji(r){var i=r[Ht];if(i)return i;for(var l=r.parentNode;l;){if(i=l[Ti]||l[Ht]){if(l=i.alternate,i.child!==null||l!==null&&l.child!==null)for(r=d1(r);r!==null;){if(l=r[Ht])return l;r=d1(r)}return i}r=l,l=r.parentNode}return null}function Ci(r){if(r=r[Ht]||r[Ti]){var i=r.tag;if(i===5||i===6||i===13||i===26||i===27||i===3)return r}return null}function Ko(r){var i=r.tag;if(i===5||i===26||i===27||i===6)return r.stateNode;throw Error(a(33))}function Mi(r){var i=r[Z0];return i||(i=r[Z0]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function jt(r){r[Go]=!0}var Q0=new Set,F0={};function qa(r,i){ki(r,i),ki(r+"Capture",i)}function ki(r,i){for(F0[r]=i,r=0;r<i.length;r++)Q0.add(i[r])}var dM=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),W0={},J0={};function hM(r){return z.call(J0,r)?!0:z.call(W0,r)?!1:dM.test(r)?J0[r]=!0:(W0[r]=!0,!1)}function _u(r,i,l){if(hM(i))if(l===null)r.removeAttribute(i);else{switch(typeof l){case"undefined":case"function":case"symbol":r.removeAttribute(i);return;case"boolean":var c=i.toLowerCase().slice(0,5);if(c!=="data-"&&c!=="aria-"){r.removeAttribute(i);return}}r.setAttribute(i,""+l)}}function Du(r,i,l){if(l===null)r.removeAttribute(i);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":r.removeAttribute(i);return}r.setAttribute(i,""+l)}}function wr(r,i,l,c){if(c===null)r.removeAttribute(l);else{switch(typeof c){case"undefined":case"function":case"symbol":case"boolean":r.removeAttribute(l);return}r.setAttributeNS(i,l,""+c)}}var ad,ey;function _i(r){if(ad===void 0)try{throw Error()}catch(l){var i=l.stack.trim().match(/\n( *(at )?)/);ad=i&&i[1]||"",ey=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ad+r+ey}var id=!1;function od(r,i){if(!r||id)return"";id=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var c={DetermineComponentFrameRoot:function(){try{if(i){var J=function(){throw Error()};if(Object.defineProperty(J.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(J,[])}catch(q){var I=q}Reflect.construct(r,[],J)}else{try{J.call()}catch(q){I=q}r.call(J.prototype)}}else{try{throw Error()}catch(q){I=q}(J=r())&&typeof J.catch=="function"&&J.catch(function(){})}}catch(q){if(q&&I&&typeof q.stack=="string")return[q.stack,I.stack]}return[null,null]}};c.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var m=Object.getOwnPropertyDescriptor(c.DetermineComponentFrameRoot,"name");m&&m.configurable&&Object.defineProperty(c.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var v=c.DetermineComponentFrameRoot(),O=v[0],C=v[1];if(O&&C){var _=O.split(`
`),B=C.split(`
`);for(m=c=0;c<_.length&&!_[c].includes("DetermineComponentFrameRoot");)c++;for(;m<B.length&&!B[m].includes("DetermineComponentFrameRoot");)m++;if(c===_.length||m===B.length)for(c=_.length-1,m=B.length-1;1<=c&&0<=m&&_[c]!==B[m];)m--;for(;1<=c&&0<=m;c--,m--)if(_[c]!==B[m]){if(c!==1||m!==1)do if(c--,m--,0>m||_[c]!==B[m]){var V=`
`+_[c].replace(" at new "," at ");return r.displayName&&V.includes("<anonymous>")&&(V=V.replace("<anonymous>",r.displayName)),V}while(1<=c&&0<=m);break}}}finally{id=!1,Error.prepareStackTrace=l}return(l=r?r.displayName||r.name:"")?_i(l):""}function pM(r){switch(r.tag){case 26:case 27:case 5:return _i(r.type);case 16:return _i("Lazy");case 13:return _i("Suspense");case 19:return _i("SuspenseList");case 0:case 15:return od(r.type,!1);case 11:return od(r.type.render,!1);case 1:return od(r.type,!0);case 31:return _i("Activity");default:return""}}function ty(r){try{var i="";do i+=pM(r),r=r.return;while(r);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}function Cn(r){switch(typeof r){case"bigint":case"boolean":case"number":case"string":case"undefined":return r;case"object":return r;default:return""}}function ny(r){var i=r.type;return(r=r.nodeName)&&r.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function mM(r){var i=ny(r)?"checked":"value",l=Object.getOwnPropertyDescriptor(r.constructor.prototype,i),c=""+r[i];if(!r.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var m=l.get,v=l.set;return Object.defineProperty(r,i,{configurable:!0,get:function(){return m.call(this)},set:function(O){c=""+O,v.call(this,O)}}),Object.defineProperty(r,i,{enumerable:l.enumerable}),{getValue:function(){return c},setValue:function(O){c=""+O},stopTracking:function(){r._valueTracker=null,delete r[i]}}}}function zu(r){r._valueTracker||(r._valueTracker=mM(r))}function ry(r){if(!r)return!1;var i=r._valueTracker;if(!i)return!0;var l=i.getValue(),c="";return r&&(c=ny(r)?r.checked?"true":"false":r.value),r=c,r!==l?(i.setValue(r),!0):!1}function Pu(r){if(r=r||(typeof document<"u"?document:void 0),typeof r>"u")return null;try{return r.activeElement||r.body}catch{return r.body}}var gM=/[\n"\\]/g;function Mn(r){return r.replace(gM,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function ld(r,i,l,c,m,v,O,C){r.name="",O!=null&&typeof O!="function"&&typeof O!="symbol"&&typeof O!="boolean"?r.type=O:r.removeAttribute("type"),i!=null?O==="number"?(i===0&&r.value===""||r.value!=i)&&(r.value=""+Cn(i)):r.value!==""+Cn(i)&&(r.value=""+Cn(i)):O!=="submit"&&O!=="reset"||r.removeAttribute("value"),i!=null?ud(r,O,Cn(i)):l!=null?ud(r,O,Cn(l)):c!=null&&r.removeAttribute("value"),m==null&&v!=null&&(r.defaultChecked=!!v),m!=null&&(r.checked=m&&typeof m!="function"&&typeof m!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?r.name=""+Cn(C):r.removeAttribute("name")}function ay(r,i,l,c,m,v,O,C){if(v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(r.type=v),i!=null||l!=null){if(!(v!=="submit"&&v!=="reset"||i!=null))return;l=l!=null?""+Cn(l):"",i=i!=null?""+Cn(i):l,C||i===r.value||(r.value=i),r.defaultValue=i}c=c??m,c=typeof c!="function"&&typeof c!="symbol"&&!!c,r.checked=C?r.checked:!!c,r.defaultChecked=!!c,O!=null&&typeof O!="function"&&typeof O!="symbol"&&typeof O!="boolean"&&(r.name=O)}function ud(r,i,l){i==="number"&&Pu(r.ownerDocument)===r||r.defaultValue===""+l||(r.defaultValue=""+l)}function Di(r,i,l,c){if(r=r.options,i){i={};for(var m=0;m<l.length;m++)i["$"+l[m]]=!0;for(l=0;l<r.length;l++)m=i.hasOwnProperty("$"+r[l].value),r[l].selected!==m&&(r[l].selected=m),m&&c&&(r[l].defaultSelected=!0)}else{for(l=""+Cn(l),i=null,m=0;m<r.length;m++){if(r[m].value===l){r[m].selected=!0,c&&(r[m].defaultSelected=!0);return}i!==null||r[m].disabled||(i=r[m])}i!==null&&(i.selected=!0)}}function iy(r,i,l){if(i!=null&&(i=""+Cn(i),i!==r.value&&(r.value=i),l==null)){r.defaultValue!==i&&(r.defaultValue=i);return}r.defaultValue=l!=null?""+Cn(l):""}function oy(r,i,l,c){if(i==null){if(c!=null){if(l!=null)throw Error(a(92));if(ve(c)){if(1<c.length)throw Error(a(93));c=c[0]}l=c}l==null&&(l=""),i=l}l=Cn(i),r.defaultValue=l,c=r.textContent,c===l&&c!==""&&c!==null&&(r.value=c)}function zi(r,i){if(i){var l=r.firstChild;if(l&&l===r.lastChild&&l.nodeType===3){l.nodeValue=i;return}}r.textContent=i}var vM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ly(r,i,l){var c=i.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?c?r.setProperty(i,""):i==="float"?r.cssFloat="":r[i]="":c?r.setProperty(i,l):typeof l!="number"||l===0||vM.has(i)?i==="float"?r.cssFloat=l:r[i]=(""+l).trim():r[i]=l+"px"}function uy(r,i,l){if(i!=null&&typeof i!="object")throw Error(a(62));if(r=r.style,l!=null){for(var c in l)!l.hasOwnProperty(c)||i!=null&&i.hasOwnProperty(c)||(c.indexOf("--")===0?r.setProperty(c,""):c==="float"?r.cssFloat="":r[c]="");for(var m in i)c=i[m],i.hasOwnProperty(m)&&l[m]!==c&&ly(r,m,c)}else for(var v in i)i.hasOwnProperty(v)&&ly(r,v,i[v])}function cd(r){if(r.indexOf("-")===-1)return!1;switch(r){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var yM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),bM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Nu(r){return bM.test(""+r)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":r}var sd=null;function fd(r){return r=r.target||r.srcElement||window,r.correspondingUseElement&&(r=r.correspondingUseElement),r.nodeType===3?r.parentNode:r}var Pi=null,Ni=null;function cy(r){var i=Ci(r);if(i&&(r=i.stateNode)){var l=r[tn]||null;e:switch(r=i.stateNode,i.type){case"input":if(ld(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),i=l.name,l.type==="radio"&&i!=null){for(l=r;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+Mn(""+i)+'"][type="radio"]'),i=0;i<l.length;i++){var c=l[i];if(c!==r&&c.form===r.form){var m=c[tn]||null;if(!m)throw Error(a(90));ld(c,m.value,m.defaultValue,m.defaultValue,m.checked,m.defaultChecked,m.type,m.name)}}for(i=0;i<l.length;i++)c=l[i],c.form===r.form&&ry(c)}break e;case"textarea":iy(r,l.value,l.defaultValue);break e;case"select":i=l.value,i!=null&&Di(r,!!l.multiple,i,!1)}}}var dd=!1;function sy(r,i,l){if(dd)return r(i,l);dd=!0;try{var c=r(i);return c}finally{if(dd=!1,(Pi!==null||Ni!==null)&&(xc(),Pi&&(i=Pi,r=Ni,Ni=Pi=null,cy(i),r)))for(i=0;i<r.length;i++)cy(r[i])}}function Xo(r,i){var l=r.stateNode;if(l===null)return null;var c=l[tn]||null;if(c===null)return null;l=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(r=r.type,c=!(r==="button"||r==="input"||r==="select"||r==="textarea")),r=!c;break e;default:r=!1}if(r)return null;if(l&&typeof l!="function")throw Error(a(231,i,typeof l));return l}var Sr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),hd=!1;if(Sr)try{var Vo={};Object.defineProperty(Vo,"passive",{get:function(){hd=!0}}),window.addEventListener("test",Vo,Vo),window.removeEventListener("test",Vo,Vo)}catch{hd=!1}var ua=null,pd=null,Ru=null;function fy(){if(Ru)return Ru;var r,i=pd,l=i.length,c,m="value"in ua?ua.value:ua.textContent,v=m.length;for(r=0;r<l&&i[r]===m[r];r++);var O=l-r;for(c=1;c<=O&&i[l-c]===m[v-c];c++);return Ru=m.slice(r,1<c?1-c:void 0)}function Lu(r){var i=r.keyCode;return"charCode"in r?(r=r.charCode,r===0&&i===13&&(r=13)):r=i,r===10&&(r=13),32<=r||r===13?r:0}function $u(){return!0}function dy(){return!1}function nn(r){function i(l,c,m,v,O){this._reactName=l,this._targetInst=m,this.type=c,this.nativeEvent=v,this.target=O,this.currentTarget=null;for(var C in r)r.hasOwnProperty(C)&&(l=r[C],this[C]=l?l(v):v[C]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?$u:dy,this.isPropagationStopped=dy,this}return p(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=$u)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=$u)},persist:function(){},isPersistent:$u}),i}var Ha={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(r){return r.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Uu=nn(Ha),Zo=p({},Ha,{view:0,detail:0}),xM=nn(Zo),md,gd,Qo,Bu=p({},Zo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:yd,button:0,buttons:0,relatedTarget:function(r){return r.relatedTarget===void 0?r.fromElement===r.srcElement?r.toElement:r.fromElement:r.relatedTarget},movementX:function(r){return"movementX"in r?r.movementX:(r!==Qo&&(Qo&&r.type==="mousemove"?(md=r.screenX-Qo.screenX,gd=r.screenY-Qo.screenY):gd=md=0,Qo=r),md)},movementY:function(r){return"movementY"in r?r.movementY:gd}}),hy=nn(Bu),wM=p({},Bu,{dataTransfer:0}),SM=nn(wM),EM=p({},Zo,{relatedTarget:0}),vd=nn(EM),AM=p({},Ha,{animationName:0,elapsedTime:0,pseudoElement:0}),OM=nn(AM),TM=p({},Ha,{clipboardData:function(r){return"clipboardData"in r?r.clipboardData:window.clipboardData}}),jM=nn(TM),CM=p({},Ha,{data:0}),py=nn(CM),MM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_M={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function DM(r){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(r):(r=_M[r])?!!i[r]:!1}function yd(){return DM}var zM=p({},Zo,{key:function(r){if(r.key){var i=MM[r.key]||r.key;if(i!=="Unidentified")return i}return r.type==="keypress"?(r=Lu(r),r===13?"Enter":String.fromCharCode(r)):r.type==="keydown"||r.type==="keyup"?kM[r.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:yd,charCode:function(r){return r.type==="keypress"?Lu(r):0},keyCode:function(r){return r.type==="keydown"||r.type==="keyup"?r.keyCode:0},which:function(r){return r.type==="keypress"?Lu(r):r.type==="keydown"||r.type==="keyup"?r.keyCode:0}}),PM=nn(zM),NM=p({},Bu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),my=nn(NM),RM=p({},Zo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:yd}),LM=nn(RM),$M=p({},Ha,{propertyName:0,elapsedTime:0,pseudoElement:0}),UM=nn($M),BM=p({},Bu,{deltaX:function(r){return"deltaX"in r?r.deltaX:"wheelDeltaX"in r?-r.wheelDeltaX:0},deltaY:function(r){return"deltaY"in r?r.deltaY:"wheelDeltaY"in r?-r.wheelDeltaY:"wheelDelta"in r?-r.wheelDelta:0},deltaZ:0,deltaMode:0}),IM=nn(BM),qM=p({},Ha,{newState:0,oldState:0}),HM=nn(qM),YM=[9,13,27,32],bd=Sr&&"CompositionEvent"in window,Fo=null;Sr&&"documentMode"in document&&(Fo=document.documentMode);var GM=Sr&&"TextEvent"in window&&!Fo,gy=Sr&&(!bd||Fo&&8<Fo&&11>=Fo),vy=" ",yy=!1;function by(r,i){switch(r){case"keyup":return YM.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function xy(r){return r=r.detail,typeof r=="object"&&"data"in r?r.data:null}var Ri=!1;function KM(r,i){switch(r){case"compositionend":return xy(i);case"keypress":return i.which!==32?null:(yy=!0,vy);case"textInput":return r=i.data,r===vy&&yy?null:r;default:return null}}function XM(r,i){if(Ri)return r==="compositionend"||!bd&&by(r,i)?(r=fy(),Ru=pd=ua=null,Ri=!1,r):null;switch(r){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return gy&&i.locale!=="ko"?null:i.data;default:return null}}var VM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wy(r){var i=r&&r.nodeName&&r.nodeName.toLowerCase();return i==="input"?!!VM[r.type]:i==="textarea"}function Sy(r,i,l,c){Pi?Ni?Ni.push(c):Ni=[c]:Pi=c,i=Tc(i,"onChange"),0<i.length&&(l=new Uu("onChange","change",null,l,c),r.push({event:l,listeners:i}))}var Wo=null,Jo=null;function ZM(r){n1(r,0)}function Iu(r){var i=Ko(r);if(ry(i))return r}function Ey(r,i){if(r==="change")return i}var Ay=!1;if(Sr){var xd;if(Sr){var wd="oninput"in document;if(!wd){var Oy=document.createElement("div");Oy.setAttribute("oninput","return;"),wd=typeof Oy.oninput=="function"}xd=wd}else xd=!1;Ay=xd&&(!document.documentMode||9<document.documentMode)}function Ty(){Wo&&(Wo.detachEvent("onpropertychange",jy),Jo=Wo=null)}function jy(r){if(r.propertyName==="value"&&Iu(Jo)){var i=[];Sy(i,Jo,r,fd(r)),sy(ZM,i)}}function QM(r,i,l){r==="focusin"?(Ty(),Wo=i,Jo=l,Wo.attachEvent("onpropertychange",jy)):r==="focusout"&&Ty()}function FM(r){if(r==="selectionchange"||r==="keyup"||r==="keydown")return Iu(Jo)}function WM(r,i){if(r==="click")return Iu(i)}function JM(r,i){if(r==="input"||r==="change")return Iu(i)}function e6(r,i){return r===i&&(r!==0||1/r===1/i)||r!==r&&i!==i}var fn=typeof Object.is=="function"?Object.is:e6;function el(r,i){if(fn(r,i))return!0;if(typeof r!="object"||r===null||typeof i!="object"||i===null)return!1;var l=Object.keys(r),c=Object.keys(i);if(l.length!==c.length)return!1;for(c=0;c<l.length;c++){var m=l[c];if(!z.call(i,m)||!fn(r[m],i[m]))return!1}return!0}function Cy(r){for(;r&&r.firstChild;)r=r.firstChild;return r}function My(r,i){var l=Cy(r);r=0;for(var c;l;){if(l.nodeType===3){if(c=r+l.textContent.length,r<=i&&c>=i)return{node:l,offset:i-r};r=c}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Cy(l)}}function ky(r,i){return r&&i?r===i?!0:r&&r.nodeType===3?!1:i&&i.nodeType===3?ky(r,i.parentNode):"contains"in r?r.contains(i):r.compareDocumentPosition?!!(r.compareDocumentPosition(i)&16):!1:!1}function _y(r){r=r!=null&&r.ownerDocument!=null&&r.ownerDocument.defaultView!=null?r.ownerDocument.defaultView:window;for(var i=Pu(r.document);i instanceof r.HTMLIFrameElement;){try{var l=typeof i.contentWindow.location.href=="string"}catch{l=!1}if(l)r=i.contentWindow;else break;i=Pu(r.document)}return i}function Sd(r){var i=r&&r.nodeName&&r.nodeName.toLowerCase();return i&&(i==="input"&&(r.type==="text"||r.type==="search"||r.type==="tel"||r.type==="url"||r.type==="password")||i==="textarea"||r.contentEditable==="true")}var t6=Sr&&"documentMode"in document&&11>=document.documentMode,Li=null,Ed=null,tl=null,Ad=!1;function Dy(r,i,l){var c=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Ad||Li==null||Li!==Pu(c)||(c=Li,"selectionStart"in c&&Sd(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),tl&&el(tl,c)||(tl=c,c=Tc(Ed,"onSelect"),0<c.length&&(i=new Uu("onSelect","select",null,i,l),r.push({event:i,listeners:c}),i.target=Li)))}function Ya(r,i){var l={};return l[r.toLowerCase()]=i.toLowerCase(),l["Webkit"+r]="webkit"+i,l["Moz"+r]="moz"+i,l}var $i={animationend:Ya("Animation","AnimationEnd"),animationiteration:Ya("Animation","AnimationIteration"),animationstart:Ya("Animation","AnimationStart"),transitionrun:Ya("Transition","TransitionRun"),transitionstart:Ya("Transition","TransitionStart"),transitioncancel:Ya("Transition","TransitionCancel"),transitionend:Ya("Transition","TransitionEnd")},Od={},zy={};Sr&&(zy=document.createElement("div").style,"AnimationEvent"in window||(delete $i.animationend.animation,delete $i.animationiteration.animation,delete $i.animationstart.animation),"TransitionEvent"in window||delete $i.transitionend.transition);function Ga(r){if(Od[r])return Od[r];if(!$i[r])return r;var i=$i[r],l;for(l in i)if(i.hasOwnProperty(l)&&l in zy)return Od[r]=i[l];return r}var Py=Ga("animationend"),Ny=Ga("animationiteration"),Ry=Ga("animationstart"),n6=Ga("transitionrun"),r6=Ga("transitionstart"),a6=Ga("transitioncancel"),Ly=Ga("transitionend"),$y=new Map,Td="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Td.push("scrollEnd");function Vn(r,i){$y.set(r,i),qa(i,[r])}var Uy=new WeakMap;function kn(r,i){if(typeof r=="object"&&r!==null){var l=Uy.get(r);return l!==void 0?l:(i={value:r,source:i,stack:ty(i)},Uy.set(r,i),i)}return{value:r,source:i,stack:ty(i)}}var _n=[],Ui=0,jd=0;function qu(){for(var r=Ui,i=jd=Ui=0;i<r;){var l=_n[i];_n[i++]=null;var c=_n[i];_n[i++]=null;var m=_n[i];_n[i++]=null;var v=_n[i];if(_n[i++]=null,c!==null&&m!==null){var O=c.pending;O===null?m.next=m:(m.next=O.next,O.next=m),c.pending=m}v!==0&&By(l,m,v)}}function Hu(r,i,l,c){_n[Ui++]=r,_n[Ui++]=i,_n[Ui++]=l,_n[Ui++]=c,jd|=c,r.lanes|=c,r=r.alternate,r!==null&&(r.lanes|=c)}function Cd(r,i,l,c){return Hu(r,i,l,c),Yu(r)}function Bi(r,i){return Hu(r,null,null,i),Yu(r)}function By(r,i,l){r.lanes|=l;var c=r.alternate;c!==null&&(c.lanes|=l);for(var m=!1,v=r.return;v!==null;)v.childLanes|=l,c=v.alternate,c!==null&&(c.childLanes|=l),v.tag===22&&(r=v.stateNode,r===null||r._visibility&1||(m=!0)),r=v,v=v.return;return r.tag===3?(v=r.stateNode,m&&i!==null&&(m=31-st(l),r=v.hiddenUpdates,c=r[m],c===null?r[m]=[i]:c.push(i),i.lane=l|536870912),v):null}function Yu(r){if(50<Tl)throw Tl=0,Ph=null,Error(a(185));for(var i=r.return;i!==null;)r=i,i=r.return;return r.tag===3?r.stateNode:null}var Ii={};function i6(r,i,l,c){this.tag=r,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function dn(r,i,l,c){return new i6(r,i,l,c)}function Md(r){return r=r.prototype,!(!r||!r.isReactComponent)}function Er(r,i){var l=r.alternate;return l===null?(l=dn(r.tag,i,r.key,r.mode),l.elementType=r.elementType,l.type=r.type,l.stateNode=r.stateNode,l.alternate=r,r.alternate=l):(l.pendingProps=i,l.type=r.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=r.flags&65011712,l.childLanes=r.childLanes,l.lanes=r.lanes,l.child=r.child,l.memoizedProps=r.memoizedProps,l.memoizedState=r.memoizedState,l.updateQueue=r.updateQueue,i=r.dependencies,l.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},l.sibling=r.sibling,l.index=r.index,l.ref=r.ref,l.refCleanup=r.refCleanup,l}function Iy(r,i){r.flags&=65011714;var l=r.alternate;return l===null?(r.childLanes=0,r.lanes=i,r.child=null,r.subtreeFlags=0,r.memoizedProps=null,r.memoizedState=null,r.updateQueue=null,r.dependencies=null,r.stateNode=null):(r.childLanes=l.childLanes,r.lanes=l.lanes,r.child=l.child,r.subtreeFlags=0,r.deletions=null,r.memoizedProps=l.memoizedProps,r.memoizedState=l.memoizedState,r.updateQueue=l.updateQueue,r.type=l.type,i=l.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),r}function Gu(r,i,l,c,m,v){var O=0;if(c=r,typeof r=="function")Md(r)&&(O=1);else if(typeof r=="string")O=lk(r,l,Ge.current)?26:r==="html"||r==="head"||r==="body"?27:5;else e:switch(r){case W:return r=dn(31,l,i,m),r.elementType=W,r.lanes=v,r;case S:return Ka(l.children,m,v,i);case E:O=8,m|=24;break;case w:return r=dn(12,l,i,m|2),r.elementType=w,r.lanes=v,r;case D:return r=dn(13,l,i,m),r.elementType=D,r.lanes=v,r;case $:return r=dn(19,l,i,m),r.elementType=$,r.lanes=v,r;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case j:case k:O=10;break e;case M:O=9;break e;case N:O=11;break e;case Y:O=14;break e;case Z:O=16,c=null;break e}O=29,l=Error(a(130,r===null?"null":typeof r,"")),c=null}return i=dn(O,l,i,m),i.elementType=r,i.type=c,i.lanes=v,i}function Ka(r,i,l,c){return r=dn(7,r,c,i),r.lanes=l,r}function kd(r,i,l){return r=dn(6,r,null,i),r.lanes=l,r}function _d(r,i,l){return i=dn(4,r.children!==null?r.children:[],r.key,i),i.lanes=l,i.stateNode={containerInfo:r.containerInfo,pendingChildren:null,implementation:r.implementation},i}var qi=[],Hi=0,Ku=null,Xu=0,Dn=[],zn=0,Xa=null,Ar=1,Or="";function Va(r,i){qi[Hi++]=Xu,qi[Hi++]=Ku,Ku=r,Xu=i}function qy(r,i,l){Dn[zn++]=Ar,Dn[zn++]=Or,Dn[zn++]=Xa,Xa=r;var c=Ar;r=Or;var m=32-st(c)-1;c&=~(1<<m),l+=1;var v=32-st(i)+m;if(30<v){var O=m-m%5;v=(c&(1<<O)-1).toString(32),c>>=O,m-=O,Ar=1<<32-st(i)+m|l<<m|c,Or=v+r}else Ar=1<<v|l<<m|c,Or=r}function Dd(r){r.return!==null&&(Va(r,1),qy(r,1,0))}function zd(r){for(;r===Ku;)Ku=qi[--Hi],qi[Hi]=null,Xu=qi[--Hi],qi[Hi]=null;for(;r===Xa;)Xa=Dn[--zn],Dn[zn]=null,Or=Dn[--zn],Dn[zn]=null,Ar=Dn[--zn],Dn[zn]=null}var Qt=null,ft=null,qe=!1,Za=null,or=!1,Pd=Error(a(519));function Qa(r){var i=Error(a(418,""));throw al(kn(i,r)),Pd}function Hy(r){var i=r.stateNode,l=r.type,c=r.memoizedProps;switch(i[Ht]=r,i[tn]=c,l){case"dialog":ze("cancel",i),ze("close",i);break;case"iframe":case"object":case"embed":ze("load",i);break;case"video":case"audio":for(l=0;l<Cl.length;l++)ze(Cl[l],i);break;case"source":ze("error",i);break;case"img":case"image":case"link":ze("error",i),ze("load",i);break;case"details":ze("toggle",i);break;case"input":ze("invalid",i),ay(i,c.value,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name,!0),zu(i);break;case"select":ze("invalid",i);break;case"textarea":ze("invalid",i),oy(i,c.value,c.defaultValue,c.children),zu(i)}l=c.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||i.textContent===""+l||c.suppressHydrationWarning===!0||o1(i.textContent,l)?(c.popover!=null&&(ze("beforetoggle",i),ze("toggle",i)),c.onScroll!=null&&ze("scroll",i),c.onScrollEnd!=null&&ze("scrollend",i),c.onClick!=null&&(i.onclick=jc),i=!0):i=!1,i||Qa(r)}function Yy(r){for(Qt=r.return;Qt;)switch(Qt.tag){case 5:case 13:or=!1;return;case 27:case 3:or=!0;return;default:Qt=Qt.return}}function nl(r){if(r!==Qt)return!1;if(!qe)return Yy(r),qe=!0,!1;var i=r.tag,l;if((l=i!==3&&i!==27)&&((l=i===5)&&(l=r.type,l=!(l!=="form"&&l!=="button")||Qh(r.type,r.memoizedProps)),l=!l),l&&ft&&Qa(r),Yy(r),i===13){if(r=r.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(a(317));e:{for(r=r.nextSibling,i=0;r;){if(r.nodeType===8)if(l=r.data,l==="/$"){if(i===0){ft=Qn(r.nextSibling);break e}i--}else l!=="$"&&l!=="$!"&&l!=="$?"||i++;r=r.nextSibling}ft=null}}else i===27?(i=ft,Aa(r.type)?(r=ep,ep=null,ft=r):ft=i):ft=Qt?Qn(r.stateNode.nextSibling):null;return!0}function rl(){ft=Qt=null,qe=!1}function Gy(){var r=Za;return r!==null&&(on===null?on=r:on.push.apply(on,r),Za=null),r}function al(r){Za===null?Za=[r]:Za.push(r)}var Nd=Ne(null),Fa=null,Tr=null;function ca(r,i,l){Te(Nd,i._currentValue),i._currentValue=l}function jr(r){r._currentValue=Nd.current,Ce(Nd)}function Rd(r,i,l){for(;r!==null;){var c=r.alternate;if((r.childLanes&i)!==i?(r.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),r===l)break;r=r.return}}function Ld(r,i,l,c){var m=r.child;for(m!==null&&(m.return=r);m!==null;){var v=m.dependencies;if(v!==null){var O=m.child;v=v.firstContext;e:for(;v!==null;){var C=v;v=m;for(var _=0;_<i.length;_++)if(C.context===i[_]){v.lanes|=l,C=v.alternate,C!==null&&(C.lanes|=l),Rd(v.return,l,r),c||(O=null);break e}v=C.next}}else if(m.tag===18){if(O=m.return,O===null)throw Error(a(341));O.lanes|=l,v=O.alternate,v!==null&&(v.lanes|=l),Rd(O,l,r),O=null}else O=m.child;if(O!==null)O.return=m;else for(O=m;O!==null;){if(O===r){O=null;break}if(m=O.sibling,m!==null){m.return=O.return,O=m;break}O=O.return}m=O}}function il(r,i,l,c){r=null;for(var m=i,v=!1;m!==null;){if(!v){if((m.flags&524288)!==0)v=!0;else if((m.flags&262144)!==0)break}if(m.tag===10){var O=m.alternate;if(O===null)throw Error(a(387));if(O=O.memoizedProps,O!==null){var C=m.type;fn(m.pendingProps.value,O.value)||(r!==null?r.push(C):r=[C])}}else if(m===Vt.current){if(O=m.alternate,O===null)throw Error(a(387));O.memoizedState.memoizedState!==m.memoizedState.memoizedState&&(r!==null?r.push(Pl):r=[Pl])}m=m.return}r!==null&&Ld(i,r,l,c),i.flags|=262144}function Vu(r){for(r=r.firstContext;r!==null;){if(!fn(r.context._currentValue,r.memoizedValue))return!0;r=r.next}return!1}function Wa(r){Fa=r,Tr=null,r=r.dependencies,r!==null&&(r.firstContext=null)}function Yt(r){return Ky(Fa,r)}function Zu(r,i){return Fa===null&&Wa(r),Ky(r,i)}function Ky(r,i){var l=i._currentValue;if(i={context:i,memoizedValue:l,next:null},Tr===null){if(r===null)throw Error(a(308));Tr=i,r.dependencies={lanes:0,firstContext:i},r.flags|=524288}else Tr=Tr.next=i;return l}var o6=typeof AbortController<"u"?AbortController:function(){var r=[],i=this.signal={aborted:!1,addEventListener:function(l,c){r.push(c)}};this.abort=function(){i.aborted=!0,r.forEach(function(l){return l()})}},l6=e.unstable_scheduleCallback,u6=e.unstable_NormalPriority,xt={$$typeof:k,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function $d(){return{controller:new o6,data:new Map,refCount:0}}function ol(r){r.refCount--,r.refCount===0&&l6(u6,function(){r.controller.abort()})}var ll=null,Ud=0,Yi=0,Gi=null;function c6(r,i){if(ll===null){var l=ll=[];Ud=0,Yi=Ih(),Gi={status:"pending",value:void 0,then:function(c){l.push(c)}}}return Ud++,i.then(Xy,Xy),i}function Xy(){if(--Ud===0&&ll!==null){Gi!==null&&(Gi.status="fulfilled");var r=ll;ll=null,Yi=0,Gi=null;for(var i=0;i<r.length;i++)(0,r[i])()}}function s6(r,i){var l=[],c={status:"pending",value:null,reason:null,then:function(m){l.push(m)}};return r.then(function(){c.status="fulfilled",c.value=i;for(var m=0;m<l.length;m++)(0,l[m])(i)},function(m){for(c.status="rejected",c.reason=m,m=0;m<l.length;m++)(0,l[m])(void 0)}),c}var Vy=L.S;L.S=function(r,i){typeof i=="object"&&i!==null&&typeof i.then=="function"&&c6(r,i),Vy!==null&&Vy(r,i)};var Ja=Ne(null);function Bd(){var r=Ja.current;return r!==null?r:et.pooledCache}function Qu(r,i){i===null?Te(Ja,Ja.current):Te(Ja,i.pool)}function Zy(){var r=Bd();return r===null?null:{parent:xt._currentValue,pool:r}}var ul=Error(a(460)),Qy=Error(a(474)),Fu=Error(a(542)),Id={then:function(){}};function Fy(r){return r=r.status,r==="fulfilled"||r==="rejected"}function Wu(){}function Wy(r,i,l){switch(l=r[l],l===void 0?r.push(i):l!==i&&(i.then(Wu,Wu),i=l),i.status){case"fulfilled":return i.value;case"rejected":throw r=i.reason,eb(r),r;default:if(typeof i.status=="string")i.then(Wu,Wu);else{if(r=et,r!==null&&100<r.shellSuspendCounter)throw Error(a(482));r=i,r.status="pending",r.then(function(c){if(i.status==="pending"){var m=i;m.status="fulfilled",m.value=c}},function(c){if(i.status==="pending"){var m=i;m.status="rejected",m.reason=c}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw r=i.reason,eb(r),r}throw cl=i,ul}}var cl=null;function Jy(){if(cl===null)throw Error(a(459));var r=cl;return cl=null,r}function eb(r){if(r===ul||r===Fu)throw Error(a(483))}var sa=!1;function qd(r){r.updateQueue={baseState:r.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Hd(r,i){r=r.updateQueue,i.updateQueue===r&&(i.updateQueue={baseState:r.baseState,firstBaseUpdate:r.firstBaseUpdate,lastBaseUpdate:r.lastBaseUpdate,shared:r.shared,callbacks:null})}function fa(r){return{lane:r,tag:0,payload:null,callback:null,next:null}}function da(r,i,l){var c=r.updateQueue;if(c===null)return null;if(c=c.shared,(Ke&2)!==0){var m=c.pending;return m===null?i.next=i:(i.next=m.next,m.next=i),c.pending=i,i=Yu(r),By(r,null,l),i}return Hu(r,c,i,l),Yu(r)}function sl(r,i,l){if(i=i.updateQueue,i!==null&&(i=i.shared,(l&4194048)!==0)){var c=i.lanes;c&=r.pendingLanes,l|=c,i.lanes=l,X0(r,l)}}function Yd(r,i){var l=r.updateQueue,c=r.alternate;if(c!==null&&(c=c.updateQueue,l===c)){var m=null,v=null;if(l=l.firstBaseUpdate,l!==null){do{var O={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};v===null?m=v=O:v=v.next=O,l=l.next}while(l!==null);v===null?m=v=i:v=v.next=i}else m=v=i;l={baseState:c.baseState,firstBaseUpdate:m,lastBaseUpdate:v,shared:c.shared,callbacks:c.callbacks},r.updateQueue=l;return}r=l.lastBaseUpdate,r===null?l.firstBaseUpdate=i:r.next=i,l.lastBaseUpdate=i}var Gd=!1;function fl(){if(Gd){var r=Gi;if(r!==null)throw r}}function dl(r,i,l,c){Gd=!1;var m=r.updateQueue;sa=!1;var v=m.firstBaseUpdate,O=m.lastBaseUpdate,C=m.shared.pending;if(C!==null){m.shared.pending=null;var _=C,B=_.next;_.next=null,O===null?v=B:O.next=B,O=_;var V=r.alternate;V!==null&&(V=V.updateQueue,C=V.lastBaseUpdate,C!==O&&(C===null?V.firstBaseUpdate=B:C.next=B,V.lastBaseUpdate=_))}if(v!==null){var J=m.baseState;O=0,V=B=_=null,C=v;do{var I=C.lane&-536870913,q=I!==C.lane;if(q?(Le&I)===I:(c&I)===I){I!==0&&I===Yi&&(Gd=!0),V!==null&&(V=V.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});e:{var Ee=r,ye=C;I=i;var Fe=l;switch(ye.tag){case 1:if(Ee=ye.payload,typeof Ee=="function"){J=Ee.call(Fe,J,I);break e}J=Ee;break e;case 3:Ee.flags=Ee.flags&-65537|128;case 0:if(Ee=ye.payload,I=typeof Ee=="function"?Ee.call(Fe,J,I):Ee,I==null)break e;J=p({},J,I);break e;case 2:sa=!0}}I=C.callback,I!==null&&(r.flags|=64,q&&(r.flags|=8192),q=m.callbacks,q===null?m.callbacks=[I]:q.push(I))}else q={lane:I,tag:C.tag,payload:C.payload,callback:C.callback,next:null},V===null?(B=V=q,_=J):V=V.next=q,O|=I;if(C=C.next,C===null){if(C=m.shared.pending,C===null)break;q=C,C=q.next,q.next=null,m.lastBaseUpdate=q,m.shared.pending=null}}while(!0);V===null&&(_=J),m.baseState=_,m.firstBaseUpdate=B,m.lastBaseUpdate=V,v===null&&(m.shared.lanes=0),xa|=O,r.lanes=O,r.memoizedState=J}}function tb(r,i){if(typeof r!="function")throw Error(a(191,r));r.call(i)}function nb(r,i){var l=r.callbacks;if(l!==null)for(r.callbacks=null,r=0;r<l.length;r++)tb(l[r],i)}var Ki=Ne(null),Ju=Ne(0);function rb(r,i){r=Pr,Te(Ju,r),Te(Ki,i),Pr=r|i.baseLanes}function Kd(){Te(Ju,Pr),Te(Ki,Ki.current)}function Xd(){Pr=Ju.current,Ce(Ki),Ce(Ju)}var ha=0,Me=null,Ze=null,vt=null,ec=!1,Xi=!1,ei=!1,tc=0,hl=0,Vi=null,f6=0;function pt(){throw Error(a(321))}function Vd(r,i){if(i===null)return!1;for(var l=0;l<i.length&&l<r.length;l++)if(!fn(r[l],i[l]))return!1;return!0}function Zd(r,i,l,c,m,v){return ha=v,Me=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,L.H=r===null||r.memoizedState===null?Bb:Ib,ei=!1,v=l(c,m),ei=!1,Xi&&(v=ib(i,l,c,m)),ab(r),v}function ab(r){L.H=lc;var i=Ze!==null&&Ze.next!==null;if(ha=0,vt=Ze=Me=null,ec=!1,hl=0,Vi=null,i)throw Error(a(300));r===null||Ct||(r=r.dependencies,r!==null&&Vu(r)&&(Ct=!0))}function ib(r,i,l,c){Me=r;var m=0;do{if(Xi&&(Vi=null),hl=0,Xi=!1,25<=m)throw Error(a(301));if(m+=1,vt=Ze=null,r.updateQueue!=null){var v=r.updateQueue;v.lastEffect=null,v.events=null,v.stores=null,v.memoCache!=null&&(v.memoCache.index=0)}L.H=y6,v=i(l,c)}while(Xi);return v}function d6(){var r=L.H,i=r.useState()[0];return i=typeof i.then=="function"?pl(i):i,r=r.useState()[0],(Ze!==null?Ze.memoizedState:null)!==r&&(Me.flags|=1024),i}function Qd(){var r=tc!==0;return tc=0,r}function Fd(r,i,l){i.updateQueue=r.updateQueue,i.flags&=-2053,r.lanes&=~l}function Wd(r){if(ec){for(r=r.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}ec=!1}ha=0,vt=Ze=Me=null,Xi=!1,hl=tc=0,Vi=null}function rn(){var r={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vt===null?Me.memoizedState=vt=r:vt=vt.next=r,vt}function yt(){if(Ze===null){var r=Me.alternate;r=r!==null?r.memoizedState:null}else r=Ze.next;var i=vt===null?Me.memoizedState:vt.next;if(i!==null)vt=i,Ze=r;else{if(r===null)throw Me.alternate===null?Error(a(467)):Error(a(310));Ze=r,r={memoizedState:Ze.memoizedState,baseState:Ze.baseState,baseQueue:Ze.baseQueue,queue:Ze.queue,next:null},vt===null?Me.memoizedState=vt=r:vt=vt.next=r}return vt}function Jd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function pl(r){var i=hl;return hl+=1,Vi===null&&(Vi=[]),r=Wy(Vi,r,i),i=Me,(vt===null?i.memoizedState:vt.next)===null&&(i=i.alternate,L.H=i===null||i.memoizedState===null?Bb:Ib),r}function nc(r){if(r!==null&&typeof r=="object"){if(typeof r.then=="function")return pl(r);if(r.$$typeof===k)return Yt(r)}throw Error(a(438,String(r)))}function eh(r){var i=null,l=Me.updateQueue;if(l!==null&&(i=l.memoCache),i==null){var c=Me.alternate;c!==null&&(c=c.updateQueue,c!==null&&(c=c.memoCache,c!=null&&(i={data:c.data.map(function(m){return m.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),l===null&&(l=Jd(),Me.updateQueue=l),l.memoCache=i,l=i.data[i.index],l===void 0)for(l=i.data[i.index]=Array(r),c=0;c<r;c++)l[c]=le;return i.index++,l}function Cr(r,i){return typeof i=="function"?i(r):i}function rc(r){var i=yt();return th(i,Ze,r)}function th(r,i,l){var c=r.queue;if(c===null)throw Error(a(311));c.lastRenderedReducer=l;var m=r.baseQueue,v=c.pending;if(v!==null){if(m!==null){var O=m.next;m.next=v.next,v.next=O}i.baseQueue=m=v,c.pending=null}if(v=r.baseState,m===null)r.memoizedState=v;else{i=m.next;var C=O=null,_=null,B=i,V=!1;do{var J=B.lane&-536870913;if(J!==B.lane?(Le&J)===J:(ha&J)===J){var I=B.revertLane;if(I===0)_!==null&&(_=_.next={lane:0,revertLane:0,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),J===Yi&&(V=!0);else if((ha&I)===I){B=B.next,I===Yi&&(V=!0);continue}else J={lane:0,revertLane:B.revertLane,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null},_===null?(C=_=J,O=v):_=_.next=J,Me.lanes|=I,xa|=I;J=B.action,ei&&l(v,J),v=B.hasEagerState?B.eagerState:l(v,J)}else I={lane:J,revertLane:B.revertLane,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null},_===null?(C=_=I,O=v):_=_.next=I,Me.lanes|=J,xa|=J;B=B.next}while(B!==null&&B!==i);if(_===null?O=v:_.next=C,!fn(v,r.memoizedState)&&(Ct=!0,V&&(l=Gi,l!==null)))throw l;r.memoizedState=v,r.baseState=O,r.baseQueue=_,c.lastRenderedState=v}return m===null&&(c.lanes=0),[r.memoizedState,c.dispatch]}function nh(r){var i=yt(),l=i.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=r;var c=l.dispatch,m=l.pending,v=i.memoizedState;if(m!==null){l.pending=null;var O=m=m.next;do v=r(v,O.action),O=O.next;while(O!==m);fn(v,i.memoizedState)||(Ct=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),l.lastRenderedState=v}return[v,c]}function ob(r,i,l){var c=Me,m=yt(),v=qe;if(v){if(l===void 0)throw Error(a(407));l=l()}else l=i();var O=!fn((Ze||m).memoizedState,l);O&&(m.memoizedState=l,Ct=!0),m=m.queue;var C=cb.bind(null,c,m,r);if(ml(2048,8,C,[r]),m.getSnapshot!==i||O||vt!==null&&vt.memoizedState.tag&1){if(c.flags|=2048,Zi(9,ac(),ub.bind(null,c,m,l,i),null),et===null)throw Error(a(349));v||(ha&124)!==0||lb(c,i,l)}return l}function lb(r,i,l){r.flags|=16384,r={getSnapshot:i,value:l},i=Me.updateQueue,i===null?(i=Jd(),Me.updateQueue=i,i.stores=[r]):(l=i.stores,l===null?i.stores=[r]:l.push(r))}function ub(r,i,l,c){i.value=l,i.getSnapshot=c,sb(i)&&fb(r)}function cb(r,i,l){return l(function(){sb(i)&&fb(r)})}function sb(r){var i=r.getSnapshot;r=r.value;try{var l=i();return!fn(r,l)}catch{return!0}}function fb(r){var i=Bi(r,2);i!==null&&vn(i,r,2)}function rh(r){var i=rn();if(typeof r=="function"){var l=r;if(r=l(),ei){Ye(!0);try{l()}finally{Ye(!1)}}}return i.memoizedState=i.baseState=r,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Cr,lastRenderedState:r},i}function db(r,i,l,c){return r.baseState=l,th(r,Ze,typeof c=="function"?c:Cr)}function h6(r,i,l,c,m){if(oc(r))throw Error(a(485));if(r=i.action,r!==null){var v={payload:m,action:r,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(O){v.listeners.push(O)}};L.T!==null?l(!0):v.isTransition=!1,c(v),l=i.pending,l===null?(v.next=i.pending=v,hb(i,v)):(v.next=l.next,i.pending=l.next=v)}}function hb(r,i){var l=i.action,c=i.payload,m=r.state;if(i.isTransition){var v=L.T,O={};L.T=O;try{var C=l(m,c),_=L.S;_!==null&&_(O,C),pb(r,i,C)}catch(B){ah(r,i,B)}finally{L.T=v}}else try{v=l(m,c),pb(r,i,v)}catch(B){ah(r,i,B)}}function pb(r,i,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(c){mb(r,i,c)},function(c){return ah(r,i,c)}):mb(r,i,l)}function mb(r,i,l){i.status="fulfilled",i.value=l,gb(i),r.state=l,i=r.pending,i!==null&&(l=i.next,l===i?r.pending=null:(l=l.next,i.next=l,hb(r,l)))}function ah(r,i,l){var c=r.pending;if(r.pending=null,c!==null){c=c.next;do i.status="rejected",i.reason=l,gb(i),i=i.next;while(i!==c)}r.action=null}function gb(r){r=r.listeners;for(var i=0;i<r.length;i++)(0,r[i])()}function vb(r,i){return i}function yb(r,i){if(qe){var l=et.formState;if(l!==null){e:{var c=Me;if(qe){if(ft){t:{for(var m=ft,v=or;m.nodeType!==8;){if(!v){m=null;break t}if(m=Qn(m.nextSibling),m===null){m=null;break t}}v=m.data,m=v==="F!"||v==="F"?m:null}if(m){ft=Qn(m.nextSibling),c=m.data==="F!";break e}}Qa(c)}c=!1}c&&(i=l[0])}}return l=rn(),l.memoizedState=l.baseState=i,c={pending:null,lanes:0,dispatch:null,lastRenderedReducer:vb,lastRenderedState:i},l.queue=c,l=Lb.bind(null,Me,c),c.dispatch=l,c=rh(!1),v=ch.bind(null,Me,!1,c.queue),c=rn(),m={state:i,dispatch:null,action:r,pending:null},c.queue=m,l=h6.bind(null,Me,m,v,l),m.dispatch=l,c.memoizedState=r,[i,l,!1]}function bb(r){var i=yt();return xb(i,Ze,r)}function xb(r,i,l){if(i=th(r,i,vb)[0],r=rc(Cr)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var c=pl(i)}catch(O){throw O===ul?Fu:O}else c=i;i=yt();var m=i.queue,v=m.dispatch;return l!==i.memoizedState&&(Me.flags|=2048,Zi(9,ac(),p6.bind(null,m,l),null)),[c,v,r]}function p6(r,i){r.action=i}function wb(r){var i=yt(),l=Ze;if(l!==null)return xb(i,l,r);yt(),i=i.memoizedState,l=yt();var c=l.queue.dispatch;return l.memoizedState=r,[i,c,!1]}function Zi(r,i,l,c){return r={tag:r,create:l,deps:c,inst:i,next:null},i=Me.updateQueue,i===null&&(i=Jd(),Me.updateQueue=i),l=i.lastEffect,l===null?i.lastEffect=r.next=r:(c=l.next,l.next=r,r.next=c,i.lastEffect=r),r}function ac(){return{destroy:void 0,resource:void 0}}function Sb(){return yt().memoizedState}function ic(r,i,l,c){var m=rn();c=c===void 0?null:c,Me.flags|=r,m.memoizedState=Zi(1|i,ac(),l,c)}function ml(r,i,l,c){var m=yt();c=c===void 0?null:c;var v=m.memoizedState.inst;Ze!==null&&c!==null&&Vd(c,Ze.memoizedState.deps)?m.memoizedState=Zi(i,v,l,c):(Me.flags|=r,m.memoizedState=Zi(1|i,v,l,c))}function Eb(r,i){ic(8390656,8,r,i)}function Ab(r,i){ml(2048,8,r,i)}function Ob(r,i){return ml(4,2,r,i)}function Tb(r,i){return ml(4,4,r,i)}function jb(r,i){if(typeof i=="function"){r=r();var l=i(r);return function(){typeof l=="function"?l():i(null)}}if(i!=null)return r=r(),i.current=r,function(){i.current=null}}function Cb(r,i,l){l=l!=null?l.concat([r]):null,ml(4,4,jb.bind(null,i,r),l)}function ih(){}function Mb(r,i){var l=yt();i=i===void 0?null:i;var c=l.memoizedState;return i!==null&&Vd(i,c[1])?c[0]:(l.memoizedState=[r,i],r)}function kb(r,i){var l=yt();i=i===void 0?null:i;var c=l.memoizedState;if(i!==null&&Vd(i,c[1]))return c[0];if(c=r(),ei){Ye(!0);try{r()}finally{Ye(!1)}}return l.memoizedState=[c,i],c}function oh(r,i,l){return l===void 0||(ha&1073741824)!==0?r.memoizedState=i:(r.memoizedState=l,r=zx(),Me.lanes|=r,xa|=r,l)}function _b(r,i,l,c){return fn(l,i)?l:Ki.current!==null?(r=oh(r,l,c),fn(r,i)||(Ct=!0),r):(ha&42)===0?(Ct=!0,r.memoizedState=l):(r=zx(),Me.lanes|=r,xa|=r,i)}function Db(r,i,l,c,m){var v=K.p;K.p=v!==0&&8>v?v:8;var O=L.T,C={};L.T=C,ch(r,!1,i,l);try{var _=m(),B=L.S;if(B!==null&&B(C,_),_!==null&&typeof _=="object"&&typeof _.then=="function"){var V=s6(_,c);gl(r,i,V,gn(r))}else gl(r,i,c,gn(r))}catch(J){gl(r,i,{then:function(){},status:"rejected",reason:J},gn())}finally{K.p=v,L.T=O}}function m6(){}function lh(r,i,l,c){if(r.tag!==5)throw Error(a(476));var m=zb(r).queue;Db(r,m,i,oe,l===null?m6:function(){return Pb(r),l(c)})}function zb(r){var i=r.memoizedState;if(i!==null)return i;i={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Cr,lastRenderedState:oe},next:null};var l={};return i.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Cr,lastRenderedState:l},next:null},r.memoizedState=i,r=r.alternate,r!==null&&(r.memoizedState=i),i}function Pb(r){var i=zb(r).next.queue;gl(r,i,{},gn())}function uh(){return Yt(Pl)}function Nb(){return yt().memoizedState}function Rb(){return yt().memoizedState}function g6(r){for(var i=r.return;i!==null;){switch(i.tag){case 24:case 3:var l=gn();r=fa(l);var c=da(i,r,l);c!==null&&(vn(c,i,l),sl(c,i,l)),i={cache:$d()},r.payload=i;return}i=i.return}}function v6(r,i,l){var c=gn();l={lane:c,revertLane:0,action:l,hasEagerState:!1,eagerState:null,next:null},oc(r)?$b(i,l):(l=Cd(r,i,l,c),l!==null&&(vn(l,r,c),Ub(l,i,c)))}function Lb(r,i,l){var c=gn();gl(r,i,l,c)}function gl(r,i,l,c){var m={lane:c,revertLane:0,action:l,hasEagerState:!1,eagerState:null,next:null};if(oc(r))$b(i,m);else{var v=r.alternate;if(r.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var O=i.lastRenderedState,C=v(O,l);if(m.hasEagerState=!0,m.eagerState=C,fn(C,O))return Hu(r,i,m,0),et===null&&qu(),!1}catch{}finally{}if(l=Cd(r,i,m,c),l!==null)return vn(l,r,c),Ub(l,i,c),!0}return!1}function ch(r,i,l,c){if(c={lane:2,revertLane:Ih(),action:c,hasEagerState:!1,eagerState:null,next:null},oc(r)){if(i)throw Error(a(479))}else i=Cd(r,l,c,2),i!==null&&vn(i,r,2)}function oc(r){var i=r.alternate;return r===Me||i!==null&&i===Me}function $b(r,i){Xi=ec=!0;var l=r.pending;l===null?i.next=i:(i.next=l.next,l.next=i),r.pending=i}function Ub(r,i,l){if((l&4194048)!==0){var c=i.lanes;c&=r.pendingLanes,l|=c,i.lanes=l,X0(r,l)}}var lc={readContext:Yt,use:nc,useCallback:pt,useContext:pt,useEffect:pt,useImperativeHandle:pt,useLayoutEffect:pt,useInsertionEffect:pt,useMemo:pt,useReducer:pt,useRef:pt,useState:pt,useDebugValue:pt,useDeferredValue:pt,useTransition:pt,useSyncExternalStore:pt,useId:pt,useHostTransitionStatus:pt,useFormState:pt,useActionState:pt,useOptimistic:pt,useMemoCache:pt,useCacheRefresh:pt},Bb={readContext:Yt,use:nc,useCallback:function(r,i){return rn().memoizedState=[r,i===void 0?null:i],r},useContext:Yt,useEffect:Eb,useImperativeHandle:function(r,i,l){l=l!=null?l.concat([r]):null,ic(4194308,4,jb.bind(null,i,r),l)},useLayoutEffect:function(r,i){return ic(4194308,4,r,i)},useInsertionEffect:function(r,i){ic(4,2,r,i)},useMemo:function(r,i){var l=rn();i=i===void 0?null:i;var c=r();if(ei){Ye(!0);try{r()}finally{Ye(!1)}}return l.memoizedState=[c,i],c},useReducer:function(r,i,l){var c=rn();if(l!==void 0){var m=l(i);if(ei){Ye(!0);try{l(i)}finally{Ye(!1)}}}else m=i;return c.memoizedState=c.baseState=m,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:r,lastRenderedState:m},c.queue=r,r=r.dispatch=v6.bind(null,Me,r),[c.memoizedState,r]},useRef:function(r){var i=rn();return r={current:r},i.memoizedState=r},useState:function(r){r=rh(r);var i=r.queue,l=Lb.bind(null,Me,i);return i.dispatch=l,[r.memoizedState,l]},useDebugValue:ih,useDeferredValue:function(r,i){var l=rn();return oh(l,r,i)},useTransition:function(){var r=rh(!1);return r=Db.bind(null,Me,r.queue,!0,!1),rn().memoizedState=r,[!1,r]},useSyncExternalStore:function(r,i,l){var c=Me,m=rn();if(qe){if(l===void 0)throw Error(a(407));l=l()}else{if(l=i(),et===null)throw Error(a(349));(Le&124)!==0||lb(c,i,l)}m.memoizedState=l;var v={value:l,getSnapshot:i};return m.queue=v,Eb(cb.bind(null,c,v,r),[r]),c.flags|=2048,Zi(9,ac(),ub.bind(null,c,v,l,i),null),l},useId:function(){var r=rn(),i=et.identifierPrefix;if(qe){var l=Or,c=Ar;l=(c&~(1<<32-st(c)-1)).toString(32)+l,i="«"+i+"R"+l,l=tc++,0<l&&(i+="H"+l.toString(32)),i+="»"}else l=f6++,i="«"+i+"r"+l.toString(32)+"»";return r.memoizedState=i},useHostTransitionStatus:uh,useFormState:yb,useActionState:yb,useOptimistic:function(r){var i=rn();i.memoizedState=i.baseState=r;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=l,i=ch.bind(null,Me,!0,l),l.dispatch=i,[r,i]},useMemoCache:eh,useCacheRefresh:function(){return rn().memoizedState=g6.bind(null,Me)}},Ib={readContext:Yt,use:nc,useCallback:Mb,useContext:Yt,useEffect:Ab,useImperativeHandle:Cb,useInsertionEffect:Ob,useLayoutEffect:Tb,useMemo:kb,useReducer:rc,useRef:Sb,useState:function(){return rc(Cr)},useDebugValue:ih,useDeferredValue:function(r,i){var l=yt();return _b(l,Ze.memoizedState,r,i)},useTransition:function(){var r=rc(Cr)[0],i=yt().memoizedState;return[typeof r=="boolean"?r:pl(r),i]},useSyncExternalStore:ob,useId:Nb,useHostTransitionStatus:uh,useFormState:bb,useActionState:bb,useOptimistic:function(r,i){var l=yt();return db(l,Ze,r,i)},useMemoCache:eh,useCacheRefresh:Rb},y6={readContext:Yt,use:nc,useCallback:Mb,useContext:Yt,useEffect:Ab,useImperativeHandle:Cb,useInsertionEffect:Ob,useLayoutEffect:Tb,useMemo:kb,useReducer:nh,useRef:Sb,useState:function(){return nh(Cr)},useDebugValue:ih,useDeferredValue:function(r,i){var l=yt();return Ze===null?oh(l,r,i):_b(l,Ze.memoizedState,r,i)},useTransition:function(){var r=nh(Cr)[0],i=yt().memoizedState;return[typeof r=="boolean"?r:pl(r),i]},useSyncExternalStore:ob,useId:Nb,useHostTransitionStatus:uh,useFormState:wb,useActionState:wb,useOptimistic:function(r,i){var l=yt();return Ze!==null?db(l,Ze,r,i):(l.baseState=r,[r,l.queue.dispatch])},useMemoCache:eh,useCacheRefresh:Rb},Qi=null,vl=0;function uc(r){var i=vl;return vl+=1,Qi===null&&(Qi=[]),Wy(Qi,r,i)}function yl(r,i){i=i.props.ref,r.ref=i!==void 0?i:null}function cc(r,i){throw i.$$typeof===g?Error(a(525)):(r=Object.prototype.toString.call(i),Error(a(31,r==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":r)))}function qb(r){var i=r._init;return i(r._payload)}function Hb(r){function i(R,P){if(r){var U=R.deletions;U===null?(R.deletions=[P],R.flags|=16):U.push(P)}}function l(R,P){if(!r)return null;for(;P!==null;)i(R,P),P=P.sibling;return null}function c(R){for(var P=new Map;R!==null;)R.key!==null?P.set(R.key,R):P.set(R.index,R),R=R.sibling;return P}function m(R,P){return R=Er(R,P),R.index=0,R.sibling=null,R}function v(R,P,U){return R.index=U,r?(U=R.alternate,U!==null?(U=U.index,U<P?(R.flags|=67108866,P):U):(R.flags|=67108866,P)):(R.flags|=1048576,P)}function O(R){return r&&R.alternate===null&&(R.flags|=67108866),R}function C(R,P,U,Q){return P===null||P.tag!==6?(P=kd(U,R.mode,Q),P.return=R,P):(P=m(P,U),P.return=R,P)}function _(R,P,U,Q){var fe=U.type;return fe===S?V(R,P,U.props.children,Q,U.key):P!==null&&(P.elementType===fe||typeof fe=="object"&&fe!==null&&fe.$$typeof===Z&&qb(fe)===P.type)?(P=m(P,U.props),yl(P,U),P.return=R,P):(P=Gu(U.type,U.key,U.props,null,R.mode,Q),yl(P,U),P.return=R,P)}function B(R,P,U,Q){return P===null||P.tag!==4||P.stateNode.containerInfo!==U.containerInfo||P.stateNode.implementation!==U.implementation?(P=_d(U,R.mode,Q),P.return=R,P):(P=m(P,U.children||[]),P.return=R,P)}function V(R,P,U,Q,fe){return P===null||P.tag!==7?(P=Ka(U,R.mode,Q,fe),P.return=R,P):(P=m(P,U),P.return=R,P)}function J(R,P,U){if(typeof P=="string"&&P!==""||typeof P=="number"||typeof P=="bigint")return P=kd(""+P,R.mode,U),P.return=R,P;if(typeof P=="object"&&P!==null){switch(P.$$typeof){case y:return U=Gu(P.type,P.key,P.props,null,R.mode,U),yl(U,P),U.return=R,U;case b:return P=_d(P,R.mode,U),P.return=R,P;case Z:var Q=P._init;return P=Q(P._payload),J(R,P,U)}if(ve(P)||ae(P))return P=Ka(P,R.mode,U,null),P.return=R,P;if(typeof P.then=="function")return J(R,uc(P),U);if(P.$$typeof===k)return J(R,Zu(R,P),U);cc(R,P)}return null}function I(R,P,U,Q){var fe=P!==null?P.key:null;if(typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint")return fe!==null?null:C(R,P,""+U,Q);if(typeof U=="object"&&U!==null){switch(U.$$typeof){case y:return U.key===fe?_(R,P,U,Q):null;case b:return U.key===fe?B(R,P,U,Q):null;case Z:return fe=U._init,U=fe(U._payload),I(R,P,U,Q)}if(ve(U)||ae(U))return fe!==null?null:V(R,P,U,Q,null);if(typeof U.then=="function")return I(R,P,uc(U),Q);if(U.$$typeof===k)return I(R,P,Zu(R,U),Q);cc(R,U)}return null}function q(R,P,U,Q,fe){if(typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint")return R=R.get(U)||null,C(P,R,""+Q,fe);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case y:return R=R.get(Q.key===null?U:Q.key)||null,_(P,R,Q,fe);case b:return R=R.get(Q.key===null?U:Q.key)||null,B(P,R,Q,fe);case Z:var ke=Q._init;return Q=ke(Q._payload),q(R,P,U,Q,fe)}if(ve(Q)||ae(Q))return R=R.get(U)||null,V(P,R,Q,fe,null);if(typeof Q.then=="function")return q(R,P,U,uc(Q),fe);if(Q.$$typeof===k)return q(R,P,U,Zu(P,Q),fe);cc(P,Q)}return null}function Ee(R,P,U,Q){for(var fe=null,ke=null,pe=P,be=P=0,kt=null;pe!==null&&be<U.length;be++){pe.index>be?(kt=pe,pe=null):kt=pe.sibling;var Ue=I(R,pe,U[be],Q);if(Ue===null){pe===null&&(pe=kt);break}r&&pe&&Ue.alternate===null&&i(R,pe),P=v(Ue,P,be),ke===null?fe=Ue:ke.sibling=Ue,ke=Ue,pe=kt}if(be===U.length)return l(R,pe),qe&&Va(R,be),fe;if(pe===null){for(;be<U.length;be++)pe=J(R,U[be],Q),pe!==null&&(P=v(pe,P,be),ke===null?fe=pe:ke.sibling=pe,ke=pe);return qe&&Va(R,be),fe}for(pe=c(pe);be<U.length;be++)kt=q(pe,R,be,U[be],Q),kt!==null&&(r&&kt.alternate!==null&&pe.delete(kt.key===null?be:kt.key),P=v(kt,P,be),ke===null?fe=kt:ke.sibling=kt,ke=kt);return r&&pe.forEach(function(Ma){return i(R,Ma)}),qe&&Va(R,be),fe}function ye(R,P,U,Q){if(U==null)throw Error(a(151));for(var fe=null,ke=null,pe=P,be=P=0,kt=null,Ue=U.next();pe!==null&&!Ue.done;be++,Ue=U.next()){pe.index>be?(kt=pe,pe=null):kt=pe.sibling;var Ma=I(R,pe,Ue.value,Q);if(Ma===null){pe===null&&(pe=kt);break}r&&pe&&Ma.alternate===null&&i(R,pe),P=v(Ma,P,be),ke===null?fe=Ma:ke.sibling=Ma,ke=Ma,pe=kt}if(Ue.done)return l(R,pe),qe&&Va(R,be),fe;if(pe===null){for(;!Ue.done;be++,Ue=U.next())Ue=J(R,Ue.value,Q),Ue!==null&&(P=v(Ue,P,be),ke===null?fe=Ue:ke.sibling=Ue,ke=Ue);return qe&&Va(R,be),fe}for(pe=c(pe);!Ue.done;be++,Ue=U.next())Ue=q(pe,R,be,Ue.value,Q),Ue!==null&&(r&&Ue.alternate!==null&&pe.delete(Ue.key===null?be:Ue.key),P=v(Ue,P,be),ke===null?fe=Ue:ke.sibling=Ue,ke=Ue);return r&&pe.forEach(function(bk){return i(R,bk)}),qe&&Va(R,be),fe}function Fe(R,P,U,Q){if(typeof U=="object"&&U!==null&&U.type===S&&U.key===null&&(U=U.props.children),typeof U=="object"&&U!==null){switch(U.$$typeof){case y:e:{for(var fe=U.key;P!==null;){if(P.key===fe){if(fe=U.type,fe===S){if(P.tag===7){l(R,P.sibling),Q=m(P,U.props.children),Q.return=R,R=Q;break e}}else if(P.elementType===fe||typeof fe=="object"&&fe!==null&&fe.$$typeof===Z&&qb(fe)===P.type){l(R,P.sibling),Q=m(P,U.props),yl(Q,U),Q.return=R,R=Q;break e}l(R,P);break}else i(R,P);P=P.sibling}U.type===S?(Q=Ka(U.props.children,R.mode,Q,U.key),Q.return=R,R=Q):(Q=Gu(U.type,U.key,U.props,null,R.mode,Q),yl(Q,U),Q.return=R,R=Q)}return O(R);case b:e:{for(fe=U.key;P!==null;){if(P.key===fe)if(P.tag===4&&P.stateNode.containerInfo===U.containerInfo&&P.stateNode.implementation===U.implementation){l(R,P.sibling),Q=m(P,U.children||[]),Q.return=R,R=Q;break e}else{l(R,P);break}else i(R,P);P=P.sibling}Q=_d(U,R.mode,Q),Q.return=R,R=Q}return O(R);case Z:return fe=U._init,U=fe(U._payload),Fe(R,P,U,Q)}if(ve(U))return Ee(R,P,U,Q);if(ae(U)){if(fe=ae(U),typeof fe!="function")throw Error(a(150));return U=fe.call(U),ye(R,P,U,Q)}if(typeof U.then=="function")return Fe(R,P,uc(U),Q);if(U.$$typeof===k)return Fe(R,P,Zu(R,U),Q);cc(R,U)}return typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint"?(U=""+U,P!==null&&P.tag===6?(l(R,P.sibling),Q=m(P,U),Q.return=R,R=Q):(l(R,P),Q=kd(U,R.mode,Q),Q.return=R,R=Q),O(R)):l(R,P)}return function(R,P,U,Q){try{vl=0;var fe=Fe(R,P,U,Q);return Qi=null,fe}catch(pe){if(pe===ul||pe===Fu)throw pe;var ke=dn(29,pe,null,R.mode);return ke.lanes=Q,ke.return=R,ke}finally{}}}var Fi=Hb(!0),Yb=Hb(!1),Pn=Ne(null),lr=null;function pa(r){var i=r.alternate;Te(wt,wt.current&1),Te(Pn,r),lr===null&&(i===null||Ki.current!==null||i.memoizedState!==null)&&(lr=r)}function Gb(r){if(r.tag===22){if(Te(wt,wt.current),Te(Pn,r),lr===null){var i=r.alternate;i!==null&&i.memoizedState!==null&&(lr=r)}}else ma()}function ma(){Te(wt,wt.current),Te(Pn,Pn.current)}function Mr(r){Ce(Pn),lr===r&&(lr=null),Ce(wt)}var wt=Ne(0);function sc(r){for(var i=r;i!==null;){if(i.tag===13){var l=i.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||Jh(l)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break;for(;i.sibling===null;){if(i.return===null||i.return===r)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function sh(r,i,l,c){i=r.memoizedState,l=l(c,i),l=l==null?i:p({},i,l),r.memoizedState=l,r.lanes===0&&(r.updateQueue.baseState=l)}var fh={enqueueSetState:function(r,i,l){r=r._reactInternals;var c=gn(),m=fa(c);m.payload=i,l!=null&&(m.callback=l),i=da(r,m,c),i!==null&&(vn(i,r,c),sl(i,r,c))},enqueueReplaceState:function(r,i,l){r=r._reactInternals;var c=gn(),m=fa(c);m.tag=1,m.payload=i,l!=null&&(m.callback=l),i=da(r,m,c),i!==null&&(vn(i,r,c),sl(i,r,c))},enqueueForceUpdate:function(r,i){r=r._reactInternals;var l=gn(),c=fa(l);c.tag=2,i!=null&&(c.callback=i),i=da(r,c,l),i!==null&&(vn(i,r,l),sl(i,r,l))}};function Kb(r,i,l,c,m,v,O){return r=r.stateNode,typeof r.shouldComponentUpdate=="function"?r.shouldComponentUpdate(c,v,O):i.prototype&&i.prototype.isPureReactComponent?!el(l,c)||!el(m,v):!0}function Xb(r,i,l,c){r=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(l,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(l,c),i.state!==r&&fh.enqueueReplaceState(i,i.state,null)}function ti(r,i){var l=i;if("ref"in i){l={};for(var c in i)c!=="ref"&&(l[c]=i[c])}if(r=r.defaultProps){l===i&&(l=p({},l));for(var m in r)l[m]===void 0&&(l[m]=r[m])}return l}var fc=typeof reportError=="function"?reportError:function(r){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof r=="object"&&r!==null&&typeof r.message=="string"?String(r.message):String(r),error:r});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",r);return}};function Vb(r){fc(r)}function Zb(r){}function Qb(r){fc(r)}function dc(r,i){try{var l=r.onUncaughtError;l(i.value,{componentStack:i.stack})}catch(c){setTimeout(function(){throw c})}}function Fb(r,i,l){try{var c=r.onCaughtError;c(l.value,{componentStack:l.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(m){setTimeout(function(){throw m})}}function dh(r,i,l){return l=fa(l),l.tag=3,l.payload={element:null},l.callback=function(){dc(r,i)},l}function Wb(r){return r=fa(r),r.tag=3,r}function Jb(r,i,l,c){var m=l.type.getDerivedStateFromError;if(typeof m=="function"){var v=c.value;r.payload=function(){return m(v)},r.callback=function(){Fb(i,l,c)}}var O=l.stateNode;O!==null&&typeof O.componentDidCatch=="function"&&(r.callback=function(){Fb(i,l,c),typeof m!="function"&&(wa===null?wa=new Set([this]):wa.add(this));var C=c.stack;this.componentDidCatch(c.value,{componentStack:C!==null?C:""})})}function b6(r,i,l,c,m){if(l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){if(i=l.alternate,i!==null&&il(i,l,m,!0),l=Pn.current,l!==null){switch(l.tag){case 13:return lr===null?Rh():l.alternate===null&&dt===0&&(dt=3),l.flags&=-257,l.flags|=65536,l.lanes=m,c===Id?l.flags|=16384:(i=l.updateQueue,i===null?l.updateQueue=new Set([c]):i.add(c),$h(r,c,m)),!1;case 22:return l.flags|=65536,c===Id?l.flags|=16384:(i=l.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([c])},l.updateQueue=i):(l=i.retryQueue,l===null?i.retryQueue=new Set([c]):l.add(c)),$h(r,c,m)),!1}throw Error(a(435,l.tag))}return $h(r,c,m),Rh(),!1}if(qe)return i=Pn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=m,c!==Pd&&(r=Error(a(422),{cause:c}),al(kn(r,l)))):(c!==Pd&&(i=Error(a(423),{cause:c}),al(kn(i,l))),r=r.current.alternate,r.flags|=65536,m&=-m,r.lanes|=m,c=kn(c,l),m=dh(r.stateNode,c,m),Yd(r,m),dt!==4&&(dt=2)),!1;var v=Error(a(520),{cause:c});if(v=kn(v,l),Ol===null?Ol=[v]:Ol.push(v),dt!==4&&(dt=2),i===null)return!0;c=kn(c,l),l=i;do{switch(l.tag){case 3:return l.flags|=65536,r=m&-m,l.lanes|=r,r=dh(l.stateNode,c,r),Yd(l,r),!1;case 1:if(i=l.type,v=l.stateNode,(l.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(wa===null||!wa.has(v))))return l.flags|=65536,m&=-m,l.lanes|=m,m=Wb(m),Jb(m,r,l,c),Yd(l,m),!1}l=l.return}while(l!==null);return!1}var ex=Error(a(461)),Ct=!1;function Nt(r,i,l,c){i.child=r===null?Yb(i,null,l,c):Fi(i,r.child,l,c)}function tx(r,i,l,c,m){l=l.render;var v=i.ref;if("ref"in c){var O={};for(var C in c)C!=="ref"&&(O[C]=c[C])}else O=c;return Wa(i),c=Zd(r,i,l,O,v,m),C=Qd(),r!==null&&!Ct?(Fd(r,i,m),kr(r,i,m)):(qe&&C&&Dd(i),i.flags|=1,Nt(r,i,c,m),i.child)}function nx(r,i,l,c,m){if(r===null){var v=l.type;return typeof v=="function"&&!Md(v)&&v.defaultProps===void 0&&l.compare===null?(i.tag=15,i.type=v,rx(r,i,v,c,m)):(r=Gu(l.type,null,c,i,i.mode,m),r.ref=i.ref,r.return=i,i.child=r)}if(v=r.child,!xh(r,m)){var O=v.memoizedProps;if(l=l.compare,l=l!==null?l:el,l(O,c)&&r.ref===i.ref)return kr(r,i,m)}return i.flags|=1,r=Er(v,c),r.ref=i.ref,r.return=i,i.child=r}function rx(r,i,l,c,m){if(r!==null){var v=r.memoizedProps;if(el(v,c)&&r.ref===i.ref)if(Ct=!1,i.pendingProps=c=v,xh(r,m))(r.flags&131072)!==0&&(Ct=!0);else return i.lanes=r.lanes,kr(r,i,m)}return hh(r,i,l,c,m)}function ax(r,i,l){var c=i.pendingProps,m=c.children,v=r!==null?r.memoizedState:null;if(c.mode==="hidden"){if((i.flags&128)!==0){if(c=v!==null?v.baseLanes|l:l,r!==null){for(m=i.child=r.child,v=0;m!==null;)v=v|m.lanes|m.childLanes,m=m.sibling;i.childLanes=v&~c}else i.childLanes=0,i.child=null;return ix(r,i,c,l)}if((l&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},r!==null&&Qu(i,v!==null?v.cachePool:null),v!==null?rb(i,v):Kd(),Gb(i);else return i.lanes=i.childLanes=536870912,ix(r,i,v!==null?v.baseLanes|l:l,l)}else v!==null?(Qu(i,v.cachePool),rb(i,v),ma(),i.memoizedState=null):(r!==null&&Qu(i,null),Kd(),ma());return Nt(r,i,m,l),i.child}function ix(r,i,l,c){var m=Bd();return m=m===null?null:{parent:xt._currentValue,pool:m},i.memoizedState={baseLanes:l,cachePool:m},r!==null&&Qu(i,null),Kd(),Gb(i),r!==null&&il(r,i,c,!0),null}function hc(r,i){var l=i.ref;if(l===null)r!==null&&r.ref!==null&&(i.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(a(284));(r===null||r.ref!==l)&&(i.flags|=4194816)}}function hh(r,i,l,c,m){return Wa(i),l=Zd(r,i,l,c,void 0,m),c=Qd(),r!==null&&!Ct?(Fd(r,i,m),kr(r,i,m)):(qe&&c&&Dd(i),i.flags|=1,Nt(r,i,l,m),i.child)}function ox(r,i,l,c,m,v){return Wa(i),i.updateQueue=null,l=ib(i,c,l,m),ab(r),c=Qd(),r!==null&&!Ct?(Fd(r,i,v),kr(r,i,v)):(qe&&c&&Dd(i),i.flags|=1,Nt(r,i,l,v),i.child)}function lx(r,i,l,c,m){if(Wa(i),i.stateNode===null){var v=Ii,O=l.contextType;typeof O=="object"&&O!==null&&(v=Yt(O)),v=new l(c,v),i.memoizedState=v.state!==null&&v.state!==void 0?v.state:null,v.updater=fh,i.stateNode=v,v._reactInternals=i,v=i.stateNode,v.props=c,v.state=i.memoizedState,v.refs={},qd(i),O=l.contextType,v.context=typeof O=="object"&&O!==null?Yt(O):Ii,v.state=i.memoizedState,O=l.getDerivedStateFromProps,typeof O=="function"&&(sh(i,l,O,c),v.state=i.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof v.getSnapshotBeforeUpdate=="function"||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(O=v.state,typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount(),O!==v.state&&fh.enqueueReplaceState(v,v.state,null),dl(i,c,v,m),fl(),v.state=i.memoizedState),typeof v.componentDidMount=="function"&&(i.flags|=4194308),c=!0}else if(r===null){v=i.stateNode;var C=i.memoizedProps,_=ti(l,C);v.props=_;var B=v.context,V=l.contextType;O=Ii,typeof V=="object"&&V!==null&&(O=Yt(V));var J=l.getDerivedStateFromProps;V=typeof J=="function"||typeof v.getSnapshotBeforeUpdate=="function",C=i.pendingProps!==C,V||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(C||B!==O)&&Xb(i,v,c,O),sa=!1;var I=i.memoizedState;v.state=I,dl(i,c,v,m),fl(),B=i.memoizedState,C||I!==B||sa?(typeof J=="function"&&(sh(i,l,J,c),B=i.memoizedState),(_=sa||Kb(i,l,_,c,I,B,O))?(V||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount()),typeof v.componentDidMount=="function"&&(i.flags|=4194308)):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=B),v.props=c,v.state=B,v.context=O,c=_):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{v=i.stateNode,Hd(r,i),O=i.memoizedProps,V=ti(l,O),v.props=V,J=i.pendingProps,I=v.context,B=l.contextType,_=Ii,typeof B=="object"&&B!==null&&(_=Yt(B)),C=l.getDerivedStateFromProps,(B=typeof C=="function"||typeof v.getSnapshotBeforeUpdate=="function")||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(O!==J||I!==_)&&Xb(i,v,c,_),sa=!1,I=i.memoizedState,v.state=I,dl(i,c,v,m),fl();var q=i.memoizedState;O!==J||I!==q||sa||r!==null&&r.dependencies!==null&&Vu(r.dependencies)?(typeof C=="function"&&(sh(i,l,C,c),q=i.memoizedState),(V=sa||Kb(i,l,V,c,I,q,_)||r!==null&&r.dependencies!==null&&Vu(r.dependencies))?(B||typeof v.UNSAFE_componentWillUpdate!="function"&&typeof v.componentWillUpdate!="function"||(typeof v.componentWillUpdate=="function"&&v.componentWillUpdate(c,q,_),typeof v.UNSAFE_componentWillUpdate=="function"&&v.UNSAFE_componentWillUpdate(c,q,_)),typeof v.componentDidUpdate=="function"&&(i.flags|=4),typeof v.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof v.componentDidUpdate!="function"||O===r.memoizedProps&&I===r.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||O===r.memoizedProps&&I===r.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=q),v.props=c,v.state=q,v.context=_,c=V):(typeof v.componentDidUpdate!="function"||O===r.memoizedProps&&I===r.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||O===r.memoizedProps&&I===r.memoizedState||(i.flags|=1024),c=!1)}return v=c,hc(r,i),c=(i.flags&128)!==0,v||c?(v=i.stateNode,l=c&&typeof l.getDerivedStateFromError!="function"?null:v.render(),i.flags|=1,r!==null&&c?(i.child=Fi(i,r.child,null,m),i.child=Fi(i,null,l,m)):Nt(r,i,l,m),i.memoizedState=v.state,r=i.child):r=kr(r,i,m),r}function ux(r,i,l,c){return rl(),i.flags|=256,Nt(r,i,l,c),i.child}var ph={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function mh(r){return{baseLanes:r,cachePool:Zy()}}function gh(r,i,l){return r=r!==null?r.childLanes&~l:0,i&&(r|=Nn),r}function cx(r,i,l){var c=i.pendingProps,m=!1,v=(i.flags&128)!==0,O;if((O=v)||(O=r!==null&&r.memoizedState===null?!1:(wt.current&2)!==0),O&&(m=!0,i.flags&=-129),O=(i.flags&32)!==0,i.flags&=-33,r===null){if(qe){if(m?pa(i):ma(),qe){var C=ft,_;if(_=C){e:{for(_=C,C=or;_.nodeType!==8;){if(!C){C=null;break e}if(_=Qn(_.nextSibling),_===null){C=null;break e}}C=_}C!==null?(i.memoizedState={dehydrated:C,treeContext:Xa!==null?{id:Ar,overflow:Or}:null,retryLane:536870912,hydrationErrors:null},_=dn(18,null,null,0),_.stateNode=C,_.return=i,i.child=_,Qt=i,ft=null,_=!0):_=!1}_||Qa(i)}if(C=i.memoizedState,C!==null&&(C=C.dehydrated,C!==null))return Jh(C)?i.lanes=32:i.lanes=536870912,null;Mr(i)}return C=c.children,c=c.fallback,m?(ma(),m=i.mode,C=pc({mode:"hidden",children:C},m),c=Ka(c,m,l,null),C.return=i,c.return=i,C.sibling=c,i.child=C,m=i.child,m.memoizedState=mh(l),m.childLanes=gh(r,O,l),i.memoizedState=ph,c):(pa(i),vh(i,C))}if(_=r.memoizedState,_!==null&&(C=_.dehydrated,C!==null)){if(v)i.flags&256?(pa(i),i.flags&=-257,i=yh(r,i,l)):i.memoizedState!==null?(ma(),i.child=r.child,i.flags|=128,i=null):(ma(),m=c.fallback,C=i.mode,c=pc({mode:"visible",children:c.children},C),m=Ka(m,C,l,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,Fi(i,r.child,null,l),c=i.child,c.memoizedState=mh(l),c.childLanes=gh(r,O,l),i.memoizedState=ph,i=m);else if(pa(i),Jh(C)){if(O=C.nextSibling&&C.nextSibling.dataset,O)var B=O.dgst;O=B,c=Error(a(419)),c.stack="",c.digest=O,al({value:c,source:null,stack:null}),i=yh(r,i,l)}else if(Ct||il(r,i,l,!1),O=(l&r.childLanes)!==0,Ct||O){if(O=et,O!==null&&(c=l&-l,c=(c&42)!==0?1:ed(c),c=(c&(O.suspendedLanes|l))!==0?0:c,c!==0&&c!==_.retryLane))throw _.retryLane=c,Bi(r,c),vn(O,r,c),ex;C.data==="$?"||Rh(),i=yh(r,i,l)}else C.data==="$?"?(i.flags|=192,i.child=r.child,i=null):(r=_.treeContext,ft=Qn(C.nextSibling),Qt=i,qe=!0,Za=null,or=!1,r!==null&&(Dn[zn++]=Ar,Dn[zn++]=Or,Dn[zn++]=Xa,Ar=r.id,Or=r.overflow,Xa=i),i=vh(i,c.children),i.flags|=4096);return i}return m?(ma(),m=c.fallback,C=i.mode,_=r.child,B=_.sibling,c=Er(_,{mode:"hidden",children:c.children}),c.subtreeFlags=_.subtreeFlags&65011712,B!==null?m=Er(B,m):(m=Ka(m,C,l,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,C=r.child.memoizedState,C===null?C=mh(l):(_=C.cachePool,_!==null?(B=xt._currentValue,_=_.parent!==B?{parent:B,pool:B}:_):_=Zy(),C={baseLanes:C.baseLanes|l,cachePool:_}),m.memoizedState=C,m.childLanes=gh(r,O,l),i.memoizedState=ph,c):(pa(i),l=r.child,r=l.sibling,l=Er(l,{mode:"visible",children:c.children}),l.return=i,l.sibling=null,r!==null&&(O=i.deletions,O===null?(i.deletions=[r],i.flags|=16):O.push(r)),i.child=l,i.memoizedState=null,l)}function vh(r,i){return i=pc({mode:"visible",children:i},r.mode),i.return=r,r.child=i}function pc(r,i){return r=dn(22,r,null,i),r.lanes=0,r.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},r}function yh(r,i,l){return Fi(i,r.child,null,l),r=vh(i,i.pendingProps.children),r.flags|=2,i.memoizedState=null,r}function sx(r,i,l){r.lanes|=i;var c=r.alternate;c!==null&&(c.lanes|=i),Rd(r.return,i,l)}function bh(r,i,l,c,m){var v=r.memoizedState;v===null?r.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:l,tailMode:m}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=c,v.tail=l,v.tailMode=m)}function fx(r,i,l){var c=i.pendingProps,m=c.revealOrder,v=c.tail;if(Nt(r,i,c.children,l),c=wt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(r!==null&&(r.flags&128)!==0)e:for(r=i.child;r!==null;){if(r.tag===13)r.memoizedState!==null&&sx(r,l,i);else if(r.tag===19)sx(r,l,i);else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===i)break e;for(;r.sibling===null;){if(r.return===null||r.return===i)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}c&=1}switch(Te(wt,c),m){case"forwards":for(l=i.child,m=null;l!==null;)r=l.alternate,r!==null&&sc(r)===null&&(m=l),l=l.sibling;l=m,l===null?(m=i.child,i.child=null):(m=l.sibling,l.sibling=null),bh(i,!1,m,l,v);break;case"backwards":for(l=null,m=i.child,i.child=null;m!==null;){if(r=m.alternate,r!==null&&sc(r)===null){i.child=m;break}r=m.sibling,m.sibling=l,l=m,m=r}bh(i,!0,l,null,v);break;case"together":bh(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function kr(r,i,l){if(r!==null&&(i.dependencies=r.dependencies),xa|=i.lanes,(l&i.childLanes)===0)if(r!==null){if(il(r,i,l,!1),(l&i.childLanes)===0)return null}else return null;if(r!==null&&i.child!==r.child)throw Error(a(153));if(i.child!==null){for(r=i.child,l=Er(r,r.pendingProps),i.child=l,l.return=i;r.sibling!==null;)r=r.sibling,l=l.sibling=Er(r,r.pendingProps),l.return=i;l.sibling=null}return i.child}function xh(r,i){return(r.lanes&i)!==0?!0:(r=r.dependencies,!!(r!==null&&Vu(r)))}function x6(r,i,l){switch(i.tag){case 3:Zt(i,i.stateNode.containerInfo),ca(i,xt,r.memoizedState.cache),rl();break;case 27:case 5:Se(i);break;case 4:Zt(i,i.stateNode.containerInfo);break;case 10:ca(i,i.type,i.memoizedProps.value);break;case 13:var c=i.memoizedState;if(c!==null)return c.dehydrated!==null?(pa(i),i.flags|=128,null):(l&i.child.childLanes)!==0?cx(r,i,l):(pa(i),r=kr(r,i,l),r!==null?r.sibling:null);pa(i);break;case 19:var m=(r.flags&128)!==0;if(c=(l&i.childLanes)!==0,c||(il(r,i,l,!1),c=(l&i.childLanes)!==0),m){if(c)return fx(r,i,l);i.flags|=128}if(m=i.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Te(wt,wt.current),c)break;return null;case 22:case 23:return i.lanes=0,ax(r,i,l);case 24:ca(i,xt,r.memoizedState.cache)}return kr(r,i,l)}function dx(r,i,l){if(r!==null)if(r.memoizedProps!==i.pendingProps)Ct=!0;else{if(!xh(r,l)&&(i.flags&128)===0)return Ct=!1,x6(r,i,l);Ct=(r.flags&131072)!==0}else Ct=!1,qe&&(i.flags&1048576)!==0&&qy(i,Xu,i.index);switch(i.lanes=0,i.tag){case 16:e:{r=i.pendingProps;var c=i.elementType,m=c._init;if(c=m(c._payload),i.type=c,typeof c=="function")Md(c)?(r=ti(c,r),i.tag=1,i=lx(null,i,c,r,l)):(i.tag=0,i=hh(null,i,c,r,l));else{if(c!=null){if(m=c.$$typeof,m===N){i.tag=11,i=tx(null,i,c,r,l);break e}else if(m===Y){i.tag=14,i=nx(null,i,c,r,l);break e}}throw i=me(c)||c,Error(a(306,i,""))}}return i;case 0:return hh(r,i,i.type,i.pendingProps,l);case 1:return c=i.type,m=ti(c,i.pendingProps),lx(r,i,c,m,l);case 3:e:{if(Zt(i,i.stateNode.containerInfo),r===null)throw Error(a(387));c=i.pendingProps;var v=i.memoizedState;m=v.element,Hd(r,i),dl(i,c,null,l);var O=i.memoizedState;if(c=O.cache,ca(i,xt,c),c!==v.cache&&Ld(i,[xt],l,!0),fl(),c=O.element,v.isDehydrated)if(v={element:c,isDehydrated:!1,cache:O.cache},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){i=ux(r,i,c,l);break e}else if(c!==m){m=kn(Error(a(424)),i),al(m),i=ux(r,i,c,l);break e}else{switch(r=i.stateNode.containerInfo,r.nodeType){case 9:r=r.body;break;default:r=r.nodeName==="HTML"?r.ownerDocument.body:r}for(ft=Qn(r.firstChild),Qt=i,qe=!0,Za=null,or=!0,l=Yb(i,null,c,l),i.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling}else{if(rl(),c===m){i=kr(r,i,l);break e}Nt(r,i,c,l)}i=i.child}return i;case 26:return hc(r,i),r===null?(l=g1(i.type,null,i.pendingProps,null))?i.memoizedState=l:qe||(l=i.type,r=i.pendingProps,c=Cc(qt.current).createElement(l),c[Ht]=i,c[tn]=r,Lt(c,l,r),jt(c),i.stateNode=c):i.memoizedState=g1(i.type,r.memoizedProps,i.pendingProps,r.memoizedState),null;case 27:return Se(i),r===null&&qe&&(c=i.stateNode=h1(i.type,i.pendingProps,qt.current),Qt=i,or=!0,m=ft,Aa(i.type)?(ep=m,ft=Qn(c.firstChild)):ft=m),Nt(r,i,i.pendingProps.children,l),hc(r,i),r===null&&(i.flags|=4194304),i.child;case 5:return r===null&&qe&&((m=c=ft)&&(c=V6(c,i.type,i.pendingProps,or),c!==null?(i.stateNode=c,Qt=i,ft=Qn(c.firstChild),or=!1,m=!0):m=!1),m||Qa(i)),Se(i),m=i.type,v=i.pendingProps,O=r!==null?r.memoizedProps:null,c=v.children,Qh(m,v)?c=null:O!==null&&Qh(m,O)&&(i.flags|=32),i.memoizedState!==null&&(m=Zd(r,i,d6,null,null,l),Pl._currentValue=m),hc(r,i),Nt(r,i,c,l),i.child;case 6:return r===null&&qe&&((r=l=ft)&&(l=Z6(l,i.pendingProps,or),l!==null?(i.stateNode=l,Qt=i,ft=null,r=!0):r=!1),r||Qa(i)),null;case 13:return cx(r,i,l);case 4:return Zt(i,i.stateNode.containerInfo),c=i.pendingProps,r===null?i.child=Fi(i,null,c,l):Nt(r,i,c,l),i.child;case 11:return tx(r,i,i.type,i.pendingProps,l);case 7:return Nt(r,i,i.pendingProps,l),i.child;case 8:return Nt(r,i,i.pendingProps.children,l),i.child;case 12:return Nt(r,i,i.pendingProps.children,l),i.child;case 10:return c=i.pendingProps,ca(i,i.type,c.value),Nt(r,i,c.children,l),i.child;case 9:return m=i.type._context,c=i.pendingProps.children,Wa(i),m=Yt(m),c=c(m),i.flags|=1,Nt(r,i,c,l),i.child;case 14:return nx(r,i,i.type,i.pendingProps,l);case 15:return rx(r,i,i.type,i.pendingProps,l);case 19:return fx(r,i,l);case 31:return c=i.pendingProps,l=i.mode,c={mode:c.mode,children:c.children},r===null?(l=pc(c,l),l.ref=i.ref,i.child=l,l.return=i,i=l):(l=Er(r.child,c),l.ref=i.ref,i.child=l,l.return=i,i=l),i;case 22:return ax(r,i,l);case 24:return Wa(i),c=Yt(xt),r===null?(m=Bd(),m===null&&(m=et,v=$d(),m.pooledCache=v,v.refCount++,v!==null&&(m.pooledCacheLanes|=l),m=v),i.memoizedState={parent:c,cache:m},qd(i),ca(i,xt,m)):((r.lanes&l)!==0&&(Hd(r,i),dl(i,null,null,l),fl()),m=r.memoizedState,v=i.memoizedState,m.parent!==c?(m={parent:c,cache:c},i.memoizedState=m,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=m),ca(i,xt,c)):(c=v.cache,ca(i,xt,c),c!==m.cache&&Ld(i,[xt],l,!0))),Nt(r,i,i.pendingProps.children,l),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function _r(r){r.flags|=4}function hx(r,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)r.flags&=-16777217;else if(r.flags|=16777216,!w1(i)){if(i=Pn.current,i!==null&&((Le&4194048)===Le?lr!==null:(Le&62914560)!==Le&&(Le&536870912)===0||i!==lr))throw cl=Id,Qy;r.flags|=8192}}function mc(r,i){i!==null&&(r.flags|=4),r.flags&16384&&(i=r.tag!==22?G0():536870912,r.lanes|=i,to|=i)}function bl(r,i){if(!qe)switch(r.tailMode){case"hidden":i=r.tail;for(var l=null;i!==null;)i.alternate!==null&&(l=i),i=i.sibling;l===null?r.tail=null:l.sibling=null;break;case"collapsed":l=r.tail;for(var c=null;l!==null;)l.alternate!==null&&(c=l),l=l.sibling;c===null?i||r.tail===null?r.tail=null:r.tail.sibling=null:c.sibling=null}}function ct(r){var i=r.alternate!==null&&r.alternate.child===r.child,l=0,c=0;if(i)for(var m=r.child;m!==null;)l|=m.lanes|m.childLanes,c|=m.subtreeFlags&65011712,c|=m.flags&65011712,m.return=r,m=m.sibling;else for(m=r.child;m!==null;)l|=m.lanes|m.childLanes,c|=m.subtreeFlags,c|=m.flags,m.return=r,m=m.sibling;return r.subtreeFlags|=c,r.childLanes=l,i}function w6(r,i,l){var c=i.pendingProps;switch(zd(i),i.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ct(i),null;case 1:return ct(i),null;case 3:return l=i.stateNode,c=null,r!==null&&(c=r.memoizedState.cache),i.memoizedState.cache!==c&&(i.flags|=2048),jr(xt),ee(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(r===null||r.child===null)&&(nl(i)?_r(i):r===null||r.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Gy())),ct(i),null;case 26:return l=i.memoizedState,r===null?(_r(i),l!==null?(ct(i),hx(i,l)):(ct(i),i.flags&=-16777217)):l?l!==r.memoizedState?(_r(i),ct(i),hx(i,l)):(ct(i),i.flags&=-16777217):(r.memoizedProps!==c&&_r(i),ct(i),i.flags&=-16777217),null;case 27:je(i),l=qt.current;var m=i.type;if(r!==null&&i.stateNode!=null)r.memoizedProps!==c&&_r(i);else{if(!c){if(i.stateNode===null)throw Error(a(166));return ct(i),null}r=Ge.current,nl(i)?Hy(i):(r=h1(m,c,l),i.stateNode=r,_r(i))}return ct(i),null;case 5:if(je(i),l=i.type,r!==null&&i.stateNode!=null)r.memoizedProps!==c&&_r(i);else{if(!c){if(i.stateNode===null)throw Error(a(166));return ct(i),null}if(r=Ge.current,nl(i))Hy(i);else{switch(m=Cc(qt.current),r){case 1:r=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:r=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":r=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":r=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":r=m.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof c.is=="string"?m.createElement("select",{is:c.is}):m.createElement("select"),c.multiple?r.multiple=!0:c.size&&(r.size=c.size);break;default:r=typeof c.is=="string"?m.createElement(l,{is:c.is}):m.createElement(l)}}r[Ht]=i,r[tn]=c;e:for(m=i.child;m!==null;){if(m.tag===5||m.tag===6)r.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===i)break e;for(;m.sibling===null;){if(m.return===null||m.return===i)break e;m=m.return}m.sibling.return=m.return,m=m.sibling}i.stateNode=r;e:switch(Lt(r,l,c),l){case"button":case"input":case"select":case"textarea":r=!!c.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&_r(i)}}return ct(i),i.flags&=-16777217,null;case 6:if(r&&i.stateNode!=null)r.memoizedProps!==c&&_r(i);else{if(typeof c!="string"&&i.stateNode===null)throw Error(a(166));if(r=qt.current,nl(i)){if(r=i.stateNode,l=i.memoizedProps,c=null,m=Qt,m!==null)switch(m.tag){case 27:case 5:c=m.memoizedProps}r[Ht]=i,r=!!(r.nodeValue===l||c!==null&&c.suppressHydrationWarning===!0||o1(r.nodeValue,l)),r||Qa(i)}else r=Cc(r).createTextNode(c),r[Ht]=i,i.stateNode=r}return ct(i),null;case 13:if(c=i.memoizedState,r===null||r.memoizedState!==null&&r.memoizedState.dehydrated!==null){if(m=nl(i),c!==null&&c.dehydrated!==null){if(r===null){if(!m)throw Error(a(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(a(317));m[Ht]=i}else rl(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;ct(i),m=!1}else m=Gy(),r!==null&&r.memoizedState!==null&&(r.memoizedState.hydrationErrors=m),m=!0;if(!m)return i.flags&256?(Mr(i),i):(Mr(i),null)}if(Mr(i),(i.flags&128)!==0)return i.lanes=l,i;if(l=c!==null,r=r!==null&&r.memoizedState!==null,l){c=i.child,m=null,c.alternate!==null&&c.alternate.memoizedState!==null&&c.alternate.memoizedState.cachePool!==null&&(m=c.alternate.memoizedState.cachePool.pool);var v=null;c.memoizedState!==null&&c.memoizedState.cachePool!==null&&(v=c.memoizedState.cachePool.pool),v!==m&&(c.flags|=2048)}return l!==r&&l&&(i.child.flags|=8192),mc(i,i.updateQueue),ct(i),null;case 4:return ee(),r===null&&Gh(i.stateNode.containerInfo),ct(i),null;case 10:return jr(i.type),ct(i),null;case 19:if(Ce(wt),m=i.memoizedState,m===null)return ct(i),null;if(c=(i.flags&128)!==0,v=m.rendering,v===null)if(c)bl(m,!1);else{if(dt!==0||r!==null&&(r.flags&128)!==0)for(r=i.child;r!==null;){if(v=sc(r),v!==null){for(i.flags|=128,bl(m,!1),r=v.updateQueue,i.updateQueue=r,mc(i,r),i.subtreeFlags=0,r=l,l=i.child;l!==null;)Iy(l,r),l=l.sibling;return Te(wt,wt.current&1|2),i.child}r=r.sibling}m.tail!==null&&re()>yc&&(i.flags|=128,c=!0,bl(m,!1),i.lanes=4194304)}else{if(!c)if(r=sc(v),r!==null){if(i.flags|=128,c=!0,r=r.updateQueue,i.updateQueue=r,mc(i,r),bl(m,!0),m.tail===null&&m.tailMode==="hidden"&&!v.alternate&&!qe)return ct(i),null}else 2*re()-m.renderingStartTime>yc&&l!==536870912&&(i.flags|=128,c=!0,bl(m,!1),i.lanes=4194304);m.isBackwards?(v.sibling=i.child,i.child=v):(r=m.last,r!==null?r.sibling=v:i.child=v,m.last=v)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=re(),i.sibling=null,r=wt.current,Te(wt,c?r&1|2:r&1),i):(ct(i),null);case 22:case 23:return Mr(i),Xd(),c=i.memoizedState!==null,r!==null?r.memoizedState!==null!==c&&(i.flags|=8192):c&&(i.flags|=8192),c?(l&536870912)!==0&&(i.flags&128)===0&&(ct(i),i.subtreeFlags&6&&(i.flags|=8192)):ct(i),l=i.updateQueue,l!==null&&mc(i,l.retryQueue),l=null,r!==null&&r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(l=r.memoizedState.cachePool.pool),c=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(c=i.memoizedState.cachePool.pool),c!==l&&(i.flags|=2048),r!==null&&Ce(Ja),null;case 24:return l=null,r!==null&&(l=r.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),jr(xt),ct(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function S6(r,i){switch(zd(i),i.tag){case 1:return r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 3:return jr(xt),ee(),r=i.flags,(r&65536)!==0&&(r&128)===0?(i.flags=r&-65537|128,i):null;case 26:case 27:case 5:return je(i),null;case 13:if(Mr(i),r=i.memoizedState,r!==null&&r.dehydrated!==null){if(i.alternate===null)throw Error(a(340));rl()}return r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 19:return Ce(wt),null;case 4:return ee(),null;case 10:return jr(i.type),null;case 22:case 23:return Mr(i),Xd(),r!==null&&Ce(Ja),r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 24:return jr(xt),null;case 25:return null;default:return null}}function px(r,i){switch(zd(i),i.tag){case 3:jr(xt),ee();break;case 26:case 27:case 5:je(i);break;case 4:ee();break;case 13:Mr(i);break;case 19:Ce(wt);break;case 10:jr(i.type);break;case 22:case 23:Mr(i),Xd(),r!==null&&Ce(Ja);break;case 24:jr(xt)}}function xl(r,i){try{var l=i.updateQueue,c=l!==null?l.lastEffect:null;if(c!==null){var m=c.next;l=m;do{if((l.tag&r)===r){c=void 0;var v=l.create,O=l.inst;c=v(),O.destroy=c}l=l.next}while(l!==m)}}catch(C){We(i,i.return,C)}}function ga(r,i,l){try{var c=i.updateQueue,m=c!==null?c.lastEffect:null;if(m!==null){var v=m.next;c=v;do{if((c.tag&r)===r){var O=c.inst,C=O.destroy;if(C!==void 0){O.destroy=void 0,m=i;var _=l,B=C;try{B()}catch(V){We(m,_,V)}}}c=c.next}while(c!==v)}}catch(V){We(i,i.return,V)}}function mx(r){var i=r.updateQueue;if(i!==null){var l=r.stateNode;try{nb(i,l)}catch(c){We(r,r.return,c)}}}function gx(r,i,l){l.props=ti(r.type,r.memoizedProps),l.state=r.memoizedState;try{l.componentWillUnmount()}catch(c){We(r,i,c)}}function wl(r,i){try{var l=r.ref;if(l!==null){switch(r.tag){case 26:case 27:case 5:var c=r.stateNode;break;case 30:c=r.stateNode;break;default:c=r.stateNode}typeof l=="function"?r.refCleanup=l(c):l.current=c}}catch(m){We(r,i,m)}}function ur(r,i){var l=r.ref,c=r.refCleanup;if(l!==null)if(typeof c=="function")try{c()}catch(m){We(r,i,m)}finally{r.refCleanup=null,r=r.alternate,r!=null&&(r.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(m){We(r,i,m)}else l.current=null}function vx(r){var i=r.type,l=r.memoizedProps,c=r.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":l.autoFocus&&c.focus();break e;case"img":l.src?c.src=l.src:l.srcSet&&(c.srcset=l.srcSet)}}catch(m){We(r,r.return,m)}}function wh(r,i,l){try{var c=r.stateNode;H6(c,r.type,l,i),c[tn]=i}catch(m){We(r,r.return,m)}}function yx(r){return r.tag===5||r.tag===3||r.tag===26||r.tag===27&&Aa(r.type)||r.tag===4}function Sh(r){e:for(;;){for(;r.sibling===null;){if(r.return===null||yx(r.return))return null;r=r.return}for(r.sibling.return=r.return,r=r.sibling;r.tag!==5&&r.tag!==6&&r.tag!==18;){if(r.tag===27&&Aa(r.type)||r.flags&2||r.child===null||r.tag===4)continue e;r.child.return=r,r=r.child}if(!(r.flags&2))return r.stateNode}}function Eh(r,i,l){var c=r.tag;if(c===5||c===6)r=r.stateNode,i?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(r,i):(i=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,i.appendChild(r),l=l._reactRootContainer,l!=null||i.onclick!==null||(i.onclick=jc));else if(c!==4&&(c===27&&Aa(r.type)&&(l=r.stateNode,i=null),r=r.child,r!==null))for(Eh(r,i,l),r=r.sibling;r!==null;)Eh(r,i,l),r=r.sibling}function gc(r,i,l){var c=r.tag;if(c===5||c===6)r=r.stateNode,i?l.insertBefore(r,i):l.appendChild(r);else if(c!==4&&(c===27&&Aa(r.type)&&(l=r.stateNode),r=r.child,r!==null))for(gc(r,i,l),r=r.sibling;r!==null;)gc(r,i,l),r=r.sibling}function bx(r){var i=r.stateNode,l=r.memoizedProps;try{for(var c=r.type,m=i.attributes;m.length;)i.removeAttributeNode(m[0]);Lt(i,c,l),i[Ht]=r,i[tn]=l}catch(v){We(r,r.return,v)}}var Dr=!1,mt=!1,Ah=!1,xx=typeof WeakSet=="function"?WeakSet:Set,Mt=null;function E6(r,i){if(r=r.containerInfo,Vh=Pc,r=_y(r),Sd(r)){if("selectionStart"in r)var l={start:r.selectionStart,end:r.selectionEnd};else e:{l=(l=r.ownerDocument)&&l.defaultView||window;var c=l.getSelection&&l.getSelection();if(c&&c.rangeCount!==0){l=c.anchorNode;var m=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{l.nodeType,v.nodeType}catch{l=null;break e}var O=0,C=-1,_=-1,B=0,V=0,J=r,I=null;t:for(;;){for(var q;J!==l||m!==0&&J.nodeType!==3||(C=O+m),J!==v||c!==0&&J.nodeType!==3||(_=O+c),J.nodeType===3&&(O+=J.nodeValue.length),(q=J.firstChild)!==null;)I=J,J=q;for(;;){if(J===r)break t;if(I===l&&++B===m&&(C=O),I===v&&++V===c&&(_=O),(q=J.nextSibling)!==null)break;J=I,I=J.parentNode}J=q}l=C===-1||_===-1?null:{start:C,end:_}}else l=null}l=l||{start:0,end:0}}else l=null;for(Zh={focusedElem:r,selectionRange:l},Pc=!1,Mt=i;Mt!==null;)if(i=Mt,r=i.child,(i.subtreeFlags&1024)!==0&&r!==null)r.return=i,Mt=r;else for(;Mt!==null;){switch(i=Mt,v=i.alternate,r=i.flags,i.tag){case 0:break;case 11:case 15:break;case 1:if((r&1024)!==0&&v!==null){r=void 0,l=i,m=v.memoizedProps,v=v.memoizedState,c=l.stateNode;try{var Ee=ti(l.type,m,l.elementType===l.type);r=c.getSnapshotBeforeUpdate(Ee,v),c.__reactInternalSnapshotBeforeUpdate=r}catch(ye){We(l,l.return,ye)}}break;case 3:if((r&1024)!==0){if(r=i.stateNode.containerInfo,l=r.nodeType,l===9)Wh(r);else if(l===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Wh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((r&1024)!==0)throw Error(a(163))}if(r=i.sibling,r!==null){r.return=i.return,Mt=r;break}Mt=i.return}}function wx(r,i,l){var c=l.flags;switch(l.tag){case 0:case 11:case 15:va(r,l),c&4&&xl(5,l);break;case 1:if(va(r,l),c&4)if(r=l.stateNode,i===null)try{r.componentDidMount()}catch(O){We(l,l.return,O)}else{var m=ti(l.type,i.memoizedProps);i=i.memoizedState;try{r.componentDidUpdate(m,i,r.__reactInternalSnapshotBeforeUpdate)}catch(O){We(l,l.return,O)}}c&64&&mx(l),c&512&&wl(l,l.return);break;case 3:if(va(r,l),c&64&&(r=l.updateQueue,r!==null)){if(i=null,l.child!==null)switch(l.child.tag){case 27:case 5:i=l.child.stateNode;break;case 1:i=l.child.stateNode}try{nb(r,i)}catch(O){We(l,l.return,O)}}break;case 27:i===null&&c&4&&bx(l);case 26:case 5:va(r,l),i===null&&c&4&&vx(l),c&512&&wl(l,l.return);break;case 12:va(r,l);break;case 13:va(r,l),c&4&&Ax(r,l),c&64&&(r=l.memoizedState,r!==null&&(r=r.dehydrated,r!==null&&(l=D6.bind(null,l),Q6(r,l))));break;case 22:if(c=l.memoizedState!==null||Dr,!c){i=i!==null&&i.memoizedState!==null||mt,m=Dr;var v=mt;Dr=c,(mt=i)&&!v?ya(r,l,(l.subtreeFlags&8772)!==0):va(r,l),Dr=m,mt=v}break;case 30:break;default:va(r,l)}}function Sx(r){var i=r.alternate;i!==null&&(r.alternate=null,Sx(i)),r.child=null,r.deletions=null,r.sibling=null,r.tag===5&&(i=r.stateNode,i!==null&&rd(i)),r.stateNode=null,r.return=null,r.dependencies=null,r.memoizedProps=null,r.memoizedState=null,r.pendingProps=null,r.stateNode=null,r.updateQueue=null}var at=null,an=!1;function zr(r,i,l){for(l=l.child;l!==null;)Ex(r,i,l),l=l.sibling}function Ex(r,i,l){if(_e&&typeof _e.onCommitFiberUnmount=="function")try{_e.onCommitFiberUnmount(xe,l)}catch{}switch(l.tag){case 26:mt||ur(l,i),zr(r,i,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:mt||ur(l,i);var c=at,m=an;Aa(l.type)&&(at=l.stateNode,an=!1),zr(r,i,l),kl(l.stateNode),at=c,an=m;break;case 5:mt||ur(l,i);case 6:if(c=at,m=an,at=null,zr(r,i,l),at=c,an=m,at!==null)if(an)try{(at.nodeType===9?at.body:at.nodeName==="HTML"?at.ownerDocument.body:at).removeChild(l.stateNode)}catch(v){We(l,i,v)}else try{at.removeChild(l.stateNode)}catch(v){We(l,i,v)}break;case 18:at!==null&&(an?(r=at,f1(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,l.stateNode),$l(r)):f1(at,l.stateNode));break;case 4:c=at,m=an,at=l.stateNode.containerInfo,an=!0,zr(r,i,l),at=c,an=m;break;case 0:case 11:case 14:case 15:mt||ga(2,l,i),mt||ga(4,l,i),zr(r,i,l);break;case 1:mt||(ur(l,i),c=l.stateNode,typeof c.componentWillUnmount=="function"&&gx(l,i,c)),zr(r,i,l);break;case 21:zr(r,i,l);break;case 22:mt=(c=mt)||l.memoizedState!==null,zr(r,i,l),mt=c;break;default:zr(r,i,l)}}function Ax(r,i){if(i.memoizedState===null&&(r=i.alternate,r!==null&&(r=r.memoizedState,r!==null&&(r=r.dehydrated,r!==null))))try{$l(r)}catch(l){We(i,i.return,l)}}function A6(r){switch(r.tag){case 13:case 19:var i=r.stateNode;return i===null&&(i=r.stateNode=new xx),i;case 22:return r=r.stateNode,i=r._retryCache,i===null&&(i=r._retryCache=new xx),i;default:throw Error(a(435,r.tag))}}function Oh(r,i){var l=A6(r);i.forEach(function(c){var m=z6.bind(null,r,c);l.has(c)||(l.add(c),c.then(m,m))})}function hn(r,i){var l=i.deletions;if(l!==null)for(var c=0;c<l.length;c++){var m=l[c],v=r,O=i,C=O;e:for(;C!==null;){switch(C.tag){case 27:if(Aa(C.type)){at=C.stateNode,an=!1;break e}break;case 5:at=C.stateNode,an=!1;break e;case 3:case 4:at=C.stateNode.containerInfo,an=!0;break e}C=C.return}if(at===null)throw Error(a(160));Ex(v,O,m),at=null,an=!1,v=m.alternate,v!==null&&(v.return=null),m.return=null}if(i.subtreeFlags&13878)for(i=i.child;i!==null;)Ox(i,r),i=i.sibling}var Zn=null;function Ox(r,i){var l=r.alternate,c=r.flags;switch(r.tag){case 0:case 11:case 14:case 15:hn(i,r),pn(r),c&4&&(ga(3,r,r.return),xl(3,r),ga(5,r,r.return));break;case 1:hn(i,r),pn(r),c&512&&(mt||l===null||ur(l,l.return)),c&64&&Dr&&(r=r.updateQueue,r!==null&&(c=r.callbacks,c!==null&&(l=r.shared.hiddenCallbacks,r.shared.hiddenCallbacks=l===null?c:l.concat(c))));break;case 26:var m=Zn;if(hn(i,r),pn(r),c&512&&(mt||l===null||ur(l,l.return)),c&4){var v=l!==null?l.memoizedState:null;if(c=r.memoizedState,l===null)if(c===null)if(r.stateNode===null){e:{c=r.type,l=r.memoizedProps,m=m.ownerDocument||m;t:switch(c){case"title":v=m.getElementsByTagName("title")[0],(!v||v[Go]||v[Ht]||v.namespaceURI==="http://www.w3.org/2000/svg"||v.hasAttribute("itemprop"))&&(v=m.createElement(c),m.head.insertBefore(v,m.querySelector("head > title"))),Lt(v,c,l),v[Ht]=r,jt(v),c=v;break e;case"link":var O=b1("link","href",m).get(c+(l.href||""));if(O){for(var C=0;C<O.length;C++)if(v=O[C],v.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&v.getAttribute("rel")===(l.rel==null?null:l.rel)&&v.getAttribute("title")===(l.title==null?null:l.title)&&v.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){O.splice(C,1);break t}}v=m.createElement(c),Lt(v,c,l),m.head.appendChild(v);break;case"meta":if(O=b1("meta","content",m).get(c+(l.content||""))){for(C=0;C<O.length;C++)if(v=O[C],v.getAttribute("content")===(l.content==null?null:""+l.content)&&v.getAttribute("name")===(l.name==null?null:l.name)&&v.getAttribute("property")===(l.property==null?null:l.property)&&v.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&v.getAttribute("charset")===(l.charSet==null?null:l.charSet)){O.splice(C,1);break t}}v=m.createElement(c),Lt(v,c,l),m.head.appendChild(v);break;default:throw Error(a(468,c))}v[Ht]=r,jt(v),c=v}r.stateNode=c}else x1(m,r.type,r.stateNode);else r.stateNode=y1(m,c,r.memoizedProps);else v!==c?(v===null?l.stateNode!==null&&(l=l.stateNode,l.parentNode.removeChild(l)):v.count--,c===null?x1(m,r.type,r.stateNode):y1(m,c,r.memoizedProps)):c===null&&r.stateNode!==null&&wh(r,r.memoizedProps,l.memoizedProps)}break;case 27:hn(i,r),pn(r),c&512&&(mt||l===null||ur(l,l.return)),l!==null&&c&4&&wh(r,r.memoizedProps,l.memoizedProps);break;case 5:if(hn(i,r),pn(r),c&512&&(mt||l===null||ur(l,l.return)),r.flags&32){m=r.stateNode;try{zi(m,"")}catch(q){We(r,r.return,q)}}c&4&&r.stateNode!=null&&(m=r.memoizedProps,wh(r,m,l!==null?l.memoizedProps:m)),c&1024&&(Ah=!0);break;case 6:if(hn(i,r),pn(r),c&4){if(r.stateNode===null)throw Error(a(162));c=r.memoizedProps,l=r.stateNode;try{l.nodeValue=c}catch(q){We(r,r.return,q)}}break;case 3:if(_c=null,m=Zn,Zn=Mc(i.containerInfo),hn(i,r),Zn=m,pn(r),c&4&&l!==null&&l.memoizedState.isDehydrated)try{$l(i.containerInfo)}catch(q){We(r,r.return,q)}Ah&&(Ah=!1,Tx(r));break;case 4:c=Zn,Zn=Mc(r.stateNode.containerInfo),hn(i,r),pn(r),Zn=c;break;case 12:hn(i,r),pn(r);break;case 13:hn(i,r),pn(r),r.child.flags&8192&&r.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(_h=re()),c&4&&(c=r.updateQueue,c!==null&&(r.updateQueue=null,Oh(r,c)));break;case 22:m=r.memoizedState!==null;var _=l!==null&&l.memoizedState!==null,B=Dr,V=mt;if(Dr=B||m,mt=V||_,hn(i,r),mt=V,Dr=B,pn(r),c&8192)e:for(i=r.stateNode,i._visibility=m?i._visibility&-2:i._visibility|1,m&&(l===null||_||Dr||mt||ni(r)),l=null,i=r;;){if(i.tag===5||i.tag===26){if(l===null){_=l=i;try{if(v=_.stateNode,m)O=v.style,typeof O.setProperty=="function"?O.setProperty("display","none","important"):O.display="none";else{C=_.stateNode;var J=_.memoizedProps.style,I=J!=null&&J.hasOwnProperty("display")?J.display:null;C.style.display=I==null||typeof I=="boolean"?"":(""+I).trim()}}catch(q){We(_,_.return,q)}}}else if(i.tag===6){if(l===null){_=i;try{_.stateNode.nodeValue=m?"":_.memoizedProps}catch(q){We(_,_.return,q)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===r)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break e;for(;i.sibling===null;){if(i.return===null||i.return===r)break e;l===i&&(l=null),i=i.return}l===i&&(l=null),i.sibling.return=i.return,i=i.sibling}c&4&&(c=r.updateQueue,c!==null&&(l=c.retryQueue,l!==null&&(c.retryQueue=null,Oh(r,l))));break;case 19:hn(i,r),pn(r),c&4&&(c=r.updateQueue,c!==null&&(r.updateQueue=null,Oh(r,c)));break;case 30:break;case 21:break;default:hn(i,r),pn(r)}}function pn(r){var i=r.flags;if(i&2){try{for(var l,c=r.return;c!==null;){if(yx(c)){l=c;break}c=c.return}if(l==null)throw Error(a(160));switch(l.tag){case 27:var m=l.stateNode,v=Sh(r);gc(r,v,m);break;case 5:var O=l.stateNode;l.flags&32&&(zi(O,""),l.flags&=-33);var C=Sh(r);gc(r,C,O);break;case 3:case 4:var _=l.stateNode.containerInfo,B=Sh(r);Eh(r,B,_);break;default:throw Error(a(161))}}catch(V){We(r,r.return,V)}r.flags&=-3}i&4096&&(r.flags&=-4097)}function Tx(r){if(r.subtreeFlags&1024)for(r=r.child;r!==null;){var i=r;Tx(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),r=r.sibling}}function va(r,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)wx(r,i.alternate,i),i=i.sibling}function ni(r){for(r=r.child;r!==null;){var i=r;switch(i.tag){case 0:case 11:case 14:case 15:ga(4,i,i.return),ni(i);break;case 1:ur(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&gx(i,i.return,l),ni(i);break;case 27:kl(i.stateNode);case 26:case 5:ur(i,i.return),ni(i);break;case 22:i.memoizedState===null&&ni(i);break;case 30:ni(i);break;default:ni(i)}r=r.sibling}}function ya(r,i,l){for(l=l&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var c=i.alternate,m=r,v=i,O=v.flags;switch(v.tag){case 0:case 11:case 15:ya(m,v,l),xl(4,v);break;case 1:if(ya(m,v,l),c=v,m=c.stateNode,typeof m.componentDidMount=="function")try{m.componentDidMount()}catch(B){We(c,c.return,B)}if(c=v,m=c.updateQueue,m!==null){var C=c.stateNode;try{var _=m.shared.hiddenCallbacks;if(_!==null)for(m.shared.hiddenCallbacks=null,m=0;m<_.length;m++)tb(_[m],C)}catch(B){We(c,c.return,B)}}l&&O&64&&mx(v),wl(v,v.return);break;case 27:bx(v);case 26:case 5:ya(m,v,l),l&&c===null&&O&4&&vx(v),wl(v,v.return);break;case 12:ya(m,v,l);break;case 13:ya(m,v,l),l&&O&4&&Ax(m,v);break;case 22:v.memoizedState===null&&ya(m,v,l),wl(v,v.return);break;case 30:break;default:ya(m,v,l)}i=i.sibling}}function Th(r,i){var l=null;r!==null&&r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(l=r.memoizedState.cachePool.pool),r=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(r=i.memoizedState.cachePool.pool),r!==l&&(r!=null&&r.refCount++,l!=null&&ol(l))}function jh(r,i){r=null,i.alternate!==null&&(r=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==r&&(i.refCount++,r!=null&&ol(r))}function cr(r,i,l,c){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)jx(r,i,l,c),i=i.sibling}function jx(r,i,l,c){var m=i.flags;switch(i.tag){case 0:case 11:case 15:cr(r,i,l,c),m&2048&&xl(9,i);break;case 1:cr(r,i,l,c);break;case 3:cr(r,i,l,c),m&2048&&(r=null,i.alternate!==null&&(r=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==r&&(i.refCount++,r!=null&&ol(r)));break;case 12:if(m&2048){cr(r,i,l,c),r=i.stateNode;try{var v=i.memoizedProps,O=v.id,C=v.onPostCommit;typeof C=="function"&&C(O,i.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(_){We(i,i.return,_)}}else cr(r,i,l,c);break;case 13:cr(r,i,l,c);break;case 23:break;case 22:v=i.stateNode,O=i.alternate,i.memoizedState!==null?v._visibility&2?cr(r,i,l,c):Sl(r,i):v._visibility&2?cr(r,i,l,c):(v._visibility|=2,Wi(r,i,l,c,(i.subtreeFlags&10256)!==0)),m&2048&&Th(O,i);break;case 24:cr(r,i,l,c),m&2048&&jh(i.alternate,i);break;default:cr(r,i,l,c)}}function Wi(r,i,l,c,m){for(m=m&&(i.subtreeFlags&10256)!==0,i=i.child;i!==null;){var v=r,O=i,C=l,_=c,B=O.flags;switch(O.tag){case 0:case 11:case 15:Wi(v,O,C,_,m),xl(8,O);break;case 23:break;case 22:var V=O.stateNode;O.memoizedState!==null?V._visibility&2?Wi(v,O,C,_,m):Sl(v,O):(V._visibility|=2,Wi(v,O,C,_,m)),m&&B&2048&&Th(O.alternate,O);break;case 24:Wi(v,O,C,_,m),m&&B&2048&&jh(O.alternate,O);break;default:Wi(v,O,C,_,m)}i=i.sibling}}function Sl(r,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var l=r,c=i,m=c.flags;switch(c.tag){case 22:Sl(l,c),m&2048&&Th(c.alternate,c);break;case 24:Sl(l,c),m&2048&&jh(c.alternate,c);break;default:Sl(l,c)}i=i.sibling}}var El=8192;function Ji(r){if(r.subtreeFlags&El)for(r=r.child;r!==null;)Cx(r),r=r.sibling}function Cx(r){switch(r.tag){case 26:Ji(r),r.flags&El&&r.memoizedState!==null&&ck(Zn,r.memoizedState,r.memoizedProps);break;case 5:Ji(r);break;case 3:case 4:var i=Zn;Zn=Mc(r.stateNode.containerInfo),Ji(r),Zn=i;break;case 22:r.memoizedState===null&&(i=r.alternate,i!==null&&i.memoizedState!==null?(i=El,El=16777216,Ji(r),El=i):Ji(r));break;default:Ji(r)}}function Mx(r){var i=r.alternate;if(i!==null&&(r=i.child,r!==null)){i.child=null;do i=r.sibling,r.sibling=null,r=i;while(r!==null)}}function Al(r){var i=r.deletions;if((r.flags&16)!==0){if(i!==null)for(var l=0;l<i.length;l++){var c=i[l];Mt=c,_x(c,r)}Mx(r)}if(r.subtreeFlags&10256)for(r=r.child;r!==null;)kx(r),r=r.sibling}function kx(r){switch(r.tag){case 0:case 11:case 15:Al(r),r.flags&2048&&ga(9,r,r.return);break;case 3:Al(r);break;case 12:Al(r);break;case 22:var i=r.stateNode;r.memoizedState!==null&&i._visibility&2&&(r.return===null||r.return.tag!==13)?(i._visibility&=-3,vc(r)):Al(r);break;default:Al(r)}}function vc(r){var i=r.deletions;if((r.flags&16)!==0){if(i!==null)for(var l=0;l<i.length;l++){var c=i[l];Mt=c,_x(c,r)}Mx(r)}for(r=r.child;r!==null;){switch(i=r,i.tag){case 0:case 11:case 15:ga(8,i,i.return),vc(i);break;case 22:l=i.stateNode,l._visibility&2&&(l._visibility&=-3,vc(i));break;default:vc(i)}r=r.sibling}}function _x(r,i){for(;Mt!==null;){var l=Mt;switch(l.tag){case 0:case 11:case 15:ga(8,l,i);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var c=l.memoizedState.cachePool.pool;c!=null&&c.refCount++}break;case 24:ol(l.memoizedState.cache)}if(c=l.child,c!==null)c.return=l,Mt=c;else e:for(l=r;Mt!==null;){c=Mt;var m=c.sibling,v=c.return;if(Sx(c),c===l){Mt=null;break e}if(m!==null){m.return=v,Mt=m;break e}Mt=v}}}var O6={getCacheForType:function(r){var i=Yt(xt),l=i.data.get(r);return l===void 0&&(l=r(),i.data.set(r,l)),l}},T6=typeof WeakMap=="function"?WeakMap:Map,Ke=0,et=null,De=null,Le=0,Xe=0,mn=null,ba=!1,eo=!1,Ch=!1,Pr=0,dt=0,xa=0,ri=0,Mh=0,Nn=0,to=0,Ol=null,on=null,kh=!1,_h=0,yc=1/0,bc=null,wa=null,Rt=0,Sa=null,no=null,ro=0,Dh=0,zh=null,Dx=null,Tl=0,Ph=null;function gn(){if((Ke&2)!==0&&Le!==0)return Le&-Le;if(L.T!==null){var r=Yi;return r!==0?r:Ih()}return V0()}function zx(){Nn===0&&(Nn=(Le&536870912)===0||qe?Oi():536870912);var r=Pn.current;return r!==null&&(r.flags|=32),Nn}function vn(r,i,l){(r===et&&(Xe===2||Xe===9)||r.cancelPendingCommit!==null)&&(ao(r,0),Ea(r,Le,Nn,!1)),Yo(r,l),((Ke&2)===0||r!==et)&&(r===et&&((Ke&2)===0&&(ri|=l),dt===4&&Ea(r,Le,Nn,!1)),sr(r))}function Px(r,i,l){if((Ke&6)!==0)throw Error(a(327));var c=!l&&(i&124)===0&&(i&r.expiredLanes)===0||jn(r,i),m=c?M6(r,i):Lh(r,i,!0),v=c;do{if(m===0){eo&&!c&&Ea(r,i,0,!1);break}else{if(l=r.current.alternate,v&&!j6(l)){m=Lh(r,i,!1),v=!1;continue}if(m===2){if(v=i,r.errorRecoveryDisabledLanes&v)var O=0;else O=r.pendingLanes&-536870913,O=O!==0?O:O&536870912?536870912:0;if(O!==0){i=O;e:{var C=r;m=Ol;var _=C.current.memoizedState.isDehydrated;if(_&&(ao(C,O).flags|=256),O=Lh(C,O,!1),O!==2){if(Ch&&!_){C.errorRecoveryDisabledLanes|=v,ri|=v,m=4;break e}v=on,on=m,v!==null&&(on===null?on=v:on.push.apply(on,v))}m=O}if(v=!1,m!==2)continue}}if(m===1){ao(r,0),Ea(r,i,0,!0);break}e:{switch(c=r,v=m,v){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:Ea(c,i,Nn,!ba);break e;case 2:on=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(m=_h+300-re(),10<m)){if(Ea(c,i,Nn,!ba),ut(c,0,!0)!==0)break e;c.timeoutHandle=c1(Nx.bind(null,c,l,on,bc,kh,i,Nn,ri,to,ba,v,2,-0,0),m);break e}Nx(c,l,on,bc,kh,i,Nn,ri,to,ba,v,0,-0,0)}}break}while(!0);sr(r)}function Nx(r,i,l,c,m,v,O,C,_,B,V,J,I,q){if(r.timeoutHandle=-1,J=i.subtreeFlags,(J&8192||(J&16785408)===16785408)&&(zl={stylesheets:null,count:0,unsuspend:uk},Cx(i),J=sk(),J!==null)){r.cancelPendingCommit=J(qx.bind(null,r,i,v,l,c,m,O,C,_,V,1,I,q)),Ea(r,v,O,!B);return}qx(r,i,v,l,c,m,O,C,_)}function j6(r){for(var i=r;;){var l=i.tag;if((l===0||l===11||l===15)&&i.flags&16384&&(l=i.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var c=0;c<l.length;c++){var m=l[c],v=m.getSnapshot;m=m.value;try{if(!fn(v(),m))return!1}catch{return!1}}if(l=i.child,i.subtreeFlags&16384&&l!==null)l.return=i,i=l;else{if(i===r)break;for(;i.sibling===null;){if(i.return===null||i.return===r)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Ea(r,i,l,c){i&=~Mh,i&=~ri,r.suspendedLanes|=i,r.pingedLanes&=~i,c&&(r.warmLanes|=i),c=r.expirationTimes;for(var m=i;0<m;){var v=31-st(m),O=1<<v;c[v]=-1,m&=~O}l!==0&&K0(r,l,i)}function xc(){return(Ke&6)===0?(jl(0),!1):!0}function Nh(){if(De!==null){if(Xe===0)var r=De.return;else r=De,Tr=Fa=null,Wd(r),Qi=null,vl=0,r=De;for(;r!==null;)px(r.alternate,r),r=r.return;De=null}}function ao(r,i){var l=r.timeoutHandle;l!==-1&&(r.timeoutHandle=-1,G6(l)),l=r.cancelPendingCommit,l!==null&&(r.cancelPendingCommit=null,l()),Nh(),et=r,De=l=Er(r.current,null),Le=i,Xe=0,mn=null,ba=!1,eo=jn(r,i),Ch=!1,to=Nn=Mh=ri=xa=dt=0,on=Ol=null,kh=!1,(i&8)!==0&&(i|=i&32);var c=r.entangledLanes;if(c!==0)for(r=r.entanglements,c&=i;0<c;){var m=31-st(c),v=1<<m;i|=r[m],c&=~v}return Pr=i,qu(),l}function Rx(r,i){Me=null,L.H=lc,i===ul||i===Fu?(i=Jy(),Xe=3):i===Qy?(i=Jy(),Xe=4):Xe=i===ex?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,mn=i,De===null&&(dt=1,dc(r,kn(i,r.current)))}function Lx(){var r=L.H;return L.H=lc,r===null?lc:r}function $x(){var r=L.A;return L.A=O6,r}function Rh(){dt=4,ba||(Le&4194048)!==Le&&Pn.current!==null||(eo=!0),(xa&134217727)===0&&(ri&134217727)===0||et===null||Ea(et,Le,Nn,!1)}function Lh(r,i,l){var c=Ke;Ke|=2;var m=Lx(),v=$x();(et!==r||Le!==i)&&(bc=null,ao(r,i)),i=!1;var O=dt;e:do try{if(Xe!==0&&De!==null){var C=De,_=mn;switch(Xe){case 8:Nh(),O=6;break e;case 3:case 2:case 9:case 6:Pn.current===null&&(i=!0);var B=Xe;if(Xe=0,mn=null,io(r,C,_,B),l&&eo){O=0;break e}break;default:B=Xe,Xe=0,mn=null,io(r,C,_,B)}}C6(),O=dt;break}catch(V){Rx(r,V)}while(!0);return i&&r.shellSuspendCounter++,Tr=Fa=null,Ke=c,L.H=m,L.A=v,De===null&&(et=null,Le=0,qu()),O}function C6(){for(;De!==null;)Ux(De)}function M6(r,i){var l=Ke;Ke|=2;var c=Lx(),m=$x();et!==r||Le!==i?(bc=null,yc=re()+500,ao(r,i)):eo=jn(r,i);e:do try{if(Xe!==0&&De!==null){i=De;var v=mn;t:switch(Xe){case 1:Xe=0,mn=null,io(r,i,v,1);break;case 2:case 9:if(Fy(v)){Xe=0,mn=null,Bx(i);break}i=function(){Xe!==2&&Xe!==9||et!==r||(Xe=7),sr(r)},v.then(i,i);break e;case 3:Xe=7;break e;case 4:Xe=5;break e;case 7:Fy(v)?(Xe=0,mn=null,Bx(i)):(Xe=0,mn=null,io(r,i,v,7));break;case 5:var O=null;switch(De.tag){case 26:O=De.memoizedState;case 5:case 27:var C=De;if(!O||w1(O)){Xe=0,mn=null;var _=C.sibling;if(_!==null)De=_;else{var B=C.return;B!==null?(De=B,wc(B)):De=null}break t}}Xe=0,mn=null,io(r,i,v,5);break;case 6:Xe=0,mn=null,io(r,i,v,6);break;case 8:Nh(),dt=6;break e;default:throw Error(a(462))}}k6();break}catch(V){Rx(r,V)}while(!0);return Tr=Fa=null,L.H=c,L.A=m,Ke=l,De!==null?0:(et=null,Le=0,qu(),dt)}function k6(){for(;De!==null&&!X();)Ux(De)}function Ux(r){var i=dx(r.alternate,r,Pr);r.memoizedProps=r.pendingProps,i===null?wc(r):De=i}function Bx(r){var i=r,l=i.alternate;switch(i.tag){case 15:case 0:i=ox(l,i,i.pendingProps,i.type,void 0,Le);break;case 11:i=ox(l,i,i.pendingProps,i.type.render,i.ref,Le);break;case 5:Wd(i);default:px(l,i),i=De=Iy(i,Pr),i=dx(l,i,Pr)}r.memoizedProps=r.pendingProps,i===null?wc(r):De=i}function io(r,i,l,c){Tr=Fa=null,Wd(i),Qi=null,vl=0;var m=i.return;try{if(b6(r,m,i,l,Le)){dt=1,dc(r,kn(l,r.current)),De=null;return}}catch(v){if(m!==null)throw De=m,v;dt=1,dc(r,kn(l,r.current)),De=null;return}i.flags&32768?(qe||c===1?r=!0:eo||(Le&536870912)!==0?r=!1:(ba=r=!0,(c===2||c===9||c===3||c===6)&&(c=Pn.current,c!==null&&c.tag===13&&(c.flags|=16384))),Ix(i,r)):wc(i)}function wc(r){var i=r;do{if((i.flags&32768)!==0){Ix(i,ba);return}r=i.return;var l=w6(i.alternate,i,Pr);if(l!==null){De=l;return}if(i=i.sibling,i!==null){De=i;return}De=i=r}while(i!==null);dt===0&&(dt=5)}function Ix(r,i){do{var l=S6(r.alternate,r);if(l!==null){l.flags&=32767,De=l;return}if(l=r.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!i&&(r=r.sibling,r!==null)){De=r;return}De=r=l}while(r!==null);dt=6,De=null}function qx(r,i,l,c,m,v,O,C,_){r.cancelPendingCommit=null;do Sc();while(Rt!==0);if((Ke&6)!==0)throw Error(a(327));if(i!==null){if(i===r.current)throw Error(a(177));if(v=i.lanes|i.childLanes,v|=jd,uM(r,l,v,O,C,_),r===et&&(De=et=null,Le=0),no=i,Sa=r,ro=l,Dh=v,zh=m,Dx=c,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(r.callbackNode=null,r.callbackPriority=0,P6(de,function(){return Xx(),null})):(r.callbackNode=null,r.callbackPriority=0),c=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||c){c=L.T,L.T=null,m=K.p,K.p=2,O=Ke,Ke|=4;try{E6(r,i,l)}finally{Ke=O,K.p=m,L.T=c}}Rt=1,Hx(),Yx(),Gx()}}function Hx(){if(Rt===1){Rt=0;var r=Sa,i=no,l=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||l){l=L.T,L.T=null;var c=K.p;K.p=2;var m=Ke;Ke|=4;try{Ox(i,r);var v=Zh,O=_y(r.containerInfo),C=v.focusedElem,_=v.selectionRange;if(O!==C&&C&&C.ownerDocument&&ky(C.ownerDocument.documentElement,C)){if(_!==null&&Sd(C)){var B=_.start,V=_.end;if(V===void 0&&(V=B),"selectionStart"in C)C.selectionStart=B,C.selectionEnd=Math.min(V,C.value.length);else{var J=C.ownerDocument||document,I=J&&J.defaultView||window;if(I.getSelection){var q=I.getSelection(),Ee=C.textContent.length,ye=Math.min(_.start,Ee),Fe=_.end===void 0?ye:Math.min(_.end,Ee);!q.extend&&ye>Fe&&(O=Fe,Fe=ye,ye=O);var R=My(C,ye),P=My(C,Fe);if(R&&P&&(q.rangeCount!==1||q.anchorNode!==R.node||q.anchorOffset!==R.offset||q.focusNode!==P.node||q.focusOffset!==P.offset)){var U=J.createRange();U.setStart(R.node,R.offset),q.removeAllRanges(),ye>Fe?(q.addRange(U),q.extend(P.node,P.offset)):(U.setEnd(P.node,P.offset),q.addRange(U))}}}}for(J=[],q=C;q=q.parentNode;)q.nodeType===1&&J.push({element:q,left:q.scrollLeft,top:q.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<J.length;C++){var Q=J[C];Q.element.scrollLeft=Q.left,Q.element.scrollTop=Q.top}}Pc=!!Vh,Zh=Vh=null}finally{Ke=m,K.p=c,L.T=l}}r.current=i,Rt=2}}function Yx(){if(Rt===2){Rt=0;var r=Sa,i=no,l=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||l){l=L.T,L.T=null;var c=K.p;K.p=2;var m=Ke;Ke|=4;try{wx(r,i.alternate,i)}finally{Ke=m,K.p=c,L.T=l}}Rt=3}}function Gx(){if(Rt===4||Rt===3){Rt=0,ne();var r=Sa,i=no,l=ro,c=Dx;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?Rt=5:(Rt=0,no=Sa=null,Kx(r,r.pendingLanes));var m=r.pendingLanes;if(m===0&&(wa=null),td(l),i=i.stateNode,_e&&typeof _e.onCommitFiberRoot=="function")try{_e.onCommitFiberRoot(xe,i,void 0,(i.current.flags&128)===128)}catch{}if(c!==null){i=L.T,m=K.p,K.p=2,L.T=null;try{for(var v=r.onRecoverableError,O=0;O<c.length;O++){var C=c[O];v(C.value,{componentStack:C.stack})}}finally{L.T=i,K.p=m}}(ro&3)!==0&&Sc(),sr(r),m=r.pendingLanes,(l&4194090)!==0&&(m&42)!==0?r===Ph?Tl++:(Tl=0,Ph=r):Tl=0,jl(0)}}function Kx(r,i){(r.pooledCacheLanes&=i)===0&&(i=r.pooledCache,i!=null&&(r.pooledCache=null,ol(i)))}function Sc(r){return Hx(),Yx(),Gx(),Xx()}function Xx(){if(Rt!==5)return!1;var r=Sa,i=Dh;Dh=0;var l=td(ro),c=L.T,m=K.p;try{K.p=32>l?32:l,L.T=null,l=zh,zh=null;var v=Sa,O=ro;if(Rt=0,no=Sa=null,ro=0,(Ke&6)!==0)throw Error(a(331));var C=Ke;if(Ke|=4,kx(v.current),jx(v,v.current,O,l),Ke=C,jl(0,!1),_e&&typeof _e.onPostCommitFiberRoot=="function")try{_e.onPostCommitFiberRoot(xe,v)}catch{}return!0}finally{K.p=m,L.T=c,Kx(r,i)}}function Vx(r,i,l){i=kn(l,i),i=dh(r.stateNode,i,2),r=da(r,i,2),r!==null&&(Yo(r,2),sr(r))}function We(r,i,l){if(r.tag===3)Vx(r,r,l);else for(;i!==null;){if(i.tag===3){Vx(i,r,l);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(wa===null||!wa.has(c))){r=kn(l,r),l=Wb(2),c=da(i,l,2),c!==null&&(Jb(l,c,i,r),Yo(c,2),sr(c));break}}i=i.return}}function $h(r,i,l){var c=r.pingCache;if(c===null){c=r.pingCache=new T6;var m=new Set;c.set(i,m)}else m=c.get(i),m===void 0&&(m=new Set,c.set(i,m));m.has(l)||(Ch=!0,m.add(l),r=_6.bind(null,r,i,l),i.then(r,r))}function _6(r,i,l){var c=r.pingCache;c!==null&&c.delete(i),r.pingedLanes|=r.suspendedLanes&l,r.warmLanes&=~l,et===r&&(Le&l)===l&&(dt===4||dt===3&&(Le&62914560)===Le&&300>re()-_h?(Ke&2)===0&&ao(r,0):Mh|=l,to===Le&&(to=0)),sr(r)}function Zx(r,i){i===0&&(i=G0()),r=Bi(r,i),r!==null&&(Yo(r,i),sr(r))}function D6(r){var i=r.memoizedState,l=0;i!==null&&(l=i.retryLane),Zx(r,l)}function z6(r,i){var l=0;switch(r.tag){case 13:var c=r.stateNode,m=r.memoizedState;m!==null&&(l=m.retryLane);break;case 19:c=r.stateNode;break;case 22:c=r.stateNode._retryCache;break;default:throw Error(a(314))}c!==null&&c.delete(i),Zx(r,l)}function P6(r,i){return F(r,i)}var Ec=null,oo=null,Uh=!1,Ac=!1,Bh=!1,ai=0;function sr(r){r!==oo&&r.next===null&&(oo===null?Ec=oo=r:oo=oo.next=r),Ac=!0,Uh||(Uh=!0,R6())}function jl(r,i){if(!Bh&&Ac){Bh=!0;do for(var l=!1,c=Ec;c!==null;){if(r!==0){var m=c.pendingLanes;if(m===0)var v=0;else{var O=c.suspendedLanes,C=c.pingedLanes;v=(1<<31-st(42|r)+1)-1,v&=m&~(O&~C),v=v&201326741?v&201326741|1:v?v|2:0}v!==0&&(l=!0,Jx(c,v))}else v=Le,v=ut(c,c===et?v:0,c.cancelPendingCommit!==null||c.timeoutHandle!==-1),(v&3)===0||jn(c,v)||(l=!0,Jx(c,v));c=c.next}while(l);Bh=!1}}function N6(){Qx()}function Qx(){Ac=Uh=!1;var r=0;ai!==0&&(Y6()&&(r=ai),ai=0);for(var i=re(),l=null,c=Ec;c!==null;){var m=c.next,v=Fx(c,i);v===0?(c.next=null,l===null?Ec=m:l.next=m,m===null&&(oo=l)):(l=c,(r!==0||(v&3)!==0)&&(Ac=!0)),c=m}jl(r)}function Fx(r,i){for(var l=r.suspendedLanes,c=r.pingedLanes,m=r.expirationTimes,v=r.pendingLanes&-62914561;0<v;){var O=31-st(v),C=1<<O,_=m[O];_===-1?((C&l)===0||(C&c)!==0)&&(m[O]=Wf(C,i)):_<=i&&(r.expiredLanes|=C),v&=~C}if(i=et,l=Le,l=ut(r,r===i?l:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),c=r.callbackNode,l===0||r===i&&(Xe===2||Xe===9)||r.cancelPendingCommit!==null)return c!==null&&c!==null&&H(c),r.callbackNode=null,r.callbackPriority=0;if((l&3)===0||jn(r,l)){if(i=l&-l,i===r.callbackPriority)return i;switch(c!==null&&H(c),td(l)){case 2:case 8:l=he;break;case 32:l=de;break;case 268435456:l=He;break;default:l=de}return c=Wx.bind(null,r),l=F(l,c),r.callbackPriority=i,r.callbackNode=l,i}return c!==null&&c!==null&&H(c),r.callbackPriority=2,r.callbackNode=null,2}function Wx(r,i){if(Rt!==0&&Rt!==5)return r.callbackNode=null,r.callbackPriority=0,null;var l=r.callbackNode;if(Sc()&&r.callbackNode!==l)return null;var c=Le;return c=ut(r,r===et?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),c===0?null:(Px(r,c,i),Fx(r,re()),r.callbackNode!=null&&r.callbackNode===l?Wx.bind(null,r):null)}function Jx(r,i){if(Sc())return null;Px(r,i,!0)}function R6(){K6(function(){(Ke&6)!==0?F(Oe,N6):Qx()})}function Ih(){return ai===0&&(ai=Oi()),ai}function e1(r){return r==null||typeof r=="symbol"||typeof r=="boolean"?null:typeof r=="function"?r:Nu(""+r)}function t1(r,i){var l=i.ownerDocument.createElement("input");return l.name=i.name,l.value=i.value,r.id&&l.setAttribute("form",r.id),i.parentNode.insertBefore(l,i),r=new FormData(r),l.parentNode.removeChild(l),r}function L6(r,i,l,c,m){if(i==="submit"&&l&&l.stateNode===m){var v=e1((m[tn]||null).action),O=c.submitter;O&&(i=(i=O[tn]||null)?e1(i.formAction):O.getAttribute("formAction"),i!==null&&(v=i,O=null));var C=new Uu("action","action",null,c,m);r.push({event:C,listeners:[{instance:null,listener:function(){if(c.defaultPrevented){if(ai!==0){var _=O?t1(m,O):new FormData(m);lh(l,{pending:!0,data:_,method:m.method,action:v},null,_)}}else typeof v=="function"&&(C.preventDefault(),_=O?t1(m,O):new FormData(m),lh(l,{pending:!0,data:_,method:m.method,action:v},v,_))},currentTarget:m}]})}}for(var qh=0;qh<Td.length;qh++){var Hh=Td[qh],$6=Hh.toLowerCase(),U6=Hh[0].toUpperCase()+Hh.slice(1);Vn($6,"on"+U6)}Vn(Py,"onAnimationEnd"),Vn(Ny,"onAnimationIteration"),Vn(Ry,"onAnimationStart"),Vn("dblclick","onDoubleClick"),Vn("focusin","onFocus"),Vn("focusout","onBlur"),Vn(n6,"onTransitionRun"),Vn(r6,"onTransitionStart"),Vn(a6,"onTransitionCancel"),Vn(Ly,"onTransitionEnd"),ki("onMouseEnter",["mouseout","mouseover"]),ki("onMouseLeave",["mouseout","mouseover"]),ki("onPointerEnter",["pointerout","pointerover"]),ki("onPointerLeave",["pointerout","pointerover"]),qa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),qa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),qa("onBeforeInput",["compositionend","keypress","textInput","paste"]),qa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),qa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),qa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Cl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),B6=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Cl));function n1(r,i){i=(i&4)!==0;for(var l=0;l<r.length;l++){var c=r[l],m=c.event;c=c.listeners;e:{var v=void 0;if(i)for(var O=c.length-1;0<=O;O--){var C=c[O],_=C.instance,B=C.currentTarget;if(C=C.listener,_!==v&&m.isPropagationStopped())break e;v=C,m.currentTarget=B;try{v(m)}catch(V){fc(V)}m.currentTarget=null,v=_}else for(O=0;O<c.length;O++){if(C=c[O],_=C.instance,B=C.currentTarget,C=C.listener,_!==v&&m.isPropagationStopped())break e;v=C,m.currentTarget=B;try{v(m)}catch(V){fc(V)}m.currentTarget=null,v=_}}}}function ze(r,i){var l=i[nd];l===void 0&&(l=i[nd]=new Set);var c=r+"__bubble";l.has(c)||(r1(i,r,2,!1),l.add(c))}function Yh(r,i,l){var c=0;i&&(c|=4),r1(l,r,c,i)}var Oc="_reactListening"+Math.random().toString(36).slice(2);function Gh(r){if(!r[Oc]){r[Oc]=!0,Q0.forEach(function(l){l!=="selectionchange"&&(B6.has(l)||Yh(l,!1,r),Yh(l,!0,r))});var i=r.nodeType===9?r:r.ownerDocument;i===null||i[Oc]||(i[Oc]=!0,Yh("selectionchange",!1,i))}}function r1(r,i,l,c){switch(j1(i)){case 2:var m=hk;break;case 8:m=pk;break;default:m=ip}l=m.bind(null,i,l,r),m=void 0,!hd||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(m=!0),c?m!==void 0?r.addEventListener(i,l,{capture:!0,passive:m}):r.addEventListener(i,l,!0):m!==void 0?r.addEventListener(i,l,{passive:m}):r.addEventListener(i,l,!1)}function Kh(r,i,l,c,m){var v=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var O=c.tag;if(O===3||O===4){var C=c.stateNode.containerInfo;if(C===m)break;if(O===4)for(O=c.return;O!==null;){var _=O.tag;if((_===3||_===4)&&O.stateNode.containerInfo===m)return;O=O.return}for(;C!==null;){if(O=ji(C),O===null)return;if(_=O.tag,_===5||_===6||_===26||_===27){c=v=O;continue e}C=C.parentNode}}c=c.return}sy(function(){var B=v,V=fd(l),J=[];e:{var I=$y.get(r);if(I!==void 0){var q=Uu,Ee=r;switch(r){case"keypress":if(Lu(l)===0)break e;case"keydown":case"keyup":q=PM;break;case"focusin":Ee="focus",q=vd;break;case"focusout":Ee="blur",q=vd;break;case"beforeblur":case"afterblur":q=vd;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":q=hy;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":q=SM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":q=LM;break;case Py:case Ny:case Ry:q=OM;break;case Ly:q=UM;break;case"scroll":case"scrollend":q=xM;break;case"wheel":q=IM;break;case"copy":case"cut":case"paste":q=jM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":q=my;break;case"toggle":case"beforetoggle":q=HM}var ye=(i&4)!==0,Fe=!ye&&(r==="scroll"||r==="scrollend"),R=ye?I!==null?I+"Capture":null:I;ye=[];for(var P=B,U;P!==null;){var Q=P;if(U=Q.stateNode,Q=Q.tag,Q!==5&&Q!==26&&Q!==27||U===null||R===null||(Q=Xo(P,R),Q!=null&&ye.push(Ml(P,Q,U))),Fe)break;P=P.return}0<ye.length&&(I=new q(I,Ee,null,l,V),J.push({event:I,listeners:ye}))}}if((i&7)===0){e:{if(I=r==="mouseover"||r==="pointerover",q=r==="mouseout"||r==="pointerout",I&&l!==sd&&(Ee=l.relatedTarget||l.fromElement)&&(ji(Ee)||Ee[Ti]))break e;if((q||I)&&(I=V.window===V?V:(I=V.ownerDocument)?I.defaultView||I.parentWindow:window,q?(Ee=l.relatedTarget||l.toElement,q=B,Ee=Ee?ji(Ee):null,Ee!==null&&(Fe=u(Ee),ye=Ee.tag,Ee!==Fe||ye!==5&&ye!==27&&ye!==6)&&(Ee=null)):(q=null,Ee=B),q!==Ee)){if(ye=hy,Q="onMouseLeave",R="onMouseEnter",P="mouse",(r==="pointerout"||r==="pointerover")&&(ye=my,Q="onPointerLeave",R="onPointerEnter",P="pointer"),Fe=q==null?I:Ko(q),U=Ee==null?I:Ko(Ee),I=new ye(Q,P+"leave",q,l,V),I.target=Fe,I.relatedTarget=U,Q=null,ji(V)===B&&(ye=new ye(R,P+"enter",Ee,l,V),ye.target=U,ye.relatedTarget=Fe,Q=ye),Fe=Q,q&&Ee)t:{for(ye=q,R=Ee,P=0,U=ye;U;U=lo(U))P++;for(U=0,Q=R;Q;Q=lo(Q))U++;for(;0<P-U;)ye=lo(ye),P--;for(;0<U-P;)R=lo(R),U--;for(;P--;){if(ye===R||R!==null&&ye===R.alternate)break t;ye=lo(ye),R=lo(R)}ye=null}else ye=null;q!==null&&a1(J,I,q,ye,!1),Ee!==null&&Fe!==null&&a1(J,Fe,Ee,ye,!0)}}e:{if(I=B?Ko(B):window,q=I.nodeName&&I.nodeName.toLowerCase(),q==="select"||q==="input"&&I.type==="file")var fe=Ey;else if(wy(I))if(Ay)fe=JM;else{fe=FM;var ke=QM}else q=I.nodeName,!q||q.toLowerCase()!=="input"||I.type!=="checkbox"&&I.type!=="radio"?B&&cd(B.elementType)&&(fe=Ey):fe=WM;if(fe&&(fe=fe(r,B))){Sy(J,fe,l,V);break e}ke&&ke(r,I,B),r==="focusout"&&B&&I.type==="number"&&B.memoizedProps.value!=null&&ud(I,"number",I.value)}switch(ke=B?Ko(B):window,r){case"focusin":(wy(ke)||ke.contentEditable==="true")&&(Li=ke,Ed=B,tl=null);break;case"focusout":tl=Ed=Li=null;break;case"mousedown":Ad=!0;break;case"contextmenu":case"mouseup":case"dragend":Ad=!1,Dy(J,l,V);break;case"selectionchange":if(t6)break;case"keydown":case"keyup":Dy(J,l,V)}var pe;if(bd)e:{switch(r){case"compositionstart":var be="onCompositionStart";break e;case"compositionend":be="onCompositionEnd";break e;case"compositionupdate":be="onCompositionUpdate";break e}be=void 0}else Ri?by(r,l)&&(be="onCompositionEnd"):r==="keydown"&&l.keyCode===229&&(be="onCompositionStart");be&&(gy&&l.locale!=="ko"&&(Ri||be!=="onCompositionStart"?be==="onCompositionEnd"&&Ri&&(pe=fy()):(ua=V,pd="value"in ua?ua.value:ua.textContent,Ri=!0)),ke=Tc(B,be),0<ke.length&&(be=new py(be,r,null,l,V),J.push({event:be,listeners:ke}),pe?be.data=pe:(pe=xy(l),pe!==null&&(be.data=pe)))),(pe=GM?KM(r,l):XM(r,l))&&(be=Tc(B,"onBeforeInput"),0<be.length&&(ke=new py("onBeforeInput","beforeinput",null,l,V),J.push({event:ke,listeners:be}),ke.data=pe)),L6(J,r,B,l,V)}n1(J,i)})}function Ml(r,i,l){return{instance:r,listener:i,currentTarget:l}}function Tc(r,i){for(var l=i+"Capture",c=[];r!==null;){var m=r,v=m.stateNode;if(m=m.tag,m!==5&&m!==26&&m!==27||v===null||(m=Xo(r,l),m!=null&&c.unshift(Ml(r,m,v)),m=Xo(r,i),m!=null&&c.push(Ml(r,m,v))),r.tag===3)return c;r=r.return}return[]}function lo(r){if(r===null)return null;do r=r.return;while(r&&r.tag!==5&&r.tag!==27);return r||null}function a1(r,i,l,c,m){for(var v=i._reactName,O=[];l!==null&&l!==c;){var C=l,_=C.alternate,B=C.stateNode;if(C=C.tag,_!==null&&_===c)break;C!==5&&C!==26&&C!==27||B===null||(_=B,m?(B=Xo(l,v),B!=null&&O.unshift(Ml(l,B,_))):m||(B=Xo(l,v),B!=null&&O.push(Ml(l,B,_)))),l=l.return}O.length!==0&&r.push({event:i,listeners:O})}var I6=/\r\n?/g,q6=/\u0000|\uFFFD/g;function i1(r){return(typeof r=="string"?r:""+r).replace(I6,`
`).replace(q6,"")}function o1(r,i){return i=i1(i),i1(r)===i}function jc(){}function Qe(r,i,l,c,m,v){switch(l){case"children":typeof c=="string"?i==="body"||i==="textarea"&&c===""||zi(r,c):(typeof c=="number"||typeof c=="bigint")&&i!=="body"&&zi(r,""+c);break;case"className":Du(r,"class",c);break;case"tabIndex":Du(r,"tabindex",c);break;case"dir":case"role":case"viewBox":case"width":case"height":Du(r,l,c);break;case"style":uy(r,c,v);break;case"data":if(i!=="object"){Du(r,"data",c);break}case"src":case"href":if(c===""&&(i!=="a"||l!=="href")){r.removeAttribute(l);break}if(c==null||typeof c=="function"||typeof c=="symbol"||typeof c=="boolean"){r.removeAttribute(l);break}c=Nu(""+c),r.setAttribute(l,c);break;case"action":case"formAction":if(typeof c=="function"){r.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof v=="function"&&(l==="formAction"?(i!=="input"&&Qe(r,i,"name",m.name,m,null),Qe(r,i,"formEncType",m.formEncType,m,null),Qe(r,i,"formMethod",m.formMethod,m,null),Qe(r,i,"formTarget",m.formTarget,m,null)):(Qe(r,i,"encType",m.encType,m,null),Qe(r,i,"method",m.method,m,null),Qe(r,i,"target",m.target,m,null)));if(c==null||typeof c=="symbol"||typeof c=="boolean"){r.removeAttribute(l);break}c=Nu(""+c),r.setAttribute(l,c);break;case"onClick":c!=null&&(r.onclick=jc);break;case"onScroll":c!=null&&ze("scroll",r);break;case"onScrollEnd":c!=null&&ze("scrollend",r);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(a(61));if(l=c.__html,l!=null){if(m.children!=null)throw Error(a(60));r.innerHTML=l}}break;case"multiple":r.multiple=c&&typeof c!="function"&&typeof c!="symbol";break;case"muted":r.muted=c&&typeof c!="function"&&typeof c!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(c==null||typeof c=="function"||typeof c=="boolean"||typeof c=="symbol"){r.removeAttribute("xlink:href");break}l=Nu(""+c),r.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":c!=null&&typeof c!="function"&&typeof c!="symbol"?r.setAttribute(l,""+c):r.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":c&&typeof c!="function"&&typeof c!="symbol"?r.setAttribute(l,""):r.removeAttribute(l);break;case"capture":case"download":c===!0?r.setAttribute(l,""):c!==!1&&c!=null&&typeof c!="function"&&typeof c!="symbol"?r.setAttribute(l,c):r.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":c!=null&&typeof c!="function"&&typeof c!="symbol"&&!isNaN(c)&&1<=c?r.setAttribute(l,c):r.removeAttribute(l);break;case"rowSpan":case"start":c==null||typeof c=="function"||typeof c=="symbol"||isNaN(c)?r.removeAttribute(l):r.setAttribute(l,c);break;case"popover":ze("beforetoggle",r),ze("toggle",r),_u(r,"popover",c);break;case"xlinkActuate":wr(r,"http://www.w3.org/1999/xlink","xlink:actuate",c);break;case"xlinkArcrole":wr(r,"http://www.w3.org/1999/xlink","xlink:arcrole",c);break;case"xlinkRole":wr(r,"http://www.w3.org/1999/xlink","xlink:role",c);break;case"xlinkShow":wr(r,"http://www.w3.org/1999/xlink","xlink:show",c);break;case"xlinkTitle":wr(r,"http://www.w3.org/1999/xlink","xlink:title",c);break;case"xlinkType":wr(r,"http://www.w3.org/1999/xlink","xlink:type",c);break;case"xmlBase":wr(r,"http://www.w3.org/XML/1998/namespace","xml:base",c);break;case"xmlLang":wr(r,"http://www.w3.org/XML/1998/namespace","xml:lang",c);break;case"xmlSpace":wr(r,"http://www.w3.org/XML/1998/namespace","xml:space",c);break;case"is":_u(r,"is",c);break;case"innerText":case"textContent":break;default:(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")&&(l=yM.get(l)||l,_u(r,l,c))}}function Xh(r,i,l,c,m,v){switch(l){case"style":uy(r,c,v);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(a(61));if(l=c.__html,l!=null){if(m.children!=null)throw Error(a(60));r.innerHTML=l}}break;case"children":typeof c=="string"?zi(r,c):(typeof c=="number"||typeof c=="bigint")&&zi(r,""+c);break;case"onScroll":c!=null&&ze("scroll",r);break;case"onScrollEnd":c!=null&&ze("scrollend",r);break;case"onClick":c!=null&&(r.onclick=jc);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!F0.hasOwnProperty(l))e:{if(l[0]==="o"&&l[1]==="n"&&(m=l.endsWith("Capture"),i=l.slice(2,m?l.length-7:void 0),v=r[tn]||null,v=v!=null?v[l]:null,typeof v=="function"&&r.removeEventListener(i,v,m),typeof c=="function")){typeof v!="function"&&v!==null&&(l in r?r[l]=null:r.hasAttribute(l)&&r.removeAttribute(l)),r.addEventListener(i,c,m);break e}l in r?r[l]=c:c===!0?r.setAttribute(l,""):_u(r,l,c)}}}function Lt(r,i,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ze("error",r),ze("load",r);var c=!1,m=!1,v;for(v in l)if(l.hasOwnProperty(v)){var O=l[v];if(O!=null)switch(v){case"src":c=!0;break;case"srcSet":m=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Qe(r,i,v,O,l,null)}}m&&Qe(r,i,"srcSet",l.srcSet,l,null),c&&Qe(r,i,"src",l.src,l,null);return;case"input":ze("invalid",r);var C=v=O=m=null,_=null,B=null;for(c in l)if(l.hasOwnProperty(c)){var V=l[c];if(V!=null)switch(c){case"name":m=V;break;case"type":O=V;break;case"checked":_=V;break;case"defaultChecked":B=V;break;case"value":v=V;break;case"defaultValue":C=V;break;case"children":case"dangerouslySetInnerHTML":if(V!=null)throw Error(a(137,i));break;default:Qe(r,i,c,V,l,null)}}ay(r,v,C,_,B,O,m,!1),zu(r);return;case"select":ze("invalid",r),c=O=v=null;for(m in l)if(l.hasOwnProperty(m)&&(C=l[m],C!=null))switch(m){case"value":v=C;break;case"defaultValue":O=C;break;case"multiple":c=C;default:Qe(r,i,m,C,l,null)}i=v,l=O,r.multiple=!!c,i!=null?Di(r,!!c,i,!1):l!=null&&Di(r,!!c,l,!0);return;case"textarea":ze("invalid",r),v=m=c=null;for(O in l)if(l.hasOwnProperty(O)&&(C=l[O],C!=null))switch(O){case"value":c=C;break;case"defaultValue":m=C;break;case"children":v=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(a(91));break;default:Qe(r,i,O,C,l,null)}oy(r,c,m,v),zu(r);return;case"option":for(_ in l)if(l.hasOwnProperty(_)&&(c=l[_],c!=null))switch(_){case"selected":r.selected=c&&typeof c!="function"&&typeof c!="symbol";break;default:Qe(r,i,_,c,l,null)}return;case"dialog":ze("beforetoggle",r),ze("toggle",r),ze("cancel",r),ze("close",r);break;case"iframe":case"object":ze("load",r);break;case"video":case"audio":for(c=0;c<Cl.length;c++)ze(Cl[c],r);break;case"image":ze("error",r),ze("load",r);break;case"details":ze("toggle",r);break;case"embed":case"source":case"link":ze("error",r),ze("load",r);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(B in l)if(l.hasOwnProperty(B)&&(c=l[B],c!=null))switch(B){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Qe(r,i,B,c,l,null)}return;default:if(cd(i)){for(V in l)l.hasOwnProperty(V)&&(c=l[V],c!==void 0&&Xh(r,i,V,c,l,void 0));return}}for(C in l)l.hasOwnProperty(C)&&(c=l[C],c!=null&&Qe(r,i,C,c,l,null))}function H6(r,i,l,c){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var m=null,v=null,O=null,C=null,_=null,B=null,V=null;for(q in l){var J=l[q];if(l.hasOwnProperty(q)&&J!=null)switch(q){case"checked":break;case"value":break;case"defaultValue":_=J;default:c.hasOwnProperty(q)||Qe(r,i,q,null,c,J)}}for(var I in c){var q=c[I];if(J=l[I],c.hasOwnProperty(I)&&(q!=null||J!=null))switch(I){case"type":v=q;break;case"name":m=q;break;case"checked":B=q;break;case"defaultChecked":V=q;break;case"value":O=q;break;case"defaultValue":C=q;break;case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(a(137,i));break;default:q!==J&&Qe(r,i,I,q,c,J)}}ld(r,O,C,_,B,V,v,m);return;case"select":q=O=C=I=null;for(v in l)if(_=l[v],l.hasOwnProperty(v)&&_!=null)switch(v){case"value":break;case"multiple":q=_;default:c.hasOwnProperty(v)||Qe(r,i,v,null,c,_)}for(m in c)if(v=c[m],_=l[m],c.hasOwnProperty(m)&&(v!=null||_!=null))switch(m){case"value":I=v;break;case"defaultValue":C=v;break;case"multiple":O=v;default:v!==_&&Qe(r,i,m,v,c,_)}i=C,l=O,c=q,I!=null?Di(r,!!l,I,!1):!!c!=!!l&&(i!=null?Di(r,!!l,i,!0):Di(r,!!l,l?[]:"",!1));return;case"textarea":q=I=null;for(C in l)if(m=l[C],l.hasOwnProperty(C)&&m!=null&&!c.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:Qe(r,i,C,null,c,m)}for(O in c)if(m=c[O],v=l[O],c.hasOwnProperty(O)&&(m!=null||v!=null))switch(O){case"value":I=m;break;case"defaultValue":q=m;break;case"children":break;case"dangerouslySetInnerHTML":if(m!=null)throw Error(a(91));break;default:m!==v&&Qe(r,i,O,m,c,v)}iy(r,I,q);return;case"option":for(var Ee in l)if(I=l[Ee],l.hasOwnProperty(Ee)&&I!=null&&!c.hasOwnProperty(Ee))switch(Ee){case"selected":r.selected=!1;break;default:Qe(r,i,Ee,null,c,I)}for(_ in c)if(I=c[_],q=l[_],c.hasOwnProperty(_)&&I!==q&&(I!=null||q!=null))switch(_){case"selected":r.selected=I&&typeof I!="function"&&typeof I!="symbol";break;default:Qe(r,i,_,I,c,q)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ye in l)I=l[ye],l.hasOwnProperty(ye)&&I!=null&&!c.hasOwnProperty(ye)&&Qe(r,i,ye,null,c,I);for(B in c)if(I=c[B],q=l[B],c.hasOwnProperty(B)&&I!==q&&(I!=null||q!=null))switch(B){case"children":case"dangerouslySetInnerHTML":if(I!=null)throw Error(a(137,i));break;default:Qe(r,i,B,I,c,q)}return;default:if(cd(i)){for(var Fe in l)I=l[Fe],l.hasOwnProperty(Fe)&&I!==void 0&&!c.hasOwnProperty(Fe)&&Xh(r,i,Fe,void 0,c,I);for(V in c)I=c[V],q=l[V],!c.hasOwnProperty(V)||I===q||I===void 0&&q===void 0||Xh(r,i,V,I,c,q);return}}for(var R in l)I=l[R],l.hasOwnProperty(R)&&I!=null&&!c.hasOwnProperty(R)&&Qe(r,i,R,null,c,I);for(J in c)I=c[J],q=l[J],!c.hasOwnProperty(J)||I===q||I==null&&q==null||Qe(r,i,J,I,c,q)}var Vh=null,Zh=null;function Cc(r){return r.nodeType===9?r:r.ownerDocument}function l1(r){switch(r){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function u1(r,i){if(r===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return r===1&&i==="foreignObject"?0:r}function Qh(r,i){return r==="textarea"||r==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Fh=null;function Y6(){var r=window.event;return r&&r.type==="popstate"?r===Fh?!1:(Fh=r,!0):(Fh=null,!1)}var c1=typeof setTimeout=="function"?setTimeout:void 0,G6=typeof clearTimeout=="function"?clearTimeout:void 0,s1=typeof Promise=="function"?Promise:void 0,K6=typeof queueMicrotask=="function"?queueMicrotask:typeof s1<"u"?function(r){return s1.resolve(null).then(r).catch(X6)}:c1;function X6(r){setTimeout(function(){throw r})}function Aa(r){return r==="head"}function f1(r,i){var l=i,c=0,m=0;do{var v=l.nextSibling;if(r.removeChild(l),v&&v.nodeType===8)if(l=v.data,l==="/$"){if(0<c&&8>c){l=c;var O=r.ownerDocument;if(l&1&&kl(O.documentElement),l&2&&kl(O.body),l&4)for(l=O.head,kl(l),O=l.firstChild;O;){var C=O.nextSibling,_=O.nodeName;O[Go]||_==="SCRIPT"||_==="STYLE"||_==="LINK"&&O.rel.toLowerCase()==="stylesheet"||l.removeChild(O),O=C}}if(m===0){r.removeChild(v),$l(i);return}m--}else l==="$"||l==="$?"||l==="$!"?m++:c=l.charCodeAt(0)-48;else c=0;l=v}while(l);$l(i)}function Wh(r){var i=r.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var l=i;switch(i=i.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":Wh(l),rd(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}r.removeChild(l)}}function V6(r,i,l,c){for(;r.nodeType===1;){var m=l;if(r.nodeName.toLowerCase()!==i.toLowerCase()){if(!c&&(r.nodeName!=="INPUT"||r.type!=="hidden"))break}else if(c){if(!r[Go])switch(i){case"meta":if(!r.hasAttribute("itemprop"))break;return r;case"link":if(v=r.getAttribute("rel"),v==="stylesheet"&&r.hasAttribute("data-precedence"))break;if(v!==m.rel||r.getAttribute("href")!==(m.href==null||m.href===""?null:m.href)||r.getAttribute("crossorigin")!==(m.crossOrigin==null?null:m.crossOrigin)||r.getAttribute("title")!==(m.title==null?null:m.title))break;return r;case"style":if(r.hasAttribute("data-precedence"))break;return r;case"script":if(v=r.getAttribute("src"),(v!==(m.src==null?null:m.src)||r.getAttribute("type")!==(m.type==null?null:m.type)||r.getAttribute("crossorigin")!==(m.crossOrigin==null?null:m.crossOrigin))&&v&&r.hasAttribute("async")&&!r.hasAttribute("itemprop"))break;return r;default:return r}}else if(i==="input"&&r.type==="hidden"){var v=m.name==null?null:""+m.name;if(m.type==="hidden"&&r.getAttribute("name")===v)return r}else return r;if(r=Qn(r.nextSibling),r===null)break}return null}function Z6(r,i,l){if(i==="")return null;for(;r.nodeType!==3;)if((r.nodeType!==1||r.nodeName!=="INPUT"||r.type!=="hidden")&&!l||(r=Qn(r.nextSibling),r===null))return null;return r}function Jh(r){return r.data==="$!"||r.data==="$?"&&r.ownerDocument.readyState==="complete"}function Q6(r,i){var l=r.ownerDocument;if(r.data!=="$?"||l.readyState==="complete")i();else{var c=function(){i(),l.removeEventListener("DOMContentLoaded",c)};l.addEventListener("DOMContentLoaded",c),r._reactRetry=c}}function Qn(r){for(;r!=null;r=r.nextSibling){var i=r.nodeType;if(i===1||i===3)break;if(i===8){if(i=r.data,i==="$"||i==="$!"||i==="$?"||i==="F!"||i==="F")break;if(i==="/$")return null}}return r}var ep=null;function d1(r){r=r.previousSibling;for(var i=0;r;){if(r.nodeType===8){var l=r.data;if(l==="$"||l==="$!"||l==="$?"){if(i===0)return r;i--}else l==="/$"&&i++}r=r.previousSibling}return null}function h1(r,i,l){switch(i=Cc(l),r){case"html":if(r=i.documentElement,!r)throw Error(a(452));return r;case"head":if(r=i.head,!r)throw Error(a(453));return r;case"body":if(r=i.body,!r)throw Error(a(454));return r;default:throw Error(a(451))}}function kl(r){for(var i=r.attributes;i.length;)r.removeAttributeNode(i[0]);rd(r)}var Rn=new Map,p1=new Set;function Mc(r){return typeof r.getRootNode=="function"?r.getRootNode():r.nodeType===9?r:r.ownerDocument}var Nr=K.d;K.d={f:F6,r:W6,D:J6,C:ek,L:tk,m:nk,X:ak,S:rk,M:ik};function F6(){var r=Nr.f(),i=xc();return r||i}function W6(r){var i=Ci(r);i!==null&&i.tag===5&&i.type==="form"?Pb(i):Nr.r(r)}var uo=typeof document>"u"?null:document;function m1(r,i,l){var c=uo;if(c&&typeof i=="string"&&i){var m=Mn(i);m='link[rel="'+r+'"][href="'+m+'"]',typeof l=="string"&&(m+='[crossorigin="'+l+'"]'),p1.has(m)||(p1.add(m),r={rel:r,crossOrigin:l,href:i},c.querySelector(m)===null&&(i=c.createElement("link"),Lt(i,"link",r),jt(i),c.head.appendChild(i)))}}function J6(r){Nr.D(r),m1("dns-prefetch",r,null)}function ek(r,i){Nr.C(r,i),m1("preconnect",r,i)}function tk(r,i,l){Nr.L(r,i,l);var c=uo;if(c&&r&&i){var m='link[rel="preload"][as="'+Mn(i)+'"]';i==="image"&&l&&l.imageSrcSet?(m+='[imagesrcset="'+Mn(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(m+='[imagesizes="'+Mn(l.imageSizes)+'"]')):m+='[href="'+Mn(r)+'"]';var v=m;switch(i){case"style":v=co(r);break;case"script":v=so(r)}Rn.has(v)||(r=p({rel:"preload",href:i==="image"&&l&&l.imageSrcSet?void 0:r,as:i},l),Rn.set(v,r),c.querySelector(m)!==null||i==="style"&&c.querySelector(_l(v))||i==="script"&&c.querySelector(Dl(v))||(i=c.createElement("link"),Lt(i,"link",r),jt(i),c.head.appendChild(i)))}}function nk(r,i){Nr.m(r,i);var l=uo;if(l&&r){var c=i&&typeof i.as=="string"?i.as:"script",m='link[rel="modulepreload"][as="'+Mn(c)+'"][href="'+Mn(r)+'"]',v=m;switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":v=so(r)}if(!Rn.has(v)&&(r=p({rel:"modulepreload",href:r},i),Rn.set(v,r),l.querySelector(m)===null)){switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(Dl(v)))return}c=l.createElement("link"),Lt(c,"link",r),jt(c),l.head.appendChild(c)}}}function rk(r,i,l){Nr.S(r,i,l);var c=uo;if(c&&r){var m=Mi(c).hoistableStyles,v=co(r);i=i||"default";var O=m.get(v);if(!O){var C={loading:0,preload:null};if(O=c.querySelector(_l(v)))C.loading=5;else{r=p({rel:"stylesheet",href:r,"data-precedence":i},l),(l=Rn.get(v))&&tp(r,l);var _=O=c.createElement("link");jt(_),Lt(_,"link",r),_._p=new Promise(function(B,V){_.onload=B,_.onerror=V}),_.addEventListener("load",function(){C.loading|=1}),_.addEventListener("error",function(){C.loading|=2}),C.loading|=4,kc(O,i,c)}O={type:"stylesheet",instance:O,count:1,state:C},m.set(v,O)}}}function ak(r,i){Nr.X(r,i);var l=uo;if(l&&r){var c=Mi(l).hoistableScripts,m=so(r),v=c.get(m);v||(v=l.querySelector(Dl(m)),v||(r=p({src:r,async:!0},i),(i=Rn.get(m))&&np(r,i),v=l.createElement("script"),jt(v),Lt(v,"link",r),l.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},c.set(m,v))}}function ik(r,i){Nr.M(r,i);var l=uo;if(l&&r){var c=Mi(l).hoistableScripts,m=so(r),v=c.get(m);v||(v=l.querySelector(Dl(m)),v||(r=p({src:r,async:!0,type:"module"},i),(i=Rn.get(m))&&np(r,i),v=l.createElement("script"),jt(v),Lt(v,"link",r),l.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},c.set(m,v))}}function g1(r,i,l,c){var m=(m=qt.current)?Mc(m):null;if(!m)throw Error(a(446));switch(r){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(i=co(l.href),l=Mi(m).hoistableStyles,c=l.get(i),c||(c={type:"style",instance:null,count:0,state:null},l.set(i,c)),c):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){r=co(l.href);var v=Mi(m).hoistableStyles,O=v.get(r);if(O||(m=m.ownerDocument||m,O={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},v.set(r,O),(v=m.querySelector(_l(r)))&&!v._p&&(O.instance=v,O.state.loading=5),Rn.has(r)||(l={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},Rn.set(r,l),v||ok(m,r,l,O.state))),i&&c===null)throw Error(a(528,""));return O}if(i&&c!==null)throw Error(a(529,""));return null;case"script":return i=l.async,l=l.src,typeof l=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=so(l),l=Mi(m).hoistableScripts,c=l.get(i),c||(c={type:"script",instance:null,count:0,state:null},l.set(i,c)),c):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,r))}}function co(r){return'href="'+Mn(r)+'"'}function _l(r){return'link[rel="stylesheet"]['+r+"]"}function v1(r){return p({},r,{"data-precedence":r.precedence,precedence:null})}function ok(r,i,l,c){r.querySelector('link[rel="preload"][as="style"]['+i+"]")?c.loading=1:(i=r.createElement("link"),c.preload=i,i.addEventListener("load",function(){return c.loading|=1}),i.addEventListener("error",function(){return c.loading|=2}),Lt(i,"link",l),jt(i),r.head.appendChild(i))}function so(r){return'[src="'+Mn(r)+'"]'}function Dl(r){return"script[async]"+r}function y1(r,i,l){if(i.count++,i.instance===null)switch(i.type){case"style":var c=r.querySelector('style[data-href~="'+Mn(l.href)+'"]');if(c)return i.instance=c,jt(c),c;var m=p({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return c=(r.ownerDocument||r).createElement("style"),jt(c),Lt(c,"style",m),kc(c,l.precedence,r),i.instance=c;case"stylesheet":m=co(l.href);var v=r.querySelector(_l(m));if(v)return i.state.loading|=4,i.instance=v,jt(v),v;c=v1(l),(m=Rn.get(m))&&tp(c,m),v=(r.ownerDocument||r).createElement("link"),jt(v);var O=v;return O._p=new Promise(function(C,_){O.onload=C,O.onerror=_}),Lt(v,"link",c),i.state.loading|=4,kc(v,l.precedence,r),i.instance=v;case"script":return v=so(l.src),(m=r.querySelector(Dl(v)))?(i.instance=m,jt(m),m):(c=l,(m=Rn.get(v))&&(c=p({},l),np(c,m)),r=r.ownerDocument||r,m=r.createElement("script"),jt(m),Lt(m,"link",c),r.head.appendChild(m),i.instance=m);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(c=i.instance,i.state.loading|=4,kc(c,l.precedence,r));return i.instance}function kc(r,i,l){for(var c=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),m=c.length?c[c.length-1]:null,v=m,O=0;O<c.length;O++){var C=c[O];if(C.dataset.precedence===i)v=C;else if(v!==m)break}v?v.parentNode.insertBefore(r,v.nextSibling):(i=l.nodeType===9?l.head:l,i.insertBefore(r,i.firstChild))}function tp(r,i){r.crossOrigin==null&&(r.crossOrigin=i.crossOrigin),r.referrerPolicy==null&&(r.referrerPolicy=i.referrerPolicy),r.title==null&&(r.title=i.title)}function np(r,i){r.crossOrigin==null&&(r.crossOrigin=i.crossOrigin),r.referrerPolicy==null&&(r.referrerPolicy=i.referrerPolicy),r.integrity==null&&(r.integrity=i.integrity)}var _c=null;function b1(r,i,l){if(_c===null){var c=new Map,m=_c=new Map;m.set(l,c)}else m=_c,c=m.get(l),c||(c=new Map,m.set(l,c));if(c.has(r))return c;for(c.set(r,null),l=l.getElementsByTagName(r),m=0;m<l.length;m++){var v=l[m];if(!(v[Go]||v[Ht]||r==="link"&&v.getAttribute("rel")==="stylesheet")&&v.namespaceURI!=="http://www.w3.org/2000/svg"){var O=v.getAttribute(i)||"";O=r+O;var C=c.get(O);C?C.push(v):c.set(O,[v])}}return c}function x1(r,i,l){r=r.ownerDocument||r,r.head.insertBefore(l,i==="title"?r.querySelector("head > title"):null)}function lk(r,i,l){if(l===1||i.itemProp!=null)return!1;switch(r){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return r=i.disabled,typeof i.precedence=="string"&&r==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function w1(r){return!(r.type==="stylesheet"&&(r.state.loading&3)===0)}var zl=null;function uk(){}function ck(r,i,l){if(zl===null)throw Error(a(475));var c=zl;if(i.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var m=co(l.href),v=r.querySelector(_l(m));if(v){r=v._p,r!==null&&typeof r=="object"&&typeof r.then=="function"&&(c.count++,c=Dc.bind(c),r.then(c,c)),i.state.loading|=4,i.instance=v,jt(v);return}v=r.ownerDocument||r,l=v1(l),(m=Rn.get(m))&&tp(l,m),v=v.createElement("link"),jt(v);var O=v;O._p=new Promise(function(C,_){O.onload=C,O.onerror=_}),Lt(v,"link",l),i.instance=v}c.stylesheets===null&&(c.stylesheets=new Map),c.stylesheets.set(i,r),(r=i.state.preload)&&(i.state.loading&3)===0&&(c.count++,i=Dc.bind(c),r.addEventListener("load",i),r.addEventListener("error",i))}}function sk(){if(zl===null)throw Error(a(475));var r=zl;return r.stylesheets&&r.count===0&&rp(r,r.stylesheets),0<r.count?function(i){var l=setTimeout(function(){if(r.stylesheets&&rp(r,r.stylesheets),r.unsuspend){var c=r.unsuspend;r.unsuspend=null,c()}},6e4);return r.unsuspend=i,function(){r.unsuspend=null,clearTimeout(l)}}:null}function Dc(){if(this.count--,this.count===0){if(this.stylesheets)rp(this,this.stylesheets);else if(this.unsuspend){var r=this.unsuspend;this.unsuspend=null,r()}}}var zc=null;function rp(r,i){r.stylesheets=null,r.unsuspend!==null&&(r.count++,zc=new Map,i.forEach(fk,r),zc=null,Dc.call(r))}function fk(r,i){if(!(i.state.loading&4)){var l=zc.get(r);if(l)var c=l.get(null);else{l=new Map,zc.set(r,l);for(var m=r.querySelectorAll("link[data-precedence],style[data-precedence]"),v=0;v<m.length;v++){var O=m[v];(O.nodeName==="LINK"||O.getAttribute("media")!=="not all")&&(l.set(O.dataset.precedence,O),c=O)}c&&l.set(null,c)}m=i.instance,O=m.getAttribute("data-precedence"),v=l.get(O)||c,v===c&&l.set(null,m),l.set(O,m),this.count++,c=Dc.bind(this),m.addEventListener("load",c),m.addEventListener("error",c),v?v.parentNode.insertBefore(m,v.nextSibling):(r=r.nodeType===9?r.head:r,r.insertBefore(m,r.firstChild)),i.state.loading|=4}}var Pl={$$typeof:k,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function dk(r,i,l,c,m,v,O,C){this.tag=1,this.containerInfo=r,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Jf(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Jf(0),this.hiddenUpdates=Jf(null),this.identifierPrefix=c,this.onUncaughtError=m,this.onCaughtError=v,this.onRecoverableError=O,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=C,this.incompleteTransitions=new Map}function S1(r,i,l,c,m,v,O,C,_,B,V,J){return r=new dk(r,i,l,O,C,_,B,J),i=1,v===!0&&(i|=24),v=dn(3,null,null,i),r.current=v,v.stateNode=r,i=$d(),i.refCount++,r.pooledCache=i,i.refCount++,v.memoizedState={element:c,isDehydrated:l,cache:i},qd(v),r}function E1(r){return r?(r=Ii,r):Ii}function A1(r,i,l,c,m,v){m=E1(m),c.context===null?c.context=m:c.pendingContext=m,c=fa(i),c.payload={element:l},v=v===void 0?null:v,v!==null&&(c.callback=v),l=da(r,c,i),l!==null&&(vn(l,r,i),sl(l,r,i))}function O1(r,i){if(r=r.memoizedState,r!==null&&r.dehydrated!==null){var l=r.retryLane;r.retryLane=l!==0&&l<i?l:i}}function ap(r,i){O1(r,i),(r=r.alternate)&&O1(r,i)}function T1(r){if(r.tag===13){var i=Bi(r,67108864);i!==null&&vn(i,r,67108864),ap(r,67108864)}}var Pc=!0;function hk(r,i,l,c){var m=L.T;L.T=null;var v=K.p;try{K.p=2,ip(r,i,l,c)}finally{K.p=v,L.T=m}}function pk(r,i,l,c){var m=L.T;L.T=null;var v=K.p;try{K.p=8,ip(r,i,l,c)}finally{K.p=v,L.T=m}}function ip(r,i,l,c){if(Pc){var m=op(c);if(m===null)Kh(r,i,c,Nc,l),C1(r,c);else if(gk(m,r,i,l,c))c.stopPropagation();else if(C1(r,c),i&4&&-1<mk.indexOf(r)){for(;m!==null;){var v=Ci(m);if(v!==null)switch(v.tag){case 3:if(v=v.stateNode,v.current.memoizedState.isDehydrated){var O=Xn(v.pendingLanes);if(O!==0){var C=v;for(C.pendingLanes|=2,C.entangledLanes|=2;O;){var _=1<<31-st(O);C.entanglements[1]|=_,O&=~_}sr(v),(Ke&6)===0&&(yc=re()+500,jl(0))}}break;case 13:C=Bi(v,2),C!==null&&vn(C,v,2),xc(),ap(v,2)}if(v=op(c),v===null&&Kh(r,i,c,Nc,l),v===m)break;m=v}m!==null&&c.stopPropagation()}else Kh(r,i,c,null,l)}}function op(r){return r=fd(r),lp(r)}var Nc=null;function lp(r){if(Nc=null,r=ji(r),r!==null){var i=u(r);if(i===null)r=null;else{var l=i.tag;if(l===13){if(r=s(i),r!==null)return r;r=null}else if(l===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;r=null}else i!==r&&(r=null)}}return Nc=r,null}function j1(r){switch(r){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ie()){case Oe:return 2;case he:return 8;case de:case Pe:return 32;case He:return 268435456;default:return 32}default:return 32}}var up=!1,Oa=null,Ta=null,ja=null,Nl=new Map,Rl=new Map,Ca=[],mk="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function C1(r,i){switch(r){case"focusin":case"focusout":Oa=null;break;case"dragenter":case"dragleave":Ta=null;break;case"mouseover":case"mouseout":ja=null;break;case"pointerover":case"pointerout":Nl.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Rl.delete(i.pointerId)}}function Ll(r,i,l,c,m,v){return r===null||r.nativeEvent!==v?(r={blockedOn:i,domEventName:l,eventSystemFlags:c,nativeEvent:v,targetContainers:[m]},i!==null&&(i=Ci(i),i!==null&&T1(i)),r):(r.eventSystemFlags|=c,i=r.targetContainers,m!==null&&i.indexOf(m)===-1&&i.push(m),r)}function gk(r,i,l,c,m){switch(i){case"focusin":return Oa=Ll(Oa,r,i,l,c,m),!0;case"dragenter":return Ta=Ll(Ta,r,i,l,c,m),!0;case"mouseover":return ja=Ll(ja,r,i,l,c,m),!0;case"pointerover":var v=m.pointerId;return Nl.set(v,Ll(Nl.get(v)||null,r,i,l,c,m)),!0;case"gotpointercapture":return v=m.pointerId,Rl.set(v,Ll(Rl.get(v)||null,r,i,l,c,m)),!0}return!1}function M1(r){var i=ji(r.target);if(i!==null){var l=u(i);if(l!==null){if(i=l.tag,i===13){if(i=s(l),i!==null){r.blockedOn=i,cM(r.priority,function(){if(l.tag===13){var c=gn();c=ed(c);var m=Bi(l,c);m!==null&&vn(m,l,c),ap(l,c)}});return}}else if(i===3&&l.stateNode.current.memoizedState.isDehydrated){r.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}r.blockedOn=null}function Rc(r){if(r.blockedOn!==null)return!1;for(var i=r.targetContainers;0<i.length;){var l=op(r.nativeEvent);if(l===null){l=r.nativeEvent;var c=new l.constructor(l.type,l);sd=c,l.target.dispatchEvent(c),sd=null}else return i=Ci(l),i!==null&&T1(i),r.blockedOn=l,!1;i.shift()}return!0}function k1(r,i,l){Rc(r)&&l.delete(i)}function vk(){up=!1,Oa!==null&&Rc(Oa)&&(Oa=null),Ta!==null&&Rc(Ta)&&(Ta=null),ja!==null&&Rc(ja)&&(ja=null),Nl.forEach(k1),Rl.forEach(k1)}function Lc(r,i){r.blockedOn===i&&(r.blockedOn=null,up||(up=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,vk)))}var $c=null;function _1(r){$c!==r&&($c=r,e.unstable_scheduleCallback(e.unstable_NormalPriority,function(){$c===r&&($c=null);for(var i=0;i<r.length;i+=3){var l=r[i],c=r[i+1],m=r[i+2];if(typeof c!="function"){if(lp(c||l)===null)continue;break}var v=Ci(l);v!==null&&(r.splice(i,3),i-=3,lh(v,{pending:!0,data:m,method:l.method,action:c},c,m))}}))}function $l(r){function i(_){return Lc(_,r)}Oa!==null&&Lc(Oa,r),Ta!==null&&Lc(Ta,r),ja!==null&&Lc(ja,r),Nl.forEach(i),Rl.forEach(i);for(var l=0;l<Ca.length;l++){var c=Ca[l];c.blockedOn===r&&(c.blockedOn=null)}for(;0<Ca.length&&(l=Ca[0],l.blockedOn===null);)M1(l),l.blockedOn===null&&Ca.shift();if(l=(r.ownerDocument||r).$$reactFormReplay,l!=null)for(c=0;c<l.length;c+=3){var m=l[c],v=l[c+1],O=m[tn]||null;if(typeof v=="function")O||_1(l);else if(O){var C=null;if(v&&v.hasAttribute("formAction")){if(m=v,O=v[tn]||null)C=O.formAction;else if(lp(m)!==null)continue}else C=O.action;typeof C=="function"?l[c+1]=C:(l.splice(c,3),c-=3),_1(l)}}}function cp(r){this._internalRoot=r}Uc.prototype.render=cp.prototype.render=function(r){var i=this._internalRoot;if(i===null)throw Error(a(409));var l=i.current,c=gn();A1(l,c,r,i,null,null)},Uc.prototype.unmount=cp.prototype.unmount=function(){var r=this._internalRoot;if(r!==null){this._internalRoot=null;var i=r.containerInfo;A1(r.current,2,null,r,null,null),xc(),i[Ti]=null}};function Uc(r){this._internalRoot=r}Uc.prototype.unstable_scheduleHydration=function(r){if(r){var i=V0();r={blockedOn:null,target:r,priority:i};for(var l=0;l<Ca.length&&i!==0&&i<Ca[l].priority;l++);Ca.splice(l,0,r),l===0&&M1(r)}};var D1=t.version;if(D1!=="19.1.1")throw Error(a(527,D1,"19.1.1"));K.findDOMNode=function(r){var i=r._reactInternals;if(i===void 0)throw typeof r.render=="function"?Error(a(188)):(r=Object.keys(r).join(","),Error(a(268,r)));return r=d(i),r=r!==null?h(r):null,r=r===null?null:r.stateNode,r};var yk={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:L,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Bc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Bc.isDisabled&&Bc.supportsFiber)try{xe=Bc.inject(yk),_e=Bc}catch{}}return Il.createRoot=function(r,i){if(!o(r))throw Error(a(299));var l=!1,c="",m=Vb,v=Zb,O=Qb,C=null;return i!=null&&(i.unstable_strictMode===!0&&(l=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onUncaughtError!==void 0&&(m=i.onUncaughtError),i.onCaughtError!==void 0&&(v=i.onCaughtError),i.onRecoverableError!==void 0&&(O=i.onRecoverableError),i.unstable_transitionCallbacks!==void 0&&(C=i.unstable_transitionCallbacks)),i=S1(r,1,!1,null,null,l,c,m,v,O,C,null),r[Ti]=i.current,Gh(r),new cp(i)},Il.hydrateRoot=function(r,i,l){if(!o(r))throw Error(a(299));var c=!1,m="",v=Vb,O=Zb,C=Qb,_=null,B=null;return l!=null&&(l.unstable_strictMode===!0&&(c=!0),l.identifierPrefix!==void 0&&(m=l.identifierPrefix),l.onUncaughtError!==void 0&&(v=l.onUncaughtError),l.onCaughtError!==void 0&&(O=l.onCaughtError),l.onRecoverableError!==void 0&&(C=l.onRecoverableError),l.unstable_transitionCallbacks!==void 0&&(_=l.unstable_transitionCallbacks),l.formState!==void 0&&(B=l.formState)),i=S1(r,1,!0,i,l??null,c,m,v,O,C,_,B),i.context=E1(null),l=i.current,c=gn(),c=ed(c),m=fa(c),m.callback=null,da(l,m,c),l=c,i.current.lanes=l,Yo(i,l),sr(i),r[Ti]=i.current,Gh(r),new Uc(i)},Il.version="19.1.1",Il}var G1;function Vk(){if(G1)return pp.exports;G1=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch{}}return e(),pp.exports=Xk(),pp.exports}var Zk=Vk();/**
 * react-router v7.9.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var K1="popstate";function Qk(e={}){function t(a,o){let{pathname:u,search:s,hash:f}=a.location;return tg("",{pathname:u,search:s,hash:f},o.state&&o.state.usr||null,o.state&&o.state.key||"default")}function n(a,o){return typeof o=="string"?o:au(o)}return Wk(t,n,null,e)}function lt(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function rr(e,t){if(!e)try{throw new Error(t)}catch{}}function Fk(){return Math.random().toString(36).substring(2,10)}function X1(e,t){return{usr:e.state,key:e.key,idx:t}}function tg(e,t,n=null,a){return{pathname:typeof e=="string"?e:e.pathname,search:"",hash:"",...typeof t=="string"?ko(t):t,state:n,key:t&&t.key||a||Fk()}}function au({pathname:e="/",search:t="",hash:n=""}){return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),n&&n!=="#"&&(e+=n.charAt(0)==="#"?n:"#"+n),e}function ko(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let a=e.indexOf("?");a>=0&&(t.search=e.substring(a),e=e.substring(0,a)),e&&(t.pathname=e)}return t}function Wk(e,t,n,a={}){let{window:o=document.defaultView,v5Compat:u=!1}=a,s=o.history,f="POP",d=null,h=p();h==null&&(h=0,s.replaceState({...s.state,idx:h},""));function p(){return(s.state||{idx:null}).idx}function g(){f="POP";let w=p(),j=w==null?null:w-h;h=w,d&&d({action:f,location:E.location,delta:j})}function y(w,j){f="PUSH";let M=tg(E.location,w,j);h=p()+1;let k=X1(M,h),N=E.createHref(M);try{s.pushState(k,"",N)}catch(D){if(D instanceof DOMException&&D.name==="DataCloneError")throw D;o.location.assign(N)}u&&d&&d({action:f,location:E.location,delta:1})}function b(w,j){f="REPLACE";let M=tg(E.location,w,j);h=p();let k=X1(M,h),N=E.createHref(M);s.replaceState(k,"",N),u&&d&&d({action:f,location:E.location,delta:0})}function S(w){return Jk(w)}let E={get action(){return f},get location(){return e(o,s)},listen(w){if(d)throw new Error("A history only accepts one active listener");return o.addEventListener(K1,g),d=w,()=>{o.removeEventListener(K1,g),d=null}},createHref(w){return t(o,w)},createURL:S,encodeLocation(w){let j=S(w);return{pathname:j.pathname,search:j.search,hash:j.hash}},push:y,replace:b,go(w){return s.go(w)}};return E}function Jk(e,t=!1){let n="http://localhost";typeof window<"u"&&(n=window.location.origin!=="null"?window.location.origin:window.location.href),lt(n,"No window.location.(origin|href) available to create URL");let a=typeof e=="string"?e:au(e);return a=a.replace(/ $/,"%20"),!t&&a.startsWith("//")&&(a=n+a),new URL(a,n)}function tA(e,t,n="/"){return e3(e,t,n,!1)}function e3(e,t,n,a){let o=typeof t=="string"?ko(t):t,u=Xr(o.pathname||"/",n);if(u==null)return null;let s=nA(e);t3(s);let f=null;for(let d=0;f==null&&d<s.length;++d){let h=d3(u);f=s3(s[d],h,a)}return f}function nA(e,t=[],n=[],a="",o=!1){let u=(s,f,d=o,h)=>{let p={relativePath:h===void 0?s.path||"":h,caseSensitive:s.caseSensitive===!0,childrenIndex:f,route:s};if(p.relativePath.startsWith("/")){if(!p.relativePath.startsWith(a)&&d)return;lt(p.relativePath.startsWith(a),`Absolute route path "${p.relativePath}" nested under path "${a}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),p.relativePath=p.relativePath.slice(a.length)}let g=Hr([a,p.relativePath]),y=n.concat(p);s.children&&s.children.length>0&&(lt(s.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${g}".`),nA(s.children,t,y,g,d)),!(s.path==null&&!s.index)&&t.push({path:g,score:u3(g,s.index),routesMeta:y})};return e.forEach((s,f)=>{if(s.path===""||!s.path?.includes("?"))u(s,f);else for(let d of rA(s.path))u(s,f,!0,d)}),t}function rA(e){let t=e.split("/");if(t.length===0)return[];let[n,...a]=t,o=n.endsWith("?"),u=n.replace(/\?$/,"");if(a.length===0)return o?[u,""]:[u];let s=rA(a.join("/")),f=[];return f.push(...s.map(d=>d===""?u:[u,d].join("/"))),o&&f.push(...s),f.map(d=>e.startsWith("/")&&d===""?"/":d)}function t3(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:c3(t.routesMeta.map(a=>a.childrenIndex),n.routesMeta.map(a=>a.childrenIndex)))}var n3=/^:[\w-]+$/,r3=3,a3=2,i3=1,o3=10,l3=-2,V1=e=>e==="*";function u3(e,t){let n=e.split("/"),a=n.length;return n.some(V1)&&(a+=l3),t&&(a+=a3),n.filter(o=>!V1(o)).reduce((o,u)=>o+(n3.test(u)?r3:u===""?i3:o3),a)}function c3(e,t){return e.length===t.length&&e.slice(0,-1).every((a,o)=>a===t[o])?e[e.length-1]-t[t.length-1]:0}function s3(e,t,n=!1){let{routesMeta:a}=e,o={},u="/",s=[];for(let f=0;f<a.length;++f){let d=a[f],h=f===a.length-1,p=u==="/"?t:t.slice(u.length)||"/",g=Ms({path:d.relativePath,caseSensitive:d.caseSensitive,end:h},p),y=d.route;if(!g&&h&&n&&!a[a.length-1].route.index&&(g=Ms({path:d.relativePath,caseSensitive:d.caseSensitive,end:!1},p)),!g)return null;Object.assign(o,g.params),s.push({params:o,pathname:Hr([u,g.pathname]),pathnameBase:g3(Hr([u,g.pathnameBase])),route:y}),g.pathnameBase!=="/"&&(u=Hr([u,g.pathnameBase]))}return s}function Ms(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,a]=f3(e.path,e.caseSensitive,e.end),o=t.match(n);if(!o)return null;let u=o[0],s=u.replace(/(.)\/+$/,"$1"),f=o.slice(1);return{params:a.reduce((h,{paramName:p,isOptional:g},y)=>{if(p==="*"){let S=f[y]||"";s=u.slice(0,u.length-S.length).replace(/(.)\/+$/,"$1")}const b=f[y];return g&&!b?h[p]=void 0:h[p]=(b||"").replace(/%2F/g,"/"),h},{}),pathname:u,pathnameBase:s,pattern:e}}function f3(e,t=!1,n=!0){rr(e==="*"||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let a=[],o="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(s,f,d)=>(a.push({paramName:f,isOptional:d!=null}),d?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return e.endsWith("*")?(a.push({paramName:"*"}),o+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?o+="\\/*$":e!==""&&e!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,t?void 0:"i"),a]}function d3(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return rr(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Xr(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,a=e.charAt(n);return a&&a!=="/"?null:e.slice(n)||"/"}function h3(e,t="/"){let{pathname:n,search:a="",hash:o=""}=typeof e=="string"?ko(e):e;return{pathname:n?n.startsWith("/")?n:p3(n,t):t,search:v3(a),hash:y3(o)}}function p3(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(o=>{o===".."?n.length>1&&n.pop():o!=="."&&n.push(o)}),n.length>1?n.join("/"):"/"}function vp(e,t,n,a){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(a)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function m3(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function ev(e){let t=m3(e);return t.map((n,a)=>a===t.length-1?n.pathname:n.pathnameBase)}function tv(e,t,n,a=!1){let o;typeof e=="string"?o=ko(e):(o={...e},lt(!o.pathname||!o.pathname.includes("?"),vp("?","pathname","search",o)),lt(!o.pathname||!o.pathname.includes("#"),vp("#","pathname","hash",o)),lt(!o.search||!o.search.includes("#"),vp("#","search","hash",o)));let u=e===""||o.pathname==="",s=u?"/":o.pathname,f;if(s==null)f=n;else{let g=t.length-1;if(!a&&s.startsWith("..")){let y=s.split("/");for(;y[0]==="..";)y.shift(),g-=1;o.pathname=y.join("/")}f=g>=0?t[g]:"/"}let d=h3(o,f),h=s&&s!=="/"&&s.endsWith("/"),p=(u||s===".")&&n.endsWith("/");return!d.pathname.endsWith("/")&&(h||p)&&(d.pathname+="/"),d}var Hr=e=>e.join("/").replace(/\/\/+/g,"/"),g3=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),v3=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,y3=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function b3(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}var aA=["POST","PUT","PATCH","DELETE"];new Set(aA);var x3=["GET",...aA];new Set(x3);var _o=x.createContext(null);_o.displayName="DataRouter";var gf=x.createContext(null);gf.displayName="DataRouterState";x.createContext(!1);var iA=x.createContext({isTransitioning:!1});iA.displayName="ViewTransition";var w3=x.createContext(new Map);w3.displayName="Fetchers";var S3=x.createContext(null);S3.displayName="Await";var ir=x.createContext(null);ir.displayName="Navigation";var gu=x.createContext(null);gu.displayName="Location";var br=x.createContext({outlet:null,matches:[],isDataRoute:!1});br.displayName="Route";var nv=x.createContext(null);nv.displayName="RouteError";function E3(e,{relative:t}={}){lt(Do(),"useHref() may be used only in the context of a <Router> component.");let{basename:n,navigator:a}=x.useContext(ir),{hash:o,pathname:u,search:s}=vu(e,{relative:t}),f=u;return n!=="/"&&(f=u==="/"?n:Hr([n,u])),a.createHref({pathname:f,search:s,hash:o})}function Do(){return x.useContext(gu)!=null}function La(){return lt(Do(),"useLocation() may be used only in the context of a <Router> component."),x.useContext(gu).location}var oA="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function lA(e){x.useContext(ir).static||x.useLayoutEffect(e)}function uA(){let{isDataRoute:e}=x.useContext(br);return e?R3():A3()}function A3(){lt(Do(),"useNavigate() may be used only in the context of a <Router> component.");let e=x.useContext(_o),{basename:t,navigator:n}=x.useContext(ir),{matches:a}=x.useContext(br),{pathname:o}=La(),u=JSON.stringify(ev(a)),s=x.useRef(!1);return lA(()=>{s.current=!0}),x.useCallback((d,h={})=>{if(rr(s.current,oA),!s.current)return;if(typeof d=="number"){n.go(d);return}let p=tv(d,JSON.parse(u),o,h.relative==="path");e==null&&t!=="/"&&(p.pathname=p.pathname==="/"?t:Hr([t,p.pathname])),(h.replace?n.replace:n.push)(p,h.state,h)},[t,n,u,o,e])}x.createContext(null);function vu(e,{relative:t}={}){let{matches:n}=x.useContext(br),{pathname:a}=La(),o=JSON.stringify(ev(n));return x.useMemo(()=>tv(e,JSON.parse(o),a,t==="path"),[e,o,a,t])}function O3(e,t){return cA(e,t)}function cA(e,t,n,a,o){lt(Do(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=x.useContext(ir),{matches:s}=x.useContext(br),f=s[s.length-1],d=f?f.params:{},h=f?f.pathname:"/",p=f?f.pathnameBase:"/",g=f&&f.route;{let M=g&&g.path||"";sA(h,!g||M.endsWith("*")||M.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${h}" (under <Route path="${M}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${M}"> to <Route path="${M==="/"?"*":`${M}/*`}">.`)}let y=La(),b;if(t){let M=typeof t=="string"?ko(t):t;lt(p==="/"||M.pathname?.startsWith(p),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${p}" but pathname "${M.pathname}" was given in the \`location\` prop.`),b=M}else b=y;let S=b.pathname||"/",E=S;if(p!=="/"){let M=p.replace(/^\//,"").split("/");E="/"+S.replace(/^\//,"").split("/").slice(M.length).join("/")}let w=tA(e,{pathname:E});rr(g||w!=null,`No routes matched location "${b.pathname}${b.search}${b.hash}" `),rr(w==null||w[w.length-1].route.element!==void 0||w[w.length-1].route.Component!==void 0||w[w.length-1].route.lazy!==void 0,`Matched leaf route at location "${b.pathname}${b.search}${b.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let j=k3(w&&w.map(M=>Object.assign({},M,{params:Object.assign({},d,M.params),pathname:Hr([p,u.encodeLocation?u.encodeLocation(M.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathname]),pathnameBase:M.pathnameBase==="/"?p:Hr([p,u.encodeLocation?u.encodeLocation(M.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathnameBase])})),s,n,a,o);return t&&j?x.createElement(gu.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...b},navigationType:"POP"}},j):j}function T3(){let e=N3(),t=b3(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,a="rgba(200,200,200, 0.5)",o={padding:"0.5rem",backgroundColor:a},u={padding:"2px 4px",backgroundColor:a},s=null;return s=x.createElement(x.Fragment,null,x.createElement("p",null,"💿 Hey developer 👋"),x.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",x.createElement("code",{style:u},"ErrorBoundary")," or"," ",x.createElement("code",{style:u},"errorElement")," prop on your route.")),x.createElement(x.Fragment,null,x.createElement("h2",null,"Unexpected Application Error!"),x.createElement("h3",{style:{fontStyle:"italic"}},t),n?x.createElement("pre",{style:o},n):null,s)}var j3=x.createElement(T3,null),C3=class extends x.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.unstable_onError&&this.props.unstable_onError(e,t)}render(){return this.state.error!==void 0?x.createElement(br.Provider,{value:this.props.routeContext},x.createElement(nv.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function M3({routeContext:e,match:t,children:n}){let a=x.useContext(_o);return a&&a.static&&a.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=t.route.id),x.createElement(br.Provider,{value:e},n)}function k3(e,t=[],n=null,a=null,o=null){if(e==null){if(!n)return null;if(n.errors)e=n.matches;else if(t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let u=e,s=n?.errors;if(s!=null){let h=u.findIndex(p=>p.route.id&&s?.[p.route.id]!==void 0);lt(h>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(s).join(",")}`),u=u.slice(0,Math.min(u.length,h+1))}let f=!1,d=-1;if(n)for(let h=0;h<u.length;h++){let p=u[h];if((p.route.HydrateFallback||p.route.hydrateFallbackElement)&&(d=h),p.route.id){let{loaderData:g,errors:y}=n,b=p.route.loader&&!g.hasOwnProperty(p.route.id)&&(!y||y[p.route.id]===void 0);if(p.route.lazy||b){f=!0,d>=0?u=u.slice(0,d+1):u=[u[0]];break}}}return u.reduceRight((h,p,g)=>{let y,b=!1,S=null,E=null;n&&(y=s&&p.route.id?s[p.route.id]:void 0,S=p.route.errorElement||j3,f&&(d<0&&g===0?(sA("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),b=!0,E=null):d===g&&(b=!0,E=p.route.hydrateFallbackElement||null)));let w=t.concat(u.slice(0,g+1)),j=()=>{let M;return y?M=S:b?M=E:p.route.Component?M=x.createElement(p.route.Component,null):p.route.element?M=p.route.element:M=h,x.createElement(M3,{match:p,routeContext:{outlet:h,matches:w,isDataRoute:n!=null},children:M})};return n&&(p.route.ErrorBoundary||p.route.errorElement||g===0)?x.createElement(C3,{location:n.location,revalidation:n.revalidation,component:S,error:y,children:j(),routeContext:{outlet:null,matches:w,isDataRoute:!0},unstable_onError:a}):j()},null)}function rv(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function _3(e){let t=x.useContext(_o);return lt(t,rv(e)),t}function D3(e){let t=x.useContext(gf);return lt(t,rv(e)),t}function z3(e){let t=x.useContext(br);return lt(t,rv(e)),t}function av(e){let t=z3(e),n=t.matches[t.matches.length-1];return lt(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function P3(){return av("useRouteId")}function N3(){let e=x.useContext(nv),t=D3("useRouteError"),n=av("useRouteError");return e!==void 0?e:t.errors?.[n]}function R3(){let{router:e}=_3("useNavigate"),t=av("useNavigate"),n=x.useRef(!1);return lA(()=>{n.current=!0}),x.useCallback(async(o,u={})=>{rr(n.current,oA),n.current&&(typeof o=="number"?e.navigate(o):await e.navigate(o,{fromRouteId:t,...u}))},[e,t])}var Z1={};function sA(e,t,n){!t&&!Z1[e]&&(Z1[e]=!0,rr(!1,n))}x.memo(L3);function L3({routes:e,future:t,state:n,unstable_onError:a}){return cA(e,void 0,n,a,t)}function $3({to:e,replace:t,state:n,relative:a}){lt(Do(),"<Navigate> may be used only in the context of a <Router> component.");let{static:o}=x.useContext(ir);rr(!o,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:u}=x.useContext(br),{pathname:s}=La(),f=uA(),d=tv(e,ev(u),s,a==="path"),h=JSON.stringify(d);return x.useEffect(()=>{f(JSON.parse(h),{replace:t,state:n,relative:a})},[f,h,a,t,n]),null}function ng(e){lt(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function U3({basename:e="/",children:t=null,location:n,navigationType:a="POP",navigator:o,static:u=!1}){lt(!Do(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let s=e.replace(/^\/*/,"/"),f=x.useMemo(()=>({basename:s,navigator:o,static:u,future:{}}),[s,o,u]);typeof n=="string"&&(n=ko(n));let{pathname:d="/",search:h="",hash:p="",state:g=null,key:y="default"}=n,b=x.useMemo(()=>{let S=Xr(d,s);return S==null?null:{location:{pathname:S,search:h,hash:p,state:g,key:y},navigationType:a}},[s,d,h,p,g,y,a]);return rr(b!=null,`<Router basename="${s}"> is not able to match the URL "${d}${h}${p}" because it does not start with the basename, so the <Router> won't render anything.`),b==null?null:x.createElement(ir.Provider,{value:f},x.createElement(gu.Provider,{children:t,value:b}))}function B3({children:e,location:t}){return O3(rg(e),t)}function rg(e,t=[]){let n=[];return x.Children.forEach(e,(a,o)=>{if(!x.isValidElement(a))return;let u=[...t,o];if(a.type===x.Fragment){n.push.apply(n,rg(a.props.children,u));return}lt(a.type===ng,`[${typeof a.type=="string"?a.type:a.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),lt(!a.props.index||!a.props.children,"An index route cannot have child routes.");let s={id:a.props.id||u.join("-"),caseSensitive:a.props.caseSensitive,element:a.props.element,Component:a.props.Component,index:a.props.index,path:a.props.path,middleware:a.props.middleware,loader:a.props.loader,action:a.props.action,hydrateFallbackElement:a.props.hydrateFallbackElement,HydrateFallback:a.props.HydrateFallback,errorElement:a.props.errorElement,ErrorBoundary:a.props.ErrorBoundary,hasErrorBoundary:a.props.hasErrorBoundary===!0||a.props.ErrorBoundary!=null||a.props.errorElement!=null,shouldRevalidate:a.props.shouldRevalidate,handle:a.props.handle,lazy:a.props.lazy};a.props.children&&(s.children=rg(a.props.children,u)),n.push(s)}),n}var Ss="get",Es="application/x-www-form-urlencoded";function vf(e){return e!=null&&typeof e.tagName=="string"}function I3(e){return vf(e)&&e.tagName.toLowerCase()==="button"}function q3(e){return vf(e)&&e.tagName.toLowerCase()==="form"}function H3(e){return vf(e)&&e.tagName.toLowerCase()==="input"}function Y3(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function G3(e,t){return e.button===0&&(!t||t==="_self")&&!Y3(e)}var Gc=null;function K3(){if(Gc===null)try{new FormData(document.createElement("form"),0),Gc=!1}catch{Gc=!0}return Gc}var X3=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function yp(e){return e!=null&&!X3.has(e)?(rr(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Es}"`),null):e}function V3(e,t){let n,a,o,u,s;if(q3(e)){let f=e.getAttribute("action");a=f?Xr(f,t):null,n=e.getAttribute("method")||Ss,o=yp(e.getAttribute("enctype"))||Es,u=new FormData(e)}else if(I3(e)||H3(e)&&(e.type==="submit"||e.type==="image")){let f=e.form;if(f==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let d=e.getAttribute("formaction")||f.getAttribute("action");if(a=d?Xr(d,t):null,n=e.getAttribute("formmethod")||f.getAttribute("method")||Ss,o=yp(e.getAttribute("formenctype"))||yp(f.getAttribute("enctype"))||Es,u=new FormData(f,e),!K3()){let{name:h,type:p,value:g}=e;if(p==="image"){let y=h?`${h}.`:"";u.append(`${y}x`,"0"),u.append(`${y}y`,"0")}else h&&u.append(h,g)}}else{if(vf(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');n=Ss,a=null,o=Es,s=e}return u&&o==="text/plain"&&(s=u,u=void 0),{action:a,method:n.toLowerCase(),encType:o,formData:u,body:s}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function iv(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Z3(e,t,n){let a=typeof e=="string"?new URL(e,typeof window>"u"?"server://singlefetch/":window.location.origin):e;return a.pathname==="/"?a.pathname=`_root.${n}`:t&&Xr(a.pathname,t)==="/"?a.pathname=`${t.replace(/\/$/,"")}/_root.${n}`:a.pathname=`${a.pathname.replace(/\/$/,"")}.${n}`,a}async function Q3(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch{return window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function F3(e){return e==null?!1:e.href==null?e.rel==="preload"&&typeof e.imageSrcSet=="string"&&typeof e.imageSizes=="string":typeof e.rel=="string"&&typeof e.href=="string"}async function W3(e,t,n){let a=await Promise.all(e.map(async o=>{let u=t.routes[o.route.id];if(u){let s=await Q3(u,n);return s.links?s.links():[]}return[]}));return n4(a.flat(1).filter(F3).filter(o=>o.rel==="stylesheet"||o.rel==="preload").map(o=>o.rel==="stylesheet"?{...o,rel:"prefetch",as:"style"}:{...o,rel:"prefetch"}))}function Q1(e,t,n,a,o,u){let s=(d,h)=>n[h]?d.route.id!==n[h].route.id:!0,f=(d,h)=>n[h].pathname!==d.pathname||n[h].route.path?.endsWith("*")&&n[h].params["*"]!==d.params["*"];return u==="assets"?t.filter((d,h)=>s(d,h)||f(d,h)):u==="data"?t.filter((d,h)=>{let p=a.routes[d.route.id];if(!p||!p.hasLoader)return!1;if(s(d,h)||f(d,h))return!0;if(d.route.shouldRevalidate){let g=d.route.shouldRevalidate({currentUrl:new URL(o.pathname+o.search+o.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:d.params,defaultShouldRevalidate:!0});if(typeof g=="boolean")return g}return!0}):[]}function J3(e,t,{includeHydrateFallback:n}={}){return e4(e.map(a=>{let o=t.routes[a.route.id];if(!o)return[];let u=[o.module];return o.clientActionModule&&(u=u.concat(o.clientActionModule)),o.clientLoaderModule&&(u=u.concat(o.clientLoaderModule)),n&&o.hydrateFallbackModule&&(u=u.concat(o.hydrateFallbackModule)),o.imports&&(u=u.concat(o.imports)),u}).flat(1))}function e4(e){return[...new Set(e)]}function t4(e){let t={},n=Object.keys(e).sort();for(let a of n)t[a]=e[a];return t}function n4(e,t){let n=new Set;return new Set(t),e.reduce((a,o)=>{let u=JSON.stringify(t4(o));return n.has(u)||(n.add(u),a.push({key:u,link:o})),a},[])}function fA(){let e=x.useContext(_o);return iv(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}function r4(){let e=x.useContext(gf);return iv(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}var ov=x.createContext(void 0);ov.displayName="FrameworkContext";function dA(){let e=x.useContext(ov);return iv(e,"You must render this element inside a <HydratedRouter> element"),e}function a4(e,t){let n=x.useContext(ov),[a,o]=x.useState(!1),[u,s]=x.useState(!1),{onFocus:f,onBlur:d,onMouseEnter:h,onMouseLeave:p,onTouchStart:g}=t,y=x.useRef(null);x.useEffect(()=>{if(e==="render"&&s(!0),e==="viewport"){let E=j=>{j.forEach(M=>{s(M.isIntersecting)})},w=new IntersectionObserver(E,{threshold:.5});return y.current&&w.observe(y.current),()=>{w.disconnect()}}},[e]),x.useEffect(()=>{if(a){let E=setTimeout(()=>{s(!0)},100);return()=>{clearTimeout(E)}}},[a]);let b=()=>{o(!0)},S=()=>{o(!1),s(!1)};return n?e!=="intent"?[u,y,{}]:[u,y,{onFocus:ql(f,b),onBlur:ql(d,S),onMouseEnter:ql(h,b),onMouseLeave:ql(p,S),onTouchStart:ql(g,b)}]:[!1,y,{}]}function ql(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function i4({page:e,...t}){let{router:n}=fA(),a=x.useMemo(()=>tA(n.routes,e,n.basename),[n.routes,e,n.basename]);return a?x.createElement(l4,{page:e,matches:a,...t}):null}function o4(e){let{manifest:t,routeModules:n}=dA(),[a,o]=x.useState([]);return x.useEffect(()=>{let u=!1;return W3(e,t,n).then(s=>{u||o(s)}),()=>{u=!0}},[e,t,n]),a}function l4({page:e,matches:t,...n}){let a=La(),{manifest:o,routeModules:u}=dA(),{basename:s}=fA(),{loaderData:f,matches:d}=r4(),h=x.useMemo(()=>Q1(e,t,d,o,a,"data"),[e,t,d,o,a]),p=x.useMemo(()=>Q1(e,t,d,o,a,"assets"),[e,t,d,o,a]),g=x.useMemo(()=>{if(e===a.pathname+a.search+a.hash)return[];let S=new Set,E=!1;if(t.forEach(j=>{let M=o.routes[j.route.id];!M||!M.hasLoader||(!h.some(k=>k.route.id===j.route.id)&&j.route.id in f&&u[j.route.id]?.shouldRevalidate||M.hasClientLoader?E=!0:S.add(j.route.id))}),S.size===0)return[];let w=Z3(e,s,"data");return E&&S.size>0&&w.searchParams.set("_routes",t.filter(j=>S.has(j.route.id)).map(j=>j.route.id).join(",")),[w.pathname+w.search]},[s,f,a,o,h,t,e,u]),y=x.useMemo(()=>J3(p,o),[p,o]),b=o4(p);return x.createElement(x.Fragment,null,g.map(S=>x.createElement("link",{key:S,rel:"prefetch",as:"fetch",href:S,...n})),y.map(S=>x.createElement("link",{key:S,rel:"modulepreload",href:S,...n})),b.map(({key:S,link:E})=>x.createElement("link",{key:S,nonce:n.nonce,...E})))}function u4(...e){return t=>{e.forEach(n=>{typeof n=="function"?n(t):n!=null&&(n.current=t)})}}var hA=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{hA&&(window.__reactRouterVersion="7.9.4")}catch{}function c4({basename:e,children:t,window:n}){let a=x.useRef();a.current==null&&(a.current=Qk({window:n,v5Compat:!0}));let o=a.current,[u,s]=x.useState({action:o.action,location:o.location}),f=x.useCallback(d=>{x.startTransition(()=>s(d))},[s]);return x.useLayoutEffect(()=>o.listen(f),[o,f]),x.createElement(U3,{basename:e,children:t,location:u.location,navigationType:u.action,navigator:o})}var pA=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,mA=x.forwardRef(function({onClick:t,discover:n="render",prefetch:a="none",relative:o,reloadDocument:u,replace:s,state:f,target:d,to:h,preventScrollReset:p,viewTransition:g,...y},b){let{basename:S}=x.useContext(ir),E=typeof h=="string"&&pA.test(h),w,j=!1;if(typeof h=="string"&&E&&(w=h,hA))try{let W=new URL(window.location.href),le=h.startsWith("//")?new URL(W.protocol+h):new URL(h),te=Xr(le.pathname,S);le.origin===W.origin&&te!=null?h=te+le.search+le.hash:j=!0}catch{rr(!1,`<Link to="${h}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let M=E3(h,{relative:o}),[k,N,D]=a4(a,y),$=h4(h,{replace:s,state:f,target:d,preventScrollReset:p,relative:o,viewTransition:g});function Y(W){t&&t(W),W.defaultPrevented||$(W)}let Z=x.createElement("a",{...y,...D,href:w||M,onClick:j||u?t:Y,ref:u4(b,N),target:d,"data-discover":!E&&n==="render"?"true":void 0});return k&&!E?x.createElement(x.Fragment,null,Z,x.createElement(i4,{page:M})):Z});mA.displayName="Link";var s4=x.forwardRef(function({"aria-current":t="page",caseSensitive:n=!1,className:a="",end:o=!1,style:u,to:s,viewTransition:f,children:d,...h},p){let g=vu(s,{relative:h.relative}),y=La(),b=x.useContext(gf),{navigator:S,basename:E}=x.useContext(ir),w=b!=null&&y4(g)&&f===!0,j=S.encodeLocation?S.encodeLocation(g).pathname:g.pathname,M=y.pathname,k=b&&b.navigation&&b.navigation.location?b.navigation.location.pathname:null;n||(M=M.toLowerCase(),k=k?k.toLowerCase():null,j=j.toLowerCase()),k&&E&&(k=Xr(k,E)||k);const N=j!=="/"&&j.endsWith("/")?j.length-1:j.length;let D=M===j||!o&&M.startsWith(j)&&M.charAt(N)==="/",$=k!=null&&(k===j||!o&&k.startsWith(j)&&k.charAt(j.length)==="/"),Y={isActive:D,isPending:$,isTransitioning:w},Z=D?t:void 0,W;typeof a=="function"?W=a(Y):W=[a,D?"active":null,$?"pending":null,w?"transitioning":null].filter(Boolean).join(" ");let le=typeof u=="function"?u(Y):u;return x.createElement(mA,{...h,"aria-current":Z,className:W,ref:p,style:le,to:s,viewTransition:f},typeof d=="function"?d(Y):d)});s4.displayName="NavLink";var f4=x.forwardRef(({discover:e="render",fetcherKey:t,navigate:n,reloadDocument:a,replace:o,state:u,method:s=Ss,action:f,onSubmit:d,relative:h,preventScrollReset:p,viewTransition:g,...y},b)=>{let S=g4(),E=v4(f,{relative:h}),w=s.toLowerCase()==="get"?"get":"post",j=typeof f=="string"&&pA.test(f),M=k=>{if(d&&d(k),k.defaultPrevented)return;k.preventDefault();let N=k.nativeEvent.submitter,D=N?.getAttribute("formmethod")||s;S(N||k.currentTarget,{fetcherKey:t,method:D,navigate:n,replace:o,state:u,relative:h,preventScrollReset:p,viewTransition:g})};return x.createElement("form",{ref:b,method:w,action:E,onSubmit:a?d:M,...y,"data-discover":!j&&e==="render"?"true":void 0})});f4.displayName="Form";function d4(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function gA(e){let t=x.useContext(_o);return lt(t,d4(e)),t}function h4(e,{target:t,replace:n,state:a,preventScrollReset:o,relative:u,viewTransition:s}={}){let f=uA(),d=La(),h=vu(e,{relative:u});return x.useCallback(p=>{if(G3(p,t)){p.preventDefault();let g=n!==void 0?n:au(d)===au(h);f(e,{replace:g,state:a,preventScrollReset:o,relative:u,viewTransition:s})}},[d,f,h,n,a,t,e,o,u,s])}var p4=0,m4=()=>`__${String(++p4)}__`;function g4(){let{router:e}=gA("useSubmit"),{basename:t}=x.useContext(ir),n=P3();return x.useCallback(async(a,o={})=>{let{action:u,method:s,encType:f,formData:d,body:h}=V3(a,t);if(o.navigate===!1){let p=o.fetcherKey||m4();await e.fetch(p,n,o.action||u,{preventScrollReset:o.preventScrollReset,formData:d,body:h,formMethod:o.method||s,formEncType:o.encType||f,flushSync:o.flushSync})}else await e.navigate(o.action||u,{preventScrollReset:o.preventScrollReset,formData:d,body:h,formMethod:o.method||s,formEncType:o.encType||f,replace:o.replace,state:o.state,fromRouteId:n,flushSync:o.flushSync,viewTransition:o.viewTransition})},[e,t,n])}function v4(e,{relative:t}={}){let{basename:n}=x.useContext(ir),a=x.useContext(br);lt(a,"useFormAction must be used inside a RouteContext");let[o]=a.matches.slice(-1),u={...vu(e||".",{relative:t})},s=La();if(e==null){u.search=s.search;let f=new URLSearchParams(u.search),d=f.getAll("index");if(d.some(p=>p==="")){f.delete("index"),d.filter(g=>g).forEach(g=>f.append("index",g));let p=f.toString();u.search=p?`?${p}`:""}}return(!e||e===".")&&o.route.index&&(u.search=u.search?u.search.replace(/^\?/,"?index&"):"?index"),n!=="/"&&(u.pathname=u.pathname==="/"?n:Hr([n,u.pathname])),au(u)}function y4(e,{relative:t}={}){let n=x.useContext(iA);lt(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:a}=gA("useViewTransitionState"),o=vu(e,{relative:t});if(!n.isTransitioning)return!1;let u=Xr(n.currentLocation.pathname,a)||n.currentLocation.pathname,s=Xr(n.nextLocation.pathname,a)||n.nextLocation.pathname;return Ms(o.pathname,s)!=null||Ms(o.pathname,u)!=null}var b4=FE();const x4=T.div`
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
`,w4=T.svg`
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
`,S4=T.circle`
  stroke: ${e=>e.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${e=>e.$isX?"#ff0000":"#ff6b6b"};
  opacity: 0.9;
`,E4=T.text`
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
`,A4=T.circle`
  fill: none;
  stroke: ${wo.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`,O4=({size:e,arrows:t,onTargetClick:n,width:a=300,height:o=300,showNumbers:u=!0,expansionFactor:s=1.5,"data-testid":f})=>{const d=tu[e],h=a*s,p=o*s,g=h/2,y=p/2,b=a/d.totalDiameter,S=w=>{const j=w.currentTarget,M=j.getScreenCTM();if(!M)return;const k=j.createSVGPoint();k.x=w.clientX,k.y=w.clientY;const{x:N,y:D}=k.matrixTransform(M.inverse());!Number.isFinite(N)||!Number.isFinite(D)||N<0||D<0||N>h||D>p||n(N,D)},E=[...d.rings].sort((w,j)=>j.outerRadius-w.outerRadius);return A.jsx(x4,{"data-testid":f,children:A.jsxs(w4,{width:h,height:p,viewBox:`0 0 ${h} ${p}`,onClick:S,children:[A.jsx("circle",{cx:g,cy:y,r:d.totalDiameter/2*b,fill:"#ffffff"}),E.map(w=>A.jsx("g",{children:A.jsx("circle",{cx:g,cy:y,r:w.outerRadius*b,fill:w.color,stroke:wo.RING_LINE,strokeWidth:w.ring%2===1?2:1})},w.ring)),A.jsx(A4,{cx:g,cy:y,r:d.xRingRadius*b}),u&&d.rings.map(w=>{const j=(w.innerRadius+w.outerRadius)/2*b,M=w.color===wo.WHITE?"#000000":"#ffffff",k=14;return A.jsxs("g",{children:[A.jsx(Hl,{x:g,y:y-j,fontSize:k,fill:M,children:w.score}),A.jsx(Hl,{x:g,y:y+j,fontSize:k,fill:M,children:w.score}),A.jsx(Hl,{x:g-j,y,fontSize:k,fill:M,children:w.score}),A.jsx(Hl,{x:g+j,y,fontSize:k,fill:M,children:w.score})]},`text-${w.ring}`)}),A.jsx(Hl,{x:g,y,fontSize:12,fill:"#000000",fontWeight:"bold",children:"X"}),t.map(w=>{const j=WE(w.x,w.y,a,o,e),M=j.x+(h-a)/2,k=j.y+(p-o)/2;return A.jsxs("g",{"data-arrow":"true",children:[A.jsx(S4,{cx:M,cy:k,r:6,$isX:w.isX,"data-arrow":"true"}),A.jsx(E4,{x:M,y:k,children:w.isX?"X":w.score})]},w.id)})]})})},T4=T.div`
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
`,j4=T.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  text-align: center;
`,C4=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: 8px;
  margin-bottom: 0;
`,fo=T.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`,ho=T.div`
  font-size: 10px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 2px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,po=T.div`
  font-size: ${e=>{switch(e.$size){case"small":return"12px";case"large":return"20px";default:return"16px"}}};
  font-weight: 700;
  color: ${e=>e.$color||"#1f2937"};
  line-height: 1.2;
`,M4=({session:e})=>A.jsxs(T4,{children:[A.jsx(j4,{children:"Session Statistics"}),A.jsxs(C4,{children:[A.jsxs(fo,{children:[A.jsx(ho,{children:"Total Score"}),A.jsx(po,{$color:"#1f2937","data-testid":"current-score",children:e.totalScore})]}),A.jsxs(fo,{children:[A.jsx(ho,{children:"Average"}),A.jsx(po,{$color:"#10b981",children:e.average.toFixed(1)})]}),A.jsxs(fo,{children:[A.jsx(ho,{children:"X-Count"}),A.jsx(po,{$color:"#ef4444",children:e.xCount})]}),A.jsxs(fo,{children:[A.jsx(ho,{children:"10-Count"}),A.jsx(po,{$color:"#3b82f6",children:e.tenCount})]}),A.jsxs(fo,{children:[A.jsx(ho,{children:"Arrows"}),A.jsx(po,{children:e.arrowCount})]}),A.jsxs(fo,{children:[A.jsx(ho,{children:"Ends"}),A.jsx(po,{children:e.ends.length})]})]})]}),k4=JE.bowType,_4=eg.find(e=>e.label==="18m")||eg[1],D4=JE.targetSize,bp={defaultBowType:k4,defaultDistance:_4,defaultTargetSize:D4},z4=mf.displayName.minLength,vo=mf.displayName.maxLength,P4=mf.displayName.pattern,Kc={displayName:mf.displayName.messages},vA=x.createContext(void 0);function lv(){const e=x.useContext(vA);if(e===void 0)throw new Error("useAppInit must be used within AppInitializationProvider");return e}function F1(e){const t={};if(e.displayName!==void 0){const n=e.displayName.trim();n.length>0?n.length<z4?t.displayName=Kc.displayName.tooShort:n.length>vo?t.displayName=Kc.displayName.tooLong:P4.test(n)||(t.displayName=Kc.displayName.invalid):e.displayName.length>vo&&(t.displayName=Kc.displayName.tooLong)}return t}function yf(){const{profile:e,isLoading:t,refreshProfile:n}=lv(),[a,o]=x.useState({}),u=x.useCallback(d=>F1({displayName:d}).displayName||null,[]),s=x.useCallback(async d=>{const h=F1(d);if(o(h),Object.keys(h).length>0)return!1;try{const p={displayName:d.displayName.trim(),defaultBowType:d.defaultBowType,defaultDistance:d.defaultDistance,defaultTargetSize:d.defaultTargetSize};return await dr.createOrUpdateProfile(p),await n(),o({}),setTimeout(async()=>{try{const g=await dr.getProfile();if(g){const y={...g,createdAt:g.createdAt||Date.now(),updatedAt:g.updatedAt||Date.now()};window.dispatchEvent(new CustomEvent("profileUpdated",{detail:{profile:y}}))}}catch{}},100),!0}catch{return!1}},[n]),f=x.useCallback(async()=>{try{o({})}catch{}},[]);return{profile:e,isLoading:t,validationErrors:a,hasProfile:e!==null,saveProfile:s,validateDisplayName:u,clearProfile:f}}function bf(){const{profile:e}=yf();return{defaultBowType:e?.defaultBowType||bp.defaultBowType,defaultDistance:e?.defaultDistance||bp.defaultDistance,defaultTargetSize:e?.defaultTargetSize||bp.defaultTargetSize,profileUpdatedAt:e?.updatedAt||0}}function Rr(e){return`/archery/${e.replace(/^\//,"")}`}const W1={compound:{type:"compound",displayName:"Compound",iconPath:Rr("/images/bow/ic_bow_compound_black_24dp.svg"),isCompetitionBow:!0},recurve:{type:"recurve",displayName:"Recurve",iconPath:Rr("/images/bow/ic_bow_recurve_black_24dp.svg"),isCompetitionBow:!0},barebow:{type:"barebow",displayName:"Barebow",iconPath:Rr("/images/bow/ic_bow_bare_black_24dp.svg"),isCompetitionBow:!0},longbow:{type:"longbow",displayName:"Longbow",iconPath:Rr("/images/bow/ic_bow_long_black_24dp.svg"),isCompetitionBow:!1},horse:{type:"horse",displayName:"Horse",iconPath:Rr("/images/bow/ic_bow_horse_black_24dp.svg"),isCompetitionBow:!1},yumi:{type:"yumi",displayName:"Yumi",iconPath:Rr("/images/bow/ic_bow_yumi_black_24dp.svg"),isCompetitionBow:!1}};function uv(e,t){const{defaultBowType:n}=bf(),[a,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const h=p=>{const g=p.detail.profile;o(g.defaultBowType)};return window.addEventListener("profileUpdated",h),()=>window.removeEventListener("profileUpdated",h)},[]);const u=e?.arrows&&e.arrows.length>0&&e.bowType?e.bowType:a,s=Object.values(W1),f=x.useCallback(h=>{o(h),t?.(h)},[t]),d=W1[u];return{selectedBowType:u,selectedBowTypeConfig:d,availableBowTypes:s,selectBowType:f}}const J1=T.div`
  width: ${e=>e.$size}px;
  height: ${e=>e.$size}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,N4=T.img`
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
`,R4=T.div`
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
`,cv=({iconPath:e,alt:t,size:n=24,className:a})=>{const[o,u]=x.useState("loading"),s=()=>{u("loaded")},f=()=>{u("error")},d=t.charAt(0).toUpperCase();return o==="error"?A.jsx(J1,{$size:n,className:a,children:A.jsx(R4,{$size:n,title:t,children:d})}):A.jsx(J1,{$size:n,className:a,children:A.jsx(N4,{src:e,alt:t,$size:n,className:o,onLoad:s,onError:f})})},L4=T.div`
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
`,$4=T.div`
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
`,U4=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,B4=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,I4=T.div`
  padding: 20px 24px 24px;
`,q4=T.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,H4=T.button`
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
`,Y4=T.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,G4=T.button`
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
`,yA=({isOpen:e,selectedBowType:t,availableBowTypes:n,onSelect:a,onClose:o})=>{const u=x.useRef(null),s=x.useRef({});x.useEffect(()=>{if(!e)return;const h=g=>{g.key==="Escape"&&o()},p=g=>{u.current&&!u.current.contains(g.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",p),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",p)}},[e,o]),x.useEffect(()=>{if(e){const h=s.current[t];h?h.focus():u.current?.querySelector("button[data-bow-type]")?.focus()}},[e,t]);const f=h=>{a(h),o()},d=h=>{const p=h.target;if(!p.closest('[role="radio"]'))return;const g=p.getAttribute("data-bow-type"),y=n.findIndex(E=>E.type===g);if(y===-1)return;const b=window.innerWidth<=768?2:3;let S=-1;switch(h.key){case"Enter":case" ":h.preventDefault(),f(g);return;case"ArrowRight":h.preventDefault(),S=(y+1)%n.length;break;case"ArrowLeft":h.preventDefault(),S=(y-1+n.length)%n.length;break;case"ArrowDown":h.preventDefault(),S=y+b,S>=n.length&&(S=S%b,S>=n.length&&(S=n.length-1));break;case"ArrowUp":h.preventDefault(),S=y-b,S<0&&(S=Math.floor((n.length-1)/b)*b+y%b,S>=n.length&&(S=n.length-1));break;default:return}if(S!==-1){const E=n[S].type;s.current[E]?.focus()}};return e?A.jsx(L4,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"bow-type-modal-title",children:A.jsxs($4,{ref:u,children:[A.jsxs(U4,{children:[A.jsx(B4,{id:"bow-type-modal-title",children:"Select Bow Type"}),A.jsx(G4,{onClick:o,"aria-label":"Close bow type selector",title:"Close",children:"×"})]}),A.jsx(I4,{children:A.jsx(q4,{role:"radiogroup","aria-labelledby":"bow-type-modal-title",onKeyDown:d,children:n.map(h=>A.jsxs(H4,{ref:p=>{s.current[h.type]=p},$isSelected:t===h.type,onClick:()=>f(h.type),"data-bow-type":h.type,role:"radio","aria-checked":t===h.type,"aria-label":`Select ${h.displayName} bow`,title:`Select ${h.displayName} bow`,children:[A.jsx(cv,{iconPath:h.iconPath,alt:`${h.displayName} bow icon`,size:32}),A.jsx(Y4,{children:h.displayName})]},h.type))})})]})}):null},K4=T.button`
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
`,X4=T.div`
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
`,V4=T.div`
  position: relative;
  display: flex;
  align-items: center;
`,Z4=x.memo(({className:e,"data-testid":t})=>{const{selectedBowType:n,selectedBowTypeConfig:a,availableBowTypes:o,selectBowType:u}=uv(),[s,f]=x.useState(!1),d=()=>{f(!0)},h=()=>{f(!1)},p=g=>{u(g)};return A.jsxs(V4,{className:e,"data-testid":t,children:[A.jsxs(K4,{onClick:d,"aria-label":`Current bow type: ${a.displayName}. Click to change bow type.`,title:`Current: ${a.displayName} bow`,"data-testid":"bow-type-selector-button",children:[A.jsx(cv,{iconPath:a.iconPath,alt:`${a.displayName} bow`,size:28}),A.jsx("span",{style:{position:"absolute",left:"-9999px"},children:a.displayName}),A.jsx(X4,{"aria-hidden":"true"})]}),A.jsx(yA,{isOpen:s,selectedBowType:n,availableBowTypes:o,onSelect:p,onClose:h})]})}),ew={"40cm":{size:"40cm",displayName:"40cm",description:"Indoor target (small)",diameter:tu["40cm"].totalDiameter},"80cm":{size:"80cm",displayName:"80cm",description:"Indoor target (large)",diameter:tu["80cm"].totalDiameter},"122cm":{size:"122cm",displayName:"122cm",description:"Outdoor target",diameter:tu["122cm"].totalDiameter}};function bA(e,t){const{defaultTargetSize:n}=bf(),[a,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const h=p=>{const g=p.detail.profile;o(g.defaultTargetSize)};return window.addEventListener("profileUpdated",h),()=>window.removeEventListener("profileUpdated",h)},[]);const u=e?.targetSize??a,s=Object.values(ew),f=x.useCallback(h=>{o(h),t?.(h)},[t]),d=ew[u];return{selectedTargetSize:u,selectedTargetConfig:d,availableTargetSizes:s,selectTargetSize:f}}const Q4=T.div`
  width: ${e=>e.$iconSize}px;
  height: ${e=>e.$iconSize}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,F4=T.div`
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
`,sv=({size:e,iconSize:t=24,className:n})=>A.jsx(Q4,{$iconSize:t,className:n,children:A.jsx(F4,{$iconSize:t,$targetSize:e})}),W4=T.div`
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
`,J4=T.div`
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
`,e_=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,t_=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,n_=T.div`
  padding: 20px 24px 24px;
`,r_=T.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
`,a_=T.button`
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
`,i_=T.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`,o_=T.span`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
`,l_=T.span`
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.2;
`,u_=T.button`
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
`,xA=({isOpen:e,selectedTargetSize:t,availableTargetSizes:n,onSelect:a,onClose:o})=>{const u=x.useRef(null),s=x.useRef({});x.useEffect(()=>{if(!e)return;const h=g=>{g.key==="Escape"&&o()},p=g=>{u.current&&!u.current.contains(g.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",p),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",p)}},[e,o]),x.useEffect(()=>{if(e){const h=s.current[t];h?h.focus():u.current?.querySelector("button[data-target-size]")?.focus()}},[e,t]);const f=h=>{a(h),o()},d=h=>{const p=h.target;if(!p.closest('[role="radio"]'))return;const g=p.getAttribute("data-target-size"),y=n.findIndex(S=>S.size===g);if(y===-1)return;let b=-1;switch(h.key){case"Enter":case" ":h.preventDefault(),f(g);return;case"ArrowDown":h.preventDefault(),b=(y+1)%n.length;break;case"ArrowUp":h.preventDefault(),b=(y-1+n.length)%n.length;break;default:return}if(b!==-1){const S=n[b].size;s.current[S]?.focus()}};return e?A.jsx(W4,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"target-size-modal-title",children:A.jsxs(J4,{ref:u,children:[A.jsxs(e_,{children:[A.jsx(t_,{id:"target-size-modal-title",children:"Select Target Size"}),A.jsx(u_,{onClick:o,"aria-label":"Close target size selector",title:"Close",children:"×"})]}),A.jsx(n_,{children:A.jsx(r_,{role:"radiogroup","aria-labelledby":"target-size-modal-title",onKeyDown:d,children:n.map(h=>A.jsxs(a_,{ref:p=>{s.current[h.size]=p},$isSelected:t===h.size,onClick:()=>f(h.size),"data-target-size":h.size,"data-testid":`target-size-option-${h.size}`,role:"radio","aria-checked":t===h.size,"aria-label":`Select ${h.displayName} target size. ${h.description}.`,title:`Select ${h.displayName} target size`,children:[A.jsx(sv,{size:h.size,iconSize:40}),A.jsxs(i_,{children:[A.jsx(o_,{children:h.displayName}),A.jsx(l_,{children:h.description})]})]},h.size))})})]})}):null},c_=T.button`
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
`,s_=T.div`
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
`,f_=T.div`
  position: relative;
  display: flex;
  align-items: center;
`,d_=x.memo(({currentEnd:e,onSelect:t,className:n,"data-testid":a})=>{const{selectedTargetSize:o,selectedTargetConfig:u,availableTargetSizes:s,selectTargetSize:f}=bA(e,t),[d,h]=x.useState(!1),p=()=>{h(!0)},g=()=>{h(!1)},y=b=>{f(b)};return A.jsxs(f_,{className:n,"data-testid":a,children:[A.jsxs(c_,{onClick:p,role:"button","aria-haspopup":"dialog","aria-label":`Current target size: ${u.displayName}. Click to change target size.`,title:`Current: ${u.displayName} target`,"data-testid":"target-size-selector-button",children:[A.jsx(sv,{size:o,iconSize:28}),A.jsx("span",{style:{position:"absolute",left:"-9999px"},children:u.displayName}),A.jsx(s_,{"aria-hidden":"true"})]}),A.jsx(xA,{isOpen:d,selectedTargetSize:o,availableTargetSizes:s,onSelect:y,onClose:g})]})});function wA(){const{profilePictureUrl:e,profilePictureMetadata:t,isLoading:n,refreshProfilePicture:a}=lv(),[o,u]=x.useState(null),[s,f]=x.useState(null),d=x.useCallback(async b=>{try{if(b.size>5*1024*1024)throw new Error("File size too large. Maximum size is 5MB.");if(!["image/jpeg","image/png","image/webp"].includes(b.type))throw new Error("Only JPEG, PNG, and WebP images are allowed.");try{return await dr.uploadProfilePicture(b),await a(),s&&URL.revokeObjectURL(s),u(null),f(null),!0}catch(E){const w=E;if(w.message?.includes("profile")||w.status===404){const j=URL.createObjectURL(b);return u(b),f(j),!0}else throw E}}catch{return!1}},[s,a]),h=x.useCallback(async()=>{try{return await dr.deleteProfilePicture(),await a(),!0}catch{return!1}},[a]),p=x.useCallback(async()=>{if(!o)return!1;try{return await dr.uploadProfilePicture(o),s&&URL.revokeObjectURL(s),u(null),f(null),await a(),!0}catch{return!1}},[o,s,a]),g=x.useCallback(()=>{s&&URL.revokeObjectURL(s),u(null),f(null)},[s]),y=s||e;return{profilePictureUrl:y,metadata:t,isLoading:n,hasProfilePicture:y!==null,hasTemporaryImage:o!==null,uploadProfilePicture:d,deleteProfilePicture:h,saveTemporaryImage:p,clearTemporaryImage:g}}const So=new Map;async function ag(e,t){try{const n=So.get(e);if(n)return n;const a=await fetch(e,{headers:{"X-Session-Token":t}});if(!a.ok)return null;const o=await a.blob(),u=URL.createObjectURL(o);return So.set(e,u),u}catch{return null}}function SA(e){return So.get(e)}function ig(e,t){So.set(e,t)}function h_(){So.forEach(e=>URL.revokeObjectURL(e)),So.clear()}const XG=Object.freeze(Object.defineProperty({__proto__:null,cacheBlobUrl:ig,clearBlobUrlCache:h_,getCachedBlobUrl:SA,preloadImageToCache:ag},Symbol.toStringTag,{value:"Module"})),p_=T.img`
  /* Inherit all styling from parent */
`,fv=T.div`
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
`,m_=T(fv)`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
`,g_=T(fv)`
  background: #fef2f2;
  border: 2px dashed #fca5a5;
  color: #dc2626;
`,dv=({src:e,alt:t,className:n,onError:a,sessionToken:o})=>{const[u,s]=x.useState(null),[f,d]=x.useState(!1),[h,p]=x.useState(!0),g=x.useRef(null),y=x.useRef("");return x.useEffect(()=>{if(!e){p(!1);return}const b=SA(e);if(b){s(b),d(!1),p(!1),y.current=e;return}return p(!0),d(!1),y.current=e,g.current&&g.current.abort(),g.current=new AbortController,(async()=>{try{const E=o||await za();if(!E)throw new Error("No session token available");const w=await fetch(e,{headers:{"X-Session-Token":E},signal:g.current?.signal});if(!w.ok)throw new Error(`HTTP ${w.status}`);const j=await w.blob(),M=URL.createObjectURL(j);ig(e,M),s(M),d(!1),p(!1)}catch(E){if(E instanceof Error&&E.name==="AbortError")return;try{const w=await fetch(e,{signal:g.current?.signal});if(!w.ok)throw new Error(`HTTP ${w.status}`);const j=await w.blob(),M=URL.createObjectURL(j);ig(e,M),s(M),d(!1),p(!1)}catch(w){if(w instanceof Error&&w.name==="AbortError")return;za().then(j=>{}),d(!0),p(!1),a?.()}}})(),()=>{g.current&&g.current.abort()}},[e,o,a]),h?A.jsx(m_,{className:n,children:"Loading image..."}):f?A.jsx(g_,{className:n,children:"Failed to load image"}):u?A.jsx(p_,{src:u,alt:t,className:n}):A.jsx(fv,{className:n,children:"No image available"})},v_=T.button`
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
`,y_=T.img`
  width: 20px;
  height: 20px;
  object-fit: contain;

  @media (max-width: 768px) {
    width: 18px;
    height: 18px;
  }
`,b_=T.span`
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 1;
  color: #1e40af; /* Matching the hasProfile color */

  @media (max-width: 768px) {
    font-size: 14px;
  }
`,x_=T(dv)`
  width: 100%;
  height: 100%;
  border-radius: 6px; /* Match button border radius minus 2px */
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
`,w_=T.svg`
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
`,S_=x.memo(Kr.forwardRef(({onClick:e,className:t,"data-testid":n},a)=>{const{profile:o}=yf(),{profilePictureUrl:u,hasProfilePicture:s}=wA(),[f,d]=x.useState(null),[h,p]=x.useState(!1);x.useEffect(()=>{const E=w=>{d(w.detail.profile)};return window.addEventListener("profileUpdated",E),()=>window.removeEventListener("profileUpdated",E)},[]),x.useEffect(()=>{p(!1)},[u]);const g=f||o,y=g!==null,b=E=>{const w=E.split(" ").filter(Boolean);return w.length===0?"":w.length===1?w[0][0].toUpperCase():(w[0][0]+w[w.length-1][0]).toUpperCase()},S=()=>s&&u&&!h?A.jsx(x_,{src:u,alt:"Profile Picture",onError:()=>{p(!0)}}):y&&g?.displayName?A.jsx(b_,{children:b(g.displayName)}):A.jsx(y_,{src:Rr("/images/silhouette.png"),alt:"Profile Silhouette"});return A.jsxs(v_,{ref:a,$hasProfile:y||s,onClick:e,className:t,"data-testid":n,"aria-label":y?"Edit profile":"Create profile",title:y?"Edit profile":"Create profile",children:[S(),A.jsx(w_,{$hasProfile:y||s,viewBox:"0 0 24 24",role:"img","aria-hidden":"true",children:A.jsx("path",{d:"M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"})})]})}));function hv(e,t){const{defaultDistance:n}=bf(),[a,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const d=h=>{const p=h.detail.profile;o(p.defaultDistance)};return window.addEventListener("profileUpdated",d),()=>window.removeEventListener("profileUpdated",d)},[]);const u=e?.arrows&&e.arrows.length>0&&e.distance?e.distance:a,s=eg,f=x.useCallback(d=>{o(d),t?.(d)},[t]);return{selectedDistance:u,availableDistances:s,selectDistance:f}}const E_=T.div`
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
`,A_=T.div`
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
`,O_=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,T_=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,j_=T.div`
  padding: 20px 24px 24px;
`,C_=T.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,M_=T.button`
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
`,k_=T.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,__=T.button`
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
`,EA=({isOpen:e,selectedDistance:t,availableDistances:n,onSelect:a,onClose:o})=>{const u=x.useRef(null),s=x.useRef({});x.useEffect(()=>{if(!e)return;const h=g=>{g.key==="Escape"&&o()},p=g=>{u.current&&!u.current.contains(g.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",p),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",p)}},[e,o]),x.useEffect(()=>{if(e){const h=s.current[t.label];h&&h.focus()}},[e,t]);const f=h=>{a(h),o()},d=h=>{const p=h.target;if(!p.closest('[role="radio"]'))return;const g=p.getAttribute("data-distance"),y=n.findIndex(E=>E.label===g);if(y===-1)return;let b=-1;const S=window.innerWidth<=768?2:3;switch(h.key){case"Enter":case" ":h.preventDefault(),f(n[y]);return;case"ArrowRight":h.preventDefault(),b=(y+1)%n.length;break;case"ArrowLeft":h.preventDefault(),b=(y-1+n.length)%n.length;break;case"ArrowDown":h.preventDefault(),b=y+S,b>=n.length&&(b=b%S,b>=n.length&&(b=n.length-1));break;case"ArrowUp":h.preventDefault(),b=y-S,b<0&&(b=Math.floor((n.length-1)/S)*S+y%S,b>=n.length&&(b=n.length-1));break;default:return}if(b!==-1){const E=n[b];s.current[E.label]?.focus()}};return e?A.jsx(E_,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"distance-modal-title",children:A.jsxs(A_,{ref:u,children:[A.jsxs(O_,{children:[A.jsx(T_,{id:"distance-modal-title",children:"Select Distance"}),A.jsx(__,{onClick:o,"aria-label":"Close distance selector",title:"Close",children:"×"})]}),A.jsx(j_,{children:A.jsx(C_,{role:"radiogroup","aria-labelledby":"distance-modal-title",onKeyDown:d,children:n.map(h=>A.jsx(M_,{ref:p=>{s.current[h.label]=p},$isSelected:t.label===h.label,onClick:()=>f(h),"data-distance":h.label,role:"radio","aria-checked":t.label===h.label,"aria-label":`Select ${h.label}`,title:`Select ${h.label}`,children:A.jsx(k_,{children:h.label})},h.label))})})]})}):null},D_=T.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`,z_=T.div`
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
`,P_=T(dv)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,N_=T.div`
  width: 96px;
  height: 96px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 96px;
`,R_=T.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
`,xp=T.button`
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
`,L_=T.input`
  display: none;
`,wp=T.div`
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
`,$_=T.div`
  font-size: 12px;
  color: #ef4444;
  text-align: center;
  margin-top: 8px;
`,U_=T.div`
  font-size: 12px;
  color: #6b7280;
  text-align: center;
  max-width: 200px;

  @media (max-width: 768px) {
    display: none;
  }
`,B_=({className:e})=>{const{profilePictureUrl:t,hasProfilePicture:n,isLoading:a,uploadProfilePicture:o,deleteProfilePicture:u,saveTemporaryImage:s,hasTemporaryImage:f}=wA(),d=x.useRef(null),[h,p]=x.useState(null),[g,y]=x.useState(!1),b=x.useCallback(()=>{p("Failed to load profile picture")},[]);Kr.useEffect(()=>{const j=async()=>{if(f)try{await s()}catch{}};if(f)return window.addEventListener("profileUpdated",j),()=>window.removeEventListener("profileUpdated",j)},[f,s]);const S=()=>{p(null),d.current?.click()},E=async j=>{const M=j.target.files?.[0];if(M){y(!0),p(null);try{await o(M)||p("Failed to upload profile picture")}catch(k){p(k instanceof Error?k.message:"Upload failed")}finally{y(!1),d.current&&(d.current.value="")}}},w=async()=>{y(!0),p(null);try{await u()||p("Failed to delete profile picture")}catch(j){p(j instanceof Error?j.message:"Delete failed")}finally{y(!1)}};return A.jsxs(D_,{className:e,"data-testid":"profile-picture-upload",children:[A.jsx(z_,{"data-testid":"profile-picture-container",children:n&&t?A.jsx(P_,{src:t,alt:"Profile Picture",onError:b,"data-testid":"profile-picture-preview"}):A.jsx(N_,{"data-testid":"profile-picture-placeholder",children:"👤"})}),A.jsx(R_,{children:n?A.jsxs(A.Fragment,{children:[A.jsx(xp,{type:"button",$variant:"secondary",onClick:S,disabled:a||g,"data-testid":"change-photo-button",children:g?A.jsx(wp,{}):"Change"}),A.jsx(xp,{type:"button",$variant:"danger",onClick:w,disabled:a||g,"data-testid":"remove-photo-button",children:g?A.jsx(wp,{}):"Remove"})]}):A.jsx(xp,{type:"button",$variant:"primary",onClick:S,disabled:a||g,"data-testid":"add-photo-button",children:g?A.jsx(wp,{}):"Add Photo"})}),A.jsx(U_,{children:"Supports JPEG, PNG, WebP up to 5MB"}),h&&A.jsx($_,{"data-testid":"upload-error",children:h}),A.jsx(L_,{ref:d,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:E})]})};function I_(){navigator.storage?.persist&&navigator.storage.persisted().then(e=>e?!0:navigator.storage.persist()).then(e=>{}).catch(e=>{})}const AA="Data is stored on this device — export to back up; on iPhone, add to Home Screen to keep it.",og="aircherlog-local-backup",OA=1;class As extends Error{}const pv=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),mv=e=>typeof e=="string",pr=e=>typeof e=="string"&&e.length>0,it=e=>typeof e=="number"&&Number.isFinite(e),nu=e=>Number.isInteger(e)&&e>=0,ks=e=>typeof e=="boolean",q_=e=>e===null||it(e),tw=e=>e===void 0||it(e),TA=e=>t=>typeof t=="string"&&e.includes(t),jA=TA(Ak),CA=TA(Ok),MA=e=>typeof e=="string"&&/\d/.test(e),H_=e=>Number.isInteger(e)&&e>=0&&e<=10,kA=e=>typeof e=="string"&&/^data:[^,]*;base64,/.test(e),Y_={id:pr,display_name:mv,default_bow_type:jA,default_distance:MA,default_target_size:CA,created_at:it,updated_at:it},G_={id:pr,start_time:it,end_time:q_,total_score:it,arrow_count:nu,x_count:nu,ten_count:nu,average:it,is_complete:ks,created_at:it,seq:it},K_={id:pr,session_id:pr,end_number:nu,end_total:it,num_arrows:nu,target_size:CA,distance:MA,bow_type:jA,created_at:it,seq:it},X_={id:pr,end_id:pr,x_coord:it,y_coord:it,score:H_,is_x_ring:ks,is_miss:ks,hit_timestamp:it,created_at:it,seq:it},V_={id:pr,dataUrl:kA,mimeType:mv,fileSize:it,width:it,height:it,createdAt:it,updatedAt:it},Z_={id:pr,endId:pr,sessionId:pr,dataUrl:kA,mimeType:mv,fileSize:it,width:tw,height:tw,createdAt:it,isSynced:e=>e===void 0||ks(e)};function Br(e){throw new As(`This backup is damaged (${e}).`)}function gv(e,t,n){pv(e)||Br(`${n} is not a record`);for(const[a,o]of Object.entries(t))o(e[a])||Br(`${n}.${a} is missing or invalid`);return e}function Os(e,t,n){Array.isArray(e)||Br(`${n} is missing`);const a=new Set;return e.map((o,u)=>{const s=gv(o,t,`${n}[${u}]`);return a.has(s.id)&&Br(`${n}[${u}].id is a duplicate`),a.add(s.id),s})}function Q_(e){pv(e)||Br("data is missing");const t=e.user===null||e.user===void 0?null:gv(e.user,Y_,"user"),n=Os(e.sessions,G_,"sessions"),a=Os(e.ends,K_,"ends"),o=Os(e.arrows,X_,"arrows");(!Number.isInteger(e.seq)||e.seq<1)&&Br("seq is missing or invalid");const u=new Set(n.map(f=>f.id));a.forEach((f,d)=>{u.has(f.session_id)||Br(`ends[${d}] refers to a missing session`)});const s=new Set(a.map(f=>f.id));return o.forEach((f,d)=>{s.has(f.end_id)||Br(`arrows[${d}] refers to a missing end`)}),{user:t,sessions:n,ends:a,arrows:o,seq:e.seq}}function F_(e){let t;try{t=JSON.parse(e)}catch{throw new As("This file is not valid JSON.")}if(!pv(t)||t.format!==og)throw new As("This file is not an AIrcherlog backup.");const{version:n}=t;if((typeof n!="number"||!Number.isInteger(n)||n<1)&&Br("version is missing or invalid"),n>OA)throw new As("This backup was made by a newer version of the app. Update the app and try again.");const a=Q_(t.data),o=t.profilePicture===null||t.profilePicture===void 0?null:gv(t.profilePicture,V_,"profilePicture"),u=t.endPictures===void 0?[]:Os(t.endPictures,Z_,"endPictures");return{format:og,version:n,exportedAt:String(t.exportedAt??""),data:a,profilePicture:o,endPictures:u}}function W_(e){return new Promise((t,n)=>{const a=new FileReader;a.onload=()=>t(String(a.result)),a.onerror=()=>n(a.error),a.readAsDataURL(e)})}async function J_(e){return(await fetch(e)).blob()}async function nw(e){const{blob:t,...n}=e;return{...n,dataUrl:await W_(t)}}async function rw(e){const{dataUrl:t,...n}=e;return{...n,blob:await J_(t)}}async function eD(){const[e,t,n]=await Promise.all([eA().exportData(),jk(),Ck()]);return{format:og,version:OA,exportedAt:new Date().toISOString(),data:e,profilePicture:t?await nw(t):null,endPictures:await Promise.all(n.map(nw))}}async function tD(){const e=await eD(),t=new Blob([JSON.stringify(e)],{type:"application/json"}),n=URL.createObjectURL(t),a=document.createElement("a");a.href=n,a.download=`aircherlog-backup-${e.exportedAt.slice(0,10)}.json`,document.body.appendChild(a),a.click(),document.body.removeChild(a),setTimeout(()=>URL.revokeObjectURL(n),1e4)}async function nD(e){let t,n;try{t=e.profilePicture?await rw(e.profilePicture):null,n=(await Promise.all(e.endPictures.map(rw))).map(a=>({...a,isSynced:!0}))}catch{throw new Error("Import failed: the pictures in this backup are damaged. Nothing was changed.")}try{await eA().replaceData(e.data,[{kind:"attachment",key:"profilePicture",value:t}])}catch{throw new Error("Import failed (storage error). The data on this device is unchanged.")}try{await Tk(n)}catch{throw new Error("Sessions were imported, but the end pictures could not be saved. Import the same file again to finish.")}}const rD=T.div`
  margin-bottom: 24px;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;

  @media (max-width: 768px) {
    margin-bottom: 16px;
  }
`,aD=T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
`,iD=T.p`
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #4b5563;
`,oD=T.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`,aw=T.button`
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
`,lD=T.p`
  margin: 8px 0 0 0;
  font-size: 13px;
  color: ${e=>e.$error?"#dc2626":"#047857"};
`;function uD(){const e=x.useRef(null),[t,n]=x.useState(!1),[a,o]=x.useState(null),u=async()=>{n(!0),o(null);try{await tD(),o({message:"Backup file downloaded.",error:!1})}catch{o({message:"Export failed.",error:!0})}finally{n(!1)}},s=async f=>{o(null);let d;try{d=F_(await f.text())}catch(p){o({message:p instanceof Error?p.message:"Invalid file.",error:!0});return}const h=d.data.sessions.length;if(window.confirm(`Replace all data on this device with this backup (${h} session${h===1?"":"s"})? Data not in the backup will be lost.`)){n(!0);try{await nD(d),window.location.reload()}catch(p){o({message:p instanceof Error?p.message:"Import failed.",error:!0}),n(!1)}}};return A.jsxs(rD,{"data-testid":"local-data-section",children:[A.jsx(aD,{children:"Your data"}),A.jsx(iD,{children:AA}),A.jsxs(oD,{children:[A.jsx(aw,{type:"button",onClick:u,disabled:t,"data-testid":"export-data-button",children:"Export data"}),A.jsx(aw,{type:"button",onClick:()=>e.current?.click(),disabled:t,"data-testid":"import-data-button",children:"Import data"}),A.jsx("input",{ref:e,type:"file",accept:"application/json,.json",style:{display:"none"},"data-testid":"import-data-input",onChange:f=>{const d=f.target.files?.[0];f.target.value="",d&&s(d)}})]}),a&&A.jsx(lD,{$error:a.error,role:"status",children:a.message})]})}const cD=T.div`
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
`,sD=T.div`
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
`,fD=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
  position: relative;

  @media (max-width: 768px) {
    padding: 16px 20px 12px;
  }
`,dD=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,hD=T.button`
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
`,pD=T.div`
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
`,Sp=T.div`
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 768px) {
    margin-bottom: 16px;
  }
`,mD=T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;

  @media (max-width: 768px) {
    font-size: 15px;
    margin: 0 0 12px 0;
  }
`,gD=T.div`
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }
`,vD=T.label`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
`,yD=T.input`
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
`,bD=T.div`
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
`,xD=T.span`
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`,wD=T.div`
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
`,iw=T.button`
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
`,SD=T.a`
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
`,ED=T.div`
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
`,AD=T.div`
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
`,Ep=T.div`
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  text-align: center;
  margin-top: 8px;
`,Ap=T.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`,vv=T.button`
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
`,yv=T.div`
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
`,OD=({selectedBowType:e,availableBowTypes:t,onSelect:n,"data-testid":a})=>{const[o,u]=x.useState(!1),s=t.find(f=>f.type===e);return A.jsxs("div",{"data-testid":a,children:[A.jsxs(vv,{type:"button",onClick:()=>u(!0),"aria-label":`Current bow type: ${s?.displayName}. Click to change bow type.`,title:`Current: ${s?.displayName} bow`,"data-testid":"bow-type-selector-button",children:[A.jsx(cv,{iconPath:s?.iconPath||Rr("/images/bow/ic_bow_recurve_black_24dp.svg"),alt:`${s?.displayName} bow`,size:28}),A.jsx("span",{style:{position:"absolute",left:"-9999px"},children:s?.displayName}),A.jsx(yv,{"aria-hidden":"true"})]}),A.jsx(yA,{isOpen:o,selectedBowType:e,availableBowTypes:t,onSelect:n,onClose:()=>u(!1)})]})},TD=({selectedDistance:e,availableDistances:t,onSelect:n,"data-testid":a})=>{const[o,u]=x.useState(!1),s=e?.label||"Select Distance";return A.jsxs("div",{"data-testid":a,children:[A.jsxs(vv,{type:"button",onClick:()=>u(!0),"aria-label":`Current distance: ${s}. Click to change distance.`,title:`Current: ${s}`,"data-testid":"distance-selector-button",children:[s,A.jsx("span",{style:{position:"absolute",left:"-9999px"},children:s}),A.jsx(yv,{"aria-hidden":"true"})]}),A.jsx(EA,{isOpen:o,selectedDistance:e,availableDistances:t,onSelect:n,onClose:()=>u(!1)})]})},jD=({selectedTargetSize:e,availableTargetSizes:t,onSelect:n,"data-testid":a})=>{const[o,u]=x.useState(!1),s=t.find(f=>f.size===e);return A.jsxs("div",{"data-testid":a,children:[A.jsxs(vv,{type:"button",onClick:()=>u(!0),"aria-label":`Current target size: ${s?.displayName}. Click to change target size.`,title:`Current: ${s?.displayName} target`,"data-testid":"target-size-selector-button",children:[A.jsx(sv,{size:e,iconSize:28}),A.jsx("span",{style:{position:"absolute",left:"-9999px"},children:s?.displayName}),A.jsx(yv,{"aria-hidden":"true"})]}),A.jsx(xA,{isOpen:o,selectedTargetSize:e,availableTargetSizes:t,onSelect:n,onClose:()=>u(!1)})]})},CD=x.memo(({isOpen:e,onClose:t,triggerElementRef:n})=>{const a=x.useRef(null),o=x.useRef(null),u=x.useRef(null),s=x.useRef(null),{profile:f,saveProfile:d,validationErrors:h,validateDisplayName:p}=yf(),{availableBowTypes:g,selectedBowType:y}=uv(),{availableDistances:b,selectedDistance:S}=hv(),{availableTargetSizes:E,selectedTargetSize:w}=bA(),[j,M]=x.useState({displayName:"",defaultBowType:y,defaultDistance:S,defaultTargetSize:w}),[k,N]=x.useState(!1),[D,$]=x.useState(!1),[Y,Z]=x.useState(null);x.useEffect(()=>{e&&requestAnimationFrame(()=>{M({displayName:f?.displayName||"",defaultBowType:y,defaultDistance:S||b[0]||{value:18,label:"18m"},defaultTargetSize:w}),$(!1),Z(null)})},[e,f,y,S,w,b]),x.useEffect(()=>{if(j.displayName.length>vo)Z(`Display name must be no more than ${vo} characters`);else{const L=p(j.displayName);Z(L)}},[j.displayName,p]),x.useEffect(()=>{!e&&n?.current&&n.current.focus()},[e,n]),x.useEffect(()=>{if(!e)return;const L={overflow:document.body.style.overflow,position:document.body.style.position,width:document.body.style.width};return document.body.style.overflow="hidden",document.body.style.position="fixed",document.body.style.width="100%",()=>{document.body.style.overflow=L.overflow,document.body.style.position=L.position,document.body.style.width=L.width}},[e]),x.useEffect(()=>{if(!e)return;const L=a.current?.querySelector("[data-modal-body]");if(!L)return;let K;const oe=()=>{if(document.activeElement instanceof HTMLElement){const ue=document.activeElement.tagName.toLowerCase();(ue==="input"||ue==="textarea")&&(clearTimeout(K),K=setTimeout(()=>{document.activeElement.blur()},100))}};return L.addEventListener("scroll",oe,{passive:!0}),()=>{L.removeEventListener("scroll",oe),clearTimeout(K)}},[e]),x.useEffect(()=>{if(!e)return;const L=oe=>{if(oe.key==="Escape"){t();return}if(oe.key==="Tab"){const ue=a.current?.querySelectorAll('input, select, button:not([disabled]), a[href], [tabindex="0"]');if(ue&&ue.length>0){const Ae=ue[0],Ne=ue[ue.length-1];oe.shiftKey&&document.activeElement===Ae?(oe.preventDefault(),Ne.focus()):!oe.shiftKey&&document.activeElement===Ne&&(oe.preventDefault(),Ae.focus())}}},K=oe=>{a.current&&!a.current.contains(oe.target)&&t()};return document.addEventListener("keydown",L),document.addEventListener("mousedown",K),()=>{document.removeEventListener("keydown",L),document.removeEventListener("mousedown",K)}},[e,t]),x.useEffect(()=>{e&&s.current&&requestAnimationFrame(()=>{s.current?.focus()})},[e]);const W=x.useCallback((L,K)=>{M(oe=>{const ue={...oe,[L]:K};return $(!0),ue})},[]),le=async L=>{L.preventDefault(),N(!0);try{await d(j)&&($(!1),t(),window.dispatchEvent(new CustomEvent("profileSaveSuccess",{detail:{message:"Profile updated successfully"}})))}finally{N(!1)}},te=()=>{t()},ae=Y||h.displayName,me=j.displayName.length>vo,ve=D&&!k&&!me;return e?A.jsx(cD,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"profile-modal-title",children:A.jsxs(sD,{ref:a,"data-testid":"profile-modal",children:[A.jsxs(fD,{children:[A.jsx(dD,{id:"profile-modal-title",children:"Edit Profile"}),A.jsx(hD,{ref:s,onClick:t,"aria-label":"Close profile editor",title:"Close",children:"×"})]}),A.jsxs(pD,{"data-modal-body":!0,children:[A.jsxs("form",{onSubmit:le,children:[A.jsx(Sp,{children:A.jsx(B_,{})}),A.jsx(Sp,{children:A.jsxs(gD,{children:[A.jsx(vD,{htmlFor:"displayName",children:"Name"}),A.jsx(yD,{ref:o,id:"displayName",type:"text",value:j.displayName,onChange:L=>W("displayName",L.target.value),placeholder:"Enter your name",maxLength:vo+10,$hasError:!!ae,"aria-describedby":ae?"displayName-error":void 0}),ae&&A.jsxs(bD,{id:"displayName-error",role:"alert",children:[A.jsx(xD,{children:"⚠"}),ae]})]})}),A.jsxs(Sp,{children:[A.jsx(mD,{children:"Archery Preferences"}),A.jsxs(AD,{children:[A.jsxs(Ap,{children:[A.jsx(OD,{selectedBowType:j.defaultBowType,availableBowTypes:g,onSelect:L=>W("defaultBowType",L),"data-testid":"profile-bow-type-selector"}),A.jsx(Ep,{children:"Bow Type"})]}),A.jsxs(Ap,{children:[A.jsx(TD,{selectedDistance:j.defaultDistance,availableDistances:b,onSelect:L=>W("defaultDistance",L),"data-testid":"profile-distance-selector"}),A.jsx(Ep,{children:"Distance"})]}),A.jsxs(Ap,{children:[A.jsx(jD,{selectedTargetSize:j.defaultTargetSize,availableTargetSizes:E,onSelect:L=>W("defaultTargetSize",L),"data-testid":"profile-target-size-selector"}),A.jsx(Ep,{children:"Target Size"})]})]})]}),A.jsx(uD,{}),A.jsxs(wD,{children:[A.jsx(iw,{ref:u,type:"submit",$variant:"primary",disabled:!ve,"aria-label":"Save",title:"Save",children:k?A.jsx(ED,{}):A.jsx("span",{style:{color:"#10b981"},children:"✓"})}),A.jsxs(iw,{type:"button",$variant:"secondary",onClick:te,disabled:k,"aria-label":"Cancel",title:"Cancel",children:[A.jsx("span",{style:{color:"#ef4444"},children:"✕"}),A.jsx("span",{style:{position:"absolute",left:"-9999px"},children:"Cancel"})]})]})]}),A.jsx(SD,{href:Rr("about/"),"data-testid":"about-link",children:"About"})]})]})}):null});function MD(e,t=!0){const[n,a]=x.useState({bowType:"all",distance:"all",targetSize:"all",timeRangeType:"sessions",timeRangeValue:10}),[o,u]=x.useState(null),[s,f]=x.useState(!1),[d,h]=x.useState(null),p=x.useCallback(async()=>{f(!0),h(null);try{const y=await er.getMetrics(n);u(y)}catch(y){const b=y instanceof Error?y.message:"Failed to fetch metrics";h(b)}finally{f(!1)}},[n]),g=x.useCallback(async()=>{await p()},[p]);return x.useEffect(()=>{t&&p()},[p,t]),{data:o,loading:s,error:d,filters:n,setFilters:a,refetch:g}}const kD=T.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,_D=T.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,DD=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,Xc=T.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Vc=T.label`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.3px;
`,Zc=T.select`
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
`,zD=T.input`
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
`,PD=T.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`,ND=T.button`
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
`,RD=T.div`
  display: flex;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`,LD=({filters:e,onFiltersChange:t})=>{const n=d=>{t({...e,bowType:d.target.value})},a=d=>{t({...e,distance:d.target.value})},o=d=>{t({...e,targetSize:d.target.value})},u=d=>{t({...e,timeRangeType:d.target.value})},s=d=>{const h=parseInt(d.target.value,10);!isNaN(h)&&h>0&&t({...e,timeRangeValue:h})},f=()=>{t({bowType:"all",distance:"all",targetSize:"all",timeRangeType:"sessions",timeRangeValue:10})};return A.jsxs(kD,{children:[A.jsx(_D,{children:"Filter Metrics"}),A.jsxs(DD,{children:[A.jsxs(Xc,{children:[A.jsx(Vc,{htmlFor:"bow-type-filter",children:"Bow Type"}),A.jsxs(Zc,{id:"bow-type-filter",value:e.bowType,onChange:n,children:[A.jsx("option",{value:"all",children:"All Bow Types"}),A.jsx("option",{value:"compound",children:"Compound"}),A.jsx("option",{value:"recurve",children:"Recurve"}),A.jsx("option",{value:"barebow",children:"Barebow"}),A.jsx("option",{value:"longbow",children:"Longbow"}),A.jsx("option",{value:"horse",children:"Horse Bow"}),A.jsx("option",{value:"yumi",children:"Yumi"})]})]}),A.jsxs(Xc,{children:[A.jsx(Vc,{htmlFor:"distance-filter",children:"Distance"}),A.jsxs(Zc,{id:"distance-filter",value:e.distance,onChange:a,children:[A.jsx("option",{value:"all",children:"All Distances"}),A.jsx("option",{value:"18",children:"18m"}),A.jsx("option",{value:"25",children:"25m"}),A.jsx("option",{value:"30",children:"30m"}),A.jsx("option",{value:"50",children:"50m"}),A.jsx("option",{value:"60",children:"60m"}),A.jsx("option",{value:"70",children:"70m"}),A.jsx("option",{value:"90",children:"90m"})]})]}),A.jsxs(Xc,{children:[A.jsx(Vc,{htmlFor:"target-size-filter",children:"Target Size"}),A.jsxs(Zc,{id:"target-size-filter",value:e.targetSize,onChange:o,children:[A.jsx("option",{value:"all",children:"All Target Sizes"}),A.jsx("option",{value:"40cm",children:"40cm"}),A.jsx("option",{value:"80cm",children:"80cm"}),A.jsx("option",{value:"122cm",children:"122cm"})]})]}),A.jsxs(Xc,{children:[A.jsx(Vc,{htmlFor:"time-range-filter",children:"Time Range"}),A.jsxs(PD,{children:[A.jsxs(Zc,{id:"time-range-filter",value:e.timeRangeType,onChange:u,children:[A.jsx("option",{value:"sessions",children:"Sessions"}),A.jsx("option",{value:"days",children:"Days"})]}),A.jsx(zD,{type:"number",min:"1",value:e.timeRangeValue,onChange:s,placeholder:"Value"})]})]})]}),A.jsx(RD,{children:A.jsx(ND,{onClick:f,children:"Reset to Defaults"})})]})},$D=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,Qc=T.div`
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
`,Yl=T.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
`,Fc=T.div`
  font-size: 36px;
  font-weight: 700;
  color: ${e=>e.$color||"#1f2937"};
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`,Op=T.span`
  font-size: 20px;
  font-weight: 600;
  margin-left: 4px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`,UD=({summary:e})=>{const t=(a,o=1)=>a.toFixed(o),n=a=>a.toFixed(1);return A.jsxs($D,{children:[A.jsxs(Qc,{"data-testid":"average-stat",children:[A.jsx(Yl,{children:"Average Per Arrow"}),A.jsx(Fc,{$color:"#10b981",children:t(e.averagePerArrow,2)})]}),A.jsxs(Qc,{"data-testid":"x-rate-stat",children:[A.jsx(Yl,{children:"X-Ring Rate"}),A.jsxs(Fc,{$color:"#ef4444",children:[n(e.xRate),A.jsx(Op,{children:"%"})]})]}),A.jsxs(Qc,{"data-testid":"ten-rate-stat",children:[A.jsx(Yl,{children:"10-Ring Rate"}),A.jsxs(Fc,{$color:"#3b82f6",children:[n(e.tenRate),A.jsx(Op,{children:"%"})]})]}),A.jsxs(Qc,{"data-testid":"miss-rate-stat",children:[A.jsx(Yl,{children:"Miss Rate"}),A.jsxs(Fc,{$color:"#6b7280",children:[n(e.missRate),A.jsx(Op,{children:"%"})]}),A.jsxs(Yl,{children:[e.missCountTotal," ",e.missCountTotal===1?"miss":"misses"]})]})]})};function _A(e){var t,n,a="";if(typeof e=="string"||typeof e=="number")a+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=_A(e[t]))&&(a&&(a+=" "),a+=n)}else for(n in e)e[n]&&(a&&(a+=" "),a+=n);return a}function nt(){for(var e,t,n=0,a="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=_A(e))&&(a&&(a+=" "),a+=t);return a}var BD=["dangerouslySetInnerHTML","onCopy","onCopyCapture","onCut","onCutCapture","onPaste","onPasteCapture","onCompositionEnd","onCompositionEndCapture","onCompositionStart","onCompositionStartCapture","onCompositionUpdate","onCompositionUpdateCapture","onFocus","onFocusCapture","onBlur","onBlurCapture","onChange","onChangeCapture","onBeforeInput","onBeforeInputCapture","onInput","onInputCapture","onReset","onResetCapture","onSubmit","onSubmitCapture","onInvalid","onInvalidCapture","onLoad","onLoadCapture","onError","onErrorCapture","onKeyDown","onKeyDownCapture","onKeyPress","onKeyPressCapture","onKeyUp","onKeyUpCapture","onAbort","onAbortCapture","onCanPlay","onCanPlayCapture","onCanPlayThrough","onCanPlayThroughCapture","onDurationChange","onDurationChangeCapture","onEmptied","onEmptiedCapture","onEncrypted","onEncryptedCapture","onEnded","onEndedCapture","onLoadedData","onLoadedDataCapture","onLoadedMetadata","onLoadedMetadataCapture","onLoadStart","onLoadStartCapture","onPause","onPauseCapture","onPlay","onPlayCapture","onPlaying","onPlayingCapture","onProgress","onProgressCapture","onRateChange","onRateChangeCapture","onSeeked","onSeekedCapture","onSeeking","onSeekingCapture","onStalled","onStalledCapture","onSuspend","onSuspendCapture","onTimeUpdate","onTimeUpdateCapture","onVolumeChange","onVolumeChangeCapture","onWaiting","onWaitingCapture","onAuxClick","onAuxClickCapture","onClick","onClickCapture","onContextMenu","onContextMenuCapture","onDoubleClick","onDoubleClickCapture","onDrag","onDragCapture","onDragEnd","onDragEndCapture","onDragEnter","onDragEnterCapture","onDragExit","onDragExitCapture","onDragLeave","onDragLeaveCapture","onDragOver","onDragOverCapture","onDragStart","onDragStartCapture","onDrop","onDropCapture","onMouseDown","onMouseDownCapture","onMouseEnter","onMouseLeave","onMouseMove","onMouseMoveCapture","onMouseOut","onMouseOutCapture","onMouseOver","onMouseOverCapture","onMouseUp","onMouseUpCapture","onSelect","onSelectCapture","onTouchCancel","onTouchCancelCapture","onTouchEnd","onTouchEndCapture","onTouchMove","onTouchMoveCapture","onTouchStart","onTouchStartCapture","onPointerDown","onPointerDownCapture","onPointerMove","onPointerMoveCapture","onPointerUp","onPointerUpCapture","onPointerCancel","onPointerCancelCapture","onPointerEnter","onPointerEnterCapture","onPointerLeave","onPointerLeaveCapture","onPointerOver","onPointerOverCapture","onPointerOut","onPointerOutCapture","onGotPointerCapture","onGotPointerCaptureCapture","onLostPointerCapture","onLostPointerCaptureCapture","onScroll","onScrollCapture","onWheel","onWheelCapture","onAnimationStart","onAnimationStartCapture","onAnimationEnd","onAnimationEndCapture","onAnimationIteration","onAnimationIterationCapture","onTransitionEnd","onTransitionEndCapture"];function bv(e){if(typeof e!="string")return!1;var t=BD;return t.includes(e)}var ID=["aria-activedescendant","aria-atomic","aria-autocomplete","aria-busy","aria-checked","aria-colcount","aria-colindex","aria-colspan","aria-controls","aria-current","aria-describedby","aria-details","aria-disabled","aria-errormessage","aria-expanded","aria-flowto","aria-haspopup","aria-hidden","aria-invalid","aria-keyshortcuts","aria-label","aria-labelledby","aria-level","aria-live","aria-modal","aria-multiline","aria-multiselectable","aria-orientation","aria-owns","aria-placeholder","aria-posinset","aria-pressed","aria-readonly","aria-relevant","aria-required","aria-roledescription","aria-rowcount","aria-rowindex","aria-rowspan","aria-selected","aria-setsize","aria-sort","aria-valuemax","aria-valuemin","aria-valuenow","aria-valuetext","className","color","height","id","lang","max","media","method","min","name","style","target","width","role","tabIndex","accentHeight","accumulate","additive","alignmentBaseline","allowReorder","alphabetic","amplitude","arabicForm","ascent","attributeName","attributeType","autoReverse","azimuth","baseFrequency","baselineShift","baseProfile","bbox","begin","bias","by","calcMode","capHeight","clip","clipPath","clipPathUnits","clipRule","colorInterpolation","colorInterpolationFilters","colorProfile","colorRendering","contentScriptType","contentStyleType","cursor","cx","cy","d","decelerate","descent","diffuseConstant","direction","display","divisor","dominantBaseline","dur","dx","dy","edgeMode","elevation","enableBackground","end","exponent","externalResourcesRequired","fill","fillOpacity","fillRule","filter","filterRes","filterUnits","floodColor","floodOpacity","focusable","fontFamily","fontSize","fontSizeAdjust","fontStretch","fontStyle","fontVariant","fontWeight","format","from","fx","fy","g1","g2","glyphName","glyphOrientationHorizontal","glyphOrientationVertical","glyphRef","gradientTransform","gradientUnits","hanging","horizAdvX","horizOriginX","href","ideographic","imageRendering","in2","in","intercept","k1","k2","k3","k4","k","kernelMatrix","kernelUnitLength","kerning","keyPoints","keySplines","keyTimes","lengthAdjust","letterSpacing","lightingColor","limitingConeAngle","local","markerEnd","markerHeight","markerMid","markerStart","markerUnits","markerWidth","mask","maskContentUnits","maskUnits","mathematical","mode","numOctaves","offset","opacity","operator","order","orient","orientation","origin","overflow","overlinePosition","overlineThickness","paintOrder","panose1","pathLength","patternContentUnits","patternTransform","patternUnits","pointerEvents","pointsAtX","pointsAtY","pointsAtZ","preserveAlpha","preserveAspectRatio","primitiveUnits","r","radius","refX","refY","renderingIntent","repeatCount","repeatDur","requiredExtensions","requiredFeatures","restart","result","rotate","rx","ry","seed","shapeRendering","slope","spacing","specularConstant","specularExponent","speed","spreadMethod","startOffset","stdDeviation","stemh","stemv","stitchTiles","stopColor","stopOpacity","strikethroughPosition","strikethroughThickness","string","stroke","strokeDasharray","strokeDashoffset","strokeLinecap","strokeLinejoin","strokeMiterlimit","strokeOpacity","strokeWidth","surfaceScale","systemLanguage","tableValues","targetX","targetY","textAnchor","textDecoration","textLength","textRendering","to","transform","u1","u2","underlinePosition","underlineThickness","unicode","unicodeBidi","unicodeRange","unitsPerEm","vAlphabetic","values","vectorEffect","version","vertAdvY","vertOriginX","vertOriginY","vHanging","vIdeographic","viewTarget","visibility","vMathematical","widths","wordSpacing","writingMode","x1","x2","x","xChannelSelector","xHeight","xlinkActuate","xlinkArcrole","xlinkHref","xlinkRole","xlinkShow","xlinkTitle","xlinkType","xmlBase","xmlLang","xmlns","xmlnsXlink","xmlSpace","y1","y2","y","yChannelSelector","z","zoomAndPan","ref","key","angle"];function DA(e){if(typeof e!="string")return!1;var t=ID;return t.includes(e)}function zA(e){return typeof e=="string"&&e.startsWith("data-")}function gr(e){var t=Object.entries(e).filter(n=>{var[a]=n;return DA(a)||zA(a)});return Object.fromEntries(t)}function xf(e){if(e==null)return null;if(x.isValidElement(e)&&typeof e.props=="object"&&e.props!==null){var t=e.props;return gr(t)}return typeof e=="object"&&!Array.isArray(e)?gr(e):null}function In(e){var t=Object.entries(e).filter(n=>{var[a]=n;return DA(a)||zA(a)||bv(a)});return Object.fromEntries(t)}function qD(e){return e==null?null:x.isValidElement(e)?In(e.props):typeof e=="object"&&!Array.isArray(e)?In(e):null}var HD=["children","width","height","viewBox","className","style","title","desc"];function lg(){return lg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},lg.apply(null,arguments)}function YD(e,t){if(e==null)return{};var n,a,o=GD(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function GD(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var PA=x.forwardRef((e,t)=>{var{children:n,width:a,height:o,viewBox:u,className:s,style:f,title:d,desc:h}=e,p=YD(e,HD),g=u||{width:a,height:o,x:0,y:0},y=nt("recharts-surface",s);return x.createElement("svg",lg({},In(p),{className:y,width:a,height:o,style:f,viewBox:"".concat(g.x," ").concat(g.y," ").concat(g.width," ").concat(g.height),ref:t}),x.createElement("title",null,d),x.createElement("desc",null,h),n)}),KD=["children","className"];function ug(){return ug=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},ug.apply(null,arguments)}function XD(e,t){if(e==null)return{};var n,a,o=VD(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function VD(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var zo=x.forwardRef((e,t)=>{var{children:n,className:a}=e,o=XD(e,KD),u=nt("recharts-layer",a);return x.createElement("g",ug({className:u},In(o),{ref:t}),n)}),ZD=x.createContext(null);function ht(e){return function(){return e}}const cg=Math.PI,sg=2*cg,ii=1e-6,QD=sg-ii;function NA(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function FD(e){let t=Math.floor(e);if(!(t>=0))throw new Error(`invalid digits: ${e}`);if(t>15)return NA;const n=10**t;return function(a){this._+=a[0];for(let o=1,u=a.length;o<u;++o)this._+=Math.round(arguments[o]*n)/n+a[o]}}class WD{constructor(t){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=t==null?NA:FD(t)}moveTo(t,n){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(t,n){this._append`L${this._x1=+t},${this._y1=+n}`}quadraticCurveTo(t,n,a,o){this._append`Q${+t},${+n},${this._x1=+a},${this._y1=+o}`}bezierCurveTo(t,n,a,o,u,s){this._append`C${+t},${+n},${+a},${+o},${this._x1=+u},${this._y1=+s}`}arcTo(t,n,a,o,u){if(t=+t,n=+n,a=+a,o=+o,u=+u,u<0)throw new Error(`negative radius: ${u}`);let s=this._x1,f=this._y1,d=a-t,h=o-n,p=s-t,g=f-n,y=p*p+g*g;if(this._x1===null)this._append`M${this._x1=t},${this._y1=n}`;else if(y>ii)if(!(Math.abs(g*d-h*p)>ii)||!u)this._append`L${this._x1=t},${this._y1=n}`;else{let b=a-s,S=o-f,E=d*d+h*h,w=b*b+S*S,j=Math.sqrt(E),M=Math.sqrt(y),k=u*Math.tan((cg-Math.acos((E+y-w)/(2*j*M)))/2),N=k/M,D=k/j;Math.abs(N-1)>ii&&this._append`L${t+N*p},${n+N*g}`,this._append`A${u},${u},0,0,${+(g*b>p*S)},${this._x1=t+D*d},${this._y1=n+D*h}`}}arc(t,n,a,o,u,s){if(t=+t,n=+n,a=+a,s=!!s,a<0)throw new Error(`negative radius: ${a}`);let f=a*Math.cos(o),d=a*Math.sin(o),h=t+f,p=n+d,g=1^s,y=s?o-u:u-o;this._x1===null?this._append`M${h},${p}`:(Math.abs(this._x1-h)>ii||Math.abs(this._y1-p)>ii)&&this._append`L${h},${p}`,a&&(y<0&&(y=y%sg+sg),y>QD?this._append`A${a},${a},0,1,${g},${t-f},${n-d}A${a},${a},0,1,${g},${this._x1=h},${this._y1=p}`:y>ii&&this._append`A${a},${a},0,${+(y>=cg)},${g},${this._x1=t+a*Math.cos(u)},${this._y1=n+a*Math.sin(u)}`)}rect(t,n,a,o){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${a=+a}v${+o}h${-a}Z`}toString(){return this._}}function RA(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{const a=Math.floor(n);if(!(a>=0))throw new RangeError(`invalid digits: ${n}`);t=a}return e},()=>new WD(t)}function xv(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function LA(e){this._context=e}LA.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:this._context.lineTo(e,t);break}}};function wf(e){return new LA(e)}function $A(e){return e[0]}function UA(e){return e[1]}function BA(e,t){var n=ht(!0),a=null,o=wf,u=null,s=RA(f);e=typeof e=="function"?e:e===void 0?$A:ht(e),t=typeof t=="function"?t:t===void 0?UA:ht(t);function f(d){var h,p=(d=xv(d)).length,g,y=!1,b;for(a==null&&(u=o(b=s())),h=0;h<=p;++h)!(h<p&&n(g=d[h],h,d))===y&&((y=!y)?u.lineStart():u.lineEnd()),y&&u.point(+e(g,h,d),+t(g,h,d));if(b)return u=null,b+""||null}return f.x=function(d){return arguments.length?(e=typeof d=="function"?d:ht(+d),f):e},f.y=function(d){return arguments.length?(t=typeof d=="function"?d:ht(+d),f):t},f.defined=function(d){return arguments.length?(n=typeof d=="function"?d:ht(!!d),f):n},f.curve=function(d){return arguments.length?(o=d,a!=null&&(u=o(a)),f):o},f.context=function(d){return arguments.length?(d==null?a=u=null:u=o(a=d),f):a},f}function Wc(e,t,n){var a=null,o=ht(!0),u=null,s=wf,f=null,d=RA(h);e=typeof e=="function"?e:e===void 0?$A:ht(+e),t=typeof t=="function"?t:ht(t===void 0?0:+t),n=typeof n=="function"?n:n===void 0?UA:ht(+n);function h(g){var y,b,S,E=(g=xv(g)).length,w,j=!1,M,k=new Array(E),N=new Array(E);for(u==null&&(f=s(M=d())),y=0;y<=E;++y){if(!(y<E&&o(w=g[y],y,g))===j)if(j=!j)b=y,f.areaStart(),f.lineStart();else{for(f.lineEnd(),f.lineStart(),S=y-1;S>=b;--S)f.point(k[S],N[S]);f.lineEnd(),f.areaEnd()}j&&(k[y]=+e(w,y,g),N[y]=+t(w,y,g),f.point(a?+a(w,y,g):k[y],n?+n(w,y,g):N[y]))}if(M)return f=null,M+""||null}function p(){return BA().defined(o).curve(s).context(u)}return h.x=function(g){return arguments.length?(e=typeof g=="function"?g:ht(+g),a=null,h):e},h.x0=function(g){return arguments.length?(e=typeof g=="function"?g:ht(+g),h):e},h.x1=function(g){return arguments.length?(a=g==null?null:typeof g=="function"?g:ht(+g),h):a},h.y=function(g){return arguments.length?(t=typeof g=="function"?g:ht(+g),n=null,h):t},h.y0=function(g){return arguments.length?(t=typeof g=="function"?g:ht(+g),h):t},h.y1=function(g){return arguments.length?(n=g==null?null:typeof g=="function"?g:ht(+g),h):n},h.lineX0=h.lineY0=function(){return p().x(e).y(t)},h.lineY1=function(){return p().x(e).y(n)},h.lineX1=function(){return p().x(a).y(t)},h.defined=function(g){return arguments.length?(o=typeof g=="function"?g:ht(!!g),h):o},h.curve=function(g){return arguments.length?(s=g,u!=null&&(f=s(u)),h):s},h.context=function(g){return arguments.length?(g==null?u=f=null:f=s(u=g),h):u},h}class IA{constructor(t,n){this._context=t,this._x=n}areaStart(){this._line=0}areaEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line}point(t,n){switch(t=+t,n=+n,this._point){case 0:{this._point=1,this._line?this._context.lineTo(t,n):this._context.moveTo(t,n);break}case 1:this._point=2;default:{this._x?this._context.bezierCurveTo(this._x0=(this._x0+t)/2,this._y0,this._x0,n,t,n):this._context.bezierCurveTo(this._x0,this._y0=(this._y0+n)/2,t,this._y0,t,n);break}}this._x0=t,this._y0=n}}function JD(e){return new IA(e,!0)}function ez(e){return new IA(e,!1)}function _s(){}function Ds(e,t,n){e._context.bezierCurveTo((2*e._x0+e._x1)/3,(2*e._y0+e._y1)/3,(e._x0+2*e._x1)/3,(e._y0+2*e._y1)/3,(e._x0+4*e._x1+t)/6,(e._y0+4*e._y1+n)/6)}function qA(e){this._context=e}qA.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:Ds(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:Ds(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function tz(e){return new qA(e)}function HA(e){this._context=e}HA.prototype={areaStart:_s,areaEnd:_s,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._y0=this._y1=this._y2=this._y3=this._y4=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x2,this._y2),this._context.closePath();break}case 2:{this._context.moveTo((this._x2+2*this._x3)/3,(this._y2+2*this._y3)/3),this._context.lineTo((this._x3+2*this._x2)/3,(this._y3+2*this._y2)/3),this._context.closePath();break}case 3:{this.point(this._x2,this._y2),this.point(this._x3,this._y3),this.point(this._x4,this._y4);break}}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x2=e,this._y2=t;break;case 1:this._point=2,this._x3=e,this._y3=t;break;case 2:this._point=3,this._x4=e,this._y4=t,this._context.moveTo((this._x0+4*this._x1+e)/6,(this._y0+4*this._y1+t)/6);break;default:Ds(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function nz(e){return new HA(e)}function YA(e){this._context=e}YA.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3;var n=(this._x0+4*this._x1+e)/6,a=(this._y0+4*this._y1+t)/6;this._line?this._context.lineTo(n,a):this._context.moveTo(n,a);break;case 3:this._point=4;default:Ds(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function rz(e){return new YA(e)}function GA(e){this._context=e}GA.prototype={areaStart:_s,areaEnd:_s,lineStart:function(){this._point=0},lineEnd:function(){this._point&&this._context.closePath()},point:function(e,t){e=+e,t=+t,this._point?this._context.lineTo(e,t):(this._point=1,this._context.moveTo(e,t))}};function az(e){return new GA(e)}function ow(e){return e<0?-1:1}function lw(e,t,n){var a=e._x1-e._x0,o=t-e._x1,u=(e._y1-e._y0)/(a||o<0&&-0),s=(n-e._y1)/(o||a<0&&-0),f=(u*o+s*a)/(a+o);return(ow(u)+ow(s))*Math.min(Math.abs(u),Math.abs(s),.5*Math.abs(f))||0}function uw(e,t){var n=e._x1-e._x0;return n?(3*(e._y1-e._y0)/n-t)/2:t}function Tp(e,t,n){var a=e._x0,o=e._y0,u=e._x1,s=e._y1,f=(u-a)/3;e._context.bezierCurveTo(a+f,o+f*t,u-f,s-f*n,u,s)}function zs(e){this._context=e}zs.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:Tp(this,this._t0,uw(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){var n=NaN;if(e=+e,t=+t,!(e===this._x1&&t===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,Tp(this,uw(this,n=lw(this,e,t)),n);break;default:Tp(this,this._t0,n=lw(this,e,t));break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t,this._t0=n}}};function KA(e){this._context=new XA(e)}(KA.prototype=Object.create(zs.prototype)).point=function(e,t){zs.prototype.point.call(this,t,e)};function XA(e){this._context=e}XA.prototype={moveTo:function(e,t){this._context.moveTo(t,e)},closePath:function(){this._context.closePath()},lineTo:function(e,t){this._context.lineTo(t,e)},bezierCurveTo:function(e,t,n,a,o,u){this._context.bezierCurveTo(t,e,a,n,u,o)}};function iz(e){return new zs(e)}function oz(e){return new KA(e)}function VA(e){this._context=e}VA.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=[],this._y=[]},lineEnd:function(){var e=this._x,t=this._y,n=e.length;if(n)if(this._line?this._context.lineTo(e[0],t[0]):this._context.moveTo(e[0],t[0]),n===2)this._context.lineTo(e[1],t[1]);else for(var a=cw(e),o=cw(t),u=0,s=1;s<n;++u,++s)this._context.bezierCurveTo(a[0][u],o[0][u],a[1][u],o[1][u],e[s],t[s]);(this._line||this._line!==0&&n===1)&&this._context.closePath(),this._line=1-this._line,this._x=this._y=null},point:function(e,t){this._x.push(+e),this._y.push(+t)}};function cw(e){var t,n=e.length-1,a,o=new Array(n),u=new Array(n),s=new Array(n);for(o[0]=0,u[0]=2,s[0]=e[0]+2*e[1],t=1;t<n-1;++t)o[t]=1,u[t]=4,s[t]=4*e[t]+2*e[t+1];for(o[n-1]=2,u[n-1]=7,s[n-1]=8*e[n-1]+e[n],t=1;t<n;++t)a=o[t]/u[t-1],u[t]-=a,s[t]-=a*s[t-1];for(o[n-1]=s[n-1]/u[n-1],t=n-2;t>=0;--t)o[t]=(s[t]-o[t+1])/u[t];for(u[n-1]=(e[n]+o[n-1])/2,t=0;t<n-1;++t)u[t]=2*e[t+1]-o[t+1];return[o,u]}function lz(e){return new VA(e)}function Sf(e,t){this._context=e,this._t=t}Sf.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=this._y=NaN,this._point=0},lineEnd:function(){0<this._t&&this._t<1&&this._point===2&&this._context.lineTo(this._x,this._y),(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line>=0&&(this._t=1-this._t,this._line=1-this._line)},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:{if(this._t<=0)this._context.lineTo(this._x,t),this._context.lineTo(e,t);else{var n=this._x*(1-this._t)+e*this._t;this._context.lineTo(n,this._y),this._context.lineTo(n,t)}break}}this._x=e,this._y=t}};function uz(e){return new Sf(e,.5)}function cz(e){return new Sf(e,0)}function sz(e){return new Sf(e,1)}function Eo(e,t){if((s=e.length)>1)for(var n=1,a,o,u=e[t[0]],s,f=u.length;n<s;++n)for(o=u,u=e[t[n]],a=0;a<f;++a)u[a][1]+=u[a][0]=isNaN(o[a][1])?o[a][0]:o[a][1]}function fg(e){for(var t=e.length,n=new Array(t);--t>=0;)n[t]=t;return n}function fz(e,t){return e[t]}function dz(e){const t=[];return t.key=e,t}function hz(){var e=ht([]),t=fg,n=Eo,a=fz;function o(u){var s=Array.from(e.apply(this,arguments),dz),f,d=s.length,h=-1,p;for(const g of u)for(f=0,++h;f<d;++f)(s[f][h]=[0,+a(g,s[f].key,h,u)]).data=g;for(f=0,p=xv(t(s));f<d;++f)s[p[f]].index=f;return n(s,p),s}return o.keys=function(u){return arguments.length?(e=typeof u=="function"?u:ht(Array.from(u)),o):e},o.value=function(u){return arguments.length?(a=typeof u=="function"?u:ht(+u),o):a},o.order=function(u){return arguments.length?(t=u==null?fg:typeof u=="function"?u:ht(Array.from(u)),o):t},o.offset=function(u){return arguments.length?(n=u??Eo,o):n},o}function pz(e,t){if((a=e.length)>0){for(var n,a,o=0,u=e[0].length,s;o<u;++o){for(s=n=0;n<a;++n)s+=e[n][o][1]||0;if(s)for(n=0;n<a;++n)e[n][o][1]/=s}Eo(e,t)}}function mz(e,t){if((o=e.length)>0){for(var n=0,a=e[t[0]],o,u=a.length;n<u;++n){for(var s=0,f=0;s<o;++s)f+=e[s][n][1]||0;a[n][1]+=a[n][0]=-f/2}Eo(e,t)}}function gz(e,t){if(!(!((s=e.length)>0)||!((u=(o=e[t[0]]).length)>0))){for(var n=0,a=1,o,u,s;a<u;++a){for(var f=0,d=0,h=0;f<s;++f){for(var p=e[t[f]],g=p[a][1]||0,y=p[a-1][1]||0,b=(g-y)/2,S=0;S<f;++S){var E=e[t[S]],w=E[a][1]||0,j=E[a-1][1]||0;b+=w-j}d+=g,h+=b*g}o[a-1][1]+=o[a-1][0]=n,d&&(n-=h/d)}o[a-1][1]+=o[a-1][0]=n,Eo(e,t)}}var jp={},Cp={},sw;function vz(){return sw||(sw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==="__proto__"}e.isUnsafeProperty=t})(Cp)),Cp}var Mp={},fw;function ZA(){return fw||(fw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){switch(typeof n){case"number":case"symbol":return!1;case"string":return n.includes(".")||n.includes("[")||n.includes("]")}}e.isDeepKey=t})(Mp)),Mp}var kp={},dw;function wv(){return dw||(dw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="string"||typeof n=="symbol"?n:Object.is(n?.valueOf?.(),-0)?"-0":String(n)}e.toKey=t})(kp)),kp}var _p={},Dp={},hw;function yz(){return hw||(hw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){if(n==null)return"";if(typeof n=="string")return n;if(Array.isArray(n))return n.map(t).join(",");const a=String(n);return a==="0"&&Object.is(Number(n),-0)?"-0":a}e.toString=t})(Dp)),Dp}var pw;function Sv(){return pw||(pw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=yz(),n=wv();function a(o){if(Array.isArray(o))return o.map(n.toKey);if(typeof o=="symbol")return[o];o=t.toString(o);const u=[],s=o.length;if(s===0)return u;let f=0,d="",h="",p=!1;for(o.charCodeAt(0)===46&&(u.push(""),f++);f<s;){const g=o[f];h?g==="\\"&&f+1<s?(f++,d+=o[f]):g===h?h="":d+=g:p?g==='"'||g==="'"?h=g:g==="]"?(p=!1,u.push(d),d=""):d+=g:g==="["?(p=!0,d&&(u.push(d),d="")):g==="."?d&&(u.push(d),d=""):d+=g,f++}return d&&u.push(d),u}e.toPath=a})(_p)),_p}var mw;function Ev(){return mw||(mw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=vz(),n=ZA(),a=wv(),o=Sv();function u(f,d,h){if(f==null)return h;switch(typeof d){case"string":{if(t.isUnsafeProperty(d))return h;const p=f[d];return p===void 0?n.isDeepKey(d)?u(f,o.toPath(d),h):h:p}case"number":case"symbol":{typeof d=="number"&&(d=a.toKey(d));const p=f[d];return p===void 0?h:p}default:{if(Array.isArray(d))return s(f,d,h);if(Object.is(d?.valueOf(),-0)?d="-0":d=String(d),t.isUnsafeProperty(d))return h;const p=f[d];return p===void 0?h:p}}}function s(f,d,h){if(d.length===0)return h;let p=f;for(let g=0;g<d.length;g++){if(p==null||t.isUnsafeProperty(d[g]))return h;p=p[d[g]]}return p===void 0?h:p}e.get=u})(jp)),jp}var zp,gw;function bz(){return gw||(gw=1,zp=Ev().get),zp}var xz=bz();const Ef=Si(xz);var Un=e=>e===0?0:e>0?1:-1,ar=e=>typeof e=="number"&&e!=+e,Vr=e=>typeof e=="string"&&e.indexOf("%")===e.length-1,we=e=>(typeof e=="number"||e instanceof Number)&&!ar(e),vr=e=>we(e)||typeof e=="string",wz=0,iu=e=>{var t=++wz;return"".concat(e||"").concat(t)},Ra=function(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1;if(!we(t)&&typeof t!="string")return a;var u;if(Vr(t)){if(n==null)return a;var s=t.indexOf("%");u=n*parseFloat(t.slice(0,s))/100}else u=+t;return ar(u)&&(u=a),o&&n!=null&&u>n&&(u=n),u},QA=e=>{if(!Array.isArray(e))return!1;for(var t=e.length,n={},a=0;a<t;a++)if(!n[e[a]])n[e[a]]=!0;else return!0;return!1};function Lr(e,t,n){return we(e)&&we(t)?e+n*(t-e):t}function FA(e,t,n){if(!(!e||!e.length))return e.find(a=>a&&(typeof t=="function"?t(a):Ef(a,t))===n)}var Dt=e=>e===null||typeof e>"u",Av=e=>Dt(e)?e:"".concat(e.charAt(0).toUpperCase()).concat(e.slice(1)),Ov=(e,t)=>{if(!e||typeof e=="function"||typeof e=="boolean")return null;var n=e;if(x.isValidElement(e)&&(n=e.props),typeof n!="object"&&typeof n!="function")return null;var a={};return Object.keys(n).forEach(o=>{bv(o)&&(a[o]=(u=>n[o](n,u)))}),a},Sz=(e,t,n)=>a=>(e(t,n,a),null),Ez=(e,t,n)=>{if(e===null||typeof e!="object"&&typeof e!="function")return null;var a=null;return Object.keys(e).forEach(o=>{var u=e[o];bv(o)&&typeof u=="function"&&(a||(a={}),a[o]=Sz(u,t,n))}),a},Pp={},Np={},vw;function Az(){return vw||(vw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a){const o=new Map;for(let u=0;u<n.length;u++){const s=n[u],f=a(s);o.has(f)||o.set(f,s)}return Array.from(o.values())}e.uniqBy=t})(Np)),Np}var Rp={},yw;function WA(){return yw||(yw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n}e.identity=t})(Rp)),Rp}var Lp={},$p={},Up={},bw;function Oz(){return bw||(bw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Number.isSafeInteger(n)&&n>=0}e.isLength=t})(Up)),Up}var xw;function Tv(){return xw||(xw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Oz();function n(a){return a!=null&&typeof a!="function"&&t.isLength(a.length)}e.isArrayLike=n})($p)),$p}var Bp={},ww;function Tz(){return ww||(ww=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="object"&&n!==null}e.isObjectLike=t})(Bp)),Bp}var Sw;function jz(){return Sw||(Sw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Tv(),n=Tz();function a(o){return n.isObjectLike(o)&&t.isArrayLike(o)}e.isArrayLikeObject=a})(Lp)),Lp}var Ip={},qp={},Ew;function Cz(){return Ew||(Ew=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Ev();function n(a){return function(o){return t.get(o,a)}}e.property=n})(qp)),qp}var Hp={},Yp={},Gp={},Kp={},Aw;function JA(){return Aw||(Aw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n!==null&&(typeof n=="object"||typeof n=="function")}e.isObject=t})(Kp)),Kp}var Xp={},Ow;function eO(){return Ow||(Ow=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null||typeof n!="object"&&typeof n!="function"}e.isPrimitive=t})(Xp)),Xp}var Vp={},Tw;function tO(){return Tw||(Tw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a){return n===a||Number.isNaN(n)&&Number.isNaN(a)}e.eq=t})(Vp)),Vp}var jw;function Mz(){return jw||(jw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=jv(),n=JA(),a=eO(),o=tO();function u(g,y,b){return typeof b!="function"?t.isMatch(g,y):s(g,y,function S(E,w,j,M,k,N){const D=b(E,w,j,M,k,N);return D!==void 0?!!D:s(E,w,S,N)},new Map)}function s(g,y,b,S){if(y===g)return!0;switch(typeof y){case"object":return f(g,y,b,S);case"function":return Object.keys(y).length>0?s(g,{...y},b,S):o.eq(g,y);default:return n.isObject(g)?typeof y=="string"?y==="":!0:o.eq(g,y)}}function f(g,y,b,S){if(y==null)return!0;if(Array.isArray(y))return h(g,y,b,S);if(y instanceof Map)return d(g,y,b,S);if(y instanceof Set)return p(g,y,b,S);const E=Object.keys(y);if(g==null)return E.length===0;if(E.length===0)return!0;if(S&&S.has(y))return S.get(y)===g;S&&S.set(y,g);try{for(let w=0;w<E.length;w++){const j=E[w];if(!a.isPrimitive(g)&&!(j in g)||y[j]===void 0&&g[j]!==void 0||y[j]===null&&g[j]!==null||!b(g[j],y[j],j,g,y,S))return!1}return!0}finally{S&&S.delete(y)}}function d(g,y,b,S){if(y.size===0)return!0;if(!(g instanceof Map))return!1;for(const[E,w]of y.entries()){const j=g.get(E);if(b(j,w,E,g,y,S)===!1)return!1}return!0}function h(g,y,b,S){if(y.length===0)return!0;if(!Array.isArray(g))return!1;const E=new Set;for(let w=0;w<y.length;w++){const j=y[w];let M=!1;for(let k=0;k<g.length;k++){if(E.has(k))continue;const N=g[k];let D=!1;if(b(N,j,w,g,y,S)&&(D=!0),D){E.add(k),M=!0;break}}if(!M)return!1}return!0}function p(g,y,b,S){return y.size===0?!0:g instanceof Set?h([...g],[...y],b,S):!1}e.isMatchWith=u,e.isSetMatch=p})(Gp)),Gp}var Cw;function jv(){return Cw||(Cw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Mz();function n(a,o){return t.isMatchWith(a,o,()=>{})}e.isMatch=n})(Yp)),Yp}var Zp={},Qp={},Fp={},Mw;function kz(){return Mw||(Mw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Object.getOwnPropertySymbols(n).filter(a=>Object.prototype.propertyIsEnumerable.call(n,a))}e.getSymbols=t})(Fp)),Fp}var Wp={},kw;function nO(){return kw||(kw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null?n===void 0?"[object Undefined]":"[object Null]":Object.prototype.toString.call(n)}e.getTag=t})(Wp)),Wp}var Jp={},_w;function rO(){return _w||(_w=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t="[object RegExp]",n="[object String]",a="[object Number]",o="[object Boolean]",u="[object Arguments]",s="[object Symbol]",f="[object Date]",d="[object Map]",h="[object Set]",p="[object Array]",g="[object Function]",y="[object ArrayBuffer]",b="[object Object]",S="[object Error]",E="[object DataView]",w="[object Uint8Array]",j="[object Uint8ClampedArray]",M="[object Uint16Array]",k="[object Uint32Array]",N="[object BigUint64Array]",D="[object Int8Array]",$="[object Int16Array]",Y="[object Int32Array]",Z="[object BigInt64Array]",W="[object Float32Array]",le="[object Float64Array]";e.argumentsTag=u,e.arrayBufferTag=y,e.arrayTag=p,e.bigInt64ArrayTag=Z,e.bigUint64ArrayTag=N,e.booleanTag=o,e.dataViewTag=E,e.dateTag=f,e.errorTag=S,e.float32ArrayTag=W,e.float64ArrayTag=le,e.functionTag=g,e.int16ArrayTag=$,e.int32ArrayTag=Y,e.int8ArrayTag=D,e.mapTag=d,e.numberTag=a,e.objectTag=b,e.regexpTag=t,e.setTag=h,e.stringTag=n,e.symbolTag=s,e.uint16ArrayTag=M,e.uint32ArrayTag=k,e.uint8ArrayTag=w,e.uint8ClampedArrayTag=j})(Jp)),Jp}var em={},Dw;function _z(){return Dw||(Dw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}e.isTypedArray=t})(em)),em}var zw;function aO(){return zw||(zw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=kz(),n=nO(),a=rO(),o=eO(),u=_z();function s(p,g){return f(p,void 0,p,new Map,g)}function f(p,g,y,b=new Map,S=void 0){const E=S?.(p,g,y,b);if(E!==void 0)return E;if(o.isPrimitive(p))return p;if(b.has(p))return b.get(p);if(Array.isArray(p)){const w=new Array(p.length);b.set(p,w);for(let j=0;j<p.length;j++)w[j]=f(p[j],j,y,b,S);return Object.hasOwn(p,"index")&&(w.index=p.index),Object.hasOwn(p,"input")&&(w.input=p.input),w}if(p instanceof Date)return new Date(p.getTime());if(p instanceof RegExp){const w=new RegExp(p.source,p.flags);return w.lastIndex=p.lastIndex,w}if(p instanceof Map){const w=new Map;b.set(p,w);for(const[j,M]of p)w.set(j,f(M,j,y,b,S));return w}if(p instanceof Set){const w=new Set;b.set(p,w);for(const j of p)w.add(f(j,void 0,y,b,S));return w}if(typeof Buffer<"u"&&Buffer.isBuffer(p))return p.subarray();if(u.isTypedArray(p)){const w=new(Object.getPrototypeOf(p)).constructor(p.length);b.set(p,w);for(let j=0;j<p.length;j++)w[j]=f(p[j],j,y,b,S);return w}if(p instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&p instanceof SharedArrayBuffer)return p.slice(0);if(p instanceof DataView){const w=new DataView(p.buffer.slice(0),p.byteOffset,p.byteLength);return b.set(p,w),d(w,p,y,b,S),w}if(typeof File<"u"&&p instanceof File){const w=new File([p],p.name,{type:p.type});return b.set(p,w),d(w,p,y,b,S),w}if(typeof Blob<"u"&&p instanceof Blob){const w=new Blob([p],{type:p.type});return b.set(p,w),d(w,p,y,b,S),w}if(p instanceof Error){const w=new p.constructor;return b.set(p,w),w.message=p.message,w.name=p.name,w.stack=p.stack,w.cause=p.cause,d(w,p,y,b,S),w}if(p instanceof Boolean){const w=new Boolean(p.valueOf());return b.set(p,w),d(w,p,y,b,S),w}if(p instanceof Number){const w=new Number(p.valueOf());return b.set(p,w),d(w,p,y,b,S),w}if(p instanceof String){const w=new String(p.valueOf());return b.set(p,w),d(w,p,y,b,S),w}if(typeof p=="object"&&h(p)){const w=Object.create(Object.getPrototypeOf(p));return b.set(p,w),d(w,p,y,b,S),w}return p}function d(p,g,y=p,b,S){const E=[...Object.keys(g),...t.getSymbols(g)];for(let w=0;w<E.length;w++){const j=E[w],M=Object.getOwnPropertyDescriptor(p,j);(M==null||M.writable)&&(p[j]=f(g[j],j,y,b,S))}}function h(p){switch(n.getTag(p)){case a.argumentsTag:case a.arrayTag:case a.arrayBufferTag:case a.dataViewTag:case a.booleanTag:case a.dateTag:case a.float32ArrayTag:case a.float64ArrayTag:case a.int8ArrayTag:case a.int16ArrayTag:case a.int32ArrayTag:case a.mapTag:case a.numberTag:case a.objectTag:case a.regexpTag:case a.setTag:case a.stringTag:case a.symbolTag:case a.uint8ArrayTag:case a.uint8ClampedArrayTag:case a.uint16ArrayTag:case a.uint32ArrayTag:return!0;default:return!1}}e.cloneDeepWith=s,e.cloneDeepWithImpl=f,e.copyProperties=d})(Qp)),Qp}var Pw;function Dz(){return Pw||(Pw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=aO();function n(a){return t.cloneDeepWithImpl(a,void 0,a,new Map,void 0)}e.cloneDeep=n})(Zp)),Zp}var Nw;function zz(){return Nw||(Nw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=jv(),n=Dz();function a(o){return o=n.cloneDeep(o),u=>t.isMatch(u,o)}e.matches=a})(Hp)),Hp}var tm={},nm={},rm={},Rw;function Pz(){return Rw||(Rw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=aO(),n=rO();function a(o,u){return t.cloneDeepWith(o,(s,f,d,h)=>{const p=u?.(s,f,d,h);if(p!==void 0)return p;if(typeof o=="object")switch(Object.prototype.toString.call(o)){case n.numberTag:case n.stringTag:case n.booleanTag:{const g=new o.constructor(o?.valueOf());return t.copyProperties(g,o),g}case n.argumentsTag:{const g={};return t.copyProperties(g,o),g.length=o.length,g[Symbol.iterator]=o[Symbol.iterator],g}default:return}})}e.cloneDeepWith=a})(rm)),rm}var Lw;function Nz(){return Lw||(Lw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Pz();function n(a){return t.cloneDeepWith(a)}e.cloneDeep=n})(nm)),nm}var am={},im={},$w;function iO(){return $w||($w=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=/^(?:0|[1-9]\d*)$/;function n(a,o=Number.MAX_SAFE_INTEGER){switch(typeof a){case"number":return Number.isInteger(a)&&a>=0&&a<o;case"symbol":return!1;case"string":return t.test(a)}}e.isIndex=n})(im)),im}var om={},Uw;function Rz(){return Uw||(Uw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=nO();function n(a){return a!==null&&typeof a=="object"&&t.getTag(a)==="[object Arguments]"}e.isArguments=n})(om)),om}var Bw;function Lz(){return Bw||(Bw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=ZA(),n=iO(),a=Rz(),o=Sv();function u(s,f){let d;if(Array.isArray(f)?d=f:typeof f=="string"&&t.isDeepKey(f)&&s?.[f]==null?d=o.toPath(f):d=[f],d.length===0)return!1;let h=s;for(let p=0;p<d.length;p++){const g=d[p];if((h==null||!Object.hasOwn(h,g))&&!((Array.isArray(h)||a.isArguments(h))&&n.isIndex(g)&&g<h.length))return!1;h=h[g]}return!0}e.has=u})(am)),am}var Iw;function $z(){return Iw||(Iw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=jv(),n=wv(),a=Nz(),o=Ev(),u=Lz();function s(f,d){switch(typeof f){case"object":{Object.is(f?.valueOf(),-0)&&(f="-0");break}case"number":{f=n.toKey(f);break}}return d=a.cloneDeep(d),function(h){const p=o.get(h,f);return p===void 0?u.has(h,f):d===void 0?p===void 0:t.isMatch(p,d)}}e.matchesProperty=s})(tm)),tm}var qw;function Uz(){return qw||(qw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=WA(),n=Cz(),a=zz(),o=$z();function u(s){if(s==null)return t.identity;switch(typeof s){case"function":return s;case"object":return Array.isArray(s)&&s.length===2?o.matchesProperty(s[0],s[1]):a.matches(s);case"string":case"symbol":case"number":return n.property(s)}}e.iteratee=u})(Ip)),Ip}var Hw;function Bz(){return Hw||(Hw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Az(),n=WA(),a=jz(),o=Uz();function u(s,f=n.identity){return a.isArrayLikeObject(s)?t.uniqBy(Array.from(s),o.iteratee(f)):[]}e.uniqBy=u})(Pp)),Pp}var lm,Yw;function Iz(){return Yw||(Yw=1,lm=Bz().uniqBy),lm}var qz=Iz();const Gw=Si(qz);function Hz(e,t,n){return t===!0?Gw(e,n):typeof t=="function"?Gw(e,t):e}var um={exports:{}},cm={},sm={exports:{}},fm={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kw;function Yz(){if(Kw)return fm;Kw=1;var e=pf();function t(g,y){return g===y&&(g!==0||1/g===1/y)||g!==g&&y!==y}var n=typeof Object.is=="function"?Object.is:t,a=e.useState,o=e.useEffect,u=e.useLayoutEffect,s=e.useDebugValue;function f(g,y){var b=y(),S=a({inst:{value:b,getSnapshot:y}}),E=S[0].inst,w=S[1];return u(function(){E.value=b,E.getSnapshot=y,d(E)&&w({inst:E})},[g,b,y]),o(function(){return d(E)&&w({inst:E}),g(function(){d(E)&&w({inst:E})})},[g]),s(b),b}function d(g){var y=g.getSnapshot;g=g.value;try{var b=y();return!n(g,b)}catch{return!0}}function h(g,y){return y()}var p=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?h:f;return fm.useSyncExternalStore=e.useSyncExternalStore!==void 0?e.useSyncExternalStore:p,fm}var Xw;function Gz(){return Xw||(Xw=1,sm.exports=Yz()),sm.exports}/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vw;function Kz(){if(Vw)return cm;Vw=1;var e=pf(),t=Gz();function n(h,p){return h===p&&(h!==0||1/h===1/p)||h!==h&&p!==p}var a=typeof Object.is=="function"?Object.is:n,o=t.useSyncExternalStore,u=e.useRef,s=e.useEffect,f=e.useMemo,d=e.useDebugValue;return cm.useSyncExternalStoreWithSelector=function(h,p,g,y,b){var S=u(null);if(S.current===null){var E={hasValue:!1,value:null};S.current=E}else E=S.current;S=f(function(){function j($){if(!M){if(M=!0,k=$,$=y($),b!==void 0&&E.hasValue){var Y=E.value;if(b(Y,$))return N=Y}return N=$}if(Y=N,a(k,$))return Y;var Z=y($);return b!==void 0&&b(Y,Z)?(k=$,Y):(k=$,N=Z)}var M=!1,k,N,D=g===void 0?null:g;return[function(){return j(p())},D===null?void 0:function(){return j(D())}]},[p,g,y,b]);var w=o(h,S[0],S[1]);return s(function(){E.hasValue=!0,E.value=w},[w]),d(w),w},cm}var Zw;function Xz(){return Zw||(Zw=1,um.exports=Kz()),um.exports}var Vz=Xz(),Cv=x.createContext(null),Zz=e=>e,Xt=()=>{var e=x.useContext(Cv);return e?e.store.dispatch:Zz},Ts=()=>{},Qz=()=>Ts,Fz=(e,t)=>e===t;function ge(e){var t=x.useContext(Cv);return Vz.useSyncExternalStoreWithSelector(t?t.subscription.addNestedSub:Qz,t?t.store.getState:Ts,t?t.store.getState:Ts,t?e:Ts,Fz)}function Wz(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function Jz(e,t=`expected an object, instead received ${typeof e}`){if(typeof e!="object")throw new TypeError(t)}function eP(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){const n=e.map(a=>typeof a=="function"?`function ${a.name||"unnamed"}()`:typeof a).join(", ");throw new TypeError(`${t}[${n}]`)}}var Qw=e=>Array.isArray(e)?e:[e];function tP(e){const t=Array.isArray(e[0])?e[0]:e;return eP(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function nP(e,t){const n=[],{length:a}=e;for(let o=0;o<a;o++)n.push(e[o].apply(null,t));return n}var rP=class{constructor(e){this.value=e}deref(){return this.value}},aP=typeof WeakRef<"u"?WeakRef:rP,iP=0,Fw=1;function Jc(){return{s:iP,v:void 0,o:null,p:null}}function oO(e,t={}){let n=Jc();const{resultEqualityCheck:a}=t;let o,u=0;function s(){let f=n;const{length:d}=arguments;for(let g=0,y=d;g<y;g++){const b=arguments[g];if(typeof b=="function"||typeof b=="object"&&b!==null){let S=f.o;S===null&&(f.o=S=new WeakMap);const E=S.get(b);E===void 0?(f=Jc(),S.set(b,f)):f=E}else{let S=f.p;S===null&&(f.p=S=new Map);const E=S.get(b);E===void 0?(f=Jc(),S.set(b,f)):f=E}}const h=f;let p;if(f.s===Fw)p=f.v;else if(p=e.apply(null,arguments),u++,a){const g=o?.deref?.()??o;g!=null&&a(g,p)&&(p=g,u!==0&&u--),o=typeof p=="object"&&p!==null||typeof p=="function"?new aP(p):p}return h.s=Fw,h.v=p,p}return s.clearCache=()=>{n=Jc(),s.resetResultsCount()},s.resultsCount=()=>u,s.resetResultsCount=()=>{u=0},s}function oP(e,...t){const n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,a=(...o)=>{let u=0,s=0,f,d={},h=o.pop();typeof h=="object"&&(d=h,h=o.pop()),Wz(h,`createSelector expects an output function after the inputs, but received: [${typeof h}]`);const p={...n,...d},{memoize:g,memoizeOptions:y=[],argsMemoize:b=oO,argsMemoizeOptions:S=[]}=p,E=Qw(y),w=Qw(S),j=tP(o),M=g(function(){return u++,h.apply(null,arguments)},...E),k=b(function(){s++;const D=nP(j,arguments);return f=M.apply(null,D),f},...w);return Object.assign(k,{resultFunc:h,memoizedResultFunc:M,dependencies:j,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>f,recomputations:()=>u,resetRecomputations:()=>{u=0},memoize:g,argsMemoize:b})};return Object.assign(a,{withTypes:()=>a}),a}var G=oP(oO),lP=Object.assign((e,t=G)=>{Jz(e,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`);const n=Object.keys(e),a=n.map(u=>e[u]);return t(a,(...u)=>u.reduce((s,f,d)=>(s[n[d]]=f,s),{}))},{withTypes:()=>lP}),dm={},hm={},pm={},Ww;function uP(){return Ww||(Ww=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(a){return typeof a=="symbol"?1:a===null?2:a===void 0?3:a!==a?4:0}const n=(a,o,u)=>{if(a!==o){const s=t(a),f=t(o);if(s===f&&s===0){if(a<o)return u==="desc"?1:-1;if(a>o)return u==="desc"?-1:1}return u==="desc"?f-s:s-f}return 0};e.compareValues=n})(pm)),pm}var mm={},gm={},Jw;function lO(){return Jw||(Jw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="symbol"||n instanceof Symbol}e.isSymbol=t})(gm)),gm}var eS;function cP(){return eS||(eS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=lO(),n=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,a=/^\w*$/;function o(u,s){return Array.isArray(u)?!1:typeof u=="number"||typeof u=="boolean"||u==null||t.isSymbol(u)?!0:typeof u=="string"&&(a.test(u)||!n.test(u))||s!=null&&Object.hasOwn(s,u)}e.isKey=o})(mm)),mm}var tS;function sP(){return tS||(tS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=uP(),n=cP(),a=Sv();function o(u,s,f,d){if(u==null)return[];f=d?void 0:f,Array.isArray(u)||(u=Object.values(u)),Array.isArray(s)||(s=s==null?[null]:[s]),s.length===0&&(s=[null]),Array.isArray(f)||(f=f==null?[]:[f]),f=f.map(b=>String(b));const h=(b,S)=>{let E=b;for(let w=0;w<S.length&&E!=null;++w)E=E[S[w]];return E},p=(b,S)=>S==null||b==null?S:typeof b=="object"&&"key"in b?Object.hasOwn(S,b.key)?S[b.key]:h(S,b.path):typeof b=="function"?b(S):Array.isArray(b)?h(S,b):typeof S=="object"?S[b]:S,g=s.map(b=>(Array.isArray(b)&&b.length===1&&(b=b[0]),b==null||typeof b=="function"||Array.isArray(b)||n.isKey(b)?b:{key:b,path:a.toPath(b)}));return u.map(b=>({original:b,criteria:g.map(S=>p(S,b))})).slice().sort((b,S)=>{for(let E=0;E<g.length;E++){const w=t.compareValues(b.criteria[E],S.criteria[E],f[E]);if(w!==0)return w}return 0}).map(b=>b.original)}e.orderBy=o})(hm)),hm}var vm={},nS;function fP(){return nS||(nS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a=1){const o=[],u=Math.floor(a),s=(f,d)=>{for(let h=0;h<f.length;h++){const p=f[h];Array.isArray(p)&&d<u?s(p,d+1):o.push(p)}};return s(n,0),o}e.flatten=t})(vm)),vm}var ym={},rS;function uO(){return rS||(rS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=iO(),n=Tv(),a=JA(),o=tO();function u(s,f,d){return a.isObject(d)&&(typeof f=="number"&&n.isArrayLike(d)&&t.isIndex(f)&&f<d.length||typeof f=="string"&&f in d)?o.eq(d[f],s):!1}e.isIterateeCall=u})(ym)),ym}var aS;function dP(){return aS||(aS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=sP(),n=fP(),a=uO();function o(u,...s){const f=s.length;return f>1&&a.isIterateeCall(u,s[0],s[1])?s=[]:f>2&&a.isIterateeCall(s[0],s[1],s[2])&&(s=[s[0]]),t.orderBy(u,n.flatten(s),["asc"])}e.sortBy=o})(dm)),dm}var bm,iS;function hP(){return iS||(iS=1,bm=dP().sortBy),bm}var pP=hP();const Af=Si(pP);var cO=e=>e.legend.settings,mP=e=>e.legend.size,gP=e=>e.legend.payload;G([gP,cO],(e,t)=>{var{itemSorter:n}=t,a=e.flat(1);return n?Af(a,n):a});var es=1;function vP(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],[t,n]=x.useState({height:0,left:0,top:0,width:0}),a=x.useCallback(o=>{if(o!=null){var u=o.getBoundingClientRect(),s={height:u.height,left:u.left,top:u.top,width:u.width};(Math.abs(s.height-t.height)>es||Math.abs(s.left-t.left)>es||Math.abs(s.top-t.top)>es||Math.abs(s.width-t.width)>es)&&n({height:s.height,left:s.left,top:s.top,width:s.width})}},[t.width,t.height,t.top,t.left,...e]);return[t,a]}function $t(e){return`Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var yP=typeof Symbol=="function"&&Symbol.observable||"@@observable",oS=yP,xm=()=>Math.random().toString(36).substring(7).split("").join("."),bP={INIT:`@@redux/INIT${xm()}`,REPLACE:`@@redux/REPLACE${xm()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${xm()}`},Ps=bP;function Mv(e){if(typeof e!="object"||e===null)return!1;let t=e;for(;Object.getPrototypeOf(t)!==null;)t=Object.getPrototypeOf(t);return Object.getPrototypeOf(e)===t||Object.getPrototypeOf(e)===null}function sO(e,t,n){if(typeof e!="function")throw new Error($t(2));if(typeof t=="function"&&typeof n=="function"||typeof n=="function"&&typeof arguments[3]=="function")throw new Error($t(0));if(typeof t=="function"&&typeof n>"u"&&(n=t,t=void 0),typeof n<"u"){if(typeof n!="function")throw new Error($t(1));return n(sO)(e,t)}let a=e,o=t,u=new Map,s=u,f=0,d=!1;function h(){s===u&&(s=new Map,u.forEach((w,j)=>{s.set(j,w)}))}function p(){if(d)throw new Error($t(3));return o}function g(w){if(typeof w!="function")throw new Error($t(4));if(d)throw new Error($t(5));let j=!0;h();const M=f++;return s.set(M,w),function(){if(j){if(d)throw new Error($t(6));j=!1,h(),s.delete(M),u=null}}}function y(w){if(!Mv(w))throw new Error($t(7));if(typeof w.type>"u")throw new Error($t(8));if(typeof w.type!="string")throw new Error($t(17));if(d)throw new Error($t(9));try{d=!0,o=a(o,w)}finally{d=!1}return(u=s).forEach(M=>{M()}),w}function b(w){if(typeof w!="function")throw new Error($t(10));a=w,y({type:Ps.REPLACE})}function S(){const w=g;return{subscribe(j){if(typeof j!="object"||j===null)throw new Error($t(11));function M(){const N=j;N.next&&N.next(p())}return M(),{unsubscribe:w(M)}},[oS](){return this}}}return y({type:Ps.INIT}),{dispatch:y,subscribe:g,getState:p,replaceReducer:b,[oS]:S}}function xP(e){Object.keys(e).forEach(t=>{const n=e[t];if(typeof n(void 0,{type:Ps.INIT})>"u")throw new Error($t(12));if(typeof n(void 0,{type:Ps.PROBE_UNKNOWN_ACTION()})>"u")throw new Error($t(13))})}function fO(e){const t=Object.keys(e),n={};for(let u=0;u<t.length;u++){const s=t[u];typeof e[s]=="function"&&(n[s]=e[s])}const a=Object.keys(n);let o;try{xP(n)}catch(u){o=u}return function(s={},f){if(o)throw o;let d=!1;const h={};for(let p=0;p<a.length;p++){const g=a[p],y=n[g],b=s[g],S=y(b,f);if(typeof S>"u")throw f&&f.type,new Error($t(14));h[g]=S,d=d||S!==b}return d=d||a.length!==Object.keys(s).length,d?h:s}}function Ns(...e){return e.length===0?t=>t:e.length===1?e[0]:e.reduce((t,n)=>(...a)=>t(n(...a)))}function wP(...e){return t=>(n,a)=>{const o=t(n,a);let u=()=>{throw new Error($t(15))};const s={getState:o.getState,dispatch:(d,...h)=>u(d,...h)},f=e.map(d=>d(s));return u=Ns(...f)(o.dispatch),{...o,dispatch:u}}}function dO(e){return Mv(e)&&"type"in e&&typeof e.type=="string"}var hO=Symbol.for("immer-nothing"),lS=Symbol.for("immer-draftable"),An=Symbol.for("immer-state");function tr(e,...t){throw new Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)}var Ao=Object.getPrototypeOf;function mi(e){return!!e&&!!e[An]}function Zr(e){return e?pO(e)||Array.isArray(e)||!!e[lS]||!!e.constructor?.[lS]||yu(e)||Tf(e):!1}var SP=Object.prototype.constructor.toString();function pO(e){if(!e||typeof e!="object")return!1;const t=Ao(e);if(t===null)return!0;const n=Object.hasOwnProperty.call(t,"constructor")&&t.constructor;return n===Object?!0:typeof n=="function"&&Function.toString.call(n)===SP}function Rs(e,t){Of(e)===0?Reflect.ownKeys(e).forEach(n=>{t(n,e[n],e)}):e.forEach((n,a)=>t(a,n,e))}function Of(e){const t=e[An];return t?t.type_:Array.isArray(e)?1:yu(e)?2:Tf(e)?3:0}function dg(e,t){return Of(e)===2?e.has(t):Object.prototype.hasOwnProperty.call(e,t)}function mO(e,t,n){const a=Of(e);a===2?e.set(t,n):a===3?e.add(n):e[t]=n}function EP(e,t){return e===t?e!==0||1/e===1/t:e!==e&&t!==t}function yu(e){return e instanceof Map}function Tf(e){return e instanceof Set}function oi(e){return e.copy_||e.base_}function hg(e,t){if(yu(e))return new Map(e);if(Tf(e))return new Set(e);if(Array.isArray(e))return Array.prototype.slice.call(e);const n=pO(e);if(t===!0||t==="class_only"&&!n){const a=Object.getOwnPropertyDescriptors(e);delete a[An];let o=Reflect.ownKeys(a);for(let u=0;u<o.length;u++){const s=o[u],f=a[s];f.writable===!1&&(f.writable=!0,f.configurable=!0),(f.get||f.set)&&(a[s]={configurable:!0,writable:!0,enumerable:f.enumerable,value:e[s]})}return Object.create(Ao(e),a)}else{const a=Ao(e);if(a!==null&&n)return{...e};const o=Object.create(a);return Object.assign(o,e)}}function kv(e,t=!1){return jf(e)||mi(e)||!Zr(e)||(Of(e)>1&&Object.defineProperties(e,{set:{value:ts},add:{value:ts},clear:{value:ts},delete:{value:ts}}),Object.freeze(e),t&&Object.values(e).forEach(n=>kv(n,!0))),e}function ts(){tr(2)}function jf(e){return Object.isFrozen(e)}var AP={};function gi(e){const t=AP[e];return t||tr(0,e),t}var ou;function gO(){return ou}function OP(e,t){return{drafts_:[],parent_:e,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0}}function uS(e,t){t&&(gi("Patches"),e.patches_=[],e.inversePatches_=[],e.patchListener_=t)}function pg(e){mg(e),e.drafts_.forEach(TP),e.drafts_=null}function mg(e){e===ou&&(ou=e.parent_)}function cS(e){return ou=OP(ou,e)}function TP(e){const t=e[An];t.type_===0||t.type_===1?t.revoke_():t.revoked_=!0}function sS(e,t){t.unfinalizedDrafts_=t.drafts_.length;const n=t.drafts_[0];return e!==void 0&&e!==n?(n[An].modified_&&(pg(t),tr(4)),Zr(e)&&(e=Ls(t,e),t.parent_||$s(t,e)),t.patches_&&gi("Patches").generateReplacementPatches_(n[An].base_,e,t.patches_,t.inversePatches_)):e=Ls(t,n,[]),pg(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),e!==hO?e:void 0}function Ls(e,t,n){if(jf(t))return t;const a=t[An];if(!a)return Rs(t,(o,u)=>fS(e,a,t,o,u,n)),t;if(a.scope_!==e)return t;if(!a.modified_)return $s(e,a.base_,!0),a.base_;if(!a.finalized_){a.finalized_=!0,a.scope_.unfinalizedDrafts_--;const o=a.copy_;let u=o,s=!1;a.type_===3&&(u=new Set(o),o.clear(),s=!0),Rs(u,(f,d)=>fS(e,a,o,f,d,n,s)),$s(e,o,!1),n&&e.patches_&&gi("Patches").generatePatches_(a,n,e.patches_,e.inversePatches_)}return a.copy_}function fS(e,t,n,a,o,u,s){if(mi(o)){const f=u&&t&&t.type_!==3&&!dg(t.assigned_,a)?u.concat(a):void 0,d=Ls(e,o,f);if(mO(n,a,d),mi(d))e.canAutoFreeze_=!1;else return}else s&&n.add(o);if(Zr(o)&&!jf(o)){if(!e.immer_.autoFreeze_&&e.unfinalizedDrafts_<1)return;Ls(e,o),(!t||!t.scope_.parent_)&&typeof a!="symbol"&&(yu(n)?n.has(a):Object.prototype.propertyIsEnumerable.call(n,a))&&$s(e,o)}}function $s(e,t,n=!1){!e.parent_&&e.immer_.autoFreeze_&&e.canAutoFreeze_&&kv(t,n)}function jP(e,t){const n=Array.isArray(e),a={type_:n?1:0,scope_:t?t.scope_:gO(),modified_:!1,finalized_:!1,assigned_:{},parent_:t,base_:e,draft_:null,copy_:null,revoke_:null,isManual_:!1};let o=a,u=_v;n&&(o=[a],u=lu);const{revoke:s,proxy:f}=Proxy.revocable(o,u);return a.draft_=f,a.revoke_=s,f}var _v={get(e,t){if(t===An)return e;const n=oi(e);if(!dg(n,t))return CP(e,n,t);const a=n[t];return e.finalized_||!Zr(a)?a:a===wm(e.base_,t)?(Sm(e),e.copy_[t]=vg(a,e)):a},has(e,t){return t in oi(e)},ownKeys(e){return Reflect.ownKeys(oi(e))},set(e,t,n){const a=vO(oi(e),t);if(a?.set)return a.set.call(e.draft_,n),!0;if(!e.modified_){const o=wm(oi(e),t),u=o?.[An];if(u&&u.base_===n)return e.copy_[t]=n,e.assigned_[t]=!1,!0;if(EP(n,o)&&(n!==void 0||dg(e.base_,t)))return!0;Sm(e),gg(e)}return e.copy_[t]===n&&(n!==void 0||t in e.copy_)||Number.isNaN(n)&&Number.isNaN(e.copy_[t])||(e.copy_[t]=n,e.assigned_[t]=!0),!0},deleteProperty(e,t){return wm(e.base_,t)!==void 0||t in e.base_?(e.assigned_[t]=!1,Sm(e),gg(e)):delete e.assigned_[t],e.copy_&&delete e.copy_[t],!0},getOwnPropertyDescriptor(e,t){const n=oi(e),a=Reflect.getOwnPropertyDescriptor(n,t);return a&&{writable:!0,configurable:e.type_!==1||t!=="length",enumerable:a.enumerable,value:n[t]}},defineProperty(){tr(11)},getPrototypeOf(e){return Ao(e.base_)},setPrototypeOf(){tr(12)}},lu={};Rs(_v,(e,t)=>{lu[e]=function(){return arguments[0]=arguments[0][0],t.apply(this,arguments)}});lu.deleteProperty=function(e,t){return lu.set.call(this,e,t,void 0)};lu.set=function(e,t,n){return _v.set.call(this,e[0],t,n,e[0])};function wm(e,t){const n=e[An];return(n?oi(n):e)[t]}function CP(e,t,n){const a=vO(t,n);return a?"value"in a?a.value:a.get?.call(e.draft_):void 0}function vO(e,t){if(!(t in e))return;let n=Ao(e);for(;n;){const a=Object.getOwnPropertyDescriptor(n,t);if(a)return a;n=Ao(n)}}function gg(e){e.modified_||(e.modified_=!0,e.parent_&&gg(e.parent_))}function Sm(e){e.copy_||(e.copy_=hg(e.base_,e.scope_.immer_.useStrictShallowCopy_))}var MP=class{constructor(e){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.produce=(t,n,a)=>{if(typeof t=="function"&&typeof n!="function"){const u=n;n=t;const s=this;return function(d=u,...h){return s.produce(d,p=>n.call(this,p,...h))}}typeof n!="function"&&tr(6),a!==void 0&&typeof a!="function"&&tr(7);let o;if(Zr(t)){const u=cS(this),s=vg(t,void 0);let f=!0;try{o=n(s),f=!1}finally{f?pg(u):mg(u)}return uS(u,a),sS(o,u)}else if(!t||typeof t!="object"){if(o=n(t),o===void 0&&(o=t),o===hO&&(o=void 0),this.autoFreeze_&&kv(o,!0),a){const u=[],s=[];gi("Patches").generateReplacementPatches_(t,o,u,s),a(u,s)}return o}else tr(1,t)},this.produceWithPatches=(t,n)=>{if(typeof t=="function")return(s,...f)=>this.produceWithPatches(s,d=>t(d,...f));let a,o;return[this.produce(t,n,(s,f)=>{a=s,o=f}),a,o]},typeof e?.autoFreeze=="boolean"&&this.setAutoFreeze(e.autoFreeze),typeof e?.useStrictShallowCopy=="boolean"&&this.setUseStrictShallowCopy(e.useStrictShallowCopy)}createDraft(e){Zr(e)||tr(8),mi(e)&&(e=Yr(e));const t=cS(this),n=vg(e,void 0);return n[An].isManual_=!0,mg(t),n}finishDraft(e,t){const n=e&&e[An];(!n||!n.isManual_)&&tr(9);const{scope_:a}=n;return uS(a,t),sS(void 0,a)}setAutoFreeze(e){this.autoFreeze_=e}setUseStrictShallowCopy(e){this.useStrictShallowCopy_=e}applyPatches(e,t){let n;for(n=t.length-1;n>=0;n--){const o=t[n];if(o.path.length===0&&o.op==="replace"){e=o.value;break}}n>-1&&(t=t.slice(n+1));const a=gi("Patches").applyPatches_;return mi(e)?a(e,t):this.produce(e,o=>a(o,t))}};function vg(e,t){const n=yu(e)?gi("MapSet").proxyMap_(e,t):Tf(e)?gi("MapSet").proxySet_(e,t):jP(e,t);return(t?t.scope_:gO()).drafts_.push(n),n}function Yr(e){return mi(e)||tr(10,e),yO(e)}function yO(e){if(!Zr(e)||jf(e))return e;const t=e[An];let n;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,n=hg(e,t.scope_.immer_.useStrictShallowCopy_)}else n=hg(e,!0);return Rs(n,(a,o)=>{mO(n,a,yO(o))}),t&&(t.finalized_=!1),n}var kP=new MP,bO=kP.produce;function xO(e){return({dispatch:n,getState:a})=>o=>u=>typeof u=="function"?u(n,a,e):o(u)}var _P=xO(),DP=xO,zP=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?Ns:Ns.apply(null,arguments)};function qn(e,t){function n(...a){if(t){let o=t(...a);if(!o)throw new Error(En(0));return{type:e,payload:o.payload,..."meta"in o&&{meta:o.meta},..."error"in o&&{error:o.error}}}return{type:e,payload:a[0]}}return n.toString=()=>`${e}`,n.type=e,n.match=a=>dO(a)&&a.type===e,n}var wO=class Jl extends Array{constructor(...t){super(...t),Object.setPrototypeOf(this,Jl.prototype)}static get[Symbol.species](){return Jl}concat(...t){return super.concat.apply(this,t)}prepend(...t){return t.length===1&&Array.isArray(t[0])?new Jl(...t[0].concat(this)):new Jl(...t.concat(this))}};function dS(e){return Zr(e)?bO(e,()=>{}):e}function ns(e,t,n){return e.has(t)?e.get(t):e.set(t,n(t)).get(t)}function PP(e){return typeof e=="boolean"}var NP=()=>function(t){const{thunk:n=!0,immutableCheck:a=!0,serializableCheck:o=!0,actionCreatorCheck:u=!0}=t??{};let s=new wO;return n&&(PP(n)?s.push(_P):s.push(DP(n.extraArgument))),s},SO="RTK_autoBatch",Ft=()=>e=>({payload:e,meta:{[SO]:!0}}),hS=e=>t=>{setTimeout(t,e)},EO=(e={type:"raf"})=>t=>(...n)=>{const a=t(...n);let o=!0,u=!1,s=!1;const f=new Set,d=e.type==="tick"?queueMicrotask:e.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:hS(10):e.type==="callback"?e.queueNotification:hS(e.timeout),h=()=>{s=!1,u&&(u=!1,f.forEach(p=>p()))};return Object.assign({},a,{subscribe(p){const g=()=>o&&p(),y=a.subscribe(g);return f.add(p),()=>{y(),f.delete(p)}},dispatch(p){try{return o=!p?.meta?.[SO],u=!o,u&&(s||(s=!0,d(h))),a.dispatch(p)}finally{o=!0}}})},RP=e=>function(n){const{autoBatch:a=!0}=n??{};let o=new wO(e);return a&&o.push(EO(typeof a=="object"?a:void 0)),o};function LP(e){const t=NP(),{reducer:n=void 0,middleware:a,devTools:o=!0,preloadedState:u=void 0,enhancers:s=void 0}=e||{};let f;if(typeof n=="function")f=n;else if(Mv(n))f=fO(n);else throw new Error(En(1));let d;typeof a=="function"?d=a(t):d=t();let h=Ns;o&&(h=zP({trace:!1,...typeof o=="object"&&o}));const p=wP(...d),g=RP(p);let y=typeof s=="function"?s(g):g();const b=h(...y);return sO(f,u,b)}function AO(e){const t={},n=[];let a;const o={addCase(u,s){const f=typeof u=="string"?u:u.type;if(!f)throw new Error(En(28));if(f in t)throw new Error(En(29));return t[f]=s,o},addAsyncThunk(u,s){return s.pending&&(t[u.pending.type]=s.pending),s.rejected&&(t[u.rejected.type]=s.rejected),s.fulfilled&&(t[u.fulfilled.type]=s.fulfilled),s.settled&&n.push({matcher:u.settled,reducer:s.settled}),o},addMatcher(u,s){return n.push({matcher:u,reducer:s}),o},addDefaultCase(u){return a=u,o}};return e(o),[t,n,a]}function $P(e){return typeof e=="function"}function UP(e,t){let[n,a,o]=AO(t),u;if($P(e))u=()=>dS(e());else{const f=dS(e);u=()=>f}function s(f=u(),d){let h=[n[d.type],...a.filter(({matcher:p})=>p(d)).map(({reducer:p})=>p)];return h.filter(p=>!!p).length===0&&(h=[o]),h.reduce((p,g)=>{if(g)if(mi(p)){const b=g(p,d);return b===void 0?p:b}else{if(Zr(p))return bO(p,y=>g(y,d));{const y=g(p,d);if(y===void 0){if(p===null)return p;throw Error("A case reducer on a non-draftable value must not return undefined")}return y}}return p},f)}return s.getInitialState=u,s}var BP="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",IP=(e=21)=>{let t="",n=e;for(;n--;)t+=BP[Math.random()*64|0];return t},qP=Symbol.for("rtk-slice-createasyncthunk");function HP(e,t){return`${e}/${t}`}function YP({creators:e}={}){const t=e?.asyncThunk?.[qP];return function(a){const{name:o,reducerPath:u=o}=a;if(!o)throw new Error(En(11));const s=(typeof a.reducers=="function"?a.reducers(KP()):a.reducers)||{},f=Object.keys(s),d={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},h={addCase(k,N){const D=typeof k=="string"?k:k.type;if(!D)throw new Error(En(12));if(D in d.sliceCaseReducersByType)throw new Error(En(13));return d.sliceCaseReducersByType[D]=N,h},addMatcher(k,N){return d.sliceMatchers.push({matcher:k,reducer:N}),h},exposeAction(k,N){return d.actionCreators[k]=N,h},exposeCaseReducer(k,N){return d.sliceCaseReducersByName[k]=N,h}};f.forEach(k=>{const N=s[k],D={reducerName:k,type:HP(o,k),createNotation:typeof a.reducers=="function"};VP(N)?QP(D,N,h,t):XP(D,N,h)});function p(){const[k={},N=[],D=void 0]=typeof a.extraReducers=="function"?AO(a.extraReducers):[a.extraReducers],$={...k,...d.sliceCaseReducersByType};return UP(a.initialState,Y=>{for(let Z in $)Y.addCase(Z,$[Z]);for(let Z of d.sliceMatchers)Y.addMatcher(Z.matcher,Z.reducer);for(let Z of N)Y.addMatcher(Z.matcher,Z.reducer);D&&Y.addDefaultCase(D)})}const g=k=>k,y=new Map,b=new WeakMap;let S;function E(k,N){return S||(S=p()),S(k,N)}function w(){return S||(S=p()),S.getInitialState()}function j(k,N=!1){function D(Y){let Z=Y[k];return typeof Z>"u"&&N&&(Z=ns(b,D,w)),Z}function $(Y=g){const Z=ns(y,N,()=>new WeakMap);return ns(Z,Y,()=>{const W={};for(const[le,te]of Object.entries(a.selectors??{}))W[le]=GP(te,Y,()=>ns(b,Y,w),N);return W})}return{reducerPath:k,getSelectors:$,get selectors(){return $(D)},selectSlice:D}}const M={name:o,reducer:E,actions:d.actionCreators,caseReducers:d.sliceCaseReducersByName,getInitialState:w,...j(u),injectInto(k,{reducerPath:N,...D}={}){const $=N??u;return k.inject({reducerPath:$,reducer:E},D),{...M,...j($,!0)}}};return M}}function GP(e,t,n,a){function o(u,...s){let f=t(u);return typeof f>"u"&&a&&(f=n()),e(f,...s)}return o.unwrapped=e,o}var On=YP();function KP(){function e(t,n){return{_reducerDefinitionType:"asyncThunk",payloadCreator:t,...n}}return e.withTypes=()=>e,{reducer(t){return Object.assign({[t.name](...n){return t(...n)}}[t.name],{_reducerDefinitionType:"reducer"})},preparedReducer(t,n){return{_reducerDefinitionType:"reducerWithPrepare",prepare:t,reducer:n}},asyncThunk:e}}function XP({type:e,reducerName:t,createNotation:n},a,o){let u,s;if("reducer"in a){if(n&&!ZP(a))throw new Error(En(17));u=a.reducer,s=a.prepare}else u=a;o.addCase(e,u).exposeCaseReducer(t,u).exposeAction(t,s?qn(e,s):qn(e))}function VP(e){return e._reducerDefinitionType==="asyncThunk"}function ZP(e){return e._reducerDefinitionType==="reducerWithPrepare"}function QP({type:e,reducerName:t},n,a,o){if(!o)throw new Error(En(18));const{payloadCreator:u,fulfilled:s,pending:f,rejected:d,settled:h,options:p}=n,g=o(e,u,p);a.exposeAction(t,g),s&&a.addCase(g.fulfilled,s),f&&a.addCase(g.pending,f),d&&a.addCase(g.rejected,d),h&&a.addMatcher(g.settled,h),a.exposeCaseReducer(t,{fulfilled:s||rs,pending:f||rs,rejected:d||rs,settled:h||rs})}function rs(){}var FP="task",OO="listener",TO="completed",Dv="cancelled",WP=`task-${Dv}`,JP=`task-${TO}`,yg=`${OO}-${Dv}`,e8=`${OO}-${TO}`,Cf=class{constructor(e){ln(this,"name","TaskAbortError");ln(this,"message");this.code=e,this.message=`${FP} ${Dv} (reason: ${e})`}},zv=(e,t)=>{if(typeof e!="function")throw new TypeError(En(32))},Us=()=>{},jO=(e,t=Us)=>(e.catch(t),e),CO=(e,t)=>(e.addEventListener("abort",t,{once:!0}),()=>e.removeEventListener("abort",t)),fi=(e,t)=>{const n=e.signal;n.aborted||("reason"in n||Object.defineProperty(n,"reason",{enumerable:!0,value:t,configurable:!0,writable:!0}),e.abort(t))},di=e=>{if(e.aborted){const{reason:t}=e;throw new Cf(t)}};function MO(e,t){let n=Us;return new Promise((a,o)=>{const u=()=>o(new Cf(e.reason));if(e.aborted){u();return}n=CO(e,u),t.finally(()=>n()).then(a,o)}).finally(()=>{n=Us})}var t8=async(e,t)=>{try{return await Promise.resolve(),{status:"ok",value:await e()}}catch(n){return{status:n instanceof Cf?"cancelled":"rejected",error:n}}finally{t?.()}},Bs=e=>t=>jO(MO(e,t).then(n=>(di(e),n))),kO=e=>{const t=Bs(e);return n=>t(new Promise(a=>setTimeout(a,n)))},{assign:bo}=Object,pS={},Pv="listenerMiddleware",n8=(e,t)=>{const n=a=>CO(e,()=>fi(a,e.reason));return(a,o)=>{zv(a);const u=new AbortController;n(u);const s=t8(async()=>{di(e),di(u.signal);const f=await a({pause:Bs(u.signal),delay:kO(u.signal),signal:u.signal});return di(u.signal),f},()=>fi(u,JP));return o?.autoJoin&&t.push(s.catch(Us)),{result:Bs(e)(s),cancel(){fi(u,WP)}}}},r8=(e,t)=>{const n=async(a,o)=>{di(t);let u=()=>{};const f=[new Promise((d,h)=>{let p=e({predicate:a,effect:(g,y)=>{y.unsubscribe(),d([g,y.getState(),y.getOriginalState()])}});u=()=>{p(),h()}})];o!=null&&f.push(new Promise(d=>setTimeout(d,o,null)));try{const d=await MO(t,Promise.race(f));return di(t),d}finally{u()}};return(a,o)=>jO(n(a,o))},_O=e=>{let{type:t,actionCreator:n,matcher:a,predicate:o,effect:u}=e;if(t)o=qn(t).match;else if(n)t=n.type,o=n.match;else if(a)o=a;else if(!o)throw new Error(En(21));return zv(u),{predicate:o,type:t,effect:u}},DO=bo(e=>{const{type:t,predicate:n,effect:a}=_O(e);return{id:IP(),effect:a,type:t,predicate:n,pending:new Set,unsubscribe:()=>{throw new Error(En(22))}}},{withTypes:()=>DO}),mS=(e,t)=>{const{type:n,effect:a,predicate:o}=_O(t);return Array.from(e.values()).find(u=>(typeof n=="string"?u.type===n:u.predicate===o)&&u.effect===a)},bg=e=>{e.pending.forEach(t=>{fi(t,yg)})},a8=(e,t)=>()=>{for(const n of t.keys())bg(n);e.clear()},gS=(e,t,n)=>{try{e(t,n)}catch(a){setTimeout(()=>{throw a},0)}},zO=bo(qn(`${Pv}/add`),{withTypes:()=>zO}),i8=qn(`${Pv}/removeAll`),PO=bo(qn(`${Pv}/remove`),{withTypes:()=>PO}),o8=(...e)=>{},bu=(e={})=>{const t=new Map,n=new Map,a=b=>{const S=n.get(b)??0;n.set(b,S+1)},o=b=>{const S=n.get(b)??1;S===1?n.delete(b):n.set(b,S-1)},{extra:u,onError:s=o8}=e;zv(s);const f=b=>(b.unsubscribe=()=>t.delete(b.id),t.set(b.id,b),S=>{b.unsubscribe(),S?.cancelActive&&bg(b)}),d=b=>{const S=mS(t,b)??DO(b);return f(S)};bo(d,{withTypes:()=>d});const h=b=>{const S=mS(t,b);return S&&(S.unsubscribe(),b.cancelActive&&bg(S)),!!S};bo(h,{withTypes:()=>h});const p=async(b,S,E,w)=>{const j=new AbortController,M=r8(d,j.signal),k=[];try{b.pending.add(j),a(b),await Promise.resolve(b.effect(S,bo({},E,{getOriginalState:w,condition:(N,D)=>M(N,D).then(Boolean),take:M,delay:kO(j.signal),pause:Bs(j.signal),extra:u,signal:j.signal,fork:n8(j.signal,k),unsubscribe:b.unsubscribe,subscribe:()=>{t.set(b.id,b)},cancelActiveListeners:()=>{b.pending.forEach((N,D,$)=>{N!==j&&(fi(N,yg),$.delete(N))})},cancel:()=>{fi(j,yg),b.pending.delete(j)},throwIfCancelled:()=>{di(j.signal)}})))}catch(N){N instanceof Cf||gS(s,N,{raisedBy:"effect"})}finally{await Promise.all(k),fi(j,e8),o(b),b.pending.delete(j)}},g=a8(t,n);return{middleware:b=>S=>E=>{if(!dO(E))return S(E);if(zO.match(E))return d(E.payload);if(i8.match(E)){g();return}if(PO.match(E))return h(E.payload);let w=b.getState();const j=()=>{if(w===pS)throw new Error(En(23));return w};let M;try{if(M=S(E),t.size>0){const k=b.getState(),N=Array.from(t.values());for(const D of N){let $=!1;try{$=D.predicate(E,k,w)}catch(Y){$=!1,gS(s,Y,{raisedBy:"predicate"})}$&&p(D,E,b,j)}}}finally{w=pS}return M},startListening:d,stopListening:h,clearListeners:g}};function En(e){return`Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var l8={layoutType:"horizontal",width:0,height:0,margin:{top:5,right:5,bottom:5,left:5},scale:1},NO=On({name:"chartLayout",initialState:l8,reducers:{setLayout(e,t){e.layoutType=t.payload},setChartSize(e,t){e.width=t.payload.width,e.height=t.payload.height},setMargin(e,t){var n,a,o,u;e.margin.top=(n=t.payload.top)!==null&&n!==void 0?n:0,e.margin.right=(a=t.payload.right)!==null&&a!==void 0?a:0,e.margin.bottom=(o=t.payload.bottom)!==null&&o!==void 0?o:0,e.margin.left=(u=t.payload.left)!==null&&u!==void 0?u:0},setScale(e,t){e.scale=t.payload}}}),{setMargin:u8,setLayout:c8,setChartSize:s8,setScale:f8}=NO.actions,d8=NO.reducer;function vS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function yS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?vS(Object(n),!0).forEach(function(a){h8(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):vS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function h8(e,t,n){return(t=p8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function p8(e){var t=m8(e,"string");return typeof t=="symbol"?t:t+""}function m8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Is=Math.PI/180,g8=e=>e*180/Math.PI,Bt=(e,t,n,a)=>({x:e+Math.cos(-Is*a)*n,y:t+Math.sin(-Is*a)*n}),v8=function(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{top:0,right:0,bottom:0,left:0};return Math.min(Math.abs(t-(a.left||0)-(a.right||0)),Math.abs(n-(a.top||0)-(a.bottom||0)))/2},y8=(e,t)=>{var{x:n,y:a}=e,{x:o,y:u}=t;return Math.sqrt((n-o)**2+(a-u)**2)},b8=(e,t)=>{var{x:n,y:a}=e,{cx:o,cy:u}=t,s=y8({x:n,y:a},{x:o,y:u});if(s<=0)return{radius:s,angle:0};var f=(n-o)/s,d=Math.acos(f);return a>u&&(d=2*Math.PI-d),{radius:s,angle:g8(d),angleInRadian:d}},x8=e=>{var{startAngle:t,endAngle:n}=e,a=Math.floor(t/360),o=Math.floor(n/360),u=Math.min(a,o);return{startAngle:t-u*360,endAngle:n-u*360}},w8=(e,t)=>{var{startAngle:n,endAngle:a}=t,o=Math.floor(n/360),u=Math.floor(a/360),s=Math.min(o,u);return e+s*360},S8=(e,t)=>{var{x:n,y:a}=e,{radius:o,angle:u}=b8({x:n,y:a},t),{innerRadius:s,outerRadius:f}=t;if(o<s||o>f||o===0)return null;var{startAngle:d,endAngle:h}=x8(t),p=u,g;if(d<=h){for(;p>h;)p-=360;for(;p<d;)p+=360;g=p>=d&&p<=h}else{for(;p>d;)p-=360;for(;p<h;)p+=360;g=p>=h&&p<=d}return g?yS(yS({},t),{},{radius:o,angle:w8(p,t)}):null};function RO(e,t,n){return Array.isArray(e)&&e&&t+n!==0?e.slice(t,n+1):e}function bS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function $n(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?bS(Object(n),!0).forEach(function(a){E8(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):bS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function E8(e,t,n){return(t=A8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function A8(e){var t=O8(e,"string");return typeof t=="symbol"?t:t+""}function O8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Jt(e,t,n){return Dt(e)||Dt(t)?n:vr(t)?Ef(e,t,n):typeof t=="function"?t(e):n}var T8=(e,t,n,a,o)=>{var u,s=-1,f=(u=t?.length)!==null&&u!==void 0?u:0;if(f<=1||e==null)return 0;if(a==="angleAxis"&&o!=null&&Math.abs(Math.abs(o[1]-o[0])-360)<=1e-6)for(var d=0;d<f;d++){var h=d>0?n[d-1].coordinate:n[f-1].coordinate,p=n[d].coordinate,g=d>=f-1?n[0].coordinate:n[d+1].coordinate,y=void 0;if(Un(p-h)!==Un(g-p)){var b=[];if(Un(g-p)===Un(o[1]-o[0])){y=g;var S=p+o[1]-o[0];b[0]=Math.min(S,(S+h)/2),b[1]=Math.max(S,(S+h)/2)}else{y=h;var E=g+o[1]-o[0];b[0]=Math.min(p,(E+p)/2),b[1]=Math.max(p,(E+p)/2)}var w=[Math.min(p,(y+p)/2),Math.max(p,(y+p)/2)];if(e>w[0]&&e<=w[1]||e>=b[0]&&e<=b[1]){({index:s}=n[d]);break}}else{var j=Math.min(h,g),M=Math.max(h,g);if(e>(j+p)/2&&e<=(M+p)/2){({index:s}=n[d]);break}}}else if(t){for(var k=0;k<f;k++)if(k===0&&e<=(t[k].coordinate+t[k+1].coordinate)/2||k>0&&k<f-1&&e>(t[k].coordinate+t[k-1].coordinate)/2&&e<=(t[k].coordinate+t[k+1].coordinate)/2||k===f-1&&e>(t[k].coordinate+t[k-1].coordinate)/2){({index:s}=t[k]);break}}return s},j8=(e,t,n)=>{if(t&&n){var{width:a,height:o}=n,{align:u,verticalAlign:s,layout:f}=t;if((f==="vertical"||f==="horizontal"&&s==="middle")&&u!=="center"&&we(e[u]))return $n($n({},e),{},{[u]:e[u]+(a||0)});if((f==="horizontal"||f==="vertical"&&u==="center")&&s!=="middle"&&we(e[s]))return $n($n({},e),{},{[s]:e[s]+(o||0)})}return e},$a=(e,t)=>e==="horizontal"&&t==="xAxis"||e==="vertical"&&t==="yAxis"||e==="centric"&&t==="angleAxis"||e==="radial"&&t==="radiusAxis",LO=(e,t,n,a)=>{if(a)return e.map(f=>f.coordinate);var o,u,s=e.map(f=>(f.coordinate===t&&(o=!0),f.coordinate===n&&(u=!0),f.coordinate));return o||s.push(t),u||s.push(n),s},$O=(e,t,n)=>{if(!e)return null;var{duplicateDomain:a,type:o,range:u,scale:s,realScaleType:f,isCategorical:d,categoricalDomain:h,tickCount:p,ticks:g,niceTicks:y,axisType:b}=e;if(!s)return null;var S=f==="scaleBand"&&s.bandwidth?s.bandwidth()/2:2,E=o==="category"&&s.bandwidth?s.bandwidth()/S:0;if(E=b==="angleAxis"&&u&&u.length>=2?Un(u[0]-u[1])*2*E:E,g||y){var w=(g||y||[]).map((j,M)=>{var k=a?a.indexOf(j):j;return{coordinate:s(k)+E,value:j,offset:E,index:M}});return w.filter(j=>!ar(j.coordinate))}return d&&h?h.map((j,M)=>({coordinate:s(j)+E,value:j,index:M,offset:E})):s.ticks&&p!=null?s.ticks(p).map((j,M)=>({coordinate:s(j)+E,value:j,offset:E,index:M})):s.domain().map((j,M)=>({coordinate:s(j)+E,value:a?a[j]:j,index:M,offset:E}))},xS=1e-4,C8=e=>{var t=e.domain();if(!(!t||t.length<=2)){var n=t.length,a=e.range(),o=Math.min(a[0],a[1])-xS,u=Math.max(a[0],a[1])+xS,s=e(t[0]),f=e(t[n-1]);(s<o||s>u||f<o||f>u)&&e.domain([t[0],t[n-1]])}},M8=e=>{var t=e.length;if(!(t<=0))for(var n=0,a=e[0].length;n<a;++n)for(var o=0,u=0,s=0;s<t;++s){var f=ar(e[s][n][1])?e[s][n][0]:e[s][n][1];f>=0?(e[s][n][0]=o,e[s][n][1]=o+f,o=e[s][n][1]):(e[s][n][0]=u,e[s][n][1]=u+f,u=e[s][n][1])}},k8=e=>{var t=e.length;if(!(t<=0))for(var n=0,a=e[0].length;n<a;++n)for(var o=0,u=0;u<t;++u){var s=ar(e[u][n][1])?e[u][n][0]:e[u][n][1];s>=0?(e[u][n][0]=o,e[u][n][1]=o+s,o=e[u][n][1]):(e[u][n][0]=0,e[u][n][1]=0)}},_8={sign:M8,expand:pz,none:Eo,silhouette:mz,wiggle:gz,positive:k8},D8=(e,t,n)=>{var a=_8[n],o=hz().keys(t).value((u,s)=>+Jt(u,s,0)).order(fg).offset(a);return o(e)};function wS(e){var{axis:t,ticks:n,bandSize:a,entry:o,index:u,dataKey:s}=e;if(t.type==="category"){if(!t.allowDuplicatedCategory&&t.dataKey&&!Dt(o[t.dataKey])){var f=FA(n,"value",o[t.dataKey]);if(f)return f.coordinate+a/2}return n[u]?n[u].coordinate+a/2:null}var d=Jt(o,Dt(s)?t.dataKey:s);return Dt(d)?null:t.scale(d)}var z8=e=>{var t=e.flat(2).filter(we);return[Math.min(...t),Math.max(...t)]},P8=e=>[e[0]===1/0?0:e[0],e[1]===-1/0?0:e[1]],N8=(e,t,n)=>{if(e!=null)return P8(Object.keys(e).reduce((a,o)=>{var u=e[o],{stackedData:s}=u,f=s.reduce((d,h)=>{var p=RO(h,t,n),g=z8(p);return[Math.min(d[0],g[0]),Math.max(d[1],g[1])]},[1/0,-1/0]);return[Math.min(f[0],a[0]),Math.max(f[1],a[1])]},[1/0,-1/0]))},SS=/^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,ES=/^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,xg=(e,t,n)=>{if(e&&e.scale&&e.scale.bandwidth){var a=e.scale.bandwidth();if(!n||a>0)return a}if(e&&t&&t.length>=2){for(var o=Af(t,p=>p.coordinate),u=1/0,s=1,f=o.length;s<f;s++){var d=o[s],h=o[s-1];u=Math.min((d.coordinate||0)-(h.coordinate||0),u)}return u===1/0?0:u}return n?void 0:0};function AS(e){var{tooltipEntrySettings:t,dataKey:n,payload:a,value:o,name:u}=e;return $n($n({},t),{},{dataKey:n,payload:a,value:o,name:u})}function UO(e,t){if(e)return String(e);if(typeof t=="string")return t}function R8(e,t,n,a,o){if(n==="horizontal"||n==="vertical"){var u=e>=o.left&&e<=o.left+o.width&&t>=o.top&&t<=o.top+o.height;return u?{x:e,y:t}:null}return a?S8({x:e,y:t},a):null}var L8=(e,t,n,a)=>{var o=t.find(h=>h&&h.index===n);if(o){if(e==="horizontal")return{x:o.coordinate,y:a.y};if(e==="vertical")return{x:a.x,y:o.coordinate};if(e==="centric"){var u=o.coordinate,{radius:s}=a;return $n($n($n({},a),Bt(a.cx,a.cy,s,u)),{},{angle:u,radius:s})}var f=o.coordinate,{angle:d}=a;return $n($n($n({},a),Bt(a.cx,a.cy,f,d)),{},{angle:d,radius:f})}return{x:0,y:0}},$8=(e,t)=>t==="horizontal"?e.x:t==="vertical"?e.y:t==="centric"?e.angle:e.radius,Jr=e=>e.layout.width,ea=e=>e.layout.height,U8=e=>e.layout.scale,BO=e=>e.layout.margin,Mf=G(e=>e.cartesianAxis.xAxis,e=>Object.values(e)),kf=G(e=>e.cartesianAxis.yAxis,e=>Object.values(e)),B8="data-recharts-item-index",I8="data-recharts-item-data-key",xu=60;function OS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function as(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?OS(Object(n),!0).forEach(function(a){q8(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):OS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function q8(e,t,n){return(t=H8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function H8(e){var t=Y8(e,"string");return typeof t=="symbol"?t:t+""}function Y8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var G8=e=>e.brush.height;function K8(e){var t=kf(e);return t.reduce((n,a)=>{if(a.orientation==="left"&&!a.mirror&&!a.hide){var o=typeof a.width=="number"?a.width:xu;return n+o}return n},0)}function X8(e){var t=kf(e);return t.reduce((n,a)=>{if(a.orientation==="right"&&!a.mirror&&!a.hide){var o=typeof a.width=="number"?a.width:xu;return n+o}return n},0)}function V8(e){var t=Mf(e);return t.reduce((n,a)=>a.orientation==="top"&&!a.mirror&&!a.hide?n+a.height:n,0)}function Z8(e){var t=Mf(e);return t.reduce((n,a)=>a.orientation==="bottom"&&!a.mirror&&!a.hide?n+a.height:n,0)}var It=G([Jr,ea,BO,G8,K8,X8,V8,Z8,cO,mP],(e,t,n,a,o,u,s,f,d,h)=>{var p={left:(n.left||0)+o,right:(n.right||0)+u},g={top:(n.top||0)+s,bottom:(n.bottom||0)+f},y=as(as({},g),p),b=y.bottom;y.bottom+=a,y=j8(y,d,h);var S=e-y.left-y.right,E=t-y.top-y.bottom;return as(as({brushBottom:b},y),{},{width:Math.max(S,0),height:Math.max(E,0)})}),Q8=G(It,e=>({x:e.left,y:e.top,width:e.width,height:e.height})),IO=G(Jr,ea,(e,t)=>({x:0,y:0,width:e,height:t})),F8=x.createContext(null),Tn=()=>x.useContext(F8)!=null,_f=e=>e.brush,Df=G([_f,It,BO],(e,t,n)=>({height:e.height,x:we(e.x)?e.x:t.left,y:we(e.y)?e.y:t.top+t.height+t.brushBottom-(n?.bottom||0),width:we(e.width)?e.width:t.width})),Em={},Am={},Om={},TS;function W8(){return TS||(TS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a,{signal:o,edges:u}={}){let s,f=null;const d=u!=null&&u.includes("leading"),h=u==null||u.includes("trailing"),p=()=>{f!==null&&(n.apply(s,f),s=void 0,f=null)},g=()=>{h&&p(),E()};let y=null;const b=()=>{y!=null&&clearTimeout(y),y=setTimeout(()=>{y=null,g()},a)},S=()=>{y!==null&&(clearTimeout(y),y=null)},E=()=>{S(),s=void 0,f=null},w=()=>{p()},j=function(...M){if(o?.aborted)return;s=this,f=M;const k=y==null;b(),d&&k&&p()};return j.schedule=b,j.cancel=E,j.flush=w,o?.addEventListener("abort",E,{once:!0}),j}e.debounce=t})(Om)),Om}var jS;function J8(){return jS||(jS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=W8();function n(a,o=0,u={}){typeof u!="object"&&(u={});const{leading:s=!1,trailing:f=!0,maxWait:d}=u,h=Array(2);s&&(h[0]="leading"),f&&(h[1]="trailing");let p,g=null;const y=t.debounce(function(...E){p=a.apply(this,E),g=null},o,{edges:h}),b=function(...E){return d!=null&&(g===null&&(g=Date.now()),Date.now()-g>=d)?(p=a.apply(this,E),g=Date.now(),y.cancel(),y.schedule(),p):(y.apply(this,E),p)},S=()=>(y.flush(),p);return b.cancel=y.cancel,b.flush=S,b}e.debounce=n})(Am)),Am}var CS;function eN(){return CS||(CS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=J8();function n(a,o=0,u={}){const{leading:s=!0,trailing:f=!0}=u;return t.debounce(a,o,{leading:s,maxWait:o,trailing:f})}e.throttle=n})(Em)),Em}var Tm,MS;function tN(){return MS||(MS=1,Tm=eN().throttle),Tm}var nN=tN();const rN=Si(nN);var qs=function(t,n){for(var a=arguments.length,o=new Array(a>2?a-2:0),u=2;u<a;u++)o[u-2]=arguments[u]},qO=(e,t,n)=>{var{width:a="100%",height:o="100%",aspect:u,maxHeight:s}=n,f=Vr(a)?e:Number(a),d=Vr(o)?t:Number(o);return u&&u>0&&(f?d=f/u:d&&(f=d*u),s&&d>s&&(d=s)),{calculatedWidth:f,calculatedHeight:d}},aN={width:0,height:0,overflow:"visible"},iN={width:0,overflowX:"visible"},oN={height:0,overflowY:"visible"},lN={},uN=e=>{var{width:t,height:n}=e,a=Vr(t),o=Vr(n);return a&&o?aN:a?iN:o?oN:lN};function cN(e){var{width:t,height:n,aspect:a}=e,o=t,u=n;return o===void 0&&u===void 0?(o="100%",u="100%"):o===void 0?o=a&&a>0?void 0:"100%":u===void 0&&(u=a&&a>0?void 0:"100%"),{width:o,height:u}}function sn(e){return Number.isFinite(e)}function Oo(e){return typeof e=="number"&&e>0&&Number.isFinite(e)}function wg(){return wg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},wg.apply(null,arguments)}function kS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function _S(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?kS(Object(n),!0).forEach(function(a){sN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):kS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function sN(e,t,n){return(t=fN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function fN(e){var t=dN(e,"string");return typeof t=="symbol"?t:t+""}function dN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var HO=x.createContext({width:-1,height:-1});function YO(e){var{children:t,width:n,height:a}=e,o=x.useMemo(()=>({width:n,height:a}),[n,a]);return n<=0||a<=0?null:x.createElement(HO.Provider,{value:o},t)}var Nv=()=>x.useContext(HO),hN=x.forwardRef((e,t)=>{var{aspect:n,initialDimension:a={width:-1,height:-1},width:o,height:u,minWidth:s=0,minHeight:f,maxHeight:d,children:h,debounce:p=0,id:g,className:y,onResize:b,style:S={}}=e,E=x.useRef(null),w=x.useRef();w.current=b,x.useImperativeHandle(t,()=>E.current);var[j,M]=x.useState({containerWidth:a.width,containerHeight:a.height}),k=x.useCallback((Z,W)=>{M(le=>{var te=Math.round(Z),ae=Math.round(W);return le.containerWidth===te&&le.containerHeight===ae?le:{containerWidth:te,containerHeight:ae}})},[]);x.useEffect(()=>{var Z=ae=>{var ce,{width:me,height:ve}=ae[0].contentRect;k(me,ve),(ce=w.current)===null||ce===void 0||ce.call(w,me,ve)};p>0&&(Z=rN(Z,p,{trailing:!0,leading:!1}));var W=new ResizeObserver(Z),{width:le,height:te}=E.current.getBoundingClientRect();return k(le,te),W.observe(E.current),()=>{W.disconnect()}},[k,p]);var{containerWidth:N,containerHeight:D}=j;qs(!n||n>0,"The aspect(%s) must be greater than zero.",n);var{calculatedWidth:$,calculatedHeight:Y}=qO(N,D,{width:o,height:u,aspect:n,maxHeight:d});return qs($>0||Y>0,`The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`,$,Y,o,u,s,f,n),x.createElement("div",{id:g?"".concat(g):void 0,className:nt("recharts-responsive-container",y),style:_S(_S({},S),{},{width:o,height:u,minWidth:s,minHeight:f,maxHeight:d}),ref:E},x.createElement("div",{style:uN({width:o,height:u})},x.createElement(YO,{width:$,height:Y},h)))}),pN=x.forwardRef((e,t)=>{var n=Nv();if(Oo(n.width)&&Oo(n.height))return e.children;var{width:a,height:o}=cN({width:e.width,height:e.height,aspect:e.aspect}),{calculatedWidth:u,calculatedHeight:s}=qO(void 0,void 0,{width:a,height:o,aspect:e.aspect,maxHeight:e.maxHeight});return we(u)&&we(s)?x.createElement(YO,{width:u,height:s},e.children):x.createElement(hN,wg({},e,{width:a,height:o,ref:t}))}),zf=()=>{var e,t=Tn(),n=ge(Q8),a=ge(Df),o=(e=ge(_f))===null||e===void 0?void 0:e.padding;return!t||!a||!o?n:{width:a.width-o.left-o.right,height:a.height-o.top-o.bottom,x:o.left,y:o.top}},mN={top:0,bottom:0,left:0,right:0,width:0,height:0,brushBottom:0},GO=()=>{var e;return(e=ge(It))!==null&&e!==void 0?e:mN},KO=()=>ge(Jr),XO=()=>ge(ea),rt=e=>e.layout.layoutType,Rv=()=>ge(rt),Pf=e=>{var t=Xt(),n=Tn(),{width:a,height:o}=e,u=Nv(),s=a,f=o;return u&&(s=u.width>0?u.width:a,f=u.height>0?u.height:o),x.useEffect(()=>{!n&&Oo(s)&&Oo(f)&&t(s8({width:s,height:f}))},[t,n,s,f]),null},gN={settings:{layout:"horizontal",align:"center",verticalAlign:"middle",itemSorter:"value"},size:{width:0,height:0},payload:[]},VO=On({name:"legend",initialState:gN,reducers:{setLegendSize(e,t){e.size.width=t.payload.width,e.size.height=t.payload.height},setLegendSettings(e,t){e.settings.align=t.payload.align,e.settings.layout=t.payload.layout,e.settings.verticalAlign=t.payload.verticalAlign,e.settings.itemSorter=t.payload.itemSorter},addLegendPayload:{reducer(e,t){e.payload.push(t.payload)},prepare:Ft()},removeLegendPayload:{reducer(e,t){var n=Yr(e).payload.indexOf(t.payload);n>-1&&e.payload.splice(n,1)},prepare:Ft()}}}),{setLegendSize:VG,setLegendSettings:ZG,addLegendPayload:vN,removeLegendPayload:yN}=VO.actions,bN=VO.reducer;function Sg(){return Sg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Sg.apply(null,arguments)}function DS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function jm(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?DS(Object(n),!0).forEach(function(a){xN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):DS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function xN(e,t,n){return(t=wN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function wN(e){var t=SN(e,"string");return typeof t=="symbol"?t:t+""}function SN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function EN(e){return Array.isArray(e)&&vr(e[0])&&vr(e[1])?e.join(" ~ "):e}var AN=e=>{var{separator:t=" : ",contentStyle:n={},itemStyle:a={},labelStyle:o={},payload:u,formatter:s,itemSorter:f,wrapperClassName:d,labelClassName:h,label:p,labelFormatter:g,accessibilityLayer:y=!1}=e,b=()=>{if(u&&u.length){var D={padding:0,margin:0},$=(f?Af(u,f):u).map((Y,Z)=>{if(Y.type==="none")return null;var W=Y.formatter||s||EN,{value:le,name:te}=Y,ae=le,ce=te;if(W){var me=W(le,te,Y,Z,u);if(Array.isArray(me))[ae,ce]=me;else if(me!=null)ae=me;else return null}var ve=jm({display:"block",paddingTop:4,paddingBottom:4,color:Y.color||"#000"},a);return x.createElement("li",{className:"recharts-tooltip-item",key:"tooltip-item-".concat(Z),style:ve},vr(ce)?x.createElement("span",{className:"recharts-tooltip-item-name"},ce):null,vr(ce)?x.createElement("span",{className:"recharts-tooltip-item-separator"},t):null,x.createElement("span",{className:"recharts-tooltip-item-value"},ae),x.createElement("span",{className:"recharts-tooltip-item-unit"},Y.unit||""))});return x.createElement("ul",{className:"recharts-tooltip-item-list",style:D},$)}return null},S=jm({margin:0,padding:10,backgroundColor:"#fff",border:"1px solid #ccc",whiteSpace:"nowrap"},n),E=jm({margin:0},o),w=!Dt(p),j=w?p:"",M=nt("recharts-default-tooltip",d),k=nt("recharts-tooltip-label",h);w&&g&&u!==void 0&&u!==null&&(j=g(p,u));var N=y?{role:"status","aria-live":"assertive"}:{};return x.createElement("div",Sg({className:M,style:S},N),x.createElement("p",{className:k,style:E},x.isValidElement(j)?j:"".concat(j)),b())},Gl="recharts-tooltip-wrapper",ON={visibility:"hidden"};function TN(e){var{coordinate:t,translateX:n,translateY:a}=e;return nt(Gl,{["".concat(Gl,"-right")]:we(n)&&t&&we(t.x)&&n>=t.x,["".concat(Gl,"-left")]:we(n)&&t&&we(t.x)&&n<t.x,["".concat(Gl,"-bottom")]:we(a)&&t&&we(t.y)&&a>=t.y,["".concat(Gl,"-top")]:we(a)&&t&&we(t.y)&&a<t.y})}function zS(e){var{allowEscapeViewBox:t,coordinate:n,key:a,offsetTopLeft:o,position:u,reverseDirection:s,tooltipDimension:f,viewBox:d,viewBoxDimension:h}=e;if(u&&we(u[a]))return u[a];var p=n[a]-f-(o>0?o:0),g=n[a]+o;if(t[a])return s[a]?p:g;var y=d[a];if(y==null)return 0;if(s[a]){var b=p,S=y;return b<S?Math.max(g,y):Math.max(p,y)}if(h==null)return 0;var E=g+f,w=y+h;return E>w?Math.max(p,y):Math.max(g,y)}function jN(e){var{translateX:t,translateY:n,useTranslate3d:a}=e;return{transform:a?"translate3d(".concat(t,"px, ").concat(n,"px, 0)"):"translate(".concat(t,"px, ").concat(n,"px)")}}function CN(e){var{allowEscapeViewBox:t,coordinate:n,offsetTopLeft:a,position:o,reverseDirection:u,tooltipBox:s,useTranslate3d:f,viewBox:d}=e,h,p,g;return s.height>0&&s.width>0&&n?(p=zS({allowEscapeViewBox:t,coordinate:n,key:"x",offsetTopLeft:a,position:o,reverseDirection:u,tooltipDimension:s.width,viewBox:d,viewBoxDimension:d.width}),g=zS({allowEscapeViewBox:t,coordinate:n,key:"y",offsetTopLeft:a,position:o,reverseDirection:u,tooltipDimension:s.height,viewBox:d,viewBoxDimension:d.height}),h=jN({translateX:p,translateY:g,useTranslate3d:f})):h=ON,{cssProperties:h,cssClasses:TN({translateX:p,translateY:g,coordinate:n})}}function PS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function is(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?PS(Object(n),!0).forEach(function(a){Eg(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):PS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function Eg(e,t,n){return(t=MN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function MN(e){var t=kN(e,"string");return typeof t=="symbol"?t:t+""}function kN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class _N extends x.PureComponent{constructor(){super(...arguments),Eg(this,"state",{dismissed:!1,dismissedAtCoordinate:{x:0,y:0}}),Eg(this,"handleKeyDown",t=>{if(t.key==="Escape"){var n,a,o,u;this.setState({dismissed:!0,dismissedAtCoordinate:{x:(n=(a=this.props.coordinate)===null||a===void 0?void 0:a.x)!==null&&n!==void 0?n:0,y:(o=(u=this.props.coordinate)===null||u===void 0?void 0:u.y)!==null&&o!==void 0?o:0}})}})}componentDidMount(){document.addEventListener("keydown",this.handleKeyDown)}componentWillUnmount(){document.removeEventListener("keydown",this.handleKeyDown)}componentDidUpdate(){var t,n;this.state.dismissed&&(((t=this.props.coordinate)===null||t===void 0?void 0:t.x)!==this.state.dismissedAtCoordinate.x||((n=this.props.coordinate)===null||n===void 0?void 0:n.y)!==this.state.dismissedAtCoordinate.y)&&(this.state.dismissed=!1)}render(){var{active:t,allowEscapeViewBox:n,animationDuration:a,animationEasing:o,children:u,coordinate:s,hasPayload:f,isAnimationActive:d,offset:h,position:p,reverseDirection:g,useTranslate3d:y,viewBox:b,wrapperStyle:S,lastBoundingBox:E,innerRef:w,hasPortalFromProps:j}=this.props,{cssClasses:M,cssProperties:k}=CN({allowEscapeViewBox:n,coordinate:s,offsetTopLeft:h,position:p,reverseDirection:g,tooltipBox:{height:E.height,width:E.width},useTranslate3d:y,viewBox:b}),N=j?{}:is(is({transition:d&&t?"transform ".concat(a,"ms ").concat(o):void 0},k),{},{pointerEvents:"none",visibility:!this.state.dismissed&&t&&f?"visible":"hidden",position:"absolute",top:0,left:0}),D=is(is({},N),{},{visibility:!this.state.dismissed&&t&&f?"visible":"hidden"},S);return x.createElement("div",{xmlns:"http://www.w3.org/1999/xhtml",tabIndex:-1,className:M,style:D,ref:w},u)}}var DN=()=>!(typeof window<"u"&&window.document&&window.document.createElement&&window.setTimeout),Po={devToolsEnabled:!1,isSsr:DN()},ZO=()=>ge(e=>e.rootProps.accessibilityLayer);function Ag(){return Ag=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Ag.apply(null,arguments)}function NS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function RS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?NS(Object(n),!0).forEach(function(a){zN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):NS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function zN(e,t,n){return(t=PN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function PN(e){var t=NN(e,"string");return typeof t=="symbol"?t:t+""}function NN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var LS={curveBasisClosed:nz,curveBasisOpen:rz,curveBasis:tz,curveBumpX:JD,curveBumpY:ez,curveLinearClosed:az,curveLinear:wf,curveMonotoneX:iz,curveMonotoneY:oz,curveNatural:lz,curveStep:uz,curveStepAfter:sz,curveStepBefore:cz},os=e=>sn(e.x)&&sn(e.y),Kl=e=>e.x,Xl=e=>e.y,RN=(e,t)=>{if(typeof e=="function")return e;var n="curve".concat(Av(e));return(n==="curveMonotone"||n==="curveBump")&&t?LS["".concat(n).concat(t==="vertical"?"Y":"X")]:LS[n]||wf},LN=e=>{var{type:t="linear",points:n=[],baseLine:a,layout:o,connectNulls:u=!1}=e,s=RN(t,o),f=u?n.filter(os):n,d;if(Array.isArray(a)){var h=u?a.filter(g=>os(g)):a,p=f.map((g,y)=>RS(RS({},g),{},{base:h[y]}));return o==="vertical"?d=Wc().y(Xl).x1(Kl).x0(g=>g.base.x):d=Wc().x(Kl).y1(Xl).y0(g=>g.base.y),d.defined(os).curve(s),d(p)}return o==="vertical"&&we(a)?d=Wc().y(Xl).x1(Kl).x0(a):we(a)?d=Wc().x(Kl).y1(Xl).y0(a):d=BA().x(Kl).y(Xl),d.defined(os).curve(s),d(f)},QO=e=>{var{className:t,points:n,path:a,pathRef:o}=e;if((!n||!n.length)&&!a)return null;var u=n&&n.length?LN(e):a;return x.createElement("path",Ag({},gr(e),Ov(e),{className:nt("recharts-curve",t),d:u===null?void 0:u,ref:o}))},$N=["x","y","top","left","width","height","className"];function Og(){return Og=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Og.apply(null,arguments)}function $S(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function UN(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?$S(Object(n),!0).forEach(function(a){BN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):$S(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function BN(e,t,n){return(t=IN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function IN(e){var t=qN(e,"string");return typeof t=="symbol"?t:t+""}function qN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function HN(e,t){if(e==null)return{};var n,a,o=YN(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function YN(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var GN=(e,t,n,a,o,u)=>"M".concat(e,",").concat(o,"v").concat(a,"M").concat(u,",").concat(t,"h").concat(n),KN=e=>{var{x:t=0,y:n=0,top:a=0,left:o=0,width:u=0,height:s=0,className:f}=e,d=HN(e,$N),h=UN({x:t,y:n,top:a,left:o,width:u,height:s},d);return!we(t)||!we(n)||!we(u)||!we(s)||!we(a)||!we(o)?null:x.createElement("path",Og({},In(h),{className:nt("recharts-cross",f),d:GN(t,n,u,s,a,o)}))};function XN(e,t,n,a){var o=a/2;return{stroke:"none",fill:"#ccc",x:e==="horizontal"?t.x-o:n.left+.5,y:e==="horizontal"?n.top+.5:t.y-o,width:e==="horizontal"?a:n.width-1,height:e==="horizontal"?n.height-1:a}}function US(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function VN(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?US(Object(n),!0).forEach(function(a){ZN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):US(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function ZN(e,t,n){return(t=QN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function QN(e){var t=FN(e,"string");return typeof t=="symbol"?t:t+""}function FN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Yn(e,t){var n=VN({},e),a=t,o=Object.keys(t),u=o.reduce((s,f)=>(s[f]===void 0&&a[f]!==void 0&&(s[f]=a[f]),s),n);return u}function WN(){}function JN(e){return e!=null}function BS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function IS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?BS(Object(n),!0).forEach(function(a){eR(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):BS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function eR(e,t,n){return(t=tR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function tR(e){var t=nR(e,"string");return typeof t=="symbol"?t:t+""}function nR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var rR=e=>e.replace(/([A-Z])/g,t=>"-".concat(t.toLowerCase())),aR=(e,t,n)=>e.map(a=>"".concat(rR(a)," ").concat(t,"ms ").concat(n)).join(","),iR=(e,t)=>[Object.keys(e),Object.keys(t)].reduce((n,a)=>n.filter(o=>a.includes(o))),uu=(e,t)=>Object.keys(t).reduce((n,a)=>IS(IS({},n),{},{[a]:e(a,t[a])}),{});function qS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Ut(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?qS(Object(n),!0).forEach(function(a){oR(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):qS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function oR(e,t,n){return(t=lR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function lR(e){var t=uR(e,"string");return typeof t=="symbol"?t:t+""}function uR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Hs=(e,t,n)=>e+(t-e)*n,Tg=e=>{var{from:t,to:n}=e;return t!==n},FO=(e,t,n)=>{var a=uu((o,u)=>{if(Tg(u)){var[s,f]=e(u.from,u.to,u.velocity);return Ut(Ut({},u),{},{from:s,velocity:f})}return u},t);return n<1?uu((o,u)=>Tg(u)?Ut(Ut({},u),{},{velocity:Hs(u.velocity,a[o].velocity,n),from:Hs(u.from,a[o].from,n)}):u,t):FO(e,a,n-1)};function cR(e,t,n,a,o,u){var s,f=a.reduce((y,b)=>Ut(Ut({},y),{},{[b]:{from:e[b],velocity:0,to:t[b]}}),{}),d=()=>uu((y,b)=>b.from,f),h=()=>!Object.values(f).filter(Tg).length,p=null,g=y=>{s||(s=y);var b=y-s,S=b/n.dt;f=FO(n,f,S),o(Ut(Ut(Ut({},e),t),d())),s=y,h()||(p=u.setTimeout(g))};return()=>(p=u.setTimeout(g),()=>{p()})}function sR(e,t,n,a,o,u,s){var f=null,d=o.reduce((g,y)=>Ut(Ut({},g),{},{[y]:[e[y],t[y]]}),{}),h,p=g=>{h||(h=g);var y=(g-h)/a,b=uu((E,w)=>Hs(...w,n(y)),d);if(u(Ut(Ut(Ut({},e),t),b)),y<1)f=s.setTimeout(p);else{var S=uu((E,w)=>Hs(...w,n(1)),d);u(Ut(Ut(Ut({},e),t),S))}};return()=>(f=s.setTimeout(p),()=>{f()})}const fR=(e,t,n,a,o,u)=>{var s=iR(e,t);return n.isStepper===!0?cR(e,t,n,s,o,u):sR(e,t,n,a,s,o,u)};var Ys=1e-4,WO=(e,t)=>[0,3*e,3*t-6*e,3*e-3*t+1],JO=(e,t)=>e.map((n,a)=>n*t**a).reduce((n,a)=>n+a),HS=(e,t)=>n=>{var a=WO(e,t);return JO(a,n)},dR=(e,t)=>n=>{var a=WO(e,t),o=[...a.map((u,s)=>u*s).slice(1),0];return JO(o,n)},YS=function(){for(var t,n,a,o,u=arguments.length,s=new Array(u),f=0;f<u;f++)s[f]=arguments[f];if(s.length===1)switch(s[0]){case"linear":[t,a,n,o]=[0,0,1,1];break;case"ease":[t,a,n,o]=[.25,.1,.25,1];break;case"ease-in":[t,a,n,o]=[.42,0,1,1];break;case"ease-out":[t,a,n,o]=[.42,0,.58,1];break;case"ease-in-out":[t,a,n,o]=[0,0,.58,1];break;default:{var d=s[0].split("(");d[0]==="cubic-bezier"&&d[1].split(")")[0].split(",").length===4&&([t,a,n,o]=d[1].split(")")[0].split(",").map(S=>parseFloat(S)))}}else s.length===4&&([t,a,n,o]=s);var h=HS(t,n),p=HS(a,o),g=dR(t,n),y=S=>S>1?1:S<0?0:S,b=S=>{for(var E=S>1?1:S,w=E,j=0;j<8;++j){var M=h(w)-E,k=g(w);if(Math.abs(M-E)<Ys||k<Ys)return p(w);w=y(w-M/k)}return p(w)};return b.isStepper=!1,b},hR=function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},{stiff:n=100,damping:a=8,dt:o=17}=t,u=(s,f,d)=>{var h=-(s-f)*n,p=d*a,g=d+(h-p)*o/1e3,y=d*o/1e3+s;return Math.abs(y-f)<Ys&&Math.abs(g)<Ys?[f,0]:[y,g]};return u.isStepper=!0,u.dt=o,u},pR=e=>{if(typeof e=="string")switch(e){case"ease":case"ease-in-out":case"ease-out":case"ease-in":case"linear":return YS(e);case"spring":return hR();default:if(e.split("(")[0]==="cubic-bezier")return YS(e)}return typeof e=="function"?e:null};function mR(e){var t,n=()=>null,a=!1,o=null,u=s=>{if(!a){if(Array.isArray(s)){if(!s.length)return;var f=s,[d,...h]=f;if(typeof d=="number"){o=e.setTimeout(u.bind(null,h),d);return}u(d),o=e.setTimeout(u.bind(null,h));return}typeof s=="string"&&(t=s,n(t)),typeof s=="object"&&(t=s,n(t)),typeof s=="function"&&s()}};return{stop:()=>{a=!0},start:s=>{a=!1,o&&(o(),o=null),u(s)},subscribe:s=>(n=s,()=>{n=()=>null}),getTimeoutController:()=>e}}class gR{setTimeout(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,a=performance.now(),o=null,u=s=>{s-a>=n?t(s):typeof requestAnimationFrame=="function"&&(o=requestAnimationFrame(u))};return o=requestAnimationFrame(u),()=>{cancelAnimationFrame(o)}}}function vR(){return mR(new gR)}var yR=x.createContext(vR);function bR(e,t){var n=x.useContext(yR);return x.useMemo(()=>t??n(e),[e,t,n])}var xR={begin:0,duration:1e3,easing:"ease",isActive:!0,canBegin:!0,onAnimationEnd:()=>{},onAnimationStart:()=>{}},GS={t:0},Cm={t:1};function eT(e){var t=Yn(e,xR),{isActive:n,canBegin:a,duration:o,easing:u,begin:s,onAnimationEnd:f,onAnimationStart:d,children:h}=t,p=bR(t.animationId,t.animationManager),[g,y]=x.useState(n?GS:Cm),b=x.useRef(null);return x.useEffect(()=>{n||y(Cm)},[n]),x.useEffect(()=>{if(!n||!a)return WN;var S=fR(GS,Cm,pR(u),o,y,p.getTimeoutController()),E=()=>{b.current=S()};return p.start([d,s,E,o,f]),()=>{p.stop(),b.current&&b.current(),f()}},[n,a,o,u,s,d,f,p]),h(g.t)}function tT(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"animation-",n=x.useRef(iu(t)),a=x.useRef(e);return a.current!==e&&(n.current=iu(t),a.current=e),n.current}var wR=["radius"],SR=["radius"];function KS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function XS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?KS(Object(n),!0).forEach(function(a){ER(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):KS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function ER(e,t,n){return(t=AR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function AR(e){var t=OR(e,"string");return typeof t=="symbol"?t:t+""}function OR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Gs(){return Gs=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Gs.apply(null,arguments)}function VS(e,t){if(e==null)return{};var n,a,o=TR(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function TR(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var ZS=(e,t,n,a,o)=>{var u=Math.min(Math.abs(n)/2,Math.abs(a)/2),s=a>=0?1:-1,f=n>=0?1:-1,d=a>=0&&n>=0||a<0&&n<0?1:0,h;if(u>0&&o instanceof Array){for(var p=[0,0,0,0],g=0,y=4;g<y;g++)p[g]=o[g]>u?u:o[g];h="M".concat(e,",").concat(t+s*p[0]),p[0]>0&&(h+="A ".concat(p[0],",").concat(p[0],",0,0,").concat(d,",").concat(e+f*p[0],",").concat(t)),h+="L ".concat(e+n-f*p[1],",").concat(t),p[1]>0&&(h+="A ".concat(p[1],",").concat(p[1],",0,0,").concat(d,`,
        `).concat(e+n,",").concat(t+s*p[1])),h+="L ".concat(e+n,",").concat(t+a-s*p[2]),p[2]>0&&(h+="A ".concat(p[2],",").concat(p[2],",0,0,").concat(d,`,
        `).concat(e+n-f*p[2],",").concat(t+a)),h+="L ".concat(e+f*p[3],",").concat(t+a),p[3]>0&&(h+="A ".concat(p[3],",").concat(p[3],",0,0,").concat(d,`,
        `).concat(e,",").concat(t+a-s*p[3])),h+="Z"}else if(u>0&&o===+o&&o>0){var b=Math.min(u,o);h="M ".concat(e,",").concat(t+s*b,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+f*b,",").concat(t,`
            L `).concat(e+n-f*b,",").concat(t,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+n,",").concat(t+s*b,`
            L `).concat(e+n,",").concat(t+a-s*b,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+n-f*b,",").concat(t+a,`
            L `).concat(e+f*b,",").concat(t+a,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e,",").concat(t+a-s*b," Z")}else h="M ".concat(e,",").concat(t," h ").concat(n," v ").concat(a," h ").concat(-n," Z");return h},jR={x:0,y:0,width:0,height:0,radius:0,isAnimationActive:!1,isUpdateAnimationActive:!1,animationBegin:0,animationDuration:1500,animationEasing:"ease"},CR=e=>{var t=Yn(e,jR),n=x.useRef(null),[a,o]=x.useState(-1);x.useEffect(()=>{if(n.current&&n.current.getTotalLength)try{var K=n.current.getTotalLength();K&&o(K)}catch{}},[]);var{x:u,y:s,width:f,height:d,radius:h,className:p}=t,{animationEasing:g,animationDuration:y,animationBegin:b,isAnimationActive:S,isUpdateAnimationActive:E}=t,w=x.useRef(f),j=x.useRef(d),M=x.useRef(u),k=x.useRef(s),N=x.useMemo(()=>({x:u,y:s,width:f,height:d,radius:h}),[u,s,f,d,h]),D=tT(N,"rectangle-");if(u!==+u||s!==+s||f!==+f||d!==+d||f===0||d===0)return null;var $=nt("recharts-rectangle",p);if(!E){var Y=In(t),{radius:Z}=Y,W=VS(Y,wR);return x.createElement("path",Gs({},W,{radius:typeof h=="number"?h:void 0,className:$,d:ZS(u,s,f,d,h)}))}var le=w.current,te=j.current,ae=M.current,ce=k.current,me="0px ".concat(a===-1?1:a,"px"),ve="".concat(a,"px 0px"),L=aR(["strokeDasharray"],y,typeof g=="string"?g:void 0);return x.createElement(eT,{animationId:D,key:D,canBegin:a>0,duration:y,easing:g,isActive:E,begin:b},K=>{var oe=Lr(le,f,K),ue=Lr(te,d,K),Ae=Lr(ae,u,K),Ne=Lr(ce,s,K);n.current&&(w.current=oe,j.current=ue,M.current=Ae,k.current=Ne);var Ce;S?K>0?Ce={transition:L,strokeDasharray:ve}:Ce={strokeDasharray:me}:Ce={strokeDasharray:ve};var Te=In(t),{radius:Ge}=Te,Ie=VS(Te,SR);return x.createElement("path",Gs({},Ie,{radius:typeof h=="number"?h:void 0,className:$,d:ZS(Ae,Ne,oe,ue,h),ref:n,style:XS(XS({},Ce),t.style)}))})};function nT(e){var{cx:t,cy:n,radius:a,startAngle:o,endAngle:u}=e,s=Bt(t,n,a,o),f=Bt(t,n,a,u);return{points:[s,f],cx:t,cy:n,radius:a,startAngle:o,endAngle:u}}function jg(){return jg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},jg.apply(null,arguments)}var MR=(e,t)=>{var n=Un(t-e),a=Math.min(Math.abs(t-e),359.999);return n*a},ls=e=>{var{cx:t,cy:n,radius:a,angle:o,sign:u,isExternal:s,cornerRadius:f,cornerIsExternal:d}=e,h=f*(s?1:-1)+a,p=Math.asin(f/h)/Is,g=d?o:o+u*p,y=Bt(t,n,h,g),b=Bt(t,n,a,g),S=d?o-u*p:o,E=Bt(t,n,h*Math.cos(p*Is),S);return{center:y,circleTangency:b,lineTangency:E,theta:p}},rT=e=>{var{cx:t,cy:n,innerRadius:a,outerRadius:o,startAngle:u,endAngle:s}=e,f=MR(u,s),d=u+f,h=Bt(t,n,o,u),p=Bt(t,n,o,d),g="M ".concat(h.x,",").concat(h.y,`
    A `).concat(o,",").concat(o,`,0,
    `).concat(+(Math.abs(f)>180),",").concat(+(u>d),`,
    `).concat(p.x,",").concat(p.y,`
  `);if(a>0){var y=Bt(t,n,a,u),b=Bt(t,n,a,d);g+="L ".concat(b.x,",").concat(b.y,`
            A `).concat(a,",").concat(a,`,0,
            `).concat(+(Math.abs(f)>180),",").concat(+(u<=d),`,
            `).concat(y.x,",").concat(y.y," Z")}else g+="L ".concat(t,",").concat(n," Z");return g},kR=e=>{var{cx:t,cy:n,innerRadius:a,outerRadius:o,cornerRadius:u,forceCornerRadius:s,cornerIsExternal:f,startAngle:d,endAngle:h}=e,p=Un(h-d),{circleTangency:g,lineTangency:y,theta:b}=ls({cx:t,cy:n,radius:o,angle:d,sign:p,cornerRadius:u,cornerIsExternal:f}),{circleTangency:S,lineTangency:E,theta:w}=ls({cx:t,cy:n,radius:o,angle:h,sign:-p,cornerRadius:u,cornerIsExternal:f}),j=f?Math.abs(d-h):Math.abs(d-h)-b-w;if(j<0)return s?"M ".concat(y.x,",").concat(y.y,`
        a`).concat(u,",").concat(u,",0,0,1,").concat(u*2,`,0
        a`).concat(u,",").concat(u,",0,0,1,").concat(-u*2,`,0
      `):rT({cx:t,cy:n,innerRadius:a,outerRadius:o,startAngle:d,endAngle:h});var M="M ".concat(y.x,",").concat(y.y,`
    A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(g.x,",").concat(g.y,`
    A`).concat(o,",").concat(o,",0,").concat(+(j>180),",").concat(+(p<0),",").concat(S.x,",").concat(S.y,`
    A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(E.x,",").concat(E.y,`
  `);if(a>0){var{circleTangency:k,lineTangency:N,theta:D}=ls({cx:t,cy:n,radius:a,angle:d,sign:p,isExternal:!0,cornerRadius:u,cornerIsExternal:f}),{circleTangency:$,lineTangency:Y,theta:Z}=ls({cx:t,cy:n,radius:a,angle:h,sign:-p,isExternal:!0,cornerRadius:u,cornerIsExternal:f}),W=f?Math.abs(d-h):Math.abs(d-h)-D-Z;if(W<0&&u===0)return"".concat(M,"L").concat(t,",").concat(n,"Z");M+="L".concat(Y.x,",").concat(Y.y,`
      A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat($.x,",").concat($.y,`
      A`).concat(a,",").concat(a,",0,").concat(+(W>180),",").concat(+(p>0),",").concat(k.x,",").concat(k.y,`
      A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(N.x,",").concat(N.y,"Z")}else M+="L".concat(t,",").concat(n,"Z");return M},_R={cx:0,cy:0,innerRadius:0,outerRadius:0,startAngle:0,endAngle:0,cornerRadius:0,forceCornerRadius:!1,cornerIsExternal:!1},DR=e=>{var t=Yn(e,_R),{cx:n,cy:a,innerRadius:o,outerRadius:u,cornerRadius:s,forceCornerRadius:f,cornerIsExternal:d,startAngle:h,endAngle:p,className:g}=t;if(u<o||h===p)return null;var y=nt("recharts-sector",g),b=u-o,S=Ra(s,b,0,!0),E;return S>0&&Math.abs(h-p)<360?E=kR({cx:n,cy:a,innerRadius:o,outerRadius:u,cornerRadius:Math.min(S,b/2),forceCornerRadius:f,cornerIsExternal:d,startAngle:h,endAngle:p}):E=rT({cx:n,cy:a,innerRadius:o,outerRadius:u,startAngle:h,endAngle:p}),x.createElement("path",jg({},In(t),{className:y,d:E}))};function zR(e,t,n){var a,o,u,s;if(e==="horizontal")a=t.x,u=a,o=n.top,s=n.top+n.height;else if(e==="vertical")o=t.y,s=o,a=n.left,u=n.left+n.width;else if(t.cx!=null&&t.cy!=null)if(e==="centric"){var{cx:f,cy:d,innerRadius:h,outerRadius:p,angle:g}=t,y=Bt(f,d,h,g),b=Bt(f,d,p,g);a=y.x,o=y.y,u=b.x,s=b.y}else return nT(t);return[{x:a,y:o},{x:u,y:s}]}var Mm={},km={},_m={},QS;function PR(){return QS||(QS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=lO();function n(a){return t.isSymbol(a)?NaN:Number(a)}e.toNumber=n})(_m)),_m}var FS;function NR(){return FS||(FS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=PR();function n(a){return a?(a=t.toNumber(a),a===1/0||a===-1/0?(a<0?-1:1)*Number.MAX_VALUE:a===a?a:0):a===0?a:0}e.toFinite=n})(km)),km}var WS;function RR(){return WS||(WS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=uO(),n=NR();function a(o,u,s){s&&typeof s!="number"&&t.isIterateeCall(o,u,s)&&(u=s=void 0),o=n.toFinite(o),u===void 0?(u=o,o=0):u=n.toFinite(u),s=s===void 0?o<u?1:-1:n.toFinite(s);const f=Math.max(Math.ceil((u-o)/(s||1)),0),d=new Array(f);for(let h=0;h<f;h++)d[h]=o,o+=s;return d}e.range=a})(Mm)),Mm}var Dm,JS;function LR(){return JS||(JS=1,Dm=RR().range),Dm}var $R=LR();const aT=Si($R);function Pa(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function UR(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Lv(e){let t,n,a;e.length!==2?(t=Pa,n=(f,d)=>Pa(e(f),d),a=(f,d)=>e(f)-d):(t=e===Pa||e===UR?e:BR,n=e,a=e);function o(f,d,h=0,p=f.length){if(h<p){if(t(d,d)!==0)return p;do{const g=h+p>>>1;n(f[g],d)<0?h=g+1:p=g}while(h<p)}return h}function u(f,d,h=0,p=f.length){if(h<p){if(t(d,d)!==0)return p;do{const g=h+p>>>1;n(f[g],d)<=0?h=g+1:p=g}while(h<p)}return h}function s(f,d,h=0,p=f.length){const g=o(f,d,h,p-1);return g>h&&a(f[g-1],d)>-a(f[g],d)?g-1:g}return{left:o,center:s,right:u}}function BR(){return 0}function iT(e){return e===null?NaN:+e}function*IR(e,t){for(let n of e)n!=null&&(n=+n)>=n&&(yield n)}const qR=Lv(Pa),wu=qR.right;Lv(iT).center;class e2 extends Map{constructor(t,n=GR){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),t!=null)for(const[a,o]of t)this.set(a,o)}get(t){return super.get(t2(this,t))}has(t){return super.has(t2(this,t))}set(t,n){return super.set(HR(this,t),n)}delete(t){return super.delete(YR(this,t))}}function t2({_intern:e,_key:t},n){const a=t(n);return e.has(a)?e.get(a):n}function HR({_intern:e,_key:t},n){const a=t(n);return e.has(a)?e.get(a):(e.set(a,n),n)}function YR({_intern:e,_key:t},n){const a=t(n);return e.has(a)&&(n=e.get(a),e.delete(a)),n}function GR(e){return e!==null&&typeof e=="object"?e.valueOf():e}function KR(e=Pa){if(e===Pa)return oT;if(typeof e!="function")throw new TypeError("compare is not a function");return(t,n)=>{const a=e(t,n);return a||a===0?a:(e(n,n)===0)-(e(t,t)===0)}}function oT(e,t){return(e==null||!(e>=e))-(t==null||!(t>=t))||(e<t?-1:e>t?1:0)}const XR=Math.sqrt(50),VR=Math.sqrt(10),ZR=Math.sqrt(2);function Ks(e,t,n){const a=(t-e)/Math.max(0,n),o=Math.floor(Math.log10(a)),u=a/Math.pow(10,o),s=u>=XR?10:u>=VR?5:u>=ZR?2:1;let f,d,h;return o<0?(h=Math.pow(10,-o)/s,f=Math.round(e*h),d=Math.round(t*h),f/h<e&&++f,d/h>t&&--d,h=-h):(h=Math.pow(10,o)*s,f=Math.round(e/h),d=Math.round(t/h),f*h<e&&++f,d*h>t&&--d),d<f&&.5<=n&&n<2?Ks(e,t,n*2):[f,d,h]}function Cg(e,t,n){if(t=+t,e=+e,n=+n,!(n>0))return[];if(e===t)return[e];const a=t<e,[o,u,s]=a?Ks(t,e,n):Ks(e,t,n);if(!(u>=o))return[];const f=u-o+1,d=new Array(f);if(a)if(s<0)for(let h=0;h<f;++h)d[h]=(u-h)/-s;else for(let h=0;h<f;++h)d[h]=(u-h)*s;else if(s<0)for(let h=0;h<f;++h)d[h]=(o+h)/-s;else for(let h=0;h<f;++h)d[h]=(o+h)*s;return d}function Mg(e,t,n){return t=+t,e=+e,n=+n,Ks(e,t,n)[2]}function kg(e,t,n){t=+t,e=+e,n=+n;const a=t<e,o=a?Mg(t,e,n):Mg(e,t,n);return(a?-1:1)*(o<0?1/-o:o)}function n2(e,t){let n;for(const a of e)a!=null&&(n<a||n===void 0&&a>=a)&&(n=a);return n}function r2(e,t){let n;for(const a of e)a!=null&&(n>a||n===void 0&&a>=a)&&(n=a);return n}function lT(e,t,n=0,a=1/0,o){if(t=Math.floor(t),n=Math.floor(Math.max(0,n)),a=Math.floor(Math.min(e.length-1,a)),!(n<=t&&t<=a))return e;for(o=o===void 0?oT:KR(o);a>n;){if(a-n>600){const d=a-n+1,h=t-n+1,p=Math.log(d),g=.5*Math.exp(2*p/3),y=.5*Math.sqrt(p*g*(d-g)/d)*(h-d/2<0?-1:1),b=Math.max(n,Math.floor(t-h*g/d+y)),S=Math.min(a,Math.floor(t+(d-h)*g/d+y));lT(e,t,b,S,o)}const u=e[t];let s=n,f=a;for(Vl(e,n,t),o(e[a],u)>0&&Vl(e,n,a);s<f;){for(Vl(e,s,f),++s,--f;o(e[s],u)<0;)++s;for(;o(e[f],u)>0;)--f}o(e[n],u)===0?Vl(e,n,f):(++f,Vl(e,f,a)),f<=t&&(n=f+1),t<=f&&(a=f-1)}return e}function Vl(e,t,n){const a=e[t];e[t]=e[n],e[n]=a}function QR(e,t,n){if(e=Float64Array.from(IR(e)),!(!(a=e.length)||isNaN(t=+t))){if(t<=0||a<2)return r2(e);if(t>=1)return n2(e);var a,o=(a-1)*t,u=Math.floor(o),s=n2(lT(e,u).subarray(0,u+1)),f=r2(e.subarray(u+1));return s+(f-s)*(o-u)}}function FR(e,t,n=iT){if(!(!(a=e.length)||isNaN(t=+t))){if(t<=0||a<2)return+n(e[0],0,e);if(t>=1)return+n(e[a-1],a-1,e);var a,o=(a-1)*t,u=Math.floor(o),s=+n(e[u],u,e),f=+n(e[u+1],u+1,e);return s+(f-s)*(o-u)}}function WR(e,t,n){e=+e,t=+t,n=(o=arguments.length)<2?(t=e,e=0,1):o<3?1:+n;for(var a=-1,o=Math.max(0,Math.ceil((t-e)/n))|0,u=new Array(o);++a<o;)u[a]=e+a*n;return u}function Gn(e,t){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(t).domain(e);break}return this}function ta(e,t){switch(arguments.length){case 0:break;case 1:{typeof e=="function"?this.interpolator(e):this.range(e);break}default:{this.domain(e),typeof t=="function"?this.interpolator(t):this.range(t);break}}return this}const _g=Symbol("implicit");function $v(){var e=new e2,t=[],n=[],a=_g;function o(u){let s=e.get(u);if(s===void 0){if(a!==_g)return a;e.set(u,s=t.push(u)-1)}return n[s%n.length]}return o.domain=function(u){if(!arguments.length)return t.slice();t=[],e=new e2;for(const s of u)e.has(s)||e.set(s,t.push(s)-1);return o},o.range=function(u){return arguments.length?(n=Array.from(u),o):n.slice()},o.unknown=function(u){return arguments.length?(a=u,o):a},o.copy=function(){return $v(t,n).unknown(a)},Gn.apply(o,arguments),o}function Uv(){var e=$v().unknown(void 0),t=e.domain,n=e.range,a=0,o=1,u,s,f=!1,d=0,h=0,p=.5;delete e.unknown;function g(){var y=t().length,b=o<a,S=b?o:a,E=b?a:o;u=(E-S)/Math.max(1,y-d+h*2),f&&(u=Math.floor(u)),S+=(E-S-u*(y-d))*p,s=u*(1-d),f&&(S=Math.round(S),s=Math.round(s));var w=WR(y).map(function(j){return S+u*j});return n(b?w.reverse():w)}return e.domain=function(y){return arguments.length?(t(y),g()):t()},e.range=function(y){return arguments.length?([a,o]=y,a=+a,o=+o,g()):[a,o]},e.rangeRound=function(y){return[a,o]=y,a=+a,o=+o,f=!0,g()},e.bandwidth=function(){return s},e.step=function(){return u},e.round=function(y){return arguments.length?(f=!!y,g()):f},e.padding=function(y){return arguments.length?(d=Math.min(1,h=+y),g()):d},e.paddingInner=function(y){return arguments.length?(d=Math.min(1,y),g()):d},e.paddingOuter=function(y){return arguments.length?(h=+y,g()):h},e.align=function(y){return arguments.length?(p=Math.max(0,Math.min(1,y)),g()):p},e.copy=function(){return Uv(t(),[a,o]).round(f).paddingInner(d).paddingOuter(h).align(p)},Gn.apply(g(),arguments)}function uT(e){var t=e.copy;return e.padding=e.paddingOuter,delete e.paddingInner,delete e.paddingOuter,e.copy=function(){return uT(t())},e}function JR(){return uT(Uv.apply(null,arguments).paddingInner(1))}function Bv(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function cT(e,t){var n=Object.create(e.prototype);for(var a in t)n[a]=t[a];return n}function Su(){}var cu=.7,Xs=1/cu,xo="\\s*([+-]?\\d+)\\s*",su="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",mr="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",e5=/^#([0-9a-f]{3,8})$/,t5=new RegExp(`^rgb\\(${xo},${xo},${xo}\\)$`),n5=new RegExp(`^rgb\\(${mr},${mr},${mr}\\)$`),r5=new RegExp(`^rgba\\(${xo},${xo},${xo},${su}\\)$`),a5=new RegExp(`^rgba\\(${mr},${mr},${mr},${su}\\)$`),i5=new RegExp(`^hsl\\(${su},${mr},${mr}\\)$`),o5=new RegExp(`^hsla\\(${su},${mr},${mr},${su}\\)$`),a2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Bv(Su,fu,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:i2,formatHex:i2,formatHex8:l5,formatHsl:u5,formatRgb:o2,toString:o2});function i2(){return this.rgb().formatHex()}function l5(){return this.rgb().formatHex8()}function u5(){return sT(this).formatHsl()}function o2(){return this.rgb().formatRgb()}function fu(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=e5.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?l2(t):n===3?new cn(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?us(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?us(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=t5.exec(e))?new cn(t[1],t[2],t[3],1):(t=n5.exec(e))?new cn(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=r5.exec(e))?us(t[1],t[2],t[3],t[4]):(t=a5.exec(e))?us(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=i5.exec(e))?s2(t[1],t[2]/100,t[3]/100,1):(t=o5.exec(e))?s2(t[1],t[2]/100,t[3]/100,t[4]):a2.hasOwnProperty(e)?l2(a2[e]):e==="transparent"?new cn(NaN,NaN,NaN,0):null}function l2(e){return new cn(e>>16&255,e>>8&255,e&255,1)}function us(e,t,n,a){return a<=0&&(e=t=n=NaN),new cn(e,t,n,a)}function c5(e){return e instanceof Su||(e=fu(e)),e?(e=e.rgb(),new cn(e.r,e.g,e.b,e.opacity)):new cn}function Dg(e,t,n,a){return arguments.length===1?c5(e):new cn(e,t,n,a??1)}function cn(e,t,n,a){this.r=+e,this.g=+t,this.b=+n,this.opacity=+a}Bv(cn,Dg,cT(Su,{brighter(e){return e=e==null?Xs:Math.pow(Xs,e),new cn(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?cu:Math.pow(cu,e),new cn(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new cn(hi(this.r),hi(this.g),hi(this.b),Vs(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:u2,formatHex:u2,formatHex8:s5,formatRgb:c2,toString:c2}));function u2(){return`#${ui(this.r)}${ui(this.g)}${ui(this.b)}`}function s5(){return`#${ui(this.r)}${ui(this.g)}${ui(this.b)}${ui((isNaN(this.opacity)?1:this.opacity)*255)}`}function c2(){const e=Vs(this.opacity);return`${e===1?"rgb(":"rgba("}${hi(this.r)}, ${hi(this.g)}, ${hi(this.b)}${e===1?")":`, ${e})`}`}function Vs(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function hi(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function ui(e){return e=hi(e),(e<16?"0":"")+e.toString(16)}function s2(e,t,n,a){return a<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new nr(e,t,n,a)}function sT(e){if(e instanceof nr)return new nr(e.h,e.s,e.l,e.opacity);if(e instanceof Su||(e=fu(e)),!e)return new nr;if(e instanceof nr)return e;e=e.rgb();var t=e.r/255,n=e.g/255,a=e.b/255,o=Math.min(t,n,a),u=Math.max(t,n,a),s=NaN,f=u-o,d=(u+o)/2;return f?(t===u?s=(n-a)/f+(n<a)*6:n===u?s=(a-t)/f+2:s=(t-n)/f+4,f/=d<.5?u+o:2-u-o,s*=60):f=d>0&&d<1?0:s,new nr(s,f,d,e.opacity)}function f5(e,t,n,a){return arguments.length===1?sT(e):new nr(e,t,n,a??1)}function nr(e,t,n,a){this.h=+e,this.s=+t,this.l=+n,this.opacity=+a}Bv(nr,f5,cT(Su,{brighter(e){return e=e==null?Xs:Math.pow(Xs,e),new nr(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?cu:Math.pow(cu,e),new nr(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,a=n+(n<.5?n:1-n)*t,o=2*n-a;return new cn(zm(e>=240?e-240:e+120,o,a),zm(e,o,a),zm(e<120?e+240:e-120,o,a),this.opacity)},clamp(){return new nr(f2(this.h),cs(this.s),cs(this.l),Vs(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const e=Vs(this.opacity);return`${e===1?"hsl(":"hsla("}${f2(this.h)}, ${cs(this.s)*100}%, ${cs(this.l)*100}%${e===1?")":`, ${e})`}`}}));function f2(e){return e=(e||0)%360,e<0?e+360:e}function cs(e){return Math.max(0,Math.min(1,e||0))}function zm(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}const Iv=e=>()=>e;function d5(e,t){return function(n){return e+n*t}}function h5(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(a){return Math.pow(e+a*t,n)}}function p5(e){return(e=+e)==1?fT:function(t,n){return n-t?h5(t,n,e):Iv(isNaN(t)?n:t)}}function fT(e,t){var n=t-e;return n?d5(e,n):Iv(isNaN(e)?t:e)}const d2=(function e(t){var n=p5(t);function a(o,u){var s=n((o=Dg(o)).r,(u=Dg(u)).r),f=n(o.g,u.g),d=n(o.b,u.b),h=fT(o.opacity,u.opacity);return function(p){return o.r=s(p),o.g=f(p),o.b=d(p),o.opacity=h(p),o+""}}return a.gamma=e,a})(1);function m5(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,a=t.slice(),o;return function(u){for(o=0;o<n;++o)a[o]=e[o]*(1-u)+t[o]*u;return a}}function g5(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function v5(e,t){var n=t?t.length:0,a=e?Math.min(n,e.length):0,o=new Array(a),u=new Array(n),s;for(s=0;s<a;++s)o[s]=No(e[s],t[s]);for(;s<n;++s)u[s]=t[s];return function(f){for(s=0;s<a;++s)u[s]=o[s](f);return u}}function y5(e,t){var n=new Date;return e=+e,t=+t,function(a){return n.setTime(e*(1-a)+t*a),n}}function Zs(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function b5(e,t){var n={},a={},o;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(o in t)o in e?n[o]=No(e[o],t[o]):a[o]=t[o];return function(u){for(o in n)a[o]=n[o](u);return a}}var zg=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Pm=new RegExp(zg.source,"g");function x5(e){return function(){return e}}function w5(e){return function(t){return e(t)+""}}function S5(e,t){var n=zg.lastIndex=Pm.lastIndex=0,a,o,u,s=-1,f=[],d=[];for(e=e+"",t=t+"";(a=zg.exec(e))&&(o=Pm.exec(t));)(u=o.index)>n&&(u=t.slice(n,u),f[s]?f[s]+=u:f[++s]=u),(a=a[0])===(o=o[0])?f[s]?f[s]+=o:f[++s]=o:(f[++s]=null,d.push({i:s,x:Zs(a,o)})),n=Pm.lastIndex;return n<t.length&&(u=t.slice(n),f[s]?f[s]+=u:f[++s]=u),f.length<2?d[0]?w5(d[0].x):x5(t):(t=d.length,function(h){for(var p=0,g;p<t;++p)f[(g=d[p]).i]=g.x(h);return f.join("")})}function No(e,t){var n=typeof t,a;return t==null||n==="boolean"?Iv(t):(n==="number"?Zs:n==="string"?(a=fu(t))?(t=a,d2):S5:t instanceof fu?d2:t instanceof Date?y5:g5(t)?m5:Array.isArray(t)?v5:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?b5:Zs)(e,t)}function qv(e,t){return e=+e,t=+t,function(n){return Math.round(e*(1-n)+t*n)}}function E5(e,t){t===void 0&&(t=e,e=No);for(var n=0,a=t.length-1,o=t[0],u=new Array(a<0?0:a);n<a;)u[n]=e(o,o=t[++n]);return function(s){var f=Math.max(0,Math.min(a-1,Math.floor(s*=a)));return u[f](s-f)}}function A5(e){return function(){return e}}function Qs(e){return+e}var h2=[0,1];function Wt(e){return e}function Pg(e,t){return(t-=e=+e)?function(n){return(n-e)/t}:A5(isNaN(t)?NaN:.5)}function O5(e,t){var n;return e>t&&(n=e,e=t,t=n),function(a){return Math.max(e,Math.min(t,a))}}function T5(e,t,n){var a=e[0],o=e[1],u=t[0],s=t[1];return o<a?(a=Pg(o,a),u=n(s,u)):(a=Pg(a,o),u=n(u,s)),function(f){return u(a(f))}}function j5(e,t,n){var a=Math.min(e.length,t.length)-1,o=new Array(a),u=new Array(a),s=-1;for(e[a]<e[0]&&(e=e.slice().reverse(),t=t.slice().reverse());++s<a;)o[s]=Pg(e[s],e[s+1]),u[s]=n(t[s],t[s+1]);return function(f){var d=wu(e,f,1,a)-1;return u[d](o[d](f))}}function Eu(e,t){return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())}function Nf(){var e=h2,t=h2,n=No,a,o,u,s=Wt,f,d,h;function p(){var y=Math.min(e.length,t.length);return s!==Wt&&(s=O5(e[0],e[y-1])),f=y>2?j5:T5,d=h=null,g}function g(y){return y==null||isNaN(y=+y)?u:(d||(d=f(e.map(a),t,n)))(a(s(y)))}return g.invert=function(y){return s(o((h||(h=f(t,e.map(a),Zs)))(y)))},g.domain=function(y){return arguments.length?(e=Array.from(y,Qs),p()):e.slice()},g.range=function(y){return arguments.length?(t=Array.from(y),p()):t.slice()},g.rangeRound=function(y){return t=Array.from(y),n=qv,p()},g.clamp=function(y){return arguments.length?(s=y?!0:Wt,p()):s!==Wt},g.interpolate=function(y){return arguments.length?(n=y,p()):n},g.unknown=function(y){return arguments.length?(u=y,g):u},function(y,b){return a=y,o=b,p()}}function Hv(){return Nf()(Wt,Wt)}function C5(e){return Math.abs(e=Math.round(e))>=1e21?e.toLocaleString("en").replace(/,/g,""):e.toString(10)}function Fs(e,t){if((n=(e=t?e.toExponential(t-1):e.toExponential()).indexOf("e"))<0)return null;var n,a=e.slice(0,n);return[a.length>1?a[0]+a.slice(2):a,+e.slice(n+1)]}function To(e){return e=Fs(Math.abs(e)),e?e[1]:NaN}function M5(e,t){return function(n,a){for(var o=n.length,u=[],s=0,f=e[0],d=0;o>0&&f>0&&(d+f+1>a&&(f=Math.max(1,a-d)),u.push(n.substring(o-=f,o+f)),!((d+=f+1)>a));)f=e[s=(s+1)%e.length];return u.reverse().join(t)}}function k5(e){return function(t){return t.replace(/[0-9]/g,function(n){return e[+n]})}}var _5=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function du(e){if(!(t=_5.exec(e)))throw new Error("invalid format: "+e);var t;return new Yv({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}du.prototype=Yv.prototype;function Yv(e){this.fill=e.fill===void 0?" ":e.fill+"",this.align=e.align===void 0?">":e.align+"",this.sign=e.sign===void 0?"-":e.sign+"",this.symbol=e.symbol===void 0?"":e.symbol+"",this.zero=!!e.zero,this.width=e.width===void 0?void 0:+e.width,this.comma=!!e.comma,this.precision=e.precision===void 0?void 0:+e.precision,this.trim=!!e.trim,this.type=e.type===void 0?"":e.type+""}Yv.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function D5(e){e:for(var t=e.length,n=1,a=-1,o;n<t;++n)switch(e[n]){case".":a=o=n;break;case"0":a===0&&(a=n),o=n;break;default:if(!+e[n])break e;a>0&&(a=0);break}return a>0?e.slice(0,a)+e.slice(o+1):e}var dT;function z5(e,t){var n=Fs(e,t);if(!n)return e+"";var a=n[0],o=n[1],u=o-(dT=Math.max(-8,Math.min(8,Math.floor(o/3)))*3)+1,s=a.length;return u===s?a:u>s?a+new Array(u-s+1).join("0"):u>0?a.slice(0,u)+"."+a.slice(u):"0."+new Array(1-u).join("0")+Fs(e,Math.max(0,t+u-1))[0]}function p2(e,t){var n=Fs(e,t);if(!n)return e+"";var a=n[0],o=n[1];return o<0?"0."+new Array(-o).join("0")+a:a.length>o+1?a.slice(0,o+1)+"."+a.slice(o+1):a+new Array(o-a.length+2).join("0")}const m2={"%":(e,t)=>(e*100).toFixed(t),b:e=>Math.round(e).toString(2),c:e=>e+"",d:C5,e:(e,t)=>e.toExponential(t),f:(e,t)=>e.toFixed(t),g:(e,t)=>e.toPrecision(t),o:e=>Math.round(e).toString(8),p:(e,t)=>p2(e*100,t),r:p2,s:z5,X:e=>Math.round(e).toString(16).toUpperCase(),x:e=>Math.round(e).toString(16)};function g2(e){return e}var v2=Array.prototype.map,y2=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function P5(e){var t=e.grouping===void 0||e.thousands===void 0?g2:M5(v2.call(e.grouping,Number),e.thousands+""),n=e.currency===void 0?"":e.currency[0]+"",a=e.currency===void 0?"":e.currency[1]+"",o=e.decimal===void 0?".":e.decimal+"",u=e.numerals===void 0?g2:k5(v2.call(e.numerals,String)),s=e.percent===void 0?"%":e.percent+"",f=e.minus===void 0?"−":e.minus+"",d=e.nan===void 0?"NaN":e.nan+"";function h(g){g=du(g);var y=g.fill,b=g.align,S=g.sign,E=g.symbol,w=g.zero,j=g.width,M=g.comma,k=g.precision,N=g.trim,D=g.type;D==="n"?(M=!0,D="g"):m2[D]||(k===void 0&&(k=12),N=!0,D="g"),(w||y==="0"&&b==="=")&&(w=!0,y="0",b="=");var $=E==="$"?n:E==="#"&&/[boxX]/.test(D)?"0"+D.toLowerCase():"",Y=E==="$"?a:/[%p]/.test(D)?s:"",Z=m2[D],W=/[defgprs%]/.test(D);k=k===void 0?6:/[gprs]/.test(D)?Math.max(1,Math.min(21,k)):Math.max(0,Math.min(20,k));function le(te){var ae=$,ce=Y,me,ve,L;if(D==="c")ce=Z(te)+ce,te="";else{te=+te;var K=te<0||1/te<0;if(te=isNaN(te)?d:Z(Math.abs(te),k),N&&(te=D5(te)),K&&+te==0&&S!=="+"&&(K=!1),ae=(K?S==="("?S:f:S==="-"||S==="("?"":S)+ae,ce=(D==="s"?y2[8+dT/3]:"")+ce+(K&&S==="("?")":""),W){for(me=-1,ve=te.length;++me<ve;)if(L=te.charCodeAt(me),48>L||L>57){ce=(L===46?o+te.slice(me+1):te.slice(me))+ce,te=te.slice(0,me);break}}}M&&!w&&(te=t(te,1/0));var oe=ae.length+te.length+ce.length,ue=oe<j?new Array(j-oe+1).join(y):"";switch(M&&w&&(te=t(ue+te,ue.length?j-ce.length:1/0),ue=""),b){case"<":te=ae+te+ce+ue;break;case"=":te=ae+ue+te+ce;break;case"^":te=ue.slice(0,oe=ue.length>>1)+ae+te+ce+ue.slice(oe);break;default:te=ue+ae+te+ce;break}return u(te)}return le.toString=function(){return g+""},le}function p(g,y){var b=h((g=du(g),g.type="f",g)),S=Math.max(-8,Math.min(8,Math.floor(To(y)/3)))*3,E=Math.pow(10,-S),w=y2[8+S/3];return function(j){return b(E*j)+w}}return{format:h,formatPrefix:p}}var ss,Gv,hT;N5({thousands:",",grouping:[3],currency:["$",""]});function N5(e){return ss=P5(e),Gv=ss.format,hT=ss.formatPrefix,ss}function R5(e){return Math.max(0,-To(Math.abs(e)))}function L5(e,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(To(t)/3)))*3-To(Math.abs(e)))}function $5(e,t){return e=Math.abs(e),t=Math.abs(t)-e,Math.max(0,To(t)-To(e))+1}function pT(e,t,n,a){var o=kg(e,t,n),u;switch(a=du(a??",f"),a.type){case"s":{var s=Math.max(Math.abs(e),Math.abs(t));return a.precision==null&&!isNaN(u=L5(o,s))&&(a.precision=u),hT(a,s)}case"":case"e":case"g":case"p":case"r":{a.precision==null&&!isNaN(u=$5(o,Math.max(Math.abs(e),Math.abs(t))))&&(a.precision=u-(a.type==="e"));break}case"f":case"%":{a.precision==null&&!isNaN(u=R5(o))&&(a.precision=u-(a.type==="%")*2);break}}return Gv(a)}function Ua(e){var t=e.domain;return e.ticks=function(n){var a=t();return Cg(a[0],a[a.length-1],n??10)},e.tickFormat=function(n,a){var o=t();return pT(o[0],o[o.length-1],n??10,a)},e.nice=function(n){n==null&&(n=10);var a=t(),o=0,u=a.length-1,s=a[o],f=a[u],d,h,p=10;for(f<s&&(h=s,s=f,f=h,h=o,o=u,u=h);p-- >0;){if(h=Mg(s,f,n),h===d)return a[o]=s,a[u]=f,t(a);if(h>0)s=Math.floor(s/h)*h,f=Math.ceil(f/h)*h;else if(h<0)s=Math.ceil(s*h)/h,f=Math.floor(f*h)/h;else break;d=h}return e},e}function mT(){var e=Hv();return e.copy=function(){return Eu(e,mT())},Gn.apply(e,arguments),Ua(e)}function gT(e){var t;function n(a){return a==null||isNaN(a=+a)?t:a}return n.invert=n,n.domain=n.range=function(a){return arguments.length?(e=Array.from(a,Qs),n):e.slice()},n.unknown=function(a){return arguments.length?(t=a,n):t},n.copy=function(){return gT(e).unknown(t)},e=arguments.length?Array.from(e,Qs):[0,1],Ua(n)}function vT(e,t){e=e.slice();var n=0,a=e.length-1,o=e[n],u=e[a],s;return u<o&&(s=n,n=a,a=s,s=o,o=u,u=s),e[n]=t.floor(o),e[a]=t.ceil(u),e}function b2(e){return Math.log(e)}function x2(e){return Math.exp(e)}function U5(e){return-Math.log(-e)}function B5(e){return-Math.exp(-e)}function I5(e){return isFinite(e)?+("1e"+e):e<0?0:e}function q5(e){return e===10?I5:e===Math.E?Math.exp:t=>Math.pow(e,t)}function H5(e){return e===Math.E?Math.log:e===10&&Math.log10||e===2&&Math.log2||(e=Math.log(e),t=>Math.log(t)/e)}function w2(e){return(t,n)=>-e(-t,n)}function Kv(e){const t=e(b2,x2),n=t.domain;let a=10,o,u;function s(){return o=H5(a),u=q5(a),n()[0]<0?(o=w2(o),u=w2(u),e(U5,B5)):e(b2,x2),t}return t.base=function(f){return arguments.length?(a=+f,s()):a},t.domain=function(f){return arguments.length?(n(f),s()):n()},t.ticks=f=>{const d=n();let h=d[0],p=d[d.length-1];const g=p<h;g&&([h,p]=[p,h]);let y=o(h),b=o(p),S,E;const w=f==null?10:+f;let j=[];if(!(a%1)&&b-y<w){if(y=Math.floor(y),b=Math.ceil(b),h>0){for(;y<=b;++y)for(S=1;S<a;++S)if(E=y<0?S/u(-y):S*u(y),!(E<h)){if(E>p)break;j.push(E)}}else for(;y<=b;++y)for(S=a-1;S>=1;--S)if(E=y>0?S/u(-y):S*u(y),!(E<h)){if(E>p)break;j.push(E)}j.length*2<w&&(j=Cg(h,p,w))}else j=Cg(y,b,Math.min(b-y,w)).map(u);return g?j.reverse():j},t.tickFormat=(f,d)=>{if(f==null&&(f=10),d==null&&(d=a===10?"s":","),typeof d!="function"&&(!(a%1)&&(d=du(d)).precision==null&&(d.trim=!0),d=Gv(d)),f===1/0)return d;const h=Math.max(1,a*f/t.ticks().length);return p=>{let g=p/u(Math.round(o(p)));return g*a<a-.5&&(g*=a),g<=h?d(p):""}},t.nice=()=>n(vT(n(),{floor:f=>u(Math.floor(o(f))),ceil:f=>u(Math.ceil(o(f)))})),t}function yT(){const e=Kv(Nf()).domain([1,10]);return e.copy=()=>Eu(e,yT()).base(e.base()),Gn.apply(e,arguments),e}function S2(e){return function(t){return Math.sign(t)*Math.log1p(Math.abs(t/e))}}function E2(e){return function(t){return Math.sign(t)*Math.expm1(Math.abs(t))*e}}function Xv(e){var t=1,n=e(S2(t),E2(t));return n.constant=function(a){return arguments.length?e(S2(t=+a),E2(t)):t},Ua(n)}function bT(){var e=Xv(Nf());return e.copy=function(){return Eu(e,bT()).constant(e.constant())},Gn.apply(e,arguments)}function A2(e){return function(t){return t<0?-Math.pow(-t,e):Math.pow(t,e)}}function Y5(e){return e<0?-Math.sqrt(-e):Math.sqrt(e)}function G5(e){return e<0?-e*e:e*e}function Vv(e){var t=e(Wt,Wt),n=1;function a(){return n===1?e(Wt,Wt):n===.5?e(Y5,G5):e(A2(n),A2(1/n))}return t.exponent=function(o){return arguments.length?(n=+o,a()):n},Ua(t)}function Zv(){var e=Vv(Nf());return e.copy=function(){return Eu(e,Zv()).exponent(e.exponent())},Gn.apply(e,arguments),e}function K5(){return Zv.apply(null,arguments).exponent(.5)}function O2(e){return Math.sign(e)*e*e}function X5(e){return Math.sign(e)*Math.sqrt(Math.abs(e))}function xT(){var e=Hv(),t=[0,1],n=!1,a;function o(u){var s=X5(e(u));return isNaN(s)?a:n?Math.round(s):s}return o.invert=function(u){return e.invert(O2(u))},o.domain=function(u){return arguments.length?(e.domain(u),o):e.domain()},o.range=function(u){return arguments.length?(e.range((t=Array.from(u,Qs)).map(O2)),o):t.slice()},o.rangeRound=function(u){return o.range(u).round(!0)},o.round=function(u){return arguments.length?(n=!!u,o):n},o.clamp=function(u){return arguments.length?(e.clamp(u),o):e.clamp()},o.unknown=function(u){return arguments.length?(a=u,o):a},o.copy=function(){return xT(e.domain(),t).round(n).clamp(e.clamp()).unknown(a)},Gn.apply(o,arguments),Ua(o)}function wT(){var e=[],t=[],n=[],a;function o(){var s=0,f=Math.max(1,t.length);for(n=new Array(f-1);++s<f;)n[s-1]=FR(e,s/f);return u}function u(s){return s==null||isNaN(s=+s)?a:t[wu(n,s)]}return u.invertExtent=function(s){var f=t.indexOf(s);return f<0?[NaN,NaN]:[f>0?n[f-1]:e[0],f<n.length?n[f]:e[e.length-1]]},u.domain=function(s){if(!arguments.length)return e.slice();e=[];for(let f of s)f!=null&&!isNaN(f=+f)&&e.push(f);return e.sort(Pa),o()},u.range=function(s){return arguments.length?(t=Array.from(s),o()):t.slice()},u.unknown=function(s){return arguments.length?(a=s,u):a},u.quantiles=function(){return n.slice()},u.copy=function(){return wT().domain(e).range(t).unknown(a)},Gn.apply(u,arguments)}function ST(){var e=0,t=1,n=1,a=[.5],o=[0,1],u;function s(d){return d!=null&&d<=d?o[wu(a,d,0,n)]:u}function f(){var d=-1;for(a=new Array(n);++d<n;)a[d]=((d+1)*t-(d-n)*e)/(n+1);return s}return s.domain=function(d){return arguments.length?([e,t]=d,e=+e,t=+t,f()):[e,t]},s.range=function(d){return arguments.length?(n=(o=Array.from(d)).length-1,f()):o.slice()},s.invertExtent=function(d){var h=o.indexOf(d);return h<0?[NaN,NaN]:h<1?[e,a[0]]:h>=n?[a[n-1],t]:[a[h-1],a[h]]},s.unknown=function(d){return arguments.length&&(u=d),s},s.thresholds=function(){return a.slice()},s.copy=function(){return ST().domain([e,t]).range(o).unknown(u)},Gn.apply(Ua(s),arguments)}function ET(){var e=[.5],t=[0,1],n,a=1;function o(u){return u!=null&&u<=u?t[wu(e,u,0,a)]:n}return o.domain=function(u){return arguments.length?(e=Array.from(u),a=Math.min(e.length,t.length-1),o):e.slice()},o.range=function(u){return arguments.length?(t=Array.from(u),a=Math.min(e.length,t.length-1),o):t.slice()},o.invertExtent=function(u){var s=t.indexOf(u);return[e[s-1],e[s]]},o.unknown=function(u){return arguments.length?(n=u,o):n},o.copy=function(){return ET().domain(e).range(t).unknown(n)},Gn.apply(o,arguments)}const Nm=new Date,Rm=new Date;function Et(e,t,n,a){function o(u){return e(u=arguments.length===0?new Date:new Date(+u)),u}return o.floor=u=>(e(u=new Date(+u)),u),o.ceil=u=>(e(u=new Date(u-1)),t(u,1),e(u),u),o.round=u=>{const s=o(u),f=o.ceil(u);return u-s<f-u?s:f},o.offset=(u,s)=>(t(u=new Date(+u),s==null?1:Math.floor(s)),u),o.range=(u,s,f)=>{const d=[];if(u=o.ceil(u),f=f==null?1:Math.floor(f),!(u<s)||!(f>0))return d;let h;do d.push(h=new Date(+u)),t(u,f),e(u);while(h<u&&u<s);return d},o.filter=u=>Et(s=>{if(s>=s)for(;e(s),!u(s);)s.setTime(s-1)},(s,f)=>{if(s>=s)if(f<0)for(;++f<=0;)for(;t(s,-1),!u(s););else for(;--f>=0;)for(;t(s,1),!u(s););}),n&&(o.count=(u,s)=>(Nm.setTime(+u),Rm.setTime(+s),e(Nm),e(Rm),Math.floor(n(Nm,Rm))),o.every=u=>(u=Math.floor(u),!isFinite(u)||!(u>0)?null:u>1?o.filter(a?s=>a(s)%u===0:s=>o.count(0,s)%u===0):o)),o}const Ws=Et(()=>{},(e,t)=>{e.setTime(+e+t)},(e,t)=>t-e);Ws.every=e=>(e=Math.floor(e),!isFinite(e)||!(e>0)?null:e>1?Et(t=>{t.setTime(Math.floor(t/e)*e)},(t,n)=>{t.setTime(+t+n*e)},(t,n)=>(n-t)/e):Ws);Ws.range;const Ir=1e3,Bn=Ir*60,qr=Bn*60,Qr=qr*24,Qv=Qr*7,T2=Qr*30,Lm=Qr*365,ci=Et(e=>{e.setTime(e-e.getMilliseconds())},(e,t)=>{e.setTime(+e+t*Ir)},(e,t)=>(t-e)/Ir,e=>e.getUTCSeconds());ci.range;const Fv=Et(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*Ir)},(e,t)=>{e.setTime(+e+t*Bn)},(e,t)=>(t-e)/Bn,e=>e.getMinutes());Fv.range;const Wv=Et(e=>{e.setUTCSeconds(0,0)},(e,t)=>{e.setTime(+e+t*Bn)},(e,t)=>(t-e)/Bn,e=>e.getUTCMinutes());Wv.range;const Jv=Et(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*Ir-e.getMinutes()*Bn)},(e,t)=>{e.setTime(+e+t*qr)},(e,t)=>(t-e)/qr,e=>e.getHours());Jv.range;const e0=Et(e=>{e.setUTCMinutes(0,0,0)},(e,t)=>{e.setTime(+e+t*qr)},(e,t)=>(t-e)/qr,e=>e.getUTCHours());e0.range;const Au=Et(e=>e.setHours(0,0,0,0),(e,t)=>e.setDate(e.getDate()+t),(e,t)=>(t-e-(t.getTimezoneOffset()-e.getTimezoneOffset())*Bn)/Qr,e=>e.getDate()-1);Au.range;const Rf=Et(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/Qr,e=>e.getUTCDate()-1);Rf.range;const AT=Et(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/Qr,e=>Math.floor(e/Qr));AT.range;function Ei(e){return Et(t=>{t.setDate(t.getDate()-(t.getDay()+7-e)%7),t.setHours(0,0,0,0)},(t,n)=>{t.setDate(t.getDate()+n*7)},(t,n)=>(n-t-(n.getTimezoneOffset()-t.getTimezoneOffset())*Bn)/Qv)}const Lf=Ei(0),Js=Ei(1),V5=Ei(2),Z5=Ei(3),jo=Ei(4),Q5=Ei(5),F5=Ei(6);Lf.range;Js.range;V5.range;Z5.range;jo.range;Q5.range;F5.range;function Ai(e){return Et(t=>{t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+7-e)%7),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCDate(t.getUTCDate()+n*7)},(t,n)=>(n-t)/Qv)}const $f=Ai(0),ef=Ai(1),W5=Ai(2),J5=Ai(3),Co=Ai(4),e7=Ai(5),t7=Ai(6);$f.range;ef.range;W5.range;J5.range;Co.range;e7.range;t7.range;const t0=Et(e=>{e.setDate(1),e.setHours(0,0,0,0)},(e,t)=>{e.setMonth(e.getMonth()+t)},(e,t)=>t.getMonth()-e.getMonth()+(t.getFullYear()-e.getFullYear())*12,e=>e.getMonth());t0.range;const n0=Et(e=>{e.setUTCDate(1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCMonth(e.getUTCMonth()+t)},(e,t)=>t.getUTCMonth()-e.getUTCMonth()+(t.getUTCFullYear()-e.getUTCFullYear())*12,e=>e.getUTCMonth());n0.range;const Fr=Et(e=>{e.setMonth(0,1),e.setHours(0,0,0,0)},(e,t)=>{e.setFullYear(e.getFullYear()+t)},(e,t)=>t.getFullYear()-e.getFullYear(),e=>e.getFullYear());Fr.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:Et(t=>{t.setFullYear(Math.floor(t.getFullYear()/e)*e),t.setMonth(0,1),t.setHours(0,0,0,0)},(t,n)=>{t.setFullYear(t.getFullYear()+n*e)});Fr.range;const Wr=Et(e=>{e.setUTCMonth(0,1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCFullYear(e.getUTCFullYear()+t)},(e,t)=>t.getUTCFullYear()-e.getUTCFullYear(),e=>e.getUTCFullYear());Wr.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:Et(t=>{t.setUTCFullYear(Math.floor(t.getUTCFullYear()/e)*e),t.setUTCMonth(0,1),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCFullYear(t.getUTCFullYear()+n*e)});Wr.range;function OT(e,t,n,a,o,u){const s=[[ci,1,Ir],[ci,5,5*Ir],[ci,15,15*Ir],[ci,30,30*Ir],[u,1,Bn],[u,5,5*Bn],[u,15,15*Bn],[u,30,30*Bn],[o,1,qr],[o,3,3*qr],[o,6,6*qr],[o,12,12*qr],[a,1,Qr],[a,2,2*Qr],[n,1,Qv],[t,1,T2],[t,3,3*T2],[e,1,Lm]];function f(h,p,g){const y=p<h;y&&([h,p]=[p,h]);const b=g&&typeof g.range=="function"?g:d(h,p,g),S=b?b.range(h,+p+1):[];return y?S.reverse():S}function d(h,p,g){const y=Math.abs(p-h)/g,b=Lv(([,,w])=>w).right(s,y);if(b===s.length)return e.every(kg(h/Lm,p/Lm,g));if(b===0)return Ws.every(Math.max(kg(h,p,g),1));const[S,E]=s[y/s[b-1][2]<s[b][2]/y?b-1:b];return S.every(E)}return[f,d]}const[n7,r7]=OT(Wr,n0,$f,AT,e0,Wv),[a7,i7]=OT(Fr,t0,Lf,Au,Jv,Fv);function $m(e){if(0<=e.y&&e.y<100){var t=new Date(-1,e.m,e.d,e.H,e.M,e.S,e.L);return t.setFullYear(e.y),t}return new Date(e.y,e.m,e.d,e.H,e.M,e.S,e.L)}function Um(e){if(0<=e.y&&e.y<100){var t=new Date(Date.UTC(-1,e.m,e.d,e.H,e.M,e.S,e.L));return t.setUTCFullYear(e.y),t}return new Date(Date.UTC(e.y,e.m,e.d,e.H,e.M,e.S,e.L))}function Zl(e,t,n){return{y:e,m:t,d:n,H:0,M:0,S:0,L:0}}function o7(e){var t=e.dateTime,n=e.date,a=e.time,o=e.periods,u=e.days,s=e.shortDays,f=e.months,d=e.shortMonths,h=Ql(o),p=Fl(o),g=Ql(u),y=Fl(u),b=Ql(s),S=Fl(s),E=Ql(f),w=Fl(f),j=Ql(d),M=Fl(d),k={a:K,A:oe,b:ue,B:Ae,c:null,d:D2,e:D2,f:M7,g:U7,G:I7,H:T7,I:j7,j:C7,L:TT,m:k7,M:_7,p:Ne,q:Ce,Q:N2,s:R2,S:D7,u:z7,U:P7,V:N7,w:R7,W:L7,x:null,X:null,y:$7,Y:B7,Z:q7,"%":P2},N={a:Te,A:Ge,b:Ie,B:qt,c:null,d:z2,e:z2,f:K7,g:nL,G:aL,H:H7,I:Y7,j:G7,L:CT,m:X7,M:V7,p:Vt,q:Zt,Q:N2,s:R2,S:Z7,u:Q7,U:F7,V:W7,w:J7,W:eL,x:null,X:null,y:tL,Y:rL,Z:iL,"%":P2},D={a:le,A:te,b:ae,B:ce,c:me,d:k2,e:k2,f:S7,g:M2,G:C2,H:_2,I:_2,j:y7,L:w7,m:v7,M:b7,p:W,q:g7,Q:A7,s:O7,S:x7,u:f7,U:d7,V:h7,w:s7,W:p7,x:ve,X:L,y:M2,Y:C2,Z:m7,"%":E7};k.x=$(n,k),k.X=$(a,k),k.c=$(t,k),N.x=$(n,N),N.X=$(a,N),N.c=$(t,N);function $(ee,Se){return function(je){var z=[],F=-1,H=0,X=ee.length,ne,re,ie;for(je instanceof Date||(je=new Date(+je));++F<X;)ee.charCodeAt(F)===37&&(z.push(ee.slice(H,F)),(re=j2[ne=ee.charAt(++F)])!=null?ne=ee.charAt(++F):re=ne==="e"?" ":"0",(ie=Se[ne])&&(ne=ie(je,re)),z.push(ne),H=F+1);return z.push(ee.slice(H,F)),z.join("")}}function Y(ee,Se){return function(je){var z=Zl(1900,void 0,1),F=Z(z,ee,je+="",0),H,X;if(F!=je.length)return null;if("Q"in z)return new Date(z.Q);if("s"in z)return new Date(z.s*1e3+("L"in z?z.L:0));if(Se&&!("Z"in z)&&(z.Z=0),"p"in z&&(z.H=z.H%12+z.p*12),z.m===void 0&&(z.m="q"in z?z.q:0),"V"in z){if(z.V<1||z.V>53)return null;"w"in z||(z.w=1),"Z"in z?(H=Um(Zl(z.y,0,1)),X=H.getUTCDay(),H=X>4||X===0?ef.ceil(H):ef(H),H=Rf.offset(H,(z.V-1)*7),z.y=H.getUTCFullYear(),z.m=H.getUTCMonth(),z.d=H.getUTCDate()+(z.w+6)%7):(H=$m(Zl(z.y,0,1)),X=H.getDay(),H=X>4||X===0?Js.ceil(H):Js(H),H=Au.offset(H,(z.V-1)*7),z.y=H.getFullYear(),z.m=H.getMonth(),z.d=H.getDate()+(z.w+6)%7)}else("W"in z||"U"in z)&&("w"in z||(z.w="u"in z?z.u%7:"W"in z?1:0),X="Z"in z?Um(Zl(z.y,0,1)).getUTCDay():$m(Zl(z.y,0,1)).getDay(),z.m=0,z.d="W"in z?(z.w+6)%7+z.W*7-(X+5)%7:z.w+z.U*7-(X+6)%7);return"Z"in z?(z.H+=z.Z/100|0,z.M+=z.Z%100,Um(z)):$m(z)}}function Z(ee,Se,je,z){for(var F=0,H=Se.length,X=je.length,ne,re;F<H;){if(z>=X)return-1;if(ne=Se.charCodeAt(F++),ne===37){if(ne=Se.charAt(F++),re=D[ne in j2?Se.charAt(F++):ne],!re||(z=re(ee,je,z))<0)return-1}else if(ne!=je.charCodeAt(z++))return-1}return z}function W(ee,Se,je){var z=h.exec(Se.slice(je));return z?(ee.p=p.get(z[0].toLowerCase()),je+z[0].length):-1}function le(ee,Se,je){var z=b.exec(Se.slice(je));return z?(ee.w=S.get(z[0].toLowerCase()),je+z[0].length):-1}function te(ee,Se,je){var z=g.exec(Se.slice(je));return z?(ee.w=y.get(z[0].toLowerCase()),je+z[0].length):-1}function ae(ee,Se,je){var z=j.exec(Se.slice(je));return z?(ee.m=M.get(z[0].toLowerCase()),je+z[0].length):-1}function ce(ee,Se,je){var z=E.exec(Se.slice(je));return z?(ee.m=w.get(z[0].toLowerCase()),je+z[0].length):-1}function me(ee,Se,je){return Z(ee,t,Se,je)}function ve(ee,Se,je){return Z(ee,n,Se,je)}function L(ee,Se,je){return Z(ee,a,Se,je)}function K(ee){return s[ee.getDay()]}function oe(ee){return u[ee.getDay()]}function ue(ee){return d[ee.getMonth()]}function Ae(ee){return f[ee.getMonth()]}function Ne(ee){return o[+(ee.getHours()>=12)]}function Ce(ee){return 1+~~(ee.getMonth()/3)}function Te(ee){return s[ee.getUTCDay()]}function Ge(ee){return u[ee.getUTCDay()]}function Ie(ee){return d[ee.getUTCMonth()]}function qt(ee){return f[ee.getUTCMonth()]}function Vt(ee){return o[+(ee.getUTCHours()>=12)]}function Zt(ee){return 1+~~(ee.getUTCMonth()/3)}return{format:function(ee){var Se=$(ee+="",k);return Se.toString=function(){return ee},Se},parse:function(ee){var Se=Y(ee+="",!1);return Se.toString=function(){return ee},Se},utcFormat:function(ee){var Se=$(ee+="",N);return Se.toString=function(){return ee},Se},utcParse:function(ee){var Se=Y(ee+="",!0);return Se.toString=function(){return ee},Se}}}var j2={"-":"",_:" ",0:"0"},zt=/^\s*\d+/,l7=/^%/,u7=/[\\^$*+?|[\]().{}]/g;function Be(e,t,n){var a=e<0?"-":"",o=(a?-e:e)+"",u=o.length;return a+(u<n?new Array(n-u+1).join(t)+o:o)}function c7(e){return e.replace(u7,"\\$&")}function Ql(e){return new RegExp("^(?:"+e.map(c7).join("|")+")","i")}function Fl(e){return new Map(e.map((t,n)=>[t.toLowerCase(),n]))}function s7(e,t,n){var a=zt.exec(t.slice(n,n+1));return a?(e.w=+a[0],n+a[0].length):-1}function f7(e,t,n){var a=zt.exec(t.slice(n,n+1));return a?(e.u=+a[0],n+a[0].length):-1}function d7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.U=+a[0],n+a[0].length):-1}function h7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.V=+a[0],n+a[0].length):-1}function p7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.W=+a[0],n+a[0].length):-1}function C2(e,t,n){var a=zt.exec(t.slice(n,n+4));return a?(e.y=+a[0],n+a[0].length):-1}function M2(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.y=+a[0]+(+a[0]>68?1900:2e3),n+a[0].length):-1}function m7(e,t,n){var a=/^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n,n+6));return a?(e.Z=a[1]?0:-(a[2]+(a[3]||"00")),n+a[0].length):-1}function g7(e,t,n){var a=zt.exec(t.slice(n,n+1));return a?(e.q=a[0]*3-3,n+a[0].length):-1}function v7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.m=a[0]-1,n+a[0].length):-1}function k2(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.d=+a[0],n+a[0].length):-1}function y7(e,t,n){var a=zt.exec(t.slice(n,n+3));return a?(e.m=0,e.d=+a[0],n+a[0].length):-1}function _2(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.H=+a[0],n+a[0].length):-1}function b7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.M=+a[0],n+a[0].length):-1}function x7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.S=+a[0],n+a[0].length):-1}function w7(e,t,n){var a=zt.exec(t.slice(n,n+3));return a?(e.L=+a[0],n+a[0].length):-1}function S7(e,t,n){var a=zt.exec(t.slice(n,n+6));return a?(e.L=Math.floor(a[0]/1e3),n+a[0].length):-1}function E7(e,t,n){var a=l7.exec(t.slice(n,n+1));return a?n+a[0].length:-1}function A7(e,t,n){var a=zt.exec(t.slice(n));return a?(e.Q=+a[0],n+a[0].length):-1}function O7(e,t,n){var a=zt.exec(t.slice(n));return a?(e.s=+a[0],n+a[0].length):-1}function D2(e,t){return Be(e.getDate(),t,2)}function T7(e,t){return Be(e.getHours(),t,2)}function j7(e,t){return Be(e.getHours()%12||12,t,2)}function C7(e,t){return Be(1+Au.count(Fr(e),e),t,3)}function TT(e,t){return Be(e.getMilliseconds(),t,3)}function M7(e,t){return TT(e,t)+"000"}function k7(e,t){return Be(e.getMonth()+1,t,2)}function _7(e,t){return Be(e.getMinutes(),t,2)}function D7(e,t){return Be(e.getSeconds(),t,2)}function z7(e){var t=e.getDay();return t===0?7:t}function P7(e,t){return Be(Lf.count(Fr(e)-1,e),t,2)}function jT(e){var t=e.getDay();return t>=4||t===0?jo(e):jo.ceil(e)}function N7(e,t){return e=jT(e),Be(jo.count(Fr(e),e)+(Fr(e).getDay()===4),t,2)}function R7(e){return e.getDay()}function L7(e,t){return Be(Js.count(Fr(e)-1,e),t,2)}function $7(e,t){return Be(e.getFullYear()%100,t,2)}function U7(e,t){return e=jT(e),Be(e.getFullYear()%100,t,2)}function B7(e,t){return Be(e.getFullYear()%1e4,t,4)}function I7(e,t){var n=e.getDay();return e=n>=4||n===0?jo(e):jo.ceil(e),Be(e.getFullYear()%1e4,t,4)}function q7(e){var t=e.getTimezoneOffset();return(t>0?"-":(t*=-1,"+"))+Be(t/60|0,"0",2)+Be(t%60,"0",2)}function z2(e,t){return Be(e.getUTCDate(),t,2)}function H7(e,t){return Be(e.getUTCHours(),t,2)}function Y7(e,t){return Be(e.getUTCHours()%12||12,t,2)}function G7(e,t){return Be(1+Rf.count(Wr(e),e),t,3)}function CT(e,t){return Be(e.getUTCMilliseconds(),t,3)}function K7(e,t){return CT(e,t)+"000"}function X7(e,t){return Be(e.getUTCMonth()+1,t,2)}function V7(e,t){return Be(e.getUTCMinutes(),t,2)}function Z7(e,t){return Be(e.getUTCSeconds(),t,2)}function Q7(e){var t=e.getUTCDay();return t===0?7:t}function F7(e,t){return Be($f.count(Wr(e)-1,e),t,2)}function MT(e){var t=e.getUTCDay();return t>=4||t===0?Co(e):Co.ceil(e)}function W7(e,t){return e=MT(e),Be(Co.count(Wr(e),e)+(Wr(e).getUTCDay()===4),t,2)}function J7(e){return e.getUTCDay()}function eL(e,t){return Be(ef.count(Wr(e)-1,e),t,2)}function tL(e,t){return Be(e.getUTCFullYear()%100,t,2)}function nL(e,t){return e=MT(e),Be(e.getUTCFullYear()%100,t,2)}function rL(e,t){return Be(e.getUTCFullYear()%1e4,t,4)}function aL(e,t){var n=e.getUTCDay();return e=n>=4||n===0?Co(e):Co.ceil(e),Be(e.getUTCFullYear()%1e4,t,4)}function iL(){return"+0000"}function P2(){return"%"}function N2(e){return+e}function R2(e){return Math.floor(+e/1e3)}var mo,kT,_T;oL({dateTime:"%x, %X",date:"%-m/%-d/%Y",time:"%-I:%M:%S %p",periods:["AM","PM"],days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],shortDays:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],months:["January","February","March","April","May","June","July","August","September","October","November","December"],shortMonths:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]});function oL(e){return mo=o7(e),kT=mo.format,mo.parse,_T=mo.utcFormat,mo.utcParse,mo}function lL(e){return new Date(e)}function uL(e){return e instanceof Date?+e:+new Date(+e)}function r0(e,t,n,a,o,u,s,f,d,h){var p=Hv(),g=p.invert,y=p.domain,b=h(".%L"),S=h(":%S"),E=h("%I:%M"),w=h("%I %p"),j=h("%a %d"),M=h("%b %d"),k=h("%B"),N=h("%Y");function D($){return(d($)<$?b:f($)<$?S:s($)<$?E:u($)<$?w:a($)<$?o($)<$?j:M:n($)<$?k:N)($)}return p.invert=function($){return new Date(g($))},p.domain=function($){return arguments.length?y(Array.from($,uL)):y().map(lL)},p.ticks=function($){var Y=y();return e(Y[0],Y[Y.length-1],$??10)},p.tickFormat=function($,Y){return Y==null?D:h(Y)},p.nice=function($){var Y=y();return(!$||typeof $.range!="function")&&($=t(Y[0],Y[Y.length-1],$??10)),$?y(vT(Y,$)):p},p.copy=function(){return Eu(p,r0(e,t,n,a,o,u,s,f,d,h))},p}function cL(){return Gn.apply(r0(a7,i7,Fr,t0,Lf,Au,Jv,Fv,ci,kT).domain([new Date(2e3,0,1),new Date(2e3,0,2)]),arguments)}function sL(){return Gn.apply(r0(n7,r7,Wr,n0,$f,Rf,e0,Wv,ci,_T).domain([Date.UTC(2e3,0,1),Date.UTC(2e3,0,2)]),arguments)}function Uf(){var e=0,t=1,n,a,o,u,s=Wt,f=!1,d;function h(g){return g==null||isNaN(g=+g)?d:s(o===0?.5:(g=(u(g)-n)*o,f?Math.max(0,Math.min(1,g)):g))}h.domain=function(g){return arguments.length?([e,t]=g,n=u(e=+e),a=u(t=+t),o=n===a?0:1/(a-n),h):[e,t]},h.clamp=function(g){return arguments.length?(f=!!g,h):f},h.interpolator=function(g){return arguments.length?(s=g,h):s};function p(g){return function(y){var b,S;return arguments.length?([b,S]=y,s=g(b,S),h):[s(0),s(1)]}}return h.range=p(No),h.rangeRound=p(qv),h.unknown=function(g){return arguments.length?(d=g,h):d},function(g){return u=g,n=g(e),a=g(t),o=n===a?0:1/(a-n),h}}function Ba(e,t){return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown())}function DT(){var e=Ua(Uf()(Wt));return e.copy=function(){return Ba(e,DT())},ta.apply(e,arguments)}function zT(){var e=Kv(Uf()).domain([1,10]);return e.copy=function(){return Ba(e,zT()).base(e.base())},ta.apply(e,arguments)}function PT(){var e=Xv(Uf());return e.copy=function(){return Ba(e,PT()).constant(e.constant())},ta.apply(e,arguments)}function a0(){var e=Vv(Uf());return e.copy=function(){return Ba(e,a0()).exponent(e.exponent())},ta.apply(e,arguments)}function fL(){return a0.apply(null,arguments).exponent(.5)}function NT(){var e=[],t=Wt;function n(a){if(a!=null&&!isNaN(a=+a))return t((wu(e,a,1)-1)/(e.length-1))}return n.domain=function(a){if(!arguments.length)return e.slice();e=[];for(let o of a)o!=null&&!isNaN(o=+o)&&e.push(o);return e.sort(Pa),n},n.interpolator=function(a){return arguments.length?(t=a,n):t},n.range=function(){return e.map((a,o)=>t(o/(e.length-1)))},n.quantiles=function(a){return Array.from({length:a+1},(o,u)=>QR(e,u/a))},n.copy=function(){return NT(t).domain(e)},ta.apply(n,arguments)}function Bf(){var e=0,t=.5,n=1,a=1,o,u,s,f,d,h=Wt,p,g=!1,y;function b(E){return isNaN(E=+E)?y:(E=.5+((E=+p(E))-u)*(a*E<a*u?f:d),h(g?Math.max(0,Math.min(1,E)):E))}b.domain=function(E){return arguments.length?([e,t,n]=E,o=p(e=+e),u=p(t=+t),s=p(n=+n),f=o===u?0:.5/(u-o),d=u===s?0:.5/(s-u),a=u<o?-1:1,b):[e,t,n]},b.clamp=function(E){return arguments.length?(g=!!E,b):g},b.interpolator=function(E){return arguments.length?(h=E,b):h};function S(E){return function(w){var j,M,k;return arguments.length?([j,M,k]=w,h=E5(E,[j,M,k]),b):[h(0),h(.5),h(1)]}}return b.range=S(No),b.rangeRound=S(qv),b.unknown=function(E){return arguments.length?(y=E,b):y},function(E){return p=E,o=E(e),u=E(t),s=E(n),f=o===u?0:.5/(u-o),d=u===s?0:.5/(s-u),a=u<o?-1:1,b}}function RT(){var e=Ua(Bf()(Wt));return e.copy=function(){return Ba(e,RT())},ta.apply(e,arguments)}function LT(){var e=Kv(Bf()).domain([.1,1,10]);return e.copy=function(){return Ba(e,LT()).base(e.base())},ta.apply(e,arguments)}function $T(){var e=Xv(Bf());return e.copy=function(){return Ba(e,$T()).constant(e.constant())},ta.apply(e,arguments)}function i0(){var e=Vv(Bf());return e.copy=function(){return Ba(e,i0()).exponent(e.exponent())},ta.apply(e,arguments)}function dL(){return i0.apply(null,arguments).exponent(.5)}const eu=Object.freeze(Object.defineProperty({__proto__:null,scaleBand:Uv,scaleDiverging:RT,scaleDivergingLog:LT,scaleDivergingPow:i0,scaleDivergingSqrt:dL,scaleDivergingSymlog:$T,scaleIdentity:gT,scaleImplicit:_g,scaleLinear:mT,scaleLog:yT,scaleOrdinal:$v,scalePoint:JR,scalePow:Zv,scaleQuantile:wT,scaleQuantize:ST,scaleRadial:xT,scaleSequential:DT,scaleSequentialLog:zT,scaleSequentialPow:a0,scaleSequentialQuantile:NT,scaleSequentialSqrt:fL,scaleSequentialSymlog:PT,scaleSqrt:K5,scaleSymlog:bT,scaleThreshold:ET,scaleTime:cL,scaleUtc:sL,tickFormat:pT},Symbol.toStringTag,{value:"Module"}));var Ia=e=>e.chartData,hL=G([Ia],e=>{var t=e.chartData!=null?e.chartData.length-1:0;return{chartData:e.chartData,computedData:e.computedData,dataEndIndex:t,dataStartIndex:0}}),o0=(e,t,n,a)=>a?hL(e):Ia(e);function vi(e){if(Array.isArray(e)&&e.length===2){var[t,n]=e;if(sn(t)&&sn(n))return!0}return!1}function L2(e,t,n){return n?e:[Math.min(e[0],t[0]),Math.max(e[1],t[1])]}function UT(e,t){if(t&&typeof e!="function"&&Array.isArray(e)&&e.length===2){var[n,a]=e,o,u;if(sn(n))o=n;else if(typeof n=="function")return;if(sn(a))u=a;else if(typeof a=="function")return;var s=[o,u];if(vi(s))return s}}function pL(e,t,n){if(!(!n&&t==null)){if(typeof e=="function"&&t!=null)try{var a=e(t,n);if(vi(a))return L2(a,t,n)}catch{}if(Array.isArray(e)&&e.length===2){var[o,u]=e,s,f;if(o==="auto")t!=null&&(s=Math.min(...t));else if(we(o))s=o;else if(typeof o=="function")try{t!=null&&(s=o(t?.[0]))}catch{}else if(typeof o=="string"&&SS.test(o)){var d=SS.exec(o);if(d==null||t==null)s=void 0;else{var h=+d[1];s=t[0]-h}}else s=t?.[0];if(u==="auto")t!=null&&(f=Math.max(...t));else if(we(u))f=u;else if(typeof u=="function")try{t!=null&&(f=u(t?.[1]))}catch{}else if(typeof u=="string"&&ES.test(u)){var p=ES.exec(u);if(p==null||t==null)f=void 0;else{var g=+p[1];f=t[1]+g}}else f=t?.[1];var y=[s,f];if(vi(y))return t==null?y:L2(y,t,n)}}}var Ro=1e9,mL={precision:20,rounding:4,toExpNeg:-7,toExpPos:21,LN10:"2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"},u0,ot=!0,Hn="[DecimalError] ",pi=Hn+"Invalid argument: ",l0=Hn+"Exponent out of range: ",Lo=Math.floor,li=Math.pow,gL=/^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,Sn,_t=1e7,tt=7,BT=9007199254740991,tf=Lo(BT/tt),se={};se.absoluteValue=se.abs=function(){var e=new this.constructor(this);return e.s&&(e.s=1),e};se.comparedTo=se.cmp=function(e){var t,n,a,o,u=this;if(e=new u.constructor(e),u.s!==e.s)return u.s||-e.s;if(u.e!==e.e)return u.e>e.e^u.s<0?1:-1;for(a=u.d.length,o=e.d.length,t=0,n=a<o?a:o;t<n;++t)if(u.d[t]!==e.d[t])return u.d[t]>e.d[t]^u.s<0?1:-1;return a===o?0:a>o^u.s<0?1:-1};se.decimalPlaces=se.dp=function(){var e=this,t=e.d.length-1,n=(t-e.e)*tt;if(t=e.d[t],t)for(;t%10==0;t/=10)n--;return n<0?0:n};se.dividedBy=se.div=function(e){return Gr(this,new this.constructor(e))};se.dividedToIntegerBy=se.idiv=function(e){var t=this,n=t.constructor;return Je(Gr(t,new n(e),0,1),n.precision)};se.equals=se.eq=function(e){return!this.cmp(e)};se.exponent=function(){return bt(this)};se.greaterThan=se.gt=function(e){return this.cmp(e)>0};se.greaterThanOrEqualTo=se.gte=function(e){return this.cmp(e)>=0};se.isInteger=se.isint=function(){return this.e>this.d.length-2};se.isNegative=se.isneg=function(){return this.s<0};se.isPositive=se.ispos=function(){return this.s>0};se.isZero=function(){return this.s===0};se.lessThan=se.lt=function(e){return this.cmp(e)<0};se.lessThanOrEqualTo=se.lte=function(e){return this.cmp(e)<1};se.logarithm=se.log=function(e){var t,n=this,a=n.constructor,o=a.precision,u=o+5;if(e===void 0)e=new a(10);else if(e=new a(e),e.s<1||e.eq(Sn))throw Error(Hn+"NaN");if(n.s<1)throw Error(Hn+(n.s?"NaN":"-Infinity"));return n.eq(Sn)?new a(0):(ot=!1,t=Gr(hu(n,u),hu(e,u),u),ot=!0,Je(t,o))};se.minus=se.sub=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?HT(t,e):IT(t,(e.s=-e.s,e))};se.modulo=se.mod=function(e){var t,n=this,a=n.constructor,o=a.precision;if(e=new a(e),!e.s)throw Error(Hn+"NaN");return n.s?(ot=!1,t=Gr(n,e,0,1).times(e),ot=!0,n.minus(t)):Je(new a(n),o)};se.naturalExponential=se.exp=function(){return qT(this)};se.naturalLogarithm=se.ln=function(){return hu(this)};se.negated=se.neg=function(){var e=new this.constructor(this);return e.s=-e.s||0,e};se.plus=se.add=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?IT(t,e):HT(t,(e.s=-e.s,e))};se.precision=se.sd=function(e){var t,n,a,o=this;if(e!==void 0&&e!==!!e&&e!==1&&e!==0)throw Error(pi+e);if(t=bt(o)+1,a=o.d.length-1,n=a*tt+1,a=o.d[a],a){for(;a%10==0;a/=10)n--;for(a=o.d[0];a>=10;a/=10)n++}return e&&t>n?t:n};se.squareRoot=se.sqrt=function(){var e,t,n,a,o,u,s,f=this,d=f.constructor;if(f.s<1){if(!f.s)return new d(0);throw Error(Hn+"NaN")}for(e=bt(f),ot=!1,o=Math.sqrt(+f),o==0||o==1/0?(t=hr(f.d),(t.length+e)%2==0&&(t+="0"),o=Math.sqrt(t),e=Lo((e+1)/2)-(e<0||e%2),o==1/0?t="5e"+e:(t=o.toExponential(),t=t.slice(0,t.indexOf("e")+1)+e),a=new d(t)):a=new d(o.toString()),n=d.precision,o=s=n+3;;)if(u=a,a=u.plus(Gr(f,u,s+2)).times(.5),hr(u.d).slice(0,s)===(t=hr(a.d)).slice(0,s)){if(t=t.slice(s-3,s+1),o==s&&t=="4999"){if(Je(u,n+1,0),u.times(u).eq(f)){a=u;break}}else if(t!="9999")break;s+=4}return ot=!0,Je(a,n)};se.times=se.mul=function(e){var t,n,a,o,u,s,f,d,h,p=this,g=p.constructor,y=p.d,b=(e=new g(e)).d;if(!p.s||!e.s)return new g(0);for(e.s*=p.s,n=p.e+e.e,d=y.length,h=b.length,d<h&&(u=y,y=b,b=u,s=d,d=h,h=s),u=[],s=d+h,a=s;a--;)u.push(0);for(a=h;--a>=0;){for(t=0,o=d+a;o>a;)f=u[o]+b[a]*y[o-a-1]+t,u[o--]=f%_t|0,t=f/_t|0;u[o]=(u[o]+t)%_t|0}for(;!u[--s];)u.pop();return t?++n:u.shift(),e.d=u,e.e=n,ot?Je(e,g.precision):e};se.toDecimalPlaces=se.todp=function(e,t){var n=this,a=n.constructor;return n=new a(n),e===void 0?n:(yr(e,0,Ro),t===void 0?t=a.rounding:yr(t,0,8),Je(n,e+bt(n)+1,t))};se.toExponential=function(e,t){var n,a=this,o=a.constructor;return e===void 0?n=yi(a,!0):(yr(e,0,Ro),t===void 0?t=o.rounding:yr(t,0,8),a=Je(new o(a),e+1,t),n=yi(a,!0,e+1)),n};se.toFixed=function(e,t){var n,a,o=this,u=o.constructor;return e===void 0?yi(o):(yr(e,0,Ro),t===void 0?t=u.rounding:yr(t,0,8),a=Je(new u(o),e+bt(o)+1,t),n=yi(a.abs(),!1,e+bt(a)+1),o.isneg()&&!o.isZero()?"-"+n:n)};se.toInteger=se.toint=function(){var e=this,t=e.constructor;return Je(new t(e),bt(e)+1,t.rounding)};se.toNumber=function(){return+this};se.toPower=se.pow=function(e){var t,n,a,o,u,s,f=this,d=f.constructor,h=12,p=+(e=new d(e));if(!e.s)return new d(Sn);if(f=new d(f),!f.s){if(e.s<1)throw Error(Hn+"Infinity");return f}if(f.eq(Sn))return f;if(a=d.precision,e.eq(Sn))return Je(f,a);if(t=e.e,n=e.d.length-1,s=t>=n,u=f.s,s){if((n=p<0?-p:p)<=BT){for(o=new d(Sn),t=Math.ceil(a/tt+4),ot=!1;n%2&&(o=o.times(f),U2(o.d,t)),n=Lo(n/2),n!==0;)f=f.times(f),U2(f.d,t);return ot=!0,e.s<0?new d(Sn).div(o):Je(o,a)}}else if(u<0)throw Error(Hn+"NaN");return u=u<0&&e.d[Math.max(t,n)]&1?-1:1,f.s=1,ot=!1,o=e.times(hu(f,a+h)),ot=!0,o=qT(o),o.s=u,o};se.toPrecision=function(e,t){var n,a,o=this,u=o.constructor;return e===void 0?(n=bt(o),a=yi(o,n<=u.toExpNeg||n>=u.toExpPos)):(yr(e,1,Ro),t===void 0?t=u.rounding:yr(t,0,8),o=Je(new u(o),e,t),n=bt(o),a=yi(o,e<=n||n<=u.toExpNeg,e)),a};se.toSignificantDigits=se.tosd=function(e,t){var n=this,a=n.constructor;return e===void 0?(e=a.precision,t=a.rounding):(yr(e,1,Ro),t===void 0?t=a.rounding:yr(t,0,8)),Je(new a(n),e,t)};se.toString=se.valueOf=se.val=se.toJSON=se[Symbol.for("nodejs.util.inspect.custom")]=function(){var e=this,t=bt(e),n=e.constructor;return yi(e,t<=n.toExpNeg||t>=n.toExpPos)};function IT(e,t){var n,a,o,u,s,f,d,h,p=e.constructor,g=p.precision;if(!e.s||!t.s)return t.s||(t=new p(e)),ot?Je(t,g):t;if(d=e.d,h=t.d,s=e.e,o=t.e,d=d.slice(),u=s-o,u){for(u<0?(a=d,u=-u,f=h.length):(a=h,o=s,f=d.length),s=Math.ceil(g/tt),f=s>f?s+1:f+1,u>f&&(u=f,a.length=1),a.reverse();u--;)a.push(0);a.reverse()}for(f=d.length,u=h.length,f-u<0&&(u=f,a=h,h=d,d=a),n=0;u;)n=(d[--u]=d[u]+h[u]+n)/_t|0,d[u]%=_t;for(n&&(d.unshift(n),++o),f=d.length;d[--f]==0;)d.pop();return t.d=d,t.e=o,ot?Je(t,g):t}function yr(e,t,n){if(e!==~~e||e<t||e>n)throw Error(pi+e)}function hr(e){var t,n,a,o=e.length-1,u="",s=e[0];if(o>0){for(u+=s,t=1;t<o;t++)a=e[t]+"",n=tt-a.length,n&&(u+=ka(n)),u+=a;s=e[t],a=s+"",n=tt-a.length,n&&(u+=ka(n))}else if(s===0)return"0";for(;s%10===0;)s/=10;return u+s}var Gr=(function(){function e(a,o){var u,s=0,f=a.length;for(a=a.slice();f--;)u=a[f]*o+s,a[f]=u%_t|0,s=u/_t|0;return s&&a.unshift(s),a}function t(a,o,u,s){var f,d;if(u!=s)d=u>s?1:-1;else for(f=d=0;f<u;f++)if(a[f]!=o[f]){d=a[f]>o[f]?1:-1;break}return d}function n(a,o,u){for(var s=0;u--;)a[u]-=s,s=a[u]<o[u]?1:0,a[u]=s*_t+a[u]-o[u];for(;!a[0]&&a.length>1;)a.shift()}return function(a,o,u,s){var f,d,h,p,g,y,b,S,E,w,j,M,k,N,D,$,Y,Z,W=a.constructor,le=a.s==o.s?1:-1,te=a.d,ae=o.d;if(!a.s)return new W(a);if(!o.s)throw Error(Hn+"Division by zero");for(d=a.e-o.e,Y=ae.length,D=te.length,b=new W(le),S=b.d=[],h=0;ae[h]==(te[h]||0);)++h;if(ae[h]>(te[h]||0)&&--d,u==null?M=u=W.precision:s?M=u+(bt(a)-bt(o))+1:M=u,M<0)return new W(0);if(M=M/tt+2|0,h=0,Y==1)for(p=0,ae=ae[0],M++;(h<D||p)&&M--;h++)k=p*_t+(te[h]||0),S[h]=k/ae|0,p=k%ae|0;else{for(p=_t/(ae[0]+1)|0,p>1&&(ae=e(ae,p),te=e(te,p),Y=ae.length,D=te.length),N=Y,E=te.slice(0,Y),w=E.length;w<Y;)E[w++]=0;Z=ae.slice(),Z.unshift(0),$=ae[0],ae[1]>=_t/2&&++$;do p=0,f=t(ae,E,Y,w),f<0?(j=E[0],Y!=w&&(j=j*_t+(E[1]||0)),p=j/$|0,p>1?(p>=_t&&(p=_t-1),g=e(ae,p),y=g.length,w=E.length,f=t(g,E,y,w),f==1&&(p--,n(g,Y<y?Z:ae,y))):(p==0&&(f=p=1),g=ae.slice()),y=g.length,y<w&&g.unshift(0),n(E,g,w),f==-1&&(w=E.length,f=t(ae,E,Y,w),f<1&&(p++,n(E,Y<w?Z:ae,w))),w=E.length):f===0&&(p++,E=[0]),S[h++]=p,f&&E[0]?E[w++]=te[N]||0:(E=[te[N]],w=1);while((N++<D||E[0]!==void 0)&&M--)}return S[0]||S.shift(),b.e=d,Je(b,s?u+bt(b)+1:u)}})();function qT(e,t){var n,a,o,u,s,f,d=0,h=0,p=e.constructor,g=p.precision;if(bt(e)>16)throw Error(l0+bt(e));if(!e.s)return new p(Sn);for(ot=!1,f=g,s=new p(.03125);e.abs().gte(.1);)e=e.times(s),h+=5;for(a=Math.log(li(2,h))/Math.LN10*2+5|0,f+=a,n=o=u=new p(Sn),p.precision=f;;){if(o=Je(o.times(e),f),n=n.times(++d),s=u.plus(Gr(o,n,f)),hr(s.d).slice(0,f)===hr(u.d).slice(0,f)){for(;h--;)u=Je(u.times(u),f);return p.precision=g,t==null?(ot=!0,Je(u,g)):u}u=s}}function bt(e){for(var t=e.e*tt,n=e.d[0];n>=10;n/=10)t++;return t}function Bm(e,t,n){if(t>e.LN10.sd())throw ot=!0,n&&(e.precision=n),Error(Hn+"LN10 precision limit exceeded");return Je(new e(e.LN10),t)}function ka(e){for(var t="";e--;)t+="0";return t}function hu(e,t){var n,a,o,u,s,f,d,h,p,g=1,y=10,b=e,S=b.d,E=b.constructor,w=E.precision;if(b.s<1)throw Error(Hn+(b.s?"NaN":"-Infinity"));if(b.eq(Sn))return new E(0);if(t==null?(ot=!1,h=w):h=t,b.eq(10))return t==null&&(ot=!0),Bm(E,h);if(h+=y,E.precision=h,n=hr(S),a=n.charAt(0),u=bt(b),Math.abs(u)<15e14){for(;a<7&&a!=1||a==1&&n.charAt(1)>3;)b=b.times(e),n=hr(b.d),a=n.charAt(0),g++;u=bt(b),a>1?(b=new E("0."+n),u++):b=new E(a+"."+n.slice(1))}else return d=Bm(E,h+2,w).times(u+""),b=hu(new E(a+"."+n.slice(1)),h-y).plus(d),E.precision=w,t==null?(ot=!0,Je(b,w)):b;for(f=s=b=Gr(b.minus(Sn),b.plus(Sn),h),p=Je(b.times(b),h),o=3;;){if(s=Je(s.times(p),h),d=f.plus(Gr(s,new E(o),h)),hr(d.d).slice(0,h)===hr(f.d).slice(0,h))return f=f.times(2),u!==0&&(f=f.plus(Bm(E,h+2,w).times(u+""))),f=Gr(f,new E(g),h),E.precision=w,t==null?(ot=!0,Je(f,w)):f;f=d,o+=2}}function $2(e,t){var n,a,o;for((n=t.indexOf("."))>-1&&(t=t.replace(".","")),(a=t.search(/e/i))>0?(n<0&&(n=a),n+=+t.slice(a+1),t=t.substring(0,a)):n<0&&(n=t.length),a=0;t.charCodeAt(a)===48;)++a;for(o=t.length;t.charCodeAt(o-1)===48;)--o;if(t=t.slice(a,o),t){if(o-=a,n=n-a-1,e.e=Lo(n/tt),e.d=[],a=(n+1)%tt,n<0&&(a+=tt),a<o){for(a&&e.d.push(+t.slice(0,a)),o-=tt;a<o;)e.d.push(+t.slice(a,a+=tt));t=t.slice(a),a=tt-t.length}else a-=o;for(;a--;)t+="0";if(e.d.push(+t),ot&&(e.e>tf||e.e<-tf))throw Error(l0+n)}else e.s=0,e.e=0,e.d=[0];return e}function Je(e,t,n){var a,o,u,s,f,d,h,p,g=e.d;for(s=1,u=g[0];u>=10;u/=10)s++;if(a=t-s,a<0)a+=tt,o=t,h=g[p=0];else{if(p=Math.ceil((a+1)/tt),u=g.length,p>=u)return e;for(h=u=g[p],s=1;u>=10;u/=10)s++;a%=tt,o=a-tt+s}if(n!==void 0&&(u=li(10,s-o-1),f=h/u%10|0,d=t<0||g[p+1]!==void 0||h%u,d=n<4?(f||d)&&(n==0||n==(e.s<0?3:2)):f>5||f==5&&(n==4||d||n==6&&(a>0?o>0?h/li(10,s-o):0:g[p-1])%10&1||n==(e.s<0?8:7))),t<1||!g[0])return d?(u=bt(e),g.length=1,t=t-u-1,g[0]=li(10,(tt-t%tt)%tt),e.e=Lo(-t/tt)||0):(g.length=1,g[0]=e.e=e.s=0),e;if(a==0?(g.length=p,u=1,p--):(g.length=p+1,u=li(10,tt-a),g[p]=o>0?(h/li(10,s-o)%li(10,o)|0)*u:0),d)for(;;)if(p==0){(g[0]+=u)==_t&&(g[0]=1,++e.e);break}else{if(g[p]+=u,g[p]!=_t)break;g[p--]=0,u=1}for(a=g.length;g[--a]===0;)g.pop();if(ot&&(e.e>tf||e.e<-tf))throw Error(l0+bt(e));return e}function HT(e,t){var n,a,o,u,s,f,d,h,p,g,y=e.constructor,b=y.precision;if(!e.s||!t.s)return t.s?t.s=-t.s:t=new y(e),ot?Je(t,b):t;if(d=e.d,g=t.d,a=t.e,h=e.e,d=d.slice(),s=h-a,s){for(p=s<0,p?(n=d,s=-s,f=g.length):(n=g,a=h,f=d.length),o=Math.max(Math.ceil(b/tt),f)+2,s>o&&(s=o,n.length=1),n.reverse(),o=s;o--;)n.push(0);n.reverse()}else{for(o=d.length,f=g.length,p=o<f,p&&(f=o),o=0;o<f;o++)if(d[o]!=g[o]){p=d[o]<g[o];break}s=0}for(p&&(n=d,d=g,g=n,t.s=-t.s),f=d.length,o=g.length-f;o>0;--o)d[f++]=0;for(o=g.length;o>s;){if(d[--o]<g[o]){for(u=o;u&&d[--u]===0;)d[u]=_t-1;--d[u],d[o]+=_t}d[o]-=g[o]}for(;d[--f]===0;)d.pop();for(;d[0]===0;d.shift())--a;return d[0]?(t.d=d,t.e=a,ot?Je(t,b):t):new y(0)}function yi(e,t,n){var a,o=bt(e),u=hr(e.d),s=u.length;return t?(n&&(a=n-s)>0?u=u.charAt(0)+"."+u.slice(1)+ka(a):s>1&&(u=u.charAt(0)+"."+u.slice(1)),u=u+(o<0?"e":"e+")+o):o<0?(u="0."+ka(-o-1)+u,n&&(a=n-s)>0&&(u+=ka(a))):o>=s?(u+=ka(o+1-s),n&&(a=n-o-1)>0&&(u=u+"."+ka(a))):((a=o+1)<s&&(u=u.slice(0,a)+"."+u.slice(a)),n&&(a=n-s)>0&&(o+1===s&&(u+="."),u+=ka(a))),e.s<0?"-"+u:u}function U2(e,t){if(e.length>t)return e.length=t,!0}function YT(e){var t,n,a;function o(u){var s=this;if(!(s instanceof o))return new o(u);if(s.constructor=o,u instanceof o){s.s=u.s,s.e=u.e,s.d=(u=u.d)?u.slice():u;return}if(typeof u=="number"){if(u*0!==0)throw Error(pi+u);if(u>0)s.s=1;else if(u<0)u=-u,s.s=-1;else{s.s=0,s.e=0,s.d=[0];return}if(u===~~u&&u<1e7){s.e=0,s.d=[u];return}return $2(s,u.toString())}else if(typeof u!="string")throw Error(pi+u);if(u.charCodeAt(0)===45?(u=u.slice(1),s.s=-1):s.s=1,gL.test(u))$2(s,u);else throw Error(pi+u)}if(o.prototype=se,o.ROUND_UP=0,o.ROUND_DOWN=1,o.ROUND_CEIL=2,o.ROUND_FLOOR=3,o.ROUND_HALF_UP=4,o.ROUND_HALF_DOWN=5,o.ROUND_HALF_EVEN=6,o.ROUND_HALF_CEIL=7,o.ROUND_HALF_FLOOR=8,o.clone=YT,o.config=o.set=vL,e===void 0&&(e={}),e)for(a=["precision","rounding","toExpNeg","toExpPos","LN10"],t=0;t<a.length;)e.hasOwnProperty(n=a[t++])||(e[n]=this[n]);return o.config(e),o}function vL(e){if(!e||typeof e!="object")throw Error(Hn+"Object expected");var t,n,a,o=["precision",1,Ro,"rounding",0,8,"toExpNeg",-1/0,0,"toExpPos",0,1/0];for(t=0;t<o.length;t+=3)if((a=e[n=o[t]])!==void 0)if(Lo(a)===a&&a>=o[t+1]&&a<=o[t+2])this[n]=a;else throw Error(pi+n+": "+a);if((a=e[n="LN10"])!==void 0)if(a==Math.LN10)this[n]=new this(a);else throw Error(pi+n+": "+a);return this}var u0=YT(mL);Sn=new u0(1);const Ve=u0;var yL=e=>e,GT={},KT=e=>e===GT,B2=e=>function t(){return arguments.length===0||arguments.length===1&&KT(arguments.length<=0?void 0:arguments[0])?t:e(...arguments)},XT=(e,t)=>e===1?t:B2(function(){for(var n=arguments.length,a=new Array(n),o=0;o<n;o++)a[o]=arguments[o];var u=a.filter(s=>s!==GT).length;return u>=e?t(...a):XT(e-u,B2(function(){for(var s=arguments.length,f=new Array(s),d=0;d<s;d++)f[d]=arguments[d];var h=a.map(p=>KT(p)?f.shift():p);return t(...h,...f)}))}),If=e=>XT(e.length,e),Ng=(e,t)=>{for(var n=[],a=e;a<t;++a)n[a-e]=a;return n},bL=If((e,t)=>Array.isArray(t)?t.map(e):Object.keys(t).map(n=>t[n]).map(e)),xL=function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];if(!n.length)return yL;var o=n.reverse(),u=o[0],s=o.slice(1);return function(){return s.reduce((f,d)=>d(f),u(...arguments))}},Rg=e=>Array.isArray(e)?e.reverse():e.split("").reverse().join(""),VT=e=>{var t=null,n=null;return function(){for(var a=arguments.length,o=new Array(a),u=0;u<a;u++)o[u]=arguments[u];return t&&o.every((s,f)=>{var d;return s===((d=t)===null||d===void 0?void 0:d[f])})||(t=o,n=e(...o)),n}};function ZT(e){var t;return e===0?t=1:t=Math.floor(new Ve(e).abs().log(10).toNumber())+1,t}function QT(e,t,n){for(var a=new Ve(e),o=0,u=[];a.lt(t)&&o<1e5;)u.push(a.toNumber()),a=a.add(n),o++;return u}If((e,t,n)=>{var a=+e,o=+t;return a+n*(o-a)});If((e,t,n)=>{var a=t-+e;return a=a||1/0,(n-e)/a});If((e,t,n)=>{var a=t-+e;return a=a||1/0,Math.max(0,Math.min(1,(n-e)/a))});var FT=e=>{var[t,n]=e,[a,o]=[t,n];return t>n&&([a,o]=[n,t]),[a,o]},WT=(e,t,n)=>{if(e.lte(0))return new Ve(0);var a=ZT(e.toNumber()),o=new Ve(10).pow(a),u=e.div(o),s=a!==1?.05:.1,f=new Ve(Math.ceil(u.div(s).toNumber())).add(n).mul(s),d=f.mul(o);return t?new Ve(d.toNumber()):new Ve(Math.ceil(d.toNumber()))},wL=(e,t,n)=>{var a=new Ve(1),o=new Ve(e);if(!o.isint()&&n){var u=Math.abs(e);u<1?(a=new Ve(10).pow(ZT(e)-1),o=new Ve(Math.floor(o.div(a).toNumber())).mul(a)):u>1&&(o=new Ve(Math.floor(e)))}else e===0?o=new Ve(Math.floor((t-1)/2)):n||(o=new Ve(Math.floor(e)));var s=Math.floor((t-1)/2),f=xL(bL(d=>o.add(new Ve(d-s).mul(a)).toNumber()),Ng);return f(0,t)},JT=function(t,n,a,o){var u=arguments.length>4&&arguments[4]!==void 0?arguments[4]:0;if(!Number.isFinite((n-t)/(a-1)))return{step:new Ve(0),tickMin:new Ve(0),tickMax:new Ve(0)};var s=WT(new Ve(n).sub(t).div(a-1),o,u),f;t<=0&&n>=0?f=new Ve(0):(f=new Ve(t).add(n).div(2),f=f.sub(new Ve(f).mod(s)));var d=Math.ceil(f.sub(t).div(s).toNumber()),h=Math.ceil(new Ve(n).sub(f).div(s).toNumber()),p=d+h+1;return p>a?JT(t,n,a,o,u+1):(p<a&&(h=n>0?h+(a-p):h,d=n>0?d:d+(a-p)),{step:s,tickMin:f.sub(new Ve(d).mul(s)),tickMax:f.add(new Ve(h).mul(s))})};function SL(e){var[t,n]=e,a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:6,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,u=Math.max(a,2),[s,f]=FT([t,n]);if(s===-1/0||f===1/0){var d=f===1/0?[s,...Ng(0,a-1).map(()=>1/0)]:[...Ng(0,a-1).map(()=>-1/0),f];return t>n?Rg(d):d}if(s===f)return wL(s,a,o);var{step:h,tickMin:p,tickMax:g}=JT(s,f,u,o,0),y=QT(p,g.add(new Ve(.1).mul(h)),h);return t>n?Rg(y):y}function EL(e,t){var[n,a]=e,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,[u,s]=FT([n,a]);if(u===-1/0||s===1/0)return[n,a];if(u===s)return[u];var f=Math.max(t,2),d=WT(new Ve(s).sub(u).div(f-1),o,0),h=[...QT(new Ve(u),new Ve(s),d),s];return o===!1&&(h=h.map(p=>Math.round(p))),n>a?Rg(h):h}var AL=VT(SL),OL=VT(EL),TL=e=>e.rootProps.barCategoryGap,qf=e=>e.rootProps.stackOffset,c0=e=>e.options.chartName,s0=e=>e.rootProps.syncId,ej=e=>e.rootProps.syncMethod,f0=e=>e.options.eventEmitter,$r={allowDuplicatedCategory:!0,angleAxisId:0,reversed:!1,scale:"auto",tick:!0,type:"category"},xn={allowDataOverflow:!1,allowDuplicatedCategory:!0,radiusAxisId:0,scale:"auto",tick:!0,tickCount:5,type:"number"},Hf=(e,t)=>{if(!(!e||!t))return e!=null&&e.reversed?[t[1],t[0]]:t},jL={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:!1,dataKey:void 0,domain:void 0,id:$r.angleAxisId,includeHidden:!1,name:void 0,reversed:$r.reversed,scale:$r.scale,tick:$r.tick,tickCount:void 0,ticks:void 0,type:$r.type,unit:void 0},CL={allowDataOverflow:xn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:xn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:xn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:xn.scale,tick:xn.tick,tickCount:xn.tickCount,ticks:void 0,type:xn.type,unit:void 0},ML={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:$r.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:$r.angleAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:$r.scale,tick:$r.tick,tickCount:void 0,ticks:void 0,type:"number",unit:void 0},kL={allowDataOverflow:xn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:xn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:xn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:xn.scale,tick:xn.tick,tickCount:xn.tickCount,ticks:void 0,type:"category",unit:void 0},d0=(e,t)=>e.polarAxis.angleAxis[t]!=null?e.polarAxis.angleAxis[t]:e.layout.layoutType==="radial"?ML:jL,h0=(e,t)=>e.polarAxis.radiusAxis[t]!=null?e.polarAxis.radiusAxis[t]:e.layout.layoutType==="radial"?kL:CL,Yf=e=>e.polarOptions,p0=G([Jr,ea,It],v8),tj=G([Yf,p0],(e,t)=>{if(e!=null)return Ra(e.innerRadius,t,0)}),nj=G([Yf,p0],(e,t)=>{if(e!=null)return Ra(e.outerRadius,t,t*.8)}),_L=e=>{if(e==null)return[0,0];var{startAngle:t,endAngle:n}=e;return[t,n]},rj=G([Yf],_L);G([d0,rj],Hf);var aj=G([p0,tj,nj],(e,t,n)=>{if(!(e==null||t==null||n==null))return[t,n]});G([h0,aj],Hf);var ij=G([rt,Yf,tj,nj,Jr,ea],(e,t,n,a,o,u)=>{if(!(e!=="centric"&&e!=="radial"||t==null||n==null||a==null)){var{cx:s,cy:f,startAngle:d,endAngle:h}=t;return{cx:Ra(s,o,o/2),cy:Ra(f,u,u/2),innerRadius:n,outerRadius:a,startAngle:d,endAngle:h,clockWise:!1}}}),At=(e,t)=>t,Gf=(e,t,n)=>n;function oj(e){return e?.id}var Ot=e=>{var t=rt(e);return t==="horizontal"?"xAxis":t==="vertical"?"yAxis":t==="centric"?"angleAxis":"radiusAxis"},$o=e=>e.tooltip.settings.axisId,Tt=e=>{var t=Ot(e),n=$o(e);return Ou(e,t,n)},lj=G([Tt],e=>e?.dataKey);function uj(e,t,n){var{chartData:a=[]}=t,{allowDuplicatedCategory:o,dataKey:u}=n,s=new Map;return e.forEach(f=>{var d,h=(d=f.data)!==null&&d!==void 0?d:a;if(!(h==null||h.length===0)){var p=oj(f);h.forEach((g,y)=>{var b=u==null||o?y:String(Jt(g,u,null)),S=Jt(g,f.dataKey,0),E;s.has(b)?E=s.get(b):E={},Object.assign(E,{[p]:S}),s.set(b,E)})}}),Array.from(s.values())}function m0(e){return e.stackId!=null&&e.dataKey!=null}var Kf=(e,t)=>e===t?!0:e==null||t==null?!1:e[0]===t[0]&&e[1]===t[1];function Xf(e,t){return Array.isArray(e)&&Array.isArray(t)&&e.length===0&&t.length===0?!0:e===t}function I2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function nf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?I2(Object(n),!0).forEach(function(a){DL(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):I2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function DL(e,t,n){return(t=zL(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function zL(e){var t=PL(e,"string");return typeof t=="symbol"?t:t+""}function PL(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Lg=[0,"auto"],yn={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:void 0,height:30,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"bottom",padding:{left:0,right:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"category",unit:void 0},cj=(e,t)=>e.cartesianAxis.xAxis[t],na=(e,t)=>{var n=cj(e,t);return n??yn},bn={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:Lg,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"left",padding:{top:0,bottom:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"number",unit:void 0,width:xu},sj=(e,t)=>e.cartesianAxis.yAxis[t],ra=(e,t)=>{var n=sj(e,t);return n??bn},NL={domain:[0,"auto"],includeHidden:!1,reversed:!1,allowDataOverflow:!1,allowDuplicatedCategory:!1,dataKey:void 0,id:0,name:"",range:[64,64],scale:"auto",type:"number",unit:""},g0=(e,t)=>{var n=e.cartesianAxis.zAxis[t];return n??NL},en=(e,t,n)=>{switch(t){case"xAxis":return na(e,n);case"yAxis":return ra(e,n);case"zAxis":return g0(e,n);case"angleAxis":return d0(e,n);case"radiusAxis":return h0(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},RL=(e,t,n)=>{switch(t){case"xAxis":return na(e,n);case"yAxis":return ra(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},Ou=(e,t,n)=>{switch(t){case"xAxis":return na(e,n);case"yAxis":return ra(e,n);case"angleAxis":return d0(e,n);case"radiusAxis":return h0(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},fj=e=>e.graphicalItems.cartesianItems.some(t=>t.type==="bar")||e.graphicalItems.polarItems.some(t=>t.type==="radialBar");function dj(e,t){return n=>{switch(e){case"xAxis":return"xAxisId"in n&&n.xAxisId===t;case"yAxis":return"yAxisId"in n&&n.yAxisId===t;case"zAxis":return"zAxisId"in n&&n.zAxisId===t;case"angleAxis":return"angleAxisId"in n&&n.angleAxisId===t;case"radiusAxis":return"radiusAxisId"in n&&n.radiusAxisId===t;default:return!1}}}var hj=e=>e.graphicalItems.cartesianItems,LL=G([At,Gf],dj),pj=(e,t,n)=>e.filter(n).filter(a=>t?.includeHidden===!0?!0:!a.hide),Tu=G([hj,en,LL],pj,{memoizeOptions:{resultEqualityCheck:Xf}}),mj=G([Tu],e=>e.filter(t=>t.type==="area"||t.type==="bar").filter(m0)),gj=e=>e.filter(t=>!("stackId"in t)||t.stackId===void 0),$L=G([Tu],gj),vj=e=>e.map(t=>t.data).filter(Boolean).flat(1),UL=G([Tu],vj,{memoizeOptions:{resultEqualityCheck:Xf}}),yj=(e,t)=>{var{chartData:n=[],dataStartIndex:a,dataEndIndex:o}=t;return e.length>0?e:n.slice(a,o+1)},v0=G([UL,o0],yj),bj=(e,t,n)=>t?.dataKey!=null?e.map(a=>({value:Jt(a,t.dataKey)})):n.length>0?n.map(a=>a.dataKey).flatMap(a=>e.map(o=>({value:Jt(o,a)}))):e.map(a=>({value:a})),Vf=G([v0,en,Tu],bj);function xj(e,t){switch(e){case"xAxis":return t.direction==="x";case"yAxis":return t.direction==="y";default:return!1}}function js(e){if(vr(e)||e instanceof Date){var t=Number(e);if(sn(t))return t}}function q2(e){if(Array.isArray(e)){var t=[js(e[0]),js(e[1])];return vi(t)?t:void 0}var n=js(e);if(n!=null)return[n,n]}function Uo(e){return e.map(js).filter(JN)}function BL(e,t,n){return!n||typeof t!="number"||ar(t)?[]:n.length?Uo(n.flatMap(a=>{var o=Jt(e,a.dataKey),u,s;if(Array.isArray(o)?[u,s]=o:u=s=o,!(!sn(u)||!sn(s)))return[t-u,t+s]})):[]}var IL=G([mj,o0,Tt],uj),wj=(e,t,n)=>{var a={},o=t.reduce((u,s)=>(s.stackId==null||(u[s.stackId]==null&&(u[s.stackId]=[]),u[s.stackId].push(s)),u),a);return Object.fromEntries(Object.entries(o).map(u=>{var[s,f]=u,d=f.map(oj);return[s,{stackedData:D8(e,d,n),graphicalItems:f}]}))},qL=G([IL,mj,qf],wj),Sj=(e,t,n,a)=>{var{dataStartIndex:o,dataEndIndex:u}=t;if(a==null&&n!=="zAxis"){var s=N8(e,o,u);if(!(s!=null&&s[0]===0&&s[1]===0))return s}},HL=G([en],e=>e.allowDataOverflow),y0=e=>{var t;if(e==null||!("domain"in e))return Lg;if(e.domain!=null)return e.domain;if(e.ticks!=null){if(e.type==="number"){var n=Uo(e.ticks);return[Math.min(...n),Math.max(...n)]}if(e.type==="category")return e.ticks.map(String)}return(t=e?.domain)!==null&&t!==void 0?t:Lg},Ej=G([en],y0),Aj=G([Ej,HL],UT),YL=G([qL,Ia,At,Aj],Sj,{memoizeOptions:{resultEqualityCheck:Kf}}),b0=e=>e.errorBars,GL=(e,t,n)=>e.flatMap(a=>t[a.id]).filter(Boolean).filter(a=>xj(n,a)),rf=function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];var o=n.filter(Boolean);if(o.length!==0){var u=o.flat(),s=Math.min(...u),f=Math.max(...u);return[s,f]}},Oj=(e,t,n,a,o)=>{var u,s;if(n.length>0&&e.forEach(f=>{n.forEach(d=>{var h,p,g=(h=a[d.id])===null||h===void 0?void 0:h.filter(j=>xj(o,j)),y=Jt(f,(p=t.dataKey)!==null&&p!==void 0?p:d.dataKey),b=BL(f,y,g);if(b.length>=2){var S=Math.min(...b),E=Math.max(...b);(u==null||S<u)&&(u=S),(s==null||E>s)&&(s=E)}var w=q2(y);w!=null&&(u=u==null?w[0]:Math.min(u,w[0]),s=s==null?w[1]:Math.max(s,w[1]))})}),t?.dataKey!=null&&e.forEach(f=>{var d=q2(Jt(f,t.dataKey));d!=null&&(u=u==null?d[0]:Math.min(u,d[0]),s=s==null?d[1]:Math.max(s,d[1]))}),sn(u)&&sn(s))return[u,s]},KL=G([v0,en,$L,b0,At],Oj,{memoizeOptions:{resultEqualityCheck:Kf}});function XL(e){var{value:t}=e;if(vr(t)||t instanceof Date)return t}var VL=(e,t,n)=>{var a=e.map(XL).filter(o=>o!=null);return n&&(t.dataKey==null||t.allowDuplicatedCategory&&QA(a))?aT(0,e.length):t.allowDuplicatedCategory?a:Array.from(new Set(a))},Tj=e=>e.referenceElements.dots,Bo=(e,t,n)=>e.filter(a=>a.ifOverflow==="extendDomain").filter(a=>t==="xAxis"?a.xAxisId===n:a.yAxisId===n),ZL=G([Tj,At,Gf],Bo),jj=e=>e.referenceElements.areas,QL=G([jj,At,Gf],Bo),Cj=e=>e.referenceElements.lines,FL=G([Cj,At,Gf],Bo),Mj=(e,t)=>{var n=Uo(e.map(a=>t==="xAxis"?a.x:a.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},WL=G(ZL,At,Mj),kj=(e,t)=>{var n=Uo(e.flatMap(a=>[t==="xAxis"?a.x1:a.y1,t==="xAxis"?a.x2:a.y2]));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},JL=G([QL,At],kj),_j=(e,t)=>{var n=Uo(e.map(a=>t==="xAxis"?a.x:a.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},e9=G(FL,At,_j),t9=G(WL,e9,JL,(e,t,n)=>rf(e,n,t)),Dj=(e,t,n,a,o,u,s,f)=>{if(n!=null)return n;var d=s==="vertical"&&f==="xAxis"||s==="horizontal"&&f==="yAxis",h=d?rf(a,u,o):rf(u,o);return pL(t,h,e.allowDataOverflow)},n9=G([en,Ej,Aj,YL,KL,t9,rt,At],Dj,{memoizeOptions:{resultEqualityCheck:Kf}}),r9=[0,1],zj=(e,t,n,a,o,u,s)=>{if(!((e==null||n==null||n.length===0)&&s===void 0)){var{dataKey:f,type:d}=e,h=$a(t,u);return h&&f==null?aT(0,n.length):d==="category"?VL(a,e,h):o==="expand"?r9:s}},x0=G([en,rt,v0,Vf,qf,At,n9],zj),Pj=(e,t,n,a,o)=>{if(e!=null){var{scale:u,type:s}=e;if(u==="auto")return t==="radial"&&o==="radiusAxis"?"band":t==="radial"&&o==="angleAxis"?"linear":s==="category"&&a&&(a.indexOf("LineChart")>=0||a.indexOf("AreaChart")>=0||a.indexOf("ComposedChart")>=0&&!n)?"point":s==="category"?"band":"linear";if(typeof u=="string"){var f="scale".concat(Av(u));return f in eu?f:"point"}}},ju=G([en,rt,fj,c0,At],Pj);function a9(e){if(e!=null){if(e in eu)return eu[e]();var t="scale".concat(Av(e));if(t in eu)return eu[t]()}}function w0(e,t,n,a){if(!(n==null||a==null)){if(typeof e.scale=="function")return e.scale.copy().domain(n).range(a);var o=a9(t);if(o!=null){var u=o.domain(n).range(a);return C8(u),u}}}var Nj=(e,t,n)=>{var a=y0(t);if(!(n!=="auto"&&n!=="linear")){if(t!=null&&t.tickCount&&Array.isArray(a)&&(a[0]==="auto"||a[1]==="auto")&&vi(e))return AL(e,t.tickCount,t.allowDecimals);if(t!=null&&t.tickCount&&t.type==="number"&&vi(e))return OL(e,t.tickCount,t.allowDecimals)}},S0=G([x0,Ou,ju],Nj),Rj=(e,t,n,a)=>{if(a!=="angleAxis"&&e?.type==="number"&&vi(t)&&Array.isArray(n)&&n.length>0){var o=t[0],u=n[0],s=t[1],f=n[n.length-1];return[Math.min(o,u),Math.max(s,f)]}return t},i9=G([en,x0,S0,At],Rj),o9=G(Vf,en,(e,t)=>{if(!(!t||t.type!=="number")){var n=1/0,a=Array.from(Uo(e.map(f=>f.value))).sort((f,d)=>f-d);if(a.length<2)return 1/0;var o=a[a.length-1]-a[0];if(o===0)return 1/0;for(var u=0;u<a.length-1;u++){var s=a[u+1]-a[u];n=Math.min(n,s)}return n/o}}),Lj=G(o9,rt,TL,It,(e,t,n,a)=>a,(e,t,n,a,o)=>{if(!sn(e))return 0;var u=t==="vertical"?a.height:a.width;if(o==="gap")return e*u/2;if(o==="no-gap"){var s=Ra(n,e*u),f=e*u/2;return f-s-(f-s)/u*s}return 0}),l9=(e,t)=>{var n=na(e,t);return n==null||typeof n.padding!="string"?0:Lj(e,"xAxis",t,n.padding)},u9=(e,t)=>{var n=ra(e,t);return n==null||typeof n.padding!="string"?0:Lj(e,"yAxis",t,n.padding)},c9=G(na,l9,(e,t)=>{var n,a;if(e==null)return{left:0,right:0};var{padding:o}=e;return typeof o=="string"?{left:t,right:t}:{left:((n=o.left)!==null&&n!==void 0?n:0)+t,right:((a=o.right)!==null&&a!==void 0?a:0)+t}}),s9=G(ra,u9,(e,t)=>{var n,a;if(e==null)return{top:0,bottom:0};var{padding:o}=e;return typeof o=="string"?{top:t,bottom:t}:{top:((n=o.top)!==null&&n!==void 0?n:0)+t,bottom:((a=o.bottom)!==null&&a!==void 0?a:0)+t}}),f9=G([It,c9,Df,_f,(e,t,n)=>n],(e,t,n,a,o)=>{var{padding:u}=a;return o?[u.left,n.width-u.right]:[e.left+t.left,e.left+e.width-t.right]}),d9=G([It,rt,s9,Df,_f,(e,t,n)=>n],(e,t,n,a,o,u)=>{var{padding:s}=o;return u?[a.height-s.bottom,s.top]:t==="horizontal"?[e.top+e.height-n.bottom,e.top+n.top]:[e.top+n.top,e.top+e.height-n.bottom]}),Cu=(e,t,n,a)=>{var o;switch(t){case"xAxis":return f9(e,n,a);case"yAxis":return d9(e,n,a);case"zAxis":return(o=g0(e,n))===null||o===void 0?void 0:o.range;case"angleAxis":return rj(e);case"radiusAxis":return aj(e,n);default:return}},$j=G([en,Cu],Hf),Io=G([en,ju,i9,$j],w0);G([Tu,b0,At],GL);function Uj(e,t){return e.id<t.id?-1:e.id>t.id?1:0}var Zf=(e,t)=>t,Qf=(e,t,n)=>n,h9=G(Mf,Zf,Qf,(e,t,n)=>e.filter(a=>a.orientation===t).filter(a=>a.mirror===n).sort(Uj)),p9=G(kf,Zf,Qf,(e,t,n)=>e.filter(a=>a.orientation===t).filter(a=>a.mirror===n).sort(Uj)),Bj=(e,t)=>({width:e.width,height:t.height}),m9=(e,t)=>{var n=typeof t.width=="number"?t.width:xu;return{width:n,height:e.height}},g9=G(It,na,Bj),v9=(e,t,n)=>{switch(t){case"top":return e.top;case"bottom":return n-e.bottom;default:return 0}},y9=(e,t,n)=>{switch(t){case"left":return e.left;case"right":return n-e.right;default:return 0}},b9=G(ea,It,h9,Zf,Qf,(e,t,n,a,o)=>{var u={},s;return n.forEach(f=>{var d=Bj(t,f);s==null&&(s=v9(t,a,e));var h=a==="top"&&!o||a==="bottom"&&o;u[f.id]=s-Number(h)*d.height,s+=(h?-1:1)*d.height}),u}),x9=G(Jr,It,p9,Zf,Qf,(e,t,n,a,o)=>{var u={},s;return n.forEach(f=>{var d=m9(t,f);s==null&&(s=y9(t,a,e));var h=a==="left"&&!o||a==="right"&&o;u[f.id]=s-Number(h)*d.width,s+=(h?-1:1)*d.width}),u}),w9=(e,t)=>{var n=na(e,t);if(n!=null)return b9(e,n.orientation,n.mirror)},S9=G([It,na,w9,(e,t)=>t],(e,t,n,a)=>{if(t!=null){var o=n?.[a];return o==null?{x:e.left,y:0}:{x:e.left,y:o}}}),E9=(e,t)=>{var n=ra(e,t);if(n!=null)return x9(e,n.orientation,n.mirror)},A9=G([It,ra,E9,(e,t)=>t],(e,t,n,a)=>{if(t!=null){var o=n?.[a];return o==null?{x:0,y:e.top}:{x:o,y:e.top}}}),O9=G(It,ra,(e,t)=>{var n=typeof t.width=="number"?t.width:xu;return{width:n,height:e.height}}),Ij=(e,t,n,a)=>{if(n!=null){var{allowDuplicatedCategory:o,type:u,dataKey:s}=n,f=$a(e,a),d=t.map(h=>h.value);if(s&&f&&u==="category"&&o&&QA(d))return d}},E0=G([rt,Vf,en,At],Ij),qj=(e,t,n,a)=>{if(!(n==null||n.dataKey==null)){var{type:o,scale:u}=n,s=$a(e,a);if(s&&(o==="number"||u!=="auto"))return t.map(f=>f.value)}},A0=G([rt,Vf,Ou,At],qj),H2=G([rt,RL,ju,Io,E0,A0,Cu,S0,At],(e,t,n,a,o,u,s,f,d)=>{if(t==null)return null;var h=$a(e,d);return{angle:t.angle,interval:t.interval,minTickGap:t.minTickGap,orientation:t.orientation,tick:t.tick,tickCount:t.tickCount,tickFormatter:t.tickFormatter,ticks:t.ticks,type:t.type,unit:t.unit,axisType:d,categoricalDomain:u,duplicateDomain:o,isCategorical:h,niceTicks:f,range:s,realScaleType:n,scale:a}}),T9=(e,t,n,a,o,u,s,f,d)=>{if(!(t==null||a==null)){var h=$a(e,d),{type:p,ticks:g,tickCount:y}=t,b=n==="scaleBand"&&typeof a.bandwidth=="function"?a.bandwidth()/2:2,S=p==="category"&&a.bandwidth?a.bandwidth()/b:0;S=d==="angleAxis"&&u!=null&&u.length>=2?Un(u[0]-u[1])*2*S:S;var E=g||o;if(E){var w=E.map((j,M)=>{var k=s?s.indexOf(j):j;return{index:M,coordinate:a(k)+S,value:j,offset:S}});return w.filter(j=>!ar(j.coordinate))}return h&&f?f.map((j,M)=>({coordinate:a(j)+S,value:j,index:M,offset:S})):a.ticks?a.ticks(y).map(j=>({coordinate:a(j)+S,value:j,offset:S})):a.domain().map((j,M)=>({coordinate:a(j)+S,value:s?s[j]:j,index:M,offset:S}))}},Hj=G([rt,Ou,ju,Io,S0,Cu,E0,A0,At],T9),j9=(e,t,n,a,o,u,s)=>{if(!(t==null||n==null||a==null||a[0]===a[1])){var f=$a(e,s),{tickCount:d}=t,h=0;return h=s==="angleAxis"&&a?.length>=2?Un(a[0]-a[1])*2*h:h,f&&u?u.map((p,g)=>({coordinate:n(p)+h,value:p,index:g,offset:h})):n.ticks?n.ticks(d).map(p=>({coordinate:n(p)+h,value:p,offset:h})):n.domain().map((p,g)=>({coordinate:n(p)+h,value:o?o[p]:p,index:g,offset:h}))}},Yj=G([rt,Ou,Io,Cu,E0,A0,At],j9),Gj=G(en,Io,(e,t)=>{if(!(e==null||t==null))return nf(nf({},e),{},{scale:t})}),C9=G([en,ju,x0,$j],w0);G((e,t,n)=>g0(e,n),C9,(e,t)=>{if(!(e==null||t==null))return nf(nf({},e),{},{scale:t})});var M9=G([rt,Mf,kf],(e,t,n)=>{switch(e){case"horizontal":return t.some(a=>a.reversed)?"right-to-left":"left-to-right";case"vertical":return n.some(a=>a.reversed)?"bottom-to-top":"top-to-bottom";case"centric":case"radial":return"left-to-right";default:return}}),Kj=e=>e.options.defaultTooltipEventType,Xj=e=>e.options.validateTooltipEventTypes;function Vj(e,t,n){if(e==null)return t;var a=e?"axis":"item";return n==null?t:n.includes(a)?a:t}function O0(e,t){var n=Kj(e),a=Xj(e);return Vj(t,n,a)}function k9(e){return ge(t=>O0(t,e))}var Zj=(e,t)=>{var n,a=Number(t);if(!(ar(a)||t==null))return a>=0?e==null||(n=e[a])===null||n===void 0?void 0:n.value:void 0},_9=e=>e.tooltip.settings,Da={active:!1,index:null,dataKey:void 0,coordinate:void 0},D9={itemInteraction:{click:Da,hover:Da},axisInteraction:{click:Da,hover:Da},keyboardInteraction:Da,syncInteraction:{active:!1,index:null,dataKey:void 0,label:void 0,coordinate:void 0,sourceViewBox:void 0},tooltipItemPayloads:[],settings:{shared:void 0,trigger:"hover",axisId:0,active:!1,defaultIndex:void 0}},Qj=On({name:"tooltip",initialState:D9,reducers:{addTooltipEntrySettings:{reducer(e,t){e.tooltipItemPayloads.push(t.payload)},prepare:Ft()},removeTooltipEntrySettings:{reducer(e,t){var n=Yr(e).tooltipItemPayloads.indexOf(t.payload);n>-1&&e.tooltipItemPayloads.splice(n,1)},prepare:Ft()},setTooltipSettingsState(e,t){e.settings=t.payload},setActiveMouseOverItemIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.itemInteraction.hover.active=!0,e.itemInteraction.hover.index=t.payload.activeIndex,e.itemInteraction.hover.dataKey=t.payload.activeDataKey,e.itemInteraction.hover.coordinate=t.payload.activeCoordinate},mouseLeaveChart(e){e.itemInteraction.hover.active=!1,e.axisInteraction.hover.active=!1},mouseLeaveItem(e){e.itemInteraction.hover.active=!1},setActiveClickItemIndex(e,t){e.syncInteraction.active=!1,e.itemInteraction.click.active=!0,e.keyboardInteraction.active=!1,e.itemInteraction.click.index=t.payload.activeIndex,e.itemInteraction.click.dataKey=t.payload.activeDataKey,e.itemInteraction.click.coordinate=t.payload.activeCoordinate},setMouseOverAxisIndex(e,t){e.syncInteraction.active=!1,e.axisInteraction.hover.active=!0,e.keyboardInteraction.active=!1,e.axisInteraction.hover.index=t.payload.activeIndex,e.axisInteraction.hover.dataKey=t.payload.activeDataKey,e.axisInteraction.hover.coordinate=t.payload.activeCoordinate},setMouseClickAxisIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.axisInteraction.click.active=!0,e.axisInteraction.click.index=t.payload.activeIndex,e.axisInteraction.click.dataKey=t.payload.activeDataKey,e.axisInteraction.click.coordinate=t.payload.activeCoordinate},setSyncInteraction(e,t){e.syncInteraction=t.payload},setKeyboardInteraction(e,t){e.keyboardInteraction.active=t.payload.active,e.keyboardInteraction.index=t.payload.activeIndex,e.keyboardInteraction.coordinate=t.payload.activeCoordinate,e.keyboardInteraction.dataKey=t.payload.activeDataKey}}}),{addTooltipEntrySettings:z9,removeTooltipEntrySettings:P9,setTooltipSettingsState:N9,setActiveMouseOverItemIndex:R9,mouseLeaveItem:QG,mouseLeaveChart:Fj,setActiveClickItemIndex:FG,setMouseOverAxisIndex:Wj,setMouseClickAxisIndex:L9,setSyncInteraction:$g,setKeyboardInteraction:Ug}=Qj.actions,$9=Qj.reducer;function Y2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function fs(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Y2(Object(n),!0).forEach(function(a){U9(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Y2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function U9(e,t,n){return(t=B9(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function B9(e){var t=I9(e,"string");return typeof t=="symbol"?t:t+""}function I9(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function q9(e,t,n){return t==="axis"?n==="click"?e.axisInteraction.click:e.axisInteraction.hover:n==="click"?e.itemInteraction.click:e.itemInteraction.hover}function H9(e){return e.index!=null}var Jj=(e,t,n,a)=>{if(t==null)return Da;var o=q9(e,t,n);if(o==null)return Da;if(o.active)return o;if(e.keyboardInteraction.active)return e.keyboardInteraction;if(e.syncInteraction.active&&e.syncInteraction.index!=null)return e.syncInteraction;var u=e.settings.active===!0;if(H9(o)){if(u)return fs(fs({},o),{},{active:!0})}else if(a!=null)return{active:!0,coordinate:void 0,dataKey:void 0,index:a};return fs(fs({},Da),{},{coordinate:o.coordinate})},T0=(e,t)=>{var n=e?.index;if(n==null)return null;var a=Number(n);if(!sn(a))return n;var o=0,u=1/0;return t.length>0&&(u=t.length-1),String(Math.max(o,Math.min(a,u)))},eC=(e,t,n,a,o,u,s,f)=>{if(!(u==null||f==null)){var d=s[0],h=d==null?void 0:f(d.positions,u);if(h!=null)return h;var p=o?.[Number(u)];if(p)switch(n){case"horizontal":return{x:p.coordinate,y:(a.top+t)/2};default:return{x:(a.left+e)/2,y:p.coordinate}}}},tC=(e,t,n,a)=>{if(t==="axis")return e.tooltipItemPayloads;if(e.tooltipItemPayloads.length===0)return[];var o;return n==="hover"?o=e.itemInteraction.hover.dataKey:o=e.itemInteraction.click.dataKey,o==null&&a!=null?[e.tooltipItemPayloads[0]]:e.tooltipItemPayloads.filter(u=>{var s;return((s=u.settings)===null||s===void 0?void 0:s.dataKey)===o})},Mu=e=>e.options.tooltipPayloadSearcher,qo=e=>e.tooltip;function G2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function K2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?G2(Object(n),!0).forEach(function(a){Y9(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):G2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function Y9(e,t,n){return(t=G9(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function G9(e){var t=K9(e,"string");return typeof t=="symbol"?t:t+""}function K9(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function X9(e,t){return e??t}var nC=(e,t,n,a,o,u,s)=>{if(!(t==null||u==null)){var{chartData:f,computedData:d,dataStartIndex:h,dataEndIndex:p}=n,g=[];return e.reduce((y,b)=>{var S,{dataDefinedOnItem:E,settings:w}=b,j=X9(E,f),M=Array.isArray(j)?RO(j,h,p):j,k=(S=w?.dataKey)!==null&&S!==void 0?S:a,N=w?.nameKey,D;if(a&&Array.isArray(M)&&!Array.isArray(M[0])&&s==="axis"?D=FA(M,a,o):D=u(M,t,d,N),Array.isArray(D))D.forEach(Y=>{var Z=K2(K2({},w),{},{name:Y.name,unit:Y.unit,color:void 0,fill:void 0});y.push(AS({tooltipEntrySettings:Z,dataKey:Y.dataKey,payload:Y.payload,value:Jt(Y.payload,Y.dataKey),name:Y.name}))});else{var $;y.push(AS({tooltipEntrySettings:w,dataKey:k,payload:D,value:Jt(D,k),name:($=Jt(D,N))!==null&&$!==void 0?$:w?.name}))}return y},g)}},j0=G([Tt,rt,fj,c0,Ot],Pj),V9=G([e=>e.graphicalItems.cartesianItems,e=>e.graphicalItems.polarItems],(e,t)=>[...e,...t]),Z9=G([Ot,$o],dj),ku=G([V9,Tt,Z9],pj,{memoizeOptions:{resultEqualityCheck:Xf}}),Q9=G([ku],e=>e.filter(m0)),F9=G([ku],vj,{memoizeOptions:{resultEqualityCheck:Xf}}),Ho=G([F9,Ia],yj),W9=G([Q9,Ia,Tt],uj),C0=G([Ho,Tt,ku],bj),rC=G([Tt],y0),J9=G([Tt],e=>e.allowDataOverflow),aC=G([rC,J9],UT),e$=G([ku],e=>e.filter(m0)),t$=G([W9,e$,qf],wj),n$=G([t$,Ia,Ot,aC],Sj),r$=G([ku],gj),a$=G([Ho,Tt,r$,b0,Ot],Oj,{memoizeOptions:{resultEqualityCheck:Kf}}),i$=G([Tj,Ot,$o],Bo),o$=G([i$,Ot],Mj),l$=G([jj,Ot,$o],Bo),u$=G([l$,Ot],kj),c$=G([Cj,Ot,$o],Bo),s$=G([c$,Ot],_j),f$=G([o$,s$,u$],rf),d$=G([Tt,rC,aC,n$,a$,f$,rt,Ot],Dj),iC=G([Tt,rt,Ho,C0,qf,Ot,d$],zj),h$=G([iC,Tt,j0],Nj),p$=G([Tt,iC,h$,Ot],Rj),oC=e=>{var t=Ot(e),n=$o(e),a=!1;return Cu(e,t,n,a)},lC=G([Tt,oC],Hf),uC=G([Tt,j0,p$,lC],w0),m$=G([rt,C0,Tt,Ot],Ij),g$=G([rt,C0,Tt,Ot],qj),v$=(e,t,n,a,o,u,s,f)=>{if(t){var{type:d}=t,h=$a(e,f);if(a){var p=n==="scaleBand"&&a.bandwidth?a.bandwidth()/2:2,g=d==="category"&&a.bandwidth?a.bandwidth()/p:0;return g=f==="angleAxis"&&o!=null&&o?.length>=2?Un(o[0]-o[1])*2*g:g,h&&s?s.map((y,b)=>({coordinate:a(y)+g,value:y,index:b,offset:g})):a.domain().map((y,b)=>({coordinate:a(y)+g,value:u?u[y]:y,index:b,offset:g}))}}},aa=G([rt,Tt,j0,uC,oC,m$,g$,Ot],v$),M0=G([Kj,Xj,_9],(e,t,n)=>Vj(n.shared,e,t)),cC=e=>e.tooltip.settings.trigger,k0=e=>e.tooltip.settings.defaultIndex,Ff=G([qo,M0,cC,k0],Jj),pu=G([Ff,Ho],T0),sC=G([aa,pu],Zj),y$=G([Ff],e=>{if(e)return e.dataKey}),fC=G([qo,M0,cC,k0],tC),b$=G([Jr,ea,rt,It,aa,k0,fC,Mu],eC),x$=G([Ff,b$],(e,t)=>e!=null&&e.coordinate?e.coordinate:t),w$=G([Ff],e=>e.active),S$=G([fC,pu,Ia,lj,sC,Mu,M0],nC),E$=G([S$],e=>{if(e!=null){var t=e.map(n=>n.payload).filter(n=>n!=null);return Array.from(new Set(t))}});function X2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function V2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?X2(Object(n),!0).forEach(function(a){A$(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):X2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function A$(e,t,n){return(t=O$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function O$(e){var t=T$(e,"string");return typeof t=="symbol"?t:t+""}function T$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var j$=()=>ge(Tt),C$=()=>{var e=j$(),t=ge(aa),n=ge(uC);return xg(V2(V2({},e),{},{scale:n}),t)},M$=()=>ge(c0),_0=(e,t)=>t,dC=(e,t,n)=>n,D0=(e,t,n,a)=>a,k$=G(aa,e=>Af(e,t=>t.coordinate)),z0=G([qo,_0,dC,D0],Jj),hC=G([z0,Ho],T0),_$=(e,t,n)=>{if(t!=null){var a=qo(e);return t==="axis"?n==="hover"?a.axisInteraction.hover.dataKey:a.axisInteraction.click.dataKey:n==="hover"?a.itemInteraction.hover.dataKey:a.itemInteraction.click.dataKey}},pC=G([qo,_0,dC,D0],tC),af=G([Jr,ea,rt,It,aa,D0,pC,Mu],eC),D$=G([z0,af],(e,t)=>{var n;return(n=e.coordinate)!==null&&n!==void 0?n:t}),mC=G(aa,hC,Zj),z$=G([pC,hC,Ia,lj,mC,Mu,_0],nC),P$=G([z0],e=>({isActive:e.active,activeIndex:e.index})),N$=(e,t,n,a,o,u,s,f)=>{if(!(!e||!t||!a||!o||!u)){var d=R8(e.chartX,e.chartY,t,n,f);if(d){var h=$8(d,t),p=T8(h,s,u,a,o),g=L8(t,u,p,d);return{activeIndex:String(p),activeCoordinate:g}}}};function Bg(){return Bg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Bg.apply(null,arguments)}function Z2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function ds(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Z2(Object(n),!0).forEach(function(a){R$(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Z2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function R$(e,t,n){return(t=L$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function L$(e){var t=$$(e,"string");return typeof t=="symbol"?t:t+""}function $$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function U$(e){var{coordinate:t,payload:n,index:a,offset:o,tooltipAxisBandSize:u,layout:s,cursor:f,tooltipEventType:d,chartName:h}=e,p=t,g=n,y=a;if(!f||!p||h!=="ScatterChart"&&d!=="axis")return null;var b,S;if(h==="ScatterChart")b=p,S=KN;else if(h==="BarChart")b=XN(s,p,o,u),S=CR;else if(s==="radial"){var{cx:E,cy:w,radius:j,startAngle:M,endAngle:k}=nT(p);b={cx:E,cy:w,startAngle:M,endAngle:k,innerRadius:j,outerRadius:j},S=DR}else b={points:zR(s,p,o)},S=QO;var N=typeof f=="object"&&"className"in f?f.className:void 0,D=ds(ds(ds(ds({stroke:"#ccc",pointerEvents:"none"},o),b),xf(f)),{},{payload:g,payloadIndex:y,className:nt("recharts-tooltip-cursor",N)});return x.isValidElement(f)?x.cloneElement(f,D):x.createElement(S,D)}function B$(e){var t=C$(),n=GO(),a=Rv(),o=M$();return x.createElement(U$,Bg({},e,{coordinate:e.coordinate,index:e.index,payload:e.payload,offset:n,layout:a,tooltipAxisBandSize:t,chartName:o}))}var gC=x.createContext(null),I$=()=>x.useContext(gC),Im={exports:{}},Q2;function q$(){return Q2||(Q2=1,(function(e){var t=Object.prototype.hasOwnProperty,n="~";function a(){}Object.create&&(a.prototype=Object.create(null),new a().__proto__||(n=!1));function o(d,h,p){this.fn=d,this.context=h,this.once=p||!1}function u(d,h,p,g,y){if(typeof p!="function")throw new TypeError("The listener must be a function");var b=new o(p,g||d,y),S=n?n+h:h;return d._events[S]?d._events[S].fn?d._events[S]=[d._events[S],b]:d._events[S].push(b):(d._events[S]=b,d._eventsCount++),d}function s(d,h){--d._eventsCount===0?d._events=new a:delete d._events[h]}function f(){this._events=new a,this._eventsCount=0}f.prototype.eventNames=function(){var h=[],p,g;if(this._eventsCount===0)return h;for(g in p=this._events)t.call(p,g)&&h.push(n?g.slice(1):g);return Object.getOwnPropertySymbols?h.concat(Object.getOwnPropertySymbols(p)):h},f.prototype.listeners=function(h){var p=n?n+h:h,g=this._events[p];if(!g)return[];if(g.fn)return[g.fn];for(var y=0,b=g.length,S=new Array(b);y<b;y++)S[y]=g[y].fn;return S},f.prototype.listenerCount=function(h){var p=n?n+h:h,g=this._events[p];return g?g.fn?1:g.length:0},f.prototype.emit=function(h,p,g,y,b,S){var E=n?n+h:h;if(!this._events[E])return!1;var w=this._events[E],j=arguments.length,M,k;if(w.fn){switch(w.once&&this.removeListener(h,w.fn,void 0,!0),j){case 1:return w.fn.call(w.context),!0;case 2:return w.fn.call(w.context,p),!0;case 3:return w.fn.call(w.context,p,g),!0;case 4:return w.fn.call(w.context,p,g,y),!0;case 5:return w.fn.call(w.context,p,g,y,b),!0;case 6:return w.fn.call(w.context,p,g,y,b,S),!0}for(k=1,M=new Array(j-1);k<j;k++)M[k-1]=arguments[k];w.fn.apply(w.context,M)}else{var N=w.length,D;for(k=0;k<N;k++)switch(w[k].once&&this.removeListener(h,w[k].fn,void 0,!0),j){case 1:w[k].fn.call(w[k].context);break;case 2:w[k].fn.call(w[k].context,p);break;case 3:w[k].fn.call(w[k].context,p,g);break;case 4:w[k].fn.call(w[k].context,p,g,y);break;default:if(!M)for(D=1,M=new Array(j-1);D<j;D++)M[D-1]=arguments[D];w[k].fn.apply(w[k].context,M)}}return!0},f.prototype.on=function(h,p,g){return u(this,h,p,g,!1)},f.prototype.once=function(h,p,g){return u(this,h,p,g,!0)},f.prototype.removeListener=function(h,p,g,y){var b=n?n+h:h;if(!this._events[b])return this;if(!p)return s(this,b),this;var S=this._events[b];if(S.fn)S.fn===p&&(!y||S.once)&&(!g||S.context===g)&&s(this,b);else{for(var E=0,w=[],j=S.length;E<j;E++)(S[E].fn!==p||y&&!S[E].once||g&&S[E].context!==g)&&w.push(S[E]);w.length?this._events[b]=w.length===1?w[0]:w:s(this,b)}return this},f.prototype.removeAllListeners=function(h){var p;return h?(p=n?n+h:h,this._events[p]&&s(this,p)):(this._events=new a,this._eventsCount=0),this},f.prototype.off=f.prototype.removeListener,f.prototype.addListener=f.prototype.on,f.prefixed=n,f.EventEmitter=f,e.exports=f})(Im)),Im.exports}var H$=q$();const Y$=Si(H$);var mu=new Y$,Ig="recharts.syncEvent.tooltip",F2="recharts.syncEvent.brush";function G$(e,t){if(t){var n=Number.parseInt(t,10);if(!ar(n))return e?.[n]}}var K$={chartName:"",tooltipPayloadSearcher:void 0,eventEmitter:void 0,defaultTooltipEventType:"axis"},vC=On({name:"options",initialState:K$,reducers:{createEventEmitter:e=>{e.eventEmitter==null&&(e.eventEmitter=Symbol("rechartsEventEmitter"))}}}),X$=vC.reducer,{createEventEmitter:V$}=vC.actions;function Z$(e){return e.tooltip.syncInteraction}var Q$={chartData:void 0,computedData:void 0,dataStartIndex:0,dataEndIndex:0},yC=On({name:"chartData",initialState:Q$,reducers:{setChartData(e,t){if(e.chartData=t.payload,t.payload==null){e.dataStartIndex=0,e.dataEndIndex=0;return}t.payload.length>0&&e.dataEndIndex!==t.payload.length-1&&(e.dataEndIndex=t.payload.length-1)},setComputedData(e,t){e.computedData=t.payload},setDataStartEndIndexes(e,t){var{startIndex:n,endIndex:a}=t.payload;n!=null&&(e.dataStartIndex=n),a!=null&&(e.dataEndIndex=a)}}}),{setChartData:W2,setDataStartEndIndexes:F$,setComputedData:WG}=yC.actions,W$=yC.reducer,J$=["x","y"];function J2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function go(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?J2(Object(n),!0).forEach(function(a){eU(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):J2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function eU(e,t,n){return(t=tU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function tU(e){var t=nU(e,"string");return typeof t=="symbol"?t:t+""}function nU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function rU(e,t){if(e==null)return{};var n,a,o=aU(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function aU(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var bC=()=>{};function iU(){var e=ge(s0),t=ge(f0),n=Xt(),a=ge(ej),o=ge(aa),u=Rv(),s=zf(),f=ge(d=>d.rootProps.className);x.useEffect(()=>{if(e==null)return bC;var d=(h,p,g)=>{if(t!==g&&e===h){if(a==="index"){var y;if(s&&p!==null&&p!==void 0&&(y=p.payload)!==null&&y!==void 0&&y.coordinate&&p.payload.sourceViewBox){var b=p.payload.coordinate,{x:S,y:E}=b,w=rU(b,J$),{x:j,y:M,width:k,height:N}=p.payload.sourceViewBox,D=go(go({},w),{},{x:s.x+(k?(S-j)/k:0)*s.width,y:s.y+(N?(E-M)/N:0)*s.height});n(go(go({},p),{},{payload:go(go({},p.payload),{},{coordinate:D})}))}else n(p);return}if(o!=null){var $;if(typeof a=="function"){var Y={activeTooltipIndex:p.payload.index==null?void 0:Number(p.payload.index),isTooltipActive:p.payload.active,activeIndex:p.payload.index==null?void 0:Number(p.payload.index),activeLabel:p.payload.label,activeDataKey:p.payload.dataKey,activeCoordinate:p.payload.coordinate},Z=a(o,Y);$=o[Z]}else a==="value"&&($=o.find(L=>String(L.value)===p.payload.label));var{coordinate:W}=p.payload;if($==null||p.payload.active===!1||W==null||s==null){n($g({active:!1,coordinate:void 0,dataKey:void 0,index:null,label:void 0,sourceViewBox:void 0}));return}var{x:le,y:te}=W,ae=Math.min(le,s.x+s.width),ce=Math.min(te,s.y+s.height),me={x:u==="horizontal"?$.coordinate:ae,y:u==="horizontal"?ce:$.coordinate},ve=$g({active:p.payload.active,coordinate:me,dataKey:p.payload.dataKey,index:String($.index),label:p.payload.label,sourceViewBox:p.payload.sourceViewBox});n(ve)}}};return mu.on(Ig,d),()=>{mu.off(Ig,d)}},[f,n,t,e,a,o,u,s])}function oU(){var e=ge(s0),t=ge(f0),n=Xt();x.useEffect(()=>{if(e==null)return bC;var a=(o,u,s)=>{t!==s&&e===o&&n(F$(u))};return mu.on(F2,a),()=>{mu.off(F2,a)}},[n,t,e])}function lU(){var e=Xt();x.useEffect(()=>{e(V$())},[e]),iU(),oU()}function uU(e,t,n,a,o,u){var s=ge(b=>_$(b,e,t)),f=ge(f0),d=ge(s0),h=ge(ej),p=ge(Z$),g=p?.active,y=zf();x.useEffect(()=>{if(!g&&d!=null&&f!=null){var b=$g({active:u,coordinate:n,dataKey:s,index:o,label:typeof a=="number"?String(a):a,sourceViewBox:y});mu.emit(Ig,d,b,f)}},[g,n,s,o,a,f,d,h,u,y])}function eE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function tE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?eE(Object(n),!0).forEach(function(a){cU(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):eE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function cU(e,t,n){return(t=sU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function sU(e){var t=fU(e,"string");return typeof t=="symbol"?t:t+""}function fU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function dU(e){return e.dataKey}function hU(e,t){return x.isValidElement(e)?x.cloneElement(e,t):typeof e=="function"?x.createElement(e,t):x.createElement(AN,t)}var nE=[],pU={allowEscapeViewBox:{x:!1,y:!1},animationDuration:400,animationEasing:"ease",axisId:0,contentStyle:{},cursor:!0,filterNull:!0,isAnimationActive:!Po.isSsr,itemSorter:"name",itemStyle:{},labelStyle:{},offset:10,reverseDirection:{x:!1,y:!1},separator:" : ",trigger:"hover",useTranslate3d:!1,wrapperStyle:{}};function mU(e){var t=Yn(e,pU),{active:n,allowEscapeViewBox:a,animationDuration:o,animationEasing:u,content:s,filterNull:f,isAnimationActive:d,offset:h,payloadUniqBy:p,position:g,reverseDirection:y,useTranslate3d:b,wrapperStyle:S,cursor:E,shared:w,trigger:j,defaultIndex:M,portal:k,axisId:N}=t,D=Xt(),$=typeof M=="number"?String(M):M;x.useEffect(()=>{D(N9({shared:w,trigger:j,axisId:N,active:n,defaultIndex:$}))},[D,w,j,N,n,$]);var Y=zf(),Z=ZO(),W=k9(w),{activeIndex:le,isActive:te}=ge(Ie=>P$(Ie,W,j,$)),ae=ge(Ie=>z$(Ie,W,j,$)),ce=ge(Ie=>mC(Ie,W,j,$)),me=ge(Ie=>D$(Ie,W,j,$)),ve=ae,L=I$(),K=n??te,[oe,ue]=vP([ve,K]),Ae=W==="axis"?ce:void 0;uU(W,j,me,Ae,le,K);var Ne=k??L;if(Ne==null)return null;var Ce=ve??nE;K||(Ce=nE),f&&Ce.length&&(Ce=Hz(ve.filter(Ie=>Ie.value!=null&&(Ie.hide!==!0||t.includeHidden)),p,dU));var Te=Ce.length>0,Ge=x.createElement(_N,{allowEscapeViewBox:a,animationDuration:o,animationEasing:u,isAnimationActive:d,active:K,coordinate:me,hasPayload:Te,offset:h,position:g,reverseDirection:y,useTranslate3d:b,viewBox:Y,wrapperStyle:S,lastBoundingBox:oe,innerRef:ue,hasPortalFromProps:!!k},hU(s,tE(tE({},t),{},{payload:Ce,label:Ae,active:K,coordinate:me,accessibilityLayer:Z})));return x.createElement(x.Fragment,null,b4.createPortal(Ge,Ne),K&&x.createElement(B$,{cursor:E,tooltipEventType:W,coordinate:me,payload:ve,index:le}))}function gU(e,t,n){return(t=vU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function vU(e){var t=yU(e,"string");return typeof t=="symbol"?t:t+""}function yU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class bU{constructor(t){gU(this,"cache",new Map),this.maxSize=t}get(t){var n=this.cache.get(t);return n!==void 0&&(this.cache.delete(t),this.cache.set(t,n)),n}set(t,n){if(this.cache.has(t))this.cache.delete(t);else if(this.cache.size>=this.maxSize){var a=this.cache.keys().next().value;this.cache.delete(a)}this.cache.set(t,n)}clear(){this.cache.clear()}size(){return this.cache.size}}function rE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function xU(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?rE(Object(n),!0).forEach(function(a){wU(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):rE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function wU(e,t,n){return(t=SU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function SU(e){var t=EU(e,"string");return typeof t=="symbol"?t:t+""}function EU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var AU={cacheSize:2e3,enableCache:!0},xC=xU({},AU),aE=new bU(xC.cacheSize),OU={position:"absolute",top:"-20000px",left:0,padding:0,margin:0,border:"none",whiteSpace:"pre"},iE="recharts_measurement_span";function TU(e,t){var n=t.fontSize||"",a=t.fontFamily||"",o=t.fontWeight||"",u=t.fontStyle||"",s=t.letterSpacing||"",f=t.textTransform||"";return"".concat(e,"|").concat(n,"|").concat(a,"|").concat(o,"|").concat(u,"|").concat(s,"|").concat(f)}var oE=(e,t)=>{try{var n=document.getElementById(iE);n||(n=document.createElement("span"),n.setAttribute("id",iE),n.setAttribute("aria-hidden","true"),document.body.appendChild(n)),Object.assign(n.style,OU,t),n.textContent="".concat(e);var a=n.getBoundingClientRect();return{width:a.width,height:a.height}}catch{return{width:0,height:0}}},ru=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t==null||Po.isSsr)return{width:0,height:0};if(!xC.enableCache)return oE(t,n);var a=TU(t,n),o=aE.get(a);if(o)return o;var u=oE(t,n);return aE.set(a,u),u},lE=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,uE=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,jU=/^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,CU=/(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,wC={cm:96/2.54,mm:96/25.4,pt:96/72,pc:96/6,in:96,Q:96/(2.54*40),px:1},MU=Object.keys(wC),yo="NaN";function kU(e,t){return e*wC[t]}class un{static parse(t){var n,[,a,o]=(n=CU.exec(t))!==null&&n!==void 0?n:[];return new un(parseFloat(a),o??"")}constructor(t,n){this.num=t,this.unit=n,this.num=t,this.unit=n,ar(t)&&(this.unit=""),n!==""&&!jU.test(n)&&(this.num=NaN,this.unit=""),MU.includes(n)&&(this.num=kU(t,n),this.unit="px")}add(t){return this.unit!==t.unit?new un(NaN,""):new un(this.num+t.num,this.unit)}subtract(t){return this.unit!==t.unit?new un(NaN,""):new un(this.num-t.num,this.unit)}multiply(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new un(NaN,""):new un(this.num*t.num,this.unit||t.unit)}divide(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new un(NaN,""):new un(this.num/t.num,this.unit||t.unit)}toString(){return"".concat(this.num).concat(this.unit)}isNaN(){return ar(this.num)}}function SC(e){if(e.includes(yo))return yo;for(var t=e;t.includes("*")||t.includes("/");){var n,[,a,o,u]=(n=lE.exec(t))!==null&&n!==void 0?n:[],s=un.parse(a??""),f=un.parse(u??""),d=o==="*"?s.multiply(f):s.divide(f);if(d.isNaN())return yo;t=t.replace(lE,d.toString())}for(;t.includes("+")||/.-\d+(?:\.\d+)?/.test(t);){var h,[,p,g,y]=(h=uE.exec(t))!==null&&h!==void 0?h:[],b=un.parse(p??""),S=un.parse(y??""),E=g==="+"?b.add(S):b.subtract(S);if(E.isNaN())return yo;t=t.replace(uE,E.toString())}return t}var cE=/\(([^()]*)\)/;function _U(e){for(var t=e,n;(n=cE.exec(t))!=null;){var[,a]=n;t=t.replace(cE,SC(a))}return t}function DU(e){var t=e.replace(/\s+/g,"");return t=_U(t),t=SC(t),t}function zU(e){try{return DU(e)}catch{return yo}}function qm(e){var t=zU(e.slice(5,-1));return t===yo?"":t}var PU=["x","y","lineHeight","capHeight","scaleToFit","textAnchor","verticalAnchor","fill"],NU=["dx","dy","angle","className","breakAll"];function qg(){return qg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},qg.apply(null,arguments)}function sE(e,t){if(e==null)return{};var n,a,o=RU(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function RU(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var EC=/[ \f\n\r\t\v\u2028\u2029]+/,AC=e=>{var{children:t,breakAll:n,style:a}=e;try{var o=[];Dt(t)||(n?o=t.toString().split(""):o=t.toString().split(EC));var u=o.map(f=>({word:f,width:ru(f,a).width})),s=n?0:ru(" ",a).width;return{wordsWithComputedWidth:u,spaceWidth:s}}catch{return null}},LU=(e,t,n,a,o)=>{var{maxLines:u,children:s,style:f,breakAll:d}=e,h=we(u),p=s,g=function(){var te=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];return te.reduce((ae,ce)=>{var{word:me,width:ve}=ce,L=ae[ae.length-1];if(L&&(a==null||o||L.width+ve+n<Number(a)))L.words.push(me),L.width+=ve+n;else{var K={words:[me],width:ve};ae.push(K)}return ae},[])},y=g(t),b=le=>le.reduce((te,ae)=>te.width>ae.width?te:ae);if(!h||o)return y;var S=y.length>u||b(y).width>Number(a);if(!S)return y;for(var E="…",w=le=>{var te=p.slice(0,le),ae=AC({breakAll:d,style:f,children:te+E}).wordsWithComputedWidth,ce=g(ae),me=ce.length>u||b(ce).width>Number(a);return[me,ce]},j=0,M=p.length-1,k=0,N;j<=M&&k<=p.length-1;){var D=Math.floor((j+M)/2),$=D-1,[Y,Z]=w($),[W]=w(D);if(!Y&&!W&&(j=D+1),Y&&W&&(M=D-1),!Y&&W){N=Z;break}k++}return N||y},fE=e=>{var t=Dt(e)?[]:e.toString().split(EC);return[{words:t}]},$U=e=>{var{width:t,scaleToFit:n,children:a,style:o,breakAll:u,maxLines:s}=e;if((t||n)&&!Po.isSsr){var f,d,h=AC({breakAll:u,children:a,style:o});if(h){var{wordsWithComputedWidth:p,spaceWidth:g}=h;f=p,d=g}else return fE(a);return LU({breakAll:u,children:a,maxLines:s,style:o},f,d,t,n)}return fE(a)},dE="#808080",P0=x.forwardRef((e,t)=>{var{x:n=0,y:a=0,lineHeight:o="1em",capHeight:u="0.71em",scaleToFit:s=!1,textAnchor:f="start",verticalAnchor:d="end",fill:h=dE}=e,p=sE(e,PU),g=x.useMemo(()=>$U({breakAll:p.breakAll,children:p.children,maxLines:p.maxLines,scaleToFit:s,style:p.style,width:p.width}),[p.breakAll,p.children,p.maxLines,s,p.style,p.width]),{dx:y,dy:b,angle:S,className:E,breakAll:w}=p,j=sE(p,NU);if(!vr(n)||!vr(a)||g.length===0)return null;var M=n+(we(y)?y:0),k=a+(we(b)?b:0),N;switch(d){case"start":N=qm("calc(".concat(u,")"));break;case"middle":N=qm("calc(".concat((g.length-1)/2," * -").concat(o," + (").concat(u," / 2))"));break;default:N=qm("calc(".concat(g.length-1," * -").concat(o,")"));break}var D=[];if(s){var $=g[0].width,{width:Y}=p;D.push("scale(".concat(we(Y)?Y/$:1,")"))}return S&&D.push("rotate(".concat(S,", ").concat(M,", ").concat(k,")")),D.length&&(j.transform=D.join(" ")),x.createElement("text",qg({},In(j),{ref:t,x:M,y:k,className:nt("recharts-text",E),textAnchor:f,fill:h.includes("url")?dE:h}),g.map((Z,W)=>{var le=Z.words.join(w?"":" ");return x.createElement("tspan",{x:M,dy:W===0?N:o,key:"".concat(le,"-").concat(W)},le)}))});P0.displayName="Text";var UU=["labelRef"];function BU(e,t){if(e==null)return{};var n,a,o=IU(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function IU(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function hE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function gt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?hE(Object(n),!0).forEach(function(a){qU(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):hE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function qU(e,t,n){return(t=HU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function HU(e){var t=YU(e,"string");return typeof t=="symbol"?t:t+""}function YU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Ur(){return Ur=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Ur.apply(null,arguments)}var OC=x.createContext(null),GU=e=>{var{x:t,y:n,width:a,height:o,children:u}=e,s=x.useMemo(()=>({x:t,y:n,width:a,height:o}),[t,n,a,o]);return x.createElement(OC.Provider,{value:s},u)},TC=()=>{var e=x.useContext(OC),t=zf();return e||t},KU=x.createContext(null),XU=()=>{var e=x.useContext(KU),t=ge(ij);return e||t},VU=e=>{var{value:t,formatter:n}=e,a=Dt(e.children)?t:e.children;return typeof n=="function"?n(a):a},N0=e=>e!=null&&typeof e=="function",ZU=(e,t)=>{var n=Un(t-e),a=Math.min(Math.abs(t-e),360);return n*a},QU=(e,t,n,a,o)=>{var{offset:u,className:s}=e,{cx:f,cy:d,innerRadius:h,outerRadius:p,startAngle:g,endAngle:y,clockWise:b}=o,S=(h+p)/2,E=ZU(g,y),w=E>=0?1:-1,j,M;switch(t){case"insideStart":j=g+w*u,M=b;break;case"insideEnd":j=y-w*u,M=!b;break;case"end":j=y+w*u,M=b;break;default:throw new Error("Unsupported position ".concat(t))}M=E<=0?M:!M;var k=Bt(f,d,S,j),N=Bt(f,d,S,j+(M?1:-1)*359),D="M".concat(k.x,",").concat(k.y,`
    A`).concat(S,",").concat(S,",0,1,").concat(M?0:1,`,
    `).concat(N.x,",").concat(N.y),$=Dt(e.id)?iu("recharts-radial-line-"):e.id;return x.createElement("text",Ur({},a,{dominantBaseline:"central",className:nt("recharts-radial-bar-label",s)}),x.createElement("defs",null,x.createElement("path",{id:$,d:D})),x.createElement("textPath",{xlinkHref:"#".concat($)},n))},FU=(e,t,n)=>{var{cx:a,cy:o,innerRadius:u,outerRadius:s,startAngle:f,endAngle:d}=e,h=(f+d)/2;if(n==="outside"){var{x:p,y:g}=Bt(a,o,s+t,h);return{x:p,y:g,textAnchor:p>=a?"start":"end",verticalAnchor:"middle"}}if(n==="center")return{x:a,y:o,textAnchor:"middle",verticalAnchor:"middle"};if(n==="centerTop")return{x:a,y:o,textAnchor:"middle",verticalAnchor:"start"};if(n==="centerBottom")return{x:a,y:o,textAnchor:"middle",verticalAnchor:"end"};var y=(u+s)/2,{x:b,y:S}=Bt(a,o,y,h);return{x:b,y:S,textAnchor:"middle",verticalAnchor:"middle"}},jC=e=>"cx"in e&&we(e.cx),WU=(e,t)=>{var{parentViewBox:n,offset:a,position:o}=e,u;n!=null&&!jC(n)&&(u=n);var{x:s,y:f,width:d,height:h}=t,p=h>=0?1:-1,g=p*a,y=p>0?"end":"start",b=p>0?"start":"end",S=d>=0?1:-1,E=S*a,w=S>0?"end":"start",j=S>0?"start":"end";if(o==="top"){var M={x:s+d/2,y:f-p*a,textAnchor:"middle",verticalAnchor:y};return gt(gt({},M),u?{height:Math.max(f-u.y,0),width:d}:{})}if(o==="bottom"){var k={x:s+d/2,y:f+h+g,textAnchor:"middle",verticalAnchor:b};return gt(gt({},k),u?{height:Math.max(u.y+u.height-(f+h),0),width:d}:{})}if(o==="left"){var N={x:s-E,y:f+h/2,textAnchor:w,verticalAnchor:"middle"};return gt(gt({},N),u?{width:Math.max(N.x-u.x,0),height:h}:{})}if(o==="right"){var D={x:s+d+E,y:f+h/2,textAnchor:j,verticalAnchor:"middle"};return gt(gt({},D),u?{width:Math.max(u.x+u.width-D.x,0),height:h}:{})}var $=u?{width:d,height:h}:{};return o==="insideLeft"?gt({x:s+E,y:f+h/2,textAnchor:j,verticalAnchor:"middle"},$):o==="insideRight"?gt({x:s+d-E,y:f+h/2,textAnchor:w,verticalAnchor:"middle"},$):o==="insideTop"?gt({x:s+d/2,y:f+g,textAnchor:"middle",verticalAnchor:b},$):o==="insideBottom"?gt({x:s+d/2,y:f+h-g,textAnchor:"middle",verticalAnchor:y},$):o==="insideTopLeft"?gt({x:s+E,y:f+g,textAnchor:j,verticalAnchor:b},$):o==="insideTopRight"?gt({x:s+d-E,y:f+g,textAnchor:w,verticalAnchor:b},$):o==="insideBottomLeft"?gt({x:s+E,y:f+h-g,textAnchor:j,verticalAnchor:y},$):o==="insideBottomRight"?gt({x:s+d-E,y:f+h-g,textAnchor:w,verticalAnchor:y},$):o&&typeof o=="object"&&(we(o.x)||Vr(o.x))&&(we(o.y)||Vr(o.y))?gt({x:s+Ra(o.x,d),y:f+Ra(o.y,h),textAnchor:"end",verticalAnchor:"end"},$):gt({x:s+d/2,y:f+h/2,textAnchor:"middle",verticalAnchor:"middle"},$)},JU={offset:5};function _a(e){var t=Yn(e,JU),{viewBox:n,position:a,value:o,children:u,content:s,className:f="",textBreakAll:d,labelRef:h}=t,p=XU(),g=TC(),y=a==="center"?g:p??g,b=n||y;if(!b||Dt(o)&&Dt(u)&&!x.isValidElement(s)&&typeof s!="function")return null;var S=gt(gt({},t),{},{viewBox:b});if(x.isValidElement(s)){var{labelRef:E}=S,w=BU(S,UU);return x.cloneElement(s,w)}var j;if(typeof s=="function"){if(j=x.createElement(s,S),x.isValidElement(j))return j}else j=VU(t);var M=jC(b),k=In(t);if(M&&(a==="insideStart"||a==="insideEnd"||a==="end"))return QU(t,a,j,k,b);var N=M?FU(b,t.offset,t.position):WU(t,b);return x.createElement(P0,Ur({ref:h,className:nt("recharts-label",f)},k,N,{breakAll:d}),j)}_a.displayName="Label";var eB=(e,t,n)=>{if(!e)return null;var a={viewBox:t,labelRef:n};return e===!0?x.createElement(_a,Ur({key:"label-implicit"},a)):vr(e)?x.createElement(_a,Ur({key:"label-implicit",value:e},a)):x.isValidElement(e)?e.type===_a?x.cloneElement(e,gt({key:"label-implicit"},a)):x.createElement(_a,Ur({key:"label-implicit",content:e},a)):N0(e)?x.createElement(_a,Ur({key:"label-implicit",content:e},a)):e&&typeof e=="object"?x.createElement(_a,Ur({},e,{key:"label-implicit"},a)):null};function tB(e){var{label:t,labelRef:n}=e,a=TC();return eB(t,a,n)||null}var Hm={},Ym={},pE;function nB(){return pE||(pE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n[n.length-1]}e.last=t})(Ym)),Ym}var Gm={},mE;function rB(){return mE||(mE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Array.isArray(n)?n:Array.from(n)}e.toArray=t})(Gm)),Gm}var gE;function aB(){return gE||(gE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=nB(),n=rB(),a=Tv();function o(u){if(a.isArrayLike(u))return t.last(n.toArray(u))}e.last=o})(Hm)),Hm}var Km,vE;function iB(){return vE||(vE=1,Km=aB().last),Km}var oB=iB();const lB=Si(oB);var uB=["valueAccessor"],cB=["dataKey","clockWise","id","textBreakAll"];function of(){return of=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},of.apply(null,arguments)}function yE(e,t){if(e==null)return{};var n,a,o=sB(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function sB(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var fB=e=>Array.isArray(e.value)?lB(e.value):e.value,CC=x.createContext(void 0),dB=CC.Provider,MC=x.createContext(void 0);MC.Provider;function hB(){return x.useContext(CC)}function pB(){return x.useContext(MC)}function Cs(e){var{valueAccessor:t=fB}=e,n=yE(e,uB),{dataKey:a,clockWise:o,id:u,textBreakAll:s}=n,f=yE(n,cB),d=hB(),h=pB(),p=d||h;return!p||!p.length?null:x.createElement(zo,{className:"recharts-label-list"},p.map((g,y)=>{var b,S=Dt(a)?t(g,y):Jt(g&&g.payload,a),E=Dt(u)?{}:{id:"".concat(u,"-").concat(y)};return x.createElement(_a,of({key:"label-".concat(y)},In(g),f,E,{fill:(b=n.fill)!==null&&b!==void 0?b:g.fill,parentViewBox:g.parentViewBox,value:S,textBreakAll:s,viewBox:g.viewBox,index:y}))}))}Cs.displayName="LabelList";function mB(e){var{label:t}=e;return t?t===!0?x.createElement(Cs,{key:"labelList-implicit"}):x.isValidElement(t)||N0(t)?x.createElement(Cs,{key:"labelList-implicit",content:t}):typeof t=="object"?x.createElement(Cs,of({key:"labelList-implicit"},t,{type:String(t.type)})):null:null}function Hg(){return Hg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Hg.apply(null,arguments)}var kC=e=>{var{cx:t,cy:n,r:a,className:o}=e,u=nt("recharts-dot",o);return t===+t&&n===+n&&a===+a?x.createElement("circle",Hg({},gr(e),Ov(e),{className:u,cx:t,cy:n,r:a})):null},gB={radiusAxis:{},angleAxis:{}},_C=On({name:"polarAxis",initialState:gB,reducers:{addRadiusAxis(e,t){e.radiusAxis[t.payload.id]=t.payload},removeRadiusAxis(e,t){delete e.radiusAxis[t.payload.id]},addAngleAxis(e,t){e.angleAxis[t.payload.id]=t.payload},removeAngleAxis(e,t){delete e.angleAxis[t.payload.id]}}}),{addRadiusAxis:JG,removeRadiusAxis:eK,addAngleAxis:tK,removeAngleAxis:nK}=_C.actions,vB=_C.reducer,DC=e=>e&&typeof e=="object"&&"clipDot"in e?!!e.clipDot:!0;function yB(e){var{fn:t,args:n}=e,a=Xt(),o=Tn();return x.useLayoutEffect(()=>{if(!o){var u=t(n);return a(z9(u)),()=>{a(P9(u))}}},[t,n,a,o]),null}var bB=()=>{};function xB(e){var{legendPayload:t}=e,n=Xt(),a=Tn();return x.useLayoutEffect(()=>a?bB:(n(vN(t)),()=>{n(yN(t))}),[n,a,t]),null}var Xm,wB=()=>{var[e]=x.useState(()=>iu("uid-"));return e},SB=(Xm=Sk.useId)!==null&&Xm!==void 0?Xm:wB;function EB(e,t){var n=SB();return t||(e?"".concat(e,"-").concat(n):n)}var AB=x.createContext(void 0),OB=e=>{var{id:t,type:n,children:a}=e,o=EB("recharts-".concat(n),t);return x.createElement(AB.Provider,{value:o},a(o))},TB={cartesianItems:[],polarItems:[]},zC=On({name:"graphicalItems",initialState:TB,reducers:{addCartesianGraphicalItem:{reducer(e,t){e.cartesianItems.push(t.payload)},prepare:Ft()},replaceCartesianGraphicalItem:{reducer(e,t){var{prev:n,next:a}=t.payload,o=Yr(e).cartesianItems.indexOf(n);o>-1&&(e.cartesianItems[o]=a)},prepare:Ft()},removeCartesianGraphicalItem:{reducer(e,t){var n=Yr(e).cartesianItems.indexOf(t.payload);n>-1&&e.cartesianItems.splice(n,1)},prepare:Ft()},addPolarGraphicalItem:{reducer(e,t){e.polarItems.push(t.payload)},prepare:Ft()},removePolarGraphicalItem:{reducer(e,t){var n=Yr(e).polarItems.indexOf(t.payload);n>-1&&e.polarItems.splice(n,1)},prepare:Ft()}}}),{addCartesianGraphicalItem:jB,replaceCartesianGraphicalItem:CB,removeCartesianGraphicalItem:MB,addPolarGraphicalItem:rK,removePolarGraphicalItem:aK}=zC.actions,kB=zC.reducer;function _B(e){var t=Xt(),n=x.useRef(null);return x.useLayoutEffect(()=>{n.current===null?t(jB(e)):n.current!==e&&t(CB({prev:n.current,next:e})),n.current=e},[t,e]),x.useLayoutEffect(()=>()=>{n.current&&(t(MB(n.current)),n.current=null)},[t]),null}function bE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function xE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?bE(Object(n),!0).forEach(function(a){DB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):bE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function DB(e,t,n){return(t=zB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function zB(e){var t=PB(e,"string");return typeof t=="symbol"?t:t+""}function PB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var NB={xAxis:{},yAxis:{},zAxis:{}},PC=On({name:"cartesianAxis",initialState:NB,reducers:{addXAxis:{reducer(e,t){e.xAxis[t.payload.id]=t.payload},prepare:Ft()},removeXAxis:{reducer(e,t){delete e.xAxis[t.payload.id]},prepare:Ft()},addYAxis:{reducer(e,t){e.yAxis[t.payload.id]=t.payload},prepare:Ft()},removeYAxis:{reducer(e,t){delete e.yAxis[t.payload.id]},prepare:Ft()},addZAxis:{reducer(e,t){e.zAxis[t.payload.id]=t.payload},prepare:Ft()},removeZAxis:{reducer(e,t){delete e.zAxis[t.payload.id]},prepare:Ft()},updateYAxisWidth(e,t){var{id:n,width:a}=t.payload,o=e.yAxis[n];if(o){var u=o.widthHistory||[];if(u.length===3&&u[0]===u[2]&&a===u[1]&&a!==o.width&&Math.abs(a-u[0])<=1)return;var s=[...u,a].slice(-3);e.yAxis[n]=xE(xE({},e.yAxis[n]),{},{width:a,widthHistory:s})}}}}),{addXAxis:RB,removeXAxis:LB,addYAxis:$B,removeYAxis:UB,addZAxis:iK,removeZAxis:oK,updateYAxisWidth:BB}=PC.actions,IB=PC.reducer,qB=G([It],e=>{if(e)return{top:e.top,bottom:e.bottom,left:e.left,right:e.right}}),HB=G([qB,Jr,ea],(e,t,n)=>{if(!(!e||t==null||n==null))return{x:e.left,y:e.top,width:Math.max(0,t-e.left-e.right),height:Math.max(0,n-e.top-e.bottom)}}),R0=()=>ge(HB),YB=()=>ge(E$);function wE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function SE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?wE(Object(n),!0).forEach(function(a){GB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):wE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function GB(e,t,n){return(t=KB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function KB(e){var t=XB(e,"string");return typeof t=="symbol"?t:t+""}function XB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var VB=e=>{var{point:t,childIndex:n,mainColor:a,activeDot:o,dataKey:u}=e;if(o===!1||t.x==null||t.y==null)return null;var s=SE(SE({index:n,dataKey:u,cx:t.x,cy:t.y,r:4,fill:a??"none",strokeWidth:2,stroke:"#fff",payload:t.payload,value:t.value},xf(o)),Ov(o)),f;return x.isValidElement(o)?f=x.cloneElement(o,s):typeof o=="function"?f=o(s):f=x.createElement(kC,s),x.createElement(zo,{className:"recharts-active-dot"},f)};function ZB(e){var{points:t,mainColor:n,activeDot:a,itemDataKey:o}=e,u=ge(pu),s=YB();if(t==null||s==null)return null;var f=t.find(d=>s.includes(d.payload));return Dt(f)?null:VB({point:f,childIndex:Number(u),mainColor:n,dataKey:o,activeDot:a})}var QB={},NC=On({name:"errorBars",initialState:QB,reducers:{addErrorBar:(e,t)=>{var{itemId:n,errorBar:a}=t.payload;e[n]||(e[n]=[]),e[n].push(a)},replaceErrorBar:(e,t)=>{var{itemId:n,prev:a,next:o}=t.payload;e[n]&&(e[n]=e[n].map(u=>u.dataKey===a.dataKey&&u.direction===a.direction?o:u))},removeErrorBar:(e,t)=>{var{itemId:n,errorBar:a}=t.payload;e[n]&&(e[n]=e[n].filter(o=>o.dataKey!==a.dataKey||o.direction!==a.direction))}}}),{addErrorBar:lK,replaceErrorBar:uK,removeErrorBar:cK}=NC.actions,FB=NC.reducer,WB=["children"];function JB(e,t){if(e==null)return{};var n,a,o=eI(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function eI(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var tI={data:[],xAxisId:"xAxis-0",yAxisId:"yAxis-0",dataPointFormatter:()=>({x:0,y:0,value:0}),errorBarOffset:0},nI=x.createContext(tI);function rI(e){var{children:t}=e,n=JB(e,WB);return x.createElement(nI.Provider,{value:n},t)}function RC(e,t){var n,a,o=ge(h=>na(h,e)),u=ge(h=>ra(h,t)),s=(n=o?.allowDataOverflow)!==null&&n!==void 0?n:yn.allowDataOverflow,f=(a=u?.allowDataOverflow)!==null&&a!==void 0?a:bn.allowDataOverflow,d=s||f;return{needClip:d,needClipX:s,needClipY:f}}function aI(e){var{xAxisId:t,yAxisId:n,clipPathId:a}=e,o=R0(),{needClipX:u,needClipY:s,needClip:f}=RC(t,n);if(!f)return null;var{x:d,y:h,width:p,height:g}=o;return x.createElement("clipPath",{id:"clipPath-".concat(a)},x.createElement("rect",{x:u?d:d-p/2,y:s?h:h-g/2,width:u?p:p*2,height:s?g:g*2}))}var iI=e=>{var{chartData:t}=e,n=Xt(),a=Tn();return x.useEffect(()=>a?()=>{}:(n(W2(t)),()=>{n(W2(void 0))}),[t,n,a]),null},EE={x:0,y:0,width:0,height:0,padding:{top:0,right:0,bottom:0,left:0}},LC=On({name:"brush",initialState:EE,reducers:{setBrushSettings(e,t){return t.payload==null?EE:t.payload}}}),{setBrushSettings:sK}=LC.actions,oI=LC.reducer;function lI(e,t,n){return(t=uI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function uI(e){var t=cI(e,"string");return typeof t=="symbol"?t:t+""}function cI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class L0{static create(t){return new L0(t)}constructor(t){this.scale=t}get domain(){return this.scale.domain}get range(){return this.scale.range}get rangeMin(){return this.range()[0]}get rangeMax(){return this.range()[1]}get bandwidth(){return this.scale.bandwidth}apply(t){var{bandAware:n,position:a}=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t!==void 0){if(a)switch(a){case"start":return this.scale(t);case"middle":{var o=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+o}case"end":{var u=this.bandwidth?this.bandwidth():0;return this.scale(t)+u}default:return this.scale(t)}if(n){var s=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+s}return this.scale(t)}}isInRange(t){var n=this.range(),a=n[0],o=n[n.length-1];return a<=o?t>=a&&t<=o:t>=o&&t<=a}}lI(L0,"EPS",1e-4);function sI(e){return(e%180+180)%180}var fI=function(t){var{width:n,height:a}=t,o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,u=sI(o),s=u*Math.PI/180,f=Math.atan(a/n),d=s>f&&s<Math.PI-f?a/Math.sin(s):n/Math.cos(s);return Math.abs(d)},dI={dots:[],areas:[],lines:[]},$C=On({name:"referenceElements",initialState:dI,reducers:{addDot:(e,t)=>{e.dots.push(t.payload)},removeDot:(e,t)=>{var n=Yr(e).dots.findIndex(a=>a===t.payload);n!==-1&&e.dots.splice(n,1)},addArea:(e,t)=>{e.areas.push(t.payload)},removeArea:(e,t)=>{var n=Yr(e).areas.findIndex(a=>a===t.payload);n!==-1&&e.areas.splice(n,1)},addLine:(e,t)=>{e.lines.push(t.payload)},removeLine:(e,t)=>{var n=Yr(e).lines.findIndex(a=>a===t.payload);n!==-1&&e.lines.splice(n,1)}}}),{addDot:fK,removeDot:dK,addArea:hK,removeArea:pK,addLine:mK,removeLine:gK}=$C.actions,hI=$C.reducer,pI=x.createContext(void 0),mI=e=>{var{children:t}=e,[n]=x.useState("".concat(iu("recharts"),"-clip")),a=R0();if(a==null)return null;var{x:o,y:u,width:s,height:f}=a;return x.createElement(pI.Provider,{value:n},x.createElement("defs",null,x.createElement("clipPath",{id:n},x.createElement("rect",{x:o,y:u,height:f,width:s}))),t)};function Mo(e,t){for(var n in e)if({}.hasOwnProperty.call(e,n)&&(!{}.hasOwnProperty.call(t,n)||e[n]!==t[n]))return!1;for(var a in t)if({}.hasOwnProperty.call(t,a)&&!{}.hasOwnProperty.call(e,a))return!1;return!0}function UC(e,t,n){if(t<1)return[];if(t===1&&n===void 0)return e;for(var a=[],o=0;o<e.length;o+=t)a.push(e[o]);return a}function gI(e,t,n){var a={width:e.width+t.width,height:e.height+t.height};return fI(a,n)}function vI(e,t,n){var a=n==="width",{x:o,y:u,width:s,height:f}=e;return t===1?{start:a?o:u,end:a?o+s:u+f}:{start:a?o+s:u+f,end:a?o:u}}function lf(e,t,n,a,o){if(e*t<e*a||e*t>e*o)return!1;var u=n();return e*(t-e*u/2-a)>=0&&e*(t+e*u/2-o)<=0}function yI(e,t){return UC(e,t+1)}function bI(e,t,n,a,o){for(var u=(a||[]).slice(),{start:s,end:f}=t,d=0,h=1,p=s,g=function(){var S=a?.[d];if(S===void 0)return{v:UC(a,h)};var E=d,w,j=()=>(w===void 0&&(w=n(S,E)),w),M=S.coordinate,k=d===0||lf(e,M,j,p,f);k||(d=0,p=s,h+=1),k&&(p=M+e*(j()/2+o),d+=h)},y;h<=u.length;)if(y=g(),y)return y.v;return[]}function AE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Gt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?AE(Object(n),!0).forEach(function(a){xI(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):AE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function xI(e,t,n){return(t=wI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function wI(e){var t=SI(e,"string");return typeof t=="symbol"?t:t+""}function SI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function EI(e,t,n,a,o){for(var u=(a||[]).slice(),s=u.length,{start:f}=t,{end:d}=t,h=function(y){var b=u[y],S,E=()=>(S===void 0&&(S=n(b,y)),S);if(y===s-1){var w=e*(b.coordinate+e*E()/2-d);u[y]=b=Gt(Gt({},b),{},{tickCoord:w>0?b.coordinate-w*e:b.coordinate})}else u[y]=b=Gt(Gt({},b),{},{tickCoord:b.coordinate});var j=lf(e,b.tickCoord,E,f,d);j&&(d=b.tickCoord-e*(E()/2+o),u[y]=Gt(Gt({},b),{},{isShow:!0}))},p=s-1;p>=0;p--)h(p);return u}function AI(e,t,n,a,o,u){var s=(a||[]).slice(),f=s.length,{start:d,end:h}=t;if(u){var p=a[f-1],g=n(p,f-1),y=e*(p.coordinate+e*g/2-h);s[f-1]=p=Gt(Gt({},p),{},{tickCoord:y>0?p.coordinate-y*e:p.coordinate});var b=lf(e,p.tickCoord,()=>g,d,h);b&&(h=p.tickCoord-e*(g/2+o),s[f-1]=Gt(Gt({},p),{},{isShow:!0}))}for(var S=u?f-1:f,E=function(M){var k=s[M],N,D=()=>(N===void 0&&(N=n(k,M)),N);if(M===0){var $=e*(k.coordinate-e*D()/2-d);s[M]=k=Gt(Gt({},k),{},{tickCoord:$<0?k.coordinate-$*e:k.coordinate})}else s[M]=k=Gt(Gt({},k),{},{tickCoord:k.coordinate});var Y=lf(e,k.tickCoord,D,d,h);Y&&(d=k.tickCoord+e*(D()/2+o),s[M]=Gt(Gt({},k),{},{isShow:!0}))},w=0;w<S;w++)E(w);return s}function $0(e,t,n){var{tick:a,ticks:o,viewBox:u,minTickGap:s,orientation:f,interval:d,tickFormatter:h,unit:p,angle:g}=e;if(!o||!o.length||!a)return[];if(we(d)||Po.isSsr){var y;return(y=yI(o,we(d)?d:0))!==null&&y!==void 0?y:[]}var b=[],S=f==="top"||f==="bottom"?"width":"height",E=p&&S==="width"?ru(p,{fontSize:t,letterSpacing:n}):{width:0,height:0},w=(k,N)=>{var D=typeof h=="function"?h(k.value,N):k.value;return S==="width"?gI(ru(D,{fontSize:t,letterSpacing:n}),E,g):ru(D,{fontSize:t,letterSpacing:n})[S]},j=o.length>=2?Un(o[1].coordinate-o[0].coordinate):1,M=vI(u,j,S);return d==="equidistantPreserveStart"?bI(j,M,w,o,s):(d==="preserveStart"||d==="preserveStartEnd"?b=AI(j,M,w,o,s,d==="preserveStartEnd"):b=EI(j,M,w,o,s),b.filter(k=>k.isShow))}var OI=e=>{var{ticks:t,label:n,labelGapWithTick:a=5,tickSize:o=0,tickMargin:u=0}=e,s=0;if(t){Array.from(t).forEach(p=>{if(p){var g=p.getBoundingClientRect();g.width>s&&(s=g.width)}});var f=n?n.getBoundingClientRect().width:0,d=o+u,h=s+d+f+(n?a:0);return Math.round(h)}return 0},TI=["axisLine","width","height","className","hide","ticks"],jI=["viewBox"],CI=["viewBox"];function Yg(e,t){if(e==null)return{};var n,a,o=MI(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function MI(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function bi(){return bi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},bi.apply(null,arguments)}function OE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function St(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?OE(Object(n),!0).forEach(function(a){kI(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):OE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function kI(e,t,n){return(t=_I(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function _I(e){var t=DI(e,"string");return typeof t=="symbol"?t:t+""}function DI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var U0={x:0,y:0,width:0,height:0,viewBox:{x:0,y:0,width:0,height:0},orientation:"bottom",ticks:[],stroke:"#666",tickLine:!0,axisLine:!0,tick:!0,mirror:!1,minTickGap:5,tickSize:6,tickMargin:2,interval:"preserveEnd"};function zI(e){var{x:t,y:n,width:a,height:o,orientation:u,mirror:s,axisLine:f,otherSvgProps:d}=e;if(!f)return null;var h=St(St(St({},d),gr(f)),{},{fill:"none"});if(u==="top"||u==="bottom"){var p=+(u==="top"&&!s||u==="bottom"&&s);h=St(St({},h),{},{x1:t,y1:n+p*o,x2:t+a,y2:n+p*o})}else{var g=+(u==="left"&&!s||u==="right"&&s);h=St(St({},h),{},{x1:t+g*a,y1:n,x2:t+g*a,y2:n+o})}return x.createElement("line",bi({},h,{className:nt("recharts-cartesian-axis-line",Ef(f,"className"))}))}function PI(e,t,n,a,o,u,s,f,d){var h,p,g,y,b,S,E=f?-1:1,w=e.tickSize||s,j=we(e.tickCoord)?e.tickCoord:e.coordinate;switch(u){case"top":h=p=e.coordinate,y=n+ +!f*o,g=y-E*w,S=g-E*d,b=j;break;case"left":g=y=e.coordinate,p=t+ +!f*a,h=p-E*w,b=h-E*d,S=j;break;case"right":g=y=e.coordinate,p=t+ +f*a,h=p+E*w,b=h+E*d,S=j;break;default:h=p=e.coordinate,y=n+ +f*o,g=y+E*w,S=g+E*d,b=j;break}return{line:{x1:h,y1:g,x2:p,y2:y},tick:{x:b,y:S}}}function NI(e,t){switch(e){case"left":return t?"start":"end";case"right":return t?"end":"start";default:return"middle"}}function RI(e,t){switch(e){case"left":case"right":return"middle";case"top":return t?"start":"end";default:return t?"end":"start"}}function LI(e){var{option:t,tickProps:n,value:a}=e,o,u=nt(n.className,"recharts-cartesian-axis-tick-value");if(x.isValidElement(t))o=x.cloneElement(t,St(St({},n),{},{className:u}));else if(typeof t=="function")o=t(St(St({},n),{},{className:u}));else{var s="recharts-cartesian-axis-tick-value";typeof t!="boolean"&&(s=nt(s,t?.className)),o=x.createElement(P0,bi({},n,{className:s}),a)}return o}function $I(e){var{ticks:t=[],tick:n,tickLine:a,stroke:o,tickFormatter:u,unit:s,padding:f,tickTextProps:d,orientation:h,mirror:p,x:g,y,width:b,height:S,tickSize:E,tickMargin:w,fontSize:j,letterSpacing:M,getTicksConfig:k,events:N}=e,D=$0(St(St({},k),{},{ticks:t}),j,M),$=NI(h,p),Y=RI(h,p),Z=gr(k),W=xf(n),le={};typeof a=="object"&&(le=a);var te=St(St({},Z),{},{fill:"none"},le),ae=D.map((ce,me)=>{var{line:ve,tick:L}=PI(ce,g,y,b,S,h,E,p,w),K=St(St(St(St({textAnchor:$,verticalAnchor:Y},Z),{},{stroke:"none",fill:o},W),L),{},{index:me,payload:ce,visibleTicksCount:D.length,tickFormatter:u,padding:f},d);return x.createElement(zo,bi({className:"recharts-cartesian-axis-tick",key:"tick-".concat(ce.value,"-").concat(ce.coordinate,"-").concat(ce.tickCoord)},Ez(N,ce,me)),a&&x.createElement("line",bi({},te,ve,{className:nt("recharts-cartesian-axis-tick-line",Ef(a,"className"))})),n&&x.createElement(LI,{option:n,tickProps:K,value:"".concat(typeof u=="function"?u(ce.value,me):ce.value).concat(s||"")}))});return ae.length>0?x.createElement("g",{className:"recharts-cartesian-axis-ticks"},ae):null}var UI=x.forwardRef((e,t)=>{var{axisLine:n,width:a,height:o,className:u,hide:s,ticks:f}=e,d=Yg(e,TI),[h,p]=x.useState(""),[g,y]=x.useState(""),b=x.useRef(null);x.useImperativeHandle(t,()=>({getCalculatedWidth:()=>{var E;return OI({ticks:b.current,label:(E=e.labelRef)===null||E===void 0?void 0:E.current,labelGapWithTick:5,tickSize:e.tickSize,tickMargin:e.tickMargin})}}));var S=x.useCallback(E=>{if(E){var w=E.getElementsByClassName("recharts-cartesian-axis-tick-value");b.current=w;var j=w[0];if(j){var M=window.getComputedStyle(j),k=M.fontSize,N=M.letterSpacing;(k!==h||N!==g)&&(p(k),y(N))}}},[h,g]);return s||a!=null&&a<=0||o!=null&&o<=0?null:x.createElement(zo,{className:nt("recharts-cartesian-axis",u),ref:S},x.createElement(zI,{x:e.x,y:e.y,width:a,height:o,orientation:e.orientation,mirror:e.mirror,axisLine:n,otherSvgProps:gr(e)}),x.createElement($I,{ticks:f,tick:e.tick,tickLine:e.tickLine,stroke:e.stroke,tickFormatter:e.tickFormatter,unit:e.unit,padding:e.padding,tickTextProps:e.tickTextProps,orientation:e.orientation,mirror:e.mirror,x:e.x,y:e.y,width:e.width,height:e.height,tickSize:e.tickSize,tickMargin:e.tickMargin,fontSize:h,letterSpacing:g,getTicksConfig:e,events:d}),x.createElement(GU,{x:e.x,y:e.y,width:e.width,height:e.height},x.createElement(tB,{label:e.label,labelRef:e.labelRef}),e.children))}),BI=x.memo(UI,(e,t)=>{var{viewBox:n}=e,a=Yg(e,jI),{viewBox:o}=t,u=Yg(t,CI);return Mo(n,o)&&Mo(a,u)}),B0=x.forwardRef((e,t)=>{var n=Yn(e,U0);return x.createElement(BI,bi({},n,{ref:t}))});B0.displayName="CartesianAxis";var II=["x1","y1","x2","y2","key"],qI=["offset"],HI=["xAxisId","yAxisId"],YI=["xAxisId","yAxisId"];function TE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Kt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?TE(Object(n),!0).forEach(function(a){GI(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):TE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function GI(e,t,n){return(t=KI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function KI(e){var t=XI(e,"string");return typeof t=="symbol"?t:t+""}function XI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function si(){return si=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},si.apply(null,arguments)}function uf(e,t){if(e==null)return{};var n,a,o=VI(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function VI(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var ZI=e=>{var{fill:t}=e;if(!t||t==="none")return null;var{fillOpacity:n,x:a,y:o,width:u,height:s,ry:f}=e;return x.createElement("rect",{x:a,y:o,ry:f,width:u,height:s,stroke:"none",fill:t,fillOpacity:n,className:"recharts-cartesian-grid-bg"})};function BC(e,t){var n;if(x.isValidElement(e))n=x.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var{x1:a,y1:o,x2:u,y2:s,key:f}=t,d=uf(t,II),h=gr(d),{offset:p}=h,g=uf(h,qI);n=x.createElement("line",si({},g,{x1:a,y1:o,x2:u,y2:s,fill:"none",key:f}))}return n}function QI(e){var{x:t,width:n,horizontal:a=!0,horizontalPoints:o}=e;if(!a||!o||!o.length)return null;var{xAxisId:u,yAxisId:s}=e,f=uf(e,HI),d=o.map((h,p)=>{var g=Kt(Kt({},f),{},{x1:t,y1:h,x2:t+n,y2:h,key:"line-".concat(p),index:p});return BC(a,g)});return x.createElement("g",{className:"recharts-cartesian-grid-horizontal"},d)}function FI(e){var{y:t,height:n,vertical:a=!0,verticalPoints:o}=e;if(!a||!o||!o.length)return null;var{xAxisId:u,yAxisId:s}=e,f=uf(e,YI),d=o.map((h,p)=>{var g=Kt(Kt({},f),{},{x1:h,y1:t,x2:h,y2:t+n,key:"line-".concat(p),index:p});return BC(a,g)});return x.createElement("g",{className:"recharts-cartesian-grid-vertical"},d)}function WI(e){var{horizontalFill:t,fillOpacity:n,x:a,y:o,width:u,height:s,horizontalPoints:f,horizontal:d=!0}=e;if(!d||!t||!t.length)return null;var h=f.map(g=>Math.round(g+o-o)).sort((g,y)=>g-y);o!==h[0]&&h.unshift(0);var p=h.map((g,y)=>{var b=!h[y+1],S=b?o+s-g:h[y+1]-g;if(S<=0)return null;var E=y%t.length;return x.createElement("rect",{key:"react-".concat(y),y:g,x:a,height:S,width:u,stroke:"none",fill:t[E],fillOpacity:n,className:"recharts-cartesian-grid-bg"})});return x.createElement("g",{className:"recharts-cartesian-gridstripes-horizontal"},p)}function JI(e){var{vertical:t=!0,verticalFill:n,fillOpacity:a,x:o,y:u,width:s,height:f,verticalPoints:d}=e;if(!t||!n||!n.length)return null;var h=d.map(g=>Math.round(g+o-o)).sort((g,y)=>g-y);o!==h[0]&&h.unshift(0);var p=h.map((g,y)=>{var b=!h[y+1],S=b?o+s-g:h[y+1]-g;if(S<=0)return null;var E=y%n.length;return x.createElement("rect",{key:"react-".concat(y),x:g,y:u,width:S,height:f,stroke:"none",fill:n[E],fillOpacity:a,className:"recharts-cartesian-grid-bg"})});return x.createElement("g",{className:"recharts-cartesian-gridstripes-vertical"},p)}var eq=(e,t)=>{var{xAxis:n,width:a,height:o,offset:u}=e;return LO($0(Kt(Kt(Kt({},U0),n),{},{ticks:$O(n),viewBox:{x:0,y:0,width:a,height:o}})),u.left,u.left+u.width,t)},tq=(e,t)=>{var{yAxis:n,width:a,height:o,offset:u}=e;return LO($0(Kt(Kt(Kt({},U0),n),{},{ticks:$O(n),viewBox:{x:0,y:0,width:a,height:o}})),u.top,u.top+u.height,t)},nq={horizontal:!0,vertical:!0,horizontalPoints:[],verticalPoints:[],stroke:"#ccc",fill:"none",verticalFill:[],horizontalFill:[],xAxisId:0,yAxisId:0};function IC(e){var t=KO(),n=XO(),a=GO(),o=Kt(Kt({},Yn(e,nq)),{},{x:we(e.x)?e.x:a.left,y:we(e.y)?e.y:a.top,width:we(e.width)?e.width:a.width,height:we(e.height)?e.height:a.height}),{xAxisId:u,yAxisId:s,x:f,y:d,width:h,height:p,syncWithTicks:g,horizontalValues:y,verticalValues:b}=o,S=Tn(),E=ge(W=>H2(W,"xAxis",u,S)),w=ge(W=>H2(W,"yAxis",s,S));if(!we(h)||h<=0||!we(p)||p<=0||!we(f)||f!==+f||!we(d)||d!==+d)return null;var j=o.verticalCoordinatesGenerator||eq,M=o.horizontalCoordinatesGenerator||tq,{horizontalPoints:k,verticalPoints:N}=o;if((!k||!k.length)&&typeof M=="function"){var D=y&&y.length,$=M({yAxis:w?Kt(Kt({},w),{},{ticks:D?y:w.ticks}):void 0,width:t,height:n,offset:a},D?!0:g);qs(Array.isArray($),"horizontalCoordinatesGenerator should return Array but instead it returned [".concat(typeof $,"]")),Array.isArray($)&&(k=$)}if((!N||!N.length)&&typeof j=="function"){var Y=b&&b.length,Z=j({xAxis:E?Kt(Kt({},E),{},{ticks:Y?b:E.ticks}):void 0,width:t,height:n,offset:a},Y?!0:g);qs(Array.isArray(Z),"verticalCoordinatesGenerator should return Array but instead it returned [".concat(typeof Z,"]")),Array.isArray(Z)&&(N=Z)}return x.createElement("g",{className:"recharts-cartesian-grid"},x.createElement(ZI,{fill:o.fill,fillOpacity:o.fillOpacity,x:o.x,y:o.y,width:o.width,height:o.height,ry:o.ry}),x.createElement(WI,si({},o,{horizontalPoints:k})),x.createElement(JI,si({},o,{verticalPoints:N})),x.createElement(QI,si({},o,{offset:a,horizontalPoints:k,xAxis:E,yAxis:w})),x.createElement(FI,si({},o,{offset:a,verticalPoints:N,xAxis:E,yAxis:w})))}IC.displayName="CartesianGrid";var qC=(e,t,n,a)=>Gj(e,"xAxis",t,a),HC=(e,t,n,a)=>Yj(e,"xAxis",t,a),YC=(e,t,n,a)=>Gj(e,"yAxis",n,a),GC=(e,t,n,a)=>Yj(e,"yAxis",n,a),rq=G([rt,qC,YC,HC,GC],(e,t,n,a,o)=>$a(e,"xAxis")?xg(t,a,!1):xg(n,o,!1)),aq=(e,t,n,a,o)=>o;function iq(e){return e.type==="line"}var oq=G([hj,aq],(e,t)=>e.filter(iq).find(n=>n.id===t)),lq=G([rt,qC,YC,HC,GC,oq,rq,o0],(e,t,n,a,o,u,s,f)=>{var{chartData:d,dataStartIndex:h,dataEndIndex:p}=f;if(!(u==null||t==null||n==null||a==null||o==null||a.length===0||o.length===0||s==null)){var{dataKey:g,data:y}=u,b;if(y!=null&&y.length>0?b=y:b=d?.slice(h,p+1),b!=null)return kq({layout:e,xAxis:t,yAxis:n,xAxisTicks:a,yAxisTicks:o,dataKey:g,bandSize:s,displayedData:b})}});function uq(e){var t=xf(e),n=3,a=2;if(t!=null){var{r:o,strokeWidth:u}=t,s=Number(o),f=Number(u);return(Number.isNaN(s)||s<0)&&(s=n),(Number.isNaN(f)||f<0)&&(f=a),{r:s,strokeWidth:f}}return{r:n,strokeWidth:a}}var cq=["id"],sq=["type","layout","connectNulls","needClip"],fq=["activeDot","animateNewValues","animationBegin","animationDuration","animationEasing","connectNulls","dot","hide","isAnimationActive","label","legendType","xAxisId","yAxisId","id"];function jE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function wn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?jE(Object(n),!0).forEach(function(a){dq(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):jE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function dq(e,t,n){return(t=hq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function hq(e){var t=pq(e,"string");return typeof t=="symbol"?t:t+""}function pq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function I0(e,t){if(e==null)return{};var n,a,o=mq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function mq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function xi(){return xi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},xi.apply(null,arguments)}var gq=e=>{var{dataKey:t,name:n,stroke:a,legendType:o,hide:u}=e;return[{inactive:u,dataKey:t,type:o,color:a,value:UO(n,t),payload:e}]};function vq(e){var{dataKey:t,data:n,stroke:a,strokeWidth:o,fill:u,name:s,hide:f,unit:d}=e;return{dataDefinedOnItem:n,positions:void 0,settings:{stroke:a,strokeWidth:o,fill:u,dataKey:t,nameKey:void 0,name:UO(s,t),hide:f,type:e.tooltipType,color:e.stroke,unit:d}}}var KC=(e,t)=>"".concat(t,"px ").concat(e-t,"px");function yq(e,t){for(var n=e.length%2!==0?[...e,0]:e,a=[],o=0;o<t;++o)a=[...a,...n];return a}var bq=(e,t,n)=>{var a=n.reduce((g,y)=>g+y);if(!a)return KC(t,e);for(var o=Math.floor(e/a),u=e%a,s=t-e,f=[],d=0,h=0;d<n.length;h+=n[d],++d)if(h+n[d]>u){f=[...n.slice(0,d),u-h];break}var p=f.length%2===0?[0,s]:[s];return[...yq(n,o),...f,...p].map(g=>"".concat(g,"px")).join(", ")};function xq(e,t){var n;if(x.isValidElement(e))n=x.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var a=nt("recharts-line-dot",typeof e!="boolean"?e.className:"");n=x.createElement(kC,xi({},t,{className:a}))}return n}function wq(e,t){return e==null?!1:t?!0:e.length===1}function Sq(e){var{clipPathId:t,points:n,props:a}=e,{dot:o,dataKey:u,needClip:s}=a;if(!wq(n,o))return null;var{id:f}=a,d=I0(a,cq),h=DC(o),p=gr(d),g=qD(o),y=n.map((S,E)=>{var w=wn(wn(wn({key:"dot-".concat(E),r:3},p),g),{},{index:E,cx:S.x,cy:S.y,dataKey:u,value:S.value,payload:S.payload,points:n});return xq(o,w)}),b={clipPath:s?"url(#clipPath-".concat(h?"":"dots-").concat(t,")"):void 0};return x.createElement(zo,xi({className:"recharts-line-dots",key:"dots"},b),y)}function Eq(e){var{showLabels:t,children:n,points:a}=e,o=x.useMemo(()=>a?.map(u=>{var s={x:u.x,y:u.y,width:0,height:0};return wn(wn({},s),{},{value:u.value,payload:u.payload,viewBox:s,parentViewBox:void 0,fill:void 0})}),[a]);return x.createElement(dB,{value:t?o:null},n)}function CE(e){var{clipPathId:t,pathRef:n,points:a,strokeDasharray:o,props:u}=e,{type:s,layout:f,connectNulls:d,needClip:h}=u,p=I0(u,sq),g=wn(wn({},In(p)),{},{fill:"none",className:"recharts-line-curve",clipPath:h?"url(#clipPath-".concat(t,")"):void 0,points:a,type:s,layout:f,connectNulls:d,strokeDasharray:o??u.strokeDasharray});return x.createElement(x.Fragment,null,a?.length>1&&x.createElement(QO,xi({},g,{pathRef:n})),x.createElement(Sq,{points:a,clipPathId:t,props:u}))}function Aq(e){try{return e&&e.getTotalLength&&e.getTotalLength()||0}catch{return 0}}function Oq(e){var{clipPathId:t,props:n,pathRef:a,previousPointsRef:o,longestAnimatedLengthRef:u}=e,{points:s,strokeDasharray:f,isAnimationActive:d,animationBegin:h,animationDuration:p,animationEasing:g,animateNewValues:y,width:b,height:S,onAnimationEnd:E,onAnimationStart:w}=n,j=o.current,M=tT(n,"recharts-line-"),[k,N]=x.useState(!1),D=!k,$=x.useCallback(()=>{typeof E=="function"&&E(),N(!1)},[E]),Y=x.useCallback(()=>{typeof w=="function"&&w(),N(!0)},[w]),Z=Aq(a.current),W=u.current;return x.createElement(Eq,{points:s,showLabels:D},n.children,x.createElement(eT,{animationId:M,begin:h,duration:p,isActive:d,easing:g,onAnimationEnd:$,onAnimationStart:Y,key:M},le=>{var te=Lr(W,Z+W,le),ae=Math.min(te,Z),ce;if(d)if(f){var me="".concat(f).split(/[,\s]+/gim).map(K=>parseFloat(K));ce=bq(ae,Z,me)}else ce=KC(Z,ae);else ce=f==null?void 0:String(f);if(j){var ve=j.length/s.length,L=le===1?s:s.map((K,oe)=>{var ue=Math.floor(oe*ve);if(j[ue]){var Ae=j[ue];return wn(wn({},K),{},{x:Lr(Ae.x,K.x,le),y:Lr(Ae.y,K.y,le)})}return y?wn(wn({},K),{},{x:Lr(b*2,K.x,le),y:Lr(S/2,K.y,le)}):wn(wn({},K),{},{x:K.x,y:K.y})});return o.current=L,x.createElement(CE,{props:n,points:L,clipPathId:t,pathRef:a,strokeDasharray:ce})}return le>0&&Z>0&&(o.current=s,u.current=ae),x.createElement(CE,{props:n,points:s,clipPathId:t,pathRef:a,strokeDasharray:ce})}),x.createElement(mB,{label:n.label}))}function Tq(e){var{clipPathId:t,props:n}=e,a=x.useRef(null),o=x.useRef(0),u=x.useRef(null);return x.createElement(Oq,{props:n,clipPathId:t,previousPointsRef:a,longestAnimatedLengthRef:o,pathRef:u})}var jq=(e,t)=>({x:e.x,y:e.y,value:e.value,errorVal:Jt(e.payload,t)});class Cq extends x.Component{render(){var{hide:t,dot:n,points:a,className:o,xAxisId:u,yAxisId:s,top:f,left:d,width:h,height:p,id:g,needClip:y}=this.props;if(t)return null;var b=nt("recharts-line",o),S=g,{r:E,strokeWidth:w}=uq(n),j=DC(n),M=E*2+w;return x.createElement(x.Fragment,null,x.createElement(zo,{className:b},y&&x.createElement("defs",null,x.createElement(aI,{clipPathId:S,xAxisId:u,yAxisId:s}),!j&&x.createElement("clipPath",{id:"clipPath-dots-".concat(S)},x.createElement("rect",{x:d-M/2,y:f-M/2,width:h+M,height:p+M}))),x.createElement(rI,{xAxisId:u,yAxisId:s,data:a,dataPointFormatter:jq,errorBarOffset:0},x.createElement(Tq,{props:this.props,clipPathId:S}))),x.createElement(ZB,{activeDot:this.props.activeDot,points:a,mainColor:this.props.stroke,itemDataKey:this.props.dataKey}))}}var XC={activeDot:!0,animateNewValues:!0,animationBegin:0,animationDuration:1500,animationEasing:"ease",connectNulls:!1,dot:!0,fill:"#fff",hide:!1,isAnimationActive:!Po.isSsr,label:!1,legendType:"line",stroke:"#3182bd",strokeWidth:1,xAxisId:0,yAxisId:0};function Mq(e){var t=Yn(e,XC),{activeDot:n,animateNewValues:a,animationBegin:o,animationDuration:u,animationEasing:s,connectNulls:f,dot:d,hide:h,isAnimationActive:p,label:g,legendType:y,xAxisId:b,yAxisId:S,id:E}=t,w=I0(t,fq),{needClip:j}=RC(b,S),M=R0(),k=Rv(),N=Tn(),D=ge(le=>lq(le,b,S,N,E));if(k!=="horizontal"&&k!=="vertical"||D==null||M==null)return null;var{height:$,width:Y,x:Z,y:W}=M;return x.createElement(Cq,xi({},w,{id:E,connectNulls:f,dot:d,activeDot:n,animateNewValues:a,animationBegin:o,animationDuration:u,animationEasing:s,isAnimationActive:p,hide:h,label:g,legendType:y,xAxisId:b,yAxisId:S,points:D,layout:k,height:$,width:Y,left:Z,top:W,needClip:j}))}function kq(e){var{layout:t,xAxis:n,yAxis:a,xAxisTicks:o,yAxisTicks:u,dataKey:s,bandSize:f,displayedData:d}=e;return d.map((h,p)=>{var g=Jt(h,s);if(t==="horizontal"){var y=wS({axis:n,ticks:o,bandSize:f,entry:h,index:p}),b=Dt(g)?null:a.scale(g);return{x:y,y:b,value:g,payload:h}}var S=Dt(g)?null:n.scale(g),E=wS({axis:a,ticks:u,bandSize:f,entry:h,index:p});return S==null||E==null?null:{x:S,y:E,value:g,payload:h}}).filter(Boolean)}function _q(e){var t=Yn(e,XC),n=Tn();return x.createElement(OB,{id:t.id,type:"line"},a=>x.createElement(x.Fragment,null,x.createElement(xB,{legendPayload:gq(t)}),x.createElement(yB,{fn:vq,args:t}),x.createElement(_B,{type:"line",id:a,data:t.data,xAxisId:t.xAxisId,yAxisId:t.yAxisId,zAxisId:0,dataKey:t.dataKey,hide:t.hide,isPanorama:n}),x.createElement(Mq,xi({},t,{id:a}))))}var VC=x.memo(_q);VC.displayName="Line";var Dq=["dangerouslySetInnerHTML","ticks"],zq=["id"],Pq=["domain"],Nq=["domain"];function Gg(){return Gg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Gg.apply(null,arguments)}function cf(e,t){if(e==null)return{};var n,a,o=Rq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function Rq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Lq(e){var t=Xt();return x.useLayoutEffect(()=>(t(RB(e)),()=>{t(LB(e))}),[e,t]),null}var $q=e=>{var{xAxisId:t,className:n}=e,a=ge(IO),o=Tn(),u="xAxis",s=ge(w=>Io(w,u,t,o)),f=ge(w=>Hj(w,u,t,o)),d=ge(w=>g9(w,t)),h=ge(w=>S9(w,t)),p=ge(w=>cj(w,t));if(d==null||h==null||p==null)return null;var{dangerouslySetInnerHTML:g,ticks:y}=e,b=cf(e,Dq),{id:S}=p,E=cf(p,zq);return x.createElement(B0,Gg({},b,E,{scale:s,x:h.x,y:h.y,width:d.width,height:d.height,className:nt("recharts-".concat(u," ").concat(u),n),viewBox:a,ticks:f}))},Uq={allowDataOverflow:yn.allowDataOverflow,allowDecimals:yn.allowDecimals,allowDuplicatedCategory:yn.allowDuplicatedCategory,height:yn.height,hide:!1,mirror:yn.mirror,orientation:yn.orientation,padding:yn.padding,reversed:yn.reversed,scale:yn.scale,tickCount:yn.tickCount,type:yn.type,xAxisId:0},Bq=e=>{var t,n,a,o,u,s=Yn(e,Uq);return x.createElement(x.Fragment,null,x.createElement(Lq,{interval:(t=s.interval)!==null&&t!==void 0?t:"preserveEnd",id:s.xAxisId,scale:s.scale,type:s.type,padding:s.padding,allowDataOverflow:s.allowDataOverflow,domain:s.domain,dataKey:s.dataKey,allowDuplicatedCategory:s.allowDuplicatedCategory,allowDecimals:s.allowDecimals,tickCount:s.tickCount,includeHidden:(n=s.includeHidden)!==null&&n!==void 0?n:!1,reversed:s.reversed,ticks:s.ticks,height:s.height,orientation:s.orientation,mirror:s.mirror,hide:s.hide,unit:s.unit,name:s.name,angle:(a=s.angle)!==null&&a!==void 0?a:0,minTickGap:(o=s.minTickGap)!==null&&o!==void 0?o:5,tick:(u=s.tick)!==null&&u!==void 0?u:!0,tickFormatter:s.tickFormatter}),x.createElement($q,s))},Iq=(e,t)=>{var{domain:n}=e,a=cf(e,Pq),{domain:o}=t,u=cf(t,Nq);return Mo(a,u)?Array.isArray(n)&&n.length===2&&Array.isArray(o)&&o.length===2?n[0]===o[0]&&n[1]===o[1]:Mo({domain:n},{domain:o}):!1},ZC=x.memo(Bq,Iq);ZC.displayName="XAxis";var qq=["dangerouslySetInnerHTML","ticks"],Hq=["id"],Yq=["domain"],Gq=["domain"];function Kg(){return Kg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Kg.apply(null,arguments)}function sf(e,t){if(e==null)return{};var n,a,o=Kq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function Kq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Xq(e){var t=Xt();return x.useLayoutEffect(()=>(t($B(e)),()=>{t(UB(e))}),[e,t]),null}var Vq=e=>{var{yAxisId:t,className:n,width:a,label:o}=e,u=x.useRef(null),s=x.useRef(null),f=ge(IO),d=Tn(),h=Xt(),p="yAxis",g=ge(D=>Io(D,p,t,d)),y=ge(D=>O9(D,t)),b=ge(D=>A9(D,t)),S=ge(D=>Hj(D,p,t,d)),E=ge(D=>sj(D,t));if(x.useLayoutEffect(()=>{if(!(a!=="auto"||!y||N0(o)||x.isValidElement(o)||E==null)){var D=u.current;if(D){var $=D.getCalculatedWidth();Math.round(y.width)!==Math.round($)&&h(BB({id:t,width:$}))}}},[S,y,h,o,t,a,E]),y==null||b==null||E==null)return null;var{dangerouslySetInnerHTML:w,ticks:j}=e,M=sf(e,qq),{id:k}=E,N=sf(E,Hq);return x.createElement(B0,Kg({},M,N,{ref:u,labelRef:s,scale:g,x:b.x,y:b.y,tickTextProps:a==="auto"?{width:void 0}:{width:a},width:y.width,height:y.height,className:nt("recharts-".concat(p," ").concat(p),n),viewBox:f,ticks:S}))},Zq={allowDataOverflow:bn.allowDataOverflow,allowDecimals:bn.allowDecimals,allowDuplicatedCategory:bn.allowDuplicatedCategory,hide:!1,mirror:bn.mirror,orientation:bn.orientation,padding:bn.padding,reversed:bn.reversed,scale:bn.scale,tickCount:bn.tickCount,type:bn.type,width:bn.width,yAxisId:0},Qq=e=>{var t,n,a,o,u,s=Yn(e,Zq);return x.createElement(x.Fragment,null,x.createElement(Xq,{interval:(t=s.interval)!==null&&t!==void 0?t:"preserveEnd",id:s.yAxisId,scale:s.scale,type:s.type,domain:s.domain,allowDataOverflow:s.allowDataOverflow,dataKey:s.dataKey,allowDuplicatedCategory:s.allowDuplicatedCategory,allowDecimals:s.allowDecimals,tickCount:s.tickCount,padding:s.padding,includeHidden:(n=s.includeHidden)!==null&&n!==void 0?n:!1,reversed:s.reversed,ticks:s.ticks,width:s.width,orientation:s.orientation,mirror:s.mirror,hide:s.hide,unit:s.unit,name:s.name,angle:(a=s.angle)!==null&&a!==void 0?a:0,minTickGap:(o=s.minTickGap)!==null&&o!==void 0?o:5,tick:(u=s.tick)!==null&&u!==void 0?u:!0,tickFormatter:s.tickFormatter}),x.createElement(Vq,s))},Fq=(e,t)=>{var{domain:n}=e,a=sf(e,Yq),{domain:o}=t,u=sf(t,Gq);return Mo(a,u)?Array.isArray(n)&&n.length===2&&Array.isArray(o)&&o.length===2?n[0]===o[0]&&n[1]===o[1]:Mo({domain:n},{domain:o}):!1},QC=x.memo(Qq,Fq);QC.displayName="YAxis";var Vm={exports:{}},Zm={};/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ME;function Wq(){if(ME)return Zm;ME=1;var e=pf();function t(d,h){return d===h&&(d!==0||1/d===1/h)||d!==d&&h!==h}var n=typeof Object.is=="function"?Object.is:t,a=e.useSyncExternalStore,o=e.useRef,u=e.useEffect,s=e.useMemo,f=e.useDebugValue;return Zm.useSyncExternalStoreWithSelector=function(d,h,p,g,y){var b=o(null);if(b.current===null){var S={hasValue:!1,value:null};b.current=S}else S=b.current;b=s(function(){function w(D){if(!j){if(j=!0,M=D,D=g(D),y!==void 0&&S.hasValue){var $=S.value;if(y($,D))return k=$}return k=D}if($=k,n(M,D))return $;var Y=g(D);return y!==void 0&&y($,Y)?(M=D,$):(M=D,k=Y)}var j=!1,M,k,N=p===void 0?null:p;return[function(){return w(h())},N===null?void 0:function(){return w(N())}]},[h,p,g,y]);var E=a(d,b[0],b[1]);return u(function(){S.hasValue=!0,S.value=E},[E]),f(E),E},Zm}var kE;function Jq(){return kE||(kE=1,Vm.exports=Wq()),Vm.exports}Jq();function eH(e){e()}function tH(){let e=null,t=null;return{clear(){e=null,t=null},notify(){eH(()=>{let n=e;for(;n;)n.callback(),n=n.next})},get(){const n=[];let a=e;for(;a;)n.push(a),a=a.next;return n},subscribe(n){let a=!0;const o=t={callback:n,next:null,prev:t};return o.prev?o.prev.next=o:e=o,function(){!a||e===null||(a=!1,o.next?o.next.prev=o.prev:t=o.prev,o.prev?o.prev.next=o.next:e=o.next)}}}}var _E={notify(){},get:()=>[]};function nH(e,t){let n,a=_E,o=0,u=!1;function s(E){p();const w=a.subscribe(E);let j=!1;return()=>{j||(j=!0,w(),g())}}function f(){a.notify()}function d(){S.onStateChange&&S.onStateChange()}function h(){return u}function p(){o++,n||(n=e.subscribe(d),a=tH())}function g(){o--,n&&o===0&&(n(),n=void 0,a.clear(),a=_E)}function y(){u||(u=!0,p())}function b(){u&&(u=!1,g())}const S={addNestedSub:s,notifyNestedSubs:f,handleChangeWrapper:d,isSubscribed:h,trySubscribe:y,tryUnsubscribe:b,getListeners:()=>a};return S}var rH=()=>typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",aH=rH(),iH=()=>typeof navigator<"u"&&navigator.product==="ReactNative",oH=iH(),lH=()=>aH||oH?x.useLayoutEffect:x.useEffect,uH=lH(),Qm=Symbol.for("react-redux-context"),Fm=typeof globalThis<"u"?globalThis:{};function cH(){if(!x.createContext)return{};const e=Fm[Qm]??(Fm[Qm]=new Map);let t=e.get(x.createContext);return t||(t=x.createContext(null),e.set(x.createContext,t)),t}var sH=cH();function fH(e){const{children:t,context:n,serverState:a,store:o}=e,u=x.useMemo(()=>{const d=nH(o);return{store:o,subscription:d,getServerState:a?()=>a:void 0}},[o,a]),s=x.useMemo(()=>o.getState(),[o]);uH(()=>{const{subscription:d}=u;return d.onStateChange=d.notifyNestedSubs,d.trySubscribe(),s!==o.getState()&&d.notifyNestedSubs(),()=>{d.tryUnsubscribe(),d.onStateChange=void 0}},[u,s]);const f=n||sH;return x.createElement(f.Provider,{value:u},t)}var dH=fH,hH=(e,t)=>t,q0=G([hH,rt,ij,Ot,lC,aa,k$,It],N$),H0=e=>{var t=e.currentTarget.getBoundingClientRect(),n=t.width/e.currentTarget.offsetWidth,a=t.height/e.currentTarget.offsetHeight;return{chartX:Math.round((e.clientX-t.left)/n),chartY:Math.round((e.clientY-t.top)/a)}},FC=qn("mouseClick"),WC=bu();WC.startListening({actionCreator:FC,effect:(e,t)=>{var n=e.payload,a=q0(t.getState(),H0(n));a?.activeIndex!=null&&t.dispatch(L9({activeIndex:a.activeIndex,activeDataKey:void 0,activeCoordinate:a.activeCoordinate}))}});var Xg=qn("mouseMove"),JC=bu();JC.startListening({actionCreator:Xg,effect:(e,t)=>{var n=e.payload,a=t.getState(),o=O0(a,a.tooltip.settings.shared),u=q0(a,H0(n));o==="axis"&&(u?.activeIndex!=null?t.dispatch(Wj({activeIndex:u.activeIndex,activeDataKey:void 0,activeCoordinate:u.activeCoordinate})):t.dispatch(Fj()))}});var DE={accessibilityLayer:!0,barCategoryGap:"10%",barGap:4,barSize:void 0,className:void 0,maxBarSize:void 0,stackOffset:"none",syncId:void 0,syncMethod:"index"},eM=On({name:"rootProps",initialState:DE,reducers:{updateOptions:(e,t)=>{var n;e.accessibilityLayer=t.payload.accessibilityLayer,e.barCategoryGap=t.payload.barCategoryGap,e.barGap=(n=t.payload.barGap)!==null&&n!==void 0?n:DE.barGap,e.barSize=t.payload.barSize,e.maxBarSize=t.payload.maxBarSize,e.stackOffset=t.payload.stackOffset,e.syncId=t.payload.syncId,e.syncMethod=t.payload.syncMethod,e.className=t.payload.className}}}),pH=eM.reducer,{updateOptions:mH}=eM.actions,tM=On({name:"polarOptions",initialState:null,reducers:{updatePolarOptions:(e,t)=>t.payload}}),{updatePolarOptions:vK}=tM.actions,gH=tM.reducer,nM=qn("keyDown"),rM=qn("focus"),Y0=bu();Y0.startListening({actionCreator:nM,effect:(e,t)=>{var n=t.getState(),a=n.rootProps.accessibilityLayer!==!1;if(a){var{keyboardInteraction:o}=n.tooltip,u=e.payload;if(!(u!=="ArrowRight"&&u!=="ArrowLeft"&&u!=="Enter")){var s=Number(T0(o,Ho(n))),f=aa(n);if(u==="Enter"){var d=af(n,"axis","hover",String(o.index));t.dispatch(Ug({active:!o.active,activeIndex:o.index,activeDataKey:o.dataKey,activeCoordinate:d}));return}var h=M9(n),p=h==="left-to-right"?1:-1,g=u==="ArrowRight"?1:-1,y=s+g*p;if(!(f==null||y>=f.length||y<0)){var b=af(n,"axis","hover",String(y));t.dispatch(Ug({active:!0,activeIndex:y.toString(),activeDataKey:void 0,activeCoordinate:b}))}}}}});Y0.startListening({actionCreator:rM,effect:(e,t)=>{var n=t.getState(),a=n.rootProps.accessibilityLayer!==!1;if(a){var{keyboardInteraction:o}=n.tooltip;if(!o.active&&o.index==null){var u="0",s=af(n,"axis","hover",String(u));t.dispatch(Ug({activeDataKey:void 0,active:!0,activeIndex:u,activeCoordinate:s}))}}}});var Ln=qn("externalEvent"),aM=bu();aM.startListening({actionCreator:Ln,effect:(e,t)=>{if(e.payload.handler!=null){var n=t.getState(),a={activeCoordinate:x$(n),activeDataKey:y$(n),activeIndex:pu(n),activeLabel:sC(n),activeTooltipIndex:pu(n),isTooltipActive:w$(n)};e.payload.handler(a,e.payload.reactEvent)}}});var vH=G([qo],e=>e.tooltipItemPayloads),yH=G([vH,Mu,(e,t,n)=>t,(e,t,n)=>n],(e,t,n,a)=>{var o=e.find(f=>f.settings.dataKey===a);if(o!=null){var{positions:u}=o;if(u!=null){var s=t(u,n);return s}}}),iM=qn("touchMove"),oM=bu();oM.startListening({actionCreator:iM,effect:(e,t)=>{var n=e.payload,a=t.getState(),o=O0(a,a.tooltip.settings.shared);if(o==="axis"){var u=q0(a,H0({clientX:n.touches[0].clientX,clientY:n.touches[0].clientY,currentTarget:n.currentTarget}));u?.activeIndex!=null&&t.dispatch(Wj({activeIndex:u.activeIndex,activeDataKey:void 0,activeCoordinate:u.activeCoordinate}))}else if(o==="item"){var s,f=n.touches[0],d=document.elementFromPoint(f.clientX,f.clientY);if(!d||!d.getAttribute)return;var h=d.getAttribute(B8),p=(s=d.getAttribute(I8))!==null&&s!==void 0?s:void 0,g=yH(t.getState(),h,p);t.dispatch(R9({activeDataKey:p,activeIndex:h,activeCoordinate:g}))}}});var bH=fO({brush:oI,cartesianAxis:IB,chartData:W$,errorBars:FB,graphicalItems:kB,layout:d8,legend:bN,options:X$,polarAxis:vB,polarOptions:gH,referenceElements:hI,rootProps:pH,tooltip:$9}),xH=function(t){return LP({reducer:bH,preloadedState:t,middleware:n=>n({serializableCheck:!1}).concat([WC.middleware,JC.middleware,Y0.middleware,aM.middleware,oM.middleware]),enhancers:n=>{var a=n;return typeof n=="function"&&(a=n()),a.concat(EO({type:"raf"}))},devTools:Po.devToolsEnabled})};function wH(e){var{preloadedState:t,children:n,reduxStoreName:a}=e,o=Tn(),u=x.useRef(null);if(o)return n;u.current==null&&(u.current=xH(t));var s=Cv;return x.createElement(dH,{context:s,store:u.current},n)}function SH(e){var{layout:t,margin:n}=e,a=Xt(),o=Tn();return x.useEffect(()=>{o||(a(c8(t)),a(u8(n)))},[a,o,t,n]),null}function EH(e){var t=Xt();return x.useEffect(()=>{t(mH(e))},[t,e]),null}var AH=["children"];function OH(e,t){if(e==null)return{};var n,a,o=TH(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function TH(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function ff(){return ff=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},ff.apply(null,arguments)}var jH={width:"100%",height:"100%",display:"block"},CH=x.forwardRef((e,t)=>{var n=KO(),a=XO(),o=ZO();if(!Oo(n)||!Oo(a))return null;var{children:u,otherAttributes:s,title:f,desc:d}=e,h,p;return typeof s.tabIndex=="number"?h=s.tabIndex:h=o?0:void 0,typeof s.role=="string"?p=s.role:p=o?"application":void 0,x.createElement(PA,ff({},s,{title:f,desc:d,role:p,tabIndex:h,width:n,height:a,style:jH,ref:t}),u)}),MH=e=>{var{children:t}=e,n=ge(Df);if(!n)return null;var{width:a,height:o,y:u,x:s}=n;return x.createElement(PA,{width:a,height:o,x:s,y:u},t)},zE=x.forwardRef((e,t)=>{var{children:n}=e,a=OH(e,AH),o=Tn();return o?x.createElement(MH,null,n):x.createElement(CH,ff({ref:t},a),n)});function kH(){var e=Xt(),[t,n]=x.useState(null),a=ge(U8);return x.useEffect(()=>{if(t!=null){var o=t.getBoundingClientRect(),u=o.width/t.offsetWidth;sn(u)&&u!==a&&e(f8(u))}},[t,e,a]),n}function PE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function _H(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?PE(Object(n),!0).forEach(function(a){DH(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):PE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function DH(e,t,n){return(t=zH(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function zH(e){var t=PH(e,"string");return typeof t=="symbol"?t:t+""}function PH(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function wi(){return wi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},wi.apply(null,arguments)}var NH=()=>(lU(),null);function df(e){if(typeof e=="number")return e;if(typeof e=="string"){var t=parseFloat(e);if(!Number.isNaN(t))return t}return 0}var RH=x.forwardRef((e,t)=>{var n,a,o=x.useRef(null),[u,s]=x.useState({containerWidth:df((n=e.style)===null||n===void 0?void 0:n.width),containerHeight:df((a=e.style)===null||a===void 0?void 0:a.height)}),f=x.useCallback((h,p)=>{s(g=>{var y=Math.round(h),b=Math.round(p);return g.containerWidth===y&&g.containerHeight===b?g:{containerWidth:y,containerHeight:b}})},[]),d=x.useCallback(h=>{if(typeof t=="function"&&t(h),h!=null){var{width:p,height:g}=h.getBoundingClientRect();f(p,g);var y=S=>{var{width:E,height:w}=S[0].contentRect;f(E,w)},b=new ResizeObserver(y);b.observe(h),o.current=b}},[t,f]);return x.useEffect(()=>()=>{var h=o.current;h?.disconnect()},[f]),x.createElement(x.Fragment,null,x.createElement(Pf,{width:u.containerWidth,height:u.containerHeight}),x.createElement("div",wi({ref:d},e)))}),LH=x.forwardRef((e,t)=>{var{width:n,height:a}=e,[o,u]=x.useState({containerWidth:df(n),containerHeight:df(a)}),s=x.useCallback((d,h)=>{u(p=>{var g=Math.round(d),y=Math.round(h);return p.containerWidth===g&&p.containerHeight===y?p:{containerWidth:g,containerHeight:y}})},[]),f=x.useCallback(d=>{if(typeof t=="function"&&t(d),d!=null){var{width:h,height:p}=d.getBoundingClientRect();s(h,p)}},[t,s]);return x.createElement(x.Fragment,null,x.createElement(Pf,{width:o.containerWidth,height:o.containerHeight}),x.createElement("div",wi({ref:f},e)))}),$H=x.forwardRef((e,t)=>{var{width:n,height:a}=e;return x.createElement(x.Fragment,null,x.createElement(Pf,{width:n,height:a}),x.createElement("div",wi({ref:t},e)))}),UH=x.forwardRef((e,t)=>{var{width:n,height:a}=e;return Vr(n)||Vr(a)?x.createElement(LH,wi({},e,{ref:t})):x.createElement($H,wi({},e,{ref:t}))});function BH(e){return e===!0?RH:UH}var IH=x.forwardRef((e,t)=>{var{children:n,className:a,height:o,onClick:u,onContextMenu:s,onDoubleClick:f,onMouseDown:d,onMouseEnter:h,onMouseLeave:p,onMouseMove:g,onMouseUp:y,onTouchEnd:b,onTouchMove:S,onTouchStart:E,style:w,width:j,responsive:M,dispatchTouchEvents:k=!0}=e,N=x.useRef(null),D=Xt(),[$,Y]=x.useState(null),[Z,W]=x.useState(null),le=kH(),te=Nv(),ae=te?.width>0?te.width:j,ce=te?.height>0?te.height:o,me=x.useCallback(ee=>{le(ee),typeof t=="function"&&t(ee),Y(ee),W(ee),ee!=null&&(N.current=ee)},[le,t,Y,W]),ve=x.useCallback(ee=>{D(FC(ee)),D(Ln({handler:u,reactEvent:ee}))},[D,u]),L=x.useCallback(ee=>{D(Xg(ee)),D(Ln({handler:h,reactEvent:ee}))},[D,h]),K=x.useCallback(ee=>{D(Fj()),D(Ln({handler:p,reactEvent:ee}))},[D,p]),oe=x.useCallback(ee=>{D(Xg(ee)),D(Ln({handler:g,reactEvent:ee}))},[D,g]),ue=x.useCallback(()=>{D(rM())},[D]),Ae=x.useCallback(ee=>{D(nM(ee.key))},[D]),Ne=x.useCallback(ee=>{D(Ln({handler:s,reactEvent:ee}))},[D,s]),Ce=x.useCallback(ee=>{D(Ln({handler:f,reactEvent:ee}))},[D,f]),Te=x.useCallback(ee=>{D(Ln({handler:d,reactEvent:ee}))},[D,d]),Ge=x.useCallback(ee=>{D(Ln({handler:y,reactEvent:ee}))},[D,y]),Ie=x.useCallback(ee=>{D(Ln({handler:E,reactEvent:ee}))},[D,E]),qt=x.useCallback(ee=>{k&&D(iM(ee)),D(Ln({handler:S,reactEvent:ee}))},[D,k,S]),Vt=x.useCallback(ee=>{D(Ln({handler:b,reactEvent:ee}))},[D,b]),Zt=BH(M);return x.createElement(gC.Provider,{value:$},x.createElement(ZD.Provider,{value:Z},x.createElement(Zt,{width:ae??w?.width,height:ce??w?.height,className:nt("recharts-wrapper",a),style:_H({position:"relative",cursor:"default",width:ae,height:ce},w),onClick:ve,onContextMenu:Ne,onDoubleClick:Ce,onFocus:ue,onKeyDown:Ae,onMouseDown:Te,onMouseEnter:L,onMouseLeave:K,onMouseMove:oe,onMouseUp:Ge,onTouchEnd:Vt,onTouchMove:qt,onTouchStart:Ie,ref:me},x.createElement(NH,null),n)))}),qH=["width","height","responsive","children","className","style","compact","title","desc"];function HH(e,t){if(e==null)return{};var n,a,o=YH(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function YH(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var GH=x.forwardRef((e,t)=>{var{width:n,height:a,responsive:o,children:u,className:s,style:f,compact:d,title:h,desc:p}=e,g=HH(e,qH),y=gr(g);return d?x.createElement(x.Fragment,null,x.createElement(Pf,{width:n,height:a}),x.createElement(zE,{otherAttributes:y,title:h,desc:p},u)):x.createElement(IH,{className:s,style:f,width:n,height:a,responsive:o,onClick:e.onClick,onMouseLeave:e.onMouseLeave,onMouseEnter:e.onMouseEnter,onMouseMove:e.onMouseMove,onMouseDown:e.onMouseDown,onMouseUp:e.onMouseUp,onContextMenu:e.onContextMenu,onDoubleClick:e.onDoubleClick,onTouchStart:e.onTouchStart,onTouchMove:e.onTouchMove,onTouchEnd:e.onTouchEnd},x.createElement(zE,{otherAttributes:y,title:h,desc:p,ref:t},x.createElement(mI,null,u)))});function Vg(){return Vg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Vg.apply(null,arguments)}var KH={top:5,right:5,bottom:5,left:5},XH={accessibilityLayer:!0,layout:"horizontal",stackOffset:"none",barCategoryGap:"10%",barGap:4,margin:KH,reverseStackOrder:!1,syncMethod:"index",responsive:!1},VH=x.forwardRef(function(t,n){var a,o=Yn(t.categoricalChartProps,XH),{chartName:u,defaultTooltipEventType:s,validateTooltipEventTypes:f,tooltipPayloadSearcher:d,categoricalChartProps:h}=t,p={chartName:u,defaultTooltipEventType:s,validateTooltipEventTypes:f,tooltipPayloadSearcher:d,eventEmitter:void 0};return x.createElement(wH,{preloadedState:{options:p},reduxStoreName:(a=h.id)!==null&&a!==void 0?a:u},x.createElement(iI,{chartData:h.data}),x.createElement(SH,{layout:o.layout,margin:o.margin}),x.createElement(EH,{accessibilityLayer:o.accessibilityLayer,barCategoryGap:o.barCategoryGap,maxBarSize:o.maxBarSize,stackOffset:o.stackOffset,barGap:o.barGap,barSize:o.barSize,syncId:o.syncId,syncMethod:o.syncMethod,className:o.className}),x.createElement(GH,Vg({},o,{ref:n})))}),ZH=["axis"],QH=x.forwardRef((e,t)=>x.createElement(VH,{chartName:"LineChart",defaultTooltipEventType:"axis",validateTooltipEventTypes:ZH,tooltipPayloadSearcher:G$,categoricalChartProps:e,ref:t}));const NE=T.div`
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
`,FH=T.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
`,WH=T.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`,JH=T.div`
  font-size: 12px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
`,Wm=T.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;

  &:last-child {
    margin-bottom: 0;
  }
`,Jm=T.span`
  font-weight: 600;
  color: #1f2937;
`,eY=e=>{const{active:t,payload:n}=e;if(!t||!n||!n.length)return null;const a=n[0].payload;return A.jsxs(WH,{children:[A.jsxs(JH,{children:["Session ",a.sessionNumber]}),A.jsxs(Wm,{children:["Date: ",A.jsx(Jm,{children:a.date})]}),A.jsxs(Wm,{children:["Average:"," ",A.jsx(Jm,{children:a.averagePerArrow.toFixed(2)})]}),A.jsxs(Wm,{children:["Score: ",A.jsx(Jm,{children:a.totalScore})," (",a.arrowCount," arrows)"]})]})},tY=({sessions:e,onSessionClick:t})=>{const n=e.map((o,u)=>({sessionNumber:u+1,averagePerArrow:o.average,sessionId:o.id,date:new Date(o.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric"}),totalScore:o.totalScore,arrowCount:o.arrowCount})).reverse(),a=o=>{t&&t(o.sessionId)};return e.length===0?A.jsxs(NE,{children:[A.jsx(RE,{children:"Session Consistency"}),A.jsx(FH,{children:"No session data available. Start recording sessions to see your consistency trends!"})]}):A.jsxs(NE,{children:[A.jsx(RE,{children:"Session Consistency"}),A.jsx(pN,{width:"100%",height:300,children:A.jsxs(QH,{data:n,margin:{top:5,right:20,left:0,bottom:5},children:[A.jsx(IC,{strokeDasharray:"3 3",stroke:"#e5e7eb"}),A.jsx(ZC,{dataKey:"sessionNumber",label:{value:"Session Number",position:"insideBottom",offset:-5,style:{fontSize:12,fill:"#6b7280"}},tick:{fontSize:12,fill:"#6b7280"},stroke:"#9ca3af"}),A.jsx(QC,{label:{value:"Average Per Arrow",angle:-90,position:"insideLeft",style:{fontSize:12,fill:"#6b7280"}},tick:{fontSize:12,fill:"#6b7280"},stroke:"#9ca3af",domain:[0,10]}),A.jsx(mU,{content:A.jsx(eY,{}),cursor:{stroke:"#3b82f6",strokeWidth:2}}),A.jsx(VC,{type:"monotone",dataKey:"averagePerArrow",stroke:"#3b82f6",strokeWidth:2,dot:{fill:"#3b82f6",r:4,cursor:t?"pointer":"default"},activeDot:{r:6,fill:"#2563eb",cursor:t?"pointer":"default",onClick:o=>{t&&o&&typeof o=="object"&&a(o)}}})]})})]})},nY=T.div`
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
`,rY=T.svg`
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
`,Wl=T.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`,aY=T.circle`
  stroke: ${e=>e.$isMiss?"#9ca3af":e.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${e=>e.$isMiss?"#6b7280":e.$isX?"#ff0000":"#ff6b6b"};
  opacity: ${e=>e.$isMiss?.7:.9};
`,iY=T.text`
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
`,oY=T.circle`
  fill: none;
  stroke: ${wo.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`,Zg=({size:e,arrows:t,width:n=300,height:a=300,showNumbers:o=!0,showArrowScores:u=!0,expansionFactor:s=1.5,"data-testid":f})=>{const d=tu[e],h=n*s,p=a*s,g=h/2,y=p/2,b=n/d.totalDiameter,S=[...d.rings].sort((E,w)=>w.outerRadius-E.outerRadius);return A.jsx(nY,{"data-testid":f,children:A.jsxs(rY,{width:h,height:p,viewBox:`0 0 ${h} ${p}`,children:[A.jsx("circle",{cx:g,cy:y,r:d.totalDiameter/2*b,fill:"#ffffff"}),S.map(E=>A.jsx("g",{children:A.jsx("circle",{cx:g,cy:y,r:E.outerRadius*b,fill:E.color,stroke:wo.RING_LINE,strokeWidth:E.ring%2===1?2:1})},E.ring)),A.jsx(oY,{cx:g,cy:y,r:d.xRingRadius*b}),o&&d.rings.map(E=>{const w=(E.innerRadius+E.outerRadius)/2*b,j=E.color===wo.WHITE?"#000000":"#ffffff",M=14;return A.jsxs("g",{children:[A.jsx(Wl,{x:g,y:y-w,fontSize:M,fill:j,children:E.score}),A.jsx(Wl,{x:g,y:y+w,fontSize:M,fill:j,children:E.score}),A.jsx(Wl,{x:g-w,y,fontSize:M,fill:j,children:E.score}),A.jsx(Wl,{x:g+w,y,fontSize:M,fill:j,children:E.score})]},`text-${E.ring}`)}),A.jsx(Wl,{x:g,y,fontSize:12,fill:"#000000",fontWeight:"bold",children:"X"}),t.map(E=>{const w=WE(E.x,E.y,n,a,e),j=w.x+(h-n)/2,M=w.y+(p-a)/2;return A.jsxs("g",{"data-arrow":"true",children:[A.jsx(aY,{cx:j,cy:M,r:6,$isX:E.isX,$isMiss:E.isMiss,"data-arrow":"true"}),u&&A.jsx(iY,{x:j,y:M,$isMiss:E.isMiss,children:E.isMiss?"M":E.isX?"X":E.score})]},E.id)})]})})},LE=T.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,hs=T.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #3b82f6;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
`,ps=T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`,ms=T.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 4px;
`,gs=T.span`
  cursor: help;
  color: #9ca3af;
  font-size: 14px;
`,vs=T.div`
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
`,ys=T.span`
  font-size: 16px;
  font-weight: 600;
  color: #6b7280;
  margin-left: 4px;
`,lY=T.div`
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-transform: capitalize;
  background: ${e=>{switch(e.$assessment){case"excellent":return"#d1fae5";case"good":return"#dbeafe";case"fair":return"#fef3c7";case"needs-work":return"#fee2e2";default:return"#f3f4f6"}}};
  color: ${e=>{switch(e.$assessment){case"excellent":return"#065f46";case"good":return"#1e40af";case"fair":return"#92400e";case"needs-work":return"#991b1b";default:return"#374151"}}};
`,uY=T.div`
  margin-top: 4px;
`,cY=T.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`,sY=T.div`
  font-size: 13px;
  color: #6b7280;
  text-align: center;
`,fY=T.div`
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
`,bs=T.div`
  position: relative;
`,dY=({metrics:e})=>{const[t,n]=x.useState(null),a=s=>f=>{const d=f.currentTarget.getBoundingClientRect();n({text:s,x:d.left+d.width/2,y:d.top-10})},o=()=>{n(null)};if(!e)return A.jsx(LE,{children:A.jsxs(cY,{children:["Select a session to view grouping analysis.",A.jsx("br",{}),"Requires at least 3 arrows to calculate grouping metrics."]})});const u=s=>s.toFixed(2);return A.jsxs(LE,{children:[A.jsx(bs,{children:A.jsxs(hs,{children:[A.jsx(ps,{children:A.jsxs(ms,{children:["Mean Radius (MR)",A.jsx(gs,{onMouseEnter:a("Average distance of all arrows from the group center"),onMouseLeave:o,children:"ⓘ"})]})}),A.jsxs(vs,{children:[u(e.meanRadius),A.jsx(ys,{children:"cm"})]})]})}),A.jsx(bs,{children:A.jsxs(hs,{children:[A.jsx(ps,{children:A.jsxs(ms,{children:["CEP",A.jsx(gs,{onMouseEnter:a("Circular Error Probable: radius containing 50% of arrows (≈ 0.94 × MR)"),onMouseLeave:o,children:"ⓘ"})]})}),A.jsxs(vs,{children:[u(e.cep),A.jsx(ys,{children:"cm"})]})]})}),A.jsx(bs,{children:A.jsxs(hs,{children:[A.jsx(ps,{children:A.jsxs(ms,{children:["Radial SD",A.jsx(gs,{onMouseEnter:a("Standard deviation of arrow distances from center"),onMouseLeave:o,children:"ⓘ"})]})}),A.jsxs(vs,{children:[u(e.radialStdDev),A.jsx(ys,{children:"cm"})]})]})}),A.jsx(bs,{children:A.jsxs(hs,{children:[A.jsx(ps,{children:A.jsxs(ms,{children:["Extreme Spread",A.jsx(gs,{onMouseEnter:a("Maximum distance between any two arrows in the group"),onMouseLeave:o,children:"ⓘ"})]})}),A.jsxs(vs,{children:[u(e.extremeSpread),A.jsx(ys,{children:"cm"})]})]})}),e.missCount?A.jsxs(sY,{"data-testid":"grouping-miss-count",children:[e.missCount," ",e.missCount===1?"miss":"misses"," not included in these metrics"]}):null,A.jsx(uY,{children:A.jsx(lY,{$assessment:e.assessment,children:e.assessment.replace("-"," ")})}),t&&A.jsx(fY,{style:{left:t.x,top:t.y,transform:"translateX(-50%) translateY(-100%)"},children:t.text})]})};function xs(e){return`${e.distance}|${e.targetSize}`}const $E=T.div`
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
`,BE=T.div`
  margin-bottom: 20px;
`,IE=T.select`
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
`,hY=T.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`,pY=T.div`
  display: flex;
  flex-direction: column;
`,mY=T.div`
  display: flex;
  flex-direction: column;
`,gY=T.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`,vY=T.div`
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
`,yY=({data:e})=>{const[t,n]=x.useState(""),[a,o]=x.useState(""),u=e.sessions.filter(y=>{const b=e.groupingMetrics[y.id];return b&&b.arrowCount>=3});Kr.useEffect(()=>{u.length>0&&!t&&n(u[0].id)},[u,t]);const s=u.find(y=>y.id===t),d=(s?e.groupingMetrics[s.id]:void 0)?.groups??[],h=d.find(y=>xs(y)===a)??d[0]??null,p=h?(s?.ends??[]).filter(y=>(y.targetSize??"40cm")===h.targetSize&&(y.distance?.label??"unknown")===h.distance).flatMap(y=>y.arrows).filter(y=>!y.isMiss&&y.score>0):[],g=h?.targetSize??"40cm";return u.length===0?A.jsxs($E,{children:[A.jsx(UE,{children:"Grouping Analysis"}),A.jsxs(gY,{children:["No sessions with sufficient data for grouping analysis.",A.jsx("br",{}),"Grouping metrics require at least 3 arrows per session."]})]}):A.jsxs($E,{children:[A.jsx(UE,{children:"Grouping Analysis"}),A.jsx(BE,{children:A.jsx(IE,{value:t,onChange:y=>{n(y.target.value),o("")},children:u.map((y,b)=>{const S=new Date(y.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});return A.jsxs("option",{value:y.id,children:["Session ",u.length-b,": ",S," (",y.arrowCount," arrows, ",y.totalScore," points)"]},y.id)})})}),d.length>1&&A.jsx(BE,{children:A.jsx(IE,{"aria-label":"Face and distance","data-testid":"grouping-face-select",value:h?xs(h):"",onChange:y=>o(y.target.value),children:d.map(y=>A.jsxs("option",{value:xs(y),children:[y.targetSize," at ",y.distance," (",y.arrowCount," ","arrows)"]},xs(y)))})}),A.jsxs(hY,{children:[A.jsx(pY,{children:A.jsx(vY,{children:s&&A.jsx(Zg,{size:g,arrows:p,width:400,height:400,showNumbers:!1,showArrowScores:!0})})}),A.jsx(mY,{children:A.jsx(dY,{metrics:h&&h.arrowCount>=3?h:null})})]})]})},bY=T.div`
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
`,xY=T.div`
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
`,wY=T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 2px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,SY=T.h2`
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`,EY=T.button`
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
`,AY=T.div`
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
`,OY=T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 80px 20px;
  color: #6b7280;
  font-size: 16px;
`,TY=T.div`
  padding: 40px 20px;
  text-align: center;
`,jY=T.h3`
  font-size: 18px;
  font-weight: 600;
  color: #ef4444;
  margin: 0 0 12px 0;
`,CY=T.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`,MY=T.button`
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
`,kY=({isOpen:e,onClose:t})=>{const{data:n,loading:a,error:o,filters:u,setFilters:s,refetch:f}=MD(void 0,e);x.useEffect(()=>{const h=p=>{p.key==="Escape"&&e&&t()};return e&&(document.addEventListener("keydown",h),document.body.style.overflow="hidden"),()=>{document.removeEventListener("keydown",h),document.body.style.overflow="unset"}},[e,t]);const d=h=>{h.target===h.currentTarget&&t()};return e?A.jsx(bY,{$isOpen:e,onClick:d,children:A.jsxs(xY,{children:[A.jsxs(wY,{children:[A.jsx(SY,{children:"Performance Metrics"}),A.jsx(EY,{onClick:t,"aria-label":"Close modal",children:"×"})]}),A.jsxs(AY,{children:[A.jsx(LD,{filters:u,onFiltersChange:s}),a&&A.jsx(OY,{children:"Loading metrics..."}),o&&A.jsxs(TY,{children:[A.jsx(jY,{children:"Error Loading Metrics"}),A.jsx(CY,{children:o}),A.jsx(MY,{onClick:f,children:"Retry"})]}),!a&&!o&&n&&A.jsxs(A.Fragment,{children:[A.jsx(UD,{summary:n.summary}),A.jsx(tY,{sessions:n.sessions}),A.jsx(yY,{data:n})]})]})]})}):null},_Y=T.button`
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
`,qE=()=>{const[e,t]=x.useState(!1),n=x.useRef(null),a=()=>{t(!0)},o=()=>{t(!1)};return A.jsxs(A.Fragment,{children:[A.jsx(_Y,{ref:n,onClick:a,"aria-label":"View Performance Metrics",title:"View Performance Metrics","data-testid":"metrics-button",children:"📊"}),A.jsx(kY,{isOpen:e,onClose:o})]})};class DY{constructor(){ln(this,"listeners",new Set);ln(this,"_isOnline",Jg);ln(this,"handleOnline",()=>{this._isOnline=!0,this.notifyListeners(!0)});ln(this,"handleOffline",()=>{this._isOnline=!1,this.notifyListeners(!1)})}async verifyConnectivity(){}get isOnline(){return this._isOnline}addListener(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}notifyListeners(t){this.listeners.forEach(n=>{try{n(t)}catch{}})}async checkConnectivity(){return await this.verifyConnectivity(),this._isOnline}destroy(){window.removeEventListener("online",this.handleOnline),window.removeEventListener("offline",this.handleOffline),this.listeners.clear()}}const Na=new DY;function zY(){const[e,t]=Kr.useState(Na.isOnline);return Kr.useEffect(()=>Na.addListener(t),[]),e}function Wn(){return Na.isOnline}function PY(e,t){return t?e.sessionToken&&e.sessionToken!==t?{action:"drop",reason:"token-mismatch"}:!e.sessionToken&&e.type!=="upload-picture"?{action:"drop",reason:"no-item-token"}:{action:"replay",token:e.sessionToken??t}:{action:"defer"}}function NY(e){return{"Content-Type":"application/json","X-Session-Token":e}}const HE=5,RY=1e3,LY=6e4;class $Y{constructor(){ln(this,"listeners",new Set);ln(this,"isSyncing",!1);ln(this,"pendingCount",0);ln(this,"lastSyncTime");ln(this,"lastError");ln(this,"syncIntervalId");ln(this,"handleNetworkChange",t=>{t&&!this.isSyncing&&setTimeout(()=>this.syncAll(),1e3)});Na.addListener(this.handleNetworkChange),this.updatePendingCount(),this.syncIntervalId=window.setInterval(()=>{Na.isOnline&&!this.isSyncing&&this.syncAll()},3e4)}async updatePendingCount(){try{const t=await sp();this.pendingCount=t.length,this.notifyListeners()}catch{}}getStatus(){return{isSyncing:this.isSyncing,pendingCount:this.pendingCount,lastSyncTime:this.lastSyncTime,lastError:this.lastError}}addListener(t){return this.listeners.add(t),t(this.getStatus()),()=>{this.listeners.delete(t)}}notifyListeners(){const t=this.getStatus();this.listeners.forEach(n=>{try{n(t)}catch{}})}async syncAll(){if(!this.isSyncing&&Na.isOnline){this.isSyncing=!0,this.lastError=void 0,this.notifyListeners();try{const t=await sp();if(t.length===0)return;const n=t.sort((a,o)=>a.timestamp-o.timestamp);for(const a of n)await this.syncItem(a);this.lastSyncTime=Date.now()}catch(t){this.lastError=t instanceof Error?t.message:"Unknown error"}finally{this.isSyncing=!1,await this.updatePendingCount()}}}async syncItem(t){const n=Mk(t);try{const a=await za(),o=PY(n,a);if(o.action==="defer")return;if(o.action==="drop"){await Ul(n.id);return}if(n.type==="upload-picture")await this.syncPictureUpload(n,o.token);else{const u=await fetch(n.endpoint,{method:n.method,headers:NY(o.token),body:JSON.stringify(n.data)});if(!u.ok){if(u.status===401||u.status===403){const s=await u.json().catch(()=>({}));if(s.code!=="ORIGIN_NOT_ALLOWED"&&(s.code==="SESSION_NOT_FOUND"||s.error?.includes("expired")||s.error?.includes("invalid"))){await Ul(n.id);return}}throw new Error(`HTTP ${u.status}: ${u.statusText}`)}await Ul(n.id)}}catch(a){if(n.retryCount+=1,n.lastError=a instanceof Error?a.message:"Unknown error",n.retryCount>=HE)await z1(n);else{const o=Math.min(RY*Math.pow(2,n.retryCount),LY);await z1(n),await new Promise(u=>setTimeout(u,o))}}}async syncPictureUpload(t,n){try{const a=t.data,{pictureId:o,sessionId:u,endId:s}=a,f=await kk(o);if(!f)throw new Error(`Picture ${o} not found in offline storage`);if(!f.blob)throw new Error(`Picture ${o} has no blob data`);const d=new FormData,h=new File([f.blob],`picture_${o}.jpg`,{type:f.mimeType});d.append("endPicture",h);const p=await fetch(t.endpoint,{method:"POST",headers:{"X-Session-Token":n},body:d});if(!p.ok){const y=await p.text();throw new Error(`HTTP ${p.status}: ${p.statusText} - ${y}`)}const g=await p.json();await _k(o),await Ul(t.id)}catch(a){throw a}}async triggerSync(){return this.syncAll()}async clearFailedSyncs(){const t=await sp();for(const n of t)n.retryCount>=HE&&await Ul(n.id);await this.updatePendingCount()}destroy(){this.syncIntervalId&&clearInterval(this.syncIntervalId),this.listeners.clear()}}const hf=new $Y;function UY(){const[e,t]=Kr.useState(hf.getStatus());return Kr.useEffect(()=>hf.addListener(t),[]),e}function BY(){return hf.triggerSync()}function IY(e,t){return e.score!==t.score||e.isX!==t.isX}function qY(e,t,n){const a=e.totalScore-t.score+n.score;return{...e,totalScore:a,xCount:e.xCount-(t.isX?1:0)+(n.isX?1:0),tenCount:e.tenCount-(t.score===10?1:0)+(n.score===10?1:0),average:e.arrowCount>0?a/e.arrowCount:0}}function HY(e,t,n){let a=!1;const o=e.ends.map(f=>{if(!f.arrows.some(h=>h.id===t&&IY(h,n)))return f;a=!0;const d=f.arrows.map(h=>h.id===t?{...h,score:n.score,isX:n.isX,isMiss:n.score===0}:h);return{...f,arrows:d,endTotal:d.reduce((h,p)=>h+p.score,0)}});if(!a)return e;const u=o.flatMap(f=>f.arrows),s=o.reduce((f,d)=>f+d.endTotal,0);return{...e,ends:o,totalScore:s,arrowCount:u.length,xCount:u.filter(f=>f.isX).length,tenCount:u.filter(f=>f.score===10).length,average:u.length>0?s/u.length:0}}const Jn=e=>e.startsWith("offline_");function YE(e,t,n){const a=e.ends.map(f=>t.includes(f.id)&&f.arrows.some(d=>d.id===n.id)?{...f,arrows:f.arrows.filter(d=>d.id!==n.id),endTotal:f.endTotal-n.score}:f),o=a.flatMap(f=>f.arrows),u=a.reduce((f,d)=>f+d.endTotal,0),s=o.length;return{...e,ends:a,totalScore:u,arrowCount:s,xCount:o.filter(f=>f.isX).length,tenCount:o.filter(f=>f.score===10).length,average:s>0?u/s:0}}function YY(e){const{targetSize:t,distance:n}=e,[a,o]=x.useState(null),[u,s]=x.useState(!0),f=x.useMemo(()=>a&&a.ends[a.ends.length-1]||null,[a]),d=a?.isComplete||!1,h=!!(f&&!u),p=f?f.arrows.length>0:!1,g=x.useRef(null);x.useLayoutEffect(()=>{g.current=a},[a]);const y=x.useRef(!1),[b,S]=x.useState(!1),E=x.useRef(!1),w=x.useRef(null),j=x.useRef(new Map),M=x.useRef(new Map),k=x.useRef(Promise.resolve()),N=x.useRef(Promise.resolve()),D=x.useRef(new Map),$=x.useRef(Promise.resolve()),Y=x.useRef(new Set),Z=x.useCallback(z=>j.current.get(z)??z,[]),W=x.useCallback(z=>{const F=k.current.then(z);return k.current=F.catch(()=>{}),F},[]),le=x.useCallback((z,F,H)=>{const X=z.map(Z);if(X.every(ie=>!Jn(ie)))return H(X);const ne=X.map(ie=>Jn(ie)?M.current.get(ie):Promise.resolve(ie));if(ne.some(ie=>!ie))return null;const re=N.current.then(async()=>{const ie=await Promise.all(ne);return ie.some(Oe=>!Oe)?null:H(ie)});return N.current=re.catch(()=>{}),re},[Z]),te=x.useCallback(async(z,F,H)=>{const X=await Ic(z);for(const ne of X)await P1({...ne,endId:F,sessionId:H??ne.sessionId})},[]),ae=x.useCallback(async z=>{const F=(await qc(z)).sort((H,X)=>H.endNumber-X.endNumber);return Promise.all(F.map(async H=>({end:H,arrows:(await Ic(H.id)).filter(X=>!X.isSynced&&!D.current.has(X.id)).sort((X,ne)=>X.timestamp-ne.timestamp)})))},[]),ce=x.useCallback(async z=>{const F=await Fn(z);return F?(await ae(z)).some(({arrows:X})=>X.length>0)?(F.isSynced&&await fr({...F,isSynced:!1}),!1):(F.isSynced||await fr({...F,isSynced:!0}),!0):!1},[ae]),me=x.useCallback(async(z,F)=>{if(!F)return;const H=await Fn(z);H&&H.backendStartTime!==F&&await fr({...H,backendStartTime:F})},[]),ve=x.useCallback(async(z,F,{markSynced:H,backendStartTime:X})=>{const ne=F.get(z.sessionId);await W(async()=>{try{await N1(z.sessionId,ne),await me(ne,X);for(const[re,ie]of F)re!==z.sessionId&&(await Hc(re,ie),await te(re,ie,ne));H&&await ce(ne),await Yc(F)}catch{}F.forEach((re,ie)=>j.current.set(ie,re))}),o(re=>!re||re.id!==z.sessionId?re:{...re,id:ne,ends:re.ends.map(ie=>F.has(ie.id)?{...ie,id:F.get(ie.id)}:ie)})},[W,te,ce,me]),L=x.useCallback(async(z,F)=>{const H=F?{score:F.score,isX:F.isX}:void 0,X=await Dk(z,F?.id??void 0,H);if(!X||!H)return;const ne=await Fn(X.sessionId);ne&&await fr(qY(ne,X,H)),o(re=>re&&HY(re,z,H))},[]),K=x.useCallback(async(z,F)=>{let H=()=>{};const X=await W(async()=>{const re=await R1(z);return!re||re.isSynced?null:(D.current.set(z,new Promise(ie=>{H=ie})),re)});if(!X)return!1;let ne=null;try{const re=await fp.addArrow(F,{x:X.x,y:X.y,score:X.score,isX:X.isX,isMiss:X.score===0,timestamp:X.timestamp,...X.targetSize?{targetSize:X.targetSize}:{}});return ne=re?.id??null,await W(()=>L(z,re)),!0}finally{D.current.delete(z),H(ne)}},[W,L]),oe=x.useCallback(async z=>{const F=z.id,H=await ae(F);let X=0;const ne=H.some(({end:ie,arrows:Oe})=>Oe.length>0&&!Jn(Z(ie.id)));let re=null;if(ne)try{const ie=await er.getSession(F);re=new Map(ie.ends.map(Oe=>[Oe.id,[...Oe.arrows]]))}catch(ie){return ie instanceof zk&&ie.status===404?(await W(async()=>{const Oe=await Fn(F);Oe&&!Oe.isSynced&&await fr({...Oe,isSynced:!0})}),"orphaned"):H.reduce((Oe,he)=>Oe+he.arrows.length,0)}for(let ie=0;ie<H.length;ie++){const{end:Oe,arrows:he}=H[ie];if(he.length===0)continue;let de=Z(Oe.id);if(Jn(de)){const Re=M.current.get(Oe.id);de=Re&&await Re||de}if(Jn(de))try{const Re=await er.createEnd(F,{bowType:z.settings.bowType,distance:z.settings.distance,targetSize:z.settings.targetSize});if(!Re.id)throw new Error("No end id returned");const $e=Oe.id,xe=Re.id;await W(async()=>{await Hc($e,xe),await te($e,xe),await Yc(new Map([[$e,xe]])),j.current.set($e,xe)}),M.current.delete($e),de=xe}catch{X+=H.slice(ie).reduce(($e,xe)=>$e+xe.arrows.length,0);break}let Pe=0;const He=re?.get(de)??[];for(const Re of he){const $e=He.findIndex(xe=>xe.timestamp===Re.timestamp);if($e!==-1){const[xe]=He.splice($e,1);await W(()=>L(Re.id,xe));continue}try{await K(Re.id,de)&&Pe++}catch{X++}}Pe>0&&(z.isComplete||ie<H.length-1)&&await er.finishEnd(F,de).catch(Re=>{})}return X},[ae,Z,W,te,K,L]),ue=x.useCallback(z=>{const F=$.current.then(async()=>{await Promise.allSettled([...D.current.values()]);let H=await Fn(z);if(!H||H.isSynced)return;if(Jn(H.id)){if(!H.isComplete||Y.current.has(H.id))return;const ne=H.id,re=(await qc(ne)).sort((de,Pe)=>de.endNumber-Pe.endNumber);if(re.length===0)return;const ie=await dp.createInitialSession({targetSize:H.settings.targetSize,bowType:H.settings.bowType,distance:{value:parseInt(H.settings.distance.replace(/[^0-9]/g,""),10),label:H.settings.distance}}),Oe=ie.session.id,he=new Map([[ne,Oe],[re[0].id,ie.initialEnd.id]]);if(await W(async()=>{await N1(ne,Oe),await me(Oe,ie.session.startTime||Date.now()),await Hc(re[0].id,ie.initialEnd.id),await te(re[0].id,ie.initialEnd.id,Oe),await Yc(he),he.forEach((de,Pe)=>j.current.set(Pe,de))}),H=await Fn(Oe),!H)return}const X=await oe(H);if(X!=="orphaned"){if(X>0)throw new Error(`${X} arrow(s) of session ${H.id} not uploaded yet`);if(H.isComplete){await er.updateSession(H.id,{endTime:Math.max(H.endTime??H.lastModified,(H.backendStartTime??0)+1),isComplete:!0});const ne=H.id;await W(()=>ce(ne))}}});return $.current=F.catch(()=>{}),F},[W,te,oe,ce,me]),Ae=x.useCallback((z,F)=>{z.backendState="pending",Y.current.add(z.sessionId);const H=(async()=>{let X;try{const ne=await dp.createInitialSession(F);X={sessionId:ne.session.id,endId:ne.initialEnd.id,startTime:ne.session.startTime}}catch{return z.backendState="local",M.current.delete(z.sessionId),M.current.delete(z.endId),Y.current.delete(z.sessionId),null}return await ve(z,new Map([[z.sessionId,X.sessionId],[z.endId,X.endId]]),{markSynced:!0,backendStartTime:X.startTime}),z.backendState="created",Y.current.delete(z.sessionId),X})();M.current.set(z.sessionId,H.then(X=>X?.sessionId??null)),M.current.set(z.endId,H.then(X=>X?.endId??null))},[ve]),Ne=x.useCallback(z=>{if(z.backendState!=="local"||!Wn())return;z.backendState="pending",Y.current.add(z.sessionId);let F=()=>{};const H=new Promise(re=>{F=re}),X=[],ne=()=>{z.backendState="local",X.forEach(re=>M.current.delete(re)),Y.current.delete(z.sessionId),F(null)};(async()=>{const re=await W(async()=>{const He=await Fn(z.sessionId);if(!He||He.isComplete)return null;const Re=(await qc(z.sessionId)).sort((xe,_e)=>xe.endNumber-_e.endNumber),$e=await Promise.all(Re.map(async xe=>({end:xe,arrows:(await Ic(xe.id)).sort((_e,Ye)=>_e.timestamp-Ye.timestamp)})));for(const xe of[z.sessionId,...Re.map(_e=>_e.id)])X.push(xe),M.current.set(xe,H.then(_e=>_e?.get(xe)??null));return{record:He,endsWithArrows:$e}});if(!re||re.endsWithArrows.length===0){ne(),ue(z.sessionId).catch(He=>{});return}const ie=re.record.settings;let Oe;try{Oe=await dp.createInitialSession({targetSize:ie.targetSize,bowType:ie.bowType,distance:{value:parseInt(ie.distance.replace(/[^0-9]/g,""),10),label:ie.distance}})}catch{ne();return}const he=Oe.session.id,de=new Map([[z.sessionId,he]]),{endsWithArrows:Pe}=re;for(let He=0;He<Pe.length;He++){const{end:Re,arrows:$e}=Pe[He];try{const xe=He===0?Oe.initialEnd.id:(await er.createEnd(he,{bowType:ie.bowType,distance:ie.distance,targetSize:ie.targetSize})).id;de.set(Re.id,xe);for(const _e of $e)try{await K(_e.id,xe)}catch{}He<Pe.length-1&&await er.finishEnd(he,xe).catch(_e=>{})}catch{break}}await ve(z,de,{markSynced:!1,backendStartTime:Oe.session.startTime}),z.backendState="created",Y.current.delete(z.sessionId),F(de),hf.triggerSync().catch(()=>{}),ue(he).catch(He=>{})})().catch(re=>{z.backendState==="pending"&&ne()})},[W,ve,ue,K]),Ce=x.useCallback((z,F)=>{const H=w.current;if(!H||H.sessionId!==z.id)return;const X={targetSize:F.targetSize||t,bowType:F.bowType||e.bowType||"recurve",distance:F.distance||n};if(!H.localPersist){const ne=Date.now();H.localPersist=W(async()=>{await fr({id:H.sessionId,startTime:H.startTime,totalScore:0,arrowCount:0,xCount:0,tenCount:0,average:0,isComplete:!1,isSynced:!1,lastModified:ne,settings:{bowType:X.bowType||"recurve",distance:X.distance.label,targetSize:X.targetSize},endIds:[H.endId]}),await L1({id:H.endId,sessionId:H.sessionId,endNumber:1,arrowIds:[],isSynced:!1,lastModified:ne})}),H.localPersist.catch(re=>{})}H.backendState==="none"?Wn()?Ae(H,X):H.backendState="local":H.backendState==="local"&&Ne(H)},[W,Ae,Ne,t,n,e.bowType]),Te=x.useCallback(async(z=!1)=>{if(!(!z&&a)&&!(!z&&E.current)){E.current=!0,s(!0);try{const F=Wn();if(!z)try{const Oe=await $1();if(Oe.length>0&&F){const de=Oe.filter(Pe=>Pe.isComplete||!Jn(Pe.id));de.length>0&&Promise.all(de.map(Pe=>ue(Pe.id).catch(He=>{}))).then(()=>{})}const he=Oe.filter(de=>!de.isComplete);if(he.length>0){const de=he.sort(($e,xe)=>xe.lastModified-$e.lastModified)[0],Pe=await qc(de.id),He=await Promise.all(Pe.map(async $e=>{const _e=(await Ic($e.id)).map(Pt=>({id:Pt.id,x:Pt.x,y:Pt.y,score:Pt.score,isX:Pt.isX,isMiss:Pt.score===0,timestamp:Pt.timestamp})),Ye=_e.reduce((Pt,oa)=>Pt+oa.score,0),st=parseInt(de.settings.distance,10),ia=de.settings.distance.replace(/^\d+/,"");return{id:$e.id,endNumber:$e.endNumber,endTotal:Ye,arrows:_e,bowType:de.settings.bowType,distance:{value:st,label:de.settings.distance,unit:ia},targetSize:de.settings.targetSize,numArrows:_e.length}}));He.sort(($e,xe)=>$e.endNumber-xe.endNumber);const Re={id:de.id,startTime:de.startTime,endTime:de.endTime,totalScore:de.totalScore,arrowCount:de.arrowCount,xCount:de.xCount,tenCount:de.tenCount,average:de.average,ends:He,isComplete:de.isComplete};w.current=null,o(Re),s(!1),E.current=!1;return}}catch{}const H=`offline_session_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,X=`offline_end_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,ne=Date.now(),re={id:X,endNumber:1,endTotal:0,arrows:[],bowType:e.bowType||"recurve",distance:e.distance,targetSize:e.targetSize,numArrows:0},ie={id:H,startTime:ne,endTime:void 0,totalScore:0,arrowCount:0,xCount:0,tenCount:0,average:0,ends:[re],isComplete:!1};w.current={sessionId:H,endId:X,startTime:ne,localPersist:null,backendState:"none"},o(ie),s(!1)}catch{s(!1),E.current=!1}finally{E.current=!1}}},[a,e,ue]),Ge=x.useCallback(async(z,F,H,X)=>{if(!f||!a)return;const ne=f.targetSize??t,{x:re,y:ie}=Pk(z,F,H,X,ne),Oe=Nk(re,ie,ne),he={id:`arrow_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,x:re,y:ie,score:Oe.score,isX:Oe.isX,isMiss:Oe.score===0,timestamp:Date.now()};Ce(a,f);let de=null,Pe=null;const He=Wn();He&&D.current.set(he.id,new Promise(xe=>{de=_e=>{D.current.delete(he.id),xe(_e)}}));const Re=()=>{const xe=de;de=null,xe?.(Pe)},$e=()=>W(async()=>{const xe=await Fn(Z(a.id));xe?.isSynced&&await fr({...xe,isSynced:!1})}).catch(()=>{});try{await W(async()=>{const Ye=Z(a.id),st=Z(f.id),ia={id:he.id,endId:st,sessionId:Ye,score:he.score,isX:he.isX,x:he.x,y:he.y,timestamp:he.timestamp,isSynced:!1,targetSize:ne};await P1(ia);const Pt=!Jn(Ye),oa=Wn(),xr=await Fn(Ye),Kn=xr??a,Xn=Pt&&oa&&xr?.isSynced===!0,ut=Kn.totalScore+he.score,jn=Kn.arrowCount+1,Wf={id:Ye,startTime:a.startTime,endTime:a.endTime,totalScore:ut,arrowCount:jn,xCount:Kn.xCount+(he.isX?1:0),tenCount:Kn.tenCount+(he.score===10?1:0),average:ut/jn,isComplete:a.isComplete,isSynced:!!Xn,lastModified:Date.now(),settings:{bowType:f.bowType||"recurve",distance:f.distance?.label||n.label,targetSize:f.targetSize||t},endIds:a.ends.map(Oi=>Oi.id).filter(Oi=>Oi!==void 0).map(Z)};await fr(Wf)});const xe=[f.id,Z(f.id)];o(Ye=>{if(!Ye)return Ye;const st=Ye.ends.map(ut=>xe.includes(ut.id)?{...ut,arrows:[...ut.arrows,he],endTotal:ut.endTotal+he.score}:ut),ia=st.reduce((ut,jn)=>ut+jn.endTotal,0),Pt=st.reduce((ut,jn)=>ut+jn.arrows.length,0),oa=st.flatMap(ut=>ut.arrows),xr=oa.filter(ut=>ut.isX).length,Kn=oa.filter(ut=>ut.score===10).length,Xn=Pt>0?ia/Pt:0;return{...Ye,ends:st,totalScore:ia,arrowCount:Pt,xCount:xr,tenCount:Kn,average:Xn}});const _e=He&&Wn()&&f.id?le([f.id],"arrow",([Ye])=>fp.addArrow(Ye,{x:he.x,y:he.y,score:he.score,isX:he.isX,isMiss:he.isMiss,timestamp:he.timestamp,targetSize:ne})):null;_e?_e.then(async Ye=>{if(!Ye){await $e();return}Pe=Ye.id??null,await W(()=>L(he.id,Ye))}).catch(async Ye=>{await $e()}).finally(Re):(await $e(),Re())}catch{Re()}},[f,a,t,n,Ce,W,Z,le,L]),Ie=x.useCallback(async()=>{if(y.current)return;const z=g.current,F=z?.ends[z.ends.length-1];if(!z||!F||F.arrows.length===0)return;const H=F.arrows[F.arrows.length-1];y.current=!0,S(!0);try{let X,ne;await W(async()=>{X=(await R1(H.id))?.backendId,ne=D.current.get(H.id),await Rk(H.id);const ie=Z(z.id),Oe=!Jn(ie),he=Wn(),de=await Fn(ie),Pe=de??z,He=Oe&&he&&de?.isSynced===!0,Re=Math.max(Pe.arrowCount-1,0),$e=Pe.totalScore-H.score,xe={id:ie,startTime:z.startTime,endTime:z.endTime,totalScore:$e,arrowCount:Re,xCount:Pe.xCount-(H.isX?1:0),tenCount:Pe.tenCount-(H.score===10?1:0),average:Re>0?$e/Re:0,isComplete:z.isComplete,isSynced:!!He,lastModified:Date.now(),settings:{bowType:F.bowType||"recurve",distance:F.distance?.label||n.label,targetSize:F.targetSize||t},endIds:z.ends.map(_e=>_e.id).filter(_e=>_e!==void 0).map(Z)};await fr(xe)});const re=[F.id,Z(F.id)];if(g.current=YE(z,re,H),o(ie=>ie&&YE(ie,re,H)),Wn()){const ie=async he=>{const de=Z(he);return Jn(de)?await M.current.get(he)??null:de};(async()=>{let he=X??(ne?await ne:null);if(!he&&F.id){const de=await ie(z.id),Pe=await ie(F.id);if(!de||!Pe)return"not on backend";he=(await er.getSession(de)).ends.find(Re=>Re.id===Pe)?.arrows.find(Re=>Re.timestamp===H.timestamp)?.id??null}return he?(await fp.removeArrow(he),"removed"):"not on backend"})().then(he=>{}).catch(he=>{})}}catch(X){throw X}finally{y.current=!1,S(!1)}},[n,t,W,Z]),qt=x.useCallback(async()=>{if(!(!f||f.arrows.length===0||!a))try{const z=`offline_end_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,F=f.endNumber+1,H={id:z,endNumber:F,endTotal:0,arrows:[],bowType:f.bowType,distance:f.distance,targetSize:f.targetSize,numArrows:0};await W(()=>L1({id:z,sessionId:Z(a.id),endNumber:F,arrowIds:[],isSynced:!1,lastModified:Date.now()}));const X=[f.id,Z(f.id)];if(o(ne=>ne&&{...ne,ends:[...ne.ends.map(re=>X.includes(re.id)?{...re,numArrows:re.arrows.length}:re),H]}),Wn()&&f.id){const ne=le([a.id,f.id],"finish end",async([re,ie])=>{await er.finishEnd(re,ie);const he=(await er.createEnd(re,{bowType:f.bowType,distance:f.distance?.label||"18m",targetSize:f.targetSize})).id;return he?(await W(async()=>{await Hc(z,he),await te(z,he),await Yc(new Map([[z,he]])),j.current.set(z,he)}),o(de=>de&&{...de,ends:de.ends.map(Pe=>Pe.id===z?{...Pe,id:he}:Pe)}),he):null});if(ne){const re=ne.catch(ie=>null);M.current.set(z,re),await re}}}catch{}},[f,a,W,Z,te,le]),Vt=x.useCallback(async()=>{if(a)try{const z=Date.now();o(F=>{if(!F)return F;const X=f&&f.arrows.length===0?F.ends.slice(0,-1):F.ends;return{...F,ends:X,endTime:z,isComplete:!0}}),await W(async()=>{const F=Z(a.id),H=await Fn(F);H&&(H.endTime=z,H.isComplete=!0,H.lastModified=Date.now(),H.isSynced=!1,await fr(H))}),Wn()&&(le([a.id],"session finish",([H])=>ue(H))??ue(Z(a.id))).then(()=>{}).catch(H=>{})}catch{}},[a,f,W,Z,le,ue]),Zt=x.useRef(!1),ee=x.useCallback(async()=>{Zt.current=!0,E.current=!1,o(null),s(!0);try{await Te(!0)}catch{o(null)}finally{s(!1),Zt.current=!1}},[Te]),Se=x.useRef(!1);x.useEffect(()=>{if(!a&&u&&!Se.current&&!Zt.current){Se.current=!0;const z=setTimeout(()=>{u&&!a&&(s(!1),Se.current=!1)},1e4);Te().catch(F=>{s(!1),Se.current=!1}).finally(()=>{clearTimeout(z)})}},[a,u,Te]);const je=x.useCallback(async(z,F,H)=>{if(!(!f||!a||!f.id))try{const X=[f.id,Z(f.id)];o(ne=>ne&&{...ne,ends:ne.ends.map(re=>X.includes(re.id)?{...re,bowType:z,distance:F,targetSize:H}:re)}),Wn()&&le([a.id,f.id],"end settings",([ne,re])=>er.updateEnd(ne,re,{targetSize:H,distance:F.label,bowType:z}))?.then(ne=>{}).catch(ne=>{})}catch{}},[f,a,Z,le]);return x.useEffect(()=>{const z=async()=>{const F=w.current;F&&F.backendState==="local"&&Ne(F);try{const X=(await $1()).filter(ne=>ne.isComplete||!Jn(ne.id));X.length>0&&await Promise.all(X.map(ne=>ue(ne.id).catch(re=>{})))}catch{}};return window.addEventListener("online",z),()=>{window.removeEventListener("online",z)}},[ue,Ne]),{session:a,currentEnd:f,isLoading:u,isSessionComplete:d,canAddArrow:h,canFinishEnd:p,startSession:Te,addArrow:Ge,removeLastArrow:Ie,isUndoing:b,finishCurrentEnd:qt,finishSession:Vt,resetSession:ee,updateCurrentEndSettings:je}}const GY=T.button`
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
`,KY=T.div`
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
`,XY=T.div`
  position: relative;
  display: flex;
  align-items: center;
`,VY=x.memo(({currentEnd:e,onSelect:t,className:n,"data-testid":a})=>{const{selectedDistance:o,availableDistances:u,selectDistance:s}=hv(e,t),[f,d]=x.useState(!1),h=()=>{d(!0)},p=()=>{d(!1)},g=async y=>{await s(y)};return A.jsxs(XY,{className:n,"data-testid":a,children:[A.jsxs(GY,{onClick:h,role:"button","aria-haspopup":"dialog","aria-label":`Current distance: ${o.label}. Click to change distance.`,title:`Current: ${o.label}`,"data-testid":"distance-selector-button",children:[o.label,A.jsx(KY,{"aria-hidden":"true"})]}),A.jsx(EA,{isOpen:f,selectedDistance:o,availableDistances:u,onSelect:g,onClose:p})]})});function Qg(){return!Jg}const ZY=(e,t)=>{const[n,a]=x.useState([]),[o,u]=x.useState(!1),[s,f]=x.useState(null),d=x.useRef(new Set),h=x.useCallback(async()=>{if(!(!e||!t)){u(!0),f(null);try{const b=(await Lk(t)).map(E=>{const w=URL.createObjectURL(E.blob);return d.current.add(w),{id:E.id,endId:E.endId,mimeType:E.mimeType,fileSize:E.fileSize,width:E.width||0,height:E.height||0,url:w,createdAt:E.createdAt,updatedAt:E.createdAt}});a(b);const S=Qg()}catch(y){const b=y instanceof Error?y.message:"Failed to fetch end pictures";f(b)}finally{u(!1)}}},[e,t]),p=x.useCallback(async y=>{if(!e||!t)return f("Missing session/end information"),!1;if(!["image/jpeg","image/jpg","image/png","image/webp","image/heic","image/heif"].includes(y.type.toLowerCase())){const S=`Invalid file type: ${y.type}. Please upload an image file (JPEG, PNG, WebP, or HEIC).`;return f(S),!1}try{const S=`offline_picture_${Date.now()}_${Math.random().toString(36).substr(2,9)}`;let E,w;try{const D=await createImageBitmap(y);E=D.width,w=D.height,D.close()}catch{}const j={id:S,endId:t,sessionId:e,blob:y,mimeType:y.type,fileSize:y.size,width:E,height:w,createdAt:Date.now(),isSynced:!1};await Uk(j);const M=URL.createObjectURL(y);d.current.add(M);const k={id:S,endId:t,mimeType:y.type,fileSize:y.size,width:E||0,height:w||0,url:M,createdAt:j.createdAt,updatedAt:j.createdAt};a(D=>[...D,k]);const N=Qg();return!0}catch(S){const E=S instanceof Error?S.message:"Upload failed";return f(E),!1}},[e,t]),g=x.useCallback(async y=>{const b=await za();if(!b||!e||!t)return f("Missing authentication or session/end information"),!1;try{const E=await(await fetch(`${$k}/sessions/${e}/ends/${t}/pictures/${y}`,{method:"DELETE",headers:{"X-Session-Token":b}})).json();if(!E.success)throw new Error(E.error||"Failed to delete picture");return a(w=>{const j=w.find(M=>M.id===y);return j&&j.url.startsWith("blob:")&&(URL.revokeObjectURL(j.url),d.current.delete(j.url)),w.filter(M=>M.id!==y)}),!0}catch(S){const E=S instanceof Error?S.message:"Delete failed";return f(E),!1}},[e,t]);return x.useEffect(()=>{h()},[h]),x.useEffect(()=>{const y=d.current;return()=>{y.forEach(b=>{b.startsWith("blob:")&&URL.revokeObjectURL(b)}),y.clear()}},[]),{pictures:n,isLoading:o,error:s,uploadEndPicture:p,deleteEndPicture:g,refetch:h}},QY=e=>{const[t,n]=x.useState([]),[a,o]=x.useState(!1),[u,s]=x.useState(null),f=x.useRef(new Set),d=x.useCallback(async()=>{if(e){o(!0),s(null);try{const h=await Bk(e),{getEndsForSession:p}=await Ik(async()=>{const{getEndsForSession:E}=await import("./utils-CuqjysPV.js").then(w=>w.S);return{getEndsForSession:E}},[]),g=await p(e),y=new Map(g.map(E=>[E.id,E.endNumber])),b=h.map(E=>{const w=URL.createObjectURL(E.blob);return f.current.add(w),{id:E.id,endId:E.endId,endNumber:y.get(E.endId)||0,mimeType:E.mimeType,fileSize:E.fileSize,width:E.width||0,height:E.height||0,url:w,createdAt:E.createdAt,updatedAt:E.createdAt}});n(b);const S=Qg()}catch(h){const p=h instanceof Error?h.message:"Failed to fetch session pictures";s(p)}finally{o(!1)}}},[e]);return x.useEffect(()=>{d()},[d]),x.useEffect(()=>{const h=f.current;return()=>{h.forEach(p=>{p.startsWith("blob:")&&URL.revokeObjectURL(p)}),h.clear()}},[]),{pictures:t,isLoading:a,error:u,refetch:d}},Fg=({title:e,subtitle:t,showSpinner:n=!1})=>A.jsxs("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"#f8f9fa",gap:"16px"},children:[n&&A.jsxs(A.Fragment,{children:[A.jsx("div",{style:{width:"48px",height:"48px",border:"4px solid #e5e7eb",borderTopColor:"#3b82f6",borderRadius:"50%",animation:"spin 1s linear infinite"}}),A.jsx("style",{children:`
            @keyframes spin {
              to {
                transform: rotate(360deg);
              }
            }
          `})]}),A.jsxs("div",{style:{textAlign:"center"},children:[A.jsx("h1",{style:{fontSize:"20px",fontWeight:700,color:"#1f2937",margin:0},children:e}),t&&A.jsx("div",{style:{fontSize:"14px",color:"#6b7280",marginTop:"8px"},children:t})]})]}),GE=T.div`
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
`,FY=T.div`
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
`,WY=T.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,JY=T.h1`
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,eG=T.div`
  font-size: 14px;
  color: #6b7280;
`,tG=T.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  width: 100%;

  @media (max-width: 768px) {
    justify-content: space-between;
    width: 100%;
  }
`,KE=T.div`
  display: flex;
  gap: 12px;
  align-items: center;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,nG=T.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;

  @media (max-width: 768px) {
    gap: 16px;
  }
`,rG=T.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,aG=T.div`
  background: transparent;
  padding: 0;

  @media (max-width: 768px) {
    padding: 0;
  }
`,XE=T.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,iG=T.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 12px;
    border-radius: 8px;
  }
`,ws=T.button`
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
`,oG=T.div`
  display: flex;
  align-items: center;
`,lG=T.button`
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
`,uG=T.input`
  display: none;
`,cG=T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  overflow: hidden;
`,sG=T.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`,fG=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 8px;
  }
`,dG=T.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  background: #f9fafb;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`,hG=T.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,pG=T(dv)`
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;

  /* Ensure our placeholders are visible */
  > * {
    width: 100%;
    height: 100%;
  }
`,mG=T.div`
  text-align: center;
  color: #9ca3af;
  font-style: italic;
  padding: 40px 20px;
  font-size: 16px;
`,gG=T.div`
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
`,vG=T.div`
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
`,yG=T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,bG=T.h2`
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`,xG=T.button`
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
`,wG=T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f9fafb;
  padding: 20px;
`,SG=T.div`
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
`,EG=T.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`,AG=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 12px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
    gap: 8px;
  }
`,OG=T.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: #f9fafb;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`,TG=T.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,jG=({targetSize:e,endType:t})=>{const{defaultBowType:n,defaultDistance:a,defaultTargetSize:o,profileUpdatedAt:u}=bf(),s=x.useMemo(()=>({targetSize:e,endType:t,bowType:n,distance:a}),[e,t,n,a]),{session:f,currentEnd:d,isLoading:h,isSessionComplete:p,canAddArrow:g,canFinishEnd:y,addArrow:b,removeLastArrow:S,isUndoing:E,finishCurrentEnd:w,finishSession:j,resetSession:M,updateCurrentEndSettings:k}=YY(s),N=x.useCallback(X=>{d&&k(X,d.distance||{value:18,label:"18m"},d.targetSize||e)},[k,d,e]),D=x.useCallback(X=>{d&&k(d.bowType||"compound",X,d.targetSize||e)},[k,d,e]),$=x.useCallback(X=>{d&&k(d.bowType||"compound",d.distance||{value:18,label:"18m"},X)},[k,d]);uv(d,N);const{selectedDistance:Y}=hv(d,D);yf();const[Z,W]=x.useState(!1);x.useEffect(()=>{d&&(!d.arrows||d.arrows.length===0)&&u>0&&k(n,a,o)},[n,a,o,u,d?.id,d?.arrows?.length]);const le=x.useRef(null),te=x.useRef(null),[ae,ce]=x.useState(!1),{uploadEndPicture:me}=ZY(f?.id||"",d?.id||""),ve=d?.targetSize??e,L=()=>{const X=window.innerWidth,ne=X<=768;if(X<=480){const ie=X*.95;return{width:ie,height:ie}}else if(ne){const ie=X*.95;return{width:ie,height:ie}}return{width:800,height:800}},[K,oe]=x.useState(L());x.useEffect(()=>{const X=()=>{oe(L())};return window.addEventListener("resize",X),()=>window.removeEventListener("resize",X)},[]);const ue=(X,ne)=>{if(!g)return;const re=K.width,ie=K.height,Oe=Vt?1.3:1.8,he=re*Oe,de=ie*Oe,Pe=(he-re)/2,He=(de-ie)/2,Re=X-Pe,$e=ne-He;b(Re,$e,re,ie)},Ae=()=>{y&&w()},Ne=()=>{j()},Ce=()=>{M()},Te=()=>{W(!0)},Ge=()=>{W(!1)},Ie=()=>{y&&d?.id&&f?.id&&te.current?.click()},qt=async X=>{const ne=X.target.files?.[0];if(ne&&y){ce(!0);try{await me(ne)&&w()}catch{}finally{ce(!1),te.current&&(te.current.value="")}}},[Vt,Zt]=x.useState(()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));x.useLayoutEffect(()=>{const X=()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<=768;Zt(X());const ne=()=>{Zt(X())};return window.addEventListener("resize",ne),()=>window.removeEventListener("resize",ne)},[]);const{pictures:ee,isLoading:Se}=QY(p&&f?f.id:""),[je,z]=x.useState(!1),[F,H]=x.useState(null);return x.useEffect(()=>{if(p&&!je){const X=setTimeout(()=>{z(!0)},300);return()=>clearTimeout(X)}else!p&&je&&z(!1)},[p,je]),h||!f?A.jsx(Fg,{title:"Loading Session...",subtitle:"Setting up your practice session"}):p?je?A.jsxs(GE,{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",overflow:"hidden",padding:0,minHeight:"unset",height:"100dvh",gap:0},children:[A.jsx("div",{style:{height:"20dvh",flexShrink:0,padding:"8px"},children:A.jsx(M4,{session:f})}),A.jsx("div",{style:{height:!Se&&ee.length>0?"35dvh":"70dvh",flexShrink:0,padding:"0 8px"},children:A.jsx(EG,{children:f.ends.length>0?A.jsx(AG,{children:f.ends.map(X=>A.jsxs(OG,{onClick:()=>H(X),style:{cursor:"pointer"},children:[A.jsxs(TG,{children:["End ",X.endNumber," - ",X.endTotal," points"]}),A.jsx(Zg,{size:X.targetSize||"122cm",arrows:X.arrows,width:300,height:300,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})]},X.id))}):A.jsx(mG,{children:"No ends in this session."})})}),!Se&&ee.length>0&&A.jsx("div",{style:{height:"35dvh",flexShrink:0,padding:"0 8px"},children:A.jsx(sG,{children:A.jsx(fG,{children:ee.map(X=>{const ne=f.ends.find(re=>re.endNumber===X.endNumber);return A.jsxs(dG,{children:[A.jsxs(hG,{children:["End ",X.endNumber," - ",ne?.endTotal||0," points"]}),A.jsx(pG,{src:X.url,alt:`End ${X.endNumber} picture`,onError:()=>{}})]},X.id)})})})}),A.jsx("div",{style:{height:"10dvh",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"},children:A.jsxs(XE,{style:{padding:"8px",background:"#ffffff",borderTop:"1px solid #e5e7eb"},children:[A.jsx(qE,{}),A.jsx(ws,{$variant:"primary",onClick:Ce,children:"Start New Session"})]})}),F&&A.jsx(gG,{onClick:()=>H(null),children:A.jsxs(vG,{onClick:X=>X.stopPropagation(),children:[A.jsxs(yG,{children:[A.jsxs(bG,{children:["End ",F.endNumber," - ",F.endTotal," points"]}),A.jsx(xG,{onClick:()=>H(null),children:"×"})]}),A.jsx(wG,{children:A.jsx(Zg,{size:F.targetSize||"122cm",arrows:F.arrows,width:500,height:500,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})}),A.jsxs(SG,{children:[A.jsx("span",{children:A.jsx("span",{className:"distance",children:F.distance?.label||"18m"})}),A.jsx("span",{children:"•"}),A.jsx("span",{children:A.jsx("span",{className:"bow-type",children:F.bowType||"recurve"})}),A.jsx("span",{children:"•"}),A.jsx("span",{children:A.jsx("span",{className:"target-size",children:F.targetSize||"122cm"})})]})]})})]}):A.jsx(Fg,{title:"Session Complete!",subtitle:"Preparing your results..."}):A.jsxs(GE,{children:[A.jsxs(FY,{children:[A.jsxs(WY,{children:[A.jsx(JY,{children:"Practice Session"}),A.jsxs(eG,{children:[A.jsx("span",{"data-testid":"session-target-size",children:ve})," ","target -"," ",A.jsx("span",{"data-testid":"session-distance",children:Y.label})," ","-"," ",A.jsx("span",{"data-testid":"session-arrow-count",children:d?.arrows.length||0})," ","arrows - end #",A.jsx("span",{"data-testid":"session-end-number",children:d?.endNumber||1})]})]}),A.jsxs(tG,{children:[A.jsxs(KE,{children:[A.jsx(d_,{currentEnd:d,onSelect:$,"data-testid":"target-size-selector"}),A.jsx(Z4,{"data-testid":"bow-type-selector"}),A.jsx(VY,{currentEnd:d,onSelect:D,"data-testid":"distance-selector"})]}),A.jsxs(KE,{children:[A.jsx(qE,{}),A.jsx(S_,{ref:le,onClick:Te,"data-testid":"profile-button"})]})]})]}),A.jsx(nG,{children:A.jsxs(rG,{children:[A.jsxs(aG,{children:[A.jsx(cG,{"data-testid":"target-container",children:A.jsx(O4,{size:ve,arrows:d?.arrows||[],onTargetClick:ue,width:K.width,height:K.height,showNumbers:!Vt,expansionFactor:Vt?1.3:1.8,"data-testid":"target"})}),A.jsx(uG,{ref:te,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:qt,capture:Vt?"environment":void 0})]}),A.jsx(iG,{children:A.jsxs(XE,{children:[A.jsx(ws,{onClick:S,disabled:!d||d.arrows.length===0||E,children:"Undo"}),A.jsxs(oG,{children:[A.jsx(ws,{$variant:"primary",$isConnected:"left",onClick:Ae,disabled:!y||ae,children:ae?"Uploading...":"Finish End"}),A.jsx(lG,{$variant:"primary",$isConnected:"right",onClick:Ie,disabled:!y||ae,title:"Take picture and finish end","data-testid":"camera-finish-end-button",children:"📷"})]}),A.jsx(ws,{$variant:"danger",onClick:Ne,children:"Finish Session"})]})})]})}),A.jsx(CD,{isOpen:Z,onClose:Ge,triggerElementRef:le})]})};T.div`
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
`;const CG=QE`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`,MG=QE`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`,kG=T.div`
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
  animation: ${e=>e.$isExiting?MG:CG} 0.3s ease-out;

  @media (max-width: 768px) {
    top: 16px;
    right: 16px;
    left: 16px;
    min-width: auto;
  }
`,_G=T.span`
  font-size: 16px;
  color: white;
`,DG=({message:e,isVisible:t,onClose:n,duration:a=1e3})=>{const[o,u]=x.useState(!1);return x.useEffect(()=>{if(t){u(!1);const s=setTimeout(()=>{u(!0),setTimeout(n,300)},a);return()=>clearTimeout(s)}},[t,a,n]),t?A.jsxs(kG,{$isVisible:t,$isExiting:o,"data-testid":"toast-notification",children:[A.jsx(_G,{children:"✓"}),e]}):null};function zG(){const e=zY(),t=UY(),[n,a]=Kr.useState(!1);Kr.useEffect(()=>{if(t.pendingCount>0||t.isSyncing)a(!0);else{const u=setTimeout(()=>a(!1),3e3);return()=>clearTimeout(u)}},[t.pendingCount,t.isSyncing]);const o=()=>{BY()};return e&&!n?null:A.jsxs("div",{className:"offline-indicator",children:[!e&&A.jsxs("div",{className:"network-status offline",children:[A.jsx("span",{className:"status-icon",children:"⚠️"}),A.jsx("span",{className:"status-text",children:"You are offline. Your practice data will be saved locally and synced when you're back online."})]}),n&&A.jsxs("div",{className:`sync-status ${t.isSyncing?"syncing":t.lastError?"error":"pending"}`,children:[t.isSyncing&&A.jsxs(A.Fragment,{children:[A.jsx("span",{className:"sync-icon spinning",children:"🔄"}),A.jsx("span",{className:"sync-text",children:"Syncing..."})]}),!t.isSyncing&&t.pendingCount>0&&A.jsxs(A.Fragment,{children:[A.jsx("span",{className:"sync-icon",children:"📤"}),A.jsxs("span",{className:"sync-text",children:[t.pendingCount," item",t.pendingCount!==1?"s":""," pending sync"]}),e&&A.jsx("button",{className:"retry-button",onClick:o,"aria-label":"Retry sync",children:"Retry"})]}),!t.isSyncing&&t.pendingCount===0&&t.lastSyncTime&&A.jsxs(A.Fragment,{children:[A.jsx("span",{className:"sync-icon",children:"✅"}),A.jsx("span",{className:"sync-text",children:"All data synced"})]}),t.lastError&&A.jsxs("span",{className:"sync-error",title:t.lastError,children:["Error: ",t.lastError]})]})]})}function VE(e){return e.url}function PG(){const[e,t]=x.useState({isInitialized:!1,isLoading:!0,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});x.useEffect(()=>{let o=!0;const u=async f=>{if(Na.isOnline)try{performance.mark("init-data-fetch-start");const[d,h]=await Promise.allSettled([dr.getProfile(),dr.getProfilePictureMetadata()]);if(performance.mark("init-data-fetch-end"),performance.measure("init-data-fetch","init-data-fetch-start","init-data-fetch-end"),!o)return;if(d.status==="rejected"){const b=d.reason;if(b instanceof Error&&(b.message.includes("401")||b.message.includes("Unauthorized")||b.message.includes("Invalid session token")||b.message.toLowerCase().includes("invalid token"))){qk(),o&&t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});return}}const p=d.status==="fulfilled"&&d.value?{...d.value,createdAt:d.value.createdAt||Date.now(),updatedAt:d.value.updatedAt||Date.now()}:null,g=h.status==="fulfilled"&&h.value?h.value:null,y=g?VE(g):null;if(!o)return;t({isInitialized:!0,isLoading:!1,profile:p,profilePictureUrl:y,profilePictureMetadata:g,sessionToken:f}),performance.mark("app-init-complete"),performance.measure("app-init-total","app-init-start","app-init-complete"),y&&f&&ag(y,f).catch(b=>{})}catch{if(!o)return;t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:f})}};return(async()=>{performance.mark("app-init-start"),performance.mark("token-fetch-start");const f=await za();performance.mark("token-fetch-end"),performance.measure("token-fetch","token-fetch-start","token-fetch-end"),o&&(t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:f}),Na.isOnline&&(f?u(f).catch(d=>{}):dr.getProfile().then(async()=>{const d=await za();d&&o&&await u(d)}).catch(d=>{})))})(),()=>{o=!1}},[]);const n=x.useCallback(async()=>{try{const o=await dr.getProfile();if(o){const u={...o,createdAt:o.createdAt||Date.now(),updatedAt:o.updatedAt||Date.now()};t(s=>({...s,profile:u}))}else t(u=>({...u,profile:null}))}catch{t(u=>({...u,profile:null}))}},[]),a=x.useCallback(async()=>{try{const o=await dr.getProfilePictureMetadata();if(o){const u=VE(o);t(f=>({...f,profilePictureUrl:u,profilePictureMetadata:o}));const s=await za();s&&ag(u,s).catch(f=>{})}else t(u=>({...u,profilePictureUrl:null,profilePictureMetadata:null}))}catch{t(u=>({...u,profilePictureUrl:null,profilePictureMetadata:null}))}},[]);return{...e,refreshProfile:n,refreshProfilePicture:a}}function NG({children:e}){const t=PG();return A.jsx(vA.Provider,{value:t,children:e})}const lM="aircherlog.localNoteDismissed",RG=T.div`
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
`,LG=T.button`
  flex: none;
  border: none;
  background: transparent;
  color: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  padding: 0 2px;
`;function $G(){try{return localStorage.getItem(lM)==="1"}catch{return!1}}function UG(){const[e,t]=x.useState($G);if(e)return null;const n=()=>{try{localStorage.setItem(lM,"1")}catch{}t(!0)};return A.jsxs(RG,{role:"note","data-testid":"local-mode-note",children:[A.jsx("span",{children:AA}),A.jsx(LG,{type:"button",onClick:n,"aria-label":"Dismiss note","data-testid":"local-mode-note-dismiss",children:"×"})]})}const ZE=Ek`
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
`,BG=T.div`
  min-height: 100vh;
  background: #f8f9fa;
`;function IG(){const{isInitialized:e,isLoading:t}=lv(),n=U1.targetSize,a=U1.endType,[o,u]=x.useState({message:"",isVisible:!1});x.useEffect(()=>{const f=d=>{u({message:d.detail.message,isVisible:!0})};return window.addEventListener("profileSaveSuccess",f),()=>window.removeEventListener("profileSaveSuccess",f)},[]);const s=()=>{u(f=>({...f,isVisible:!1}))};return!e||t?A.jsxs(A.Fragment,{children:[A.jsx(ZE,{}),A.jsx(Fg,{title:"Loading AIrcherlog...",showSpinner:!0})]}):A.jsxs(BG,{children:[A.jsx(ZE,{}),A.jsx(zG,{}),A.jsx(UG,{}),A.jsxs(B3,{children:[A.jsx(ng,{path:"/",element:A.jsx(jG,{targetSize:n,endType:a})}),A.jsx(ng,{path:"*",element:A.jsx($3,{to:"/",replace:!0})})]}),A.jsx(DG,{message:o.message,isVisible:o.isVisible,onClose:s,duration:1e3})]})}function qG(){return A.jsx(NG,{children:A.jsx(IG,{})})}const Wg="/archery/";za().catch(e=>{});I_();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register(`${Wg}sw.js`,{scope:Wg}).then(e=>{}).catch(e=>{})});Zk.createRoot(document.getElementById("root")).render(A.jsx(x.StrictMode,{children:A.jsx(c4,{basename:Wg.replace(/\/$/,"")||void 0,children:A.jsx(qG,{})})}));export{XG as i};

var Pk=Object.defineProperty;var Rk=(e,t,n)=>t in e?Pk(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var ln=(e,t,n)=>Rk(e,typeof t!="symbol"?t+"":t,n);import{r as x,d as O,R as yr,a as Nk,m as uA,f as $k}from"./styled-components-BGXhcDSk.js";import{r as bf,a as sA,g as Oi}from"./react-vendor-9sitkZcQ.js";import{T as Oo,a as ou,t as lm,D as um,b as cA,V as xf,p as pr,g as Na,S as ov,B as Lk,c as Bk,l as fA,r as Uk,d as Ik,e as qk,s as tr,F as Hk,I as lv,f as gp,h as Yk,i as Hl,j as I1,k as Gk,m as Xk,n as Xs,o as q1,q as Ks,u as Wn,v as dr,w as H1,x as Vs,y as Fs,z as Kk,A as Y1,C as mp,E as Vk,G as vp,H as G1,J as X1,K as Fk,L as Zk,M as Qk,N as Wk,O as Jk,P as e3,Q as t3,_ as n3,R as r3,U as K1}from"./utils-3X_GrDa9.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const u of o)if(u.type==="childList")for(const c of u.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function n(o){const u={};return o.integrity&&(u.integrity=o.integrity),o.referrerPolicy&&(u.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?u.credentials="include":o.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(o){if(o.ep)return;o.ep=!0;const u=n(o);fetch(o.href,u)}})();var yp={exports:{}},Yl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var V1;function a3(){if(V1)return Yl;V1=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,o,u){var c=null;if(u!==void 0&&(c=""+u),o.key!==void 0&&(c=""+o.key),"key"in o){u={};for(var f in o)f!=="key"&&(u[f]=o[f])}else u=o;return o=u.ref,{$$typeof:e,type:a,key:c,ref:o!==void 0?o:null,props:u}}return Yl.Fragment=t,Yl.jsx=n,Yl.jsxs=n,Yl}var F1;function i3(){return F1||(F1=1,yp.exports=a3()),yp.exports}var w=i3(),bp={exports:{}},Gl={},xp={exports:{}},wp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Z1;function o3(){return Z1||(Z1=1,(function(e){function t(L,K){var le=L.length;L.push(K);e:for(;0<le;){var ue=le-1>>>1,Ae=L[ue];if(0<o(Ae,K))L[ue]=K,L[le]=Ae,le=ue;else break e}}function n(L){return L.length===0?null:L[0]}function a(L){if(L.length===0)return null;var K=L[0],le=L.pop();if(le!==K){L[0]=le;e:for(var ue=0,Ae=L.length,Re=Ae>>>1;ue<Re;){var Ce=2*(ue+1)-1,Te=L[Ce],Ge=Ce+1,Ie=L[Ge];if(0>o(Te,le))Ge<Ae&&0>o(Ie,Te)?(L[ue]=Ie,L[Ge]=le,ue=Ge):(L[ue]=Te,L[Ce]=le,ue=Ce);else if(Ge<Ae&&0>o(Ie,le))L[ue]=Ie,L[Ge]=le,ue=Ge;else break e}}return K}function o(L,K){var le=L.sortIndex-K.sortIndex;return le!==0?le:L.id-K.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;e.unstable_now=function(){return u.now()}}else{var c=Date,f=c.now();e.unstable_now=function(){return c.now()-f}}var d=[],h=[],p=1,m=null,y=3,b=!1,A=!1,S=!1,E=!1,j=typeof setTimeout=="function"?setTimeout:null,M=typeof clearTimeout=="function"?clearTimeout:null,k=typeof setImmediate<"u"?setImmediate:null;function R(L){for(var K=n(h);K!==null;){if(K.callback===null)a(h);else if(K.startTime<=L)a(h),K.sortIndex=K.expirationTime,t(d,K);else break;K=n(h)}}function D(L){if(S=!1,R(L),!A)if(n(d)!==null)A=!0,$||($=!0,re());else{var K=n(h);K!==null&&ve(D,K.startTime-L)}}var $=!1,B=-1,Y=5,F=-1;function ie(){return E?!0:!(e.unstable_now()-F<Y)}function Q(){if(E=!1,$){var L=e.unstable_now();F=L;var K=!0;try{e:{A=!1,S&&(S=!1,M(B),B=-1),b=!0;var le=y;try{t:{for(R(L),m=n(d);m!==null&&!(m.expirationTime>L&&ie());){var ue=m.callback;if(typeof ue=="function"){m.callback=null,y=m.priorityLevel;var Ae=ue(m.expirationTime<=L);if(L=e.unstable_now(),typeof Ae=="function"){m.callback=Ae,R(L),K=!0;break t}m===n(d)&&a(d),R(L)}else a(d);m=n(d)}if(m!==null)K=!0;else{var Re=n(h);Re!==null&&ve(D,Re.startTime-L),K=!1}}break e}finally{m=null,y=le,b=!1}K=void 0}}finally{K?re():$=!1}}}var re;if(typeof k=="function")re=function(){k(Q)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,ge=se.port2;se.port1.onmessage=Q,re=function(){ge.postMessage(null)}}else re=function(){j(Q,0)};function ve(L,K){B=j(function(){L(e.unstable_now())},K)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(L){L.callback=null},e.unstable_forceFrameRate=function(L){0>L||125<L||(Y=0<L?Math.floor(1e3/L):5)},e.unstable_getCurrentPriorityLevel=function(){return y},e.unstable_next=function(L){switch(y){case 1:case 2:case 3:var K=3;break;default:K=y}var le=y;y=K;try{return L()}finally{y=le}},e.unstable_requestPaint=function(){E=!0},e.unstable_runWithPriority=function(L,K){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var le=y;y=L;try{return K()}finally{y=le}},e.unstable_scheduleCallback=function(L,K,le){var ue=e.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?ue+le:ue):le=ue,L){case 1:var Ae=-1;break;case 2:Ae=250;break;case 5:Ae=1073741823;break;case 4:Ae=1e4;break;default:Ae=5e3}return Ae=le+Ae,L={id:p++,callback:K,priorityLevel:L,startTime:le,expirationTime:Ae,sortIndex:-1},le>ue?(L.sortIndex=le,t(h,L),n(d)===null&&L===n(h)&&(S?(M(B),B=-1):S=!0,ve(D,le-ue))):(L.sortIndex=Ae,t(d,L),A||b||(A=!0,$||($=!0,re()))),L},e.unstable_shouldYield=ie,e.unstable_wrapCallback=function(L){var K=y;return function(){var le=y;y=K;try{return L.apply(this,arguments)}finally{y=le}}}})(wp)),wp}var Q1;function l3(){return Q1||(Q1=1,xp.exports=o3()),xp.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var W1;function u3(){if(W1)return Gl;W1=1;var e=l3(),t=bf(),n=sA();function a(r){var i="https://react.dev/errors/"+r;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)i+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+r+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(r){return!(!r||r.nodeType!==1&&r.nodeType!==9&&r.nodeType!==11)}function u(r){var i=r,l=r;if(r.alternate)for(;i.return;)i=i.return;else{r=i;do i=r,(i.flags&4098)!==0&&(l=i.return),r=i.return;while(r)}return i.tag===3?l:null}function c(r){if(r.tag===13){var i=r.memoizedState;if(i===null&&(r=r.alternate,r!==null&&(i=r.memoizedState)),i!==null)return i.dehydrated}return null}function f(r){if(u(r)!==r)throw Error(a(188))}function d(r){var i=r.alternate;if(!i){if(i=u(r),i===null)throw Error(a(188));return i!==r?null:r}for(var l=r,s=i;;){var g=l.return;if(g===null)break;var v=g.alternate;if(v===null){if(s=g.return,s!==null){l=s;continue}break}if(g.child===v.child){for(v=g.child;v;){if(v===l)return f(g),r;if(v===s)return f(g),i;v=v.sibling}throw Error(a(188))}if(l.return!==s.return)l=g,s=v;else{for(var T=!1,C=g.child;C;){if(C===l){T=!0,l=g,s=v;break}if(C===s){T=!0,s=g,l=v;break}C=C.sibling}if(!T){for(C=v.child;C;){if(C===l){T=!0,l=v,s=g;break}if(C===s){T=!0,s=v,l=g;break}C=C.sibling}if(!T)throw Error(a(189))}}if(l.alternate!==s)throw Error(a(190))}if(l.tag!==3)throw Error(a(188));return l.stateNode.current===l?r:i}function h(r){var i=r.tag;if(i===5||i===26||i===27||i===6)return r;for(r=r.child;r!==null;){if(i=h(r),i!==null)return i;r=r.sibling}return null}var p=Object.assign,m=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),A=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),E=Symbol.for("react.profiler"),j=Symbol.for("react.provider"),M=Symbol.for("react.consumer"),k=Symbol.for("react.context"),R=Symbol.for("react.forward_ref"),D=Symbol.for("react.suspense"),$=Symbol.for("react.suspense_list"),B=Symbol.for("react.memo"),Y=Symbol.for("react.lazy"),F=Symbol.for("react.activity"),ie=Symbol.for("react.memo_cache_sentinel"),Q=Symbol.iterator;function re(r){return r===null||typeof r!="object"?null:(r=Q&&r[Q]||r["@@iterator"],typeof r=="function"?r:null)}var se=Symbol.for("react.client.reference");function ge(r){if(r==null)return null;if(typeof r=="function")return r.$$typeof===se?null:r.displayName||r.name||null;if(typeof r=="string")return r;switch(r){case A:return"Fragment";case E:return"Profiler";case S:return"StrictMode";case D:return"Suspense";case $:return"SuspenseList";case F:return"Activity"}if(typeof r=="object")switch(r.$$typeof){case b:return"Portal";case k:return(r.displayName||"Context")+".Provider";case M:return(r._context.displayName||"Context")+".Consumer";case R:var i=r.render;return r=r.displayName,r||(r=i.displayName||i.name||"",r=r!==""?"ForwardRef("+r+")":"ForwardRef"),r;case B:return i=r.displayName||null,i!==null?i:ge(r.type)||"Memo";case Y:i=r._payload,r=r._init;try{return ge(r(i))}catch{}}return null}var ve=Array.isArray,L=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le={pending:!1,data:null,method:null,action:null},ue=[],Ae=-1;function Re(r){return{current:r}}function Ce(r){0>Ae||(r.current=ue[Ae],ue[Ae]=null,Ae--)}function Te(r,i){Ae++,ue[Ae]=r.current,r.current=i}var Ge=Re(null),Ie=Re(null),qt=Re(null),Vt=Re(null);function Ft(r,i){switch(Te(qt,i),Te(Ie,r),Te(Ge,null),i.nodeType){case 9:case 11:r=(r=i.documentElement)&&(r=r.namespaceURI)?g1(r):0;break;default:if(r=i.tagName,i=i.namespaceURI)i=g1(i),r=m1(i,r);else switch(r){case"svg":r=1;break;case"math":r=2;break;default:r=0}}Ce(Ge),Te(Ge,r)}function te(){Ce(Ge),Ce(Ie),Ce(qt)}function Se(r){r.memoizedState!==null&&Te(Vt,r);var i=Ge.current,l=m1(i,r.type);i!==l&&(Te(Ie,r),Te(Ge,l))}function je(r){Ie.current===r&&(Ce(Ge),Ce(Ie)),Vt.current===r&&(Ce(Vt),Ll._currentValue=le)}var z=Object.prototype.hasOwnProperty,J=e.unstable_scheduleCallback,G=e.unstable_cancelCallback,V=e.unstable_shouldYield,ne=e.unstable_requestPaint,ae=e.unstable_now,oe=e.unstable_getCurrentPriorityLevel,Oe=e.unstable_ImmediatePriority,he=e.unstable_UserBlockingPriority,de=e.unstable_NormalPriority,Pe=e.unstable_LowPriority,He=e.unstable_IdlePriority,Ne=e.log,Le=e.unstable_setDisableYieldValue,xe=null,_e=null;function Ye(r){if(typeof Ne=="function"&&Le(r),_e&&typeof _e.setStrictMode=="function")try{_e.setStrictMode(xe,r)}catch{}}var ct=Math.clz32?Math.clz32:sa,ua=Math.log,Pt=Math.LN2;function sa(r){return r>>>=0,r===0?32:31-(ua(r)/Pt|0)|0}var Er=256,Kn=4194304;function Vn(r){var i=r&42;if(i!==0)return i;switch(r&-r){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return r&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return r}}function ut(r,i,l){var s=r.pendingLanes;if(s===0)return 0;var g=0,v=r.suspendedLanes,T=r.pingedLanes;r=r.warmLanes;var C=s&134217727;return C!==0?(s=C&~v,s!==0?g=Vn(s):(T&=C,T!==0?g=Vn(T):l||(l=C&~r,l!==0&&(g=Vn(l))))):(C=s&~v,C!==0?g=Vn(C):T!==0?g=Vn(T):l||(l=s&~r,l!==0&&(g=Vn(l)))),g===0?0:i!==0&&i!==g&&(i&v)===0&&(v=g&-g,l=i&-i,v>=l||v===32&&(l&4194048)!==0)?i:g}function jn(r,i){return(r.pendingLanes&~(r.suspendedLanes&~r.pingedLanes)&i)===0}function rd(r,i){switch(r){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ci(){var r=Er;return Er<<=1,(Er&4194048)===0&&(Er=256),r}function J0(){var r=Kn;return Kn<<=1,(Kn&62914560)===0&&(Kn=4194304),r}function ad(r){for(var i=[],l=0;31>l;l++)i.push(r);return i}function Vo(r,i){r.pendingLanes|=i,i!==268435456&&(r.suspendedLanes=0,r.pingedLanes=0,r.warmLanes=0)}function S6(r,i,l,s,g,v){var T=r.pendingLanes;r.pendingLanes=l,r.suspendedLanes=0,r.pingedLanes=0,r.warmLanes=0,r.expiredLanes&=l,r.entangledLanes&=l,r.errorRecoveryDisabledLanes&=l,r.shellSuspendCounter=0;var C=r.entanglements,_=r.expirationTimes,I=r.hiddenUpdates;for(l=T&~l;0<l;){var Z=31-ct(l),ee=1<<Z;C[Z]=0,_[Z]=-1;var q=I[Z];if(q!==null)for(I[Z]=null,Z=0;Z<q.length;Z++){var H=q[Z];H!==null&&(H.lane&=-536870913)}l&=~ee}s!==0&&ey(r,s,0),v!==0&&g===0&&r.tag!==0&&(r.suspendedLanes|=v&~(T&~i))}function ey(r,i,l){r.pendingLanes|=i,r.suspendedLanes&=~i;var s=31-ct(i);r.entangledLanes|=i,r.entanglements[s]=r.entanglements[s]|1073741824|l&4194090}function ty(r,i){var l=r.entangledLanes|=i;for(r=r.entanglements;l;){var s=31-ct(l),g=1<<s;g&i|r[s]&i&&(r[s]|=i),l&=~g}}function id(r){switch(r){case 2:r=1;break;case 8:r=4;break;case 32:r=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:r=128;break;case 268435456:r=134217728;break;default:r=0}return r}function od(r){return r&=-r,2<r?8<r?(r&134217727)!==0?32:268435456:8:2}function ny(){var r=K.p;return r!==0?r:(r=window.event,r===void 0?32:R1(r.type))}function E6(r,i){var l=K.p;try{return K.p=r,i()}finally{K.p=l}}var ca=Math.random().toString(36).slice(2),Ht="__reactFiber$"+ca,tn="__reactProps$"+ca,Mi="__reactContainer$"+ca,ld="__reactEvents$"+ca,A6="__reactListeners$"+ca,O6="__reactHandles$"+ca,ry="__reactResources$"+ca,Fo="__reactMarker$"+ca;function ud(r){delete r[Ht],delete r[tn],delete r[ld],delete r[A6],delete r[O6]}function ki(r){var i=r[Ht];if(i)return i;for(var l=r.parentNode;l;){if(i=l[Mi]||l[Ht]){if(l=i.alternate,i.child!==null||l!==null&&l.child!==null)for(r=x1(r);r!==null;){if(l=r[Ht])return l;r=x1(r)}return i}r=l,l=r.parentNode}return null}function _i(r){if(r=r[Ht]||r[Mi]){var i=r.tag;if(i===5||i===6||i===13||i===26||i===27||i===3)return r}return null}function Zo(r){var i=r.tag;if(i===5||i===26||i===27||i===6)return r.stateNode;throw Error(a(33))}function Di(r){var i=r[ry];return i||(i=r[ry]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function jt(r){r[Fo]=!0}var ay=new Set,iy={};function Ga(r,i){zi(r,i),zi(r+"Capture",i)}function zi(r,i){for(iy[r]=i,r=0;r<i.length;r++)ay.add(i[r])}var T6=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),oy={},ly={};function j6(r){return z.call(ly,r)?!0:z.call(oy,r)?!1:T6.test(r)?ly[r]=!0:(oy[r]=!0,!1)}function Nu(r,i,l){if(j6(i))if(l===null)r.removeAttribute(i);else{switch(typeof l){case"undefined":case"function":case"symbol":r.removeAttribute(i);return;case"boolean":var s=i.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){r.removeAttribute(i);return}}r.setAttribute(i,""+l)}}function $u(r,i,l){if(l===null)r.removeAttribute(i);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":r.removeAttribute(i);return}r.setAttribute(i,""+l)}}function Ar(r,i,l,s){if(s===null)r.removeAttribute(l);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":r.removeAttribute(l);return}r.setAttributeNS(i,l,""+s)}}var sd,uy;function Pi(r){if(sd===void 0)try{throw Error()}catch(l){var i=l.stack.trim().match(/\n( *(at )?)/);sd=i&&i[1]||"",uy=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+sd+r+uy}var cd=!1;function fd(r,i){if(!r||cd)return"";cd=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(i){var ee=function(){throw Error()};if(Object.defineProperty(ee.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ee,[])}catch(H){var q=H}Reflect.construct(r,[],ee)}else{try{ee.call()}catch(H){q=H}r.call(ee.prototype)}}else{try{throw Error()}catch(H){q=H}(ee=r())&&typeof ee.catch=="function"&&ee.catch(function(){})}}catch(H){if(H&&q&&typeof H.stack=="string")return[H.stack,q.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var g=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");g&&g.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var v=s.DetermineComponentFrameRoot(),T=v[0],C=v[1];if(T&&C){var _=T.split(`
`),I=C.split(`
`);for(g=s=0;s<_.length&&!_[s].includes("DetermineComponentFrameRoot");)s++;for(;g<I.length&&!I[g].includes("DetermineComponentFrameRoot");)g++;if(s===_.length||g===I.length)for(s=_.length-1,g=I.length-1;1<=s&&0<=g&&_[s]!==I[g];)g--;for(;1<=s&&0<=g;s--,g--)if(_[s]!==I[g]){if(s!==1||g!==1)do if(s--,g--,0>g||_[s]!==I[g]){var Z=`
`+_[s].replace(" at new "," at ");return r.displayName&&Z.includes("<anonymous>")&&(Z=Z.replace("<anonymous>",r.displayName)),Z}while(1<=s&&0<=g);break}}}finally{cd=!1,Error.prepareStackTrace=l}return(l=r?r.displayName||r.name:"")?Pi(l):""}function C6(r){switch(r.tag){case 26:case 27:case 5:return Pi(r.type);case 16:return Pi("Lazy");case 13:return Pi("Suspense");case 19:return Pi("SuspenseList");case 0:case 15:return fd(r.type,!1);case 11:return fd(r.type.render,!1);case 1:return fd(r.type,!0);case 31:return Pi("Activity");default:return""}}function sy(r){try{var i="";do i+=C6(r),r=r.return;while(r);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}function Cn(r){switch(typeof r){case"bigint":case"boolean":case"number":case"string":case"undefined":return r;case"object":return r;default:return""}}function cy(r){var i=r.type;return(r=r.nodeName)&&r.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function M6(r){var i=cy(r)?"checked":"value",l=Object.getOwnPropertyDescriptor(r.constructor.prototype,i),s=""+r[i];if(!r.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var g=l.get,v=l.set;return Object.defineProperty(r,i,{configurable:!0,get:function(){return g.call(this)},set:function(T){s=""+T,v.call(this,T)}}),Object.defineProperty(r,i,{enumerable:l.enumerable}),{getValue:function(){return s},setValue:function(T){s=""+T},stopTracking:function(){r._valueTracker=null,delete r[i]}}}}function Lu(r){r._valueTracker||(r._valueTracker=M6(r))}function fy(r){if(!r)return!1;var i=r._valueTracker;if(!i)return!0;var l=i.getValue(),s="";return r&&(s=cy(r)?r.checked?"true":"false":r.value),r=s,r!==l?(i.setValue(r),!0):!1}function Bu(r){if(r=r||(typeof document<"u"?document:void 0),typeof r>"u")return null;try{return r.activeElement||r.body}catch{return r.body}}var k6=/[\n"\\]/g;function Mn(r){return r.replace(k6,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function dd(r,i,l,s,g,v,T,C){r.name="",T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?r.type=T:r.removeAttribute("type"),i!=null?T==="number"?(i===0&&r.value===""||r.value!=i)&&(r.value=""+Cn(i)):r.value!==""+Cn(i)&&(r.value=""+Cn(i)):T!=="submit"&&T!=="reset"||r.removeAttribute("value"),i!=null?hd(r,T,Cn(i)):l!=null?hd(r,T,Cn(l)):s!=null&&r.removeAttribute("value"),g==null&&v!=null&&(r.defaultChecked=!!v),g!=null&&(r.checked=g&&typeof g!="function"&&typeof g!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?r.name=""+Cn(C):r.removeAttribute("name")}function dy(r,i,l,s,g,v,T,C){if(v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(r.type=v),i!=null||l!=null){if(!(v!=="submit"&&v!=="reset"||i!=null))return;l=l!=null?""+Cn(l):"",i=i!=null?""+Cn(i):l,C||i===r.value||(r.value=i),r.defaultValue=i}s=s??g,s=typeof s!="function"&&typeof s!="symbol"&&!!s,r.checked=C?r.checked:!!s,r.defaultChecked=!!s,T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"&&(r.name=T)}function hd(r,i,l){i==="number"&&Bu(r.ownerDocument)===r||r.defaultValue===""+l||(r.defaultValue=""+l)}function Ri(r,i,l,s){if(r=r.options,i){i={};for(var g=0;g<l.length;g++)i["$"+l[g]]=!0;for(l=0;l<r.length;l++)g=i.hasOwnProperty("$"+r[l].value),r[l].selected!==g&&(r[l].selected=g),g&&s&&(r[l].defaultSelected=!0)}else{for(l=""+Cn(l),i=null,g=0;g<r.length;g++){if(r[g].value===l){r[g].selected=!0,s&&(r[g].defaultSelected=!0);return}i!==null||r[g].disabled||(i=r[g])}i!==null&&(i.selected=!0)}}function hy(r,i,l){if(i!=null&&(i=""+Cn(i),i!==r.value&&(r.value=i),l==null)){r.defaultValue!==i&&(r.defaultValue=i);return}r.defaultValue=l!=null?""+Cn(l):""}function py(r,i,l,s){if(i==null){if(s!=null){if(l!=null)throw Error(a(92));if(ve(s)){if(1<s.length)throw Error(a(93));s=s[0]}l=s}l==null&&(l=""),i=l}l=Cn(i),r.defaultValue=l,s=r.textContent,s===l&&s!==""&&s!==null&&(r.value=s)}function Ni(r,i){if(i){var l=r.firstChild;if(l&&l===r.lastChild&&l.nodeType===3){l.nodeValue=i;return}}r.textContent=i}var _6=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function gy(r,i,l){var s=i.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?s?r.setProperty(i,""):i==="float"?r.cssFloat="":r[i]="":s?r.setProperty(i,l):typeof l!="number"||l===0||_6.has(i)?i==="float"?r.cssFloat=l:r[i]=(""+l).trim():r[i]=l+"px"}function my(r,i,l){if(i!=null&&typeof i!="object")throw Error(a(62));if(r=r.style,l!=null){for(var s in l)!l.hasOwnProperty(s)||i!=null&&i.hasOwnProperty(s)||(s.indexOf("--")===0?r.setProperty(s,""):s==="float"?r.cssFloat="":r[s]="");for(var g in i)s=i[g],i.hasOwnProperty(g)&&l[g]!==s&&gy(r,g,s)}else for(var v in i)i.hasOwnProperty(v)&&gy(r,v,i[v])}function pd(r){if(r.indexOf("-")===-1)return!1;switch(r){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var D6=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),z6=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Uu(r){return z6.test(""+r)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":r}var gd=null;function md(r){return r=r.target||r.srcElement||window,r.correspondingUseElement&&(r=r.correspondingUseElement),r.nodeType===3?r.parentNode:r}var $i=null,Li=null;function vy(r){var i=_i(r);if(i&&(r=i.stateNode)){var l=r[tn]||null;e:switch(r=i.stateNode,i.type){case"input":if(dd(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),i=l.name,l.type==="radio"&&i!=null){for(l=r;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+Mn(""+i)+'"][type="radio"]'),i=0;i<l.length;i++){var s=l[i];if(s!==r&&s.form===r.form){var g=s[tn]||null;if(!g)throw Error(a(90));dd(s,g.value,g.defaultValue,g.defaultValue,g.checked,g.defaultChecked,g.type,g.name)}}for(i=0;i<l.length;i++)s=l[i],s.form===r.form&&fy(s)}break e;case"textarea":hy(r,l.value,l.defaultValue);break e;case"select":i=l.value,i!=null&&Ri(r,!!l.multiple,i,!1)}}}var vd=!1;function yy(r,i,l){if(vd)return r(i,l);vd=!0;try{var s=r(i);return s}finally{if(vd=!1,($i!==null||Li!==null)&&(Os(),$i&&(i=$i,r=Li,Li=$i=null,vy(i),r)))for(i=0;i<r.length;i++)vy(r[i])}}function Qo(r,i){var l=r.stateNode;if(l===null)return null;var s=l[tn]||null;if(s===null)return null;l=s[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(r=r.type,s=!(r==="button"||r==="input"||r==="select"||r==="textarea")),r=!s;break e;default:r=!1}if(r)return null;if(l&&typeof l!="function")throw Error(a(231,i,typeof l));return l}var Or=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),yd=!1;if(Or)try{var Wo={};Object.defineProperty(Wo,"passive",{get:function(){yd=!0}}),window.addEventListener("test",Wo,Wo),window.removeEventListener("test",Wo,Wo)}catch{yd=!1}var fa=null,bd=null,Iu=null;function by(){if(Iu)return Iu;var r,i=bd,l=i.length,s,g="value"in fa?fa.value:fa.textContent,v=g.length;for(r=0;r<l&&i[r]===g[r];r++);var T=l-r;for(s=1;s<=T&&i[l-s]===g[v-s];s++);return Iu=g.slice(r,1<s?1-s:void 0)}function qu(r){var i=r.keyCode;return"charCode"in r?(r=r.charCode,r===0&&i===13&&(r=13)):r=i,r===10&&(r=13),32<=r||r===13?r:0}function Hu(){return!0}function xy(){return!1}function nn(r){function i(l,s,g,v,T){this._reactName=l,this._targetInst=g,this.type=s,this.nativeEvent=v,this.target=T,this.currentTarget=null;for(var C in r)r.hasOwnProperty(C)&&(l=r[C],this[C]=l?l(v):v[C]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?Hu:xy,this.isPropagationStopped=xy,this}return p(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Hu)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Hu)},persist:function(){},isPersistent:Hu}),i}var Xa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(r){return r.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Yu=nn(Xa),Jo=p({},Xa,{view:0,detail:0}),P6=nn(Jo),xd,wd,el,Gu=p({},Jo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ed,button:0,buttons:0,relatedTarget:function(r){return r.relatedTarget===void 0?r.fromElement===r.srcElement?r.toElement:r.fromElement:r.relatedTarget},movementX:function(r){return"movementX"in r?r.movementX:(r!==el&&(el&&r.type==="mousemove"?(xd=r.screenX-el.screenX,wd=r.screenY-el.screenY):wd=xd=0,el=r),xd)},movementY:function(r){return"movementY"in r?r.movementY:wd}}),wy=nn(Gu),R6=p({},Gu,{dataTransfer:0}),N6=nn(R6),$6=p({},Jo,{relatedTarget:0}),Sd=nn($6),L6=p({},Xa,{animationName:0,elapsedTime:0,pseudoElement:0}),B6=nn(L6),U6=p({},Xa,{clipboardData:function(r){return"clipboardData"in r?r.clipboardData:window.clipboardData}}),I6=nn(U6),q6=p({},Xa,{data:0}),Sy=nn(q6),H6={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Y6={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},G6={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function X6(r){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(r):(r=G6[r])?!!i[r]:!1}function Ed(){return X6}var K6=p({},Jo,{key:function(r){if(r.key){var i=H6[r.key]||r.key;if(i!=="Unidentified")return i}return r.type==="keypress"?(r=qu(r),r===13?"Enter":String.fromCharCode(r)):r.type==="keydown"||r.type==="keyup"?Y6[r.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ed,charCode:function(r){return r.type==="keypress"?qu(r):0},keyCode:function(r){return r.type==="keydown"||r.type==="keyup"?r.keyCode:0},which:function(r){return r.type==="keypress"?qu(r):r.type==="keydown"||r.type==="keyup"?r.keyCode:0}}),V6=nn(K6),F6=p({},Gu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ey=nn(F6),Z6=p({},Jo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ed}),Q6=nn(Z6),W6=p({},Xa,{propertyName:0,elapsedTime:0,pseudoElement:0}),J6=nn(W6),eM=p({},Gu,{deltaX:function(r){return"deltaX"in r?r.deltaX:"wheelDeltaX"in r?-r.wheelDeltaX:0},deltaY:function(r){return"deltaY"in r?r.deltaY:"wheelDeltaY"in r?-r.wheelDeltaY:"wheelDelta"in r?-r.wheelDelta:0},deltaZ:0,deltaMode:0}),tM=nn(eM),nM=p({},Xa,{newState:0,oldState:0}),rM=nn(nM),aM=[9,13,27,32],Ad=Or&&"CompositionEvent"in window,tl=null;Or&&"documentMode"in document&&(tl=document.documentMode);var iM=Or&&"TextEvent"in window&&!tl,Ay=Or&&(!Ad||tl&&8<tl&&11>=tl),Oy=" ",Ty=!1;function jy(r,i){switch(r){case"keyup":return aM.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cy(r){return r=r.detail,typeof r=="object"&&"data"in r?r.data:null}var Bi=!1;function oM(r,i){switch(r){case"compositionend":return Cy(i);case"keypress":return i.which!==32?null:(Ty=!0,Oy);case"textInput":return r=i.data,r===Oy&&Ty?null:r;default:return null}}function lM(r,i){if(Bi)return r==="compositionend"||!Ad&&jy(r,i)?(r=by(),Iu=bd=fa=null,Bi=!1,r):null;switch(r){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Ay&&i.locale!=="ko"?null:i.data;default:return null}}var uM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function My(r){var i=r&&r.nodeName&&r.nodeName.toLowerCase();return i==="input"?!!uM[r.type]:i==="textarea"}function ky(r,i,l,s){$i?Li?Li.push(s):Li=[s]:$i=s,i=_s(i,"onChange"),0<i.length&&(l=new Yu("onChange","change",null,l,s),r.push({event:l,listeners:i}))}var nl=null,rl=null;function sM(r){c1(r,0)}function Xu(r){var i=Zo(r);if(fy(i))return r}function _y(r,i){if(r==="change")return i}var Dy=!1;if(Or){var Od;if(Or){var Td="oninput"in document;if(!Td){var zy=document.createElement("div");zy.setAttribute("oninput","return;"),Td=typeof zy.oninput=="function"}Od=Td}else Od=!1;Dy=Od&&(!document.documentMode||9<document.documentMode)}function Py(){nl&&(nl.detachEvent("onpropertychange",Ry),rl=nl=null)}function Ry(r){if(r.propertyName==="value"&&Xu(rl)){var i=[];ky(i,rl,r,md(r)),yy(sM,i)}}function cM(r,i,l){r==="focusin"?(Py(),nl=i,rl=l,nl.attachEvent("onpropertychange",Ry)):r==="focusout"&&Py()}function fM(r){if(r==="selectionchange"||r==="keyup"||r==="keydown")return Xu(rl)}function dM(r,i){if(r==="click")return Xu(i)}function hM(r,i){if(r==="input"||r==="change")return Xu(i)}function pM(r,i){return r===i&&(r!==0||1/r===1/i)||r!==r&&i!==i}var fn=typeof Object.is=="function"?Object.is:pM;function al(r,i){if(fn(r,i))return!0;if(typeof r!="object"||r===null||typeof i!="object"||i===null)return!1;var l=Object.keys(r),s=Object.keys(i);if(l.length!==s.length)return!1;for(s=0;s<l.length;s++){var g=l[s];if(!z.call(i,g)||!fn(r[g],i[g]))return!1}return!0}function Ny(r){for(;r&&r.firstChild;)r=r.firstChild;return r}function $y(r,i){var l=Ny(r);r=0;for(var s;l;){if(l.nodeType===3){if(s=r+l.textContent.length,r<=i&&s>=i)return{node:l,offset:i-r};r=s}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Ny(l)}}function Ly(r,i){return r&&i?r===i?!0:r&&r.nodeType===3?!1:i&&i.nodeType===3?Ly(r,i.parentNode):"contains"in r?r.contains(i):r.compareDocumentPosition?!!(r.compareDocumentPosition(i)&16):!1:!1}function By(r){r=r!=null&&r.ownerDocument!=null&&r.ownerDocument.defaultView!=null?r.ownerDocument.defaultView:window;for(var i=Bu(r.document);i instanceof r.HTMLIFrameElement;){try{var l=typeof i.contentWindow.location.href=="string"}catch{l=!1}if(l)r=i.contentWindow;else break;i=Bu(r.document)}return i}function jd(r){var i=r&&r.nodeName&&r.nodeName.toLowerCase();return i&&(i==="input"&&(r.type==="text"||r.type==="search"||r.type==="tel"||r.type==="url"||r.type==="password")||i==="textarea"||r.contentEditable==="true")}var gM=Or&&"documentMode"in document&&11>=document.documentMode,Ui=null,Cd=null,il=null,Md=!1;function Uy(r,i,l){var s=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Md||Ui==null||Ui!==Bu(s)||(s=Ui,"selectionStart"in s&&jd(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),il&&al(il,s)||(il=s,s=_s(Cd,"onSelect"),0<s.length&&(i=new Yu("onSelect","select",null,i,l),r.push({event:i,listeners:s}),i.target=Ui)))}function Ka(r,i){var l={};return l[r.toLowerCase()]=i.toLowerCase(),l["Webkit"+r]="webkit"+i,l["Moz"+r]="moz"+i,l}var Ii={animationend:Ka("Animation","AnimationEnd"),animationiteration:Ka("Animation","AnimationIteration"),animationstart:Ka("Animation","AnimationStart"),transitionrun:Ka("Transition","TransitionRun"),transitionstart:Ka("Transition","TransitionStart"),transitioncancel:Ka("Transition","TransitionCancel"),transitionend:Ka("Transition","TransitionEnd")},kd={},Iy={};Or&&(Iy=document.createElement("div").style,"AnimationEvent"in window||(delete Ii.animationend.animation,delete Ii.animationiteration.animation,delete Ii.animationstart.animation),"TransitionEvent"in window||delete Ii.transitionend.transition);function Va(r){if(kd[r])return kd[r];if(!Ii[r])return r;var i=Ii[r],l;for(l in i)if(i.hasOwnProperty(l)&&l in Iy)return kd[r]=i[l];return r}var qy=Va("animationend"),Hy=Va("animationiteration"),Yy=Va("animationstart"),mM=Va("transitionrun"),vM=Va("transitionstart"),yM=Va("transitioncancel"),Gy=Va("transitionend"),Xy=new Map,_d="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");_d.push("scrollEnd");function Fn(r,i){Xy.set(r,i),Ga(i,[r])}var Ky=new WeakMap;function kn(r,i){if(typeof r=="object"&&r!==null){var l=Ky.get(r);return l!==void 0?l:(i={value:r,source:i,stack:sy(i)},Ky.set(r,i),i)}return{value:r,source:i,stack:sy(i)}}var _n=[],qi=0,Dd=0;function Ku(){for(var r=qi,i=Dd=qi=0;i<r;){var l=_n[i];_n[i++]=null;var s=_n[i];_n[i++]=null;var g=_n[i];_n[i++]=null;var v=_n[i];if(_n[i++]=null,s!==null&&g!==null){var T=s.pending;T===null?g.next=g:(g.next=T.next,T.next=g),s.pending=g}v!==0&&Vy(l,g,v)}}function Vu(r,i,l,s){_n[qi++]=r,_n[qi++]=i,_n[qi++]=l,_n[qi++]=s,Dd|=s,r.lanes|=s,r=r.alternate,r!==null&&(r.lanes|=s)}function zd(r,i,l,s){return Vu(r,i,l,s),Fu(r)}function Hi(r,i){return Vu(r,null,null,i),Fu(r)}function Vy(r,i,l){r.lanes|=l;var s=r.alternate;s!==null&&(s.lanes|=l);for(var g=!1,v=r.return;v!==null;)v.childLanes|=l,s=v.alternate,s!==null&&(s.childLanes|=l),v.tag===22&&(r=v.stateNode,r===null||r._visibility&1||(g=!0)),r=v,v=v.return;return r.tag===3?(v=r.stateNode,g&&i!==null&&(g=31-ct(l),r=v.hiddenUpdates,s=r[g],s===null?r[g]=[i]:s.push(i),i.lane=l|536870912),v):null}function Fu(r){if(50<kl)throw kl=0,Bh=null,Error(a(185));for(var i=r.return;i!==null;)r=i,i=r.return;return r.tag===3?r.stateNode:null}var Yi={};function bM(r,i,l,s){this.tag=r,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function dn(r,i,l,s){return new bM(r,i,l,s)}function Pd(r){return r=r.prototype,!(!r||!r.isReactComponent)}function Tr(r,i){var l=r.alternate;return l===null?(l=dn(r.tag,i,r.key,r.mode),l.elementType=r.elementType,l.type=r.type,l.stateNode=r.stateNode,l.alternate=r,r.alternate=l):(l.pendingProps=i,l.type=r.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=r.flags&65011712,l.childLanes=r.childLanes,l.lanes=r.lanes,l.child=r.child,l.memoizedProps=r.memoizedProps,l.memoizedState=r.memoizedState,l.updateQueue=r.updateQueue,i=r.dependencies,l.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},l.sibling=r.sibling,l.index=r.index,l.ref=r.ref,l.refCleanup=r.refCleanup,l}function Fy(r,i){r.flags&=65011714;var l=r.alternate;return l===null?(r.childLanes=0,r.lanes=i,r.child=null,r.subtreeFlags=0,r.memoizedProps=null,r.memoizedState=null,r.updateQueue=null,r.dependencies=null,r.stateNode=null):(r.childLanes=l.childLanes,r.lanes=l.lanes,r.child=l.child,r.subtreeFlags=0,r.deletions=null,r.memoizedProps=l.memoizedProps,r.memoizedState=l.memoizedState,r.updateQueue=l.updateQueue,r.type=l.type,i=l.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),r}function Zu(r,i,l,s,g,v){var T=0;if(s=r,typeof r=="function")Pd(r)&&(T=1);else if(typeof r=="string")T=wk(r,l,Ge.current)?26:r==="html"||r==="head"||r==="body"?27:5;else e:switch(r){case F:return r=dn(31,l,i,g),r.elementType=F,r.lanes=v,r;case A:return Fa(l.children,g,v,i);case S:T=8,g|=24;break;case E:return r=dn(12,l,i,g|2),r.elementType=E,r.lanes=v,r;case D:return r=dn(13,l,i,g),r.elementType=D,r.lanes=v,r;case $:return r=dn(19,l,i,g),r.elementType=$,r.lanes=v,r;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case j:case k:T=10;break e;case M:T=9;break e;case R:T=11;break e;case B:T=14;break e;case Y:T=16,s=null;break e}T=29,l=Error(a(130,r===null?"null":typeof r,"")),s=null}return i=dn(T,l,i,g),i.elementType=r,i.type=s,i.lanes=v,i}function Fa(r,i,l,s){return r=dn(7,r,s,i),r.lanes=l,r}function Rd(r,i,l){return r=dn(6,r,null,i),r.lanes=l,r}function Nd(r,i,l){return i=dn(4,r.children!==null?r.children:[],r.key,i),i.lanes=l,i.stateNode={containerInfo:r.containerInfo,pendingChildren:null,implementation:r.implementation},i}var Gi=[],Xi=0,Qu=null,Wu=0,Dn=[],zn=0,Za=null,jr=1,Cr="";function Qa(r,i){Gi[Xi++]=Wu,Gi[Xi++]=Qu,Qu=r,Wu=i}function Zy(r,i,l){Dn[zn++]=jr,Dn[zn++]=Cr,Dn[zn++]=Za,Za=r;var s=jr;r=Cr;var g=32-ct(s)-1;s&=~(1<<g),l+=1;var v=32-ct(i)+g;if(30<v){var T=g-g%5;v=(s&(1<<T)-1).toString(32),s>>=T,g-=T,jr=1<<32-ct(i)+g|l<<g|s,Cr=v+r}else jr=1<<v|l<<g|s,Cr=r}function $d(r){r.return!==null&&(Qa(r,1),Zy(r,1,0))}function Ld(r){for(;r===Qu;)Qu=Gi[--Xi],Gi[Xi]=null,Wu=Gi[--Xi],Gi[Xi]=null;for(;r===Za;)Za=Dn[--zn],Dn[zn]=null,Cr=Dn[--zn],Dn[zn]=null,jr=Dn[--zn],Dn[zn]=null}var Zt=null,ft=null,qe=!1,Wa=null,lr=!1,Bd=Error(a(519));function Ja(r){var i=Error(a(418,""));throw ul(kn(i,r)),Bd}function Qy(r){var i=r.stateNode,l=r.type,s=r.memoizedProps;switch(i[Ht]=r,i[tn]=s,l){case"dialog":ze("cancel",i),ze("close",i);break;case"iframe":case"object":case"embed":ze("load",i);break;case"video":case"audio":for(l=0;l<Dl.length;l++)ze(Dl[l],i);break;case"source":ze("error",i);break;case"img":case"image":case"link":ze("error",i),ze("load",i);break;case"details":ze("toggle",i);break;case"input":ze("invalid",i),dy(i,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0),Lu(i);break;case"select":ze("invalid",i);break;case"textarea":ze("invalid",i),py(i,s.value,s.defaultValue,s.children),Lu(i)}l=s.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||i.textContent===""+l||s.suppressHydrationWarning===!0||p1(i.textContent,l)?(s.popover!=null&&(ze("beforetoggle",i),ze("toggle",i)),s.onScroll!=null&&ze("scroll",i),s.onScrollEnd!=null&&ze("scrollend",i),s.onClick!=null&&(i.onclick=Ds),i=!0):i=!1,i||Ja(r)}function Wy(r){for(Zt=r.return;Zt;)switch(Zt.tag){case 5:case 13:lr=!1;return;case 27:case 3:lr=!0;return;default:Zt=Zt.return}}function ol(r){if(r!==Zt)return!1;if(!qe)return Wy(r),qe=!0,!1;var i=r.tag,l;if((l=i!==3&&i!==27)&&((l=i===5)&&(l=r.type,l=!(l!=="form"&&l!=="button")||tp(r.type,r.memoizedProps)),l=!l),l&&ft&&Ja(r),Wy(r),i===13){if(r=r.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(a(317));e:{for(r=r.nextSibling,i=0;r;){if(r.nodeType===8)if(l=r.data,l==="/$"){if(i===0){ft=Qn(r.nextSibling);break e}i--}else l!=="$"&&l!=="$!"&&l!=="$?"||i++;r=r.nextSibling}ft=null}}else i===27?(i=ft,ja(r.type)?(r=ip,ip=null,ft=r):ft=i):ft=Zt?Qn(r.stateNode.nextSibling):null;return!0}function ll(){ft=Zt=null,qe=!1}function Jy(){var r=Wa;return r!==null&&(on===null?on=r:on.push.apply(on,r),Wa=null),r}function ul(r){Wa===null?Wa=[r]:Wa.push(r)}var Ud=Re(null),ei=null,Mr=null;function da(r,i,l){Te(Ud,i._currentValue),i._currentValue=l}function kr(r){r._currentValue=Ud.current,Ce(Ud)}function Id(r,i,l){for(;r!==null;){var s=r.alternate;if((r.childLanes&i)!==i?(r.childLanes|=i,s!==null&&(s.childLanes|=i)):s!==null&&(s.childLanes&i)!==i&&(s.childLanes|=i),r===l)break;r=r.return}}function qd(r,i,l,s){var g=r.child;for(g!==null&&(g.return=r);g!==null;){var v=g.dependencies;if(v!==null){var T=g.child;v=v.firstContext;e:for(;v!==null;){var C=v;v=g;for(var _=0;_<i.length;_++)if(C.context===i[_]){v.lanes|=l,C=v.alternate,C!==null&&(C.lanes|=l),Id(v.return,l,r),s||(T=null);break e}v=C.next}}else if(g.tag===18){if(T=g.return,T===null)throw Error(a(341));T.lanes|=l,v=T.alternate,v!==null&&(v.lanes|=l),Id(T,l,r),T=null}else T=g.child;if(T!==null)T.return=g;else for(T=g;T!==null;){if(T===r){T=null;break}if(g=T.sibling,g!==null){g.return=T.return,T=g;break}T=T.return}g=T}}function sl(r,i,l,s){r=null;for(var g=i,v=!1;g!==null;){if(!v){if((g.flags&524288)!==0)v=!0;else if((g.flags&262144)!==0)break}if(g.tag===10){var T=g.alternate;if(T===null)throw Error(a(387));if(T=T.memoizedProps,T!==null){var C=g.type;fn(g.pendingProps.value,T.value)||(r!==null?r.push(C):r=[C])}}else if(g===Vt.current){if(T=g.alternate,T===null)throw Error(a(387));T.memoizedState.memoizedState!==g.memoizedState.memoizedState&&(r!==null?r.push(Ll):r=[Ll])}g=g.return}r!==null&&qd(i,r,l,s),i.flags|=262144}function Ju(r){for(r=r.firstContext;r!==null;){if(!fn(r.context._currentValue,r.memoizedValue))return!0;r=r.next}return!1}function ti(r){ei=r,Mr=null,r=r.dependencies,r!==null&&(r.firstContext=null)}function Yt(r){return eb(ei,r)}function es(r,i){return ei===null&&ti(r),eb(r,i)}function eb(r,i){var l=i._currentValue;if(i={context:i,memoizedValue:l,next:null},Mr===null){if(r===null)throw Error(a(308));Mr=i,r.dependencies={lanes:0,firstContext:i},r.flags|=524288}else Mr=Mr.next=i;return l}var xM=typeof AbortController<"u"?AbortController:function(){var r=[],i=this.signal={aborted:!1,addEventListener:function(l,s){r.push(s)}};this.abort=function(){i.aborted=!0,r.forEach(function(l){return l()})}},wM=e.unstable_scheduleCallback,SM=e.unstable_NormalPriority,xt={$$typeof:k,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Hd(){return{controller:new xM,data:new Map,refCount:0}}function cl(r){r.refCount--,r.refCount===0&&wM(SM,function(){r.controller.abort()})}var fl=null,Yd=0,Ki=0,Vi=null;function EM(r,i){if(fl===null){var l=fl=[];Yd=0,Ki=Xh(),Vi={status:"pending",value:void 0,then:function(s){l.push(s)}}}return Yd++,i.then(tb,tb),i}function tb(){if(--Yd===0&&fl!==null){Vi!==null&&(Vi.status="fulfilled");var r=fl;fl=null,Ki=0,Vi=null;for(var i=0;i<r.length;i++)(0,r[i])()}}function AM(r,i){var l=[],s={status:"pending",value:null,reason:null,then:function(g){l.push(g)}};return r.then(function(){s.status="fulfilled",s.value=i;for(var g=0;g<l.length;g++)(0,l[g])(i)},function(g){for(s.status="rejected",s.reason=g,g=0;g<l.length;g++)(0,l[g])(void 0)}),s}var nb=L.S;L.S=function(r,i){typeof i=="object"&&i!==null&&typeof i.then=="function"&&EM(r,i),nb!==null&&nb(r,i)};var ni=Re(null);function Gd(){var r=ni.current;return r!==null?r:et.pooledCache}function ts(r,i){i===null?Te(ni,ni.current):Te(ni,i.pool)}function rb(){var r=Gd();return r===null?null:{parent:xt._currentValue,pool:r}}var dl=Error(a(460)),ab=Error(a(474)),ns=Error(a(542)),Xd={then:function(){}};function ib(r){return r=r.status,r==="fulfilled"||r==="rejected"}function rs(){}function ob(r,i,l){switch(l=r[l],l===void 0?r.push(i):l!==i&&(i.then(rs,rs),i=l),i.status){case"fulfilled":return i.value;case"rejected":throw r=i.reason,ub(r),r;default:if(typeof i.status=="string")i.then(rs,rs);else{if(r=et,r!==null&&100<r.shellSuspendCounter)throw Error(a(482));r=i,r.status="pending",r.then(function(s){if(i.status==="pending"){var g=i;g.status="fulfilled",g.value=s}},function(s){if(i.status==="pending"){var g=i;g.status="rejected",g.reason=s}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw r=i.reason,ub(r),r}throw hl=i,dl}}var hl=null;function lb(){if(hl===null)throw Error(a(459));var r=hl;return hl=null,r}function ub(r){if(r===dl||r===ns)throw Error(a(483))}var ha=!1;function Kd(r){r.updateQueue={baseState:r.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Vd(r,i){r=r.updateQueue,i.updateQueue===r&&(i.updateQueue={baseState:r.baseState,firstBaseUpdate:r.firstBaseUpdate,lastBaseUpdate:r.lastBaseUpdate,shared:r.shared,callbacks:null})}function pa(r){return{lane:r,tag:0,payload:null,callback:null,next:null}}function ga(r,i,l){var s=r.updateQueue;if(s===null)return null;if(s=s.shared,(Xe&2)!==0){var g=s.pending;return g===null?i.next=i:(i.next=g.next,g.next=i),s.pending=i,i=Fu(r),Vy(r,null,l),i}return Vu(r,s,i,l),Fu(r)}function pl(r,i,l){if(i=i.updateQueue,i!==null&&(i=i.shared,(l&4194048)!==0)){var s=i.lanes;s&=r.pendingLanes,l|=s,i.lanes=l,ty(r,l)}}function Fd(r,i){var l=r.updateQueue,s=r.alternate;if(s!==null&&(s=s.updateQueue,l===s)){var g=null,v=null;if(l=l.firstBaseUpdate,l!==null){do{var T={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};v===null?g=v=T:v=v.next=T,l=l.next}while(l!==null);v===null?g=v=i:v=v.next=i}else g=v=i;l={baseState:s.baseState,firstBaseUpdate:g,lastBaseUpdate:v,shared:s.shared,callbacks:s.callbacks},r.updateQueue=l;return}r=l.lastBaseUpdate,r===null?l.firstBaseUpdate=i:r.next=i,l.lastBaseUpdate=i}var Zd=!1;function gl(){if(Zd){var r=Vi;if(r!==null)throw r}}function ml(r,i,l,s){Zd=!1;var g=r.updateQueue;ha=!1;var v=g.firstBaseUpdate,T=g.lastBaseUpdate,C=g.shared.pending;if(C!==null){g.shared.pending=null;var _=C,I=_.next;_.next=null,T===null?v=I:T.next=I,T=_;var Z=r.alternate;Z!==null&&(Z=Z.updateQueue,C=Z.lastBaseUpdate,C!==T&&(C===null?Z.firstBaseUpdate=I:C.next=I,Z.lastBaseUpdate=_))}if(v!==null){var ee=g.baseState;T=0,Z=I=_=null,C=v;do{var q=C.lane&-536870913,H=q!==C.lane;if(H?($e&q)===q:(s&q)===q){q!==0&&q===Ki&&(Zd=!0),Z!==null&&(Z=Z.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});e:{var Ee=r,ye=C;q=i;var Qe=l;switch(ye.tag){case 1:if(Ee=ye.payload,typeof Ee=="function"){ee=Ee.call(Qe,ee,q);break e}ee=Ee;break e;case 3:Ee.flags=Ee.flags&-65537|128;case 0:if(Ee=ye.payload,q=typeof Ee=="function"?Ee.call(Qe,ee,q):Ee,q==null)break e;ee=p({},ee,q);break e;case 2:ha=!0}}q=C.callback,q!==null&&(r.flags|=64,H&&(r.flags|=8192),H=g.callbacks,H===null?g.callbacks=[q]:H.push(q))}else H={lane:q,tag:C.tag,payload:C.payload,callback:C.callback,next:null},Z===null?(I=Z=H,_=ee):Z=Z.next=H,T|=q;if(C=C.next,C===null){if(C=g.shared.pending,C===null)break;H=C,C=H.next,H.next=null,g.lastBaseUpdate=H,g.shared.pending=null}}while(!0);Z===null&&(_=ee),g.baseState=_,g.firstBaseUpdate=I,g.lastBaseUpdate=Z,v===null&&(g.shared.lanes=0),Ea|=T,r.lanes=T,r.memoizedState=ee}}function sb(r,i){if(typeof r!="function")throw Error(a(191,r));r.call(i)}function cb(r,i){var l=r.callbacks;if(l!==null)for(r.callbacks=null,r=0;r<l.length;r++)sb(l[r],i)}var Fi=Re(null),as=Re(0);function fb(r,i){r=$r,Te(as,r),Te(Fi,i),$r=r|i.baseLanes}function Qd(){Te(as,$r),Te(Fi,Fi.current)}function Wd(){$r=as.current,Ce(Fi),Ce(as)}var ma=0,Me=null,Fe=null,vt=null,is=!1,Zi=!1,ri=!1,os=0,vl=0,Qi=null,OM=0;function pt(){throw Error(a(321))}function Jd(r,i){if(i===null)return!1;for(var l=0;l<i.length&&l<r.length;l++)if(!fn(r[l],i[l]))return!1;return!0}function eh(r,i,l,s,g,v){return ma=v,Me=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,L.H=r===null||r.memoizedState===null?Vb:Fb,ri=!1,v=l(s,g),ri=!1,Zi&&(v=hb(i,l,s,g)),db(r),v}function db(r){L.H=ds;var i=Fe!==null&&Fe.next!==null;if(ma=0,vt=Fe=Me=null,is=!1,vl=0,Qi=null,i)throw Error(a(300));r===null||Ct||(r=r.dependencies,r!==null&&Ju(r)&&(Ct=!0))}function hb(r,i,l,s){Me=r;var g=0;do{if(Zi&&(Qi=null),vl=0,Zi=!1,25<=g)throw Error(a(301));if(g+=1,vt=Fe=null,r.updateQueue!=null){var v=r.updateQueue;v.lastEffect=null,v.events=null,v.stores=null,v.memoCache!=null&&(v.memoCache.index=0)}L.H=DM,v=i(l,s)}while(Zi);return v}function TM(){var r=L.H,i=r.useState()[0];return i=typeof i.then=="function"?yl(i):i,r=r.useState()[0],(Fe!==null?Fe.memoizedState:null)!==r&&(Me.flags|=1024),i}function th(){var r=os!==0;return os=0,r}function nh(r,i,l){i.updateQueue=r.updateQueue,i.flags&=-2053,r.lanes&=~l}function rh(r){if(is){for(r=r.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}is=!1}ma=0,vt=Fe=Me=null,Zi=!1,vl=os=0,Qi=null}function rn(){var r={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vt===null?Me.memoizedState=vt=r:vt=vt.next=r,vt}function yt(){if(Fe===null){var r=Me.alternate;r=r!==null?r.memoizedState:null}else r=Fe.next;var i=vt===null?Me.memoizedState:vt.next;if(i!==null)vt=i,Fe=r;else{if(r===null)throw Me.alternate===null?Error(a(467)):Error(a(310));Fe=r,r={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},vt===null?Me.memoizedState=vt=r:vt=vt.next=r}return vt}function ah(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function yl(r){var i=vl;return vl+=1,Qi===null&&(Qi=[]),r=ob(Qi,r,i),i=Me,(vt===null?i.memoizedState:vt.next)===null&&(i=i.alternate,L.H=i===null||i.memoizedState===null?Vb:Fb),r}function ls(r){if(r!==null&&typeof r=="object"){if(typeof r.then=="function")return yl(r);if(r.$$typeof===k)return Yt(r)}throw Error(a(438,String(r)))}function ih(r){var i=null,l=Me.updateQueue;if(l!==null&&(i=l.memoCache),i==null){var s=Me.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(i={data:s.data.map(function(g){return g.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),l===null&&(l=ah(),Me.updateQueue=l),l.memoCache=i,l=i.data[i.index],l===void 0)for(l=i.data[i.index]=Array(r),s=0;s<r;s++)l[s]=ie;return i.index++,l}function _r(r,i){return typeof i=="function"?i(r):i}function us(r){var i=yt();return oh(i,Fe,r)}function oh(r,i,l){var s=r.queue;if(s===null)throw Error(a(311));s.lastRenderedReducer=l;var g=r.baseQueue,v=s.pending;if(v!==null){if(g!==null){var T=g.next;g.next=v.next,v.next=T}i.baseQueue=g=v,s.pending=null}if(v=r.baseState,g===null)r.memoizedState=v;else{i=g.next;var C=T=null,_=null,I=i,Z=!1;do{var ee=I.lane&-536870913;if(ee!==I.lane?($e&ee)===ee:(ma&ee)===ee){var q=I.revertLane;if(q===0)_!==null&&(_=_.next={lane:0,revertLane:0,action:I.action,hasEagerState:I.hasEagerState,eagerState:I.eagerState,next:null}),ee===Ki&&(Z=!0);else if((ma&q)===q){I=I.next,q===Ki&&(Z=!0);continue}else ee={lane:0,revertLane:I.revertLane,action:I.action,hasEagerState:I.hasEagerState,eagerState:I.eagerState,next:null},_===null?(C=_=ee,T=v):_=_.next=ee,Me.lanes|=q,Ea|=q;ee=I.action,ri&&l(v,ee),v=I.hasEagerState?I.eagerState:l(v,ee)}else q={lane:ee,revertLane:I.revertLane,action:I.action,hasEagerState:I.hasEagerState,eagerState:I.eagerState,next:null},_===null?(C=_=q,T=v):_=_.next=q,Me.lanes|=ee,Ea|=ee;I=I.next}while(I!==null&&I!==i);if(_===null?T=v:_.next=C,!fn(v,r.memoizedState)&&(Ct=!0,Z&&(l=Vi,l!==null)))throw l;r.memoizedState=v,r.baseState=T,r.baseQueue=_,s.lastRenderedState=v}return g===null&&(s.lanes=0),[r.memoizedState,s.dispatch]}function lh(r){var i=yt(),l=i.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=r;var s=l.dispatch,g=l.pending,v=i.memoizedState;if(g!==null){l.pending=null;var T=g=g.next;do v=r(v,T.action),T=T.next;while(T!==g);fn(v,i.memoizedState)||(Ct=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),l.lastRenderedState=v}return[v,s]}function pb(r,i,l){var s=Me,g=yt(),v=qe;if(v){if(l===void 0)throw Error(a(407));l=l()}else l=i();var T=!fn((Fe||g).memoizedState,l);T&&(g.memoizedState=l,Ct=!0),g=g.queue;var C=vb.bind(null,s,g,r);if(bl(2048,8,C,[r]),g.getSnapshot!==i||T||vt!==null&&vt.memoizedState.tag&1){if(s.flags|=2048,Wi(9,ss(),mb.bind(null,s,g,l,i),null),et===null)throw Error(a(349));v||(ma&124)!==0||gb(s,i,l)}return l}function gb(r,i,l){r.flags|=16384,r={getSnapshot:i,value:l},i=Me.updateQueue,i===null?(i=ah(),Me.updateQueue=i,i.stores=[r]):(l=i.stores,l===null?i.stores=[r]:l.push(r))}function mb(r,i,l,s){i.value=l,i.getSnapshot=s,yb(i)&&bb(r)}function vb(r,i,l){return l(function(){yb(i)&&bb(r)})}function yb(r){var i=r.getSnapshot;r=r.value;try{var l=i();return!fn(r,l)}catch{return!0}}function bb(r){var i=Hi(r,2);i!==null&&vn(i,r,2)}function uh(r){var i=rn();if(typeof r=="function"){var l=r;if(r=l(),ri){Ye(!0);try{l()}finally{Ye(!1)}}}return i.memoizedState=i.baseState=r,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_r,lastRenderedState:r},i}function xb(r,i,l,s){return r.baseState=l,oh(r,Fe,typeof s=="function"?s:_r)}function jM(r,i,l,s,g){if(fs(r))throw Error(a(485));if(r=i.action,r!==null){var v={payload:g,action:r,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(T){v.listeners.push(T)}};L.T!==null?l(!0):v.isTransition=!1,s(v),l=i.pending,l===null?(v.next=i.pending=v,wb(i,v)):(v.next=l.next,i.pending=l.next=v)}}function wb(r,i){var l=i.action,s=i.payload,g=r.state;if(i.isTransition){var v=L.T,T={};L.T=T;try{var C=l(g,s),_=L.S;_!==null&&_(T,C),Sb(r,i,C)}catch(I){sh(r,i,I)}finally{L.T=v}}else try{v=l(g,s),Sb(r,i,v)}catch(I){sh(r,i,I)}}function Sb(r,i,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(s){Eb(r,i,s)},function(s){return sh(r,i,s)}):Eb(r,i,l)}function Eb(r,i,l){i.status="fulfilled",i.value=l,Ab(i),r.state=l,i=r.pending,i!==null&&(l=i.next,l===i?r.pending=null:(l=l.next,i.next=l,wb(r,l)))}function sh(r,i,l){var s=r.pending;if(r.pending=null,s!==null){s=s.next;do i.status="rejected",i.reason=l,Ab(i),i=i.next;while(i!==s)}r.action=null}function Ab(r){r=r.listeners;for(var i=0;i<r.length;i++)(0,r[i])()}function Ob(r,i){return i}function Tb(r,i){if(qe){var l=et.formState;if(l!==null){e:{var s=Me;if(qe){if(ft){t:{for(var g=ft,v=lr;g.nodeType!==8;){if(!v){g=null;break t}if(g=Qn(g.nextSibling),g===null){g=null;break t}}v=g.data,g=v==="F!"||v==="F"?g:null}if(g){ft=Qn(g.nextSibling),s=g.data==="F!";break e}}Ja(s)}s=!1}s&&(i=l[0])}}return l=rn(),l.memoizedState=l.baseState=i,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ob,lastRenderedState:i},l.queue=s,l=Gb.bind(null,Me,s),s.dispatch=l,s=uh(!1),v=ph.bind(null,Me,!1,s.queue),s=rn(),g={state:i,dispatch:null,action:r,pending:null},s.queue=g,l=jM.bind(null,Me,g,v,l),g.dispatch=l,s.memoizedState=r,[i,l,!1]}function jb(r){var i=yt();return Cb(i,Fe,r)}function Cb(r,i,l){if(i=oh(r,i,Ob)[0],r=us(_r)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var s=yl(i)}catch(T){throw T===dl?ns:T}else s=i;i=yt();var g=i.queue,v=g.dispatch;return l!==i.memoizedState&&(Me.flags|=2048,Wi(9,ss(),CM.bind(null,g,l),null)),[s,v,r]}function CM(r,i){r.action=i}function Mb(r){var i=yt(),l=Fe;if(l!==null)return Cb(i,l,r);yt(),i=i.memoizedState,l=yt();var s=l.queue.dispatch;return l.memoizedState=r,[i,s,!1]}function Wi(r,i,l,s){return r={tag:r,create:l,deps:s,inst:i,next:null},i=Me.updateQueue,i===null&&(i=ah(),Me.updateQueue=i),l=i.lastEffect,l===null?i.lastEffect=r.next=r:(s=l.next,l.next=r,r.next=s,i.lastEffect=r),r}function ss(){return{destroy:void 0,resource:void 0}}function kb(){return yt().memoizedState}function cs(r,i,l,s){var g=rn();s=s===void 0?null:s,Me.flags|=r,g.memoizedState=Wi(1|i,ss(),l,s)}function bl(r,i,l,s){var g=yt();s=s===void 0?null:s;var v=g.memoizedState.inst;Fe!==null&&s!==null&&Jd(s,Fe.memoizedState.deps)?g.memoizedState=Wi(i,v,l,s):(Me.flags|=r,g.memoizedState=Wi(1|i,v,l,s))}function _b(r,i){cs(8390656,8,r,i)}function Db(r,i){bl(2048,8,r,i)}function zb(r,i){return bl(4,2,r,i)}function Pb(r,i){return bl(4,4,r,i)}function Rb(r,i){if(typeof i=="function"){r=r();var l=i(r);return function(){typeof l=="function"?l():i(null)}}if(i!=null)return r=r(),i.current=r,function(){i.current=null}}function Nb(r,i,l){l=l!=null?l.concat([r]):null,bl(4,4,Rb.bind(null,i,r),l)}function ch(){}function $b(r,i){var l=yt();i=i===void 0?null:i;var s=l.memoizedState;return i!==null&&Jd(i,s[1])?s[0]:(l.memoizedState=[r,i],r)}function Lb(r,i){var l=yt();i=i===void 0?null:i;var s=l.memoizedState;if(i!==null&&Jd(i,s[1]))return s[0];if(s=r(),ri){Ye(!0);try{r()}finally{Ye(!1)}}return l.memoizedState=[s,i],s}function fh(r,i,l){return l===void 0||(ma&1073741824)!==0?r.memoizedState=i:(r.memoizedState=l,r=Ix(),Me.lanes|=r,Ea|=r,l)}function Bb(r,i,l,s){return fn(l,i)?l:Fi.current!==null?(r=fh(r,l,s),fn(r,i)||(Ct=!0),r):(ma&42)===0?(Ct=!0,r.memoizedState=l):(r=Ix(),Me.lanes|=r,Ea|=r,i)}function Ub(r,i,l,s,g){var v=K.p;K.p=v!==0&&8>v?v:8;var T=L.T,C={};L.T=C,ph(r,!1,i,l);try{var _=g(),I=L.S;if(I!==null&&I(C,_),_!==null&&typeof _=="object"&&typeof _.then=="function"){var Z=AM(_,s);xl(r,i,Z,mn(r))}else xl(r,i,s,mn(r))}catch(ee){xl(r,i,{then:function(){},status:"rejected",reason:ee},mn())}finally{K.p=v,L.T=T}}function MM(){}function dh(r,i,l,s){if(r.tag!==5)throw Error(a(476));var g=Ib(r).queue;Ub(r,g,i,le,l===null?MM:function(){return qb(r),l(s)})}function Ib(r){var i=r.memoizedState;if(i!==null)return i;i={memoizedState:le,baseState:le,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_r,lastRenderedState:le},next:null};var l={};return i.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_r,lastRenderedState:l},next:null},r.memoizedState=i,r=r.alternate,r!==null&&(r.memoizedState=i),i}function qb(r){var i=Ib(r).next.queue;xl(r,i,{},mn())}function hh(){return Yt(Ll)}function Hb(){return yt().memoizedState}function Yb(){return yt().memoizedState}function kM(r){for(var i=r.return;i!==null;){switch(i.tag){case 24:case 3:var l=mn();r=pa(l);var s=ga(i,r,l);s!==null&&(vn(s,i,l),pl(s,i,l)),i={cache:Hd()},r.payload=i;return}i=i.return}}function _M(r,i,l){var s=mn();l={lane:s,revertLane:0,action:l,hasEagerState:!1,eagerState:null,next:null},fs(r)?Xb(i,l):(l=zd(r,i,l,s),l!==null&&(vn(l,r,s),Kb(l,i,s)))}function Gb(r,i,l){var s=mn();xl(r,i,l,s)}function xl(r,i,l,s){var g={lane:s,revertLane:0,action:l,hasEagerState:!1,eagerState:null,next:null};if(fs(r))Xb(i,g);else{var v=r.alternate;if(r.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var T=i.lastRenderedState,C=v(T,l);if(g.hasEagerState=!0,g.eagerState=C,fn(C,T))return Vu(r,i,g,0),et===null&&Ku(),!1}catch{}finally{}if(l=zd(r,i,g,s),l!==null)return vn(l,r,s),Kb(l,i,s),!0}return!1}function ph(r,i,l,s){if(s={lane:2,revertLane:Xh(),action:s,hasEagerState:!1,eagerState:null,next:null},fs(r)){if(i)throw Error(a(479))}else i=zd(r,l,s,2),i!==null&&vn(i,r,2)}function fs(r){var i=r.alternate;return r===Me||i!==null&&i===Me}function Xb(r,i){Zi=is=!0;var l=r.pending;l===null?i.next=i:(i.next=l.next,l.next=i),r.pending=i}function Kb(r,i,l){if((l&4194048)!==0){var s=i.lanes;s&=r.pendingLanes,l|=s,i.lanes=l,ty(r,l)}}var ds={readContext:Yt,use:ls,useCallback:pt,useContext:pt,useEffect:pt,useImperativeHandle:pt,useLayoutEffect:pt,useInsertionEffect:pt,useMemo:pt,useReducer:pt,useRef:pt,useState:pt,useDebugValue:pt,useDeferredValue:pt,useTransition:pt,useSyncExternalStore:pt,useId:pt,useHostTransitionStatus:pt,useFormState:pt,useActionState:pt,useOptimistic:pt,useMemoCache:pt,useCacheRefresh:pt},Vb={readContext:Yt,use:ls,useCallback:function(r,i){return rn().memoizedState=[r,i===void 0?null:i],r},useContext:Yt,useEffect:_b,useImperativeHandle:function(r,i,l){l=l!=null?l.concat([r]):null,cs(4194308,4,Rb.bind(null,i,r),l)},useLayoutEffect:function(r,i){return cs(4194308,4,r,i)},useInsertionEffect:function(r,i){cs(4,2,r,i)},useMemo:function(r,i){var l=rn();i=i===void 0?null:i;var s=r();if(ri){Ye(!0);try{r()}finally{Ye(!1)}}return l.memoizedState=[s,i],s},useReducer:function(r,i,l){var s=rn();if(l!==void 0){var g=l(i);if(ri){Ye(!0);try{l(i)}finally{Ye(!1)}}}else g=i;return s.memoizedState=s.baseState=g,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:r,lastRenderedState:g},s.queue=r,r=r.dispatch=_M.bind(null,Me,r),[s.memoizedState,r]},useRef:function(r){var i=rn();return r={current:r},i.memoizedState=r},useState:function(r){r=uh(r);var i=r.queue,l=Gb.bind(null,Me,i);return i.dispatch=l,[r.memoizedState,l]},useDebugValue:ch,useDeferredValue:function(r,i){var l=rn();return fh(l,r,i)},useTransition:function(){var r=uh(!1);return r=Ub.bind(null,Me,r.queue,!0,!1),rn().memoizedState=r,[!1,r]},useSyncExternalStore:function(r,i,l){var s=Me,g=rn();if(qe){if(l===void 0)throw Error(a(407));l=l()}else{if(l=i(),et===null)throw Error(a(349));($e&124)!==0||gb(s,i,l)}g.memoizedState=l;var v={value:l,getSnapshot:i};return g.queue=v,_b(vb.bind(null,s,v,r),[r]),s.flags|=2048,Wi(9,ss(),mb.bind(null,s,v,l,i),null),l},useId:function(){var r=rn(),i=et.identifierPrefix;if(qe){var l=Cr,s=jr;l=(s&~(1<<32-ct(s)-1)).toString(32)+l,i="«"+i+"R"+l,l=os++,0<l&&(i+="H"+l.toString(32)),i+="»"}else l=OM++,i="«"+i+"r"+l.toString(32)+"»";return r.memoizedState=i},useHostTransitionStatus:hh,useFormState:Tb,useActionState:Tb,useOptimistic:function(r){var i=rn();i.memoizedState=i.baseState=r;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=l,i=ph.bind(null,Me,!0,l),l.dispatch=i,[r,i]},useMemoCache:ih,useCacheRefresh:function(){return rn().memoizedState=kM.bind(null,Me)}},Fb={readContext:Yt,use:ls,useCallback:$b,useContext:Yt,useEffect:Db,useImperativeHandle:Nb,useInsertionEffect:zb,useLayoutEffect:Pb,useMemo:Lb,useReducer:us,useRef:kb,useState:function(){return us(_r)},useDebugValue:ch,useDeferredValue:function(r,i){var l=yt();return Bb(l,Fe.memoizedState,r,i)},useTransition:function(){var r=us(_r)[0],i=yt().memoizedState;return[typeof r=="boolean"?r:yl(r),i]},useSyncExternalStore:pb,useId:Hb,useHostTransitionStatus:hh,useFormState:jb,useActionState:jb,useOptimistic:function(r,i){var l=yt();return xb(l,Fe,r,i)},useMemoCache:ih,useCacheRefresh:Yb},DM={readContext:Yt,use:ls,useCallback:$b,useContext:Yt,useEffect:Db,useImperativeHandle:Nb,useInsertionEffect:zb,useLayoutEffect:Pb,useMemo:Lb,useReducer:lh,useRef:kb,useState:function(){return lh(_r)},useDebugValue:ch,useDeferredValue:function(r,i){var l=yt();return Fe===null?fh(l,r,i):Bb(l,Fe.memoizedState,r,i)},useTransition:function(){var r=lh(_r)[0],i=yt().memoizedState;return[typeof r=="boolean"?r:yl(r),i]},useSyncExternalStore:pb,useId:Hb,useHostTransitionStatus:hh,useFormState:Mb,useActionState:Mb,useOptimistic:function(r,i){var l=yt();return Fe!==null?xb(l,Fe,r,i):(l.baseState=r,[r,l.queue.dispatch])},useMemoCache:ih,useCacheRefresh:Yb},Ji=null,wl=0;function hs(r){var i=wl;return wl+=1,Ji===null&&(Ji=[]),ob(Ji,r,i)}function Sl(r,i){i=i.props.ref,r.ref=i!==void 0?i:null}function ps(r,i){throw i.$$typeof===m?Error(a(525)):(r=Object.prototype.toString.call(i),Error(a(31,r==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":r)))}function Zb(r){var i=r._init;return i(r._payload)}function Qb(r){function i(N,P){if(r){var U=N.deletions;U===null?(N.deletions=[P],N.flags|=16):U.push(P)}}function l(N,P){if(!r)return null;for(;P!==null;)i(N,P),P=P.sibling;return null}function s(N){for(var P=new Map;N!==null;)N.key!==null?P.set(N.key,N):P.set(N.index,N),N=N.sibling;return P}function g(N,P){return N=Tr(N,P),N.index=0,N.sibling=null,N}function v(N,P,U){return N.index=U,r?(U=N.alternate,U!==null?(U=U.index,U<P?(N.flags|=67108866,P):U):(N.flags|=67108866,P)):(N.flags|=1048576,P)}function T(N){return r&&N.alternate===null&&(N.flags|=67108866),N}function C(N,P,U,W){return P===null||P.tag!==6?(P=Rd(U,N.mode,W),P.return=N,P):(P=g(P,U),P.return=N,P)}function _(N,P,U,W){var fe=U.type;return fe===A?Z(N,P,U.props.children,W,U.key):P!==null&&(P.elementType===fe||typeof fe=="object"&&fe!==null&&fe.$$typeof===Y&&Zb(fe)===P.type)?(P=g(P,U.props),Sl(P,U),P.return=N,P):(P=Zu(U.type,U.key,U.props,null,N.mode,W),Sl(P,U),P.return=N,P)}function I(N,P,U,W){return P===null||P.tag!==4||P.stateNode.containerInfo!==U.containerInfo||P.stateNode.implementation!==U.implementation?(P=Nd(U,N.mode,W),P.return=N,P):(P=g(P,U.children||[]),P.return=N,P)}function Z(N,P,U,W,fe){return P===null||P.tag!==7?(P=Fa(U,N.mode,W,fe),P.return=N,P):(P=g(P,U),P.return=N,P)}function ee(N,P,U){if(typeof P=="string"&&P!==""||typeof P=="number"||typeof P=="bigint")return P=Rd(""+P,N.mode,U),P.return=N,P;if(typeof P=="object"&&P!==null){switch(P.$$typeof){case y:return U=Zu(P.type,P.key,P.props,null,N.mode,U),Sl(U,P),U.return=N,U;case b:return P=Nd(P,N.mode,U),P.return=N,P;case Y:var W=P._init;return P=W(P._payload),ee(N,P,U)}if(ve(P)||re(P))return P=Fa(P,N.mode,U,null),P.return=N,P;if(typeof P.then=="function")return ee(N,hs(P),U);if(P.$$typeof===k)return ee(N,es(N,P),U);ps(N,P)}return null}function q(N,P,U,W){var fe=P!==null?P.key:null;if(typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint")return fe!==null?null:C(N,P,""+U,W);if(typeof U=="object"&&U!==null){switch(U.$$typeof){case y:return U.key===fe?_(N,P,U,W):null;case b:return U.key===fe?I(N,P,U,W):null;case Y:return fe=U._init,U=fe(U._payload),q(N,P,U,W)}if(ve(U)||re(U))return fe!==null?null:Z(N,P,U,W,null);if(typeof U.then=="function")return q(N,P,hs(U),W);if(U.$$typeof===k)return q(N,P,es(N,U),W);ps(N,U)}return null}function H(N,P,U,W,fe){if(typeof W=="string"&&W!==""||typeof W=="number"||typeof W=="bigint")return N=N.get(U)||null,C(P,N,""+W,fe);if(typeof W=="object"&&W!==null){switch(W.$$typeof){case y:return N=N.get(W.key===null?U:W.key)||null,_(P,N,W,fe);case b:return N=N.get(W.key===null?U:W.key)||null,I(P,N,W,fe);case Y:var ke=W._init;return W=ke(W._payload),H(N,P,U,W,fe)}if(ve(W)||re(W))return N=N.get(U)||null,Z(P,N,W,fe,null);if(typeof W.then=="function")return H(N,P,U,hs(W),fe);if(W.$$typeof===k)return H(N,P,U,es(P,W),fe);ps(P,W)}return null}function Ee(N,P,U,W){for(var fe=null,ke=null,pe=P,be=P=0,kt=null;pe!==null&&be<U.length;be++){pe.index>be?(kt=pe,pe=null):kt=pe.sibling;var Be=q(N,pe,U[be],W);if(Be===null){pe===null&&(pe=kt);break}r&&pe&&Be.alternate===null&&i(N,pe),P=v(Be,P,be),ke===null?fe=Be:ke.sibling=Be,ke=Be,pe=kt}if(be===U.length)return l(N,pe),qe&&Qa(N,be),fe;if(pe===null){for(;be<U.length;be++)pe=ee(N,U[be],W),pe!==null&&(P=v(pe,P,be),ke===null?fe=pe:ke.sibling=pe,ke=pe);return qe&&Qa(N,be),fe}for(pe=s(pe);be<U.length;be++)kt=H(pe,N,be,U[be],W),kt!==null&&(r&&kt.alternate!==null&&pe.delete(kt.key===null?be:kt.key),P=v(kt,P,be),ke===null?fe=kt:ke.sibling=kt,ke=kt);return r&&pe.forEach(function(Da){return i(N,Da)}),qe&&Qa(N,be),fe}function ye(N,P,U,W){if(U==null)throw Error(a(151));for(var fe=null,ke=null,pe=P,be=P=0,kt=null,Be=U.next();pe!==null&&!Be.done;be++,Be=U.next()){pe.index>be?(kt=pe,pe=null):kt=pe.sibling;var Da=q(N,pe,Be.value,W);if(Da===null){pe===null&&(pe=kt);break}r&&pe&&Da.alternate===null&&i(N,pe),P=v(Da,P,be),ke===null?fe=Da:ke.sibling=Da,ke=Da,pe=kt}if(Be.done)return l(N,pe),qe&&Qa(N,be),fe;if(pe===null){for(;!Be.done;be++,Be=U.next())Be=ee(N,Be.value,W),Be!==null&&(P=v(Be,P,be),ke===null?fe=Be:ke.sibling=Be,ke=Be);return qe&&Qa(N,be),fe}for(pe=s(pe);!Be.done;be++,Be=U.next())Be=H(pe,N,be,Be.value,W),Be!==null&&(r&&Be.alternate!==null&&pe.delete(Be.key===null?be:Be.key),P=v(Be,P,be),ke===null?fe=Be:ke.sibling=Be,ke=Be);return r&&pe.forEach(function(zk){return i(N,zk)}),qe&&Qa(N,be),fe}function Qe(N,P,U,W){if(typeof U=="object"&&U!==null&&U.type===A&&U.key===null&&(U=U.props.children),typeof U=="object"&&U!==null){switch(U.$$typeof){case y:e:{for(var fe=U.key;P!==null;){if(P.key===fe){if(fe=U.type,fe===A){if(P.tag===7){l(N,P.sibling),W=g(P,U.props.children),W.return=N,N=W;break e}}else if(P.elementType===fe||typeof fe=="object"&&fe!==null&&fe.$$typeof===Y&&Zb(fe)===P.type){l(N,P.sibling),W=g(P,U.props),Sl(W,U),W.return=N,N=W;break e}l(N,P);break}else i(N,P);P=P.sibling}U.type===A?(W=Fa(U.props.children,N.mode,W,U.key),W.return=N,N=W):(W=Zu(U.type,U.key,U.props,null,N.mode,W),Sl(W,U),W.return=N,N=W)}return T(N);case b:e:{for(fe=U.key;P!==null;){if(P.key===fe)if(P.tag===4&&P.stateNode.containerInfo===U.containerInfo&&P.stateNode.implementation===U.implementation){l(N,P.sibling),W=g(P,U.children||[]),W.return=N,N=W;break e}else{l(N,P);break}else i(N,P);P=P.sibling}W=Nd(U,N.mode,W),W.return=N,N=W}return T(N);case Y:return fe=U._init,U=fe(U._payload),Qe(N,P,U,W)}if(ve(U))return Ee(N,P,U,W);if(re(U)){if(fe=re(U),typeof fe!="function")throw Error(a(150));return U=fe.call(U),ye(N,P,U,W)}if(typeof U.then=="function")return Qe(N,P,hs(U),W);if(U.$$typeof===k)return Qe(N,P,es(N,U),W);ps(N,U)}return typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint"?(U=""+U,P!==null&&P.tag===6?(l(N,P.sibling),W=g(P,U),W.return=N,N=W):(l(N,P),W=Rd(U,N.mode,W),W.return=N,N=W),T(N)):l(N,P)}return function(N,P,U,W){try{wl=0;var fe=Qe(N,P,U,W);return Ji=null,fe}catch(pe){if(pe===dl||pe===ns)throw pe;var ke=dn(29,pe,null,N.mode);return ke.lanes=W,ke.return=N,ke}finally{}}}var eo=Qb(!0),Wb=Qb(!1),Pn=Re(null),ur=null;function va(r){var i=r.alternate;Te(wt,wt.current&1),Te(Pn,r),ur===null&&(i===null||Fi.current!==null||i.memoizedState!==null)&&(ur=r)}function Jb(r){if(r.tag===22){if(Te(wt,wt.current),Te(Pn,r),ur===null){var i=r.alternate;i!==null&&i.memoizedState!==null&&(ur=r)}}else ya()}function ya(){Te(wt,wt.current),Te(Pn,Pn.current)}function Dr(r){Ce(Pn),ur===r&&(ur=null),Ce(wt)}var wt=Re(0);function gs(r){for(var i=r;i!==null;){if(i.tag===13){var l=i.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||ap(l)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break;for(;i.sibling===null;){if(i.return===null||i.return===r)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function gh(r,i,l,s){i=r.memoizedState,l=l(s,i),l=l==null?i:p({},i,l),r.memoizedState=l,r.lanes===0&&(r.updateQueue.baseState=l)}var mh={enqueueSetState:function(r,i,l){r=r._reactInternals;var s=mn(),g=pa(s);g.payload=i,l!=null&&(g.callback=l),i=ga(r,g,s),i!==null&&(vn(i,r,s),pl(i,r,s))},enqueueReplaceState:function(r,i,l){r=r._reactInternals;var s=mn(),g=pa(s);g.tag=1,g.payload=i,l!=null&&(g.callback=l),i=ga(r,g,s),i!==null&&(vn(i,r,s),pl(i,r,s))},enqueueForceUpdate:function(r,i){r=r._reactInternals;var l=mn(),s=pa(l);s.tag=2,i!=null&&(s.callback=i),i=ga(r,s,l),i!==null&&(vn(i,r,l),pl(i,r,l))}};function ex(r,i,l,s,g,v,T){return r=r.stateNode,typeof r.shouldComponentUpdate=="function"?r.shouldComponentUpdate(s,v,T):i.prototype&&i.prototype.isPureReactComponent?!al(l,s)||!al(g,v):!0}function tx(r,i,l,s){r=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(l,s),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(l,s),i.state!==r&&mh.enqueueReplaceState(i,i.state,null)}function ai(r,i){var l=i;if("ref"in i){l={};for(var s in i)s!=="ref"&&(l[s]=i[s])}if(r=r.defaultProps){l===i&&(l=p({},l));for(var g in r)l[g]===void 0&&(l[g]=r[g])}return l}var ms=typeof reportError=="function"?reportError:function(r){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof r=="object"&&r!==null&&typeof r.message=="string"?String(r.message):String(r),error:r});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",r);return}};function nx(r){ms(r)}function rx(r){}function ax(r){ms(r)}function vs(r,i){try{var l=r.onUncaughtError;l(i.value,{componentStack:i.stack})}catch(s){setTimeout(function(){throw s})}}function ix(r,i,l){try{var s=r.onCaughtError;s(l.value,{componentStack:l.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(g){setTimeout(function(){throw g})}}function vh(r,i,l){return l=pa(l),l.tag=3,l.payload={element:null},l.callback=function(){vs(r,i)},l}function ox(r){return r=pa(r),r.tag=3,r}function lx(r,i,l,s){var g=l.type.getDerivedStateFromError;if(typeof g=="function"){var v=s.value;r.payload=function(){return g(v)},r.callback=function(){ix(i,l,s)}}var T=l.stateNode;T!==null&&typeof T.componentDidCatch=="function"&&(r.callback=function(){ix(i,l,s),typeof g!="function"&&(Aa===null?Aa=new Set([this]):Aa.add(this));var C=s.stack;this.componentDidCatch(s.value,{componentStack:C!==null?C:""})})}function zM(r,i,l,s,g){if(l.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(i=l.alternate,i!==null&&sl(i,l,g,!0),l=Pn.current,l!==null){switch(l.tag){case 13:return ur===null?Ih():l.alternate===null&&dt===0&&(dt=3),l.flags&=-257,l.flags|=65536,l.lanes=g,s===Xd?l.flags|=16384:(i=l.updateQueue,i===null?l.updateQueue=new Set([s]):i.add(s),Hh(r,s,g)),!1;case 22:return l.flags|=65536,s===Xd?l.flags|=16384:(i=l.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([s])},l.updateQueue=i):(l=i.retryQueue,l===null?i.retryQueue=new Set([s]):l.add(s)),Hh(r,s,g)),!1}throw Error(a(435,l.tag))}return Hh(r,s,g),Ih(),!1}if(qe)return i=Pn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=g,s!==Bd&&(r=Error(a(422),{cause:s}),ul(kn(r,l)))):(s!==Bd&&(i=Error(a(423),{cause:s}),ul(kn(i,l))),r=r.current.alternate,r.flags|=65536,g&=-g,r.lanes|=g,s=kn(s,l),g=vh(r.stateNode,s,g),Fd(r,g),dt!==4&&(dt=2)),!1;var v=Error(a(520),{cause:s});if(v=kn(v,l),Ml===null?Ml=[v]:Ml.push(v),dt!==4&&(dt=2),i===null)return!0;s=kn(s,l),l=i;do{switch(l.tag){case 3:return l.flags|=65536,r=g&-g,l.lanes|=r,r=vh(l.stateNode,s,r),Fd(l,r),!1;case 1:if(i=l.type,v=l.stateNode,(l.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Aa===null||!Aa.has(v))))return l.flags|=65536,g&=-g,l.lanes|=g,g=ox(g),lx(g,r,l,s),Fd(l,g),!1}l=l.return}while(l!==null);return!1}var ux=Error(a(461)),Ct=!1;function Rt(r,i,l,s){i.child=r===null?Wb(i,null,l,s):eo(i,r.child,l,s)}function sx(r,i,l,s,g){l=l.render;var v=i.ref;if("ref"in s){var T={};for(var C in s)C!=="ref"&&(T[C]=s[C])}else T=s;return ti(i),s=eh(r,i,l,T,v,g),C=th(),r!==null&&!Ct?(nh(r,i,g),zr(r,i,g)):(qe&&C&&$d(i),i.flags|=1,Rt(r,i,s,g),i.child)}function cx(r,i,l,s,g){if(r===null){var v=l.type;return typeof v=="function"&&!Pd(v)&&v.defaultProps===void 0&&l.compare===null?(i.tag=15,i.type=v,fx(r,i,v,s,g)):(r=Zu(l.type,null,s,i,i.mode,g),r.ref=i.ref,r.return=i,i.child=r)}if(v=r.child,!Oh(r,g)){var T=v.memoizedProps;if(l=l.compare,l=l!==null?l:al,l(T,s)&&r.ref===i.ref)return zr(r,i,g)}return i.flags|=1,r=Tr(v,s),r.ref=i.ref,r.return=i,i.child=r}function fx(r,i,l,s,g){if(r!==null){var v=r.memoizedProps;if(al(v,s)&&r.ref===i.ref)if(Ct=!1,i.pendingProps=s=v,Oh(r,g))(r.flags&131072)!==0&&(Ct=!0);else return i.lanes=r.lanes,zr(r,i,g)}return yh(r,i,l,s,g)}function dx(r,i,l){var s=i.pendingProps,g=s.children,v=r!==null?r.memoizedState:null;if(s.mode==="hidden"){if((i.flags&128)!==0){if(s=v!==null?v.baseLanes|l:l,r!==null){for(g=i.child=r.child,v=0;g!==null;)v=v|g.lanes|g.childLanes,g=g.sibling;i.childLanes=v&~s}else i.childLanes=0,i.child=null;return hx(r,i,s,l)}if((l&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},r!==null&&ts(i,v!==null?v.cachePool:null),v!==null?fb(i,v):Qd(),Jb(i);else return i.lanes=i.childLanes=536870912,hx(r,i,v!==null?v.baseLanes|l:l,l)}else v!==null?(ts(i,v.cachePool),fb(i,v),ya(),i.memoizedState=null):(r!==null&&ts(i,null),Qd(),ya());return Rt(r,i,g,l),i.child}function hx(r,i,l,s){var g=Gd();return g=g===null?null:{parent:xt._currentValue,pool:g},i.memoizedState={baseLanes:l,cachePool:g},r!==null&&ts(i,null),Qd(),Jb(i),r!==null&&sl(r,i,s,!0),null}function ys(r,i){var l=i.ref;if(l===null)r!==null&&r.ref!==null&&(i.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(a(284));(r===null||r.ref!==l)&&(i.flags|=4194816)}}function yh(r,i,l,s,g){return ti(i),l=eh(r,i,l,s,void 0,g),s=th(),r!==null&&!Ct?(nh(r,i,g),zr(r,i,g)):(qe&&s&&$d(i),i.flags|=1,Rt(r,i,l,g),i.child)}function px(r,i,l,s,g,v){return ti(i),i.updateQueue=null,l=hb(i,s,l,g),db(r),s=th(),r!==null&&!Ct?(nh(r,i,v),zr(r,i,v)):(qe&&s&&$d(i),i.flags|=1,Rt(r,i,l,v),i.child)}function gx(r,i,l,s,g){if(ti(i),i.stateNode===null){var v=Yi,T=l.contextType;typeof T=="object"&&T!==null&&(v=Yt(T)),v=new l(s,v),i.memoizedState=v.state!==null&&v.state!==void 0?v.state:null,v.updater=mh,i.stateNode=v,v._reactInternals=i,v=i.stateNode,v.props=s,v.state=i.memoizedState,v.refs={},Kd(i),T=l.contextType,v.context=typeof T=="object"&&T!==null?Yt(T):Yi,v.state=i.memoizedState,T=l.getDerivedStateFromProps,typeof T=="function"&&(gh(i,l,T,s),v.state=i.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof v.getSnapshotBeforeUpdate=="function"||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(T=v.state,typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount(),T!==v.state&&mh.enqueueReplaceState(v,v.state,null),ml(i,s,v,g),gl(),v.state=i.memoizedState),typeof v.componentDidMount=="function"&&(i.flags|=4194308),s=!0}else if(r===null){v=i.stateNode;var C=i.memoizedProps,_=ai(l,C);v.props=_;var I=v.context,Z=l.contextType;T=Yi,typeof Z=="object"&&Z!==null&&(T=Yt(Z));var ee=l.getDerivedStateFromProps;Z=typeof ee=="function"||typeof v.getSnapshotBeforeUpdate=="function",C=i.pendingProps!==C,Z||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(C||I!==T)&&tx(i,v,s,T),ha=!1;var q=i.memoizedState;v.state=q,ml(i,s,v,g),gl(),I=i.memoizedState,C||q!==I||ha?(typeof ee=="function"&&(gh(i,l,ee,s),I=i.memoizedState),(_=ha||ex(i,l,_,s,q,I,T))?(Z||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount()),typeof v.componentDidMount=="function"&&(i.flags|=4194308)):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=s,i.memoizedState=I),v.props=s,v.state=I,v.context=T,s=_):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),s=!1)}else{v=i.stateNode,Vd(r,i),T=i.memoizedProps,Z=ai(l,T),v.props=Z,ee=i.pendingProps,q=v.context,I=l.contextType,_=Yi,typeof I=="object"&&I!==null&&(_=Yt(I)),C=l.getDerivedStateFromProps,(I=typeof C=="function"||typeof v.getSnapshotBeforeUpdate=="function")||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(T!==ee||q!==_)&&tx(i,v,s,_),ha=!1,q=i.memoizedState,v.state=q,ml(i,s,v,g),gl();var H=i.memoizedState;T!==ee||q!==H||ha||r!==null&&r.dependencies!==null&&Ju(r.dependencies)?(typeof C=="function"&&(gh(i,l,C,s),H=i.memoizedState),(Z=ha||ex(i,l,Z,s,q,H,_)||r!==null&&r.dependencies!==null&&Ju(r.dependencies))?(I||typeof v.UNSAFE_componentWillUpdate!="function"&&typeof v.componentWillUpdate!="function"||(typeof v.componentWillUpdate=="function"&&v.componentWillUpdate(s,H,_),typeof v.UNSAFE_componentWillUpdate=="function"&&v.UNSAFE_componentWillUpdate(s,H,_)),typeof v.componentDidUpdate=="function"&&(i.flags|=4),typeof v.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof v.componentDidUpdate!="function"||T===r.memoizedProps&&q===r.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||T===r.memoizedProps&&q===r.memoizedState||(i.flags|=1024),i.memoizedProps=s,i.memoizedState=H),v.props=s,v.state=H,v.context=_,s=Z):(typeof v.componentDidUpdate!="function"||T===r.memoizedProps&&q===r.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||T===r.memoizedProps&&q===r.memoizedState||(i.flags|=1024),s=!1)}return v=s,ys(r,i),s=(i.flags&128)!==0,v||s?(v=i.stateNode,l=s&&typeof l.getDerivedStateFromError!="function"?null:v.render(),i.flags|=1,r!==null&&s?(i.child=eo(i,r.child,null,g),i.child=eo(i,null,l,g)):Rt(r,i,l,g),i.memoizedState=v.state,r=i.child):r=zr(r,i,g),r}function mx(r,i,l,s){return ll(),i.flags|=256,Rt(r,i,l,s),i.child}var bh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function xh(r){return{baseLanes:r,cachePool:rb()}}function wh(r,i,l){return r=r!==null?r.childLanes&~l:0,i&&(r|=Rn),r}function vx(r,i,l){var s=i.pendingProps,g=!1,v=(i.flags&128)!==0,T;if((T=v)||(T=r!==null&&r.memoizedState===null?!1:(wt.current&2)!==0),T&&(g=!0,i.flags&=-129),T=(i.flags&32)!==0,i.flags&=-33,r===null){if(qe){if(g?va(i):ya(),qe){var C=ft,_;if(_=C){e:{for(_=C,C=lr;_.nodeType!==8;){if(!C){C=null;break e}if(_=Qn(_.nextSibling),_===null){C=null;break e}}C=_}C!==null?(i.memoizedState={dehydrated:C,treeContext:Za!==null?{id:jr,overflow:Cr}:null,retryLane:536870912,hydrationErrors:null},_=dn(18,null,null,0),_.stateNode=C,_.return=i,i.child=_,Zt=i,ft=null,_=!0):_=!1}_||Ja(i)}if(C=i.memoizedState,C!==null&&(C=C.dehydrated,C!==null))return ap(C)?i.lanes=32:i.lanes=536870912,null;Dr(i)}return C=s.children,s=s.fallback,g?(ya(),g=i.mode,C=bs({mode:"hidden",children:C},g),s=Fa(s,g,l,null),C.return=i,s.return=i,C.sibling=s,i.child=C,g=i.child,g.memoizedState=xh(l),g.childLanes=wh(r,T,l),i.memoizedState=bh,s):(va(i),Sh(i,C))}if(_=r.memoizedState,_!==null&&(C=_.dehydrated,C!==null)){if(v)i.flags&256?(va(i),i.flags&=-257,i=Eh(r,i,l)):i.memoizedState!==null?(ya(),i.child=r.child,i.flags|=128,i=null):(ya(),g=s.fallback,C=i.mode,s=bs({mode:"visible",children:s.children},C),g=Fa(g,C,l,null),g.flags|=2,s.return=i,g.return=i,s.sibling=g,i.child=s,eo(i,r.child,null,l),s=i.child,s.memoizedState=xh(l),s.childLanes=wh(r,T,l),i.memoizedState=bh,i=g);else if(va(i),ap(C)){if(T=C.nextSibling&&C.nextSibling.dataset,T)var I=T.dgst;T=I,s=Error(a(419)),s.stack="",s.digest=T,ul({value:s,source:null,stack:null}),i=Eh(r,i,l)}else if(Ct||sl(r,i,l,!1),T=(l&r.childLanes)!==0,Ct||T){if(T=et,T!==null&&(s=l&-l,s=(s&42)!==0?1:id(s),s=(s&(T.suspendedLanes|l))!==0?0:s,s!==0&&s!==_.retryLane))throw _.retryLane=s,Hi(r,s),vn(T,r,s),ux;C.data==="$?"||Ih(),i=Eh(r,i,l)}else C.data==="$?"?(i.flags|=192,i.child=r.child,i=null):(r=_.treeContext,ft=Qn(C.nextSibling),Zt=i,qe=!0,Wa=null,lr=!1,r!==null&&(Dn[zn++]=jr,Dn[zn++]=Cr,Dn[zn++]=Za,jr=r.id,Cr=r.overflow,Za=i),i=Sh(i,s.children),i.flags|=4096);return i}return g?(ya(),g=s.fallback,C=i.mode,_=r.child,I=_.sibling,s=Tr(_,{mode:"hidden",children:s.children}),s.subtreeFlags=_.subtreeFlags&65011712,I!==null?g=Tr(I,g):(g=Fa(g,C,l,null),g.flags|=2),g.return=i,s.return=i,s.sibling=g,i.child=s,s=g,g=i.child,C=r.child.memoizedState,C===null?C=xh(l):(_=C.cachePool,_!==null?(I=xt._currentValue,_=_.parent!==I?{parent:I,pool:I}:_):_=rb(),C={baseLanes:C.baseLanes|l,cachePool:_}),g.memoizedState=C,g.childLanes=wh(r,T,l),i.memoizedState=bh,s):(va(i),l=r.child,r=l.sibling,l=Tr(l,{mode:"visible",children:s.children}),l.return=i,l.sibling=null,r!==null&&(T=i.deletions,T===null?(i.deletions=[r],i.flags|=16):T.push(r)),i.child=l,i.memoizedState=null,l)}function Sh(r,i){return i=bs({mode:"visible",children:i},r.mode),i.return=r,r.child=i}function bs(r,i){return r=dn(22,r,null,i),r.lanes=0,r.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},r}function Eh(r,i,l){return eo(i,r.child,null,l),r=Sh(i,i.pendingProps.children),r.flags|=2,i.memoizedState=null,r}function yx(r,i,l){r.lanes|=i;var s=r.alternate;s!==null&&(s.lanes|=i),Id(r.return,i,l)}function Ah(r,i,l,s,g){var v=r.memoizedState;v===null?r.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:s,tail:l,tailMode:g}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=s,v.tail=l,v.tailMode=g)}function bx(r,i,l){var s=i.pendingProps,g=s.revealOrder,v=s.tail;if(Rt(r,i,s.children,l),s=wt.current,(s&2)!==0)s=s&1|2,i.flags|=128;else{if(r!==null&&(r.flags&128)!==0)e:for(r=i.child;r!==null;){if(r.tag===13)r.memoizedState!==null&&yx(r,l,i);else if(r.tag===19)yx(r,l,i);else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===i)break e;for(;r.sibling===null;){if(r.return===null||r.return===i)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}s&=1}switch(Te(wt,s),g){case"forwards":for(l=i.child,g=null;l!==null;)r=l.alternate,r!==null&&gs(r)===null&&(g=l),l=l.sibling;l=g,l===null?(g=i.child,i.child=null):(g=l.sibling,l.sibling=null),Ah(i,!1,g,l,v);break;case"backwards":for(l=null,g=i.child,i.child=null;g!==null;){if(r=g.alternate,r!==null&&gs(r)===null){i.child=g;break}r=g.sibling,g.sibling=l,l=g,g=r}Ah(i,!0,l,null,v);break;case"together":Ah(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function zr(r,i,l){if(r!==null&&(i.dependencies=r.dependencies),Ea|=i.lanes,(l&i.childLanes)===0)if(r!==null){if(sl(r,i,l,!1),(l&i.childLanes)===0)return null}else return null;if(r!==null&&i.child!==r.child)throw Error(a(153));if(i.child!==null){for(r=i.child,l=Tr(r,r.pendingProps),i.child=l,l.return=i;r.sibling!==null;)r=r.sibling,l=l.sibling=Tr(r,r.pendingProps),l.return=i;l.sibling=null}return i.child}function Oh(r,i){return(r.lanes&i)!==0?!0:(r=r.dependencies,!!(r!==null&&Ju(r)))}function PM(r,i,l){switch(i.tag){case 3:Ft(i,i.stateNode.containerInfo),da(i,xt,r.memoizedState.cache),ll();break;case 27:case 5:Se(i);break;case 4:Ft(i,i.stateNode.containerInfo);break;case 10:da(i,i.type,i.memoizedProps.value);break;case 13:var s=i.memoizedState;if(s!==null)return s.dehydrated!==null?(va(i),i.flags|=128,null):(l&i.child.childLanes)!==0?vx(r,i,l):(va(i),r=zr(r,i,l),r!==null?r.sibling:null);va(i);break;case 19:var g=(r.flags&128)!==0;if(s=(l&i.childLanes)!==0,s||(sl(r,i,l,!1),s=(l&i.childLanes)!==0),g){if(s)return bx(r,i,l);i.flags|=128}if(g=i.memoizedState,g!==null&&(g.rendering=null,g.tail=null,g.lastEffect=null),Te(wt,wt.current),s)break;return null;case 22:case 23:return i.lanes=0,dx(r,i,l);case 24:da(i,xt,r.memoizedState.cache)}return zr(r,i,l)}function xx(r,i,l){if(r!==null)if(r.memoizedProps!==i.pendingProps)Ct=!0;else{if(!Oh(r,l)&&(i.flags&128)===0)return Ct=!1,PM(r,i,l);Ct=(r.flags&131072)!==0}else Ct=!1,qe&&(i.flags&1048576)!==0&&Zy(i,Wu,i.index);switch(i.lanes=0,i.tag){case 16:e:{r=i.pendingProps;var s=i.elementType,g=s._init;if(s=g(s._payload),i.type=s,typeof s=="function")Pd(s)?(r=ai(s,r),i.tag=1,i=gx(null,i,s,r,l)):(i.tag=0,i=yh(null,i,s,r,l));else{if(s!=null){if(g=s.$$typeof,g===R){i.tag=11,i=sx(null,i,s,r,l);break e}else if(g===B){i.tag=14,i=cx(null,i,s,r,l);break e}}throw i=ge(s)||s,Error(a(306,i,""))}}return i;case 0:return yh(r,i,i.type,i.pendingProps,l);case 1:return s=i.type,g=ai(s,i.pendingProps),gx(r,i,s,g,l);case 3:e:{if(Ft(i,i.stateNode.containerInfo),r===null)throw Error(a(387));s=i.pendingProps;var v=i.memoizedState;g=v.element,Vd(r,i),ml(i,s,null,l);var T=i.memoizedState;if(s=T.cache,da(i,xt,s),s!==v.cache&&qd(i,[xt],l,!0),gl(),s=T.element,v.isDehydrated)if(v={element:s,isDehydrated:!1,cache:T.cache},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){i=mx(r,i,s,l);break e}else if(s!==g){g=kn(Error(a(424)),i),ul(g),i=mx(r,i,s,l);break e}else{switch(r=i.stateNode.containerInfo,r.nodeType){case 9:r=r.body;break;default:r=r.nodeName==="HTML"?r.ownerDocument.body:r}for(ft=Qn(r.firstChild),Zt=i,qe=!0,Wa=null,lr=!0,l=Wb(i,null,s,l),i.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling}else{if(ll(),s===g){i=zr(r,i,l);break e}Rt(r,i,s,l)}i=i.child}return i;case 26:return ys(r,i),r===null?(l=A1(i.type,null,i.pendingProps,null))?i.memoizedState=l:qe||(l=i.type,r=i.pendingProps,s=zs(qt.current).createElement(l),s[Ht]=i,s[tn]=r,$t(s,l,r),jt(s),i.stateNode=s):i.memoizedState=A1(i.type,r.memoizedProps,i.pendingProps,r.memoizedState),null;case 27:return Se(i),r===null&&qe&&(s=i.stateNode=w1(i.type,i.pendingProps,qt.current),Zt=i,lr=!0,g=ft,ja(i.type)?(ip=g,ft=Qn(s.firstChild)):ft=g),Rt(r,i,i.pendingProps.children,l),ys(r,i),r===null&&(i.flags|=4194304),i.child;case 5:return r===null&&qe&&((g=s=ft)&&(s=uk(s,i.type,i.pendingProps,lr),s!==null?(i.stateNode=s,Zt=i,ft=Qn(s.firstChild),lr=!1,g=!0):g=!1),g||Ja(i)),Se(i),g=i.type,v=i.pendingProps,T=r!==null?r.memoizedProps:null,s=v.children,tp(g,v)?s=null:T!==null&&tp(g,T)&&(i.flags|=32),i.memoizedState!==null&&(g=eh(r,i,TM,null,null,l),Ll._currentValue=g),ys(r,i),Rt(r,i,s,l),i.child;case 6:return r===null&&qe&&((r=l=ft)&&(l=sk(l,i.pendingProps,lr),l!==null?(i.stateNode=l,Zt=i,ft=null,r=!0):r=!1),r||Ja(i)),null;case 13:return vx(r,i,l);case 4:return Ft(i,i.stateNode.containerInfo),s=i.pendingProps,r===null?i.child=eo(i,null,s,l):Rt(r,i,s,l),i.child;case 11:return sx(r,i,i.type,i.pendingProps,l);case 7:return Rt(r,i,i.pendingProps,l),i.child;case 8:return Rt(r,i,i.pendingProps.children,l),i.child;case 12:return Rt(r,i,i.pendingProps.children,l),i.child;case 10:return s=i.pendingProps,da(i,i.type,s.value),Rt(r,i,s.children,l),i.child;case 9:return g=i.type._context,s=i.pendingProps.children,ti(i),g=Yt(g),s=s(g),i.flags|=1,Rt(r,i,s,l),i.child;case 14:return cx(r,i,i.type,i.pendingProps,l);case 15:return fx(r,i,i.type,i.pendingProps,l);case 19:return bx(r,i,l);case 31:return s=i.pendingProps,l=i.mode,s={mode:s.mode,children:s.children},r===null?(l=bs(s,l),l.ref=i.ref,i.child=l,l.return=i,i=l):(l=Tr(r.child,s),l.ref=i.ref,i.child=l,l.return=i,i=l),i;case 22:return dx(r,i,l);case 24:return ti(i),s=Yt(xt),r===null?(g=Gd(),g===null&&(g=et,v=Hd(),g.pooledCache=v,v.refCount++,v!==null&&(g.pooledCacheLanes|=l),g=v),i.memoizedState={parent:s,cache:g},Kd(i),da(i,xt,g)):((r.lanes&l)!==0&&(Vd(r,i),ml(i,null,null,l),gl()),g=r.memoizedState,v=i.memoizedState,g.parent!==s?(g={parent:s,cache:s},i.memoizedState=g,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=g),da(i,xt,s)):(s=v.cache,da(i,xt,s),s!==g.cache&&qd(i,[xt],l,!0))),Rt(r,i,i.pendingProps.children,l),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function Pr(r){r.flags|=4}function wx(r,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)r.flags&=-16777217;else if(r.flags|=16777216,!M1(i)){if(i=Pn.current,i!==null&&(($e&4194048)===$e?ur!==null:($e&62914560)!==$e&&($e&536870912)===0||i!==ur))throw hl=Xd,ab;r.flags|=8192}}function xs(r,i){i!==null&&(r.flags|=4),r.flags&16384&&(i=r.tag!==22?J0():536870912,r.lanes|=i,ao|=i)}function El(r,i){if(!qe)switch(r.tailMode){case"hidden":i=r.tail;for(var l=null;i!==null;)i.alternate!==null&&(l=i),i=i.sibling;l===null?r.tail=null:l.sibling=null;break;case"collapsed":l=r.tail;for(var s=null;l!==null;)l.alternate!==null&&(s=l),l=l.sibling;s===null?i||r.tail===null?r.tail=null:r.tail.sibling=null:s.sibling=null}}function st(r){var i=r.alternate!==null&&r.alternate.child===r.child,l=0,s=0;if(i)for(var g=r.child;g!==null;)l|=g.lanes|g.childLanes,s|=g.subtreeFlags&65011712,s|=g.flags&65011712,g.return=r,g=g.sibling;else for(g=r.child;g!==null;)l|=g.lanes|g.childLanes,s|=g.subtreeFlags,s|=g.flags,g.return=r,g=g.sibling;return r.subtreeFlags|=s,r.childLanes=l,i}function RM(r,i,l){var s=i.pendingProps;switch(Ld(i),i.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return st(i),null;case 1:return st(i),null;case 3:return l=i.stateNode,s=null,r!==null&&(s=r.memoizedState.cache),i.memoizedState.cache!==s&&(i.flags|=2048),kr(xt),te(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(r===null||r.child===null)&&(ol(i)?Pr(i):r===null||r.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Jy())),st(i),null;case 26:return l=i.memoizedState,r===null?(Pr(i),l!==null?(st(i),wx(i,l)):(st(i),i.flags&=-16777217)):l?l!==r.memoizedState?(Pr(i),st(i),wx(i,l)):(st(i),i.flags&=-16777217):(r.memoizedProps!==s&&Pr(i),st(i),i.flags&=-16777217),null;case 27:je(i),l=qt.current;var g=i.type;if(r!==null&&i.stateNode!=null)r.memoizedProps!==s&&Pr(i);else{if(!s){if(i.stateNode===null)throw Error(a(166));return st(i),null}r=Ge.current,ol(i)?Qy(i):(r=w1(g,s,l),i.stateNode=r,Pr(i))}return st(i),null;case 5:if(je(i),l=i.type,r!==null&&i.stateNode!=null)r.memoizedProps!==s&&Pr(i);else{if(!s){if(i.stateNode===null)throw Error(a(166));return st(i),null}if(r=Ge.current,ol(i))Qy(i);else{switch(g=zs(qt.current),r){case 1:r=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:r=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":r=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":r=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":r=g.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof s.is=="string"?g.createElement("select",{is:s.is}):g.createElement("select"),s.multiple?r.multiple=!0:s.size&&(r.size=s.size);break;default:r=typeof s.is=="string"?g.createElement(l,{is:s.is}):g.createElement(l)}}r[Ht]=i,r[tn]=s;e:for(g=i.child;g!==null;){if(g.tag===5||g.tag===6)r.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===i)break e;for(;g.sibling===null;){if(g.return===null||g.return===i)break e;g=g.return}g.sibling.return=g.return,g=g.sibling}i.stateNode=r;e:switch($t(r,l,s),l){case"button":case"input":case"select":case"textarea":r=!!s.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Pr(i)}}return st(i),i.flags&=-16777217,null;case 6:if(r&&i.stateNode!=null)r.memoizedProps!==s&&Pr(i);else{if(typeof s!="string"&&i.stateNode===null)throw Error(a(166));if(r=qt.current,ol(i)){if(r=i.stateNode,l=i.memoizedProps,s=null,g=Zt,g!==null)switch(g.tag){case 27:case 5:s=g.memoizedProps}r[Ht]=i,r=!!(r.nodeValue===l||s!==null&&s.suppressHydrationWarning===!0||p1(r.nodeValue,l)),r||Ja(i)}else r=zs(r).createTextNode(s),r[Ht]=i,i.stateNode=r}return st(i),null;case 13:if(s=i.memoizedState,r===null||r.memoizedState!==null&&r.memoizedState.dehydrated!==null){if(g=ol(i),s!==null&&s.dehydrated!==null){if(r===null){if(!g)throw Error(a(318));if(g=i.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(a(317));g[Ht]=i}else ll(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;st(i),g=!1}else g=Jy(),r!==null&&r.memoizedState!==null&&(r.memoizedState.hydrationErrors=g),g=!0;if(!g)return i.flags&256?(Dr(i),i):(Dr(i),null)}if(Dr(i),(i.flags&128)!==0)return i.lanes=l,i;if(l=s!==null,r=r!==null&&r.memoizedState!==null,l){s=i.child,g=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(g=s.alternate.memoizedState.cachePool.pool);var v=null;s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(v=s.memoizedState.cachePool.pool),v!==g&&(s.flags|=2048)}return l!==r&&l&&(i.child.flags|=8192),xs(i,i.updateQueue),st(i),null;case 4:return te(),r===null&&Zh(i.stateNode.containerInfo),st(i),null;case 10:return kr(i.type),st(i),null;case 19:if(Ce(wt),g=i.memoizedState,g===null)return st(i),null;if(s=(i.flags&128)!==0,v=g.rendering,v===null)if(s)El(g,!1);else{if(dt!==0||r!==null&&(r.flags&128)!==0)for(r=i.child;r!==null;){if(v=gs(r),v!==null){for(i.flags|=128,El(g,!1),r=v.updateQueue,i.updateQueue=r,xs(i,r),i.subtreeFlags=0,r=l,l=i.child;l!==null;)Fy(l,r),l=l.sibling;return Te(wt,wt.current&1|2),i.child}r=r.sibling}g.tail!==null&&ae()>Es&&(i.flags|=128,s=!0,El(g,!1),i.lanes=4194304)}else{if(!s)if(r=gs(v),r!==null){if(i.flags|=128,s=!0,r=r.updateQueue,i.updateQueue=r,xs(i,r),El(g,!0),g.tail===null&&g.tailMode==="hidden"&&!v.alternate&&!qe)return st(i),null}else 2*ae()-g.renderingStartTime>Es&&l!==536870912&&(i.flags|=128,s=!0,El(g,!1),i.lanes=4194304);g.isBackwards?(v.sibling=i.child,i.child=v):(r=g.last,r!==null?r.sibling=v:i.child=v,g.last=v)}return g.tail!==null?(i=g.tail,g.rendering=i,g.tail=i.sibling,g.renderingStartTime=ae(),i.sibling=null,r=wt.current,Te(wt,s?r&1|2:r&1),i):(st(i),null);case 22:case 23:return Dr(i),Wd(),s=i.memoizedState!==null,r!==null?r.memoizedState!==null!==s&&(i.flags|=8192):s&&(i.flags|=8192),s?(l&536870912)!==0&&(i.flags&128)===0&&(st(i),i.subtreeFlags&6&&(i.flags|=8192)):st(i),l=i.updateQueue,l!==null&&xs(i,l.retryQueue),l=null,r!==null&&r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(l=r.memoizedState.cachePool.pool),s=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==l&&(i.flags|=2048),r!==null&&Ce(ni),null;case 24:return l=null,r!==null&&(l=r.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),kr(xt),st(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function NM(r,i){switch(Ld(i),i.tag){case 1:return r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 3:return kr(xt),te(),r=i.flags,(r&65536)!==0&&(r&128)===0?(i.flags=r&-65537|128,i):null;case 26:case 27:case 5:return je(i),null;case 13:if(Dr(i),r=i.memoizedState,r!==null&&r.dehydrated!==null){if(i.alternate===null)throw Error(a(340));ll()}return r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 19:return Ce(wt),null;case 4:return te(),null;case 10:return kr(i.type),null;case 22:case 23:return Dr(i),Wd(),r!==null&&Ce(ni),r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 24:return kr(xt),null;case 25:return null;default:return null}}function Sx(r,i){switch(Ld(i),i.tag){case 3:kr(xt),te();break;case 26:case 27:case 5:je(i);break;case 4:te();break;case 13:Dr(i);break;case 19:Ce(wt);break;case 10:kr(i.type);break;case 22:case 23:Dr(i),Wd(),r!==null&&Ce(ni);break;case 24:kr(xt)}}function Al(r,i){try{var l=i.updateQueue,s=l!==null?l.lastEffect:null;if(s!==null){var g=s.next;l=g;do{if((l.tag&r)===r){s=void 0;var v=l.create,T=l.inst;s=v(),T.destroy=s}l=l.next}while(l!==g)}}catch(C){We(i,i.return,C)}}function ba(r,i,l){try{var s=i.updateQueue,g=s!==null?s.lastEffect:null;if(g!==null){var v=g.next;s=v;do{if((s.tag&r)===r){var T=s.inst,C=T.destroy;if(C!==void 0){T.destroy=void 0,g=i;var _=l,I=C;try{I()}catch(Z){We(g,_,Z)}}}s=s.next}while(s!==v)}}catch(Z){We(i,i.return,Z)}}function Ex(r){var i=r.updateQueue;if(i!==null){var l=r.stateNode;try{cb(i,l)}catch(s){We(r,r.return,s)}}}function Ax(r,i,l){l.props=ai(r.type,r.memoizedProps),l.state=r.memoizedState;try{l.componentWillUnmount()}catch(s){We(r,i,s)}}function Ol(r,i){try{var l=r.ref;if(l!==null){switch(r.tag){case 26:case 27:case 5:var s=r.stateNode;break;case 30:s=r.stateNode;break;default:s=r.stateNode}typeof l=="function"?r.refCleanup=l(s):l.current=s}}catch(g){We(r,i,g)}}function sr(r,i){var l=r.ref,s=r.refCleanup;if(l!==null)if(typeof s=="function")try{s()}catch(g){We(r,i,g)}finally{r.refCleanup=null,r=r.alternate,r!=null&&(r.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(g){We(r,i,g)}else l.current=null}function Ox(r){var i=r.type,l=r.memoizedProps,s=r.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":l.autoFocus&&s.focus();break e;case"img":l.src?s.src=l.src:l.srcSet&&(s.srcset=l.srcSet)}}catch(g){We(r,r.return,g)}}function Th(r,i,l){try{var s=r.stateNode;rk(s,r.type,l,i),s[tn]=i}catch(g){We(r,r.return,g)}}function Tx(r){return r.tag===5||r.tag===3||r.tag===26||r.tag===27&&ja(r.type)||r.tag===4}function jh(r){e:for(;;){for(;r.sibling===null;){if(r.return===null||Tx(r.return))return null;r=r.return}for(r.sibling.return=r.return,r=r.sibling;r.tag!==5&&r.tag!==6&&r.tag!==18;){if(r.tag===27&&ja(r.type)||r.flags&2||r.child===null||r.tag===4)continue e;r.child.return=r,r=r.child}if(!(r.flags&2))return r.stateNode}}function Ch(r,i,l){var s=r.tag;if(s===5||s===6)r=r.stateNode,i?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(r,i):(i=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,i.appendChild(r),l=l._reactRootContainer,l!=null||i.onclick!==null||(i.onclick=Ds));else if(s!==4&&(s===27&&ja(r.type)&&(l=r.stateNode,i=null),r=r.child,r!==null))for(Ch(r,i,l),r=r.sibling;r!==null;)Ch(r,i,l),r=r.sibling}function ws(r,i,l){var s=r.tag;if(s===5||s===6)r=r.stateNode,i?l.insertBefore(r,i):l.appendChild(r);else if(s!==4&&(s===27&&ja(r.type)&&(l=r.stateNode),r=r.child,r!==null))for(ws(r,i,l),r=r.sibling;r!==null;)ws(r,i,l),r=r.sibling}function jx(r){var i=r.stateNode,l=r.memoizedProps;try{for(var s=r.type,g=i.attributes;g.length;)i.removeAttributeNode(g[0]);$t(i,s,l),i[Ht]=r,i[tn]=l}catch(v){We(r,r.return,v)}}var Rr=!1,gt=!1,Mh=!1,Cx=typeof WeakSet=="function"?WeakSet:Set,Mt=null;function $M(r,i){if(r=r.containerInfo,Jh=Bs,r=By(r),jd(r)){if("selectionStart"in r)var l={start:r.selectionStart,end:r.selectionEnd};else e:{l=(l=r.ownerDocument)&&l.defaultView||window;var s=l.getSelection&&l.getSelection();if(s&&s.rangeCount!==0){l=s.anchorNode;var g=s.anchorOffset,v=s.focusNode;s=s.focusOffset;try{l.nodeType,v.nodeType}catch{l=null;break e}var T=0,C=-1,_=-1,I=0,Z=0,ee=r,q=null;t:for(;;){for(var H;ee!==l||g!==0&&ee.nodeType!==3||(C=T+g),ee!==v||s!==0&&ee.nodeType!==3||(_=T+s),ee.nodeType===3&&(T+=ee.nodeValue.length),(H=ee.firstChild)!==null;)q=ee,ee=H;for(;;){if(ee===r)break t;if(q===l&&++I===g&&(C=T),q===v&&++Z===s&&(_=T),(H=ee.nextSibling)!==null)break;ee=q,q=ee.parentNode}ee=H}l=C===-1||_===-1?null:{start:C,end:_}}else l=null}l=l||{start:0,end:0}}else l=null;for(ep={focusedElem:r,selectionRange:l},Bs=!1,Mt=i;Mt!==null;)if(i=Mt,r=i.child,(i.subtreeFlags&1024)!==0&&r!==null)r.return=i,Mt=r;else for(;Mt!==null;){switch(i=Mt,v=i.alternate,r=i.flags,i.tag){case 0:break;case 11:case 15:break;case 1:if((r&1024)!==0&&v!==null){r=void 0,l=i,g=v.memoizedProps,v=v.memoizedState,s=l.stateNode;try{var Ee=ai(l.type,g,l.elementType===l.type);r=s.getSnapshotBeforeUpdate(Ee,v),s.__reactInternalSnapshotBeforeUpdate=r}catch(ye){We(l,l.return,ye)}}break;case 3:if((r&1024)!==0){if(r=i.stateNode.containerInfo,l=r.nodeType,l===9)rp(r);else if(l===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":rp(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((r&1024)!==0)throw Error(a(163))}if(r=i.sibling,r!==null){r.return=i.return,Mt=r;break}Mt=i.return}}function Mx(r,i,l){var s=l.flags;switch(l.tag){case 0:case 11:case 15:xa(r,l),s&4&&Al(5,l);break;case 1:if(xa(r,l),s&4)if(r=l.stateNode,i===null)try{r.componentDidMount()}catch(T){We(l,l.return,T)}else{var g=ai(l.type,i.memoizedProps);i=i.memoizedState;try{r.componentDidUpdate(g,i,r.__reactInternalSnapshotBeforeUpdate)}catch(T){We(l,l.return,T)}}s&64&&Ex(l),s&512&&Ol(l,l.return);break;case 3:if(xa(r,l),s&64&&(r=l.updateQueue,r!==null)){if(i=null,l.child!==null)switch(l.child.tag){case 27:case 5:i=l.child.stateNode;break;case 1:i=l.child.stateNode}try{cb(r,i)}catch(T){We(l,l.return,T)}}break;case 27:i===null&&s&4&&jx(l);case 26:case 5:xa(r,l),i===null&&s&4&&Ox(l),s&512&&Ol(l,l.return);break;case 12:xa(r,l);break;case 13:xa(r,l),s&4&&Dx(r,l),s&64&&(r=l.memoizedState,r!==null&&(r=r.dehydrated,r!==null&&(l=XM.bind(null,l),ck(r,l))));break;case 22:if(s=l.memoizedState!==null||Rr,!s){i=i!==null&&i.memoizedState!==null||gt,g=Rr;var v=gt;Rr=s,(gt=i)&&!v?wa(r,l,(l.subtreeFlags&8772)!==0):xa(r,l),Rr=g,gt=v}break;case 30:break;default:xa(r,l)}}function kx(r){var i=r.alternate;i!==null&&(r.alternate=null,kx(i)),r.child=null,r.deletions=null,r.sibling=null,r.tag===5&&(i=r.stateNode,i!==null&&ud(i)),r.stateNode=null,r.return=null,r.dependencies=null,r.memoizedProps=null,r.memoizedState=null,r.pendingProps=null,r.stateNode=null,r.updateQueue=null}var at=null,an=!1;function Nr(r,i,l){for(l=l.child;l!==null;)_x(r,i,l),l=l.sibling}function _x(r,i,l){if(_e&&typeof _e.onCommitFiberUnmount=="function")try{_e.onCommitFiberUnmount(xe,l)}catch{}switch(l.tag){case 26:gt||sr(l,i),Nr(r,i,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:gt||sr(l,i);var s=at,g=an;ja(l.type)&&(at=l.stateNode,an=!1),Nr(r,i,l),Pl(l.stateNode),at=s,an=g;break;case 5:gt||sr(l,i);case 6:if(s=at,g=an,at=null,Nr(r,i,l),at=s,an=g,at!==null)if(an)try{(at.nodeType===9?at.body:at.nodeName==="HTML"?at.ownerDocument.body:at).removeChild(l.stateNode)}catch(v){We(l,i,v)}else try{at.removeChild(l.stateNode)}catch(v){We(l,i,v)}break;case 18:at!==null&&(an?(r=at,b1(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,l.stateNode),ql(r)):b1(at,l.stateNode));break;case 4:s=at,g=an,at=l.stateNode.containerInfo,an=!0,Nr(r,i,l),at=s,an=g;break;case 0:case 11:case 14:case 15:gt||ba(2,l,i),gt||ba(4,l,i),Nr(r,i,l);break;case 1:gt||(sr(l,i),s=l.stateNode,typeof s.componentWillUnmount=="function"&&Ax(l,i,s)),Nr(r,i,l);break;case 21:Nr(r,i,l);break;case 22:gt=(s=gt)||l.memoizedState!==null,Nr(r,i,l),gt=s;break;default:Nr(r,i,l)}}function Dx(r,i){if(i.memoizedState===null&&(r=i.alternate,r!==null&&(r=r.memoizedState,r!==null&&(r=r.dehydrated,r!==null))))try{ql(r)}catch(l){We(i,i.return,l)}}function LM(r){switch(r.tag){case 13:case 19:var i=r.stateNode;return i===null&&(i=r.stateNode=new Cx),i;case 22:return r=r.stateNode,i=r._retryCache,i===null&&(i=r._retryCache=new Cx),i;default:throw Error(a(435,r.tag))}}function kh(r,i){var l=LM(r);i.forEach(function(s){var g=KM.bind(null,r,s);l.has(s)||(l.add(s),s.then(g,g))})}function hn(r,i){var l=i.deletions;if(l!==null)for(var s=0;s<l.length;s++){var g=l[s],v=r,T=i,C=T;e:for(;C!==null;){switch(C.tag){case 27:if(ja(C.type)){at=C.stateNode,an=!1;break e}break;case 5:at=C.stateNode,an=!1;break e;case 3:case 4:at=C.stateNode.containerInfo,an=!0;break e}C=C.return}if(at===null)throw Error(a(160));_x(v,T,g),at=null,an=!1,v=g.alternate,v!==null&&(v.return=null),g.return=null}if(i.subtreeFlags&13878)for(i=i.child;i!==null;)zx(i,r),i=i.sibling}var Zn=null;function zx(r,i){var l=r.alternate,s=r.flags;switch(r.tag){case 0:case 11:case 14:case 15:hn(i,r),pn(r),s&4&&(ba(3,r,r.return),Al(3,r),ba(5,r,r.return));break;case 1:hn(i,r),pn(r),s&512&&(gt||l===null||sr(l,l.return)),s&64&&Rr&&(r=r.updateQueue,r!==null&&(s=r.callbacks,s!==null&&(l=r.shared.hiddenCallbacks,r.shared.hiddenCallbacks=l===null?s:l.concat(s))));break;case 26:var g=Zn;if(hn(i,r),pn(r),s&512&&(gt||l===null||sr(l,l.return)),s&4){var v=l!==null?l.memoizedState:null;if(s=r.memoizedState,l===null)if(s===null)if(r.stateNode===null){e:{s=r.type,l=r.memoizedProps,g=g.ownerDocument||g;t:switch(s){case"title":v=g.getElementsByTagName("title")[0],(!v||v[Fo]||v[Ht]||v.namespaceURI==="http://www.w3.org/2000/svg"||v.hasAttribute("itemprop"))&&(v=g.createElement(s),g.head.insertBefore(v,g.querySelector("head > title"))),$t(v,s,l),v[Ht]=r,jt(v),s=v;break e;case"link":var T=j1("link","href",g).get(s+(l.href||""));if(T){for(var C=0;C<T.length;C++)if(v=T[C],v.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&v.getAttribute("rel")===(l.rel==null?null:l.rel)&&v.getAttribute("title")===(l.title==null?null:l.title)&&v.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){T.splice(C,1);break t}}v=g.createElement(s),$t(v,s,l),g.head.appendChild(v);break;case"meta":if(T=j1("meta","content",g).get(s+(l.content||""))){for(C=0;C<T.length;C++)if(v=T[C],v.getAttribute("content")===(l.content==null?null:""+l.content)&&v.getAttribute("name")===(l.name==null?null:l.name)&&v.getAttribute("property")===(l.property==null?null:l.property)&&v.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&v.getAttribute("charset")===(l.charSet==null?null:l.charSet)){T.splice(C,1);break t}}v=g.createElement(s),$t(v,s,l),g.head.appendChild(v);break;default:throw Error(a(468,s))}v[Ht]=r,jt(v),s=v}r.stateNode=s}else C1(g,r.type,r.stateNode);else r.stateNode=T1(g,s,r.memoizedProps);else v!==s?(v===null?l.stateNode!==null&&(l=l.stateNode,l.parentNode.removeChild(l)):v.count--,s===null?C1(g,r.type,r.stateNode):T1(g,s,r.memoizedProps)):s===null&&r.stateNode!==null&&Th(r,r.memoizedProps,l.memoizedProps)}break;case 27:hn(i,r),pn(r),s&512&&(gt||l===null||sr(l,l.return)),l!==null&&s&4&&Th(r,r.memoizedProps,l.memoizedProps);break;case 5:if(hn(i,r),pn(r),s&512&&(gt||l===null||sr(l,l.return)),r.flags&32){g=r.stateNode;try{Ni(g,"")}catch(H){We(r,r.return,H)}}s&4&&r.stateNode!=null&&(g=r.memoizedProps,Th(r,g,l!==null?l.memoizedProps:g)),s&1024&&(Mh=!0);break;case 6:if(hn(i,r),pn(r),s&4){if(r.stateNode===null)throw Error(a(162));s=r.memoizedProps,l=r.stateNode;try{l.nodeValue=s}catch(H){We(r,r.return,H)}}break;case 3:if(Ns=null,g=Zn,Zn=Ps(i.containerInfo),hn(i,r),Zn=g,pn(r),s&4&&l!==null&&l.memoizedState.isDehydrated)try{ql(i.containerInfo)}catch(H){We(r,r.return,H)}Mh&&(Mh=!1,Px(r));break;case 4:s=Zn,Zn=Ps(r.stateNode.containerInfo),hn(i,r),pn(r),Zn=s;break;case 12:hn(i,r),pn(r);break;case 13:hn(i,r),pn(r),r.child.flags&8192&&r.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Nh=ae()),s&4&&(s=r.updateQueue,s!==null&&(r.updateQueue=null,kh(r,s)));break;case 22:g=r.memoizedState!==null;var _=l!==null&&l.memoizedState!==null,I=Rr,Z=gt;if(Rr=I||g,gt=Z||_,hn(i,r),gt=Z,Rr=I,pn(r),s&8192)e:for(i=r.stateNode,i._visibility=g?i._visibility&-2:i._visibility|1,g&&(l===null||_||Rr||gt||ii(r)),l=null,i=r;;){if(i.tag===5||i.tag===26){if(l===null){_=l=i;try{if(v=_.stateNode,g)T=v.style,typeof T.setProperty=="function"?T.setProperty("display","none","important"):T.display="none";else{C=_.stateNode;var ee=_.memoizedProps.style,q=ee!=null&&ee.hasOwnProperty("display")?ee.display:null;C.style.display=q==null||typeof q=="boolean"?"":(""+q).trim()}}catch(H){We(_,_.return,H)}}}else if(i.tag===6){if(l===null){_=i;try{_.stateNode.nodeValue=g?"":_.memoizedProps}catch(H){We(_,_.return,H)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===r)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break e;for(;i.sibling===null;){if(i.return===null||i.return===r)break e;l===i&&(l=null),i=i.return}l===i&&(l=null),i.sibling.return=i.return,i=i.sibling}s&4&&(s=r.updateQueue,s!==null&&(l=s.retryQueue,l!==null&&(s.retryQueue=null,kh(r,l))));break;case 19:hn(i,r),pn(r),s&4&&(s=r.updateQueue,s!==null&&(r.updateQueue=null,kh(r,s)));break;case 30:break;case 21:break;default:hn(i,r),pn(r)}}function pn(r){var i=r.flags;if(i&2){try{for(var l,s=r.return;s!==null;){if(Tx(s)){l=s;break}s=s.return}if(l==null)throw Error(a(160));switch(l.tag){case 27:var g=l.stateNode,v=jh(r);ws(r,v,g);break;case 5:var T=l.stateNode;l.flags&32&&(Ni(T,""),l.flags&=-33);var C=jh(r);ws(r,C,T);break;case 3:case 4:var _=l.stateNode.containerInfo,I=jh(r);Ch(r,I,_);break;default:throw Error(a(161))}}catch(Z){We(r,r.return,Z)}r.flags&=-3}i&4096&&(r.flags&=-4097)}function Px(r){if(r.subtreeFlags&1024)for(r=r.child;r!==null;){var i=r;Px(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),r=r.sibling}}function xa(r,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)Mx(r,i.alternate,i),i=i.sibling}function ii(r){for(r=r.child;r!==null;){var i=r;switch(i.tag){case 0:case 11:case 14:case 15:ba(4,i,i.return),ii(i);break;case 1:sr(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&Ax(i,i.return,l),ii(i);break;case 27:Pl(i.stateNode);case 26:case 5:sr(i,i.return),ii(i);break;case 22:i.memoizedState===null&&ii(i);break;case 30:ii(i);break;default:ii(i)}r=r.sibling}}function wa(r,i,l){for(l=l&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var s=i.alternate,g=r,v=i,T=v.flags;switch(v.tag){case 0:case 11:case 15:wa(g,v,l),Al(4,v);break;case 1:if(wa(g,v,l),s=v,g=s.stateNode,typeof g.componentDidMount=="function")try{g.componentDidMount()}catch(I){We(s,s.return,I)}if(s=v,g=s.updateQueue,g!==null){var C=s.stateNode;try{var _=g.shared.hiddenCallbacks;if(_!==null)for(g.shared.hiddenCallbacks=null,g=0;g<_.length;g++)sb(_[g],C)}catch(I){We(s,s.return,I)}}l&&T&64&&Ex(v),Ol(v,v.return);break;case 27:jx(v);case 26:case 5:wa(g,v,l),l&&s===null&&T&4&&Ox(v),Ol(v,v.return);break;case 12:wa(g,v,l);break;case 13:wa(g,v,l),l&&T&4&&Dx(g,v);break;case 22:v.memoizedState===null&&wa(g,v,l),Ol(v,v.return);break;case 30:break;default:wa(g,v,l)}i=i.sibling}}function _h(r,i){var l=null;r!==null&&r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(l=r.memoizedState.cachePool.pool),r=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(r=i.memoizedState.cachePool.pool),r!==l&&(r!=null&&r.refCount++,l!=null&&cl(l))}function Dh(r,i){r=null,i.alternate!==null&&(r=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==r&&(i.refCount++,r!=null&&cl(r))}function cr(r,i,l,s){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)Rx(r,i,l,s),i=i.sibling}function Rx(r,i,l,s){var g=i.flags;switch(i.tag){case 0:case 11:case 15:cr(r,i,l,s),g&2048&&Al(9,i);break;case 1:cr(r,i,l,s);break;case 3:cr(r,i,l,s),g&2048&&(r=null,i.alternate!==null&&(r=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==r&&(i.refCount++,r!=null&&cl(r)));break;case 12:if(g&2048){cr(r,i,l,s),r=i.stateNode;try{var v=i.memoizedProps,T=v.id,C=v.onPostCommit;typeof C=="function"&&C(T,i.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(_){We(i,i.return,_)}}else cr(r,i,l,s);break;case 13:cr(r,i,l,s);break;case 23:break;case 22:v=i.stateNode,T=i.alternate,i.memoizedState!==null?v._visibility&2?cr(r,i,l,s):Tl(r,i):v._visibility&2?cr(r,i,l,s):(v._visibility|=2,to(r,i,l,s,(i.subtreeFlags&10256)!==0)),g&2048&&_h(T,i);break;case 24:cr(r,i,l,s),g&2048&&Dh(i.alternate,i);break;default:cr(r,i,l,s)}}function to(r,i,l,s,g){for(g=g&&(i.subtreeFlags&10256)!==0,i=i.child;i!==null;){var v=r,T=i,C=l,_=s,I=T.flags;switch(T.tag){case 0:case 11:case 15:to(v,T,C,_,g),Al(8,T);break;case 23:break;case 22:var Z=T.stateNode;T.memoizedState!==null?Z._visibility&2?to(v,T,C,_,g):Tl(v,T):(Z._visibility|=2,to(v,T,C,_,g)),g&&I&2048&&_h(T.alternate,T);break;case 24:to(v,T,C,_,g),g&&I&2048&&Dh(T.alternate,T);break;default:to(v,T,C,_,g)}i=i.sibling}}function Tl(r,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var l=r,s=i,g=s.flags;switch(s.tag){case 22:Tl(l,s),g&2048&&_h(s.alternate,s);break;case 24:Tl(l,s),g&2048&&Dh(s.alternate,s);break;default:Tl(l,s)}i=i.sibling}}var jl=8192;function no(r){if(r.subtreeFlags&jl)for(r=r.child;r!==null;)Nx(r),r=r.sibling}function Nx(r){switch(r.tag){case 26:no(r),r.flags&jl&&r.memoizedState!==null&&Ek(Zn,r.memoizedState,r.memoizedProps);break;case 5:no(r);break;case 3:case 4:var i=Zn;Zn=Ps(r.stateNode.containerInfo),no(r),Zn=i;break;case 22:r.memoizedState===null&&(i=r.alternate,i!==null&&i.memoizedState!==null?(i=jl,jl=16777216,no(r),jl=i):no(r));break;default:no(r)}}function $x(r){var i=r.alternate;if(i!==null&&(r=i.child,r!==null)){i.child=null;do i=r.sibling,r.sibling=null,r=i;while(r!==null)}}function Cl(r){var i=r.deletions;if((r.flags&16)!==0){if(i!==null)for(var l=0;l<i.length;l++){var s=i[l];Mt=s,Bx(s,r)}$x(r)}if(r.subtreeFlags&10256)for(r=r.child;r!==null;)Lx(r),r=r.sibling}function Lx(r){switch(r.tag){case 0:case 11:case 15:Cl(r),r.flags&2048&&ba(9,r,r.return);break;case 3:Cl(r);break;case 12:Cl(r);break;case 22:var i=r.stateNode;r.memoizedState!==null&&i._visibility&2&&(r.return===null||r.return.tag!==13)?(i._visibility&=-3,Ss(r)):Cl(r);break;default:Cl(r)}}function Ss(r){var i=r.deletions;if((r.flags&16)!==0){if(i!==null)for(var l=0;l<i.length;l++){var s=i[l];Mt=s,Bx(s,r)}$x(r)}for(r=r.child;r!==null;){switch(i=r,i.tag){case 0:case 11:case 15:ba(8,i,i.return),Ss(i);break;case 22:l=i.stateNode,l._visibility&2&&(l._visibility&=-3,Ss(i));break;default:Ss(i)}r=r.sibling}}function Bx(r,i){for(;Mt!==null;){var l=Mt;switch(l.tag){case 0:case 11:case 15:ba(8,l,i);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var s=l.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:cl(l.memoizedState.cache)}if(s=l.child,s!==null)s.return=l,Mt=s;else e:for(l=r;Mt!==null;){s=Mt;var g=s.sibling,v=s.return;if(kx(s),s===l){Mt=null;break e}if(g!==null){g.return=v,Mt=g;break e}Mt=v}}}var BM={getCacheForType:function(r){var i=Yt(xt),l=i.data.get(r);return l===void 0&&(l=r(),i.data.set(r,l)),l}},UM=typeof WeakMap=="function"?WeakMap:Map,Xe=0,et=null,De=null,$e=0,Ke=0,gn=null,Sa=!1,ro=!1,zh=!1,$r=0,dt=0,Ea=0,oi=0,Ph=0,Rn=0,ao=0,Ml=null,on=null,Rh=!1,Nh=0,Es=1/0,As=null,Aa=null,Nt=0,Oa=null,io=null,oo=0,$h=0,Lh=null,Ux=null,kl=0,Bh=null;function mn(){if((Xe&2)!==0&&$e!==0)return $e&-$e;if(L.T!==null){var r=Ki;return r!==0?r:Xh()}return ny()}function Ix(){Rn===0&&(Rn=($e&536870912)===0||qe?Ci():536870912);var r=Pn.current;return r!==null&&(r.flags|=32),Rn}function vn(r,i,l){(r===et&&(Ke===2||Ke===9)||r.cancelPendingCommit!==null)&&(lo(r,0),Ta(r,$e,Rn,!1)),Vo(r,l),((Xe&2)===0||r!==et)&&(r===et&&((Xe&2)===0&&(oi|=l),dt===4&&Ta(r,$e,Rn,!1)),fr(r))}function qx(r,i,l){if((Xe&6)!==0)throw Error(a(327));var s=!l&&(i&124)===0&&(i&r.expiredLanes)===0||jn(r,i),g=s?HM(r,i):qh(r,i,!0),v=s;do{if(g===0){ro&&!s&&Ta(r,i,0,!1);break}else{if(l=r.current.alternate,v&&!IM(l)){g=qh(r,i,!1),v=!1;continue}if(g===2){if(v=i,r.errorRecoveryDisabledLanes&v)var T=0;else T=r.pendingLanes&-536870913,T=T!==0?T:T&536870912?536870912:0;if(T!==0){i=T;e:{var C=r;g=Ml;var _=C.current.memoizedState.isDehydrated;if(_&&(lo(C,T).flags|=256),T=qh(C,T,!1),T!==2){if(zh&&!_){C.errorRecoveryDisabledLanes|=v,oi|=v,g=4;break e}v=on,on=g,v!==null&&(on===null?on=v:on.push.apply(on,v))}g=T}if(v=!1,g!==2)continue}}if(g===1){lo(r,0),Ta(r,i,0,!0);break}e:{switch(s=r,v=g,v){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:Ta(s,i,Rn,!Sa);break e;case 2:on=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(g=Nh+300-ae(),10<g)){if(Ta(s,i,Rn,!Sa),ut(s,0,!0)!==0)break e;s.timeoutHandle=v1(Hx.bind(null,s,l,on,As,Rh,i,Rn,oi,ao,Sa,v,2,-0,0),g);break e}Hx(s,l,on,As,Rh,i,Rn,oi,ao,Sa,v,0,-0,0)}}break}while(!0);fr(r)}function Hx(r,i,l,s,g,v,T,C,_,I,Z,ee,q,H){if(r.timeoutHandle=-1,ee=i.subtreeFlags,(ee&8192||(ee&16785408)===16785408)&&($l={stylesheets:null,count:0,unsuspend:Sk},Nx(i),ee=Ak(),ee!==null)){r.cancelPendingCommit=ee(Zx.bind(null,r,i,v,l,s,g,T,C,_,Z,1,q,H)),Ta(r,v,T,!I);return}Zx(r,i,v,l,s,g,T,C,_)}function IM(r){for(var i=r;;){var l=i.tag;if((l===0||l===11||l===15)&&i.flags&16384&&(l=i.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var s=0;s<l.length;s++){var g=l[s],v=g.getSnapshot;g=g.value;try{if(!fn(v(),g))return!1}catch{return!1}}if(l=i.child,i.subtreeFlags&16384&&l!==null)l.return=i,i=l;else{if(i===r)break;for(;i.sibling===null;){if(i.return===null||i.return===r)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Ta(r,i,l,s){i&=~Ph,i&=~oi,r.suspendedLanes|=i,r.pingedLanes&=~i,s&&(r.warmLanes|=i),s=r.expirationTimes;for(var g=i;0<g;){var v=31-ct(g),T=1<<v;s[v]=-1,g&=~T}l!==0&&ey(r,l,i)}function Os(){return(Xe&6)===0?(_l(0),!1):!0}function Uh(){if(De!==null){if(Ke===0)var r=De.return;else r=De,Mr=ei=null,rh(r),Ji=null,wl=0,r=De;for(;r!==null;)Sx(r.alternate,r),r=r.return;De=null}}function lo(r,i){var l=r.timeoutHandle;l!==-1&&(r.timeoutHandle=-1,ik(l)),l=r.cancelPendingCommit,l!==null&&(r.cancelPendingCommit=null,l()),Uh(),et=r,De=l=Tr(r.current,null),$e=i,Ke=0,gn=null,Sa=!1,ro=jn(r,i),zh=!1,ao=Rn=Ph=oi=Ea=dt=0,on=Ml=null,Rh=!1,(i&8)!==0&&(i|=i&32);var s=r.entangledLanes;if(s!==0)for(r=r.entanglements,s&=i;0<s;){var g=31-ct(s),v=1<<g;i|=r[g],s&=~v}return $r=i,Ku(),l}function Yx(r,i){Me=null,L.H=ds,i===dl||i===ns?(i=lb(),Ke=3):i===ab?(i=lb(),Ke=4):Ke=i===ux?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,gn=i,De===null&&(dt=1,vs(r,kn(i,r.current)))}function Gx(){var r=L.H;return L.H=ds,r===null?ds:r}function Xx(){var r=L.A;return L.A=BM,r}function Ih(){dt=4,Sa||($e&4194048)!==$e&&Pn.current!==null||(ro=!0),(Ea&134217727)===0&&(oi&134217727)===0||et===null||Ta(et,$e,Rn,!1)}function qh(r,i,l){var s=Xe;Xe|=2;var g=Gx(),v=Xx();(et!==r||$e!==i)&&(As=null,lo(r,i)),i=!1;var T=dt;e:do try{if(Ke!==0&&De!==null){var C=De,_=gn;switch(Ke){case 8:Uh(),T=6;break e;case 3:case 2:case 9:case 6:Pn.current===null&&(i=!0);var I=Ke;if(Ke=0,gn=null,uo(r,C,_,I),l&&ro){T=0;break e}break;default:I=Ke,Ke=0,gn=null,uo(r,C,_,I)}}qM(),T=dt;break}catch(Z){Yx(r,Z)}while(!0);return i&&r.shellSuspendCounter++,Mr=ei=null,Xe=s,L.H=g,L.A=v,De===null&&(et=null,$e=0,Ku()),T}function qM(){for(;De!==null;)Kx(De)}function HM(r,i){var l=Xe;Xe|=2;var s=Gx(),g=Xx();et!==r||$e!==i?(As=null,Es=ae()+500,lo(r,i)):ro=jn(r,i);e:do try{if(Ke!==0&&De!==null){i=De;var v=gn;t:switch(Ke){case 1:Ke=0,gn=null,uo(r,i,v,1);break;case 2:case 9:if(ib(v)){Ke=0,gn=null,Vx(i);break}i=function(){Ke!==2&&Ke!==9||et!==r||(Ke=7),fr(r)},v.then(i,i);break e;case 3:Ke=7;break e;case 4:Ke=5;break e;case 7:ib(v)?(Ke=0,gn=null,Vx(i)):(Ke=0,gn=null,uo(r,i,v,7));break;case 5:var T=null;switch(De.tag){case 26:T=De.memoizedState;case 5:case 27:var C=De;if(!T||M1(T)){Ke=0,gn=null;var _=C.sibling;if(_!==null)De=_;else{var I=C.return;I!==null?(De=I,Ts(I)):De=null}break t}}Ke=0,gn=null,uo(r,i,v,5);break;case 6:Ke=0,gn=null,uo(r,i,v,6);break;case 8:Uh(),dt=6;break e;default:throw Error(a(462))}}YM();break}catch(Z){Yx(r,Z)}while(!0);return Mr=ei=null,L.H=s,L.A=g,Xe=l,De!==null?0:(et=null,$e=0,Ku(),dt)}function YM(){for(;De!==null&&!V();)Kx(De)}function Kx(r){var i=xx(r.alternate,r,$r);r.memoizedProps=r.pendingProps,i===null?Ts(r):De=i}function Vx(r){var i=r,l=i.alternate;switch(i.tag){case 15:case 0:i=px(l,i,i.pendingProps,i.type,void 0,$e);break;case 11:i=px(l,i,i.pendingProps,i.type.render,i.ref,$e);break;case 5:rh(i);default:Sx(l,i),i=De=Fy(i,$r),i=xx(l,i,$r)}r.memoizedProps=r.pendingProps,i===null?Ts(r):De=i}function uo(r,i,l,s){Mr=ei=null,rh(i),Ji=null,wl=0;var g=i.return;try{if(zM(r,g,i,l,$e)){dt=1,vs(r,kn(l,r.current)),De=null;return}}catch(v){if(g!==null)throw De=g,v;dt=1,vs(r,kn(l,r.current)),De=null;return}i.flags&32768?(qe||s===1?r=!0:ro||($e&536870912)!==0?r=!1:(Sa=r=!0,(s===2||s===9||s===3||s===6)&&(s=Pn.current,s!==null&&s.tag===13&&(s.flags|=16384))),Fx(i,r)):Ts(i)}function Ts(r){var i=r;do{if((i.flags&32768)!==0){Fx(i,Sa);return}r=i.return;var l=RM(i.alternate,i,$r);if(l!==null){De=l;return}if(i=i.sibling,i!==null){De=i;return}De=i=r}while(i!==null);dt===0&&(dt=5)}function Fx(r,i){do{var l=NM(r.alternate,r);if(l!==null){l.flags&=32767,De=l;return}if(l=r.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!i&&(r=r.sibling,r!==null)){De=r;return}De=r=l}while(r!==null);dt=6,De=null}function Zx(r,i,l,s,g,v,T,C,_){r.cancelPendingCommit=null;do js();while(Nt!==0);if((Xe&6)!==0)throw Error(a(327));if(i!==null){if(i===r.current)throw Error(a(177));if(v=i.lanes|i.childLanes,v|=Dd,S6(r,l,v,T,C,_),r===et&&(De=et=null,$e=0),io=i,Oa=r,oo=l,$h=v,Lh=g,Ux=s,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(r.callbackNode=null,r.callbackPriority=0,VM(de,function(){return t1(),null})):(r.callbackNode=null,r.callbackPriority=0),s=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||s){s=L.T,L.T=null,g=K.p,K.p=2,T=Xe,Xe|=4;try{$M(r,i,l)}finally{Xe=T,K.p=g,L.T=s}}Nt=1,Qx(),Wx(),Jx()}}function Qx(){if(Nt===1){Nt=0;var r=Oa,i=io,l=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||l){l=L.T,L.T=null;var s=K.p;K.p=2;var g=Xe;Xe|=4;try{zx(i,r);var v=ep,T=By(r.containerInfo),C=v.focusedElem,_=v.selectionRange;if(T!==C&&C&&C.ownerDocument&&Ly(C.ownerDocument.documentElement,C)){if(_!==null&&jd(C)){var I=_.start,Z=_.end;if(Z===void 0&&(Z=I),"selectionStart"in C)C.selectionStart=I,C.selectionEnd=Math.min(Z,C.value.length);else{var ee=C.ownerDocument||document,q=ee&&ee.defaultView||window;if(q.getSelection){var H=q.getSelection(),Ee=C.textContent.length,ye=Math.min(_.start,Ee),Qe=_.end===void 0?ye:Math.min(_.end,Ee);!H.extend&&ye>Qe&&(T=Qe,Qe=ye,ye=T);var N=$y(C,ye),P=$y(C,Qe);if(N&&P&&(H.rangeCount!==1||H.anchorNode!==N.node||H.anchorOffset!==N.offset||H.focusNode!==P.node||H.focusOffset!==P.offset)){var U=ee.createRange();U.setStart(N.node,N.offset),H.removeAllRanges(),ye>Qe?(H.addRange(U),H.extend(P.node,P.offset)):(U.setEnd(P.node,P.offset),H.addRange(U))}}}}for(ee=[],H=C;H=H.parentNode;)H.nodeType===1&&ee.push({element:H,left:H.scrollLeft,top:H.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<ee.length;C++){var W=ee[C];W.element.scrollLeft=W.left,W.element.scrollTop=W.top}}Bs=!!Jh,ep=Jh=null}finally{Xe=g,K.p=s,L.T=l}}r.current=i,Nt=2}}function Wx(){if(Nt===2){Nt=0;var r=Oa,i=io,l=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||l){l=L.T,L.T=null;var s=K.p;K.p=2;var g=Xe;Xe|=4;try{Mx(r,i.alternate,i)}finally{Xe=g,K.p=s,L.T=l}}Nt=3}}function Jx(){if(Nt===4||Nt===3){Nt=0,ne();var r=Oa,i=io,l=oo,s=Ux;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?Nt=5:(Nt=0,io=Oa=null,e1(r,r.pendingLanes));var g=r.pendingLanes;if(g===0&&(Aa=null),od(l),i=i.stateNode,_e&&typeof _e.onCommitFiberRoot=="function")try{_e.onCommitFiberRoot(xe,i,void 0,(i.current.flags&128)===128)}catch{}if(s!==null){i=L.T,g=K.p,K.p=2,L.T=null;try{for(var v=r.onRecoverableError,T=0;T<s.length;T++){var C=s[T];v(C.value,{componentStack:C.stack})}}finally{L.T=i,K.p=g}}(oo&3)!==0&&js(),fr(r),g=r.pendingLanes,(l&4194090)!==0&&(g&42)!==0?r===Bh?kl++:(kl=0,Bh=r):kl=0,_l(0)}}function e1(r,i){(r.pooledCacheLanes&=i)===0&&(i=r.pooledCache,i!=null&&(r.pooledCache=null,cl(i)))}function js(r){return Qx(),Wx(),Jx(),t1()}function t1(){if(Nt!==5)return!1;var r=Oa,i=$h;$h=0;var l=od(oo),s=L.T,g=K.p;try{K.p=32>l?32:l,L.T=null,l=Lh,Lh=null;var v=Oa,T=oo;if(Nt=0,io=Oa=null,oo=0,(Xe&6)!==0)throw Error(a(331));var C=Xe;if(Xe|=4,Lx(v.current),Rx(v,v.current,T,l),Xe=C,_l(0,!1),_e&&typeof _e.onPostCommitFiberRoot=="function")try{_e.onPostCommitFiberRoot(xe,v)}catch{}return!0}finally{K.p=g,L.T=s,e1(r,i)}}function n1(r,i,l){i=kn(l,i),i=vh(r.stateNode,i,2),r=ga(r,i,2),r!==null&&(Vo(r,2),fr(r))}function We(r,i,l){if(r.tag===3)n1(r,r,l);else for(;i!==null;){if(i.tag===3){n1(i,r,l);break}else if(i.tag===1){var s=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Aa===null||!Aa.has(s))){r=kn(l,r),l=ox(2),s=ga(i,l,2),s!==null&&(lx(l,s,i,r),Vo(s,2),fr(s));break}}i=i.return}}function Hh(r,i,l){var s=r.pingCache;if(s===null){s=r.pingCache=new UM;var g=new Set;s.set(i,g)}else g=s.get(i),g===void 0&&(g=new Set,s.set(i,g));g.has(l)||(zh=!0,g.add(l),r=GM.bind(null,r,i,l),i.then(r,r))}function GM(r,i,l){var s=r.pingCache;s!==null&&s.delete(i),r.pingedLanes|=r.suspendedLanes&l,r.warmLanes&=~l,et===r&&($e&l)===l&&(dt===4||dt===3&&($e&62914560)===$e&&300>ae()-Nh?(Xe&2)===0&&lo(r,0):Ph|=l,ao===$e&&(ao=0)),fr(r)}function r1(r,i){i===0&&(i=J0()),r=Hi(r,i),r!==null&&(Vo(r,i),fr(r))}function XM(r){var i=r.memoizedState,l=0;i!==null&&(l=i.retryLane),r1(r,l)}function KM(r,i){var l=0;switch(r.tag){case 13:var s=r.stateNode,g=r.memoizedState;g!==null&&(l=g.retryLane);break;case 19:s=r.stateNode;break;case 22:s=r.stateNode._retryCache;break;default:throw Error(a(314))}s!==null&&s.delete(i),r1(r,l)}function VM(r,i){return J(r,i)}var Cs=null,so=null,Yh=!1,Ms=!1,Gh=!1,li=0;function fr(r){r!==so&&r.next===null&&(so===null?Cs=so=r:so=so.next=r),Ms=!0,Yh||(Yh=!0,ZM())}function _l(r,i){if(!Gh&&Ms){Gh=!0;do for(var l=!1,s=Cs;s!==null;){if(r!==0){var g=s.pendingLanes;if(g===0)var v=0;else{var T=s.suspendedLanes,C=s.pingedLanes;v=(1<<31-ct(42|r)+1)-1,v&=g&~(T&~C),v=v&201326741?v&201326741|1:v?v|2:0}v!==0&&(l=!0,l1(s,v))}else v=$e,v=ut(s,s===et?v:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(v&3)===0||jn(s,v)||(l=!0,l1(s,v));s=s.next}while(l);Gh=!1}}function FM(){a1()}function a1(){Ms=Yh=!1;var r=0;li!==0&&(ak()&&(r=li),li=0);for(var i=ae(),l=null,s=Cs;s!==null;){var g=s.next,v=i1(s,i);v===0?(s.next=null,l===null?Cs=g:l.next=g,g===null&&(so=l)):(l=s,(r!==0||(v&3)!==0)&&(Ms=!0)),s=g}_l(r)}function i1(r,i){for(var l=r.suspendedLanes,s=r.pingedLanes,g=r.expirationTimes,v=r.pendingLanes&-62914561;0<v;){var T=31-ct(v),C=1<<T,_=g[T];_===-1?((C&l)===0||(C&s)!==0)&&(g[T]=rd(C,i)):_<=i&&(r.expiredLanes|=C),v&=~C}if(i=et,l=$e,l=ut(r,r===i?l:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),s=r.callbackNode,l===0||r===i&&(Ke===2||Ke===9)||r.cancelPendingCommit!==null)return s!==null&&s!==null&&G(s),r.callbackNode=null,r.callbackPriority=0;if((l&3)===0||jn(r,l)){if(i=l&-l,i===r.callbackPriority)return i;switch(s!==null&&G(s),od(l)){case 2:case 8:l=he;break;case 32:l=de;break;case 268435456:l=He;break;default:l=de}return s=o1.bind(null,r),l=J(l,s),r.callbackPriority=i,r.callbackNode=l,i}return s!==null&&s!==null&&G(s),r.callbackPriority=2,r.callbackNode=null,2}function o1(r,i){if(Nt!==0&&Nt!==5)return r.callbackNode=null,r.callbackPriority=0,null;var l=r.callbackNode;if(js()&&r.callbackNode!==l)return null;var s=$e;return s=ut(r,r===et?s:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),s===0?null:(qx(r,s,i),i1(r,ae()),r.callbackNode!=null&&r.callbackNode===l?o1.bind(null,r):null)}function l1(r,i){if(js())return null;qx(r,i,!0)}function ZM(){ok(function(){(Xe&6)!==0?J(Oe,FM):a1()})}function Xh(){return li===0&&(li=Ci()),li}function u1(r){return r==null||typeof r=="symbol"||typeof r=="boolean"?null:typeof r=="function"?r:Uu(""+r)}function s1(r,i){var l=i.ownerDocument.createElement("input");return l.name=i.name,l.value=i.value,r.id&&l.setAttribute("form",r.id),i.parentNode.insertBefore(l,i),r=new FormData(r),l.parentNode.removeChild(l),r}function QM(r,i,l,s,g){if(i==="submit"&&l&&l.stateNode===g){var v=u1((g[tn]||null).action),T=s.submitter;T&&(i=(i=T[tn]||null)?u1(i.formAction):T.getAttribute("formAction"),i!==null&&(v=i,T=null));var C=new Yu("action","action",null,s,g);r.push({event:C,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(li!==0){var _=T?s1(g,T):new FormData(g);dh(l,{pending:!0,data:_,method:g.method,action:v},null,_)}}else typeof v=="function"&&(C.preventDefault(),_=T?s1(g,T):new FormData(g),dh(l,{pending:!0,data:_,method:g.method,action:v},v,_))},currentTarget:g}]})}}for(var Kh=0;Kh<_d.length;Kh++){var Vh=_d[Kh],WM=Vh.toLowerCase(),JM=Vh[0].toUpperCase()+Vh.slice(1);Fn(WM,"on"+JM)}Fn(qy,"onAnimationEnd"),Fn(Hy,"onAnimationIteration"),Fn(Yy,"onAnimationStart"),Fn("dblclick","onDoubleClick"),Fn("focusin","onFocus"),Fn("focusout","onBlur"),Fn(mM,"onTransitionRun"),Fn(vM,"onTransitionStart"),Fn(yM,"onTransitionCancel"),Fn(Gy,"onTransitionEnd"),zi("onMouseEnter",["mouseout","mouseover"]),zi("onMouseLeave",["mouseout","mouseover"]),zi("onPointerEnter",["pointerout","pointerover"]),zi("onPointerLeave",["pointerout","pointerover"]),Ga("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ga("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ga("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ga("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ga("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ga("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Dl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ek=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Dl));function c1(r,i){i=(i&4)!==0;for(var l=0;l<r.length;l++){var s=r[l],g=s.event;s=s.listeners;e:{var v=void 0;if(i)for(var T=s.length-1;0<=T;T--){var C=s[T],_=C.instance,I=C.currentTarget;if(C=C.listener,_!==v&&g.isPropagationStopped())break e;v=C,g.currentTarget=I;try{v(g)}catch(Z){ms(Z)}g.currentTarget=null,v=_}else for(T=0;T<s.length;T++){if(C=s[T],_=C.instance,I=C.currentTarget,C=C.listener,_!==v&&g.isPropagationStopped())break e;v=C,g.currentTarget=I;try{v(g)}catch(Z){ms(Z)}g.currentTarget=null,v=_}}}}function ze(r,i){var l=i[ld];l===void 0&&(l=i[ld]=new Set);var s=r+"__bubble";l.has(s)||(f1(i,r,2,!1),l.add(s))}function Fh(r,i,l){var s=0;i&&(s|=4),f1(l,r,s,i)}var ks="_reactListening"+Math.random().toString(36).slice(2);function Zh(r){if(!r[ks]){r[ks]=!0,ay.forEach(function(l){l!=="selectionchange"&&(ek.has(l)||Fh(l,!1,r),Fh(l,!0,r))});var i=r.nodeType===9?r:r.ownerDocument;i===null||i[ks]||(i[ks]=!0,Fh("selectionchange",!1,i))}}function f1(r,i,l,s){switch(R1(i)){case 2:var g=jk;break;case 8:g=Ck;break;default:g=cp}l=g.bind(null,i,l,r),g=void 0,!yd||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(g=!0),s?g!==void 0?r.addEventListener(i,l,{capture:!0,passive:g}):r.addEventListener(i,l,!0):g!==void 0?r.addEventListener(i,l,{passive:g}):r.addEventListener(i,l,!1)}function Qh(r,i,l,s,g){var v=s;if((i&1)===0&&(i&2)===0&&s!==null)e:for(;;){if(s===null)return;var T=s.tag;if(T===3||T===4){var C=s.stateNode.containerInfo;if(C===g)break;if(T===4)for(T=s.return;T!==null;){var _=T.tag;if((_===3||_===4)&&T.stateNode.containerInfo===g)return;T=T.return}for(;C!==null;){if(T=ki(C),T===null)return;if(_=T.tag,_===5||_===6||_===26||_===27){s=v=T;continue e}C=C.parentNode}}s=s.return}yy(function(){var I=v,Z=md(l),ee=[];e:{var q=Xy.get(r);if(q!==void 0){var H=Yu,Ee=r;switch(r){case"keypress":if(qu(l)===0)break e;case"keydown":case"keyup":H=V6;break;case"focusin":Ee="focus",H=Sd;break;case"focusout":Ee="blur",H=Sd;break;case"beforeblur":case"afterblur":H=Sd;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":H=wy;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":H=N6;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":H=Q6;break;case qy:case Hy:case Yy:H=B6;break;case Gy:H=J6;break;case"scroll":case"scrollend":H=P6;break;case"wheel":H=tM;break;case"copy":case"cut":case"paste":H=I6;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":H=Ey;break;case"toggle":case"beforetoggle":H=rM}var ye=(i&4)!==0,Qe=!ye&&(r==="scroll"||r==="scrollend"),N=ye?q!==null?q+"Capture":null:q;ye=[];for(var P=I,U;P!==null;){var W=P;if(U=W.stateNode,W=W.tag,W!==5&&W!==26&&W!==27||U===null||N===null||(W=Qo(P,N),W!=null&&ye.push(zl(P,W,U))),Qe)break;P=P.return}0<ye.length&&(q=new H(q,Ee,null,l,Z),ee.push({event:q,listeners:ye}))}}if((i&7)===0){e:{if(q=r==="mouseover"||r==="pointerover",H=r==="mouseout"||r==="pointerout",q&&l!==gd&&(Ee=l.relatedTarget||l.fromElement)&&(ki(Ee)||Ee[Mi]))break e;if((H||q)&&(q=Z.window===Z?Z:(q=Z.ownerDocument)?q.defaultView||q.parentWindow:window,H?(Ee=l.relatedTarget||l.toElement,H=I,Ee=Ee?ki(Ee):null,Ee!==null&&(Qe=u(Ee),ye=Ee.tag,Ee!==Qe||ye!==5&&ye!==27&&ye!==6)&&(Ee=null)):(H=null,Ee=I),H!==Ee)){if(ye=wy,W="onMouseLeave",N="onMouseEnter",P="mouse",(r==="pointerout"||r==="pointerover")&&(ye=Ey,W="onPointerLeave",N="onPointerEnter",P="pointer"),Qe=H==null?q:Zo(H),U=Ee==null?q:Zo(Ee),q=new ye(W,P+"leave",H,l,Z),q.target=Qe,q.relatedTarget=U,W=null,ki(Z)===I&&(ye=new ye(N,P+"enter",Ee,l,Z),ye.target=U,ye.relatedTarget=Qe,W=ye),Qe=W,H&&Ee)t:{for(ye=H,N=Ee,P=0,U=ye;U;U=co(U))P++;for(U=0,W=N;W;W=co(W))U++;for(;0<P-U;)ye=co(ye),P--;for(;0<U-P;)N=co(N),U--;for(;P--;){if(ye===N||N!==null&&ye===N.alternate)break t;ye=co(ye),N=co(N)}ye=null}else ye=null;H!==null&&d1(ee,q,H,ye,!1),Ee!==null&&Qe!==null&&d1(ee,Qe,Ee,ye,!0)}}e:{if(q=I?Zo(I):window,H=q.nodeName&&q.nodeName.toLowerCase(),H==="select"||H==="input"&&q.type==="file")var fe=_y;else if(My(q))if(Dy)fe=hM;else{fe=fM;var ke=cM}else H=q.nodeName,!H||H.toLowerCase()!=="input"||q.type!=="checkbox"&&q.type!=="radio"?I&&pd(I.elementType)&&(fe=_y):fe=dM;if(fe&&(fe=fe(r,I))){ky(ee,fe,l,Z);break e}ke&&ke(r,q,I),r==="focusout"&&I&&q.type==="number"&&I.memoizedProps.value!=null&&hd(q,"number",q.value)}switch(ke=I?Zo(I):window,r){case"focusin":(My(ke)||ke.contentEditable==="true")&&(Ui=ke,Cd=I,il=null);break;case"focusout":il=Cd=Ui=null;break;case"mousedown":Md=!0;break;case"contextmenu":case"mouseup":case"dragend":Md=!1,Uy(ee,l,Z);break;case"selectionchange":if(gM)break;case"keydown":case"keyup":Uy(ee,l,Z)}var pe;if(Ad)e:{switch(r){case"compositionstart":var be="onCompositionStart";break e;case"compositionend":be="onCompositionEnd";break e;case"compositionupdate":be="onCompositionUpdate";break e}be=void 0}else Bi?jy(r,l)&&(be="onCompositionEnd"):r==="keydown"&&l.keyCode===229&&(be="onCompositionStart");be&&(Ay&&l.locale!=="ko"&&(Bi||be!=="onCompositionStart"?be==="onCompositionEnd"&&Bi&&(pe=by()):(fa=Z,bd="value"in fa?fa.value:fa.textContent,Bi=!0)),ke=_s(I,be),0<ke.length&&(be=new Sy(be,r,null,l,Z),ee.push({event:be,listeners:ke}),pe?be.data=pe:(pe=Cy(l),pe!==null&&(be.data=pe)))),(pe=iM?oM(r,l):lM(r,l))&&(be=_s(I,"onBeforeInput"),0<be.length&&(ke=new Sy("onBeforeInput","beforeinput",null,l,Z),ee.push({event:ke,listeners:be}),ke.data=pe)),QM(ee,r,I,l,Z)}c1(ee,i)})}function zl(r,i,l){return{instance:r,listener:i,currentTarget:l}}function _s(r,i){for(var l=i+"Capture",s=[];r!==null;){var g=r,v=g.stateNode;if(g=g.tag,g!==5&&g!==26&&g!==27||v===null||(g=Qo(r,l),g!=null&&s.unshift(zl(r,g,v)),g=Qo(r,i),g!=null&&s.push(zl(r,g,v))),r.tag===3)return s;r=r.return}return[]}function co(r){if(r===null)return null;do r=r.return;while(r&&r.tag!==5&&r.tag!==27);return r||null}function d1(r,i,l,s,g){for(var v=i._reactName,T=[];l!==null&&l!==s;){var C=l,_=C.alternate,I=C.stateNode;if(C=C.tag,_!==null&&_===s)break;C!==5&&C!==26&&C!==27||I===null||(_=I,g?(I=Qo(l,v),I!=null&&T.unshift(zl(l,I,_))):g||(I=Qo(l,v),I!=null&&T.push(zl(l,I,_)))),l=l.return}T.length!==0&&r.push({event:i,listeners:T})}var tk=/\r\n?/g,nk=/\u0000|\uFFFD/g;function h1(r){return(typeof r=="string"?r:""+r).replace(tk,`
`).replace(nk,"")}function p1(r,i){return i=h1(i),h1(r)===i}function Ds(){}function Ze(r,i,l,s,g,v){switch(l){case"children":typeof s=="string"?i==="body"||i==="textarea"&&s===""||Ni(r,s):(typeof s=="number"||typeof s=="bigint")&&i!=="body"&&Ni(r,""+s);break;case"className":$u(r,"class",s);break;case"tabIndex":$u(r,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":$u(r,l,s);break;case"style":my(r,s,v);break;case"data":if(i!=="object"){$u(r,"data",s);break}case"src":case"href":if(s===""&&(i!=="a"||l!=="href")){r.removeAttribute(l);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){r.removeAttribute(l);break}s=Uu(""+s),r.setAttribute(l,s);break;case"action":case"formAction":if(typeof s=="function"){r.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof v=="function"&&(l==="formAction"?(i!=="input"&&Ze(r,i,"name",g.name,g,null),Ze(r,i,"formEncType",g.formEncType,g,null),Ze(r,i,"formMethod",g.formMethod,g,null),Ze(r,i,"formTarget",g.formTarget,g,null)):(Ze(r,i,"encType",g.encType,g,null),Ze(r,i,"method",g.method,g,null),Ze(r,i,"target",g.target,g,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){r.removeAttribute(l);break}s=Uu(""+s),r.setAttribute(l,s);break;case"onClick":s!=null&&(r.onclick=Ds);break;case"onScroll":s!=null&&ze("scroll",r);break;case"onScrollEnd":s!=null&&ze("scrollend",r);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(a(61));if(l=s.__html,l!=null){if(g.children!=null)throw Error(a(60));r.innerHTML=l}}break;case"multiple":r.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":r.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){r.removeAttribute("xlink:href");break}l=Uu(""+s),r.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?r.setAttribute(l,""+s):r.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?r.setAttribute(l,""):r.removeAttribute(l);break;case"capture":case"download":s===!0?r.setAttribute(l,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?r.setAttribute(l,s):r.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?r.setAttribute(l,s):r.removeAttribute(l);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?r.removeAttribute(l):r.setAttribute(l,s);break;case"popover":ze("beforetoggle",r),ze("toggle",r),Nu(r,"popover",s);break;case"xlinkActuate":Ar(r,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":Ar(r,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":Ar(r,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":Ar(r,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":Ar(r,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":Ar(r,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":Ar(r,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":Ar(r,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":Ar(r,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Nu(r,"is",s);break;case"innerText":case"textContent":break;default:(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")&&(l=D6.get(l)||l,Nu(r,l,s))}}function Wh(r,i,l,s,g,v){switch(l){case"style":my(r,s,v);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(a(61));if(l=s.__html,l!=null){if(g.children!=null)throw Error(a(60));r.innerHTML=l}}break;case"children":typeof s=="string"?Ni(r,s):(typeof s=="number"||typeof s=="bigint")&&Ni(r,""+s);break;case"onScroll":s!=null&&ze("scroll",r);break;case"onScrollEnd":s!=null&&ze("scrollend",r);break;case"onClick":s!=null&&(r.onclick=Ds);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!iy.hasOwnProperty(l))e:{if(l[0]==="o"&&l[1]==="n"&&(g=l.endsWith("Capture"),i=l.slice(2,g?l.length-7:void 0),v=r[tn]||null,v=v!=null?v[l]:null,typeof v=="function"&&r.removeEventListener(i,v,g),typeof s=="function")){typeof v!="function"&&v!==null&&(l in r?r[l]=null:r.hasAttribute(l)&&r.removeAttribute(l)),r.addEventListener(i,s,g);break e}l in r?r[l]=s:s===!0?r.setAttribute(l,""):Nu(r,l,s)}}}function $t(r,i,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ze("error",r),ze("load",r);var s=!1,g=!1,v;for(v in l)if(l.hasOwnProperty(v)){var T=l[v];if(T!=null)switch(v){case"src":s=!0;break;case"srcSet":g=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Ze(r,i,v,T,l,null)}}g&&Ze(r,i,"srcSet",l.srcSet,l,null),s&&Ze(r,i,"src",l.src,l,null);return;case"input":ze("invalid",r);var C=v=T=g=null,_=null,I=null;for(s in l)if(l.hasOwnProperty(s)){var Z=l[s];if(Z!=null)switch(s){case"name":g=Z;break;case"type":T=Z;break;case"checked":_=Z;break;case"defaultChecked":I=Z;break;case"value":v=Z;break;case"defaultValue":C=Z;break;case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(a(137,i));break;default:Ze(r,i,s,Z,l,null)}}dy(r,v,C,_,I,T,g,!1),Lu(r);return;case"select":ze("invalid",r),s=T=v=null;for(g in l)if(l.hasOwnProperty(g)&&(C=l[g],C!=null))switch(g){case"value":v=C;break;case"defaultValue":T=C;break;case"multiple":s=C;default:Ze(r,i,g,C,l,null)}i=v,l=T,r.multiple=!!s,i!=null?Ri(r,!!s,i,!1):l!=null&&Ri(r,!!s,l,!0);return;case"textarea":ze("invalid",r),v=g=s=null;for(T in l)if(l.hasOwnProperty(T)&&(C=l[T],C!=null))switch(T){case"value":s=C;break;case"defaultValue":g=C;break;case"children":v=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(a(91));break;default:Ze(r,i,T,C,l,null)}py(r,s,g,v),Lu(r);return;case"option":for(_ in l)if(l.hasOwnProperty(_)&&(s=l[_],s!=null))switch(_){case"selected":r.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Ze(r,i,_,s,l,null)}return;case"dialog":ze("beforetoggle",r),ze("toggle",r),ze("cancel",r),ze("close",r);break;case"iframe":case"object":ze("load",r);break;case"video":case"audio":for(s=0;s<Dl.length;s++)ze(Dl[s],r);break;case"image":ze("error",r),ze("load",r);break;case"details":ze("toggle",r);break;case"embed":case"source":case"link":ze("error",r),ze("load",r);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(I in l)if(l.hasOwnProperty(I)&&(s=l[I],s!=null))switch(I){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Ze(r,i,I,s,l,null)}return;default:if(pd(i)){for(Z in l)l.hasOwnProperty(Z)&&(s=l[Z],s!==void 0&&Wh(r,i,Z,s,l,void 0));return}}for(C in l)l.hasOwnProperty(C)&&(s=l[C],s!=null&&Ze(r,i,C,s,l,null))}function rk(r,i,l,s){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var g=null,v=null,T=null,C=null,_=null,I=null,Z=null;for(H in l){var ee=l[H];if(l.hasOwnProperty(H)&&ee!=null)switch(H){case"checked":break;case"value":break;case"defaultValue":_=ee;default:s.hasOwnProperty(H)||Ze(r,i,H,null,s,ee)}}for(var q in s){var H=s[q];if(ee=l[q],s.hasOwnProperty(q)&&(H!=null||ee!=null))switch(q){case"type":v=H;break;case"name":g=H;break;case"checked":I=H;break;case"defaultChecked":Z=H;break;case"value":T=H;break;case"defaultValue":C=H;break;case"children":case"dangerouslySetInnerHTML":if(H!=null)throw Error(a(137,i));break;default:H!==ee&&Ze(r,i,q,H,s,ee)}}dd(r,T,C,_,I,Z,v,g);return;case"select":H=T=C=q=null;for(v in l)if(_=l[v],l.hasOwnProperty(v)&&_!=null)switch(v){case"value":break;case"multiple":H=_;default:s.hasOwnProperty(v)||Ze(r,i,v,null,s,_)}for(g in s)if(v=s[g],_=l[g],s.hasOwnProperty(g)&&(v!=null||_!=null))switch(g){case"value":q=v;break;case"defaultValue":C=v;break;case"multiple":T=v;default:v!==_&&Ze(r,i,g,v,s,_)}i=C,l=T,s=H,q!=null?Ri(r,!!l,q,!1):!!s!=!!l&&(i!=null?Ri(r,!!l,i,!0):Ri(r,!!l,l?[]:"",!1));return;case"textarea":H=q=null;for(C in l)if(g=l[C],l.hasOwnProperty(C)&&g!=null&&!s.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:Ze(r,i,C,null,s,g)}for(T in s)if(g=s[T],v=l[T],s.hasOwnProperty(T)&&(g!=null||v!=null))switch(T){case"value":q=g;break;case"defaultValue":H=g;break;case"children":break;case"dangerouslySetInnerHTML":if(g!=null)throw Error(a(91));break;default:g!==v&&Ze(r,i,T,g,s,v)}hy(r,q,H);return;case"option":for(var Ee in l)if(q=l[Ee],l.hasOwnProperty(Ee)&&q!=null&&!s.hasOwnProperty(Ee))switch(Ee){case"selected":r.selected=!1;break;default:Ze(r,i,Ee,null,s,q)}for(_ in s)if(q=s[_],H=l[_],s.hasOwnProperty(_)&&q!==H&&(q!=null||H!=null))switch(_){case"selected":r.selected=q&&typeof q!="function"&&typeof q!="symbol";break;default:Ze(r,i,_,q,s,H)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ye in l)q=l[ye],l.hasOwnProperty(ye)&&q!=null&&!s.hasOwnProperty(ye)&&Ze(r,i,ye,null,s,q);for(I in s)if(q=s[I],H=l[I],s.hasOwnProperty(I)&&q!==H&&(q!=null||H!=null))switch(I){case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(a(137,i));break;default:Ze(r,i,I,q,s,H)}return;default:if(pd(i)){for(var Qe in l)q=l[Qe],l.hasOwnProperty(Qe)&&q!==void 0&&!s.hasOwnProperty(Qe)&&Wh(r,i,Qe,void 0,s,q);for(Z in s)q=s[Z],H=l[Z],!s.hasOwnProperty(Z)||q===H||q===void 0&&H===void 0||Wh(r,i,Z,q,s,H);return}}for(var N in l)q=l[N],l.hasOwnProperty(N)&&q!=null&&!s.hasOwnProperty(N)&&Ze(r,i,N,null,s,q);for(ee in s)q=s[ee],H=l[ee],!s.hasOwnProperty(ee)||q===H||q==null&&H==null||Ze(r,i,ee,q,s,H)}var Jh=null,ep=null;function zs(r){return r.nodeType===9?r:r.ownerDocument}function g1(r){switch(r){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function m1(r,i){if(r===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return r===1&&i==="foreignObject"?0:r}function tp(r,i){return r==="textarea"||r==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var np=null;function ak(){var r=window.event;return r&&r.type==="popstate"?r===np?!1:(np=r,!0):(np=null,!1)}var v1=typeof setTimeout=="function"?setTimeout:void 0,ik=typeof clearTimeout=="function"?clearTimeout:void 0,y1=typeof Promise=="function"?Promise:void 0,ok=typeof queueMicrotask=="function"?queueMicrotask:typeof y1<"u"?function(r){return y1.resolve(null).then(r).catch(lk)}:v1;function lk(r){setTimeout(function(){throw r})}function ja(r){return r==="head"}function b1(r,i){var l=i,s=0,g=0;do{var v=l.nextSibling;if(r.removeChild(l),v&&v.nodeType===8)if(l=v.data,l==="/$"){if(0<s&&8>s){l=s;var T=r.ownerDocument;if(l&1&&Pl(T.documentElement),l&2&&Pl(T.body),l&4)for(l=T.head,Pl(l),T=l.firstChild;T;){var C=T.nextSibling,_=T.nodeName;T[Fo]||_==="SCRIPT"||_==="STYLE"||_==="LINK"&&T.rel.toLowerCase()==="stylesheet"||l.removeChild(T),T=C}}if(g===0){r.removeChild(v),ql(i);return}g--}else l==="$"||l==="$?"||l==="$!"?g++:s=l.charCodeAt(0)-48;else s=0;l=v}while(l);ql(i)}function rp(r){var i=r.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var l=i;switch(i=i.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":rp(l),ud(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}r.removeChild(l)}}function uk(r,i,l,s){for(;r.nodeType===1;){var g=l;if(r.nodeName.toLowerCase()!==i.toLowerCase()){if(!s&&(r.nodeName!=="INPUT"||r.type!=="hidden"))break}else if(s){if(!r[Fo])switch(i){case"meta":if(!r.hasAttribute("itemprop"))break;return r;case"link":if(v=r.getAttribute("rel"),v==="stylesheet"&&r.hasAttribute("data-precedence"))break;if(v!==g.rel||r.getAttribute("href")!==(g.href==null||g.href===""?null:g.href)||r.getAttribute("crossorigin")!==(g.crossOrigin==null?null:g.crossOrigin)||r.getAttribute("title")!==(g.title==null?null:g.title))break;return r;case"style":if(r.hasAttribute("data-precedence"))break;return r;case"script":if(v=r.getAttribute("src"),(v!==(g.src==null?null:g.src)||r.getAttribute("type")!==(g.type==null?null:g.type)||r.getAttribute("crossorigin")!==(g.crossOrigin==null?null:g.crossOrigin))&&v&&r.hasAttribute("async")&&!r.hasAttribute("itemprop"))break;return r;default:return r}}else if(i==="input"&&r.type==="hidden"){var v=g.name==null?null:""+g.name;if(g.type==="hidden"&&r.getAttribute("name")===v)return r}else return r;if(r=Qn(r.nextSibling),r===null)break}return null}function sk(r,i,l){if(i==="")return null;for(;r.nodeType!==3;)if((r.nodeType!==1||r.nodeName!=="INPUT"||r.type!=="hidden")&&!l||(r=Qn(r.nextSibling),r===null))return null;return r}function ap(r){return r.data==="$!"||r.data==="$?"&&r.ownerDocument.readyState==="complete"}function ck(r,i){var l=r.ownerDocument;if(r.data!=="$?"||l.readyState==="complete")i();else{var s=function(){i(),l.removeEventListener("DOMContentLoaded",s)};l.addEventListener("DOMContentLoaded",s),r._reactRetry=s}}function Qn(r){for(;r!=null;r=r.nextSibling){var i=r.nodeType;if(i===1||i===3)break;if(i===8){if(i=r.data,i==="$"||i==="$!"||i==="$?"||i==="F!"||i==="F")break;if(i==="/$")return null}}return r}var ip=null;function x1(r){r=r.previousSibling;for(var i=0;r;){if(r.nodeType===8){var l=r.data;if(l==="$"||l==="$!"||l==="$?"){if(i===0)return r;i--}else l==="/$"&&i++}r=r.previousSibling}return null}function w1(r,i,l){switch(i=zs(l),r){case"html":if(r=i.documentElement,!r)throw Error(a(452));return r;case"head":if(r=i.head,!r)throw Error(a(453));return r;case"body":if(r=i.body,!r)throw Error(a(454));return r;default:throw Error(a(451))}}function Pl(r){for(var i=r.attributes;i.length;)r.removeAttributeNode(i[0]);ud(r)}var Nn=new Map,S1=new Set;function Ps(r){return typeof r.getRootNode=="function"?r.getRootNode():r.nodeType===9?r:r.ownerDocument}var Lr=K.d;K.d={f:fk,r:dk,D:hk,C:pk,L:gk,m:mk,X:yk,S:vk,M:bk};function fk(){var r=Lr.f(),i=Os();return r||i}function dk(r){var i=_i(r);i!==null&&i.tag===5&&i.type==="form"?qb(i):Lr.r(r)}var fo=typeof document>"u"?null:document;function E1(r,i,l){var s=fo;if(s&&typeof i=="string"&&i){var g=Mn(i);g='link[rel="'+r+'"][href="'+g+'"]',typeof l=="string"&&(g+='[crossorigin="'+l+'"]'),S1.has(g)||(S1.add(g),r={rel:r,crossOrigin:l,href:i},s.querySelector(g)===null&&(i=s.createElement("link"),$t(i,"link",r),jt(i),s.head.appendChild(i)))}}function hk(r){Lr.D(r),E1("dns-prefetch",r,null)}function pk(r,i){Lr.C(r,i),E1("preconnect",r,i)}function gk(r,i,l){Lr.L(r,i,l);var s=fo;if(s&&r&&i){var g='link[rel="preload"][as="'+Mn(i)+'"]';i==="image"&&l&&l.imageSrcSet?(g+='[imagesrcset="'+Mn(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(g+='[imagesizes="'+Mn(l.imageSizes)+'"]')):g+='[href="'+Mn(r)+'"]';var v=g;switch(i){case"style":v=ho(r);break;case"script":v=po(r)}Nn.has(v)||(r=p({rel:"preload",href:i==="image"&&l&&l.imageSrcSet?void 0:r,as:i},l),Nn.set(v,r),s.querySelector(g)!==null||i==="style"&&s.querySelector(Rl(v))||i==="script"&&s.querySelector(Nl(v))||(i=s.createElement("link"),$t(i,"link",r),jt(i),s.head.appendChild(i)))}}function mk(r,i){Lr.m(r,i);var l=fo;if(l&&r){var s=i&&typeof i.as=="string"?i.as:"script",g='link[rel="modulepreload"][as="'+Mn(s)+'"][href="'+Mn(r)+'"]',v=g;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":v=po(r)}if(!Nn.has(v)&&(r=p({rel:"modulepreload",href:r},i),Nn.set(v,r),l.querySelector(g)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(Nl(v)))return}s=l.createElement("link"),$t(s,"link",r),jt(s),l.head.appendChild(s)}}}function vk(r,i,l){Lr.S(r,i,l);var s=fo;if(s&&r){var g=Di(s).hoistableStyles,v=ho(r);i=i||"default";var T=g.get(v);if(!T){var C={loading:0,preload:null};if(T=s.querySelector(Rl(v)))C.loading=5;else{r=p({rel:"stylesheet",href:r,"data-precedence":i},l),(l=Nn.get(v))&&op(r,l);var _=T=s.createElement("link");jt(_),$t(_,"link",r),_._p=new Promise(function(I,Z){_.onload=I,_.onerror=Z}),_.addEventListener("load",function(){C.loading|=1}),_.addEventListener("error",function(){C.loading|=2}),C.loading|=4,Rs(T,i,s)}T={type:"stylesheet",instance:T,count:1,state:C},g.set(v,T)}}}function yk(r,i){Lr.X(r,i);var l=fo;if(l&&r){var s=Di(l).hoistableScripts,g=po(r),v=s.get(g);v||(v=l.querySelector(Nl(g)),v||(r=p({src:r,async:!0},i),(i=Nn.get(g))&&lp(r,i),v=l.createElement("script"),jt(v),$t(v,"link",r),l.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},s.set(g,v))}}function bk(r,i){Lr.M(r,i);var l=fo;if(l&&r){var s=Di(l).hoistableScripts,g=po(r),v=s.get(g);v||(v=l.querySelector(Nl(g)),v||(r=p({src:r,async:!0,type:"module"},i),(i=Nn.get(g))&&lp(r,i),v=l.createElement("script"),jt(v),$t(v,"link",r),l.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},s.set(g,v))}}function A1(r,i,l,s){var g=(g=qt.current)?Ps(g):null;if(!g)throw Error(a(446));switch(r){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(i=ho(l.href),l=Di(g).hoistableStyles,s=l.get(i),s||(s={type:"style",instance:null,count:0,state:null},l.set(i,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){r=ho(l.href);var v=Di(g).hoistableStyles,T=v.get(r);if(T||(g=g.ownerDocument||g,T={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},v.set(r,T),(v=g.querySelector(Rl(r)))&&!v._p&&(T.instance=v,T.state.loading=5),Nn.has(r)||(l={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},Nn.set(r,l),v||xk(g,r,l,T.state))),i&&s===null)throw Error(a(528,""));return T}if(i&&s!==null)throw Error(a(529,""));return null;case"script":return i=l.async,l=l.src,typeof l=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=po(l),l=Di(g).hoistableScripts,s=l.get(i),s||(s={type:"script",instance:null,count:0,state:null},l.set(i,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,r))}}function ho(r){return'href="'+Mn(r)+'"'}function Rl(r){return'link[rel="stylesheet"]['+r+"]"}function O1(r){return p({},r,{"data-precedence":r.precedence,precedence:null})}function xk(r,i,l,s){r.querySelector('link[rel="preload"][as="style"]['+i+"]")?s.loading=1:(i=r.createElement("link"),s.preload=i,i.addEventListener("load",function(){return s.loading|=1}),i.addEventListener("error",function(){return s.loading|=2}),$t(i,"link",l),jt(i),r.head.appendChild(i))}function po(r){return'[src="'+Mn(r)+'"]'}function Nl(r){return"script[async]"+r}function T1(r,i,l){if(i.count++,i.instance===null)switch(i.type){case"style":var s=r.querySelector('style[data-href~="'+Mn(l.href)+'"]');if(s)return i.instance=s,jt(s),s;var g=p({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return s=(r.ownerDocument||r).createElement("style"),jt(s),$t(s,"style",g),Rs(s,l.precedence,r),i.instance=s;case"stylesheet":g=ho(l.href);var v=r.querySelector(Rl(g));if(v)return i.state.loading|=4,i.instance=v,jt(v),v;s=O1(l),(g=Nn.get(g))&&op(s,g),v=(r.ownerDocument||r).createElement("link"),jt(v);var T=v;return T._p=new Promise(function(C,_){T.onload=C,T.onerror=_}),$t(v,"link",s),i.state.loading|=4,Rs(v,l.precedence,r),i.instance=v;case"script":return v=po(l.src),(g=r.querySelector(Nl(v)))?(i.instance=g,jt(g),g):(s=l,(g=Nn.get(v))&&(s=p({},l),lp(s,g)),r=r.ownerDocument||r,g=r.createElement("script"),jt(g),$t(g,"link",s),r.head.appendChild(g),i.instance=g);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(s=i.instance,i.state.loading|=4,Rs(s,l.precedence,r));return i.instance}function Rs(r,i,l){for(var s=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),g=s.length?s[s.length-1]:null,v=g,T=0;T<s.length;T++){var C=s[T];if(C.dataset.precedence===i)v=C;else if(v!==g)break}v?v.parentNode.insertBefore(r,v.nextSibling):(i=l.nodeType===9?l.head:l,i.insertBefore(r,i.firstChild))}function op(r,i){r.crossOrigin==null&&(r.crossOrigin=i.crossOrigin),r.referrerPolicy==null&&(r.referrerPolicy=i.referrerPolicy),r.title==null&&(r.title=i.title)}function lp(r,i){r.crossOrigin==null&&(r.crossOrigin=i.crossOrigin),r.referrerPolicy==null&&(r.referrerPolicy=i.referrerPolicy),r.integrity==null&&(r.integrity=i.integrity)}var Ns=null;function j1(r,i,l){if(Ns===null){var s=new Map,g=Ns=new Map;g.set(l,s)}else g=Ns,s=g.get(l),s||(s=new Map,g.set(l,s));if(s.has(r))return s;for(s.set(r,null),l=l.getElementsByTagName(r),g=0;g<l.length;g++){var v=l[g];if(!(v[Fo]||v[Ht]||r==="link"&&v.getAttribute("rel")==="stylesheet")&&v.namespaceURI!=="http://www.w3.org/2000/svg"){var T=v.getAttribute(i)||"";T=r+T;var C=s.get(T);C?C.push(v):s.set(T,[v])}}return s}function C1(r,i,l){r=r.ownerDocument||r,r.head.insertBefore(l,i==="title"?r.querySelector("head > title"):null)}function wk(r,i,l){if(l===1||i.itemProp!=null)return!1;switch(r){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return r=i.disabled,typeof i.precedence=="string"&&r==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function M1(r){return!(r.type==="stylesheet"&&(r.state.loading&3)===0)}var $l=null;function Sk(){}function Ek(r,i,l){if($l===null)throw Error(a(475));var s=$l;if(i.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var g=ho(l.href),v=r.querySelector(Rl(g));if(v){r=v._p,r!==null&&typeof r=="object"&&typeof r.then=="function"&&(s.count++,s=$s.bind(s),r.then(s,s)),i.state.loading|=4,i.instance=v,jt(v);return}v=r.ownerDocument||r,l=O1(l),(g=Nn.get(g))&&op(l,g),v=v.createElement("link"),jt(v);var T=v;T._p=new Promise(function(C,_){T.onload=C,T.onerror=_}),$t(v,"link",l),i.instance=v}s.stylesheets===null&&(s.stylesheets=new Map),s.stylesheets.set(i,r),(r=i.state.preload)&&(i.state.loading&3)===0&&(s.count++,i=$s.bind(s),r.addEventListener("load",i),r.addEventListener("error",i))}}function Ak(){if($l===null)throw Error(a(475));var r=$l;return r.stylesheets&&r.count===0&&up(r,r.stylesheets),0<r.count?function(i){var l=setTimeout(function(){if(r.stylesheets&&up(r,r.stylesheets),r.unsuspend){var s=r.unsuspend;r.unsuspend=null,s()}},6e4);return r.unsuspend=i,function(){r.unsuspend=null,clearTimeout(l)}}:null}function $s(){if(this.count--,this.count===0){if(this.stylesheets)up(this,this.stylesheets);else if(this.unsuspend){var r=this.unsuspend;this.unsuspend=null,r()}}}var Ls=null;function up(r,i){r.stylesheets=null,r.unsuspend!==null&&(r.count++,Ls=new Map,i.forEach(Ok,r),Ls=null,$s.call(r))}function Ok(r,i){if(!(i.state.loading&4)){var l=Ls.get(r);if(l)var s=l.get(null);else{l=new Map,Ls.set(r,l);for(var g=r.querySelectorAll("link[data-precedence],style[data-precedence]"),v=0;v<g.length;v++){var T=g[v];(T.nodeName==="LINK"||T.getAttribute("media")!=="not all")&&(l.set(T.dataset.precedence,T),s=T)}s&&l.set(null,s)}g=i.instance,T=g.getAttribute("data-precedence"),v=l.get(T)||s,v===s&&l.set(null,g),l.set(T,g),this.count++,s=$s.bind(this),g.addEventListener("load",s),g.addEventListener("error",s),v?v.parentNode.insertBefore(g,v.nextSibling):(r=r.nodeType===9?r.head:r,r.insertBefore(g,r.firstChild)),i.state.loading|=4}}var Ll={$$typeof:k,Provider:null,Consumer:null,_currentValue:le,_currentValue2:le,_threadCount:0};function Tk(r,i,l,s,g,v,T,C){this.tag=1,this.containerInfo=r,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ad(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ad(0),this.hiddenUpdates=ad(null),this.identifierPrefix=s,this.onUncaughtError=g,this.onCaughtError=v,this.onRecoverableError=T,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=C,this.incompleteTransitions=new Map}function k1(r,i,l,s,g,v,T,C,_,I,Z,ee){return r=new Tk(r,i,l,T,C,_,I,ee),i=1,v===!0&&(i|=24),v=dn(3,null,null,i),r.current=v,v.stateNode=r,i=Hd(),i.refCount++,r.pooledCache=i,i.refCount++,v.memoizedState={element:s,isDehydrated:l,cache:i},Kd(v),r}function _1(r){return r?(r=Yi,r):Yi}function D1(r,i,l,s,g,v){g=_1(g),s.context===null?s.context=g:s.pendingContext=g,s=pa(i),s.payload={element:l},v=v===void 0?null:v,v!==null&&(s.callback=v),l=ga(r,s,i),l!==null&&(vn(l,r,i),pl(l,r,i))}function z1(r,i){if(r=r.memoizedState,r!==null&&r.dehydrated!==null){var l=r.retryLane;r.retryLane=l!==0&&l<i?l:i}}function sp(r,i){z1(r,i),(r=r.alternate)&&z1(r,i)}function P1(r){if(r.tag===13){var i=Hi(r,67108864);i!==null&&vn(i,r,67108864),sp(r,67108864)}}var Bs=!0;function jk(r,i,l,s){var g=L.T;L.T=null;var v=K.p;try{K.p=2,cp(r,i,l,s)}finally{K.p=v,L.T=g}}function Ck(r,i,l,s){var g=L.T;L.T=null;var v=K.p;try{K.p=8,cp(r,i,l,s)}finally{K.p=v,L.T=g}}function cp(r,i,l,s){if(Bs){var g=fp(s);if(g===null)Qh(r,i,s,Us,l),N1(r,s);else if(kk(g,r,i,l,s))s.stopPropagation();else if(N1(r,s),i&4&&-1<Mk.indexOf(r)){for(;g!==null;){var v=_i(g);if(v!==null)switch(v.tag){case 3:if(v=v.stateNode,v.current.memoizedState.isDehydrated){var T=Vn(v.pendingLanes);if(T!==0){var C=v;for(C.pendingLanes|=2,C.entangledLanes|=2;T;){var _=1<<31-ct(T);C.entanglements[1]|=_,T&=~_}fr(v),(Xe&6)===0&&(Es=ae()+500,_l(0))}}break;case 13:C=Hi(v,2),C!==null&&vn(C,v,2),Os(),sp(v,2)}if(v=fp(s),v===null&&Qh(r,i,s,Us,l),v===g)break;g=v}g!==null&&s.stopPropagation()}else Qh(r,i,s,null,l)}}function fp(r){return r=md(r),dp(r)}var Us=null;function dp(r){if(Us=null,r=ki(r),r!==null){var i=u(r);if(i===null)r=null;else{var l=i.tag;if(l===13){if(r=c(i),r!==null)return r;r=null}else if(l===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;r=null}else i!==r&&(r=null)}}return Us=r,null}function R1(r){switch(r){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(oe()){case Oe:return 2;case he:return 8;case de:case Pe:return 32;case He:return 268435456;default:return 32}default:return 32}}var hp=!1,Ca=null,Ma=null,ka=null,Bl=new Map,Ul=new Map,_a=[],Mk="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function N1(r,i){switch(r){case"focusin":case"focusout":Ca=null;break;case"dragenter":case"dragleave":Ma=null;break;case"mouseover":case"mouseout":ka=null;break;case"pointerover":case"pointerout":Bl.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ul.delete(i.pointerId)}}function Il(r,i,l,s,g,v){return r===null||r.nativeEvent!==v?(r={blockedOn:i,domEventName:l,eventSystemFlags:s,nativeEvent:v,targetContainers:[g]},i!==null&&(i=_i(i),i!==null&&P1(i)),r):(r.eventSystemFlags|=s,i=r.targetContainers,g!==null&&i.indexOf(g)===-1&&i.push(g),r)}function kk(r,i,l,s,g){switch(i){case"focusin":return Ca=Il(Ca,r,i,l,s,g),!0;case"dragenter":return Ma=Il(Ma,r,i,l,s,g),!0;case"mouseover":return ka=Il(ka,r,i,l,s,g),!0;case"pointerover":var v=g.pointerId;return Bl.set(v,Il(Bl.get(v)||null,r,i,l,s,g)),!0;case"gotpointercapture":return v=g.pointerId,Ul.set(v,Il(Ul.get(v)||null,r,i,l,s,g)),!0}return!1}function $1(r){var i=ki(r.target);if(i!==null){var l=u(i);if(l!==null){if(i=l.tag,i===13){if(i=c(l),i!==null){r.blockedOn=i,E6(r.priority,function(){if(l.tag===13){var s=mn();s=id(s);var g=Hi(l,s);g!==null&&vn(g,l,s),sp(l,s)}});return}}else if(i===3&&l.stateNode.current.memoizedState.isDehydrated){r.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}r.blockedOn=null}function Is(r){if(r.blockedOn!==null)return!1;for(var i=r.targetContainers;0<i.length;){var l=fp(r.nativeEvent);if(l===null){l=r.nativeEvent;var s=new l.constructor(l.type,l);gd=s,l.target.dispatchEvent(s),gd=null}else return i=_i(l),i!==null&&P1(i),r.blockedOn=l,!1;i.shift()}return!0}function L1(r,i,l){Is(r)&&l.delete(i)}function _k(){hp=!1,Ca!==null&&Is(Ca)&&(Ca=null),Ma!==null&&Is(Ma)&&(Ma=null),ka!==null&&Is(ka)&&(ka=null),Bl.forEach(L1),Ul.forEach(L1)}function qs(r,i){r.blockedOn===i&&(r.blockedOn=null,hp||(hp=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,_k)))}var Hs=null;function B1(r){Hs!==r&&(Hs=r,e.unstable_scheduleCallback(e.unstable_NormalPriority,function(){Hs===r&&(Hs=null);for(var i=0;i<r.length;i+=3){var l=r[i],s=r[i+1],g=r[i+2];if(typeof s!="function"){if(dp(s||l)===null)continue;break}var v=_i(l);v!==null&&(r.splice(i,3),i-=3,dh(v,{pending:!0,data:g,method:l.method,action:s},s,g))}}))}function ql(r){function i(_){return qs(_,r)}Ca!==null&&qs(Ca,r),Ma!==null&&qs(Ma,r),ka!==null&&qs(ka,r),Bl.forEach(i),Ul.forEach(i);for(var l=0;l<_a.length;l++){var s=_a[l];s.blockedOn===r&&(s.blockedOn=null)}for(;0<_a.length&&(l=_a[0],l.blockedOn===null);)$1(l),l.blockedOn===null&&_a.shift();if(l=(r.ownerDocument||r).$$reactFormReplay,l!=null)for(s=0;s<l.length;s+=3){var g=l[s],v=l[s+1],T=g[tn]||null;if(typeof v=="function")T||B1(l);else if(T){var C=null;if(v&&v.hasAttribute("formAction")){if(g=v,T=v[tn]||null)C=T.formAction;else if(dp(g)!==null)continue}else C=T.action;typeof C=="function"?l[s+1]=C:(l.splice(s,3),s-=3),B1(l)}}}function pp(r){this._internalRoot=r}Ys.prototype.render=pp.prototype.render=function(r){var i=this._internalRoot;if(i===null)throw Error(a(409));var l=i.current,s=mn();D1(l,s,r,i,null,null)},Ys.prototype.unmount=pp.prototype.unmount=function(){var r=this._internalRoot;if(r!==null){this._internalRoot=null;var i=r.containerInfo;D1(r.current,2,null,r,null,null),Os(),i[Mi]=null}};function Ys(r){this._internalRoot=r}Ys.prototype.unstable_scheduleHydration=function(r){if(r){var i=ny();r={blockedOn:null,target:r,priority:i};for(var l=0;l<_a.length&&i!==0&&i<_a[l].priority;l++);_a.splice(l,0,r),l===0&&$1(r)}};var U1=t.version;if(U1!=="19.1.1")throw Error(a(527,U1,"19.1.1"));K.findDOMNode=function(r){var i=r._reactInternals;if(i===void 0)throw typeof r.render=="function"?Error(a(188)):(r=Object.keys(r).join(","),Error(a(268,r)));return r=d(i),r=r!==null?h(r):null,r=r===null?null:r.stateNode,r};var Dk={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:L,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Gs=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Gs.isDisabled&&Gs.supportsFiber)try{xe=Gs.inject(Dk),_e=Gs}catch{}}return Gl.createRoot=function(r,i){if(!o(r))throw Error(a(299));var l=!1,s="",g=nx,v=rx,T=ax,C=null;return i!=null&&(i.unstable_strictMode===!0&&(l=!0),i.identifierPrefix!==void 0&&(s=i.identifierPrefix),i.onUncaughtError!==void 0&&(g=i.onUncaughtError),i.onCaughtError!==void 0&&(v=i.onCaughtError),i.onRecoverableError!==void 0&&(T=i.onRecoverableError),i.unstable_transitionCallbacks!==void 0&&(C=i.unstable_transitionCallbacks)),i=k1(r,1,!1,null,null,l,s,g,v,T,C,null),r[Mi]=i.current,Zh(r),new pp(i)},Gl.hydrateRoot=function(r,i,l){if(!o(r))throw Error(a(299));var s=!1,g="",v=nx,T=rx,C=ax,_=null,I=null;return l!=null&&(l.unstable_strictMode===!0&&(s=!0),l.identifierPrefix!==void 0&&(g=l.identifierPrefix),l.onUncaughtError!==void 0&&(v=l.onUncaughtError),l.onCaughtError!==void 0&&(T=l.onCaughtError),l.onRecoverableError!==void 0&&(C=l.onRecoverableError),l.unstable_transitionCallbacks!==void 0&&(_=l.unstable_transitionCallbacks),l.formState!==void 0&&(I=l.formState)),i=k1(r,1,!0,i,l??null,s,g,v,T,C,_,I),i.context=_1(null),l=i.current,s=mn(),s=id(s),g=pa(s),g.callback=null,ga(l,g,s),l=s,i.current.lanes=l,Vo(i,l),fr(i),r[Mi]=i.current,Zh(r),new Ys(i)},Gl.version="19.1.1",Gl}var J1;function s3(){if(J1)return bp.exports;J1=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch{}}return e(),bp.exports=u3(),bp.exports}var c3=s3();/**
 * react-router v7.9.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var ew="popstate";function f3(e={}){function t(a,o){let{pathname:u,search:c,hash:f}=a.location;return sm("",{pathname:u,search:c,hash:f},o.state&&o.state.usr||null,o.state&&o.state.key||"default")}function n(a,o){return typeof o=="string"?o:su(o)}return h3(t,n,null,e)}function lt(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function ar(e,t){if(!e)try{throw new Error(t)}catch{}}function d3(){return Math.random().toString(36).substring(2,10)}function tw(e,t){return{usr:e.state,key:e.key,idx:t}}function sm(e,t,n=null,a){return{pathname:typeof e=="string"?e:e.pathname,search:"",hash:"",...typeof t=="string"?Po(t):t,state:n,key:t&&t.key||a||d3()}}function su({pathname:e="/",search:t="",hash:n=""}){return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),n&&n!=="#"&&(e+=n.charAt(0)==="#"?n:"#"+n),e}function Po(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let a=e.indexOf("?");a>=0&&(t.search=e.substring(a),e=e.substring(0,a)),e&&(t.pathname=e)}return t}function h3(e,t,n,a={}){let{window:o=document.defaultView,v5Compat:u=!1}=a,c=o.history,f="POP",d=null,h=p();h==null&&(h=0,c.replaceState({...c.state,idx:h},""));function p(){return(c.state||{idx:null}).idx}function m(){f="POP";let E=p(),j=E==null?null:E-h;h=E,d&&d({action:f,location:S.location,delta:j})}function y(E,j){f="PUSH";let M=sm(S.location,E,j);h=p()+1;let k=tw(M,h),R=S.createHref(M);try{c.pushState(k,"",R)}catch(D){if(D instanceof DOMException&&D.name==="DataCloneError")throw D;o.location.assign(R)}u&&d&&d({action:f,location:S.location,delta:1})}function b(E,j){f="REPLACE";let M=sm(S.location,E,j);h=p();let k=tw(M,h),R=S.createHref(M);c.replaceState(k,"",R),u&&d&&d({action:f,location:S.location,delta:0})}function A(E){return p3(E)}let S={get action(){return f},get location(){return e(o,c)},listen(E){if(d)throw new Error("A history only accepts one active listener");return o.addEventListener(ew,m),d=E,()=>{o.removeEventListener(ew,m),d=null}},createHref(E){return t(o,E)},createURL:A,encodeLocation(E){let j=A(E);return{pathname:j.pathname,search:j.search,hash:j.hash}},push:y,replace:b,go(E){return c.go(E)}};return S}function p3(e,t=!1){let n="http://localhost";typeof window<"u"&&(n=window.location.origin!=="null"?window.location.origin:window.location.href),lt(n,"No window.location.(origin|href) available to create URL");let a=typeof e=="string"?e:su(e);return a=a.replace(/ $/,"%20"),!t&&a.startsWith("//")&&(a=n+a),new URL(a,n)}function dA(e,t,n="/"){return g3(e,t,n,!1)}function g3(e,t,n,a){let o=typeof t=="string"?Po(t):t,u=Fr(o.pathname||"/",n);if(u==null)return null;let c=hA(e);m3(c);let f=null;for(let d=0;f==null&&d<c.length;++d){let h=j3(u);f=O3(c[d],h,a)}return f}function hA(e,t=[],n=[],a="",o=!1){let u=(c,f,d=o,h)=>{let p={relativePath:h===void 0?c.path||"":h,caseSensitive:c.caseSensitive===!0,childrenIndex:f,route:c};if(p.relativePath.startsWith("/")){if(!p.relativePath.startsWith(a)&&d)return;lt(p.relativePath.startsWith(a),`Absolute route path "${p.relativePath}" nested under path "${a}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),p.relativePath=p.relativePath.slice(a.length)}let m=Xr([a,p.relativePath]),y=n.concat(p);c.children&&c.children.length>0&&(lt(c.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${m}".`),hA(c.children,t,y,m,d)),!(c.path==null&&!c.index)&&t.push({path:m,score:E3(m,c.index),routesMeta:y})};return e.forEach((c,f)=>{if(c.path===""||!c.path?.includes("?"))u(c,f);else for(let d of pA(c.path))u(c,f,!0,d)}),t}function pA(e){let t=e.split("/");if(t.length===0)return[];let[n,...a]=t,o=n.endsWith("?"),u=n.replace(/\?$/,"");if(a.length===0)return o?[u,""]:[u];let c=pA(a.join("/")),f=[];return f.push(...c.map(d=>d===""?u:[u,d].join("/"))),o&&f.push(...c),f.map(d=>e.startsWith("/")&&d===""?"/":d)}function m3(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:A3(t.routesMeta.map(a=>a.childrenIndex),n.routesMeta.map(a=>a.childrenIndex)))}var v3=/^:[\w-]+$/,y3=3,b3=2,x3=1,w3=10,S3=-2,nw=e=>e==="*";function E3(e,t){let n=e.split("/"),a=n.length;return n.some(nw)&&(a+=S3),t&&(a+=b3),n.filter(o=>!nw(o)).reduce((o,u)=>o+(v3.test(u)?y3:u===""?x3:w3),a)}function A3(e,t){return e.length===t.length&&e.slice(0,-1).every((a,o)=>a===t[o])?e[e.length-1]-t[t.length-1]:0}function O3(e,t,n=!1){let{routesMeta:a}=e,o={},u="/",c=[];for(let f=0;f<a.length;++f){let d=a[f],h=f===a.length-1,p=u==="/"?t:t.slice(u.length)||"/",m=Pc({path:d.relativePath,caseSensitive:d.caseSensitive,end:h},p),y=d.route;if(!m&&h&&n&&!a[a.length-1].route.index&&(m=Pc({path:d.relativePath,caseSensitive:d.caseSensitive,end:!1},p)),!m)return null;Object.assign(o,m.params),c.push({params:o,pathname:Xr([u,m.pathname]),pathnameBase:_3(Xr([u,m.pathnameBase])),route:y}),m.pathnameBase!=="/"&&(u=Xr([u,m.pathnameBase]))}return c}function Pc(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,a]=T3(e.path,e.caseSensitive,e.end),o=t.match(n);if(!o)return null;let u=o[0],c=u.replace(/(.)\/+$/,"$1"),f=o.slice(1);return{params:a.reduce((h,{paramName:p,isOptional:m},y)=>{if(p==="*"){let A=f[y]||"";c=u.slice(0,u.length-A.length).replace(/(.)\/+$/,"$1")}const b=f[y];return m&&!b?h[p]=void 0:h[p]=(b||"").replace(/%2F/g,"/"),h},{}),pathname:u,pathnameBase:c,pattern:e}}function T3(e,t=!1,n=!0){ar(e==="*"||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let a=[],o="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(c,f,d)=>(a.push({paramName:f,isOptional:d!=null}),d?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return e.endsWith("*")?(a.push({paramName:"*"}),o+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?o+="\\/*$":e!==""&&e!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,t?void 0:"i"),a]}function j3(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return ar(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Fr(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,a=e.charAt(n);return a&&a!=="/"?null:e.slice(n)||"/"}function C3(e,t="/"){let{pathname:n,search:a="",hash:o=""}=typeof e=="string"?Po(e):e;return{pathname:n?n.startsWith("/")?n:M3(n,t):t,search:D3(a),hash:z3(o)}}function M3(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(o=>{o===".."?n.length>1&&n.pop():o!=="."&&n.push(o)}),n.length>1?n.join("/"):"/"}function Sp(e,t,n,a){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(a)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function k3(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function uv(e){let t=k3(e);return t.map((n,a)=>a===t.length-1?n.pathname:n.pathnameBase)}function sv(e,t,n,a=!1){let o;typeof e=="string"?o=Po(e):(o={...e},lt(!o.pathname||!o.pathname.includes("?"),Sp("?","pathname","search",o)),lt(!o.pathname||!o.pathname.includes("#"),Sp("#","pathname","hash",o)),lt(!o.search||!o.search.includes("#"),Sp("#","search","hash",o)));let u=e===""||o.pathname==="",c=u?"/":o.pathname,f;if(c==null)f=n;else{let m=t.length-1;if(!a&&c.startsWith("..")){let y=c.split("/");for(;y[0]==="..";)y.shift(),m-=1;o.pathname=y.join("/")}f=m>=0?t[m]:"/"}let d=C3(o,f),h=c&&c!=="/"&&c.endsWith("/"),p=(u||c===".")&&n.endsWith("/");return!d.pathname.endsWith("/")&&(h||p)&&(d.pathname+="/"),d}var Xr=e=>e.join("/").replace(/\/\/+/g,"/"),_3=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),D3=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,z3=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function P3(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}var gA=["POST","PUT","PATCH","DELETE"];new Set(gA);var R3=["GET",...gA];new Set(R3);var Ro=x.createContext(null);Ro.displayName="DataRouter";var wf=x.createContext(null);wf.displayName="DataRouterState";x.createContext(!1);var mA=x.createContext({isTransitioning:!1});mA.displayName="ViewTransition";var N3=x.createContext(new Map);N3.displayName="Fetchers";var $3=x.createContext(null);$3.displayName="Await";var or=x.createContext(null);or.displayName="Navigation";var wu=x.createContext(null);wu.displayName="Location";var Sr=x.createContext({outlet:null,matches:[],isDataRoute:!1});Sr.displayName="Route";var cv=x.createContext(null);cv.displayName="RouteError";function L3(e,{relative:t}={}){lt(No(),"useHref() may be used only in the context of a <Router> component.");let{basename:n,navigator:a}=x.useContext(or),{hash:o,pathname:u,search:c}=Su(e,{relative:t}),f=u;return n!=="/"&&(f=u==="/"?n:Xr([n,u])),a.createHref({pathname:f,search:c,hash:o})}function No(){return x.useContext(wu)!=null}function Ua(){return lt(No(),"useLocation() may be used only in the context of a <Router> component."),x.useContext(wu).location}var vA="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function yA(e){x.useContext(or).static||x.useLayoutEffect(e)}function bA(){let{isDataRoute:e}=x.useContext(Sr);return e?Q3():B3()}function B3(){lt(No(),"useNavigate() may be used only in the context of a <Router> component.");let e=x.useContext(Ro),{basename:t,navigator:n}=x.useContext(or),{matches:a}=x.useContext(Sr),{pathname:o}=Ua(),u=JSON.stringify(uv(a)),c=x.useRef(!1);return yA(()=>{c.current=!0}),x.useCallback((d,h={})=>{if(ar(c.current,vA),!c.current)return;if(typeof d=="number"){n.go(d);return}let p=sv(d,JSON.parse(u),o,h.relative==="path");e==null&&t!=="/"&&(p.pathname=p.pathname==="/"?t:Xr([t,p.pathname])),(h.replace?n.replace:n.push)(p,h.state,h)},[t,n,u,o,e])}x.createContext(null);function Su(e,{relative:t}={}){let{matches:n}=x.useContext(Sr),{pathname:a}=Ua(),o=JSON.stringify(uv(n));return x.useMemo(()=>sv(e,JSON.parse(o),a,t==="path"),[e,o,a,t])}function U3(e,t){return xA(e,t)}function xA(e,t,n,a,o){lt(No(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=x.useContext(or),{matches:c}=x.useContext(Sr),f=c[c.length-1],d=f?f.params:{},h=f?f.pathname:"/",p=f?f.pathnameBase:"/",m=f&&f.route;{let M=m&&m.path||"";wA(h,!m||M.endsWith("*")||M.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${h}" (under <Route path="${M}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${M}"> to <Route path="${M==="/"?"*":`${M}/*`}">.`)}let y=Ua(),b;if(t){let M=typeof t=="string"?Po(t):t;lt(p==="/"||M.pathname?.startsWith(p),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${p}" but pathname "${M.pathname}" was given in the \`location\` prop.`),b=M}else b=y;let A=b.pathname||"/",S=A;if(p!=="/"){let M=p.replace(/^\//,"").split("/");S="/"+A.replace(/^\//,"").split("/").slice(M.length).join("/")}let E=dA(e,{pathname:S});ar(m||E!=null,`No routes matched location "${b.pathname}${b.search}${b.hash}" `),ar(E==null||E[E.length-1].route.element!==void 0||E[E.length-1].route.Component!==void 0||E[E.length-1].route.lazy!==void 0,`Matched leaf route at location "${b.pathname}${b.search}${b.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let j=G3(E&&E.map(M=>Object.assign({},M,{params:Object.assign({},d,M.params),pathname:Xr([p,u.encodeLocation?u.encodeLocation(M.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathname]),pathnameBase:M.pathnameBase==="/"?p:Xr([p,u.encodeLocation?u.encodeLocation(M.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathnameBase])})),c,n,a,o);return t&&j?x.createElement(wu.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...b},navigationType:"POP"}},j):j}function I3(){let e=Z3(),t=P3(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,a="rgba(200,200,200, 0.5)",o={padding:"0.5rem",backgroundColor:a},u={padding:"2px 4px",backgroundColor:a},c=null;return c=x.createElement(x.Fragment,null,x.createElement("p",null,"💿 Hey developer 👋"),x.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",x.createElement("code",{style:u},"ErrorBoundary")," or"," ",x.createElement("code",{style:u},"errorElement")," prop on your route.")),x.createElement(x.Fragment,null,x.createElement("h2",null,"Unexpected Application Error!"),x.createElement("h3",{style:{fontStyle:"italic"}},t),n?x.createElement("pre",{style:o},n):null,c)}var q3=x.createElement(I3,null),H3=class extends x.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.unstable_onError&&this.props.unstable_onError(e,t)}render(){return this.state.error!==void 0?x.createElement(Sr.Provider,{value:this.props.routeContext},x.createElement(cv.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function Y3({routeContext:e,match:t,children:n}){let a=x.useContext(Ro);return a&&a.static&&a.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=t.route.id),x.createElement(Sr.Provider,{value:e},n)}function G3(e,t=[],n=null,a=null,o=null){if(e==null){if(!n)return null;if(n.errors)e=n.matches;else if(t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let u=e,c=n?.errors;if(c!=null){let h=u.findIndex(p=>p.route.id&&c?.[p.route.id]!==void 0);lt(h>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(c).join(",")}`),u=u.slice(0,Math.min(u.length,h+1))}let f=!1,d=-1;if(n)for(let h=0;h<u.length;h++){let p=u[h];if((p.route.HydrateFallback||p.route.hydrateFallbackElement)&&(d=h),p.route.id){let{loaderData:m,errors:y}=n,b=p.route.loader&&!m.hasOwnProperty(p.route.id)&&(!y||y[p.route.id]===void 0);if(p.route.lazy||b){f=!0,d>=0?u=u.slice(0,d+1):u=[u[0]];break}}}return u.reduceRight((h,p,m)=>{let y,b=!1,A=null,S=null;n&&(y=c&&p.route.id?c[p.route.id]:void 0,A=p.route.errorElement||q3,f&&(d<0&&m===0?(wA("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),b=!0,S=null):d===m&&(b=!0,S=p.route.hydrateFallbackElement||null)));let E=t.concat(u.slice(0,m+1)),j=()=>{let M;return y?M=A:b?M=S:p.route.Component?M=x.createElement(p.route.Component,null):p.route.element?M=p.route.element:M=h,x.createElement(Y3,{match:p,routeContext:{outlet:h,matches:E,isDataRoute:n!=null},children:M})};return n&&(p.route.ErrorBoundary||p.route.errorElement||m===0)?x.createElement(H3,{location:n.location,revalidation:n.revalidation,component:A,error:y,children:j(),routeContext:{outlet:null,matches:E,isDataRoute:!0},unstable_onError:a}):j()},null)}function fv(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function X3(e){let t=x.useContext(Ro);return lt(t,fv(e)),t}function K3(e){let t=x.useContext(wf);return lt(t,fv(e)),t}function V3(e){let t=x.useContext(Sr);return lt(t,fv(e)),t}function dv(e){let t=V3(e),n=t.matches[t.matches.length-1];return lt(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function F3(){return dv("useRouteId")}function Z3(){let e=x.useContext(cv),t=K3("useRouteError"),n=dv("useRouteError");return e!==void 0?e:t.errors?.[n]}function Q3(){let{router:e}=X3("useNavigate"),t=dv("useNavigate"),n=x.useRef(!1);return yA(()=>{n.current=!0}),x.useCallback(async(o,u={})=>{ar(n.current,vA),n.current&&(typeof o=="number"?e.navigate(o):await e.navigate(o,{fromRouteId:t,...u}))},[e,t])}var rw={};function wA(e,t,n){!t&&!rw[e]&&(rw[e]=!0,ar(!1,n))}x.memo(W3);function W3({routes:e,future:t,state:n,unstable_onError:a}){return xA(e,void 0,n,a,t)}function J3({to:e,replace:t,state:n,relative:a}){lt(No(),"<Navigate> may be used only in the context of a <Router> component.");let{static:o}=x.useContext(or);ar(!o,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:u}=x.useContext(Sr),{pathname:c}=Ua(),f=bA(),d=sv(e,uv(u),c,a==="path"),h=JSON.stringify(d);return x.useEffect(()=>{f(JSON.parse(h),{replace:t,state:n,relative:a})},[f,h,a,t,n]),null}function cm(e){lt(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function e4({basename:e="/",children:t=null,location:n,navigationType:a="POP",navigator:o,static:u=!1}){lt(!No(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let c=e.replace(/^\/*/,"/"),f=x.useMemo(()=>({basename:c,navigator:o,static:u,future:{}}),[c,o,u]);typeof n=="string"&&(n=Po(n));let{pathname:d="/",search:h="",hash:p="",state:m=null,key:y="default"}=n,b=x.useMemo(()=>{let A=Fr(d,c);return A==null?null:{location:{pathname:A,search:h,hash:p,state:m,key:y},navigationType:a}},[c,d,h,p,m,y,a]);return ar(b!=null,`<Router basename="${c}"> is not able to match the URL "${d}${h}${p}" because it does not start with the basename, so the <Router> won't render anything.`),b==null?null:x.createElement(or.Provider,{value:f},x.createElement(wu.Provider,{children:t,value:b}))}function t4({children:e,location:t}){return U3(fm(e),t)}function fm(e,t=[]){let n=[];return x.Children.forEach(e,(a,o)=>{if(!x.isValidElement(a))return;let u=[...t,o];if(a.type===x.Fragment){n.push.apply(n,fm(a.props.children,u));return}lt(a.type===cm,`[${typeof a.type=="string"?a.type:a.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),lt(!a.props.index||!a.props.children,"An index route cannot have child routes.");let c={id:a.props.id||u.join("-"),caseSensitive:a.props.caseSensitive,element:a.props.element,Component:a.props.Component,index:a.props.index,path:a.props.path,middleware:a.props.middleware,loader:a.props.loader,action:a.props.action,hydrateFallbackElement:a.props.hydrateFallbackElement,HydrateFallback:a.props.HydrateFallback,errorElement:a.props.errorElement,ErrorBoundary:a.props.ErrorBoundary,hasErrorBoundary:a.props.hasErrorBoundary===!0||a.props.ErrorBoundary!=null||a.props.errorElement!=null,shouldRevalidate:a.props.shouldRevalidate,handle:a.props.handle,lazy:a.props.lazy};a.props.children&&(c.children=fm(a.props.children,u)),n.push(c)}),n}var jc="get",Cc="application/x-www-form-urlencoded";function Sf(e){return e!=null&&typeof e.tagName=="string"}function n4(e){return Sf(e)&&e.tagName.toLowerCase()==="button"}function r4(e){return Sf(e)&&e.tagName.toLowerCase()==="form"}function a4(e){return Sf(e)&&e.tagName.toLowerCase()==="input"}function i4(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function o4(e,t){return e.button===0&&(!t||t==="_self")&&!i4(e)}var Zs=null;function l4(){if(Zs===null)try{new FormData(document.createElement("form"),0),Zs=!1}catch{Zs=!0}return Zs}var u4=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Ep(e){return e!=null&&!u4.has(e)?(ar(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Cc}"`),null):e}function s4(e,t){let n,a,o,u,c;if(r4(e)){let f=e.getAttribute("action");a=f?Fr(f,t):null,n=e.getAttribute("method")||jc,o=Ep(e.getAttribute("enctype"))||Cc,u=new FormData(e)}else if(n4(e)||a4(e)&&(e.type==="submit"||e.type==="image")){let f=e.form;if(f==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let d=e.getAttribute("formaction")||f.getAttribute("action");if(a=d?Fr(d,t):null,n=e.getAttribute("formmethod")||f.getAttribute("method")||jc,o=Ep(e.getAttribute("formenctype"))||Ep(f.getAttribute("enctype"))||Cc,u=new FormData(f,e),!l4()){let{name:h,type:p,value:m}=e;if(p==="image"){let y=h?`${h}.`:"";u.append(`${y}x`,"0"),u.append(`${y}y`,"0")}else h&&u.append(h,m)}}else{if(Sf(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');n=jc,a=null,o=Cc,c=e}return u&&o==="text/plain"&&(c=u,u=void 0),{action:a,method:n.toLowerCase(),encType:o,formData:u,body:c}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function hv(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function c4(e,t,n){let a=typeof e=="string"?new URL(e,typeof window>"u"?"server://singlefetch/":window.location.origin):e;return a.pathname==="/"?a.pathname=`_root.${n}`:t&&Fr(a.pathname,t)==="/"?a.pathname=`${t.replace(/\/$/,"")}/_root.${n}`:a.pathname=`${a.pathname.replace(/\/$/,"")}.${n}`,a}async function f4(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch{return window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function d4(e){return e==null?!1:e.href==null?e.rel==="preload"&&typeof e.imageSrcSet=="string"&&typeof e.imageSizes=="string":typeof e.rel=="string"&&typeof e.href=="string"}async function h4(e,t,n){let a=await Promise.all(e.map(async o=>{let u=t.routes[o.route.id];if(u){let c=await f4(u,n);return c.links?c.links():[]}return[]}));return v4(a.flat(1).filter(d4).filter(o=>o.rel==="stylesheet"||o.rel==="preload").map(o=>o.rel==="stylesheet"?{...o,rel:"prefetch",as:"style"}:{...o,rel:"prefetch"}))}function aw(e,t,n,a,o,u){let c=(d,h)=>n[h]?d.route.id!==n[h].route.id:!0,f=(d,h)=>n[h].pathname!==d.pathname||n[h].route.path?.endsWith("*")&&n[h].params["*"]!==d.params["*"];return u==="assets"?t.filter((d,h)=>c(d,h)||f(d,h)):u==="data"?t.filter((d,h)=>{let p=a.routes[d.route.id];if(!p||!p.hasLoader)return!1;if(c(d,h)||f(d,h))return!0;if(d.route.shouldRevalidate){let m=d.route.shouldRevalidate({currentUrl:new URL(o.pathname+o.search+o.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:d.params,defaultShouldRevalidate:!0});if(typeof m=="boolean")return m}return!0}):[]}function p4(e,t,{includeHydrateFallback:n}={}){return g4(e.map(a=>{let o=t.routes[a.route.id];if(!o)return[];let u=[o.module];return o.clientActionModule&&(u=u.concat(o.clientActionModule)),o.clientLoaderModule&&(u=u.concat(o.clientLoaderModule)),n&&o.hydrateFallbackModule&&(u=u.concat(o.hydrateFallbackModule)),o.imports&&(u=u.concat(o.imports)),u}).flat(1))}function g4(e){return[...new Set(e)]}function m4(e){let t={},n=Object.keys(e).sort();for(let a of n)t[a]=e[a];return t}function v4(e,t){let n=new Set;return new Set(t),e.reduce((a,o)=>{let u=JSON.stringify(m4(o));return n.has(u)||(n.add(u),a.push({key:u,link:o})),a},[])}function SA(){let e=x.useContext(Ro);return hv(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}function y4(){let e=x.useContext(wf);return hv(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}var pv=x.createContext(void 0);pv.displayName="FrameworkContext";function EA(){let e=x.useContext(pv);return hv(e,"You must render this element inside a <HydratedRouter> element"),e}function b4(e,t){let n=x.useContext(pv),[a,o]=x.useState(!1),[u,c]=x.useState(!1),{onFocus:f,onBlur:d,onMouseEnter:h,onMouseLeave:p,onTouchStart:m}=t,y=x.useRef(null);x.useEffect(()=>{if(e==="render"&&c(!0),e==="viewport"){let S=j=>{j.forEach(M=>{c(M.isIntersecting)})},E=new IntersectionObserver(S,{threshold:.5});return y.current&&E.observe(y.current),()=>{E.disconnect()}}},[e]),x.useEffect(()=>{if(a){let S=setTimeout(()=>{c(!0)},100);return()=>{clearTimeout(S)}}},[a]);let b=()=>{o(!0)},A=()=>{o(!1),c(!1)};return n?e!=="intent"?[u,y,{}]:[u,y,{onFocus:Xl(f,b),onBlur:Xl(d,A),onMouseEnter:Xl(h,b),onMouseLeave:Xl(p,A),onTouchStart:Xl(m,b)}]:[!1,y,{}]}function Xl(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function x4({page:e,...t}){let{router:n}=SA(),a=x.useMemo(()=>dA(n.routes,e,n.basename),[n.routes,e,n.basename]);return a?x.createElement(S4,{page:e,matches:a,...t}):null}function w4(e){let{manifest:t,routeModules:n}=EA(),[a,o]=x.useState([]);return x.useEffect(()=>{let u=!1;return h4(e,t,n).then(c=>{u||o(c)}),()=>{u=!0}},[e,t,n]),a}function S4({page:e,matches:t,...n}){let a=Ua(),{manifest:o,routeModules:u}=EA(),{basename:c}=SA(),{loaderData:f,matches:d}=y4(),h=x.useMemo(()=>aw(e,t,d,o,a,"data"),[e,t,d,o,a]),p=x.useMemo(()=>aw(e,t,d,o,a,"assets"),[e,t,d,o,a]),m=x.useMemo(()=>{if(e===a.pathname+a.search+a.hash)return[];let A=new Set,S=!1;if(t.forEach(j=>{let M=o.routes[j.route.id];!M||!M.hasLoader||(!h.some(k=>k.route.id===j.route.id)&&j.route.id in f&&u[j.route.id]?.shouldRevalidate||M.hasClientLoader?S=!0:A.add(j.route.id))}),A.size===0)return[];let E=c4(e,c,"data");return S&&A.size>0&&E.searchParams.set("_routes",t.filter(j=>A.has(j.route.id)).map(j=>j.route.id).join(",")),[E.pathname+E.search]},[c,f,a,o,h,t,e,u]),y=x.useMemo(()=>p4(p,o),[p,o]),b=w4(p);return x.createElement(x.Fragment,null,m.map(A=>x.createElement("link",{key:A,rel:"prefetch",as:"fetch",href:A,...n})),y.map(A=>x.createElement("link",{key:A,rel:"modulepreload",href:A,...n})),b.map(({key:A,link:S})=>x.createElement("link",{key:A,nonce:n.nonce,...S})))}function E4(...e){return t=>{e.forEach(n=>{typeof n=="function"?n(t):n!=null&&(n.current=t)})}}var AA=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{AA&&(window.__reactRouterVersion="7.9.4")}catch{}function A4({basename:e,children:t,window:n}){let a=x.useRef();a.current==null&&(a.current=f3({window:n,v5Compat:!0}));let o=a.current,[u,c]=x.useState({action:o.action,location:o.location}),f=x.useCallback(d=>{x.startTransition(()=>c(d))},[c]);return x.useLayoutEffect(()=>o.listen(f),[o,f]),x.createElement(e4,{basename:e,children:t,location:u.location,navigationType:u.action,navigator:o})}var OA=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,TA=x.forwardRef(function({onClick:t,discover:n="render",prefetch:a="none",relative:o,reloadDocument:u,replace:c,state:f,target:d,to:h,preventScrollReset:p,viewTransition:m,...y},b){let{basename:A}=x.useContext(or),S=typeof h=="string"&&OA.test(h),E,j=!1;if(typeof h=="string"&&S&&(E=h,AA))try{let F=new URL(window.location.href),ie=h.startsWith("//")?new URL(F.protocol+h):new URL(h),Q=Fr(ie.pathname,A);ie.origin===F.origin&&Q!=null?h=Q+ie.search+ie.hash:j=!0}catch{ar(!1,`<Link to="${h}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let M=L3(h,{relative:o}),[k,R,D]=b4(a,y),$=C4(h,{replace:c,state:f,target:d,preventScrollReset:p,relative:o,viewTransition:m});function B(F){t&&t(F),F.defaultPrevented||$(F)}let Y=x.createElement("a",{...y,...D,href:E||M,onClick:j||u?t:B,ref:E4(b,R),target:d,"data-discover":!S&&n==="render"?"true":void 0});return k&&!S?x.createElement(x.Fragment,null,Y,x.createElement(x4,{page:M})):Y});TA.displayName="Link";var O4=x.forwardRef(function({"aria-current":t="page",caseSensitive:n=!1,className:a="",end:o=!1,style:u,to:c,viewTransition:f,children:d,...h},p){let m=Su(c,{relative:h.relative}),y=Ua(),b=x.useContext(wf),{navigator:A,basename:S}=x.useContext(or),E=b!=null&&z4(m)&&f===!0,j=A.encodeLocation?A.encodeLocation(m).pathname:m.pathname,M=y.pathname,k=b&&b.navigation&&b.navigation.location?b.navigation.location.pathname:null;n||(M=M.toLowerCase(),k=k?k.toLowerCase():null,j=j.toLowerCase()),k&&S&&(k=Fr(k,S)||k);const R=j!=="/"&&j.endsWith("/")?j.length-1:j.length;let D=M===j||!o&&M.startsWith(j)&&M.charAt(R)==="/",$=k!=null&&(k===j||!o&&k.startsWith(j)&&k.charAt(j.length)==="/"),B={isActive:D,isPending:$,isTransitioning:E},Y=D?t:void 0,F;typeof a=="function"?F=a(B):F=[a,D?"active":null,$?"pending":null,E?"transitioning":null].filter(Boolean).join(" ");let ie=typeof u=="function"?u(B):u;return x.createElement(TA,{...h,"aria-current":Y,className:F,ref:p,style:ie,to:c,viewTransition:f},typeof d=="function"?d(B):d)});O4.displayName="NavLink";var T4=x.forwardRef(({discover:e="render",fetcherKey:t,navigate:n,reloadDocument:a,replace:o,state:u,method:c=jc,action:f,onSubmit:d,relative:h,preventScrollReset:p,viewTransition:m,...y},b)=>{let A=_4(),S=D4(f,{relative:h}),E=c.toLowerCase()==="get"?"get":"post",j=typeof f=="string"&&OA.test(f),M=k=>{if(d&&d(k),k.defaultPrevented)return;k.preventDefault();let R=k.nativeEvent.submitter,D=R?.getAttribute("formmethod")||c;A(R||k.currentTarget,{fetcherKey:t,method:D,navigate:n,replace:o,state:u,relative:h,preventScrollReset:p,viewTransition:m})};return x.createElement("form",{ref:b,method:E,action:S,onSubmit:a?d:M,...y,"data-discover":!j&&e==="render"?"true":void 0})});T4.displayName="Form";function j4(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function jA(e){let t=x.useContext(Ro);return lt(t,j4(e)),t}function C4(e,{target:t,replace:n,state:a,preventScrollReset:o,relative:u,viewTransition:c}={}){let f=bA(),d=Ua(),h=Su(e,{relative:u});return x.useCallback(p=>{if(o4(p,t)){p.preventDefault();let m=n!==void 0?n:su(d)===su(h);f(e,{replace:m,state:a,preventScrollReset:o,relative:u,viewTransition:c})}},[d,f,h,n,a,t,e,o,u,c])}var M4=0,k4=()=>`__${String(++M4)}__`;function _4(){let{router:e}=jA("useSubmit"),{basename:t}=x.useContext(or),n=F3();return x.useCallback(async(a,o={})=>{let{action:u,method:c,encType:f,formData:d,body:h}=s4(a,t);if(o.navigate===!1){let p=o.fetcherKey||k4();await e.fetch(p,n,o.action||u,{preventScrollReset:o.preventScrollReset,formData:d,body:h,formMethod:o.method||c,formEncType:o.encType||f,flushSync:o.flushSync})}else await e.navigate(o.action||u,{preventScrollReset:o.preventScrollReset,formData:d,body:h,formMethod:o.method||c,formEncType:o.encType||f,replace:o.replace,state:o.state,fromRouteId:n,flushSync:o.flushSync,viewTransition:o.viewTransition})},[e,t,n])}function D4(e,{relative:t}={}){let{basename:n}=x.useContext(or),a=x.useContext(Sr);lt(a,"useFormAction must be used inside a RouteContext");let[o]=a.matches.slice(-1),u={...Su(e||".",{relative:t})},c=Ua();if(e==null){u.search=c.search;let f=new URLSearchParams(u.search),d=f.getAll("index");if(d.some(p=>p==="")){f.delete("index"),d.filter(m=>m).forEach(m=>f.append("index",m));let p=f.toString();u.search=p?`?${p}`:""}}return(!e||e===".")&&o.route.index&&(u.search=u.search?u.search.replace(/^\?/,"?index&"):"?index"),n!=="/"&&(u.pathname=u.pathname==="/"?n:Xr([n,u.pathname])),su(u)}function z4(e,{relative:t}={}){let n=x.useContext(mA);lt(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:a}=jA("useViewTransitionState"),o=Su(e,{relative:t});if(!n.isTransitioning)return!1;let u=Fr(n.currentLocation.pathname,a)||n.currentLocation.pathname,c=Fr(n.nextLocation.pathname,a)||n.nextLocation.pathname;return Pc(o.pathname,c)!=null||Pc(o.pathname,u)!=null}var P4=sA();const iw=1.1,go={markerRadius:6,markerStroke:2,scoreFont:10,scoreStroke:.5,ringNumberFont:14,centerXFont:12};function R4({width:e,height:t,expansionFactor:n,arrows:a,arrowMargin:o}){const u=e*n,c=t*n,f=u/2,d=c/2;let h=e*iw/2,p=t*iw/2;for(const m of a)h=Math.max(h,Math.abs(m.x-f)+o),p=Math.max(p,Math.abs(m.y-d)+o);return h=Math.min(h,u/2),p=Math.min(p,c/2),{x:f-h,y:d-p,width:2*h,height:2*p}}function N4(e,t){return!e||e.width<=0||e.height<=0?null:Math.min(e.width/t.width,e.height/t.height)}const $4=O.div`
  background: #f8f9fa;
  padding: 0;
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
`,L4=O.svg`
  display: block;
  cursor: crosshair;
  user-select: none;
  border: none;
  background: #f8f9fa;
  width: 100%;
  height: 100%;
`,Kl=O.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`,B4=O.circle`
  stroke: ${e=>e.$isX?"#ff0000":"#ff6b6b"};
  fill: ${e=>e.$isX?"#ff0000":"#ff6b6b"};
  opacity: 0.9;
`,U4=O.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  fill: white;
  stroke: #000000;
  pointer-events: none;
  user-select: none;
`,I4=O.circle`
  fill: none;
  stroke: ${Oo.RING_LINE};
  pointer-events: none;
`,q4=({size:e,arrows:t,onTargetClick:n,width:a=300,height:o=300,showNumbers:u=!0,expansionFactor:c=1.5,"data-testid":f})=>{const d=ou[e],h=a*c,p=o*c,m=h/2,y=p/2,b=a/d.totalDiameter,A=t.map(B=>{const Y=lm(B.x,B.y,a,o,e);return{arrow:B,x:Y.x+(h-a)/2,y:Y.y+(p-o)/2}}),S=R4({width:a,height:o,expansionFactor:c,arrows:A,arrowMargin:a*.03}),E=[S.x,S.y,S.width,S.height].join(" "),j=x.useRef(null),[M,k]=x.useState(null);x.useLayoutEffect(()=>{const B=j.current;if(!B)return;const Y=()=>{const ie=B.getBoundingClientRect();k(Q=>Q&&Q.width===ie.width&&Q.height===ie.height?Q:{width:ie.width,height:ie.height})};if(Y(),typeof ResizeObserver>"u")return window.addEventListener("resize",Y),()=>window.removeEventListener("resize",Y);const F=new ResizeObserver(Y);return F.observe(B),()=>F.disconnect()},[]);const R=1/(N4(M,S)??1),D=B=>{const Y=B.currentTarget,F=Y.getScreenCTM();if(!F)return;const ie=Y.createSVGPoint();ie.x=B.clientX,ie.y=B.clientY;const{x:Q,y:re}=ie.matrixTransform(F.inverse());!Number.isFinite(Q)||!Number.isFinite(re)||Q<0||re<0||Q>h||re>p||n(Q,re)},$=[...d.rings].sort((B,Y)=>Y.outerRadius-B.outerRadius);return w.jsx($4,{"data-testid":f,children:w.jsxs(L4,{ref:j,viewBox:E,onClick:D,children:[w.jsx("circle",{cx:m,cy:y,r:d.totalDiameter/2*b,fill:"#ffffff"}),$.map(B=>w.jsx("g",{children:w.jsx("circle",{cx:m,cy:y,r:B.outerRadius*b,fill:B.color,stroke:Oo.RING_LINE,strokeWidth:(B.ring%2===1?2:1)*R})},B.ring)),w.jsx(I4,{cx:m,cy:y,r:d.xRingRadius*b,strokeWidth:R,strokeDasharray:`${3*R}, ${3*R}`}),u&&d.rings.map(B=>{const Y=(B.innerRadius+B.outerRadius)/2*b,F=B.color===Oo.WHITE?"#000000":"#ffffff",ie=Math.min(go.ringNumberFont*R,(B.outerRadius-B.innerRadius)*b*.9);return w.jsxs("g",{children:[w.jsx(Kl,{x:m,y:y-Y,fontSize:ie,fill:F,"data-ring-number":"true",children:B.score}),w.jsx(Kl,{x:m,y:y+Y,fontSize:ie,fill:F,"data-ring-number":"true",children:B.score}),w.jsx(Kl,{x:m-Y,y,fontSize:ie,fill:F,"data-ring-number":"true",children:B.score}),w.jsx(Kl,{x:m+Y,y,fontSize:ie,fill:F,"data-ring-number":"true",children:B.score})]},`text-${B.ring}`)}),w.jsx(Kl,{x:m,y,fontSize:go.centerXFont*R,fill:"#000000",fontWeight:"bold",children:"X"}),A.map(({arrow:B,x:Y,y:F})=>w.jsxs("g",{"data-arrow":"true",children:[w.jsx(B4,{cx:Y,cy:F,r:go.markerRadius*R,strokeWidth:go.markerStroke*R,$isX:B.isX,"data-arrow":"true"}),w.jsx(U4,{x:Y,y:F,fontSize:go.scoreFont*R,strokeWidth:go.scoreStroke*R,children:B.isX?"X":B.score})]},B.id))]})})},H4=O.div`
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
`,Y4=O.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  text-align: center;
`,G4=O.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: 8px;
  margin-bottom: 0;
`,mo=O.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`,vo=O.div`
  font-size: 10px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 2px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,yo=O.div`
  font-size: ${e=>{switch(e.$size){case"small":return"12px";case"large":return"20px";default:return"16px"}}};
  font-weight: 700;
  color: ${e=>e.$color||"#1f2937"};
  line-height: 1.2;
`,X4=({session:e})=>w.jsxs(H4,{children:[w.jsx(Y4,{children:"Session Statistics"}),w.jsxs(G4,{children:[w.jsxs(mo,{children:[w.jsx(vo,{children:"Total Score"}),w.jsx(yo,{$color:"#1f2937","data-testid":"current-score",children:e.totalScore})]}),w.jsxs(mo,{children:[w.jsx(vo,{children:"Average"}),w.jsx(yo,{$color:"#10b981",children:e.average.toFixed(1)})]}),w.jsxs(mo,{children:[w.jsx(vo,{children:"X-Count"}),w.jsx(yo,{$color:"#ef4444",children:e.xCount})]}),w.jsxs(mo,{children:[w.jsx(vo,{children:"10-Count"}),w.jsx(yo,{$color:"#3b82f6",children:e.tenCount})]}),w.jsxs(mo,{children:[w.jsx(vo,{children:"Arrows"}),w.jsx(yo,{children:e.arrowCount})]}),w.jsxs(mo,{children:[w.jsx(vo,{children:"Ends"}),w.jsx(yo,{children:e.ends.length})]})]})]}),K4=cA.bowType,V4=um.find(e=>e.label==="18m")||um[1],F4=cA.targetSize,Ap={defaultBowType:K4,defaultDistance:V4,defaultTargetSize:F4},Z4=xf.displayName.minLength,wo=xf.displayName.maxLength,Q4=xf.displayName.pattern,Qs={displayName:xf.displayName.messages},CA=x.createContext(void 0);function gv(){const e=x.useContext(CA);if(e===void 0)throw new Error("useAppInit must be used within AppInitializationProvider");return e}function ow(e){const t={};if(e.displayName!==void 0){const n=e.displayName.trim();n.length>0?n.length<Z4?t.displayName=Qs.displayName.tooShort:n.length>wo?t.displayName=Qs.displayName.tooLong:Q4.test(n)||(t.displayName=Qs.displayName.invalid):e.displayName.length>wo&&(t.displayName=Qs.displayName.tooLong)}return t}function Ef(){const{profile:e,isLoading:t,refreshProfile:n}=gv(),[a,o]=x.useState({}),u=x.useCallback(d=>ow({displayName:d}).displayName||null,[]),c=x.useCallback(async d=>{const h=ow(d);if(o(h),Object.keys(h).length>0)return!1;try{const p={displayName:d.displayName.trim(),defaultBowType:d.defaultBowType,defaultDistance:d.defaultDistance,defaultTargetSize:d.defaultTargetSize};return await pr.createOrUpdateProfile(p),await n(),o({}),setTimeout(async()=>{try{const m=await pr.getProfile();if(m){const y={...m,createdAt:m.createdAt||Date.now(),updatedAt:m.updatedAt||Date.now()};window.dispatchEvent(new CustomEvent("profileUpdated",{detail:{profile:y}}))}}catch{}},100),!0}catch{return!1}},[n]),f=x.useCallback(async()=>{try{o({})}catch{}},[]);return{profile:e,isLoading:t,validationErrors:a,hasProfile:e!==null,saveProfile:c,validateDisplayName:u,clearProfile:f}}function Af(){const{profile:e}=Ef();return{defaultBowType:e?.defaultBowType||Ap.defaultBowType,defaultDistance:e?.defaultDistance||Ap.defaultDistance,defaultTargetSize:e?.defaultTargetSize||Ap.defaultTargetSize,profileUpdatedAt:e?.updatedAt||0}}function Br(e){return`/archery/${e.replace(/^\//,"")}`}const lw={compound:{type:"compound",displayName:"Compound",iconPath:Br("/images/bow/ic_bow_compound_black_24dp.svg"),isCompetitionBow:!0},recurve:{type:"recurve",displayName:"Recurve",iconPath:Br("/images/bow/ic_bow_recurve_black_24dp.svg"),isCompetitionBow:!0},barebow:{type:"barebow",displayName:"Barebow",iconPath:Br("/images/bow/ic_bow_bare_black_24dp.svg"),isCompetitionBow:!0},longbow:{type:"longbow",displayName:"Longbow",iconPath:Br("/images/bow/ic_bow_long_black_24dp.svg"),isCompetitionBow:!1},horse:{type:"horse",displayName:"Horse",iconPath:Br("/images/bow/ic_bow_horse_black_24dp.svg"),isCompetitionBow:!1},yumi:{type:"yumi",displayName:"Yumi",iconPath:Br("/images/bow/ic_bow_yumi_black_24dp.svg"),isCompetitionBow:!1}};function mv(e,t){const{defaultBowType:n}=Af(),[a,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const h=p=>{const m=p.detail.profile;o(m.defaultBowType)};return window.addEventListener("profileUpdated",h),()=>window.removeEventListener("profileUpdated",h)},[]);const u=e?.arrows&&e.arrows.length>0&&e.bowType?e.bowType:a,c=Object.values(lw),f=x.useCallback(h=>{o(h),t?.(h)},[t]),d=lw[u];return{selectedBowType:u,selectedBowTypeConfig:d,availableBowTypes:c,selectBowType:f}}const uw=O.div`
  width: ${e=>e.$size}px;
  height: ${e=>e.$size}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,W4=O.img`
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
`,J4=O.div`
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
`,vv=({iconPath:e,alt:t,size:n=24,className:a})=>{const[o,u]=x.useState("loading"),c=()=>{u("loaded")},f=()=>{u("error")},d=t.charAt(0).toUpperCase();return o==="error"?w.jsx(uw,{$size:n,className:a,children:w.jsx(J4,{$size:n,title:t,children:d})}):w.jsx(uw,{$size:n,className:a,children:w.jsx(W4,{src:e,alt:t,$size:n,className:o,onLoad:c,onError:f})})},e_=O.div`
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
`,t_=O.div`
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
`,n_=O.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,r_=O.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,a_=O.div`
  padding: 20px 24px 24px;
`,i_=O.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,o_=O.button`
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
`,l_=O.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,u_=O.button`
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
`,MA=({isOpen:e,selectedBowType:t,availableBowTypes:n,onSelect:a,onClose:o})=>{const u=x.useRef(null),c=x.useRef({});x.useEffect(()=>{if(!e)return;const h=m=>{m.key==="Escape"&&o()},p=m=>{u.current&&!u.current.contains(m.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",p),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",p)}},[e,o]),x.useEffect(()=>{if(e){const h=c.current[t];h?h.focus():u.current?.querySelector("button[data-bow-type]")?.focus()}},[e,t]);const f=h=>{a(h),o()},d=h=>{const p=h.target;if(!p.closest('[role="radio"]'))return;const m=p.getAttribute("data-bow-type"),y=n.findIndex(S=>S.type===m);if(y===-1)return;const b=window.innerWidth<=768?2:3;let A=-1;switch(h.key){case"Enter":case" ":h.preventDefault(),f(m);return;case"ArrowRight":h.preventDefault(),A=(y+1)%n.length;break;case"ArrowLeft":h.preventDefault(),A=(y-1+n.length)%n.length;break;case"ArrowDown":h.preventDefault(),A=y+b,A>=n.length&&(A=A%b,A>=n.length&&(A=n.length-1));break;case"ArrowUp":h.preventDefault(),A=y-b,A<0&&(A=Math.floor((n.length-1)/b)*b+y%b,A>=n.length&&(A=n.length-1));break;default:return}if(A!==-1){const S=n[A].type;c.current[S]?.focus()}};return e?w.jsx(e_,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"bow-type-modal-title",children:w.jsxs(t_,{ref:u,children:[w.jsxs(n_,{children:[w.jsx(r_,{id:"bow-type-modal-title",children:"Select Bow Type"}),w.jsx(u_,{onClick:o,"aria-label":"Close bow type selector",title:"Close",children:"×"})]}),w.jsx(a_,{children:w.jsx(i_,{role:"radiogroup","aria-labelledby":"bow-type-modal-title",onKeyDown:d,children:n.map(h=>w.jsxs(o_,{ref:p=>{c.current[h.type]=p},$isSelected:t===h.type,onClick:()=>f(h.type),"data-bow-type":h.type,role:"radio","aria-checked":t===h.type,"aria-label":`Select ${h.displayName} bow`,title:`Select ${h.displayName} bow`,children:[w.jsx(vv,{iconPath:h.iconPath,alt:`${h.displayName} bow icon`,size:32}),w.jsx(l_,{children:h.displayName})]},h.type))})})]})}):null},s_=O.button`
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
`,c_=O.div`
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
`,f_=O.div`
  position: relative;
  display: flex;
  align-items: center;
`,d_=x.memo(({className:e,"data-testid":t})=>{const{selectedBowType:n,selectedBowTypeConfig:a,availableBowTypes:o,selectBowType:u}=mv(),[c,f]=x.useState(!1),d=()=>{f(!0)},h=()=>{f(!1)},p=m=>{u(m)};return w.jsxs(f_,{className:e,"data-testid":t,children:[w.jsxs(s_,{onClick:d,"aria-label":`Current bow type: ${a.displayName}. Click to change bow type.`,title:`Current: ${a.displayName} bow`,"data-testid":"bow-type-selector-button",children:[w.jsx(vv,{iconPath:a.iconPath,alt:`${a.displayName} bow`,size:28}),w.jsx("span",{style:{position:"absolute",left:"-9999px"},children:a.displayName}),w.jsx(c_,{"aria-hidden":"true"})]}),w.jsx(MA,{isOpen:c,selectedBowType:n,availableBowTypes:o,onSelect:p,onClose:h})]})}),sw={"40cm":{size:"40cm",displayName:"40cm",description:"Indoor target (small)",diameter:ou["40cm"].totalDiameter},"80cm":{size:"80cm",displayName:"80cm",description:"Indoor target (large)",diameter:ou["80cm"].totalDiameter},"122cm":{size:"122cm",displayName:"122cm",description:"Outdoor target",diameter:ou["122cm"].totalDiameter}};function kA(e,t){const{defaultTargetSize:n}=Af(),[a,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const h=p=>{const m=p.detail.profile;o(m.defaultTargetSize)};return window.addEventListener("profileUpdated",h),()=>window.removeEventListener("profileUpdated",h)},[]);const u=e?.targetSize??a,c=Object.values(sw),f=x.useCallback(h=>{o(h),t?.(h)},[t]),d=sw[u];return{selectedTargetSize:u,selectedTargetConfig:d,availableTargetSizes:c,selectTargetSize:f}}const h_=O.div`
  width: ${e=>e.$iconSize}px;
  height: ${e=>e.$iconSize}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,p_=O.div`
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
`,yv=({size:e,iconSize:t=24,className:n})=>w.jsx(h_,{$iconSize:t,className:n,children:w.jsx(p_,{$iconSize:t,$targetSize:e})}),g_=O.div`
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
`,m_=O.div`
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
`,v_=O.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,y_=O.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,b_=O.div`
  padding: 20px 24px 24px;
`,x_=O.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
`,w_=O.button`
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
`,S_=O.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`,E_=O.span`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
`,A_=O.span`
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.2;
`,O_=O.button`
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
`,_A=({isOpen:e,selectedTargetSize:t,availableTargetSizes:n,onSelect:a,onClose:o})=>{const u=x.useRef(null),c=x.useRef({});x.useEffect(()=>{if(!e)return;const h=m=>{m.key==="Escape"&&o()},p=m=>{u.current&&!u.current.contains(m.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",p),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",p)}},[e,o]),x.useEffect(()=>{if(e){const h=c.current[t];h?h.focus():u.current?.querySelector("button[data-target-size]")?.focus()}},[e,t]);const f=h=>{a(h),o()},d=h=>{const p=h.target;if(!p.closest('[role="radio"]'))return;const m=p.getAttribute("data-target-size"),y=n.findIndex(A=>A.size===m);if(y===-1)return;let b=-1;switch(h.key){case"Enter":case" ":h.preventDefault(),f(m);return;case"ArrowDown":h.preventDefault(),b=(y+1)%n.length;break;case"ArrowUp":h.preventDefault(),b=(y-1+n.length)%n.length;break;default:return}if(b!==-1){const A=n[b].size;c.current[A]?.focus()}};return e?w.jsx(g_,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"target-size-modal-title",children:w.jsxs(m_,{ref:u,children:[w.jsxs(v_,{children:[w.jsx(y_,{id:"target-size-modal-title",children:"Select Target Size"}),w.jsx(O_,{onClick:o,"aria-label":"Close target size selector",title:"Close",children:"×"})]}),w.jsx(b_,{children:w.jsx(x_,{role:"radiogroup","aria-labelledby":"target-size-modal-title",onKeyDown:d,children:n.map(h=>w.jsxs(w_,{ref:p=>{c.current[h.size]=p},$isSelected:t===h.size,onClick:()=>f(h.size),"data-target-size":h.size,"data-testid":`target-size-option-${h.size}`,role:"radio","aria-checked":t===h.size,"aria-label":`Select ${h.displayName} target size. ${h.description}.`,title:`Select ${h.displayName} target size`,children:[w.jsx(yv,{size:h.size,iconSize:40}),w.jsxs(S_,{children:[w.jsx(E_,{children:h.displayName}),w.jsx(A_,{children:h.description})]})]},h.size))})})]})}):null},T_=O.button`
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
`,j_=O.div`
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
`,C_=O.div`
  position: relative;
  display: flex;
  align-items: center;
`,M_=x.memo(({currentEnd:e,onSelect:t,className:n,"data-testid":a})=>{const{selectedTargetSize:o,selectedTargetConfig:u,availableTargetSizes:c,selectTargetSize:f}=kA(e,t),[d,h]=x.useState(!1),p=()=>{h(!0)},m=()=>{h(!1)},y=b=>{f(b)};return w.jsxs(C_,{className:n,"data-testid":a,children:[w.jsxs(T_,{onClick:p,role:"button","aria-haspopup":"dialog","aria-label":`Current target size: ${u.displayName}. Click to change target size.`,title:`Current: ${u.displayName} target`,"data-testid":"target-size-selector-button",children:[w.jsx(yv,{size:o,iconSize:28}),w.jsx("span",{style:{position:"absolute",left:"-9999px"},children:u.displayName}),w.jsx(j_,{"aria-hidden":"true"})]}),w.jsx(_A,{isOpen:d,selectedTargetSize:o,availableTargetSizes:c,onSelect:y,onClose:m})]})});function DA(){const{profilePictureUrl:e,profilePictureMetadata:t,isLoading:n,refreshProfilePicture:a}=gv(),[o,u]=x.useState(null),[c,f]=x.useState(null),d=x.useCallback(async b=>{try{if(b.size>5*1024*1024)throw new Error("File size too large. Maximum size is 5MB.");if(!["image/jpeg","image/png","image/webp"].includes(b.type))throw new Error("Only JPEG, PNG, and WebP images are allowed.");try{return await pr.uploadProfilePicture(b),await a(),c&&URL.revokeObjectURL(c),u(null),f(null),!0}catch(S){const E=S;if(E.message?.includes("profile")||E.status===404){const j=URL.createObjectURL(b);return u(b),f(j),!0}else throw S}}catch{return!1}},[c,a]),h=x.useCallback(async()=>{try{return await pr.deleteProfilePicture(),await a(),!0}catch{return!1}},[a]),p=x.useCallback(async()=>{if(!o)return!1;try{return await pr.uploadProfilePicture(o),c&&URL.revokeObjectURL(c),u(null),f(null),await a(),!0}catch{return!1}},[o,c,a]),m=x.useCallback(()=>{c&&URL.revokeObjectURL(c),u(null),f(null)},[c]),y=c||e;return{profilePictureUrl:y,metadata:t,isLoading:n,hasProfilePicture:y!==null,hasTemporaryImage:o!==null,uploadProfilePicture:d,deleteProfilePicture:h,saveTemporaryImage:p,clearTemporaryImage:m}}const To=new Map;async function dm(e,t){try{const n=To.get(e);if(n)return n;const a=await fetch(e,{headers:{"X-Session-Token":t}});if(!a.ok)return null;const o=await a.blob(),u=URL.createObjectURL(o);return To.set(e,u),u}catch{return null}}function zA(e){return To.get(e)}function hm(e,t){To.set(e,t)}function k_(){To.forEach(e=>URL.revokeObjectURL(e)),To.clear()}const BX=Object.freeze(Object.defineProperty({__proto__:null,cacheBlobUrl:hm,clearBlobUrlCache:k_,getCachedBlobUrl:zA,preloadImageToCache:dm},Symbol.toStringTag,{value:"Module"})),__=O.img`
  /* Inherit all styling from parent */
`,bv=O.div`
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
`,D_=O(bv)`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
`,z_=O(bv)`
  background: #fef2f2;
  border: 2px dashed #fca5a5;
  color: #dc2626;
`,xv=({src:e,alt:t,className:n,onError:a,sessionToken:o})=>{const[u,c]=x.useState(null),[f,d]=x.useState(!1),[h,p]=x.useState(!0),m=x.useRef(null),y=x.useRef("");return x.useEffect(()=>{if(!e){p(!1);return}const b=zA(e);if(b){c(b),d(!1),p(!1),y.current=e;return}return p(!0),d(!1),y.current=e,m.current&&m.current.abort(),m.current=new AbortController,(async()=>{try{const S=o||await Na();if(!S)throw new Error("No session token available");const E=await fetch(e,{headers:{"X-Session-Token":S},signal:m.current?.signal});if(!E.ok)throw new Error(`HTTP ${E.status}`);const j=await E.blob(),M=URL.createObjectURL(j);hm(e,M),c(M),d(!1),p(!1)}catch(S){if(S instanceof Error&&S.name==="AbortError")return;try{const E=await fetch(e,{signal:m.current?.signal});if(!E.ok)throw new Error(`HTTP ${E.status}`);const j=await E.blob(),M=URL.createObjectURL(j);hm(e,M),c(M),d(!1),p(!1)}catch(E){if(E instanceof Error&&E.name==="AbortError")return;Na().then(j=>{}),d(!0),p(!1),a?.()}}})(),()=>{m.current&&m.current.abort()}},[e,o,a]),h?w.jsx(D_,{className:n,children:"Loading image..."}):f?w.jsx(z_,{className:n,children:"Failed to load image"}):u?w.jsx(__,{src:u,alt:t,className:n}):w.jsx(bv,{className:n,children:"No image available"})},P_=O.button`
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
`,R_=O.img`
  width: 20px;
  height: 20px;
  object-fit: contain;

  @media (max-width: 768px) {
    width: 18px;
    height: 18px;
  }
`,N_=O.span`
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 1;
  color: #1e40af; /* Matching the hasProfile color */

  @media (max-width: 768px) {
    font-size: 14px;
  }
`,$_=O(xv)`
  width: 100%;
  height: 100%;
  border-radius: 6px; /* Match button border radius minus 2px */
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
`,L_=O.svg`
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
`,B_=x.memo(yr.forwardRef(({onClick:e,className:t,"data-testid":n},a)=>{const{profile:o}=Ef(),{profilePictureUrl:u,hasProfilePicture:c}=DA(),[f,d]=x.useState(null),[h,p]=x.useState(!1);x.useEffect(()=>{const S=E=>{d(E.detail.profile)};return window.addEventListener("profileUpdated",S),()=>window.removeEventListener("profileUpdated",S)},[]),x.useEffect(()=>{p(!1)},[u]);const m=f||o,y=m!==null,b=S=>{const E=S.split(" ").filter(Boolean);return E.length===0?"":E.length===1?E[0][0].toUpperCase():(E[0][0]+E[E.length-1][0]).toUpperCase()},A=()=>c&&u&&!h?w.jsx($_,{src:u,alt:"Profile Picture",onError:()=>{p(!0)}}):y&&m?.displayName?w.jsx(N_,{children:b(m.displayName)}):w.jsx(R_,{src:Br("/images/silhouette.png"),alt:"Profile Silhouette"});return w.jsxs(P_,{ref:a,$hasProfile:y||c,onClick:e,className:t,"data-testid":n,"aria-label":y?"Edit profile":"Create profile",title:y?"Edit profile":"Create profile",children:[A(),w.jsx(L_,{$hasProfile:y||c,viewBox:"0 0 24 24",role:"img","aria-hidden":"true",children:w.jsx("path",{d:"M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"})})]})}));function wv(e,t){const{defaultDistance:n}=Af(),[a,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const d=h=>{const p=h.detail.profile;o(p.defaultDistance)};return window.addEventListener("profileUpdated",d),()=>window.removeEventListener("profileUpdated",d)},[]);const u=e?.arrows&&e.arrows.length>0&&e.distance?e.distance:a,c=um,f=x.useCallback(d=>{o(d),t?.(d)},[t]);return{selectedDistance:u,availableDistances:c,selectDistance:f}}const U_=O.div`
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
`,I_=O.div`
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
`,q_=O.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,H_=O.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,Y_=O.div`
  padding: 20px 24px 24px;
`,G_=O.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,X_=O.button`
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
`,K_=O.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,V_=O.button`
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
`,PA=({isOpen:e,selectedDistance:t,availableDistances:n,onSelect:a,onClose:o})=>{const u=x.useRef(null),c=x.useRef({});x.useEffect(()=>{if(!e)return;const h=m=>{m.key==="Escape"&&o()},p=m=>{u.current&&!u.current.contains(m.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",p),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",p)}},[e,o]),x.useEffect(()=>{if(e){const h=c.current[t.label];h&&h.focus()}},[e,t]);const f=h=>{a(h),o()},d=h=>{const p=h.target;if(!p.closest('[role="radio"]'))return;const m=p.getAttribute("data-distance"),y=n.findIndex(S=>S.label===m);if(y===-1)return;let b=-1;const A=window.innerWidth<=768?2:3;switch(h.key){case"Enter":case" ":h.preventDefault(),f(n[y]);return;case"ArrowRight":h.preventDefault(),b=(y+1)%n.length;break;case"ArrowLeft":h.preventDefault(),b=(y-1+n.length)%n.length;break;case"ArrowDown":h.preventDefault(),b=y+A,b>=n.length&&(b=b%A,b>=n.length&&(b=n.length-1));break;case"ArrowUp":h.preventDefault(),b=y-A,b<0&&(b=Math.floor((n.length-1)/A)*A+y%A,b>=n.length&&(b=n.length-1));break;default:return}if(b!==-1){const S=n[b];c.current[S.label]?.focus()}};return e?w.jsx(U_,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"distance-modal-title",children:w.jsxs(I_,{ref:u,children:[w.jsxs(q_,{children:[w.jsx(H_,{id:"distance-modal-title",children:"Select Distance"}),w.jsx(V_,{onClick:o,"aria-label":"Close distance selector",title:"Close",children:"×"})]}),w.jsx(Y_,{children:w.jsx(G_,{role:"radiogroup","aria-labelledby":"distance-modal-title",onKeyDown:d,children:n.map(h=>w.jsx(X_,{ref:p=>{c.current[h.label]=p},$isSelected:t.label===h.label,onClick:()=>f(h),"data-distance":h.label,role:"radio","aria-checked":t.label===h.label,"aria-label":`Select ${h.label}`,title:`Select ${h.label}`,children:w.jsx(K_,{children:h.label})},h.label))})})]})}):null},F_=O.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
`,Z_=O.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
`,Q_=O.div`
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
`,W_=O(xv)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,J_=O.div`
  width: 64px;
  height: 64px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 56px;
`,eD=O.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: center;
`,Op=O.button`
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
`,tD=O.input`
  display: none;
`,Tp=O.div`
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
`,nD=O.div`
  font-size: 12px;
  color: #ef4444;
`,rD=O.div`
  font-size: 12px;
  color: #6b7280;
  max-width: 200px;

  @media (max-width: 768px) {
    display: none;
  }
`,aD=({className:e})=>{const{profilePictureUrl:t,hasProfilePicture:n,isLoading:a,uploadProfilePicture:o,deleteProfilePicture:u,saveTemporaryImage:c,hasTemporaryImage:f}=DA(),d=x.useRef(null),[h,p]=x.useState(null),[m,y]=x.useState(!1),b=x.useCallback(()=>{p("Failed to load profile picture")},[]);yr.useEffect(()=>{const j=async()=>{if(f)try{await c()}catch{}};if(f)return window.addEventListener("profileUpdated",j),()=>window.removeEventListener("profileUpdated",j)},[f,c]);const A=()=>{p(null),d.current?.click()},S=async j=>{const M=j.target.files?.[0];if(M){y(!0),p(null);try{await o(M)||p("Failed to upload profile picture")}catch(k){p(k instanceof Error?k.message:"Upload failed")}finally{y(!1),d.current&&(d.current.value="")}}},E=async()=>{y(!0),p(null);try{await u()||p("Failed to delete profile picture")}catch(j){p(j instanceof Error?j.message:"Delete failed")}finally{y(!1)}};return w.jsxs(F_,{className:e,"data-testid":"profile-picture-upload",children:[w.jsx(Q_,{"data-testid":"profile-picture-container",children:n&&t?w.jsx(W_,{src:t,alt:"Profile Picture",onError:b,"data-testid":"profile-picture-preview"}):w.jsx(J_,{"data-testid":"profile-picture-placeholder",children:"👤"})}),w.jsxs(Z_,{children:[w.jsx(eD,{children:n?w.jsxs(w.Fragment,{children:[w.jsx(Op,{type:"button",$variant:"secondary",onClick:A,disabled:a||m,"data-testid":"change-photo-button",children:m?w.jsx(Tp,{}):"Change"}),w.jsx(Op,{type:"button",$variant:"danger",onClick:E,disabled:a||m,"data-testid":"remove-photo-button",children:m?w.jsx(Tp,{}):"Remove"})]}):w.jsx(Op,{type:"button",$variant:"primary",onClick:A,disabled:a||m,"data-testid":"add-photo-button",children:m?w.jsx(Tp,{}):"Add Photo"})}),w.jsx(rD,{children:"Supports JPEG, PNG, WebP up to 5MB"}),h&&w.jsx(nD,{"data-testid":"upload-error",children:h})]}),w.jsx(tD,{ref:d,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:S})]})};function iD(){navigator.storage?.persist&&navigator.storage.persisted().then(e=>e?!0:navigator.storage.persist()).then(e=>{}).catch(e=>{})}const RA="Data is stored on this device — export to back up; on iPhone, add to Home Screen to keep it.",NA=ov.backupFormat,$A=1;class Mc extends Error{}const Sv=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Ev=e=>typeof e=="string",mr=e=>typeof e=="string"&&e.length>0,it=e=>typeof e=="number"&&Number.isFinite(e),lu=e=>Number.isInteger(e)&&e>=0,Rc=e=>typeof e=="boolean",oD=e=>e===null||it(e),cw=e=>e===void 0||it(e),LA=e=>t=>typeof t=="string"&&e.includes(t),BA=LA(Lk),UA=LA(Bk),IA=e=>typeof e=="string"&&/\d/.test(e),lD=e=>Number.isInteger(e)&&e>=0&&e<=10;[...Array.from({length:21},(e,t)=>t)];const qA=e=>typeof e=="string"&&/^data:[^,]*;base64,/.test(e),uD={id:mr,display_name:Ev,default_bow_type:BA,default_distance:IA,default_target_size:UA,created_at:it,updated_at:it},sD={id:mr,start_time:it,end_time:oD,total_score:it,arrow_count:lu,x_count:lu,ten_count:lu,average:it,is_complete:Rc,created_at:it,seq:it},cD={id:mr,session_id:mr,end_number:lu,end_total:it,num_arrows:lu,target_size:UA,distance:IA,bow_type:BA,created_at:it,seq:it},fD={id:mr,end_id:mr,x_coord:it,y_coord:it,score:lD,is_x_ring:Rc,is_miss:Rc,hit_timestamp:it,created_at:it,seq:it},dD={id:mr,dataUrl:qA,mimeType:Ev,fileSize:it,width:it,height:it,createdAt:it,updatedAt:it},hD={id:mr,endId:mr,sessionId:mr,dataUrl:qA,mimeType:Ev,fileSize:it,width:cw,height:cw,createdAt:it,isSynced:e=>e===void 0||Rc(e)};function Hr(e){throw new Mc(`This backup is damaged (${e}).`)}function Av(e,t,n){Sv(e)||Hr(`${n} is not a record`);for(const[a,o]of Object.entries(t))o(e[a])||Hr(`${n}.${a} is missing or invalid`);return e}function kc(e,t,n){Array.isArray(e)||Hr(`${n} is missing`);const a=new Set;return e.map((o,u)=>{const c=Av(o,t,`${n}[${u}]`);return a.has(c.id)&&Hr(`${n}[${u}].id is a duplicate`),a.add(c.id),c})}function pD(e){Sv(e)||Hr("data is missing");const t=e.user===null||e.user===void 0?null:Av(e.user,uD,"user"),n=kc(e.sessions,sD,"sessions"),a=kc(e.ends,cD,"ends"),o=kc(e.arrows,fD,"arrows");(!Number.isInteger(e.seq)||e.seq<1)&&Hr("seq is missing or invalid");const u=new Set(n.map(f=>f.id));a.forEach((f,d)=>{u.has(f.session_id)||Hr(`ends[${d}] refers to a missing session`)});const c=new Set(a.map(f=>f.id));return o.forEach((f,d)=>{c.has(f.end_id)||Hr(`arrows[${d}] refers to a missing end`)}),{user:t,sessions:n,ends:a,arrows:o,seq:e.seq}}function gD(e){const t=NA;let n;try{n=JSON.parse(e)}catch{throw new Mc("This file is not valid JSON.")}if(!Sv(n)||n.format!==t)throw new Mc("This file is not an AIrcherlog backup.");const{version:a}=n;if((typeof a!="number"||!Number.isInteger(a)||a<1)&&Hr("version is missing or invalid"),a>$A)throw new Mc("This backup was made by a newer version of the app. Update the app and try again.");const o=pD(n.data),u=n.profilePicture===null||n.profilePicture===void 0?null:Av(n.profilePicture,dD,"profilePicture"),c=n.endPictures===void 0?[]:kc(n.endPictures,hD,"endPictures");return{format:t,version:a,exportedAt:String(n.exportedAt??""),data:o,profilePicture:u,endPictures:c}}function mD(e){return new Promise((t,n)=>{const a=new FileReader;a.onload=()=>t(String(a.result)),a.onerror=()=>n(a.error),a.readAsDataURL(e)})}async function vD(e){return(await fetch(e)).blob()}async function fw(e){const{blob:t,...n}=e;return{...n,dataUrl:await mD(t)}}async function dw(e){const{dataUrl:t,...n}=e;return{...n,blob:await vD(t)}}async function yD(){const[e,t,n]=await Promise.all([fA().exportData(),Ik(),qk()]);return{format:NA,version:$A,exportedAt:new Date().toISOString(),data:e,profilePicture:t?await fw(t):null,endPictures:await Promise.all(n.map(fw))}}async function bD(){const e=await yD(),t=new Blob([JSON.stringify(e)],{type:"application/json"}),n=URL.createObjectURL(t),a=document.createElement("a");a.href=n,a.download=`${ov.backupFilePrefix}-${e.exportedAt.slice(0,10)}.json`,document.body.appendChild(a),a.click(),document.body.removeChild(a),setTimeout(()=>URL.revokeObjectURL(n),1e4)}async function xD(e){let t,n;try{t=e.profilePicture?await dw(e.profilePicture):null,n=(await Promise.all(e.endPictures.map(dw))).map(a=>({...a,isSynced:!0}))}catch{throw new Error("Import failed: the pictures in this backup are damaged. Nothing was changed.")}try{await fA().replaceData(e.data,[{kind:"attachment",key:"profilePicture",value:t}])}catch{throw new Error("Import failed (storage error). The data on this device is unchanged.")}try{await Uk(n)}catch{throw new Error("Sessions were imported, but the end pictures could not be saved. Import the same file again to finish.")}}const wD=O.div`
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;
`,SD=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
`,ED=O.p`
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #4b5563;
`,AD=O.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`,hw=O.button`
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
`,OD=O.p`
  margin: 8px 0 0 0;
  font-size: 13px;
  color: ${e=>e.$error?"#dc2626":"#047857"};
`;function TD(){const e=x.useRef(null),[t,n]=x.useState(!1),[a,o]=x.useState(null),u=async()=>{n(!0),o(null);try{await bD(),o({message:"Backup file downloaded.",error:!1})}catch{o({message:"Export failed.",error:!0})}finally{n(!1)}},c=async f=>{o(null);let d;try{d=gD(await f.text())}catch(p){o({message:p instanceof Error?p.message:"Invalid file.",error:!0});return}const h=d.data.sessions.length;if(window.confirm(`Replace all data on this device with this backup (${h} session${h===1?"":"s"})? Data not in the backup will be lost.`)){n(!0);try{await xD(d),window.location.reload()}catch(p){o({message:p instanceof Error?p.message:"Import failed.",error:!0}),n(!1)}}};return w.jsxs(wD,{"data-testid":"local-data-section",children:[w.jsx(SD,{children:"Your data"}),w.jsx(ED,{children:RA}),w.jsxs(AD,{children:[w.jsx(hw,{type:"button",onClick:u,disabled:t,"data-testid":"export-data-button",children:"Export data"}),w.jsx(hw,{type:"button",onClick:()=>e.current?.click(),disabled:t,"data-testid":"import-data-button",children:"Import data"}),w.jsx("input",{ref:e,type:"file",accept:"application/json,.json",style:{display:"none"},"data-testid":"import-data-input",onChange:f=>{const d=f.target.files?.[0];f.target.value="",d&&c(d)}})]}),a&&w.jsx(OD,{$error:a.error,role:"status",children:a.message})]})}const jD=O.div`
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
`,CD=O.div`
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
`,MD=O.div`
  flex: none;
  padding: 16px 24px 12px;
  border-bottom: 1px solid #e5e7eb;
  position: relative;

  @media (max-width: 768px), (max-height: 500px) {
    padding: 12px 20px 10px;
  }
`,kD=O.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,_D=O.button`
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
`,DD=O.form`
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
`,zD=O.div`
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
`,jp=O.div`
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 768px), (max-height: 500px) {
    margin-bottom: 12px;
  }
`,PD=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 10px 0;

  @media (max-width: 768px) {
    font-size: 15px;
    margin: 0 0 8px 0;
  }
`,RD=O.div`
  margin-bottom: 12px;

  &:last-child {
    margin-bottom: 0;
  }
`,ND=O.label`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 6px;
`,$D=O.input`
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
`,LD=O.div`
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
`,BD=O.span`
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`,UD=O.div`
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
`,pw=O.button`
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
`,ID=O.div`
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
`,qD=O.div`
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
`,Cp=O.div`
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  text-align: center;
  margin-top: 8px;
`,Mp=O.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`,Ov=O.button`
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
`,Tv=O.div`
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
`,HD=({selectedBowType:e,availableBowTypes:t,onSelect:n,"data-testid":a})=>{const[o,u]=x.useState(!1),c=t.find(f=>f.type===e);return w.jsxs("div",{"data-testid":a,children:[w.jsxs(Ov,{type:"button",onClick:()=>u(!0),"aria-label":`Current bow type: ${c?.displayName}. Click to change bow type.`,title:`Current: ${c?.displayName} bow`,"data-testid":"bow-type-selector-button",children:[w.jsx(vv,{iconPath:c?.iconPath||Br("/images/bow/ic_bow_recurve_black_24dp.svg"),alt:`${c?.displayName} bow`,size:28}),w.jsx("span",{style:{position:"absolute",left:"-9999px"},children:c?.displayName}),w.jsx(Tv,{"aria-hidden":"true"})]}),w.jsx(MA,{isOpen:o,selectedBowType:e,availableBowTypes:t,onSelect:n,onClose:()=>u(!1)})]})},YD=({selectedDistance:e,availableDistances:t,onSelect:n,"data-testid":a})=>{const[o,u]=x.useState(!1),c=e?.label||"Select Distance";return w.jsxs("div",{"data-testid":a,children:[w.jsxs(Ov,{type:"button",onClick:()=>u(!0),"aria-label":`Current distance: ${c}. Click to change distance.`,title:`Current: ${c}`,"data-testid":"distance-selector-button",children:[c,w.jsx("span",{style:{position:"absolute",left:"-9999px"},children:c}),w.jsx(Tv,{"aria-hidden":"true"})]}),w.jsx(PA,{isOpen:o,selectedDistance:e,availableDistances:t,onSelect:n,onClose:()=>u(!1)})]})},GD=({selectedTargetSize:e,availableTargetSizes:t,onSelect:n,"data-testid":a})=>{const[o,u]=x.useState(!1),c=t.find(f=>f.size===e);return w.jsxs("div",{"data-testid":a,children:[w.jsxs(Ov,{type:"button",onClick:()=>u(!0),"aria-label":`Current target size: ${c?.displayName}. Click to change target size.`,title:`Current: ${c?.displayName} target`,"data-testid":"target-size-selector-button",children:[w.jsx(yv,{size:e,iconSize:28}),w.jsx("span",{style:{position:"absolute",left:"-9999px"},children:c?.displayName}),w.jsx(Tv,{"aria-hidden":"true"})]}),w.jsx(_A,{isOpen:o,selectedTargetSize:e,availableTargetSizes:t,onSelect:n,onClose:()=>u(!1)})]})},XD=x.memo(({isOpen:e,onClose:t,triggerElementRef:n})=>{const a=x.useRef(null),o=x.useRef(null),u=x.useRef(null),c=x.useRef(null),{profile:f,saveProfile:d,validationErrors:h,validateDisplayName:p}=Ef(),{availableBowTypes:m,selectedBowType:y}=mv(),{availableDistances:b,selectedDistance:A}=wv(),{availableTargetSizes:S,selectedTargetSize:E}=kA(),[j,M]=x.useState({displayName:"",defaultBowType:y,defaultDistance:A,defaultTargetSize:E}),[k,R]=x.useState(!1),[D,$]=x.useState(!1),[B,Y]=x.useState(null);x.useEffect(()=>{e&&requestAnimationFrame(()=>{M({displayName:f?.displayName||"",defaultBowType:y,defaultDistance:A||b[0]||{value:18,label:"18m"},defaultTargetSize:E}),$(!1),Y(null)})},[e,f,y,A,E,b]),x.useEffect(()=>{if(j.displayName.length>wo)Y(`Display name must be no more than ${wo} characters`);else{const L=p(j.displayName);Y(L)}},[j.displayName,p]),x.useEffect(()=>{!e&&n?.current&&n.current.focus()},[e,n]),x.useEffect(()=>{if(!e)return;const L={overflow:document.body.style.overflow,position:document.body.style.position,width:document.body.style.width};return document.body.style.overflow="hidden",document.body.style.position="fixed",document.body.style.width="100%",()=>{document.body.style.overflow=L.overflow,document.body.style.position=L.position,document.body.style.width=L.width}},[e]),x.useEffect(()=>{if(!e)return;const L=a.current?.querySelector("[data-modal-body]");if(!L)return;let K;const le=()=>{if(document.activeElement instanceof HTMLElement){const ue=document.activeElement.tagName.toLowerCase();(ue==="input"||ue==="textarea")&&(clearTimeout(K),K=setTimeout(()=>{document.activeElement.blur()},100))}};return L.addEventListener("scroll",le,{passive:!0}),()=>{L.removeEventListener("scroll",le),clearTimeout(K)}},[e]),x.useEffect(()=>{if(!e)return;const L=le=>{if(le.key==="Escape"){t();return}if(le.key==="Tab"){const ue=a.current?.querySelectorAll('input, select, button:not([disabled]), a[href], [tabindex="0"]');if(ue&&ue.length>0){const Ae=ue[0],Re=ue[ue.length-1];le.shiftKey&&document.activeElement===Ae?(le.preventDefault(),Re.focus()):!le.shiftKey&&document.activeElement===Re&&(le.preventDefault(),Ae.focus())}}},K=le=>{a.current&&!a.current.contains(le.target)&&t()};return document.addEventListener("keydown",L),document.addEventListener("mousedown",K),()=>{document.removeEventListener("keydown",L),document.removeEventListener("mousedown",K)}},[e,t]),x.useEffect(()=>{e&&c.current&&requestAnimationFrame(()=>{c.current?.focus()})},[e]);const F=x.useCallback((L,K)=>{M(le=>{const ue={...le,[L]:K};return $(!0),ue})},[]),ie=async L=>{L.preventDefault(),R(!0);try{await d(j)&&($(!1),t(),window.dispatchEvent(new CustomEvent("profileSaveSuccess",{detail:{message:"Profile updated successfully"}})))}finally{R(!1)}},Q=()=>{t()},re=B||h.displayName,ge=j.displayName.length>wo,ve=D&&!k&&!ge;return e?w.jsx(jD,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"profile-modal-title",children:w.jsxs(CD,{ref:a,"data-testid":"profile-modal",children:[w.jsxs(MD,{children:[w.jsx(kD,{id:"profile-modal-title",children:"Edit Profile"}),w.jsx(_D,{ref:c,onClick:t,"aria-label":"Close profile editor",title:"Close",children:"×"})]}),w.jsxs(DD,{onSubmit:ie,children:[w.jsxs(zD,{"data-modal-body":!0,children:[w.jsx(jp,{children:w.jsx(aD,{})}),w.jsx(jp,{children:w.jsxs(RD,{children:[w.jsx(ND,{htmlFor:"displayName",children:"Name"}),w.jsx($D,{ref:o,id:"displayName",type:"text",value:j.displayName,onChange:L=>F("displayName",L.target.value),placeholder:"Enter your name",maxLength:wo+10,$hasError:!!re,"aria-describedby":re?"displayName-error":void 0}),re&&w.jsxs(LD,{id:"displayName-error",role:"alert",children:[w.jsx(BD,{children:"⚠"}),re]})]})}),w.jsxs(jp,{children:[w.jsx(PD,{children:"Archery Preferences"}),w.jsxs(qD,{children:[w.jsxs(Mp,{children:[w.jsx(HD,{selectedBowType:j.defaultBowType,availableBowTypes:m,onSelect:L=>F("defaultBowType",L),"data-testid":"profile-bow-type-selector"}),w.jsx(Cp,{children:"Bow Type"})]}),w.jsxs(Mp,{children:[w.jsx(YD,{selectedDistance:j.defaultDistance,availableDistances:b,onSelect:L=>F("defaultDistance",L),"data-testid":"profile-distance-selector"}),w.jsx(Cp,{children:"Distance"})]}),w.jsxs(Mp,{children:[w.jsx(GD,{selectedTargetSize:j.defaultTargetSize,availableTargetSizes:S,onSelect:L=>F("defaultTargetSize",L),"data-testid":"profile-target-size-selector"}),w.jsx(Cp,{children:"Target Size"})]})]})]}),w.jsx(TD,{})]}),w.jsxs(UD,{"data-testid":"profile-modal-footer",children:[w.jsx(pw,{ref:u,type:"submit",$variant:"primary",disabled:!ve,"aria-label":"Save",title:"Save",children:k?w.jsx(ID,{}):w.jsx("span",{style:{color:"#10b981"},children:"✓"})}),w.jsxs(pw,{type:"button",$variant:"secondary",onClick:Q,disabled:k,"aria-label":"Cancel",title:"Cancel",children:[w.jsx("span",{style:{color:"#ef4444"},children:"✕"}),w.jsx("span",{style:{position:"absolute",left:"-9999px"},children:"Cancel"})]})]})]})]})}):null});function KD(e,t=!0){const[n,a]=x.useState({bowType:"all",distance:"all",targetSize:"all",timeRangeType:"sessions",timeRangeValue:10}),[o,u]=x.useState(null),[c,f]=x.useState(!1),[d,h]=x.useState(null),p=x.useCallback(async()=>{f(!0),h(null);try{const y=await tr.getMetrics(n);u(y)}catch(y){const b=y instanceof Error?y.message:"Failed to fetch metrics";h(b)}finally{f(!1)}},[n]),m=x.useCallback(async()=>{await p()},[p]);return x.useEffect(()=>{t&&p()},[p,t]),{data:o,loading:c,error:d,filters:n,setFilters:a,refetch:m}}const VD=O.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,FD=O.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,ZD=O.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,Ws=O.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Js=O.label`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.3px;
`,ec=O.select`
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
`,QD=O.input`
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
`,WD=O.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`,JD=O.button`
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
`,ez=O.div`
  display: flex;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`,tz=({filters:e,onFiltersChange:t})=>{const n=d=>{t({...e,bowType:d.target.value})},a=d=>{t({...e,distance:d.target.value})},o=d=>{t({...e,targetSize:d.target.value})},u=d=>{t({...e,timeRangeType:d.target.value})},c=d=>{const h=parseInt(d.target.value,10);!isNaN(h)&&h>0&&t({...e,timeRangeValue:h})},f=()=>{t({bowType:"all",distance:"all",targetSize:"all",timeRangeType:"sessions",timeRangeValue:10})};return w.jsxs(VD,{children:[w.jsx(FD,{children:"Filter Metrics"}),w.jsxs(ZD,{children:[w.jsxs(Ws,{children:[w.jsx(Js,{htmlFor:"bow-type-filter",children:"Bow Type"}),w.jsxs(ec,{id:"bow-type-filter",value:e.bowType,onChange:n,children:[w.jsx("option",{value:"all",children:"All Bow Types"}),w.jsx("option",{value:"compound",children:"Compound"}),w.jsx("option",{value:"recurve",children:"Recurve"}),w.jsx("option",{value:"barebow",children:"Barebow"}),w.jsx("option",{value:"longbow",children:"Longbow"}),w.jsx("option",{value:"horse",children:"Horse Bow"}),w.jsx("option",{value:"yumi",children:"Yumi"})]})]}),w.jsxs(Ws,{children:[w.jsx(Js,{htmlFor:"distance-filter",children:"Distance"}),w.jsxs(ec,{id:"distance-filter",value:e.distance,onChange:a,children:[w.jsx("option",{value:"all",children:"All Distances"}),w.jsx("option",{value:"18",children:"18m"}),w.jsx("option",{value:"25",children:"25m"}),w.jsx("option",{value:"30",children:"30m"}),w.jsx("option",{value:"50",children:"50m"}),w.jsx("option",{value:"60",children:"60m"}),w.jsx("option",{value:"70",children:"70m"}),w.jsx("option",{value:"90",children:"90m"})]})]}),w.jsxs(Ws,{children:[w.jsx(Js,{htmlFor:"target-size-filter",children:"Target Size"}),w.jsxs(ec,{id:"target-size-filter",value:e.targetSize,onChange:o,children:[w.jsx("option",{value:"all",children:"All Target Sizes"}),w.jsx("option",{value:"40cm",children:"40cm"}),w.jsx("option",{value:"80cm",children:"80cm"}),w.jsx("option",{value:"122cm",children:"122cm"})]})]}),w.jsxs(Ws,{children:[w.jsx(Js,{htmlFor:"time-range-filter",children:"Time Range"}),w.jsxs(WD,{children:[w.jsxs(ec,{id:"time-range-filter",value:e.timeRangeType,onChange:u,children:[w.jsx("option",{value:"sessions",children:"Sessions"}),w.jsx("option",{value:"days",children:"Days"})]}),w.jsx(QD,{type:"number",min:"1",value:e.timeRangeValue,onChange:c,placeholder:"Value"})]})]})]}),w.jsx(ez,{children:w.jsx(JD,{onClick:f,children:"Reset to Defaults"})})]})},nz=O.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,tc=O.div`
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
`,Vl=O.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
`,nc=O.div`
  font-size: 36px;
  font-weight: 700;
  color: ${e=>e.$color||"#1f2937"};
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`,kp=O.span`
  font-size: 20px;
  font-weight: 600;
  margin-left: 4px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`,rz=({summary:e})=>{const t=(a,o=1)=>a.toFixed(o),n=a=>a.toFixed(1);return w.jsxs(nz,{children:[w.jsxs(tc,{"data-testid":"average-stat",children:[w.jsx(Vl,{children:"Average Per Arrow"}),w.jsx(nc,{$color:"#10b981",children:t(e.averagePerArrow,2)})]}),w.jsxs(tc,{"data-testid":"x-rate-stat",children:[w.jsx(Vl,{children:"X-Ring Rate"}),w.jsxs(nc,{$color:"#ef4444",children:[n(e.xRate),w.jsx(kp,{children:"%"})]})]}),w.jsxs(tc,{"data-testid":"ten-rate-stat",children:[w.jsx(Vl,{children:"10-Ring Rate"}),w.jsxs(nc,{$color:"#3b82f6",children:[n(e.tenRate),w.jsx(kp,{children:"%"})]})]}),w.jsxs(tc,{"data-testid":"miss-rate-stat",children:[w.jsx(Vl,{children:"Miss Rate"}),w.jsxs(nc,{$color:"#6b7280",children:[n(e.missRate),w.jsx(kp,{children:"%"})]}),w.jsxs(Vl,{children:[e.missCountTotal," ",e.missCountTotal===1?"miss":"misses"]})]})]})};function HA(e){var t,n,a="";if(typeof e=="string"||typeof e=="number")a+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=HA(e[t]))&&(a&&(a+=" "),a+=n)}else for(n in e)e[n]&&(a&&(a+=" "),a+=n);return a}function nt(){for(var e,t,n=0,a="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=HA(e))&&(a&&(a+=" "),a+=t);return a}var az=["dangerouslySetInnerHTML","onCopy","onCopyCapture","onCut","onCutCapture","onPaste","onPasteCapture","onCompositionEnd","onCompositionEndCapture","onCompositionStart","onCompositionStartCapture","onCompositionUpdate","onCompositionUpdateCapture","onFocus","onFocusCapture","onBlur","onBlurCapture","onChange","onChangeCapture","onBeforeInput","onBeforeInputCapture","onInput","onInputCapture","onReset","onResetCapture","onSubmit","onSubmitCapture","onInvalid","onInvalidCapture","onLoad","onLoadCapture","onError","onErrorCapture","onKeyDown","onKeyDownCapture","onKeyPress","onKeyPressCapture","onKeyUp","onKeyUpCapture","onAbort","onAbortCapture","onCanPlay","onCanPlayCapture","onCanPlayThrough","onCanPlayThroughCapture","onDurationChange","onDurationChangeCapture","onEmptied","onEmptiedCapture","onEncrypted","onEncryptedCapture","onEnded","onEndedCapture","onLoadedData","onLoadedDataCapture","onLoadedMetadata","onLoadedMetadataCapture","onLoadStart","onLoadStartCapture","onPause","onPauseCapture","onPlay","onPlayCapture","onPlaying","onPlayingCapture","onProgress","onProgressCapture","onRateChange","onRateChangeCapture","onSeeked","onSeekedCapture","onSeeking","onSeekingCapture","onStalled","onStalledCapture","onSuspend","onSuspendCapture","onTimeUpdate","onTimeUpdateCapture","onVolumeChange","onVolumeChangeCapture","onWaiting","onWaitingCapture","onAuxClick","onAuxClickCapture","onClick","onClickCapture","onContextMenu","onContextMenuCapture","onDoubleClick","onDoubleClickCapture","onDrag","onDragCapture","onDragEnd","onDragEndCapture","onDragEnter","onDragEnterCapture","onDragExit","onDragExitCapture","onDragLeave","onDragLeaveCapture","onDragOver","onDragOverCapture","onDragStart","onDragStartCapture","onDrop","onDropCapture","onMouseDown","onMouseDownCapture","onMouseEnter","onMouseLeave","onMouseMove","onMouseMoveCapture","onMouseOut","onMouseOutCapture","onMouseOver","onMouseOverCapture","onMouseUp","onMouseUpCapture","onSelect","onSelectCapture","onTouchCancel","onTouchCancelCapture","onTouchEnd","onTouchEndCapture","onTouchMove","onTouchMoveCapture","onTouchStart","onTouchStartCapture","onPointerDown","onPointerDownCapture","onPointerMove","onPointerMoveCapture","onPointerUp","onPointerUpCapture","onPointerCancel","onPointerCancelCapture","onPointerEnter","onPointerEnterCapture","onPointerLeave","onPointerLeaveCapture","onPointerOver","onPointerOverCapture","onPointerOut","onPointerOutCapture","onGotPointerCapture","onGotPointerCaptureCapture","onLostPointerCapture","onLostPointerCaptureCapture","onScroll","onScrollCapture","onWheel","onWheelCapture","onAnimationStart","onAnimationStartCapture","onAnimationEnd","onAnimationEndCapture","onAnimationIteration","onAnimationIterationCapture","onTransitionEnd","onTransitionEndCapture"];function jv(e){if(typeof e!="string")return!1;var t=az;return t.includes(e)}var iz=["aria-activedescendant","aria-atomic","aria-autocomplete","aria-busy","aria-checked","aria-colcount","aria-colindex","aria-colspan","aria-controls","aria-current","aria-describedby","aria-details","aria-disabled","aria-errormessage","aria-expanded","aria-flowto","aria-haspopup","aria-hidden","aria-invalid","aria-keyshortcuts","aria-label","aria-labelledby","aria-level","aria-live","aria-modal","aria-multiline","aria-multiselectable","aria-orientation","aria-owns","aria-placeholder","aria-posinset","aria-pressed","aria-readonly","aria-relevant","aria-required","aria-roledescription","aria-rowcount","aria-rowindex","aria-rowspan","aria-selected","aria-setsize","aria-sort","aria-valuemax","aria-valuemin","aria-valuenow","aria-valuetext","className","color","height","id","lang","max","media","method","min","name","style","target","width","role","tabIndex","accentHeight","accumulate","additive","alignmentBaseline","allowReorder","alphabetic","amplitude","arabicForm","ascent","attributeName","attributeType","autoReverse","azimuth","baseFrequency","baselineShift","baseProfile","bbox","begin","bias","by","calcMode","capHeight","clip","clipPath","clipPathUnits","clipRule","colorInterpolation","colorInterpolationFilters","colorProfile","colorRendering","contentScriptType","contentStyleType","cursor","cx","cy","d","decelerate","descent","diffuseConstant","direction","display","divisor","dominantBaseline","dur","dx","dy","edgeMode","elevation","enableBackground","end","exponent","externalResourcesRequired","fill","fillOpacity","fillRule","filter","filterRes","filterUnits","floodColor","floodOpacity","focusable","fontFamily","fontSize","fontSizeAdjust","fontStretch","fontStyle","fontVariant","fontWeight","format","from","fx","fy","g1","g2","glyphName","glyphOrientationHorizontal","glyphOrientationVertical","glyphRef","gradientTransform","gradientUnits","hanging","horizAdvX","horizOriginX","href","ideographic","imageRendering","in2","in","intercept","k1","k2","k3","k4","k","kernelMatrix","kernelUnitLength","kerning","keyPoints","keySplines","keyTimes","lengthAdjust","letterSpacing","lightingColor","limitingConeAngle","local","markerEnd","markerHeight","markerMid","markerStart","markerUnits","markerWidth","mask","maskContentUnits","maskUnits","mathematical","mode","numOctaves","offset","opacity","operator","order","orient","orientation","origin","overflow","overlinePosition","overlineThickness","paintOrder","panose1","pathLength","patternContentUnits","patternTransform","patternUnits","pointerEvents","pointsAtX","pointsAtY","pointsAtZ","preserveAlpha","preserveAspectRatio","primitiveUnits","r","radius","refX","refY","renderingIntent","repeatCount","repeatDur","requiredExtensions","requiredFeatures","restart","result","rotate","rx","ry","seed","shapeRendering","slope","spacing","specularConstant","specularExponent","speed","spreadMethod","startOffset","stdDeviation","stemh","stemv","stitchTiles","stopColor","stopOpacity","strikethroughPosition","strikethroughThickness","string","stroke","strokeDasharray","strokeDashoffset","strokeLinecap","strokeLinejoin","strokeMiterlimit","strokeOpacity","strokeWidth","surfaceScale","systemLanguage","tableValues","targetX","targetY","textAnchor","textDecoration","textLength","textRendering","to","transform","u1","u2","underlinePosition","underlineThickness","unicode","unicodeBidi","unicodeRange","unitsPerEm","vAlphabetic","values","vectorEffect","version","vertAdvY","vertOriginX","vertOriginY","vHanging","vIdeographic","viewTarget","visibility","vMathematical","widths","wordSpacing","writingMode","x1","x2","x","xChannelSelector","xHeight","xlinkActuate","xlinkArcrole","xlinkHref","xlinkRole","xlinkShow","xlinkTitle","xlinkType","xmlBase","xmlLang","xmlns","xmlnsXlink","xmlSpace","y1","y2","y","yChannelSelector","z","zoomAndPan","ref","key","angle"];function YA(e){if(typeof e!="string")return!1;var t=iz;return t.includes(e)}function GA(e){return typeof e=="string"&&e.startsWith("data-")}function br(e){var t=Object.entries(e).filter(n=>{var[a]=n;return YA(a)||GA(a)});return Object.fromEntries(t)}function Of(e){if(e==null)return null;if(x.isValidElement(e)&&typeof e.props=="object"&&e.props!==null){var t=e.props;return br(t)}return typeof e=="object"&&!Array.isArray(e)?br(e):null}function qn(e){var t=Object.entries(e).filter(n=>{var[a]=n;return YA(a)||GA(a)||jv(a)});return Object.fromEntries(t)}function oz(e){return e==null?null:x.isValidElement(e)?qn(e.props):typeof e=="object"&&!Array.isArray(e)?qn(e):null}var lz=["children","width","height","viewBox","className","style","title","desc"];function pm(){return pm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},pm.apply(null,arguments)}function uz(e,t){if(e==null)return{};var n,a,o=sz(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function sz(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var XA=x.forwardRef((e,t)=>{var{children:n,width:a,height:o,viewBox:u,className:c,style:f,title:d,desc:h}=e,p=uz(e,lz),m=u||{width:a,height:o,x:0,y:0},y=nt("recharts-surface",c);return x.createElement("svg",pm({},qn(p),{className:y,width:a,height:o,style:f,viewBox:"".concat(m.x," ").concat(m.y," ").concat(m.width," ").concat(m.height),ref:t}),x.createElement("title",null,d),x.createElement("desc",null,h),n)}),cz=["children","className"];function gm(){return gm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},gm.apply(null,arguments)}function fz(e,t){if(e==null)return{};var n,a,o=dz(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function dz(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var $o=x.forwardRef((e,t)=>{var{children:n,className:a}=e,o=fz(e,cz),u=nt("recharts-layer",a);return x.createElement("g",gm({className:u},qn(o),{ref:t}),n)}),hz=x.createContext(null);function ht(e){return function(){return e}}const mm=Math.PI,vm=2*mm,ui=1e-6,pz=vm-ui;function KA(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function gz(e){let t=Math.floor(e);if(!(t>=0))throw new Error(`invalid digits: ${e}`);if(t>15)return KA;const n=10**t;return function(a){this._+=a[0];for(let o=1,u=a.length;o<u;++o)this._+=Math.round(arguments[o]*n)/n+a[o]}}class mz{constructor(t){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=t==null?KA:gz(t)}moveTo(t,n){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(t,n){this._append`L${this._x1=+t},${this._y1=+n}`}quadraticCurveTo(t,n,a,o){this._append`Q${+t},${+n},${this._x1=+a},${this._y1=+o}`}bezierCurveTo(t,n,a,o,u,c){this._append`C${+t},${+n},${+a},${+o},${this._x1=+u},${this._y1=+c}`}arcTo(t,n,a,o,u){if(t=+t,n=+n,a=+a,o=+o,u=+u,u<0)throw new Error(`negative radius: ${u}`);let c=this._x1,f=this._y1,d=a-t,h=o-n,p=c-t,m=f-n,y=p*p+m*m;if(this._x1===null)this._append`M${this._x1=t},${this._y1=n}`;else if(y>ui)if(!(Math.abs(m*d-h*p)>ui)||!u)this._append`L${this._x1=t},${this._y1=n}`;else{let b=a-c,A=o-f,S=d*d+h*h,E=b*b+A*A,j=Math.sqrt(S),M=Math.sqrt(y),k=u*Math.tan((mm-Math.acos((S+y-E)/(2*j*M)))/2),R=k/M,D=k/j;Math.abs(R-1)>ui&&this._append`L${t+R*p},${n+R*m}`,this._append`A${u},${u},0,0,${+(m*b>p*A)},${this._x1=t+D*d},${this._y1=n+D*h}`}}arc(t,n,a,o,u,c){if(t=+t,n=+n,a=+a,c=!!c,a<0)throw new Error(`negative radius: ${a}`);let f=a*Math.cos(o),d=a*Math.sin(o),h=t+f,p=n+d,m=1^c,y=c?o-u:u-o;this._x1===null?this._append`M${h},${p}`:(Math.abs(this._x1-h)>ui||Math.abs(this._y1-p)>ui)&&this._append`L${h},${p}`,a&&(y<0&&(y=y%vm+vm),y>pz?this._append`A${a},${a},0,1,${m},${t-f},${n-d}A${a},${a},0,1,${m},${this._x1=h},${this._y1=p}`:y>ui&&this._append`A${a},${a},0,${+(y>=mm)},${m},${this._x1=t+a*Math.cos(u)},${this._y1=n+a*Math.sin(u)}`)}rect(t,n,a,o){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${a=+a}v${+o}h${-a}Z`}toString(){return this._}}function VA(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{const a=Math.floor(n);if(!(a>=0))throw new RangeError(`invalid digits: ${n}`);t=a}return e},()=>new mz(t)}function Cv(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function FA(e){this._context=e}FA.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:this._context.lineTo(e,t);break}}};function Tf(e){return new FA(e)}function ZA(e){return e[0]}function QA(e){return e[1]}function WA(e,t){var n=ht(!0),a=null,o=Tf,u=null,c=VA(f);e=typeof e=="function"?e:e===void 0?ZA:ht(e),t=typeof t=="function"?t:t===void 0?QA:ht(t);function f(d){var h,p=(d=Cv(d)).length,m,y=!1,b;for(a==null&&(u=o(b=c())),h=0;h<=p;++h)!(h<p&&n(m=d[h],h,d))===y&&((y=!y)?u.lineStart():u.lineEnd()),y&&u.point(+e(m,h,d),+t(m,h,d));if(b)return u=null,b+""||null}return f.x=function(d){return arguments.length?(e=typeof d=="function"?d:ht(+d),f):e},f.y=function(d){return arguments.length?(t=typeof d=="function"?d:ht(+d),f):t},f.defined=function(d){return arguments.length?(n=typeof d=="function"?d:ht(!!d),f):n},f.curve=function(d){return arguments.length?(o=d,a!=null&&(u=o(a)),f):o},f.context=function(d){return arguments.length?(d==null?a=u=null:u=o(a=d),f):a},f}function rc(e,t,n){var a=null,o=ht(!0),u=null,c=Tf,f=null,d=VA(h);e=typeof e=="function"?e:e===void 0?ZA:ht(+e),t=typeof t=="function"?t:ht(t===void 0?0:+t),n=typeof n=="function"?n:n===void 0?QA:ht(+n);function h(m){var y,b,A,S=(m=Cv(m)).length,E,j=!1,M,k=new Array(S),R=new Array(S);for(u==null&&(f=c(M=d())),y=0;y<=S;++y){if(!(y<S&&o(E=m[y],y,m))===j)if(j=!j)b=y,f.areaStart(),f.lineStart();else{for(f.lineEnd(),f.lineStart(),A=y-1;A>=b;--A)f.point(k[A],R[A]);f.lineEnd(),f.areaEnd()}j&&(k[y]=+e(E,y,m),R[y]=+t(E,y,m),f.point(a?+a(E,y,m):k[y],n?+n(E,y,m):R[y]))}if(M)return f=null,M+""||null}function p(){return WA().defined(o).curve(c).context(u)}return h.x=function(m){return arguments.length?(e=typeof m=="function"?m:ht(+m),a=null,h):e},h.x0=function(m){return arguments.length?(e=typeof m=="function"?m:ht(+m),h):e},h.x1=function(m){return arguments.length?(a=m==null?null:typeof m=="function"?m:ht(+m),h):a},h.y=function(m){return arguments.length?(t=typeof m=="function"?m:ht(+m),n=null,h):t},h.y0=function(m){return arguments.length?(t=typeof m=="function"?m:ht(+m),h):t},h.y1=function(m){return arguments.length?(n=m==null?null:typeof m=="function"?m:ht(+m),h):n},h.lineX0=h.lineY0=function(){return p().x(e).y(t)},h.lineY1=function(){return p().x(e).y(n)},h.lineX1=function(){return p().x(a).y(t)},h.defined=function(m){return arguments.length?(o=typeof m=="function"?m:ht(!!m),h):o},h.curve=function(m){return arguments.length?(c=m,u!=null&&(f=c(u)),h):c},h.context=function(m){return arguments.length?(m==null?u=f=null:f=c(u=m),h):u},h}class JA{constructor(t,n){this._context=t,this._x=n}areaStart(){this._line=0}areaEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line}point(t,n){switch(t=+t,n=+n,this._point){case 0:{this._point=1,this._line?this._context.lineTo(t,n):this._context.moveTo(t,n);break}case 1:this._point=2;default:{this._x?this._context.bezierCurveTo(this._x0=(this._x0+t)/2,this._y0,this._x0,n,t,n):this._context.bezierCurveTo(this._x0,this._y0=(this._y0+n)/2,t,this._y0,t,n);break}}this._x0=t,this._y0=n}}function vz(e){return new JA(e,!0)}function yz(e){return new JA(e,!1)}function Nc(){}function $c(e,t,n){e._context.bezierCurveTo((2*e._x0+e._x1)/3,(2*e._y0+e._y1)/3,(e._x0+2*e._x1)/3,(e._y0+2*e._y1)/3,(e._x0+4*e._x1+t)/6,(e._y0+4*e._y1+n)/6)}function eO(e){this._context=e}eO.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:$c(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:$c(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function bz(e){return new eO(e)}function tO(e){this._context=e}tO.prototype={areaStart:Nc,areaEnd:Nc,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._y0=this._y1=this._y2=this._y3=this._y4=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x2,this._y2),this._context.closePath();break}case 2:{this._context.moveTo((this._x2+2*this._x3)/3,(this._y2+2*this._y3)/3),this._context.lineTo((this._x3+2*this._x2)/3,(this._y3+2*this._y2)/3),this._context.closePath();break}case 3:{this.point(this._x2,this._y2),this.point(this._x3,this._y3),this.point(this._x4,this._y4);break}}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x2=e,this._y2=t;break;case 1:this._point=2,this._x3=e,this._y3=t;break;case 2:this._point=3,this._x4=e,this._y4=t,this._context.moveTo((this._x0+4*this._x1+e)/6,(this._y0+4*this._y1+t)/6);break;default:$c(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function xz(e){return new tO(e)}function nO(e){this._context=e}nO.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3;var n=(this._x0+4*this._x1+e)/6,a=(this._y0+4*this._y1+t)/6;this._line?this._context.lineTo(n,a):this._context.moveTo(n,a);break;case 3:this._point=4;default:$c(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function wz(e){return new nO(e)}function rO(e){this._context=e}rO.prototype={areaStart:Nc,areaEnd:Nc,lineStart:function(){this._point=0},lineEnd:function(){this._point&&this._context.closePath()},point:function(e,t){e=+e,t=+t,this._point?this._context.lineTo(e,t):(this._point=1,this._context.moveTo(e,t))}};function Sz(e){return new rO(e)}function gw(e){return e<0?-1:1}function mw(e,t,n){var a=e._x1-e._x0,o=t-e._x1,u=(e._y1-e._y0)/(a||o<0&&-0),c=(n-e._y1)/(o||a<0&&-0),f=(u*o+c*a)/(a+o);return(gw(u)+gw(c))*Math.min(Math.abs(u),Math.abs(c),.5*Math.abs(f))||0}function vw(e,t){var n=e._x1-e._x0;return n?(3*(e._y1-e._y0)/n-t)/2:t}function _p(e,t,n){var a=e._x0,o=e._y0,u=e._x1,c=e._y1,f=(u-a)/3;e._context.bezierCurveTo(a+f,o+f*t,u-f,c-f*n,u,c)}function Lc(e){this._context=e}Lc.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:_p(this,this._t0,vw(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){var n=NaN;if(e=+e,t=+t,!(e===this._x1&&t===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,_p(this,vw(this,n=mw(this,e,t)),n);break;default:_p(this,this._t0,n=mw(this,e,t));break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t,this._t0=n}}};function aO(e){this._context=new iO(e)}(aO.prototype=Object.create(Lc.prototype)).point=function(e,t){Lc.prototype.point.call(this,t,e)};function iO(e){this._context=e}iO.prototype={moveTo:function(e,t){this._context.moveTo(t,e)},closePath:function(){this._context.closePath()},lineTo:function(e,t){this._context.lineTo(t,e)},bezierCurveTo:function(e,t,n,a,o,u){this._context.bezierCurveTo(t,e,a,n,u,o)}};function Ez(e){return new Lc(e)}function Az(e){return new aO(e)}function oO(e){this._context=e}oO.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=[],this._y=[]},lineEnd:function(){var e=this._x,t=this._y,n=e.length;if(n)if(this._line?this._context.lineTo(e[0],t[0]):this._context.moveTo(e[0],t[0]),n===2)this._context.lineTo(e[1],t[1]);else for(var a=yw(e),o=yw(t),u=0,c=1;c<n;++u,++c)this._context.bezierCurveTo(a[0][u],o[0][u],a[1][u],o[1][u],e[c],t[c]);(this._line||this._line!==0&&n===1)&&this._context.closePath(),this._line=1-this._line,this._x=this._y=null},point:function(e,t){this._x.push(+e),this._y.push(+t)}};function yw(e){var t,n=e.length-1,a,o=new Array(n),u=new Array(n),c=new Array(n);for(o[0]=0,u[0]=2,c[0]=e[0]+2*e[1],t=1;t<n-1;++t)o[t]=1,u[t]=4,c[t]=4*e[t]+2*e[t+1];for(o[n-1]=2,u[n-1]=7,c[n-1]=8*e[n-1]+e[n],t=1;t<n;++t)a=o[t]/u[t-1],u[t]-=a,c[t]-=a*c[t-1];for(o[n-1]=c[n-1]/u[n-1],t=n-2;t>=0;--t)o[t]=(c[t]-o[t+1])/u[t];for(u[n-1]=(e[n]+o[n-1])/2,t=0;t<n-1;++t)u[t]=2*e[t+1]-o[t+1];return[o,u]}function Oz(e){return new oO(e)}function jf(e,t){this._context=e,this._t=t}jf.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=this._y=NaN,this._point=0},lineEnd:function(){0<this._t&&this._t<1&&this._point===2&&this._context.lineTo(this._x,this._y),(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line>=0&&(this._t=1-this._t,this._line=1-this._line)},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:{if(this._t<=0)this._context.lineTo(this._x,t),this._context.lineTo(e,t);else{var n=this._x*(1-this._t)+e*this._t;this._context.lineTo(n,this._y),this._context.lineTo(n,t)}break}}this._x=e,this._y=t}};function Tz(e){return new jf(e,.5)}function jz(e){return new jf(e,0)}function Cz(e){return new jf(e,1)}function jo(e,t){if((c=e.length)>1)for(var n=1,a,o,u=e[t[0]],c,f=u.length;n<c;++n)for(o=u,u=e[t[n]],a=0;a<f;++a)u[a][1]+=u[a][0]=isNaN(o[a][1])?o[a][0]:o[a][1]}function ym(e){for(var t=e.length,n=new Array(t);--t>=0;)n[t]=t;return n}function Mz(e,t){return e[t]}function kz(e){const t=[];return t.key=e,t}function _z(){var e=ht([]),t=ym,n=jo,a=Mz;function o(u){var c=Array.from(e.apply(this,arguments),kz),f,d=c.length,h=-1,p;for(const m of u)for(f=0,++h;f<d;++f)(c[f][h]=[0,+a(m,c[f].key,h,u)]).data=m;for(f=0,p=Cv(t(c));f<d;++f)c[p[f]].index=f;return n(c,p),c}return o.keys=function(u){return arguments.length?(e=typeof u=="function"?u:ht(Array.from(u)),o):e},o.value=function(u){return arguments.length?(a=typeof u=="function"?u:ht(+u),o):a},o.order=function(u){return arguments.length?(t=u==null?ym:typeof u=="function"?u:ht(Array.from(u)),o):t},o.offset=function(u){return arguments.length?(n=u??jo,o):n},o}function Dz(e,t){if((a=e.length)>0){for(var n,a,o=0,u=e[0].length,c;o<u;++o){for(c=n=0;n<a;++n)c+=e[n][o][1]||0;if(c)for(n=0;n<a;++n)e[n][o][1]/=c}jo(e,t)}}function zz(e,t){if((o=e.length)>0){for(var n=0,a=e[t[0]],o,u=a.length;n<u;++n){for(var c=0,f=0;c<o;++c)f+=e[c][n][1]||0;a[n][1]+=a[n][0]=-f/2}jo(e,t)}}function Pz(e,t){if(!(!((c=e.length)>0)||!((u=(o=e[t[0]]).length)>0))){for(var n=0,a=1,o,u,c;a<u;++a){for(var f=0,d=0,h=0;f<c;++f){for(var p=e[t[f]],m=p[a][1]||0,y=p[a-1][1]||0,b=(m-y)/2,A=0;A<f;++A){var S=e[t[A]],E=S[a][1]||0,j=S[a-1][1]||0;b+=E-j}d+=m,h+=b*m}o[a-1][1]+=o[a-1][0]=n,d&&(n-=h/d)}o[a-1][1]+=o[a-1][0]=n,jo(e,t)}}var Dp={},zp={},bw;function Rz(){return bw||(bw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==="__proto__"}e.isUnsafeProperty=t})(zp)),zp}var Pp={},xw;function lO(){return xw||(xw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){switch(typeof n){case"number":case"symbol":return!1;case"string":return n.includes(".")||n.includes("[")||n.includes("]")}}e.isDeepKey=t})(Pp)),Pp}var Rp={},ww;function Mv(){return ww||(ww=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="string"||typeof n=="symbol"?n:Object.is(n?.valueOf?.(),-0)?"-0":String(n)}e.toKey=t})(Rp)),Rp}var Np={},$p={},Sw;function Nz(){return Sw||(Sw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){if(n==null)return"";if(typeof n=="string")return n;if(Array.isArray(n))return n.map(t).join(",");const a=String(n);return a==="0"&&Object.is(Number(n),-0)?"-0":a}e.toString=t})($p)),$p}var Ew;function kv(){return Ew||(Ew=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Nz(),n=Mv();function a(o){if(Array.isArray(o))return o.map(n.toKey);if(typeof o=="symbol")return[o];o=t.toString(o);const u=[],c=o.length;if(c===0)return u;let f=0,d="",h="",p=!1;for(o.charCodeAt(0)===46&&(u.push(""),f++);f<c;){const m=o[f];h?m==="\\"&&f+1<c?(f++,d+=o[f]):m===h?h="":d+=m:p?m==='"'||m==="'"?h=m:m==="]"?(p=!1,u.push(d),d=""):d+=m:m==="["?(p=!0,d&&(u.push(d),d="")):m==="."?d&&(u.push(d),d=""):d+=m,f++}return d&&u.push(d),u}e.toPath=a})(Np)),Np}var Aw;function _v(){return Aw||(Aw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Rz(),n=lO(),a=Mv(),o=kv();function u(f,d,h){if(f==null)return h;switch(typeof d){case"string":{if(t.isUnsafeProperty(d))return h;const p=f[d];return p===void 0?n.isDeepKey(d)?u(f,o.toPath(d),h):h:p}case"number":case"symbol":{typeof d=="number"&&(d=a.toKey(d));const p=f[d];return p===void 0?h:p}default:{if(Array.isArray(d))return c(f,d,h);if(Object.is(d?.valueOf(),-0)?d="-0":d=String(d),t.isUnsafeProperty(d))return h;const p=f[d];return p===void 0?h:p}}}function c(f,d,h){if(d.length===0)return h;let p=f;for(let m=0;m<d.length;m++){if(p==null||t.isUnsafeProperty(d[m]))return h;p=p[d[m]]}return p===void 0?h:p}e.get=u})(Dp)),Dp}var Lp,Ow;function $z(){return Ow||(Ow=1,Lp=_v().get),Lp}var Lz=$z();const Cf=Oi(Lz);var Un=e=>e===0?0:e>0?1:-1,ir=e=>typeof e=="number"&&e!=+e,Zr=e=>typeof e=="string"&&e.indexOf("%")===e.length-1,we=e=>(typeof e=="number"||e instanceof Number)&&!ir(e),xr=e=>we(e)||typeof e=="string",Bz=0,cu=e=>{var t=++Bz;return"".concat(e||"").concat(t)},Ba=function(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1;if(!we(t)&&typeof t!="string")return a;var u;if(Zr(t)){if(n==null)return a;var c=t.indexOf("%");u=n*parseFloat(t.slice(0,c))/100}else u=+t;return ir(u)&&(u=a),o&&n!=null&&u>n&&(u=n),u},uO=e=>{if(!Array.isArray(e))return!1;for(var t=e.length,n={},a=0;a<t;a++)if(!n[e[a]])n[e[a]]=!0;else return!0;return!1};function Ur(e,t,n){return we(e)&&we(t)?e+n*(t-e):t}function sO(e,t,n){if(!(!e||!e.length))return e.find(a=>a&&(typeof t=="function"?t(a):Cf(a,t))===n)}var Dt=e=>e===null||typeof e>"u",Dv=e=>Dt(e)?e:"".concat(e.charAt(0).toUpperCase()).concat(e.slice(1)),zv=(e,t)=>{if(!e||typeof e=="function"||typeof e=="boolean")return null;var n=e;if(x.isValidElement(e)&&(n=e.props),typeof n!="object"&&typeof n!="function")return null;var a={};return Object.keys(n).forEach(o=>{jv(o)&&(a[o]=(u=>n[o](n,u)))}),a},Uz=(e,t,n)=>a=>(e(t,n,a),null),Iz=(e,t,n)=>{if(e===null||typeof e!="object"&&typeof e!="function")return null;var a=null;return Object.keys(e).forEach(o=>{var u=e[o];jv(o)&&typeof u=="function"&&(a||(a={}),a[o]=Uz(u,t,n))}),a},Bp={},Up={},Tw;function qz(){return Tw||(Tw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a){const o=new Map;for(let u=0;u<n.length;u++){const c=n[u],f=a(c);o.has(f)||o.set(f,c)}return Array.from(o.values())}e.uniqBy=t})(Up)),Up}var Ip={},jw;function cO(){return jw||(jw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n}e.identity=t})(Ip)),Ip}var qp={},Hp={},Yp={},Cw;function Hz(){return Cw||(Cw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Number.isSafeInteger(n)&&n>=0}e.isLength=t})(Yp)),Yp}var Mw;function Pv(){return Mw||(Mw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Hz();function n(a){return a!=null&&typeof a!="function"&&t.isLength(a.length)}e.isArrayLike=n})(Hp)),Hp}var Gp={},kw;function Yz(){return kw||(kw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="object"&&n!==null}e.isObjectLike=t})(Gp)),Gp}var _w;function Gz(){return _w||(_w=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Pv(),n=Yz();function a(o){return n.isObjectLike(o)&&t.isArrayLike(o)}e.isArrayLikeObject=a})(qp)),qp}var Xp={},Kp={},Dw;function Xz(){return Dw||(Dw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=_v();function n(a){return function(o){return t.get(o,a)}}e.property=n})(Kp)),Kp}var Vp={},Fp={},Zp={},Qp={},zw;function fO(){return zw||(zw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n!==null&&(typeof n=="object"||typeof n=="function")}e.isObject=t})(Qp)),Qp}var Wp={},Pw;function dO(){return Pw||(Pw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null||typeof n!="object"&&typeof n!="function"}e.isPrimitive=t})(Wp)),Wp}var Jp={},Rw;function hO(){return Rw||(Rw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a){return n===a||Number.isNaN(n)&&Number.isNaN(a)}e.eq=t})(Jp)),Jp}var Nw;function Kz(){return Nw||(Nw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Rv(),n=fO(),a=dO(),o=hO();function u(m,y,b){return typeof b!="function"?t.isMatch(m,y):c(m,y,function A(S,E,j,M,k,R){const D=b(S,E,j,M,k,R);return D!==void 0?!!D:c(S,E,A,R)},new Map)}function c(m,y,b,A){if(y===m)return!0;switch(typeof y){case"object":return f(m,y,b,A);case"function":return Object.keys(y).length>0?c(m,{...y},b,A):o.eq(m,y);default:return n.isObject(m)?typeof y=="string"?y==="":!0:o.eq(m,y)}}function f(m,y,b,A){if(y==null)return!0;if(Array.isArray(y))return h(m,y,b,A);if(y instanceof Map)return d(m,y,b,A);if(y instanceof Set)return p(m,y,b,A);const S=Object.keys(y);if(m==null)return S.length===0;if(S.length===0)return!0;if(A&&A.has(y))return A.get(y)===m;A&&A.set(y,m);try{for(let E=0;E<S.length;E++){const j=S[E];if(!a.isPrimitive(m)&&!(j in m)||y[j]===void 0&&m[j]!==void 0||y[j]===null&&m[j]!==null||!b(m[j],y[j],j,m,y,A))return!1}return!0}finally{A&&A.delete(y)}}function d(m,y,b,A){if(y.size===0)return!0;if(!(m instanceof Map))return!1;for(const[S,E]of y.entries()){const j=m.get(S);if(b(j,E,S,m,y,A)===!1)return!1}return!0}function h(m,y,b,A){if(y.length===0)return!0;if(!Array.isArray(m))return!1;const S=new Set;for(let E=0;E<y.length;E++){const j=y[E];let M=!1;for(let k=0;k<m.length;k++){if(S.has(k))continue;const R=m[k];let D=!1;if(b(R,j,E,m,y,A)&&(D=!0),D){S.add(k),M=!0;break}}if(!M)return!1}return!0}function p(m,y,b,A){return y.size===0?!0:m instanceof Set?h([...m],[...y],b,A):!1}e.isMatchWith=u,e.isSetMatch=p})(Zp)),Zp}var $w;function Rv(){return $w||($w=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Kz();function n(a,o){return t.isMatchWith(a,o,()=>{})}e.isMatch=n})(Fp)),Fp}var eg={},tg={},ng={},Lw;function Vz(){return Lw||(Lw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Object.getOwnPropertySymbols(n).filter(a=>Object.prototype.propertyIsEnumerable.call(n,a))}e.getSymbols=t})(ng)),ng}var rg={},Bw;function pO(){return Bw||(Bw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null?n===void 0?"[object Undefined]":"[object Null]":Object.prototype.toString.call(n)}e.getTag=t})(rg)),rg}var ag={},Uw;function gO(){return Uw||(Uw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t="[object RegExp]",n="[object String]",a="[object Number]",o="[object Boolean]",u="[object Arguments]",c="[object Symbol]",f="[object Date]",d="[object Map]",h="[object Set]",p="[object Array]",m="[object Function]",y="[object ArrayBuffer]",b="[object Object]",A="[object Error]",S="[object DataView]",E="[object Uint8Array]",j="[object Uint8ClampedArray]",M="[object Uint16Array]",k="[object Uint32Array]",R="[object BigUint64Array]",D="[object Int8Array]",$="[object Int16Array]",B="[object Int32Array]",Y="[object BigInt64Array]",F="[object Float32Array]",ie="[object Float64Array]";e.argumentsTag=u,e.arrayBufferTag=y,e.arrayTag=p,e.bigInt64ArrayTag=Y,e.bigUint64ArrayTag=R,e.booleanTag=o,e.dataViewTag=S,e.dateTag=f,e.errorTag=A,e.float32ArrayTag=F,e.float64ArrayTag=ie,e.functionTag=m,e.int16ArrayTag=$,e.int32ArrayTag=B,e.int8ArrayTag=D,e.mapTag=d,e.numberTag=a,e.objectTag=b,e.regexpTag=t,e.setTag=h,e.stringTag=n,e.symbolTag=c,e.uint16ArrayTag=M,e.uint32ArrayTag=k,e.uint8ArrayTag=E,e.uint8ClampedArrayTag=j})(ag)),ag}var ig={},Iw;function Fz(){return Iw||(Iw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}e.isTypedArray=t})(ig)),ig}var qw;function mO(){return qw||(qw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Vz(),n=pO(),a=gO(),o=dO(),u=Fz();function c(p,m){return f(p,void 0,p,new Map,m)}function f(p,m,y,b=new Map,A=void 0){const S=A?.(p,m,y,b);if(S!==void 0)return S;if(o.isPrimitive(p))return p;if(b.has(p))return b.get(p);if(Array.isArray(p)){const E=new Array(p.length);b.set(p,E);for(let j=0;j<p.length;j++)E[j]=f(p[j],j,y,b,A);return Object.hasOwn(p,"index")&&(E.index=p.index),Object.hasOwn(p,"input")&&(E.input=p.input),E}if(p instanceof Date)return new Date(p.getTime());if(p instanceof RegExp){const E=new RegExp(p.source,p.flags);return E.lastIndex=p.lastIndex,E}if(p instanceof Map){const E=new Map;b.set(p,E);for(const[j,M]of p)E.set(j,f(M,j,y,b,A));return E}if(p instanceof Set){const E=new Set;b.set(p,E);for(const j of p)E.add(f(j,void 0,y,b,A));return E}if(typeof Buffer<"u"&&Buffer.isBuffer(p))return p.subarray();if(u.isTypedArray(p)){const E=new(Object.getPrototypeOf(p)).constructor(p.length);b.set(p,E);for(let j=0;j<p.length;j++)E[j]=f(p[j],j,y,b,A);return E}if(p instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&p instanceof SharedArrayBuffer)return p.slice(0);if(p instanceof DataView){const E=new DataView(p.buffer.slice(0),p.byteOffset,p.byteLength);return b.set(p,E),d(E,p,y,b,A),E}if(typeof File<"u"&&p instanceof File){const E=new File([p],p.name,{type:p.type});return b.set(p,E),d(E,p,y,b,A),E}if(typeof Blob<"u"&&p instanceof Blob){const E=new Blob([p],{type:p.type});return b.set(p,E),d(E,p,y,b,A),E}if(p instanceof Error){const E=new p.constructor;return b.set(p,E),E.message=p.message,E.name=p.name,E.stack=p.stack,E.cause=p.cause,d(E,p,y,b,A),E}if(p instanceof Boolean){const E=new Boolean(p.valueOf());return b.set(p,E),d(E,p,y,b,A),E}if(p instanceof Number){const E=new Number(p.valueOf());return b.set(p,E),d(E,p,y,b,A),E}if(p instanceof String){const E=new String(p.valueOf());return b.set(p,E),d(E,p,y,b,A),E}if(typeof p=="object"&&h(p)){const E=Object.create(Object.getPrototypeOf(p));return b.set(p,E),d(E,p,y,b,A),E}return p}function d(p,m,y=p,b,A){const S=[...Object.keys(m),...t.getSymbols(m)];for(let E=0;E<S.length;E++){const j=S[E],M=Object.getOwnPropertyDescriptor(p,j);(M==null||M.writable)&&(p[j]=f(m[j],j,y,b,A))}}function h(p){switch(n.getTag(p)){case a.argumentsTag:case a.arrayTag:case a.arrayBufferTag:case a.dataViewTag:case a.booleanTag:case a.dateTag:case a.float32ArrayTag:case a.float64ArrayTag:case a.int8ArrayTag:case a.int16ArrayTag:case a.int32ArrayTag:case a.mapTag:case a.numberTag:case a.objectTag:case a.regexpTag:case a.setTag:case a.stringTag:case a.symbolTag:case a.uint8ArrayTag:case a.uint8ClampedArrayTag:case a.uint16ArrayTag:case a.uint32ArrayTag:return!0;default:return!1}}e.cloneDeepWith=c,e.cloneDeepWithImpl=f,e.copyProperties=d})(tg)),tg}var Hw;function Zz(){return Hw||(Hw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=mO();function n(a){return t.cloneDeepWithImpl(a,void 0,a,new Map,void 0)}e.cloneDeep=n})(eg)),eg}var Yw;function Qz(){return Yw||(Yw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Rv(),n=Zz();function a(o){return o=n.cloneDeep(o),u=>t.isMatch(u,o)}e.matches=a})(Vp)),Vp}var og={},lg={},ug={},Gw;function Wz(){return Gw||(Gw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=mO(),n=gO();function a(o,u){return t.cloneDeepWith(o,(c,f,d,h)=>{const p=u?.(c,f,d,h);if(p!==void 0)return p;if(typeof o=="object")switch(Object.prototype.toString.call(o)){case n.numberTag:case n.stringTag:case n.booleanTag:{const m=new o.constructor(o?.valueOf());return t.copyProperties(m,o),m}case n.argumentsTag:{const m={};return t.copyProperties(m,o),m.length=o.length,m[Symbol.iterator]=o[Symbol.iterator],m}default:return}})}e.cloneDeepWith=a})(ug)),ug}var Xw;function Jz(){return Xw||(Xw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Wz();function n(a){return t.cloneDeepWith(a)}e.cloneDeep=n})(lg)),lg}var sg={},cg={},Kw;function vO(){return Kw||(Kw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=/^(?:0|[1-9]\d*)$/;function n(a,o=Number.MAX_SAFE_INTEGER){switch(typeof a){case"number":return Number.isInteger(a)&&a>=0&&a<o;case"symbol":return!1;case"string":return t.test(a)}}e.isIndex=n})(cg)),cg}var fg={},Vw;function e8(){return Vw||(Vw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=pO();function n(a){return a!==null&&typeof a=="object"&&t.getTag(a)==="[object Arguments]"}e.isArguments=n})(fg)),fg}var Fw;function t8(){return Fw||(Fw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=lO(),n=vO(),a=e8(),o=kv();function u(c,f){let d;if(Array.isArray(f)?d=f:typeof f=="string"&&t.isDeepKey(f)&&c?.[f]==null?d=o.toPath(f):d=[f],d.length===0)return!1;let h=c;for(let p=0;p<d.length;p++){const m=d[p];if((h==null||!Object.hasOwn(h,m))&&!((Array.isArray(h)||a.isArguments(h))&&n.isIndex(m)&&m<h.length))return!1;h=h[m]}return!0}e.has=u})(sg)),sg}var Zw;function n8(){return Zw||(Zw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Rv(),n=Mv(),a=Jz(),o=_v(),u=t8();function c(f,d){switch(typeof f){case"object":{Object.is(f?.valueOf(),-0)&&(f="-0");break}case"number":{f=n.toKey(f);break}}return d=a.cloneDeep(d),function(h){const p=o.get(h,f);return p===void 0?u.has(h,f):d===void 0?p===void 0:t.isMatch(p,d)}}e.matchesProperty=c})(og)),og}var Qw;function r8(){return Qw||(Qw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=cO(),n=Xz(),a=Qz(),o=n8();function u(c){if(c==null)return t.identity;switch(typeof c){case"function":return c;case"object":return Array.isArray(c)&&c.length===2?o.matchesProperty(c[0],c[1]):a.matches(c);case"string":case"symbol":case"number":return n.property(c)}}e.iteratee=u})(Xp)),Xp}var Ww;function a8(){return Ww||(Ww=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=qz(),n=cO(),a=Gz(),o=r8();function u(c,f=n.identity){return a.isArrayLikeObject(c)?t.uniqBy(Array.from(c),o.iteratee(f)):[]}e.uniqBy=u})(Bp)),Bp}var dg,Jw;function i8(){return Jw||(Jw=1,dg=a8().uniqBy),dg}var o8=i8();const eS=Oi(o8);function l8(e,t,n){return t===!0?eS(e,n):typeof t=="function"?eS(e,t):e}var hg={exports:{}},pg={},gg={exports:{}},mg={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tS;function u8(){if(tS)return mg;tS=1;var e=bf();function t(m,y){return m===y&&(m!==0||1/m===1/y)||m!==m&&y!==y}var n=typeof Object.is=="function"?Object.is:t,a=e.useState,o=e.useEffect,u=e.useLayoutEffect,c=e.useDebugValue;function f(m,y){var b=y(),A=a({inst:{value:b,getSnapshot:y}}),S=A[0].inst,E=A[1];return u(function(){S.value=b,S.getSnapshot=y,d(S)&&E({inst:S})},[m,b,y]),o(function(){return d(S)&&E({inst:S}),m(function(){d(S)&&E({inst:S})})},[m]),c(b),b}function d(m){var y=m.getSnapshot;m=m.value;try{var b=y();return!n(m,b)}catch{return!0}}function h(m,y){return y()}var p=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?h:f;return mg.useSyncExternalStore=e.useSyncExternalStore!==void 0?e.useSyncExternalStore:p,mg}var nS;function s8(){return nS||(nS=1,gg.exports=u8()),gg.exports}/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rS;function c8(){if(rS)return pg;rS=1;var e=bf(),t=s8();function n(h,p){return h===p&&(h!==0||1/h===1/p)||h!==h&&p!==p}var a=typeof Object.is=="function"?Object.is:n,o=t.useSyncExternalStore,u=e.useRef,c=e.useEffect,f=e.useMemo,d=e.useDebugValue;return pg.useSyncExternalStoreWithSelector=function(h,p,m,y,b){var A=u(null);if(A.current===null){var S={hasValue:!1,value:null};A.current=S}else S=A.current;A=f(function(){function j($){if(!M){if(M=!0,k=$,$=y($),b!==void 0&&S.hasValue){var B=S.value;if(b(B,$))return R=B}return R=$}if(B=R,a(k,$))return B;var Y=y($);return b!==void 0&&b(B,Y)?(k=$,B):(k=$,R=Y)}var M=!1,k,R,D=m===void 0?null:m;return[function(){return j(p())},D===null?void 0:function(){return j(D())}]},[p,m,y,b]);var E=o(h,A[0],A[1]);return c(function(){S.hasValue=!0,S.value=E},[E]),d(E),E},pg}var aS;function f8(){return aS||(aS=1,hg.exports=c8()),hg.exports}var d8=f8(),Nv=x.createContext(null),h8=e=>e,Kt=()=>{var e=x.useContext(Nv);return e?e.store.dispatch:h8},_c=()=>{},p8=()=>_c,g8=(e,t)=>e===t;function me(e){var t=x.useContext(Nv);return d8.useSyncExternalStoreWithSelector(t?t.subscription.addNestedSub:p8,t?t.store.getState:_c,t?t.store.getState:_c,t?e:_c,g8)}function m8(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function v8(e,t=`expected an object, instead received ${typeof e}`){if(typeof e!="object")throw new TypeError(t)}function y8(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){const n=e.map(a=>typeof a=="function"?`function ${a.name||"unnamed"}()`:typeof a).join(", ");throw new TypeError(`${t}[${n}]`)}}var iS=e=>Array.isArray(e)?e:[e];function b8(e){const t=Array.isArray(e[0])?e[0]:e;return y8(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function x8(e,t){const n=[],{length:a}=e;for(let o=0;o<a;o++)n.push(e[o].apply(null,t));return n}var w8=class{constructor(e){this.value=e}deref(){return this.value}},S8=typeof WeakRef<"u"?WeakRef:w8,E8=0,oS=1;function ac(){return{s:E8,v:void 0,o:null,p:null}}function yO(e,t={}){let n=ac();const{resultEqualityCheck:a}=t;let o,u=0;function c(){let f=n;const{length:d}=arguments;for(let m=0,y=d;m<y;m++){const b=arguments[m];if(typeof b=="function"||typeof b=="object"&&b!==null){let A=f.o;A===null&&(f.o=A=new WeakMap);const S=A.get(b);S===void 0?(f=ac(),A.set(b,f)):f=S}else{let A=f.p;A===null&&(f.p=A=new Map);const S=A.get(b);S===void 0?(f=ac(),A.set(b,f)):f=S}}const h=f;let p;if(f.s===oS)p=f.v;else if(p=e.apply(null,arguments),u++,a){const m=o?.deref?.()??o;m!=null&&a(m,p)&&(p=m,u!==0&&u--),o=typeof p=="object"&&p!==null||typeof p=="function"?new S8(p):p}return h.s=oS,h.v=p,p}return c.clearCache=()=>{n=ac(),c.resetResultsCount()},c.resultsCount=()=>u,c.resetResultsCount=()=>{u=0},c}function A8(e,...t){const n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,a=(...o)=>{let u=0,c=0,f,d={},h=o.pop();typeof h=="object"&&(d=h,h=o.pop()),m8(h,`createSelector expects an output function after the inputs, but received: [${typeof h}]`);const p={...n,...d},{memoize:m,memoizeOptions:y=[],argsMemoize:b=yO,argsMemoizeOptions:A=[]}=p,S=iS(y),E=iS(A),j=b8(o),M=m(function(){return u++,h.apply(null,arguments)},...S),k=b(function(){c++;const D=x8(j,arguments);return f=M.apply(null,D),f},...E);return Object.assign(k,{resultFunc:h,memoizedResultFunc:M,dependencies:j,dependencyRecomputations:()=>c,resetDependencyRecomputations:()=>{c=0},lastResult:()=>f,recomputations:()=>u,resetRecomputations:()=>{u=0},memoize:m,argsMemoize:b})};return Object.assign(a,{withTypes:()=>a}),a}var X=A8(yO),O8=Object.assign((e,t=X)=>{v8(e,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`);const n=Object.keys(e),a=n.map(u=>e[u]);return t(a,(...u)=>u.reduce((c,f,d)=>(c[n[d]]=f,c),{}))},{withTypes:()=>O8}),vg={},yg={},bg={},lS;function T8(){return lS||(lS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(a){return typeof a=="symbol"?1:a===null?2:a===void 0?3:a!==a?4:0}const n=(a,o,u)=>{if(a!==o){const c=t(a),f=t(o);if(c===f&&c===0){if(a<o)return u==="desc"?1:-1;if(a>o)return u==="desc"?-1:1}return u==="desc"?f-c:c-f}return 0};e.compareValues=n})(bg)),bg}var xg={},wg={},uS;function bO(){return uS||(uS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="symbol"||n instanceof Symbol}e.isSymbol=t})(wg)),wg}var sS;function j8(){return sS||(sS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=bO(),n=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,a=/^\w*$/;function o(u,c){return Array.isArray(u)?!1:typeof u=="number"||typeof u=="boolean"||u==null||t.isSymbol(u)?!0:typeof u=="string"&&(a.test(u)||!n.test(u))||c!=null&&Object.hasOwn(c,u)}e.isKey=o})(xg)),xg}var cS;function C8(){return cS||(cS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=T8(),n=j8(),a=kv();function o(u,c,f,d){if(u==null)return[];f=d?void 0:f,Array.isArray(u)||(u=Object.values(u)),Array.isArray(c)||(c=c==null?[null]:[c]),c.length===0&&(c=[null]),Array.isArray(f)||(f=f==null?[]:[f]),f=f.map(b=>String(b));const h=(b,A)=>{let S=b;for(let E=0;E<A.length&&S!=null;++E)S=S[A[E]];return S},p=(b,A)=>A==null||b==null?A:typeof b=="object"&&"key"in b?Object.hasOwn(A,b.key)?A[b.key]:h(A,b.path):typeof b=="function"?b(A):Array.isArray(b)?h(A,b):typeof A=="object"?A[b]:A,m=c.map(b=>(Array.isArray(b)&&b.length===1&&(b=b[0]),b==null||typeof b=="function"||Array.isArray(b)||n.isKey(b)?b:{key:b,path:a.toPath(b)}));return u.map(b=>({original:b,criteria:m.map(A=>p(A,b))})).slice().sort((b,A)=>{for(let S=0;S<m.length;S++){const E=t.compareValues(b.criteria[S],A.criteria[S],f[S]);if(E!==0)return E}return 0}).map(b=>b.original)}e.orderBy=o})(yg)),yg}var Sg={},fS;function M8(){return fS||(fS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a=1){const o=[],u=Math.floor(a),c=(f,d)=>{for(let h=0;h<f.length;h++){const p=f[h];Array.isArray(p)&&d<u?c(p,d+1):o.push(p)}};return c(n,0),o}e.flatten=t})(Sg)),Sg}var Eg={},dS;function xO(){return dS||(dS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=vO(),n=Pv(),a=fO(),o=hO();function u(c,f,d){return a.isObject(d)&&(typeof f=="number"&&n.isArrayLike(d)&&t.isIndex(f)&&f<d.length||typeof f=="string"&&f in d)?o.eq(d[f],c):!1}e.isIterateeCall=u})(Eg)),Eg}var hS;function k8(){return hS||(hS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=C8(),n=M8(),a=xO();function o(u,...c){const f=c.length;return f>1&&a.isIterateeCall(u,c[0],c[1])?c=[]:f>2&&a.isIterateeCall(c[0],c[1],c[2])&&(c=[c[0]]),t.orderBy(u,n.flatten(c),["asc"])}e.sortBy=o})(vg)),vg}var Ag,pS;function _8(){return pS||(pS=1,Ag=k8().sortBy),Ag}var D8=_8();const Mf=Oi(D8);var wO=e=>e.legend.settings,z8=e=>e.legend.size,P8=e=>e.legend.payload;X([P8,wO],(e,t)=>{var{itemSorter:n}=t,a=e.flat(1);return n?Mf(a,n):a});var ic=1;function R8(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],[t,n]=x.useState({height:0,left:0,top:0,width:0}),a=x.useCallback(o=>{if(o!=null){var u=o.getBoundingClientRect(),c={height:u.height,left:u.left,top:u.top,width:u.width};(Math.abs(c.height-t.height)>ic||Math.abs(c.left-t.left)>ic||Math.abs(c.top-t.top)>ic||Math.abs(c.width-t.width)>ic)&&n({height:c.height,left:c.left,top:c.top,width:c.width})}},[t.width,t.height,t.top,t.left,...e]);return[t,a]}function Lt(e){return`Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var N8=typeof Symbol=="function"&&Symbol.observable||"@@observable",gS=N8,Og=()=>Math.random().toString(36).substring(7).split("").join("."),$8={INIT:`@@redux/INIT${Og()}`,REPLACE:`@@redux/REPLACE${Og()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${Og()}`},Bc=$8;function $v(e){if(typeof e!="object"||e===null)return!1;let t=e;for(;Object.getPrototypeOf(t)!==null;)t=Object.getPrototypeOf(t);return Object.getPrototypeOf(e)===t||Object.getPrototypeOf(e)===null}function SO(e,t,n){if(typeof e!="function")throw new Error(Lt(2));if(typeof t=="function"&&typeof n=="function"||typeof n=="function"&&typeof arguments[3]=="function")throw new Error(Lt(0));if(typeof t=="function"&&typeof n>"u"&&(n=t,t=void 0),typeof n<"u"){if(typeof n!="function")throw new Error(Lt(1));return n(SO)(e,t)}let a=e,o=t,u=new Map,c=u,f=0,d=!1;function h(){c===u&&(c=new Map,u.forEach((E,j)=>{c.set(j,E)}))}function p(){if(d)throw new Error(Lt(3));return o}function m(E){if(typeof E!="function")throw new Error(Lt(4));if(d)throw new Error(Lt(5));let j=!0;h();const M=f++;return c.set(M,E),function(){if(j){if(d)throw new Error(Lt(6));j=!1,h(),c.delete(M),u=null}}}function y(E){if(!$v(E))throw new Error(Lt(7));if(typeof E.type>"u")throw new Error(Lt(8));if(typeof E.type!="string")throw new Error(Lt(17));if(d)throw new Error(Lt(9));try{d=!0,o=a(o,E)}finally{d=!1}return(u=c).forEach(M=>{M()}),E}function b(E){if(typeof E!="function")throw new Error(Lt(10));a=E,y({type:Bc.REPLACE})}function A(){const E=m;return{subscribe(j){if(typeof j!="object"||j===null)throw new Error(Lt(11));function M(){const R=j;R.next&&R.next(p())}return M(),{unsubscribe:E(M)}},[gS](){return this}}}return y({type:Bc.INIT}),{dispatch:y,subscribe:m,getState:p,replaceReducer:b,[gS]:A}}function L8(e){Object.keys(e).forEach(t=>{const n=e[t];if(typeof n(void 0,{type:Bc.INIT})>"u")throw new Error(Lt(12));if(typeof n(void 0,{type:Bc.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(Lt(13))})}function EO(e){const t=Object.keys(e),n={};for(let u=0;u<t.length;u++){const c=t[u];typeof e[c]=="function"&&(n[c]=e[c])}const a=Object.keys(n);let o;try{L8(n)}catch(u){o=u}return function(c={},f){if(o)throw o;let d=!1;const h={};for(let p=0;p<a.length;p++){const m=a[p],y=n[m],b=c[m],A=y(b,f);if(typeof A>"u")throw f&&f.type,new Error(Lt(14));h[m]=A,d=d||A!==b}return d=d||a.length!==Object.keys(c).length,d?h:c}}function Uc(...e){return e.length===0?t=>t:e.length===1?e[0]:e.reduce((t,n)=>(...a)=>t(n(...a)))}function B8(...e){return t=>(n,a)=>{const o=t(n,a);let u=()=>{throw new Error(Lt(15))};const c={getState:o.getState,dispatch:(d,...h)=>u(d,...h)},f=e.map(d=>d(c));return u=Uc(...f)(o.dispatch),{...o,dispatch:u}}}function AO(e){return $v(e)&&"type"in e&&typeof e.type=="string"}var OO=Symbol.for("immer-nothing"),mS=Symbol.for("immer-draftable"),An=Symbol.for("immer-state");function nr(e,...t){throw new Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)}var Co=Object.getPrototypeOf;function yi(e){return!!e&&!!e[An]}function Qr(e){return e?TO(e)||Array.isArray(e)||!!e[mS]||!!e.constructor?.[mS]||Eu(e)||_f(e):!1}var U8=Object.prototype.constructor.toString();function TO(e){if(!e||typeof e!="object")return!1;const t=Co(e);if(t===null)return!0;const n=Object.hasOwnProperty.call(t,"constructor")&&t.constructor;return n===Object?!0:typeof n=="function"&&Function.toString.call(n)===U8}function Ic(e,t){kf(e)===0?Reflect.ownKeys(e).forEach(n=>{t(n,e[n],e)}):e.forEach((n,a)=>t(a,n,e))}function kf(e){const t=e[An];return t?t.type_:Array.isArray(e)?1:Eu(e)?2:_f(e)?3:0}function bm(e,t){return kf(e)===2?e.has(t):Object.prototype.hasOwnProperty.call(e,t)}function jO(e,t,n){const a=kf(e);a===2?e.set(t,n):a===3?e.add(n):e[t]=n}function I8(e,t){return e===t?e!==0||1/e===1/t:e!==e&&t!==t}function Eu(e){return e instanceof Map}function _f(e){return e instanceof Set}function si(e){return e.copy_||e.base_}function xm(e,t){if(Eu(e))return new Map(e);if(_f(e))return new Set(e);if(Array.isArray(e))return Array.prototype.slice.call(e);const n=TO(e);if(t===!0||t==="class_only"&&!n){const a=Object.getOwnPropertyDescriptors(e);delete a[An];let o=Reflect.ownKeys(a);for(let u=0;u<o.length;u++){const c=o[u],f=a[c];f.writable===!1&&(f.writable=!0,f.configurable=!0),(f.get||f.set)&&(a[c]={configurable:!0,writable:!0,enumerable:f.enumerable,value:e[c]})}return Object.create(Co(e),a)}else{const a=Co(e);if(a!==null&&n)return{...e};const o=Object.create(a);return Object.assign(o,e)}}function Lv(e,t=!1){return Df(e)||yi(e)||!Qr(e)||(kf(e)>1&&Object.defineProperties(e,{set:{value:oc},add:{value:oc},clear:{value:oc},delete:{value:oc}}),Object.freeze(e),t&&Object.values(e).forEach(n=>Lv(n,!0))),e}function oc(){nr(2)}function Df(e){return Object.isFrozen(e)}var q8={};function bi(e){const t=q8[e];return t||nr(0,e),t}var fu;function CO(){return fu}function H8(e,t){return{drafts_:[],parent_:e,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0}}function vS(e,t){t&&(bi("Patches"),e.patches_=[],e.inversePatches_=[],e.patchListener_=t)}function wm(e){Sm(e),e.drafts_.forEach(Y8),e.drafts_=null}function Sm(e){e===fu&&(fu=e.parent_)}function yS(e){return fu=H8(fu,e)}function Y8(e){const t=e[An];t.type_===0||t.type_===1?t.revoke_():t.revoked_=!0}function bS(e,t){t.unfinalizedDrafts_=t.drafts_.length;const n=t.drafts_[0];return e!==void 0&&e!==n?(n[An].modified_&&(wm(t),nr(4)),Qr(e)&&(e=qc(t,e),t.parent_||Hc(t,e)),t.patches_&&bi("Patches").generateReplacementPatches_(n[An].base_,e,t.patches_,t.inversePatches_)):e=qc(t,n,[]),wm(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),e!==OO?e:void 0}function qc(e,t,n){if(Df(t))return t;const a=t[An];if(!a)return Ic(t,(o,u)=>xS(e,a,t,o,u,n)),t;if(a.scope_!==e)return t;if(!a.modified_)return Hc(e,a.base_,!0),a.base_;if(!a.finalized_){a.finalized_=!0,a.scope_.unfinalizedDrafts_--;const o=a.copy_;let u=o,c=!1;a.type_===3&&(u=new Set(o),o.clear(),c=!0),Ic(u,(f,d)=>xS(e,a,o,f,d,n,c)),Hc(e,o,!1),n&&e.patches_&&bi("Patches").generatePatches_(a,n,e.patches_,e.inversePatches_)}return a.copy_}function xS(e,t,n,a,o,u,c){if(yi(o)){const f=u&&t&&t.type_!==3&&!bm(t.assigned_,a)?u.concat(a):void 0,d=qc(e,o,f);if(jO(n,a,d),yi(d))e.canAutoFreeze_=!1;else return}else c&&n.add(o);if(Qr(o)&&!Df(o)){if(!e.immer_.autoFreeze_&&e.unfinalizedDrafts_<1)return;qc(e,o),(!t||!t.scope_.parent_)&&typeof a!="symbol"&&(Eu(n)?n.has(a):Object.prototype.propertyIsEnumerable.call(n,a))&&Hc(e,o)}}function Hc(e,t,n=!1){!e.parent_&&e.immer_.autoFreeze_&&e.canAutoFreeze_&&Lv(t,n)}function G8(e,t){const n=Array.isArray(e),a={type_:n?1:0,scope_:t?t.scope_:CO(),modified_:!1,finalized_:!1,assigned_:{},parent_:t,base_:e,draft_:null,copy_:null,revoke_:null,isManual_:!1};let o=a,u=Bv;n&&(o=[a],u=du);const{revoke:c,proxy:f}=Proxy.revocable(o,u);return a.draft_=f,a.revoke_=c,f}var Bv={get(e,t){if(t===An)return e;const n=si(e);if(!bm(n,t))return X8(e,n,t);const a=n[t];return e.finalized_||!Qr(a)?a:a===Tg(e.base_,t)?(jg(e),e.copy_[t]=Am(a,e)):a},has(e,t){return t in si(e)},ownKeys(e){return Reflect.ownKeys(si(e))},set(e,t,n){const a=MO(si(e),t);if(a?.set)return a.set.call(e.draft_,n),!0;if(!e.modified_){const o=Tg(si(e),t),u=o?.[An];if(u&&u.base_===n)return e.copy_[t]=n,e.assigned_[t]=!1,!0;if(I8(n,o)&&(n!==void 0||bm(e.base_,t)))return!0;jg(e),Em(e)}return e.copy_[t]===n&&(n!==void 0||t in e.copy_)||Number.isNaN(n)&&Number.isNaN(e.copy_[t])||(e.copy_[t]=n,e.assigned_[t]=!0),!0},deleteProperty(e,t){return Tg(e.base_,t)!==void 0||t in e.base_?(e.assigned_[t]=!1,jg(e),Em(e)):delete e.assigned_[t],e.copy_&&delete e.copy_[t],!0},getOwnPropertyDescriptor(e,t){const n=si(e),a=Reflect.getOwnPropertyDescriptor(n,t);return a&&{writable:!0,configurable:e.type_!==1||t!=="length",enumerable:a.enumerable,value:n[t]}},defineProperty(){nr(11)},getPrototypeOf(e){return Co(e.base_)},setPrototypeOf(){nr(12)}},du={};Ic(Bv,(e,t)=>{du[e]=function(){return arguments[0]=arguments[0][0],t.apply(this,arguments)}});du.deleteProperty=function(e,t){return du.set.call(this,e,t,void 0)};du.set=function(e,t,n){return Bv.set.call(this,e[0],t,n,e[0])};function Tg(e,t){const n=e[An];return(n?si(n):e)[t]}function X8(e,t,n){const a=MO(t,n);return a?"value"in a?a.value:a.get?.call(e.draft_):void 0}function MO(e,t){if(!(t in e))return;let n=Co(e);for(;n;){const a=Object.getOwnPropertyDescriptor(n,t);if(a)return a;n=Co(n)}}function Em(e){e.modified_||(e.modified_=!0,e.parent_&&Em(e.parent_))}function jg(e){e.copy_||(e.copy_=xm(e.base_,e.scope_.immer_.useStrictShallowCopy_))}var K8=class{constructor(e){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.produce=(t,n,a)=>{if(typeof t=="function"&&typeof n!="function"){const u=n;n=t;const c=this;return function(d=u,...h){return c.produce(d,p=>n.call(this,p,...h))}}typeof n!="function"&&nr(6),a!==void 0&&typeof a!="function"&&nr(7);let o;if(Qr(t)){const u=yS(this),c=Am(t,void 0);let f=!0;try{o=n(c),f=!1}finally{f?wm(u):Sm(u)}return vS(u,a),bS(o,u)}else if(!t||typeof t!="object"){if(o=n(t),o===void 0&&(o=t),o===OO&&(o=void 0),this.autoFreeze_&&Lv(o,!0),a){const u=[],c=[];bi("Patches").generateReplacementPatches_(t,o,u,c),a(u,c)}return o}else nr(1,t)},this.produceWithPatches=(t,n)=>{if(typeof t=="function")return(c,...f)=>this.produceWithPatches(c,d=>t(d,...f));let a,o;return[this.produce(t,n,(c,f)=>{a=c,o=f}),a,o]},typeof e?.autoFreeze=="boolean"&&this.setAutoFreeze(e.autoFreeze),typeof e?.useStrictShallowCopy=="boolean"&&this.setUseStrictShallowCopy(e.useStrictShallowCopy)}createDraft(e){Qr(e)||nr(8),yi(e)&&(e=Kr(e));const t=yS(this),n=Am(e,void 0);return n[An].isManual_=!0,Sm(t),n}finishDraft(e,t){const n=e&&e[An];(!n||!n.isManual_)&&nr(9);const{scope_:a}=n;return vS(a,t),bS(void 0,a)}setAutoFreeze(e){this.autoFreeze_=e}setUseStrictShallowCopy(e){this.useStrictShallowCopy_=e}applyPatches(e,t){let n;for(n=t.length-1;n>=0;n--){const o=t[n];if(o.path.length===0&&o.op==="replace"){e=o.value;break}}n>-1&&(t=t.slice(n+1));const a=bi("Patches").applyPatches_;return yi(e)?a(e,t):this.produce(e,o=>a(o,t))}};function Am(e,t){const n=Eu(e)?bi("MapSet").proxyMap_(e,t):_f(e)?bi("MapSet").proxySet_(e,t):G8(e,t);return(t?t.scope_:CO()).drafts_.push(n),n}function Kr(e){return yi(e)||nr(10,e),kO(e)}function kO(e){if(!Qr(e)||Df(e))return e;const t=e[An];let n;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,n=xm(e,t.scope_.immer_.useStrictShallowCopy_)}else n=xm(e,!0);return Ic(n,(a,o)=>{jO(n,a,kO(o))}),t&&(t.finalized_=!1),n}var V8=new K8,_O=V8.produce;function DO(e){return({dispatch:n,getState:a})=>o=>u=>typeof u=="function"?u(n,a,e):o(u)}var F8=DO(),Z8=DO,Q8=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?Uc:Uc.apply(null,arguments)};function Hn(e,t){function n(...a){if(t){let o=t(...a);if(!o)throw new Error(En(0));return{type:e,payload:o.payload,..."meta"in o&&{meta:o.meta},..."error"in o&&{error:o.error}}}return{type:e,payload:a[0]}}return n.toString=()=>`${e}`,n.type=e,n.match=a=>AO(a)&&a.type===e,n}var zO=class au extends Array{constructor(...t){super(...t),Object.setPrototypeOf(this,au.prototype)}static get[Symbol.species](){return au}concat(...t){return super.concat.apply(this,t)}prepend(...t){return t.length===1&&Array.isArray(t[0])?new au(...t[0].concat(this)):new au(...t.concat(this))}};function wS(e){return Qr(e)?_O(e,()=>{}):e}function lc(e,t,n){return e.has(t)?e.get(t):e.set(t,n(t)).get(t)}function W8(e){return typeof e=="boolean"}var J8=()=>function(t){const{thunk:n=!0,immutableCheck:a=!0,serializableCheck:o=!0,actionCreatorCheck:u=!0}=t??{};let c=new zO;return n&&(W8(n)?c.push(F8):c.push(Z8(n.extraArgument))),c},PO="RTK_autoBatch",Qt=()=>e=>({payload:e,meta:{[PO]:!0}}),SS=e=>t=>{setTimeout(t,e)},RO=(e={type:"raf"})=>t=>(...n)=>{const a=t(...n);let o=!0,u=!1,c=!1;const f=new Set,d=e.type==="tick"?queueMicrotask:e.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:SS(10):e.type==="callback"?e.queueNotification:SS(e.timeout),h=()=>{c=!1,u&&(u=!1,f.forEach(p=>p()))};return Object.assign({},a,{subscribe(p){const m=()=>o&&p(),y=a.subscribe(m);return f.add(p),()=>{y(),f.delete(p)}},dispatch(p){try{return o=!p?.meta?.[PO],u=!o,u&&(c||(c=!0,d(h))),a.dispatch(p)}finally{o=!0}}})},eP=e=>function(n){const{autoBatch:a=!0}=n??{};let o=new zO(e);return a&&o.push(RO(typeof a=="object"?a:void 0)),o};function tP(e){const t=J8(),{reducer:n=void 0,middleware:a,devTools:o=!0,preloadedState:u=void 0,enhancers:c=void 0}=e||{};let f;if(typeof n=="function")f=n;else if($v(n))f=EO(n);else throw new Error(En(1));let d;typeof a=="function"?d=a(t):d=t();let h=Uc;o&&(h=Q8({trace:!1,...typeof o=="object"&&o}));const p=B8(...d),m=eP(p);let y=typeof c=="function"?c(m):m();const b=h(...y);return SO(f,u,b)}function NO(e){const t={},n=[];let a;const o={addCase(u,c){const f=typeof u=="string"?u:u.type;if(!f)throw new Error(En(28));if(f in t)throw new Error(En(29));return t[f]=c,o},addAsyncThunk(u,c){return c.pending&&(t[u.pending.type]=c.pending),c.rejected&&(t[u.rejected.type]=c.rejected),c.fulfilled&&(t[u.fulfilled.type]=c.fulfilled),c.settled&&n.push({matcher:u.settled,reducer:c.settled}),o},addMatcher(u,c){return n.push({matcher:u,reducer:c}),o},addDefaultCase(u){return a=u,o}};return e(o),[t,n,a]}function nP(e){return typeof e=="function"}function rP(e,t){let[n,a,o]=NO(t),u;if(nP(e))u=()=>wS(e());else{const f=wS(e);u=()=>f}function c(f=u(),d){let h=[n[d.type],...a.filter(({matcher:p})=>p(d)).map(({reducer:p})=>p)];return h.filter(p=>!!p).length===0&&(h=[o]),h.reduce((p,m)=>{if(m)if(yi(p)){const b=m(p,d);return b===void 0?p:b}else{if(Qr(p))return _O(p,y=>m(y,d));{const y=m(p,d);if(y===void 0){if(p===null)return p;throw Error("A case reducer on a non-draftable value must not return undefined")}return y}}return p},f)}return c.getInitialState=u,c}var aP="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",iP=(e=21)=>{let t="",n=e;for(;n--;)t+=aP[Math.random()*64|0];return t},oP=Symbol.for("rtk-slice-createasyncthunk");function lP(e,t){return`${e}/${t}`}function uP({creators:e}={}){const t=e?.asyncThunk?.[oP];return function(a){const{name:o,reducerPath:u=o}=a;if(!o)throw new Error(En(11));const c=(typeof a.reducers=="function"?a.reducers(cP()):a.reducers)||{},f=Object.keys(c),d={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},h={addCase(k,R){const D=typeof k=="string"?k:k.type;if(!D)throw new Error(En(12));if(D in d.sliceCaseReducersByType)throw new Error(En(13));return d.sliceCaseReducersByType[D]=R,h},addMatcher(k,R){return d.sliceMatchers.push({matcher:k,reducer:R}),h},exposeAction(k,R){return d.actionCreators[k]=R,h},exposeCaseReducer(k,R){return d.sliceCaseReducersByName[k]=R,h}};f.forEach(k=>{const R=c[k],D={reducerName:k,type:lP(o,k),createNotation:typeof a.reducers=="function"};dP(R)?pP(D,R,h,t):fP(D,R,h)});function p(){const[k={},R=[],D=void 0]=typeof a.extraReducers=="function"?NO(a.extraReducers):[a.extraReducers],$={...k,...d.sliceCaseReducersByType};return rP(a.initialState,B=>{for(let Y in $)B.addCase(Y,$[Y]);for(let Y of d.sliceMatchers)B.addMatcher(Y.matcher,Y.reducer);for(let Y of R)B.addMatcher(Y.matcher,Y.reducer);D&&B.addDefaultCase(D)})}const m=k=>k,y=new Map,b=new WeakMap;let A;function S(k,R){return A||(A=p()),A(k,R)}function E(){return A||(A=p()),A.getInitialState()}function j(k,R=!1){function D(B){let Y=B[k];return typeof Y>"u"&&R&&(Y=lc(b,D,E)),Y}function $(B=m){const Y=lc(y,R,()=>new WeakMap);return lc(Y,B,()=>{const F={};for(const[ie,Q]of Object.entries(a.selectors??{}))F[ie]=sP(Q,B,()=>lc(b,B,E),R);return F})}return{reducerPath:k,getSelectors:$,get selectors(){return $(D)},selectSlice:D}}const M={name:o,reducer:S,actions:d.actionCreators,caseReducers:d.sliceCaseReducersByName,getInitialState:E,...j(u),injectInto(k,{reducerPath:R,...D}={}){const $=R??u;return k.inject({reducerPath:$,reducer:S},D),{...M,...j($,!0)}}};return M}}function sP(e,t,n,a){function o(u,...c){let f=t(u);return typeof f>"u"&&a&&(f=n()),e(f,...c)}return o.unwrapped=e,o}var On=uP();function cP(){function e(t,n){return{_reducerDefinitionType:"asyncThunk",payloadCreator:t,...n}}return e.withTypes=()=>e,{reducer(t){return Object.assign({[t.name](...n){return t(...n)}}[t.name],{_reducerDefinitionType:"reducer"})},preparedReducer(t,n){return{_reducerDefinitionType:"reducerWithPrepare",prepare:t,reducer:n}},asyncThunk:e}}function fP({type:e,reducerName:t,createNotation:n},a,o){let u,c;if("reducer"in a){if(n&&!hP(a))throw new Error(En(17));u=a.reducer,c=a.prepare}else u=a;o.addCase(e,u).exposeCaseReducer(t,u).exposeAction(t,c?Hn(e,c):Hn(e))}function dP(e){return e._reducerDefinitionType==="asyncThunk"}function hP(e){return e._reducerDefinitionType==="reducerWithPrepare"}function pP({type:e,reducerName:t},n,a,o){if(!o)throw new Error(En(18));const{payloadCreator:u,fulfilled:c,pending:f,rejected:d,settled:h,options:p}=n,m=o(e,u,p);a.exposeAction(t,m),c&&a.addCase(m.fulfilled,c),f&&a.addCase(m.pending,f),d&&a.addCase(m.rejected,d),h&&a.addMatcher(m.settled,h),a.exposeCaseReducer(t,{fulfilled:c||uc,pending:f||uc,rejected:d||uc,settled:h||uc})}function uc(){}var gP="task",$O="listener",LO="completed",Uv="cancelled",mP=`task-${Uv}`,vP=`task-${LO}`,Om=`${$O}-${Uv}`,yP=`${$O}-${LO}`,zf=class{constructor(e){ln(this,"name","TaskAbortError");ln(this,"message");this.code=e,this.message=`${gP} ${Uv} (reason: ${e})`}},Iv=(e,t)=>{if(typeof e!="function")throw new TypeError(En(32))},Yc=()=>{},BO=(e,t=Yc)=>(e.catch(t),e),UO=(e,t)=>(e.addEventListener("abort",t,{once:!0}),()=>e.removeEventListener("abort",t)),pi=(e,t)=>{const n=e.signal;n.aborted||("reason"in n||Object.defineProperty(n,"reason",{enumerable:!0,value:t,configurable:!0,writable:!0}),e.abort(t))},gi=e=>{if(e.aborted){const{reason:t}=e;throw new zf(t)}};function IO(e,t){let n=Yc;return new Promise((a,o)=>{const u=()=>o(new zf(e.reason));if(e.aborted){u();return}n=UO(e,u),t.finally(()=>n()).then(a,o)}).finally(()=>{n=Yc})}var bP=async(e,t)=>{try{return await Promise.resolve(),{status:"ok",value:await e()}}catch(n){return{status:n instanceof zf?"cancelled":"rejected",error:n}}finally{t?.()}},Gc=e=>t=>BO(IO(e,t).then(n=>(gi(e),n))),qO=e=>{const t=Gc(e);return n=>t(new Promise(a=>setTimeout(a,n)))},{assign:Eo}=Object,ES={},qv="listenerMiddleware",xP=(e,t)=>{const n=a=>UO(e,()=>pi(a,e.reason));return(a,o)=>{Iv(a);const u=new AbortController;n(u);const c=bP(async()=>{gi(e),gi(u.signal);const f=await a({pause:Gc(u.signal),delay:qO(u.signal),signal:u.signal});return gi(u.signal),f},()=>pi(u,vP));return o?.autoJoin&&t.push(c.catch(Yc)),{result:Gc(e)(c),cancel(){pi(u,mP)}}}},wP=(e,t)=>{const n=async(a,o)=>{gi(t);let u=()=>{};const f=[new Promise((d,h)=>{let p=e({predicate:a,effect:(m,y)=>{y.unsubscribe(),d([m,y.getState(),y.getOriginalState()])}});u=()=>{p(),h()}})];o!=null&&f.push(new Promise(d=>setTimeout(d,o,null)));try{const d=await IO(t,Promise.race(f));return gi(t),d}finally{u()}};return(a,o)=>BO(n(a,o))},HO=e=>{let{type:t,actionCreator:n,matcher:a,predicate:o,effect:u}=e;if(t)o=Hn(t).match;else if(n)t=n.type,o=n.match;else if(a)o=a;else if(!o)throw new Error(En(21));return Iv(u),{predicate:o,type:t,effect:u}},YO=Eo(e=>{const{type:t,predicate:n,effect:a}=HO(e);return{id:iP(),effect:a,type:t,predicate:n,pending:new Set,unsubscribe:()=>{throw new Error(En(22))}}},{withTypes:()=>YO}),AS=(e,t)=>{const{type:n,effect:a,predicate:o}=HO(t);return Array.from(e.values()).find(u=>(typeof n=="string"?u.type===n:u.predicate===o)&&u.effect===a)},Tm=e=>{e.pending.forEach(t=>{pi(t,Om)})},SP=(e,t)=>()=>{for(const n of t.keys())Tm(n);e.clear()},OS=(e,t,n)=>{try{e(t,n)}catch(a){setTimeout(()=>{throw a},0)}},GO=Eo(Hn(`${qv}/add`),{withTypes:()=>GO}),EP=Hn(`${qv}/removeAll`),XO=Eo(Hn(`${qv}/remove`),{withTypes:()=>XO}),AP=(...e)=>{},Au=(e={})=>{const t=new Map,n=new Map,a=b=>{const A=n.get(b)??0;n.set(b,A+1)},o=b=>{const A=n.get(b)??1;A===1?n.delete(b):n.set(b,A-1)},{extra:u,onError:c=AP}=e;Iv(c);const f=b=>(b.unsubscribe=()=>t.delete(b.id),t.set(b.id,b),A=>{b.unsubscribe(),A?.cancelActive&&Tm(b)}),d=b=>{const A=AS(t,b)??YO(b);return f(A)};Eo(d,{withTypes:()=>d});const h=b=>{const A=AS(t,b);return A&&(A.unsubscribe(),b.cancelActive&&Tm(A)),!!A};Eo(h,{withTypes:()=>h});const p=async(b,A,S,E)=>{const j=new AbortController,M=wP(d,j.signal),k=[];try{b.pending.add(j),a(b),await Promise.resolve(b.effect(A,Eo({},S,{getOriginalState:E,condition:(R,D)=>M(R,D).then(Boolean),take:M,delay:qO(j.signal),pause:Gc(j.signal),extra:u,signal:j.signal,fork:xP(j.signal,k),unsubscribe:b.unsubscribe,subscribe:()=>{t.set(b.id,b)},cancelActiveListeners:()=>{b.pending.forEach((R,D,$)=>{R!==j&&(pi(R,Om),$.delete(R))})},cancel:()=>{pi(j,Om),b.pending.delete(j)},throwIfCancelled:()=>{gi(j.signal)}})))}catch(R){R instanceof zf||OS(c,R,{raisedBy:"effect"})}finally{await Promise.all(k),pi(j,yP),o(b),b.pending.delete(j)}},m=SP(t,n);return{middleware:b=>A=>S=>{if(!AO(S))return A(S);if(GO.match(S))return d(S.payload);if(EP.match(S)){m();return}if(XO.match(S))return h(S.payload);let E=b.getState();const j=()=>{if(E===ES)throw new Error(En(23));return E};let M;try{if(M=A(S),t.size>0){const k=b.getState(),R=Array.from(t.values());for(const D of R){let $=!1;try{$=D.predicate(S,k,E)}catch(B){$=!1,OS(c,B,{raisedBy:"predicate"})}$&&p(D,S,b,j)}}}finally{E=ES}return M},startListening:d,stopListening:h,clearListeners:m}};function En(e){return`Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var OP={layoutType:"horizontal",width:0,height:0,margin:{top:5,right:5,bottom:5,left:5},scale:1},KO=On({name:"chartLayout",initialState:OP,reducers:{setLayout(e,t){e.layoutType=t.payload},setChartSize(e,t){e.width=t.payload.width,e.height=t.payload.height},setMargin(e,t){var n,a,o,u;e.margin.top=(n=t.payload.top)!==null&&n!==void 0?n:0,e.margin.right=(a=t.payload.right)!==null&&a!==void 0?a:0,e.margin.bottom=(o=t.payload.bottom)!==null&&o!==void 0?o:0,e.margin.left=(u=t.payload.left)!==null&&u!==void 0?u:0},setScale(e,t){e.scale=t.payload}}}),{setMargin:TP,setLayout:jP,setChartSize:CP,setScale:MP}=KO.actions,kP=KO.reducer;function TS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function jS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?TS(Object(n),!0).forEach(function(a){_P(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):TS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function _P(e,t,n){return(t=DP(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function DP(e){var t=zP(e,"string");return typeof t=="symbol"?t:t+""}function zP(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Xc=Math.PI/180,PP=e=>e*180/Math.PI,Ut=(e,t,n,a)=>({x:e+Math.cos(-Xc*a)*n,y:t+Math.sin(-Xc*a)*n}),RP=function(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{top:0,right:0,bottom:0,left:0};return Math.min(Math.abs(t-(a.left||0)-(a.right||0)),Math.abs(n-(a.top||0)-(a.bottom||0)))/2},NP=(e,t)=>{var{x:n,y:a}=e,{x:o,y:u}=t;return Math.sqrt((n-o)**2+(a-u)**2)},$P=(e,t)=>{var{x:n,y:a}=e,{cx:o,cy:u}=t,c=NP({x:n,y:a},{x:o,y:u});if(c<=0)return{radius:c,angle:0};var f=(n-o)/c,d=Math.acos(f);return a>u&&(d=2*Math.PI-d),{radius:c,angle:PP(d),angleInRadian:d}},LP=e=>{var{startAngle:t,endAngle:n}=e,a=Math.floor(t/360),o=Math.floor(n/360),u=Math.min(a,o);return{startAngle:t-u*360,endAngle:n-u*360}},BP=(e,t)=>{var{startAngle:n,endAngle:a}=t,o=Math.floor(n/360),u=Math.floor(a/360),c=Math.min(o,u);return e+c*360},UP=(e,t)=>{var{x:n,y:a}=e,{radius:o,angle:u}=$P({x:n,y:a},t),{innerRadius:c,outerRadius:f}=t;if(o<c||o>f||o===0)return null;var{startAngle:d,endAngle:h}=LP(t),p=u,m;if(d<=h){for(;p>h;)p-=360;for(;p<d;)p+=360;m=p>=d&&p<=h}else{for(;p>d;)p-=360;for(;p<h;)p+=360;m=p>=h&&p<=d}return m?jS(jS({},t),{},{radius:o,angle:BP(p,t)}):null};function VO(e,t,n){return Array.isArray(e)&&e&&t+n!==0?e.slice(t,n+1):e}function CS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Bn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?CS(Object(n),!0).forEach(function(a){IP(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):CS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function IP(e,t,n){return(t=qP(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function qP(e){var t=HP(e,"string");return typeof t=="symbol"?t:t+""}function HP(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Jt(e,t,n){return Dt(e)||Dt(t)?n:xr(t)?Cf(e,t,n):typeof t=="function"?t(e):n}var YP=(e,t,n,a,o)=>{var u,c=-1,f=(u=t?.length)!==null&&u!==void 0?u:0;if(f<=1||e==null)return 0;if(a==="angleAxis"&&o!=null&&Math.abs(Math.abs(o[1]-o[0])-360)<=1e-6)for(var d=0;d<f;d++){var h=d>0?n[d-1].coordinate:n[f-1].coordinate,p=n[d].coordinate,m=d>=f-1?n[0].coordinate:n[d+1].coordinate,y=void 0;if(Un(p-h)!==Un(m-p)){var b=[];if(Un(m-p)===Un(o[1]-o[0])){y=m;var A=p+o[1]-o[0];b[0]=Math.min(A,(A+h)/2),b[1]=Math.max(A,(A+h)/2)}else{y=h;var S=m+o[1]-o[0];b[0]=Math.min(p,(S+p)/2),b[1]=Math.max(p,(S+p)/2)}var E=[Math.min(p,(y+p)/2),Math.max(p,(y+p)/2)];if(e>E[0]&&e<=E[1]||e>=b[0]&&e<=b[1]){({index:c}=n[d]);break}}else{var j=Math.min(h,m),M=Math.max(h,m);if(e>(j+p)/2&&e<=(M+p)/2){({index:c}=n[d]);break}}}else if(t){for(var k=0;k<f;k++)if(k===0&&e<=(t[k].coordinate+t[k+1].coordinate)/2||k>0&&k<f-1&&e>(t[k].coordinate+t[k-1].coordinate)/2&&e<=(t[k].coordinate+t[k+1].coordinate)/2||k===f-1&&e>(t[k].coordinate+t[k-1].coordinate)/2){({index:c}=t[k]);break}}return c},GP=(e,t,n)=>{if(t&&n){var{width:a,height:o}=n,{align:u,verticalAlign:c,layout:f}=t;if((f==="vertical"||f==="horizontal"&&c==="middle")&&u!=="center"&&we(e[u]))return Bn(Bn({},e),{},{[u]:e[u]+(a||0)});if((f==="horizontal"||f==="vertical"&&u==="center")&&c!=="middle"&&we(e[c]))return Bn(Bn({},e),{},{[c]:e[c]+(o||0)})}return e},Ia=(e,t)=>e==="horizontal"&&t==="xAxis"||e==="vertical"&&t==="yAxis"||e==="centric"&&t==="angleAxis"||e==="radial"&&t==="radiusAxis",FO=(e,t,n,a)=>{if(a)return e.map(f=>f.coordinate);var o,u,c=e.map(f=>(f.coordinate===t&&(o=!0),f.coordinate===n&&(u=!0),f.coordinate));return o||c.push(t),u||c.push(n),c},ZO=(e,t,n)=>{if(!e)return null;var{duplicateDomain:a,type:o,range:u,scale:c,realScaleType:f,isCategorical:d,categoricalDomain:h,tickCount:p,ticks:m,niceTicks:y,axisType:b}=e;if(!c)return null;var A=f==="scaleBand"&&c.bandwidth?c.bandwidth()/2:2,S=o==="category"&&c.bandwidth?c.bandwidth()/A:0;if(S=b==="angleAxis"&&u&&u.length>=2?Un(u[0]-u[1])*2*S:S,m||y){var E=(m||y||[]).map((j,M)=>{var k=a?a.indexOf(j):j;return{coordinate:c(k)+S,value:j,offset:S,index:M}});return E.filter(j=>!ir(j.coordinate))}return d&&h?h.map((j,M)=>({coordinate:c(j)+S,value:j,index:M,offset:S})):c.ticks&&p!=null?c.ticks(p).map((j,M)=>({coordinate:c(j)+S,value:j,offset:S,index:M})):c.domain().map((j,M)=>({coordinate:c(j)+S,value:a?a[j]:j,index:M,offset:S}))},MS=1e-4,XP=e=>{var t=e.domain();if(!(!t||t.length<=2)){var n=t.length,a=e.range(),o=Math.min(a[0],a[1])-MS,u=Math.max(a[0],a[1])+MS,c=e(t[0]),f=e(t[n-1]);(c<o||c>u||f<o||f>u)&&e.domain([t[0],t[n-1]])}},KP=e=>{var t=e.length;if(!(t<=0))for(var n=0,a=e[0].length;n<a;++n)for(var o=0,u=0,c=0;c<t;++c){var f=ir(e[c][n][1])?e[c][n][0]:e[c][n][1];f>=0?(e[c][n][0]=o,e[c][n][1]=o+f,o=e[c][n][1]):(e[c][n][0]=u,e[c][n][1]=u+f,u=e[c][n][1])}},VP=e=>{var t=e.length;if(!(t<=0))for(var n=0,a=e[0].length;n<a;++n)for(var o=0,u=0;u<t;++u){var c=ir(e[u][n][1])?e[u][n][0]:e[u][n][1];c>=0?(e[u][n][0]=o,e[u][n][1]=o+c,o=e[u][n][1]):(e[u][n][0]=0,e[u][n][1]=0)}},FP={sign:KP,expand:Dz,none:jo,silhouette:zz,wiggle:Pz,positive:VP},ZP=(e,t,n)=>{var a=FP[n],o=_z().keys(t).value((u,c)=>+Jt(u,c,0)).order(ym).offset(a);return o(e)};function kS(e){var{axis:t,ticks:n,bandSize:a,entry:o,index:u,dataKey:c}=e;if(t.type==="category"){if(!t.allowDuplicatedCategory&&t.dataKey&&!Dt(o[t.dataKey])){var f=sO(n,"value",o[t.dataKey]);if(f)return f.coordinate+a/2}return n[u]?n[u].coordinate+a/2:null}var d=Jt(o,Dt(c)?t.dataKey:c);return Dt(d)?null:t.scale(d)}var QP=e=>{var t=e.flat(2).filter(we);return[Math.min(...t),Math.max(...t)]},WP=e=>[e[0]===1/0?0:e[0],e[1]===-1/0?0:e[1]],JP=(e,t,n)=>{if(e!=null)return WP(Object.keys(e).reduce((a,o)=>{var u=e[o],{stackedData:c}=u,f=c.reduce((d,h)=>{var p=VO(h,t,n),m=QP(p);return[Math.min(d[0],m[0]),Math.max(d[1],m[1])]},[1/0,-1/0]);return[Math.min(f[0],a[0]),Math.max(f[1],a[1])]},[1/0,-1/0]))},_S=/^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,DS=/^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,jm=(e,t,n)=>{if(e&&e.scale&&e.scale.bandwidth){var a=e.scale.bandwidth();if(!n||a>0)return a}if(e&&t&&t.length>=2){for(var o=Mf(t,p=>p.coordinate),u=1/0,c=1,f=o.length;c<f;c++){var d=o[c],h=o[c-1];u=Math.min((d.coordinate||0)-(h.coordinate||0),u)}return u===1/0?0:u}return n?void 0:0};function zS(e){var{tooltipEntrySettings:t,dataKey:n,payload:a,value:o,name:u}=e;return Bn(Bn({},t),{},{dataKey:n,payload:a,value:o,name:u})}function QO(e,t){if(e)return String(e);if(typeof t=="string")return t}function eR(e,t,n,a,o){if(n==="horizontal"||n==="vertical"){var u=e>=o.left&&e<=o.left+o.width&&t>=o.top&&t<=o.top+o.height;return u?{x:e,y:t}:null}return a?UP({x:e,y:t},a):null}var tR=(e,t,n,a)=>{var o=t.find(h=>h&&h.index===n);if(o){if(e==="horizontal")return{x:o.coordinate,y:a.y};if(e==="vertical")return{x:a.x,y:o.coordinate};if(e==="centric"){var u=o.coordinate,{radius:c}=a;return Bn(Bn(Bn({},a),Ut(a.cx,a.cy,c,u)),{},{angle:u,radius:c})}var f=o.coordinate,{angle:d}=a;return Bn(Bn(Bn({},a),Ut(a.cx,a.cy,f,d)),{},{angle:d,radius:f})}return{x:0,y:0}},nR=(e,t)=>t==="horizontal"?e.x:t==="vertical"?e.y:t==="centric"?e.angle:e.radius,na=e=>e.layout.width,ra=e=>e.layout.height,rR=e=>e.layout.scale,WO=e=>e.layout.margin,Pf=X(e=>e.cartesianAxis.xAxis,e=>Object.values(e)),Rf=X(e=>e.cartesianAxis.yAxis,e=>Object.values(e)),aR="data-recharts-item-index",iR="data-recharts-item-data-key",Ou=60;function PS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function sc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?PS(Object(n),!0).forEach(function(a){oR(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):PS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function oR(e,t,n){return(t=lR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function lR(e){var t=uR(e,"string");return typeof t=="symbol"?t:t+""}function uR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var sR=e=>e.brush.height;function cR(e){var t=Rf(e);return t.reduce((n,a)=>{if(a.orientation==="left"&&!a.mirror&&!a.hide){var o=typeof a.width=="number"?a.width:Ou;return n+o}return n},0)}function fR(e){var t=Rf(e);return t.reduce((n,a)=>{if(a.orientation==="right"&&!a.mirror&&!a.hide){var o=typeof a.width=="number"?a.width:Ou;return n+o}return n},0)}function dR(e){var t=Pf(e);return t.reduce((n,a)=>a.orientation==="top"&&!a.mirror&&!a.hide?n+a.height:n,0)}function hR(e){var t=Pf(e);return t.reduce((n,a)=>a.orientation==="bottom"&&!a.mirror&&!a.hide?n+a.height:n,0)}var It=X([na,ra,WO,sR,cR,fR,dR,hR,wO,z8],(e,t,n,a,o,u,c,f,d,h)=>{var p={left:(n.left||0)+o,right:(n.right||0)+u},m={top:(n.top||0)+c,bottom:(n.bottom||0)+f},y=sc(sc({},m),p),b=y.bottom;y.bottom+=a,y=GP(y,d,h);var A=e-y.left-y.right,S=t-y.top-y.bottom;return sc(sc({brushBottom:b},y),{},{width:Math.max(A,0),height:Math.max(S,0)})}),pR=X(It,e=>({x:e.left,y:e.top,width:e.width,height:e.height})),JO=X(na,ra,(e,t)=>({x:0,y:0,width:e,height:t})),gR=x.createContext(null),Tn=()=>x.useContext(gR)!=null,Nf=e=>e.brush,$f=X([Nf,It,WO],(e,t,n)=>({height:e.height,x:we(e.x)?e.x:t.left,y:we(e.y)?e.y:t.top+t.height+t.brushBottom-(n?.bottom||0),width:we(e.width)?e.width:t.width})),Cg={},Mg={},kg={},RS;function mR(){return RS||(RS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a,{signal:o,edges:u}={}){let c,f=null;const d=u!=null&&u.includes("leading"),h=u==null||u.includes("trailing"),p=()=>{f!==null&&(n.apply(c,f),c=void 0,f=null)},m=()=>{h&&p(),S()};let y=null;const b=()=>{y!=null&&clearTimeout(y),y=setTimeout(()=>{y=null,m()},a)},A=()=>{y!==null&&(clearTimeout(y),y=null)},S=()=>{A(),c=void 0,f=null},E=()=>{p()},j=function(...M){if(o?.aborted)return;c=this,f=M;const k=y==null;b(),d&&k&&p()};return j.schedule=b,j.cancel=S,j.flush=E,o?.addEventListener("abort",S,{once:!0}),j}e.debounce=t})(kg)),kg}var NS;function vR(){return NS||(NS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=mR();function n(a,o=0,u={}){typeof u!="object"&&(u={});const{leading:c=!1,trailing:f=!0,maxWait:d}=u,h=Array(2);c&&(h[0]="leading"),f&&(h[1]="trailing");let p,m=null;const y=t.debounce(function(...S){p=a.apply(this,S),m=null},o,{edges:h}),b=function(...S){return d!=null&&(m===null&&(m=Date.now()),Date.now()-m>=d)?(p=a.apply(this,S),m=Date.now(),y.cancel(),y.schedule(),p):(y.apply(this,S),p)},A=()=>(y.flush(),p);return b.cancel=y.cancel,b.flush=A,b}e.debounce=n})(Mg)),Mg}var $S;function yR(){return $S||($S=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=vR();function n(a,o=0,u={}){const{leading:c=!0,trailing:f=!0}=u;return t.debounce(a,o,{leading:c,maxWait:o,trailing:f})}e.throttle=n})(Cg)),Cg}var _g,LS;function bR(){return LS||(LS=1,_g=yR().throttle),_g}var xR=bR();const wR=Oi(xR);var Kc=function(t,n){for(var a=arguments.length,o=new Array(a>2?a-2:0),u=2;u<a;u++)o[u-2]=arguments[u]},eT=(e,t,n)=>{var{width:a="100%",height:o="100%",aspect:u,maxHeight:c}=n,f=Zr(a)?e:Number(a),d=Zr(o)?t:Number(o);return u&&u>0&&(f?d=f/u:d&&(f=d*u),c&&d>c&&(d=c)),{calculatedWidth:f,calculatedHeight:d}},SR={width:0,height:0,overflow:"visible"},ER={width:0,overflowX:"visible"},AR={height:0,overflowY:"visible"},OR={},TR=e=>{var{width:t,height:n}=e,a=Zr(t),o=Zr(n);return a&&o?SR:a?ER:o?AR:OR};function jR(e){var{width:t,height:n,aspect:a}=e,o=t,u=n;return o===void 0&&u===void 0?(o="100%",u="100%"):o===void 0?o=a&&a>0?void 0:"100%":u===void 0&&(u=a&&a>0?void 0:"100%"),{width:o,height:u}}function cn(e){return Number.isFinite(e)}function Mo(e){return typeof e=="number"&&e>0&&Number.isFinite(e)}function Cm(){return Cm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Cm.apply(null,arguments)}function BS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function US(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?BS(Object(n),!0).forEach(function(a){CR(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):BS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function CR(e,t,n){return(t=MR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function MR(e){var t=kR(e,"string");return typeof t=="symbol"?t:t+""}function kR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var tT=x.createContext({width:-1,height:-1});function nT(e){var{children:t,width:n,height:a}=e,o=x.useMemo(()=>({width:n,height:a}),[n,a]);return n<=0||a<=0?null:x.createElement(tT.Provider,{value:o},t)}var Hv=()=>x.useContext(tT),_R=x.forwardRef((e,t)=>{var{aspect:n,initialDimension:a={width:-1,height:-1},width:o,height:u,minWidth:c=0,minHeight:f,maxHeight:d,children:h,debounce:p=0,id:m,className:y,onResize:b,style:A={}}=e,S=x.useRef(null),E=x.useRef();E.current=b,x.useImperativeHandle(t,()=>S.current);var[j,M]=x.useState({containerWidth:a.width,containerHeight:a.height}),k=x.useCallback((Y,F)=>{M(ie=>{var Q=Math.round(Y),re=Math.round(F);return ie.containerWidth===Q&&ie.containerHeight===re?ie:{containerWidth:Q,containerHeight:re}})},[]);x.useEffect(()=>{var Y=re=>{var se,{width:ge,height:ve}=re[0].contentRect;k(ge,ve),(se=E.current)===null||se===void 0||se.call(E,ge,ve)};p>0&&(Y=wR(Y,p,{trailing:!0,leading:!1}));var F=new ResizeObserver(Y),{width:ie,height:Q}=S.current.getBoundingClientRect();return k(ie,Q),F.observe(S.current),()=>{F.disconnect()}},[k,p]);var{containerWidth:R,containerHeight:D}=j;Kc(!n||n>0,"The aspect(%s) must be greater than zero.",n);var{calculatedWidth:$,calculatedHeight:B}=eT(R,D,{width:o,height:u,aspect:n,maxHeight:d});return Kc($>0||B>0,`The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`,$,B,o,u,c,f,n),x.createElement("div",{id:m?"".concat(m):void 0,className:nt("recharts-responsive-container",y),style:US(US({},A),{},{width:o,height:u,minWidth:c,minHeight:f,maxHeight:d}),ref:S},x.createElement("div",{style:TR({width:o,height:u})},x.createElement(nT,{width:$,height:B},h)))}),DR=x.forwardRef((e,t)=>{var n=Hv();if(Mo(n.width)&&Mo(n.height))return e.children;var{width:a,height:o}=jR({width:e.width,height:e.height,aspect:e.aspect}),{calculatedWidth:u,calculatedHeight:c}=eT(void 0,void 0,{width:a,height:o,aspect:e.aspect,maxHeight:e.maxHeight});return we(u)&&we(c)?x.createElement(nT,{width:u,height:c},e.children):x.createElement(_R,Cm({},e,{width:a,height:o,ref:t}))}),Lf=()=>{var e,t=Tn(),n=me(pR),a=me($f),o=(e=me(Nf))===null||e===void 0?void 0:e.padding;return!t||!a||!o?n:{width:a.width-o.left-o.right,height:a.height-o.top-o.bottom,x:o.left,y:o.top}},zR={top:0,bottom:0,left:0,right:0,width:0,height:0,brushBottom:0},rT=()=>{var e;return(e=me(It))!==null&&e!==void 0?e:zR},aT=()=>me(na),iT=()=>me(ra),rt=e=>e.layout.layoutType,Yv=()=>me(rt),Bf=e=>{var t=Kt(),n=Tn(),{width:a,height:o}=e,u=Hv(),c=a,f=o;return u&&(c=u.width>0?u.width:a,f=u.height>0?u.height:o),x.useEffect(()=>{!n&&Mo(c)&&Mo(f)&&t(CP({width:c,height:f}))},[t,n,c,f]),null},PR={settings:{layout:"horizontal",align:"center",verticalAlign:"middle",itemSorter:"value"},size:{width:0,height:0},payload:[]},oT=On({name:"legend",initialState:PR,reducers:{setLegendSize(e,t){e.size.width=t.payload.width,e.size.height=t.payload.height},setLegendSettings(e,t){e.settings.align=t.payload.align,e.settings.layout=t.payload.layout,e.settings.verticalAlign=t.payload.verticalAlign,e.settings.itemSorter=t.payload.itemSorter},addLegendPayload:{reducer(e,t){e.payload.push(t.payload)},prepare:Qt()},removeLegendPayload:{reducer(e,t){var n=Kr(e).payload.indexOf(t.payload);n>-1&&e.payload.splice(n,1)},prepare:Qt()}}}),{setLegendSize:UX,setLegendSettings:IX,addLegendPayload:RR,removeLegendPayload:NR}=oT.actions,$R=oT.reducer;function Mm(){return Mm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Mm.apply(null,arguments)}function IS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Dg(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?IS(Object(n),!0).forEach(function(a){LR(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):IS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function LR(e,t,n){return(t=BR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function BR(e){var t=UR(e,"string");return typeof t=="symbol"?t:t+""}function UR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function IR(e){return Array.isArray(e)&&xr(e[0])&&xr(e[1])?e.join(" ~ "):e}var qR=e=>{var{separator:t=" : ",contentStyle:n={},itemStyle:a={},labelStyle:o={},payload:u,formatter:c,itemSorter:f,wrapperClassName:d,labelClassName:h,label:p,labelFormatter:m,accessibilityLayer:y=!1}=e,b=()=>{if(u&&u.length){var D={padding:0,margin:0},$=(f?Mf(u,f):u).map((B,Y)=>{if(B.type==="none")return null;var F=B.formatter||c||IR,{value:ie,name:Q}=B,re=ie,se=Q;if(F){var ge=F(ie,Q,B,Y,u);if(Array.isArray(ge))[re,se]=ge;else if(ge!=null)re=ge;else return null}var ve=Dg({display:"block",paddingTop:4,paddingBottom:4,color:B.color||"#000"},a);return x.createElement("li",{className:"recharts-tooltip-item",key:"tooltip-item-".concat(Y),style:ve},xr(se)?x.createElement("span",{className:"recharts-tooltip-item-name"},se):null,xr(se)?x.createElement("span",{className:"recharts-tooltip-item-separator"},t):null,x.createElement("span",{className:"recharts-tooltip-item-value"},re),x.createElement("span",{className:"recharts-tooltip-item-unit"},B.unit||""))});return x.createElement("ul",{className:"recharts-tooltip-item-list",style:D},$)}return null},A=Dg({margin:0,padding:10,backgroundColor:"#fff",border:"1px solid #ccc",whiteSpace:"nowrap"},n),S=Dg({margin:0},o),E=!Dt(p),j=E?p:"",M=nt("recharts-default-tooltip",d),k=nt("recharts-tooltip-label",h);E&&m&&u!==void 0&&u!==null&&(j=m(p,u));var R=y?{role:"status","aria-live":"assertive"}:{};return x.createElement("div",Mm({className:M,style:A},R),x.createElement("p",{className:k,style:S},x.isValidElement(j)?j:"".concat(j)),b())},Fl="recharts-tooltip-wrapper",HR={visibility:"hidden"};function YR(e){var{coordinate:t,translateX:n,translateY:a}=e;return nt(Fl,{["".concat(Fl,"-right")]:we(n)&&t&&we(t.x)&&n>=t.x,["".concat(Fl,"-left")]:we(n)&&t&&we(t.x)&&n<t.x,["".concat(Fl,"-bottom")]:we(a)&&t&&we(t.y)&&a>=t.y,["".concat(Fl,"-top")]:we(a)&&t&&we(t.y)&&a<t.y})}function qS(e){var{allowEscapeViewBox:t,coordinate:n,key:a,offsetTopLeft:o,position:u,reverseDirection:c,tooltipDimension:f,viewBox:d,viewBoxDimension:h}=e;if(u&&we(u[a]))return u[a];var p=n[a]-f-(o>0?o:0),m=n[a]+o;if(t[a])return c[a]?p:m;var y=d[a];if(y==null)return 0;if(c[a]){var b=p,A=y;return b<A?Math.max(m,y):Math.max(p,y)}if(h==null)return 0;var S=m+f,E=y+h;return S>E?Math.max(p,y):Math.max(m,y)}function GR(e){var{translateX:t,translateY:n,useTranslate3d:a}=e;return{transform:a?"translate3d(".concat(t,"px, ").concat(n,"px, 0)"):"translate(".concat(t,"px, ").concat(n,"px)")}}function XR(e){var{allowEscapeViewBox:t,coordinate:n,offsetTopLeft:a,position:o,reverseDirection:u,tooltipBox:c,useTranslate3d:f,viewBox:d}=e,h,p,m;return c.height>0&&c.width>0&&n?(p=qS({allowEscapeViewBox:t,coordinate:n,key:"x",offsetTopLeft:a,position:o,reverseDirection:u,tooltipDimension:c.width,viewBox:d,viewBoxDimension:d.width}),m=qS({allowEscapeViewBox:t,coordinate:n,key:"y",offsetTopLeft:a,position:o,reverseDirection:u,tooltipDimension:c.height,viewBox:d,viewBoxDimension:d.height}),h=GR({translateX:p,translateY:m,useTranslate3d:f})):h=HR,{cssProperties:h,cssClasses:YR({translateX:p,translateY:m,coordinate:n})}}function HS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function cc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?HS(Object(n),!0).forEach(function(a){km(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):HS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function km(e,t,n){return(t=KR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function KR(e){var t=VR(e,"string");return typeof t=="symbol"?t:t+""}function VR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class FR extends x.PureComponent{constructor(){super(...arguments),km(this,"state",{dismissed:!1,dismissedAtCoordinate:{x:0,y:0}}),km(this,"handleKeyDown",t=>{if(t.key==="Escape"){var n,a,o,u;this.setState({dismissed:!0,dismissedAtCoordinate:{x:(n=(a=this.props.coordinate)===null||a===void 0?void 0:a.x)!==null&&n!==void 0?n:0,y:(o=(u=this.props.coordinate)===null||u===void 0?void 0:u.y)!==null&&o!==void 0?o:0}})}})}componentDidMount(){document.addEventListener("keydown",this.handleKeyDown)}componentWillUnmount(){document.removeEventListener("keydown",this.handleKeyDown)}componentDidUpdate(){var t,n;this.state.dismissed&&(((t=this.props.coordinate)===null||t===void 0?void 0:t.x)!==this.state.dismissedAtCoordinate.x||((n=this.props.coordinate)===null||n===void 0?void 0:n.y)!==this.state.dismissedAtCoordinate.y)&&(this.state.dismissed=!1)}render(){var{active:t,allowEscapeViewBox:n,animationDuration:a,animationEasing:o,children:u,coordinate:c,hasPayload:f,isAnimationActive:d,offset:h,position:p,reverseDirection:m,useTranslate3d:y,viewBox:b,wrapperStyle:A,lastBoundingBox:S,innerRef:E,hasPortalFromProps:j}=this.props,{cssClasses:M,cssProperties:k}=XR({allowEscapeViewBox:n,coordinate:c,offsetTopLeft:h,position:p,reverseDirection:m,tooltipBox:{height:S.height,width:S.width},useTranslate3d:y,viewBox:b}),R=j?{}:cc(cc({transition:d&&t?"transform ".concat(a,"ms ").concat(o):void 0},k),{},{pointerEvents:"none",visibility:!this.state.dismissed&&t&&f?"visible":"hidden",position:"absolute",top:0,left:0}),D=cc(cc({},R),{},{visibility:!this.state.dismissed&&t&&f?"visible":"hidden"},A);return x.createElement("div",{xmlns:"http://www.w3.org/1999/xhtml",tabIndex:-1,className:M,style:D,ref:E},u)}}var ZR=()=>!(typeof window<"u"&&window.document&&window.document.createElement&&window.setTimeout),Lo={devToolsEnabled:!1,isSsr:ZR()},lT=()=>me(e=>e.rootProps.accessibilityLayer);function _m(){return _m=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},_m.apply(null,arguments)}function YS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function GS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?YS(Object(n),!0).forEach(function(a){QR(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):YS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function QR(e,t,n){return(t=WR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function WR(e){var t=JR(e,"string");return typeof t=="symbol"?t:t+""}function JR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var XS={curveBasisClosed:xz,curveBasisOpen:wz,curveBasis:bz,curveBumpX:vz,curveBumpY:yz,curveLinearClosed:Sz,curveLinear:Tf,curveMonotoneX:Ez,curveMonotoneY:Az,curveNatural:Oz,curveStep:Tz,curveStepAfter:Cz,curveStepBefore:jz},fc=e=>cn(e.x)&&cn(e.y),Zl=e=>e.x,Ql=e=>e.y,eN=(e,t)=>{if(typeof e=="function")return e;var n="curve".concat(Dv(e));return(n==="curveMonotone"||n==="curveBump")&&t?XS["".concat(n).concat(t==="vertical"?"Y":"X")]:XS[n]||Tf},tN=e=>{var{type:t="linear",points:n=[],baseLine:a,layout:o,connectNulls:u=!1}=e,c=eN(t,o),f=u?n.filter(fc):n,d;if(Array.isArray(a)){var h=u?a.filter(m=>fc(m)):a,p=f.map((m,y)=>GS(GS({},m),{},{base:h[y]}));return o==="vertical"?d=rc().y(Ql).x1(Zl).x0(m=>m.base.x):d=rc().x(Zl).y1(Ql).y0(m=>m.base.y),d.defined(fc).curve(c),d(p)}return o==="vertical"&&we(a)?d=rc().y(Ql).x1(Zl).x0(a):we(a)?d=rc().x(Zl).y1(Ql).y0(a):d=WA().x(Zl).y(Ql),d.defined(fc).curve(c),d(f)},uT=e=>{var{className:t,points:n,path:a,pathRef:o}=e;if((!n||!n.length)&&!a)return null;var u=n&&n.length?tN(e):a;return x.createElement("path",_m({},br(e),zv(e),{className:nt("recharts-curve",t),d:u===null?void 0:u,ref:o}))},nN=["x","y","top","left","width","height","className"];function Dm(){return Dm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Dm.apply(null,arguments)}function KS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function rN(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?KS(Object(n),!0).forEach(function(a){aN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):KS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function aN(e,t,n){return(t=iN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function iN(e){var t=oN(e,"string");return typeof t=="symbol"?t:t+""}function oN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function lN(e,t){if(e==null)return{};var n,a,o=uN(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function uN(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var sN=(e,t,n,a,o,u)=>"M".concat(e,",").concat(o,"v").concat(a,"M").concat(u,",").concat(t,"h").concat(n),cN=e=>{var{x:t=0,y:n=0,top:a=0,left:o=0,width:u=0,height:c=0,className:f}=e,d=lN(e,nN),h=rN({x:t,y:n,top:a,left:o,width:u,height:c},d);return!we(t)||!we(n)||!we(u)||!we(c)||!we(a)||!we(o)?null:x.createElement("path",Dm({},qn(h),{className:nt("recharts-cross",f),d:sN(t,n,u,c,a,o)}))};function fN(e,t,n,a){var o=a/2;return{stroke:"none",fill:"#ccc",x:e==="horizontal"?t.x-o:n.left+.5,y:e==="horizontal"?n.top+.5:t.y-o,width:e==="horizontal"?a:n.width-1,height:e==="horizontal"?n.height-1:a}}function VS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function dN(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?VS(Object(n),!0).forEach(function(a){hN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):VS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function hN(e,t,n){return(t=pN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function pN(e){var t=gN(e,"string");return typeof t=="symbol"?t:t+""}function gN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Gn(e,t){var n=dN({},e),a=t,o=Object.keys(t),u=o.reduce((c,f)=>(c[f]===void 0&&a[f]!==void 0&&(c[f]=a[f]),c),n);return u}function mN(){}function vN(e){return e!=null}function FS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function ZS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?FS(Object(n),!0).forEach(function(a){yN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):FS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function yN(e,t,n){return(t=bN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function bN(e){var t=xN(e,"string");return typeof t=="symbol"?t:t+""}function xN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var wN=e=>e.replace(/([A-Z])/g,t=>"-".concat(t.toLowerCase())),SN=(e,t,n)=>e.map(a=>"".concat(wN(a)," ").concat(t,"ms ").concat(n)).join(","),EN=(e,t)=>[Object.keys(e),Object.keys(t)].reduce((n,a)=>n.filter(o=>a.includes(o))),hu=(e,t)=>Object.keys(t).reduce((n,a)=>ZS(ZS({},n),{},{[a]:e(a,t[a])}),{});function QS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Bt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?QS(Object(n),!0).forEach(function(a){AN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):QS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function AN(e,t,n){return(t=ON(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ON(e){var t=TN(e,"string");return typeof t=="symbol"?t:t+""}function TN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Vc=(e,t,n)=>e+(t-e)*n,zm=e=>{var{from:t,to:n}=e;return t!==n},sT=(e,t,n)=>{var a=hu((o,u)=>{if(zm(u)){var[c,f]=e(u.from,u.to,u.velocity);return Bt(Bt({},u),{},{from:c,velocity:f})}return u},t);return n<1?hu((o,u)=>zm(u)?Bt(Bt({},u),{},{velocity:Vc(u.velocity,a[o].velocity,n),from:Vc(u.from,a[o].from,n)}):u,t):sT(e,a,n-1)};function jN(e,t,n,a,o,u){var c,f=a.reduce((y,b)=>Bt(Bt({},y),{},{[b]:{from:e[b],velocity:0,to:t[b]}}),{}),d=()=>hu((y,b)=>b.from,f),h=()=>!Object.values(f).filter(zm).length,p=null,m=y=>{c||(c=y);var b=y-c,A=b/n.dt;f=sT(n,f,A),o(Bt(Bt(Bt({},e),t),d())),c=y,h()||(p=u.setTimeout(m))};return()=>(p=u.setTimeout(m),()=>{p()})}function CN(e,t,n,a,o,u,c){var f=null,d=o.reduce((m,y)=>Bt(Bt({},m),{},{[y]:[e[y],t[y]]}),{}),h,p=m=>{h||(h=m);var y=(m-h)/a,b=hu((S,E)=>Vc(...E,n(y)),d);if(u(Bt(Bt(Bt({},e),t),b)),y<1)f=c.setTimeout(p);else{var A=hu((S,E)=>Vc(...E,n(1)),d);u(Bt(Bt(Bt({},e),t),A))}};return()=>(f=c.setTimeout(p),()=>{f()})}const MN=(e,t,n,a,o,u)=>{var c=EN(e,t);return n.isStepper===!0?jN(e,t,n,c,o,u):CN(e,t,n,a,c,o,u)};var Fc=1e-4,cT=(e,t)=>[0,3*e,3*t-6*e,3*e-3*t+1],fT=(e,t)=>e.map((n,a)=>n*t**a).reduce((n,a)=>n+a),WS=(e,t)=>n=>{var a=cT(e,t);return fT(a,n)},kN=(e,t)=>n=>{var a=cT(e,t),o=[...a.map((u,c)=>u*c).slice(1),0];return fT(o,n)},JS=function(){for(var t,n,a,o,u=arguments.length,c=new Array(u),f=0;f<u;f++)c[f]=arguments[f];if(c.length===1)switch(c[0]){case"linear":[t,a,n,o]=[0,0,1,1];break;case"ease":[t,a,n,o]=[.25,.1,.25,1];break;case"ease-in":[t,a,n,o]=[.42,0,1,1];break;case"ease-out":[t,a,n,o]=[.42,0,.58,1];break;case"ease-in-out":[t,a,n,o]=[0,0,.58,1];break;default:{var d=c[0].split("(");d[0]==="cubic-bezier"&&d[1].split(")")[0].split(",").length===4&&([t,a,n,o]=d[1].split(")")[0].split(",").map(A=>parseFloat(A)))}}else c.length===4&&([t,a,n,o]=c);var h=WS(t,n),p=WS(a,o),m=kN(t,n),y=A=>A>1?1:A<0?0:A,b=A=>{for(var S=A>1?1:A,E=S,j=0;j<8;++j){var M=h(E)-S,k=m(E);if(Math.abs(M-S)<Fc||k<Fc)return p(E);E=y(E-M/k)}return p(E)};return b.isStepper=!1,b},_N=function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},{stiff:n=100,damping:a=8,dt:o=17}=t,u=(c,f,d)=>{var h=-(c-f)*n,p=d*a,m=d+(h-p)*o/1e3,y=d*o/1e3+c;return Math.abs(y-f)<Fc&&Math.abs(m)<Fc?[f,0]:[y,m]};return u.isStepper=!0,u.dt=o,u},DN=e=>{if(typeof e=="string")switch(e){case"ease":case"ease-in-out":case"ease-out":case"ease-in":case"linear":return JS(e);case"spring":return _N();default:if(e.split("(")[0]==="cubic-bezier")return JS(e)}return typeof e=="function"?e:null};function zN(e){var t,n=()=>null,a=!1,o=null,u=c=>{if(!a){if(Array.isArray(c)){if(!c.length)return;var f=c,[d,...h]=f;if(typeof d=="number"){o=e.setTimeout(u.bind(null,h),d);return}u(d),o=e.setTimeout(u.bind(null,h));return}typeof c=="string"&&(t=c,n(t)),typeof c=="object"&&(t=c,n(t)),typeof c=="function"&&c()}};return{stop:()=>{a=!0},start:c=>{a=!1,o&&(o(),o=null),u(c)},subscribe:c=>(n=c,()=>{n=()=>null}),getTimeoutController:()=>e}}class PN{setTimeout(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,a=performance.now(),o=null,u=c=>{c-a>=n?t(c):typeof requestAnimationFrame=="function"&&(o=requestAnimationFrame(u))};return o=requestAnimationFrame(u),()=>{cancelAnimationFrame(o)}}}function RN(){return zN(new PN)}var NN=x.createContext(RN);function $N(e,t){var n=x.useContext(NN);return x.useMemo(()=>t??n(e),[e,t,n])}var LN={begin:0,duration:1e3,easing:"ease",isActive:!0,canBegin:!0,onAnimationEnd:()=>{},onAnimationStart:()=>{}},e2={t:0},zg={t:1};function dT(e){var t=Gn(e,LN),{isActive:n,canBegin:a,duration:o,easing:u,begin:c,onAnimationEnd:f,onAnimationStart:d,children:h}=t,p=$N(t.animationId,t.animationManager),[m,y]=x.useState(n?e2:zg),b=x.useRef(null);return x.useEffect(()=>{n||y(zg)},[n]),x.useEffect(()=>{if(!n||!a)return mN;var A=MN(e2,zg,DN(u),o,y,p.getTimeoutController()),S=()=>{b.current=A()};return p.start([d,c,S,o,f]),()=>{p.stop(),b.current&&b.current(),f()}},[n,a,o,u,c,d,f,p]),h(m.t)}function hT(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"animation-",n=x.useRef(cu(t)),a=x.useRef(e);return a.current!==e&&(n.current=cu(t),a.current=e),n.current}var BN=["radius"],UN=["radius"];function t2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function n2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?t2(Object(n),!0).forEach(function(a){IN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):t2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function IN(e,t,n){return(t=qN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function qN(e){var t=HN(e,"string");return typeof t=="symbol"?t:t+""}function HN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Zc(){return Zc=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Zc.apply(null,arguments)}function r2(e,t){if(e==null)return{};var n,a,o=YN(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function YN(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var a2=(e,t,n,a,o)=>{var u=Math.min(Math.abs(n)/2,Math.abs(a)/2),c=a>=0?1:-1,f=n>=0?1:-1,d=a>=0&&n>=0||a<0&&n<0?1:0,h;if(u>0&&o instanceof Array){for(var p=[0,0,0,0],m=0,y=4;m<y;m++)p[m]=o[m]>u?u:o[m];h="M".concat(e,",").concat(t+c*p[0]),p[0]>0&&(h+="A ".concat(p[0],",").concat(p[0],",0,0,").concat(d,",").concat(e+f*p[0],",").concat(t)),h+="L ".concat(e+n-f*p[1],",").concat(t),p[1]>0&&(h+="A ".concat(p[1],",").concat(p[1],",0,0,").concat(d,`,
        `).concat(e+n,",").concat(t+c*p[1])),h+="L ".concat(e+n,",").concat(t+a-c*p[2]),p[2]>0&&(h+="A ".concat(p[2],",").concat(p[2],",0,0,").concat(d,`,
        `).concat(e+n-f*p[2],",").concat(t+a)),h+="L ".concat(e+f*p[3],",").concat(t+a),p[3]>0&&(h+="A ".concat(p[3],",").concat(p[3],",0,0,").concat(d,`,
        `).concat(e,",").concat(t+a-c*p[3])),h+="Z"}else if(u>0&&o===+o&&o>0){var b=Math.min(u,o);h="M ".concat(e,",").concat(t+c*b,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+f*b,",").concat(t,`
            L `).concat(e+n-f*b,",").concat(t,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+n,",").concat(t+c*b,`
            L `).concat(e+n,",").concat(t+a-c*b,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+n-f*b,",").concat(t+a,`
            L `).concat(e+f*b,",").concat(t+a,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e,",").concat(t+a-c*b," Z")}else h="M ".concat(e,",").concat(t," h ").concat(n," v ").concat(a," h ").concat(-n," Z");return h},GN={x:0,y:0,width:0,height:0,radius:0,isAnimationActive:!1,isUpdateAnimationActive:!1,animationBegin:0,animationDuration:1500,animationEasing:"ease"},XN=e=>{var t=Gn(e,GN),n=x.useRef(null),[a,o]=x.useState(-1);x.useEffect(()=>{if(n.current&&n.current.getTotalLength)try{var K=n.current.getTotalLength();K&&o(K)}catch{}},[]);var{x:u,y:c,width:f,height:d,radius:h,className:p}=t,{animationEasing:m,animationDuration:y,animationBegin:b,isAnimationActive:A,isUpdateAnimationActive:S}=t,E=x.useRef(f),j=x.useRef(d),M=x.useRef(u),k=x.useRef(c),R=x.useMemo(()=>({x:u,y:c,width:f,height:d,radius:h}),[u,c,f,d,h]),D=hT(R,"rectangle-");if(u!==+u||c!==+c||f!==+f||d!==+d||f===0||d===0)return null;var $=nt("recharts-rectangle",p);if(!S){var B=qn(t),{radius:Y}=B,F=r2(B,BN);return x.createElement("path",Zc({},F,{radius:typeof h=="number"?h:void 0,className:$,d:a2(u,c,f,d,h)}))}var ie=E.current,Q=j.current,re=M.current,se=k.current,ge="0px ".concat(a===-1?1:a,"px"),ve="".concat(a,"px 0px"),L=SN(["strokeDasharray"],y,typeof m=="string"?m:void 0);return x.createElement(dT,{animationId:D,key:D,canBegin:a>0,duration:y,easing:m,isActive:S,begin:b},K=>{var le=Ur(ie,f,K),ue=Ur(Q,d,K),Ae=Ur(re,u,K),Re=Ur(se,c,K);n.current&&(E.current=le,j.current=ue,M.current=Ae,k.current=Re);var Ce;A?K>0?Ce={transition:L,strokeDasharray:ve}:Ce={strokeDasharray:ge}:Ce={strokeDasharray:ve};var Te=qn(t),{radius:Ge}=Te,Ie=r2(Te,UN);return x.createElement("path",Zc({},Ie,{radius:typeof h=="number"?h:void 0,className:$,d:a2(Ae,Re,le,ue,h),ref:n,style:n2(n2({},Ce),t.style)}))})};function pT(e){var{cx:t,cy:n,radius:a,startAngle:o,endAngle:u}=e,c=Ut(t,n,a,o),f=Ut(t,n,a,u);return{points:[c,f],cx:t,cy:n,radius:a,startAngle:o,endAngle:u}}function Pm(){return Pm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Pm.apply(null,arguments)}var KN=(e,t)=>{var n=Un(t-e),a=Math.min(Math.abs(t-e),359.999);return n*a},dc=e=>{var{cx:t,cy:n,radius:a,angle:o,sign:u,isExternal:c,cornerRadius:f,cornerIsExternal:d}=e,h=f*(c?1:-1)+a,p=Math.asin(f/h)/Xc,m=d?o:o+u*p,y=Ut(t,n,h,m),b=Ut(t,n,a,m),A=d?o-u*p:o,S=Ut(t,n,h*Math.cos(p*Xc),A);return{center:y,circleTangency:b,lineTangency:S,theta:p}},gT=e=>{var{cx:t,cy:n,innerRadius:a,outerRadius:o,startAngle:u,endAngle:c}=e,f=KN(u,c),d=u+f,h=Ut(t,n,o,u),p=Ut(t,n,o,d),m="M ".concat(h.x,",").concat(h.y,`
    A `).concat(o,",").concat(o,`,0,
    `).concat(+(Math.abs(f)>180),",").concat(+(u>d),`,
    `).concat(p.x,",").concat(p.y,`
  `);if(a>0){var y=Ut(t,n,a,u),b=Ut(t,n,a,d);m+="L ".concat(b.x,",").concat(b.y,`
            A `).concat(a,",").concat(a,`,0,
            `).concat(+(Math.abs(f)>180),",").concat(+(u<=d),`,
            `).concat(y.x,",").concat(y.y," Z")}else m+="L ".concat(t,",").concat(n," Z");return m},VN=e=>{var{cx:t,cy:n,innerRadius:a,outerRadius:o,cornerRadius:u,forceCornerRadius:c,cornerIsExternal:f,startAngle:d,endAngle:h}=e,p=Un(h-d),{circleTangency:m,lineTangency:y,theta:b}=dc({cx:t,cy:n,radius:o,angle:d,sign:p,cornerRadius:u,cornerIsExternal:f}),{circleTangency:A,lineTangency:S,theta:E}=dc({cx:t,cy:n,radius:o,angle:h,sign:-p,cornerRadius:u,cornerIsExternal:f}),j=f?Math.abs(d-h):Math.abs(d-h)-b-E;if(j<0)return c?"M ".concat(y.x,",").concat(y.y,`
        a`).concat(u,",").concat(u,",0,0,1,").concat(u*2,`,0
        a`).concat(u,",").concat(u,",0,0,1,").concat(-u*2,`,0
      `):gT({cx:t,cy:n,innerRadius:a,outerRadius:o,startAngle:d,endAngle:h});var M="M ".concat(y.x,",").concat(y.y,`
    A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(m.x,",").concat(m.y,`
    A`).concat(o,",").concat(o,",0,").concat(+(j>180),",").concat(+(p<0),",").concat(A.x,",").concat(A.y,`
    A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(S.x,",").concat(S.y,`
  `);if(a>0){var{circleTangency:k,lineTangency:R,theta:D}=dc({cx:t,cy:n,radius:a,angle:d,sign:p,isExternal:!0,cornerRadius:u,cornerIsExternal:f}),{circleTangency:$,lineTangency:B,theta:Y}=dc({cx:t,cy:n,radius:a,angle:h,sign:-p,isExternal:!0,cornerRadius:u,cornerIsExternal:f}),F=f?Math.abs(d-h):Math.abs(d-h)-D-Y;if(F<0&&u===0)return"".concat(M,"L").concat(t,",").concat(n,"Z");M+="L".concat(B.x,",").concat(B.y,`
      A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat($.x,",").concat($.y,`
      A`).concat(a,",").concat(a,",0,").concat(+(F>180),",").concat(+(p>0),",").concat(k.x,",").concat(k.y,`
      A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(R.x,",").concat(R.y,"Z")}else M+="L".concat(t,",").concat(n,"Z");return M},FN={cx:0,cy:0,innerRadius:0,outerRadius:0,startAngle:0,endAngle:0,cornerRadius:0,forceCornerRadius:!1,cornerIsExternal:!1},ZN=e=>{var t=Gn(e,FN),{cx:n,cy:a,innerRadius:o,outerRadius:u,cornerRadius:c,forceCornerRadius:f,cornerIsExternal:d,startAngle:h,endAngle:p,className:m}=t;if(u<o||h===p)return null;var y=nt("recharts-sector",m),b=u-o,A=Ba(c,b,0,!0),S;return A>0&&Math.abs(h-p)<360?S=VN({cx:n,cy:a,innerRadius:o,outerRadius:u,cornerRadius:Math.min(A,b/2),forceCornerRadius:f,cornerIsExternal:d,startAngle:h,endAngle:p}):S=gT({cx:n,cy:a,innerRadius:o,outerRadius:u,startAngle:h,endAngle:p}),x.createElement("path",Pm({},qn(t),{className:y,d:S}))};function QN(e,t,n){var a,o,u,c;if(e==="horizontal")a=t.x,u=a,o=n.top,c=n.top+n.height;else if(e==="vertical")o=t.y,c=o,a=n.left,u=n.left+n.width;else if(t.cx!=null&&t.cy!=null)if(e==="centric"){var{cx:f,cy:d,innerRadius:h,outerRadius:p,angle:m}=t,y=Ut(f,d,h,m),b=Ut(f,d,p,m);a=y.x,o=y.y,u=b.x,c=b.y}else return pT(t);return[{x:a,y:o},{x:u,y:c}]}var Pg={},Rg={},Ng={},i2;function WN(){return i2||(i2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=bO();function n(a){return t.isSymbol(a)?NaN:Number(a)}e.toNumber=n})(Ng)),Ng}var o2;function JN(){return o2||(o2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=WN();function n(a){return a?(a=t.toNumber(a),a===1/0||a===-1/0?(a<0?-1:1)*Number.MAX_VALUE:a===a?a:0):a===0?a:0}e.toFinite=n})(Rg)),Rg}var l2;function e5(){return l2||(l2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=xO(),n=JN();function a(o,u,c){c&&typeof c!="number"&&t.isIterateeCall(o,u,c)&&(u=c=void 0),o=n.toFinite(o),u===void 0?(u=o,o=0):u=n.toFinite(u),c=c===void 0?o<u?1:-1:n.toFinite(c);const f=Math.max(Math.ceil((u-o)/(c||1)),0),d=new Array(f);for(let h=0;h<f;h++)d[h]=o,o+=c;return d}e.range=a})(Pg)),Pg}var $g,u2;function t5(){return u2||(u2=1,$g=e5().range),$g}var n5=t5();const mT=Oi(n5);function $a(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function r5(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Gv(e){let t,n,a;e.length!==2?(t=$a,n=(f,d)=>$a(e(f),d),a=(f,d)=>e(f)-d):(t=e===$a||e===r5?e:a5,n=e,a=e);function o(f,d,h=0,p=f.length){if(h<p){if(t(d,d)!==0)return p;do{const m=h+p>>>1;n(f[m],d)<0?h=m+1:p=m}while(h<p)}return h}function u(f,d,h=0,p=f.length){if(h<p){if(t(d,d)!==0)return p;do{const m=h+p>>>1;n(f[m],d)<=0?h=m+1:p=m}while(h<p)}return h}function c(f,d,h=0,p=f.length){const m=o(f,d,h,p-1);return m>h&&a(f[m-1],d)>-a(f[m],d)?m-1:m}return{left:o,center:c,right:u}}function a5(){return 0}function vT(e){return e===null?NaN:+e}function*i5(e,t){for(let n of e)n!=null&&(n=+n)>=n&&(yield n)}const o5=Gv($a),Tu=o5.right;Gv(vT).center;class s2 extends Map{constructor(t,n=s5){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),t!=null)for(const[a,o]of t)this.set(a,o)}get(t){return super.get(c2(this,t))}has(t){return super.has(c2(this,t))}set(t,n){return super.set(l5(this,t),n)}delete(t){return super.delete(u5(this,t))}}function c2({_intern:e,_key:t},n){const a=t(n);return e.has(a)?e.get(a):n}function l5({_intern:e,_key:t},n){const a=t(n);return e.has(a)?e.get(a):(e.set(a,n),n)}function u5({_intern:e,_key:t},n){const a=t(n);return e.has(a)&&(n=e.get(a),e.delete(a)),n}function s5(e){return e!==null&&typeof e=="object"?e.valueOf():e}function c5(e=$a){if(e===$a)return yT;if(typeof e!="function")throw new TypeError("compare is not a function");return(t,n)=>{const a=e(t,n);return a||a===0?a:(e(n,n)===0)-(e(t,t)===0)}}function yT(e,t){return(e==null||!(e>=e))-(t==null||!(t>=t))||(e<t?-1:e>t?1:0)}const f5=Math.sqrt(50),d5=Math.sqrt(10),h5=Math.sqrt(2);function Qc(e,t,n){const a=(t-e)/Math.max(0,n),o=Math.floor(Math.log10(a)),u=a/Math.pow(10,o),c=u>=f5?10:u>=d5?5:u>=h5?2:1;let f,d,h;return o<0?(h=Math.pow(10,-o)/c,f=Math.round(e*h),d=Math.round(t*h),f/h<e&&++f,d/h>t&&--d,h=-h):(h=Math.pow(10,o)*c,f=Math.round(e/h),d=Math.round(t/h),f*h<e&&++f,d*h>t&&--d),d<f&&.5<=n&&n<2?Qc(e,t,n*2):[f,d,h]}function Rm(e,t,n){if(t=+t,e=+e,n=+n,!(n>0))return[];if(e===t)return[e];const a=t<e,[o,u,c]=a?Qc(t,e,n):Qc(e,t,n);if(!(u>=o))return[];const f=u-o+1,d=new Array(f);if(a)if(c<0)for(let h=0;h<f;++h)d[h]=(u-h)/-c;else for(let h=0;h<f;++h)d[h]=(u-h)*c;else if(c<0)for(let h=0;h<f;++h)d[h]=(o+h)/-c;else for(let h=0;h<f;++h)d[h]=(o+h)*c;return d}function Nm(e,t,n){return t=+t,e=+e,n=+n,Qc(e,t,n)[2]}function $m(e,t,n){t=+t,e=+e,n=+n;const a=t<e,o=a?Nm(t,e,n):Nm(e,t,n);return(a?-1:1)*(o<0?1/-o:o)}function f2(e,t){let n;for(const a of e)a!=null&&(n<a||n===void 0&&a>=a)&&(n=a);return n}function d2(e,t){let n;for(const a of e)a!=null&&(n>a||n===void 0&&a>=a)&&(n=a);return n}function bT(e,t,n=0,a=1/0,o){if(t=Math.floor(t),n=Math.floor(Math.max(0,n)),a=Math.floor(Math.min(e.length-1,a)),!(n<=t&&t<=a))return e;for(o=o===void 0?yT:c5(o);a>n;){if(a-n>600){const d=a-n+1,h=t-n+1,p=Math.log(d),m=.5*Math.exp(2*p/3),y=.5*Math.sqrt(p*m*(d-m)/d)*(h-d/2<0?-1:1),b=Math.max(n,Math.floor(t-h*m/d+y)),A=Math.min(a,Math.floor(t+(d-h)*m/d+y));bT(e,t,b,A,o)}const u=e[t];let c=n,f=a;for(Wl(e,n,t),o(e[a],u)>0&&Wl(e,n,a);c<f;){for(Wl(e,c,f),++c,--f;o(e[c],u)<0;)++c;for(;o(e[f],u)>0;)--f}o(e[n],u)===0?Wl(e,n,f):(++f,Wl(e,f,a)),f<=t&&(n=f+1),t<=f&&(a=f-1)}return e}function Wl(e,t,n){const a=e[t];e[t]=e[n],e[n]=a}function p5(e,t,n){if(e=Float64Array.from(i5(e)),!(!(a=e.length)||isNaN(t=+t))){if(t<=0||a<2)return d2(e);if(t>=1)return f2(e);var a,o=(a-1)*t,u=Math.floor(o),c=f2(bT(e,u).subarray(0,u+1)),f=d2(e.subarray(u+1));return c+(f-c)*(o-u)}}function g5(e,t,n=vT){if(!(!(a=e.length)||isNaN(t=+t))){if(t<=0||a<2)return+n(e[0],0,e);if(t>=1)return+n(e[a-1],a-1,e);var a,o=(a-1)*t,u=Math.floor(o),c=+n(e[u],u,e),f=+n(e[u+1],u+1,e);return c+(f-c)*(o-u)}}function m5(e,t,n){e=+e,t=+t,n=(o=arguments.length)<2?(t=e,e=0,1):o<3?1:+n;for(var a=-1,o=Math.max(0,Math.ceil((t-e)/n))|0,u=new Array(o);++a<o;)u[a]=e+a*n;return u}function Xn(e,t){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(t).domain(e);break}return this}function aa(e,t){switch(arguments.length){case 0:break;case 1:{typeof e=="function"?this.interpolator(e):this.range(e);break}default:{this.domain(e),typeof t=="function"?this.interpolator(t):this.range(t);break}}return this}const Lm=Symbol("implicit");function Xv(){var e=new s2,t=[],n=[],a=Lm;function o(u){let c=e.get(u);if(c===void 0){if(a!==Lm)return a;e.set(u,c=t.push(u)-1)}return n[c%n.length]}return o.domain=function(u){if(!arguments.length)return t.slice();t=[],e=new s2;for(const c of u)e.has(c)||e.set(c,t.push(c)-1);return o},o.range=function(u){return arguments.length?(n=Array.from(u),o):n.slice()},o.unknown=function(u){return arguments.length?(a=u,o):a},o.copy=function(){return Xv(t,n).unknown(a)},Xn.apply(o,arguments),o}function Kv(){var e=Xv().unknown(void 0),t=e.domain,n=e.range,a=0,o=1,u,c,f=!1,d=0,h=0,p=.5;delete e.unknown;function m(){var y=t().length,b=o<a,A=b?o:a,S=b?a:o;u=(S-A)/Math.max(1,y-d+h*2),f&&(u=Math.floor(u)),A+=(S-A-u*(y-d))*p,c=u*(1-d),f&&(A=Math.round(A),c=Math.round(c));var E=m5(y).map(function(j){return A+u*j});return n(b?E.reverse():E)}return e.domain=function(y){return arguments.length?(t(y),m()):t()},e.range=function(y){return arguments.length?([a,o]=y,a=+a,o=+o,m()):[a,o]},e.rangeRound=function(y){return[a,o]=y,a=+a,o=+o,f=!0,m()},e.bandwidth=function(){return c},e.step=function(){return u},e.round=function(y){return arguments.length?(f=!!y,m()):f},e.padding=function(y){return arguments.length?(d=Math.min(1,h=+y),m()):d},e.paddingInner=function(y){return arguments.length?(d=Math.min(1,y),m()):d},e.paddingOuter=function(y){return arguments.length?(h=+y,m()):h},e.align=function(y){return arguments.length?(p=Math.max(0,Math.min(1,y)),m()):p},e.copy=function(){return Kv(t(),[a,o]).round(f).paddingInner(d).paddingOuter(h).align(p)},Xn.apply(m(),arguments)}function xT(e){var t=e.copy;return e.padding=e.paddingOuter,delete e.paddingInner,delete e.paddingOuter,e.copy=function(){return xT(t())},e}function v5(){return xT(Kv.apply(null,arguments).paddingInner(1))}function Vv(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function wT(e,t){var n=Object.create(e.prototype);for(var a in t)n[a]=t[a];return n}function ju(){}var pu=.7,Wc=1/pu,Ao="\\s*([+-]?\\d+)\\s*",gu="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",vr="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",y5=/^#([0-9a-f]{3,8})$/,b5=new RegExp(`^rgb\\(${Ao},${Ao},${Ao}\\)$`),x5=new RegExp(`^rgb\\(${vr},${vr},${vr}\\)$`),w5=new RegExp(`^rgba\\(${Ao},${Ao},${Ao},${gu}\\)$`),S5=new RegExp(`^rgba\\(${vr},${vr},${vr},${gu}\\)$`),E5=new RegExp(`^hsl\\(${gu},${vr},${vr}\\)$`),A5=new RegExp(`^hsla\\(${gu},${vr},${vr},${gu}\\)$`),h2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Vv(ju,mu,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:p2,formatHex:p2,formatHex8:O5,formatHsl:T5,formatRgb:g2,toString:g2});function p2(){return this.rgb().formatHex()}function O5(){return this.rgb().formatHex8()}function T5(){return ST(this).formatHsl()}function g2(){return this.rgb().formatRgb()}function mu(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=y5.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?m2(t):n===3?new sn(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?hc(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?hc(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=b5.exec(e))?new sn(t[1],t[2],t[3],1):(t=x5.exec(e))?new sn(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=w5.exec(e))?hc(t[1],t[2],t[3],t[4]):(t=S5.exec(e))?hc(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=E5.exec(e))?b2(t[1],t[2]/100,t[3]/100,1):(t=A5.exec(e))?b2(t[1],t[2]/100,t[3]/100,t[4]):h2.hasOwnProperty(e)?m2(h2[e]):e==="transparent"?new sn(NaN,NaN,NaN,0):null}function m2(e){return new sn(e>>16&255,e>>8&255,e&255,1)}function hc(e,t,n,a){return a<=0&&(e=t=n=NaN),new sn(e,t,n,a)}function j5(e){return e instanceof ju||(e=mu(e)),e?(e=e.rgb(),new sn(e.r,e.g,e.b,e.opacity)):new sn}function Bm(e,t,n,a){return arguments.length===1?j5(e):new sn(e,t,n,a??1)}function sn(e,t,n,a){this.r=+e,this.g=+t,this.b=+n,this.opacity=+a}Vv(sn,Bm,wT(ju,{brighter(e){return e=e==null?Wc:Math.pow(Wc,e),new sn(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?pu:Math.pow(pu,e),new sn(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new sn(mi(this.r),mi(this.g),mi(this.b),Jc(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:v2,formatHex:v2,formatHex8:C5,formatRgb:y2,toString:y2}));function v2(){return`#${fi(this.r)}${fi(this.g)}${fi(this.b)}`}function C5(){return`#${fi(this.r)}${fi(this.g)}${fi(this.b)}${fi((isNaN(this.opacity)?1:this.opacity)*255)}`}function y2(){const e=Jc(this.opacity);return`${e===1?"rgb(":"rgba("}${mi(this.r)}, ${mi(this.g)}, ${mi(this.b)}${e===1?")":`, ${e})`}`}function Jc(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function mi(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function fi(e){return e=mi(e),(e<16?"0":"")+e.toString(16)}function b2(e,t,n,a){return a<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new rr(e,t,n,a)}function ST(e){if(e instanceof rr)return new rr(e.h,e.s,e.l,e.opacity);if(e instanceof ju||(e=mu(e)),!e)return new rr;if(e instanceof rr)return e;e=e.rgb();var t=e.r/255,n=e.g/255,a=e.b/255,o=Math.min(t,n,a),u=Math.max(t,n,a),c=NaN,f=u-o,d=(u+o)/2;return f?(t===u?c=(n-a)/f+(n<a)*6:n===u?c=(a-t)/f+2:c=(t-n)/f+4,f/=d<.5?u+o:2-u-o,c*=60):f=d>0&&d<1?0:c,new rr(c,f,d,e.opacity)}function M5(e,t,n,a){return arguments.length===1?ST(e):new rr(e,t,n,a??1)}function rr(e,t,n,a){this.h=+e,this.s=+t,this.l=+n,this.opacity=+a}Vv(rr,M5,wT(ju,{brighter(e){return e=e==null?Wc:Math.pow(Wc,e),new rr(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?pu:Math.pow(pu,e),new rr(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,a=n+(n<.5?n:1-n)*t,o=2*n-a;return new sn(Lg(e>=240?e-240:e+120,o,a),Lg(e,o,a),Lg(e<120?e+240:e-120,o,a),this.opacity)},clamp(){return new rr(x2(this.h),pc(this.s),pc(this.l),Jc(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const e=Jc(this.opacity);return`${e===1?"hsl(":"hsla("}${x2(this.h)}, ${pc(this.s)*100}%, ${pc(this.l)*100}%${e===1?")":`, ${e})`}`}}));function x2(e){return e=(e||0)%360,e<0?e+360:e}function pc(e){return Math.max(0,Math.min(1,e||0))}function Lg(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}const Fv=e=>()=>e;function k5(e,t){return function(n){return e+n*t}}function _5(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(a){return Math.pow(e+a*t,n)}}function D5(e){return(e=+e)==1?ET:function(t,n){return n-t?_5(t,n,e):Fv(isNaN(t)?n:t)}}function ET(e,t){var n=t-e;return n?k5(e,n):Fv(isNaN(e)?t:e)}const w2=(function e(t){var n=D5(t);function a(o,u){var c=n((o=Bm(o)).r,(u=Bm(u)).r),f=n(o.g,u.g),d=n(o.b,u.b),h=ET(o.opacity,u.opacity);return function(p){return o.r=c(p),o.g=f(p),o.b=d(p),o.opacity=h(p),o+""}}return a.gamma=e,a})(1);function z5(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,a=t.slice(),o;return function(u){for(o=0;o<n;++o)a[o]=e[o]*(1-u)+t[o]*u;return a}}function P5(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function R5(e,t){var n=t?t.length:0,a=e?Math.min(n,e.length):0,o=new Array(a),u=new Array(n),c;for(c=0;c<a;++c)o[c]=Bo(e[c],t[c]);for(;c<n;++c)u[c]=t[c];return function(f){for(c=0;c<a;++c)u[c]=o[c](f);return u}}function N5(e,t){var n=new Date;return e=+e,t=+t,function(a){return n.setTime(e*(1-a)+t*a),n}}function ef(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function $5(e,t){var n={},a={},o;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(o in t)o in e?n[o]=Bo(e[o],t[o]):a[o]=t[o];return function(u){for(o in n)a[o]=n[o](u);return a}}var Um=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Bg=new RegExp(Um.source,"g");function L5(e){return function(){return e}}function B5(e){return function(t){return e(t)+""}}function U5(e,t){var n=Um.lastIndex=Bg.lastIndex=0,a,o,u,c=-1,f=[],d=[];for(e=e+"",t=t+"";(a=Um.exec(e))&&(o=Bg.exec(t));)(u=o.index)>n&&(u=t.slice(n,u),f[c]?f[c]+=u:f[++c]=u),(a=a[0])===(o=o[0])?f[c]?f[c]+=o:f[++c]=o:(f[++c]=null,d.push({i:c,x:ef(a,o)})),n=Bg.lastIndex;return n<t.length&&(u=t.slice(n),f[c]?f[c]+=u:f[++c]=u),f.length<2?d[0]?B5(d[0].x):L5(t):(t=d.length,function(h){for(var p=0,m;p<t;++p)f[(m=d[p]).i]=m.x(h);return f.join("")})}function Bo(e,t){var n=typeof t,a;return t==null||n==="boolean"?Fv(t):(n==="number"?ef:n==="string"?(a=mu(t))?(t=a,w2):U5:t instanceof mu?w2:t instanceof Date?N5:P5(t)?z5:Array.isArray(t)?R5:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?$5:ef)(e,t)}function Zv(e,t){return e=+e,t=+t,function(n){return Math.round(e*(1-n)+t*n)}}function I5(e,t){t===void 0&&(t=e,e=Bo);for(var n=0,a=t.length-1,o=t[0],u=new Array(a<0?0:a);n<a;)u[n]=e(o,o=t[++n]);return function(c){var f=Math.max(0,Math.min(a-1,Math.floor(c*=a)));return u[f](c-f)}}function q5(e){return function(){return e}}function tf(e){return+e}var S2=[0,1];function Wt(e){return e}function Im(e,t){return(t-=e=+e)?function(n){return(n-e)/t}:q5(isNaN(t)?NaN:.5)}function H5(e,t){var n;return e>t&&(n=e,e=t,t=n),function(a){return Math.max(e,Math.min(t,a))}}function Y5(e,t,n){var a=e[0],o=e[1],u=t[0],c=t[1];return o<a?(a=Im(o,a),u=n(c,u)):(a=Im(a,o),u=n(u,c)),function(f){return u(a(f))}}function G5(e,t,n){var a=Math.min(e.length,t.length)-1,o=new Array(a),u=new Array(a),c=-1;for(e[a]<e[0]&&(e=e.slice().reverse(),t=t.slice().reverse());++c<a;)o[c]=Im(e[c],e[c+1]),u[c]=n(t[c],t[c+1]);return function(f){var d=Tu(e,f,1,a)-1;return u[d](o[d](f))}}function Cu(e,t){return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())}function Uf(){var e=S2,t=S2,n=Bo,a,o,u,c=Wt,f,d,h;function p(){var y=Math.min(e.length,t.length);return c!==Wt&&(c=H5(e[0],e[y-1])),f=y>2?G5:Y5,d=h=null,m}function m(y){return y==null||isNaN(y=+y)?u:(d||(d=f(e.map(a),t,n)))(a(c(y)))}return m.invert=function(y){return c(o((h||(h=f(t,e.map(a),ef)))(y)))},m.domain=function(y){return arguments.length?(e=Array.from(y,tf),p()):e.slice()},m.range=function(y){return arguments.length?(t=Array.from(y),p()):t.slice()},m.rangeRound=function(y){return t=Array.from(y),n=Zv,p()},m.clamp=function(y){return arguments.length?(c=y?!0:Wt,p()):c!==Wt},m.interpolate=function(y){return arguments.length?(n=y,p()):n},m.unknown=function(y){return arguments.length?(u=y,m):u},function(y,b){return a=y,o=b,p()}}function Qv(){return Uf()(Wt,Wt)}function X5(e){return Math.abs(e=Math.round(e))>=1e21?e.toLocaleString("en").replace(/,/g,""):e.toString(10)}function nf(e,t){if((n=(e=t?e.toExponential(t-1):e.toExponential()).indexOf("e"))<0)return null;var n,a=e.slice(0,n);return[a.length>1?a[0]+a.slice(2):a,+e.slice(n+1)]}function ko(e){return e=nf(Math.abs(e)),e?e[1]:NaN}function K5(e,t){return function(n,a){for(var o=n.length,u=[],c=0,f=e[0],d=0;o>0&&f>0&&(d+f+1>a&&(f=Math.max(1,a-d)),u.push(n.substring(o-=f,o+f)),!((d+=f+1)>a));)f=e[c=(c+1)%e.length];return u.reverse().join(t)}}function V5(e){return function(t){return t.replace(/[0-9]/g,function(n){return e[+n]})}}var F5=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function vu(e){if(!(t=F5.exec(e)))throw new Error("invalid format: "+e);var t;return new Wv({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}vu.prototype=Wv.prototype;function Wv(e){this.fill=e.fill===void 0?" ":e.fill+"",this.align=e.align===void 0?">":e.align+"",this.sign=e.sign===void 0?"-":e.sign+"",this.symbol=e.symbol===void 0?"":e.symbol+"",this.zero=!!e.zero,this.width=e.width===void 0?void 0:+e.width,this.comma=!!e.comma,this.precision=e.precision===void 0?void 0:+e.precision,this.trim=!!e.trim,this.type=e.type===void 0?"":e.type+""}Wv.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function Z5(e){e:for(var t=e.length,n=1,a=-1,o;n<t;++n)switch(e[n]){case".":a=o=n;break;case"0":a===0&&(a=n),o=n;break;default:if(!+e[n])break e;a>0&&(a=0);break}return a>0?e.slice(0,a)+e.slice(o+1):e}var AT;function Q5(e,t){var n=nf(e,t);if(!n)return e+"";var a=n[0],o=n[1],u=o-(AT=Math.max(-8,Math.min(8,Math.floor(o/3)))*3)+1,c=a.length;return u===c?a:u>c?a+new Array(u-c+1).join("0"):u>0?a.slice(0,u)+"."+a.slice(u):"0."+new Array(1-u).join("0")+nf(e,Math.max(0,t+u-1))[0]}function E2(e,t){var n=nf(e,t);if(!n)return e+"";var a=n[0],o=n[1];return o<0?"0."+new Array(-o).join("0")+a:a.length>o+1?a.slice(0,o+1)+"."+a.slice(o+1):a+new Array(o-a.length+2).join("0")}const A2={"%":(e,t)=>(e*100).toFixed(t),b:e=>Math.round(e).toString(2),c:e=>e+"",d:X5,e:(e,t)=>e.toExponential(t),f:(e,t)=>e.toFixed(t),g:(e,t)=>e.toPrecision(t),o:e=>Math.round(e).toString(8),p:(e,t)=>E2(e*100,t),r:E2,s:Q5,X:e=>Math.round(e).toString(16).toUpperCase(),x:e=>Math.round(e).toString(16)};function O2(e){return e}var T2=Array.prototype.map,j2=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function W5(e){var t=e.grouping===void 0||e.thousands===void 0?O2:K5(T2.call(e.grouping,Number),e.thousands+""),n=e.currency===void 0?"":e.currency[0]+"",a=e.currency===void 0?"":e.currency[1]+"",o=e.decimal===void 0?".":e.decimal+"",u=e.numerals===void 0?O2:V5(T2.call(e.numerals,String)),c=e.percent===void 0?"%":e.percent+"",f=e.minus===void 0?"−":e.minus+"",d=e.nan===void 0?"NaN":e.nan+"";function h(m){m=vu(m);var y=m.fill,b=m.align,A=m.sign,S=m.symbol,E=m.zero,j=m.width,M=m.comma,k=m.precision,R=m.trim,D=m.type;D==="n"?(M=!0,D="g"):A2[D]||(k===void 0&&(k=12),R=!0,D="g"),(E||y==="0"&&b==="=")&&(E=!0,y="0",b="=");var $=S==="$"?n:S==="#"&&/[boxX]/.test(D)?"0"+D.toLowerCase():"",B=S==="$"?a:/[%p]/.test(D)?c:"",Y=A2[D],F=/[defgprs%]/.test(D);k=k===void 0?6:/[gprs]/.test(D)?Math.max(1,Math.min(21,k)):Math.max(0,Math.min(20,k));function ie(Q){var re=$,se=B,ge,ve,L;if(D==="c")se=Y(Q)+se,Q="";else{Q=+Q;var K=Q<0||1/Q<0;if(Q=isNaN(Q)?d:Y(Math.abs(Q),k),R&&(Q=Z5(Q)),K&&+Q==0&&A!=="+"&&(K=!1),re=(K?A==="("?A:f:A==="-"||A==="("?"":A)+re,se=(D==="s"?j2[8+AT/3]:"")+se+(K&&A==="("?")":""),F){for(ge=-1,ve=Q.length;++ge<ve;)if(L=Q.charCodeAt(ge),48>L||L>57){se=(L===46?o+Q.slice(ge+1):Q.slice(ge))+se,Q=Q.slice(0,ge);break}}}M&&!E&&(Q=t(Q,1/0));var le=re.length+Q.length+se.length,ue=le<j?new Array(j-le+1).join(y):"";switch(M&&E&&(Q=t(ue+Q,ue.length?j-se.length:1/0),ue=""),b){case"<":Q=re+Q+se+ue;break;case"=":Q=re+ue+Q+se;break;case"^":Q=ue.slice(0,le=ue.length>>1)+re+Q+se+ue.slice(le);break;default:Q=ue+re+Q+se;break}return u(Q)}return ie.toString=function(){return m+""},ie}function p(m,y){var b=h((m=vu(m),m.type="f",m)),A=Math.max(-8,Math.min(8,Math.floor(ko(y)/3)))*3,S=Math.pow(10,-A),E=j2[8+A/3];return function(j){return b(S*j)+E}}return{format:h,formatPrefix:p}}var gc,Jv,OT;J5({thousands:",",grouping:[3],currency:["$",""]});function J5(e){return gc=W5(e),Jv=gc.format,OT=gc.formatPrefix,gc}function e7(e){return Math.max(0,-ko(Math.abs(e)))}function t7(e,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(ko(t)/3)))*3-ko(Math.abs(e)))}function n7(e,t){return e=Math.abs(e),t=Math.abs(t)-e,Math.max(0,ko(t)-ko(e))+1}function TT(e,t,n,a){var o=$m(e,t,n),u;switch(a=vu(a??",f"),a.type){case"s":{var c=Math.max(Math.abs(e),Math.abs(t));return a.precision==null&&!isNaN(u=t7(o,c))&&(a.precision=u),OT(a,c)}case"":case"e":case"g":case"p":case"r":{a.precision==null&&!isNaN(u=n7(o,Math.max(Math.abs(e),Math.abs(t))))&&(a.precision=u-(a.type==="e"));break}case"f":case"%":{a.precision==null&&!isNaN(u=e7(o))&&(a.precision=u-(a.type==="%")*2);break}}return Jv(a)}function qa(e){var t=e.domain;return e.ticks=function(n){var a=t();return Rm(a[0],a[a.length-1],n??10)},e.tickFormat=function(n,a){var o=t();return TT(o[0],o[o.length-1],n??10,a)},e.nice=function(n){n==null&&(n=10);var a=t(),o=0,u=a.length-1,c=a[o],f=a[u],d,h,p=10;for(f<c&&(h=c,c=f,f=h,h=o,o=u,u=h);p-- >0;){if(h=Nm(c,f,n),h===d)return a[o]=c,a[u]=f,t(a);if(h>0)c=Math.floor(c/h)*h,f=Math.ceil(f/h)*h;else if(h<0)c=Math.ceil(c*h)/h,f=Math.floor(f*h)/h;else break;d=h}return e},e}function jT(){var e=Qv();return e.copy=function(){return Cu(e,jT())},Xn.apply(e,arguments),qa(e)}function CT(e){var t;function n(a){return a==null||isNaN(a=+a)?t:a}return n.invert=n,n.domain=n.range=function(a){return arguments.length?(e=Array.from(a,tf),n):e.slice()},n.unknown=function(a){return arguments.length?(t=a,n):t},n.copy=function(){return CT(e).unknown(t)},e=arguments.length?Array.from(e,tf):[0,1],qa(n)}function MT(e,t){e=e.slice();var n=0,a=e.length-1,o=e[n],u=e[a],c;return u<o&&(c=n,n=a,a=c,c=o,o=u,u=c),e[n]=t.floor(o),e[a]=t.ceil(u),e}function C2(e){return Math.log(e)}function M2(e){return Math.exp(e)}function r7(e){return-Math.log(-e)}function a7(e){return-Math.exp(-e)}function i7(e){return isFinite(e)?+("1e"+e):e<0?0:e}function o7(e){return e===10?i7:e===Math.E?Math.exp:t=>Math.pow(e,t)}function l7(e){return e===Math.E?Math.log:e===10&&Math.log10||e===2&&Math.log2||(e=Math.log(e),t=>Math.log(t)/e)}function k2(e){return(t,n)=>-e(-t,n)}function e0(e){const t=e(C2,M2),n=t.domain;let a=10,o,u;function c(){return o=l7(a),u=o7(a),n()[0]<0?(o=k2(o),u=k2(u),e(r7,a7)):e(C2,M2),t}return t.base=function(f){return arguments.length?(a=+f,c()):a},t.domain=function(f){return arguments.length?(n(f),c()):n()},t.ticks=f=>{const d=n();let h=d[0],p=d[d.length-1];const m=p<h;m&&([h,p]=[p,h]);let y=o(h),b=o(p),A,S;const E=f==null?10:+f;let j=[];if(!(a%1)&&b-y<E){if(y=Math.floor(y),b=Math.ceil(b),h>0){for(;y<=b;++y)for(A=1;A<a;++A)if(S=y<0?A/u(-y):A*u(y),!(S<h)){if(S>p)break;j.push(S)}}else for(;y<=b;++y)for(A=a-1;A>=1;--A)if(S=y>0?A/u(-y):A*u(y),!(S<h)){if(S>p)break;j.push(S)}j.length*2<E&&(j=Rm(h,p,E))}else j=Rm(y,b,Math.min(b-y,E)).map(u);return m?j.reverse():j},t.tickFormat=(f,d)=>{if(f==null&&(f=10),d==null&&(d=a===10?"s":","),typeof d!="function"&&(!(a%1)&&(d=vu(d)).precision==null&&(d.trim=!0),d=Jv(d)),f===1/0)return d;const h=Math.max(1,a*f/t.ticks().length);return p=>{let m=p/u(Math.round(o(p)));return m*a<a-.5&&(m*=a),m<=h?d(p):""}},t.nice=()=>n(MT(n(),{floor:f=>u(Math.floor(o(f))),ceil:f=>u(Math.ceil(o(f)))})),t}function kT(){const e=e0(Uf()).domain([1,10]);return e.copy=()=>Cu(e,kT()).base(e.base()),Xn.apply(e,arguments),e}function _2(e){return function(t){return Math.sign(t)*Math.log1p(Math.abs(t/e))}}function D2(e){return function(t){return Math.sign(t)*Math.expm1(Math.abs(t))*e}}function t0(e){var t=1,n=e(_2(t),D2(t));return n.constant=function(a){return arguments.length?e(_2(t=+a),D2(t)):t},qa(n)}function _T(){var e=t0(Uf());return e.copy=function(){return Cu(e,_T()).constant(e.constant())},Xn.apply(e,arguments)}function z2(e){return function(t){return t<0?-Math.pow(-t,e):Math.pow(t,e)}}function u7(e){return e<0?-Math.sqrt(-e):Math.sqrt(e)}function s7(e){return e<0?-e*e:e*e}function n0(e){var t=e(Wt,Wt),n=1;function a(){return n===1?e(Wt,Wt):n===.5?e(u7,s7):e(z2(n),z2(1/n))}return t.exponent=function(o){return arguments.length?(n=+o,a()):n},qa(t)}function r0(){var e=n0(Uf());return e.copy=function(){return Cu(e,r0()).exponent(e.exponent())},Xn.apply(e,arguments),e}function c7(){return r0.apply(null,arguments).exponent(.5)}function P2(e){return Math.sign(e)*e*e}function f7(e){return Math.sign(e)*Math.sqrt(Math.abs(e))}function DT(){var e=Qv(),t=[0,1],n=!1,a;function o(u){var c=f7(e(u));return isNaN(c)?a:n?Math.round(c):c}return o.invert=function(u){return e.invert(P2(u))},o.domain=function(u){return arguments.length?(e.domain(u),o):e.domain()},o.range=function(u){return arguments.length?(e.range((t=Array.from(u,tf)).map(P2)),o):t.slice()},o.rangeRound=function(u){return o.range(u).round(!0)},o.round=function(u){return arguments.length?(n=!!u,o):n},o.clamp=function(u){return arguments.length?(e.clamp(u),o):e.clamp()},o.unknown=function(u){return arguments.length?(a=u,o):a},o.copy=function(){return DT(e.domain(),t).round(n).clamp(e.clamp()).unknown(a)},Xn.apply(o,arguments),qa(o)}function zT(){var e=[],t=[],n=[],a;function o(){var c=0,f=Math.max(1,t.length);for(n=new Array(f-1);++c<f;)n[c-1]=g5(e,c/f);return u}function u(c){return c==null||isNaN(c=+c)?a:t[Tu(n,c)]}return u.invertExtent=function(c){var f=t.indexOf(c);return f<0?[NaN,NaN]:[f>0?n[f-1]:e[0],f<n.length?n[f]:e[e.length-1]]},u.domain=function(c){if(!arguments.length)return e.slice();e=[];for(let f of c)f!=null&&!isNaN(f=+f)&&e.push(f);return e.sort($a),o()},u.range=function(c){return arguments.length?(t=Array.from(c),o()):t.slice()},u.unknown=function(c){return arguments.length?(a=c,u):a},u.quantiles=function(){return n.slice()},u.copy=function(){return zT().domain(e).range(t).unknown(a)},Xn.apply(u,arguments)}function PT(){var e=0,t=1,n=1,a=[.5],o=[0,1],u;function c(d){return d!=null&&d<=d?o[Tu(a,d,0,n)]:u}function f(){var d=-1;for(a=new Array(n);++d<n;)a[d]=((d+1)*t-(d-n)*e)/(n+1);return c}return c.domain=function(d){return arguments.length?([e,t]=d,e=+e,t=+t,f()):[e,t]},c.range=function(d){return arguments.length?(n=(o=Array.from(d)).length-1,f()):o.slice()},c.invertExtent=function(d){var h=o.indexOf(d);return h<0?[NaN,NaN]:h<1?[e,a[0]]:h>=n?[a[n-1],t]:[a[h-1],a[h]]},c.unknown=function(d){return arguments.length&&(u=d),c},c.thresholds=function(){return a.slice()},c.copy=function(){return PT().domain([e,t]).range(o).unknown(u)},Xn.apply(qa(c),arguments)}function RT(){var e=[.5],t=[0,1],n,a=1;function o(u){return u!=null&&u<=u?t[Tu(e,u,0,a)]:n}return o.domain=function(u){return arguments.length?(e=Array.from(u),a=Math.min(e.length,t.length-1),o):e.slice()},o.range=function(u){return arguments.length?(t=Array.from(u),a=Math.min(e.length,t.length-1),o):t.slice()},o.invertExtent=function(u){var c=t.indexOf(u);return[e[c-1],e[c]]},o.unknown=function(u){return arguments.length?(n=u,o):n},o.copy=function(){return RT().domain(e).range(t).unknown(n)},Xn.apply(o,arguments)}const Ug=new Date,Ig=new Date;function Et(e,t,n,a){function o(u){return e(u=arguments.length===0?new Date:new Date(+u)),u}return o.floor=u=>(e(u=new Date(+u)),u),o.ceil=u=>(e(u=new Date(u-1)),t(u,1),e(u),u),o.round=u=>{const c=o(u),f=o.ceil(u);return u-c<f-u?c:f},o.offset=(u,c)=>(t(u=new Date(+u),c==null?1:Math.floor(c)),u),o.range=(u,c,f)=>{const d=[];if(u=o.ceil(u),f=f==null?1:Math.floor(f),!(u<c)||!(f>0))return d;let h;do d.push(h=new Date(+u)),t(u,f),e(u);while(h<u&&u<c);return d},o.filter=u=>Et(c=>{if(c>=c)for(;e(c),!u(c);)c.setTime(c-1)},(c,f)=>{if(c>=c)if(f<0)for(;++f<=0;)for(;t(c,-1),!u(c););else for(;--f>=0;)for(;t(c,1),!u(c););}),n&&(o.count=(u,c)=>(Ug.setTime(+u),Ig.setTime(+c),e(Ug),e(Ig),Math.floor(n(Ug,Ig))),o.every=u=>(u=Math.floor(u),!isFinite(u)||!(u>0)?null:u>1?o.filter(a?c=>a(c)%u===0:c=>o.count(0,c)%u===0):o)),o}const rf=Et(()=>{},(e,t)=>{e.setTime(+e+t)},(e,t)=>t-e);rf.every=e=>(e=Math.floor(e),!isFinite(e)||!(e>0)?null:e>1?Et(t=>{t.setTime(Math.floor(t/e)*e)},(t,n)=>{t.setTime(+t+n*e)},(t,n)=>(n-t)/e):rf);rf.range;const Yr=1e3,In=Yr*60,Gr=In*60,Wr=Gr*24,a0=Wr*7,R2=Wr*30,qg=Wr*365,di=Et(e=>{e.setTime(e-e.getMilliseconds())},(e,t)=>{e.setTime(+e+t*Yr)},(e,t)=>(t-e)/Yr,e=>e.getUTCSeconds());di.range;const i0=Et(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*Yr)},(e,t)=>{e.setTime(+e+t*In)},(e,t)=>(t-e)/In,e=>e.getMinutes());i0.range;const o0=Et(e=>{e.setUTCSeconds(0,0)},(e,t)=>{e.setTime(+e+t*In)},(e,t)=>(t-e)/In,e=>e.getUTCMinutes());o0.range;const l0=Et(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*Yr-e.getMinutes()*In)},(e,t)=>{e.setTime(+e+t*Gr)},(e,t)=>(t-e)/Gr,e=>e.getHours());l0.range;const u0=Et(e=>{e.setUTCMinutes(0,0,0)},(e,t)=>{e.setTime(+e+t*Gr)},(e,t)=>(t-e)/Gr,e=>e.getUTCHours());u0.range;const Mu=Et(e=>e.setHours(0,0,0,0),(e,t)=>e.setDate(e.getDate()+t),(e,t)=>(t-e-(t.getTimezoneOffset()-e.getTimezoneOffset())*In)/Wr,e=>e.getDate()-1);Mu.range;const If=Et(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/Wr,e=>e.getUTCDate()-1);If.range;const NT=Et(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/Wr,e=>Math.floor(e/Wr));NT.range;function Ti(e){return Et(t=>{t.setDate(t.getDate()-(t.getDay()+7-e)%7),t.setHours(0,0,0,0)},(t,n)=>{t.setDate(t.getDate()+n*7)},(t,n)=>(n-t-(n.getTimezoneOffset()-t.getTimezoneOffset())*In)/a0)}const qf=Ti(0),af=Ti(1),d7=Ti(2),h7=Ti(3),_o=Ti(4),p7=Ti(5),g7=Ti(6);qf.range;af.range;d7.range;h7.range;_o.range;p7.range;g7.range;function ji(e){return Et(t=>{t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+7-e)%7),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCDate(t.getUTCDate()+n*7)},(t,n)=>(n-t)/a0)}const Hf=ji(0),of=ji(1),m7=ji(2),v7=ji(3),Do=ji(4),y7=ji(5),b7=ji(6);Hf.range;of.range;m7.range;v7.range;Do.range;y7.range;b7.range;const s0=Et(e=>{e.setDate(1),e.setHours(0,0,0,0)},(e,t)=>{e.setMonth(e.getMonth()+t)},(e,t)=>t.getMonth()-e.getMonth()+(t.getFullYear()-e.getFullYear())*12,e=>e.getMonth());s0.range;const c0=Et(e=>{e.setUTCDate(1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCMonth(e.getUTCMonth()+t)},(e,t)=>t.getUTCMonth()-e.getUTCMonth()+(t.getUTCFullYear()-e.getUTCFullYear())*12,e=>e.getUTCMonth());c0.range;const Jr=Et(e=>{e.setMonth(0,1),e.setHours(0,0,0,0)},(e,t)=>{e.setFullYear(e.getFullYear()+t)},(e,t)=>t.getFullYear()-e.getFullYear(),e=>e.getFullYear());Jr.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:Et(t=>{t.setFullYear(Math.floor(t.getFullYear()/e)*e),t.setMonth(0,1),t.setHours(0,0,0,0)},(t,n)=>{t.setFullYear(t.getFullYear()+n*e)});Jr.range;const ea=Et(e=>{e.setUTCMonth(0,1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCFullYear(e.getUTCFullYear()+t)},(e,t)=>t.getUTCFullYear()-e.getUTCFullYear(),e=>e.getUTCFullYear());ea.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:Et(t=>{t.setUTCFullYear(Math.floor(t.getUTCFullYear()/e)*e),t.setUTCMonth(0,1),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCFullYear(t.getUTCFullYear()+n*e)});ea.range;function $T(e,t,n,a,o,u){const c=[[di,1,Yr],[di,5,5*Yr],[di,15,15*Yr],[di,30,30*Yr],[u,1,In],[u,5,5*In],[u,15,15*In],[u,30,30*In],[o,1,Gr],[o,3,3*Gr],[o,6,6*Gr],[o,12,12*Gr],[a,1,Wr],[a,2,2*Wr],[n,1,a0],[t,1,R2],[t,3,3*R2],[e,1,qg]];function f(h,p,m){const y=p<h;y&&([h,p]=[p,h]);const b=m&&typeof m.range=="function"?m:d(h,p,m),A=b?b.range(h,+p+1):[];return y?A.reverse():A}function d(h,p,m){const y=Math.abs(p-h)/m,b=Gv(([,,E])=>E).right(c,y);if(b===c.length)return e.every($m(h/qg,p/qg,m));if(b===0)return rf.every(Math.max($m(h,p,m),1));const[A,S]=c[y/c[b-1][2]<c[b][2]/y?b-1:b];return A.every(S)}return[f,d]}const[x7,w7]=$T(ea,c0,Hf,NT,u0,o0),[S7,E7]=$T(Jr,s0,qf,Mu,l0,i0);function Hg(e){if(0<=e.y&&e.y<100){var t=new Date(-1,e.m,e.d,e.H,e.M,e.S,e.L);return t.setFullYear(e.y),t}return new Date(e.y,e.m,e.d,e.H,e.M,e.S,e.L)}function Yg(e){if(0<=e.y&&e.y<100){var t=new Date(Date.UTC(-1,e.m,e.d,e.H,e.M,e.S,e.L));return t.setUTCFullYear(e.y),t}return new Date(Date.UTC(e.y,e.m,e.d,e.H,e.M,e.S,e.L))}function Jl(e,t,n){return{y:e,m:t,d:n,H:0,M:0,S:0,L:0}}function A7(e){var t=e.dateTime,n=e.date,a=e.time,o=e.periods,u=e.days,c=e.shortDays,f=e.months,d=e.shortMonths,h=eu(o),p=tu(o),m=eu(u),y=tu(u),b=eu(c),A=tu(c),S=eu(f),E=tu(f),j=eu(d),M=tu(d),k={a:K,A:le,b:ue,B:Ae,c:null,d:I2,e:I2,f:K7,g:r9,G:i9,H:Y7,I:G7,j:X7,L:LT,m:V7,M:F7,p:Re,q:Ce,Q:Y2,s:G2,S:Z7,u:Q7,U:W7,V:J7,w:e9,W:t9,x:null,X:null,y:n9,Y:a9,Z:o9,"%":H2},R={a:Te,A:Ge,b:Ie,B:qt,c:null,d:q2,e:q2,f:c9,g:x9,G:S9,H:l9,I:u9,j:s9,L:UT,m:f9,M:d9,p:Vt,q:Ft,Q:Y2,s:G2,S:h9,u:p9,U:g9,V:m9,w:v9,W:y9,x:null,X:null,y:b9,Y:w9,Z:E9,"%":H2},D={a:ie,A:Q,b:re,B:se,c:ge,d:B2,e:B2,f:U7,g:L2,G:$2,H:U2,I:U2,j:N7,L:B7,m:R7,M:$7,p:F,q:P7,Q:q7,s:H7,S:L7,u:M7,U:k7,V:_7,w:C7,W:D7,x:ve,X:L,y:L2,Y:$2,Z:z7,"%":I7};k.x=$(n,k),k.X=$(a,k),k.c=$(t,k),R.x=$(n,R),R.X=$(a,R),R.c=$(t,R);function $(te,Se){return function(je){var z=[],J=-1,G=0,V=te.length,ne,ae,oe;for(je instanceof Date||(je=new Date(+je));++J<V;)te.charCodeAt(J)===37&&(z.push(te.slice(G,J)),(ae=N2[ne=te.charAt(++J)])!=null?ne=te.charAt(++J):ae=ne==="e"?" ":"0",(oe=Se[ne])&&(ne=oe(je,ae)),z.push(ne),G=J+1);return z.push(te.slice(G,J)),z.join("")}}function B(te,Se){return function(je){var z=Jl(1900,void 0,1),J=Y(z,te,je+="",0),G,V;if(J!=je.length)return null;if("Q"in z)return new Date(z.Q);if("s"in z)return new Date(z.s*1e3+("L"in z?z.L:0));if(Se&&!("Z"in z)&&(z.Z=0),"p"in z&&(z.H=z.H%12+z.p*12),z.m===void 0&&(z.m="q"in z?z.q:0),"V"in z){if(z.V<1||z.V>53)return null;"w"in z||(z.w=1),"Z"in z?(G=Yg(Jl(z.y,0,1)),V=G.getUTCDay(),G=V>4||V===0?of.ceil(G):of(G),G=If.offset(G,(z.V-1)*7),z.y=G.getUTCFullYear(),z.m=G.getUTCMonth(),z.d=G.getUTCDate()+(z.w+6)%7):(G=Hg(Jl(z.y,0,1)),V=G.getDay(),G=V>4||V===0?af.ceil(G):af(G),G=Mu.offset(G,(z.V-1)*7),z.y=G.getFullYear(),z.m=G.getMonth(),z.d=G.getDate()+(z.w+6)%7)}else("W"in z||"U"in z)&&("w"in z||(z.w="u"in z?z.u%7:"W"in z?1:0),V="Z"in z?Yg(Jl(z.y,0,1)).getUTCDay():Hg(Jl(z.y,0,1)).getDay(),z.m=0,z.d="W"in z?(z.w+6)%7+z.W*7-(V+5)%7:z.w+z.U*7-(V+6)%7);return"Z"in z?(z.H+=z.Z/100|0,z.M+=z.Z%100,Yg(z)):Hg(z)}}function Y(te,Se,je,z){for(var J=0,G=Se.length,V=je.length,ne,ae;J<G;){if(z>=V)return-1;if(ne=Se.charCodeAt(J++),ne===37){if(ne=Se.charAt(J++),ae=D[ne in N2?Se.charAt(J++):ne],!ae||(z=ae(te,je,z))<0)return-1}else if(ne!=je.charCodeAt(z++))return-1}return z}function F(te,Se,je){var z=h.exec(Se.slice(je));return z?(te.p=p.get(z[0].toLowerCase()),je+z[0].length):-1}function ie(te,Se,je){var z=b.exec(Se.slice(je));return z?(te.w=A.get(z[0].toLowerCase()),je+z[0].length):-1}function Q(te,Se,je){var z=m.exec(Se.slice(je));return z?(te.w=y.get(z[0].toLowerCase()),je+z[0].length):-1}function re(te,Se,je){var z=j.exec(Se.slice(je));return z?(te.m=M.get(z[0].toLowerCase()),je+z[0].length):-1}function se(te,Se,je){var z=S.exec(Se.slice(je));return z?(te.m=E.get(z[0].toLowerCase()),je+z[0].length):-1}function ge(te,Se,je){return Y(te,t,Se,je)}function ve(te,Se,je){return Y(te,n,Se,je)}function L(te,Se,je){return Y(te,a,Se,je)}function K(te){return c[te.getDay()]}function le(te){return u[te.getDay()]}function ue(te){return d[te.getMonth()]}function Ae(te){return f[te.getMonth()]}function Re(te){return o[+(te.getHours()>=12)]}function Ce(te){return 1+~~(te.getMonth()/3)}function Te(te){return c[te.getUTCDay()]}function Ge(te){return u[te.getUTCDay()]}function Ie(te){return d[te.getUTCMonth()]}function qt(te){return f[te.getUTCMonth()]}function Vt(te){return o[+(te.getUTCHours()>=12)]}function Ft(te){return 1+~~(te.getUTCMonth()/3)}return{format:function(te){var Se=$(te+="",k);return Se.toString=function(){return te},Se},parse:function(te){var Se=B(te+="",!1);return Se.toString=function(){return te},Se},utcFormat:function(te){var Se=$(te+="",R);return Se.toString=function(){return te},Se},utcParse:function(te){var Se=B(te+="",!0);return Se.toString=function(){return te},Se}}}var N2={"-":"",_:" ",0:"0"},zt=/^\s*\d+/,O7=/^%/,T7=/[\\^$*+?|[\]().{}]/g;function Ue(e,t,n){var a=e<0?"-":"",o=(a?-e:e)+"",u=o.length;return a+(u<n?new Array(n-u+1).join(t)+o:o)}function j7(e){return e.replace(T7,"\\$&")}function eu(e){return new RegExp("^(?:"+e.map(j7).join("|")+")","i")}function tu(e){return new Map(e.map((t,n)=>[t.toLowerCase(),n]))}function C7(e,t,n){var a=zt.exec(t.slice(n,n+1));return a?(e.w=+a[0],n+a[0].length):-1}function M7(e,t,n){var a=zt.exec(t.slice(n,n+1));return a?(e.u=+a[0],n+a[0].length):-1}function k7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.U=+a[0],n+a[0].length):-1}function _7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.V=+a[0],n+a[0].length):-1}function D7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.W=+a[0],n+a[0].length):-1}function $2(e,t,n){var a=zt.exec(t.slice(n,n+4));return a?(e.y=+a[0],n+a[0].length):-1}function L2(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.y=+a[0]+(+a[0]>68?1900:2e3),n+a[0].length):-1}function z7(e,t,n){var a=/^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n,n+6));return a?(e.Z=a[1]?0:-(a[2]+(a[3]||"00")),n+a[0].length):-1}function P7(e,t,n){var a=zt.exec(t.slice(n,n+1));return a?(e.q=a[0]*3-3,n+a[0].length):-1}function R7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.m=a[0]-1,n+a[0].length):-1}function B2(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.d=+a[0],n+a[0].length):-1}function N7(e,t,n){var a=zt.exec(t.slice(n,n+3));return a?(e.m=0,e.d=+a[0],n+a[0].length):-1}function U2(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.H=+a[0],n+a[0].length):-1}function $7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.M=+a[0],n+a[0].length):-1}function L7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.S=+a[0],n+a[0].length):-1}function B7(e,t,n){var a=zt.exec(t.slice(n,n+3));return a?(e.L=+a[0],n+a[0].length):-1}function U7(e,t,n){var a=zt.exec(t.slice(n,n+6));return a?(e.L=Math.floor(a[0]/1e3),n+a[0].length):-1}function I7(e,t,n){var a=O7.exec(t.slice(n,n+1));return a?n+a[0].length:-1}function q7(e,t,n){var a=zt.exec(t.slice(n));return a?(e.Q=+a[0],n+a[0].length):-1}function H7(e,t,n){var a=zt.exec(t.slice(n));return a?(e.s=+a[0],n+a[0].length):-1}function I2(e,t){return Ue(e.getDate(),t,2)}function Y7(e,t){return Ue(e.getHours(),t,2)}function G7(e,t){return Ue(e.getHours()%12||12,t,2)}function X7(e,t){return Ue(1+Mu.count(Jr(e),e),t,3)}function LT(e,t){return Ue(e.getMilliseconds(),t,3)}function K7(e,t){return LT(e,t)+"000"}function V7(e,t){return Ue(e.getMonth()+1,t,2)}function F7(e,t){return Ue(e.getMinutes(),t,2)}function Z7(e,t){return Ue(e.getSeconds(),t,2)}function Q7(e){var t=e.getDay();return t===0?7:t}function W7(e,t){return Ue(qf.count(Jr(e)-1,e),t,2)}function BT(e){var t=e.getDay();return t>=4||t===0?_o(e):_o.ceil(e)}function J7(e,t){return e=BT(e),Ue(_o.count(Jr(e),e)+(Jr(e).getDay()===4),t,2)}function e9(e){return e.getDay()}function t9(e,t){return Ue(af.count(Jr(e)-1,e),t,2)}function n9(e,t){return Ue(e.getFullYear()%100,t,2)}function r9(e,t){return e=BT(e),Ue(e.getFullYear()%100,t,2)}function a9(e,t){return Ue(e.getFullYear()%1e4,t,4)}function i9(e,t){var n=e.getDay();return e=n>=4||n===0?_o(e):_o.ceil(e),Ue(e.getFullYear()%1e4,t,4)}function o9(e){var t=e.getTimezoneOffset();return(t>0?"-":(t*=-1,"+"))+Ue(t/60|0,"0",2)+Ue(t%60,"0",2)}function q2(e,t){return Ue(e.getUTCDate(),t,2)}function l9(e,t){return Ue(e.getUTCHours(),t,2)}function u9(e,t){return Ue(e.getUTCHours()%12||12,t,2)}function s9(e,t){return Ue(1+If.count(ea(e),e),t,3)}function UT(e,t){return Ue(e.getUTCMilliseconds(),t,3)}function c9(e,t){return UT(e,t)+"000"}function f9(e,t){return Ue(e.getUTCMonth()+1,t,2)}function d9(e,t){return Ue(e.getUTCMinutes(),t,2)}function h9(e,t){return Ue(e.getUTCSeconds(),t,2)}function p9(e){var t=e.getUTCDay();return t===0?7:t}function g9(e,t){return Ue(Hf.count(ea(e)-1,e),t,2)}function IT(e){var t=e.getUTCDay();return t>=4||t===0?Do(e):Do.ceil(e)}function m9(e,t){return e=IT(e),Ue(Do.count(ea(e),e)+(ea(e).getUTCDay()===4),t,2)}function v9(e){return e.getUTCDay()}function y9(e,t){return Ue(of.count(ea(e)-1,e),t,2)}function b9(e,t){return Ue(e.getUTCFullYear()%100,t,2)}function x9(e,t){return e=IT(e),Ue(e.getUTCFullYear()%100,t,2)}function w9(e,t){return Ue(e.getUTCFullYear()%1e4,t,4)}function S9(e,t){var n=e.getUTCDay();return e=n>=4||n===0?Do(e):Do.ceil(e),Ue(e.getUTCFullYear()%1e4,t,4)}function E9(){return"+0000"}function H2(){return"%"}function Y2(e){return+e}function G2(e){return Math.floor(+e/1e3)}var bo,qT,HT;A9({dateTime:"%x, %X",date:"%-m/%-d/%Y",time:"%-I:%M:%S %p",periods:["AM","PM"],days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],shortDays:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],months:["January","February","March","April","May","June","July","August","September","October","November","December"],shortMonths:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]});function A9(e){return bo=A7(e),qT=bo.format,bo.parse,HT=bo.utcFormat,bo.utcParse,bo}function O9(e){return new Date(e)}function T9(e){return e instanceof Date?+e:+new Date(+e)}function f0(e,t,n,a,o,u,c,f,d,h){var p=Qv(),m=p.invert,y=p.domain,b=h(".%L"),A=h(":%S"),S=h("%I:%M"),E=h("%I %p"),j=h("%a %d"),M=h("%b %d"),k=h("%B"),R=h("%Y");function D($){return(d($)<$?b:f($)<$?A:c($)<$?S:u($)<$?E:a($)<$?o($)<$?j:M:n($)<$?k:R)($)}return p.invert=function($){return new Date(m($))},p.domain=function($){return arguments.length?y(Array.from($,T9)):y().map(O9)},p.ticks=function($){var B=y();return e(B[0],B[B.length-1],$??10)},p.tickFormat=function($,B){return B==null?D:h(B)},p.nice=function($){var B=y();return(!$||typeof $.range!="function")&&($=t(B[0],B[B.length-1],$??10)),$?y(MT(B,$)):p},p.copy=function(){return Cu(p,f0(e,t,n,a,o,u,c,f,d,h))},p}function j9(){return Xn.apply(f0(S7,E7,Jr,s0,qf,Mu,l0,i0,di,qT).domain([new Date(2e3,0,1),new Date(2e3,0,2)]),arguments)}function C9(){return Xn.apply(f0(x7,w7,ea,c0,Hf,If,u0,o0,di,HT).domain([Date.UTC(2e3,0,1),Date.UTC(2e3,0,2)]),arguments)}function Yf(){var e=0,t=1,n,a,o,u,c=Wt,f=!1,d;function h(m){return m==null||isNaN(m=+m)?d:c(o===0?.5:(m=(u(m)-n)*o,f?Math.max(0,Math.min(1,m)):m))}h.domain=function(m){return arguments.length?([e,t]=m,n=u(e=+e),a=u(t=+t),o=n===a?0:1/(a-n),h):[e,t]},h.clamp=function(m){return arguments.length?(f=!!m,h):f},h.interpolator=function(m){return arguments.length?(c=m,h):c};function p(m){return function(y){var b,A;return arguments.length?([b,A]=y,c=m(b,A),h):[c(0),c(1)]}}return h.range=p(Bo),h.rangeRound=p(Zv),h.unknown=function(m){return arguments.length?(d=m,h):d},function(m){return u=m,n=m(e),a=m(t),o=n===a?0:1/(a-n),h}}function Ha(e,t){return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown())}function YT(){var e=qa(Yf()(Wt));return e.copy=function(){return Ha(e,YT())},aa.apply(e,arguments)}function GT(){var e=e0(Yf()).domain([1,10]);return e.copy=function(){return Ha(e,GT()).base(e.base())},aa.apply(e,arguments)}function XT(){var e=t0(Yf());return e.copy=function(){return Ha(e,XT()).constant(e.constant())},aa.apply(e,arguments)}function d0(){var e=n0(Yf());return e.copy=function(){return Ha(e,d0()).exponent(e.exponent())},aa.apply(e,arguments)}function M9(){return d0.apply(null,arguments).exponent(.5)}function KT(){var e=[],t=Wt;function n(a){if(a!=null&&!isNaN(a=+a))return t((Tu(e,a,1)-1)/(e.length-1))}return n.domain=function(a){if(!arguments.length)return e.slice();e=[];for(let o of a)o!=null&&!isNaN(o=+o)&&e.push(o);return e.sort($a),n},n.interpolator=function(a){return arguments.length?(t=a,n):t},n.range=function(){return e.map((a,o)=>t(o/(e.length-1)))},n.quantiles=function(a){return Array.from({length:a+1},(o,u)=>p5(e,u/a))},n.copy=function(){return KT(t).domain(e)},aa.apply(n,arguments)}function Gf(){var e=0,t=.5,n=1,a=1,o,u,c,f,d,h=Wt,p,m=!1,y;function b(S){return isNaN(S=+S)?y:(S=.5+((S=+p(S))-u)*(a*S<a*u?f:d),h(m?Math.max(0,Math.min(1,S)):S))}b.domain=function(S){return arguments.length?([e,t,n]=S,o=p(e=+e),u=p(t=+t),c=p(n=+n),f=o===u?0:.5/(u-o),d=u===c?0:.5/(c-u),a=u<o?-1:1,b):[e,t,n]},b.clamp=function(S){return arguments.length?(m=!!S,b):m},b.interpolator=function(S){return arguments.length?(h=S,b):h};function A(S){return function(E){var j,M,k;return arguments.length?([j,M,k]=E,h=I5(S,[j,M,k]),b):[h(0),h(.5),h(1)]}}return b.range=A(Bo),b.rangeRound=A(Zv),b.unknown=function(S){return arguments.length?(y=S,b):y},function(S){return p=S,o=S(e),u=S(t),c=S(n),f=o===u?0:.5/(u-o),d=u===c?0:.5/(c-u),a=u<o?-1:1,b}}function VT(){var e=qa(Gf()(Wt));return e.copy=function(){return Ha(e,VT())},aa.apply(e,arguments)}function FT(){var e=e0(Gf()).domain([.1,1,10]);return e.copy=function(){return Ha(e,FT()).base(e.base())},aa.apply(e,arguments)}function ZT(){var e=t0(Gf());return e.copy=function(){return Ha(e,ZT()).constant(e.constant())},aa.apply(e,arguments)}function h0(){var e=n0(Gf());return e.copy=function(){return Ha(e,h0()).exponent(e.exponent())},aa.apply(e,arguments)}function k9(){return h0.apply(null,arguments).exponent(.5)}const iu=Object.freeze(Object.defineProperty({__proto__:null,scaleBand:Kv,scaleDiverging:VT,scaleDivergingLog:FT,scaleDivergingPow:h0,scaleDivergingSqrt:k9,scaleDivergingSymlog:ZT,scaleIdentity:CT,scaleImplicit:Lm,scaleLinear:jT,scaleLog:kT,scaleOrdinal:Xv,scalePoint:v5,scalePow:r0,scaleQuantile:zT,scaleQuantize:PT,scaleRadial:DT,scaleSequential:YT,scaleSequentialLog:GT,scaleSequentialPow:d0,scaleSequentialQuantile:KT,scaleSequentialSqrt:M9,scaleSequentialSymlog:XT,scaleSqrt:c7,scaleSymlog:_T,scaleThreshold:RT,scaleTime:j9,scaleUtc:C9,tickFormat:TT},Symbol.toStringTag,{value:"Module"}));var Ya=e=>e.chartData,_9=X([Ya],e=>{var t=e.chartData!=null?e.chartData.length-1:0;return{chartData:e.chartData,computedData:e.computedData,dataEndIndex:t,dataStartIndex:0}}),p0=(e,t,n,a)=>a?_9(e):Ya(e);function xi(e){if(Array.isArray(e)&&e.length===2){var[t,n]=e;if(cn(t)&&cn(n))return!0}return!1}function X2(e,t,n){return n?e:[Math.min(e[0],t[0]),Math.max(e[1],t[1])]}function QT(e,t){if(t&&typeof e!="function"&&Array.isArray(e)&&e.length===2){var[n,a]=e,o,u;if(cn(n))o=n;else if(typeof n=="function")return;if(cn(a))u=a;else if(typeof a=="function")return;var c=[o,u];if(xi(c))return c}}function D9(e,t,n){if(!(!n&&t==null)){if(typeof e=="function"&&t!=null)try{var a=e(t,n);if(xi(a))return X2(a,t,n)}catch{}if(Array.isArray(e)&&e.length===2){var[o,u]=e,c,f;if(o==="auto")t!=null&&(c=Math.min(...t));else if(we(o))c=o;else if(typeof o=="function")try{t!=null&&(c=o(t?.[0]))}catch{}else if(typeof o=="string"&&_S.test(o)){var d=_S.exec(o);if(d==null||t==null)c=void 0;else{var h=+d[1];c=t[0]-h}}else c=t?.[0];if(u==="auto")t!=null&&(f=Math.max(...t));else if(we(u))f=u;else if(typeof u=="function")try{t!=null&&(f=u(t?.[1]))}catch{}else if(typeof u=="string"&&DS.test(u)){var p=DS.exec(u);if(p==null||t==null)f=void 0;else{var m=+p[1];f=t[1]+m}}else f=t?.[1];var y=[c,f];if(xi(y))return t==null?y:X2(y,t,n)}}}var Uo=1e9,z9={precision:20,rounding:4,toExpNeg:-7,toExpPos:21,LN10:"2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"},m0,ot=!0,Yn="[DecimalError] ",vi=Yn+"Invalid argument: ",g0=Yn+"Exponent out of range: ",Io=Math.floor,ci=Math.pow,P9=/^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,Sn,_t=1e7,tt=7,WT=9007199254740991,lf=Io(WT/tt),ce={};ce.absoluteValue=ce.abs=function(){var e=new this.constructor(this);return e.s&&(e.s=1),e};ce.comparedTo=ce.cmp=function(e){var t,n,a,o,u=this;if(e=new u.constructor(e),u.s!==e.s)return u.s||-e.s;if(u.e!==e.e)return u.e>e.e^u.s<0?1:-1;for(a=u.d.length,o=e.d.length,t=0,n=a<o?a:o;t<n;++t)if(u.d[t]!==e.d[t])return u.d[t]>e.d[t]^u.s<0?1:-1;return a===o?0:a>o^u.s<0?1:-1};ce.decimalPlaces=ce.dp=function(){var e=this,t=e.d.length-1,n=(t-e.e)*tt;if(t=e.d[t],t)for(;t%10==0;t/=10)n--;return n<0?0:n};ce.dividedBy=ce.div=function(e){return Vr(this,new this.constructor(e))};ce.dividedToIntegerBy=ce.idiv=function(e){var t=this,n=t.constructor;return Je(Vr(t,new n(e),0,1),n.precision)};ce.equals=ce.eq=function(e){return!this.cmp(e)};ce.exponent=function(){return bt(this)};ce.greaterThan=ce.gt=function(e){return this.cmp(e)>0};ce.greaterThanOrEqualTo=ce.gte=function(e){return this.cmp(e)>=0};ce.isInteger=ce.isint=function(){return this.e>this.d.length-2};ce.isNegative=ce.isneg=function(){return this.s<0};ce.isPositive=ce.ispos=function(){return this.s>0};ce.isZero=function(){return this.s===0};ce.lessThan=ce.lt=function(e){return this.cmp(e)<0};ce.lessThanOrEqualTo=ce.lte=function(e){return this.cmp(e)<1};ce.logarithm=ce.log=function(e){var t,n=this,a=n.constructor,o=a.precision,u=o+5;if(e===void 0)e=new a(10);else if(e=new a(e),e.s<1||e.eq(Sn))throw Error(Yn+"NaN");if(n.s<1)throw Error(Yn+(n.s?"NaN":"-Infinity"));return n.eq(Sn)?new a(0):(ot=!1,t=Vr(yu(n,u),yu(e,u),u),ot=!0,Je(t,o))};ce.minus=ce.sub=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?tj(t,e):JT(t,(e.s=-e.s,e))};ce.modulo=ce.mod=function(e){var t,n=this,a=n.constructor,o=a.precision;if(e=new a(e),!e.s)throw Error(Yn+"NaN");return n.s?(ot=!1,t=Vr(n,e,0,1).times(e),ot=!0,n.minus(t)):Je(new a(n),o)};ce.naturalExponential=ce.exp=function(){return ej(this)};ce.naturalLogarithm=ce.ln=function(){return yu(this)};ce.negated=ce.neg=function(){var e=new this.constructor(this);return e.s=-e.s||0,e};ce.plus=ce.add=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?JT(t,e):tj(t,(e.s=-e.s,e))};ce.precision=ce.sd=function(e){var t,n,a,o=this;if(e!==void 0&&e!==!!e&&e!==1&&e!==0)throw Error(vi+e);if(t=bt(o)+1,a=o.d.length-1,n=a*tt+1,a=o.d[a],a){for(;a%10==0;a/=10)n--;for(a=o.d[0];a>=10;a/=10)n++}return e&&t>n?t:n};ce.squareRoot=ce.sqrt=function(){var e,t,n,a,o,u,c,f=this,d=f.constructor;if(f.s<1){if(!f.s)return new d(0);throw Error(Yn+"NaN")}for(e=bt(f),ot=!1,o=Math.sqrt(+f),o==0||o==1/0?(t=gr(f.d),(t.length+e)%2==0&&(t+="0"),o=Math.sqrt(t),e=Io((e+1)/2)-(e<0||e%2),o==1/0?t="5e"+e:(t=o.toExponential(),t=t.slice(0,t.indexOf("e")+1)+e),a=new d(t)):a=new d(o.toString()),n=d.precision,o=c=n+3;;)if(u=a,a=u.plus(Vr(f,u,c+2)).times(.5),gr(u.d).slice(0,c)===(t=gr(a.d)).slice(0,c)){if(t=t.slice(c-3,c+1),o==c&&t=="4999"){if(Je(u,n+1,0),u.times(u).eq(f)){a=u;break}}else if(t!="9999")break;c+=4}return ot=!0,Je(a,n)};ce.times=ce.mul=function(e){var t,n,a,o,u,c,f,d,h,p=this,m=p.constructor,y=p.d,b=(e=new m(e)).d;if(!p.s||!e.s)return new m(0);for(e.s*=p.s,n=p.e+e.e,d=y.length,h=b.length,d<h&&(u=y,y=b,b=u,c=d,d=h,h=c),u=[],c=d+h,a=c;a--;)u.push(0);for(a=h;--a>=0;){for(t=0,o=d+a;o>a;)f=u[o]+b[a]*y[o-a-1]+t,u[o--]=f%_t|0,t=f/_t|0;u[o]=(u[o]+t)%_t|0}for(;!u[--c];)u.pop();return t?++n:u.shift(),e.d=u,e.e=n,ot?Je(e,m.precision):e};ce.toDecimalPlaces=ce.todp=function(e,t){var n=this,a=n.constructor;return n=new a(n),e===void 0?n:(wr(e,0,Uo),t===void 0?t=a.rounding:wr(t,0,8),Je(n,e+bt(n)+1,t))};ce.toExponential=function(e,t){var n,a=this,o=a.constructor;return e===void 0?n=wi(a,!0):(wr(e,0,Uo),t===void 0?t=o.rounding:wr(t,0,8),a=Je(new o(a),e+1,t),n=wi(a,!0,e+1)),n};ce.toFixed=function(e,t){var n,a,o=this,u=o.constructor;return e===void 0?wi(o):(wr(e,0,Uo),t===void 0?t=u.rounding:wr(t,0,8),a=Je(new u(o),e+bt(o)+1,t),n=wi(a.abs(),!1,e+bt(a)+1),o.isneg()&&!o.isZero()?"-"+n:n)};ce.toInteger=ce.toint=function(){var e=this,t=e.constructor;return Je(new t(e),bt(e)+1,t.rounding)};ce.toNumber=function(){return+this};ce.toPower=ce.pow=function(e){var t,n,a,o,u,c,f=this,d=f.constructor,h=12,p=+(e=new d(e));if(!e.s)return new d(Sn);if(f=new d(f),!f.s){if(e.s<1)throw Error(Yn+"Infinity");return f}if(f.eq(Sn))return f;if(a=d.precision,e.eq(Sn))return Je(f,a);if(t=e.e,n=e.d.length-1,c=t>=n,u=f.s,c){if((n=p<0?-p:p)<=WT){for(o=new d(Sn),t=Math.ceil(a/tt+4),ot=!1;n%2&&(o=o.times(f),V2(o.d,t)),n=Io(n/2),n!==0;)f=f.times(f),V2(f.d,t);return ot=!0,e.s<0?new d(Sn).div(o):Je(o,a)}}else if(u<0)throw Error(Yn+"NaN");return u=u<0&&e.d[Math.max(t,n)]&1?-1:1,f.s=1,ot=!1,o=e.times(yu(f,a+h)),ot=!0,o=ej(o),o.s=u,o};ce.toPrecision=function(e,t){var n,a,o=this,u=o.constructor;return e===void 0?(n=bt(o),a=wi(o,n<=u.toExpNeg||n>=u.toExpPos)):(wr(e,1,Uo),t===void 0?t=u.rounding:wr(t,0,8),o=Je(new u(o),e,t),n=bt(o),a=wi(o,e<=n||n<=u.toExpNeg,e)),a};ce.toSignificantDigits=ce.tosd=function(e,t){var n=this,a=n.constructor;return e===void 0?(e=a.precision,t=a.rounding):(wr(e,1,Uo),t===void 0?t=a.rounding:wr(t,0,8)),Je(new a(n),e,t)};ce.toString=ce.valueOf=ce.val=ce.toJSON=ce[Symbol.for("nodejs.util.inspect.custom")]=function(){var e=this,t=bt(e),n=e.constructor;return wi(e,t<=n.toExpNeg||t>=n.toExpPos)};function JT(e,t){var n,a,o,u,c,f,d,h,p=e.constructor,m=p.precision;if(!e.s||!t.s)return t.s||(t=new p(e)),ot?Je(t,m):t;if(d=e.d,h=t.d,c=e.e,o=t.e,d=d.slice(),u=c-o,u){for(u<0?(a=d,u=-u,f=h.length):(a=h,o=c,f=d.length),c=Math.ceil(m/tt),f=c>f?c+1:f+1,u>f&&(u=f,a.length=1),a.reverse();u--;)a.push(0);a.reverse()}for(f=d.length,u=h.length,f-u<0&&(u=f,a=h,h=d,d=a),n=0;u;)n=(d[--u]=d[u]+h[u]+n)/_t|0,d[u]%=_t;for(n&&(d.unshift(n),++o),f=d.length;d[--f]==0;)d.pop();return t.d=d,t.e=o,ot?Je(t,m):t}function wr(e,t,n){if(e!==~~e||e<t||e>n)throw Error(vi+e)}function gr(e){var t,n,a,o=e.length-1,u="",c=e[0];if(o>0){for(u+=c,t=1;t<o;t++)a=e[t]+"",n=tt-a.length,n&&(u+=za(n)),u+=a;c=e[t],a=c+"",n=tt-a.length,n&&(u+=za(n))}else if(c===0)return"0";for(;c%10===0;)c/=10;return u+c}var Vr=(function(){function e(a,o){var u,c=0,f=a.length;for(a=a.slice();f--;)u=a[f]*o+c,a[f]=u%_t|0,c=u/_t|0;return c&&a.unshift(c),a}function t(a,o,u,c){var f,d;if(u!=c)d=u>c?1:-1;else for(f=d=0;f<u;f++)if(a[f]!=o[f]){d=a[f]>o[f]?1:-1;break}return d}function n(a,o,u){for(var c=0;u--;)a[u]-=c,c=a[u]<o[u]?1:0,a[u]=c*_t+a[u]-o[u];for(;!a[0]&&a.length>1;)a.shift()}return function(a,o,u,c){var f,d,h,p,m,y,b,A,S,E,j,M,k,R,D,$,B,Y,F=a.constructor,ie=a.s==o.s?1:-1,Q=a.d,re=o.d;if(!a.s)return new F(a);if(!o.s)throw Error(Yn+"Division by zero");for(d=a.e-o.e,B=re.length,D=Q.length,b=new F(ie),A=b.d=[],h=0;re[h]==(Q[h]||0);)++h;if(re[h]>(Q[h]||0)&&--d,u==null?M=u=F.precision:c?M=u+(bt(a)-bt(o))+1:M=u,M<0)return new F(0);if(M=M/tt+2|0,h=0,B==1)for(p=0,re=re[0],M++;(h<D||p)&&M--;h++)k=p*_t+(Q[h]||0),A[h]=k/re|0,p=k%re|0;else{for(p=_t/(re[0]+1)|0,p>1&&(re=e(re,p),Q=e(Q,p),B=re.length,D=Q.length),R=B,S=Q.slice(0,B),E=S.length;E<B;)S[E++]=0;Y=re.slice(),Y.unshift(0),$=re[0],re[1]>=_t/2&&++$;do p=0,f=t(re,S,B,E),f<0?(j=S[0],B!=E&&(j=j*_t+(S[1]||0)),p=j/$|0,p>1?(p>=_t&&(p=_t-1),m=e(re,p),y=m.length,E=S.length,f=t(m,S,y,E),f==1&&(p--,n(m,B<y?Y:re,y))):(p==0&&(f=p=1),m=re.slice()),y=m.length,y<E&&m.unshift(0),n(S,m,E),f==-1&&(E=S.length,f=t(re,S,B,E),f<1&&(p++,n(S,B<E?Y:re,E))),E=S.length):f===0&&(p++,S=[0]),A[h++]=p,f&&S[0]?S[E++]=Q[R]||0:(S=[Q[R]],E=1);while((R++<D||S[0]!==void 0)&&M--)}return A[0]||A.shift(),b.e=d,Je(b,c?u+bt(b)+1:u)}})();function ej(e,t){var n,a,o,u,c,f,d=0,h=0,p=e.constructor,m=p.precision;if(bt(e)>16)throw Error(g0+bt(e));if(!e.s)return new p(Sn);for(ot=!1,f=m,c=new p(.03125);e.abs().gte(.1);)e=e.times(c),h+=5;for(a=Math.log(ci(2,h))/Math.LN10*2+5|0,f+=a,n=o=u=new p(Sn),p.precision=f;;){if(o=Je(o.times(e),f),n=n.times(++d),c=u.plus(Vr(o,n,f)),gr(c.d).slice(0,f)===gr(u.d).slice(0,f)){for(;h--;)u=Je(u.times(u),f);return p.precision=m,t==null?(ot=!0,Je(u,m)):u}u=c}}function bt(e){for(var t=e.e*tt,n=e.d[0];n>=10;n/=10)t++;return t}function Gg(e,t,n){if(t>e.LN10.sd())throw ot=!0,n&&(e.precision=n),Error(Yn+"LN10 precision limit exceeded");return Je(new e(e.LN10),t)}function za(e){for(var t="";e--;)t+="0";return t}function yu(e,t){var n,a,o,u,c,f,d,h,p,m=1,y=10,b=e,A=b.d,S=b.constructor,E=S.precision;if(b.s<1)throw Error(Yn+(b.s?"NaN":"-Infinity"));if(b.eq(Sn))return new S(0);if(t==null?(ot=!1,h=E):h=t,b.eq(10))return t==null&&(ot=!0),Gg(S,h);if(h+=y,S.precision=h,n=gr(A),a=n.charAt(0),u=bt(b),Math.abs(u)<15e14){for(;a<7&&a!=1||a==1&&n.charAt(1)>3;)b=b.times(e),n=gr(b.d),a=n.charAt(0),m++;u=bt(b),a>1?(b=new S("0."+n),u++):b=new S(a+"."+n.slice(1))}else return d=Gg(S,h+2,E).times(u+""),b=yu(new S(a+"."+n.slice(1)),h-y).plus(d),S.precision=E,t==null?(ot=!0,Je(b,E)):b;for(f=c=b=Vr(b.minus(Sn),b.plus(Sn),h),p=Je(b.times(b),h),o=3;;){if(c=Je(c.times(p),h),d=f.plus(Vr(c,new S(o),h)),gr(d.d).slice(0,h)===gr(f.d).slice(0,h))return f=f.times(2),u!==0&&(f=f.plus(Gg(S,h+2,E).times(u+""))),f=Vr(f,new S(m),h),S.precision=E,t==null?(ot=!0,Je(f,E)):f;f=d,o+=2}}function K2(e,t){var n,a,o;for((n=t.indexOf("."))>-1&&(t=t.replace(".","")),(a=t.search(/e/i))>0?(n<0&&(n=a),n+=+t.slice(a+1),t=t.substring(0,a)):n<0&&(n=t.length),a=0;t.charCodeAt(a)===48;)++a;for(o=t.length;t.charCodeAt(o-1)===48;)--o;if(t=t.slice(a,o),t){if(o-=a,n=n-a-1,e.e=Io(n/tt),e.d=[],a=(n+1)%tt,n<0&&(a+=tt),a<o){for(a&&e.d.push(+t.slice(0,a)),o-=tt;a<o;)e.d.push(+t.slice(a,a+=tt));t=t.slice(a),a=tt-t.length}else a-=o;for(;a--;)t+="0";if(e.d.push(+t),ot&&(e.e>lf||e.e<-lf))throw Error(g0+n)}else e.s=0,e.e=0,e.d=[0];return e}function Je(e,t,n){var a,o,u,c,f,d,h,p,m=e.d;for(c=1,u=m[0];u>=10;u/=10)c++;if(a=t-c,a<0)a+=tt,o=t,h=m[p=0];else{if(p=Math.ceil((a+1)/tt),u=m.length,p>=u)return e;for(h=u=m[p],c=1;u>=10;u/=10)c++;a%=tt,o=a-tt+c}if(n!==void 0&&(u=ci(10,c-o-1),f=h/u%10|0,d=t<0||m[p+1]!==void 0||h%u,d=n<4?(f||d)&&(n==0||n==(e.s<0?3:2)):f>5||f==5&&(n==4||d||n==6&&(a>0?o>0?h/ci(10,c-o):0:m[p-1])%10&1||n==(e.s<0?8:7))),t<1||!m[0])return d?(u=bt(e),m.length=1,t=t-u-1,m[0]=ci(10,(tt-t%tt)%tt),e.e=Io(-t/tt)||0):(m.length=1,m[0]=e.e=e.s=0),e;if(a==0?(m.length=p,u=1,p--):(m.length=p+1,u=ci(10,tt-a),m[p]=o>0?(h/ci(10,c-o)%ci(10,o)|0)*u:0),d)for(;;)if(p==0){(m[0]+=u)==_t&&(m[0]=1,++e.e);break}else{if(m[p]+=u,m[p]!=_t)break;m[p--]=0,u=1}for(a=m.length;m[--a]===0;)m.pop();if(ot&&(e.e>lf||e.e<-lf))throw Error(g0+bt(e));return e}function tj(e,t){var n,a,o,u,c,f,d,h,p,m,y=e.constructor,b=y.precision;if(!e.s||!t.s)return t.s?t.s=-t.s:t=new y(e),ot?Je(t,b):t;if(d=e.d,m=t.d,a=t.e,h=e.e,d=d.slice(),c=h-a,c){for(p=c<0,p?(n=d,c=-c,f=m.length):(n=m,a=h,f=d.length),o=Math.max(Math.ceil(b/tt),f)+2,c>o&&(c=o,n.length=1),n.reverse(),o=c;o--;)n.push(0);n.reverse()}else{for(o=d.length,f=m.length,p=o<f,p&&(f=o),o=0;o<f;o++)if(d[o]!=m[o]){p=d[o]<m[o];break}c=0}for(p&&(n=d,d=m,m=n,t.s=-t.s),f=d.length,o=m.length-f;o>0;--o)d[f++]=0;for(o=m.length;o>c;){if(d[--o]<m[o]){for(u=o;u&&d[--u]===0;)d[u]=_t-1;--d[u],d[o]+=_t}d[o]-=m[o]}for(;d[--f]===0;)d.pop();for(;d[0]===0;d.shift())--a;return d[0]?(t.d=d,t.e=a,ot?Je(t,b):t):new y(0)}function wi(e,t,n){var a,o=bt(e),u=gr(e.d),c=u.length;return t?(n&&(a=n-c)>0?u=u.charAt(0)+"."+u.slice(1)+za(a):c>1&&(u=u.charAt(0)+"."+u.slice(1)),u=u+(o<0?"e":"e+")+o):o<0?(u="0."+za(-o-1)+u,n&&(a=n-c)>0&&(u+=za(a))):o>=c?(u+=za(o+1-c),n&&(a=n-o-1)>0&&(u=u+"."+za(a))):((a=o+1)<c&&(u=u.slice(0,a)+"."+u.slice(a)),n&&(a=n-c)>0&&(o+1===c&&(u+="."),u+=za(a))),e.s<0?"-"+u:u}function V2(e,t){if(e.length>t)return e.length=t,!0}function nj(e){var t,n,a;function o(u){var c=this;if(!(c instanceof o))return new o(u);if(c.constructor=o,u instanceof o){c.s=u.s,c.e=u.e,c.d=(u=u.d)?u.slice():u;return}if(typeof u=="number"){if(u*0!==0)throw Error(vi+u);if(u>0)c.s=1;else if(u<0)u=-u,c.s=-1;else{c.s=0,c.e=0,c.d=[0];return}if(u===~~u&&u<1e7){c.e=0,c.d=[u];return}return K2(c,u.toString())}else if(typeof u!="string")throw Error(vi+u);if(u.charCodeAt(0)===45?(u=u.slice(1),c.s=-1):c.s=1,P9.test(u))K2(c,u);else throw Error(vi+u)}if(o.prototype=ce,o.ROUND_UP=0,o.ROUND_DOWN=1,o.ROUND_CEIL=2,o.ROUND_FLOOR=3,o.ROUND_HALF_UP=4,o.ROUND_HALF_DOWN=5,o.ROUND_HALF_EVEN=6,o.ROUND_HALF_CEIL=7,o.ROUND_HALF_FLOOR=8,o.clone=nj,o.config=o.set=R9,e===void 0&&(e={}),e)for(a=["precision","rounding","toExpNeg","toExpPos","LN10"],t=0;t<a.length;)e.hasOwnProperty(n=a[t++])||(e[n]=this[n]);return o.config(e),o}function R9(e){if(!e||typeof e!="object")throw Error(Yn+"Object expected");var t,n,a,o=["precision",1,Uo,"rounding",0,8,"toExpNeg",-1/0,0,"toExpPos",0,1/0];for(t=0;t<o.length;t+=3)if((a=e[n=o[t]])!==void 0)if(Io(a)===a&&a>=o[t+1]&&a<=o[t+2])this[n]=a;else throw Error(vi+n+": "+a);if((a=e[n="LN10"])!==void 0)if(a==Math.LN10)this[n]=new this(a);else throw Error(vi+n+": "+a);return this}var m0=nj(z9);Sn=new m0(1);const Ve=m0;var N9=e=>e,rj={},aj=e=>e===rj,F2=e=>function t(){return arguments.length===0||arguments.length===1&&aj(arguments.length<=0?void 0:arguments[0])?t:e(...arguments)},ij=(e,t)=>e===1?t:F2(function(){for(var n=arguments.length,a=new Array(n),o=0;o<n;o++)a[o]=arguments[o];var u=a.filter(c=>c!==rj).length;return u>=e?t(...a):ij(e-u,F2(function(){for(var c=arguments.length,f=new Array(c),d=0;d<c;d++)f[d]=arguments[d];var h=a.map(p=>aj(p)?f.shift():p);return t(...h,...f)}))}),Xf=e=>ij(e.length,e),qm=(e,t)=>{for(var n=[],a=e;a<t;++a)n[a-e]=a;return n},$9=Xf((e,t)=>Array.isArray(t)?t.map(e):Object.keys(t).map(n=>t[n]).map(e)),L9=function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];if(!n.length)return N9;var o=n.reverse(),u=o[0],c=o.slice(1);return function(){return c.reduce((f,d)=>d(f),u(...arguments))}},Hm=e=>Array.isArray(e)?e.reverse():e.split("").reverse().join(""),oj=e=>{var t=null,n=null;return function(){for(var a=arguments.length,o=new Array(a),u=0;u<a;u++)o[u]=arguments[u];return t&&o.every((c,f)=>{var d;return c===((d=t)===null||d===void 0?void 0:d[f])})||(t=o,n=e(...o)),n}};function lj(e){var t;return e===0?t=1:t=Math.floor(new Ve(e).abs().log(10).toNumber())+1,t}function uj(e,t,n){for(var a=new Ve(e),o=0,u=[];a.lt(t)&&o<1e5;)u.push(a.toNumber()),a=a.add(n),o++;return u}Xf((e,t,n)=>{var a=+e,o=+t;return a+n*(o-a)});Xf((e,t,n)=>{var a=t-+e;return a=a||1/0,(n-e)/a});Xf((e,t,n)=>{var a=t-+e;return a=a||1/0,Math.max(0,Math.min(1,(n-e)/a))});var sj=e=>{var[t,n]=e,[a,o]=[t,n];return t>n&&([a,o]=[n,t]),[a,o]},cj=(e,t,n)=>{if(e.lte(0))return new Ve(0);var a=lj(e.toNumber()),o=new Ve(10).pow(a),u=e.div(o),c=a!==1?.05:.1,f=new Ve(Math.ceil(u.div(c).toNumber())).add(n).mul(c),d=f.mul(o);return t?new Ve(d.toNumber()):new Ve(Math.ceil(d.toNumber()))},B9=(e,t,n)=>{var a=new Ve(1),o=new Ve(e);if(!o.isint()&&n){var u=Math.abs(e);u<1?(a=new Ve(10).pow(lj(e)-1),o=new Ve(Math.floor(o.div(a).toNumber())).mul(a)):u>1&&(o=new Ve(Math.floor(e)))}else e===0?o=new Ve(Math.floor((t-1)/2)):n||(o=new Ve(Math.floor(e)));var c=Math.floor((t-1)/2),f=L9($9(d=>o.add(new Ve(d-c).mul(a)).toNumber()),qm);return f(0,t)},fj=function(t,n,a,o){var u=arguments.length>4&&arguments[4]!==void 0?arguments[4]:0;if(!Number.isFinite((n-t)/(a-1)))return{step:new Ve(0),tickMin:new Ve(0),tickMax:new Ve(0)};var c=cj(new Ve(n).sub(t).div(a-1),o,u),f;t<=0&&n>=0?f=new Ve(0):(f=new Ve(t).add(n).div(2),f=f.sub(new Ve(f).mod(c)));var d=Math.ceil(f.sub(t).div(c).toNumber()),h=Math.ceil(new Ve(n).sub(f).div(c).toNumber()),p=d+h+1;return p>a?fj(t,n,a,o,u+1):(p<a&&(h=n>0?h+(a-p):h,d=n>0?d:d+(a-p)),{step:c,tickMin:f.sub(new Ve(d).mul(c)),tickMax:f.add(new Ve(h).mul(c))})};function U9(e){var[t,n]=e,a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:6,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,u=Math.max(a,2),[c,f]=sj([t,n]);if(c===-1/0||f===1/0){var d=f===1/0?[c,...qm(0,a-1).map(()=>1/0)]:[...qm(0,a-1).map(()=>-1/0),f];return t>n?Hm(d):d}if(c===f)return B9(c,a,o);var{step:h,tickMin:p,tickMax:m}=fj(c,f,u,o,0),y=uj(p,m.add(new Ve(.1).mul(h)),h);return t>n?Hm(y):y}function I9(e,t){var[n,a]=e,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,[u,c]=sj([n,a]);if(u===-1/0||c===1/0)return[n,a];if(u===c)return[u];var f=Math.max(t,2),d=cj(new Ve(c).sub(u).div(f-1),o,0),h=[...uj(new Ve(u),new Ve(c),d),c];return o===!1&&(h=h.map(p=>Math.round(p))),n>a?Hm(h):h}var q9=oj(U9),H9=oj(I9),Y9=e=>e.rootProps.barCategoryGap,Kf=e=>e.rootProps.stackOffset,v0=e=>e.options.chartName,y0=e=>e.rootProps.syncId,dj=e=>e.rootProps.syncMethod,b0=e=>e.options.eventEmitter,Ir={allowDuplicatedCategory:!0,angleAxisId:0,reversed:!1,scale:"auto",tick:!0,type:"category"},xn={allowDataOverflow:!1,allowDuplicatedCategory:!0,radiusAxisId:0,scale:"auto",tick:!0,tickCount:5,type:"number"},Vf=(e,t)=>{if(!(!e||!t))return e!=null&&e.reversed?[t[1],t[0]]:t},G9={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:!1,dataKey:void 0,domain:void 0,id:Ir.angleAxisId,includeHidden:!1,name:void 0,reversed:Ir.reversed,scale:Ir.scale,tick:Ir.tick,tickCount:void 0,ticks:void 0,type:Ir.type,unit:void 0},X9={allowDataOverflow:xn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:xn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:xn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:xn.scale,tick:xn.tick,tickCount:xn.tickCount,ticks:void 0,type:xn.type,unit:void 0},K9={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:Ir.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:Ir.angleAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:Ir.scale,tick:Ir.tick,tickCount:void 0,ticks:void 0,type:"number",unit:void 0},V9={allowDataOverflow:xn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:xn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:xn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:xn.scale,tick:xn.tick,tickCount:xn.tickCount,ticks:void 0,type:"category",unit:void 0},x0=(e,t)=>e.polarAxis.angleAxis[t]!=null?e.polarAxis.angleAxis[t]:e.layout.layoutType==="radial"?K9:G9,w0=(e,t)=>e.polarAxis.radiusAxis[t]!=null?e.polarAxis.radiusAxis[t]:e.layout.layoutType==="radial"?V9:X9,Ff=e=>e.polarOptions,S0=X([na,ra,It],RP),hj=X([Ff,S0],(e,t)=>{if(e!=null)return Ba(e.innerRadius,t,0)}),pj=X([Ff,S0],(e,t)=>{if(e!=null)return Ba(e.outerRadius,t,t*.8)}),F9=e=>{if(e==null)return[0,0];var{startAngle:t,endAngle:n}=e;return[t,n]},gj=X([Ff],F9);X([x0,gj],Vf);var mj=X([S0,hj,pj],(e,t,n)=>{if(!(e==null||t==null||n==null))return[t,n]});X([w0,mj],Vf);var vj=X([rt,Ff,hj,pj,na,ra],(e,t,n,a,o,u)=>{if(!(e!=="centric"&&e!=="radial"||t==null||n==null||a==null)){var{cx:c,cy:f,startAngle:d,endAngle:h}=t;return{cx:Ba(c,o,o/2),cy:Ba(f,u,u/2),innerRadius:n,outerRadius:a,startAngle:d,endAngle:h,clockWise:!1}}}),At=(e,t)=>t,Zf=(e,t,n)=>n;function yj(e){return e?.id}var Ot=e=>{var t=rt(e);return t==="horizontal"?"xAxis":t==="vertical"?"yAxis":t==="centric"?"angleAxis":"radiusAxis"},qo=e=>e.tooltip.settings.axisId,Tt=e=>{var t=Ot(e),n=qo(e);return ku(e,t,n)},bj=X([Tt],e=>e?.dataKey);function xj(e,t,n){var{chartData:a=[]}=t,{allowDuplicatedCategory:o,dataKey:u}=n,c=new Map;return e.forEach(f=>{var d,h=(d=f.data)!==null&&d!==void 0?d:a;if(!(h==null||h.length===0)){var p=yj(f);h.forEach((m,y)=>{var b=u==null||o?y:String(Jt(m,u,null)),A=Jt(m,f.dataKey,0),S;c.has(b)?S=c.get(b):S={},Object.assign(S,{[p]:A}),c.set(b,S)})}}),Array.from(c.values())}function E0(e){return e.stackId!=null&&e.dataKey!=null}var Qf=(e,t)=>e===t?!0:e==null||t==null?!1:e[0]===t[0]&&e[1]===t[1];function Wf(e,t){return Array.isArray(e)&&Array.isArray(t)&&e.length===0&&t.length===0?!0:e===t}function Z2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function uf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Z2(Object(n),!0).forEach(function(a){Z9(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Z2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function Z9(e,t,n){return(t=Q9(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Q9(e){var t=W9(e,"string");return typeof t=="symbol"?t:t+""}function W9(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Ym=[0,"auto"],yn={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:void 0,height:30,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"bottom",padding:{left:0,right:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"category",unit:void 0},wj=(e,t)=>e.cartesianAxis.xAxis[t],ia=(e,t)=>{var n=wj(e,t);return n??yn},bn={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:Ym,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"left",padding:{top:0,bottom:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"number",unit:void 0,width:Ou},Sj=(e,t)=>e.cartesianAxis.yAxis[t],oa=(e,t)=>{var n=Sj(e,t);return n??bn},J9={domain:[0,"auto"],includeHidden:!1,reversed:!1,allowDataOverflow:!1,allowDuplicatedCategory:!1,dataKey:void 0,id:0,name:"",range:[64,64],scale:"auto",type:"number",unit:""},A0=(e,t)=>{var n=e.cartesianAxis.zAxis[t];return n??J9},en=(e,t,n)=>{switch(t){case"xAxis":return ia(e,n);case"yAxis":return oa(e,n);case"zAxis":return A0(e,n);case"angleAxis":return x0(e,n);case"radiusAxis":return w0(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},e$=(e,t,n)=>{switch(t){case"xAxis":return ia(e,n);case"yAxis":return oa(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},ku=(e,t,n)=>{switch(t){case"xAxis":return ia(e,n);case"yAxis":return oa(e,n);case"angleAxis":return x0(e,n);case"radiusAxis":return w0(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},Ej=e=>e.graphicalItems.cartesianItems.some(t=>t.type==="bar")||e.graphicalItems.polarItems.some(t=>t.type==="radialBar");function Aj(e,t){return n=>{switch(e){case"xAxis":return"xAxisId"in n&&n.xAxisId===t;case"yAxis":return"yAxisId"in n&&n.yAxisId===t;case"zAxis":return"zAxisId"in n&&n.zAxisId===t;case"angleAxis":return"angleAxisId"in n&&n.angleAxisId===t;case"radiusAxis":return"radiusAxisId"in n&&n.radiusAxisId===t;default:return!1}}}var Oj=e=>e.graphicalItems.cartesianItems,t$=X([At,Zf],Aj),Tj=(e,t,n)=>e.filter(n).filter(a=>t?.includeHidden===!0?!0:!a.hide),_u=X([Oj,en,t$],Tj,{memoizeOptions:{resultEqualityCheck:Wf}}),jj=X([_u],e=>e.filter(t=>t.type==="area"||t.type==="bar").filter(E0)),Cj=e=>e.filter(t=>!("stackId"in t)||t.stackId===void 0),n$=X([_u],Cj),Mj=e=>e.map(t=>t.data).filter(Boolean).flat(1),r$=X([_u],Mj,{memoizeOptions:{resultEqualityCheck:Wf}}),kj=(e,t)=>{var{chartData:n=[],dataStartIndex:a,dataEndIndex:o}=t;return e.length>0?e:n.slice(a,o+1)},O0=X([r$,p0],kj),_j=(e,t,n)=>t?.dataKey!=null?e.map(a=>({value:Jt(a,t.dataKey)})):n.length>0?n.map(a=>a.dataKey).flatMap(a=>e.map(o=>({value:Jt(o,a)}))):e.map(a=>({value:a})),Jf=X([O0,en,_u],_j);function Dj(e,t){switch(e){case"xAxis":return t.direction==="x";case"yAxis":return t.direction==="y";default:return!1}}function Dc(e){if(xr(e)||e instanceof Date){var t=Number(e);if(cn(t))return t}}function Q2(e){if(Array.isArray(e)){var t=[Dc(e[0]),Dc(e[1])];return xi(t)?t:void 0}var n=Dc(e);if(n!=null)return[n,n]}function Ho(e){return e.map(Dc).filter(vN)}function a$(e,t,n){return!n||typeof t!="number"||ir(t)?[]:n.length?Ho(n.flatMap(a=>{var o=Jt(e,a.dataKey),u,c;if(Array.isArray(o)?[u,c]=o:u=c=o,!(!cn(u)||!cn(c)))return[t-u,t+c]})):[]}var i$=X([jj,p0,Tt],xj),zj=(e,t,n)=>{var a={},o=t.reduce((u,c)=>(c.stackId==null||(u[c.stackId]==null&&(u[c.stackId]=[]),u[c.stackId].push(c)),u),a);return Object.fromEntries(Object.entries(o).map(u=>{var[c,f]=u,d=f.map(yj);return[c,{stackedData:ZP(e,d,n),graphicalItems:f}]}))},o$=X([i$,jj,Kf],zj),Pj=(e,t,n,a)=>{var{dataStartIndex:o,dataEndIndex:u}=t;if(a==null&&n!=="zAxis"){var c=JP(e,o,u);if(!(c!=null&&c[0]===0&&c[1]===0))return c}},l$=X([en],e=>e.allowDataOverflow),T0=e=>{var t;if(e==null||!("domain"in e))return Ym;if(e.domain!=null)return e.domain;if(e.ticks!=null){if(e.type==="number"){var n=Ho(e.ticks);return[Math.min(...n),Math.max(...n)]}if(e.type==="category")return e.ticks.map(String)}return(t=e?.domain)!==null&&t!==void 0?t:Ym},Rj=X([en],T0),Nj=X([Rj,l$],QT),u$=X([o$,Ya,At,Nj],Pj,{memoizeOptions:{resultEqualityCheck:Qf}}),j0=e=>e.errorBars,s$=(e,t,n)=>e.flatMap(a=>t[a.id]).filter(Boolean).filter(a=>Dj(n,a)),sf=function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];var o=n.filter(Boolean);if(o.length!==0){var u=o.flat(),c=Math.min(...u),f=Math.max(...u);return[c,f]}},$j=(e,t,n,a,o)=>{var u,c;if(n.length>0&&e.forEach(f=>{n.forEach(d=>{var h,p,m=(h=a[d.id])===null||h===void 0?void 0:h.filter(j=>Dj(o,j)),y=Jt(f,(p=t.dataKey)!==null&&p!==void 0?p:d.dataKey),b=a$(f,y,m);if(b.length>=2){var A=Math.min(...b),S=Math.max(...b);(u==null||A<u)&&(u=A),(c==null||S>c)&&(c=S)}var E=Q2(y);E!=null&&(u=u==null?E[0]:Math.min(u,E[0]),c=c==null?E[1]:Math.max(c,E[1]))})}),t?.dataKey!=null&&e.forEach(f=>{var d=Q2(Jt(f,t.dataKey));d!=null&&(u=u==null?d[0]:Math.min(u,d[0]),c=c==null?d[1]:Math.max(c,d[1]))}),cn(u)&&cn(c))return[u,c]},c$=X([O0,en,n$,j0,At],$j,{memoizeOptions:{resultEqualityCheck:Qf}});function f$(e){var{value:t}=e;if(xr(t)||t instanceof Date)return t}var d$=(e,t,n)=>{var a=e.map(f$).filter(o=>o!=null);return n&&(t.dataKey==null||t.allowDuplicatedCategory&&uO(a))?mT(0,e.length):t.allowDuplicatedCategory?a:Array.from(new Set(a))},Lj=e=>e.referenceElements.dots,Yo=(e,t,n)=>e.filter(a=>a.ifOverflow==="extendDomain").filter(a=>t==="xAxis"?a.xAxisId===n:a.yAxisId===n),h$=X([Lj,At,Zf],Yo),Bj=e=>e.referenceElements.areas,p$=X([Bj,At,Zf],Yo),Uj=e=>e.referenceElements.lines,g$=X([Uj,At,Zf],Yo),Ij=(e,t)=>{var n=Ho(e.map(a=>t==="xAxis"?a.x:a.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},m$=X(h$,At,Ij),qj=(e,t)=>{var n=Ho(e.flatMap(a=>[t==="xAxis"?a.x1:a.y1,t==="xAxis"?a.x2:a.y2]));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},v$=X([p$,At],qj),Hj=(e,t)=>{var n=Ho(e.map(a=>t==="xAxis"?a.x:a.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},y$=X(g$,At,Hj),b$=X(m$,y$,v$,(e,t,n)=>sf(e,n,t)),Yj=(e,t,n,a,o,u,c,f)=>{if(n!=null)return n;var d=c==="vertical"&&f==="xAxis"||c==="horizontal"&&f==="yAxis",h=d?sf(a,u,o):sf(u,o);return D9(t,h,e.allowDataOverflow)},x$=X([en,Rj,Nj,u$,c$,b$,rt,At],Yj,{memoizeOptions:{resultEqualityCheck:Qf}}),w$=[0,1],Gj=(e,t,n,a,o,u,c)=>{if(!((e==null||n==null||n.length===0)&&c===void 0)){var{dataKey:f,type:d}=e,h=Ia(t,u);return h&&f==null?mT(0,n.length):d==="category"?d$(a,e,h):o==="expand"?w$:c}},C0=X([en,rt,O0,Jf,Kf,At,x$],Gj),Xj=(e,t,n,a,o)=>{if(e!=null){var{scale:u,type:c}=e;if(u==="auto")return t==="radial"&&o==="radiusAxis"?"band":t==="radial"&&o==="angleAxis"?"linear":c==="category"&&a&&(a.indexOf("LineChart")>=0||a.indexOf("AreaChart")>=0||a.indexOf("ComposedChart")>=0&&!n)?"point":c==="category"?"band":"linear";if(typeof u=="string"){var f="scale".concat(Dv(u));return f in iu?f:"point"}}},Du=X([en,rt,Ej,v0,At],Xj);function S$(e){if(e!=null){if(e in iu)return iu[e]();var t="scale".concat(Dv(e));if(t in iu)return iu[t]()}}function M0(e,t,n,a){if(!(n==null||a==null)){if(typeof e.scale=="function")return e.scale.copy().domain(n).range(a);var o=S$(t);if(o!=null){var u=o.domain(n).range(a);return XP(u),u}}}var Kj=(e,t,n)=>{var a=T0(t);if(!(n!=="auto"&&n!=="linear")){if(t!=null&&t.tickCount&&Array.isArray(a)&&(a[0]==="auto"||a[1]==="auto")&&xi(e))return q9(e,t.tickCount,t.allowDecimals);if(t!=null&&t.tickCount&&t.type==="number"&&xi(e))return H9(e,t.tickCount,t.allowDecimals)}},k0=X([C0,ku,Du],Kj),Vj=(e,t,n,a)=>{if(a!=="angleAxis"&&e?.type==="number"&&xi(t)&&Array.isArray(n)&&n.length>0){var o=t[0],u=n[0],c=t[1],f=n[n.length-1];return[Math.min(o,u),Math.max(c,f)]}return t},E$=X([en,C0,k0,At],Vj),A$=X(Jf,en,(e,t)=>{if(!(!t||t.type!=="number")){var n=1/0,a=Array.from(Ho(e.map(f=>f.value))).sort((f,d)=>f-d);if(a.length<2)return 1/0;var o=a[a.length-1]-a[0];if(o===0)return 1/0;for(var u=0;u<a.length-1;u++){var c=a[u+1]-a[u];n=Math.min(n,c)}return n/o}}),Fj=X(A$,rt,Y9,It,(e,t,n,a)=>a,(e,t,n,a,o)=>{if(!cn(e))return 0;var u=t==="vertical"?a.height:a.width;if(o==="gap")return e*u/2;if(o==="no-gap"){var c=Ba(n,e*u),f=e*u/2;return f-c-(f-c)/u*c}return 0}),O$=(e,t)=>{var n=ia(e,t);return n==null||typeof n.padding!="string"?0:Fj(e,"xAxis",t,n.padding)},T$=(e,t)=>{var n=oa(e,t);return n==null||typeof n.padding!="string"?0:Fj(e,"yAxis",t,n.padding)},j$=X(ia,O$,(e,t)=>{var n,a;if(e==null)return{left:0,right:0};var{padding:o}=e;return typeof o=="string"?{left:t,right:t}:{left:((n=o.left)!==null&&n!==void 0?n:0)+t,right:((a=o.right)!==null&&a!==void 0?a:0)+t}}),C$=X(oa,T$,(e,t)=>{var n,a;if(e==null)return{top:0,bottom:0};var{padding:o}=e;return typeof o=="string"?{top:t,bottom:t}:{top:((n=o.top)!==null&&n!==void 0?n:0)+t,bottom:((a=o.bottom)!==null&&a!==void 0?a:0)+t}}),M$=X([It,j$,$f,Nf,(e,t,n)=>n],(e,t,n,a,o)=>{var{padding:u}=a;return o?[u.left,n.width-u.right]:[e.left+t.left,e.left+e.width-t.right]}),k$=X([It,rt,C$,$f,Nf,(e,t,n)=>n],(e,t,n,a,o,u)=>{var{padding:c}=o;return u?[a.height-c.bottom,c.top]:t==="horizontal"?[e.top+e.height-n.bottom,e.top+n.top]:[e.top+n.top,e.top+e.height-n.bottom]}),zu=(e,t,n,a)=>{var o;switch(t){case"xAxis":return M$(e,n,a);case"yAxis":return k$(e,n,a);case"zAxis":return(o=A0(e,n))===null||o===void 0?void 0:o.range;case"angleAxis":return gj(e);case"radiusAxis":return mj(e,n);default:return}},Zj=X([en,zu],Vf),Go=X([en,Du,E$,Zj],M0);X([_u,j0,At],s$);function Qj(e,t){return e.id<t.id?-1:e.id>t.id?1:0}var ed=(e,t)=>t,td=(e,t,n)=>n,_$=X(Pf,ed,td,(e,t,n)=>e.filter(a=>a.orientation===t).filter(a=>a.mirror===n).sort(Qj)),D$=X(Rf,ed,td,(e,t,n)=>e.filter(a=>a.orientation===t).filter(a=>a.mirror===n).sort(Qj)),Wj=(e,t)=>({width:e.width,height:t.height}),z$=(e,t)=>{var n=typeof t.width=="number"?t.width:Ou;return{width:n,height:e.height}},P$=X(It,ia,Wj),R$=(e,t,n)=>{switch(t){case"top":return e.top;case"bottom":return n-e.bottom;default:return 0}},N$=(e,t,n)=>{switch(t){case"left":return e.left;case"right":return n-e.right;default:return 0}},$$=X(ra,It,_$,ed,td,(e,t,n,a,o)=>{var u={},c;return n.forEach(f=>{var d=Wj(t,f);c==null&&(c=R$(t,a,e));var h=a==="top"&&!o||a==="bottom"&&o;u[f.id]=c-Number(h)*d.height,c+=(h?-1:1)*d.height}),u}),L$=X(na,It,D$,ed,td,(e,t,n,a,o)=>{var u={},c;return n.forEach(f=>{var d=z$(t,f);c==null&&(c=N$(t,a,e));var h=a==="left"&&!o||a==="right"&&o;u[f.id]=c-Number(h)*d.width,c+=(h?-1:1)*d.width}),u}),B$=(e,t)=>{var n=ia(e,t);if(n!=null)return $$(e,n.orientation,n.mirror)},U$=X([It,ia,B$,(e,t)=>t],(e,t,n,a)=>{if(t!=null){var o=n?.[a];return o==null?{x:e.left,y:0}:{x:e.left,y:o}}}),I$=(e,t)=>{var n=oa(e,t);if(n!=null)return L$(e,n.orientation,n.mirror)},q$=X([It,oa,I$,(e,t)=>t],(e,t,n,a)=>{if(t!=null){var o=n?.[a];return o==null?{x:0,y:e.top}:{x:o,y:e.top}}}),H$=X(It,oa,(e,t)=>{var n=typeof t.width=="number"?t.width:Ou;return{width:n,height:e.height}}),Jj=(e,t,n,a)=>{if(n!=null){var{allowDuplicatedCategory:o,type:u,dataKey:c}=n,f=Ia(e,a),d=t.map(h=>h.value);if(c&&f&&u==="category"&&o&&uO(d))return d}},_0=X([rt,Jf,en,At],Jj),eC=(e,t,n,a)=>{if(!(n==null||n.dataKey==null)){var{type:o,scale:u}=n,c=Ia(e,a);if(c&&(o==="number"||u!=="auto"))return t.map(f=>f.value)}},D0=X([rt,Jf,ku,At],eC),W2=X([rt,e$,Du,Go,_0,D0,zu,k0,At],(e,t,n,a,o,u,c,f,d)=>{if(t==null)return null;var h=Ia(e,d);return{angle:t.angle,interval:t.interval,minTickGap:t.minTickGap,orientation:t.orientation,tick:t.tick,tickCount:t.tickCount,tickFormatter:t.tickFormatter,ticks:t.ticks,type:t.type,unit:t.unit,axisType:d,categoricalDomain:u,duplicateDomain:o,isCategorical:h,niceTicks:f,range:c,realScaleType:n,scale:a}}),Y$=(e,t,n,a,o,u,c,f,d)=>{if(!(t==null||a==null)){var h=Ia(e,d),{type:p,ticks:m,tickCount:y}=t,b=n==="scaleBand"&&typeof a.bandwidth=="function"?a.bandwidth()/2:2,A=p==="category"&&a.bandwidth?a.bandwidth()/b:0;A=d==="angleAxis"&&u!=null&&u.length>=2?Un(u[0]-u[1])*2*A:A;var S=m||o;if(S){var E=S.map((j,M)=>{var k=c?c.indexOf(j):j;return{index:M,coordinate:a(k)+A,value:j,offset:A}});return E.filter(j=>!ir(j.coordinate))}return h&&f?f.map((j,M)=>({coordinate:a(j)+A,value:j,index:M,offset:A})):a.ticks?a.ticks(y).map(j=>({coordinate:a(j)+A,value:j,offset:A})):a.domain().map((j,M)=>({coordinate:a(j)+A,value:c?c[j]:j,index:M,offset:A}))}},tC=X([rt,ku,Du,Go,k0,zu,_0,D0,At],Y$),G$=(e,t,n,a,o,u,c)=>{if(!(t==null||n==null||a==null||a[0]===a[1])){var f=Ia(e,c),{tickCount:d}=t,h=0;return h=c==="angleAxis"&&a?.length>=2?Un(a[0]-a[1])*2*h:h,f&&u?u.map((p,m)=>({coordinate:n(p)+h,value:p,index:m,offset:h})):n.ticks?n.ticks(d).map(p=>({coordinate:n(p)+h,value:p,offset:h})):n.domain().map((p,m)=>({coordinate:n(p)+h,value:o?o[p]:p,index:m,offset:h}))}},nC=X([rt,ku,Go,zu,_0,D0,At],G$),rC=X(en,Go,(e,t)=>{if(!(e==null||t==null))return uf(uf({},e),{},{scale:t})}),X$=X([en,Du,C0,Zj],M0);X((e,t,n)=>A0(e,n),X$,(e,t)=>{if(!(e==null||t==null))return uf(uf({},e),{},{scale:t})});var K$=X([rt,Pf,Rf],(e,t,n)=>{switch(e){case"horizontal":return t.some(a=>a.reversed)?"right-to-left":"left-to-right";case"vertical":return n.some(a=>a.reversed)?"bottom-to-top":"top-to-bottom";case"centric":case"radial":return"left-to-right";default:return}}),aC=e=>e.options.defaultTooltipEventType,iC=e=>e.options.validateTooltipEventTypes;function oC(e,t,n){if(e==null)return t;var a=e?"axis":"item";return n==null?t:n.includes(a)?a:t}function z0(e,t){var n=aC(e),a=iC(e);return oC(t,n,a)}function V$(e){return me(t=>z0(t,e))}var lC=(e,t)=>{var n,a=Number(t);if(!(ir(a)||t==null))return a>=0?e==null||(n=e[a])===null||n===void 0?void 0:n.value:void 0},F$=e=>e.tooltip.settings,Ra={active:!1,index:null,dataKey:void 0,coordinate:void 0},Z$={itemInteraction:{click:Ra,hover:Ra},axisInteraction:{click:Ra,hover:Ra},keyboardInteraction:Ra,syncInteraction:{active:!1,index:null,dataKey:void 0,label:void 0,coordinate:void 0,sourceViewBox:void 0},tooltipItemPayloads:[],settings:{shared:void 0,trigger:"hover",axisId:0,active:!1,defaultIndex:void 0}},uC=On({name:"tooltip",initialState:Z$,reducers:{addTooltipEntrySettings:{reducer(e,t){e.tooltipItemPayloads.push(t.payload)},prepare:Qt()},removeTooltipEntrySettings:{reducer(e,t){var n=Kr(e).tooltipItemPayloads.indexOf(t.payload);n>-1&&e.tooltipItemPayloads.splice(n,1)},prepare:Qt()},setTooltipSettingsState(e,t){e.settings=t.payload},setActiveMouseOverItemIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.itemInteraction.hover.active=!0,e.itemInteraction.hover.index=t.payload.activeIndex,e.itemInteraction.hover.dataKey=t.payload.activeDataKey,e.itemInteraction.hover.coordinate=t.payload.activeCoordinate},mouseLeaveChart(e){e.itemInteraction.hover.active=!1,e.axisInteraction.hover.active=!1},mouseLeaveItem(e){e.itemInteraction.hover.active=!1},setActiveClickItemIndex(e,t){e.syncInteraction.active=!1,e.itemInteraction.click.active=!0,e.keyboardInteraction.active=!1,e.itemInteraction.click.index=t.payload.activeIndex,e.itemInteraction.click.dataKey=t.payload.activeDataKey,e.itemInteraction.click.coordinate=t.payload.activeCoordinate},setMouseOverAxisIndex(e,t){e.syncInteraction.active=!1,e.axisInteraction.hover.active=!0,e.keyboardInteraction.active=!1,e.axisInteraction.hover.index=t.payload.activeIndex,e.axisInteraction.hover.dataKey=t.payload.activeDataKey,e.axisInteraction.hover.coordinate=t.payload.activeCoordinate},setMouseClickAxisIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.axisInteraction.click.active=!0,e.axisInteraction.click.index=t.payload.activeIndex,e.axisInteraction.click.dataKey=t.payload.activeDataKey,e.axisInteraction.click.coordinate=t.payload.activeCoordinate},setSyncInteraction(e,t){e.syncInteraction=t.payload},setKeyboardInteraction(e,t){e.keyboardInteraction.active=t.payload.active,e.keyboardInteraction.index=t.payload.activeIndex,e.keyboardInteraction.coordinate=t.payload.activeCoordinate,e.keyboardInteraction.dataKey=t.payload.activeDataKey}}}),{addTooltipEntrySettings:Q$,removeTooltipEntrySettings:W$,setTooltipSettingsState:J$,setActiveMouseOverItemIndex:eL,mouseLeaveItem:qX,mouseLeaveChart:sC,setActiveClickItemIndex:HX,setMouseOverAxisIndex:cC,setMouseClickAxisIndex:tL,setSyncInteraction:Gm,setKeyboardInteraction:Xm}=uC.actions,nL=uC.reducer;function J2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function mc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?J2(Object(n),!0).forEach(function(a){rL(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):J2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function rL(e,t,n){return(t=aL(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function aL(e){var t=iL(e,"string");return typeof t=="symbol"?t:t+""}function iL(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function oL(e,t,n){return t==="axis"?n==="click"?e.axisInteraction.click:e.axisInteraction.hover:n==="click"?e.itemInteraction.click:e.itemInteraction.hover}function lL(e){return e.index!=null}var fC=(e,t,n,a)=>{if(t==null)return Ra;var o=oL(e,t,n);if(o==null)return Ra;if(o.active)return o;if(e.keyboardInteraction.active)return e.keyboardInteraction;if(e.syncInteraction.active&&e.syncInteraction.index!=null)return e.syncInteraction;var u=e.settings.active===!0;if(lL(o)){if(u)return mc(mc({},o),{},{active:!0})}else if(a!=null)return{active:!0,coordinate:void 0,dataKey:void 0,index:a};return mc(mc({},Ra),{},{coordinate:o.coordinate})},P0=(e,t)=>{var n=e?.index;if(n==null)return null;var a=Number(n);if(!cn(a))return n;var o=0,u=1/0;return t.length>0&&(u=t.length-1),String(Math.max(o,Math.min(a,u)))},dC=(e,t,n,a,o,u,c,f)=>{if(!(u==null||f==null)){var d=c[0],h=d==null?void 0:f(d.positions,u);if(h!=null)return h;var p=o?.[Number(u)];if(p)switch(n){case"horizontal":return{x:p.coordinate,y:(a.top+t)/2};default:return{x:(a.left+e)/2,y:p.coordinate}}}},hC=(e,t,n,a)=>{if(t==="axis")return e.tooltipItemPayloads;if(e.tooltipItemPayloads.length===0)return[];var o;return n==="hover"?o=e.itemInteraction.hover.dataKey:o=e.itemInteraction.click.dataKey,o==null&&a!=null?[e.tooltipItemPayloads[0]]:e.tooltipItemPayloads.filter(u=>{var c;return((c=u.settings)===null||c===void 0?void 0:c.dataKey)===o})},Pu=e=>e.options.tooltipPayloadSearcher,Xo=e=>e.tooltip;function eE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function tE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?eE(Object(n),!0).forEach(function(a){uL(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):eE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function uL(e,t,n){return(t=sL(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function sL(e){var t=cL(e,"string");return typeof t=="symbol"?t:t+""}function cL(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function fL(e,t){return e??t}var pC=(e,t,n,a,o,u,c)=>{if(!(t==null||u==null)){var{chartData:f,computedData:d,dataStartIndex:h,dataEndIndex:p}=n,m=[];return e.reduce((y,b)=>{var A,{dataDefinedOnItem:S,settings:E}=b,j=fL(S,f),M=Array.isArray(j)?VO(j,h,p):j,k=(A=E?.dataKey)!==null&&A!==void 0?A:a,R=E?.nameKey,D;if(a&&Array.isArray(M)&&!Array.isArray(M[0])&&c==="axis"?D=sO(M,a,o):D=u(M,t,d,R),Array.isArray(D))D.forEach(B=>{var Y=tE(tE({},E),{},{name:B.name,unit:B.unit,color:void 0,fill:void 0});y.push(zS({tooltipEntrySettings:Y,dataKey:B.dataKey,payload:B.payload,value:Jt(B.payload,B.dataKey),name:B.name}))});else{var $;y.push(zS({tooltipEntrySettings:E,dataKey:k,payload:D,value:Jt(D,k),name:($=Jt(D,R))!==null&&$!==void 0?$:E?.name}))}return y},m)}},R0=X([Tt,rt,Ej,v0,Ot],Xj),dL=X([e=>e.graphicalItems.cartesianItems,e=>e.graphicalItems.polarItems],(e,t)=>[...e,...t]),hL=X([Ot,qo],Aj),Ru=X([dL,Tt,hL],Tj,{memoizeOptions:{resultEqualityCheck:Wf}}),pL=X([Ru],e=>e.filter(E0)),gL=X([Ru],Mj,{memoizeOptions:{resultEqualityCheck:Wf}}),Ko=X([gL,Ya],kj),mL=X([pL,Ya,Tt],xj),N0=X([Ko,Tt,Ru],_j),gC=X([Tt],T0),vL=X([Tt],e=>e.allowDataOverflow),mC=X([gC,vL],QT),yL=X([Ru],e=>e.filter(E0)),bL=X([mL,yL,Kf],zj),xL=X([bL,Ya,Ot,mC],Pj),wL=X([Ru],Cj),SL=X([Ko,Tt,wL,j0,Ot],$j,{memoizeOptions:{resultEqualityCheck:Qf}}),EL=X([Lj,Ot,qo],Yo),AL=X([EL,Ot],Ij),OL=X([Bj,Ot,qo],Yo),TL=X([OL,Ot],qj),jL=X([Uj,Ot,qo],Yo),CL=X([jL,Ot],Hj),ML=X([AL,CL,TL],sf),kL=X([Tt,gC,mC,xL,SL,ML,rt,Ot],Yj),vC=X([Tt,rt,Ko,N0,Kf,Ot,kL],Gj),_L=X([vC,Tt,R0],Kj),DL=X([Tt,vC,_L,Ot],Vj),yC=e=>{var t=Ot(e),n=qo(e),a=!1;return zu(e,t,n,a)},bC=X([Tt,yC],Vf),xC=X([Tt,R0,DL,bC],M0),zL=X([rt,N0,Tt,Ot],Jj),PL=X([rt,N0,Tt,Ot],eC),RL=(e,t,n,a,o,u,c,f)=>{if(t){var{type:d}=t,h=Ia(e,f);if(a){var p=n==="scaleBand"&&a.bandwidth?a.bandwidth()/2:2,m=d==="category"&&a.bandwidth?a.bandwidth()/p:0;return m=f==="angleAxis"&&o!=null&&o?.length>=2?Un(o[0]-o[1])*2*m:m,h&&c?c.map((y,b)=>({coordinate:a(y)+m,value:y,index:b,offset:m})):a.domain().map((y,b)=>({coordinate:a(y)+m,value:u?u[y]:y,index:b,offset:m}))}}},la=X([rt,Tt,R0,xC,yC,zL,PL,Ot],RL),$0=X([aC,iC,F$],(e,t,n)=>oC(n.shared,e,t)),wC=e=>e.tooltip.settings.trigger,L0=e=>e.tooltip.settings.defaultIndex,nd=X([Xo,$0,wC,L0],fC),bu=X([nd,Ko],P0),SC=X([la,bu],lC),NL=X([nd],e=>{if(e)return e.dataKey}),EC=X([Xo,$0,wC,L0],hC),$L=X([na,ra,rt,It,la,L0,EC,Pu],dC),LL=X([nd,$L],(e,t)=>e!=null&&e.coordinate?e.coordinate:t),BL=X([nd],e=>e.active),UL=X([EC,bu,Ya,bj,SC,Pu,$0],pC),IL=X([UL],e=>{if(e!=null){var t=e.map(n=>n.payload).filter(n=>n!=null);return Array.from(new Set(t))}});function nE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function rE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?nE(Object(n),!0).forEach(function(a){qL(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):nE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function qL(e,t,n){return(t=HL(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function HL(e){var t=YL(e,"string");return typeof t=="symbol"?t:t+""}function YL(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var GL=()=>me(Tt),XL=()=>{var e=GL(),t=me(la),n=me(xC);return jm(rE(rE({},e),{},{scale:n}),t)},KL=()=>me(v0),B0=(e,t)=>t,AC=(e,t,n)=>n,U0=(e,t,n,a)=>a,VL=X(la,e=>Mf(e,t=>t.coordinate)),I0=X([Xo,B0,AC,U0],fC),OC=X([I0,Ko],P0),FL=(e,t,n)=>{if(t!=null){var a=Xo(e);return t==="axis"?n==="hover"?a.axisInteraction.hover.dataKey:a.axisInteraction.click.dataKey:n==="hover"?a.itemInteraction.hover.dataKey:a.itemInteraction.click.dataKey}},TC=X([Xo,B0,AC,U0],hC),cf=X([na,ra,rt,It,la,U0,TC,Pu],dC),ZL=X([I0,cf],(e,t)=>{var n;return(n=e.coordinate)!==null&&n!==void 0?n:t}),jC=X(la,OC,lC),QL=X([TC,OC,Ya,bj,jC,Pu,B0],pC),WL=X([I0],e=>({isActive:e.active,activeIndex:e.index})),JL=(e,t,n,a,o,u,c,f)=>{if(!(!e||!t||!a||!o||!u)){var d=eR(e.chartX,e.chartY,t,n,f);if(d){var h=nR(d,t),p=YP(h,c,u,a,o),m=tR(t,u,p,d);return{activeIndex:String(p),activeCoordinate:m}}}};function Km(){return Km=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Km.apply(null,arguments)}function aE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function vc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?aE(Object(n),!0).forEach(function(a){eB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):aE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function eB(e,t,n){return(t=tB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function tB(e){var t=nB(e,"string");return typeof t=="symbol"?t:t+""}function nB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function rB(e){var{coordinate:t,payload:n,index:a,offset:o,tooltipAxisBandSize:u,layout:c,cursor:f,tooltipEventType:d,chartName:h}=e,p=t,m=n,y=a;if(!f||!p||h!=="ScatterChart"&&d!=="axis")return null;var b,A;if(h==="ScatterChart")b=p,A=cN;else if(h==="BarChart")b=fN(c,p,o,u),A=XN;else if(c==="radial"){var{cx:S,cy:E,radius:j,startAngle:M,endAngle:k}=pT(p);b={cx:S,cy:E,startAngle:M,endAngle:k,innerRadius:j,outerRadius:j},A=ZN}else b={points:QN(c,p,o)},A=uT;var R=typeof f=="object"&&"className"in f?f.className:void 0,D=vc(vc(vc(vc({stroke:"#ccc",pointerEvents:"none"},o),b),Of(f)),{},{payload:m,payloadIndex:y,className:nt("recharts-tooltip-cursor",R)});return x.isValidElement(f)?x.cloneElement(f,D):x.createElement(A,D)}function aB(e){var t=XL(),n=rT(),a=Yv(),o=KL();return x.createElement(rB,Km({},e,{coordinate:e.coordinate,index:e.index,payload:e.payload,offset:n,layout:a,tooltipAxisBandSize:t,chartName:o}))}var CC=x.createContext(null),iB=()=>x.useContext(CC),Xg={exports:{}},iE;function oB(){return iE||(iE=1,(function(e){var t=Object.prototype.hasOwnProperty,n="~";function a(){}Object.create&&(a.prototype=Object.create(null),new a().__proto__||(n=!1));function o(d,h,p){this.fn=d,this.context=h,this.once=p||!1}function u(d,h,p,m,y){if(typeof p!="function")throw new TypeError("The listener must be a function");var b=new o(p,m||d,y),A=n?n+h:h;return d._events[A]?d._events[A].fn?d._events[A]=[d._events[A],b]:d._events[A].push(b):(d._events[A]=b,d._eventsCount++),d}function c(d,h){--d._eventsCount===0?d._events=new a:delete d._events[h]}function f(){this._events=new a,this._eventsCount=0}f.prototype.eventNames=function(){var h=[],p,m;if(this._eventsCount===0)return h;for(m in p=this._events)t.call(p,m)&&h.push(n?m.slice(1):m);return Object.getOwnPropertySymbols?h.concat(Object.getOwnPropertySymbols(p)):h},f.prototype.listeners=function(h){var p=n?n+h:h,m=this._events[p];if(!m)return[];if(m.fn)return[m.fn];for(var y=0,b=m.length,A=new Array(b);y<b;y++)A[y]=m[y].fn;return A},f.prototype.listenerCount=function(h){var p=n?n+h:h,m=this._events[p];return m?m.fn?1:m.length:0},f.prototype.emit=function(h,p,m,y,b,A){var S=n?n+h:h;if(!this._events[S])return!1;var E=this._events[S],j=arguments.length,M,k;if(E.fn){switch(E.once&&this.removeListener(h,E.fn,void 0,!0),j){case 1:return E.fn.call(E.context),!0;case 2:return E.fn.call(E.context,p),!0;case 3:return E.fn.call(E.context,p,m),!0;case 4:return E.fn.call(E.context,p,m,y),!0;case 5:return E.fn.call(E.context,p,m,y,b),!0;case 6:return E.fn.call(E.context,p,m,y,b,A),!0}for(k=1,M=new Array(j-1);k<j;k++)M[k-1]=arguments[k];E.fn.apply(E.context,M)}else{var R=E.length,D;for(k=0;k<R;k++)switch(E[k].once&&this.removeListener(h,E[k].fn,void 0,!0),j){case 1:E[k].fn.call(E[k].context);break;case 2:E[k].fn.call(E[k].context,p);break;case 3:E[k].fn.call(E[k].context,p,m);break;case 4:E[k].fn.call(E[k].context,p,m,y);break;default:if(!M)for(D=1,M=new Array(j-1);D<j;D++)M[D-1]=arguments[D];E[k].fn.apply(E[k].context,M)}}return!0},f.prototype.on=function(h,p,m){return u(this,h,p,m,!1)},f.prototype.once=function(h,p,m){return u(this,h,p,m,!0)},f.prototype.removeListener=function(h,p,m,y){var b=n?n+h:h;if(!this._events[b])return this;if(!p)return c(this,b),this;var A=this._events[b];if(A.fn)A.fn===p&&(!y||A.once)&&(!m||A.context===m)&&c(this,b);else{for(var S=0,E=[],j=A.length;S<j;S++)(A[S].fn!==p||y&&!A[S].once||m&&A[S].context!==m)&&E.push(A[S]);E.length?this._events[b]=E.length===1?E[0]:E:c(this,b)}return this},f.prototype.removeAllListeners=function(h){var p;return h?(p=n?n+h:h,this._events[p]&&c(this,p)):(this._events=new a,this._eventsCount=0),this},f.prototype.off=f.prototype.removeListener,f.prototype.addListener=f.prototype.on,f.prefixed=n,f.EventEmitter=f,e.exports=f})(Xg)),Xg.exports}var lB=oB();const uB=Oi(lB);var xu=new uB,Vm="recharts.syncEvent.tooltip",oE="recharts.syncEvent.brush";function sB(e,t){if(t){var n=Number.parseInt(t,10);if(!ir(n))return e?.[n]}}var cB={chartName:"",tooltipPayloadSearcher:void 0,eventEmitter:void 0,defaultTooltipEventType:"axis"},MC=On({name:"options",initialState:cB,reducers:{createEventEmitter:e=>{e.eventEmitter==null&&(e.eventEmitter=Symbol("rechartsEventEmitter"))}}}),fB=MC.reducer,{createEventEmitter:dB}=MC.actions;function hB(e){return e.tooltip.syncInteraction}var pB={chartData:void 0,computedData:void 0,dataStartIndex:0,dataEndIndex:0},kC=On({name:"chartData",initialState:pB,reducers:{setChartData(e,t){if(e.chartData=t.payload,t.payload==null){e.dataStartIndex=0,e.dataEndIndex=0;return}t.payload.length>0&&e.dataEndIndex!==t.payload.length-1&&(e.dataEndIndex=t.payload.length-1)},setComputedData(e,t){e.computedData=t.payload},setDataStartEndIndexes(e,t){var{startIndex:n,endIndex:a}=t.payload;n!=null&&(e.dataStartIndex=n),a!=null&&(e.dataEndIndex=a)}}}),{setChartData:lE,setDataStartEndIndexes:gB,setComputedData:YX}=kC.actions,mB=kC.reducer,vB=["x","y"];function uE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function xo(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?uE(Object(n),!0).forEach(function(a){yB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):uE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function yB(e,t,n){return(t=bB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function bB(e){var t=xB(e,"string");return typeof t=="symbol"?t:t+""}function xB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function wB(e,t){if(e==null)return{};var n,a,o=SB(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function SB(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var _C=()=>{};function EB(){var e=me(y0),t=me(b0),n=Kt(),a=me(dj),o=me(la),u=Yv(),c=Lf(),f=me(d=>d.rootProps.className);x.useEffect(()=>{if(e==null)return _C;var d=(h,p,m)=>{if(t!==m&&e===h){if(a==="index"){var y;if(c&&p!==null&&p!==void 0&&(y=p.payload)!==null&&y!==void 0&&y.coordinate&&p.payload.sourceViewBox){var b=p.payload.coordinate,{x:A,y:S}=b,E=wB(b,vB),{x:j,y:M,width:k,height:R}=p.payload.sourceViewBox,D=xo(xo({},E),{},{x:c.x+(k?(A-j)/k:0)*c.width,y:c.y+(R?(S-M)/R:0)*c.height});n(xo(xo({},p),{},{payload:xo(xo({},p.payload),{},{coordinate:D})}))}else n(p);return}if(o!=null){var $;if(typeof a=="function"){var B={activeTooltipIndex:p.payload.index==null?void 0:Number(p.payload.index),isTooltipActive:p.payload.active,activeIndex:p.payload.index==null?void 0:Number(p.payload.index),activeLabel:p.payload.label,activeDataKey:p.payload.dataKey,activeCoordinate:p.payload.coordinate},Y=a(o,B);$=o[Y]}else a==="value"&&($=o.find(L=>String(L.value)===p.payload.label));var{coordinate:F}=p.payload;if($==null||p.payload.active===!1||F==null||c==null){n(Gm({active:!1,coordinate:void 0,dataKey:void 0,index:null,label:void 0,sourceViewBox:void 0}));return}var{x:ie,y:Q}=F,re=Math.min(ie,c.x+c.width),se=Math.min(Q,c.y+c.height),ge={x:u==="horizontal"?$.coordinate:re,y:u==="horizontal"?se:$.coordinate},ve=Gm({active:p.payload.active,coordinate:ge,dataKey:p.payload.dataKey,index:String($.index),label:p.payload.label,sourceViewBox:p.payload.sourceViewBox});n(ve)}}};return xu.on(Vm,d),()=>{xu.off(Vm,d)}},[f,n,t,e,a,o,u,c])}function AB(){var e=me(y0),t=me(b0),n=Kt();x.useEffect(()=>{if(e==null)return _C;var a=(o,u,c)=>{t!==c&&e===o&&n(gB(u))};return xu.on(oE,a),()=>{xu.off(oE,a)}},[n,t,e])}function OB(){var e=Kt();x.useEffect(()=>{e(dB())},[e]),EB(),AB()}function TB(e,t,n,a,o,u){var c=me(b=>FL(b,e,t)),f=me(b0),d=me(y0),h=me(dj),p=me(hB),m=p?.active,y=Lf();x.useEffect(()=>{if(!m&&d!=null&&f!=null){var b=Gm({active:u,coordinate:n,dataKey:c,index:o,label:typeof a=="number"?String(a):a,sourceViewBox:y});xu.emit(Vm,d,b,f)}},[m,n,c,o,a,f,d,h,u,y])}function sE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function cE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?sE(Object(n),!0).forEach(function(a){jB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):sE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function jB(e,t,n){return(t=CB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function CB(e){var t=MB(e,"string");return typeof t=="symbol"?t:t+""}function MB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function kB(e){return e.dataKey}function _B(e,t){return x.isValidElement(e)?x.cloneElement(e,t):typeof e=="function"?x.createElement(e,t):x.createElement(qR,t)}var fE=[],DB={allowEscapeViewBox:{x:!1,y:!1},animationDuration:400,animationEasing:"ease",axisId:0,contentStyle:{},cursor:!0,filterNull:!0,isAnimationActive:!Lo.isSsr,itemSorter:"name",itemStyle:{},labelStyle:{},offset:10,reverseDirection:{x:!1,y:!1},separator:" : ",trigger:"hover",useTranslate3d:!1,wrapperStyle:{}};function zB(e){var t=Gn(e,DB),{active:n,allowEscapeViewBox:a,animationDuration:o,animationEasing:u,content:c,filterNull:f,isAnimationActive:d,offset:h,payloadUniqBy:p,position:m,reverseDirection:y,useTranslate3d:b,wrapperStyle:A,cursor:S,shared:E,trigger:j,defaultIndex:M,portal:k,axisId:R}=t,D=Kt(),$=typeof M=="number"?String(M):M;x.useEffect(()=>{D(J$({shared:E,trigger:j,axisId:R,active:n,defaultIndex:$}))},[D,E,j,R,n,$]);var B=Lf(),Y=lT(),F=V$(E),{activeIndex:ie,isActive:Q}=me(Ie=>WL(Ie,F,j,$)),re=me(Ie=>QL(Ie,F,j,$)),se=me(Ie=>jC(Ie,F,j,$)),ge=me(Ie=>ZL(Ie,F,j,$)),ve=re,L=iB(),K=n??Q,[le,ue]=R8([ve,K]),Ae=F==="axis"?se:void 0;TB(F,j,ge,Ae,ie,K);var Re=k??L;if(Re==null)return null;var Ce=ve??fE;K||(Ce=fE),f&&Ce.length&&(Ce=l8(ve.filter(Ie=>Ie.value!=null&&(Ie.hide!==!0||t.includeHidden)),p,kB));var Te=Ce.length>0,Ge=x.createElement(FR,{allowEscapeViewBox:a,animationDuration:o,animationEasing:u,isAnimationActive:d,active:K,coordinate:ge,hasPayload:Te,offset:h,position:m,reverseDirection:y,useTranslate3d:b,viewBox:B,wrapperStyle:A,lastBoundingBox:le,innerRef:ue,hasPortalFromProps:!!k},_B(c,cE(cE({},t),{},{payload:Ce,label:Ae,active:K,coordinate:ge,accessibilityLayer:Y})));return x.createElement(x.Fragment,null,P4.createPortal(Ge,Re),K&&x.createElement(aB,{cursor:S,tooltipEventType:F,coordinate:ge,payload:ve,index:ie}))}function PB(e,t,n){return(t=RB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function RB(e){var t=NB(e,"string");return typeof t=="symbol"?t:t+""}function NB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class $B{constructor(t){PB(this,"cache",new Map),this.maxSize=t}get(t){var n=this.cache.get(t);return n!==void 0&&(this.cache.delete(t),this.cache.set(t,n)),n}set(t,n){if(this.cache.has(t))this.cache.delete(t);else if(this.cache.size>=this.maxSize){var a=this.cache.keys().next().value;this.cache.delete(a)}this.cache.set(t,n)}clear(){this.cache.clear()}size(){return this.cache.size}}function dE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function LB(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?dE(Object(n),!0).forEach(function(a){BB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):dE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function BB(e,t,n){return(t=UB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function UB(e){var t=IB(e,"string");return typeof t=="symbol"?t:t+""}function IB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var qB={cacheSize:2e3,enableCache:!0},DC=LB({},qB),hE=new $B(DC.cacheSize),HB={position:"absolute",top:"-20000px",left:0,padding:0,margin:0,border:"none",whiteSpace:"pre"},pE="recharts_measurement_span";function YB(e,t){var n=t.fontSize||"",a=t.fontFamily||"",o=t.fontWeight||"",u=t.fontStyle||"",c=t.letterSpacing||"",f=t.textTransform||"";return"".concat(e,"|").concat(n,"|").concat(a,"|").concat(o,"|").concat(u,"|").concat(c,"|").concat(f)}var gE=(e,t)=>{try{var n=document.getElementById(pE);n||(n=document.createElement("span"),n.setAttribute("id",pE),n.setAttribute("aria-hidden","true"),document.body.appendChild(n)),Object.assign(n.style,HB,t),n.textContent="".concat(e);var a=n.getBoundingClientRect();return{width:a.width,height:a.height}}catch{return{width:0,height:0}}},uu=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t==null||Lo.isSsr)return{width:0,height:0};if(!DC.enableCache)return gE(t,n);var a=YB(t,n),o=hE.get(a);if(o)return o;var u=gE(t,n);return hE.set(a,u),u},mE=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,vE=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,GB=/^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,XB=/(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,zC={cm:96/2.54,mm:96/25.4,pt:96/72,pc:96/6,in:96,Q:96/(2.54*40),px:1},KB=Object.keys(zC),So="NaN";function VB(e,t){return e*zC[t]}class un{static parse(t){var n,[,a,o]=(n=XB.exec(t))!==null&&n!==void 0?n:[];return new un(parseFloat(a),o??"")}constructor(t,n){this.num=t,this.unit=n,this.num=t,this.unit=n,ir(t)&&(this.unit=""),n!==""&&!GB.test(n)&&(this.num=NaN,this.unit=""),KB.includes(n)&&(this.num=VB(t,n),this.unit="px")}add(t){return this.unit!==t.unit?new un(NaN,""):new un(this.num+t.num,this.unit)}subtract(t){return this.unit!==t.unit?new un(NaN,""):new un(this.num-t.num,this.unit)}multiply(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new un(NaN,""):new un(this.num*t.num,this.unit||t.unit)}divide(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new un(NaN,""):new un(this.num/t.num,this.unit||t.unit)}toString(){return"".concat(this.num).concat(this.unit)}isNaN(){return ir(this.num)}}function PC(e){if(e.includes(So))return So;for(var t=e;t.includes("*")||t.includes("/");){var n,[,a,o,u]=(n=mE.exec(t))!==null&&n!==void 0?n:[],c=un.parse(a??""),f=un.parse(u??""),d=o==="*"?c.multiply(f):c.divide(f);if(d.isNaN())return So;t=t.replace(mE,d.toString())}for(;t.includes("+")||/.-\d+(?:\.\d+)?/.test(t);){var h,[,p,m,y]=(h=vE.exec(t))!==null&&h!==void 0?h:[],b=un.parse(p??""),A=un.parse(y??""),S=m==="+"?b.add(A):b.subtract(A);if(S.isNaN())return So;t=t.replace(vE,S.toString())}return t}var yE=/\(([^()]*)\)/;function FB(e){for(var t=e,n;(n=yE.exec(t))!=null;){var[,a]=n;t=t.replace(yE,PC(a))}return t}function ZB(e){var t=e.replace(/\s+/g,"");return t=FB(t),t=PC(t),t}function QB(e){try{return ZB(e)}catch{return So}}function Kg(e){var t=QB(e.slice(5,-1));return t===So?"":t}var WB=["x","y","lineHeight","capHeight","scaleToFit","textAnchor","verticalAnchor","fill"],JB=["dx","dy","angle","className","breakAll"];function Fm(){return Fm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Fm.apply(null,arguments)}function bE(e,t){if(e==null)return{};var n,a,o=eU(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function eU(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var RC=/[ \f\n\r\t\v\u2028\u2029]+/,NC=e=>{var{children:t,breakAll:n,style:a}=e;try{var o=[];Dt(t)||(n?o=t.toString().split(""):o=t.toString().split(RC));var u=o.map(f=>({word:f,width:uu(f,a).width})),c=n?0:uu(" ",a).width;return{wordsWithComputedWidth:u,spaceWidth:c}}catch{return null}},tU=(e,t,n,a,o)=>{var{maxLines:u,children:c,style:f,breakAll:d}=e,h=we(u),p=c,m=function(){var Q=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];return Q.reduce((re,se)=>{var{word:ge,width:ve}=se,L=re[re.length-1];if(L&&(a==null||o||L.width+ve+n<Number(a)))L.words.push(ge),L.width+=ve+n;else{var K={words:[ge],width:ve};re.push(K)}return re},[])},y=m(t),b=ie=>ie.reduce((Q,re)=>Q.width>re.width?Q:re);if(!h||o)return y;var A=y.length>u||b(y).width>Number(a);if(!A)return y;for(var S="…",E=ie=>{var Q=p.slice(0,ie),re=NC({breakAll:d,style:f,children:Q+S}).wordsWithComputedWidth,se=m(re),ge=se.length>u||b(se).width>Number(a);return[ge,se]},j=0,M=p.length-1,k=0,R;j<=M&&k<=p.length-1;){var D=Math.floor((j+M)/2),$=D-1,[B,Y]=E($),[F]=E(D);if(!B&&!F&&(j=D+1),B&&F&&(M=D-1),!B&&F){R=Y;break}k++}return R||y},xE=e=>{var t=Dt(e)?[]:e.toString().split(RC);return[{words:t}]},nU=e=>{var{width:t,scaleToFit:n,children:a,style:o,breakAll:u,maxLines:c}=e;if((t||n)&&!Lo.isSsr){var f,d,h=NC({breakAll:u,children:a,style:o});if(h){var{wordsWithComputedWidth:p,spaceWidth:m}=h;f=p,d=m}else return xE(a);return tU({breakAll:u,children:a,maxLines:c,style:o},f,d,t,n)}return xE(a)},wE="#808080",q0=x.forwardRef((e,t)=>{var{x:n=0,y:a=0,lineHeight:o="1em",capHeight:u="0.71em",scaleToFit:c=!1,textAnchor:f="start",verticalAnchor:d="end",fill:h=wE}=e,p=bE(e,WB),m=x.useMemo(()=>nU({breakAll:p.breakAll,children:p.children,maxLines:p.maxLines,scaleToFit:c,style:p.style,width:p.width}),[p.breakAll,p.children,p.maxLines,c,p.style,p.width]),{dx:y,dy:b,angle:A,className:S,breakAll:E}=p,j=bE(p,JB);if(!xr(n)||!xr(a)||m.length===0)return null;var M=n+(we(y)?y:0),k=a+(we(b)?b:0),R;switch(d){case"start":R=Kg("calc(".concat(u,")"));break;case"middle":R=Kg("calc(".concat((m.length-1)/2," * -").concat(o," + (").concat(u," / 2))"));break;default:R=Kg("calc(".concat(m.length-1," * -").concat(o,")"));break}var D=[];if(c){var $=m[0].width,{width:B}=p;D.push("scale(".concat(we(B)?B/$:1,")"))}return A&&D.push("rotate(".concat(A,", ").concat(M,", ").concat(k,")")),D.length&&(j.transform=D.join(" ")),x.createElement("text",Fm({},qn(j),{ref:t,x:M,y:k,className:nt("recharts-text",S),textAnchor:f,fill:h.includes("url")?wE:h}),m.map((Y,F)=>{var ie=Y.words.join(E?"":" ");return x.createElement("tspan",{x:M,dy:F===0?R:o,key:"".concat(ie,"-").concat(F)},ie)}))});q0.displayName="Text";var rU=["labelRef"];function aU(e,t){if(e==null)return{};var n,a,o=iU(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function iU(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function SE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function mt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?SE(Object(n),!0).forEach(function(a){oU(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):SE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function oU(e,t,n){return(t=lU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function lU(e){var t=uU(e,"string");return typeof t=="symbol"?t:t+""}function uU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function qr(){return qr=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},qr.apply(null,arguments)}var $C=x.createContext(null),sU=e=>{var{x:t,y:n,width:a,height:o,children:u}=e,c=x.useMemo(()=>({x:t,y:n,width:a,height:o}),[t,n,a,o]);return x.createElement($C.Provider,{value:c},u)},LC=()=>{var e=x.useContext($C),t=Lf();return e||t},cU=x.createContext(null),fU=()=>{var e=x.useContext(cU),t=me(vj);return e||t},dU=e=>{var{value:t,formatter:n}=e,a=Dt(e.children)?t:e.children;return typeof n=="function"?n(a):a},H0=e=>e!=null&&typeof e=="function",hU=(e,t)=>{var n=Un(t-e),a=Math.min(Math.abs(t-e),360);return n*a},pU=(e,t,n,a,o)=>{var{offset:u,className:c}=e,{cx:f,cy:d,innerRadius:h,outerRadius:p,startAngle:m,endAngle:y,clockWise:b}=o,A=(h+p)/2,S=hU(m,y),E=S>=0?1:-1,j,M;switch(t){case"insideStart":j=m+E*u,M=b;break;case"insideEnd":j=y-E*u,M=!b;break;case"end":j=y+E*u,M=b;break;default:throw new Error("Unsupported position ".concat(t))}M=S<=0?M:!M;var k=Ut(f,d,A,j),R=Ut(f,d,A,j+(M?1:-1)*359),D="M".concat(k.x,",").concat(k.y,`
    A`).concat(A,",").concat(A,",0,1,").concat(M?0:1,`,
    `).concat(R.x,",").concat(R.y),$=Dt(e.id)?cu("recharts-radial-line-"):e.id;return x.createElement("text",qr({},a,{dominantBaseline:"central",className:nt("recharts-radial-bar-label",c)}),x.createElement("defs",null,x.createElement("path",{id:$,d:D})),x.createElement("textPath",{xlinkHref:"#".concat($)},n))},gU=(e,t,n)=>{var{cx:a,cy:o,innerRadius:u,outerRadius:c,startAngle:f,endAngle:d}=e,h=(f+d)/2;if(n==="outside"){var{x:p,y:m}=Ut(a,o,c+t,h);return{x:p,y:m,textAnchor:p>=a?"start":"end",verticalAnchor:"middle"}}if(n==="center")return{x:a,y:o,textAnchor:"middle",verticalAnchor:"middle"};if(n==="centerTop")return{x:a,y:o,textAnchor:"middle",verticalAnchor:"start"};if(n==="centerBottom")return{x:a,y:o,textAnchor:"middle",verticalAnchor:"end"};var y=(u+c)/2,{x:b,y:A}=Ut(a,o,y,h);return{x:b,y:A,textAnchor:"middle",verticalAnchor:"middle"}},BC=e=>"cx"in e&&we(e.cx),mU=(e,t)=>{var{parentViewBox:n,offset:a,position:o}=e,u;n!=null&&!BC(n)&&(u=n);var{x:c,y:f,width:d,height:h}=t,p=h>=0?1:-1,m=p*a,y=p>0?"end":"start",b=p>0?"start":"end",A=d>=0?1:-1,S=A*a,E=A>0?"end":"start",j=A>0?"start":"end";if(o==="top"){var M={x:c+d/2,y:f-p*a,textAnchor:"middle",verticalAnchor:y};return mt(mt({},M),u?{height:Math.max(f-u.y,0),width:d}:{})}if(o==="bottom"){var k={x:c+d/2,y:f+h+m,textAnchor:"middle",verticalAnchor:b};return mt(mt({},k),u?{height:Math.max(u.y+u.height-(f+h),0),width:d}:{})}if(o==="left"){var R={x:c-S,y:f+h/2,textAnchor:E,verticalAnchor:"middle"};return mt(mt({},R),u?{width:Math.max(R.x-u.x,0),height:h}:{})}if(o==="right"){var D={x:c+d+S,y:f+h/2,textAnchor:j,verticalAnchor:"middle"};return mt(mt({},D),u?{width:Math.max(u.x+u.width-D.x,0),height:h}:{})}var $=u?{width:d,height:h}:{};return o==="insideLeft"?mt({x:c+S,y:f+h/2,textAnchor:j,verticalAnchor:"middle"},$):o==="insideRight"?mt({x:c+d-S,y:f+h/2,textAnchor:E,verticalAnchor:"middle"},$):o==="insideTop"?mt({x:c+d/2,y:f+m,textAnchor:"middle",verticalAnchor:b},$):o==="insideBottom"?mt({x:c+d/2,y:f+h-m,textAnchor:"middle",verticalAnchor:y},$):o==="insideTopLeft"?mt({x:c+S,y:f+m,textAnchor:j,verticalAnchor:b},$):o==="insideTopRight"?mt({x:c+d-S,y:f+m,textAnchor:E,verticalAnchor:b},$):o==="insideBottomLeft"?mt({x:c+S,y:f+h-m,textAnchor:j,verticalAnchor:y},$):o==="insideBottomRight"?mt({x:c+d-S,y:f+h-m,textAnchor:E,verticalAnchor:y},$):o&&typeof o=="object"&&(we(o.x)||Zr(o.x))&&(we(o.y)||Zr(o.y))?mt({x:c+Ba(o.x,d),y:f+Ba(o.y,h),textAnchor:"end",verticalAnchor:"end"},$):mt({x:c+d/2,y:f+h/2,textAnchor:"middle",verticalAnchor:"middle"},$)},vU={offset:5};function Pa(e){var t=Gn(e,vU),{viewBox:n,position:a,value:o,children:u,content:c,className:f="",textBreakAll:d,labelRef:h}=t,p=fU(),m=LC(),y=a==="center"?m:p??m,b=n||y;if(!b||Dt(o)&&Dt(u)&&!x.isValidElement(c)&&typeof c!="function")return null;var A=mt(mt({},t),{},{viewBox:b});if(x.isValidElement(c)){var{labelRef:S}=A,E=aU(A,rU);return x.cloneElement(c,E)}var j;if(typeof c=="function"){if(j=x.createElement(c,A),x.isValidElement(j))return j}else j=dU(t);var M=BC(b),k=qn(t);if(M&&(a==="insideStart"||a==="insideEnd"||a==="end"))return pU(t,a,j,k,b);var R=M?gU(b,t.offset,t.position):mU(t,b);return x.createElement(q0,qr({ref:h,className:nt("recharts-label",f)},k,R,{breakAll:d}),j)}Pa.displayName="Label";var yU=(e,t,n)=>{if(!e)return null;var a={viewBox:t,labelRef:n};return e===!0?x.createElement(Pa,qr({key:"label-implicit"},a)):xr(e)?x.createElement(Pa,qr({key:"label-implicit",value:e},a)):x.isValidElement(e)?e.type===Pa?x.cloneElement(e,mt({key:"label-implicit"},a)):x.createElement(Pa,qr({key:"label-implicit",content:e},a)):H0(e)?x.createElement(Pa,qr({key:"label-implicit",content:e},a)):e&&typeof e=="object"?x.createElement(Pa,qr({},e,{key:"label-implicit"},a)):null};function bU(e){var{label:t,labelRef:n}=e,a=LC();return yU(t,a,n)||null}var Vg={},Fg={},EE;function xU(){return EE||(EE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n[n.length-1]}e.last=t})(Fg)),Fg}var Zg={},AE;function wU(){return AE||(AE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Array.isArray(n)?n:Array.from(n)}e.toArray=t})(Zg)),Zg}var OE;function SU(){return OE||(OE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=xU(),n=wU(),a=Pv();function o(u){if(a.isArrayLike(u))return t.last(n.toArray(u))}e.last=o})(Vg)),Vg}var Qg,TE;function EU(){return TE||(TE=1,Qg=SU().last),Qg}var AU=EU();const OU=Oi(AU);var TU=["valueAccessor"],jU=["dataKey","clockWise","id","textBreakAll"];function ff(){return ff=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},ff.apply(null,arguments)}function jE(e,t){if(e==null)return{};var n,a,o=CU(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function CU(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var MU=e=>Array.isArray(e.value)?OU(e.value):e.value,UC=x.createContext(void 0),kU=UC.Provider,IC=x.createContext(void 0);IC.Provider;function _U(){return x.useContext(UC)}function DU(){return x.useContext(IC)}function zc(e){var{valueAccessor:t=MU}=e,n=jE(e,TU),{dataKey:a,clockWise:o,id:u,textBreakAll:c}=n,f=jE(n,jU),d=_U(),h=DU(),p=d||h;return!p||!p.length?null:x.createElement($o,{className:"recharts-label-list"},p.map((m,y)=>{var b,A=Dt(a)?t(m,y):Jt(m&&m.payload,a),S=Dt(u)?{}:{id:"".concat(u,"-").concat(y)};return x.createElement(Pa,ff({key:"label-".concat(y)},qn(m),f,S,{fill:(b=n.fill)!==null&&b!==void 0?b:m.fill,parentViewBox:m.parentViewBox,value:A,textBreakAll:c,viewBox:m.viewBox,index:y}))}))}zc.displayName="LabelList";function zU(e){var{label:t}=e;return t?t===!0?x.createElement(zc,{key:"labelList-implicit"}):x.isValidElement(t)||H0(t)?x.createElement(zc,{key:"labelList-implicit",content:t}):typeof t=="object"?x.createElement(zc,ff({key:"labelList-implicit"},t,{type:String(t.type)})):null:null}function Zm(){return Zm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Zm.apply(null,arguments)}var qC=e=>{var{cx:t,cy:n,r:a,className:o}=e,u=nt("recharts-dot",o);return t===+t&&n===+n&&a===+a?x.createElement("circle",Zm({},br(e),zv(e),{className:u,cx:t,cy:n,r:a})):null},PU={radiusAxis:{},angleAxis:{}},HC=On({name:"polarAxis",initialState:PU,reducers:{addRadiusAxis(e,t){e.radiusAxis[t.payload.id]=t.payload},removeRadiusAxis(e,t){delete e.radiusAxis[t.payload.id]},addAngleAxis(e,t){e.angleAxis[t.payload.id]=t.payload},removeAngleAxis(e,t){delete e.angleAxis[t.payload.id]}}}),{addRadiusAxis:GX,removeRadiusAxis:XX,addAngleAxis:KX,removeAngleAxis:VX}=HC.actions,RU=HC.reducer,YC=e=>e&&typeof e=="object"&&"clipDot"in e?!!e.clipDot:!0;function NU(e){var{fn:t,args:n}=e,a=Kt(),o=Tn();return x.useLayoutEffect(()=>{if(!o){var u=t(n);return a(Q$(u)),()=>{a(W$(u))}}},[t,n,a,o]),null}var $U=()=>{};function LU(e){var{legendPayload:t}=e,n=Kt(),a=Tn();return x.useLayoutEffect(()=>a?$U:(n(RR(t)),()=>{n(NR(t))}),[n,a,t]),null}var Wg,BU=()=>{var[e]=x.useState(()=>cu("uid-"));return e},UU=(Wg=Nk.useId)!==null&&Wg!==void 0?Wg:BU;function IU(e,t){var n=UU();return t||(e?"".concat(e,"-").concat(n):n)}var qU=x.createContext(void 0),HU=e=>{var{id:t,type:n,children:a}=e,o=IU("recharts-".concat(n),t);return x.createElement(qU.Provider,{value:o},a(o))},YU={cartesianItems:[],polarItems:[]},GC=On({name:"graphicalItems",initialState:YU,reducers:{addCartesianGraphicalItem:{reducer(e,t){e.cartesianItems.push(t.payload)},prepare:Qt()},replaceCartesianGraphicalItem:{reducer(e,t){var{prev:n,next:a}=t.payload,o=Kr(e).cartesianItems.indexOf(n);o>-1&&(e.cartesianItems[o]=a)},prepare:Qt()},removeCartesianGraphicalItem:{reducer(e,t){var n=Kr(e).cartesianItems.indexOf(t.payload);n>-1&&e.cartesianItems.splice(n,1)},prepare:Qt()},addPolarGraphicalItem:{reducer(e,t){e.polarItems.push(t.payload)},prepare:Qt()},removePolarGraphicalItem:{reducer(e,t){var n=Kr(e).polarItems.indexOf(t.payload);n>-1&&e.polarItems.splice(n,1)},prepare:Qt()}}}),{addCartesianGraphicalItem:GU,replaceCartesianGraphicalItem:XU,removeCartesianGraphicalItem:KU,addPolarGraphicalItem:FX,removePolarGraphicalItem:ZX}=GC.actions,VU=GC.reducer;function FU(e){var t=Kt(),n=x.useRef(null);return x.useLayoutEffect(()=>{n.current===null?t(GU(e)):n.current!==e&&t(XU({prev:n.current,next:e})),n.current=e},[t,e]),x.useLayoutEffect(()=>()=>{n.current&&(t(KU(n.current)),n.current=null)},[t]),null}function CE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function ME(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?CE(Object(n),!0).forEach(function(a){ZU(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):CE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function ZU(e,t,n){return(t=QU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function QU(e){var t=WU(e,"string");return typeof t=="symbol"?t:t+""}function WU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var JU={xAxis:{},yAxis:{},zAxis:{}},XC=On({name:"cartesianAxis",initialState:JU,reducers:{addXAxis:{reducer(e,t){e.xAxis[t.payload.id]=t.payload},prepare:Qt()},removeXAxis:{reducer(e,t){delete e.xAxis[t.payload.id]},prepare:Qt()},addYAxis:{reducer(e,t){e.yAxis[t.payload.id]=t.payload},prepare:Qt()},removeYAxis:{reducer(e,t){delete e.yAxis[t.payload.id]},prepare:Qt()},addZAxis:{reducer(e,t){e.zAxis[t.payload.id]=t.payload},prepare:Qt()},removeZAxis:{reducer(e,t){delete e.zAxis[t.payload.id]},prepare:Qt()},updateYAxisWidth(e,t){var{id:n,width:a}=t.payload,o=e.yAxis[n];if(o){var u=o.widthHistory||[];if(u.length===3&&u[0]===u[2]&&a===u[1]&&a!==o.width&&Math.abs(a-u[0])<=1)return;var c=[...u,a].slice(-3);e.yAxis[n]=ME(ME({},e.yAxis[n]),{},{width:a,widthHistory:c})}}}}),{addXAxis:eI,removeXAxis:tI,addYAxis:nI,removeYAxis:rI,addZAxis:QX,removeZAxis:WX,updateYAxisWidth:aI}=XC.actions,iI=XC.reducer,oI=X([It],e=>{if(e)return{top:e.top,bottom:e.bottom,left:e.left,right:e.right}}),lI=X([oI,na,ra],(e,t,n)=>{if(!(!e||t==null||n==null))return{x:e.left,y:e.top,width:Math.max(0,t-e.left-e.right),height:Math.max(0,n-e.top-e.bottom)}}),Y0=()=>me(lI),uI=()=>me(IL);function kE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function _E(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?kE(Object(n),!0).forEach(function(a){sI(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):kE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function sI(e,t,n){return(t=cI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function cI(e){var t=fI(e,"string");return typeof t=="symbol"?t:t+""}function fI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var dI=e=>{var{point:t,childIndex:n,mainColor:a,activeDot:o,dataKey:u}=e;if(o===!1||t.x==null||t.y==null)return null;var c=_E(_E({index:n,dataKey:u,cx:t.x,cy:t.y,r:4,fill:a??"none",strokeWidth:2,stroke:"#fff",payload:t.payload,value:t.value},Of(o)),zv(o)),f;return x.isValidElement(o)?f=x.cloneElement(o,c):typeof o=="function"?f=o(c):f=x.createElement(qC,c),x.createElement($o,{className:"recharts-active-dot"},f)};function hI(e){var{points:t,mainColor:n,activeDot:a,itemDataKey:o}=e,u=me(bu),c=uI();if(t==null||c==null)return null;var f=t.find(d=>c.includes(d.payload));return Dt(f)?null:dI({point:f,childIndex:Number(u),mainColor:n,dataKey:o,activeDot:a})}var pI={},KC=On({name:"errorBars",initialState:pI,reducers:{addErrorBar:(e,t)=>{var{itemId:n,errorBar:a}=t.payload;e[n]||(e[n]=[]),e[n].push(a)},replaceErrorBar:(e,t)=>{var{itemId:n,prev:a,next:o}=t.payload;e[n]&&(e[n]=e[n].map(u=>u.dataKey===a.dataKey&&u.direction===a.direction?o:u))},removeErrorBar:(e,t)=>{var{itemId:n,errorBar:a}=t.payload;e[n]&&(e[n]=e[n].filter(o=>o.dataKey!==a.dataKey||o.direction!==a.direction))}}}),{addErrorBar:JX,replaceErrorBar:eK,removeErrorBar:tK}=KC.actions,gI=KC.reducer,mI=["children"];function vI(e,t){if(e==null)return{};var n,a,o=yI(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function yI(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var bI={data:[],xAxisId:"xAxis-0",yAxisId:"yAxis-0",dataPointFormatter:()=>({x:0,y:0,value:0}),errorBarOffset:0},xI=x.createContext(bI);function wI(e){var{children:t}=e,n=vI(e,mI);return x.createElement(xI.Provider,{value:n},t)}function VC(e,t){var n,a,o=me(h=>ia(h,e)),u=me(h=>oa(h,t)),c=(n=o?.allowDataOverflow)!==null&&n!==void 0?n:yn.allowDataOverflow,f=(a=u?.allowDataOverflow)!==null&&a!==void 0?a:bn.allowDataOverflow,d=c||f;return{needClip:d,needClipX:c,needClipY:f}}function SI(e){var{xAxisId:t,yAxisId:n,clipPathId:a}=e,o=Y0(),{needClipX:u,needClipY:c,needClip:f}=VC(t,n);if(!f)return null;var{x:d,y:h,width:p,height:m}=o;return x.createElement("clipPath",{id:"clipPath-".concat(a)},x.createElement("rect",{x:u?d:d-p/2,y:c?h:h-m/2,width:u?p:p*2,height:c?m:m*2}))}var EI=e=>{var{chartData:t}=e,n=Kt(),a=Tn();return x.useEffect(()=>a?()=>{}:(n(lE(t)),()=>{n(lE(void 0))}),[t,n,a]),null},DE={x:0,y:0,width:0,height:0,padding:{top:0,right:0,bottom:0,left:0}},FC=On({name:"brush",initialState:DE,reducers:{setBrushSettings(e,t){return t.payload==null?DE:t.payload}}}),{setBrushSettings:nK}=FC.actions,AI=FC.reducer;function OI(e,t,n){return(t=TI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function TI(e){var t=jI(e,"string");return typeof t=="symbol"?t:t+""}function jI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class G0{static create(t){return new G0(t)}constructor(t){this.scale=t}get domain(){return this.scale.domain}get range(){return this.scale.range}get rangeMin(){return this.range()[0]}get rangeMax(){return this.range()[1]}get bandwidth(){return this.scale.bandwidth}apply(t){var{bandAware:n,position:a}=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t!==void 0){if(a)switch(a){case"start":return this.scale(t);case"middle":{var o=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+o}case"end":{var u=this.bandwidth?this.bandwidth():0;return this.scale(t)+u}default:return this.scale(t)}if(n){var c=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+c}return this.scale(t)}}isInRange(t){var n=this.range(),a=n[0],o=n[n.length-1];return a<=o?t>=a&&t<=o:t>=o&&t<=a}}OI(G0,"EPS",1e-4);function CI(e){return(e%180+180)%180}var MI=function(t){var{width:n,height:a}=t,o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,u=CI(o),c=u*Math.PI/180,f=Math.atan(a/n),d=c>f&&c<Math.PI-f?a/Math.sin(c):n/Math.cos(c);return Math.abs(d)},kI={dots:[],areas:[],lines:[]},ZC=On({name:"referenceElements",initialState:kI,reducers:{addDot:(e,t)=>{e.dots.push(t.payload)},removeDot:(e,t)=>{var n=Kr(e).dots.findIndex(a=>a===t.payload);n!==-1&&e.dots.splice(n,1)},addArea:(e,t)=>{e.areas.push(t.payload)},removeArea:(e,t)=>{var n=Kr(e).areas.findIndex(a=>a===t.payload);n!==-1&&e.areas.splice(n,1)},addLine:(e,t)=>{e.lines.push(t.payload)},removeLine:(e,t)=>{var n=Kr(e).lines.findIndex(a=>a===t.payload);n!==-1&&e.lines.splice(n,1)}}}),{addDot:rK,removeDot:aK,addArea:iK,removeArea:oK,addLine:lK,removeLine:uK}=ZC.actions,_I=ZC.reducer,DI=x.createContext(void 0),zI=e=>{var{children:t}=e,[n]=x.useState("".concat(cu("recharts"),"-clip")),a=Y0();if(a==null)return null;var{x:o,y:u,width:c,height:f}=a;return x.createElement(DI.Provider,{value:n},x.createElement("defs",null,x.createElement("clipPath",{id:n},x.createElement("rect",{x:o,y:u,height:f,width:c}))),t)};function zo(e,t){for(var n in e)if({}.hasOwnProperty.call(e,n)&&(!{}.hasOwnProperty.call(t,n)||e[n]!==t[n]))return!1;for(var a in t)if({}.hasOwnProperty.call(t,a)&&!{}.hasOwnProperty.call(e,a))return!1;return!0}function QC(e,t,n){if(t<1)return[];if(t===1&&n===void 0)return e;for(var a=[],o=0;o<e.length;o+=t)a.push(e[o]);return a}function PI(e,t,n){var a={width:e.width+t.width,height:e.height+t.height};return MI(a,n)}function RI(e,t,n){var a=n==="width",{x:o,y:u,width:c,height:f}=e;return t===1?{start:a?o:u,end:a?o+c:u+f}:{start:a?o+c:u+f,end:a?o:u}}function df(e,t,n,a,o){if(e*t<e*a||e*t>e*o)return!1;var u=n();return e*(t-e*u/2-a)>=0&&e*(t+e*u/2-o)<=0}function NI(e,t){return QC(e,t+1)}function $I(e,t,n,a,o){for(var u=(a||[]).slice(),{start:c,end:f}=t,d=0,h=1,p=c,m=function(){var A=a?.[d];if(A===void 0)return{v:QC(a,h)};var S=d,E,j=()=>(E===void 0&&(E=n(A,S)),E),M=A.coordinate,k=d===0||df(e,M,j,p,f);k||(d=0,p=c,h+=1),k&&(p=M+e*(j()/2+o),d+=h)},y;h<=u.length;)if(y=m(),y)return y.v;return[]}function zE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Gt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?zE(Object(n),!0).forEach(function(a){LI(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):zE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function LI(e,t,n){return(t=BI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function BI(e){var t=UI(e,"string");return typeof t=="symbol"?t:t+""}function UI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function II(e,t,n,a,o){for(var u=(a||[]).slice(),c=u.length,{start:f}=t,{end:d}=t,h=function(y){var b=u[y],A,S=()=>(A===void 0&&(A=n(b,y)),A);if(y===c-1){var E=e*(b.coordinate+e*S()/2-d);u[y]=b=Gt(Gt({},b),{},{tickCoord:E>0?b.coordinate-E*e:b.coordinate})}else u[y]=b=Gt(Gt({},b),{},{tickCoord:b.coordinate});var j=df(e,b.tickCoord,S,f,d);j&&(d=b.tickCoord-e*(S()/2+o),u[y]=Gt(Gt({},b),{},{isShow:!0}))},p=c-1;p>=0;p--)h(p);return u}function qI(e,t,n,a,o,u){var c=(a||[]).slice(),f=c.length,{start:d,end:h}=t;if(u){var p=a[f-1],m=n(p,f-1),y=e*(p.coordinate+e*m/2-h);c[f-1]=p=Gt(Gt({},p),{},{tickCoord:y>0?p.coordinate-y*e:p.coordinate});var b=df(e,p.tickCoord,()=>m,d,h);b&&(h=p.tickCoord-e*(m/2+o),c[f-1]=Gt(Gt({},p),{},{isShow:!0}))}for(var A=u?f-1:f,S=function(M){var k=c[M],R,D=()=>(R===void 0&&(R=n(k,M)),R);if(M===0){var $=e*(k.coordinate-e*D()/2-d);c[M]=k=Gt(Gt({},k),{},{tickCoord:$<0?k.coordinate-$*e:k.coordinate})}else c[M]=k=Gt(Gt({},k),{},{tickCoord:k.coordinate});var B=df(e,k.tickCoord,D,d,h);B&&(d=k.tickCoord+e*(D()/2+o),c[M]=Gt(Gt({},k),{},{isShow:!0}))},E=0;E<A;E++)S(E);return c}function X0(e,t,n){var{tick:a,ticks:o,viewBox:u,minTickGap:c,orientation:f,interval:d,tickFormatter:h,unit:p,angle:m}=e;if(!o||!o.length||!a)return[];if(we(d)||Lo.isSsr){var y;return(y=NI(o,we(d)?d:0))!==null&&y!==void 0?y:[]}var b=[],A=f==="top"||f==="bottom"?"width":"height",S=p&&A==="width"?uu(p,{fontSize:t,letterSpacing:n}):{width:0,height:0},E=(k,R)=>{var D=typeof h=="function"?h(k.value,R):k.value;return A==="width"?PI(uu(D,{fontSize:t,letterSpacing:n}),S,m):uu(D,{fontSize:t,letterSpacing:n})[A]},j=o.length>=2?Un(o[1].coordinate-o[0].coordinate):1,M=RI(u,j,A);return d==="equidistantPreserveStart"?$I(j,M,E,o,c):(d==="preserveStart"||d==="preserveStartEnd"?b=qI(j,M,E,o,c,d==="preserveStartEnd"):b=II(j,M,E,o,c),b.filter(k=>k.isShow))}var HI=e=>{var{ticks:t,label:n,labelGapWithTick:a=5,tickSize:o=0,tickMargin:u=0}=e,c=0;if(t){Array.from(t).forEach(p=>{if(p){var m=p.getBoundingClientRect();m.width>c&&(c=m.width)}});var f=n?n.getBoundingClientRect().width:0,d=o+u,h=c+d+f+(n?a:0);return Math.round(h)}return 0},YI=["axisLine","width","height","className","hide","ticks"],GI=["viewBox"],XI=["viewBox"];function Qm(e,t){if(e==null)return{};var n,a,o=KI(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function KI(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Si(){return Si=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Si.apply(null,arguments)}function PE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function St(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?PE(Object(n),!0).forEach(function(a){VI(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):PE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function VI(e,t,n){return(t=FI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function FI(e){var t=ZI(e,"string");return typeof t=="symbol"?t:t+""}function ZI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var K0={x:0,y:0,width:0,height:0,viewBox:{x:0,y:0,width:0,height:0},orientation:"bottom",ticks:[],stroke:"#666",tickLine:!0,axisLine:!0,tick:!0,mirror:!1,minTickGap:5,tickSize:6,tickMargin:2,interval:"preserveEnd"};function QI(e){var{x:t,y:n,width:a,height:o,orientation:u,mirror:c,axisLine:f,otherSvgProps:d}=e;if(!f)return null;var h=St(St(St({},d),br(f)),{},{fill:"none"});if(u==="top"||u==="bottom"){var p=+(u==="top"&&!c||u==="bottom"&&c);h=St(St({},h),{},{x1:t,y1:n+p*o,x2:t+a,y2:n+p*o})}else{var m=+(u==="left"&&!c||u==="right"&&c);h=St(St({},h),{},{x1:t+m*a,y1:n,x2:t+m*a,y2:n+o})}return x.createElement("line",Si({},h,{className:nt("recharts-cartesian-axis-line",Cf(f,"className"))}))}function WI(e,t,n,a,o,u,c,f,d){var h,p,m,y,b,A,S=f?-1:1,E=e.tickSize||c,j=we(e.tickCoord)?e.tickCoord:e.coordinate;switch(u){case"top":h=p=e.coordinate,y=n+ +!f*o,m=y-S*E,A=m-S*d,b=j;break;case"left":m=y=e.coordinate,p=t+ +!f*a,h=p-S*E,b=h-S*d,A=j;break;case"right":m=y=e.coordinate,p=t+ +f*a,h=p+S*E,b=h+S*d,A=j;break;default:h=p=e.coordinate,y=n+ +f*o,m=y+S*E,A=m+S*d,b=j;break}return{line:{x1:h,y1:m,x2:p,y2:y},tick:{x:b,y:A}}}function JI(e,t){switch(e){case"left":return t?"start":"end";case"right":return t?"end":"start";default:return"middle"}}function eq(e,t){switch(e){case"left":case"right":return"middle";case"top":return t?"start":"end";default:return t?"end":"start"}}function tq(e){var{option:t,tickProps:n,value:a}=e,o,u=nt(n.className,"recharts-cartesian-axis-tick-value");if(x.isValidElement(t))o=x.cloneElement(t,St(St({},n),{},{className:u}));else if(typeof t=="function")o=t(St(St({},n),{},{className:u}));else{var c="recharts-cartesian-axis-tick-value";typeof t!="boolean"&&(c=nt(c,t?.className)),o=x.createElement(q0,Si({},n,{className:c}),a)}return o}function nq(e){var{ticks:t=[],tick:n,tickLine:a,stroke:o,tickFormatter:u,unit:c,padding:f,tickTextProps:d,orientation:h,mirror:p,x:m,y,width:b,height:A,tickSize:S,tickMargin:E,fontSize:j,letterSpacing:M,getTicksConfig:k,events:R}=e,D=X0(St(St({},k),{},{ticks:t}),j,M),$=JI(h,p),B=eq(h,p),Y=br(k),F=Of(n),ie={};typeof a=="object"&&(ie=a);var Q=St(St({},Y),{},{fill:"none"},ie),re=D.map((se,ge)=>{var{line:ve,tick:L}=WI(se,m,y,b,A,h,S,p,E),K=St(St(St(St({textAnchor:$,verticalAnchor:B},Y),{},{stroke:"none",fill:o},F),L),{},{index:ge,payload:se,visibleTicksCount:D.length,tickFormatter:u,padding:f},d);return x.createElement($o,Si({className:"recharts-cartesian-axis-tick",key:"tick-".concat(se.value,"-").concat(se.coordinate,"-").concat(se.tickCoord)},Iz(R,se,ge)),a&&x.createElement("line",Si({},Q,ve,{className:nt("recharts-cartesian-axis-tick-line",Cf(a,"className"))})),n&&x.createElement(tq,{option:n,tickProps:K,value:"".concat(typeof u=="function"?u(se.value,ge):se.value).concat(c||"")}))});return re.length>0?x.createElement("g",{className:"recharts-cartesian-axis-ticks"},re):null}var rq=x.forwardRef((e,t)=>{var{axisLine:n,width:a,height:o,className:u,hide:c,ticks:f}=e,d=Qm(e,YI),[h,p]=x.useState(""),[m,y]=x.useState(""),b=x.useRef(null);x.useImperativeHandle(t,()=>({getCalculatedWidth:()=>{var S;return HI({ticks:b.current,label:(S=e.labelRef)===null||S===void 0?void 0:S.current,labelGapWithTick:5,tickSize:e.tickSize,tickMargin:e.tickMargin})}}));var A=x.useCallback(S=>{if(S){var E=S.getElementsByClassName("recharts-cartesian-axis-tick-value");b.current=E;var j=E[0];if(j){var M=window.getComputedStyle(j),k=M.fontSize,R=M.letterSpacing;(k!==h||R!==m)&&(p(k),y(R))}}},[h,m]);return c||a!=null&&a<=0||o!=null&&o<=0?null:x.createElement($o,{className:nt("recharts-cartesian-axis",u),ref:A},x.createElement(QI,{x:e.x,y:e.y,width:a,height:o,orientation:e.orientation,mirror:e.mirror,axisLine:n,otherSvgProps:br(e)}),x.createElement(nq,{ticks:f,tick:e.tick,tickLine:e.tickLine,stroke:e.stroke,tickFormatter:e.tickFormatter,unit:e.unit,padding:e.padding,tickTextProps:e.tickTextProps,orientation:e.orientation,mirror:e.mirror,x:e.x,y:e.y,width:e.width,height:e.height,tickSize:e.tickSize,tickMargin:e.tickMargin,fontSize:h,letterSpacing:m,getTicksConfig:e,events:d}),x.createElement(sU,{x:e.x,y:e.y,width:e.width,height:e.height},x.createElement(bU,{label:e.label,labelRef:e.labelRef}),e.children))}),aq=x.memo(rq,(e,t)=>{var{viewBox:n}=e,a=Qm(e,GI),{viewBox:o}=t,u=Qm(t,XI);return zo(n,o)&&zo(a,u)}),V0=x.forwardRef((e,t)=>{var n=Gn(e,K0);return x.createElement(aq,Si({},n,{ref:t}))});V0.displayName="CartesianAxis";var iq=["x1","y1","x2","y2","key"],oq=["offset"],lq=["xAxisId","yAxisId"],uq=["xAxisId","yAxisId"];function RE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Xt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?RE(Object(n),!0).forEach(function(a){sq(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):RE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function sq(e,t,n){return(t=cq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function cq(e){var t=fq(e,"string");return typeof t=="symbol"?t:t+""}function fq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function hi(){return hi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},hi.apply(null,arguments)}function hf(e,t){if(e==null)return{};var n,a,o=dq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function dq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var hq=e=>{var{fill:t}=e;if(!t||t==="none")return null;var{fillOpacity:n,x:a,y:o,width:u,height:c,ry:f}=e;return x.createElement("rect",{x:a,y:o,ry:f,width:u,height:c,stroke:"none",fill:t,fillOpacity:n,className:"recharts-cartesian-grid-bg"})};function WC(e,t){var n;if(x.isValidElement(e))n=x.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var{x1:a,y1:o,x2:u,y2:c,key:f}=t,d=hf(t,iq),h=br(d),{offset:p}=h,m=hf(h,oq);n=x.createElement("line",hi({},m,{x1:a,y1:o,x2:u,y2:c,fill:"none",key:f}))}return n}function pq(e){var{x:t,width:n,horizontal:a=!0,horizontalPoints:o}=e;if(!a||!o||!o.length)return null;var{xAxisId:u,yAxisId:c}=e,f=hf(e,lq),d=o.map((h,p)=>{var m=Xt(Xt({},f),{},{x1:t,y1:h,x2:t+n,y2:h,key:"line-".concat(p),index:p});return WC(a,m)});return x.createElement("g",{className:"recharts-cartesian-grid-horizontal"},d)}function gq(e){var{y:t,height:n,vertical:a=!0,verticalPoints:o}=e;if(!a||!o||!o.length)return null;var{xAxisId:u,yAxisId:c}=e,f=hf(e,uq),d=o.map((h,p)=>{var m=Xt(Xt({},f),{},{x1:h,y1:t,x2:h,y2:t+n,key:"line-".concat(p),index:p});return WC(a,m)});return x.createElement("g",{className:"recharts-cartesian-grid-vertical"},d)}function mq(e){var{horizontalFill:t,fillOpacity:n,x:a,y:o,width:u,height:c,horizontalPoints:f,horizontal:d=!0}=e;if(!d||!t||!t.length)return null;var h=f.map(m=>Math.round(m+o-o)).sort((m,y)=>m-y);o!==h[0]&&h.unshift(0);var p=h.map((m,y)=>{var b=!h[y+1],A=b?o+c-m:h[y+1]-m;if(A<=0)return null;var S=y%t.length;return x.createElement("rect",{key:"react-".concat(y),y:m,x:a,height:A,width:u,stroke:"none",fill:t[S],fillOpacity:n,className:"recharts-cartesian-grid-bg"})});return x.createElement("g",{className:"recharts-cartesian-gridstripes-horizontal"},p)}function vq(e){var{vertical:t=!0,verticalFill:n,fillOpacity:a,x:o,y:u,width:c,height:f,verticalPoints:d}=e;if(!t||!n||!n.length)return null;var h=d.map(m=>Math.round(m+o-o)).sort((m,y)=>m-y);o!==h[0]&&h.unshift(0);var p=h.map((m,y)=>{var b=!h[y+1],A=b?o+c-m:h[y+1]-m;if(A<=0)return null;var S=y%n.length;return x.createElement("rect",{key:"react-".concat(y),x:m,y:u,width:A,height:f,stroke:"none",fill:n[S],fillOpacity:a,className:"recharts-cartesian-grid-bg"})});return x.createElement("g",{className:"recharts-cartesian-gridstripes-vertical"},p)}var yq=(e,t)=>{var{xAxis:n,width:a,height:o,offset:u}=e;return FO(X0(Xt(Xt(Xt({},K0),n),{},{ticks:ZO(n),viewBox:{x:0,y:0,width:a,height:o}})),u.left,u.left+u.width,t)},bq=(e,t)=>{var{yAxis:n,width:a,height:o,offset:u}=e;return FO(X0(Xt(Xt(Xt({},K0),n),{},{ticks:ZO(n),viewBox:{x:0,y:0,width:a,height:o}})),u.top,u.top+u.height,t)},xq={horizontal:!0,vertical:!0,horizontalPoints:[],verticalPoints:[],stroke:"#ccc",fill:"none",verticalFill:[],horizontalFill:[],xAxisId:0,yAxisId:0};function JC(e){var t=aT(),n=iT(),a=rT(),o=Xt(Xt({},Gn(e,xq)),{},{x:we(e.x)?e.x:a.left,y:we(e.y)?e.y:a.top,width:we(e.width)?e.width:a.width,height:we(e.height)?e.height:a.height}),{xAxisId:u,yAxisId:c,x:f,y:d,width:h,height:p,syncWithTicks:m,horizontalValues:y,verticalValues:b}=o,A=Tn(),S=me(F=>W2(F,"xAxis",u,A)),E=me(F=>W2(F,"yAxis",c,A));if(!we(h)||h<=0||!we(p)||p<=0||!we(f)||f!==+f||!we(d)||d!==+d)return null;var j=o.verticalCoordinatesGenerator||yq,M=o.horizontalCoordinatesGenerator||bq,{horizontalPoints:k,verticalPoints:R}=o;if((!k||!k.length)&&typeof M=="function"){var D=y&&y.length,$=M({yAxis:E?Xt(Xt({},E),{},{ticks:D?y:E.ticks}):void 0,width:t,height:n,offset:a},D?!0:m);Kc(Array.isArray($),"horizontalCoordinatesGenerator should return Array but instead it returned [".concat(typeof $,"]")),Array.isArray($)&&(k=$)}if((!R||!R.length)&&typeof j=="function"){var B=b&&b.length,Y=j({xAxis:S?Xt(Xt({},S),{},{ticks:B?b:S.ticks}):void 0,width:t,height:n,offset:a},B?!0:m);Kc(Array.isArray(Y),"verticalCoordinatesGenerator should return Array but instead it returned [".concat(typeof Y,"]")),Array.isArray(Y)&&(R=Y)}return x.createElement("g",{className:"recharts-cartesian-grid"},x.createElement(hq,{fill:o.fill,fillOpacity:o.fillOpacity,x:o.x,y:o.y,width:o.width,height:o.height,ry:o.ry}),x.createElement(mq,hi({},o,{horizontalPoints:k})),x.createElement(vq,hi({},o,{verticalPoints:R})),x.createElement(pq,hi({},o,{offset:a,horizontalPoints:k,xAxis:S,yAxis:E})),x.createElement(gq,hi({},o,{offset:a,verticalPoints:R,xAxis:S,yAxis:E})))}JC.displayName="CartesianGrid";var e6=(e,t,n,a)=>rC(e,"xAxis",t,a),t6=(e,t,n,a)=>nC(e,"xAxis",t,a),n6=(e,t,n,a)=>rC(e,"yAxis",n,a),r6=(e,t,n,a)=>nC(e,"yAxis",n,a),wq=X([rt,e6,n6,t6,r6],(e,t,n,a,o)=>Ia(e,"xAxis")?jm(t,a,!1):jm(n,o,!1)),Sq=(e,t,n,a,o)=>o;function Eq(e){return e.type==="line"}var Aq=X([Oj,Sq],(e,t)=>e.filter(Eq).find(n=>n.id===t)),Oq=X([rt,e6,n6,t6,r6,Aq,wq,p0],(e,t,n,a,o,u,c,f)=>{var{chartData:d,dataStartIndex:h,dataEndIndex:p}=f;if(!(u==null||t==null||n==null||a==null||o==null||a.length===0||o.length===0||c==null)){var{dataKey:m,data:y}=u,b;if(y!=null&&y.length>0?b=y:b=d?.slice(h,p+1),b!=null)return Vq({layout:e,xAxis:t,yAxis:n,xAxisTicks:a,yAxisTicks:o,dataKey:m,bandSize:c,displayedData:b})}});function Tq(e){var t=Of(e),n=3,a=2;if(t!=null){var{r:o,strokeWidth:u}=t,c=Number(o),f=Number(u);return(Number.isNaN(c)||c<0)&&(c=n),(Number.isNaN(f)||f<0)&&(f=a),{r:c,strokeWidth:f}}return{r:n,strokeWidth:a}}var jq=["id"],Cq=["type","layout","connectNulls","needClip"],Mq=["activeDot","animateNewValues","animationBegin","animationDuration","animationEasing","connectNulls","dot","hide","isAnimationActive","label","legendType","xAxisId","yAxisId","id"];function NE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function wn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?NE(Object(n),!0).forEach(function(a){kq(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):NE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function kq(e,t,n){return(t=_q(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function _q(e){var t=Dq(e,"string");return typeof t=="symbol"?t:t+""}function Dq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function F0(e,t){if(e==null)return{};var n,a,o=zq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function zq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Ei(){return Ei=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Ei.apply(null,arguments)}var Pq=e=>{var{dataKey:t,name:n,stroke:a,legendType:o,hide:u}=e;return[{inactive:u,dataKey:t,type:o,color:a,value:QO(n,t),payload:e}]};function Rq(e){var{dataKey:t,data:n,stroke:a,strokeWidth:o,fill:u,name:c,hide:f,unit:d}=e;return{dataDefinedOnItem:n,positions:void 0,settings:{stroke:a,strokeWidth:o,fill:u,dataKey:t,nameKey:void 0,name:QO(c,t),hide:f,type:e.tooltipType,color:e.stroke,unit:d}}}var a6=(e,t)=>"".concat(t,"px ").concat(e-t,"px");function Nq(e,t){for(var n=e.length%2!==0?[...e,0]:e,a=[],o=0;o<t;++o)a=[...a,...n];return a}var $q=(e,t,n)=>{var a=n.reduce((m,y)=>m+y);if(!a)return a6(t,e);for(var o=Math.floor(e/a),u=e%a,c=t-e,f=[],d=0,h=0;d<n.length;h+=n[d],++d)if(h+n[d]>u){f=[...n.slice(0,d),u-h];break}var p=f.length%2===0?[0,c]:[c];return[...Nq(n,o),...f,...p].map(m=>"".concat(m,"px")).join(", ")};function Lq(e,t){var n;if(x.isValidElement(e))n=x.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var a=nt("recharts-line-dot",typeof e!="boolean"?e.className:"");n=x.createElement(qC,Ei({},t,{className:a}))}return n}function Bq(e,t){return e==null?!1:t?!0:e.length===1}function Uq(e){var{clipPathId:t,points:n,props:a}=e,{dot:o,dataKey:u,needClip:c}=a;if(!Bq(n,o))return null;var{id:f}=a,d=F0(a,jq),h=YC(o),p=br(d),m=oz(o),y=n.map((A,S)=>{var E=wn(wn(wn({key:"dot-".concat(S),r:3},p),m),{},{index:S,cx:A.x,cy:A.y,dataKey:u,value:A.value,payload:A.payload,points:n});return Lq(o,E)}),b={clipPath:c?"url(#clipPath-".concat(h?"":"dots-").concat(t,")"):void 0};return x.createElement($o,Ei({className:"recharts-line-dots",key:"dots"},b),y)}function Iq(e){var{showLabels:t,children:n,points:a}=e,o=x.useMemo(()=>a?.map(u=>{var c={x:u.x,y:u.y,width:0,height:0};return wn(wn({},c),{},{value:u.value,payload:u.payload,viewBox:c,parentViewBox:void 0,fill:void 0})}),[a]);return x.createElement(kU,{value:t?o:null},n)}function $E(e){var{clipPathId:t,pathRef:n,points:a,strokeDasharray:o,props:u}=e,{type:c,layout:f,connectNulls:d,needClip:h}=u,p=F0(u,Cq),m=wn(wn({},qn(p)),{},{fill:"none",className:"recharts-line-curve",clipPath:h?"url(#clipPath-".concat(t,")"):void 0,points:a,type:c,layout:f,connectNulls:d,strokeDasharray:o??u.strokeDasharray});return x.createElement(x.Fragment,null,a?.length>1&&x.createElement(uT,Ei({},m,{pathRef:n})),x.createElement(Uq,{points:a,clipPathId:t,props:u}))}function qq(e){try{return e&&e.getTotalLength&&e.getTotalLength()||0}catch{return 0}}function Hq(e){var{clipPathId:t,props:n,pathRef:a,previousPointsRef:o,longestAnimatedLengthRef:u}=e,{points:c,strokeDasharray:f,isAnimationActive:d,animationBegin:h,animationDuration:p,animationEasing:m,animateNewValues:y,width:b,height:A,onAnimationEnd:S,onAnimationStart:E}=n,j=o.current,M=hT(n,"recharts-line-"),[k,R]=x.useState(!1),D=!k,$=x.useCallback(()=>{typeof S=="function"&&S(),R(!1)},[S]),B=x.useCallback(()=>{typeof E=="function"&&E(),R(!0)},[E]),Y=qq(a.current),F=u.current;return x.createElement(Iq,{points:c,showLabels:D},n.children,x.createElement(dT,{animationId:M,begin:h,duration:p,isActive:d,easing:m,onAnimationEnd:$,onAnimationStart:B,key:M},ie=>{var Q=Ur(F,Y+F,ie),re=Math.min(Q,Y),se;if(d)if(f){var ge="".concat(f).split(/[,\s]+/gim).map(K=>parseFloat(K));se=$q(re,Y,ge)}else se=a6(Y,re);else se=f==null?void 0:String(f);if(j){var ve=j.length/c.length,L=ie===1?c:c.map((K,le)=>{var ue=Math.floor(le*ve);if(j[ue]){var Ae=j[ue];return wn(wn({},K),{},{x:Ur(Ae.x,K.x,ie),y:Ur(Ae.y,K.y,ie)})}return y?wn(wn({},K),{},{x:Ur(b*2,K.x,ie),y:Ur(A/2,K.y,ie)}):wn(wn({},K),{},{x:K.x,y:K.y})});return o.current=L,x.createElement($E,{props:n,points:L,clipPathId:t,pathRef:a,strokeDasharray:se})}return ie>0&&Y>0&&(o.current=c,u.current=re),x.createElement($E,{props:n,points:c,clipPathId:t,pathRef:a,strokeDasharray:se})}),x.createElement(zU,{label:n.label}))}function Yq(e){var{clipPathId:t,props:n}=e,a=x.useRef(null),o=x.useRef(0),u=x.useRef(null);return x.createElement(Hq,{props:n,clipPathId:t,previousPointsRef:a,longestAnimatedLengthRef:o,pathRef:u})}var Gq=(e,t)=>({x:e.x,y:e.y,value:e.value,errorVal:Jt(e.payload,t)});class Xq extends x.Component{render(){var{hide:t,dot:n,points:a,className:o,xAxisId:u,yAxisId:c,top:f,left:d,width:h,height:p,id:m,needClip:y}=this.props;if(t)return null;var b=nt("recharts-line",o),A=m,{r:S,strokeWidth:E}=Tq(n),j=YC(n),M=S*2+E;return x.createElement(x.Fragment,null,x.createElement($o,{className:b},y&&x.createElement("defs",null,x.createElement(SI,{clipPathId:A,xAxisId:u,yAxisId:c}),!j&&x.createElement("clipPath",{id:"clipPath-dots-".concat(A)},x.createElement("rect",{x:d-M/2,y:f-M/2,width:h+M,height:p+M}))),x.createElement(wI,{xAxisId:u,yAxisId:c,data:a,dataPointFormatter:Gq,errorBarOffset:0},x.createElement(Yq,{props:this.props,clipPathId:A}))),x.createElement(hI,{activeDot:this.props.activeDot,points:a,mainColor:this.props.stroke,itemDataKey:this.props.dataKey}))}}var i6={activeDot:!0,animateNewValues:!0,animationBegin:0,animationDuration:1500,animationEasing:"ease",connectNulls:!1,dot:!0,fill:"#fff",hide:!1,isAnimationActive:!Lo.isSsr,label:!1,legendType:"line",stroke:"#3182bd",strokeWidth:1,xAxisId:0,yAxisId:0};function Kq(e){var t=Gn(e,i6),{activeDot:n,animateNewValues:a,animationBegin:o,animationDuration:u,animationEasing:c,connectNulls:f,dot:d,hide:h,isAnimationActive:p,label:m,legendType:y,xAxisId:b,yAxisId:A,id:S}=t,E=F0(t,Mq),{needClip:j}=VC(b,A),M=Y0(),k=Yv(),R=Tn(),D=me(ie=>Oq(ie,b,A,R,S));if(k!=="horizontal"&&k!=="vertical"||D==null||M==null)return null;var{height:$,width:B,x:Y,y:F}=M;return x.createElement(Xq,Ei({},E,{id:S,connectNulls:f,dot:d,activeDot:n,animateNewValues:a,animationBegin:o,animationDuration:u,animationEasing:c,isAnimationActive:p,hide:h,label:m,legendType:y,xAxisId:b,yAxisId:A,points:D,layout:k,height:$,width:B,left:Y,top:F,needClip:j}))}function Vq(e){var{layout:t,xAxis:n,yAxis:a,xAxisTicks:o,yAxisTicks:u,dataKey:c,bandSize:f,displayedData:d}=e;return d.map((h,p)=>{var m=Jt(h,c);if(t==="horizontal"){var y=kS({axis:n,ticks:o,bandSize:f,entry:h,index:p}),b=Dt(m)?null:a.scale(m);return{x:y,y:b,value:m,payload:h}}var A=Dt(m)?null:n.scale(m),S=kS({axis:a,ticks:u,bandSize:f,entry:h,index:p});return A==null||S==null?null:{x:A,y:S,value:m,payload:h}}).filter(Boolean)}function Fq(e){var t=Gn(e,i6),n=Tn();return x.createElement(HU,{id:t.id,type:"line"},a=>x.createElement(x.Fragment,null,x.createElement(LU,{legendPayload:Pq(t)}),x.createElement(NU,{fn:Rq,args:t}),x.createElement(FU,{type:"line",id:a,data:t.data,xAxisId:t.xAxisId,yAxisId:t.yAxisId,zAxisId:0,dataKey:t.dataKey,hide:t.hide,isPanorama:n}),x.createElement(Kq,Ei({},t,{id:a}))))}var o6=x.memo(Fq);o6.displayName="Line";var Zq=["dangerouslySetInnerHTML","ticks"],Qq=["id"],Wq=["domain"],Jq=["domain"];function Wm(){return Wm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Wm.apply(null,arguments)}function pf(e,t){if(e==null)return{};var n,a,o=eH(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function eH(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function tH(e){var t=Kt();return x.useLayoutEffect(()=>(t(eI(e)),()=>{t(tI(e))}),[e,t]),null}var nH=e=>{var{xAxisId:t,className:n}=e,a=me(JO),o=Tn(),u="xAxis",c=me(E=>Go(E,u,t,o)),f=me(E=>tC(E,u,t,o)),d=me(E=>P$(E,t)),h=me(E=>U$(E,t)),p=me(E=>wj(E,t));if(d==null||h==null||p==null)return null;var{dangerouslySetInnerHTML:m,ticks:y}=e,b=pf(e,Zq),{id:A}=p,S=pf(p,Qq);return x.createElement(V0,Wm({},b,S,{scale:c,x:h.x,y:h.y,width:d.width,height:d.height,className:nt("recharts-".concat(u," ").concat(u),n),viewBox:a,ticks:f}))},rH={allowDataOverflow:yn.allowDataOverflow,allowDecimals:yn.allowDecimals,allowDuplicatedCategory:yn.allowDuplicatedCategory,height:yn.height,hide:!1,mirror:yn.mirror,orientation:yn.orientation,padding:yn.padding,reversed:yn.reversed,scale:yn.scale,tickCount:yn.tickCount,type:yn.type,xAxisId:0},aH=e=>{var t,n,a,o,u,c=Gn(e,rH);return x.createElement(x.Fragment,null,x.createElement(tH,{interval:(t=c.interval)!==null&&t!==void 0?t:"preserveEnd",id:c.xAxisId,scale:c.scale,type:c.type,padding:c.padding,allowDataOverflow:c.allowDataOverflow,domain:c.domain,dataKey:c.dataKey,allowDuplicatedCategory:c.allowDuplicatedCategory,allowDecimals:c.allowDecimals,tickCount:c.tickCount,includeHidden:(n=c.includeHidden)!==null&&n!==void 0?n:!1,reversed:c.reversed,ticks:c.ticks,height:c.height,orientation:c.orientation,mirror:c.mirror,hide:c.hide,unit:c.unit,name:c.name,angle:(a=c.angle)!==null&&a!==void 0?a:0,minTickGap:(o=c.minTickGap)!==null&&o!==void 0?o:5,tick:(u=c.tick)!==null&&u!==void 0?u:!0,tickFormatter:c.tickFormatter}),x.createElement(nH,c))},iH=(e,t)=>{var{domain:n}=e,a=pf(e,Wq),{domain:o}=t,u=pf(t,Jq);return zo(a,u)?Array.isArray(n)&&n.length===2&&Array.isArray(o)&&o.length===2?n[0]===o[0]&&n[1]===o[1]:zo({domain:n},{domain:o}):!1},l6=x.memo(aH,iH);l6.displayName="XAxis";var oH=["dangerouslySetInnerHTML","ticks"],lH=["id"],uH=["domain"],sH=["domain"];function Jm(){return Jm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Jm.apply(null,arguments)}function gf(e,t){if(e==null)return{};var n,a,o=cH(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function cH(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function fH(e){var t=Kt();return x.useLayoutEffect(()=>(t(nI(e)),()=>{t(rI(e))}),[e,t]),null}var dH=e=>{var{yAxisId:t,className:n,width:a,label:o}=e,u=x.useRef(null),c=x.useRef(null),f=me(JO),d=Tn(),h=Kt(),p="yAxis",m=me(D=>Go(D,p,t,d)),y=me(D=>H$(D,t)),b=me(D=>q$(D,t)),A=me(D=>tC(D,p,t,d)),S=me(D=>Sj(D,t));if(x.useLayoutEffect(()=>{if(!(a!=="auto"||!y||H0(o)||x.isValidElement(o)||S==null)){var D=u.current;if(D){var $=D.getCalculatedWidth();Math.round(y.width)!==Math.round($)&&h(aI({id:t,width:$}))}}},[A,y,h,o,t,a,S]),y==null||b==null||S==null)return null;var{dangerouslySetInnerHTML:E,ticks:j}=e,M=gf(e,oH),{id:k}=S,R=gf(S,lH);return x.createElement(V0,Jm({},M,R,{ref:u,labelRef:c,scale:m,x:b.x,y:b.y,tickTextProps:a==="auto"?{width:void 0}:{width:a},width:y.width,height:y.height,className:nt("recharts-".concat(p," ").concat(p),n),viewBox:f,ticks:A}))},hH={allowDataOverflow:bn.allowDataOverflow,allowDecimals:bn.allowDecimals,allowDuplicatedCategory:bn.allowDuplicatedCategory,hide:!1,mirror:bn.mirror,orientation:bn.orientation,padding:bn.padding,reversed:bn.reversed,scale:bn.scale,tickCount:bn.tickCount,type:bn.type,width:bn.width,yAxisId:0},pH=e=>{var t,n,a,o,u,c=Gn(e,hH);return x.createElement(x.Fragment,null,x.createElement(fH,{interval:(t=c.interval)!==null&&t!==void 0?t:"preserveEnd",id:c.yAxisId,scale:c.scale,type:c.type,domain:c.domain,allowDataOverflow:c.allowDataOverflow,dataKey:c.dataKey,allowDuplicatedCategory:c.allowDuplicatedCategory,allowDecimals:c.allowDecimals,tickCount:c.tickCount,padding:c.padding,includeHidden:(n=c.includeHidden)!==null&&n!==void 0?n:!1,reversed:c.reversed,ticks:c.ticks,width:c.width,orientation:c.orientation,mirror:c.mirror,hide:c.hide,unit:c.unit,name:c.name,angle:(a=c.angle)!==null&&a!==void 0?a:0,minTickGap:(o=c.minTickGap)!==null&&o!==void 0?o:5,tick:(u=c.tick)!==null&&u!==void 0?u:!0,tickFormatter:c.tickFormatter}),x.createElement(dH,c))},gH=(e,t)=>{var{domain:n}=e,a=gf(e,uH),{domain:o}=t,u=gf(t,sH);return zo(a,u)?Array.isArray(n)&&n.length===2&&Array.isArray(o)&&o.length===2?n[0]===o[0]&&n[1]===o[1]:zo({domain:n},{domain:o}):!1},u6=x.memo(pH,gH);u6.displayName="YAxis";var Jg={exports:{}},em={};/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var LE;function mH(){if(LE)return em;LE=1;var e=bf();function t(d,h){return d===h&&(d!==0||1/d===1/h)||d!==d&&h!==h}var n=typeof Object.is=="function"?Object.is:t,a=e.useSyncExternalStore,o=e.useRef,u=e.useEffect,c=e.useMemo,f=e.useDebugValue;return em.useSyncExternalStoreWithSelector=function(d,h,p,m,y){var b=o(null);if(b.current===null){var A={hasValue:!1,value:null};b.current=A}else A=b.current;b=c(function(){function E(D){if(!j){if(j=!0,M=D,D=m(D),y!==void 0&&A.hasValue){var $=A.value;if(y($,D))return k=$}return k=D}if($=k,n(M,D))return $;var B=m(D);return y!==void 0&&y($,B)?(M=D,$):(M=D,k=B)}var j=!1,M,k,R=p===void 0?null:p;return[function(){return E(h())},R===null?void 0:function(){return E(R())}]},[h,p,m,y]);var S=a(d,b[0],b[1]);return u(function(){A.hasValue=!0,A.value=S},[S]),f(S),S},em}var BE;function vH(){return BE||(BE=1,Jg.exports=mH()),Jg.exports}vH();function yH(e){e()}function bH(){let e=null,t=null;return{clear(){e=null,t=null},notify(){yH(()=>{let n=e;for(;n;)n.callback(),n=n.next})},get(){const n=[];let a=e;for(;a;)n.push(a),a=a.next;return n},subscribe(n){let a=!0;const o=t={callback:n,next:null,prev:t};return o.prev?o.prev.next=o:e=o,function(){!a||e===null||(a=!1,o.next?o.next.prev=o.prev:t=o.prev,o.prev?o.prev.next=o.next:e=o.next)}}}}var UE={notify(){},get:()=>[]};function xH(e,t){let n,a=UE,o=0,u=!1;function c(S){p();const E=a.subscribe(S);let j=!1;return()=>{j||(j=!0,E(),m())}}function f(){a.notify()}function d(){A.onStateChange&&A.onStateChange()}function h(){return u}function p(){o++,n||(n=e.subscribe(d),a=bH())}function m(){o--,n&&o===0&&(n(),n=void 0,a.clear(),a=UE)}function y(){u||(u=!0,p())}function b(){u&&(u=!1,m())}const A={addNestedSub:c,notifyNestedSubs:f,handleChangeWrapper:d,isSubscribed:h,trySubscribe:y,tryUnsubscribe:b,getListeners:()=>a};return A}var wH=()=>typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",SH=wH(),EH=()=>typeof navigator<"u"&&navigator.product==="ReactNative",AH=EH(),OH=()=>SH||AH?x.useLayoutEffect:x.useEffect,TH=OH(),tm=Symbol.for("react-redux-context"),nm=typeof globalThis<"u"?globalThis:{};function jH(){if(!x.createContext)return{};const e=nm[tm]??(nm[tm]=new Map);let t=e.get(x.createContext);return t||(t=x.createContext(null),e.set(x.createContext,t)),t}var CH=jH();function MH(e){const{children:t,context:n,serverState:a,store:o}=e,u=x.useMemo(()=>{const d=xH(o);return{store:o,subscription:d,getServerState:a?()=>a:void 0}},[o,a]),c=x.useMemo(()=>o.getState(),[o]);TH(()=>{const{subscription:d}=u;return d.onStateChange=d.notifyNestedSubs,d.trySubscribe(),c!==o.getState()&&d.notifyNestedSubs(),()=>{d.tryUnsubscribe(),d.onStateChange=void 0}},[u,c]);const f=n||CH;return x.createElement(f.Provider,{value:u},t)}var kH=MH,_H=(e,t)=>t,Z0=X([_H,rt,vj,Ot,bC,la,VL,It],JL),Q0=e=>{var t=e.currentTarget.getBoundingClientRect(),n=t.width/e.currentTarget.offsetWidth,a=t.height/e.currentTarget.offsetHeight;return{chartX:Math.round((e.clientX-t.left)/n),chartY:Math.round((e.clientY-t.top)/a)}},s6=Hn("mouseClick"),c6=Au();c6.startListening({actionCreator:s6,effect:(e,t)=>{var n=e.payload,a=Z0(t.getState(),Q0(n));a?.activeIndex!=null&&t.dispatch(tL({activeIndex:a.activeIndex,activeDataKey:void 0,activeCoordinate:a.activeCoordinate}))}});var ev=Hn("mouseMove"),f6=Au();f6.startListening({actionCreator:ev,effect:(e,t)=>{var n=e.payload,a=t.getState(),o=z0(a,a.tooltip.settings.shared),u=Z0(a,Q0(n));o==="axis"&&(u?.activeIndex!=null?t.dispatch(cC({activeIndex:u.activeIndex,activeDataKey:void 0,activeCoordinate:u.activeCoordinate})):t.dispatch(sC()))}});var IE={accessibilityLayer:!0,barCategoryGap:"10%",barGap:4,barSize:void 0,className:void 0,maxBarSize:void 0,stackOffset:"none",syncId:void 0,syncMethod:"index"},d6=On({name:"rootProps",initialState:IE,reducers:{updateOptions:(e,t)=>{var n;e.accessibilityLayer=t.payload.accessibilityLayer,e.barCategoryGap=t.payload.barCategoryGap,e.barGap=(n=t.payload.barGap)!==null&&n!==void 0?n:IE.barGap,e.barSize=t.payload.barSize,e.maxBarSize=t.payload.maxBarSize,e.stackOffset=t.payload.stackOffset,e.syncId=t.payload.syncId,e.syncMethod=t.payload.syncMethod,e.className=t.payload.className}}}),DH=d6.reducer,{updateOptions:zH}=d6.actions,h6=On({name:"polarOptions",initialState:null,reducers:{updatePolarOptions:(e,t)=>t.payload}}),{updatePolarOptions:sK}=h6.actions,PH=h6.reducer,p6=Hn("keyDown"),g6=Hn("focus"),W0=Au();W0.startListening({actionCreator:p6,effect:(e,t)=>{var n=t.getState(),a=n.rootProps.accessibilityLayer!==!1;if(a){var{keyboardInteraction:o}=n.tooltip,u=e.payload;if(!(u!=="ArrowRight"&&u!=="ArrowLeft"&&u!=="Enter")){var c=Number(P0(o,Ko(n))),f=la(n);if(u==="Enter"){var d=cf(n,"axis","hover",String(o.index));t.dispatch(Xm({active:!o.active,activeIndex:o.index,activeDataKey:o.dataKey,activeCoordinate:d}));return}var h=K$(n),p=h==="left-to-right"?1:-1,m=u==="ArrowRight"?1:-1,y=c+m*p;if(!(f==null||y>=f.length||y<0)){var b=cf(n,"axis","hover",String(y));t.dispatch(Xm({active:!0,activeIndex:y.toString(),activeDataKey:void 0,activeCoordinate:b}))}}}}});W0.startListening({actionCreator:g6,effect:(e,t)=>{var n=t.getState(),a=n.rootProps.accessibilityLayer!==!1;if(a){var{keyboardInteraction:o}=n.tooltip;if(!o.active&&o.index==null){var u="0",c=cf(n,"axis","hover",String(u));t.dispatch(Xm({activeDataKey:void 0,active:!0,activeIndex:u,activeCoordinate:c}))}}}});var $n=Hn("externalEvent"),m6=Au();m6.startListening({actionCreator:$n,effect:(e,t)=>{if(e.payload.handler!=null){var n=t.getState(),a={activeCoordinate:LL(n),activeDataKey:NL(n),activeIndex:bu(n),activeLabel:SC(n),activeTooltipIndex:bu(n),isTooltipActive:BL(n)};e.payload.handler(a,e.payload.reactEvent)}}});var RH=X([Xo],e=>e.tooltipItemPayloads),NH=X([RH,Pu,(e,t,n)=>t,(e,t,n)=>n],(e,t,n,a)=>{var o=e.find(f=>f.settings.dataKey===a);if(o!=null){var{positions:u}=o;if(u!=null){var c=t(u,n);return c}}}),v6=Hn("touchMove"),y6=Au();y6.startListening({actionCreator:v6,effect:(e,t)=>{var n=e.payload,a=t.getState(),o=z0(a,a.tooltip.settings.shared);if(o==="axis"){var u=Z0(a,Q0({clientX:n.touches[0].clientX,clientY:n.touches[0].clientY,currentTarget:n.currentTarget}));u?.activeIndex!=null&&t.dispatch(cC({activeIndex:u.activeIndex,activeDataKey:void 0,activeCoordinate:u.activeCoordinate}))}else if(o==="item"){var c,f=n.touches[0],d=document.elementFromPoint(f.clientX,f.clientY);if(!d||!d.getAttribute)return;var h=d.getAttribute(aR),p=(c=d.getAttribute(iR))!==null&&c!==void 0?c:void 0,m=NH(t.getState(),h,p);t.dispatch(eL({activeDataKey:p,activeIndex:h,activeCoordinate:m}))}}});var $H=EO({brush:AI,cartesianAxis:iI,chartData:mB,errorBars:gI,graphicalItems:VU,layout:kP,legend:$R,options:fB,polarAxis:RU,polarOptions:PH,referenceElements:_I,rootProps:DH,tooltip:nL}),LH=function(t){return tP({reducer:$H,preloadedState:t,middleware:n=>n({serializableCheck:!1}).concat([c6.middleware,f6.middleware,W0.middleware,m6.middleware,y6.middleware]),enhancers:n=>{var a=n;return typeof n=="function"&&(a=n()),a.concat(RO({type:"raf"}))},devTools:Lo.devToolsEnabled})};function BH(e){var{preloadedState:t,children:n,reduxStoreName:a}=e,o=Tn(),u=x.useRef(null);if(o)return n;u.current==null&&(u.current=LH(t));var c=Nv;return x.createElement(kH,{context:c,store:u.current},n)}function UH(e){var{layout:t,margin:n}=e,a=Kt(),o=Tn();return x.useEffect(()=>{o||(a(jP(t)),a(TP(n)))},[a,o,t,n]),null}function IH(e){var t=Kt();return x.useEffect(()=>{t(zH(e))},[t,e]),null}var qH=["children"];function HH(e,t){if(e==null)return{};var n,a,o=YH(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function YH(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function mf(){return mf=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},mf.apply(null,arguments)}var GH={width:"100%",height:"100%",display:"block"},XH=x.forwardRef((e,t)=>{var n=aT(),a=iT(),o=lT();if(!Mo(n)||!Mo(a))return null;var{children:u,otherAttributes:c,title:f,desc:d}=e,h,p;return typeof c.tabIndex=="number"?h=c.tabIndex:h=o?0:void 0,typeof c.role=="string"?p=c.role:p=o?"application":void 0,x.createElement(XA,mf({},c,{title:f,desc:d,role:p,tabIndex:h,width:n,height:a,style:GH,ref:t}),u)}),KH=e=>{var{children:t}=e,n=me($f);if(!n)return null;var{width:a,height:o,y:u,x:c}=n;return x.createElement(XA,{width:a,height:o,x:c,y:u},t)},qE=x.forwardRef((e,t)=>{var{children:n}=e,a=HH(e,qH),o=Tn();return o?x.createElement(KH,null,n):x.createElement(XH,mf({ref:t},a),n)});function VH(){var e=Kt(),[t,n]=x.useState(null),a=me(rR);return x.useEffect(()=>{if(t!=null){var o=t.getBoundingClientRect(),u=o.width/t.offsetWidth;cn(u)&&u!==a&&e(MP(u))}},[t,e,a]),n}function HE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function FH(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?HE(Object(n),!0).forEach(function(a){ZH(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):HE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function ZH(e,t,n){return(t=QH(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function QH(e){var t=WH(e,"string");return typeof t=="symbol"?t:t+""}function WH(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Ai(){return Ai=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Ai.apply(null,arguments)}var JH=()=>(OB(),null);function vf(e){if(typeof e=="number")return e;if(typeof e=="string"){var t=parseFloat(e);if(!Number.isNaN(t))return t}return 0}var eY=x.forwardRef((e,t)=>{var n,a,o=x.useRef(null),[u,c]=x.useState({containerWidth:vf((n=e.style)===null||n===void 0?void 0:n.width),containerHeight:vf((a=e.style)===null||a===void 0?void 0:a.height)}),f=x.useCallback((h,p)=>{c(m=>{var y=Math.round(h),b=Math.round(p);return m.containerWidth===y&&m.containerHeight===b?m:{containerWidth:y,containerHeight:b}})},[]),d=x.useCallback(h=>{if(typeof t=="function"&&t(h),h!=null){var{width:p,height:m}=h.getBoundingClientRect();f(p,m);var y=A=>{var{width:S,height:E}=A[0].contentRect;f(S,E)},b=new ResizeObserver(y);b.observe(h),o.current=b}},[t,f]);return x.useEffect(()=>()=>{var h=o.current;h?.disconnect()},[f]),x.createElement(x.Fragment,null,x.createElement(Bf,{width:u.containerWidth,height:u.containerHeight}),x.createElement("div",Ai({ref:d},e)))}),tY=x.forwardRef((e,t)=>{var{width:n,height:a}=e,[o,u]=x.useState({containerWidth:vf(n),containerHeight:vf(a)}),c=x.useCallback((d,h)=>{u(p=>{var m=Math.round(d),y=Math.round(h);return p.containerWidth===m&&p.containerHeight===y?p:{containerWidth:m,containerHeight:y}})},[]),f=x.useCallback(d=>{if(typeof t=="function"&&t(d),d!=null){var{width:h,height:p}=d.getBoundingClientRect();c(h,p)}},[t,c]);return x.createElement(x.Fragment,null,x.createElement(Bf,{width:o.containerWidth,height:o.containerHeight}),x.createElement("div",Ai({ref:f},e)))}),nY=x.forwardRef((e,t)=>{var{width:n,height:a}=e;return x.createElement(x.Fragment,null,x.createElement(Bf,{width:n,height:a}),x.createElement("div",Ai({ref:t},e)))}),rY=x.forwardRef((e,t)=>{var{width:n,height:a}=e;return Zr(n)||Zr(a)?x.createElement(tY,Ai({},e,{ref:t})):x.createElement(nY,Ai({},e,{ref:t}))});function aY(e){return e===!0?eY:rY}var iY=x.forwardRef((e,t)=>{var{children:n,className:a,height:o,onClick:u,onContextMenu:c,onDoubleClick:f,onMouseDown:d,onMouseEnter:h,onMouseLeave:p,onMouseMove:m,onMouseUp:y,onTouchEnd:b,onTouchMove:A,onTouchStart:S,style:E,width:j,responsive:M,dispatchTouchEvents:k=!0}=e,R=x.useRef(null),D=Kt(),[$,B]=x.useState(null),[Y,F]=x.useState(null),ie=VH(),Q=Hv(),re=Q?.width>0?Q.width:j,se=Q?.height>0?Q.height:o,ge=x.useCallback(te=>{ie(te),typeof t=="function"&&t(te),B(te),F(te),te!=null&&(R.current=te)},[ie,t,B,F]),ve=x.useCallback(te=>{D(s6(te)),D($n({handler:u,reactEvent:te}))},[D,u]),L=x.useCallback(te=>{D(ev(te)),D($n({handler:h,reactEvent:te}))},[D,h]),K=x.useCallback(te=>{D(sC()),D($n({handler:p,reactEvent:te}))},[D,p]),le=x.useCallback(te=>{D(ev(te)),D($n({handler:m,reactEvent:te}))},[D,m]),ue=x.useCallback(()=>{D(g6())},[D]),Ae=x.useCallback(te=>{D(p6(te.key))},[D]),Re=x.useCallback(te=>{D($n({handler:c,reactEvent:te}))},[D,c]),Ce=x.useCallback(te=>{D($n({handler:f,reactEvent:te}))},[D,f]),Te=x.useCallback(te=>{D($n({handler:d,reactEvent:te}))},[D,d]),Ge=x.useCallback(te=>{D($n({handler:y,reactEvent:te}))},[D,y]),Ie=x.useCallback(te=>{D($n({handler:S,reactEvent:te}))},[D,S]),qt=x.useCallback(te=>{k&&D(v6(te)),D($n({handler:A,reactEvent:te}))},[D,k,A]),Vt=x.useCallback(te=>{D($n({handler:b,reactEvent:te}))},[D,b]),Ft=aY(M);return x.createElement(CC.Provider,{value:$},x.createElement(hz.Provider,{value:Y},x.createElement(Ft,{width:re??E?.width,height:se??E?.height,className:nt("recharts-wrapper",a),style:FH({position:"relative",cursor:"default",width:re,height:se},E),onClick:ve,onContextMenu:Re,onDoubleClick:Ce,onFocus:ue,onKeyDown:Ae,onMouseDown:Te,onMouseEnter:L,onMouseLeave:K,onMouseMove:le,onMouseUp:Ge,onTouchEnd:Vt,onTouchMove:qt,onTouchStart:Ie,ref:ge},x.createElement(JH,null),n)))}),oY=["width","height","responsive","children","className","style","compact","title","desc"];function lY(e,t){if(e==null)return{};var n,a,o=uY(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function uY(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var sY=x.forwardRef((e,t)=>{var{width:n,height:a,responsive:o,children:u,className:c,style:f,compact:d,title:h,desc:p}=e,m=lY(e,oY),y=br(m);return d?x.createElement(x.Fragment,null,x.createElement(Bf,{width:n,height:a}),x.createElement(qE,{otherAttributes:y,title:h,desc:p},u)):x.createElement(iY,{className:c,style:f,width:n,height:a,responsive:o,onClick:e.onClick,onMouseLeave:e.onMouseLeave,onMouseEnter:e.onMouseEnter,onMouseMove:e.onMouseMove,onMouseDown:e.onMouseDown,onMouseUp:e.onMouseUp,onContextMenu:e.onContextMenu,onDoubleClick:e.onDoubleClick,onTouchStart:e.onTouchStart,onTouchMove:e.onTouchMove,onTouchEnd:e.onTouchEnd},x.createElement(qE,{otherAttributes:y,title:h,desc:p,ref:t},x.createElement(zI,null,u)))});function tv(){return tv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},tv.apply(null,arguments)}var cY={top:5,right:5,bottom:5,left:5},fY={accessibilityLayer:!0,layout:"horizontal",stackOffset:"none",barCategoryGap:"10%",barGap:4,margin:cY,reverseStackOrder:!1,syncMethod:"index",responsive:!1},dY=x.forwardRef(function(t,n){var a,o=Gn(t.categoricalChartProps,fY),{chartName:u,defaultTooltipEventType:c,validateTooltipEventTypes:f,tooltipPayloadSearcher:d,categoricalChartProps:h}=t,p={chartName:u,defaultTooltipEventType:c,validateTooltipEventTypes:f,tooltipPayloadSearcher:d,eventEmitter:void 0};return x.createElement(BH,{preloadedState:{options:p},reduxStoreName:(a=h.id)!==null&&a!==void 0?a:u},x.createElement(EI,{chartData:h.data}),x.createElement(UH,{layout:o.layout,margin:o.margin}),x.createElement(IH,{accessibilityLayer:o.accessibilityLayer,barCategoryGap:o.barCategoryGap,maxBarSize:o.maxBarSize,stackOffset:o.stackOffset,barGap:o.barGap,barSize:o.barSize,syncId:o.syncId,syncMethod:o.syncMethod,className:o.className}),x.createElement(sY,tv({},o,{ref:n})))}),hY=["axis"],pY=x.forwardRef((e,t)=>x.createElement(dY,{chartName:"LineChart",defaultTooltipEventType:"axis",validateTooltipEventTypes:hY,tooltipPayloadSearcher:sB,categoricalChartProps:e,ref:t}));const YE=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,GE=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`,gY=O.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
`,mY=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`,vY=O.div`
  font-size: 12px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
`,rm=O.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;

  &:last-child {
    margin-bottom: 0;
  }
`,am=O.span`
  font-weight: 600;
  color: #1f2937;
`,yY=e=>{const{active:t,payload:n}=e;if(!t||!n||!n.length)return null;const a=n[0].payload;return w.jsxs(mY,{children:[w.jsxs(vY,{children:["Session ",a.sessionNumber]}),w.jsxs(rm,{children:["Date: ",w.jsx(am,{children:a.date})]}),w.jsxs(rm,{children:["Average:"," ",w.jsx(am,{children:a.averagePerArrow.toFixed(2)})]}),w.jsxs(rm,{children:["Score: ",w.jsx(am,{children:a.totalScore})," (",a.arrowCount," arrows)"]})]})},bY=({sessions:e,onSessionClick:t})=>{const n=e.map((o,u)=>({sessionNumber:u+1,averagePerArrow:o.average,sessionId:o.id,date:new Date(o.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric"}),totalScore:o.totalScore,arrowCount:o.arrowCount})).reverse(),a=o=>{t&&t(o.sessionId)};return e.length===0?w.jsxs(YE,{children:[w.jsx(GE,{children:"Session Consistency"}),w.jsx(gY,{children:"No session data available. Start recording sessions to see your consistency trends!"})]}):w.jsxs(YE,{children:[w.jsx(GE,{children:"Session Consistency"}),w.jsx(DR,{width:"100%",height:300,children:w.jsxs(pY,{data:n,margin:{top:5,right:20,left:0,bottom:5},children:[w.jsx(JC,{strokeDasharray:"3 3",stroke:"#e5e7eb"}),w.jsx(l6,{dataKey:"sessionNumber",label:{value:"Session Number",position:"insideBottom",offset:-5,style:{fontSize:12,fill:"#6b7280"}},tick:{fontSize:12,fill:"#6b7280"},stroke:"#9ca3af"}),w.jsx(u6,{label:{value:"Average Per Arrow",angle:-90,position:"insideLeft",style:{fontSize:12,fill:"#6b7280"}},tick:{fontSize:12,fill:"#6b7280"},stroke:"#9ca3af",domain:[0,10]}),w.jsx(zB,{content:w.jsx(yY,{}),cursor:{stroke:"#3b82f6",strokeWidth:2}}),w.jsx(o6,{type:"monotone",dataKey:"averagePerArrow",stroke:"#3b82f6",strokeWidth:2,dot:{fill:"#3b82f6",r:4,cursor:t?"pointer":"default"},activeDot:{r:6,fill:"#2563eb",cursor:t?"pointer":"default",onClick:o=>{t&&o&&typeof o=="object"&&a(o)}}})]})})]})},xY=O.div`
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
`,wY=O.svg`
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
`,nu=O.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`,SY=O.circle`
  stroke: ${e=>e.$isMiss?"#9ca3af":e.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${e=>e.$isMiss?"#6b7280":e.$isX?"#ff0000":"#ff6b6b"};
  opacity: ${e=>e.$isMiss?.7:.9};
`,EY=O.text`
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
`,AY=O.circle`
  fill: none;
  stroke: ${Oo.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`,nv=({size:e,arrows:t,width:n=300,height:a=300,showNumbers:o=!0,showArrowScores:u=!0,expansionFactor:c=1.5,centroid:f=null,"data-testid":d})=>{const h=ou[e],p=n*c,m=a*c,y=p/2,b=m/2,A=n/h.totalDiameter,S=[...h.rings].sort((E,j)=>j.outerRadius-E.outerRadius);return w.jsx(xY,{"data-testid":d,children:w.jsxs(wY,{width:p,height:m,viewBox:`0 0 ${p} ${m}`,children:[w.jsx("circle",{cx:y,cy:b,r:h.totalDiameter/2*A,fill:"#ffffff"}),S.map(E=>w.jsx("g",{children:w.jsx("circle",{cx:y,cy:b,r:E.outerRadius*A,fill:E.color,stroke:Oo.RING_LINE,strokeWidth:E.ring%2===1?2:1})},E.ring)),w.jsx(AY,{cx:y,cy:b,r:h.xRingRadius*A}),o&&h.rings.map(E=>{const j=(E.innerRadius+E.outerRadius)/2*A,M=E.color===Oo.WHITE?"#000000":"#ffffff",k=14;return w.jsxs("g",{children:[w.jsx(nu,{x:y,y:b-j,fontSize:k,fill:M,children:E.score}),w.jsx(nu,{x:y,y:b+j,fontSize:k,fill:M,children:E.score}),w.jsx(nu,{x:y-j,y:b,fontSize:k,fill:M,children:E.score}),w.jsx(nu,{x:y+j,y:b,fontSize:k,fill:M,children:E.score})]},`text-${E.ring}`)}),w.jsx(nu,{x:y,y:b,fontSize:12,fill:"#000000",fontWeight:"bold",children:"X"}),t.map(E=>{const j=lm(E.x,E.y,n,a,e),M=j.x+(p-n)/2,k=j.y+(m-a)/2;return w.jsxs("g",{"data-arrow":"true",children:[w.jsx(SY,{cx:M,cy:k,r:6,$isX:E.isX,$isMiss:E.isMiss,"data-arrow":"true"}),u&&w.jsx(EY,{x:M,y:k,$isMiss:E.isMiss,children:E.isMiss?"M":E.isX?"X":E.score})]},E.id)}),f&&(()=>{const E=lm(f.x,f.y,n,a,e),j=E.x+(p-n)/2,M=E.y+(m-a)/2;return w.jsxs("g",{"data-testid":"group-centre-marker",pointerEvents:"none",opacity:.75,children:[w.jsx("line",{x1:j-12,y1:M,x2:j+12,y2:M,stroke:"#111827",strokeWidth:2}),w.jsx("line",{x1:j,y1:M-12,x2:j,y2:M+12,stroke:"#111827",strokeWidth:2}),w.jsx("circle",{cx:j,cy:M,r:5,fill:"none",stroke:"#ffffff",strokeWidth:2})]})})()]})})},XE=O.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,yc=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #3b82f6;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
`,bc=O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`,xc=O.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 4px;
`,wc=O.span`
  cursor: help;
  color: #9ca3af;
  font-size: 14px;
`,Sc=O.div`
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
`,Ec=O.span`
  font-size: 16px;
  font-weight: 600;
  color: #6b7280;
  margin-left: 4px;
`,OY=O.div`
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-transform: capitalize;
  background: ${e=>{switch(e.$assessment){case"excellent":return"#d1fae5";case"good":return"#dbeafe";case"fair":return"#fef3c7";case"needs-work":return"#fee2e2";default:return"#f3f4f6"}}};
  color: ${e=>{switch(e.$assessment){case"excellent":return"#065f46";case"good":return"#1e40af";case"fair":return"#92400e";case"needs-work":return"#991b1b";default:return"#374151"}}};
`,TY=O.div`
  margin-top: 4px;
`,jY=O.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`,CY=O.div`
  font-size: 13px;
  color: #6b7280;
  text-align: center;
`,MY=O.div`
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
`,Ac=O.div`
  position: relative;
`,kY=({metrics:e})=>{const[t,n]=x.useState(null),a=c=>f=>{const d=f.currentTarget.getBoundingClientRect();n({text:c,x:d.left+d.width/2,y:d.top-10})},o=()=>{n(null)};if(!e)return w.jsx(XE,{children:w.jsxs(jY,{children:["Select a session to view grouping analysis.",w.jsx("br",{}),"Requires at least 3 arrows to calculate grouping metrics."]})});const u=c=>c.toFixed(2);return w.jsxs(XE,{children:[w.jsx(Ac,{children:w.jsxs(yc,{children:[w.jsx(bc,{children:w.jsxs(xc,{children:["Mean Radius (MR)",w.jsx(wc,{onMouseEnter:a("Average distance of all arrows from the group center"),onMouseLeave:o,children:"ⓘ"})]})}),w.jsxs(Sc,{children:[u(e.meanRadius),w.jsx(Ec,{children:"cm"})]})]})}),w.jsx(Ac,{children:w.jsxs(yc,{children:[w.jsx(bc,{children:w.jsxs(xc,{children:["CEP",w.jsx(wc,{onMouseEnter:a("Circular Error Probable: radius containing 50% of arrows (≈ 0.94 × MR)"),onMouseLeave:o,children:"ⓘ"})]})}),w.jsxs(Sc,{children:[u(e.cep),w.jsx(Ec,{children:"cm"})]})]})}),w.jsx(Ac,{children:w.jsxs(yc,{children:[w.jsx(bc,{children:w.jsxs(xc,{children:["Radial SD",w.jsx(wc,{onMouseEnter:a("Standard deviation of arrow distances from center"),onMouseLeave:o,children:"ⓘ"})]})}),w.jsxs(Sc,{children:[u(e.radialStdDev),w.jsx(Ec,{children:"cm"})]})]})}),w.jsx(Ac,{children:w.jsxs(yc,{children:[w.jsx(bc,{children:w.jsxs(xc,{children:["Extreme Spread",w.jsx(wc,{onMouseEnter:a("Maximum distance between any two arrows in the group"),onMouseLeave:o,children:"ⓘ"})]})}),w.jsxs(Sc,{children:[u(e.extremeSpread),w.jsx(Ec,{children:"cm"})]})]})}),e.missCount?w.jsxs(CY,{"data-testid":"grouping-miss-count",children:[e.missCount," ",e.missCount===1?"miss":"misses"," not included in these metrics"]}):null,w.jsx(TY,{children:w.jsx(OY,{$assessment:e.assessment,children:e.assessment.replace("-"," ")})}),t&&w.jsx(MY,{style:{left:t.x,top:t.y,transform:"translateX(-50%) translateY(-100%)"},children:t.text})]})},b6=6,_Y=3,DY=.01,zY=new Set(["recurve","compound"]);function PY(e){return e.every(t=>t===void 0||zY.has(t))}function RY(e,t){return e/2*(Math.pow(t,-2/e)-1)}function NY(e){const{x:t,y:n}=e.centroid,a=Math.hypot(t,n),o=$Y(t,n),{vertical:u,horizontal:c}=LY(a,o),f=e.arrowCount,d=(Hk[e.targetSize]??40)/20,h=f>=b6,p=e.radialStdDev>0?(f-1)*a*a/(e.radialStdDev*e.radialStdDev):a>0?1/0:0,m=f>=2&&p>RY(2*(f-1),DY)&&a>=d/4,y=h&&m,b=[u,c].filter(Boolean).join("-"),A=[u==="high"?"up":u==="low"?"down":null,c].filter(Boolean),S=[u==="high"?"down":u==="low"?"up":null,c==="left"?"right":c==="right"?"left":null].filter(Boolean),E=e.sighted??!0;return{dx:t,dy:n,distance:a,clock:o,vertical:u,horizontal:c,meaningful:y,reason:h?m?null:"centred":"too-few-arrows",description:y?`Group is ${a.toFixed(1)} cm ${b} (${o} o'clock)`:null,hint:y?E?`Move sight ${A.join(" and ")}`:`Aim ${S.join(" and ")}`:null}}function $Y(e,t){if(e===0&&t===0)return 12;const n=Math.atan2(e,-t),a=Math.round((n+2*Math.PI)%(2*Math.PI)/(Math.PI/6));return a===0?12:a}function LY(e,t){if(e===0)return{vertical:null,horizontal:null};const n=t===3||t===9?null:t>=4&&t<=8?"low":"high",a=t===12||t===6?null:t<6?"right":"left";return{vertical:n,horizontal:a}}const BY=O.div`
  margin-top: 16px;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
`,UY=O.div`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 8px;
`,KE=O.div`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
`,IY=O.div`
  margin-top: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #1d4ed8;
`,im=O.div`
  margin-top: 8px;
  font-size: 13px;
  color: #6b7280;
`,qY=({group:e,sighted:t})=>{const n=NY({...e,sighted:t}),a=e.missCount>0?w.jsxs(im,{"data-testid":"group-offset-misses",children:[e.missCount," ",e.missCount===1?"miss is":"misses are"," not included: the true offset may be larger."]}):null;return w.jsxs(BY,{"data-testid":"group-offset-card",children:[w.jsxs(UY,{children:["Group centre (",e.targetSize," at ",e.distance,")"]}),n.meaningful?w.jsxs(w.Fragment,{children:[w.jsx(KE,{"data-testid":"group-offset",children:n.description}),w.jsx(IY,{"data-testid":"sight-hint",children:n.hint}),w.jsxs(im,{children:[t?"Move the sight toward the group.":"No sight on this bow: move your point of aim away from the group."," ","Check with another end before a big change; ends shot before and after a change in this session are averaged together."]}),a]}):w.jsxs(w.Fragment,{children:[w.jsxs(KE,{"data-testid":"group-offset",children:[n.distance.toFixed(1)," cm from the X (",n.clock," ","o'clock)"]}),w.jsx(im,{"data-testid":"sight-hint-unavailable",children:n.reason==="too-few-arrows"?`${t?"A sight":"An aiming"} hint needs at least ${b6} arrows on this face and distance.`:`Not clearly off centre for a group this scattered: no ${t?"sight":"aim"} change needed yet.`}),a]})]})};function Oc(e){return`${e.distance}|${e.targetSize}`}const VE=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,FE=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`,ZE=O.div`
  margin-bottom: 20px;
`,QE=O.select`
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
`,HY=O.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`,YY=O.div`
  display: flex;
  flex-direction: column;
`,GY=O.div`
  display: flex;
  flex-direction: column;
`,XY=O.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`,KY=O.div`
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
`,VY=({data:e})=>{const[t,n]=x.useState(""),[a,o]=x.useState(""),u=e.sessions.filter(S=>{const E=e.groupingMetrics[S.id];return E&&E.arrowCount>=3});yr.useEffect(()=>{u.length>0&&!t&&n(u[0].id)},[u,t]);const c=u.find(S=>S.id===t),d=(c?e.groupingMetrics[c.id]:void 0)?.groups??[],h=d.find(S=>Oc(S)===a)??d[0]??null,p=h?(c?.ends??[]).filter(S=>S.arrows.length>0&&(S.targetSize??"40cm")===h.targetSize&&(S.distance?.label??"unknown")===h.distance):[],m=p.flatMap(S=>S.arrows).filter(S=>!S.isMiss&&S.score>0),y=PY(p.map(S=>S.bowType)),b=!!h&&h.arrowCount>=_Y,A=h?.targetSize??"40cm";return u.length===0?w.jsxs(VE,{children:[w.jsx(FE,{children:"Grouping Analysis"}),w.jsxs(XY,{children:["No sessions with sufficient data for grouping analysis.",w.jsx("br",{}),"Grouping metrics require at least 3 arrows per session."]})]}):w.jsxs(VE,{children:[w.jsx(FE,{children:"Grouping Analysis"}),w.jsx(ZE,{children:w.jsx(QE,{value:t,onChange:S=>{n(S.target.value),o("")},children:u.map((S,E)=>{const j=new Date(S.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});return w.jsxs("option",{value:S.id,children:["Session ",u.length-E,": ",j," (",S.arrowCount," arrows, ",S.totalScore," points)"]},S.id)})})}),d.length>1&&w.jsx(ZE,{children:w.jsx(QE,{"aria-label":"Face and distance","data-testid":"grouping-face-select",value:h?Oc(h):"",onChange:S=>o(S.target.value),children:d.map(S=>w.jsxs("option",{value:Oc(S),children:[S.targetSize," at ",S.distance," (",S.arrowCount," ","arrows)"]},Oc(S)))})}),w.jsxs(HY,{children:[w.jsx(YY,{children:w.jsx(KY,{children:c&&w.jsx(nv,{size:A,arrows:m,width:400,height:400,showNumbers:!1,showArrowScores:!0,centroid:b&&h?h.centroid:null})})}),w.jsxs(GY,{children:[w.jsx(kY,{metrics:h&&h.arrowCount>=3?h:null}),b&&h&&w.jsx(qY,{group:h,sighted:y})]})]})]})},FY=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,ZY=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`,QY=O.div`
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`,om=O.h4`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin: 0 0 8px 0;
`,WY=O.div`
  display: grid;
  grid-template-columns: 28px 1fr 72px;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #374151;
  margin-bottom: 4px;
`,JY=O.div`
  background: #f3f4f6;
  border-radius: 4px;
  height: 14px;
  overflow: hidden;
`,eG=O.div`
  width: ${e=>e.$width}%;
  height: 100%;
  background: ${e=>e.$color};
`,tG=O.span`
  text-align: right;
  font-variant-numeric: tabular-nums;
`,nG=O.table`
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
`,WE=O.p`
  font-size: 12px;
  color: #6b7280;
  margin: 8px 0 0 0;
`,rG=O.p`
  font-size: 14px;
  color: #374151;
  margin: 0 0 12px 0;
`,aG={X:"#eab308",10:"#facc15",9:"#fde047",8:"#ef4444",7:"#f87171",6:"#3b82f6",5:"#60a5fa",4:"#1f2937",3:"#4b5563",2:"#d1d5db",1:"#e5e7eb",M:"#9ca3af"};function iG(e){const t=e%100>=11&&e%100<=13?"th":{1:"st",2:"nd",3:"rd"}[e%10]??"th";return`${e}${t}`}const oG=({breakdown:e})=>{if(!e||e.arrowCount===0)return null;const t=e.byPosition.some(a=>a.arrowCount!==e.byPosition[0].arrowCount),n=Math.max(...e.zones.map(a=>a.count),1);return w.jsxs(FY,{"data-testid":"score-breakdown",children:[w.jsx(ZY,{children:"Score Breakdown"}),w.jsxs(QY,{children:[w.jsxs("div",{children:[w.jsxs(om,{children:["Rings hit (",e.arrowCount," arrows)"]}),e.zones.map(a=>w.jsxs(WY,{"data-testid":`zone-row-${a.zone}`,children:[w.jsx("span",{children:a.zone}),w.jsx(JY,{children:w.jsx(eG,{$width:a.count/n*100,$color:aG[a.zone]??"#9ca3af"})}),w.jsxs(tG,{"data-testid":`zone-count-${a.zone}`,children:[a.count," · ",a.percent.toFixed(0),"%"]})]},a.zone))]}),w.jsxs("div",{children:[w.jsx(om,{children:"Misses"}),w.jsxs(rG,{"data-testid":"breakdown-miss-rate",children:[e.missCount," of ",e.arrowCount," arrows (",e.missRate.toFixed(1),"%)"]}),w.jsx(om,{children:"Average by arrow in the end"}),w.jsxs(nG,{"data-testid":"position-table",children:[w.jsx("thead",{children:w.jsxs("tr",{children:[w.jsx("th",{children:"Arrow"}),w.jsx("th",{children:"Average"}),w.jsx("th",{children:"n"})]})}),w.jsx("tbody",{children:e.byPosition.map(a=>w.jsxs("tr",{"data-testid":`position-row-${a.position}`,children:[w.jsx("td",{children:iG(a.position)}),w.jsx("td",{children:a.average.toFixed(2)}),w.jsx("td",{children:a.arrowCount})]},a.position))})]}),w.jsx(WE,{children:"Small samples vary a lot: compare positions only when n is large."}),t&&w.jsx(WE,{"data-testid":"position-mixed-ends",children:"Ends of different sizes: later positions come only from the longer ends, so compare them with care."})]})]})]})},lG=O.div`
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
`,uG=O.div`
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
`,sG=O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 2px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,cG=O.h2`
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`,fG=O.button`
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
`,dG=O.div`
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
`,hG=O.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 80px 20px;
  color: #6b7280;
  font-size: 16px;
`,pG=O.div`
  padding: 40px 20px;
  text-align: center;
`,gG=O.h3`
  font-size: 18px;
  font-weight: 600;
  color: #ef4444;
  margin: 0 0 12px 0;
`,mG=O.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`,vG=O.button`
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
`,yG=({isOpen:e,onClose:t})=>{const{data:n,loading:a,error:o,filters:u,setFilters:c,refetch:f}=KD(void 0,e);x.useEffect(()=>{const h=p=>{p.key==="Escape"&&e&&t()};return e&&(document.addEventListener("keydown",h),document.body.style.overflow="hidden"),()=>{document.removeEventListener("keydown",h),document.body.style.overflow="unset"}},[e,t]);const d=h=>{h.target===h.currentTarget&&t()};return e?w.jsx(lG,{$isOpen:e,onClick:d,children:w.jsxs(uG,{children:[w.jsxs(sG,{children:[w.jsx(cG,{children:"Performance Metrics"}),w.jsx(fG,{onClick:t,"aria-label":"Close modal",children:"×"})]}),w.jsxs(dG,{children:[w.jsx(tz,{filters:u,onFiltersChange:c}),a&&w.jsx(hG,{children:"Loading metrics..."}),o&&w.jsxs(pG,{children:[w.jsx(gG,{children:"Error Loading Metrics"}),w.jsx(mG,{children:o}),w.jsx(vG,{onClick:f,children:"Retry"})]}),!a&&!o&&n&&w.jsxs(w.Fragment,{children:[w.jsx(rz,{summary:n.summary}),w.jsx(bY,{sessions:n.sessions}),w.jsx(oG,{breakdown:n.breakdown}),w.jsx(VY,{data:n})]})]})]})}):null},bG=O.button`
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
`,JE=()=>{const[e,t]=x.useState(!1),n=x.useRef(null),a=()=>{t(!0)},o=()=>{t(!1)};return w.jsxs(w.Fragment,{children:[w.jsx(bG,{ref:n,onClick:a,"aria-label":"View Performance Metrics",title:"View Performance Metrics","data-testid":"metrics-button",children:"📊"}),w.jsx(yG,{isOpen:e,onClose:o})]})};class xG{constructor(){ln(this,"listeners",new Set);ln(this,"_isOnline",lv);ln(this,"handleOnline",()=>{this._isOnline=!0,this.notifyListeners(!0)});ln(this,"handleOffline",()=>{this._isOnline=!1,this.notifyListeners(!1)})}async verifyConnectivity(){}get isOnline(){return this._isOnline}addListener(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}notifyListeners(t){this.listeners.forEach(n=>{try{n(t)}catch{}})}async checkConnectivity(){return await this.verifyConnectivity(),this._isOnline}destroy(){window.removeEventListener("online",this.handleOnline),window.removeEventListener("offline",this.handleOffline),this.listeners.clear()}}const La=new xG;function wG(){const[e,t]=yr.useState(La.isOnline);return yr.useEffect(()=>La.addListener(t),[]),e}function Jn(){return La.isOnline}function SG(e,t){return t?e.sessionToken&&e.sessionToken!==t?{action:"drop",reason:"token-mismatch"}:!e.sessionToken&&e.type!=="upload-picture"?{action:"drop",reason:"no-item-token"}:{action:"replay",token:e.sessionToken??t}:{action:"defer"}}function EG(e){return{"Content-Type":"application/json","X-Session-Token":e}}const eA=5,AG=1e3,OG=6e4;class TG{constructor(){ln(this,"listeners",new Set);ln(this,"isSyncing",!1);ln(this,"pendingCount",0);ln(this,"lastSyncTime");ln(this,"lastError");ln(this,"syncIntervalId");ln(this,"handleNetworkChange",t=>{t&&!this.isSyncing&&setTimeout(()=>this.syncAll(),1e3)});La.addListener(this.handleNetworkChange),this.updatePendingCount(),this.syncIntervalId=window.setInterval(()=>{La.isOnline&&!this.isSyncing&&this.syncAll()},3e4)}async updatePendingCount(){try{const t=await gp();this.pendingCount=t.length,this.notifyListeners()}catch{}}getStatus(){return{isSyncing:this.isSyncing,pendingCount:this.pendingCount,lastSyncTime:this.lastSyncTime,lastError:this.lastError}}addListener(t){return this.listeners.add(t),t(this.getStatus()),()=>{this.listeners.delete(t)}}notifyListeners(){const t=this.getStatus();this.listeners.forEach(n=>{try{n(t)}catch{}})}async syncAll(){if(!this.isSyncing&&La.isOnline){this.isSyncing=!0,this.lastError=void 0,this.notifyListeners();try{const t=await gp();if(t.length===0)return;const n=t.sort((a,o)=>a.timestamp-o.timestamp);for(const a of n)await this.syncItem(a);this.lastSyncTime=Date.now()}catch(t){this.lastError=t instanceof Error?t.message:"Unknown error"}finally{this.isSyncing=!1,await this.updatePendingCount()}}}async syncItem(t){const n=Yk(t);try{const a=await Na(),o=SG(n,a);if(o.action==="defer")return;if(o.action==="drop"){await Hl(n.id);return}if(n.type==="upload-picture")await this.syncPictureUpload(n,o.token);else{const u=await fetch(n.endpoint,{method:n.method,headers:EG(o.token),body:JSON.stringify(n.data)});if(!u.ok){if(u.status===401||u.status===403){const c=await u.json().catch(()=>({}));if(c.code!=="ORIGIN_NOT_ALLOWED"&&(c.code==="SESSION_NOT_FOUND"||c.error?.includes("expired")||c.error?.includes("invalid"))){await Hl(n.id);return}}throw new Error(`HTTP ${u.status}: ${u.statusText}`)}await Hl(n.id)}}catch(a){if(n.retryCount+=1,n.lastError=a instanceof Error?a.message:"Unknown error",n.retryCount>=eA)await I1(n);else{const o=Math.min(AG*Math.pow(2,n.retryCount),OG);await I1(n),await new Promise(u=>setTimeout(u,o))}}}async syncPictureUpload(t,n){try{const a=t.data,{pictureId:o,sessionId:u,endId:c}=a,f=await Gk(o);if(!f)throw new Error(`Picture ${o} not found in offline storage`);if(!f.blob)throw new Error(`Picture ${o} has no blob data`);const d=new FormData,h=new File([f.blob],`picture_${o}.jpg`,{type:f.mimeType});d.append("endPicture",h);const p=await fetch(t.endpoint,{method:"POST",headers:{"X-Session-Token":n},body:d});if(!p.ok){const y=await p.text();throw new Error(`HTTP ${p.status}: ${p.statusText} - ${y}`)}const m=await p.json();await Xk(o),await Hl(t.id)}catch(a){throw a}}async triggerSync(){return this.syncAll()}async clearFailedSyncs(){const t=await gp();for(const n of t)n.retryCount>=eA&&await Hl(n.id);await this.updatePendingCount()}destroy(){this.syncIntervalId&&clearInterval(this.syncIntervalId),this.listeners.clear()}}const yf=new TG;function jG(){const[e,t]=yr.useState(yf.getStatus());return yr.useEffect(()=>yf.addListener(t),[]),e}function CG(){return yf.triggerSync()}function MG(e,t){return e.score!==t.score||e.isX!==t.isX}function kG(e,t,n){const a=e.totalScore-t.score+n.score;return{...e,totalScore:a,xCount:e.xCount-(t.isX?1:0)+(n.isX?1:0),tenCount:e.tenCount-(t.score===10?1:0)+(n.score===10?1:0),average:e.arrowCount>0?a/e.arrowCount:0}}function _G(e,t,n){let a=!1;const o=e.ends.map(f=>{if(!f.arrows.some(h=>h.id===t&&MG(h,n)))return f;a=!0;const d=f.arrows.map(h=>h.id===t?{...h,score:n.score,isX:n.isX,isMiss:n.score===0}:h);return{...f,arrows:d,endTotal:d.reduce((h,p)=>h+p.score,0)}});if(!a)return e;const u=o.flatMap(f=>f.arrows),c=o.reduce((f,d)=>f+d.endTotal,0);return{...e,ends:o,totalScore:c,arrowCount:u.length,xCount:u.filter(f=>f.isX).length,tenCount:u.filter(f=>f.score===10).length,average:u.length>0?c/u.length:0}}const er=e=>e.startsWith("offline_");function tA(e,t,n){const a=e.ends.map(f=>t.includes(f.id)&&f.arrows.some(d=>d.id===n.id)?{...f,arrows:f.arrows.filter(d=>d.id!==n.id),endTotal:f.endTotal-n.score}:f),o=a.flatMap(f=>f.arrows),u=a.reduce((f,d)=>f+d.endTotal,0),c=o.length;return{...e,ends:a,totalScore:u,arrowCount:c,xCount:o.filter(f=>f.isX).length,tenCount:o.filter(f=>f.score===10).length,average:c>0?u/c:0}}function DG(e){const{targetSize:t,distance:n}=e,[a,o]=x.useState(null),[u,c]=x.useState(!0),f=x.useMemo(()=>a&&a.ends[a.ends.length-1]||null,[a]),d=a?.isComplete||!1,h=!!(f&&!u),p=f?f.arrows.length>0:!1,m=x.useRef(null);x.useLayoutEffect(()=>{m.current=a},[a]);const y=x.useRef(!1),[b,A]=x.useState(!1),S=x.useRef(!1),E=x.useRef(null),j=x.useRef(new Map),M=x.useRef(new Map),k=x.useRef(Promise.resolve()),R=x.useRef(Promise.resolve()),D=x.useRef(new Map),$=x.useRef(Promise.resolve()),B=x.useRef(new Set),Y=x.useCallback(z=>j.current.get(z)??z,[]),F=x.useCallback(z=>{const J=k.current.then(z);return k.current=J.catch(()=>{}),J},[]),ie=x.useCallback((z,J,G)=>{const V=z.map(Y);if(V.every(oe=>!er(oe)))return G(V);const ne=V.map(oe=>er(oe)?M.current.get(oe):Promise.resolve(oe));if(ne.some(oe=>!oe))return null;const ae=R.current.then(async()=>{const oe=await Promise.all(ne);return oe.some(Oe=>!Oe)?null:G(oe)});return R.current=ae.catch(()=>{}),ae},[Y]),Q=x.useCallback(async(z,J,G)=>{const V=await Xs(z);for(const ne of V)await q1({...ne,endId:J,sessionId:G??ne.sessionId})},[]),re=x.useCallback(async z=>{const J=(await Ks(z)).sort((G,V)=>G.endNumber-V.endNumber);return Promise.all(J.map(async G=>({end:G,arrows:(await Xs(G.id)).filter(V=>!V.isSynced&&!D.current.has(V.id)).sort((V,ne)=>V.timestamp-ne.timestamp)})))},[]),se=x.useCallback(async z=>{const J=await Wn(z);return J?(await re(z)).some(({arrows:V})=>V.length>0)?(J.isSynced&&await dr({...J,isSynced:!1}),!1):(J.isSynced||await dr({...J,isSynced:!0}),!0):!1},[re]),ge=x.useCallback(async(z,J)=>{if(!J)return;const G=await Wn(z);G&&G.backendStartTime!==J&&await dr({...G,backendStartTime:J})},[]),ve=x.useCallback(async(z,J,{markSynced:G,backendStartTime:V})=>{const ne=J.get(z.sessionId);await F(async()=>{try{await H1(z.sessionId,ne),await ge(ne,V);for(const[ae,oe]of J)ae!==z.sessionId&&(await Vs(ae,oe),await Q(ae,oe,ne));G&&await se(ne),await Fs(J)}catch{}J.forEach((ae,oe)=>j.current.set(oe,ae))}),o(ae=>!ae||ae.id!==z.sessionId?ae:{...ae,id:ne,ends:ae.ends.map(oe=>J.has(oe.id)?{...oe,id:J.get(oe.id)}:oe)})},[F,Q,se,ge]),L=x.useCallback(async(z,J)=>{const G=J?{score:J.score,isX:J.isX}:void 0,V=await Kk(z,J?.id??void 0,G);if(!V||!G)return;const ne=await Wn(V.sessionId);ne&&await dr(kG(ne,V,G)),o(ae=>ae&&_G(ae,z,G))},[]),K=x.useCallback(async(z,J)=>{let G=()=>{};const V=await F(async()=>{const ae=await Y1(z);return!ae||ae.isSynced?null:(D.current.set(z,new Promise(oe=>{G=oe})),ae)});if(!V)return!1;let ne=null;try{const ae=await mp.addArrow(J,{x:V.x,y:V.y,score:V.score,isX:V.isX,isMiss:V.score===0,timestamp:V.timestamp,...V.targetSize?{targetSize:V.targetSize}:{}});return ne=ae?.id??null,await F(()=>L(z,ae)),!0}finally{D.current.delete(z),G(ne)}},[F,L]),le=x.useCallback(async z=>{const J=z.id,G=await re(J);let V=0;const ne=G.some(({end:oe,arrows:Oe})=>Oe.length>0&&!er(Y(oe.id)));let ae=null;if(ne)try{const oe=await tr.getSession(J);ae=new Map(oe.ends.map(Oe=>[Oe.id,[...Oe.arrows]]))}catch(oe){return oe instanceof Vk&&oe.status===404?(await F(async()=>{const Oe=await Wn(J);Oe&&!Oe.isSynced&&await dr({...Oe,isSynced:!0})}),"orphaned"):G.reduce((Oe,he)=>Oe+he.arrows.length,0)}for(let oe=0;oe<G.length;oe++){const{end:Oe,arrows:he}=G[oe];if(he.length===0)continue;let de=Y(Oe.id);if(er(de)){const Ne=M.current.get(Oe.id);de=Ne&&await Ne||de}if(er(de))try{const Ne=await tr.createEnd(J,{bowType:z.settings.bowType,distance:z.settings.distance,targetSize:z.settings.targetSize});if(!Ne.id)throw new Error("No end id returned");const Le=Oe.id,xe=Ne.id;await F(async()=>{await Vs(Le,xe),await Q(Le,xe),await Fs(new Map([[Le,xe]])),j.current.set(Le,xe)}),M.current.delete(Le),de=xe}catch{V+=G.slice(oe).reduce((Le,xe)=>Le+xe.arrows.length,0);break}let Pe=0;const He=ae?.get(de)??[];for(const Ne of he){const Le=He.findIndex(xe=>xe.timestamp===Ne.timestamp);if(Le!==-1){const[xe]=He.splice(Le,1);await F(()=>L(Ne.id,xe));continue}try{await K(Ne.id,de)&&Pe++}catch{V++}}Pe>0&&(z.isComplete||oe<G.length-1)&&await tr.finishEnd(J,de).catch(Ne=>{})}return V},[re,Y,F,Q,K,L]),ue=x.useCallback(z=>{const J=$.current.then(async()=>{await Promise.allSettled([...D.current.values()]);let G=await Wn(z);if(!G||G.isSynced)return;if(er(G.id)){if(!G.isComplete||B.current.has(G.id))return;const ne=G.id,ae=(await Ks(ne)).sort((de,Pe)=>de.endNumber-Pe.endNumber);if(ae.length===0)return;const oe=await vp.createInitialSession({targetSize:G.settings.targetSize,bowType:G.settings.bowType,distance:{value:parseInt(G.settings.distance.replace(/[^0-9]/g,""),10),label:G.settings.distance}}),Oe=oe.session.id,he=new Map([[ne,Oe],[ae[0].id,oe.initialEnd.id]]);if(await F(async()=>{await H1(ne,Oe),await ge(Oe,oe.session.startTime||Date.now()),await Vs(ae[0].id,oe.initialEnd.id),await Q(ae[0].id,oe.initialEnd.id,Oe),await Fs(he),he.forEach((de,Pe)=>j.current.set(Pe,de))}),G=await Wn(Oe),!G)return}const V=await le(G);if(V!=="orphaned"){if(V>0)throw new Error(`${V} arrow(s) of session ${G.id} not uploaded yet`);if(G.isComplete){await tr.updateSession(G.id,{endTime:Math.max(G.endTime??G.lastModified,(G.backendStartTime??0)+1),isComplete:!0});const ne=G.id;await F(()=>se(ne))}}});return $.current=J.catch(()=>{}),J},[F,Q,le,se,ge]),Ae=x.useCallback((z,J)=>{z.backendState="pending",B.current.add(z.sessionId);const G=(async()=>{let V;try{const ne=await vp.createInitialSession(J);V={sessionId:ne.session.id,endId:ne.initialEnd.id,startTime:ne.session.startTime}}catch{return z.backendState="local",M.current.delete(z.sessionId),M.current.delete(z.endId),B.current.delete(z.sessionId),null}return await ve(z,new Map([[z.sessionId,V.sessionId],[z.endId,V.endId]]),{markSynced:!0,backendStartTime:V.startTime}),z.backendState="created",B.current.delete(z.sessionId),V})();M.current.set(z.sessionId,G.then(V=>V?.sessionId??null)),M.current.set(z.endId,G.then(V=>V?.endId??null))},[ve]),Re=x.useCallback(z=>{if(z.backendState!=="local"||!Jn())return;z.backendState="pending",B.current.add(z.sessionId);let J=()=>{};const G=new Promise(ae=>{J=ae}),V=[],ne=()=>{z.backendState="local",V.forEach(ae=>M.current.delete(ae)),B.current.delete(z.sessionId),J(null)};(async()=>{const ae=await F(async()=>{const He=await Wn(z.sessionId);if(!He||He.isComplete)return null;const Ne=(await Ks(z.sessionId)).sort((xe,_e)=>xe.endNumber-_e.endNumber),Le=await Promise.all(Ne.map(async xe=>({end:xe,arrows:(await Xs(xe.id)).sort((_e,Ye)=>_e.timestamp-Ye.timestamp)})));for(const xe of[z.sessionId,...Ne.map(_e=>_e.id)])V.push(xe),M.current.set(xe,G.then(_e=>_e?.get(xe)??null));return{record:He,endsWithArrows:Le}});if(!ae||ae.endsWithArrows.length===0){ne(),ue(z.sessionId).catch(He=>{});return}const oe=ae.record.settings;let Oe;try{Oe=await vp.createInitialSession({targetSize:oe.targetSize,bowType:oe.bowType,distance:{value:parseInt(oe.distance.replace(/[^0-9]/g,""),10),label:oe.distance}})}catch{ne();return}const he=Oe.session.id,de=new Map([[z.sessionId,he]]),{endsWithArrows:Pe}=ae;for(let He=0;He<Pe.length;He++){const{end:Ne,arrows:Le}=Pe[He];try{const xe=He===0?Oe.initialEnd.id:(await tr.createEnd(he,{bowType:oe.bowType,distance:oe.distance,targetSize:oe.targetSize})).id;de.set(Ne.id,xe);for(const _e of Le)try{await K(_e.id,xe)}catch{}He<Pe.length-1&&await tr.finishEnd(he,xe).catch(_e=>{})}catch{break}}await ve(z,de,{markSynced:!1,backendStartTime:Oe.session.startTime}),z.backendState="created",B.current.delete(z.sessionId),J(de),yf.triggerSync().catch(()=>{}),ue(he).catch(He=>{})})().catch(ae=>{z.backendState==="pending"&&ne()})},[F,ve,ue,K]),Ce=x.useCallback((z,J)=>{const G=E.current;if(!G||G.sessionId!==z.id)return;const V={targetSize:J.targetSize||t,bowType:J.bowType||e.bowType||"recurve",distance:J.distance||n};if(!G.localPersist){const ne=Date.now();G.localPersist=F(async()=>{await dr({id:G.sessionId,startTime:G.startTime,totalScore:0,arrowCount:0,xCount:0,tenCount:0,average:0,isComplete:!1,isSynced:!1,lastModified:ne,settings:{bowType:V.bowType||"recurve",distance:V.distance.label,targetSize:V.targetSize},endIds:[G.endId]}),await G1({id:G.endId,sessionId:G.sessionId,endNumber:1,arrowIds:[],isSynced:!1,lastModified:ne})}),G.localPersist.catch(ae=>{})}G.backendState==="none"?Jn()?Ae(G,V):G.backendState="local":G.backendState==="local"&&Re(G)},[F,Ae,Re,t,n,e.bowType]),Te=x.useCallback(async(z=!1)=>{if(!(!z&&a)&&!(!z&&S.current)){S.current=!0,c(!0);try{const J=Jn();if(!z)try{const Oe=await X1();if(Oe.length>0&&J){const de=Oe.filter(Pe=>Pe.isComplete||!er(Pe.id));de.length>0&&Promise.all(de.map(Pe=>ue(Pe.id).catch(He=>{}))).then(()=>{})}const he=Oe.filter(de=>!de.isComplete);if(he.length>0){const de=he.sort((Le,xe)=>xe.lastModified-Le.lastModified)[0],Pe=await Ks(de.id),He=await Promise.all(Pe.map(async Le=>{const _e=(await Xs(Le.id)).map(Pt=>({id:Pt.id,x:Pt.x,y:Pt.y,score:Pt.score,isX:Pt.isX,isMiss:Pt.score===0,timestamp:Pt.timestamp})),Ye=_e.reduce((Pt,sa)=>Pt+sa.score,0),ct=parseInt(de.settings.distance,10),ua=de.settings.distance.replace(/^\d+/,"");return{id:Le.id,endNumber:Le.endNumber,endTotal:Ye,arrows:_e,bowType:de.settings.bowType,distance:{value:ct,label:de.settings.distance,unit:ua},targetSize:de.settings.targetSize,numArrows:_e.length}}));He.sort((Le,xe)=>Le.endNumber-xe.endNumber);const Ne={id:de.id,startTime:de.startTime,endTime:de.endTime,totalScore:de.totalScore,arrowCount:de.arrowCount,xCount:de.xCount,tenCount:de.tenCount,average:de.average,ends:He,isComplete:de.isComplete};E.current=null,o(Ne),c(!1),S.current=!1;return}}catch{}const G=`offline_session_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,V=`offline_end_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,ne=Date.now(),ae={id:V,endNumber:1,endTotal:0,arrows:[],bowType:e.bowType||"recurve",distance:e.distance,targetSize:e.targetSize,numArrows:0},oe={id:G,startTime:ne,endTime:void 0,totalScore:0,arrowCount:0,xCount:0,tenCount:0,average:0,ends:[ae],isComplete:!1};E.current={sessionId:G,endId:V,startTime:ne,localPersist:null,backendState:"none"},o(oe),c(!1)}catch{c(!1),S.current=!1}finally{S.current=!1}}},[a,e,ue]),Ge=x.useCallback(async(z,J,G,V)=>{if(!f||!a)return;const ne=f.targetSize??t,{x:ae,y:oe}=Fk(z,J,G,V,ne),Oe=Zk(ae,oe,ne),he={id:`arrow_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,x:ae,y:oe,score:Oe.score,isX:Oe.isX,isMiss:Oe.score===0,timestamp:Date.now()};Ce(a,f);let de=null,Pe=null;const He=Jn();He&&D.current.set(he.id,new Promise(xe=>{de=_e=>{D.current.delete(he.id),xe(_e)}}));const Ne=()=>{const xe=de;de=null,xe?.(Pe)},Le=()=>F(async()=>{const xe=await Wn(Y(a.id));xe?.isSynced&&await dr({...xe,isSynced:!1})}).catch(()=>{});try{await F(async()=>{const Ye=Y(a.id),ct=Y(f.id),ua={id:he.id,endId:ct,sessionId:Ye,score:he.score,isX:he.isX,x:he.x,y:he.y,timestamp:he.timestamp,isSynced:!1,targetSize:ne};await q1(ua);const Pt=!er(Ye),sa=Jn(),Er=await Wn(Ye),Kn=Er??a,Vn=Pt&&sa&&Er?.isSynced===!0,ut=Kn.totalScore+he.score,jn=Kn.arrowCount+1,rd={id:Ye,startTime:a.startTime,endTime:a.endTime,totalScore:ut,arrowCount:jn,xCount:Kn.xCount+(he.isX?1:0),tenCount:Kn.tenCount+(he.score===10?1:0),average:ut/jn,isComplete:a.isComplete,isSynced:!!Vn,lastModified:Date.now(),settings:{bowType:f.bowType||"recurve",distance:f.distance?.label||n.label,targetSize:f.targetSize||t},endIds:a.ends.map(Ci=>Ci.id).filter(Ci=>Ci!==void 0).map(Y)};await dr(rd)});const xe=[f.id,Y(f.id)];o(Ye=>{if(!Ye)return Ye;const ct=Ye.ends.map(ut=>xe.includes(ut.id)?{...ut,arrows:[...ut.arrows,he],endTotal:ut.endTotal+he.score}:ut),ua=ct.reduce((ut,jn)=>ut+jn.endTotal,0),Pt=ct.reduce((ut,jn)=>ut+jn.arrows.length,0),sa=ct.flatMap(ut=>ut.arrows),Er=sa.filter(ut=>ut.isX).length,Kn=sa.filter(ut=>ut.score===10).length,Vn=Pt>0?ua/Pt:0;return{...Ye,ends:ct,totalScore:ua,arrowCount:Pt,xCount:Er,tenCount:Kn,average:Vn}});const _e=He&&Jn()&&f.id?ie([f.id],"arrow",([Ye])=>mp.addArrow(Ye,{x:he.x,y:he.y,score:he.score,isX:he.isX,isMiss:he.isMiss,timestamp:he.timestamp,targetSize:ne})):null;_e?_e.then(async Ye=>{if(!Ye){await Le();return}Pe=Ye.id??null,await F(()=>L(he.id,Ye))}).catch(async Ye=>{await Le()}).finally(Ne):(await Le(),Ne())}catch{Ne()}},[f,a,t,n,Ce,F,Y,ie,L]),Ie=x.useCallback(async()=>{if(y.current)return;const z=m.current,J=z?.ends[z.ends.length-1];if(!z||!J||J.arrows.length===0)return;const G=J.arrows[J.arrows.length-1];y.current=!0,A(!0);try{let V,ne;await F(async()=>{V=(await Y1(G.id))?.backendId,ne=D.current.get(G.id),await Qk(G.id);const oe=Y(z.id),Oe=!er(oe),he=Jn(),de=await Wn(oe),Pe=de??z,He=Oe&&he&&de?.isSynced===!0,Ne=Math.max(Pe.arrowCount-1,0),Le=Pe.totalScore-G.score,xe={id:oe,startTime:z.startTime,endTime:z.endTime,totalScore:Le,arrowCount:Ne,xCount:Pe.xCount-(G.isX?1:0),tenCount:Pe.tenCount-(G.score===10?1:0),average:Ne>0?Le/Ne:0,isComplete:z.isComplete,isSynced:!!He,lastModified:Date.now(),settings:{bowType:J.bowType||"recurve",distance:J.distance?.label||n.label,targetSize:J.targetSize||t},endIds:z.ends.map(_e=>_e.id).filter(_e=>_e!==void 0).map(Y)};await dr(xe)});const ae=[J.id,Y(J.id)];if(m.current=tA(z,ae,G),o(oe=>oe&&tA(oe,ae,G)),Jn()){const oe=async he=>{const de=Y(he);return er(de)?await M.current.get(he)??null:de};(async()=>{let he=V??(ne?await ne:null);if(!he&&J.id){const de=await oe(z.id),Pe=await oe(J.id);if(!de||!Pe)return"not on backend";he=(await tr.getSession(de)).ends.find(Ne=>Ne.id===Pe)?.arrows.find(Ne=>Ne.timestamp===G.timestamp)?.id??null}return he?(await mp.removeArrow(he),"removed"):"not on backend"})().then(he=>{}).catch(he=>{})}}catch(V){throw V}finally{y.current=!1,A(!1)}},[n,t,F,Y]),qt=x.useCallback(async()=>{if(!(!f||f.arrows.length===0||!a))try{const z=`offline_end_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,J=f.endNumber+1,G={id:z,endNumber:J,endTotal:0,arrows:[],bowType:f.bowType,distance:f.distance,targetSize:f.targetSize,numArrows:0};await F(()=>G1({id:z,sessionId:Y(a.id),endNumber:J,arrowIds:[],isSynced:!1,lastModified:Date.now()}));const V=[f.id,Y(f.id)];if(o(ne=>ne&&{...ne,ends:[...ne.ends.map(ae=>V.includes(ae.id)?{...ae,numArrows:ae.arrows.length}:ae),G]}),Jn()&&f.id){const ne=ie([a.id,f.id],"finish end",async([ae,oe])=>{await tr.finishEnd(ae,oe);const he=(await tr.createEnd(ae,{bowType:f.bowType,distance:f.distance?.label||"18m",targetSize:f.targetSize})).id;return he?(await F(async()=>{await Vs(z,he),await Q(z,he),await Fs(new Map([[z,he]])),j.current.set(z,he)}),o(de=>de&&{...de,ends:de.ends.map(Pe=>Pe.id===z?{...Pe,id:he}:Pe)}),he):null});if(ne){const ae=ne.catch(oe=>null);M.current.set(z,ae),await ae}}}catch{}},[f,a,F,Y,Q,ie]),Vt=x.useCallback(async()=>{if(a)try{const z=Date.now();o(J=>{if(!J)return J;const V=f&&f.arrows.length===0?J.ends.slice(0,-1):J.ends;return{...J,ends:V,endTime:z,isComplete:!0}}),await F(async()=>{const J=Y(a.id),G=await Wn(J);G&&(G.endTime=z,G.isComplete=!0,G.lastModified=Date.now(),G.isSynced=!1,await dr(G))}),Jn()&&(ie([a.id],"session finish",([G])=>ue(G))??ue(Y(a.id))).then(()=>{}).catch(G=>{})}catch{}},[a,f,F,Y,ie,ue]),Ft=x.useRef(!1),te=x.useCallback(async()=>{Ft.current=!0,S.current=!1,o(null),c(!0);try{await Te(!0)}catch{o(null)}finally{c(!1),Ft.current=!1}},[Te]),Se=x.useRef(!1);x.useEffect(()=>{if(!a&&u&&!Se.current&&!Ft.current){Se.current=!0;const z=setTimeout(()=>{u&&!a&&(c(!1),Se.current=!1)},1e4);Te().catch(J=>{c(!1),Se.current=!1}).finally(()=>{clearTimeout(z)})}},[a,u,Te]);const je=x.useCallback(async(z,J,G)=>{if(!(!f||!a||!f.id))try{const V=[f.id,Y(f.id)];o(ne=>ne&&{...ne,ends:ne.ends.map(ae=>V.includes(ae.id)?{...ae,bowType:z,distance:J,targetSize:G}:ae)}),Jn()&&ie([a.id,f.id],"end settings",([ne,ae])=>tr.updateEnd(ne,ae,{targetSize:G,distance:J.label,bowType:z}))?.then(ne=>{}).catch(ne=>{})}catch{}},[f,a,Y,ie]);return x.useEffect(()=>{const z=async()=>{const J=E.current;J&&J.backendState==="local"&&Re(J);try{const V=(await X1()).filter(ne=>ne.isComplete||!er(ne.id));V.length>0&&await Promise.all(V.map(ne=>ue(ne.id).catch(ae=>{})))}catch{}};return window.addEventListener("online",z),()=>{window.removeEventListener("online",z)}},[ue,Re]),{session:a,currentEnd:f,isLoading:u,isSessionComplete:d,canAddArrow:h,canFinishEnd:p,startSession:Te,addArrow:Ge,removeLastArrow:Ie,isUndoing:b,finishCurrentEnd:qt,finishSession:Vt,resetSession:te,updateCurrentEndSettings:je}}const zG=O.button`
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
`,PG=O.div`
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
`,RG=O.div`
  position: relative;
  display: flex;
  align-items: center;
`,NG=x.memo(({currentEnd:e,onSelect:t,className:n,"data-testid":a})=>{const{selectedDistance:o,availableDistances:u,selectDistance:c}=wv(e,t),[f,d]=x.useState(!1),h=()=>{d(!0)},p=()=>{d(!1)},m=async y=>{await c(y)};return w.jsxs(RG,{className:n,"data-testid":a,children:[w.jsxs(zG,{onClick:h,role:"button","aria-haspopup":"dialog","aria-label":`Current distance: ${o.label}. Click to change distance.`,title:`Current: ${o.label}`,"data-testid":"distance-selector-button",children:[o.label,w.jsx(PG,{"aria-hidden":"true"})]}),w.jsx(PA,{isOpen:f,selectedDistance:o,availableDistances:u,onSelect:m,onClose:p})]})});function rv(){return!lv}const $G=(e,t)=>{const[n,a]=x.useState([]),[o,u]=x.useState(!1),[c,f]=x.useState(null),d=x.useRef(new Set),h=x.useCallback(async()=>{if(!(!e||!t)){u(!0),f(null);try{const b=(await Wk(t)).map(S=>{const E=URL.createObjectURL(S.blob);return d.current.add(E),{id:S.id,endId:S.endId,mimeType:S.mimeType,fileSize:S.fileSize,width:S.width||0,height:S.height||0,url:E,createdAt:S.createdAt,updatedAt:S.createdAt}});a(b);const A=rv()}catch(y){const b=y instanceof Error?y.message:"Failed to fetch end pictures";f(b)}finally{u(!1)}}},[e,t]),p=x.useCallback(async y=>{if(!e||!t)return f("Missing session/end information"),!1;if(!["image/jpeg","image/jpg","image/png","image/webp","image/heic","image/heif"].includes(y.type.toLowerCase())){const A=`Invalid file type: ${y.type}. Please upload an image file (JPEG, PNG, WebP, or HEIC).`;return f(A),!1}try{const A=`offline_picture_${Date.now()}_${Math.random().toString(36).substr(2,9)}`;let S,E;try{const D=await createImageBitmap(y);S=D.width,E=D.height,D.close()}catch{}const j={id:A,endId:t,sessionId:e,blob:y,mimeType:y.type,fileSize:y.size,width:S,height:E,createdAt:Date.now(),isSynced:!1};await e3(j);const M=URL.createObjectURL(y);d.current.add(M);const k={id:A,endId:t,mimeType:y.type,fileSize:y.size,width:S||0,height:E||0,url:M,createdAt:j.createdAt,updatedAt:j.createdAt};a(D=>[...D,k]);const R=rv();return!0}catch(A){const S=A instanceof Error?A.message:"Upload failed";return f(S),!1}},[e,t]),m=x.useCallback(async y=>{const b=await Na();if(!b||!e||!t)return f("Missing authentication or session/end information"),!1;try{const S=await(await fetch(`${Jk}/sessions/${e}/ends/${t}/pictures/${y}`,{method:"DELETE",headers:{"X-Session-Token":b}})).json();if(!S.success)throw new Error(S.error||"Failed to delete picture");return a(E=>{const j=E.find(M=>M.id===y);return j&&j.url.startsWith("blob:")&&(URL.revokeObjectURL(j.url),d.current.delete(j.url)),E.filter(M=>M.id!==y)}),!0}catch(A){const S=A instanceof Error?A.message:"Delete failed";return f(S),!1}},[e,t]);return x.useEffect(()=>{h()},[h]),x.useEffect(()=>{const y=d.current;return()=>{y.forEach(b=>{b.startsWith("blob:")&&URL.revokeObjectURL(b)}),y.clear()}},[]),{pictures:n,isLoading:o,error:c,uploadEndPicture:p,deleteEndPicture:m,refetch:h}},LG=e=>{const[t,n]=x.useState([]),[a,o]=x.useState(!1),[u,c]=x.useState(null),f=x.useRef(new Set),d=x.useCallback(async()=>{if(e){o(!0),c(null);try{const h=await t3(e),{getEndsForSession:p}=await n3(async()=>{const{getEndsForSession:S}=await import("./utils-3X_GrDa9.js").then(E=>E.W);return{getEndsForSession:S}},[]),m=await p(e),y=new Map(m.map(S=>[S.id,S.endNumber])),b=h.map(S=>{const E=URL.createObjectURL(S.blob);return f.current.add(E),{id:S.id,endId:S.endId,endNumber:y.get(S.endId)||0,mimeType:S.mimeType,fileSize:S.fileSize,width:S.width||0,height:S.height||0,url:E,createdAt:S.createdAt,updatedAt:S.createdAt}});n(b);const A=rv()}catch(h){const p=h instanceof Error?h.message:"Failed to fetch session pictures";c(p)}finally{o(!1)}}},[e]);return x.useEffect(()=>{d()},[d]),x.useEffect(()=>{const h=f.current;return()=>{h.forEach(p=>{p.startsWith("blob:")&&URL.revokeObjectURL(p)}),h.clear()}},[]),{pictures:t,isLoading:a,error:u,refetch:d}},av=({title:e,subtitle:t,showSpinner:n=!1})=>w.jsxs("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"#f8f9fa",gap:"16px"},children:[n&&w.jsxs(w.Fragment,{children:[w.jsx("div",{style:{width:"48px",height:"48px",border:"4px solid #e5e7eb",borderTopColor:"#3b82f6",borderRadius:"50%",animation:"spin 1s linear infinite"}}),w.jsx("style",{children:`
            @keyframes spin {
              to {
                transform: rotate(360deg);
              }
            }
          `})]}),w.jsxs("div",{style:{textAlign:"center"},children:[w.jsx("h1",{style:{fontSize:"20px",fontWeight:700,color:"#1f2937",margin:0},children:e}),t&&w.jsx("div",{style:{fontSize:"14px",color:"#6b7280",marginTop:"8px"},children:t})]})]}),x6=O.div`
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
`,BG=O.div`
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
`,UG=O.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,IG=O.h1`
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,qG=O.div`
  font-size: 14px;
  color: #6b7280;
`,HG=O.div`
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
`,nA=O.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,YG=O(x6)`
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
`,GG=O(BG)`
  flex: none;
  grid-area: header;
  position: relative;

  @media (orientation: landscape) and (max-height: 500px) {
    padding: 8px 12px;
    gap: 8px;
  }
`,XG=O.a`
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
`,KG=O.div`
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
`,rA=O.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,VG=O.div`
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
`,Tc=O.button`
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
`,FG=O.div`
  display: flex;
  align-items: center;
`,ZG=O.button`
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
`,QG=O.input`
  display: none;
`,WG=O.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`,JG=O.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 8px;
  }
`,eX=O.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  background: #f9fafb;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`,tX=O.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,nX=O(xv)`
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;

  /* Ensure our placeholders are visible */
  > * {
    width: 100%;
    height: 100%;
  }
`,rX=O.div`
  text-align: center;
  color: #9ca3af;
  font-style: italic;
  padding: 40px 20px;
  font-size: 16px;
`,aX=O.div`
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
`,iX=O.div`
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
`,oX=O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,lX=O.h2`
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`,uX=O.button`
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
`,sX=O.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f9fafb;
  padding: 20px;
`,cX=O.div`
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
`,fX=O.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`,dX=O.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 12px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
    gap: 8px;
  }
`,hX=O.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: #f9fafb;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`,pX=O.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,gX=({targetSize:e,endType:t})=>{const{defaultBowType:n,defaultDistance:a,defaultTargetSize:o,profileUpdatedAt:u}=Af(),c=x.useMemo(()=>({targetSize:e,endType:t,bowType:n,distance:a}),[e,t,n,a]),{session:f,currentEnd:d,isLoading:h,isSessionComplete:p,canAddArrow:m,canFinishEnd:y,addArrow:b,removeLastArrow:A,isUndoing:S,finishCurrentEnd:E,finishSession:j,resetSession:M,updateCurrentEndSettings:k}=DG(c),R=x.useCallback(V=>{d&&k(V,d.distance||{value:18,label:"18m"},d.targetSize||e)},[k,d,e]),D=x.useCallback(V=>{d&&k(d.bowType||"compound",V,d.targetSize||e)},[k,d,e]),$=x.useCallback(V=>{d&&k(d.bowType||"compound",d.distance||{value:18,label:"18m"},V)},[k,d]);mv(d,R);const{selectedDistance:B}=wv(d,D);Ef();const[Y,F]=x.useState(!1);x.useEffect(()=>{d&&(!d.arrows||d.arrows.length===0)&&u>0&&k(n,a,o)},[n,a,o,u,d?.id,d?.arrows?.length]);const ie=x.useRef(null),Q=x.useRef(null),[re,se]=x.useState(!1),{uploadEndPicture:ge}=$G(f?.id||"",d?.id||""),ve=d?.targetSize??e,L=()=>{const V=window.innerWidth,ne=V<=768;if(V<=480){const oe=V*.95;return{width:oe,height:oe}}else if(ne){const oe=V*.95;return{width:oe,height:oe}}return{width:800,height:800}},[K,le]=x.useState(L());x.useEffect(()=>{const V=()=>{le(L())};return window.addEventListener("resize",V),()=>window.removeEventListener("resize",V)},[]);const ue=(V,ne)=>{if(!m)return;const ae=K.width,oe=K.height,Oe=Vt?1.3:1.8,he=ae*Oe,de=oe*Oe,Pe=(he-ae)/2,He=(de-oe)/2,Ne=V-Pe,Le=ne-He;b(Ne,Le,ae,oe)},Ae=()=>{y&&E()},Re=()=>{j()},Ce=()=>{M()},Te=()=>{F(!0)},Ge=()=>{F(!1)},Ie=()=>{y&&d?.id&&f?.id&&Q.current?.click()},qt=async V=>{const ne=V.target.files?.[0];if(ne&&y){se(!0);try{await ge(ne)&&E()}catch{}finally{se(!1),Q.current&&(Q.current.value="")}}},[Vt,Ft]=x.useState(()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));x.useLayoutEffect(()=>{const V=()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<=768;Ft(V());const ne=()=>{Ft(V())};return window.addEventListener("resize",ne),()=>window.removeEventListener("resize",ne)},[]);const{pictures:te,isLoading:Se}=LG(p&&f?f.id:""),[je,z]=x.useState(!1),[J,G]=x.useState(null);return x.useEffect(()=>{if(p&&!je){const V=setTimeout(()=>{z(!0)},300);return()=>clearTimeout(V)}else!p&&je&&z(!1)},[p,je]),h||!f?w.jsx(av,{title:"Loading Session...",subtitle:"Setting up your practice session"}):p?je?w.jsxs(x6,{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",overflow:"hidden",padding:0,minHeight:"unset",height:"100dvh",gap:0},children:[w.jsx("div",{style:{height:"20dvh",flexShrink:0,padding:"8px"},children:w.jsx(X4,{session:f})}),w.jsx("div",{style:{height:!Se&&te.length>0?"35dvh":"70dvh",flexShrink:0,padding:"0 8px"},children:w.jsx(fX,{children:f.ends.length>0?w.jsx(dX,{children:f.ends.map(V=>w.jsxs(hX,{onClick:()=>G(V),style:{cursor:"pointer"},children:[w.jsxs(pX,{children:["End ",V.endNumber," - ",V.endTotal," points"]}),w.jsx(nv,{size:V.targetSize||"122cm",arrows:V.arrows,width:300,height:300,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})]},V.id))}):w.jsx(rX,{children:"No ends in this session."})})}),!Se&&te.length>0&&w.jsx("div",{style:{height:"35dvh",flexShrink:0,padding:"0 8px"},children:w.jsx(WG,{children:w.jsx(JG,{children:te.map(V=>{const ne=f.ends.find(ae=>ae.endNumber===V.endNumber);return w.jsxs(eX,{children:[w.jsxs(tX,{children:["End ",V.endNumber," - ",ne?.endTotal||0," points"]}),w.jsx(nX,{src:V.url,alt:`End ${V.endNumber} picture`,onError:()=>{}})]},V.id)})})})}),w.jsx("div",{style:{height:"10dvh",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"},children:w.jsxs(rA,{style:{padding:"8px",background:"#ffffff",borderTop:"1px solid #e5e7eb"},children:[w.jsx(JE,{}),w.jsx(Tc,{$variant:"primary",onClick:Ce,children:"Start New Session"})]})}),J&&w.jsx(aX,{onClick:()=>G(null),children:w.jsxs(iX,{onClick:V=>V.stopPropagation(),children:[w.jsxs(oX,{children:[w.jsxs(lX,{children:["End ",J.endNumber," - ",J.endTotal," points"]}),w.jsx(uX,{onClick:()=>G(null),children:"×"})]}),w.jsx(sX,{children:w.jsx(nv,{size:J.targetSize||"122cm",arrows:J.arrows,width:500,height:500,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})}),w.jsxs(cX,{children:[w.jsx("span",{children:w.jsx("span",{className:"distance",children:J.distance?.label||"18m"})}),w.jsx("span",{children:"•"}),w.jsx("span",{children:w.jsx("span",{className:"bow-type",children:J.bowType||"recurve"})}),w.jsx("span",{children:"•"}),w.jsx("span",{children:w.jsx("span",{className:"target-size",children:J.targetSize||"122cm"})})]})]})})]}):w.jsx(av,{title:"Session Complete!",subtitle:"Preparing your results..."}):w.jsxs(YG,{children:[w.jsxs(GG,{children:[w.jsx(XG,{href:Br("about/"),"data-testid":"about-link",children:"About"}),w.jsxs(UG,{children:[w.jsx(IG,{children:"Practice Session"}),w.jsxs(qG,{children:[w.jsx("span",{"data-testid":"session-target-size",children:ve})," ","target -"," ",w.jsx("span",{"data-testid":"session-distance",children:B.label})," ","-"," ",w.jsx("span",{"data-testid":"session-arrow-count",children:d?.arrows.length||0})," ","arrows - end #",w.jsx("span",{"data-testid":"session-end-number",children:d?.endNumber||1})]})]}),w.jsxs(HG,{children:[w.jsxs(nA,{children:[w.jsx(M_,{currentEnd:d,onSelect:$,"data-testid":"target-size-selector"}),w.jsx(d_,{"data-testid":"bow-type-selector"}),w.jsx(NG,{currentEnd:d,onSelect:D,"data-testid":"distance-selector"})]}),w.jsxs(nA,{children:[w.jsx(JE,{}),w.jsx(B_,{ref:ie,onClick:Te,"data-testid":"profile-button"})]})]})]}),w.jsxs(KG,{"data-testid":"target-container",children:[w.jsx(q4,{size:ve,arrows:d?.arrows||[],onTargetClick:ue,width:K.width,height:K.height,showNumbers:!Vt,expansionFactor:Vt?1.3:1.8,"data-testid":"target"}),w.jsx(QG,{ref:Q,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:qt,capture:Vt?"environment":void 0})]}),w.jsx(VG,{children:w.jsxs(rA,{children:[w.jsx(Tc,{onClick:A,disabled:!d||d.arrows.length===0||S,children:"Undo"}),w.jsxs(FG,{children:[w.jsx(Tc,{$variant:"primary",$isConnected:"left",onClick:Ae,disabled:!y||re,children:re?"Uploading...":"Finish End"}),w.jsx(ZG,{$variant:"primary",$isConnected:"right",onClick:Ie,disabled:!y||re,title:"Take picture and finish end","data-testid":"camera-finish-end-button",children:"📷"})]}),w.jsx(Tc,{$variant:"danger",onClick:Re,children:"Finish Session"})]})}),w.jsx(XD,{isOpen:Y,onClose:Ge,triggerElementRef:ie})]})};O.div`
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
`;const mX=uA`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`,vX=uA`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`,yX=O.div`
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
  animation: ${e=>e.$isExiting?vX:mX} 0.3s ease-out;

  @media (max-width: 768px) {
    top: 16px;
    right: 16px;
    left: 16px;
    min-width: auto;
  }
`,bX=O.span`
  font-size: 16px;
  color: white;
`,xX=({message:e,isVisible:t,onClose:n,duration:a=1e3})=>{const[o,u]=x.useState(!1);return x.useEffect(()=>{if(t){u(!1);const c=setTimeout(()=>{u(!0),setTimeout(n,300)},a);return()=>clearTimeout(c)}},[t,a,n]),t?w.jsxs(yX,{$isVisible:t,$isExiting:o,"data-testid":"toast-notification",children:[w.jsx(bX,{children:"✓"}),e]}):null};function wX(){const e=wG(),t=jG(),[n,a]=yr.useState(!1);yr.useEffect(()=>{if(t.pendingCount>0||t.isSyncing)a(!0);else{const u=setTimeout(()=>a(!1),3e3);return()=>clearTimeout(u)}},[t.pendingCount,t.isSyncing]);const o=()=>{CG()};return e&&!n?null:w.jsxs("div",{className:"offline-indicator",children:[!e&&w.jsxs("div",{className:"network-status offline",children:[w.jsx("span",{className:"status-icon",children:"⚠️"}),w.jsx("span",{className:"status-text",children:"You are offline. Your practice data will be saved locally and synced when you're back online."})]}),n&&w.jsxs("div",{className:`sync-status ${t.isSyncing?"syncing":t.lastError?"error":"pending"}`,children:[t.isSyncing&&w.jsxs(w.Fragment,{children:[w.jsx("span",{className:"sync-icon spinning",children:"🔄"}),w.jsx("span",{className:"sync-text",children:"Syncing..."})]}),!t.isSyncing&&t.pendingCount>0&&w.jsxs(w.Fragment,{children:[w.jsx("span",{className:"sync-icon",children:"📤"}),w.jsxs("span",{className:"sync-text",children:[t.pendingCount," item",t.pendingCount!==1?"s":""," pending sync"]}),e&&w.jsx("button",{className:"retry-button",onClick:o,"aria-label":"Retry sync",children:"Retry"})]}),!t.isSyncing&&t.pendingCount===0&&t.lastSyncTime&&w.jsxs(w.Fragment,{children:[w.jsx("span",{className:"sync-icon",children:"✅"}),w.jsx("span",{className:"sync-text",children:"All data synced"})]}),t.lastError&&w.jsxs("span",{className:"sync-error",title:t.lastError,children:["Error: ",t.lastError]})]})]})}function aA(e){return e.url}function SX(){const[e,t]=x.useState({isInitialized:!1,isLoading:!0,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});x.useEffect(()=>{let o=!0;const u=async f=>{if(La.isOnline)try{performance.mark("init-data-fetch-start");const[d,h]=await Promise.allSettled([pr.getProfile(),pr.getProfilePictureMetadata()]);if(performance.mark("init-data-fetch-end"),performance.measure("init-data-fetch","init-data-fetch-start","init-data-fetch-end"),!o)return;if(d.status==="rejected"){const b=d.reason;if(b instanceof Error&&(b.message.includes("401")||b.message.includes("Unauthorized")||b.message.includes("Invalid session token")||b.message.toLowerCase().includes("invalid token"))){r3(),o&&t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});return}}const p=d.status==="fulfilled"&&d.value?{...d.value,createdAt:d.value.createdAt||Date.now(),updatedAt:d.value.updatedAt||Date.now()}:null,m=h.status==="fulfilled"&&h.value?h.value:null,y=m?aA(m):null;if(!o)return;t({isInitialized:!0,isLoading:!1,profile:p,profilePictureUrl:y,profilePictureMetadata:m,sessionToken:f}),performance.mark("app-init-complete"),performance.measure("app-init-total","app-init-start","app-init-complete"),y&&f&&dm(y,f).catch(b=>{})}catch{if(!o)return;t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:f})}};return(async()=>{performance.mark("app-init-start"),performance.mark("token-fetch-start");const f=await Na();performance.mark("token-fetch-end"),performance.measure("token-fetch","token-fetch-start","token-fetch-end"),o&&(t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:f}),La.isOnline&&(f?u(f).catch(d=>{}):pr.getProfile().then(async()=>{const d=await Na();d&&o&&await u(d)}).catch(d=>{})))})(),()=>{o=!1}},[]);const n=x.useCallback(async()=>{try{const o=await pr.getProfile();if(o){const u={...o,createdAt:o.createdAt||Date.now(),updatedAt:o.updatedAt||Date.now()};t(c=>({...c,profile:u}))}else t(u=>({...u,profile:null}))}catch{t(u=>({...u,profile:null}))}},[]),a=x.useCallback(async()=>{try{const o=await pr.getProfilePictureMetadata();if(o){const u=aA(o);t(f=>({...f,profilePictureUrl:u,profilePictureMetadata:o}));const c=await Na();c&&dm(u,c).catch(f=>{})}else t(u=>({...u,profilePictureUrl:null,profilePictureMetadata:null}))}catch{t(u=>({...u,profilePictureUrl:null,profilePictureMetadata:null}))}},[]);return{...e,refreshProfile:n,refreshProfilePicture:a}}function EX({children:e}){const t=SX();return w.jsx(CA.Provider,{value:t,children:e})}const w6=ov.localNoteDismissedKey,AX=O.div`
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
`,OX=O.button`
  flex: none;
  border: none;
  background: transparent;
  color: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  padding: 0 2px;
`;function TX(){try{return localStorage.getItem(w6)==="1"}catch{return!1}}function jX(){const[e,t]=x.useState(TX);if(e)return null;const n=()=>{try{localStorage.setItem(w6,"1")}catch{}t(!0)};return w.jsxs(AX,{role:"note","data-testid":"local-mode-note",children:[w.jsx("span",{children:RA}),w.jsx(OX,{type:"button",onClick:n,"aria-label":"Dismiss note","data-testid":"local-mode-note-dismiss",children:"×"})]})}const Ln={innerBull:.635,outerBull:1.59,trebleInner:9.9,trebleOuter:10.7,doubleInner:16.2,doubleOuter:17,radius:22.55},CX=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],iA=25,hr={black:"#1f1f1f",cream:"#f3e6c4",red:"#d62828",green:"#1b7a3a",surround:"#111111",wire:"#9ca3af"},MX=Ln.radius;function ru(e,t){const n=t*Math.PI/180;return`${(e*Math.sin(n)).toFixed(4)} ${(-e*Math.cos(n)).toFixed(4)}`}function kX(e,t,n,a){return`M${ru(e,n)} L${ru(t,n)} A${t} ${t} 0 0 1 ${ru(t,a)} L${ru(e,a)} A${e} ${e} 0 0 0 ${ru(e,n)} Z`}function oA(e){const t=Ln.doubleOuter+2.7,n=e*Math.PI/180;return{x:t*Math.sin(n),y:-t*Math.cos(n)}}const _X=[{r0:Ln.outerBull,r1:Ln.trebleInner,scoring:!1,name:"s"},{r0:Ln.trebleInner,r1:Ln.trebleOuter,scoring:!0,name:"t"},{r0:Ln.trebleOuter,r1:Ln.doubleInner,scoring:!1,name:"s"},{r0:Ln.doubleInner,r1:Ln.doubleOuter,scoring:!0,name:"d"}];yr.memo(function(){return w.jsxs("g",{children:[w.jsx("circle",{r:MX,fill:hr.surround}),CX.map((t,n)=>{const a=n*18-9,o=n*18+9,u=n%2===0;return w.jsxs("g",{children:[_X.map(({r0:c,r1:f,scoring:d,name:h})=>w.jsx("path",{d:kX(c,f,a,o),fill:d?u?hr.red:hr.green:u?hr.black:hr.cream,stroke:hr.wire,strokeWidth:.05},`${h}${c}`)),w.jsx("text",{x:oA(n*18).x,y:oA(n*18).y,fill:"#f9fafb",fontSize:2.6,fontWeight:700,textAnchor:"middle",dominantBaseline:"central",style:{userSelect:"none",pointerEvents:"none"},children:t})]},t)}),w.jsx("circle",{r:Ln.outerBull,fill:hr.green,stroke:hr.wire,strokeWidth:.05}),w.jsx("circle",{r:Ln.innerBull,fill:hr.red,stroke:hr.wire,strokeWidth:.05})]})});O.div`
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
`;[...[20,19,18,17,16,15,14,13,12,11,10].map(e=>({segment:e,multiplier:3})),...Array.from({length:20},(e,t)=>({segment:20-t,multiplier:1})),...[9,8,7,6,5,4,3,2,1].map(e=>({segment:e,multiplier:3}))];const ta="#14532d";O.div`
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
  color: ${ta};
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
    ${e=>e.$variant==="primary"?ta:e.$variant==="danger"?"#dc2626":"#d1d5db"};
  background: ${e=>e.$variant==="primary"?ta:e.$variant==="danger"?"#ef4444":"#ffffff"};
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
  color: ${e=>e.$empty?"#9ca3af":ta};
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
  color: ${ta};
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
  border: 2px solid ${e=>e.$active?ta:"#e5e7eb"};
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
  color: ${ta};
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
  color: ${ta};
`;O.span`
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
  background: ${e=>e.$tone==="bust"?"#dc2626":ta};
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
`;const lA=$k`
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
`,DX=O.div`
  min-height: 100vh;
  background: #f8f9fa;
`;function zX(){const{isInitialized:e,isLoading:t}=gv(),n=K1.targetSize,a=K1.endType,[o,u]=x.useState({message:"",isVisible:!1});x.useEffect(()=>{const f=d=>{u({message:d.detail.message,isVisible:!0})};return window.addEventListener("profileSaveSuccess",f),()=>window.removeEventListener("profileSaveSuccess",f)},[]);const c=()=>{u(f=>({...f,isVisible:!1}))};return!e||t?w.jsxs(w.Fragment,{children:[w.jsx(lA,{}),w.jsx(av,{title:"Loading AIrcherlog...",showSpinner:!0})]}):w.jsxs(DX,{children:[w.jsx(lA,{}),w.jsx(wX,{}),w.jsx(jX,{}),w.jsxs(t4,{children:[w.jsx(cm,{path:"/",element:w.jsx(gX,{targetSize:n,endType:a})}),w.jsx(cm,{path:"*",element:w.jsx(J3,{to:"/",replace:!0})})]}),w.jsx(xX,{message:o.message,isVisible:o.isVisible,onClose:c,duration:1e3})]})}function PX(){return w.jsx(EX,{children:w.jsx(zX,{})})}const iv="/archery/";Na().catch(e=>{});iD();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register(`${iv}sw.js`,{scope:iv}).then(e=>{}).catch(e=>{})});c3.createRoot(document.getElementById("root")).render(w.jsx(x.StrictMode,{children:w.jsx(A4,{basename:iv.replace(/\/$/,"")||void 0,children:w.jsx(PX,{})})}));export{BX as i};

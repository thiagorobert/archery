var Ok=Object.defineProperty;var Tk=(e,t,n)=>t in e?Ok(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var ln=(e,t,n)=>Tk(e,typeof t!="symbol"?t+"":t,n);import{r as x,d as T,R as Xr,a as jk,m as tA,f as Ck}from"./styled-components-BGXhcDSk.js";import{r as pf,a as nA,g as Si}from"./react-vendor-9sitkZcQ.js";import{T as wo,a as tu,t as ng,D as rg,b as rA,V as mf,p as dr,g as za,B as Mk,c as kk,l as aA,r as _k,d as Dk,e as zk,s as er,F as Pk,I as nv,f as cp,h as Nk,i as Ul,j as R1,k as Rk,m as Lk,n as Is,o as L1,q as qs,u as Qn,v as fr,w as $1,x as Hs,y as Ys,z as $k,A as U1,C as fp,E as Uk,G as dp,H as B1,J as I1,K as Bk,L as Ik,M as qk,N as Hk,O as Yk,P as Gk,Q as Xk,_ as Kk,R as Vk,S as q1}from"./utils-o-eTmdYz.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const u of o)if(u.type==="childList")for(const c of u.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function n(o){const u={};return o.integrity&&(u.integrity=o.integrity),o.referrerPolicy&&(u.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?u.credentials="include":o.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(o){if(o.ep)return;o.ep=!0;const u=n(o);fetch(o.href,u)}})();var hp={exports:{}},Bl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var H1;function Fk(){if(H1)return Bl;H1=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,o,u){var c=null;if(u!==void 0&&(c=""+u),o.key!==void 0&&(c=""+o.key),"key"in o){u={};for(var f in o)f!=="key"&&(u[f]=o[f])}else u=o;return o=u.ref,{$$typeof:e,type:a,key:c,ref:o!==void 0?o:null,props:u}}return Bl.Fragment=t,Bl.jsx=n,Bl.jsxs=n,Bl}var Y1;function Zk(){return Y1||(Y1=1,hp.exports=Fk()),hp.exports}var S=Zk(),pp={exports:{}},Il={},mp={exports:{}},gp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var G1;function Qk(){return G1||(G1=1,(function(e){function t(L,X){var oe=L.length;L.push(X);e:for(;0<oe;){var ue=oe-1>>>1,Ae=L[ue];if(0<o(Ae,X))L[ue]=X,L[oe]=Ae,oe=ue;else break e}}function n(L){return L.length===0?null:L[0]}function a(L){if(L.length===0)return null;var X=L[0],oe=L.pop();if(oe!==X){L[0]=oe;e:for(var ue=0,Ae=L.length,Ne=Ae>>>1;ue<Ne;){var Ce=2*(ue+1)-1,Te=L[Ce],Ge=Ce+1,Ie=L[Ge];if(0>o(Te,oe))Ge<Ae&&0>o(Ie,Te)?(L[ue]=Ie,L[Ge]=oe,ue=Ge):(L[ue]=Te,L[Ce]=oe,ue=Ce);else if(Ge<Ae&&0>o(Ie,oe))L[ue]=Ie,L[Ge]=oe,ue=Ge;else break e}}return X}function o(L,X){var oe=L.sortIndex-X.sortIndex;return oe!==0?oe:L.id-X.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;e.unstable_now=function(){return u.now()}}else{var c=Date,f=c.now();e.unstable_now=function(){return c.now()-f}}var d=[],h=[],p=1,g=null,y=3,b=!1,A=!1,E=!1,w=!1,j=typeof setTimeout=="function"?setTimeout:null,M=typeof clearTimeout=="function"?clearTimeout:null,k=typeof setImmediate<"u"?setImmediate:null;function N(L){for(var X=n(h);X!==null;){if(X.callback===null)a(h);else if(X.startTime<=L)a(h),X.sortIndex=X.expirationTime,t(d,X);else break;X=n(h)}}function D(L){if(E=!1,N(L),!A)if(n(d)!==null)A=!0,$||($=!0,ae());else{var X=n(h);X!==null&&ve(D,X.startTime-L)}}var $=!1,Y=-1,F=5,W=-1;function le(){return w?!0:!(e.unstable_now()-W<F)}function te(){if(w=!1,$){var L=e.unstable_now();W=L;var X=!0;try{e:{A=!1,E&&(E=!1,M(Y),Y=-1),b=!0;var oe=y;try{t:{for(N(L),g=n(d);g!==null&&!(g.expirationTime>L&&le());){var ue=g.callback;if(typeof ue=="function"){g.callback=null,y=g.priorityLevel;var Ae=ue(g.expirationTime<=L);if(L=e.unstable_now(),typeof Ae=="function"){g.callback=Ae,N(L),X=!0;break t}g===n(d)&&a(d),N(L)}else a(d);g=n(d)}if(g!==null)X=!0;else{var Ne=n(h);Ne!==null&&ve(D,Ne.startTime-L),X=!1}}break e}finally{g=null,y=oe,b=!1}X=void 0}}finally{X?ae():$=!1}}}var ae;if(typeof k=="function")ae=function(){k(te)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,me=se.port2;se.port1.onmessage=te,ae=function(){me.postMessage(null)}}else ae=function(){j(te,0)};function ve(L,X){Y=j(function(){L(e.unstable_now())},X)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(L){L.callback=null},e.unstable_forceFrameRate=function(L){0>L||125<L||(F=0<L?Math.floor(1e3/L):5)},e.unstable_getCurrentPriorityLevel=function(){return y},e.unstable_next=function(L){switch(y){case 1:case 2:case 3:var X=3;break;default:X=y}var oe=y;y=X;try{return L()}finally{y=oe}},e.unstable_requestPaint=function(){w=!0},e.unstable_runWithPriority=function(L,X){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var oe=y;y=L;try{return X()}finally{y=oe}},e.unstable_scheduleCallback=function(L,X,oe){var ue=e.unstable_now();switch(typeof oe=="object"&&oe!==null?(oe=oe.delay,oe=typeof oe=="number"&&0<oe?ue+oe:ue):oe=ue,L){case 1:var Ae=-1;break;case 2:Ae=250;break;case 5:Ae=1073741823;break;case 4:Ae=1e4;break;default:Ae=5e3}return Ae=oe+Ae,L={id:p++,callback:X,priorityLevel:L,startTime:oe,expirationTime:Ae,sortIndex:-1},oe>ue?(L.sortIndex=oe,t(h,L),n(d)===null&&L===n(h)&&(E?(M(Y),Y=-1):E=!0,ve(D,oe-ue))):(L.sortIndex=Ae,t(d,L),A||b||(A=!0,$||($=!0,ae()))),L},e.unstable_shouldYield=le,e.unstable_wrapCallback=function(L){var X=y;return function(){var oe=y;y=X;try{return L.apply(this,arguments)}finally{y=oe}}}})(gp)),gp}var X1;function Wk(){return X1||(X1=1,mp.exports=Qk()),mp.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var K1;function Jk(){if(K1)return Il;K1=1;var e=Wk(),t=pf(),n=nA();function a(r){var i="https://react.dev/errors/"+r;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)i+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+r+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(r){return!(!r||r.nodeType!==1&&r.nodeType!==9&&r.nodeType!==11)}function u(r){var i=r,l=r;if(r.alternate)for(;i.return;)i=i.return;else{r=i;do i=r,(i.flags&4098)!==0&&(l=i.return),r=i.return;while(r)}return i.tag===3?l:null}function c(r){if(r.tag===13){var i=r.memoizedState;if(i===null&&(r=r.alternate,r!==null&&(i=r.memoizedState)),i!==null)return i.dehydrated}return null}function f(r){if(u(r)!==r)throw Error(a(188))}function d(r){var i=r.alternate;if(!i){if(i=u(r),i===null)throw Error(a(188));return i!==r?null:r}for(var l=r,s=i;;){var m=l.return;if(m===null)break;var v=m.alternate;if(v===null){if(s=m.return,s!==null){l=s;continue}break}if(m.child===v.child){for(v=m.child;v;){if(v===l)return f(m),r;if(v===s)return f(m),i;v=v.sibling}throw Error(a(188))}if(l.return!==s.return)l=m,s=v;else{for(var O=!1,C=m.child;C;){if(C===l){O=!0,l=m,s=v;break}if(C===s){O=!0,s=m,l=v;break}C=C.sibling}if(!O){for(C=v.child;C;){if(C===l){O=!0,l=v,s=m;break}if(C===s){O=!0,s=v,l=m;break}C=C.sibling}if(!O)throw Error(a(189))}}if(l.alternate!==s)throw Error(a(190))}if(l.tag!==3)throw Error(a(188));return l.stateNode.current===l?r:i}function h(r){var i=r.tag;if(i===5||i===26||i===27||i===6)return r;for(r=r.child;r!==null;){if(i=h(r),i!==null)return i;r=r.sibling}return null}var p=Object.assign,g=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),A=Symbol.for("react.fragment"),E=Symbol.for("react.strict_mode"),w=Symbol.for("react.profiler"),j=Symbol.for("react.provider"),M=Symbol.for("react.consumer"),k=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),D=Symbol.for("react.suspense"),$=Symbol.for("react.suspense_list"),Y=Symbol.for("react.memo"),F=Symbol.for("react.lazy"),W=Symbol.for("react.activity"),le=Symbol.for("react.memo_cache_sentinel"),te=Symbol.iterator;function ae(r){return r===null||typeof r!="object"?null:(r=te&&r[te]||r["@@iterator"],typeof r=="function"?r:null)}var se=Symbol.for("react.client.reference");function me(r){if(r==null)return null;if(typeof r=="function")return r.$$typeof===se?null:r.displayName||r.name||null;if(typeof r=="string")return r;switch(r){case A:return"Fragment";case w:return"Profiler";case E:return"StrictMode";case D:return"Suspense";case $:return"SuspenseList";case W:return"Activity"}if(typeof r=="object")switch(r.$$typeof){case b:return"Portal";case k:return(r.displayName||"Context")+".Provider";case M:return(r._context.displayName||"Context")+".Consumer";case N:var i=r.render;return r=r.displayName,r||(r=i.displayName||i.name||"",r=r!==""?"ForwardRef("+r+")":"ForwardRef"),r;case Y:return i=r.displayName||null,i!==null?i:me(r.type)||"Memo";case F:i=r._payload,r=r._init;try{return me(r(i))}catch{}}return null}var ve=Array.isArray,L=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},ue=[],Ae=-1;function Ne(r){return{current:r}}function Ce(r){0>Ae||(r.current=ue[Ae],ue[Ae]=null,Ae--)}function Te(r,i){Ae++,ue[Ae]=r.current,r.current=i}var Ge=Ne(null),Ie=Ne(null),qt=Ne(null),Vt=Ne(null);function Ft(r,i){switch(Te(qt,i),Te(Ie,r),Te(Ge,null),i.nodeType){case 9:case 11:r=(r=i.documentElement)&&(r=r.namespaceURI)?c1(r):0;break;default:if(r=i.tagName,i=i.namespaceURI)i=c1(i),r=f1(i,r);else switch(r){case"svg":r=1;break;case"math":r=2;break;default:r=0}}Ce(Ge),Te(Ge,r)}function ee(){Ce(Ge),Ce(Ie),Ce(qt)}function Se(r){r.memoizedState!==null&&Te(Vt,r);var i=Ge.current,l=f1(i,r.type);i!==l&&(Te(Ie,r),Te(Ge,l))}function je(r){Ie.current===r&&(Ce(Ge),Ce(Ie)),Vt.current===r&&(Ce(Vt),Pl._currentValue=oe)}var z=Object.prototype.hasOwnProperty,Q=e.unstable_scheduleCallback,H=e.unstable_cancelCallback,K=e.unstable_shouldYield,ne=e.unstable_requestPaint,re=e.unstable_now,ie=e.unstable_getCurrentPriorityLevel,Oe=e.unstable_ImmediatePriority,he=e.unstable_UserBlockingPriority,de=e.unstable_NormalPriority,Pe=e.unstable_LowPriority,He=e.unstable_IdlePriority,Re=e.log,$e=e.unstable_setDisableYieldValue,xe=null,_e=null;function Ye(r){if(typeof Re=="function"&&$e(r),_e&&typeof _e.setStrictMode=="function")try{_e.setStrictMode(xe,r)}catch{}}var ct=Math.clz32?Math.clz32:oa,ia=Math.log,Pt=Math.LN2;function oa(r){return r>>>=0,r===0?32:31-(ia(r)/Pt|0)|0}var xr=256,Xn=4194304;function Kn(r){var i=r&42;if(i!==0)return i;switch(r&-r){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return r&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return r}}function ut(r,i,l){var s=r.pendingLanes;if(s===0)return 0;var m=0,v=r.suspendedLanes,O=r.pingedLanes;r=r.warmLanes;var C=s&134217727;return C!==0?(s=C&~v,s!==0?m=Kn(s):(O&=C,O!==0?m=Kn(O):l||(l=C&~r,l!==0&&(m=Kn(l))))):(C=s&~v,C!==0?m=Kn(C):O!==0?m=Kn(O):l||(l=s&~r,l!==0&&(m=Kn(l)))),m===0?0:i!==0&&i!==m&&(i&v)===0&&(v=m&-m,l=i&-i,v>=l||v===32&&(l&4194048)!==0)?i:m}function jn(r,i){return(r.pendingLanes&~(r.suspendedLanes&~r.pingedLanes)&i)===0}function Wf(r,i){switch(r){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Oi(){var r=xr;return xr<<=1,(xr&4194048)===0&&(xr=256),r}function V0(){var r=Xn;return Xn<<=1,(Xn&62914560)===0&&(Xn=4194304),r}function Jf(r){for(var i=[],l=0;31>l;l++)i.push(r);return i}function Yo(r,i){r.pendingLanes|=i,i!==268435456&&(r.suspendedLanes=0,r.pingedLanes=0,r.warmLanes=0)}function hM(r,i,l,s,m,v){var O=r.pendingLanes;r.pendingLanes=l,r.suspendedLanes=0,r.pingedLanes=0,r.warmLanes=0,r.expiredLanes&=l,r.entangledLanes&=l,r.errorRecoveryDisabledLanes&=l,r.shellSuspendCounter=0;var C=r.entanglements,_=r.expirationTimes,B=r.hiddenUpdates;for(l=O&~l;0<l;){var V=31-ct(l),J=1<<V;C[V]=0,_[V]=-1;var I=B[V];if(I!==null)for(B[V]=null,V=0;V<I.length;V++){var q=I[V];q!==null&&(q.lane&=-536870913)}l&=~J}s!==0&&F0(r,s,0),v!==0&&m===0&&r.tag!==0&&(r.suspendedLanes|=v&~(O&~i))}function F0(r,i,l){r.pendingLanes|=i,r.suspendedLanes&=~i;var s=31-ct(i);r.entangledLanes|=i,r.entanglements[s]=r.entanglements[s]|1073741824|l&4194090}function Z0(r,i){var l=r.entangledLanes|=i;for(r=r.entanglements;l;){var s=31-ct(l),m=1<<s;m&i|r[s]&i&&(r[s]|=i),l&=~m}}function ed(r){switch(r){case 2:r=1;break;case 8:r=4;break;case 32:r=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:r=128;break;case 268435456:r=134217728;break;default:r=0}return r}function td(r){return r&=-r,2<r?8<r?(r&134217727)!==0?32:268435456:8:2}function Q0(){var r=X.p;return r!==0?r:(r=window.event,r===void 0?32:k1(r.type))}function pM(r,i){var l=X.p;try{return X.p=r,i()}finally{X.p=l}}var la=Math.random().toString(36).slice(2),Ht="__reactFiber$"+la,tn="__reactProps$"+la,Ti="__reactContainer$"+la,nd="__reactEvents$"+la,mM="__reactListeners$"+la,gM="__reactHandles$"+la,W0="__reactResources$"+la,Go="__reactMarker$"+la;function rd(r){delete r[Ht],delete r[tn],delete r[nd],delete r[mM],delete r[gM]}function ji(r){var i=r[Ht];if(i)return i;for(var l=r.parentNode;l;){if(i=l[Ti]||l[Ht]){if(l=i.alternate,i.child!==null||l!==null&&l.child!==null)for(r=m1(r);r!==null;){if(l=r[Ht])return l;r=m1(r)}return i}r=l,l=r.parentNode}return null}function Ci(r){if(r=r[Ht]||r[Ti]){var i=r.tag;if(i===5||i===6||i===13||i===26||i===27||i===3)return r}return null}function Xo(r){var i=r.tag;if(i===5||i===26||i===27||i===6)return r.stateNode;throw Error(a(33))}function Mi(r){var i=r[W0];return i||(i=r[W0]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function jt(r){r[Go]=!0}var J0=new Set,ey={};function qa(r,i){ki(r,i),ki(r+"Capture",i)}function ki(r,i){for(ey[r]=i,r=0;r<i.length;r++)J0.add(i[r])}var vM=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ty={},ny={};function yM(r){return z.call(ny,r)?!0:z.call(ty,r)?!1:vM.test(r)?ny[r]=!0:(ty[r]=!0,!1)}function _u(r,i,l){if(yM(i))if(l===null)r.removeAttribute(i);else{switch(typeof l){case"undefined":case"function":case"symbol":r.removeAttribute(i);return;case"boolean":var s=i.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){r.removeAttribute(i);return}}r.setAttribute(i,""+l)}}function Du(r,i,l){if(l===null)r.removeAttribute(i);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":r.removeAttribute(i);return}r.setAttribute(i,""+l)}}function wr(r,i,l,s){if(s===null)r.removeAttribute(l);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":r.removeAttribute(l);return}r.setAttributeNS(i,l,""+s)}}var ad,ry;function _i(r){if(ad===void 0)try{throw Error()}catch(l){var i=l.stack.trim().match(/\n( *(at )?)/);ad=i&&i[1]||"",ry=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ad+r+ry}var id=!1;function od(r,i){if(!r||id)return"";id=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(i){var J=function(){throw Error()};if(Object.defineProperty(J.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(J,[])}catch(q){var I=q}Reflect.construct(r,[],J)}else{try{J.call()}catch(q){I=q}r.call(J.prototype)}}else{try{throw Error()}catch(q){I=q}(J=r())&&typeof J.catch=="function"&&J.catch(function(){})}}catch(q){if(q&&I&&typeof q.stack=="string")return[q.stack,I.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var m=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");m&&m.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var v=s.DetermineComponentFrameRoot(),O=v[0],C=v[1];if(O&&C){var _=O.split(`
`),B=C.split(`
`);for(m=s=0;s<_.length&&!_[s].includes("DetermineComponentFrameRoot");)s++;for(;m<B.length&&!B[m].includes("DetermineComponentFrameRoot");)m++;if(s===_.length||m===B.length)for(s=_.length-1,m=B.length-1;1<=s&&0<=m&&_[s]!==B[m];)m--;for(;1<=s&&0<=m;s--,m--)if(_[s]!==B[m]){if(s!==1||m!==1)do if(s--,m--,0>m||_[s]!==B[m]){var V=`
`+_[s].replace(" at new "," at ");return r.displayName&&V.includes("<anonymous>")&&(V=V.replace("<anonymous>",r.displayName)),V}while(1<=s&&0<=m);break}}}finally{id=!1,Error.prepareStackTrace=l}return(l=r?r.displayName||r.name:"")?_i(l):""}function bM(r){switch(r.tag){case 26:case 27:case 5:return _i(r.type);case 16:return _i("Lazy");case 13:return _i("Suspense");case 19:return _i("SuspenseList");case 0:case 15:return od(r.type,!1);case 11:return od(r.type.render,!1);case 1:return od(r.type,!0);case 31:return _i("Activity");default:return""}}function ay(r){try{var i="";do i+=bM(r),r=r.return;while(r);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}function Cn(r){switch(typeof r){case"bigint":case"boolean":case"number":case"string":case"undefined":return r;case"object":return r;default:return""}}function iy(r){var i=r.type;return(r=r.nodeName)&&r.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function xM(r){var i=iy(r)?"checked":"value",l=Object.getOwnPropertyDescriptor(r.constructor.prototype,i),s=""+r[i];if(!r.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var m=l.get,v=l.set;return Object.defineProperty(r,i,{configurable:!0,get:function(){return m.call(this)},set:function(O){s=""+O,v.call(this,O)}}),Object.defineProperty(r,i,{enumerable:l.enumerable}),{getValue:function(){return s},setValue:function(O){s=""+O},stopTracking:function(){r._valueTracker=null,delete r[i]}}}}function zu(r){r._valueTracker||(r._valueTracker=xM(r))}function oy(r){if(!r)return!1;var i=r._valueTracker;if(!i)return!0;var l=i.getValue(),s="";return r&&(s=iy(r)?r.checked?"true":"false":r.value),r=s,r!==l?(i.setValue(r),!0):!1}function Pu(r){if(r=r||(typeof document<"u"?document:void 0),typeof r>"u")return null;try{return r.activeElement||r.body}catch{return r.body}}var wM=/[\n"\\]/g;function Mn(r){return r.replace(wM,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function ld(r,i,l,s,m,v,O,C){r.name="",O!=null&&typeof O!="function"&&typeof O!="symbol"&&typeof O!="boolean"?r.type=O:r.removeAttribute("type"),i!=null?O==="number"?(i===0&&r.value===""||r.value!=i)&&(r.value=""+Cn(i)):r.value!==""+Cn(i)&&(r.value=""+Cn(i)):O!=="submit"&&O!=="reset"||r.removeAttribute("value"),i!=null?ud(r,O,Cn(i)):l!=null?ud(r,O,Cn(l)):s!=null&&r.removeAttribute("value"),m==null&&v!=null&&(r.defaultChecked=!!v),m!=null&&(r.checked=m&&typeof m!="function"&&typeof m!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?r.name=""+Cn(C):r.removeAttribute("name")}function ly(r,i,l,s,m,v,O,C){if(v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(r.type=v),i!=null||l!=null){if(!(v!=="submit"&&v!=="reset"||i!=null))return;l=l!=null?""+Cn(l):"",i=i!=null?""+Cn(i):l,C||i===r.value||(r.value=i),r.defaultValue=i}s=s??m,s=typeof s!="function"&&typeof s!="symbol"&&!!s,r.checked=C?r.checked:!!s,r.defaultChecked=!!s,O!=null&&typeof O!="function"&&typeof O!="symbol"&&typeof O!="boolean"&&(r.name=O)}function ud(r,i,l){i==="number"&&Pu(r.ownerDocument)===r||r.defaultValue===""+l||(r.defaultValue=""+l)}function Di(r,i,l,s){if(r=r.options,i){i={};for(var m=0;m<l.length;m++)i["$"+l[m]]=!0;for(l=0;l<r.length;l++)m=i.hasOwnProperty("$"+r[l].value),r[l].selected!==m&&(r[l].selected=m),m&&s&&(r[l].defaultSelected=!0)}else{for(l=""+Cn(l),i=null,m=0;m<r.length;m++){if(r[m].value===l){r[m].selected=!0,s&&(r[m].defaultSelected=!0);return}i!==null||r[m].disabled||(i=r[m])}i!==null&&(i.selected=!0)}}function uy(r,i,l){if(i!=null&&(i=""+Cn(i),i!==r.value&&(r.value=i),l==null)){r.defaultValue!==i&&(r.defaultValue=i);return}r.defaultValue=l!=null?""+Cn(l):""}function sy(r,i,l,s){if(i==null){if(s!=null){if(l!=null)throw Error(a(92));if(ve(s)){if(1<s.length)throw Error(a(93));s=s[0]}l=s}l==null&&(l=""),i=l}l=Cn(i),r.defaultValue=l,s=r.textContent,s===l&&s!==""&&s!==null&&(r.value=s)}function zi(r,i){if(i){var l=r.firstChild;if(l&&l===r.lastChild&&l.nodeType===3){l.nodeValue=i;return}}r.textContent=i}var SM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function cy(r,i,l){var s=i.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?s?r.setProperty(i,""):i==="float"?r.cssFloat="":r[i]="":s?r.setProperty(i,l):typeof l!="number"||l===0||SM.has(i)?i==="float"?r.cssFloat=l:r[i]=(""+l).trim():r[i]=l+"px"}function fy(r,i,l){if(i!=null&&typeof i!="object")throw Error(a(62));if(r=r.style,l!=null){for(var s in l)!l.hasOwnProperty(s)||i!=null&&i.hasOwnProperty(s)||(s.indexOf("--")===0?r.setProperty(s,""):s==="float"?r.cssFloat="":r[s]="");for(var m in i)s=i[m],i.hasOwnProperty(m)&&l[m]!==s&&cy(r,m,s)}else for(var v in i)i.hasOwnProperty(v)&&cy(r,v,i[v])}function sd(r){if(r.indexOf("-")===-1)return!1;switch(r){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var EM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),AM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Nu(r){return AM.test(""+r)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":r}var cd=null;function fd(r){return r=r.target||r.srcElement||window,r.correspondingUseElement&&(r=r.correspondingUseElement),r.nodeType===3?r.parentNode:r}var Pi=null,Ni=null;function dy(r){var i=Ci(r);if(i&&(r=i.stateNode)){var l=r[tn]||null;e:switch(r=i.stateNode,i.type){case"input":if(ld(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),i=l.name,l.type==="radio"&&i!=null){for(l=r;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+Mn(""+i)+'"][type="radio"]'),i=0;i<l.length;i++){var s=l[i];if(s!==r&&s.form===r.form){var m=s[tn]||null;if(!m)throw Error(a(90));ld(s,m.value,m.defaultValue,m.defaultValue,m.checked,m.defaultChecked,m.type,m.name)}}for(i=0;i<l.length;i++)s=l[i],s.form===r.form&&oy(s)}break e;case"textarea":uy(r,l.value,l.defaultValue);break e;case"select":i=l.value,i!=null&&Di(r,!!l.multiple,i,!1)}}}var dd=!1;function hy(r,i,l){if(dd)return r(i,l);dd=!0;try{var s=r(i);return s}finally{if(dd=!1,(Pi!==null||Ni!==null)&&(xs(),Pi&&(i=Pi,r=Ni,Ni=Pi=null,dy(i),r)))for(i=0;i<r.length;i++)dy(r[i])}}function Ko(r,i){var l=r.stateNode;if(l===null)return null;var s=l[tn]||null;if(s===null)return null;l=s[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(r=r.type,s=!(r==="button"||r==="input"||r==="select"||r==="textarea")),r=!s;break e;default:r=!1}if(r)return null;if(l&&typeof l!="function")throw Error(a(231,i,typeof l));return l}var Sr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),hd=!1;if(Sr)try{var Vo={};Object.defineProperty(Vo,"passive",{get:function(){hd=!0}}),window.addEventListener("test",Vo,Vo),window.removeEventListener("test",Vo,Vo)}catch{hd=!1}var ua=null,pd=null,Ru=null;function py(){if(Ru)return Ru;var r,i=pd,l=i.length,s,m="value"in ua?ua.value:ua.textContent,v=m.length;for(r=0;r<l&&i[r]===m[r];r++);var O=l-r;for(s=1;s<=O&&i[l-s]===m[v-s];s++);return Ru=m.slice(r,1<s?1-s:void 0)}function Lu(r){var i=r.keyCode;return"charCode"in r?(r=r.charCode,r===0&&i===13&&(r=13)):r=i,r===10&&(r=13),32<=r||r===13?r:0}function $u(){return!0}function my(){return!1}function nn(r){function i(l,s,m,v,O){this._reactName=l,this._targetInst=m,this.type=s,this.nativeEvent=v,this.target=O,this.currentTarget=null;for(var C in r)r.hasOwnProperty(C)&&(l=r[C],this[C]=l?l(v):v[C]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?$u:my,this.isPropagationStopped=my,this}return p(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=$u)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=$u)},persist:function(){},isPersistent:$u}),i}var Ha={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(r){return r.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Uu=nn(Ha),Fo=p({},Ha,{view:0,detail:0}),OM=nn(Fo),md,gd,Zo,Bu=p({},Fo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:yd,button:0,buttons:0,relatedTarget:function(r){return r.relatedTarget===void 0?r.fromElement===r.srcElement?r.toElement:r.fromElement:r.relatedTarget},movementX:function(r){return"movementX"in r?r.movementX:(r!==Zo&&(Zo&&r.type==="mousemove"?(md=r.screenX-Zo.screenX,gd=r.screenY-Zo.screenY):gd=md=0,Zo=r),md)},movementY:function(r){return"movementY"in r?r.movementY:gd}}),gy=nn(Bu),TM=p({},Bu,{dataTransfer:0}),jM=nn(TM),CM=p({},Fo,{relatedTarget:0}),vd=nn(CM),MM=p({},Ha,{animationName:0,elapsedTime:0,pseudoElement:0}),kM=nn(MM),_M=p({},Ha,{clipboardData:function(r){return"clipboardData"in r?r.clipboardData:window.clipboardData}}),DM=nn(_M),zM=p({},Ha,{data:0}),vy=nn(zM),PM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},NM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},RM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function LM(r){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(r):(r=RM[r])?!!i[r]:!1}function yd(){return LM}var $M=p({},Fo,{key:function(r){if(r.key){var i=PM[r.key]||r.key;if(i!=="Unidentified")return i}return r.type==="keypress"?(r=Lu(r),r===13?"Enter":String.fromCharCode(r)):r.type==="keydown"||r.type==="keyup"?NM[r.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:yd,charCode:function(r){return r.type==="keypress"?Lu(r):0},keyCode:function(r){return r.type==="keydown"||r.type==="keyup"?r.keyCode:0},which:function(r){return r.type==="keypress"?Lu(r):r.type==="keydown"||r.type==="keyup"?r.keyCode:0}}),UM=nn($M),BM=p({},Bu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),yy=nn(BM),IM=p({},Fo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:yd}),qM=nn(IM),HM=p({},Ha,{propertyName:0,elapsedTime:0,pseudoElement:0}),YM=nn(HM),GM=p({},Bu,{deltaX:function(r){return"deltaX"in r?r.deltaX:"wheelDeltaX"in r?-r.wheelDeltaX:0},deltaY:function(r){return"deltaY"in r?r.deltaY:"wheelDeltaY"in r?-r.wheelDeltaY:"wheelDelta"in r?-r.wheelDelta:0},deltaZ:0,deltaMode:0}),XM=nn(GM),KM=p({},Ha,{newState:0,oldState:0}),VM=nn(KM),FM=[9,13,27,32],bd=Sr&&"CompositionEvent"in window,Qo=null;Sr&&"documentMode"in document&&(Qo=document.documentMode);var ZM=Sr&&"TextEvent"in window&&!Qo,by=Sr&&(!bd||Qo&&8<Qo&&11>=Qo),xy=" ",wy=!1;function Sy(r,i){switch(r){case"keyup":return FM.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ey(r){return r=r.detail,typeof r=="object"&&"data"in r?r.data:null}var Ri=!1;function QM(r,i){switch(r){case"compositionend":return Ey(i);case"keypress":return i.which!==32?null:(wy=!0,xy);case"textInput":return r=i.data,r===xy&&wy?null:r;default:return null}}function WM(r,i){if(Ri)return r==="compositionend"||!bd&&Sy(r,i)?(r=py(),Ru=pd=ua=null,Ri=!1,r):null;switch(r){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return by&&i.locale!=="ko"?null:i.data;default:return null}}var JM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ay(r){var i=r&&r.nodeName&&r.nodeName.toLowerCase();return i==="input"?!!JM[r.type]:i==="textarea"}function Oy(r,i,l,s){Pi?Ni?Ni.push(s):Ni=[s]:Pi=s,i=Ts(i,"onChange"),0<i.length&&(l=new Uu("onChange","change",null,l,s),r.push({event:l,listeners:i}))}var Wo=null,Jo=null;function e6(r){i1(r,0)}function Iu(r){var i=Xo(r);if(oy(i))return r}function Ty(r,i){if(r==="change")return i}var jy=!1;if(Sr){var xd;if(Sr){var wd="oninput"in document;if(!wd){var Cy=document.createElement("div");Cy.setAttribute("oninput","return;"),wd=typeof Cy.oninput=="function"}xd=wd}else xd=!1;jy=xd&&(!document.documentMode||9<document.documentMode)}function My(){Wo&&(Wo.detachEvent("onpropertychange",ky),Jo=Wo=null)}function ky(r){if(r.propertyName==="value"&&Iu(Jo)){var i=[];Oy(i,Jo,r,fd(r)),hy(e6,i)}}function t6(r,i,l){r==="focusin"?(My(),Wo=i,Jo=l,Wo.attachEvent("onpropertychange",ky)):r==="focusout"&&My()}function n6(r){if(r==="selectionchange"||r==="keyup"||r==="keydown")return Iu(Jo)}function r6(r,i){if(r==="click")return Iu(i)}function a6(r,i){if(r==="input"||r==="change")return Iu(i)}function i6(r,i){return r===i&&(r!==0||1/r===1/i)||r!==r&&i!==i}var fn=typeof Object.is=="function"?Object.is:i6;function el(r,i){if(fn(r,i))return!0;if(typeof r!="object"||r===null||typeof i!="object"||i===null)return!1;var l=Object.keys(r),s=Object.keys(i);if(l.length!==s.length)return!1;for(s=0;s<l.length;s++){var m=l[s];if(!z.call(i,m)||!fn(r[m],i[m]))return!1}return!0}function _y(r){for(;r&&r.firstChild;)r=r.firstChild;return r}function Dy(r,i){var l=_y(r);r=0;for(var s;l;){if(l.nodeType===3){if(s=r+l.textContent.length,r<=i&&s>=i)return{node:l,offset:i-r};r=s}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=_y(l)}}function zy(r,i){return r&&i?r===i?!0:r&&r.nodeType===3?!1:i&&i.nodeType===3?zy(r,i.parentNode):"contains"in r?r.contains(i):r.compareDocumentPosition?!!(r.compareDocumentPosition(i)&16):!1:!1}function Py(r){r=r!=null&&r.ownerDocument!=null&&r.ownerDocument.defaultView!=null?r.ownerDocument.defaultView:window;for(var i=Pu(r.document);i instanceof r.HTMLIFrameElement;){try{var l=typeof i.contentWindow.location.href=="string"}catch{l=!1}if(l)r=i.contentWindow;else break;i=Pu(r.document)}return i}function Sd(r){var i=r&&r.nodeName&&r.nodeName.toLowerCase();return i&&(i==="input"&&(r.type==="text"||r.type==="search"||r.type==="tel"||r.type==="url"||r.type==="password")||i==="textarea"||r.contentEditable==="true")}var o6=Sr&&"documentMode"in document&&11>=document.documentMode,Li=null,Ed=null,tl=null,Ad=!1;function Ny(r,i,l){var s=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Ad||Li==null||Li!==Pu(s)||(s=Li,"selectionStart"in s&&Sd(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),tl&&el(tl,s)||(tl=s,s=Ts(Ed,"onSelect"),0<s.length&&(i=new Uu("onSelect","select",null,i,l),r.push({event:i,listeners:s}),i.target=Li)))}function Ya(r,i){var l={};return l[r.toLowerCase()]=i.toLowerCase(),l["Webkit"+r]="webkit"+i,l["Moz"+r]="moz"+i,l}var $i={animationend:Ya("Animation","AnimationEnd"),animationiteration:Ya("Animation","AnimationIteration"),animationstart:Ya("Animation","AnimationStart"),transitionrun:Ya("Transition","TransitionRun"),transitionstart:Ya("Transition","TransitionStart"),transitioncancel:Ya("Transition","TransitionCancel"),transitionend:Ya("Transition","TransitionEnd")},Od={},Ry={};Sr&&(Ry=document.createElement("div").style,"AnimationEvent"in window||(delete $i.animationend.animation,delete $i.animationiteration.animation,delete $i.animationstart.animation),"TransitionEvent"in window||delete $i.transitionend.transition);function Ga(r){if(Od[r])return Od[r];if(!$i[r])return r;var i=$i[r],l;for(l in i)if(i.hasOwnProperty(l)&&l in Ry)return Od[r]=i[l];return r}var Ly=Ga("animationend"),$y=Ga("animationiteration"),Uy=Ga("animationstart"),l6=Ga("transitionrun"),u6=Ga("transitionstart"),s6=Ga("transitioncancel"),By=Ga("transitionend"),Iy=new Map,Td="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Td.push("scrollEnd");function Vn(r,i){Iy.set(r,i),qa(i,[r])}var qy=new WeakMap;function kn(r,i){if(typeof r=="object"&&r!==null){var l=qy.get(r);return l!==void 0?l:(i={value:r,source:i,stack:ay(i)},qy.set(r,i),i)}return{value:r,source:i,stack:ay(i)}}var _n=[],Ui=0,jd=0;function qu(){for(var r=Ui,i=jd=Ui=0;i<r;){var l=_n[i];_n[i++]=null;var s=_n[i];_n[i++]=null;var m=_n[i];_n[i++]=null;var v=_n[i];if(_n[i++]=null,s!==null&&m!==null){var O=s.pending;O===null?m.next=m:(m.next=O.next,O.next=m),s.pending=m}v!==0&&Hy(l,m,v)}}function Hu(r,i,l,s){_n[Ui++]=r,_n[Ui++]=i,_n[Ui++]=l,_n[Ui++]=s,jd|=s,r.lanes|=s,r=r.alternate,r!==null&&(r.lanes|=s)}function Cd(r,i,l,s){return Hu(r,i,l,s),Yu(r)}function Bi(r,i){return Hu(r,null,null,i),Yu(r)}function Hy(r,i,l){r.lanes|=l;var s=r.alternate;s!==null&&(s.lanes|=l);for(var m=!1,v=r.return;v!==null;)v.childLanes|=l,s=v.alternate,s!==null&&(s.childLanes|=l),v.tag===22&&(r=v.stateNode,r===null||r._visibility&1||(m=!0)),r=v,v=v.return;return r.tag===3?(v=r.stateNode,m&&i!==null&&(m=31-ct(l),r=v.hiddenUpdates,s=r[m],s===null?r[m]=[i]:s.push(i),i.lane=l|536870912),v):null}function Yu(r){if(50<Tl)throw Tl=0,Ph=null,Error(a(185));for(var i=r.return;i!==null;)r=i,i=r.return;return r.tag===3?r.stateNode:null}var Ii={};function c6(r,i,l,s){this.tag=r,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function dn(r,i,l,s){return new c6(r,i,l,s)}function Md(r){return r=r.prototype,!(!r||!r.isReactComponent)}function Er(r,i){var l=r.alternate;return l===null?(l=dn(r.tag,i,r.key,r.mode),l.elementType=r.elementType,l.type=r.type,l.stateNode=r.stateNode,l.alternate=r,r.alternate=l):(l.pendingProps=i,l.type=r.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=r.flags&65011712,l.childLanes=r.childLanes,l.lanes=r.lanes,l.child=r.child,l.memoizedProps=r.memoizedProps,l.memoizedState=r.memoizedState,l.updateQueue=r.updateQueue,i=r.dependencies,l.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},l.sibling=r.sibling,l.index=r.index,l.ref=r.ref,l.refCleanup=r.refCleanup,l}function Yy(r,i){r.flags&=65011714;var l=r.alternate;return l===null?(r.childLanes=0,r.lanes=i,r.child=null,r.subtreeFlags=0,r.memoizedProps=null,r.memoizedState=null,r.updateQueue=null,r.dependencies=null,r.stateNode=null):(r.childLanes=l.childLanes,r.lanes=l.lanes,r.child=l.child,r.subtreeFlags=0,r.deletions=null,r.memoizedProps=l.memoizedProps,r.memoizedState=l.memoizedState,r.updateQueue=l.updateQueue,r.type=l.type,i=l.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),r}function Gu(r,i,l,s,m,v){var O=0;if(s=r,typeof r=="function")Md(r)&&(O=1);else if(typeof r=="string")O=dk(r,l,Ge.current)?26:r==="html"||r==="head"||r==="body"?27:5;else e:switch(r){case W:return r=dn(31,l,i,m),r.elementType=W,r.lanes=v,r;case A:return Xa(l.children,m,v,i);case E:O=8,m|=24;break;case w:return r=dn(12,l,i,m|2),r.elementType=w,r.lanes=v,r;case D:return r=dn(13,l,i,m),r.elementType=D,r.lanes=v,r;case $:return r=dn(19,l,i,m),r.elementType=$,r.lanes=v,r;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case j:case k:O=10;break e;case M:O=9;break e;case N:O=11;break e;case Y:O=14;break e;case F:O=16,s=null;break e}O=29,l=Error(a(130,r===null?"null":typeof r,"")),s=null}return i=dn(O,l,i,m),i.elementType=r,i.type=s,i.lanes=v,i}function Xa(r,i,l,s){return r=dn(7,r,s,i),r.lanes=l,r}function kd(r,i,l){return r=dn(6,r,null,i),r.lanes=l,r}function _d(r,i,l){return i=dn(4,r.children!==null?r.children:[],r.key,i),i.lanes=l,i.stateNode={containerInfo:r.containerInfo,pendingChildren:null,implementation:r.implementation},i}var qi=[],Hi=0,Xu=null,Ku=0,Dn=[],zn=0,Ka=null,Ar=1,Or="";function Va(r,i){qi[Hi++]=Ku,qi[Hi++]=Xu,Xu=r,Ku=i}function Gy(r,i,l){Dn[zn++]=Ar,Dn[zn++]=Or,Dn[zn++]=Ka,Ka=r;var s=Ar;r=Or;var m=32-ct(s)-1;s&=~(1<<m),l+=1;var v=32-ct(i)+m;if(30<v){var O=m-m%5;v=(s&(1<<O)-1).toString(32),s>>=O,m-=O,Ar=1<<32-ct(i)+m|l<<m|s,Or=v+r}else Ar=1<<v|l<<m|s,Or=r}function Dd(r){r.return!==null&&(Va(r,1),Gy(r,1,0))}function zd(r){for(;r===Xu;)Xu=qi[--Hi],qi[Hi]=null,Ku=qi[--Hi],qi[Hi]=null;for(;r===Ka;)Ka=Dn[--zn],Dn[zn]=null,Or=Dn[--zn],Dn[zn]=null,Ar=Dn[--zn],Dn[zn]=null}var Zt=null,ft=null,qe=!1,Fa=null,or=!1,Pd=Error(a(519));function Za(r){var i=Error(a(418,""));throw al(kn(i,r)),Pd}function Xy(r){var i=r.stateNode,l=r.type,s=r.memoizedProps;switch(i[Ht]=r,i[tn]=s,l){case"dialog":ze("cancel",i),ze("close",i);break;case"iframe":case"object":case"embed":ze("load",i);break;case"video":case"audio":for(l=0;l<Cl.length;l++)ze(Cl[l],i);break;case"source":ze("error",i);break;case"img":case"image":case"link":ze("error",i),ze("load",i);break;case"details":ze("toggle",i);break;case"input":ze("invalid",i),ly(i,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0),zu(i);break;case"select":ze("invalid",i);break;case"textarea":ze("invalid",i),sy(i,s.value,s.defaultValue,s.children),zu(i)}l=s.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||i.textContent===""+l||s.suppressHydrationWarning===!0||s1(i.textContent,l)?(s.popover!=null&&(ze("beforetoggle",i),ze("toggle",i)),s.onScroll!=null&&ze("scroll",i),s.onScrollEnd!=null&&ze("scrollend",i),s.onClick!=null&&(i.onclick=js),i=!0):i=!1,i||Za(r)}function Ky(r){for(Zt=r.return;Zt;)switch(Zt.tag){case 5:case 13:or=!1;return;case 27:case 3:or=!0;return;default:Zt=Zt.return}}function nl(r){if(r!==Zt)return!1;if(!qe)return Ky(r),qe=!0,!1;var i=r.tag,l;if((l=i!==3&&i!==27)&&((l=i===5)&&(l=r.type,l=!(l!=="form"&&l!=="button")||Zh(r.type,r.memoizedProps)),l=!l),l&&ft&&Za(r),Ky(r),i===13){if(r=r.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(a(317));e:{for(r=r.nextSibling,i=0;r;){if(r.nodeType===8)if(l=r.data,l==="/$"){if(i===0){ft=Zn(r.nextSibling);break e}i--}else l!=="$"&&l!=="$!"&&l!=="$?"||i++;r=r.nextSibling}ft=null}}else i===27?(i=ft,Aa(r.type)?(r=ep,ep=null,ft=r):ft=i):ft=Zt?Zn(r.stateNode.nextSibling):null;return!0}function rl(){ft=Zt=null,qe=!1}function Vy(){var r=Fa;return r!==null&&(on===null?on=r:on.push.apply(on,r),Fa=null),r}function al(r){Fa===null?Fa=[r]:Fa.push(r)}var Nd=Ne(null),Qa=null,Tr=null;function sa(r,i,l){Te(Nd,i._currentValue),i._currentValue=l}function jr(r){r._currentValue=Nd.current,Ce(Nd)}function Rd(r,i,l){for(;r!==null;){var s=r.alternate;if((r.childLanes&i)!==i?(r.childLanes|=i,s!==null&&(s.childLanes|=i)):s!==null&&(s.childLanes&i)!==i&&(s.childLanes|=i),r===l)break;r=r.return}}function Ld(r,i,l,s){var m=r.child;for(m!==null&&(m.return=r);m!==null;){var v=m.dependencies;if(v!==null){var O=m.child;v=v.firstContext;e:for(;v!==null;){var C=v;v=m;for(var _=0;_<i.length;_++)if(C.context===i[_]){v.lanes|=l,C=v.alternate,C!==null&&(C.lanes|=l),Rd(v.return,l,r),s||(O=null);break e}v=C.next}}else if(m.tag===18){if(O=m.return,O===null)throw Error(a(341));O.lanes|=l,v=O.alternate,v!==null&&(v.lanes|=l),Rd(O,l,r),O=null}else O=m.child;if(O!==null)O.return=m;else for(O=m;O!==null;){if(O===r){O=null;break}if(m=O.sibling,m!==null){m.return=O.return,O=m;break}O=O.return}m=O}}function il(r,i,l,s){r=null;for(var m=i,v=!1;m!==null;){if(!v){if((m.flags&524288)!==0)v=!0;else if((m.flags&262144)!==0)break}if(m.tag===10){var O=m.alternate;if(O===null)throw Error(a(387));if(O=O.memoizedProps,O!==null){var C=m.type;fn(m.pendingProps.value,O.value)||(r!==null?r.push(C):r=[C])}}else if(m===Vt.current){if(O=m.alternate,O===null)throw Error(a(387));O.memoizedState.memoizedState!==m.memoizedState.memoizedState&&(r!==null?r.push(Pl):r=[Pl])}m=m.return}r!==null&&Ld(i,r,l,s),i.flags|=262144}function Vu(r){for(r=r.firstContext;r!==null;){if(!fn(r.context._currentValue,r.memoizedValue))return!0;r=r.next}return!1}function Wa(r){Qa=r,Tr=null,r=r.dependencies,r!==null&&(r.firstContext=null)}function Yt(r){return Fy(Qa,r)}function Fu(r,i){return Qa===null&&Wa(r),Fy(r,i)}function Fy(r,i){var l=i._currentValue;if(i={context:i,memoizedValue:l,next:null},Tr===null){if(r===null)throw Error(a(308));Tr=i,r.dependencies={lanes:0,firstContext:i},r.flags|=524288}else Tr=Tr.next=i;return l}var f6=typeof AbortController<"u"?AbortController:function(){var r=[],i=this.signal={aborted:!1,addEventListener:function(l,s){r.push(s)}};this.abort=function(){i.aborted=!0,r.forEach(function(l){return l()})}},d6=e.unstable_scheduleCallback,h6=e.unstable_NormalPriority,xt={$$typeof:k,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function $d(){return{controller:new f6,data:new Map,refCount:0}}function ol(r){r.refCount--,r.refCount===0&&d6(h6,function(){r.controller.abort()})}var ll=null,Ud=0,Yi=0,Gi=null;function p6(r,i){if(ll===null){var l=ll=[];Ud=0,Yi=Ih(),Gi={status:"pending",value:void 0,then:function(s){l.push(s)}}}return Ud++,i.then(Zy,Zy),i}function Zy(){if(--Ud===0&&ll!==null){Gi!==null&&(Gi.status="fulfilled");var r=ll;ll=null,Yi=0,Gi=null;for(var i=0;i<r.length;i++)(0,r[i])()}}function m6(r,i){var l=[],s={status:"pending",value:null,reason:null,then:function(m){l.push(m)}};return r.then(function(){s.status="fulfilled",s.value=i;for(var m=0;m<l.length;m++)(0,l[m])(i)},function(m){for(s.status="rejected",s.reason=m,m=0;m<l.length;m++)(0,l[m])(void 0)}),s}var Qy=L.S;L.S=function(r,i){typeof i=="object"&&i!==null&&typeof i.then=="function"&&p6(r,i),Qy!==null&&Qy(r,i)};var Ja=Ne(null);function Bd(){var r=Ja.current;return r!==null?r:et.pooledCache}function Zu(r,i){i===null?Te(Ja,Ja.current):Te(Ja,i.pool)}function Wy(){var r=Bd();return r===null?null:{parent:xt._currentValue,pool:r}}var ul=Error(a(460)),Jy=Error(a(474)),Qu=Error(a(542)),Id={then:function(){}};function eb(r){return r=r.status,r==="fulfilled"||r==="rejected"}function Wu(){}function tb(r,i,l){switch(l=r[l],l===void 0?r.push(i):l!==i&&(i.then(Wu,Wu),i=l),i.status){case"fulfilled":return i.value;case"rejected":throw r=i.reason,rb(r),r;default:if(typeof i.status=="string")i.then(Wu,Wu);else{if(r=et,r!==null&&100<r.shellSuspendCounter)throw Error(a(482));r=i,r.status="pending",r.then(function(s){if(i.status==="pending"){var m=i;m.status="fulfilled",m.value=s}},function(s){if(i.status==="pending"){var m=i;m.status="rejected",m.reason=s}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw r=i.reason,rb(r),r}throw sl=i,ul}}var sl=null;function nb(){if(sl===null)throw Error(a(459));var r=sl;return sl=null,r}function rb(r){if(r===ul||r===Qu)throw Error(a(483))}var ca=!1;function qd(r){r.updateQueue={baseState:r.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Hd(r,i){r=r.updateQueue,i.updateQueue===r&&(i.updateQueue={baseState:r.baseState,firstBaseUpdate:r.firstBaseUpdate,lastBaseUpdate:r.lastBaseUpdate,shared:r.shared,callbacks:null})}function fa(r){return{lane:r,tag:0,payload:null,callback:null,next:null}}function da(r,i,l){var s=r.updateQueue;if(s===null)return null;if(s=s.shared,(Xe&2)!==0){var m=s.pending;return m===null?i.next=i:(i.next=m.next,m.next=i),s.pending=i,i=Yu(r),Hy(r,null,l),i}return Hu(r,s,i,l),Yu(r)}function cl(r,i,l){if(i=i.updateQueue,i!==null&&(i=i.shared,(l&4194048)!==0)){var s=i.lanes;s&=r.pendingLanes,l|=s,i.lanes=l,Z0(r,l)}}function Yd(r,i){var l=r.updateQueue,s=r.alternate;if(s!==null&&(s=s.updateQueue,l===s)){var m=null,v=null;if(l=l.firstBaseUpdate,l!==null){do{var O={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};v===null?m=v=O:v=v.next=O,l=l.next}while(l!==null);v===null?m=v=i:v=v.next=i}else m=v=i;l={baseState:s.baseState,firstBaseUpdate:m,lastBaseUpdate:v,shared:s.shared,callbacks:s.callbacks},r.updateQueue=l;return}r=l.lastBaseUpdate,r===null?l.firstBaseUpdate=i:r.next=i,l.lastBaseUpdate=i}var Gd=!1;function fl(){if(Gd){var r=Gi;if(r!==null)throw r}}function dl(r,i,l,s){Gd=!1;var m=r.updateQueue;ca=!1;var v=m.firstBaseUpdate,O=m.lastBaseUpdate,C=m.shared.pending;if(C!==null){m.shared.pending=null;var _=C,B=_.next;_.next=null,O===null?v=B:O.next=B,O=_;var V=r.alternate;V!==null&&(V=V.updateQueue,C=V.lastBaseUpdate,C!==O&&(C===null?V.firstBaseUpdate=B:C.next=B,V.lastBaseUpdate=_))}if(v!==null){var J=m.baseState;O=0,V=B=_=null,C=v;do{var I=C.lane&-536870913,q=I!==C.lane;if(q?(Le&I)===I:(s&I)===I){I!==0&&I===Yi&&(Gd=!0),V!==null&&(V=V.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});e:{var Ee=r,ye=C;I=i;var Qe=l;switch(ye.tag){case 1:if(Ee=ye.payload,typeof Ee=="function"){J=Ee.call(Qe,J,I);break e}J=Ee;break e;case 3:Ee.flags=Ee.flags&-65537|128;case 0:if(Ee=ye.payload,I=typeof Ee=="function"?Ee.call(Qe,J,I):Ee,I==null)break e;J=p({},J,I);break e;case 2:ca=!0}}I=C.callback,I!==null&&(r.flags|=64,q&&(r.flags|=8192),q=m.callbacks,q===null?m.callbacks=[I]:q.push(I))}else q={lane:I,tag:C.tag,payload:C.payload,callback:C.callback,next:null},V===null?(B=V=q,_=J):V=V.next=q,O|=I;if(C=C.next,C===null){if(C=m.shared.pending,C===null)break;q=C,C=q.next,q.next=null,m.lastBaseUpdate=q,m.shared.pending=null}}while(!0);V===null&&(_=J),m.baseState=_,m.firstBaseUpdate=B,m.lastBaseUpdate=V,v===null&&(m.shared.lanes=0),xa|=O,r.lanes=O,r.memoizedState=J}}function ab(r,i){if(typeof r!="function")throw Error(a(191,r));r.call(i)}function ib(r,i){var l=r.callbacks;if(l!==null)for(r.callbacks=null,r=0;r<l.length;r++)ab(l[r],i)}var Xi=Ne(null),Ju=Ne(0);function ob(r,i){r=Pr,Te(Ju,r),Te(Xi,i),Pr=r|i.baseLanes}function Xd(){Te(Ju,Pr),Te(Xi,Xi.current)}function Kd(){Pr=Ju.current,Ce(Xi),Ce(Ju)}var ha=0,Me=null,Fe=null,vt=null,es=!1,Ki=!1,ei=!1,ts=0,hl=0,Vi=null,g6=0;function pt(){throw Error(a(321))}function Vd(r,i){if(i===null)return!1;for(var l=0;l<i.length&&l<r.length;l++)if(!fn(r[l],i[l]))return!1;return!0}function Fd(r,i,l,s,m,v){return ha=v,Me=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,L.H=r===null||r.memoizedState===null?Hb:Yb,ei=!1,v=l(s,m),ei=!1,Ki&&(v=ub(i,l,s,m)),lb(r),v}function lb(r){L.H=ls;var i=Fe!==null&&Fe.next!==null;if(ha=0,vt=Fe=Me=null,es=!1,hl=0,Vi=null,i)throw Error(a(300));r===null||Ct||(r=r.dependencies,r!==null&&Vu(r)&&(Ct=!0))}function ub(r,i,l,s){Me=r;var m=0;do{if(Ki&&(Vi=null),hl=0,Ki=!1,25<=m)throw Error(a(301));if(m+=1,vt=Fe=null,r.updateQueue!=null){var v=r.updateQueue;v.lastEffect=null,v.events=null,v.stores=null,v.memoCache!=null&&(v.memoCache.index=0)}L.H=E6,v=i(l,s)}while(Ki);return v}function v6(){var r=L.H,i=r.useState()[0];return i=typeof i.then=="function"?pl(i):i,r=r.useState()[0],(Fe!==null?Fe.memoizedState:null)!==r&&(Me.flags|=1024),i}function Zd(){var r=ts!==0;return ts=0,r}function Qd(r,i,l){i.updateQueue=r.updateQueue,i.flags&=-2053,r.lanes&=~l}function Wd(r){if(es){for(r=r.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}es=!1}ha=0,vt=Fe=Me=null,Ki=!1,hl=ts=0,Vi=null}function rn(){var r={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vt===null?Me.memoizedState=vt=r:vt=vt.next=r,vt}function yt(){if(Fe===null){var r=Me.alternate;r=r!==null?r.memoizedState:null}else r=Fe.next;var i=vt===null?Me.memoizedState:vt.next;if(i!==null)vt=i,Fe=r;else{if(r===null)throw Me.alternate===null?Error(a(467)):Error(a(310));Fe=r,r={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},vt===null?Me.memoizedState=vt=r:vt=vt.next=r}return vt}function Jd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function pl(r){var i=hl;return hl+=1,Vi===null&&(Vi=[]),r=tb(Vi,r,i),i=Me,(vt===null?i.memoizedState:vt.next)===null&&(i=i.alternate,L.H=i===null||i.memoizedState===null?Hb:Yb),r}function ns(r){if(r!==null&&typeof r=="object"){if(typeof r.then=="function")return pl(r);if(r.$$typeof===k)return Yt(r)}throw Error(a(438,String(r)))}function eh(r){var i=null,l=Me.updateQueue;if(l!==null&&(i=l.memoCache),i==null){var s=Me.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(i={data:s.data.map(function(m){return m.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),l===null&&(l=Jd(),Me.updateQueue=l),l.memoCache=i,l=i.data[i.index],l===void 0)for(l=i.data[i.index]=Array(r),s=0;s<r;s++)l[s]=le;return i.index++,l}function Cr(r,i){return typeof i=="function"?i(r):i}function rs(r){var i=yt();return th(i,Fe,r)}function th(r,i,l){var s=r.queue;if(s===null)throw Error(a(311));s.lastRenderedReducer=l;var m=r.baseQueue,v=s.pending;if(v!==null){if(m!==null){var O=m.next;m.next=v.next,v.next=O}i.baseQueue=m=v,s.pending=null}if(v=r.baseState,m===null)r.memoizedState=v;else{i=m.next;var C=O=null,_=null,B=i,V=!1;do{var J=B.lane&-536870913;if(J!==B.lane?(Le&J)===J:(ha&J)===J){var I=B.revertLane;if(I===0)_!==null&&(_=_.next={lane:0,revertLane:0,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),J===Yi&&(V=!0);else if((ha&I)===I){B=B.next,I===Yi&&(V=!0);continue}else J={lane:0,revertLane:B.revertLane,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null},_===null?(C=_=J,O=v):_=_.next=J,Me.lanes|=I,xa|=I;J=B.action,ei&&l(v,J),v=B.hasEagerState?B.eagerState:l(v,J)}else I={lane:J,revertLane:B.revertLane,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null},_===null?(C=_=I,O=v):_=_.next=I,Me.lanes|=J,xa|=J;B=B.next}while(B!==null&&B!==i);if(_===null?O=v:_.next=C,!fn(v,r.memoizedState)&&(Ct=!0,V&&(l=Gi,l!==null)))throw l;r.memoizedState=v,r.baseState=O,r.baseQueue=_,s.lastRenderedState=v}return m===null&&(s.lanes=0),[r.memoizedState,s.dispatch]}function nh(r){var i=yt(),l=i.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=r;var s=l.dispatch,m=l.pending,v=i.memoizedState;if(m!==null){l.pending=null;var O=m=m.next;do v=r(v,O.action),O=O.next;while(O!==m);fn(v,i.memoizedState)||(Ct=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),l.lastRenderedState=v}return[v,s]}function sb(r,i,l){var s=Me,m=yt(),v=qe;if(v){if(l===void 0)throw Error(a(407));l=l()}else l=i();var O=!fn((Fe||m).memoizedState,l);O&&(m.memoizedState=l,Ct=!0),m=m.queue;var C=db.bind(null,s,m,r);if(ml(2048,8,C,[r]),m.getSnapshot!==i||O||vt!==null&&vt.memoizedState.tag&1){if(s.flags|=2048,Fi(9,as(),fb.bind(null,s,m,l,i),null),et===null)throw Error(a(349));v||(ha&124)!==0||cb(s,i,l)}return l}function cb(r,i,l){r.flags|=16384,r={getSnapshot:i,value:l},i=Me.updateQueue,i===null?(i=Jd(),Me.updateQueue=i,i.stores=[r]):(l=i.stores,l===null?i.stores=[r]:l.push(r))}function fb(r,i,l,s){i.value=l,i.getSnapshot=s,hb(i)&&pb(r)}function db(r,i,l){return l(function(){hb(i)&&pb(r)})}function hb(r){var i=r.getSnapshot;r=r.value;try{var l=i();return!fn(r,l)}catch{return!0}}function pb(r){var i=Bi(r,2);i!==null&&vn(i,r,2)}function rh(r){var i=rn();if(typeof r=="function"){var l=r;if(r=l(),ei){Ye(!0);try{l()}finally{Ye(!1)}}}return i.memoizedState=i.baseState=r,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Cr,lastRenderedState:r},i}function mb(r,i,l,s){return r.baseState=l,th(r,Fe,typeof s=="function"?s:Cr)}function y6(r,i,l,s,m){if(os(r))throw Error(a(485));if(r=i.action,r!==null){var v={payload:m,action:r,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(O){v.listeners.push(O)}};L.T!==null?l(!0):v.isTransition=!1,s(v),l=i.pending,l===null?(v.next=i.pending=v,gb(i,v)):(v.next=l.next,i.pending=l.next=v)}}function gb(r,i){var l=i.action,s=i.payload,m=r.state;if(i.isTransition){var v=L.T,O={};L.T=O;try{var C=l(m,s),_=L.S;_!==null&&_(O,C),vb(r,i,C)}catch(B){ah(r,i,B)}finally{L.T=v}}else try{v=l(m,s),vb(r,i,v)}catch(B){ah(r,i,B)}}function vb(r,i,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(s){yb(r,i,s)},function(s){return ah(r,i,s)}):yb(r,i,l)}function yb(r,i,l){i.status="fulfilled",i.value=l,bb(i),r.state=l,i=r.pending,i!==null&&(l=i.next,l===i?r.pending=null:(l=l.next,i.next=l,gb(r,l)))}function ah(r,i,l){var s=r.pending;if(r.pending=null,s!==null){s=s.next;do i.status="rejected",i.reason=l,bb(i),i=i.next;while(i!==s)}r.action=null}function bb(r){r=r.listeners;for(var i=0;i<r.length;i++)(0,r[i])()}function xb(r,i){return i}function wb(r,i){if(qe){var l=et.formState;if(l!==null){e:{var s=Me;if(qe){if(ft){t:{for(var m=ft,v=or;m.nodeType!==8;){if(!v){m=null;break t}if(m=Zn(m.nextSibling),m===null){m=null;break t}}v=m.data,m=v==="F!"||v==="F"?m:null}if(m){ft=Zn(m.nextSibling),s=m.data==="F!";break e}}Za(s)}s=!1}s&&(i=l[0])}}return l=rn(),l.memoizedState=l.baseState=i,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xb,lastRenderedState:i},l.queue=s,l=Bb.bind(null,Me,s),s.dispatch=l,s=rh(!1),v=sh.bind(null,Me,!1,s.queue),s=rn(),m={state:i,dispatch:null,action:r,pending:null},s.queue=m,l=y6.bind(null,Me,m,v,l),m.dispatch=l,s.memoizedState=r,[i,l,!1]}function Sb(r){var i=yt();return Eb(i,Fe,r)}function Eb(r,i,l){if(i=th(r,i,xb)[0],r=rs(Cr)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var s=pl(i)}catch(O){throw O===ul?Qu:O}else s=i;i=yt();var m=i.queue,v=m.dispatch;return l!==i.memoizedState&&(Me.flags|=2048,Fi(9,as(),b6.bind(null,m,l),null)),[s,v,r]}function b6(r,i){r.action=i}function Ab(r){var i=yt(),l=Fe;if(l!==null)return Eb(i,l,r);yt(),i=i.memoizedState,l=yt();var s=l.queue.dispatch;return l.memoizedState=r,[i,s,!1]}function Fi(r,i,l,s){return r={tag:r,create:l,deps:s,inst:i,next:null},i=Me.updateQueue,i===null&&(i=Jd(),Me.updateQueue=i),l=i.lastEffect,l===null?i.lastEffect=r.next=r:(s=l.next,l.next=r,r.next=s,i.lastEffect=r),r}function as(){return{destroy:void 0,resource:void 0}}function Ob(){return yt().memoizedState}function is(r,i,l,s){var m=rn();s=s===void 0?null:s,Me.flags|=r,m.memoizedState=Fi(1|i,as(),l,s)}function ml(r,i,l,s){var m=yt();s=s===void 0?null:s;var v=m.memoizedState.inst;Fe!==null&&s!==null&&Vd(s,Fe.memoizedState.deps)?m.memoizedState=Fi(i,v,l,s):(Me.flags|=r,m.memoizedState=Fi(1|i,v,l,s))}function Tb(r,i){is(8390656,8,r,i)}function jb(r,i){ml(2048,8,r,i)}function Cb(r,i){return ml(4,2,r,i)}function Mb(r,i){return ml(4,4,r,i)}function kb(r,i){if(typeof i=="function"){r=r();var l=i(r);return function(){typeof l=="function"?l():i(null)}}if(i!=null)return r=r(),i.current=r,function(){i.current=null}}function _b(r,i,l){l=l!=null?l.concat([r]):null,ml(4,4,kb.bind(null,i,r),l)}function ih(){}function Db(r,i){var l=yt();i=i===void 0?null:i;var s=l.memoizedState;return i!==null&&Vd(i,s[1])?s[0]:(l.memoizedState=[r,i],r)}function zb(r,i){var l=yt();i=i===void 0?null:i;var s=l.memoizedState;if(i!==null&&Vd(i,s[1]))return s[0];if(s=r(),ei){Ye(!0);try{r()}finally{Ye(!1)}}return l.memoizedState=[s,i],s}function oh(r,i,l){return l===void 0||(ha&1073741824)!==0?r.memoizedState=i:(r.memoizedState=l,r=Rx(),Me.lanes|=r,xa|=r,l)}function Pb(r,i,l,s){return fn(l,i)?l:Xi.current!==null?(r=oh(r,l,s),fn(r,i)||(Ct=!0),r):(ha&42)===0?(Ct=!0,r.memoizedState=l):(r=Rx(),Me.lanes|=r,xa|=r,i)}function Nb(r,i,l,s,m){var v=X.p;X.p=v!==0&&8>v?v:8;var O=L.T,C={};L.T=C,sh(r,!1,i,l);try{var _=m(),B=L.S;if(B!==null&&B(C,_),_!==null&&typeof _=="object"&&typeof _.then=="function"){var V=m6(_,s);gl(r,i,V,gn(r))}else gl(r,i,s,gn(r))}catch(J){gl(r,i,{then:function(){},status:"rejected",reason:J},gn())}finally{X.p=v,L.T=O}}function x6(){}function lh(r,i,l,s){if(r.tag!==5)throw Error(a(476));var m=Rb(r).queue;Nb(r,m,i,oe,l===null?x6:function(){return Lb(r),l(s)})}function Rb(r){var i=r.memoizedState;if(i!==null)return i;i={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Cr,lastRenderedState:oe},next:null};var l={};return i.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Cr,lastRenderedState:l},next:null},r.memoizedState=i,r=r.alternate,r!==null&&(r.memoizedState=i),i}function Lb(r){var i=Rb(r).next.queue;gl(r,i,{},gn())}function uh(){return Yt(Pl)}function $b(){return yt().memoizedState}function Ub(){return yt().memoizedState}function w6(r){for(var i=r.return;i!==null;){switch(i.tag){case 24:case 3:var l=gn();r=fa(l);var s=da(i,r,l);s!==null&&(vn(s,i,l),cl(s,i,l)),i={cache:$d()},r.payload=i;return}i=i.return}}function S6(r,i,l){var s=gn();l={lane:s,revertLane:0,action:l,hasEagerState:!1,eagerState:null,next:null},os(r)?Ib(i,l):(l=Cd(r,i,l,s),l!==null&&(vn(l,r,s),qb(l,i,s)))}function Bb(r,i,l){var s=gn();gl(r,i,l,s)}function gl(r,i,l,s){var m={lane:s,revertLane:0,action:l,hasEagerState:!1,eagerState:null,next:null};if(os(r))Ib(i,m);else{var v=r.alternate;if(r.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var O=i.lastRenderedState,C=v(O,l);if(m.hasEagerState=!0,m.eagerState=C,fn(C,O))return Hu(r,i,m,0),et===null&&qu(),!1}catch{}finally{}if(l=Cd(r,i,m,s),l!==null)return vn(l,r,s),qb(l,i,s),!0}return!1}function sh(r,i,l,s){if(s={lane:2,revertLane:Ih(),action:s,hasEagerState:!1,eagerState:null,next:null},os(r)){if(i)throw Error(a(479))}else i=Cd(r,l,s,2),i!==null&&vn(i,r,2)}function os(r){var i=r.alternate;return r===Me||i!==null&&i===Me}function Ib(r,i){Ki=es=!0;var l=r.pending;l===null?i.next=i:(i.next=l.next,l.next=i),r.pending=i}function qb(r,i,l){if((l&4194048)!==0){var s=i.lanes;s&=r.pendingLanes,l|=s,i.lanes=l,Z0(r,l)}}var ls={readContext:Yt,use:ns,useCallback:pt,useContext:pt,useEffect:pt,useImperativeHandle:pt,useLayoutEffect:pt,useInsertionEffect:pt,useMemo:pt,useReducer:pt,useRef:pt,useState:pt,useDebugValue:pt,useDeferredValue:pt,useTransition:pt,useSyncExternalStore:pt,useId:pt,useHostTransitionStatus:pt,useFormState:pt,useActionState:pt,useOptimistic:pt,useMemoCache:pt,useCacheRefresh:pt},Hb={readContext:Yt,use:ns,useCallback:function(r,i){return rn().memoizedState=[r,i===void 0?null:i],r},useContext:Yt,useEffect:Tb,useImperativeHandle:function(r,i,l){l=l!=null?l.concat([r]):null,is(4194308,4,kb.bind(null,i,r),l)},useLayoutEffect:function(r,i){return is(4194308,4,r,i)},useInsertionEffect:function(r,i){is(4,2,r,i)},useMemo:function(r,i){var l=rn();i=i===void 0?null:i;var s=r();if(ei){Ye(!0);try{r()}finally{Ye(!1)}}return l.memoizedState=[s,i],s},useReducer:function(r,i,l){var s=rn();if(l!==void 0){var m=l(i);if(ei){Ye(!0);try{l(i)}finally{Ye(!1)}}}else m=i;return s.memoizedState=s.baseState=m,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:r,lastRenderedState:m},s.queue=r,r=r.dispatch=S6.bind(null,Me,r),[s.memoizedState,r]},useRef:function(r){var i=rn();return r={current:r},i.memoizedState=r},useState:function(r){r=rh(r);var i=r.queue,l=Bb.bind(null,Me,i);return i.dispatch=l,[r.memoizedState,l]},useDebugValue:ih,useDeferredValue:function(r,i){var l=rn();return oh(l,r,i)},useTransition:function(){var r=rh(!1);return r=Nb.bind(null,Me,r.queue,!0,!1),rn().memoizedState=r,[!1,r]},useSyncExternalStore:function(r,i,l){var s=Me,m=rn();if(qe){if(l===void 0)throw Error(a(407));l=l()}else{if(l=i(),et===null)throw Error(a(349));(Le&124)!==0||cb(s,i,l)}m.memoizedState=l;var v={value:l,getSnapshot:i};return m.queue=v,Tb(db.bind(null,s,v,r),[r]),s.flags|=2048,Fi(9,as(),fb.bind(null,s,v,l,i),null),l},useId:function(){var r=rn(),i=et.identifierPrefix;if(qe){var l=Or,s=Ar;l=(s&~(1<<32-ct(s)-1)).toString(32)+l,i="«"+i+"R"+l,l=ts++,0<l&&(i+="H"+l.toString(32)),i+="»"}else l=g6++,i="«"+i+"r"+l.toString(32)+"»";return r.memoizedState=i},useHostTransitionStatus:uh,useFormState:wb,useActionState:wb,useOptimistic:function(r){var i=rn();i.memoizedState=i.baseState=r;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=l,i=sh.bind(null,Me,!0,l),l.dispatch=i,[r,i]},useMemoCache:eh,useCacheRefresh:function(){return rn().memoizedState=w6.bind(null,Me)}},Yb={readContext:Yt,use:ns,useCallback:Db,useContext:Yt,useEffect:jb,useImperativeHandle:_b,useInsertionEffect:Cb,useLayoutEffect:Mb,useMemo:zb,useReducer:rs,useRef:Ob,useState:function(){return rs(Cr)},useDebugValue:ih,useDeferredValue:function(r,i){var l=yt();return Pb(l,Fe.memoizedState,r,i)},useTransition:function(){var r=rs(Cr)[0],i=yt().memoizedState;return[typeof r=="boolean"?r:pl(r),i]},useSyncExternalStore:sb,useId:$b,useHostTransitionStatus:uh,useFormState:Sb,useActionState:Sb,useOptimistic:function(r,i){var l=yt();return mb(l,Fe,r,i)},useMemoCache:eh,useCacheRefresh:Ub},E6={readContext:Yt,use:ns,useCallback:Db,useContext:Yt,useEffect:jb,useImperativeHandle:_b,useInsertionEffect:Cb,useLayoutEffect:Mb,useMemo:zb,useReducer:nh,useRef:Ob,useState:function(){return nh(Cr)},useDebugValue:ih,useDeferredValue:function(r,i){var l=yt();return Fe===null?oh(l,r,i):Pb(l,Fe.memoizedState,r,i)},useTransition:function(){var r=nh(Cr)[0],i=yt().memoizedState;return[typeof r=="boolean"?r:pl(r),i]},useSyncExternalStore:sb,useId:$b,useHostTransitionStatus:uh,useFormState:Ab,useActionState:Ab,useOptimistic:function(r,i){var l=yt();return Fe!==null?mb(l,Fe,r,i):(l.baseState=r,[r,l.queue.dispatch])},useMemoCache:eh,useCacheRefresh:Ub},Zi=null,vl=0;function us(r){var i=vl;return vl+=1,Zi===null&&(Zi=[]),tb(Zi,r,i)}function yl(r,i){i=i.props.ref,r.ref=i!==void 0?i:null}function ss(r,i){throw i.$$typeof===g?Error(a(525)):(r=Object.prototype.toString.call(i),Error(a(31,r==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":r)))}function Gb(r){var i=r._init;return i(r._payload)}function Xb(r){function i(R,P){if(r){var U=R.deletions;U===null?(R.deletions=[P],R.flags|=16):U.push(P)}}function l(R,P){if(!r)return null;for(;P!==null;)i(R,P),P=P.sibling;return null}function s(R){for(var P=new Map;R!==null;)R.key!==null?P.set(R.key,R):P.set(R.index,R),R=R.sibling;return P}function m(R,P){return R=Er(R,P),R.index=0,R.sibling=null,R}function v(R,P,U){return R.index=U,r?(U=R.alternate,U!==null?(U=U.index,U<P?(R.flags|=67108866,P):U):(R.flags|=67108866,P)):(R.flags|=1048576,P)}function O(R){return r&&R.alternate===null&&(R.flags|=67108866),R}function C(R,P,U,Z){return P===null||P.tag!==6?(P=kd(U,R.mode,Z),P.return=R,P):(P=m(P,U),P.return=R,P)}function _(R,P,U,Z){var fe=U.type;return fe===A?V(R,P,U.props.children,Z,U.key):P!==null&&(P.elementType===fe||typeof fe=="object"&&fe!==null&&fe.$$typeof===F&&Gb(fe)===P.type)?(P=m(P,U.props),yl(P,U),P.return=R,P):(P=Gu(U.type,U.key,U.props,null,R.mode,Z),yl(P,U),P.return=R,P)}function B(R,P,U,Z){return P===null||P.tag!==4||P.stateNode.containerInfo!==U.containerInfo||P.stateNode.implementation!==U.implementation?(P=_d(U,R.mode,Z),P.return=R,P):(P=m(P,U.children||[]),P.return=R,P)}function V(R,P,U,Z,fe){return P===null||P.tag!==7?(P=Xa(U,R.mode,Z,fe),P.return=R,P):(P=m(P,U),P.return=R,P)}function J(R,P,U){if(typeof P=="string"&&P!==""||typeof P=="number"||typeof P=="bigint")return P=kd(""+P,R.mode,U),P.return=R,P;if(typeof P=="object"&&P!==null){switch(P.$$typeof){case y:return U=Gu(P.type,P.key,P.props,null,R.mode,U),yl(U,P),U.return=R,U;case b:return P=_d(P,R.mode,U),P.return=R,P;case F:var Z=P._init;return P=Z(P._payload),J(R,P,U)}if(ve(P)||ae(P))return P=Xa(P,R.mode,U,null),P.return=R,P;if(typeof P.then=="function")return J(R,us(P),U);if(P.$$typeof===k)return J(R,Fu(R,P),U);ss(R,P)}return null}function I(R,P,U,Z){var fe=P!==null?P.key:null;if(typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint")return fe!==null?null:C(R,P,""+U,Z);if(typeof U=="object"&&U!==null){switch(U.$$typeof){case y:return U.key===fe?_(R,P,U,Z):null;case b:return U.key===fe?B(R,P,U,Z):null;case F:return fe=U._init,U=fe(U._payload),I(R,P,U,Z)}if(ve(U)||ae(U))return fe!==null?null:V(R,P,U,Z,null);if(typeof U.then=="function")return I(R,P,us(U),Z);if(U.$$typeof===k)return I(R,P,Fu(R,U),Z);ss(R,U)}return null}function q(R,P,U,Z,fe){if(typeof Z=="string"&&Z!==""||typeof Z=="number"||typeof Z=="bigint")return R=R.get(U)||null,C(P,R,""+Z,fe);if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case y:return R=R.get(Z.key===null?U:Z.key)||null,_(P,R,Z,fe);case b:return R=R.get(Z.key===null?U:Z.key)||null,B(P,R,Z,fe);case F:var ke=Z._init;return Z=ke(Z._payload),q(R,P,U,Z,fe)}if(ve(Z)||ae(Z))return R=R.get(U)||null,V(P,R,Z,fe,null);if(typeof Z.then=="function")return q(R,P,U,us(Z),fe);if(Z.$$typeof===k)return q(R,P,U,Fu(P,Z),fe);ss(P,Z)}return null}function Ee(R,P,U,Z){for(var fe=null,ke=null,pe=P,be=P=0,kt=null;pe!==null&&be<U.length;be++){pe.index>be?(kt=pe,pe=null):kt=pe.sibling;var Ue=I(R,pe,U[be],Z);if(Ue===null){pe===null&&(pe=kt);break}r&&pe&&Ue.alternate===null&&i(R,pe),P=v(Ue,P,be),ke===null?fe=Ue:ke.sibling=Ue,ke=Ue,pe=kt}if(be===U.length)return l(R,pe),qe&&Va(R,be),fe;if(pe===null){for(;be<U.length;be++)pe=J(R,U[be],Z),pe!==null&&(P=v(pe,P,be),ke===null?fe=pe:ke.sibling=pe,ke=pe);return qe&&Va(R,be),fe}for(pe=s(pe);be<U.length;be++)kt=q(pe,R,be,U[be],Z),kt!==null&&(r&&kt.alternate!==null&&pe.delete(kt.key===null?be:kt.key),P=v(kt,P,be),ke===null?fe=kt:ke.sibling=kt,ke=kt);return r&&pe.forEach(function(Ma){return i(R,Ma)}),qe&&Va(R,be),fe}function ye(R,P,U,Z){if(U==null)throw Error(a(151));for(var fe=null,ke=null,pe=P,be=P=0,kt=null,Ue=U.next();pe!==null&&!Ue.done;be++,Ue=U.next()){pe.index>be?(kt=pe,pe=null):kt=pe.sibling;var Ma=I(R,pe,Ue.value,Z);if(Ma===null){pe===null&&(pe=kt);break}r&&pe&&Ma.alternate===null&&i(R,pe),P=v(Ma,P,be),ke===null?fe=Ma:ke.sibling=Ma,ke=Ma,pe=kt}if(Ue.done)return l(R,pe),qe&&Va(R,be),fe;if(pe===null){for(;!Ue.done;be++,Ue=U.next())Ue=J(R,Ue.value,Z),Ue!==null&&(P=v(Ue,P,be),ke===null?fe=Ue:ke.sibling=Ue,ke=Ue);return qe&&Va(R,be),fe}for(pe=s(pe);!Ue.done;be++,Ue=U.next())Ue=q(pe,R,be,Ue.value,Z),Ue!==null&&(r&&Ue.alternate!==null&&pe.delete(Ue.key===null?be:Ue.key),P=v(Ue,P,be),ke===null?fe=Ue:ke.sibling=Ue,ke=Ue);return r&&pe.forEach(function(Ak){return i(R,Ak)}),qe&&Va(R,be),fe}function Qe(R,P,U,Z){if(typeof U=="object"&&U!==null&&U.type===A&&U.key===null&&(U=U.props.children),typeof U=="object"&&U!==null){switch(U.$$typeof){case y:e:{for(var fe=U.key;P!==null;){if(P.key===fe){if(fe=U.type,fe===A){if(P.tag===7){l(R,P.sibling),Z=m(P,U.props.children),Z.return=R,R=Z;break e}}else if(P.elementType===fe||typeof fe=="object"&&fe!==null&&fe.$$typeof===F&&Gb(fe)===P.type){l(R,P.sibling),Z=m(P,U.props),yl(Z,U),Z.return=R,R=Z;break e}l(R,P);break}else i(R,P);P=P.sibling}U.type===A?(Z=Xa(U.props.children,R.mode,Z,U.key),Z.return=R,R=Z):(Z=Gu(U.type,U.key,U.props,null,R.mode,Z),yl(Z,U),Z.return=R,R=Z)}return O(R);case b:e:{for(fe=U.key;P!==null;){if(P.key===fe)if(P.tag===4&&P.stateNode.containerInfo===U.containerInfo&&P.stateNode.implementation===U.implementation){l(R,P.sibling),Z=m(P,U.children||[]),Z.return=R,R=Z;break e}else{l(R,P);break}else i(R,P);P=P.sibling}Z=_d(U,R.mode,Z),Z.return=R,R=Z}return O(R);case F:return fe=U._init,U=fe(U._payload),Qe(R,P,U,Z)}if(ve(U))return Ee(R,P,U,Z);if(ae(U)){if(fe=ae(U),typeof fe!="function")throw Error(a(150));return U=fe.call(U),ye(R,P,U,Z)}if(typeof U.then=="function")return Qe(R,P,us(U),Z);if(U.$$typeof===k)return Qe(R,P,Fu(R,U),Z);ss(R,U)}return typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint"?(U=""+U,P!==null&&P.tag===6?(l(R,P.sibling),Z=m(P,U),Z.return=R,R=Z):(l(R,P),Z=kd(U,R.mode,Z),Z.return=R,R=Z),O(R)):l(R,P)}return function(R,P,U,Z){try{vl=0;var fe=Qe(R,P,U,Z);return Zi=null,fe}catch(pe){if(pe===ul||pe===Qu)throw pe;var ke=dn(29,pe,null,R.mode);return ke.lanes=Z,ke.return=R,ke}finally{}}}var Qi=Xb(!0),Kb=Xb(!1),Pn=Ne(null),lr=null;function pa(r){var i=r.alternate;Te(wt,wt.current&1),Te(Pn,r),lr===null&&(i===null||Xi.current!==null||i.memoizedState!==null)&&(lr=r)}function Vb(r){if(r.tag===22){if(Te(wt,wt.current),Te(Pn,r),lr===null){var i=r.alternate;i!==null&&i.memoizedState!==null&&(lr=r)}}else ma()}function ma(){Te(wt,wt.current),Te(Pn,Pn.current)}function Mr(r){Ce(Pn),lr===r&&(lr=null),Ce(wt)}var wt=Ne(0);function cs(r){for(var i=r;i!==null;){if(i.tag===13){var l=i.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||Jh(l)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break;for(;i.sibling===null;){if(i.return===null||i.return===r)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function ch(r,i,l,s){i=r.memoizedState,l=l(s,i),l=l==null?i:p({},i,l),r.memoizedState=l,r.lanes===0&&(r.updateQueue.baseState=l)}var fh={enqueueSetState:function(r,i,l){r=r._reactInternals;var s=gn(),m=fa(s);m.payload=i,l!=null&&(m.callback=l),i=da(r,m,s),i!==null&&(vn(i,r,s),cl(i,r,s))},enqueueReplaceState:function(r,i,l){r=r._reactInternals;var s=gn(),m=fa(s);m.tag=1,m.payload=i,l!=null&&(m.callback=l),i=da(r,m,s),i!==null&&(vn(i,r,s),cl(i,r,s))},enqueueForceUpdate:function(r,i){r=r._reactInternals;var l=gn(),s=fa(l);s.tag=2,i!=null&&(s.callback=i),i=da(r,s,l),i!==null&&(vn(i,r,l),cl(i,r,l))}};function Fb(r,i,l,s,m,v,O){return r=r.stateNode,typeof r.shouldComponentUpdate=="function"?r.shouldComponentUpdate(s,v,O):i.prototype&&i.prototype.isPureReactComponent?!el(l,s)||!el(m,v):!0}function Zb(r,i,l,s){r=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(l,s),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(l,s),i.state!==r&&fh.enqueueReplaceState(i,i.state,null)}function ti(r,i){var l=i;if("ref"in i){l={};for(var s in i)s!=="ref"&&(l[s]=i[s])}if(r=r.defaultProps){l===i&&(l=p({},l));for(var m in r)l[m]===void 0&&(l[m]=r[m])}return l}var fs=typeof reportError=="function"?reportError:function(r){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof r=="object"&&r!==null&&typeof r.message=="string"?String(r.message):String(r),error:r});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",r);return}};function Qb(r){fs(r)}function Wb(r){}function Jb(r){fs(r)}function ds(r,i){try{var l=r.onUncaughtError;l(i.value,{componentStack:i.stack})}catch(s){setTimeout(function(){throw s})}}function ex(r,i,l){try{var s=r.onCaughtError;s(l.value,{componentStack:l.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(m){setTimeout(function(){throw m})}}function dh(r,i,l){return l=fa(l),l.tag=3,l.payload={element:null},l.callback=function(){ds(r,i)},l}function tx(r){return r=fa(r),r.tag=3,r}function nx(r,i,l,s){var m=l.type.getDerivedStateFromError;if(typeof m=="function"){var v=s.value;r.payload=function(){return m(v)},r.callback=function(){ex(i,l,s)}}var O=l.stateNode;O!==null&&typeof O.componentDidCatch=="function"&&(r.callback=function(){ex(i,l,s),typeof m!="function"&&(wa===null?wa=new Set([this]):wa.add(this));var C=s.stack;this.componentDidCatch(s.value,{componentStack:C!==null?C:""})})}function A6(r,i,l,s,m){if(l.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(i=l.alternate,i!==null&&il(i,l,m,!0),l=Pn.current,l!==null){switch(l.tag){case 13:return lr===null?Rh():l.alternate===null&&dt===0&&(dt=3),l.flags&=-257,l.flags|=65536,l.lanes=m,s===Id?l.flags|=16384:(i=l.updateQueue,i===null?l.updateQueue=new Set([s]):i.add(s),$h(r,s,m)),!1;case 22:return l.flags|=65536,s===Id?l.flags|=16384:(i=l.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([s])},l.updateQueue=i):(l=i.retryQueue,l===null?i.retryQueue=new Set([s]):l.add(s)),$h(r,s,m)),!1}throw Error(a(435,l.tag))}return $h(r,s,m),Rh(),!1}if(qe)return i=Pn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=m,s!==Pd&&(r=Error(a(422),{cause:s}),al(kn(r,l)))):(s!==Pd&&(i=Error(a(423),{cause:s}),al(kn(i,l))),r=r.current.alternate,r.flags|=65536,m&=-m,r.lanes|=m,s=kn(s,l),m=dh(r.stateNode,s,m),Yd(r,m),dt!==4&&(dt=2)),!1;var v=Error(a(520),{cause:s});if(v=kn(v,l),Ol===null?Ol=[v]:Ol.push(v),dt!==4&&(dt=2),i===null)return!0;s=kn(s,l),l=i;do{switch(l.tag){case 3:return l.flags|=65536,r=m&-m,l.lanes|=r,r=dh(l.stateNode,s,r),Yd(l,r),!1;case 1:if(i=l.type,v=l.stateNode,(l.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(wa===null||!wa.has(v))))return l.flags|=65536,m&=-m,l.lanes|=m,m=tx(m),nx(m,r,l,s),Yd(l,m),!1}l=l.return}while(l!==null);return!1}var rx=Error(a(461)),Ct=!1;function Nt(r,i,l,s){i.child=r===null?Kb(i,null,l,s):Qi(i,r.child,l,s)}function ax(r,i,l,s,m){l=l.render;var v=i.ref;if("ref"in s){var O={};for(var C in s)C!=="ref"&&(O[C]=s[C])}else O=s;return Wa(i),s=Fd(r,i,l,O,v,m),C=Zd(),r!==null&&!Ct?(Qd(r,i,m),kr(r,i,m)):(qe&&C&&Dd(i),i.flags|=1,Nt(r,i,s,m),i.child)}function ix(r,i,l,s,m){if(r===null){var v=l.type;return typeof v=="function"&&!Md(v)&&v.defaultProps===void 0&&l.compare===null?(i.tag=15,i.type=v,ox(r,i,v,s,m)):(r=Gu(l.type,null,s,i,i.mode,m),r.ref=i.ref,r.return=i,i.child=r)}if(v=r.child,!xh(r,m)){var O=v.memoizedProps;if(l=l.compare,l=l!==null?l:el,l(O,s)&&r.ref===i.ref)return kr(r,i,m)}return i.flags|=1,r=Er(v,s),r.ref=i.ref,r.return=i,i.child=r}function ox(r,i,l,s,m){if(r!==null){var v=r.memoizedProps;if(el(v,s)&&r.ref===i.ref)if(Ct=!1,i.pendingProps=s=v,xh(r,m))(r.flags&131072)!==0&&(Ct=!0);else return i.lanes=r.lanes,kr(r,i,m)}return hh(r,i,l,s,m)}function lx(r,i,l){var s=i.pendingProps,m=s.children,v=r!==null?r.memoizedState:null;if(s.mode==="hidden"){if((i.flags&128)!==0){if(s=v!==null?v.baseLanes|l:l,r!==null){for(m=i.child=r.child,v=0;m!==null;)v=v|m.lanes|m.childLanes,m=m.sibling;i.childLanes=v&~s}else i.childLanes=0,i.child=null;return ux(r,i,s,l)}if((l&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},r!==null&&Zu(i,v!==null?v.cachePool:null),v!==null?ob(i,v):Xd(),Vb(i);else return i.lanes=i.childLanes=536870912,ux(r,i,v!==null?v.baseLanes|l:l,l)}else v!==null?(Zu(i,v.cachePool),ob(i,v),ma(),i.memoizedState=null):(r!==null&&Zu(i,null),Xd(),ma());return Nt(r,i,m,l),i.child}function ux(r,i,l,s){var m=Bd();return m=m===null?null:{parent:xt._currentValue,pool:m},i.memoizedState={baseLanes:l,cachePool:m},r!==null&&Zu(i,null),Xd(),Vb(i),r!==null&&il(r,i,s,!0),null}function hs(r,i){var l=i.ref;if(l===null)r!==null&&r.ref!==null&&(i.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(a(284));(r===null||r.ref!==l)&&(i.flags|=4194816)}}function hh(r,i,l,s,m){return Wa(i),l=Fd(r,i,l,s,void 0,m),s=Zd(),r!==null&&!Ct?(Qd(r,i,m),kr(r,i,m)):(qe&&s&&Dd(i),i.flags|=1,Nt(r,i,l,m),i.child)}function sx(r,i,l,s,m,v){return Wa(i),i.updateQueue=null,l=ub(i,s,l,m),lb(r),s=Zd(),r!==null&&!Ct?(Qd(r,i,v),kr(r,i,v)):(qe&&s&&Dd(i),i.flags|=1,Nt(r,i,l,v),i.child)}function cx(r,i,l,s,m){if(Wa(i),i.stateNode===null){var v=Ii,O=l.contextType;typeof O=="object"&&O!==null&&(v=Yt(O)),v=new l(s,v),i.memoizedState=v.state!==null&&v.state!==void 0?v.state:null,v.updater=fh,i.stateNode=v,v._reactInternals=i,v=i.stateNode,v.props=s,v.state=i.memoizedState,v.refs={},qd(i),O=l.contextType,v.context=typeof O=="object"&&O!==null?Yt(O):Ii,v.state=i.memoizedState,O=l.getDerivedStateFromProps,typeof O=="function"&&(ch(i,l,O,s),v.state=i.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof v.getSnapshotBeforeUpdate=="function"||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(O=v.state,typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount(),O!==v.state&&fh.enqueueReplaceState(v,v.state,null),dl(i,s,v,m),fl(),v.state=i.memoizedState),typeof v.componentDidMount=="function"&&(i.flags|=4194308),s=!0}else if(r===null){v=i.stateNode;var C=i.memoizedProps,_=ti(l,C);v.props=_;var B=v.context,V=l.contextType;O=Ii,typeof V=="object"&&V!==null&&(O=Yt(V));var J=l.getDerivedStateFromProps;V=typeof J=="function"||typeof v.getSnapshotBeforeUpdate=="function",C=i.pendingProps!==C,V||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(C||B!==O)&&Zb(i,v,s,O),ca=!1;var I=i.memoizedState;v.state=I,dl(i,s,v,m),fl(),B=i.memoizedState,C||I!==B||ca?(typeof J=="function"&&(ch(i,l,J,s),B=i.memoizedState),(_=ca||Fb(i,l,_,s,I,B,O))?(V||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount()),typeof v.componentDidMount=="function"&&(i.flags|=4194308)):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=s,i.memoizedState=B),v.props=s,v.state=B,v.context=O,s=_):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),s=!1)}else{v=i.stateNode,Hd(r,i),O=i.memoizedProps,V=ti(l,O),v.props=V,J=i.pendingProps,I=v.context,B=l.contextType,_=Ii,typeof B=="object"&&B!==null&&(_=Yt(B)),C=l.getDerivedStateFromProps,(B=typeof C=="function"||typeof v.getSnapshotBeforeUpdate=="function")||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(O!==J||I!==_)&&Zb(i,v,s,_),ca=!1,I=i.memoizedState,v.state=I,dl(i,s,v,m),fl();var q=i.memoizedState;O!==J||I!==q||ca||r!==null&&r.dependencies!==null&&Vu(r.dependencies)?(typeof C=="function"&&(ch(i,l,C,s),q=i.memoizedState),(V=ca||Fb(i,l,V,s,I,q,_)||r!==null&&r.dependencies!==null&&Vu(r.dependencies))?(B||typeof v.UNSAFE_componentWillUpdate!="function"&&typeof v.componentWillUpdate!="function"||(typeof v.componentWillUpdate=="function"&&v.componentWillUpdate(s,q,_),typeof v.UNSAFE_componentWillUpdate=="function"&&v.UNSAFE_componentWillUpdate(s,q,_)),typeof v.componentDidUpdate=="function"&&(i.flags|=4),typeof v.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof v.componentDidUpdate!="function"||O===r.memoizedProps&&I===r.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||O===r.memoizedProps&&I===r.memoizedState||(i.flags|=1024),i.memoizedProps=s,i.memoizedState=q),v.props=s,v.state=q,v.context=_,s=V):(typeof v.componentDidUpdate!="function"||O===r.memoizedProps&&I===r.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||O===r.memoizedProps&&I===r.memoizedState||(i.flags|=1024),s=!1)}return v=s,hs(r,i),s=(i.flags&128)!==0,v||s?(v=i.stateNode,l=s&&typeof l.getDerivedStateFromError!="function"?null:v.render(),i.flags|=1,r!==null&&s?(i.child=Qi(i,r.child,null,m),i.child=Qi(i,null,l,m)):Nt(r,i,l,m),i.memoizedState=v.state,r=i.child):r=kr(r,i,m),r}function fx(r,i,l,s){return rl(),i.flags|=256,Nt(r,i,l,s),i.child}var ph={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function mh(r){return{baseLanes:r,cachePool:Wy()}}function gh(r,i,l){return r=r!==null?r.childLanes&~l:0,i&&(r|=Nn),r}function dx(r,i,l){var s=i.pendingProps,m=!1,v=(i.flags&128)!==0,O;if((O=v)||(O=r!==null&&r.memoizedState===null?!1:(wt.current&2)!==0),O&&(m=!0,i.flags&=-129),O=(i.flags&32)!==0,i.flags&=-33,r===null){if(qe){if(m?pa(i):ma(),qe){var C=ft,_;if(_=C){e:{for(_=C,C=or;_.nodeType!==8;){if(!C){C=null;break e}if(_=Zn(_.nextSibling),_===null){C=null;break e}}C=_}C!==null?(i.memoizedState={dehydrated:C,treeContext:Ka!==null?{id:Ar,overflow:Or}:null,retryLane:536870912,hydrationErrors:null},_=dn(18,null,null,0),_.stateNode=C,_.return=i,i.child=_,Zt=i,ft=null,_=!0):_=!1}_||Za(i)}if(C=i.memoizedState,C!==null&&(C=C.dehydrated,C!==null))return Jh(C)?i.lanes=32:i.lanes=536870912,null;Mr(i)}return C=s.children,s=s.fallback,m?(ma(),m=i.mode,C=ps({mode:"hidden",children:C},m),s=Xa(s,m,l,null),C.return=i,s.return=i,C.sibling=s,i.child=C,m=i.child,m.memoizedState=mh(l),m.childLanes=gh(r,O,l),i.memoizedState=ph,s):(pa(i),vh(i,C))}if(_=r.memoizedState,_!==null&&(C=_.dehydrated,C!==null)){if(v)i.flags&256?(pa(i),i.flags&=-257,i=yh(r,i,l)):i.memoizedState!==null?(ma(),i.child=r.child,i.flags|=128,i=null):(ma(),m=s.fallback,C=i.mode,s=ps({mode:"visible",children:s.children},C),m=Xa(m,C,l,null),m.flags|=2,s.return=i,m.return=i,s.sibling=m,i.child=s,Qi(i,r.child,null,l),s=i.child,s.memoizedState=mh(l),s.childLanes=gh(r,O,l),i.memoizedState=ph,i=m);else if(pa(i),Jh(C)){if(O=C.nextSibling&&C.nextSibling.dataset,O)var B=O.dgst;O=B,s=Error(a(419)),s.stack="",s.digest=O,al({value:s,source:null,stack:null}),i=yh(r,i,l)}else if(Ct||il(r,i,l,!1),O=(l&r.childLanes)!==0,Ct||O){if(O=et,O!==null&&(s=l&-l,s=(s&42)!==0?1:ed(s),s=(s&(O.suspendedLanes|l))!==0?0:s,s!==0&&s!==_.retryLane))throw _.retryLane=s,Bi(r,s),vn(O,r,s),rx;C.data==="$?"||Rh(),i=yh(r,i,l)}else C.data==="$?"?(i.flags|=192,i.child=r.child,i=null):(r=_.treeContext,ft=Zn(C.nextSibling),Zt=i,qe=!0,Fa=null,or=!1,r!==null&&(Dn[zn++]=Ar,Dn[zn++]=Or,Dn[zn++]=Ka,Ar=r.id,Or=r.overflow,Ka=i),i=vh(i,s.children),i.flags|=4096);return i}return m?(ma(),m=s.fallback,C=i.mode,_=r.child,B=_.sibling,s=Er(_,{mode:"hidden",children:s.children}),s.subtreeFlags=_.subtreeFlags&65011712,B!==null?m=Er(B,m):(m=Xa(m,C,l,null),m.flags|=2),m.return=i,s.return=i,s.sibling=m,i.child=s,s=m,m=i.child,C=r.child.memoizedState,C===null?C=mh(l):(_=C.cachePool,_!==null?(B=xt._currentValue,_=_.parent!==B?{parent:B,pool:B}:_):_=Wy(),C={baseLanes:C.baseLanes|l,cachePool:_}),m.memoizedState=C,m.childLanes=gh(r,O,l),i.memoizedState=ph,s):(pa(i),l=r.child,r=l.sibling,l=Er(l,{mode:"visible",children:s.children}),l.return=i,l.sibling=null,r!==null&&(O=i.deletions,O===null?(i.deletions=[r],i.flags|=16):O.push(r)),i.child=l,i.memoizedState=null,l)}function vh(r,i){return i=ps({mode:"visible",children:i},r.mode),i.return=r,r.child=i}function ps(r,i){return r=dn(22,r,null,i),r.lanes=0,r.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},r}function yh(r,i,l){return Qi(i,r.child,null,l),r=vh(i,i.pendingProps.children),r.flags|=2,i.memoizedState=null,r}function hx(r,i,l){r.lanes|=i;var s=r.alternate;s!==null&&(s.lanes|=i),Rd(r.return,i,l)}function bh(r,i,l,s,m){var v=r.memoizedState;v===null?r.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:s,tail:l,tailMode:m}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=s,v.tail=l,v.tailMode=m)}function px(r,i,l){var s=i.pendingProps,m=s.revealOrder,v=s.tail;if(Nt(r,i,s.children,l),s=wt.current,(s&2)!==0)s=s&1|2,i.flags|=128;else{if(r!==null&&(r.flags&128)!==0)e:for(r=i.child;r!==null;){if(r.tag===13)r.memoizedState!==null&&hx(r,l,i);else if(r.tag===19)hx(r,l,i);else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===i)break e;for(;r.sibling===null;){if(r.return===null||r.return===i)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}s&=1}switch(Te(wt,s),m){case"forwards":for(l=i.child,m=null;l!==null;)r=l.alternate,r!==null&&cs(r)===null&&(m=l),l=l.sibling;l=m,l===null?(m=i.child,i.child=null):(m=l.sibling,l.sibling=null),bh(i,!1,m,l,v);break;case"backwards":for(l=null,m=i.child,i.child=null;m!==null;){if(r=m.alternate,r!==null&&cs(r)===null){i.child=m;break}r=m.sibling,m.sibling=l,l=m,m=r}bh(i,!0,l,null,v);break;case"together":bh(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function kr(r,i,l){if(r!==null&&(i.dependencies=r.dependencies),xa|=i.lanes,(l&i.childLanes)===0)if(r!==null){if(il(r,i,l,!1),(l&i.childLanes)===0)return null}else return null;if(r!==null&&i.child!==r.child)throw Error(a(153));if(i.child!==null){for(r=i.child,l=Er(r,r.pendingProps),i.child=l,l.return=i;r.sibling!==null;)r=r.sibling,l=l.sibling=Er(r,r.pendingProps),l.return=i;l.sibling=null}return i.child}function xh(r,i){return(r.lanes&i)!==0?!0:(r=r.dependencies,!!(r!==null&&Vu(r)))}function O6(r,i,l){switch(i.tag){case 3:Ft(i,i.stateNode.containerInfo),sa(i,xt,r.memoizedState.cache),rl();break;case 27:case 5:Se(i);break;case 4:Ft(i,i.stateNode.containerInfo);break;case 10:sa(i,i.type,i.memoizedProps.value);break;case 13:var s=i.memoizedState;if(s!==null)return s.dehydrated!==null?(pa(i),i.flags|=128,null):(l&i.child.childLanes)!==0?dx(r,i,l):(pa(i),r=kr(r,i,l),r!==null?r.sibling:null);pa(i);break;case 19:var m=(r.flags&128)!==0;if(s=(l&i.childLanes)!==0,s||(il(r,i,l,!1),s=(l&i.childLanes)!==0),m){if(s)return px(r,i,l);i.flags|=128}if(m=i.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Te(wt,wt.current),s)break;return null;case 22:case 23:return i.lanes=0,lx(r,i,l);case 24:sa(i,xt,r.memoizedState.cache)}return kr(r,i,l)}function mx(r,i,l){if(r!==null)if(r.memoizedProps!==i.pendingProps)Ct=!0;else{if(!xh(r,l)&&(i.flags&128)===0)return Ct=!1,O6(r,i,l);Ct=(r.flags&131072)!==0}else Ct=!1,qe&&(i.flags&1048576)!==0&&Gy(i,Ku,i.index);switch(i.lanes=0,i.tag){case 16:e:{r=i.pendingProps;var s=i.elementType,m=s._init;if(s=m(s._payload),i.type=s,typeof s=="function")Md(s)?(r=ti(s,r),i.tag=1,i=cx(null,i,s,r,l)):(i.tag=0,i=hh(null,i,s,r,l));else{if(s!=null){if(m=s.$$typeof,m===N){i.tag=11,i=ax(null,i,s,r,l);break e}else if(m===Y){i.tag=14,i=ix(null,i,s,r,l);break e}}throw i=me(s)||s,Error(a(306,i,""))}}return i;case 0:return hh(r,i,i.type,i.pendingProps,l);case 1:return s=i.type,m=ti(s,i.pendingProps),cx(r,i,s,m,l);case 3:e:{if(Ft(i,i.stateNode.containerInfo),r===null)throw Error(a(387));s=i.pendingProps;var v=i.memoizedState;m=v.element,Hd(r,i),dl(i,s,null,l);var O=i.memoizedState;if(s=O.cache,sa(i,xt,s),s!==v.cache&&Ld(i,[xt],l,!0),fl(),s=O.element,v.isDehydrated)if(v={element:s,isDehydrated:!1,cache:O.cache},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){i=fx(r,i,s,l);break e}else if(s!==m){m=kn(Error(a(424)),i),al(m),i=fx(r,i,s,l);break e}else{switch(r=i.stateNode.containerInfo,r.nodeType){case 9:r=r.body;break;default:r=r.nodeName==="HTML"?r.ownerDocument.body:r}for(ft=Zn(r.firstChild),Zt=i,qe=!0,Fa=null,or=!0,l=Kb(i,null,s,l),i.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling}else{if(rl(),s===m){i=kr(r,i,l);break e}Nt(r,i,s,l)}i=i.child}return i;case 26:return hs(r,i),r===null?(l=b1(i.type,null,i.pendingProps,null))?i.memoizedState=l:qe||(l=i.type,r=i.pendingProps,s=Cs(qt.current).createElement(l),s[Ht]=i,s[tn]=r,Lt(s,l,r),jt(s),i.stateNode=s):i.memoizedState=b1(i.type,r.memoizedProps,i.pendingProps,r.memoizedState),null;case 27:return Se(i),r===null&&qe&&(s=i.stateNode=g1(i.type,i.pendingProps,qt.current),Zt=i,or=!0,m=ft,Aa(i.type)?(ep=m,ft=Zn(s.firstChild)):ft=m),Nt(r,i,i.pendingProps.children,l),hs(r,i),r===null&&(i.flags|=4194304),i.child;case 5:return r===null&&qe&&((m=s=ft)&&(s=J6(s,i.type,i.pendingProps,or),s!==null?(i.stateNode=s,Zt=i,ft=Zn(s.firstChild),or=!1,m=!0):m=!1),m||Za(i)),Se(i),m=i.type,v=i.pendingProps,O=r!==null?r.memoizedProps:null,s=v.children,Zh(m,v)?s=null:O!==null&&Zh(m,O)&&(i.flags|=32),i.memoizedState!==null&&(m=Fd(r,i,v6,null,null,l),Pl._currentValue=m),hs(r,i),Nt(r,i,s,l),i.child;case 6:return r===null&&qe&&((r=l=ft)&&(l=ek(l,i.pendingProps,or),l!==null?(i.stateNode=l,Zt=i,ft=null,r=!0):r=!1),r||Za(i)),null;case 13:return dx(r,i,l);case 4:return Ft(i,i.stateNode.containerInfo),s=i.pendingProps,r===null?i.child=Qi(i,null,s,l):Nt(r,i,s,l),i.child;case 11:return ax(r,i,i.type,i.pendingProps,l);case 7:return Nt(r,i,i.pendingProps,l),i.child;case 8:return Nt(r,i,i.pendingProps.children,l),i.child;case 12:return Nt(r,i,i.pendingProps.children,l),i.child;case 10:return s=i.pendingProps,sa(i,i.type,s.value),Nt(r,i,s.children,l),i.child;case 9:return m=i.type._context,s=i.pendingProps.children,Wa(i),m=Yt(m),s=s(m),i.flags|=1,Nt(r,i,s,l),i.child;case 14:return ix(r,i,i.type,i.pendingProps,l);case 15:return ox(r,i,i.type,i.pendingProps,l);case 19:return px(r,i,l);case 31:return s=i.pendingProps,l=i.mode,s={mode:s.mode,children:s.children},r===null?(l=ps(s,l),l.ref=i.ref,i.child=l,l.return=i,i=l):(l=Er(r.child,s),l.ref=i.ref,i.child=l,l.return=i,i=l),i;case 22:return lx(r,i,l);case 24:return Wa(i),s=Yt(xt),r===null?(m=Bd(),m===null&&(m=et,v=$d(),m.pooledCache=v,v.refCount++,v!==null&&(m.pooledCacheLanes|=l),m=v),i.memoizedState={parent:s,cache:m},qd(i),sa(i,xt,m)):((r.lanes&l)!==0&&(Hd(r,i),dl(i,null,null,l),fl()),m=r.memoizedState,v=i.memoizedState,m.parent!==s?(m={parent:s,cache:s},i.memoizedState=m,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=m),sa(i,xt,s)):(s=v.cache,sa(i,xt,s),s!==m.cache&&Ld(i,[xt],l,!0))),Nt(r,i,i.pendingProps.children,l),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function _r(r){r.flags|=4}function gx(r,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)r.flags&=-16777217;else if(r.flags|=16777216,!A1(i)){if(i=Pn.current,i!==null&&((Le&4194048)===Le?lr!==null:(Le&62914560)!==Le&&(Le&536870912)===0||i!==lr))throw sl=Id,Jy;r.flags|=8192}}function ms(r,i){i!==null&&(r.flags|=4),r.flags&16384&&(i=r.tag!==22?V0():536870912,r.lanes|=i,to|=i)}function bl(r,i){if(!qe)switch(r.tailMode){case"hidden":i=r.tail;for(var l=null;i!==null;)i.alternate!==null&&(l=i),i=i.sibling;l===null?r.tail=null:l.sibling=null;break;case"collapsed":l=r.tail;for(var s=null;l!==null;)l.alternate!==null&&(s=l),l=l.sibling;s===null?i||r.tail===null?r.tail=null:r.tail.sibling=null:s.sibling=null}}function st(r){var i=r.alternate!==null&&r.alternate.child===r.child,l=0,s=0;if(i)for(var m=r.child;m!==null;)l|=m.lanes|m.childLanes,s|=m.subtreeFlags&65011712,s|=m.flags&65011712,m.return=r,m=m.sibling;else for(m=r.child;m!==null;)l|=m.lanes|m.childLanes,s|=m.subtreeFlags,s|=m.flags,m.return=r,m=m.sibling;return r.subtreeFlags|=s,r.childLanes=l,i}function T6(r,i,l){var s=i.pendingProps;switch(zd(i),i.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return st(i),null;case 1:return st(i),null;case 3:return l=i.stateNode,s=null,r!==null&&(s=r.memoizedState.cache),i.memoizedState.cache!==s&&(i.flags|=2048),jr(xt),ee(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(r===null||r.child===null)&&(nl(i)?_r(i):r===null||r.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Vy())),st(i),null;case 26:return l=i.memoizedState,r===null?(_r(i),l!==null?(st(i),gx(i,l)):(st(i),i.flags&=-16777217)):l?l!==r.memoizedState?(_r(i),st(i),gx(i,l)):(st(i),i.flags&=-16777217):(r.memoizedProps!==s&&_r(i),st(i),i.flags&=-16777217),null;case 27:je(i),l=qt.current;var m=i.type;if(r!==null&&i.stateNode!=null)r.memoizedProps!==s&&_r(i);else{if(!s){if(i.stateNode===null)throw Error(a(166));return st(i),null}r=Ge.current,nl(i)?Xy(i):(r=g1(m,s,l),i.stateNode=r,_r(i))}return st(i),null;case 5:if(je(i),l=i.type,r!==null&&i.stateNode!=null)r.memoizedProps!==s&&_r(i);else{if(!s){if(i.stateNode===null)throw Error(a(166));return st(i),null}if(r=Ge.current,nl(i))Xy(i);else{switch(m=Cs(qt.current),r){case 1:r=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:r=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":r=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":r=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":r=m.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof s.is=="string"?m.createElement("select",{is:s.is}):m.createElement("select"),s.multiple?r.multiple=!0:s.size&&(r.size=s.size);break;default:r=typeof s.is=="string"?m.createElement(l,{is:s.is}):m.createElement(l)}}r[Ht]=i,r[tn]=s;e:for(m=i.child;m!==null;){if(m.tag===5||m.tag===6)r.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===i)break e;for(;m.sibling===null;){if(m.return===null||m.return===i)break e;m=m.return}m.sibling.return=m.return,m=m.sibling}i.stateNode=r;e:switch(Lt(r,l,s),l){case"button":case"input":case"select":case"textarea":r=!!s.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&_r(i)}}return st(i),i.flags&=-16777217,null;case 6:if(r&&i.stateNode!=null)r.memoizedProps!==s&&_r(i);else{if(typeof s!="string"&&i.stateNode===null)throw Error(a(166));if(r=qt.current,nl(i)){if(r=i.stateNode,l=i.memoizedProps,s=null,m=Zt,m!==null)switch(m.tag){case 27:case 5:s=m.memoizedProps}r[Ht]=i,r=!!(r.nodeValue===l||s!==null&&s.suppressHydrationWarning===!0||s1(r.nodeValue,l)),r||Za(i)}else r=Cs(r).createTextNode(s),r[Ht]=i,i.stateNode=r}return st(i),null;case 13:if(s=i.memoizedState,r===null||r.memoizedState!==null&&r.memoizedState.dehydrated!==null){if(m=nl(i),s!==null&&s.dehydrated!==null){if(r===null){if(!m)throw Error(a(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(a(317));m[Ht]=i}else rl(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;st(i),m=!1}else m=Vy(),r!==null&&r.memoizedState!==null&&(r.memoizedState.hydrationErrors=m),m=!0;if(!m)return i.flags&256?(Mr(i),i):(Mr(i),null)}if(Mr(i),(i.flags&128)!==0)return i.lanes=l,i;if(l=s!==null,r=r!==null&&r.memoizedState!==null,l){s=i.child,m=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(m=s.alternate.memoizedState.cachePool.pool);var v=null;s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(v=s.memoizedState.cachePool.pool),v!==m&&(s.flags|=2048)}return l!==r&&l&&(i.child.flags|=8192),ms(i,i.updateQueue),st(i),null;case 4:return ee(),r===null&&Gh(i.stateNode.containerInfo),st(i),null;case 10:return jr(i.type),st(i),null;case 19:if(Ce(wt),m=i.memoizedState,m===null)return st(i),null;if(s=(i.flags&128)!==0,v=m.rendering,v===null)if(s)bl(m,!1);else{if(dt!==0||r!==null&&(r.flags&128)!==0)for(r=i.child;r!==null;){if(v=cs(r),v!==null){for(i.flags|=128,bl(m,!1),r=v.updateQueue,i.updateQueue=r,ms(i,r),i.subtreeFlags=0,r=l,l=i.child;l!==null;)Yy(l,r),l=l.sibling;return Te(wt,wt.current&1|2),i.child}r=r.sibling}m.tail!==null&&re()>ys&&(i.flags|=128,s=!0,bl(m,!1),i.lanes=4194304)}else{if(!s)if(r=cs(v),r!==null){if(i.flags|=128,s=!0,r=r.updateQueue,i.updateQueue=r,ms(i,r),bl(m,!0),m.tail===null&&m.tailMode==="hidden"&&!v.alternate&&!qe)return st(i),null}else 2*re()-m.renderingStartTime>ys&&l!==536870912&&(i.flags|=128,s=!0,bl(m,!1),i.lanes=4194304);m.isBackwards?(v.sibling=i.child,i.child=v):(r=m.last,r!==null?r.sibling=v:i.child=v,m.last=v)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=re(),i.sibling=null,r=wt.current,Te(wt,s?r&1|2:r&1),i):(st(i),null);case 22:case 23:return Mr(i),Kd(),s=i.memoizedState!==null,r!==null?r.memoizedState!==null!==s&&(i.flags|=8192):s&&(i.flags|=8192),s?(l&536870912)!==0&&(i.flags&128)===0&&(st(i),i.subtreeFlags&6&&(i.flags|=8192)):st(i),l=i.updateQueue,l!==null&&ms(i,l.retryQueue),l=null,r!==null&&r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(l=r.memoizedState.cachePool.pool),s=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==l&&(i.flags|=2048),r!==null&&Ce(Ja),null;case 24:return l=null,r!==null&&(l=r.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),jr(xt),st(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function j6(r,i){switch(zd(i),i.tag){case 1:return r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 3:return jr(xt),ee(),r=i.flags,(r&65536)!==0&&(r&128)===0?(i.flags=r&-65537|128,i):null;case 26:case 27:case 5:return je(i),null;case 13:if(Mr(i),r=i.memoizedState,r!==null&&r.dehydrated!==null){if(i.alternate===null)throw Error(a(340));rl()}return r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 19:return Ce(wt),null;case 4:return ee(),null;case 10:return jr(i.type),null;case 22:case 23:return Mr(i),Kd(),r!==null&&Ce(Ja),r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 24:return jr(xt),null;case 25:return null;default:return null}}function vx(r,i){switch(zd(i),i.tag){case 3:jr(xt),ee();break;case 26:case 27:case 5:je(i);break;case 4:ee();break;case 13:Mr(i);break;case 19:Ce(wt);break;case 10:jr(i.type);break;case 22:case 23:Mr(i),Kd(),r!==null&&Ce(Ja);break;case 24:jr(xt)}}function xl(r,i){try{var l=i.updateQueue,s=l!==null?l.lastEffect:null;if(s!==null){var m=s.next;l=m;do{if((l.tag&r)===r){s=void 0;var v=l.create,O=l.inst;s=v(),O.destroy=s}l=l.next}while(l!==m)}}catch(C){We(i,i.return,C)}}function ga(r,i,l){try{var s=i.updateQueue,m=s!==null?s.lastEffect:null;if(m!==null){var v=m.next;s=v;do{if((s.tag&r)===r){var O=s.inst,C=O.destroy;if(C!==void 0){O.destroy=void 0,m=i;var _=l,B=C;try{B()}catch(V){We(m,_,V)}}}s=s.next}while(s!==v)}}catch(V){We(i,i.return,V)}}function yx(r){var i=r.updateQueue;if(i!==null){var l=r.stateNode;try{ib(i,l)}catch(s){We(r,r.return,s)}}}function bx(r,i,l){l.props=ti(r.type,r.memoizedProps),l.state=r.memoizedState;try{l.componentWillUnmount()}catch(s){We(r,i,s)}}function wl(r,i){try{var l=r.ref;if(l!==null){switch(r.tag){case 26:case 27:case 5:var s=r.stateNode;break;case 30:s=r.stateNode;break;default:s=r.stateNode}typeof l=="function"?r.refCleanup=l(s):l.current=s}}catch(m){We(r,i,m)}}function ur(r,i){var l=r.ref,s=r.refCleanup;if(l!==null)if(typeof s=="function")try{s()}catch(m){We(r,i,m)}finally{r.refCleanup=null,r=r.alternate,r!=null&&(r.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(m){We(r,i,m)}else l.current=null}function xx(r){var i=r.type,l=r.memoizedProps,s=r.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":l.autoFocus&&s.focus();break e;case"img":l.src?s.src=l.src:l.srcSet&&(s.srcset=l.srcSet)}}catch(m){We(r,r.return,m)}}function wh(r,i,l){try{var s=r.stateNode;V6(s,r.type,l,i),s[tn]=i}catch(m){We(r,r.return,m)}}function wx(r){return r.tag===5||r.tag===3||r.tag===26||r.tag===27&&Aa(r.type)||r.tag===4}function Sh(r){e:for(;;){for(;r.sibling===null;){if(r.return===null||wx(r.return))return null;r=r.return}for(r.sibling.return=r.return,r=r.sibling;r.tag!==5&&r.tag!==6&&r.tag!==18;){if(r.tag===27&&Aa(r.type)||r.flags&2||r.child===null||r.tag===4)continue e;r.child.return=r,r=r.child}if(!(r.flags&2))return r.stateNode}}function Eh(r,i,l){var s=r.tag;if(s===5||s===6)r=r.stateNode,i?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(r,i):(i=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,i.appendChild(r),l=l._reactRootContainer,l!=null||i.onclick!==null||(i.onclick=js));else if(s!==4&&(s===27&&Aa(r.type)&&(l=r.stateNode,i=null),r=r.child,r!==null))for(Eh(r,i,l),r=r.sibling;r!==null;)Eh(r,i,l),r=r.sibling}function gs(r,i,l){var s=r.tag;if(s===5||s===6)r=r.stateNode,i?l.insertBefore(r,i):l.appendChild(r);else if(s!==4&&(s===27&&Aa(r.type)&&(l=r.stateNode),r=r.child,r!==null))for(gs(r,i,l),r=r.sibling;r!==null;)gs(r,i,l),r=r.sibling}function Sx(r){var i=r.stateNode,l=r.memoizedProps;try{for(var s=r.type,m=i.attributes;m.length;)i.removeAttributeNode(m[0]);Lt(i,s,l),i[Ht]=r,i[tn]=l}catch(v){We(r,r.return,v)}}var Dr=!1,mt=!1,Ah=!1,Ex=typeof WeakSet=="function"?WeakSet:Set,Mt=null;function C6(r,i){if(r=r.containerInfo,Vh=Ps,r=Py(r),Sd(r)){if("selectionStart"in r)var l={start:r.selectionStart,end:r.selectionEnd};else e:{l=(l=r.ownerDocument)&&l.defaultView||window;var s=l.getSelection&&l.getSelection();if(s&&s.rangeCount!==0){l=s.anchorNode;var m=s.anchorOffset,v=s.focusNode;s=s.focusOffset;try{l.nodeType,v.nodeType}catch{l=null;break e}var O=0,C=-1,_=-1,B=0,V=0,J=r,I=null;t:for(;;){for(var q;J!==l||m!==0&&J.nodeType!==3||(C=O+m),J!==v||s!==0&&J.nodeType!==3||(_=O+s),J.nodeType===3&&(O+=J.nodeValue.length),(q=J.firstChild)!==null;)I=J,J=q;for(;;){if(J===r)break t;if(I===l&&++B===m&&(C=O),I===v&&++V===s&&(_=O),(q=J.nextSibling)!==null)break;J=I,I=J.parentNode}J=q}l=C===-1||_===-1?null:{start:C,end:_}}else l=null}l=l||{start:0,end:0}}else l=null;for(Fh={focusedElem:r,selectionRange:l},Ps=!1,Mt=i;Mt!==null;)if(i=Mt,r=i.child,(i.subtreeFlags&1024)!==0&&r!==null)r.return=i,Mt=r;else for(;Mt!==null;){switch(i=Mt,v=i.alternate,r=i.flags,i.tag){case 0:break;case 11:case 15:break;case 1:if((r&1024)!==0&&v!==null){r=void 0,l=i,m=v.memoizedProps,v=v.memoizedState,s=l.stateNode;try{var Ee=ti(l.type,m,l.elementType===l.type);r=s.getSnapshotBeforeUpdate(Ee,v),s.__reactInternalSnapshotBeforeUpdate=r}catch(ye){We(l,l.return,ye)}}break;case 3:if((r&1024)!==0){if(r=i.stateNode.containerInfo,l=r.nodeType,l===9)Wh(r);else if(l===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Wh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((r&1024)!==0)throw Error(a(163))}if(r=i.sibling,r!==null){r.return=i.return,Mt=r;break}Mt=i.return}}function Ax(r,i,l){var s=l.flags;switch(l.tag){case 0:case 11:case 15:va(r,l),s&4&&xl(5,l);break;case 1:if(va(r,l),s&4)if(r=l.stateNode,i===null)try{r.componentDidMount()}catch(O){We(l,l.return,O)}else{var m=ti(l.type,i.memoizedProps);i=i.memoizedState;try{r.componentDidUpdate(m,i,r.__reactInternalSnapshotBeforeUpdate)}catch(O){We(l,l.return,O)}}s&64&&yx(l),s&512&&wl(l,l.return);break;case 3:if(va(r,l),s&64&&(r=l.updateQueue,r!==null)){if(i=null,l.child!==null)switch(l.child.tag){case 27:case 5:i=l.child.stateNode;break;case 1:i=l.child.stateNode}try{ib(r,i)}catch(O){We(l,l.return,O)}}break;case 27:i===null&&s&4&&Sx(l);case 26:case 5:va(r,l),i===null&&s&4&&xx(l),s&512&&wl(l,l.return);break;case 12:va(r,l);break;case 13:va(r,l),s&4&&jx(r,l),s&64&&(r=l.memoizedState,r!==null&&(r=r.dehydrated,r!==null&&(l=L6.bind(null,l),tk(r,l))));break;case 22:if(s=l.memoizedState!==null||Dr,!s){i=i!==null&&i.memoizedState!==null||mt,m=Dr;var v=mt;Dr=s,(mt=i)&&!v?ya(r,l,(l.subtreeFlags&8772)!==0):va(r,l),Dr=m,mt=v}break;case 30:break;default:va(r,l)}}function Ox(r){var i=r.alternate;i!==null&&(r.alternate=null,Ox(i)),r.child=null,r.deletions=null,r.sibling=null,r.tag===5&&(i=r.stateNode,i!==null&&rd(i)),r.stateNode=null,r.return=null,r.dependencies=null,r.memoizedProps=null,r.memoizedState=null,r.pendingProps=null,r.stateNode=null,r.updateQueue=null}var at=null,an=!1;function zr(r,i,l){for(l=l.child;l!==null;)Tx(r,i,l),l=l.sibling}function Tx(r,i,l){if(_e&&typeof _e.onCommitFiberUnmount=="function")try{_e.onCommitFiberUnmount(xe,l)}catch{}switch(l.tag){case 26:mt||ur(l,i),zr(r,i,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:mt||ur(l,i);var s=at,m=an;Aa(l.type)&&(at=l.stateNode,an=!1),zr(r,i,l),kl(l.stateNode),at=s,an=m;break;case 5:mt||ur(l,i);case 6:if(s=at,m=an,at=null,zr(r,i,l),at=s,an=m,at!==null)if(an)try{(at.nodeType===9?at.body:at.nodeName==="HTML"?at.ownerDocument.body:at).removeChild(l.stateNode)}catch(v){We(l,i,v)}else try{at.removeChild(l.stateNode)}catch(v){We(l,i,v)}break;case 18:at!==null&&(an?(r=at,p1(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,l.stateNode),$l(r)):p1(at,l.stateNode));break;case 4:s=at,m=an,at=l.stateNode.containerInfo,an=!0,zr(r,i,l),at=s,an=m;break;case 0:case 11:case 14:case 15:mt||ga(2,l,i),mt||ga(4,l,i),zr(r,i,l);break;case 1:mt||(ur(l,i),s=l.stateNode,typeof s.componentWillUnmount=="function"&&bx(l,i,s)),zr(r,i,l);break;case 21:zr(r,i,l);break;case 22:mt=(s=mt)||l.memoizedState!==null,zr(r,i,l),mt=s;break;default:zr(r,i,l)}}function jx(r,i){if(i.memoizedState===null&&(r=i.alternate,r!==null&&(r=r.memoizedState,r!==null&&(r=r.dehydrated,r!==null))))try{$l(r)}catch(l){We(i,i.return,l)}}function M6(r){switch(r.tag){case 13:case 19:var i=r.stateNode;return i===null&&(i=r.stateNode=new Ex),i;case 22:return r=r.stateNode,i=r._retryCache,i===null&&(i=r._retryCache=new Ex),i;default:throw Error(a(435,r.tag))}}function Oh(r,i){var l=M6(r);i.forEach(function(s){var m=$6.bind(null,r,s);l.has(s)||(l.add(s),s.then(m,m))})}function hn(r,i){var l=i.deletions;if(l!==null)for(var s=0;s<l.length;s++){var m=l[s],v=r,O=i,C=O;e:for(;C!==null;){switch(C.tag){case 27:if(Aa(C.type)){at=C.stateNode,an=!1;break e}break;case 5:at=C.stateNode,an=!1;break e;case 3:case 4:at=C.stateNode.containerInfo,an=!0;break e}C=C.return}if(at===null)throw Error(a(160));Tx(v,O,m),at=null,an=!1,v=m.alternate,v!==null&&(v.return=null),m.return=null}if(i.subtreeFlags&13878)for(i=i.child;i!==null;)Cx(i,r),i=i.sibling}var Fn=null;function Cx(r,i){var l=r.alternate,s=r.flags;switch(r.tag){case 0:case 11:case 14:case 15:hn(i,r),pn(r),s&4&&(ga(3,r,r.return),xl(3,r),ga(5,r,r.return));break;case 1:hn(i,r),pn(r),s&512&&(mt||l===null||ur(l,l.return)),s&64&&Dr&&(r=r.updateQueue,r!==null&&(s=r.callbacks,s!==null&&(l=r.shared.hiddenCallbacks,r.shared.hiddenCallbacks=l===null?s:l.concat(s))));break;case 26:var m=Fn;if(hn(i,r),pn(r),s&512&&(mt||l===null||ur(l,l.return)),s&4){var v=l!==null?l.memoizedState:null;if(s=r.memoizedState,l===null)if(s===null)if(r.stateNode===null){e:{s=r.type,l=r.memoizedProps,m=m.ownerDocument||m;t:switch(s){case"title":v=m.getElementsByTagName("title")[0],(!v||v[Go]||v[Ht]||v.namespaceURI==="http://www.w3.org/2000/svg"||v.hasAttribute("itemprop"))&&(v=m.createElement(s),m.head.insertBefore(v,m.querySelector("head > title"))),Lt(v,s,l),v[Ht]=r,jt(v),s=v;break e;case"link":var O=S1("link","href",m).get(s+(l.href||""));if(O){for(var C=0;C<O.length;C++)if(v=O[C],v.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&v.getAttribute("rel")===(l.rel==null?null:l.rel)&&v.getAttribute("title")===(l.title==null?null:l.title)&&v.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){O.splice(C,1);break t}}v=m.createElement(s),Lt(v,s,l),m.head.appendChild(v);break;case"meta":if(O=S1("meta","content",m).get(s+(l.content||""))){for(C=0;C<O.length;C++)if(v=O[C],v.getAttribute("content")===(l.content==null?null:""+l.content)&&v.getAttribute("name")===(l.name==null?null:l.name)&&v.getAttribute("property")===(l.property==null?null:l.property)&&v.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&v.getAttribute("charset")===(l.charSet==null?null:l.charSet)){O.splice(C,1);break t}}v=m.createElement(s),Lt(v,s,l),m.head.appendChild(v);break;default:throw Error(a(468,s))}v[Ht]=r,jt(v),s=v}r.stateNode=s}else E1(m,r.type,r.stateNode);else r.stateNode=w1(m,s,r.memoizedProps);else v!==s?(v===null?l.stateNode!==null&&(l=l.stateNode,l.parentNode.removeChild(l)):v.count--,s===null?E1(m,r.type,r.stateNode):w1(m,s,r.memoizedProps)):s===null&&r.stateNode!==null&&wh(r,r.memoizedProps,l.memoizedProps)}break;case 27:hn(i,r),pn(r),s&512&&(mt||l===null||ur(l,l.return)),l!==null&&s&4&&wh(r,r.memoizedProps,l.memoizedProps);break;case 5:if(hn(i,r),pn(r),s&512&&(mt||l===null||ur(l,l.return)),r.flags&32){m=r.stateNode;try{zi(m,"")}catch(q){We(r,r.return,q)}}s&4&&r.stateNode!=null&&(m=r.memoizedProps,wh(r,m,l!==null?l.memoizedProps:m)),s&1024&&(Ah=!0);break;case 6:if(hn(i,r),pn(r),s&4){if(r.stateNode===null)throw Error(a(162));s=r.memoizedProps,l=r.stateNode;try{l.nodeValue=s}catch(q){We(r,r.return,q)}}break;case 3:if(_s=null,m=Fn,Fn=Ms(i.containerInfo),hn(i,r),Fn=m,pn(r),s&4&&l!==null&&l.memoizedState.isDehydrated)try{$l(i.containerInfo)}catch(q){We(r,r.return,q)}Ah&&(Ah=!1,Mx(r));break;case 4:s=Fn,Fn=Ms(r.stateNode.containerInfo),hn(i,r),pn(r),Fn=s;break;case 12:hn(i,r),pn(r);break;case 13:hn(i,r),pn(r),r.child.flags&8192&&r.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(_h=re()),s&4&&(s=r.updateQueue,s!==null&&(r.updateQueue=null,Oh(r,s)));break;case 22:m=r.memoizedState!==null;var _=l!==null&&l.memoizedState!==null,B=Dr,V=mt;if(Dr=B||m,mt=V||_,hn(i,r),mt=V,Dr=B,pn(r),s&8192)e:for(i=r.stateNode,i._visibility=m?i._visibility&-2:i._visibility|1,m&&(l===null||_||Dr||mt||ni(r)),l=null,i=r;;){if(i.tag===5||i.tag===26){if(l===null){_=l=i;try{if(v=_.stateNode,m)O=v.style,typeof O.setProperty=="function"?O.setProperty("display","none","important"):O.display="none";else{C=_.stateNode;var J=_.memoizedProps.style,I=J!=null&&J.hasOwnProperty("display")?J.display:null;C.style.display=I==null||typeof I=="boolean"?"":(""+I).trim()}}catch(q){We(_,_.return,q)}}}else if(i.tag===6){if(l===null){_=i;try{_.stateNode.nodeValue=m?"":_.memoizedProps}catch(q){We(_,_.return,q)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===r)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break e;for(;i.sibling===null;){if(i.return===null||i.return===r)break e;l===i&&(l=null),i=i.return}l===i&&(l=null),i.sibling.return=i.return,i=i.sibling}s&4&&(s=r.updateQueue,s!==null&&(l=s.retryQueue,l!==null&&(s.retryQueue=null,Oh(r,l))));break;case 19:hn(i,r),pn(r),s&4&&(s=r.updateQueue,s!==null&&(r.updateQueue=null,Oh(r,s)));break;case 30:break;case 21:break;default:hn(i,r),pn(r)}}function pn(r){var i=r.flags;if(i&2){try{for(var l,s=r.return;s!==null;){if(wx(s)){l=s;break}s=s.return}if(l==null)throw Error(a(160));switch(l.tag){case 27:var m=l.stateNode,v=Sh(r);gs(r,v,m);break;case 5:var O=l.stateNode;l.flags&32&&(zi(O,""),l.flags&=-33);var C=Sh(r);gs(r,C,O);break;case 3:case 4:var _=l.stateNode.containerInfo,B=Sh(r);Eh(r,B,_);break;default:throw Error(a(161))}}catch(V){We(r,r.return,V)}r.flags&=-3}i&4096&&(r.flags&=-4097)}function Mx(r){if(r.subtreeFlags&1024)for(r=r.child;r!==null;){var i=r;Mx(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),r=r.sibling}}function va(r,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)Ax(r,i.alternate,i),i=i.sibling}function ni(r){for(r=r.child;r!==null;){var i=r;switch(i.tag){case 0:case 11:case 14:case 15:ga(4,i,i.return),ni(i);break;case 1:ur(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&bx(i,i.return,l),ni(i);break;case 27:kl(i.stateNode);case 26:case 5:ur(i,i.return),ni(i);break;case 22:i.memoizedState===null&&ni(i);break;case 30:ni(i);break;default:ni(i)}r=r.sibling}}function ya(r,i,l){for(l=l&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var s=i.alternate,m=r,v=i,O=v.flags;switch(v.tag){case 0:case 11:case 15:ya(m,v,l),xl(4,v);break;case 1:if(ya(m,v,l),s=v,m=s.stateNode,typeof m.componentDidMount=="function")try{m.componentDidMount()}catch(B){We(s,s.return,B)}if(s=v,m=s.updateQueue,m!==null){var C=s.stateNode;try{var _=m.shared.hiddenCallbacks;if(_!==null)for(m.shared.hiddenCallbacks=null,m=0;m<_.length;m++)ab(_[m],C)}catch(B){We(s,s.return,B)}}l&&O&64&&yx(v),wl(v,v.return);break;case 27:Sx(v);case 26:case 5:ya(m,v,l),l&&s===null&&O&4&&xx(v),wl(v,v.return);break;case 12:ya(m,v,l);break;case 13:ya(m,v,l),l&&O&4&&jx(m,v);break;case 22:v.memoizedState===null&&ya(m,v,l),wl(v,v.return);break;case 30:break;default:ya(m,v,l)}i=i.sibling}}function Th(r,i){var l=null;r!==null&&r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(l=r.memoizedState.cachePool.pool),r=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(r=i.memoizedState.cachePool.pool),r!==l&&(r!=null&&r.refCount++,l!=null&&ol(l))}function jh(r,i){r=null,i.alternate!==null&&(r=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==r&&(i.refCount++,r!=null&&ol(r))}function sr(r,i,l,s){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)kx(r,i,l,s),i=i.sibling}function kx(r,i,l,s){var m=i.flags;switch(i.tag){case 0:case 11:case 15:sr(r,i,l,s),m&2048&&xl(9,i);break;case 1:sr(r,i,l,s);break;case 3:sr(r,i,l,s),m&2048&&(r=null,i.alternate!==null&&(r=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==r&&(i.refCount++,r!=null&&ol(r)));break;case 12:if(m&2048){sr(r,i,l,s),r=i.stateNode;try{var v=i.memoizedProps,O=v.id,C=v.onPostCommit;typeof C=="function"&&C(O,i.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(_){We(i,i.return,_)}}else sr(r,i,l,s);break;case 13:sr(r,i,l,s);break;case 23:break;case 22:v=i.stateNode,O=i.alternate,i.memoizedState!==null?v._visibility&2?sr(r,i,l,s):Sl(r,i):v._visibility&2?sr(r,i,l,s):(v._visibility|=2,Wi(r,i,l,s,(i.subtreeFlags&10256)!==0)),m&2048&&Th(O,i);break;case 24:sr(r,i,l,s),m&2048&&jh(i.alternate,i);break;default:sr(r,i,l,s)}}function Wi(r,i,l,s,m){for(m=m&&(i.subtreeFlags&10256)!==0,i=i.child;i!==null;){var v=r,O=i,C=l,_=s,B=O.flags;switch(O.tag){case 0:case 11:case 15:Wi(v,O,C,_,m),xl(8,O);break;case 23:break;case 22:var V=O.stateNode;O.memoizedState!==null?V._visibility&2?Wi(v,O,C,_,m):Sl(v,O):(V._visibility|=2,Wi(v,O,C,_,m)),m&&B&2048&&Th(O.alternate,O);break;case 24:Wi(v,O,C,_,m),m&&B&2048&&jh(O.alternate,O);break;default:Wi(v,O,C,_,m)}i=i.sibling}}function Sl(r,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var l=r,s=i,m=s.flags;switch(s.tag){case 22:Sl(l,s),m&2048&&Th(s.alternate,s);break;case 24:Sl(l,s),m&2048&&jh(s.alternate,s);break;default:Sl(l,s)}i=i.sibling}}var El=8192;function Ji(r){if(r.subtreeFlags&El)for(r=r.child;r!==null;)_x(r),r=r.sibling}function _x(r){switch(r.tag){case 26:Ji(r),r.flags&El&&r.memoizedState!==null&&pk(Fn,r.memoizedState,r.memoizedProps);break;case 5:Ji(r);break;case 3:case 4:var i=Fn;Fn=Ms(r.stateNode.containerInfo),Ji(r),Fn=i;break;case 22:r.memoizedState===null&&(i=r.alternate,i!==null&&i.memoizedState!==null?(i=El,El=16777216,Ji(r),El=i):Ji(r));break;default:Ji(r)}}function Dx(r){var i=r.alternate;if(i!==null&&(r=i.child,r!==null)){i.child=null;do i=r.sibling,r.sibling=null,r=i;while(r!==null)}}function Al(r){var i=r.deletions;if((r.flags&16)!==0){if(i!==null)for(var l=0;l<i.length;l++){var s=i[l];Mt=s,Px(s,r)}Dx(r)}if(r.subtreeFlags&10256)for(r=r.child;r!==null;)zx(r),r=r.sibling}function zx(r){switch(r.tag){case 0:case 11:case 15:Al(r),r.flags&2048&&ga(9,r,r.return);break;case 3:Al(r);break;case 12:Al(r);break;case 22:var i=r.stateNode;r.memoizedState!==null&&i._visibility&2&&(r.return===null||r.return.tag!==13)?(i._visibility&=-3,vs(r)):Al(r);break;default:Al(r)}}function vs(r){var i=r.deletions;if((r.flags&16)!==0){if(i!==null)for(var l=0;l<i.length;l++){var s=i[l];Mt=s,Px(s,r)}Dx(r)}for(r=r.child;r!==null;){switch(i=r,i.tag){case 0:case 11:case 15:ga(8,i,i.return),vs(i);break;case 22:l=i.stateNode,l._visibility&2&&(l._visibility&=-3,vs(i));break;default:vs(i)}r=r.sibling}}function Px(r,i){for(;Mt!==null;){var l=Mt;switch(l.tag){case 0:case 11:case 15:ga(8,l,i);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var s=l.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:ol(l.memoizedState.cache)}if(s=l.child,s!==null)s.return=l,Mt=s;else e:for(l=r;Mt!==null;){s=Mt;var m=s.sibling,v=s.return;if(Ox(s),s===l){Mt=null;break e}if(m!==null){m.return=v,Mt=m;break e}Mt=v}}}var k6={getCacheForType:function(r){var i=Yt(xt),l=i.data.get(r);return l===void 0&&(l=r(),i.data.set(r,l)),l}},_6=typeof WeakMap=="function"?WeakMap:Map,Xe=0,et=null,De=null,Le=0,Ke=0,mn=null,ba=!1,eo=!1,Ch=!1,Pr=0,dt=0,xa=0,ri=0,Mh=0,Nn=0,to=0,Ol=null,on=null,kh=!1,_h=0,ys=1/0,bs=null,wa=null,Rt=0,Sa=null,no=null,ro=0,Dh=0,zh=null,Nx=null,Tl=0,Ph=null;function gn(){if((Xe&2)!==0&&Le!==0)return Le&-Le;if(L.T!==null){var r=Yi;return r!==0?r:Ih()}return Q0()}function Rx(){Nn===0&&(Nn=(Le&536870912)===0||qe?Oi():536870912);var r=Pn.current;return r!==null&&(r.flags|=32),Nn}function vn(r,i,l){(r===et&&(Ke===2||Ke===9)||r.cancelPendingCommit!==null)&&(ao(r,0),Ea(r,Le,Nn,!1)),Yo(r,l),((Xe&2)===0||r!==et)&&(r===et&&((Xe&2)===0&&(ri|=l),dt===4&&Ea(r,Le,Nn,!1)),cr(r))}function Lx(r,i,l){if((Xe&6)!==0)throw Error(a(327));var s=!l&&(i&124)===0&&(i&r.expiredLanes)===0||jn(r,i),m=s?P6(r,i):Lh(r,i,!0),v=s;do{if(m===0){eo&&!s&&Ea(r,i,0,!1);break}else{if(l=r.current.alternate,v&&!D6(l)){m=Lh(r,i,!1),v=!1;continue}if(m===2){if(v=i,r.errorRecoveryDisabledLanes&v)var O=0;else O=r.pendingLanes&-536870913,O=O!==0?O:O&536870912?536870912:0;if(O!==0){i=O;e:{var C=r;m=Ol;var _=C.current.memoizedState.isDehydrated;if(_&&(ao(C,O).flags|=256),O=Lh(C,O,!1),O!==2){if(Ch&&!_){C.errorRecoveryDisabledLanes|=v,ri|=v,m=4;break e}v=on,on=m,v!==null&&(on===null?on=v:on.push.apply(on,v))}m=O}if(v=!1,m!==2)continue}}if(m===1){ao(r,0),Ea(r,i,0,!0);break}e:{switch(s=r,v=m,v){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:Ea(s,i,Nn,!ba);break e;case 2:on=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(m=_h+300-re(),10<m)){if(Ea(s,i,Nn,!ba),ut(s,0,!0)!==0)break e;s.timeoutHandle=d1($x.bind(null,s,l,on,bs,kh,i,Nn,ri,to,ba,v,2,-0,0),m);break e}$x(s,l,on,bs,kh,i,Nn,ri,to,ba,v,0,-0,0)}}break}while(!0);cr(r)}function $x(r,i,l,s,m,v,O,C,_,B,V,J,I,q){if(r.timeoutHandle=-1,J=i.subtreeFlags,(J&8192||(J&16785408)===16785408)&&(zl={stylesheets:null,count:0,unsuspend:hk},_x(i),J=mk(),J!==null)){r.cancelPendingCommit=J(Gx.bind(null,r,i,v,l,s,m,O,C,_,V,1,I,q)),Ea(r,v,O,!B);return}Gx(r,i,v,l,s,m,O,C,_)}function D6(r){for(var i=r;;){var l=i.tag;if((l===0||l===11||l===15)&&i.flags&16384&&(l=i.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var s=0;s<l.length;s++){var m=l[s],v=m.getSnapshot;m=m.value;try{if(!fn(v(),m))return!1}catch{return!1}}if(l=i.child,i.subtreeFlags&16384&&l!==null)l.return=i,i=l;else{if(i===r)break;for(;i.sibling===null;){if(i.return===null||i.return===r)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Ea(r,i,l,s){i&=~Mh,i&=~ri,r.suspendedLanes|=i,r.pingedLanes&=~i,s&&(r.warmLanes|=i),s=r.expirationTimes;for(var m=i;0<m;){var v=31-ct(m),O=1<<v;s[v]=-1,m&=~O}l!==0&&F0(r,l,i)}function xs(){return(Xe&6)===0?(jl(0),!1):!0}function Nh(){if(De!==null){if(Ke===0)var r=De.return;else r=De,Tr=Qa=null,Wd(r),Zi=null,vl=0,r=De;for(;r!==null;)vx(r.alternate,r),r=r.return;De=null}}function ao(r,i){var l=r.timeoutHandle;l!==-1&&(r.timeoutHandle=-1,Z6(l)),l=r.cancelPendingCommit,l!==null&&(r.cancelPendingCommit=null,l()),Nh(),et=r,De=l=Er(r.current,null),Le=i,Ke=0,mn=null,ba=!1,eo=jn(r,i),Ch=!1,to=Nn=Mh=ri=xa=dt=0,on=Ol=null,kh=!1,(i&8)!==0&&(i|=i&32);var s=r.entangledLanes;if(s!==0)for(r=r.entanglements,s&=i;0<s;){var m=31-ct(s),v=1<<m;i|=r[m],s&=~v}return Pr=i,qu(),l}function Ux(r,i){Me=null,L.H=ls,i===ul||i===Qu?(i=nb(),Ke=3):i===Jy?(i=nb(),Ke=4):Ke=i===rx?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,mn=i,De===null&&(dt=1,ds(r,kn(i,r.current)))}function Bx(){var r=L.H;return L.H=ls,r===null?ls:r}function Ix(){var r=L.A;return L.A=k6,r}function Rh(){dt=4,ba||(Le&4194048)!==Le&&Pn.current!==null||(eo=!0),(xa&134217727)===0&&(ri&134217727)===0||et===null||Ea(et,Le,Nn,!1)}function Lh(r,i,l){var s=Xe;Xe|=2;var m=Bx(),v=Ix();(et!==r||Le!==i)&&(bs=null,ao(r,i)),i=!1;var O=dt;e:do try{if(Ke!==0&&De!==null){var C=De,_=mn;switch(Ke){case 8:Nh(),O=6;break e;case 3:case 2:case 9:case 6:Pn.current===null&&(i=!0);var B=Ke;if(Ke=0,mn=null,io(r,C,_,B),l&&eo){O=0;break e}break;default:B=Ke,Ke=0,mn=null,io(r,C,_,B)}}z6(),O=dt;break}catch(V){Ux(r,V)}while(!0);return i&&r.shellSuspendCounter++,Tr=Qa=null,Xe=s,L.H=m,L.A=v,De===null&&(et=null,Le=0,qu()),O}function z6(){for(;De!==null;)qx(De)}function P6(r,i){var l=Xe;Xe|=2;var s=Bx(),m=Ix();et!==r||Le!==i?(bs=null,ys=re()+500,ao(r,i)):eo=jn(r,i);e:do try{if(Ke!==0&&De!==null){i=De;var v=mn;t:switch(Ke){case 1:Ke=0,mn=null,io(r,i,v,1);break;case 2:case 9:if(eb(v)){Ke=0,mn=null,Hx(i);break}i=function(){Ke!==2&&Ke!==9||et!==r||(Ke=7),cr(r)},v.then(i,i);break e;case 3:Ke=7;break e;case 4:Ke=5;break e;case 7:eb(v)?(Ke=0,mn=null,Hx(i)):(Ke=0,mn=null,io(r,i,v,7));break;case 5:var O=null;switch(De.tag){case 26:O=De.memoizedState;case 5:case 27:var C=De;if(!O||A1(O)){Ke=0,mn=null;var _=C.sibling;if(_!==null)De=_;else{var B=C.return;B!==null?(De=B,ws(B)):De=null}break t}}Ke=0,mn=null,io(r,i,v,5);break;case 6:Ke=0,mn=null,io(r,i,v,6);break;case 8:Nh(),dt=6;break e;default:throw Error(a(462))}}N6();break}catch(V){Ux(r,V)}while(!0);return Tr=Qa=null,L.H=s,L.A=m,Xe=l,De!==null?0:(et=null,Le=0,qu(),dt)}function N6(){for(;De!==null&&!K();)qx(De)}function qx(r){var i=mx(r.alternate,r,Pr);r.memoizedProps=r.pendingProps,i===null?ws(r):De=i}function Hx(r){var i=r,l=i.alternate;switch(i.tag){case 15:case 0:i=sx(l,i,i.pendingProps,i.type,void 0,Le);break;case 11:i=sx(l,i,i.pendingProps,i.type.render,i.ref,Le);break;case 5:Wd(i);default:vx(l,i),i=De=Yy(i,Pr),i=mx(l,i,Pr)}r.memoizedProps=r.pendingProps,i===null?ws(r):De=i}function io(r,i,l,s){Tr=Qa=null,Wd(i),Zi=null,vl=0;var m=i.return;try{if(A6(r,m,i,l,Le)){dt=1,ds(r,kn(l,r.current)),De=null;return}}catch(v){if(m!==null)throw De=m,v;dt=1,ds(r,kn(l,r.current)),De=null;return}i.flags&32768?(qe||s===1?r=!0:eo||(Le&536870912)!==0?r=!1:(ba=r=!0,(s===2||s===9||s===3||s===6)&&(s=Pn.current,s!==null&&s.tag===13&&(s.flags|=16384))),Yx(i,r)):ws(i)}function ws(r){var i=r;do{if((i.flags&32768)!==0){Yx(i,ba);return}r=i.return;var l=T6(i.alternate,i,Pr);if(l!==null){De=l;return}if(i=i.sibling,i!==null){De=i;return}De=i=r}while(i!==null);dt===0&&(dt=5)}function Yx(r,i){do{var l=j6(r.alternate,r);if(l!==null){l.flags&=32767,De=l;return}if(l=r.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!i&&(r=r.sibling,r!==null)){De=r;return}De=r=l}while(r!==null);dt=6,De=null}function Gx(r,i,l,s,m,v,O,C,_){r.cancelPendingCommit=null;do Ss();while(Rt!==0);if((Xe&6)!==0)throw Error(a(327));if(i!==null){if(i===r.current)throw Error(a(177));if(v=i.lanes|i.childLanes,v|=jd,hM(r,l,v,O,C,_),r===et&&(De=et=null,Le=0),no=i,Sa=r,ro=l,Dh=v,zh=m,Nx=s,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(r.callbackNode=null,r.callbackPriority=0,U6(de,function(){return Zx(),null})):(r.callbackNode=null,r.callbackPriority=0),s=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||s){s=L.T,L.T=null,m=X.p,X.p=2,O=Xe,Xe|=4;try{C6(r,i,l)}finally{Xe=O,X.p=m,L.T=s}}Rt=1,Xx(),Kx(),Vx()}}function Xx(){if(Rt===1){Rt=0;var r=Sa,i=no,l=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||l){l=L.T,L.T=null;var s=X.p;X.p=2;var m=Xe;Xe|=4;try{Cx(i,r);var v=Fh,O=Py(r.containerInfo),C=v.focusedElem,_=v.selectionRange;if(O!==C&&C&&C.ownerDocument&&zy(C.ownerDocument.documentElement,C)){if(_!==null&&Sd(C)){var B=_.start,V=_.end;if(V===void 0&&(V=B),"selectionStart"in C)C.selectionStart=B,C.selectionEnd=Math.min(V,C.value.length);else{var J=C.ownerDocument||document,I=J&&J.defaultView||window;if(I.getSelection){var q=I.getSelection(),Ee=C.textContent.length,ye=Math.min(_.start,Ee),Qe=_.end===void 0?ye:Math.min(_.end,Ee);!q.extend&&ye>Qe&&(O=Qe,Qe=ye,ye=O);var R=Dy(C,ye),P=Dy(C,Qe);if(R&&P&&(q.rangeCount!==1||q.anchorNode!==R.node||q.anchorOffset!==R.offset||q.focusNode!==P.node||q.focusOffset!==P.offset)){var U=J.createRange();U.setStart(R.node,R.offset),q.removeAllRanges(),ye>Qe?(q.addRange(U),q.extend(P.node,P.offset)):(U.setEnd(P.node,P.offset),q.addRange(U))}}}}for(J=[],q=C;q=q.parentNode;)q.nodeType===1&&J.push({element:q,left:q.scrollLeft,top:q.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<J.length;C++){var Z=J[C];Z.element.scrollLeft=Z.left,Z.element.scrollTop=Z.top}}Ps=!!Vh,Fh=Vh=null}finally{Xe=m,X.p=s,L.T=l}}r.current=i,Rt=2}}function Kx(){if(Rt===2){Rt=0;var r=Sa,i=no,l=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||l){l=L.T,L.T=null;var s=X.p;X.p=2;var m=Xe;Xe|=4;try{Ax(r,i.alternate,i)}finally{Xe=m,X.p=s,L.T=l}}Rt=3}}function Vx(){if(Rt===4||Rt===3){Rt=0,ne();var r=Sa,i=no,l=ro,s=Nx;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?Rt=5:(Rt=0,no=Sa=null,Fx(r,r.pendingLanes));var m=r.pendingLanes;if(m===0&&(wa=null),td(l),i=i.stateNode,_e&&typeof _e.onCommitFiberRoot=="function")try{_e.onCommitFiberRoot(xe,i,void 0,(i.current.flags&128)===128)}catch{}if(s!==null){i=L.T,m=X.p,X.p=2,L.T=null;try{for(var v=r.onRecoverableError,O=0;O<s.length;O++){var C=s[O];v(C.value,{componentStack:C.stack})}}finally{L.T=i,X.p=m}}(ro&3)!==0&&Ss(),cr(r),m=r.pendingLanes,(l&4194090)!==0&&(m&42)!==0?r===Ph?Tl++:(Tl=0,Ph=r):Tl=0,jl(0)}}function Fx(r,i){(r.pooledCacheLanes&=i)===0&&(i=r.pooledCache,i!=null&&(r.pooledCache=null,ol(i)))}function Ss(r){return Xx(),Kx(),Vx(),Zx()}function Zx(){if(Rt!==5)return!1;var r=Sa,i=Dh;Dh=0;var l=td(ro),s=L.T,m=X.p;try{X.p=32>l?32:l,L.T=null,l=zh,zh=null;var v=Sa,O=ro;if(Rt=0,no=Sa=null,ro=0,(Xe&6)!==0)throw Error(a(331));var C=Xe;if(Xe|=4,zx(v.current),kx(v,v.current,O,l),Xe=C,jl(0,!1),_e&&typeof _e.onPostCommitFiberRoot=="function")try{_e.onPostCommitFiberRoot(xe,v)}catch{}return!0}finally{X.p=m,L.T=s,Fx(r,i)}}function Qx(r,i,l){i=kn(l,i),i=dh(r.stateNode,i,2),r=da(r,i,2),r!==null&&(Yo(r,2),cr(r))}function We(r,i,l){if(r.tag===3)Qx(r,r,l);else for(;i!==null;){if(i.tag===3){Qx(i,r,l);break}else if(i.tag===1){var s=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(wa===null||!wa.has(s))){r=kn(l,r),l=tx(2),s=da(i,l,2),s!==null&&(nx(l,s,i,r),Yo(s,2),cr(s));break}}i=i.return}}function $h(r,i,l){var s=r.pingCache;if(s===null){s=r.pingCache=new _6;var m=new Set;s.set(i,m)}else m=s.get(i),m===void 0&&(m=new Set,s.set(i,m));m.has(l)||(Ch=!0,m.add(l),r=R6.bind(null,r,i,l),i.then(r,r))}function R6(r,i,l){var s=r.pingCache;s!==null&&s.delete(i),r.pingedLanes|=r.suspendedLanes&l,r.warmLanes&=~l,et===r&&(Le&l)===l&&(dt===4||dt===3&&(Le&62914560)===Le&&300>re()-_h?(Xe&2)===0&&ao(r,0):Mh|=l,to===Le&&(to=0)),cr(r)}function Wx(r,i){i===0&&(i=V0()),r=Bi(r,i),r!==null&&(Yo(r,i),cr(r))}function L6(r){var i=r.memoizedState,l=0;i!==null&&(l=i.retryLane),Wx(r,l)}function $6(r,i){var l=0;switch(r.tag){case 13:var s=r.stateNode,m=r.memoizedState;m!==null&&(l=m.retryLane);break;case 19:s=r.stateNode;break;case 22:s=r.stateNode._retryCache;break;default:throw Error(a(314))}s!==null&&s.delete(i),Wx(r,l)}function U6(r,i){return Q(r,i)}var Es=null,oo=null,Uh=!1,As=!1,Bh=!1,ai=0;function cr(r){r!==oo&&r.next===null&&(oo===null?Es=oo=r:oo=oo.next=r),As=!0,Uh||(Uh=!0,I6())}function jl(r,i){if(!Bh&&As){Bh=!0;do for(var l=!1,s=Es;s!==null;){if(r!==0){var m=s.pendingLanes;if(m===0)var v=0;else{var O=s.suspendedLanes,C=s.pingedLanes;v=(1<<31-ct(42|r)+1)-1,v&=m&~(O&~C),v=v&201326741?v&201326741|1:v?v|2:0}v!==0&&(l=!0,n1(s,v))}else v=Le,v=ut(s,s===et?v:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(v&3)===0||jn(s,v)||(l=!0,n1(s,v));s=s.next}while(l);Bh=!1}}function B6(){Jx()}function Jx(){As=Uh=!1;var r=0;ai!==0&&(F6()&&(r=ai),ai=0);for(var i=re(),l=null,s=Es;s!==null;){var m=s.next,v=e1(s,i);v===0?(s.next=null,l===null?Es=m:l.next=m,m===null&&(oo=l)):(l=s,(r!==0||(v&3)!==0)&&(As=!0)),s=m}jl(r)}function e1(r,i){for(var l=r.suspendedLanes,s=r.pingedLanes,m=r.expirationTimes,v=r.pendingLanes&-62914561;0<v;){var O=31-ct(v),C=1<<O,_=m[O];_===-1?((C&l)===0||(C&s)!==0)&&(m[O]=Wf(C,i)):_<=i&&(r.expiredLanes|=C),v&=~C}if(i=et,l=Le,l=ut(r,r===i?l:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),s=r.callbackNode,l===0||r===i&&(Ke===2||Ke===9)||r.cancelPendingCommit!==null)return s!==null&&s!==null&&H(s),r.callbackNode=null,r.callbackPriority=0;if((l&3)===0||jn(r,l)){if(i=l&-l,i===r.callbackPriority)return i;switch(s!==null&&H(s),td(l)){case 2:case 8:l=he;break;case 32:l=de;break;case 268435456:l=He;break;default:l=de}return s=t1.bind(null,r),l=Q(l,s),r.callbackPriority=i,r.callbackNode=l,i}return s!==null&&s!==null&&H(s),r.callbackPriority=2,r.callbackNode=null,2}function t1(r,i){if(Rt!==0&&Rt!==5)return r.callbackNode=null,r.callbackPriority=0,null;var l=r.callbackNode;if(Ss()&&r.callbackNode!==l)return null;var s=Le;return s=ut(r,r===et?s:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),s===0?null:(Lx(r,s,i),e1(r,re()),r.callbackNode!=null&&r.callbackNode===l?t1.bind(null,r):null)}function n1(r,i){if(Ss())return null;Lx(r,i,!0)}function I6(){Q6(function(){(Xe&6)!==0?Q(Oe,B6):Jx()})}function Ih(){return ai===0&&(ai=Oi()),ai}function r1(r){return r==null||typeof r=="symbol"||typeof r=="boolean"?null:typeof r=="function"?r:Nu(""+r)}function a1(r,i){var l=i.ownerDocument.createElement("input");return l.name=i.name,l.value=i.value,r.id&&l.setAttribute("form",r.id),i.parentNode.insertBefore(l,i),r=new FormData(r),l.parentNode.removeChild(l),r}function q6(r,i,l,s,m){if(i==="submit"&&l&&l.stateNode===m){var v=r1((m[tn]||null).action),O=s.submitter;O&&(i=(i=O[tn]||null)?r1(i.formAction):O.getAttribute("formAction"),i!==null&&(v=i,O=null));var C=new Uu("action","action",null,s,m);r.push({event:C,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(ai!==0){var _=O?a1(m,O):new FormData(m);lh(l,{pending:!0,data:_,method:m.method,action:v},null,_)}}else typeof v=="function"&&(C.preventDefault(),_=O?a1(m,O):new FormData(m),lh(l,{pending:!0,data:_,method:m.method,action:v},v,_))},currentTarget:m}]})}}for(var qh=0;qh<Td.length;qh++){var Hh=Td[qh],H6=Hh.toLowerCase(),Y6=Hh[0].toUpperCase()+Hh.slice(1);Vn(H6,"on"+Y6)}Vn(Ly,"onAnimationEnd"),Vn($y,"onAnimationIteration"),Vn(Uy,"onAnimationStart"),Vn("dblclick","onDoubleClick"),Vn("focusin","onFocus"),Vn("focusout","onBlur"),Vn(l6,"onTransitionRun"),Vn(u6,"onTransitionStart"),Vn(s6,"onTransitionCancel"),Vn(By,"onTransitionEnd"),ki("onMouseEnter",["mouseout","mouseover"]),ki("onMouseLeave",["mouseout","mouseover"]),ki("onPointerEnter",["pointerout","pointerover"]),ki("onPointerLeave",["pointerout","pointerover"]),qa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),qa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),qa("onBeforeInput",["compositionend","keypress","textInput","paste"]),qa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),qa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),qa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Cl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),G6=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Cl));function i1(r,i){i=(i&4)!==0;for(var l=0;l<r.length;l++){var s=r[l],m=s.event;s=s.listeners;e:{var v=void 0;if(i)for(var O=s.length-1;0<=O;O--){var C=s[O],_=C.instance,B=C.currentTarget;if(C=C.listener,_!==v&&m.isPropagationStopped())break e;v=C,m.currentTarget=B;try{v(m)}catch(V){fs(V)}m.currentTarget=null,v=_}else for(O=0;O<s.length;O++){if(C=s[O],_=C.instance,B=C.currentTarget,C=C.listener,_!==v&&m.isPropagationStopped())break e;v=C,m.currentTarget=B;try{v(m)}catch(V){fs(V)}m.currentTarget=null,v=_}}}}function ze(r,i){var l=i[nd];l===void 0&&(l=i[nd]=new Set);var s=r+"__bubble";l.has(s)||(o1(i,r,2,!1),l.add(s))}function Yh(r,i,l){var s=0;i&&(s|=4),o1(l,r,s,i)}var Os="_reactListening"+Math.random().toString(36).slice(2);function Gh(r){if(!r[Os]){r[Os]=!0,J0.forEach(function(l){l!=="selectionchange"&&(G6.has(l)||Yh(l,!1,r),Yh(l,!0,r))});var i=r.nodeType===9?r:r.ownerDocument;i===null||i[Os]||(i[Os]=!0,Yh("selectionchange",!1,i))}}function o1(r,i,l,s){switch(k1(i)){case 2:var m=yk;break;case 8:m=bk;break;default:m=ip}l=m.bind(null,i,l,r),m=void 0,!hd||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(m=!0),s?m!==void 0?r.addEventListener(i,l,{capture:!0,passive:m}):r.addEventListener(i,l,!0):m!==void 0?r.addEventListener(i,l,{passive:m}):r.addEventListener(i,l,!1)}function Xh(r,i,l,s,m){var v=s;if((i&1)===0&&(i&2)===0&&s!==null)e:for(;;){if(s===null)return;var O=s.tag;if(O===3||O===4){var C=s.stateNode.containerInfo;if(C===m)break;if(O===4)for(O=s.return;O!==null;){var _=O.tag;if((_===3||_===4)&&O.stateNode.containerInfo===m)return;O=O.return}for(;C!==null;){if(O=ji(C),O===null)return;if(_=O.tag,_===5||_===6||_===26||_===27){s=v=O;continue e}C=C.parentNode}}s=s.return}hy(function(){var B=v,V=fd(l),J=[];e:{var I=Iy.get(r);if(I!==void 0){var q=Uu,Ee=r;switch(r){case"keypress":if(Lu(l)===0)break e;case"keydown":case"keyup":q=UM;break;case"focusin":Ee="focus",q=vd;break;case"focusout":Ee="blur",q=vd;break;case"beforeblur":case"afterblur":q=vd;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":q=gy;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":q=jM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":q=qM;break;case Ly:case $y:case Uy:q=kM;break;case By:q=YM;break;case"scroll":case"scrollend":q=OM;break;case"wheel":q=XM;break;case"copy":case"cut":case"paste":q=DM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":q=yy;break;case"toggle":case"beforetoggle":q=VM}var ye=(i&4)!==0,Qe=!ye&&(r==="scroll"||r==="scrollend"),R=ye?I!==null?I+"Capture":null:I;ye=[];for(var P=B,U;P!==null;){var Z=P;if(U=Z.stateNode,Z=Z.tag,Z!==5&&Z!==26&&Z!==27||U===null||R===null||(Z=Ko(P,R),Z!=null&&ye.push(Ml(P,Z,U))),Qe)break;P=P.return}0<ye.length&&(I=new q(I,Ee,null,l,V),J.push({event:I,listeners:ye}))}}if((i&7)===0){e:{if(I=r==="mouseover"||r==="pointerover",q=r==="mouseout"||r==="pointerout",I&&l!==cd&&(Ee=l.relatedTarget||l.fromElement)&&(ji(Ee)||Ee[Ti]))break e;if((q||I)&&(I=V.window===V?V:(I=V.ownerDocument)?I.defaultView||I.parentWindow:window,q?(Ee=l.relatedTarget||l.toElement,q=B,Ee=Ee?ji(Ee):null,Ee!==null&&(Qe=u(Ee),ye=Ee.tag,Ee!==Qe||ye!==5&&ye!==27&&ye!==6)&&(Ee=null)):(q=null,Ee=B),q!==Ee)){if(ye=gy,Z="onMouseLeave",R="onMouseEnter",P="mouse",(r==="pointerout"||r==="pointerover")&&(ye=yy,Z="onPointerLeave",R="onPointerEnter",P="pointer"),Qe=q==null?I:Xo(q),U=Ee==null?I:Xo(Ee),I=new ye(Z,P+"leave",q,l,V),I.target=Qe,I.relatedTarget=U,Z=null,ji(V)===B&&(ye=new ye(R,P+"enter",Ee,l,V),ye.target=U,ye.relatedTarget=Qe,Z=ye),Qe=Z,q&&Ee)t:{for(ye=q,R=Ee,P=0,U=ye;U;U=lo(U))P++;for(U=0,Z=R;Z;Z=lo(Z))U++;for(;0<P-U;)ye=lo(ye),P--;for(;0<U-P;)R=lo(R),U--;for(;P--;){if(ye===R||R!==null&&ye===R.alternate)break t;ye=lo(ye),R=lo(R)}ye=null}else ye=null;q!==null&&l1(J,I,q,ye,!1),Ee!==null&&Qe!==null&&l1(J,Qe,Ee,ye,!0)}}e:{if(I=B?Xo(B):window,q=I.nodeName&&I.nodeName.toLowerCase(),q==="select"||q==="input"&&I.type==="file")var fe=Ty;else if(Ay(I))if(jy)fe=a6;else{fe=n6;var ke=t6}else q=I.nodeName,!q||q.toLowerCase()!=="input"||I.type!=="checkbox"&&I.type!=="radio"?B&&sd(B.elementType)&&(fe=Ty):fe=r6;if(fe&&(fe=fe(r,B))){Oy(J,fe,l,V);break e}ke&&ke(r,I,B),r==="focusout"&&B&&I.type==="number"&&B.memoizedProps.value!=null&&ud(I,"number",I.value)}switch(ke=B?Xo(B):window,r){case"focusin":(Ay(ke)||ke.contentEditable==="true")&&(Li=ke,Ed=B,tl=null);break;case"focusout":tl=Ed=Li=null;break;case"mousedown":Ad=!0;break;case"contextmenu":case"mouseup":case"dragend":Ad=!1,Ny(J,l,V);break;case"selectionchange":if(o6)break;case"keydown":case"keyup":Ny(J,l,V)}var pe;if(bd)e:{switch(r){case"compositionstart":var be="onCompositionStart";break e;case"compositionend":be="onCompositionEnd";break e;case"compositionupdate":be="onCompositionUpdate";break e}be=void 0}else Ri?Sy(r,l)&&(be="onCompositionEnd"):r==="keydown"&&l.keyCode===229&&(be="onCompositionStart");be&&(by&&l.locale!=="ko"&&(Ri||be!=="onCompositionStart"?be==="onCompositionEnd"&&Ri&&(pe=py()):(ua=V,pd="value"in ua?ua.value:ua.textContent,Ri=!0)),ke=Ts(B,be),0<ke.length&&(be=new vy(be,r,null,l,V),J.push({event:be,listeners:ke}),pe?be.data=pe:(pe=Ey(l),pe!==null&&(be.data=pe)))),(pe=ZM?QM(r,l):WM(r,l))&&(be=Ts(B,"onBeforeInput"),0<be.length&&(ke=new vy("onBeforeInput","beforeinput",null,l,V),J.push({event:ke,listeners:be}),ke.data=pe)),q6(J,r,B,l,V)}i1(J,i)})}function Ml(r,i,l){return{instance:r,listener:i,currentTarget:l}}function Ts(r,i){for(var l=i+"Capture",s=[];r!==null;){var m=r,v=m.stateNode;if(m=m.tag,m!==5&&m!==26&&m!==27||v===null||(m=Ko(r,l),m!=null&&s.unshift(Ml(r,m,v)),m=Ko(r,i),m!=null&&s.push(Ml(r,m,v))),r.tag===3)return s;r=r.return}return[]}function lo(r){if(r===null)return null;do r=r.return;while(r&&r.tag!==5&&r.tag!==27);return r||null}function l1(r,i,l,s,m){for(var v=i._reactName,O=[];l!==null&&l!==s;){var C=l,_=C.alternate,B=C.stateNode;if(C=C.tag,_!==null&&_===s)break;C!==5&&C!==26&&C!==27||B===null||(_=B,m?(B=Ko(l,v),B!=null&&O.unshift(Ml(l,B,_))):m||(B=Ko(l,v),B!=null&&O.push(Ml(l,B,_)))),l=l.return}O.length!==0&&r.push({event:i,listeners:O})}var X6=/\r\n?/g,K6=/\u0000|\uFFFD/g;function u1(r){return(typeof r=="string"?r:""+r).replace(X6,`
`).replace(K6,"")}function s1(r,i){return i=u1(i),u1(r)===i}function js(){}function Ze(r,i,l,s,m,v){switch(l){case"children":typeof s=="string"?i==="body"||i==="textarea"&&s===""||zi(r,s):(typeof s=="number"||typeof s=="bigint")&&i!=="body"&&zi(r,""+s);break;case"className":Du(r,"class",s);break;case"tabIndex":Du(r,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Du(r,l,s);break;case"style":fy(r,s,v);break;case"data":if(i!=="object"){Du(r,"data",s);break}case"src":case"href":if(s===""&&(i!=="a"||l!=="href")){r.removeAttribute(l);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){r.removeAttribute(l);break}s=Nu(""+s),r.setAttribute(l,s);break;case"action":case"formAction":if(typeof s=="function"){r.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof v=="function"&&(l==="formAction"?(i!=="input"&&Ze(r,i,"name",m.name,m,null),Ze(r,i,"formEncType",m.formEncType,m,null),Ze(r,i,"formMethod",m.formMethod,m,null),Ze(r,i,"formTarget",m.formTarget,m,null)):(Ze(r,i,"encType",m.encType,m,null),Ze(r,i,"method",m.method,m,null),Ze(r,i,"target",m.target,m,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){r.removeAttribute(l);break}s=Nu(""+s),r.setAttribute(l,s);break;case"onClick":s!=null&&(r.onclick=js);break;case"onScroll":s!=null&&ze("scroll",r);break;case"onScrollEnd":s!=null&&ze("scrollend",r);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(a(61));if(l=s.__html,l!=null){if(m.children!=null)throw Error(a(60));r.innerHTML=l}}break;case"multiple":r.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":r.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){r.removeAttribute("xlink:href");break}l=Nu(""+s),r.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?r.setAttribute(l,""+s):r.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?r.setAttribute(l,""):r.removeAttribute(l);break;case"capture":case"download":s===!0?r.setAttribute(l,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?r.setAttribute(l,s):r.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?r.setAttribute(l,s):r.removeAttribute(l);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?r.removeAttribute(l):r.setAttribute(l,s);break;case"popover":ze("beforetoggle",r),ze("toggle",r),_u(r,"popover",s);break;case"xlinkActuate":wr(r,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":wr(r,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":wr(r,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":wr(r,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":wr(r,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":wr(r,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":wr(r,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":wr(r,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":wr(r,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":_u(r,"is",s);break;case"innerText":case"textContent":break;default:(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")&&(l=EM.get(l)||l,_u(r,l,s))}}function Kh(r,i,l,s,m,v){switch(l){case"style":fy(r,s,v);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(a(61));if(l=s.__html,l!=null){if(m.children!=null)throw Error(a(60));r.innerHTML=l}}break;case"children":typeof s=="string"?zi(r,s):(typeof s=="number"||typeof s=="bigint")&&zi(r,""+s);break;case"onScroll":s!=null&&ze("scroll",r);break;case"onScrollEnd":s!=null&&ze("scrollend",r);break;case"onClick":s!=null&&(r.onclick=js);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ey.hasOwnProperty(l))e:{if(l[0]==="o"&&l[1]==="n"&&(m=l.endsWith("Capture"),i=l.slice(2,m?l.length-7:void 0),v=r[tn]||null,v=v!=null?v[l]:null,typeof v=="function"&&r.removeEventListener(i,v,m),typeof s=="function")){typeof v!="function"&&v!==null&&(l in r?r[l]=null:r.hasAttribute(l)&&r.removeAttribute(l)),r.addEventListener(i,s,m);break e}l in r?r[l]=s:s===!0?r.setAttribute(l,""):_u(r,l,s)}}}function Lt(r,i,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ze("error",r),ze("load",r);var s=!1,m=!1,v;for(v in l)if(l.hasOwnProperty(v)){var O=l[v];if(O!=null)switch(v){case"src":s=!0;break;case"srcSet":m=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Ze(r,i,v,O,l,null)}}m&&Ze(r,i,"srcSet",l.srcSet,l,null),s&&Ze(r,i,"src",l.src,l,null);return;case"input":ze("invalid",r);var C=v=O=m=null,_=null,B=null;for(s in l)if(l.hasOwnProperty(s)){var V=l[s];if(V!=null)switch(s){case"name":m=V;break;case"type":O=V;break;case"checked":_=V;break;case"defaultChecked":B=V;break;case"value":v=V;break;case"defaultValue":C=V;break;case"children":case"dangerouslySetInnerHTML":if(V!=null)throw Error(a(137,i));break;default:Ze(r,i,s,V,l,null)}}ly(r,v,C,_,B,O,m,!1),zu(r);return;case"select":ze("invalid",r),s=O=v=null;for(m in l)if(l.hasOwnProperty(m)&&(C=l[m],C!=null))switch(m){case"value":v=C;break;case"defaultValue":O=C;break;case"multiple":s=C;default:Ze(r,i,m,C,l,null)}i=v,l=O,r.multiple=!!s,i!=null?Di(r,!!s,i,!1):l!=null&&Di(r,!!s,l,!0);return;case"textarea":ze("invalid",r),v=m=s=null;for(O in l)if(l.hasOwnProperty(O)&&(C=l[O],C!=null))switch(O){case"value":s=C;break;case"defaultValue":m=C;break;case"children":v=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(a(91));break;default:Ze(r,i,O,C,l,null)}sy(r,s,m,v),zu(r);return;case"option":for(_ in l)if(l.hasOwnProperty(_)&&(s=l[_],s!=null))switch(_){case"selected":r.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Ze(r,i,_,s,l,null)}return;case"dialog":ze("beforetoggle",r),ze("toggle",r),ze("cancel",r),ze("close",r);break;case"iframe":case"object":ze("load",r);break;case"video":case"audio":for(s=0;s<Cl.length;s++)ze(Cl[s],r);break;case"image":ze("error",r),ze("load",r);break;case"details":ze("toggle",r);break;case"embed":case"source":case"link":ze("error",r),ze("load",r);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(B in l)if(l.hasOwnProperty(B)&&(s=l[B],s!=null))switch(B){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Ze(r,i,B,s,l,null)}return;default:if(sd(i)){for(V in l)l.hasOwnProperty(V)&&(s=l[V],s!==void 0&&Kh(r,i,V,s,l,void 0));return}}for(C in l)l.hasOwnProperty(C)&&(s=l[C],s!=null&&Ze(r,i,C,s,l,null))}function V6(r,i,l,s){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var m=null,v=null,O=null,C=null,_=null,B=null,V=null;for(q in l){var J=l[q];if(l.hasOwnProperty(q)&&J!=null)switch(q){case"checked":break;case"value":break;case"defaultValue":_=J;default:s.hasOwnProperty(q)||Ze(r,i,q,null,s,J)}}for(var I in s){var q=s[I];if(J=l[I],s.hasOwnProperty(I)&&(q!=null||J!=null))switch(I){case"type":v=q;break;case"name":m=q;break;case"checked":B=q;break;case"defaultChecked":V=q;break;case"value":O=q;break;case"defaultValue":C=q;break;case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(a(137,i));break;default:q!==J&&Ze(r,i,I,q,s,J)}}ld(r,O,C,_,B,V,v,m);return;case"select":q=O=C=I=null;for(v in l)if(_=l[v],l.hasOwnProperty(v)&&_!=null)switch(v){case"value":break;case"multiple":q=_;default:s.hasOwnProperty(v)||Ze(r,i,v,null,s,_)}for(m in s)if(v=s[m],_=l[m],s.hasOwnProperty(m)&&(v!=null||_!=null))switch(m){case"value":I=v;break;case"defaultValue":C=v;break;case"multiple":O=v;default:v!==_&&Ze(r,i,m,v,s,_)}i=C,l=O,s=q,I!=null?Di(r,!!l,I,!1):!!s!=!!l&&(i!=null?Di(r,!!l,i,!0):Di(r,!!l,l?[]:"",!1));return;case"textarea":q=I=null;for(C in l)if(m=l[C],l.hasOwnProperty(C)&&m!=null&&!s.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:Ze(r,i,C,null,s,m)}for(O in s)if(m=s[O],v=l[O],s.hasOwnProperty(O)&&(m!=null||v!=null))switch(O){case"value":I=m;break;case"defaultValue":q=m;break;case"children":break;case"dangerouslySetInnerHTML":if(m!=null)throw Error(a(91));break;default:m!==v&&Ze(r,i,O,m,s,v)}uy(r,I,q);return;case"option":for(var Ee in l)if(I=l[Ee],l.hasOwnProperty(Ee)&&I!=null&&!s.hasOwnProperty(Ee))switch(Ee){case"selected":r.selected=!1;break;default:Ze(r,i,Ee,null,s,I)}for(_ in s)if(I=s[_],q=l[_],s.hasOwnProperty(_)&&I!==q&&(I!=null||q!=null))switch(_){case"selected":r.selected=I&&typeof I!="function"&&typeof I!="symbol";break;default:Ze(r,i,_,I,s,q)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ye in l)I=l[ye],l.hasOwnProperty(ye)&&I!=null&&!s.hasOwnProperty(ye)&&Ze(r,i,ye,null,s,I);for(B in s)if(I=s[B],q=l[B],s.hasOwnProperty(B)&&I!==q&&(I!=null||q!=null))switch(B){case"children":case"dangerouslySetInnerHTML":if(I!=null)throw Error(a(137,i));break;default:Ze(r,i,B,I,s,q)}return;default:if(sd(i)){for(var Qe in l)I=l[Qe],l.hasOwnProperty(Qe)&&I!==void 0&&!s.hasOwnProperty(Qe)&&Kh(r,i,Qe,void 0,s,I);for(V in s)I=s[V],q=l[V],!s.hasOwnProperty(V)||I===q||I===void 0&&q===void 0||Kh(r,i,V,I,s,q);return}}for(var R in l)I=l[R],l.hasOwnProperty(R)&&I!=null&&!s.hasOwnProperty(R)&&Ze(r,i,R,null,s,I);for(J in s)I=s[J],q=l[J],!s.hasOwnProperty(J)||I===q||I==null&&q==null||Ze(r,i,J,I,s,q)}var Vh=null,Fh=null;function Cs(r){return r.nodeType===9?r:r.ownerDocument}function c1(r){switch(r){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function f1(r,i){if(r===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return r===1&&i==="foreignObject"?0:r}function Zh(r,i){return r==="textarea"||r==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Qh=null;function F6(){var r=window.event;return r&&r.type==="popstate"?r===Qh?!1:(Qh=r,!0):(Qh=null,!1)}var d1=typeof setTimeout=="function"?setTimeout:void 0,Z6=typeof clearTimeout=="function"?clearTimeout:void 0,h1=typeof Promise=="function"?Promise:void 0,Q6=typeof queueMicrotask=="function"?queueMicrotask:typeof h1<"u"?function(r){return h1.resolve(null).then(r).catch(W6)}:d1;function W6(r){setTimeout(function(){throw r})}function Aa(r){return r==="head"}function p1(r,i){var l=i,s=0,m=0;do{var v=l.nextSibling;if(r.removeChild(l),v&&v.nodeType===8)if(l=v.data,l==="/$"){if(0<s&&8>s){l=s;var O=r.ownerDocument;if(l&1&&kl(O.documentElement),l&2&&kl(O.body),l&4)for(l=O.head,kl(l),O=l.firstChild;O;){var C=O.nextSibling,_=O.nodeName;O[Go]||_==="SCRIPT"||_==="STYLE"||_==="LINK"&&O.rel.toLowerCase()==="stylesheet"||l.removeChild(O),O=C}}if(m===0){r.removeChild(v),$l(i);return}m--}else l==="$"||l==="$?"||l==="$!"?m++:s=l.charCodeAt(0)-48;else s=0;l=v}while(l);$l(i)}function Wh(r){var i=r.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var l=i;switch(i=i.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":Wh(l),rd(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}r.removeChild(l)}}function J6(r,i,l,s){for(;r.nodeType===1;){var m=l;if(r.nodeName.toLowerCase()!==i.toLowerCase()){if(!s&&(r.nodeName!=="INPUT"||r.type!=="hidden"))break}else if(s){if(!r[Go])switch(i){case"meta":if(!r.hasAttribute("itemprop"))break;return r;case"link":if(v=r.getAttribute("rel"),v==="stylesheet"&&r.hasAttribute("data-precedence"))break;if(v!==m.rel||r.getAttribute("href")!==(m.href==null||m.href===""?null:m.href)||r.getAttribute("crossorigin")!==(m.crossOrigin==null?null:m.crossOrigin)||r.getAttribute("title")!==(m.title==null?null:m.title))break;return r;case"style":if(r.hasAttribute("data-precedence"))break;return r;case"script":if(v=r.getAttribute("src"),(v!==(m.src==null?null:m.src)||r.getAttribute("type")!==(m.type==null?null:m.type)||r.getAttribute("crossorigin")!==(m.crossOrigin==null?null:m.crossOrigin))&&v&&r.hasAttribute("async")&&!r.hasAttribute("itemprop"))break;return r;default:return r}}else if(i==="input"&&r.type==="hidden"){var v=m.name==null?null:""+m.name;if(m.type==="hidden"&&r.getAttribute("name")===v)return r}else return r;if(r=Zn(r.nextSibling),r===null)break}return null}function ek(r,i,l){if(i==="")return null;for(;r.nodeType!==3;)if((r.nodeType!==1||r.nodeName!=="INPUT"||r.type!=="hidden")&&!l||(r=Zn(r.nextSibling),r===null))return null;return r}function Jh(r){return r.data==="$!"||r.data==="$?"&&r.ownerDocument.readyState==="complete"}function tk(r,i){var l=r.ownerDocument;if(r.data!=="$?"||l.readyState==="complete")i();else{var s=function(){i(),l.removeEventListener("DOMContentLoaded",s)};l.addEventListener("DOMContentLoaded",s),r._reactRetry=s}}function Zn(r){for(;r!=null;r=r.nextSibling){var i=r.nodeType;if(i===1||i===3)break;if(i===8){if(i=r.data,i==="$"||i==="$!"||i==="$?"||i==="F!"||i==="F")break;if(i==="/$")return null}}return r}var ep=null;function m1(r){r=r.previousSibling;for(var i=0;r;){if(r.nodeType===8){var l=r.data;if(l==="$"||l==="$!"||l==="$?"){if(i===0)return r;i--}else l==="/$"&&i++}r=r.previousSibling}return null}function g1(r,i,l){switch(i=Cs(l),r){case"html":if(r=i.documentElement,!r)throw Error(a(452));return r;case"head":if(r=i.head,!r)throw Error(a(453));return r;case"body":if(r=i.body,!r)throw Error(a(454));return r;default:throw Error(a(451))}}function kl(r){for(var i=r.attributes;i.length;)r.removeAttributeNode(i[0]);rd(r)}var Rn=new Map,v1=new Set;function Ms(r){return typeof r.getRootNode=="function"?r.getRootNode():r.nodeType===9?r:r.ownerDocument}var Nr=X.d;X.d={f:nk,r:rk,D:ak,C:ik,L:ok,m:lk,X:sk,S:uk,M:ck};function nk(){var r=Nr.f(),i=xs();return r||i}function rk(r){var i=Ci(r);i!==null&&i.tag===5&&i.type==="form"?Lb(i):Nr.r(r)}var uo=typeof document>"u"?null:document;function y1(r,i,l){var s=uo;if(s&&typeof i=="string"&&i){var m=Mn(i);m='link[rel="'+r+'"][href="'+m+'"]',typeof l=="string"&&(m+='[crossorigin="'+l+'"]'),v1.has(m)||(v1.add(m),r={rel:r,crossOrigin:l,href:i},s.querySelector(m)===null&&(i=s.createElement("link"),Lt(i,"link",r),jt(i),s.head.appendChild(i)))}}function ak(r){Nr.D(r),y1("dns-prefetch",r,null)}function ik(r,i){Nr.C(r,i),y1("preconnect",r,i)}function ok(r,i,l){Nr.L(r,i,l);var s=uo;if(s&&r&&i){var m='link[rel="preload"][as="'+Mn(i)+'"]';i==="image"&&l&&l.imageSrcSet?(m+='[imagesrcset="'+Mn(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(m+='[imagesizes="'+Mn(l.imageSizes)+'"]')):m+='[href="'+Mn(r)+'"]';var v=m;switch(i){case"style":v=so(r);break;case"script":v=co(r)}Rn.has(v)||(r=p({rel:"preload",href:i==="image"&&l&&l.imageSrcSet?void 0:r,as:i},l),Rn.set(v,r),s.querySelector(m)!==null||i==="style"&&s.querySelector(_l(v))||i==="script"&&s.querySelector(Dl(v))||(i=s.createElement("link"),Lt(i,"link",r),jt(i),s.head.appendChild(i)))}}function lk(r,i){Nr.m(r,i);var l=uo;if(l&&r){var s=i&&typeof i.as=="string"?i.as:"script",m='link[rel="modulepreload"][as="'+Mn(s)+'"][href="'+Mn(r)+'"]',v=m;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":v=co(r)}if(!Rn.has(v)&&(r=p({rel:"modulepreload",href:r},i),Rn.set(v,r),l.querySelector(m)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(Dl(v)))return}s=l.createElement("link"),Lt(s,"link",r),jt(s),l.head.appendChild(s)}}}function uk(r,i,l){Nr.S(r,i,l);var s=uo;if(s&&r){var m=Mi(s).hoistableStyles,v=so(r);i=i||"default";var O=m.get(v);if(!O){var C={loading:0,preload:null};if(O=s.querySelector(_l(v)))C.loading=5;else{r=p({rel:"stylesheet",href:r,"data-precedence":i},l),(l=Rn.get(v))&&tp(r,l);var _=O=s.createElement("link");jt(_),Lt(_,"link",r),_._p=new Promise(function(B,V){_.onload=B,_.onerror=V}),_.addEventListener("load",function(){C.loading|=1}),_.addEventListener("error",function(){C.loading|=2}),C.loading|=4,ks(O,i,s)}O={type:"stylesheet",instance:O,count:1,state:C},m.set(v,O)}}}function sk(r,i){Nr.X(r,i);var l=uo;if(l&&r){var s=Mi(l).hoistableScripts,m=co(r),v=s.get(m);v||(v=l.querySelector(Dl(m)),v||(r=p({src:r,async:!0},i),(i=Rn.get(m))&&np(r,i),v=l.createElement("script"),jt(v),Lt(v,"link",r),l.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},s.set(m,v))}}function ck(r,i){Nr.M(r,i);var l=uo;if(l&&r){var s=Mi(l).hoistableScripts,m=co(r),v=s.get(m);v||(v=l.querySelector(Dl(m)),v||(r=p({src:r,async:!0,type:"module"},i),(i=Rn.get(m))&&np(r,i),v=l.createElement("script"),jt(v),Lt(v,"link",r),l.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},s.set(m,v))}}function b1(r,i,l,s){var m=(m=qt.current)?Ms(m):null;if(!m)throw Error(a(446));switch(r){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(i=so(l.href),l=Mi(m).hoistableStyles,s=l.get(i),s||(s={type:"style",instance:null,count:0,state:null},l.set(i,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){r=so(l.href);var v=Mi(m).hoistableStyles,O=v.get(r);if(O||(m=m.ownerDocument||m,O={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},v.set(r,O),(v=m.querySelector(_l(r)))&&!v._p&&(O.instance=v,O.state.loading=5),Rn.has(r)||(l={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},Rn.set(r,l),v||fk(m,r,l,O.state))),i&&s===null)throw Error(a(528,""));return O}if(i&&s!==null)throw Error(a(529,""));return null;case"script":return i=l.async,l=l.src,typeof l=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=co(l),l=Mi(m).hoistableScripts,s=l.get(i),s||(s={type:"script",instance:null,count:0,state:null},l.set(i,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,r))}}function so(r){return'href="'+Mn(r)+'"'}function _l(r){return'link[rel="stylesheet"]['+r+"]"}function x1(r){return p({},r,{"data-precedence":r.precedence,precedence:null})}function fk(r,i,l,s){r.querySelector('link[rel="preload"][as="style"]['+i+"]")?s.loading=1:(i=r.createElement("link"),s.preload=i,i.addEventListener("load",function(){return s.loading|=1}),i.addEventListener("error",function(){return s.loading|=2}),Lt(i,"link",l),jt(i),r.head.appendChild(i))}function co(r){return'[src="'+Mn(r)+'"]'}function Dl(r){return"script[async]"+r}function w1(r,i,l){if(i.count++,i.instance===null)switch(i.type){case"style":var s=r.querySelector('style[data-href~="'+Mn(l.href)+'"]');if(s)return i.instance=s,jt(s),s;var m=p({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return s=(r.ownerDocument||r).createElement("style"),jt(s),Lt(s,"style",m),ks(s,l.precedence,r),i.instance=s;case"stylesheet":m=so(l.href);var v=r.querySelector(_l(m));if(v)return i.state.loading|=4,i.instance=v,jt(v),v;s=x1(l),(m=Rn.get(m))&&tp(s,m),v=(r.ownerDocument||r).createElement("link"),jt(v);var O=v;return O._p=new Promise(function(C,_){O.onload=C,O.onerror=_}),Lt(v,"link",s),i.state.loading|=4,ks(v,l.precedence,r),i.instance=v;case"script":return v=co(l.src),(m=r.querySelector(Dl(v)))?(i.instance=m,jt(m),m):(s=l,(m=Rn.get(v))&&(s=p({},l),np(s,m)),r=r.ownerDocument||r,m=r.createElement("script"),jt(m),Lt(m,"link",s),r.head.appendChild(m),i.instance=m);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(s=i.instance,i.state.loading|=4,ks(s,l.precedence,r));return i.instance}function ks(r,i,l){for(var s=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),m=s.length?s[s.length-1]:null,v=m,O=0;O<s.length;O++){var C=s[O];if(C.dataset.precedence===i)v=C;else if(v!==m)break}v?v.parentNode.insertBefore(r,v.nextSibling):(i=l.nodeType===9?l.head:l,i.insertBefore(r,i.firstChild))}function tp(r,i){r.crossOrigin==null&&(r.crossOrigin=i.crossOrigin),r.referrerPolicy==null&&(r.referrerPolicy=i.referrerPolicy),r.title==null&&(r.title=i.title)}function np(r,i){r.crossOrigin==null&&(r.crossOrigin=i.crossOrigin),r.referrerPolicy==null&&(r.referrerPolicy=i.referrerPolicy),r.integrity==null&&(r.integrity=i.integrity)}var _s=null;function S1(r,i,l){if(_s===null){var s=new Map,m=_s=new Map;m.set(l,s)}else m=_s,s=m.get(l),s||(s=new Map,m.set(l,s));if(s.has(r))return s;for(s.set(r,null),l=l.getElementsByTagName(r),m=0;m<l.length;m++){var v=l[m];if(!(v[Go]||v[Ht]||r==="link"&&v.getAttribute("rel")==="stylesheet")&&v.namespaceURI!=="http://www.w3.org/2000/svg"){var O=v.getAttribute(i)||"";O=r+O;var C=s.get(O);C?C.push(v):s.set(O,[v])}}return s}function E1(r,i,l){r=r.ownerDocument||r,r.head.insertBefore(l,i==="title"?r.querySelector("head > title"):null)}function dk(r,i,l){if(l===1||i.itemProp!=null)return!1;switch(r){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return r=i.disabled,typeof i.precedence=="string"&&r==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function A1(r){return!(r.type==="stylesheet"&&(r.state.loading&3)===0)}var zl=null;function hk(){}function pk(r,i,l){if(zl===null)throw Error(a(475));var s=zl;if(i.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var m=so(l.href),v=r.querySelector(_l(m));if(v){r=v._p,r!==null&&typeof r=="object"&&typeof r.then=="function"&&(s.count++,s=Ds.bind(s),r.then(s,s)),i.state.loading|=4,i.instance=v,jt(v);return}v=r.ownerDocument||r,l=x1(l),(m=Rn.get(m))&&tp(l,m),v=v.createElement("link"),jt(v);var O=v;O._p=new Promise(function(C,_){O.onload=C,O.onerror=_}),Lt(v,"link",l),i.instance=v}s.stylesheets===null&&(s.stylesheets=new Map),s.stylesheets.set(i,r),(r=i.state.preload)&&(i.state.loading&3)===0&&(s.count++,i=Ds.bind(s),r.addEventListener("load",i),r.addEventListener("error",i))}}function mk(){if(zl===null)throw Error(a(475));var r=zl;return r.stylesheets&&r.count===0&&rp(r,r.stylesheets),0<r.count?function(i){var l=setTimeout(function(){if(r.stylesheets&&rp(r,r.stylesheets),r.unsuspend){var s=r.unsuspend;r.unsuspend=null,s()}},6e4);return r.unsuspend=i,function(){r.unsuspend=null,clearTimeout(l)}}:null}function Ds(){if(this.count--,this.count===0){if(this.stylesheets)rp(this,this.stylesheets);else if(this.unsuspend){var r=this.unsuspend;this.unsuspend=null,r()}}}var zs=null;function rp(r,i){r.stylesheets=null,r.unsuspend!==null&&(r.count++,zs=new Map,i.forEach(gk,r),zs=null,Ds.call(r))}function gk(r,i){if(!(i.state.loading&4)){var l=zs.get(r);if(l)var s=l.get(null);else{l=new Map,zs.set(r,l);for(var m=r.querySelectorAll("link[data-precedence],style[data-precedence]"),v=0;v<m.length;v++){var O=m[v];(O.nodeName==="LINK"||O.getAttribute("media")!=="not all")&&(l.set(O.dataset.precedence,O),s=O)}s&&l.set(null,s)}m=i.instance,O=m.getAttribute("data-precedence"),v=l.get(O)||s,v===s&&l.set(null,m),l.set(O,m),this.count++,s=Ds.bind(this),m.addEventListener("load",s),m.addEventListener("error",s),v?v.parentNode.insertBefore(m,v.nextSibling):(r=r.nodeType===9?r.head:r,r.insertBefore(m,r.firstChild)),i.state.loading|=4}}var Pl={$$typeof:k,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function vk(r,i,l,s,m,v,O,C){this.tag=1,this.containerInfo=r,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Jf(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Jf(0),this.hiddenUpdates=Jf(null),this.identifierPrefix=s,this.onUncaughtError=m,this.onCaughtError=v,this.onRecoverableError=O,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=C,this.incompleteTransitions=new Map}function O1(r,i,l,s,m,v,O,C,_,B,V,J){return r=new vk(r,i,l,O,C,_,B,J),i=1,v===!0&&(i|=24),v=dn(3,null,null,i),r.current=v,v.stateNode=r,i=$d(),i.refCount++,r.pooledCache=i,i.refCount++,v.memoizedState={element:s,isDehydrated:l,cache:i},qd(v),r}function T1(r){return r?(r=Ii,r):Ii}function j1(r,i,l,s,m,v){m=T1(m),s.context===null?s.context=m:s.pendingContext=m,s=fa(i),s.payload={element:l},v=v===void 0?null:v,v!==null&&(s.callback=v),l=da(r,s,i),l!==null&&(vn(l,r,i),cl(l,r,i))}function C1(r,i){if(r=r.memoizedState,r!==null&&r.dehydrated!==null){var l=r.retryLane;r.retryLane=l!==0&&l<i?l:i}}function ap(r,i){C1(r,i),(r=r.alternate)&&C1(r,i)}function M1(r){if(r.tag===13){var i=Bi(r,67108864);i!==null&&vn(i,r,67108864),ap(r,67108864)}}var Ps=!0;function yk(r,i,l,s){var m=L.T;L.T=null;var v=X.p;try{X.p=2,ip(r,i,l,s)}finally{X.p=v,L.T=m}}function bk(r,i,l,s){var m=L.T;L.T=null;var v=X.p;try{X.p=8,ip(r,i,l,s)}finally{X.p=v,L.T=m}}function ip(r,i,l,s){if(Ps){var m=op(s);if(m===null)Xh(r,i,s,Ns,l),_1(r,s);else if(wk(m,r,i,l,s))s.stopPropagation();else if(_1(r,s),i&4&&-1<xk.indexOf(r)){for(;m!==null;){var v=Ci(m);if(v!==null)switch(v.tag){case 3:if(v=v.stateNode,v.current.memoizedState.isDehydrated){var O=Kn(v.pendingLanes);if(O!==0){var C=v;for(C.pendingLanes|=2,C.entangledLanes|=2;O;){var _=1<<31-ct(O);C.entanglements[1]|=_,O&=~_}cr(v),(Xe&6)===0&&(ys=re()+500,jl(0))}}break;case 13:C=Bi(v,2),C!==null&&vn(C,v,2),xs(),ap(v,2)}if(v=op(s),v===null&&Xh(r,i,s,Ns,l),v===m)break;m=v}m!==null&&s.stopPropagation()}else Xh(r,i,s,null,l)}}function op(r){return r=fd(r),lp(r)}var Ns=null;function lp(r){if(Ns=null,r=ji(r),r!==null){var i=u(r);if(i===null)r=null;else{var l=i.tag;if(l===13){if(r=c(i),r!==null)return r;r=null}else if(l===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;r=null}else i!==r&&(r=null)}}return Ns=r,null}function k1(r){switch(r){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ie()){case Oe:return 2;case he:return 8;case de:case Pe:return 32;case He:return 268435456;default:return 32}default:return 32}}var up=!1,Oa=null,Ta=null,ja=null,Nl=new Map,Rl=new Map,Ca=[],xk="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function _1(r,i){switch(r){case"focusin":case"focusout":Oa=null;break;case"dragenter":case"dragleave":Ta=null;break;case"mouseover":case"mouseout":ja=null;break;case"pointerover":case"pointerout":Nl.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Rl.delete(i.pointerId)}}function Ll(r,i,l,s,m,v){return r===null||r.nativeEvent!==v?(r={blockedOn:i,domEventName:l,eventSystemFlags:s,nativeEvent:v,targetContainers:[m]},i!==null&&(i=Ci(i),i!==null&&M1(i)),r):(r.eventSystemFlags|=s,i=r.targetContainers,m!==null&&i.indexOf(m)===-1&&i.push(m),r)}function wk(r,i,l,s,m){switch(i){case"focusin":return Oa=Ll(Oa,r,i,l,s,m),!0;case"dragenter":return Ta=Ll(Ta,r,i,l,s,m),!0;case"mouseover":return ja=Ll(ja,r,i,l,s,m),!0;case"pointerover":var v=m.pointerId;return Nl.set(v,Ll(Nl.get(v)||null,r,i,l,s,m)),!0;case"gotpointercapture":return v=m.pointerId,Rl.set(v,Ll(Rl.get(v)||null,r,i,l,s,m)),!0}return!1}function D1(r){var i=ji(r.target);if(i!==null){var l=u(i);if(l!==null){if(i=l.tag,i===13){if(i=c(l),i!==null){r.blockedOn=i,pM(r.priority,function(){if(l.tag===13){var s=gn();s=ed(s);var m=Bi(l,s);m!==null&&vn(m,l,s),ap(l,s)}});return}}else if(i===3&&l.stateNode.current.memoizedState.isDehydrated){r.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}r.blockedOn=null}function Rs(r){if(r.blockedOn!==null)return!1;for(var i=r.targetContainers;0<i.length;){var l=op(r.nativeEvent);if(l===null){l=r.nativeEvent;var s=new l.constructor(l.type,l);cd=s,l.target.dispatchEvent(s),cd=null}else return i=Ci(l),i!==null&&M1(i),r.blockedOn=l,!1;i.shift()}return!0}function z1(r,i,l){Rs(r)&&l.delete(i)}function Sk(){up=!1,Oa!==null&&Rs(Oa)&&(Oa=null),Ta!==null&&Rs(Ta)&&(Ta=null),ja!==null&&Rs(ja)&&(ja=null),Nl.forEach(z1),Rl.forEach(z1)}function Ls(r,i){r.blockedOn===i&&(r.blockedOn=null,up||(up=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Sk)))}var $s=null;function P1(r){$s!==r&&($s=r,e.unstable_scheduleCallback(e.unstable_NormalPriority,function(){$s===r&&($s=null);for(var i=0;i<r.length;i+=3){var l=r[i],s=r[i+1],m=r[i+2];if(typeof s!="function"){if(lp(s||l)===null)continue;break}var v=Ci(l);v!==null&&(r.splice(i,3),i-=3,lh(v,{pending:!0,data:m,method:l.method,action:s},s,m))}}))}function $l(r){function i(_){return Ls(_,r)}Oa!==null&&Ls(Oa,r),Ta!==null&&Ls(Ta,r),ja!==null&&Ls(ja,r),Nl.forEach(i),Rl.forEach(i);for(var l=0;l<Ca.length;l++){var s=Ca[l];s.blockedOn===r&&(s.blockedOn=null)}for(;0<Ca.length&&(l=Ca[0],l.blockedOn===null);)D1(l),l.blockedOn===null&&Ca.shift();if(l=(r.ownerDocument||r).$$reactFormReplay,l!=null)for(s=0;s<l.length;s+=3){var m=l[s],v=l[s+1],O=m[tn]||null;if(typeof v=="function")O||P1(l);else if(O){var C=null;if(v&&v.hasAttribute("formAction")){if(m=v,O=v[tn]||null)C=O.formAction;else if(lp(m)!==null)continue}else C=O.action;typeof C=="function"?l[s+1]=C:(l.splice(s,3),s-=3),P1(l)}}}function sp(r){this._internalRoot=r}Us.prototype.render=sp.prototype.render=function(r){var i=this._internalRoot;if(i===null)throw Error(a(409));var l=i.current,s=gn();j1(l,s,r,i,null,null)},Us.prototype.unmount=sp.prototype.unmount=function(){var r=this._internalRoot;if(r!==null){this._internalRoot=null;var i=r.containerInfo;j1(r.current,2,null,r,null,null),xs(),i[Ti]=null}};function Us(r){this._internalRoot=r}Us.prototype.unstable_scheduleHydration=function(r){if(r){var i=Q0();r={blockedOn:null,target:r,priority:i};for(var l=0;l<Ca.length&&i!==0&&i<Ca[l].priority;l++);Ca.splice(l,0,r),l===0&&D1(r)}};var N1=t.version;if(N1!=="19.1.1")throw Error(a(527,N1,"19.1.1"));X.findDOMNode=function(r){var i=r._reactInternals;if(i===void 0)throw typeof r.render=="function"?Error(a(188)):(r=Object.keys(r).join(","),Error(a(268,r)));return r=d(i),r=r!==null?h(r):null,r=r===null?null:r.stateNode,r};var Ek={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:L,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Bs=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Bs.isDisabled&&Bs.supportsFiber)try{xe=Bs.inject(Ek),_e=Bs}catch{}}return Il.createRoot=function(r,i){if(!o(r))throw Error(a(299));var l=!1,s="",m=Qb,v=Wb,O=Jb,C=null;return i!=null&&(i.unstable_strictMode===!0&&(l=!0),i.identifierPrefix!==void 0&&(s=i.identifierPrefix),i.onUncaughtError!==void 0&&(m=i.onUncaughtError),i.onCaughtError!==void 0&&(v=i.onCaughtError),i.onRecoverableError!==void 0&&(O=i.onRecoverableError),i.unstable_transitionCallbacks!==void 0&&(C=i.unstable_transitionCallbacks)),i=O1(r,1,!1,null,null,l,s,m,v,O,C,null),r[Ti]=i.current,Gh(r),new sp(i)},Il.hydrateRoot=function(r,i,l){if(!o(r))throw Error(a(299));var s=!1,m="",v=Qb,O=Wb,C=Jb,_=null,B=null;return l!=null&&(l.unstable_strictMode===!0&&(s=!0),l.identifierPrefix!==void 0&&(m=l.identifierPrefix),l.onUncaughtError!==void 0&&(v=l.onUncaughtError),l.onCaughtError!==void 0&&(O=l.onCaughtError),l.onRecoverableError!==void 0&&(C=l.onRecoverableError),l.unstable_transitionCallbacks!==void 0&&(_=l.unstable_transitionCallbacks),l.formState!==void 0&&(B=l.formState)),i=O1(r,1,!0,i,l??null,s,m,v,O,C,_,B),i.context=T1(null),l=i.current,s=gn(),s=ed(s),m=fa(s),m.callback=null,da(l,m,s),l=s,i.current.lanes=l,Yo(i,l),cr(i),r[Ti]=i.current,Gh(r),new Us(i)},Il.version="19.1.1",Il}var V1;function e3(){if(V1)return pp.exports;V1=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch{}}return e(),pp.exports=Jk(),pp.exports}var t3=e3();/**
 * react-router v7.9.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var F1="popstate";function n3(e={}){function t(a,o){let{pathname:u,search:c,hash:f}=a.location;return ag("",{pathname:u,search:c,hash:f},o.state&&o.state.usr||null,o.state&&o.state.key||"default")}function n(a,o){return typeof o=="string"?o:au(o)}return a3(t,n,null,e)}function lt(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function rr(e,t){if(!e)try{throw new Error(t)}catch{}}function r3(){return Math.random().toString(36).substring(2,10)}function Z1(e,t){return{usr:e.state,key:e.key,idx:t}}function ag(e,t,n=null,a){return{pathname:typeof e=="string"?e:e.pathname,search:"",hash:"",...typeof t=="string"?ko(t):t,state:n,key:t&&t.key||a||r3()}}function au({pathname:e="/",search:t="",hash:n=""}){return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),n&&n!=="#"&&(e+=n.charAt(0)==="#"?n:"#"+n),e}function ko(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let a=e.indexOf("?");a>=0&&(t.search=e.substring(a),e=e.substring(0,a)),e&&(t.pathname=e)}return t}function a3(e,t,n,a={}){let{window:o=document.defaultView,v5Compat:u=!1}=a,c=o.history,f="POP",d=null,h=p();h==null&&(h=0,c.replaceState({...c.state,idx:h},""));function p(){return(c.state||{idx:null}).idx}function g(){f="POP";let w=p(),j=w==null?null:w-h;h=w,d&&d({action:f,location:E.location,delta:j})}function y(w,j){f="PUSH";let M=ag(E.location,w,j);h=p()+1;let k=Z1(M,h),N=E.createHref(M);try{c.pushState(k,"",N)}catch(D){if(D instanceof DOMException&&D.name==="DataCloneError")throw D;o.location.assign(N)}u&&d&&d({action:f,location:E.location,delta:1})}function b(w,j){f="REPLACE";let M=ag(E.location,w,j);h=p();let k=Z1(M,h),N=E.createHref(M);c.replaceState(k,"",N),u&&d&&d({action:f,location:E.location,delta:0})}function A(w){return i3(w)}let E={get action(){return f},get location(){return e(o,c)},listen(w){if(d)throw new Error("A history only accepts one active listener");return o.addEventListener(F1,g),d=w,()=>{o.removeEventListener(F1,g),d=null}},createHref(w){return t(o,w)},createURL:A,encodeLocation(w){let j=A(w);return{pathname:j.pathname,search:j.search,hash:j.hash}},push:y,replace:b,go(w){return c.go(w)}};return E}function i3(e,t=!1){let n="http://localhost";typeof window<"u"&&(n=window.location.origin!=="null"?window.location.origin:window.location.href),lt(n,"No window.location.(origin|href) available to create URL");let a=typeof e=="string"?e:au(e);return a=a.replace(/ $/,"%20"),!t&&a.startsWith("//")&&(a=n+a),new URL(a,n)}function iA(e,t,n="/"){return o3(e,t,n,!1)}function o3(e,t,n,a){let o=typeof t=="string"?ko(t):t,u=Kr(o.pathname||"/",n);if(u==null)return null;let c=oA(e);l3(c);let f=null;for(let d=0;f==null&&d<c.length;++d){let h=y3(u);f=g3(c[d],h,a)}return f}function oA(e,t=[],n=[],a="",o=!1){let u=(c,f,d=o,h)=>{let p={relativePath:h===void 0?c.path||"":h,caseSensitive:c.caseSensitive===!0,childrenIndex:f,route:c};if(p.relativePath.startsWith("/")){if(!p.relativePath.startsWith(a)&&d)return;lt(p.relativePath.startsWith(a),`Absolute route path "${p.relativePath}" nested under path "${a}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),p.relativePath=p.relativePath.slice(a.length)}let g=Hr([a,p.relativePath]),y=n.concat(p);c.children&&c.children.length>0&&(lt(c.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${g}".`),oA(c.children,t,y,g,d)),!(c.path==null&&!c.index)&&t.push({path:g,score:p3(g,c.index),routesMeta:y})};return e.forEach((c,f)=>{if(c.path===""||!c.path?.includes("?"))u(c,f);else for(let d of lA(c.path))u(c,f,!0,d)}),t}function lA(e){let t=e.split("/");if(t.length===0)return[];let[n,...a]=t,o=n.endsWith("?"),u=n.replace(/\?$/,"");if(a.length===0)return o?[u,""]:[u];let c=lA(a.join("/")),f=[];return f.push(...c.map(d=>d===""?u:[u,d].join("/"))),o&&f.push(...c),f.map(d=>e.startsWith("/")&&d===""?"/":d)}function l3(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:m3(t.routesMeta.map(a=>a.childrenIndex),n.routesMeta.map(a=>a.childrenIndex)))}var u3=/^:[\w-]+$/,s3=3,c3=2,f3=1,d3=10,h3=-2,Q1=e=>e==="*";function p3(e,t){let n=e.split("/"),a=n.length;return n.some(Q1)&&(a+=h3),t&&(a+=c3),n.filter(o=>!Q1(o)).reduce((o,u)=>o+(u3.test(u)?s3:u===""?f3:d3),a)}function m3(e,t){return e.length===t.length&&e.slice(0,-1).every((a,o)=>a===t[o])?e[e.length-1]-t[t.length-1]:0}function g3(e,t,n=!1){let{routesMeta:a}=e,o={},u="/",c=[];for(let f=0;f<a.length;++f){let d=a[f],h=f===a.length-1,p=u==="/"?t:t.slice(u.length)||"/",g=Mc({path:d.relativePath,caseSensitive:d.caseSensitive,end:h},p),y=d.route;if(!g&&h&&n&&!a[a.length-1].route.index&&(g=Mc({path:d.relativePath,caseSensitive:d.caseSensitive,end:!1},p)),!g)return null;Object.assign(o,g.params),c.push({params:o,pathname:Hr([u,g.pathname]),pathnameBase:S3(Hr([u,g.pathnameBase])),route:y}),g.pathnameBase!=="/"&&(u=Hr([u,g.pathnameBase]))}return c}function Mc(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,a]=v3(e.path,e.caseSensitive,e.end),o=t.match(n);if(!o)return null;let u=o[0],c=u.replace(/(.)\/+$/,"$1"),f=o.slice(1);return{params:a.reduce((h,{paramName:p,isOptional:g},y)=>{if(p==="*"){let A=f[y]||"";c=u.slice(0,u.length-A.length).replace(/(.)\/+$/,"$1")}const b=f[y];return g&&!b?h[p]=void 0:h[p]=(b||"").replace(/%2F/g,"/"),h},{}),pathname:u,pathnameBase:c,pattern:e}}function v3(e,t=!1,n=!0){rr(e==="*"||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let a=[],o="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(c,f,d)=>(a.push({paramName:f,isOptional:d!=null}),d?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return e.endsWith("*")?(a.push({paramName:"*"}),o+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?o+="\\/*$":e!==""&&e!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,t?void 0:"i"),a]}function y3(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return rr(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Kr(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,a=e.charAt(n);return a&&a!=="/"?null:e.slice(n)||"/"}function b3(e,t="/"){let{pathname:n,search:a="",hash:o=""}=typeof e=="string"?ko(e):e;return{pathname:n?n.startsWith("/")?n:x3(n,t):t,search:E3(a),hash:A3(o)}}function x3(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(o=>{o===".."?n.length>1&&n.pop():o!=="."&&n.push(o)}),n.length>1?n.join("/"):"/"}function vp(e,t,n,a){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(a)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function w3(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function rv(e){let t=w3(e);return t.map((n,a)=>a===t.length-1?n.pathname:n.pathnameBase)}function av(e,t,n,a=!1){let o;typeof e=="string"?o=ko(e):(o={...e},lt(!o.pathname||!o.pathname.includes("?"),vp("?","pathname","search",o)),lt(!o.pathname||!o.pathname.includes("#"),vp("#","pathname","hash",o)),lt(!o.search||!o.search.includes("#"),vp("#","search","hash",o)));let u=e===""||o.pathname==="",c=u?"/":o.pathname,f;if(c==null)f=n;else{let g=t.length-1;if(!a&&c.startsWith("..")){let y=c.split("/");for(;y[0]==="..";)y.shift(),g-=1;o.pathname=y.join("/")}f=g>=0?t[g]:"/"}let d=b3(o,f),h=c&&c!=="/"&&c.endsWith("/"),p=(u||c===".")&&n.endsWith("/");return!d.pathname.endsWith("/")&&(h||p)&&(d.pathname+="/"),d}var Hr=e=>e.join("/").replace(/\/\/+/g,"/"),S3=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),E3=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,A3=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function O3(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}var uA=["POST","PUT","PATCH","DELETE"];new Set(uA);var T3=["GET",...uA];new Set(T3);var _o=x.createContext(null);_o.displayName="DataRouter";var gf=x.createContext(null);gf.displayName="DataRouterState";x.createContext(!1);var sA=x.createContext({isTransitioning:!1});sA.displayName="ViewTransition";var j3=x.createContext(new Map);j3.displayName="Fetchers";var C3=x.createContext(null);C3.displayName="Await";var ir=x.createContext(null);ir.displayName="Navigation";var gu=x.createContext(null);gu.displayName="Location";var br=x.createContext({outlet:null,matches:[],isDataRoute:!1});br.displayName="Route";var iv=x.createContext(null);iv.displayName="RouteError";function M3(e,{relative:t}={}){lt(Do(),"useHref() may be used only in the context of a <Router> component.");let{basename:n,navigator:a}=x.useContext(ir),{hash:o,pathname:u,search:c}=vu(e,{relative:t}),f=u;return n!=="/"&&(f=u==="/"?n:Hr([n,u])),a.createHref({pathname:f,search:c,hash:o})}function Do(){return x.useContext(gu)!=null}function La(){return lt(Do(),"useLocation() may be used only in the context of a <Router> component."),x.useContext(gu).location}var cA="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function fA(e){x.useContext(ir).static||x.useLayoutEffect(e)}function dA(){let{isDataRoute:e}=x.useContext(br);return e?q3():k3()}function k3(){lt(Do(),"useNavigate() may be used only in the context of a <Router> component.");let e=x.useContext(_o),{basename:t,navigator:n}=x.useContext(ir),{matches:a}=x.useContext(br),{pathname:o}=La(),u=JSON.stringify(rv(a)),c=x.useRef(!1);return fA(()=>{c.current=!0}),x.useCallback((d,h={})=>{if(rr(c.current,cA),!c.current)return;if(typeof d=="number"){n.go(d);return}let p=av(d,JSON.parse(u),o,h.relative==="path");e==null&&t!=="/"&&(p.pathname=p.pathname==="/"?t:Hr([t,p.pathname])),(h.replace?n.replace:n.push)(p,h.state,h)},[t,n,u,o,e])}x.createContext(null);function vu(e,{relative:t}={}){let{matches:n}=x.useContext(br),{pathname:a}=La(),o=JSON.stringify(rv(n));return x.useMemo(()=>av(e,JSON.parse(o),a,t==="path"),[e,o,a,t])}function _3(e,t){return hA(e,t)}function hA(e,t,n,a,o){lt(Do(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=x.useContext(ir),{matches:c}=x.useContext(br),f=c[c.length-1],d=f?f.params:{},h=f?f.pathname:"/",p=f?f.pathnameBase:"/",g=f&&f.route;{let M=g&&g.path||"";pA(h,!g||M.endsWith("*")||M.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${h}" (under <Route path="${M}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${M}"> to <Route path="${M==="/"?"*":`${M}/*`}">.`)}let y=La(),b;if(t){let M=typeof t=="string"?ko(t):t;lt(p==="/"||M.pathname?.startsWith(p),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${p}" but pathname "${M.pathname}" was given in the \`location\` prop.`),b=M}else b=y;let A=b.pathname||"/",E=A;if(p!=="/"){let M=p.replace(/^\//,"").split("/");E="/"+A.replace(/^\//,"").split("/").slice(M.length).join("/")}let w=iA(e,{pathname:E});rr(g||w!=null,`No routes matched location "${b.pathname}${b.search}${b.hash}" `),rr(w==null||w[w.length-1].route.element!==void 0||w[w.length-1].route.Component!==void 0||w[w.length-1].route.lazy!==void 0,`Matched leaf route at location "${b.pathname}${b.search}${b.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let j=R3(w&&w.map(M=>Object.assign({},M,{params:Object.assign({},d,M.params),pathname:Hr([p,u.encodeLocation?u.encodeLocation(M.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathname]),pathnameBase:M.pathnameBase==="/"?p:Hr([p,u.encodeLocation?u.encodeLocation(M.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathnameBase])})),c,n,a,o);return t&&j?x.createElement(gu.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...b},navigationType:"POP"}},j):j}function D3(){let e=I3(),t=O3(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,a="rgba(200,200,200, 0.5)",o={padding:"0.5rem",backgroundColor:a},u={padding:"2px 4px",backgroundColor:a},c=null;return c=x.createElement(x.Fragment,null,x.createElement("p",null,"💿 Hey developer 👋"),x.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",x.createElement("code",{style:u},"ErrorBoundary")," or"," ",x.createElement("code",{style:u},"errorElement")," prop on your route.")),x.createElement(x.Fragment,null,x.createElement("h2",null,"Unexpected Application Error!"),x.createElement("h3",{style:{fontStyle:"italic"}},t),n?x.createElement("pre",{style:o},n):null,c)}var z3=x.createElement(D3,null),P3=class extends x.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.unstable_onError&&this.props.unstable_onError(e,t)}render(){return this.state.error!==void 0?x.createElement(br.Provider,{value:this.props.routeContext},x.createElement(iv.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function N3({routeContext:e,match:t,children:n}){let a=x.useContext(_o);return a&&a.static&&a.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=t.route.id),x.createElement(br.Provider,{value:e},n)}function R3(e,t=[],n=null,a=null,o=null){if(e==null){if(!n)return null;if(n.errors)e=n.matches;else if(t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let u=e,c=n?.errors;if(c!=null){let h=u.findIndex(p=>p.route.id&&c?.[p.route.id]!==void 0);lt(h>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(c).join(",")}`),u=u.slice(0,Math.min(u.length,h+1))}let f=!1,d=-1;if(n)for(let h=0;h<u.length;h++){let p=u[h];if((p.route.HydrateFallback||p.route.hydrateFallbackElement)&&(d=h),p.route.id){let{loaderData:g,errors:y}=n,b=p.route.loader&&!g.hasOwnProperty(p.route.id)&&(!y||y[p.route.id]===void 0);if(p.route.lazy||b){f=!0,d>=0?u=u.slice(0,d+1):u=[u[0]];break}}}return u.reduceRight((h,p,g)=>{let y,b=!1,A=null,E=null;n&&(y=c&&p.route.id?c[p.route.id]:void 0,A=p.route.errorElement||z3,f&&(d<0&&g===0?(pA("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),b=!0,E=null):d===g&&(b=!0,E=p.route.hydrateFallbackElement||null)));let w=t.concat(u.slice(0,g+1)),j=()=>{let M;return y?M=A:b?M=E:p.route.Component?M=x.createElement(p.route.Component,null):p.route.element?M=p.route.element:M=h,x.createElement(N3,{match:p,routeContext:{outlet:h,matches:w,isDataRoute:n!=null},children:M})};return n&&(p.route.ErrorBoundary||p.route.errorElement||g===0)?x.createElement(P3,{location:n.location,revalidation:n.revalidation,component:A,error:y,children:j(),routeContext:{outlet:null,matches:w,isDataRoute:!0},unstable_onError:a}):j()},null)}function ov(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function L3(e){let t=x.useContext(_o);return lt(t,ov(e)),t}function $3(e){let t=x.useContext(gf);return lt(t,ov(e)),t}function U3(e){let t=x.useContext(br);return lt(t,ov(e)),t}function lv(e){let t=U3(e),n=t.matches[t.matches.length-1];return lt(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function B3(){return lv("useRouteId")}function I3(){let e=x.useContext(iv),t=$3("useRouteError"),n=lv("useRouteError");return e!==void 0?e:t.errors?.[n]}function q3(){let{router:e}=L3("useNavigate"),t=lv("useNavigate"),n=x.useRef(!1);return fA(()=>{n.current=!0}),x.useCallback(async(o,u={})=>{rr(n.current,cA),n.current&&(typeof o=="number"?e.navigate(o):await e.navigate(o,{fromRouteId:t,...u}))},[e,t])}var W1={};function pA(e,t,n){!t&&!W1[e]&&(W1[e]=!0,rr(!1,n))}x.memo(H3);function H3({routes:e,future:t,state:n,unstable_onError:a}){return hA(e,void 0,n,a,t)}function Y3({to:e,replace:t,state:n,relative:a}){lt(Do(),"<Navigate> may be used only in the context of a <Router> component.");let{static:o}=x.useContext(ir);rr(!o,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:u}=x.useContext(br),{pathname:c}=La(),f=dA(),d=av(e,rv(u),c,a==="path"),h=JSON.stringify(d);return x.useEffect(()=>{f(JSON.parse(h),{replace:t,state:n,relative:a})},[f,h,a,t,n]),null}function ig(e){lt(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function G3({basename:e="/",children:t=null,location:n,navigationType:a="POP",navigator:o,static:u=!1}){lt(!Do(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let c=e.replace(/^\/*/,"/"),f=x.useMemo(()=>({basename:c,navigator:o,static:u,future:{}}),[c,o,u]);typeof n=="string"&&(n=ko(n));let{pathname:d="/",search:h="",hash:p="",state:g=null,key:y="default"}=n,b=x.useMemo(()=>{let A=Kr(d,c);return A==null?null:{location:{pathname:A,search:h,hash:p,state:g,key:y},navigationType:a}},[c,d,h,p,g,y,a]);return rr(b!=null,`<Router basename="${c}"> is not able to match the URL "${d}${h}${p}" because it does not start with the basename, so the <Router> won't render anything.`),b==null?null:x.createElement(ir.Provider,{value:f},x.createElement(gu.Provider,{children:t,value:b}))}function X3({children:e,location:t}){return _3(og(e),t)}function og(e,t=[]){let n=[];return x.Children.forEach(e,(a,o)=>{if(!x.isValidElement(a))return;let u=[...t,o];if(a.type===x.Fragment){n.push.apply(n,og(a.props.children,u));return}lt(a.type===ig,`[${typeof a.type=="string"?a.type:a.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),lt(!a.props.index||!a.props.children,"An index route cannot have child routes.");let c={id:a.props.id||u.join("-"),caseSensitive:a.props.caseSensitive,element:a.props.element,Component:a.props.Component,index:a.props.index,path:a.props.path,middleware:a.props.middleware,loader:a.props.loader,action:a.props.action,hydrateFallbackElement:a.props.hydrateFallbackElement,HydrateFallback:a.props.HydrateFallback,errorElement:a.props.errorElement,ErrorBoundary:a.props.ErrorBoundary,hasErrorBoundary:a.props.hasErrorBoundary===!0||a.props.ErrorBoundary!=null||a.props.errorElement!=null,shouldRevalidate:a.props.shouldRevalidate,handle:a.props.handle,lazy:a.props.lazy};a.props.children&&(c.children=og(a.props.children,u)),n.push(c)}),n}var Sc="get",Ec="application/x-www-form-urlencoded";function vf(e){return e!=null&&typeof e.tagName=="string"}function K3(e){return vf(e)&&e.tagName.toLowerCase()==="button"}function V3(e){return vf(e)&&e.tagName.toLowerCase()==="form"}function F3(e){return vf(e)&&e.tagName.toLowerCase()==="input"}function Z3(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Q3(e,t){return e.button===0&&(!t||t==="_self")&&!Z3(e)}var Gs=null;function W3(){if(Gs===null)try{new FormData(document.createElement("form"),0),Gs=!1}catch{Gs=!0}return Gs}var J3=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function yp(e){return e!=null&&!J3.has(e)?(rr(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Ec}"`),null):e}function e4(e,t){let n,a,o,u,c;if(V3(e)){let f=e.getAttribute("action");a=f?Kr(f,t):null,n=e.getAttribute("method")||Sc,o=yp(e.getAttribute("enctype"))||Ec,u=new FormData(e)}else if(K3(e)||F3(e)&&(e.type==="submit"||e.type==="image")){let f=e.form;if(f==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let d=e.getAttribute("formaction")||f.getAttribute("action");if(a=d?Kr(d,t):null,n=e.getAttribute("formmethod")||f.getAttribute("method")||Sc,o=yp(e.getAttribute("formenctype"))||yp(f.getAttribute("enctype"))||Ec,u=new FormData(f,e),!W3()){let{name:h,type:p,value:g}=e;if(p==="image"){let y=h?`${h}.`:"";u.append(`${y}x`,"0"),u.append(`${y}y`,"0")}else h&&u.append(h,g)}}else{if(vf(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');n=Sc,a=null,o=Ec,c=e}return u&&o==="text/plain"&&(c=u,u=void 0),{action:a,method:n.toLowerCase(),encType:o,formData:u,body:c}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function uv(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function t4(e,t,n){let a=typeof e=="string"?new URL(e,typeof window>"u"?"server://singlefetch/":window.location.origin):e;return a.pathname==="/"?a.pathname=`_root.${n}`:t&&Kr(a.pathname,t)==="/"?a.pathname=`${t.replace(/\/$/,"")}/_root.${n}`:a.pathname=`${a.pathname.replace(/\/$/,"")}.${n}`,a}async function n4(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch{return window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function r4(e){return e==null?!1:e.href==null?e.rel==="preload"&&typeof e.imageSrcSet=="string"&&typeof e.imageSizes=="string":typeof e.rel=="string"&&typeof e.href=="string"}async function a4(e,t,n){let a=await Promise.all(e.map(async o=>{let u=t.routes[o.route.id];if(u){let c=await n4(u,n);return c.links?c.links():[]}return[]}));return u4(a.flat(1).filter(r4).filter(o=>o.rel==="stylesheet"||o.rel==="preload").map(o=>o.rel==="stylesheet"?{...o,rel:"prefetch",as:"style"}:{...o,rel:"prefetch"}))}function J1(e,t,n,a,o,u){let c=(d,h)=>n[h]?d.route.id!==n[h].route.id:!0,f=(d,h)=>n[h].pathname!==d.pathname||n[h].route.path?.endsWith("*")&&n[h].params["*"]!==d.params["*"];return u==="assets"?t.filter((d,h)=>c(d,h)||f(d,h)):u==="data"?t.filter((d,h)=>{let p=a.routes[d.route.id];if(!p||!p.hasLoader)return!1;if(c(d,h)||f(d,h))return!0;if(d.route.shouldRevalidate){let g=d.route.shouldRevalidate({currentUrl:new URL(o.pathname+o.search+o.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:d.params,defaultShouldRevalidate:!0});if(typeof g=="boolean")return g}return!0}):[]}function i4(e,t,{includeHydrateFallback:n}={}){return o4(e.map(a=>{let o=t.routes[a.route.id];if(!o)return[];let u=[o.module];return o.clientActionModule&&(u=u.concat(o.clientActionModule)),o.clientLoaderModule&&(u=u.concat(o.clientLoaderModule)),n&&o.hydrateFallbackModule&&(u=u.concat(o.hydrateFallbackModule)),o.imports&&(u=u.concat(o.imports)),u}).flat(1))}function o4(e){return[...new Set(e)]}function l4(e){let t={},n=Object.keys(e).sort();for(let a of n)t[a]=e[a];return t}function u4(e,t){let n=new Set;return new Set(t),e.reduce((a,o)=>{let u=JSON.stringify(l4(o));return n.has(u)||(n.add(u),a.push({key:u,link:o})),a},[])}function mA(){let e=x.useContext(_o);return uv(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}function s4(){let e=x.useContext(gf);return uv(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}var sv=x.createContext(void 0);sv.displayName="FrameworkContext";function gA(){let e=x.useContext(sv);return uv(e,"You must render this element inside a <HydratedRouter> element"),e}function c4(e,t){let n=x.useContext(sv),[a,o]=x.useState(!1),[u,c]=x.useState(!1),{onFocus:f,onBlur:d,onMouseEnter:h,onMouseLeave:p,onTouchStart:g}=t,y=x.useRef(null);x.useEffect(()=>{if(e==="render"&&c(!0),e==="viewport"){let E=j=>{j.forEach(M=>{c(M.isIntersecting)})},w=new IntersectionObserver(E,{threshold:.5});return y.current&&w.observe(y.current),()=>{w.disconnect()}}},[e]),x.useEffect(()=>{if(a){let E=setTimeout(()=>{c(!0)},100);return()=>{clearTimeout(E)}}},[a]);let b=()=>{o(!0)},A=()=>{o(!1),c(!1)};return n?e!=="intent"?[u,y,{}]:[u,y,{onFocus:ql(f,b),onBlur:ql(d,A),onMouseEnter:ql(h,b),onMouseLeave:ql(p,A),onTouchStart:ql(g,b)}]:[!1,y,{}]}function ql(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function f4({page:e,...t}){let{router:n}=mA(),a=x.useMemo(()=>iA(n.routes,e,n.basename),[n.routes,e,n.basename]);return a?x.createElement(h4,{page:e,matches:a,...t}):null}function d4(e){let{manifest:t,routeModules:n}=gA(),[a,o]=x.useState([]);return x.useEffect(()=>{let u=!1;return a4(e,t,n).then(c=>{u||o(c)}),()=>{u=!0}},[e,t,n]),a}function h4({page:e,matches:t,...n}){let a=La(),{manifest:o,routeModules:u}=gA(),{basename:c}=mA(),{loaderData:f,matches:d}=s4(),h=x.useMemo(()=>J1(e,t,d,o,a,"data"),[e,t,d,o,a]),p=x.useMemo(()=>J1(e,t,d,o,a,"assets"),[e,t,d,o,a]),g=x.useMemo(()=>{if(e===a.pathname+a.search+a.hash)return[];let A=new Set,E=!1;if(t.forEach(j=>{let M=o.routes[j.route.id];!M||!M.hasLoader||(!h.some(k=>k.route.id===j.route.id)&&j.route.id in f&&u[j.route.id]?.shouldRevalidate||M.hasClientLoader?E=!0:A.add(j.route.id))}),A.size===0)return[];let w=t4(e,c,"data");return E&&A.size>0&&w.searchParams.set("_routes",t.filter(j=>A.has(j.route.id)).map(j=>j.route.id).join(",")),[w.pathname+w.search]},[c,f,a,o,h,t,e,u]),y=x.useMemo(()=>i4(p,o),[p,o]),b=d4(p);return x.createElement(x.Fragment,null,g.map(A=>x.createElement("link",{key:A,rel:"prefetch",as:"fetch",href:A,...n})),y.map(A=>x.createElement("link",{key:A,rel:"modulepreload",href:A,...n})),b.map(({key:A,link:E})=>x.createElement("link",{key:A,nonce:n.nonce,...E})))}function p4(...e){return t=>{e.forEach(n=>{typeof n=="function"?n(t):n!=null&&(n.current=t)})}}var vA=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{vA&&(window.__reactRouterVersion="7.9.4")}catch{}function m4({basename:e,children:t,window:n}){let a=x.useRef();a.current==null&&(a.current=n3({window:n,v5Compat:!0}));let o=a.current,[u,c]=x.useState({action:o.action,location:o.location}),f=x.useCallback(d=>{x.startTransition(()=>c(d))},[c]);return x.useLayoutEffect(()=>o.listen(f),[o,f]),x.createElement(G3,{basename:e,children:t,location:u.location,navigationType:u.action,navigator:o})}var yA=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,bA=x.forwardRef(function({onClick:t,discover:n="render",prefetch:a="none",relative:o,reloadDocument:u,replace:c,state:f,target:d,to:h,preventScrollReset:p,viewTransition:g,...y},b){let{basename:A}=x.useContext(ir),E=typeof h=="string"&&yA.test(h),w,j=!1;if(typeof h=="string"&&E&&(w=h,vA))try{let W=new URL(window.location.href),le=h.startsWith("//")?new URL(W.protocol+h):new URL(h),te=Kr(le.pathname,A);le.origin===W.origin&&te!=null?h=te+le.search+le.hash:j=!0}catch{rr(!1,`<Link to="${h}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let M=M3(h,{relative:o}),[k,N,D]=c4(a,y),$=b4(h,{replace:c,state:f,target:d,preventScrollReset:p,relative:o,viewTransition:g});function Y(W){t&&t(W),W.defaultPrevented||$(W)}let F=x.createElement("a",{...y,...D,href:w||M,onClick:j||u?t:Y,ref:p4(b,N),target:d,"data-discover":!E&&n==="render"?"true":void 0});return k&&!E?x.createElement(x.Fragment,null,F,x.createElement(f4,{page:M})):F});bA.displayName="Link";var g4=x.forwardRef(function({"aria-current":t="page",caseSensitive:n=!1,className:a="",end:o=!1,style:u,to:c,viewTransition:f,children:d,...h},p){let g=vu(c,{relative:h.relative}),y=La(),b=x.useContext(gf),{navigator:A,basename:E}=x.useContext(ir),w=b!=null&&A4(g)&&f===!0,j=A.encodeLocation?A.encodeLocation(g).pathname:g.pathname,M=y.pathname,k=b&&b.navigation&&b.navigation.location?b.navigation.location.pathname:null;n||(M=M.toLowerCase(),k=k?k.toLowerCase():null,j=j.toLowerCase()),k&&E&&(k=Kr(k,E)||k);const N=j!=="/"&&j.endsWith("/")?j.length-1:j.length;let D=M===j||!o&&M.startsWith(j)&&M.charAt(N)==="/",$=k!=null&&(k===j||!o&&k.startsWith(j)&&k.charAt(j.length)==="/"),Y={isActive:D,isPending:$,isTransitioning:w},F=D?t:void 0,W;typeof a=="function"?W=a(Y):W=[a,D?"active":null,$?"pending":null,w?"transitioning":null].filter(Boolean).join(" ");let le=typeof u=="function"?u(Y):u;return x.createElement(bA,{...h,"aria-current":F,className:W,ref:p,style:le,to:c,viewTransition:f},typeof d=="function"?d(Y):d)});g4.displayName="NavLink";var v4=x.forwardRef(({discover:e="render",fetcherKey:t,navigate:n,reloadDocument:a,replace:o,state:u,method:c=Sc,action:f,onSubmit:d,relative:h,preventScrollReset:p,viewTransition:g,...y},b)=>{let A=S4(),E=E4(f,{relative:h}),w=c.toLowerCase()==="get"?"get":"post",j=typeof f=="string"&&yA.test(f),M=k=>{if(d&&d(k),k.defaultPrevented)return;k.preventDefault();let N=k.nativeEvent.submitter,D=N?.getAttribute("formmethod")||c;A(N||k.currentTarget,{fetcherKey:t,method:D,navigate:n,replace:o,state:u,relative:h,preventScrollReset:p,viewTransition:g})};return x.createElement("form",{ref:b,method:w,action:E,onSubmit:a?d:M,...y,"data-discover":!j&&e==="render"?"true":void 0})});v4.displayName="Form";function y4(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function xA(e){let t=x.useContext(_o);return lt(t,y4(e)),t}function b4(e,{target:t,replace:n,state:a,preventScrollReset:o,relative:u,viewTransition:c}={}){let f=dA(),d=La(),h=vu(e,{relative:u});return x.useCallback(p=>{if(Q3(p,t)){p.preventDefault();let g=n!==void 0?n:au(d)===au(h);f(e,{replace:g,state:a,preventScrollReset:o,relative:u,viewTransition:c})}},[d,f,h,n,a,t,e,o,u,c])}var x4=0,w4=()=>`__${String(++x4)}__`;function S4(){let{router:e}=xA("useSubmit"),{basename:t}=x.useContext(ir),n=B3();return x.useCallback(async(a,o={})=>{let{action:u,method:c,encType:f,formData:d,body:h}=e4(a,t);if(o.navigate===!1){let p=o.fetcherKey||w4();await e.fetch(p,n,o.action||u,{preventScrollReset:o.preventScrollReset,formData:d,body:h,formMethod:o.method||c,formEncType:o.encType||f,flushSync:o.flushSync})}else await e.navigate(o.action||u,{preventScrollReset:o.preventScrollReset,formData:d,body:h,formMethod:o.method||c,formEncType:o.encType||f,replace:o.replace,state:o.state,fromRouteId:n,flushSync:o.flushSync,viewTransition:o.viewTransition})},[e,t,n])}function E4(e,{relative:t}={}){let{basename:n}=x.useContext(ir),a=x.useContext(br);lt(a,"useFormAction must be used inside a RouteContext");let[o]=a.matches.slice(-1),u={...vu(e||".",{relative:t})},c=La();if(e==null){u.search=c.search;let f=new URLSearchParams(u.search),d=f.getAll("index");if(d.some(p=>p==="")){f.delete("index"),d.filter(g=>g).forEach(g=>f.append("index",g));let p=f.toString();u.search=p?`?${p}`:""}}return(!e||e===".")&&o.route.index&&(u.search=u.search?u.search.replace(/^\?/,"?index&"):"?index"),n!=="/"&&(u.pathname=u.pathname==="/"?n:Hr([n,u.pathname])),au(u)}function A4(e,{relative:t}={}){let n=x.useContext(sA);lt(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:a}=xA("useViewTransitionState"),o=vu(e,{relative:t});if(!n.isTransitioning)return!1;let u=Kr(n.currentLocation.pathname,a)||n.currentLocation.pathname,c=Kr(n.nextLocation.pathname,a)||n.nextLocation.pathname;return Mc(o.pathname,c)!=null||Mc(o.pathname,u)!=null}var O4=nA();const T4=T.div`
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
`,j4=T.svg`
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
`,C4=T.circle`
  stroke: ${e=>e.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${e=>e.$isX?"#ff0000":"#ff6b6b"};
  opacity: 0.9;
`,M4=T.text`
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
`,k4=T.circle`
  fill: none;
  stroke: ${wo.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`,_4=({size:e,arrows:t,onTargetClick:n,width:a=300,height:o=300,showNumbers:u=!0,expansionFactor:c=1.5,"data-testid":f})=>{const d=tu[e],h=a*c,p=o*c,g=h/2,y=p/2,b=a/d.totalDiameter,A=w=>{const j=w.currentTarget,M=j.getScreenCTM();if(!M)return;const k=j.createSVGPoint();k.x=w.clientX,k.y=w.clientY;const{x:N,y:D}=k.matrixTransform(M.inverse());!Number.isFinite(N)||!Number.isFinite(D)||N<0||D<0||N>h||D>p||n(N,D)},E=[...d.rings].sort((w,j)=>j.outerRadius-w.outerRadius);return S.jsx(T4,{"data-testid":f,children:S.jsxs(j4,{width:h,height:p,viewBox:`0 0 ${h} ${p}`,onClick:A,children:[S.jsx("circle",{cx:g,cy:y,r:d.totalDiameter/2*b,fill:"#ffffff"}),E.map(w=>S.jsx("g",{children:S.jsx("circle",{cx:g,cy:y,r:w.outerRadius*b,fill:w.color,stroke:wo.RING_LINE,strokeWidth:w.ring%2===1?2:1})},w.ring)),S.jsx(k4,{cx:g,cy:y,r:d.xRingRadius*b}),u&&d.rings.map(w=>{const j=(w.innerRadius+w.outerRadius)/2*b,M=w.color===wo.WHITE?"#000000":"#ffffff",k=14;return S.jsxs("g",{children:[S.jsx(Hl,{x:g,y:y-j,fontSize:k,fill:M,children:w.score}),S.jsx(Hl,{x:g,y:y+j,fontSize:k,fill:M,children:w.score}),S.jsx(Hl,{x:g-j,y,fontSize:k,fill:M,children:w.score}),S.jsx(Hl,{x:g+j,y,fontSize:k,fill:M,children:w.score})]},`text-${w.ring}`)}),S.jsx(Hl,{x:g,y,fontSize:12,fill:"#000000",fontWeight:"bold",children:"X"}),t.map(w=>{const j=ng(w.x,w.y,a,o,e),M=j.x+(h-a)/2,k=j.y+(p-o)/2;return S.jsxs("g",{"data-arrow":"true",children:[S.jsx(C4,{cx:M,cy:k,r:6,$isX:w.isX,"data-arrow":"true"}),S.jsx(M4,{x:M,y:k,children:w.isX?"X":w.score})]},w.id)})]})})},D4=T.div`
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
`,z4=T.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  text-align: center;
`,P4=T.div`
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
`,N4=({session:e})=>S.jsxs(D4,{children:[S.jsx(z4,{children:"Session Statistics"}),S.jsxs(P4,{children:[S.jsxs(fo,{children:[S.jsx(ho,{children:"Total Score"}),S.jsx(po,{$color:"#1f2937","data-testid":"current-score",children:e.totalScore})]}),S.jsxs(fo,{children:[S.jsx(ho,{children:"Average"}),S.jsx(po,{$color:"#10b981",children:e.average.toFixed(1)})]}),S.jsxs(fo,{children:[S.jsx(ho,{children:"X-Count"}),S.jsx(po,{$color:"#ef4444",children:e.xCount})]}),S.jsxs(fo,{children:[S.jsx(ho,{children:"10-Count"}),S.jsx(po,{$color:"#3b82f6",children:e.tenCount})]}),S.jsxs(fo,{children:[S.jsx(ho,{children:"Arrows"}),S.jsx(po,{children:e.arrowCount})]}),S.jsxs(fo,{children:[S.jsx(ho,{children:"Ends"}),S.jsx(po,{children:e.ends.length})]})]})]}),R4=rA.bowType,L4=rg.find(e=>e.label==="18m")||rg[1],$4=rA.targetSize,bp={defaultBowType:R4,defaultDistance:L4,defaultTargetSize:$4},U4=mf.displayName.minLength,vo=mf.displayName.maxLength,B4=mf.displayName.pattern,Xs={displayName:mf.displayName.messages},wA=x.createContext(void 0);function cv(){const e=x.useContext(wA);if(e===void 0)throw new Error("useAppInit must be used within AppInitializationProvider");return e}function ew(e){const t={};if(e.displayName!==void 0){const n=e.displayName.trim();n.length>0?n.length<U4?t.displayName=Xs.displayName.tooShort:n.length>vo?t.displayName=Xs.displayName.tooLong:B4.test(n)||(t.displayName=Xs.displayName.invalid):e.displayName.length>vo&&(t.displayName=Xs.displayName.tooLong)}return t}function yf(){const{profile:e,isLoading:t,refreshProfile:n}=cv(),[a,o]=x.useState({}),u=x.useCallback(d=>ew({displayName:d}).displayName||null,[]),c=x.useCallback(async d=>{const h=ew(d);if(o(h),Object.keys(h).length>0)return!1;try{const p={displayName:d.displayName.trim(),defaultBowType:d.defaultBowType,defaultDistance:d.defaultDistance,defaultTargetSize:d.defaultTargetSize};return await dr.createOrUpdateProfile(p),await n(),o({}),setTimeout(async()=>{try{const g=await dr.getProfile();if(g){const y={...g,createdAt:g.createdAt||Date.now(),updatedAt:g.updatedAt||Date.now()};window.dispatchEvent(new CustomEvent("profileUpdated",{detail:{profile:y}}))}}catch{}},100),!0}catch{return!1}},[n]),f=x.useCallback(async()=>{try{o({})}catch{}},[]);return{profile:e,isLoading:t,validationErrors:a,hasProfile:e!==null,saveProfile:c,validateDisplayName:u,clearProfile:f}}function bf(){const{profile:e}=yf();return{defaultBowType:e?.defaultBowType||bp.defaultBowType,defaultDistance:e?.defaultDistance||bp.defaultDistance,defaultTargetSize:e?.defaultTargetSize||bp.defaultTargetSize,profileUpdatedAt:e?.updatedAt||0}}function Rr(e){return`/archery/${e.replace(/^\//,"")}`}const tw={compound:{type:"compound",displayName:"Compound",iconPath:Rr("/images/bow/ic_bow_compound_black_24dp.svg"),isCompetitionBow:!0},recurve:{type:"recurve",displayName:"Recurve",iconPath:Rr("/images/bow/ic_bow_recurve_black_24dp.svg"),isCompetitionBow:!0},barebow:{type:"barebow",displayName:"Barebow",iconPath:Rr("/images/bow/ic_bow_bare_black_24dp.svg"),isCompetitionBow:!0},longbow:{type:"longbow",displayName:"Longbow",iconPath:Rr("/images/bow/ic_bow_long_black_24dp.svg"),isCompetitionBow:!1},horse:{type:"horse",displayName:"Horse",iconPath:Rr("/images/bow/ic_bow_horse_black_24dp.svg"),isCompetitionBow:!1},yumi:{type:"yumi",displayName:"Yumi",iconPath:Rr("/images/bow/ic_bow_yumi_black_24dp.svg"),isCompetitionBow:!1}};function fv(e,t){const{defaultBowType:n}=bf(),[a,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const h=p=>{const g=p.detail.profile;o(g.defaultBowType)};return window.addEventListener("profileUpdated",h),()=>window.removeEventListener("profileUpdated",h)},[]);const u=e?.arrows&&e.arrows.length>0&&e.bowType?e.bowType:a,c=Object.values(tw),f=x.useCallback(h=>{o(h),t?.(h)},[t]),d=tw[u];return{selectedBowType:u,selectedBowTypeConfig:d,availableBowTypes:c,selectBowType:f}}const nw=T.div`
  width: ${e=>e.$size}px;
  height: ${e=>e.$size}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,I4=T.img`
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
`,q4=T.div`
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
`,dv=({iconPath:e,alt:t,size:n=24,className:a})=>{const[o,u]=x.useState("loading"),c=()=>{u("loaded")},f=()=>{u("error")},d=t.charAt(0).toUpperCase();return o==="error"?S.jsx(nw,{$size:n,className:a,children:S.jsx(q4,{$size:n,title:t,children:d})}):S.jsx(nw,{$size:n,className:a,children:S.jsx(I4,{src:e,alt:t,$size:n,className:o,onLoad:c,onError:f})})},H4=T.div`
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
`,Y4=T.div`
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
`,G4=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,X4=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,K4=T.div`
  padding: 20px 24px 24px;
`,V4=T.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,F4=T.button`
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
`,Z4=T.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,Q4=T.button`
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
`,SA=({isOpen:e,selectedBowType:t,availableBowTypes:n,onSelect:a,onClose:o})=>{const u=x.useRef(null),c=x.useRef({});x.useEffect(()=>{if(!e)return;const h=g=>{g.key==="Escape"&&o()},p=g=>{u.current&&!u.current.contains(g.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",p),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",p)}},[e,o]),x.useEffect(()=>{if(e){const h=c.current[t];h?h.focus():u.current?.querySelector("button[data-bow-type]")?.focus()}},[e,t]);const f=h=>{a(h),o()},d=h=>{const p=h.target;if(!p.closest('[role="radio"]'))return;const g=p.getAttribute("data-bow-type"),y=n.findIndex(E=>E.type===g);if(y===-1)return;const b=window.innerWidth<=768?2:3;let A=-1;switch(h.key){case"Enter":case" ":h.preventDefault(),f(g);return;case"ArrowRight":h.preventDefault(),A=(y+1)%n.length;break;case"ArrowLeft":h.preventDefault(),A=(y-1+n.length)%n.length;break;case"ArrowDown":h.preventDefault(),A=y+b,A>=n.length&&(A=A%b,A>=n.length&&(A=n.length-1));break;case"ArrowUp":h.preventDefault(),A=y-b,A<0&&(A=Math.floor((n.length-1)/b)*b+y%b,A>=n.length&&(A=n.length-1));break;default:return}if(A!==-1){const E=n[A].type;c.current[E]?.focus()}};return e?S.jsx(H4,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"bow-type-modal-title",children:S.jsxs(Y4,{ref:u,children:[S.jsxs(G4,{children:[S.jsx(X4,{id:"bow-type-modal-title",children:"Select Bow Type"}),S.jsx(Q4,{onClick:o,"aria-label":"Close bow type selector",title:"Close",children:"×"})]}),S.jsx(K4,{children:S.jsx(V4,{role:"radiogroup","aria-labelledby":"bow-type-modal-title",onKeyDown:d,children:n.map(h=>S.jsxs(F4,{ref:p=>{c.current[h.type]=p},$isSelected:t===h.type,onClick:()=>f(h.type),"data-bow-type":h.type,role:"radio","aria-checked":t===h.type,"aria-label":`Select ${h.displayName} bow`,title:`Select ${h.displayName} bow`,children:[S.jsx(dv,{iconPath:h.iconPath,alt:`${h.displayName} bow icon`,size:32}),S.jsx(Z4,{children:h.displayName})]},h.type))})})]})}):null},W4=T.button`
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
`,J4=T.div`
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
`,e_=T.div`
  position: relative;
  display: flex;
  align-items: center;
`,t_=x.memo(({className:e,"data-testid":t})=>{const{selectedBowType:n,selectedBowTypeConfig:a,availableBowTypes:o,selectBowType:u}=fv(),[c,f]=x.useState(!1),d=()=>{f(!0)},h=()=>{f(!1)},p=g=>{u(g)};return S.jsxs(e_,{className:e,"data-testid":t,children:[S.jsxs(W4,{onClick:d,"aria-label":`Current bow type: ${a.displayName}. Click to change bow type.`,title:`Current: ${a.displayName} bow`,"data-testid":"bow-type-selector-button",children:[S.jsx(dv,{iconPath:a.iconPath,alt:`${a.displayName} bow`,size:28}),S.jsx("span",{style:{position:"absolute",left:"-9999px"},children:a.displayName}),S.jsx(J4,{"aria-hidden":"true"})]}),S.jsx(SA,{isOpen:c,selectedBowType:n,availableBowTypes:o,onSelect:p,onClose:h})]})}),rw={"40cm":{size:"40cm",displayName:"40cm",description:"Indoor target (small)",diameter:tu["40cm"].totalDiameter},"80cm":{size:"80cm",displayName:"80cm",description:"Indoor target (large)",diameter:tu["80cm"].totalDiameter},"122cm":{size:"122cm",displayName:"122cm",description:"Outdoor target",diameter:tu["122cm"].totalDiameter}};function EA(e,t){const{defaultTargetSize:n}=bf(),[a,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const h=p=>{const g=p.detail.profile;o(g.defaultTargetSize)};return window.addEventListener("profileUpdated",h),()=>window.removeEventListener("profileUpdated",h)},[]);const u=e?.targetSize??a,c=Object.values(rw),f=x.useCallback(h=>{o(h),t?.(h)},[t]),d=rw[u];return{selectedTargetSize:u,selectedTargetConfig:d,availableTargetSizes:c,selectTargetSize:f}}const n_=T.div`
  width: ${e=>e.$iconSize}px;
  height: ${e=>e.$iconSize}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,r_=T.div`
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
`,hv=({size:e,iconSize:t=24,className:n})=>S.jsx(n_,{$iconSize:t,className:n,children:S.jsx(r_,{$iconSize:t,$targetSize:e})}),a_=T.div`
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
`,i_=T.div`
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
`,o_=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,l_=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,u_=T.div`
  padding: 20px 24px 24px;
`,s_=T.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
`,c_=T.button`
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
`,f_=T.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`,d_=T.span`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
`,h_=T.span`
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.2;
`,p_=T.button`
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
`,AA=({isOpen:e,selectedTargetSize:t,availableTargetSizes:n,onSelect:a,onClose:o})=>{const u=x.useRef(null),c=x.useRef({});x.useEffect(()=>{if(!e)return;const h=g=>{g.key==="Escape"&&o()},p=g=>{u.current&&!u.current.contains(g.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",p),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",p)}},[e,o]),x.useEffect(()=>{if(e){const h=c.current[t];h?h.focus():u.current?.querySelector("button[data-target-size]")?.focus()}},[e,t]);const f=h=>{a(h),o()},d=h=>{const p=h.target;if(!p.closest('[role="radio"]'))return;const g=p.getAttribute("data-target-size"),y=n.findIndex(A=>A.size===g);if(y===-1)return;let b=-1;switch(h.key){case"Enter":case" ":h.preventDefault(),f(g);return;case"ArrowDown":h.preventDefault(),b=(y+1)%n.length;break;case"ArrowUp":h.preventDefault(),b=(y-1+n.length)%n.length;break;default:return}if(b!==-1){const A=n[b].size;c.current[A]?.focus()}};return e?S.jsx(a_,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"target-size-modal-title",children:S.jsxs(i_,{ref:u,children:[S.jsxs(o_,{children:[S.jsx(l_,{id:"target-size-modal-title",children:"Select Target Size"}),S.jsx(p_,{onClick:o,"aria-label":"Close target size selector",title:"Close",children:"×"})]}),S.jsx(u_,{children:S.jsx(s_,{role:"radiogroup","aria-labelledby":"target-size-modal-title",onKeyDown:d,children:n.map(h=>S.jsxs(c_,{ref:p=>{c.current[h.size]=p},$isSelected:t===h.size,onClick:()=>f(h.size),"data-target-size":h.size,"data-testid":`target-size-option-${h.size}`,role:"radio","aria-checked":t===h.size,"aria-label":`Select ${h.displayName} target size. ${h.description}.`,title:`Select ${h.displayName} target size`,children:[S.jsx(hv,{size:h.size,iconSize:40}),S.jsxs(f_,{children:[S.jsx(d_,{children:h.displayName}),S.jsx(h_,{children:h.description})]})]},h.size))})})]})}):null},m_=T.button`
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
`,g_=T.div`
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
`,v_=T.div`
  position: relative;
  display: flex;
  align-items: center;
`,y_=x.memo(({currentEnd:e,onSelect:t,className:n,"data-testid":a})=>{const{selectedTargetSize:o,selectedTargetConfig:u,availableTargetSizes:c,selectTargetSize:f}=EA(e,t),[d,h]=x.useState(!1),p=()=>{h(!0)},g=()=>{h(!1)},y=b=>{f(b)};return S.jsxs(v_,{className:n,"data-testid":a,children:[S.jsxs(m_,{onClick:p,role:"button","aria-haspopup":"dialog","aria-label":`Current target size: ${u.displayName}. Click to change target size.`,title:`Current: ${u.displayName} target`,"data-testid":"target-size-selector-button",children:[S.jsx(hv,{size:o,iconSize:28}),S.jsx("span",{style:{position:"absolute",left:"-9999px"},children:u.displayName}),S.jsx(g_,{"aria-hidden":"true"})]}),S.jsx(AA,{isOpen:d,selectedTargetSize:o,availableTargetSizes:c,onSelect:y,onClose:g})]})});function OA(){const{profilePictureUrl:e,profilePictureMetadata:t,isLoading:n,refreshProfilePicture:a}=cv(),[o,u]=x.useState(null),[c,f]=x.useState(null),d=x.useCallback(async b=>{try{if(b.size>5*1024*1024)throw new Error("File size too large. Maximum size is 5MB.");if(!["image/jpeg","image/png","image/webp"].includes(b.type))throw new Error("Only JPEG, PNG, and WebP images are allowed.");try{return await dr.uploadProfilePicture(b),await a(),c&&URL.revokeObjectURL(c),u(null),f(null),!0}catch(E){const w=E;if(w.message?.includes("profile")||w.status===404){const j=URL.createObjectURL(b);return u(b),f(j),!0}else throw E}}catch{return!1}},[c,a]),h=x.useCallback(async()=>{try{return await dr.deleteProfilePicture(),await a(),!0}catch{return!1}},[a]),p=x.useCallback(async()=>{if(!o)return!1;try{return await dr.uploadProfilePicture(o),c&&URL.revokeObjectURL(c),u(null),f(null),await a(),!0}catch{return!1}},[o,c,a]),g=x.useCallback(()=>{c&&URL.revokeObjectURL(c),u(null),f(null)},[c]),y=c||e;return{profilePictureUrl:y,metadata:t,isLoading:n,hasProfilePicture:y!==null,hasTemporaryImage:o!==null,uploadProfilePicture:d,deleteProfilePicture:h,saveTemporaryImage:p,clearTemporaryImage:g}}const So=new Map;async function lg(e,t){try{const n=So.get(e);if(n)return n;const a=await fetch(e,{headers:{"X-Session-Token":t}});if(!a.ok)return null;const o=await a.blob(),u=URL.createObjectURL(o);return So.set(e,u),u}catch{return null}}function TA(e){return So.get(e)}function ug(e,t){So.set(e,t)}function b_(){So.forEach(e=>URL.revokeObjectURL(e)),So.clear()}const EX=Object.freeze(Object.defineProperty({__proto__:null,cacheBlobUrl:ug,clearBlobUrlCache:b_,getCachedBlobUrl:TA,preloadImageToCache:lg},Symbol.toStringTag,{value:"Module"})),x_=T.img`
  /* Inherit all styling from parent */
`,pv=T.div`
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
`,w_=T(pv)`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
`,S_=T(pv)`
  background: #fef2f2;
  border: 2px dashed #fca5a5;
  color: #dc2626;
`,mv=({src:e,alt:t,className:n,onError:a,sessionToken:o})=>{const[u,c]=x.useState(null),[f,d]=x.useState(!1),[h,p]=x.useState(!0),g=x.useRef(null),y=x.useRef("");return x.useEffect(()=>{if(!e){p(!1);return}const b=TA(e);if(b){c(b),d(!1),p(!1),y.current=e;return}return p(!0),d(!1),y.current=e,g.current&&g.current.abort(),g.current=new AbortController,(async()=>{try{const E=o||await za();if(!E)throw new Error("No session token available");const w=await fetch(e,{headers:{"X-Session-Token":E},signal:g.current?.signal});if(!w.ok)throw new Error(`HTTP ${w.status}`);const j=await w.blob(),M=URL.createObjectURL(j);ug(e,M),c(M),d(!1),p(!1)}catch(E){if(E instanceof Error&&E.name==="AbortError")return;try{const w=await fetch(e,{signal:g.current?.signal});if(!w.ok)throw new Error(`HTTP ${w.status}`);const j=await w.blob(),M=URL.createObjectURL(j);ug(e,M),c(M),d(!1),p(!1)}catch(w){if(w instanceof Error&&w.name==="AbortError")return;za().then(j=>{}),d(!0),p(!1),a?.()}}})(),()=>{g.current&&g.current.abort()}},[e,o,a]),h?S.jsx(w_,{className:n,children:"Loading image..."}):f?S.jsx(S_,{className:n,children:"Failed to load image"}):u?S.jsx(x_,{src:u,alt:t,className:n}):S.jsx(pv,{className:n,children:"No image available"})},E_=T.button`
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
`,A_=T.img`
  width: 20px;
  height: 20px;
  object-fit: contain;

  @media (max-width: 768px) {
    width: 18px;
    height: 18px;
  }
`,O_=T.span`
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 1;
  color: #1e40af; /* Matching the hasProfile color */

  @media (max-width: 768px) {
    font-size: 14px;
  }
`,T_=T(mv)`
  width: 100%;
  height: 100%;
  border-radius: 6px; /* Match button border radius minus 2px */
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
`,j_=T.svg`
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
`,C_=x.memo(Xr.forwardRef(({onClick:e,className:t,"data-testid":n},a)=>{const{profile:o}=yf(),{profilePictureUrl:u,hasProfilePicture:c}=OA(),[f,d]=x.useState(null),[h,p]=x.useState(!1);x.useEffect(()=>{const E=w=>{d(w.detail.profile)};return window.addEventListener("profileUpdated",E),()=>window.removeEventListener("profileUpdated",E)},[]),x.useEffect(()=>{p(!1)},[u]);const g=f||o,y=g!==null,b=E=>{const w=E.split(" ").filter(Boolean);return w.length===0?"":w.length===1?w[0][0].toUpperCase():(w[0][0]+w[w.length-1][0]).toUpperCase()},A=()=>c&&u&&!h?S.jsx(T_,{src:u,alt:"Profile Picture",onError:()=>{p(!0)}}):y&&g?.displayName?S.jsx(O_,{children:b(g.displayName)}):S.jsx(A_,{src:Rr("/images/silhouette.png"),alt:"Profile Silhouette"});return S.jsxs(E_,{ref:a,$hasProfile:y||c,onClick:e,className:t,"data-testid":n,"aria-label":y?"Edit profile":"Create profile",title:y?"Edit profile":"Create profile",children:[A(),S.jsx(j_,{$hasProfile:y||c,viewBox:"0 0 24 24",role:"img","aria-hidden":"true",children:S.jsx("path",{d:"M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"})})]})}));function gv(e,t){const{defaultDistance:n}=bf(),[a,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const d=h=>{const p=h.detail.profile;o(p.defaultDistance)};return window.addEventListener("profileUpdated",d),()=>window.removeEventListener("profileUpdated",d)},[]);const u=e?.arrows&&e.arrows.length>0&&e.distance?e.distance:a,c=rg,f=x.useCallback(d=>{o(d),t?.(d)},[t]);return{selectedDistance:u,availableDistances:c,selectDistance:f}}const M_=T.div`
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
`,k_=T.div`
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
`,__=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,D_=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,z_=T.div`
  padding: 20px 24px 24px;
`,P_=T.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,N_=T.button`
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
`,R_=T.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,L_=T.button`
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
`,jA=({isOpen:e,selectedDistance:t,availableDistances:n,onSelect:a,onClose:o})=>{const u=x.useRef(null),c=x.useRef({});x.useEffect(()=>{if(!e)return;const h=g=>{g.key==="Escape"&&o()},p=g=>{u.current&&!u.current.contains(g.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",p),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",p)}},[e,o]),x.useEffect(()=>{if(e){const h=c.current[t.label];h&&h.focus()}},[e,t]);const f=h=>{a(h),o()},d=h=>{const p=h.target;if(!p.closest('[role="radio"]'))return;const g=p.getAttribute("data-distance"),y=n.findIndex(E=>E.label===g);if(y===-1)return;let b=-1;const A=window.innerWidth<=768?2:3;switch(h.key){case"Enter":case" ":h.preventDefault(),f(n[y]);return;case"ArrowRight":h.preventDefault(),b=(y+1)%n.length;break;case"ArrowLeft":h.preventDefault(),b=(y-1+n.length)%n.length;break;case"ArrowDown":h.preventDefault(),b=y+A,b>=n.length&&(b=b%A,b>=n.length&&(b=n.length-1));break;case"ArrowUp":h.preventDefault(),b=y-A,b<0&&(b=Math.floor((n.length-1)/A)*A+y%A,b>=n.length&&(b=n.length-1));break;default:return}if(b!==-1){const E=n[b];c.current[E.label]?.focus()}};return e?S.jsx(M_,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"distance-modal-title",children:S.jsxs(k_,{ref:u,children:[S.jsxs(__,{children:[S.jsx(D_,{id:"distance-modal-title",children:"Select Distance"}),S.jsx(L_,{onClick:o,"aria-label":"Close distance selector",title:"Close",children:"×"})]}),S.jsx(z_,{children:S.jsx(P_,{role:"radiogroup","aria-labelledby":"distance-modal-title",onKeyDown:d,children:n.map(h=>S.jsx(N_,{ref:p=>{c.current[h.label]=p},$isSelected:t.label===h.label,onClick:()=>f(h),"data-distance":h.label,role:"radio","aria-checked":t.label===h.label,"aria-label":`Select ${h.label}`,title:`Select ${h.label}`,children:S.jsx(R_,{children:h.label})},h.label))})})]})}):null},$_=T.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`,U_=T.div`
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
`,B_=T(mv)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,I_=T.div`
  width: 96px;
  height: 96px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 96px;
`,q_=T.div`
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
`,H_=T.input`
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
`,Y_=T.div`
  font-size: 12px;
  color: #ef4444;
  text-align: center;
  margin-top: 8px;
`,G_=T.div`
  font-size: 12px;
  color: #6b7280;
  text-align: center;
  max-width: 200px;

  @media (max-width: 768px) {
    display: none;
  }
`,X_=({className:e})=>{const{profilePictureUrl:t,hasProfilePicture:n,isLoading:a,uploadProfilePicture:o,deleteProfilePicture:u,saveTemporaryImage:c,hasTemporaryImage:f}=OA(),d=x.useRef(null),[h,p]=x.useState(null),[g,y]=x.useState(!1),b=x.useCallback(()=>{p("Failed to load profile picture")},[]);Xr.useEffect(()=>{const j=async()=>{if(f)try{await c()}catch{}};if(f)return window.addEventListener("profileUpdated",j),()=>window.removeEventListener("profileUpdated",j)},[f,c]);const A=()=>{p(null),d.current?.click()},E=async j=>{const M=j.target.files?.[0];if(M){y(!0),p(null);try{await o(M)||p("Failed to upload profile picture")}catch(k){p(k instanceof Error?k.message:"Upload failed")}finally{y(!1),d.current&&(d.current.value="")}}},w=async()=>{y(!0),p(null);try{await u()||p("Failed to delete profile picture")}catch(j){p(j instanceof Error?j.message:"Delete failed")}finally{y(!1)}};return S.jsxs($_,{className:e,"data-testid":"profile-picture-upload",children:[S.jsx(U_,{"data-testid":"profile-picture-container",children:n&&t?S.jsx(B_,{src:t,alt:"Profile Picture",onError:b,"data-testid":"profile-picture-preview"}):S.jsx(I_,{"data-testid":"profile-picture-placeholder",children:"👤"})}),S.jsx(q_,{children:n?S.jsxs(S.Fragment,{children:[S.jsx(xp,{type:"button",$variant:"secondary",onClick:A,disabled:a||g,"data-testid":"change-photo-button",children:g?S.jsx(wp,{}):"Change"}),S.jsx(xp,{type:"button",$variant:"danger",onClick:w,disabled:a||g,"data-testid":"remove-photo-button",children:g?S.jsx(wp,{}):"Remove"})]}):S.jsx(xp,{type:"button",$variant:"primary",onClick:A,disabled:a||g,"data-testid":"add-photo-button",children:g?S.jsx(wp,{}):"Add Photo"})}),S.jsx(G_,{children:"Supports JPEG, PNG, WebP up to 5MB"}),h&&S.jsx(Y_,{"data-testid":"upload-error",children:h}),S.jsx(H_,{ref:d,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:E})]})};function K_(){navigator.storage?.persist&&navigator.storage.persisted().then(e=>e?!0:navigator.storage.persist()).then(e=>{}).catch(e=>{})}const CA="Data is stored on this device — export to back up; on iPhone, add to Home Screen to keep it.",sg="aircherlog-local-backup",MA=1;class Ac extends Error{}const vv=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),yv=e=>typeof e=="string",pr=e=>typeof e=="string"&&e.length>0,it=e=>typeof e=="number"&&Number.isFinite(e),nu=e=>Number.isInteger(e)&&e>=0,kc=e=>typeof e=="boolean",V_=e=>e===null||it(e),aw=e=>e===void 0||it(e),kA=e=>t=>typeof t=="string"&&e.includes(t),_A=kA(Mk),DA=kA(kk),zA=e=>typeof e=="string"&&/\d/.test(e),F_=e=>Number.isInteger(e)&&e>=0&&e<=10,PA=e=>typeof e=="string"&&/^data:[^,]*;base64,/.test(e),Z_={id:pr,display_name:yv,default_bow_type:_A,default_distance:zA,default_target_size:DA,created_at:it,updated_at:it},Q_={id:pr,start_time:it,end_time:V_,total_score:it,arrow_count:nu,x_count:nu,ten_count:nu,average:it,is_complete:kc,created_at:it,seq:it},W_={id:pr,session_id:pr,end_number:nu,end_total:it,num_arrows:nu,target_size:DA,distance:zA,bow_type:_A,created_at:it,seq:it},J_={id:pr,end_id:pr,x_coord:it,y_coord:it,score:F_,is_x_ring:kc,is_miss:kc,hit_timestamp:it,created_at:it,seq:it},eD={id:pr,dataUrl:PA,mimeType:yv,fileSize:it,width:it,height:it,createdAt:it,updatedAt:it},tD={id:pr,endId:pr,sessionId:pr,dataUrl:PA,mimeType:yv,fileSize:it,width:aw,height:aw,createdAt:it,isSynced:e=>e===void 0||kc(e)};function Br(e){throw new Ac(`This backup is damaged (${e}).`)}function bv(e,t,n){vv(e)||Br(`${n} is not a record`);for(const[a,o]of Object.entries(t))o(e[a])||Br(`${n}.${a} is missing or invalid`);return e}function Oc(e,t,n){Array.isArray(e)||Br(`${n} is missing`);const a=new Set;return e.map((o,u)=>{const c=bv(o,t,`${n}[${u}]`);return a.has(c.id)&&Br(`${n}[${u}].id is a duplicate`),a.add(c.id),c})}function nD(e){vv(e)||Br("data is missing");const t=e.user===null||e.user===void 0?null:bv(e.user,Z_,"user"),n=Oc(e.sessions,Q_,"sessions"),a=Oc(e.ends,W_,"ends"),o=Oc(e.arrows,J_,"arrows");(!Number.isInteger(e.seq)||e.seq<1)&&Br("seq is missing or invalid");const u=new Set(n.map(f=>f.id));a.forEach((f,d)=>{u.has(f.session_id)||Br(`ends[${d}] refers to a missing session`)});const c=new Set(a.map(f=>f.id));return o.forEach((f,d)=>{c.has(f.end_id)||Br(`arrows[${d}] refers to a missing end`)}),{user:t,sessions:n,ends:a,arrows:o,seq:e.seq}}function rD(e){let t;try{t=JSON.parse(e)}catch{throw new Ac("This file is not valid JSON.")}if(!vv(t)||t.format!==sg)throw new Ac("This file is not an AIrcherlog backup.");const{version:n}=t;if((typeof n!="number"||!Number.isInteger(n)||n<1)&&Br("version is missing or invalid"),n>MA)throw new Ac("This backup was made by a newer version of the app. Update the app and try again.");const a=nD(t.data),o=t.profilePicture===null||t.profilePicture===void 0?null:bv(t.profilePicture,eD,"profilePicture"),u=t.endPictures===void 0?[]:Oc(t.endPictures,tD,"endPictures");return{format:sg,version:n,exportedAt:String(t.exportedAt??""),data:a,profilePicture:o,endPictures:u}}function aD(e){return new Promise((t,n)=>{const a=new FileReader;a.onload=()=>t(String(a.result)),a.onerror=()=>n(a.error),a.readAsDataURL(e)})}async function iD(e){return(await fetch(e)).blob()}async function iw(e){const{blob:t,...n}=e;return{...n,dataUrl:await aD(t)}}async function ow(e){const{dataUrl:t,...n}=e;return{...n,blob:await iD(t)}}async function oD(){const[e,t,n]=await Promise.all([aA().exportData(),Dk(),zk()]);return{format:sg,version:MA,exportedAt:new Date().toISOString(),data:e,profilePicture:t?await iw(t):null,endPictures:await Promise.all(n.map(iw))}}async function lD(){const e=await oD(),t=new Blob([JSON.stringify(e)],{type:"application/json"}),n=URL.createObjectURL(t),a=document.createElement("a");a.href=n,a.download=`aircherlog-backup-${e.exportedAt.slice(0,10)}.json`,document.body.appendChild(a),a.click(),document.body.removeChild(a),setTimeout(()=>URL.revokeObjectURL(n),1e4)}async function uD(e){let t,n;try{t=e.profilePicture?await ow(e.profilePicture):null,n=(await Promise.all(e.endPictures.map(ow))).map(a=>({...a,isSynced:!0}))}catch{throw new Error("Import failed: the pictures in this backup are damaged. Nothing was changed.")}try{await aA().replaceData(e.data,[{kind:"attachment",key:"profilePicture",value:t}])}catch{throw new Error("Import failed (storage error). The data on this device is unchanged.")}try{await _k(n)}catch{throw new Error("Sessions were imported, but the end pictures could not be saved. Import the same file again to finish.")}}const sD=T.div`
  margin-bottom: 24px;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;

  @media (max-width: 768px) {
    margin-bottom: 16px;
  }
`,cD=T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
`,fD=T.p`
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #4b5563;
`,dD=T.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`,lw=T.button`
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
`,hD=T.p`
  margin: 8px 0 0 0;
  font-size: 13px;
  color: ${e=>e.$error?"#dc2626":"#047857"};
`;function pD(){const e=x.useRef(null),[t,n]=x.useState(!1),[a,o]=x.useState(null),u=async()=>{n(!0),o(null);try{await lD(),o({message:"Backup file downloaded.",error:!1})}catch{o({message:"Export failed.",error:!0})}finally{n(!1)}},c=async f=>{o(null);let d;try{d=rD(await f.text())}catch(p){o({message:p instanceof Error?p.message:"Invalid file.",error:!0});return}const h=d.data.sessions.length;if(window.confirm(`Replace all data on this device with this backup (${h} session${h===1?"":"s"})? Data not in the backup will be lost.`)){n(!0);try{await uD(d),window.location.reload()}catch(p){o({message:p instanceof Error?p.message:"Import failed.",error:!0}),n(!1)}}};return S.jsxs(sD,{"data-testid":"local-data-section",children:[S.jsx(cD,{children:"Your data"}),S.jsx(fD,{children:CA}),S.jsxs(dD,{children:[S.jsx(lw,{type:"button",onClick:u,disabled:t,"data-testid":"export-data-button",children:"Export data"}),S.jsx(lw,{type:"button",onClick:()=>e.current?.click(),disabled:t,"data-testid":"import-data-button",children:"Import data"}),S.jsx("input",{ref:e,type:"file",accept:"application/json,.json",style:{display:"none"},"data-testid":"import-data-input",onChange:f=>{const d=f.target.files?.[0];f.target.value="",d&&c(d)}})]}),a&&S.jsx(hD,{$error:a.error,role:"status",children:a.message})]})}const mD=T.div`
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
`,gD=T.div`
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
`,vD=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
  position: relative;

  @media (max-width: 768px) {
    padding: 16px 20px 12px;
  }
`,yD=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,bD=T.button`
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
`,xD=T.div`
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
`,wD=T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;

  @media (max-width: 768px) {
    font-size: 15px;
    margin: 0 0 12px 0;
  }
`,SD=T.div`
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }
`,ED=T.label`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
`,AD=T.input`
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
`,OD=T.div`
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
`,TD=T.span`
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`,jD=T.div`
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
`,uw=T.button`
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
`,CD=T.a`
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
`,MD=T.div`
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
`,kD=T.div`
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
`,xv=T.button`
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
`,wv=T.div`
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
`,_D=({selectedBowType:e,availableBowTypes:t,onSelect:n,"data-testid":a})=>{const[o,u]=x.useState(!1),c=t.find(f=>f.type===e);return S.jsxs("div",{"data-testid":a,children:[S.jsxs(xv,{type:"button",onClick:()=>u(!0),"aria-label":`Current bow type: ${c?.displayName}. Click to change bow type.`,title:`Current: ${c?.displayName} bow`,"data-testid":"bow-type-selector-button",children:[S.jsx(dv,{iconPath:c?.iconPath||Rr("/images/bow/ic_bow_recurve_black_24dp.svg"),alt:`${c?.displayName} bow`,size:28}),S.jsx("span",{style:{position:"absolute",left:"-9999px"},children:c?.displayName}),S.jsx(wv,{"aria-hidden":"true"})]}),S.jsx(SA,{isOpen:o,selectedBowType:e,availableBowTypes:t,onSelect:n,onClose:()=>u(!1)})]})},DD=({selectedDistance:e,availableDistances:t,onSelect:n,"data-testid":a})=>{const[o,u]=x.useState(!1),c=e?.label||"Select Distance";return S.jsxs("div",{"data-testid":a,children:[S.jsxs(xv,{type:"button",onClick:()=>u(!0),"aria-label":`Current distance: ${c}. Click to change distance.`,title:`Current: ${c}`,"data-testid":"distance-selector-button",children:[c,S.jsx("span",{style:{position:"absolute",left:"-9999px"},children:c}),S.jsx(wv,{"aria-hidden":"true"})]}),S.jsx(jA,{isOpen:o,selectedDistance:e,availableDistances:t,onSelect:n,onClose:()=>u(!1)})]})},zD=({selectedTargetSize:e,availableTargetSizes:t,onSelect:n,"data-testid":a})=>{const[o,u]=x.useState(!1),c=t.find(f=>f.size===e);return S.jsxs("div",{"data-testid":a,children:[S.jsxs(xv,{type:"button",onClick:()=>u(!0),"aria-label":`Current target size: ${c?.displayName}. Click to change target size.`,title:`Current: ${c?.displayName} target`,"data-testid":"target-size-selector-button",children:[S.jsx(hv,{size:e,iconSize:28}),S.jsx("span",{style:{position:"absolute",left:"-9999px"},children:c?.displayName}),S.jsx(wv,{"aria-hidden":"true"})]}),S.jsx(AA,{isOpen:o,selectedTargetSize:e,availableTargetSizes:t,onSelect:n,onClose:()=>u(!1)})]})},PD=x.memo(({isOpen:e,onClose:t,triggerElementRef:n})=>{const a=x.useRef(null),o=x.useRef(null),u=x.useRef(null),c=x.useRef(null),{profile:f,saveProfile:d,validationErrors:h,validateDisplayName:p}=yf(),{availableBowTypes:g,selectedBowType:y}=fv(),{availableDistances:b,selectedDistance:A}=gv(),{availableTargetSizes:E,selectedTargetSize:w}=EA(),[j,M]=x.useState({displayName:"",defaultBowType:y,defaultDistance:A,defaultTargetSize:w}),[k,N]=x.useState(!1),[D,$]=x.useState(!1),[Y,F]=x.useState(null);x.useEffect(()=>{e&&requestAnimationFrame(()=>{M({displayName:f?.displayName||"",defaultBowType:y,defaultDistance:A||b[0]||{value:18,label:"18m"},defaultTargetSize:w}),$(!1),F(null)})},[e,f,y,A,w,b]),x.useEffect(()=>{if(j.displayName.length>vo)F(`Display name must be no more than ${vo} characters`);else{const L=p(j.displayName);F(L)}},[j.displayName,p]),x.useEffect(()=>{!e&&n?.current&&n.current.focus()},[e,n]),x.useEffect(()=>{if(!e)return;const L={overflow:document.body.style.overflow,position:document.body.style.position,width:document.body.style.width};return document.body.style.overflow="hidden",document.body.style.position="fixed",document.body.style.width="100%",()=>{document.body.style.overflow=L.overflow,document.body.style.position=L.position,document.body.style.width=L.width}},[e]),x.useEffect(()=>{if(!e)return;const L=a.current?.querySelector("[data-modal-body]");if(!L)return;let X;const oe=()=>{if(document.activeElement instanceof HTMLElement){const ue=document.activeElement.tagName.toLowerCase();(ue==="input"||ue==="textarea")&&(clearTimeout(X),X=setTimeout(()=>{document.activeElement.blur()},100))}};return L.addEventListener("scroll",oe,{passive:!0}),()=>{L.removeEventListener("scroll",oe),clearTimeout(X)}},[e]),x.useEffect(()=>{if(!e)return;const L=oe=>{if(oe.key==="Escape"){t();return}if(oe.key==="Tab"){const ue=a.current?.querySelectorAll('input, select, button:not([disabled]), a[href], [tabindex="0"]');if(ue&&ue.length>0){const Ae=ue[0],Ne=ue[ue.length-1];oe.shiftKey&&document.activeElement===Ae?(oe.preventDefault(),Ne.focus()):!oe.shiftKey&&document.activeElement===Ne&&(oe.preventDefault(),Ae.focus())}}},X=oe=>{a.current&&!a.current.contains(oe.target)&&t()};return document.addEventListener("keydown",L),document.addEventListener("mousedown",X),()=>{document.removeEventListener("keydown",L),document.removeEventListener("mousedown",X)}},[e,t]),x.useEffect(()=>{e&&c.current&&requestAnimationFrame(()=>{c.current?.focus()})},[e]);const W=x.useCallback((L,X)=>{M(oe=>{const ue={...oe,[L]:X};return $(!0),ue})},[]),le=async L=>{L.preventDefault(),N(!0);try{await d(j)&&($(!1),t(),window.dispatchEvent(new CustomEvent("profileSaveSuccess",{detail:{message:"Profile updated successfully"}})))}finally{N(!1)}},te=()=>{t()},ae=Y||h.displayName,me=j.displayName.length>vo,ve=D&&!k&&!me;return e?S.jsx(mD,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"profile-modal-title",children:S.jsxs(gD,{ref:a,"data-testid":"profile-modal",children:[S.jsxs(vD,{children:[S.jsx(yD,{id:"profile-modal-title",children:"Edit Profile"}),S.jsx(bD,{ref:c,onClick:t,"aria-label":"Close profile editor",title:"Close",children:"×"})]}),S.jsxs(xD,{"data-modal-body":!0,children:[S.jsxs("form",{onSubmit:le,children:[S.jsx(Sp,{children:S.jsx(X_,{})}),S.jsx(Sp,{children:S.jsxs(SD,{children:[S.jsx(ED,{htmlFor:"displayName",children:"Name"}),S.jsx(AD,{ref:o,id:"displayName",type:"text",value:j.displayName,onChange:L=>W("displayName",L.target.value),placeholder:"Enter your name",maxLength:vo+10,$hasError:!!ae,"aria-describedby":ae?"displayName-error":void 0}),ae&&S.jsxs(OD,{id:"displayName-error",role:"alert",children:[S.jsx(TD,{children:"⚠"}),ae]})]})}),S.jsxs(Sp,{children:[S.jsx(wD,{children:"Archery Preferences"}),S.jsxs(kD,{children:[S.jsxs(Ap,{children:[S.jsx(_D,{selectedBowType:j.defaultBowType,availableBowTypes:g,onSelect:L=>W("defaultBowType",L),"data-testid":"profile-bow-type-selector"}),S.jsx(Ep,{children:"Bow Type"})]}),S.jsxs(Ap,{children:[S.jsx(DD,{selectedDistance:j.defaultDistance,availableDistances:b,onSelect:L=>W("defaultDistance",L),"data-testid":"profile-distance-selector"}),S.jsx(Ep,{children:"Distance"})]}),S.jsxs(Ap,{children:[S.jsx(zD,{selectedTargetSize:j.defaultTargetSize,availableTargetSizes:E,onSelect:L=>W("defaultTargetSize",L),"data-testid":"profile-target-size-selector"}),S.jsx(Ep,{children:"Target Size"})]})]})]}),S.jsx(pD,{}),S.jsxs(jD,{children:[S.jsx(uw,{ref:u,type:"submit",$variant:"primary",disabled:!ve,"aria-label":"Save",title:"Save",children:k?S.jsx(MD,{}):S.jsx("span",{style:{color:"#10b981"},children:"✓"})}),S.jsxs(uw,{type:"button",$variant:"secondary",onClick:te,disabled:k,"aria-label":"Cancel",title:"Cancel",children:[S.jsx("span",{style:{color:"#ef4444"},children:"✕"}),S.jsx("span",{style:{position:"absolute",left:"-9999px"},children:"Cancel"})]})]})]}),S.jsx(CD,{href:Rr("about/"),"data-testid":"about-link",children:"About"})]})]})}):null});function ND(e,t=!0){const[n,a]=x.useState({bowType:"all",distance:"all",targetSize:"all",timeRangeType:"sessions",timeRangeValue:10}),[o,u]=x.useState(null),[c,f]=x.useState(!1),[d,h]=x.useState(null),p=x.useCallback(async()=>{f(!0),h(null);try{const y=await er.getMetrics(n);u(y)}catch(y){const b=y instanceof Error?y.message:"Failed to fetch metrics";h(b)}finally{f(!1)}},[n]),g=x.useCallback(async()=>{await p()},[p]);return x.useEffect(()=>{t&&p()},[p,t]),{data:o,loading:c,error:d,filters:n,setFilters:a,refetch:g}}const RD=T.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,LD=T.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,$D=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,Ks=T.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Vs=T.label`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.3px;
`,Fs=T.select`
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
`,UD=T.input`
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
`,BD=T.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`,ID=T.button`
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
`,qD=T.div`
  display: flex;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`,HD=({filters:e,onFiltersChange:t})=>{const n=d=>{t({...e,bowType:d.target.value})},a=d=>{t({...e,distance:d.target.value})},o=d=>{t({...e,targetSize:d.target.value})},u=d=>{t({...e,timeRangeType:d.target.value})},c=d=>{const h=parseInt(d.target.value,10);!isNaN(h)&&h>0&&t({...e,timeRangeValue:h})},f=()=>{t({bowType:"all",distance:"all",targetSize:"all",timeRangeType:"sessions",timeRangeValue:10})};return S.jsxs(RD,{children:[S.jsx(LD,{children:"Filter Metrics"}),S.jsxs($D,{children:[S.jsxs(Ks,{children:[S.jsx(Vs,{htmlFor:"bow-type-filter",children:"Bow Type"}),S.jsxs(Fs,{id:"bow-type-filter",value:e.bowType,onChange:n,children:[S.jsx("option",{value:"all",children:"All Bow Types"}),S.jsx("option",{value:"compound",children:"Compound"}),S.jsx("option",{value:"recurve",children:"Recurve"}),S.jsx("option",{value:"barebow",children:"Barebow"}),S.jsx("option",{value:"longbow",children:"Longbow"}),S.jsx("option",{value:"horse",children:"Horse Bow"}),S.jsx("option",{value:"yumi",children:"Yumi"})]})]}),S.jsxs(Ks,{children:[S.jsx(Vs,{htmlFor:"distance-filter",children:"Distance"}),S.jsxs(Fs,{id:"distance-filter",value:e.distance,onChange:a,children:[S.jsx("option",{value:"all",children:"All Distances"}),S.jsx("option",{value:"18",children:"18m"}),S.jsx("option",{value:"25",children:"25m"}),S.jsx("option",{value:"30",children:"30m"}),S.jsx("option",{value:"50",children:"50m"}),S.jsx("option",{value:"60",children:"60m"}),S.jsx("option",{value:"70",children:"70m"}),S.jsx("option",{value:"90",children:"90m"})]})]}),S.jsxs(Ks,{children:[S.jsx(Vs,{htmlFor:"target-size-filter",children:"Target Size"}),S.jsxs(Fs,{id:"target-size-filter",value:e.targetSize,onChange:o,children:[S.jsx("option",{value:"all",children:"All Target Sizes"}),S.jsx("option",{value:"40cm",children:"40cm"}),S.jsx("option",{value:"80cm",children:"80cm"}),S.jsx("option",{value:"122cm",children:"122cm"})]})]}),S.jsxs(Ks,{children:[S.jsx(Vs,{htmlFor:"time-range-filter",children:"Time Range"}),S.jsxs(BD,{children:[S.jsxs(Fs,{id:"time-range-filter",value:e.timeRangeType,onChange:u,children:[S.jsx("option",{value:"sessions",children:"Sessions"}),S.jsx("option",{value:"days",children:"Days"})]}),S.jsx(UD,{type:"number",min:"1",value:e.timeRangeValue,onChange:c,placeholder:"Value"})]})]})]}),S.jsx(qD,{children:S.jsx(ID,{onClick:f,children:"Reset to Defaults"})})]})},YD=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,Zs=T.div`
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
`,Qs=T.div`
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
`,GD=({summary:e})=>{const t=(a,o=1)=>a.toFixed(o),n=a=>a.toFixed(1);return S.jsxs(YD,{children:[S.jsxs(Zs,{"data-testid":"average-stat",children:[S.jsx(Yl,{children:"Average Per Arrow"}),S.jsx(Qs,{$color:"#10b981",children:t(e.averagePerArrow,2)})]}),S.jsxs(Zs,{"data-testid":"x-rate-stat",children:[S.jsx(Yl,{children:"X-Ring Rate"}),S.jsxs(Qs,{$color:"#ef4444",children:[n(e.xRate),S.jsx(Op,{children:"%"})]})]}),S.jsxs(Zs,{"data-testid":"ten-rate-stat",children:[S.jsx(Yl,{children:"10-Ring Rate"}),S.jsxs(Qs,{$color:"#3b82f6",children:[n(e.tenRate),S.jsx(Op,{children:"%"})]})]}),S.jsxs(Zs,{"data-testid":"miss-rate-stat",children:[S.jsx(Yl,{children:"Miss Rate"}),S.jsxs(Qs,{$color:"#6b7280",children:[n(e.missRate),S.jsx(Op,{children:"%"})]}),S.jsxs(Yl,{children:[e.missCountTotal," ",e.missCountTotal===1?"miss":"misses"]})]})]})};function NA(e){var t,n,a="";if(typeof e=="string"||typeof e=="number")a+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=NA(e[t]))&&(a&&(a+=" "),a+=n)}else for(n in e)e[n]&&(a&&(a+=" "),a+=n);return a}function nt(){for(var e,t,n=0,a="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=NA(e))&&(a&&(a+=" "),a+=t);return a}var XD=["dangerouslySetInnerHTML","onCopy","onCopyCapture","onCut","onCutCapture","onPaste","onPasteCapture","onCompositionEnd","onCompositionEndCapture","onCompositionStart","onCompositionStartCapture","onCompositionUpdate","onCompositionUpdateCapture","onFocus","onFocusCapture","onBlur","onBlurCapture","onChange","onChangeCapture","onBeforeInput","onBeforeInputCapture","onInput","onInputCapture","onReset","onResetCapture","onSubmit","onSubmitCapture","onInvalid","onInvalidCapture","onLoad","onLoadCapture","onError","onErrorCapture","onKeyDown","onKeyDownCapture","onKeyPress","onKeyPressCapture","onKeyUp","onKeyUpCapture","onAbort","onAbortCapture","onCanPlay","onCanPlayCapture","onCanPlayThrough","onCanPlayThroughCapture","onDurationChange","onDurationChangeCapture","onEmptied","onEmptiedCapture","onEncrypted","onEncryptedCapture","onEnded","onEndedCapture","onLoadedData","onLoadedDataCapture","onLoadedMetadata","onLoadedMetadataCapture","onLoadStart","onLoadStartCapture","onPause","onPauseCapture","onPlay","onPlayCapture","onPlaying","onPlayingCapture","onProgress","onProgressCapture","onRateChange","onRateChangeCapture","onSeeked","onSeekedCapture","onSeeking","onSeekingCapture","onStalled","onStalledCapture","onSuspend","onSuspendCapture","onTimeUpdate","onTimeUpdateCapture","onVolumeChange","onVolumeChangeCapture","onWaiting","onWaitingCapture","onAuxClick","onAuxClickCapture","onClick","onClickCapture","onContextMenu","onContextMenuCapture","onDoubleClick","onDoubleClickCapture","onDrag","onDragCapture","onDragEnd","onDragEndCapture","onDragEnter","onDragEnterCapture","onDragExit","onDragExitCapture","onDragLeave","onDragLeaveCapture","onDragOver","onDragOverCapture","onDragStart","onDragStartCapture","onDrop","onDropCapture","onMouseDown","onMouseDownCapture","onMouseEnter","onMouseLeave","onMouseMove","onMouseMoveCapture","onMouseOut","onMouseOutCapture","onMouseOver","onMouseOverCapture","onMouseUp","onMouseUpCapture","onSelect","onSelectCapture","onTouchCancel","onTouchCancelCapture","onTouchEnd","onTouchEndCapture","onTouchMove","onTouchMoveCapture","onTouchStart","onTouchStartCapture","onPointerDown","onPointerDownCapture","onPointerMove","onPointerMoveCapture","onPointerUp","onPointerUpCapture","onPointerCancel","onPointerCancelCapture","onPointerEnter","onPointerEnterCapture","onPointerLeave","onPointerLeaveCapture","onPointerOver","onPointerOverCapture","onPointerOut","onPointerOutCapture","onGotPointerCapture","onGotPointerCaptureCapture","onLostPointerCapture","onLostPointerCaptureCapture","onScroll","onScrollCapture","onWheel","onWheelCapture","onAnimationStart","onAnimationStartCapture","onAnimationEnd","onAnimationEndCapture","onAnimationIteration","onAnimationIterationCapture","onTransitionEnd","onTransitionEndCapture"];function Sv(e){if(typeof e!="string")return!1;var t=XD;return t.includes(e)}var KD=["aria-activedescendant","aria-atomic","aria-autocomplete","aria-busy","aria-checked","aria-colcount","aria-colindex","aria-colspan","aria-controls","aria-current","aria-describedby","aria-details","aria-disabled","aria-errormessage","aria-expanded","aria-flowto","aria-haspopup","aria-hidden","aria-invalid","aria-keyshortcuts","aria-label","aria-labelledby","aria-level","aria-live","aria-modal","aria-multiline","aria-multiselectable","aria-orientation","aria-owns","aria-placeholder","aria-posinset","aria-pressed","aria-readonly","aria-relevant","aria-required","aria-roledescription","aria-rowcount","aria-rowindex","aria-rowspan","aria-selected","aria-setsize","aria-sort","aria-valuemax","aria-valuemin","aria-valuenow","aria-valuetext","className","color","height","id","lang","max","media","method","min","name","style","target","width","role","tabIndex","accentHeight","accumulate","additive","alignmentBaseline","allowReorder","alphabetic","amplitude","arabicForm","ascent","attributeName","attributeType","autoReverse","azimuth","baseFrequency","baselineShift","baseProfile","bbox","begin","bias","by","calcMode","capHeight","clip","clipPath","clipPathUnits","clipRule","colorInterpolation","colorInterpolationFilters","colorProfile","colorRendering","contentScriptType","contentStyleType","cursor","cx","cy","d","decelerate","descent","diffuseConstant","direction","display","divisor","dominantBaseline","dur","dx","dy","edgeMode","elevation","enableBackground","end","exponent","externalResourcesRequired","fill","fillOpacity","fillRule","filter","filterRes","filterUnits","floodColor","floodOpacity","focusable","fontFamily","fontSize","fontSizeAdjust","fontStretch","fontStyle","fontVariant","fontWeight","format","from","fx","fy","g1","g2","glyphName","glyphOrientationHorizontal","glyphOrientationVertical","glyphRef","gradientTransform","gradientUnits","hanging","horizAdvX","horizOriginX","href","ideographic","imageRendering","in2","in","intercept","k1","k2","k3","k4","k","kernelMatrix","kernelUnitLength","kerning","keyPoints","keySplines","keyTimes","lengthAdjust","letterSpacing","lightingColor","limitingConeAngle","local","markerEnd","markerHeight","markerMid","markerStart","markerUnits","markerWidth","mask","maskContentUnits","maskUnits","mathematical","mode","numOctaves","offset","opacity","operator","order","orient","orientation","origin","overflow","overlinePosition","overlineThickness","paintOrder","panose1","pathLength","patternContentUnits","patternTransform","patternUnits","pointerEvents","pointsAtX","pointsAtY","pointsAtZ","preserveAlpha","preserveAspectRatio","primitiveUnits","r","radius","refX","refY","renderingIntent","repeatCount","repeatDur","requiredExtensions","requiredFeatures","restart","result","rotate","rx","ry","seed","shapeRendering","slope","spacing","specularConstant","specularExponent","speed","spreadMethod","startOffset","stdDeviation","stemh","stemv","stitchTiles","stopColor","stopOpacity","strikethroughPosition","strikethroughThickness","string","stroke","strokeDasharray","strokeDashoffset","strokeLinecap","strokeLinejoin","strokeMiterlimit","strokeOpacity","strokeWidth","surfaceScale","systemLanguage","tableValues","targetX","targetY","textAnchor","textDecoration","textLength","textRendering","to","transform","u1","u2","underlinePosition","underlineThickness","unicode","unicodeBidi","unicodeRange","unitsPerEm","vAlphabetic","values","vectorEffect","version","vertAdvY","vertOriginX","vertOriginY","vHanging","vIdeographic","viewTarget","visibility","vMathematical","widths","wordSpacing","writingMode","x1","x2","x","xChannelSelector","xHeight","xlinkActuate","xlinkArcrole","xlinkHref","xlinkRole","xlinkShow","xlinkTitle","xlinkType","xmlBase","xmlLang","xmlns","xmlnsXlink","xmlSpace","y1","y2","y","yChannelSelector","z","zoomAndPan","ref","key","angle"];function RA(e){if(typeof e!="string")return!1;var t=KD;return t.includes(e)}function LA(e){return typeof e=="string"&&e.startsWith("data-")}function gr(e){var t=Object.entries(e).filter(n=>{var[a]=n;return RA(a)||LA(a)});return Object.fromEntries(t)}function xf(e){if(e==null)return null;if(x.isValidElement(e)&&typeof e.props=="object"&&e.props!==null){var t=e.props;return gr(t)}return typeof e=="object"&&!Array.isArray(e)?gr(e):null}function In(e){var t=Object.entries(e).filter(n=>{var[a]=n;return RA(a)||LA(a)||Sv(a)});return Object.fromEntries(t)}function VD(e){return e==null?null:x.isValidElement(e)?In(e.props):typeof e=="object"&&!Array.isArray(e)?In(e):null}var FD=["children","width","height","viewBox","className","style","title","desc"];function cg(){return cg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},cg.apply(null,arguments)}function ZD(e,t){if(e==null)return{};var n,a,o=QD(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function QD(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var $A=x.forwardRef((e,t)=>{var{children:n,width:a,height:o,viewBox:u,className:c,style:f,title:d,desc:h}=e,p=ZD(e,FD),g=u||{width:a,height:o,x:0,y:0},y=nt("recharts-surface",c);return x.createElement("svg",cg({},In(p),{className:y,width:a,height:o,style:f,viewBox:"".concat(g.x," ").concat(g.y," ").concat(g.width," ").concat(g.height),ref:t}),x.createElement("title",null,d),x.createElement("desc",null,h),n)}),WD=["children","className"];function fg(){return fg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},fg.apply(null,arguments)}function JD(e,t){if(e==null)return{};var n,a,o=ez(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function ez(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var zo=x.forwardRef((e,t)=>{var{children:n,className:a}=e,o=JD(e,WD),u=nt("recharts-layer",a);return x.createElement("g",fg({className:u},In(o),{ref:t}),n)}),tz=x.createContext(null);function ht(e){return function(){return e}}const dg=Math.PI,hg=2*dg,ii=1e-6,nz=hg-ii;function UA(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function rz(e){let t=Math.floor(e);if(!(t>=0))throw new Error(`invalid digits: ${e}`);if(t>15)return UA;const n=10**t;return function(a){this._+=a[0];for(let o=1,u=a.length;o<u;++o)this._+=Math.round(arguments[o]*n)/n+a[o]}}class az{constructor(t){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=t==null?UA:rz(t)}moveTo(t,n){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(t,n){this._append`L${this._x1=+t},${this._y1=+n}`}quadraticCurveTo(t,n,a,o){this._append`Q${+t},${+n},${this._x1=+a},${this._y1=+o}`}bezierCurveTo(t,n,a,o,u,c){this._append`C${+t},${+n},${+a},${+o},${this._x1=+u},${this._y1=+c}`}arcTo(t,n,a,o,u){if(t=+t,n=+n,a=+a,o=+o,u=+u,u<0)throw new Error(`negative radius: ${u}`);let c=this._x1,f=this._y1,d=a-t,h=o-n,p=c-t,g=f-n,y=p*p+g*g;if(this._x1===null)this._append`M${this._x1=t},${this._y1=n}`;else if(y>ii)if(!(Math.abs(g*d-h*p)>ii)||!u)this._append`L${this._x1=t},${this._y1=n}`;else{let b=a-c,A=o-f,E=d*d+h*h,w=b*b+A*A,j=Math.sqrt(E),M=Math.sqrt(y),k=u*Math.tan((dg-Math.acos((E+y-w)/(2*j*M)))/2),N=k/M,D=k/j;Math.abs(N-1)>ii&&this._append`L${t+N*p},${n+N*g}`,this._append`A${u},${u},0,0,${+(g*b>p*A)},${this._x1=t+D*d},${this._y1=n+D*h}`}}arc(t,n,a,o,u,c){if(t=+t,n=+n,a=+a,c=!!c,a<0)throw new Error(`negative radius: ${a}`);let f=a*Math.cos(o),d=a*Math.sin(o),h=t+f,p=n+d,g=1^c,y=c?o-u:u-o;this._x1===null?this._append`M${h},${p}`:(Math.abs(this._x1-h)>ii||Math.abs(this._y1-p)>ii)&&this._append`L${h},${p}`,a&&(y<0&&(y=y%hg+hg),y>nz?this._append`A${a},${a},0,1,${g},${t-f},${n-d}A${a},${a},0,1,${g},${this._x1=h},${this._y1=p}`:y>ii&&this._append`A${a},${a},0,${+(y>=dg)},${g},${this._x1=t+a*Math.cos(u)},${this._y1=n+a*Math.sin(u)}`)}rect(t,n,a,o){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${a=+a}v${+o}h${-a}Z`}toString(){return this._}}function BA(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{const a=Math.floor(n);if(!(a>=0))throw new RangeError(`invalid digits: ${n}`);t=a}return e},()=>new az(t)}function Ev(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function IA(e){this._context=e}IA.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:this._context.lineTo(e,t);break}}};function wf(e){return new IA(e)}function qA(e){return e[0]}function HA(e){return e[1]}function YA(e,t){var n=ht(!0),a=null,o=wf,u=null,c=BA(f);e=typeof e=="function"?e:e===void 0?qA:ht(e),t=typeof t=="function"?t:t===void 0?HA:ht(t);function f(d){var h,p=(d=Ev(d)).length,g,y=!1,b;for(a==null&&(u=o(b=c())),h=0;h<=p;++h)!(h<p&&n(g=d[h],h,d))===y&&((y=!y)?u.lineStart():u.lineEnd()),y&&u.point(+e(g,h,d),+t(g,h,d));if(b)return u=null,b+""||null}return f.x=function(d){return arguments.length?(e=typeof d=="function"?d:ht(+d),f):e},f.y=function(d){return arguments.length?(t=typeof d=="function"?d:ht(+d),f):t},f.defined=function(d){return arguments.length?(n=typeof d=="function"?d:ht(!!d),f):n},f.curve=function(d){return arguments.length?(o=d,a!=null&&(u=o(a)),f):o},f.context=function(d){return arguments.length?(d==null?a=u=null:u=o(a=d),f):a},f}function Ws(e,t,n){var a=null,o=ht(!0),u=null,c=wf,f=null,d=BA(h);e=typeof e=="function"?e:e===void 0?qA:ht(+e),t=typeof t=="function"?t:ht(t===void 0?0:+t),n=typeof n=="function"?n:n===void 0?HA:ht(+n);function h(g){var y,b,A,E=(g=Ev(g)).length,w,j=!1,M,k=new Array(E),N=new Array(E);for(u==null&&(f=c(M=d())),y=0;y<=E;++y){if(!(y<E&&o(w=g[y],y,g))===j)if(j=!j)b=y,f.areaStart(),f.lineStart();else{for(f.lineEnd(),f.lineStart(),A=y-1;A>=b;--A)f.point(k[A],N[A]);f.lineEnd(),f.areaEnd()}j&&(k[y]=+e(w,y,g),N[y]=+t(w,y,g),f.point(a?+a(w,y,g):k[y],n?+n(w,y,g):N[y]))}if(M)return f=null,M+""||null}function p(){return YA().defined(o).curve(c).context(u)}return h.x=function(g){return arguments.length?(e=typeof g=="function"?g:ht(+g),a=null,h):e},h.x0=function(g){return arguments.length?(e=typeof g=="function"?g:ht(+g),h):e},h.x1=function(g){return arguments.length?(a=g==null?null:typeof g=="function"?g:ht(+g),h):a},h.y=function(g){return arguments.length?(t=typeof g=="function"?g:ht(+g),n=null,h):t},h.y0=function(g){return arguments.length?(t=typeof g=="function"?g:ht(+g),h):t},h.y1=function(g){return arguments.length?(n=g==null?null:typeof g=="function"?g:ht(+g),h):n},h.lineX0=h.lineY0=function(){return p().x(e).y(t)},h.lineY1=function(){return p().x(e).y(n)},h.lineX1=function(){return p().x(a).y(t)},h.defined=function(g){return arguments.length?(o=typeof g=="function"?g:ht(!!g),h):o},h.curve=function(g){return arguments.length?(c=g,u!=null&&(f=c(u)),h):c},h.context=function(g){return arguments.length?(g==null?u=f=null:f=c(u=g),h):u},h}class GA{constructor(t,n){this._context=t,this._x=n}areaStart(){this._line=0}areaEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line}point(t,n){switch(t=+t,n=+n,this._point){case 0:{this._point=1,this._line?this._context.lineTo(t,n):this._context.moveTo(t,n);break}case 1:this._point=2;default:{this._x?this._context.bezierCurveTo(this._x0=(this._x0+t)/2,this._y0,this._x0,n,t,n):this._context.bezierCurveTo(this._x0,this._y0=(this._y0+n)/2,t,this._y0,t,n);break}}this._x0=t,this._y0=n}}function iz(e){return new GA(e,!0)}function oz(e){return new GA(e,!1)}function _c(){}function Dc(e,t,n){e._context.bezierCurveTo((2*e._x0+e._x1)/3,(2*e._y0+e._y1)/3,(e._x0+2*e._x1)/3,(e._y0+2*e._y1)/3,(e._x0+4*e._x1+t)/6,(e._y0+4*e._y1+n)/6)}function XA(e){this._context=e}XA.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:Dc(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:Dc(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function lz(e){return new XA(e)}function KA(e){this._context=e}KA.prototype={areaStart:_c,areaEnd:_c,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._y0=this._y1=this._y2=this._y3=this._y4=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x2,this._y2),this._context.closePath();break}case 2:{this._context.moveTo((this._x2+2*this._x3)/3,(this._y2+2*this._y3)/3),this._context.lineTo((this._x3+2*this._x2)/3,(this._y3+2*this._y2)/3),this._context.closePath();break}case 3:{this.point(this._x2,this._y2),this.point(this._x3,this._y3),this.point(this._x4,this._y4);break}}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x2=e,this._y2=t;break;case 1:this._point=2,this._x3=e,this._y3=t;break;case 2:this._point=3,this._x4=e,this._y4=t,this._context.moveTo((this._x0+4*this._x1+e)/6,(this._y0+4*this._y1+t)/6);break;default:Dc(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function uz(e){return new KA(e)}function VA(e){this._context=e}VA.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3;var n=(this._x0+4*this._x1+e)/6,a=(this._y0+4*this._y1+t)/6;this._line?this._context.lineTo(n,a):this._context.moveTo(n,a);break;case 3:this._point=4;default:Dc(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function sz(e){return new VA(e)}function FA(e){this._context=e}FA.prototype={areaStart:_c,areaEnd:_c,lineStart:function(){this._point=0},lineEnd:function(){this._point&&this._context.closePath()},point:function(e,t){e=+e,t=+t,this._point?this._context.lineTo(e,t):(this._point=1,this._context.moveTo(e,t))}};function cz(e){return new FA(e)}function sw(e){return e<0?-1:1}function cw(e,t,n){var a=e._x1-e._x0,o=t-e._x1,u=(e._y1-e._y0)/(a||o<0&&-0),c=(n-e._y1)/(o||a<0&&-0),f=(u*o+c*a)/(a+o);return(sw(u)+sw(c))*Math.min(Math.abs(u),Math.abs(c),.5*Math.abs(f))||0}function fw(e,t){var n=e._x1-e._x0;return n?(3*(e._y1-e._y0)/n-t)/2:t}function Tp(e,t,n){var a=e._x0,o=e._y0,u=e._x1,c=e._y1,f=(u-a)/3;e._context.bezierCurveTo(a+f,o+f*t,u-f,c-f*n,u,c)}function zc(e){this._context=e}zc.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:Tp(this,this._t0,fw(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){var n=NaN;if(e=+e,t=+t,!(e===this._x1&&t===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,Tp(this,fw(this,n=cw(this,e,t)),n);break;default:Tp(this,this._t0,n=cw(this,e,t));break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t,this._t0=n}}};function ZA(e){this._context=new QA(e)}(ZA.prototype=Object.create(zc.prototype)).point=function(e,t){zc.prototype.point.call(this,t,e)};function QA(e){this._context=e}QA.prototype={moveTo:function(e,t){this._context.moveTo(t,e)},closePath:function(){this._context.closePath()},lineTo:function(e,t){this._context.lineTo(t,e)},bezierCurveTo:function(e,t,n,a,o,u){this._context.bezierCurveTo(t,e,a,n,u,o)}};function fz(e){return new zc(e)}function dz(e){return new ZA(e)}function WA(e){this._context=e}WA.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=[],this._y=[]},lineEnd:function(){var e=this._x,t=this._y,n=e.length;if(n)if(this._line?this._context.lineTo(e[0],t[0]):this._context.moveTo(e[0],t[0]),n===2)this._context.lineTo(e[1],t[1]);else for(var a=dw(e),o=dw(t),u=0,c=1;c<n;++u,++c)this._context.bezierCurveTo(a[0][u],o[0][u],a[1][u],o[1][u],e[c],t[c]);(this._line||this._line!==0&&n===1)&&this._context.closePath(),this._line=1-this._line,this._x=this._y=null},point:function(e,t){this._x.push(+e),this._y.push(+t)}};function dw(e){var t,n=e.length-1,a,o=new Array(n),u=new Array(n),c=new Array(n);for(o[0]=0,u[0]=2,c[0]=e[0]+2*e[1],t=1;t<n-1;++t)o[t]=1,u[t]=4,c[t]=4*e[t]+2*e[t+1];for(o[n-1]=2,u[n-1]=7,c[n-1]=8*e[n-1]+e[n],t=1;t<n;++t)a=o[t]/u[t-1],u[t]-=a,c[t]-=a*c[t-1];for(o[n-1]=c[n-1]/u[n-1],t=n-2;t>=0;--t)o[t]=(c[t]-o[t+1])/u[t];for(u[n-1]=(e[n]+o[n-1])/2,t=0;t<n-1;++t)u[t]=2*e[t+1]-o[t+1];return[o,u]}function hz(e){return new WA(e)}function Sf(e,t){this._context=e,this._t=t}Sf.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=this._y=NaN,this._point=0},lineEnd:function(){0<this._t&&this._t<1&&this._point===2&&this._context.lineTo(this._x,this._y),(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line>=0&&(this._t=1-this._t,this._line=1-this._line)},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:{if(this._t<=0)this._context.lineTo(this._x,t),this._context.lineTo(e,t);else{var n=this._x*(1-this._t)+e*this._t;this._context.lineTo(n,this._y),this._context.lineTo(n,t)}break}}this._x=e,this._y=t}};function pz(e){return new Sf(e,.5)}function mz(e){return new Sf(e,0)}function gz(e){return new Sf(e,1)}function Eo(e,t){if((c=e.length)>1)for(var n=1,a,o,u=e[t[0]],c,f=u.length;n<c;++n)for(o=u,u=e[t[n]],a=0;a<f;++a)u[a][1]+=u[a][0]=isNaN(o[a][1])?o[a][0]:o[a][1]}function pg(e){for(var t=e.length,n=new Array(t);--t>=0;)n[t]=t;return n}function vz(e,t){return e[t]}function yz(e){const t=[];return t.key=e,t}function bz(){var e=ht([]),t=pg,n=Eo,a=vz;function o(u){var c=Array.from(e.apply(this,arguments),yz),f,d=c.length,h=-1,p;for(const g of u)for(f=0,++h;f<d;++f)(c[f][h]=[0,+a(g,c[f].key,h,u)]).data=g;for(f=0,p=Ev(t(c));f<d;++f)c[p[f]].index=f;return n(c,p),c}return o.keys=function(u){return arguments.length?(e=typeof u=="function"?u:ht(Array.from(u)),o):e},o.value=function(u){return arguments.length?(a=typeof u=="function"?u:ht(+u),o):a},o.order=function(u){return arguments.length?(t=u==null?pg:typeof u=="function"?u:ht(Array.from(u)),o):t},o.offset=function(u){return arguments.length?(n=u??Eo,o):n},o}function xz(e,t){if((a=e.length)>0){for(var n,a,o=0,u=e[0].length,c;o<u;++o){for(c=n=0;n<a;++n)c+=e[n][o][1]||0;if(c)for(n=0;n<a;++n)e[n][o][1]/=c}Eo(e,t)}}function wz(e,t){if((o=e.length)>0){for(var n=0,a=e[t[0]],o,u=a.length;n<u;++n){for(var c=0,f=0;c<o;++c)f+=e[c][n][1]||0;a[n][1]+=a[n][0]=-f/2}Eo(e,t)}}function Sz(e,t){if(!(!((c=e.length)>0)||!((u=(o=e[t[0]]).length)>0))){for(var n=0,a=1,o,u,c;a<u;++a){for(var f=0,d=0,h=0;f<c;++f){for(var p=e[t[f]],g=p[a][1]||0,y=p[a-1][1]||0,b=(g-y)/2,A=0;A<f;++A){var E=e[t[A]],w=E[a][1]||0,j=E[a-1][1]||0;b+=w-j}d+=g,h+=b*g}o[a-1][1]+=o[a-1][0]=n,d&&(n-=h/d)}o[a-1][1]+=o[a-1][0]=n,Eo(e,t)}}var jp={},Cp={},hw;function Ez(){return hw||(hw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==="__proto__"}e.isUnsafeProperty=t})(Cp)),Cp}var Mp={},pw;function JA(){return pw||(pw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){switch(typeof n){case"number":case"symbol":return!1;case"string":return n.includes(".")||n.includes("[")||n.includes("]")}}e.isDeepKey=t})(Mp)),Mp}var kp={},mw;function Av(){return mw||(mw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="string"||typeof n=="symbol"?n:Object.is(n?.valueOf?.(),-0)?"-0":String(n)}e.toKey=t})(kp)),kp}var _p={},Dp={},gw;function Az(){return gw||(gw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){if(n==null)return"";if(typeof n=="string")return n;if(Array.isArray(n))return n.map(t).join(",");const a=String(n);return a==="0"&&Object.is(Number(n),-0)?"-0":a}e.toString=t})(Dp)),Dp}var vw;function Ov(){return vw||(vw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Az(),n=Av();function a(o){if(Array.isArray(o))return o.map(n.toKey);if(typeof o=="symbol")return[o];o=t.toString(o);const u=[],c=o.length;if(c===0)return u;let f=0,d="",h="",p=!1;for(o.charCodeAt(0)===46&&(u.push(""),f++);f<c;){const g=o[f];h?g==="\\"&&f+1<c?(f++,d+=o[f]):g===h?h="":d+=g:p?g==='"'||g==="'"?h=g:g==="]"?(p=!1,u.push(d),d=""):d+=g:g==="["?(p=!0,d&&(u.push(d),d="")):g==="."?d&&(u.push(d),d=""):d+=g,f++}return d&&u.push(d),u}e.toPath=a})(_p)),_p}var yw;function Tv(){return yw||(yw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Ez(),n=JA(),a=Av(),o=Ov();function u(f,d,h){if(f==null)return h;switch(typeof d){case"string":{if(t.isUnsafeProperty(d))return h;const p=f[d];return p===void 0?n.isDeepKey(d)?u(f,o.toPath(d),h):h:p}case"number":case"symbol":{typeof d=="number"&&(d=a.toKey(d));const p=f[d];return p===void 0?h:p}default:{if(Array.isArray(d))return c(f,d,h);if(Object.is(d?.valueOf(),-0)?d="-0":d=String(d),t.isUnsafeProperty(d))return h;const p=f[d];return p===void 0?h:p}}}function c(f,d,h){if(d.length===0)return h;let p=f;for(let g=0;g<d.length;g++){if(p==null||t.isUnsafeProperty(d[g]))return h;p=p[d[g]]}return p===void 0?h:p}e.get=u})(jp)),jp}var zp,bw;function Oz(){return bw||(bw=1,zp=Tv().get),zp}var Tz=Oz();const Ef=Si(Tz);var Un=e=>e===0?0:e>0?1:-1,ar=e=>typeof e=="number"&&e!=+e,Vr=e=>typeof e=="string"&&e.indexOf("%")===e.length-1,we=e=>(typeof e=="number"||e instanceof Number)&&!ar(e),vr=e=>we(e)||typeof e=="string",jz=0,iu=e=>{var t=++jz;return"".concat(e||"").concat(t)},Ra=function(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1;if(!we(t)&&typeof t!="string")return a;var u;if(Vr(t)){if(n==null)return a;var c=t.indexOf("%");u=n*parseFloat(t.slice(0,c))/100}else u=+t;return ar(u)&&(u=a),o&&n!=null&&u>n&&(u=n),u},eO=e=>{if(!Array.isArray(e))return!1;for(var t=e.length,n={},a=0;a<t;a++)if(!n[e[a]])n[e[a]]=!0;else return!0;return!1};function Lr(e,t,n){return we(e)&&we(t)?e+n*(t-e):t}function tO(e,t,n){if(!(!e||!e.length))return e.find(a=>a&&(typeof t=="function"?t(a):Ef(a,t))===n)}var Dt=e=>e===null||typeof e>"u",jv=e=>Dt(e)?e:"".concat(e.charAt(0).toUpperCase()).concat(e.slice(1)),Cv=(e,t)=>{if(!e||typeof e=="function"||typeof e=="boolean")return null;var n=e;if(x.isValidElement(e)&&(n=e.props),typeof n!="object"&&typeof n!="function")return null;var a={};return Object.keys(n).forEach(o=>{Sv(o)&&(a[o]=(u=>n[o](n,u)))}),a},Cz=(e,t,n)=>a=>(e(t,n,a),null),Mz=(e,t,n)=>{if(e===null||typeof e!="object"&&typeof e!="function")return null;var a=null;return Object.keys(e).forEach(o=>{var u=e[o];Sv(o)&&typeof u=="function"&&(a||(a={}),a[o]=Cz(u,t,n))}),a},Pp={},Np={},xw;function kz(){return xw||(xw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a){const o=new Map;for(let u=0;u<n.length;u++){const c=n[u],f=a(c);o.has(f)||o.set(f,c)}return Array.from(o.values())}e.uniqBy=t})(Np)),Np}var Rp={},ww;function nO(){return ww||(ww=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n}e.identity=t})(Rp)),Rp}var Lp={},$p={},Up={},Sw;function _z(){return Sw||(Sw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Number.isSafeInteger(n)&&n>=0}e.isLength=t})(Up)),Up}var Ew;function Mv(){return Ew||(Ew=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=_z();function n(a){return a!=null&&typeof a!="function"&&t.isLength(a.length)}e.isArrayLike=n})($p)),$p}var Bp={},Aw;function Dz(){return Aw||(Aw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="object"&&n!==null}e.isObjectLike=t})(Bp)),Bp}var Ow;function zz(){return Ow||(Ow=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Mv(),n=Dz();function a(o){return n.isObjectLike(o)&&t.isArrayLike(o)}e.isArrayLikeObject=a})(Lp)),Lp}var Ip={},qp={},Tw;function Pz(){return Tw||(Tw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Tv();function n(a){return function(o){return t.get(o,a)}}e.property=n})(qp)),qp}var Hp={},Yp={},Gp={},Xp={},jw;function rO(){return jw||(jw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n!==null&&(typeof n=="object"||typeof n=="function")}e.isObject=t})(Xp)),Xp}var Kp={},Cw;function aO(){return Cw||(Cw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null||typeof n!="object"&&typeof n!="function"}e.isPrimitive=t})(Kp)),Kp}var Vp={},Mw;function iO(){return Mw||(Mw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a){return n===a||Number.isNaN(n)&&Number.isNaN(a)}e.eq=t})(Vp)),Vp}var kw;function Nz(){return kw||(kw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=kv(),n=rO(),a=aO(),o=iO();function u(g,y,b){return typeof b!="function"?t.isMatch(g,y):c(g,y,function A(E,w,j,M,k,N){const D=b(E,w,j,M,k,N);return D!==void 0?!!D:c(E,w,A,N)},new Map)}function c(g,y,b,A){if(y===g)return!0;switch(typeof y){case"object":return f(g,y,b,A);case"function":return Object.keys(y).length>0?c(g,{...y},b,A):o.eq(g,y);default:return n.isObject(g)?typeof y=="string"?y==="":!0:o.eq(g,y)}}function f(g,y,b,A){if(y==null)return!0;if(Array.isArray(y))return h(g,y,b,A);if(y instanceof Map)return d(g,y,b,A);if(y instanceof Set)return p(g,y,b,A);const E=Object.keys(y);if(g==null)return E.length===0;if(E.length===0)return!0;if(A&&A.has(y))return A.get(y)===g;A&&A.set(y,g);try{for(let w=0;w<E.length;w++){const j=E[w];if(!a.isPrimitive(g)&&!(j in g)||y[j]===void 0&&g[j]!==void 0||y[j]===null&&g[j]!==null||!b(g[j],y[j],j,g,y,A))return!1}return!0}finally{A&&A.delete(y)}}function d(g,y,b,A){if(y.size===0)return!0;if(!(g instanceof Map))return!1;for(const[E,w]of y.entries()){const j=g.get(E);if(b(j,w,E,g,y,A)===!1)return!1}return!0}function h(g,y,b,A){if(y.length===0)return!0;if(!Array.isArray(g))return!1;const E=new Set;for(let w=0;w<y.length;w++){const j=y[w];let M=!1;for(let k=0;k<g.length;k++){if(E.has(k))continue;const N=g[k];let D=!1;if(b(N,j,w,g,y,A)&&(D=!0),D){E.add(k),M=!0;break}}if(!M)return!1}return!0}function p(g,y,b,A){return y.size===0?!0:g instanceof Set?h([...g],[...y],b,A):!1}e.isMatchWith=u,e.isSetMatch=p})(Gp)),Gp}var _w;function kv(){return _w||(_w=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Nz();function n(a,o){return t.isMatchWith(a,o,()=>{})}e.isMatch=n})(Yp)),Yp}var Fp={},Zp={},Qp={},Dw;function Rz(){return Dw||(Dw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Object.getOwnPropertySymbols(n).filter(a=>Object.prototype.propertyIsEnumerable.call(n,a))}e.getSymbols=t})(Qp)),Qp}var Wp={},zw;function oO(){return zw||(zw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null?n===void 0?"[object Undefined]":"[object Null]":Object.prototype.toString.call(n)}e.getTag=t})(Wp)),Wp}var Jp={},Pw;function lO(){return Pw||(Pw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t="[object RegExp]",n="[object String]",a="[object Number]",o="[object Boolean]",u="[object Arguments]",c="[object Symbol]",f="[object Date]",d="[object Map]",h="[object Set]",p="[object Array]",g="[object Function]",y="[object ArrayBuffer]",b="[object Object]",A="[object Error]",E="[object DataView]",w="[object Uint8Array]",j="[object Uint8ClampedArray]",M="[object Uint16Array]",k="[object Uint32Array]",N="[object BigUint64Array]",D="[object Int8Array]",$="[object Int16Array]",Y="[object Int32Array]",F="[object BigInt64Array]",W="[object Float32Array]",le="[object Float64Array]";e.argumentsTag=u,e.arrayBufferTag=y,e.arrayTag=p,e.bigInt64ArrayTag=F,e.bigUint64ArrayTag=N,e.booleanTag=o,e.dataViewTag=E,e.dateTag=f,e.errorTag=A,e.float32ArrayTag=W,e.float64ArrayTag=le,e.functionTag=g,e.int16ArrayTag=$,e.int32ArrayTag=Y,e.int8ArrayTag=D,e.mapTag=d,e.numberTag=a,e.objectTag=b,e.regexpTag=t,e.setTag=h,e.stringTag=n,e.symbolTag=c,e.uint16ArrayTag=M,e.uint32ArrayTag=k,e.uint8ArrayTag=w,e.uint8ClampedArrayTag=j})(Jp)),Jp}var em={},Nw;function Lz(){return Nw||(Nw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}e.isTypedArray=t})(em)),em}var Rw;function uO(){return Rw||(Rw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Rz(),n=oO(),a=lO(),o=aO(),u=Lz();function c(p,g){return f(p,void 0,p,new Map,g)}function f(p,g,y,b=new Map,A=void 0){const E=A?.(p,g,y,b);if(E!==void 0)return E;if(o.isPrimitive(p))return p;if(b.has(p))return b.get(p);if(Array.isArray(p)){const w=new Array(p.length);b.set(p,w);for(let j=0;j<p.length;j++)w[j]=f(p[j],j,y,b,A);return Object.hasOwn(p,"index")&&(w.index=p.index),Object.hasOwn(p,"input")&&(w.input=p.input),w}if(p instanceof Date)return new Date(p.getTime());if(p instanceof RegExp){const w=new RegExp(p.source,p.flags);return w.lastIndex=p.lastIndex,w}if(p instanceof Map){const w=new Map;b.set(p,w);for(const[j,M]of p)w.set(j,f(M,j,y,b,A));return w}if(p instanceof Set){const w=new Set;b.set(p,w);for(const j of p)w.add(f(j,void 0,y,b,A));return w}if(typeof Buffer<"u"&&Buffer.isBuffer(p))return p.subarray();if(u.isTypedArray(p)){const w=new(Object.getPrototypeOf(p)).constructor(p.length);b.set(p,w);for(let j=0;j<p.length;j++)w[j]=f(p[j],j,y,b,A);return w}if(p instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&p instanceof SharedArrayBuffer)return p.slice(0);if(p instanceof DataView){const w=new DataView(p.buffer.slice(0),p.byteOffset,p.byteLength);return b.set(p,w),d(w,p,y,b,A),w}if(typeof File<"u"&&p instanceof File){const w=new File([p],p.name,{type:p.type});return b.set(p,w),d(w,p,y,b,A),w}if(typeof Blob<"u"&&p instanceof Blob){const w=new Blob([p],{type:p.type});return b.set(p,w),d(w,p,y,b,A),w}if(p instanceof Error){const w=new p.constructor;return b.set(p,w),w.message=p.message,w.name=p.name,w.stack=p.stack,w.cause=p.cause,d(w,p,y,b,A),w}if(p instanceof Boolean){const w=new Boolean(p.valueOf());return b.set(p,w),d(w,p,y,b,A),w}if(p instanceof Number){const w=new Number(p.valueOf());return b.set(p,w),d(w,p,y,b,A),w}if(p instanceof String){const w=new String(p.valueOf());return b.set(p,w),d(w,p,y,b,A),w}if(typeof p=="object"&&h(p)){const w=Object.create(Object.getPrototypeOf(p));return b.set(p,w),d(w,p,y,b,A),w}return p}function d(p,g,y=p,b,A){const E=[...Object.keys(g),...t.getSymbols(g)];for(let w=0;w<E.length;w++){const j=E[w],M=Object.getOwnPropertyDescriptor(p,j);(M==null||M.writable)&&(p[j]=f(g[j],j,y,b,A))}}function h(p){switch(n.getTag(p)){case a.argumentsTag:case a.arrayTag:case a.arrayBufferTag:case a.dataViewTag:case a.booleanTag:case a.dateTag:case a.float32ArrayTag:case a.float64ArrayTag:case a.int8ArrayTag:case a.int16ArrayTag:case a.int32ArrayTag:case a.mapTag:case a.numberTag:case a.objectTag:case a.regexpTag:case a.setTag:case a.stringTag:case a.symbolTag:case a.uint8ArrayTag:case a.uint8ClampedArrayTag:case a.uint16ArrayTag:case a.uint32ArrayTag:return!0;default:return!1}}e.cloneDeepWith=c,e.cloneDeepWithImpl=f,e.copyProperties=d})(Zp)),Zp}var Lw;function $z(){return Lw||(Lw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=uO();function n(a){return t.cloneDeepWithImpl(a,void 0,a,new Map,void 0)}e.cloneDeep=n})(Fp)),Fp}var $w;function Uz(){return $w||($w=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=kv(),n=$z();function a(o){return o=n.cloneDeep(o),u=>t.isMatch(u,o)}e.matches=a})(Hp)),Hp}var tm={},nm={},rm={},Uw;function Bz(){return Uw||(Uw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=uO(),n=lO();function a(o,u){return t.cloneDeepWith(o,(c,f,d,h)=>{const p=u?.(c,f,d,h);if(p!==void 0)return p;if(typeof o=="object")switch(Object.prototype.toString.call(o)){case n.numberTag:case n.stringTag:case n.booleanTag:{const g=new o.constructor(o?.valueOf());return t.copyProperties(g,o),g}case n.argumentsTag:{const g={};return t.copyProperties(g,o),g.length=o.length,g[Symbol.iterator]=o[Symbol.iterator],g}default:return}})}e.cloneDeepWith=a})(rm)),rm}var Bw;function Iz(){return Bw||(Bw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Bz();function n(a){return t.cloneDeepWith(a)}e.cloneDeep=n})(nm)),nm}var am={},im={},Iw;function sO(){return Iw||(Iw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=/^(?:0|[1-9]\d*)$/;function n(a,o=Number.MAX_SAFE_INTEGER){switch(typeof a){case"number":return Number.isInteger(a)&&a>=0&&a<o;case"symbol":return!1;case"string":return t.test(a)}}e.isIndex=n})(im)),im}var om={},qw;function qz(){return qw||(qw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=oO();function n(a){return a!==null&&typeof a=="object"&&t.getTag(a)==="[object Arguments]"}e.isArguments=n})(om)),om}var Hw;function Hz(){return Hw||(Hw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=JA(),n=sO(),a=qz(),o=Ov();function u(c,f){let d;if(Array.isArray(f)?d=f:typeof f=="string"&&t.isDeepKey(f)&&c?.[f]==null?d=o.toPath(f):d=[f],d.length===0)return!1;let h=c;for(let p=0;p<d.length;p++){const g=d[p];if((h==null||!Object.hasOwn(h,g))&&!((Array.isArray(h)||a.isArguments(h))&&n.isIndex(g)&&g<h.length))return!1;h=h[g]}return!0}e.has=u})(am)),am}var Yw;function Yz(){return Yw||(Yw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=kv(),n=Av(),a=Iz(),o=Tv(),u=Hz();function c(f,d){switch(typeof f){case"object":{Object.is(f?.valueOf(),-0)&&(f="-0");break}case"number":{f=n.toKey(f);break}}return d=a.cloneDeep(d),function(h){const p=o.get(h,f);return p===void 0?u.has(h,f):d===void 0?p===void 0:t.isMatch(p,d)}}e.matchesProperty=c})(tm)),tm}var Gw;function Gz(){return Gw||(Gw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=nO(),n=Pz(),a=Uz(),o=Yz();function u(c){if(c==null)return t.identity;switch(typeof c){case"function":return c;case"object":return Array.isArray(c)&&c.length===2?o.matchesProperty(c[0],c[1]):a.matches(c);case"string":case"symbol":case"number":return n.property(c)}}e.iteratee=u})(Ip)),Ip}var Xw;function Xz(){return Xw||(Xw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=kz(),n=nO(),a=zz(),o=Gz();function u(c,f=n.identity){return a.isArrayLikeObject(c)?t.uniqBy(Array.from(c),o.iteratee(f)):[]}e.uniqBy=u})(Pp)),Pp}var lm,Kw;function Kz(){return Kw||(Kw=1,lm=Xz().uniqBy),lm}var Vz=Kz();const Vw=Si(Vz);function Fz(e,t,n){return t===!0?Vw(e,n):typeof t=="function"?Vw(e,t):e}var um={exports:{}},sm={},cm={exports:{}},fm={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fw;function Zz(){if(Fw)return fm;Fw=1;var e=pf();function t(g,y){return g===y&&(g!==0||1/g===1/y)||g!==g&&y!==y}var n=typeof Object.is=="function"?Object.is:t,a=e.useState,o=e.useEffect,u=e.useLayoutEffect,c=e.useDebugValue;function f(g,y){var b=y(),A=a({inst:{value:b,getSnapshot:y}}),E=A[0].inst,w=A[1];return u(function(){E.value=b,E.getSnapshot=y,d(E)&&w({inst:E})},[g,b,y]),o(function(){return d(E)&&w({inst:E}),g(function(){d(E)&&w({inst:E})})},[g]),c(b),b}function d(g){var y=g.getSnapshot;g=g.value;try{var b=y();return!n(g,b)}catch{return!0}}function h(g,y){return y()}var p=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?h:f;return fm.useSyncExternalStore=e.useSyncExternalStore!==void 0?e.useSyncExternalStore:p,fm}var Zw;function Qz(){return Zw||(Zw=1,cm.exports=Zz()),cm.exports}/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qw;function Wz(){if(Qw)return sm;Qw=1;var e=pf(),t=Qz();function n(h,p){return h===p&&(h!==0||1/h===1/p)||h!==h&&p!==p}var a=typeof Object.is=="function"?Object.is:n,o=t.useSyncExternalStore,u=e.useRef,c=e.useEffect,f=e.useMemo,d=e.useDebugValue;return sm.useSyncExternalStoreWithSelector=function(h,p,g,y,b){var A=u(null);if(A.current===null){var E={hasValue:!1,value:null};A.current=E}else E=A.current;A=f(function(){function j($){if(!M){if(M=!0,k=$,$=y($),b!==void 0&&E.hasValue){var Y=E.value;if(b(Y,$))return N=Y}return N=$}if(Y=N,a(k,$))return Y;var F=y($);return b!==void 0&&b(Y,F)?(k=$,Y):(k=$,N=F)}var M=!1,k,N,D=g===void 0?null:g;return[function(){return j(p())},D===null?void 0:function(){return j(D())}]},[p,g,y,b]);var w=o(h,A[0],A[1]);return c(function(){E.hasValue=!0,E.value=w},[w]),d(w),w},sm}var Ww;function Jz(){return Ww||(Ww=1,um.exports=Wz()),um.exports}var eP=Jz(),_v=x.createContext(null),tP=e=>e,Kt=()=>{var e=x.useContext(_v);return e?e.store.dispatch:tP},Tc=()=>{},nP=()=>Tc,rP=(e,t)=>e===t;function ge(e){var t=x.useContext(_v);return eP.useSyncExternalStoreWithSelector(t?t.subscription.addNestedSub:nP,t?t.store.getState:Tc,t?t.store.getState:Tc,t?e:Tc,rP)}function aP(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function iP(e,t=`expected an object, instead received ${typeof e}`){if(typeof e!="object")throw new TypeError(t)}function oP(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){const n=e.map(a=>typeof a=="function"?`function ${a.name||"unnamed"}()`:typeof a).join(", ");throw new TypeError(`${t}[${n}]`)}}var Jw=e=>Array.isArray(e)?e:[e];function lP(e){const t=Array.isArray(e[0])?e[0]:e;return oP(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function uP(e,t){const n=[],{length:a}=e;for(let o=0;o<a;o++)n.push(e[o].apply(null,t));return n}var sP=class{constructor(e){this.value=e}deref(){return this.value}},cP=typeof WeakRef<"u"?WeakRef:sP,fP=0,eS=1;function Js(){return{s:fP,v:void 0,o:null,p:null}}function cO(e,t={}){let n=Js();const{resultEqualityCheck:a}=t;let o,u=0;function c(){let f=n;const{length:d}=arguments;for(let g=0,y=d;g<y;g++){const b=arguments[g];if(typeof b=="function"||typeof b=="object"&&b!==null){let A=f.o;A===null&&(f.o=A=new WeakMap);const E=A.get(b);E===void 0?(f=Js(),A.set(b,f)):f=E}else{let A=f.p;A===null&&(f.p=A=new Map);const E=A.get(b);E===void 0?(f=Js(),A.set(b,f)):f=E}}const h=f;let p;if(f.s===eS)p=f.v;else if(p=e.apply(null,arguments),u++,a){const g=o?.deref?.()??o;g!=null&&a(g,p)&&(p=g,u!==0&&u--),o=typeof p=="object"&&p!==null||typeof p=="function"?new cP(p):p}return h.s=eS,h.v=p,p}return c.clearCache=()=>{n=Js(),c.resetResultsCount()},c.resultsCount=()=>u,c.resetResultsCount=()=>{u=0},c}function dP(e,...t){const n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,a=(...o)=>{let u=0,c=0,f,d={},h=o.pop();typeof h=="object"&&(d=h,h=o.pop()),aP(h,`createSelector expects an output function after the inputs, but received: [${typeof h}]`);const p={...n,...d},{memoize:g,memoizeOptions:y=[],argsMemoize:b=cO,argsMemoizeOptions:A=[]}=p,E=Jw(y),w=Jw(A),j=lP(o),M=g(function(){return u++,h.apply(null,arguments)},...E),k=b(function(){c++;const D=uP(j,arguments);return f=M.apply(null,D),f},...w);return Object.assign(k,{resultFunc:h,memoizedResultFunc:M,dependencies:j,dependencyRecomputations:()=>c,resetDependencyRecomputations:()=>{c=0},lastResult:()=>f,recomputations:()=>u,resetRecomputations:()=>{u=0},memoize:g,argsMemoize:b})};return Object.assign(a,{withTypes:()=>a}),a}var G=dP(cO),hP=Object.assign((e,t=G)=>{iP(e,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`);const n=Object.keys(e),a=n.map(u=>e[u]);return t(a,(...u)=>u.reduce((c,f,d)=>(c[n[d]]=f,c),{}))},{withTypes:()=>hP}),dm={},hm={},pm={},tS;function pP(){return tS||(tS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(a){return typeof a=="symbol"?1:a===null?2:a===void 0?3:a!==a?4:0}const n=(a,o,u)=>{if(a!==o){const c=t(a),f=t(o);if(c===f&&c===0){if(a<o)return u==="desc"?1:-1;if(a>o)return u==="desc"?-1:1}return u==="desc"?f-c:c-f}return 0};e.compareValues=n})(pm)),pm}var mm={},gm={},nS;function fO(){return nS||(nS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="symbol"||n instanceof Symbol}e.isSymbol=t})(gm)),gm}var rS;function mP(){return rS||(rS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=fO(),n=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,a=/^\w*$/;function o(u,c){return Array.isArray(u)?!1:typeof u=="number"||typeof u=="boolean"||u==null||t.isSymbol(u)?!0:typeof u=="string"&&(a.test(u)||!n.test(u))||c!=null&&Object.hasOwn(c,u)}e.isKey=o})(mm)),mm}var aS;function gP(){return aS||(aS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=pP(),n=mP(),a=Ov();function o(u,c,f,d){if(u==null)return[];f=d?void 0:f,Array.isArray(u)||(u=Object.values(u)),Array.isArray(c)||(c=c==null?[null]:[c]),c.length===0&&(c=[null]),Array.isArray(f)||(f=f==null?[]:[f]),f=f.map(b=>String(b));const h=(b,A)=>{let E=b;for(let w=0;w<A.length&&E!=null;++w)E=E[A[w]];return E},p=(b,A)=>A==null||b==null?A:typeof b=="object"&&"key"in b?Object.hasOwn(A,b.key)?A[b.key]:h(A,b.path):typeof b=="function"?b(A):Array.isArray(b)?h(A,b):typeof A=="object"?A[b]:A,g=c.map(b=>(Array.isArray(b)&&b.length===1&&(b=b[0]),b==null||typeof b=="function"||Array.isArray(b)||n.isKey(b)?b:{key:b,path:a.toPath(b)}));return u.map(b=>({original:b,criteria:g.map(A=>p(A,b))})).slice().sort((b,A)=>{for(let E=0;E<g.length;E++){const w=t.compareValues(b.criteria[E],A.criteria[E],f[E]);if(w!==0)return w}return 0}).map(b=>b.original)}e.orderBy=o})(hm)),hm}var vm={},iS;function vP(){return iS||(iS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a=1){const o=[],u=Math.floor(a),c=(f,d)=>{for(let h=0;h<f.length;h++){const p=f[h];Array.isArray(p)&&d<u?c(p,d+1):o.push(p)}};return c(n,0),o}e.flatten=t})(vm)),vm}var ym={},oS;function dO(){return oS||(oS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=sO(),n=Mv(),a=rO(),o=iO();function u(c,f,d){return a.isObject(d)&&(typeof f=="number"&&n.isArrayLike(d)&&t.isIndex(f)&&f<d.length||typeof f=="string"&&f in d)?o.eq(d[f],c):!1}e.isIterateeCall=u})(ym)),ym}var lS;function yP(){return lS||(lS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=gP(),n=vP(),a=dO();function o(u,...c){const f=c.length;return f>1&&a.isIterateeCall(u,c[0],c[1])?c=[]:f>2&&a.isIterateeCall(c[0],c[1],c[2])&&(c=[c[0]]),t.orderBy(u,n.flatten(c),["asc"])}e.sortBy=o})(dm)),dm}var bm,uS;function bP(){return uS||(uS=1,bm=yP().sortBy),bm}var xP=bP();const Af=Si(xP);var hO=e=>e.legend.settings,wP=e=>e.legend.size,SP=e=>e.legend.payload;G([SP,hO],(e,t)=>{var{itemSorter:n}=t,a=e.flat(1);return n?Af(a,n):a});var ec=1;function EP(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],[t,n]=x.useState({height:0,left:0,top:0,width:0}),a=x.useCallback(o=>{if(o!=null){var u=o.getBoundingClientRect(),c={height:u.height,left:u.left,top:u.top,width:u.width};(Math.abs(c.height-t.height)>ec||Math.abs(c.left-t.left)>ec||Math.abs(c.top-t.top)>ec||Math.abs(c.width-t.width)>ec)&&n({height:c.height,left:c.left,top:c.top,width:c.width})}},[t.width,t.height,t.top,t.left,...e]);return[t,a]}function $t(e){return`Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var AP=typeof Symbol=="function"&&Symbol.observable||"@@observable",sS=AP,xm=()=>Math.random().toString(36).substring(7).split("").join("."),OP={INIT:`@@redux/INIT${xm()}`,REPLACE:`@@redux/REPLACE${xm()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${xm()}`},Pc=OP;function Dv(e){if(typeof e!="object"||e===null)return!1;let t=e;for(;Object.getPrototypeOf(t)!==null;)t=Object.getPrototypeOf(t);return Object.getPrototypeOf(e)===t||Object.getPrototypeOf(e)===null}function pO(e,t,n){if(typeof e!="function")throw new Error($t(2));if(typeof t=="function"&&typeof n=="function"||typeof n=="function"&&typeof arguments[3]=="function")throw new Error($t(0));if(typeof t=="function"&&typeof n>"u"&&(n=t,t=void 0),typeof n<"u"){if(typeof n!="function")throw new Error($t(1));return n(pO)(e,t)}let a=e,o=t,u=new Map,c=u,f=0,d=!1;function h(){c===u&&(c=new Map,u.forEach((w,j)=>{c.set(j,w)}))}function p(){if(d)throw new Error($t(3));return o}function g(w){if(typeof w!="function")throw new Error($t(4));if(d)throw new Error($t(5));let j=!0;h();const M=f++;return c.set(M,w),function(){if(j){if(d)throw new Error($t(6));j=!1,h(),c.delete(M),u=null}}}function y(w){if(!Dv(w))throw new Error($t(7));if(typeof w.type>"u")throw new Error($t(8));if(typeof w.type!="string")throw new Error($t(17));if(d)throw new Error($t(9));try{d=!0,o=a(o,w)}finally{d=!1}return(u=c).forEach(M=>{M()}),w}function b(w){if(typeof w!="function")throw new Error($t(10));a=w,y({type:Pc.REPLACE})}function A(){const w=g;return{subscribe(j){if(typeof j!="object"||j===null)throw new Error($t(11));function M(){const N=j;N.next&&N.next(p())}return M(),{unsubscribe:w(M)}},[sS](){return this}}}return y({type:Pc.INIT}),{dispatch:y,subscribe:g,getState:p,replaceReducer:b,[sS]:A}}function TP(e){Object.keys(e).forEach(t=>{const n=e[t];if(typeof n(void 0,{type:Pc.INIT})>"u")throw new Error($t(12));if(typeof n(void 0,{type:Pc.PROBE_UNKNOWN_ACTION()})>"u")throw new Error($t(13))})}function mO(e){const t=Object.keys(e),n={};for(let u=0;u<t.length;u++){const c=t[u];typeof e[c]=="function"&&(n[c]=e[c])}const a=Object.keys(n);let o;try{TP(n)}catch(u){o=u}return function(c={},f){if(o)throw o;let d=!1;const h={};for(let p=0;p<a.length;p++){const g=a[p],y=n[g],b=c[g],A=y(b,f);if(typeof A>"u")throw f&&f.type,new Error($t(14));h[g]=A,d=d||A!==b}return d=d||a.length!==Object.keys(c).length,d?h:c}}function Nc(...e){return e.length===0?t=>t:e.length===1?e[0]:e.reduce((t,n)=>(...a)=>t(n(...a)))}function jP(...e){return t=>(n,a)=>{const o=t(n,a);let u=()=>{throw new Error($t(15))};const c={getState:o.getState,dispatch:(d,...h)=>u(d,...h)},f=e.map(d=>d(c));return u=Nc(...f)(o.dispatch),{...o,dispatch:u}}}function gO(e){return Dv(e)&&"type"in e&&typeof e.type=="string"}var vO=Symbol.for("immer-nothing"),cS=Symbol.for("immer-draftable"),An=Symbol.for("immer-state");function tr(e,...t){throw new Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)}var Ao=Object.getPrototypeOf;function mi(e){return!!e&&!!e[An]}function Fr(e){return e?yO(e)||Array.isArray(e)||!!e[cS]||!!e.constructor?.[cS]||yu(e)||Tf(e):!1}var CP=Object.prototype.constructor.toString();function yO(e){if(!e||typeof e!="object")return!1;const t=Ao(e);if(t===null)return!0;const n=Object.hasOwnProperty.call(t,"constructor")&&t.constructor;return n===Object?!0:typeof n=="function"&&Function.toString.call(n)===CP}function Rc(e,t){Of(e)===0?Reflect.ownKeys(e).forEach(n=>{t(n,e[n],e)}):e.forEach((n,a)=>t(a,n,e))}function Of(e){const t=e[An];return t?t.type_:Array.isArray(e)?1:yu(e)?2:Tf(e)?3:0}function mg(e,t){return Of(e)===2?e.has(t):Object.prototype.hasOwnProperty.call(e,t)}function bO(e,t,n){const a=Of(e);a===2?e.set(t,n):a===3?e.add(n):e[t]=n}function MP(e,t){return e===t?e!==0||1/e===1/t:e!==e&&t!==t}function yu(e){return e instanceof Map}function Tf(e){return e instanceof Set}function oi(e){return e.copy_||e.base_}function gg(e,t){if(yu(e))return new Map(e);if(Tf(e))return new Set(e);if(Array.isArray(e))return Array.prototype.slice.call(e);const n=yO(e);if(t===!0||t==="class_only"&&!n){const a=Object.getOwnPropertyDescriptors(e);delete a[An];let o=Reflect.ownKeys(a);for(let u=0;u<o.length;u++){const c=o[u],f=a[c];f.writable===!1&&(f.writable=!0,f.configurable=!0),(f.get||f.set)&&(a[c]={configurable:!0,writable:!0,enumerable:f.enumerable,value:e[c]})}return Object.create(Ao(e),a)}else{const a=Ao(e);if(a!==null&&n)return{...e};const o=Object.create(a);return Object.assign(o,e)}}function zv(e,t=!1){return jf(e)||mi(e)||!Fr(e)||(Of(e)>1&&Object.defineProperties(e,{set:{value:tc},add:{value:tc},clear:{value:tc},delete:{value:tc}}),Object.freeze(e),t&&Object.values(e).forEach(n=>zv(n,!0))),e}function tc(){tr(2)}function jf(e){return Object.isFrozen(e)}var kP={};function gi(e){const t=kP[e];return t||tr(0,e),t}var ou;function xO(){return ou}function _P(e,t){return{drafts_:[],parent_:e,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0}}function fS(e,t){t&&(gi("Patches"),e.patches_=[],e.inversePatches_=[],e.patchListener_=t)}function vg(e){yg(e),e.drafts_.forEach(DP),e.drafts_=null}function yg(e){e===ou&&(ou=e.parent_)}function dS(e){return ou=_P(ou,e)}function DP(e){const t=e[An];t.type_===0||t.type_===1?t.revoke_():t.revoked_=!0}function hS(e,t){t.unfinalizedDrafts_=t.drafts_.length;const n=t.drafts_[0];return e!==void 0&&e!==n?(n[An].modified_&&(vg(t),tr(4)),Fr(e)&&(e=Lc(t,e),t.parent_||$c(t,e)),t.patches_&&gi("Patches").generateReplacementPatches_(n[An].base_,e,t.patches_,t.inversePatches_)):e=Lc(t,n,[]),vg(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),e!==vO?e:void 0}function Lc(e,t,n){if(jf(t))return t;const a=t[An];if(!a)return Rc(t,(o,u)=>pS(e,a,t,o,u,n)),t;if(a.scope_!==e)return t;if(!a.modified_)return $c(e,a.base_,!0),a.base_;if(!a.finalized_){a.finalized_=!0,a.scope_.unfinalizedDrafts_--;const o=a.copy_;let u=o,c=!1;a.type_===3&&(u=new Set(o),o.clear(),c=!0),Rc(u,(f,d)=>pS(e,a,o,f,d,n,c)),$c(e,o,!1),n&&e.patches_&&gi("Patches").generatePatches_(a,n,e.patches_,e.inversePatches_)}return a.copy_}function pS(e,t,n,a,o,u,c){if(mi(o)){const f=u&&t&&t.type_!==3&&!mg(t.assigned_,a)?u.concat(a):void 0,d=Lc(e,o,f);if(bO(n,a,d),mi(d))e.canAutoFreeze_=!1;else return}else c&&n.add(o);if(Fr(o)&&!jf(o)){if(!e.immer_.autoFreeze_&&e.unfinalizedDrafts_<1)return;Lc(e,o),(!t||!t.scope_.parent_)&&typeof a!="symbol"&&(yu(n)?n.has(a):Object.prototype.propertyIsEnumerable.call(n,a))&&$c(e,o)}}function $c(e,t,n=!1){!e.parent_&&e.immer_.autoFreeze_&&e.canAutoFreeze_&&zv(t,n)}function zP(e,t){const n=Array.isArray(e),a={type_:n?1:0,scope_:t?t.scope_:xO(),modified_:!1,finalized_:!1,assigned_:{},parent_:t,base_:e,draft_:null,copy_:null,revoke_:null,isManual_:!1};let o=a,u=Pv;n&&(o=[a],u=lu);const{revoke:c,proxy:f}=Proxy.revocable(o,u);return a.draft_=f,a.revoke_=c,f}var Pv={get(e,t){if(t===An)return e;const n=oi(e);if(!mg(n,t))return PP(e,n,t);const a=n[t];return e.finalized_||!Fr(a)?a:a===wm(e.base_,t)?(Sm(e),e.copy_[t]=xg(a,e)):a},has(e,t){return t in oi(e)},ownKeys(e){return Reflect.ownKeys(oi(e))},set(e,t,n){const a=wO(oi(e),t);if(a?.set)return a.set.call(e.draft_,n),!0;if(!e.modified_){const o=wm(oi(e),t),u=o?.[An];if(u&&u.base_===n)return e.copy_[t]=n,e.assigned_[t]=!1,!0;if(MP(n,o)&&(n!==void 0||mg(e.base_,t)))return!0;Sm(e),bg(e)}return e.copy_[t]===n&&(n!==void 0||t in e.copy_)||Number.isNaN(n)&&Number.isNaN(e.copy_[t])||(e.copy_[t]=n,e.assigned_[t]=!0),!0},deleteProperty(e,t){return wm(e.base_,t)!==void 0||t in e.base_?(e.assigned_[t]=!1,Sm(e),bg(e)):delete e.assigned_[t],e.copy_&&delete e.copy_[t],!0},getOwnPropertyDescriptor(e,t){const n=oi(e),a=Reflect.getOwnPropertyDescriptor(n,t);return a&&{writable:!0,configurable:e.type_!==1||t!=="length",enumerable:a.enumerable,value:n[t]}},defineProperty(){tr(11)},getPrototypeOf(e){return Ao(e.base_)},setPrototypeOf(){tr(12)}},lu={};Rc(Pv,(e,t)=>{lu[e]=function(){return arguments[0]=arguments[0][0],t.apply(this,arguments)}});lu.deleteProperty=function(e,t){return lu.set.call(this,e,t,void 0)};lu.set=function(e,t,n){return Pv.set.call(this,e[0],t,n,e[0])};function wm(e,t){const n=e[An];return(n?oi(n):e)[t]}function PP(e,t,n){const a=wO(t,n);return a?"value"in a?a.value:a.get?.call(e.draft_):void 0}function wO(e,t){if(!(t in e))return;let n=Ao(e);for(;n;){const a=Object.getOwnPropertyDescriptor(n,t);if(a)return a;n=Ao(n)}}function bg(e){e.modified_||(e.modified_=!0,e.parent_&&bg(e.parent_))}function Sm(e){e.copy_||(e.copy_=gg(e.base_,e.scope_.immer_.useStrictShallowCopy_))}var NP=class{constructor(e){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.produce=(t,n,a)=>{if(typeof t=="function"&&typeof n!="function"){const u=n;n=t;const c=this;return function(d=u,...h){return c.produce(d,p=>n.call(this,p,...h))}}typeof n!="function"&&tr(6),a!==void 0&&typeof a!="function"&&tr(7);let o;if(Fr(t)){const u=dS(this),c=xg(t,void 0);let f=!0;try{o=n(c),f=!1}finally{f?vg(u):yg(u)}return fS(u,a),hS(o,u)}else if(!t||typeof t!="object"){if(o=n(t),o===void 0&&(o=t),o===vO&&(o=void 0),this.autoFreeze_&&zv(o,!0),a){const u=[],c=[];gi("Patches").generateReplacementPatches_(t,o,u,c),a(u,c)}return o}else tr(1,t)},this.produceWithPatches=(t,n)=>{if(typeof t=="function")return(c,...f)=>this.produceWithPatches(c,d=>t(d,...f));let a,o;return[this.produce(t,n,(c,f)=>{a=c,o=f}),a,o]},typeof e?.autoFreeze=="boolean"&&this.setAutoFreeze(e.autoFreeze),typeof e?.useStrictShallowCopy=="boolean"&&this.setUseStrictShallowCopy(e.useStrictShallowCopy)}createDraft(e){Fr(e)||tr(8),mi(e)&&(e=Yr(e));const t=dS(this),n=xg(e,void 0);return n[An].isManual_=!0,yg(t),n}finishDraft(e,t){const n=e&&e[An];(!n||!n.isManual_)&&tr(9);const{scope_:a}=n;return fS(a,t),hS(void 0,a)}setAutoFreeze(e){this.autoFreeze_=e}setUseStrictShallowCopy(e){this.useStrictShallowCopy_=e}applyPatches(e,t){let n;for(n=t.length-1;n>=0;n--){const o=t[n];if(o.path.length===0&&o.op==="replace"){e=o.value;break}}n>-1&&(t=t.slice(n+1));const a=gi("Patches").applyPatches_;return mi(e)?a(e,t):this.produce(e,o=>a(o,t))}};function xg(e,t){const n=yu(e)?gi("MapSet").proxyMap_(e,t):Tf(e)?gi("MapSet").proxySet_(e,t):zP(e,t);return(t?t.scope_:xO()).drafts_.push(n),n}function Yr(e){return mi(e)||tr(10,e),SO(e)}function SO(e){if(!Fr(e)||jf(e))return e;const t=e[An];let n;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,n=gg(e,t.scope_.immer_.useStrictShallowCopy_)}else n=gg(e,!0);return Rc(n,(a,o)=>{bO(n,a,SO(o))}),t&&(t.finalized_=!1),n}var RP=new NP,EO=RP.produce;function AO(e){return({dispatch:n,getState:a})=>o=>u=>typeof u=="function"?u(n,a,e):o(u)}var LP=AO(),$P=AO,UP=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?Nc:Nc.apply(null,arguments)};function qn(e,t){function n(...a){if(t){let o=t(...a);if(!o)throw new Error(En(0));return{type:e,payload:o.payload,..."meta"in o&&{meta:o.meta},..."error"in o&&{error:o.error}}}return{type:e,payload:a[0]}}return n.toString=()=>`${e}`,n.type=e,n.match=a=>gO(a)&&a.type===e,n}var OO=class Jl extends Array{constructor(...t){super(...t),Object.setPrototypeOf(this,Jl.prototype)}static get[Symbol.species](){return Jl}concat(...t){return super.concat.apply(this,t)}prepend(...t){return t.length===1&&Array.isArray(t[0])?new Jl(...t[0].concat(this)):new Jl(...t.concat(this))}};function mS(e){return Fr(e)?EO(e,()=>{}):e}function nc(e,t,n){return e.has(t)?e.get(t):e.set(t,n(t)).get(t)}function BP(e){return typeof e=="boolean"}var IP=()=>function(t){const{thunk:n=!0,immutableCheck:a=!0,serializableCheck:o=!0,actionCreatorCheck:u=!0}=t??{};let c=new OO;return n&&(BP(n)?c.push(LP):c.push($P(n.extraArgument))),c},TO="RTK_autoBatch",Qt=()=>e=>({payload:e,meta:{[TO]:!0}}),gS=e=>t=>{setTimeout(t,e)},jO=(e={type:"raf"})=>t=>(...n)=>{const a=t(...n);let o=!0,u=!1,c=!1;const f=new Set,d=e.type==="tick"?queueMicrotask:e.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:gS(10):e.type==="callback"?e.queueNotification:gS(e.timeout),h=()=>{c=!1,u&&(u=!1,f.forEach(p=>p()))};return Object.assign({},a,{subscribe(p){const g=()=>o&&p(),y=a.subscribe(g);return f.add(p),()=>{y(),f.delete(p)}},dispatch(p){try{return o=!p?.meta?.[TO],u=!o,u&&(c||(c=!0,d(h))),a.dispatch(p)}finally{o=!0}}})},qP=e=>function(n){const{autoBatch:a=!0}=n??{};let o=new OO(e);return a&&o.push(jO(typeof a=="object"?a:void 0)),o};function HP(e){const t=IP(),{reducer:n=void 0,middleware:a,devTools:o=!0,preloadedState:u=void 0,enhancers:c=void 0}=e||{};let f;if(typeof n=="function")f=n;else if(Dv(n))f=mO(n);else throw new Error(En(1));let d;typeof a=="function"?d=a(t):d=t();let h=Nc;o&&(h=UP({trace:!1,...typeof o=="object"&&o}));const p=jP(...d),g=qP(p);let y=typeof c=="function"?c(g):g();const b=h(...y);return pO(f,u,b)}function CO(e){const t={},n=[];let a;const o={addCase(u,c){const f=typeof u=="string"?u:u.type;if(!f)throw new Error(En(28));if(f in t)throw new Error(En(29));return t[f]=c,o},addAsyncThunk(u,c){return c.pending&&(t[u.pending.type]=c.pending),c.rejected&&(t[u.rejected.type]=c.rejected),c.fulfilled&&(t[u.fulfilled.type]=c.fulfilled),c.settled&&n.push({matcher:u.settled,reducer:c.settled}),o},addMatcher(u,c){return n.push({matcher:u,reducer:c}),o},addDefaultCase(u){return a=u,o}};return e(o),[t,n,a]}function YP(e){return typeof e=="function"}function GP(e,t){let[n,a,o]=CO(t),u;if(YP(e))u=()=>mS(e());else{const f=mS(e);u=()=>f}function c(f=u(),d){let h=[n[d.type],...a.filter(({matcher:p})=>p(d)).map(({reducer:p})=>p)];return h.filter(p=>!!p).length===0&&(h=[o]),h.reduce((p,g)=>{if(g)if(mi(p)){const b=g(p,d);return b===void 0?p:b}else{if(Fr(p))return EO(p,y=>g(y,d));{const y=g(p,d);if(y===void 0){if(p===null)return p;throw Error("A case reducer on a non-draftable value must not return undefined")}return y}}return p},f)}return c.getInitialState=u,c}var XP="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",KP=(e=21)=>{let t="",n=e;for(;n--;)t+=XP[Math.random()*64|0];return t},VP=Symbol.for("rtk-slice-createasyncthunk");function FP(e,t){return`${e}/${t}`}function ZP({creators:e}={}){const t=e?.asyncThunk?.[VP];return function(a){const{name:o,reducerPath:u=o}=a;if(!o)throw new Error(En(11));const c=(typeof a.reducers=="function"?a.reducers(WP()):a.reducers)||{},f=Object.keys(c),d={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},h={addCase(k,N){const D=typeof k=="string"?k:k.type;if(!D)throw new Error(En(12));if(D in d.sliceCaseReducersByType)throw new Error(En(13));return d.sliceCaseReducersByType[D]=N,h},addMatcher(k,N){return d.sliceMatchers.push({matcher:k,reducer:N}),h},exposeAction(k,N){return d.actionCreators[k]=N,h},exposeCaseReducer(k,N){return d.sliceCaseReducersByName[k]=N,h}};f.forEach(k=>{const N=c[k],D={reducerName:k,type:FP(o,k),createNotation:typeof a.reducers=="function"};e8(N)?n8(D,N,h,t):JP(D,N,h)});function p(){const[k={},N=[],D=void 0]=typeof a.extraReducers=="function"?CO(a.extraReducers):[a.extraReducers],$={...k,...d.sliceCaseReducersByType};return GP(a.initialState,Y=>{for(let F in $)Y.addCase(F,$[F]);for(let F of d.sliceMatchers)Y.addMatcher(F.matcher,F.reducer);for(let F of N)Y.addMatcher(F.matcher,F.reducer);D&&Y.addDefaultCase(D)})}const g=k=>k,y=new Map,b=new WeakMap;let A;function E(k,N){return A||(A=p()),A(k,N)}function w(){return A||(A=p()),A.getInitialState()}function j(k,N=!1){function D(Y){let F=Y[k];return typeof F>"u"&&N&&(F=nc(b,D,w)),F}function $(Y=g){const F=nc(y,N,()=>new WeakMap);return nc(F,Y,()=>{const W={};for(const[le,te]of Object.entries(a.selectors??{}))W[le]=QP(te,Y,()=>nc(b,Y,w),N);return W})}return{reducerPath:k,getSelectors:$,get selectors(){return $(D)},selectSlice:D}}const M={name:o,reducer:E,actions:d.actionCreators,caseReducers:d.sliceCaseReducersByName,getInitialState:w,...j(u),injectInto(k,{reducerPath:N,...D}={}){const $=N??u;return k.inject({reducerPath:$,reducer:E},D),{...M,...j($,!0)}}};return M}}function QP(e,t,n,a){function o(u,...c){let f=t(u);return typeof f>"u"&&a&&(f=n()),e(f,...c)}return o.unwrapped=e,o}var On=ZP();function WP(){function e(t,n){return{_reducerDefinitionType:"asyncThunk",payloadCreator:t,...n}}return e.withTypes=()=>e,{reducer(t){return Object.assign({[t.name](...n){return t(...n)}}[t.name],{_reducerDefinitionType:"reducer"})},preparedReducer(t,n){return{_reducerDefinitionType:"reducerWithPrepare",prepare:t,reducer:n}},asyncThunk:e}}function JP({type:e,reducerName:t,createNotation:n},a,o){let u,c;if("reducer"in a){if(n&&!t8(a))throw new Error(En(17));u=a.reducer,c=a.prepare}else u=a;o.addCase(e,u).exposeCaseReducer(t,u).exposeAction(t,c?qn(e,c):qn(e))}function e8(e){return e._reducerDefinitionType==="asyncThunk"}function t8(e){return e._reducerDefinitionType==="reducerWithPrepare"}function n8({type:e,reducerName:t},n,a,o){if(!o)throw new Error(En(18));const{payloadCreator:u,fulfilled:c,pending:f,rejected:d,settled:h,options:p}=n,g=o(e,u,p);a.exposeAction(t,g),c&&a.addCase(g.fulfilled,c),f&&a.addCase(g.pending,f),d&&a.addCase(g.rejected,d),h&&a.addMatcher(g.settled,h),a.exposeCaseReducer(t,{fulfilled:c||rc,pending:f||rc,rejected:d||rc,settled:h||rc})}function rc(){}var r8="task",MO="listener",kO="completed",Nv="cancelled",a8=`task-${Nv}`,i8=`task-${kO}`,wg=`${MO}-${Nv}`,o8=`${MO}-${kO}`,Cf=class{constructor(e){ln(this,"name","TaskAbortError");ln(this,"message");this.code=e,this.message=`${r8} ${Nv} (reason: ${e})`}},Rv=(e,t)=>{if(typeof e!="function")throw new TypeError(En(32))},Uc=()=>{},_O=(e,t=Uc)=>(e.catch(t),e),DO=(e,t)=>(e.addEventListener("abort",t,{once:!0}),()=>e.removeEventListener("abort",t)),fi=(e,t)=>{const n=e.signal;n.aborted||("reason"in n||Object.defineProperty(n,"reason",{enumerable:!0,value:t,configurable:!0,writable:!0}),e.abort(t))},di=e=>{if(e.aborted){const{reason:t}=e;throw new Cf(t)}};function zO(e,t){let n=Uc;return new Promise((a,o)=>{const u=()=>o(new Cf(e.reason));if(e.aborted){u();return}n=DO(e,u),t.finally(()=>n()).then(a,o)}).finally(()=>{n=Uc})}var l8=async(e,t)=>{try{return await Promise.resolve(),{status:"ok",value:await e()}}catch(n){return{status:n instanceof Cf?"cancelled":"rejected",error:n}}finally{t?.()}},Bc=e=>t=>_O(zO(e,t).then(n=>(di(e),n))),PO=e=>{const t=Bc(e);return n=>t(new Promise(a=>setTimeout(a,n)))},{assign:bo}=Object,vS={},Lv="listenerMiddleware",u8=(e,t)=>{const n=a=>DO(e,()=>fi(a,e.reason));return(a,o)=>{Rv(a);const u=new AbortController;n(u);const c=l8(async()=>{di(e),di(u.signal);const f=await a({pause:Bc(u.signal),delay:PO(u.signal),signal:u.signal});return di(u.signal),f},()=>fi(u,i8));return o?.autoJoin&&t.push(c.catch(Uc)),{result:Bc(e)(c),cancel(){fi(u,a8)}}}},s8=(e,t)=>{const n=async(a,o)=>{di(t);let u=()=>{};const f=[new Promise((d,h)=>{let p=e({predicate:a,effect:(g,y)=>{y.unsubscribe(),d([g,y.getState(),y.getOriginalState()])}});u=()=>{p(),h()}})];o!=null&&f.push(new Promise(d=>setTimeout(d,o,null)));try{const d=await zO(t,Promise.race(f));return di(t),d}finally{u()}};return(a,o)=>_O(n(a,o))},NO=e=>{let{type:t,actionCreator:n,matcher:a,predicate:o,effect:u}=e;if(t)o=qn(t).match;else if(n)t=n.type,o=n.match;else if(a)o=a;else if(!o)throw new Error(En(21));return Rv(u),{predicate:o,type:t,effect:u}},RO=bo(e=>{const{type:t,predicate:n,effect:a}=NO(e);return{id:KP(),effect:a,type:t,predicate:n,pending:new Set,unsubscribe:()=>{throw new Error(En(22))}}},{withTypes:()=>RO}),yS=(e,t)=>{const{type:n,effect:a,predicate:o}=NO(t);return Array.from(e.values()).find(u=>(typeof n=="string"?u.type===n:u.predicate===o)&&u.effect===a)},Sg=e=>{e.pending.forEach(t=>{fi(t,wg)})},c8=(e,t)=>()=>{for(const n of t.keys())Sg(n);e.clear()},bS=(e,t,n)=>{try{e(t,n)}catch(a){setTimeout(()=>{throw a},0)}},LO=bo(qn(`${Lv}/add`),{withTypes:()=>LO}),f8=qn(`${Lv}/removeAll`),$O=bo(qn(`${Lv}/remove`),{withTypes:()=>$O}),d8=(...e)=>{},bu=(e={})=>{const t=new Map,n=new Map,a=b=>{const A=n.get(b)??0;n.set(b,A+1)},o=b=>{const A=n.get(b)??1;A===1?n.delete(b):n.set(b,A-1)},{extra:u,onError:c=d8}=e;Rv(c);const f=b=>(b.unsubscribe=()=>t.delete(b.id),t.set(b.id,b),A=>{b.unsubscribe(),A?.cancelActive&&Sg(b)}),d=b=>{const A=yS(t,b)??RO(b);return f(A)};bo(d,{withTypes:()=>d});const h=b=>{const A=yS(t,b);return A&&(A.unsubscribe(),b.cancelActive&&Sg(A)),!!A};bo(h,{withTypes:()=>h});const p=async(b,A,E,w)=>{const j=new AbortController,M=s8(d,j.signal),k=[];try{b.pending.add(j),a(b),await Promise.resolve(b.effect(A,bo({},E,{getOriginalState:w,condition:(N,D)=>M(N,D).then(Boolean),take:M,delay:PO(j.signal),pause:Bc(j.signal),extra:u,signal:j.signal,fork:u8(j.signal,k),unsubscribe:b.unsubscribe,subscribe:()=>{t.set(b.id,b)},cancelActiveListeners:()=>{b.pending.forEach((N,D,$)=>{N!==j&&(fi(N,wg),$.delete(N))})},cancel:()=>{fi(j,wg),b.pending.delete(j)},throwIfCancelled:()=>{di(j.signal)}})))}catch(N){N instanceof Cf||bS(c,N,{raisedBy:"effect"})}finally{await Promise.all(k),fi(j,o8),o(b),b.pending.delete(j)}},g=c8(t,n);return{middleware:b=>A=>E=>{if(!gO(E))return A(E);if(LO.match(E))return d(E.payload);if(f8.match(E)){g();return}if($O.match(E))return h(E.payload);let w=b.getState();const j=()=>{if(w===vS)throw new Error(En(23));return w};let M;try{if(M=A(E),t.size>0){const k=b.getState(),N=Array.from(t.values());for(const D of N){let $=!1;try{$=D.predicate(E,k,w)}catch(Y){$=!1,bS(c,Y,{raisedBy:"predicate"})}$&&p(D,E,b,j)}}}finally{w=vS}return M},startListening:d,stopListening:h,clearListeners:g}};function En(e){return`Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var h8={layoutType:"horizontal",width:0,height:0,margin:{top:5,right:5,bottom:5,left:5},scale:1},UO=On({name:"chartLayout",initialState:h8,reducers:{setLayout(e,t){e.layoutType=t.payload},setChartSize(e,t){e.width=t.payload.width,e.height=t.payload.height},setMargin(e,t){var n,a,o,u;e.margin.top=(n=t.payload.top)!==null&&n!==void 0?n:0,e.margin.right=(a=t.payload.right)!==null&&a!==void 0?a:0,e.margin.bottom=(o=t.payload.bottom)!==null&&o!==void 0?o:0,e.margin.left=(u=t.payload.left)!==null&&u!==void 0?u:0},setScale(e,t){e.scale=t.payload}}}),{setMargin:p8,setLayout:m8,setChartSize:g8,setScale:v8}=UO.actions,y8=UO.reducer;function xS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function wS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?xS(Object(n),!0).forEach(function(a){b8(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):xS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function b8(e,t,n){return(t=x8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function x8(e){var t=w8(e,"string");return typeof t=="symbol"?t:t+""}function w8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Ic=Math.PI/180,S8=e=>e*180/Math.PI,Bt=(e,t,n,a)=>({x:e+Math.cos(-Ic*a)*n,y:t+Math.sin(-Ic*a)*n}),E8=function(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{top:0,right:0,bottom:0,left:0};return Math.min(Math.abs(t-(a.left||0)-(a.right||0)),Math.abs(n-(a.top||0)-(a.bottom||0)))/2},A8=(e,t)=>{var{x:n,y:a}=e,{x:o,y:u}=t;return Math.sqrt((n-o)**2+(a-u)**2)},O8=(e,t)=>{var{x:n,y:a}=e,{cx:o,cy:u}=t,c=A8({x:n,y:a},{x:o,y:u});if(c<=0)return{radius:c,angle:0};var f=(n-o)/c,d=Math.acos(f);return a>u&&(d=2*Math.PI-d),{radius:c,angle:S8(d),angleInRadian:d}},T8=e=>{var{startAngle:t,endAngle:n}=e,a=Math.floor(t/360),o=Math.floor(n/360),u=Math.min(a,o);return{startAngle:t-u*360,endAngle:n-u*360}},j8=(e,t)=>{var{startAngle:n,endAngle:a}=t,o=Math.floor(n/360),u=Math.floor(a/360),c=Math.min(o,u);return e+c*360},C8=(e,t)=>{var{x:n,y:a}=e,{radius:o,angle:u}=O8({x:n,y:a},t),{innerRadius:c,outerRadius:f}=t;if(o<c||o>f||o===0)return null;var{startAngle:d,endAngle:h}=T8(t),p=u,g;if(d<=h){for(;p>h;)p-=360;for(;p<d;)p+=360;g=p>=d&&p<=h}else{for(;p>d;)p-=360;for(;p<h;)p+=360;g=p>=h&&p<=d}return g?wS(wS({},t),{},{radius:o,angle:j8(p,t)}):null};function BO(e,t,n){return Array.isArray(e)&&e&&t+n!==0?e.slice(t,n+1):e}function SS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function $n(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?SS(Object(n),!0).forEach(function(a){M8(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):SS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function M8(e,t,n){return(t=k8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function k8(e){var t=_8(e,"string");return typeof t=="symbol"?t:t+""}function _8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Jt(e,t,n){return Dt(e)||Dt(t)?n:vr(t)?Ef(e,t,n):typeof t=="function"?t(e):n}var D8=(e,t,n,a,o)=>{var u,c=-1,f=(u=t?.length)!==null&&u!==void 0?u:0;if(f<=1||e==null)return 0;if(a==="angleAxis"&&o!=null&&Math.abs(Math.abs(o[1]-o[0])-360)<=1e-6)for(var d=0;d<f;d++){var h=d>0?n[d-1].coordinate:n[f-1].coordinate,p=n[d].coordinate,g=d>=f-1?n[0].coordinate:n[d+1].coordinate,y=void 0;if(Un(p-h)!==Un(g-p)){var b=[];if(Un(g-p)===Un(o[1]-o[0])){y=g;var A=p+o[1]-o[0];b[0]=Math.min(A,(A+h)/2),b[1]=Math.max(A,(A+h)/2)}else{y=h;var E=g+o[1]-o[0];b[0]=Math.min(p,(E+p)/2),b[1]=Math.max(p,(E+p)/2)}var w=[Math.min(p,(y+p)/2),Math.max(p,(y+p)/2)];if(e>w[0]&&e<=w[1]||e>=b[0]&&e<=b[1]){({index:c}=n[d]);break}}else{var j=Math.min(h,g),M=Math.max(h,g);if(e>(j+p)/2&&e<=(M+p)/2){({index:c}=n[d]);break}}}else if(t){for(var k=0;k<f;k++)if(k===0&&e<=(t[k].coordinate+t[k+1].coordinate)/2||k>0&&k<f-1&&e>(t[k].coordinate+t[k-1].coordinate)/2&&e<=(t[k].coordinate+t[k+1].coordinate)/2||k===f-1&&e>(t[k].coordinate+t[k-1].coordinate)/2){({index:c}=t[k]);break}}return c},z8=(e,t,n)=>{if(t&&n){var{width:a,height:o}=n,{align:u,verticalAlign:c,layout:f}=t;if((f==="vertical"||f==="horizontal"&&c==="middle")&&u!=="center"&&we(e[u]))return $n($n({},e),{},{[u]:e[u]+(a||0)});if((f==="horizontal"||f==="vertical"&&u==="center")&&c!=="middle"&&we(e[c]))return $n($n({},e),{},{[c]:e[c]+(o||0)})}return e},$a=(e,t)=>e==="horizontal"&&t==="xAxis"||e==="vertical"&&t==="yAxis"||e==="centric"&&t==="angleAxis"||e==="radial"&&t==="radiusAxis",IO=(e,t,n,a)=>{if(a)return e.map(f=>f.coordinate);var o,u,c=e.map(f=>(f.coordinate===t&&(o=!0),f.coordinate===n&&(u=!0),f.coordinate));return o||c.push(t),u||c.push(n),c},qO=(e,t,n)=>{if(!e)return null;var{duplicateDomain:a,type:o,range:u,scale:c,realScaleType:f,isCategorical:d,categoricalDomain:h,tickCount:p,ticks:g,niceTicks:y,axisType:b}=e;if(!c)return null;var A=f==="scaleBand"&&c.bandwidth?c.bandwidth()/2:2,E=o==="category"&&c.bandwidth?c.bandwidth()/A:0;if(E=b==="angleAxis"&&u&&u.length>=2?Un(u[0]-u[1])*2*E:E,g||y){var w=(g||y||[]).map((j,M)=>{var k=a?a.indexOf(j):j;return{coordinate:c(k)+E,value:j,offset:E,index:M}});return w.filter(j=>!ar(j.coordinate))}return d&&h?h.map((j,M)=>({coordinate:c(j)+E,value:j,index:M,offset:E})):c.ticks&&p!=null?c.ticks(p).map((j,M)=>({coordinate:c(j)+E,value:j,offset:E,index:M})):c.domain().map((j,M)=>({coordinate:c(j)+E,value:a?a[j]:j,index:M,offset:E}))},ES=1e-4,P8=e=>{var t=e.domain();if(!(!t||t.length<=2)){var n=t.length,a=e.range(),o=Math.min(a[0],a[1])-ES,u=Math.max(a[0],a[1])+ES,c=e(t[0]),f=e(t[n-1]);(c<o||c>u||f<o||f>u)&&e.domain([t[0],t[n-1]])}},N8=e=>{var t=e.length;if(!(t<=0))for(var n=0,a=e[0].length;n<a;++n)for(var o=0,u=0,c=0;c<t;++c){var f=ar(e[c][n][1])?e[c][n][0]:e[c][n][1];f>=0?(e[c][n][0]=o,e[c][n][1]=o+f,o=e[c][n][1]):(e[c][n][0]=u,e[c][n][1]=u+f,u=e[c][n][1])}},R8=e=>{var t=e.length;if(!(t<=0))for(var n=0,a=e[0].length;n<a;++n)for(var o=0,u=0;u<t;++u){var c=ar(e[u][n][1])?e[u][n][0]:e[u][n][1];c>=0?(e[u][n][0]=o,e[u][n][1]=o+c,o=e[u][n][1]):(e[u][n][0]=0,e[u][n][1]=0)}},L8={sign:N8,expand:xz,none:Eo,silhouette:wz,wiggle:Sz,positive:R8},$8=(e,t,n)=>{var a=L8[n],o=bz().keys(t).value((u,c)=>+Jt(u,c,0)).order(pg).offset(a);return o(e)};function AS(e){var{axis:t,ticks:n,bandSize:a,entry:o,index:u,dataKey:c}=e;if(t.type==="category"){if(!t.allowDuplicatedCategory&&t.dataKey&&!Dt(o[t.dataKey])){var f=tO(n,"value",o[t.dataKey]);if(f)return f.coordinate+a/2}return n[u]?n[u].coordinate+a/2:null}var d=Jt(o,Dt(c)?t.dataKey:c);return Dt(d)?null:t.scale(d)}var U8=e=>{var t=e.flat(2).filter(we);return[Math.min(...t),Math.max(...t)]},B8=e=>[e[0]===1/0?0:e[0],e[1]===-1/0?0:e[1]],I8=(e,t,n)=>{if(e!=null)return B8(Object.keys(e).reduce((a,o)=>{var u=e[o],{stackedData:c}=u,f=c.reduce((d,h)=>{var p=BO(h,t,n),g=U8(p);return[Math.min(d[0],g[0]),Math.max(d[1],g[1])]},[1/0,-1/0]);return[Math.min(f[0],a[0]),Math.max(f[1],a[1])]},[1/0,-1/0]))},OS=/^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,TS=/^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,Eg=(e,t,n)=>{if(e&&e.scale&&e.scale.bandwidth){var a=e.scale.bandwidth();if(!n||a>0)return a}if(e&&t&&t.length>=2){for(var o=Af(t,p=>p.coordinate),u=1/0,c=1,f=o.length;c<f;c++){var d=o[c],h=o[c-1];u=Math.min((d.coordinate||0)-(h.coordinate||0),u)}return u===1/0?0:u}return n?void 0:0};function jS(e){var{tooltipEntrySettings:t,dataKey:n,payload:a,value:o,name:u}=e;return $n($n({},t),{},{dataKey:n,payload:a,value:o,name:u})}function HO(e,t){if(e)return String(e);if(typeof t=="string")return t}function q8(e,t,n,a,o){if(n==="horizontal"||n==="vertical"){var u=e>=o.left&&e<=o.left+o.width&&t>=o.top&&t<=o.top+o.height;return u?{x:e,y:t}:null}return a?C8({x:e,y:t},a):null}var H8=(e,t,n,a)=>{var o=t.find(h=>h&&h.index===n);if(o){if(e==="horizontal")return{x:o.coordinate,y:a.y};if(e==="vertical")return{x:a.x,y:o.coordinate};if(e==="centric"){var u=o.coordinate,{radius:c}=a;return $n($n($n({},a),Bt(a.cx,a.cy,c,u)),{},{angle:u,radius:c})}var f=o.coordinate,{angle:d}=a;return $n($n($n({},a),Bt(a.cx,a.cy,f,d)),{},{angle:d,radius:f})}return{x:0,y:0}},Y8=(e,t)=>t==="horizontal"?e.x:t==="vertical"?e.y:t==="centric"?e.angle:e.radius,Jr=e=>e.layout.width,ea=e=>e.layout.height,G8=e=>e.layout.scale,YO=e=>e.layout.margin,Mf=G(e=>e.cartesianAxis.xAxis,e=>Object.values(e)),kf=G(e=>e.cartesianAxis.yAxis,e=>Object.values(e)),X8="data-recharts-item-index",K8="data-recharts-item-data-key",xu=60;function CS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function ac(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?CS(Object(n),!0).forEach(function(a){V8(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):CS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function V8(e,t,n){return(t=F8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function F8(e){var t=Z8(e,"string");return typeof t=="symbol"?t:t+""}function Z8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Q8=e=>e.brush.height;function W8(e){var t=kf(e);return t.reduce((n,a)=>{if(a.orientation==="left"&&!a.mirror&&!a.hide){var o=typeof a.width=="number"?a.width:xu;return n+o}return n},0)}function J8(e){var t=kf(e);return t.reduce((n,a)=>{if(a.orientation==="right"&&!a.mirror&&!a.hide){var o=typeof a.width=="number"?a.width:xu;return n+o}return n},0)}function eN(e){var t=Mf(e);return t.reduce((n,a)=>a.orientation==="top"&&!a.mirror&&!a.hide?n+a.height:n,0)}function tN(e){var t=Mf(e);return t.reduce((n,a)=>a.orientation==="bottom"&&!a.mirror&&!a.hide?n+a.height:n,0)}var It=G([Jr,ea,YO,Q8,W8,J8,eN,tN,hO,wP],(e,t,n,a,o,u,c,f,d,h)=>{var p={left:(n.left||0)+o,right:(n.right||0)+u},g={top:(n.top||0)+c,bottom:(n.bottom||0)+f},y=ac(ac({},g),p),b=y.bottom;y.bottom+=a,y=z8(y,d,h);var A=e-y.left-y.right,E=t-y.top-y.bottom;return ac(ac({brushBottom:b},y),{},{width:Math.max(A,0),height:Math.max(E,0)})}),nN=G(It,e=>({x:e.left,y:e.top,width:e.width,height:e.height})),GO=G(Jr,ea,(e,t)=>({x:0,y:0,width:e,height:t})),rN=x.createContext(null),Tn=()=>x.useContext(rN)!=null,_f=e=>e.brush,Df=G([_f,It,YO],(e,t,n)=>({height:e.height,x:we(e.x)?e.x:t.left,y:we(e.y)?e.y:t.top+t.height+t.brushBottom-(n?.bottom||0),width:we(e.width)?e.width:t.width})),Em={},Am={},Om={},MS;function aN(){return MS||(MS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a,{signal:o,edges:u}={}){let c,f=null;const d=u!=null&&u.includes("leading"),h=u==null||u.includes("trailing"),p=()=>{f!==null&&(n.apply(c,f),c=void 0,f=null)},g=()=>{h&&p(),E()};let y=null;const b=()=>{y!=null&&clearTimeout(y),y=setTimeout(()=>{y=null,g()},a)},A=()=>{y!==null&&(clearTimeout(y),y=null)},E=()=>{A(),c=void 0,f=null},w=()=>{p()},j=function(...M){if(o?.aborted)return;c=this,f=M;const k=y==null;b(),d&&k&&p()};return j.schedule=b,j.cancel=E,j.flush=w,o?.addEventListener("abort",E,{once:!0}),j}e.debounce=t})(Om)),Om}var kS;function iN(){return kS||(kS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=aN();function n(a,o=0,u={}){typeof u!="object"&&(u={});const{leading:c=!1,trailing:f=!0,maxWait:d}=u,h=Array(2);c&&(h[0]="leading"),f&&(h[1]="trailing");let p,g=null;const y=t.debounce(function(...E){p=a.apply(this,E),g=null},o,{edges:h}),b=function(...E){return d!=null&&(g===null&&(g=Date.now()),Date.now()-g>=d)?(p=a.apply(this,E),g=Date.now(),y.cancel(),y.schedule(),p):(y.apply(this,E),p)},A=()=>(y.flush(),p);return b.cancel=y.cancel,b.flush=A,b}e.debounce=n})(Am)),Am}var _S;function oN(){return _S||(_S=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=iN();function n(a,o=0,u={}){const{leading:c=!0,trailing:f=!0}=u;return t.debounce(a,o,{leading:c,maxWait:o,trailing:f})}e.throttle=n})(Em)),Em}var Tm,DS;function lN(){return DS||(DS=1,Tm=oN().throttle),Tm}var uN=lN();const sN=Si(uN);var qc=function(t,n){for(var a=arguments.length,o=new Array(a>2?a-2:0),u=2;u<a;u++)o[u-2]=arguments[u]},XO=(e,t,n)=>{var{width:a="100%",height:o="100%",aspect:u,maxHeight:c}=n,f=Vr(a)?e:Number(a),d=Vr(o)?t:Number(o);return u&&u>0&&(f?d=f/u:d&&(f=d*u),c&&d>c&&(d=c)),{calculatedWidth:f,calculatedHeight:d}},cN={width:0,height:0,overflow:"visible"},fN={width:0,overflowX:"visible"},dN={height:0,overflowY:"visible"},hN={},pN=e=>{var{width:t,height:n}=e,a=Vr(t),o=Vr(n);return a&&o?cN:a?fN:o?dN:hN};function mN(e){var{width:t,height:n,aspect:a}=e,o=t,u=n;return o===void 0&&u===void 0?(o="100%",u="100%"):o===void 0?o=a&&a>0?void 0:"100%":u===void 0&&(u=a&&a>0?void 0:"100%"),{width:o,height:u}}function cn(e){return Number.isFinite(e)}function Oo(e){return typeof e=="number"&&e>0&&Number.isFinite(e)}function Ag(){return Ag=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Ag.apply(null,arguments)}function zS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function PS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?zS(Object(n),!0).forEach(function(a){gN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):zS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function gN(e,t,n){return(t=vN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function vN(e){var t=yN(e,"string");return typeof t=="symbol"?t:t+""}function yN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var KO=x.createContext({width:-1,height:-1});function VO(e){var{children:t,width:n,height:a}=e,o=x.useMemo(()=>({width:n,height:a}),[n,a]);return n<=0||a<=0?null:x.createElement(KO.Provider,{value:o},t)}var $v=()=>x.useContext(KO),bN=x.forwardRef((e,t)=>{var{aspect:n,initialDimension:a={width:-1,height:-1},width:o,height:u,minWidth:c=0,minHeight:f,maxHeight:d,children:h,debounce:p=0,id:g,className:y,onResize:b,style:A={}}=e,E=x.useRef(null),w=x.useRef();w.current=b,x.useImperativeHandle(t,()=>E.current);var[j,M]=x.useState({containerWidth:a.width,containerHeight:a.height}),k=x.useCallback((F,W)=>{M(le=>{var te=Math.round(F),ae=Math.round(W);return le.containerWidth===te&&le.containerHeight===ae?le:{containerWidth:te,containerHeight:ae}})},[]);x.useEffect(()=>{var F=ae=>{var se,{width:me,height:ve}=ae[0].contentRect;k(me,ve),(se=w.current)===null||se===void 0||se.call(w,me,ve)};p>0&&(F=sN(F,p,{trailing:!0,leading:!1}));var W=new ResizeObserver(F),{width:le,height:te}=E.current.getBoundingClientRect();return k(le,te),W.observe(E.current),()=>{W.disconnect()}},[k,p]);var{containerWidth:N,containerHeight:D}=j;qc(!n||n>0,"The aspect(%s) must be greater than zero.",n);var{calculatedWidth:$,calculatedHeight:Y}=XO(N,D,{width:o,height:u,aspect:n,maxHeight:d});return qc($>0||Y>0,`The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`,$,Y,o,u,c,f,n),x.createElement("div",{id:g?"".concat(g):void 0,className:nt("recharts-responsive-container",y),style:PS(PS({},A),{},{width:o,height:u,minWidth:c,minHeight:f,maxHeight:d}),ref:E},x.createElement("div",{style:pN({width:o,height:u})},x.createElement(VO,{width:$,height:Y},h)))}),xN=x.forwardRef((e,t)=>{var n=$v();if(Oo(n.width)&&Oo(n.height))return e.children;var{width:a,height:o}=mN({width:e.width,height:e.height,aspect:e.aspect}),{calculatedWidth:u,calculatedHeight:c}=XO(void 0,void 0,{width:a,height:o,aspect:e.aspect,maxHeight:e.maxHeight});return we(u)&&we(c)?x.createElement(VO,{width:u,height:c},e.children):x.createElement(bN,Ag({},e,{width:a,height:o,ref:t}))}),zf=()=>{var e,t=Tn(),n=ge(nN),a=ge(Df),o=(e=ge(_f))===null||e===void 0?void 0:e.padding;return!t||!a||!o?n:{width:a.width-o.left-o.right,height:a.height-o.top-o.bottom,x:o.left,y:o.top}},wN={top:0,bottom:0,left:0,right:0,width:0,height:0,brushBottom:0},FO=()=>{var e;return(e=ge(It))!==null&&e!==void 0?e:wN},ZO=()=>ge(Jr),QO=()=>ge(ea),rt=e=>e.layout.layoutType,Uv=()=>ge(rt),Pf=e=>{var t=Kt(),n=Tn(),{width:a,height:o}=e,u=$v(),c=a,f=o;return u&&(c=u.width>0?u.width:a,f=u.height>0?u.height:o),x.useEffect(()=>{!n&&Oo(c)&&Oo(f)&&t(g8({width:c,height:f}))},[t,n,c,f]),null},SN={settings:{layout:"horizontal",align:"center",verticalAlign:"middle",itemSorter:"value"},size:{width:0,height:0},payload:[]},WO=On({name:"legend",initialState:SN,reducers:{setLegendSize(e,t){e.size.width=t.payload.width,e.size.height=t.payload.height},setLegendSettings(e,t){e.settings.align=t.payload.align,e.settings.layout=t.payload.layout,e.settings.verticalAlign=t.payload.verticalAlign,e.settings.itemSorter=t.payload.itemSorter},addLegendPayload:{reducer(e,t){e.payload.push(t.payload)},prepare:Qt()},removeLegendPayload:{reducer(e,t){var n=Yr(e).payload.indexOf(t.payload);n>-1&&e.payload.splice(n,1)},prepare:Qt()}}}),{setLegendSize:AX,setLegendSettings:OX,addLegendPayload:EN,removeLegendPayload:AN}=WO.actions,ON=WO.reducer;function Og(){return Og=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Og.apply(null,arguments)}function NS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function jm(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?NS(Object(n),!0).forEach(function(a){TN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):NS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function TN(e,t,n){return(t=jN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function jN(e){var t=CN(e,"string");return typeof t=="symbol"?t:t+""}function CN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function MN(e){return Array.isArray(e)&&vr(e[0])&&vr(e[1])?e.join(" ~ "):e}var kN=e=>{var{separator:t=" : ",contentStyle:n={},itemStyle:a={},labelStyle:o={},payload:u,formatter:c,itemSorter:f,wrapperClassName:d,labelClassName:h,label:p,labelFormatter:g,accessibilityLayer:y=!1}=e,b=()=>{if(u&&u.length){var D={padding:0,margin:0},$=(f?Af(u,f):u).map((Y,F)=>{if(Y.type==="none")return null;var W=Y.formatter||c||MN,{value:le,name:te}=Y,ae=le,se=te;if(W){var me=W(le,te,Y,F,u);if(Array.isArray(me))[ae,se]=me;else if(me!=null)ae=me;else return null}var ve=jm({display:"block",paddingTop:4,paddingBottom:4,color:Y.color||"#000"},a);return x.createElement("li",{className:"recharts-tooltip-item",key:"tooltip-item-".concat(F),style:ve},vr(se)?x.createElement("span",{className:"recharts-tooltip-item-name"},se):null,vr(se)?x.createElement("span",{className:"recharts-tooltip-item-separator"},t):null,x.createElement("span",{className:"recharts-tooltip-item-value"},ae),x.createElement("span",{className:"recharts-tooltip-item-unit"},Y.unit||""))});return x.createElement("ul",{className:"recharts-tooltip-item-list",style:D},$)}return null},A=jm({margin:0,padding:10,backgroundColor:"#fff",border:"1px solid #ccc",whiteSpace:"nowrap"},n),E=jm({margin:0},o),w=!Dt(p),j=w?p:"",M=nt("recharts-default-tooltip",d),k=nt("recharts-tooltip-label",h);w&&g&&u!==void 0&&u!==null&&(j=g(p,u));var N=y?{role:"status","aria-live":"assertive"}:{};return x.createElement("div",Og({className:M,style:A},N),x.createElement("p",{className:k,style:E},x.isValidElement(j)?j:"".concat(j)),b())},Gl="recharts-tooltip-wrapper",_N={visibility:"hidden"};function DN(e){var{coordinate:t,translateX:n,translateY:a}=e;return nt(Gl,{["".concat(Gl,"-right")]:we(n)&&t&&we(t.x)&&n>=t.x,["".concat(Gl,"-left")]:we(n)&&t&&we(t.x)&&n<t.x,["".concat(Gl,"-bottom")]:we(a)&&t&&we(t.y)&&a>=t.y,["".concat(Gl,"-top")]:we(a)&&t&&we(t.y)&&a<t.y})}function RS(e){var{allowEscapeViewBox:t,coordinate:n,key:a,offsetTopLeft:o,position:u,reverseDirection:c,tooltipDimension:f,viewBox:d,viewBoxDimension:h}=e;if(u&&we(u[a]))return u[a];var p=n[a]-f-(o>0?o:0),g=n[a]+o;if(t[a])return c[a]?p:g;var y=d[a];if(y==null)return 0;if(c[a]){var b=p,A=y;return b<A?Math.max(g,y):Math.max(p,y)}if(h==null)return 0;var E=g+f,w=y+h;return E>w?Math.max(p,y):Math.max(g,y)}function zN(e){var{translateX:t,translateY:n,useTranslate3d:a}=e;return{transform:a?"translate3d(".concat(t,"px, ").concat(n,"px, 0)"):"translate(".concat(t,"px, ").concat(n,"px)")}}function PN(e){var{allowEscapeViewBox:t,coordinate:n,offsetTopLeft:a,position:o,reverseDirection:u,tooltipBox:c,useTranslate3d:f,viewBox:d}=e,h,p,g;return c.height>0&&c.width>0&&n?(p=RS({allowEscapeViewBox:t,coordinate:n,key:"x",offsetTopLeft:a,position:o,reverseDirection:u,tooltipDimension:c.width,viewBox:d,viewBoxDimension:d.width}),g=RS({allowEscapeViewBox:t,coordinate:n,key:"y",offsetTopLeft:a,position:o,reverseDirection:u,tooltipDimension:c.height,viewBox:d,viewBoxDimension:d.height}),h=zN({translateX:p,translateY:g,useTranslate3d:f})):h=_N,{cssProperties:h,cssClasses:DN({translateX:p,translateY:g,coordinate:n})}}function LS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function ic(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?LS(Object(n),!0).forEach(function(a){Tg(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):LS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function Tg(e,t,n){return(t=NN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function NN(e){var t=RN(e,"string");return typeof t=="symbol"?t:t+""}function RN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class LN extends x.PureComponent{constructor(){super(...arguments),Tg(this,"state",{dismissed:!1,dismissedAtCoordinate:{x:0,y:0}}),Tg(this,"handleKeyDown",t=>{if(t.key==="Escape"){var n,a,o,u;this.setState({dismissed:!0,dismissedAtCoordinate:{x:(n=(a=this.props.coordinate)===null||a===void 0?void 0:a.x)!==null&&n!==void 0?n:0,y:(o=(u=this.props.coordinate)===null||u===void 0?void 0:u.y)!==null&&o!==void 0?o:0}})}})}componentDidMount(){document.addEventListener("keydown",this.handleKeyDown)}componentWillUnmount(){document.removeEventListener("keydown",this.handleKeyDown)}componentDidUpdate(){var t,n;this.state.dismissed&&(((t=this.props.coordinate)===null||t===void 0?void 0:t.x)!==this.state.dismissedAtCoordinate.x||((n=this.props.coordinate)===null||n===void 0?void 0:n.y)!==this.state.dismissedAtCoordinate.y)&&(this.state.dismissed=!1)}render(){var{active:t,allowEscapeViewBox:n,animationDuration:a,animationEasing:o,children:u,coordinate:c,hasPayload:f,isAnimationActive:d,offset:h,position:p,reverseDirection:g,useTranslate3d:y,viewBox:b,wrapperStyle:A,lastBoundingBox:E,innerRef:w,hasPortalFromProps:j}=this.props,{cssClasses:M,cssProperties:k}=PN({allowEscapeViewBox:n,coordinate:c,offsetTopLeft:h,position:p,reverseDirection:g,tooltipBox:{height:E.height,width:E.width},useTranslate3d:y,viewBox:b}),N=j?{}:ic(ic({transition:d&&t?"transform ".concat(a,"ms ").concat(o):void 0},k),{},{pointerEvents:"none",visibility:!this.state.dismissed&&t&&f?"visible":"hidden",position:"absolute",top:0,left:0}),D=ic(ic({},N),{},{visibility:!this.state.dismissed&&t&&f?"visible":"hidden"},A);return x.createElement("div",{xmlns:"http://www.w3.org/1999/xhtml",tabIndex:-1,className:M,style:D,ref:w},u)}}var $N=()=>!(typeof window<"u"&&window.document&&window.document.createElement&&window.setTimeout),Po={devToolsEnabled:!1,isSsr:$N()},JO=()=>ge(e=>e.rootProps.accessibilityLayer);function jg(){return jg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},jg.apply(null,arguments)}function $S(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function US(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?$S(Object(n),!0).forEach(function(a){UN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):$S(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function UN(e,t,n){return(t=BN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function BN(e){var t=IN(e,"string");return typeof t=="symbol"?t:t+""}function IN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var BS={curveBasisClosed:uz,curveBasisOpen:sz,curveBasis:lz,curveBumpX:iz,curveBumpY:oz,curveLinearClosed:cz,curveLinear:wf,curveMonotoneX:fz,curveMonotoneY:dz,curveNatural:hz,curveStep:pz,curveStepAfter:gz,curveStepBefore:mz},oc=e=>cn(e.x)&&cn(e.y),Xl=e=>e.x,Kl=e=>e.y,qN=(e,t)=>{if(typeof e=="function")return e;var n="curve".concat(jv(e));return(n==="curveMonotone"||n==="curveBump")&&t?BS["".concat(n).concat(t==="vertical"?"Y":"X")]:BS[n]||wf},HN=e=>{var{type:t="linear",points:n=[],baseLine:a,layout:o,connectNulls:u=!1}=e,c=qN(t,o),f=u?n.filter(oc):n,d;if(Array.isArray(a)){var h=u?a.filter(g=>oc(g)):a,p=f.map((g,y)=>US(US({},g),{},{base:h[y]}));return o==="vertical"?d=Ws().y(Kl).x1(Xl).x0(g=>g.base.x):d=Ws().x(Xl).y1(Kl).y0(g=>g.base.y),d.defined(oc).curve(c),d(p)}return o==="vertical"&&we(a)?d=Ws().y(Kl).x1(Xl).x0(a):we(a)?d=Ws().x(Xl).y1(Kl).y0(a):d=YA().x(Xl).y(Kl),d.defined(oc).curve(c),d(f)},eT=e=>{var{className:t,points:n,path:a,pathRef:o}=e;if((!n||!n.length)&&!a)return null;var u=n&&n.length?HN(e):a;return x.createElement("path",jg({},gr(e),Cv(e),{className:nt("recharts-curve",t),d:u===null?void 0:u,ref:o}))},YN=["x","y","top","left","width","height","className"];function Cg(){return Cg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Cg.apply(null,arguments)}function IS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function GN(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?IS(Object(n),!0).forEach(function(a){XN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):IS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function XN(e,t,n){return(t=KN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function KN(e){var t=VN(e,"string");return typeof t=="symbol"?t:t+""}function VN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function FN(e,t){if(e==null)return{};var n,a,o=ZN(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function ZN(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var QN=(e,t,n,a,o,u)=>"M".concat(e,",").concat(o,"v").concat(a,"M").concat(u,",").concat(t,"h").concat(n),WN=e=>{var{x:t=0,y:n=0,top:a=0,left:o=0,width:u=0,height:c=0,className:f}=e,d=FN(e,YN),h=GN({x:t,y:n,top:a,left:o,width:u,height:c},d);return!we(t)||!we(n)||!we(u)||!we(c)||!we(a)||!we(o)?null:x.createElement("path",Cg({},In(h),{className:nt("recharts-cross",f),d:QN(t,n,u,c,a,o)}))};function JN(e,t,n,a){var o=a/2;return{stroke:"none",fill:"#ccc",x:e==="horizontal"?t.x-o:n.left+.5,y:e==="horizontal"?n.top+.5:t.y-o,width:e==="horizontal"?a:n.width-1,height:e==="horizontal"?n.height-1:a}}function qS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function eR(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?qS(Object(n),!0).forEach(function(a){tR(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):qS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function tR(e,t,n){return(t=nR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function nR(e){var t=rR(e,"string");return typeof t=="symbol"?t:t+""}function rR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Yn(e,t){var n=eR({},e),a=t,o=Object.keys(t),u=o.reduce((c,f)=>(c[f]===void 0&&a[f]!==void 0&&(c[f]=a[f]),c),n);return u}function aR(){}function iR(e){return e!=null}function HS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function YS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?HS(Object(n),!0).forEach(function(a){oR(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):HS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function oR(e,t,n){return(t=lR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function lR(e){var t=uR(e,"string");return typeof t=="symbol"?t:t+""}function uR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var sR=e=>e.replace(/([A-Z])/g,t=>"-".concat(t.toLowerCase())),cR=(e,t,n)=>e.map(a=>"".concat(sR(a)," ").concat(t,"ms ").concat(n)).join(","),fR=(e,t)=>[Object.keys(e),Object.keys(t)].reduce((n,a)=>n.filter(o=>a.includes(o))),uu=(e,t)=>Object.keys(t).reduce((n,a)=>YS(YS({},n),{},{[a]:e(a,t[a])}),{});function GS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Ut(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?GS(Object(n),!0).forEach(function(a){dR(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):GS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function dR(e,t,n){return(t=hR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function hR(e){var t=pR(e,"string");return typeof t=="symbol"?t:t+""}function pR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Hc=(e,t,n)=>e+(t-e)*n,Mg=e=>{var{from:t,to:n}=e;return t!==n},tT=(e,t,n)=>{var a=uu((o,u)=>{if(Mg(u)){var[c,f]=e(u.from,u.to,u.velocity);return Ut(Ut({},u),{},{from:c,velocity:f})}return u},t);return n<1?uu((o,u)=>Mg(u)?Ut(Ut({},u),{},{velocity:Hc(u.velocity,a[o].velocity,n),from:Hc(u.from,a[o].from,n)}):u,t):tT(e,a,n-1)};function mR(e,t,n,a,o,u){var c,f=a.reduce((y,b)=>Ut(Ut({},y),{},{[b]:{from:e[b],velocity:0,to:t[b]}}),{}),d=()=>uu((y,b)=>b.from,f),h=()=>!Object.values(f).filter(Mg).length,p=null,g=y=>{c||(c=y);var b=y-c,A=b/n.dt;f=tT(n,f,A),o(Ut(Ut(Ut({},e),t),d())),c=y,h()||(p=u.setTimeout(g))};return()=>(p=u.setTimeout(g),()=>{p()})}function gR(e,t,n,a,o,u,c){var f=null,d=o.reduce((g,y)=>Ut(Ut({},g),{},{[y]:[e[y],t[y]]}),{}),h,p=g=>{h||(h=g);var y=(g-h)/a,b=uu((E,w)=>Hc(...w,n(y)),d);if(u(Ut(Ut(Ut({},e),t),b)),y<1)f=c.setTimeout(p);else{var A=uu((E,w)=>Hc(...w,n(1)),d);u(Ut(Ut(Ut({},e),t),A))}};return()=>(f=c.setTimeout(p),()=>{f()})}const vR=(e,t,n,a,o,u)=>{var c=fR(e,t);return n.isStepper===!0?mR(e,t,n,c,o,u):gR(e,t,n,a,c,o,u)};var Yc=1e-4,nT=(e,t)=>[0,3*e,3*t-6*e,3*e-3*t+1],rT=(e,t)=>e.map((n,a)=>n*t**a).reduce((n,a)=>n+a),XS=(e,t)=>n=>{var a=nT(e,t);return rT(a,n)},yR=(e,t)=>n=>{var a=nT(e,t),o=[...a.map((u,c)=>u*c).slice(1),0];return rT(o,n)},KS=function(){for(var t,n,a,o,u=arguments.length,c=new Array(u),f=0;f<u;f++)c[f]=arguments[f];if(c.length===1)switch(c[0]){case"linear":[t,a,n,o]=[0,0,1,1];break;case"ease":[t,a,n,o]=[.25,.1,.25,1];break;case"ease-in":[t,a,n,o]=[.42,0,1,1];break;case"ease-out":[t,a,n,o]=[.42,0,.58,1];break;case"ease-in-out":[t,a,n,o]=[0,0,.58,1];break;default:{var d=c[0].split("(");d[0]==="cubic-bezier"&&d[1].split(")")[0].split(",").length===4&&([t,a,n,o]=d[1].split(")")[0].split(",").map(A=>parseFloat(A)))}}else c.length===4&&([t,a,n,o]=c);var h=XS(t,n),p=XS(a,o),g=yR(t,n),y=A=>A>1?1:A<0?0:A,b=A=>{for(var E=A>1?1:A,w=E,j=0;j<8;++j){var M=h(w)-E,k=g(w);if(Math.abs(M-E)<Yc||k<Yc)return p(w);w=y(w-M/k)}return p(w)};return b.isStepper=!1,b},bR=function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},{stiff:n=100,damping:a=8,dt:o=17}=t,u=(c,f,d)=>{var h=-(c-f)*n,p=d*a,g=d+(h-p)*o/1e3,y=d*o/1e3+c;return Math.abs(y-f)<Yc&&Math.abs(g)<Yc?[f,0]:[y,g]};return u.isStepper=!0,u.dt=o,u},xR=e=>{if(typeof e=="string")switch(e){case"ease":case"ease-in-out":case"ease-out":case"ease-in":case"linear":return KS(e);case"spring":return bR();default:if(e.split("(")[0]==="cubic-bezier")return KS(e)}return typeof e=="function"?e:null};function wR(e){var t,n=()=>null,a=!1,o=null,u=c=>{if(!a){if(Array.isArray(c)){if(!c.length)return;var f=c,[d,...h]=f;if(typeof d=="number"){o=e.setTimeout(u.bind(null,h),d);return}u(d),o=e.setTimeout(u.bind(null,h));return}typeof c=="string"&&(t=c,n(t)),typeof c=="object"&&(t=c,n(t)),typeof c=="function"&&c()}};return{stop:()=>{a=!0},start:c=>{a=!1,o&&(o(),o=null),u(c)},subscribe:c=>(n=c,()=>{n=()=>null}),getTimeoutController:()=>e}}class SR{setTimeout(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,a=performance.now(),o=null,u=c=>{c-a>=n?t(c):typeof requestAnimationFrame=="function"&&(o=requestAnimationFrame(u))};return o=requestAnimationFrame(u),()=>{cancelAnimationFrame(o)}}}function ER(){return wR(new SR)}var AR=x.createContext(ER);function OR(e,t){var n=x.useContext(AR);return x.useMemo(()=>t??n(e),[e,t,n])}var TR={begin:0,duration:1e3,easing:"ease",isActive:!0,canBegin:!0,onAnimationEnd:()=>{},onAnimationStart:()=>{}},VS={t:0},Cm={t:1};function aT(e){var t=Yn(e,TR),{isActive:n,canBegin:a,duration:o,easing:u,begin:c,onAnimationEnd:f,onAnimationStart:d,children:h}=t,p=OR(t.animationId,t.animationManager),[g,y]=x.useState(n?VS:Cm),b=x.useRef(null);return x.useEffect(()=>{n||y(Cm)},[n]),x.useEffect(()=>{if(!n||!a)return aR;var A=vR(VS,Cm,xR(u),o,y,p.getTimeoutController()),E=()=>{b.current=A()};return p.start([d,c,E,o,f]),()=>{p.stop(),b.current&&b.current(),f()}},[n,a,o,u,c,d,f,p]),h(g.t)}function iT(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"animation-",n=x.useRef(iu(t)),a=x.useRef(e);return a.current!==e&&(n.current=iu(t),a.current=e),n.current}var jR=["radius"],CR=["radius"];function FS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function ZS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?FS(Object(n),!0).forEach(function(a){MR(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):FS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function MR(e,t,n){return(t=kR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function kR(e){var t=_R(e,"string");return typeof t=="symbol"?t:t+""}function _R(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Gc(){return Gc=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Gc.apply(null,arguments)}function QS(e,t){if(e==null)return{};var n,a,o=DR(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function DR(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var WS=(e,t,n,a,o)=>{var u=Math.min(Math.abs(n)/2,Math.abs(a)/2),c=a>=0?1:-1,f=n>=0?1:-1,d=a>=0&&n>=0||a<0&&n<0?1:0,h;if(u>0&&o instanceof Array){for(var p=[0,0,0,0],g=0,y=4;g<y;g++)p[g]=o[g]>u?u:o[g];h="M".concat(e,",").concat(t+c*p[0]),p[0]>0&&(h+="A ".concat(p[0],",").concat(p[0],",0,0,").concat(d,",").concat(e+f*p[0],",").concat(t)),h+="L ".concat(e+n-f*p[1],",").concat(t),p[1]>0&&(h+="A ".concat(p[1],",").concat(p[1],",0,0,").concat(d,`,
        `).concat(e+n,",").concat(t+c*p[1])),h+="L ".concat(e+n,",").concat(t+a-c*p[2]),p[2]>0&&(h+="A ".concat(p[2],",").concat(p[2],",0,0,").concat(d,`,
        `).concat(e+n-f*p[2],",").concat(t+a)),h+="L ".concat(e+f*p[3],",").concat(t+a),p[3]>0&&(h+="A ".concat(p[3],",").concat(p[3],",0,0,").concat(d,`,
        `).concat(e,",").concat(t+a-c*p[3])),h+="Z"}else if(u>0&&o===+o&&o>0){var b=Math.min(u,o);h="M ".concat(e,",").concat(t+c*b,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+f*b,",").concat(t,`
            L `).concat(e+n-f*b,",").concat(t,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+n,",").concat(t+c*b,`
            L `).concat(e+n,",").concat(t+a-c*b,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+n-f*b,",").concat(t+a,`
            L `).concat(e+f*b,",").concat(t+a,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e,",").concat(t+a-c*b," Z")}else h="M ".concat(e,",").concat(t," h ").concat(n," v ").concat(a," h ").concat(-n," Z");return h},zR={x:0,y:0,width:0,height:0,radius:0,isAnimationActive:!1,isUpdateAnimationActive:!1,animationBegin:0,animationDuration:1500,animationEasing:"ease"},PR=e=>{var t=Yn(e,zR),n=x.useRef(null),[a,o]=x.useState(-1);x.useEffect(()=>{if(n.current&&n.current.getTotalLength)try{var X=n.current.getTotalLength();X&&o(X)}catch{}},[]);var{x:u,y:c,width:f,height:d,radius:h,className:p}=t,{animationEasing:g,animationDuration:y,animationBegin:b,isAnimationActive:A,isUpdateAnimationActive:E}=t,w=x.useRef(f),j=x.useRef(d),M=x.useRef(u),k=x.useRef(c),N=x.useMemo(()=>({x:u,y:c,width:f,height:d,radius:h}),[u,c,f,d,h]),D=iT(N,"rectangle-");if(u!==+u||c!==+c||f!==+f||d!==+d||f===0||d===0)return null;var $=nt("recharts-rectangle",p);if(!E){var Y=In(t),{radius:F}=Y,W=QS(Y,jR);return x.createElement("path",Gc({},W,{radius:typeof h=="number"?h:void 0,className:$,d:WS(u,c,f,d,h)}))}var le=w.current,te=j.current,ae=M.current,se=k.current,me="0px ".concat(a===-1?1:a,"px"),ve="".concat(a,"px 0px"),L=cR(["strokeDasharray"],y,typeof g=="string"?g:void 0);return x.createElement(aT,{animationId:D,key:D,canBegin:a>0,duration:y,easing:g,isActive:E,begin:b},X=>{var oe=Lr(le,f,X),ue=Lr(te,d,X),Ae=Lr(ae,u,X),Ne=Lr(se,c,X);n.current&&(w.current=oe,j.current=ue,M.current=Ae,k.current=Ne);var Ce;A?X>0?Ce={transition:L,strokeDasharray:ve}:Ce={strokeDasharray:me}:Ce={strokeDasharray:ve};var Te=In(t),{radius:Ge}=Te,Ie=QS(Te,CR);return x.createElement("path",Gc({},Ie,{radius:typeof h=="number"?h:void 0,className:$,d:WS(Ae,Ne,oe,ue,h),ref:n,style:ZS(ZS({},Ce),t.style)}))})};function oT(e){var{cx:t,cy:n,radius:a,startAngle:o,endAngle:u}=e,c=Bt(t,n,a,o),f=Bt(t,n,a,u);return{points:[c,f],cx:t,cy:n,radius:a,startAngle:o,endAngle:u}}function kg(){return kg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},kg.apply(null,arguments)}var NR=(e,t)=>{var n=Un(t-e),a=Math.min(Math.abs(t-e),359.999);return n*a},lc=e=>{var{cx:t,cy:n,radius:a,angle:o,sign:u,isExternal:c,cornerRadius:f,cornerIsExternal:d}=e,h=f*(c?1:-1)+a,p=Math.asin(f/h)/Ic,g=d?o:o+u*p,y=Bt(t,n,h,g),b=Bt(t,n,a,g),A=d?o-u*p:o,E=Bt(t,n,h*Math.cos(p*Ic),A);return{center:y,circleTangency:b,lineTangency:E,theta:p}},lT=e=>{var{cx:t,cy:n,innerRadius:a,outerRadius:o,startAngle:u,endAngle:c}=e,f=NR(u,c),d=u+f,h=Bt(t,n,o,u),p=Bt(t,n,o,d),g="M ".concat(h.x,",").concat(h.y,`
    A `).concat(o,",").concat(o,`,0,
    `).concat(+(Math.abs(f)>180),",").concat(+(u>d),`,
    `).concat(p.x,",").concat(p.y,`
  `);if(a>0){var y=Bt(t,n,a,u),b=Bt(t,n,a,d);g+="L ".concat(b.x,",").concat(b.y,`
            A `).concat(a,",").concat(a,`,0,
            `).concat(+(Math.abs(f)>180),",").concat(+(u<=d),`,
            `).concat(y.x,",").concat(y.y," Z")}else g+="L ".concat(t,",").concat(n," Z");return g},RR=e=>{var{cx:t,cy:n,innerRadius:a,outerRadius:o,cornerRadius:u,forceCornerRadius:c,cornerIsExternal:f,startAngle:d,endAngle:h}=e,p=Un(h-d),{circleTangency:g,lineTangency:y,theta:b}=lc({cx:t,cy:n,radius:o,angle:d,sign:p,cornerRadius:u,cornerIsExternal:f}),{circleTangency:A,lineTangency:E,theta:w}=lc({cx:t,cy:n,radius:o,angle:h,sign:-p,cornerRadius:u,cornerIsExternal:f}),j=f?Math.abs(d-h):Math.abs(d-h)-b-w;if(j<0)return c?"M ".concat(y.x,",").concat(y.y,`
        a`).concat(u,",").concat(u,",0,0,1,").concat(u*2,`,0
        a`).concat(u,",").concat(u,",0,0,1,").concat(-u*2,`,0
      `):lT({cx:t,cy:n,innerRadius:a,outerRadius:o,startAngle:d,endAngle:h});var M="M ".concat(y.x,",").concat(y.y,`
    A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(g.x,",").concat(g.y,`
    A`).concat(o,",").concat(o,",0,").concat(+(j>180),",").concat(+(p<0),",").concat(A.x,",").concat(A.y,`
    A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(E.x,",").concat(E.y,`
  `);if(a>0){var{circleTangency:k,lineTangency:N,theta:D}=lc({cx:t,cy:n,radius:a,angle:d,sign:p,isExternal:!0,cornerRadius:u,cornerIsExternal:f}),{circleTangency:$,lineTangency:Y,theta:F}=lc({cx:t,cy:n,radius:a,angle:h,sign:-p,isExternal:!0,cornerRadius:u,cornerIsExternal:f}),W=f?Math.abs(d-h):Math.abs(d-h)-D-F;if(W<0&&u===0)return"".concat(M,"L").concat(t,",").concat(n,"Z");M+="L".concat(Y.x,",").concat(Y.y,`
      A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat($.x,",").concat($.y,`
      A`).concat(a,",").concat(a,",0,").concat(+(W>180),",").concat(+(p>0),",").concat(k.x,",").concat(k.y,`
      A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(N.x,",").concat(N.y,"Z")}else M+="L".concat(t,",").concat(n,"Z");return M},LR={cx:0,cy:0,innerRadius:0,outerRadius:0,startAngle:0,endAngle:0,cornerRadius:0,forceCornerRadius:!1,cornerIsExternal:!1},$R=e=>{var t=Yn(e,LR),{cx:n,cy:a,innerRadius:o,outerRadius:u,cornerRadius:c,forceCornerRadius:f,cornerIsExternal:d,startAngle:h,endAngle:p,className:g}=t;if(u<o||h===p)return null;var y=nt("recharts-sector",g),b=u-o,A=Ra(c,b,0,!0),E;return A>0&&Math.abs(h-p)<360?E=RR({cx:n,cy:a,innerRadius:o,outerRadius:u,cornerRadius:Math.min(A,b/2),forceCornerRadius:f,cornerIsExternal:d,startAngle:h,endAngle:p}):E=lT({cx:n,cy:a,innerRadius:o,outerRadius:u,startAngle:h,endAngle:p}),x.createElement("path",kg({},In(t),{className:y,d:E}))};function UR(e,t,n){var a,o,u,c;if(e==="horizontal")a=t.x,u=a,o=n.top,c=n.top+n.height;else if(e==="vertical")o=t.y,c=o,a=n.left,u=n.left+n.width;else if(t.cx!=null&&t.cy!=null)if(e==="centric"){var{cx:f,cy:d,innerRadius:h,outerRadius:p,angle:g}=t,y=Bt(f,d,h,g),b=Bt(f,d,p,g);a=y.x,o=y.y,u=b.x,c=b.y}else return oT(t);return[{x:a,y:o},{x:u,y:c}]}var Mm={},km={},_m={},JS;function BR(){return JS||(JS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=fO();function n(a){return t.isSymbol(a)?NaN:Number(a)}e.toNumber=n})(_m)),_m}var e2;function IR(){return e2||(e2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=BR();function n(a){return a?(a=t.toNumber(a),a===1/0||a===-1/0?(a<0?-1:1)*Number.MAX_VALUE:a===a?a:0):a===0?a:0}e.toFinite=n})(km)),km}var t2;function qR(){return t2||(t2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=dO(),n=IR();function a(o,u,c){c&&typeof c!="number"&&t.isIterateeCall(o,u,c)&&(u=c=void 0),o=n.toFinite(o),u===void 0?(u=o,o=0):u=n.toFinite(u),c=c===void 0?o<u?1:-1:n.toFinite(c);const f=Math.max(Math.ceil((u-o)/(c||1)),0),d=new Array(f);for(let h=0;h<f;h++)d[h]=o,o+=c;return d}e.range=a})(Mm)),Mm}var Dm,n2;function HR(){return n2||(n2=1,Dm=qR().range),Dm}var YR=HR();const uT=Si(YR);function Pa(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function GR(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Bv(e){let t,n,a;e.length!==2?(t=Pa,n=(f,d)=>Pa(e(f),d),a=(f,d)=>e(f)-d):(t=e===Pa||e===GR?e:XR,n=e,a=e);function o(f,d,h=0,p=f.length){if(h<p){if(t(d,d)!==0)return p;do{const g=h+p>>>1;n(f[g],d)<0?h=g+1:p=g}while(h<p)}return h}function u(f,d,h=0,p=f.length){if(h<p){if(t(d,d)!==0)return p;do{const g=h+p>>>1;n(f[g],d)<=0?h=g+1:p=g}while(h<p)}return h}function c(f,d,h=0,p=f.length){const g=o(f,d,h,p-1);return g>h&&a(f[g-1],d)>-a(f[g],d)?g-1:g}return{left:o,center:c,right:u}}function XR(){return 0}function sT(e){return e===null?NaN:+e}function*KR(e,t){for(let n of e)n!=null&&(n=+n)>=n&&(yield n)}const VR=Bv(Pa),wu=VR.right;Bv(sT).center;class r2 extends Map{constructor(t,n=QR){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),t!=null)for(const[a,o]of t)this.set(a,o)}get(t){return super.get(a2(this,t))}has(t){return super.has(a2(this,t))}set(t,n){return super.set(FR(this,t),n)}delete(t){return super.delete(ZR(this,t))}}function a2({_intern:e,_key:t},n){const a=t(n);return e.has(a)?e.get(a):n}function FR({_intern:e,_key:t},n){const a=t(n);return e.has(a)?e.get(a):(e.set(a,n),n)}function ZR({_intern:e,_key:t},n){const a=t(n);return e.has(a)&&(n=e.get(a),e.delete(a)),n}function QR(e){return e!==null&&typeof e=="object"?e.valueOf():e}function WR(e=Pa){if(e===Pa)return cT;if(typeof e!="function")throw new TypeError("compare is not a function");return(t,n)=>{const a=e(t,n);return a||a===0?a:(e(n,n)===0)-(e(t,t)===0)}}function cT(e,t){return(e==null||!(e>=e))-(t==null||!(t>=t))||(e<t?-1:e>t?1:0)}const JR=Math.sqrt(50),e5=Math.sqrt(10),t5=Math.sqrt(2);function Xc(e,t,n){const a=(t-e)/Math.max(0,n),o=Math.floor(Math.log10(a)),u=a/Math.pow(10,o),c=u>=JR?10:u>=e5?5:u>=t5?2:1;let f,d,h;return o<0?(h=Math.pow(10,-o)/c,f=Math.round(e*h),d=Math.round(t*h),f/h<e&&++f,d/h>t&&--d,h=-h):(h=Math.pow(10,o)*c,f=Math.round(e/h),d=Math.round(t/h),f*h<e&&++f,d*h>t&&--d),d<f&&.5<=n&&n<2?Xc(e,t,n*2):[f,d,h]}function _g(e,t,n){if(t=+t,e=+e,n=+n,!(n>0))return[];if(e===t)return[e];const a=t<e,[o,u,c]=a?Xc(t,e,n):Xc(e,t,n);if(!(u>=o))return[];const f=u-o+1,d=new Array(f);if(a)if(c<0)for(let h=0;h<f;++h)d[h]=(u-h)/-c;else for(let h=0;h<f;++h)d[h]=(u-h)*c;else if(c<0)for(let h=0;h<f;++h)d[h]=(o+h)/-c;else for(let h=0;h<f;++h)d[h]=(o+h)*c;return d}function Dg(e,t,n){return t=+t,e=+e,n=+n,Xc(e,t,n)[2]}function zg(e,t,n){t=+t,e=+e,n=+n;const a=t<e,o=a?Dg(t,e,n):Dg(e,t,n);return(a?-1:1)*(o<0?1/-o:o)}function i2(e,t){let n;for(const a of e)a!=null&&(n<a||n===void 0&&a>=a)&&(n=a);return n}function o2(e,t){let n;for(const a of e)a!=null&&(n>a||n===void 0&&a>=a)&&(n=a);return n}function fT(e,t,n=0,a=1/0,o){if(t=Math.floor(t),n=Math.floor(Math.max(0,n)),a=Math.floor(Math.min(e.length-1,a)),!(n<=t&&t<=a))return e;for(o=o===void 0?cT:WR(o);a>n;){if(a-n>600){const d=a-n+1,h=t-n+1,p=Math.log(d),g=.5*Math.exp(2*p/3),y=.5*Math.sqrt(p*g*(d-g)/d)*(h-d/2<0?-1:1),b=Math.max(n,Math.floor(t-h*g/d+y)),A=Math.min(a,Math.floor(t+(d-h)*g/d+y));fT(e,t,b,A,o)}const u=e[t];let c=n,f=a;for(Vl(e,n,t),o(e[a],u)>0&&Vl(e,n,a);c<f;){for(Vl(e,c,f),++c,--f;o(e[c],u)<0;)++c;for(;o(e[f],u)>0;)--f}o(e[n],u)===0?Vl(e,n,f):(++f,Vl(e,f,a)),f<=t&&(n=f+1),t<=f&&(a=f-1)}return e}function Vl(e,t,n){const a=e[t];e[t]=e[n],e[n]=a}function n5(e,t,n){if(e=Float64Array.from(KR(e)),!(!(a=e.length)||isNaN(t=+t))){if(t<=0||a<2)return o2(e);if(t>=1)return i2(e);var a,o=(a-1)*t,u=Math.floor(o),c=i2(fT(e,u).subarray(0,u+1)),f=o2(e.subarray(u+1));return c+(f-c)*(o-u)}}function r5(e,t,n=sT){if(!(!(a=e.length)||isNaN(t=+t))){if(t<=0||a<2)return+n(e[0],0,e);if(t>=1)return+n(e[a-1],a-1,e);var a,o=(a-1)*t,u=Math.floor(o),c=+n(e[u],u,e),f=+n(e[u+1],u+1,e);return c+(f-c)*(o-u)}}function a5(e,t,n){e=+e,t=+t,n=(o=arguments.length)<2?(t=e,e=0,1):o<3?1:+n;for(var a=-1,o=Math.max(0,Math.ceil((t-e)/n))|0,u=new Array(o);++a<o;)u[a]=e+a*n;return u}function Gn(e,t){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(t).domain(e);break}return this}function ta(e,t){switch(arguments.length){case 0:break;case 1:{typeof e=="function"?this.interpolator(e):this.range(e);break}default:{this.domain(e),typeof t=="function"?this.interpolator(t):this.range(t);break}}return this}const Pg=Symbol("implicit");function Iv(){var e=new r2,t=[],n=[],a=Pg;function o(u){let c=e.get(u);if(c===void 0){if(a!==Pg)return a;e.set(u,c=t.push(u)-1)}return n[c%n.length]}return o.domain=function(u){if(!arguments.length)return t.slice();t=[],e=new r2;for(const c of u)e.has(c)||e.set(c,t.push(c)-1);return o},o.range=function(u){return arguments.length?(n=Array.from(u),o):n.slice()},o.unknown=function(u){return arguments.length?(a=u,o):a},o.copy=function(){return Iv(t,n).unknown(a)},Gn.apply(o,arguments),o}function qv(){var e=Iv().unknown(void 0),t=e.domain,n=e.range,a=0,o=1,u,c,f=!1,d=0,h=0,p=.5;delete e.unknown;function g(){var y=t().length,b=o<a,A=b?o:a,E=b?a:o;u=(E-A)/Math.max(1,y-d+h*2),f&&(u=Math.floor(u)),A+=(E-A-u*(y-d))*p,c=u*(1-d),f&&(A=Math.round(A),c=Math.round(c));var w=a5(y).map(function(j){return A+u*j});return n(b?w.reverse():w)}return e.domain=function(y){return arguments.length?(t(y),g()):t()},e.range=function(y){return arguments.length?([a,o]=y,a=+a,o=+o,g()):[a,o]},e.rangeRound=function(y){return[a,o]=y,a=+a,o=+o,f=!0,g()},e.bandwidth=function(){return c},e.step=function(){return u},e.round=function(y){return arguments.length?(f=!!y,g()):f},e.padding=function(y){return arguments.length?(d=Math.min(1,h=+y),g()):d},e.paddingInner=function(y){return arguments.length?(d=Math.min(1,y),g()):d},e.paddingOuter=function(y){return arguments.length?(h=+y,g()):h},e.align=function(y){return arguments.length?(p=Math.max(0,Math.min(1,y)),g()):p},e.copy=function(){return qv(t(),[a,o]).round(f).paddingInner(d).paddingOuter(h).align(p)},Gn.apply(g(),arguments)}function dT(e){var t=e.copy;return e.padding=e.paddingOuter,delete e.paddingInner,delete e.paddingOuter,e.copy=function(){return dT(t())},e}function i5(){return dT(qv.apply(null,arguments).paddingInner(1))}function Hv(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function hT(e,t){var n=Object.create(e.prototype);for(var a in t)n[a]=t[a];return n}function Su(){}var su=.7,Kc=1/su,xo="\\s*([+-]?\\d+)\\s*",cu="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",mr="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",o5=/^#([0-9a-f]{3,8})$/,l5=new RegExp(`^rgb\\(${xo},${xo},${xo}\\)$`),u5=new RegExp(`^rgb\\(${mr},${mr},${mr}\\)$`),s5=new RegExp(`^rgba\\(${xo},${xo},${xo},${cu}\\)$`),c5=new RegExp(`^rgba\\(${mr},${mr},${mr},${cu}\\)$`),f5=new RegExp(`^hsl\\(${cu},${mr},${mr}\\)$`),d5=new RegExp(`^hsla\\(${cu},${mr},${mr},${cu}\\)$`),l2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Hv(Su,fu,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:u2,formatHex:u2,formatHex8:h5,formatHsl:p5,formatRgb:s2,toString:s2});function u2(){return this.rgb().formatHex()}function h5(){return this.rgb().formatHex8()}function p5(){return pT(this).formatHsl()}function s2(){return this.rgb().formatRgb()}function fu(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=o5.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?c2(t):n===3?new sn(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?uc(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?uc(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=l5.exec(e))?new sn(t[1],t[2],t[3],1):(t=u5.exec(e))?new sn(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=s5.exec(e))?uc(t[1],t[2],t[3],t[4]):(t=c5.exec(e))?uc(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=f5.exec(e))?h2(t[1],t[2]/100,t[3]/100,1):(t=d5.exec(e))?h2(t[1],t[2]/100,t[3]/100,t[4]):l2.hasOwnProperty(e)?c2(l2[e]):e==="transparent"?new sn(NaN,NaN,NaN,0):null}function c2(e){return new sn(e>>16&255,e>>8&255,e&255,1)}function uc(e,t,n,a){return a<=0&&(e=t=n=NaN),new sn(e,t,n,a)}function m5(e){return e instanceof Su||(e=fu(e)),e?(e=e.rgb(),new sn(e.r,e.g,e.b,e.opacity)):new sn}function Ng(e,t,n,a){return arguments.length===1?m5(e):new sn(e,t,n,a??1)}function sn(e,t,n,a){this.r=+e,this.g=+t,this.b=+n,this.opacity=+a}Hv(sn,Ng,hT(Su,{brighter(e){return e=e==null?Kc:Math.pow(Kc,e),new sn(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?su:Math.pow(su,e),new sn(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new sn(hi(this.r),hi(this.g),hi(this.b),Vc(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:f2,formatHex:f2,formatHex8:g5,formatRgb:d2,toString:d2}));function f2(){return`#${ui(this.r)}${ui(this.g)}${ui(this.b)}`}function g5(){return`#${ui(this.r)}${ui(this.g)}${ui(this.b)}${ui((isNaN(this.opacity)?1:this.opacity)*255)}`}function d2(){const e=Vc(this.opacity);return`${e===1?"rgb(":"rgba("}${hi(this.r)}, ${hi(this.g)}, ${hi(this.b)}${e===1?")":`, ${e})`}`}function Vc(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function hi(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function ui(e){return e=hi(e),(e<16?"0":"")+e.toString(16)}function h2(e,t,n,a){return a<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new nr(e,t,n,a)}function pT(e){if(e instanceof nr)return new nr(e.h,e.s,e.l,e.opacity);if(e instanceof Su||(e=fu(e)),!e)return new nr;if(e instanceof nr)return e;e=e.rgb();var t=e.r/255,n=e.g/255,a=e.b/255,o=Math.min(t,n,a),u=Math.max(t,n,a),c=NaN,f=u-o,d=(u+o)/2;return f?(t===u?c=(n-a)/f+(n<a)*6:n===u?c=(a-t)/f+2:c=(t-n)/f+4,f/=d<.5?u+o:2-u-o,c*=60):f=d>0&&d<1?0:c,new nr(c,f,d,e.opacity)}function v5(e,t,n,a){return arguments.length===1?pT(e):new nr(e,t,n,a??1)}function nr(e,t,n,a){this.h=+e,this.s=+t,this.l=+n,this.opacity=+a}Hv(nr,v5,hT(Su,{brighter(e){return e=e==null?Kc:Math.pow(Kc,e),new nr(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?su:Math.pow(su,e),new nr(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,a=n+(n<.5?n:1-n)*t,o=2*n-a;return new sn(zm(e>=240?e-240:e+120,o,a),zm(e,o,a),zm(e<120?e+240:e-120,o,a),this.opacity)},clamp(){return new nr(p2(this.h),sc(this.s),sc(this.l),Vc(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const e=Vc(this.opacity);return`${e===1?"hsl(":"hsla("}${p2(this.h)}, ${sc(this.s)*100}%, ${sc(this.l)*100}%${e===1?")":`, ${e})`}`}}));function p2(e){return e=(e||0)%360,e<0?e+360:e}function sc(e){return Math.max(0,Math.min(1,e||0))}function zm(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}const Yv=e=>()=>e;function y5(e,t){return function(n){return e+n*t}}function b5(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(a){return Math.pow(e+a*t,n)}}function x5(e){return(e=+e)==1?mT:function(t,n){return n-t?b5(t,n,e):Yv(isNaN(t)?n:t)}}function mT(e,t){var n=t-e;return n?y5(e,n):Yv(isNaN(e)?t:e)}const m2=(function e(t){var n=x5(t);function a(o,u){var c=n((o=Ng(o)).r,(u=Ng(u)).r),f=n(o.g,u.g),d=n(o.b,u.b),h=mT(o.opacity,u.opacity);return function(p){return o.r=c(p),o.g=f(p),o.b=d(p),o.opacity=h(p),o+""}}return a.gamma=e,a})(1);function w5(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,a=t.slice(),o;return function(u){for(o=0;o<n;++o)a[o]=e[o]*(1-u)+t[o]*u;return a}}function S5(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function E5(e,t){var n=t?t.length:0,a=e?Math.min(n,e.length):0,o=new Array(a),u=new Array(n),c;for(c=0;c<a;++c)o[c]=No(e[c],t[c]);for(;c<n;++c)u[c]=t[c];return function(f){for(c=0;c<a;++c)u[c]=o[c](f);return u}}function A5(e,t){var n=new Date;return e=+e,t=+t,function(a){return n.setTime(e*(1-a)+t*a),n}}function Fc(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function O5(e,t){var n={},a={},o;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(o in t)o in e?n[o]=No(e[o],t[o]):a[o]=t[o];return function(u){for(o in n)a[o]=n[o](u);return a}}var Rg=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Pm=new RegExp(Rg.source,"g");function T5(e){return function(){return e}}function j5(e){return function(t){return e(t)+""}}function C5(e,t){var n=Rg.lastIndex=Pm.lastIndex=0,a,o,u,c=-1,f=[],d=[];for(e=e+"",t=t+"";(a=Rg.exec(e))&&(o=Pm.exec(t));)(u=o.index)>n&&(u=t.slice(n,u),f[c]?f[c]+=u:f[++c]=u),(a=a[0])===(o=o[0])?f[c]?f[c]+=o:f[++c]=o:(f[++c]=null,d.push({i:c,x:Fc(a,o)})),n=Pm.lastIndex;return n<t.length&&(u=t.slice(n),f[c]?f[c]+=u:f[++c]=u),f.length<2?d[0]?j5(d[0].x):T5(t):(t=d.length,function(h){for(var p=0,g;p<t;++p)f[(g=d[p]).i]=g.x(h);return f.join("")})}function No(e,t){var n=typeof t,a;return t==null||n==="boolean"?Yv(t):(n==="number"?Fc:n==="string"?(a=fu(t))?(t=a,m2):C5:t instanceof fu?m2:t instanceof Date?A5:S5(t)?w5:Array.isArray(t)?E5:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?O5:Fc)(e,t)}function Gv(e,t){return e=+e,t=+t,function(n){return Math.round(e*(1-n)+t*n)}}function M5(e,t){t===void 0&&(t=e,e=No);for(var n=0,a=t.length-1,o=t[0],u=new Array(a<0?0:a);n<a;)u[n]=e(o,o=t[++n]);return function(c){var f=Math.max(0,Math.min(a-1,Math.floor(c*=a)));return u[f](c-f)}}function k5(e){return function(){return e}}function Zc(e){return+e}var g2=[0,1];function Wt(e){return e}function Lg(e,t){return(t-=e=+e)?function(n){return(n-e)/t}:k5(isNaN(t)?NaN:.5)}function _5(e,t){var n;return e>t&&(n=e,e=t,t=n),function(a){return Math.max(e,Math.min(t,a))}}function D5(e,t,n){var a=e[0],o=e[1],u=t[0],c=t[1];return o<a?(a=Lg(o,a),u=n(c,u)):(a=Lg(a,o),u=n(u,c)),function(f){return u(a(f))}}function z5(e,t,n){var a=Math.min(e.length,t.length)-1,o=new Array(a),u=new Array(a),c=-1;for(e[a]<e[0]&&(e=e.slice().reverse(),t=t.slice().reverse());++c<a;)o[c]=Lg(e[c],e[c+1]),u[c]=n(t[c],t[c+1]);return function(f){var d=wu(e,f,1,a)-1;return u[d](o[d](f))}}function Eu(e,t){return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())}function Nf(){var e=g2,t=g2,n=No,a,o,u,c=Wt,f,d,h;function p(){var y=Math.min(e.length,t.length);return c!==Wt&&(c=_5(e[0],e[y-1])),f=y>2?z5:D5,d=h=null,g}function g(y){return y==null||isNaN(y=+y)?u:(d||(d=f(e.map(a),t,n)))(a(c(y)))}return g.invert=function(y){return c(o((h||(h=f(t,e.map(a),Fc)))(y)))},g.domain=function(y){return arguments.length?(e=Array.from(y,Zc),p()):e.slice()},g.range=function(y){return arguments.length?(t=Array.from(y),p()):t.slice()},g.rangeRound=function(y){return t=Array.from(y),n=Gv,p()},g.clamp=function(y){return arguments.length?(c=y?!0:Wt,p()):c!==Wt},g.interpolate=function(y){return arguments.length?(n=y,p()):n},g.unknown=function(y){return arguments.length?(u=y,g):u},function(y,b){return a=y,o=b,p()}}function Xv(){return Nf()(Wt,Wt)}function P5(e){return Math.abs(e=Math.round(e))>=1e21?e.toLocaleString("en").replace(/,/g,""):e.toString(10)}function Qc(e,t){if((n=(e=t?e.toExponential(t-1):e.toExponential()).indexOf("e"))<0)return null;var n,a=e.slice(0,n);return[a.length>1?a[0]+a.slice(2):a,+e.slice(n+1)]}function To(e){return e=Qc(Math.abs(e)),e?e[1]:NaN}function N5(e,t){return function(n,a){for(var o=n.length,u=[],c=0,f=e[0],d=0;o>0&&f>0&&(d+f+1>a&&(f=Math.max(1,a-d)),u.push(n.substring(o-=f,o+f)),!((d+=f+1)>a));)f=e[c=(c+1)%e.length];return u.reverse().join(t)}}function R5(e){return function(t){return t.replace(/[0-9]/g,function(n){return e[+n]})}}var L5=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function du(e){if(!(t=L5.exec(e)))throw new Error("invalid format: "+e);var t;return new Kv({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}du.prototype=Kv.prototype;function Kv(e){this.fill=e.fill===void 0?" ":e.fill+"",this.align=e.align===void 0?">":e.align+"",this.sign=e.sign===void 0?"-":e.sign+"",this.symbol=e.symbol===void 0?"":e.symbol+"",this.zero=!!e.zero,this.width=e.width===void 0?void 0:+e.width,this.comma=!!e.comma,this.precision=e.precision===void 0?void 0:+e.precision,this.trim=!!e.trim,this.type=e.type===void 0?"":e.type+""}Kv.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function $5(e){e:for(var t=e.length,n=1,a=-1,o;n<t;++n)switch(e[n]){case".":a=o=n;break;case"0":a===0&&(a=n),o=n;break;default:if(!+e[n])break e;a>0&&(a=0);break}return a>0?e.slice(0,a)+e.slice(o+1):e}var gT;function U5(e,t){var n=Qc(e,t);if(!n)return e+"";var a=n[0],o=n[1],u=o-(gT=Math.max(-8,Math.min(8,Math.floor(o/3)))*3)+1,c=a.length;return u===c?a:u>c?a+new Array(u-c+1).join("0"):u>0?a.slice(0,u)+"."+a.slice(u):"0."+new Array(1-u).join("0")+Qc(e,Math.max(0,t+u-1))[0]}function v2(e,t){var n=Qc(e,t);if(!n)return e+"";var a=n[0],o=n[1];return o<0?"0."+new Array(-o).join("0")+a:a.length>o+1?a.slice(0,o+1)+"."+a.slice(o+1):a+new Array(o-a.length+2).join("0")}const y2={"%":(e,t)=>(e*100).toFixed(t),b:e=>Math.round(e).toString(2),c:e=>e+"",d:P5,e:(e,t)=>e.toExponential(t),f:(e,t)=>e.toFixed(t),g:(e,t)=>e.toPrecision(t),o:e=>Math.round(e).toString(8),p:(e,t)=>v2(e*100,t),r:v2,s:U5,X:e=>Math.round(e).toString(16).toUpperCase(),x:e=>Math.round(e).toString(16)};function b2(e){return e}var x2=Array.prototype.map,w2=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function B5(e){var t=e.grouping===void 0||e.thousands===void 0?b2:N5(x2.call(e.grouping,Number),e.thousands+""),n=e.currency===void 0?"":e.currency[0]+"",a=e.currency===void 0?"":e.currency[1]+"",o=e.decimal===void 0?".":e.decimal+"",u=e.numerals===void 0?b2:R5(x2.call(e.numerals,String)),c=e.percent===void 0?"%":e.percent+"",f=e.minus===void 0?"−":e.minus+"",d=e.nan===void 0?"NaN":e.nan+"";function h(g){g=du(g);var y=g.fill,b=g.align,A=g.sign,E=g.symbol,w=g.zero,j=g.width,M=g.comma,k=g.precision,N=g.trim,D=g.type;D==="n"?(M=!0,D="g"):y2[D]||(k===void 0&&(k=12),N=!0,D="g"),(w||y==="0"&&b==="=")&&(w=!0,y="0",b="=");var $=E==="$"?n:E==="#"&&/[boxX]/.test(D)?"0"+D.toLowerCase():"",Y=E==="$"?a:/[%p]/.test(D)?c:"",F=y2[D],W=/[defgprs%]/.test(D);k=k===void 0?6:/[gprs]/.test(D)?Math.max(1,Math.min(21,k)):Math.max(0,Math.min(20,k));function le(te){var ae=$,se=Y,me,ve,L;if(D==="c")se=F(te)+se,te="";else{te=+te;var X=te<0||1/te<0;if(te=isNaN(te)?d:F(Math.abs(te),k),N&&(te=$5(te)),X&&+te==0&&A!=="+"&&(X=!1),ae=(X?A==="("?A:f:A==="-"||A==="("?"":A)+ae,se=(D==="s"?w2[8+gT/3]:"")+se+(X&&A==="("?")":""),W){for(me=-1,ve=te.length;++me<ve;)if(L=te.charCodeAt(me),48>L||L>57){se=(L===46?o+te.slice(me+1):te.slice(me))+se,te=te.slice(0,me);break}}}M&&!w&&(te=t(te,1/0));var oe=ae.length+te.length+se.length,ue=oe<j?new Array(j-oe+1).join(y):"";switch(M&&w&&(te=t(ue+te,ue.length?j-se.length:1/0),ue=""),b){case"<":te=ae+te+se+ue;break;case"=":te=ae+ue+te+se;break;case"^":te=ue.slice(0,oe=ue.length>>1)+ae+te+se+ue.slice(oe);break;default:te=ue+ae+te+se;break}return u(te)}return le.toString=function(){return g+""},le}function p(g,y){var b=h((g=du(g),g.type="f",g)),A=Math.max(-8,Math.min(8,Math.floor(To(y)/3)))*3,E=Math.pow(10,-A),w=w2[8+A/3];return function(j){return b(E*j)+w}}return{format:h,formatPrefix:p}}var cc,Vv,vT;I5({thousands:",",grouping:[3],currency:["$",""]});function I5(e){return cc=B5(e),Vv=cc.format,vT=cc.formatPrefix,cc}function q5(e){return Math.max(0,-To(Math.abs(e)))}function H5(e,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(To(t)/3)))*3-To(Math.abs(e)))}function Y5(e,t){return e=Math.abs(e),t=Math.abs(t)-e,Math.max(0,To(t)-To(e))+1}function yT(e,t,n,a){var o=zg(e,t,n),u;switch(a=du(a??",f"),a.type){case"s":{var c=Math.max(Math.abs(e),Math.abs(t));return a.precision==null&&!isNaN(u=H5(o,c))&&(a.precision=u),vT(a,c)}case"":case"e":case"g":case"p":case"r":{a.precision==null&&!isNaN(u=Y5(o,Math.max(Math.abs(e),Math.abs(t))))&&(a.precision=u-(a.type==="e"));break}case"f":case"%":{a.precision==null&&!isNaN(u=q5(o))&&(a.precision=u-(a.type==="%")*2);break}}return Vv(a)}function Ua(e){var t=e.domain;return e.ticks=function(n){var a=t();return _g(a[0],a[a.length-1],n??10)},e.tickFormat=function(n,a){var o=t();return yT(o[0],o[o.length-1],n??10,a)},e.nice=function(n){n==null&&(n=10);var a=t(),o=0,u=a.length-1,c=a[o],f=a[u],d,h,p=10;for(f<c&&(h=c,c=f,f=h,h=o,o=u,u=h);p-- >0;){if(h=Dg(c,f,n),h===d)return a[o]=c,a[u]=f,t(a);if(h>0)c=Math.floor(c/h)*h,f=Math.ceil(f/h)*h;else if(h<0)c=Math.ceil(c*h)/h,f=Math.floor(f*h)/h;else break;d=h}return e},e}function bT(){var e=Xv();return e.copy=function(){return Eu(e,bT())},Gn.apply(e,arguments),Ua(e)}function xT(e){var t;function n(a){return a==null||isNaN(a=+a)?t:a}return n.invert=n,n.domain=n.range=function(a){return arguments.length?(e=Array.from(a,Zc),n):e.slice()},n.unknown=function(a){return arguments.length?(t=a,n):t},n.copy=function(){return xT(e).unknown(t)},e=arguments.length?Array.from(e,Zc):[0,1],Ua(n)}function wT(e,t){e=e.slice();var n=0,a=e.length-1,o=e[n],u=e[a],c;return u<o&&(c=n,n=a,a=c,c=o,o=u,u=c),e[n]=t.floor(o),e[a]=t.ceil(u),e}function S2(e){return Math.log(e)}function E2(e){return Math.exp(e)}function G5(e){return-Math.log(-e)}function X5(e){return-Math.exp(-e)}function K5(e){return isFinite(e)?+("1e"+e):e<0?0:e}function V5(e){return e===10?K5:e===Math.E?Math.exp:t=>Math.pow(e,t)}function F5(e){return e===Math.E?Math.log:e===10&&Math.log10||e===2&&Math.log2||(e=Math.log(e),t=>Math.log(t)/e)}function A2(e){return(t,n)=>-e(-t,n)}function Fv(e){const t=e(S2,E2),n=t.domain;let a=10,o,u;function c(){return o=F5(a),u=V5(a),n()[0]<0?(o=A2(o),u=A2(u),e(G5,X5)):e(S2,E2),t}return t.base=function(f){return arguments.length?(a=+f,c()):a},t.domain=function(f){return arguments.length?(n(f),c()):n()},t.ticks=f=>{const d=n();let h=d[0],p=d[d.length-1];const g=p<h;g&&([h,p]=[p,h]);let y=o(h),b=o(p),A,E;const w=f==null?10:+f;let j=[];if(!(a%1)&&b-y<w){if(y=Math.floor(y),b=Math.ceil(b),h>0){for(;y<=b;++y)for(A=1;A<a;++A)if(E=y<0?A/u(-y):A*u(y),!(E<h)){if(E>p)break;j.push(E)}}else for(;y<=b;++y)for(A=a-1;A>=1;--A)if(E=y>0?A/u(-y):A*u(y),!(E<h)){if(E>p)break;j.push(E)}j.length*2<w&&(j=_g(h,p,w))}else j=_g(y,b,Math.min(b-y,w)).map(u);return g?j.reverse():j},t.tickFormat=(f,d)=>{if(f==null&&(f=10),d==null&&(d=a===10?"s":","),typeof d!="function"&&(!(a%1)&&(d=du(d)).precision==null&&(d.trim=!0),d=Vv(d)),f===1/0)return d;const h=Math.max(1,a*f/t.ticks().length);return p=>{let g=p/u(Math.round(o(p)));return g*a<a-.5&&(g*=a),g<=h?d(p):""}},t.nice=()=>n(wT(n(),{floor:f=>u(Math.floor(o(f))),ceil:f=>u(Math.ceil(o(f)))})),t}function ST(){const e=Fv(Nf()).domain([1,10]);return e.copy=()=>Eu(e,ST()).base(e.base()),Gn.apply(e,arguments),e}function O2(e){return function(t){return Math.sign(t)*Math.log1p(Math.abs(t/e))}}function T2(e){return function(t){return Math.sign(t)*Math.expm1(Math.abs(t))*e}}function Zv(e){var t=1,n=e(O2(t),T2(t));return n.constant=function(a){return arguments.length?e(O2(t=+a),T2(t)):t},Ua(n)}function ET(){var e=Zv(Nf());return e.copy=function(){return Eu(e,ET()).constant(e.constant())},Gn.apply(e,arguments)}function j2(e){return function(t){return t<0?-Math.pow(-t,e):Math.pow(t,e)}}function Z5(e){return e<0?-Math.sqrt(-e):Math.sqrt(e)}function Q5(e){return e<0?-e*e:e*e}function Qv(e){var t=e(Wt,Wt),n=1;function a(){return n===1?e(Wt,Wt):n===.5?e(Z5,Q5):e(j2(n),j2(1/n))}return t.exponent=function(o){return arguments.length?(n=+o,a()):n},Ua(t)}function Wv(){var e=Qv(Nf());return e.copy=function(){return Eu(e,Wv()).exponent(e.exponent())},Gn.apply(e,arguments),e}function W5(){return Wv.apply(null,arguments).exponent(.5)}function C2(e){return Math.sign(e)*e*e}function J5(e){return Math.sign(e)*Math.sqrt(Math.abs(e))}function AT(){var e=Xv(),t=[0,1],n=!1,a;function o(u){var c=J5(e(u));return isNaN(c)?a:n?Math.round(c):c}return o.invert=function(u){return e.invert(C2(u))},o.domain=function(u){return arguments.length?(e.domain(u),o):e.domain()},o.range=function(u){return arguments.length?(e.range((t=Array.from(u,Zc)).map(C2)),o):t.slice()},o.rangeRound=function(u){return o.range(u).round(!0)},o.round=function(u){return arguments.length?(n=!!u,o):n},o.clamp=function(u){return arguments.length?(e.clamp(u),o):e.clamp()},o.unknown=function(u){return arguments.length?(a=u,o):a},o.copy=function(){return AT(e.domain(),t).round(n).clamp(e.clamp()).unknown(a)},Gn.apply(o,arguments),Ua(o)}function OT(){var e=[],t=[],n=[],a;function o(){var c=0,f=Math.max(1,t.length);for(n=new Array(f-1);++c<f;)n[c-1]=r5(e,c/f);return u}function u(c){return c==null||isNaN(c=+c)?a:t[wu(n,c)]}return u.invertExtent=function(c){var f=t.indexOf(c);return f<0?[NaN,NaN]:[f>0?n[f-1]:e[0],f<n.length?n[f]:e[e.length-1]]},u.domain=function(c){if(!arguments.length)return e.slice();e=[];for(let f of c)f!=null&&!isNaN(f=+f)&&e.push(f);return e.sort(Pa),o()},u.range=function(c){return arguments.length?(t=Array.from(c),o()):t.slice()},u.unknown=function(c){return arguments.length?(a=c,u):a},u.quantiles=function(){return n.slice()},u.copy=function(){return OT().domain(e).range(t).unknown(a)},Gn.apply(u,arguments)}function TT(){var e=0,t=1,n=1,a=[.5],o=[0,1],u;function c(d){return d!=null&&d<=d?o[wu(a,d,0,n)]:u}function f(){var d=-1;for(a=new Array(n);++d<n;)a[d]=((d+1)*t-(d-n)*e)/(n+1);return c}return c.domain=function(d){return arguments.length?([e,t]=d,e=+e,t=+t,f()):[e,t]},c.range=function(d){return arguments.length?(n=(o=Array.from(d)).length-1,f()):o.slice()},c.invertExtent=function(d){var h=o.indexOf(d);return h<0?[NaN,NaN]:h<1?[e,a[0]]:h>=n?[a[n-1],t]:[a[h-1],a[h]]},c.unknown=function(d){return arguments.length&&(u=d),c},c.thresholds=function(){return a.slice()},c.copy=function(){return TT().domain([e,t]).range(o).unknown(u)},Gn.apply(Ua(c),arguments)}function jT(){var e=[.5],t=[0,1],n,a=1;function o(u){return u!=null&&u<=u?t[wu(e,u,0,a)]:n}return o.domain=function(u){return arguments.length?(e=Array.from(u),a=Math.min(e.length,t.length-1),o):e.slice()},o.range=function(u){return arguments.length?(t=Array.from(u),a=Math.min(e.length,t.length-1),o):t.slice()},o.invertExtent=function(u){var c=t.indexOf(u);return[e[c-1],e[c]]},o.unknown=function(u){return arguments.length?(n=u,o):n},o.copy=function(){return jT().domain(e).range(t).unknown(n)},Gn.apply(o,arguments)}const Nm=new Date,Rm=new Date;function Et(e,t,n,a){function o(u){return e(u=arguments.length===0?new Date:new Date(+u)),u}return o.floor=u=>(e(u=new Date(+u)),u),o.ceil=u=>(e(u=new Date(u-1)),t(u,1),e(u),u),o.round=u=>{const c=o(u),f=o.ceil(u);return u-c<f-u?c:f},o.offset=(u,c)=>(t(u=new Date(+u),c==null?1:Math.floor(c)),u),o.range=(u,c,f)=>{const d=[];if(u=o.ceil(u),f=f==null?1:Math.floor(f),!(u<c)||!(f>0))return d;let h;do d.push(h=new Date(+u)),t(u,f),e(u);while(h<u&&u<c);return d},o.filter=u=>Et(c=>{if(c>=c)for(;e(c),!u(c);)c.setTime(c-1)},(c,f)=>{if(c>=c)if(f<0)for(;++f<=0;)for(;t(c,-1),!u(c););else for(;--f>=0;)for(;t(c,1),!u(c););}),n&&(o.count=(u,c)=>(Nm.setTime(+u),Rm.setTime(+c),e(Nm),e(Rm),Math.floor(n(Nm,Rm))),o.every=u=>(u=Math.floor(u),!isFinite(u)||!(u>0)?null:u>1?o.filter(a?c=>a(c)%u===0:c=>o.count(0,c)%u===0):o)),o}const Wc=Et(()=>{},(e,t)=>{e.setTime(+e+t)},(e,t)=>t-e);Wc.every=e=>(e=Math.floor(e),!isFinite(e)||!(e>0)?null:e>1?Et(t=>{t.setTime(Math.floor(t/e)*e)},(t,n)=>{t.setTime(+t+n*e)},(t,n)=>(n-t)/e):Wc);Wc.range;const Ir=1e3,Bn=Ir*60,qr=Bn*60,Zr=qr*24,Jv=Zr*7,M2=Zr*30,Lm=Zr*365,si=Et(e=>{e.setTime(e-e.getMilliseconds())},(e,t)=>{e.setTime(+e+t*Ir)},(e,t)=>(t-e)/Ir,e=>e.getUTCSeconds());si.range;const e0=Et(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*Ir)},(e,t)=>{e.setTime(+e+t*Bn)},(e,t)=>(t-e)/Bn,e=>e.getMinutes());e0.range;const t0=Et(e=>{e.setUTCSeconds(0,0)},(e,t)=>{e.setTime(+e+t*Bn)},(e,t)=>(t-e)/Bn,e=>e.getUTCMinutes());t0.range;const n0=Et(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*Ir-e.getMinutes()*Bn)},(e,t)=>{e.setTime(+e+t*qr)},(e,t)=>(t-e)/qr,e=>e.getHours());n0.range;const r0=Et(e=>{e.setUTCMinutes(0,0,0)},(e,t)=>{e.setTime(+e+t*qr)},(e,t)=>(t-e)/qr,e=>e.getUTCHours());r0.range;const Au=Et(e=>e.setHours(0,0,0,0),(e,t)=>e.setDate(e.getDate()+t),(e,t)=>(t-e-(t.getTimezoneOffset()-e.getTimezoneOffset())*Bn)/Zr,e=>e.getDate()-1);Au.range;const Rf=Et(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/Zr,e=>e.getUTCDate()-1);Rf.range;const CT=Et(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/Zr,e=>Math.floor(e/Zr));CT.range;function Ei(e){return Et(t=>{t.setDate(t.getDate()-(t.getDay()+7-e)%7),t.setHours(0,0,0,0)},(t,n)=>{t.setDate(t.getDate()+n*7)},(t,n)=>(n-t-(n.getTimezoneOffset()-t.getTimezoneOffset())*Bn)/Jv)}const Lf=Ei(0),Jc=Ei(1),e7=Ei(2),t7=Ei(3),jo=Ei(4),n7=Ei(5),r7=Ei(6);Lf.range;Jc.range;e7.range;t7.range;jo.range;n7.range;r7.range;function Ai(e){return Et(t=>{t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+7-e)%7),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCDate(t.getUTCDate()+n*7)},(t,n)=>(n-t)/Jv)}const $f=Ai(0),ef=Ai(1),a7=Ai(2),i7=Ai(3),Co=Ai(4),o7=Ai(5),l7=Ai(6);$f.range;ef.range;a7.range;i7.range;Co.range;o7.range;l7.range;const a0=Et(e=>{e.setDate(1),e.setHours(0,0,0,0)},(e,t)=>{e.setMonth(e.getMonth()+t)},(e,t)=>t.getMonth()-e.getMonth()+(t.getFullYear()-e.getFullYear())*12,e=>e.getMonth());a0.range;const i0=Et(e=>{e.setUTCDate(1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCMonth(e.getUTCMonth()+t)},(e,t)=>t.getUTCMonth()-e.getUTCMonth()+(t.getUTCFullYear()-e.getUTCFullYear())*12,e=>e.getUTCMonth());i0.range;const Qr=Et(e=>{e.setMonth(0,1),e.setHours(0,0,0,0)},(e,t)=>{e.setFullYear(e.getFullYear()+t)},(e,t)=>t.getFullYear()-e.getFullYear(),e=>e.getFullYear());Qr.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:Et(t=>{t.setFullYear(Math.floor(t.getFullYear()/e)*e),t.setMonth(0,1),t.setHours(0,0,0,0)},(t,n)=>{t.setFullYear(t.getFullYear()+n*e)});Qr.range;const Wr=Et(e=>{e.setUTCMonth(0,1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCFullYear(e.getUTCFullYear()+t)},(e,t)=>t.getUTCFullYear()-e.getUTCFullYear(),e=>e.getUTCFullYear());Wr.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:Et(t=>{t.setUTCFullYear(Math.floor(t.getUTCFullYear()/e)*e),t.setUTCMonth(0,1),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCFullYear(t.getUTCFullYear()+n*e)});Wr.range;function MT(e,t,n,a,o,u){const c=[[si,1,Ir],[si,5,5*Ir],[si,15,15*Ir],[si,30,30*Ir],[u,1,Bn],[u,5,5*Bn],[u,15,15*Bn],[u,30,30*Bn],[o,1,qr],[o,3,3*qr],[o,6,6*qr],[o,12,12*qr],[a,1,Zr],[a,2,2*Zr],[n,1,Jv],[t,1,M2],[t,3,3*M2],[e,1,Lm]];function f(h,p,g){const y=p<h;y&&([h,p]=[p,h]);const b=g&&typeof g.range=="function"?g:d(h,p,g),A=b?b.range(h,+p+1):[];return y?A.reverse():A}function d(h,p,g){const y=Math.abs(p-h)/g,b=Bv(([,,w])=>w).right(c,y);if(b===c.length)return e.every(zg(h/Lm,p/Lm,g));if(b===0)return Wc.every(Math.max(zg(h,p,g),1));const[A,E]=c[y/c[b-1][2]<c[b][2]/y?b-1:b];return A.every(E)}return[f,d]}const[u7,s7]=MT(Wr,i0,$f,CT,r0,t0),[c7,f7]=MT(Qr,a0,Lf,Au,n0,e0);function $m(e){if(0<=e.y&&e.y<100){var t=new Date(-1,e.m,e.d,e.H,e.M,e.S,e.L);return t.setFullYear(e.y),t}return new Date(e.y,e.m,e.d,e.H,e.M,e.S,e.L)}function Um(e){if(0<=e.y&&e.y<100){var t=new Date(Date.UTC(-1,e.m,e.d,e.H,e.M,e.S,e.L));return t.setUTCFullYear(e.y),t}return new Date(Date.UTC(e.y,e.m,e.d,e.H,e.M,e.S,e.L))}function Fl(e,t,n){return{y:e,m:t,d:n,H:0,M:0,S:0,L:0}}function d7(e){var t=e.dateTime,n=e.date,a=e.time,o=e.periods,u=e.days,c=e.shortDays,f=e.months,d=e.shortMonths,h=Zl(o),p=Ql(o),g=Zl(u),y=Ql(u),b=Zl(c),A=Ql(c),E=Zl(f),w=Ql(f),j=Zl(d),M=Ql(d),k={a:X,A:oe,b:ue,B:Ae,c:null,d:N2,e:N2,f:N7,g:G7,G:K7,H:D7,I:z7,j:P7,L:kT,m:R7,M:L7,p:Ne,q:Ce,Q:$2,s:U2,S:$7,u:U7,U:B7,V:I7,w:q7,W:H7,x:null,X:null,y:Y7,Y:X7,Z:V7,"%":L2},N={a:Te,A:Ge,b:Ie,B:qt,c:null,d:R2,e:R2,f:W7,g:uL,G:cL,H:F7,I:Z7,j:Q7,L:DT,m:J7,M:eL,p:Vt,q:Ft,Q:$2,s:U2,S:tL,u:nL,U:rL,V:aL,w:iL,W:oL,x:null,X:null,y:lL,Y:sL,Z:fL,"%":L2},D={a:le,A:te,b:ae,B:se,c:me,d:z2,e:z2,f:C7,g:D2,G:_2,H:P2,I:P2,j:A7,L:j7,m:E7,M:O7,p:W,q:S7,Q:k7,s:_7,S:T7,u:v7,U:y7,V:b7,w:g7,W:x7,x:ve,X:L,y:D2,Y:_2,Z:w7,"%":M7};k.x=$(n,k),k.X=$(a,k),k.c=$(t,k),N.x=$(n,N),N.X=$(a,N),N.c=$(t,N);function $(ee,Se){return function(je){var z=[],Q=-1,H=0,K=ee.length,ne,re,ie;for(je instanceof Date||(je=new Date(+je));++Q<K;)ee.charCodeAt(Q)===37&&(z.push(ee.slice(H,Q)),(re=k2[ne=ee.charAt(++Q)])!=null?ne=ee.charAt(++Q):re=ne==="e"?" ":"0",(ie=Se[ne])&&(ne=ie(je,re)),z.push(ne),H=Q+1);return z.push(ee.slice(H,Q)),z.join("")}}function Y(ee,Se){return function(je){var z=Fl(1900,void 0,1),Q=F(z,ee,je+="",0),H,K;if(Q!=je.length)return null;if("Q"in z)return new Date(z.Q);if("s"in z)return new Date(z.s*1e3+("L"in z?z.L:0));if(Se&&!("Z"in z)&&(z.Z=0),"p"in z&&(z.H=z.H%12+z.p*12),z.m===void 0&&(z.m="q"in z?z.q:0),"V"in z){if(z.V<1||z.V>53)return null;"w"in z||(z.w=1),"Z"in z?(H=Um(Fl(z.y,0,1)),K=H.getUTCDay(),H=K>4||K===0?ef.ceil(H):ef(H),H=Rf.offset(H,(z.V-1)*7),z.y=H.getUTCFullYear(),z.m=H.getUTCMonth(),z.d=H.getUTCDate()+(z.w+6)%7):(H=$m(Fl(z.y,0,1)),K=H.getDay(),H=K>4||K===0?Jc.ceil(H):Jc(H),H=Au.offset(H,(z.V-1)*7),z.y=H.getFullYear(),z.m=H.getMonth(),z.d=H.getDate()+(z.w+6)%7)}else("W"in z||"U"in z)&&("w"in z||(z.w="u"in z?z.u%7:"W"in z?1:0),K="Z"in z?Um(Fl(z.y,0,1)).getUTCDay():$m(Fl(z.y,0,1)).getDay(),z.m=0,z.d="W"in z?(z.w+6)%7+z.W*7-(K+5)%7:z.w+z.U*7-(K+6)%7);return"Z"in z?(z.H+=z.Z/100|0,z.M+=z.Z%100,Um(z)):$m(z)}}function F(ee,Se,je,z){for(var Q=0,H=Se.length,K=je.length,ne,re;Q<H;){if(z>=K)return-1;if(ne=Se.charCodeAt(Q++),ne===37){if(ne=Se.charAt(Q++),re=D[ne in k2?Se.charAt(Q++):ne],!re||(z=re(ee,je,z))<0)return-1}else if(ne!=je.charCodeAt(z++))return-1}return z}function W(ee,Se,je){var z=h.exec(Se.slice(je));return z?(ee.p=p.get(z[0].toLowerCase()),je+z[0].length):-1}function le(ee,Se,je){var z=b.exec(Se.slice(je));return z?(ee.w=A.get(z[0].toLowerCase()),je+z[0].length):-1}function te(ee,Se,je){var z=g.exec(Se.slice(je));return z?(ee.w=y.get(z[0].toLowerCase()),je+z[0].length):-1}function ae(ee,Se,je){var z=j.exec(Se.slice(je));return z?(ee.m=M.get(z[0].toLowerCase()),je+z[0].length):-1}function se(ee,Se,je){var z=E.exec(Se.slice(je));return z?(ee.m=w.get(z[0].toLowerCase()),je+z[0].length):-1}function me(ee,Se,je){return F(ee,t,Se,je)}function ve(ee,Se,je){return F(ee,n,Se,je)}function L(ee,Se,je){return F(ee,a,Se,je)}function X(ee){return c[ee.getDay()]}function oe(ee){return u[ee.getDay()]}function ue(ee){return d[ee.getMonth()]}function Ae(ee){return f[ee.getMonth()]}function Ne(ee){return o[+(ee.getHours()>=12)]}function Ce(ee){return 1+~~(ee.getMonth()/3)}function Te(ee){return c[ee.getUTCDay()]}function Ge(ee){return u[ee.getUTCDay()]}function Ie(ee){return d[ee.getUTCMonth()]}function qt(ee){return f[ee.getUTCMonth()]}function Vt(ee){return o[+(ee.getUTCHours()>=12)]}function Ft(ee){return 1+~~(ee.getUTCMonth()/3)}return{format:function(ee){var Se=$(ee+="",k);return Se.toString=function(){return ee},Se},parse:function(ee){var Se=Y(ee+="",!1);return Se.toString=function(){return ee},Se},utcFormat:function(ee){var Se=$(ee+="",N);return Se.toString=function(){return ee},Se},utcParse:function(ee){var Se=Y(ee+="",!0);return Se.toString=function(){return ee},Se}}}var k2={"-":"",_:" ",0:"0"},zt=/^\s*\d+/,h7=/^%/,p7=/[\\^$*+?|[\]().{}]/g;function Be(e,t,n){var a=e<0?"-":"",o=(a?-e:e)+"",u=o.length;return a+(u<n?new Array(n-u+1).join(t)+o:o)}function m7(e){return e.replace(p7,"\\$&")}function Zl(e){return new RegExp("^(?:"+e.map(m7).join("|")+")","i")}function Ql(e){return new Map(e.map((t,n)=>[t.toLowerCase(),n]))}function g7(e,t,n){var a=zt.exec(t.slice(n,n+1));return a?(e.w=+a[0],n+a[0].length):-1}function v7(e,t,n){var a=zt.exec(t.slice(n,n+1));return a?(e.u=+a[0],n+a[0].length):-1}function y7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.U=+a[0],n+a[0].length):-1}function b7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.V=+a[0],n+a[0].length):-1}function x7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.W=+a[0],n+a[0].length):-1}function _2(e,t,n){var a=zt.exec(t.slice(n,n+4));return a?(e.y=+a[0],n+a[0].length):-1}function D2(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.y=+a[0]+(+a[0]>68?1900:2e3),n+a[0].length):-1}function w7(e,t,n){var a=/^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n,n+6));return a?(e.Z=a[1]?0:-(a[2]+(a[3]||"00")),n+a[0].length):-1}function S7(e,t,n){var a=zt.exec(t.slice(n,n+1));return a?(e.q=a[0]*3-3,n+a[0].length):-1}function E7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.m=a[0]-1,n+a[0].length):-1}function z2(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.d=+a[0],n+a[0].length):-1}function A7(e,t,n){var a=zt.exec(t.slice(n,n+3));return a?(e.m=0,e.d=+a[0],n+a[0].length):-1}function P2(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.H=+a[0],n+a[0].length):-1}function O7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.M=+a[0],n+a[0].length):-1}function T7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.S=+a[0],n+a[0].length):-1}function j7(e,t,n){var a=zt.exec(t.slice(n,n+3));return a?(e.L=+a[0],n+a[0].length):-1}function C7(e,t,n){var a=zt.exec(t.slice(n,n+6));return a?(e.L=Math.floor(a[0]/1e3),n+a[0].length):-1}function M7(e,t,n){var a=h7.exec(t.slice(n,n+1));return a?n+a[0].length:-1}function k7(e,t,n){var a=zt.exec(t.slice(n));return a?(e.Q=+a[0],n+a[0].length):-1}function _7(e,t,n){var a=zt.exec(t.slice(n));return a?(e.s=+a[0],n+a[0].length):-1}function N2(e,t){return Be(e.getDate(),t,2)}function D7(e,t){return Be(e.getHours(),t,2)}function z7(e,t){return Be(e.getHours()%12||12,t,2)}function P7(e,t){return Be(1+Au.count(Qr(e),e),t,3)}function kT(e,t){return Be(e.getMilliseconds(),t,3)}function N7(e,t){return kT(e,t)+"000"}function R7(e,t){return Be(e.getMonth()+1,t,2)}function L7(e,t){return Be(e.getMinutes(),t,2)}function $7(e,t){return Be(e.getSeconds(),t,2)}function U7(e){var t=e.getDay();return t===0?7:t}function B7(e,t){return Be(Lf.count(Qr(e)-1,e),t,2)}function _T(e){var t=e.getDay();return t>=4||t===0?jo(e):jo.ceil(e)}function I7(e,t){return e=_T(e),Be(jo.count(Qr(e),e)+(Qr(e).getDay()===4),t,2)}function q7(e){return e.getDay()}function H7(e,t){return Be(Jc.count(Qr(e)-1,e),t,2)}function Y7(e,t){return Be(e.getFullYear()%100,t,2)}function G7(e,t){return e=_T(e),Be(e.getFullYear()%100,t,2)}function X7(e,t){return Be(e.getFullYear()%1e4,t,4)}function K7(e,t){var n=e.getDay();return e=n>=4||n===0?jo(e):jo.ceil(e),Be(e.getFullYear()%1e4,t,4)}function V7(e){var t=e.getTimezoneOffset();return(t>0?"-":(t*=-1,"+"))+Be(t/60|0,"0",2)+Be(t%60,"0",2)}function R2(e,t){return Be(e.getUTCDate(),t,2)}function F7(e,t){return Be(e.getUTCHours(),t,2)}function Z7(e,t){return Be(e.getUTCHours()%12||12,t,2)}function Q7(e,t){return Be(1+Rf.count(Wr(e),e),t,3)}function DT(e,t){return Be(e.getUTCMilliseconds(),t,3)}function W7(e,t){return DT(e,t)+"000"}function J7(e,t){return Be(e.getUTCMonth()+1,t,2)}function eL(e,t){return Be(e.getUTCMinutes(),t,2)}function tL(e,t){return Be(e.getUTCSeconds(),t,2)}function nL(e){var t=e.getUTCDay();return t===0?7:t}function rL(e,t){return Be($f.count(Wr(e)-1,e),t,2)}function zT(e){var t=e.getUTCDay();return t>=4||t===0?Co(e):Co.ceil(e)}function aL(e,t){return e=zT(e),Be(Co.count(Wr(e),e)+(Wr(e).getUTCDay()===4),t,2)}function iL(e){return e.getUTCDay()}function oL(e,t){return Be(ef.count(Wr(e)-1,e),t,2)}function lL(e,t){return Be(e.getUTCFullYear()%100,t,2)}function uL(e,t){return e=zT(e),Be(e.getUTCFullYear()%100,t,2)}function sL(e,t){return Be(e.getUTCFullYear()%1e4,t,4)}function cL(e,t){var n=e.getUTCDay();return e=n>=4||n===0?Co(e):Co.ceil(e),Be(e.getUTCFullYear()%1e4,t,4)}function fL(){return"+0000"}function L2(){return"%"}function $2(e){return+e}function U2(e){return Math.floor(+e/1e3)}var mo,PT,NT;dL({dateTime:"%x, %X",date:"%-m/%-d/%Y",time:"%-I:%M:%S %p",periods:["AM","PM"],days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],shortDays:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],months:["January","February","March","April","May","June","July","August","September","October","November","December"],shortMonths:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]});function dL(e){return mo=d7(e),PT=mo.format,mo.parse,NT=mo.utcFormat,mo.utcParse,mo}function hL(e){return new Date(e)}function pL(e){return e instanceof Date?+e:+new Date(+e)}function o0(e,t,n,a,o,u,c,f,d,h){var p=Xv(),g=p.invert,y=p.domain,b=h(".%L"),A=h(":%S"),E=h("%I:%M"),w=h("%I %p"),j=h("%a %d"),M=h("%b %d"),k=h("%B"),N=h("%Y");function D($){return(d($)<$?b:f($)<$?A:c($)<$?E:u($)<$?w:a($)<$?o($)<$?j:M:n($)<$?k:N)($)}return p.invert=function($){return new Date(g($))},p.domain=function($){return arguments.length?y(Array.from($,pL)):y().map(hL)},p.ticks=function($){var Y=y();return e(Y[0],Y[Y.length-1],$??10)},p.tickFormat=function($,Y){return Y==null?D:h(Y)},p.nice=function($){var Y=y();return(!$||typeof $.range!="function")&&($=t(Y[0],Y[Y.length-1],$??10)),$?y(wT(Y,$)):p},p.copy=function(){return Eu(p,o0(e,t,n,a,o,u,c,f,d,h))},p}function mL(){return Gn.apply(o0(c7,f7,Qr,a0,Lf,Au,n0,e0,si,PT).domain([new Date(2e3,0,1),new Date(2e3,0,2)]),arguments)}function gL(){return Gn.apply(o0(u7,s7,Wr,i0,$f,Rf,r0,t0,si,NT).domain([Date.UTC(2e3,0,1),Date.UTC(2e3,0,2)]),arguments)}function Uf(){var e=0,t=1,n,a,o,u,c=Wt,f=!1,d;function h(g){return g==null||isNaN(g=+g)?d:c(o===0?.5:(g=(u(g)-n)*o,f?Math.max(0,Math.min(1,g)):g))}h.domain=function(g){return arguments.length?([e,t]=g,n=u(e=+e),a=u(t=+t),o=n===a?0:1/(a-n),h):[e,t]},h.clamp=function(g){return arguments.length?(f=!!g,h):f},h.interpolator=function(g){return arguments.length?(c=g,h):c};function p(g){return function(y){var b,A;return arguments.length?([b,A]=y,c=g(b,A),h):[c(0),c(1)]}}return h.range=p(No),h.rangeRound=p(Gv),h.unknown=function(g){return arguments.length?(d=g,h):d},function(g){return u=g,n=g(e),a=g(t),o=n===a?0:1/(a-n),h}}function Ba(e,t){return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown())}function RT(){var e=Ua(Uf()(Wt));return e.copy=function(){return Ba(e,RT())},ta.apply(e,arguments)}function LT(){var e=Fv(Uf()).domain([1,10]);return e.copy=function(){return Ba(e,LT()).base(e.base())},ta.apply(e,arguments)}function $T(){var e=Zv(Uf());return e.copy=function(){return Ba(e,$T()).constant(e.constant())},ta.apply(e,arguments)}function l0(){var e=Qv(Uf());return e.copy=function(){return Ba(e,l0()).exponent(e.exponent())},ta.apply(e,arguments)}function vL(){return l0.apply(null,arguments).exponent(.5)}function UT(){var e=[],t=Wt;function n(a){if(a!=null&&!isNaN(a=+a))return t((wu(e,a,1)-1)/(e.length-1))}return n.domain=function(a){if(!arguments.length)return e.slice();e=[];for(let o of a)o!=null&&!isNaN(o=+o)&&e.push(o);return e.sort(Pa),n},n.interpolator=function(a){return arguments.length?(t=a,n):t},n.range=function(){return e.map((a,o)=>t(o/(e.length-1)))},n.quantiles=function(a){return Array.from({length:a+1},(o,u)=>n5(e,u/a))},n.copy=function(){return UT(t).domain(e)},ta.apply(n,arguments)}function Bf(){var e=0,t=.5,n=1,a=1,o,u,c,f,d,h=Wt,p,g=!1,y;function b(E){return isNaN(E=+E)?y:(E=.5+((E=+p(E))-u)*(a*E<a*u?f:d),h(g?Math.max(0,Math.min(1,E)):E))}b.domain=function(E){return arguments.length?([e,t,n]=E,o=p(e=+e),u=p(t=+t),c=p(n=+n),f=o===u?0:.5/(u-o),d=u===c?0:.5/(c-u),a=u<o?-1:1,b):[e,t,n]},b.clamp=function(E){return arguments.length?(g=!!E,b):g},b.interpolator=function(E){return arguments.length?(h=E,b):h};function A(E){return function(w){var j,M,k;return arguments.length?([j,M,k]=w,h=M5(E,[j,M,k]),b):[h(0),h(.5),h(1)]}}return b.range=A(No),b.rangeRound=A(Gv),b.unknown=function(E){return arguments.length?(y=E,b):y},function(E){return p=E,o=E(e),u=E(t),c=E(n),f=o===u?0:.5/(u-o),d=u===c?0:.5/(c-u),a=u<o?-1:1,b}}function BT(){var e=Ua(Bf()(Wt));return e.copy=function(){return Ba(e,BT())},ta.apply(e,arguments)}function IT(){var e=Fv(Bf()).domain([.1,1,10]);return e.copy=function(){return Ba(e,IT()).base(e.base())},ta.apply(e,arguments)}function qT(){var e=Zv(Bf());return e.copy=function(){return Ba(e,qT()).constant(e.constant())},ta.apply(e,arguments)}function u0(){var e=Qv(Bf());return e.copy=function(){return Ba(e,u0()).exponent(e.exponent())},ta.apply(e,arguments)}function yL(){return u0.apply(null,arguments).exponent(.5)}const eu=Object.freeze(Object.defineProperty({__proto__:null,scaleBand:qv,scaleDiverging:BT,scaleDivergingLog:IT,scaleDivergingPow:u0,scaleDivergingSqrt:yL,scaleDivergingSymlog:qT,scaleIdentity:xT,scaleImplicit:Pg,scaleLinear:bT,scaleLog:ST,scaleOrdinal:Iv,scalePoint:i5,scalePow:Wv,scaleQuantile:OT,scaleQuantize:TT,scaleRadial:AT,scaleSequential:RT,scaleSequentialLog:LT,scaleSequentialPow:l0,scaleSequentialQuantile:UT,scaleSequentialSqrt:vL,scaleSequentialSymlog:$T,scaleSqrt:W5,scaleSymlog:ET,scaleThreshold:jT,scaleTime:mL,scaleUtc:gL,tickFormat:yT},Symbol.toStringTag,{value:"Module"}));var Ia=e=>e.chartData,bL=G([Ia],e=>{var t=e.chartData!=null?e.chartData.length-1:0;return{chartData:e.chartData,computedData:e.computedData,dataEndIndex:t,dataStartIndex:0}}),s0=(e,t,n,a)=>a?bL(e):Ia(e);function vi(e){if(Array.isArray(e)&&e.length===2){var[t,n]=e;if(cn(t)&&cn(n))return!0}return!1}function B2(e,t,n){return n?e:[Math.min(e[0],t[0]),Math.max(e[1],t[1])]}function HT(e,t){if(t&&typeof e!="function"&&Array.isArray(e)&&e.length===2){var[n,a]=e,o,u;if(cn(n))o=n;else if(typeof n=="function")return;if(cn(a))u=a;else if(typeof a=="function")return;var c=[o,u];if(vi(c))return c}}function xL(e,t,n){if(!(!n&&t==null)){if(typeof e=="function"&&t!=null)try{var a=e(t,n);if(vi(a))return B2(a,t,n)}catch{}if(Array.isArray(e)&&e.length===2){var[o,u]=e,c,f;if(o==="auto")t!=null&&(c=Math.min(...t));else if(we(o))c=o;else if(typeof o=="function")try{t!=null&&(c=o(t?.[0]))}catch{}else if(typeof o=="string"&&OS.test(o)){var d=OS.exec(o);if(d==null||t==null)c=void 0;else{var h=+d[1];c=t[0]-h}}else c=t?.[0];if(u==="auto")t!=null&&(f=Math.max(...t));else if(we(u))f=u;else if(typeof u=="function")try{t!=null&&(f=u(t?.[1]))}catch{}else if(typeof u=="string"&&TS.test(u)){var p=TS.exec(u);if(p==null||t==null)f=void 0;else{var g=+p[1];f=t[1]+g}}else f=t?.[1];var y=[c,f];if(vi(y))return t==null?y:B2(y,t,n)}}}var Ro=1e9,wL={precision:20,rounding:4,toExpNeg:-7,toExpPos:21,LN10:"2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"},f0,ot=!0,Hn="[DecimalError] ",pi=Hn+"Invalid argument: ",c0=Hn+"Exponent out of range: ",Lo=Math.floor,li=Math.pow,SL=/^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,Sn,_t=1e7,tt=7,YT=9007199254740991,tf=Lo(YT/tt),ce={};ce.absoluteValue=ce.abs=function(){var e=new this.constructor(this);return e.s&&(e.s=1),e};ce.comparedTo=ce.cmp=function(e){var t,n,a,o,u=this;if(e=new u.constructor(e),u.s!==e.s)return u.s||-e.s;if(u.e!==e.e)return u.e>e.e^u.s<0?1:-1;for(a=u.d.length,o=e.d.length,t=0,n=a<o?a:o;t<n;++t)if(u.d[t]!==e.d[t])return u.d[t]>e.d[t]^u.s<0?1:-1;return a===o?0:a>o^u.s<0?1:-1};ce.decimalPlaces=ce.dp=function(){var e=this,t=e.d.length-1,n=(t-e.e)*tt;if(t=e.d[t],t)for(;t%10==0;t/=10)n--;return n<0?0:n};ce.dividedBy=ce.div=function(e){return Gr(this,new this.constructor(e))};ce.dividedToIntegerBy=ce.idiv=function(e){var t=this,n=t.constructor;return Je(Gr(t,new n(e),0,1),n.precision)};ce.equals=ce.eq=function(e){return!this.cmp(e)};ce.exponent=function(){return bt(this)};ce.greaterThan=ce.gt=function(e){return this.cmp(e)>0};ce.greaterThanOrEqualTo=ce.gte=function(e){return this.cmp(e)>=0};ce.isInteger=ce.isint=function(){return this.e>this.d.length-2};ce.isNegative=ce.isneg=function(){return this.s<0};ce.isPositive=ce.ispos=function(){return this.s>0};ce.isZero=function(){return this.s===0};ce.lessThan=ce.lt=function(e){return this.cmp(e)<0};ce.lessThanOrEqualTo=ce.lte=function(e){return this.cmp(e)<1};ce.logarithm=ce.log=function(e){var t,n=this,a=n.constructor,o=a.precision,u=o+5;if(e===void 0)e=new a(10);else if(e=new a(e),e.s<1||e.eq(Sn))throw Error(Hn+"NaN");if(n.s<1)throw Error(Hn+(n.s?"NaN":"-Infinity"));return n.eq(Sn)?new a(0):(ot=!1,t=Gr(hu(n,u),hu(e,u),u),ot=!0,Je(t,o))};ce.minus=ce.sub=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?KT(t,e):GT(t,(e.s=-e.s,e))};ce.modulo=ce.mod=function(e){var t,n=this,a=n.constructor,o=a.precision;if(e=new a(e),!e.s)throw Error(Hn+"NaN");return n.s?(ot=!1,t=Gr(n,e,0,1).times(e),ot=!0,n.minus(t)):Je(new a(n),o)};ce.naturalExponential=ce.exp=function(){return XT(this)};ce.naturalLogarithm=ce.ln=function(){return hu(this)};ce.negated=ce.neg=function(){var e=new this.constructor(this);return e.s=-e.s||0,e};ce.plus=ce.add=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?GT(t,e):KT(t,(e.s=-e.s,e))};ce.precision=ce.sd=function(e){var t,n,a,o=this;if(e!==void 0&&e!==!!e&&e!==1&&e!==0)throw Error(pi+e);if(t=bt(o)+1,a=o.d.length-1,n=a*tt+1,a=o.d[a],a){for(;a%10==0;a/=10)n--;for(a=o.d[0];a>=10;a/=10)n++}return e&&t>n?t:n};ce.squareRoot=ce.sqrt=function(){var e,t,n,a,o,u,c,f=this,d=f.constructor;if(f.s<1){if(!f.s)return new d(0);throw Error(Hn+"NaN")}for(e=bt(f),ot=!1,o=Math.sqrt(+f),o==0||o==1/0?(t=hr(f.d),(t.length+e)%2==0&&(t+="0"),o=Math.sqrt(t),e=Lo((e+1)/2)-(e<0||e%2),o==1/0?t="5e"+e:(t=o.toExponential(),t=t.slice(0,t.indexOf("e")+1)+e),a=new d(t)):a=new d(o.toString()),n=d.precision,o=c=n+3;;)if(u=a,a=u.plus(Gr(f,u,c+2)).times(.5),hr(u.d).slice(0,c)===(t=hr(a.d)).slice(0,c)){if(t=t.slice(c-3,c+1),o==c&&t=="4999"){if(Je(u,n+1,0),u.times(u).eq(f)){a=u;break}}else if(t!="9999")break;c+=4}return ot=!0,Je(a,n)};ce.times=ce.mul=function(e){var t,n,a,o,u,c,f,d,h,p=this,g=p.constructor,y=p.d,b=(e=new g(e)).d;if(!p.s||!e.s)return new g(0);for(e.s*=p.s,n=p.e+e.e,d=y.length,h=b.length,d<h&&(u=y,y=b,b=u,c=d,d=h,h=c),u=[],c=d+h,a=c;a--;)u.push(0);for(a=h;--a>=0;){for(t=0,o=d+a;o>a;)f=u[o]+b[a]*y[o-a-1]+t,u[o--]=f%_t|0,t=f/_t|0;u[o]=(u[o]+t)%_t|0}for(;!u[--c];)u.pop();return t?++n:u.shift(),e.d=u,e.e=n,ot?Je(e,g.precision):e};ce.toDecimalPlaces=ce.todp=function(e,t){var n=this,a=n.constructor;return n=new a(n),e===void 0?n:(yr(e,0,Ro),t===void 0?t=a.rounding:yr(t,0,8),Je(n,e+bt(n)+1,t))};ce.toExponential=function(e,t){var n,a=this,o=a.constructor;return e===void 0?n=yi(a,!0):(yr(e,0,Ro),t===void 0?t=o.rounding:yr(t,0,8),a=Je(new o(a),e+1,t),n=yi(a,!0,e+1)),n};ce.toFixed=function(e,t){var n,a,o=this,u=o.constructor;return e===void 0?yi(o):(yr(e,0,Ro),t===void 0?t=u.rounding:yr(t,0,8),a=Je(new u(o),e+bt(o)+1,t),n=yi(a.abs(),!1,e+bt(a)+1),o.isneg()&&!o.isZero()?"-"+n:n)};ce.toInteger=ce.toint=function(){var e=this,t=e.constructor;return Je(new t(e),bt(e)+1,t.rounding)};ce.toNumber=function(){return+this};ce.toPower=ce.pow=function(e){var t,n,a,o,u,c,f=this,d=f.constructor,h=12,p=+(e=new d(e));if(!e.s)return new d(Sn);if(f=new d(f),!f.s){if(e.s<1)throw Error(Hn+"Infinity");return f}if(f.eq(Sn))return f;if(a=d.precision,e.eq(Sn))return Je(f,a);if(t=e.e,n=e.d.length-1,c=t>=n,u=f.s,c){if((n=p<0?-p:p)<=YT){for(o=new d(Sn),t=Math.ceil(a/tt+4),ot=!1;n%2&&(o=o.times(f),q2(o.d,t)),n=Lo(n/2),n!==0;)f=f.times(f),q2(f.d,t);return ot=!0,e.s<0?new d(Sn).div(o):Je(o,a)}}else if(u<0)throw Error(Hn+"NaN");return u=u<0&&e.d[Math.max(t,n)]&1?-1:1,f.s=1,ot=!1,o=e.times(hu(f,a+h)),ot=!0,o=XT(o),o.s=u,o};ce.toPrecision=function(e,t){var n,a,o=this,u=o.constructor;return e===void 0?(n=bt(o),a=yi(o,n<=u.toExpNeg||n>=u.toExpPos)):(yr(e,1,Ro),t===void 0?t=u.rounding:yr(t,0,8),o=Je(new u(o),e,t),n=bt(o),a=yi(o,e<=n||n<=u.toExpNeg,e)),a};ce.toSignificantDigits=ce.tosd=function(e,t){var n=this,a=n.constructor;return e===void 0?(e=a.precision,t=a.rounding):(yr(e,1,Ro),t===void 0?t=a.rounding:yr(t,0,8)),Je(new a(n),e,t)};ce.toString=ce.valueOf=ce.val=ce.toJSON=ce[Symbol.for("nodejs.util.inspect.custom")]=function(){var e=this,t=bt(e),n=e.constructor;return yi(e,t<=n.toExpNeg||t>=n.toExpPos)};function GT(e,t){var n,a,o,u,c,f,d,h,p=e.constructor,g=p.precision;if(!e.s||!t.s)return t.s||(t=new p(e)),ot?Je(t,g):t;if(d=e.d,h=t.d,c=e.e,o=t.e,d=d.slice(),u=c-o,u){for(u<0?(a=d,u=-u,f=h.length):(a=h,o=c,f=d.length),c=Math.ceil(g/tt),f=c>f?c+1:f+1,u>f&&(u=f,a.length=1),a.reverse();u--;)a.push(0);a.reverse()}for(f=d.length,u=h.length,f-u<0&&(u=f,a=h,h=d,d=a),n=0;u;)n=(d[--u]=d[u]+h[u]+n)/_t|0,d[u]%=_t;for(n&&(d.unshift(n),++o),f=d.length;d[--f]==0;)d.pop();return t.d=d,t.e=o,ot?Je(t,g):t}function yr(e,t,n){if(e!==~~e||e<t||e>n)throw Error(pi+e)}function hr(e){var t,n,a,o=e.length-1,u="",c=e[0];if(o>0){for(u+=c,t=1;t<o;t++)a=e[t]+"",n=tt-a.length,n&&(u+=ka(n)),u+=a;c=e[t],a=c+"",n=tt-a.length,n&&(u+=ka(n))}else if(c===0)return"0";for(;c%10===0;)c/=10;return u+c}var Gr=(function(){function e(a,o){var u,c=0,f=a.length;for(a=a.slice();f--;)u=a[f]*o+c,a[f]=u%_t|0,c=u/_t|0;return c&&a.unshift(c),a}function t(a,o,u,c){var f,d;if(u!=c)d=u>c?1:-1;else for(f=d=0;f<u;f++)if(a[f]!=o[f]){d=a[f]>o[f]?1:-1;break}return d}function n(a,o,u){for(var c=0;u--;)a[u]-=c,c=a[u]<o[u]?1:0,a[u]=c*_t+a[u]-o[u];for(;!a[0]&&a.length>1;)a.shift()}return function(a,o,u,c){var f,d,h,p,g,y,b,A,E,w,j,M,k,N,D,$,Y,F,W=a.constructor,le=a.s==o.s?1:-1,te=a.d,ae=o.d;if(!a.s)return new W(a);if(!o.s)throw Error(Hn+"Division by zero");for(d=a.e-o.e,Y=ae.length,D=te.length,b=new W(le),A=b.d=[],h=0;ae[h]==(te[h]||0);)++h;if(ae[h]>(te[h]||0)&&--d,u==null?M=u=W.precision:c?M=u+(bt(a)-bt(o))+1:M=u,M<0)return new W(0);if(M=M/tt+2|0,h=0,Y==1)for(p=0,ae=ae[0],M++;(h<D||p)&&M--;h++)k=p*_t+(te[h]||0),A[h]=k/ae|0,p=k%ae|0;else{for(p=_t/(ae[0]+1)|0,p>1&&(ae=e(ae,p),te=e(te,p),Y=ae.length,D=te.length),N=Y,E=te.slice(0,Y),w=E.length;w<Y;)E[w++]=0;F=ae.slice(),F.unshift(0),$=ae[0],ae[1]>=_t/2&&++$;do p=0,f=t(ae,E,Y,w),f<0?(j=E[0],Y!=w&&(j=j*_t+(E[1]||0)),p=j/$|0,p>1?(p>=_t&&(p=_t-1),g=e(ae,p),y=g.length,w=E.length,f=t(g,E,y,w),f==1&&(p--,n(g,Y<y?F:ae,y))):(p==0&&(f=p=1),g=ae.slice()),y=g.length,y<w&&g.unshift(0),n(E,g,w),f==-1&&(w=E.length,f=t(ae,E,Y,w),f<1&&(p++,n(E,Y<w?F:ae,w))),w=E.length):f===0&&(p++,E=[0]),A[h++]=p,f&&E[0]?E[w++]=te[N]||0:(E=[te[N]],w=1);while((N++<D||E[0]!==void 0)&&M--)}return A[0]||A.shift(),b.e=d,Je(b,c?u+bt(b)+1:u)}})();function XT(e,t){var n,a,o,u,c,f,d=0,h=0,p=e.constructor,g=p.precision;if(bt(e)>16)throw Error(c0+bt(e));if(!e.s)return new p(Sn);for(ot=!1,f=g,c=new p(.03125);e.abs().gte(.1);)e=e.times(c),h+=5;for(a=Math.log(li(2,h))/Math.LN10*2+5|0,f+=a,n=o=u=new p(Sn),p.precision=f;;){if(o=Je(o.times(e),f),n=n.times(++d),c=u.plus(Gr(o,n,f)),hr(c.d).slice(0,f)===hr(u.d).slice(0,f)){for(;h--;)u=Je(u.times(u),f);return p.precision=g,t==null?(ot=!0,Je(u,g)):u}u=c}}function bt(e){for(var t=e.e*tt,n=e.d[0];n>=10;n/=10)t++;return t}function Bm(e,t,n){if(t>e.LN10.sd())throw ot=!0,n&&(e.precision=n),Error(Hn+"LN10 precision limit exceeded");return Je(new e(e.LN10),t)}function ka(e){for(var t="";e--;)t+="0";return t}function hu(e,t){var n,a,o,u,c,f,d,h,p,g=1,y=10,b=e,A=b.d,E=b.constructor,w=E.precision;if(b.s<1)throw Error(Hn+(b.s?"NaN":"-Infinity"));if(b.eq(Sn))return new E(0);if(t==null?(ot=!1,h=w):h=t,b.eq(10))return t==null&&(ot=!0),Bm(E,h);if(h+=y,E.precision=h,n=hr(A),a=n.charAt(0),u=bt(b),Math.abs(u)<15e14){for(;a<7&&a!=1||a==1&&n.charAt(1)>3;)b=b.times(e),n=hr(b.d),a=n.charAt(0),g++;u=bt(b),a>1?(b=new E("0."+n),u++):b=new E(a+"."+n.slice(1))}else return d=Bm(E,h+2,w).times(u+""),b=hu(new E(a+"."+n.slice(1)),h-y).plus(d),E.precision=w,t==null?(ot=!0,Je(b,w)):b;for(f=c=b=Gr(b.minus(Sn),b.plus(Sn),h),p=Je(b.times(b),h),o=3;;){if(c=Je(c.times(p),h),d=f.plus(Gr(c,new E(o),h)),hr(d.d).slice(0,h)===hr(f.d).slice(0,h))return f=f.times(2),u!==0&&(f=f.plus(Bm(E,h+2,w).times(u+""))),f=Gr(f,new E(g),h),E.precision=w,t==null?(ot=!0,Je(f,w)):f;f=d,o+=2}}function I2(e,t){var n,a,o;for((n=t.indexOf("."))>-1&&(t=t.replace(".","")),(a=t.search(/e/i))>0?(n<0&&(n=a),n+=+t.slice(a+1),t=t.substring(0,a)):n<0&&(n=t.length),a=0;t.charCodeAt(a)===48;)++a;for(o=t.length;t.charCodeAt(o-1)===48;)--o;if(t=t.slice(a,o),t){if(o-=a,n=n-a-1,e.e=Lo(n/tt),e.d=[],a=(n+1)%tt,n<0&&(a+=tt),a<o){for(a&&e.d.push(+t.slice(0,a)),o-=tt;a<o;)e.d.push(+t.slice(a,a+=tt));t=t.slice(a),a=tt-t.length}else a-=o;for(;a--;)t+="0";if(e.d.push(+t),ot&&(e.e>tf||e.e<-tf))throw Error(c0+n)}else e.s=0,e.e=0,e.d=[0];return e}function Je(e,t,n){var a,o,u,c,f,d,h,p,g=e.d;for(c=1,u=g[0];u>=10;u/=10)c++;if(a=t-c,a<0)a+=tt,o=t,h=g[p=0];else{if(p=Math.ceil((a+1)/tt),u=g.length,p>=u)return e;for(h=u=g[p],c=1;u>=10;u/=10)c++;a%=tt,o=a-tt+c}if(n!==void 0&&(u=li(10,c-o-1),f=h/u%10|0,d=t<0||g[p+1]!==void 0||h%u,d=n<4?(f||d)&&(n==0||n==(e.s<0?3:2)):f>5||f==5&&(n==4||d||n==6&&(a>0?o>0?h/li(10,c-o):0:g[p-1])%10&1||n==(e.s<0?8:7))),t<1||!g[0])return d?(u=bt(e),g.length=1,t=t-u-1,g[0]=li(10,(tt-t%tt)%tt),e.e=Lo(-t/tt)||0):(g.length=1,g[0]=e.e=e.s=0),e;if(a==0?(g.length=p,u=1,p--):(g.length=p+1,u=li(10,tt-a),g[p]=o>0?(h/li(10,c-o)%li(10,o)|0)*u:0),d)for(;;)if(p==0){(g[0]+=u)==_t&&(g[0]=1,++e.e);break}else{if(g[p]+=u,g[p]!=_t)break;g[p--]=0,u=1}for(a=g.length;g[--a]===0;)g.pop();if(ot&&(e.e>tf||e.e<-tf))throw Error(c0+bt(e));return e}function KT(e,t){var n,a,o,u,c,f,d,h,p,g,y=e.constructor,b=y.precision;if(!e.s||!t.s)return t.s?t.s=-t.s:t=new y(e),ot?Je(t,b):t;if(d=e.d,g=t.d,a=t.e,h=e.e,d=d.slice(),c=h-a,c){for(p=c<0,p?(n=d,c=-c,f=g.length):(n=g,a=h,f=d.length),o=Math.max(Math.ceil(b/tt),f)+2,c>o&&(c=o,n.length=1),n.reverse(),o=c;o--;)n.push(0);n.reverse()}else{for(o=d.length,f=g.length,p=o<f,p&&(f=o),o=0;o<f;o++)if(d[o]!=g[o]){p=d[o]<g[o];break}c=0}for(p&&(n=d,d=g,g=n,t.s=-t.s),f=d.length,o=g.length-f;o>0;--o)d[f++]=0;for(o=g.length;o>c;){if(d[--o]<g[o]){for(u=o;u&&d[--u]===0;)d[u]=_t-1;--d[u],d[o]+=_t}d[o]-=g[o]}for(;d[--f]===0;)d.pop();for(;d[0]===0;d.shift())--a;return d[0]?(t.d=d,t.e=a,ot?Je(t,b):t):new y(0)}function yi(e,t,n){var a,o=bt(e),u=hr(e.d),c=u.length;return t?(n&&(a=n-c)>0?u=u.charAt(0)+"."+u.slice(1)+ka(a):c>1&&(u=u.charAt(0)+"."+u.slice(1)),u=u+(o<0?"e":"e+")+o):o<0?(u="0."+ka(-o-1)+u,n&&(a=n-c)>0&&(u+=ka(a))):o>=c?(u+=ka(o+1-c),n&&(a=n-o-1)>0&&(u=u+"."+ka(a))):((a=o+1)<c&&(u=u.slice(0,a)+"."+u.slice(a)),n&&(a=n-c)>0&&(o+1===c&&(u+="."),u+=ka(a))),e.s<0?"-"+u:u}function q2(e,t){if(e.length>t)return e.length=t,!0}function VT(e){var t,n,a;function o(u){var c=this;if(!(c instanceof o))return new o(u);if(c.constructor=o,u instanceof o){c.s=u.s,c.e=u.e,c.d=(u=u.d)?u.slice():u;return}if(typeof u=="number"){if(u*0!==0)throw Error(pi+u);if(u>0)c.s=1;else if(u<0)u=-u,c.s=-1;else{c.s=0,c.e=0,c.d=[0];return}if(u===~~u&&u<1e7){c.e=0,c.d=[u];return}return I2(c,u.toString())}else if(typeof u!="string")throw Error(pi+u);if(u.charCodeAt(0)===45?(u=u.slice(1),c.s=-1):c.s=1,SL.test(u))I2(c,u);else throw Error(pi+u)}if(o.prototype=ce,o.ROUND_UP=0,o.ROUND_DOWN=1,o.ROUND_CEIL=2,o.ROUND_FLOOR=3,o.ROUND_HALF_UP=4,o.ROUND_HALF_DOWN=5,o.ROUND_HALF_EVEN=6,o.ROUND_HALF_CEIL=7,o.ROUND_HALF_FLOOR=8,o.clone=VT,o.config=o.set=EL,e===void 0&&(e={}),e)for(a=["precision","rounding","toExpNeg","toExpPos","LN10"],t=0;t<a.length;)e.hasOwnProperty(n=a[t++])||(e[n]=this[n]);return o.config(e),o}function EL(e){if(!e||typeof e!="object")throw Error(Hn+"Object expected");var t,n,a,o=["precision",1,Ro,"rounding",0,8,"toExpNeg",-1/0,0,"toExpPos",0,1/0];for(t=0;t<o.length;t+=3)if((a=e[n=o[t]])!==void 0)if(Lo(a)===a&&a>=o[t+1]&&a<=o[t+2])this[n]=a;else throw Error(pi+n+": "+a);if((a=e[n="LN10"])!==void 0)if(a==Math.LN10)this[n]=new this(a);else throw Error(pi+n+": "+a);return this}var f0=VT(wL);Sn=new f0(1);const Ve=f0;var AL=e=>e,FT={},ZT=e=>e===FT,H2=e=>function t(){return arguments.length===0||arguments.length===1&&ZT(arguments.length<=0?void 0:arguments[0])?t:e(...arguments)},QT=(e,t)=>e===1?t:H2(function(){for(var n=arguments.length,a=new Array(n),o=0;o<n;o++)a[o]=arguments[o];var u=a.filter(c=>c!==FT).length;return u>=e?t(...a):QT(e-u,H2(function(){for(var c=arguments.length,f=new Array(c),d=0;d<c;d++)f[d]=arguments[d];var h=a.map(p=>ZT(p)?f.shift():p);return t(...h,...f)}))}),If=e=>QT(e.length,e),$g=(e,t)=>{for(var n=[],a=e;a<t;++a)n[a-e]=a;return n},OL=If((e,t)=>Array.isArray(t)?t.map(e):Object.keys(t).map(n=>t[n]).map(e)),TL=function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];if(!n.length)return AL;var o=n.reverse(),u=o[0],c=o.slice(1);return function(){return c.reduce((f,d)=>d(f),u(...arguments))}},Ug=e=>Array.isArray(e)?e.reverse():e.split("").reverse().join(""),WT=e=>{var t=null,n=null;return function(){for(var a=arguments.length,o=new Array(a),u=0;u<a;u++)o[u]=arguments[u];return t&&o.every((c,f)=>{var d;return c===((d=t)===null||d===void 0?void 0:d[f])})||(t=o,n=e(...o)),n}};function JT(e){var t;return e===0?t=1:t=Math.floor(new Ve(e).abs().log(10).toNumber())+1,t}function ej(e,t,n){for(var a=new Ve(e),o=0,u=[];a.lt(t)&&o<1e5;)u.push(a.toNumber()),a=a.add(n),o++;return u}If((e,t,n)=>{var a=+e,o=+t;return a+n*(o-a)});If((e,t,n)=>{var a=t-+e;return a=a||1/0,(n-e)/a});If((e,t,n)=>{var a=t-+e;return a=a||1/0,Math.max(0,Math.min(1,(n-e)/a))});var tj=e=>{var[t,n]=e,[a,o]=[t,n];return t>n&&([a,o]=[n,t]),[a,o]},nj=(e,t,n)=>{if(e.lte(0))return new Ve(0);var a=JT(e.toNumber()),o=new Ve(10).pow(a),u=e.div(o),c=a!==1?.05:.1,f=new Ve(Math.ceil(u.div(c).toNumber())).add(n).mul(c),d=f.mul(o);return t?new Ve(d.toNumber()):new Ve(Math.ceil(d.toNumber()))},jL=(e,t,n)=>{var a=new Ve(1),o=new Ve(e);if(!o.isint()&&n){var u=Math.abs(e);u<1?(a=new Ve(10).pow(JT(e)-1),o=new Ve(Math.floor(o.div(a).toNumber())).mul(a)):u>1&&(o=new Ve(Math.floor(e)))}else e===0?o=new Ve(Math.floor((t-1)/2)):n||(o=new Ve(Math.floor(e)));var c=Math.floor((t-1)/2),f=TL(OL(d=>o.add(new Ve(d-c).mul(a)).toNumber()),$g);return f(0,t)},rj=function(t,n,a,o){var u=arguments.length>4&&arguments[4]!==void 0?arguments[4]:0;if(!Number.isFinite((n-t)/(a-1)))return{step:new Ve(0),tickMin:new Ve(0),tickMax:new Ve(0)};var c=nj(new Ve(n).sub(t).div(a-1),o,u),f;t<=0&&n>=0?f=new Ve(0):(f=new Ve(t).add(n).div(2),f=f.sub(new Ve(f).mod(c)));var d=Math.ceil(f.sub(t).div(c).toNumber()),h=Math.ceil(new Ve(n).sub(f).div(c).toNumber()),p=d+h+1;return p>a?rj(t,n,a,o,u+1):(p<a&&(h=n>0?h+(a-p):h,d=n>0?d:d+(a-p)),{step:c,tickMin:f.sub(new Ve(d).mul(c)),tickMax:f.add(new Ve(h).mul(c))})};function CL(e){var[t,n]=e,a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:6,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,u=Math.max(a,2),[c,f]=tj([t,n]);if(c===-1/0||f===1/0){var d=f===1/0?[c,...$g(0,a-1).map(()=>1/0)]:[...$g(0,a-1).map(()=>-1/0),f];return t>n?Ug(d):d}if(c===f)return jL(c,a,o);var{step:h,tickMin:p,tickMax:g}=rj(c,f,u,o,0),y=ej(p,g.add(new Ve(.1).mul(h)),h);return t>n?Ug(y):y}function ML(e,t){var[n,a]=e,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,[u,c]=tj([n,a]);if(u===-1/0||c===1/0)return[n,a];if(u===c)return[u];var f=Math.max(t,2),d=nj(new Ve(c).sub(u).div(f-1),o,0),h=[...ej(new Ve(u),new Ve(c),d),c];return o===!1&&(h=h.map(p=>Math.round(p))),n>a?Ug(h):h}var kL=WT(CL),_L=WT(ML),DL=e=>e.rootProps.barCategoryGap,qf=e=>e.rootProps.stackOffset,d0=e=>e.options.chartName,h0=e=>e.rootProps.syncId,aj=e=>e.rootProps.syncMethod,p0=e=>e.options.eventEmitter,$r={allowDuplicatedCategory:!0,angleAxisId:0,reversed:!1,scale:"auto",tick:!0,type:"category"},xn={allowDataOverflow:!1,allowDuplicatedCategory:!0,radiusAxisId:0,scale:"auto",tick:!0,tickCount:5,type:"number"},Hf=(e,t)=>{if(!(!e||!t))return e!=null&&e.reversed?[t[1],t[0]]:t},zL={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:!1,dataKey:void 0,domain:void 0,id:$r.angleAxisId,includeHidden:!1,name:void 0,reversed:$r.reversed,scale:$r.scale,tick:$r.tick,tickCount:void 0,ticks:void 0,type:$r.type,unit:void 0},PL={allowDataOverflow:xn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:xn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:xn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:xn.scale,tick:xn.tick,tickCount:xn.tickCount,ticks:void 0,type:xn.type,unit:void 0},NL={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:$r.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:$r.angleAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:$r.scale,tick:$r.tick,tickCount:void 0,ticks:void 0,type:"number",unit:void 0},RL={allowDataOverflow:xn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:xn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:xn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:xn.scale,tick:xn.tick,tickCount:xn.tickCount,ticks:void 0,type:"category",unit:void 0},m0=(e,t)=>e.polarAxis.angleAxis[t]!=null?e.polarAxis.angleAxis[t]:e.layout.layoutType==="radial"?NL:zL,g0=(e,t)=>e.polarAxis.radiusAxis[t]!=null?e.polarAxis.radiusAxis[t]:e.layout.layoutType==="radial"?RL:PL,Yf=e=>e.polarOptions,v0=G([Jr,ea,It],E8),ij=G([Yf,v0],(e,t)=>{if(e!=null)return Ra(e.innerRadius,t,0)}),oj=G([Yf,v0],(e,t)=>{if(e!=null)return Ra(e.outerRadius,t,t*.8)}),LL=e=>{if(e==null)return[0,0];var{startAngle:t,endAngle:n}=e;return[t,n]},lj=G([Yf],LL);G([m0,lj],Hf);var uj=G([v0,ij,oj],(e,t,n)=>{if(!(e==null||t==null||n==null))return[t,n]});G([g0,uj],Hf);var sj=G([rt,Yf,ij,oj,Jr,ea],(e,t,n,a,o,u)=>{if(!(e!=="centric"&&e!=="radial"||t==null||n==null||a==null)){var{cx:c,cy:f,startAngle:d,endAngle:h}=t;return{cx:Ra(c,o,o/2),cy:Ra(f,u,u/2),innerRadius:n,outerRadius:a,startAngle:d,endAngle:h,clockWise:!1}}}),At=(e,t)=>t,Gf=(e,t,n)=>n;function cj(e){return e?.id}var Ot=e=>{var t=rt(e);return t==="horizontal"?"xAxis":t==="vertical"?"yAxis":t==="centric"?"angleAxis":"radiusAxis"},$o=e=>e.tooltip.settings.axisId,Tt=e=>{var t=Ot(e),n=$o(e);return Ou(e,t,n)},fj=G([Tt],e=>e?.dataKey);function dj(e,t,n){var{chartData:a=[]}=t,{allowDuplicatedCategory:o,dataKey:u}=n,c=new Map;return e.forEach(f=>{var d,h=(d=f.data)!==null&&d!==void 0?d:a;if(!(h==null||h.length===0)){var p=cj(f);h.forEach((g,y)=>{var b=u==null||o?y:String(Jt(g,u,null)),A=Jt(g,f.dataKey,0),E;c.has(b)?E=c.get(b):E={},Object.assign(E,{[p]:A}),c.set(b,E)})}}),Array.from(c.values())}function y0(e){return e.stackId!=null&&e.dataKey!=null}var Xf=(e,t)=>e===t?!0:e==null||t==null?!1:e[0]===t[0]&&e[1]===t[1];function Kf(e,t){return Array.isArray(e)&&Array.isArray(t)&&e.length===0&&t.length===0?!0:e===t}function Y2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function nf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Y2(Object(n),!0).forEach(function(a){$L(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Y2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function $L(e,t,n){return(t=UL(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function UL(e){var t=BL(e,"string");return typeof t=="symbol"?t:t+""}function BL(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Bg=[0,"auto"],yn={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:void 0,height:30,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"bottom",padding:{left:0,right:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"category",unit:void 0},hj=(e,t)=>e.cartesianAxis.xAxis[t],na=(e,t)=>{var n=hj(e,t);return n??yn},bn={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:Bg,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"left",padding:{top:0,bottom:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"number",unit:void 0,width:xu},pj=(e,t)=>e.cartesianAxis.yAxis[t],ra=(e,t)=>{var n=pj(e,t);return n??bn},IL={domain:[0,"auto"],includeHidden:!1,reversed:!1,allowDataOverflow:!1,allowDuplicatedCategory:!1,dataKey:void 0,id:0,name:"",range:[64,64],scale:"auto",type:"number",unit:""},b0=(e,t)=>{var n=e.cartesianAxis.zAxis[t];return n??IL},en=(e,t,n)=>{switch(t){case"xAxis":return na(e,n);case"yAxis":return ra(e,n);case"zAxis":return b0(e,n);case"angleAxis":return m0(e,n);case"radiusAxis":return g0(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},qL=(e,t,n)=>{switch(t){case"xAxis":return na(e,n);case"yAxis":return ra(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},Ou=(e,t,n)=>{switch(t){case"xAxis":return na(e,n);case"yAxis":return ra(e,n);case"angleAxis":return m0(e,n);case"radiusAxis":return g0(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},mj=e=>e.graphicalItems.cartesianItems.some(t=>t.type==="bar")||e.graphicalItems.polarItems.some(t=>t.type==="radialBar");function gj(e,t){return n=>{switch(e){case"xAxis":return"xAxisId"in n&&n.xAxisId===t;case"yAxis":return"yAxisId"in n&&n.yAxisId===t;case"zAxis":return"zAxisId"in n&&n.zAxisId===t;case"angleAxis":return"angleAxisId"in n&&n.angleAxisId===t;case"radiusAxis":return"radiusAxisId"in n&&n.radiusAxisId===t;default:return!1}}}var vj=e=>e.graphicalItems.cartesianItems,HL=G([At,Gf],gj),yj=(e,t,n)=>e.filter(n).filter(a=>t?.includeHidden===!0?!0:!a.hide),Tu=G([vj,en,HL],yj,{memoizeOptions:{resultEqualityCheck:Kf}}),bj=G([Tu],e=>e.filter(t=>t.type==="area"||t.type==="bar").filter(y0)),xj=e=>e.filter(t=>!("stackId"in t)||t.stackId===void 0),YL=G([Tu],xj),wj=e=>e.map(t=>t.data).filter(Boolean).flat(1),GL=G([Tu],wj,{memoizeOptions:{resultEqualityCheck:Kf}}),Sj=(e,t)=>{var{chartData:n=[],dataStartIndex:a,dataEndIndex:o}=t;return e.length>0?e:n.slice(a,o+1)},x0=G([GL,s0],Sj),Ej=(e,t,n)=>t?.dataKey!=null?e.map(a=>({value:Jt(a,t.dataKey)})):n.length>0?n.map(a=>a.dataKey).flatMap(a=>e.map(o=>({value:Jt(o,a)}))):e.map(a=>({value:a})),Vf=G([x0,en,Tu],Ej);function Aj(e,t){switch(e){case"xAxis":return t.direction==="x";case"yAxis":return t.direction==="y";default:return!1}}function jc(e){if(vr(e)||e instanceof Date){var t=Number(e);if(cn(t))return t}}function G2(e){if(Array.isArray(e)){var t=[jc(e[0]),jc(e[1])];return vi(t)?t:void 0}var n=jc(e);if(n!=null)return[n,n]}function Uo(e){return e.map(jc).filter(iR)}function XL(e,t,n){return!n||typeof t!="number"||ar(t)?[]:n.length?Uo(n.flatMap(a=>{var o=Jt(e,a.dataKey),u,c;if(Array.isArray(o)?[u,c]=o:u=c=o,!(!cn(u)||!cn(c)))return[t-u,t+c]})):[]}var KL=G([bj,s0,Tt],dj),Oj=(e,t,n)=>{var a={},o=t.reduce((u,c)=>(c.stackId==null||(u[c.stackId]==null&&(u[c.stackId]=[]),u[c.stackId].push(c)),u),a);return Object.fromEntries(Object.entries(o).map(u=>{var[c,f]=u,d=f.map(cj);return[c,{stackedData:$8(e,d,n),graphicalItems:f}]}))},VL=G([KL,bj,qf],Oj),Tj=(e,t,n,a)=>{var{dataStartIndex:o,dataEndIndex:u}=t;if(a==null&&n!=="zAxis"){var c=I8(e,o,u);if(!(c!=null&&c[0]===0&&c[1]===0))return c}},FL=G([en],e=>e.allowDataOverflow),w0=e=>{var t;if(e==null||!("domain"in e))return Bg;if(e.domain!=null)return e.domain;if(e.ticks!=null){if(e.type==="number"){var n=Uo(e.ticks);return[Math.min(...n),Math.max(...n)]}if(e.type==="category")return e.ticks.map(String)}return(t=e?.domain)!==null&&t!==void 0?t:Bg},jj=G([en],w0),Cj=G([jj,FL],HT),ZL=G([VL,Ia,At,Cj],Tj,{memoizeOptions:{resultEqualityCheck:Xf}}),S0=e=>e.errorBars,QL=(e,t,n)=>e.flatMap(a=>t[a.id]).filter(Boolean).filter(a=>Aj(n,a)),rf=function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];var o=n.filter(Boolean);if(o.length!==0){var u=o.flat(),c=Math.min(...u),f=Math.max(...u);return[c,f]}},Mj=(e,t,n,a,o)=>{var u,c;if(n.length>0&&e.forEach(f=>{n.forEach(d=>{var h,p,g=(h=a[d.id])===null||h===void 0?void 0:h.filter(j=>Aj(o,j)),y=Jt(f,(p=t.dataKey)!==null&&p!==void 0?p:d.dataKey),b=XL(f,y,g);if(b.length>=2){var A=Math.min(...b),E=Math.max(...b);(u==null||A<u)&&(u=A),(c==null||E>c)&&(c=E)}var w=G2(y);w!=null&&(u=u==null?w[0]:Math.min(u,w[0]),c=c==null?w[1]:Math.max(c,w[1]))})}),t?.dataKey!=null&&e.forEach(f=>{var d=G2(Jt(f,t.dataKey));d!=null&&(u=u==null?d[0]:Math.min(u,d[0]),c=c==null?d[1]:Math.max(c,d[1]))}),cn(u)&&cn(c))return[u,c]},WL=G([x0,en,YL,S0,At],Mj,{memoizeOptions:{resultEqualityCheck:Xf}});function JL(e){var{value:t}=e;if(vr(t)||t instanceof Date)return t}var e9=(e,t,n)=>{var a=e.map(JL).filter(o=>o!=null);return n&&(t.dataKey==null||t.allowDuplicatedCategory&&eO(a))?uT(0,e.length):t.allowDuplicatedCategory?a:Array.from(new Set(a))},kj=e=>e.referenceElements.dots,Bo=(e,t,n)=>e.filter(a=>a.ifOverflow==="extendDomain").filter(a=>t==="xAxis"?a.xAxisId===n:a.yAxisId===n),t9=G([kj,At,Gf],Bo),_j=e=>e.referenceElements.areas,n9=G([_j,At,Gf],Bo),Dj=e=>e.referenceElements.lines,r9=G([Dj,At,Gf],Bo),zj=(e,t)=>{var n=Uo(e.map(a=>t==="xAxis"?a.x:a.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},a9=G(t9,At,zj),Pj=(e,t)=>{var n=Uo(e.flatMap(a=>[t==="xAxis"?a.x1:a.y1,t==="xAxis"?a.x2:a.y2]));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},i9=G([n9,At],Pj),Nj=(e,t)=>{var n=Uo(e.map(a=>t==="xAxis"?a.x:a.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},o9=G(r9,At,Nj),l9=G(a9,o9,i9,(e,t,n)=>rf(e,n,t)),Rj=(e,t,n,a,o,u,c,f)=>{if(n!=null)return n;var d=c==="vertical"&&f==="xAxis"||c==="horizontal"&&f==="yAxis",h=d?rf(a,u,o):rf(u,o);return xL(t,h,e.allowDataOverflow)},u9=G([en,jj,Cj,ZL,WL,l9,rt,At],Rj,{memoizeOptions:{resultEqualityCheck:Xf}}),s9=[0,1],Lj=(e,t,n,a,o,u,c)=>{if(!((e==null||n==null||n.length===0)&&c===void 0)){var{dataKey:f,type:d}=e,h=$a(t,u);return h&&f==null?uT(0,n.length):d==="category"?e9(a,e,h):o==="expand"?s9:c}},E0=G([en,rt,x0,Vf,qf,At,u9],Lj),$j=(e,t,n,a,o)=>{if(e!=null){var{scale:u,type:c}=e;if(u==="auto")return t==="radial"&&o==="radiusAxis"?"band":t==="radial"&&o==="angleAxis"?"linear":c==="category"&&a&&(a.indexOf("LineChart")>=0||a.indexOf("AreaChart")>=0||a.indexOf("ComposedChart")>=0&&!n)?"point":c==="category"?"band":"linear";if(typeof u=="string"){var f="scale".concat(jv(u));return f in eu?f:"point"}}},ju=G([en,rt,mj,d0,At],$j);function c9(e){if(e!=null){if(e in eu)return eu[e]();var t="scale".concat(jv(e));if(t in eu)return eu[t]()}}function A0(e,t,n,a){if(!(n==null||a==null)){if(typeof e.scale=="function")return e.scale.copy().domain(n).range(a);var o=c9(t);if(o!=null){var u=o.domain(n).range(a);return P8(u),u}}}var Uj=(e,t,n)=>{var a=w0(t);if(!(n!=="auto"&&n!=="linear")){if(t!=null&&t.tickCount&&Array.isArray(a)&&(a[0]==="auto"||a[1]==="auto")&&vi(e))return kL(e,t.tickCount,t.allowDecimals);if(t!=null&&t.tickCount&&t.type==="number"&&vi(e))return _L(e,t.tickCount,t.allowDecimals)}},O0=G([E0,Ou,ju],Uj),Bj=(e,t,n,a)=>{if(a!=="angleAxis"&&e?.type==="number"&&vi(t)&&Array.isArray(n)&&n.length>0){var o=t[0],u=n[0],c=t[1],f=n[n.length-1];return[Math.min(o,u),Math.max(c,f)]}return t},f9=G([en,E0,O0,At],Bj),d9=G(Vf,en,(e,t)=>{if(!(!t||t.type!=="number")){var n=1/0,a=Array.from(Uo(e.map(f=>f.value))).sort((f,d)=>f-d);if(a.length<2)return 1/0;var o=a[a.length-1]-a[0];if(o===0)return 1/0;for(var u=0;u<a.length-1;u++){var c=a[u+1]-a[u];n=Math.min(n,c)}return n/o}}),Ij=G(d9,rt,DL,It,(e,t,n,a)=>a,(e,t,n,a,o)=>{if(!cn(e))return 0;var u=t==="vertical"?a.height:a.width;if(o==="gap")return e*u/2;if(o==="no-gap"){var c=Ra(n,e*u),f=e*u/2;return f-c-(f-c)/u*c}return 0}),h9=(e,t)=>{var n=na(e,t);return n==null||typeof n.padding!="string"?0:Ij(e,"xAxis",t,n.padding)},p9=(e,t)=>{var n=ra(e,t);return n==null||typeof n.padding!="string"?0:Ij(e,"yAxis",t,n.padding)},m9=G(na,h9,(e,t)=>{var n,a;if(e==null)return{left:0,right:0};var{padding:o}=e;return typeof o=="string"?{left:t,right:t}:{left:((n=o.left)!==null&&n!==void 0?n:0)+t,right:((a=o.right)!==null&&a!==void 0?a:0)+t}}),g9=G(ra,p9,(e,t)=>{var n,a;if(e==null)return{top:0,bottom:0};var{padding:o}=e;return typeof o=="string"?{top:t,bottom:t}:{top:((n=o.top)!==null&&n!==void 0?n:0)+t,bottom:((a=o.bottom)!==null&&a!==void 0?a:0)+t}}),v9=G([It,m9,Df,_f,(e,t,n)=>n],(e,t,n,a,o)=>{var{padding:u}=a;return o?[u.left,n.width-u.right]:[e.left+t.left,e.left+e.width-t.right]}),y9=G([It,rt,g9,Df,_f,(e,t,n)=>n],(e,t,n,a,o,u)=>{var{padding:c}=o;return u?[a.height-c.bottom,c.top]:t==="horizontal"?[e.top+e.height-n.bottom,e.top+n.top]:[e.top+n.top,e.top+e.height-n.bottom]}),Cu=(e,t,n,a)=>{var o;switch(t){case"xAxis":return v9(e,n,a);case"yAxis":return y9(e,n,a);case"zAxis":return(o=b0(e,n))===null||o===void 0?void 0:o.range;case"angleAxis":return lj(e);case"radiusAxis":return uj(e,n);default:return}},qj=G([en,Cu],Hf),Io=G([en,ju,f9,qj],A0);G([Tu,S0,At],QL);function Hj(e,t){return e.id<t.id?-1:e.id>t.id?1:0}var Ff=(e,t)=>t,Zf=(e,t,n)=>n,b9=G(Mf,Ff,Zf,(e,t,n)=>e.filter(a=>a.orientation===t).filter(a=>a.mirror===n).sort(Hj)),x9=G(kf,Ff,Zf,(e,t,n)=>e.filter(a=>a.orientation===t).filter(a=>a.mirror===n).sort(Hj)),Yj=(e,t)=>({width:e.width,height:t.height}),w9=(e,t)=>{var n=typeof t.width=="number"?t.width:xu;return{width:n,height:e.height}},S9=G(It,na,Yj),E9=(e,t,n)=>{switch(t){case"top":return e.top;case"bottom":return n-e.bottom;default:return 0}},A9=(e,t,n)=>{switch(t){case"left":return e.left;case"right":return n-e.right;default:return 0}},O9=G(ea,It,b9,Ff,Zf,(e,t,n,a,o)=>{var u={},c;return n.forEach(f=>{var d=Yj(t,f);c==null&&(c=E9(t,a,e));var h=a==="top"&&!o||a==="bottom"&&o;u[f.id]=c-Number(h)*d.height,c+=(h?-1:1)*d.height}),u}),T9=G(Jr,It,x9,Ff,Zf,(e,t,n,a,o)=>{var u={},c;return n.forEach(f=>{var d=w9(t,f);c==null&&(c=A9(t,a,e));var h=a==="left"&&!o||a==="right"&&o;u[f.id]=c-Number(h)*d.width,c+=(h?-1:1)*d.width}),u}),j9=(e,t)=>{var n=na(e,t);if(n!=null)return O9(e,n.orientation,n.mirror)},C9=G([It,na,j9,(e,t)=>t],(e,t,n,a)=>{if(t!=null){var o=n?.[a];return o==null?{x:e.left,y:0}:{x:e.left,y:o}}}),M9=(e,t)=>{var n=ra(e,t);if(n!=null)return T9(e,n.orientation,n.mirror)},k9=G([It,ra,M9,(e,t)=>t],(e,t,n,a)=>{if(t!=null){var o=n?.[a];return o==null?{x:0,y:e.top}:{x:o,y:e.top}}}),_9=G(It,ra,(e,t)=>{var n=typeof t.width=="number"?t.width:xu;return{width:n,height:e.height}}),Gj=(e,t,n,a)=>{if(n!=null){var{allowDuplicatedCategory:o,type:u,dataKey:c}=n,f=$a(e,a),d=t.map(h=>h.value);if(c&&f&&u==="category"&&o&&eO(d))return d}},T0=G([rt,Vf,en,At],Gj),Xj=(e,t,n,a)=>{if(!(n==null||n.dataKey==null)){var{type:o,scale:u}=n,c=$a(e,a);if(c&&(o==="number"||u!=="auto"))return t.map(f=>f.value)}},j0=G([rt,Vf,Ou,At],Xj),X2=G([rt,qL,ju,Io,T0,j0,Cu,O0,At],(e,t,n,a,o,u,c,f,d)=>{if(t==null)return null;var h=$a(e,d);return{angle:t.angle,interval:t.interval,minTickGap:t.minTickGap,orientation:t.orientation,tick:t.tick,tickCount:t.tickCount,tickFormatter:t.tickFormatter,ticks:t.ticks,type:t.type,unit:t.unit,axisType:d,categoricalDomain:u,duplicateDomain:o,isCategorical:h,niceTicks:f,range:c,realScaleType:n,scale:a}}),D9=(e,t,n,a,o,u,c,f,d)=>{if(!(t==null||a==null)){var h=$a(e,d),{type:p,ticks:g,tickCount:y}=t,b=n==="scaleBand"&&typeof a.bandwidth=="function"?a.bandwidth()/2:2,A=p==="category"&&a.bandwidth?a.bandwidth()/b:0;A=d==="angleAxis"&&u!=null&&u.length>=2?Un(u[0]-u[1])*2*A:A;var E=g||o;if(E){var w=E.map((j,M)=>{var k=c?c.indexOf(j):j;return{index:M,coordinate:a(k)+A,value:j,offset:A}});return w.filter(j=>!ar(j.coordinate))}return h&&f?f.map((j,M)=>({coordinate:a(j)+A,value:j,index:M,offset:A})):a.ticks?a.ticks(y).map(j=>({coordinate:a(j)+A,value:j,offset:A})):a.domain().map((j,M)=>({coordinate:a(j)+A,value:c?c[j]:j,index:M,offset:A}))}},Kj=G([rt,Ou,ju,Io,O0,Cu,T0,j0,At],D9),z9=(e,t,n,a,o,u,c)=>{if(!(t==null||n==null||a==null||a[0]===a[1])){var f=$a(e,c),{tickCount:d}=t,h=0;return h=c==="angleAxis"&&a?.length>=2?Un(a[0]-a[1])*2*h:h,f&&u?u.map((p,g)=>({coordinate:n(p)+h,value:p,index:g,offset:h})):n.ticks?n.ticks(d).map(p=>({coordinate:n(p)+h,value:p,offset:h})):n.domain().map((p,g)=>({coordinate:n(p)+h,value:o?o[p]:p,index:g,offset:h}))}},Vj=G([rt,Ou,Io,Cu,T0,j0,At],z9),Fj=G(en,Io,(e,t)=>{if(!(e==null||t==null))return nf(nf({},e),{},{scale:t})}),P9=G([en,ju,E0,qj],A0);G((e,t,n)=>b0(e,n),P9,(e,t)=>{if(!(e==null||t==null))return nf(nf({},e),{},{scale:t})});var N9=G([rt,Mf,kf],(e,t,n)=>{switch(e){case"horizontal":return t.some(a=>a.reversed)?"right-to-left":"left-to-right";case"vertical":return n.some(a=>a.reversed)?"bottom-to-top":"top-to-bottom";case"centric":case"radial":return"left-to-right";default:return}}),Zj=e=>e.options.defaultTooltipEventType,Qj=e=>e.options.validateTooltipEventTypes;function Wj(e,t,n){if(e==null)return t;var a=e?"axis":"item";return n==null?t:n.includes(a)?a:t}function C0(e,t){var n=Zj(e),a=Qj(e);return Wj(t,n,a)}function R9(e){return ge(t=>C0(t,e))}var Jj=(e,t)=>{var n,a=Number(t);if(!(ar(a)||t==null))return a>=0?e==null||(n=e[a])===null||n===void 0?void 0:n.value:void 0},L9=e=>e.tooltip.settings,Da={active:!1,index:null,dataKey:void 0,coordinate:void 0},$9={itemInteraction:{click:Da,hover:Da},axisInteraction:{click:Da,hover:Da},keyboardInteraction:Da,syncInteraction:{active:!1,index:null,dataKey:void 0,label:void 0,coordinate:void 0,sourceViewBox:void 0},tooltipItemPayloads:[],settings:{shared:void 0,trigger:"hover",axisId:0,active:!1,defaultIndex:void 0}},eC=On({name:"tooltip",initialState:$9,reducers:{addTooltipEntrySettings:{reducer(e,t){e.tooltipItemPayloads.push(t.payload)},prepare:Qt()},removeTooltipEntrySettings:{reducer(e,t){var n=Yr(e).tooltipItemPayloads.indexOf(t.payload);n>-1&&e.tooltipItemPayloads.splice(n,1)},prepare:Qt()},setTooltipSettingsState(e,t){e.settings=t.payload},setActiveMouseOverItemIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.itemInteraction.hover.active=!0,e.itemInteraction.hover.index=t.payload.activeIndex,e.itemInteraction.hover.dataKey=t.payload.activeDataKey,e.itemInteraction.hover.coordinate=t.payload.activeCoordinate},mouseLeaveChart(e){e.itemInteraction.hover.active=!1,e.axisInteraction.hover.active=!1},mouseLeaveItem(e){e.itemInteraction.hover.active=!1},setActiveClickItemIndex(e,t){e.syncInteraction.active=!1,e.itemInteraction.click.active=!0,e.keyboardInteraction.active=!1,e.itemInteraction.click.index=t.payload.activeIndex,e.itemInteraction.click.dataKey=t.payload.activeDataKey,e.itemInteraction.click.coordinate=t.payload.activeCoordinate},setMouseOverAxisIndex(e,t){e.syncInteraction.active=!1,e.axisInteraction.hover.active=!0,e.keyboardInteraction.active=!1,e.axisInteraction.hover.index=t.payload.activeIndex,e.axisInteraction.hover.dataKey=t.payload.activeDataKey,e.axisInteraction.hover.coordinate=t.payload.activeCoordinate},setMouseClickAxisIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.axisInteraction.click.active=!0,e.axisInteraction.click.index=t.payload.activeIndex,e.axisInteraction.click.dataKey=t.payload.activeDataKey,e.axisInteraction.click.coordinate=t.payload.activeCoordinate},setSyncInteraction(e,t){e.syncInteraction=t.payload},setKeyboardInteraction(e,t){e.keyboardInteraction.active=t.payload.active,e.keyboardInteraction.index=t.payload.activeIndex,e.keyboardInteraction.coordinate=t.payload.activeCoordinate,e.keyboardInteraction.dataKey=t.payload.activeDataKey}}}),{addTooltipEntrySettings:U9,removeTooltipEntrySettings:B9,setTooltipSettingsState:I9,setActiveMouseOverItemIndex:q9,mouseLeaveItem:TX,mouseLeaveChart:tC,setActiveClickItemIndex:jX,setMouseOverAxisIndex:nC,setMouseClickAxisIndex:H9,setSyncInteraction:Ig,setKeyboardInteraction:qg}=eC.actions,Y9=eC.reducer;function K2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function fc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?K2(Object(n),!0).forEach(function(a){G9(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):K2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function G9(e,t,n){return(t=X9(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function X9(e){var t=K9(e,"string");return typeof t=="symbol"?t:t+""}function K9(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function V9(e,t,n){return t==="axis"?n==="click"?e.axisInteraction.click:e.axisInteraction.hover:n==="click"?e.itemInteraction.click:e.itemInteraction.hover}function F9(e){return e.index!=null}var rC=(e,t,n,a)=>{if(t==null)return Da;var o=V9(e,t,n);if(o==null)return Da;if(o.active)return o;if(e.keyboardInteraction.active)return e.keyboardInteraction;if(e.syncInteraction.active&&e.syncInteraction.index!=null)return e.syncInteraction;var u=e.settings.active===!0;if(F9(o)){if(u)return fc(fc({},o),{},{active:!0})}else if(a!=null)return{active:!0,coordinate:void 0,dataKey:void 0,index:a};return fc(fc({},Da),{},{coordinate:o.coordinate})},M0=(e,t)=>{var n=e?.index;if(n==null)return null;var a=Number(n);if(!cn(a))return n;var o=0,u=1/0;return t.length>0&&(u=t.length-1),String(Math.max(o,Math.min(a,u)))},aC=(e,t,n,a,o,u,c,f)=>{if(!(u==null||f==null)){var d=c[0],h=d==null?void 0:f(d.positions,u);if(h!=null)return h;var p=o?.[Number(u)];if(p)switch(n){case"horizontal":return{x:p.coordinate,y:(a.top+t)/2};default:return{x:(a.left+e)/2,y:p.coordinate}}}},iC=(e,t,n,a)=>{if(t==="axis")return e.tooltipItemPayloads;if(e.tooltipItemPayloads.length===0)return[];var o;return n==="hover"?o=e.itemInteraction.hover.dataKey:o=e.itemInteraction.click.dataKey,o==null&&a!=null?[e.tooltipItemPayloads[0]]:e.tooltipItemPayloads.filter(u=>{var c;return((c=u.settings)===null||c===void 0?void 0:c.dataKey)===o})},Mu=e=>e.options.tooltipPayloadSearcher,qo=e=>e.tooltip;function V2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function F2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?V2(Object(n),!0).forEach(function(a){Z9(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):V2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function Z9(e,t,n){return(t=Q9(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Q9(e){var t=W9(e,"string");return typeof t=="symbol"?t:t+""}function W9(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function J9(e,t){return e??t}var oC=(e,t,n,a,o,u,c)=>{if(!(t==null||u==null)){var{chartData:f,computedData:d,dataStartIndex:h,dataEndIndex:p}=n,g=[];return e.reduce((y,b)=>{var A,{dataDefinedOnItem:E,settings:w}=b,j=J9(E,f),M=Array.isArray(j)?BO(j,h,p):j,k=(A=w?.dataKey)!==null&&A!==void 0?A:a,N=w?.nameKey,D;if(a&&Array.isArray(M)&&!Array.isArray(M[0])&&c==="axis"?D=tO(M,a,o):D=u(M,t,d,N),Array.isArray(D))D.forEach(Y=>{var F=F2(F2({},w),{},{name:Y.name,unit:Y.unit,color:void 0,fill:void 0});y.push(jS({tooltipEntrySettings:F,dataKey:Y.dataKey,payload:Y.payload,value:Jt(Y.payload,Y.dataKey),name:Y.name}))});else{var $;y.push(jS({tooltipEntrySettings:w,dataKey:k,payload:D,value:Jt(D,k),name:($=Jt(D,N))!==null&&$!==void 0?$:w?.name}))}return y},g)}},k0=G([Tt,rt,mj,d0,Ot],$j),e$=G([e=>e.graphicalItems.cartesianItems,e=>e.graphicalItems.polarItems],(e,t)=>[...e,...t]),t$=G([Ot,$o],gj),ku=G([e$,Tt,t$],yj,{memoizeOptions:{resultEqualityCheck:Kf}}),n$=G([ku],e=>e.filter(y0)),r$=G([ku],wj,{memoizeOptions:{resultEqualityCheck:Kf}}),Ho=G([r$,Ia],Sj),a$=G([n$,Ia,Tt],dj),_0=G([Ho,Tt,ku],Ej),lC=G([Tt],w0),i$=G([Tt],e=>e.allowDataOverflow),uC=G([lC,i$],HT),o$=G([ku],e=>e.filter(y0)),l$=G([a$,o$,qf],Oj),u$=G([l$,Ia,Ot,uC],Tj),s$=G([ku],xj),c$=G([Ho,Tt,s$,S0,Ot],Mj,{memoizeOptions:{resultEqualityCheck:Xf}}),f$=G([kj,Ot,$o],Bo),d$=G([f$,Ot],zj),h$=G([_j,Ot,$o],Bo),p$=G([h$,Ot],Pj),m$=G([Dj,Ot,$o],Bo),g$=G([m$,Ot],Nj),v$=G([d$,g$,p$],rf),y$=G([Tt,lC,uC,u$,c$,v$,rt,Ot],Rj),sC=G([Tt,rt,Ho,_0,qf,Ot,y$],Lj),b$=G([sC,Tt,k0],Uj),x$=G([Tt,sC,b$,Ot],Bj),cC=e=>{var t=Ot(e),n=$o(e),a=!1;return Cu(e,t,n,a)},fC=G([Tt,cC],Hf),dC=G([Tt,k0,x$,fC],A0),w$=G([rt,_0,Tt,Ot],Gj),S$=G([rt,_0,Tt,Ot],Xj),E$=(e,t,n,a,o,u,c,f)=>{if(t){var{type:d}=t,h=$a(e,f);if(a){var p=n==="scaleBand"&&a.bandwidth?a.bandwidth()/2:2,g=d==="category"&&a.bandwidth?a.bandwidth()/p:0;return g=f==="angleAxis"&&o!=null&&o?.length>=2?Un(o[0]-o[1])*2*g:g,h&&c?c.map((y,b)=>({coordinate:a(y)+g,value:y,index:b,offset:g})):a.domain().map((y,b)=>({coordinate:a(y)+g,value:u?u[y]:y,index:b,offset:g}))}}},aa=G([rt,Tt,k0,dC,cC,w$,S$,Ot],E$),D0=G([Zj,Qj,L9],(e,t,n)=>Wj(n.shared,e,t)),hC=e=>e.tooltip.settings.trigger,z0=e=>e.tooltip.settings.defaultIndex,Qf=G([qo,D0,hC,z0],rC),pu=G([Qf,Ho],M0),pC=G([aa,pu],Jj),A$=G([Qf],e=>{if(e)return e.dataKey}),mC=G([qo,D0,hC,z0],iC),O$=G([Jr,ea,rt,It,aa,z0,mC,Mu],aC),T$=G([Qf,O$],(e,t)=>e!=null&&e.coordinate?e.coordinate:t),j$=G([Qf],e=>e.active),C$=G([mC,pu,Ia,fj,pC,Mu,D0],oC),M$=G([C$],e=>{if(e!=null){var t=e.map(n=>n.payload).filter(n=>n!=null);return Array.from(new Set(t))}});function Z2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Q2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Z2(Object(n),!0).forEach(function(a){k$(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Z2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function k$(e,t,n){return(t=_$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function _$(e){var t=D$(e,"string");return typeof t=="symbol"?t:t+""}function D$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var z$=()=>ge(Tt),P$=()=>{var e=z$(),t=ge(aa),n=ge(dC);return Eg(Q2(Q2({},e),{},{scale:n}),t)},N$=()=>ge(d0),P0=(e,t)=>t,gC=(e,t,n)=>n,N0=(e,t,n,a)=>a,R$=G(aa,e=>Af(e,t=>t.coordinate)),R0=G([qo,P0,gC,N0],rC),vC=G([R0,Ho],M0),L$=(e,t,n)=>{if(t!=null){var a=qo(e);return t==="axis"?n==="hover"?a.axisInteraction.hover.dataKey:a.axisInteraction.click.dataKey:n==="hover"?a.itemInteraction.hover.dataKey:a.itemInteraction.click.dataKey}},yC=G([qo,P0,gC,N0],iC),af=G([Jr,ea,rt,It,aa,N0,yC,Mu],aC),$$=G([R0,af],(e,t)=>{var n;return(n=e.coordinate)!==null&&n!==void 0?n:t}),bC=G(aa,vC,Jj),U$=G([yC,vC,Ia,fj,bC,Mu,P0],oC),B$=G([R0],e=>({isActive:e.active,activeIndex:e.index})),I$=(e,t,n,a,o,u,c,f)=>{if(!(!e||!t||!a||!o||!u)){var d=q8(e.chartX,e.chartY,t,n,f);if(d){var h=Y8(d,t),p=D8(h,c,u,a,o),g=H8(t,u,p,d);return{activeIndex:String(p),activeCoordinate:g}}}};function Hg(){return Hg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Hg.apply(null,arguments)}function W2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function dc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?W2(Object(n),!0).forEach(function(a){q$(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):W2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function q$(e,t,n){return(t=H$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function H$(e){var t=Y$(e,"string");return typeof t=="symbol"?t:t+""}function Y$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function G$(e){var{coordinate:t,payload:n,index:a,offset:o,tooltipAxisBandSize:u,layout:c,cursor:f,tooltipEventType:d,chartName:h}=e,p=t,g=n,y=a;if(!f||!p||h!=="ScatterChart"&&d!=="axis")return null;var b,A;if(h==="ScatterChart")b=p,A=WN;else if(h==="BarChart")b=JN(c,p,o,u),A=PR;else if(c==="radial"){var{cx:E,cy:w,radius:j,startAngle:M,endAngle:k}=oT(p);b={cx:E,cy:w,startAngle:M,endAngle:k,innerRadius:j,outerRadius:j},A=$R}else b={points:UR(c,p,o)},A=eT;var N=typeof f=="object"&&"className"in f?f.className:void 0,D=dc(dc(dc(dc({stroke:"#ccc",pointerEvents:"none"},o),b),xf(f)),{},{payload:g,payloadIndex:y,className:nt("recharts-tooltip-cursor",N)});return x.isValidElement(f)?x.cloneElement(f,D):x.createElement(A,D)}function X$(e){var t=P$(),n=FO(),a=Uv(),o=N$();return x.createElement(G$,Hg({},e,{coordinate:e.coordinate,index:e.index,payload:e.payload,offset:n,layout:a,tooltipAxisBandSize:t,chartName:o}))}var xC=x.createContext(null),K$=()=>x.useContext(xC),Im={exports:{}},J2;function V$(){return J2||(J2=1,(function(e){var t=Object.prototype.hasOwnProperty,n="~";function a(){}Object.create&&(a.prototype=Object.create(null),new a().__proto__||(n=!1));function o(d,h,p){this.fn=d,this.context=h,this.once=p||!1}function u(d,h,p,g,y){if(typeof p!="function")throw new TypeError("The listener must be a function");var b=new o(p,g||d,y),A=n?n+h:h;return d._events[A]?d._events[A].fn?d._events[A]=[d._events[A],b]:d._events[A].push(b):(d._events[A]=b,d._eventsCount++),d}function c(d,h){--d._eventsCount===0?d._events=new a:delete d._events[h]}function f(){this._events=new a,this._eventsCount=0}f.prototype.eventNames=function(){var h=[],p,g;if(this._eventsCount===0)return h;for(g in p=this._events)t.call(p,g)&&h.push(n?g.slice(1):g);return Object.getOwnPropertySymbols?h.concat(Object.getOwnPropertySymbols(p)):h},f.prototype.listeners=function(h){var p=n?n+h:h,g=this._events[p];if(!g)return[];if(g.fn)return[g.fn];for(var y=0,b=g.length,A=new Array(b);y<b;y++)A[y]=g[y].fn;return A},f.prototype.listenerCount=function(h){var p=n?n+h:h,g=this._events[p];return g?g.fn?1:g.length:0},f.prototype.emit=function(h,p,g,y,b,A){var E=n?n+h:h;if(!this._events[E])return!1;var w=this._events[E],j=arguments.length,M,k;if(w.fn){switch(w.once&&this.removeListener(h,w.fn,void 0,!0),j){case 1:return w.fn.call(w.context),!0;case 2:return w.fn.call(w.context,p),!0;case 3:return w.fn.call(w.context,p,g),!0;case 4:return w.fn.call(w.context,p,g,y),!0;case 5:return w.fn.call(w.context,p,g,y,b),!0;case 6:return w.fn.call(w.context,p,g,y,b,A),!0}for(k=1,M=new Array(j-1);k<j;k++)M[k-1]=arguments[k];w.fn.apply(w.context,M)}else{var N=w.length,D;for(k=0;k<N;k++)switch(w[k].once&&this.removeListener(h,w[k].fn,void 0,!0),j){case 1:w[k].fn.call(w[k].context);break;case 2:w[k].fn.call(w[k].context,p);break;case 3:w[k].fn.call(w[k].context,p,g);break;case 4:w[k].fn.call(w[k].context,p,g,y);break;default:if(!M)for(D=1,M=new Array(j-1);D<j;D++)M[D-1]=arguments[D];w[k].fn.apply(w[k].context,M)}}return!0},f.prototype.on=function(h,p,g){return u(this,h,p,g,!1)},f.prototype.once=function(h,p,g){return u(this,h,p,g,!0)},f.prototype.removeListener=function(h,p,g,y){var b=n?n+h:h;if(!this._events[b])return this;if(!p)return c(this,b),this;var A=this._events[b];if(A.fn)A.fn===p&&(!y||A.once)&&(!g||A.context===g)&&c(this,b);else{for(var E=0,w=[],j=A.length;E<j;E++)(A[E].fn!==p||y&&!A[E].once||g&&A[E].context!==g)&&w.push(A[E]);w.length?this._events[b]=w.length===1?w[0]:w:c(this,b)}return this},f.prototype.removeAllListeners=function(h){var p;return h?(p=n?n+h:h,this._events[p]&&c(this,p)):(this._events=new a,this._eventsCount=0),this},f.prototype.off=f.prototype.removeListener,f.prototype.addListener=f.prototype.on,f.prefixed=n,f.EventEmitter=f,e.exports=f})(Im)),Im.exports}var F$=V$();const Z$=Si(F$);var mu=new Z$,Yg="recharts.syncEvent.tooltip",eE="recharts.syncEvent.brush";function Q$(e,t){if(t){var n=Number.parseInt(t,10);if(!ar(n))return e?.[n]}}var W$={chartName:"",tooltipPayloadSearcher:void 0,eventEmitter:void 0,defaultTooltipEventType:"axis"},wC=On({name:"options",initialState:W$,reducers:{createEventEmitter:e=>{e.eventEmitter==null&&(e.eventEmitter=Symbol("rechartsEventEmitter"))}}}),J$=wC.reducer,{createEventEmitter:eU}=wC.actions;function tU(e){return e.tooltip.syncInteraction}var nU={chartData:void 0,computedData:void 0,dataStartIndex:0,dataEndIndex:0},SC=On({name:"chartData",initialState:nU,reducers:{setChartData(e,t){if(e.chartData=t.payload,t.payload==null){e.dataStartIndex=0,e.dataEndIndex=0;return}t.payload.length>0&&e.dataEndIndex!==t.payload.length-1&&(e.dataEndIndex=t.payload.length-1)},setComputedData(e,t){e.computedData=t.payload},setDataStartEndIndexes(e,t){var{startIndex:n,endIndex:a}=t.payload;n!=null&&(e.dataStartIndex=n),a!=null&&(e.dataEndIndex=a)}}}),{setChartData:tE,setDataStartEndIndexes:rU,setComputedData:CX}=SC.actions,aU=SC.reducer,iU=["x","y"];function nE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function go(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?nE(Object(n),!0).forEach(function(a){oU(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):nE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function oU(e,t,n){return(t=lU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function lU(e){var t=uU(e,"string");return typeof t=="symbol"?t:t+""}function uU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function sU(e,t){if(e==null)return{};var n,a,o=cU(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function cU(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var EC=()=>{};function fU(){var e=ge(h0),t=ge(p0),n=Kt(),a=ge(aj),o=ge(aa),u=Uv(),c=zf(),f=ge(d=>d.rootProps.className);x.useEffect(()=>{if(e==null)return EC;var d=(h,p,g)=>{if(t!==g&&e===h){if(a==="index"){var y;if(c&&p!==null&&p!==void 0&&(y=p.payload)!==null&&y!==void 0&&y.coordinate&&p.payload.sourceViewBox){var b=p.payload.coordinate,{x:A,y:E}=b,w=sU(b,iU),{x:j,y:M,width:k,height:N}=p.payload.sourceViewBox,D=go(go({},w),{},{x:c.x+(k?(A-j)/k:0)*c.width,y:c.y+(N?(E-M)/N:0)*c.height});n(go(go({},p),{},{payload:go(go({},p.payload),{},{coordinate:D})}))}else n(p);return}if(o!=null){var $;if(typeof a=="function"){var Y={activeTooltipIndex:p.payload.index==null?void 0:Number(p.payload.index),isTooltipActive:p.payload.active,activeIndex:p.payload.index==null?void 0:Number(p.payload.index),activeLabel:p.payload.label,activeDataKey:p.payload.dataKey,activeCoordinate:p.payload.coordinate},F=a(o,Y);$=o[F]}else a==="value"&&($=o.find(L=>String(L.value)===p.payload.label));var{coordinate:W}=p.payload;if($==null||p.payload.active===!1||W==null||c==null){n(Ig({active:!1,coordinate:void 0,dataKey:void 0,index:null,label:void 0,sourceViewBox:void 0}));return}var{x:le,y:te}=W,ae=Math.min(le,c.x+c.width),se=Math.min(te,c.y+c.height),me={x:u==="horizontal"?$.coordinate:ae,y:u==="horizontal"?se:$.coordinate},ve=Ig({active:p.payload.active,coordinate:me,dataKey:p.payload.dataKey,index:String($.index),label:p.payload.label,sourceViewBox:p.payload.sourceViewBox});n(ve)}}};return mu.on(Yg,d),()=>{mu.off(Yg,d)}},[f,n,t,e,a,o,u,c])}function dU(){var e=ge(h0),t=ge(p0),n=Kt();x.useEffect(()=>{if(e==null)return EC;var a=(o,u,c)=>{t!==c&&e===o&&n(rU(u))};return mu.on(eE,a),()=>{mu.off(eE,a)}},[n,t,e])}function hU(){var e=Kt();x.useEffect(()=>{e(eU())},[e]),fU(),dU()}function pU(e,t,n,a,o,u){var c=ge(b=>L$(b,e,t)),f=ge(p0),d=ge(h0),h=ge(aj),p=ge(tU),g=p?.active,y=zf();x.useEffect(()=>{if(!g&&d!=null&&f!=null){var b=Ig({active:u,coordinate:n,dataKey:c,index:o,label:typeof a=="number"?String(a):a,sourceViewBox:y});mu.emit(Yg,d,b,f)}},[g,n,c,o,a,f,d,h,u,y])}function rE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function aE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?rE(Object(n),!0).forEach(function(a){mU(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):rE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function mU(e,t,n){return(t=gU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function gU(e){var t=vU(e,"string");return typeof t=="symbol"?t:t+""}function vU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function yU(e){return e.dataKey}function bU(e,t){return x.isValidElement(e)?x.cloneElement(e,t):typeof e=="function"?x.createElement(e,t):x.createElement(kN,t)}var iE=[],xU={allowEscapeViewBox:{x:!1,y:!1},animationDuration:400,animationEasing:"ease",axisId:0,contentStyle:{},cursor:!0,filterNull:!0,isAnimationActive:!Po.isSsr,itemSorter:"name",itemStyle:{},labelStyle:{},offset:10,reverseDirection:{x:!1,y:!1},separator:" : ",trigger:"hover",useTranslate3d:!1,wrapperStyle:{}};function wU(e){var t=Yn(e,xU),{active:n,allowEscapeViewBox:a,animationDuration:o,animationEasing:u,content:c,filterNull:f,isAnimationActive:d,offset:h,payloadUniqBy:p,position:g,reverseDirection:y,useTranslate3d:b,wrapperStyle:A,cursor:E,shared:w,trigger:j,defaultIndex:M,portal:k,axisId:N}=t,D=Kt(),$=typeof M=="number"?String(M):M;x.useEffect(()=>{D(I9({shared:w,trigger:j,axisId:N,active:n,defaultIndex:$}))},[D,w,j,N,n,$]);var Y=zf(),F=JO(),W=R9(w),{activeIndex:le,isActive:te}=ge(Ie=>B$(Ie,W,j,$)),ae=ge(Ie=>U$(Ie,W,j,$)),se=ge(Ie=>bC(Ie,W,j,$)),me=ge(Ie=>$$(Ie,W,j,$)),ve=ae,L=K$(),X=n??te,[oe,ue]=EP([ve,X]),Ae=W==="axis"?se:void 0;pU(W,j,me,Ae,le,X);var Ne=k??L;if(Ne==null)return null;var Ce=ve??iE;X||(Ce=iE),f&&Ce.length&&(Ce=Fz(ve.filter(Ie=>Ie.value!=null&&(Ie.hide!==!0||t.includeHidden)),p,yU));var Te=Ce.length>0,Ge=x.createElement(LN,{allowEscapeViewBox:a,animationDuration:o,animationEasing:u,isAnimationActive:d,active:X,coordinate:me,hasPayload:Te,offset:h,position:g,reverseDirection:y,useTranslate3d:b,viewBox:Y,wrapperStyle:A,lastBoundingBox:oe,innerRef:ue,hasPortalFromProps:!!k},bU(c,aE(aE({},t),{},{payload:Ce,label:Ae,active:X,coordinate:me,accessibilityLayer:F})));return x.createElement(x.Fragment,null,O4.createPortal(Ge,Ne),X&&x.createElement(X$,{cursor:E,tooltipEventType:W,coordinate:me,payload:ve,index:le}))}function SU(e,t,n){return(t=EU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function EU(e){var t=AU(e,"string");return typeof t=="symbol"?t:t+""}function AU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class OU{constructor(t){SU(this,"cache",new Map),this.maxSize=t}get(t){var n=this.cache.get(t);return n!==void 0&&(this.cache.delete(t),this.cache.set(t,n)),n}set(t,n){if(this.cache.has(t))this.cache.delete(t);else if(this.cache.size>=this.maxSize){var a=this.cache.keys().next().value;this.cache.delete(a)}this.cache.set(t,n)}clear(){this.cache.clear()}size(){return this.cache.size}}function oE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function TU(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?oE(Object(n),!0).forEach(function(a){jU(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):oE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function jU(e,t,n){return(t=CU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function CU(e){var t=MU(e,"string");return typeof t=="symbol"?t:t+""}function MU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var kU={cacheSize:2e3,enableCache:!0},AC=TU({},kU),lE=new OU(AC.cacheSize),_U={position:"absolute",top:"-20000px",left:0,padding:0,margin:0,border:"none",whiteSpace:"pre"},uE="recharts_measurement_span";function DU(e,t){var n=t.fontSize||"",a=t.fontFamily||"",o=t.fontWeight||"",u=t.fontStyle||"",c=t.letterSpacing||"",f=t.textTransform||"";return"".concat(e,"|").concat(n,"|").concat(a,"|").concat(o,"|").concat(u,"|").concat(c,"|").concat(f)}var sE=(e,t)=>{try{var n=document.getElementById(uE);n||(n=document.createElement("span"),n.setAttribute("id",uE),n.setAttribute("aria-hidden","true"),document.body.appendChild(n)),Object.assign(n.style,_U,t),n.textContent="".concat(e);var a=n.getBoundingClientRect();return{width:a.width,height:a.height}}catch{return{width:0,height:0}}},ru=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t==null||Po.isSsr)return{width:0,height:0};if(!AC.enableCache)return sE(t,n);var a=DU(t,n),o=lE.get(a);if(o)return o;var u=sE(t,n);return lE.set(a,u),u},cE=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,fE=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,zU=/^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,PU=/(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,OC={cm:96/2.54,mm:96/25.4,pt:96/72,pc:96/6,in:96,Q:96/(2.54*40),px:1},NU=Object.keys(OC),yo="NaN";function RU(e,t){return e*OC[t]}class un{static parse(t){var n,[,a,o]=(n=PU.exec(t))!==null&&n!==void 0?n:[];return new un(parseFloat(a),o??"")}constructor(t,n){this.num=t,this.unit=n,this.num=t,this.unit=n,ar(t)&&(this.unit=""),n!==""&&!zU.test(n)&&(this.num=NaN,this.unit=""),NU.includes(n)&&(this.num=RU(t,n),this.unit="px")}add(t){return this.unit!==t.unit?new un(NaN,""):new un(this.num+t.num,this.unit)}subtract(t){return this.unit!==t.unit?new un(NaN,""):new un(this.num-t.num,this.unit)}multiply(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new un(NaN,""):new un(this.num*t.num,this.unit||t.unit)}divide(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new un(NaN,""):new un(this.num/t.num,this.unit||t.unit)}toString(){return"".concat(this.num).concat(this.unit)}isNaN(){return ar(this.num)}}function TC(e){if(e.includes(yo))return yo;for(var t=e;t.includes("*")||t.includes("/");){var n,[,a,o,u]=(n=cE.exec(t))!==null&&n!==void 0?n:[],c=un.parse(a??""),f=un.parse(u??""),d=o==="*"?c.multiply(f):c.divide(f);if(d.isNaN())return yo;t=t.replace(cE,d.toString())}for(;t.includes("+")||/.-\d+(?:\.\d+)?/.test(t);){var h,[,p,g,y]=(h=fE.exec(t))!==null&&h!==void 0?h:[],b=un.parse(p??""),A=un.parse(y??""),E=g==="+"?b.add(A):b.subtract(A);if(E.isNaN())return yo;t=t.replace(fE,E.toString())}return t}var dE=/\(([^()]*)\)/;function LU(e){for(var t=e,n;(n=dE.exec(t))!=null;){var[,a]=n;t=t.replace(dE,TC(a))}return t}function $U(e){var t=e.replace(/\s+/g,"");return t=LU(t),t=TC(t),t}function UU(e){try{return $U(e)}catch{return yo}}function qm(e){var t=UU(e.slice(5,-1));return t===yo?"":t}var BU=["x","y","lineHeight","capHeight","scaleToFit","textAnchor","verticalAnchor","fill"],IU=["dx","dy","angle","className","breakAll"];function Gg(){return Gg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Gg.apply(null,arguments)}function hE(e,t){if(e==null)return{};var n,a,o=qU(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function qU(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var jC=/[ \f\n\r\t\v\u2028\u2029]+/,CC=e=>{var{children:t,breakAll:n,style:a}=e;try{var o=[];Dt(t)||(n?o=t.toString().split(""):o=t.toString().split(jC));var u=o.map(f=>({word:f,width:ru(f,a).width})),c=n?0:ru(" ",a).width;return{wordsWithComputedWidth:u,spaceWidth:c}}catch{return null}},HU=(e,t,n,a,o)=>{var{maxLines:u,children:c,style:f,breakAll:d}=e,h=we(u),p=c,g=function(){var te=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];return te.reduce((ae,se)=>{var{word:me,width:ve}=se,L=ae[ae.length-1];if(L&&(a==null||o||L.width+ve+n<Number(a)))L.words.push(me),L.width+=ve+n;else{var X={words:[me],width:ve};ae.push(X)}return ae},[])},y=g(t),b=le=>le.reduce((te,ae)=>te.width>ae.width?te:ae);if(!h||o)return y;var A=y.length>u||b(y).width>Number(a);if(!A)return y;for(var E="…",w=le=>{var te=p.slice(0,le),ae=CC({breakAll:d,style:f,children:te+E}).wordsWithComputedWidth,se=g(ae),me=se.length>u||b(se).width>Number(a);return[me,se]},j=0,M=p.length-1,k=0,N;j<=M&&k<=p.length-1;){var D=Math.floor((j+M)/2),$=D-1,[Y,F]=w($),[W]=w(D);if(!Y&&!W&&(j=D+1),Y&&W&&(M=D-1),!Y&&W){N=F;break}k++}return N||y},pE=e=>{var t=Dt(e)?[]:e.toString().split(jC);return[{words:t}]},YU=e=>{var{width:t,scaleToFit:n,children:a,style:o,breakAll:u,maxLines:c}=e;if((t||n)&&!Po.isSsr){var f,d,h=CC({breakAll:u,children:a,style:o});if(h){var{wordsWithComputedWidth:p,spaceWidth:g}=h;f=p,d=g}else return pE(a);return HU({breakAll:u,children:a,maxLines:c,style:o},f,d,t,n)}return pE(a)},mE="#808080",L0=x.forwardRef((e,t)=>{var{x:n=0,y:a=0,lineHeight:o="1em",capHeight:u="0.71em",scaleToFit:c=!1,textAnchor:f="start",verticalAnchor:d="end",fill:h=mE}=e,p=hE(e,BU),g=x.useMemo(()=>YU({breakAll:p.breakAll,children:p.children,maxLines:p.maxLines,scaleToFit:c,style:p.style,width:p.width}),[p.breakAll,p.children,p.maxLines,c,p.style,p.width]),{dx:y,dy:b,angle:A,className:E,breakAll:w}=p,j=hE(p,IU);if(!vr(n)||!vr(a)||g.length===0)return null;var M=n+(we(y)?y:0),k=a+(we(b)?b:0),N;switch(d){case"start":N=qm("calc(".concat(u,")"));break;case"middle":N=qm("calc(".concat((g.length-1)/2," * -").concat(o," + (").concat(u," / 2))"));break;default:N=qm("calc(".concat(g.length-1," * -").concat(o,")"));break}var D=[];if(c){var $=g[0].width,{width:Y}=p;D.push("scale(".concat(we(Y)?Y/$:1,")"))}return A&&D.push("rotate(".concat(A,", ").concat(M,", ").concat(k,")")),D.length&&(j.transform=D.join(" ")),x.createElement("text",Gg({},In(j),{ref:t,x:M,y:k,className:nt("recharts-text",E),textAnchor:f,fill:h.includes("url")?mE:h}),g.map((F,W)=>{var le=F.words.join(w?"":" ");return x.createElement("tspan",{x:M,dy:W===0?N:o,key:"".concat(le,"-").concat(W)},le)}))});L0.displayName="Text";var GU=["labelRef"];function XU(e,t){if(e==null)return{};var n,a,o=KU(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function KU(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function gE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function gt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?gE(Object(n),!0).forEach(function(a){VU(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):gE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function VU(e,t,n){return(t=FU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function FU(e){var t=ZU(e,"string");return typeof t=="symbol"?t:t+""}function ZU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Ur(){return Ur=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Ur.apply(null,arguments)}var MC=x.createContext(null),QU=e=>{var{x:t,y:n,width:a,height:o,children:u}=e,c=x.useMemo(()=>({x:t,y:n,width:a,height:o}),[t,n,a,o]);return x.createElement(MC.Provider,{value:c},u)},kC=()=>{var e=x.useContext(MC),t=zf();return e||t},WU=x.createContext(null),JU=()=>{var e=x.useContext(WU),t=ge(sj);return e||t},eB=e=>{var{value:t,formatter:n}=e,a=Dt(e.children)?t:e.children;return typeof n=="function"?n(a):a},$0=e=>e!=null&&typeof e=="function",tB=(e,t)=>{var n=Un(t-e),a=Math.min(Math.abs(t-e),360);return n*a},nB=(e,t,n,a,o)=>{var{offset:u,className:c}=e,{cx:f,cy:d,innerRadius:h,outerRadius:p,startAngle:g,endAngle:y,clockWise:b}=o,A=(h+p)/2,E=tB(g,y),w=E>=0?1:-1,j,M;switch(t){case"insideStart":j=g+w*u,M=b;break;case"insideEnd":j=y-w*u,M=!b;break;case"end":j=y+w*u,M=b;break;default:throw new Error("Unsupported position ".concat(t))}M=E<=0?M:!M;var k=Bt(f,d,A,j),N=Bt(f,d,A,j+(M?1:-1)*359),D="M".concat(k.x,",").concat(k.y,`
    A`).concat(A,",").concat(A,",0,1,").concat(M?0:1,`,
    `).concat(N.x,",").concat(N.y),$=Dt(e.id)?iu("recharts-radial-line-"):e.id;return x.createElement("text",Ur({},a,{dominantBaseline:"central",className:nt("recharts-radial-bar-label",c)}),x.createElement("defs",null,x.createElement("path",{id:$,d:D})),x.createElement("textPath",{xlinkHref:"#".concat($)},n))},rB=(e,t,n)=>{var{cx:a,cy:o,innerRadius:u,outerRadius:c,startAngle:f,endAngle:d}=e,h=(f+d)/2;if(n==="outside"){var{x:p,y:g}=Bt(a,o,c+t,h);return{x:p,y:g,textAnchor:p>=a?"start":"end",verticalAnchor:"middle"}}if(n==="center")return{x:a,y:o,textAnchor:"middle",verticalAnchor:"middle"};if(n==="centerTop")return{x:a,y:o,textAnchor:"middle",verticalAnchor:"start"};if(n==="centerBottom")return{x:a,y:o,textAnchor:"middle",verticalAnchor:"end"};var y=(u+c)/2,{x:b,y:A}=Bt(a,o,y,h);return{x:b,y:A,textAnchor:"middle",verticalAnchor:"middle"}},_C=e=>"cx"in e&&we(e.cx),aB=(e,t)=>{var{parentViewBox:n,offset:a,position:o}=e,u;n!=null&&!_C(n)&&(u=n);var{x:c,y:f,width:d,height:h}=t,p=h>=0?1:-1,g=p*a,y=p>0?"end":"start",b=p>0?"start":"end",A=d>=0?1:-1,E=A*a,w=A>0?"end":"start",j=A>0?"start":"end";if(o==="top"){var M={x:c+d/2,y:f-p*a,textAnchor:"middle",verticalAnchor:y};return gt(gt({},M),u?{height:Math.max(f-u.y,0),width:d}:{})}if(o==="bottom"){var k={x:c+d/2,y:f+h+g,textAnchor:"middle",verticalAnchor:b};return gt(gt({},k),u?{height:Math.max(u.y+u.height-(f+h),0),width:d}:{})}if(o==="left"){var N={x:c-E,y:f+h/2,textAnchor:w,verticalAnchor:"middle"};return gt(gt({},N),u?{width:Math.max(N.x-u.x,0),height:h}:{})}if(o==="right"){var D={x:c+d+E,y:f+h/2,textAnchor:j,verticalAnchor:"middle"};return gt(gt({},D),u?{width:Math.max(u.x+u.width-D.x,0),height:h}:{})}var $=u?{width:d,height:h}:{};return o==="insideLeft"?gt({x:c+E,y:f+h/2,textAnchor:j,verticalAnchor:"middle"},$):o==="insideRight"?gt({x:c+d-E,y:f+h/2,textAnchor:w,verticalAnchor:"middle"},$):o==="insideTop"?gt({x:c+d/2,y:f+g,textAnchor:"middle",verticalAnchor:b},$):o==="insideBottom"?gt({x:c+d/2,y:f+h-g,textAnchor:"middle",verticalAnchor:y},$):o==="insideTopLeft"?gt({x:c+E,y:f+g,textAnchor:j,verticalAnchor:b},$):o==="insideTopRight"?gt({x:c+d-E,y:f+g,textAnchor:w,verticalAnchor:b},$):o==="insideBottomLeft"?gt({x:c+E,y:f+h-g,textAnchor:j,verticalAnchor:y},$):o==="insideBottomRight"?gt({x:c+d-E,y:f+h-g,textAnchor:w,verticalAnchor:y},$):o&&typeof o=="object"&&(we(o.x)||Vr(o.x))&&(we(o.y)||Vr(o.y))?gt({x:c+Ra(o.x,d),y:f+Ra(o.y,h),textAnchor:"end",verticalAnchor:"end"},$):gt({x:c+d/2,y:f+h/2,textAnchor:"middle",verticalAnchor:"middle"},$)},iB={offset:5};function _a(e){var t=Yn(e,iB),{viewBox:n,position:a,value:o,children:u,content:c,className:f="",textBreakAll:d,labelRef:h}=t,p=JU(),g=kC(),y=a==="center"?g:p??g,b=n||y;if(!b||Dt(o)&&Dt(u)&&!x.isValidElement(c)&&typeof c!="function")return null;var A=gt(gt({},t),{},{viewBox:b});if(x.isValidElement(c)){var{labelRef:E}=A,w=XU(A,GU);return x.cloneElement(c,w)}var j;if(typeof c=="function"){if(j=x.createElement(c,A),x.isValidElement(j))return j}else j=eB(t);var M=_C(b),k=In(t);if(M&&(a==="insideStart"||a==="insideEnd"||a==="end"))return nB(t,a,j,k,b);var N=M?rB(b,t.offset,t.position):aB(t,b);return x.createElement(L0,Ur({ref:h,className:nt("recharts-label",f)},k,N,{breakAll:d}),j)}_a.displayName="Label";var oB=(e,t,n)=>{if(!e)return null;var a={viewBox:t,labelRef:n};return e===!0?x.createElement(_a,Ur({key:"label-implicit"},a)):vr(e)?x.createElement(_a,Ur({key:"label-implicit",value:e},a)):x.isValidElement(e)?e.type===_a?x.cloneElement(e,gt({key:"label-implicit"},a)):x.createElement(_a,Ur({key:"label-implicit",content:e},a)):$0(e)?x.createElement(_a,Ur({key:"label-implicit",content:e},a)):e&&typeof e=="object"?x.createElement(_a,Ur({},e,{key:"label-implicit"},a)):null};function lB(e){var{label:t,labelRef:n}=e,a=kC();return oB(t,a,n)||null}var Hm={},Ym={},vE;function uB(){return vE||(vE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n[n.length-1]}e.last=t})(Ym)),Ym}var Gm={},yE;function sB(){return yE||(yE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Array.isArray(n)?n:Array.from(n)}e.toArray=t})(Gm)),Gm}var bE;function cB(){return bE||(bE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=uB(),n=sB(),a=Mv();function o(u){if(a.isArrayLike(u))return t.last(n.toArray(u))}e.last=o})(Hm)),Hm}var Xm,xE;function fB(){return xE||(xE=1,Xm=cB().last),Xm}var dB=fB();const hB=Si(dB);var pB=["valueAccessor"],mB=["dataKey","clockWise","id","textBreakAll"];function of(){return of=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},of.apply(null,arguments)}function wE(e,t){if(e==null)return{};var n,a,o=gB(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function gB(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var vB=e=>Array.isArray(e.value)?hB(e.value):e.value,DC=x.createContext(void 0),yB=DC.Provider,zC=x.createContext(void 0);zC.Provider;function bB(){return x.useContext(DC)}function xB(){return x.useContext(zC)}function Cc(e){var{valueAccessor:t=vB}=e,n=wE(e,pB),{dataKey:a,clockWise:o,id:u,textBreakAll:c}=n,f=wE(n,mB),d=bB(),h=xB(),p=d||h;return!p||!p.length?null:x.createElement(zo,{className:"recharts-label-list"},p.map((g,y)=>{var b,A=Dt(a)?t(g,y):Jt(g&&g.payload,a),E=Dt(u)?{}:{id:"".concat(u,"-").concat(y)};return x.createElement(_a,of({key:"label-".concat(y)},In(g),f,E,{fill:(b=n.fill)!==null&&b!==void 0?b:g.fill,parentViewBox:g.parentViewBox,value:A,textBreakAll:c,viewBox:g.viewBox,index:y}))}))}Cc.displayName="LabelList";function wB(e){var{label:t}=e;return t?t===!0?x.createElement(Cc,{key:"labelList-implicit"}):x.isValidElement(t)||$0(t)?x.createElement(Cc,{key:"labelList-implicit",content:t}):typeof t=="object"?x.createElement(Cc,of({key:"labelList-implicit"},t,{type:String(t.type)})):null:null}function Xg(){return Xg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Xg.apply(null,arguments)}var PC=e=>{var{cx:t,cy:n,r:a,className:o}=e,u=nt("recharts-dot",o);return t===+t&&n===+n&&a===+a?x.createElement("circle",Xg({},gr(e),Cv(e),{className:u,cx:t,cy:n,r:a})):null},SB={radiusAxis:{},angleAxis:{}},NC=On({name:"polarAxis",initialState:SB,reducers:{addRadiusAxis(e,t){e.radiusAxis[t.payload.id]=t.payload},removeRadiusAxis(e,t){delete e.radiusAxis[t.payload.id]},addAngleAxis(e,t){e.angleAxis[t.payload.id]=t.payload},removeAngleAxis(e,t){delete e.angleAxis[t.payload.id]}}}),{addRadiusAxis:MX,removeRadiusAxis:kX,addAngleAxis:_X,removeAngleAxis:DX}=NC.actions,EB=NC.reducer,RC=e=>e&&typeof e=="object"&&"clipDot"in e?!!e.clipDot:!0;function AB(e){var{fn:t,args:n}=e,a=Kt(),o=Tn();return x.useLayoutEffect(()=>{if(!o){var u=t(n);return a(U9(u)),()=>{a(B9(u))}}},[t,n,a,o]),null}var OB=()=>{};function TB(e){var{legendPayload:t}=e,n=Kt(),a=Tn();return x.useLayoutEffect(()=>a?OB:(n(EN(t)),()=>{n(AN(t))}),[n,a,t]),null}var Km,jB=()=>{var[e]=x.useState(()=>iu("uid-"));return e},CB=(Km=jk.useId)!==null&&Km!==void 0?Km:jB;function MB(e,t){var n=CB();return t||(e?"".concat(e,"-").concat(n):n)}var kB=x.createContext(void 0),_B=e=>{var{id:t,type:n,children:a}=e,o=MB("recharts-".concat(n),t);return x.createElement(kB.Provider,{value:o},a(o))},DB={cartesianItems:[],polarItems:[]},LC=On({name:"graphicalItems",initialState:DB,reducers:{addCartesianGraphicalItem:{reducer(e,t){e.cartesianItems.push(t.payload)},prepare:Qt()},replaceCartesianGraphicalItem:{reducer(e,t){var{prev:n,next:a}=t.payload,o=Yr(e).cartesianItems.indexOf(n);o>-1&&(e.cartesianItems[o]=a)},prepare:Qt()},removeCartesianGraphicalItem:{reducer(e,t){var n=Yr(e).cartesianItems.indexOf(t.payload);n>-1&&e.cartesianItems.splice(n,1)},prepare:Qt()},addPolarGraphicalItem:{reducer(e,t){e.polarItems.push(t.payload)},prepare:Qt()},removePolarGraphicalItem:{reducer(e,t){var n=Yr(e).polarItems.indexOf(t.payload);n>-1&&e.polarItems.splice(n,1)},prepare:Qt()}}}),{addCartesianGraphicalItem:zB,replaceCartesianGraphicalItem:PB,removeCartesianGraphicalItem:NB,addPolarGraphicalItem:zX,removePolarGraphicalItem:PX}=LC.actions,RB=LC.reducer;function LB(e){var t=Kt(),n=x.useRef(null);return x.useLayoutEffect(()=>{n.current===null?t(zB(e)):n.current!==e&&t(PB({prev:n.current,next:e})),n.current=e},[t,e]),x.useLayoutEffect(()=>()=>{n.current&&(t(NB(n.current)),n.current=null)},[t]),null}function SE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function EE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?SE(Object(n),!0).forEach(function(a){$B(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):SE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function $B(e,t,n){return(t=UB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function UB(e){var t=BB(e,"string");return typeof t=="symbol"?t:t+""}function BB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var IB={xAxis:{},yAxis:{},zAxis:{}},$C=On({name:"cartesianAxis",initialState:IB,reducers:{addXAxis:{reducer(e,t){e.xAxis[t.payload.id]=t.payload},prepare:Qt()},removeXAxis:{reducer(e,t){delete e.xAxis[t.payload.id]},prepare:Qt()},addYAxis:{reducer(e,t){e.yAxis[t.payload.id]=t.payload},prepare:Qt()},removeYAxis:{reducer(e,t){delete e.yAxis[t.payload.id]},prepare:Qt()},addZAxis:{reducer(e,t){e.zAxis[t.payload.id]=t.payload},prepare:Qt()},removeZAxis:{reducer(e,t){delete e.zAxis[t.payload.id]},prepare:Qt()},updateYAxisWidth(e,t){var{id:n,width:a}=t.payload,o=e.yAxis[n];if(o){var u=o.widthHistory||[];if(u.length===3&&u[0]===u[2]&&a===u[1]&&a!==o.width&&Math.abs(a-u[0])<=1)return;var c=[...u,a].slice(-3);e.yAxis[n]=EE(EE({},e.yAxis[n]),{},{width:a,widthHistory:c})}}}}),{addXAxis:qB,removeXAxis:HB,addYAxis:YB,removeYAxis:GB,addZAxis:NX,removeZAxis:RX,updateYAxisWidth:XB}=$C.actions,KB=$C.reducer,VB=G([It],e=>{if(e)return{top:e.top,bottom:e.bottom,left:e.left,right:e.right}}),FB=G([VB,Jr,ea],(e,t,n)=>{if(!(!e||t==null||n==null))return{x:e.left,y:e.top,width:Math.max(0,t-e.left-e.right),height:Math.max(0,n-e.top-e.bottom)}}),U0=()=>ge(FB),ZB=()=>ge(M$);function AE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function OE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?AE(Object(n),!0).forEach(function(a){QB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):AE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function QB(e,t,n){return(t=WB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function WB(e){var t=JB(e,"string");return typeof t=="symbol"?t:t+""}function JB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var eI=e=>{var{point:t,childIndex:n,mainColor:a,activeDot:o,dataKey:u}=e;if(o===!1||t.x==null||t.y==null)return null;var c=OE(OE({index:n,dataKey:u,cx:t.x,cy:t.y,r:4,fill:a??"none",strokeWidth:2,stroke:"#fff",payload:t.payload,value:t.value},xf(o)),Cv(o)),f;return x.isValidElement(o)?f=x.cloneElement(o,c):typeof o=="function"?f=o(c):f=x.createElement(PC,c),x.createElement(zo,{className:"recharts-active-dot"},f)};function tI(e){var{points:t,mainColor:n,activeDot:a,itemDataKey:o}=e,u=ge(pu),c=ZB();if(t==null||c==null)return null;var f=t.find(d=>c.includes(d.payload));return Dt(f)?null:eI({point:f,childIndex:Number(u),mainColor:n,dataKey:o,activeDot:a})}var nI={},UC=On({name:"errorBars",initialState:nI,reducers:{addErrorBar:(e,t)=>{var{itemId:n,errorBar:a}=t.payload;e[n]||(e[n]=[]),e[n].push(a)},replaceErrorBar:(e,t)=>{var{itemId:n,prev:a,next:o}=t.payload;e[n]&&(e[n]=e[n].map(u=>u.dataKey===a.dataKey&&u.direction===a.direction?o:u))},removeErrorBar:(e,t)=>{var{itemId:n,errorBar:a}=t.payload;e[n]&&(e[n]=e[n].filter(o=>o.dataKey!==a.dataKey||o.direction!==a.direction))}}}),{addErrorBar:LX,replaceErrorBar:$X,removeErrorBar:UX}=UC.actions,rI=UC.reducer,aI=["children"];function iI(e,t){if(e==null)return{};var n,a,o=oI(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function oI(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var lI={data:[],xAxisId:"xAxis-0",yAxisId:"yAxis-0",dataPointFormatter:()=>({x:0,y:0,value:0}),errorBarOffset:0},uI=x.createContext(lI);function sI(e){var{children:t}=e,n=iI(e,aI);return x.createElement(uI.Provider,{value:n},t)}function BC(e,t){var n,a,o=ge(h=>na(h,e)),u=ge(h=>ra(h,t)),c=(n=o?.allowDataOverflow)!==null&&n!==void 0?n:yn.allowDataOverflow,f=(a=u?.allowDataOverflow)!==null&&a!==void 0?a:bn.allowDataOverflow,d=c||f;return{needClip:d,needClipX:c,needClipY:f}}function cI(e){var{xAxisId:t,yAxisId:n,clipPathId:a}=e,o=U0(),{needClipX:u,needClipY:c,needClip:f}=BC(t,n);if(!f)return null;var{x:d,y:h,width:p,height:g}=o;return x.createElement("clipPath",{id:"clipPath-".concat(a)},x.createElement("rect",{x:u?d:d-p/2,y:c?h:h-g/2,width:u?p:p*2,height:c?g:g*2}))}var fI=e=>{var{chartData:t}=e,n=Kt(),a=Tn();return x.useEffect(()=>a?()=>{}:(n(tE(t)),()=>{n(tE(void 0))}),[t,n,a]),null},TE={x:0,y:0,width:0,height:0,padding:{top:0,right:0,bottom:0,left:0}},IC=On({name:"brush",initialState:TE,reducers:{setBrushSettings(e,t){return t.payload==null?TE:t.payload}}}),{setBrushSettings:BX}=IC.actions,dI=IC.reducer;function hI(e,t,n){return(t=pI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function pI(e){var t=mI(e,"string");return typeof t=="symbol"?t:t+""}function mI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class B0{static create(t){return new B0(t)}constructor(t){this.scale=t}get domain(){return this.scale.domain}get range(){return this.scale.range}get rangeMin(){return this.range()[0]}get rangeMax(){return this.range()[1]}get bandwidth(){return this.scale.bandwidth}apply(t){var{bandAware:n,position:a}=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t!==void 0){if(a)switch(a){case"start":return this.scale(t);case"middle":{var o=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+o}case"end":{var u=this.bandwidth?this.bandwidth():0;return this.scale(t)+u}default:return this.scale(t)}if(n){var c=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+c}return this.scale(t)}}isInRange(t){var n=this.range(),a=n[0],o=n[n.length-1];return a<=o?t>=a&&t<=o:t>=o&&t<=a}}hI(B0,"EPS",1e-4);function gI(e){return(e%180+180)%180}var vI=function(t){var{width:n,height:a}=t,o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,u=gI(o),c=u*Math.PI/180,f=Math.atan(a/n),d=c>f&&c<Math.PI-f?a/Math.sin(c):n/Math.cos(c);return Math.abs(d)},yI={dots:[],areas:[],lines:[]},qC=On({name:"referenceElements",initialState:yI,reducers:{addDot:(e,t)=>{e.dots.push(t.payload)},removeDot:(e,t)=>{var n=Yr(e).dots.findIndex(a=>a===t.payload);n!==-1&&e.dots.splice(n,1)},addArea:(e,t)=>{e.areas.push(t.payload)},removeArea:(e,t)=>{var n=Yr(e).areas.findIndex(a=>a===t.payload);n!==-1&&e.areas.splice(n,1)},addLine:(e,t)=>{e.lines.push(t.payload)},removeLine:(e,t)=>{var n=Yr(e).lines.findIndex(a=>a===t.payload);n!==-1&&e.lines.splice(n,1)}}}),{addDot:IX,removeDot:qX,addArea:HX,removeArea:YX,addLine:GX,removeLine:XX}=qC.actions,bI=qC.reducer,xI=x.createContext(void 0),wI=e=>{var{children:t}=e,[n]=x.useState("".concat(iu("recharts"),"-clip")),a=U0();if(a==null)return null;var{x:o,y:u,width:c,height:f}=a;return x.createElement(xI.Provider,{value:n},x.createElement("defs",null,x.createElement("clipPath",{id:n},x.createElement("rect",{x:o,y:u,height:f,width:c}))),t)};function Mo(e,t){for(var n in e)if({}.hasOwnProperty.call(e,n)&&(!{}.hasOwnProperty.call(t,n)||e[n]!==t[n]))return!1;for(var a in t)if({}.hasOwnProperty.call(t,a)&&!{}.hasOwnProperty.call(e,a))return!1;return!0}function HC(e,t,n){if(t<1)return[];if(t===1&&n===void 0)return e;for(var a=[],o=0;o<e.length;o+=t)a.push(e[o]);return a}function SI(e,t,n){var a={width:e.width+t.width,height:e.height+t.height};return vI(a,n)}function EI(e,t,n){var a=n==="width",{x:o,y:u,width:c,height:f}=e;return t===1?{start:a?o:u,end:a?o+c:u+f}:{start:a?o+c:u+f,end:a?o:u}}function lf(e,t,n,a,o){if(e*t<e*a||e*t>e*o)return!1;var u=n();return e*(t-e*u/2-a)>=0&&e*(t+e*u/2-o)<=0}function AI(e,t){return HC(e,t+1)}function OI(e,t,n,a,o){for(var u=(a||[]).slice(),{start:c,end:f}=t,d=0,h=1,p=c,g=function(){var A=a?.[d];if(A===void 0)return{v:HC(a,h)};var E=d,w,j=()=>(w===void 0&&(w=n(A,E)),w),M=A.coordinate,k=d===0||lf(e,M,j,p,f);k||(d=0,p=c,h+=1),k&&(p=M+e*(j()/2+o),d+=h)},y;h<=u.length;)if(y=g(),y)return y.v;return[]}function jE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Gt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?jE(Object(n),!0).forEach(function(a){TI(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):jE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function TI(e,t,n){return(t=jI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function jI(e){var t=CI(e,"string");return typeof t=="symbol"?t:t+""}function CI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function MI(e,t,n,a,o){for(var u=(a||[]).slice(),c=u.length,{start:f}=t,{end:d}=t,h=function(y){var b=u[y],A,E=()=>(A===void 0&&(A=n(b,y)),A);if(y===c-1){var w=e*(b.coordinate+e*E()/2-d);u[y]=b=Gt(Gt({},b),{},{tickCoord:w>0?b.coordinate-w*e:b.coordinate})}else u[y]=b=Gt(Gt({},b),{},{tickCoord:b.coordinate});var j=lf(e,b.tickCoord,E,f,d);j&&(d=b.tickCoord-e*(E()/2+o),u[y]=Gt(Gt({},b),{},{isShow:!0}))},p=c-1;p>=0;p--)h(p);return u}function kI(e,t,n,a,o,u){var c=(a||[]).slice(),f=c.length,{start:d,end:h}=t;if(u){var p=a[f-1],g=n(p,f-1),y=e*(p.coordinate+e*g/2-h);c[f-1]=p=Gt(Gt({},p),{},{tickCoord:y>0?p.coordinate-y*e:p.coordinate});var b=lf(e,p.tickCoord,()=>g,d,h);b&&(h=p.tickCoord-e*(g/2+o),c[f-1]=Gt(Gt({},p),{},{isShow:!0}))}for(var A=u?f-1:f,E=function(M){var k=c[M],N,D=()=>(N===void 0&&(N=n(k,M)),N);if(M===0){var $=e*(k.coordinate-e*D()/2-d);c[M]=k=Gt(Gt({},k),{},{tickCoord:$<0?k.coordinate-$*e:k.coordinate})}else c[M]=k=Gt(Gt({},k),{},{tickCoord:k.coordinate});var Y=lf(e,k.tickCoord,D,d,h);Y&&(d=k.tickCoord+e*(D()/2+o),c[M]=Gt(Gt({},k),{},{isShow:!0}))},w=0;w<A;w++)E(w);return c}function I0(e,t,n){var{tick:a,ticks:o,viewBox:u,minTickGap:c,orientation:f,interval:d,tickFormatter:h,unit:p,angle:g}=e;if(!o||!o.length||!a)return[];if(we(d)||Po.isSsr){var y;return(y=AI(o,we(d)?d:0))!==null&&y!==void 0?y:[]}var b=[],A=f==="top"||f==="bottom"?"width":"height",E=p&&A==="width"?ru(p,{fontSize:t,letterSpacing:n}):{width:0,height:0},w=(k,N)=>{var D=typeof h=="function"?h(k.value,N):k.value;return A==="width"?SI(ru(D,{fontSize:t,letterSpacing:n}),E,g):ru(D,{fontSize:t,letterSpacing:n})[A]},j=o.length>=2?Un(o[1].coordinate-o[0].coordinate):1,M=EI(u,j,A);return d==="equidistantPreserveStart"?OI(j,M,w,o,c):(d==="preserveStart"||d==="preserveStartEnd"?b=kI(j,M,w,o,c,d==="preserveStartEnd"):b=MI(j,M,w,o,c),b.filter(k=>k.isShow))}var _I=e=>{var{ticks:t,label:n,labelGapWithTick:a=5,tickSize:o=0,tickMargin:u=0}=e,c=0;if(t){Array.from(t).forEach(p=>{if(p){var g=p.getBoundingClientRect();g.width>c&&(c=g.width)}});var f=n?n.getBoundingClientRect().width:0,d=o+u,h=c+d+f+(n?a:0);return Math.round(h)}return 0},DI=["axisLine","width","height","className","hide","ticks"],zI=["viewBox"],PI=["viewBox"];function Kg(e,t){if(e==null)return{};var n,a,o=NI(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function NI(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function bi(){return bi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},bi.apply(null,arguments)}function CE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function St(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?CE(Object(n),!0).forEach(function(a){RI(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):CE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function RI(e,t,n){return(t=LI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function LI(e){var t=$I(e,"string");return typeof t=="symbol"?t:t+""}function $I(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var q0={x:0,y:0,width:0,height:0,viewBox:{x:0,y:0,width:0,height:0},orientation:"bottom",ticks:[],stroke:"#666",tickLine:!0,axisLine:!0,tick:!0,mirror:!1,minTickGap:5,tickSize:6,tickMargin:2,interval:"preserveEnd"};function UI(e){var{x:t,y:n,width:a,height:o,orientation:u,mirror:c,axisLine:f,otherSvgProps:d}=e;if(!f)return null;var h=St(St(St({},d),gr(f)),{},{fill:"none"});if(u==="top"||u==="bottom"){var p=+(u==="top"&&!c||u==="bottom"&&c);h=St(St({},h),{},{x1:t,y1:n+p*o,x2:t+a,y2:n+p*o})}else{var g=+(u==="left"&&!c||u==="right"&&c);h=St(St({},h),{},{x1:t+g*a,y1:n,x2:t+g*a,y2:n+o})}return x.createElement("line",bi({},h,{className:nt("recharts-cartesian-axis-line",Ef(f,"className"))}))}function BI(e,t,n,a,o,u,c,f,d){var h,p,g,y,b,A,E=f?-1:1,w=e.tickSize||c,j=we(e.tickCoord)?e.tickCoord:e.coordinate;switch(u){case"top":h=p=e.coordinate,y=n+ +!f*o,g=y-E*w,A=g-E*d,b=j;break;case"left":g=y=e.coordinate,p=t+ +!f*a,h=p-E*w,b=h-E*d,A=j;break;case"right":g=y=e.coordinate,p=t+ +f*a,h=p+E*w,b=h+E*d,A=j;break;default:h=p=e.coordinate,y=n+ +f*o,g=y+E*w,A=g+E*d,b=j;break}return{line:{x1:h,y1:g,x2:p,y2:y},tick:{x:b,y:A}}}function II(e,t){switch(e){case"left":return t?"start":"end";case"right":return t?"end":"start";default:return"middle"}}function qI(e,t){switch(e){case"left":case"right":return"middle";case"top":return t?"start":"end";default:return t?"end":"start"}}function HI(e){var{option:t,tickProps:n,value:a}=e,o,u=nt(n.className,"recharts-cartesian-axis-tick-value");if(x.isValidElement(t))o=x.cloneElement(t,St(St({},n),{},{className:u}));else if(typeof t=="function")o=t(St(St({},n),{},{className:u}));else{var c="recharts-cartesian-axis-tick-value";typeof t!="boolean"&&(c=nt(c,t?.className)),o=x.createElement(L0,bi({},n,{className:c}),a)}return o}function YI(e){var{ticks:t=[],tick:n,tickLine:a,stroke:o,tickFormatter:u,unit:c,padding:f,tickTextProps:d,orientation:h,mirror:p,x:g,y,width:b,height:A,tickSize:E,tickMargin:w,fontSize:j,letterSpacing:M,getTicksConfig:k,events:N}=e,D=I0(St(St({},k),{},{ticks:t}),j,M),$=II(h,p),Y=qI(h,p),F=gr(k),W=xf(n),le={};typeof a=="object"&&(le=a);var te=St(St({},F),{},{fill:"none"},le),ae=D.map((se,me)=>{var{line:ve,tick:L}=BI(se,g,y,b,A,h,E,p,w),X=St(St(St(St({textAnchor:$,verticalAnchor:Y},F),{},{stroke:"none",fill:o},W),L),{},{index:me,payload:se,visibleTicksCount:D.length,tickFormatter:u,padding:f},d);return x.createElement(zo,bi({className:"recharts-cartesian-axis-tick",key:"tick-".concat(se.value,"-").concat(se.coordinate,"-").concat(se.tickCoord)},Mz(N,se,me)),a&&x.createElement("line",bi({},te,ve,{className:nt("recharts-cartesian-axis-tick-line",Ef(a,"className"))})),n&&x.createElement(HI,{option:n,tickProps:X,value:"".concat(typeof u=="function"?u(se.value,me):se.value).concat(c||"")}))});return ae.length>0?x.createElement("g",{className:"recharts-cartesian-axis-ticks"},ae):null}var GI=x.forwardRef((e,t)=>{var{axisLine:n,width:a,height:o,className:u,hide:c,ticks:f}=e,d=Kg(e,DI),[h,p]=x.useState(""),[g,y]=x.useState(""),b=x.useRef(null);x.useImperativeHandle(t,()=>({getCalculatedWidth:()=>{var E;return _I({ticks:b.current,label:(E=e.labelRef)===null||E===void 0?void 0:E.current,labelGapWithTick:5,tickSize:e.tickSize,tickMargin:e.tickMargin})}}));var A=x.useCallback(E=>{if(E){var w=E.getElementsByClassName("recharts-cartesian-axis-tick-value");b.current=w;var j=w[0];if(j){var M=window.getComputedStyle(j),k=M.fontSize,N=M.letterSpacing;(k!==h||N!==g)&&(p(k),y(N))}}},[h,g]);return c||a!=null&&a<=0||o!=null&&o<=0?null:x.createElement(zo,{className:nt("recharts-cartesian-axis",u),ref:A},x.createElement(UI,{x:e.x,y:e.y,width:a,height:o,orientation:e.orientation,mirror:e.mirror,axisLine:n,otherSvgProps:gr(e)}),x.createElement(YI,{ticks:f,tick:e.tick,tickLine:e.tickLine,stroke:e.stroke,tickFormatter:e.tickFormatter,unit:e.unit,padding:e.padding,tickTextProps:e.tickTextProps,orientation:e.orientation,mirror:e.mirror,x:e.x,y:e.y,width:e.width,height:e.height,tickSize:e.tickSize,tickMargin:e.tickMargin,fontSize:h,letterSpacing:g,getTicksConfig:e,events:d}),x.createElement(QU,{x:e.x,y:e.y,width:e.width,height:e.height},x.createElement(lB,{label:e.label,labelRef:e.labelRef}),e.children))}),XI=x.memo(GI,(e,t)=>{var{viewBox:n}=e,a=Kg(e,zI),{viewBox:o}=t,u=Kg(t,PI);return Mo(n,o)&&Mo(a,u)}),H0=x.forwardRef((e,t)=>{var n=Yn(e,q0);return x.createElement(XI,bi({},n,{ref:t}))});H0.displayName="CartesianAxis";var KI=["x1","y1","x2","y2","key"],VI=["offset"],FI=["xAxisId","yAxisId"],ZI=["xAxisId","yAxisId"];function ME(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Xt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?ME(Object(n),!0).forEach(function(a){QI(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ME(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function QI(e,t,n){return(t=WI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function WI(e){var t=JI(e,"string");return typeof t=="symbol"?t:t+""}function JI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function ci(){return ci=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},ci.apply(null,arguments)}function uf(e,t){if(e==null)return{};var n,a,o=eq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function eq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var tq=e=>{var{fill:t}=e;if(!t||t==="none")return null;var{fillOpacity:n,x:a,y:o,width:u,height:c,ry:f}=e;return x.createElement("rect",{x:a,y:o,ry:f,width:u,height:c,stroke:"none",fill:t,fillOpacity:n,className:"recharts-cartesian-grid-bg"})};function YC(e,t){var n;if(x.isValidElement(e))n=x.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var{x1:a,y1:o,x2:u,y2:c,key:f}=t,d=uf(t,KI),h=gr(d),{offset:p}=h,g=uf(h,VI);n=x.createElement("line",ci({},g,{x1:a,y1:o,x2:u,y2:c,fill:"none",key:f}))}return n}function nq(e){var{x:t,width:n,horizontal:a=!0,horizontalPoints:o}=e;if(!a||!o||!o.length)return null;var{xAxisId:u,yAxisId:c}=e,f=uf(e,FI),d=o.map((h,p)=>{var g=Xt(Xt({},f),{},{x1:t,y1:h,x2:t+n,y2:h,key:"line-".concat(p),index:p});return YC(a,g)});return x.createElement("g",{className:"recharts-cartesian-grid-horizontal"},d)}function rq(e){var{y:t,height:n,vertical:a=!0,verticalPoints:o}=e;if(!a||!o||!o.length)return null;var{xAxisId:u,yAxisId:c}=e,f=uf(e,ZI),d=o.map((h,p)=>{var g=Xt(Xt({},f),{},{x1:h,y1:t,x2:h,y2:t+n,key:"line-".concat(p),index:p});return YC(a,g)});return x.createElement("g",{className:"recharts-cartesian-grid-vertical"},d)}function aq(e){var{horizontalFill:t,fillOpacity:n,x:a,y:o,width:u,height:c,horizontalPoints:f,horizontal:d=!0}=e;if(!d||!t||!t.length)return null;var h=f.map(g=>Math.round(g+o-o)).sort((g,y)=>g-y);o!==h[0]&&h.unshift(0);var p=h.map((g,y)=>{var b=!h[y+1],A=b?o+c-g:h[y+1]-g;if(A<=0)return null;var E=y%t.length;return x.createElement("rect",{key:"react-".concat(y),y:g,x:a,height:A,width:u,stroke:"none",fill:t[E],fillOpacity:n,className:"recharts-cartesian-grid-bg"})});return x.createElement("g",{className:"recharts-cartesian-gridstripes-horizontal"},p)}function iq(e){var{vertical:t=!0,verticalFill:n,fillOpacity:a,x:o,y:u,width:c,height:f,verticalPoints:d}=e;if(!t||!n||!n.length)return null;var h=d.map(g=>Math.round(g+o-o)).sort((g,y)=>g-y);o!==h[0]&&h.unshift(0);var p=h.map((g,y)=>{var b=!h[y+1],A=b?o+c-g:h[y+1]-g;if(A<=0)return null;var E=y%n.length;return x.createElement("rect",{key:"react-".concat(y),x:g,y:u,width:A,height:f,stroke:"none",fill:n[E],fillOpacity:a,className:"recharts-cartesian-grid-bg"})});return x.createElement("g",{className:"recharts-cartesian-gridstripes-vertical"},p)}var oq=(e,t)=>{var{xAxis:n,width:a,height:o,offset:u}=e;return IO(I0(Xt(Xt(Xt({},q0),n),{},{ticks:qO(n),viewBox:{x:0,y:0,width:a,height:o}})),u.left,u.left+u.width,t)},lq=(e,t)=>{var{yAxis:n,width:a,height:o,offset:u}=e;return IO(I0(Xt(Xt(Xt({},q0),n),{},{ticks:qO(n),viewBox:{x:0,y:0,width:a,height:o}})),u.top,u.top+u.height,t)},uq={horizontal:!0,vertical:!0,horizontalPoints:[],verticalPoints:[],stroke:"#ccc",fill:"none",verticalFill:[],horizontalFill:[],xAxisId:0,yAxisId:0};function GC(e){var t=ZO(),n=QO(),a=FO(),o=Xt(Xt({},Yn(e,uq)),{},{x:we(e.x)?e.x:a.left,y:we(e.y)?e.y:a.top,width:we(e.width)?e.width:a.width,height:we(e.height)?e.height:a.height}),{xAxisId:u,yAxisId:c,x:f,y:d,width:h,height:p,syncWithTicks:g,horizontalValues:y,verticalValues:b}=o,A=Tn(),E=ge(W=>X2(W,"xAxis",u,A)),w=ge(W=>X2(W,"yAxis",c,A));if(!we(h)||h<=0||!we(p)||p<=0||!we(f)||f!==+f||!we(d)||d!==+d)return null;var j=o.verticalCoordinatesGenerator||oq,M=o.horizontalCoordinatesGenerator||lq,{horizontalPoints:k,verticalPoints:N}=o;if((!k||!k.length)&&typeof M=="function"){var D=y&&y.length,$=M({yAxis:w?Xt(Xt({},w),{},{ticks:D?y:w.ticks}):void 0,width:t,height:n,offset:a},D?!0:g);qc(Array.isArray($),"horizontalCoordinatesGenerator should return Array but instead it returned [".concat(typeof $,"]")),Array.isArray($)&&(k=$)}if((!N||!N.length)&&typeof j=="function"){var Y=b&&b.length,F=j({xAxis:E?Xt(Xt({},E),{},{ticks:Y?b:E.ticks}):void 0,width:t,height:n,offset:a},Y?!0:g);qc(Array.isArray(F),"verticalCoordinatesGenerator should return Array but instead it returned [".concat(typeof F,"]")),Array.isArray(F)&&(N=F)}return x.createElement("g",{className:"recharts-cartesian-grid"},x.createElement(tq,{fill:o.fill,fillOpacity:o.fillOpacity,x:o.x,y:o.y,width:o.width,height:o.height,ry:o.ry}),x.createElement(aq,ci({},o,{horizontalPoints:k})),x.createElement(iq,ci({},o,{verticalPoints:N})),x.createElement(nq,ci({},o,{offset:a,horizontalPoints:k,xAxis:E,yAxis:w})),x.createElement(rq,ci({},o,{offset:a,verticalPoints:N,xAxis:E,yAxis:w})))}GC.displayName="CartesianGrid";var XC=(e,t,n,a)=>Fj(e,"xAxis",t,a),KC=(e,t,n,a)=>Vj(e,"xAxis",t,a),VC=(e,t,n,a)=>Fj(e,"yAxis",n,a),FC=(e,t,n,a)=>Vj(e,"yAxis",n,a),sq=G([rt,XC,VC,KC,FC],(e,t,n,a,o)=>$a(e,"xAxis")?Eg(t,a,!1):Eg(n,o,!1)),cq=(e,t,n,a,o)=>o;function fq(e){return e.type==="line"}var dq=G([vj,cq],(e,t)=>e.filter(fq).find(n=>n.id===t)),hq=G([rt,XC,VC,KC,FC,dq,sq,s0],(e,t,n,a,o,u,c,f)=>{var{chartData:d,dataStartIndex:h,dataEndIndex:p}=f;if(!(u==null||t==null||n==null||a==null||o==null||a.length===0||o.length===0||c==null)){var{dataKey:g,data:y}=u,b;if(y!=null&&y.length>0?b=y:b=d?.slice(h,p+1),b!=null)return Rq({layout:e,xAxis:t,yAxis:n,xAxisTicks:a,yAxisTicks:o,dataKey:g,bandSize:c,displayedData:b})}});function pq(e){var t=xf(e),n=3,a=2;if(t!=null){var{r:o,strokeWidth:u}=t,c=Number(o),f=Number(u);return(Number.isNaN(c)||c<0)&&(c=n),(Number.isNaN(f)||f<0)&&(f=a),{r:c,strokeWidth:f}}return{r:n,strokeWidth:a}}var mq=["id"],gq=["type","layout","connectNulls","needClip"],vq=["activeDot","animateNewValues","animationBegin","animationDuration","animationEasing","connectNulls","dot","hide","isAnimationActive","label","legendType","xAxisId","yAxisId","id"];function kE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function wn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?kE(Object(n),!0).forEach(function(a){yq(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):kE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function yq(e,t,n){return(t=bq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function bq(e){var t=xq(e,"string");return typeof t=="symbol"?t:t+""}function xq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Y0(e,t){if(e==null)return{};var n,a,o=wq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function wq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function xi(){return xi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},xi.apply(null,arguments)}var Sq=e=>{var{dataKey:t,name:n,stroke:a,legendType:o,hide:u}=e;return[{inactive:u,dataKey:t,type:o,color:a,value:HO(n,t),payload:e}]};function Eq(e){var{dataKey:t,data:n,stroke:a,strokeWidth:o,fill:u,name:c,hide:f,unit:d}=e;return{dataDefinedOnItem:n,positions:void 0,settings:{stroke:a,strokeWidth:o,fill:u,dataKey:t,nameKey:void 0,name:HO(c,t),hide:f,type:e.tooltipType,color:e.stroke,unit:d}}}var ZC=(e,t)=>"".concat(t,"px ").concat(e-t,"px");function Aq(e,t){for(var n=e.length%2!==0?[...e,0]:e,a=[],o=0;o<t;++o)a=[...a,...n];return a}var Oq=(e,t,n)=>{var a=n.reduce((g,y)=>g+y);if(!a)return ZC(t,e);for(var o=Math.floor(e/a),u=e%a,c=t-e,f=[],d=0,h=0;d<n.length;h+=n[d],++d)if(h+n[d]>u){f=[...n.slice(0,d),u-h];break}var p=f.length%2===0?[0,c]:[c];return[...Aq(n,o),...f,...p].map(g=>"".concat(g,"px")).join(", ")};function Tq(e,t){var n;if(x.isValidElement(e))n=x.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var a=nt("recharts-line-dot",typeof e!="boolean"?e.className:"");n=x.createElement(PC,xi({},t,{className:a}))}return n}function jq(e,t){return e==null?!1:t?!0:e.length===1}function Cq(e){var{clipPathId:t,points:n,props:a}=e,{dot:o,dataKey:u,needClip:c}=a;if(!jq(n,o))return null;var{id:f}=a,d=Y0(a,mq),h=RC(o),p=gr(d),g=VD(o),y=n.map((A,E)=>{var w=wn(wn(wn({key:"dot-".concat(E),r:3},p),g),{},{index:E,cx:A.x,cy:A.y,dataKey:u,value:A.value,payload:A.payload,points:n});return Tq(o,w)}),b={clipPath:c?"url(#clipPath-".concat(h?"":"dots-").concat(t,")"):void 0};return x.createElement(zo,xi({className:"recharts-line-dots",key:"dots"},b),y)}function Mq(e){var{showLabels:t,children:n,points:a}=e,o=x.useMemo(()=>a?.map(u=>{var c={x:u.x,y:u.y,width:0,height:0};return wn(wn({},c),{},{value:u.value,payload:u.payload,viewBox:c,parentViewBox:void 0,fill:void 0})}),[a]);return x.createElement(yB,{value:t?o:null},n)}function _E(e){var{clipPathId:t,pathRef:n,points:a,strokeDasharray:o,props:u}=e,{type:c,layout:f,connectNulls:d,needClip:h}=u,p=Y0(u,gq),g=wn(wn({},In(p)),{},{fill:"none",className:"recharts-line-curve",clipPath:h?"url(#clipPath-".concat(t,")"):void 0,points:a,type:c,layout:f,connectNulls:d,strokeDasharray:o??u.strokeDasharray});return x.createElement(x.Fragment,null,a?.length>1&&x.createElement(eT,xi({},g,{pathRef:n})),x.createElement(Cq,{points:a,clipPathId:t,props:u}))}function kq(e){try{return e&&e.getTotalLength&&e.getTotalLength()||0}catch{return 0}}function _q(e){var{clipPathId:t,props:n,pathRef:a,previousPointsRef:o,longestAnimatedLengthRef:u}=e,{points:c,strokeDasharray:f,isAnimationActive:d,animationBegin:h,animationDuration:p,animationEasing:g,animateNewValues:y,width:b,height:A,onAnimationEnd:E,onAnimationStart:w}=n,j=o.current,M=iT(n,"recharts-line-"),[k,N]=x.useState(!1),D=!k,$=x.useCallback(()=>{typeof E=="function"&&E(),N(!1)},[E]),Y=x.useCallback(()=>{typeof w=="function"&&w(),N(!0)},[w]),F=kq(a.current),W=u.current;return x.createElement(Mq,{points:c,showLabels:D},n.children,x.createElement(aT,{animationId:M,begin:h,duration:p,isActive:d,easing:g,onAnimationEnd:$,onAnimationStart:Y,key:M},le=>{var te=Lr(W,F+W,le),ae=Math.min(te,F),se;if(d)if(f){var me="".concat(f).split(/[,\s]+/gim).map(X=>parseFloat(X));se=Oq(ae,F,me)}else se=ZC(F,ae);else se=f==null?void 0:String(f);if(j){var ve=j.length/c.length,L=le===1?c:c.map((X,oe)=>{var ue=Math.floor(oe*ve);if(j[ue]){var Ae=j[ue];return wn(wn({},X),{},{x:Lr(Ae.x,X.x,le),y:Lr(Ae.y,X.y,le)})}return y?wn(wn({},X),{},{x:Lr(b*2,X.x,le),y:Lr(A/2,X.y,le)}):wn(wn({},X),{},{x:X.x,y:X.y})});return o.current=L,x.createElement(_E,{props:n,points:L,clipPathId:t,pathRef:a,strokeDasharray:se})}return le>0&&F>0&&(o.current=c,u.current=ae),x.createElement(_E,{props:n,points:c,clipPathId:t,pathRef:a,strokeDasharray:se})}),x.createElement(wB,{label:n.label}))}function Dq(e){var{clipPathId:t,props:n}=e,a=x.useRef(null),o=x.useRef(0),u=x.useRef(null);return x.createElement(_q,{props:n,clipPathId:t,previousPointsRef:a,longestAnimatedLengthRef:o,pathRef:u})}var zq=(e,t)=>({x:e.x,y:e.y,value:e.value,errorVal:Jt(e.payload,t)});class Pq extends x.Component{render(){var{hide:t,dot:n,points:a,className:o,xAxisId:u,yAxisId:c,top:f,left:d,width:h,height:p,id:g,needClip:y}=this.props;if(t)return null;var b=nt("recharts-line",o),A=g,{r:E,strokeWidth:w}=pq(n),j=RC(n),M=E*2+w;return x.createElement(x.Fragment,null,x.createElement(zo,{className:b},y&&x.createElement("defs",null,x.createElement(cI,{clipPathId:A,xAxisId:u,yAxisId:c}),!j&&x.createElement("clipPath",{id:"clipPath-dots-".concat(A)},x.createElement("rect",{x:d-M/2,y:f-M/2,width:h+M,height:p+M}))),x.createElement(sI,{xAxisId:u,yAxisId:c,data:a,dataPointFormatter:zq,errorBarOffset:0},x.createElement(Dq,{props:this.props,clipPathId:A}))),x.createElement(tI,{activeDot:this.props.activeDot,points:a,mainColor:this.props.stroke,itemDataKey:this.props.dataKey}))}}var QC={activeDot:!0,animateNewValues:!0,animationBegin:0,animationDuration:1500,animationEasing:"ease",connectNulls:!1,dot:!0,fill:"#fff",hide:!1,isAnimationActive:!Po.isSsr,label:!1,legendType:"line",stroke:"#3182bd",strokeWidth:1,xAxisId:0,yAxisId:0};function Nq(e){var t=Yn(e,QC),{activeDot:n,animateNewValues:a,animationBegin:o,animationDuration:u,animationEasing:c,connectNulls:f,dot:d,hide:h,isAnimationActive:p,label:g,legendType:y,xAxisId:b,yAxisId:A,id:E}=t,w=Y0(t,vq),{needClip:j}=BC(b,A),M=U0(),k=Uv(),N=Tn(),D=ge(le=>hq(le,b,A,N,E));if(k!=="horizontal"&&k!=="vertical"||D==null||M==null)return null;var{height:$,width:Y,x:F,y:W}=M;return x.createElement(Pq,xi({},w,{id:E,connectNulls:f,dot:d,activeDot:n,animateNewValues:a,animationBegin:o,animationDuration:u,animationEasing:c,isAnimationActive:p,hide:h,label:g,legendType:y,xAxisId:b,yAxisId:A,points:D,layout:k,height:$,width:Y,left:F,top:W,needClip:j}))}function Rq(e){var{layout:t,xAxis:n,yAxis:a,xAxisTicks:o,yAxisTicks:u,dataKey:c,bandSize:f,displayedData:d}=e;return d.map((h,p)=>{var g=Jt(h,c);if(t==="horizontal"){var y=AS({axis:n,ticks:o,bandSize:f,entry:h,index:p}),b=Dt(g)?null:a.scale(g);return{x:y,y:b,value:g,payload:h}}var A=Dt(g)?null:n.scale(g),E=AS({axis:a,ticks:u,bandSize:f,entry:h,index:p});return A==null||E==null?null:{x:A,y:E,value:g,payload:h}}).filter(Boolean)}function Lq(e){var t=Yn(e,QC),n=Tn();return x.createElement(_B,{id:t.id,type:"line"},a=>x.createElement(x.Fragment,null,x.createElement(TB,{legendPayload:Sq(t)}),x.createElement(AB,{fn:Eq,args:t}),x.createElement(LB,{type:"line",id:a,data:t.data,xAxisId:t.xAxisId,yAxisId:t.yAxisId,zAxisId:0,dataKey:t.dataKey,hide:t.hide,isPanorama:n}),x.createElement(Nq,xi({},t,{id:a}))))}var WC=x.memo(Lq);WC.displayName="Line";var $q=["dangerouslySetInnerHTML","ticks"],Uq=["id"],Bq=["domain"],Iq=["domain"];function Vg(){return Vg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Vg.apply(null,arguments)}function sf(e,t){if(e==null)return{};var n,a,o=qq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function qq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Hq(e){var t=Kt();return x.useLayoutEffect(()=>(t(qB(e)),()=>{t(HB(e))}),[e,t]),null}var Yq=e=>{var{xAxisId:t,className:n}=e,a=ge(GO),o=Tn(),u="xAxis",c=ge(w=>Io(w,u,t,o)),f=ge(w=>Kj(w,u,t,o)),d=ge(w=>S9(w,t)),h=ge(w=>C9(w,t)),p=ge(w=>hj(w,t));if(d==null||h==null||p==null)return null;var{dangerouslySetInnerHTML:g,ticks:y}=e,b=sf(e,$q),{id:A}=p,E=sf(p,Uq);return x.createElement(H0,Vg({},b,E,{scale:c,x:h.x,y:h.y,width:d.width,height:d.height,className:nt("recharts-".concat(u," ").concat(u),n),viewBox:a,ticks:f}))},Gq={allowDataOverflow:yn.allowDataOverflow,allowDecimals:yn.allowDecimals,allowDuplicatedCategory:yn.allowDuplicatedCategory,height:yn.height,hide:!1,mirror:yn.mirror,orientation:yn.orientation,padding:yn.padding,reversed:yn.reversed,scale:yn.scale,tickCount:yn.tickCount,type:yn.type,xAxisId:0},Xq=e=>{var t,n,a,o,u,c=Yn(e,Gq);return x.createElement(x.Fragment,null,x.createElement(Hq,{interval:(t=c.interval)!==null&&t!==void 0?t:"preserveEnd",id:c.xAxisId,scale:c.scale,type:c.type,padding:c.padding,allowDataOverflow:c.allowDataOverflow,domain:c.domain,dataKey:c.dataKey,allowDuplicatedCategory:c.allowDuplicatedCategory,allowDecimals:c.allowDecimals,tickCount:c.tickCount,includeHidden:(n=c.includeHidden)!==null&&n!==void 0?n:!1,reversed:c.reversed,ticks:c.ticks,height:c.height,orientation:c.orientation,mirror:c.mirror,hide:c.hide,unit:c.unit,name:c.name,angle:(a=c.angle)!==null&&a!==void 0?a:0,minTickGap:(o=c.minTickGap)!==null&&o!==void 0?o:5,tick:(u=c.tick)!==null&&u!==void 0?u:!0,tickFormatter:c.tickFormatter}),x.createElement(Yq,c))},Kq=(e,t)=>{var{domain:n}=e,a=sf(e,Bq),{domain:o}=t,u=sf(t,Iq);return Mo(a,u)?Array.isArray(n)&&n.length===2&&Array.isArray(o)&&o.length===2?n[0]===o[0]&&n[1]===o[1]:Mo({domain:n},{domain:o}):!1},JC=x.memo(Xq,Kq);JC.displayName="XAxis";var Vq=["dangerouslySetInnerHTML","ticks"],Fq=["id"],Zq=["domain"],Qq=["domain"];function Fg(){return Fg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Fg.apply(null,arguments)}function cf(e,t){if(e==null)return{};var n,a,o=Wq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function Wq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Jq(e){var t=Kt();return x.useLayoutEffect(()=>(t(YB(e)),()=>{t(GB(e))}),[e,t]),null}var eH=e=>{var{yAxisId:t,className:n,width:a,label:o}=e,u=x.useRef(null),c=x.useRef(null),f=ge(GO),d=Tn(),h=Kt(),p="yAxis",g=ge(D=>Io(D,p,t,d)),y=ge(D=>_9(D,t)),b=ge(D=>k9(D,t)),A=ge(D=>Kj(D,p,t,d)),E=ge(D=>pj(D,t));if(x.useLayoutEffect(()=>{if(!(a!=="auto"||!y||$0(o)||x.isValidElement(o)||E==null)){var D=u.current;if(D){var $=D.getCalculatedWidth();Math.round(y.width)!==Math.round($)&&h(XB({id:t,width:$}))}}},[A,y,h,o,t,a,E]),y==null||b==null||E==null)return null;var{dangerouslySetInnerHTML:w,ticks:j}=e,M=cf(e,Vq),{id:k}=E,N=cf(E,Fq);return x.createElement(H0,Fg({},M,N,{ref:u,labelRef:c,scale:g,x:b.x,y:b.y,tickTextProps:a==="auto"?{width:void 0}:{width:a},width:y.width,height:y.height,className:nt("recharts-".concat(p," ").concat(p),n),viewBox:f,ticks:A}))},tH={allowDataOverflow:bn.allowDataOverflow,allowDecimals:bn.allowDecimals,allowDuplicatedCategory:bn.allowDuplicatedCategory,hide:!1,mirror:bn.mirror,orientation:bn.orientation,padding:bn.padding,reversed:bn.reversed,scale:bn.scale,tickCount:bn.tickCount,type:bn.type,width:bn.width,yAxisId:0},nH=e=>{var t,n,a,o,u,c=Yn(e,tH);return x.createElement(x.Fragment,null,x.createElement(Jq,{interval:(t=c.interval)!==null&&t!==void 0?t:"preserveEnd",id:c.yAxisId,scale:c.scale,type:c.type,domain:c.domain,allowDataOverflow:c.allowDataOverflow,dataKey:c.dataKey,allowDuplicatedCategory:c.allowDuplicatedCategory,allowDecimals:c.allowDecimals,tickCount:c.tickCount,padding:c.padding,includeHidden:(n=c.includeHidden)!==null&&n!==void 0?n:!1,reversed:c.reversed,ticks:c.ticks,width:c.width,orientation:c.orientation,mirror:c.mirror,hide:c.hide,unit:c.unit,name:c.name,angle:(a=c.angle)!==null&&a!==void 0?a:0,minTickGap:(o=c.minTickGap)!==null&&o!==void 0?o:5,tick:(u=c.tick)!==null&&u!==void 0?u:!0,tickFormatter:c.tickFormatter}),x.createElement(eH,c))},rH=(e,t)=>{var{domain:n}=e,a=cf(e,Zq),{domain:o}=t,u=cf(t,Qq);return Mo(a,u)?Array.isArray(n)&&n.length===2&&Array.isArray(o)&&o.length===2?n[0]===o[0]&&n[1]===o[1]:Mo({domain:n},{domain:o}):!1},eM=x.memo(nH,rH);eM.displayName="YAxis";var Vm={exports:{}},Fm={};/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var DE;function aH(){if(DE)return Fm;DE=1;var e=pf();function t(d,h){return d===h&&(d!==0||1/d===1/h)||d!==d&&h!==h}var n=typeof Object.is=="function"?Object.is:t,a=e.useSyncExternalStore,o=e.useRef,u=e.useEffect,c=e.useMemo,f=e.useDebugValue;return Fm.useSyncExternalStoreWithSelector=function(d,h,p,g,y){var b=o(null);if(b.current===null){var A={hasValue:!1,value:null};b.current=A}else A=b.current;b=c(function(){function w(D){if(!j){if(j=!0,M=D,D=g(D),y!==void 0&&A.hasValue){var $=A.value;if(y($,D))return k=$}return k=D}if($=k,n(M,D))return $;var Y=g(D);return y!==void 0&&y($,Y)?(M=D,$):(M=D,k=Y)}var j=!1,M,k,N=p===void 0?null:p;return[function(){return w(h())},N===null?void 0:function(){return w(N())}]},[h,p,g,y]);var E=a(d,b[0],b[1]);return u(function(){A.hasValue=!0,A.value=E},[E]),f(E),E},Fm}var zE;function iH(){return zE||(zE=1,Vm.exports=aH()),Vm.exports}iH();function oH(e){e()}function lH(){let e=null,t=null;return{clear(){e=null,t=null},notify(){oH(()=>{let n=e;for(;n;)n.callback(),n=n.next})},get(){const n=[];let a=e;for(;a;)n.push(a),a=a.next;return n},subscribe(n){let a=!0;const o=t={callback:n,next:null,prev:t};return o.prev?o.prev.next=o:e=o,function(){!a||e===null||(a=!1,o.next?o.next.prev=o.prev:t=o.prev,o.prev?o.prev.next=o.next:e=o.next)}}}}var PE={notify(){},get:()=>[]};function uH(e,t){let n,a=PE,o=0,u=!1;function c(E){p();const w=a.subscribe(E);let j=!1;return()=>{j||(j=!0,w(),g())}}function f(){a.notify()}function d(){A.onStateChange&&A.onStateChange()}function h(){return u}function p(){o++,n||(n=e.subscribe(d),a=lH())}function g(){o--,n&&o===0&&(n(),n=void 0,a.clear(),a=PE)}function y(){u||(u=!0,p())}function b(){u&&(u=!1,g())}const A={addNestedSub:c,notifyNestedSubs:f,handleChangeWrapper:d,isSubscribed:h,trySubscribe:y,tryUnsubscribe:b,getListeners:()=>a};return A}var sH=()=>typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",cH=sH(),fH=()=>typeof navigator<"u"&&navigator.product==="ReactNative",dH=fH(),hH=()=>cH||dH?x.useLayoutEffect:x.useEffect,pH=hH(),Zm=Symbol.for("react-redux-context"),Qm=typeof globalThis<"u"?globalThis:{};function mH(){if(!x.createContext)return{};const e=Qm[Zm]??(Qm[Zm]=new Map);let t=e.get(x.createContext);return t||(t=x.createContext(null),e.set(x.createContext,t)),t}var gH=mH();function vH(e){const{children:t,context:n,serverState:a,store:o}=e,u=x.useMemo(()=>{const d=uH(o);return{store:o,subscription:d,getServerState:a?()=>a:void 0}},[o,a]),c=x.useMemo(()=>o.getState(),[o]);pH(()=>{const{subscription:d}=u;return d.onStateChange=d.notifyNestedSubs,d.trySubscribe(),c!==o.getState()&&d.notifyNestedSubs(),()=>{d.tryUnsubscribe(),d.onStateChange=void 0}},[u,c]);const f=n||gH;return x.createElement(f.Provider,{value:u},t)}var yH=vH,bH=(e,t)=>t,G0=G([bH,rt,sj,Ot,fC,aa,R$,It],I$),X0=e=>{var t=e.currentTarget.getBoundingClientRect(),n=t.width/e.currentTarget.offsetWidth,a=t.height/e.currentTarget.offsetHeight;return{chartX:Math.round((e.clientX-t.left)/n),chartY:Math.round((e.clientY-t.top)/a)}},tM=qn("mouseClick"),nM=bu();nM.startListening({actionCreator:tM,effect:(e,t)=>{var n=e.payload,a=G0(t.getState(),X0(n));a?.activeIndex!=null&&t.dispatch(H9({activeIndex:a.activeIndex,activeDataKey:void 0,activeCoordinate:a.activeCoordinate}))}});var Zg=qn("mouseMove"),rM=bu();rM.startListening({actionCreator:Zg,effect:(e,t)=>{var n=e.payload,a=t.getState(),o=C0(a,a.tooltip.settings.shared),u=G0(a,X0(n));o==="axis"&&(u?.activeIndex!=null?t.dispatch(nC({activeIndex:u.activeIndex,activeDataKey:void 0,activeCoordinate:u.activeCoordinate})):t.dispatch(tC()))}});var NE={accessibilityLayer:!0,barCategoryGap:"10%",barGap:4,barSize:void 0,className:void 0,maxBarSize:void 0,stackOffset:"none",syncId:void 0,syncMethod:"index"},aM=On({name:"rootProps",initialState:NE,reducers:{updateOptions:(e,t)=>{var n;e.accessibilityLayer=t.payload.accessibilityLayer,e.barCategoryGap=t.payload.barCategoryGap,e.barGap=(n=t.payload.barGap)!==null&&n!==void 0?n:NE.barGap,e.barSize=t.payload.barSize,e.maxBarSize=t.payload.maxBarSize,e.stackOffset=t.payload.stackOffset,e.syncId=t.payload.syncId,e.syncMethod=t.payload.syncMethod,e.className=t.payload.className}}}),xH=aM.reducer,{updateOptions:wH}=aM.actions,iM=On({name:"polarOptions",initialState:null,reducers:{updatePolarOptions:(e,t)=>t.payload}}),{updatePolarOptions:KX}=iM.actions,SH=iM.reducer,oM=qn("keyDown"),lM=qn("focus"),K0=bu();K0.startListening({actionCreator:oM,effect:(e,t)=>{var n=t.getState(),a=n.rootProps.accessibilityLayer!==!1;if(a){var{keyboardInteraction:o}=n.tooltip,u=e.payload;if(!(u!=="ArrowRight"&&u!=="ArrowLeft"&&u!=="Enter")){var c=Number(M0(o,Ho(n))),f=aa(n);if(u==="Enter"){var d=af(n,"axis","hover",String(o.index));t.dispatch(qg({active:!o.active,activeIndex:o.index,activeDataKey:o.dataKey,activeCoordinate:d}));return}var h=N9(n),p=h==="left-to-right"?1:-1,g=u==="ArrowRight"?1:-1,y=c+g*p;if(!(f==null||y>=f.length||y<0)){var b=af(n,"axis","hover",String(y));t.dispatch(qg({active:!0,activeIndex:y.toString(),activeDataKey:void 0,activeCoordinate:b}))}}}}});K0.startListening({actionCreator:lM,effect:(e,t)=>{var n=t.getState(),a=n.rootProps.accessibilityLayer!==!1;if(a){var{keyboardInteraction:o}=n.tooltip;if(!o.active&&o.index==null){var u="0",c=af(n,"axis","hover",String(u));t.dispatch(qg({activeDataKey:void 0,active:!0,activeIndex:u,activeCoordinate:c}))}}}});var Ln=qn("externalEvent"),uM=bu();uM.startListening({actionCreator:Ln,effect:(e,t)=>{if(e.payload.handler!=null){var n=t.getState(),a={activeCoordinate:T$(n),activeDataKey:A$(n),activeIndex:pu(n),activeLabel:pC(n),activeTooltipIndex:pu(n),isTooltipActive:j$(n)};e.payload.handler(a,e.payload.reactEvent)}}});var EH=G([qo],e=>e.tooltipItemPayloads),AH=G([EH,Mu,(e,t,n)=>t,(e,t,n)=>n],(e,t,n,a)=>{var o=e.find(f=>f.settings.dataKey===a);if(o!=null){var{positions:u}=o;if(u!=null){var c=t(u,n);return c}}}),sM=qn("touchMove"),cM=bu();cM.startListening({actionCreator:sM,effect:(e,t)=>{var n=e.payload,a=t.getState(),o=C0(a,a.tooltip.settings.shared);if(o==="axis"){var u=G0(a,X0({clientX:n.touches[0].clientX,clientY:n.touches[0].clientY,currentTarget:n.currentTarget}));u?.activeIndex!=null&&t.dispatch(nC({activeIndex:u.activeIndex,activeDataKey:void 0,activeCoordinate:u.activeCoordinate}))}else if(o==="item"){var c,f=n.touches[0],d=document.elementFromPoint(f.clientX,f.clientY);if(!d||!d.getAttribute)return;var h=d.getAttribute(X8),p=(c=d.getAttribute(K8))!==null&&c!==void 0?c:void 0,g=AH(t.getState(),h,p);t.dispatch(q9({activeDataKey:p,activeIndex:h,activeCoordinate:g}))}}});var OH=mO({brush:dI,cartesianAxis:KB,chartData:aU,errorBars:rI,graphicalItems:RB,layout:y8,legend:ON,options:J$,polarAxis:EB,polarOptions:SH,referenceElements:bI,rootProps:xH,tooltip:Y9}),TH=function(t){return HP({reducer:OH,preloadedState:t,middleware:n=>n({serializableCheck:!1}).concat([nM.middleware,rM.middleware,K0.middleware,uM.middleware,cM.middleware]),enhancers:n=>{var a=n;return typeof n=="function"&&(a=n()),a.concat(jO({type:"raf"}))},devTools:Po.devToolsEnabled})};function jH(e){var{preloadedState:t,children:n,reduxStoreName:a}=e,o=Tn(),u=x.useRef(null);if(o)return n;u.current==null&&(u.current=TH(t));var c=_v;return x.createElement(yH,{context:c,store:u.current},n)}function CH(e){var{layout:t,margin:n}=e,a=Kt(),o=Tn();return x.useEffect(()=>{o||(a(m8(t)),a(p8(n)))},[a,o,t,n]),null}function MH(e){var t=Kt();return x.useEffect(()=>{t(wH(e))},[t,e]),null}var kH=["children"];function _H(e,t){if(e==null)return{};var n,a,o=DH(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function DH(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function ff(){return ff=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},ff.apply(null,arguments)}var zH={width:"100%",height:"100%",display:"block"},PH=x.forwardRef((e,t)=>{var n=ZO(),a=QO(),o=JO();if(!Oo(n)||!Oo(a))return null;var{children:u,otherAttributes:c,title:f,desc:d}=e,h,p;return typeof c.tabIndex=="number"?h=c.tabIndex:h=o?0:void 0,typeof c.role=="string"?p=c.role:p=o?"application":void 0,x.createElement($A,ff({},c,{title:f,desc:d,role:p,tabIndex:h,width:n,height:a,style:zH,ref:t}),u)}),NH=e=>{var{children:t}=e,n=ge(Df);if(!n)return null;var{width:a,height:o,y:u,x:c}=n;return x.createElement($A,{width:a,height:o,x:c,y:u},t)},RE=x.forwardRef((e,t)=>{var{children:n}=e,a=_H(e,kH),o=Tn();return o?x.createElement(NH,null,n):x.createElement(PH,ff({ref:t},a),n)});function RH(){var e=Kt(),[t,n]=x.useState(null),a=ge(G8);return x.useEffect(()=>{if(t!=null){var o=t.getBoundingClientRect(),u=o.width/t.offsetWidth;cn(u)&&u!==a&&e(v8(u))}},[t,e,a]),n}function LE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function LH(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?LE(Object(n),!0).forEach(function(a){$H(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):LE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function $H(e,t,n){return(t=UH(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function UH(e){var t=BH(e,"string");return typeof t=="symbol"?t:t+""}function BH(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function wi(){return wi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},wi.apply(null,arguments)}var IH=()=>(hU(),null);function df(e){if(typeof e=="number")return e;if(typeof e=="string"){var t=parseFloat(e);if(!Number.isNaN(t))return t}return 0}var qH=x.forwardRef((e,t)=>{var n,a,o=x.useRef(null),[u,c]=x.useState({containerWidth:df((n=e.style)===null||n===void 0?void 0:n.width),containerHeight:df((a=e.style)===null||a===void 0?void 0:a.height)}),f=x.useCallback((h,p)=>{c(g=>{var y=Math.round(h),b=Math.round(p);return g.containerWidth===y&&g.containerHeight===b?g:{containerWidth:y,containerHeight:b}})},[]),d=x.useCallback(h=>{if(typeof t=="function"&&t(h),h!=null){var{width:p,height:g}=h.getBoundingClientRect();f(p,g);var y=A=>{var{width:E,height:w}=A[0].contentRect;f(E,w)},b=new ResizeObserver(y);b.observe(h),o.current=b}},[t,f]);return x.useEffect(()=>()=>{var h=o.current;h?.disconnect()},[f]),x.createElement(x.Fragment,null,x.createElement(Pf,{width:u.containerWidth,height:u.containerHeight}),x.createElement("div",wi({ref:d},e)))}),HH=x.forwardRef((e,t)=>{var{width:n,height:a}=e,[o,u]=x.useState({containerWidth:df(n),containerHeight:df(a)}),c=x.useCallback((d,h)=>{u(p=>{var g=Math.round(d),y=Math.round(h);return p.containerWidth===g&&p.containerHeight===y?p:{containerWidth:g,containerHeight:y}})},[]),f=x.useCallback(d=>{if(typeof t=="function"&&t(d),d!=null){var{width:h,height:p}=d.getBoundingClientRect();c(h,p)}},[t,c]);return x.createElement(x.Fragment,null,x.createElement(Pf,{width:o.containerWidth,height:o.containerHeight}),x.createElement("div",wi({ref:f},e)))}),YH=x.forwardRef((e,t)=>{var{width:n,height:a}=e;return x.createElement(x.Fragment,null,x.createElement(Pf,{width:n,height:a}),x.createElement("div",wi({ref:t},e)))}),GH=x.forwardRef((e,t)=>{var{width:n,height:a}=e;return Vr(n)||Vr(a)?x.createElement(HH,wi({},e,{ref:t})):x.createElement(YH,wi({},e,{ref:t}))});function XH(e){return e===!0?qH:GH}var KH=x.forwardRef((e,t)=>{var{children:n,className:a,height:o,onClick:u,onContextMenu:c,onDoubleClick:f,onMouseDown:d,onMouseEnter:h,onMouseLeave:p,onMouseMove:g,onMouseUp:y,onTouchEnd:b,onTouchMove:A,onTouchStart:E,style:w,width:j,responsive:M,dispatchTouchEvents:k=!0}=e,N=x.useRef(null),D=Kt(),[$,Y]=x.useState(null),[F,W]=x.useState(null),le=RH(),te=$v(),ae=te?.width>0?te.width:j,se=te?.height>0?te.height:o,me=x.useCallback(ee=>{le(ee),typeof t=="function"&&t(ee),Y(ee),W(ee),ee!=null&&(N.current=ee)},[le,t,Y,W]),ve=x.useCallback(ee=>{D(tM(ee)),D(Ln({handler:u,reactEvent:ee}))},[D,u]),L=x.useCallback(ee=>{D(Zg(ee)),D(Ln({handler:h,reactEvent:ee}))},[D,h]),X=x.useCallback(ee=>{D(tC()),D(Ln({handler:p,reactEvent:ee}))},[D,p]),oe=x.useCallback(ee=>{D(Zg(ee)),D(Ln({handler:g,reactEvent:ee}))},[D,g]),ue=x.useCallback(()=>{D(lM())},[D]),Ae=x.useCallback(ee=>{D(oM(ee.key))},[D]),Ne=x.useCallback(ee=>{D(Ln({handler:c,reactEvent:ee}))},[D,c]),Ce=x.useCallback(ee=>{D(Ln({handler:f,reactEvent:ee}))},[D,f]),Te=x.useCallback(ee=>{D(Ln({handler:d,reactEvent:ee}))},[D,d]),Ge=x.useCallback(ee=>{D(Ln({handler:y,reactEvent:ee}))},[D,y]),Ie=x.useCallback(ee=>{D(Ln({handler:E,reactEvent:ee}))},[D,E]),qt=x.useCallback(ee=>{k&&D(sM(ee)),D(Ln({handler:A,reactEvent:ee}))},[D,k,A]),Vt=x.useCallback(ee=>{D(Ln({handler:b,reactEvent:ee}))},[D,b]),Ft=XH(M);return x.createElement(xC.Provider,{value:$},x.createElement(tz.Provider,{value:F},x.createElement(Ft,{width:ae??w?.width,height:se??w?.height,className:nt("recharts-wrapper",a),style:LH({position:"relative",cursor:"default",width:ae,height:se},w),onClick:ve,onContextMenu:Ne,onDoubleClick:Ce,onFocus:ue,onKeyDown:Ae,onMouseDown:Te,onMouseEnter:L,onMouseLeave:X,onMouseMove:oe,onMouseUp:Ge,onTouchEnd:Vt,onTouchMove:qt,onTouchStart:Ie,ref:me},x.createElement(IH,null),n)))}),VH=["width","height","responsive","children","className","style","compact","title","desc"];function FH(e,t){if(e==null)return{};var n,a,o=ZH(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function ZH(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var QH=x.forwardRef((e,t)=>{var{width:n,height:a,responsive:o,children:u,className:c,style:f,compact:d,title:h,desc:p}=e,g=FH(e,VH),y=gr(g);return d?x.createElement(x.Fragment,null,x.createElement(Pf,{width:n,height:a}),x.createElement(RE,{otherAttributes:y,title:h,desc:p},u)):x.createElement(KH,{className:c,style:f,width:n,height:a,responsive:o,onClick:e.onClick,onMouseLeave:e.onMouseLeave,onMouseEnter:e.onMouseEnter,onMouseMove:e.onMouseMove,onMouseDown:e.onMouseDown,onMouseUp:e.onMouseUp,onContextMenu:e.onContextMenu,onDoubleClick:e.onDoubleClick,onTouchStart:e.onTouchStart,onTouchMove:e.onTouchMove,onTouchEnd:e.onTouchEnd},x.createElement(RE,{otherAttributes:y,title:h,desc:p,ref:t},x.createElement(wI,null,u)))});function Qg(){return Qg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Qg.apply(null,arguments)}var WH={top:5,right:5,bottom:5,left:5},JH={accessibilityLayer:!0,layout:"horizontal",stackOffset:"none",barCategoryGap:"10%",barGap:4,margin:WH,reverseStackOrder:!1,syncMethod:"index",responsive:!1},eY=x.forwardRef(function(t,n){var a,o=Yn(t.categoricalChartProps,JH),{chartName:u,defaultTooltipEventType:c,validateTooltipEventTypes:f,tooltipPayloadSearcher:d,categoricalChartProps:h}=t,p={chartName:u,defaultTooltipEventType:c,validateTooltipEventTypes:f,tooltipPayloadSearcher:d,eventEmitter:void 0};return x.createElement(jH,{preloadedState:{options:p},reduxStoreName:(a=h.id)!==null&&a!==void 0?a:u},x.createElement(fI,{chartData:h.data}),x.createElement(CH,{layout:o.layout,margin:o.margin}),x.createElement(MH,{accessibilityLayer:o.accessibilityLayer,barCategoryGap:o.barCategoryGap,maxBarSize:o.maxBarSize,stackOffset:o.stackOffset,barGap:o.barGap,barSize:o.barSize,syncId:o.syncId,syncMethod:o.syncMethod,className:o.className}),x.createElement(QH,Qg({},o,{ref:n})))}),tY=["axis"],nY=x.forwardRef((e,t)=>x.createElement(eY,{chartName:"LineChart",defaultTooltipEventType:"axis",validateTooltipEventTypes:tY,tooltipPayloadSearcher:Q$,categoricalChartProps:e,ref:t}));const $E=T.div`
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
`,rY=T.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
`,aY=T.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`,iY=T.div`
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
`,oY=e=>{const{active:t,payload:n}=e;if(!t||!n||!n.length)return null;const a=n[0].payload;return S.jsxs(aY,{children:[S.jsxs(iY,{children:["Session ",a.sessionNumber]}),S.jsxs(Wm,{children:["Date: ",S.jsx(Jm,{children:a.date})]}),S.jsxs(Wm,{children:["Average:"," ",S.jsx(Jm,{children:a.averagePerArrow.toFixed(2)})]}),S.jsxs(Wm,{children:["Score: ",S.jsx(Jm,{children:a.totalScore})," (",a.arrowCount," arrows)"]})]})},lY=({sessions:e,onSessionClick:t})=>{const n=e.map((o,u)=>({sessionNumber:u+1,averagePerArrow:o.average,sessionId:o.id,date:new Date(o.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric"}),totalScore:o.totalScore,arrowCount:o.arrowCount})).reverse(),a=o=>{t&&t(o.sessionId)};return e.length===0?S.jsxs($E,{children:[S.jsx(UE,{children:"Session Consistency"}),S.jsx(rY,{children:"No session data available. Start recording sessions to see your consistency trends!"})]}):S.jsxs($E,{children:[S.jsx(UE,{children:"Session Consistency"}),S.jsx(xN,{width:"100%",height:300,children:S.jsxs(nY,{data:n,margin:{top:5,right:20,left:0,bottom:5},children:[S.jsx(GC,{strokeDasharray:"3 3",stroke:"#e5e7eb"}),S.jsx(JC,{dataKey:"sessionNumber",label:{value:"Session Number",position:"insideBottom",offset:-5,style:{fontSize:12,fill:"#6b7280"}},tick:{fontSize:12,fill:"#6b7280"},stroke:"#9ca3af"}),S.jsx(eM,{label:{value:"Average Per Arrow",angle:-90,position:"insideLeft",style:{fontSize:12,fill:"#6b7280"}},tick:{fontSize:12,fill:"#6b7280"},stroke:"#9ca3af",domain:[0,10]}),S.jsx(wU,{content:S.jsx(oY,{}),cursor:{stroke:"#3b82f6",strokeWidth:2}}),S.jsx(WC,{type:"monotone",dataKey:"averagePerArrow",stroke:"#3b82f6",strokeWidth:2,dot:{fill:"#3b82f6",r:4,cursor:t?"pointer":"default"},activeDot:{r:6,fill:"#2563eb",cursor:t?"pointer":"default",onClick:o=>{t&&o&&typeof o=="object"&&a(o)}}})]})})]})},uY=T.div`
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
`,sY=T.svg`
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
`,cY=T.circle`
  stroke: ${e=>e.$isMiss?"#9ca3af":e.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${e=>e.$isMiss?"#6b7280":e.$isX?"#ff0000":"#ff6b6b"};
  opacity: ${e=>e.$isMiss?.7:.9};
`,fY=T.text`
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
`,dY=T.circle`
  fill: none;
  stroke: ${wo.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`,Wg=({size:e,arrows:t,width:n=300,height:a=300,showNumbers:o=!0,showArrowScores:u=!0,expansionFactor:c=1.5,centroid:f=null,"data-testid":d})=>{const h=tu[e],p=n*c,g=a*c,y=p/2,b=g/2,A=n/h.totalDiameter,E=[...h.rings].sort((w,j)=>j.outerRadius-w.outerRadius);return S.jsx(uY,{"data-testid":d,children:S.jsxs(sY,{width:p,height:g,viewBox:`0 0 ${p} ${g}`,children:[S.jsx("circle",{cx:y,cy:b,r:h.totalDiameter/2*A,fill:"#ffffff"}),E.map(w=>S.jsx("g",{children:S.jsx("circle",{cx:y,cy:b,r:w.outerRadius*A,fill:w.color,stroke:wo.RING_LINE,strokeWidth:w.ring%2===1?2:1})},w.ring)),S.jsx(dY,{cx:y,cy:b,r:h.xRingRadius*A}),o&&h.rings.map(w=>{const j=(w.innerRadius+w.outerRadius)/2*A,M=w.color===wo.WHITE?"#000000":"#ffffff",k=14;return S.jsxs("g",{children:[S.jsx(Wl,{x:y,y:b-j,fontSize:k,fill:M,children:w.score}),S.jsx(Wl,{x:y,y:b+j,fontSize:k,fill:M,children:w.score}),S.jsx(Wl,{x:y-j,y:b,fontSize:k,fill:M,children:w.score}),S.jsx(Wl,{x:y+j,y:b,fontSize:k,fill:M,children:w.score})]},`text-${w.ring}`)}),S.jsx(Wl,{x:y,y:b,fontSize:12,fill:"#000000",fontWeight:"bold",children:"X"}),t.map(w=>{const j=ng(w.x,w.y,n,a,e),M=j.x+(p-n)/2,k=j.y+(g-a)/2;return S.jsxs("g",{"data-arrow":"true",children:[S.jsx(cY,{cx:M,cy:k,r:6,$isX:w.isX,$isMiss:w.isMiss,"data-arrow":"true"}),u&&S.jsx(fY,{x:M,y:k,$isMiss:w.isMiss,children:w.isMiss?"M":w.isX?"X":w.score})]},w.id)}),f&&(()=>{const w=ng(f.x,f.y,n,a,e),j=w.x+(p-n)/2,M=w.y+(g-a)/2;return S.jsxs("g",{"data-testid":"group-centre-marker",pointerEvents:"none",opacity:.75,children:[S.jsx("line",{x1:j-12,y1:M,x2:j+12,y2:M,stroke:"#111827",strokeWidth:2}),S.jsx("line",{x1:j,y1:M-12,x2:j,y2:M+12,stroke:"#111827",strokeWidth:2}),S.jsx("circle",{cx:j,cy:M,r:5,fill:"none",stroke:"#ffffff",strokeWidth:2})]})})()]})})},BE=T.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,hc=T.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #3b82f6;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
`,pc=T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`,mc=T.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 4px;
`,gc=T.span`
  cursor: help;
  color: #9ca3af;
  font-size: 14px;
`,vc=T.div`
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
`,yc=T.span`
  font-size: 16px;
  font-weight: 600;
  color: #6b7280;
  margin-left: 4px;
`,hY=T.div`
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-transform: capitalize;
  background: ${e=>{switch(e.$assessment){case"excellent":return"#d1fae5";case"good":return"#dbeafe";case"fair":return"#fef3c7";case"needs-work":return"#fee2e2";default:return"#f3f4f6"}}};
  color: ${e=>{switch(e.$assessment){case"excellent":return"#065f46";case"good":return"#1e40af";case"fair":return"#92400e";case"needs-work":return"#991b1b";default:return"#374151"}}};
`,pY=T.div`
  margin-top: 4px;
`,mY=T.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`,gY=T.div`
  font-size: 13px;
  color: #6b7280;
  text-align: center;
`,vY=T.div`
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
`,bc=T.div`
  position: relative;
`,yY=({metrics:e})=>{const[t,n]=x.useState(null),a=c=>f=>{const d=f.currentTarget.getBoundingClientRect();n({text:c,x:d.left+d.width/2,y:d.top-10})},o=()=>{n(null)};if(!e)return S.jsx(BE,{children:S.jsxs(mY,{children:["Select a session to view grouping analysis.",S.jsx("br",{}),"Requires at least 3 arrows to calculate grouping metrics."]})});const u=c=>c.toFixed(2);return S.jsxs(BE,{children:[S.jsx(bc,{children:S.jsxs(hc,{children:[S.jsx(pc,{children:S.jsxs(mc,{children:["Mean Radius (MR)",S.jsx(gc,{onMouseEnter:a("Average distance of all arrows from the group center"),onMouseLeave:o,children:"ⓘ"})]})}),S.jsxs(vc,{children:[u(e.meanRadius),S.jsx(yc,{children:"cm"})]})]})}),S.jsx(bc,{children:S.jsxs(hc,{children:[S.jsx(pc,{children:S.jsxs(mc,{children:["CEP",S.jsx(gc,{onMouseEnter:a("Circular Error Probable: radius containing 50% of arrows (≈ 0.94 × MR)"),onMouseLeave:o,children:"ⓘ"})]})}),S.jsxs(vc,{children:[u(e.cep),S.jsx(yc,{children:"cm"})]})]})}),S.jsx(bc,{children:S.jsxs(hc,{children:[S.jsx(pc,{children:S.jsxs(mc,{children:["Radial SD",S.jsx(gc,{onMouseEnter:a("Standard deviation of arrow distances from center"),onMouseLeave:o,children:"ⓘ"})]})}),S.jsxs(vc,{children:[u(e.radialStdDev),S.jsx(yc,{children:"cm"})]})]})}),S.jsx(bc,{children:S.jsxs(hc,{children:[S.jsx(pc,{children:S.jsxs(mc,{children:["Extreme Spread",S.jsx(gc,{onMouseEnter:a("Maximum distance between any two arrows in the group"),onMouseLeave:o,children:"ⓘ"})]})}),S.jsxs(vc,{children:[u(e.extremeSpread),S.jsx(yc,{children:"cm"})]})]})}),e.missCount?S.jsxs(gY,{"data-testid":"grouping-miss-count",children:[e.missCount," ",e.missCount===1?"miss":"misses"," not included in these metrics"]}):null,S.jsx(pY,{children:S.jsx(hY,{$assessment:e.assessment,children:e.assessment.replace("-"," ")})}),t&&S.jsx(vY,{style:{left:t.x,top:t.y,transform:"translateX(-50%) translateY(-100%)"},children:t.text})]})},fM=6,bY=3,xY=.01,wY=new Set(["recurve","compound"]);function SY(e){return e.every(t=>t===void 0||wY.has(t))}function EY(e,t){return e/2*(Math.pow(t,-2/e)-1)}function AY(e){const{x:t,y:n}=e.centroid,a=Math.hypot(t,n),o=OY(t,n),{vertical:u,horizontal:c}=TY(a,o),f=e.arrowCount,d=(Pk[e.targetSize]??40)/20,h=f>=fM,p=e.radialStdDev>0?(f-1)*a*a/(e.radialStdDev*e.radialStdDev):a>0?1/0:0,g=f>=2&&p>EY(2*(f-1),xY)&&a>=d/4,y=h&&g,b=[u,c].filter(Boolean).join("-"),A=[u==="high"?"up":u==="low"?"down":null,c].filter(Boolean),E=[u==="high"?"down":u==="low"?"up":null,c==="left"?"right":c==="right"?"left":null].filter(Boolean),w=e.sighted??!0;return{dx:t,dy:n,distance:a,clock:o,vertical:u,horizontal:c,meaningful:y,reason:h?g?null:"centred":"too-few-arrows",description:y?`Group is ${a.toFixed(1)} cm ${b} (${o} o'clock)`:null,hint:y?w?`Move sight ${A.join(" and ")}`:`Aim ${E.join(" and ")}`:null}}function OY(e,t){if(e===0&&t===0)return 12;const n=Math.atan2(e,-t),a=Math.round((n+2*Math.PI)%(2*Math.PI)/(Math.PI/6));return a===0?12:a}function TY(e,t){if(e===0)return{vertical:null,horizontal:null};const n=t===3||t===9?null:t>=4&&t<=8?"low":"high",a=t===12||t===6?null:t<6?"right":"left";return{vertical:n,horizontal:a}}const jY=T.div`
  margin-top: 16px;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
`,CY=T.div`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 8px;
`,IE=T.div`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
`,MY=T.div`
  margin-top: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #1d4ed8;
`,eg=T.div`
  margin-top: 8px;
  font-size: 13px;
  color: #6b7280;
`,kY=({group:e,sighted:t})=>{const n=AY({...e,sighted:t}),a=e.missCount>0?S.jsxs(eg,{"data-testid":"group-offset-misses",children:[e.missCount," ",e.missCount===1?"miss is":"misses are"," not included: the true offset may be larger."]}):null;return S.jsxs(jY,{"data-testid":"group-offset-card",children:[S.jsxs(CY,{children:["Group centre (",e.targetSize," at ",e.distance,")"]}),n.meaningful?S.jsxs(S.Fragment,{children:[S.jsx(IE,{"data-testid":"group-offset",children:n.description}),S.jsx(MY,{"data-testid":"sight-hint",children:n.hint}),S.jsxs(eg,{children:[t?"Move the sight toward the group.":"No sight on this bow: move your point of aim away from the group."," ","Check with another end before a big change; ends shot before and after a change in this session are averaged together."]}),a]}):S.jsxs(S.Fragment,{children:[S.jsxs(IE,{"data-testid":"group-offset",children:[n.distance.toFixed(1)," cm from the X (",n.clock," ","o'clock)"]}),S.jsx(eg,{"data-testid":"sight-hint-unavailable",children:n.reason==="too-few-arrows"?`${t?"A sight":"An aiming"} hint needs at least ${fM} arrows on this face and distance.`:`Not clearly off centre for a group this scattered: no ${t?"sight":"aim"} change needed yet.`}),a]})]})};function xc(e){return`${e.distance}|${e.targetSize}`}const qE=T.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,HE=T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`,YE=T.div`
  margin-bottom: 20px;
`,GE=T.select`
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
`,_Y=T.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`,DY=T.div`
  display: flex;
  flex-direction: column;
`,zY=T.div`
  display: flex;
  flex-direction: column;
`,PY=T.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`,NY=T.div`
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
`,RY=({data:e})=>{const[t,n]=x.useState(""),[a,o]=x.useState(""),u=e.sessions.filter(E=>{const w=e.groupingMetrics[E.id];return w&&w.arrowCount>=3});Xr.useEffect(()=>{u.length>0&&!t&&n(u[0].id)},[u,t]);const c=u.find(E=>E.id===t),d=(c?e.groupingMetrics[c.id]:void 0)?.groups??[],h=d.find(E=>xc(E)===a)??d[0]??null,p=h?(c?.ends??[]).filter(E=>E.arrows.length>0&&(E.targetSize??"40cm")===h.targetSize&&(E.distance?.label??"unknown")===h.distance):[],g=p.flatMap(E=>E.arrows).filter(E=>!E.isMiss&&E.score>0),y=SY(p.map(E=>E.bowType)),b=!!h&&h.arrowCount>=bY,A=h?.targetSize??"40cm";return u.length===0?S.jsxs(qE,{children:[S.jsx(HE,{children:"Grouping Analysis"}),S.jsxs(PY,{children:["No sessions with sufficient data for grouping analysis.",S.jsx("br",{}),"Grouping metrics require at least 3 arrows per session."]})]}):S.jsxs(qE,{children:[S.jsx(HE,{children:"Grouping Analysis"}),S.jsx(YE,{children:S.jsx(GE,{value:t,onChange:E=>{n(E.target.value),o("")},children:u.map((E,w)=>{const j=new Date(E.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});return S.jsxs("option",{value:E.id,children:["Session ",u.length-w,": ",j," (",E.arrowCount," arrows, ",E.totalScore," points)"]},E.id)})})}),d.length>1&&S.jsx(YE,{children:S.jsx(GE,{"aria-label":"Face and distance","data-testid":"grouping-face-select",value:h?xc(h):"",onChange:E=>o(E.target.value),children:d.map(E=>S.jsxs("option",{value:xc(E),children:[E.targetSize," at ",E.distance," (",E.arrowCount," ","arrows)"]},xc(E)))})}),S.jsxs(_Y,{children:[S.jsx(DY,{children:S.jsx(NY,{children:c&&S.jsx(Wg,{size:A,arrows:g,width:400,height:400,showNumbers:!1,showArrowScores:!0,centroid:b&&h?h.centroid:null})})}),S.jsxs(zY,{children:[S.jsx(yY,{metrics:h&&h.arrowCount>=3?h:null}),b&&h&&S.jsx(kY,{group:h,sighted:y})]})]})]})},LY=T.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,$Y=T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`,UY=T.div`
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`,tg=T.h4`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin: 0 0 8px 0;
`,BY=T.div`
  display: grid;
  grid-template-columns: 28px 1fr 72px;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #374151;
  margin-bottom: 4px;
`,IY=T.div`
  background: #f3f4f6;
  border-radius: 4px;
  height: 14px;
  overflow: hidden;
`,qY=T.div`
  width: ${e=>e.$width}%;
  height: 100%;
  background: ${e=>e.$color};
`,HY=T.span`
  text-align: right;
  font-variant-numeric: tabular-nums;
`,YY=T.table`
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
`,XE=T.p`
  font-size: 12px;
  color: #6b7280;
  margin: 8px 0 0 0;
`,GY=T.p`
  font-size: 14px;
  color: #374151;
  margin: 0 0 12px 0;
`,XY={X:"#eab308",10:"#facc15",9:"#fde047",8:"#ef4444",7:"#f87171",6:"#3b82f6",5:"#60a5fa",4:"#1f2937",3:"#4b5563",2:"#d1d5db",1:"#e5e7eb",M:"#9ca3af"};function KY(e){const t=e%100>=11&&e%100<=13?"th":{1:"st",2:"nd",3:"rd"}[e%10]??"th";return`${e}${t}`}const VY=({breakdown:e})=>{if(!e||e.arrowCount===0)return null;const t=e.byPosition.some(a=>a.arrowCount!==e.byPosition[0].arrowCount),n=Math.max(...e.zones.map(a=>a.count),1);return S.jsxs(LY,{"data-testid":"score-breakdown",children:[S.jsx($Y,{children:"Score Breakdown"}),S.jsxs(UY,{children:[S.jsxs("div",{children:[S.jsxs(tg,{children:["Rings hit (",e.arrowCount," arrows)"]}),e.zones.map(a=>S.jsxs(BY,{"data-testid":`zone-row-${a.zone}`,children:[S.jsx("span",{children:a.zone}),S.jsx(IY,{children:S.jsx(qY,{$width:a.count/n*100,$color:XY[a.zone]??"#9ca3af"})}),S.jsxs(HY,{"data-testid":`zone-count-${a.zone}`,children:[a.count," · ",a.percent.toFixed(0),"%"]})]},a.zone))]}),S.jsxs("div",{children:[S.jsx(tg,{children:"Misses"}),S.jsxs(GY,{"data-testid":"breakdown-miss-rate",children:[e.missCount," of ",e.arrowCount," arrows (",e.missRate.toFixed(1),"%)"]}),S.jsx(tg,{children:"Average by arrow in the end"}),S.jsxs(YY,{"data-testid":"position-table",children:[S.jsx("thead",{children:S.jsxs("tr",{children:[S.jsx("th",{children:"Arrow"}),S.jsx("th",{children:"Average"}),S.jsx("th",{children:"n"})]})}),S.jsx("tbody",{children:e.byPosition.map(a=>S.jsxs("tr",{"data-testid":`position-row-${a.position}`,children:[S.jsx("td",{children:KY(a.position)}),S.jsx("td",{children:a.average.toFixed(2)}),S.jsx("td",{children:a.arrowCount})]},a.position))})]}),S.jsx(XE,{children:"Small samples vary a lot: compare positions only when n is large."}),t&&S.jsx(XE,{"data-testid":"position-mixed-ends",children:"Ends of different sizes: later positions come only from the longer ends, so compare them with care."})]})]})]})},FY=T.div`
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
`,ZY=T.div`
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
`,QY=T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 2px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,WY=T.h2`
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`,JY=T.button`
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
`,eG=T.div`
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
`,tG=T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 80px 20px;
  color: #6b7280;
  font-size: 16px;
`,nG=T.div`
  padding: 40px 20px;
  text-align: center;
`,rG=T.h3`
  font-size: 18px;
  font-weight: 600;
  color: #ef4444;
  margin: 0 0 12px 0;
`,aG=T.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`,iG=T.button`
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
`,oG=({isOpen:e,onClose:t})=>{const{data:n,loading:a,error:o,filters:u,setFilters:c,refetch:f}=ND(void 0,e);x.useEffect(()=>{const h=p=>{p.key==="Escape"&&e&&t()};return e&&(document.addEventListener("keydown",h),document.body.style.overflow="hidden"),()=>{document.removeEventListener("keydown",h),document.body.style.overflow="unset"}},[e,t]);const d=h=>{h.target===h.currentTarget&&t()};return e?S.jsx(FY,{$isOpen:e,onClick:d,children:S.jsxs(ZY,{children:[S.jsxs(QY,{children:[S.jsx(WY,{children:"Performance Metrics"}),S.jsx(JY,{onClick:t,"aria-label":"Close modal",children:"×"})]}),S.jsxs(eG,{children:[S.jsx(HD,{filters:u,onFiltersChange:c}),a&&S.jsx(tG,{children:"Loading metrics..."}),o&&S.jsxs(nG,{children:[S.jsx(rG,{children:"Error Loading Metrics"}),S.jsx(aG,{children:o}),S.jsx(iG,{onClick:f,children:"Retry"})]}),!a&&!o&&n&&S.jsxs(S.Fragment,{children:[S.jsx(GD,{summary:n.summary}),S.jsx(lY,{sessions:n.sessions}),S.jsx(VY,{breakdown:n.breakdown}),S.jsx(RY,{data:n})]})]})]})}):null},lG=T.button`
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
`,KE=()=>{const[e,t]=x.useState(!1),n=x.useRef(null),a=()=>{t(!0)},o=()=>{t(!1)};return S.jsxs(S.Fragment,{children:[S.jsx(lG,{ref:n,onClick:a,"aria-label":"View Performance Metrics",title:"View Performance Metrics","data-testid":"metrics-button",children:"📊"}),S.jsx(oG,{isOpen:e,onClose:o})]})};class uG{constructor(){ln(this,"listeners",new Set);ln(this,"_isOnline",nv);ln(this,"handleOnline",()=>{this._isOnline=!0,this.notifyListeners(!0)});ln(this,"handleOffline",()=>{this._isOnline=!1,this.notifyListeners(!1)})}async verifyConnectivity(){}get isOnline(){return this._isOnline}addListener(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}notifyListeners(t){this.listeners.forEach(n=>{try{n(t)}catch{}})}async checkConnectivity(){return await this.verifyConnectivity(),this._isOnline}destroy(){window.removeEventListener("online",this.handleOnline),window.removeEventListener("offline",this.handleOffline),this.listeners.clear()}}const Na=new uG;function sG(){const[e,t]=Xr.useState(Na.isOnline);return Xr.useEffect(()=>Na.addListener(t),[]),e}function Wn(){return Na.isOnline}function cG(e,t){return t?e.sessionToken&&e.sessionToken!==t?{action:"drop",reason:"token-mismatch"}:!e.sessionToken&&e.type!=="upload-picture"?{action:"drop",reason:"no-item-token"}:{action:"replay",token:e.sessionToken??t}:{action:"defer"}}function fG(e){return{"Content-Type":"application/json","X-Session-Token":e}}const VE=5,dG=1e3,hG=6e4;class pG{constructor(){ln(this,"listeners",new Set);ln(this,"isSyncing",!1);ln(this,"pendingCount",0);ln(this,"lastSyncTime");ln(this,"lastError");ln(this,"syncIntervalId");ln(this,"handleNetworkChange",t=>{t&&!this.isSyncing&&setTimeout(()=>this.syncAll(),1e3)});Na.addListener(this.handleNetworkChange),this.updatePendingCount(),this.syncIntervalId=window.setInterval(()=>{Na.isOnline&&!this.isSyncing&&this.syncAll()},3e4)}async updatePendingCount(){try{const t=await cp();this.pendingCount=t.length,this.notifyListeners()}catch{}}getStatus(){return{isSyncing:this.isSyncing,pendingCount:this.pendingCount,lastSyncTime:this.lastSyncTime,lastError:this.lastError}}addListener(t){return this.listeners.add(t),t(this.getStatus()),()=>{this.listeners.delete(t)}}notifyListeners(){const t=this.getStatus();this.listeners.forEach(n=>{try{n(t)}catch{}})}async syncAll(){if(!this.isSyncing&&Na.isOnline){this.isSyncing=!0,this.lastError=void 0,this.notifyListeners();try{const t=await cp();if(t.length===0)return;const n=t.sort((a,o)=>a.timestamp-o.timestamp);for(const a of n)await this.syncItem(a);this.lastSyncTime=Date.now()}catch(t){this.lastError=t instanceof Error?t.message:"Unknown error"}finally{this.isSyncing=!1,await this.updatePendingCount()}}}async syncItem(t){const n=Nk(t);try{const a=await za(),o=cG(n,a);if(o.action==="defer")return;if(o.action==="drop"){await Ul(n.id);return}if(n.type==="upload-picture")await this.syncPictureUpload(n,o.token);else{const u=await fetch(n.endpoint,{method:n.method,headers:fG(o.token),body:JSON.stringify(n.data)});if(!u.ok){if(u.status===401||u.status===403){const c=await u.json().catch(()=>({}));if(c.code!=="ORIGIN_NOT_ALLOWED"&&(c.code==="SESSION_NOT_FOUND"||c.error?.includes("expired")||c.error?.includes("invalid"))){await Ul(n.id);return}}throw new Error(`HTTP ${u.status}: ${u.statusText}`)}await Ul(n.id)}}catch(a){if(n.retryCount+=1,n.lastError=a instanceof Error?a.message:"Unknown error",n.retryCount>=VE)await R1(n);else{const o=Math.min(dG*Math.pow(2,n.retryCount),hG);await R1(n),await new Promise(u=>setTimeout(u,o))}}}async syncPictureUpload(t,n){try{const a=t.data,{pictureId:o,sessionId:u,endId:c}=a,f=await Rk(o);if(!f)throw new Error(`Picture ${o} not found in offline storage`);if(!f.blob)throw new Error(`Picture ${o} has no blob data`);const d=new FormData,h=new File([f.blob],`picture_${o}.jpg`,{type:f.mimeType});d.append("endPicture",h);const p=await fetch(t.endpoint,{method:"POST",headers:{"X-Session-Token":n},body:d});if(!p.ok){const y=await p.text();throw new Error(`HTTP ${p.status}: ${p.statusText} - ${y}`)}const g=await p.json();await Lk(o),await Ul(t.id)}catch(a){throw a}}async triggerSync(){return this.syncAll()}async clearFailedSyncs(){const t=await cp();for(const n of t)n.retryCount>=VE&&await Ul(n.id);await this.updatePendingCount()}destroy(){this.syncIntervalId&&clearInterval(this.syncIntervalId),this.listeners.clear()}}const hf=new pG;function mG(){const[e,t]=Xr.useState(hf.getStatus());return Xr.useEffect(()=>hf.addListener(t),[]),e}function gG(){return hf.triggerSync()}function vG(e,t){return e.score!==t.score||e.isX!==t.isX}function yG(e,t,n){const a=e.totalScore-t.score+n.score;return{...e,totalScore:a,xCount:e.xCount-(t.isX?1:0)+(n.isX?1:0),tenCount:e.tenCount-(t.score===10?1:0)+(n.score===10?1:0),average:e.arrowCount>0?a/e.arrowCount:0}}function bG(e,t,n){let a=!1;const o=e.ends.map(f=>{if(!f.arrows.some(h=>h.id===t&&vG(h,n)))return f;a=!0;const d=f.arrows.map(h=>h.id===t?{...h,score:n.score,isX:n.isX,isMiss:n.score===0}:h);return{...f,arrows:d,endTotal:d.reduce((h,p)=>h+p.score,0)}});if(!a)return e;const u=o.flatMap(f=>f.arrows),c=o.reduce((f,d)=>f+d.endTotal,0);return{...e,ends:o,totalScore:c,arrowCount:u.length,xCount:u.filter(f=>f.isX).length,tenCount:u.filter(f=>f.score===10).length,average:u.length>0?c/u.length:0}}const Jn=e=>e.startsWith("offline_");function FE(e,t,n){const a=e.ends.map(f=>t.includes(f.id)&&f.arrows.some(d=>d.id===n.id)?{...f,arrows:f.arrows.filter(d=>d.id!==n.id),endTotal:f.endTotal-n.score}:f),o=a.flatMap(f=>f.arrows),u=a.reduce((f,d)=>f+d.endTotal,0),c=o.length;return{...e,ends:a,totalScore:u,arrowCount:c,xCount:o.filter(f=>f.isX).length,tenCount:o.filter(f=>f.score===10).length,average:c>0?u/c:0}}function xG(e){const{targetSize:t,distance:n}=e,[a,o]=x.useState(null),[u,c]=x.useState(!0),f=x.useMemo(()=>a&&a.ends[a.ends.length-1]||null,[a]),d=a?.isComplete||!1,h=!!(f&&!u),p=f?f.arrows.length>0:!1,g=x.useRef(null);x.useLayoutEffect(()=>{g.current=a},[a]);const y=x.useRef(!1),[b,A]=x.useState(!1),E=x.useRef(!1),w=x.useRef(null),j=x.useRef(new Map),M=x.useRef(new Map),k=x.useRef(Promise.resolve()),N=x.useRef(Promise.resolve()),D=x.useRef(new Map),$=x.useRef(Promise.resolve()),Y=x.useRef(new Set),F=x.useCallback(z=>j.current.get(z)??z,[]),W=x.useCallback(z=>{const Q=k.current.then(z);return k.current=Q.catch(()=>{}),Q},[]),le=x.useCallback((z,Q,H)=>{const K=z.map(F);if(K.every(ie=>!Jn(ie)))return H(K);const ne=K.map(ie=>Jn(ie)?M.current.get(ie):Promise.resolve(ie));if(ne.some(ie=>!ie))return null;const re=N.current.then(async()=>{const ie=await Promise.all(ne);return ie.some(Oe=>!Oe)?null:H(ie)});return N.current=re.catch(()=>{}),re},[F]),te=x.useCallback(async(z,Q,H)=>{const K=await Is(z);for(const ne of K)await L1({...ne,endId:Q,sessionId:H??ne.sessionId})},[]),ae=x.useCallback(async z=>{const Q=(await qs(z)).sort((H,K)=>H.endNumber-K.endNumber);return Promise.all(Q.map(async H=>({end:H,arrows:(await Is(H.id)).filter(K=>!K.isSynced&&!D.current.has(K.id)).sort((K,ne)=>K.timestamp-ne.timestamp)})))},[]),se=x.useCallback(async z=>{const Q=await Qn(z);return Q?(await ae(z)).some(({arrows:K})=>K.length>0)?(Q.isSynced&&await fr({...Q,isSynced:!1}),!1):(Q.isSynced||await fr({...Q,isSynced:!0}),!0):!1},[ae]),me=x.useCallback(async(z,Q)=>{if(!Q)return;const H=await Qn(z);H&&H.backendStartTime!==Q&&await fr({...H,backendStartTime:Q})},[]),ve=x.useCallback(async(z,Q,{markSynced:H,backendStartTime:K})=>{const ne=Q.get(z.sessionId);await W(async()=>{try{await $1(z.sessionId,ne),await me(ne,K);for(const[re,ie]of Q)re!==z.sessionId&&(await Hs(re,ie),await te(re,ie,ne));H&&await se(ne),await Ys(Q)}catch{}Q.forEach((re,ie)=>j.current.set(ie,re))}),o(re=>!re||re.id!==z.sessionId?re:{...re,id:ne,ends:re.ends.map(ie=>Q.has(ie.id)?{...ie,id:Q.get(ie.id)}:ie)})},[W,te,se,me]),L=x.useCallback(async(z,Q)=>{const H=Q?{score:Q.score,isX:Q.isX}:void 0,K=await $k(z,Q?.id??void 0,H);if(!K||!H)return;const ne=await Qn(K.sessionId);ne&&await fr(yG(ne,K,H)),o(re=>re&&bG(re,z,H))},[]),X=x.useCallback(async(z,Q)=>{let H=()=>{};const K=await W(async()=>{const re=await U1(z);return!re||re.isSynced?null:(D.current.set(z,new Promise(ie=>{H=ie})),re)});if(!K)return!1;let ne=null;try{const re=await fp.addArrow(Q,{x:K.x,y:K.y,score:K.score,isX:K.isX,isMiss:K.score===0,timestamp:K.timestamp,...K.targetSize?{targetSize:K.targetSize}:{}});return ne=re?.id??null,await W(()=>L(z,re)),!0}finally{D.current.delete(z),H(ne)}},[W,L]),oe=x.useCallback(async z=>{const Q=z.id,H=await ae(Q);let K=0;const ne=H.some(({end:ie,arrows:Oe})=>Oe.length>0&&!Jn(F(ie.id)));let re=null;if(ne)try{const ie=await er.getSession(Q);re=new Map(ie.ends.map(Oe=>[Oe.id,[...Oe.arrows]]))}catch(ie){return ie instanceof Uk&&ie.status===404?(await W(async()=>{const Oe=await Qn(Q);Oe&&!Oe.isSynced&&await fr({...Oe,isSynced:!0})}),"orphaned"):H.reduce((Oe,he)=>Oe+he.arrows.length,0)}for(let ie=0;ie<H.length;ie++){const{end:Oe,arrows:he}=H[ie];if(he.length===0)continue;let de=F(Oe.id);if(Jn(de)){const Re=M.current.get(Oe.id);de=Re&&await Re||de}if(Jn(de))try{const Re=await er.createEnd(Q,{bowType:z.settings.bowType,distance:z.settings.distance,targetSize:z.settings.targetSize});if(!Re.id)throw new Error("No end id returned");const $e=Oe.id,xe=Re.id;await W(async()=>{await Hs($e,xe),await te($e,xe),await Ys(new Map([[$e,xe]])),j.current.set($e,xe)}),M.current.delete($e),de=xe}catch{K+=H.slice(ie).reduce(($e,xe)=>$e+xe.arrows.length,0);break}let Pe=0;const He=re?.get(de)??[];for(const Re of he){const $e=He.findIndex(xe=>xe.timestamp===Re.timestamp);if($e!==-1){const[xe]=He.splice($e,1);await W(()=>L(Re.id,xe));continue}try{await X(Re.id,de)&&Pe++}catch{K++}}Pe>0&&(z.isComplete||ie<H.length-1)&&await er.finishEnd(Q,de).catch(Re=>{})}return K},[ae,F,W,te,X,L]),ue=x.useCallback(z=>{const Q=$.current.then(async()=>{await Promise.allSettled([...D.current.values()]);let H=await Qn(z);if(!H||H.isSynced)return;if(Jn(H.id)){if(!H.isComplete||Y.current.has(H.id))return;const ne=H.id,re=(await qs(ne)).sort((de,Pe)=>de.endNumber-Pe.endNumber);if(re.length===0)return;const ie=await dp.createInitialSession({targetSize:H.settings.targetSize,bowType:H.settings.bowType,distance:{value:parseInt(H.settings.distance.replace(/[^0-9]/g,""),10),label:H.settings.distance}}),Oe=ie.session.id,he=new Map([[ne,Oe],[re[0].id,ie.initialEnd.id]]);if(await W(async()=>{await $1(ne,Oe),await me(Oe,ie.session.startTime||Date.now()),await Hs(re[0].id,ie.initialEnd.id),await te(re[0].id,ie.initialEnd.id,Oe),await Ys(he),he.forEach((de,Pe)=>j.current.set(Pe,de))}),H=await Qn(Oe),!H)return}const K=await oe(H);if(K!=="orphaned"){if(K>0)throw new Error(`${K} arrow(s) of session ${H.id} not uploaded yet`);if(H.isComplete){await er.updateSession(H.id,{endTime:Math.max(H.endTime??H.lastModified,(H.backendStartTime??0)+1),isComplete:!0});const ne=H.id;await W(()=>se(ne))}}});return $.current=Q.catch(()=>{}),Q},[W,te,oe,se,me]),Ae=x.useCallback((z,Q)=>{z.backendState="pending",Y.current.add(z.sessionId);const H=(async()=>{let K;try{const ne=await dp.createInitialSession(Q);K={sessionId:ne.session.id,endId:ne.initialEnd.id,startTime:ne.session.startTime}}catch{return z.backendState="local",M.current.delete(z.sessionId),M.current.delete(z.endId),Y.current.delete(z.sessionId),null}return await ve(z,new Map([[z.sessionId,K.sessionId],[z.endId,K.endId]]),{markSynced:!0,backendStartTime:K.startTime}),z.backendState="created",Y.current.delete(z.sessionId),K})();M.current.set(z.sessionId,H.then(K=>K?.sessionId??null)),M.current.set(z.endId,H.then(K=>K?.endId??null))},[ve]),Ne=x.useCallback(z=>{if(z.backendState!=="local"||!Wn())return;z.backendState="pending",Y.current.add(z.sessionId);let Q=()=>{};const H=new Promise(re=>{Q=re}),K=[],ne=()=>{z.backendState="local",K.forEach(re=>M.current.delete(re)),Y.current.delete(z.sessionId),Q(null)};(async()=>{const re=await W(async()=>{const He=await Qn(z.sessionId);if(!He||He.isComplete)return null;const Re=(await qs(z.sessionId)).sort((xe,_e)=>xe.endNumber-_e.endNumber),$e=await Promise.all(Re.map(async xe=>({end:xe,arrows:(await Is(xe.id)).sort((_e,Ye)=>_e.timestamp-Ye.timestamp)})));for(const xe of[z.sessionId,...Re.map(_e=>_e.id)])K.push(xe),M.current.set(xe,H.then(_e=>_e?.get(xe)??null));return{record:He,endsWithArrows:$e}});if(!re||re.endsWithArrows.length===0){ne(),ue(z.sessionId).catch(He=>{});return}const ie=re.record.settings;let Oe;try{Oe=await dp.createInitialSession({targetSize:ie.targetSize,bowType:ie.bowType,distance:{value:parseInt(ie.distance.replace(/[^0-9]/g,""),10),label:ie.distance}})}catch{ne();return}const he=Oe.session.id,de=new Map([[z.sessionId,he]]),{endsWithArrows:Pe}=re;for(let He=0;He<Pe.length;He++){const{end:Re,arrows:$e}=Pe[He];try{const xe=He===0?Oe.initialEnd.id:(await er.createEnd(he,{bowType:ie.bowType,distance:ie.distance,targetSize:ie.targetSize})).id;de.set(Re.id,xe);for(const _e of $e)try{await X(_e.id,xe)}catch{}He<Pe.length-1&&await er.finishEnd(he,xe).catch(_e=>{})}catch{break}}await ve(z,de,{markSynced:!1,backendStartTime:Oe.session.startTime}),z.backendState="created",Y.current.delete(z.sessionId),Q(de),hf.triggerSync().catch(()=>{}),ue(he).catch(He=>{})})().catch(re=>{z.backendState==="pending"&&ne()})},[W,ve,ue,X]),Ce=x.useCallback((z,Q)=>{const H=w.current;if(!H||H.sessionId!==z.id)return;const K={targetSize:Q.targetSize||t,bowType:Q.bowType||e.bowType||"recurve",distance:Q.distance||n};if(!H.localPersist){const ne=Date.now();H.localPersist=W(async()=>{await fr({id:H.sessionId,startTime:H.startTime,totalScore:0,arrowCount:0,xCount:0,tenCount:0,average:0,isComplete:!1,isSynced:!1,lastModified:ne,settings:{bowType:K.bowType||"recurve",distance:K.distance.label,targetSize:K.targetSize},endIds:[H.endId]}),await B1({id:H.endId,sessionId:H.sessionId,endNumber:1,arrowIds:[],isSynced:!1,lastModified:ne})}),H.localPersist.catch(re=>{})}H.backendState==="none"?Wn()?Ae(H,K):H.backendState="local":H.backendState==="local"&&Ne(H)},[W,Ae,Ne,t,n,e.bowType]),Te=x.useCallback(async(z=!1)=>{if(!(!z&&a)&&!(!z&&E.current)){E.current=!0,c(!0);try{const Q=Wn();if(!z)try{const Oe=await I1();if(Oe.length>0&&Q){const de=Oe.filter(Pe=>Pe.isComplete||!Jn(Pe.id));de.length>0&&Promise.all(de.map(Pe=>ue(Pe.id).catch(He=>{}))).then(()=>{})}const he=Oe.filter(de=>!de.isComplete);if(he.length>0){const de=he.sort(($e,xe)=>xe.lastModified-$e.lastModified)[0],Pe=await qs(de.id),He=await Promise.all(Pe.map(async $e=>{const _e=(await Is($e.id)).map(Pt=>({id:Pt.id,x:Pt.x,y:Pt.y,score:Pt.score,isX:Pt.isX,isMiss:Pt.score===0,timestamp:Pt.timestamp})),Ye=_e.reduce((Pt,oa)=>Pt+oa.score,0),ct=parseInt(de.settings.distance,10),ia=de.settings.distance.replace(/^\d+/,"");return{id:$e.id,endNumber:$e.endNumber,endTotal:Ye,arrows:_e,bowType:de.settings.bowType,distance:{value:ct,label:de.settings.distance,unit:ia},targetSize:de.settings.targetSize,numArrows:_e.length}}));He.sort(($e,xe)=>$e.endNumber-xe.endNumber);const Re={id:de.id,startTime:de.startTime,endTime:de.endTime,totalScore:de.totalScore,arrowCount:de.arrowCount,xCount:de.xCount,tenCount:de.tenCount,average:de.average,ends:He,isComplete:de.isComplete};w.current=null,o(Re),c(!1),E.current=!1;return}}catch{}const H=`offline_session_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,K=`offline_end_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,ne=Date.now(),re={id:K,endNumber:1,endTotal:0,arrows:[],bowType:e.bowType||"recurve",distance:e.distance,targetSize:e.targetSize,numArrows:0},ie={id:H,startTime:ne,endTime:void 0,totalScore:0,arrowCount:0,xCount:0,tenCount:0,average:0,ends:[re],isComplete:!1};w.current={sessionId:H,endId:K,startTime:ne,localPersist:null,backendState:"none"},o(ie),c(!1)}catch{c(!1),E.current=!1}finally{E.current=!1}}},[a,e,ue]),Ge=x.useCallback(async(z,Q,H,K)=>{if(!f||!a)return;const ne=f.targetSize??t,{x:re,y:ie}=Bk(z,Q,H,K,ne),Oe=Ik(re,ie,ne),he={id:`arrow_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,x:re,y:ie,score:Oe.score,isX:Oe.isX,isMiss:Oe.score===0,timestamp:Date.now()};Ce(a,f);let de=null,Pe=null;const He=Wn();He&&D.current.set(he.id,new Promise(xe=>{de=_e=>{D.current.delete(he.id),xe(_e)}}));const Re=()=>{const xe=de;de=null,xe?.(Pe)},$e=()=>W(async()=>{const xe=await Qn(F(a.id));xe?.isSynced&&await fr({...xe,isSynced:!1})}).catch(()=>{});try{await W(async()=>{const Ye=F(a.id),ct=F(f.id),ia={id:he.id,endId:ct,sessionId:Ye,score:he.score,isX:he.isX,x:he.x,y:he.y,timestamp:he.timestamp,isSynced:!1,targetSize:ne};await L1(ia);const Pt=!Jn(Ye),oa=Wn(),xr=await Qn(Ye),Xn=xr??a,Kn=Pt&&oa&&xr?.isSynced===!0,ut=Xn.totalScore+he.score,jn=Xn.arrowCount+1,Wf={id:Ye,startTime:a.startTime,endTime:a.endTime,totalScore:ut,arrowCount:jn,xCount:Xn.xCount+(he.isX?1:0),tenCount:Xn.tenCount+(he.score===10?1:0),average:ut/jn,isComplete:a.isComplete,isSynced:!!Kn,lastModified:Date.now(),settings:{bowType:f.bowType||"recurve",distance:f.distance?.label||n.label,targetSize:f.targetSize||t},endIds:a.ends.map(Oi=>Oi.id).filter(Oi=>Oi!==void 0).map(F)};await fr(Wf)});const xe=[f.id,F(f.id)];o(Ye=>{if(!Ye)return Ye;const ct=Ye.ends.map(ut=>xe.includes(ut.id)?{...ut,arrows:[...ut.arrows,he],endTotal:ut.endTotal+he.score}:ut),ia=ct.reduce((ut,jn)=>ut+jn.endTotal,0),Pt=ct.reduce((ut,jn)=>ut+jn.arrows.length,0),oa=ct.flatMap(ut=>ut.arrows),xr=oa.filter(ut=>ut.isX).length,Xn=oa.filter(ut=>ut.score===10).length,Kn=Pt>0?ia/Pt:0;return{...Ye,ends:ct,totalScore:ia,arrowCount:Pt,xCount:xr,tenCount:Xn,average:Kn}});const _e=He&&Wn()&&f.id?le([f.id],"arrow",([Ye])=>fp.addArrow(Ye,{x:he.x,y:he.y,score:he.score,isX:he.isX,isMiss:he.isMiss,timestamp:he.timestamp,targetSize:ne})):null;_e?_e.then(async Ye=>{if(!Ye){await $e();return}Pe=Ye.id??null,await W(()=>L(he.id,Ye))}).catch(async Ye=>{await $e()}).finally(Re):(await $e(),Re())}catch{Re()}},[f,a,t,n,Ce,W,F,le,L]),Ie=x.useCallback(async()=>{if(y.current)return;const z=g.current,Q=z?.ends[z.ends.length-1];if(!z||!Q||Q.arrows.length===0)return;const H=Q.arrows[Q.arrows.length-1];y.current=!0,A(!0);try{let K,ne;await W(async()=>{K=(await U1(H.id))?.backendId,ne=D.current.get(H.id),await qk(H.id);const ie=F(z.id),Oe=!Jn(ie),he=Wn(),de=await Qn(ie),Pe=de??z,He=Oe&&he&&de?.isSynced===!0,Re=Math.max(Pe.arrowCount-1,0),$e=Pe.totalScore-H.score,xe={id:ie,startTime:z.startTime,endTime:z.endTime,totalScore:$e,arrowCount:Re,xCount:Pe.xCount-(H.isX?1:0),tenCount:Pe.tenCount-(H.score===10?1:0),average:Re>0?$e/Re:0,isComplete:z.isComplete,isSynced:!!He,lastModified:Date.now(),settings:{bowType:Q.bowType||"recurve",distance:Q.distance?.label||n.label,targetSize:Q.targetSize||t},endIds:z.ends.map(_e=>_e.id).filter(_e=>_e!==void 0).map(F)};await fr(xe)});const re=[Q.id,F(Q.id)];if(g.current=FE(z,re,H),o(ie=>ie&&FE(ie,re,H)),Wn()){const ie=async he=>{const de=F(he);return Jn(de)?await M.current.get(he)??null:de};(async()=>{let he=K??(ne?await ne:null);if(!he&&Q.id){const de=await ie(z.id),Pe=await ie(Q.id);if(!de||!Pe)return"not on backend";he=(await er.getSession(de)).ends.find(Re=>Re.id===Pe)?.arrows.find(Re=>Re.timestamp===H.timestamp)?.id??null}return he?(await fp.removeArrow(he),"removed"):"not on backend"})().then(he=>{}).catch(he=>{})}}catch(K){throw K}finally{y.current=!1,A(!1)}},[n,t,W,F]),qt=x.useCallback(async()=>{if(!(!f||f.arrows.length===0||!a))try{const z=`offline_end_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,Q=f.endNumber+1,H={id:z,endNumber:Q,endTotal:0,arrows:[],bowType:f.bowType,distance:f.distance,targetSize:f.targetSize,numArrows:0};await W(()=>B1({id:z,sessionId:F(a.id),endNumber:Q,arrowIds:[],isSynced:!1,lastModified:Date.now()}));const K=[f.id,F(f.id)];if(o(ne=>ne&&{...ne,ends:[...ne.ends.map(re=>K.includes(re.id)?{...re,numArrows:re.arrows.length}:re),H]}),Wn()&&f.id){const ne=le([a.id,f.id],"finish end",async([re,ie])=>{await er.finishEnd(re,ie);const he=(await er.createEnd(re,{bowType:f.bowType,distance:f.distance?.label||"18m",targetSize:f.targetSize})).id;return he?(await W(async()=>{await Hs(z,he),await te(z,he),await Ys(new Map([[z,he]])),j.current.set(z,he)}),o(de=>de&&{...de,ends:de.ends.map(Pe=>Pe.id===z?{...Pe,id:he}:Pe)}),he):null});if(ne){const re=ne.catch(ie=>null);M.current.set(z,re),await re}}}catch{}},[f,a,W,F,te,le]),Vt=x.useCallback(async()=>{if(a)try{const z=Date.now();o(Q=>{if(!Q)return Q;const K=f&&f.arrows.length===0?Q.ends.slice(0,-1):Q.ends;return{...Q,ends:K,endTime:z,isComplete:!0}}),await W(async()=>{const Q=F(a.id),H=await Qn(Q);H&&(H.endTime=z,H.isComplete=!0,H.lastModified=Date.now(),H.isSynced=!1,await fr(H))}),Wn()&&(le([a.id],"session finish",([H])=>ue(H))??ue(F(a.id))).then(()=>{}).catch(H=>{})}catch{}},[a,f,W,F,le,ue]),Ft=x.useRef(!1),ee=x.useCallback(async()=>{Ft.current=!0,E.current=!1,o(null),c(!0);try{await Te(!0)}catch{o(null)}finally{c(!1),Ft.current=!1}},[Te]),Se=x.useRef(!1);x.useEffect(()=>{if(!a&&u&&!Se.current&&!Ft.current){Se.current=!0;const z=setTimeout(()=>{u&&!a&&(c(!1),Se.current=!1)},1e4);Te().catch(Q=>{c(!1),Se.current=!1}).finally(()=>{clearTimeout(z)})}},[a,u,Te]);const je=x.useCallback(async(z,Q,H)=>{if(!(!f||!a||!f.id))try{const K=[f.id,F(f.id)];o(ne=>ne&&{...ne,ends:ne.ends.map(re=>K.includes(re.id)?{...re,bowType:z,distance:Q,targetSize:H}:re)}),Wn()&&le([a.id,f.id],"end settings",([ne,re])=>er.updateEnd(ne,re,{targetSize:H,distance:Q.label,bowType:z}))?.then(ne=>{}).catch(ne=>{})}catch{}},[f,a,F,le]);return x.useEffect(()=>{const z=async()=>{const Q=w.current;Q&&Q.backendState==="local"&&Ne(Q);try{const K=(await I1()).filter(ne=>ne.isComplete||!Jn(ne.id));K.length>0&&await Promise.all(K.map(ne=>ue(ne.id).catch(re=>{})))}catch{}};return window.addEventListener("online",z),()=>{window.removeEventListener("online",z)}},[ue,Ne]),{session:a,currentEnd:f,isLoading:u,isSessionComplete:d,canAddArrow:h,canFinishEnd:p,startSession:Te,addArrow:Ge,removeLastArrow:Ie,isUndoing:b,finishCurrentEnd:qt,finishSession:Vt,resetSession:ee,updateCurrentEndSettings:je}}const wG=T.button`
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
`,SG=T.div`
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
`,EG=T.div`
  position: relative;
  display: flex;
  align-items: center;
`,AG=x.memo(({currentEnd:e,onSelect:t,className:n,"data-testid":a})=>{const{selectedDistance:o,availableDistances:u,selectDistance:c}=gv(e,t),[f,d]=x.useState(!1),h=()=>{d(!0)},p=()=>{d(!1)},g=async y=>{await c(y)};return S.jsxs(EG,{className:n,"data-testid":a,children:[S.jsxs(wG,{onClick:h,role:"button","aria-haspopup":"dialog","aria-label":`Current distance: ${o.label}. Click to change distance.`,title:`Current: ${o.label}`,"data-testid":"distance-selector-button",children:[o.label,S.jsx(SG,{"aria-hidden":"true"})]}),S.jsx(jA,{isOpen:f,selectedDistance:o,availableDistances:u,onSelect:g,onClose:p})]})});function Jg(){return!nv}const OG=(e,t)=>{const[n,a]=x.useState([]),[o,u]=x.useState(!1),[c,f]=x.useState(null),d=x.useRef(new Set),h=x.useCallback(async()=>{if(!(!e||!t)){u(!0),f(null);try{const b=(await Hk(t)).map(E=>{const w=URL.createObjectURL(E.blob);return d.current.add(w),{id:E.id,endId:E.endId,mimeType:E.mimeType,fileSize:E.fileSize,width:E.width||0,height:E.height||0,url:w,createdAt:E.createdAt,updatedAt:E.createdAt}});a(b);const A=Jg()}catch(y){const b=y instanceof Error?y.message:"Failed to fetch end pictures";f(b)}finally{u(!1)}}},[e,t]),p=x.useCallback(async y=>{if(!e||!t)return f("Missing session/end information"),!1;if(!["image/jpeg","image/jpg","image/png","image/webp","image/heic","image/heif"].includes(y.type.toLowerCase())){const A=`Invalid file type: ${y.type}. Please upload an image file (JPEG, PNG, WebP, or HEIC).`;return f(A),!1}try{const A=`offline_picture_${Date.now()}_${Math.random().toString(36).substr(2,9)}`;let E,w;try{const D=await createImageBitmap(y);E=D.width,w=D.height,D.close()}catch{}const j={id:A,endId:t,sessionId:e,blob:y,mimeType:y.type,fileSize:y.size,width:E,height:w,createdAt:Date.now(),isSynced:!1};await Gk(j);const M=URL.createObjectURL(y);d.current.add(M);const k={id:A,endId:t,mimeType:y.type,fileSize:y.size,width:E||0,height:w||0,url:M,createdAt:j.createdAt,updatedAt:j.createdAt};a(D=>[...D,k]);const N=Jg();return!0}catch(A){const E=A instanceof Error?A.message:"Upload failed";return f(E),!1}},[e,t]),g=x.useCallback(async y=>{const b=await za();if(!b||!e||!t)return f("Missing authentication or session/end information"),!1;try{const E=await(await fetch(`${Yk}/sessions/${e}/ends/${t}/pictures/${y}`,{method:"DELETE",headers:{"X-Session-Token":b}})).json();if(!E.success)throw new Error(E.error||"Failed to delete picture");return a(w=>{const j=w.find(M=>M.id===y);return j&&j.url.startsWith("blob:")&&(URL.revokeObjectURL(j.url),d.current.delete(j.url)),w.filter(M=>M.id!==y)}),!0}catch(A){const E=A instanceof Error?A.message:"Delete failed";return f(E),!1}},[e,t]);return x.useEffect(()=>{h()},[h]),x.useEffect(()=>{const y=d.current;return()=>{y.forEach(b=>{b.startsWith("blob:")&&URL.revokeObjectURL(b)}),y.clear()}},[]),{pictures:n,isLoading:o,error:c,uploadEndPicture:p,deleteEndPicture:g,refetch:h}},TG=e=>{const[t,n]=x.useState([]),[a,o]=x.useState(!1),[u,c]=x.useState(null),f=x.useRef(new Set),d=x.useCallback(async()=>{if(e){o(!0),c(null);try{const h=await Xk(e),{getEndsForSession:p}=await Kk(async()=>{const{getEndsForSession:E}=await import("./utils-o-eTmdYz.js").then(w=>w.U);return{getEndsForSession:E}},[]),g=await p(e),y=new Map(g.map(E=>[E.id,E.endNumber])),b=h.map(E=>{const w=URL.createObjectURL(E.blob);return f.current.add(w),{id:E.id,endId:E.endId,endNumber:y.get(E.endId)||0,mimeType:E.mimeType,fileSize:E.fileSize,width:E.width||0,height:E.height||0,url:w,createdAt:E.createdAt,updatedAt:E.createdAt}});n(b);const A=Jg()}catch(h){const p=h instanceof Error?h.message:"Failed to fetch session pictures";c(p)}finally{o(!1)}}},[e]);return x.useEffect(()=>{d()},[d]),x.useEffect(()=>{const h=f.current;return()=>{h.forEach(p=>{p.startsWith("blob:")&&URL.revokeObjectURL(p)}),h.clear()}},[]),{pictures:t,isLoading:a,error:u,refetch:d}},ev=({title:e,subtitle:t,showSpinner:n=!1})=>S.jsxs("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"#f8f9fa",gap:"16px"},children:[n&&S.jsxs(S.Fragment,{children:[S.jsx("div",{style:{width:"48px",height:"48px",border:"4px solid #e5e7eb",borderTopColor:"#3b82f6",borderRadius:"50%",animation:"spin 1s linear infinite"}}),S.jsx("style",{children:`
            @keyframes spin {
              to {
                transform: rotate(360deg);
              }
            }
          `})]}),S.jsxs("div",{style:{textAlign:"center"},children:[S.jsx("h1",{style:{fontSize:"20px",fontWeight:700,color:"#1f2937",margin:0},children:e}),t&&S.jsx("div",{style:{fontSize:"14px",color:"#6b7280",marginTop:"8px"},children:t})]})]}),ZE=T.div`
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
`,jG=T.div`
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
`,CG=T.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,MG=T.h1`
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,kG=T.div`
  font-size: 14px;
  color: #6b7280;
`,_G=T.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  width: 100%;

  @media (max-width: 768px) {
    justify-content: space-between;
    width: 100%;
  }
`,QE=T.div`
  display: flex;
  gap: 12px;
  align-items: center;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,DG=T.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;

  @media (max-width: 768px) {
    gap: 16px;
  }
`,zG=T.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,PG=T.div`
  background: transparent;
  padding: 0;

  @media (max-width: 768px) {
    padding: 0;
  }
`,WE=T.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,NG=T.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 12px;
    border-radius: 8px;
  }
`,wc=T.button`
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
`,RG=T.div`
  display: flex;
  align-items: center;
`,LG=T.button`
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
`,$G=T.input`
  display: none;
`,UG=T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  overflow: hidden;
`,BG=T.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`,IG=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 8px;
  }
`,qG=T.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  background: #f9fafb;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`,HG=T.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,YG=T(mv)`
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;

  /* Ensure our placeholders are visible */
  > * {
    width: 100%;
    height: 100%;
  }
`,GG=T.div`
  text-align: center;
  color: #9ca3af;
  font-style: italic;
  padding: 40px 20px;
  font-size: 16px;
`,XG=T.div`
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
`,KG=T.div`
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
`,VG=T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,FG=T.h2`
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`,ZG=T.button`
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
`,QG=T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f9fafb;
  padding: 20px;
`,WG=T.div`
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
`,JG=T.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`,eX=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 12px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
    gap: 8px;
  }
`,tX=T.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: #f9fafb;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`,nX=T.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,rX=({targetSize:e,endType:t})=>{const{defaultBowType:n,defaultDistance:a,defaultTargetSize:o,profileUpdatedAt:u}=bf(),c=x.useMemo(()=>({targetSize:e,endType:t,bowType:n,distance:a}),[e,t,n,a]),{session:f,currentEnd:d,isLoading:h,isSessionComplete:p,canAddArrow:g,canFinishEnd:y,addArrow:b,removeLastArrow:A,isUndoing:E,finishCurrentEnd:w,finishSession:j,resetSession:M,updateCurrentEndSettings:k}=xG(c),N=x.useCallback(K=>{d&&k(K,d.distance||{value:18,label:"18m"},d.targetSize||e)},[k,d,e]),D=x.useCallback(K=>{d&&k(d.bowType||"compound",K,d.targetSize||e)},[k,d,e]),$=x.useCallback(K=>{d&&k(d.bowType||"compound",d.distance||{value:18,label:"18m"},K)},[k,d]);fv(d,N);const{selectedDistance:Y}=gv(d,D);yf();const[F,W]=x.useState(!1);x.useEffect(()=>{d&&(!d.arrows||d.arrows.length===0)&&u>0&&k(n,a,o)},[n,a,o,u,d?.id,d?.arrows?.length]);const le=x.useRef(null),te=x.useRef(null),[ae,se]=x.useState(!1),{uploadEndPicture:me}=OG(f?.id||"",d?.id||""),ve=d?.targetSize??e,L=()=>{const K=window.innerWidth,ne=K<=768;if(K<=480){const ie=K*.95;return{width:ie,height:ie}}else if(ne){const ie=K*.95;return{width:ie,height:ie}}return{width:800,height:800}},[X,oe]=x.useState(L());x.useEffect(()=>{const K=()=>{oe(L())};return window.addEventListener("resize",K),()=>window.removeEventListener("resize",K)},[]);const ue=(K,ne)=>{if(!g)return;const re=X.width,ie=X.height,Oe=Vt?1.3:1.8,he=re*Oe,de=ie*Oe,Pe=(he-re)/2,He=(de-ie)/2,Re=K-Pe,$e=ne-He;b(Re,$e,re,ie)},Ae=()=>{y&&w()},Ne=()=>{j()},Ce=()=>{M()},Te=()=>{W(!0)},Ge=()=>{W(!1)},Ie=()=>{y&&d?.id&&f?.id&&te.current?.click()},qt=async K=>{const ne=K.target.files?.[0];if(ne&&y){se(!0);try{await me(ne)&&w()}catch{}finally{se(!1),te.current&&(te.current.value="")}}},[Vt,Ft]=x.useState(()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));x.useLayoutEffect(()=>{const K=()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<=768;Ft(K());const ne=()=>{Ft(K())};return window.addEventListener("resize",ne),()=>window.removeEventListener("resize",ne)},[]);const{pictures:ee,isLoading:Se}=TG(p&&f?f.id:""),[je,z]=x.useState(!1),[Q,H]=x.useState(null);return x.useEffect(()=>{if(p&&!je){const K=setTimeout(()=>{z(!0)},300);return()=>clearTimeout(K)}else!p&&je&&z(!1)},[p,je]),h||!f?S.jsx(ev,{title:"Loading Session...",subtitle:"Setting up your practice session"}):p?je?S.jsxs(ZE,{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",overflow:"hidden",padding:0,minHeight:"unset",height:"100dvh",gap:0},children:[S.jsx("div",{style:{height:"20dvh",flexShrink:0,padding:"8px"},children:S.jsx(N4,{session:f})}),S.jsx("div",{style:{height:!Se&&ee.length>0?"35dvh":"70dvh",flexShrink:0,padding:"0 8px"},children:S.jsx(JG,{children:f.ends.length>0?S.jsx(eX,{children:f.ends.map(K=>S.jsxs(tX,{onClick:()=>H(K),style:{cursor:"pointer"},children:[S.jsxs(nX,{children:["End ",K.endNumber," - ",K.endTotal," points"]}),S.jsx(Wg,{size:K.targetSize||"122cm",arrows:K.arrows,width:300,height:300,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})]},K.id))}):S.jsx(GG,{children:"No ends in this session."})})}),!Se&&ee.length>0&&S.jsx("div",{style:{height:"35dvh",flexShrink:0,padding:"0 8px"},children:S.jsx(BG,{children:S.jsx(IG,{children:ee.map(K=>{const ne=f.ends.find(re=>re.endNumber===K.endNumber);return S.jsxs(qG,{children:[S.jsxs(HG,{children:["End ",K.endNumber," - ",ne?.endTotal||0," points"]}),S.jsx(YG,{src:K.url,alt:`End ${K.endNumber} picture`,onError:()=>{}})]},K.id)})})})}),S.jsx("div",{style:{height:"10dvh",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"},children:S.jsxs(WE,{style:{padding:"8px",background:"#ffffff",borderTop:"1px solid #e5e7eb"},children:[S.jsx(KE,{}),S.jsx(wc,{$variant:"primary",onClick:Ce,children:"Start New Session"})]})}),Q&&S.jsx(XG,{onClick:()=>H(null),children:S.jsxs(KG,{onClick:K=>K.stopPropagation(),children:[S.jsxs(VG,{children:[S.jsxs(FG,{children:["End ",Q.endNumber," - ",Q.endTotal," points"]}),S.jsx(ZG,{onClick:()=>H(null),children:"×"})]}),S.jsx(QG,{children:S.jsx(Wg,{size:Q.targetSize||"122cm",arrows:Q.arrows,width:500,height:500,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})}),S.jsxs(WG,{children:[S.jsx("span",{children:S.jsx("span",{className:"distance",children:Q.distance?.label||"18m"})}),S.jsx("span",{children:"•"}),S.jsx("span",{children:S.jsx("span",{className:"bow-type",children:Q.bowType||"recurve"})}),S.jsx("span",{children:"•"}),S.jsx("span",{children:S.jsx("span",{className:"target-size",children:Q.targetSize||"122cm"})})]})]})})]}):S.jsx(ev,{title:"Session Complete!",subtitle:"Preparing your results..."}):S.jsxs(ZE,{children:[S.jsxs(jG,{children:[S.jsxs(CG,{children:[S.jsx(MG,{children:"Practice Session"}),S.jsxs(kG,{children:[S.jsx("span",{"data-testid":"session-target-size",children:ve})," ","target -"," ",S.jsx("span",{"data-testid":"session-distance",children:Y.label})," ","-"," ",S.jsx("span",{"data-testid":"session-arrow-count",children:d?.arrows.length||0})," ","arrows - end #",S.jsx("span",{"data-testid":"session-end-number",children:d?.endNumber||1})]})]}),S.jsxs(_G,{children:[S.jsxs(QE,{children:[S.jsx(y_,{currentEnd:d,onSelect:$,"data-testid":"target-size-selector"}),S.jsx(t_,{"data-testid":"bow-type-selector"}),S.jsx(AG,{currentEnd:d,onSelect:D,"data-testid":"distance-selector"})]}),S.jsxs(QE,{children:[S.jsx(KE,{}),S.jsx(C_,{ref:le,onClick:Te,"data-testid":"profile-button"})]})]})]}),S.jsx(DG,{children:S.jsxs(zG,{children:[S.jsxs(PG,{children:[S.jsx(UG,{"data-testid":"target-container",children:S.jsx(_4,{size:ve,arrows:d?.arrows||[],onTargetClick:ue,width:X.width,height:X.height,showNumbers:!Vt,expansionFactor:Vt?1.3:1.8,"data-testid":"target"})}),S.jsx($G,{ref:te,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:qt,capture:Vt?"environment":void 0})]}),S.jsx(NG,{children:S.jsxs(WE,{children:[S.jsx(wc,{onClick:A,disabled:!d||d.arrows.length===0||E,children:"Undo"}),S.jsxs(RG,{children:[S.jsx(wc,{$variant:"primary",$isConnected:"left",onClick:Ae,disabled:!y||ae,children:ae?"Uploading...":"Finish End"}),S.jsx(LG,{$variant:"primary",$isConnected:"right",onClick:Ie,disabled:!y||ae,title:"Take picture and finish end","data-testid":"camera-finish-end-button",children:"📷"})]}),S.jsx(wc,{$variant:"danger",onClick:Ne,children:"Finish Session"})]})})]})}),S.jsx(PD,{isOpen:F,onClose:Ge,triggerElementRef:le})]})};T.div`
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
`;const aX=tA`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`,iX=tA`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`,oX=T.div`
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
  animation: ${e=>e.$isExiting?iX:aX} 0.3s ease-out;

  @media (max-width: 768px) {
    top: 16px;
    right: 16px;
    left: 16px;
    min-width: auto;
  }
`,lX=T.span`
  font-size: 16px;
  color: white;
`,uX=({message:e,isVisible:t,onClose:n,duration:a=1e3})=>{const[o,u]=x.useState(!1);return x.useEffect(()=>{if(t){u(!1);const c=setTimeout(()=>{u(!0),setTimeout(n,300)},a);return()=>clearTimeout(c)}},[t,a,n]),t?S.jsxs(oX,{$isVisible:t,$isExiting:o,"data-testid":"toast-notification",children:[S.jsx(lX,{children:"✓"}),e]}):null};function sX(){const e=sG(),t=mG(),[n,a]=Xr.useState(!1);Xr.useEffect(()=>{if(t.pendingCount>0||t.isSyncing)a(!0);else{const u=setTimeout(()=>a(!1),3e3);return()=>clearTimeout(u)}},[t.pendingCount,t.isSyncing]);const o=()=>{gG()};return e&&!n?null:S.jsxs("div",{className:"offline-indicator",children:[!e&&S.jsxs("div",{className:"network-status offline",children:[S.jsx("span",{className:"status-icon",children:"⚠️"}),S.jsx("span",{className:"status-text",children:"You are offline. Your practice data will be saved locally and synced when you're back online."})]}),n&&S.jsxs("div",{className:`sync-status ${t.isSyncing?"syncing":t.lastError?"error":"pending"}`,children:[t.isSyncing&&S.jsxs(S.Fragment,{children:[S.jsx("span",{className:"sync-icon spinning",children:"🔄"}),S.jsx("span",{className:"sync-text",children:"Syncing..."})]}),!t.isSyncing&&t.pendingCount>0&&S.jsxs(S.Fragment,{children:[S.jsx("span",{className:"sync-icon",children:"📤"}),S.jsxs("span",{className:"sync-text",children:[t.pendingCount," item",t.pendingCount!==1?"s":""," pending sync"]}),e&&S.jsx("button",{className:"retry-button",onClick:o,"aria-label":"Retry sync",children:"Retry"})]}),!t.isSyncing&&t.pendingCount===0&&t.lastSyncTime&&S.jsxs(S.Fragment,{children:[S.jsx("span",{className:"sync-icon",children:"✅"}),S.jsx("span",{className:"sync-text",children:"All data synced"})]}),t.lastError&&S.jsxs("span",{className:"sync-error",title:t.lastError,children:["Error: ",t.lastError]})]})]})}function JE(e){return e.url}function cX(){const[e,t]=x.useState({isInitialized:!1,isLoading:!0,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});x.useEffect(()=>{let o=!0;const u=async f=>{if(Na.isOnline)try{performance.mark("init-data-fetch-start");const[d,h]=await Promise.allSettled([dr.getProfile(),dr.getProfilePictureMetadata()]);if(performance.mark("init-data-fetch-end"),performance.measure("init-data-fetch","init-data-fetch-start","init-data-fetch-end"),!o)return;if(d.status==="rejected"){const b=d.reason;if(b instanceof Error&&(b.message.includes("401")||b.message.includes("Unauthorized")||b.message.includes("Invalid session token")||b.message.toLowerCase().includes("invalid token"))){Vk(),o&&t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});return}}const p=d.status==="fulfilled"&&d.value?{...d.value,createdAt:d.value.createdAt||Date.now(),updatedAt:d.value.updatedAt||Date.now()}:null,g=h.status==="fulfilled"&&h.value?h.value:null,y=g?JE(g):null;if(!o)return;t({isInitialized:!0,isLoading:!1,profile:p,profilePictureUrl:y,profilePictureMetadata:g,sessionToken:f}),performance.mark("app-init-complete"),performance.measure("app-init-total","app-init-start","app-init-complete"),y&&f&&lg(y,f).catch(b=>{})}catch{if(!o)return;t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:f})}};return(async()=>{performance.mark("app-init-start"),performance.mark("token-fetch-start");const f=await za();performance.mark("token-fetch-end"),performance.measure("token-fetch","token-fetch-start","token-fetch-end"),o&&(t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:f}),Na.isOnline&&(f?u(f).catch(d=>{}):dr.getProfile().then(async()=>{const d=await za();d&&o&&await u(d)}).catch(d=>{})))})(),()=>{o=!1}},[]);const n=x.useCallback(async()=>{try{const o=await dr.getProfile();if(o){const u={...o,createdAt:o.createdAt||Date.now(),updatedAt:o.updatedAt||Date.now()};t(c=>({...c,profile:u}))}else t(u=>({...u,profile:null}))}catch{t(u=>({...u,profile:null}))}},[]),a=x.useCallback(async()=>{try{const o=await dr.getProfilePictureMetadata();if(o){const u=JE(o);t(f=>({...f,profilePictureUrl:u,profilePictureMetadata:o}));const c=await za();c&&lg(u,c).catch(f=>{})}else t(u=>({...u,profilePictureUrl:null,profilePictureMetadata:null}))}catch{t(u=>({...u,profilePictureUrl:null,profilePictureMetadata:null}))}},[]);return{...e,refreshProfile:n,refreshProfilePicture:a}}function fX({children:e}){const t=cX();return S.jsx(wA.Provider,{value:t,children:e})}const dM="aircherlog.localNoteDismissed",dX=T.div`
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
`,hX=T.button`
  flex: none;
  border: none;
  background: transparent;
  color: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  padding: 0 2px;
`;function pX(){try{return localStorage.getItem(dM)==="1"}catch{return!1}}function mX(){const[e,t]=x.useState(pX);if(e)return null;const n=()=>{try{localStorage.setItem(dM,"1")}catch{}t(!0)};return S.jsxs(dX,{role:"note","data-testid":"local-mode-note",children:[S.jsx("span",{children:CA}),S.jsx(hX,{type:"button",onClick:n,"aria-label":"Dismiss note","data-testid":"local-mode-note-dismiss",children:"×"})]})}const eA=Ck`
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
`,gX=T.div`
  min-height: 100vh;
  background: #f8f9fa;
`;function vX(){const{isInitialized:e,isLoading:t}=cv(),n=q1.targetSize,a=q1.endType,[o,u]=x.useState({message:"",isVisible:!1});x.useEffect(()=>{const f=d=>{u({message:d.detail.message,isVisible:!0})};return window.addEventListener("profileSaveSuccess",f),()=>window.removeEventListener("profileSaveSuccess",f)},[]);const c=()=>{u(f=>({...f,isVisible:!1}))};return!e||t?S.jsxs(S.Fragment,{children:[S.jsx(eA,{}),S.jsx(ev,{title:"Loading AIrcherlog...",showSpinner:!0})]}):S.jsxs(gX,{children:[S.jsx(eA,{}),S.jsx(sX,{}),S.jsx(mX,{}),S.jsxs(X3,{children:[S.jsx(ig,{path:"/",element:S.jsx(rX,{targetSize:n,endType:a})}),S.jsx(ig,{path:"*",element:S.jsx(Y3,{to:"/",replace:!0})})]}),S.jsx(uX,{message:o.message,isVisible:o.isVisible,onClose:c,duration:1e3})]})}function yX(){return S.jsx(fX,{children:S.jsx(vX,{})})}const tv="/archery/";za().catch(e=>{});K_();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register(`${tv}sw.js`,{scope:tv}).then(e=>{}).catch(e=>{})});t3.createRoot(document.getElementById("root")).render(S.jsx(x.StrictMode,{children:S.jsx(m4,{basename:tv.replace(/\/$/,"")||void 0,children:S.jsx(yX,{})})}));export{EX as i};

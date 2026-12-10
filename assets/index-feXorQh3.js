var Dk=Object.defineProperty;var zk=(e,t,n)=>t in e?Dk(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var ln=(e,t,n)=>zk(e,typeof t!="symbol"?t+"":t,n);import{r as x,d as O,R as yr,a as Pk,m as lA,f as Nk}from"./styled-components-BGXhcDSk.js";import{r as yf,a as uA,g as Oi}from"./react-vendor-9sitkZcQ.js";import{T as Ao,a as iu,t as om,D as lm,b as sA,V as bf,p as pr,g as Ra,S as iv,B as Rk,c as $k,l as cA,r as Lk,d as Bk,e as Uk,s as tr,F as Ik,I as ov,f as pp,h as qk,i as ql,j as U1,k as Hk,m as Yk,n as Gs,o as I1,q as Ks,u as Wn,v as dr,w as q1,x as Xs,y as Vs,z as Gk,A as H1,C as gp,E as Kk,G as mp,H as Y1,J as G1,K as Xk,L as Vk,M as Fk,N as Zk,O as Qk,P as Wk,Q as Jk,_ as e3,R as t3,U as K1}from"./utils-BwFRnrZ8.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const u of o)if(u.type==="childList")for(const c of u.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function n(o){const u={};return o.integrity&&(u.integrity=o.integrity),o.referrerPolicy&&(u.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?u.credentials="include":o.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(o){if(o.ep)return;o.ep=!0;const u=n(o);fetch(o.href,u)}})();var vp={exports:{}},Hl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var X1;function n3(){if(X1)return Hl;X1=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,o,u){var c=null;if(u!==void 0&&(c=""+u),o.key!==void 0&&(c=""+o.key),"key"in o){u={};for(var f in o)f!=="key"&&(u[f]=o[f])}else u=o;return o=u.ref,{$$typeof:e,type:a,key:c,ref:o!==void 0?o:null,props:u}}return Hl.Fragment=t,Hl.jsx=n,Hl.jsxs=n,Hl}var V1;function r3(){return V1||(V1=1,vp.exports=n3()),vp.exports}var S=r3(),yp={exports:{}},Yl={},bp={exports:{}},xp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F1;function a3(){return F1||(F1=1,(function(e){function t($,K){var oe=$.length;$.push(K);e:for(;0<oe;){var ue=oe-1>>>1,Ae=$[ue];if(0<o(Ae,K))$[ue]=K,$[oe]=Ae,oe=ue;else break e}}function n($){return $.length===0?null:$[0]}function a($){if($.length===0)return null;var K=$[0],oe=$.pop();if(oe!==K){$[0]=oe;e:for(var ue=0,Ae=$.length,Ne=Ae>>>1;ue<Ne;){var Ce=2*(ue+1)-1,Te=$[Ce],Ge=Ce+1,Ie=$[Ge];if(0>o(Te,oe))Ge<Ae&&0>o(Ie,Te)?($[ue]=Ie,$[Ge]=oe,ue=Ge):($[ue]=Te,$[Ce]=oe,ue=Ce);else if(Ge<Ae&&0>o(Ie,oe))$[ue]=Ie,$[Ge]=oe,ue=Ge;else break e}}return K}function o($,K){var oe=$.sortIndex-K.sortIndex;return oe!==0?oe:$.id-K.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;e.unstable_now=function(){return u.now()}}else{var c=Date,f=c.now();e.unstable_now=function(){return c.now()-f}}var d=[],h=[],p=1,m=null,y=3,b=!1,A=!1,E=!1,w=!1,j=typeof setTimeout=="function"?setTimeout:null,M=typeof clearTimeout=="function"?clearTimeout:null,k=typeof setImmediate<"u"?setImmediate:null;function N($){for(var K=n(h);K!==null;){if(K.callback===null)a(h);else if(K.startTime<=$)a(h),K.sortIndex=K.expirationTime,t(d,K);else break;K=n(h)}}function D($){if(E=!1,N($),!A)if(n(d)!==null)A=!0,L||(L=!0,ae());else{var K=n(h);K!==null&&ve(D,K.startTime-$)}}var L=!1,Y=-1,F=5,W=-1;function le(){return w?!0:!(e.unstable_now()-W<F)}function te(){if(w=!1,L){var $=e.unstable_now();W=$;var K=!0;try{e:{A=!1,E&&(E=!1,M(Y),Y=-1),b=!0;var oe=y;try{t:{for(N($),m=n(d);m!==null&&!(m.expirationTime>$&&le());){var ue=m.callback;if(typeof ue=="function"){m.callback=null,y=m.priorityLevel;var Ae=ue(m.expirationTime<=$);if($=e.unstable_now(),typeof Ae=="function"){m.callback=Ae,N($),K=!0;break t}m===n(d)&&a(d),N($)}else a(d);m=n(d)}if(m!==null)K=!0;else{var Ne=n(h);Ne!==null&&ve(D,Ne.startTime-$),K=!1}}break e}finally{m=null,y=oe,b=!1}K=void 0}}finally{K?ae():L=!1}}}var ae;if(typeof k=="function")ae=function(){k(te)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,ge=se.port2;se.port1.onmessage=te,ae=function(){ge.postMessage(null)}}else ae=function(){j(te,0)};function ve($,K){Y=j(function(){$(e.unstable_now())},K)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function($){$.callback=null},e.unstable_forceFrameRate=function($){0>$||125<$||(F=0<$?Math.floor(1e3/$):5)},e.unstable_getCurrentPriorityLevel=function(){return y},e.unstable_next=function($){switch(y){case 1:case 2:case 3:var K=3;break;default:K=y}var oe=y;y=K;try{return $()}finally{y=oe}},e.unstable_requestPaint=function(){w=!0},e.unstable_runWithPriority=function($,K){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var oe=y;y=$;try{return K()}finally{y=oe}},e.unstable_scheduleCallback=function($,K,oe){var ue=e.unstable_now();switch(typeof oe=="object"&&oe!==null?(oe=oe.delay,oe=typeof oe=="number"&&0<oe?ue+oe:ue):oe=ue,$){case 1:var Ae=-1;break;case 2:Ae=250;break;case 5:Ae=1073741823;break;case 4:Ae=1e4;break;default:Ae=5e3}return Ae=oe+Ae,$={id:p++,callback:K,priorityLevel:$,startTime:oe,expirationTime:Ae,sortIndex:-1},oe>ue?($.sortIndex=oe,t(h,$),n(d)===null&&$===n(h)&&(E?(M(Y),Y=-1):E=!0,ve(D,oe-ue))):($.sortIndex=Ae,t(d,$),A||b||(A=!0,L||(L=!0,ae()))),$},e.unstable_shouldYield=le,e.unstable_wrapCallback=function($){var K=y;return function(){var oe=y;y=K;try{return $.apply(this,arguments)}finally{y=oe}}}})(xp)),xp}var Z1;function i3(){return Z1||(Z1=1,bp.exports=a3()),bp.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q1;function o3(){if(Q1)return Yl;Q1=1;var e=i3(),t=yf(),n=uA();function a(r){var i="https://react.dev/errors/"+r;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)i+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+r+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(r){return!(!r||r.nodeType!==1&&r.nodeType!==9&&r.nodeType!==11)}function u(r){var i=r,l=r;if(r.alternate)for(;i.return;)i=i.return;else{r=i;do i=r,(i.flags&4098)!==0&&(l=i.return),r=i.return;while(r)}return i.tag===3?l:null}function c(r){if(r.tag===13){var i=r.memoizedState;if(i===null&&(r=r.alternate,r!==null&&(i=r.memoizedState)),i!==null)return i.dehydrated}return null}function f(r){if(u(r)!==r)throw Error(a(188))}function d(r){var i=r.alternate;if(!i){if(i=u(r),i===null)throw Error(a(188));return i!==r?null:r}for(var l=r,s=i;;){var g=l.return;if(g===null)break;var v=g.alternate;if(v===null){if(s=g.return,s!==null){l=s;continue}break}if(g.child===v.child){for(v=g.child;v;){if(v===l)return f(g),r;if(v===s)return f(g),i;v=v.sibling}throw Error(a(188))}if(l.return!==s.return)l=g,s=v;else{for(var T=!1,C=g.child;C;){if(C===l){T=!0,l=g,s=v;break}if(C===s){T=!0,s=g,l=v;break}C=C.sibling}if(!T){for(C=v.child;C;){if(C===l){T=!0,l=v,s=g;break}if(C===s){T=!0,s=v,l=g;break}C=C.sibling}if(!T)throw Error(a(189))}}if(l.alternate!==s)throw Error(a(190))}if(l.tag!==3)throw Error(a(188));return l.stateNode.current===l?r:i}function h(r){var i=r.tag;if(i===5||i===26||i===27||i===6)return r;for(r=r.child;r!==null;){if(i=h(r),i!==null)return i;r=r.sibling}return null}var p=Object.assign,m=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),A=Symbol.for("react.fragment"),E=Symbol.for("react.strict_mode"),w=Symbol.for("react.profiler"),j=Symbol.for("react.provider"),M=Symbol.for("react.consumer"),k=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),D=Symbol.for("react.suspense"),L=Symbol.for("react.suspense_list"),Y=Symbol.for("react.memo"),F=Symbol.for("react.lazy"),W=Symbol.for("react.activity"),le=Symbol.for("react.memo_cache_sentinel"),te=Symbol.iterator;function ae(r){return r===null||typeof r!="object"?null:(r=te&&r[te]||r["@@iterator"],typeof r=="function"?r:null)}var se=Symbol.for("react.client.reference");function ge(r){if(r==null)return null;if(typeof r=="function")return r.$$typeof===se?null:r.displayName||r.name||null;if(typeof r=="string")return r;switch(r){case A:return"Fragment";case w:return"Profiler";case E:return"StrictMode";case D:return"Suspense";case L:return"SuspenseList";case W:return"Activity"}if(typeof r=="object")switch(r.$$typeof){case b:return"Portal";case k:return(r.displayName||"Context")+".Provider";case M:return(r._context.displayName||"Context")+".Consumer";case N:var i=r.render;return r=r.displayName,r||(r=i.displayName||i.name||"",r=r!==""?"ForwardRef("+r+")":"ForwardRef"),r;case Y:return i=r.displayName||null,i!==null?i:ge(r.type)||"Memo";case F:i=r._payload,r=r._init;try{return ge(r(i))}catch{}}return null}var ve=Array.isArray,$=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},ue=[],Ae=-1;function Ne(r){return{current:r}}function Ce(r){0>Ae||(r.current=ue[Ae],ue[Ae]=null,Ae--)}function Te(r,i){Ae++,ue[Ae]=r.current,r.current=i}var Ge=Ne(null),Ie=Ne(null),qt=Ne(null),Vt=Ne(null);function Ft(r,i){switch(Te(qt,i),Te(Ie,r),Te(Ge,null),i.nodeType){case 9:case 11:r=(r=i.documentElement)&&(r=r.namespaceURI)?p1(r):0;break;default:if(r=i.tagName,i=i.namespaceURI)i=p1(i),r=g1(i,r);else switch(r){case"svg":r=1;break;case"math":r=2;break;default:r=0}}Ce(Ge),Te(Ge,r)}function ee(){Ce(Ge),Ce(Ie),Ce(qt)}function Se(r){r.memoizedState!==null&&Te(Vt,r);var i=Ge.current,l=g1(i,r.type);i!==l&&(Te(Ie,r),Te(Ge,l))}function je(r){Ie.current===r&&(Ce(Ge),Ce(Ie)),Vt.current===r&&(Ce(Vt),$l._currentValue=oe)}var z=Object.prototype.hasOwnProperty,Q=e.unstable_scheduleCallback,H=e.unstable_cancelCallback,X=e.unstable_shouldYield,ne=e.unstable_requestPaint,re=e.unstable_now,ie=e.unstable_getCurrentPriorityLevel,Oe=e.unstable_ImmediatePriority,he=e.unstable_UserBlockingPriority,de=e.unstable_NormalPriority,Pe=e.unstable_LowPriority,He=e.unstable_IdlePriority,Re=e.log,Le=e.unstable_setDisableYieldValue,xe=null,_e=null;function Ye(r){if(typeof Re=="function"&&Le(r),_e&&typeof _e.setStrictMode=="function")try{_e.setStrictMode(xe,r)}catch{}}var ct=Math.clz32?Math.clz32:sa,ua=Math.log,Pt=Math.LN2;function sa(r){return r>>>=0,r===0?32:31-(ua(r)/Pt|0)|0}var Er=256,Xn=4194304;function Vn(r){var i=r&42;if(i!==0)return i;switch(r&-r){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return r&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return r}}function ut(r,i,l){var s=r.pendingLanes;if(s===0)return 0;var g=0,v=r.suspendedLanes,T=r.pingedLanes;r=r.warmLanes;var C=s&134217727;return C!==0?(s=C&~v,s!==0?g=Vn(s):(T&=C,T!==0?g=Vn(T):l||(l=C&~r,l!==0&&(g=Vn(l))))):(C=s&~v,C!==0?g=Vn(C):T!==0?g=Vn(T):l||(l=s&~r,l!==0&&(g=Vn(l)))),g===0?0:i!==0&&i!==g&&(i&v)===0&&(v=g&-g,l=i&-i,v>=l||v===32&&(l&4194048)!==0)?i:g}function jn(r,i){return(r.pendingLanes&~(r.suspendedLanes&~r.pingedLanes)&i)===0}function nd(r,i){switch(r){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ci(){var r=Er;return Er<<=1,(Er&4194048)===0&&(Er=256),r}function W0(){var r=Xn;return Xn<<=1,(Xn&62914560)===0&&(Xn=4194304),r}function rd(r){for(var i=[],l=0;31>l;l++)i.push(r);return i}function Xo(r,i){r.pendingLanes|=i,i!==268435456&&(r.suspendedLanes=0,r.pingedLanes=0,r.warmLanes=0)}function x6(r,i,l,s,g,v){var T=r.pendingLanes;r.pendingLanes=l,r.suspendedLanes=0,r.pingedLanes=0,r.warmLanes=0,r.expiredLanes&=l,r.entangledLanes&=l,r.errorRecoveryDisabledLanes&=l,r.shellSuspendCounter=0;var C=r.entanglements,_=r.expirationTimes,U=r.hiddenUpdates;for(l=T&~l;0<l;){var V=31-ct(l),J=1<<V;C[V]=0,_[V]=-1;var I=U[V];if(I!==null)for(U[V]=null,V=0;V<I.length;V++){var q=I[V];q!==null&&(q.lane&=-536870913)}l&=~J}s!==0&&J0(r,s,0),v!==0&&g===0&&r.tag!==0&&(r.suspendedLanes|=v&~(T&~i))}function J0(r,i,l){r.pendingLanes|=i,r.suspendedLanes&=~i;var s=31-ct(i);r.entangledLanes|=i,r.entanglements[s]=r.entanglements[s]|1073741824|l&4194090}function ey(r,i){var l=r.entangledLanes|=i;for(r=r.entanglements;l;){var s=31-ct(l),g=1<<s;g&i|r[s]&i&&(r[s]|=i),l&=~g}}function ad(r){switch(r){case 2:r=1;break;case 8:r=4;break;case 32:r=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:r=128;break;case 268435456:r=134217728;break;default:r=0}return r}function id(r){return r&=-r,2<r?8<r?(r&134217727)!==0?32:268435456:8:2}function ty(){var r=K.p;return r!==0?r:(r=window.event,r===void 0?32:P1(r.type))}function w6(r,i){var l=K.p;try{return K.p=r,i()}finally{K.p=l}}var ca=Math.random().toString(36).slice(2),Ht="__reactFiber$"+ca,tn="__reactProps$"+ca,Mi="__reactContainer$"+ca,od="__reactEvents$"+ca,S6="__reactListeners$"+ca,E6="__reactHandles$"+ca,ny="__reactResources$"+ca,Vo="__reactMarker$"+ca;function ld(r){delete r[Ht],delete r[tn],delete r[od],delete r[S6],delete r[E6]}function ki(r){var i=r[Ht];if(i)return i;for(var l=r.parentNode;l;){if(i=l[Mi]||l[Ht]){if(l=i.alternate,i.child!==null||l!==null&&l.child!==null)for(r=b1(r);r!==null;){if(l=r[Ht])return l;r=b1(r)}return i}r=l,l=r.parentNode}return null}function _i(r){if(r=r[Ht]||r[Mi]){var i=r.tag;if(i===5||i===6||i===13||i===26||i===27||i===3)return r}return null}function Fo(r){var i=r.tag;if(i===5||i===26||i===27||i===6)return r.stateNode;throw Error(a(33))}function Di(r){var i=r[ny];return i||(i=r[ny]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function jt(r){r[Vo]=!0}var ry=new Set,ay={};function Ga(r,i){zi(r,i),zi(r+"Capture",i)}function zi(r,i){for(ay[r]=i,r=0;r<i.length;r++)ry.add(i[r])}var A6=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),iy={},oy={};function O6(r){return z.call(oy,r)?!0:z.call(iy,r)?!1:A6.test(r)?oy[r]=!0:(iy[r]=!0,!1)}function Nu(r,i,l){if(O6(i))if(l===null)r.removeAttribute(i);else{switch(typeof l){case"undefined":case"function":case"symbol":r.removeAttribute(i);return;case"boolean":var s=i.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){r.removeAttribute(i);return}}r.setAttribute(i,""+l)}}function Ru(r,i,l){if(l===null)r.removeAttribute(i);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":r.removeAttribute(i);return}r.setAttribute(i,""+l)}}function Ar(r,i,l,s){if(s===null)r.removeAttribute(l);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":r.removeAttribute(l);return}r.setAttributeNS(i,l,""+s)}}var ud,ly;function Pi(r){if(ud===void 0)try{throw Error()}catch(l){var i=l.stack.trim().match(/\n( *(at )?)/);ud=i&&i[1]||"",ly=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ud+r+ly}var sd=!1;function cd(r,i){if(!r||sd)return"";sd=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(i){var J=function(){throw Error()};if(Object.defineProperty(J.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(J,[])}catch(q){var I=q}Reflect.construct(r,[],J)}else{try{J.call()}catch(q){I=q}r.call(J.prototype)}}else{try{throw Error()}catch(q){I=q}(J=r())&&typeof J.catch=="function"&&J.catch(function(){})}}catch(q){if(q&&I&&typeof q.stack=="string")return[q.stack,I.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var g=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");g&&g.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var v=s.DetermineComponentFrameRoot(),T=v[0],C=v[1];if(T&&C){var _=T.split(`
`),U=C.split(`
`);for(g=s=0;s<_.length&&!_[s].includes("DetermineComponentFrameRoot");)s++;for(;g<U.length&&!U[g].includes("DetermineComponentFrameRoot");)g++;if(s===_.length||g===U.length)for(s=_.length-1,g=U.length-1;1<=s&&0<=g&&_[s]!==U[g];)g--;for(;1<=s&&0<=g;s--,g--)if(_[s]!==U[g]){if(s!==1||g!==1)do if(s--,g--,0>g||_[s]!==U[g]){var V=`
`+_[s].replace(" at new "," at ");return r.displayName&&V.includes("<anonymous>")&&(V=V.replace("<anonymous>",r.displayName)),V}while(1<=s&&0<=g);break}}}finally{sd=!1,Error.prepareStackTrace=l}return(l=r?r.displayName||r.name:"")?Pi(l):""}function T6(r){switch(r.tag){case 26:case 27:case 5:return Pi(r.type);case 16:return Pi("Lazy");case 13:return Pi("Suspense");case 19:return Pi("SuspenseList");case 0:case 15:return cd(r.type,!1);case 11:return cd(r.type.render,!1);case 1:return cd(r.type,!0);case 31:return Pi("Activity");default:return""}}function uy(r){try{var i="";do i+=T6(r),r=r.return;while(r);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}function Cn(r){switch(typeof r){case"bigint":case"boolean":case"number":case"string":case"undefined":return r;case"object":return r;default:return""}}function sy(r){var i=r.type;return(r=r.nodeName)&&r.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function j6(r){var i=sy(r)?"checked":"value",l=Object.getOwnPropertyDescriptor(r.constructor.prototype,i),s=""+r[i];if(!r.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var g=l.get,v=l.set;return Object.defineProperty(r,i,{configurable:!0,get:function(){return g.call(this)},set:function(T){s=""+T,v.call(this,T)}}),Object.defineProperty(r,i,{enumerable:l.enumerable}),{getValue:function(){return s},setValue:function(T){s=""+T},stopTracking:function(){r._valueTracker=null,delete r[i]}}}}function $u(r){r._valueTracker||(r._valueTracker=j6(r))}function cy(r){if(!r)return!1;var i=r._valueTracker;if(!i)return!0;var l=i.getValue(),s="";return r&&(s=sy(r)?r.checked?"true":"false":r.value),r=s,r!==l?(i.setValue(r),!0):!1}function Lu(r){if(r=r||(typeof document<"u"?document:void 0),typeof r>"u")return null;try{return r.activeElement||r.body}catch{return r.body}}var C6=/[\n"\\]/g;function Mn(r){return r.replace(C6,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function fd(r,i,l,s,g,v,T,C){r.name="",T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?r.type=T:r.removeAttribute("type"),i!=null?T==="number"?(i===0&&r.value===""||r.value!=i)&&(r.value=""+Cn(i)):r.value!==""+Cn(i)&&(r.value=""+Cn(i)):T!=="submit"&&T!=="reset"||r.removeAttribute("value"),i!=null?dd(r,T,Cn(i)):l!=null?dd(r,T,Cn(l)):s!=null&&r.removeAttribute("value"),g==null&&v!=null&&(r.defaultChecked=!!v),g!=null&&(r.checked=g&&typeof g!="function"&&typeof g!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?r.name=""+Cn(C):r.removeAttribute("name")}function fy(r,i,l,s,g,v,T,C){if(v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(r.type=v),i!=null||l!=null){if(!(v!=="submit"&&v!=="reset"||i!=null))return;l=l!=null?""+Cn(l):"",i=i!=null?""+Cn(i):l,C||i===r.value||(r.value=i),r.defaultValue=i}s=s??g,s=typeof s!="function"&&typeof s!="symbol"&&!!s,r.checked=C?r.checked:!!s,r.defaultChecked=!!s,T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"&&(r.name=T)}function dd(r,i,l){i==="number"&&Lu(r.ownerDocument)===r||r.defaultValue===""+l||(r.defaultValue=""+l)}function Ni(r,i,l,s){if(r=r.options,i){i={};for(var g=0;g<l.length;g++)i["$"+l[g]]=!0;for(l=0;l<r.length;l++)g=i.hasOwnProperty("$"+r[l].value),r[l].selected!==g&&(r[l].selected=g),g&&s&&(r[l].defaultSelected=!0)}else{for(l=""+Cn(l),i=null,g=0;g<r.length;g++){if(r[g].value===l){r[g].selected=!0,s&&(r[g].defaultSelected=!0);return}i!==null||r[g].disabled||(i=r[g])}i!==null&&(i.selected=!0)}}function dy(r,i,l){if(i!=null&&(i=""+Cn(i),i!==r.value&&(r.value=i),l==null)){r.defaultValue!==i&&(r.defaultValue=i);return}r.defaultValue=l!=null?""+Cn(l):""}function hy(r,i,l,s){if(i==null){if(s!=null){if(l!=null)throw Error(a(92));if(ve(s)){if(1<s.length)throw Error(a(93));s=s[0]}l=s}l==null&&(l=""),i=l}l=Cn(i),r.defaultValue=l,s=r.textContent,s===l&&s!==""&&s!==null&&(r.value=s)}function Ri(r,i){if(i){var l=r.firstChild;if(l&&l===r.lastChild&&l.nodeType===3){l.nodeValue=i;return}}r.textContent=i}var M6=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function py(r,i,l){var s=i.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?s?r.setProperty(i,""):i==="float"?r.cssFloat="":r[i]="":s?r.setProperty(i,l):typeof l!="number"||l===0||M6.has(i)?i==="float"?r.cssFloat=l:r[i]=(""+l).trim():r[i]=l+"px"}function gy(r,i,l){if(i!=null&&typeof i!="object")throw Error(a(62));if(r=r.style,l!=null){for(var s in l)!l.hasOwnProperty(s)||i!=null&&i.hasOwnProperty(s)||(s.indexOf("--")===0?r.setProperty(s,""):s==="float"?r.cssFloat="":r[s]="");for(var g in i)s=i[g],i.hasOwnProperty(g)&&l[g]!==s&&py(r,g,s)}else for(var v in i)i.hasOwnProperty(v)&&py(r,v,i[v])}function hd(r){if(r.indexOf("-")===-1)return!1;switch(r){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var k6=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),_6=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Bu(r){return _6.test(""+r)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":r}var pd=null;function gd(r){return r=r.target||r.srcElement||window,r.correspondingUseElement&&(r=r.correspondingUseElement),r.nodeType===3?r.parentNode:r}var $i=null,Li=null;function my(r){var i=_i(r);if(i&&(r=i.stateNode)){var l=r[tn]||null;e:switch(r=i.stateNode,i.type){case"input":if(fd(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),i=l.name,l.type==="radio"&&i!=null){for(l=r;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+Mn(""+i)+'"][type="radio"]'),i=0;i<l.length;i++){var s=l[i];if(s!==r&&s.form===r.form){var g=s[tn]||null;if(!g)throw Error(a(90));fd(s,g.value,g.defaultValue,g.defaultValue,g.checked,g.defaultChecked,g.type,g.name)}}for(i=0;i<l.length;i++)s=l[i],s.form===r.form&&cy(s)}break e;case"textarea":dy(r,l.value,l.defaultValue);break e;case"select":i=l.value,i!=null&&Ni(r,!!l.multiple,i,!1)}}}var md=!1;function vy(r,i,l){if(md)return r(i,l);md=!0;try{var s=r(i);return s}finally{if(md=!1,($i!==null||Li!==null)&&(As(),$i&&(i=$i,r=Li,Li=$i=null,my(i),r)))for(i=0;i<r.length;i++)my(r[i])}}function Zo(r,i){var l=r.stateNode;if(l===null)return null;var s=l[tn]||null;if(s===null)return null;l=s[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(r=r.type,s=!(r==="button"||r==="input"||r==="select"||r==="textarea")),r=!s;break e;default:r=!1}if(r)return null;if(l&&typeof l!="function")throw Error(a(231,i,typeof l));return l}var Or=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),vd=!1;if(Or)try{var Qo={};Object.defineProperty(Qo,"passive",{get:function(){vd=!0}}),window.addEventListener("test",Qo,Qo),window.removeEventListener("test",Qo,Qo)}catch{vd=!1}var fa=null,yd=null,Uu=null;function yy(){if(Uu)return Uu;var r,i=yd,l=i.length,s,g="value"in fa?fa.value:fa.textContent,v=g.length;for(r=0;r<l&&i[r]===g[r];r++);var T=l-r;for(s=1;s<=T&&i[l-s]===g[v-s];s++);return Uu=g.slice(r,1<s?1-s:void 0)}function Iu(r){var i=r.keyCode;return"charCode"in r?(r=r.charCode,r===0&&i===13&&(r=13)):r=i,r===10&&(r=13),32<=r||r===13?r:0}function qu(){return!0}function by(){return!1}function nn(r){function i(l,s,g,v,T){this._reactName=l,this._targetInst=g,this.type=s,this.nativeEvent=v,this.target=T,this.currentTarget=null;for(var C in r)r.hasOwnProperty(C)&&(l=r[C],this[C]=l?l(v):v[C]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?qu:by,this.isPropagationStopped=by,this}return p(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=qu)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=qu)},persist:function(){},isPersistent:qu}),i}var Ka={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(r){return r.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Hu=nn(Ka),Wo=p({},Ka,{view:0,detail:0}),D6=nn(Wo),bd,xd,Jo,Yu=p({},Wo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sd,button:0,buttons:0,relatedTarget:function(r){return r.relatedTarget===void 0?r.fromElement===r.srcElement?r.toElement:r.fromElement:r.relatedTarget},movementX:function(r){return"movementX"in r?r.movementX:(r!==Jo&&(Jo&&r.type==="mousemove"?(bd=r.screenX-Jo.screenX,xd=r.screenY-Jo.screenY):xd=bd=0,Jo=r),bd)},movementY:function(r){return"movementY"in r?r.movementY:xd}}),xy=nn(Yu),z6=p({},Yu,{dataTransfer:0}),P6=nn(z6),N6=p({},Wo,{relatedTarget:0}),wd=nn(N6),R6=p({},Ka,{animationName:0,elapsedTime:0,pseudoElement:0}),$6=nn(R6),L6=p({},Ka,{clipboardData:function(r){return"clipboardData"in r?r.clipboardData:window.clipboardData}}),B6=nn(L6),U6=p({},Ka,{data:0}),wy=nn(U6),I6={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},q6={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},H6={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Y6(r){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(r):(r=H6[r])?!!i[r]:!1}function Sd(){return Y6}var G6=p({},Wo,{key:function(r){if(r.key){var i=I6[r.key]||r.key;if(i!=="Unidentified")return i}return r.type==="keypress"?(r=Iu(r),r===13?"Enter":String.fromCharCode(r)):r.type==="keydown"||r.type==="keyup"?q6[r.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sd,charCode:function(r){return r.type==="keypress"?Iu(r):0},keyCode:function(r){return r.type==="keydown"||r.type==="keyup"?r.keyCode:0},which:function(r){return r.type==="keypress"?Iu(r):r.type==="keydown"||r.type==="keyup"?r.keyCode:0}}),K6=nn(G6),X6=p({},Yu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Sy=nn(X6),V6=p({},Wo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sd}),F6=nn(V6),Z6=p({},Ka,{propertyName:0,elapsedTime:0,pseudoElement:0}),Q6=nn(Z6),W6=p({},Yu,{deltaX:function(r){return"deltaX"in r?r.deltaX:"wheelDeltaX"in r?-r.wheelDeltaX:0},deltaY:function(r){return"deltaY"in r?r.deltaY:"wheelDeltaY"in r?-r.wheelDeltaY:"wheelDelta"in r?-r.wheelDelta:0},deltaZ:0,deltaMode:0}),J6=nn(W6),eM=p({},Ka,{newState:0,oldState:0}),tM=nn(eM),nM=[9,13,27,32],Ed=Or&&"CompositionEvent"in window,el=null;Or&&"documentMode"in document&&(el=document.documentMode);var rM=Or&&"TextEvent"in window&&!el,Ey=Or&&(!Ed||el&&8<el&&11>=el),Ay=" ",Oy=!1;function Ty(r,i){switch(r){case"keyup":return nM.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jy(r){return r=r.detail,typeof r=="object"&&"data"in r?r.data:null}var Bi=!1;function aM(r,i){switch(r){case"compositionend":return jy(i);case"keypress":return i.which!==32?null:(Oy=!0,Ay);case"textInput":return r=i.data,r===Ay&&Oy?null:r;default:return null}}function iM(r,i){if(Bi)return r==="compositionend"||!Ed&&Ty(r,i)?(r=yy(),Uu=yd=fa=null,Bi=!1,r):null;switch(r){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Ey&&i.locale!=="ko"?null:i.data;default:return null}}var oM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cy(r){var i=r&&r.nodeName&&r.nodeName.toLowerCase();return i==="input"?!!oM[r.type]:i==="textarea"}function My(r,i,l,s){$i?Li?Li.push(s):Li=[s]:$i=s,i=ks(i,"onChange"),0<i.length&&(l=new Hu("onChange","change",null,l,s),r.push({event:l,listeners:i}))}var tl=null,nl=null;function lM(r){s1(r,0)}function Gu(r){var i=Fo(r);if(cy(i))return r}function ky(r,i){if(r==="change")return i}var _y=!1;if(Or){var Ad;if(Or){var Od="oninput"in document;if(!Od){var Dy=document.createElement("div");Dy.setAttribute("oninput","return;"),Od=typeof Dy.oninput=="function"}Ad=Od}else Ad=!1;_y=Ad&&(!document.documentMode||9<document.documentMode)}function zy(){tl&&(tl.detachEvent("onpropertychange",Py),nl=tl=null)}function Py(r){if(r.propertyName==="value"&&Gu(nl)){var i=[];My(i,nl,r,gd(r)),vy(lM,i)}}function uM(r,i,l){r==="focusin"?(zy(),tl=i,nl=l,tl.attachEvent("onpropertychange",Py)):r==="focusout"&&zy()}function sM(r){if(r==="selectionchange"||r==="keyup"||r==="keydown")return Gu(nl)}function cM(r,i){if(r==="click")return Gu(i)}function fM(r,i){if(r==="input"||r==="change")return Gu(i)}function dM(r,i){return r===i&&(r!==0||1/r===1/i)||r!==r&&i!==i}var fn=typeof Object.is=="function"?Object.is:dM;function rl(r,i){if(fn(r,i))return!0;if(typeof r!="object"||r===null||typeof i!="object"||i===null)return!1;var l=Object.keys(r),s=Object.keys(i);if(l.length!==s.length)return!1;for(s=0;s<l.length;s++){var g=l[s];if(!z.call(i,g)||!fn(r[g],i[g]))return!1}return!0}function Ny(r){for(;r&&r.firstChild;)r=r.firstChild;return r}function Ry(r,i){var l=Ny(r);r=0;for(var s;l;){if(l.nodeType===3){if(s=r+l.textContent.length,r<=i&&s>=i)return{node:l,offset:i-r};r=s}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Ny(l)}}function $y(r,i){return r&&i?r===i?!0:r&&r.nodeType===3?!1:i&&i.nodeType===3?$y(r,i.parentNode):"contains"in r?r.contains(i):r.compareDocumentPosition?!!(r.compareDocumentPosition(i)&16):!1:!1}function Ly(r){r=r!=null&&r.ownerDocument!=null&&r.ownerDocument.defaultView!=null?r.ownerDocument.defaultView:window;for(var i=Lu(r.document);i instanceof r.HTMLIFrameElement;){try{var l=typeof i.contentWindow.location.href=="string"}catch{l=!1}if(l)r=i.contentWindow;else break;i=Lu(r.document)}return i}function Td(r){var i=r&&r.nodeName&&r.nodeName.toLowerCase();return i&&(i==="input"&&(r.type==="text"||r.type==="search"||r.type==="tel"||r.type==="url"||r.type==="password")||i==="textarea"||r.contentEditable==="true")}var hM=Or&&"documentMode"in document&&11>=document.documentMode,Ui=null,jd=null,al=null,Cd=!1;function By(r,i,l){var s=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Cd||Ui==null||Ui!==Lu(s)||(s=Ui,"selectionStart"in s&&Td(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),al&&rl(al,s)||(al=s,s=ks(jd,"onSelect"),0<s.length&&(i=new Hu("onSelect","select",null,i,l),r.push({event:i,listeners:s}),i.target=Ui)))}function Xa(r,i){var l={};return l[r.toLowerCase()]=i.toLowerCase(),l["Webkit"+r]="webkit"+i,l["Moz"+r]="moz"+i,l}var Ii={animationend:Xa("Animation","AnimationEnd"),animationiteration:Xa("Animation","AnimationIteration"),animationstart:Xa("Animation","AnimationStart"),transitionrun:Xa("Transition","TransitionRun"),transitionstart:Xa("Transition","TransitionStart"),transitioncancel:Xa("Transition","TransitionCancel"),transitionend:Xa("Transition","TransitionEnd")},Md={},Uy={};Or&&(Uy=document.createElement("div").style,"AnimationEvent"in window||(delete Ii.animationend.animation,delete Ii.animationiteration.animation,delete Ii.animationstart.animation),"TransitionEvent"in window||delete Ii.transitionend.transition);function Va(r){if(Md[r])return Md[r];if(!Ii[r])return r;var i=Ii[r],l;for(l in i)if(i.hasOwnProperty(l)&&l in Uy)return Md[r]=i[l];return r}var Iy=Va("animationend"),qy=Va("animationiteration"),Hy=Va("animationstart"),pM=Va("transitionrun"),gM=Va("transitionstart"),mM=Va("transitioncancel"),Yy=Va("transitionend"),Gy=new Map,kd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");kd.push("scrollEnd");function Fn(r,i){Gy.set(r,i),Ga(i,[r])}var Ky=new WeakMap;function kn(r,i){if(typeof r=="object"&&r!==null){var l=Ky.get(r);return l!==void 0?l:(i={value:r,source:i,stack:uy(i)},Ky.set(r,i),i)}return{value:r,source:i,stack:uy(i)}}var _n=[],qi=0,_d=0;function Ku(){for(var r=qi,i=_d=qi=0;i<r;){var l=_n[i];_n[i++]=null;var s=_n[i];_n[i++]=null;var g=_n[i];_n[i++]=null;var v=_n[i];if(_n[i++]=null,s!==null&&g!==null){var T=s.pending;T===null?g.next=g:(g.next=T.next,T.next=g),s.pending=g}v!==0&&Xy(l,g,v)}}function Xu(r,i,l,s){_n[qi++]=r,_n[qi++]=i,_n[qi++]=l,_n[qi++]=s,_d|=s,r.lanes|=s,r=r.alternate,r!==null&&(r.lanes|=s)}function Dd(r,i,l,s){return Xu(r,i,l,s),Vu(r)}function Hi(r,i){return Xu(r,null,null,i),Vu(r)}function Xy(r,i,l){r.lanes|=l;var s=r.alternate;s!==null&&(s.lanes|=l);for(var g=!1,v=r.return;v!==null;)v.childLanes|=l,s=v.alternate,s!==null&&(s.childLanes|=l),v.tag===22&&(r=v.stateNode,r===null||r._visibility&1||(g=!0)),r=v,v=v.return;return r.tag===3?(v=r.stateNode,g&&i!==null&&(g=31-ct(l),r=v.hiddenUpdates,s=r[g],s===null?r[g]=[i]:s.push(i),i.lane=l|536870912),v):null}function Vu(r){if(50<Ml)throw Ml=0,Lh=null,Error(a(185));for(var i=r.return;i!==null;)r=i,i=r.return;return r.tag===3?r.stateNode:null}var Yi={};function vM(r,i,l,s){this.tag=r,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function dn(r,i,l,s){return new vM(r,i,l,s)}function zd(r){return r=r.prototype,!(!r||!r.isReactComponent)}function Tr(r,i){var l=r.alternate;return l===null?(l=dn(r.tag,i,r.key,r.mode),l.elementType=r.elementType,l.type=r.type,l.stateNode=r.stateNode,l.alternate=r,r.alternate=l):(l.pendingProps=i,l.type=r.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=r.flags&65011712,l.childLanes=r.childLanes,l.lanes=r.lanes,l.child=r.child,l.memoizedProps=r.memoizedProps,l.memoizedState=r.memoizedState,l.updateQueue=r.updateQueue,i=r.dependencies,l.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},l.sibling=r.sibling,l.index=r.index,l.ref=r.ref,l.refCleanup=r.refCleanup,l}function Vy(r,i){r.flags&=65011714;var l=r.alternate;return l===null?(r.childLanes=0,r.lanes=i,r.child=null,r.subtreeFlags=0,r.memoizedProps=null,r.memoizedState=null,r.updateQueue=null,r.dependencies=null,r.stateNode=null):(r.childLanes=l.childLanes,r.lanes=l.lanes,r.child=l.child,r.subtreeFlags=0,r.deletions=null,r.memoizedProps=l.memoizedProps,r.memoizedState=l.memoizedState,r.updateQueue=l.updateQueue,r.type=l.type,i=l.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),r}function Fu(r,i,l,s,g,v){var T=0;if(s=r,typeof r=="function")zd(r)&&(T=1);else if(typeof r=="string")T=bk(r,l,Ge.current)?26:r==="html"||r==="head"||r==="body"?27:5;else e:switch(r){case W:return r=dn(31,l,i,g),r.elementType=W,r.lanes=v,r;case A:return Fa(l.children,g,v,i);case E:T=8,g|=24;break;case w:return r=dn(12,l,i,g|2),r.elementType=w,r.lanes=v,r;case D:return r=dn(13,l,i,g),r.elementType=D,r.lanes=v,r;case L:return r=dn(19,l,i,g),r.elementType=L,r.lanes=v,r;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case j:case k:T=10;break e;case M:T=9;break e;case N:T=11;break e;case Y:T=14;break e;case F:T=16,s=null;break e}T=29,l=Error(a(130,r===null?"null":typeof r,"")),s=null}return i=dn(T,l,i,g),i.elementType=r,i.type=s,i.lanes=v,i}function Fa(r,i,l,s){return r=dn(7,r,s,i),r.lanes=l,r}function Pd(r,i,l){return r=dn(6,r,null,i),r.lanes=l,r}function Nd(r,i,l){return i=dn(4,r.children!==null?r.children:[],r.key,i),i.lanes=l,i.stateNode={containerInfo:r.containerInfo,pendingChildren:null,implementation:r.implementation},i}var Gi=[],Ki=0,Zu=null,Qu=0,Dn=[],zn=0,Za=null,jr=1,Cr="";function Qa(r,i){Gi[Ki++]=Qu,Gi[Ki++]=Zu,Zu=r,Qu=i}function Fy(r,i,l){Dn[zn++]=jr,Dn[zn++]=Cr,Dn[zn++]=Za,Za=r;var s=jr;r=Cr;var g=32-ct(s)-1;s&=~(1<<g),l+=1;var v=32-ct(i)+g;if(30<v){var T=g-g%5;v=(s&(1<<T)-1).toString(32),s>>=T,g-=T,jr=1<<32-ct(i)+g|l<<g|s,Cr=v+r}else jr=1<<v|l<<g|s,Cr=r}function Rd(r){r.return!==null&&(Qa(r,1),Fy(r,1,0))}function $d(r){for(;r===Zu;)Zu=Gi[--Ki],Gi[Ki]=null,Qu=Gi[--Ki],Gi[Ki]=null;for(;r===Za;)Za=Dn[--zn],Dn[zn]=null,Cr=Dn[--zn],Dn[zn]=null,jr=Dn[--zn],Dn[zn]=null}var Zt=null,ft=null,qe=!1,Wa=null,lr=!1,Ld=Error(a(519));function Ja(r){var i=Error(a(418,""));throw ll(kn(i,r)),Ld}function Zy(r){var i=r.stateNode,l=r.type,s=r.memoizedProps;switch(i[Ht]=r,i[tn]=s,l){case"dialog":ze("cancel",i),ze("close",i);break;case"iframe":case"object":case"embed":ze("load",i);break;case"video":case"audio":for(l=0;l<_l.length;l++)ze(_l[l],i);break;case"source":ze("error",i);break;case"img":case"image":case"link":ze("error",i),ze("load",i);break;case"details":ze("toggle",i);break;case"input":ze("invalid",i),fy(i,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0),$u(i);break;case"select":ze("invalid",i);break;case"textarea":ze("invalid",i),hy(i,s.value,s.defaultValue,s.children),$u(i)}l=s.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||i.textContent===""+l||s.suppressHydrationWarning===!0||h1(i.textContent,l)?(s.popover!=null&&(ze("beforetoggle",i),ze("toggle",i)),s.onScroll!=null&&ze("scroll",i),s.onScrollEnd!=null&&ze("scrollend",i),s.onClick!=null&&(i.onclick=_s),i=!0):i=!1,i||Ja(r)}function Qy(r){for(Zt=r.return;Zt;)switch(Zt.tag){case 5:case 13:lr=!1;return;case 27:case 3:lr=!0;return;default:Zt=Zt.return}}function il(r){if(r!==Zt)return!1;if(!qe)return Qy(r),qe=!0,!1;var i=r.tag,l;if((l=i!==3&&i!==27)&&((l=i===5)&&(l=r.type,l=!(l!=="form"&&l!=="button")||ep(r.type,r.memoizedProps)),l=!l),l&&ft&&Ja(r),Qy(r),i===13){if(r=r.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(a(317));e:{for(r=r.nextSibling,i=0;r;){if(r.nodeType===8)if(l=r.data,l==="/$"){if(i===0){ft=Qn(r.nextSibling);break e}i--}else l!=="$"&&l!=="$!"&&l!=="$?"||i++;r=r.nextSibling}ft=null}}else i===27?(i=ft,ja(r.type)?(r=ap,ap=null,ft=r):ft=i):ft=Zt?Qn(r.stateNode.nextSibling):null;return!0}function ol(){ft=Zt=null,qe=!1}function Wy(){var r=Wa;return r!==null&&(on===null?on=r:on.push.apply(on,r),Wa=null),r}function ll(r){Wa===null?Wa=[r]:Wa.push(r)}var Bd=Ne(null),ei=null,Mr=null;function da(r,i,l){Te(Bd,i._currentValue),i._currentValue=l}function kr(r){r._currentValue=Bd.current,Ce(Bd)}function Ud(r,i,l){for(;r!==null;){var s=r.alternate;if((r.childLanes&i)!==i?(r.childLanes|=i,s!==null&&(s.childLanes|=i)):s!==null&&(s.childLanes&i)!==i&&(s.childLanes|=i),r===l)break;r=r.return}}function Id(r,i,l,s){var g=r.child;for(g!==null&&(g.return=r);g!==null;){var v=g.dependencies;if(v!==null){var T=g.child;v=v.firstContext;e:for(;v!==null;){var C=v;v=g;for(var _=0;_<i.length;_++)if(C.context===i[_]){v.lanes|=l,C=v.alternate,C!==null&&(C.lanes|=l),Ud(v.return,l,r),s||(T=null);break e}v=C.next}}else if(g.tag===18){if(T=g.return,T===null)throw Error(a(341));T.lanes|=l,v=T.alternate,v!==null&&(v.lanes|=l),Ud(T,l,r),T=null}else T=g.child;if(T!==null)T.return=g;else for(T=g;T!==null;){if(T===r){T=null;break}if(g=T.sibling,g!==null){g.return=T.return,T=g;break}T=T.return}g=T}}function ul(r,i,l,s){r=null;for(var g=i,v=!1;g!==null;){if(!v){if((g.flags&524288)!==0)v=!0;else if((g.flags&262144)!==0)break}if(g.tag===10){var T=g.alternate;if(T===null)throw Error(a(387));if(T=T.memoizedProps,T!==null){var C=g.type;fn(g.pendingProps.value,T.value)||(r!==null?r.push(C):r=[C])}}else if(g===Vt.current){if(T=g.alternate,T===null)throw Error(a(387));T.memoizedState.memoizedState!==g.memoizedState.memoizedState&&(r!==null?r.push($l):r=[$l])}g=g.return}r!==null&&Id(i,r,l,s),i.flags|=262144}function Wu(r){for(r=r.firstContext;r!==null;){if(!fn(r.context._currentValue,r.memoizedValue))return!0;r=r.next}return!1}function ti(r){ei=r,Mr=null,r=r.dependencies,r!==null&&(r.firstContext=null)}function Yt(r){return Jy(ei,r)}function Ju(r,i){return ei===null&&ti(r),Jy(r,i)}function Jy(r,i){var l=i._currentValue;if(i={context:i,memoizedValue:l,next:null},Mr===null){if(r===null)throw Error(a(308));Mr=i,r.dependencies={lanes:0,firstContext:i},r.flags|=524288}else Mr=Mr.next=i;return l}var yM=typeof AbortController<"u"?AbortController:function(){var r=[],i=this.signal={aborted:!1,addEventListener:function(l,s){r.push(s)}};this.abort=function(){i.aborted=!0,r.forEach(function(l){return l()})}},bM=e.unstable_scheduleCallback,xM=e.unstable_NormalPriority,xt={$$typeof:k,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function qd(){return{controller:new yM,data:new Map,refCount:0}}function sl(r){r.refCount--,r.refCount===0&&bM(xM,function(){r.controller.abort()})}var cl=null,Hd=0,Xi=0,Vi=null;function wM(r,i){if(cl===null){var l=cl=[];Hd=0,Xi=Gh(),Vi={status:"pending",value:void 0,then:function(s){l.push(s)}}}return Hd++,i.then(eb,eb),i}function eb(){if(--Hd===0&&cl!==null){Vi!==null&&(Vi.status="fulfilled");var r=cl;cl=null,Xi=0,Vi=null;for(var i=0;i<r.length;i++)(0,r[i])()}}function SM(r,i){var l=[],s={status:"pending",value:null,reason:null,then:function(g){l.push(g)}};return r.then(function(){s.status="fulfilled",s.value=i;for(var g=0;g<l.length;g++)(0,l[g])(i)},function(g){for(s.status="rejected",s.reason=g,g=0;g<l.length;g++)(0,l[g])(void 0)}),s}var tb=$.S;$.S=function(r,i){typeof i=="object"&&i!==null&&typeof i.then=="function"&&wM(r,i),tb!==null&&tb(r,i)};var ni=Ne(null);function Yd(){var r=ni.current;return r!==null?r:et.pooledCache}function es(r,i){i===null?Te(ni,ni.current):Te(ni,i.pool)}function nb(){var r=Yd();return r===null?null:{parent:xt._currentValue,pool:r}}var fl=Error(a(460)),rb=Error(a(474)),ts=Error(a(542)),Gd={then:function(){}};function ab(r){return r=r.status,r==="fulfilled"||r==="rejected"}function ns(){}function ib(r,i,l){switch(l=r[l],l===void 0?r.push(i):l!==i&&(i.then(ns,ns),i=l),i.status){case"fulfilled":return i.value;case"rejected":throw r=i.reason,lb(r),r;default:if(typeof i.status=="string")i.then(ns,ns);else{if(r=et,r!==null&&100<r.shellSuspendCounter)throw Error(a(482));r=i,r.status="pending",r.then(function(s){if(i.status==="pending"){var g=i;g.status="fulfilled",g.value=s}},function(s){if(i.status==="pending"){var g=i;g.status="rejected",g.reason=s}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw r=i.reason,lb(r),r}throw dl=i,fl}}var dl=null;function ob(){if(dl===null)throw Error(a(459));var r=dl;return dl=null,r}function lb(r){if(r===fl||r===ts)throw Error(a(483))}var ha=!1;function Kd(r){r.updateQueue={baseState:r.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Xd(r,i){r=r.updateQueue,i.updateQueue===r&&(i.updateQueue={baseState:r.baseState,firstBaseUpdate:r.firstBaseUpdate,lastBaseUpdate:r.lastBaseUpdate,shared:r.shared,callbacks:null})}function pa(r){return{lane:r,tag:0,payload:null,callback:null,next:null}}function ga(r,i,l){var s=r.updateQueue;if(s===null)return null;if(s=s.shared,(Ke&2)!==0){var g=s.pending;return g===null?i.next=i:(i.next=g.next,g.next=i),s.pending=i,i=Vu(r),Xy(r,null,l),i}return Xu(r,s,i,l),Vu(r)}function hl(r,i,l){if(i=i.updateQueue,i!==null&&(i=i.shared,(l&4194048)!==0)){var s=i.lanes;s&=r.pendingLanes,l|=s,i.lanes=l,ey(r,l)}}function Vd(r,i){var l=r.updateQueue,s=r.alternate;if(s!==null&&(s=s.updateQueue,l===s)){var g=null,v=null;if(l=l.firstBaseUpdate,l!==null){do{var T={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};v===null?g=v=T:v=v.next=T,l=l.next}while(l!==null);v===null?g=v=i:v=v.next=i}else g=v=i;l={baseState:s.baseState,firstBaseUpdate:g,lastBaseUpdate:v,shared:s.shared,callbacks:s.callbacks},r.updateQueue=l;return}r=l.lastBaseUpdate,r===null?l.firstBaseUpdate=i:r.next=i,l.lastBaseUpdate=i}var Fd=!1;function pl(){if(Fd){var r=Vi;if(r!==null)throw r}}function gl(r,i,l,s){Fd=!1;var g=r.updateQueue;ha=!1;var v=g.firstBaseUpdate,T=g.lastBaseUpdate,C=g.shared.pending;if(C!==null){g.shared.pending=null;var _=C,U=_.next;_.next=null,T===null?v=U:T.next=U,T=_;var V=r.alternate;V!==null&&(V=V.updateQueue,C=V.lastBaseUpdate,C!==T&&(C===null?V.firstBaseUpdate=U:C.next=U,V.lastBaseUpdate=_))}if(v!==null){var J=g.baseState;T=0,V=U=_=null,C=v;do{var I=C.lane&-536870913,q=I!==C.lane;if(q?($e&I)===I:(s&I)===I){I!==0&&I===Xi&&(Fd=!0),V!==null&&(V=V.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});e:{var Ee=r,ye=C;I=i;var Qe=l;switch(ye.tag){case 1:if(Ee=ye.payload,typeof Ee=="function"){J=Ee.call(Qe,J,I);break e}J=Ee;break e;case 3:Ee.flags=Ee.flags&-65537|128;case 0:if(Ee=ye.payload,I=typeof Ee=="function"?Ee.call(Qe,J,I):Ee,I==null)break e;J=p({},J,I);break e;case 2:ha=!0}}I=C.callback,I!==null&&(r.flags|=64,q&&(r.flags|=8192),q=g.callbacks,q===null?g.callbacks=[I]:q.push(I))}else q={lane:I,tag:C.tag,payload:C.payload,callback:C.callback,next:null},V===null?(U=V=q,_=J):V=V.next=q,T|=I;if(C=C.next,C===null){if(C=g.shared.pending,C===null)break;q=C,C=q.next,q.next=null,g.lastBaseUpdate=q,g.shared.pending=null}}while(!0);V===null&&(_=J),g.baseState=_,g.firstBaseUpdate=U,g.lastBaseUpdate=V,v===null&&(g.shared.lanes=0),Ea|=T,r.lanes=T,r.memoizedState=J}}function ub(r,i){if(typeof r!="function")throw Error(a(191,r));r.call(i)}function sb(r,i){var l=r.callbacks;if(l!==null)for(r.callbacks=null,r=0;r<l.length;r++)ub(l[r],i)}var Fi=Ne(null),rs=Ne(0);function cb(r,i){r=$r,Te(rs,r),Te(Fi,i),$r=r|i.baseLanes}function Zd(){Te(rs,$r),Te(Fi,Fi.current)}function Qd(){$r=rs.current,Ce(Fi),Ce(rs)}var ma=0,Me=null,Fe=null,vt=null,as=!1,Zi=!1,ri=!1,is=0,ml=0,Qi=null,EM=0;function pt(){throw Error(a(321))}function Wd(r,i){if(i===null)return!1;for(var l=0;l<i.length&&l<r.length;l++)if(!fn(r[l],i[l]))return!1;return!0}function Jd(r,i,l,s,g,v){return ma=v,Me=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,$.H=r===null||r.memoizedState===null?Xb:Vb,ri=!1,v=l(s,g),ri=!1,Zi&&(v=db(i,l,s,g)),fb(r),v}function fb(r){$.H=fs;var i=Fe!==null&&Fe.next!==null;if(ma=0,vt=Fe=Me=null,as=!1,ml=0,Qi=null,i)throw Error(a(300));r===null||Ct||(r=r.dependencies,r!==null&&Wu(r)&&(Ct=!0))}function db(r,i,l,s){Me=r;var g=0;do{if(Zi&&(Qi=null),ml=0,Zi=!1,25<=g)throw Error(a(301));if(g+=1,vt=Fe=null,r.updateQueue!=null){var v=r.updateQueue;v.lastEffect=null,v.events=null,v.stores=null,v.memoCache!=null&&(v.memoCache.index=0)}$.H=kM,v=i(l,s)}while(Zi);return v}function AM(){var r=$.H,i=r.useState()[0];return i=typeof i.then=="function"?vl(i):i,r=r.useState()[0],(Fe!==null?Fe.memoizedState:null)!==r&&(Me.flags|=1024),i}function eh(){var r=is!==0;return is=0,r}function th(r,i,l){i.updateQueue=r.updateQueue,i.flags&=-2053,r.lanes&=~l}function nh(r){if(as){for(r=r.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}as=!1}ma=0,vt=Fe=Me=null,Zi=!1,ml=is=0,Qi=null}function rn(){var r={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vt===null?Me.memoizedState=vt=r:vt=vt.next=r,vt}function yt(){if(Fe===null){var r=Me.alternate;r=r!==null?r.memoizedState:null}else r=Fe.next;var i=vt===null?Me.memoizedState:vt.next;if(i!==null)vt=i,Fe=r;else{if(r===null)throw Me.alternate===null?Error(a(467)):Error(a(310));Fe=r,r={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},vt===null?Me.memoizedState=vt=r:vt=vt.next=r}return vt}function rh(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function vl(r){var i=ml;return ml+=1,Qi===null&&(Qi=[]),r=ib(Qi,r,i),i=Me,(vt===null?i.memoizedState:vt.next)===null&&(i=i.alternate,$.H=i===null||i.memoizedState===null?Xb:Vb),r}function os(r){if(r!==null&&typeof r=="object"){if(typeof r.then=="function")return vl(r);if(r.$$typeof===k)return Yt(r)}throw Error(a(438,String(r)))}function ah(r){var i=null,l=Me.updateQueue;if(l!==null&&(i=l.memoCache),i==null){var s=Me.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(i={data:s.data.map(function(g){return g.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),l===null&&(l=rh(),Me.updateQueue=l),l.memoCache=i,l=i.data[i.index],l===void 0)for(l=i.data[i.index]=Array(r),s=0;s<r;s++)l[s]=le;return i.index++,l}function _r(r,i){return typeof i=="function"?i(r):i}function ls(r){var i=yt();return ih(i,Fe,r)}function ih(r,i,l){var s=r.queue;if(s===null)throw Error(a(311));s.lastRenderedReducer=l;var g=r.baseQueue,v=s.pending;if(v!==null){if(g!==null){var T=g.next;g.next=v.next,v.next=T}i.baseQueue=g=v,s.pending=null}if(v=r.baseState,g===null)r.memoizedState=v;else{i=g.next;var C=T=null,_=null,U=i,V=!1;do{var J=U.lane&-536870913;if(J!==U.lane?($e&J)===J:(ma&J)===J){var I=U.revertLane;if(I===0)_!==null&&(_=_.next={lane:0,revertLane:0,action:U.action,hasEagerState:U.hasEagerState,eagerState:U.eagerState,next:null}),J===Xi&&(V=!0);else if((ma&I)===I){U=U.next,I===Xi&&(V=!0);continue}else J={lane:0,revertLane:U.revertLane,action:U.action,hasEagerState:U.hasEagerState,eagerState:U.eagerState,next:null},_===null?(C=_=J,T=v):_=_.next=J,Me.lanes|=I,Ea|=I;J=U.action,ri&&l(v,J),v=U.hasEagerState?U.eagerState:l(v,J)}else I={lane:J,revertLane:U.revertLane,action:U.action,hasEagerState:U.hasEagerState,eagerState:U.eagerState,next:null},_===null?(C=_=I,T=v):_=_.next=I,Me.lanes|=J,Ea|=J;U=U.next}while(U!==null&&U!==i);if(_===null?T=v:_.next=C,!fn(v,r.memoizedState)&&(Ct=!0,V&&(l=Vi,l!==null)))throw l;r.memoizedState=v,r.baseState=T,r.baseQueue=_,s.lastRenderedState=v}return g===null&&(s.lanes=0),[r.memoizedState,s.dispatch]}function oh(r){var i=yt(),l=i.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=r;var s=l.dispatch,g=l.pending,v=i.memoizedState;if(g!==null){l.pending=null;var T=g=g.next;do v=r(v,T.action),T=T.next;while(T!==g);fn(v,i.memoizedState)||(Ct=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),l.lastRenderedState=v}return[v,s]}function hb(r,i,l){var s=Me,g=yt(),v=qe;if(v){if(l===void 0)throw Error(a(407));l=l()}else l=i();var T=!fn((Fe||g).memoizedState,l);T&&(g.memoizedState=l,Ct=!0),g=g.queue;var C=mb.bind(null,s,g,r);if(yl(2048,8,C,[r]),g.getSnapshot!==i||T||vt!==null&&vt.memoizedState.tag&1){if(s.flags|=2048,Wi(9,us(),gb.bind(null,s,g,l,i),null),et===null)throw Error(a(349));v||(ma&124)!==0||pb(s,i,l)}return l}function pb(r,i,l){r.flags|=16384,r={getSnapshot:i,value:l},i=Me.updateQueue,i===null?(i=rh(),Me.updateQueue=i,i.stores=[r]):(l=i.stores,l===null?i.stores=[r]:l.push(r))}function gb(r,i,l,s){i.value=l,i.getSnapshot=s,vb(i)&&yb(r)}function mb(r,i,l){return l(function(){vb(i)&&yb(r)})}function vb(r){var i=r.getSnapshot;r=r.value;try{var l=i();return!fn(r,l)}catch{return!0}}function yb(r){var i=Hi(r,2);i!==null&&vn(i,r,2)}function lh(r){var i=rn();if(typeof r=="function"){var l=r;if(r=l(),ri){Ye(!0);try{l()}finally{Ye(!1)}}}return i.memoizedState=i.baseState=r,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_r,lastRenderedState:r},i}function bb(r,i,l,s){return r.baseState=l,ih(r,Fe,typeof s=="function"?s:_r)}function OM(r,i,l,s,g){if(cs(r))throw Error(a(485));if(r=i.action,r!==null){var v={payload:g,action:r,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(T){v.listeners.push(T)}};$.T!==null?l(!0):v.isTransition=!1,s(v),l=i.pending,l===null?(v.next=i.pending=v,xb(i,v)):(v.next=l.next,i.pending=l.next=v)}}function xb(r,i){var l=i.action,s=i.payload,g=r.state;if(i.isTransition){var v=$.T,T={};$.T=T;try{var C=l(g,s),_=$.S;_!==null&&_(T,C),wb(r,i,C)}catch(U){uh(r,i,U)}finally{$.T=v}}else try{v=l(g,s),wb(r,i,v)}catch(U){uh(r,i,U)}}function wb(r,i,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(s){Sb(r,i,s)},function(s){return uh(r,i,s)}):Sb(r,i,l)}function Sb(r,i,l){i.status="fulfilled",i.value=l,Eb(i),r.state=l,i=r.pending,i!==null&&(l=i.next,l===i?r.pending=null:(l=l.next,i.next=l,xb(r,l)))}function uh(r,i,l){var s=r.pending;if(r.pending=null,s!==null){s=s.next;do i.status="rejected",i.reason=l,Eb(i),i=i.next;while(i!==s)}r.action=null}function Eb(r){r=r.listeners;for(var i=0;i<r.length;i++)(0,r[i])()}function Ab(r,i){return i}function Ob(r,i){if(qe){var l=et.formState;if(l!==null){e:{var s=Me;if(qe){if(ft){t:{for(var g=ft,v=lr;g.nodeType!==8;){if(!v){g=null;break t}if(g=Qn(g.nextSibling),g===null){g=null;break t}}v=g.data,g=v==="F!"||v==="F"?g:null}if(g){ft=Qn(g.nextSibling),s=g.data==="F!";break e}}Ja(s)}s=!1}s&&(i=l[0])}}return l=rn(),l.memoizedState=l.baseState=i,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ab,lastRenderedState:i},l.queue=s,l=Yb.bind(null,Me,s),s.dispatch=l,s=lh(!1),v=hh.bind(null,Me,!1,s.queue),s=rn(),g={state:i,dispatch:null,action:r,pending:null},s.queue=g,l=OM.bind(null,Me,g,v,l),g.dispatch=l,s.memoizedState=r,[i,l,!1]}function Tb(r){var i=yt();return jb(i,Fe,r)}function jb(r,i,l){if(i=ih(r,i,Ab)[0],r=ls(_r)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var s=vl(i)}catch(T){throw T===fl?ts:T}else s=i;i=yt();var g=i.queue,v=g.dispatch;return l!==i.memoizedState&&(Me.flags|=2048,Wi(9,us(),TM.bind(null,g,l),null)),[s,v,r]}function TM(r,i){r.action=i}function Cb(r){var i=yt(),l=Fe;if(l!==null)return jb(i,l,r);yt(),i=i.memoizedState,l=yt();var s=l.queue.dispatch;return l.memoizedState=r,[i,s,!1]}function Wi(r,i,l,s){return r={tag:r,create:l,deps:s,inst:i,next:null},i=Me.updateQueue,i===null&&(i=rh(),Me.updateQueue=i),l=i.lastEffect,l===null?i.lastEffect=r.next=r:(s=l.next,l.next=r,r.next=s,i.lastEffect=r),r}function us(){return{destroy:void 0,resource:void 0}}function Mb(){return yt().memoizedState}function ss(r,i,l,s){var g=rn();s=s===void 0?null:s,Me.flags|=r,g.memoizedState=Wi(1|i,us(),l,s)}function yl(r,i,l,s){var g=yt();s=s===void 0?null:s;var v=g.memoizedState.inst;Fe!==null&&s!==null&&Wd(s,Fe.memoizedState.deps)?g.memoizedState=Wi(i,v,l,s):(Me.flags|=r,g.memoizedState=Wi(1|i,v,l,s))}function kb(r,i){ss(8390656,8,r,i)}function _b(r,i){yl(2048,8,r,i)}function Db(r,i){return yl(4,2,r,i)}function zb(r,i){return yl(4,4,r,i)}function Pb(r,i){if(typeof i=="function"){r=r();var l=i(r);return function(){typeof l=="function"?l():i(null)}}if(i!=null)return r=r(),i.current=r,function(){i.current=null}}function Nb(r,i,l){l=l!=null?l.concat([r]):null,yl(4,4,Pb.bind(null,i,r),l)}function sh(){}function Rb(r,i){var l=yt();i=i===void 0?null:i;var s=l.memoizedState;return i!==null&&Wd(i,s[1])?s[0]:(l.memoizedState=[r,i],r)}function $b(r,i){var l=yt();i=i===void 0?null:i;var s=l.memoizedState;if(i!==null&&Wd(i,s[1]))return s[0];if(s=r(),ri){Ye(!0);try{r()}finally{Ye(!1)}}return l.memoizedState=[s,i],s}function ch(r,i,l){return l===void 0||(ma&1073741824)!==0?r.memoizedState=i:(r.memoizedState=l,r=Ux(),Me.lanes|=r,Ea|=r,l)}function Lb(r,i,l,s){return fn(l,i)?l:Fi.current!==null?(r=ch(r,l,s),fn(r,i)||(Ct=!0),r):(ma&42)===0?(Ct=!0,r.memoizedState=l):(r=Ux(),Me.lanes|=r,Ea|=r,i)}function Bb(r,i,l,s,g){var v=K.p;K.p=v!==0&&8>v?v:8;var T=$.T,C={};$.T=C,hh(r,!1,i,l);try{var _=g(),U=$.S;if(U!==null&&U(C,_),_!==null&&typeof _=="object"&&typeof _.then=="function"){var V=SM(_,s);bl(r,i,V,mn(r))}else bl(r,i,s,mn(r))}catch(J){bl(r,i,{then:function(){},status:"rejected",reason:J},mn())}finally{K.p=v,$.T=T}}function jM(){}function fh(r,i,l,s){if(r.tag!==5)throw Error(a(476));var g=Ub(r).queue;Bb(r,g,i,oe,l===null?jM:function(){return Ib(r),l(s)})}function Ub(r){var i=r.memoizedState;if(i!==null)return i;i={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_r,lastRenderedState:oe},next:null};var l={};return i.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:_r,lastRenderedState:l},next:null},r.memoizedState=i,r=r.alternate,r!==null&&(r.memoizedState=i),i}function Ib(r){var i=Ub(r).next.queue;bl(r,i,{},mn())}function dh(){return Yt($l)}function qb(){return yt().memoizedState}function Hb(){return yt().memoizedState}function CM(r){for(var i=r.return;i!==null;){switch(i.tag){case 24:case 3:var l=mn();r=pa(l);var s=ga(i,r,l);s!==null&&(vn(s,i,l),hl(s,i,l)),i={cache:qd()},r.payload=i;return}i=i.return}}function MM(r,i,l){var s=mn();l={lane:s,revertLane:0,action:l,hasEagerState:!1,eagerState:null,next:null},cs(r)?Gb(i,l):(l=Dd(r,i,l,s),l!==null&&(vn(l,r,s),Kb(l,i,s)))}function Yb(r,i,l){var s=mn();bl(r,i,l,s)}function bl(r,i,l,s){var g={lane:s,revertLane:0,action:l,hasEagerState:!1,eagerState:null,next:null};if(cs(r))Gb(i,g);else{var v=r.alternate;if(r.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var T=i.lastRenderedState,C=v(T,l);if(g.hasEagerState=!0,g.eagerState=C,fn(C,T))return Xu(r,i,g,0),et===null&&Ku(),!1}catch{}finally{}if(l=Dd(r,i,g,s),l!==null)return vn(l,r,s),Kb(l,i,s),!0}return!1}function hh(r,i,l,s){if(s={lane:2,revertLane:Gh(),action:s,hasEagerState:!1,eagerState:null,next:null},cs(r)){if(i)throw Error(a(479))}else i=Dd(r,l,s,2),i!==null&&vn(i,r,2)}function cs(r){var i=r.alternate;return r===Me||i!==null&&i===Me}function Gb(r,i){Zi=as=!0;var l=r.pending;l===null?i.next=i:(i.next=l.next,l.next=i),r.pending=i}function Kb(r,i,l){if((l&4194048)!==0){var s=i.lanes;s&=r.pendingLanes,l|=s,i.lanes=l,ey(r,l)}}var fs={readContext:Yt,use:os,useCallback:pt,useContext:pt,useEffect:pt,useImperativeHandle:pt,useLayoutEffect:pt,useInsertionEffect:pt,useMemo:pt,useReducer:pt,useRef:pt,useState:pt,useDebugValue:pt,useDeferredValue:pt,useTransition:pt,useSyncExternalStore:pt,useId:pt,useHostTransitionStatus:pt,useFormState:pt,useActionState:pt,useOptimistic:pt,useMemoCache:pt,useCacheRefresh:pt},Xb={readContext:Yt,use:os,useCallback:function(r,i){return rn().memoizedState=[r,i===void 0?null:i],r},useContext:Yt,useEffect:kb,useImperativeHandle:function(r,i,l){l=l!=null?l.concat([r]):null,ss(4194308,4,Pb.bind(null,i,r),l)},useLayoutEffect:function(r,i){return ss(4194308,4,r,i)},useInsertionEffect:function(r,i){ss(4,2,r,i)},useMemo:function(r,i){var l=rn();i=i===void 0?null:i;var s=r();if(ri){Ye(!0);try{r()}finally{Ye(!1)}}return l.memoizedState=[s,i],s},useReducer:function(r,i,l){var s=rn();if(l!==void 0){var g=l(i);if(ri){Ye(!0);try{l(i)}finally{Ye(!1)}}}else g=i;return s.memoizedState=s.baseState=g,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:r,lastRenderedState:g},s.queue=r,r=r.dispatch=MM.bind(null,Me,r),[s.memoizedState,r]},useRef:function(r){var i=rn();return r={current:r},i.memoizedState=r},useState:function(r){r=lh(r);var i=r.queue,l=Yb.bind(null,Me,i);return i.dispatch=l,[r.memoizedState,l]},useDebugValue:sh,useDeferredValue:function(r,i){var l=rn();return ch(l,r,i)},useTransition:function(){var r=lh(!1);return r=Bb.bind(null,Me,r.queue,!0,!1),rn().memoizedState=r,[!1,r]},useSyncExternalStore:function(r,i,l){var s=Me,g=rn();if(qe){if(l===void 0)throw Error(a(407));l=l()}else{if(l=i(),et===null)throw Error(a(349));($e&124)!==0||pb(s,i,l)}g.memoizedState=l;var v={value:l,getSnapshot:i};return g.queue=v,kb(mb.bind(null,s,v,r),[r]),s.flags|=2048,Wi(9,us(),gb.bind(null,s,v,l,i),null),l},useId:function(){var r=rn(),i=et.identifierPrefix;if(qe){var l=Cr,s=jr;l=(s&~(1<<32-ct(s)-1)).toString(32)+l,i="«"+i+"R"+l,l=is++,0<l&&(i+="H"+l.toString(32)),i+="»"}else l=EM++,i="«"+i+"r"+l.toString(32)+"»";return r.memoizedState=i},useHostTransitionStatus:dh,useFormState:Ob,useActionState:Ob,useOptimistic:function(r){var i=rn();i.memoizedState=i.baseState=r;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=l,i=hh.bind(null,Me,!0,l),l.dispatch=i,[r,i]},useMemoCache:ah,useCacheRefresh:function(){return rn().memoizedState=CM.bind(null,Me)}},Vb={readContext:Yt,use:os,useCallback:Rb,useContext:Yt,useEffect:_b,useImperativeHandle:Nb,useInsertionEffect:Db,useLayoutEffect:zb,useMemo:$b,useReducer:ls,useRef:Mb,useState:function(){return ls(_r)},useDebugValue:sh,useDeferredValue:function(r,i){var l=yt();return Lb(l,Fe.memoizedState,r,i)},useTransition:function(){var r=ls(_r)[0],i=yt().memoizedState;return[typeof r=="boolean"?r:vl(r),i]},useSyncExternalStore:hb,useId:qb,useHostTransitionStatus:dh,useFormState:Tb,useActionState:Tb,useOptimistic:function(r,i){var l=yt();return bb(l,Fe,r,i)},useMemoCache:ah,useCacheRefresh:Hb},kM={readContext:Yt,use:os,useCallback:Rb,useContext:Yt,useEffect:_b,useImperativeHandle:Nb,useInsertionEffect:Db,useLayoutEffect:zb,useMemo:$b,useReducer:oh,useRef:Mb,useState:function(){return oh(_r)},useDebugValue:sh,useDeferredValue:function(r,i){var l=yt();return Fe===null?ch(l,r,i):Lb(l,Fe.memoizedState,r,i)},useTransition:function(){var r=oh(_r)[0],i=yt().memoizedState;return[typeof r=="boolean"?r:vl(r),i]},useSyncExternalStore:hb,useId:qb,useHostTransitionStatus:dh,useFormState:Cb,useActionState:Cb,useOptimistic:function(r,i){var l=yt();return Fe!==null?bb(l,Fe,r,i):(l.baseState=r,[r,l.queue.dispatch])},useMemoCache:ah,useCacheRefresh:Hb},Ji=null,xl=0;function ds(r){var i=xl;return xl+=1,Ji===null&&(Ji=[]),ib(Ji,r,i)}function wl(r,i){i=i.props.ref,r.ref=i!==void 0?i:null}function hs(r,i){throw i.$$typeof===m?Error(a(525)):(r=Object.prototype.toString.call(i),Error(a(31,r==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":r)))}function Fb(r){var i=r._init;return i(r._payload)}function Zb(r){function i(R,P){if(r){var B=R.deletions;B===null?(R.deletions=[P],R.flags|=16):B.push(P)}}function l(R,P){if(!r)return null;for(;P!==null;)i(R,P),P=P.sibling;return null}function s(R){for(var P=new Map;R!==null;)R.key!==null?P.set(R.key,R):P.set(R.index,R),R=R.sibling;return P}function g(R,P){return R=Tr(R,P),R.index=0,R.sibling=null,R}function v(R,P,B){return R.index=B,r?(B=R.alternate,B!==null?(B=B.index,B<P?(R.flags|=67108866,P):B):(R.flags|=67108866,P)):(R.flags|=1048576,P)}function T(R){return r&&R.alternate===null&&(R.flags|=67108866),R}function C(R,P,B,Z){return P===null||P.tag!==6?(P=Pd(B,R.mode,Z),P.return=R,P):(P=g(P,B),P.return=R,P)}function _(R,P,B,Z){var fe=B.type;return fe===A?V(R,P,B.props.children,Z,B.key):P!==null&&(P.elementType===fe||typeof fe=="object"&&fe!==null&&fe.$$typeof===F&&Fb(fe)===P.type)?(P=g(P,B.props),wl(P,B),P.return=R,P):(P=Fu(B.type,B.key,B.props,null,R.mode,Z),wl(P,B),P.return=R,P)}function U(R,P,B,Z){return P===null||P.tag!==4||P.stateNode.containerInfo!==B.containerInfo||P.stateNode.implementation!==B.implementation?(P=Nd(B,R.mode,Z),P.return=R,P):(P=g(P,B.children||[]),P.return=R,P)}function V(R,P,B,Z,fe){return P===null||P.tag!==7?(P=Fa(B,R.mode,Z,fe),P.return=R,P):(P=g(P,B),P.return=R,P)}function J(R,P,B){if(typeof P=="string"&&P!==""||typeof P=="number"||typeof P=="bigint")return P=Pd(""+P,R.mode,B),P.return=R,P;if(typeof P=="object"&&P!==null){switch(P.$$typeof){case y:return B=Fu(P.type,P.key,P.props,null,R.mode,B),wl(B,P),B.return=R,B;case b:return P=Nd(P,R.mode,B),P.return=R,P;case F:var Z=P._init;return P=Z(P._payload),J(R,P,B)}if(ve(P)||ae(P))return P=Fa(P,R.mode,B,null),P.return=R,P;if(typeof P.then=="function")return J(R,ds(P),B);if(P.$$typeof===k)return J(R,Ju(R,P),B);hs(R,P)}return null}function I(R,P,B,Z){var fe=P!==null?P.key:null;if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return fe!==null?null:C(R,P,""+B,Z);if(typeof B=="object"&&B!==null){switch(B.$$typeof){case y:return B.key===fe?_(R,P,B,Z):null;case b:return B.key===fe?U(R,P,B,Z):null;case F:return fe=B._init,B=fe(B._payload),I(R,P,B,Z)}if(ve(B)||ae(B))return fe!==null?null:V(R,P,B,Z,null);if(typeof B.then=="function")return I(R,P,ds(B),Z);if(B.$$typeof===k)return I(R,P,Ju(R,B),Z);hs(R,B)}return null}function q(R,P,B,Z,fe){if(typeof Z=="string"&&Z!==""||typeof Z=="number"||typeof Z=="bigint")return R=R.get(B)||null,C(P,R,""+Z,fe);if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case y:return R=R.get(Z.key===null?B:Z.key)||null,_(P,R,Z,fe);case b:return R=R.get(Z.key===null?B:Z.key)||null,U(P,R,Z,fe);case F:var ke=Z._init;return Z=ke(Z._payload),q(R,P,B,Z,fe)}if(ve(Z)||ae(Z))return R=R.get(B)||null,V(P,R,Z,fe,null);if(typeof Z.then=="function")return q(R,P,B,ds(Z),fe);if(Z.$$typeof===k)return q(R,P,B,Ju(P,Z),fe);hs(P,Z)}return null}function Ee(R,P,B,Z){for(var fe=null,ke=null,pe=P,be=P=0,kt=null;pe!==null&&be<B.length;be++){pe.index>be?(kt=pe,pe=null):kt=pe.sibling;var Be=I(R,pe,B[be],Z);if(Be===null){pe===null&&(pe=kt);break}r&&pe&&Be.alternate===null&&i(R,pe),P=v(Be,P,be),ke===null?fe=Be:ke.sibling=Be,ke=Be,pe=kt}if(be===B.length)return l(R,pe),qe&&Qa(R,be),fe;if(pe===null){for(;be<B.length;be++)pe=J(R,B[be],Z),pe!==null&&(P=v(pe,P,be),ke===null?fe=pe:ke.sibling=pe,ke=pe);return qe&&Qa(R,be),fe}for(pe=s(pe);be<B.length;be++)kt=q(pe,R,be,B[be],Z),kt!==null&&(r&&kt.alternate!==null&&pe.delete(kt.key===null?be:kt.key),P=v(kt,P,be),ke===null?fe=kt:ke.sibling=kt,ke=kt);return r&&pe.forEach(function(Da){return i(R,Da)}),qe&&Qa(R,be),fe}function ye(R,P,B,Z){if(B==null)throw Error(a(151));for(var fe=null,ke=null,pe=P,be=P=0,kt=null,Be=B.next();pe!==null&&!Be.done;be++,Be=B.next()){pe.index>be?(kt=pe,pe=null):kt=pe.sibling;var Da=I(R,pe,Be.value,Z);if(Da===null){pe===null&&(pe=kt);break}r&&pe&&Da.alternate===null&&i(R,pe),P=v(Da,P,be),ke===null?fe=Da:ke.sibling=Da,ke=Da,pe=kt}if(Be.done)return l(R,pe),qe&&Qa(R,be),fe;if(pe===null){for(;!Be.done;be++,Be=B.next())Be=J(R,Be.value,Z),Be!==null&&(P=v(Be,P,be),ke===null?fe=Be:ke.sibling=Be,ke=Be);return qe&&Qa(R,be),fe}for(pe=s(pe);!Be.done;be++,Be=B.next())Be=q(pe,R,be,Be.value,Z),Be!==null&&(r&&Be.alternate!==null&&pe.delete(Be.key===null?be:Be.key),P=v(Be,P,be),ke===null?fe=Be:ke.sibling=Be,ke=Be);return r&&pe.forEach(function(_k){return i(R,_k)}),qe&&Qa(R,be),fe}function Qe(R,P,B,Z){if(typeof B=="object"&&B!==null&&B.type===A&&B.key===null&&(B=B.props.children),typeof B=="object"&&B!==null){switch(B.$$typeof){case y:e:{for(var fe=B.key;P!==null;){if(P.key===fe){if(fe=B.type,fe===A){if(P.tag===7){l(R,P.sibling),Z=g(P,B.props.children),Z.return=R,R=Z;break e}}else if(P.elementType===fe||typeof fe=="object"&&fe!==null&&fe.$$typeof===F&&Fb(fe)===P.type){l(R,P.sibling),Z=g(P,B.props),wl(Z,B),Z.return=R,R=Z;break e}l(R,P);break}else i(R,P);P=P.sibling}B.type===A?(Z=Fa(B.props.children,R.mode,Z,B.key),Z.return=R,R=Z):(Z=Fu(B.type,B.key,B.props,null,R.mode,Z),wl(Z,B),Z.return=R,R=Z)}return T(R);case b:e:{for(fe=B.key;P!==null;){if(P.key===fe)if(P.tag===4&&P.stateNode.containerInfo===B.containerInfo&&P.stateNode.implementation===B.implementation){l(R,P.sibling),Z=g(P,B.children||[]),Z.return=R,R=Z;break e}else{l(R,P);break}else i(R,P);P=P.sibling}Z=Nd(B,R.mode,Z),Z.return=R,R=Z}return T(R);case F:return fe=B._init,B=fe(B._payload),Qe(R,P,B,Z)}if(ve(B))return Ee(R,P,B,Z);if(ae(B)){if(fe=ae(B),typeof fe!="function")throw Error(a(150));return B=fe.call(B),ye(R,P,B,Z)}if(typeof B.then=="function")return Qe(R,P,ds(B),Z);if(B.$$typeof===k)return Qe(R,P,Ju(R,B),Z);hs(R,B)}return typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint"?(B=""+B,P!==null&&P.tag===6?(l(R,P.sibling),Z=g(P,B),Z.return=R,R=Z):(l(R,P),Z=Pd(B,R.mode,Z),Z.return=R,R=Z),T(R)):l(R,P)}return function(R,P,B,Z){try{xl=0;var fe=Qe(R,P,B,Z);return Ji=null,fe}catch(pe){if(pe===fl||pe===ts)throw pe;var ke=dn(29,pe,null,R.mode);return ke.lanes=Z,ke.return=R,ke}finally{}}}var eo=Zb(!0),Qb=Zb(!1),Pn=Ne(null),ur=null;function va(r){var i=r.alternate;Te(wt,wt.current&1),Te(Pn,r),ur===null&&(i===null||Fi.current!==null||i.memoizedState!==null)&&(ur=r)}function Wb(r){if(r.tag===22){if(Te(wt,wt.current),Te(Pn,r),ur===null){var i=r.alternate;i!==null&&i.memoizedState!==null&&(ur=r)}}else ya()}function ya(){Te(wt,wt.current),Te(Pn,Pn.current)}function Dr(r){Ce(Pn),ur===r&&(ur=null),Ce(wt)}var wt=Ne(0);function ps(r){for(var i=r;i!==null;){if(i.tag===13){var l=i.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||rp(l)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break;for(;i.sibling===null;){if(i.return===null||i.return===r)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function ph(r,i,l,s){i=r.memoizedState,l=l(s,i),l=l==null?i:p({},i,l),r.memoizedState=l,r.lanes===0&&(r.updateQueue.baseState=l)}var gh={enqueueSetState:function(r,i,l){r=r._reactInternals;var s=mn(),g=pa(s);g.payload=i,l!=null&&(g.callback=l),i=ga(r,g,s),i!==null&&(vn(i,r,s),hl(i,r,s))},enqueueReplaceState:function(r,i,l){r=r._reactInternals;var s=mn(),g=pa(s);g.tag=1,g.payload=i,l!=null&&(g.callback=l),i=ga(r,g,s),i!==null&&(vn(i,r,s),hl(i,r,s))},enqueueForceUpdate:function(r,i){r=r._reactInternals;var l=mn(),s=pa(l);s.tag=2,i!=null&&(s.callback=i),i=ga(r,s,l),i!==null&&(vn(i,r,l),hl(i,r,l))}};function Jb(r,i,l,s,g,v,T){return r=r.stateNode,typeof r.shouldComponentUpdate=="function"?r.shouldComponentUpdate(s,v,T):i.prototype&&i.prototype.isPureReactComponent?!rl(l,s)||!rl(g,v):!0}function ex(r,i,l,s){r=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(l,s),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(l,s),i.state!==r&&gh.enqueueReplaceState(i,i.state,null)}function ai(r,i){var l=i;if("ref"in i){l={};for(var s in i)s!=="ref"&&(l[s]=i[s])}if(r=r.defaultProps){l===i&&(l=p({},l));for(var g in r)l[g]===void 0&&(l[g]=r[g])}return l}var gs=typeof reportError=="function"?reportError:function(r){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof r=="object"&&r!==null&&typeof r.message=="string"?String(r.message):String(r),error:r});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",r);return}};function tx(r){gs(r)}function nx(r){}function rx(r){gs(r)}function ms(r,i){try{var l=r.onUncaughtError;l(i.value,{componentStack:i.stack})}catch(s){setTimeout(function(){throw s})}}function ax(r,i,l){try{var s=r.onCaughtError;s(l.value,{componentStack:l.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(g){setTimeout(function(){throw g})}}function mh(r,i,l){return l=pa(l),l.tag=3,l.payload={element:null},l.callback=function(){ms(r,i)},l}function ix(r){return r=pa(r),r.tag=3,r}function ox(r,i,l,s){var g=l.type.getDerivedStateFromError;if(typeof g=="function"){var v=s.value;r.payload=function(){return g(v)},r.callback=function(){ax(i,l,s)}}var T=l.stateNode;T!==null&&typeof T.componentDidCatch=="function"&&(r.callback=function(){ax(i,l,s),typeof g!="function"&&(Aa===null?Aa=new Set([this]):Aa.add(this));var C=s.stack;this.componentDidCatch(s.value,{componentStack:C!==null?C:""})})}function _M(r,i,l,s,g){if(l.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(i=l.alternate,i!==null&&ul(i,l,g,!0),l=Pn.current,l!==null){switch(l.tag){case 13:return ur===null?Uh():l.alternate===null&&dt===0&&(dt=3),l.flags&=-257,l.flags|=65536,l.lanes=g,s===Gd?l.flags|=16384:(i=l.updateQueue,i===null?l.updateQueue=new Set([s]):i.add(s),qh(r,s,g)),!1;case 22:return l.flags|=65536,s===Gd?l.flags|=16384:(i=l.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([s])},l.updateQueue=i):(l=i.retryQueue,l===null?i.retryQueue=new Set([s]):l.add(s)),qh(r,s,g)),!1}throw Error(a(435,l.tag))}return qh(r,s,g),Uh(),!1}if(qe)return i=Pn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=g,s!==Ld&&(r=Error(a(422),{cause:s}),ll(kn(r,l)))):(s!==Ld&&(i=Error(a(423),{cause:s}),ll(kn(i,l))),r=r.current.alternate,r.flags|=65536,g&=-g,r.lanes|=g,s=kn(s,l),g=mh(r.stateNode,s,g),Vd(r,g),dt!==4&&(dt=2)),!1;var v=Error(a(520),{cause:s});if(v=kn(v,l),Cl===null?Cl=[v]:Cl.push(v),dt!==4&&(dt=2),i===null)return!0;s=kn(s,l),l=i;do{switch(l.tag){case 3:return l.flags|=65536,r=g&-g,l.lanes|=r,r=mh(l.stateNode,s,r),Vd(l,r),!1;case 1:if(i=l.type,v=l.stateNode,(l.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(Aa===null||!Aa.has(v))))return l.flags|=65536,g&=-g,l.lanes|=g,g=ix(g),ox(g,r,l,s),Vd(l,g),!1}l=l.return}while(l!==null);return!1}var lx=Error(a(461)),Ct=!1;function Nt(r,i,l,s){i.child=r===null?Qb(i,null,l,s):eo(i,r.child,l,s)}function ux(r,i,l,s,g){l=l.render;var v=i.ref;if("ref"in s){var T={};for(var C in s)C!=="ref"&&(T[C]=s[C])}else T=s;return ti(i),s=Jd(r,i,l,T,v,g),C=eh(),r!==null&&!Ct?(th(r,i,g),zr(r,i,g)):(qe&&C&&Rd(i),i.flags|=1,Nt(r,i,s,g),i.child)}function sx(r,i,l,s,g){if(r===null){var v=l.type;return typeof v=="function"&&!zd(v)&&v.defaultProps===void 0&&l.compare===null?(i.tag=15,i.type=v,cx(r,i,v,s,g)):(r=Fu(l.type,null,s,i,i.mode,g),r.ref=i.ref,r.return=i,i.child=r)}if(v=r.child,!Ah(r,g)){var T=v.memoizedProps;if(l=l.compare,l=l!==null?l:rl,l(T,s)&&r.ref===i.ref)return zr(r,i,g)}return i.flags|=1,r=Tr(v,s),r.ref=i.ref,r.return=i,i.child=r}function cx(r,i,l,s,g){if(r!==null){var v=r.memoizedProps;if(rl(v,s)&&r.ref===i.ref)if(Ct=!1,i.pendingProps=s=v,Ah(r,g))(r.flags&131072)!==0&&(Ct=!0);else return i.lanes=r.lanes,zr(r,i,g)}return vh(r,i,l,s,g)}function fx(r,i,l){var s=i.pendingProps,g=s.children,v=r!==null?r.memoizedState:null;if(s.mode==="hidden"){if((i.flags&128)!==0){if(s=v!==null?v.baseLanes|l:l,r!==null){for(g=i.child=r.child,v=0;g!==null;)v=v|g.lanes|g.childLanes,g=g.sibling;i.childLanes=v&~s}else i.childLanes=0,i.child=null;return dx(r,i,s,l)}if((l&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},r!==null&&es(i,v!==null?v.cachePool:null),v!==null?cb(i,v):Zd(),Wb(i);else return i.lanes=i.childLanes=536870912,dx(r,i,v!==null?v.baseLanes|l:l,l)}else v!==null?(es(i,v.cachePool),cb(i,v),ya(),i.memoizedState=null):(r!==null&&es(i,null),Zd(),ya());return Nt(r,i,g,l),i.child}function dx(r,i,l,s){var g=Yd();return g=g===null?null:{parent:xt._currentValue,pool:g},i.memoizedState={baseLanes:l,cachePool:g},r!==null&&es(i,null),Zd(),Wb(i),r!==null&&ul(r,i,s,!0),null}function vs(r,i){var l=i.ref;if(l===null)r!==null&&r.ref!==null&&(i.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(a(284));(r===null||r.ref!==l)&&(i.flags|=4194816)}}function vh(r,i,l,s,g){return ti(i),l=Jd(r,i,l,s,void 0,g),s=eh(),r!==null&&!Ct?(th(r,i,g),zr(r,i,g)):(qe&&s&&Rd(i),i.flags|=1,Nt(r,i,l,g),i.child)}function hx(r,i,l,s,g,v){return ti(i),i.updateQueue=null,l=db(i,s,l,g),fb(r),s=eh(),r!==null&&!Ct?(th(r,i,v),zr(r,i,v)):(qe&&s&&Rd(i),i.flags|=1,Nt(r,i,l,v),i.child)}function px(r,i,l,s,g){if(ti(i),i.stateNode===null){var v=Yi,T=l.contextType;typeof T=="object"&&T!==null&&(v=Yt(T)),v=new l(s,v),i.memoizedState=v.state!==null&&v.state!==void 0?v.state:null,v.updater=gh,i.stateNode=v,v._reactInternals=i,v=i.stateNode,v.props=s,v.state=i.memoizedState,v.refs={},Kd(i),T=l.contextType,v.context=typeof T=="object"&&T!==null?Yt(T):Yi,v.state=i.memoizedState,T=l.getDerivedStateFromProps,typeof T=="function"&&(ph(i,l,T,s),v.state=i.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof v.getSnapshotBeforeUpdate=="function"||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(T=v.state,typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount(),T!==v.state&&gh.enqueueReplaceState(v,v.state,null),gl(i,s,v,g),pl(),v.state=i.memoizedState),typeof v.componentDidMount=="function"&&(i.flags|=4194308),s=!0}else if(r===null){v=i.stateNode;var C=i.memoizedProps,_=ai(l,C);v.props=_;var U=v.context,V=l.contextType;T=Yi,typeof V=="object"&&V!==null&&(T=Yt(V));var J=l.getDerivedStateFromProps;V=typeof J=="function"||typeof v.getSnapshotBeforeUpdate=="function",C=i.pendingProps!==C,V||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(C||U!==T)&&ex(i,v,s,T),ha=!1;var I=i.memoizedState;v.state=I,gl(i,s,v,g),pl(),U=i.memoizedState,C||I!==U||ha?(typeof J=="function"&&(ph(i,l,J,s),U=i.memoizedState),(_=ha||Jb(i,l,_,s,I,U,T))?(V||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount()),typeof v.componentDidMount=="function"&&(i.flags|=4194308)):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=s,i.memoizedState=U),v.props=s,v.state=U,v.context=T,s=_):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),s=!1)}else{v=i.stateNode,Xd(r,i),T=i.memoizedProps,V=ai(l,T),v.props=V,J=i.pendingProps,I=v.context,U=l.contextType,_=Yi,typeof U=="object"&&U!==null&&(_=Yt(U)),C=l.getDerivedStateFromProps,(U=typeof C=="function"||typeof v.getSnapshotBeforeUpdate=="function")||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(T!==J||I!==_)&&ex(i,v,s,_),ha=!1,I=i.memoizedState,v.state=I,gl(i,s,v,g),pl();var q=i.memoizedState;T!==J||I!==q||ha||r!==null&&r.dependencies!==null&&Wu(r.dependencies)?(typeof C=="function"&&(ph(i,l,C,s),q=i.memoizedState),(V=ha||Jb(i,l,V,s,I,q,_)||r!==null&&r.dependencies!==null&&Wu(r.dependencies))?(U||typeof v.UNSAFE_componentWillUpdate!="function"&&typeof v.componentWillUpdate!="function"||(typeof v.componentWillUpdate=="function"&&v.componentWillUpdate(s,q,_),typeof v.UNSAFE_componentWillUpdate=="function"&&v.UNSAFE_componentWillUpdate(s,q,_)),typeof v.componentDidUpdate=="function"&&(i.flags|=4),typeof v.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof v.componentDidUpdate!="function"||T===r.memoizedProps&&I===r.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||T===r.memoizedProps&&I===r.memoizedState||(i.flags|=1024),i.memoizedProps=s,i.memoizedState=q),v.props=s,v.state=q,v.context=_,s=V):(typeof v.componentDidUpdate!="function"||T===r.memoizedProps&&I===r.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||T===r.memoizedProps&&I===r.memoizedState||(i.flags|=1024),s=!1)}return v=s,vs(r,i),s=(i.flags&128)!==0,v||s?(v=i.stateNode,l=s&&typeof l.getDerivedStateFromError!="function"?null:v.render(),i.flags|=1,r!==null&&s?(i.child=eo(i,r.child,null,g),i.child=eo(i,null,l,g)):Nt(r,i,l,g),i.memoizedState=v.state,r=i.child):r=zr(r,i,g),r}function gx(r,i,l,s){return ol(),i.flags|=256,Nt(r,i,l,s),i.child}var yh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function bh(r){return{baseLanes:r,cachePool:nb()}}function xh(r,i,l){return r=r!==null?r.childLanes&~l:0,i&&(r|=Nn),r}function mx(r,i,l){var s=i.pendingProps,g=!1,v=(i.flags&128)!==0,T;if((T=v)||(T=r!==null&&r.memoizedState===null?!1:(wt.current&2)!==0),T&&(g=!0,i.flags&=-129),T=(i.flags&32)!==0,i.flags&=-33,r===null){if(qe){if(g?va(i):ya(),qe){var C=ft,_;if(_=C){e:{for(_=C,C=lr;_.nodeType!==8;){if(!C){C=null;break e}if(_=Qn(_.nextSibling),_===null){C=null;break e}}C=_}C!==null?(i.memoizedState={dehydrated:C,treeContext:Za!==null?{id:jr,overflow:Cr}:null,retryLane:536870912,hydrationErrors:null},_=dn(18,null,null,0),_.stateNode=C,_.return=i,i.child=_,Zt=i,ft=null,_=!0):_=!1}_||Ja(i)}if(C=i.memoizedState,C!==null&&(C=C.dehydrated,C!==null))return rp(C)?i.lanes=32:i.lanes=536870912,null;Dr(i)}return C=s.children,s=s.fallback,g?(ya(),g=i.mode,C=ys({mode:"hidden",children:C},g),s=Fa(s,g,l,null),C.return=i,s.return=i,C.sibling=s,i.child=C,g=i.child,g.memoizedState=bh(l),g.childLanes=xh(r,T,l),i.memoizedState=yh,s):(va(i),wh(i,C))}if(_=r.memoizedState,_!==null&&(C=_.dehydrated,C!==null)){if(v)i.flags&256?(va(i),i.flags&=-257,i=Sh(r,i,l)):i.memoizedState!==null?(ya(),i.child=r.child,i.flags|=128,i=null):(ya(),g=s.fallback,C=i.mode,s=ys({mode:"visible",children:s.children},C),g=Fa(g,C,l,null),g.flags|=2,s.return=i,g.return=i,s.sibling=g,i.child=s,eo(i,r.child,null,l),s=i.child,s.memoizedState=bh(l),s.childLanes=xh(r,T,l),i.memoizedState=yh,i=g);else if(va(i),rp(C)){if(T=C.nextSibling&&C.nextSibling.dataset,T)var U=T.dgst;T=U,s=Error(a(419)),s.stack="",s.digest=T,ll({value:s,source:null,stack:null}),i=Sh(r,i,l)}else if(Ct||ul(r,i,l,!1),T=(l&r.childLanes)!==0,Ct||T){if(T=et,T!==null&&(s=l&-l,s=(s&42)!==0?1:ad(s),s=(s&(T.suspendedLanes|l))!==0?0:s,s!==0&&s!==_.retryLane))throw _.retryLane=s,Hi(r,s),vn(T,r,s),lx;C.data==="$?"||Uh(),i=Sh(r,i,l)}else C.data==="$?"?(i.flags|=192,i.child=r.child,i=null):(r=_.treeContext,ft=Qn(C.nextSibling),Zt=i,qe=!0,Wa=null,lr=!1,r!==null&&(Dn[zn++]=jr,Dn[zn++]=Cr,Dn[zn++]=Za,jr=r.id,Cr=r.overflow,Za=i),i=wh(i,s.children),i.flags|=4096);return i}return g?(ya(),g=s.fallback,C=i.mode,_=r.child,U=_.sibling,s=Tr(_,{mode:"hidden",children:s.children}),s.subtreeFlags=_.subtreeFlags&65011712,U!==null?g=Tr(U,g):(g=Fa(g,C,l,null),g.flags|=2),g.return=i,s.return=i,s.sibling=g,i.child=s,s=g,g=i.child,C=r.child.memoizedState,C===null?C=bh(l):(_=C.cachePool,_!==null?(U=xt._currentValue,_=_.parent!==U?{parent:U,pool:U}:_):_=nb(),C={baseLanes:C.baseLanes|l,cachePool:_}),g.memoizedState=C,g.childLanes=xh(r,T,l),i.memoizedState=yh,s):(va(i),l=r.child,r=l.sibling,l=Tr(l,{mode:"visible",children:s.children}),l.return=i,l.sibling=null,r!==null&&(T=i.deletions,T===null?(i.deletions=[r],i.flags|=16):T.push(r)),i.child=l,i.memoizedState=null,l)}function wh(r,i){return i=ys({mode:"visible",children:i},r.mode),i.return=r,r.child=i}function ys(r,i){return r=dn(22,r,null,i),r.lanes=0,r.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},r}function Sh(r,i,l){return eo(i,r.child,null,l),r=wh(i,i.pendingProps.children),r.flags|=2,i.memoizedState=null,r}function vx(r,i,l){r.lanes|=i;var s=r.alternate;s!==null&&(s.lanes|=i),Ud(r.return,i,l)}function Eh(r,i,l,s,g){var v=r.memoizedState;v===null?r.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:s,tail:l,tailMode:g}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=s,v.tail=l,v.tailMode=g)}function yx(r,i,l){var s=i.pendingProps,g=s.revealOrder,v=s.tail;if(Nt(r,i,s.children,l),s=wt.current,(s&2)!==0)s=s&1|2,i.flags|=128;else{if(r!==null&&(r.flags&128)!==0)e:for(r=i.child;r!==null;){if(r.tag===13)r.memoizedState!==null&&vx(r,l,i);else if(r.tag===19)vx(r,l,i);else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===i)break e;for(;r.sibling===null;){if(r.return===null||r.return===i)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}s&=1}switch(Te(wt,s),g){case"forwards":for(l=i.child,g=null;l!==null;)r=l.alternate,r!==null&&ps(r)===null&&(g=l),l=l.sibling;l=g,l===null?(g=i.child,i.child=null):(g=l.sibling,l.sibling=null),Eh(i,!1,g,l,v);break;case"backwards":for(l=null,g=i.child,i.child=null;g!==null;){if(r=g.alternate,r!==null&&ps(r)===null){i.child=g;break}r=g.sibling,g.sibling=l,l=g,g=r}Eh(i,!0,l,null,v);break;case"together":Eh(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function zr(r,i,l){if(r!==null&&(i.dependencies=r.dependencies),Ea|=i.lanes,(l&i.childLanes)===0)if(r!==null){if(ul(r,i,l,!1),(l&i.childLanes)===0)return null}else return null;if(r!==null&&i.child!==r.child)throw Error(a(153));if(i.child!==null){for(r=i.child,l=Tr(r,r.pendingProps),i.child=l,l.return=i;r.sibling!==null;)r=r.sibling,l=l.sibling=Tr(r,r.pendingProps),l.return=i;l.sibling=null}return i.child}function Ah(r,i){return(r.lanes&i)!==0?!0:(r=r.dependencies,!!(r!==null&&Wu(r)))}function DM(r,i,l){switch(i.tag){case 3:Ft(i,i.stateNode.containerInfo),da(i,xt,r.memoizedState.cache),ol();break;case 27:case 5:Se(i);break;case 4:Ft(i,i.stateNode.containerInfo);break;case 10:da(i,i.type,i.memoizedProps.value);break;case 13:var s=i.memoizedState;if(s!==null)return s.dehydrated!==null?(va(i),i.flags|=128,null):(l&i.child.childLanes)!==0?mx(r,i,l):(va(i),r=zr(r,i,l),r!==null?r.sibling:null);va(i);break;case 19:var g=(r.flags&128)!==0;if(s=(l&i.childLanes)!==0,s||(ul(r,i,l,!1),s=(l&i.childLanes)!==0),g){if(s)return yx(r,i,l);i.flags|=128}if(g=i.memoizedState,g!==null&&(g.rendering=null,g.tail=null,g.lastEffect=null),Te(wt,wt.current),s)break;return null;case 22:case 23:return i.lanes=0,fx(r,i,l);case 24:da(i,xt,r.memoizedState.cache)}return zr(r,i,l)}function bx(r,i,l){if(r!==null)if(r.memoizedProps!==i.pendingProps)Ct=!0;else{if(!Ah(r,l)&&(i.flags&128)===0)return Ct=!1,DM(r,i,l);Ct=(r.flags&131072)!==0}else Ct=!1,qe&&(i.flags&1048576)!==0&&Fy(i,Qu,i.index);switch(i.lanes=0,i.tag){case 16:e:{r=i.pendingProps;var s=i.elementType,g=s._init;if(s=g(s._payload),i.type=s,typeof s=="function")zd(s)?(r=ai(s,r),i.tag=1,i=px(null,i,s,r,l)):(i.tag=0,i=vh(null,i,s,r,l));else{if(s!=null){if(g=s.$$typeof,g===N){i.tag=11,i=ux(null,i,s,r,l);break e}else if(g===Y){i.tag=14,i=sx(null,i,s,r,l);break e}}throw i=ge(s)||s,Error(a(306,i,""))}}return i;case 0:return vh(r,i,i.type,i.pendingProps,l);case 1:return s=i.type,g=ai(s,i.pendingProps),px(r,i,s,g,l);case 3:e:{if(Ft(i,i.stateNode.containerInfo),r===null)throw Error(a(387));s=i.pendingProps;var v=i.memoizedState;g=v.element,Xd(r,i),gl(i,s,null,l);var T=i.memoizedState;if(s=T.cache,da(i,xt,s),s!==v.cache&&Id(i,[xt],l,!0),pl(),s=T.element,v.isDehydrated)if(v={element:s,isDehydrated:!1,cache:T.cache},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){i=gx(r,i,s,l);break e}else if(s!==g){g=kn(Error(a(424)),i),ll(g),i=gx(r,i,s,l);break e}else{switch(r=i.stateNode.containerInfo,r.nodeType){case 9:r=r.body;break;default:r=r.nodeName==="HTML"?r.ownerDocument.body:r}for(ft=Qn(r.firstChild),Zt=i,qe=!0,Wa=null,lr=!0,l=Qb(i,null,s,l),i.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling}else{if(ol(),s===g){i=zr(r,i,l);break e}Nt(r,i,s,l)}i=i.child}return i;case 26:return vs(r,i),r===null?(l=E1(i.type,null,i.pendingProps,null))?i.memoizedState=l:qe||(l=i.type,r=i.pendingProps,s=Ds(qt.current).createElement(l),s[Ht]=i,s[tn]=r,$t(s,l,r),jt(s),i.stateNode=s):i.memoizedState=E1(i.type,r.memoizedProps,i.pendingProps,r.memoizedState),null;case 27:return Se(i),r===null&&qe&&(s=i.stateNode=x1(i.type,i.pendingProps,qt.current),Zt=i,lr=!0,g=ft,ja(i.type)?(ap=g,ft=Qn(s.firstChild)):ft=g),Nt(r,i,i.pendingProps.children,l),vs(r,i),r===null&&(i.flags|=4194304),i.child;case 5:return r===null&&qe&&((g=s=ft)&&(s=ok(s,i.type,i.pendingProps,lr),s!==null?(i.stateNode=s,Zt=i,ft=Qn(s.firstChild),lr=!1,g=!0):g=!1),g||Ja(i)),Se(i),g=i.type,v=i.pendingProps,T=r!==null?r.memoizedProps:null,s=v.children,ep(g,v)?s=null:T!==null&&ep(g,T)&&(i.flags|=32),i.memoizedState!==null&&(g=Jd(r,i,AM,null,null,l),$l._currentValue=g),vs(r,i),Nt(r,i,s,l),i.child;case 6:return r===null&&qe&&((r=l=ft)&&(l=lk(l,i.pendingProps,lr),l!==null?(i.stateNode=l,Zt=i,ft=null,r=!0):r=!1),r||Ja(i)),null;case 13:return mx(r,i,l);case 4:return Ft(i,i.stateNode.containerInfo),s=i.pendingProps,r===null?i.child=eo(i,null,s,l):Nt(r,i,s,l),i.child;case 11:return ux(r,i,i.type,i.pendingProps,l);case 7:return Nt(r,i,i.pendingProps,l),i.child;case 8:return Nt(r,i,i.pendingProps.children,l),i.child;case 12:return Nt(r,i,i.pendingProps.children,l),i.child;case 10:return s=i.pendingProps,da(i,i.type,s.value),Nt(r,i,s.children,l),i.child;case 9:return g=i.type._context,s=i.pendingProps.children,ti(i),g=Yt(g),s=s(g),i.flags|=1,Nt(r,i,s,l),i.child;case 14:return sx(r,i,i.type,i.pendingProps,l);case 15:return cx(r,i,i.type,i.pendingProps,l);case 19:return yx(r,i,l);case 31:return s=i.pendingProps,l=i.mode,s={mode:s.mode,children:s.children},r===null?(l=ys(s,l),l.ref=i.ref,i.child=l,l.return=i,i=l):(l=Tr(r.child,s),l.ref=i.ref,i.child=l,l.return=i,i=l),i;case 22:return fx(r,i,l);case 24:return ti(i),s=Yt(xt),r===null?(g=Yd(),g===null&&(g=et,v=qd(),g.pooledCache=v,v.refCount++,v!==null&&(g.pooledCacheLanes|=l),g=v),i.memoizedState={parent:s,cache:g},Kd(i),da(i,xt,g)):((r.lanes&l)!==0&&(Xd(r,i),gl(i,null,null,l),pl()),g=r.memoizedState,v=i.memoizedState,g.parent!==s?(g={parent:s,cache:s},i.memoizedState=g,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=g),da(i,xt,s)):(s=v.cache,da(i,xt,s),s!==g.cache&&Id(i,[xt],l,!0))),Nt(r,i,i.pendingProps.children,l),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function Pr(r){r.flags|=4}function xx(r,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)r.flags&=-16777217;else if(r.flags|=16777216,!C1(i)){if(i=Pn.current,i!==null&&(($e&4194048)===$e?ur!==null:($e&62914560)!==$e&&($e&536870912)===0||i!==ur))throw dl=Gd,rb;r.flags|=8192}}function bs(r,i){i!==null&&(r.flags|=4),r.flags&16384&&(i=r.tag!==22?W0():536870912,r.lanes|=i,ao|=i)}function Sl(r,i){if(!qe)switch(r.tailMode){case"hidden":i=r.tail;for(var l=null;i!==null;)i.alternate!==null&&(l=i),i=i.sibling;l===null?r.tail=null:l.sibling=null;break;case"collapsed":l=r.tail;for(var s=null;l!==null;)l.alternate!==null&&(s=l),l=l.sibling;s===null?i||r.tail===null?r.tail=null:r.tail.sibling=null:s.sibling=null}}function st(r){var i=r.alternate!==null&&r.alternate.child===r.child,l=0,s=0;if(i)for(var g=r.child;g!==null;)l|=g.lanes|g.childLanes,s|=g.subtreeFlags&65011712,s|=g.flags&65011712,g.return=r,g=g.sibling;else for(g=r.child;g!==null;)l|=g.lanes|g.childLanes,s|=g.subtreeFlags,s|=g.flags,g.return=r,g=g.sibling;return r.subtreeFlags|=s,r.childLanes=l,i}function zM(r,i,l){var s=i.pendingProps;switch($d(i),i.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return st(i),null;case 1:return st(i),null;case 3:return l=i.stateNode,s=null,r!==null&&(s=r.memoizedState.cache),i.memoizedState.cache!==s&&(i.flags|=2048),kr(xt),ee(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(r===null||r.child===null)&&(il(i)?Pr(i):r===null||r.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Wy())),st(i),null;case 26:return l=i.memoizedState,r===null?(Pr(i),l!==null?(st(i),xx(i,l)):(st(i),i.flags&=-16777217)):l?l!==r.memoizedState?(Pr(i),st(i),xx(i,l)):(st(i),i.flags&=-16777217):(r.memoizedProps!==s&&Pr(i),st(i),i.flags&=-16777217),null;case 27:je(i),l=qt.current;var g=i.type;if(r!==null&&i.stateNode!=null)r.memoizedProps!==s&&Pr(i);else{if(!s){if(i.stateNode===null)throw Error(a(166));return st(i),null}r=Ge.current,il(i)?Zy(i):(r=x1(g,s,l),i.stateNode=r,Pr(i))}return st(i),null;case 5:if(je(i),l=i.type,r!==null&&i.stateNode!=null)r.memoizedProps!==s&&Pr(i);else{if(!s){if(i.stateNode===null)throw Error(a(166));return st(i),null}if(r=Ge.current,il(i))Zy(i);else{switch(g=Ds(qt.current),r){case 1:r=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:r=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":r=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":r=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":r=g.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof s.is=="string"?g.createElement("select",{is:s.is}):g.createElement("select"),s.multiple?r.multiple=!0:s.size&&(r.size=s.size);break;default:r=typeof s.is=="string"?g.createElement(l,{is:s.is}):g.createElement(l)}}r[Ht]=i,r[tn]=s;e:for(g=i.child;g!==null;){if(g.tag===5||g.tag===6)r.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===i)break e;for(;g.sibling===null;){if(g.return===null||g.return===i)break e;g=g.return}g.sibling.return=g.return,g=g.sibling}i.stateNode=r;e:switch($t(r,l,s),l){case"button":case"input":case"select":case"textarea":r=!!s.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Pr(i)}}return st(i),i.flags&=-16777217,null;case 6:if(r&&i.stateNode!=null)r.memoizedProps!==s&&Pr(i);else{if(typeof s!="string"&&i.stateNode===null)throw Error(a(166));if(r=qt.current,il(i)){if(r=i.stateNode,l=i.memoizedProps,s=null,g=Zt,g!==null)switch(g.tag){case 27:case 5:s=g.memoizedProps}r[Ht]=i,r=!!(r.nodeValue===l||s!==null&&s.suppressHydrationWarning===!0||h1(r.nodeValue,l)),r||Ja(i)}else r=Ds(r).createTextNode(s),r[Ht]=i,i.stateNode=r}return st(i),null;case 13:if(s=i.memoizedState,r===null||r.memoizedState!==null&&r.memoizedState.dehydrated!==null){if(g=il(i),s!==null&&s.dehydrated!==null){if(r===null){if(!g)throw Error(a(318));if(g=i.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(a(317));g[Ht]=i}else ol(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;st(i),g=!1}else g=Wy(),r!==null&&r.memoizedState!==null&&(r.memoizedState.hydrationErrors=g),g=!0;if(!g)return i.flags&256?(Dr(i),i):(Dr(i),null)}if(Dr(i),(i.flags&128)!==0)return i.lanes=l,i;if(l=s!==null,r=r!==null&&r.memoizedState!==null,l){s=i.child,g=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(g=s.alternate.memoizedState.cachePool.pool);var v=null;s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(v=s.memoizedState.cachePool.pool),v!==g&&(s.flags|=2048)}return l!==r&&l&&(i.child.flags|=8192),bs(i,i.updateQueue),st(i),null;case 4:return ee(),r===null&&Fh(i.stateNode.containerInfo),st(i),null;case 10:return kr(i.type),st(i),null;case 19:if(Ce(wt),g=i.memoizedState,g===null)return st(i),null;if(s=(i.flags&128)!==0,v=g.rendering,v===null)if(s)Sl(g,!1);else{if(dt!==0||r!==null&&(r.flags&128)!==0)for(r=i.child;r!==null;){if(v=ps(r),v!==null){for(i.flags|=128,Sl(g,!1),r=v.updateQueue,i.updateQueue=r,bs(i,r),i.subtreeFlags=0,r=l,l=i.child;l!==null;)Vy(l,r),l=l.sibling;return Te(wt,wt.current&1|2),i.child}r=r.sibling}g.tail!==null&&re()>Ss&&(i.flags|=128,s=!0,Sl(g,!1),i.lanes=4194304)}else{if(!s)if(r=ps(v),r!==null){if(i.flags|=128,s=!0,r=r.updateQueue,i.updateQueue=r,bs(i,r),Sl(g,!0),g.tail===null&&g.tailMode==="hidden"&&!v.alternate&&!qe)return st(i),null}else 2*re()-g.renderingStartTime>Ss&&l!==536870912&&(i.flags|=128,s=!0,Sl(g,!1),i.lanes=4194304);g.isBackwards?(v.sibling=i.child,i.child=v):(r=g.last,r!==null?r.sibling=v:i.child=v,g.last=v)}return g.tail!==null?(i=g.tail,g.rendering=i,g.tail=i.sibling,g.renderingStartTime=re(),i.sibling=null,r=wt.current,Te(wt,s?r&1|2:r&1),i):(st(i),null);case 22:case 23:return Dr(i),Qd(),s=i.memoizedState!==null,r!==null?r.memoizedState!==null!==s&&(i.flags|=8192):s&&(i.flags|=8192),s?(l&536870912)!==0&&(i.flags&128)===0&&(st(i),i.subtreeFlags&6&&(i.flags|=8192)):st(i),l=i.updateQueue,l!==null&&bs(i,l.retryQueue),l=null,r!==null&&r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(l=r.memoizedState.cachePool.pool),s=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==l&&(i.flags|=2048),r!==null&&Ce(ni),null;case 24:return l=null,r!==null&&(l=r.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),kr(xt),st(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function PM(r,i){switch($d(i),i.tag){case 1:return r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 3:return kr(xt),ee(),r=i.flags,(r&65536)!==0&&(r&128)===0?(i.flags=r&-65537|128,i):null;case 26:case 27:case 5:return je(i),null;case 13:if(Dr(i),r=i.memoizedState,r!==null&&r.dehydrated!==null){if(i.alternate===null)throw Error(a(340));ol()}return r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 19:return Ce(wt),null;case 4:return ee(),null;case 10:return kr(i.type),null;case 22:case 23:return Dr(i),Qd(),r!==null&&Ce(ni),r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 24:return kr(xt),null;case 25:return null;default:return null}}function wx(r,i){switch($d(i),i.tag){case 3:kr(xt),ee();break;case 26:case 27:case 5:je(i);break;case 4:ee();break;case 13:Dr(i);break;case 19:Ce(wt);break;case 10:kr(i.type);break;case 22:case 23:Dr(i),Qd(),r!==null&&Ce(ni);break;case 24:kr(xt)}}function El(r,i){try{var l=i.updateQueue,s=l!==null?l.lastEffect:null;if(s!==null){var g=s.next;l=g;do{if((l.tag&r)===r){s=void 0;var v=l.create,T=l.inst;s=v(),T.destroy=s}l=l.next}while(l!==g)}}catch(C){We(i,i.return,C)}}function ba(r,i,l){try{var s=i.updateQueue,g=s!==null?s.lastEffect:null;if(g!==null){var v=g.next;s=v;do{if((s.tag&r)===r){var T=s.inst,C=T.destroy;if(C!==void 0){T.destroy=void 0,g=i;var _=l,U=C;try{U()}catch(V){We(g,_,V)}}}s=s.next}while(s!==v)}}catch(V){We(i,i.return,V)}}function Sx(r){var i=r.updateQueue;if(i!==null){var l=r.stateNode;try{sb(i,l)}catch(s){We(r,r.return,s)}}}function Ex(r,i,l){l.props=ai(r.type,r.memoizedProps),l.state=r.memoizedState;try{l.componentWillUnmount()}catch(s){We(r,i,s)}}function Al(r,i){try{var l=r.ref;if(l!==null){switch(r.tag){case 26:case 27:case 5:var s=r.stateNode;break;case 30:s=r.stateNode;break;default:s=r.stateNode}typeof l=="function"?r.refCleanup=l(s):l.current=s}}catch(g){We(r,i,g)}}function sr(r,i){var l=r.ref,s=r.refCleanup;if(l!==null)if(typeof s=="function")try{s()}catch(g){We(r,i,g)}finally{r.refCleanup=null,r=r.alternate,r!=null&&(r.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(g){We(r,i,g)}else l.current=null}function Ax(r){var i=r.type,l=r.memoizedProps,s=r.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":l.autoFocus&&s.focus();break e;case"img":l.src?s.src=l.src:l.srcSet&&(s.srcset=l.srcSet)}}catch(g){We(r,r.return,g)}}function Oh(r,i,l){try{var s=r.stateNode;tk(s,r.type,l,i),s[tn]=i}catch(g){We(r,r.return,g)}}function Ox(r){return r.tag===5||r.tag===3||r.tag===26||r.tag===27&&ja(r.type)||r.tag===4}function Th(r){e:for(;;){for(;r.sibling===null;){if(r.return===null||Ox(r.return))return null;r=r.return}for(r.sibling.return=r.return,r=r.sibling;r.tag!==5&&r.tag!==6&&r.tag!==18;){if(r.tag===27&&ja(r.type)||r.flags&2||r.child===null||r.tag===4)continue e;r.child.return=r,r=r.child}if(!(r.flags&2))return r.stateNode}}function jh(r,i,l){var s=r.tag;if(s===5||s===6)r=r.stateNode,i?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(r,i):(i=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,i.appendChild(r),l=l._reactRootContainer,l!=null||i.onclick!==null||(i.onclick=_s));else if(s!==4&&(s===27&&ja(r.type)&&(l=r.stateNode,i=null),r=r.child,r!==null))for(jh(r,i,l),r=r.sibling;r!==null;)jh(r,i,l),r=r.sibling}function xs(r,i,l){var s=r.tag;if(s===5||s===6)r=r.stateNode,i?l.insertBefore(r,i):l.appendChild(r);else if(s!==4&&(s===27&&ja(r.type)&&(l=r.stateNode),r=r.child,r!==null))for(xs(r,i,l),r=r.sibling;r!==null;)xs(r,i,l),r=r.sibling}function Tx(r){var i=r.stateNode,l=r.memoizedProps;try{for(var s=r.type,g=i.attributes;g.length;)i.removeAttributeNode(g[0]);$t(i,s,l),i[Ht]=r,i[tn]=l}catch(v){We(r,r.return,v)}}var Nr=!1,gt=!1,Ch=!1,jx=typeof WeakSet=="function"?WeakSet:Set,Mt=null;function NM(r,i){if(r=r.containerInfo,Wh=Ls,r=Ly(r),Td(r)){if("selectionStart"in r)var l={start:r.selectionStart,end:r.selectionEnd};else e:{l=(l=r.ownerDocument)&&l.defaultView||window;var s=l.getSelection&&l.getSelection();if(s&&s.rangeCount!==0){l=s.anchorNode;var g=s.anchorOffset,v=s.focusNode;s=s.focusOffset;try{l.nodeType,v.nodeType}catch{l=null;break e}var T=0,C=-1,_=-1,U=0,V=0,J=r,I=null;t:for(;;){for(var q;J!==l||g!==0&&J.nodeType!==3||(C=T+g),J!==v||s!==0&&J.nodeType!==3||(_=T+s),J.nodeType===3&&(T+=J.nodeValue.length),(q=J.firstChild)!==null;)I=J,J=q;for(;;){if(J===r)break t;if(I===l&&++U===g&&(C=T),I===v&&++V===s&&(_=T),(q=J.nextSibling)!==null)break;J=I,I=J.parentNode}J=q}l=C===-1||_===-1?null:{start:C,end:_}}else l=null}l=l||{start:0,end:0}}else l=null;for(Jh={focusedElem:r,selectionRange:l},Ls=!1,Mt=i;Mt!==null;)if(i=Mt,r=i.child,(i.subtreeFlags&1024)!==0&&r!==null)r.return=i,Mt=r;else for(;Mt!==null;){switch(i=Mt,v=i.alternate,r=i.flags,i.tag){case 0:break;case 11:case 15:break;case 1:if((r&1024)!==0&&v!==null){r=void 0,l=i,g=v.memoizedProps,v=v.memoizedState,s=l.stateNode;try{var Ee=ai(l.type,g,l.elementType===l.type);r=s.getSnapshotBeforeUpdate(Ee,v),s.__reactInternalSnapshotBeforeUpdate=r}catch(ye){We(l,l.return,ye)}}break;case 3:if((r&1024)!==0){if(r=i.stateNode.containerInfo,l=r.nodeType,l===9)np(r);else if(l===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":np(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((r&1024)!==0)throw Error(a(163))}if(r=i.sibling,r!==null){r.return=i.return,Mt=r;break}Mt=i.return}}function Cx(r,i,l){var s=l.flags;switch(l.tag){case 0:case 11:case 15:xa(r,l),s&4&&El(5,l);break;case 1:if(xa(r,l),s&4)if(r=l.stateNode,i===null)try{r.componentDidMount()}catch(T){We(l,l.return,T)}else{var g=ai(l.type,i.memoizedProps);i=i.memoizedState;try{r.componentDidUpdate(g,i,r.__reactInternalSnapshotBeforeUpdate)}catch(T){We(l,l.return,T)}}s&64&&Sx(l),s&512&&Al(l,l.return);break;case 3:if(xa(r,l),s&64&&(r=l.updateQueue,r!==null)){if(i=null,l.child!==null)switch(l.child.tag){case 27:case 5:i=l.child.stateNode;break;case 1:i=l.child.stateNode}try{sb(r,i)}catch(T){We(l,l.return,T)}}break;case 27:i===null&&s&4&&Tx(l);case 26:case 5:xa(r,l),i===null&&s&4&&Ax(l),s&512&&Al(l,l.return);break;case 12:xa(r,l);break;case 13:xa(r,l),s&4&&_x(r,l),s&64&&(r=l.memoizedState,r!==null&&(r=r.dehydrated,r!==null&&(l=YM.bind(null,l),uk(r,l))));break;case 22:if(s=l.memoizedState!==null||Nr,!s){i=i!==null&&i.memoizedState!==null||gt,g=Nr;var v=gt;Nr=s,(gt=i)&&!v?wa(r,l,(l.subtreeFlags&8772)!==0):xa(r,l),Nr=g,gt=v}break;case 30:break;default:xa(r,l)}}function Mx(r){var i=r.alternate;i!==null&&(r.alternate=null,Mx(i)),r.child=null,r.deletions=null,r.sibling=null,r.tag===5&&(i=r.stateNode,i!==null&&ld(i)),r.stateNode=null,r.return=null,r.dependencies=null,r.memoizedProps=null,r.memoizedState=null,r.pendingProps=null,r.stateNode=null,r.updateQueue=null}var at=null,an=!1;function Rr(r,i,l){for(l=l.child;l!==null;)kx(r,i,l),l=l.sibling}function kx(r,i,l){if(_e&&typeof _e.onCommitFiberUnmount=="function")try{_e.onCommitFiberUnmount(xe,l)}catch{}switch(l.tag){case 26:gt||sr(l,i),Rr(r,i,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:gt||sr(l,i);var s=at,g=an;ja(l.type)&&(at=l.stateNode,an=!1),Rr(r,i,l),zl(l.stateNode),at=s,an=g;break;case 5:gt||sr(l,i);case 6:if(s=at,g=an,at=null,Rr(r,i,l),at=s,an=g,at!==null)if(an)try{(at.nodeType===9?at.body:at.nodeName==="HTML"?at.ownerDocument.body:at).removeChild(l.stateNode)}catch(v){We(l,i,v)}else try{at.removeChild(l.stateNode)}catch(v){We(l,i,v)}break;case 18:at!==null&&(an?(r=at,y1(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,l.stateNode),Il(r)):y1(at,l.stateNode));break;case 4:s=at,g=an,at=l.stateNode.containerInfo,an=!0,Rr(r,i,l),at=s,an=g;break;case 0:case 11:case 14:case 15:gt||ba(2,l,i),gt||ba(4,l,i),Rr(r,i,l);break;case 1:gt||(sr(l,i),s=l.stateNode,typeof s.componentWillUnmount=="function"&&Ex(l,i,s)),Rr(r,i,l);break;case 21:Rr(r,i,l);break;case 22:gt=(s=gt)||l.memoizedState!==null,Rr(r,i,l),gt=s;break;default:Rr(r,i,l)}}function _x(r,i){if(i.memoizedState===null&&(r=i.alternate,r!==null&&(r=r.memoizedState,r!==null&&(r=r.dehydrated,r!==null))))try{Il(r)}catch(l){We(i,i.return,l)}}function RM(r){switch(r.tag){case 13:case 19:var i=r.stateNode;return i===null&&(i=r.stateNode=new jx),i;case 22:return r=r.stateNode,i=r._retryCache,i===null&&(i=r._retryCache=new jx),i;default:throw Error(a(435,r.tag))}}function Mh(r,i){var l=RM(r);i.forEach(function(s){var g=GM.bind(null,r,s);l.has(s)||(l.add(s),s.then(g,g))})}function hn(r,i){var l=i.deletions;if(l!==null)for(var s=0;s<l.length;s++){var g=l[s],v=r,T=i,C=T;e:for(;C!==null;){switch(C.tag){case 27:if(ja(C.type)){at=C.stateNode,an=!1;break e}break;case 5:at=C.stateNode,an=!1;break e;case 3:case 4:at=C.stateNode.containerInfo,an=!0;break e}C=C.return}if(at===null)throw Error(a(160));kx(v,T,g),at=null,an=!1,v=g.alternate,v!==null&&(v.return=null),g.return=null}if(i.subtreeFlags&13878)for(i=i.child;i!==null;)Dx(i,r),i=i.sibling}var Zn=null;function Dx(r,i){var l=r.alternate,s=r.flags;switch(r.tag){case 0:case 11:case 14:case 15:hn(i,r),pn(r),s&4&&(ba(3,r,r.return),El(3,r),ba(5,r,r.return));break;case 1:hn(i,r),pn(r),s&512&&(gt||l===null||sr(l,l.return)),s&64&&Nr&&(r=r.updateQueue,r!==null&&(s=r.callbacks,s!==null&&(l=r.shared.hiddenCallbacks,r.shared.hiddenCallbacks=l===null?s:l.concat(s))));break;case 26:var g=Zn;if(hn(i,r),pn(r),s&512&&(gt||l===null||sr(l,l.return)),s&4){var v=l!==null?l.memoizedState:null;if(s=r.memoizedState,l===null)if(s===null)if(r.stateNode===null){e:{s=r.type,l=r.memoizedProps,g=g.ownerDocument||g;t:switch(s){case"title":v=g.getElementsByTagName("title")[0],(!v||v[Vo]||v[Ht]||v.namespaceURI==="http://www.w3.org/2000/svg"||v.hasAttribute("itemprop"))&&(v=g.createElement(s),g.head.insertBefore(v,g.querySelector("head > title"))),$t(v,s,l),v[Ht]=r,jt(v),s=v;break e;case"link":var T=T1("link","href",g).get(s+(l.href||""));if(T){for(var C=0;C<T.length;C++)if(v=T[C],v.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&v.getAttribute("rel")===(l.rel==null?null:l.rel)&&v.getAttribute("title")===(l.title==null?null:l.title)&&v.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){T.splice(C,1);break t}}v=g.createElement(s),$t(v,s,l),g.head.appendChild(v);break;case"meta":if(T=T1("meta","content",g).get(s+(l.content||""))){for(C=0;C<T.length;C++)if(v=T[C],v.getAttribute("content")===(l.content==null?null:""+l.content)&&v.getAttribute("name")===(l.name==null?null:l.name)&&v.getAttribute("property")===(l.property==null?null:l.property)&&v.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&v.getAttribute("charset")===(l.charSet==null?null:l.charSet)){T.splice(C,1);break t}}v=g.createElement(s),$t(v,s,l),g.head.appendChild(v);break;default:throw Error(a(468,s))}v[Ht]=r,jt(v),s=v}r.stateNode=s}else j1(g,r.type,r.stateNode);else r.stateNode=O1(g,s,r.memoizedProps);else v!==s?(v===null?l.stateNode!==null&&(l=l.stateNode,l.parentNode.removeChild(l)):v.count--,s===null?j1(g,r.type,r.stateNode):O1(g,s,r.memoizedProps)):s===null&&r.stateNode!==null&&Oh(r,r.memoizedProps,l.memoizedProps)}break;case 27:hn(i,r),pn(r),s&512&&(gt||l===null||sr(l,l.return)),l!==null&&s&4&&Oh(r,r.memoizedProps,l.memoizedProps);break;case 5:if(hn(i,r),pn(r),s&512&&(gt||l===null||sr(l,l.return)),r.flags&32){g=r.stateNode;try{Ri(g,"")}catch(q){We(r,r.return,q)}}s&4&&r.stateNode!=null&&(g=r.memoizedProps,Oh(r,g,l!==null?l.memoizedProps:g)),s&1024&&(Ch=!0);break;case 6:if(hn(i,r),pn(r),s&4){if(r.stateNode===null)throw Error(a(162));s=r.memoizedProps,l=r.stateNode;try{l.nodeValue=s}catch(q){We(r,r.return,q)}}break;case 3:if(Ns=null,g=Zn,Zn=zs(i.containerInfo),hn(i,r),Zn=g,pn(r),s&4&&l!==null&&l.memoizedState.isDehydrated)try{Il(i.containerInfo)}catch(q){We(r,r.return,q)}Ch&&(Ch=!1,zx(r));break;case 4:s=Zn,Zn=zs(r.stateNode.containerInfo),hn(i,r),pn(r),Zn=s;break;case 12:hn(i,r),pn(r);break;case 13:hn(i,r),pn(r),r.child.flags&8192&&r.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Nh=re()),s&4&&(s=r.updateQueue,s!==null&&(r.updateQueue=null,Mh(r,s)));break;case 22:g=r.memoizedState!==null;var _=l!==null&&l.memoizedState!==null,U=Nr,V=gt;if(Nr=U||g,gt=V||_,hn(i,r),gt=V,Nr=U,pn(r),s&8192)e:for(i=r.stateNode,i._visibility=g?i._visibility&-2:i._visibility|1,g&&(l===null||_||Nr||gt||ii(r)),l=null,i=r;;){if(i.tag===5||i.tag===26){if(l===null){_=l=i;try{if(v=_.stateNode,g)T=v.style,typeof T.setProperty=="function"?T.setProperty("display","none","important"):T.display="none";else{C=_.stateNode;var J=_.memoizedProps.style,I=J!=null&&J.hasOwnProperty("display")?J.display:null;C.style.display=I==null||typeof I=="boolean"?"":(""+I).trim()}}catch(q){We(_,_.return,q)}}}else if(i.tag===6){if(l===null){_=i;try{_.stateNode.nodeValue=g?"":_.memoizedProps}catch(q){We(_,_.return,q)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===r)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break e;for(;i.sibling===null;){if(i.return===null||i.return===r)break e;l===i&&(l=null),i=i.return}l===i&&(l=null),i.sibling.return=i.return,i=i.sibling}s&4&&(s=r.updateQueue,s!==null&&(l=s.retryQueue,l!==null&&(s.retryQueue=null,Mh(r,l))));break;case 19:hn(i,r),pn(r),s&4&&(s=r.updateQueue,s!==null&&(r.updateQueue=null,Mh(r,s)));break;case 30:break;case 21:break;default:hn(i,r),pn(r)}}function pn(r){var i=r.flags;if(i&2){try{for(var l,s=r.return;s!==null;){if(Ox(s)){l=s;break}s=s.return}if(l==null)throw Error(a(160));switch(l.tag){case 27:var g=l.stateNode,v=Th(r);xs(r,v,g);break;case 5:var T=l.stateNode;l.flags&32&&(Ri(T,""),l.flags&=-33);var C=Th(r);xs(r,C,T);break;case 3:case 4:var _=l.stateNode.containerInfo,U=Th(r);jh(r,U,_);break;default:throw Error(a(161))}}catch(V){We(r,r.return,V)}r.flags&=-3}i&4096&&(r.flags&=-4097)}function zx(r){if(r.subtreeFlags&1024)for(r=r.child;r!==null;){var i=r;zx(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),r=r.sibling}}function xa(r,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)Cx(r,i.alternate,i),i=i.sibling}function ii(r){for(r=r.child;r!==null;){var i=r;switch(i.tag){case 0:case 11:case 14:case 15:ba(4,i,i.return),ii(i);break;case 1:sr(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&Ex(i,i.return,l),ii(i);break;case 27:zl(i.stateNode);case 26:case 5:sr(i,i.return),ii(i);break;case 22:i.memoizedState===null&&ii(i);break;case 30:ii(i);break;default:ii(i)}r=r.sibling}}function wa(r,i,l){for(l=l&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var s=i.alternate,g=r,v=i,T=v.flags;switch(v.tag){case 0:case 11:case 15:wa(g,v,l),El(4,v);break;case 1:if(wa(g,v,l),s=v,g=s.stateNode,typeof g.componentDidMount=="function")try{g.componentDidMount()}catch(U){We(s,s.return,U)}if(s=v,g=s.updateQueue,g!==null){var C=s.stateNode;try{var _=g.shared.hiddenCallbacks;if(_!==null)for(g.shared.hiddenCallbacks=null,g=0;g<_.length;g++)ub(_[g],C)}catch(U){We(s,s.return,U)}}l&&T&64&&Sx(v),Al(v,v.return);break;case 27:Tx(v);case 26:case 5:wa(g,v,l),l&&s===null&&T&4&&Ax(v),Al(v,v.return);break;case 12:wa(g,v,l);break;case 13:wa(g,v,l),l&&T&4&&_x(g,v);break;case 22:v.memoizedState===null&&wa(g,v,l),Al(v,v.return);break;case 30:break;default:wa(g,v,l)}i=i.sibling}}function kh(r,i){var l=null;r!==null&&r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(l=r.memoizedState.cachePool.pool),r=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(r=i.memoizedState.cachePool.pool),r!==l&&(r!=null&&r.refCount++,l!=null&&sl(l))}function _h(r,i){r=null,i.alternate!==null&&(r=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==r&&(i.refCount++,r!=null&&sl(r))}function cr(r,i,l,s){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)Px(r,i,l,s),i=i.sibling}function Px(r,i,l,s){var g=i.flags;switch(i.tag){case 0:case 11:case 15:cr(r,i,l,s),g&2048&&El(9,i);break;case 1:cr(r,i,l,s);break;case 3:cr(r,i,l,s),g&2048&&(r=null,i.alternate!==null&&(r=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==r&&(i.refCount++,r!=null&&sl(r)));break;case 12:if(g&2048){cr(r,i,l,s),r=i.stateNode;try{var v=i.memoizedProps,T=v.id,C=v.onPostCommit;typeof C=="function"&&C(T,i.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(_){We(i,i.return,_)}}else cr(r,i,l,s);break;case 13:cr(r,i,l,s);break;case 23:break;case 22:v=i.stateNode,T=i.alternate,i.memoizedState!==null?v._visibility&2?cr(r,i,l,s):Ol(r,i):v._visibility&2?cr(r,i,l,s):(v._visibility|=2,to(r,i,l,s,(i.subtreeFlags&10256)!==0)),g&2048&&kh(T,i);break;case 24:cr(r,i,l,s),g&2048&&_h(i.alternate,i);break;default:cr(r,i,l,s)}}function to(r,i,l,s,g){for(g=g&&(i.subtreeFlags&10256)!==0,i=i.child;i!==null;){var v=r,T=i,C=l,_=s,U=T.flags;switch(T.tag){case 0:case 11:case 15:to(v,T,C,_,g),El(8,T);break;case 23:break;case 22:var V=T.stateNode;T.memoizedState!==null?V._visibility&2?to(v,T,C,_,g):Ol(v,T):(V._visibility|=2,to(v,T,C,_,g)),g&&U&2048&&kh(T.alternate,T);break;case 24:to(v,T,C,_,g),g&&U&2048&&_h(T.alternate,T);break;default:to(v,T,C,_,g)}i=i.sibling}}function Ol(r,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var l=r,s=i,g=s.flags;switch(s.tag){case 22:Ol(l,s),g&2048&&kh(s.alternate,s);break;case 24:Ol(l,s),g&2048&&_h(s.alternate,s);break;default:Ol(l,s)}i=i.sibling}}var Tl=8192;function no(r){if(r.subtreeFlags&Tl)for(r=r.child;r!==null;)Nx(r),r=r.sibling}function Nx(r){switch(r.tag){case 26:no(r),r.flags&Tl&&r.memoizedState!==null&&wk(Zn,r.memoizedState,r.memoizedProps);break;case 5:no(r);break;case 3:case 4:var i=Zn;Zn=zs(r.stateNode.containerInfo),no(r),Zn=i;break;case 22:r.memoizedState===null&&(i=r.alternate,i!==null&&i.memoizedState!==null?(i=Tl,Tl=16777216,no(r),Tl=i):no(r));break;default:no(r)}}function Rx(r){var i=r.alternate;if(i!==null&&(r=i.child,r!==null)){i.child=null;do i=r.sibling,r.sibling=null,r=i;while(r!==null)}}function jl(r){var i=r.deletions;if((r.flags&16)!==0){if(i!==null)for(var l=0;l<i.length;l++){var s=i[l];Mt=s,Lx(s,r)}Rx(r)}if(r.subtreeFlags&10256)for(r=r.child;r!==null;)$x(r),r=r.sibling}function $x(r){switch(r.tag){case 0:case 11:case 15:jl(r),r.flags&2048&&ba(9,r,r.return);break;case 3:jl(r);break;case 12:jl(r);break;case 22:var i=r.stateNode;r.memoizedState!==null&&i._visibility&2&&(r.return===null||r.return.tag!==13)?(i._visibility&=-3,ws(r)):jl(r);break;default:jl(r)}}function ws(r){var i=r.deletions;if((r.flags&16)!==0){if(i!==null)for(var l=0;l<i.length;l++){var s=i[l];Mt=s,Lx(s,r)}Rx(r)}for(r=r.child;r!==null;){switch(i=r,i.tag){case 0:case 11:case 15:ba(8,i,i.return),ws(i);break;case 22:l=i.stateNode,l._visibility&2&&(l._visibility&=-3,ws(i));break;default:ws(i)}r=r.sibling}}function Lx(r,i){for(;Mt!==null;){var l=Mt;switch(l.tag){case 0:case 11:case 15:ba(8,l,i);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var s=l.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:sl(l.memoizedState.cache)}if(s=l.child,s!==null)s.return=l,Mt=s;else e:for(l=r;Mt!==null;){s=Mt;var g=s.sibling,v=s.return;if(Mx(s),s===l){Mt=null;break e}if(g!==null){g.return=v,Mt=g;break e}Mt=v}}}var $M={getCacheForType:function(r){var i=Yt(xt),l=i.data.get(r);return l===void 0&&(l=r(),i.data.set(r,l)),l}},LM=typeof WeakMap=="function"?WeakMap:Map,Ke=0,et=null,De=null,$e=0,Xe=0,gn=null,Sa=!1,ro=!1,Dh=!1,$r=0,dt=0,Ea=0,oi=0,zh=0,Nn=0,ao=0,Cl=null,on=null,Ph=!1,Nh=0,Ss=1/0,Es=null,Aa=null,Rt=0,Oa=null,io=null,oo=0,Rh=0,$h=null,Bx=null,Ml=0,Lh=null;function mn(){if((Ke&2)!==0&&$e!==0)return $e&-$e;if($.T!==null){var r=Xi;return r!==0?r:Gh()}return ty()}function Ux(){Nn===0&&(Nn=($e&536870912)===0||qe?Ci():536870912);var r=Pn.current;return r!==null&&(r.flags|=32),Nn}function vn(r,i,l){(r===et&&(Xe===2||Xe===9)||r.cancelPendingCommit!==null)&&(lo(r,0),Ta(r,$e,Nn,!1)),Xo(r,l),((Ke&2)===0||r!==et)&&(r===et&&((Ke&2)===0&&(oi|=l),dt===4&&Ta(r,$e,Nn,!1)),fr(r))}function Ix(r,i,l){if((Ke&6)!==0)throw Error(a(327));var s=!l&&(i&124)===0&&(i&r.expiredLanes)===0||jn(r,i),g=s?IM(r,i):Ih(r,i,!0),v=s;do{if(g===0){ro&&!s&&Ta(r,i,0,!1);break}else{if(l=r.current.alternate,v&&!BM(l)){g=Ih(r,i,!1),v=!1;continue}if(g===2){if(v=i,r.errorRecoveryDisabledLanes&v)var T=0;else T=r.pendingLanes&-536870913,T=T!==0?T:T&536870912?536870912:0;if(T!==0){i=T;e:{var C=r;g=Cl;var _=C.current.memoizedState.isDehydrated;if(_&&(lo(C,T).flags|=256),T=Ih(C,T,!1),T!==2){if(Dh&&!_){C.errorRecoveryDisabledLanes|=v,oi|=v,g=4;break e}v=on,on=g,v!==null&&(on===null?on=v:on.push.apply(on,v))}g=T}if(v=!1,g!==2)continue}}if(g===1){lo(r,0),Ta(r,i,0,!0);break}e:{switch(s=r,v=g,v){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:Ta(s,i,Nn,!Sa);break e;case 2:on=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(g=Nh+300-re(),10<g)){if(Ta(s,i,Nn,!Sa),ut(s,0,!0)!==0)break e;s.timeoutHandle=m1(qx.bind(null,s,l,on,Es,Ph,i,Nn,oi,ao,Sa,v,2,-0,0),g);break e}qx(s,l,on,Es,Ph,i,Nn,oi,ao,Sa,v,0,-0,0)}}break}while(!0);fr(r)}function qx(r,i,l,s,g,v,T,C,_,U,V,J,I,q){if(r.timeoutHandle=-1,J=i.subtreeFlags,(J&8192||(J&16785408)===16785408)&&(Rl={stylesheets:null,count:0,unsuspend:xk},Nx(i),J=Sk(),J!==null)){r.cancelPendingCommit=J(Fx.bind(null,r,i,v,l,s,g,T,C,_,V,1,I,q)),Ta(r,v,T,!U);return}Fx(r,i,v,l,s,g,T,C,_)}function BM(r){for(var i=r;;){var l=i.tag;if((l===0||l===11||l===15)&&i.flags&16384&&(l=i.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var s=0;s<l.length;s++){var g=l[s],v=g.getSnapshot;g=g.value;try{if(!fn(v(),g))return!1}catch{return!1}}if(l=i.child,i.subtreeFlags&16384&&l!==null)l.return=i,i=l;else{if(i===r)break;for(;i.sibling===null;){if(i.return===null||i.return===r)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Ta(r,i,l,s){i&=~zh,i&=~oi,r.suspendedLanes|=i,r.pingedLanes&=~i,s&&(r.warmLanes|=i),s=r.expirationTimes;for(var g=i;0<g;){var v=31-ct(g),T=1<<v;s[v]=-1,g&=~T}l!==0&&J0(r,l,i)}function As(){return(Ke&6)===0?(kl(0),!1):!0}function Bh(){if(De!==null){if(Xe===0)var r=De.return;else r=De,Mr=ei=null,nh(r),Ji=null,xl=0,r=De;for(;r!==null;)wx(r.alternate,r),r=r.return;De=null}}function lo(r,i){var l=r.timeoutHandle;l!==-1&&(r.timeoutHandle=-1,rk(l)),l=r.cancelPendingCommit,l!==null&&(r.cancelPendingCommit=null,l()),Bh(),et=r,De=l=Tr(r.current,null),$e=i,Xe=0,gn=null,Sa=!1,ro=jn(r,i),Dh=!1,ao=Nn=zh=oi=Ea=dt=0,on=Cl=null,Ph=!1,(i&8)!==0&&(i|=i&32);var s=r.entangledLanes;if(s!==0)for(r=r.entanglements,s&=i;0<s;){var g=31-ct(s),v=1<<g;i|=r[g],s&=~v}return $r=i,Ku(),l}function Hx(r,i){Me=null,$.H=fs,i===fl||i===ts?(i=ob(),Xe=3):i===rb?(i=ob(),Xe=4):Xe=i===lx?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,gn=i,De===null&&(dt=1,ms(r,kn(i,r.current)))}function Yx(){var r=$.H;return $.H=fs,r===null?fs:r}function Gx(){var r=$.A;return $.A=$M,r}function Uh(){dt=4,Sa||($e&4194048)!==$e&&Pn.current!==null||(ro=!0),(Ea&134217727)===0&&(oi&134217727)===0||et===null||Ta(et,$e,Nn,!1)}function Ih(r,i,l){var s=Ke;Ke|=2;var g=Yx(),v=Gx();(et!==r||$e!==i)&&(Es=null,lo(r,i)),i=!1;var T=dt;e:do try{if(Xe!==0&&De!==null){var C=De,_=gn;switch(Xe){case 8:Bh(),T=6;break e;case 3:case 2:case 9:case 6:Pn.current===null&&(i=!0);var U=Xe;if(Xe=0,gn=null,uo(r,C,_,U),l&&ro){T=0;break e}break;default:U=Xe,Xe=0,gn=null,uo(r,C,_,U)}}UM(),T=dt;break}catch(V){Hx(r,V)}while(!0);return i&&r.shellSuspendCounter++,Mr=ei=null,Ke=s,$.H=g,$.A=v,De===null&&(et=null,$e=0,Ku()),T}function UM(){for(;De!==null;)Kx(De)}function IM(r,i){var l=Ke;Ke|=2;var s=Yx(),g=Gx();et!==r||$e!==i?(Es=null,Ss=re()+500,lo(r,i)):ro=jn(r,i);e:do try{if(Xe!==0&&De!==null){i=De;var v=gn;t:switch(Xe){case 1:Xe=0,gn=null,uo(r,i,v,1);break;case 2:case 9:if(ab(v)){Xe=0,gn=null,Xx(i);break}i=function(){Xe!==2&&Xe!==9||et!==r||(Xe=7),fr(r)},v.then(i,i);break e;case 3:Xe=7;break e;case 4:Xe=5;break e;case 7:ab(v)?(Xe=0,gn=null,Xx(i)):(Xe=0,gn=null,uo(r,i,v,7));break;case 5:var T=null;switch(De.tag){case 26:T=De.memoizedState;case 5:case 27:var C=De;if(!T||C1(T)){Xe=0,gn=null;var _=C.sibling;if(_!==null)De=_;else{var U=C.return;U!==null?(De=U,Os(U)):De=null}break t}}Xe=0,gn=null,uo(r,i,v,5);break;case 6:Xe=0,gn=null,uo(r,i,v,6);break;case 8:Bh(),dt=6;break e;default:throw Error(a(462))}}qM();break}catch(V){Hx(r,V)}while(!0);return Mr=ei=null,$.H=s,$.A=g,Ke=l,De!==null?0:(et=null,$e=0,Ku(),dt)}function qM(){for(;De!==null&&!X();)Kx(De)}function Kx(r){var i=bx(r.alternate,r,$r);r.memoizedProps=r.pendingProps,i===null?Os(r):De=i}function Xx(r){var i=r,l=i.alternate;switch(i.tag){case 15:case 0:i=hx(l,i,i.pendingProps,i.type,void 0,$e);break;case 11:i=hx(l,i,i.pendingProps,i.type.render,i.ref,$e);break;case 5:nh(i);default:wx(l,i),i=De=Vy(i,$r),i=bx(l,i,$r)}r.memoizedProps=r.pendingProps,i===null?Os(r):De=i}function uo(r,i,l,s){Mr=ei=null,nh(i),Ji=null,xl=0;var g=i.return;try{if(_M(r,g,i,l,$e)){dt=1,ms(r,kn(l,r.current)),De=null;return}}catch(v){if(g!==null)throw De=g,v;dt=1,ms(r,kn(l,r.current)),De=null;return}i.flags&32768?(qe||s===1?r=!0:ro||($e&536870912)!==0?r=!1:(Sa=r=!0,(s===2||s===9||s===3||s===6)&&(s=Pn.current,s!==null&&s.tag===13&&(s.flags|=16384))),Vx(i,r)):Os(i)}function Os(r){var i=r;do{if((i.flags&32768)!==0){Vx(i,Sa);return}r=i.return;var l=zM(i.alternate,i,$r);if(l!==null){De=l;return}if(i=i.sibling,i!==null){De=i;return}De=i=r}while(i!==null);dt===0&&(dt=5)}function Vx(r,i){do{var l=PM(r.alternate,r);if(l!==null){l.flags&=32767,De=l;return}if(l=r.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!i&&(r=r.sibling,r!==null)){De=r;return}De=r=l}while(r!==null);dt=6,De=null}function Fx(r,i,l,s,g,v,T,C,_){r.cancelPendingCommit=null;do Ts();while(Rt!==0);if((Ke&6)!==0)throw Error(a(327));if(i!==null){if(i===r.current)throw Error(a(177));if(v=i.lanes|i.childLanes,v|=_d,x6(r,l,v,T,C,_),r===et&&(De=et=null,$e=0),io=i,Oa=r,oo=l,Rh=v,$h=g,Bx=s,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(r.callbackNode=null,r.callbackPriority=0,KM(de,function(){return e1(),null})):(r.callbackNode=null,r.callbackPriority=0),s=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||s){s=$.T,$.T=null,g=K.p,K.p=2,T=Ke,Ke|=4;try{NM(r,i,l)}finally{Ke=T,K.p=g,$.T=s}}Rt=1,Zx(),Qx(),Wx()}}function Zx(){if(Rt===1){Rt=0;var r=Oa,i=io,l=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||l){l=$.T,$.T=null;var s=K.p;K.p=2;var g=Ke;Ke|=4;try{Dx(i,r);var v=Jh,T=Ly(r.containerInfo),C=v.focusedElem,_=v.selectionRange;if(T!==C&&C&&C.ownerDocument&&$y(C.ownerDocument.documentElement,C)){if(_!==null&&Td(C)){var U=_.start,V=_.end;if(V===void 0&&(V=U),"selectionStart"in C)C.selectionStart=U,C.selectionEnd=Math.min(V,C.value.length);else{var J=C.ownerDocument||document,I=J&&J.defaultView||window;if(I.getSelection){var q=I.getSelection(),Ee=C.textContent.length,ye=Math.min(_.start,Ee),Qe=_.end===void 0?ye:Math.min(_.end,Ee);!q.extend&&ye>Qe&&(T=Qe,Qe=ye,ye=T);var R=Ry(C,ye),P=Ry(C,Qe);if(R&&P&&(q.rangeCount!==1||q.anchorNode!==R.node||q.anchorOffset!==R.offset||q.focusNode!==P.node||q.focusOffset!==P.offset)){var B=J.createRange();B.setStart(R.node,R.offset),q.removeAllRanges(),ye>Qe?(q.addRange(B),q.extend(P.node,P.offset)):(B.setEnd(P.node,P.offset),q.addRange(B))}}}}for(J=[],q=C;q=q.parentNode;)q.nodeType===1&&J.push({element:q,left:q.scrollLeft,top:q.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<J.length;C++){var Z=J[C];Z.element.scrollLeft=Z.left,Z.element.scrollTop=Z.top}}Ls=!!Wh,Jh=Wh=null}finally{Ke=g,K.p=s,$.T=l}}r.current=i,Rt=2}}function Qx(){if(Rt===2){Rt=0;var r=Oa,i=io,l=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||l){l=$.T,$.T=null;var s=K.p;K.p=2;var g=Ke;Ke|=4;try{Cx(r,i.alternate,i)}finally{Ke=g,K.p=s,$.T=l}}Rt=3}}function Wx(){if(Rt===4||Rt===3){Rt=0,ne();var r=Oa,i=io,l=oo,s=Bx;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?Rt=5:(Rt=0,io=Oa=null,Jx(r,r.pendingLanes));var g=r.pendingLanes;if(g===0&&(Aa=null),id(l),i=i.stateNode,_e&&typeof _e.onCommitFiberRoot=="function")try{_e.onCommitFiberRoot(xe,i,void 0,(i.current.flags&128)===128)}catch{}if(s!==null){i=$.T,g=K.p,K.p=2,$.T=null;try{for(var v=r.onRecoverableError,T=0;T<s.length;T++){var C=s[T];v(C.value,{componentStack:C.stack})}}finally{$.T=i,K.p=g}}(oo&3)!==0&&Ts(),fr(r),g=r.pendingLanes,(l&4194090)!==0&&(g&42)!==0?r===Lh?Ml++:(Ml=0,Lh=r):Ml=0,kl(0)}}function Jx(r,i){(r.pooledCacheLanes&=i)===0&&(i=r.pooledCache,i!=null&&(r.pooledCache=null,sl(i)))}function Ts(r){return Zx(),Qx(),Wx(),e1()}function e1(){if(Rt!==5)return!1;var r=Oa,i=Rh;Rh=0;var l=id(oo),s=$.T,g=K.p;try{K.p=32>l?32:l,$.T=null,l=$h,$h=null;var v=Oa,T=oo;if(Rt=0,io=Oa=null,oo=0,(Ke&6)!==0)throw Error(a(331));var C=Ke;if(Ke|=4,$x(v.current),Px(v,v.current,T,l),Ke=C,kl(0,!1),_e&&typeof _e.onPostCommitFiberRoot=="function")try{_e.onPostCommitFiberRoot(xe,v)}catch{}return!0}finally{K.p=g,$.T=s,Jx(r,i)}}function t1(r,i,l){i=kn(l,i),i=mh(r.stateNode,i,2),r=ga(r,i,2),r!==null&&(Xo(r,2),fr(r))}function We(r,i,l){if(r.tag===3)t1(r,r,l);else for(;i!==null;){if(i.tag===3){t1(i,r,l);break}else if(i.tag===1){var s=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Aa===null||!Aa.has(s))){r=kn(l,r),l=ix(2),s=ga(i,l,2),s!==null&&(ox(l,s,i,r),Xo(s,2),fr(s));break}}i=i.return}}function qh(r,i,l){var s=r.pingCache;if(s===null){s=r.pingCache=new LM;var g=new Set;s.set(i,g)}else g=s.get(i),g===void 0&&(g=new Set,s.set(i,g));g.has(l)||(Dh=!0,g.add(l),r=HM.bind(null,r,i,l),i.then(r,r))}function HM(r,i,l){var s=r.pingCache;s!==null&&s.delete(i),r.pingedLanes|=r.suspendedLanes&l,r.warmLanes&=~l,et===r&&($e&l)===l&&(dt===4||dt===3&&($e&62914560)===$e&&300>re()-Nh?(Ke&2)===0&&lo(r,0):zh|=l,ao===$e&&(ao=0)),fr(r)}function n1(r,i){i===0&&(i=W0()),r=Hi(r,i),r!==null&&(Xo(r,i),fr(r))}function YM(r){var i=r.memoizedState,l=0;i!==null&&(l=i.retryLane),n1(r,l)}function GM(r,i){var l=0;switch(r.tag){case 13:var s=r.stateNode,g=r.memoizedState;g!==null&&(l=g.retryLane);break;case 19:s=r.stateNode;break;case 22:s=r.stateNode._retryCache;break;default:throw Error(a(314))}s!==null&&s.delete(i),n1(r,l)}function KM(r,i){return Q(r,i)}var js=null,so=null,Hh=!1,Cs=!1,Yh=!1,li=0;function fr(r){r!==so&&r.next===null&&(so===null?js=so=r:so=so.next=r),Cs=!0,Hh||(Hh=!0,VM())}function kl(r,i){if(!Yh&&Cs){Yh=!0;do for(var l=!1,s=js;s!==null;){if(r!==0){var g=s.pendingLanes;if(g===0)var v=0;else{var T=s.suspendedLanes,C=s.pingedLanes;v=(1<<31-ct(42|r)+1)-1,v&=g&~(T&~C),v=v&201326741?v&201326741|1:v?v|2:0}v!==0&&(l=!0,o1(s,v))}else v=$e,v=ut(s,s===et?v:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(v&3)===0||jn(s,v)||(l=!0,o1(s,v));s=s.next}while(l);Yh=!1}}function XM(){r1()}function r1(){Cs=Hh=!1;var r=0;li!==0&&(nk()&&(r=li),li=0);for(var i=re(),l=null,s=js;s!==null;){var g=s.next,v=a1(s,i);v===0?(s.next=null,l===null?js=g:l.next=g,g===null&&(so=l)):(l=s,(r!==0||(v&3)!==0)&&(Cs=!0)),s=g}kl(r)}function a1(r,i){for(var l=r.suspendedLanes,s=r.pingedLanes,g=r.expirationTimes,v=r.pendingLanes&-62914561;0<v;){var T=31-ct(v),C=1<<T,_=g[T];_===-1?((C&l)===0||(C&s)!==0)&&(g[T]=nd(C,i)):_<=i&&(r.expiredLanes|=C),v&=~C}if(i=et,l=$e,l=ut(r,r===i?l:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),s=r.callbackNode,l===0||r===i&&(Xe===2||Xe===9)||r.cancelPendingCommit!==null)return s!==null&&s!==null&&H(s),r.callbackNode=null,r.callbackPriority=0;if((l&3)===0||jn(r,l)){if(i=l&-l,i===r.callbackPriority)return i;switch(s!==null&&H(s),id(l)){case 2:case 8:l=he;break;case 32:l=de;break;case 268435456:l=He;break;default:l=de}return s=i1.bind(null,r),l=Q(l,s),r.callbackPriority=i,r.callbackNode=l,i}return s!==null&&s!==null&&H(s),r.callbackPriority=2,r.callbackNode=null,2}function i1(r,i){if(Rt!==0&&Rt!==5)return r.callbackNode=null,r.callbackPriority=0,null;var l=r.callbackNode;if(Ts()&&r.callbackNode!==l)return null;var s=$e;return s=ut(r,r===et?s:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),s===0?null:(Ix(r,s,i),a1(r,re()),r.callbackNode!=null&&r.callbackNode===l?i1.bind(null,r):null)}function o1(r,i){if(Ts())return null;Ix(r,i,!0)}function VM(){ak(function(){(Ke&6)!==0?Q(Oe,XM):r1()})}function Gh(){return li===0&&(li=Ci()),li}function l1(r){return r==null||typeof r=="symbol"||typeof r=="boolean"?null:typeof r=="function"?r:Bu(""+r)}function u1(r,i){var l=i.ownerDocument.createElement("input");return l.name=i.name,l.value=i.value,r.id&&l.setAttribute("form",r.id),i.parentNode.insertBefore(l,i),r=new FormData(r),l.parentNode.removeChild(l),r}function FM(r,i,l,s,g){if(i==="submit"&&l&&l.stateNode===g){var v=l1((g[tn]||null).action),T=s.submitter;T&&(i=(i=T[tn]||null)?l1(i.formAction):T.getAttribute("formAction"),i!==null&&(v=i,T=null));var C=new Hu("action","action",null,s,g);r.push({event:C,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(li!==0){var _=T?u1(g,T):new FormData(g);fh(l,{pending:!0,data:_,method:g.method,action:v},null,_)}}else typeof v=="function"&&(C.preventDefault(),_=T?u1(g,T):new FormData(g),fh(l,{pending:!0,data:_,method:g.method,action:v},v,_))},currentTarget:g}]})}}for(var Kh=0;Kh<kd.length;Kh++){var Xh=kd[Kh],ZM=Xh.toLowerCase(),QM=Xh[0].toUpperCase()+Xh.slice(1);Fn(ZM,"on"+QM)}Fn(Iy,"onAnimationEnd"),Fn(qy,"onAnimationIteration"),Fn(Hy,"onAnimationStart"),Fn("dblclick","onDoubleClick"),Fn("focusin","onFocus"),Fn("focusout","onBlur"),Fn(pM,"onTransitionRun"),Fn(gM,"onTransitionStart"),Fn(mM,"onTransitionCancel"),Fn(Yy,"onTransitionEnd"),zi("onMouseEnter",["mouseout","mouseover"]),zi("onMouseLeave",["mouseout","mouseover"]),zi("onPointerEnter",["pointerout","pointerover"]),zi("onPointerLeave",["pointerout","pointerover"]),Ga("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ga("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ga("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ga("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ga("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ga("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _l="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),WM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_l));function s1(r,i){i=(i&4)!==0;for(var l=0;l<r.length;l++){var s=r[l],g=s.event;s=s.listeners;e:{var v=void 0;if(i)for(var T=s.length-1;0<=T;T--){var C=s[T],_=C.instance,U=C.currentTarget;if(C=C.listener,_!==v&&g.isPropagationStopped())break e;v=C,g.currentTarget=U;try{v(g)}catch(V){gs(V)}g.currentTarget=null,v=_}else for(T=0;T<s.length;T++){if(C=s[T],_=C.instance,U=C.currentTarget,C=C.listener,_!==v&&g.isPropagationStopped())break e;v=C,g.currentTarget=U;try{v(g)}catch(V){gs(V)}g.currentTarget=null,v=_}}}}function ze(r,i){var l=i[od];l===void 0&&(l=i[od]=new Set);var s=r+"__bubble";l.has(s)||(c1(i,r,2,!1),l.add(s))}function Vh(r,i,l){var s=0;i&&(s|=4),c1(l,r,s,i)}var Ms="_reactListening"+Math.random().toString(36).slice(2);function Fh(r){if(!r[Ms]){r[Ms]=!0,ry.forEach(function(l){l!=="selectionchange"&&(WM.has(l)||Vh(l,!1,r),Vh(l,!0,r))});var i=r.nodeType===9?r:r.ownerDocument;i===null||i[Ms]||(i[Ms]=!0,Vh("selectionchange",!1,i))}}function c1(r,i,l,s){switch(P1(i)){case 2:var g=Ok;break;case 8:g=Tk;break;default:g=sp}l=g.bind(null,i,l,r),g=void 0,!vd||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(g=!0),s?g!==void 0?r.addEventListener(i,l,{capture:!0,passive:g}):r.addEventListener(i,l,!0):g!==void 0?r.addEventListener(i,l,{passive:g}):r.addEventListener(i,l,!1)}function Zh(r,i,l,s,g){var v=s;if((i&1)===0&&(i&2)===0&&s!==null)e:for(;;){if(s===null)return;var T=s.tag;if(T===3||T===4){var C=s.stateNode.containerInfo;if(C===g)break;if(T===4)for(T=s.return;T!==null;){var _=T.tag;if((_===3||_===4)&&T.stateNode.containerInfo===g)return;T=T.return}for(;C!==null;){if(T=ki(C),T===null)return;if(_=T.tag,_===5||_===6||_===26||_===27){s=v=T;continue e}C=C.parentNode}}s=s.return}vy(function(){var U=v,V=gd(l),J=[];e:{var I=Gy.get(r);if(I!==void 0){var q=Hu,Ee=r;switch(r){case"keypress":if(Iu(l)===0)break e;case"keydown":case"keyup":q=K6;break;case"focusin":Ee="focus",q=wd;break;case"focusout":Ee="blur",q=wd;break;case"beforeblur":case"afterblur":q=wd;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":q=xy;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":q=P6;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":q=F6;break;case Iy:case qy:case Hy:q=$6;break;case Yy:q=Q6;break;case"scroll":case"scrollend":q=D6;break;case"wheel":q=J6;break;case"copy":case"cut":case"paste":q=B6;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":q=Sy;break;case"toggle":case"beforetoggle":q=tM}var ye=(i&4)!==0,Qe=!ye&&(r==="scroll"||r==="scrollend"),R=ye?I!==null?I+"Capture":null:I;ye=[];for(var P=U,B;P!==null;){var Z=P;if(B=Z.stateNode,Z=Z.tag,Z!==5&&Z!==26&&Z!==27||B===null||R===null||(Z=Zo(P,R),Z!=null&&ye.push(Dl(P,Z,B))),Qe)break;P=P.return}0<ye.length&&(I=new q(I,Ee,null,l,V),J.push({event:I,listeners:ye}))}}if((i&7)===0){e:{if(I=r==="mouseover"||r==="pointerover",q=r==="mouseout"||r==="pointerout",I&&l!==pd&&(Ee=l.relatedTarget||l.fromElement)&&(ki(Ee)||Ee[Mi]))break e;if((q||I)&&(I=V.window===V?V:(I=V.ownerDocument)?I.defaultView||I.parentWindow:window,q?(Ee=l.relatedTarget||l.toElement,q=U,Ee=Ee?ki(Ee):null,Ee!==null&&(Qe=u(Ee),ye=Ee.tag,Ee!==Qe||ye!==5&&ye!==27&&ye!==6)&&(Ee=null)):(q=null,Ee=U),q!==Ee)){if(ye=xy,Z="onMouseLeave",R="onMouseEnter",P="mouse",(r==="pointerout"||r==="pointerover")&&(ye=Sy,Z="onPointerLeave",R="onPointerEnter",P="pointer"),Qe=q==null?I:Fo(q),B=Ee==null?I:Fo(Ee),I=new ye(Z,P+"leave",q,l,V),I.target=Qe,I.relatedTarget=B,Z=null,ki(V)===U&&(ye=new ye(R,P+"enter",Ee,l,V),ye.target=B,ye.relatedTarget=Qe,Z=ye),Qe=Z,q&&Ee)t:{for(ye=q,R=Ee,P=0,B=ye;B;B=co(B))P++;for(B=0,Z=R;Z;Z=co(Z))B++;for(;0<P-B;)ye=co(ye),P--;for(;0<B-P;)R=co(R),B--;for(;P--;){if(ye===R||R!==null&&ye===R.alternate)break t;ye=co(ye),R=co(R)}ye=null}else ye=null;q!==null&&f1(J,I,q,ye,!1),Ee!==null&&Qe!==null&&f1(J,Qe,Ee,ye,!0)}}e:{if(I=U?Fo(U):window,q=I.nodeName&&I.nodeName.toLowerCase(),q==="select"||q==="input"&&I.type==="file")var fe=ky;else if(Cy(I))if(_y)fe=fM;else{fe=sM;var ke=uM}else q=I.nodeName,!q||q.toLowerCase()!=="input"||I.type!=="checkbox"&&I.type!=="radio"?U&&hd(U.elementType)&&(fe=ky):fe=cM;if(fe&&(fe=fe(r,U))){My(J,fe,l,V);break e}ke&&ke(r,I,U),r==="focusout"&&U&&I.type==="number"&&U.memoizedProps.value!=null&&dd(I,"number",I.value)}switch(ke=U?Fo(U):window,r){case"focusin":(Cy(ke)||ke.contentEditable==="true")&&(Ui=ke,jd=U,al=null);break;case"focusout":al=jd=Ui=null;break;case"mousedown":Cd=!0;break;case"contextmenu":case"mouseup":case"dragend":Cd=!1,By(J,l,V);break;case"selectionchange":if(hM)break;case"keydown":case"keyup":By(J,l,V)}var pe;if(Ed)e:{switch(r){case"compositionstart":var be="onCompositionStart";break e;case"compositionend":be="onCompositionEnd";break e;case"compositionupdate":be="onCompositionUpdate";break e}be=void 0}else Bi?Ty(r,l)&&(be="onCompositionEnd"):r==="keydown"&&l.keyCode===229&&(be="onCompositionStart");be&&(Ey&&l.locale!=="ko"&&(Bi||be!=="onCompositionStart"?be==="onCompositionEnd"&&Bi&&(pe=yy()):(fa=V,yd="value"in fa?fa.value:fa.textContent,Bi=!0)),ke=ks(U,be),0<ke.length&&(be=new wy(be,r,null,l,V),J.push({event:be,listeners:ke}),pe?be.data=pe:(pe=jy(l),pe!==null&&(be.data=pe)))),(pe=rM?aM(r,l):iM(r,l))&&(be=ks(U,"onBeforeInput"),0<be.length&&(ke=new wy("onBeforeInput","beforeinput",null,l,V),J.push({event:ke,listeners:be}),ke.data=pe)),FM(J,r,U,l,V)}s1(J,i)})}function Dl(r,i,l){return{instance:r,listener:i,currentTarget:l}}function ks(r,i){for(var l=i+"Capture",s=[];r!==null;){var g=r,v=g.stateNode;if(g=g.tag,g!==5&&g!==26&&g!==27||v===null||(g=Zo(r,l),g!=null&&s.unshift(Dl(r,g,v)),g=Zo(r,i),g!=null&&s.push(Dl(r,g,v))),r.tag===3)return s;r=r.return}return[]}function co(r){if(r===null)return null;do r=r.return;while(r&&r.tag!==5&&r.tag!==27);return r||null}function f1(r,i,l,s,g){for(var v=i._reactName,T=[];l!==null&&l!==s;){var C=l,_=C.alternate,U=C.stateNode;if(C=C.tag,_!==null&&_===s)break;C!==5&&C!==26&&C!==27||U===null||(_=U,g?(U=Zo(l,v),U!=null&&T.unshift(Dl(l,U,_))):g||(U=Zo(l,v),U!=null&&T.push(Dl(l,U,_)))),l=l.return}T.length!==0&&r.push({event:i,listeners:T})}var JM=/\r\n?/g,ek=/\u0000|\uFFFD/g;function d1(r){return(typeof r=="string"?r:""+r).replace(JM,`
`).replace(ek,"")}function h1(r,i){return i=d1(i),d1(r)===i}function _s(){}function Ze(r,i,l,s,g,v){switch(l){case"children":typeof s=="string"?i==="body"||i==="textarea"&&s===""||Ri(r,s):(typeof s=="number"||typeof s=="bigint")&&i!=="body"&&Ri(r,""+s);break;case"className":Ru(r,"class",s);break;case"tabIndex":Ru(r,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Ru(r,l,s);break;case"style":gy(r,s,v);break;case"data":if(i!=="object"){Ru(r,"data",s);break}case"src":case"href":if(s===""&&(i!=="a"||l!=="href")){r.removeAttribute(l);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){r.removeAttribute(l);break}s=Bu(""+s),r.setAttribute(l,s);break;case"action":case"formAction":if(typeof s=="function"){r.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof v=="function"&&(l==="formAction"?(i!=="input"&&Ze(r,i,"name",g.name,g,null),Ze(r,i,"formEncType",g.formEncType,g,null),Ze(r,i,"formMethod",g.formMethod,g,null),Ze(r,i,"formTarget",g.formTarget,g,null)):(Ze(r,i,"encType",g.encType,g,null),Ze(r,i,"method",g.method,g,null),Ze(r,i,"target",g.target,g,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){r.removeAttribute(l);break}s=Bu(""+s),r.setAttribute(l,s);break;case"onClick":s!=null&&(r.onclick=_s);break;case"onScroll":s!=null&&ze("scroll",r);break;case"onScrollEnd":s!=null&&ze("scrollend",r);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(a(61));if(l=s.__html,l!=null){if(g.children!=null)throw Error(a(60));r.innerHTML=l}}break;case"multiple":r.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":r.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){r.removeAttribute("xlink:href");break}l=Bu(""+s),r.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?r.setAttribute(l,""+s):r.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?r.setAttribute(l,""):r.removeAttribute(l);break;case"capture":case"download":s===!0?r.setAttribute(l,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?r.setAttribute(l,s):r.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?r.setAttribute(l,s):r.removeAttribute(l);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?r.removeAttribute(l):r.setAttribute(l,s);break;case"popover":ze("beforetoggle",r),ze("toggle",r),Nu(r,"popover",s);break;case"xlinkActuate":Ar(r,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":Ar(r,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":Ar(r,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":Ar(r,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":Ar(r,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":Ar(r,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":Ar(r,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":Ar(r,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":Ar(r,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Nu(r,"is",s);break;case"innerText":case"textContent":break;default:(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")&&(l=k6.get(l)||l,Nu(r,l,s))}}function Qh(r,i,l,s,g,v){switch(l){case"style":gy(r,s,v);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(a(61));if(l=s.__html,l!=null){if(g.children!=null)throw Error(a(60));r.innerHTML=l}}break;case"children":typeof s=="string"?Ri(r,s):(typeof s=="number"||typeof s=="bigint")&&Ri(r,""+s);break;case"onScroll":s!=null&&ze("scroll",r);break;case"onScrollEnd":s!=null&&ze("scrollend",r);break;case"onClick":s!=null&&(r.onclick=_s);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ay.hasOwnProperty(l))e:{if(l[0]==="o"&&l[1]==="n"&&(g=l.endsWith("Capture"),i=l.slice(2,g?l.length-7:void 0),v=r[tn]||null,v=v!=null?v[l]:null,typeof v=="function"&&r.removeEventListener(i,v,g),typeof s=="function")){typeof v!="function"&&v!==null&&(l in r?r[l]=null:r.hasAttribute(l)&&r.removeAttribute(l)),r.addEventListener(i,s,g);break e}l in r?r[l]=s:s===!0?r.setAttribute(l,""):Nu(r,l,s)}}}function $t(r,i,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ze("error",r),ze("load",r);var s=!1,g=!1,v;for(v in l)if(l.hasOwnProperty(v)){var T=l[v];if(T!=null)switch(v){case"src":s=!0;break;case"srcSet":g=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Ze(r,i,v,T,l,null)}}g&&Ze(r,i,"srcSet",l.srcSet,l,null),s&&Ze(r,i,"src",l.src,l,null);return;case"input":ze("invalid",r);var C=v=T=g=null,_=null,U=null;for(s in l)if(l.hasOwnProperty(s)){var V=l[s];if(V!=null)switch(s){case"name":g=V;break;case"type":T=V;break;case"checked":_=V;break;case"defaultChecked":U=V;break;case"value":v=V;break;case"defaultValue":C=V;break;case"children":case"dangerouslySetInnerHTML":if(V!=null)throw Error(a(137,i));break;default:Ze(r,i,s,V,l,null)}}fy(r,v,C,_,U,T,g,!1),$u(r);return;case"select":ze("invalid",r),s=T=v=null;for(g in l)if(l.hasOwnProperty(g)&&(C=l[g],C!=null))switch(g){case"value":v=C;break;case"defaultValue":T=C;break;case"multiple":s=C;default:Ze(r,i,g,C,l,null)}i=v,l=T,r.multiple=!!s,i!=null?Ni(r,!!s,i,!1):l!=null&&Ni(r,!!s,l,!0);return;case"textarea":ze("invalid",r),v=g=s=null;for(T in l)if(l.hasOwnProperty(T)&&(C=l[T],C!=null))switch(T){case"value":s=C;break;case"defaultValue":g=C;break;case"children":v=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(a(91));break;default:Ze(r,i,T,C,l,null)}hy(r,s,g,v),$u(r);return;case"option":for(_ in l)if(l.hasOwnProperty(_)&&(s=l[_],s!=null))switch(_){case"selected":r.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Ze(r,i,_,s,l,null)}return;case"dialog":ze("beforetoggle",r),ze("toggle",r),ze("cancel",r),ze("close",r);break;case"iframe":case"object":ze("load",r);break;case"video":case"audio":for(s=0;s<_l.length;s++)ze(_l[s],r);break;case"image":ze("error",r),ze("load",r);break;case"details":ze("toggle",r);break;case"embed":case"source":case"link":ze("error",r),ze("load",r);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(U in l)if(l.hasOwnProperty(U)&&(s=l[U],s!=null))switch(U){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Ze(r,i,U,s,l,null)}return;default:if(hd(i)){for(V in l)l.hasOwnProperty(V)&&(s=l[V],s!==void 0&&Qh(r,i,V,s,l,void 0));return}}for(C in l)l.hasOwnProperty(C)&&(s=l[C],s!=null&&Ze(r,i,C,s,l,null))}function tk(r,i,l,s){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var g=null,v=null,T=null,C=null,_=null,U=null,V=null;for(q in l){var J=l[q];if(l.hasOwnProperty(q)&&J!=null)switch(q){case"checked":break;case"value":break;case"defaultValue":_=J;default:s.hasOwnProperty(q)||Ze(r,i,q,null,s,J)}}for(var I in s){var q=s[I];if(J=l[I],s.hasOwnProperty(I)&&(q!=null||J!=null))switch(I){case"type":v=q;break;case"name":g=q;break;case"checked":U=q;break;case"defaultChecked":V=q;break;case"value":T=q;break;case"defaultValue":C=q;break;case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(a(137,i));break;default:q!==J&&Ze(r,i,I,q,s,J)}}fd(r,T,C,_,U,V,v,g);return;case"select":q=T=C=I=null;for(v in l)if(_=l[v],l.hasOwnProperty(v)&&_!=null)switch(v){case"value":break;case"multiple":q=_;default:s.hasOwnProperty(v)||Ze(r,i,v,null,s,_)}for(g in s)if(v=s[g],_=l[g],s.hasOwnProperty(g)&&(v!=null||_!=null))switch(g){case"value":I=v;break;case"defaultValue":C=v;break;case"multiple":T=v;default:v!==_&&Ze(r,i,g,v,s,_)}i=C,l=T,s=q,I!=null?Ni(r,!!l,I,!1):!!s!=!!l&&(i!=null?Ni(r,!!l,i,!0):Ni(r,!!l,l?[]:"",!1));return;case"textarea":q=I=null;for(C in l)if(g=l[C],l.hasOwnProperty(C)&&g!=null&&!s.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:Ze(r,i,C,null,s,g)}for(T in s)if(g=s[T],v=l[T],s.hasOwnProperty(T)&&(g!=null||v!=null))switch(T){case"value":I=g;break;case"defaultValue":q=g;break;case"children":break;case"dangerouslySetInnerHTML":if(g!=null)throw Error(a(91));break;default:g!==v&&Ze(r,i,T,g,s,v)}dy(r,I,q);return;case"option":for(var Ee in l)if(I=l[Ee],l.hasOwnProperty(Ee)&&I!=null&&!s.hasOwnProperty(Ee))switch(Ee){case"selected":r.selected=!1;break;default:Ze(r,i,Ee,null,s,I)}for(_ in s)if(I=s[_],q=l[_],s.hasOwnProperty(_)&&I!==q&&(I!=null||q!=null))switch(_){case"selected":r.selected=I&&typeof I!="function"&&typeof I!="symbol";break;default:Ze(r,i,_,I,s,q)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ye in l)I=l[ye],l.hasOwnProperty(ye)&&I!=null&&!s.hasOwnProperty(ye)&&Ze(r,i,ye,null,s,I);for(U in s)if(I=s[U],q=l[U],s.hasOwnProperty(U)&&I!==q&&(I!=null||q!=null))switch(U){case"children":case"dangerouslySetInnerHTML":if(I!=null)throw Error(a(137,i));break;default:Ze(r,i,U,I,s,q)}return;default:if(hd(i)){for(var Qe in l)I=l[Qe],l.hasOwnProperty(Qe)&&I!==void 0&&!s.hasOwnProperty(Qe)&&Qh(r,i,Qe,void 0,s,I);for(V in s)I=s[V],q=l[V],!s.hasOwnProperty(V)||I===q||I===void 0&&q===void 0||Qh(r,i,V,I,s,q);return}}for(var R in l)I=l[R],l.hasOwnProperty(R)&&I!=null&&!s.hasOwnProperty(R)&&Ze(r,i,R,null,s,I);for(J in s)I=s[J],q=l[J],!s.hasOwnProperty(J)||I===q||I==null&&q==null||Ze(r,i,J,I,s,q)}var Wh=null,Jh=null;function Ds(r){return r.nodeType===9?r:r.ownerDocument}function p1(r){switch(r){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function g1(r,i){if(r===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return r===1&&i==="foreignObject"?0:r}function ep(r,i){return r==="textarea"||r==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var tp=null;function nk(){var r=window.event;return r&&r.type==="popstate"?r===tp?!1:(tp=r,!0):(tp=null,!1)}var m1=typeof setTimeout=="function"?setTimeout:void 0,rk=typeof clearTimeout=="function"?clearTimeout:void 0,v1=typeof Promise=="function"?Promise:void 0,ak=typeof queueMicrotask=="function"?queueMicrotask:typeof v1<"u"?function(r){return v1.resolve(null).then(r).catch(ik)}:m1;function ik(r){setTimeout(function(){throw r})}function ja(r){return r==="head"}function y1(r,i){var l=i,s=0,g=0;do{var v=l.nextSibling;if(r.removeChild(l),v&&v.nodeType===8)if(l=v.data,l==="/$"){if(0<s&&8>s){l=s;var T=r.ownerDocument;if(l&1&&zl(T.documentElement),l&2&&zl(T.body),l&4)for(l=T.head,zl(l),T=l.firstChild;T;){var C=T.nextSibling,_=T.nodeName;T[Vo]||_==="SCRIPT"||_==="STYLE"||_==="LINK"&&T.rel.toLowerCase()==="stylesheet"||l.removeChild(T),T=C}}if(g===0){r.removeChild(v),Il(i);return}g--}else l==="$"||l==="$?"||l==="$!"?g++:s=l.charCodeAt(0)-48;else s=0;l=v}while(l);Il(i)}function np(r){var i=r.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var l=i;switch(i=i.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":np(l),ld(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}r.removeChild(l)}}function ok(r,i,l,s){for(;r.nodeType===1;){var g=l;if(r.nodeName.toLowerCase()!==i.toLowerCase()){if(!s&&(r.nodeName!=="INPUT"||r.type!=="hidden"))break}else if(s){if(!r[Vo])switch(i){case"meta":if(!r.hasAttribute("itemprop"))break;return r;case"link":if(v=r.getAttribute("rel"),v==="stylesheet"&&r.hasAttribute("data-precedence"))break;if(v!==g.rel||r.getAttribute("href")!==(g.href==null||g.href===""?null:g.href)||r.getAttribute("crossorigin")!==(g.crossOrigin==null?null:g.crossOrigin)||r.getAttribute("title")!==(g.title==null?null:g.title))break;return r;case"style":if(r.hasAttribute("data-precedence"))break;return r;case"script":if(v=r.getAttribute("src"),(v!==(g.src==null?null:g.src)||r.getAttribute("type")!==(g.type==null?null:g.type)||r.getAttribute("crossorigin")!==(g.crossOrigin==null?null:g.crossOrigin))&&v&&r.hasAttribute("async")&&!r.hasAttribute("itemprop"))break;return r;default:return r}}else if(i==="input"&&r.type==="hidden"){var v=g.name==null?null:""+g.name;if(g.type==="hidden"&&r.getAttribute("name")===v)return r}else return r;if(r=Qn(r.nextSibling),r===null)break}return null}function lk(r,i,l){if(i==="")return null;for(;r.nodeType!==3;)if((r.nodeType!==1||r.nodeName!=="INPUT"||r.type!=="hidden")&&!l||(r=Qn(r.nextSibling),r===null))return null;return r}function rp(r){return r.data==="$!"||r.data==="$?"&&r.ownerDocument.readyState==="complete"}function uk(r,i){var l=r.ownerDocument;if(r.data!=="$?"||l.readyState==="complete")i();else{var s=function(){i(),l.removeEventListener("DOMContentLoaded",s)};l.addEventListener("DOMContentLoaded",s),r._reactRetry=s}}function Qn(r){for(;r!=null;r=r.nextSibling){var i=r.nodeType;if(i===1||i===3)break;if(i===8){if(i=r.data,i==="$"||i==="$!"||i==="$?"||i==="F!"||i==="F")break;if(i==="/$")return null}}return r}var ap=null;function b1(r){r=r.previousSibling;for(var i=0;r;){if(r.nodeType===8){var l=r.data;if(l==="$"||l==="$!"||l==="$?"){if(i===0)return r;i--}else l==="/$"&&i++}r=r.previousSibling}return null}function x1(r,i,l){switch(i=Ds(l),r){case"html":if(r=i.documentElement,!r)throw Error(a(452));return r;case"head":if(r=i.head,!r)throw Error(a(453));return r;case"body":if(r=i.body,!r)throw Error(a(454));return r;default:throw Error(a(451))}}function zl(r){for(var i=r.attributes;i.length;)r.removeAttributeNode(i[0]);ld(r)}var Rn=new Map,w1=new Set;function zs(r){return typeof r.getRootNode=="function"?r.getRootNode():r.nodeType===9?r:r.ownerDocument}var Lr=K.d;K.d={f:sk,r:ck,D:fk,C:dk,L:hk,m:pk,X:mk,S:gk,M:vk};function sk(){var r=Lr.f(),i=As();return r||i}function ck(r){var i=_i(r);i!==null&&i.tag===5&&i.type==="form"?Ib(i):Lr.r(r)}var fo=typeof document>"u"?null:document;function S1(r,i,l){var s=fo;if(s&&typeof i=="string"&&i){var g=Mn(i);g='link[rel="'+r+'"][href="'+g+'"]',typeof l=="string"&&(g+='[crossorigin="'+l+'"]'),w1.has(g)||(w1.add(g),r={rel:r,crossOrigin:l,href:i},s.querySelector(g)===null&&(i=s.createElement("link"),$t(i,"link",r),jt(i),s.head.appendChild(i)))}}function fk(r){Lr.D(r),S1("dns-prefetch",r,null)}function dk(r,i){Lr.C(r,i),S1("preconnect",r,i)}function hk(r,i,l){Lr.L(r,i,l);var s=fo;if(s&&r&&i){var g='link[rel="preload"][as="'+Mn(i)+'"]';i==="image"&&l&&l.imageSrcSet?(g+='[imagesrcset="'+Mn(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(g+='[imagesizes="'+Mn(l.imageSizes)+'"]')):g+='[href="'+Mn(r)+'"]';var v=g;switch(i){case"style":v=ho(r);break;case"script":v=po(r)}Rn.has(v)||(r=p({rel:"preload",href:i==="image"&&l&&l.imageSrcSet?void 0:r,as:i},l),Rn.set(v,r),s.querySelector(g)!==null||i==="style"&&s.querySelector(Pl(v))||i==="script"&&s.querySelector(Nl(v))||(i=s.createElement("link"),$t(i,"link",r),jt(i),s.head.appendChild(i)))}}function pk(r,i){Lr.m(r,i);var l=fo;if(l&&r){var s=i&&typeof i.as=="string"?i.as:"script",g='link[rel="modulepreload"][as="'+Mn(s)+'"][href="'+Mn(r)+'"]',v=g;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":v=po(r)}if(!Rn.has(v)&&(r=p({rel:"modulepreload",href:r},i),Rn.set(v,r),l.querySelector(g)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(Nl(v)))return}s=l.createElement("link"),$t(s,"link",r),jt(s),l.head.appendChild(s)}}}function gk(r,i,l){Lr.S(r,i,l);var s=fo;if(s&&r){var g=Di(s).hoistableStyles,v=ho(r);i=i||"default";var T=g.get(v);if(!T){var C={loading:0,preload:null};if(T=s.querySelector(Pl(v)))C.loading=5;else{r=p({rel:"stylesheet",href:r,"data-precedence":i},l),(l=Rn.get(v))&&ip(r,l);var _=T=s.createElement("link");jt(_),$t(_,"link",r),_._p=new Promise(function(U,V){_.onload=U,_.onerror=V}),_.addEventListener("load",function(){C.loading|=1}),_.addEventListener("error",function(){C.loading|=2}),C.loading|=4,Ps(T,i,s)}T={type:"stylesheet",instance:T,count:1,state:C},g.set(v,T)}}}function mk(r,i){Lr.X(r,i);var l=fo;if(l&&r){var s=Di(l).hoistableScripts,g=po(r),v=s.get(g);v||(v=l.querySelector(Nl(g)),v||(r=p({src:r,async:!0},i),(i=Rn.get(g))&&op(r,i),v=l.createElement("script"),jt(v),$t(v,"link",r),l.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},s.set(g,v))}}function vk(r,i){Lr.M(r,i);var l=fo;if(l&&r){var s=Di(l).hoistableScripts,g=po(r),v=s.get(g);v||(v=l.querySelector(Nl(g)),v||(r=p({src:r,async:!0,type:"module"},i),(i=Rn.get(g))&&op(r,i),v=l.createElement("script"),jt(v),$t(v,"link",r),l.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},s.set(g,v))}}function E1(r,i,l,s){var g=(g=qt.current)?zs(g):null;if(!g)throw Error(a(446));switch(r){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(i=ho(l.href),l=Di(g).hoistableStyles,s=l.get(i),s||(s={type:"style",instance:null,count:0,state:null},l.set(i,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){r=ho(l.href);var v=Di(g).hoistableStyles,T=v.get(r);if(T||(g=g.ownerDocument||g,T={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},v.set(r,T),(v=g.querySelector(Pl(r)))&&!v._p&&(T.instance=v,T.state.loading=5),Rn.has(r)||(l={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},Rn.set(r,l),v||yk(g,r,l,T.state))),i&&s===null)throw Error(a(528,""));return T}if(i&&s!==null)throw Error(a(529,""));return null;case"script":return i=l.async,l=l.src,typeof l=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=po(l),l=Di(g).hoistableScripts,s=l.get(i),s||(s={type:"script",instance:null,count:0,state:null},l.set(i,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,r))}}function ho(r){return'href="'+Mn(r)+'"'}function Pl(r){return'link[rel="stylesheet"]['+r+"]"}function A1(r){return p({},r,{"data-precedence":r.precedence,precedence:null})}function yk(r,i,l,s){r.querySelector('link[rel="preload"][as="style"]['+i+"]")?s.loading=1:(i=r.createElement("link"),s.preload=i,i.addEventListener("load",function(){return s.loading|=1}),i.addEventListener("error",function(){return s.loading|=2}),$t(i,"link",l),jt(i),r.head.appendChild(i))}function po(r){return'[src="'+Mn(r)+'"]'}function Nl(r){return"script[async]"+r}function O1(r,i,l){if(i.count++,i.instance===null)switch(i.type){case"style":var s=r.querySelector('style[data-href~="'+Mn(l.href)+'"]');if(s)return i.instance=s,jt(s),s;var g=p({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return s=(r.ownerDocument||r).createElement("style"),jt(s),$t(s,"style",g),Ps(s,l.precedence,r),i.instance=s;case"stylesheet":g=ho(l.href);var v=r.querySelector(Pl(g));if(v)return i.state.loading|=4,i.instance=v,jt(v),v;s=A1(l),(g=Rn.get(g))&&ip(s,g),v=(r.ownerDocument||r).createElement("link"),jt(v);var T=v;return T._p=new Promise(function(C,_){T.onload=C,T.onerror=_}),$t(v,"link",s),i.state.loading|=4,Ps(v,l.precedence,r),i.instance=v;case"script":return v=po(l.src),(g=r.querySelector(Nl(v)))?(i.instance=g,jt(g),g):(s=l,(g=Rn.get(v))&&(s=p({},l),op(s,g)),r=r.ownerDocument||r,g=r.createElement("script"),jt(g),$t(g,"link",s),r.head.appendChild(g),i.instance=g);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(s=i.instance,i.state.loading|=4,Ps(s,l.precedence,r));return i.instance}function Ps(r,i,l){for(var s=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),g=s.length?s[s.length-1]:null,v=g,T=0;T<s.length;T++){var C=s[T];if(C.dataset.precedence===i)v=C;else if(v!==g)break}v?v.parentNode.insertBefore(r,v.nextSibling):(i=l.nodeType===9?l.head:l,i.insertBefore(r,i.firstChild))}function ip(r,i){r.crossOrigin==null&&(r.crossOrigin=i.crossOrigin),r.referrerPolicy==null&&(r.referrerPolicy=i.referrerPolicy),r.title==null&&(r.title=i.title)}function op(r,i){r.crossOrigin==null&&(r.crossOrigin=i.crossOrigin),r.referrerPolicy==null&&(r.referrerPolicy=i.referrerPolicy),r.integrity==null&&(r.integrity=i.integrity)}var Ns=null;function T1(r,i,l){if(Ns===null){var s=new Map,g=Ns=new Map;g.set(l,s)}else g=Ns,s=g.get(l),s||(s=new Map,g.set(l,s));if(s.has(r))return s;for(s.set(r,null),l=l.getElementsByTagName(r),g=0;g<l.length;g++){var v=l[g];if(!(v[Vo]||v[Ht]||r==="link"&&v.getAttribute("rel")==="stylesheet")&&v.namespaceURI!=="http://www.w3.org/2000/svg"){var T=v.getAttribute(i)||"";T=r+T;var C=s.get(T);C?C.push(v):s.set(T,[v])}}return s}function j1(r,i,l){r=r.ownerDocument||r,r.head.insertBefore(l,i==="title"?r.querySelector("head > title"):null)}function bk(r,i,l){if(l===1||i.itemProp!=null)return!1;switch(r){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return r=i.disabled,typeof i.precedence=="string"&&r==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function C1(r){return!(r.type==="stylesheet"&&(r.state.loading&3)===0)}var Rl=null;function xk(){}function wk(r,i,l){if(Rl===null)throw Error(a(475));var s=Rl;if(i.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var g=ho(l.href),v=r.querySelector(Pl(g));if(v){r=v._p,r!==null&&typeof r=="object"&&typeof r.then=="function"&&(s.count++,s=Rs.bind(s),r.then(s,s)),i.state.loading|=4,i.instance=v,jt(v);return}v=r.ownerDocument||r,l=A1(l),(g=Rn.get(g))&&ip(l,g),v=v.createElement("link"),jt(v);var T=v;T._p=new Promise(function(C,_){T.onload=C,T.onerror=_}),$t(v,"link",l),i.instance=v}s.stylesheets===null&&(s.stylesheets=new Map),s.stylesheets.set(i,r),(r=i.state.preload)&&(i.state.loading&3)===0&&(s.count++,i=Rs.bind(s),r.addEventListener("load",i),r.addEventListener("error",i))}}function Sk(){if(Rl===null)throw Error(a(475));var r=Rl;return r.stylesheets&&r.count===0&&lp(r,r.stylesheets),0<r.count?function(i){var l=setTimeout(function(){if(r.stylesheets&&lp(r,r.stylesheets),r.unsuspend){var s=r.unsuspend;r.unsuspend=null,s()}},6e4);return r.unsuspend=i,function(){r.unsuspend=null,clearTimeout(l)}}:null}function Rs(){if(this.count--,this.count===0){if(this.stylesheets)lp(this,this.stylesheets);else if(this.unsuspend){var r=this.unsuspend;this.unsuspend=null,r()}}}var $s=null;function lp(r,i){r.stylesheets=null,r.unsuspend!==null&&(r.count++,$s=new Map,i.forEach(Ek,r),$s=null,Rs.call(r))}function Ek(r,i){if(!(i.state.loading&4)){var l=$s.get(r);if(l)var s=l.get(null);else{l=new Map,$s.set(r,l);for(var g=r.querySelectorAll("link[data-precedence],style[data-precedence]"),v=0;v<g.length;v++){var T=g[v];(T.nodeName==="LINK"||T.getAttribute("media")!=="not all")&&(l.set(T.dataset.precedence,T),s=T)}s&&l.set(null,s)}g=i.instance,T=g.getAttribute("data-precedence"),v=l.get(T)||s,v===s&&l.set(null,g),l.set(T,g),this.count++,s=Rs.bind(this),g.addEventListener("load",s),g.addEventListener("error",s),v?v.parentNode.insertBefore(g,v.nextSibling):(r=r.nodeType===9?r.head:r,r.insertBefore(g,r.firstChild)),i.state.loading|=4}}var $l={$$typeof:k,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function Ak(r,i,l,s,g,v,T,C){this.tag=1,this.containerInfo=r,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=rd(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rd(0),this.hiddenUpdates=rd(null),this.identifierPrefix=s,this.onUncaughtError=g,this.onCaughtError=v,this.onRecoverableError=T,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=C,this.incompleteTransitions=new Map}function M1(r,i,l,s,g,v,T,C,_,U,V,J){return r=new Ak(r,i,l,T,C,_,U,J),i=1,v===!0&&(i|=24),v=dn(3,null,null,i),r.current=v,v.stateNode=r,i=qd(),i.refCount++,r.pooledCache=i,i.refCount++,v.memoizedState={element:s,isDehydrated:l,cache:i},Kd(v),r}function k1(r){return r?(r=Yi,r):Yi}function _1(r,i,l,s,g,v){g=k1(g),s.context===null?s.context=g:s.pendingContext=g,s=pa(i),s.payload={element:l},v=v===void 0?null:v,v!==null&&(s.callback=v),l=ga(r,s,i),l!==null&&(vn(l,r,i),hl(l,r,i))}function D1(r,i){if(r=r.memoizedState,r!==null&&r.dehydrated!==null){var l=r.retryLane;r.retryLane=l!==0&&l<i?l:i}}function up(r,i){D1(r,i),(r=r.alternate)&&D1(r,i)}function z1(r){if(r.tag===13){var i=Hi(r,67108864);i!==null&&vn(i,r,67108864),up(r,67108864)}}var Ls=!0;function Ok(r,i,l,s){var g=$.T;$.T=null;var v=K.p;try{K.p=2,sp(r,i,l,s)}finally{K.p=v,$.T=g}}function Tk(r,i,l,s){var g=$.T;$.T=null;var v=K.p;try{K.p=8,sp(r,i,l,s)}finally{K.p=v,$.T=g}}function sp(r,i,l,s){if(Ls){var g=cp(s);if(g===null)Zh(r,i,s,Bs,l),N1(r,s);else if(Ck(g,r,i,l,s))s.stopPropagation();else if(N1(r,s),i&4&&-1<jk.indexOf(r)){for(;g!==null;){var v=_i(g);if(v!==null)switch(v.tag){case 3:if(v=v.stateNode,v.current.memoizedState.isDehydrated){var T=Vn(v.pendingLanes);if(T!==0){var C=v;for(C.pendingLanes|=2,C.entangledLanes|=2;T;){var _=1<<31-ct(T);C.entanglements[1]|=_,T&=~_}fr(v),(Ke&6)===0&&(Ss=re()+500,kl(0))}}break;case 13:C=Hi(v,2),C!==null&&vn(C,v,2),As(),up(v,2)}if(v=cp(s),v===null&&Zh(r,i,s,Bs,l),v===g)break;g=v}g!==null&&s.stopPropagation()}else Zh(r,i,s,null,l)}}function cp(r){return r=gd(r),fp(r)}var Bs=null;function fp(r){if(Bs=null,r=ki(r),r!==null){var i=u(r);if(i===null)r=null;else{var l=i.tag;if(l===13){if(r=c(i),r!==null)return r;r=null}else if(l===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;r=null}else i!==r&&(r=null)}}return Bs=r,null}function P1(r){switch(r){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ie()){case Oe:return 2;case he:return 8;case de:case Pe:return 32;case He:return 268435456;default:return 32}default:return 32}}var dp=!1,Ca=null,Ma=null,ka=null,Ll=new Map,Bl=new Map,_a=[],jk="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function N1(r,i){switch(r){case"focusin":case"focusout":Ca=null;break;case"dragenter":case"dragleave":Ma=null;break;case"mouseover":case"mouseout":ka=null;break;case"pointerover":case"pointerout":Ll.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Bl.delete(i.pointerId)}}function Ul(r,i,l,s,g,v){return r===null||r.nativeEvent!==v?(r={blockedOn:i,domEventName:l,eventSystemFlags:s,nativeEvent:v,targetContainers:[g]},i!==null&&(i=_i(i),i!==null&&z1(i)),r):(r.eventSystemFlags|=s,i=r.targetContainers,g!==null&&i.indexOf(g)===-1&&i.push(g),r)}function Ck(r,i,l,s,g){switch(i){case"focusin":return Ca=Ul(Ca,r,i,l,s,g),!0;case"dragenter":return Ma=Ul(Ma,r,i,l,s,g),!0;case"mouseover":return ka=Ul(ka,r,i,l,s,g),!0;case"pointerover":var v=g.pointerId;return Ll.set(v,Ul(Ll.get(v)||null,r,i,l,s,g)),!0;case"gotpointercapture":return v=g.pointerId,Bl.set(v,Ul(Bl.get(v)||null,r,i,l,s,g)),!0}return!1}function R1(r){var i=ki(r.target);if(i!==null){var l=u(i);if(l!==null){if(i=l.tag,i===13){if(i=c(l),i!==null){r.blockedOn=i,w6(r.priority,function(){if(l.tag===13){var s=mn();s=ad(s);var g=Hi(l,s);g!==null&&vn(g,l,s),up(l,s)}});return}}else if(i===3&&l.stateNode.current.memoizedState.isDehydrated){r.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}r.blockedOn=null}function Us(r){if(r.blockedOn!==null)return!1;for(var i=r.targetContainers;0<i.length;){var l=cp(r.nativeEvent);if(l===null){l=r.nativeEvent;var s=new l.constructor(l.type,l);pd=s,l.target.dispatchEvent(s),pd=null}else return i=_i(l),i!==null&&z1(i),r.blockedOn=l,!1;i.shift()}return!0}function $1(r,i,l){Us(r)&&l.delete(i)}function Mk(){dp=!1,Ca!==null&&Us(Ca)&&(Ca=null),Ma!==null&&Us(Ma)&&(Ma=null),ka!==null&&Us(ka)&&(ka=null),Ll.forEach($1),Bl.forEach($1)}function Is(r,i){r.blockedOn===i&&(r.blockedOn=null,dp||(dp=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Mk)))}var qs=null;function L1(r){qs!==r&&(qs=r,e.unstable_scheduleCallback(e.unstable_NormalPriority,function(){qs===r&&(qs=null);for(var i=0;i<r.length;i+=3){var l=r[i],s=r[i+1],g=r[i+2];if(typeof s!="function"){if(fp(s||l)===null)continue;break}var v=_i(l);v!==null&&(r.splice(i,3),i-=3,fh(v,{pending:!0,data:g,method:l.method,action:s},s,g))}}))}function Il(r){function i(_){return Is(_,r)}Ca!==null&&Is(Ca,r),Ma!==null&&Is(Ma,r),ka!==null&&Is(ka,r),Ll.forEach(i),Bl.forEach(i);for(var l=0;l<_a.length;l++){var s=_a[l];s.blockedOn===r&&(s.blockedOn=null)}for(;0<_a.length&&(l=_a[0],l.blockedOn===null);)R1(l),l.blockedOn===null&&_a.shift();if(l=(r.ownerDocument||r).$$reactFormReplay,l!=null)for(s=0;s<l.length;s+=3){var g=l[s],v=l[s+1],T=g[tn]||null;if(typeof v=="function")T||L1(l);else if(T){var C=null;if(v&&v.hasAttribute("formAction")){if(g=v,T=v[tn]||null)C=T.formAction;else if(fp(g)!==null)continue}else C=T.action;typeof C=="function"?l[s+1]=C:(l.splice(s,3),s-=3),L1(l)}}}function hp(r){this._internalRoot=r}Hs.prototype.render=hp.prototype.render=function(r){var i=this._internalRoot;if(i===null)throw Error(a(409));var l=i.current,s=mn();_1(l,s,r,i,null,null)},Hs.prototype.unmount=hp.prototype.unmount=function(){var r=this._internalRoot;if(r!==null){this._internalRoot=null;var i=r.containerInfo;_1(r.current,2,null,r,null,null),As(),i[Mi]=null}};function Hs(r){this._internalRoot=r}Hs.prototype.unstable_scheduleHydration=function(r){if(r){var i=ty();r={blockedOn:null,target:r,priority:i};for(var l=0;l<_a.length&&i!==0&&i<_a[l].priority;l++);_a.splice(l,0,r),l===0&&R1(r)}};var B1=t.version;if(B1!=="19.1.1")throw Error(a(527,B1,"19.1.1"));K.findDOMNode=function(r){var i=r._reactInternals;if(i===void 0)throw typeof r.render=="function"?Error(a(188)):(r=Object.keys(r).join(","),Error(a(268,r)));return r=d(i),r=r!==null?h(r):null,r=r===null?null:r.stateNode,r};var kk={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:$,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ys=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ys.isDisabled&&Ys.supportsFiber)try{xe=Ys.inject(kk),_e=Ys}catch{}}return Yl.createRoot=function(r,i){if(!o(r))throw Error(a(299));var l=!1,s="",g=tx,v=nx,T=rx,C=null;return i!=null&&(i.unstable_strictMode===!0&&(l=!0),i.identifierPrefix!==void 0&&(s=i.identifierPrefix),i.onUncaughtError!==void 0&&(g=i.onUncaughtError),i.onCaughtError!==void 0&&(v=i.onCaughtError),i.onRecoverableError!==void 0&&(T=i.onRecoverableError),i.unstable_transitionCallbacks!==void 0&&(C=i.unstable_transitionCallbacks)),i=M1(r,1,!1,null,null,l,s,g,v,T,C,null),r[Mi]=i.current,Fh(r),new hp(i)},Yl.hydrateRoot=function(r,i,l){if(!o(r))throw Error(a(299));var s=!1,g="",v=tx,T=nx,C=rx,_=null,U=null;return l!=null&&(l.unstable_strictMode===!0&&(s=!0),l.identifierPrefix!==void 0&&(g=l.identifierPrefix),l.onUncaughtError!==void 0&&(v=l.onUncaughtError),l.onCaughtError!==void 0&&(T=l.onCaughtError),l.onRecoverableError!==void 0&&(C=l.onRecoverableError),l.unstable_transitionCallbacks!==void 0&&(_=l.unstable_transitionCallbacks),l.formState!==void 0&&(U=l.formState)),i=M1(r,1,!0,i,l??null,s,g,v,T,C,_,U),i.context=k1(null),l=i.current,s=mn(),s=ad(s),g=pa(s),g.callback=null,ga(l,g,s),l=s,i.current.lanes=l,Xo(i,l),fr(i),r[Mi]=i.current,Fh(r),new Hs(i)},Yl.version="19.1.1",Yl}var W1;function l3(){if(W1)return yp.exports;W1=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch{}}return e(),yp.exports=o3(),yp.exports}var u3=l3();/**
 * react-router v7.9.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var J1="popstate";function s3(e={}){function t(a,o){let{pathname:u,search:c,hash:f}=a.location;return um("",{pathname:u,search:c,hash:f},o.state&&o.state.usr||null,o.state&&o.state.key||"default")}function n(a,o){return typeof o=="string"?o:uu(o)}return f3(t,n,null,e)}function lt(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function ar(e,t){if(!e)try{throw new Error(t)}catch{}}function c3(){return Math.random().toString(36).substring(2,10)}function ew(e,t){return{usr:e.state,key:e.key,idx:t}}function um(e,t,n=null,a){return{pathname:typeof e=="string"?e:e.pathname,search:"",hash:"",...typeof t=="string"?zo(t):t,state:n,key:t&&t.key||a||c3()}}function uu({pathname:e="/",search:t="",hash:n=""}){return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),n&&n!=="#"&&(e+=n.charAt(0)==="#"?n:"#"+n),e}function zo(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let a=e.indexOf("?");a>=0&&(t.search=e.substring(a),e=e.substring(0,a)),e&&(t.pathname=e)}return t}function f3(e,t,n,a={}){let{window:o=document.defaultView,v5Compat:u=!1}=a,c=o.history,f="POP",d=null,h=p();h==null&&(h=0,c.replaceState({...c.state,idx:h},""));function p(){return(c.state||{idx:null}).idx}function m(){f="POP";let w=p(),j=w==null?null:w-h;h=w,d&&d({action:f,location:E.location,delta:j})}function y(w,j){f="PUSH";let M=um(E.location,w,j);h=p()+1;let k=ew(M,h),N=E.createHref(M);try{c.pushState(k,"",N)}catch(D){if(D instanceof DOMException&&D.name==="DataCloneError")throw D;o.location.assign(N)}u&&d&&d({action:f,location:E.location,delta:1})}function b(w,j){f="REPLACE";let M=um(E.location,w,j);h=p();let k=ew(M,h),N=E.createHref(M);c.replaceState(k,"",N),u&&d&&d({action:f,location:E.location,delta:0})}function A(w){return d3(w)}let E={get action(){return f},get location(){return e(o,c)},listen(w){if(d)throw new Error("A history only accepts one active listener");return o.addEventListener(J1,m),d=w,()=>{o.removeEventListener(J1,m),d=null}},createHref(w){return t(o,w)},createURL:A,encodeLocation(w){let j=A(w);return{pathname:j.pathname,search:j.search,hash:j.hash}},push:y,replace:b,go(w){return c.go(w)}};return E}function d3(e,t=!1){let n="http://localhost";typeof window<"u"&&(n=window.location.origin!=="null"?window.location.origin:window.location.href),lt(n,"No window.location.(origin|href) available to create URL");let a=typeof e=="string"?e:uu(e);return a=a.replace(/ $/,"%20"),!t&&a.startsWith("//")&&(a=n+a),new URL(a,n)}function fA(e,t,n="/"){return h3(e,t,n,!1)}function h3(e,t,n,a){let o=typeof t=="string"?zo(t):t,u=Fr(o.pathname||"/",n);if(u==null)return null;let c=dA(e);p3(c);let f=null;for(let d=0;f==null&&d<c.length;++d){let h=O3(u);f=E3(c[d],h,a)}return f}function dA(e,t=[],n=[],a="",o=!1){let u=(c,f,d=o,h)=>{let p={relativePath:h===void 0?c.path||"":h,caseSensitive:c.caseSensitive===!0,childrenIndex:f,route:c};if(p.relativePath.startsWith("/")){if(!p.relativePath.startsWith(a)&&d)return;lt(p.relativePath.startsWith(a),`Absolute route path "${p.relativePath}" nested under path "${a}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),p.relativePath=p.relativePath.slice(a.length)}let m=Kr([a,p.relativePath]),y=n.concat(p);c.children&&c.children.length>0&&(lt(c.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${m}".`),dA(c.children,t,y,m,d)),!(c.path==null&&!c.index)&&t.push({path:m,score:w3(m,c.index),routesMeta:y})};return e.forEach((c,f)=>{if(c.path===""||!c.path?.includes("?"))u(c,f);else for(let d of hA(c.path))u(c,f,!0,d)}),t}function hA(e){let t=e.split("/");if(t.length===0)return[];let[n,...a]=t,o=n.endsWith("?"),u=n.replace(/\?$/,"");if(a.length===0)return o?[u,""]:[u];let c=hA(a.join("/")),f=[];return f.push(...c.map(d=>d===""?u:[u,d].join("/"))),o&&f.push(...c),f.map(d=>e.startsWith("/")&&d===""?"/":d)}function p3(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:S3(t.routesMeta.map(a=>a.childrenIndex),n.routesMeta.map(a=>a.childrenIndex)))}var g3=/^:[\w-]+$/,m3=3,v3=2,y3=1,b3=10,x3=-2,tw=e=>e==="*";function w3(e,t){let n=e.split("/"),a=n.length;return n.some(tw)&&(a+=x3),t&&(a+=v3),n.filter(o=>!tw(o)).reduce((o,u)=>o+(g3.test(u)?m3:u===""?y3:b3),a)}function S3(e,t){return e.length===t.length&&e.slice(0,-1).every((a,o)=>a===t[o])?e[e.length-1]-t[t.length-1]:0}function E3(e,t,n=!1){let{routesMeta:a}=e,o={},u="/",c=[];for(let f=0;f<a.length;++f){let d=a[f],h=f===a.length-1,p=u==="/"?t:t.slice(u.length)||"/",m=zc({path:d.relativePath,caseSensitive:d.caseSensitive,end:h},p),y=d.route;if(!m&&h&&n&&!a[a.length-1].route.index&&(m=zc({path:d.relativePath,caseSensitive:d.caseSensitive,end:!1},p)),!m)return null;Object.assign(o,m.params),c.push({params:o,pathname:Kr([u,m.pathname]),pathnameBase:M3(Kr([u,m.pathnameBase])),route:y}),m.pathnameBase!=="/"&&(u=Kr([u,m.pathnameBase]))}return c}function zc(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,a]=A3(e.path,e.caseSensitive,e.end),o=t.match(n);if(!o)return null;let u=o[0],c=u.replace(/(.)\/+$/,"$1"),f=o.slice(1);return{params:a.reduce((h,{paramName:p,isOptional:m},y)=>{if(p==="*"){let A=f[y]||"";c=u.slice(0,u.length-A.length).replace(/(.)\/+$/,"$1")}const b=f[y];return m&&!b?h[p]=void 0:h[p]=(b||"").replace(/%2F/g,"/"),h},{}),pathname:u,pathnameBase:c,pattern:e}}function A3(e,t=!1,n=!0){ar(e==="*"||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let a=[],o="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(c,f,d)=>(a.push({paramName:f,isOptional:d!=null}),d?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return e.endsWith("*")?(a.push({paramName:"*"}),o+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?o+="\\/*$":e!==""&&e!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,t?void 0:"i"),a]}function O3(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return ar(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Fr(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,a=e.charAt(n);return a&&a!=="/"?null:e.slice(n)||"/"}function T3(e,t="/"){let{pathname:n,search:a="",hash:o=""}=typeof e=="string"?zo(e):e;return{pathname:n?n.startsWith("/")?n:j3(n,t):t,search:k3(a),hash:_3(o)}}function j3(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(o=>{o===".."?n.length>1&&n.pop():o!=="."&&n.push(o)}),n.length>1?n.join("/"):"/"}function wp(e,t,n,a){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(a)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function C3(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function lv(e){let t=C3(e);return t.map((n,a)=>a===t.length-1?n.pathname:n.pathnameBase)}function uv(e,t,n,a=!1){let o;typeof e=="string"?o=zo(e):(o={...e},lt(!o.pathname||!o.pathname.includes("?"),wp("?","pathname","search",o)),lt(!o.pathname||!o.pathname.includes("#"),wp("#","pathname","hash",o)),lt(!o.search||!o.search.includes("#"),wp("#","search","hash",o)));let u=e===""||o.pathname==="",c=u?"/":o.pathname,f;if(c==null)f=n;else{let m=t.length-1;if(!a&&c.startsWith("..")){let y=c.split("/");for(;y[0]==="..";)y.shift(),m-=1;o.pathname=y.join("/")}f=m>=0?t[m]:"/"}let d=T3(o,f),h=c&&c!=="/"&&c.endsWith("/"),p=(u||c===".")&&n.endsWith("/");return!d.pathname.endsWith("/")&&(h||p)&&(d.pathname+="/"),d}var Kr=e=>e.join("/").replace(/\/\/+/g,"/"),M3=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),k3=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,_3=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function D3(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}var pA=["POST","PUT","PATCH","DELETE"];new Set(pA);var z3=["GET",...pA];new Set(z3);var Po=x.createContext(null);Po.displayName="DataRouter";var xf=x.createContext(null);xf.displayName="DataRouterState";x.createContext(!1);var gA=x.createContext({isTransitioning:!1});gA.displayName="ViewTransition";var P3=x.createContext(new Map);P3.displayName="Fetchers";var N3=x.createContext(null);N3.displayName="Await";var or=x.createContext(null);or.displayName="Navigation";var xu=x.createContext(null);xu.displayName="Location";var Sr=x.createContext({outlet:null,matches:[],isDataRoute:!1});Sr.displayName="Route";var sv=x.createContext(null);sv.displayName="RouteError";function R3(e,{relative:t}={}){lt(No(),"useHref() may be used only in the context of a <Router> component.");let{basename:n,navigator:a}=x.useContext(or),{hash:o,pathname:u,search:c}=wu(e,{relative:t}),f=u;return n!=="/"&&(f=u==="/"?n:Kr([n,u])),a.createHref({pathname:f,search:c,hash:o})}function No(){return x.useContext(xu)!=null}function Ua(){return lt(No(),"useLocation() may be used only in the context of a <Router> component."),x.useContext(xu).location}var mA="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function vA(e){x.useContext(or).static||x.useLayoutEffect(e)}function yA(){let{isDataRoute:e}=x.useContext(Sr);return e?F3():$3()}function $3(){lt(No(),"useNavigate() may be used only in the context of a <Router> component.");let e=x.useContext(Po),{basename:t,navigator:n}=x.useContext(or),{matches:a}=x.useContext(Sr),{pathname:o}=Ua(),u=JSON.stringify(lv(a)),c=x.useRef(!1);return vA(()=>{c.current=!0}),x.useCallback((d,h={})=>{if(ar(c.current,mA),!c.current)return;if(typeof d=="number"){n.go(d);return}let p=uv(d,JSON.parse(u),o,h.relative==="path");e==null&&t!=="/"&&(p.pathname=p.pathname==="/"?t:Kr([t,p.pathname])),(h.replace?n.replace:n.push)(p,h.state,h)},[t,n,u,o,e])}x.createContext(null);function wu(e,{relative:t}={}){let{matches:n}=x.useContext(Sr),{pathname:a}=Ua(),o=JSON.stringify(lv(n));return x.useMemo(()=>uv(e,JSON.parse(o),a,t==="path"),[e,o,a,t])}function L3(e,t){return bA(e,t)}function bA(e,t,n,a,o){lt(No(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=x.useContext(or),{matches:c}=x.useContext(Sr),f=c[c.length-1],d=f?f.params:{},h=f?f.pathname:"/",p=f?f.pathnameBase:"/",m=f&&f.route;{let M=m&&m.path||"";xA(h,!m||M.endsWith("*")||M.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${h}" (under <Route path="${M}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${M}"> to <Route path="${M==="/"?"*":`${M}/*`}">.`)}let y=Ua(),b;if(t){let M=typeof t=="string"?zo(t):t;lt(p==="/"||M.pathname?.startsWith(p),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${p}" but pathname "${M.pathname}" was given in the \`location\` prop.`),b=M}else b=y;let A=b.pathname||"/",E=A;if(p!=="/"){let M=p.replace(/^\//,"").split("/");E="/"+A.replace(/^\//,"").split("/").slice(M.length).join("/")}let w=fA(e,{pathname:E});ar(m||w!=null,`No routes matched location "${b.pathname}${b.search}${b.hash}" `),ar(w==null||w[w.length-1].route.element!==void 0||w[w.length-1].route.Component!==void 0||w[w.length-1].route.lazy!==void 0,`Matched leaf route at location "${b.pathname}${b.search}${b.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let j=H3(w&&w.map(M=>Object.assign({},M,{params:Object.assign({},d,M.params),pathname:Kr([p,u.encodeLocation?u.encodeLocation(M.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathname]),pathnameBase:M.pathnameBase==="/"?p:Kr([p,u.encodeLocation?u.encodeLocation(M.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathnameBase])})),c,n,a,o);return t&&j?x.createElement(xu.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...b},navigationType:"POP"}},j):j}function B3(){let e=V3(),t=D3(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,a="rgba(200,200,200, 0.5)",o={padding:"0.5rem",backgroundColor:a},u={padding:"2px 4px",backgroundColor:a},c=null;return c=x.createElement(x.Fragment,null,x.createElement("p",null,"💿 Hey developer 👋"),x.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",x.createElement("code",{style:u},"ErrorBoundary")," or"," ",x.createElement("code",{style:u},"errorElement")," prop on your route.")),x.createElement(x.Fragment,null,x.createElement("h2",null,"Unexpected Application Error!"),x.createElement("h3",{style:{fontStyle:"italic"}},t),n?x.createElement("pre",{style:o},n):null,c)}var U3=x.createElement(B3,null),I3=class extends x.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.unstable_onError&&this.props.unstable_onError(e,t)}render(){return this.state.error!==void 0?x.createElement(Sr.Provider,{value:this.props.routeContext},x.createElement(sv.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function q3({routeContext:e,match:t,children:n}){let a=x.useContext(Po);return a&&a.static&&a.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=t.route.id),x.createElement(Sr.Provider,{value:e},n)}function H3(e,t=[],n=null,a=null,o=null){if(e==null){if(!n)return null;if(n.errors)e=n.matches;else if(t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let u=e,c=n?.errors;if(c!=null){let h=u.findIndex(p=>p.route.id&&c?.[p.route.id]!==void 0);lt(h>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(c).join(",")}`),u=u.slice(0,Math.min(u.length,h+1))}let f=!1,d=-1;if(n)for(let h=0;h<u.length;h++){let p=u[h];if((p.route.HydrateFallback||p.route.hydrateFallbackElement)&&(d=h),p.route.id){let{loaderData:m,errors:y}=n,b=p.route.loader&&!m.hasOwnProperty(p.route.id)&&(!y||y[p.route.id]===void 0);if(p.route.lazy||b){f=!0,d>=0?u=u.slice(0,d+1):u=[u[0]];break}}}return u.reduceRight((h,p,m)=>{let y,b=!1,A=null,E=null;n&&(y=c&&p.route.id?c[p.route.id]:void 0,A=p.route.errorElement||U3,f&&(d<0&&m===0?(xA("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),b=!0,E=null):d===m&&(b=!0,E=p.route.hydrateFallbackElement||null)));let w=t.concat(u.slice(0,m+1)),j=()=>{let M;return y?M=A:b?M=E:p.route.Component?M=x.createElement(p.route.Component,null):p.route.element?M=p.route.element:M=h,x.createElement(q3,{match:p,routeContext:{outlet:h,matches:w,isDataRoute:n!=null},children:M})};return n&&(p.route.ErrorBoundary||p.route.errorElement||m===0)?x.createElement(I3,{location:n.location,revalidation:n.revalidation,component:A,error:y,children:j(),routeContext:{outlet:null,matches:w,isDataRoute:!0},unstable_onError:a}):j()},null)}function cv(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Y3(e){let t=x.useContext(Po);return lt(t,cv(e)),t}function G3(e){let t=x.useContext(xf);return lt(t,cv(e)),t}function K3(e){let t=x.useContext(Sr);return lt(t,cv(e)),t}function fv(e){let t=K3(e),n=t.matches[t.matches.length-1];return lt(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function X3(){return fv("useRouteId")}function V3(){let e=x.useContext(sv),t=G3("useRouteError"),n=fv("useRouteError");return e!==void 0?e:t.errors?.[n]}function F3(){let{router:e}=Y3("useNavigate"),t=fv("useNavigate"),n=x.useRef(!1);return vA(()=>{n.current=!0}),x.useCallback(async(o,u={})=>{ar(n.current,mA),n.current&&(typeof o=="number"?e.navigate(o):await e.navigate(o,{fromRouteId:t,...u}))},[e,t])}var nw={};function xA(e,t,n){!t&&!nw[e]&&(nw[e]=!0,ar(!1,n))}x.memo(Z3);function Z3({routes:e,future:t,state:n,unstable_onError:a}){return bA(e,void 0,n,a,t)}function Q3({to:e,replace:t,state:n,relative:a}){lt(No(),"<Navigate> may be used only in the context of a <Router> component.");let{static:o}=x.useContext(or);ar(!o,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:u}=x.useContext(Sr),{pathname:c}=Ua(),f=yA(),d=uv(e,lv(u),c,a==="path"),h=JSON.stringify(d);return x.useEffect(()=>{f(JSON.parse(h),{replace:t,state:n,relative:a})},[f,h,a,t,n]),null}function sm(e){lt(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function W3({basename:e="/",children:t=null,location:n,navigationType:a="POP",navigator:o,static:u=!1}){lt(!No(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let c=e.replace(/^\/*/,"/"),f=x.useMemo(()=>({basename:c,navigator:o,static:u,future:{}}),[c,o,u]);typeof n=="string"&&(n=zo(n));let{pathname:d="/",search:h="",hash:p="",state:m=null,key:y="default"}=n,b=x.useMemo(()=>{let A=Fr(d,c);return A==null?null:{location:{pathname:A,search:h,hash:p,state:m,key:y},navigationType:a}},[c,d,h,p,m,y,a]);return ar(b!=null,`<Router basename="${c}"> is not able to match the URL "${d}${h}${p}" because it does not start with the basename, so the <Router> won't render anything.`),b==null?null:x.createElement(or.Provider,{value:f},x.createElement(xu.Provider,{children:t,value:b}))}function J3({children:e,location:t}){return L3(cm(e),t)}function cm(e,t=[]){let n=[];return x.Children.forEach(e,(a,o)=>{if(!x.isValidElement(a))return;let u=[...t,o];if(a.type===x.Fragment){n.push.apply(n,cm(a.props.children,u));return}lt(a.type===sm,`[${typeof a.type=="string"?a.type:a.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),lt(!a.props.index||!a.props.children,"An index route cannot have child routes.");let c={id:a.props.id||u.join("-"),caseSensitive:a.props.caseSensitive,element:a.props.element,Component:a.props.Component,index:a.props.index,path:a.props.path,middleware:a.props.middleware,loader:a.props.loader,action:a.props.action,hydrateFallbackElement:a.props.hydrateFallbackElement,HydrateFallback:a.props.HydrateFallback,errorElement:a.props.errorElement,ErrorBoundary:a.props.ErrorBoundary,hasErrorBoundary:a.props.hasErrorBoundary===!0||a.props.ErrorBoundary!=null||a.props.errorElement!=null,shouldRevalidate:a.props.shouldRevalidate,handle:a.props.handle,lazy:a.props.lazy};a.props.children&&(c.children=cm(a.props.children,u)),n.push(c)}),n}var Tc="get",jc="application/x-www-form-urlencoded";function wf(e){return e!=null&&typeof e.tagName=="string"}function e4(e){return wf(e)&&e.tagName.toLowerCase()==="button"}function t4(e){return wf(e)&&e.tagName.toLowerCase()==="form"}function n4(e){return wf(e)&&e.tagName.toLowerCase()==="input"}function r4(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function a4(e,t){return e.button===0&&(!t||t==="_self")&&!r4(e)}var Fs=null;function i4(){if(Fs===null)try{new FormData(document.createElement("form"),0),Fs=!1}catch{Fs=!0}return Fs}var o4=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Sp(e){return e!=null&&!o4.has(e)?(ar(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${jc}"`),null):e}function l4(e,t){let n,a,o,u,c;if(t4(e)){let f=e.getAttribute("action");a=f?Fr(f,t):null,n=e.getAttribute("method")||Tc,o=Sp(e.getAttribute("enctype"))||jc,u=new FormData(e)}else if(e4(e)||n4(e)&&(e.type==="submit"||e.type==="image")){let f=e.form;if(f==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let d=e.getAttribute("formaction")||f.getAttribute("action");if(a=d?Fr(d,t):null,n=e.getAttribute("formmethod")||f.getAttribute("method")||Tc,o=Sp(e.getAttribute("formenctype"))||Sp(f.getAttribute("enctype"))||jc,u=new FormData(f,e),!i4()){let{name:h,type:p,value:m}=e;if(p==="image"){let y=h?`${h}.`:"";u.append(`${y}x`,"0"),u.append(`${y}y`,"0")}else h&&u.append(h,m)}}else{if(wf(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');n=Tc,a=null,o=jc,c=e}return u&&o==="text/plain"&&(c=u,u=void 0),{action:a,method:n.toLowerCase(),encType:o,formData:u,body:c}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function dv(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function u4(e,t,n){let a=typeof e=="string"?new URL(e,typeof window>"u"?"server://singlefetch/":window.location.origin):e;return a.pathname==="/"?a.pathname=`_root.${n}`:t&&Fr(a.pathname,t)==="/"?a.pathname=`${t.replace(/\/$/,"")}/_root.${n}`:a.pathname=`${a.pathname.replace(/\/$/,"")}.${n}`,a}async function s4(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch{return window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function c4(e){return e==null?!1:e.href==null?e.rel==="preload"&&typeof e.imageSrcSet=="string"&&typeof e.imageSizes=="string":typeof e.rel=="string"&&typeof e.href=="string"}async function f4(e,t,n){let a=await Promise.all(e.map(async o=>{let u=t.routes[o.route.id];if(u){let c=await s4(u,n);return c.links?c.links():[]}return[]}));return g4(a.flat(1).filter(c4).filter(o=>o.rel==="stylesheet"||o.rel==="preload").map(o=>o.rel==="stylesheet"?{...o,rel:"prefetch",as:"style"}:{...o,rel:"prefetch"}))}function rw(e,t,n,a,o,u){let c=(d,h)=>n[h]?d.route.id!==n[h].route.id:!0,f=(d,h)=>n[h].pathname!==d.pathname||n[h].route.path?.endsWith("*")&&n[h].params["*"]!==d.params["*"];return u==="assets"?t.filter((d,h)=>c(d,h)||f(d,h)):u==="data"?t.filter((d,h)=>{let p=a.routes[d.route.id];if(!p||!p.hasLoader)return!1;if(c(d,h)||f(d,h))return!0;if(d.route.shouldRevalidate){let m=d.route.shouldRevalidate({currentUrl:new URL(o.pathname+o.search+o.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:d.params,defaultShouldRevalidate:!0});if(typeof m=="boolean")return m}return!0}):[]}function d4(e,t,{includeHydrateFallback:n}={}){return h4(e.map(a=>{let o=t.routes[a.route.id];if(!o)return[];let u=[o.module];return o.clientActionModule&&(u=u.concat(o.clientActionModule)),o.clientLoaderModule&&(u=u.concat(o.clientLoaderModule)),n&&o.hydrateFallbackModule&&(u=u.concat(o.hydrateFallbackModule)),o.imports&&(u=u.concat(o.imports)),u}).flat(1))}function h4(e){return[...new Set(e)]}function p4(e){let t={},n=Object.keys(e).sort();for(let a of n)t[a]=e[a];return t}function g4(e,t){let n=new Set;return new Set(t),e.reduce((a,o)=>{let u=JSON.stringify(p4(o));return n.has(u)||(n.add(u),a.push({key:u,link:o})),a},[])}function wA(){let e=x.useContext(Po);return dv(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}function m4(){let e=x.useContext(xf);return dv(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}var hv=x.createContext(void 0);hv.displayName="FrameworkContext";function SA(){let e=x.useContext(hv);return dv(e,"You must render this element inside a <HydratedRouter> element"),e}function v4(e,t){let n=x.useContext(hv),[a,o]=x.useState(!1),[u,c]=x.useState(!1),{onFocus:f,onBlur:d,onMouseEnter:h,onMouseLeave:p,onTouchStart:m}=t,y=x.useRef(null);x.useEffect(()=>{if(e==="render"&&c(!0),e==="viewport"){let E=j=>{j.forEach(M=>{c(M.isIntersecting)})},w=new IntersectionObserver(E,{threshold:.5});return y.current&&w.observe(y.current),()=>{w.disconnect()}}},[e]),x.useEffect(()=>{if(a){let E=setTimeout(()=>{c(!0)},100);return()=>{clearTimeout(E)}}},[a]);let b=()=>{o(!0)},A=()=>{o(!1),c(!1)};return n?e!=="intent"?[u,y,{}]:[u,y,{onFocus:Gl(f,b),onBlur:Gl(d,A),onMouseEnter:Gl(h,b),onMouseLeave:Gl(p,A),onTouchStart:Gl(m,b)}]:[!1,y,{}]}function Gl(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function y4({page:e,...t}){let{router:n}=wA(),a=x.useMemo(()=>fA(n.routes,e,n.basename),[n.routes,e,n.basename]);return a?x.createElement(x4,{page:e,matches:a,...t}):null}function b4(e){let{manifest:t,routeModules:n}=SA(),[a,o]=x.useState([]);return x.useEffect(()=>{let u=!1;return f4(e,t,n).then(c=>{u||o(c)}),()=>{u=!0}},[e,t,n]),a}function x4({page:e,matches:t,...n}){let a=Ua(),{manifest:o,routeModules:u}=SA(),{basename:c}=wA(),{loaderData:f,matches:d}=m4(),h=x.useMemo(()=>rw(e,t,d,o,a,"data"),[e,t,d,o,a]),p=x.useMemo(()=>rw(e,t,d,o,a,"assets"),[e,t,d,o,a]),m=x.useMemo(()=>{if(e===a.pathname+a.search+a.hash)return[];let A=new Set,E=!1;if(t.forEach(j=>{let M=o.routes[j.route.id];!M||!M.hasLoader||(!h.some(k=>k.route.id===j.route.id)&&j.route.id in f&&u[j.route.id]?.shouldRevalidate||M.hasClientLoader?E=!0:A.add(j.route.id))}),A.size===0)return[];let w=u4(e,c,"data");return E&&A.size>0&&w.searchParams.set("_routes",t.filter(j=>A.has(j.route.id)).map(j=>j.route.id).join(",")),[w.pathname+w.search]},[c,f,a,o,h,t,e,u]),y=x.useMemo(()=>d4(p,o),[p,o]),b=b4(p);return x.createElement(x.Fragment,null,m.map(A=>x.createElement("link",{key:A,rel:"prefetch",as:"fetch",href:A,...n})),y.map(A=>x.createElement("link",{key:A,rel:"modulepreload",href:A,...n})),b.map(({key:A,link:E})=>x.createElement("link",{key:A,nonce:n.nonce,...E})))}function w4(...e){return t=>{e.forEach(n=>{typeof n=="function"?n(t):n!=null&&(n.current=t)})}}var EA=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{EA&&(window.__reactRouterVersion="7.9.4")}catch{}function S4({basename:e,children:t,window:n}){let a=x.useRef();a.current==null&&(a.current=s3({window:n,v5Compat:!0}));let o=a.current,[u,c]=x.useState({action:o.action,location:o.location}),f=x.useCallback(d=>{x.startTransition(()=>c(d))},[c]);return x.useLayoutEffect(()=>o.listen(f),[o,f]),x.createElement(W3,{basename:e,children:t,location:u.location,navigationType:u.action,navigator:o})}var AA=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,OA=x.forwardRef(function({onClick:t,discover:n="render",prefetch:a="none",relative:o,reloadDocument:u,replace:c,state:f,target:d,to:h,preventScrollReset:p,viewTransition:m,...y},b){let{basename:A}=x.useContext(or),E=typeof h=="string"&&AA.test(h),w,j=!1;if(typeof h=="string"&&E&&(w=h,EA))try{let W=new URL(window.location.href),le=h.startsWith("//")?new URL(W.protocol+h):new URL(h),te=Fr(le.pathname,A);le.origin===W.origin&&te!=null?h=te+le.search+le.hash:j=!0}catch{ar(!1,`<Link to="${h}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let M=R3(h,{relative:o}),[k,N,D]=v4(a,y),L=T4(h,{replace:c,state:f,target:d,preventScrollReset:p,relative:o,viewTransition:m});function Y(W){t&&t(W),W.defaultPrevented||L(W)}let F=x.createElement("a",{...y,...D,href:w||M,onClick:j||u?t:Y,ref:w4(b,N),target:d,"data-discover":!E&&n==="render"?"true":void 0});return k&&!E?x.createElement(x.Fragment,null,F,x.createElement(y4,{page:M})):F});OA.displayName="Link";var E4=x.forwardRef(function({"aria-current":t="page",caseSensitive:n=!1,className:a="",end:o=!1,style:u,to:c,viewTransition:f,children:d,...h},p){let m=wu(c,{relative:h.relative}),y=Ua(),b=x.useContext(xf),{navigator:A,basename:E}=x.useContext(or),w=b!=null&&_4(m)&&f===!0,j=A.encodeLocation?A.encodeLocation(m).pathname:m.pathname,M=y.pathname,k=b&&b.navigation&&b.navigation.location?b.navigation.location.pathname:null;n||(M=M.toLowerCase(),k=k?k.toLowerCase():null,j=j.toLowerCase()),k&&E&&(k=Fr(k,E)||k);const N=j!=="/"&&j.endsWith("/")?j.length-1:j.length;let D=M===j||!o&&M.startsWith(j)&&M.charAt(N)==="/",L=k!=null&&(k===j||!o&&k.startsWith(j)&&k.charAt(j.length)==="/"),Y={isActive:D,isPending:L,isTransitioning:w},F=D?t:void 0,W;typeof a=="function"?W=a(Y):W=[a,D?"active":null,L?"pending":null,w?"transitioning":null].filter(Boolean).join(" ");let le=typeof u=="function"?u(Y):u;return x.createElement(OA,{...h,"aria-current":F,className:W,ref:p,style:le,to:c,viewTransition:f},typeof d=="function"?d(Y):d)});E4.displayName="NavLink";var A4=x.forwardRef(({discover:e="render",fetcherKey:t,navigate:n,reloadDocument:a,replace:o,state:u,method:c=Tc,action:f,onSubmit:d,relative:h,preventScrollReset:p,viewTransition:m,...y},b)=>{let A=M4(),E=k4(f,{relative:h}),w=c.toLowerCase()==="get"?"get":"post",j=typeof f=="string"&&AA.test(f),M=k=>{if(d&&d(k),k.defaultPrevented)return;k.preventDefault();let N=k.nativeEvent.submitter,D=N?.getAttribute("formmethod")||c;A(N||k.currentTarget,{fetcherKey:t,method:D,navigate:n,replace:o,state:u,relative:h,preventScrollReset:p,viewTransition:m})};return x.createElement("form",{ref:b,method:w,action:E,onSubmit:a?d:M,...y,"data-discover":!j&&e==="render"?"true":void 0})});A4.displayName="Form";function O4(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function TA(e){let t=x.useContext(Po);return lt(t,O4(e)),t}function T4(e,{target:t,replace:n,state:a,preventScrollReset:o,relative:u,viewTransition:c}={}){let f=yA(),d=Ua(),h=wu(e,{relative:u});return x.useCallback(p=>{if(a4(p,t)){p.preventDefault();let m=n!==void 0?n:uu(d)===uu(h);f(e,{replace:m,state:a,preventScrollReset:o,relative:u,viewTransition:c})}},[d,f,h,n,a,t,e,o,u,c])}var j4=0,C4=()=>`__${String(++j4)}__`;function M4(){let{router:e}=TA("useSubmit"),{basename:t}=x.useContext(or),n=X3();return x.useCallback(async(a,o={})=>{let{action:u,method:c,encType:f,formData:d,body:h}=l4(a,t);if(o.navigate===!1){let p=o.fetcherKey||C4();await e.fetch(p,n,o.action||u,{preventScrollReset:o.preventScrollReset,formData:d,body:h,formMethod:o.method||c,formEncType:o.encType||f,flushSync:o.flushSync})}else await e.navigate(o.action||u,{preventScrollReset:o.preventScrollReset,formData:d,body:h,formMethod:o.method||c,formEncType:o.encType||f,replace:o.replace,state:o.state,fromRouteId:n,flushSync:o.flushSync,viewTransition:o.viewTransition})},[e,t,n])}function k4(e,{relative:t}={}){let{basename:n}=x.useContext(or),a=x.useContext(Sr);lt(a,"useFormAction must be used inside a RouteContext");let[o]=a.matches.slice(-1),u={...wu(e||".",{relative:t})},c=Ua();if(e==null){u.search=c.search;let f=new URLSearchParams(u.search),d=f.getAll("index");if(d.some(p=>p==="")){f.delete("index"),d.filter(m=>m).forEach(m=>f.append("index",m));let p=f.toString();u.search=p?`?${p}`:""}}return(!e||e===".")&&o.route.index&&(u.search=u.search?u.search.replace(/^\?/,"?index&"):"?index"),n!=="/"&&(u.pathname=u.pathname==="/"?n:Kr([n,u.pathname])),uu(u)}function _4(e,{relative:t}={}){let n=x.useContext(gA);lt(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:a}=TA("useViewTransitionState"),o=wu(e,{relative:t});if(!n.isTransitioning)return!1;let u=Fr(n.currentLocation.pathname,a)||n.currentLocation.pathname,c=Fr(n.nextLocation.pathname,a)||n.nextLocation.pathname;return zc(o.pathname,c)!=null||zc(o.pathname,u)!=null}var D4=uA();const z4=O.div`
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
`,P4=O.svg`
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
`,N4=O.circle`
  stroke: ${e=>e.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${e=>e.$isX?"#ff0000":"#ff6b6b"};
  opacity: 0.9;
`,R4=O.text`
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
`,$4=O.circle`
  fill: none;
  stroke: ${Ao.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`,L4=({size:e,arrows:t,onTargetClick:n,width:a=300,height:o=300,showNumbers:u=!0,expansionFactor:c=1.5,"data-testid":f})=>{const d=iu[e],h=a*c,p=o*c,m=h/2,y=p/2,b=a/d.totalDiameter,A=w=>{const j=w.currentTarget,M=j.getScreenCTM();if(!M)return;const k=j.createSVGPoint();k.x=w.clientX,k.y=w.clientY;const{x:N,y:D}=k.matrixTransform(M.inverse());!Number.isFinite(N)||!Number.isFinite(D)||N<0||D<0||N>h||D>p||n(N,D)},E=[...d.rings].sort((w,j)=>j.outerRadius-w.outerRadius);return S.jsx(z4,{"data-testid":f,children:S.jsxs(P4,{width:h,height:p,viewBox:`0 0 ${h} ${p}`,onClick:A,children:[S.jsx("circle",{cx:m,cy:y,r:d.totalDiameter/2*b,fill:"#ffffff"}),E.map(w=>S.jsx("g",{children:S.jsx("circle",{cx:m,cy:y,r:w.outerRadius*b,fill:w.color,stroke:Ao.RING_LINE,strokeWidth:w.ring%2===1?2:1})},w.ring)),S.jsx($4,{cx:m,cy:y,r:d.xRingRadius*b}),u&&d.rings.map(w=>{const j=(w.innerRadius+w.outerRadius)/2*b,M=w.color===Ao.WHITE?"#000000":"#ffffff",k=14;return S.jsxs("g",{children:[S.jsx(Kl,{x:m,y:y-j,fontSize:k,fill:M,children:w.score}),S.jsx(Kl,{x:m,y:y+j,fontSize:k,fill:M,children:w.score}),S.jsx(Kl,{x:m-j,y,fontSize:k,fill:M,children:w.score}),S.jsx(Kl,{x:m+j,y,fontSize:k,fill:M,children:w.score})]},`text-${w.ring}`)}),S.jsx(Kl,{x:m,y,fontSize:12,fill:"#000000",fontWeight:"bold",children:"X"}),t.map(w=>{const j=om(w.x,w.y,a,o,e),M=j.x+(h-a)/2,k=j.y+(p-o)/2;return S.jsxs("g",{"data-arrow":"true",children:[S.jsx(N4,{cx:M,cy:k,r:6,$isX:w.isX,"data-arrow":"true"}),S.jsx(R4,{x:M,y:k,children:w.isX?"X":w.score})]},w.id)})]})})},B4=O.div`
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
`,U4=O.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  text-align: center;
`,I4=O.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: 8px;
  margin-bottom: 0;
`,go=O.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`,mo=O.div`
  font-size: 10px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 2px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,vo=O.div`
  font-size: ${e=>{switch(e.$size){case"small":return"12px";case"large":return"20px";default:return"16px"}}};
  font-weight: 700;
  color: ${e=>e.$color||"#1f2937"};
  line-height: 1.2;
`,q4=({session:e})=>S.jsxs(B4,{children:[S.jsx(U4,{children:"Session Statistics"}),S.jsxs(I4,{children:[S.jsxs(go,{children:[S.jsx(mo,{children:"Total Score"}),S.jsx(vo,{$color:"#1f2937","data-testid":"current-score",children:e.totalScore})]}),S.jsxs(go,{children:[S.jsx(mo,{children:"Average"}),S.jsx(vo,{$color:"#10b981",children:e.average.toFixed(1)})]}),S.jsxs(go,{children:[S.jsx(mo,{children:"X-Count"}),S.jsx(vo,{$color:"#ef4444",children:e.xCount})]}),S.jsxs(go,{children:[S.jsx(mo,{children:"10-Count"}),S.jsx(vo,{$color:"#3b82f6",children:e.tenCount})]}),S.jsxs(go,{children:[S.jsx(mo,{children:"Arrows"}),S.jsx(vo,{children:e.arrowCount})]}),S.jsxs(go,{children:[S.jsx(mo,{children:"Ends"}),S.jsx(vo,{children:e.ends.length})]})]})]}),H4=sA.bowType,Y4=lm.find(e=>e.label==="18m")||lm[1],G4=sA.targetSize,Ep={defaultBowType:H4,defaultDistance:Y4,defaultTargetSize:G4},K4=bf.displayName.minLength,xo=bf.displayName.maxLength,X4=bf.displayName.pattern,Zs={displayName:bf.displayName.messages},jA=x.createContext(void 0);function pv(){const e=x.useContext(jA);if(e===void 0)throw new Error("useAppInit must be used within AppInitializationProvider");return e}function aw(e){const t={};if(e.displayName!==void 0){const n=e.displayName.trim();n.length>0?n.length<K4?t.displayName=Zs.displayName.tooShort:n.length>xo?t.displayName=Zs.displayName.tooLong:X4.test(n)||(t.displayName=Zs.displayName.invalid):e.displayName.length>xo&&(t.displayName=Zs.displayName.tooLong)}return t}function Sf(){const{profile:e,isLoading:t,refreshProfile:n}=pv(),[a,o]=x.useState({}),u=x.useCallback(d=>aw({displayName:d}).displayName||null,[]),c=x.useCallback(async d=>{const h=aw(d);if(o(h),Object.keys(h).length>0)return!1;try{const p={displayName:d.displayName.trim(),defaultBowType:d.defaultBowType,defaultDistance:d.defaultDistance,defaultTargetSize:d.defaultTargetSize};return await pr.createOrUpdateProfile(p),await n(),o({}),setTimeout(async()=>{try{const m=await pr.getProfile();if(m){const y={...m,createdAt:m.createdAt||Date.now(),updatedAt:m.updatedAt||Date.now()};window.dispatchEvent(new CustomEvent("profileUpdated",{detail:{profile:y}}))}}catch{}},100),!0}catch{return!1}},[n]),f=x.useCallback(async()=>{try{o({})}catch{}},[]);return{profile:e,isLoading:t,validationErrors:a,hasProfile:e!==null,saveProfile:c,validateDisplayName:u,clearProfile:f}}function Ef(){const{profile:e}=Sf();return{defaultBowType:e?.defaultBowType||Ep.defaultBowType,defaultDistance:e?.defaultDistance||Ep.defaultDistance,defaultTargetSize:e?.defaultTargetSize||Ep.defaultTargetSize,profileUpdatedAt:e?.updatedAt||0}}function Br(e){return`/archery/${e.replace(/^\//,"")}`}const iw={compound:{type:"compound",displayName:"Compound",iconPath:Br("/images/bow/ic_bow_compound_black_24dp.svg"),isCompetitionBow:!0},recurve:{type:"recurve",displayName:"Recurve",iconPath:Br("/images/bow/ic_bow_recurve_black_24dp.svg"),isCompetitionBow:!0},barebow:{type:"barebow",displayName:"Barebow",iconPath:Br("/images/bow/ic_bow_bare_black_24dp.svg"),isCompetitionBow:!0},longbow:{type:"longbow",displayName:"Longbow",iconPath:Br("/images/bow/ic_bow_long_black_24dp.svg"),isCompetitionBow:!1},horse:{type:"horse",displayName:"Horse",iconPath:Br("/images/bow/ic_bow_horse_black_24dp.svg"),isCompetitionBow:!1},yumi:{type:"yumi",displayName:"Yumi",iconPath:Br("/images/bow/ic_bow_yumi_black_24dp.svg"),isCompetitionBow:!1}};function gv(e,t){const{defaultBowType:n}=Ef(),[a,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const h=p=>{const m=p.detail.profile;o(m.defaultBowType)};return window.addEventListener("profileUpdated",h),()=>window.removeEventListener("profileUpdated",h)},[]);const u=e?.arrows&&e.arrows.length>0&&e.bowType?e.bowType:a,c=Object.values(iw),f=x.useCallback(h=>{o(h),t?.(h)},[t]),d=iw[u];return{selectedBowType:u,selectedBowTypeConfig:d,availableBowTypes:c,selectBowType:f}}const ow=O.div`
  width: ${e=>e.$size}px;
  height: ${e=>e.$size}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,V4=O.img`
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
`,F4=O.div`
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
`,mv=({iconPath:e,alt:t,size:n=24,className:a})=>{const[o,u]=x.useState("loading"),c=()=>{u("loaded")},f=()=>{u("error")},d=t.charAt(0).toUpperCase();return o==="error"?S.jsx(ow,{$size:n,className:a,children:S.jsx(F4,{$size:n,title:t,children:d})}):S.jsx(ow,{$size:n,className:a,children:S.jsx(V4,{src:e,alt:t,$size:n,className:o,onLoad:c,onError:f})})},Z4=O.div`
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
`,Q4=O.div`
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
`,W4=O.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,J4=O.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,e_=O.div`
  padding: 20px 24px 24px;
`,t_=O.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,n_=O.button`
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
`,r_=O.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,a_=O.button`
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
`,CA=({isOpen:e,selectedBowType:t,availableBowTypes:n,onSelect:a,onClose:o})=>{const u=x.useRef(null),c=x.useRef({});x.useEffect(()=>{if(!e)return;const h=m=>{m.key==="Escape"&&o()},p=m=>{u.current&&!u.current.contains(m.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",p),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",p)}},[e,o]),x.useEffect(()=>{if(e){const h=c.current[t];h?h.focus():u.current?.querySelector("button[data-bow-type]")?.focus()}},[e,t]);const f=h=>{a(h),o()},d=h=>{const p=h.target;if(!p.closest('[role="radio"]'))return;const m=p.getAttribute("data-bow-type"),y=n.findIndex(E=>E.type===m);if(y===-1)return;const b=window.innerWidth<=768?2:3;let A=-1;switch(h.key){case"Enter":case" ":h.preventDefault(),f(m);return;case"ArrowRight":h.preventDefault(),A=(y+1)%n.length;break;case"ArrowLeft":h.preventDefault(),A=(y-1+n.length)%n.length;break;case"ArrowDown":h.preventDefault(),A=y+b,A>=n.length&&(A=A%b,A>=n.length&&(A=n.length-1));break;case"ArrowUp":h.preventDefault(),A=y-b,A<0&&(A=Math.floor((n.length-1)/b)*b+y%b,A>=n.length&&(A=n.length-1));break;default:return}if(A!==-1){const E=n[A].type;c.current[E]?.focus()}};return e?S.jsx(Z4,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"bow-type-modal-title",children:S.jsxs(Q4,{ref:u,children:[S.jsxs(W4,{children:[S.jsx(J4,{id:"bow-type-modal-title",children:"Select Bow Type"}),S.jsx(a_,{onClick:o,"aria-label":"Close bow type selector",title:"Close",children:"×"})]}),S.jsx(e_,{children:S.jsx(t_,{role:"radiogroup","aria-labelledby":"bow-type-modal-title",onKeyDown:d,children:n.map(h=>S.jsxs(n_,{ref:p=>{c.current[h.type]=p},$isSelected:t===h.type,onClick:()=>f(h.type),"data-bow-type":h.type,role:"radio","aria-checked":t===h.type,"aria-label":`Select ${h.displayName} bow`,title:`Select ${h.displayName} bow`,children:[S.jsx(mv,{iconPath:h.iconPath,alt:`${h.displayName} bow icon`,size:32}),S.jsx(r_,{children:h.displayName})]},h.type))})})]})}):null},i_=O.button`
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
`,o_=O.div`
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
`,l_=O.div`
  position: relative;
  display: flex;
  align-items: center;
`,u_=x.memo(({className:e,"data-testid":t})=>{const{selectedBowType:n,selectedBowTypeConfig:a,availableBowTypes:o,selectBowType:u}=gv(),[c,f]=x.useState(!1),d=()=>{f(!0)},h=()=>{f(!1)},p=m=>{u(m)};return S.jsxs(l_,{className:e,"data-testid":t,children:[S.jsxs(i_,{onClick:d,"aria-label":`Current bow type: ${a.displayName}. Click to change bow type.`,title:`Current: ${a.displayName} bow`,"data-testid":"bow-type-selector-button",children:[S.jsx(mv,{iconPath:a.iconPath,alt:`${a.displayName} bow`,size:28}),S.jsx("span",{style:{position:"absolute",left:"-9999px"},children:a.displayName}),S.jsx(o_,{"aria-hidden":"true"})]}),S.jsx(CA,{isOpen:c,selectedBowType:n,availableBowTypes:o,onSelect:p,onClose:h})]})}),lw={"40cm":{size:"40cm",displayName:"40cm",description:"Indoor target (small)",diameter:iu["40cm"].totalDiameter},"80cm":{size:"80cm",displayName:"80cm",description:"Indoor target (large)",diameter:iu["80cm"].totalDiameter},"122cm":{size:"122cm",displayName:"122cm",description:"Outdoor target",diameter:iu["122cm"].totalDiameter}};function MA(e,t){const{defaultTargetSize:n}=Ef(),[a,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const h=p=>{const m=p.detail.profile;o(m.defaultTargetSize)};return window.addEventListener("profileUpdated",h),()=>window.removeEventListener("profileUpdated",h)},[]);const u=e?.targetSize??a,c=Object.values(lw),f=x.useCallback(h=>{o(h),t?.(h)},[t]),d=lw[u];return{selectedTargetSize:u,selectedTargetConfig:d,availableTargetSizes:c,selectTargetSize:f}}const s_=O.div`
  width: ${e=>e.$iconSize}px;
  height: ${e=>e.$iconSize}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,c_=O.div`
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
`,vv=({size:e,iconSize:t=24,className:n})=>S.jsx(s_,{$iconSize:t,className:n,children:S.jsx(c_,{$iconSize:t,$targetSize:e})}),f_=O.div`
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
`,d_=O.div`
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
`,h_=O.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,p_=O.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,g_=O.div`
  padding: 20px 24px 24px;
`,m_=O.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
`,v_=O.button`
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
`,y_=O.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`,b_=O.span`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
`,x_=O.span`
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.2;
`,w_=O.button`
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
`,kA=({isOpen:e,selectedTargetSize:t,availableTargetSizes:n,onSelect:a,onClose:o})=>{const u=x.useRef(null),c=x.useRef({});x.useEffect(()=>{if(!e)return;const h=m=>{m.key==="Escape"&&o()},p=m=>{u.current&&!u.current.contains(m.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",p),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",p)}},[e,o]),x.useEffect(()=>{if(e){const h=c.current[t];h?h.focus():u.current?.querySelector("button[data-target-size]")?.focus()}},[e,t]);const f=h=>{a(h),o()},d=h=>{const p=h.target;if(!p.closest('[role="radio"]'))return;const m=p.getAttribute("data-target-size"),y=n.findIndex(A=>A.size===m);if(y===-1)return;let b=-1;switch(h.key){case"Enter":case" ":h.preventDefault(),f(m);return;case"ArrowDown":h.preventDefault(),b=(y+1)%n.length;break;case"ArrowUp":h.preventDefault(),b=(y-1+n.length)%n.length;break;default:return}if(b!==-1){const A=n[b].size;c.current[A]?.focus()}};return e?S.jsx(f_,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"target-size-modal-title",children:S.jsxs(d_,{ref:u,children:[S.jsxs(h_,{children:[S.jsx(p_,{id:"target-size-modal-title",children:"Select Target Size"}),S.jsx(w_,{onClick:o,"aria-label":"Close target size selector",title:"Close",children:"×"})]}),S.jsx(g_,{children:S.jsx(m_,{role:"radiogroup","aria-labelledby":"target-size-modal-title",onKeyDown:d,children:n.map(h=>S.jsxs(v_,{ref:p=>{c.current[h.size]=p},$isSelected:t===h.size,onClick:()=>f(h.size),"data-target-size":h.size,"data-testid":`target-size-option-${h.size}`,role:"radio","aria-checked":t===h.size,"aria-label":`Select ${h.displayName} target size. ${h.description}.`,title:`Select ${h.displayName} target size`,children:[S.jsx(vv,{size:h.size,iconSize:40}),S.jsxs(y_,{children:[S.jsx(b_,{children:h.displayName}),S.jsx(x_,{children:h.description})]})]},h.size))})})]})}):null},S_=O.button`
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
`,E_=O.div`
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
`,A_=O.div`
  position: relative;
  display: flex;
  align-items: center;
`,O_=x.memo(({currentEnd:e,onSelect:t,className:n,"data-testid":a})=>{const{selectedTargetSize:o,selectedTargetConfig:u,availableTargetSizes:c,selectTargetSize:f}=MA(e,t),[d,h]=x.useState(!1),p=()=>{h(!0)},m=()=>{h(!1)},y=b=>{f(b)};return S.jsxs(A_,{className:n,"data-testid":a,children:[S.jsxs(S_,{onClick:p,role:"button","aria-haspopup":"dialog","aria-label":`Current target size: ${u.displayName}. Click to change target size.`,title:`Current: ${u.displayName} target`,"data-testid":"target-size-selector-button",children:[S.jsx(vv,{size:o,iconSize:28}),S.jsx("span",{style:{position:"absolute",left:"-9999px"},children:u.displayName}),S.jsx(E_,{"aria-hidden":"true"})]}),S.jsx(kA,{isOpen:d,selectedTargetSize:o,availableTargetSizes:c,onSelect:y,onClose:m})]})});function _A(){const{profilePictureUrl:e,profilePictureMetadata:t,isLoading:n,refreshProfilePicture:a}=pv(),[o,u]=x.useState(null),[c,f]=x.useState(null),d=x.useCallback(async b=>{try{if(b.size>5*1024*1024)throw new Error("File size too large. Maximum size is 5MB.");if(!["image/jpeg","image/png","image/webp"].includes(b.type))throw new Error("Only JPEG, PNG, and WebP images are allowed.");try{return await pr.uploadProfilePicture(b),await a(),c&&URL.revokeObjectURL(c),u(null),f(null),!0}catch(E){const w=E;if(w.message?.includes("profile")||w.status===404){const j=URL.createObjectURL(b);return u(b),f(j),!0}else throw E}}catch{return!1}},[c,a]),h=x.useCallback(async()=>{try{return await pr.deleteProfilePicture(),await a(),!0}catch{return!1}},[a]),p=x.useCallback(async()=>{if(!o)return!1;try{return await pr.uploadProfilePicture(o),c&&URL.revokeObjectURL(c),u(null),f(null),await a(),!0}catch{return!1}},[o,c,a]),m=x.useCallback(()=>{c&&URL.revokeObjectURL(c),u(null),f(null)},[c]),y=c||e;return{profilePictureUrl:y,metadata:t,isLoading:n,hasProfilePicture:y!==null,hasTemporaryImage:o!==null,uploadProfilePicture:d,deleteProfilePicture:h,saveTemporaryImage:p,clearTemporaryImage:m}}const Oo=new Map;async function fm(e,t){try{const n=Oo.get(e);if(n)return n;const a=await fetch(e,{headers:{"X-Session-Token":t}});if(!a.ok)return null;const o=await a.blob(),u=URL.createObjectURL(o);return Oo.set(e,u),u}catch{return null}}function DA(e){return Oo.get(e)}function dm(e,t){Oo.set(e,t)}function T_(){Oo.forEach(e=>URL.revokeObjectURL(e)),Oo.clear()}const PK=Object.freeze(Object.defineProperty({__proto__:null,cacheBlobUrl:dm,clearBlobUrlCache:T_,getCachedBlobUrl:DA,preloadImageToCache:fm},Symbol.toStringTag,{value:"Module"})),j_=O.img`
  /* Inherit all styling from parent */
`,yv=O.div`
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
`,C_=O(yv)`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
`,M_=O(yv)`
  background: #fef2f2;
  border: 2px dashed #fca5a5;
  color: #dc2626;
`,bv=({src:e,alt:t,className:n,onError:a,sessionToken:o})=>{const[u,c]=x.useState(null),[f,d]=x.useState(!1),[h,p]=x.useState(!0),m=x.useRef(null),y=x.useRef("");return x.useEffect(()=>{if(!e){p(!1);return}const b=DA(e);if(b){c(b),d(!1),p(!1),y.current=e;return}return p(!0),d(!1),y.current=e,m.current&&m.current.abort(),m.current=new AbortController,(async()=>{try{const E=o||await Ra();if(!E)throw new Error("No session token available");const w=await fetch(e,{headers:{"X-Session-Token":E},signal:m.current?.signal});if(!w.ok)throw new Error(`HTTP ${w.status}`);const j=await w.blob(),M=URL.createObjectURL(j);dm(e,M),c(M),d(!1),p(!1)}catch(E){if(E instanceof Error&&E.name==="AbortError")return;try{const w=await fetch(e,{signal:m.current?.signal});if(!w.ok)throw new Error(`HTTP ${w.status}`);const j=await w.blob(),M=URL.createObjectURL(j);dm(e,M),c(M),d(!1),p(!1)}catch(w){if(w instanceof Error&&w.name==="AbortError")return;Ra().then(j=>{}),d(!0),p(!1),a?.()}}})(),()=>{m.current&&m.current.abort()}},[e,o,a]),h?S.jsx(C_,{className:n,children:"Loading image..."}):f?S.jsx(M_,{className:n,children:"Failed to load image"}):u?S.jsx(j_,{src:u,alt:t,className:n}):S.jsx(yv,{className:n,children:"No image available"})},k_=O.button`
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
`,__=O.img`
  width: 20px;
  height: 20px;
  object-fit: contain;

  @media (max-width: 768px) {
    width: 18px;
    height: 18px;
  }
`,D_=O.span`
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 1;
  color: #1e40af; /* Matching the hasProfile color */

  @media (max-width: 768px) {
    font-size: 14px;
  }
`,z_=O(bv)`
  width: 100%;
  height: 100%;
  border-radius: 6px; /* Match button border radius minus 2px */
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
`,P_=O.svg`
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
`,N_=x.memo(yr.forwardRef(({onClick:e,className:t,"data-testid":n},a)=>{const{profile:o}=Sf(),{profilePictureUrl:u,hasProfilePicture:c}=_A(),[f,d]=x.useState(null),[h,p]=x.useState(!1);x.useEffect(()=>{const E=w=>{d(w.detail.profile)};return window.addEventListener("profileUpdated",E),()=>window.removeEventListener("profileUpdated",E)},[]),x.useEffect(()=>{p(!1)},[u]);const m=f||o,y=m!==null,b=E=>{const w=E.split(" ").filter(Boolean);return w.length===0?"":w.length===1?w[0][0].toUpperCase():(w[0][0]+w[w.length-1][0]).toUpperCase()},A=()=>c&&u&&!h?S.jsx(z_,{src:u,alt:"Profile Picture",onError:()=>{p(!0)}}):y&&m?.displayName?S.jsx(D_,{children:b(m.displayName)}):S.jsx(__,{src:Br("/images/silhouette.png"),alt:"Profile Silhouette"});return S.jsxs(k_,{ref:a,$hasProfile:y||c,onClick:e,className:t,"data-testid":n,"aria-label":y?"Edit profile":"Create profile",title:y?"Edit profile":"Create profile",children:[A(),S.jsx(P_,{$hasProfile:y||c,viewBox:"0 0 24 24",role:"img","aria-hidden":"true",children:S.jsx("path",{d:"M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"})})]})}));function xv(e,t){const{defaultDistance:n}=Ef(),[a,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const d=h=>{const p=h.detail.profile;o(p.defaultDistance)};return window.addEventListener("profileUpdated",d),()=>window.removeEventListener("profileUpdated",d)},[]);const u=e?.arrows&&e.arrows.length>0&&e.distance?e.distance:a,c=lm,f=x.useCallback(d=>{o(d),t?.(d)},[t]);return{selectedDistance:u,availableDistances:c,selectDistance:f}}const R_=O.div`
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
`,$_=O.div`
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
`,L_=O.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,B_=O.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,U_=O.div`
  padding: 20px 24px 24px;
`,I_=O.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,q_=O.button`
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
`,H_=O.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,Y_=O.button`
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
`,zA=({isOpen:e,selectedDistance:t,availableDistances:n,onSelect:a,onClose:o})=>{const u=x.useRef(null),c=x.useRef({});x.useEffect(()=>{if(!e)return;const h=m=>{m.key==="Escape"&&o()},p=m=>{u.current&&!u.current.contains(m.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",p),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",p)}},[e,o]),x.useEffect(()=>{if(e){const h=c.current[t.label];h&&h.focus()}},[e,t]);const f=h=>{a(h),o()},d=h=>{const p=h.target;if(!p.closest('[role="radio"]'))return;const m=p.getAttribute("data-distance"),y=n.findIndex(E=>E.label===m);if(y===-1)return;let b=-1;const A=window.innerWidth<=768?2:3;switch(h.key){case"Enter":case" ":h.preventDefault(),f(n[y]);return;case"ArrowRight":h.preventDefault(),b=(y+1)%n.length;break;case"ArrowLeft":h.preventDefault(),b=(y-1+n.length)%n.length;break;case"ArrowDown":h.preventDefault(),b=y+A,b>=n.length&&(b=b%A,b>=n.length&&(b=n.length-1));break;case"ArrowUp":h.preventDefault(),b=y-A,b<0&&(b=Math.floor((n.length-1)/A)*A+y%A,b>=n.length&&(b=n.length-1));break;default:return}if(b!==-1){const E=n[b];c.current[E.label]?.focus()}};return e?S.jsx(R_,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"distance-modal-title",children:S.jsxs($_,{ref:u,children:[S.jsxs(L_,{children:[S.jsx(B_,{id:"distance-modal-title",children:"Select Distance"}),S.jsx(Y_,{onClick:o,"aria-label":"Close distance selector",title:"Close",children:"×"})]}),S.jsx(U_,{children:S.jsx(I_,{role:"radiogroup","aria-labelledby":"distance-modal-title",onKeyDown:d,children:n.map(h=>S.jsx(q_,{ref:p=>{c.current[h.label]=p},$isSelected:t.label===h.label,onClick:()=>f(h),"data-distance":h.label,role:"radio","aria-checked":t.label===h.label,"aria-label":`Select ${h.label}`,title:`Select ${h.label}`,children:S.jsx(H_,{children:h.label})},h.label))})})]})}):null},G_=O.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`,K_=O.div`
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
`,X_=O(bv)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,V_=O.div`
  width: 96px;
  height: 96px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 96px;
`,F_=O.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
`,Ap=O.button`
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
`,Z_=O.input`
  display: none;
`,Op=O.div`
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
`,Q_=O.div`
  font-size: 12px;
  color: #ef4444;
  text-align: center;
  margin-top: 8px;
`,W_=O.div`
  font-size: 12px;
  color: #6b7280;
  text-align: center;
  max-width: 200px;

  @media (max-width: 768px) {
    display: none;
  }
`,J_=({className:e})=>{const{profilePictureUrl:t,hasProfilePicture:n,isLoading:a,uploadProfilePicture:o,deleteProfilePicture:u,saveTemporaryImage:c,hasTemporaryImage:f}=_A(),d=x.useRef(null),[h,p]=x.useState(null),[m,y]=x.useState(!1),b=x.useCallback(()=>{p("Failed to load profile picture")},[]);yr.useEffect(()=>{const j=async()=>{if(f)try{await c()}catch{}};if(f)return window.addEventListener("profileUpdated",j),()=>window.removeEventListener("profileUpdated",j)},[f,c]);const A=()=>{p(null),d.current?.click()},E=async j=>{const M=j.target.files?.[0];if(M){y(!0),p(null);try{await o(M)||p("Failed to upload profile picture")}catch(k){p(k instanceof Error?k.message:"Upload failed")}finally{y(!1),d.current&&(d.current.value="")}}},w=async()=>{y(!0),p(null);try{await u()||p("Failed to delete profile picture")}catch(j){p(j instanceof Error?j.message:"Delete failed")}finally{y(!1)}};return S.jsxs(G_,{className:e,"data-testid":"profile-picture-upload",children:[S.jsx(K_,{"data-testid":"profile-picture-container",children:n&&t?S.jsx(X_,{src:t,alt:"Profile Picture",onError:b,"data-testid":"profile-picture-preview"}):S.jsx(V_,{"data-testid":"profile-picture-placeholder",children:"👤"})}),S.jsx(F_,{children:n?S.jsxs(S.Fragment,{children:[S.jsx(Ap,{type:"button",$variant:"secondary",onClick:A,disabled:a||m,"data-testid":"change-photo-button",children:m?S.jsx(Op,{}):"Change"}),S.jsx(Ap,{type:"button",$variant:"danger",onClick:w,disabled:a||m,"data-testid":"remove-photo-button",children:m?S.jsx(Op,{}):"Remove"})]}):S.jsx(Ap,{type:"button",$variant:"primary",onClick:A,disabled:a||m,"data-testid":"add-photo-button",children:m?S.jsx(Op,{}):"Add Photo"})}),S.jsx(W_,{children:"Supports JPEG, PNG, WebP up to 5MB"}),h&&S.jsx(Q_,{"data-testid":"upload-error",children:h}),S.jsx(Z_,{ref:d,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:E})]})};function eD(){navigator.storage?.persist&&navigator.storage.persisted().then(e=>e?!0:navigator.storage.persist()).then(e=>{}).catch(e=>{})}const PA="Data is stored on this device — export to back up; on iPhone, add to Home Screen to keep it.",NA=iv.backupFormat,RA=1;class Cc extends Error{}const wv=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),Sv=e=>typeof e=="string",mr=e=>typeof e=="string"&&e.length>0,it=e=>typeof e=="number"&&Number.isFinite(e),ou=e=>Number.isInteger(e)&&e>=0,Pc=e=>typeof e=="boolean",tD=e=>e===null||it(e),uw=e=>e===void 0||it(e),$A=e=>t=>typeof t=="string"&&e.includes(t),LA=$A(Rk),BA=$A($k),UA=e=>typeof e=="string"&&/\d/.test(e),nD=e=>Number.isInteger(e)&&e>=0&&e<=10;[...Array.from({length:21},(e,t)=>t)];const IA=e=>typeof e=="string"&&/^data:[^,]*;base64,/.test(e),rD={id:mr,display_name:Sv,default_bow_type:LA,default_distance:UA,default_target_size:BA,created_at:it,updated_at:it},aD={id:mr,start_time:it,end_time:tD,total_score:it,arrow_count:ou,x_count:ou,ten_count:ou,average:it,is_complete:Pc,created_at:it,seq:it},iD={id:mr,session_id:mr,end_number:ou,end_total:it,num_arrows:ou,target_size:BA,distance:UA,bow_type:LA,created_at:it,seq:it},oD={id:mr,end_id:mr,x_coord:it,y_coord:it,score:nD,is_x_ring:Pc,is_miss:Pc,hit_timestamp:it,created_at:it,seq:it},lD={id:mr,dataUrl:IA,mimeType:Sv,fileSize:it,width:it,height:it,createdAt:it,updatedAt:it},uD={id:mr,endId:mr,sessionId:mr,dataUrl:IA,mimeType:Sv,fileSize:it,width:uw,height:uw,createdAt:it,isSynced:e=>e===void 0||Pc(e)};function Hr(e){throw new Cc(`This backup is damaged (${e}).`)}function Ev(e,t,n){wv(e)||Hr(`${n} is not a record`);for(const[a,o]of Object.entries(t))o(e[a])||Hr(`${n}.${a} is missing or invalid`);return e}function Mc(e,t,n){Array.isArray(e)||Hr(`${n} is missing`);const a=new Set;return e.map((o,u)=>{const c=Ev(o,t,`${n}[${u}]`);return a.has(c.id)&&Hr(`${n}[${u}].id is a duplicate`),a.add(c.id),c})}function sD(e){wv(e)||Hr("data is missing");const t=e.user===null||e.user===void 0?null:Ev(e.user,rD,"user"),n=Mc(e.sessions,aD,"sessions"),a=Mc(e.ends,iD,"ends"),o=Mc(e.arrows,oD,"arrows");(!Number.isInteger(e.seq)||e.seq<1)&&Hr("seq is missing or invalid");const u=new Set(n.map(f=>f.id));a.forEach((f,d)=>{u.has(f.session_id)||Hr(`ends[${d}] refers to a missing session`)});const c=new Set(a.map(f=>f.id));return o.forEach((f,d)=>{c.has(f.end_id)||Hr(`arrows[${d}] refers to a missing end`)}),{user:t,sessions:n,ends:a,arrows:o,seq:e.seq}}function cD(e){const t=NA;let n;try{n=JSON.parse(e)}catch{throw new Cc("This file is not valid JSON.")}if(!wv(n)||n.format!==t)throw new Cc("This file is not an AIrcherlog backup.");const{version:a}=n;if((typeof a!="number"||!Number.isInteger(a)||a<1)&&Hr("version is missing or invalid"),a>RA)throw new Cc("This backup was made by a newer version of the app. Update the app and try again.");const o=sD(n.data),u=n.profilePicture===null||n.profilePicture===void 0?null:Ev(n.profilePicture,lD,"profilePicture"),c=n.endPictures===void 0?[]:Mc(n.endPictures,uD,"endPictures");return{format:t,version:a,exportedAt:String(n.exportedAt??""),data:o,profilePicture:u,endPictures:c}}function fD(e){return new Promise((t,n)=>{const a=new FileReader;a.onload=()=>t(String(a.result)),a.onerror=()=>n(a.error),a.readAsDataURL(e)})}async function dD(e){return(await fetch(e)).blob()}async function sw(e){const{blob:t,...n}=e;return{...n,dataUrl:await fD(t)}}async function cw(e){const{dataUrl:t,...n}=e;return{...n,blob:await dD(t)}}async function hD(){const[e,t,n]=await Promise.all([cA().exportData(),Bk(),Uk()]);return{format:NA,version:RA,exportedAt:new Date().toISOString(),data:e,profilePicture:t?await sw(t):null,endPictures:await Promise.all(n.map(sw))}}async function pD(){const e=await hD(),t=new Blob([JSON.stringify(e)],{type:"application/json"}),n=URL.createObjectURL(t),a=document.createElement("a");a.href=n,a.download=`${iv.backupFilePrefix}-${e.exportedAt.slice(0,10)}.json`,document.body.appendChild(a),a.click(),document.body.removeChild(a),setTimeout(()=>URL.revokeObjectURL(n),1e4)}async function gD(e){let t,n;try{t=e.profilePicture?await cw(e.profilePicture):null,n=(await Promise.all(e.endPictures.map(cw))).map(a=>({...a,isSynced:!0}))}catch{throw new Error("Import failed: the pictures in this backup are damaged. Nothing was changed.")}try{await cA().replaceData(e.data,[{kind:"attachment",key:"profilePicture",value:t}])}catch{throw new Error("Import failed (storage error). The data on this device is unchanged.")}try{await Lk(n)}catch{throw new Error("Sessions were imported, but the end pictures could not be saved. Import the same file again to finish.")}}const mD=O.div`
  margin-bottom: 24px;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;

  @media (max-width: 768px) {
    margin-bottom: 16px;
  }
`,vD=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
`,yD=O.p`
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #4b5563;
`,bD=O.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`,fw=O.button`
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
`,xD=O.p`
  margin: 8px 0 0 0;
  font-size: 13px;
  color: ${e=>e.$error?"#dc2626":"#047857"};
`;function wD(){const e=x.useRef(null),[t,n]=x.useState(!1),[a,o]=x.useState(null),u=async()=>{n(!0),o(null);try{await pD(),o({message:"Backup file downloaded.",error:!1})}catch{o({message:"Export failed.",error:!0})}finally{n(!1)}},c=async f=>{o(null);let d;try{d=cD(await f.text())}catch(p){o({message:p instanceof Error?p.message:"Invalid file.",error:!0});return}const h=d.data.sessions.length;if(window.confirm(`Replace all data on this device with this backup (${h} session${h===1?"":"s"})? Data not in the backup will be lost.`)){n(!0);try{await gD(d),window.location.reload()}catch(p){o({message:p instanceof Error?p.message:"Import failed.",error:!0}),n(!1)}}};return S.jsxs(mD,{"data-testid":"local-data-section",children:[S.jsx(vD,{children:"Your data"}),S.jsx(yD,{children:PA}),S.jsxs(bD,{children:[S.jsx(fw,{type:"button",onClick:u,disabled:t,"data-testid":"export-data-button",children:"Export data"}),S.jsx(fw,{type:"button",onClick:()=>e.current?.click(),disabled:t,"data-testid":"import-data-button",children:"Import data"}),S.jsx("input",{ref:e,type:"file",accept:"application/json,.json",style:{display:"none"},"data-testid":"import-data-input",onChange:f=>{const d=f.target.files?.[0];f.target.value="",d&&c(d)}})]}),a&&S.jsx(xD,{$error:a.error,role:"status",children:a.message})]})}const SD=O.div`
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
`,ED=O.div`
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
`,AD=O.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
  position: relative;

  @media (max-width: 768px) {
    padding: 16px 20px 12px;
  }
`,OD=O.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,TD=O.button`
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
`,jD=O.div`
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
`,Tp=O.div`
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 768px) {
    margin-bottom: 16px;
  }
`,CD=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;

  @media (max-width: 768px) {
    font-size: 15px;
    margin: 0 0 12px 0;
  }
`,MD=O.div`
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }
`,kD=O.label`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
`,_D=O.input`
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
`,DD=O.div`
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
`,zD=O.span`
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`,PD=O.div`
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
`,dw=O.button`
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
`,ND=O.a`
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
`,RD=O.div`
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
`,$D=O.div`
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
`,jp=O.div`
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  text-align: center;
  margin-top: 8px;
`,Cp=O.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`,Av=O.button`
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
`,Ov=O.div`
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
`,LD=({selectedBowType:e,availableBowTypes:t,onSelect:n,"data-testid":a})=>{const[o,u]=x.useState(!1),c=t.find(f=>f.type===e);return S.jsxs("div",{"data-testid":a,children:[S.jsxs(Av,{type:"button",onClick:()=>u(!0),"aria-label":`Current bow type: ${c?.displayName}. Click to change bow type.`,title:`Current: ${c?.displayName} bow`,"data-testid":"bow-type-selector-button",children:[S.jsx(mv,{iconPath:c?.iconPath||Br("/images/bow/ic_bow_recurve_black_24dp.svg"),alt:`${c?.displayName} bow`,size:28}),S.jsx("span",{style:{position:"absolute",left:"-9999px"},children:c?.displayName}),S.jsx(Ov,{"aria-hidden":"true"})]}),S.jsx(CA,{isOpen:o,selectedBowType:e,availableBowTypes:t,onSelect:n,onClose:()=>u(!1)})]})},BD=({selectedDistance:e,availableDistances:t,onSelect:n,"data-testid":a})=>{const[o,u]=x.useState(!1),c=e?.label||"Select Distance";return S.jsxs("div",{"data-testid":a,children:[S.jsxs(Av,{type:"button",onClick:()=>u(!0),"aria-label":`Current distance: ${c}. Click to change distance.`,title:`Current: ${c}`,"data-testid":"distance-selector-button",children:[c,S.jsx("span",{style:{position:"absolute",left:"-9999px"},children:c}),S.jsx(Ov,{"aria-hidden":"true"})]}),S.jsx(zA,{isOpen:o,selectedDistance:e,availableDistances:t,onSelect:n,onClose:()=>u(!1)})]})},UD=({selectedTargetSize:e,availableTargetSizes:t,onSelect:n,"data-testid":a})=>{const[o,u]=x.useState(!1),c=t.find(f=>f.size===e);return S.jsxs("div",{"data-testid":a,children:[S.jsxs(Av,{type:"button",onClick:()=>u(!0),"aria-label":`Current target size: ${c?.displayName}. Click to change target size.`,title:`Current: ${c?.displayName} target`,"data-testid":"target-size-selector-button",children:[S.jsx(vv,{size:e,iconSize:28}),S.jsx("span",{style:{position:"absolute",left:"-9999px"},children:c?.displayName}),S.jsx(Ov,{"aria-hidden":"true"})]}),S.jsx(kA,{isOpen:o,selectedTargetSize:e,availableTargetSizes:t,onSelect:n,onClose:()=>u(!1)})]})},ID=x.memo(({isOpen:e,onClose:t,triggerElementRef:n})=>{const a=x.useRef(null),o=x.useRef(null),u=x.useRef(null),c=x.useRef(null),{profile:f,saveProfile:d,validationErrors:h,validateDisplayName:p}=Sf(),{availableBowTypes:m,selectedBowType:y}=gv(),{availableDistances:b,selectedDistance:A}=xv(),{availableTargetSizes:E,selectedTargetSize:w}=MA(),[j,M]=x.useState({displayName:"",defaultBowType:y,defaultDistance:A,defaultTargetSize:w}),[k,N]=x.useState(!1),[D,L]=x.useState(!1),[Y,F]=x.useState(null);x.useEffect(()=>{e&&requestAnimationFrame(()=>{M({displayName:f?.displayName||"",defaultBowType:y,defaultDistance:A||b[0]||{value:18,label:"18m"},defaultTargetSize:w}),L(!1),F(null)})},[e,f,y,A,w,b]),x.useEffect(()=>{if(j.displayName.length>xo)F(`Display name must be no more than ${xo} characters`);else{const $=p(j.displayName);F($)}},[j.displayName,p]),x.useEffect(()=>{!e&&n?.current&&n.current.focus()},[e,n]),x.useEffect(()=>{if(!e)return;const $={overflow:document.body.style.overflow,position:document.body.style.position,width:document.body.style.width};return document.body.style.overflow="hidden",document.body.style.position="fixed",document.body.style.width="100%",()=>{document.body.style.overflow=$.overflow,document.body.style.position=$.position,document.body.style.width=$.width}},[e]),x.useEffect(()=>{if(!e)return;const $=a.current?.querySelector("[data-modal-body]");if(!$)return;let K;const oe=()=>{if(document.activeElement instanceof HTMLElement){const ue=document.activeElement.tagName.toLowerCase();(ue==="input"||ue==="textarea")&&(clearTimeout(K),K=setTimeout(()=>{document.activeElement.blur()},100))}};return $.addEventListener("scroll",oe,{passive:!0}),()=>{$.removeEventListener("scroll",oe),clearTimeout(K)}},[e]),x.useEffect(()=>{if(!e)return;const $=oe=>{if(oe.key==="Escape"){t();return}if(oe.key==="Tab"){const ue=a.current?.querySelectorAll('input, select, button:not([disabled]), a[href], [tabindex="0"]');if(ue&&ue.length>0){const Ae=ue[0],Ne=ue[ue.length-1];oe.shiftKey&&document.activeElement===Ae?(oe.preventDefault(),Ne.focus()):!oe.shiftKey&&document.activeElement===Ne&&(oe.preventDefault(),Ae.focus())}}},K=oe=>{a.current&&!a.current.contains(oe.target)&&t()};return document.addEventListener("keydown",$),document.addEventListener("mousedown",K),()=>{document.removeEventListener("keydown",$),document.removeEventListener("mousedown",K)}},[e,t]),x.useEffect(()=>{e&&c.current&&requestAnimationFrame(()=>{c.current?.focus()})},[e]);const W=x.useCallback(($,K)=>{M(oe=>{const ue={...oe,[$]:K};return L(!0),ue})},[]),le=async $=>{$.preventDefault(),N(!0);try{await d(j)&&(L(!1),t(),window.dispatchEvent(new CustomEvent("profileSaveSuccess",{detail:{message:"Profile updated successfully"}})))}finally{N(!1)}},te=()=>{t()},ae=Y||h.displayName,ge=j.displayName.length>xo,ve=D&&!k&&!ge;return e?S.jsx(SD,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"profile-modal-title",children:S.jsxs(ED,{ref:a,"data-testid":"profile-modal",children:[S.jsxs(AD,{children:[S.jsx(OD,{id:"profile-modal-title",children:"Edit Profile"}),S.jsx(TD,{ref:c,onClick:t,"aria-label":"Close profile editor",title:"Close",children:"×"})]}),S.jsxs(jD,{"data-modal-body":!0,children:[S.jsxs("form",{onSubmit:le,children:[S.jsx(Tp,{children:S.jsx(J_,{})}),S.jsx(Tp,{children:S.jsxs(MD,{children:[S.jsx(kD,{htmlFor:"displayName",children:"Name"}),S.jsx(_D,{ref:o,id:"displayName",type:"text",value:j.displayName,onChange:$=>W("displayName",$.target.value),placeholder:"Enter your name",maxLength:xo+10,$hasError:!!ae,"aria-describedby":ae?"displayName-error":void 0}),ae&&S.jsxs(DD,{id:"displayName-error",role:"alert",children:[S.jsx(zD,{children:"⚠"}),ae]})]})}),S.jsxs(Tp,{children:[S.jsx(CD,{children:"Archery Preferences"}),S.jsxs($D,{children:[S.jsxs(Cp,{children:[S.jsx(LD,{selectedBowType:j.defaultBowType,availableBowTypes:m,onSelect:$=>W("defaultBowType",$),"data-testid":"profile-bow-type-selector"}),S.jsx(jp,{children:"Bow Type"})]}),S.jsxs(Cp,{children:[S.jsx(BD,{selectedDistance:j.defaultDistance,availableDistances:b,onSelect:$=>W("defaultDistance",$),"data-testid":"profile-distance-selector"}),S.jsx(jp,{children:"Distance"})]}),S.jsxs(Cp,{children:[S.jsx(UD,{selectedTargetSize:j.defaultTargetSize,availableTargetSizes:E,onSelect:$=>W("defaultTargetSize",$),"data-testid":"profile-target-size-selector"}),S.jsx(jp,{children:"Target Size"})]})]})]}),S.jsx(wD,{}),S.jsxs(PD,{children:[S.jsx(dw,{ref:u,type:"submit",$variant:"primary",disabled:!ve,"aria-label":"Save",title:"Save",children:k?S.jsx(RD,{}):S.jsx("span",{style:{color:"#10b981"},children:"✓"})}),S.jsxs(dw,{type:"button",$variant:"secondary",onClick:te,disabled:k,"aria-label":"Cancel",title:"Cancel",children:[S.jsx("span",{style:{color:"#ef4444"},children:"✕"}),S.jsx("span",{style:{position:"absolute",left:"-9999px"},children:"Cancel"})]})]})]}),S.jsx(ND,{href:Br("about/"),"data-testid":"about-link",children:"About"})]})]})}):null});function qD(e,t=!0){const[n,a]=x.useState({bowType:"all",distance:"all",targetSize:"all",timeRangeType:"sessions",timeRangeValue:10}),[o,u]=x.useState(null),[c,f]=x.useState(!1),[d,h]=x.useState(null),p=x.useCallback(async()=>{f(!0),h(null);try{const y=await tr.getMetrics(n);u(y)}catch(y){const b=y instanceof Error?y.message:"Failed to fetch metrics";h(b)}finally{f(!1)}},[n]),m=x.useCallback(async()=>{await p()},[p]);return x.useEffect(()=>{t&&p()},[p,t]),{data:o,loading:c,error:d,filters:n,setFilters:a,refetch:m}}const HD=O.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,YD=O.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,GD=O.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,Qs=O.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Ws=O.label`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.3px;
`,Js=O.select`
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
`,KD=O.input`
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
`,XD=O.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`,VD=O.button`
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
`,FD=O.div`
  display: flex;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`,ZD=({filters:e,onFiltersChange:t})=>{const n=d=>{t({...e,bowType:d.target.value})},a=d=>{t({...e,distance:d.target.value})},o=d=>{t({...e,targetSize:d.target.value})},u=d=>{t({...e,timeRangeType:d.target.value})},c=d=>{const h=parseInt(d.target.value,10);!isNaN(h)&&h>0&&t({...e,timeRangeValue:h})},f=()=>{t({bowType:"all",distance:"all",targetSize:"all",timeRangeType:"sessions",timeRangeValue:10})};return S.jsxs(HD,{children:[S.jsx(YD,{children:"Filter Metrics"}),S.jsxs(GD,{children:[S.jsxs(Qs,{children:[S.jsx(Ws,{htmlFor:"bow-type-filter",children:"Bow Type"}),S.jsxs(Js,{id:"bow-type-filter",value:e.bowType,onChange:n,children:[S.jsx("option",{value:"all",children:"All Bow Types"}),S.jsx("option",{value:"compound",children:"Compound"}),S.jsx("option",{value:"recurve",children:"Recurve"}),S.jsx("option",{value:"barebow",children:"Barebow"}),S.jsx("option",{value:"longbow",children:"Longbow"}),S.jsx("option",{value:"horse",children:"Horse Bow"}),S.jsx("option",{value:"yumi",children:"Yumi"})]})]}),S.jsxs(Qs,{children:[S.jsx(Ws,{htmlFor:"distance-filter",children:"Distance"}),S.jsxs(Js,{id:"distance-filter",value:e.distance,onChange:a,children:[S.jsx("option",{value:"all",children:"All Distances"}),S.jsx("option",{value:"18",children:"18m"}),S.jsx("option",{value:"25",children:"25m"}),S.jsx("option",{value:"30",children:"30m"}),S.jsx("option",{value:"50",children:"50m"}),S.jsx("option",{value:"60",children:"60m"}),S.jsx("option",{value:"70",children:"70m"}),S.jsx("option",{value:"90",children:"90m"})]})]}),S.jsxs(Qs,{children:[S.jsx(Ws,{htmlFor:"target-size-filter",children:"Target Size"}),S.jsxs(Js,{id:"target-size-filter",value:e.targetSize,onChange:o,children:[S.jsx("option",{value:"all",children:"All Target Sizes"}),S.jsx("option",{value:"40cm",children:"40cm"}),S.jsx("option",{value:"80cm",children:"80cm"}),S.jsx("option",{value:"122cm",children:"122cm"})]})]}),S.jsxs(Qs,{children:[S.jsx(Ws,{htmlFor:"time-range-filter",children:"Time Range"}),S.jsxs(XD,{children:[S.jsxs(Js,{id:"time-range-filter",value:e.timeRangeType,onChange:u,children:[S.jsx("option",{value:"sessions",children:"Sessions"}),S.jsx("option",{value:"days",children:"Days"})]}),S.jsx(KD,{type:"number",min:"1",value:e.timeRangeValue,onChange:c,placeholder:"Value"})]})]})]}),S.jsx(FD,{children:S.jsx(VD,{onClick:f,children:"Reset to Defaults"})})]})},QD=O.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,ec=O.div`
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
`,Xl=O.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
`,tc=O.div`
  font-size: 36px;
  font-weight: 700;
  color: ${e=>e.$color||"#1f2937"};
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`,Mp=O.span`
  font-size: 20px;
  font-weight: 600;
  margin-left: 4px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`,WD=({summary:e})=>{const t=(a,o=1)=>a.toFixed(o),n=a=>a.toFixed(1);return S.jsxs(QD,{children:[S.jsxs(ec,{"data-testid":"average-stat",children:[S.jsx(Xl,{children:"Average Per Arrow"}),S.jsx(tc,{$color:"#10b981",children:t(e.averagePerArrow,2)})]}),S.jsxs(ec,{"data-testid":"x-rate-stat",children:[S.jsx(Xl,{children:"X-Ring Rate"}),S.jsxs(tc,{$color:"#ef4444",children:[n(e.xRate),S.jsx(Mp,{children:"%"})]})]}),S.jsxs(ec,{"data-testid":"ten-rate-stat",children:[S.jsx(Xl,{children:"10-Ring Rate"}),S.jsxs(tc,{$color:"#3b82f6",children:[n(e.tenRate),S.jsx(Mp,{children:"%"})]})]}),S.jsxs(ec,{"data-testid":"miss-rate-stat",children:[S.jsx(Xl,{children:"Miss Rate"}),S.jsxs(tc,{$color:"#6b7280",children:[n(e.missRate),S.jsx(Mp,{children:"%"})]}),S.jsxs(Xl,{children:[e.missCountTotal," ",e.missCountTotal===1?"miss":"misses"]})]})]})};function qA(e){var t,n,a="";if(typeof e=="string"||typeof e=="number")a+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=qA(e[t]))&&(a&&(a+=" "),a+=n)}else for(n in e)e[n]&&(a&&(a+=" "),a+=n);return a}function nt(){for(var e,t,n=0,a="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=qA(e))&&(a&&(a+=" "),a+=t);return a}var JD=["dangerouslySetInnerHTML","onCopy","onCopyCapture","onCut","onCutCapture","onPaste","onPasteCapture","onCompositionEnd","onCompositionEndCapture","onCompositionStart","onCompositionStartCapture","onCompositionUpdate","onCompositionUpdateCapture","onFocus","onFocusCapture","onBlur","onBlurCapture","onChange","onChangeCapture","onBeforeInput","onBeforeInputCapture","onInput","onInputCapture","onReset","onResetCapture","onSubmit","onSubmitCapture","onInvalid","onInvalidCapture","onLoad","onLoadCapture","onError","onErrorCapture","onKeyDown","onKeyDownCapture","onKeyPress","onKeyPressCapture","onKeyUp","onKeyUpCapture","onAbort","onAbortCapture","onCanPlay","onCanPlayCapture","onCanPlayThrough","onCanPlayThroughCapture","onDurationChange","onDurationChangeCapture","onEmptied","onEmptiedCapture","onEncrypted","onEncryptedCapture","onEnded","onEndedCapture","onLoadedData","onLoadedDataCapture","onLoadedMetadata","onLoadedMetadataCapture","onLoadStart","onLoadStartCapture","onPause","onPauseCapture","onPlay","onPlayCapture","onPlaying","onPlayingCapture","onProgress","onProgressCapture","onRateChange","onRateChangeCapture","onSeeked","onSeekedCapture","onSeeking","onSeekingCapture","onStalled","onStalledCapture","onSuspend","onSuspendCapture","onTimeUpdate","onTimeUpdateCapture","onVolumeChange","onVolumeChangeCapture","onWaiting","onWaitingCapture","onAuxClick","onAuxClickCapture","onClick","onClickCapture","onContextMenu","onContextMenuCapture","onDoubleClick","onDoubleClickCapture","onDrag","onDragCapture","onDragEnd","onDragEndCapture","onDragEnter","onDragEnterCapture","onDragExit","onDragExitCapture","onDragLeave","onDragLeaveCapture","onDragOver","onDragOverCapture","onDragStart","onDragStartCapture","onDrop","onDropCapture","onMouseDown","onMouseDownCapture","onMouseEnter","onMouseLeave","onMouseMove","onMouseMoveCapture","onMouseOut","onMouseOutCapture","onMouseOver","onMouseOverCapture","onMouseUp","onMouseUpCapture","onSelect","onSelectCapture","onTouchCancel","onTouchCancelCapture","onTouchEnd","onTouchEndCapture","onTouchMove","onTouchMoveCapture","onTouchStart","onTouchStartCapture","onPointerDown","onPointerDownCapture","onPointerMove","onPointerMoveCapture","onPointerUp","onPointerUpCapture","onPointerCancel","onPointerCancelCapture","onPointerEnter","onPointerEnterCapture","onPointerLeave","onPointerLeaveCapture","onPointerOver","onPointerOverCapture","onPointerOut","onPointerOutCapture","onGotPointerCapture","onGotPointerCaptureCapture","onLostPointerCapture","onLostPointerCaptureCapture","onScroll","onScrollCapture","onWheel","onWheelCapture","onAnimationStart","onAnimationStartCapture","onAnimationEnd","onAnimationEndCapture","onAnimationIteration","onAnimationIterationCapture","onTransitionEnd","onTransitionEndCapture"];function Tv(e){if(typeof e!="string")return!1;var t=JD;return t.includes(e)}var ez=["aria-activedescendant","aria-atomic","aria-autocomplete","aria-busy","aria-checked","aria-colcount","aria-colindex","aria-colspan","aria-controls","aria-current","aria-describedby","aria-details","aria-disabled","aria-errormessage","aria-expanded","aria-flowto","aria-haspopup","aria-hidden","aria-invalid","aria-keyshortcuts","aria-label","aria-labelledby","aria-level","aria-live","aria-modal","aria-multiline","aria-multiselectable","aria-orientation","aria-owns","aria-placeholder","aria-posinset","aria-pressed","aria-readonly","aria-relevant","aria-required","aria-roledescription","aria-rowcount","aria-rowindex","aria-rowspan","aria-selected","aria-setsize","aria-sort","aria-valuemax","aria-valuemin","aria-valuenow","aria-valuetext","className","color","height","id","lang","max","media","method","min","name","style","target","width","role","tabIndex","accentHeight","accumulate","additive","alignmentBaseline","allowReorder","alphabetic","amplitude","arabicForm","ascent","attributeName","attributeType","autoReverse","azimuth","baseFrequency","baselineShift","baseProfile","bbox","begin","bias","by","calcMode","capHeight","clip","clipPath","clipPathUnits","clipRule","colorInterpolation","colorInterpolationFilters","colorProfile","colorRendering","contentScriptType","contentStyleType","cursor","cx","cy","d","decelerate","descent","diffuseConstant","direction","display","divisor","dominantBaseline","dur","dx","dy","edgeMode","elevation","enableBackground","end","exponent","externalResourcesRequired","fill","fillOpacity","fillRule","filter","filterRes","filterUnits","floodColor","floodOpacity","focusable","fontFamily","fontSize","fontSizeAdjust","fontStretch","fontStyle","fontVariant","fontWeight","format","from","fx","fy","g1","g2","glyphName","glyphOrientationHorizontal","glyphOrientationVertical","glyphRef","gradientTransform","gradientUnits","hanging","horizAdvX","horizOriginX","href","ideographic","imageRendering","in2","in","intercept","k1","k2","k3","k4","k","kernelMatrix","kernelUnitLength","kerning","keyPoints","keySplines","keyTimes","lengthAdjust","letterSpacing","lightingColor","limitingConeAngle","local","markerEnd","markerHeight","markerMid","markerStart","markerUnits","markerWidth","mask","maskContentUnits","maskUnits","mathematical","mode","numOctaves","offset","opacity","operator","order","orient","orientation","origin","overflow","overlinePosition","overlineThickness","paintOrder","panose1","pathLength","patternContentUnits","patternTransform","patternUnits","pointerEvents","pointsAtX","pointsAtY","pointsAtZ","preserveAlpha","preserveAspectRatio","primitiveUnits","r","radius","refX","refY","renderingIntent","repeatCount","repeatDur","requiredExtensions","requiredFeatures","restart","result","rotate","rx","ry","seed","shapeRendering","slope","spacing","specularConstant","specularExponent","speed","spreadMethod","startOffset","stdDeviation","stemh","stemv","stitchTiles","stopColor","stopOpacity","strikethroughPosition","strikethroughThickness","string","stroke","strokeDasharray","strokeDashoffset","strokeLinecap","strokeLinejoin","strokeMiterlimit","strokeOpacity","strokeWidth","surfaceScale","systemLanguage","tableValues","targetX","targetY","textAnchor","textDecoration","textLength","textRendering","to","transform","u1","u2","underlinePosition","underlineThickness","unicode","unicodeBidi","unicodeRange","unitsPerEm","vAlphabetic","values","vectorEffect","version","vertAdvY","vertOriginX","vertOriginY","vHanging","vIdeographic","viewTarget","visibility","vMathematical","widths","wordSpacing","writingMode","x1","x2","x","xChannelSelector","xHeight","xlinkActuate","xlinkArcrole","xlinkHref","xlinkRole","xlinkShow","xlinkTitle","xlinkType","xmlBase","xmlLang","xmlns","xmlnsXlink","xmlSpace","y1","y2","y","yChannelSelector","z","zoomAndPan","ref","key","angle"];function HA(e){if(typeof e!="string")return!1;var t=ez;return t.includes(e)}function YA(e){return typeof e=="string"&&e.startsWith("data-")}function br(e){var t=Object.entries(e).filter(n=>{var[a]=n;return HA(a)||YA(a)});return Object.fromEntries(t)}function Af(e){if(e==null)return null;if(x.isValidElement(e)&&typeof e.props=="object"&&e.props!==null){var t=e.props;return br(t)}return typeof e=="object"&&!Array.isArray(e)?br(e):null}function qn(e){var t=Object.entries(e).filter(n=>{var[a]=n;return HA(a)||YA(a)||Tv(a)});return Object.fromEntries(t)}function tz(e){return e==null?null:x.isValidElement(e)?qn(e.props):typeof e=="object"&&!Array.isArray(e)?qn(e):null}var nz=["children","width","height","viewBox","className","style","title","desc"];function hm(){return hm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},hm.apply(null,arguments)}function rz(e,t){if(e==null)return{};var n,a,o=az(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function az(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var GA=x.forwardRef((e,t)=>{var{children:n,width:a,height:o,viewBox:u,className:c,style:f,title:d,desc:h}=e,p=rz(e,nz),m=u||{width:a,height:o,x:0,y:0},y=nt("recharts-surface",c);return x.createElement("svg",hm({},qn(p),{className:y,width:a,height:o,style:f,viewBox:"".concat(m.x," ").concat(m.y," ").concat(m.width," ").concat(m.height),ref:t}),x.createElement("title",null,d),x.createElement("desc",null,h),n)}),iz=["children","className"];function pm(){return pm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},pm.apply(null,arguments)}function oz(e,t){if(e==null)return{};var n,a,o=lz(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function lz(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var Ro=x.forwardRef((e,t)=>{var{children:n,className:a}=e,o=oz(e,iz),u=nt("recharts-layer",a);return x.createElement("g",pm({className:u},qn(o),{ref:t}),n)}),uz=x.createContext(null);function ht(e){return function(){return e}}const gm=Math.PI,mm=2*gm,ui=1e-6,sz=mm-ui;function KA(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function cz(e){let t=Math.floor(e);if(!(t>=0))throw new Error(`invalid digits: ${e}`);if(t>15)return KA;const n=10**t;return function(a){this._+=a[0];for(let o=1,u=a.length;o<u;++o)this._+=Math.round(arguments[o]*n)/n+a[o]}}class fz{constructor(t){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=t==null?KA:cz(t)}moveTo(t,n){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(t,n){this._append`L${this._x1=+t},${this._y1=+n}`}quadraticCurveTo(t,n,a,o){this._append`Q${+t},${+n},${this._x1=+a},${this._y1=+o}`}bezierCurveTo(t,n,a,o,u,c){this._append`C${+t},${+n},${+a},${+o},${this._x1=+u},${this._y1=+c}`}arcTo(t,n,a,o,u){if(t=+t,n=+n,a=+a,o=+o,u=+u,u<0)throw new Error(`negative radius: ${u}`);let c=this._x1,f=this._y1,d=a-t,h=o-n,p=c-t,m=f-n,y=p*p+m*m;if(this._x1===null)this._append`M${this._x1=t},${this._y1=n}`;else if(y>ui)if(!(Math.abs(m*d-h*p)>ui)||!u)this._append`L${this._x1=t},${this._y1=n}`;else{let b=a-c,A=o-f,E=d*d+h*h,w=b*b+A*A,j=Math.sqrt(E),M=Math.sqrt(y),k=u*Math.tan((gm-Math.acos((E+y-w)/(2*j*M)))/2),N=k/M,D=k/j;Math.abs(N-1)>ui&&this._append`L${t+N*p},${n+N*m}`,this._append`A${u},${u},0,0,${+(m*b>p*A)},${this._x1=t+D*d},${this._y1=n+D*h}`}}arc(t,n,a,o,u,c){if(t=+t,n=+n,a=+a,c=!!c,a<0)throw new Error(`negative radius: ${a}`);let f=a*Math.cos(o),d=a*Math.sin(o),h=t+f,p=n+d,m=1^c,y=c?o-u:u-o;this._x1===null?this._append`M${h},${p}`:(Math.abs(this._x1-h)>ui||Math.abs(this._y1-p)>ui)&&this._append`L${h},${p}`,a&&(y<0&&(y=y%mm+mm),y>sz?this._append`A${a},${a},0,1,${m},${t-f},${n-d}A${a},${a},0,1,${m},${this._x1=h},${this._y1=p}`:y>ui&&this._append`A${a},${a},0,${+(y>=gm)},${m},${this._x1=t+a*Math.cos(u)},${this._y1=n+a*Math.sin(u)}`)}rect(t,n,a,o){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${a=+a}v${+o}h${-a}Z`}toString(){return this._}}function XA(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{const a=Math.floor(n);if(!(a>=0))throw new RangeError(`invalid digits: ${n}`);t=a}return e},()=>new fz(t)}function jv(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function VA(e){this._context=e}VA.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:this._context.lineTo(e,t);break}}};function Of(e){return new VA(e)}function FA(e){return e[0]}function ZA(e){return e[1]}function QA(e,t){var n=ht(!0),a=null,o=Of,u=null,c=XA(f);e=typeof e=="function"?e:e===void 0?FA:ht(e),t=typeof t=="function"?t:t===void 0?ZA:ht(t);function f(d){var h,p=(d=jv(d)).length,m,y=!1,b;for(a==null&&(u=o(b=c())),h=0;h<=p;++h)!(h<p&&n(m=d[h],h,d))===y&&((y=!y)?u.lineStart():u.lineEnd()),y&&u.point(+e(m,h,d),+t(m,h,d));if(b)return u=null,b+""||null}return f.x=function(d){return arguments.length?(e=typeof d=="function"?d:ht(+d),f):e},f.y=function(d){return arguments.length?(t=typeof d=="function"?d:ht(+d),f):t},f.defined=function(d){return arguments.length?(n=typeof d=="function"?d:ht(!!d),f):n},f.curve=function(d){return arguments.length?(o=d,a!=null&&(u=o(a)),f):o},f.context=function(d){return arguments.length?(d==null?a=u=null:u=o(a=d),f):a},f}function nc(e,t,n){var a=null,o=ht(!0),u=null,c=Of,f=null,d=XA(h);e=typeof e=="function"?e:e===void 0?FA:ht(+e),t=typeof t=="function"?t:ht(t===void 0?0:+t),n=typeof n=="function"?n:n===void 0?ZA:ht(+n);function h(m){var y,b,A,E=(m=jv(m)).length,w,j=!1,M,k=new Array(E),N=new Array(E);for(u==null&&(f=c(M=d())),y=0;y<=E;++y){if(!(y<E&&o(w=m[y],y,m))===j)if(j=!j)b=y,f.areaStart(),f.lineStart();else{for(f.lineEnd(),f.lineStart(),A=y-1;A>=b;--A)f.point(k[A],N[A]);f.lineEnd(),f.areaEnd()}j&&(k[y]=+e(w,y,m),N[y]=+t(w,y,m),f.point(a?+a(w,y,m):k[y],n?+n(w,y,m):N[y]))}if(M)return f=null,M+""||null}function p(){return QA().defined(o).curve(c).context(u)}return h.x=function(m){return arguments.length?(e=typeof m=="function"?m:ht(+m),a=null,h):e},h.x0=function(m){return arguments.length?(e=typeof m=="function"?m:ht(+m),h):e},h.x1=function(m){return arguments.length?(a=m==null?null:typeof m=="function"?m:ht(+m),h):a},h.y=function(m){return arguments.length?(t=typeof m=="function"?m:ht(+m),n=null,h):t},h.y0=function(m){return arguments.length?(t=typeof m=="function"?m:ht(+m),h):t},h.y1=function(m){return arguments.length?(n=m==null?null:typeof m=="function"?m:ht(+m),h):n},h.lineX0=h.lineY0=function(){return p().x(e).y(t)},h.lineY1=function(){return p().x(e).y(n)},h.lineX1=function(){return p().x(a).y(t)},h.defined=function(m){return arguments.length?(o=typeof m=="function"?m:ht(!!m),h):o},h.curve=function(m){return arguments.length?(c=m,u!=null&&(f=c(u)),h):c},h.context=function(m){return arguments.length?(m==null?u=f=null:f=c(u=m),h):u},h}class WA{constructor(t,n){this._context=t,this._x=n}areaStart(){this._line=0}areaEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line}point(t,n){switch(t=+t,n=+n,this._point){case 0:{this._point=1,this._line?this._context.lineTo(t,n):this._context.moveTo(t,n);break}case 1:this._point=2;default:{this._x?this._context.bezierCurveTo(this._x0=(this._x0+t)/2,this._y0,this._x0,n,t,n):this._context.bezierCurveTo(this._x0,this._y0=(this._y0+n)/2,t,this._y0,t,n);break}}this._x0=t,this._y0=n}}function dz(e){return new WA(e,!0)}function hz(e){return new WA(e,!1)}function Nc(){}function Rc(e,t,n){e._context.bezierCurveTo((2*e._x0+e._x1)/3,(2*e._y0+e._y1)/3,(e._x0+2*e._x1)/3,(e._y0+2*e._y1)/3,(e._x0+4*e._x1+t)/6,(e._y0+4*e._y1+n)/6)}function JA(e){this._context=e}JA.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:Rc(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:Rc(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function pz(e){return new JA(e)}function eO(e){this._context=e}eO.prototype={areaStart:Nc,areaEnd:Nc,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._y0=this._y1=this._y2=this._y3=this._y4=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x2,this._y2),this._context.closePath();break}case 2:{this._context.moveTo((this._x2+2*this._x3)/3,(this._y2+2*this._y3)/3),this._context.lineTo((this._x3+2*this._x2)/3,(this._y3+2*this._y2)/3),this._context.closePath();break}case 3:{this.point(this._x2,this._y2),this.point(this._x3,this._y3),this.point(this._x4,this._y4);break}}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x2=e,this._y2=t;break;case 1:this._point=2,this._x3=e,this._y3=t;break;case 2:this._point=3,this._x4=e,this._y4=t,this._context.moveTo((this._x0+4*this._x1+e)/6,(this._y0+4*this._y1+t)/6);break;default:Rc(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function gz(e){return new eO(e)}function tO(e){this._context=e}tO.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3;var n=(this._x0+4*this._x1+e)/6,a=(this._y0+4*this._y1+t)/6;this._line?this._context.lineTo(n,a):this._context.moveTo(n,a);break;case 3:this._point=4;default:Rc(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function mz(e){return new tO(e)}function nO(e){this._context=e}nO.prototype={areaStart:Nc,areaEnd:Nc,lineStart:function(){this._point=0},lineEnd:function(){this._point&&this._context.closePath()},point:function(e,t){e=+e,t=+t,this._point?this._context.lineTo(e,t):(this._point=1,this._context.moveTo(e,t))}};function vz(e){return new nO(e)}function hw(e){return e<0?-1:1}function pw(e,t,n){var a=e._x1-e._x0,o=t-e._x1,u=(e._y1-e._y0)/(a||o<0&&-0),c=(n-e._y1)/(o||a<0&&-0),f=(u*o+c*a)/(a+o);return(hw(u)+hw(c))*Math.min(Math.abs(u),Math.abs(c),.5*Math.abs(f))||0}function gw(e,t){var n=e._x1-e._x0;return n?(3*(e._y1-e._y0)/n-t)/2:t}function kp(e,t,n){var a=e._x0,o=e._y0,u=e._x1,c=e._y1,f=(u-a)/3;e._context.bezierCurveTo(a+f,o+f*t,u-f,c-f*n,u,c)}function $c(e){this._context=e}$c.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:kp(this,this._t0,gw(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){var n=NaN;if(e=+e,t=+t,!(e===this._x1&&t===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,kp(this,gw(this,n=pw(this,e,t)),n);break;default:kp(this,this._t0,n=pw(this,e,t));break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t,this._t0=n}}};function rO(e){this._context=new aO(e)}(rO.prototype=Object.create($c.prototype)).point=function(e,t){$c.prototype.point.call(this,t,e)};function aO(e){this._context=e}aO.prototype={moveTo:function(e,t){this._context.moveTo(t,e)},closePath:function(){this._context.closePath()},lineTo:function(e,t){this._context.lineTo(t,e)},bezierCurveTo:function(e,t,n,a,o,u){this._context.bezierCurveTo(t,e,a,n,u,o)}};function yz(e){return new $c(e)}function bz(e){return new rO(e)}function iO(e){this._context=e}iO.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=[],this._y=[]},lineEnd:function(){var e=this._x,t=this._y,n=e.length;if(n)if(this._line?this._context.lineTo(e[0],t[0]):this._context.moveTo(e[0],t[0]),n===2)this._context.lineTo(e[1],t[1]);else for(var a=mw(e),o=mw(t),u=0,c=1;c<n;++u,++c)this._context.bezierCurveTo(a[0][u],o[0][u],a[1][u],o[1][u],e[c],t[c]);(this._line||this._line!==0&&n===1)&&this._context.closePath(),this._line=1-this._line,this._x=this._y=null},point:function(e,t){this._x.push(+e),this._y.push(+t)}};function mw(e){var t,n=e.length-1,a,o=new Array(n),u=new Array(n),c=new Array(n);for(o[0]=0,u[0]=2,c[0]=e[0]+2*e[1],t=1;t<n-1;++t)o[t]=1,u[t]=4,c[t]=4*e[t]+2*e[t+1];for(o[n-1]=2,u[n-1]=7,c[n-1]=8*e[n-1]+e[n],t=1;t<n;++t)a=o[t]/u[t-1],u[t]-=a,c[t]-=a*c[t-1];for(o[n-1]=c[n-1]/u[n-1],t=n-2;t>=0;--t)o[t]=(c[t]-o[t+1])/u[t];for(u[n-1]=(e[n]+o[n-1])/2,t=0;t<n-1;++t)u[t]=2*e[t+1]-o[t+1];return[o,u]}function xz(e){return new iO(e)}function Tf(e,t){this._context=e,this._t=t}Tf.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=this._y=NaN,this._point=0},lineEnd:function(){0<this._t&&this._t<1&&this._point===2&&this._context.lineTo(this._x,this._y),(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line>=0&&(this._t=1-this._t,this._line=1-this._line)},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:{if(this._t<=0)this._context.lineTo(this._x,t),this._context.lineTo(e,t);else{var n=this._x*(1-this._t)+e*this._t;this._context.lineTo(n,this._y),this._context.lineTo(n,t)}break}}this._x=e,this._y=t}};function wz(e){return new Tf(e,.5)}function Sz(e){return new Tf(e,0)}function Ez(e){return new Tf(e,1)}function To(e,t){if((c=e.length)>1)for(var n=1,a,o,u=e[t[0]],c,f=u.length;n<c;++n)for(o=u,u=e[t[n]],a=0;a<f;++a)u[a][1]+=u[a][0]=isNaN(o[a][1])?o[a][0]:o[a][1]}function vm(e){for(var t=e.length,n=new Array(t);--t>=0;)n[t]=t;return n}function Az(e,t){return e[t]}function Oz(e){const t=[];return t.key=e,t}function Tz(){var e=ht([]),t=vm,n=To,a=Az;function o(u){var c=Array.from(e.apply(this,arguments),Oz),f,d=c.length,h=-1,p;for(const m of u)for(f=0,++h;f<d;++f)(c[f][h]=[0,+a(m,c[f].key,h,u)]).data=m;for(f=0,p=jv(t(c));f<d;++f)c[p[f]].index=f;return n(c,p),c}return o.keys=function(u){return arguments.length?(e=typeof u=="function"?u:ht(Array.from(u)),o):e},o.value=function(u){return arguments.length?(a=typeof u=="function"?u:ht(+u),o):a},o.order=function(u){return arguments.length?(t=u==null?vm:typeof u=="function"?u:ht(Array.from(u)),o):t},o.offset=function(u){return arguments.length?(n=u??To,o):n},o}function jz(e,t){if((a=e.length)>0){for(var n,a,o=0,u=e[0].length,c;o<u;++o){for(c=n=0;n<a;++n)c+=e[n][o][1]||0;if(c)for(n=0;n<a;++n)e[n][o][1]/=c}To(e,t)}}function Cz(e,t){if((o=e.length)>0){for(var n=0,a=e[t[0]],o,u=a.length;n<u;++n){for(var c=0,f=0;c<o;++c)f+=e[c][n][1]||0;a[n][1]+=a[n][0]=-f/2}To(e,t)}}function Mz(e,t){if(!(!((c=e.length)>0)||!((u=(o=e[t[0]]).length)>0))){for(var n=0,a=1,o,u,c;a<u;++a){for(var f=0,d=0,h=0;f<c;++f){for(var p=e[t[f]],m=p[a][1]||0,y=p[a-1][1]||0,b=(m-y)/2,A=0;A<f;++A){var E=e[t[A]],w=E[a][1]||0,j=E[a-1][1]||0;b+=w-j}d+=m,h+=b*m}o[a-1][1]+=o[a-1][0]=n,d&&(n-=h/d)}o[a-1][1]+=o[a-1][0]=n,To(e,t)}}var _p={},Dp={},vw;function kz(){return vw||(vw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==="__proto__"}e.isUnsafeProperty=t})(Dp)),Dp}var zp={},yw;function oO(){return yw||(yw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){switch(typeof n){case"number":case"symbol":return!1;case"string":return n.includes(".")||n.includes("[")||n.includes("]")}}e.isDeepKey=t})(zp)),zp}var Pp={},bw;function Cv(){return bw||(bw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="string"||typeof n=="symbol"?n:Object.is(n?.valueOf?.(),-0)?"-0":String(n)}e.toKey=t})(Pp)),Pp}var Np={},Rp={},xw;function _z(){return xw||(xw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){if(n==null)return"";if(typeof n=="string")return n;if(Array.isArray(n))return n.map(t).join(",");const a=String(n);return a==="0"&&Object.is(Number(n),-0)?"-0":a}e.toString=t})(Rp)),Rp}var ww;function Mv(){return ww||(ww=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=_z(),n=Cv();function a(o){if(Array.isArray(o))return o.map(n.toKey);if(typeof o=="symbol")return[o];o=t.toString(o);const u=[],c=o.length;if(c===0)return u;let f=0,d="",h="",p=!1;for(o.charCodeAt(0)===46&&(u.push(""),f++);f<c;){const m=o[f];h?m==="\\"&&f+1<c?(f++,d+=o[f]):m===h?h="":d+=m:p?m==='"'||m==="'"?h=m:m==="]"?(p=!1,u.push(d),d=""):d+=m:m==="["?(p=!0,d&&(u.push(d),d="")):m==="."?d&&(u.push(d),d=""):d+=m,f++}return d&&u.push(d),u}e.toPath=a})(Np)),Np}var Sw;function kv(){return Sw||(Sw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=kz(),n=oO(),a=Cv(),o=Mv();function u(f,d,h){if(f==null)return h;switch(typeof d){case"string":{if(t.isUnsafeProperty(d))return h;const p=f[d];return p===void 0?n.isDeepKey(d)?u(f,o.toPath(d),h):h:p}case"number":case"symbol":{typeof d=="number"&&(d=a.toKey(d));const p=f[d];return p===void 0?h:p}default:{if(Array.isArray(d))return c(f,d,h);if(Object.is(d?.valueOf(),-0)?d="-0":d=String(d),t.isUnsafeProperty(d))return h;const p=f[d];return p===void 0?h:p}}}function c(f,d,h){if(d.length===0)return h;let p=f;for(let m=0;m<d.length;m++){if(p==null||t.isUnsafeProperty(d[m]))return h;p=p[d[m]]}return p===void 0?h:p}e.get=u})(_p)),_p}var $p,Ew;function Dz(){return Ew||(Ew=1,$p=kv().get),$p}var zz=Dz();const jf=Oi(zz);var Un=e=>e===0?0:e>0?1:-1,ir=e=>typeof e=="number"&&e!=+e,Zr=e=>typeof e=="string"&&e.indexOf("%")===e.length-1,we=e=>(typeof e=="number"||e instanceof Number)&&!ir(e),xr=e=>we(e)||typeof e=="string",Pz=0,su=e=>{var t=++Pz;return"".concat(e||"").concat(t)},Ba=function(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1;if(!we(t)&&typeof t!="string")return a;var u;if(Zr(t)){if(n==null)return a;var c=t.indexOf("%");u=n*parseFloat(t.slice(0,c))/100}else u=+t;return ir(u)&&(u=a),o&&n!=null&&u>n&&(u=n),u},lO=e=>{if(!Array.isArray(e))return!1;for(var t=e.length,n={},a=0;a<t;a++)if(!n[e[a]])n[e[a]]=!0;else return!0;return!1};function Ur(e,t,n){return we(e)&&we(t)?e+n*(t-e):t}function uO(e,t,n){if(!(!e||!e.length))return e.find(a=>a&&(typeof t=="function"?t(a):jf(a,t))===n)}var Dt=e=>e===null||typeof e>"u",_v=e=>Dt(e)?e:"".concat(e.charAt(0).toUpperCase()).concat(e.slice(1)),Dv=(e,t)=>{if(!e||typeof e=="function"||typeof e=="boolean")return null;var n=e;if(x.isValidElement(e)&&(n=e.props),typeof n!="object"&&typeof n!="function")return null;var a={};return Object.keys(n).forEach(o=>{Tv(o)&&(a[o]=(u=>n[o](n,u)))}),a},Nz=(e,t,n)=>a=>(e(t,n,a),null),Rz=(e,t,n)=>{if(e===null||typeof e!="object"&&typeof e!="function")return null;var a=null;return Object.keys(e).forEach(o=>{var u=e[o];Tv(o)&&typeof u=="function"&&(a||(a={}),a[o]=Nz(u,t,n))}),a},Lp={},Bp={},Aw;function $z(){return Aw||(Aw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a){const o=new Map;for(let u=0;u<n.length;u++){const c=n[u],f=a(c);o.has(f)||o.set(f,c)}return Array.from(o.values())}e.uniqBy=t})(Bp)),Bp}var Up={},Ow;function sO(){return Ow||(Ow=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n}e.identity=t})(Up)),Up}var Ip={},qp={},Hp={},Tw;function Lz(){return Tw||(Tw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Number.isSafeInteger(n)&&n>=0}e.isLength=t})(Hp)),Hp}var jw;function zv(){return jw||(jw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Lz();function n(a){return a!=null&&typeof a!="function"&&t.isLength(a.length)}e.isArrayLike=n})(qp)),qp}var Yp={},Cw;function Bz(){return Cw||(Cw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="object"&&n!==null}e.isObjectLike=t})(Yp)),Yp}var Mw;function Uz(){return Mw||(Mw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=zv(),n=Bz();function a(o){return n.isObjectLike(o)&&t.isArrayLike(o)}e.isArrayLikeObject=a})(Ip)),Ip}var Gp={},Kp={},kw;function Iz(){return kw||(kw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=kv();function n(a){return function(o){return t.get(o,a)}}e.property=n})(Kp)),Kp}var Xp={},Vp={},Fp={},Zp={},_w;function cO(){return _w||(_w=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n!==null&&(typeof n=="object"||typeof n=="function")}e.isObject=t})(Zp)),Zp}var Qp={},Dw;function fO(){return Dw||(Dw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null||typeof n!="object"&&typeof n!="function"}e.isPrimitive=t})(Qp)),Qp}var Wp={},zw;function dO(){return zw||(zw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a){return n===a||Number.isNaN(n)&&Number.isNaN(a)}e.eq=t})(Wp)),Wp}var Pw;function qz(){return Pw||(Pw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Pv(),n=cO(),a=fO(),o=dO();function u(m,y,b){return typeof b!="function"?t.isMatch(m,y):c(m,y,function A(E,w,j,M,k,N){const D=b(E,w,j,M,k,N);return D!==void 0?!!D:c(E,w,A,N)},new Map)}function c(m,y,b,A){if(y===m)return!0;switch(typeof y){case"object":return f(m,y,b,A);case"function":return Object.keys(y).length>0?c(m,{...y},b,A):o.eq(m,y);default:return n.isObject(m)?typeof y=="string"?y==="":!0:o.eq(m,y)}}function f(m,y,b,A){if(y==null)return!0;if(Array.isArray(y))return h(m,y,b,A);if(y instanceof Map)return d(m,y,b,A);if(y instanceof Set)return p(m,y,b,A);const E=Object.keys(y);if(m==null)return E.length===0;if(E.length===0)return!0;if(A&&A.has(y))return A.get(y)===m;A&&A.set(y,m);try{for(let w=0;w<E.length;w++){const j=E[w];if(!a.isPrimitive(m)&&!(j in m)||y[j]===void 0&&m[j]!==void 0||y[j]===null&&m[j]!==null||!b(m[j],y[j],j,m,y,A))return!1}return!0}finally{A&&A.delete(y)}}function d(m,y,b,A){if(y.size===0)return!0;if(!(m instanceof Map))return!1;for(const[E,w]of y.entries()){const j=m.get(E);if(b(j,w,E,m,y,A)===!1)return!1}return!0}function h(m,y,b,A){if(y.length===0)return!0;if(!Array.isArray(m))return!1;const E=new Set;for(let w=0;w<y.length;w++){const j=y[w];let M=!1;for(let k=0;k<m.length;k++){if(E.has(k))continue;const N=m[k];let D=!1;if(b(N,j,w,m,y,A)&&(D=!0),D){E.add(k),M=!0;break}}if(!M)return!1}return!0}function p(m,y,b,A){return y.size===0?!0:m instanceof Set?h([...m],[...y],b,A):!1}e.isMatchWith=u,e.isSetMatch=p})(Fp)),Fp}var Nw;function Pv(){return Nw||(Nw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=qz();function n(a,o){return t.isMatchWith(a,o,()=>{})}e.isMatch=n})(Vp)),Vp}var Jp={},eg={},tg={},Rw;function Hz(){return Rw||(Rw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Object.getOwnPropertySymbols(n).filter(a=>Object.prototype.propertyIsEnumerable.call(n,a))}e.getSymbols=t})(tg)),tg}var ng={},$w;function hO(){return $w||($w=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null?n===void 0?"[object Undefined]":"[object Null]":Object.prototype.toString.call(n)}e.getTag=t})(ng)),ng}var rg={},Lw;function pO(){return Lw||(Lw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t="[object RegExp]",n="[object String]",a="[object Number]",o="[object Boolean]",u="[object Arguments]",c="[object Symbol]",f="[object Date]",d="[object Map]",h="[object Set]",p="[object Array]",m="[object Function]",y="[object ArrayBuffer]",b="[object Object]",A="[object Error]",E="[object DataView]",w="[object Uint8Array]",j="[object Uint8ClampedArray]",M="[object Uint16Array]",k="[object Uint32Array]",N="[object BigUint64Array]",D="[object Int8Array]",L="[object Int16Array]",Y="[object Int32Array]",F="[object BigInt64Array]",W="[object Float32Array]",le="[object Float64Array]";e.argumentsTag=u,e.arrayBufferTag=y,e.arrayTag=p,e.bigInt64ArrayTag=F,e.bigUint64ArrayTag=N,e.booleanTag=o,e.dataViewTag=E,e.dateTag=f,e.errorTag=A,e.float32ArrayTag=W,e.float64ArrayTag=le,e.functionTag=m,e.int16ArrayTag=L,e.int32ArrayTag=Y,e.int8ArrayTag=D,e.mapTag=d,e.numberTag=a,e.objectTag=b,e.regexpTag=t,e.setTag=h,e.stringTag=n,e.symbolTag=c,e.uint16ArrayTag=M,e.uint32ArrayTag=k,e.uint8ArrayTag=w,e.uint8ClampedArrayTag=j})(rg)),rg}var ag={},Bw;function Yz(){return Bw||(Bw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}e.isTypedArray=t})(ag)),ag}var Uw;function gO(){return Uw||(Uw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Hz(),n=hO(),a=pO(),o=fO(),u=Yz();function c(p,m){return f(p,void 0,p,new Map,m)}function f(p,m,y,b=new Map,A=void 0){const E=A?.(p,m,y,b);if(E!==void 0)return E;if(o.isPrimitive(p))return p;if(b.has(p))return b.get(p);if(Array.isArray(p)){const w=new Array(p.length);b.set(p,w);for(let j=0;j<p.length;j++)w[j]=f(p[j],j,y,b,A);return Object.hasOwn(p,"index")&&(w.index=p.index),Object.hasOwn(p,"input")&&(w.input=p.input),w}if(p instanceof Date)return new Date(p.getTime());if(p instanceof RegExp){const w=new RegExp(p.source,p.flags);return w.lastIndex=p.lastIndex,w}if(p instanceof Map){const w=new Map;b.set(p,w);for(const[j,M]of p)w.set(j,f(M,j,y,b,A));return w}if(p instanceof Set){const w=new Set;b.set(p,w);for(const j of p)w.add(f(j,void 0,y,b,A));return w}if(typeof Buffer<"u"&&Buffer.isBuffer(p))return p.subarray();if(u.isTypedArray(p)){const w=new(Object.getPrototypeOf(p)).constructor(p.length);b.set(p,w);for(let j=0;j<p.length;j++)w[j]=f(p[j],j,y,b,A);return w}if(p instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&p instanceof SharedArrayBuffer)return p.slice(0);if(p instanceof DataView){const w=new DataView(p.buffer.slice(0),p.byteOffset,p.byteLength);return b.set(p,w),d(w,p,y,b,A),w}if(typeof File<"u"&&p instanceof File){const w=new File([p],p.name,{type:p.type});return b.set(p,w),d(w,p,y,b,A),w}if(typeof Blob<"u"&&p instanceof Blob){const w=new Blob([p],{type:p.type});return b.set(p,w),d(w,p,y,b,A),w}if(p instanceof Error){const w=new p.constructor;return b.set(p,w),w.message=p.message,w.name=p.name,w.stack=p.stack,w.cause=p.cause,d(w,p,y,b,A),w}if(p instanceof Boolean){const w=new Boolean(p.valueOf());return b.set(p,w),d(w,p,y,b,A),w}if(p instanceof Number){const w=new Number(p.valueOf());return b.set(p,w),d(w,p,y,b,A),w}if(p instanceof String){const w=new String(p.valueOf());return b.set(p,w),d(w,p,y,b,A),w}if(typeof p=="object"&&h(p)){const w=Object.create(Object.getPrototypeOf(p));return b.set(p,w),d(w,p,y,b,A),w}return p}function d(p,m,y=p,b,A){const E=[...Object.keys(m),...t.getSymbols(m)];for(let w=0;w<E.length;w++){const j=E[w],M=Object.getOwnPropertyDescriptor(p,j);(M==null||M.writable)&&(p[j]=f(m[j],j,y,b,A))}}function h(p){switch(n.getTag(p)){case a.argumentsTag:case a.arrayTag:case a.arrayBufferTag:case a.dataViewTag:case a.booleanTag:case a.dateTag:case a.float32ArrayTag:case a.float64ArrayTag:case a.int8ArrayTag:case a.int16ArrayTag:case a.int32ArrayTag:case a.mapTag:case a.numberTag:case a.objectTag:case a.regexpTag:case a.setTag:case a.stringTag:case a.symbolTag:case a.uint8ArrayTag:case a.uint8ClampedArrayTag:case a.uint16ArrayTag:case a.uint32ArrayTag:return!0;default:return!1}}e.cloneDeepWith=c,e.cloneDeepWithImpl=f,e.copyProperties=d})(eg)),eg}var Iw;function Gz(){return Iw||(Iw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=gO();function n(a){return t.cloneDeepWithImpl(a,void 0,a,new Map,void 0)}e.cloneDeep=n})(Jp)),Jp}var qw;function Kz(){return qw||(qw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Pv(),n=Gz();function a(o){return o=n.cloneDeep(o),u=>t.isMatch(u,o)}e.matches=a})(Xp)),Xp}var ig={},og={},lg={},Hw;function Xz(){return Hw||(Hw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=gO(),n=pO();function a(o,u){return t.cloneDeepWith(o,(c,f,d,h)=>{const p=u?.(c,f,d,h);if(p!==void 0)return p;if(typeof o=="object")switch(Object.prototype.toString.call(o)){case n.numberTag:case n.stringTag:case n.booleanTag:{const m=new o.constructor(o?.valueOf());return t.copyProperties(m,o),m}case n.argumentsTag:{const m={};return t.copyProperties(m,o),m.length=o.length,m[Symbol.iterator]=o[Symbol.iterator],m}default:return}})}e.cloneDeepWith=a})(lg)),lg}var Yw;function Vz(){return Yw||(Yw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Xz();function n(a){return t.cloneDeepWith(a)}e.cloneDeep=n})(og)),og}var ug={},sg={},Gw;function mO(){return Gw||(Gw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=/^(?:0|[1-9]\d*)$/;function n(a,o=Number.MAX_SAFE_INTEGER){switch(typeof a){case"number":return Number.isInteger(a)&&a>=0&&a<o;case"symbol":return!1;case"string":return t.test(a)}}e.isIndex=n})(sg)),sg}var cg={},Kw;function Fz(){return Kw||(Kw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=hO();function n(a){return a!==null&&typeof a=="object"&&t.getTag(a)==="[object Arguments]"}e.isArguments=n})(cg)),cg}var Xw;function Zz(){return Xw||(Xw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=oO(),n=mO(),a=Fz(),o=Mv();function u(c,f){let d;if(Array.isArray(f)?d=f:typeof f=="string"&&t.isDeepKey(f)&&c?.[f]==null?d=o.toPath(f):d=[f],d.length===0)return!1;let h=c;for(let p=0;p<d.length;p++){const m=d[p];if((h==null||!Object.hasOwn(h,m))&&!((Array.isArray(h)||a.isArguments(h))&&n.isIndex(m)&&m<h.length))return!1;h=h[m]}return!0}e.has=u})(ug)),ug}var Vw;function Qz(){return Vw||(Vw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Pv(),n=Cv(),a=Vz(),o=kv(),u=Zz();function c(f,d){switch(typeof f){case"object":{Object.is(f?.valueOf(),-0)&&(f="-0");break}case"number":{f=n.toKey(f);break}}return d=a.cloneDeep(d),function(h){const p=o.get(h,f);return p===void 0?u.has(h,f):d===void 0?p===void 0:t.isMatch(p,d)}}e.matchesProperty=c})(ig)),ig}var Fw;function Wz(){return Fw||(Fw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=sO(),n=Iz(),a=Kz(),o=Qz();function u(c){if(c==null)return t.identity;switch(typeof c){case"function":return c;case"object":return Array.isArray(c)&&c.length===2?o.matchesProperty(c[0],c[1]):a.matches(c);case"string":case"symbol":case"number":return n.property(c)}}e.iteratee=u})(Gp)),Gp}var Zw;function Jz(){return Zw||(Zw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=$z(),n=sO(),a=Uz(),o=Wz();function u(c,f=n.identity){return a.isArrayLikeObject(c)?t.uniqBy(Array.from(c),o.iteratee(f)):[]}e.uniqBy=u})(Lp)),Lp}var fg,Qw;function e8(){return Qw||(Qw=1,fg=Jz().uniqBy),fg}var t8=e8();const Ww=Oi(t8);function n8(e,t,n){return t===!0?Ww(e,n):typeof t=="function"?Ww(e,t):e}var dg={exports:{}},hg={},pg={exports:{}},gg={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jw;function r8(){if(Jw)return gg;Jw=1;var e=yf();function t(m,y){return m===y&&(m!==0||1/m===1/y)||m!==m&&y!==y}var n=typeof Object.is=="function"?Object.is:t,a=e.useState,o=e.useEffect,u=e.useLayoutEffect,c=e.useDebugValue;function f(m,y){var b=y(),A=a({inst:{value:b,getSnapshot:y}}),E=A[0].inst,w=A[1];return u(function(){E.value=b,E.getSnapshot=y,d(E)&&w({inst:E})},[m,b,y]),o(function(){return d(E)&&w({inst:E}),m(function(){d(E)&&w({inst:E})})},[m]),c(b),b}function d(m){var y=m.getSnapshot;m=m.value;try{var b=y();return!n(m,b)}catch{return!0}}function h(m,y){return y()}var p=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?h:f;return gg.useSyncExternalStore=e.useSyncExternalStore!==void 0?e.useSyncExternalStore:p,gg}var eS;function a8(){return eS||(eS=1,pg.exports=r8()),pg.exports}/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tS;function i8(){if(tS)return hg;tS=1;var e=yf(),t=a8();function n(h,p){return h===p&&(h!==0||1/h===1/p)||h!==h&&p!==p}var a=typeof Object.is=="function"?Object.is:n,o=t.useSyncExternalStore,u=e.useRef,c=e.useEffect,f=e.useMemo,d=e.useDebugValue;return hg.useSyncExternalStoreWithSelector=function(h,p,m,y,b){var A=u(null);if(A.current===null){var E={hasValue:!1,value:null};A.current=E}else E=A.current;A=f(function(){function j(L){if(!M){if(M=!0,k=L,L=y(L),b!==void 0&&E.hasValue){var Y=E.value;if(b(Y,L))return N=Y}return N=L}if(Y=N,a(k,L))return Y;var F=y(L);return b!==void 0&&b(Y,F)?(k=L,Y):(k=L,N=F)}var M=!1,k,N,D=m===void 0?null:m;return[function(){return j(p())},D===null?void 0:function(){return j(D())}]},[p,m,y,b]);var w=o(h,A[0],A[1]);return c(function(){E.hasValue=!0,E.value=w},[w]),d(w),w},hg}var nS;function o8(){return nS||(nS=1,dg.exports=i8()),dg.exports}var l8=o8(),Nv=x.createContext(null),u8=e=>e,Xt=()=>{var e=x.useContext(Nv);return e?e.store.dispatch:u8},kc=()=>{},s8=()=>kc,c8=(e,t)=>e===t;function me(e){var t=x.useContext(Nv);return l8.useSyncExternalStoreWithSelector(t?t.subscription.addNestedSub:s8,t?t.store.getState:kc,t?t.store.getState:kc,t?e:kc,c8)}function f8(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function d8(e,t=`expected an object, instead received ${typeof e}`){if(typeof e!="object")throw new TypeError(t)}function h8(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){const n=e.map(a=>typeof a=="function"?`function ${a.name||"unnamed"}()`:typeof a).join(", ");throw new TypeError(`${t}[${n}]`)}}var rS=e=>Array.isArray(e)?e:[e];function p8(e){const t=Array.isArray(e[0])?e[0]:e;return h8(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function g8(e,t){const n=[],{length:a}=e;for(let o=0;o<a;o++)n.push(e[o].apply(null,t));return n}var m8=class{constructor(e){this.value=e}deref(){return this.value}},v8=typeof WeakRef<"u"?WeakRef:m8,y8=0,aS=1;function rc(){return{s:y8,v:void 0,o:null,p:null}}function vO(e,t={}){let n=rc();const{resultEqualityCheck:a}=t;let o,u=0;function c(){let f=n;const{length:d}=arguments;for(let m=0,y=d;m<y;m++){const b=arguments[m];if(typeof b=="function"||typeof b=="object"&&b!==null){let A=f.o;A===null&&(f.o=A=new WeakMap);const E=A.get(b);E===void 0?(f=rc(),A.set(b,f)):f=E}else{let A=f.p;A===null&&(f.p=A=new Map);const E=A.get(b);E===void 0?(f=rc(),A.set(b,f)):f=E}}const h=f;let p;if(f.s===aS)p=f.v;else if(p=e.apply(null,arguments),u++,a){const m=o?.deref?.()??o;m!=null&&a(m,p)&&(p=m,u!==0&&u--),o=typeof p=="object"&&p!==null||typeof p=="function"?new v8(p):p}return h.s=aS,h.v=p,p}return c.clearCache=()=>{n=rc(),c.resetResultsCount()},c.resultsCount=()=>u,c.resetResultsCount=()=>{u=0},c}function b8(e,...t){const n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,a=(...o)=>{let u=0,c=0,f,d={},h=o.pop();typeof h=="object"&&(d=h,h=o.pop()),f8(h,`createSelector expects an output function after the inputs, but received: [${typeof h}]`);const p={...n,...d},{memoize:m,memoizeOptions:y=[],argsMemoize:b=vO,argsMemoizeOptions:A=[]}=p,E=rS(y),w=rS(A),j=p8(o),M=m(function(){return u++,h.apply(null,arguments)},...E),k=b(function(){c++;const D=g8(j,arguments);return f=M.apply(null,D),f},...w);return Object.assign(k,{resultFunc:h,memoizedResultFunc:M,dependencies:j,dependencyRecomputations:()=>c,resetDependencyRecomputations:()=>{c=0},lastResult:()=>f,recomputations:()=>u,resetRecomputations:()=>{u=0},memoize:m,argsMemoize:b})};return Object.assign(a,{withTypes:()=>a}),a}var G=b8(vO),x8=Object.assign((e,t=G)=>{d8(e,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`);const n=Object.keys(e),a=n.map(u=>e[u]);return t(a,(...u)=>u.reduce((c,f,d)=>(c[n[d]]=f,c),{}))},{withTypes:()=>x8}),mg={},vg={},yg={},iS;function w8(){return iS||(iS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(a){return typeof a=="symbol"?1:a===null?2:a===void 0?3:a!==a?4:0}const n=(a,o,u)=>{if(a!==o){const c=t(a),f=t(o);if(c===f&&c===0){if(a<o)return u==="desc"?1:-1;if(a>o)return u==="desc"?-1:1}return u==="desc"?f-c:c-f}return 0};e.compareValues=n})(yg)),yg}var bg={},xg={},oS;function yO(){return oS||(oS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="symbol"||n instanceof Symbol}e.isSymbol=t})(xg)),xg}var lS;function S8(){return lS||(lS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=yO(),n=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,a=/^\w*$/;function o(u,c){return Array.isArray(u)?!1:typeof u=="number"||typeof u=="boolean"||u==null||t.isSymbol(u)?!0:typeof u=="string"&&(a.test(u)||!n.test(u))||c!=null&&Object.hasOwn(c,u)}e.isKey=o})(bg)),bg}var uS;function E8(){return uS||(uS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=w8(),n=S8(),a=Mv();function o(u,c,f,d){if(u==null)return[];f=d?void 0:f,Array.isArray(u)||(u=Object.values(u)),Array.isArray(c)||(c=c==null?[null]:[c]),c.length===0&&(c=[null]),Array.isArray(f)||(f=f==null?[]:[f]),f=f.map(b=>String(b));const h=(b,A)=>{let E=b;for(let w=0;w<A.length&&E!=null;++w)E=E[A[w]];return E},p=(b,A)=>A==null||b==null?A:typeof b=="object"&&"key"in b?Object.hasOwn(A,b.key)?A[b.key]:h(A,b.path):typeof b=="function"?b(A):Array.isArray(b)?h(A,b):typeof A=="object"?A[b]:A,m=c.map(b=>(Array.isArray(b)&&b.length===1&&(b=b[0]),b==null||typeof b=="function"||Array.isArray(b)||n.isKey(b)?b:{key:b,path:a.toPath(b)}));return u.map(b=>({original:b,criteria:m.map(A=>p(A,b))})).slice().sort((b,A)=>{for(let E=0;E<m.length;E++){const w=t.compareValues(b.criteria[E],A.criteria[E],f[E]);if(w!==0)return w}return 0}).map(b=>b.original)}e.orderBy=o})(vg)),vg}var wg={},sS;function A8(){return sS||(sS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a=1){const o=[],u=Math.floor(a),c=(f,d)=>{for(let h=0;h<f.length;h++){const p=f[h];Array.isArray(p)&&d<u?c(p,d+1):o.push(p)}};return c(n,0),o}e.flatten=t})(wg)),wg}var Sg={},cS;function bO(){return cS||(cS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=mO(),n=zv(),a=cO(),o=dO();function u(c,f,d){return a.isObject(d)&&(typeof f=="number"&&n.isArrayLike(d)&&t.isIndex(f)&&f<d.length||typeof f=="string"&&f in d)?o.eq(d[f],c):!1}e.isIterateeCall=u})(Sg)),Sg}var fS;function O8(){return fS||(fS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=E8(),n=A8(),a=bO();function o(u,...c){const f=c.length;return f>1&&a.isIterateeCall(u,c[0],c[1])?c=[]:f>2&&a.isIterateeCall(c[0],c[1],c[2])&&(c=[c[0]]),t.orderBy(u,n.flatten(c),["asc"])}e.sortBy=o})(mg)),mg}var Eg,dS;function T8(){return dS||(dS=1,Eg=O8().sortBy),Eg}var j8=T8();const Cf=Oi(j8);var xO=e=>e.legend.settings,C8=e=>e.legend.size,M8=e=>e.legend.payload;G([M8,xO],(e,t)=>{var{itemSorter:n}=t,a=e.flat(1);return n?Cf(a,n):a});var ac=1;function k8(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],[t,n]=x.useState({height:0,left:0,top:0,width:0}),a=x.useCallback(o=>{if(o!=null){var u=o.getBoundingClientRect(),c={height:u.height,left:u.left,top:u.top,width:u.width};(Math.abs(c.height-t.height)>ac||Math.abs(c.left-t.left)>ac||Math.abs(c.top-t.top)>ac||Math.abs(c.width-t.width)>ac)&&n({height:c.height,left:c.left,top:c.top,width:c.width})}},[t.width,t.height,t.top,t.left,...e]);return[t,a]}function Lt(e){return`Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var _8=typeof Symbol=="function"&&Symbol.observable||"@@observable",hS=_8,Ag=()=>Math.random().toString(36).substring(7).split("").join("."),D8={INIT:`@@redux/INIT${Ag()}`,REPLACE:`@@redux/REPLACE${Ag()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${Ag()}`},Lc=D8;function Rv(e){if(typeof e!="object"||e===null)return!1;let t=e;for(;Object.getPrototypeOf(t)!==null;)t=Object.getPrototypeOf(t);return Object.getPrototypeOf(e)===t||Object.getPrototypeOf(e)===null}function wO(e,t,n){if(typeof e!="function")throw new Error(Lt(2));if(typeof t=="function"&&typeof n=="function"||typeof n=="function"&&typeof arguments[3]=="function")throw new Error(Lt(0));if(typeof t=="function"&&typeof n>"u"&&(n=t,t=void 0),typeof n<"u"){if(typeof n!="function")throw new Error(Lt(1));return n(wO)(e,t)}let a=e,o=t,u=new Map,c=u,f=0,d=!1;function h(){c===u&&(c=new Map,u.forEach((w,j)=>{c.set(j,w)}))}function p(){if(d)throw new Error(Lt(3));return o}function m(w){if(typeof w!="function")throw new Error(Lt(4));if(d)throw new Error(Lt(5));let j=!0;h();const M=f++;return c.set(M,w),function(){if(j){if(d)throw new Error(Lt(6));j=!1,h(),c.delete(M),u=null}}}function y(w){if(!Rv(w))throw new Error(Lt(7));if(typeof w.type>"u")throw new Error(Lt(8));if(typeof w.type!="string")throw new Error(Lt(17));if(d)throw new Error(Lt(9));try{d=!0,o=a(o,w)}finally{d=!1}return(u=c).forEach(M=>{M()}),w}function b(w){if(typeof w!="function")throw new Error(Lt(10));a=w,y({type:Lc.REPLACE})}function A(){const w=m;return{subscribe(j){if(typeof j!="object"||j===null)throw new Error(Lt(11));function M(){const N=j;N.next&&N.next(p())}return M(),{unsubscribe:w(M)}},[hS](){return this}}}return y({type:Lc.INIT}),{dispatch:y,subscribe:m,getState:p,replaceReducer:b,[hS]:A}}function z8(e){Object.keys(e).forEach(t=>{const n=e[t];if(typeof n(void 0,{type:Lc.INIT})>"u")throw new Error(Lt(12));if(typeof n(void 0,{type:Lc.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(Lt(13))})}function SO(e){const t=Object.keys(e),n={};for(let u=0;u<t.length;u++){const c=t[u];typeof e[c]=="function"&&(n[c]=e[c])}const a=Object.keys(n);let o;try{z8(n)}catch(u){o=u}return function(c={},f){if(o)throw o;let d=!1;const h={};for(let p=0;p<a.length;p++){const m=a[p],y=n[m],b=c[m],A=y(b,f);if(typeof A>"u")throw f&&f.type,new Error(Lt(14));h[m]=A,d=d||A!==b}return d=d||a.length!==Object.keys(c).length,d?h:c}}function Bc(...e){return e.length===0?t=>t:e.length===1?e[0]:e.reduce((t,n)=>(...a)=>t(n(...a)))}function P8(...e){return t=>(n,a)=>{const o=t(n,a);let u=()=>{throw new Error(Lt(15))};const c={getState:o.getState,dispatch:(d,...h)=>u(d,...h)},f=e.map(d=>d(c));return u=Bc(...f)(o.dispatch),{...o,dispatch:u}}}function EO(e){return Rv(e)&&"type"in e&&typeof e.type=="string"}var AO=Symbol.for("immer-nothing"),pS=Symbol.for("immer-draftable"),An=Symbol.for("immer-state");function nr(e,...t){throw new Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)}var jo=Object.getPrototypeOf;function yi(e){return!!e&&!!e[An]}function Qr(e){return e?OO(e)||Array.isArray(e)||!!e[pS]||!!e.constructor?.[pS]||Su(e)||kf(e):!1}var N8=Object.prototype.constructor.toString();function OO(e){if(!e||typeof e!="object")return!1;const t=jo(e);if(t===null)return!0;const n=Object.hasOwnProperty.call(t,"constructor")&&t.constructor;return n===Object?!0:typeof n=="function"&&Function.toString.call(n)===N8}function Uc(e,t){Mf(e)===0?Reflect.ownKeys(e).forEach(n=>{t(n,e[n],e)}):e.forEach((n,a)=>t(a,n,e))}function Mf(e){const t=e[An];return t?t.type_:Array.isArray(e)?1:Su(e)?2:kf(e)?3:0}function ym(e,t){return Mf(e)===2?e.has(t):Object.prototype.hasOwnProperty.call(e,t)}function TO(e,t,n){const a=Mf(e);a===2?e.set(t,n):a===3?e.add(n):e[t]=n}function R8(e,t){return e===t?e!==0||1/e===1/t:e!==e&&t!==t}function Su(e){return e instanceof Map}function kf(e){return e instanceof Set}function si(e){return e.copy_||e.base_}function bm(e,t){if(Su(e))return new Map(e);if(kf(e))return new Set(e);if(Array.isArray(e))return Array.prototype.slice.call(e);const n=OO(e);if(t===!0||t==="class_only"&&!n){const a=Object.getOwnPropertyDescriptors(e);delete a[An];let o=Reflect.ownKeys(a);for(let u=0;u<o.length;u++){const c=o[u],f=a[c];f.writable===!1&&(f.writable=!0,f.configurable=!0),(f.get||f.set)&&(a[c]={configurable:!0,writable:!0,enumerable:f.enumerable,value:e[c]})}return Object.create(jo(e),a)}else{const a=jo(e);if(a!==null&&n)return{...e};const o=Object.create(a);return Object.assign(o,e)}}function $v(e,t=!1){return _f(e)||yi(e)||!Qr(e)||(Mf(e)>1&&Object.defineProperties(e,{set:{value:ic},add:{value:ic},clear:{value:ic},delete:{value:ic}}),Object.freeze(e),t&&Object.values(e).forEach(n=>$v(n,!0))),e}function ic(){nr(2)}function _f(e){return Object.isFrozen(e)}var $8={};function bi(e){const t=$8[e];return t||nr(0,e),t}var cu;function jO(){return cu}function L8(e,t){return{drafts_:[],parent_:e,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0}}function gS(e,t){t&&(bi("Patches"),e.patches_=[],e.inversePatches_=[],e.patchListener_=t)}function xm(e){wm(e),e.drafts_.forEach(B8),e.drafts_=null}function wm(e){e===cu&&(cu=e.parent_)}function mS(e){return cu=L8(cu,e)}function B8(e){const t=e[An];t.type_===0||t.type_===1?t.revoke_():t.revoked_=!0}function vS(e,t){t.unfinalizedDrafts_=t.drafts_.length;const n=t.drafts_[0];return e!==void 0&&e!==n?(n[An].modified_&&(xm(t),nr(4)),Qr(e)&&(e=Ic(t,e),t.parent_||qc(t,e)),t.patches_&&bi("Patches").generateReplacementPatches_(n[An].base_,e,t.patches_,t.inversePatches_)):e=Ic(t,n,[]),xm(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),e!==AO?e:void 0}function Ic(e,t,n){if(_f(t))return t;const a=t[An];if(!a)return Uc(t,(o,u)=>yS(e,a,t,o,u,n)),t;if(a.scope_!==e)return t;if(!a.modified_)return qc(e,a.base_,!0),a.base_;if(!a.finalized_){a.finalized_=!0,a.scope_.unfinalizedDrafts_--;const o=a.copy_;let u=o,c=!1;a.type_===3&&(u=new Set(o),o.clear(),c=!0),Uc(u,(f,d)=>yS(e,a,o,f,d,n,c)),qc(e,o,!1),n&&e.patches_&&bi("Patches").generatePatches_(a,n,e.patches_,e.inversePatches_)}return a.copy_}function yS(e,t,n,a,o,u,c){if(yi(o)){const f=u&&t&&t.type_!==3&&!ym(t.assigned_,a)?u.concat(a):void 0,d=Ic(e,o,f);if(TO(n,a,d),yi(d))e.canAutoFreeze_=!1;else return}else c&&n.add(o);if(Qr(o)&&!_f(o)){if(!e.immer_.autoFreeze_&&e.unfinalizedDrafts_<1)return;Ic(e,o),(!t||!t.scope_.parent_)&&typeof a!="symbol"&&(Su(n)?n.has(a):Object.prototype.propertyIsEnumerable.call(n,a))&&qc(e,o)}}function qc(e,t,n=!1){!e.parent_&&e.immer_.autoFreeze_&&e.canAutoFreeze_&&$v(t,n)}function U8(e,t){const n=Array.isArray(e),a={type_:n?1:0,scope_:t?t.scope_:jO(),modified_:!1,finalized_:!1,assigned_:{},parent_:t,base_:e,draft_:null,copy_:null,revoke_:null,isManual_:!1};let o=a,u=Lv;n&&(o=[a],u=fu);const{revoke:c,proxy:f}=Proxy.revocable(o,u);return a.draft_=f,a.revoke_=c,f}var Lv={get(e,t){if(t===An)return e;const n=si(e);if(!ym(n,t))return I8(e,n,t);const a=n[t];return e.finalized_||!Qr(a)?a:a===Og(e.base_,t)?(Tg(e),e.copy_[t]=Em(a,e)):a},has(e,t){return t in si(e)},ownKeys(e){return Reflect.ownKeys(si(e))},set(e,t,n){const a=CO(si(e),t);if(a?.set)return a.set.call(e.draft_,n),!0;if(!e.modified_){const o=Og(si(e),t),u=o?.[An];if(u&&u.base_===n)return e.copy_[t]=n,e.assigned_[t]=!1,!0;if(R8(n,o)&&(n!==void 0||ym(e.base_,t)))return!0;Tg(e),Sm(e)}return e.copy_[t]===n&&(n!==void 0||t in e.copy_)||Number.isNaN(n)&&Number.isNaN(e.copy_[t])||(e.copy_[t]=n,e.assigned_[t]=!0),!0},deleteProperty(e,t){return Og(e.base_,t)!==void 0||t in e.base_?(e.assigned_[t]=!1,Tg(e),Sm(e)):delete e.assigned_[t],e.copy_&&delete e.copy_[t],!0},getOwnPropertyDescriptor(e,t){const n=si(e),a=Reflect.getOwnPropertyDescriptor(n,t);return a&&{writable:!0,configurable:e.type_!==1||t!=="length",enumerable:a.enumerable,value:n[t]}},defineProperty(){nr(11)},getPrototypeOf(e){return jo(e.base_)},setPrototypeOf(){nr(12)}},fu={};Uc(Lv,(e,t)=>{fu[e]=function(){return arguments[0]=arguments[0][0],t.apply(this,arguments)}});fu.deleteProperty=function(e,t){return fu.set.call(this,e,t,void 0)};fu.set=function(e,t,n){return Lv.set.call(this,e[0],t,n,e[0])};function Og(e,t){const n=e[An];return(n?si(n):e)[t]}function I8(e,t,n){const a=CO(t,n);return a?"value"in a?a.value:a.get?.call(e.draft_):void 0}function CO(e,t){if(!(t in e))return;let n=jo(e);for(;n;){const a=Object.getOwnPropertyDescriptor(n,t);if(a)return a;n=jo(n)}}function Sm(e){e.modified_||(e.modified_=!0,e.parent_&&Sm(e.parent_))}function Tg(e){e.copy_||(e.copy_=bm(e.base_,e.scope_.immer_.useStrictShallowCopy_))}var q8=class{constructor(e){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.produce=(t,n,a)=>{if(typeof t=="function"&&typeof n!="function"){const u=n;n=t;const c=this;return function(d=u,...h){return c.produce(d,p=>n.call(this,p,...h))}}typeof n!="function"&&nr(6),a!==void 0&&typeof a!="function"&&nr(7);let o;if(Qr(t)){const u=mS(this),c=Em(t,void 0);let f=!0;try{o=n(c),f=!1}finally{f?xm(u):wm(u)}return gS(u,a),vS(o,u)}else if(!t||typeof t!="object"){if(o=n(t),o===void 0&&(o=t),o===AO&&(o=void 0),this.autoFreeze_&&$v(o,!0),a){const u=[],c=[];bi("Patches").generateReplacementPatches_(t,o,u,c),a(u,c)}return o}else nr(1,t)},this.produceWithPatches=(t,n)=>{if(typeof t=="function")return(c,...f)=>this.produceWithPatches(c,d=>t(d,...f));let a,o;return[this.produce(t,n,(c,f)=>{a=c,o=f}),a,o]},typeof e?.autoFreeze=="boolean"&&this.setAutoFreeze(e.autoFreeze),typeof e?.useStrictShallowCopy=="boolean"&&this.setUseStrictShallowCopy(e.useStrictShallowCopy)}createDraft(e){Qr(e)||nr(8),yi(e)&&(e=Xr(e));const t=mS(this),n=Em(e,void 0);return n[An].isManual_=!0,wm(t),n}finishDraft(e,t){const n=e&&e[An];(!n||!n.isManual_)&&nr(9);const{scope_:a}=n;return gS(a,t),vS(void 0,a)}setAutoFreeze(e){this.autoFreeze_=e}setUseStrictShallowCopy(e){this.useStrictShallowCopy_=e}applyPatches(e,t){let n;for(n=t.length-1;n>=0;n--){const o=t[n];if(o.path.length===0&&o.op==="replace"){e=o.value;break}}n>-1&&(t=t.slice(n+1));const a=bi("Patches").applyPatches_;return yi(e)?a(e,t):this.produce(e,o=>a(o,t))}};function Em(e,t){const n=Su(e)?bi("MapSet").proxyMap_(e,t):kf(e)?bi("MapSet").proxySet_(e,t):U8(e,t);return(t?t.scope_:jO()).drafts_.push(n),n}function Xr(e){return yi(e)||nr(10,e),MO(e)}function MO(e){if(!Qr(e)||_f(e))return e;const t=e[An];let n;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,n=bm(e,t.scope_.immer_.useStrictShallowCopy_)}else n=bm(e,!0);return Uc(n,(a,o)=>{TO(n,a,MO(o))}),t&&(t.finalized_=!1),n}var H8=new q8,kO=H8.produce;function _O(e){return({dispatch:n,getState:a})=>o=>u=>typeof u=="function"?u(n,a,e):o(u)}var Y8=_O(),G8=_O,K8=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?Bc:Bc.apply(null,arguments)};function Hn(e,t){function n(...a){if(t){let o=t(...a);if(!o)throw new Error(En(0));return{type:e,payload:o.payload,..."meta"in o&&{meta:o.meta},..."error"in o&&{error:o.error}}}return{type:e,payload:a[0]}}return n.toString=()=>`${e}`,n.type=e,n.match=a=>EO(a)&&a.type===e,n}var DO=class ru extends Array{constructor(...t){super(...t),Object.setPrototypeOf(this,ru.prototype)}static get[Symbol.species](){return ru}concat(...t){return super.concat.apply(this,t)}prepend(...t){return t.length===1&&Array.isArray(t[0])?new ru(...t[0].concat(this)):new ru(...t.concat(this))}};function bS(e){return Qr(e)?kO(e,()=>{}):e}function oc(e,t,n){return e.has(t)?e.get(t):e.set(t,n(t)).get(t)}function X8(e){return typeof e=="boolean"}var V8=()=>function(t){const{thunk:n=!0,immutableCheck:a=!0,serializableCheck:o=!0,actionCreatorCheck:u=!0}=t??{};let c=new DO;return n&&(X8(n)?c.push(Y8):c.push(G8(n.extraArgument))),c},zO="RTK_autoBatch",Qt=()=>e=>({payload:e,meta:{[zO]:!0}}),xS=e=>t=>{setTimeout(t,e)},PO=(e={type:"raf"})=>t=>(...n)=>{const a=t(...n);let o=!0,u=!1,c=!1;const f=new Set,d=e.type==="tick"?queueMicrotask:e.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:xS(10):e.type==="callback"?e.queueNotification:xS(e.timeout),h=()=>{c=!1,u&&(u=!1,f.forEach(p=>p()))};return Object.assign({},a,{subscribe(p){const m=()=>o&&p(),y=a.subscribe(m);return f.add(p),()=>{y(),f.delete(p)}},dispatch(p){try{return o=!p?.meta?.[zO],u=!o,u&&(c||(c=!0,d(h))),a.dispatch(p)}finally{o=!0}}})},F8=e=>function(n){const{autoBatch:a=!0}=n??{};let o=new DO(e);return a&&o.push(PO(typeof a=="object"?a:void 0)),o};function Z8(e){const t=V8(),{reducer:n=void 0,middleware:a,devTools:o=!0,preloadedState:u=void 0,enhancers:c=void 0}=e||{};let f;if(typeof n=="function")f=n;else if(Rv(n))f=SO(n);else throw new Error(En(1));let d;typeof a=="function"?d=a(t):d=t();let h=Bc;o&&(h=K8({trace:!1,...typeof o=="object"&&o}));const p=P8(...d),m=F8(p);let y=typeof c=="function"?c(m):m();const b=h(...y);return wO(f,u,b)}function NO(e){const t={},n=[];let a;const o={addCase(u,c){const f=typeof u=="string"?u:u.type;if(!f)throw new Error(En(28));if(f in t)throw new Error(En(29));return t[f]=c,o},addAsyncThunk(u,c){return c.pending&&(t[u.pending.type]=c.pending),c.rejected&&(t[u.rejected.type]=c.rejected),c.fulfilled&&(t[u.fulfilled.type]=c.fulfilled),c.settled&&n.push({matcher:u.settled,reducer:c.settled}),o},addMatcher(u,c){return n.push({matcher:u,reducer:c}),o},addDefaultCase(u){return a=u,o}};return e(o),[t,n,a]}function Q8(e){return typeof e=="function"}function W8(e,t){let[n,a,o]=NO(t),u;if(Q8(e))u=()=>bS(e());else{const f=bS(e);u=()=>f}function c(f=u(),d){let h=[n[d.type],...a.filter(({matcher:p})=>p(d)).map(({reducer:p})=>p)];return h.filter(p=>!!p).length===0&&(h=[o]),h.reduce((p,m)=>{if(m)if(yi(p)){const b=m(p,d);return b===void 0?p:b}else{if(Qr(p))return kO(p,y=>m(y,d));{const y=m(p,d);if(y===void 0){if(p===null)return p;throw Error("A case reducer on a non-draftable value must not return undefined")}return y}}return p},f)}return c.getInitialState=u,c}var J8="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",eP=(e=21)=>{let t="",n=e;for(;n--;)t+=J8[Math.random()*64|0];return t},tP=Symbol.for("rtk-slice-createasyncthunk");function nP(e,t){return`${e}/${t}`}function rP({creators:e}={}){const t=e?.asyncThunk?.[tP];return function(a){const{name:o,reducerPath:u=o}=a;if(!o)throw new Error(En(11));const c=(typeof a.reducers=="function"?a.reducers(iP()):a.reducers)||{},f=Object.keys(c),d={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},h={addCase(k,N){const D=typeof k=="string"?k:k.type;if(!D)throw new Error(En(12));if(D in d.sliceCaseReducersByType)throw new Error(En(13));return d.sliceCaseReducersByType[D]=N,h},addMatcher(k,N){return d.sliceMatchers.push({matcher:k,reducer:N}),h},exposeAction(k,N){return d.actionCreators[k]=N,h},exposeCaseReducer(k,N){return d.sliceCaseReducersByName[k]=N,h}};f.forEach(k=>{const N=c[k],D={reducerName:k,type:nP(o,k),createNotation:typeof a.reducers=="function"};lP(N)?sP(D,N,h,t):oP(D,N,h)});function p(){const[k={},N=[],D=void 0]=typeof a.extraReducers=="function"?NO(a.extraReducers):[a.extraReducers],L={...k,...d.sliceCaseReducersByType};return W8(a.initialState,Y=>{for(let F in L)Y.addCase(F,L[F]);for(let F of d.sliceMatchers)Y.addMatcher(F.matcher,F.reducer);for(let F of N)Y.addMatcher(F.matcher,F.reducer);D&&Y.addDefaultCase(D)})}const m=k=>k,y=new Map,b=new WeakMap;let A;function E(k,N){return A||(A=p()),A(k,N)}function w(){return A||(A=p()),A.getInitialState()}function j(k,N=!1){function D(Y){let F=Y[k];return typeof F>"u"&&N&&(F=oc(b,D,w)),F}function L(Y=m){const F=oc(y,N,()=>new WeakMap);return oc(F,Y,()=>{const W={};for(const[le,te]of Object.entries(a.selectors??{}))W[le]=aP(te,Y,()=>oc(b,Y,w),N);return W})}return{reducerPath:k,getSelectors:L,get selectors(){return L(D)},selectSlice:D}}const M={name:o,reducer:E,actions:d.actionCreators,caseReducers:d.sliceCaseReducersByName,getInitialState:w,...j(u),injectInto(k,{reducerPath:N,...D}={}){const L=N??u;return k.inject({reducerPath:L,reducer:E},D),{...M,...j(L,!0)}}};return M}}function aP(e,t,n,a){function o(u,...c){let f=t(u);return typeof f>"u"&&a&&(f=n()),e(f,...c)}return o.unwrapped=e,o}var On=rP();function iP(){function e(t,n){return{_reducerDefinitionType:"asyncThunk",payloadCreator:t,...n}}return e.withTypes=()=>e,{reducer(t){return Object.assign({[t.name](...n){return t(...n)}}[t.name],{_reducerDefinitionType:"reducer"})},preparedReducer(t,n){return{_reducerDefinitionType:"reducerWithPrepare",prepare:t,reducer:n}},asyncThunk:e}}function oP({type:e,reducerName:t,createNotation:n},a,o){let u,c;if("reducer"in a){if(n&&!uP(a))throw new Error(En(17));u=a.reducer,c=a.prepare}else u=a;o.addCase(e,u).exposeCaseReducer(t,u).exposeAction(t,c?Hn(e,c):Hn(e))}function lP(e){return e._reducerDefinitionType==="asyncThunk"}function uP(e){return e._reducerDefinitionType==="reducerWithPrepare"}function sP({type:e,reducerName:t},n,a,o){if(!o)throw new Error(En(18));const{payloadCreator:u,fulfilled:c,pending:f,rejected:d,settled:h,options:p}=n,m=o(e,u,p);a.exposeAction(t,m),c&&a.addCase(m.fulfilled,c),f&&a.addCase(m.pending,f),d&&a.addCase(m.rejected,d),h&&a.addMatcher(m.settled,h),a.exposeCaseReducer(t,{fulfilled:c||lc,pending:f||lc,rejected:d||lc,settled:h||lc})}function lc(){}var cP="task",RO="listener",$O="completed",Bv="cancelled",fP=`task-${Bv}`,dP=`task-${$O}`,Am=`${RO}-${Bv}`,hP=`${RO}-${$O}`,Df=class{constructor(e){ln(this,"name","TaskAbortError");ln(this,"message");this.code=e,this.message=`${cP} ${Bv} (reason: ${e})`}},Uv=(e,t)=>{if(typeof e!="function")throw new TypeError(En(32))},Hc=()=>{},LO=(e,t=Hc)=>(e.catch(t),e),BO=(e,t)=>(e.addEventListener("abort",t,{once:!0}),()=>e.removeEventListener("abort",t)),pi=(e,t)=>{const n=e.signal;n.aborted||("reason"in n||Object.defineProperty(n,"reason",{enumerable:!0,value:t,configurable:!0,writable:!0}),e.abort(t))},gi=e=>{if(e.aborted){const{reason:t}=e;throw new Df(t)}};function UO(e,t){let n=Hc;return new Promise((a,o)=>{const u=()=>o(new Df(e.reason));if(e.aborted){u();return}n=BO(e,u),t.finally(()=>n()).then(a,o)}).finally(()=>{n=Hc})}var pP=async(e,t)=>{try{return await Promise.resolve(),{status:"ok",value:await e()}}catch(n){return{status:n instanceof Df?"cancelled":"rejected",error:n}}finally{t?.()}},Yc=e=>t=>LO(UO(e,t).then(n=>(gi(e),n))),IO=e=>{const t=Yc(e);return n=>t(new Promise(a=>setTimeout(a,n)))},{assign:So}=Object,wS={},Iv="listenerMiddleware",gP=(e,t)=>{const n=a=>BO(e,()=>pi(a,e.reason));return(a,o)=>{Uv(a);const u=new AbortController;n(u);const c=pP(async()=>{gi(e),gi(u.signal);const f=await a({pause:Yc(u.signal),delay:IO(u.signal),signal:u.signal});return gi(u.signal),f},()=>pi(u,dP));return o?.autoJoin&&t.push(c.catch(Hc)),{result:Yc(e)(c),cancel(){pi(u,fP)}}}},mP=(e,t)=>{const n=async(a,o)=>{gi(t);let u=()=>{};const f=[new Promise((d,h)=>{let p=e({predicate:a,effect:(m,y)=>{y.unsubscribe(),d([m,y.getState(),y.getOriginalState()])}});u=()=>{p(),h()}})];o!=null&&f.push(new Promise(d=>setTimeout(d,o,null)));try{const d=await UO(t,Promise.race(f));return gi(t),d}finally{u()}};return(a,o)=>LO(n(a,o))},qO=e=>{let{type:t,actionCreator:n,matcher:a,predicate:o,effect:u}=e;if(t)o=Hn(t).match;else if(n)t=n.type,o=n.match;else if(a)o=a;else if(!o)throw new Error(En(21));return Uv(u),{predicate:o,type:t,effect:u}},HO=So(e=>{const{type:t,predicate:n,effect:a}=qO(e);return{id:eP(),effect:a,type:t,predicate:n,pending:new Set,unsubscribe:()=>{throw new Error(En(22))}}},{withTypes:()=>HO}),SS=(e,t)=>{const{type:n,effect:a,predicate:o}=qO(t);return Array.from(e.values()).find(u=>(typeof n=="string"?u.type===n:u.predicate===o)&&u.effect===a)},Om=e=>{e.pending.forEach(t=>{pi(t,Am)})},vP=(e,t)=>()=>{for(const n of t.keys())Om(n);e.clear()},ES=(e,t,n)=>{try{e(t,n)}catch(a){setTimeout(()=>{throw a},0)}},YO=So(Hn(`${Iv}/add`),{withTypes:()=>YO}),yP=Hn(`${Iv}/removeAll`),GO=So(Hn(`${Iv}/remove`),{withTypes:()=>GO}),bP=(...e)=>{},Eu=(e={})=>{const t=new Map,n=new Map,a=b=>{const A=n.get(b)??0;n.set(b,A+1)},o=b=>{const A=n.get(b)??1;A===1?n.delete(b):n.set(b,A-1)},{extra:u,onError:c=bP}=e;Uv(c);const f=b=>(b.unsubscribe=()=>t.delete(b.id),t.set(b.id,b),A=>{b.unsubscribe(),A?.cancelActive&&Om(b)}),d=b=>{const A=SS(t,b)??HO(b);return f(A)};So(d,{withTypes:()=>d});const h=b=>{const A=SS(t,b);return A&&(A.unsubscribe(),b.cancelActive&&Om(A)),!!A};So(h,{withTypes:()=>h});const p=async(b,A,E,w)=>{const j=new AbortController,M=mP(d,j.signal),k=[];try{b.pending.add(j),a(b),await Promise.resolve(b.effect(A,So({},E,{getOriginalState:w,condition:(N,D)=>M(N,D).then(Boolean),take:M,delay:IO(j.signal),pause:Yc(j.signal),extra:u,signal:j.signal,fork:gP(j.signal,k),unsubscribe:b.unsubscribe,subscribe:()=>{t.set(b.id,b)},cancelActiveListeners:()=>{b.pending.forEach((N,D,L)=>{N!==j&&(pi(N,Am),L.delete(N))})},cancel:()=>{pi(j,Am),b.pending.delete(j)},throwIfCancelled:()=>{gi(j.signal)}})))}catch(N){N instanceof Df||ES(c,N,{raisedBy:"effect"})}finally{await Promise.all(k),pi(j,hP),o(b),b.pending.delete(j)}},m=vP(t,n);return{middleware:b=>A=>E=>{if(!EO(E))return A(E);if(YO.match(E))return d(E.payload);if(yP.match(E)){m();return}if(GO.match(E))return h(E.payload);let w=b.getState();const j=()=>{if(w===wS)throw new Error(En(23));return w};let M;try{if(M=A(E),t.size>0){const k=b.getState(),N=Array.from(t.values());for(const D of N){let L=!1;try{L=D.predicate(E,k,w)}catch(Y){L=!1,ES(c,Y,{raisedBy:"predicate"})}L&&p(D,E,b,j)}}}finally{w=wS}return M},startListening:d,stopListening:h,clearListeners:m}};function En(e){return`Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var xP={layoutType:"horizontal",width:0,height:0,margin:{top:5,right:5,bottom:5,left:5},scale:1},KO=On({name:"chartLayout",initialState:xP,reducers:{setLayout(e,t){e.layoutType=t.payload},setChartSize(e,t){e.width=t.payload.width,e.height=t.payload.height},setMargin(e,t){var n,a,o,u;e.margin.top=(n=t.payload.top)!==null&&n!==void 0?n:0,e.margin.right=(a=t.payload.right)!==null&&a!==void 0?a:0,e.margin.bottom=(o=t.payload.bottom)!==null&&o!==void 0?o:0,e.margin.left=(u=t.payload.left)!==null&&u!==void 0?u:0},setScale(e,t){e.scale=t.payload}}}),{setMargin:wP,setLayout:SP,setChartSize:EP,setScale:AP}=KO.actions,OP=KO.reducer;function AS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function OS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?AS(Object(n),!0).forEach(function(a){TP(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):AS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function TP(e,t,n){return(t=jP(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function jP(e){var t=CP(e,"string");return typeof t=="symbol"?t:t+""}function CP(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Gc=Math.PI/180,MP=e=>e*180/Math.PI,Ut=(e,t,n,a)=>({x:e+Math.cos(-Gc*a)*n,y:t+Math.sin(-Gc*a)*n}),kP=function(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{top:0,right:0,bottom:0,left:0};return Math.min(Math.abs(t-(a.left||0)-(a.right||0)),Math.abs(n-(a.top||0)-(a.bottom||0)))/2},_P=(e,t)=>{var{x:n,y:a}=e,{x:o,y:u}=t;return Math.sqrt((n-o)**2+(a-u)**2)},DP=(e,t)=>{var{x:n,y:a}=e,{cx:o,cy:u}=t,c=_P({x:n,y:a},{x:o,y:u});if(c<=0)return{radius:c,angle:0};var f=(n-o)/c,d=Math.acos(f);return a>u&&(d=2*Math.PI-d),{radius:c,angle:MP(d),angleInRadian:d}},zP=e=>{var{startAngle:t,endAngle:n}=e,a=Math.floor(t/360),o=Math.floor(n/360),u=Math.min(a,o);return{startAngle:t-u*360,endAngle:n-u*360}},PP=(e,t)=>{var{startAngle:n,endAngle:a}=t,o=Math.floor(n/360),u=Math.floor(a/360),c=Math.min(o,u);return e+c*360},NP=(e,t)=>{var{x:n,y:a}=e,{radius:o,angle:u}=DP({x:n,y:a},t),{innerRadius:c,outerRadius:f}=t;if(o<c||o>f||o===0)return null;var{startAngle:d,endAngle:h}=zP(t),p=u,m;if(d<=h){for(;p>h;)p-=360;for(;p<d;)p+=360;m=p>=d&&p<=h}else{for(;p>d;)p-=360;for(;p<h;)p+=360;m=p>=h&&p<=d}return m?OS(OS({},t),{},{radius:o,angle:PP(p,t)}):null};function XO(e,t,n){return Array.isArray(e)&&e&&t+n!==0?e.slice(t,n+1):e}function TS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Bn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?TS(Object(n),!0).forEach(function(a){RP(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):TS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function RP(e,t,n){return(t=$P(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function $P(e){var t=LP(e,"string");return typeof t=="symbol"?t:t+""}function LP(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Jt(e,t,n){return Dt(e)||Dt(t)?n:xr(t)?jf(e,t,n):typeof t=="function"?t(e):n}var BP=(e,t,n,a,o)=>{var u,c=-1,f=(u=t?.length)!==null&&u!==void 0?u:0;if(f<=1||e==null)return 0;if(a==="angleAxis"&&o!=null&&Math.abs(Math.abs(o[1]-o[0])-360)<=1e-6)for(var d=0;d<f;d++){var h=d>0?n[d-1].coordinate:n[f-1].coordinate,p=n[d].coordinate,m=d>=f-1?n[0].coordinate:n[d+1].coordinate,y=void 0;if(Un(p-h)!==Un(m-p)){var b=[];if(Un(m-p)===Un(o[1]-o[0])){y=m;var A=p+o[1]-o[0];b[0]=Math.min(A,(A+h)/2),b[1]=Math.max(A,(A+h)/2)}else{y=h;var E=m+o[1]-o[0];b[0]=Math.min(p,(E+p)/2),b[1]=Math.max(p,(E+p)/2)}var w=[Math.min(p,(y+p)/2),Math.max(p,(y+p)/2)];if(e>w[0]&&e<=w[1]||e>=b[0]&&e<=b[1]){({index:c}=n[d]);break}}else{var j=Math.min(h,m),M=Math.max(h,m);if(e>(j+p)/2&&e<=(M+p)/2){({index:c}=n[d]);break}}}else if(t){for(var k=0;k<f;k++)if(k===0&&e<=(t[k].coordinate+t[k+1].coordinate)/2||k>0&&k<f-1&&e>(t[k].coordinate+t[k-1].coordinate)/2&&e<=(t[k].coordinate+t[k+1].coordinate)/2||k===f-1&&e>(t[k].coordinate+t[k-1].coordinate)/2){({index:c}=t[k]);break}}return c},UP=(e,t,n)=>{if(t&&n){var{width:a,height:o}=n,{align:u,verticalAlign:c,layout:f}=t;if((f==="vertical"||f==="horizontal"&&c==="middle")&&u!=="center"&&we(e[u]))return Bn(Bn({},e),{},{[u]:e[u]+(a||0)});if((f==="horizontal"||f==="vertical"&&u==="center")&&c!=="middle"&&we(e[c]))return Bn(Bn({},e),{},{[c]:e[c]+(o||0)})}return e},Ia=(e,t)=>e==="horizontal"&&t==="xAxis"||e==="vertical"&&t==="yAxis"||e==="centric"&&t==="angleAxis"||e==="radial"&&t==="radiusAxis",VO=(e,t,n,a)=>{if(a)return e.map(f=>f.coordinate);var o,u,c=e.map(f=>(f.coordinate===t&&(o=!0),f.coordinate===n&&(u=!0),f.coordinate));return o||c.push(t),u||c.push(n),c},FO=(e,t,n)=>{if(!e)return null;var{duplicateDomain:a,type:o,range:u,scale:c,realScaleType:f,isCategorical:d,categoricalDomain:h,tickCount:p,ticks:m,niceTicks:y,axisType:b}=e;if(!c)return null;var A=f==="scaleBand"&&c.bandwidth?c.bandwidth()/2:2,E=o==="category"&&c.bandwidth?c.bandwidth()/A:0;if(E=b==="angleAxis"&&u&&u.length>=2?Un(u[0]-u[1])*2*E:E,m||y){var w=(m||y||[]).map((j,M)=>{var k=a?a.indexOf(j):j;return{coordinate:c(k)+E,value:j,offset:E,index:M}});return w.filter(j=>!ir(j.coordinate))}return d&&h?h.map((j,M)=>({coordinate:c(j)+E,value:j,index:M,offset:E})):c.ticks&&p!=null?c.ticks(p).map((j,M)=>({coordinate:c(j)+E,value:j,offset:E,index:M})):c.domain().map((j,M)=>({coordinate:c(j)+E,value:a?a[j]:j,index:M,offset:E}))},jS=1e-4,IP=e=>{var t=e.domain();if(!(!t||t.length<=2)){var n=t.length,a=e.range(),o=Math.min(a[0],a[1])-jS,u=Math.max(a[0],a[1])+jS,c=e(t[0]),f=e(t[n-1]);(c<o||c>u||f<o||f>u)&&e.domain([t[0],t[n-1]])}},qP=e=>{var t=e.length;if(!(t<=0))for(var n=0,a=e[0].length;n<a;++n)for(var o=0,u=0,c=0;c<t;++c){var f=ir(e[c][n][1])?e[c][n][0]:e[c][n][1];f>=0?(e[c][n][0]=o,e[c][n][1]=o+f,o=e[c][n][1]):(e[c][n][0]=u,e[c][n][1]=u+f,u=e[c][n][1])}},HP=e=>{var t=e.length;if(!(t<=0))for(var n=0,a=e[0].length;n<a;++n)for(var o=0,u=0;u<t;++u){var c=ir(e[u][n][1])?e[u][n][0]:e[u][n][1];c>=0?(e[u][n][0]=o,e[u][n][1]=o+c,o=e[u][n][1]):(e[u][n][0]=0,e[u][n][1]=0)}},YP={sign:qP,expand:jz,none:To,silhouette:Cz,wiggle:Mz,positive:HP},GP=(e,t,n)=>{var a=YP[n],o=Tz().keys(t).value((u,c)=>+Jt(u,c,0)).order(vm).offset(a);return o(e)};function CS(e){var{axis:t,ticks:n,bandSize:a,entry:o,index:u,dataKey:c}=e;if(t.type==="category"){if(!t.allowDuplicatedCategory&&t.dataKey&&!Dt(o[t.dataKey])){var f=uO(n,"value",o[t.dataKey]);if(f)return f.coordinate+a/2}return n[u]?n[u].coordinate+a/2:null}var d=Jt(o,Dt(c)?t.dataKey:c);return Dt(d)?null:t.scale(d)}var KP=e=>{var t=e.flat(2).filter(we);return[Math.min(...t),Math.max(...t)]},XP=e=>[e[0]===1/0?0:e[0],e[1]===-1/0?0:e[1]],VP=(e,t,n)=>{if(e!=null)return XP(Object.keys(e).reduce((a,o)=>{var u=e[o],{stackedData:c}=u,f=c.reduce((d,h)=>{var p=XO(h,t,n),m=KP(p);return[Math.min(d[0],m[0]),Math.max(d[1],m[1])]},[1/0,-1/0]);return[Math.min(f[0],a[0]),Math.max(f[1],a[1])]},[1/0,-1/0]))},MS=/^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,kS=/^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,Tm=(e,t,n)=>{if(e&&e.scale&&e.scale.bandwidth){var a=e.scale.bandwidth();if(!n||a>0)return a}if(e&&t&&t.length>=2){for(var o=Cf(t,p=>p.coordinate),u=1/0,c=1,f=o.length;c<f;c++){var d=o[c],h=o[c-1];u=Math.min((d.coordinate||0)-(h.coordinate||0),u)}return u===1/0?0:u}return n?void 0:0};function _S(e){var{tooltipEntrySettings:t,dataKey:n,payload:a,value:o,name:u}=e;return Bn(Bn({},t),{},{dataKey:n,payload:a,value:o,name:u})}function ZO(e,t){if(e)return String(e);if(typeof t=="string")return t}function FP(e,t,n,a,o){if(n==="horizontal"||n==="vertical"){var u=e>=o.left&&e<=o.left+o.width&&t>=o.top&&t<=o.top+o.height;return u?{x:e,y:t}:null}return a?NP({x:e,y:t},a):null}var ZP=(e,t,n,a)=>{var o=t.find(h=>h&&h.index===n);if(o){if(e==="horizontal")return{x:o.coordinate,y:a.y};if(e==="vertical")return{x:a.x,y:o.coordinate};if(e==="centric"){var u=o.coordinate,{radius:c}=a;return Bn(Bn(Bn({},a),Ut(a.cx,a.cy,c,u)),{},{angle:u,radius:c})}var f=o.coordinate,{angle:d}=a;return Bn(Bn(Bn({},a),Ut(a.cx,a.cy,f,d)),{},{angle:d,radius:f})}return{x:0,y:0}},QP=(e,t)=>t==="horizontal"?e.x:t==="vertical"?e.y:t==="centric"?e.angle:e.radius,na=e=>e.layout.width,ra=e=>e.layout.height,WP=e=>e.layout.scale,QO=e=>e.layout.margin,zf=G(e=>e.cartesianAxis.xAxis,e=>Object.values(e)),Pf=G(e=>e.cartesianAxis.yAxis,e=>Object.values(e)),JP="data-recharts-item-index",eN="data-recharts-item-data-key",Au=60;function DS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function uc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?DS(Object(n),!0).forEach(function(a){tN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):DS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function tN(e,t,n){return(t=nN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function nN(e){var t=rN(e,"string");return typeof t=="symbol"?t:t+""}function rN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var aN=e=>e.brush.height;function iN(e){var t=Pf(e);return t.reduce((n,a)=>{if(a.orientation==="left"&&!a.mirror&&!a.hide){var o=typeof a.width=="number"?a.width:Au;return n+o}return n},0)}function oN(e){var t=Pf(e);return t.reduce((n,a)=>{if(a.orientation==="right"&&!a.mirror&&!a.hide){var o=typeof a.width=="number"?a.width:Au;return n+o}return n},0)}function lN(e){var t=zf(e);return t.reduce((n,a)=>a.orientation==="top"&&!a.mirror&&!a.hide?n+a.height:n,0)}function uN(e){var t=zf(e);return t.reduce((n,a)=>a.orientation==="bottom"&&!a.mirror&&!a.hide?n+a.height:n,0)}var It=G([na,ra,QO,aN,iN,oN,lN,uN,xO,C8],(e,t,n,a,o,u,c,f,d,h)=>{var p={left:(n.left||0)+o,right:(n.right||0)+u},m={top:(n.top||0)+c,bottom:(n.bottom||0)+f},y=uc(uc({},m),p),b=y.bottom;y.bottom+=a,y=UP(y,d,h);var A=e-y.left-y.right,E=t-y.top-y.bottom;return uc(uc({brushBottom:b},y),{},{width:Math.max(A,0),height:Math.max(E,0)})}),sN=G(It,e=>({x:e.left,y:e.top,width:e.width,height:e.height})),WO=G(na,ra,(e,t)=>({x:0,y:0,width:e,height:t})),cN=x.createContext(null),Tn=()=>x.useContext(cN)!=null,Nf=e=>e.brush,Rf=G([Nf,It,QO],(e,t,n)=>({height:e.height,x:we(e.x)?e.x:t.left,y:we(e.y)?e.y:t.top+t.height+t.brushBottom-(n?.bottom||0),width:we(e.width)?e.width:t.width})),jg={},Cg={},Mg={},zS;function fN(){return zS||(zS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a,{signal:o,edges:u}={}){let c,f=null;const d=u!=null&&u.includes("leading"),h=u==null||u.includes("trailing"),p=()=>{f!==null&&(n.apply(c,f),c=void 0,f=null)},m=()=>{h&&p(),E()};let y=null;const b=()=>{y!=null&&clearTimeout(y),y=setTimeout(()=>{y=null,m()},a)},A=()=>{y!==null&&(clearTimeout(y),y=null)},E=()=>{A(),c=void 0,f=null},w=()=>{p()},j=function(...M){if(o?.aborted)return;c=this,f=M;const k=y==null;b(),d&&k&&p()};return j.schedule=b,j.cancel=E,j.flush=w,o?.addEventListener("abort",E,{once:!0}),j}e.debounce=t})(Mg)),Mg}var PS;function dN(){return PS||(PS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=fN();function n(a,o=0,u={}){typeof u!="object"&&(u={});const{leading:c=!1,trailing:f=!0,maxWait:d}=u,h=Array(2);c&&(h[0]="leading"),f&&(h[1]="trailing");let p,m=null;const y=t.debounce(function(...E){p=a.apply(this,E),m=null},o,{edges:h}),b=function(...E){return d!=null&&(m===null&&(m=Date.now()),Date.now()-m>=d)?(p=a.apply(this,E),m=Date.now(),y.cancel(),y.schedule(),p):(y.apply(this,E),p)},A=()=>(y.flush(),p);return b.cancel=y.cancel,b.flush=A,b}e.debounce=n})(Cg)),Cg}var NS;function hN(){return NS||(NS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=dN();function n(a,o=0,u={}){const{leading:c=!0,trailing:f=!0}=u;return t.debounce(a,o,{leading:c,maxWait:o,trailing:f})}e.throttle=n})(jg)),jg}var kg,RS;function pN(){return RS||(RS=1,kg=hN().throttle),kg}var gN=pN();const mN=Oi(gN);var Kc=function(t,n){for(var a=arguments.length,o=new Array(a>2?a-2:0),u=2;u<a;u++)o[u-2]=arguments[u]},JO=(e,t,n)=>{var{width:a="100%",height:o="100%",aspect:u,maxHeight:c}=n,f=Zr(a)?e:Number(a),d=Zr(o)?t:Number(o);return u&&u>0&&(f?d=f/u:d&&(f=d*u),c&&d>c&&(d=c)),{calculatedWidth:f,calculatedHeight:d}},vN={width:0,height:0,overflow:"visible"},yN={width:0,overflowX:"visible"},bN={height:0,overflowY:"visible"},xN={},wN=e=>{var{width:t,height:n}=e,a=Zr(t),o=Zr(n);return a&&o?vN:a?yN:o?bN:xN};function SN(e){var{width:t,height:n,aspect:a}=e,o=t,u=n;return o===void 0&&u===void 0?(o="100%",u="100%"):o===void 0?o=a&&a>0?void 0:"100%":u===void 0&&(u=a&&a>0?void 0:"100%"),{width:o,height:u}}function cn(e){return Number.isFinite(e)}function Co(e){return typeof e=="number"&&e>0&&Number.isFinite(e)}function jm(){return jm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},jm.apply(null,arguments)}function $S(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function LS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?$S(Object(n),!0).forEach(function(a){EN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):$S(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function EN(e,t,n){return(t=AN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function AN(e){var t=ON(e,"string");return typeof t=="symbol"?t:t+""}function ON(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var eT=x.createContext({width:-1,height:-1});function tT(e){var{children:t,width:n,height:a}=e,o=x.useMemo(()=>({width:n,height:a}),[n,a]);return n<=0||a<=0?null:x.createElement(eT.Provider,{value:o},t)}var qv=()=>x.useContext(eT),TN=x.forwardRef((e,t)=>{var{aspect:n,initialDimension:a={width:-1,height:-1},width:o,height:u,minWidth:c=0,minHeight:f,maxHeight:d,children:h,debounce:p=0,id:m,className:y,onResize:b,style:A={}}=e,E=x.useRef(null),w=x.useRef();w.current=b,x.useImperativeHandle(t,()=>E.current);var[j,M]=x.useState({containerWidth:a.width,containerHeight:a.height}),k=x.useCallback((F,W)=>{M(le=>{var te=Math.round(F),ae=Math.round(W);return le.containerWidth===te&&le.containerHeight===ae?le:{containerWidth:te,containerHeight:ae}})},[]);x.useEffect(()=>{var F=ae=>{var se,{width:ge,height:ve}=ae[0].contentRect;k(ge,ve),(se=w.current)===null||se===void 0||se.call(w,ge,ve)};p>0&&(F=mN(F,p,{trailing:!0,leading:!1}));var W=new ResizeObserver(F),{width:le,height:te}=E.current.getBoundingClientRect();return k(le,te),W.observe(E.current),()=>{W.disconnect()}},[k,p]);var{containerWidth:N,containerHeight:D}=j;Kc(!n||n>0,"The aspect(%s) must be greater than zero.",n);var{calculatedWidth:L,calculatedHeight:Y}=JO(N,D,{width:o,height:u,aspect:n,maxHeight:d});return Kc(L>0||Y>0,`The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`,L,Y,o,u,c,f,n),x.createElement("div",{id:m?"".concat(m):void 0,className:nt("recharts-responsive-container",y),style:LS(LS({},A),{},{width:o,height:u,minWidth:c,minHeight:f,maxHeight:d}),ref:E},x.createElement("div",{style:wN({width:o,height:u})},x.createElement(tT,{width:L,height:Y},h)))}),jN=x.forwardRef((e,t)=>{var n=qv();if(Co(n.width)&&Co(n.height))return e.children;var{width:a,height:o}=SN({width:e.width,height:e.height,aspect:e.aspect}),{calculatedWidth:u,calculatedHeight:c}=JO(void 0,void 0,{width:a,height:o,aspect:e.aspect,maxHeight:e.maxHeight});return we(u)&&we(c)?x.createElement(tT,{width:u,height:c},e.children):x.createElement(TN,jm({},e,{width:a,height:o,ref:t}))}),$f=()=>{var e,t=Tn(),n=me(sN),a=me(Rf),o=(e=me(Nf))===null||e===void 0?void 0:e.padding;return!t||!a||!o?n:{width:a.width-o.left-o.right,height:a.height-o.top-o.bottom,x:o.left,y:o.top}},CN={top:0,bottom:0,left:0,right:0,width:0,height:0,brushBottom:0},nT=()=>{var e;return(e=me(It))!==null&&e!==void 0?e:CN},rT=()=>me(na),aT=()=>me(ra),rt=e=>e.layout.layoutType,Hv=()=>me(rt),Lf=e=>{var t=Xt(),n=Tn(),{width:a,height:o}=e,u=qv(),c=a,f=o;return u&&(c=u.width>0?u.width:a,f=u.height>0?u.height:o),x.useEffect(()=>{!n&&Co(c)&&Co(f)&&t(EP({width:c,height:f}))},[t,n,c,f]),null},MN={settings:{layout:"horizontal",align:"center",verticalAlign:"middle",itemSorter:"value"},size:{width:0,height:0},payload:[]},iT=On({name:"legend",initialState:MN,reducers:{setLegendSize(e,t){e.size.width=t.payload.width,e.size.height=t.payload.height},setLegendSettings(e,t){e.settings.align=t.payload.align,e.settings.layout=t.payload.layout,e.settings.verticalAlign=t.payload.verticalAlign,e.settings.itemSorter=t.payload.itemSorter},addLegendPayload:{reducer(e,t){e.payload.push(t.payload)},prepare:Qt()},removeLegendPayload:{reducer(e,t){var n=Xr(e).payload.indexOf(t.payload);n>-1&&e.payload.splice(n,1)},prepare:Qt()}}}),{setLegendSize:NK,setLegendSettings:RK,addLegendPayload:kN,removeLegendPayload:_N}=iT.actions,DN=iT.reducer;function Cm(){return Cm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Cm.apply(null,arguments)}function BS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function _g(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?BS(Object(n),!0).forEach(function(a){zN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):BS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function zN(e,t,n){return(t=PN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function PN(e){var t=NN(e,"string");return typeof t=="symbol"?t:t+""}function NN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function RN(e){return Array.isArray(e)&&xr(e[0])&&xr(e[1])?e.join(" ~ "):e}var $N=e=>{var{separator:t=" : ",contentStyle:n={},itemStyle:a={},labelStyle:o={},payload:u,formatter:c,itemSorter:f,wrapperClassName:d,labelClassName:h,label:p,labelFormatter:m,accessibilityLayer:y=!1}=e,b=()=>{if(u&&u.length){var D={padding:0,margin:0},L=(f?Cf(u,f):u).map((Y,F)=>{if(Y.type==="none")return null;var W=Y.formatter||c||RN,{value:le,name:te}=Y,ae=le,se=te;if(W){var ge=W(le,te,Y,F,u);if(Array.isArray(ge))[ae,se]=ge;else if(ge!=null)ae=ge;else return null}var ve=_g({display:"block",paddingTop:4,paddingBottom:4,color:Y.color||"#000"},a);return x.createElement("li",{className:"recharts-tooltip-item",key:"tooltip-item-".concat(F),style:ve},xr(se)?x.createElement("span",{className:"recharts-tooltip-item-name"},se):null,xr(se)?x.createElement("span",{className:"recharts-tooltip-item-separator"},t):null,x.createElement("span",{className:"recharts-tooltip-item-value"},ae),x.createElement("span",{className:"recharts-tooltip-item-unit"},Y.unit||""))});return x.createElement("ul",{className:"recharts-tooltip-item-list",style:D},L)}return null},A=_g({margin:0,padding:10,backgroundColor:"#fff",border:"1px solid #ccc",whiteSpace:"nowrap"},n),E=_g({margin:0},o),w=!Dt(p),j=w?p:"",M=nt("recharts-default-tooltip",d),k=nt("recharts-tooltip-label",h);w&&m&&u!==void 0&&u!==null&&(j=m(p,u));var N=y?{role:"status","aria-live":"assertive"}:{};return x.createElement("div",Cm({className:M,style:A},N),x.createElement("p",{className:k,style:E},x.isValidElement(j)?j:"".concat(j)),b())},Vl="recharts-tooltip-wrapper",LN={visibility:"hidden"};function BN(e){var{coordinate:t,translateX:n,translateY:a}=e;return nt(Vl,{["".concat(Vl,"-right")]:we(n)&&t&&we(t.x)&&n>=t.x,["".concat(Vl,"-left")]:we(n)&&t&&we(t.x)&&n<t.x,["".concat(Vl,"-bottom")]:we(a)&&t&&we(t.y)&&a>=t.y,["".concat(Vl,"-top")]:we(a)&&t&&we(t.y)&&a<t.y})}function US(e){var{allowEscapeViewBox:t,coordinate:n,key:a,offsetTopLeft:o,position:u,reverseDirection:c,tooltipDimension:f,viewBox:d,viewBoxDimension:h}=e;if(u&&we(u[a]))return u[a];var p=n[a]-f-(o>0?o:0),m=n[a]+o;if(t[a])return c[a]?p:m;var y=d[a];if(y==null)return 0;if(c[a]){var b=p,A=y;return b<A?Math.max(m,y):Math.max(p,y)}if(h==null)return 0;var E=m+f,w=y+h;return E>w?Math.max(p,y):Math.max(m,y)}function UN(e){var{translateX:t,translateY:n,useTranslate3d:a}=e;return{transform:a?"translate3d(".concat(t,"px, ").concat(n,"px, 0)"):"translate(".concat(t,"px, ").concat(n,"px)")}}function IN(e){var{allowEscapeViewBox:t,coordinate:n,offsetTopLeft:a,position:o,reverseDirection:u,tooltipBox:c,useTranslate3d:f,viewBox:d}=e,h,p,m;return c.height>0&&c.width>0&&n?(p=US({allowEscapeViewBox:t,coordinate:n,key:"x",offsetTopLeft:a,position:o,reverseDirection:u,tooltipDimension:c.width,viewBox:d,viewBoxDimension:d.width}),m=US({allowEscapeViewBox:t,coordinate:n,key:"y",offsetTopLeft:a,position:o,reverseDirection:u,tooltipDimension:c.height,viewBox:d,viewBoxDimension:d.height}),h=UN({translateX:p,translateY:m,useTranslate3d:f})):h=LN,{cssProperties:h,cssClasses:BN({translateX:p,translateY:m,coordinate:n})}}function IS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function sc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?IS(Object(n),!0).forEach(function(a){Mm(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):IS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function Mm(e,t,n){return(t=qN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function qN(e){var t=HN(e,"string");return typeof t=="symbol"?t:t+""}function HN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class YN extends x.PureComponent{constructor(){super(...arguments),Mm(this,"state",{dismissed:!1,dismissedAtCoordinate:{x:0,y:0}}),Mm(this,"handleKeyDown",t=>{if(t.key==="Escape"){var n,a,o,u;this.setState({dismissed:!0,dismissedAtCoordinate:{x:(n=(a=this.props.coordinate)===null||a===void 0?void 0:a.x)!==null&&n!==void 0?n:0,y:(o=(u=this.props.coordinate)===null||u===void 0?void 0:u.y)!==null&&o!==void 0?o:0}})}})}componentDidMount(){document.addEventListener("keydown",this.handleKeyDown)}componentWillUnmount(){document.removeEventListener("keydown",this.handleKeyDown)}componentDidUpdate(){var t,n;this.state.dismissed&&(((t=this.props.coordinate)===null||t===void 0?void 0:t.x)!==this.state.dismissedAtCoordinate.x||((n=this.props.coordinate)===null||n===void 0?void 0:n.y)!==this.state.dismissedAtCoordinate.y)&&(this.state.dismissed=!1)}render(){var{active:t,allowEscapeViewBox:n,animationDuration:a,animationEasing:o,children:u,coordinate:c,hasPayload:f,isAnimationActive:d,offset:h,position:p,reverseDirection:m,useTranslate3d:y,viewBox:b,wrapperStyle:A,lastBoundingBox:E,innerRef:w,hasPortalFromProps:j}=this.props,{cssClasses:M,cssProperties:k}=IN({allowEscapeViewBox:n,coordinate:c,offsetTopLeft:h,position:p,reverseDirection:m,tooltipBox:{height:E.height,width:E.width},useTranslate3d:y,viewBox:b}),N=j?{}:sc(sc({transition:d&&t?"transform ".concat(a,"ms ").concat(o):void 0},k),{},{pointerEvents:"none",visibility:!this.state.dismissed&&t&&f?"visible":"hidden",position:"absolute",top:0,left:0}),D=sc(sc({},N),{},{visibility:!this.state.dismissed&&t&&f?"visible":"hidden"},A);return x.createElement("div",{xmlns:"http://www.w3.org/1999/xhtml",tabIndex:-1,className:M,style:D,ref:w},u)}}var GN=()=>!(typeof window<"u"&&window.document&&window.document.createElement&&window.setTimeout),$o={devToolsEnabled:!1,isSsr:GN()},oT=()=>me(e=>e.rootProps.accessibilityLayer);function km(){return km=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},km.apply(null,arguments)}function qS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function HS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?qS(Object(n),!0).forEach(function(a){KN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):qS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function KN(e,t,n){return(t=XN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function XN(e){var t=VN(e,"string");return typeof t=="symbol"?t:t+""}function VN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var YS={curveBasisClosed:gz,curveBasisOpen:mz,curveBasis:pz,curveBumpX:dz,curveBumpY:hz,curveLinearClosed:vz,curveLinear:Of,curveMonotoneX:yz,curveMonotoneY:bz,curveNatural:xz,curveStep:wz,curveStepAfter:Ez,curveStepBefore:Sz},cc=e=>cn(e.x)&&cn(e.y),Fl=e=>e.x,Zl=e=>e.y,FN=(e,t)=>{if(typeof e=="function")return e;var n="curve".concat(_v(e));return(n==="curveMonotone"||n==="curveBump")&&t?YS["".concat(n).concat(t==="vertical"?"Y":"X")]:YS[n]||Of},ZN=e=>{var{type:t="linear",points:n=[],baseLine:a,layout:o,connectNulls:u=!1}=e,c=FN(t,o),f=u?n.filter(cc):n,d;if(Array.isArray(a)){var h=u?a.filter(m=>cc(m)):a,p=f.map((m,y)=>HS(HS({},m),{},{base:h[y]}));return o==="vertical"?d=nc().y(Zl).x1(Fl).x0(m=>m.base.x):d=nc().x(Fl).y1(Zl).y0(m=>m.base.y),d.defined(cc).curve(c),d(p)}return o==="vertical"&&we(a)?d=nc().y(Zl).x1(Fl).x0(a):we(a)?d=nc().x(Fl).y1(Zl).y0(a):d=QA().x(Fl).y(Zl),d.defined(cc).curve(c),d(f)},lT=e=>{var{className:t,points:n,path:a,pathRef:o}=e;if((!n||!n.length)&&!a)return null;var u=n&&n.length?ZN(e):a;return x.createElement("path",km({},br(e),Dv(e),{className:nt("recharts-curve",t),d:u===null?void 0:u,ref:o}))},QN=["x","y","top","left","width","height","className"];function _m(){return _m=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},_m.apply(null,arguments)}function GS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function WN(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?GS(Object(n),!0).forEach(function(a){JN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):GS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function JN(e,t,n){return(t=eR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function eR(e){var t=tR(e,"string");return typeof t=="symbol"?t:t+""}function tR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function nR(e,t){if(e==null)return{};var n,a,o=rR(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function rR(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var aR=(e,t,n,a,o,u)=>"M".concat(e,",").concat(o,"v").concat(a,"M").concat(u,",").concat(t,"h").concat(n),iR=e=>{var{x:t=0,y:n=0,top:a=0,left:o=0,width:u=0,height:c=0,className:f}=e,d=nR(e,QN),h=WN({x:t,y:n,top:a,left:o,width:u,height:c},d);return!we(t)||!we(n)||!we(u)||!we(c)||!we(a)||!we(o)?null:x.createElement("path",_m({},qn(h),{className:nt("recharts-cross",f),d:aR(t,n,u,c,a,o)}))};function oR(e,t,n,a){var o=a/2;return{stroke:"none",fill:"#ccc",x:e==="horizontal"?t.x-o:n.left+.5,y:e==="horizontal"?n.top+.5:t.y-o,width:e==="horizontal"?a:n.width-1,height:e==="horizontal"?n.height-1:a}}function KS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function lR(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?KS(Object(n),!0).forEach(function(a){uR(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):KS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function uR(e,t,n){return(t=sR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function sR(e){var t=cR(e,"string");return typeof t=="symbol"?t:t+""}function cR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Gn(e,t){var n=lR({},e),a=t,o=Object.keys(t),u=o.reduce((c,f)=>(c[f]===void 0&&a[f]!==void 0&&(c[f]=a[f]),c),n);return u}function fR(){}function dR(e){return e!=null}function XS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function VS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?XS(Object(n),!0).forEach(function(a){hR(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):XS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function hR(e,t,n){return(t=pR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function pR(e){var t=gR(e,"string");return typeof t=="symbol"?t:t+""}function gR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var mR=e=>e.replace(/([A-Z])/g,t=>"-".concat(t.toLowerCase())),vR=(e,t,n)=>e.map(a=>"".concat(mR(a)," ").concat(t,"ms ").concat(n)).join(","),yR=(e,t)=>[Object.keys(e),Object.keys(t)].reduce((n,a)=>n.filter(o=>a.includes(o))),du=(e,t)=>Object.keys(t).reduce((n,a)=>VS(VS({},n),{},{[a]:e(a,t[a])}),{});function FS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Bt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?FS(Object(n),!0).forEach(function(a){bR(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):FS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function bR(e,t,n){return(t=xR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function xR(e){var t=wR(e,"string");return typeof t=="symbol"?t:t+""}function wR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Xc=(e,t,n)=>e+(t-e)*n,Dm=e=>{var{from:t,to:n}=e;return t!==n},uT=(e,t,n)=>{var a=du((o,u)=>{if(Dm(u)){var[c,f]=e(u.from,u.to,u.velocity);return Bt(Bt({},u),{},{from:c,velocity:f})}return u},t);return n<1?du((o,u)=>Dm(u)?Bt(Bt({},u),{},{velocity:Xc(u.velocity,a[o].velocity,n),from:Xc(u.from,a[o].from,n)}):u,t):uT(e,a,n-1)};function SR(e,t,n,a,o,u){var c,f=a.reduce((y,b)=>Bt(Bt({},y),{},{[b]:{from:e[b],velocity:0,to:t[b]}}),{}),d=()=>du((y,b)=>b.from,f),h=()=>!Object.values(f).filter(Dm).length,p=null,m=y=>{c||(c=y);var b=y-c,A=b/n.dt;f=uT(n,f,A),o(Bt(Bt(Bt({},e),t),d())),c=y,h()||(p=u.setTimeout(m))};return()=>(p=u.setTimeout(m),()=>{p()})}function ER(e,t,n,a,o,u,c){var f=null,d=o.reduce((m,y)=>Bt(Bt({},m),{},{[y]:[e[y],t[y]]}),{}),h,p=m=>{h||(h=m);var y=(m-h)/a,b=du((E,w)=>Xc(...w,n(y)),d);if(u(Bt(Bt(Bt({},e),t),b)),y<1)f=c.setTimeout(p);else{var A=du((E,w)=>Xc(...w,n(1)),d);u(Bt(Bt(Bt({},e),t),A))}};return()=>(f=c.setTimeout(p),()=>{f()})}const AR=(e,t,n,a,o,u)=>{var c=yR(e,t);return n.isStepper===!0?SR(e,t,n,c,o,u):ER(e,t,n,a,c,o,u)};var Vc=1e-4,sT=(e,t)=>[0,3*e,3*t-6*e,3*e-3*t+1],cT=(e,t)=>e.map((n,a)=>n*t**a).reduce((n,a)=>n+a),ZS=(e,t)=>n=>{var a=sT(e,t);return cT(a,n)},OR=(e,t)=>n=>{var a=sT(e,t),o=[...a.map((u,c)=>u*c).slice(1),0];return cT(o,n)},QS=function(){for(var t,n,a,o,u=arguments.length,c=new Array(u),f=0;f<u;f++)c[f]=arguments[f];if(c.length===1)switch(c[0]){case"linear":[t,a,n,o]=[0,0,1,1];break;case"ease":[t,a,n,o]=[.25,.1,.25,1];break;case"ease-in":[t,a,n,o]=[.42,0,1,1];break;case"ease-out":[t,a,n,o]=[.42,0,.58,1];break;case"ease-in-out":[t,a,n,o]=[0,0,.58,1];break;default:{var d=c[0].split("(");d[0]==="cubic-bezier"&&d[1].split(")")[0].split(",").length===4&&([t,a,n,o]=d[1].split(")")[0].split(",").map(A=>parseFloat(A)))}}else c.length===4&&([t,a,n,o]=c);var h=ZS(t,n),p=ZS(a,o),m=OR(t,n),y=A=>A>1?1:A<0?0:A,b=A=>{for(var E=A>1?1:A,w=E,j=0;j<8;++j){var M=h(w)-E,k=m(w);if(Math.abs(M-E)<Vc||k<Vc)return p(w);w=y(w-M/k)}return p(w)};return b.isStepper=!1,b},TR=function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},{stiff:n=100,damping:a=8,dt:o=17}=t,u=(c,f,d)=>{var h=-(c-f)*n,p=d*a,m=d+(h-p)*o/1e3,y=d*o/1e3+c;return Math.abs(y-f)<Vc&&Math.abs(m)<Vc?[f,0]:[y,m]};return u.isStepper=!0,u.dt=o,u},jR=e=>{if(typeof e=="string")switch(e){case"ease":case"ease-in-out":case"ease-out":case"ease-in":case"linear":return QS(e);case"spring":return TR();default:if(e.split("(")[0]==="cubic-bezier")return QS(e)}return typeof e=="function"?e:null};function CR(e){var t,n=()=>null,a=!1,o=null,u=c=>{if(!a){if(Array.isArray(c)){if(!c.length)return;var f=c,[d,...h]=f;if(typeof d=="number"){o=e.setTimeout(u.bind(null,h),d);return}u(d),o=e.setTimeout(u.bind(null,h));return}typeof c=="string"&&(t=c,n(t)),typeof c=="object"&&(t=c,n(t)),typeof c=="function"&&c()}};return{stop:()=>{a=!0},start:c=>{a=!1,o&&(o(),o=null),u(c)},subscribe:c=>(n=c,()=>{n=()=>null}),getTimeoutController:()=>e}}class MR{setTimeout(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,a=performance.now(),o=null,u=c=>{c-a>=n?t(c):typeof requestAnimationFrame=="function"&&(o=requestAnimationFrame(u))};return o=requestAnimationFrame(u),()=>{cancelAnimationFrame(o)}}}function kR(){return CR(new MR)}var _R=x.createContext(kR);function DR(e,t){var n=x.useContext(_R);return x.useMemo(()=>t??n(e),[e,t,n])}var zR={begin:0,duration:1e3,easing:"ease",isActive:!0,canBegin:!0,onAnimationEnd:()=>{},onAnimationStart:()=>{}},WS={t:0},Dg={t:1};function fT(e){var t=Gn(e,zR),{isActive:n,canBegin:a,duration:o,easing:u,begin:c,onAnimationEnd:f,onAnimationStart:d,children:h}=t,p=DR(t.animationId,t.animationManager),[m,y]=x.useState(n?WS:Dg),b=x.useRef(null);return x.useEffect(()=>{n||y(Dg)},[n]),x.useEffect(()=>{if(!n||!a)return fR;var A=AR(WS,Dg,jR(u),o,y,p.getTimeoutController()),E=()=>{b.current=A()};return p.start([d,c,E,o,f]),()=>{p.stop(),b.current&&b.current(),f()}},[n,a,o,u,c,d,f,p]),h(m.t)}function dT(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"animation-",n=x.useRef(su(t)),a=x.useRef(e);return a.current!==e&&(n.current=su(t),a.current=e),n.current}var PR=["radius"],NR=["radius"];function JS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function e2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?JS(Object(n),!0).forEach(function(a){RR(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):JS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function RR(e,t,n){return(t=$R(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function $R(e){var t=LR(e,"string");return typeof t=="symbol"?t:t+""}function LR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Fc(){return Fc=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Fc.apply(null,arguments)}function t2(e,t){if(e==null)return{};var n,a,o=BR(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function BR(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var n2=(e,t,n,a,o)=>{var u=Math.min(Math.abs(n)/2,Math.abs(a)/2),c=a>=0?1:-1,f=n>=0?1:-1,d=a>=0&&n>=0||a<0&&n<0?1:0,h;if(u>0&&o instanceof Array){for(var p=[0,0,0,0],m=0,y=4;m<y;m++)p[m]=o[m]>u?u:o[m];h="M".concat(e,",").concat(t+c*p[0]),p[0]>0&&(h+="A ".concat(p[0],",").concat(p[0],",0,0,").concat(d,",").concat(e+f*p[0],",").concat(t)),h+="L ".concat(e+n-f*p[1],",").concat(t),p[1]>0&&(h+="A ".concat(p[1],",").concat(p[1],",0,0,").concat(d,`,
        `).concat(e+n,",").concat(t+c*p[1])),h+="L ".concat(e+n,",").concat(t+a-c*p[2]),p[2]>0&&(h+="A ".concat(p[2],",").concat(p[2],",0,0,").concat(d,`,
        `).concat(e+n-f*p[2],",").concat(t+a)),h+="L ".concat(e+f*p[3],",").concat(t+a),p[3]>0&&(h+="A ".concat(p[3],",").concat(p[3],",0,0,").concat(d,`,
        `).concat(e,",").concat(t+a-c*p[3])),h+="Z"}else if(u>0&&o===+o&&o>0){var b=Math.min(u,o);h="M ".concat(e,",").concat(t+c*b,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+f*b,",").concat(t,`
            L `).concat(e+n-f*b,",").concat(t,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+n,",").concat(t+c*b,`
            L `).concat(e+n,",").concat(t+a-c*b,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+n-f*b,",").concat(t+a,`
            L `).concat(e+f*b,",").concat(t+a,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e,",").concat(t+a-c*b," Z")}else h="M ".concat(e,",").concat(t," h ").concat(n," v ").concat(a," h ").concat(-n," Z");return h},UR={x:0,y:0,width:0,height:0,radius:0,isAnimationActive:!1,isUpdateAnimationActive:!1,animationBegin:0,animationDuration:1500,animationEasing:"ease"},IR=e=>{var t=Gn(e,UR),n=x.useRef(null),[a,o]=x.useState(-1);x.useEffect(()=>{if(n.current&&n.current.getTotalLength)try{var K=n.current.getTotalLength();K&&o(K)}catch{}},[]);var{x:u,y:c,width:f,height:d,radius:h,className:p}=t,{animationEasing:m,animationDuration:y,animationBegin:b,isAnimationActive:A,isUpdateAnimationActive:E}=t,w=x.useRef(f),j=x.useRef(d),M=x.useRef(u),k=x.useRef(c),N=x.useMemo(()=>({x:u,y:c,width:f,height:d,radius:h}),[u,c,f,d,h]),D=dT(N,"rectangle-");if(u!==+u||c!==+c||f!==+f||d!==+d||f===0||d===0)return null;var L=nt("recharts-rectangle",p);if(!E){var Y=qn(t),{radius:F}=Y,W=t2(Y,PR);return x.createElement("path",Fc({},W,{radius:typeof h=="number"?h:void 0,className:L,d:n2(u,c,f,d,h)}))}var le=w.current,te=j.current,ae=M.current,se=k.current,ge="0px ".concat(a===-1?1:a,"px"),ve="".concat(a,"px 0px"),$=vR(["strokeDasharray"],y,typeof m=="string"?m:void 0);return x.createElement(fT,{animationId:D,key:D,canBegin:a>0,duration:y,easing:m,isActive:E,begin:b},K=>{var oe=Ur(le,f,K),ue=Ur(te,d,K),Ae=Ur(ae,u,K),Ne=Ur(se,c,K);n.current&&(w.current=oe,j.current=ue,M.current=Ae,k.current=Ne);var Ce;A?K>0?Ce={transition:$,strokeDasharray:ve}:Ce={strokeDasharray:ge}:Ce={strokeDasharray:ve};var Te=qn(t),{radius:Ge}=Te,Ie=t2(Te,NR);return x.createElement("path",Fc({},Ie,{radius:typeof h=="number"?h:void 0,className:L,d:n2(Ae,Ne,oe,ue,h),ref:n,style:e2(e2({},Ce),t.style)}))})};function hT(e){var{cx:t,cy:n,radius:a,startAngle:o,endAngle:u}=e,c=Ut(t,n,a,o),f=Ut(t,n,a,u);return{points:[c,f],cx:t,cy:n,radius:a,startAngle:o,endAngle:u}}function zm(){return zm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},zm.apply(null,arguments)}var qR=(e,t)=>{var n=Un(t-e),a=Math.min(Math.abs(t-e),359.999);return n*a},fc=e=>{var{cx:t,cy:n,radius:a,angle:o,sign:u,isExternal:c,cornerRadius:f,cornerIsExternal:d}=e,h=f*(c?1:-1)+a,p=Math.asin(f/h)/Gc,m=d?o:o+u*p,y=Ut(t,n,h,m),b=Ut(t,n,a,m),A=d?o-u*p:o,E=Ut(t,n,h*Math.cos(p*Gc),A);return{center:y,circleTangency:b,lineTangency:E,theta:p}},pT=e=>{var{cx:t,cy:n,innerRadius:a,outerRadius:o,startAngle:u,endAngle:c}=e,f=qR(u,c),d=u+f,h=Ut(t,n,o,u),p=Ut(t,n,o,d),m="M ".concat(h.x,",").concat(h.y,`
    A `).concat(o,",").concat(o,`,0,
    `).concat(+(Math.abs(f)>180),",").concat(+(u>d),`,
    `).concat(p.x,",").concat(p.y,`
  `);if(a>0){var y=Ut(t,n,a,u),b=Ut(t,n,a,d);m+="L ".concat(b.x,",").concat(b.y,`
            A `).concat(a,",").concat(a,`,0,
            `).concat(+(Math.abs(f)>180),",").concat(+(u<=d),`,
            `).concat(y.x,",").concat(y.y," Z")}else m+="L ".concat(t,",").concat(n," Z");return m},HR=e=>{var{cx:t,cy:n,innerRadius:a,outerRadius:o,cornerRadius:u,forceCornerRadius:c,cornerIsExternal:f,startAngle:d,endAngle:h}=e,p=Un(h-d),{circleTangency:m,lineTangency:y,theta:b}=fc({cx:t,cy:n,radius:o,angle:d,sign:p,cornerRadius:u,cornerIsExternal:f}),{circleTangency:A,lineTangency:E,theta:w}=fc({cx:t,cy:n,radius:o,angle:h,sign:-p,cornerRadius:u,cornerIsExternal:f}),j=f?Math.abs(d-h):Math.abs(d-h)-b-w;if(j<0)return c?"M ".concat(y.x,",").concat(y.y,`
        a`).concat(u,",").concat(u,",0,0,1,").concat(u*2,`,0
        a`).concat(u,",").concat(u,",0,0,1,").concat(-u*2,`,0
      `):pT({cx:t,cy:n,innerRadius:a,outerRadius:o,startAngle:d,endAngle:h});var M="M ".concat(y.x,",").concat(y.y,`
    A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(m.x,",").concat(m.y,`
    A`).concat(o,",").concat(o,",0,").concat(+(j>180),",").concat(+(p<0),",").concat(A.x,",").concat(A.y,`
    A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(E.x,",").concat(E.y,`
  `);if(a>0){var{circleTangency:k,lineTangency:N,theta:D}=fc({cx:t,cy:n,radius:a,angle:d,sign:p,isExternal:!0,cornerRadius:u,cornerIsExternal:f}),{circleTangency:L,lineTangency:Y,theta:F}=fc({cx:t,cy:n,radius:a,angle:h,sign:-p,isExternal:!0,cornerRadius:u,cornerIsExternal:f}),W=f?Math.abs(d-h):Math.abs(d-h)-D-F;if(W<0&&u===0)return"".concat(M,"L").concat(t,",").concat(n,"Z");M+="L".concat(Y.x,",").concat(Y.y,`
      A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(L.x,",").concat(L.y,`
      A`).concat(a,",").concat(a,",0,").concat(+(W>180),",").concat(+(p>0),",").concat(k.x,",").concat(k.y,`
      A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(N.x,",").concat(N.y,"Z")}else M+="L".concat(t,",").concat(n,"Z");return M},YR={cx:0,cy:0,innerRadius:0,outerRadius:0,startAngle:0,endAngle:0,cornerRadius:0,forceCornerRadius:!1,cornerIsExternal:!1},GR=e=>{var t=Gn(e,YR),{cx:n,cy:a,innerRadius:o,outerRadius:u,cornerRadius:c,forceCornerRadius:f,cornerIsExternal:d,startAngle:h,endAngle:p,className:m}=t;if(u<o||h===p)return null;var y=nt("recharts-sector",m),b=u-o,A=Ba(c,b,0,!0),E;return A>0&&Math.abs(h-p)<360?E=HR({cx:n,cy:a,innerRadius:o,outerRadius:u,cornerRadius:Math.min(A,b/2),forceCornerRadius:f,cornerIsExternal:d,startAngle:h,endAngle:p}):E=pT({cx:n,cy:a,innerRadius:o,outerRadius:u,startAngle:h,endAngle:p}),x.createElement("path",zm({},qn(t),{className:y,d:E}))};function KR(e,t,n){var a,o,u,c;if(e==="horizontal")a=t.x,u=a,o=n.top,c=n.top+n.height;else if(e==="vertical")o=t.y,c=o,a=n.left,u=n.left+n.width;else if(t.cx!=null&&t.cy!=null)if(e==="centric"){var{cx:f,cy:d,innerRadius:h,outerRadius:p,angle:m}=t,y=Ut(f,d,h,m),b=Ut(f,d,p,m);a=y.x,o=y.y,u=b.x,c=b.y}else return hT(t);return[{x:a,y:o},{x:u,y:c}]}var zg={},Pg={},Ng={},r2;function XR(){return r2||(r2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=yO();function n(a){return t.isSymbol(a)?NaN:Number(a)}e.toNumber=n})(Ng)),Ng}var a2;function VR(){return a2||(a2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=XR();function n(a){return a?(a=t.toNumber(a),a===1/0||a===-1/0?(a<0?-1:1)*Number.MAX_VALUE:a===a?a:0):a===0?a:0}e.toFinite=n})(Pg)),Pg}var i2;function FR(){return i2||(i2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=bO(),n=VR();function a(o,u,c){c&&typeof c!="number"&&t.isIterateeCall(o,u,c)&&(u=c=void 0),o=n.toFinite(o),u===void 0?(u=o,o=0):u=n.toFinite(u),c=c===void 0?o<u?1:-1:n.toFinite(c);const f=Math.max(Math.ceil((u-o)/(c||1)),0),d=new Array(f);for(let h=0;h<f;h++)d[h]=o,o+=c;return d}e.range=a})(zg)),zg}var Rg,o2;function ZR(){return o2||(o2=1,Rg=FR().range),Rg}var QR=ZR();const gT=Oi(QR);function $a(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function WR(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Yv(e){let t,n,a;e.length!==2?(t=$a,n=(f,d)=>$a(e(f),d),a=(f,d)=>e(f)-d):(t=e===$a||e===WR?e:JR,n=e,a=e);function o(f,d,h=0,p=f.length){if(h<p){if(t(d,d)!==0)return p;do{const m=h+p>>>1;n(f[m],d)<0?h=m+1:p=m}while(h<p)}return h}function u(f,d,h=0,p=f.length){if(h<p){if(t(d,d)!==0)return p;do{const m=h+p>>>1;n(f[m],d)<=0?h=m+1:p=m}while(h<p)}return h}function c(f,d,h=0,p=f.length){const m=o(f,d,h,p-1);return m>h&&a(f[m-1],d)>-a(f[m],d)?m-1:m}return{left:o,center:c,right:u}}function JR(){return 0}function mT(e){return e===null?NaN:+e}function*e5(e,t){for(let n of e)n!=null&&(n=+n)>=n&&(yield n)}const t5=Yv($a),Ou=t5.right;Yv(mT).center;class l2 extends Map{constructor(t,n=a5){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),t!=null)for(const[a,o]of t)this.set(a,o)}get(t){return super.get(u2(this,t))}has(t){return super.has(u2(this,t))}set(t,n){return super.set(n5(this,t),n)}delete(t){return super.delete(r5(this,t))}}function u2({_intern:e,_key:t},n){const a=t(n);return e.has(a)?e.get(a):n}function n5({_intern:e,_key:t},n){const a=t(n);return e.has(a)?e.get(a):(e.set(a,n),n)}function r5({_intern:e,_key:t},n){const a=t(n);return e.has(a)&&(n=e.get(a),e.delete(a)),n}function a5(e){return e!==null&&typeof e=="object"?e.valueOf():e}function i5(e=$a){if(e===$a)return vT;if(typeof e!="function")throw new TypeError("compare is not a function");return(t,n)=>{const a=e(t,n);return a||a===0?a:(e(n,n)===0)-(e(t,t)===0)}}function vT(e,t){return(e==null||!(e>=e))-(t==null||!(t>=t))||(e<t?-1:e>t?1:0)}const o5=Math.sqrt(50),l5=Math.sqrt(10),u5=Math.sqrt(2);function Zc(e,t,n){const a=(t-e)/Math.max(0,n),o=Math.floor(Math.log10(a)),u=a/Math.pow(10,o),c=u>=o5?10:u>=l5?5:u>=u5?2:1;let f,d,h;return o<0?(h=Math.pow(10,-o)/c,f=Math.round(e*h),d=Math.round(t*h),f/h<e&&++f,d/h>t&&--d,h=-h):(h=Math.pow(10,o)*c,f=Math.round(e/h),d=Math.round(t/h),f*h<e&&++f,d*h>t&&--d),d<f&&.5<=n&&n<2?Zc(e,t,n*2):[f,d,h]}function Pm(e,t,n){if(t=+t,e=+e,n=+n,!(n>0))return[];if(e===t)return[e];const a=t<e,[o,u,c]=a?Zc(t,e,n):Zc(e,t,n);if(!(u>=o))return[];const f=u-o+1,d=new Array(f);if(a)if(c<0)for(let h=0;h<f;++h)d[h]=(u-h)/-c;else for(let h=0;h<f;++h)d[h]=(u-h)*c;else if(c<0)for(let h=0;h<f;++h)d[h]=(o+h)/-c;else for(let h=0;h<f;++h)d[h]=(o+h)*c;return d}function Nm(e,t,n){return t=+t,e=+e,n=+n,Zc(e,t,n)[2]}function Rm(e,t,n){t=+t,e=+e,n=+n;const a=t<e,o=a?Nm(t,e,n):Nm(e,t,n);return(a?-1:1)*(o<0?1/-o:o)}function s2(e,t){let n;for(const a of e)a!=null&&(n<a||n===void 0&&a>=a)&&(n=a);return n}function c2(e,t){let n;for(const a of e)a!=null&&(n>a||n===void 0&&a>=a)&&(n=a);return n}function yT(e,t,n=0,a=1/0,o){if(t=Math.floor(t),n=Math.floor(Math.max(0,n)),a=Math.floor(Math.min(e.length-1,a)),!(n<=t&&t<=a))return e;for(o=o===void 0?vT:i5(o);a>n;){if(a-n>600){const d=a-n+1,h=t-n+1,p=Math.log(d),m=.5*Math.exp(2*p/3),y=.5*Math.sqrt(p*m*(d-m)/d)*(h-d/2<0?-1:1),b=Math.max(n,Math.floor(t-h*m/d+y)),A=Math.min(a,Math.floor(t+(d-h)*m/d+y));yT(e,t,b,A,o)}const u=e[t];let c=n,f=a;for(Ql(e,n,t),o(e[a],u)>0&&Ql(e,n,a);c<f;){for(Ql(e,c,f),++c,--f;o(e[c],u)<0;)++c;for(;o(e[f],u)>0;)--f}o(e[n],u)===0?Ql(e,n,f):(++f,Ql(e,f,a)),f<=t&&(n=f+1),t<=f&&(a=f-1)}return e}function Ql(e,t,n){const a=e[t];e[t]=e[n],e[n]=a}function s5(e,t,n){if(e=Float64Array.from(e5(e)),!(!(a=e.length)||isNaN(t=+t))){if(t<=0||a<2)return c2(e);if(t>=1)return s2(e);var a,o=(a-1)*t,u=Math.floor(o),c=s2(yT(e,u).subarray(0,u+1)),f=c2(e.subarray(u+1));return c+(f-c)*(o-u)}}function c5(e,t,n=mT){if(!(!(a=e.length)||isNaN(t=+t))){if(t<=0||a<2)return+n(e[0],0,e);if(t>=1)return+n(e[a-1],a-1,e);var a,o=(a-1)*t,u=Math.floor(o),c=+n(e[u],u,e),f=+n(e[u+1],u+1,e);return c+(f-c)*(o-u)}}function f5(e,t,n){e=+e,t=+t,n=(o=arguments.length)<2?(t=e,e=0,1):o<3?1:+n;for(var a=-1,o=Math.max(0,Math.ceil((t-e)/n))|0,u=new Array(o);++a<o;)u[a]=e+a*n;return u}function Kn(e,t){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(t).domain(e);break}return this}function aa(e,t){switch(arguments.length){case 0:break;case 1:{typeof e=="function"?this.interpolator(e):this.range(e);break}default:{this.domain(e),typeof t=="function"?this.interpolator(t):this.range(t);break}}return this}const $m=Symbol("implicit");function Gv(){var e=new l2,t=[],n=[],a=$m;function o(u){let c=e.get(u);if(c===void 0){if(a!==$m)return a;e.set(u,c=t.push(u)-1)}return n[c%n.length]}return o.domain=function(u){if(!arguments.length)return t.slice();t=[],e=new l2;for(const c of u)e.has(c)||e.set(c,t.push(c)-1);return o},o.range=function(u){return arguments.length?(n=Array.from(u),o):n.slice()},o.unknown=function(u){return arguments.length?(a=u,o):a},o.copy=function(){return Gv(t,n).unknown(a)},Kn.apply(o,arguments),o}function Kv(){var e=Gv().unknown(void 0),t=e.domain,n=e.range,a=0,o=1,u,c,f=!1,d=0,h=0,p=.5;delete e.unknown;function m(){var y=t().length,b=o<a,A=b?o:a,E=b?a:o;u=(E-A)/Math.max(1,y-d+h*2),f&&(u=Math.floor(u)),A+=(E-A-u*(y-d))*p,c=u*(1-d),f&&(A=Math.round(A),c=Math.round(c));var w=f5(y).map(function(j){return A+u*j});return n(b?w.reverse():w)}return e.domain=function(y){return arguments.length?(t(y),m()):t()},e.range=function(y){return arguments.length?([a,o]=y,a=+a,o=+o,m()):[a,o]},e.rangeRound=function(y){return[a,o]=y,a=+a,o=+o,f=!0,m()},e.bandwidth=function(){return c},e.step=function(){return u},e.round=function(y){return arguments.length?(f=!!y,m()):f},e.padding=function(y){return arguments.length?(d=Math.min(1,h=+y),m()):d},e.paddingInner=function(y){return arguments.length?(d=Math.min(1,y),m()):d},e.paddingOuter=function(y){return arguments.length?(h=+y,m()):h},e.align=function(y){return arguments.length?(p=Math.max(0,Math.min(1,y)),m()):p},e.copy=function(){return Kv(t(),[a,o]).round(f).paddingInner(d).paddingOuter(h).align(p)},Kn.apply(m(),arguments)}function bT(e){var t=e.copy;return e.padding=e.paddingOuter,delete e.paddingInner,delete e.paddingOuter,e.copy=function(){return bT(t())},e}function d5(){return bT(Kv.apply(null,arguments).paddingInner(1))}function Xv(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function xT(e,t){var n=Object.create(e.prototype);for(var a in t)n[a]=t[a];return n}function Tu(){}var hu=.7,Qc=1/hu,Eo="\\s*([+-]?\\d+)\\s*",pu="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",vr="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",h5=/^#([0-9a-f]{3,8})$/,p5=new RegExp(`^rgb\\(${Eo},${Eo},${Eo}\\)$`),g5=new RegExp(`^rgb\\(${vr},${vr},${vr}\\)$`),m5=new RegExp(`^rgba\\(${Eo},${Eo},${Eo},${pu}\\)$`),v5=new RegExp(`^rgba\\(${vr},${vr},${vr},${pu}\\)$`),y5=new RegExp(`^hsl\\(${pu},${vr},${vr}\\)$`),b5=new RegExp(`^hsla\\(${pu},${vr},${vr},${pu}\\)$`),f2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Xv(Tu,gu,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:d2,formatHex:d2,formatHex8:x5,formatHsl:w5,formatRgb:h2,toString:h2});function d2(){return this.rgb().formatHex()}function x5(){return this.rgb().formatHex8()}function w5(){return wT(this).formatHsl()}function h2(){return this.rgb().formatRgb()}function gu(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=h5.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?p2(t):n===3?new sn(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?dc(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?dc(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=p5.exec(e))?new sn(t[1],t[2],t[3],1):(t=g5.exec(e))?new sn(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=m5.exec(e))?dc(t[1],t[2],t[3],t[4]):(t=v5.exec(e))?dc(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=y5.exec(e))?v2(t[1],t[2]/100,t[3]/100,1):(t=b5.exec(e))?v2(t[1],t[2]/100,t[3]/100,t[4]):f2.hasOwnProperty(e)?p2(f2[e]):e==="transparent"?new sn(NaN,NaN,NaN,0):null}function p2(e){return new sn(e>>16&255,e>>8&255,e&255,1)}function dc(e,t,n,a){return a<=0&&(e=t=n=NaN),new sn(e,t,n,a)}function S5(e){return e instanceof Tu||(e=gu(e)),e?(e=e.rgb(),new sn(e.r,e.g,e.b,e.opacity)):new sn}function Lm(e,t,n,a){return arguments.length===1?S5(e):new sn(e,t,n,a??1)}function sn(e,t,n,a){this.r=+e,this.g=+t,this.b=+n,this.opacity=+a}Xv(sn,Lm,xT(Tu,{brighter(e){return e=e==null?Qc:Math.pow(Qc,e),new sn(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?hu:Math.pow(hu,e),new sn(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new sn(mi(this.r),mi(this.g),mi(this.b),Wc(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:g2,formatHex:g2,formatHex8:E5,formatRgb:m2,toString:m2}));function g2(){return`#${fi(this.r)}${fi(this.g)}${fi(this.b)}`}function E5(){return`#${fi(this.r)}${fi(this.g)}${fi(this.b)}${fi((isNaN(this.opacity)?1:this.opacity)*255)}`}function m2(){const e=Wc(this.opacity);return`${e===1?"rgb(":"rgba("}${mi(this.r)}, ${mi(this.g)}, ${mi(this.b)}${e===1?")":`, ${e})`}`}function Wc(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function mi(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function fi(e){return e=mi(e),(e<16?"0":"")+e.toString(16)}function v2(e,t,n,a){return a<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new rr(e,t,n,a)}function wT(e){if(e instanceof rr)return new rr(e.h,e.s,e.l,e.opacity);if(e instanceof Tu||(e=gu(e)),!e)return new rr;if(e instanceof rr)return e;e=e.rgb();var t=e.r/255,n=e.g/255,a=e.b/255,o=Math.min(t,n,a),u=Math.max(t,n,a),c=NaN,f=u-o,d=(u+o)/2;return f?(t===u?c=(n-a)/f+(n<a)*6:n===u?c=(a-t)/f+2:c=(t-n)/f+4,f/=d<.5?u+o:2-u-o,c*=60):f=d>0&&d<1?0:c,new rr(c,f,d,e.opacity)}function A5(e,t,n,a){return arguments.length===1?wT(e):new rr(e,t,n,a??1)}function rr(e,t,n,a){this.h=+e,this.s=+t,this.l=+n,this.opacity=+a}Xv(rr,A5,xT(Tu,{brighter(e){return e=e==null?Qc:Math.pow(Qc,e),new rr(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?hu:Math.pow(hu,e),new rr(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,a=n+(n<.5?n:1-n)*t,o=2*n-a;return new sn($g(e>=240?e-240:e+120,o,a),$g(e,o,a),$g(e<120?e+240:e-120,o,a),this.opacity)},clamp(){return new rr(y2(this.h),hc(this.s),hc(this.l),Wc(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const e=Wc(this.opacity);return`${e===1?"hsl(":"hsla("}${y2(this.h)}, ${hc(this.s)*100}%, ${hc(this.l)*100}%${e===1?")":`, ${e})`}`}}));function y2(e){return e=(e||0)%360,e<0?e+360:e}function hc(e){return Math.max(0,Math.min(1,e||0))}function $g(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}const Vv=e=>()=>e;function O5(e,t){return function(n){return e+n*t}}function T5(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(a){return Math.pow(e+a*t,n)}}function j5(e){return(e=+e)==1?ST:function(t,n){return n-t?T5(t,n,e):Vv(isNaN(t)?n:t)}}function ST(e,t){var n=t-e;return n?O5(e,n):Vv(isNaN(e)?t:e)}const b2=(function e(t){var n=j5(t);function a(o,u){var c=n((o=Lm(o)).r,(u=Lm(u)).r),f=n(o.g,u.g),d=n(o.b,u.b),h=ST(o.opacity,u.opacity);return function(p){return o.r=c(p),o.g=f(p),o.b=d(p),o.opacity=h(p),o+""}}return a.gamma=e,a})(1);function C5(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,a=t.slice(),o;return function(u){for(o=0;o<n;++o)a[o]=e[o]*(1-u)+t[o]*u;return a}}function M5(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function k5(e,t){var n=t?t.length:0,a=e?Math.min(n,e.length):0,o=new Array(a),u=new Array(n),c;for(c=0;c<a;++c)o[c]=Lo(e[c],t[c]);for(;c<n;++c)u[c]=t[c];return function(f){for(c=0;c<a;++c)u[c]=o[c](f);return u}}function _5(e,t){var n=new Date;return e=+e,t=+t,function(a){return n.setTime(e*(1-a)+t*a),n}}function Jc(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function D5(e,t){var n={},a={},o;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(o in t)o in e?n[o]=Lo(e[o],t[o]):a[o]=t[o];return function(u){for(o in n)a[o]=n[o](u);return a}}var Bm=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Lg=new RegExp(Bm.source,"g");function z5(e){return function(){return e}}function P5(e){return function(t){return e(t)+""}}function N5(e,t){var n=Bm.lastIndex=Lg.lastIndex=0,a,o,u,c=-1,f=[],d=[];for(e=e+"",t=t+"";(a=Bm.exec(e))&&(o=Lg.exec(t));)(u=o.index)>n&&(u=t.slice(n,u),f[c]?f[c]+=u:f[++c]=u),(a=a[0])===(o=o[0])?f[c]?f[c]+=o:f[++c]=o:(f[++c]=null,d.push({i:c,x:Jc(a,o)})),n=Lg.lastIndex;return n<t.length&&(u=t.slice(n),f[c]?f[c]+=u:f[++c]=u),f.length<2?d[0]?P5(d[0].x):z5(t):(t=d.length,function(h){for(var p=0,m;p<t;++p)f[(m=d[p]).i]=m.x(h);return f.join("")})}function Lo(e,t){var n=typeof t,a;return t==null||n==="boolean"?Vv(t):(n==="number"?Jc:n==="string"?(a=gu(t))?(t=a,b2):N5:t instanceof gu?b2:t instanceof Date?_5:M5(t)?C5:Array.isArray(t)?k5:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?D5:Jc)(e,t)}function Fv(e,t){return e=+e,t=+t,function(n){return Math.round(e*(1-n)+t*n)}}function R5(e,t){t===void 0&&(t=e,e=Lo);for(var n=0,a=t.length-1,o=t[0],u=new Array(a<0?0:a);n<a;)u[n]=e(o,o=t[++n]);return function(c){var f=Math.max(0,Math.min(a-1,Math.floor(c*=a)));return u[f](c-f)}}function $5(e){return function(){return e}}function ef(e){return+e}var x2=[0,1];function Wt(e){return e}function Um(e,t){return(t-=e=+e)?function(n){return(n-e)/t}:$5(isNaN(t)?NaN:.5)}function L5(e,t){var n;return e>t&&(n=e,e=t,t=n),function(a){return Math.max(e,Math.min(t,a))}}function B5(e,t,n){var a=e[0],o=e[1],u=t[0],c=t[1];return o<a?(a=Um(o,a),u=n(c,u)):(a=Um(a,o),u=n(u,c)),function(f){return u(a(f))}}function U5(e,t,n){var a=Math.min(e.length,t.length)-1,o=new Array(a),u=new Array(a),c=-1;for(e[a]<e[0]&&(e=e.slice().reverse(),t=t.slice().reverse());++c<a;)o[c]=Um(e[c],e[c+1]),u[c]=n(t[c],t[c+1]);return function(f){var d=Ou(e,f,1,a)-1;return u[d](o[d](f))}}function ju(e,t){return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())}function Bf(){var e=x2,t=x2,n=Lo,a,o,u,c=Wt,f,d,h;function p(){var y=Math.min(e.length,t.length);return c!==Wt&&(c=L5(e[0],e[y-1])),f=y>2?U5:B5,d=h=null,m}function m(y){return y==null||isNaN(y=+y)?u:(d||(d=f(e.map(a),t,n)))(a(c(y)))}return m.invert=function(y){return c(o((h||(h=f(t,e.map(a),Jc)))(y)))},m.domain=function(y){return arguments.length?(e=Array.from(y,ef),p()):e.slice()},m.range=function(y){return arguments.length?(t=Array.from(y),p()):t.slice()},m.rangeRound=function(y){return t=Array.from(y),n=Fv,p()},m.clamp=function(y){return arguments.length?(c=y?!0:Wt,p()):c!==Wt},m.interpolate=function(y){return arguments.length?(n=y,p()):n},m.unknown=function(y){return arguments.length?(u=y,m):u},function(y,b){return a=y,o=b,p()}}function Zv(){return Bf()(Wt,Wt)}function I5(e){return Math.abs(e=Math.round(e))>=1e21?e.toLocaleString("en").replace(/,/g,""):e.toString(10)}function tf(e,t){if((n=(e=t?e.toExponential(t-1):e.toExponential()).indexOf("e"))<0)return null;var n,a=e.slice(0,n);return[a.length>1?a[0]+a.slice(2):a,+e.slice(n+1)]}function Mo(e){return e=tf(Math.abs(e)),e?e[1]:NaN}function q5(e,t){return function(n,a){for(var o=n.length,u=[],c=0,f=e[0],d=0;o>0&&f>0&&(d+f+1>a&&(f=Math.max(1,a-d)),u.push(n.substring(o-=f,o+f)),!((d+=f+1)>a));)f=e[c=(c+1)%e.length];return u.reverse().join(t)}}function H5(e){return function(t){return t.replace(/[0-9]/g,function(n){return e[+n]})}}var Y5=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function mu(e){if(!(t=Y5.exec(e)))throw new Error("invalid format: "+e);var t;return new Qv({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}mu.prototype=Qv.prototype;function Qv(e){this.fill=e.fill===void 0?" ":e.fill+"",this.align=e.align===void 0?">":e.align+"",this.sign=e.sign===void 0?"-":e.sign+"",this.symbol=e.symbol===void 0?"":e.symbol+"",this.zero=!!e.zero,this.width=e.width===void 0?void 0:+e.width,this.comma=!!e.comma,this.precision=e.precision===void 0?void 0:+e.precision,this.trim=!!e.trim,this.type=e.type===void 0?"":e.type+""}Qv.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function G5(e){e:for(var t=e.length,n=1,a=-1,o;n<t;++n)switch(e[n]){case".":a=o=n;break;case"0":a===0&&(a=n),o=n;break;default:if(!+e[n])break e;a>0&&(a=0);break}return a>0?e.slice(0,a)+e.slice(o+1):e}var ET;function K5(e,t){var n=tf(e,t);if(!n)return e+"";var a=n[0],o=n[1],u=o-(ET=Math.max(-8,Math.min(8,Math.floor(o/3)))*3)+1,c=a.length;return u===c?a:u>c?a+new Array(u-c+1).join("0"):u>0?a.slice(0,u)+"."+a.slice(u):"0."+new Array(1-u).join("0")+tf(e,Math.max(0,t+u-1))[0]}function w2(e,t){var n=tf(e,t);if(!n)return e+"";var a=n[0],o=n[1];return o<0?"0."+new Array(-o).join("0")+a:a.length>o+1?a.slice(0,o+1)+"."+a.slice(o+1):a+new Array(o-a.length+2).join("0")}const S2={"%":(e,t)=>(e*100).toFixed(t),b:e=>Math.round(e).toString(2),c:e=>e+"",d:I5,e:(e,t)=>e.toExponential(t),f:(e,t)=>e.toFixed(t),g:(e,t)=>e.toPrecision(t),o:e=>Math.round(e).toString(8),p:(e,t)=>w2(e*100,t),r:w2,s:K5,X:e=>Math.round(e).toString(16).toUpperCase(),x:e=>Math.round(e).toString(16)};function E2(e){return e}var A2=Array.prototype.map,O2=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function X5(e){var t=e.grouping===void 0||e.thousands===void 0?E2:q5(A2.call(e.grouping,Number),e.thousands+""),n=e.currency===void 0?"":e.currency[0]+"",a=e.currency===void 0?"":e.currency[1]+"",o=e.decimal===void 0?".":e.decimal+"",u=e.numerals===void 0?E2:H5(A2.call(e.numerals,String)),c=e.percent===void 0?"%":e.percent+"",f=e.minus===void 0?"−":e.minus+"",d=e.nan===void 0?"NaN":e.nan+"";function h(m){m=mu(m);var y=m.fill,b=m.align,A=m.sign,E=m.symbol,w=m.zero,j=m.width,M=m.comma,k=m.precision,N=m.trim,D=m.type;D==="n"?(M=!0,D="g"):S2[D]||(k===void 0&&(k=12),N=!0,D="g"),(w||y==="0"&&b==="=")&&(w=!0,y="0",b="=");var L=E==="$"?n:E==="#"&&/[boxX]/.test(D)?"0"+D.toLowerCase():"",Y=E==="$"?a:/[%p]/.test(D)?c:"",F=S2[D],W=/[defgprs%]/.test(D);k=k===void 0?6:/[gprs]/.test(D)?Math.max(1,Math.min(21,k)):Math.max(0,Math.min(20,k));function le(te){var ae=L,se=Y,ge,ve,$;if(D==="c")se=F(te)+se,te="";else{te=+te;var K=te<0||1/te<0;if(te=isNaN(te)?d:F(Math.abs(te),k),N&&(te=G5(te)),K&&+te==0&&A!=="+"&&(K=!1),ae=(K?A==="("?A:f:A==="-"||A==="("?"":A)+ae,se=(D==="s"?O2[8+ET/3]:"")+se+(K&&A==="("?")":""),W){for(ge=-1,ve=te.length;++ge<ve;)if($=te.charCodeAt(ge),48>$||$>57){se=($===46?o+te.slice(ge+1):te.slice(ge))+se,te=te.slice(0,ge);break}}}M&&!w&&(te=t(te,1/0));var oe=ae.length+te.length+se.length,ue=oe<j?new Array(j-oe+1).join(y):"";switch(M&&w&&(te=t(ue+te,ue.length?j-se.length:1/0),ue=""),b){case"<":te=ae+te+se+ue;break;case"=":te=ae+ue+te+se;break;case"^":te=ue.slice(0,oe=ue.length>>1)+ae+te+se+ue.slice(oe);break;default:te=ue+ae+te+se;break}return u(te)}return le.toString=function(){return m+""},le}function p(m,y){var b=h((m=mu(m),m.type="f",m)),A=Math.max(-8,Math.min(8,Math.floor(Mo(y)/3)))*3,E=Math.pow(10,-A),w=O2[8+A/3];return function(j){return b(E*j)+w}}return{format:h,formatPrefix:p}}var pc,Wv,AT;V5({thousands:",",grouping:[3],currency:["$",""]});function V5(e){return pc=X5(e),Wv=pc.format,AT=pc.formatPrefix,pc}function F5(e){return Math.max(0,-Mo(Math.abs(e)))}function Z5(e,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(Mo(t)/3)))*3-Mo(Math.abs(e)))}function Q5(e,t){return e=Math.abs(e),t=Math.abs(t)-e,Math.max(0,Mo(t)-Mo(e))+1}function OT(e,t,n,a){var o=Rm(e,t,n),u;switch(a=mu(a??",f"),a.type){case"s":{var c=Math.max(Math.abs(e),Math.abs(t));return a.precision==null&&!isNaN(u=Z5(o,c))&&(a.precision=u),AT(a,c)}case"":case"e":case"g":case"p":case"r":{a.precision==null&&!isNaN(u=Q5(o,Math.max(Math.abs(e),Math.abs(t))))&&(a.precision=u-(a.type==="e"));break}case"f":case"%":{a.precision==null&&!isNaN(u=F5(o))&&(a.precision=u-(a.type==="%")*2);break}}return Wv(a)}function qa(e){var t=e.domain;return e.ticks=function(n){var a=t();return Pm(a[0],a[a.length-1],n??10)},e.tickFormat=function(n,a){var o=t();return OT(o[0],o[o.length-1],n??10,a)},e.nice=function(n){n==null&&(n=10);var a=t(),o=0,u=a.length-1,c=a[o],f=a[u],d,h,p=10;for(f<c&&(h=c,c=f,f=h,h=o,o=u,u=h);p-- >0;){if(h=Nm(c,f,n),h===d)return a[o]=c,a[u]=f,t(a);if(h>0)c=Math.floor(c/h)*h,f=Math.ceil(f/h)*h;else if(h<0)c=Math.ceil(c*h)/h,f=Math.floor(f*h)/h;else break;d=h}return e},e}function TT(){var e=Zv();return e.copy=function(){return ju(e,TT())},Kn.apply(e,arguments),qa(e)}function jT(e){var t;function n(a){return a==null||isNaN(a=+a)?t:a}return n.invert=n,n.domain=n.range=function(a){return arguments.length?(e=Array.from(a,ef),n):e.slice()},n.unknown=function(a){return arguments.length?(t=a,n):t},n.copy=function(){return jT(e).unknown(t)},e=arguments.length?Array.from(e,ef):[0,1],qa(n)}function CT(e,t){e=e.slice();var n=0,a=e.length-1,o=e[n],u=e[a],c;return u<o&&(c=n,n=a,a=c,c=o,o=u,u=c),e[n]=t.floor(o),e[a]=t.ceil(u),e}function T2(e){return Math.log(e)}function j2(e){return Math.exp(e)}function W5(e){return-Math.log(-e)}function J5(e){return-Math.exp(-e)}function e7(e){return isFinite(e)?+("1e"+e):e<0?0:e}function t7(e){return e===10?e7:e===Math.E?Math.exp:t=>Math.pow(e,t)}function n7(e){return e===Math.E?Math.log:e===10&&Math.log10||e===2&&Math.log2||(e=Math.log(e),t=>Math.log(t)/e)}function C2(e){return(t,n)=>-e(-t,n)}function Jv(e){const t=e(T2,j2),n=t.domain;let a=10,o,u;function c(){return o=n7(a),u=t7(a),n()[0]<0?(o=C2(o),u=C2(u),e(W5,J5)):e(T2,j2),t}return t.base=function(f){return arguments.length?(a=+f,c()):a},t.domain=function(f){return arguments.length?(n(f),c()):n()},t.ticks=f=>{const d=n();let h=d[0],p=d[d.length-1];const m=p<h;m&&([h,p]=[p,h]);let y=o(h),b=o(p),A,E;const w=f==null?10:+f;let j=[];if(!(a%1)&&b-y<w){if(y=Math.floor(y),b=Math.ceil(b),h>0){for(;y<=b;++y)for(A=1;A<a;++A)if(E=y<0?A/u(-y):A*u(y),!(E<h)){if(E>p)break;j.push(E)}}else for(;y<=b;++y)for(A=a-1;A>=1;--A)if(E=y>0?A/u(-y):A*u(y),!(E<h)){if(E>p)break;j.push(E)}j.length*2<w&&(j=Pm(h,p,w))}else j=Pm(y,b,Math.min(b-y,w)).map(u);return m?j.reverse():j},t.tickFormat=(f,d)=>{if(f==null&&(f=10),d==null&&(d=a===10?"s":","),typeof d!="function"&&(!(a%1)&&(d=mu(d)).precision==null&&(d.trim=!0),d=Wv(d)),f===1/0)return d;const h=Math.max(1,a*f/t.ticks().length);return p=>{let m=p/u(Math.round(o(p)));return m*a<a-.5&&(m*=a),m<=h?d(p):""}},t.nice=()=>n(CT(n(),{floor:f=>u(Math.floor(o(f))),ceil:f=>u(Math.ceil(o(f)))})),t}function MT(){const e=Jv(Bf()).domain([1,10]);return e.copy=()=>ju(e,MT()).base(e.base()),Kn.apply(e,arguments),e}function M2(e){return function(t){return Math.sign(t)*Math.log1p(Math.abs(t/e))}}function k2(e){return function(t){return Math.sign(t)*Math.expm1(Math.abs(t))*e}}function e0(e){var t=1,n=e(M2(t),k2(t));return n.constant=function(a){return arguments.length?e(M2(t=+a),k2(t)):t},qa(n)}function kT(){var e=e0(Bf());return e.copy=function(){return ju(e,kT()).constant(e.constant())},Kn.apply(e,arguments)}function _2(e){return function(t){return t<0?-Math.pow(-t,e):Math.pow(t,e)}}function r7(e){return e<0?-Math.sqrt(-e):Math.sqrt(e)}function a7(e){return e<0?-e*e:e*e}function t0(e){var t=e(Wt,Wt),n=1;function a(){return n===1?e(Wt,Wt):n===.5?e(r7,a7):e(_2(n),_2(1/n))}return t.exponent=function(o){return arguments.length?(n=+o,a()):n},qa(t)}function n0(){var e=t0(Bf());return e.copy=function(){return ju(e,n0()).exponent(e.exponent())},Kn.apply(e,arguments),e}function i7(){return n0.apply(null,arguments).exponent(.5)}function D2(e){return Math.sign(e)*e*e}function o7(e){return Math.sign(e)*Math.sqrt(Math.abs(e))}function _T(){var e=Zv(),t=[0,1],n=!1,a;function o(u){var c=o7(e(u));return isNaN(c)?a:n?Math.round(c):c}return o.invert=function(u){return e.invert(D2(u))},o.domain=function(u){return arguments.length?(e.domain(u),o):e.domain()},o.range=function(u){return arguments.length?(e.range((t=Array.from(u,ef)).map(D2)),o):t.slice()},o.rangeRound=function(u){return o.range(u).round(!0)},o.round=function(u){return arguments.length?(n=!!u,o):n},o.clamp=function(u){return arguments.length?(e.clamp(u),o):e.clamp()},o.unknown=function(u){return arguments.length?(a=u,o):a},o.copy=function(){return _T(e.domain(),t).round(n).clamp(e.clamp()).unknown(a)},Kn.apply(o,arguments),qa(o)}function DT(){var e=[],t=[],n=[],a;function o(){var c=0,f=Math.max(1,t.length);for(n=new Array(f-1);++c<f;)n[c-1]=c5(e,c/f);return u}function u(c){return c==null||isNaN(c=+c)?a:t[Ou(n,c)]}return u.invertExtent=function(c){var f=t.indexOf(c);return f<0?[NaN,NaN]:[f>0?n[f-1]:e[0],f<n.length?n[f]:e[e.length-1]]},u.domain=function(c){if(!arguments.length)return e.slice();e=[];for(let f of c)f!=null&&!isNaN(f=+f)&&e.push(f);return e.sort($a),o()},u.range=function(c){return arguments.length?(t=Array.from(c),o()):t.slice()},u.unknown=function(c){return arguments.length?(a=c,u):a},u.quantiles=function(){return n.slice()},u.copy=function(){return DT().domain(e).range(t).unknown(a)},Kn.apply(u,arguments)}function zT(){var e=0,t=1,n=1,a=[.5],o=[0,1],u;function c(d){return d!=null&&d<=d?o[Ou(a,d,0,n)]:u}function f(){var d=-1;for(a=new Array(n);++d<n;)a[d]=((d+1)*t-(d-n)*e)/(n+1);return c}return c.domain=function(d){return arguments.length?([e,t]=d,e=+e,t=+t,f()):[e,t]},c.range=function(d){return arguments.length?(n=(o=Array.from(d)).length-1,f()):o.slice()},c.invertExtent=function(d){var h=o.indexOf(d);return h<0?[NaN,NaN]:h<1?[e,a[0]]:h>=n?[a[n-1],t]:[a[h-1],a[h]]},c.unknown=function(d){return arguments.length&&(u=d),c},c.thresholds=function(){return a.slice()},c.copy=function(){return zT().domain([e,t]).range(o).unknown(u)},Kn.apply(qa(c),arguments)}function PT(){var e=[.5],t=[0,1],n,a=1;function o(u){return u!=null&&u<=u?t[Ou(e,u,0,a)]:n}return o.domain=function(u){return arguments.length?(e=Array.from(u),a=Math.min(e.length,t.length-1),o):e.slice()},o.range=function(u){return arguments.length?(t=Array.from(u),a=Math.min(e.length,t.length-1),o):t.slice()},o.invertExtent=function(u){var c=t.indexOf(u);return[e[c-1],e[c]]},o.unknown=function(u){return arguments.length?(n=u,o):n},o.copy=function(){return PT().domain(e).range(t).unknown(n)},Kn.apply(o,arguments)}const Bg=new Date,Ug=new Date;function Et(e,t,n,a){function o(u){return e(u=arguments.length===0?new Date:new Date(+u)),u}return o.floor=u=>(e(u=new Date(+u)),u),o.ceil=u=>(e(u=new Date(u-1)),t(u,1),e(u),u),o.round=u=>{const c=o(u),f=o.ceil(u);return u-c<f-u?c:f},o.offset=(u,c)=>(t(u=new Date(+u),c==null?1:Math.floor(c)),u),o.range=(u,c,f)=>{const d=[];if(u=o.ceil(u),f=f==null?1:Math.floor(f),!(u<c)||!(f>0))return d;let h;do d.push(h=new Date(+u)),t(u,f),e(u);while(h<u&&u<c);return d},o.filter=u=>Et(c=>{if(c>=c)for(;e(c),!u(c);)c.setTime(c-1)},(c,f)=>{if(c>=c)if(f<0)for(;++f<=0;)for(;t(c,-1),!u(c););else for(;--f>=0;)for(;t(c,1),!u(c););}),n&&(o.count=(u,c)=>(Bg.setTime(+u),Ug.setTime(+c),e(Bg),e(Ug),Math.floor(n(Bg,Ug))),o.every=u=>(u=Math.floor(u),!isFinite(u)||!(u>0)?null:u>1?o.filter(a?c=>a(c)%u===0:c=>o.count(0,c)%u===0):o)),o}const nf=Et(()=>{},(e,t)=>{e.setTime(+e+t)},(e,t)=>t-e);nf.every=e=>(e=Math.floor(e),!isFinite(e)||!(e>0)?null:e>1?Et(t=>{t.setTime(Math.floor(t/e)*e)},(t,n)=>{t.setTime(+t+n*e)},(t,n)=>(n-t)/e):nf);nf.range;const Yr=1e3,In=Yr*60,Gr=In*60,Wr=Gr*24,r0=Wr*7,z2=Wr*30,Ig=Wr*365,di=Et(e=>{e.setTime(e-e.getMilliseconds())},(e,t)=>{e.setTime(+e+t*Yr)},(e,t)=>(t-e)/Yr,e=>e.getUTCSeconds());di.range;const a0=Et(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*Yr)},(e,t)=>{e.setTime(+e+t*In)},(e,t)=>(t-e)/In,e=>e.getMinutes());a0.range;const i0=Et(e=>{e.setUTCSeconds(0,0)},(e,t)=>{e.setTime(+e+t*In)},(e,t)=>(t-e)/In,e=>e.getUTCMinutes());i0.range;const o0=Et(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*Yr-e.getMinutes()*In)},(e,t)=>{e.setTime(+e+t*Gr)},(e,t)=>(t-e)/Gr,e=>e.getHours());o0.range;const l0=Et(e=>{e.setUTCMinutes(0,0,0)},(e,t)=>{e.setTime(+e+t*Gr)},(e,t)=>(t-e)/Gr,e=>e.getUTCHours());l0.range;const Cu=Et(e=>e.setHours(0,0,0,0),(e,t)=>e.setDate(e.getDate()+t),(e,t)=>(t-e-(t.getTimezoneOffset()-e.getTimezoneOffset())*In)/Wr,e=>e.getDate()-1);Cu.range;const Uf=Et(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/Wr,e=>e.getUTCDate()-1);Uf.range;const NT=Et(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/Wr,e=>Math.floor(e/Wr));NT.range;function Ti(e){return Et(t=>{t.setDate(t.getDate()-(t.getDay()+7-e)%7),t.setHours(0,0,0,0)},(t,n)=>{t.setDate(t.getDate()+n*7)},(t,n)=>(n-t-(n.getTimezoneOffset()-t.getTimezoneOffset())*In)/r0)}const If=Ti(0),rf=Ti(1),l7=Ti(2),u7=Ti(3),ko=Ti(4),s7=Ti(5),c7=Ti(6);If.range;rf.range;l7.range;u7.range;ko.range;s7.range;c7.range;function ji(e){return Et(t=>{t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+7-e)%7),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCDate(t.getUTCDate()+n*7)},(t,n)=>(n-t)/r0)}const qf=ji(0),af=ji(1),f7=ji(2),d7=ji(3),_o=ji(4),h7=ji(5),p7=ji(6);qf.range;af.range;f7.range;d7.range;_o.range;h7.range;p7.range;const u0=Et(e=>{e.setDate(1),e.setHours(0,0,0,0)},(e,t)=>{e.setMonth(e.getMonth()+t)},(e,t)=>t.getMonth()-e.getMonth()+(t.getFullYear()-e.getFullYear())*12,e=>e.getMonth());u0.range;const s0=Et(e=>{e.setUTCDate(1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCMonth(e.getUTCMonth()+t)},(e,t)=>t.getUTCMonth()-e.getUTCMonth()+(t.getUTCFullYear()-e.getUTCFullYear())*12,e=>e.getUTCMonth());s0.range;const Jr=Et(e=>{e.setMonth(0,1),e.setHours(0,0,0,0)},(e,t)=>{e.setFullYear(e.getFullYear()+t)},(e,t)=>t.getFullYear()-e.getFullYear(),e=>e.getFullYear());Jr.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:Et(t=>{t.setFullYear(Math.floor(t.getFullYear()/e)*e),t.setMonth(0,1),t.setHours(0,0,0,0)},(t,n)=>{t.setFullYear(t.getFullYear()+n*e)});Jr.range;const ea=Et(e=>{e.setUTCMonth(0,1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCFullYear(e.getUTCFullYear()+t)},(e,t)=>t.getUTCFullYear()-e.getUTCFullYear(),e=>e.getUTCFullYear());ea.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:Et(t=>{t.setUTCFullYear(Math.floor(t.getUTCFullYear()/e)*e),t.setUTCMonth(0,1),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCFullYear(t.getUTCFullYear()+n*e)});ea.range;function RT(e,t,n,a,o,u){const c=[[di,1,Yr],[di,5,5*Yr],[di,15,15*Yr],[di,30,30*Yr],[u,1,In],[u,5,5*In],[u,15,15*In],[u,30,30*In],[o,1,Gr],[o,3,3*Gr],[o,6,6*Gr],[o,12,12*Gr],[a,1,Wr],[a,2,2*Wr],[n,1,r0],[t,1,z2],[t,3,3*z2],[e,1,Ig]];function f(h,p,m){const y=p<h;y&&([h,p]=[p,h]);const b=m&&typeof m.range=="function"?m:d(h,p,m),A=b?b.range(h,+p+1):[];return y?A.reverse():A}function d(h,p,m){const y=Math.abs(p-h)/m,b=Yv(([,,w])=>w).right(c,y);if(b===c.length)return e.every(Rm(h/Ig,p/Ig,m));if(b===0)return nf.every(Math.max(Rm(h,p,m),1));const[A,E]=c[y/c[b-1][2]<c[b][2]/y?b-1:b];return A.every(E)}return[f,d]}const[g7,m7]=RT(ea,s0,qf,NT,l0,i0),[v7,y7]=RT(Jr,u0,If,Cu,o0,a0);function qg(e){if(0<=e.y&&e.y<100){var t=new Date(-1,e.m,e.d,e.H,e.M,e.S,e.L);return t.setFullYear(e.y),t}return new Date(e.y,e.m,e.d,e.H,e.M,e.S,e.L)}function Hg(e){if(0<=e.y&&e.y<100){var t=new Date(Date.UTC(-1,e.m,e.d,e.H,e.M,e.S,e.L));return t.setUTCFullYear(e.y),t}return new Date(Date.UTC(e.y,e.m,e.d,e.H,e.M,e.S,e.L))}function Wl(e,t,n){return{y:e,m:t,d:n,H:0,M:0,S:0,L:0}}function b7(e){var t=e.dateTime,n=e.date,a=e.time,o=e.periods,u=e.days,c=e.shortDays,f=e.months,d=e.shortMonths,h=Jl(o),p=eu(o),m=Jl(u),y=eu(u),b=Jl(c),A=eu(c),E=Jl(f),w=eu(f),j=Jl(d),M=eu(d),k={a:K,A:oe,b:ue,B:Ae,c:null,d:B2,e:B2,f:q7,g:W7,G:e9,H:B7,I:U7,j:I7,L:$T,m:H7,M:Y7,p:Ne,q:Ce,Q:q2,s:H2,S:G7,u:K7,U:X7,V:V7,w:F7,W:Z7,x:null,X:null,y:Q7,Y:J7,Z:t9,"%":I2},N={a:Te,A:Ge,b:Ie,B:qt,c:null,d:U2,e:U2,f:i9,g:g9,G:v9,H:n9,I:r9,j:a9,L:BT,m:o9,M:l9,p:Vt,q:Ft,Q:q2,s:H2,S:u9,u:s9,U:c9,V:f9,w:d9,W:h9,x:null,X:null,y:p9,Y:m9,Z:y9,"%":I2},D={a:le,A:te,b:ae,B:se,c:ge,d:$2,e:$2,f:N7,g:R2,G:N2,H:L2,I:L2,j:_7,L:P7,m:k7,M:D7,p:W,q:M7,Q:$7,s:L7,S:z7,u:A7,U:O7,V:T7,w:E7,W:j7,x:ve,X:$,y:R2,Y:N2,Z:C7,"%":R7};k.x=L(n,k),k.X=L(a,k),k.c=L(t,k),N.x=L(n,N),N.X=L(a,N),N.c=L(t,N);function L(ee,Se){return function(je){var z=[],Q=-1,H=0,X=ee.length,ne,re,ie;for(je instanceof Date||(je=new Date(+je));++Q<X;)ee.charCodeAt(Q)===37&&(z.push(ee.slice(H,Q)),(re=P2[ne=ee.charAt(++Q)])!=null?ne=ee.charAt(++Q):re=ne==="e"?" ":"0",(ie=Se[ne])&&(ne=ie(je,re)),z.push(ne),H=Q+1);return z.push(ee.slice(H,Q)),z.join("")}}function Y(ee,Se){return function(je){var z=Wl(1900,void 0,1),Q=F(z,ee,je+="",0),H,X;if(Q!=je.length)return null;if("Q"in z)return new Date(z.Q);if("s"in z)return new Date(z.s*1e3+("L"in z?z.L:0));if(Se&&!("Z"in z)&&(z.Z=0),"p"in z&&(z.H=z.H%12+z.p*12),z.m===void 0&&(z.m="q"in z?z.q:0),"V"in z){if(z.V<1||z.V>53)return null;"w"in z||(z.w=1),"Z"in z?(H=Hg(Wl(z.y,0,1)),X=H.getUTCDay(),H=X>4||X===0?af.ceil(H):af(H),H=Uf.offset(H,(z.V-1)*7),z.y=H.getUTCFullYear(),z.m=H.getUTCMonth(),z.d=H.getUTCDate()+(z.w+6)%7):(H=qg(Wl(z.y,0,1)),X=H.getDay(),H=X>4||X===0?rf.ceil(H):rf(H),H=Cu.offset(H,(z.V-1)*7),z.y=H.getFullYear(),z.m=H.getMonth(),z.d=H.getDate()+(z.w+6)%7)}else("W"in z||"U"in z)&&("w"in z||(z.w="u"in z?z.u%7:"W"in z?1:0),X="Z"in z?Hg(Wl(z.y,0,1)).getUTCDay():qg(Wl(z.y,0,1)).getDay(),z.m=0,z.d="W"in z?(z.w+6)%7+z.W*7-(X+5)%7:z.w+z.U*7-(X+6)%7);return"Z"in z?(z.H+=z.Z/100|0,z.M+=z.Z%100,Hg(z)):qg(z)}}function F(ee,Se,je,z){for(var Q=0,H=Se.length,X=je.length,ne,re;Q<H;){if(z>=X)return-1;if(ne=Se.charCodeAt(Q++),ne===37){if(ne=Se.charAt(Q++),re=D[ne in P2?Se.charAt(Q++):ne],!re||(z=re(ee,je,z))<0)return-1}else if(ne!=je.charCodeAt(z++))return-1}return z}function W(ee,Se,je){var z=h.exec(Se.slice(je));return z?(ee.p=p.get(z[0].toLowerCase()),je+z[0].length):-1}function le(ee,Se,je){var z=b.exec(Se.slice(je));return z?(ee.w=A.get(z[0].toLowerCase()),je+z[0].length):-1}function te(ee,Se,je){var z=m.exec(Se.slice(je));return z?(ee.w=y.get(z[0].toLowerCase()),je+z[0].length):-1}function ae(ee,Se,je){var z=j.exec(Se.slice(je));return z?(ee.m=M.get(z[0].toLowerCase()),je+z[0].length):-1}function se(ee,Se,je){var z=E.exec(Se.slice(je));return z?(ee.m=w.get(z[0].toLowerCase()),je+z[0].length):-1}function ge(ee,Se,je){return F(ee,t,Se,je)}function ve(ee,Se,je){return F(ee,n,Se,je)}function $(ee,Se,je){return F(ee,a,Se,je)}function K(ee){return c[ee.getDay()]}function oe(ee){return u[ee.getDay()]}function ue(ee){return d[ee.getMonth()]}function Ae(ee){return f[ee.getMonth()]}function Ne(ee){return o[+(ee.getHours()>=12)]}function Ce(ee){return 1+~~(ee.getMonth()/3)}function Te(ee){return c[ee.getUTCDay()]}function Ge(ee){return u[ee.getUTCDay()]}function Ie(ee){return d[ee.getUTCMonth()]}function qt(ee){return f[ee.getUTCMonth()]}function Vt(ee){return o[+(ee.getUTCHours()>=12)]}function Ft(ee){return 1+~~(ee.getUTCMonth()/3)}return{format:function(ee){var Se=L(ee+="",k);return Se.toString=function(){return ee},Se},parse:function(ee){var Se=Y(ee+="",!1);return Se.toString=function(){return ee},Se},utcFormat:function(ee){var Se=L(ee+="",N);return Se.toString=function(){return ee},Se},utcParse:function(ee){var Se=Y(ee+="",!0);return Se.toString=function(){return ee},Se}}}var P2={"-":"",_:" ",0:"0"},zt=/^\s*\d+/,x7=/^%/,w7=/[\\^$*+?|[\]().{}]/g;function Ue(e,t,n){var a=e<0?"-":"",o=(a?-e:e)+"",u=o.length;return a+(u<n?new Array(n-u+1).join(t)+o:o)}function S7(e){return e.replace(w7,"\\$&")}function Jl(e){return new RegExp("^(?:"+e.map(S7).join("|")+")","i")}function eu(e){return new Map(e.map((t,n)=>[t.toLowerCase(),n]))}function E7(e,t,n){var a=zt.exec(t.slice(n,n+1));return a?(e.w=+a[0],n+a[0].length):-1}function A7(e,t,n){var a=zt.exec(t.slice(n,n+1));return a?(e.u=+a[0],n+a[0].length):-1}function O7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.U=+a[0],n+a[0].length):-1}function T7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.V=+a[0],n+a[0].length):-1}function j7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.W=+a[0],n+a[0].length):-1}function N2(e,t,n){var a=zt.exec(t.slice(n,n+4));return a?(e.y=+a[0],n+a[0].length):-1}function R2(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.y=+a[0]+(+a[0]>68?1900:2e3),n+a[0].length):-1}function C7(e,t,n){var a=/^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n,n+6));return a?(e.Z=a[1]?0:-(a[2]+(a[3]||"00")),n+a[0].length):-1}function M7(e,t,n){var a=zt.exec(t.slice(n,n+1));return a?(e.q=a[0]*3-3,n+a[0].length):-1}function k7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.m=a[0]-1,n+a[0].length):-1}function $2(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.d=+a[0],n+a[0].length):-1}function _7(e,t,n){var a=zt.exec(t.slice(n,n+3));return a?(e.m=0,e.d=+a[0],n+a[0].length):-1}function L2(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.H=+a[0],n+a[0].length):-1}function D7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.M=+a[0],n+a[0].length):-1}function z7(e,t,n){var a=zt.exec(t.slice(n,n+2));return a?(e.S=+a[0],n+a[0].length):-1}function P7(e,t,n){var a=zt.exec(t.slice(n,n+3));return a?(e.L=+a[0],n+a[0].length):-1}function N7(e,t,n){var a=zt.exec(t.slice(n,n+6));return a?(e.L=Math.floor(a[0]/1e3),n+a[0].length):-1}function R7(e,t,n){var a=x7.exec(t.slice(n,n+1));return a?n+a[0].length:-1}function $7(e,t,n){var a=zt.exec(t.slice(n));return a?(e.Q=+a[0],n+a[0].length):-1}function L7(e,t,n){var a=zt.exec(t.slice(n));return a?(e.s=+a[0],n+a[0].length):-1}function B2(e,t){return Ue(e.getDate(),t,2)}function B7(e,t){return Ue(e.getHours(),t,2)}function U7(e,t){return Ue(e.getHours()%12||12,t,2)}function I7(e,t){return Ue(1+Cu.count(Jr(e),e),t,3)}function $T(e,t){return Ue(e.getMilliseconds(),t,3)}function q7(e,t){return $T(e,t)+"000"}function H7(e,t){return Ue(e.getMonth()+1,t,2)}function Y7(e,t){return Ue(e.getMinutes(),t,2)}function G7(e,t){return Ue(e.getSeconds(),t,2)}function K7(e){var t=e.getDay();return t===0?7:t}function X7(e,t){return Ue(If.count(Jr(e)-1,e),t,2)}function LT(e){var t=e.getDay();return t>=4||t===0?ko(e):ko.ceil(e)}function V7(e,t){return e=LT(e),Ue(ko.count(Jr(e),e)+(Jr(e).getDay()===4),t,2)}function F7(e){return e.getDay()}function Z7(e,t){return Ue(rf.count(Jr(e)-1,e),t,2)}function Q7(e,t){return Ue(e.getFullYear()%100,t,2)}function W7(e,t){return e=LT(e),Ue(e.getFullYear()%100,t,2)}function J7(e,t){return Ue(e.getFullYear()%1e4,t,4)}function e9(e,t){var n=e.getDay();return e=n>=4||n===0?ko(e):ko.ceil(e),Ue(e.getFullYear()%1e4,t,4)}function t9(e){var t=e.getTimezoneOffset();return(t>0?"-":(t*=-1,"+"))+Ue(t/60|0,"0",2)+Ue(t%60,"0",2)}function U2(e,t){return Ue(e.getUTCDate(),t,2)}function n9(e,t){return Ue(e.getUTCHours(),t,2)}function r9(e,t){return Ue(e.getUTCHours()%12||12,t,2)}function a9(e,t){return Ue(1+Uf.count(ea(e),e),t,3)}function BT(e,t){return Ue(e.getUTCMilliseconds(),t,3)}function i9(e,t){return BT(e,t)+"000"}function o9(e,t){return Ue(e.getUTCMonth()+1,t,2)}function l9(e,t){return Ue(e.getUTCMinutes(),t,2)}function u9(e,t){return Ue(e.getUTCSeconds(),t,2)}function s9(e){var t=e.getUTCDay();return t===0?7:t}function c9(e,t){return Ue(qf.count(ea(e)-1,e),t,2)}function UT(e){var t=e.getUTCDay();return t>=4||t===0?_o(e):_o.ceil(e)}function f9(e,t){return e=UT(e),Ue(_o.count(ea(e),e)+(ea(e).getUTCDay()===4),t,2)}function d9(e){return e.getUTCDay()}function h9(e,t){return Ue(af.count(ea(e)-1,e),t,2)}function p9(e,t){return Ue(e.getUTCFullYear()%100,t,2)}function g9(e,t){return e=UT(e),Ue(e.getUTCFullYear()%100,t,2)}function m9(e,t){return Ue(e.getUTCFullYear()%1e4,t,4)}function v9(e,t){var n=e.getUTCDay();return e=n>=4||n===0?_o(e):_o.ceil(e),Ue(e.getUTCFullYear()%1e4,t,4)}function y9(){return"+0000"}function I2(){return"%"}function q2(e){return+e}function H2(e){return Math.floor(+e/1e3)}var yo,IT,qT;b9({dateTime:"%x, %X",date:"%-m/%-d/%Y",time:"%-I:%M:%S %p",periods:["AM","PM"],days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],shortDays:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],months:["January","February","March","April","May","June","July","August","September","October","November","December"],shortMonths:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]});function b9(e){return yo=b7(e),IT=yo.format,yo.parse,qT=yo.utcFormat,yo.utcParse,yo}function x9(e){return new Date(e)}function w9(e){return e instanceof Date?+e:+new Date(+e)}function c0(e,t,n,a,o,u,c,f,d,h){var p=Zv(),m=p.invert,y=p.domain,b=h(".%L"),A=h(":%S"),E=h("%I:%M"),w=h("%I %p"),j=h("%a %d"),M=h("%b %d"),k=h("%B"),N=h("%Y");function D(L){return(d(L)<L?b:f(L)<L?A:c(L)<L?E:u(L)<L?w:a(L)<L?o(L)<L?j:M:n(L)<L?k:N)(L)}return p.invert=function(L){return new Date(m(L))},p.domain=function(L){return arguments.length?y(Array.from(L,w9)):y().map(x9)},p.ticks=function(L){var Y=y();return e(Y[0],Y[Y.length-1],L??10)},p.tickFormat=function(L,Y){return Y==null?D:h(Y)},p.nice=function(L){var Y=y();return(!L||typeof L.range!="function")&&(L=t(Y[0],Y[Y.length-1],L??10)),L?y(CT(Y,L)):p},p.copy=function(){return ju(p,c0(e,t,n,a,o,u,c,f,d,h))},p}function S9(){return Kn.apply(c0(v7,y7,Jr,u0,If,Cu,o0,a0,di,IT).domain([new Date(2e3,0,1),new Date(2e3,0,2)]),arguments)}function E9(){return Kn.apply(c0(g7,m7,ea,s0,qf,Uf,l0,i0,di,qT).domain([Date.UTC(2e3,0,1),Date.UTC(2e3,0,2)]),arguments)}function Hf(){var e=0,t=1,n,a,o,u,c=Wt,f=!1,d;function h(m){return m==null||isNaN(m=+m)?d:c(o===0?.5:(m=(u(m)-n)*o,f?Math.max(0,Math.min(1,m)):m))}h.domain=function(m){return arguments.length?([e,t]=m,n=u(e=+e),a=u(t=+t),o=n===a?0:1/(a-n),h):[e,t]},h.clamp=function(m){return arguments.length?(f=!!m,h):f},h.interpolator=function(m){return arguments.length?(c=m,h):c};function p(m){return function(y){var b,A;return arguments.length?([b,A]=y,c=m(b,A),h):[c(0),c(1)]}}return h.range=p(Lo),h.rangeRound=p(Fv),h.unknown=function(m){return arguments.length?(d=m,h):d},function(m){return u=m,n=m(e),a=m(t),o=n===a?0:1/(a-n),h}}function Ha(e,t){return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown())}function HT(){var e=qa(Hf()(Wt));return e.copy=function(){return Ha(e,HT())},aa.apply(e,arguments)}function YT(){var e=Jv(Hf()).domain([1,10]);return e.copy=function(){return Ha(e,YT()).base(e.base())},aa.apply(e,arguments)}function GT(){var e=e0(Hf());return e.copy=function(){return Ha(e,GT()).constant(e.constant())},aa.apply(e,arguments)}function f0(){var e=t0(Hf());return e.copy=function(){return Ha(e,f0()).exponent(e.exponent())},aa.apply(e,arguments)}function A9(){return f0.apply(null,arguments).exponent(.5)}function KT(){var e=[],t=Wt;function n(a){if(a!=null&&!isNaN(a=+a))return t((Ou(e,a,1)-1)/(e.length-1))}return n.domain=function(a){if(!arguments.length)return e.slice();e=[];for(let o of a)o!=null&&!isNaN(o=+o)&&e.push(o);return e.sort($a),n},n.interpolator=function(a){return arguments.length?(t=a,n):t},n.range=function(){return e.map((a,o)=>t(o/(e.length-1)))},n.quantiles=function(a){return Array.from({length:a+1},(o,u)=>s5(e,u/a))},n.copy=function(){return KT(t).domain(e)},aa.apply(n,arguments)}function Yf(){var e=0,t=.5,n=1,a=1,o,u,c,f,d,h=Wt,p,m=!1,y;function b(E){return isNaN(E=+E)?y:(E=.5+((E=+p(E))-u)*(a*E<a*u?f:d),h(m?Math.max(0,Math.min(1,E)):E))}b.domain=function(E){return arguments.length?([e,t,n]=E,o=p(e=+e),u=p(t=+t),c=p(n=+n),f=o===u?0:.5/(u-o),d=u===c?0:.5/(c-u),a=u<o?-1:1,b):[e,t,n]},b.clamp=function(E){return arguments.length?(m=!!E,b):m},b.interpolator=function(E){return arguments.length?(h=E,b):h};function A(E){return function(w){var j,M,k;return arguments.length?([j,M,k]=w,h=R5(E,[j,M,k]),b):[h(0),h(.5),h(1)]}}return b.range=A(Lo),b.rangeRound=A(Fv),b.unknown=function(E){return arguments.length?(y=E,b):y},function(E){return p=E,o=E(e),u=E(t),c=E(n),f=o===u?0:.5/(u-o),d=u===c?0:.5/(c-u),a=u<o?-1:1,b}}function XT(){var e=qa(Yf()(Wt));return e.copy=function(){return Ha(e,XT())},aa.apply(e,arguments)}function VT(){var e=Jv(Yf()).domain([.1,1,10]);return e.copy=function(){return Ha(e,VT()).base(e.base())},aa.apply(e,arguments)}function FT(){var e=e0(Yf());return e.copy=function(){return Ha(e,FT()).constant(e.constant())},aa.apply(e,arguments)}function d0(){var e=t0(Yf());return e.copy=function(){return Ha(e,d0()).exponent(e.exponent())},aa.apply(e,arguments)}function O9(){return d0.apply(null,arguments).exponent(.5)}const au=Object.freeze(Object.defineProperty({__proto__:null,scaleBand:Kv,scaleDiverging:XT,scaleDivergingLog:VT,scaleDivergingPow:d0,scaleDivergingSqrt:O9,scaleDivergingSymlog:FT,scaleIdentity:jT,scaleImplicit:$m,scaleLinear:TT,scaleLog:MT,scaleOrdinal:Gv,scalePoint:d5,scalePow:n0,scaleQuantile:DT,scaleQuantize:zT,scaleRadial:_T,scaleSequential:HT,scaleSequentialLog:YT,scaleSequentialPow:f0,scaleSequentialQuantile:KT,scaleSequentialSqrt:A9,scaleSequentialSymlog:GT,scaleSqrt:i7,scaleSymlog:kT,scaleThreshold:PT,scaleTime:S9,scaleUtc:E9,tickFormat:OT},Symbol.toStringTag,{value:"Module"}));var Ya=e=>e.chartData,T9=G([Ya],e=>{var t=e.chartData!=null?e.chartData.length-1:0;return{chartData:e.chartData,computedData:e.computedData,dataEndIndex:t,dataStartIndex:0}}),h0=(e,t,n,a)=>a?T9(e):Ya(e);function xi(e){if(Array.isArray(e)&&e.length===2){var[t,n]=e;if(cn(t)&&cn(n))return!0}return!1}function Y2(e,t,n){return n?e:[Math.min(e[0],t[0]),Math.max(e[1],t[1])]}function ZT(e,t){if(t&&typeof e!="function"&&Array.isArray(e)&&e.length===2){var[n,a]=e,o,u;if(cn(n))o=n;else if(typeof n=="function")return;if(cn(a))u=a;else if(typeof a=="function")return;var c=[o,u];if(xi(c))return c}}function j9(e,t,n){if(!(!n&&t==null)){if(typeof e=="function"&&t!=null)try{var a=e(t,n);if(xi(a))return Y2(a,t,n)}catch{}if(Array.isArray(e)&&e.length===2){var[o,u]=e,c,f;if(o==="auto")t!=null&&(c=Math.min(...t));else if(we(o))c=o;else if(typeof o=="function")try{t!=null&&(c=o(t?.[0]))}catch{}else if(typeof o=="string"&&MS.test(o)){var d=MS.exec(o);if(d==null||t==null)c=void 0;else{var h=+d[1];c=t[0]-h}}else c=t?.[0];if(u==="auto")t!=null&&(f=Math.max(...t));else if(we(u))f=u;else if(typeof u=="function")try{t!=null&&(f=u(t?.[1]))}catch{}else if(typeof u=="string"&&kS.test(u)){var p=kS.exec(u);if(p==null||t==null)f=void 0;else{var m=+p[1];f=t[1]+m}}else f=t?.[1];var y=[c,f];if(xi(y))return t==null?y:Y2(y,t,n)}}}var Bo=1e9,C9={precision:20,rounding:4,toExpNeg:-7,toExpPos:21,LN10:"2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"},g0,ot=!0,Yn="[DecimalError] ",vi=Yn+"Invalid argument: ",p0=Yn+"Exponent out of range: ",Uo=Math.floor,ci=Math.pow,M9=/^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,Sn,_t=1e7,tt=7,QT=9007199254740991,of=Uo(QT/tt),ce={};ce.absoluteValue=ce.abs=function(){var e=new this.constructor(this);return e.s&&(e.s=1),e};ce.comparedTo=ce.cmp=function(e){var t,n,a,o,u=this;if(e=new u.constructor(e),u.s!==e.s)return u.s||-e.s;if(u.e!==e.e)return u.e>e.e^u.s<0?1:-1;for(a=u.d.length,o=e.d.length,t=0,n=a<o?a:o;t<n;++t)if(u.d[t]!==e.d[t])return u.d[t]>e.d[t]^u.s<0?1:-1;return a===o?0:a>o^u.s<0?1:-1};ce.decimalPlaces=ce.dp=function(){var e=this,t=e.d.length-1,n=(t-e.e)*tt;if(t=e.d[t],t)for(;t%10==0;t/=10)n--;return n<0?0:n};ce.dividedBy=ce.div=function(e){return Vr(this,new this.constructor(e))};ce.dividedToIntegerBy=ce.idiv=function(e){var t=this,n=t.constructor;return Je(Vr(t,new n(e),0,1),n.precision)};ce.equals=ce.eq=function(e){return!this.cmp(e)};ce.exponent=function(){return bt(this)};ce.greaterThan=ce.gt=function(e){return this.cmp(e)>0};ce.greaterThanOrEqualTo=ce.gte=function(e){return this.cmp(e)>=0};ce.isInteger=ce.isint=function(){return this.e>this.d.length-2};ce.isNegative=ce.isneg=function(){return this.s<0};ce.isPositive=ce.ispos=function(){return this.s>0};ce.isZero=function(){return this.s===0};ce.lessThan=ce.lt=function(e){return this.cmp(e)<0};ce.lessThanOrEqualTo=ce.lte=function(e){return this.cmp(e)<1};ce.logarithm=ce.log=function(e){var t,n=this,a=n.constructor,o=a.precision,u=o+5;if(e===void 0)e=new a(10);else if(e=new a(e),e.s<1||e.eq(Sn))throw Error(Yn+"NaN");if(n.s<1)throw Error(Yn+(n.s?"NaN":"-Infinity"));return n.eq(Sn)?new a(0):(ot=!1,t=Vr(vu(n,u),vu(e,u),u),ot=!0,Je(t,o))};ce.minus=ce.sub=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?ej(t,e):WT(t,(e.s=-e.s,e))};ce.modulo=ce.mod=function(e){var t,n=this,a=n.constructor,o=a.precision;if(e=new a(e),!e.s)throw Error(Yn+"NaN");return n.s?(ot=!1,t=Vr(n,e,0,1).times(e),ot=!0,n.minus(t)):Je(new a(n),o)};ce.naturalExponential=ce.exp=function(){return JT(this)};ce.naturalLogarithm=ce.ln=function(){return vu(this)};ce.negated=ce.neg=function(){var e=new this.constructor(this);return e.s=-e.s||0,e};ce.plus=ce.add=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?WT(t,e):ej(t,(e.s=-e.s,e))};ce.precision=ce.sd=function(e){var t,n,a,o=this;if(e!==void 0&&e!==!!e&&e!==1&&e!==0)throw Error(vi+e);if(t=bt(o)+1,a=o.d.length-1,n=a*tt+1,a=o.d[a],a){for(;a%10==0;a/=10)n--;for(a=o.d[0];a>=10;a/=10)n++}return e&&t>n?t:n};ce.squareRoot=ce.sqrt=function(){var e,t,n,a,o,u,c,f=this,d=f.constructor;if(f.s<1){if(!f.s)return new d(0);throw Error(Yn+"NaN")}for(e=bt(f),ot=!1,o=Math.sqrt(+f),o==0||o==1/0?(t=gr(f.d),(t.length+e)%2==0&&(t+="0"),o=Math.sqrt(t),e=Uo((e+1)/2)-(e<0||e%2),o==1/0?t="5e"+e:(t=o.toExponential(),t=t.slice(0,t.indexOf("e")+1)+e),a=new d(t)):a=new d(o.toString()),n=d.precision,o=c=n+3;;)if(u=a,a=u.plus(Vr(f,u,c+2)).times(.5),gr(u.d).slice(0,c)===(t=gr(a.d)).slice(0,c)){if(t=t.slice(c-3,c+1),o==c&&t=="4999"){if(Je(u,n+1,0),u.times(u).eq(f)){a=u;break}}else if(t!="9999")break;c+=4}return ot=!0,Je(a,n)};ce.times=ce.mul=function(e){var t,n,a,o,u,c,f,d,h,p=this,m=p.constructor,y=p.d,b=(e=new m(e)).d;if(!p.s||!e.s)return new m(0);for(e.s*=p.s,n=p.e+e.e,d=y.length,h=b.length,d<h&&(u=y,y=b,b=u,c=d,d=h,h=c),u=[],c=d+h,a=c;a--;)u.push(0);for(a=h;--a>=0;){for(t=0,o=d+a;o>a;)f=u[o]+b[a]*y[o-a-1]+t,u[o--]=f%_t|0,t=f/_t|0;u[o]=(u[o]+t)%_t|0}for(;!u[--c];)u.pop();return t?++n:u.shift(),e.d=u,e.e=n,ot?Je(e,m.precision):e};ce.toDecimalPlaces=ce.todp=function(e,t){var n=this,a=n.constructor;return n=new a(n),e===void 0?n:(wr(e,0,Bo),t===void 0?t=a.rounding:wr(t,0,8),Je(n,e+bt(n)+1,t))};ce.toExponential=function(e,t){var n,a=this,o=a.constructor;return e===void 0?n=wi(a,!0):(wr(e,0,Bo),t===void 0?t=o.rounding:wr(t,0,8),a=Je(new o(a),e+1,t),n=wi(a,!0,e+1)),n};ce.toFixed=function(e,t){var n,a,o=this,u=o.constructor;return e===void 0?wi(o):(wr(e,0,Bo),t===void 0?t=u.rounding:wr(t,0,8),a=Je(new u(o),e+bt(o)+1,t),n=wi(a.abs(),!1,e+bt(a)+1),o.isneg()&&!o.isZero()?"-"+n:n)};ce.toInteger=ce.toint=function(){var e=this,t=e.constructor;return Je(new t(e),bt(e)+1,t.rounding)};ce.toNumber=function(){return+this};ce.toPower=ce.pow=function(e){var t,n,a,o,u,c,f=this,d=f.constructor,h=12,p=+(e=new d(e));if(!e.s)return new d(Sn);if(f=new d(f),!f.s){if(e.s<1)throw Error(Yn+"Infinity");return f}if(f.eq(Sn))return f;if(a=d.precision,e.eq(Sn))return Je(f,a);if(t=e.e,n=e.d.length-1,c=t>=n,u=f.s,c){if((n=p<0?-p:p)<=QT){for(o=new d(Sn),t=Math.ceil(a/tt+4),ot=!1;n%2&&(o=o.times(f),K2(o.d,t)),n=Uo(n/2),n!==0;)f=f.times(f),K2(f.d,t);return ot=!0,e.s<0?new d(Sn).div(o):Je(o,a)}}else if(u<0)throw Error(Yn+"NaN");return u=u<0&&e.d[Math.max(t,n)]&1?-1:1,f.s=1,ot=!1,o=e.times(vu(f,a+h)),ot=!0,o=JT(o),o.s=u,o};ce.toPrecision=function(e,t){var n,a,o=this,u=o.constructor;return e===void 0?(n=bt(o),a=wi(o,n<=u.toExpNeg||n>=u.toExpPos)):(wr(e,1,Bo),t===void 0?t=u.rounding:wr(t,0,8),o=Je(new u(o),e,t),n=bt(o),a=wi(o,e<=n||n<=u.toExpNeg,e)),a};ce.toSignificantDigits=ce.tosd=function(e,t){var n=this,a=n.constructor;return e===void 0?(e=a.precision,t=a.rounding):(wr(e,1,Bo),t===void 0?t=a.rounding:wr(t,0,8)),Je(new a(n),e,t)};ce.toString=ce.valueOf=ce.val=ce.toJSON=ce[Symbol.for("nodejs.util.inspect.custom")]=function(){var e=this,t=bt(e),n=e.constructor;return wi(e,t<=n.toExpNeg||t>=n.toExpPos)};function WT(e,t){var n,a,o,u,c,f,d,h,p=e.constructor,m=p.precision;if(!e.s||!t.s)return t.s||(t=new p(e)),ot?Je(t,m):t;if(d=e.d,h=t.d,c=e.e,o=t.e,d=d.slice(),u=c-o,u){for(u<0?(a=d,u=-u,f=h.length):(a=h,o=c,f=d.length),c=Math.ceil(m/tt),f=c>f?c+1:f+1,u>f&&(u=f,a.length=1),a.reverse();u--;)a.push(0);a.reverse()}for(f=d.length,u=h.length,f-u<0&&(u=f,a=h,h=d,d=a),n=0;u;)n=(d[--u]=d[u]+h[u]+n)/_t|0,d[u]%=_t;for(n&&(d.unshift(n),++o),f=d.length;d[--f]==0;)d.pop();return t.d=d,t.e=o,ot?Je(t,m):t}function wr(e,t,n){if(e!==~~e||e<t||e>n)throw Error(vi+e)}function gr(e){var t,n,a,o=e.length-1,u="",c=e[0];if(o>0){for(u+=c,t=1;t<o;t++)a=e[t]+"",n=tt-a.length,n&&(u+=za(n)),u+=a;c=e[t],a=c+"",n=tt-a.length,n&&(u+=za(n))}else if(c===0)return"0";for(;c%10===0;)c/=10;return u+c}var Vr=(function(){function e(a,o){var u,c=0,f=a.length;for(a=a.slice();f--;)u=a[f]*o+c,a[f]=u%_t|0,c=u/_t|0;return c&&a.unshift(c),a}function t(a,o,u,c){var f,d;if(u!=c)d=u>c?1:-1;else for(f=d=0;f<u;f++)if(a[f]!=o[f]){d=a[f]>o[f]?1:-1;break}return d}function n(a,o,u){for(var c=0;u--;)a[u]-=c,c=a[u]<o[u]?1:0,a[u]=c*_t+a[u]-o[u];for(;!a[0]&&a.length>1;)a.shift()}return function(a,o,u,c){var f,d,h,p,m,y,b,A,E,w,j,M,k,N,D,L,Y,F,W=a.constructor,le=a.s==o.s?1:-1,te=a.d,ae=o.d;if(!a.s)return new W(a);if(!o.s)throw Error(Yn+"Division by zero");for(d=a.e-o.e,Y=ae.length,D=te.length,b=new W(le),A=b.d=[],h=0;ae[h]==(te[h]||0);)++h;if(ae[h]>(te[h]||0)&&--d,u==null?M=u=W.precision:c?M=u+(bt(a)-bt(o))+1:M=u,M<0)return new W(0);if(M=M/tt+2|0,h=0,Y==1)for(p=0,ae=ae[0],M++;(h<D||p)&&M--;h++)k=p*_t+(te[h]||0),A[h]=k/ae|0,p=k%ae|0;else{for(p=_t/(ae[0]+1)|0,p>1&&(ae=e(ae,p),te=e(te,p),Y=ae.length,D=te.length),N=Y,E=te.slice(0,Y),w=E.length;w<Y;)E[w++]=0;F=ae.slice(),F.unshift(0),L=ae[0],ae[1]>=_t/2&&++L;do p=0,f=t(ae,E,Y,w),f<0?(j=E[0],Y!=w&&(j=j*_t+(E[1]||0)),p=j/L|0,p>1?(p>=_t&&(p=_t-1),m=e(ae,p),y=m.length,w=E.length,f=t(m,E,y,w),f==1&&(p--,n(m,Y<y?F:ae,y))):(p==0&&(f=p=1),m=ae.slice()),y=m.length,y<w&&m.unshift(0),n(E,m,w),f==-1&&(w=E.length,f=t(ae,E,Y,w),f<1&&(p++,n(E,Y<w?F:ae,w))),w=E.length):f===0&&(p++,E=[0]),A[h++]=p,f&&E[0]?E[w++]=te[N]||0:(E=[te[N]],w=1);while((N++<D||E[0]!==void 0)&&M--)}return A[0]||A.shift(),b.e=d,Je(b,c?u+bt(b)+1:u)}})();function JT(e,t){var n,a,o,u,c,f,d=0,h=0,p=e.constructor,m=p.precision;if(bt(e)>16)throw Error(p0+bt(e));if(!e.s)return new p(Sn);for(ot=!1,f=m,c=new p(.03125);e.abs().gte(.1);)e=e.times(c),h+=5;for(a=Math.log(ci(2,h))/Math.LN10*2+5|0,f+=a,n=o=u=new p(Sn),p.precision=f;;){if(o=Je(o.times(e),f),n=n.times(++d),c=u.plus(Vr(o,n,f)),gr(c.d).slice(0,f)===gr(u.d).slice(0,f)){for(;h--;)u=Je(u.times(u),f);return p.precision=m,t==null?(ot=!0,Je(u,m)):u}u=c}}function bt(e){for(var t=e.e*tt,n=e.d[0];n>=10;n/=10)t++;return t}function Yg(e,t,n){if(t>e.LN10.sd())throw ot=!0,n&&(e.precision=n),Error(Yn+"LN10 precision limit exceeded");return Je(new e(e.LN10),t)}function za(e){for(var t="";e--;)t+="0";return t}function vu(e,t){var n,a,o,u,c,f,d,h,p,m=1,y=10,b=e,A=b.d,E=b.constructor,w=E.precision;if(b.s<1)throw Error(Yn+(b.s?"NaN":"-Infinity"));if(b.eq(Sn))return new E(0);if(t==null?(ot=!1,h=w):h=t,b.eq(10))return t==null&&(ot=!0),Yg(E,h);if(h+=y,E.precision=h,n=gr(A),a=n.charAt(0),u=bt(b),Math.abs(u)<15e14){for(;a<7&&a!=1||a==1&&n.charAt(1)>3;)b=b.times(e),n=gr(b.d),a=n.charAt(0),m++;u=bt(b),a>1?(b=new E("0."+n),u++):b=new E(a+"."+n.slice(1))}else return d=Yg(E,h+2,w).times(u+""),b=vu(new E(a+"."+n.slice(1)),h-y).plus(d),E.precision=w,t==null?(ot=!0,Je(b,w)):b;for(f=c=b=Vr(b.minus(Sn),b.plus(Sn),h),p=Je(b.times(b),h),o=3;;){if(c=Je(c.times(p),h),d=f.plus(Vr(c,new E(o),h)),gr(d.d).slice(0,h)===gr(f.d).slice(0,h))return f=f.times(2),u!==0&&(f=f.plus(Yg(E,h+2,w).times(u+""))),f=Vr(f,new E(m),h),E.precision=w,t==null?(ot=!0,Je(f,w)):f;f=d,o+=2}}function G2(e,t){var n,a,o;for((n=t.indexOf("."))>-1&&(t=t.replace(".","")),(a=t.search(/e/i))>0?(n<0&&(n=a),n+=+t.slice(a+1),t=t.substring(0,a)):n<0&&(n=t.length),a=0;t.charCodeAt(a)===48;)++a;for(o=t.length;t.charCodeAt(o-1)===48;)--o;if(t=t.slice(a,o),t){if(o-=a,n=n-a-1,e.e=Uo(n/tt),e.d=[],a=(n+1)%tt,n<0&&(a+=tt),a<o){for(a&&e.d.push(+t.slice(0,a)),o-=tt;a<o;)e.d.push(+t.slice(a,a+=tt));t=t.slice(a),a=tt-t.length}else a-=o;for(;a--;)t+="0";if(e.d.push(+t),ot&&(e.e>of||e.e<-of))throw Error(p0+n)}else e.s=0,e.e=0,e.d=[0];return e}function Je(e,t,n){var a,o,u,c,f,d,h,p,m=e.d;for(c=1,u=m[0];u>=10;u/=10)c++;if(a=t-c,a<0)a+=tt,o=t,h=m[p=0];else{if(p=Math.ceil((a+1)/tt),u=m.length,p>=u)return e;for(h=u=m[p],c=1;u>=10;u/=10)c++;a%=tt,o=a-tt+c}if(n!==void 0&&(u=ci(10,c-o-1),f=h/u%10|0,d=t<0||m[p+1]!==void 0||h%u,d=n<4?(f||d)&&(n==0||n==(e.s<0?3:2)):f>5||f==5&&(n==4||d||n==6&&(a>0?o>0?h/ci(10,c-o):0:m[p-1])%10&1||n==(e.s<0?8:7))),t<1||!m[0])return d?(u=bt(e),m.length=1,t=t-u-1,m[0]=ci(10,(tt-t%tt)%tt),e.e=Uo(-t/tt)||0):(m.length=1,m[0]=e.e=e.s=0),e;if(a==0?(m.length=p,u=1,p--):(m.length=p+1,u=ci(10,tt-a),m[p]=o>0?(h/ci(10,c-o)%ci(10,o)|0)*u:0),d)for(;;)if(p==0){(m[0]+=u)==_t&&(m[0]=1,++e.e);break}else{if(m[p]+=u,m[p]!=_t)break;m[p--]=0,u=1}for(a=m.length;m[--a]===0;)m.pop();if(ot&&(e.e>of||e.e<-of))throw Error(p0+bt(e));return e}function ej(e,t){var n,a,o,u,c,f,d,h,p,m,y=e.constructor,b=y.precision;if(!e.s||!t.s)return t.s?t.s=-t.s:t=new y(e),ot?Je(t,b):t;if(d=e.d,m=t.d,a=t.e,h=e.e,d=d.slice(),c=h-a,c){for(p=c<0,p?(n=d,c=-c,f=m.length):(n=m,a=h,f=d.length),o=Math.max(Math.ceil(b/tt),f)+2,c>o&&(c=o,n.length=1),n.reverse(),o=c;o--;)n.push(0);n.reverse()}else{for(o=d.length,f=m.length,p=o<f,p&&(f=o),o=0;o<f;o++)if(d[o]!=m[o]){p=d[o]<m[o];break}c=0}for(p&&(n=d,d=m,m=n,t.s=-t.s),f=d.length,o=m.length-f;o>0;--o)d[f++]=0;for(o=m.length;o>c;){if(d[--o]<m[o]){for(u=o;u&&d[--u]===0;)d[u]=_t-1;--d[u],d[o]+=_t}d[o]-=m[o]}for(;d[--f]===0;)d.pop();for(;d[0]===0;d.shift())--a;return d[0]?(t.d=d,t.e=a,ot?Je(t,b):t):new y(0)}function wi(e,t,n){var a,o=bt(e),u=gr(e.d),c=u.length;return t?(n&&(a=n-c)>0?u=u.charAt(0)+"."+u.slice(1)+za(a):c>1&&(u=u.charAt(0)+"."+u.slice(1)),u=u+(o<0?"e":"e+")+o):o<0?(u="0."+za(-o-1)+u,n&&(a=n-c)>0&&(u+=za(a))):o>=c?(u+=za(o+1-c),n&&(a=n-o-1)>0&&(u=u+"."+za(a))):((a=o+1)<c&&(u=u.slice(0,a)+"."+u.slice(a)),n&&(a=n-c)>0&&(o+1===c&&(u+="."),u+=za(a))),e.s<0?"-"+u:u}function K2(e,t){if(e.length>t)return e.length=t,!0}function tj(e){var t,n,a;function o(u){var c=this;if(!(c instanceof o))return new o(u);if(c.constructor=o,u instanceof o){c.s=u.s,c.e=u.e,c.d=(u=u.d)?u.slice():u;return}if(typeof u=="number"){if(u*0!==0)throw Error(vi+u);if(u>0)c.s=1;else if(u<0)u=-u,c.s=-1;else{c.s=0,c.e=0,c.d=[0];return}if(u===~~u&&u<1e7){c.e=0,c.d=[u];return}return G2(c,u.toString())}else if(typeof u!="string")throw Error(vi+u);if(u.charCodeAt(0)===45?(u=u.slice(1),c.s=-1):c.s=1,M9.test(u))G2(c,u);else throw Error(vi+u)}if(o.prototype=ce,o.ROUND_UP=0,o.ROUND_DOWN=1,o.ROUND_CEIL=2,o.ROUND_FLOOR=3,o.ROUND_HALF_UP=4,o.ROUND_HALF_DOWN=5,o.ROUND_HALF_EVEN=6,o.ROUND_HALF_CEIL=7,o.ROUND_HALF_FLOOR=8,o.clone=tj,o.config=o.set=k9,e===void 0&&(e={}),e)for(a=["precision","rounding","toExpNeg","toExpPos","LN10"],t=0;t<a.length;)e.hasOwnProperty(n=a[t++])||(e[n]=this[n]);return o.config(e),o}function k9(e){if(!e||typeof e!="object")throw Error(Yn+"Object expected");var t,n,a,o=["precision",1,Bo,"rounding",0,8,"toExpNeg",-1/0,0,"toExpPos",0,1/0];for(t=0;t<o.length;t+=3)if((a=e[n=o[t]])!==void 0)if(Uo(a)===a&&a>=o[t+1]&&a<=o[t+2])this[n]=a;else throw Error(vi+n+": "+a);if((a=e[n="LN10"])!==void 0)if(a==Math.LN10)this[n]=new this(a);else throw Error(vi+n+": "+a);return this}var g0=tj(C9);Sn=new g0(1);const Ve=g0;var _9=e=>e,nj={},rj=e=>e===nj,X2=e=>function t(){return arguments.length===0||arguments.length===1&&rj(arguments.length<=0?void 0:arguments[0])?t:e(...arguments)},aj=(e,t)=>e===1?t:X2(function(){for(var n=arguments.length,a=new Array(n),o=0;o<n;o++)a[o]=arguments[o];var u=a.filter(c=>c!==nj).length;return u>=e?t(...a):aj(e-u,X2(function(){for(var c=arguments.length,f=new Array(c),d=0;d<c;d++)f[d]=arguments[d];var h=a.map(p=>rj(p)?f.shift():p);return t(...h,...f)}))}),Gf=e=>aj(e.length,e),Im=(e,t)=>{for(var n=[],a=e;a<t;++a)n[a-e]=a;return n},D9=Gf((e,t)=>Array.isArray(t)?t.map(e):Object.keys(t).map(n=>t[n]).map(e)),z9=function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];if(!n.length)return _9;var o=n.reverse(),u=o[0],c=o.slice(1);return function(){return c.reduce((f,d)=>d(f),u(...arguments))}},qm=e=>Array.isArray(e)?e.reverse():e.split("").reverse().join(""),ij=e=>{var t=null,n=null;return function(){for(var a=arguments.length,o=new Array(a),u=0;u<a;u++)o[u]=arguments[u];return t&&o.every((c,f)=>{var d;return c===((d=t)===null||d===void 0?void 0:d[f])})||(t=o,n=e(...o)),n}};function oj(e){var t;return e===0?t=1:t=Math.floor(new Ve(e).abs().log(10).toNumber())+1,t}function lj(e,t,n){for(var a=new Ve(e),o=0,u=[];a.lt(t)&&o<1e5;)u.push(a.toNumber()),a=a.add(n),o++;return u}Gf((e,t,n)=>{var a=+e,o=+t;return a+n*(o-a)});Gf((e,t,n)=>{var a=t-+e;return a=a||1/0,(n-e)/a});Gf((e,t,n)=>{var a=t-+e;return a=a||1/0,Math.max(0,Math.min(1,(n-e)/a))});var uj=e=>{var[t,n]=e,[a,o]=[t,n];return t>n&&([a,o]=[n,t]),[a,o]},sj=(e,t,n)=>{if(e.lte(0))return new Ve(0);var a=oj(e.toNumber()),o=new Ve(10).pow(a),u=e.div(o),c=a!==1?.05:.1,f=new Ve(Math.ceil(u.div(c).toNumber())).add(n).mul(c),d=f.mul(o);return t?new Ve(d.toNumber()):new Ve(Math.ceil(d.toNumber()))},P9=(e,t,n)=>{var a=new Ve(1),o=new Ve(e);if(!o.isint()&&n){var u=Math.abs(e);u<1?(a=new Ve(10).pow(oj(e)-1),o=new Ve(Math.floor(o.div(a).toNumber())).mul(a)):u>1&&(o=new Ve(Math.floor(e)))}else e===0?o=new Ve(Math.floor((t-1)/2)):n||(o=new Ve(Math.floor(e)));var c=Math.floor((t-1)/2),f=z9(D9(d=>o.add(new Ve(d-c).mul(a)).toNumber()),Im);return f(0,t)},cj=function(t,n,a,o){var u=arguments.length>4&&arguments[4]!==void 0?arguments[4]:0;if(!Number.isFinite((n-t)/(a-1)))return{step:new Ve(0),tickMin:new Ve(0),tickMax:new Ve(0)};var c=sj(new Ve(n).sub(t).div(a-1),o,u),f;t<=0&&n>=0?f=new Ve(0):(f=new Ve(t).add(n).div(2),f=f.sub(new Ve(f).mod(c)));var d=Math.ceil(f.sub(t).div(c).toNumber()),h=Math.ceil(new Ve(n).sub(f).div(c).toNumber()),p=d+h+1;return p>a?cj(t,n,a,o,u+1):(p<a&&(h=n>0?h+(a-p):h,d=n>0?d:d+(a-p)),{step:c,tickMin:f.sub(new Ve(d).mul(c)),tickMax:f.add(new Ve(h).mul(c))})};function N9(e){var[t,n]=e,a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:6,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,u=Math.max(a,2),[c,f]=uj([t,n]);if(c===-1/0||f===1/0){var d=f===1/0?[c,...Im(0,a-1).map(()=>1/0)]:[...Im(0,a-1).map(()=>-1/0),f];return t>n?qm(d):d}if(c===f)return P9(c,a,o);var{step:h,tickMin:p,tickMax:m}=cj(c,f,u,o,0),y=lj(p,m.add(new Ve(.1).mul(h)),h);return t>n?qm(y):y}function R9(e,t){var[n,a]=e,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,[u,c]=uj([n,a]);if(u===-1/0||c===1/0)return[n,a];if(u===c)return[u];var f=Math.max(t,2),d=sj(new Ve(c).sub(u).div(f-1),o,0),h=[...lj(new Ve(u),new Ve(c),d),c];return o===!1&&(h=h.map(p=>Math.round(p))),n>a?qm(h):h}var $9=ij(N9),L9=ij(R9),B9=e=>e.rootProps.barCategoryGap,Kf=e=>e.rootProps.stackOffset,m0=e=>e.options.chartName,v0=e=>e.rootProps.syncId,fj=e=>e.rootProps.syncMethod,y0=e=>e.options.eventEmitter,Ir={allowDuplicatedCategory:!0,angleAxisId:0,reversed:!1,scale:"auto",tick:!0,type:"category"},xn={allowDataOverflow:!1,allowDuplicatedCategory:!0,radiusAxisId:0,scale:"auto",tick:!0,tickCount:5,type:"number"},Xf=(e,t)=>{if(!(!e||!t))return e!=null&&e.reversed?[t[1],t[0]]:t},U9={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:!1,dataKey:void 0,domain:void 0,id:Ir.angleAxisId,includeHidden:!1,name:void 0,reversed:Ir.reversed,scale:Ir.scale,tick:Ir.tick,tickCount:void 0,ticks:void 0,type:Ir.type,unit:void 0},I9={allowDataOverflow:xn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:xn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:xn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:xn.scale,tick:xn.tick,tickCount:xn.tickCount,ticks:void 0,type:xn.type,unit:void 0},q9={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:Ir.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:Ir.angleAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:Ir.scale,tick:Ir.tick,tickCount:void 0,ticks:void 0,type:"number",unit:void 0},H9={allowDataOverflow:xn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:xn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:xn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:xn.scale,tick:xn.tick,tickCount:xn.tickCount,ticks:void 0,type:"category",unit:void 0},b0=(e,t)=>e.polarAxis.angleAxis[t]!=null?e.polarAxis.angleAxis[t]:e.layout.layoutType==="radial"?q9:U9,x0=(e,t)=>e.polarAxis.radiusAxis[t]!=null?e.polarAxis.radiusAxis[t]:e.layout.layoutType==="radial"?H9:I9,Vf=e=>e.polarOptions,w0=G([na,ra,It],kP),dj=G([Vf,w0],(e,t)=>{if(e!=null)return Ba(e.innerRadius,t,0)}),hj=G([Vf,w0],(e,t)=>{if(e!=null)return Ba(e.outerRadius,t,t*.8)}),Y9=e=>{if(e==null)return[0,0];var{startAngle:t,endAngle:n}=e;return[t,n]},pj=G([Vf],Y9);G([b0,pj],Xf);var gj=G([w0,dj,hj],(e,t,n)=>{if(!(e==null||t==null||n==null))return[t,n]});G([x0,gj],Xf);var mj=G([rt,Vf,dj,hj,na,ra],(e,t,n,a,o,u)=>{if(!(e!=="centric"&&e!=="radial"||t==null||n==null||a==null)){var{cx:c,cy:f,startAngle:d,endAngle:h}=t;return{cx:Ba(c,o,o/2),cy:Ba(f,u,u/2),innerRadius:n,outerRadius:a,startAngle:d,endAngle:h,clockWise:!1}}}),At=(e,t)=>t,Ff=(e,t,n)=>n;function vj(e){return e?.id}var Ot=e=>{var t=rt(e);return t==="horizontal"?"xAxis":t==="vertical"?"yAxis":t==="centric"?"angleAxis":"radiusAxis"},Io=e=>e.tooltip.settings.axisId,Tt=e=>{var t=Ot(e),n=Io(e);return Mu(e,t,n)},yj=G([Tt],e=>e?.dataKey);function bj(e,t,n){var{chartData:a=[]}=t,{allowDuplicatedCategory:o,dataKey:u}=n,c=new Map;return e.forEach(f=>{var d,h=(d=f.data)!==null&&d!==void 0?d:a;if(!(h==null||h.length===0)){var p=vj(f);h.forEach((m,y)=>{var b=u==null||o?y:String(Jt(m,u,null)),A=Jt(m,f.dataKey,0),E;c.has(b)?E=c.get(b):E={},Object.assign(E,{[p]:A}),c.set(b,E)})}}),Array.from(c.values())}function S0(e){return e.stackId!=null&&e.dataKey!=null}var Zf=(e,t)=>e===t?!0:e==null||t==null?!1:e[0]===t[0]&&e[1]===t[1];function Qf(e,t){return Array.isArray(e)&&Array.isArray(t)&&e.length===0&&t.length===0?!0:e===t}function V2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function lf(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?V2(Object(n),!0).forEach(function(a){G9(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):V2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function G9(e,t,n){return(t=K9(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function K9(e){var t=X9(e,"string");return typeof t=="symbol"?t:t+""}function X9(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Hm=[0,"auto"],yn={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:void 0,height:30,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"bottom",padding:{left:0,right:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"category",unit:void 0},xj=(e,t)=>e.cartesianAxis.xAxis[t],ia=(e,t)=>{var n=xj(e,t);return n??yn},bn={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:Hm,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"left",padding:{top:0,bottom:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"number",unit:void 0,width:Au},wj=(e,t)=>e.cartesianAxis.yAxis[t],oa=(e,t)=>{var n=wj(e,t);return n??bn},V9={domain:[0,"auto"],includeHidden:!1,reversed:!1,allowDataOverflow:!1,allowDuplicatedCategory:!1,dataKey:void 0,id:0,name:"",range:[64,64],scale:"auto",type:"number",unit:""},E0=(e,t)=>{var n=e.cartesianAxis.zAxis[t];return n??V9},en=(e,t,n)=>{switch(t){case"xAxis":return ia(e,n);case"yAxis":return oa(e,n);case"zAxis":return E0(e,n);case"angleAxis":return b0(e,n);case"radiusAxis":return x0(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},F9=(e,t,n)=>{switch(t){case"xAxis":return ia(e,n);case"yAxis":return oa(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},Mu=(e,t,n)=>{switch(t){case"xAxis":return ia(e,n);case"yAxis":return oa(e,n);case"angleAxis":return b0(e,n);case"radiusAxis":return x0(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},Sj=e=>e.graphicalItems.cartesianItems.some(t=>t.type==="bar")||e.graphicalItems.polarItems.some(t=>t.type==="radialBar");function Ej(e,t){return n=>{switch(e){case"xAxis":return"xAxisId"in n&&n.xAxisId===t;case"yAxis":return"yAxisId"in n&&n.yAxisId===t;case"zAxis":return"zAxisId"in n&&n.zAxisId===t;case"angleAxis":return"angleAxisId"in n&&n.angleAxisId===t;case"radiusAxis":return"radiusAxisId"in n&&n.radiusAxisId===t;default:return!1}}}var Aj=e=>e.graphicalItems.cartesianItems,Z9=G([At,Ff],Ej),Oj=(e,t,n)=>e.filter(n).filter(a=>t?.includeHidden===!0?!0:!a.hide),ku=G([Aj,en,Z9],Oj,{memoizeOptions:{resultEqualityCheck:Qf}}),Tj=G([ku],e=>e.filter(t=>t.type==="area"||t.type==="bar").filter(S0)),jj=e=>e.filter(t=>!("stackId"in t)||t.stackId===void 0),Q9=G([ku],jj),Cj=e=>e.map(t=>t.data).filter(Boolean).flat(1),W9=G([ku],Cj,{memoizeOptions:{resultEqualityCheck:Qf}}),Mj=(e,t)=>{var{chartData:n=[],dataStartIndex:a,dataEndIndex:o}=t;return e.length>0?e:n.slice(a,o+1)},A0=G([W9,h0],Mj),kj=(e,t,n)=>t?.dataKey!=null?e.map(a=>({value:Jt(a,t.dataKey)})):n.length>0?n.map(a=>a.dataKey).flatMap(a=>e.map(o=>({value:Jt(o,a)}))):e.map(a=>({value:a})),Wf=G([A0,en,ku],kj);function _j(e,t){switch(e){case"xAxis":return t.direction==="x";case"yAxis":return t.direction==="y";default:return!1}}function _c(e){if(xr(e)||e instanceof Date){var t=Number(e);if(cn(t))return t}}function F2(e){if(Array.isArray(e)){var t=[_c(e[0]),_c(e[1])];return xi(t)?t:void 0}var n=_c(e);if(n!=null)return[n,n]}function qo(e){return e.map(_c).filter(dR)}function J9(e,t,n){return!n||typeof t!="number"||ir(t)?[]:n.length?qo(n.flatMap(a=>{var o=Jt(e,a.dataKey),u,c;if(Array.isArray(o)?[u,c]=o:u=c=o,!(!cn(u)||!cn(c)))return[t-u,t+c]})):[]}var e$=G([Tj,h0,Tt],bj),Dj=(e,t,n)=>{var a={},o=t.reduce((u,c)=>(c.stackId==null||(u[c.stackId]==null&&(u[c.stackId]=[]),u[c.stackId].push(c)),u),a);return Object.fromEntries(Object.entries(o).map(u=>{var[c,f]=u,d=f.map(vj);return[c,{stackedData:GP(e,d,n),graphicalItems:f}]}))},t$=G([e$,Tj,Kf],Dj),zj=(e,t,n,a)=>{var{dataStartIndex:o,dataEndIndex:u}=t;if(a==null&&n!=="zAxis"){var c=VP(e,o,u);if(!(c!=null&&c[0]===0&&c[1]===0))return c}},n$=G([en],e=>e.allowDataOverflow),O0=e=>{var t;if(e==null||!("domain"in e))return Hm;if(e.domain!=null)return e.domain;if(e.ticks!=null){if(e.type==="number"){var n=qo(e.ticks);return[Math.min(...n),Math.max(...n)]}if(e.type==="category")return e.ticks.map(String)}return(t=e?.domain)!==null&&t!==void 0?t:Hm},Pj=G([en],O0),Nj=G([Pj,n$],ZT),r$=G([t$,Ya,At,Nj],zj,{memoizeOptions:{resultEqualityCheck:Zf}}),T0=e=>e.errorBars,a$=(e,t,n)=>e.flatMap(a=>t[a.id]).filter(Boolean).filter(a=>_j(n,a)),uf=function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];var o=n.filter(Boolean);if(o.length!==0){var u=o.flat(),c=Math.min(...u),f=Math.max(...u);return[c,f]}},Rj=(e,t,n,a,o)=>{var u,c;if(n.length>0&&e.forEach(f=>{n.forEach(d=>{var h,p,m=(h=a[d.id])===null||h===void 0?void 0:h.filter(j=>_j(o,j)),y=Jt(f,(p=t.dataKey)!==null&&p!==void 0?p:d.dataKey),b=J9(f,y,m);if(b.length>=2){var A=Math.min(...b),E=Math.max(...b);(u==null||A<u)&&(u=A),(c==null||E>c)&&(c=E)}var w=F2(y);w!=null&&(u=u==null?w[0]:Math.min(u,w[0]),c=c==null?w[1]:Math.max(c,w[1]))})}),t?.dataKey!=null&&e.forEach(f=>{var d=F2(Jt(f,t.dataKey));d!=null&&(u=u==null?d[0]:Math.min(u,d[0]),c=c==null?d[1]:Math.max(c,d[1]))}),cn(u)&&cn(c))return[u,c]},i$=G([A0,en,Q9,T0,At],Rj,{memoizeOptions:{resultEqualityCheck:Zf}});function o$(e){var{value:t}=e;if(xr(t)||t instanceof Date)return t}var l$=(e,t,n)=>{var a=e.map(o$).filter(o=>o!=null);return n&&(t.dataKey==null||t.allowDuplicatedCategory&&lO(a))?gT(0,e.length):t.allowDuplicatedCategory?a:Array.from(new Set(a))},$j=e=>e.referenceElements.dots,Ho=(e,t,n)=>e.filter(a=>a.ifOverflow==="extendDomain").filter(a=>t==="xAxis"?a.xAxisId===n:a.yAxisId===n),u$=G([$j,At,Ff],Ho),Lj=e=>e.referenceElements.areas,s$=G([Lj,At,Ff],Ho),Bj=e=>e.referenceElements.lines,c$=G([Bj,At,Ff],Ho),Uj=(e,t)=>{var n=qo(e.map(a=>t==="xAxis"?a.x:a.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},f$=G(u$,At,Uj),Ij=(e,t)=>{var n=qo(e.flatMap(a=>[t==="xAxis"?a.x1:a.y1,t==="xAxis"?a.x2:a.y2]));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},d$=G([s$,At],Ij),qj=(e,t)=>{var n=qo(e.map(a=>t==="xAxis"?a.x:a.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},h$=G(c$,At,qj),p$=G(f$,h$,d$,(e,t,n)=>uf(e,n,t)),Hj=(e,t,n,a,o,u,c,f)=>{if(n!=null)return n;var d=c==="vertical"&&f==="xAxis"||c==="horizontal"&&f==="yAxis",h=d?uf(a,u,o):uf(u,o);return j9(t,h,e.allowDataOverflow)},g$=G([en,Pj,Nj,r$,i$,p$,rt,At],Hj,{memoizeOptions:{resultEqualityCheck:Zf}}),m$=[0,1],Yj=(e,t,n,a,o,u,c)=>{if(!((e==null||n==null||n.length===0)&&c===void 0)){var{dataKey:f,type:d}=e,h=Ia(t,u);return h&&f==null?gT(0,n.length):d==="category"?l$(a,e,h):o==="expand"?m$:c}},j0=G([en,rt,A0,Wf,Kf,At,g$],Yj),Gj=(e,t,n,a,o)=>{if(e!=null){var{scale:u,type:c}=e;if(u==="auto")return t==="radial"&&o==="radiusAxis"?"band":t==="radial"&&o==="angleAxis"?"linear":c==="category"&&a&&(a.indexOf("LineChart")>=0||a.indexOf("AreaChart")>=0||a.indexOf("ComposedChart")>=0&&!n)?"point":c==="category"?"band":"linear";if(typeof u=="string"){var f="scale".concat(_v(u));return f in au?f:"point"}}},_u=G([en,rt,Sj,m0,At],Gj);function v$(e){if(e!=null){if(e in au)return au[e]();var t="scale".concat(_v(e));if(t in au)return au[t]()}}function C0(e,t,n,a){if(!(n==null||a==null)){if(typeof e.scale=="function")return e.scale.copy().domain(n).range(a);var o=v$(t);if(o!=null){var u=o.domain(n).range(a);return IP(u),u}}}var Kj=(e,t,n)=>{var a=O0(t);if(!(n!=="auto"&&n!=="linear")){if(t!=null&&t.tickCount&&Array.isArray(a)&&(a[0]==="auto"||a[1]==="auto")&&xi(e))return $9(e,t.tickCount,t.allowDecimals);if(t!=null&&t.tickCount&&t.type==="number"&&xi(e))return L9(e,t.tickCount,t.allowDecimals)}},M0=G([j0,Mu,_u],Kj),Xj=(e,t,n,a)=>{if(a!=="angleAxis"&&e?.type==="number"&&xi(t)&&Array.isArray(n)&&n.length>0){var o=t[0],u=n[0],c=t[1],f=n[n.length-1];return[Math.min(o,u),Math.max(c,f)]}return t},y$=G([en,j0,M0,At],Xj),b$=G(Wf,en,(e,t)=>{if(!(!t||t.type!=="number")){var n=1/0,a=Array.from(qo(e.map(f=>f.value))).sort((f,d)=>f-d);if(a.length<2)return 1/0;var o=a[a.length-1]-a[0];if(o===0)return 1/0;for(var u=0;u<a.length-1;u++){var c=a[u+1]-a[u];n=Math.min(n,c)}return n/o}}),Vj=G(b$,rt,B9,It,(e,t,n,a)=>a,(e,t,n,a,o)=>{if(!cn(e))return 0;var u=t==="vertical"?a.height:a.width;if(o==="gap")return e*u/2;if(o==="no-gap"){var c=Ba(n,e*u),f=e*u/2;return f-c-(f-c)/u*c}return 0}),x$=(e,t)=>{var n=ia(e,t);return n==null||typeof n.padding!="string"?0:Vj(e,"xAxis",t,n.padding)},w$=(e,t)=>{var n=oa(e,t);return n==null||typeof n.padding!="string"?0:Vj(e,"yAxis",t,n.padding)},S$=G(ia,x$,(e,t)=>{var n,a;if(e==null)return{left:0,right:0};var{padding:o}=e;return typeof o=="string"?{left:t,right:t}:{left:((n=o.left)!==null&&n!==void 0?n:0)+t,right:((a=o.right)!==null&&a!==void 0?a:0)+t}}),E$=G(oa,w$,(e,t)=>{var n,a;if(e==null)return{top:0,bottom:0};var{padding:o}=e;return typeof o=="string"?{top:t,bottom:t}:{top:((n=o.top)!==null&&n!==void 0?n:0)+t,bottom:((a=o.bottom)!==null&&a!==void 0?a:0)+t}}),A$=G([It,S$,Rf,Nf,(e,t,n)=>n],(e,t,n,a,o)=>{var{padding:u}=a;return o?[u.left,n.width-u.right]:[e.left+t.left,e.left+e.width-t.right]}),O$=G([It,rt,E$,Rf,Nf,(e,t,n)=>n],(e,t,n,a,o,u)=>{var{padding:c}=o;return u?[a.height-c.bottom,c.top]:t==="horizontal"?[e.top+e.height-n.bottom,e.top+n.top]:[e.top+n.top,e.top+e.height-n.bottom]}),Du=(e,t,n,a)=>{var o;switch(t){case"xAxis":return A$(e,n,a);case"yAxis":return O$(e,n,a);case"zAxis":return(o=E0(e,n))===null||o===void 0?void 0:o.range;case"angleAxis":return pj(e);case"radiusAxis":return gj(e,n);default:return}},Fj=G([en,Du],Xf),Yo=G([en,_u,y$,Fj],C0);G([ku,T0,At],a$);function Zj(e,t){return e.id<t.id?-1:e.id>t.id?1:0}var Jf=(e,t)=>t,ed=(e,t,n)=>n,T$=G(zf,Jf,ed,(e,t,n)=>e.filter(a=>a.orientation===t).filter(a=>a.mirror===n).sort(Zj)),j$=G(Pf,Jf,ed,(e,t,n)=>e.filter(a=>a.orientation===t).filter(a=>a.mirror===n).sort(Zj)),Qj=(e,t)=>({width:e.width,height:t.height}),C$=(e,t)=>{var n=typeof t.width=="number"?t.width:Au;return{width:n,height:e.height}},M$=G(It,ia,Qj),k$=(e,t,n)=>{switch(t){case"top":return e.top;case"bottom":return n-e.bottom;default:return 0}},_$=(e,t,n)=>{switch(t){case"left":return e.left;case"right":return n-e.right;default:return 0}},D$=G(ra,It,T$,Jf,ed,(e,t,n,a,o)=>{var u={},c;return n.forEach(f=>{var d=Qj(t,f);c==null&&(c=k$(t,a,e));var h=a==="top"&&!o||a==="bottom"&&o;u[f.id]=c-Number(h)*d.height,c+=(h?-1:1)*d.height}),u}),z$=G(na,It,j$,Jf,ed,(e,t,n,a,o)=>{var u={},c;return n.forEach(f=>{var d=C$(t,f);c==null&&(c=_$(t,a,e));var h=a==="left"&&!o||a==="right"&&o;u[f.id]=c-Number(h)*d.width,c+=(h?-1:1)*d.width}),u}),P$=(e,t)=>{var n=ia(e,t);if(n!=null)return D$(e,n.orientation,n.mirror)},N$=G([It,ia,P$,(e,t)=>t],(e,t,n,a)=>{if(t!=null){var o=n?.[a];return o==null?{x:e.left,y:0}:{x:e.left,y:o}}}),R$=(e,t)=>{var n=oa(e,t);if(n!=null)return z$(e,n.orientation,n.mirror)},$$=G([It,oa,R$,(e,t)=>t],(e,t,n,a)=>{if(t!=null){var o=n?.[a];return o==null?{x:0,y:e.top}:{x:o,y:e.top}}}),L$=G(It,oa,(e,t)=>{var n=typeof t.width=="number"?t.width:Au;return{width:n,height:e.height}}),Wj=(e,t,n,a)=>{if(n!=null){var{allowDuplicatedCategory:o,type:u,dataKey:c}=n,f=Ia(e,a),d=t.map(h=>h.value);if(c&&f&&u==="category"&&o&&lO(d))return d}},k0=G([rt,Wf,en,At],Wj),Jj=(e,t,n,a)=>{if(!(n==null||n.dataKey==null)){var{type:o,scale:u}=n,c=Ia(e,a);if(c&&(o==="number"||u!=="auto"))return t.map(f=>f.value)}},_0=G([rt,Wf,Mu,At],Jj),Z2=G([rt,F9,_u,Yo,k0,_0,Du,M0,At],(e,t,n,a,o,u,c,f,d)=>{if(t==null)return null;var h=Ia(e,d);return{angle:t.angle,interval:t.interval,minTickGap:t.minTickGap,orientation:t.orientation,tick:t.tick,tickCount:t.tickCount,tickFormatter:t.tickFormatter,ticks:t.ticks,type:t.type,unit:t.unit,axisType:d,categoricalDomain:u,duplicateDomain:o,isCategorical:h,niceTicks:f,range:c,realScaleType:n,scale:a}}),B$=(e,t,n,a,o,u,c,f,d)=>{if(!(t==null||a==null)){var h=Ia(e,d),{type:p,ticks:m,tickCount:y}=t,b=n==="scaleBand"&&typeof a.bandwidth=="function"?a.bandwidth()/2:2,A=p==="category"&&a.bandwidth?a.bandwidth()/b:0;A=d==="angleAxis"&&u!=null&&u.length>=2?Un(u[0]-u[1])*2*A:A;var E=m||o;if(E){var w=E.map((j,M)=>{var k=c?c.indexOf(j):j;return{index:M,coordinate:a(k)+A,value:j,offset:A}});return w.filter(j=>!ir(j.coordinate))}return h&&f?f.map((j,M)=>({coordinate:a(j)+A,value:j,index:M,offset:A})):a.ticks?a.ticks(y).map(j=>({coordinate:a(j)+A,value:j,offset:A})):a.domain().map((j,M)=>({coordinate:a(j)+A,value:c?c[j]:j,index:M,offset:A}))}},eC=G([rt,Mu,_u,Yo,M0,Du,k0,_0,At],B$),U$=(e,t,n,a,o,u,c)=>{if(!(t==null||n==null||a==null||a[0]===a[1])){var f=Ia(e,c),{tickCount:d}=t,h=0;return h=c==="angleAxis"&&a?.length>=2?Un(a[0]-a[1])*2*h:h,f&&u?u.map((p,m)=>({coordinate:n(p)+h,value:p,index:m,offset:h})):n.ticks?n.ticks(d).map(p=>({coordinate:n(p)+h,value:p,offset:h})):n.domain().map((p,m)=>({coordinate:n(p)+h,value:o?o[p]:p,index:m,offset:h}))}},tC=G([rt,Mu,Yo,Du,k0,_0,At],U$),nC=G(en,Yo,(e,t)=>{if(!(e==null||t==null))return lf(lf({},e),{},{scale:t})}),I$=G([en,_u,j0,Fj],C0);G((e,t,n)=>E0(e,n),I$,(e,t)=>{if(!(e==null||t==null))return lf(lf({},e),{},{scale:t})});var q$=G([rt,zf,Pf],(e,t,n)=>{switch(e){case"horizontal":return t.some(a=>a.reversed)?"right-to-left":"left-to-right";case"vertical":return n.some(a=>a.reversed)?"bottom-to-top":"top-to-bottom";case"centric":case"radial":return"left-to-right";default:return}}),rC=e=>e.options.defaultTooltipEventType,aC=e=>e.options.validateTooltipEventTypes;function iC(e,t,n){if(e==null)return t;var a=e?"axis":"item";return n==null?t:n.includes(a)?a:t}function D0(e,t){var n=rC(e),a=aC(e);return iC(t,n,a)}function H$(e){return me(t=>D0(t,e))}var oC=(e,t)=>{var n,a=Number(t);if(!(ir(a)||t==null))return a>=0?e==null||(n=e[a])===null||n===void 0?void 0:n.value:void 0},Y$=e=>e.tooltip.settings,Na={active:!1,index:null,dataKey:void 0,coordinate:void 0},G$={itemInteraction:{click:Na,hover:Na},axisInteraction:{click:Na,hover:Na},keyboardInteraction:Na,syncInteraction:{active:!1,index:null,dataKey:void 0,label:void 0,coordinate:void 0,sourceViewBox:void 0},tooltipItemPayloads:[],settings:{shared:void 0,trigger:"hover",axisId:0,active:!1,defaultIndex:void 0}},lC=On({name:"tooltip",initialState:G$,reducers:{addTooltipEntrySettings:{reducer(e,t){e.tooltipItemPayloads.push(t.payload)},prepare:Qt()},removeTooltipEntrySettings:{reducer(e,t){var n=Xr(e).tooltipItemPayloads.indexOf(t.payload);n>-1&&e.tooltipItemPayloads.splice(n,1)},prepare:Qt()},setTooltipSettingsState(e,t){e.settings=t.payload},setActiveMouseOverItemIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.itemInteraction.hover.active=!0,e.itemInteraction.hover.index=t.payload.activeIndex,e.itemInteraction.hover.dataKey=t.payload.activeDataKey,e.itemInteraction.hover.coordinate=t.payload.activeCoordinate},mouseLeaveChart(e){e.itemInteraction.hover.active=!1,e.axisInteraction.hover.active=!1},mouseLeaveItem(e){e.itemInteraction.hover.active=!1},setActiveClickItemIndex(e,t){e.syncInteraction.active=!1,e.itemInteraction.click.active=!0,e.keyboardInteraction.active=!1,e.itemInteraction.click.index=t.payload.activeIndex,e.itemInteraction.click.dataKey=t.payload.activeDataKey,e.itemInteraction.click.coordinate=t.payload.activeCoordinate},setMouseOverAxisIndex(e,t){e.syncInteraction.active=!1,e.axisInteraction.hover.active=!0,e.keyboardInteraction.active=!1,e.axisInteraction.hover.index=t.payload.activeIndex,e.axisInteraction.hover.dataKey=t.payload.activeDataKey,e.axisInteraction.hover.coordinate=t.payload.activeCoordinate},setMouseClickAxisIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.axisInteraction.click.active=!0,e.axisInteraction.click.index=t.payload.activeIndex,e.axisInteraction.click.dataKey=t.payload.activeDataKey,e.axisInteraction.click.coordinate=t.payload.activeCoordinate},setSyncInteraction(e,t){e.syncInteraction=t.payload},setKeyboardInteraction(e,t){e.keyboardInteraction.active=t.payload.active,e.keyboardInteraction.index=t.payload.activeIndex,e.keyboardInteraction.coordinate=t.payload.activeCoordinate,e.keyboardInteraction.dataKey=t.payload.activeDataKey}}}),{addTooltipEntrySettings:K$,removeTooltipEntrySettings:X$,setTooltipSettingsState:V$,setActiveMouseOverItemIndex:F$,mouseLeaveItem:$K,mouseLeaveChart:uC,setActiveClickItemIndex:LK,setMouseOverAxisIndex:sC,setMouseClickAxisIndex:Z$,setSyncInteraction:Ym,setKeyboardInteraction:Gm}=lC.actions,Q$=lC.reducer;function Q2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function gc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Q2(Object(n),!0).forEach(function(a){W$(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Q2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function W$(e,t,n){return(t=J$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function J$(e){var t=eL(e,"string");return typeof t=="symbol"?t:t+""}function eL(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function tL(e,t,n){return t==="axis"?n==="click"?e.axisInteraction.click:e.axisInteraction.hover:n==="click"?e.itemInteraction.click:e.itemInteraction.hover}function nL(e){return e.index!=null}var cC=(e,t,n,a)=>{if(t==null)return Na;var o=tL(e,t,n);if(o==null)return Na;if(o.active)return o;if(e.keyboardInteraction.active)return e.keyboardInteraction;if(e.syncInteraction.active&&e.syncInteraction.index!=null)return e.syncInteraction;var u=e.settings.active===!0;if(nL(o)){if(u)return gc(gc({},o),{},{active:!0})}else if(a!=null)return{active:!0,coordinate:void 0,dataKey:void 0,index:a};return gc(gc({},Na),{},{coordinate:o.coordinate})},z0=(e,t)=>{var n=e?.index;if(n==null)return null;var a=Number(n);if(!cn(a))return n;var o=0,u=1/0;return t.length>0&&(u=t.length-1),String(Math.max(o,Math.min(a,u)))},fC=(e,t,n,a,o,u,c,f)=>{if(!(u==null||f==null)){var d=c[0],h=d==null?void 0:f(d.positions,u);if(h!=null)return h;var p=o?.[Number(u)];if(p)switch(n){case"horizontal":return{x:p.coordinate,y:(a.top+t)/2};default:return{x:(a.left+e)/2,y:p.coordinate}}}},dC=(e,t,n,a)=>{if(t==="axis")return e.tooltipItemPayloads;if(e.tooltipItemPayloads.length===0)return[];var o;return n==="hover"?o=e.itemInteraction.hover.dataKey:o=e.itemInteraction.click.dataKey,o==null&&a!=null?[e.tooltipItemPayloads[0]]:e.tooltipItemPayloads.filter(u=>{var c;return((c=u.settings)===null||c===void 0?void 0:c.dataKey)===o})},zu=e=>e.options.tooltipPayloadSearcher,Go=e=>e.tooltip;function W2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function J2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?W2(Object(n),!0).forEach(function(a){rL(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):W2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function rL(e,t,n){return(t=aL(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function aL(e){var t=iL(e,"string");return typeof t=="symbol"?t:t+""}function iL(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function oL(e,t){return e??t}var hC=(e,t,n,a,o,u,c)=>{if(!(t==null||u==null)){var{chartData:f,computedData:d,dataStartIndex:h,dataEndIndex:p}=n,m=[];return e.reduce((y,b)=>{var A,{dataDefinedOnItem:E,settings:w}=b,j=oL(E,f),M=Array.isArray(j)?XO(j,h,p):j,k=(A=w?.dataKey)!==null&&A!==void 0?A:a,N=w?.nameKey,D;if(a&&Array.isArray(M)&&!Array.isArray(M[0])&&c==="axis"?D=uO(M,a,o):D=u(M,t,d,N),Array.isArray(D))D.forEach(Y=>{var F=J2(J2({},w),{},{name:Y.name,unit:Y.unit,color:void 0,fill:void 0});y.push(_S({tooltipEntrySettings:F,dataKey:Y.dataKey,payload:Y.payload,value:Jt(Y.payload,Y.dataKey),name:Y.name}))});else{var L;y.push(_S({tooltipEntrySettings:w,dataKey:k,payload:D,value:Jt(D,k),name:(L=Jt(D,N))!==null&&L!==void 0?L:w?.name}))}return y},m)}},P0=G([Tt,rt,Sj,m0,Ot],Gj),lL=G([e=>e.graphicalItems.cartesianItems,e=>e.graphicalItems.polarItems],(e,t)=>[...e,...t]),uL=G([Ot,Io],Ej),Pu=G([lL,Tt,uL],Oj,{memoizeOptions:{resultEqualityCheck:Qf}}),sL=G([Pu],e=>e.filter(S0)),cL=G([Pu],Cj,{memoizeOptions:{resultEqualityCheck:Qf}}),Ko=G([cL,Ya],Mj),fL=G([sL,Ya,Tt],bj),N0=G([Ko,Tt,Pu],kj),pC=G([Tt],O0),dL=G([Tt],e=>e.allowDataOverflow),gC=G([pC,dL],ZT),hL=G([Pu],e=>e.filter(S0)),pL=G([fL,hL,Kf],Dj),gL=G([pL,Ya,Ot,gC],zj),mL=G([Pu],jj),vL=G([Ko,Tt,mL,T0,Ot],Rj,{memoizeOptions:{resultEqualityCheck:Zf}}),yL=G([$j,Ot,Io],Ho),bL=G([yL,Ot],Uj),xL=G([Lj,Ot,Io],Ho),wL=G([xL,Ot],Ij),SL=G([Bj,Ot,Io],Ho),EL=G([SL,Ot],qj),AL=G([bL,EL,wL],uf),OL=G([Tt,pC,gC,gL,vL,AL,rt,Ot],Hj),mC=G([Tt,rt,Ko,N0,Kf,Ot,OL],Yj),TL=G([mC,Tt,P0],Kj),jL=G([Tt,mC,TL,Ot],Xj),vC=e=>{var t=Ot(e),n=Io(e),a=!1;return Du(e,t,n,a)},yC=G([Tt,vC],Xf),bC=G([Tt,P0,jL,yC],C0),CL=G([rt,N0,Tt,Ot],Wj),ML=G([rt,N0,Tt,Ot],Jj),kL=(e,t,n,a,o,u,c,f)=>{if(t){var{type:d}=t,h=Ia(e,f);if(a){var p=n==="scaleBand"&&a.bandwidth?a.bandwidth()/2:2,m=d==="category"&&a.bandwidth?a.bandwidth()/p:0;return m=f==="angleAxis"&&o!=null&&o?.length>=2?Un(o[0]-o[1])*2*m:m,h&&c?c.map((y,b)=>({coordinate:a(y)+m,value:y,index:b,offset:m})):a.domain().map((y,b)=>({coordinate:a(y)+m,value:u?u[y]:y,index:b,offset:m}))}}},la=G([rt,Tt,P0,bC,vC,CL,ML,Ot],kL),R0=G([rC,aC,Y$],(e,t,n)=>iC(n.shared,e,t)),xC=e=>e.tooltip.settings.trigger,$0=e=>e.tooltip.settings.defaultIndex,td=G([Go,R0,xC,$0],cC),yu=G([td,Ko],z0),wC=G([la,yu],oC),_L=G([td],e=>{if(e)return e.dataKey}),SC=G([Go,R0,xC,$0],dC),DL=G([na,ra,rt,It,la,$0,SC,zu],fC),zL=G([td,DL],(e,t)=>e!=null&&e.coordinate?e.coordinate:t),PL=G([td],e=>e.active),NL=G([SC,yu,Ya,yj,wC,zu,R0],hC),RL=G([NL],e=>{if(e!=null){var t=e.map(n=>n.payload).filter(n=>n!=null);return Array.from(new Set(t))}});function eE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function tE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?eE(Object(n),!0).forEach(function(a){$L(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):eE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function $L(e,t,n){return(t=LL(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function LL(e){var t=BL(e,"string");return typeof t=="symbol"?t:t+""}function BL(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var UL=()=>me(Tt),IL=()=>{var e=UL(),t=me(la),n=me(bC);return Tm(tE(tE({},e),{},{scale:n}),t)},qL=()=>me(m0),L0=(e,t)=>t,EC=(e,t,n)=>n,B0=(e,t,n,a)=>a,HL=G(la,e=>Cf(e,t=>t.coordinate)),U0=G([Go,L0,EC,B0],cC),AC=G([U0,Ko],z0),YL=(e,t,n)=>{if(t!=null){var a=Go(e);return t==="axis"?n==="hover"?a.axisInteraction.hover.dataKey:a.axisInteraction.click.dataKey:n==="hover"?a.itemInteraction.hover.dataKey:a.itemInteraction.click.dataKey}},OC=G([Go,L0,EC,B0],dC),sf=G([na,ra,rt,It,la,B0,OC,zu],fC),GL=G([U0,sf],(e,t)=>{var n;return(n=e.coordinate)!==null&&n!==void 0?n:t}),TC=G(la,AC,oC),KL=G([OC,AC,Ya,yj,TC,zu,L0],hC),XL=G([U0],e=>({isActive:e.active,activeIndex:e.index})),VL=(e,t,n,a,o,u,c,f)=>{if(!(!e||!t||!a||!o||!u)){var d=FP(e.chartX,e.chartY,t,n,f);if(d){var h=QP(d,t),p=BP(h,c,u,a,o),m=ZP(t,u,p,d);return{activeIndex:String(p),activeCoordinate:m}}}};function Km(){return Km=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Km.apply(null,arguments)}function nE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function mc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?nE(Object(n),!0).forEach(function(a){FL(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):nE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function FL(e,t,n){return(t=ZL(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ZL(e){var t=QL(e,"string");return typeof t=="symbol"?t:t+""}function QL(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function WL(e){var{coordinate:t,payload:n,index:a,offset:o,tooltipAxisBandSize:u,layout:c,cursor:f,tooltipEventType:d,chartName:h}=e,p=t,m=n,y=a;if(!f||!p||h!=="ScatterChart"&&d!=="axis")return null;var b,A;if(h==="ScatterChart")b=p,A=iR;else if(h==="BarChart")b=oR(c,p,o,u),A=IR;else if(c==="radial"){var{cx:E,cy:w,radius:j,startAngle:M,endAngle:k}=hT(p);b={cx:E,cy:w,startAngle:M,endAngle:k,innerRadius:j,outerRadius:j},A=GR}else b={points:KR(c,p,o)},A=lT;var N=typeof f=="object"&&"className"in f?f.className:void 0,D=mc(mc(mc(mc({stroke:"#ccc",pointerEvents:"none"},o),b),Af(f)),{},{payload:m,payloadIndex:y,className:nt("recharts-tooltip-cursor",N)});return x.isValidElement(f)?x.cloneElement(f,D):x.createElement(A,D)}function JL(e){var t=IL(),n=nT(),a=Hv(),o=qL();return x.createElement(WL,Km({},e,{coordinate:e.coordinate,index:e.index,payload:e.payload,offset:n,layout:a,tooltipAxisBandSize:t,chartName:o}))}var jC=x.createContext(null),eB=()=>x.useContext(jC),Gg={exports:{}},rE;function tB(){return rE||(rE=1,(function(e){var t=Object.prototype.hasOwnProperty,n="~";function a(){}Object.create&&(a.prototype=Object.create(null),new a().__proto__||(n=!1));function o(d,h,p){this.fn=d,this.context=h,this.once=p||!1}function u(d,h,p,m,y){if(typeof p!="function")throw new TypeError("The listener must be a function");var b=new o(p,m||d,y),A=n?n+h:h;return d._events[A]?d._events[A].fn?d._events[A]=[d._events[A],b]:d._events[A].push(b):(d._events[A]=b,d._eventsCount++),d}function c(d,h){--d._eventsCount===0?d._events=new a:delete d._events[h]}function f(){this._events=new a,this._eventsCount=0}f.prototype.eventNames=function(){var h=[],p,m;if(this._eventsCount===0)return h;for(m in p=this._events)t.call(p,m)&&h.push(n?m.slice(1):m);return Object.getOwnPropertySymbols?h.concat(Object.getOwnPropertySymbols(p)):h},f.prototype.listeners=function(h){var p=n?n+h:h,m=this._events[p];if(!m)return[];if(m.fn)return[m.fn];for(var y=0,b=m.length,A=new Array(b);y<b;y++)A[y]=m[y].fn;return A},f.prototype.listenerCount=function(h){var p=n?n+h:h,m=this._events[p];return m?m.fn?1:m.length:0},f.prototype.emit=function(h,p,m,y,b,A){var E=n?n+h:h;if(!this._events[E])return!1;var w=this._events[E],j=arguments.length,M,k;if(w.fn){switch(w.once&&this.removeListener(h,w.fn,void 0,!0),j){case 1:return w.fn.call(w.context),!0;case 2:return w.fn.call(w.context,p),!0;case 3:return w.fn.call(w.context,p,m),!0;case 4:return w.fn.call(w.context,p,m,y),!0;case 5:return w.fn.call(w.context,p,m,y,b),!0;case 6:return w.fn.call(w.context,p,m,y,b,A),!0}for(k=1,M=new Array(j-1);k<j;k++)M[k-1]=arguments[k];w.fn.apply(w.context,M)}else{var N=w.length,D;for(k=0;k<N;k++)switch(w[k].once&&this.removeListener(h,w[k].fn,void 0,!0),j){case 1:w[k].fn.call(w[k].context);break;case 2:w[k].fn.call(w[k].context,p);break;case 3:w[k].fn.call(w[k].context,p,m);break;case 4:w[k].fn.call(w[k].context,p,m,y);break;default:if(!M)for(D=1,M=new Array(j-1);D<j;D++)M[D-1]=arguments[D];w[k].fn.apply(w[k].context,M)}}return!0},f.prototype.on=function(h,p,m){return u(this,h,p,m,!1)},f.prototype.once=function(h,p,m){return u(this,h,p,m,!0)},f.prototype.removeListener=function(h,p,m,y){var b=n?n+h:h;if(!this._events[b])return this;if(!p)return c(this,b),this;var A=this._events[b];if(A.fn)A.fn===p&&(!y||A.once)&&(!m||A.context===m)&&c(this,b);else{for(var E=0,w=[],j=A.length;E<j;E++)(A[E].fn!==p||y&&!A[E].once||m&&A[E].context!==m)&&w.push(A[E]);w.length?this._events[b]=w.length===1?w[0]:w:c(this,b)}return this},f.prototype.removeAllListeners=function(h){var p;return h?(p=n?n+h:h,this._events[p]&&c(this,p)):(this._events=new a,this._eventsCount=0),this},f.prototype.off=f.prototype.removeListener,f.prototype.addListener=f.prototype.on,f.prefixed=n,f.EventEmitter=f,e.exports=f})(Gg)),Gg.exports}var nB=tB();const rB=Oi(nB);var bu=new rB,Xm="recharts.syncEvent.tooltip",aE="recharts.syncEvent.brush";function aB(e,t){if(t){var n=Number.parseInt(t,10);if(!ir(n))return e?.[n]}}var iB={chartName:"",tooltipPayloadSearcher:void 0,eventEmitter:void 0,defaultTooltipEventType:"axis"},CC=On({name:"options",initialState:iB,reducers:{createEventEmitter:e=>{e.eventEmitter==null&&(e.eventEmitter=Symbol("rechartsEventEmitter"))}}}),oB=CC.reducer,{createEventEmitter:lB}=CC.actions;function uB(e){return e.tooltip.syncInteraction}var sB={chartData:void 0,computedData:void 0,dataStartIndex:0,dataEndIndex:0},MC=On({name:"chartData",initialState:sB,reducers:{setChartData(e,t){if(e.chartData=t.payload,t.payload==null){e.dataStartIndex=0,e.dataEndIndex=0;return}t.payload.length>0&&e.dataEndIndex!==t.payload.length-1&&(e.dataEndIndex=t.payload.length-1)},setComputedData(e,t){e.computedData=t.payload},setDataStartEndIndexes(e,t){var{startIndex:n,endIndex:a}=t.payload;n!=null&&(e.dataStartIndex=n),a!=null&&(e.dataEndIndex=a)}}}),{setChartData:iE,setDataStartEndIndexes:cB,setComputedData:BK}=MC.actions,fB=MC.reducer,dB=["x","y"];function oE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function bo(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?oE(Object(n),!0).forEach(function(a){hB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):oE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function hB(e,t,n){return(t=pB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function pB(e){var t=gB(e,"string");return typeof t=="symbol"?t:t+""}function gB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function mB(e,t){if(e==null)return{};var n,a,o=vB(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function vB(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var kC=()=>{};function yB(){var e=me(v0),t=me(y0),n=Xt(),a=me(fj),o=me(la),u=Hv(),c=$f(),f=me(d=>d.rootProps.className);x.useEffect(()=>{if(e==null)return kC;var d=(h,p,m)=>{if(t!==m&&e===h){if(a==="index"){var y;if(c&&p!==null&&p!==void 0&&(y=p.payload)!==null&&y!==void 0&&y.coordinate&&p.payload.sourceViewBox){var b=p.payload.coordinate,{x:A,y:E}=b,w=mB(b,dB),{x:j,y:M,width:k,height:N}=p.payload.sourceViewBox,D=bo(bo({},w),{},{x:c.x+(k?(A-j)/k:0)*c.width,y:c.y+(N?(E-M)/N:0)*c.height});n(bo(bo({},p),{},{payload:bo(bo({},p.payload),{},{coordinate:D})}))}else n(p);return}if(o!=null){var L;if(typeof a=="function"){var Y={activeTooltipIndex:p.payload.index==null?void 0:Number(p.payload.index),isTooltipActive:p.payload.active,activeIndex:p.payload.index==null?void 0:Number(p.payload.index),activeLabel:p.payload.label,activeDataKey:p.payload.dataKey,activeCoordinate:p.payload.coordinate},F=a(o,Y);L=o[F]}else a==="value"&&(L=o.find($=>String($.value)===p.payload.label));var{coordinate:W}=p.payload;if(L==null||p.payload.active===!1||W==null||c==null){n(Ym({active:!1,coordinate:void 0,dataKey:void 0,index:null,label:void 0,sourceViewBox:void 0}));return}var{x:le,y:te}=W,ae=Math.min(le,c.x+c.width),se=Math.min(te,c.y+c.height),ge={x:u==="horizontal"?L.coordinate:ae,y:u==="horizontal"?se:L.coordinate},ve=Ym({active:p.payload.active,coordinate:ge,dataKey:p.payload.dataKey,index:String(L.index),label:p.payload.label,sourceViewBox:p.payload.sourceViewBox});n(ve)}}};return bu.on(Xm,d),()=>{bu.off(Xm,d)}},[f,n,t,e,a,o,u,c])}function bB(){var e=me(v0),t=me(y0),n=Xt();x.useEffect(()=>{if(e==null)return kC;var a=(o,u,c)=>{t!==c&&e===o&&n(cB(u))};return bu.on(aE,a),()=>{bu.off(aE,a)}},[n,t,e])}function xB(){var e=Xt();x.useEffect(()=>{e(lB())},[e]),yB(),bB()}function wB(e,t,n,a,o,u){var c=me(b=>YL(b,e,t)),f=me(y0),d=me(v0),h=me(fj),p=me(uB),m=p?.active,y=$f();x.useEffect(()=>{if(!m&&d!=null&&f!=null){var b=Ym({active:u,coordinate:n,dataKey:c,index:o,label:typeof a=="number"?String(a):a,sourceViewBox:y});bu.emit(Xm,d,b,f)}},[m,n,c,o,a,f,d,h,u,y])}function lE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function uE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?lE(Object(n),!0).forEach(function(a){SB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):lE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function SB(e,t,n){return(t=EB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function EB(e){var t=AB(e,"string");return typeof t=="symbol"?t:t+""}function AB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function OB(e){return e.dataKey}function TB(e,t){return x.isValidElement(e)?x.cloneElement(e,t):typeof e=="function"?x.createElement(e,t):x.createElement($N,t)}var sE=[],jB={allowEscapeViewBox:{x:!1,y:!1},animationDuration:400,animationEasing:"ease",axisId:0,contentStyle:{},cursor:!0,filterNull:!0,isAnimationActive:!$o.isSsr,itemSorter:"name",itemStyle:{},labelStyle:{},offset:10,reverseDirection:{x:!1,y:!1},separator:" : ",trigger:"hover",useTranslate3d:!1,wrapperStyle:{}};function CB(e){var t=Gn(e,jB),{active:n,allowEscapeViewBox:a,animationDuration:o,animationEasing:u,content:c,filterNull:f,isAnimationActive:d,offset:h,payloadUniqBy:p,position:m,reverseDirection:y,useTranslate3d:b,wrapperStyle:A,cursor:E,shared:w,trigger:j,defaultIndex:M,portal:k,axisId:N}=t,D=Xt(),L=typeof M=="number"?String(M):M;x.useEffect(()=>{D(V$({shared:w,trigger:j,axisId:N,active:n,defaultIndex:L}))},[D,w,j,N,n,L]);var Y=$f(),F=oT(),W=H$(w),{activeIndex:le,isActive:te}=me(Ie=>XL(Ie,W,j,L)),ae=me(Ie=>KL(Ie,W,j,L)),se=me(Ie=>TC(Ie,W,j,L)),ge=me(Ie=>GL(Ie,W,j,L)),ve=ae,$=eB(),K=n??te,[oe,ue]=k8([ve,K]),Ae=W==="axis"?se:void 0;wB(W,j,ge,Ae,le,K);var Ne=k??$;if(Ne==null)return null;var Ce=ve??sE;K||(Ce=sE),f&&Ce.length&&(Ce=n8(ve.filter(Ie=>Ie.value!=null&&(Ie.hide!==!0||t.includeHidden)),p,OB));var Te=Ce.length>0,Ge=x.createElement(YN,{allowEscapeViewBox:a,animationDuration:o,animationEasing:u,isAnimationActive:d,active:K,coordinate:ge,hasPayload:Te,offset:h,position:m,reverseDirection:y,useTranslate3d:b,viewBox:Y,wrapperStyle:A,lastBoundingBox:oe,innerRef:ue,hasPortalFromProps:!!k},TB(c,uE(uE({},t),{},{payload:Ce,label:Ae,active:K,coordinate:ge,accessibilityLayer:F})));return x.createElement(x.Fragment,null,D4.createPortal(Ge,Ne),K&&x.createElement(JL,{cursor:E,tooltipEventType:W,coordinate:ge,payload:ve,index:le}))}function MB(e,t,n){return(t=kB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function kB(e){var t=_B(e,"string");return typeof t=="symbol"?t:t+""}function _B(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class DB{constructor(t){MB(this,"cache",new Map),this.maxSize=t}get(t){var n=this.cache.get(t);return n!==void 0&&(this.cache.delete(t),this.cache.set(t,n)),n}set(t,n){if(this.cache.has(t))this.cache.delete(t);else if(this.cache.size>=this.maxSize){var a=this.cache.keys().next().value;this.cache.delete(a)}this.cache.set(t,n)}clear(){this.cache.clear()}size(){return this.cache.size}}function cE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function zB(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?cE(Object(n),!0).forEach(function(a){PB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):cE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function PB(e,t,n){return(t=NB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function NB(e){var t=RB(e,"string");return typeof t=="symbol"?t:t+""}function RB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var $B={cacheSize:2e3,enableCache:!0},_C=zB({},$B),fE=new DB(_C.cacheSize),LB={position:"absolute",top:"-20000px",left:0,padding:0,margin:0,border:"none",whiteSpace:"pre"},dE="recharts_measurement_span";function BB(e,t){var n=t.fontSize||"",a=t.fontFamily||"",o=t.fontWeight||"",u=t.fontStyle||"",c=t.letterSpacing||"",f=t.textTransform||"";return"".concat(e,"|").concat(n,"|").concat(a,"|").concat(o,"|").concat(u,"|").concat(c,"|").concat(f)}var hE=(e,t)=>{try{var n=document.getElementById(dE);n||(n=document.createElement("span"),n.setAttribute("id",dE),n.setAttribute("aria-hidden","true"),document.body.appendChild(n)),Object.assign(n.style,LB,t),n.textContent="".concat(e);var a=n.getBoundingClientRect();return{width:a.width,height:a.height}}catch{return{width:0,height:0}}},lu=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t==null||$o.isSsr)return{width:0,height:0};if(!_C.enableCache)return hE(t,n);var a=BB(t,n),o=fE.get(a);if(o)return o;var u=hE(t,n);return fE.set(a,u),u},pE=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,gE=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,UB=/^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,IB=/(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,DC={cm:96/2.54,mm:96/25.4,pt:96/72,pc:96/6,in:96,Q:96/(2.54*40),px:1},qB=Object.keys(DC),wo="NaN";function HB(e,t){return e*DC[t]}class un{static parse(t){var n,[,a,o]=(n=IB.exec(t))!==null&&n!==void 0?n:[];return new un(parseFloat(a),o??"")}constructor(t,n){this.num=t,this.unit=n,this.num=t,this.unit=n,ir(t)&&(this.unit=""),n!==""&&!UB.test(n)&&(this.num=NaN,this.unit=""),qB.includes(n)&&(this.num=HB(t,n),this.unit="px")}add(t){return this.unit!==t.unit?new un(NaN,""):new un(this.num+t.num,this.unit)}subtract(t){return this.unit!==t.unit?new un(NaN,""):new un(this.num-t.num,this.unit)}multiply(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new un(NaN,""):new un(this.num*t.num,this.unit||t.unit)}divide(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new un(NaN,""):new un(this.num/t.num,this.unit||t.unit)}toString(){return"".concat(this.num).concat(this.unit)}isNaN(){return ir(this.num)}}function zC(e){if(e.includes(wo))return wo;for(var t=e;t.includes("*")||t.includes("/");){var n,[,a,o,u]=(n=pE.exec(t))!==null&&n!==void 0?n:[],c=un.parse(a??""),f=un.parse(u??""),d=o==="*"?c.multiply(f):c.divide(f);if(d.isNaN())return wo;t=t.replace(pE,d.toString())}for(;t.includes("+")||/.-\d+(?:\.\d+)?/.test(t);){var h,[,p,m,y]=(h=gE.exec(t))!==null&&h!==void 0?h:[],b=un.parse(p??""),A=un.parse(y??""),E=m==="+"?b.add(A):b.subtract(A);if(E.isNaN())return wo;t=t.replace(gE,E.toString())}return t}var mE=/\(([^()]*)\)/;function YB(e){for(var t=e,n;(n=mE.exec(t))!=null;){var[,a]=n;t=t.replace(mE,zC(a))}return t}function GB(e){var t=e.replace(/\s+/g,"");return t=YB(t),t=zC(t),t}function KB(e){try{return GB(e)}catch{return wo}}function Kg(e){var t=KB(e.slice(5,-1));return t===wo?"":t}var XB=["x","y","lineHeight","capHeight","scaleToFit","textAnchor","verticalAnchor","fill"],VB=["dx","dy","angle","className","breakAll"];function Vm(){return Vm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Vm.apply(null,arguments)}function vE(e,t){if(e==null)return{};var n,a,o=FB(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function FB(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var PC=/[ \f\n\r\t\v\u2028\u2029]+/,NC=e=>{var{children:t,breakAll:n,style:a}=e;try{var o=[];Dt(t)||(n?o=t.toString().split(""):o=t.toString().split(PC));var u=o.map(f=>({word:f,width:lu(f,a).width})),c=n?0:lu(" ",a).width;return{wordsWithComputedWidth:u,spaceWidth:c}}catch{return null}},ZB=(e,t,n,a,o)=>{var{maxLines:u,children:c,style:f,breakAll:d}=e,h=we(u),p=c,m=function(){var te=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];return te.reduce((ae,se)=>{var{word:ge,width:ve}=se,$=ae[ae.length-1];if($&&(a==null||o||$.width+ve+n<Number(a)))$.words.push(ge),$.width+=ve+n;else{var K={words:[ge],width:ve};ae.push(K)}return ae},[])},y=m(t),b=le=>le.reduce((te,ae)=>te.width>ae.width?te:ae);if(!h||o)return y;var A=y.length>u||b(y).width>Number(a);if(!A)return y;for(var E="…",w=le=>{var te=p.slice(0,le),ae=NC({breakAll:d,style:f,children:te+E}).wordsWithComputedWidth,se=m(ae),ge=se.length>u||b(se).width>Number(a);return[ge,se]},j=0,M=p.length-1,k=0,N;j<=M&&k<=p.length-1;){var D=Math.floor((j+M)/2),L=D-1,[Y,F]=w(L),[W]=w(D);if(!Y&&!W&&(j=D+1),Y&&W&&(M=D-1),!Y&&W){N=F;break}k++}return N||y},yE=e=>{var t=Dt(e)?[]:e.toString().split(PC);return[{words:t}]},QB=e=>{var{width:t,scaleToFit:n,children:a,style:o,breakAll:u,maxLines:c}=e;if((t||n)&&!$o.isSsr){var f,d,h=NC({breakAll:u,children:a,style:o});if(h){var{wordsWithComputedWidth:p,spaceWidth:m}=h;f=p,d=m}else return yE(a);return ZB({breakAll:u,children:a,maxLines:c,style:o},f,d,t,n)}return yE(a)},bE="#808080",I0=x.forwardRef((e,t)=>{var{x:n=0,y:a=0,lineHeight:o="1em",capHeight:u="0.71em",scaleToFit:c=!1,textAnchor:f="start",verticalAnchor:d="end",fill:h=bE}=e,p=vE(e,XB),m=x.useMemo(()=>QB({breakAll:p.breakAll,children:p.children,maxLines:p.maxLines,scaleToFit:c,style:p.style,width:p.width}),[p.breakAll,p.children,p.maxLines,c,p.style,p.width]),{dx:y,dy:b,angle:A,className:E,breakAll:w}=p,j=vE(p,VB);if(!xr(n)||!xr(a)||m.length===0)return null;var M=n+(we(y)?y:0),k=a+(we(b)?b:0),N;switch(d){case"start":N=Kg("calc(".concat(u,")"));break;case"middle":N=Kg("calc(".concat((m.length-1)/2," * -").concat(o," + (").concat(u," / 2))"));break;default:N=Kg("calc(".concat(m.length-1," * -").concat(o,")"));break}var D=[];if(c){var L=m[0].width,{width:Y}=p;D.push("scale(".concat(we(Y)?Y/L:1,")"))}return A&&D.push("rotate(".concat(A,", ").concat(M,", ").concat(k,")")),D.length&&(j.transform=D.join(" ")),x.createElement("text",Vm({},qn(j),{ref:t,x:M,y:k,className:nt("recharts-text",E),textAnchor:f,fill:h.includes("url")?bE:h}),m.map((F,W)=>{var le=F.words.join(w?"":" ");return x.createElement("tspan",{x:M,dy:W===0?N:o,key:"".concat(le,"-").concat(W)},le)}))});I0.displayName="Text";var WB=["labelRef"];function JB(e,t){if(e==null)return{};var n,a,o=eU(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function eU(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function xE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function mt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?xE(Object(n),!0).forEach(function(a){tU(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):xE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function tU(e,t,n){return(t=nU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function nU(e){var t=rU(e,"string");return typeof t=="symbol"?t:t+""}function rU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function qr(){return qr=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},qr.apply(null,arguments)}var RC=x.createContext(null),aU=e=>{var{x:t,y:n,width:a,height:o,children:u}=e,c=x.useMemo(()=>({x:t,y:n,width:a,height:o}),[t,n,a,o]);return x.createElement(RC.Provider,{value:c},u)},$C=()=>{var e=x.useContext(RC),t=$f();return e||t},iU=x.createContext(null),oU=()=>{var e=x.useContext(iU),t=me(mj);return e||t},lU=e=>{var{value:t,formatter:n}=e,a=Dt(e.children)?t:e.children;return typeof n=="function"?n(a):a},q0=e=>e!=null&&typeof e=="function",uU=(e,t)=>{var n=Un(t-e),a=Math.min(Math.abs(t-e),360);return n*a},sU=(e,t,n,a,o)=>{var{offset:u,className:c}=e,{cx:f,cy:d,innerRadius:h,outerRadius:p,startAngle:m,endAngle:y,clockWise:b}=o,A=(h+p)/2,E=uU(m,y),w=E>=0?1:-1,j,M;switch(t){case"insideStart":j=m+w*u,M=b;break;case"insideEnd":j=y-w*u,M=!b;break;case"end":j=y+w*u,M=b;break;default:throw new Error("Unsupported position ".concat(t))}M=E<=0?M:!M;var k=Ut(f,d,A,j),N=Ut(f,d,A,j+(M?1:-1)*359),D="M".concat(k.x,",").concat(k.y,`
    A`).concat(A,",").concat(A,",0,1,").concat(M?0:1,`,
    `).concat(N.x,",").concat(N.y),L=Dt(e.id)?su("recharts-radial-line-"):e.id;return x.createElement("text",qr({},a,{dominantBaseline:"central",className:nt("recharts-radial-bar-label",c)}),x.createElement("defs",null,x.createElement("path",{id:L,d:D})),x.createElement("textPath",{xlinkHref:"#".concat(L)},n))},cU=(e,t,n)=>{var{cx:a,cy:o,innerRadius:u,outerRadius:c,startAngle:f,endAngle:d}=e,h=(f+d)/2;if(n==="outside"){var{x:p,y:m}=Ut(a,o,c+t,h);return{x:p,y:m,textAnchor:p>=a?"start":"end",verticalAnchor:"middle"}}if(n==="center")return{x:a,y:o,textAnchor:"middle",verticalAnchor:"middle"};if(n==="centerTop")return{x:a,y:o,textAnchor:"middle",verticalAnchor:"start"};if(n==="centerBottom")return{x:a,y:o,textAnchor:"middle",verticalAnchor:"end"};var y=(u+c)/2,{x:b,y:A}=Ut(a,o,y,h);return{x:b,y:A,textAnchor:"middle",verticalAnchor:"middle"}},LC=e=>"cx"in e&&we(e.cx),fU=(e,t)=>{var{parentViewBox:n,offset:a,position:o}=e,u;n!=null&&!LC(n)&&(u=n);var{x:c,y:f,width:d,height:h}=t,p=h>=0?1:-1,m=p*a,y=p>0?"end":"start",b=p>0?"start":"end",A=d>=0?1:-1,E=A*a,w=A>0?"end":"start",j=A>0?"start":"end";if(o==="top"){var M={x:c+d/2,y:f-p*a,textAnchor:"middle",verticalAnchor:y};return mt(mt({},M),u?{height:Math.max(f-u.y,0),width:d}:{})}if(o==="bottom"){var k={x:c+d/2,y:f+h+m,textAnchor:"middle",verticalAnchor:b};return mt(mt({},k),u?{height:Math.max(u.y+u.height-(f+h),0),width:d}:{})}if(o==="left"){var N={x:c-E,y:f+h/2,textAnchor:w,verticalAnchor:"middle"};return mt(mt({},N),u?{width:Math.max(N.x-u.x,0),height:h}:{})}if(o==="right"){var D={x:c+d+E,y:f+h/2,textAnchor:j,verticalAnchor:"middle"};return mt(mt({},D),u?{width:Math.max(u.x+u.width-D.x,0),height:h}:{})}var L=u?{width:d,height:h}:{};return o==="insideLeft"?mt({x:c+E,y:f+h/2,textAnchor:j,verticalAnchor:"middle"},L):o==="insideRight"?mt({x:c+d-E,y:f+h/2,textAnchor:w,verticalAnchor:"middle"},L):o==="insideTop"?mt({x:c+d/2,y:f+m,textAnchor:"middle",verticalAnchor:b},L):o==="insideBottom"?mt({x:c+d/2,y:f+h-m,textAnchor:"middle",verticalAnchor:y},L):o==="insideTopLeft"?mt({x:c+E,y:f+m,textAnchor:j,verticalAnchor:b},L):o==="insideTopRight"?mt({x:c+d-E,y:f+m,textAnchor:w,verticalAnchor:b},L):o==="insideBottomLeft"?mt({x:c+E,y:f+h-m,textAnchor:j,verticalAnchor:y},L):o==="insideBottomRight"?mt({x:c+d-E,y:f+h-m,textAnchor:w,verticalAnchor:y},L):o&&typeof o=="object"&&(we(o.x)||Zr(o.x))&&(we(o.y)||Zr(o.y))?mt({x:c+Ba(o.x,d),y:f+Ba(o.y,h),textAnchor:"end",verticalAnchor:"end"},L):mt({x:c+d/2,y:f+h/2,textAnchor:"middle",verticalAnchor:"middle"},L)},dU={offset:5};function Pa(e){var t=Gn(e,dU),{viewBox:n,position:a,value:o,children:u,content:c,className:f="",textBreakAll:d,labelRef:h}=t,p=oU(),m=$C(),y=a==="center"?m:p??m,b=n||y;if(!b||Dt(o)&&Dt(u)&&!x.isValidElement(c)&&typeof c!="function")return null;var A=mt(mt({},t),{},{viewBox:b});if(x.isValidElement(c)){var{labelRef:E}=A,w=JB(A,WB);return x.cloneElement(c,w)}var j;if(typeof c=="function"){if(j=x.createElement(c,A),x.isValidElement(j))return j}else j=lU(t);var M=LC(b),k=qn(t);if(M&&(a==="insideStart"||a==="insideEnd"||a==="end"))return sU(t,a,j,k,b);var N=M?cU(b,t.offset,t.position):fU(t,b);return x.createElement(I0,qr({ref:h,className:nt("recharts-label",f)},k,N,{breakAll:d}),j)}Pa.displayName="Label";var hU=(e,t,n)=>{if(!e)return null;var a={viewBox:t,labelRef:n};return e===!0?x.createElement(Pa,qr({key:"label-implicit"},a)):xr(e)?x.createElement(Pa,qr({key:"label-implicit",value:e},a)):x.isValidElement(e)?e.type===Pa?x.cloneElement(e,mt({key:"label-implicit"},a)):x.createElement(Pa,qr({key:"label-implicit",content:e},a)):q0(e)?x.createElement(Pa,qr({key:"label-implicit",content:e},a)):e&&typeof e=="object"?x.createElement(Pa,qr({},e,{key:"label-implicit"},a)):null};function pU(e){var{label:t,labelRef:n}=e,a=$C();return hU(t,a,n)||null}var Xg={},Vg={},wE;function gU(){return wE||(wE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n[n.length-1]}e.last=t})(Vg)),Vg}var Fg={},SE;function mU(){return SE||(SE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Array.isArray(n)?n:Array.from(n)}e.toArray=t})(Fg)),Fg}var EE;function vU(){return EE||(EE=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=gU(),n=mU(),a=zv();function o(u){if(a.isArrayLike(u))return t.last(n.toArray(u))}e.last=o})(Xg)),Xg}var Zg,AE;function yU(){return AE||(AE=1,Zg=vU().last),Zg}var bU=yU();const xU=Oi(bU);var wU=["valueAccessor"],SU=["dataKey","clockWise","id","textBreakAll"];function cf(){return cf=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},cf.apply(null,arguments)}function OE(e,t){if(e==null)return{};var n,a,o=EU(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function EU(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var AU=e=>Array.isArray(e.value)?xU(e.value):e.value,BC=x.createContext(void 0),OU=BC.Provider,UC=x.createContext(void 0);UC.Provider;function TU(){return x.useContext(BC)}function jU(){return x.useContext(UC)}function Dc(e){var{valueAccessor:t=AU}=e,n=OE(e,wU),{dataKey:a,clockWise:o,id:u,textBreakAll:c}=n,f=OE(n,SU),d=TU(),h=jU(),p=d||h;return!p||!p.length?null:x.createElement(Ro,{className:"recharts-label-list"},p.map((m,y)=>{var b,A=Dt(a)?t(m,y):Jt(m&&m.payload,a),E=Dt(u)?{}:{id:"".concat(u,"-").concat(y)};return x.createElement(Pa,cf({key:"label-".concat(y)},qn(m),f,E,{fill:(b=n.fill)!==null&&b!==void 0?b:m.fill,parentViewBox:m.parentViewBox,value:A,textBreakAll:c,viewBox:m.viewBox,index:y}))}))}Dc.displayName="LabelList";function CU(e){var{label:t}=e;return t?t===!0?x.createElement(Dc,{key:"labelList-implicit"}):x.isValidElement(t)||q0(t)?x.createElement(Dc,{key:"labelList-implicit",content:t}):typeof t=="object"?x.createElement(Dc,cf({key:"labelList-implicit"},t,{type:String(t.type)})):null:null}function Fm(){return Fm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Fm.apply(null,arguments)}var IC=e=>{var{cx:t,cy:n,r:a,className:o}=e,u=nt("recharts-dot",o);return t===+t&&n===+n&&a===+a?x.createElement("circle",Fm({},br(e),Dv(e),{className:u,cx:t,cy:n,r:a})):null},MU={radiusAxis:{},angleAxis:{}},qC=On({name:"polarAxis",initialState:MU,reducers:{addRadiusAxis(e,t){e.radiusAxis[t.payload.id]=t.payload},removeRadiusAxis(e,t){delete e.radiusAxis[t.payload.id]},addAngleAxis(e,t){e.angleAxis[t.payload.id]=t.payload},removeAngleAxis(e,t){delete e.angleAxis[t.payload.id]}}}),{addRadiusAxis:UK,removeRadiusAxis:IK,addAngleAxis:qK,removeAngleAxis:HK}=qC.actions,kU=qC.reducer,HC=e=>e&&typeof e=="object"&&"clipDot"in e?!!e.clipDot:!0;function _U(e){var{fn:t,args:n}=e,a=Xt(),o=Tn();return x.useLayoutEffect(()=>{if(!o){var u=t(n);return a(K$(u)),()=>{a(X$(u))}}},[t,n,a,o]),null}var DU=()=>{};function zU(e){var{legendPayload:t}=e,n=Xt(),a=Tn();return x.useLayoutEffect(()=>a?DU:(n(kN(t)),()=>{n(_N(t))}),[n,a,t]),null}var Qg,PU=()=>{var[e]=x.useState(()=>su("uid-"));return e},NU=(Qg=Pk.useId)!==null&&Qg!==void 0?Qg:PU;function RU(e,t){var n=NU();return t||(e?"".concat(e,"-").concat(n):n)}var $U=x.createContext(void 0),LU=e=>{var{id:t,type:n,children:a}=e,o=RU("recharts-".concat(n),t);return x.createElement($U.Provider,{value:o},a(o))},BU={cartesianItems:[],polarItems:[]},YC=On({name:"graphicalItems",initialState:BU,reducers:{addCartesianGraphicalItem:{reducer(e,t){e.cartesianItems.push(t.payload)},prepare:Qt()},replaceCartesianGraphicalItem:{reducer(e,t){var{prev:n,next:a}=t.payload,o=Xr(e).cartesianItems.indexOf(n);o>-1&&(e.cartesianItems[o]=a)},prepare:Qt()},removeCartesianGraphicalItem:{reducer(e,t){var n=Xr(e).cartesianItems.indexOf(t.payload);n>-1&&e.cartesianItems.splice(n,1)},prepare:Qt()},addPolarGraphicalItem:{reducer(e,t){e.polarItems.push(t.payload)},prepare:Qt()},removePolarGraphicalItem:{reducer(e,t){var n=Xr(e).polarItems.indexOf(t.payload);n>-1&&e.polarItems.splice(n,1)},prepare:Qt()}}}),{addCartesianGraphicalItem:UU,replaceCartesianGraphicalItem:IU,removeCartesianGraphicalItem:qU,addPolarGraphicalItem:YK,removePolarGraphicalItem:GK}=YC.actions,HU=YC.reducer;function YU(e){var t=Xt(),n=x.useRef(null);return x.useLayoutEffect(()=>{n.current===null?t(UU(e)):n.current!==e&&t(IU({prev:n.current,next:e})),n.current=e},[t,e]),x.useLayoutEffect(()=>()=>{n.current&&(t(qU(n.current)),n.current=null)},[t]),null}function TE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function jE(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?TE(Object(n),!0).forEach(function(a){GU(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):TE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function GU(e,t,n){return(t=KU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function KU(e){var t=XU(e,"string");return typeof t=="symbol"?t:t+""}function XU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var VU={xAxis:{},yAxis:{},zAxis:{}},GC=On({name:"cartesianAxis",initialState:VU,reducers:{addXAxis:{reducer(e,t){e.xAxis[t.payload.id]=t.payload},prepare:Qt()},removeXAxis:{reducer(e,t){delete e.xAxis[t.payload.id]},prepare:Qt()},addYAxis:{reducer(e,t){e.yAxis[t.payload.id]=t.payload},prepare:Qt()},removeYAxis:{reducer(e,t){delete e.yAxis[t.payload.id]},prepare:Qt()},addZAxis:{reducer(e,t){e.zAxis[t.payload.id]=t.payload},prepare:Qt()},removeZAxis:{reducer(e,t){delete e.zAxis[t.payload.id]},prepare:Qt()},updateYAxisWidth(e,t){var{id:n,width:a}=t.payload,o=e.yAxis[n];if(o){var u=o.widthHistory||[];if(u.length===3&&u[0]===u[2]&&a===u[1]&&a!==o.width&&Math.abs(a-u[0])<=1)return;var c=[...u,a].slice(-3);e.yAxis[n]=jE(jE({},e.yAxis[n]),{},{width:a,widthHistory:c})}}}}),{addXAxis:FU,removeXAxis:ZU,addYAxis:QU,removeYAxis:WU,addZAxis:KK,removeZAxis:XK,updateYAxisWidth:JU}=GC.actions,eI=GC.reducer,tI=G([It],e=>{if(e)return{top:e.top,bottom:e.bottom,left:e.left,right:e.right}}),nI=G([tI,na,ra],(e,t,n)=>{if(!(!e||t==null||n==null))return{x:e.left,y:e.top,width:Math.max(0,t-e.left-e.right),height:Math.max(0,n-e.top-e.bottom)}}),H0=()=>me(nI),rI=()=>me(RL);function CE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function ME(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?CE(Object(n),!0).forEach(function(a){aI(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):CE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function aI(e,t,n){return(t=iI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function iI(e){var t=oI(e,"string");return typeof t=="symbol"?t:t+""}function oI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var lI=e=>{var{point:t,childIndex:n,mainColor:a,activeDot:o,dataKey:u}=e;if(o===!1||t.x==null||t.y==null)return null;var c=ME(ME({index:n,dataKey:u,cx:t.x,cy:t.y,r:4,fill:a??"none",strokeWidth:2,stroke:"#fff",payload:t.payload,value:t.value},Af(o)),Dv(o)),f;return x.isValidElement(o)?f=x.cloneElement(o,c):typeof o=="function"?f=o(c):f=x.createElement(IC,c),x.createElement(Ro,{className:"recharts-active-dot"},f)};function uI(e){var{points:t,mainColor:n,activeDot:a,itemDataKey:o}=e,u=me(yu),c=rI();if(t==null||c==null)return null;var f=t.find(d=>c.includes(d.payload));return Dt(f)?null:lI({point:f,childIndex:Number(u),mainColor:n,dataKey:o,activeDot:a})}var sI={},KC=On({name:"errorBars",initialState:sI,reducers:{addErrorBar:(e,t)=>{var{itemId:n,errorBar:a}=t.payload;e[n]||(e[n]=[]),e[n].push(a)},replaceErrorBar:(e,t)=>{var{itemId:n,prev:a,next:o}=t.payload;e[n]&&(e[n]=e[n].map(u=>u.dataKey===a.dataKey&&u.direction===a.direction?o:u))},removeErrorBar:(e,t)=>{var{itemId:n,errorBar:a}=t.payload;e[n]&&(e[n]=e[n].filter(o=>o.dataKey!==a.dataKey||o.direction!==a.direction))}}}),{addErrorBar:VK,replaceErrorBar:FK,removeErrorBar:ZK}=KC.actions,cI=KC.reducer,fI=["children"];function dI(e,t){if(e==null)return{};var n,a,o=hI(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function hI(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var pI={data:[],xAxisId:"xAxis-0",yAxisId:"yAxis-0",dataPointFormatter:()=>({x:0,y:0,value:0}),errorBarOffset:0},gI=x.createContext(pI);function mI(e){var{children:t}=e,n=dI(e,fI);return x.createElement(gI.Provider,{value:n},t)}function XC(e,t){var n,a,o=me(h=>ia(h,e)),u=me(h=>oa(h,t)),c=(n=o?.allowDataOverflow)!==null&&n!==void 0?n:yn.allowDataOverflow,f=(a=u?.allowDataOverflow)!==null&&a!==void 0?a:bn.allowDataOverflow,d=c||f;return{needClip:d,needClipX:c,needClipY:f}}function vI(e){var{xAxisId:t,yAxisId:n,clipPathId:a}=e,o=H0(),{needClipX:u,needClipY:c,needClip:f}=XC(t,n);if(!f)return null;var{x:d,y:h,width:p,height:m}=o;return x.createElement("clipPath",{id:"clipPath-".concat(a)},x.createElement("rect",{x:u?d:d-p/2,y:c?h:h-m/2,width:u?p:p*2,height:c?m:m*2}))}var yI=e=>{var{chartData:t}=e,n=Xt(),a=Tn();return x.useEffect(()=>a?()=>{}:(n(iE(t)),()=>{n(iE(void 0))}),[t,n,a]),null},kE={x:0,y:0,width:0,height:0,padding:{top:0,right:0,bottom:0,left:0}},VC=On({name:"brush",initialState:kE,reducers:{setBrushSettings(e,t){return t.payload==null?kE:t.payload}}}),{setBrushSettings:QK}=VC.actions,bI=VC.reducer;function xI(e,t,n){return(t=wI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function wI(e){var t=SI(e,"string");return typeof t=="symbol"?t:t+""}function SI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class Y0{static create(t){return new Y0(t)}constructor(t){this.scale=t}get domain(){return this.scale.domain}get range(){return this.scale.range}get rangeMin(){return this.range()[0]}get rangeMax(){return this.range()[1]}get bandwidth(){return this.scale.bandwidth}apply(t){var{bandAware:n,position:a}=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t!==void 0){if(a)switch(a){case"start":return this.scale(t);case"middle":{var o=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+o}case"end":{var u=this.bandwidth?this.bandwidth():0;return this.scale(t)+u}default:return this.scale(t)}if(n){var c=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+c}return this.scale(t)}}isInRange(t){var n=this.range(),a=n[0],o=n[n.length-1];return a<=o?t>=a&&t<=o:t>=o&&t<=a}}xI(Y0,"EPS",1e-4);function EI(e){return(e%180+180)%180}var AI=function(t){var{width:n,height:a}=t,o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,u=EI(o),c=u*Math.PI/180,f=Math.atan(a/n),d=c>f&&c<Math.PI-f?a/Math.sin(c):n/Math.cos(c);return Math.abs(d)},OI={dots:[],areas:[],lines:[]},FC=On({name:"referenceElements",initialState:OI,reducers:{addDot:(e,t)=>{e.dots.push(t.payload)},removeDot:(e,t)=>{var n=Xr(e).dots.findIndex(a=>a===t.payload);n!==-1&&e.dots.splice(n,1)},addArea:(e,t)=>{e.areas.push(t.payload)},removeArea:(e,t)=>{var n=Xr(e).areas.findIndex(a=>a===t.payload);n!==-1&&e.areas.splice(n,1)},addLine:(e,t)=>{e.lines.push(t.payload)},removeLine:(e,t)=>{var n=Xr(e).lines.findIndex(a=>a===t.payload);n!==-1&&e.lines.splice(n,1)}}}),{addDot:WK,removeDot:JK,addArea:eX,removeArea:tX,addLine:nX,removeLine:rX}=FC.actions,TI=FC.reducer,jI=x.createContext(void 0),CI=e=>{var{children:t}=e,[n]=x.useState("".concat(su("recharts"),"-clip")),a=H0();if(a==null)return null;var{x:o,y:u,width:c,height:f}=a;return x.createElement(jI.Provider,{value:n},x.createElement("defs",null,x.createElement("clipPath",{id:n},x.createElement("rect",{x:o,y:u,height:f,width:c}))),t)};function Do(e,t){for(var n in e)if({}.hasOwnProperty.call(e,n)&&(!{}.hasOwnProperty.call(t,n)||e[n]!==t[n]))return!1;for(var a in t)if({}.hasOwnProperty.call(t,a)&&!{}.hasOwnProperty.call(e,a))return!1;return!0}function ZC(e,t,n){if(t<1)return[];if(t===1&&n===void 0)return e;for(var a=[],o=0;o<e.length;o+=t)a.push(e[o]);return a}function MI(e,t,n){var a={width:e.width+t.width,height:e.height+t.height};return AI(a,n)}function kI(e,t,n){var a=n==="width",{x:o,y:u,width:c,height:f}=e;return t===1?{start:a?o:u,end:a?o+c:u+f}:{start:a?o+c:u+f,end:a?o:u}}function ff(e,t,n,a,o){if(e*t<e*a||e*t>e*o)return!1;var u=n();return e*(t-e*u/2-a)>=0&&e*(t+e*u/2-o)<=0}function _I(e,t){return ZC(e,t+1)}function DI(e,t,n,a,o){for(var u=(a||[]).slice(),{start:c,end:f}=t,d=0,h=1,p=c,m=function(){var A=a?.[d];if(A===void 0)return{v:ZC(a,h)};var E=d,w,j=()=>(w===void 0&&(w=n(A,E)),w),M=A.coordinate,k=d===0||ff(e,M,j,p,f);k||(d=0,p=c,h+=1),k&&(p=M+e*(j()/2+o),d+=h)},y;h<=u.length;)if(y=m(),y)return y.v;return[]}function _E(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Gt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?_E(Object(n),!0).forEach(function(a){zI(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):_E(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function zI(e,t,n){return(t=PI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function PI(e){var t=NI(e,"string");return typeof t=="symbol"?t:t+""}function NI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function RI(e,t,n,a,o){for(var u=(a||[]).slice(),c=u.length,{start:f}=t,{end:d}=t,h=function(y){var b=u[y],A,E=()=>(A===void 0&&(A=n(b,y)),A);if(y===c-1){var w=e*(b.coordinate+e*E()/2-d);u[y]=b=Gt(Gt({},b),{},{tickCoord:w>0?b.coordinate-w*e:b.coordinate})}else u[y]=b=Gt(Gt({},b),{},{tickCoord:b.coordinate});var j=ff(e,b.tickCoord,E,f,d);j&&(d=b.tickCoord-e*(E()/2+o),u[y]=Gt(Gt({},b),{},{isShow:!0}))},p=c-1;p>=0;p--)h(p);return u}function $I(e,t,n,a,o,u){var c=(a||[]).slice(),f=c.length,{start:d,end:h}=t;if(u){var p=a[f-1],m=n(p,f-1),y=e*(p.coordinate+e*m/2-h);c[f-1]=p=Gt(Gt({},p),{},{tickCoord:y>0?p.coordinate-y*e:p.coordinate});var b=ff(e,p.tickCoord,()=>m,d,h);b&&(h=p.tickCoord-e*(m/2+o),c[f-1]=Gt(Gt({},p),{},{isShow:!0}))}for(var A=u?f-1:f,E=function(M){var k=c[M],N,D=()=>(N===void 0&&(N=n(k,M)),N);if(M===0){var L=e*(k.coordinate-e*D()/2-d);c[M]=k=Gt(Gt({},k),{},{tickCoord:L<0?k.coordinate-L*e:k.coordinate})}else c[M]=k=Gt(Gt({},k),{},{tickCoord:k.coordinate});var Y=ff(e,k.tickCoord,D,d,h);Y&&(d=k.tickCoord+e*(D()/2+o),c[M]=Gt(Gt({},k),{},{isShow:!0}))},w=0;w<A;w++)E(w);return c}function G0(e,t,n){var{tick:a,ticks:o,viewBox:u,minTickGap:c,orientation:f,interval:d,tickFormatter:h,unit:p,angle:m}=e;if(!o||!o.length||!a)return[];if(we(d)||$o.isSsr){var y;return(y=_I(o,we(d)?d:0))!==null&&y!==void 0?y:[]}var b=[],A=f==="top"||f==="bottom"?"width":"height",E=p&&A==="width"?lu(p,{fontSize:t,letterSpacing:n}):{width:0,height:0},w=(k,N)=>{var D=typeof h=="function"?h(k.value,N):k.value;return A==="width"?MI(lu(D,{fontSize:t,letterSpacing:n}),E,m):lu(D,{fontSize:t,letterSpacing:n})[A]},j=o.length>=2?Un(o[1].coordinate-o[0].coordinate):1,M=kI(u,j,A);return d==="equidistantPreserveStart"?DI(j,M,w,o,c):(d==="preserveStart"||d==="preserveStartEnd"?b=$I(j,M,w,o,c,d==="preserveStartEnd"):b=RI(j,M,w,o,c),b.filter(k=>k.isShow))}var LI=e=>{var{ticks:t,label:n,labelGapWithTick:a=5,tickSize:o=0,tickMargin:u=0}=e,c=0;if(t){Array.from(t).forEach(p=>{if(p){var m=p.getBoundingClientRect();m.width>c&&(c=m.width)}});var f=n?n.getBoundingClientRect().width:0,d=o+u,h=c+d+f+(n?a:0);return Math.round(h)}return 0},BI=["axisLine","width","height","className","hide","ticks"],UI=["viewBox"],II=["viewBox"];function Zm(e,t){if(e==null)return{};var n,a,o=qI(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function qI(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Si(){return Si=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Si.apply(null,arguments)}function DE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function St(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?DE(Object(n),!0).forEach(function(a){HI(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):DE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function HI(e,t,n){return(t=YI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function YI(e){var t=GI(e,"string");return typeof t=="symbol"?t:t+""}function GI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var K0={x:0,y:0,width:0,height:0,viewBox:{x:0,y:0,width:0,height:0},orientation:"bottom",ticks:[],stroke:"#666",tickLine:!0,axisLine:!0,tick:!0,mirror:!1,minTickGap:5,tickSize:6,tickMargin:2,interval:"preserveEnd"};function KI(e){var{x:t,y:n,width:a,height:o,orientation:u,mirror:c,axisLine:f,otherSvgProps:d}=e;if(!f)return null;var h=St(St(St({},d),br(f)),{},{fill:"none"});if(u==="top"||u==="bottom"){var p=+(u==="top"&&!c||u==="bottom"&&c);h=St(St({},h),{},{x1:t,y1:n+p*o,x2:t+a,y2:n+p*o})}else{var m=+(u==="left"&&!c||u==="right"&&c);h=St(St({},h),{},{x1:t+m*a,y1:n,x2:t+m*a,y2:n+o})}return x.createElement("line",Si({},h,{className:nt("recharts-cartesian-axis-line",jf(f,"className"))}))}function XI(e,t,n,a,o,u,c,f,d){var h,p,m,y,b,A,E=f?-1:1,w=e.tickSize||c,j=we(e.tickCoord)?e.tickCoord:e.coordinate;switch(u){case"top":h=p=e.coordinate,y=n+ +!f*o,m=y-E*w,A=m-E*d,b=j;break;case"left":m=y=e.coordinate,p=t+ +!f*a,h=p-E*w,b=h-E*d,A=j;break;case"right":m=y=e.coordinate,p=t+ +f*a,h=p+E*w,b=h+E*d,A=j;break;default:h=p=e.coordinate,y=n+ +f*o,m=y+E*w,A=m+E*d,b=j;break}return{line:{x1:h,y1:m,x2:p,y2:y},tick:{x:b,y:A}}}function VI(e,t){switch(e){case"left":return t?"start":"end";case"right":return t?"end":"start";default:return"middle"}}function FI(e,t){switch(e){case"left":case"right":return"middle";case"top":return t?"start":"end";default:return t?"end":"start"}}function ZI(e){var{option:t,tickProps:n,value:a}=e,o,u=nt(n.className,"recharts-cartesian-axis-tick-value");if(x.isValidElement(t))o=x.cloneElement(t,St(St({},n),{},{className:u}));else if(typeof t=="function")o=t(St(St({},n),{},{className:u}));else{var c="recharts-cartesian-axis-tick-value";typeof t!="boolean"&&(c=nt(c,t?.className)),o=x.createElement(I0,Si({},n,{className:c}),a)}return o}function QI(e){var{ticks:t=[],tick:n,tickLine:a,stroke:o,tickFormatter:u,unit:c,padding:f,tickTextProps:d,orientation:h,mirror:p,x:m,y,width:b,height:A,tickSize:E,tickMargin:w,fontSize:j,letterSpacing:M,getTicksConfig:k,events:N}=e,D=G0(St(St({},k),{},{ticks:t}),j,M),L=VI(h,p),Y=FI(h,p),F=br(k),W=Af(n),le={};typeof a=="object"&&(le=a);var te=St(St({},F),{},{fill:"none"},le),ae=D.map((se,ge)=>{var{line:ve,tick:$}=XI(se,m,y,b,A,h,E,p,w),K=St(St(St(St({textAnchor:L,verticalAnchor:Y},F),{},{stroke:"none",fill:o},W),$),{},{index:ge,payload:se,visibleTicksCount:D.length,tickFormatter:u,padding:f},d);return x.createElement(Ro,Si({className:"recharts-cartesian-axis-tick",key:"tick-".concat(se.value,"-").concat(se.coordinate,"-").concat(se.tickCoord)},Rz(N,se,ge)),a&&x.createElement("line",Si({},te,ve,{className:nt("recharts-cartesian-axis-tick-line",jf(a,"className"))})),n&&x.createElement(ZI,{option:n,tickProps:K,value:"".concat(typeof u=="function"?u(se.value,ge):se.value).concat(c||"")}))});return ae.length>0?x.createElement("g",{className:"recharts-cartesian-axis-ticks"},ae):null}var WI=x.forwardRef((e,t)=>{var{axisLine:n,width:a,height:o,className:u,hide:c,ticks:f}=e,d=Zm(e,BI),[h,p]=x.useState(""),[m,y]=x.useState(""),b=x.useRef(null);x.useImperativeHandle(t,()=>({getCalculatedWidth:()=>{var E;return LI({ticks:b.current,label:(E=e.labelRef)===null||E===void 0?void 0:E.current,labelGapWithTick:5,tickSize:e.tickSize,tickMargin:e.tickMargin})}}));var A=x.useCallback(E=>{if(E){var w=E.getElementsByClassName("recharts-cartesian-axis-tick-value");b.current=w;var j=w[0];if(j){var M=window.getComputedStyle(j),k=M.fontSize,N=M.letterSpacing;(k!==h||N!==m)&&(p(k),y(N))}}},[h,m]);return c||a!=null&&a<=0||o!=null&&o<=0?null:x.createElement(Ro,{className:nt("recharts-cartesian-axis",u),ref:A},x.createElement(KI,{x:e.x,y:e.y,width:a,height:o,orientation:e.orientation,mirror:e.mirror,axisLine:n,otherSvgProps:br(e)}),x.createElement(QI,{ticks:f,tick:e.tick,tickLine:e.tickLine,stroke:e.stroke,tickFormatter:e.tickFormatter,unit:e.unit,padding:e.padding,tickTextProps:e.tickTextProps,orientation:e.orientation,mirror:e.mirror,x:e.x,y:e.y,width:e.width,height:e.height,tickSize:e.tickSize,tickMargin:e.tickMargin,fontSize:h,letterSpacing:m,getTicksConfig:e,events:d}),x.createElement(aU,{x:e.x,y:e.y,width:e.width,height:e.height},x.createElement(pU,{label:e.label,labelRef:e.labelRef}),e.children))}),JI=x.memo(WI,(e,t)=>{var{viewBox:n}=e,a=Zm(e,UI),{viewBox:o}=t,u=Zm(t,II);return Do(n,o)&&Do(a,u)}),X0=x.forwardRef((e,t)=>{var n=Gn(e,K0);return x.createElement(JI,Si({},n,{ref:t}))});X0.displayName="CartesianAxis";var eq=["x1","y1","x2","y2","key"],tq=["offset"],nq=["xAxisId","yAxisId"],rq=["xAxisId","yAxisId"];function zE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Kt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?zE(Object(n),!0).forEach(function(a){aq(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):zE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function aq(e,t,n){return(t=iq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function iq(e){var t=oq(e,"string");return typeof t=="symbol"?t:t+""}function oq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function hi(){return hi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},hi.apply(null,arguments)}function df(e,t){if(e==null)return{};var n,a,o=lq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function lq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var uq=e=>{var{fill:t}=e;if(!t||t==="none")return null;var{fillOpacity:n,x:a,y:o,width:u,height:c,ry:f}=e;return x.createElement("rect",{x:a,y:o,ry:f,width:u,height:c,stroke:"none",fill:t,fillOpacity:n,className:"recharts-cartesian-grid-bg"})};function QC(e,t){var n;if(x.isValidElement(e))n=x.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var{x1:a,y1:o,x2:u,y2:c,key:f}=t,d=df(t,eq),h=br(d),{offset:p}=h,m=df(h,tq);n=x.createElement("line",hi({},m,{x1:a,y1:o,x2:u,y2:c,fill:"none",key:f}))}return n}function sq(e){var{x:t,width:n,horizontal:a=!0,horizontalPoints:o}=e;if(!a||!o||!o.length)return null;var{xAxisId:u,yAxisId:c}=e,f=df(e,nq),d=o.map((h,p)=>{var m=Kt(Kt({},f),{},{x1:t,y1:h,x2:t+n,y2:h,key:"line-".concat(p),index:p});return QC(a,m)});return x.createElement("g",{className:"recharts-cartesian-grid-horizontal"},d)}function cq(e){var{y:t,height:n,vertical:a=!0,verticalPoints:o}=e;if(!a||!o||!o.length)return null;var{xAxisId:u,yAxisId:c}=e,f=df(e,rq),d=o.map((h,p)=>{var m=Kt(Kt({},f),{},{x1:h,y1:t,x2:h,y2:t+n,key:"line-".concat(p),index:p});return QC(a,m)});return x.createElement("g",{className:"recharts-cartesian-grid-vertical"},d)}function fq(e){var{horizontalFill:t,fillOpacity:n,x:a,y:o,width:u,height:c,horizontalPoints:f,horizontal:d=!0}=e;if(!d||!t||!t.length)return null;var h=f.map(m=>Math.round(m+o-o)).sort((m,y)=>m-y);o!==h[0]&&h.unshift(0);var p=h.map((m,y)=>{var b=!h[y+1],A=b?o+c-m:h[y+1]-m;if(A<=0)return null;var E=y%t.length;return x.createElement("rect",{key:"react-".concat(y),y:m,x:a,height:A,width:u,stroke:"none",fill:t[E],fillOpacity:n,className:"recharts-cartesian-grid-bg"})});return x.createElement("g",{className:"recharts-cartesian-gridstripes-horizontal"},p)}function dq(e){var{vertical:t=!0,verticalFill:n,fillOpacity:a,x:o,y:u,width:c,height:f,verticalPoints:d}=e;if(!t||!n||!n.length)return null;var h=d.map(m=>Math.round(m+o-o)).sort((m,y)=>m-y);o!==h[0]&&h.unshift(0);var p=h.map((m,y)=>{var b=!h[y+1],A=b?o+c-m:h[y+1]-m;if(A<=0)return null;var E=y%n.length;return x.createElement("rect",{key:"react-".concat(y),x:m,y:u,width:A,height:f,stroke:"none",fill:n[E],fillOpacity:a,className:"recharts-cartesian-grid-bg"})});return x.createElement("g",{className:"recharts-cartesian-gridstripes-vertical"},p)}var hq=(e,t)=>{var{xAxis:n,width:a,height:o,offset:u}=e;return VO(G0(Kt(Kt(Kt({},K0),n),{},{ticks:FO(n),viewBox:{x:0,y:0,width:a,height:o}})),u.left,u.left+u.width,t)},pq=(e,t)=>{var{yAxis:n,width:a,height:o,offset:u}=e;return VO(G0(Kt(Kt(Kt({},K0),n),{},{ticks:FO(n),viewBox:{x:0,y:0,width:a,height:o}})),u.top,u.top+u.height,t)},gq={horizontal:!0,vertical:!0,horizontalPoints:[],verticalPoints:[],stroke:"#ccc",fill:"none",verticalFill:[],horizontalFill:[],xAxisId:0,yAxisId:0};function WC(e){var t=rT(),n=aT(),a=nT(),o=Kt(Kt({},Gn(e,gq)),{},{x:we(e.x)?e.x:a.left,y:we(e.y)?e.y:a.top,width:we(e.width)?e.width:a.width,height:we(e.height)?e.height:a.height}),{xAxisId:u,yAxisId:c,x:f,y:d,width:h,height:p,syncWithTicks:m,horizontalValues:y,verticalValues:b}=o,A=Tn(),E=me(W=>Z2(W,"xAxis",u,A)),w=me(W=>Z2(W,"yAxis",c,A));if(!we(h)||h<=0||!we(p)||p<=0||!we(f)||f!==+f||!we(d)||d!==+d)return null;var j=o.verticalCoordinatesGenerator||hq,M=o.horizontalCoordinatesGenerator||pq,{horizontalPoints:k,verticalPoints:N}=o;if((!k||!k.length)&&typeof M=="function"){var D=y&&y.length,L=M({yAxis:w?Kt(Kt({},w),{},{ticks:D?y:w.ticks}):void 0,width:t,height:n,offset:a},D?!0:m);Kc(Array.isArray(L),"horizontalCoordinatesGenerator should return Array but instead it returned [".concat(typeof L,"]")),Array.isArray(L)&&(k=L)}if((!N||!N.length)&&typeof j=="function"){var Y=b&&b.length,F=j({xAxis:E?Kt(Kt({},E),{},{ticks:Y?b:E.ticks}):void 0,width:t,height:n,offset:a},Y?!0:m);Kc(Array.isArray(F),"verticalCoordinatesGenerator should return Array but instead it returned [".concat(typeof F,"]")),Array.isArray(F)&&(N=F)}return x.createElement("g",{className:"recharts-cartesian-grid"},x.createElement(uq,{fill:o.fill,fillOpacity:o.fillOpacity,x:o.x,y:o.y,width:o.width,height:o.height,ry:o.ry}),x.createElement(fq,hi({},o,{horizontalPoints:k})),x.createElement(dq,hi({},o,{verticalPoints:N})),x.createElement(sq,hi({},o,{offset:a,horizontalPoints:k,xAxis:E,yAxis:w})),x.createElement(cq,hi({},o,{offset:a,verticalPoints:N,xAxis:E,yAxis:w})))}WC.displayName="CartesianGrid";var JC=(e,t,n,a)=>nC(e,"xAxis",t,a),e6=(e,t,n,a)=>tC(e,"xAxis",t,a),t6=(e,t,n,a)=>nC(e,"yAxis",n,a),n6=(e,t,n,a)=>tC(e,"yAxis",n,a),mq=G([rt,JC,t6,e6,n6],(e,t,n,a,o)=>Ia(e,"xAxis")?Tm(t,a,!1):Tm(n,o,!1)),vq=(e,t,n,a,o)=>o;function yq(e){return e.type==="line"}var bq=G([Aj,vq],(e,t)=>e.filter(yq).find(n=>n.id===t)),xq=G([rt,JC,t6,e6,n6,bq,mq,h0],(e,t,n,a,o,u,c,f)=>{var{chartData:d,dataStartIndex:h,dataEndIndex:p}=f;if(!(u==null||t==null||n==null||a==null||o==null||a.length===0||o.length===0||c==null)){var{dataKey:m,data:y}=u,b;if(y!=null&&y.length>0?b=y:b=d?.slice(h,p+1),b!=null)return Hq({layout:e,xAxis:t,yAxis:n,xAxisTicks:a,yAxisTicks:o,dataKey:m,bandSize:c,displayedData:b})}});function wq(e){var t=Af(e),n=3,a=2;if(t!=null){var{r:o,strokeWidth:u}=t,c=Number(o),f=Number(u);return(Number.isNaN(c)||c<0)&&(c=n),(Number.isNaN(f)||f<0)&&(f=a),{r:c,strokeWidth:f}}return{r:n,strokeWidth:a}}var Sq=["id"],Eq=["type","layout","connectNulls","needClip"],Aq=["activeDot","animateNewValues","animationBegin","animationDuration","animationEasing","connectNulls","dot","hide","isAnimationActive","label","legendType","xAxisId","yAxisId","id"];function PE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function wn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?PE(Object(n),!0).forEach(function(a){Oq(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):PE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function Oq(e,t,n){return(t=Tq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Tq(e){var t=jq(e,"string");return typeof t=="symbol"?t:t+""}function jq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function V0(e,t){if(e==null)return{};var n,a,o=Cq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function Cq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Ei(){return Ei=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Ei.apply(null,arguments)}var Mq=e=>{var{dataKey:t,name:n,stroke:a,legendType:o,hide:u}=e;return[{inactive:u,dataKey:t,type:o,color:a,value:ZO(n,t),payload:e}]};function kq(e){var{dataKey:t,data:n,stroke:a,strokeWidth:o,fill:u,name:c,hide:f,unit:d}=e;return{dataDefinedOnItem:n,positions:void 0,settings:{stroke:a,strokeWidth:o,fill:u,dataKey:t,nameKey:void 0,name:ZO(c,t),hide:f,type:e.tooltipType,color:e.stroke,unit:d}}}var r6=(e,t)=>"".concat(t,"px ").concat(e-t,"px");function _q(e,t){for(var n=e.length%2!==0?[...e,0]:e,a=[],o=0;o<t;++o)a=[...a,...n];return a}var Dq=(e,t,n)=>{var a=n.reduce((m,y)=>m+y);if(!a)return r6(t,e);for(var o=Math.floor(e/a),u=e%a,c=t-e,f=[],d=0,h=0;d<n.length;h+=n[d],++d)if(h+n[d]>u){f=[...n.slice(0,d),u-h];break}var p=f.length%2===0?[0,c]:[c];return[..._q(n,o),...f,...p].map(m=>"".concat(m,"px")).join(", ")};function zq(e,t){var n;if(x.isValidElement(e))n=x.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var a=nt("recharts-line-dot",typeof e!="boolean"?e.className:"");n=x.createElement(IC,Ei({},t,{className:a}))}return n}function Pq(e,t){return e==null?!1:t?!0:e.length===1}function Nq(e){var{clipPathId:t,points:n,props:a}=e,{dot:o,dataKey:u,needClip:c}=a;if(!Pq(n,o))return null;var{id:f}=a,d=V0(a,Sq),h=HC(o),p=br(d),m=tz(o),y=n.map((A,E)=>{var w=wn(wn(wn({key:"dot-".concat(E),r:3},p),m),{},{index:E,cx:A.x,cy:A.y,dataKey:u,value:A.value,payload:A.payload,points:n});return zq(o,w)}),b={clipPath:c?"url(#clipPath-".concat(h?"":"dots-").concat(t,")"):void 0};return x.createElement(Ro,Ei({className:"recharts-line-dots",key:"dots"},b),y)}function Rq(e){var{showLabels:t,children:n,points:a}=e,o=x.useMemo(()=>a?.map(u=>{var c={x:u.x,y:u.y,width:0,height:0};return wn(wn({},c),{},{value:u.value,payload:u.payload,viewBox:c,parentViewBox:void 0,fill:void 0})}),[a]);return x.createElement(OU,{value:t?o:null},n)}function NE(e){var{clipPathId:t,pathRef:n,points:a,strokeDasharray:o,props:u}=e,{type:c,layout:f,connectNulls:d,needClip:h}=u,p=V0(u,Eq),m=wn(wn({},qn(p)),{},{fill:"none",className:"recharts-line-curve",clipPath:h?"url(#clipPath-".concat(t,")"):void 0,points:a,type:c,layout:f,connectNulls:d,strokeDasharray:o??u.strokeDasharray});return x.createElement(x.Fragment,null,a?.length>1&&x.createElement(lT,Ei({},m,{pathRef:n})),x.createElement(Nq,{points:a,clipPathId:t,props:u}))}function $q(e){try{return e&&e.getTotalLength&&e.getTotalLength()||0}catch{return 0}}function Lq(e){var{clipPathId:t,props:n,pathRef:a,previousPointsRef:o,longestAnimatedLengthRef:u}=e,{points:c,strokeDasharray:f,isAnimationActive:d,animationBegin:h,animationDuration:p,animationEasing:m,animateNewValues:y,width:b,height:A,onAnimationEnd:E,onAnimationStart:w}=n,j=o.current,M=dT(n,"recharts-line-"),[k,N]=x.useState(!1),D=!k,L=x.useCallback(()=>{typeof E=="function"&&E(),N(!1)},[E]),Y=x.useCallback(()=>{typeof w=="function"&&w(),N(!0)},[w]),F=$q(a.current),W=u.current;return x.createElement(Rq,{points:c,showLabels:D},n.children,x.createElement(fT,{animationId:M,begin:h,duration:p,isActive:d,easing:m,onAnimationEnd:L,onAnimationStart:Y,key:M},le=>{var te=Ur(W,F+W,le),ae=Math.min(te,F),se;if(d)if(f){var ge="".concat(f).split(/[,\s]+/gim).map(K=>parseFloat(K));se=Dq(ae,F,ge)}else se=r6(F,ae);else se=f==null?void 0:String(f);if(j){var ve=j.length/c.length,$=le===1?c:c.map((K,oe)=>{var ue=Math.floor(oe*ve);if(j[ue]){var Ae=j[ue];return wn(wn({},K),{},{x:Ur(Ae.x,K.x,le),y:Ur(Ae.y,K.y,le)})}return y?wn(wn({},K),{},{x:Ur(b*2,K.x,le),y:Ur(A/2,K.y,le)}):wn(wn({},K),{},{x:K.x,y:K.y})});return o.current=$,x.createElement(NE,{props:n,points:$,clipPathId:t,pathRef:a,strokeDasharray:se})}return le>0&&F>0&&(o.current=c,u.current=ae),x.createElement(NE,{props:n,points:c,clipPathId:t,pathRef:a,strokeDasharray:se})}),x.createElement(CU,{label:n.label}))}function Bq(e){var{clipPathId:t,props:n}=e,a=x.useRef(null),o=x.useRef(0),u=x.useRef(null);return x.createElement(Lq,{props:n,clipPathId:t,previousPointsRef:a,longestAnimatedLengthRef:o,pathRef:u})}var Uq=(e,t)=>({x:e.x,y:e.y,value:e.value,errorVal:Jt(e.payload,t)});class Iq extends x.Component{render(){var{hide:t,dot:n,points:a,className:o,xAxisId:u,yAxisId:c,top:f,left:d,width:h,height:p,id:m,needClip:y}=this.props;if(t)return null;var b=nt("recharts-line",o),A=m,{r:E,strokeWidth:w}=wq(n),j=HC(n),M=E*2+w;return x.createElement(x.Fragment,null,x.createElement(Ro,{className:b},y&&x.createElement("defs",null,x.createElement(vI,{clipPathId:A,xAxisId:u,yAxisId:c}),!j&&x.createElement("clipPath",{id:"clipPath-dots-".concat(A)},x.createElement("rect",{x:d-M/2,y:f-M/2,width:h+M,height:p+M}))),x.createElement(mI,{xAxisId:u,yAxisId:c,data:a,dataPointFormatter:Uq,errorBarOffset:0},x.createElement(Bq,{props:this.props,clipPathId:A}))),x.createElement(uI,{activeDot:this.props.activeDot,points:a,mainColor:this.props.stroke,itemDataKey:this.props.dataKey}))}}var a6={activeDot:!0,animateNewValues:!0,animationBegin:0,animationDuration:1500,animationEasing:"ease",connectNulls:!1,dot:!0,fill:"#fff",hide:!1,isAnimationActive:!$o.isSsr,label:!1,legendType:"line",stroke:"#3182bd",strokeWidth:1,xAxisId:0,yAxisId:0};function qq(e){var t=Gn(e,a6),{activeDot:n,animateNewValues:a,animationBegin:o,animationDuration:u,animationEasing:c,connectNulls:f,dot:d,hide:h,isAnimationActive:p,label:m,legendType:y,xAxisId:b,yAxisId:A,id:E}=t,w=V0(t,Aq),{needClip:j}=XC(b,A),M=H0(),k=Hv(),N=Tn(),D=me(le=>xq(le,b,A,N,E));if(k!=="horizontal"&&k!=="vertical"||D==null||M==null)return null;var{height:L,width:Y,x:F,y:W}=M;return x.createElement(Iq,Ei({},w,{id:E,connectNulls:f,dot:d,activeDot:n,animateNewValues:a,animationBegin:o,animationDuration:u,animationEasing:c,isAnimationActive:p,hide:h,label:m,legendType:y,xAxisId:b,yAxisId:A,points:D,layout:k,height:L,width:Y,left:F,top:W,needClip:j}))}function Hq(e){var{layout:t,xAxis:n,yAxis:a,xAxisTicks:o,yAxisTicks:u,dataKey:c,bandSize:f,displayedData:d}=e;return d.map((h,p)=>{var m=Jt(h,c);if(t==="horizontal"){var y=CS({axis:n,ticks:o,bandSize:f,entry:h,index:p}),b=Dt(m)?null:a.scale(m);return{x:y,y:b,value:m,payload:h}}var A=Dt(m)?null:n.scale(m),E=CS({axis:a,ticks:u,bandSize:f,entry:h,index:p});return A==null||E==null?null:{x:A,y:E,value:m,payload:h}}).filter(Boolean)}function Yq(e){var t=Gn(e,a6),n=Tn();return x.createElement(LU,{id:t.id,type:"line"},a=>x.createElement(x.Fragment,null,x.createElement(zU,{legendPayload:Mq(t)}),x.createElement(_U,{fn:kq,args:t}),x.createElement(YU,{type:"line",id:a,data:t.data,xAxisId:t.xAxisId,yAxisId:t.yAxisId,zAxisId:0,dataKey:t.dataKey,hide:t.hide,isPanorama:n}),x.createElement(qq,Ei({},t,{id:a}))))}var i6=x.memo(Yq);i6.displayName="Line";var Gq=["dangerouslySetInnerHTML","ticks"],Kq=["id"],Xq=["domain"],Vq=["domain"];function Qm(){return Qm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Qm.apply(null,arguments)}function hf(e,t){if(e==null)return{};var n,a,o=Fq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function Fq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function Zq(e){var t=Xt();return x.useLayoutEffect(()=>(t(FU(e)),()=>{t(ZU(e))}),[e,t]),null}var Qq=e=>{var{xAxisId:t,className:n}=e,a=me(WO),o=Tn(),u="xAxis",c=me(w=>Yo(w,u,t,o)),f=me(w=>eC(w,u,t,o)),d=me(w=>M$(w,t)),h=me(w=>N$(w,t)),p=me(w=>xj(w,t));if(d==null||h==null||p==null)return null;var{dangerouslySetInnerHTML:m,ticks:y}=e,b=hf(e,Gq),{id:A}=p,E=hf(p,Kq);return x.createElement(X0,Qm({},b,E,{scale:c,x:h.x,y:h.y,width:d.width,height:d.height,className:nt("recharts-".concat(u," ").concat(u),n),viewBox:a,ticks:f}))},Wq={allowDataOverflow:yn.allowDataOverflow,allowDecimals:yn.allowDecimals,allowDuplicatedCategory:yn.allowDuplicatedCategory,height:yn.height,hide:!1,mirror:yn.mirror,orientation:yn.orientation,padding:yn.padding,reversed:yn.reversed,scale:yn.scale,tickCount:yn.tickCount,type:yn.type,xAxisId:0},Jq=e=>{var t,n,a,o,u,c=Gn(e,Wq);return x.createElement(x.Fragment,null,x.createElement(Zq,{interval:(t=c.interval)!==null&&t!==void 0?t:"preserveEnd",id:c.xAxisId,scale:c.scale,type:c.type,padding:c.padding,allowDataOverflow:c.allowDataOverflow,domain:c.domain,dataKey:c.dataKey,allowDuplicatedCategory:c.allowDuplicatedCategory,allowDecimals:c.allowDecimals,tickCount:c.tickCount,includeHidden:(n=c.includeHidden)!==null&&n!==void 0?n:!1,reversed:c.reversed,ticks:c.ticks,height:c.height,orientation:c.orientation,mirror:c.mirror,hide:c.hide,unit:c.unit,name:c.name,angle:(a=c.angle)!==null&&a!==void 0?a:0,minTickGap:(o=c.minTickGap)!==null&&o!==void 0?o:5,tick:(u=c.tick)!==null&&u!==void 0?u:!0,tickFormatter:c.tickFormatter}),x.createElement(Qq,c))},eH=(e,t)=>{var{domain:n}=e,a=hf(e,Xq),{domain:o}=t,u=hf(t,Vq);return Do(a,u)?Array.isArray(n)&&n.length===2&&Array.isArray(o)&&o.length===2?n[0]===o[0]&&n[1]===o[1]:Do({domain:n},{domain:o}):!1},o6=x.memo(Jq,eH);o6.displayName="XAxis";var tH=["dangerouslySetInnerHTML","ticks"],nH=["id"],rH=["domain"],aH=["domain"];function Wm(){return Wm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Wm.apply(null,arguments)}function pf(e,t){if(e==null)return{};var n,a,o=iH(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function iH(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function oH(e){var t=Xt();return x.useLayoutEffect(()=>(t(QU(e)),()=>{t(WU(e))}),[e,t]),null}var lH=e=>{var{yAxisId:t,className:n,width:a,label:o}=e,u=x.useRef(null),c=x.useRef(null),f=me(WO),d=Tn(),h=Xt(),p="yAxis",m=me(D=>Yo(D,p,t,d)),y=me(D=>L$(D,t)),b=me(D=>$$(D,t)),A=me(D=>eC(D,p,t,d)),E=me(D=>wj(D,t));if(x.useLayoutEffect(()=>{if(!(a!=="auto"||!y||q0(o)||x.isValidElement(o)||E==null)){var D=u.current;if(D){var L=D.getCalculatedWidth();Math.round(y.width)!==Math.round(L)&&h(JU({id:t,width:L}))}}},[A,y,h,o,t,a,E]),y==null||b==null||E==null)return null;var{dangerouslySetInnerHTML:w,ticks:j}=e,M=pf(e,tH),{id:k}=E,N=pf(E,nH);return x.createElement(X0,Wm({},M,N,{ref:u,labelRef:c,scale:m,x:b.x,y:b.y,tickTextProps:a==="auto"?{width:void 0}:{width:a},width:y.width,height:y.height,className:nt("recharts-".concat(p," ").concat(p),n),viewBox:f,ticks:A}))},uH={allowDataOverflow:bn.allowDataOverflow,allowDecimals:bn.allowDecimals,allowDuplicatedCategory:bn.allowDuplicatedCategory,hide:!1,mirror:bn.mirror,orientation:bn.orientation,padding:bn.padding,reversed:bn.reversed,scale:bn.scale,tickCount:bn.tickCount,type:bn.type,width:bn.width,yAxisId:0},sH=e=>{var t,n,a,o,u,c=Gn(e,uH);return x.createElement(x.Fragment,null,x.createElement(oH,{interval:(t=c.interval)!==null&&t!==void 0?t:"preserveEnd",id:c.yAxisId,scale:c.scale,type:c.type,domain:c.domain,allowDataOverflow:c.allowDataOverflow,dataKey:c.dataKey,allowDuplicatedCategory:c.allowDuplicatedCategory,allowDecimals:c.allowDecimals,tickCount:c.tickCount,padding:c.padding,includeHidden:(n=c.includeHidden)!==null&&n!==void 0?n:!1,reversed:c.reversed,ticks:c.ticks,width:c.width,orientation:c.orientation,mirror:c.mirror,hide:c.hide,unit:c.unit,name:c.name,angle:(a=c.angle)!==null&&a!==void 0?a:0,minTickGap:(o=c.minTickGap)!==null&&o!==void 0?o:5,tick:(u=c.tick)!==null&&u!==void 0?u:!0,tickFormatter:c.tickFormatter}),x.createElement(lH,c))},cH=(e,t)=>{var{domain:n}=e,a=pf(e,rH),{domain:o}=t,u=pf(t,aH);return Do(a,u)?Array.isArray(n)&&n.length===2&&Array.isArray(o)&&o.length===2?n[0]===o[0]&&n[1]===o[1]:Do({domain:n},{domain:o}):!1},l6=x.memo(sH,cH);l6.displayName="YAxis";var Wg={exports:{}},Jg={};/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var RE;function fH(){if(RE)return Jg;RE=1;var e=yf();function t(d,h){return d===h&&(d!==0||1/d===1/h)||d!==d&&h!==h}var n=typeof Object.is=="function"?Object.is:t,a=e.useSyncExternalStore,o=e.useRef,u=e.useEffect,c=e.useMemo,f=e.useDebugValue;return Jg.useSyncExternalStoreWithSelector=function(d,h,p,m,y){var b=o(null);if(b.current===null){var A={hasValue:!1,value:null};b.current=A}else A=b.current;b=c(function(){function w(D){if(!j){if(j=!0,M=D,D=m(D),y!==void 0&&A.hasValue){var L=A.value;if(y(L,D))return k=L}return k=D}if(L=k,n(M,D))return L;var Y=m(D);return y!==void 0&&y(L,Y)?(M=D,L):(M=D,k=Y)}var j=!1,M,k,N=p===void 0?null:p;return[function(){return w(h())},N===null?void 0:function(){return w(N())}]},[h,p,m,y]);var E=a(d,b[0],b[1]);return u(function(){A.hasValue=!0,A.value=E},[E]),f(E),E},Jg}var $E;function dH(){return $E||($E=1,Wg.exports=fH()),Wg.exports}dH();function hH(e){e()}function pH(){let e=null,t=null;return{clear(){e=null,t=null},notify(){hH(()=>{let n=e;for(;n;)n.callback(),n=n.next})},get(){const n=[];let a=e;for(;a;)n.push(a),a=a.next;return n},subscribe(n){let a=!0;const o=t={callback:n,next:null,prev:t};return o.prev?o.prev.next=o:e=o,function(){!a||e===null||(a=!1,o.next?o.next.prev=o.prev:t=o.prev,o.prev?o.prev.next=o.next:e=o.next)}}}}var LE={notify(){},get:()=>[]};function gH(e,t){let n,a=LE,o=0,u=!1;function c(E){p();const w=a.subscribe(E);let j=!1;return()=>{j||(j=!0,w(),m())}}function f(){a.notify()}function d(){A.onStateChange&&A.onStateChange()}function h(){return u}function p(){o++,n||(n=e.subscribe(d),a=pH())}function m(){o--,n&&o===0&&(n(),n=void 0,a.clear(),a=LE)}function y(){u||(u=!0,p())}function b(){u&&(u=!1,m())}const A={addNestedSub:c,notifyNestedSubs:f,handleChangeWrapper:d,isSubscribed:h,trySubscribe:y,tryUnsubscribe:b,getListeners:()=>a};return A}var mH=()=>typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",vH=mH(),yH=()=>typeof navigator<"u"&&navigator.product==="ReactNative",bH=yH(),xH=()=>vH||bH?x.useLayoutEffect:x.useEffect,wH=xH(),em=Symbol.for("react-redux-context"),tm=typeof globalThis<"u"?globalThis:{};function SH(){if(!x.createContext)return{};const e=tm[em]??(tm[em]=new Map);let t=e.get(x.createContext);return t||(t=x.createContext(null),e.set(x.createContext,t)),t}var EH=SH();function AH(e){const{children:t,context:n,serverState:a,store:o}=e,u=x.useMemo(()=>{const d=gH(o);return{store:o,subscription:d,getServerState:a?()=>a:void 0}},[o,a]),c=x.useMemo(()=>o.getState(),[o]);wH(()=>{const{subscription:d}=u;return d.onStateChange=d.notifyNestedSubs,d.trySubscribe(),c!==o.getState()&&d.notifyNestedSubs(),()=>{d.tryUnsubscribe(),d.onStateChange=void 0}},[u,c]);const f=n||EH;return x.createElement(f.Provider,{value:u},t)}var OH=AH,TH=(e,t)=>t,F0=G([TH,rt,mj,Ot,yC,la,HL,It],VL),Z0=e=>{var t=e.currentTarget.getBoundingClientRect(),n=t.width/e.currentTarget.offsetWidth,a=t.height/e.currentTarget.offsetHeight;return{chartX:Math.round((e.clientX-t.left)/n),chartY:Math.round((e.clientY-t.top)/a)}},u6=Hn("mouseClick"),s6=Eu();s6.startListening({actionCreator:u6,effect:(e,t)=>{var n=e.payload,a=F0(t.getState(),Z0(n));a?.activeIndex!=null&&t.dispatch(Z$({activeIndex:a.activeIndex,activeDataKey:void 0,activeCoordinate:a.activeCoordinate}))}});var Jm=Hn("mouseMove"),c6=Eu();c6.startListening({actionCreator:Jm,effect:(e,t)=>{var n=e.payload,a=t.getState(),o=D0(a,a.tooltip.settings.shared),u=F0(a,Z0(n));o==="axis"&&(u?.activeIndex!=null?t.dispatch(sC({activeIndex:u.activeIndex,activeDataKey:void 0,activeCoordinate:u.activeCoordinate})):t.dispatch(uC()))}});var BE={accessibilityLayer:!0,barCategoryGap:"10%",barGap:4,barSize:void 0,className:void 0,maxBarSize:void 0,stackOffset:"none",syncId:void 0,syncMethod:"index"},f6=On({name:"rootProps",initialState:BE,reducers:{updateOptions:(e,t)=>{var n;e.accessibilityLayer=t.payload.accessibilityLayer,e.barCategoryGap=t.payload.barCategoryGap,e.barGap=(n=t.payload.barGap)!==null&&n!==void 0?n:BE.barGap,e.barSize=t.payload.barSize,e.maxBarSize=t.payload.maxBarSize,e.stackOffset=t.payload.stackOffset,e.syncId=t.payload.syncId,e.syncMethod=t.payload.syncMethod,e.className=t.payload.className}}}),jH=f6.reducer,{updateOptions:CH}=f6.actions,d6=On({name:"polarOptions",initialState:null,reducers:{updatePolarOptions:(e,t)=>t.payload}}),{updatePolarOptions:aX}=d6.actions,MH=d6.reducer,h6=Hn("keyDown"),p6=Hn("focus"),Q0=Eu();Q0.startListening({actionCreator:h6,effect:(e,t)=>{var n=t.getState(),a=n.rootProps.accessibilityLayer!==!1;if(a){var{keyboardInteraction:o}=n.tooltip,u=e.payload;if(!(u!=="ArrowRight"&&u!=="ArrowLeft"&&u!=="Enter")){var c=Number(z0(o,Ko(n))),f=la(n);if(u==="Enter"){var d=sf(n,"axis","hover",String(o.index));t.dispatch(Gm({active:!o.active,activeIndex:o.index,activeDataKey:o.dataKey,activeCoordinate:d}));return}var h=q$(n),p=h==="left-to-right"?1:-1,m=u==="ArrowRight"?1:-1,y=c+m*p;if(!(f==null||y>=f.length||y<0)){var b=sf(n,"axis","hover",String(y));t.dispatch(Gm({active:!0,activeIndex:y.toString(),activeDataKey:void 0,activeCoordinate:b}))}}}}});Q0.startListening({actionCreator:p6,effect:(e,t)=>{var n=t.getState(),a=n.rootProps.accessibilityLayer!==!1;if(a){var{keyboardInteraction:o}=n.tooltip;if(!o.active&&o.index==null){var u="0",c=sf(n,"axis","hover",String(u));t.dispatch(Gm({activeDataKey:void 0,active:!0,activeIndex:u,activeCoordinate:c}))}}}});var $n=Hn("externalEvent"),g6=Eu();g6.startListening({actionCreator:$n,effect:(e,t)=>{if(e.payload.handler!=null){var n=t.getState(),a={activeCoordinate:zL(n),activeDataKey:_L(n),activeIndex:yu(n),activeLabel:wC(n),activeTooltipIndex:yu(n),isTooltipActive:PL(n)};e.payload.handler(a,e.payload.reactEvent)}}});var kH=G([Go],e=>e.tooltipItemPayloads),_H=G([kH,zu,(e,t,n)=>t,(e,t,n)=>n],(e,t,n,a)=>{var o=e.find(f=>f.settings.dataKey===a);if(o!=null){var{positions:u}=o;if(u!=null){var c=t(u,n);return c}}}),m6=Hn("touchMove"),v6=Eu();v6.startListening({actionCreator:m6,effect:(e,t)=>{var n=e.payload,a=t.getState(),o=D0(a,a.tooltip.settings.shared);if(o==="axis"){var u=F0(a,Z0({clientX:n.touches[0].clientX,clientY:n.touches[0].clientY,currentTarget:n.currentTarget}));u?.activeIndex!=null&&t.dispatch(sC({activeIndex:u.activeIndex,activeDataKey:void 0,activeCoordinate:u.activeCoordinate}))}else if(o==="item"){var c,f=n.touches[0],d=document.elementFromPoint(f.clientX,f.clientY);if(!d||!d.getAttribute)return;var h=d.getAttribute(JP),p=(c=d.getAttribute(eN))!==null&&c!==void 0?c:void 0,m=_H(t.getState(),h,p);t.dispatch(F$({activeDataKey:p,activeIndex:h,activeCoordinate:m}))}}});var DH=SO({brush:bI,cartesianAxis:eI,chartData:fB,errorBars:cI,graphicalItems:HU,layout:OP,legend:DN,options:oB,polarAxis:kU,polarOptions:MH,referenceElements:TI,rootProps:jH,tooltip:Q$}),zH=function(t){return Z8({reducer:DH,preloadedState:t,middleware:n=>n({serializableCheck:!1}).concat([s6.middleware,c6.middleware,Q0.middleware,g6.middleware,v6.middleware]),enhancers:n=>{var a=n;return typeof n=="function"&&(a=n()),a.concat(PO({type:"raf"}))},devTools:$o.devToolsEnabled})};function PH(e){var{preloadedState:t,children:n,reduxStoreName:a}=e,o=Tn(),u=x.useRef(null);if(o)return n;u.current==null&&(u.current=zH(t));var c=Nv;return x.createElement(OH,{context:c,store:u.current},n)}function NH(e){var{layout:t,margin:n}=e,a=Xt(),o=Tn();return x.useEffect(()=>{o||(a(SP(t)),a(wP(n)))},[a,o,t,n]),null}function RH(e){var t=Xt();return x.useEffect(()=>{t(CH(e))},[t,e]),null}var $H=["children"];function LH(e,t){if(e==null)return{};var n,a,o=BH(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function BH(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function gf(){return gf=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},gf.apply(null,arguments)}var UH={width:"100%",height:"100%",display:"block"},IH=x.forwardRef((e,t)=>{var n=rT(),a=aT(),o=oT();if(!Co(n)||!Co(a))return null;var{children:u,otherAttributes:c,title:f,desc:d}=e,h,p;return typeof c.tabIndex=="number"?h=c.tabIndex:h=o?0:void 0,typeof c.role=="string"?p=c.role:p=o?"application":void 0,x.createElement(GA,gf({},c,{title:f,desc:d,role:p,tabIndex:h,width:n,height:a,style:UH,ref:t}),u)}),qH=e=>{var{children:t}=e,n=me(Rf);if(!n)return null;var{width:a,height:o,y:u,x:c}=n;return x.createElement(GA,{width:a,height:o,x:c,y:u},t)},UE=x.forwardRef((e,t)=>{var{children:n}=e,a=LH(e,$H),o=Tn();return o?x.createElement(qH,null,n):x.createElement(IH,gf({ref:t},a),n)});function HH(){var e=Xt(),[t,n]=x.useState(null),a=me(WP);return x.useEffect(()=>{if(t!=null){var o=t.getBoundingClientRect(),u=o.width/t.offsetWidth;cn(u)&&u!==a&&e(AP(u))}},[t,e,a]),n}function IE(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function YH(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?IE(Object(n),!0).forEach(function(a){GH(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):IE(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function GH(e,t,n){return(t=KH(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function KH(e){var t=XH(e,"string");return typeof t=="symbol"?t:t+""}function XH(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Ai(){return Ai=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Ai.apply(null,arguments)}var VH=()=>(xB(),null);function mf(e){if(typeof e=="number")return e;if(typeof e=="string"){var t=parseFloat(e);if(!Number.isNaN(t))return t}return 0}var FH=x.forwardRef((e,t)=>{var n,a,o=x.useRef(null),[u,c]=x.useState({containerWidth:mf((n=e.style)===null||n===void 0?void 0:n.width),containerHeight:mf((a=e.style)===null||a===void 0?void 0:a.height)}),f=x.useCallback((h,p)=>{c(m=>{var y=Math.round(h),b=Math.round(p);return m.containerWidth===y&&m.containerHeight===b?m:{containerWidth:y,containerHeight:b}})},[]),d=x.useCallback(h=>{if(typeof t=="function"&&t(h),h!=null){var{width:p,height:m}=h.getBoundingClientRect();f(p,m);var y=A=>{var{width:E,height:w}=A[0].contentRect;f(E,w)},b=new ResizeObserver(y);b.observe(h),o.current=b}},[t,f]);return x.useEffect(()=>()=>{var h=o.current;h?.disconnect()},[f]),x.createElement(x.Fragment,null,x.createElement(Lf,{width:u.containerWidth,height:u.containerHeight}),x.createElement("div",Ai({ref:d},e)))}),ZH=x.forwardRef((e,t)=>{var{width:n,height:a}=e,[o,u]=x.useState({containerWidth:mf(n),containerHeight:mf(a)}),c=x.useCallback((d,h)=>{u(p=>{var m=Math.round(d),y=Math.round(h);return p.containerWidth===m&&p.containerHeight===y?p:{containerWidth:m,containerHeight:y}})},[]),f=x.useCallback(d=>{if(typeof t=="function"&&t(d),d!=null){var{width:h,height:p}=d.getBoundingClientRect();c(h,p)}},[t,c]);return x.createElement(x.Fragment,null,x.createElement(Lf,{width:o.containerWidth,height:o.containerHeight}),x.createElement("div",Ai({ref:f},e)))}),QH=x.forwardRef((e,t)=>{var{width:n,height:a}=e;return x.createElement(x.Fragment,null,x.createElement(Lf,{width:n,height:a}),x.createElement("div",Ai({ref:t},e)))}),WH=x.forwardRef((e,t)=>{var{width:n,height:a}=e;return Zr(n)||Zr(a)?x.createElement(ZH,Ai({},e,{ref:t})):x.createElement(QH,Ai({},e,{ref:t}))});function JH(e){return e===!0?FH:WH}var eY=x.forwardRef((e,t)=>{var{children:n,className:a,height:o,onClick:u,onContextMenu:c,onDoubleClick:f,onMouseDown:d,onMouseEnter:h,onMouseLeave:p,onMouseMove:m,onMouseUp:y,onTouchEnd:b,onTouchMove:A,onTouchStart:E,style:w,width:j,responsive:M,dispatchTouchEvents:k=!0}=e,N=x.useRef(null),D=Xt(),[L,Y]=x.useState(null),[F,W]=x.useState(null),le=HH(),te=qv(),ae=te?.width>0?te.width:j,se=te?.height>0?te.height:o,ge=x.useCallback(ee=>{le(ee),typeof t=="function"&&t(ee),Y(ee),W(ee),ee!=null&&(N.current=ee)},[le,t,Y,W]),ve=x.useCallback(ee=>{D(u6(ee)),D($n({handler:u,reactEvent:ee}))},[D,u]),$=x.useCallback(ee=>{D(Jm(ee)),D($n({handler:h,reactEvent:ee}))},[D,h]),K=x.useCallback(ee=>{D(uC()),D($n({handler:p,reactEvent:ee}))},[D,p]),oe=x.useCallback(ee=>{D(Jm(ee)),D($n({handler:m,reactEvent:ee}))},[D,m]),ue=x.useCallback(()=>{D(p6())},[D]),Ae=x.useCallback(ee=>{D(h6(ee.key))},[D]),Ne=x.useCallback(ee=>{D($n({handler:c,reactEvent:ee}))},[D,c]),Ce=x.useCallback(ee=>{D($n({handler:f,reactEvent:ee}))},[D,f]),Te=x.useCallback(ee=>{D($n({handler:d,reactEvent:ee}))},[D,d]),Ge=x.useCallback(ee=>{D($n({handler:y,reactEvent:ee}))},[D,y]),Ie=x.useCallback(ee=>{D($n({handler:E,reactEvent:ee}))},[D,E]),qt=x.useCallback(ee=>{k&&D(m6(ee)),D($n({handler:A,reactEvent:ee}))},[D,k,A]),Vt=x.useCallback(ee=>{D($n({handler:b,reactEvent:ee}))},[D,b]),Ft=JH(M);return x.createElement(jC.Provider,{value:L},x.createElement(uz.Provider,{value:F},x.createElement(Ft,{width:ae??w?.width,height:se??w?.height,className:nt("recharts-wrapper",a),style:YH({position:"relative",cursor:"default",width:ae,height:se},w),onClick:ve,onContextMenu:Ne,onDoubleClick:Ce,onFocus:ue,onKeyDown:Ae,onMouseDown:Te,onMouseEnter:$,onMouseLeave:K,onMouseMove:oe,onMouseUp:Ge,onTouchEnd:Vt,onTouchMove:qt,onTouchStart:Ie,ref:ge},x.createElement(VH,null),n)))}),tY=["width","height","responsive","children","className","style","compact","title","desc"];function nY(e,t){if(e==null)return{};var n,a,o=rY(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function rY(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var aY=x.forwardRef((e,t)=>{var{width:n,height:a,responsive:o,children:u,className:c,style:f,compact:d,title:h,desc:p}=e,m=nY(e,tY),y=br(m);return d?x.createElement(x.Fragment,null,x.createElement(Lf,{width:n,height:a}),x.createElement(UE,{otherAttributes:y,title:h,desc:p},u)):x.createElement(eY,{className:c,style:f,width:n,height:a,responsive:o,onClick:e.onClick,onMouseLeave:e.onMouseLeave,onMouseEnter:e.onMouseEnter,onMouseMove:e.onMouseMove,onMouseDown:e.onMouseDown,onMouseUp:e.onMouseUp,onContextMenu:e.onContextMenu,onDoubleClick:e.onDoubleClick,onTouchStart:e.onTouchStart,onTouchMove:e.onTouchMove,onTouchEnd:e.onTouchEnd},x.createElement(UE,{otherAttributes:y,title:h,desc:p,ref:t},x.createElement(CI,null,u)))});function ev(){return ev=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},ev.apply(null,arguments)}var iY={top:5,right:5,bottom:5,left:5},oY={accessibilityLayer:!0,layout:"horizontal",stackOffset:"none",barCategoryGap:"10%",barGap:4,margin:iY,reverseStackOrder:!1,syncMethod:"index",responsive:!1},lY=x.forwardRef(function(t,n){var a,o=Gn(t.categoricalChartProps,oY),{chartName:u,defaultTooltipEventType:c,validateTooltipEventTypes:f,tooltipPayloadSearcher:d,categoricalChartProps:h}=t,p={chartName:u,defaultTooltipEventType:c,validateTooltipEventTypes:f,tooltipPayloadSearcher:d,eventEmitter:void 0};return x.createElement(PH,{preloadedState:{options:p},reduxStoreName:(a=h.id)!==null&&a!==void 0?a:u},x.createElement(yI,{chartData:h.data}),x.createElement(NH,{layout:o.layout,margin:o.margin}),x.createElement(RH,{accessibilityLayer:o.accessibilityLayer,barCategoryGap:o.barCategoryGap,maxBarSize:o.maxBarSize,stackOffset:o.stackOffset,barGap:o.barGap,barSize:o.barSize,syncId:o.syncId,syncMethod:o.syncMethod,className:o.className}),x.createElement(aY,ev({},o,{ref:n})))}),uY=["axis"],sY=x.forwardRef((e,t)=>x.createElement(lY,{chartName:"LineChart",defaultTooltipEventType:"axis",validateTooltipEventTypes:uY,tooltipPayloadSearcher:aB,categoricalChartProps:e,ref:t}));const qE=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,HE=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`,cY=O.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
`,fY=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`,dY=O.div`
  font-size: 12px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
`,nm=O.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;

  &:last-child {
    margin-bottom: 0;
  }
`,rm=O.span`
  font-weight: 600;
  color: #1f2937;
`,hY=e=>{const{active:t,payload:n}=e;if(!t||!n||!n.length)return null;const a=n[0].payload;return S.jsxs(fY,{children:[S.jsxs(dY,{children:["Session ",a.sessionNumber]}),S.jsxs(nm,{children:["Date: ",S.jsx(rm,{children:a.date})]}),S.jsxs(nm,{children:["Average:"," ",S.jsx(rm,{children:a.averagePerArrow.toFixed(2)})]}),S.jsxs(nm,{children:["Score: ",S.jsx(rm,{children:a.totalScore})," (",a.arrowCount," arrows)"]})]})},pY=({sessions:e,onSessionClick:t})=>{const n=e.map((o,u)=>({sessionNumber:u+1,averagePerArrow:o.average,sessionId:o.id,date:new Date(o.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric"}),totalScore:o.totalScore,arrowCount:o.arrowCount})).reverse(),a=o=>{t&&t(o.sessionId)};return e.length===0?S.jsxs(qE,{children:[S.jsx(HE,{children:"Session Consistency"}),S.jsx(cY,{children:"No session data available. Start recording sessions to see your consistency trends!"})]}):S.jsxs(qE,{children:[S.jsx(HE,{children:"Session Consistency"}),S.jsx(jN,{width:"100%",height:300,children:S.jsxs(sY,{data:n,margin:{top:5,right:20,left:0,bottom:5},children:[S.jsx(WC,{strokeDasharray:"3 3",stroke:"#e5e7eb"}),S.jsx(o6,{dataKey:"sessionNumber",label:{value:"Session Number",position:"insideBottom",offset:-5,style:{fontSize:12,fill:"#6b7280"}},tick:{fontSize:12,fill:"#6b7280"},stroke:"#9ca3af"}),S.jsx(l6,{label:{value:"Average Per Arrow",angle:-90,position:"insideLeft",style:{fontSize:12,fill:"#6b7280"}},tick:{fontSize:12,fill:"#6b7280"},stroke:"#9ca3af",domain:[0,10]}),S.jsx(CB,{content:S.jsx(hY,{}),cursor:{stroke:"#3b82f6",strokeWidth:2}}),S.jsx(i6,{type:"monotone",dataKey:"averagePerArrow",stroke:"#3b82f6",strokeWidth:2,dot:{fill:"#3b82f6",r:4,cursor:t?"pointer":"default"},activeDot:{r:6,fill:"#2563eb",cursor:t?"pointer":"default",onClick:o=>{t&&o&&typeof o=="object"&&a(o)}}})]})})]})},gY=O.div`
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
`,mY=O.svg`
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
`,tu=O.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`,vY=O.circle`
  stroke: ${e=>e.$isMiss?"#9ca3af":e.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${e=>e.$isMiss?"#6b7280":e.$isX?"#ff0000":"#ff6b6b"};
  opacity: ${e=>e.$isMiss?.7:.9};
`,yY=O.text`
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
`,bY=O.circle`
  fill: none;
  stroke: ${Ao.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`,tv=({size:e,arrows:t,width:n=300,height:a=300,showNumbers:o=!0,showArrowScores:u=!0,expansionFactor:c=1.5,centroid:f=null,"data-testid":d})=>{const h=iu[e],p=n*c,m=a*c,y=p/2,b=m/2,A=n/h.totalDiameter,E=[...h.rings].sort((w,j)=>j.outerRadius-w.outerRadius);return S.jsx(gY,{"data-testid":d,children:S.jsxs(mY,{width:p,height:m,viewBox:`0 0 ${p} ${m}`,children:[S.jsx("circle",{cx:y,cy:b,r:h.totalDiameter/2*A,fill:"#ffffff"}),E.map(w=>S.jsx("g",{children:S.jsx("circle",{cx:y,cy:b,r:w.outerRadius*A,fill:w.color,stroke:Ao.RING_LINE,strokeWidth:w.ring%2===1?2:1})},w.ring)),S.jsx(bY,{cx:y,cy:b,r:h.xRingRadius*A}),o&&h.rings.map(w=>{const j=(w.innerRadius+w.outerRadius)/2*A,M=w.color===Ao.WHITE?"#000000":"#ffffff",k=14;return S.jsxs("g",{children:[S.jsx(tu,{x:y,y:b-j,fontSize:k,fill:M,children:w.score}),S.jsx(tu,{x:y,y:b+j,fontSize:k,fill:M,children:w.score}),S.jsx(tu,{x:y-j,y:b,fontSize:k,fill:M,children:w.score}),S.jsx(tu,{x:y+j,y:b,fontSize:k,fill:M,children:w.score})]},`text-${w.ring}`)}),S.jsx(tu,{x:y,y:b,fontSize:12,fill:"#000000",fontWeight:"bold",children:"X"}),t.map(w=>{const j=om(w.x,w.y,n,a,e),M=j.x+(p-n)/2,k=j.y+(m-a)/2;return S.jsxs("g",{"data-arrow":"true",children:[S.jsx(vY,{cx:M,cy:k,r:6,$isX:w.isX,$isMiss:w.isMiss,"data-arrow":"true"}),u&&S.jsx(yY,{x:M,y:k,$isMiss:w.isMiss,children:w.isMiss?"M":w.isX?"X":w.score})]},w.id)}),f&&(()=>{const w=om(f.x,f.y,n,a,e),j=w.x+(p-n)/2,M=w.y+(m-a)/2;return S.jsxs("g",{"data-testid":"group-centre-marker",pointerEvents:"none",opacity:.75,children:[S.jsx("line",{x1:j-12,y1:M,x2:j+12,y2:M,stroke:"#111827",strokeWidth:2}),S.jsx("line",{x1:j,y1:M-12,x2:j,y2:M+12,stroke:"#111827",strokeWidth:2}),S.jsx("circle",{cx:j,cy:M,r:5,fill:"none",stroke:"#ffffff",strokeWidth:2})]})})()]})})},YE=O.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,vc=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #3b82f6;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
`,yc=O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`,bc=O.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 4px;
`,xc=O.span`
  cursor: help;
  color: #9ca3af;
  font-size: 14px;
`,wc=O.div`
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
`,Sc=O.span`
  font-size: 16px;
  font-weight: 600;
  color: #6b7280;
  margin-left: 4px;
`,xY=O.div`
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-transform: capitalize;
  background: ${e=>{switch(e.$assessment){case"excellent":return"#d1fae5";case"good":return"#dbeafe";case"fair":return"#fef3c7";case"needs-work":return"#fee2e2";default:return"#f3f4f6"}}};
  color: ${e=>{switch(e.$assessment){case"excellent":return"#065f46";case"good":return"#1e40af";case"fair":return"#92400e";case"needs-work":return"#991b1b";default:return"#374151"}}};
`,wY=O.div`
  margin-top: 4px;
`,SY=O.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`,EY=O.div`
  font-size: 13px;
  color: #6b7280;
  text-align: center;
`,AY=O.div`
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
`,Ec=O.div`
  position: relative;
`,OY=({metrics:e})=>{const[t,n]=x.useState(null),a=c=>f=>{const d=f.currentTarget.getBoundingClientRect();n({text:c,x:d.left+d.width/2,y:d.top-10})},o=()=>{n(null)};if(!e)return S.jsx(YE,{children:S.jsxs(SY,{children:["Select a session to view grouping analysis.",S.jsx("br",{}),"Requires at least 3 arrows to calculate grouping metrics."]})});const u=c=>c.toFixed(2);return S.jsxs(YE,{children:[S.jsx(Ec,{children:S.jsxs(vc,{children:[S.jsx(yc,{children:S.jsxs(bc,{children:["Mean Radius (MR)",S.jsx(xc,{onMouseEnter:a("Average distance of all arrows from the group center"),onMouseLeave:o,children:"ⓘ"})]})}),S.jsxs(wc,{children:[u(e.meanRadius),S.jsx(Sc,{children:"cm"})]})]})}),S.jsx(Ec,{children:S.jsxs(vc,{children:[S.jsx(yc,{children:S.jsxs(bc,{children:["CEP",S.jsx(xc,{onMouseEnter:a("Circular Error Probable: radius containing 50% of arrows (≈ 0.94 × MR)"),onMouseLeave:o,children:"ⓘ"})]})}),S.jsxs(wc,{children:[u(e.cep),S.jsx(Sc,{children:"cm"})]})]})}),S.jsx(Ec,{children:S.jsxs(vc,{children:[S.jsx(yc,{children:S.jsxs(bc,{children:["Radial SD",S.jsx(xc,{onMouseEnter:a("Standard deviation of arrow distances from center"),onMouseLeave:o,children:"ⓘ"})]})}),S.jsxs(wc,{children:[u(e.radialStdDev),S.jsx(Sc,{children:"cm"})]})]})}),S.jsx(Ec,{children:S.jsxs(vc,{children:[S.jsx(yc,{children:S.jsxs(bc,{children:["Extreme Spread",S.jsx(xc,{onMouseEnter:a("Maximum distance between any two arrows in the group"),onMouseLeave:o,children:"ⓘ"})]})}),S.jsxs(wc,{children:[u(e.extremeSpread),S.jsx(Sc,{children:"cm"})]})]})}),e.missCount?S.jsxs(EY,{"data-testid":"grouping-miss-count",children:[e.missCount," ",e.missCount===1?"miss":"misses"," not included in these metrics"]}):null,S.jsx(wY,{children:S.jsx(xY,{$assessment:e.assessment,children:e.assessment.replace("-"," ")})}),t&&S.jsx(AY,{style:{left:t.x,top:t.y,transform:"translateX(-50%) translateY(-100%)"},children:t.text})]})},y6=6,TY=3,jY=.01,CY=new Set(["recurve","compound"]);function MY(e){return e.every(t=>t===void 0||CY.has(t))}function kY(e,t){return e/2*(Math.pow(t,-2/e)-1)}function _Y(e){const{x:t,y:n}=e.centroid,a=Math.hypot(t,n),o=DY(t,n),{vertical:u,horizontal:c}=zY(a,o),f=e.arrowCount,d=(Ik[e.targetSize]??40)/20,h=f>=y6,p=e.radialStdDev>0?(f-1)*a*a/(e.radialStdDev*e.radialStdDev):a>0?1/0:0,m=f>=2&&p>kY(2*(f-1),jY)&&a>=d/4,y=h&&m,b=[u,c].filter(Boolean).join("-"),A=[u==="high"?"up":u==="low"?"down":null,c].filter(Boolean),E=[u==="high"?"down":u==="low"?"up":null,c==="left"?"right":c==="right"?"left":null].filter(Boolean),w=e.sighted??!0;return{dx:t,dy:n,distance:a,clock:o,vertical:u,horizontal:c,meaningful:y,reason:h?m?null:"centred":"too-few-arrows",description:y?`Group is ${a.toFixed(1)} cm ${b} (${o} o'clock)`:null,hint:y?w?`Move sight ${A.join(" and ")}`:`Aim ${E.join(" and ")}`:null}}function DY(e,t){if(e===0&&t===0)return 12;const n=Math.atan2(e,-t),a=Math.round((n+2*Math.PI)%(2*Math.PI)/(Math.PI/6));return a===0?12:a}function zY(e,t){if(e===0)return{vertical:null,horizontal:null};const n=t===3||t===9?null:t>=4&&t<=8?"low":"high",a=t===12||t===6?null:t<6?"right":"left";return{vertical:n,horizontal:a}}const PY=O.div`
  margin-top: 16px;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
`,NY=O.div`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 8px;
`,GE=O.div`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
`,RY=O.div`
  margin-top: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #1d4ed8;
`,am=O.div`
  margin-top: 8px;
  font-size: 13px;
  color: #6b7280;
`,$Y=({group:e,sighted:t})=>{const n=_Y({...e,sighted:t}),a=e.missCount>0?S.jsxs(am,{"data-testid":"group-offset-misses",children:[e.missCount," ",e.missCount===1?"miss is":"misses are"," not included: the true offset may be larger."]}):null;return S.jsxs(PY,{"data-testid":"group-offset-card",children:[S.jsxs(NY,{children:["Group centre (",e.targetSize," at ",e.distance,")"]}),n.meaningful?S.jsxs(S.Fragment,{children:[S.jsx(GE,{"data-testid":"group-offset",children:n.description}),S.jsx(RY,{"data-testid":"sight-hint",children:n.hint}),S.jsxs(am,{children:[t?"Move the sight toward the group.":"No sight on this bow: move your point of aim away from the group."," ","Check with another end before a big change; ends shot before and after a change in this session are averaged together."]}),a]}):S.jsxs(S.Fragment,{children:[S.jsxs(GE,{"data-testid":"group-offset",children:[n.distance.toFixed(1)," cm from the X (",n.clock," ","o'clock)"]}),S.jsx(am,{"data-testid":"sight-hint-unavailable",children:n.reason==="too-few-arrows"?`${t?"A sight":"An aiming"} hint needs at least ${y6} arrows on this face and distance.`:`Not clearly off centre for a group this scattered: no ${t?"sight":"aim"} change needed yet.`}),a]})]})};function Ac(e){return`${e.distance}|${e.targetSize}`}const KE=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,XE=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`,VE=O.div`
  margin-bottom: 20px;
`,FE=O.select`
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
`,LY=O.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`,BY=O.div`
  display: flex;
  flex-direction: column;
`,UY=O.div`
  display: flex;
  flex-direction: column;
`,IY=O.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`,qY=O.div`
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
`,HY=({data:e})=>{const[t,n]=x.useState(""),[a,o]=x.useState(""),u=e.sessions.filter(E=>{const w=e.groupingMetrics[E.id];return w&&w.arrowCount>=3});yr.useEffect(()=>{u.length>0&&!t&&n(u[0].id)},[u,t]);const c=u.find(E=>E.id===t),d=(c?e.groupingMetrics[c.id]:void 0)?.groups??[],h=d.find(E=>Ac(E)===a)??d[0]??null,p=h?(c?.ends??[]).filter(E=>E.arrows.length>0&&(E.targetSize??"40cm")===h.targetSize&&(E.distance?.label??"unknown")===h.distance):[],m=p.flatMap(E=>E.arrows).filter(E=>!E.isMiss&&E.score>0),y=MY(p.map(E=>E.bowType)),b=!!h&&h.arrowCount>=TY,A=h?.targetSize??"40cm";return u.length===0?S.jsxs(KE,{children:[S.jsx(XE,{children:"Grouping Analysis"}),S.jsxs(IY,{children:["No sessions with sufficient data for grouping analysis.",S.jsx("br",{}),"Grouping metrics require at least 3 arrows per session."]})]}):S.jsxs(KE,{children:[S.jsx(XE,{children:"Grouping Analysis"}),S.jsx(VE,{children:S.jsx(FE,{value:t,onChange:E=>{n(E.target.value),o("")},children:u.map((E,w)=>{const j=new Date(E.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});return S.jsxs("option",{value:E.id,children:["Session ",u.length-w,": ",j," (",E.arrowCount," arrows, ",E.totalScore," points)"]},E.id)})})}),d.length>1&&S.jsx(VE,{children:S.jsx(FE,{"aria-label":"Face and distance","data-testid":"grouping-face-select",value:h?Ac(h):"",onChange:E=>o(E.target.value),children:d.map(E=>S.jsxs("option",{value:Ac(E),children:[E.targetSize," at ",E.distance," (",E.arrowCount," ","arrows)"]},Ac(E)))})}),S.jsxs(LY,{children:[S.jsx(BY,{children:S.jsx(qY,{children:c&&S.jsx(tv,{size:A,arrows:m,width:400,height:400,showNumbers:!1,showArrowScores:!0,centroid:b&&h?h.centroid:null})})}),S.jsxs(UY,{children:[S.jsx(OY,{metrics:h&&h.arrowCount>=3?h:null}),b&&h&&S.jsx($Y,{group:h,sighted:y})]})]})]})},YY=O.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,GY=O.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
`,KY=O.div`
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`,im=O.h4`
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  margin: 0 0 8px 0;
`,XY=O.div`
  display: grid;
  grid-template-columns: 28px 1fr 72px;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #374151;
  margin-bottom: 4px;
`,VY=O.div`
  background: #f3f4f6;
  border-radius: 4px;
  height: 14px;
  overflow: hidden;
`,FY=O.div`
  width: ${e=>e.$width}%;
  height: 100%;
  background: ${e=>e.$color};
`,ZY=O.span`
  text-align: right;
  font-variant-numeric: tabular-nums;
`,QY=O.table`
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
`,ZE=O.p`
  font-size: 12px;
  color: #6b7280;
  margin: 8px 0 0 0;
`,WY=O.p`
  font-size: 14px;
  color: #374151;
  margin: 0 0 12px 0;
`,JY={X:"#eab308",10:"#facc15",9:"#fde047",8:"#ef4444",7:"#f87171",6:"#3b82f6",5:"#60a5fa",4:"#1f2937",3:"#4b5563",2:"#d1d5db",1:"#e5e7eb",M:"#9ca3af"};function eG(e){const t=e%100>=11&&e%100<=13?"th":{1:"st",2:"nd",3:"rd"}[e%10]??"th";return`${e}${t}`}const tG=({breakdown:e})=>{if(!e||e.arrowCount===0)return null;const t=e.byPosition.some(a=>a.arrowCount!==e.byPosition[0].arrowCount),n=Math.max(...e.zones.map(a=>a.count),1);return S.jsxs(YY,{"data-testid":"score-breakdown",children:[S.jsx(GY,{children:"Score Breakdown"}),S.jsxs(KY,{children:[S.jsxs("div",{children:[S.jsxs(im,{children:["Rings hit (",e.arrowCount," arrows)"]}),e.zones.map(a=>S.jsxs(XY,{"data-testid":`zone-row-${a.zone}`,children:[S.jsx("span",{children:a.zone}),S.jsx(VY,{children:S.jsx(FY,{$width:a.count/n*100,$color:JY[a.zone]??"#9ca3af"})}),S.jsxs(ZY,{"data-testid":`zone-count-${a.zone}`,children:[a.count," · ",a.percent.toFixed(0),"%"]})]},a.zone))]}),S.jsxs("div",{children:[S.jsx(im,{children:"Misses"}),S.jsxs(WY,{"data-testid":"breakdown-miss-rate",children:[e.missCount," of ",e.arrowCount," arrows (",e.missRate.toFixed(1),"%)"]}),S.jsx(im,{children:"Average by arrow in the end"}),S.jsxs(QY,{"data-testid":"position-table",children:[S.jsx("thead",{children:S.jsxs("tr",{children:[S.jsx("th",{children:"Arrow"}),S.jsx("th",{children:"Average"}),S.jsx("th",{children:"n"})]})}),S.jsx("tbody",{children:e.byPosition.map(a=>S.jsxs("tr",{"data-testid":`position-row-${a.position}`,children:[S.jsx("td",{children:eG(a.position)}),S.jsx("td",{children:a.average.toFixed(2)}),S.jsx("td",{children:a.arrowCount})]},a.position))})]}),S.jsx(ZE,{children:"Small samples vary a lot: compare positions only when n is large."}),t&&S.jsx(ZE,{"data-testid":"position-mixed-ends",children:"Ends of different sizes: later positions come only from the longer ends, so compare them with care."})]})]})]})},nG=O.div`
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
`,rG=O.div`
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
`,aG=O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 2px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,iG=O.h2`
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`,oG=O.button`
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
`,lG=O.div`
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
`,uG=O.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 80px 20px;
  color: #6b7280;
  font-size: 16px;
`,sG=O.div`
  padding: 40px 20px;
  text-align: center;
`,cG=O.h3`
  font-size: 18px;
  font-weight: 600;
  color: #ef4444;
  margin: 0 0 12px 0;
`,fG=O.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`,dG=O.button`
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
`,hG=({isOpen:e,onClose:t})=>{const{data:n,loading:a,error:o,filters:u,setFilters:c,refetch:f}=qD(void 0,e);x.useEffect(()=>{const h=p=>{p.key==="Escape"&&e&&t()};return e&&(document.addEventListener("keydown",h),document.body.style.overflow="hidden"),()=>{document.removeEventListener("keydown",h),document.body.style.overflow="unset"}},[e,t]);const d=h=>{h.target===h.currentTarget&&t()};return e?S.jsx(nG,{$isOpen:e,onClick:d,children:S.jsxs(rG,{children:[S.jsxs(aG,{children:[S.jsx(iG,{children:"Performance Metrics"}),S.jsx(oG,{onClick:t,"aria-label":"Close modal",children:"×"})]}),S.jsxs(lG,{children:[S.jsx(ZD,{filters:u,onFiltersChange:c}),a&&S.jsx(uG,{children:"Loading metrics..."}),o&&S.jsxs(sG,{children:[S.jsx(cG,{children:"Error Loading Metrics"}),S.jsx(fG,{children:o}),S.jsx(dG,{onClick:f,children:"Retry"})]}),!a&&!o&&n&&S.jsxs(S.Fragment,{children:[S.jsx(WD,{summary:n.summary}),S.jsx(pY,{sessions:n.sessions}),S.jsx(tG,{breakdown:n.breakdown}),S.jsx(HY,{data:n})]})]})]})}):null},pG=O.button`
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
`,QE=()=>{const[e,t]=x.useState(!1),n=x.useRef(null),a=()=>{t(!0)},o=()=>{t(!1)};return S.jsxs(S.Fragment,{children:[S.jsx(pG,{ref:n,onClick:a,"aria-label":"View Performance Metrics",title:"View Performance Metrics","data-testid":"metrics-button",children:"📊"}),S.jsx(hG,{isOpen:e,onClose:o})]})};class gG{constructor(){ln(this,"listeners",new Set);ln(this,"_isOnline",ov);ln(this,"handleOnline",()=>{this._isOnline=!0,this.notifyListeners(!0)});ln(this,"handleOffline",()=>{this._isOnline=!1,this.notifyListeners(!1)})}async verifyConnectivity(){}get isOnline(){return this._isOnline}addListener(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}notifyListeners(t){this.listeners.forEach(n=>{try{n(t)}catch{}})}async checkConnectivity(){return await this.verifyConnectivity(),this._isOnline}destroy(){window.removeEventListener("online",this.handleOnline),window.removeEventListener("offline",this.handleOffline),this.listeners.clear()}}const La=new gG;function mG(){const[e,t]=yr.useState(La.isOnline);return yr.useEffect(()=>La.addListener(t),[]),e}function Jn(){return La.isOnline}function vG(e,t){return t?e.sessionToken&&e.sessionToken!==t?{action:"drop",reason:"token-mismatch"}:!e.sessionToken&&e.type!=="upload-picture"?{action:"drop",reason:"no-item-token"}:{action:"replay",token:e.sessionToken??t}:{action:"defer"}}function yG(e){return{"Content-Type":"application/json","X-Session-Token":e}}const WE=5,bG=1e3,xG=6e4;class wG{constructor(){ln(this,"listeners",new Set);ln(this,"isSyncing",!1);ln(this,"pendingCount",0);ln(this,"lastSyncTime");ln(this,"lastError");ln(this,"syncIntervalId");ln(this,"handleNetworkChange",t=>{t&&!this.isSyncing&&setTimeout(()=>this.syncAll(),1e3)});La.addListener(this.handleNetworkChange),this.updatePendingCount(),this.syncIntervalId=window.setInterval(()=>{La.isOnline&&!this.isSyncing&&this.syncAll()},3e4)}async updatePendingCount(){try{const t=await pp();this.pendingCount=t.length,this.notifyListeners()}catch{}}getStatus(){return{isSyncing:this.isSyncing,pendingCount:this.pendingCount,lastSyncTime:this.lastSyncTime,lastError:this.lastError}}addListener(t){return this.listeners.add(t),t(this.getStatus()),()=>{this.listeners.delete(t)}}notifyListeners(){const t=this.getStatus();this.listeners.forEach(n=>{try{n(t)}catch{}})}async syncAll(){if(!this.isSyncing&&La.isOnline){this.isSyncing=!0,this.lastError=void 0,this.notifyListeners();try{const t=await pp();if(t.length===0)return;const n=t.sort((a,o)=>a.timestamp-o.timestamp);for(const a of n)await this.syncItem(a);this.lastSyncTime=Date.now()}catch(t){this.lastError=t instanceof Error?t.message:"Unknown error"}finally{this.isSyncing=!1,await this.updatePendingCount()}}}async syncItem(t){const n=qk(t);try{const a=await Ra(),o=vG(n,a);if(o.action==="defer")return;if(o.action==="drop"){await ql(n.id);return}if(n.type==="upload-picture")await this.syncPictureUpload(n,o.token);else{const u=await fetch(n.endpoint,{method:n.method,headers:yG(o.token),body:JSON.stringify(n.data)});if(!u.ok){if(u.status===401||u.status===403){const c=await u.json().catch(()=>({}));if(c.code!=="ORIGIN_NOT_ALLOWED"&&(c.code==="SESSION_NOT_FOUND"||c.error?.includes("expired")||c.error?.includes("invalid"))){await ql(n.id);return}}throw new Error(`HTTP ${u.status}: ${u.statusText}`)}await ql(n.id)}}catch(a){if(n.retryCount+=1,n.lastError=a instanceof Error?a.message:"Unknown error",n.retryCount>=WE)await U1(n);else{const o=Math.min(bG*Math.pow(2,n.retryCount),xG);await U1(n),await new Promise(u=>setTimeout(u,o))}}}async syncPictureUpload(t,n){try{const a=t.data,{pictureId:o,sessionId:u,endId:c}=a,f=await Hk(o);if(!f)throw new Error(`Picture ${o} not found in offline storage`);if(!f.blob)throw new Error(`Picture ${o} has no blob data`);const d=new FormData,h=new File([f.blob],`picture_${o}.jpg`,{type:f.mimeType});d.append("endPicture",h);const p=await fetch(t.endpoint,{method:"POST",headers:{"X-Session-Token":n},body:d});if(!p.ok){const y=await p.text();throw new Error(`HTTP ${p.status}: ${p.statusText} - ${y}`)}const m=await p.json();await Yk(o),await ql(t.id)}catch(a){throw a}}async triggerSync(){return this.syncAll()}async clearFailedSyncs(){const t=await pp();for(const n of t)n.retryCount>=WE&&await ql(n.id);await this.updatePendingCount()}destroy(){this.syncIntervalId&&clearInterval(this.syncIntervalId),this.listeners.clear()}}const vf=new wG;function SG(){const[e,t]=yr.useState(vf.getStatus());return yr.useEffect(()=>vf.addListener(t),[]),e}function EG(){return vf.triggerSync()}function AG(e,t){return e.score!==t.score||e.isX!==t.isX}function OG(e,t,n){const a=e.totalScore-t.score+n.score;return{...e,totalScore:a,xCount:e.xCount-(t.isX?1:0)+(n.isX?1:0),tenCount:e.tenCount-(t.score===10?1:0)+(n.score===10?1:0),average:e.arrowCount>0?a/e.arrowCount:0}}function TG(e,t,n){let a=!1;const o=e.ends.map(f=>{if(!f.arrows.some(h=>h.id===t&&AG(h,n)))return f;a=!0;const d=f.arrows.map(h=>h.id===t?{...h,score:n.score,isX:n.isX,isMiss:n.score===0}:h);return{...f,arrows:d,endTotal:d.reduce((h,p)=>h+p.score,0)}});if(!a)return e;const u=o.flatMap(f=>f.arrows),c=o.reduce((f,d)=>f+d.endTotal,0);return{...e,ends:o,totalScore:c,arrowCount:u.length,xCount:u.filter(f=>f.isX).length,tenCount:u.filter(f=>f.score===10).length,average:u.length>0?c/u.length:0}}const er=e=>e.startsWith("offline_");function JE(e,t,n){const a=e.ends.map(f=>t.includes(f.id)&&f.arrows.some(d=>d.id===n.id)?{...f,arrows:f.arrows.filter(d=>d.id!==n.id),endTotal:f.endTotal-n.score}:f),o=a.flatMap(f=>f.arrows),u=a.reduce((f,d)=>f+d.endTotal,0),c=o.length;return{...e,ends:a,totalScore:u,arrowCount:c,xCount:o.filter(f=>f.isX).length,tenCount:o.filter(f=>f.score===10).length,average:c>0?u/c:0}}function jG(e){const{targetSize:t,distance:n}=e,[a,o]=x.useState(null),[u,c]=x.useState(!0),f=x.useMemo(()=>a&&a.ends[a.ends.length-1]||null,[a]),d=a?.isComplete||!1,h=!!(f&&!u),p=f?f.arrows.length>0:!1,m=x.useRef(null);x.useLayoutEffect(()=>{m.current=a},[a]);const y=x.useRef(!1),[b,A]=x.useState(!1),E=x.useRef(!1),w=x.useRef(null),j=x.useRef(new Map),M=x.useRef(new Map),k=x.useRef(Promise.resolve()),N=x.useRef(Promise.resolve()),D=x.useRef(new Map),L=x.useRef(Promise.resolve()),Y=x.useRef(new Set),F=x.useCallback(z=>j.current.get(z)??z,[]),W=x.useCallback(z=>{const Q=k.current.then(z);return k.current=Q.catch(()=>{}),Q},[]),le=x.useCallback((z,Q,H)=>{const X=z.map(F);if(X.every(ie=>!er(ie)))return H(X);const ne=X.map(ie=>er(ie)?M.current.get(ie):Promise.resolve(ie));if(ne.some(ie=>!ie))return null;const re=N.current.then(async()=>{const ie=await Promise.all(ne);return ie.some(Oe=>!Oe)?null:H(ie)});return N.current=re.catch(()=>{}),re},[F]),te=x.useCallback(async(z,Q,H)=>{const X=await Gs(z);for(const ne of X)await I1({...ne,endId:Q,sessionId:H??ne.sessionId})},[]),ae=x.useCallback(async z=>{const Q=(await Ks(z)).sort((H,X)=>H.endNumber-X.endNumber);return Promise.all(Q.map(async H=>({end:H,arrows:(await Gs(H.id)).filter(X=>!X.isSynced&&!D.current.has(X.id)).sort((X,ne)=>X.timestamp-ne.timestamp)})))},[]),se=x.useCallback(async z=>{const Q=await Wn(z);return Q?(await ae(z)).some(({arrows:X})=>X.length>0)?(Q.isSynced&&await dr({...Q,isSynced:!1}),!1):(Q.isSynced||await dr({...Q,isSynced:!0}),!0):!1},[ae]),ge=x.useCallback(async(z,Q)=>{if(!Q)return;const H=await Wn(z);H&&H.backendStartTime!==Q&&await dr({...H,backendStartTime:Q})},[]),ve=x.useCallback(async(z,Q,{markSynced:H,backendStartTime:X})=>{const ne=Q.get(z.sessionId);await W(async()=>{try{await q1(z.sessionId,ne),await ge(ne,X);for(const[re,ie]of Q)re!==z.sessionId&&(await Xs(re,ie),await te(re,ie,ne));H&&await se(ne),await Vs(Q)}catch{}Q.forEach((re,ie)=>j.current.set(ie,re))}),o(re=>!re||re.id!==z.sessionId?re:{...re,id:ne,ends:re.ends.map(ie=>Q.has(ie.id)?{...ie,id:Q.get(ie.id)}:ie)})},[W,te,se,ge]),$=x.useCallback(async(z,Q)=>{const H=Q?{score:Q.score,isX:Q.isX}:void 0,X=await Gk(z,Q?.id??void 0,H);if(!X||!H)return;const ne=await Wn(X.sessionId);ne&&await dr(OG(ne,X,H)),o(re=>re&&TG(re,z,H))},[]),K=x.useCallback(async(z,Q)=>{let H=()=>{};const X=await W(async()=>{const re=await H1(z);return!re||re.isSynced?null:(D.current.set(z,new Promise(ie=>{H=ie})),re)});if(!X)return!1;let ne=null;try{const re=await gp.addArrow(Q,{x:X.x,y:X.y,score:X.score,isX:X.isX,isMiss:X.score===0,timestamp:X.timestamp,...X.targetSize?{targetSize:X.targetSize}:{}});return ne=re?.id??null,await W(()=>$(z,re)),!0}finally{D.current.delete(z),H(ne)}},[W,$]),oe=x.useCallback(async z=>{const Q=z.id,H=await ae(Q);let X=0;const ne=H.some(({end:ie,arrows:Oe})=>Oe.length>0&&!er(F(ie.id)));let re=null;if(ne)try{const ie=await tr.getSession(Q);re=new Map(ie.ends.map(Oe=>[Oe.id,[...Oe.arrows]]))}catch(ie){return ie instanceof Kk&&ie.status===404?(await W(async()=>{const Oe=await Wn(Q);Oe&&!Oe.isSynced&&await dr({...Oe,isSynced:!0})}),"orphaned"):H.reduce((Oe,he)=>Oe+he.arrows.length,0)}for(let ie=0;ie<H.length;ie++){const{end:Oe,arrows:he}=H[ie];if(he.length===0)continue;let de=F(Oe.id);if(er(de)){const Re=M.current.get(Oe.id);de=Re&&await Re||de}if(er(de))try{const Re=await tr.createEnd(Q,{bowType:z.settings.bowType,distance:z.settings.distance,targetSize:z.settings.targetSize});if(!Re.id)throw new Error("No end id returned");const Le=Oe.id,xe=Re.id;await W(async()=>{await Xs(Le,xe),await te(Le,xe),await Vs(new Map([[Le,xe]])),j.current.set(Le,xe)}),M.current.delete(Le),de=xe}catch{X+=H.slice(ie).reduce((Le,xe)=>Le+xe.arrows.length,0);break}let Pe=0;const He=re?.get(de)??[];for(const Re of he){const Le=He.findIndex(xe=>xe.timestamp===Re.timestamp);if(Le!==-1){const[xe]=He.splice(Le,1);await W(()=>$(Re.id,xe));continue}try{await K(Re.id,de)&&Pe++}catch{X++}}Pe>0&&(z.isComplete||ie<H.length-1)&&await tr.finishEnd(Q,de).catch(Re=>{})}return X},[ae,F,W,te,K,$]),ue=x.useCallback(z=>{const Q=L.current.then(async()=>{await Promise.allSettled([...D.current.values()]);let H=await Wn(z);if(!H||H.isSynced)return;if(er(H.id)){if(!H.isComplete||Y.current.has(H.id))return;const ne=H.id,re=(await Ks(ne)).sort((de,Pe)=>de.endNumber-Pe.endNumber);if(re.length===0)return;const ie=await mp.createInitialSession({targetSize:H.settings.targetSize,bowType:H.settings.bowType,distance:{value:parseInt(H.settings.distance.replace(/[^0-9]/g,""),10),label:H.settings.distance}}),Oe=ie.session.id,he=new Map([[ne,Oe],[re[0].id,ie.initialEnd.id]]);if(await W(async()=>{await q1(ne,Oe),await ge(Oe,ie.session.startTime||Date.now()),await Xs(re[0].id,ie.initialEnd.id),await te(re[0].id,ie.initialEnd.id,Oe),await Vs(he),he.forEach((de,Pe)=>j.current.set(Pe,de))}),H=await Wn(Oe),!H)return}const X=await oe(H);if(X!=="orphaned"){if(X>0)throw new Error(`${X} arrow(s) of session ${H.id} not uploaded yet`);if(H.isComplete){await tr.updateSession(H.id,{endTime:Math.max(H.endTime??H.lastModified,(H.backendStartTime??0)+1),isComplete:!0});const ne=H.id;await W(()=>se(ne))}}});return L.current=Q.catch(()=>{}),Q},[W,te,oe,se,ge]),Ae=x.useCallback((z,Q)=>{z.backendState="pending",Y.current.add(z.sessionId);const H=(async()=>{let X;try{const ne=await mp.createInitialSession(Q);X={sessionId:ne.session.id,endId:ne.initialEnd.id,startTime:ne.session.startTime}}catch{return z.backendState="local",M.current.delete(z.sessionId),M.current.delete(z.endId),Y.current.delete(z.sessionId),null}return await ve(z,new Map([[z.sessionId,X.sessionId],[z.endId,X.endId]]),{markSynced:!0,backendStartTime:X.startTime}),z.backendState="created",Y.current.delete(z.sessionId),X})();M.current.set(z.sessionId,H.then(X=>X?.sessionId??null)),M.current.set(z.endId,H.then(X=>X?.endId??null))},[ve]),Ne=x.useCallback(z=>{if(z.backendState!=="local"||!Jn())return;z.backendState="pending",Y.current.add(z.sessionId);let Q=()=>{};const H=new Promise(re=>{Q=re}),X=[],ne=()=>{z.backendState="local",X.forEach(re=>M.current.delete(re)),Y.current.delete(z.sessionId),Q(null)};(async()=>{const re=await W(async()=>{const He=await Wn(z.sessionId);if(!He||He.isComplete)return null;const Re=(await Ks(z.sessionId)).sort((xe,_e)=>xe.endNumber-_e.endNumber),Le=await Promise.all(Re.map(async xe=>({end:xe,arrows:(await Gs(xe.id)).sort((_e,Ye)=>_e.timestamp-Ye.timestamp)})));for(const xe of[z.sessionId,...Re.map(_e=>_e.id)])X.push(xe),M.current.set(xe,H.then(_e=>_e?.get(xe)??null));return{record:He,endsWithArrows:Le}});if(!re||re.endsWithArrows.length===0){ne(),ue(z.sessionId).catch(He=>{});return}const ie=re.record.settings;let Oe;try{Oe=await mp.createInitialSession({targetSize:ie.targetSize,bowType:ie.bowType,distance:{value:parseInt(ie.distance.replace(/[^0-9]/g,""),10),label:ie.distance}})}catch{ne();return}const he=Oe.session.id,de=new Map([[z.sessionId,he]]),{endsWithArrows:Pe}=re;for(let He=0;He<Pe.length;He++){const{end:Re,arrows:Le}=Pe[He];try{const xe=He===0?Oe.initialEnd.id:(await tr.createEnd(he,{bowType:ie.bowType,distance:ie.distance,targetSize:ie.targetSize})).id;de.set(Re.id,xe);for(const _e of Le)try{await K(_e.id,xe)}catch{}He<Pe.length-1&&await tr.finishEnd(he,xe).catch(_e=>{})}catch{break}}await ve(z,de,{markSynced:!1,backendStartTime:Oe.session.startTime}),z.backendState="created",Y.current.delete(z.sessionId),Q(de),vf.triggerSync().catch(()=>{}),ue(he).catch(He=>{})})().catch(re=>{z.backendState==="pending"&&ne()})},[W,ve,ue,K]),Ce=x.useCallback((z,Q)=>{const H=w.current;if(!H||H.sessionId!==z.id)return;const X={targetSize:Q.targetSize||t,bowType:Q.bowType||e.bowType||"recurve",distance:Q.distance||n};if(!H.localPersist){const ne=Date.now();H.localPersist=W(async()=>{await dr({id:H.sessionId,startTime:H.startTime,totalScore:0,arrowCount:0,xCount:0,tenCount:0,average:0,isComplete:!1,isSynced:!1,lastModified:ne,settings:{bowType:X.bowType||"recurve",distance:X.distance.label,targetSize:X.targetSize},endIds:[H.endId]}),await Y1({id:H.endId,sessionId:H.sessionId,endNumber:1,arrowIds:[],isSynced:!1,lastModified:ne})}),H.localPersist.catch(re=>{})}H.backendState==="none"?Jn()?Ae(H,X):H.backendState="local":H.backendState==="local"&&Ne(H)},[W,Ae,Ne,t,n,e.bowType]),Te=x.useCallback(async(z=!1)=>{if(!(!z&&a)&&!(!z&&E.current)){E.current=!0,c(!0);try{const Q=Jn();if(!z)try{const Oe=await G1();if(Oe.length>0&&Q){const de=Oe.filter(Pe=>Pe.isComplete||!er(Pe.id));de.length>0&&Promise.all(de.map(Pe=>ue(Pe.id).catch(He=>{}))).then(()=>{})}const he=Oe.filter(de=>!de.isComplete);if(he.length>0){const de=he.sort((Le,xe)=>xe.lastModified-Le.lastModified)[0],Pe=await Ks(de.id),He=await Promise.all(Pe.map(async Le=>{const _e=(await Gs(Le.id)).map(Pt=>({id:Pt.id,x:Pt.x,y:Pt.y,score:Pt.score,isX:Pt.isX,isMiss:Pt.score===0,timestamp:Pt.timestamp})),Ye=_e.reduce((Pt,sa)=>Pt+sa.score,0),ct=parseInt(de.settings.distance,10),ua=de.settings.distance.replace(/^\d+/,"");return{id:Le.id,endNumber:Le.endNumber,endTotal:Ye,arrows:_e,bowType:de.settings.bowType,distance:{value:ct,label:de.settings.distance,unit:ua},targetSize:de.settings.targetSize,numArrows:_e.length}}));He.sort((Le,xe)=>Le.endNumber-xe.endNumber);const Re={id:de.id,startTime:de.startTime,endTime:de.endTime,totalScore:de.totalScore,arrowCount:de.arrowCount,xCount:de.xCount,tenCount:de.tenCount,average:de.average,ends:He,isComplete:de.isComplete};w.current=null,o(Re),c(!1),E.current=!1;return}}catch{}const H=`offline_session_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,X=`offline_end_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,ne=Date.now(),re={id:X,endNumber:1,endTotal:0,arrows:[],bowType:e.bowType||"recurve",distance:e.distance,targetSize:e.targetSize,numArrows:0},ie={id:H,startTime:ne,endTime:void 0,totalScore:0,arrowCount:0,xCount:0,tenCount:0,average:0,ends:[re],isComplete:!1};w.current={sessionId:H,endId:X,startTime:ne,localPersist:null,backendState:"none"},o(ie),c(!1)}catch{c(!1),E.current=!1}finally{E.current=!1}}},[a,e,ue]),Ge=x.useCallback(async(z,Q,H,X)=>{if(!f||!a)return;const ne=f.targetSize??t,{x:re,y:ie}=Xk(z,Q,H,X,ne),Oe=Vk(re,ie,ne),he={id:`arrow_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,x:re,y:ie,score:Oe.score,isX:Oe.isX,isMiss:Oe.score===0,timestamp:Date.now()};Ce(a,f);let de=null,Pe=null;const He=Jn();He&&D.current.set(he.id,new Promise(xe=>{de=_e=>{D.current.delete(he.id),xe(_e)}}));const Re=()=>{const xe=de;de=null,xe?.(Pe)},Le=()=>W(async()=>{const xe=await Wn(F(a.id));xe?.isSynced&&await dr({...xe,isSynced:!1})}).catch(()=>{});try{await W(async()=>{const Ye=F(a.id),ct=F(f.id),ua={id:he.id,endId:ct,sessionId:Ye,score:he.score,isX:he.isX,x:he.x,y:he.y,timestamp:he.timestamp,isSynced:!1,targetSize:ne};await I1(ua);const Pt=!er(Ye),sa=Jn(),Er=await Wn(Ye),Xn=Er??a,Vn=Pt&&sa&&Er?.isSynced===!0,ut=Xn.totalScore+he.score,jn=Xn.arrowCount+1,nd={id:Ye,startTime:a.startTime,endTime:a.endTime,totalScore:ut,arrowCount:jn,xCount:Xn.xCount+(he.isX?1:0),tenCount:Xn.tenCount+(he.score===10?1:0),average:ut/jn,isComplete:a.isComplete,isSynced:!!Vn,lastModified:Date.now(),settings:{bowType:f.bowType||"recurve",distance:f.distance?.label||n.label,targetSize:f.targetSize||t},endIds:a.ends.map(Ci=>Ci.id).filter(Ci=>Ci!==void 0).map(F)};await dr(nd)});const xe=[f.id,F(f.id)];o(Ye=>{if(!Ye)return Ye;const ct=Ye.ends.map(ut=>xe.includes(ut.id)?{...ut,arrows:[...ut.arrows,he],endTotal:ut.endTotal+he.score}:ut),ua=ct.reduce((ut,jn)=>ut+jn.endTotal,0),Pt=ct.reduce((ut,jn)=>ut+jn.arrows.length,0),sa=ct.flatMap(ut=>ut.arrows),Er=sa.filter(ut=>ut.isX).length,Xn=sa.filter(ut=>ut.score===10).length,Vn=Pt>0?ua/Pt:0;return{...Ye,ends:ct,totalScore:ua,arrowCount:Pt,xCount:Er,tenCount:Xn,average:Vn}});const _e=He&&Jn()&&f.id?le([f.id],"arrow",([Ye])=>gp.addArrow(Ye,{x:he.x,y:he.y,score:he.score,isX:he.isX,isMiss:he.isMiss,timestamp:he.timestamp,targetSize:ne})):null;_e?_e.then(async Ye=>{if(!Ye){await Le();return}Pe=Ye.id??null,await W(()=>$(he.id,Ye))}).catch(async Ye=>{await Le()}).finally(Re):(await Le(),Re())}catch{Re()}},[f,a,t,n,Ce,W,F,le,$]),Ie=x.useCallback(async()=>{if(y.current)return;const z=m.current,Q=z?.ends[z.ends.length-1];if(!z||!Q||Q.arrows.length===0)return;const H=Q.arrows[Q.arrows.length-1];y.current=!0,A(!0);try{let X,ne;await W(async()=>{X=(await H1(H.id))?.backendId,ne=D.current.get(H.id),await Fk(H.id);const ie=F(z.id),Oe=!er(ie),he=Jn(),de=await Wn(ie),Pe=de??z,He=Oe&&he&&de?.isSynced===!0,Re=Math.max(Pe.arrowCount-1,0),Le=Pe.totalScore-H.score,xe={id:ie,startTime:z.startTime,endTime:z.endTime,totalScore:Le,arrowCount:Re,xCount:Pe.xCount-(H.isX?1:0),tenCount:Pe.tenCount-(H.score===10?1:0),average:Re>0?Le/Re:0,isComplete:z.isComplete,isSynced:!!He,lastModified:Date.now(),settings:{bowType:Q.bowType||"recurve",distance:Q.distance?.label||n.label,targetSize:Q.targetSize||t},endIds:z.ends.map(_e=>_e.id).filter(_e=>_e!==void 0).map(F)};await dr(xe)});const re=[Q.id,F(Q.id)];if(m.current=JE(z,re,H),o(ie=>ie&&JE(ie,re,H)),Jn()){const ie=async he=>{const de=F(he);return er(de)?await M.current.get(he)??null:de};(async()=>{let he=X??(ne?await ne:null);if(!he&&Q.id){const de=await ie(z.id),Pe=await ie(Q.id);if(!de||!Pe)return"not on backend";he=(await tr.getSession(de)).ends.find(Re=>Re.id===Pe)?.arrows.find(Re=>Re.timestamp===H.timestamp)?.id??null}return he?(await gp.removeArrow(he),"removed"):"not on backend"})().then(he=>{}).catch(he=>{})}}catch(X){throw X}finally{y.current=!1,A(!1)}},[n,t,W,F]),qt=x.useCallback(async()=>{if(!(!f||f.arrows.length===0||!a))try{const z=`offline_end_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,Q=f.endNumber+1,H={id:z,endNumber:Q,endTotal:0,arrows:[],bowType:f.bowType,distance:f.distance,targetSize:f.targetSize,numArrows:0};await W(()=>Y1({id:z,sessionId:F(a.id),endNumber:Q,arrowIds:[],isSynced:!1,lastModified:Date.now()}));const X=[f.id,F(f.id)];if(o(ne=>ne&&{...ne,ends:[...ne.ends.map(re=>X.includes(re.id)?{...re,numArrows:re.arrows.length}:re),H]}),Jn()&&f.id){const ne=le([a.id,f.id],"finish end",async([re,ie])=>{await tr.finishEnd(re,ie);const he=(await tr.createEnd(re,{bowType:f.bowType,distance:f.distance?.label||"18m",targetSize:f.targetSize})).id;return he?(await W(async()=>{await Xs(z,he),await te(z,he),await Vs(new Map([[z,he]])),j.current.set(z,he)}),o(de=>de&&{...de,ends:de.ends.map(Pe=>Pe.id===z?{...Pe,id:he}:Pe)}),he):null});if(ne){const re=ne.catch(ie=>null);M.current.set(z,re),await re}}}catch{}},[f,a,W,F,te,le]),Vt=x.useCallback(async()=>{if(a)try{const z=Date.now();o(Q=>{if(!Q)return Q;const X=f&&f.arrows.length===0?Q.ends.slice(0,-1):Q.ends;return{...Q,ends:X,endTime:z,isComplete:!0}}),await W(async()=>{const Q=F(a.id),H=await Wn(Q);H&&(H.endTime=z,H.isComplete=!0,H.lastModified=Date.now(),H.isSynced=!1,await dr(H))}),Jn()&&(le([a.id],"session finish",([H])=>ue(H))??ue(F(a.id))).then(()=>{}).catch(H=>{})}catch{}},[a,f,W,F,le,ue]),Ft=x.useRef(!1),ee=x.useCallback(async()=>{Ft.current=!0,E.current=!1,o(null),c(!0);try{await Te(!0)}catch{o(null)}finally{c(!1),Ft.current=!1}},[Te]),Se=x.useRef(!1);x.useEffect(()=>{if(!a&&u&&!Se.current&&!Ft.current){Se.current=!0;const z=setTimeout(()=>{u&&!a&&(c(!1),Se.current=!1)},1e4);Te().catch(Q=>{c(!1),Se.current=!1}).finally(()=>{clearTimeout(z)})}},[a,u,Te]);const je=x.useCallback(async(z,Q,H)=>{if(!(!f||!a||!f.id))try{const X=[f.id,F(f.id)];o(ne=>ne&&{...ne,ends:ne.ends.map(re=>X.includes(re.id)?{...re,bowType:z,distance:Q,targetSize:H}:re)}),Jn()&&le([a.id,f.id],"end settings",([ne,re])=>tr.updateEnd(ne,re,{targetSize:H,distance:Q.label,bowType:z}))?.then(ne=>{}).catch(ne=>{})}catch{}},[f,a,F,le]);return x.useEffect(()=>{const z=async()=>{const Q=w.current;Q&&Q.backendState==="local"&&Ne(Q);try{const X=(await G1()).filter(ne=>ne.isComplete||!er(ne.id));X.length>0&&await Promise.all(X.map(ne=>ue(ne.id).catch(re=>{})))}catch{}};return window.addEventListener("online",z),()=>{window.removeEventListener("online",z)}},[ue,Ne]),{session:a,currentEnd:f,isLoading:u,isSessionComplete:d,canAddArrow:h,canFinishEnd:p,startSession:Te,addArrow:Ge,removeLastArrow:Ie,isUndoing:b,finishCurrentEnd:qt,finishSession:Vt,resetSession:ee,updateCurrentEndSettings:je}}const CG=O.button`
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
`,MG=O.div`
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
`,kG=O.div`
  position: relative;
  display: flex;
  align-items: center;
`,_G=x.memo(({currentEnd:e,onSelect:t,className:n,"data-testid":a})=>{const{selectedDistance:o,availableDistances:u,selectDistance:c}=xv(e,t),[f,d]=x.useState(!1),h=()=>{d(!0)},p=()=>{d(!1)},m=async y=>{await c(y)};return S.jsxs(kG,{className:n,"data-testid":a,children:[S.jsxs(CG,{onClick:h,role:"button","aria-haspopup":"dialog","aria-label":`Current distance: ${o.label}. Click to change distance.`,title:`Current: ${o.label}`,"data-testid":"distance-selector-button",children:[o.label,S.jsx(MG,{"aria-hidden":"true"})]}),S.jsx(zA,{isOpen:f,selectedDistance:o,availableDistances:u,onSelect:m,onClose:p})]})});function nv(){return!ov}const DG=(e,t)=>{const[n,a]=x.useState([]),[o,u]=x.useState(!1),[c,f]=x.useState(null),d=x.useRef(new Set),h=x.useCallback(async()=>{if(!(!e||!t)){u(!0),f(null);try{const b=(await Zk(t)).map(E=>{const w=URL.createObjectURL(E.blob);return d.current.add(w),{id:E.id,endId:E.endId,mimeType:E.mimeType,fileSize:E.fileSize,width:E.width||0,height:E.height||0,url:w,createdAt:E.createdAt,updatedAt:E.createdAt}});a(b);const A=nv()}catch(y){const b=y instanceof Error?y.message:"Failed to fetch end pictures";f(b)}finally{u(!1)}}},[e,t]),p=x.useCallback(async y=>{if(!e||!t)return f("Missing session/end information"),!1;if(!["image/jpeg","image/jpg","image/png","image/webp","image/heic","image/heif"].includes(y.type.toLowerCase())){const A=`Invalid file type: ${y.type}. Please upload an image file (JPEG, PNG, WebP, or HEIC).`;return f(A),!1}try{const A=`offline_picture_${Date.now()}_${Math.random().toString(36).substr(2,9)}`;let E,w;try{const D=await createImageBitmap(y);E=D.width,w=D.height,D.close()}catch{}const j={id:A,endId:t,sessionId:e,blob:y,mimeType:y.type,fileSize:y.size,width:E,height:w,createdAt:Date.now(),isSynced:!1};await Wk(j);const M=URL.createObjectURL(y);d.current.add(M);const k={id:A,endId:t,mimeType:y.type,fileSize:y.size,width:E||0,height:w||0,url:M,createdAt:j.createdAt,updatedAt:j.createdAt};a(D=>[...D,k]);const N=nv();return!0}catch(A){const E=A instanceof Error?A.message:"Upload failed";return f(E),!1}},[e,t]),m=x.useCallback(async y=>{const b=await Ra();if(!b||!e||!t)return f("Missing authentication or session/end information"),!1;try{const E=await(await fetch(`${Qk}/sessions/${e}/ends/${t}/pictures/${y}`,{method:"DELETE",headers:{"X-Session-Token":b}})).json();if(!E.success)throw new Error(E.error||"Failed to delete picture");return a(w=>{const j=w.find(M=>M.id===y);return j&&j.url.startsWith("blob:")&&(URL.revokeObjectURL(j.url),d.current.delete(j.url)),w.filter(M=>M.id!==y)}),!0}catch(A){const E=A instanceof Error?A.message:"Delete failed";return f(E),!1}},[e,t]);return x.useEffect(()=>{h()},[h]),x.useEffect(()=>{const y=d.current;return()=>{y.forEach(b=>{b.startsWith("blob:")&&URL.revokeObjectURL(b)}),y.clear()}},[]),{pictures:n,isLoading:o,error:c,uploadEndPicture:p,deleteEndPicture:m,refetch:h}},zG=e=>{const[t,n]=x.useState([]),[a,o]=x.useState(!1),[u,c]=x.useState(null),f=x.useRef(new Set),d=x.useCallback(async()=>{if(e){o(!0),c(null);try{const h=await Jk(e),{getEndsForSession:p}=await e3(async()=>{const{getEndsForSession:E}=await import("./utils-BwFRnrZ8.js").then(w=>w.W);return{getEndsForSession:E}},[]),m=await p(e),y=new Map(m.map(E=>[E.id,E.endNumber])),b=h.map(E=>{const w=URL.createObjectURL(E.blob);return f.current.add(w),{id:E.id,endId:E.endId,endNumber:y.get(E.endId)||0,mimeType:E.mimeType,fileSize:E.fileSize,width:E.width||0,height:E.height||0,url:w,createdAt:E.createdAt,updatedAt:E.createdAt}});n(b);const A=nv()}catch(h){const p=h instanceof Error?h.message:"Failed to fetch session pictures";c(p)}finally{o(!1)}}},[e]);return x.useEffect(()=>{d()},[d]),x.useEffect(()=>{const h=f.current;return()=>{h.forEach(p=>{p.startsWith("blob:")&&URL.revokeObjectURL(p)}),h.clear()}},[]),{pictures:t,isLoading:a,error:u,refetch:d}},rv=({title:e,subtitle:t,showSpinner:n=!1})=>S.jsxs("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"#f8f9fa",gap:"16px"},children:[n&&S.jsxs(S.Fragment,{children:[S.jsx("div",{style:{width:"48px",height:"48px",border:"4px solid #e5e7eb",borderTopColor:"#3b82f6",borderRadius:"50%",animation:"spin 1s linear infinite"}}),S.jsx("style",{children:`
            @keyframes spin {
              to {
                transform: rotate(360deg);
              }
            }
          `})]}),S.jsxs("div",{style:{textAlign:"center"},children:[S.jsx("h1",{style:{fontSize:"20px",fontWeight:700,color:"#1f2937",margin:0},children:e}),t&&S.jsx("div",{style:{fontSize:"14px",color:"#6b7280",marginTop:"8px"},children:t})]})]}),eA=O.div`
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
`,PG=O.div`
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
`,NG=O.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,RG=O.h1`
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,$G=O.div`
  font-size: 14px;
  color: #6b7280;
`,LG=O.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  width: 100%;

  @media (max-width: 768px) {
    justify-content: space-between;
    width: 100%;
  }
`,tA=O.div`
  display: flex;
  gap: 12px;
  align-items: center;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,BG=O.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;

  @media (max-width: 768px) {
    gap: 16px;
  }
`,UG=O.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,IG=O.div`
  background: transparent;
  padding: 0;

  @media (max-width: 768px) {
    padding: 0;
  }
`,nA=O.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,qG=O.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 12px;
    border-radius: 8px;
  }
`,Oc=O.button`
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
`,HG=O.div`
  display: flex;
  align-items: center;
`,YG=O.button`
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
`,GG=O.input`
  display: none;
`,KG=O.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  overflow: hidden;
`,XG=O.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`,VG=O.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 8px;
  }
`,FG=O.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  background: #f9fafb;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`,ZG=O.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,QG=O(bv)`
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;

  /* Ensure our placeholders are visible */
  > * {
    width: 100%;
    height: 100%;
  }
`,WG=O.div`
  text-align: center;
  color: #9ca3af;
  font-style: italic;
  padding: 40px 20px;
  font-size: 16px;
`,JG=O.div`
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
`,eK=O.div`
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
`,tK=O.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,nK=O.h2`
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`,rK=O.button`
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
`,aK=O.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f9fafb;
  padding: 20px;
`,iK=O.div`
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
`,oK=O.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`,lK=O.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 12px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
    gap: 8px;
  }
`,uK=O.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: #f9fafb;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`,sK=O.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,cK=({targetSize:e,endType:t})=>{const{defaultBowType:n,defaultDistance:a,defaultTargetSize:o,profileUpdatedAt:u}=Ef(),c=x.useMemo(()=>({targetSize:e,endType:t,bowType:n,distance:a}),[e,t,n,a]),{session:f,currentEnd:d,isLoading:h,isSessionComplete:p,canAddArrow:m,canFinishEnd:y,addArrow:b,removeLastArrow:A,isUndoing:E,finishCurrentEnd:w,finishSession:j,resetSession:M,updateCurrentEndSettings:k}=jG(c),N=x.useCallback(X=>{d&&k(X,d.distance||{value:18,label:"18m"},d.targetSize||e)},[k,d,e]),D=x.useCallback(X=>{d&&k(d.bowType||"compound",X,d.targetSize||e)},[k,d,e]),L=x.useCallback(X=>{d&&k(d.bowType||"compound",d.distance||{value:18,label:"18m"},X)},[k,d]);gv(d,N);const{selectedDistance:Y}=xv(d,D);Sf();const[F,W]=x.useState(!1);x.useEffect(()=>{d&&(!d.arrows||d.arrows.length===0)&&u>0&&k(n,a,o)},[n,a,o,u,d?.id,d?.arrows?.length]);const le=x.useRef(null),te=x.useRef(null),[ae,se]=x.useState(!1),{uploadEndPicture:ge}=DG(f?.id||"",d?.id||""),ve=d?.targetSize??e,$=()=>{const X=window.innerWidth,ne=X<=768;if(X<=480){const ie=X*.95;return{width:ie,height:ie}}else if(ne){const ie=X*.95;return{width:ie,height:ie}}return{width:800,height:800}},[K,oe]=x.useState($());x.useEffect(()=>{const X=()=>{oe($())};return window.addEventListener("resize",X),()=>window.removeEventListener("resize",X)},[]);const ue=(X,ne)=>{if(!m)return;const re=K.width,ie=K.height,Oe=Vt?1.3:1.8,he=re*Oe,de=ie*Oe,Pe=(he-re)/2,He=(de-ie)/2,Re=X-Pe,Le=ne-He;b(Re,Le,re,ie)},Ae=()=>{y&&w()},Ne=()=>{j()},Ce=()=>{M()},Te=()=>{W(!0)},Ge=()=>{W(!1)},Ie=()=>{y&&d?.id&&f?.id&&te.current?.click()},qt=async X=>{const ne=X.target.files?.[0];if(ne&&y){se(!0);try{await ge(ne)&&w()}catch{}finally{se(!1),te.current&&(te.current.value="")}}},[Vt,Ft]=x.useState(()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));x.useLayoutEffect(()=>{const X=()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<=768;Ft(X());const ne=()=>{Ft(X())};return window.addEventListener("resize",ne),()=>window.removeEventListener("resize",ne)},[]);const{pictures:ee,isLoading:Se}=zG(p&&f?f.id:""),[je,z]=x.useState(!1),[Q,H]=x.useState(null);return x.useEffect(()=>{if(p&&!je){const X=setTimeout(()=>{z(!0)},300);return()=>clearTimeout(X)}else!p&&je&&z(!1)},[p,je]),h||!f?S.jsx(rv,{title:"Loading Session...",subtitle:"Setting up your practice session"}):p?je?S.jsxs(eA,{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",overflow:"hidden",padding:0,minHeight:"unset",height:"100dvh",gap:0},children:[S.jsx("div",{style:{height:"20dvh",flexShrink:0,padding:"8px"},children:S.jsx(q4,{session:f})}),S.jsx("div",{style:{height:!Se&&ee.length>0?"35dvh":"70dvh",flexShrink:0,padding:"0 8px"},children:S.jsx(oK,{children:f.ends.length>0?S.jsx(lK,{children:f.ends.map(X=>S.jsxs(uK,{onClick:()=>H(X),style:{cursor:"pointer"},children:[S.jsxs(sK,{children:["End ",X.endNumber," - ",X.endTotal," points"]}),S.jsx(tv,{size:X.targetSize||"122cm",arrows:X.arrows,width:300,height:300,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})]},X.id))}):S.jsx(WG,{children:"No ends in this session."})})}),!Se&&ee.length>0&&S.jsx("div",{style:{height:"35dvh",flexShrink:0,padding:"0 8px"},children:S.jsx(XG,{children:S.jsx(VG,{children:ee.map(X=>{const ne=f.ends.find(re=>re.endNumber===X.endNumber);return S.jsxs(FG,{children:[S.jsxs(ZG,{children:["End ",X.endNumber," - ",ne?.endTotal||0," points"]}),S.jsx(QG,{src:X.url,alt:`End ${X.endNumber} picture`,onError:()=>{}})]},X.id)})})})}),S.jsx("div",{style:{height:"10dvh",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"},children:S.jsxs(nA,{style:{padding:"8px",background:"#ffffff",borderTop:"1px solid #e5e7eb"},children:[S.jsx(QE,{}),S.jsx(Oc,{$variant:"primary",onClick:Ce,children:"Start New Session"})]})}),Q&&S.jsx(JG,{onClick:()=>H(null),children:S.jsxs(eK,{onClick:X=>X.stopPropagation(),children:[S.jsxs(tK,{children:[S.jsxs(nK,{children:["End ",Q.endNumber," - ",Q.endTotal," points"]}),S.jsx(rK,{onClick:()=>H(null),children:"×"})]}),S.jsx(aK,{children:S.jsx(tv,{size:Q.targetSize||"122cm",arrows:Q.arrows,width:500,height:500,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})}),S.jsxs(iK,{children:[S.jsx("span",{children:S.jsx("span",{className:"distance",children:Q.distance?.label||"18m"})}),S.jsx("span",{children:"•"}),S.jsx("span",{children:S.jsx("span",{className:"bow-type",children:Q.bowType||"recurve"})}),S.jsx("span",{children:"•"}),S.jsx("span",{children:S.jsx("span",{className:"target-size",children:Q.targetSize||"122cm"})})]})]})})]}):S.jsx(rv,{title:"Session Complete!",subtitle:"Preparing your results..."}):S.jsxs(eA,{children:[S.jsxs(PG,{children:[S.jsxs(NG,{children:[S.jsx(RG,{children:"Practice Session"}),S.jsxs($G,{children:[S.jsx("span",{"data-testid":"session-target-size",children:ve})," ","target -"," ",S.jsx("span",{"data-testid":"session-distance",children:Y.label})," ","-"," ",S.jsx("span",{"data-testid":"session-arrow-count",children:d?.arrows.length||0})," ","arrows - end #",S.jsx("span",{"data-testid":"session-end-number",children:d?.endNumber||1})]})]}),S.jsxs(LG,{children:[S.jsxs(tA,{children:[S.jsx(O_,{currentEnd:d,onSelect:L,"data-testid":"target-size-selector"}),S.jsx(u_,{"data-testid":"bow-type-selector"}),S.jsx(_G,{currentEnd:d,onSelect:D,"data-testid":"distance-selector"})]}),S.jsxs(tA,{children:[S.jsx(QE,{}),S.jsx(N_,{ref:le,onClick:Te,"data-testid":"profile-button"})]})]})]}),S.jsx(BG,{children:S.jsxs(UG,{children:[S.jsxs(IG,{children:[S.jsx(KG,{"data-testid":"target-container",children:S.jsx(L4,{size:ve,arrows:d?.arrows||[],onTargetClick:ue,width:K.width,height:K.height,showNumbers:!Vt,expansionFactor:Vt?1.3:1.8,"data-testid":"target"})}),S.jsx(GG,{ref:te,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:qt,capture:Vt?"environment":void 0})]}),S.jsx(qG,{children:S.jsxs(nA,{children:[S.jsx(Oc,{onClick:A,disabled:!d||d.arrows.length===0||E,children:"Undo"}),S.jsxs(HG,{children:[S.jsx(Oc,{$variant:"primary",$isConnected:"left",onClick:Ae,disabled:!y||ae,children:ae?"Uploading...":"Finish End"}),S.jsx(YG,{$variant:"primary",$isConnected:"right",onClick:Ie,disabled:!y||ae,title:"Take picture and finish end","data-testid":"camera-finish-end-button",children:"📷"})]}),S.jsx(Oc,{$variant:"danger",onClick:Ne,children:"Finish Session"})]})})]})}),S.jsx(ID,{isOpen:F,onClose:Ge,triggerElementRef:le})]})};O.div`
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
`;const fK=lA`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`,dK=lA`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`,hK=O.div`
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
  animation: ${e=>e.$isExiting?dK:fK} 0.3s ease-out;

  @media (max-width: 768px) {
    top: 16px;
    right: 16px;
    left: 16px;
    min-width: auto;
  }
`,pK=O.span`
  font-size: 16px;
  color: white;
`,gK=({message:e,isVisible:t,onClose:n,duration:a=1e3})=>{const[o,u]=x.useState(!1);return x.useEffect(()=>{if(t){u(!1);const c=setTimeout(()=>{u(!0),setTimeout(n,300)},a);return()=>clearTimeout(c)}},[t,a,n]),t?S.jsxs(hK,{$isVisible:t,$isExiting:o,"data-testid":"toast-notification",children:[S.jsx(pK,{children:"✓"}),e]}):null};function mK(){const e=mG(),t=SG(),[n,a]=yr.useState(!1);yr.useEffect(()=>{if(t.pendingCount>0||t.isSyncing)a(!0);else{const u=setTimeout(()=>a(!1),3e3);return()=>clearTimeout(u)}},[t.pendingCount,t.isSyncing]);const o=()=>{EG()};return e&&!n?null:S.jsxs("div",{className:"offline-indicator",children:[!e&&S.jsxs("div",{className:"network-status offline",children:[S.jsx("span",{className:"status-icon",children:"⚠️"}),S.jsx("span",{className:"status-text",children:"You are offline. Your practice data will be saved locally and synced when you're back online."})]}),n&&S.jsxs("div",{className:`sync-status ${t.isSyncing?"syncing":t.lastError?"error":"pending"}`,children:[t.isSyncing&&S.jsxs(S.Fragment,{children:[S.jsx("span",{className:"sync-icon spinning",children:"🔄"}),S.jsx("span",{className:"sync-text",children:"Syncing..."})]}),!t.isSyncing&&t.pendingCount>0&&S.jsxs(S.Fragment,{children:[S.jsx("span",{className:"sync-icon",children:"📤"}),S.jsxs("span",{className:"sync-text",children:[t.pendingCount," item",t.pendingCount!==1?"s":""," pending sync"]}),e&&S.jsx("button",{className:"retry-button",onClick:o,"aria-label":"Retry sync",children:"Retry"})]}),!t.isSyncing&&t.pendingCount===0&&t.lastSyncTime&&S.jsxs(S.Fragment,{children:[S.jsx("span",{className:"sync-icon",children:"✅"}),S.jsx("span",{className:"sync-text",children:"All data synced"})]}),t.lastError&&S.jsxs("span",{className:"sync-error",title:t.lastError,children:["Error: ",t.lastError]})]})]})}function rA(e){return e.url}function vK(){const[e,t]=x.useState({isInitialized:!1,isLoading:!0,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});x.useEffect(()=>{let o=!0;const u=async f=>{if(La.isOnline)try{performance.mark("init-data-fetch-start");const[d,h]=await Promise.allSettled([pr.getProfile(),pr.getProfilePictureMetadata()]);if(performance.mark("init-data-fetch-end"),performance.measure("init-data-fetch","init-data-fetch-start","init-data-fetch-end"),!o)return;if(d.status==="rejected"){const b=d.reason;if(b instanceof Error&&(b.message.includes("401")||b.message.includes("Unauthorized")||b.message.includes("Invalid session token")||b.message.toLowerCase().includes("invalid token"))){t3(),o&&t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});return}}const p=d.status==="fulfilled"&&d.value?{...d.value,createdAt:d.value.createdAt||Date.now(),updatedAt:d.value.updatedAt||Date.now()}:null,m=h.status==="fulfilled"&&h.value?h.value:null,y=m?rA(m):null;if(!o)return;t({isInitialized:!0,isLoading:!1,profile:p,profilePictureUrl:y,profilePictureMetadata:m,sessionToken:f}),performance.mark("app-init-complete"),performance.measure("app-init-total","app-init-start","app-init-complete"),y&&f&&fm(y,f).catch(b=>{})}catch{if(!o)return;t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:f})}};return(async()=>{performance.mark("app-init-start"),performance.mark("token-fetch-start");const f=await Ra();performance.mark("token-fetch-end"),performance.measure("token-fetch","token-fetch-start","token-fetch-end"),o&&(t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:f}),La.isOnline&&(f?u(f).catch(d=>{}):pr.getProfile().then(async()=>{const d=await Ra();d&&o&&await u(d)}).catch(d=>{})))})(),()=>{o=!1}},[]);const n=x.useCallback(async()=>{try{const o=await pr.getProfile();if(o){const u={...o,createdAt:o.createdAt||Date.now(),updatedAt:o.updatedAt||Date.now()};t(c=>({...c,profile:u}))}else t(u=>({...u,profile:null}))}catch{t(u=>({...u,profile:null}))}},[]),a=x.useCallback(async()=>{try{const o=await pr.getProfilePictureMetadata();if(o){const u=rA(o);t(f=>({...f,profilePictureUrl:u,profilePictureMetadata:o}));const c=await Ra();c&&fm(u,c).catch(f=>{})}else t(u=>({...u,profilePictureUrl:null,profilePictureMetadata:null}))}catch{t(u=>({...u,profilePictureUrl:null,profilePictureMetadata:null}))}},[]);return{...e,refreshProfile:n,refreshProfilePicture:a}}function yK({children:e}){const t=vK();return S.jsx(jA.Provider,{value:t,children:e})}const b6=iv.localNoteDismissedKey,bK=O.div`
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
`,xK=O.button`
  flex: none;
  border: none;
  background: transparent;
  color: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  padding: 0 2px;
`;function wK(){try{return localStorage.getItem(b6)==="1"}catch{return!1}}function SK(){const[e,t]=x.useState(wK);if(e)return null;const n=()=>{try{localStorage.setItem(b6,"1")}catch{}t(!0)};return S.jsxs(bK,{role:"note","data-testid":"local-mode-note",children:[S.jsx("span",{children:PA}),S.jsx(xK,{type:"button",onClick:n,"aria-label":"Dismiss note","data-testid":"local-mode-note-dismiss",children:"×"})]})}const Ln={innerBull:.635,outerBull:1.59,trebleInner:9.9,trebleOuter:10.7,doubleInner:16.2,doubleOuter:17,radius:22.55},EK=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],aA=25,hr={black:"#1f1f1f",cream:"#f3e6c4",red:"#d62828",green:"#1b7a3a",surround:"#111111",wire:"#9ca3af"},AK=Ln.radius;function nu(e,t){const n=t*Math.PI/180;return`${(e*Math.sin(n)).toFixed(4)} ${(-e*Math.cos(n)).toFixed(4)}`}function OK(e,t,n,a){return`M${nu(e,n)} L${nu(t,n)} A${t} ${t} 0 0 1 ${nu(t,a)} L${nu(e,a)} A${e} ${e} 0 0 0 ${nu(e,n)} Z`}function iA(e){const t=Ln.doubleOuter+2.7,n=e*Math.PI/180;return{x:t*Math.sin(n),y:-t*Math.cos(n)}}const TK=[{r0:Ln.outerBull,r1:Ln.trebleInner,scoring:!1,name:"s"},{r0:Ln.trebleInner,r1:Ln.trebleOuter,scoring:!0,name:"t"},{r0:Ln.trebleOuter,r1:Ln.doubleInner,scoring:!1,name:"s"},{r0:Ln.doubleInner,r1:Ln.doubleOuter,scoring:!0,name:"d"}];yr.memo(function(){return S.jsxs("g",{children:[S.jsx("circle",{r:AK,fill:hr.surround}),EK.map((t,n)=>{const a=n*18-9,o=n*18+9,u=n%2===0;return S.jsxs("g",{children:[TK.map(({r0:c,r1:f,scoring:d,name:h})=>S.jsx("path",{d:OK(c,f,a,o),fill:d?u?hr.red:hr.green:u?hr.black:hr.cream,stroke:hr.wire,strokeWidth:.05},`${h}${c}`)),S.jsx("text",{x:iA(n*18).x,y:iA(n*18).y,fill:"#f9fafb",fontSize:2.6,fontWeight:700,textAnchor:"middle",dominantBaseline:"central",style:{userSelect:"none",pointerEvents:"none"},children:t})]},t)}),S.jsx("circle",{r:Ln.outerBull,fill:hr.green,stroke:hr.wire,strokeWidth:.05}),S.jsx("circle",{r:Ln.innerBull,fill:hr.red,stroke:hr.wire,strokeWidth:.05})]})});O.div`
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
`;const oA=Nk`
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
`,jK=O.div`
  min-height: 100vh;
  background: #f8f9fa;
`;function CK(){const{isInitialized:e,isLoading:t}=pv(),n=K1.targetSize,a=K1.endType,[o,u]=x.useState({message:"",isVisible:!1});x.useEffect(()=>{const f=d=>{u({message:d.detail.message,isVisible:!0})};return window.addEventListener("profileSaveSuccess",f),()=>window.removeEventListener("profileSaveSuccess",f)},[]);const c=()=>{u(f=>({...f,isVisible:!1}))};return!e||t?S.jsxs(S.Fragment,{children:[S.jsx(oA,{}),S.jsx(rv,{title:"Loading AIrcherlog...",showSpinner:!0})]}):S.jsxs(jK,{children:[S.jsx(oA,{}),S.jsx(mK,{}),S.jsx(SK,{}),S.jsxs(J3,{children:[S.jsx(sm,{path:"/",element:S.jsx(cK,{targetSize:n,endType:a})}),S.jsx(sm,{path:"*",element:S.jsx(Q3,{to:"/",replace:!0})})]}),S.jsx(gK,{message:o.message,isVisible:o.isVisible,onClose:c,duration:1e3})]})}function MK(){return S.jsx(yK,{children:S.jsx(CK,{})})}const av="/archery/";Ra().catch(e=>{});eD();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register(`${av}sw.js`,{scope:av}).then(e=>{}).catch(e=>{})});u3.createRoot(document.getElementById("root")).render(S.jsx(x.StrictMode,{children:S.jsx(S4,{basename:av.replace(/\/$/,"")||void 0,children:S.jsx(MK,{})})}));export{PK as i};

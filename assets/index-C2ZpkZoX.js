var ak=Object.defineProperty;var ik=(e,t,n)=>t in e?ak(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var an=(e,t,n)=>ik(e,typeof t!="symbol"?t+"":t,n);import{r as x,d as T,R as Br,a as ok,m as $A,f as lk}from"./styled-components-BGXhcDSk.js";import{r as rf,a as UA,g as yi}from"./react-vendor-9sitkZcQ.js";import{T as vo,a as Fl,t as BA,p as cr,g as Ca,l as IA,s as uk,c as ck,b as qA,d as sk,e as fk,f as Fn,I as Gg,h as Jh,i as dk,r as Rl,j as A1,k as hk,m as pk,n as Rc,o as E1,q as Lc,u as ur,v as Dr,w as O1,x as $c,y as Uc,z as T1,A as ep,B as tp,C as mk,D as np,E as j1,F as C1,G as gk,H as vk,J as yk,K as bk,L as xk,M as wk,_ as Sk,N as Ak,O as M1}from"./utils-D_2CPCHw.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const u of o)if(u.type==="childList")for(const s of u.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function n(o){const u={};return o.integrity&&(u.integrity=o.integrity),o.referrerPolicy&&(u.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?u.credentials="include":o.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(o){if(o.ep)return;o.ep=!0;const u=n(o);fetch(o.href,u)}})();var rp={exports:{}},Ll={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var k1;function Ek(){if(k1)return Ll;k1=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,o,u){var s=null;if(u!==void 0&&(s=""+u),o.key!==void 0&&(s=""+o.key),"key"in o){u={};for(var f in o)f!=="key"&&(u[f]=o[f])}else u=o;return o=u.ref,{$$typeof:e,type:a,key:s,ref:o!==void 0?o:null,props:u}}return Ll.Fragment=t,Ll.jsx=n,Ll.jsxs=n,Ll}var D1;function Ok(){return D1||(D1=1,rp.exports=Ek()),rp.exports}var E=Ok(),ap={exports:{}},$l={},ip={exports:{}},op={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _1;function Tk(){return _1||(_1=1,(function(e){function t($,X){var oe=$.length;$.push(X);e:for(;0<oe;){var fe=oe-1>>>1,Se=$[fe];if(0<o(Se,X))$[fe]=X,$[oe]=Se,oe=fe;else break e}}function n($){return $.length===0?null:$[0]}function a($){if($.length===0)return null;var X=$[0],oe=$.pop();if(oe!==X){$[0]=oe;e:for(var fe=0,Se=$.length,Re=Se>>>1;fe<Re;){var Oe=2*(fe+1)-1,je=$[Oe],qe=Oe+1,Be=$[qe];if(0>o(je,oe))qe<Se&&0>o(Be,je)?($[fe]=Be,$[qe]=oe,fe=qe):($[fe]=je,$[Oe]=oe,fe=Oe);else if(qe<Se&&0>o(Be,oe))$[fe]=Be,$[qe]=oe,fe=qe;else break e}}return X}function o($,X){var oe=$.sortIndex-X.sortIndex;return oe!==0?oe:$.id-X.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;e.unstable_now=function(){return u.now()}}else{var s=Date,f=s.now();e.unstable_now=function(){return s.now()-f}}var d=[],h=[],m=1,g=null,y=3,b=!1,A=!1,S=!1,w=!1,j=typeof setTimeout=="function"?setTimeout:null,M=typeof clearTimeout=="function"?clearTimeout:null,k=typeof setImmediate<"u"?setImmediate:null;function P($){for(var X=n(h);X!==null;){if(X.callback===null)a(h);else if(X.startTime<=$)a(h),X.sortIndex=X.expirationTime,t(d,X);else break;X=n(h)}}function _($){if(S=!1,P($),!A)if(n(d)!==null)A=!0,L||(L=!0,ae());else{var X=n(h);X!==null&&ye(_,X.startTime-$)}}var L=!1,Y=-1,Q=5,W=-1;function le(){return w?!0:!(e.unstable_now()-W<Q)}function te(){if(w=!1,L){var $=e.unstable_now();W=$;var X=!0;try{e:{A=!1,S&&(S=!1,M(Y),Y=-1),b=!0;var oe=y;try{t:{for(P($),g=n(d);g!==null&&!(g.expirationTime>$&&le());){var fe=g.callback;if(typeof fe=="function"){g.callback=null,y=g.priorityLevel;var Se=fe(g.expirationTime<=$);if($=e.unstable_now(),typeof Se=="function"){g.callback=Se,P($),X=!0;break t}g===n(d)&&a(d),P($)}else a(d);g=n(d)}if(g!==null)X=!0;else{var Re=n(h);Re!==null&&ye(_,Re.startTime-$),X=!1}}break e}finally{g=null,y=oe,b=!1}X=void 0}}finally{X?ae():L=!1}}}var ae;if(typeof k=="function")ae=function(){k(te)};else if(typeof MessageChannel<"u"){var ue=new MessageChannel,ge=ue.port2;ue.port1.onmessage=te,ae=function(){ge.postMessage(null)}}else ae=function(){j(te,0)};function ye($,X){Y=j(function(){$(e.unstable_now())},X)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function($){$.callback=null},e.unstable_forceFrameRate=function($){0>$||125<$||(Q=0<$?Math.floor(1e3/$):5)},e.unstable_getCurrentPriorityLevel=function(){return y},e.unstable_next=function($){switch(y){case 1:case 2:case 3:var X=3;break;default:X=y}var oe=y;y=X;try{return $()}finally{y=oe}},e.unstable_requestPaint=function(){w=!0},e.unstable_runWithPriority=function($,X){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var oe=y;y=$;try{return X()}finally{y=oe}},e.unstable_scheduleCallback=function($,X,oe){var fe=e.unstable_now();switch(typeof oe=="object"&&oe!==null?(oe=oe.delay,oe=typeof oe=="number"&&0<oe?fe+oe:fe):oe=fe,$){case 1:var Se=-1;break;case 2:Se=250;break;case 5:Se=1073741823;break;case 4:Se=1e4;break;default:Se=5e3}return Se=oe+Se,$={id:m++,callback:X,priorityLevel:$,startTime:oe,expirationTime:Se,sortIndex:-1},oe>fe?($.sortIndex=oe,t(h,$),n(d)===null&&$===n(h)&&(S?(M(Y),Y=-1):S=!0,ye(_,oe-fe))):($.sortIndex=Se,t(d,$),A||b||(A=!0,L||(L=!0,ae()))),$},e.unstable_shouldYield=le,e.unstable_wrapCallback=function($){var X=y;return function(){var oe=y;y=X;try{return $.apply(this,arguments)}finally{y=oe}}}})(op)),op}var z1;function jk(){return z1||(z1=1,ip.exports=Tk()),ip.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var P1;function Ck(){if(P1)return $l;P1=1;var e=jk(),t=rf(),n=UA();function a(r){var i="https://react.dev/errors/"+r;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)i+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+r+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(r){return!(!r||r.nodeType!==1&&r.nodeType!==9&&r.nodeType!==11)}function u(r){var i=r,l=r;if(r.alternate)for(;i.return;)i=i.return;else{r=i;do i=r,(i.flags&4098)!==0&&(l=i.return),r=i.return;while(r)}return i.tag===3?l:null}function s(r){if(r.tag===13){var i=r.memoizedState;if(i===null&&(r=r.alternate,r!==null&&(i=r.memoizedState)),i!==null)return i.dehydrated}return null}function f(r){if(u(r)!==r)throw Error(a(188))}function d(r){var i=r.alternate;if(!i){if(i=u(r),i===null)throw Error(a(188));return i!==r?null:r}for(var l=r,c=i;;){var p=l.return;if(p===null)break;var v=p.alternate;if(v===null){if(c=p.return,c!==null){l=c;continue}break}if(p.child===v.child){for(v=p.child;v;){if(v===l)return f(p),r;if(v===c)return f(p),i;v=v.sibling}throw Error(a(188))}if(l.return!==c.return)l=p,c=v;else{for(var O=!1,C=p.child;C;){if(C===l){O=!0,l=p,c=v;break}if(C===c){O=!0,c=p,l=v;break}C=C.sibling}if(!O){for(C=v.child;C;){if(C===l){O=!0,l=v,c=p;break}if(C===c){O=!0,c=v,l=p;break}C=C.sibling}if(!O)throw Error(a(189))}}if(l.alternate!==c)throw Error(a(190))}if(l.tag!==3)throw Error(a(188));return l.stateNode.current===l?r:i}function h(r){var i=r.tag;if(i===5||i===26||i===27||i===6)return r;for(r=r.child;r!==null;){if(i=h(r),i!==null)return i;r=r.sibling}return null}var m=Object.assign,g=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),A=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),w=Symbol.for("react.profiler"),j=Symbol.for("react.provider"),M=Symbol.for("react.consumer"),k=Symbol.for("react.context"),P=Symbol.for("react.forward_ref"),_=Symbol.for("react.suspense"),L=Symbol.for("react.suspense_list"),Y=Symbol.for("react.memo"),Q=Symbol.for("react.lazy"),W=Symbol.for("react.activity"),le=Symbol.for("react.memo_cache_sentinel"),te=Symbol.iterator;function ae(r){return r===null||typeof r!="object"?null:(r=te&&r[te]||r["@@iterator"],typeof r=="function"?r:null)}var ue=Symbol.for("react.client.reference");function ge(r){if(r==null)return null;if(typeof r=="function")return r.$$typeof===ue?null:r.displayName||r.name||null;if(typeof r=="string")return r;switch(r){case A:return"Fragment";case w:return"Profiler";case S:return"StrictMode";case _:return"Suspense";case L:return"SuspenseList";case W:return"Activity"}if(typeof r=="object")switch(r.$$typeof){case b:return"Portal";case k:return(r.displayName||"Context")+".Provider";case M:return(r._context.displayName||"Context")+".Consumer";case P:var i=r.render;return r=r.displayName,r||(r=i.displayName||i.name||"",r=r!==""?"ForwardRef("+r+")":"ForwardRef"),r;case Y:return i=r.displayName||null,i!==null?i:ge(r.type)||"Memo";case Q:i=r._payload,r=r._init;try{return ge(r(i))}catch{}}return null}var ye=Array.isArray,$=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},fe=[],Se=-1;function Re(r){return{current:r}}function Oe(r){0>Se||(r.current=fe[Se],fe[Se]=null,Se--)}function je(r,i){Se++,fe[Se]=r.current,r.current=i}var qe=Re(null),Be=Re(null),qt=Re(null),_t=Re(null);function cn(r,i){switch(je(qt,i),je(Be,r),je(qe,null),i.nodeType){case 9:case 11:r=(r=i.documentElement)&&(r=r.namespaceURI)?Fx(r):0;break;default:if(r=i.tagName,i=i.namespaceURI)i=Fx(i),r=Wx(i,r);else switch(r){case"svg":r=1;break;case"math":r=2;break;default:r=0}}Oe(qe),je(qe,r)}function J(){Oe(qe),Oe(Be),Oe(qt)}function Te(r){r.memoizedState!==null&&je(_t,r);var i=qe.current,l=Wx(i,r.type);i!==l&&(je(Be,r),je(qe,l))}function q(r){Be.current===r&&(Oe(qe),Oe(Be)),_t.current===r&&(Oe(_t),Dl._currentValue=oe)}var N=Object.prototype.hasOwnProperty,K=e.unstable_scheduleCallback,ne=e.unstable_cancelCallback,V=e.unstable_shouldYield,ie=e.unstable_requestPaint,re=e.unstable_now,me=e.unstable_getCurrentPriorityLevel,de=e.unstable_ImmediatePriority,he=e.unstable_UserBlockingPriority,Ce=e.unstable_NormalPriority,He=e.unstable_LowPriority,ze=e.unstable_IdlePriority,Le=e.log,Ee=e.unstable_setDisableYieldValue,Ye=null,Pe=null;function zt(r){if(typeof Le=="function"&&Ee(r),Pe&&typeof Pe.setStrictMode=="function")try{Pe.setStrictMode(Ye,r)}catch{}}var pt=Math.clz32?Math.clz32:wi,Pt=Math.log,Jr=Math.LN2;function wi(r){return r>>>=0,r===0?32:31-(Pt(r)/Jr|0)|0}var Yn=256,ea=4194304;function Je(r){var i=r&42;if(i!==0)return i;switch(r&-r){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return r&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return r}}function Gn(r,i,l){var c=r.pendingLanes;if(c===0)return 0;var p=0,v=r.suspendedLanes,O=r.pingedLanes;r=r.warmLanes;var C=c&134217727;return C!==0?(c=C&~v,c!==0?p=Je(c):(O&=C,O!==0?p=Je(O):l||(l=C&~r,l!==0&&(p=Je(l))))):(C=c&~v,C!==0?p=Je(C):O!==0?p=Je(O):l||(l=c&~r,l!==0&&(p=Je(l)))),p===0?0:i!==0&&i!==p&&(i&v)===0&&(v=p&-p,l=i&-i,v>=l||v===32&&(l&4194048)!==0)?i:p}function La(r,i){return(r.pendingLanes&~(r.suspendedLanes&~r.pingedLanes)&i)===0}function Bo(r,i){switch(r){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function P0(){var r=Yn;return Yn<<=1,(Yn&4194048)===0&&(Yn=256),r}function N0(){var r=ea;return ea<<=1,(ea&62914560)===0&&(ea=4194304),r}function qf(r){for(var i=[],l=0;31>l;l++)i.push(r);return i}function Io(r,i){r.pendingLanes|=i,i!==268435456&&(r.suspendedLanes=0,r.pingedLanes=0,r.warmLanes=0)}function KC(r,i,l,c,p,v){var O=r.pendingLanes;r.pendingLanes=l,r.suspendedLanes=0,r.pingedLanes=0,r.warmLanes=0,r.expiredLanes&=l,r.entangledLanes&=l,r.errorRecoveryDisabledLanes&=l,r.shellSuspendCounter=0;var C=r.entanglements,D=r.expirationTimes,B=r.hiddenUpdates;for(l=O&~l;0<l;){var Z=31-pt(l),ee=1<<Z;C[Z]=0,D[Z]=-1;var I=B[Z];if(I!==null)for(B[Z]=null,Z=0;Z<I.length;Z++){var H=I[Z];H!==null&&(H.lane&=-536870913)}l&=~ee}c!==0&&R0(r,c,0),v!==0&&p===0&&r.tag!==0&&(r.suspendedLanes|=v&~(O&~i))}function R0(r,i,l){r.pendingLanes|=i,r.suspendedLanes&=~i;var c=31-pt(i);r.entangledLanes|=i,r.entanglements[c]=r.entanglements[c]|1073741824|l&4194090}function L0(r,i){var l=r.entangledLanes|=i;for(r=r.entanglements;l;){var c=31-pt(l),p=1<<c;p&i|r[c]&i&&(r[c]|=i),l&=~p}}function Hf(r){switch(r){case 2:r=1;break;case 8:r=4;break;case 32:r=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:r=128;break;case 268435456:r=134217728;break;default:r=0}return r}function Yf(r){return r&=-r,2<r?8<r?(r&134217727)!==0?32:268435456:8:2}function $0(){var r=X.p;return r!==0?r:(r=window.event,r===void 0?32:v1(r.type))}function XC(r,i){var l=X.p;try{return X.p=r,i()}finally{X.p=l}}var ta=Math.random().toString(36).slice(2),Ht="__reactFiber$"+ta,Jt="__reactProps$"+ta,Si="__reactContainer$"+ta,Gf="__reactEvents$"+ta,VC="__reactListeners$"+ta,ZC="__reactHandles$"+ta,U0="__reactResources$"+ta,qo="__reactMarker$"+ta;function Kf(r){delete r[Ht],delete r[Jt],delete r[Gf],delete r[VC],delete r[ZC]}function Ai(r){var i=r[Ht];if(i)return i;for(var l=r.parentNode;l;){if(i=l[Si]||l[Ht]){if(l=i.alternate,i.child!==null||l!==null&&l.child!==null)for(r=n1(r);r!==null;){if(l=r[Ht])return l;r=n1(r)}return i}r=l,l=r.parentNode}return null}function Ei(r){if(r=r[Ht]||r[Si]){var i=r.tag;if(i===5||i===6||i===13||i===26||i===27||i===3)return r}return null}function Ho(r){var i=r.tag;if(i===5||i===26||i===27||i===6)return r.stateNode;throw Error(a(33))}function Oi(r){var i=r[U0];return i||(i=r[U0]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function Ot(r){r[qo]=!0}var B0=new Set,I0={};function $a(r,i){Ti(r,i),Ti(r+"Capture",i)}function Ti(r,i){for(I0[r]=i,r=0;r<i.length;r++)B0.add(i[r])}var QC=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),q0={},H0={};function FC(r){return N.call(H0,r)?!0:N.call(q0,r)?!1:QC.test(r)?H0[r]=!0:(q0[r]=!0,!1)}function Tu(r,i,l){if(FC(i))if(l===null)r.removeAttribute(i);else{switch(typeof l){case"undefined":case"function":case"symbol":r.removeAttribute(i);return;case"boolean":var c=i.toLowerCase().slice(0,5);if(c!=="data-"&&c!=="aria-"){r.removeAttribute(i);return}}r.setAttribute(i,""+l)}}function ju(r,i,l){if(l===null)r.removeAttribute(i);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":r.removeAttribute(i);return}r.setAttribute(i,""+l)}}function gr(r,i,l,c){if(c===null)r.removeAttribute(l);else{switch(typeof c){case"undefined":case"function":case"symbol":case"boolean":r.removeAttribute(l);return}r.setAttributeNS(i,l,""+c)}}var Xf,Y0;function ji(r){if(Xf===void 0)try{throw Error()}catch(l){var i=l.stack.trim().match(/\n( *(at )?)/);Xf=i&&i[1]||"",Y0=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Xf+r+Y0}var Vf=!1;function Zf(r,i){if(!r||Vf)return"";Vf=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var c={DetermineComponentFrameRoot:function(){try{if(i){var ee=function(){throw Error()};if(Object.defineProperty(ee.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ee,[])}catch(H){var I=H}Reflect.construct(r,[],ee)}else{try{ee.call()}catch(H){I=H}r.call(ee.prototype)}}else{try{throw Error()}catch(H){I=H}(ee=r())&&typeof ee.catch=="function"&&ee.catch(function(){})}}catch(H){if(H&&I&&typeof H.stack=="string")return[H.stack,I.stack]}return[null,null]}};c.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var p=Object.getOwnPropertyDescriptor(c.DetermineComponentFrameRoot,"name");p&&p.configurable&&Object.defineProperty(c.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var v=c.DetermineComponentFrameRoot(),O=v[0],C=v[1];if(O&&C){var D=O.split(`
`),B=C.split(`
`);for(p=c=0;c<D.length&&!D[c].includes("DetermineComponentFrameRoot");)c++;for(;p<B.length&&!B[p].includes("DetermineComponentFrameRoot");)p++;if(c===D.length||p===B.length)for(c=D.length-1,p=B.length-1;1<=c&&0<=p&&D[c]!==B[p];)p--;for(;1<=c&&0<=p;c--,p--)if(D[c]!==B[p]){if(c!==1||p!==1)do if(c--,p--,0>p||D[c]!==B[p]){var Z=`
`+D[c].replace(" at new "," at ");return r.displayName&&Z.includes("<anonymous>")&&(Z=Z.replace("<anonymous>",r.displayName)),Z}while(1<=c&&0<=p);break}}}finally{Vf=!1,Error.prepareStackTrace=l}return(l=r?r.displayName||r.name:"")?ji(l):""}function WC(r){switch(r.tag){case 26:case 27:case 5:return ji(r.type);case 16:return ji("Lazy");case 13:return ji("Suspense");case 19:return ji("SuspenseList");case 0:case 15:return Zf(r.type,!1);case 11:return Zf(r.type.render,!1);case 1:return Zf(r.type,!0);case 31:return ji("Activity");default:return""}}function G0(r){try{var i="";do i+=WC(r),r=r.return;while(r);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}function Tn(r){switch(typeof r){case"bigint":case"boolean":case"number":case"string":case"undefined":return r;case"object":return r;default:return""}}function K0(r){var i=r.type;return(r=r.nodeName)&&r.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function JC(r){var i=K0(r)?"checked":"value",l=Object.getOwnPropertyDescriptor(r.constructor.prototype,i),c=""+r[i];if(!r.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var p=l.get,v=l.set;return Object.defineProperty(r,i,{configurable:!0,get:function(){return p.call(this)},set:function(O){c=""+O,v.call(this,O)}}),Object.defineProperty(r,i,{enumerable:l.enumerable}),{getValue:function(){return c},setValue:function(O){c=""+O},stopTracking:function(){r._valueTracker=null,delete r[i]}}}}function Cu(r){r._valueTracker||(r._valueTracker=JC(r))}function X0(r){if(!r)return!1;var i=r._valueTracker;if(!i)return!0;var l=i.getValue(),c="";return r&&(c=K0(r)?r.checked?"true":"false":r.value),r=c,r!==l?(i.setValue(r),!0):!1}function Mu(r){if(r=r||(typeof document<"u"?document:void 0),typeof r>"u")return null;try{return r.activeElement||r.body}catch{return r.body}}var eM=/[\n"\\]/g;function jn(r){return r.replace(eM,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function Qf(r,i,l,c,p,v,O,C){r.name="",O!=null&&typeof O!="function"&&typeof O!="symbol"&&typeof O!="boolean"?r.type=O:r.removeAttribute("type"),i!=null?O==="number"?(i===0&&r.value===""||r.value!=i)&&(r.value=""+Tn(i)):r.value!==""+Tn(i)&&(r.value=""+Tn(i)):O!=="submit"&&O!=="reset"||r.removeAttribute("value"),i!=null?Ff(r,O,Tn(i)):l!=null?Ff(r,O,Tn(l)):c!=null&&r.removeAttribute("value"),p==null&&v!=null&&(r.defaultChecked=!!v),p!=null&&(r.checked=p&&typeof p!="function"&&typeof p!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?r.name=""+Tn(C):r.removeAttribute("name")}function V0(r,i,l,c,p,v,O,C){if(v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(r.type=v),i!=null||l!=null){if(!(v!=="submit"&&v!=="reset"||i!=null))return;l=l!=null?""+Tn(l):"",i=i!=null?""+Tn(i):l,C||i===r.value||(r.value=i),r.defaultValue=i}c=c??p,c=typeof c!="function"&&typeof c!="symbol"&&!!c,r.checked=C?r.checked:!!c,r.defaultChecked=!!c,O!=null&&typeof O!="function"&&typeof O!="symbol"&&typeof O!="boolean"&&(r.name=O)}function Ff(r,i,l){i==="number"&&Mu(r.ownerDocument)===r||r.defaultValue===""+l||(r.defaultValue=""+l)}function Ci(r,i,l,c){if(r=r.options,i){i={};for(var p=0;p<l.length;p++)i["$"+l[p]]=!0;for(l=0;l<r.length;l++)p=i.hasOwnProperty("$"+r[l].value),r[l].selected!==p&&(r[l].selected=p),p&&c&&(r[l].defaultSelected=!0)}else{for(l=""+Tn(l),i=null,p=0;p<r.length;p++){if(r[p].value===l){r[p].selected=!0,c&&(r[p].defaultSelected=!0);return}i!==null||r[p].disabled||(i=r[p])}i!==null&&(i.selected=!0)}}function Z0(r,i,l){if(i!=null&&(i=""+Tn(i),i!==r.value&&(r.value=i),l==null)){r.defaultValue!==i&&(r.defaultValue=i);return}r.defaultValue=l!=null?""+Tn(l):""}function Q0(r,i,l,c){if(i==null){if(c!=null){if(l!=null)throw Error(a(92));if(ye(c)){if(1<c.length)throw Error(a(93));c=c[0]}l=c}l==null&&(l=""),i=l}l=Tn(i),r.defaultValue=l,c=r.textContent,c===l&&c!==""&&c!==null&&(r.value=c)}function Mi(r,i){if(i){var l=r.firstChild;if(l&&l===r.lastChild&&l.nodeType===3){l.nodeValue=i;return}}r.textContent=i}var tM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function F0(r,i,l){var c=i.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?c?r.setProperty(i,""):i==="float"?r.cssFloat="":r[i]="":c?r.setProperty(i,l):typeof l!="number"||l===0||tM.has(i)?i==="float"?r.cssFloat=l:r[i]=(""+l).trim():r[i]=l+"px"}function W0(r,i,l){if(i!=null&&typeof i!="object")throw Error(a(62));if(r=r.style,l!=null){for(var c in l)!l.hasOwnProperty(c)||i!=null&&i.hasOwnProperty(c)||(c.indexOf("--")===0?r.setProperty(c,""):c==="float"?r.cssFloat="":r[c]="");for(var p in i)c=i[p],i.hasOwnProperty(p)&&l[p]!==c&&F0(r,p,c)}else for(var v in i)i.hasOwnProperty(v)&&F0(r,v,i[v])}function Wf(r){if(r.indexOf("-")===-1)return!1;switch(r){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),rM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ku(r){return rM.test(""+r)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":r}var Jf=null;function ed(r){return r=r.target||r.srcElement||window,r.correspondingUseElement&&(r=r.correspondingUseElement),r.nodeType===3?r.parentNode:r}var ki=null,Di=null;function J0(r){var i=Ei(r);if(i&&(r=i.stateNode)){var l=r[Jt]||null;e:switch(r=i.stateNode,i.type){case"input":if(Qf(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),i=l.name,l.type==="radio"&&i!=null){for(l=r;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+jn(""+i)+'"][type="radio"]'),i=0;i<l.length;i++){var c=l[i];if(c!==r&&c.form===r.form){var p=c[Jt]||null;if(!p)throw Error(a(90));Qf(c,p.value,p.defaultValue,p.defaultValue,p.checked,p.defaultChecked,p.type,p.name)}}for(i=0;i<l.length;i++)c=l[i],c.form===r.form&&X0(c)}break e;case"textarea":Z0(r,l.value,l.defaultValue);break e;case"select":i=l.value,i!=null&&Ci(r,!!l.multiple,i,!1)}}}var td=!1;function ey(r,i,l){if(td)return r(i,l);td=!0;try{var c=r(i);return c}finally{if(td=!1,(ki!==null||Di!==null)&&(mc(),ki&&(i=ki,r=Di,Di=ki=null,J0(i),r)))for(i=0;i<r.length;i++)J0(r[i])}}function Yo(r,i){var l=r.stateNode;if(l===null)return null;var c=l[Jt]||null;if(c===null)return null;l=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(r=r.type,c=!(r==="button"||r==="input"||r==="select"||r==="textarea")),r=!c;break e;default:r=!1}if(r)return null;if(l&&typeof l!="function")throw Error(a(231,i,typeof l));return l}var vr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nd=!1;if(vr)try{var Go={};Object.defineProperty(Go,"passive",{get:function(){nd=!0}}),window.addEventListener("test",Go,Go),window.removeEventListener("test",Go,Go)}catch{nd=!1}var na=null,rd=null,Du=null;function ty(){if(Du)return Du;var r,i=rd,l=i.length,c,p="value"in na?na.value:na.textContent,v=p.length;for(r=0;r<l&&i[r]===p[r];r++);var O=l-r;for(c=1;c<=O&&i[l-c]===p[v-c];c++);return Du=p.slice(r,1<c?1-c:void 0)}function _u(r){var i=r.keyCode;return"charCode"in r?(r=r.charCode,r===0&&i===13&&(r=13)):r=i,r===10&&(r=13),32<=r||r===13?r:0}function zu(){return!0}function ny(){return!1}function en(r){function i(l,c,p,v,O){this._reactName=l,this._targetInst=p,this.type=c,this.nativeEvent=v,this.target=O,this.currentTarget=null;for(var C in r)r.hasOwnProperty(C)&&(l=r[C],this[C]=l?l(v):v[C]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?zu:ny,this.isPropagationStopped=ny,this}return m(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=zu)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=zu)},persist:function(){},isPersistent:zu}),i}var Ua={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(r){return r.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pu=en(Ua),Ko=m({},Ua,{view:0,detail:0}),aM=en(Ko),ad,id,Xo,Nu=m({},Ko,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ld,button:0,buttons:0,relatedTarget:function(r){return r.relatedTarget===void 0?r.fromElement===r.srcElement?r.toElement:r.fromElement:r.relatedTarget},movementX:function(r){return"movementX"in r?r.movementX:(r!==Xo&&(Xo&&r.type==="mousemove"?(ad=r.screenX-Xo.screenX,id=r.screenY-Xo.screenY):id=ad=0,Xo=r),ad)},movementY:function(r){return"movementY"in r?r.movementY:id}}),ry=en(Nu),iM=m({},Nu,{dataTransfer:0}),oM=en(iM),lM=m({},Ko,{relatedTarget:0}),od=en(lM),uM=m({},Ua,{animationName:0,elapsedTime:0,pseudoElement:0}),cM=en(uM),sM=m({},Ua,{clipboardData:function(r){return"clipboardData"in r?r.clipboardData:window.clipboardData}}),fM=en(sM),dM=m({},Ua,{data:0}),ay=en(dM),hM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},pM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},mM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gM(r){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(r):(r=mM[r])?!!i[r]:!1}function ld(){return gM}var vM=m({},Ko,{key:function(r){if(r.key){var i=hM[r.key]||r.key;if(i!=="Unidentified")return i}return r.type==="keypress"?(r=_u(r),r===13?"Enter":String.fromCharCode(r)):r.type==="keydown"||r.type==="keyup"?pM[r.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ld,charCode:function(r){return r.type==="keypress"?_u(r):0},keyCode:function(r){return r.type==="keydown"||r.type==="keyup"?r.keyCode:0},which:function(r){return r.type==="keypress"?_u(r):r.type==="keydown"||r.type==="keyup"?r.keyCode:0}}),yM=en(vM),bM=m({},Nu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),iy=en(bM),xM=m({},Ko,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ld}),wM=en(xM),SM=m({},Ua,{propertyName:0,elapsedTime:0,pseudoElement:0}),AM=en(SM),EM=m({},Nu,{deltaX:function(r){return"deltaX"in r?r.deltaX:"wheelDeltaX"in r?-r.wheelDeltaX:0},deltaY:function(r){return"deltaY"in r?r.deltaY:"wheelDeltaY"in r?-r.wheelDeltaY:"wheelDelta"in r?-r.wheelDelta:0},deltaZ:0,deltaMode:0}),OM=en(EM),TM=m({},Ua,{newState:0,oldState:0}),jM=en(TM),CM=[9,13,27,32],ud=vr&&"CompositionEvent"in window,Vo=null;vr&&"documentMode"in document&&(Vo=document.documentMode);var MM=vr&&"TextEvent"in window&&!Vo,oy=vr&&(!ud||Vo&&8<Vo&&11>=Vo),ly=" ",uy=!1;function cy(r,i){switch(r){case"keyup":return CM.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function sy(r){return r=r.detail,typeof r=="object"&&"data"in r?r.data:null}var _i=!1;function kM(r,i){switch(r){case"compositionend":return sy(i);case"keypress":return i.which!==32?null:(uy=!0,ly);case"textInput":return r=i.data,r===ly&&uy?null:r;default:return null}}function DM(r,i){if(_i)return r==="compositionend"||!ud&&cy(r,i)?(r=ty(),Du=rd=na=null,_i=!1,r):null;switch(r){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return oy&&i.locale!=="ko"?null:i.data;default:return null}}var _M={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fy(r){var i=r&&r.nodeName&&r.nodeName.toLowerCase();return i==="input"?!!_M[r.type]:i==="textarea"}function dy(r,i,l,c){ki?Di?Di.push(c):Di=[c]:ki=c,i=wc(i,"onChange"),0<i.length&&(l=new Pu("onChange","change",null,l,c),r.push({event:l,listeners:i}))}var Zo=null,Qo=null;function zM(r){Kx(r,0)}function Ru(r){var i=Ho(r);if(X0(i))return r}function hy(r,i){if(r==="change")return i}var py=!1;if(vr){var cd;if(vr){var sd="oninput"in document;if(!sd){var my=document.createElement("div");my.setAttribute("oninput","return;"),sd=typeof my.oninput=="function"}cd=sd}else cd=!1;py=cd&&(!document.documentMode||9<document.documentMode)}function gy(){Zo&&(Zo.detachEvent("onpropertychange",vy),Qo=Zo=null)}function vy(r){if(r.propertyName==="value"&&Ru(Qo)){var i=[];dy(i,Qo,r,ed(r)),ey(zM,i)}}function PM(r,i,l){r==="focusin"?(gy(),Zo=i,Qo=l,Zo.attachEvent("onpropertychange",vy)):r==="focusout"&&gy()}function NM(r){if(r==="selectionchange"||r==="keyup"||r==="keydown")return Ru(Qo)}function RM(r,i){if(r==="click")return Ru(i)}function LM(r,i){if(r==="input"||r==="change")return Ru(i)}function $M(r,i){return r===i&&(r!==0||1/r===1/i)||r!==r&&i!==i}var sn=typeof Object.is=="function"?Object.is:$M;function Fo(r,i){if(sn(r,i))return!0;if(typeof r!="object"||r===null||typeof i!="object"||i===null)return!1;var l=Object.keys(r),c=Object.keys(i);if(l.length!==c.length)return!1;for(c=0;c<l.length;c++){var p=l[c];if(!N.call(i,p)||!sn(r[p],i[p]))return!1}return!0}function yy(r){for(;r&&r.firstChild;)r=r.firstChild;return r}function by(r,i){var l=yy(r);r=0;for(var c;l;){if(l.nodeType===3){if(c=r+l.textContent.length,r<=i&&c>=i)return{node:l,offset:i-r};r=c}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=yy(l)}}function xy(r,i){return r&&i?r===i?!0:r&&r.nodeType===3?!1:i&&i.nodeType===3?xy(r,i.parentNode):"contains"in r?r.contains(i):r.compareDocumentPosition?!!(r.compareDocumentPosition(i)&16):!1:!1}function wy(r){r=r!=null&&r.ownerDocument!=null&&r.ownerDocument.defaultView!=null?r.ownerDocument.defaultView:window;for(var i=Mu(r.document);i instanceof r.HTMLIFrameElement;){try{var l=typeof i.contentWindow.location.href=="string"}catch{l=!1}if(l)r=i.contentWindow;else break;i=Mu(r.document)}return i}function fd(r){var i=r&&r.nodeName&&r.nodeName.toLowerCase();return i&&(i==="input"&&(r.type==="text"||r.type==="search"||r.type==="tel"||r.type==="url"||r.type==="password")||i==="textarea"||r.contentEditable==="true")}var UM=vr&&"documentMode"in document&&11>=document.documentMode,zi=null,dd=null,Wo=null,hd=!1;function Sy(r,i,l){var c=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;hd||zi==null||zi!==Mu(c)||(c=zi,"selectionStart"in c&&fd(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Wo&&Fo(Wo,c)||(Wo=c,c=wc(dd,"onSelect"),0<c.length&&(i=new Pu("onSelect","select",null,i,l),r.push({event:i,listeners:c}),i.target=zi)))}function Ba(r,i){var l={};return l[r.toLowerCase()]=i.toLowerCase(),l["Webkit"+r]="webkit"+i,l["Moz"+r]="moz"+i,l}var Pi={animationend:Ba("Animation","AnimationEnd"),animationiteration:Ba("Animation","AnimationIteration"),animationstart:Ba("Animation","AnimationStart"),transitionrun:Ba("Transition","TransitionRun"),transitionstart:Ba("Transition","TransitionStart"),transitioncancel:Ba("Transition","TransitionCancel"),transitionend:Ba("Transition","TransitionEnd")},pd={},Ay={};vr&&(Ay=document.createElement("div").style,"AnimationEvent"in window||(delete Pi.animationend.animation,delete Pi.animationiteration.animation,delete Pi.animationstart.animation),"TransitionEvent"in window||delete Pi.transitionend.transition);function Ia(r){if(pd[r])return pd[r];if(!Pi[r])return r;var i=Pi[r],l;for(l in i)if(i.hasOwnProperty(l)&&l in Ay)return pd[r]=i[l];return r}var Ey=Ia("animationend"),Oy=Ia("animationiteration"),Ty=Ia("animationstart"),BM=Ia("transitionrun"),IM=Ia("transitionstart"),qM=Ia("transitioncancel"),jy=Ia("transitionend"),Cy=new Map,md="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");md.push("scrollEnd");function Kn(r,i){Cy.set(r,i),$a(i,[r])}var My=new WeakMap;function Cn(r,i){if(typeof r=="object"&&r!==null){var l=My.get(r);return l!==void 0?l:(i={value:r,source:i,stack:G0(i)},My.set(r,i),i)}return{value:r,source:i,stack:G0(i)}}var Mn=[],Ni=0,gd=0;function Lu(){for(var r=Ni,i=gd=Ni=0;i<r;){var l=Mn[i];Mn[i++]=null;var c=Mn[i];Mn[i++]=null;var p=Mn[i];Mn[i++]=null;var v=Mn[i];if(Mn[i++]=null,c!==null&&p!==null){var O=c.pending;O===null?p.next=p:(p.next=O.next,O.next=p),c.pending=p}v!==0&&ky(l,p,v)}}function $u(r,i,l,c){Mn[Ni++]=r,Mn[Ni++]=i,Mn[Ni++]=l,Mn[Ni++]=c,gd|=c,r.lanes|=c,r=r.alternate,r!==null&&(r.lanes|=c)}function vd(r,i,l,c){return $u(r,i,l,c),Uu(r)}function Ri(r,i){return $u(r,null,null,i),Uu(r)}function ky(r,i,l){r.lanes|=l;var c=r.alternate;c!==null&&(c.lanes|=l);for(var p=!1,v=r.return;v!==null;)v.childLanes|=l,c=v.alternate,c!==null&&(c.childLanes|=l),v.tag===22&&(r=v.stateNode,r===null||r._visibility&1||(p=!0)),r=v,v=v.return;return r.tag===3?(v=r.stateNode,p&&i!==null&&(p=31-pt(l),r=v.hiddenUpdates,c=r[p],c===null?r[p]=[i]:c.push(i),i.lane=l|536870912),v):null}function Uu(r){if(50<Al)throw Al=0,Ah=null,Error(a(185));for(var i=r.return;i!==null;)r=i,i=r.return;return r.tag===3?r.stateNode:null}var Li={};function HM(r,i,l,c){this.tag=r,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fn(r,i,l,c){return new HM(r,i,l,c)}function yd(r){return r=r.prototype,!(!r||!r.isReactComponent)}function yr(r,i){var l=r.alternate;return l===null?(l=fn(r.tag,i,r.key,r.mode),l.elementType=r.elementType,l.type=r.type,l.stateNode=r.stateNode,l.alternate=r,r.alternate=l):(l.pendingProps=i,l.type=r.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=r.flags&65011712,l.childLanes=r.childLanes,l.lanes=r.lanes,l.child=r.child,l.memoizedProps=r.memoizedProps,l.memoizedState=r.memoizedState,l.updateQueue=r.updateQueue,i=r.dependencies,l.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},l.sibling=r.sibling,l.index=r.index,l.ref=r.ref,l.refCleanup=r.refCleanup,l}function Dy(r,i){r.flags&=65011714;var l=r.alternate;return l===null?(r.childLanes=0,r.lanes=i,r.child=null,r.subtreeFlags=0,r.memoizedProps=null,r.memoizedState=null,r.updateQueue=null,r.dependencies=null,r.stateNode=null):(r.childLanes=l.childLanes,r.lanes=l.lanes,r.child=l.child,r.subtreeFlags=0,r.deletions=null,r.memoizedProps=l.memoizedProps,r.memoizedState=l.memoizedState,r.updateQueue=l.updateQueue,r.type=l.type,i=l.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),r}function Bu(r,i,l,c,p,v){var O=0;if(c=r,typeof r=="function")yd(r)&&(O=1);else if(typeof r=="string")O=G6(r,l,qe.current)?26:r==="html"||r==="head"||r==="body"?27:5;else e:switch(r){case W:return r=fn(31,l,i,p),r.elementType=W,r.lanes=v,r;case A:return qa(l.children,p,v,i);case S:O=8,p|=24;break;case w:return r=fn(12,l,i,p|2),r.elementType=w,r.lanes=v,r;case _:return r=fn(13,l,i,p),r.elementType=_,r.lanes=v,r;case L:return r=fn(19,l,i,p),r.elementType=L,r.lanes=v,r;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case j:case k:O=10;break e;case M:O=9;break e;case P:O=11;break e;case Y:O=14;break e;case Q:O=16,c=null;break e}O=29,l=Error(a(130,r===null?"null":typeof r,"")),c=null}return i=fn(O,l,i,p),i.elementType=r,i.type=c,i.lanes=v,i}function qa(r,i,l,c){return r=fn(7,r,c,i),r.lanes=l,r}function bd(r,i,l){return r=fn(6,r,null,i),r.lanes=l,r}function xd(r,i,l){return i=fn(4,r.children!==null?r.children:[],r.key,i),i.lanes=l,i.stateNode={containerInfo:r.containerInfo,pendingChildren:null,implementation:r.implementation},i}var $i=[],Ui=0,Iu=null,qu=0,kn=[],Dn=0,Ha=null,br=1,xr="";function Ya(r,i){$i[Ui++]=qu,$i[Ui++]=Iu,Iu=r,qu=i}function _y(r,i,l){kn[Dn++]=br,kn[Dn++]=xr,kn[Dn++]=Ha,Ha=r;var c=br;r=xr;var p=32-pt(c)-1;c&=~(1<<p),l+=1;var v=32-pt(i)+p;if(30<v){var O=p-p%5;v=(c&(1<<O)-1).toString(32),c>>=O,p-=O,br=1<<32-pt(i)+p|l<<p|c,xr=v+r}else br=1<<v|l<<p|c,xr=r}function wd(r){r.return!==null&&(Ya(r,1),_y(r,1,0))}function Sd(r){for(;r===Iu;)Iu=$i[--Ui],$i[Ui]=null,qu=$i[--Ui],$i[Ui]=null;for(;r===Ha;)Ha=kn[--Dn],kn[Dn]=null,xr=kn[--Dn],kn[Dn]=null,br=kn[--Dn],kn[Dn]=null}var Vt=null,ut=null,Ie=!1,Ga=null,rr=!1,Ad=Error(a(519));function Ka(r){var i=Error(a(418,""));throw tl(Cn(i,r)),Ad}function zy(r){var i=r.stateNode,l=r.type,c=r.memoizedProps;switch(i[Ht]=r,i[Jt]=c,l){case"dialog":_e("cancel",i),_e("close",i);break;case"iframe":case"object":case"embed":_e("load",i);break;case"video":case"audio":for(l=0;l<Ol.length;l++)_e(Ol[l],i);break;case"source":_e("error",i);break;case"img":case"image":case"link":_e("error",i),_e("load",i);break;case"details":_e("toggle",i);break;case"input":_e("invalid",i),V0(i,c.value,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name,!0),Cu(i);break;case"select":_e("invalid",i);break;case"textarea":_e("invalid",i),Q0(i,c.value,c.defaultValue,c.children),Cu(i)}l=c.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||i.textContent===""+l||c.suppressHydrationWarning===!0||Qx(i.textContent,l)?(c.popover!=null&&(_e("beforetoggle",i),_e("toggle",i)),c.onScroll!=null&&_e("scroll",i),c.onScrollEnd!=null&&_e("scrollend",i),c.onClick!=null&&(i.onclick=Sc),i=!0):i=!1,i||Ka(r)}function Py(r){for(Vt=r.return;Vt;)switch(Vt.tag){case 5:case 13:rr=!1;return;case 27:case 3:rr=!0;return;default:Vt=Vt.return}}function Jo(r){if(r!==Vt)return!1;if(!Ie)return Py(r),Ie=!0,!1;var i=r.tag,l;if((l=i!==3&&i!==27)&&((l=i===5)&&(l=r.type,l=!(l!=="form"&&l!=="button")||Uh(r.type,r.memoizedProps)),l=!l),l&&ut&&Ka(r),Py(r),i===13){if(r=r.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(a(317));e:{for(r=r.nextSibling,i=0;r;){if(r.nodeType===8)if(l=r.data,l==="/$"){if(i===0){ut=Vn(r.nextSibling);break e}i--}else l!=="$"&&l!=="$!"&&l!=="$?"||i++;r=r.nextSibling}ut=null}}else i===27?(i=ut,ya(r.type)?(r=Hh,Hh=null,ut=r):ut=i):ut=Vt?Vn(r.stateNode.nextSibling):null;return!0}function el(){ut=Vt=null,Ie=!1}function Ny(){var r=Ga;return r!==null&&(rn===null?rn=r:rn.push.apply(rn,r),Ga=null),r}function tl(r){Ga===null?Ga=[r]:Ga.push(r)}var Ed=Re(null),Xa=null,wr=null;function ra(r,i,l){je(Ed,i._currentValue),i._currentValue=l}function Sr(r){r._currentValue=Ed.current,Oe(Ed)}function Od(r,i,l){for(;r!==null;){var c=r.alternate;if((r.childLanes&i)!==i?(r.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),r===l)break;r=r.return}}function Td(r,i,l,c){var p=r.child;for(p!==null&&(p.return=r);p!==null;){var v=p.dependencies;if(v!==null){var O=p.child;v=v.firstContext;e:for(;v!==null;){var C=v;v=p;for(var D=0;D<i.length;D++)if(C.context===i[D]){v.lanes|=l,C=v.alternate,C!==null&&(C.lanes|=l),Od(v.return,l,r),c||(O=null);break e}v=C.next}}else if(p.tag===18){if(O=p.return,O===null)throw Error(a(341));O.lanes|=l,v=O.alternate,v!==null&&(v.lanes|=l),Od(O,l,r),O=null}else O=p.child;if(O!==null)O.return=p;else for(O=p;O!==null;){if(O===r){O=null;break}if(p=O.sibling,p!==null){p.return=O.return,O=p;break}O=O.return}p=O}}function nl(r,i,l,c){r=null;for(var p=i,v=!1;p!==null;){if(!v){if((p.flags&524288)!==0)v=!0;else if((p.flags&262144)!==0)break}if(p.tag===10){var O=p.alternate;if(O===null)throw Error(a(387));if(O=O.memoizedProps,O!==null){var C=p.type;sn(p.pendingProps.value,O.value)||(r!==null?r.push(C):r=[C])}}else if(p===_t.current){if(O=p.alternate,O===null)throw Error(a(387));O.memoizedState.memoizedState!==p.memoizedState.memoizedState&&(r!==null?r.push(Dl):r=[Dl])}p=p.return}r!==null&&Td(i,r,l,c),i.flags|=262144}function Hu(r){for(r=r.firstContext;r!==null;){if(!sn(r.context._currentValue,r.memoizedValue))return!0;r=r.next}return!1}function Va(r){Xa=r,wr=null,r=r.dependencies,r!==null&&(r.firstContext=null)}function Yt(r){return Ry(Xa,r)}function Yu(r,i){return Xa===null&&Va(r),Ry(r,i)}function Ry(r,i){var l=i._currentValue;if(i={context:i,memoizedValue:l,next:null},wr===null){if(r===null)throw Error(a(308));wr=i,r.dependencies={lanes:0,firstContext:i},r.flags|=524288}else wr=wr.next=i;return l}var YM=typeof AbortController<"u"?AbortController:function(){var r=[],i=this.signal={aborted:!1,addEventListener:function(l,c){r.push(c)}};this.abort=function(){i.aborted=!0,r.forEach(function(l){return l()})}},GM=e.unstable_scheduleCallback,KM=e.unstable_NormalPriority,yt={$$typeof:k,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function jd(){return{controller:new YM,data:new Map,refCount:0}}function rl(r){r.refCount--,r.refCount===0&&GM(KM,function(){r.controller.abort()})}var al=null,Cd=0,Bi=0,Ii=null;function XM(r,i){if(al===null){var l=al=[];Cd=0,Bi=kh(),Ii={status:"pending",value:void 0,then:function(c){l.push(c)}}}return Cd++,i.then(Ly,Ly),i}function Ly(){if(--Cd===0&&al!==null){Ii!==null&&(Ii.status="fulfilled");var r=al;al=null,Bi=0,Ii=null;for(var i=0;i<r.length;i++)(0,r[i])()}}function VM(r,i){var l=[],c={status:"pending",value:null,reason:null,then:function(p){l.push(p)}};return r.then(function(){c.status="fulfilled",c.value=i;for(var p=0;p<l.length;p++)(0,l[p])(i)},function(p){for(c.status="rejected",c.reason=p,p=0;p<l.length;p++)(0,l[p])(void 0)}),c}var $y=$.S;$.S=function(r,i){typeof i=="object"&&i!==null&&typeof i.then=="function"&&XM(r,i),$y!==null&&$y(r,i)};var Za=Re(null);function Md(){var r=Za.current;return r!==null?r:et.pooledCache}function Gu(r,i){i===null?je(Za,Za.current):je(Za,i.pool)}function Uy(){var r=Md();return r===null?null:{parent:yt._currentValue,pool:r}}var il=Error(a(460)),By=Error(a(474)),Ku=Error(a(542)),kd={then:function(){}};function Iy(r){return r=r.status,r==="fulfilled"||r==="rejected"}function Xu(){}function qy(r,i,l){switch(l=r[l],l===void 0?r.push(i):l!==i&&(i.then(Xu,Xu),i=l),i.status){case"fulfilled":return i.value;case"rejected":throw r=i.reason,Yy(r),r;default:if(typeof i.status=="string")i.then(Xu,Xu);else{if(r=et,r!==null&&100<r.shellSuspendCounter)throw Error(a(482));r=i,r.status="pending",r.then(function(c){if(i.status==="pending"){var p=i;p.status="fulfilled",p.value=c}},function(c){if(i.status==="pending"){var p=i;p.status="rejected",p.reason=c}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw r=i.reason,Yy(r),r}throw ol=i,il}}var ol=null;function Hy(){if(ol===null)throw Error(a(459));var r=ol;return ol=null,r}function Yy(r){if(r===il||r===Ku)throw Error(a(483))}var aa=!1;function Dd(r){r.updateQueue={baseState:r.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _d(r,i){r=r.updateQueue,i.updateQueue===r&&(i.updateQueue={baseState:r.baseState,firstBaseUpdate:r.firstBaseUpdate,lastBaseUpdate:r.lastBaseUpdate,shared:r.shared,callbacks:null})}function ia(r){return{lane:r,tag:0,payload:null,callback:null,next:null}}function oa(r,i,l){var c=r.updateQueue;if(c===null)return null;if(c=c.shared,(Ge&2)!==0){var p=c.pending;return p===null?i.next=i:(i.next=p.next,p.next=i),c.pending=i,i=Uu(r),ky(r,null,l),i}return $u(r,c,i,l),Uu(r)}function ll(r,i,l){if(i=i.updateQueue,i!==null&&(i=i.shared,(l&4194048)!==0)){var c=i.lanes;c&=r.pendingLanes,l|=c,i.lanes=l,L0(r,l)}}function zd(r,i){var l=r.updateQueue,c=r.alternate;if(c!==null&&(c=c.updateQueue,l===c)){var p=null,v=null;if(l=l.firstBaseUpdate,l!==null){do{var O={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};v===null?p=v=O:v=v.next=O,l=l.next}while(l!==null);v===null?p=v=i:v=v.next=i}else p=v=i;l={baseState:c.baseState,firstBaseUpdate:p,lastBaseUpdate:v,shared:c.shared,callbacks:c.callbacks},r.updateQueue=l;return}r=l.lastBaseUpdate,r===null?l.firstBaseUpdate=i:r.next=i,l.lastBaseUpdate=i}var Pd=!1;function ul(){if(Pd){var r=Ii;if(r!==null)throw r}}function cl(r,i,l,c){Pd=!1;var p=r.updateQueue;aa=!1;var v=p.firstBaseUpdate,O=p.lastBaseUpdate,C=p.shared.pending;if(C!==null){p.shared.pending=null;var D=C,B=D.next;D.next=null,O===null?v=B:O.next=B,O=D;var Z=r.alternate;Z!==null&&(Z=Z.updateQueue,C=Z.lastBaseUpdate,C!==O&&(C===null?Z.firstBaseUpdate=B:C.next=B,Z.lastBaseUpdate=D))}if(v!==null){var ee=p.baseState;O=0,Z=B=D=null,C=v;do{var I=C.lane&-536870913,H=I!==C.lane;if(H?(Ne&I)===I:(c&I)===I){I!==0&&I===Bi&&(Pd=!0),Z!==null&&(Z=Z.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});e:{var Ae=r,be=C;I=i;var Qe=l;switch(be.tag){case 1:if(Ae=be.payload,typeof Ae=="function"){ee=Ae.call(Qe,ee,I);break e}ee=Ae;break e;case 3:Ae.flags=Ae.flags&-65537|128;case 0:if(Ae=be.payload,I=typeof Ae=="function"?Ae.call(Qe,ee,I):Ae,I==null)break e;ee=m({},ee,I);break e;case 2:aa=!0}}I=C.callback,I!==null&&(r.flags|=64,H&&(r.flags|=8192),H=p.callbacks,H===null?p.callbacks=[I]:H.push(I))}else H={lane:I,tag:C.tag,payload:C.payload,callback:C.callback,next:null},Z===null?(B=Z=H,D=ee):Z=Z.next=H,O|=I;if(C=C.next,C===null){if(C=p.shared.pending,C===null)break;H=C,C=H.next,H.next=null,p.lastBaseUpdate=H,p.shared.pending=null}}while(!0);Z===null&&(D=ee),p.baseState=D,p.firstBaseUpdate=B,p.lastBaseUpdate=Z,v===null&&(p.shared.lanes=0),pa|=O,r.lanes=O,r.memoizedState=ee}}function Gy(r,i){if(typeof r!="function")throw Error(a(191,r));r.call(i)}function Ky(r,i){var l=r.callbacks;if(l!==null)for(r.callbacks=null,r=0;r<l.length;r++)Gy(l[r],i)}var qi=Re(null),Vu=Re(0);function Xy(r,i){r=Mr,je(Vu,r),je(qi,i),Mr=r|i.baseLanes}function Nd(){je(Vu,Mr),je(qi,qi.current)}function Rd(){Mr=Vu.current,Oe(qi),Oe(Vu)}var la=0,Me=null,Ve=null,mt=null,Zu=!1,Hi=!1,Qa=!1,Qu=0,sl=0,Yi=null,ZM=0;function ft(){throw Error(a(321))}function Ld(r,i){if(i===null)return!1;for(var l=0;l<i.length&&l<r.length;l++)if(!sn(r[l],i[l]))return!1;return!0}function $d(r,i,l,c,p,v){return la=v,Me=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,$.H=r===null||r.memoizedState===null?kb:Db,Qa=!1,v=l(c,p),Qa=!1,Hi&&(v=Zy(i,l,c,p)),Vy(r),v}function Vy(r){$.H=nc;var i=Ve!==null&&Ve.next!==null;if(la=0,mt=Ve=Me=null,Zu=!1,sl=0,Yi=null,i)throw Error(a(300));r===null||Tt||(r=r.dependencies,r!==null&&Hu(r)&&(Tt=!0))}function Zy(r,i,l,c){Me=r;var p=0;do{if(Hi&&(Yi=null),sl=0,Hi=!1,25<=p)throw Error(a(301));if(p+=1,mt=Ve=null,r.updateQueue!=null){var v=r.updateQueue;v.lastEffect=null,v.events=null,v.stores=null,v.memoCache!=null&&(v.memoCache.index=0)}$.H=n6,v=i(l,c)}while(Hi);return v}function QM(){var r=$.H,i=r.useState()[0];return i=typeof i.then=="function"?fl(i):i,r=r.useState()[0],(Ve!==null?Ve.memoizedState:null)!==r&&(Me.flags|=1024),i}function Ud(){var r=Qu!==0;return Qu=0,r}function Bd(r,i,l){i.updateQueue=r.updateQueue,i.flags&=-2053,r.lanes&=~l}function Id(r){if(Zu){for(r=r.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}Zu=!1}la=0,mt=Ve=Me=null,Hi=!1,sl=Qu=0,Yi=null}function tn(){var r={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mt===null?Me.memoizedState=mt=r:mt=mt.next=r,mt}function gt(){if(Ve===null){var r=Me.alternate;r=r!==null?r.memoizedState:null}else r=Ve.next;var i=mt===null?Me.memoizedState:mt.next;if(i!==null)mt=i,Ve=r;else{if(r===null)throw Me.alternate===null?Error(a(467)):Error(a(310));Ve=r,r={memoizedState:Ve.memoizedState,baseState:Ve.baseState,baseQueue:Ve.baseQueue,queue:Ve.queue,next:null},mt===null?Me.memoizedState=mt=r:mt=mt.next=r}return mt}function qd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fl(r){var i=sl;return sl+=1,Yi===null&&(Yi=[]),r=qy(Yi,r,i),i=Me,(mt===null?i.memoizedState:mt.next)===null&&(i=i.alternate,$.H=i===null||i.memoizedState===null?kb:Db),r}function Fu(r){if(r!==null&&typeof r=="object"){if(typeof r.then=="function")return fl(r);if(r.$$typeof===k)return Yt(r)}throw Error(a(438,String(r)))}function Hd(r){var i=null,l=Me.updateQueue;if(l!==null&&(i=l.memoCache),i==null){var c=Me.alternate;c!==null&&(c=c.updateQueue,c!==null&&(c=c.memoCache,c!=null&&(i={data:c.data.map(function(p){return p.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),l===null&&(l=qd(),Me.updateQueue=l),l.memoCache=i,l=i.data[i.index],l===void 0)for(l=i.data[i.index]=Array(r),c=0;c<r;c++)l[c]=le;return i.index++,l}function Ar(r,i){return typeof i=="function"?i(r):i}function Wu(r){var i=gt();return Yd(i,Ve,r)}function Yd(r,i,l){var c=r.queue;if(c===null)throw Error(a(311));c.lastRenderedReducer=l;var p=r.baseQueue,v=c.pending;if(v!==null){if(p!==null){var O=p.next;p.next=v.next,v.next=O}i.baseQueue=p=v,c.pending=null}if(v=r.baseState,p===null)r.memoizedState=v;else{i=p.next;var C=O=null,D=null,B=i,Z=!1;do{var ee=B.lane&-536870913;if(ee!==B.lane?(Ne&ee)===ee:(la&ee)===ee){var I=B.revertLane;if(I===0)D!==null&&(D=D.next={lane:0,revertLane:0,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),ee===Bi&&(Z=!0);else if((la&I)===I){B=B.next,I===Bi&&(Z=!0);continue}else ee={lane:0,revertLane:B.revertLane,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null},D===null?(C=D=ee,O=v):D=D.next=ee,Me.lanes|=I,pa|=I;ee=B.action,Qa&&l(v,ee),v=B.hasEagerState?B.eagerState:l(v,ee)}else I={lane:ee,revertLane:B.revertLane,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null},D===null?(C=D=I,O=v):D=D.next=I,Me.lanes|=ee,pa|=ee;B=B.next}while(B!==null&&B!==i);if(D===null?O=v:D.next=C,!sn(v,r.memoizedState)&&(Tt=!0,Z&&(l=Ii,l!==null)))throw l;r.memoizedState=v,r.baseState=O,r.baseQueue=D,c.lastRenderedState=v}return p===null&&(c.lanes=0),[r.memoizedState,c.dispatch]}function Gd(r){var i=gt(),l=i.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=r;var c=l.dispatch,p=l.pending,v=i.memoizedState;if(p!==null){l.pending=null;var O=p=p.next;do v=r(v,O.action),O=O.next;while(O!==p);sn(v,i.memoizedState)||(Tt=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),l.lastRenderedState=v}return[v,c]}function Qy(r,i,l){var c=Me,p=gt(),v=Ie;if(v){if(l===void 0)throw Error(a(407));l=l()}else l=i();var O=!sn((Ve||p).memoizedState,l);O&&(p.memoizedState=l,Tt=!0),p=p.queue;var C=Jy.bind(null,c,p,r);if(dl(2048,8,C,[r]),p.getSnapshot!==i||O||mt!==null&&mt.memoizedState.tag&1){if(c.flags|=2048,Gi(9,Ju(),Wy.bind(null,c,p,l,i),null),et===null)throw Error(a(349));v||(la&124)!==0||Fy(c,i,l)}return l}function Fy(r,i,l){r.flags|=16384,r={getSnapshot:i,value:l},i=Me.updateQueue,i===null?(i=qd(),Me.updateQueue=i,i.stores=[r]):(l=i.stores,l===null?i.stores=[r]:l.push(r))}function Wy(r,i,l,c){i.value=l,i.getSnapshot=c,eb(i)&&tb(r)}function Jy(r,i,l){return l(function(){eb(i)&&tb(r)})}function eb(r){var i=r.getSnapshot;r=r.value;try{var l=i();return!sn(r,l)}catch{return!0}}function tb(r){var i=Ri(r,2);i!==null&&gn(i,r,2)}function Kd(r){var i=tn();if(typeof r=="function"){var l=r;if(r=l(),Qa){zt(!0);try{l()}finally{zt(!1)}}}return i.memoizedState=i.baseState=r,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ar,lastRenderedState:r},i}function nb(r,i,l,c){return r.baseState=l,Yd(r,Ve,typeof c=="function"?c:Ar)}function FM(r,i,l,c,p){if(tc(r))throw Error(a(485));if(r=i.action,r!==null){var v={payload:p,action:r,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(O){v.listeners.push(O)}};$.T!==null?l(!0):v.isTransition=!1,c(v),l=i.pending,l===null?(v.next=i.pending=v,rb(i,v)):(v.next=l.next,i.pending=l.next=v)}}function rb(r,i){var l=i.action,c=i.payload,p=r.state;if(i.isTransition){var v=$.T,O={};$.T=O;try{var C=l(p,c),D=$.S;D!==null&&D(O,C),ab(r,i,C)}catch(B){Xd(r,i,B)}finally{$.T=v}}else try{v=l(p,c),ab(r,i,v)}catch(B){Xd(r,i,B)}}function ab(r,i,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(c){ib(r,i,c)},function(c){return Xd(r,i,c)}):ib(r,i,l)}function ib(r,i,l){i.status="fulfilled",i.value=l,ob(i),r.state=l,i=r.pending,i!==null&&(l=i.next,l===i?r.pending=null:(l=l.next,i.next=l,rb(r,l)))}function Xd(r,i,l){var c=r.pending;if(r.pending=null,c!==null){c=c.next;do i.status="rejected",i.reason=l,ob(i),i=i.next;while(i!==c)}r.action=null}function ob(r){r=r.listeners;for(var i=0;i<r.length;i++)(0,r[i])()}function lb(r,i){return i}function ub(r,i){if(Ie){var l=et.formState;if(l!==null){e:{var c=Me;if(Ie){if(ut){t:{for(var p=ut,v=rr;p.nodeType!==8;){if(!v){p=null;break t}if(p=Vn(p.nextSibling),p===null){p=null;break t}}v=p.data,p=v==="F!"||v==="F"?p:null}if(p){ut=Vn(p.nextSibling),c=p.data==="F!";break e}}Ka(c)}c=!1}c&&(i=l[0])}}return l=tn(),l.memoizedState=l.baseState=i,c={pending:null,lanes:0,dispatch:null,lastRenderedReducer:lb,lastRenderedState:i},l.queue=c,l=jb.bind(null,Me,c),c.dispatch=l,c=Kd(!1),v=Wd.bind(null,Me,!1,c.queue),c=tn(),p={state:i,dispatch:null,action:r,pending:null},c.queue=p,l=FM.bind(null,Me,p,v,l),p.dispatch=l,c.memoizedState=r,[i,l,!1]}function cb(r){var i=gt();return sb(i,Ve,r)}function sb(r,i,l){if(i=Yd(r,i,lb)[0],r=Wu(Ar)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var c=fl(i)}catch(O){throw O===il?Ku:O}else c=i;i=gt();var p=i.queue,v=p.dispatch;return l!==i.memoizedState&&(Me.flags|=2048,Gi(9,Ju(),WM.bind(null,p,l),null)),[c,v,r]}function WM(r,i){r.action=i}function fb(r){var i=gt(),l=Ve;if(l!==null)return sb(i,l,r);gt(),i=i.memoizedState,l=gt();var c=l.queue.dispatch;return l.memoizedState=r,[i,c,!1]}function Gi(r,i,l,c){return r={tag:r,create:l,deps:c,inst:i,next:null},i=Me.updateQueue,i===null&&(i=qd(),Me.updateQueue=i),l=i.lastEffect,l===null?i.lastEffect=r.next=r:(c=l.next,l.next=r,r.next=c,i.lastEffect=r),r}function Ju(){return{destroy:void 0,resource:void 0}}function db(){return gt().memoizedState}function ec(r,i,l,c){var p=tn();c=c===void 0?null:c,Me.flags|=r,p.memoizedState=Gi(1|i,Ju(),l,c)}function dl(r,i,l,c){var p=gt();c=c===void 0?null:c;var v=p.memoizedState.inst;Ve!==null&&c!==null&&Ld(c,Ve.memoizedState.deps)?p.memoizedState=Gi(i,v,l,c):(Me.flags|=r,p.memoizedState=Gi(1|i,v,l,c))}function hb(r,i){ec(8390656,8,r,i)}function pb(r,i){dl(2048,8,r,i)}function mb(r,i){return dl(4,2,r,i)}function gb(r,i){return dl(4,4,r,i)}function vb(r,i){if(typeof i=="function"){r=r();var l=i(r);return function(){typeof l=="function"?l():i(null)}}if(i!=null)return r=r(),i.current=r,function(){i.current=null}}function yb(r,i,l){l=l!=null?l.concat([r]):null,dl(4,4,vb.bind(null,i,r),l)}function Vd(){}function bb(r,i){var l=gt();i=i===void 0?null:i;var c=l.memoizedState;return i!==null&&Ld(i,c[1])?c[0]:(l.memoizedState=[r,i],r)}function xb(r,i){var l=gt();i=i===void 0?null:i;var c=l.memoizedState;if(i!==null&&Ld(i,c[1]))return c[0];if(c=r(),Qa){zt(!0);try{r()}finally{zt(!1)}}return l.memoizedState=[c,i],c}function Zd(r,i,l){return l===void 0||(la&1073741824)!==0?r.memoizedState=i:(r.memoizedState=l,r=Ax(),Me.lanes|=r,pa|=r,l)}function wb(r,i,l,c){return sn(l,i)?l:qi.current!==null?(r=Zd(r,l,c),sn(r,i)||(Tt=!0),r):(la&42)===0?(Tt=!0,r.memoizedState=l):(r=Ax(),Me.lanes|=r,pa|=r,i)}function Sb(r,i,l,c,p){var v=X.p;X.p=v!==0&&8>v?v:8;var O=$.T,C={};$.T=C,Wd(r,!1,i,l);try{var D=p(),B=$.S;if(B!==null&&B(C,D),D!==null&&typeof D=="object"&&typeof D.then=="function"){var Z=VM(D,c);hl(r,i,Z,mn(r))}else hl(r,i,c,mn(r))}catch(ee){hl(r,i,{then:function(){},status:"rejected",reason:ee},mn())}finally{X.p=v,$.T=O}}function JM(){}function Qd(r,i,l,c){if(r.tag!==5)throw Error(a(476));var p=Ab(r).queue;Sb(r,p,i,oe,l===null?JM:function(){return Eb(r),l(c)})}function Ab(r){var i=r.memoizedState;if(i!==null)return i;i={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ar,lastRenderedState:oe},next:null};var l={};return i.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ar,lastRenderedState:l},next:null},r.memoizedState=i,r=r.alternate,r!==null&&(r.memoizedState=i),i}function Eb(r){var i=Ab(r).next.queue;hl(r,i,{},mn())}function Fd(){return Yt(Dl)}function Ob(){return gt().memoizedState}function Tb(){return gt().memoizedState}function e6(r){for(var i=r.return;i!==null;){switch(i.tag){case 24:case 3:var l=mn();r=ia(l);var c=oa(i,r,l);c!==null&&(gn(c,i,l),ll(c,i,l)),i={cache:jd()},r.payload=i;return}i=i.return}}function t6(r,i,l){var c=mn();l={lane:c,revertLane:0,action:l,hasEagerState:!1,eagerState:null,next:null},tc(r)?Cb(i,l):(l=vd(r,i,l,c),l!==null&&(gn(l,r,c),Mb(l,i,c)))}function jb(r,i,l){var c=mn();hl(r,i,l,c)}function hl(r,i,l,c){var p={lane:c,revertLane:0,action:l,hasEagerState:!1,eagerState:null,next:null};if(tc(r))Cb(i,p);else{var v=r.alternate;if(r.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var O=i.lastRenderedState,C=v(O,l);if(p.hasEagerState=!0,p.eagerState=C,sn(C,O))return $u(r,i,p,0),et===null&&Lu(),!1}catch{}finally{}if(l=vd(r,i,p,c),l!==null)return gn(l,r,c),Mb(l,i,c),!0}return!1}function Wd(r,i,l,c){if(c={lane:2,revertLane:kh(),action:c,hasEagerState:!1,eagerState:null,next:null},tc(r)){if(i)throw Error(a(479))}else i=vd(r,l,c,2),i!==null&&gn(i,r,2)}function tc(r){var i=r.alternate;return r===Me||i!==null&&i===Me}function Cb(r,i){Hi=Zu=!0;var l=r.pending;l===null?i.next=i:(i.next=l.next,l.next=i),r.pending=i}function Mb(r,i,l){if((l&4194048)!==0){var c=i.lanes;c&=r.pendingLanes,l|=c,i.lanes=l,L0(r,l)}}var nc={readContext:Yt,use:Fu,useCallback:ft,useContext:ft,useEffect:ft,useImperativeHandle:ft,useLayoutEffect:ft,useInsertionEffect:ft,useMemo:ft,useReducer:ft,useRef:ft,useState:ft,useDebugValue:ft,useDeferredValue:ft,useTransition:ft,useSyncExternalStore:ft,useId:ft,useHostTransitionStatus:ft,useFormState:ft,useActionState:ft,useOptimistic:ft,useMemoCache:ft,useCacheRefresh:ft},kb={readContext:Yt,use:Fu,useCallback:function(r,i){return tn().memoizedState=[r,i===void 0?null:i],r},useContext:Yt,useEffect:hb,useImperativeHandle:function(r,i,l){l=l!=null?l.concat([r]):null,ec(4194308,4,vb.bind(null,i,r),l)},useLayoutEffect:function(r,i){return ec(4194308,4,r,i)},useInsertionEffect:function(r,i){ec(4,2,r,i)},useMemo:function(r,i){var l=tn();i=i===void 0?null:i;var c=r();if(Qa){zt(!0);try{r()}finally{zt(!1)}}return l.memoizedState=[c,i],c},useReducer:function(r,i,l){var c=tn();if(l!==void 0){var p=l(i);if(Qa){zt(!0);try{l(i)}finally{zt(!1)}}}else p=i;return c.memoizedState=c.baseState=p,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:r,lastRenderedState:p},c.queue=r,r=r.dispatch=t6.bind(null,Me,r),[c.memoizedState,r]},useRef:function(r){var i=tn();return r={current:r},i.memoizedState=r},useState:function(r){r=Kd(r);var i=r.queue,l=jb.bind(null,Me,i);return i.dispatch=l,[r.memoizedState,l]},useDebugValue:Vd,useDeferredValue:function(r,i){var l=tn();return Zd(l,r,i)},useTransition:function(){var r=Kd(!1);return r=Sb.bind(null,Me,r.queue,!0,!1),tn().memoizedState=r,[!1,r]},useSyncExternalStore:function(r,i,l){var c=Me,p=tn();if(Ie){if(l===void 0)throw Error(a(407));l=l()}else{if(l=i(),et===null)throw Error(a(349));(Ne&124)!==0||Fy(c,i,l)}p.memoizedState=l;var v={value:l,getSnapshot:i};return p.queue=v,hb(Jy.bind(null,c,v,r),[r]),c.flags|=2048,Gi(9,Ju(),Wy.bind(null,c,v,l,i),null),l},useId:function(){var r=tn(),i=et.identifierPrefix;if(Ie){var l=xr,c=br;l=(c&~(1<<32-pt(c)-1)).toString(32)+l,i="«"+i+"R"+l,l=Qu++,0<l&&(i+="H"+l.toString(32)),i+="»"}else l=ZM++,i="«"+i+"r"+l.toString(32)+"»";return r.memoizedState=i},useHostTransitionStatus:Fd,useFormState:ub,useActionState:ub,useOptimistic:function(r){var i=tn();i.memoizedState=i.baseState=r;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=l,i=Wd.bind(null,Me,!0,l),l.dispatch=i,[r,i]},useMemoCache:Hd,useCacheRefresh:function(){return tn().memoizedState=e6.bind(null,Me)}},Db={readContext:Yt,use:Fu,useCallback:bb,useContext:Yt,useEffect:pb,useImperativeHandle:yb,useInsertionEffect:mb,useLayoutEffect:gb,useMemo:xb,useReducer:Wu,useRef:db,useState:function(){return Wu(Ar)},useDebugValue:Vd,useDeferredValue:function(r,i){var l=gt();return wb(l,Ve.memoizedState,r,i)},useTransition:function(){var r=Wu(Ar)[0],i=gt().memoizedState;return[typeof r=="boolean"?r:fl(r),i]},useSyncExternalStore:Qy,useId:Ob,useHostTransitionStatus:Fd,useFormState:cb,useActionState:cb,useOptimistic:function(r,i){var l=gt();return nb(l,Ve,r,i)},useMemoCache:Hd,useCacheRefresh:Tb},n6={readContext:Yt,use:Fu,useCallback:bb,useContext:Yt,useEffect:pb,useImperativeHandle:yb,useInsertionEffect:mb,useLayoutEffect:gb,useMemo:xb,useReducer:Gd,useRef:db,useState:function(){return Gd(Ar)},useDebugValue:Vd,useDeferredValue:function(r,i){var l=gt();return Ve===null?Zd(l,r,i):wb(l,Ve.memoizedState,r,i)},useTransition:function(){var r=Gd(Ar)[0],i=gt().memoizedState;return[typeof r=="boolean"?r:fl(r),i]},useSyncExternalStore:Qy,useId:Ob,useHostTransitionStatus:Fd,useFormState:fb,useActionState:fb,useOptimistic:function(r,i){var l=gt();return Ve!==null?nb(l,Ve,r,i):(l.baseState=r,[r,l.queue.dispatch])},useMemoCache:Hd,useCacheRefresh:Tb},Ki=null,pl=0;function rc(r){var i=pl;return pl+=1,Ki===null&&(Ki=[]),qy(Ki,r,i)}function ml(r,i){i=i.props.ref,r.ref=i!==void 0?i:null}function ac(r,i){throw i.$$typeof===g?Error(a(525)):(r=Object.prototype.toString.call(i),Error(a(31,r==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":r)))}function _b(r){var i=r._init;return i(r._payload)}function zb(r){function i(R,z){if(r){var U=R.deletions;U===null?(R.deletions=[z],R.flags|=16):U.push(z)}}function l(R,z){if(!r)return null;for(;z!==null;)i(R,z),z=z.sibling;return null}function c(R){for(var z=new Map;R!==null;)R.key!==null?z.set(R.key,R):z.set(R.index,R),R=R.sibling;return z}function p(R,z){return R=yr(R,z),R.index=0,R.sibling=null,R}function v(R,z,U){return R.index=U,r?(U=R.alternate,U!==null?(U=U.index,U<z?(R.flags|=67108866,z):U):(R.flags|=67108866,z)):(R.flags|=1048576,z)}function O(R){return r&&R.alternate===null&&(R.flags|=67108866),R}function C(R,z,U,F){return z===null||z.tag!==6?(z=bd(U,R.mode,F),z.return=R,z):(z=p(z,U),z.return=R,z)}function D(R,z,U,F){var se=U.type;return se===A?Z(R,z,U.props.children,F,U.key):z!==null&&(z.elementType===se||typeof se=="object"&&se!==null&&se.$$typeof===Q&&_b(se)===z.type)?(z=p(z,U.props),ml(z,U),z.return=R,z):(z=Bu(U.type,U.key,U.props,null,R.mode,F),ml(z,U),z.return=R,z)}function B(R,z,U,F){return z===null||z.tag!==4||z.stateNode.containerInfo!==U.containerInfo||z.stateNode.implementation!==U.implementation?(z=xd(U,R.mode,F),z.return=R,z):(z=p(z,U.children||[]),z.return=R,z)}function Z(R,z,U,F,se){return z===null||z.tag!==7?(z=qa(U,R.mode,F,se),z.return=R,z):(z=p(z,U),z.return=R,z)}function ee(R,z,U){if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return z=bd(""+z,R.mode,U),z.return=R,z;if(typeof z=="object"&&z!==null){switch(z.$$typeof){case y:return U=Bu(z.type,z.key,z.props,null,R.mode,U),ml(U,z),U.return=R,U;case b:return z=xd(z,R.mode,U),z.return=R,z;case Q:var F=z._init;return z=F(z._payload),ee(R,z,U)}if(ye(z)||ae(z))return z=qa(z,R.mode,U,null),z.return=R,z;if(typeof z.then=="function")return ee(R,rc(z),U);if(z.$$typeof===k)return ee(R,Yu(R,z),U);ac(R,z)}return null}function I(R,z,U,F){var se=z!==null?z.key:null;if(typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint")return se!==null?null:C(R,z,""+U,F);if(typeof U=="object"&&U!==null){switch(U.$$typeof){case y:return U.key===se?D(R,z,U,F):null;case b:return U.key===se?B(R,z,U,F):null;case Q:return se=U._init,U=se(U._payload),I(R,z,U,F)}if(ye(U)||ae(U))return se!==null?null:Z(R,z,U,F,null);if(typeof U.then=="function")return I(R,z,rc(U),F);if(U.$$typeof===k)return I(R,z,Yu(R,U),F);ac(R,U)}return null}function H(R,z,U,F,se){if(typeof F=="string"&&F!==""||typeof F=="number"||typeof F=="bigint")return R=R.get(U)||null,C(z,R,""+F,se);if(typeof F=="object"&&F!==null){switch(F.$$typeof){case y:return R=R.get(F.key===null?U:F.key)||null,D(z,R,F,se);case b:return R=R.get(F.key===null?U:F.key)||null,B(z,R,F,se);case Q:var ke=F._init;return F=ke(F._payload),H(R,z,U,F,se)}if(ye(F)||ae(F))return R=R.get(U)||null,Z(z,R,F,se,null);if(typeof F.then=="function")return H(R,z,U,rc(F),se);if(F.$$typeof===k)return H(R,z,U,Yu(z,F),se);ac(z,F)}return null}function Ae(R,z,U,F){for(var se=null,ke=null,pe=z,xe=z=0,Ct=null;pe!==null&&xe<U.length;xe++){pe.index>xe?(Ct=pe,pe=null):Ct=pe.sibling;var $e=I(R,pe,U[xe],F);if($e===null){pe===null&&(pe=Ct);break}r&&pe&&$e.alternate===null&&i(R,pe),z=v($e,z,xe),ke===null?se=$e:ke.sibling=$e,ke=$e,pe=Ct}if(xe===U.length)return l(R,pe),Ie&&Ya(R,xe),se;if(pe===null){for(;xe<U.length;xe++)pe=ee(R,U[xe],F),pe!==null&&(z=v(pe,z,xe),ke===null?se=pe:ke.sibling=pe,ke=pe);return Ie&&Ya(R,xe),se}for(pe=c(pe);xe<U.length;xe++)Ct=H(pe,R,xe,U[xe],F),Ct!==null&&(r&&Ct.alternate!==null&&pe.delete(Ct.key===null?xe:Ct.key),z=v(Ct,z,xe),ke===null?se=Ct:ke.sibling=Ct,ke=Ct);return r&&pe.forEach(function(Aa){return i(R,Aa)}),Ie&&Ya(R,xe),se}function be(R,z,U,F){if(U==null)throw Error(a(151));for(var se=null,ke=null,pe=z,xe=z=0,Ct=null,$e=U.next();pe!==null&&!$e.done;xe++,$e=U.next()){pe.index>xe?(Ct=pe,pe=null):Ct=pe.sibling;var Aa=I(R,pe,$e.value,F);if(Aa===null){pe===null&&(pe=Ct);break}r&&pe&&Aa.alternate===null&&i(R,pe),z=v(Aa,z,xe),ke===null?se=Aa:ke.sibling=Aa,ke=Aa,pe=Ct}if($e.done)return l(R,pe),Ie&&Ya(R,xe),se;if(pe===null){for(;!$e.done;xe++,$e=U.next())$e=ee(R,$e.value,F),$e!==null&&(z=v($e,z,xe),ke===null?se=$e:ke.sibling=$e,ke=$e);return Ie&&Ya(R,xe),se}for(pe=c(pe);!$e.done;xe++,$e=U.next())$e=H(pe,R,xe,$e.value,F),$e!==null&&(r&&$e.alternate!==null&&pe.delete($e.key===null?xe:$e.key),z=v($e,z,xe),ke===null?se=$e:ke.sibling=$e,ke=$e);return r&&pe.forEach(function(rk){return i(R,rk)}),Ie&&Ya(R,xe),se}function Qe(R,z,U,F){if(typeof U=="object"&&U!==null&&U.type===A&&U.key===null&&(U=U.props.children),typeof U=="object"&&U!==null){switch(U.$$typeof){case y:e:{for(var se=U.key;z!==null;){if(z.key===se){if(se=U.type,se===A){if(z.tag===7){l(R,z.sibling),F=p(z,U.props.children),F.return=R,R=F;break e}}else if(z.elementType===se||typeof se=="object"&&se!==null&&se.$$typeof===Q&&_b(se)===z.type){l(R,z.sibling),F=p(z,U.props),ml(F,U),F.return=R,R=F;break e}l(R,z);break}else i(R,z);z=z.sibling}U.type===A?(F=qa(U.props.children,R.mode,F,U.key),F.return=R,R=F):(F=Bu(U.type,U.key,U.props,null,R.mode,F),ml(F,U),F.return=R,R=F)}return O(R);case b:e:{for(se=U.key;z!==null;){if(z.key===se)if(z.tag===4&&z.stateNode.containerInfo===U.containerInfo&&z.stateNode.implementation===U.implementation){l(R,z.sibling),F=p(z,U.children||[]),F.return=R,R=F;break e}else{l(R,z);break}else i(R,z);z=z.sibling}F=xd(U,R.mode,F),F.return=R,R=F}return O(R);case Q:return se=U._init,U=se(U._payload),Qe(R,z,U,F)}if(ye(U))return Ae(R,z,U,F);if(ae(U)){if(se=ae(U),typeof se!="function")throw Error(a(150));return U=se.call(U),be(R,z,U,F)}if(typeof U.then=="function")return Qe(R,z,rc(U),F);if(U.$$typeof===k)return Qe(R,z,Yu(R,U),F);ac(R,U)}return typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint"?(U=""+U,z!==null&&z.tag===6?(l(R,z.sibling),F=p(z,U),F.return=R,R=F):(l(R,z),F=bd(U,R.mode,F),F.return=R,R=F),O(R)):l(R,z)}return function(R,z,U,F){try{pl=0;var se=Qe(R,z,U,F);return Ki=null,se}catch(pe){if(pe===il||pe===Ku)throw pe;var ke=fn(29,pe,null,R.mode);return ke.lanes=F,ke.return=R,ke}finally{}}}var Xi=zb(!0),Pb=zb(!1),_n=Re(null),ar=null;function ua(r){var i=r.alternate;je(bt,bt.current&1),je(_n,r),ar===null&&(i===null||qi.current!==null||i.memoizedState!==null)&&(ar=r)}function Nb(r){if(r.tag===22){if(je(bt,bt.current),je(_n,r),ar===null){var i=r.alternate;i!==null&&i.memoizedState!==null&&(ar=r)}}else ca()}function ca(){je(bt,bt.current),je(_n,_n.current)}function Er(r){Oe(_n),ar===r&&(ar=null),Oe(bt)}var bt=Re(0);function ic(r){for(var i=r;i!==null;){if(i.tag===13){var l=i.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||qh(l)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break;for(;i.sibling===null;){if(i.return===null||i.return===r)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function Jd(r,i,l,c){i=r.memoizedState,l=l(c,i),l=l==null?i:m({},i,l),r.memoizedState=l,r.lanes===0&&(r.updateQueue.baseState=l)}var eh={enqueueSetState:function(r,i,l){r=r._reactInternals;var c=mn(),p=ia(c);p.payload=i,l!=null&&(p.callback=l),i=oa(r,p,c),i!==null&&(gn(i,r,c),ll(i,r,c))},enqueueReplaceState:function(r,i,l){r=r._reactInternals;var c=mn(),p=ia(c);p.tag=1,p.payload=i,l!=null&&(p.callback=l),i=oa(r,p,c),i!==null&&(gn(i,r,c),ll(i,r,c))},enqueueForceUpdate:function(r,i){r=r._reactInternals;var l=mn(),c=ia(l);c.tag=2,i!=null&&(c.callback=i),i=oa(r,c,l),i!==null&&(gn(i,r,l),ll(i,r,l))}};function Rb(r,i,l,c,p,v,O){return r=r.stateNode,typeof r.shouldComponentUpdate=="function"?r.shouldComponentUpdate(c,v,O):i.prototype&&i.prototype.isPureReactComponent?!Fo(l,c)||!Fo(p,v):!0}function Lb(r,i,l,c){r=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(l,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(l,c),i.state!==r&&eh.enqueueReplaceState(i,i.state,null)}function Fa(r,i){var l=i;if("ref"in i){l={};for(var c in i)c!=="ref"&&(l[c]=i[c])}if(r=r.defaultProps){l===i&&(l=m({},l));for(var p in r)l[p]===void 0&&(l[p]=r[p])}return l}var oc=typeof reportError=="function"?reportError:function(r){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof r=="object"&&r!==null&&typeof r.message=="string"?String(r.message):String(r),error:r});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",r);return}};function $b(r){oc(r)}function Ub(r){}function Bb(r){oc(r)}function lc(r,i){try{var l=r.onUncaughtError;l(i.value,{componentStack:i.stack})}catch(c){setTimeout(function(){throw c})}}function Ib(r,i,l){try{var c=r.onCaughtError;c(l.value,{componentStack:l.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(p){setTimeout(function(){throw p})}}function th(r,i,l){return l=ia(l),l.tag=3,l.payload={element:null},l.callback=function(){lc(r,i)},l}function qb(r){return r=ia(r),r.tag=3,r}function Hb(r,i,l,c){var p=l.type.getDerivedStateFromError;if(typeof p=="function"){var v=c.value;r.payload=function(){return p(v)},r.callback=function(){Ib(i,l,c)}}var O=l.stateNode;O!==null&&typeof O.componentDidCatch=="function"&&(r.callback=function(){Ib(i,l,c),typeof p!="function"&&(ma===null?ma=new Set([this]):ma.add(this));var C=c.stack;this.componentDidCatch(c.value,{componentStack:C!==null?C:""})})}function r6(r,i,l,c,p){if(l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){if(i=l.alternate,i!==null&&nl(i,l,p,!0),l=_n.current,l!==null){switch(l.tag){case 13:return ar===null?Oh():l.alternate===null&&ct===0&&(ct=3),l.flags&=-257,l.flags|=65536,l.lanes=p,c===kd?l.flags|=16384:(i=l.updateQueue,i===null?l.updateQueue=new Set([c]):i.add(c),jh(r,c,p)),!1;case 22:return l.flags|=65536,c===kd?l.flags|=16384:(i=l.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([c])},l.updateQueue=i):(l=i.retryQueue,l===null?i.retryQueue=new Set([c]):l.add(c)),jh(r,c,p)),!1}throw Error(a(435,l.tag))}return jh(r,c,p),Oh(),!1}if(Ie)return i=_n.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=p,c!==Ad&&(r=Error(a(422),{cause:c}),tl(Cn(r,l)))):(c!==Ad&&(i=Error(a(423),{cause:c}),tl(Cn(i,l))),r=r.current.alternate,r.flags|=65536,p&=-p,r.lanes|=p,c=Cn(c,l),p=th(r.stateNode,c,p),zd(r,p),ct!==4&&(ct=2)),!1;var v=Error(a(520),{cause:c});if(v=Cn(v,l),Sl===null?Sl=[v]:Sl.push(v),ct!==4&&(ct=2),i===null)return!0;c=Cn(c,l),l=i;do{switch(l.tag){case 3:return l.flags|=65536,r=p&-p,l.lanes|=r,r=th(l.stateNode,c,r),zd(l,r),!1;case 1:if(i=l.type,v=l.stateNode,(l.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(ma===null||!ma.has(v))))return l.flags|=65536,p&=-p,l.lanes|=p,p=qb(p),Hb(p,r,l,c),zd(l,p),!1}l=l.return}while(l!==null);return!1}var Yb=Error(a(461)),Tt=!1;function Nt(r,i,l,c){i.child=r===null?Pb(i,null,l,c):Xi(i,r.child,l,c)}function Gb(r,i,l,c,p){l=l.render;var v=i.ref;if("ref"in c){var O={};for(var C in c)C!=="ref"&&(O[C]=c[C])}else O=c;return Va(i),c=$d(r,i,l,O,v,p),C=Ud(),r!==null&&!Tt?(Bd(r,i,p),Or(r,i,p)):(Ie&&C&&wd(i),i.flags|=1,Nt(r,i,c,p),i.child)}function Kb(r,i,l,c,p){if(r===null){var v=l.type;return typeof v=="function"&&!yd(v)&&v.defaultProps===void 0&&l.compare===null?(i.tag=15,i.type=v,Xb(r,i,v,c,p)):(r=Bu(l.type,null,c,i,i.mode,p),r.ref=i.ref,r.return=i,i.child=r)}if(v=r.child,!ch(r,p)){var O=v.memoizedProps;if(l=l.compare,l=l!==null?l:Fo,l(O,c)&&r.ref===i.ref)return Or(r,i,p)}return i.flags|=1,r=yr(v,c),r.ref=i.ref,r.return=i,i.child=r}function Xb(r,i,l,c,p){if(r!==null){var v=r.memoizedProps;if(Fo(v,c)&&r.ref===i.ref)if(Tt=!1,i.pendingProps=c=v,ch(r,p))(r.flags&131072)!==0&&(Tt=!0);else return i.lanes=r.lanes,Or(r,i,p)}return nh(r,i,l,c,p)}function Vb(r,i,l){var c=i.pendingProps,p=c.children,v=r!==null?r.memoizedState:null;if(c.mode==="hidden"){if((i.flags&128)!==0){if(c=v!==null?v.baseLanes|l:l,r!==null){for(p=i.child=r.child,v=0;p!==null;)v=v|p.lanes|p.childLanes,p=p.sibling;i.childLanes=v&~c}else i.childLanes=0,i.child=null;return Zb(r,i,c,l)}if((l&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},r!==null&&Gu(i,v!==null?v.cachePool:null),v!==null?Xy(i,v):Nd(),Nb(i);else return i.lanes=i.childLanes=536870912,Zb(r,i,v!==null?v.baseLanes|l:l,l)}else v!==null?(Gu(i,v.cachePool),Xy(i,v),ca(),i.memoizedState=null):(r!==null&&Gu(i,null),Nd(),ca());return Nt(r,i,p,l),i.child}function Zb(r,i,l,c){var p=Md();return p=p===null?null:{parent:yt._currentValue,pool:p},i.memoizedState={baseLanes:l,cachePool:p},r!==null&&Gu(i,null),Nd(),Nb(i),r!==null&&nl(r,i,c,!0),null}function uc(r,i){var l=i.ref;if(l===null)r!==null&&r.ref!==null&&(i.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(a(284));(r===null||r.ref!==l)&&(i.flags|=4194816)}}function nh(r,i,l,c,p){return Va(i),l=$d(r,i,l,c,void 0,p),c=Ud(),r!==null&&!Tt?(Bd(r,i,p),Or(r,i,p)):(Ie&&c&&wd(i),i.flags|=1,Nt(r,i,l,p),i.child)}function Qb(r,i,l,c,p,v){return Va(i),i.updateQueue=null,l=Zy(i,c,l,p),Vy(r),c=Ud(),r!==null&&!Tt?(Bd(r,i,v),Or(r,i,v)):(Ie&&c&&wd(i),i.flags|=1,Nt(r,i,l,v),i.child)}function Fb(r,i,l,c,p){if(Va(i),i.stateNode===null){var v=Li,O=l.contextType;typeof O=="object"&&O!==null&&(v=Yt(O)),v=new l(c,v),i.memoizedState=v.state!==null&&v.state!==void 0?v.state:null,v.updater=eh,i.stateNode=v,v._reactInternals=i,v=i.stateNode,v.props=c,v.state=i.memoizedState,v.refs={},Dd(i),O=l.contextType,v.context=typeof O=="object"&&O!==null?Yt(O):Li,v.state=i.memoizedState,O=l.getDerivedStateFromProps,typeof O=="function"&&(Jd(i,l,O,c),v.state=i.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof v.getSnapshotBeforeUpdate=="function"||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(O=v.state,typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount(),O!==v.state&&eh.enqueueReplaceState(v,v.state,null),cl(i,c,v,p),ul(),v.state=i.memoizedState),typeof v.componentDidMount=="function"&&(i.flags|=4194308),c=!0}else if(r===null){v=i.stateNode;var C=i.memoizedProps,D=Fa(l,C);v.props=D;var B=v.context,Z=l.contextType;O=Li,typeof Z=="object"&&Z!==null&&(O=Yt(Z));var ee=l.getDerivedStateFromProps;Z=typeof ee=="function"||typeof v.getSnapshotBeforeUpdate=="function",C=i.pendingProps!==C,Z||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(C||B!==O)&&Lb(i,v,c,O),aa=!1;var I=i.memoizedState;v.state=I,cl(i,c,v,p),ul(),B=i.memoizedState,C||I!==B||aa?(typeof ee=="function"&&(Jd(i,l,ee,c),B=i.memoizedState),(D=aa||Rb(i,l,D,c,I,B,O))?(Z||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount()),typeof v.componentDidMount=="function"&&(i.flags|=4194308)):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=B),v.props=c,v.state=B,v.context=O,c=D):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{v=i.stateNode,_d(r,i),O=i.memoizedProps,Z=Fa(l,O),v.props=Z,ee=i.pendingProps,I=v.context,B=l.contextType,D=Li,typeof B=="object"&&B!==null&&(D=Yt(B)),C=l.getDerivedStateFromProps,(B=typeof C=="function"||typeof v.getSnapshotBeforeUpdate=="function")||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(O!==ee||I!==D)&&Lb(i,v,c,D),aa=!1,I=i.memoizedState,v.state=I,cl(i,c,v,p),ul();var H=i.memoizedState;O!==ee||I!==H||aa||r!==null&&r.dependencies!==null&&Hu(r.dependencies)?(typeof C=="function"&&(Jd(i,l,C,c),H=i.memoizedState),(Z=aa||Rb(i,l,Z,c,I,H,D)||r!==null&&r.dependencies!==null&&Hu(r.dependencies))?(B||typeof v.UNSAFE_componentWillUpdate!="function"&&typeof v.componentWillUpdate!="function"||(typeof v.componentWillUpdate=="function"&&v.componentWillUpdate(c,H,D),typeof v.UNSAFE_componentWillUpdate=="function"&&v.UNSAFE_componentWillUpdate(c,H,D)),typeof v.componentDidUpdate=="function"&&(i.flags|=4),typeof v.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof v.componentDidUpdate!="function"||O===r.memoizedProps&&I===r.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||O===r.memoizedProps&&I===r.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=H),v.props=c,v.state=H,v.context=D,c=Z):(typeof v.componentDidUpdate!="function"||O===r.memoizedProps&&I===r.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||O===r.memoizedProps&&I===r.memoizedState||(i.flags|=1024),c=!1)}return v=c,uc(r,i),c=(i.flags&128)!==0,v||c?(v=i.stateNode,l=c&&typeof l.getDerivedStateFromError!="function"?null:v.render(),i.flags|=1,r!==null&&c?(i.child=Xi(i,r.child,null,p),i.child=Xi(i,null,l,p)):Nt(r,i,l,p),i.memoizedState=v.state,r=i.child):r=Or(r,i,p),r}function Wb(r,i,l,c){return el(),i.flags|=256,Nt(r,i,l,c),i.child}var rh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ah(r){return{baseLanes:r,cachePool:Uy()}}function ih(r,i,l){return r=r!==null?r.childLanes&~l:0,i&&(r|=zn),r}function Jb(r,i,l){var c=i.pendingProps,p=!1,v=(i.flags&128)!==0,O;if((O=v)||(O=r!==null&&r.memoizedState===null?!1:(bt.current&2)!==0),O&&(p=!0,i.flags&=-129),O=(i.flags&32)!==0,i.flags&=-33,r===null){if(Ie){if(p?ua(i):ca(),Ie){var C=ut,D;if(D=C){e:{for(D=C,C=rr;D.nodeType!==8;){if(!C){C=null;break e}if(D=Vn(D.nextSibling),D===null){C=null;break e}}C=D}C!==null?(i.memoizedState={dehydrated:C,treeContext:Ha!==null?{id:br,overflow:xr}:null,retryLane:536870912,hydrationErrors:null},D=fn(18,null,null,0),D.stateNode=C,D.return=i,i.child=D,Vt=i,ut=null,D=!0):D=!1}D||Ka(i)}if(C=i.memoizedState,C!==null&&(C=C.dehydrated,C!==null))return qh(C)?i.lanes=32:i.lanes=536870912,null;Er(i)}return C=c.children,c=c.fallback,p?(ca(),p=i.mode,C=cc({mode:"hidden",children:C},p),c=qa(c,p,l,null),C.return=i,c.return=i,C.sibling=c,i.child=C,p=i.child,p.memoizedState=ah(l),p.childLanes=ih(r,O,l),i.memoizedState=rh,c):(ua(i),oh(i,C))}if(D=r.memoizedState,D!==null&&(C=D.dehydrated,C!==null)){if(v)i.flags&256?(ua(i),i.flags&=-257,i=lh(r,i,l)):i.memoizedState!==null?(ca(),i.child=r.child,i.flags|=128,i=null):(ca(),p=c.fallback,C=i.mode,c=cc({mode:"visible",children:c.children},C),p=qa(p,C,l,null),p.flags|=2,c.return=i,p.return=i,c.sibling=p,i.child=c,Xi(i,r.child,null,l),c=i.child,c.memoizedState=ah(l),c.childLanes=ih(r,O,l),i.memoizedState=rh,i=p);else if(ua(i),qh(C)){if(O=C.nextSibling&&C.nextSibling.dataset,O)var B=O.dgst;O=B,c=Error(a(419)),c.stack="",c.digest=O,tl({value:c,source:null,stack:null}),i=lh(r,i,l)}else if(Tt||nl(r,i,l,!1),O=(l&r.childLanes)!==0,Tt||O){if(O=et,O!==null&&(c=l&-l,c=(c&42)!==0?1:Hf(c),c=(c&(O.suspendedLanes|l))!==0?0:c,c!==0&&c!==D.retryLane))throw D.retryLane=c,Ri(r,c),gn(O,r,c),Yb;C.data==="$?"||Oh(),i=lh(r,i,l)}else C.data==="$?"?(i.flags|=192,i.child=r.child,i=null):(r=D.treeContext,ut=Vn(C.nextSibling),Vt=i,Ie=!0,Ga=null,rr=!1,r!==null&&(kn[Dn++]=br,kn[Dn++]=xr,kn[Dn++]=Ha,br=r.id,xr=r.overflow,Ha=i),i=oh(i,c.children),i.flags|=4096);return i}return p?(ca(),p=c.fallback,C=i.mode,D=r.child,B=D.sibling,c=yr(D,{mode:"hidden",children:c.children}),c.subtreeFlags=D.subtreeFlags&65011712,B!==null?p=yr(B,p):(p=qa(p,C,l,null),p.flags|=2),p.return=i,c.return=i,c.sibling=p,i.child=c,c=p,p=i.child,C=r.child.memoizedState,C===null?C=ah(l):(D=C.cachePool,D!==null?(B=yt._currentValue,D=D.parent!==B?{parent:B,pool:B}:D):D=Uy(),C={baseLanes:C.baseLanes|l,cachePool:D}),p.memoizedState=C,p.childLanes=ih(r,O,l),i.memoizedState=rh,c):(ua(i),l=r.child,r=l.sibling,l=yr(l,{mode:"visible",children:c.children}),l.return=i,l.sibling=null,r!==null&&(O=i.deletions,O===null?(i.deletions=[r],i.flags|=16):O.push(r)),i.child=l,i.memoizedState=null,l)}function oh(r,i){return i=cc({mode:"visible",children:i},r.mode),i.return=r,r.child=i}function cc(r,i){return r=fn(22,r,null,i),r.lanes=0,r.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},r}function lh(r,i,l){return Xi(i,r.child,null,l),r=oh(i,i.pendingProps.children),r.flags|=2,i.memoizedState=null,r}function ex(r,i,l){r.lanes|=i;var c=r.alternate;c!==null&&(c.lanes|=i),Od(r.return,i,l)}function uh(r,i,l,c,p){var v=r.memoizedState;v===null?r.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:l,tailMode:p}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=c,v.tail=l,v.tailMode=p)}function tx(r,i,l){var c=i.pendingProps,p=c.revealOrder,v=c.tail;if(Nt(r,i,c.children,l),c=bt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(r!==null&&(r.flags&128)!==0)e:for(r=i.child;r!==null;){if(r.tag===13)r.memoizedState!==null&&ex(r,l,i);else if(r.tag===19)ex(r,l,i);else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===i)break e;for(;r.sibling===null;){if(r.return===null||r.return===i)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}c&=1}switch(je(bt,c),p){case"forwards":for(l=i.child,p=null;l!==null;)r=l.alternate,r!==null&&ic(r)===null&&(p=l),l=l.sibling;l=p,l===null?(p=i.child,i.child=null):(p=l.sibling,l.sibling=null),uh(i,!1,p,l,v);break;case"backwards":for(l=null,p=i.child,i.child=null;p!==null;){if(r=p.alternate,r!==null&&ic(r)===null){i.child=p;break}r=p.sibling,p.sibling=l,l=p,p=r}uh(i,!0,l,null,v);break;case"together":uh(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Or(r,i,l){if(r!==null&&(i.dependencies=r.dependencies),pa|=i.lanes,(l&i.childLanes)===0)if(r!==null){if(nl(r,i,l,!1),(l&i.childLanes)===0)return null}else return null;if(r!==null&&i.child!==r.child)throw Error(a(153));if(i.child!==null){for(r=i.child,l=yr(r,r.pendingProps),i.child=l,l.return=i;r.sibling!==null;)r=r.sibling,l=l.sibling=yr(r,r.pendingProps),l.return=i;l.sibling=null}return i.child}function ch(r,i){return(r.lanes&i)!==0?!0:(r=r.dependencies,!!(r!==null&&Hu(r)))}function a6(r,i,l){switch(i.tag){case 3:cn(i,i.stateNode.containerInfo),ra(i,yt,r.memoizedState.cache),el();break;case 27:case 5:Te(i);break;case 4:cn(i,i.stateNode.containerInfo);break;case 10:ra(i,i.type,i.memoizedProps.value);break;case 13:var c=i.memoizedState;if(c!==null)return c.dehydrated!==null?(ua(i),i.flags|=128,null):(l&i.child.childLanes)!==0?Jb(r,i,l):(ua(i),r=Or(r,i,l),r!==null?r.sibling:null);ua(i);break;case 19:var p=(r.flags&128)!==0;if(c=(l&i.childLanes)!==0,c||(nl(r,i,l,!1),c=(l&i.childLanes)!==0),p){if(c)return tx(r,i,l);i.flags|=128}if(p=i.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),je(bt,bt.current),c)break;return null;case 22:case 23:return i.lanes=0,Vb(r,i,l);case 24:ra(i,yt,r.memoizedState.cache)}return Or(r,i,l)}function nx(r,i,l){if(r!==null)if(r.memoizedProps!==i.pendingProps)Tt=!0;else{if(!ch(r,l)&&(i.flags&128)===0)return Tt=!1,a6(r,i,l);Tt=(r.flags&131072)!==0}else Tt=!1,Ie&&(i.flags&1048576)!==0&&_y(i,qu,i.index);switch(i.lanes=0,i.tag){case 16:e:{r=i.pendingProps;var c=i.elementType,p=c._init;if(c=p(c._payload),i.type=c,typeof c=="function")yd(c)?(r=Fa(c,r),i.tag=1,i=Fb(null,i,c,r,l)):(i.tag=0,i=nh(null,i,c,r,l));else{if(c!=null){if(p=c.$$typeof,p===P){i.tag=11,i=Gb(null,i,c,r,l);break e}else if(p===Y){i.tag=14,i=Kb(null,i,c,r,l);break e}}throw i=ge(c)||c,Error(a(306,i,""))}}return i;case 0:return nh(r,i,i.type,i.pendingProps,l);case 1:return c=i.type,p=Fa(c,i.pendingProps),Fb(r,i,c,p,l);case 3:e:{if(cn(i,i.stateNode.containerInfo),r===null)throw Error(a(387));c=i.pendingProps;var v=i.memoizedState;p=v.element,_d(r,i),cl(i,c,null,l);var O=i.memoizedState;if(c=O.cache,ra(i,yt,c),c!==v.cache&&Td(i,[yt],l,!0),ul(),c=O.element,v.isDehydrated)if(v={element:c,isDehydrated:!1,cache:O.cache},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){i=Wb(r,i,c,l);break e}else if(c!==p){p=Cn(Error(a(424)),i),tl(p),i=Wb(r,i,c,l);break e}else{switch(r=i.stateNode.containerInfo,r.nodeType){case 9:r=r.body;break;default:r=r.nodeName==="HTML"?r.ownerDocument.body:r}for(ut=Vn(r.firstChild),Vt=i,Ie=!0,Ga=null,rr=!0,l=Pb(i,null,c,l),i.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling}else{if(el(),c===p){i=Or(r,i,l);break e}Nt(r,i,c,l)}i=i.child}return i;case 26:return uc(r,i),r===null?(l=o1(i.type,null,i.pendingProps,null))?i.memoizedState=l:Ie||(l=i.type,r=i.pendingProps,c=Ac(qt.current).createElement(l),c[Ht]=i,c[Jt]=r,Lt(c,l,r),Ot(c),i.stateNode=c):i.memoizedState=o1(i.type,r.memoizedProps,i.pendingProps,r.memoizedState),null;case 27:return Te(i),r===null&&Ie&&(c=i.stateNode=r1(i.type,i.pendingProps,qt.current),Vt=i,rr=!0,p=ut,ya(i.type)?(Hh=p,ut=Vn(c.firstChild)):ut=p),Nt(r,i,i.pendingProps.children,l),uc(r,i),r===null&&(i.flags|=4194304),i.child;case 5:return r===null&&Ie&&((p=c=ut)&&(c=_6(c,i.type,i.pendingProps,rr),c!==null?(i.stateNode=c,Vt=i,ut=Vn(c.firstChild),rr=!1,p=!0):p=!1),p||Ka(i)),Te(i),p=i.type,v=i.pendingProps,O=r!==null?r.memoizedProps:null,c=v.children,Uh(p,v)?c=null:O!==null&&Uh(p,O)&&(i.flags|=32),i.memoizedState!==null&&(p=$d(r,i,QM,null,null,l),Dl._currentValue=p),uc(r,i),Nt(r,i,c,l),i.child;case 6:return r===null&&Ie&&((r=l=ut)&&(l=z6(l,i.pendingProps,rr),l!==null?(i.stateNode=l,Vt=i,ut=null,r=!0):r=!1),r||Ka(i)),null;case 13:return Jb(r,i,l);case 4:return cn(i,i.stateNode.containerInfo),c=i.pendingProps,r===null?i.child=Xi(i,null,c,l):Nt(r,i,c,l),i.child;case 11:return Gb(r,i,i.type,i.pendingProps,l);case 7:return Nt(r,i,i.pendingProps,l),i.child;case 8:return Nt(r,i,i.pendingProps.children,l),i.child;case 12:return Nt(r,i,i.pendingProps.children,l),i.child;case 10:return c=i.pendingProps,ra(i,i.type,c.value),Nt(r,i,c.children,l),i.child;case 9:return p=i.type._context,c=i.pendingProps.children,Va(i),p=Yt(p),c=c(p),i.flags|=1,Nt(r,i,c,l),i.child;case 14:return Kb(r,i,i.type,i.pendingProps,l);case 15:return Xb(r,i,i.type,i.pendingProps,l);case 19:return tx(r,i,l);case 31:return c=i.pendingProps,l=i.mode,c={mode:c.mode,children:c.children},r===null?(l=cc(c,l),l.ref=i.ref,i.child=l,l.return=i,i=l):(l=yr(r.child,c),l.ref=i.ref,i.child=l,l.return=i,i=l),i;case 22:return Vb(r,i,l);case 24:return Va(i),c=Yt(yt),r===null?(p=Md(),p===null&&(p=et,v=jd(),p.pooledCache=v,v.refCount++,v!==null&&(p.pooledCacheLanes|=l),p=v),i.memoizedState={parent:c,cache:p},Dd(i),ra(i,yt,p)):((r.lanes&l)!==0&&(_d(r,i),cl(i,null,null,l),ul()),p=r.memoizedState,v=i.memoizedState,p.parent!==c?(p={parent:c,cache:c},i.memoizedState=p,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=p),ra(i,yt,c)):(c=v.cache,ra(i,yt,c),c!==p.cache&&Td(i,[yt],l,!0))),Nt(r,i,i.pendingProps.children,l),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function Tr(r){r.flags|=4}function rx(r,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)r.flags&=-16777217;else if(r.flags|=16777216,!f1(i)){if(i=_n.current,i!==null&&((Ne&4194048)===Ne?ar!==null:(Ne&62914560)!==Ne&&(Ne&536870912)===0||i!==ar))throw ol=kd,By;r.flags|=8192}}function sc(r,i){i!==null&&(r.flags|=4),r.flags&16384&&(i=r.tag!==22?N0():536870912,r.lanes|=i,Fi|=i)}function gl(r,i){if(!Ie)switch(r.tailMode){case"hidden":i=r.tail;for(var l=null;i!==null;)i.alternate!==null&&(l=i),i=i.sibling;l===null?r.tail=null:l.sibling=null;break;case"collapsed":l=r.tail;for(var c=null;l!==null;)l.alternate!==null&&(c=l),l=l.sibling;c===null?i||r.tail===null?r.tail=null:r.tail.sibling=null:c.sibling=null}}function lt(r){var i=r.alternate!==null&&r.alternate.child===r.child,l=0,c=0;if(i)for(var p=r.child;p!==null;)l|=p.lanes|p.childLanes,c|=p.subtreeFlags&65011712,c|=p.flags&65011712,p.return=r,p=p.sibling;else for(p=r.child;p!==null;)l|=p.lanes|p.childLanes,c|=p.subtreeFlags,c|=p.flags,p.return=r,p=p.sibling;return r.subtreeFlags|=c,r.childLanes=l,i}function i6(r,i,l){var c=i.pendingProps;switch(Sd(i),i.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return lt(i),null;case 1:return lt(i),null;case 3:return l=i.stateNode,c=null,r!==null&&(c=r.memoizedState.cache),i.memoizedState.cache!==c&&(i.flags|=2048),Sr(yt),J(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(r===null||r.child===null)&&(Jo(i)?Tr(i):r===null||r.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Ny())),lt(i),null;case 26:return l=i.memoizedState,r===null?(Tr(i),l!==null?(lt(i),rx(i,l)):(lt(i),i.flags&=-16777217)):l?l!==r.memoizedState?(Tr(i),lt(i),rx(i,l)):(lt(i),i.flags&=-16777217):(r.memoizedProps!==c&&Tr(i),lt(i),i.flags&=-16777217),null;case 27:q(i),l=qt.current;var p=i.type;if(r!==null&&i.stateNode!=null)r.memoizedProps!==c&&Tr(i);else{if(!c){if(i.stateNode===null)throw Error(a(166));return lt(i),null}r=qe.current,Jo(i)?zy(i):(r=r1(p,c,l),i.stateNode=r,Tr(i))}return lt(i),null;case 5:if(q(i),l=i.type,r!==null&&i.stateNode!=null)r.memoizedProps!==c&&Tr(i);else{if(!c){if(i.stateNode===null)throw Error(a(166));return lt(i),null}if(r=qe.current,Jo(i))zy(i);else{switch(p=Ac(qt.current),r){case 1:r=p.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:r=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":r=p.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":r=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":r=p.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof c.is=="string"?p.createElement("select",{is:c.is}):p.createElement("select"),c.multiple?r.multiple=!0:c.size&&(r.size=c.size);break;default:r=typeof c.is=="string"?p.createElement(l,{is:c.is}):p.createElement(l)}}r[Ht]=i,r[Jt]=c;e:for(p=i.child;p!==null;){if(p.tag===5||p.tag===6)r.appendChild(p.stateNode);else if(p.tag!==4&&p.tag!==27&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===i)break e;for(;p.sibling===null;){if(p.return===null||p.return===i)break e;p=p.return}p.sibling.return=p.return,p=p.sibling}i.stateNode=r;e:switch(Lt(r,l,c),l){case"button":case"input":case"select":case"textarea":r=!!c.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Tr(i)}}return lt(i),i.flags&=-16777217,null;case 6:if(r&&i.stateNode!=null)r.memoizedProps!==c&&Tr(i);else{if(typeof c!="string"&&i.stateNode===null)throw Error(a(166));if(r=qt.current,Jo(i)){if(r=i.stateNode,l=i.memoizedProps,c=null,p=Vt,p!==null)switch(p.tag){case 27:case 5:c=p.memoizedProps}r[Ht]=i,r=!!(r.nodeValue===l||c!==null&&c.suppressHydrationWarning===!0||Qx(r.nodeValue,l)),r||Ka(i)}else r=Ac(r).createTextNode(c),r[Ht]=i,i.stateNode=r}return lt(i),null;case 13:if(c=i.memoizedState,r===null||r.memoizedState!==null&&r.memoizedState.dehydrated!==null){if(p=Jo(i),c!==null&&c.dehydrated!==null){if(r===null){if(!p)throw Error(a(318));if(p=i.memoizedState,p=p!==null?p.dehydrated:null,!p)throw Error(a(317));p[Ht]=i}else el(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;lt(i),p=!1}else p=Ny(),r!==null&&r.memoizedState!==null&&(r.memoizedState.hydrationErrors=p),p=!0;if(!p)return i.flags&256?(Er(i),i):(Er(i),null)}if(Er(i),(i.flags&128)!==0)return i.lanes=l,i;if(l=c!==null,r=r!==null&&r.memoizedState!==null,l){c=i.child,p=null,c.alternate!==null&&c.alternate.memoizedState!==null&&c.alternate.memoizedState.cachePool!==null&&(p=c.alternate.memoizedState.cachePool.pool);var v=null;c.memoizedState!==null&&c.memoizedState.cachePool!==null&&(v=c.memoizedState.cachePool.pool),v!==p&&(c.flags|=2048)}return l!==r&&l&&(i.child.flags|=8192),sc(i,i.updateQueue),lt(i),null;case 4:return J(),r===null&&Ph(i.stateNode.containerInfo),lt(i),null;case 10:return Sr(i.type),lt(i),null;case 19:if(Oe(bt),p=i.memoizedState,p===null)return lt(i),null;if(c=(i.flags&128)!==0,v=p.rendering,v===null)if(c)gl(p,!1);else{if(ct!==0||r!==null&&(r.flags&128)!==0)for(r=i.child;r!==null;){if(v=ic(r),v!==null){for(i.flags|=128,gl(p,!1),r=v.updateQueue,i.updateQueue=r,sc(i,r),i.subtreeFlags=0,r=l,l=i.child;l!==null;)Dy(l,r),l=l.sibling;return je(bt,bt.current&1|2),i.child}r=r.sibling}p.tail!==null&&re()>hc&&(i.flags|=128,c=!0,gl(p,!1),i.lanes=4194304)}else{if(!c)if(r=ic(v),r!==null){if(i.flags|=128,c=!0,r=r.updateQueue,i.updateQueue=r,sc(i,r),gl(p,!0),p.tail===null&&p.tailMode==="hidden"&&!v.alternate&&!Ie)return lt(i),null}else 2*re()-p.renderingStartTime>hc&&l!==536870912&&(i.flags|=128,c=!0,gl(p,!1),i.lanes=4194304);p.isBackwards?(v.sibling=i.child,i.child=v):(r=p.last,r!==null?r.sibling=v:i.child=v,p.last=v)}return p.tail!==null?(i=p.tail,p.rendering=i,p.tail=i.sibling,p.renderingStartTime=re(),i.sibling=null,r=bt.current,je(bt,c?r&1|2:r&1),i):(lt(i),null);case 22:case 23:return Er(i),Rd(),c=i.memoizedState!==null,r!==null?r.memoizedState!==null!==c&&(i.flags|=8192):c&&(i.flags|=8192),c?(l&536870912)!==0&&(i.flags&128)===0&&(lt(i),i.subtreeFlags&6&&(i.flags|=8192)):lt(i),l=i.updateQueue,l!==null&&sc(i,l.retryQueue),l=null,r!==null&&r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(l=r.memoizedState.cachePool.pool),c=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(c=i.memoizedState.cachePool.pool),c!==l&&(i.flags|=2048),r!==null&&Oe(Za),null;case 24:return l=null,r!==null&&(l=r.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),Sr(yt),lt(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function o6(r,i){switch(Sd(i),i.tag){case 1:return r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 3:return Sr(yt),J(),r=i.flags,(r&65536)!==0&&(r&128)===0?(i.flags=r&-65537|128,i):null;case 26:case 27:case 5:return q(i),null;case 13:if(Er(i),r=i.memoizedState,r!==null&&r.dehydrated!==null){if(i.alternate===null)throw Error(a(340));el()}return r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 19:return Oe(bt),null;case 4:return J(),null;case 10:return Sr(i.type),null;case 22:case 23:return Er(i),Rd(),r!==null&&Oe(Za),r=i.flags,r&65536?(i.flags=r&-65537|128,i):null;case 24:return Sr(yt),null;case 25:return null;default:return null}}function ax(r,i){switch(Sd(i),i.tag){case 3:Sr(yt),J();break;case 26:case 27:case 5:q(i);break;case 4:J();break;case 13:Er(i);break;case 19:Oe(bt);break;case 10:Sr(i.type);break;case 22:case 23:Er(i),Rd(),r!==null&&Oe(Za);break;case 24:Sr(yt)}}function vl(r,i){try{var l=i.updateQueue,c=l!==null?l.lastEffect:null;if(c!==null){var p=c.next;l=p;do{if((l.tag&r)===r){c=void 0;var v=l.create,O=l.inst;c=v(),O.destroy=c}l=l.next}while(l!==p)}}catch(C){Fe(i,i.return,C)}}function sa(r,i,l){try{var c=i.updateQueue,p=c!==null?c.lastEffect:null;if(p!==null){var v=p.next;c=v;do{if((c.tag&r)===r){var O=c.inst,C=O.destroy;if(C!==void 0){O.destroy=void 0,p=i;var D=l,B=C;try{B()}catch(Z){Fe(p,D,Z)}}}c=c.next}while(c!==v)}}catch(Z){Fe(i,i.return,Z)}}function ix(r){var i=r.updateQueue;if(i!==null){var l=r.stateNode;try{Ky(i,l)}catch(c){Fe(r,r.return,c)}}}function ox(r,i,l){l.props=Fa(r.type,r.memoizedProps),l.state=r.memoizedState;try{l.componentWillUnmount()}catch(c){Fe(r,i,c)}}function yl(r,i){try{var l=r.ref;if(l!==null){switch(r.tag){case 26:case 27:case 5:var c=r.stateNode;break;case 30:c=r.stateNode;break;default:c=r.stateNode}typeof l=="function"?r.refCleanup=l(c):l.current=c}}catch(p){Fe(r,i,p)}}function ir(r,i){var l=r.ref,c=r.refCleanup;if(l!==null)if(typeof c=="function")try{c()}catch(p){Fe(r,i,p)}finally{r.refCleanup=null,r=r.alternate,r!=null&&(r.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(p){Fe(r,i,p)}else l.current=null}function lx(r){var i=r.type,l=r.memoizedProps,c=r.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":l.autoFocus&&c.focus();break e;case"img":l.src?c.src=l.src:l.srcSet&&(c.srcset=l.srcSet)}}catch(p){Fe(r,r.return,p)}}function sh(r,i,l){try{var c=r.stateNode;j6(c,r.type,l,i),c[Jt]=i}catch(p){Fe(r,r.return,p)}}function ux(r){return r.tag===5||r.tag===3||r.tag===26||r.tag===27&&ya(r.type)||r.tag===4}function fh(r){e:for(;;){for(;r.sibling===null;){if(r.return===null||ux(r.return))return null;r=r.return}for(r.sibling.return=r.return,r=r.sibling;r.tag!==5&&r.tag!==6&&r.tag!==18;){if(r.tag===27&&ya(r.type)||r.flags&2||r.child===null||r.tag===4)continue e;r.child.return=r,r=r.child}if(!(r.flags&2))return r.stateNode}}function dh(r,i,l){var c=r.tag;if(c===5||c===6)r=r.stateNode,i?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(r,i):(i=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,i.appendChild(r),l=l._reactRootContainer,l!=null||i.onclick!==null||(i.onclick=Sc));else if(c!==4&&(c===27&&ya(r.type)&&(l=r.stateNode,i=null),r=r.child,r!==null))for(dh(r,i,l),r=r.sibling;r!==null;)dh(r,i,l),r=r.sibling}function fc(r,i,l){var c=r.tag;if(c===5||c===6)r=r.stateNode,i?l.insertBefore(r,i):l.appendChild(r);else if(c!==4&&(c===27&&ya(r.type)&&(l=r.stateNode),r=r.child,r!==null))for(fc(r,i,l),r=r.sibling;r!==null;)fc(r,i,l),r=r.sibling}function cx(r){var i=r.stateNode,l=r.memoizedProps;try{for(var c=r.type,p=i.attributes;p.length;)i.removeAttributeNode(p[0]);Lt(i,c,l),i[Ht]=r,i[Jt]=l}catch(v){Fe(r,r.return,v)}}var jr=!1,dt=!1,hh=!1,sx=typeof WeakSet=="function"?WeakSet:Set,jt=null;function l6(r,i){if(r=r.containerInfo,Lh=Mc,r=wy(r),fd(r)){if("selectionStart"in r)var l={start:r.selectionStart,end:r.selectionEnd};else e:{l=(l=r.ownerDocument)&&l.defaultView||window;var c=l.getSelection&&l.getSelection();if(c&&c.rangeCount!==0){l=c.anchorNode;var p=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{l.nodeType,v.nodeType}catch{l=null;break e}var O=0,C=-1,D=-1,B=0,Z=0,ee=r,I=null;t:for(;;){for(var H;ee!==l||p!==0&&ee.nodeType!==3||(C=O+p),ee!==v||c!==0&&ee.nodeType!==3||(D=O+c),ee.nodeType===3&&(O+=ee.nodeValue.length),(H=ee.firstChild)!==null;)I=ee,ee=H;for(;;){if(ee===r)break t;if(I===l&&++B===p&&(C=O),I===v&&++Z===c&&(D=O),(H=ee.nextSibling)!==null)break;ee=I,I=ee.parentNode}ee=H}l=C===-1||D===-1?null:{start:C,end:D}}else l=null}l=l||{start:0,end:0}}else l=null;for($h={focusedElem:r,selectionRange:l},Mc=!1,jt=i;jt!==null;)if(i=jt,r=i.child,(i.subtreeFlags&1024)!==0&&r!==null)r.return=i,jt=r;else for(;jt!==null;){switch(i=jt,v=i.alternate,r=i.flags,i.tag){case 0:break;case 11:case 15:break;case 1:if((r&1024)!==0&&v!==null){r=void 0,l=i,p=v.memoizedProps,v=v.memoizedState,c=l.stateNode;try{var Ae=Fa(l.type,p,l.elementType===l.type);r=c.getSnapshotBeforeUpdate(Ae,v),c.__reactInternalSnapshotBeforeUpdate=r}catch(be){Fe(l,l.return,be)}}break;case 3:if((r&1024)!==0){if(r=i.stateNode.containerInfo,l=r.nodeType,l===9)Ih(r);else if(l===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Ih(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((r&1024)!==0)throw Error(a(163))}if(r=i.sibling,r!==null){r.return=i.return,jt=r;break}jt=i.return}}function fx(r,i,l){var c=l.flags;switch(l.tag){case 0:case 11:case 15:fa(r,l),c&4&&vl(5,l);break;case 1:if(fa(r,l),c&4)if(r=l.stateNode,i===null)try{r.componentDidMount()}catch(O){Fe(l,l.return,O)}else{var p=Fa(l.type,i.memoizedProps);i=i.memoizedState;try{r.componentDidUpdate(p,i,r.__reactInternalSnapshotBeforeUpdate)}catch(O){Fe(l,l.return,O)}}c&64&&ix(l),c&512&&yl(l,l.return);break;case 3:if(fa(r,l),c&64&&(r=l.updateQueue,r!==null)){if(i=null,l.child!==null)switch(l.child.tag){case 27:case 5:i=l.child.stateNode;break;case 1:i=l.child.stateNode}try{Ky(r,i)}catch(O){Fe(l,l.return,O)}}break;case 27:i===null&&c&4&&cx(l);case 26:case 5:fa(r,l),i===null&&c&4&&lx(l),c&512&&yl(l,l.return);break;case 12:fa(r,l);break;case 13:fa(r,l),c&4&&px(r,l),c&64&&(r=l.memoizedState,r!==null&&(r=r.dehydrated,r!==null&&(l=g6.bind(null,l),P6(r,l))));break;case 22:if(c=l.memoizedState!==null||jr,!c){i=i!==null&&i.memoizedState!==null||dt,p=jr;var v=dt;jr=c,(dt=i)&&!v?da(r,l,(l.subtreeFlags&8772)!==0):fa(r,l),jr=p,dt=v}break;case 30:break;default:fa(r,l)}}function dx(r){var i=r.alternate;i!==null&&(r.alternate=null,dx(i)),r.child=null,r.deletions=null,r.sibling=null,r.tag===5&&(i=r.stateNode,i!==null&&Kf(i)),r.stateNode=null,r.return=null,r.dependencies=null,r.memoizedProps=null,r.memoizedState=null,r.pendingProps=null,r.stateNode=null,r.updateQueue=null}var at=null,nn=!1;function Cr(r,i,l){for(l=l.child;l!==null;)hx(r,i,l),l=l.sibling}function hx(r,i,l){if(Pe&&typeof Pe.onCommitFiberUnmount=="function")try{Pe.onCommitFiberUnmount(Ye,l)}catch{}switch(l.tag){case 26:dt||ir(l,i),Cr(r,i,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:dt||ir(l,i);var c=at,p=nn;ya(l.type)&&(at=l.stateNode,nn=!1),Cr(r,i,l),jl(l.stateNode),at=c,nn=p;break;case 5:dt||ir(l,i);case 6:if(c=at,p=nn,at=null,Cr(r,i,l),at=c,nn=p,at!==null)if(nn)try{(at.nodeType===9?at.body:at.nodeName==="HTML"?at.ownerDocument.body:at).removeChild(l.stateNode)}catch(v){Fe(l,i,v)}else try{at.removeChild(l.stateNode)}catch(v){Fe(l,i,v)}break;case 18:at!==null&&(nn?(r=at,t1(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,l.stateNode),Nl(r)):t1(at,l.stateNode));break;case 4:c=at,p=nn,at=l.stateNode.containerInfo,nn=!0,Cr(r,i,l),at=c,nn=p;break;case 0:case 11:case 14:case 15:dt||sa(2,l,i),dt||sa(4,l,i),Cr(r,i,l);break;case 1:dt||(ir(l,i),c=l.stateNode,typeof c.componentWillUnmount=="function"&&ox(l,i,c)),Cr(r,i,l);break;case 21:Cr(r,i,l);break;case 22:dt=(c=dt)||l.memoizedState!==null,Cr(r,i,l),dt=c;break;default:Cr(r,i,l)}}function px(r,i){if(i.memoizedState===null&&(r=i.alternate,r!==null&&(r=r.memoizedState,r!==null&&(r=r.dehydrated,r!==null))))try{Nl(r)}catch(l){Fe(i,i.return,l)}}function u6(r){switch(r.tag){case 13:case 19:var i=r.stateNode;return i===null&&(i=r.stateNode=new sx),i;case 22:return r=r.stateNode,i=r._retryCache,i===null&&(i=r._retryCache=new sx),i;default:throw Error(a(435,r.tag))}}function ph(r,i){var l=u6(r);i.forEach(function(c){var p=v6.bind(null,r,c);l.has(c)||(l.add(c),c.then(p,p))})}function dn(r,i){var l=i.deletions;if(l!==null)for(var c=0;c<l.length;c++){var p=l[c],v=r,O=i,C=O;e:for(;C!==null;){switch(C.tag){case 27:if(ya(C.type)){at=C.stateNode,nn=!1;break e}break;case 5:at=C.stateNode,nn=!1;break e;case 3:case 4:at=C.stateNode.containerInfo,nn=!0;break e}C=C.return}if(at===null)throw Error(a(160));hx(v,O,p),at=null,nn=!1,v=p.alternate,v!==null&&(v.return=null),p.return=null}if(i.subtreeFlags&13878)for(i=i.child;i!==null;)mx(i,r),i=i.sibling}var Xn=null;function mx(r,i){var l=r.alternate,c=r.flags;switch(r.tag){case 0:case 11:case 14:case 15:dn(i,r),hn(r),c&4&&(sa(3,r,r.return),vl(3,r),sa(5,r,r.return));break;case 1:dn(i,r),hn(r),c&512&&(dt||l===null||ir(l,l.return)),c&64&&jr&&(r=r.updateQueue,r!==null&&(c=r.callbacks,c!==null&&(l=r.shared.hiddenCallbacks,r.shared.hiddenCallbacks=l===null?c:l.concat(c))));break;case 26:var p=Xn;if(dn(i,r),hn(r),c&512&&(dt||l===null||ir(l,l.return)),c&4){var v=l!==null?l.memoizedState:null;if(c=r.memoizedState,l===null)if(c===null)if(r.stateNode===null){e:{c=r.type,l=r.memoizedProps,p=p.ownerDocument||p;t:switch(c){case"title":v=p.getElementsByTagName("title")[0],(!v||v[qo]||v[Ht]||v.namespaceURI==="http://www.w3.org/2000/svg"||v.hasAttribute("itemprop"))&&(v=p.createElement(c),p.head.insertBefore(v,p.querySelector("head > title"))),Lt(v,c,l),v[Ht]=r,Ot(v),c=v;break e;case"link":var O=c1("link","href",p).get(c+(l.href||""));if(O){for(var C=0;C<O.length;C++)if(v=O[C],v.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&v.getAttribute("rel")===(l.rel==null?null:l.rel)&&v.getAttribute("title")===(l.title==null?null:l.title)&&v.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){O.splice(C,1);break t}}v=p.createElement(c),Lt(v,c,l),p.head.appendChild(v);break;case"meta":if(O=c1("meta","content",p).get(c+(l.content||""))){for(C=0;C<O.length;C++)if(v=O[C],v.getAttribute("content")===(l.content==null?null:""+l.content)&&v.getAttribute("name")===(l.name==null?null:l.name)&&v.getAttribute("property")===(l.property==null?null:l.property)&&v.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&v.getAttribute("charset")===(l.charSet==null?null:l.charSet)){O.splice(C,1);break t}}v=p.createElement(c),Lt(v,c,l),p.head.appendChild(v);break;default:throw Error(a(468,c))}v[Ht]=r,Ot(v),c=v}r.stateNode=c}else s1(p,r.type,r.stateNode);else r.stateNode=u1(p,c,r.memoizedProps);else v!==c?(v===null?l.stateNode!==null&&(l=l.stateNode,l.parentNode.removeChild(l)):v.count--,c===null?s1(p,r.type,r.stateNode):u1(p,c,r.memoizedProps)):c===null&&r.stateNode!==null&&sh(r,r.memoizedProps,l.memoizedProps)}break;case 27:dn(i,r),hn(r),c&512&&(dt||l===null||ir(l,l.return)),l!==null&&c&4&&sh(r,r.memoizedProps,l.memoizedProps);break;case 5:if(dn(i,r),hn(r),c&512&&(dt||l===null||ir(l,l.return)),r.flags&32){p=r.stateNode;try{Mi(p,"")}catch(H){Fe(r,r.return,H)}}c&4&&r.stateNode!=null&&(p=r.memoizedProps,sh(r,p,l!==null?l.memoizedProps:p)),c&1024&&(hh=!0);break;case 6:if(dn(i,r),hn(r),c&4){if(r.stateNode===null)throw Error(a(162));c=r.memoizedProps,l=r.stateNode;try{l.nodeValue=c}catch(H){Fe(r,r.return,H)}}break;case 3:if(Tc=null,p=Xn,Xn=Ec(i.containerInfo),dn(i,r),Xn=p,hn(r),c&4&&l!==null&&l.memoizedState.isDehydrated)try{Nl(i.containerInfo)}catch(H){Fe(r,r.return,H)}hh&&(hh=!1,gx(r));break;case 4:c=Xn,Xn=Ec(r.stateNode.containerInfo),dn(i,r),hn(r),Xn=c;break;case 12:dn(i,r),hn(r);break;case 13:dn(i,r),hn(r),r.child.flags&8192&&r.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(xh=re()),c&4&&(c=r.updateQueue,c!==null&&(r.updateQueue=null,ph(r,c)));break;case 22:p=r.memoizedState!==null;var D=l!==null&&l.memoizedState!==null,B=jr,Z=dt;if(jr=B||p,dt=Z||D,dn(i,r),dt=Z,jr=B,hn(r),c&8192)e:for(i=r.stateNode,i._visibility=p?i._visibility&-2:i._visibility|1,p&&(l===null||D||jr||dt||Wa(r)),l=null,i=r;;){if(i.tag===5||i.tag===26){if(l===null){D=l=i;try{if(v=D.stateNode,p)O=v.style,typeof O.setProperty=="function"?O.setProperty("display","none","important"):O.display="none";else{C=D.stateNode;var ee=D.memoizedProps.style,I=ee!=null&&ee.hasOwnProperty("display")?ee.display:null;C.style.display=I==null||typeof I=="boolean"?"":(""+I).trim()}}catch(H){Fe(D,D.return,H)}}}else if(i.tag===6){if(l===null){D=i;try{D.stateNode.nodeValue=p?"":D.memoizedProps}catch(H){Fe(D,D.return,H)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===r)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===r)break e;for(;i.sibling===null;){if(i.return===null||i.return===r)break e;l===i&&(l=null),i=i.return}l===i&&(l=null),i.sibling.return=i.return,i=i.sibling}c&4&&(c=r.updateQueue,c!==null&&(l=c.retryQueue,l!==null&&(c.retryQueue=null,ph(r,l))));break;case 19:dn(i,r),hn(r),c&4&&(c=r.updateQueue,c!==null&&(r.updateQueue=null,ph(r,c)));break;case 30:break;case 21:break;default:dn(i,r),hn(r)}}function hn(r){var i=r.flags;if(i&2){try{for(var l,c=r.return;c!==null;){if(ux(c)){l=c;break}c=c.return}if(l==null)throw Error(a(160));switch(l.tag){case 27:var p=l.stateNode,v=fh(r);fc(r,v,p);break;case 5:var O=l.stateNode;l.flags&32&&(Mi(O,""),l.flags&=-33);var C=fh(r);fc(r,C,O);break;case 3:case 4:var D=l.stateNode.containerInfo,B=fh(r);dh(r,B,D);break;default:throw Error(a(161))}}catch(Z){Fe(r,r.return,Z)}r.flags&=-3}i&4096&&(r.flags&=-4097)}function gx(r){if(r.subtreeFlags&1024)for(r=r.child;r!==null;){var i=r;gx(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),r=r.sibling}}function fa(r,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)fx(r,i.alternate,i),i=i.sibling}function Wa(r){for(r=r.child;r!==null;){var i=r;switch(i.tag){case 0:case 11:case 14:case 15:sa(4,i,i.return),Wa(i);break;case 1:ir(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&ox(i,i.return,l),Wa(i);break;case 27:jl(i.stateNode);case 26:case 5:ir(i,i.return),Wa(i);break;case 22:i.memoizedState===null&&Wa(i);break;case 30:Wa(i);break;default:Wa(i)}r=r.sibling}}function da(r,i,l){for(l=l&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var c=i.alternate,p=r,v=i,O=v.flags;switch(v.tag){case 0:case 11:case 15:da(p,v,l),vl(4,v);break;case 1:if(da(p,v,l),c=v,p=c.stateNode,typeof p.componentDidMount=="function")try{p.componentDidMount()}catch(B){Fe(c,c.return,B)}if(c=v,p=c.updateQueue,p!==null){var C=c.stateNode;try{var D=p.shared.hiddenCallbacks;if(D!==null)for(p.shared.hiddenCallbacks=null,p=0;p<D.length;p++)Gy(D[p],C)}catch(B){Fe(c,c.return,B)}}l&&O&64&&ix(v),yl(v,v.return);break;case 27:cx(v);case 26:case 5:da(p,v,l),l&&c===null&&O&4&&lx(v),yl(v,v.return);break;case 12:da(p,v,l);break;case 13:da(p,v,l),l&&O&4&&px(p,v);break;case 22:v.memoizedState===null&&da(p,v,l),yl(v,v.return);break;case 30:break;default:da(p,v,l)}i=i.sibling}}function mh(r,i){var l=null;r!==null&&r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(l=r.memoizedState.cachePool.pool),r=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(r=i.memoizedState.cachePool.pool),r!==l&&(r!=null&&r.refCount++,l!=null&&rl(l))}function gh(r,i){r=null,i.alternate!==null&&(r=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==r&&(i.refCount++,r!=null&&rl(r))}function or(r,i,l,c){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)vx(r,i,l,c),i=i.sibling}function vx(r,i,l,c){var p=i.flags;switch(i.tag){case 0:case 11:case 15:or(r,i,l,c),p&2048&&vl(9,i);break;case 1:or(r,i,l,c);break;case 3:or(r,i,l,c),p&2048&&(r=null,i.alternate!==null&&(r=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==r&&(i.refCount++,r!=null&&rl(r)));break;case 12:if(p&2048){or(r,i,l,c),r=i.stateNode;try{var v=i.memoizedProps,O=v.id,C=v.onPostCommit;typeof C=="function"&&C(O,i.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(D){Fe(i,i.return,D)}}else or(r,i,l,c);break;case 13:or(r,i,l,c);break;case 23:break;case 22:v=i.stateNode,O=i.alternate,i.memoizedState!==null?v._visibility&2?or(r,i,l,c):bl(r,i):v._visibility&2?or(r,i,l,c):(v._visibility|=2,Vi(r,i,l,c,(i.subtreeFlags&10256)!==0)),p&2048&&mh(O,i);break;case 24:or(r,i,l,c),p&2048&&gh(i.alternate,i);break;default:or(r,i,l,c)}}function Vi(r,i,l,c,p){for(p=p&&(i.subtreeFlags&10256)!==0,i=i.child;i!==null;){var v=r,O=i,C=l,D=c,B=O.flags;switch(O.tag){case 0:case 11:case 15:Vi(v,O,C,D,p),vl(8,O);break;case 23:break;case 22:var Z=O.stateNode;O.memoizedState!==null?Z._visibility&2?Vi(v,O,C,D,p):bl(v,O):(Z._visibility|=2,Vi(v,O,C,D,p)),p&&B&2048&&mh(O.alternate,O);break;case 24:Vi(v,O,C,D,p),p&&B&2048&&gh(O.alternate,O);break;default:Vi(v,O,C,D,p)}i=i.sibling}}function bl(r,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var l=r,c=i,p=c.flags;switch(c.tag){case 22:bl(l,c),p&2048&&mh(c.alternate,c);break;case 24:bl(l,c),p&2048&&gh(c.alternate,c);break;default:bl(l,c)}i=i.sibling}}var xl=8192;function Zi(r){if(r.subtreeFlags&xl)for(r=r.child;r!==null;)yx(r),r=r.sibling}function yx(r){switch(r.tag){case 26:Zi(r),r.flags&xl&&r.memoizedState!==null&&X6(Xn,r.memoizedState,r.memoizedProps);break;case 5:Zi(r);break;case 3:case 4:var i=Xn;Xn=Ec(r.stateNode.containerInfo),Zi(r),Xn=i;break;case 22:r.memoizedState===null&&(i=r.alternate,i!==null&&i.memoizedState!==null?(i=xl,xl=16777216,Zi(r),xl=i):Zi(r));break;default:Zi(r)}}function bx(r){var i=r.alternate;if(i!==null&&(r=i.child,r!==null)){i.child=null;do i=r.sibling,r.sibling=null,r=i;while(r!==null)}}function wl(r){var i=r.deletions;if((r.flags&16)!==0){if(i!==null)for(var l=0;l<i.length;l++){var c=i[l];jt=c,wx(c,r)}bx(r)}if(r.subtreeFlags&10256)for(r=r.child;r!==null;)xx(r),r=r.sibling}function xx(r){switch(r.tag){case 0:case 11:case 15:wl(r),r.flags&2048&&sa(9,r,r.return);break;case 3:wl(r);break;case 12:wl(r);break;case 22:var i=r.stateNode;r.memoizedState!==null&&i._visibility&2&&(r.return===null||r.return.tag!==13)?(i._visibility&=-3,dc(r)):wl(r);break;default:wl(r)}}function dc(r){var i=r.deletions;if((r.flags&16)!==0){if(i!==null)for(var l=0;l<i.length;l++){var c=i[l];jt=c,wx(c,r)}bx(r)}for(r=r.child;r!==null;){switch(i=r,i.tag){case 0:case 11:case 15:sa(8,i,i.return),dc(i);break;case 22:l=i.stateNode,l._visibility&2&&(l._visibility&=-3,dc(i));break;default:dc(i)}r=r.sibling}}function wx(r,i){for(;jt!==null;){var l=jt;switch(l.tag){case 0:case 11:case 15:sa(8,l,i);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var c=l.memoizedState.cachePool.pool;c!=null&&c.refCount++}break;case 24:rl(l.memoizedState.cache)}if(c=l.child,c!==null)c.return=l,jt=c;else e:for(l=r;jt!==null;){c=jt;var p=c.sibling,v=c.return;if(dx(c),c===l){jt=null;break e}if(p!==null){p.return=v,jt=p;break e}jt=v}}}var c6={getCacheForType:function(r){var i=Yt(yt),l=i.data.get(r);return l===void 0&&(l=r(),i.data.set(r,l)),l}},s6=typeof WeakMap=="function"?WeakMap:Map,Ge=0,et=null,De=null,Ne=0,Ke=0,pn=null,ha=!1,Qi=!1,vh=!1,Mr=0,ct=0,pa=0,Ja=0,yh=0,zn=0,Fi=0,Sl=null,rn=null,bh=!1,xh=0,hc=1/0,pc=null,ma=null,Rt=0,ga=null,Wi=null,Ji=0,wh=0,Sh=null,Sx=null,Al=0,Ah=null;function mn(){if((Ge&2)!==0&&Ne!==0)return Ne&-Ne;if($.T!==null){var r=Bi;return r!==0?r:kh()}return $0()}function Ax(){zn===0&&(zn=(Ne&536870912)===0||Ie?P0():536870912);var r=_n.current;return r!==null&&(r.flags|=32),zn}function gn(r,i,l){(r===et&&(Ke===2||Ke===9)||r.cancelPendingCommit!==null)&&(eo(r,0),va(r,Ne,zn,!1)),Io(r,l),((Ge&2)===0||r!==et)&&(r===et&&((Ge&2)===0&&(Ja|=l),ct===4&&va(r,Ne,zn,!1)),lr(r))}function Ex(r,i,l){if((Ge&6)!==0)throw Error(a(327));var c=!l&&(i&124)===0&&(i&r.expiredLanes)===0||La(r,i),p=c?h6(r,i):Th(r,i,!0),v=c;do{if(p===0){Qi&&!c&&va(r,i,0,!1);break}else{if(l=r.current.alternate,v&&!f6(l)){p=Th(r,i,!1),v=!1;continue}if(p===2){if(v=i,r.errorRecoveryDisabledLanes&v)var O=0;else O=r.pendingLanes&-536870913,O=O!==0?O:O&536870912?536870912:0;if(O!==0){i=O;e:{var C=r;p=Sl;var D=C.current.memoizedState.isDehydrated;if(D&&(eo(C,O).flags|=256),O=Th(C,O,!1),O!==2){if(vh&&!D){C.errorRecoveryDisabledLanes|=v,Ja|=v,p=4;break e}v=rn,rn=p,v!==null&&(rn===null?rn=v:rn.push.apply(rn,v))}p=O}if(v=!1,p!==2)continue}}if(p===1){eo(r,0),va(r,i,0,!0);break}e:{switch(c=r,v=p,v){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:va(c,i,zn,!ha);break e;case 2:rn=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(p=xh+300-re(),10<p)){if(va(c,i,zn,!ha),Gn(c,0,!0)!==0)break e;c.timeoutHandle=Jx(Ox.bind(null,c,l,rn,pc,bh,i,zn,Ja,Fi,ha,v,2,-0,0),p);break e}Ox(c,l,rn,pc,bh,i,zn,Ja,Fi,ha,v,0,-0,0)}}break}while(!0);lr(r)}function Ox(r,i,l,c,p,v,O,C,D,B,Z,ee,I,H){if(r.timeoutHandle=-1,ee=i.subtreeFlags,(ee&8192||(ee&16785408)===16785408)&&(kl={stylesheets:null,count:0,unsuspend:K6},yx(i),ee=V6(),ee!==null)){r.cancelPendingCommit=ee(_x.bind(null,r,i,v,l,c,p,O,C,D,Z,1,I,H)),va(r,v,O,!B);return}_x(r,i,v,l,c,p,O,C,D)}function f6(r){for(var i=r;;){var l=i.tag;if((l===0||l===11||l===15)&&i.flags&16384&&(l=i.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var c=0;c<l.length;c++){var p=l[c],v=p.getSnapshot;p=p.value;try{if(!sn(v(),p))return!1}catch{return!1}}if(l=i.child,i.subtreeFlags&16384&&l!==null)l.return=i,i=l;else{if(i===r)break;for(;i.sibling===null;){if(i.return===null||i.return===r)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function va(r,i,l,c){i&=~yh,i&=~Ja,r.suspendedLanes|=i,r.pingedLanes&=~i,c&&(r.warmLanes|=i),c=r.expirationTimes;for(var p=i;0<p;){var v=31-pt(p),O=1<<v;c[v]=-1,p&=~O}l!==0&&R0(r,l,i)}function mc(){return(Ge&6)===0?(El(0),!1):!0}function Eh(){if(De!==null){if(Ke===0)var r=De.return;else r=De,wr=Xa=null,Id(r),Ki=null,pl=0,r=De;for(;r!==null;)ax(r.alternate,r),r=r.return;De=null}}function eo(r,i){var l=r.timeoutHandle;l!==-1&&(r.timeoutHandle=-1,M6(l)),l=r.cancelPendingCommit,l!==null&&(r.cancelPendingCommit=null,l()),Eh(),et=r,De=l=yr(r.current,null),Ne=i,Ke=0,pn=null,ha=!1,Qi=La(r,i),vh=!1,Fi=zn=yh=Ja=pa=ct=0,rn=Sl=null,bh=!1,(i&8)!==0&&(i|=i&32);var c=r.entangledLanes;if(c!==0)for(r=r.entanglements,c&=i;0<c;){var p=31-pt(c),v=1<<p;i|=r[p],c&=~v}return Mr=i,Lu(),l}function Tx(r,i){Me=null,$.H=nc,i===il||i===Ku?(i=Hy(),Ke=3):i===By?(i=Hy(),Ke=4):Ke=i===Yb?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,pn=i,De===null&&(ct=1,lc(r,Cn(i,r.current)))}function jx(){var r=$.H;return $.H=nc,r===null?nc:r}function Cx(){var r=$.A;return $.A=c6,r}function Oh(){ct=4,ha||(Ne&4194048)!==Ne&&_n.current!==null||(Qi=!0),(pa&134217727)===0&&(Ja&134217727)===0||et===null||va(et,Ne,zn,!1)}function Th(r,i,l){var c=Ge;Ge|=2;var p=jx(),v=Cx();(et!==r||Ne!==i)&&(pc=null,eo(r,i)),i=!1;var O=ct;e:do try{if(Ke!==0&&De!==null){var C=De,D=pn;switch(Ke){case 8:Eh(),O=6;break e;case 3:case 2:case 9:case 6:_n.current===null&&(i=!0);var B=Ke;if(Ke=0,pn=null,to(r,C,D,B),l&&Qi){O=0;break e}break;default:B=Ke,Ke=0,pn=null,to(r,C,D,B)}}d6(),O=ct;break}catch(Z){Tx(r,Z)}while(!0);return i&&r.shellSuspendCounter++,wr=Xa=null,Ge=c,$.H=p,$.A=v,De===null&&(et=null,Ne=0,Lu()),O}function d6(){for(;De!==null;)Mx(De)}function h6(r,i){var l=Ge;Ge|=2;var c=jx(),p=Cx();et!==r||Ne!==i?(pc=null,hc=re()+500,eo(r,i)):Qi=La(r,i);e:do try{if(Ke!==0&&De!==null){i=De;var v=pn;t:switch(Ke){case 1:Ke=0,pn=null,to(r,i,v,1);break;case 2:case 9:if(Iy(v)){Ke=0,pn=null,kx(i);break}i=function(){Ke!==2&&Ke!==9||et!==r||(Ke=7),lr(r)},v.then(i,i);break e;case 3:Ke=7;break e;case 4:Ke=5;break e;case 7:Iy(v)?(Ke=0,pn=null,kx(i)):(Ke=0,pn=null,to(r,i,v,7));break;case 5:var O=null;switch(De.tag){case 26:O=De.memoizedState;case 5:case 27:var C=De;if(!O||f1(O)){Ke=0,pn=null;var D=C.sibling;if(D!==null)De=D;else{var B=C.return;B!==null?(De=B,gc(B)):De=null}break t}}Ke=0,pn=null,to(r,i,v,5);break;case 6:Ke=0,pn=null,to(r,i,v,6);break;case 8:Eh(),ct=6;break e;default:throw Error(a(462))}}p6();break}catch(Z){Tx(r,Z)}while(!0);return wr=Xa=null,$.H=c,$.A=p,Ge=l,De!==null?0:(et=null,Ne=0,Lu(),ct)}function p6(){for(;De!==null&&!V();)Mx(De)}function Mx(r){var i=nx(r.alternate,r,Mr);r.memoizedProps=r.pendingProps,i===null?gc(r):De=i}function kx(r){var i=r,l=i.alternate;switch(i.tag){case 15:case 0:i=Qb(l,i,i.pendingProps,i.type,void 0,Ne);break;case 11:i=Qb(l,i,i.pendingProps,i.type.render,i.ref,Ne);break;case 5:Id(i);default:ax(l,i),i=De=Dy(i,Mr),i=nx(l,i,Mr)}r.memoizedProps=r.pendingProps,i===null?gc(r):De=i}function to(r,i,l,c){wr=Xa=null,Id(i),Ki=null,pl=0;var p=i.return;try{if(r6(r,p,i,l,Ne)){ct=1,lc(r,Cn(l,r.current)),De=null;return}}catch(v){if(p!==null)throw De=p,v;ct=1,lc(r,Cn(l,r.current)),De=null;return}i.flags&32768?(Ie||c===1?r=!0:Qi||(Ne&536870912)!==0?r=!1:(ha=r=!0,(c===2||c===9||c===3||c===6)&&(c=_n.current,c!==null&&c.tag===13&&(c.flags|=16384))),Dx(i,r)):gc(i)}function gc(r){var i=r;do{if((i.flags&32768)!==0){Dx(i,ha);return}r=i.return;var l=i6(i.alternate,i,Mr);if(l!==null){De=l;return}if(i=i.sibling,i!==null){De=i;return}De=i=r}while(i!==null);ct===0&&(ct=5)}function Dx(r,i){do{var l=o6(r.alternate,r);if(l!==null){l.flags&=32767,De=l;return}if(l=r.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!i&&(r=r.sibling,r!==null)){De=r;return}De=r=l}while(r!==null);ct=6,De=null}function _x(r,i,l,c,p,v,O,C,D){r.cancelPendingCommit=null;do vc();while(Rt!==0);if((Ge&6)!==0)throw Error(a(327));if(i!==null){if(i===r.current)throw Error(a(177));if(v=i.lanes|i.childLanes,v|=gd,KC(r,l,v,O,C,D),r===et&&(De=et=null,Ne=0),Wi=i,ga=r,Ji=l,wh=v,Sh=p,Sx=c,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(r.callbackNode=null,r.callbackPriority=0,y6(Ce,function(){return Lx(),null})):(r.callbackNode=null,r.callbackPriority=0),c=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||c){c=$.T,$.T=null,p=X.p,X.p=2,O=Ge,Ge|=4;try{l6(r,i,l)}finally{Ge=O,X.p=p,$.T=c}}Rt=1,zx(),Px(),Nx()}}function zx(){if(Rt===1){Rt=0;var r=ga,i=Wi,l=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||l){l=$.T,$.T=null;var c=X.p;X.p=2;var p=Ge;Ge|=4;try{mx(i,r);var v=$h,O=wy(r.containerInfo),C=v.focusedElem,D=v.selectionRange;if(O!==C&&C&&C.ownerDocument&&xy(C.ownerDocument.documentElement,C)){if(D!==null&&fd(C)){var B=D.start,Z=D.end;if(Z===void 0&&(Z=B),"selectionStart"in C)C.selectionStart=B,C.selectionEnd=Math.min(Z,C.value.length);else{var ee=C.ownerDocument||document,I=ee&&ee.defaultView||window;if(I.getSelection){var H=I.getSelection(),Ae=C.textContent.length,be=Math.min(D.start,Ae),Qe=D.end===void 0?be:Math.min(D.end,Ae);!H.extend&&be>Qe&&(O=Qe,Qe=be,be=O);var R=by(C,be),z=by(C,Qe);if(R&&z&&(H.rangeCount!==1||H.anchorNode!==R.node||H.anchorOffset!==R.offset||H.focusNode!==z.node||H.focusOffset!==z.offset)){var U=ee.createRange();U.setStart(R.node,R.offset),H.removeAllRanges(),be>Qe?(H.addRange(U),H.extend(z.node,z.offset)):(U.setEnd(z.node,z.offset),H.addRange(U))}}}}for(ee=[],H=C;H=H.parentNode;)H.nodeType===1&&ee.push({element:H,left:H.scrollLeft,top:H.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<ee.length;C++){var F=ee[C];F.element.scrollLeft=F.left,F.element.scrollTop=F.top}}Mc=!!Lh,$h=Lh=null}finally{Ge=p,X.p=c,$.T=l}}r.current=i,Rt=2}}function Px(){if(Rt===2){Rt=0;var r=ga,i=Wi,l=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||l){l=$.T,$.T=null;var c=X.p;X.p=2;var p=Ge;Ge|=4;try{fx(r,i.alternate,i)}finally{Ge=p,X.p=c,$.T=l}}Rt=3}}function Nx(){if(Rt===4||Rt===3){Rt=0,ie();var r=ga,i=Wi,l=Ji,c=Sx;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?Rt=5:(Rt=0,Wi=ga=null,Rx(r,r.pendingLanes));var p=r.pendingLanes;if(p===0&&(ma=null),Yf(l),i=i.stateNode,Pe&&typeof Pe.onCommitFiberRoot=="function")try{Pe.onCommitFiberRoot(Ye,i,void 0,(i.current.flags&128)===128)}catch{}if(c!==null){i=$.T,p=X.p,X.p=2,$.T=null;try{for(var v=r.onRecoverableError,O=0;O<c.length;O++){var C=c[O];v(C.value,{componentStack:C.stack})}}finally{$.T=i,X.p=p}}(Ji&3)!==0&&vc(),lr(r),p=r.pendingLanes,(l&4194090)!==0&&(p&42)!==0?r===Ah?Al++:(Al=0,Ah=r):Al=0,El(0)}}function Rx(r,i){(r.pooledCacheLanes&=i)===0&&(i=r.pooledCache,i!=null&&(r.pooledCache=null,rl(i)))}function vc(r){return zx(),Px(),Nx(),Lx()}function Lx(){if(Rt!==5)return!1;var r=ga,i=wh;wh=0;var l=Yf(Ji),c=$.T,p=X.p;try{X.p=32>l?32:l,$.T=null,l=Sh,Sh=null;var v=ga,O=Ji;if(Rt=0,Wi=ga=null,Ji=0,(Ge&6)!==0)throw Error(a(331));var C=Ge;if(Ge|=4,xx(v.current),vx(v,v.current,O,l),Ge=C,El(0,!1),Pe&&typeof Pe.onPostCommitFiberRoot=="function")try{Pe.onPostCommitFiberRoot(Ye,v)}catch{}return!0}finally{X.p=p,$.T=c,Rx(r,i)}}function $x(r,i,l){i=Cn(l,i),i=th(r.stateNode,i,2),r=oa(r,i,2),r!==null&&(Io(r,2),lr(r))}function Fe(r,i,l){if(r.tag===3)$x(r,r,l);else for(;i!==null;){if(i.tag===3){$x(i,r,l);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(ma===null||!ma.has(c))){r=Cn(l,r),l=qb(2),c=oa(i,l,2),c!==null&&(Hb(l,c,i,r),Io(c,2),lr(c));break}}i=i.return}}function jh(r,i,l){var c=r.pingCache;if(c===null){c=r.pingCache=new s6;var p=new Set;c.set(i,p)}else p=c.get(i),p===void 0&&(p=new Set,c.set(i,p));p.has(l)||(vh=!0,p.add(l),r=m6.bind(null,r,i,l),i.then(r,r))}function m6(r,i,l){var c=r.pingCache;c!==null&&c.delete(i),r.pingedLanes|=r.suspendedLanes&l,r.warmLanes&=~l,et===r&&(Ne&l)===l&&(ct===4||ct===3&&(Ne&62914560)===Ne&&300>re()-xh?(Ge&2)===0&&eo(r,0):yh|=l,Fi===Ne&&(Fi=0)),lr(r)}function Ux(r,i){i===0&&(i=N0()),r=Ri(r,i),r!==null&&(Io(r,i),lr(r))}function g6(r){var i=r.memoizedState,l=0;i!==null&&(l=i.retryLane),Ux(r,l)}function v6(r,i){var l=0;switch(r.tag){case 13:var c=r.stateNode,p=r.memoizedState;p!==null&&(l=p.retryLane);break;case 19:c=r.stateNode;break;case 22:c=r.stateNode._retryCache;break;default:throw Error(a(314))}c!==null&&c.delete(i),Ux(r,l)}function y6(r,i){return K(r,i)}var yc=null,no=null,Ch=!1,bc=!1,Mh=!1,ei=0;function lr(r){r!==no&&r.next===null&&(no===null?yc=no=r:no=no.next=r),bc=!0,Ch||(Ch=!0,x6())}function El(r,i){if(!Mh&&bc){Mh=!0;do for(var l=!1,c=yc;c!==null;){if(r!==0){var p=c.pendingLanes;if(p===0)var v=0;else{var O=c.suspendedLanes,C=c.pingedLanes;v=(1<<31-pt(42|r)+1)-1,v&=p&~(O&~C),v=v&201326741?v&201326741|1:v?v|2:0}v!==0&&(l=!0,Hx(c,v))}else v=Ne,v=Gn(c,c===et?v:0,c.cancelPendingCommit!==null||c.timeoutHandle!==-1),(v&3)===0||La(c,v)||(l=!0,Hx(c,v));c=c.next}while(l);Mh=!1}}function b6(){Bx()}function Bx(){bc=Ch=!1;var r=0;ei!==0&&(C6()&&(r=ei),ei=0);for(var i=re(),l=null,c=yc;c!==null;){var p=c.next,v=Ix(c,i);v===0?(c.next=null,l===null?yc=p:l.next=p,p===null&&(no=l)):(l=c,(r!==0||(v&3)!==0)&&(bc=!0)),c=p}El(r)}function Ix(r,i){for(var l=r.suspendedLanes,c=r.pingedLanes,p=r.expirationTimes,v=r.pendingLanes&-62914561;0<v;){var O=31-pt(v),C=1<<O,D=p[O];D===-1?((C&l)===0||(C&c)!==0)&&(p[O]=Bo(C,i)):D<=i&&(r.expiredLanes|=C),v&=~C}if(i=et,l=Ne,l=Gn(r,r===i?l:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),c=r.callbackNode,l===0||r===i&&(Ke===2||Ke===9)||r.cancelPendingCommit!==null)return c!==null&&c!==null&&ne(c),r.callbackNode=null,r.callbackPriority=0;if((l&3)===0||La(r,l)){if(i=l&-l,i===r.callbackPriority)return i;switch(c!==null&&ne(c),Yf(l)){case 2:case 8:l=he;break;case 32:l=Ce;break;case 268435456:l=ze;break;default:l=Ce}return c=qx.bind(null,r),l=K(l,c),r.callbackPriority=i,r.callbackNode=l,i}return c!==null&&c!==null&&ne(c),r.callbackPriority=2,r.callbackNode=null,2}function qx(r,i){if(Rt!==0&&Rt!==5)return r.callbackNode=null,r.callbackPriority=0,null;var l=r.callbackNode;if(vc()&&r.callbackNode!==l)return null;var c=Ne;return c=Gn(r,r===et?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),c===0?null:(Ex(r,c,i),Ix(r,re()),r.callbackNode!=null&&r.callbackNode===l?qx.bind(null,r):null)}function Hx(r,i){if(vc())return null;Ex(r,i,!0)}function x6(){k6(function(){(Ge&6)!==0?K(de,b6):Bx()})}function kh(){return ei===0&&(ei=P0()),ei}function Yx(r){return r==null||typeof r=="symbol"||typeof r=="boolean"?null:typeof r=="function"?r:ku(""+r)}function Gx(r,i){var l=i.ownerDocument.createElement("input");return l.name=i.name,l.value=i.value,r.id&&l.setAttribute("form",r.id),i.parentNode.insertBefore(l,i),r=new FormData(r),l.parentNode.removeChild(l),r}function w6(r,i,l,c,p){if(i==="submit"&&l&&l.stateNode===p){var v=Yx((p[Jt]||null).action),O=c.submitter;O&&(i=(i=O[Jt]||null)?Yx(i.formAction):O.getAttribute("formAction"),i!==null&&(v=i,O=null));var C=new Pu("action","action",null,c,p);r.push({event:C,listeners:[{instance:null,listener:function(){if(c.defaultPrevented){if(ei!==0){var D=O?Gx(p,O):new FormData(p);Qd(l,{pending:!0,data:D,method:p.method,action:v},null,D)}}else typeof v=="function"&&(C.preventDefault(),D=O?Gx(p,O):new FormData(p),Qd(l,{pending:!0,data:D,method:p.method,action:v},v,D))},currentTarget:p}]})}}for(var Dh=0;Dh<md.length;Dh++){var _h=md[Dh],S6=_h.toLowerCase(),A6=_h[0].toUpperCase()+_h.slice(1);Kn(S6,"on"+A6)}Kn(Ey,"onAnimationEnd"),Kn(Oy,"onAnimationIteration"),Kn(Ty,"onAnimationStart"),Kn("dblclick","onDoubleClick"),Kn("focusin","onFocus"),Kn("focusout","onBlur"),Kn(BM,"onTransitionRun"),Kn(IM,"onTransitionStart"),Kn(qM,"onTransitionCancel"),Kn(jy,"onTransitionEnd"),Ti("onMouseEnter",["mouseout","mouseover"]),Ti("onMouseLeave",["mouseout","mouseover"]),Ti("onPointerEnter",["pointerout","pointerover"]),Ti("onPointerLeave",["pointerout","pointerover"]),$a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),$a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),$a("onBeforeInput",["compositionend","keypress","textInput","paste"]),$a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),$a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),$a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ol="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),E6=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ol));function Kx(r,i){i=(i&4)!==0;for(var l=0;l<r.length;l++){var c=r[l],p=c.event;c=c.listeners;e:{var v=void 0;if(i)for(var O=c.length-1;0<=O;O--){var C=c[O],D=C.instance,B=C.currentTarget;if(C=C.listener,D!==v&&p.isPropagationStopped())break e;v=C,p.currentTarget=B;try{v(p)}catch(Z){oc(Z)}p.currentTarget=null,v=D}else for(O=0;O<c.length;O++){if(C=c[O],D=C.instance,B=C.currentTarget,C=C.listener,D!==v&&p.isPropagationStopped())break e;v=C,p.currentTarget=B;try{v(p)}catch(Z){oc(Z)}p.currentTarget=null,v=D}}}}function _e(r,i){var l=i[Gf];l===void 0&&(l=i[Gf]=new Set);var c=r+"__bubble";l.has(c)||(Xx(i,r,2,!1),l.add(c))}function zh(r,i,l){var c=0;i&&(c|=4),Xx(l,r,c,i)}var xc="_reactListening"+Math.random().toString(36).slice(2);function Ph(r){if(!r[xc]){r[xc]=!0,B0.forEach(function(l){l!=="selectionchange"&&(E6.has(l)||zh(l,!1,r),zh(l,!0,r))});var i=r.nodeType===9?r:r.ownerDocument;i===null||i[xc]||(i[xc]=!0,zh("selectionchange",!1,i))}}function Xx(r,i,l,c){switch(v1(i)){case 2:var p=F6;break;case 8:p=W6;break;default:p=Vh}l=p.bind(null,i,l,r),p=void 0,!nd||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(p=!0),c?p!==void 0?r.addEventListener(i,l,{capture:!0,passive:p}):r.addEventListener(i,l,!0):p!==void 0?r.addEventListener(i,l,{passive:p}):r.addEventListener(i,l,!1)}function Nh(r,i,l,c,p){var v=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var O=c.tag;if(O===3||O===4){var C=c.stateNode.containerInfo;if(C===p)break;if(O===4)for(O=c.return;O!==null;){var D=O.tag;if((D===3||D===4)&&O.stateNode.containerInfo===p)return;O=O.return}for(;C!==null;){if(O=Ai(C),O===null)return;if(D=O.tag,D===5||D===6||D===26||D===27){c=v=O;continue e}C=C.parentNode}}c=c.return}ey(function(){var B=v,Z=ed(l),ee=[];e:{var I=Cy.get(r);if(I!==void 0){var H=Pu,Ae=r;switch(r){case"keypress":if(_u(l)===0)break e;case"keydown":case"keyup":H=yM;break;case"focusin":Ae="focus",H=od;break;case"focusout":Ae="blur",H=od;break;case"beforeblur":case"afterblur":H=od;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":H=ry;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":H=oM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":H=wM;break;case Ey:case Oy:case Ty:H=cM;break;case jy:H=AM;break;case"scroll":case"scrollend":H=aM;break;case"wheel":H=OM;break;case"copy":case"cut":case"paste":H=fM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":H=iy;break;case"toggle":case"beforetoggle":H=jM}var be=(i&4)!==0,Qe=!be&&(r==="scroll"||r==="scrollend"),R=be?I!==null?I+"Capture":null:I;be=[];for(var z=B,U;z!==null;){var F=z;if(U=F.stateNode,F=F.tag,F!==5&&F!==26&&F!==27||U===null||R===null||(F=Yo(z,R),F!=null&&be.push(Tl(z,F,U))),Qe)break;z=z.return}0<be.length&&(I=new H(I,Ae,null,l,Z),ee.push({event:I,listeners:be}))}}if((i&7)===0){e:{if(I=r==="mouseover"||r==="pointerover",H=r==="mouseout"||r==="pointerout",I&&l!==Jf&&(Ae=l.relatedTarget||l.fromElement)&&(Ai(Ae)||Ae[Si]))break e;if((H||I)&&(I=Z.window===Z?Z:(I=Z.ownerDocument)?I.defaultView||I.parentWindow:window,H?(Ae=l.relatedTarget||l.toElement,H=B,Ae=Ae?Ai(Ae):null,Ae!==null&&(Qe=u(Ae),be=Ae.tag,Ae!==Qe||be!==5&&be!==27&&be!==6)&&(Ae=null)):(H=null,Ae=B),H!==Ae)){if(be=ry,F="onMouseLeave",R="onMouseEnter",z="mouse",(r==="pointerout"||r==="pointerover")&&(be=iy,F="onPointerLeave",R="onPointerEnter",z="pointer"),Qe=H==null?I:Ho(H),U=Ae==null?I:Ho(Ae),I=new be(F,z+"leave",H,l,Z),I.target=Qe,I.relatedTarget=U,F=null,Ai(Z)===B&&(be=new be(R,z+"enter",Ae,l,Z),be.target=U,be.relatedTarget=Qe,F=be),Qe=F,H&&Ae)t:{for(be=H,R=Ae,z=0,U=be;U;U=ro(U))z++;for(U=0,F=R;F;F=ro(F))U++;for(;0<z-U;)be=ro(be),z--;for(;0<U-z;)R=ro(R),U--;for(;z--;){if(be===R||R!==null&&be===R.alternate)break t;be=ro(be),R=ro(R)}be=null}else be=null;H!==null&&Vx(ee,I,H,be,!1),Ae!==null&&Qe!==null&&Vx(ee,Qe,Ae,be,!0)}}e:{if(I=B?Ho(B):window,H=I.nodeName&&I.nodeName.toLowerCase(),H==="select"||H==="input"&&I.type==="file")var se=hy;else if(fy(I))if(py)se=LM;else{se=NM;var ke=PM}else H=I.nodeName,!H||H.toLowerCase()!=="input"||I.type!=="checkbox"&&I.type!=="radio"?B&&Wf(B.elementType)&&(se=hy):se=RM;if(se&&(se=se(r,B))){dy(ee,se,l,Z);break e}ke&&ke(r,I,B),r==="focusout"&&B&&I.type==="number"&&B.memoizedProps.value!=null&&Ff(I,"number",I.value)}switch(ke=B?Ho(B):window,r){case"focusin":(fy(ke)||ke.contentEditable==="true")&&(zi=ke,dd=B,Wo=null);break;case"focusout":Wo=dd=zi=null;break;case"mousedown":hd=!0;break;case"contextmenu":case"mouseup":case"dragend":hd=!1,Sy(ee,l,Z);break;case"selectionchange":if(UM)break;case"keydown":case"keyup":Sy(ee,l,Z)}var pe;if(ud)e:{switch(r){case"compositionstart":var xe="onCompositionStart";break e;case"compositionend":xe="onCompositionEnd";break e;case"compositionupdate":xe="onCompositionUpdate";break e}xe=void 0}else _i?cy(r,l)&&(xe="onCompositionEnd"):r==="keydown"&&l.keyCode===229&&(xe="onCompositionStart");xe&&(oy&&l.locale!=="ko"&&(_i||xe!=="onCompositionStart"?xe==="onCompositionEnd"&&_i&&(pe=ty()):(na=Z,rd="value"in na?na.value:na.textContent,_i=!0)),ke=wc(B,xe),0<ke.length&&(xe=new ay(xe,r,null,l,Z),ee.push({event:xe,listeners:ke}),pe?xe.data=pe:(pe=sy(l),pe!==null&&(xe.data=pe)))),(pe=MM?kM(r,l):DM(r,l))&&(xe=wc(B,"onBeforeInput"),0<xe.length&&(ke=new ay("onBeforeInput","beforeinput",null,l,Z),ee.push({event:ke,listeners:xe}),ke.data=pe)),w6(ee,r,B,l,Z)}Kx(ee,i)})}function Tl(r,i,l){return{instance:r,listener:i,currentTarget:l}}function wc(r,i){for(var l=i+"Capture",c=[];r!==null;){var p=r,v=p.stateNode;if(p=p.tag,p!==5&&p!==26&&p!==27||v===null||(p=Yo(r,l),p!=null&&c.unshift(Tl(r,p,v)),p=Yo(r,i),p!=null&&c.push(Tl(r,p,v))),r.tag===3)return c;r=r.return}return[]}function ro(r){if(r===null)return null;do r=r.return;while(r&&r.tag!==5&&r.tag!==27);return r||null}function Vx(r,i,l,c,p){for(var v=i._reactName,O=[];l!==null&&l!==c;){var C=l,D=C.alternate,B=C.stateNode;if(C=C.tag,D!==null&&D===c)break;C!==5&&C!==26&&C!==27||B===null||(D=B,p?(B=Yo(l,v),B!=null&&O.unshift(Tl(l,B,D))):p||(B=Yo(l,v),B!=null&&O.push(Tl(l,B,D)))),l=l.return}O.length!==0&&r.push({event:i,listeners:O})}var O6=/\r\n?/g,T6=/\u0000|\uFFFD/g;function Zx(r){return(typeof r=="string"?r:""+r).replace(O6,`
`).replace(T6,"")}function Qx(r,i){return i=Zx(i),Zx(r)===i}function Sc(){}function Ze(r,i,l,c,p,v){switch(l){case"children":typeof c=="string"?i==="body"||i==="textarea"&&c===""||Mi(r,c):(typeof c=="number"||typeof c=="bigint")&&i!=="body"&&Mi(r,""+c);break;case"className":ju(r,"class",c);break;case"tabIndex":ju(r,"tabindex",c);break;case"dir":case"role":case"viewBox":case"width":case"height":ju(r,l,c);break;case"style":W0(r,c,v);break;case"data":if(i!=="object"){ju(r,"data",c);break}case"src":case"href":if(c===""&&(i!=="a"||l!=="href")){r.removeAttribute(l);break}if(c==null||typeof c=="function"||typeof c=="symbol"||typeof c=="boolean"){r.removeAttribute(l);break}c=ku(""+c),r.setAttribute(l,c);break;case"action":case"formAction":if(typeof c=="function"){r.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof v=="function"&&(l==="formAction"?(i!=="input"&&Ze(r,i,"name",p.name,p,null),Ze(r,i,"formEncType",p.formEncType,p,null),Ze(r,i,"formMethod",p.formMethod,p,null),Ze(r,i,"formTarget",p.formTarget,p,null)):(Ze(r,i,"encType",p.encType,p,null),Ze(r,i,"method",p.method,p,null),Ze(r,i,"target",p.target,p,null)));if(c==null||typeof c=="symbol"||typeof c=="boolean"){r.removeAttribute(l);break}c=ku(""+c),r.setAttribute(l,c);break;case"onClick":c!=null&&(r.onclick=Sc);break;case"onScroll":c!=null&&_e("scroll",r);break;case"onScrollEnd":c!=null&&_e("scrollend",r);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(a(61));if(l=c.__html,l!=null){if(p.children!=null)throw Error(a(60));r.innerHTML=l}}break;case"multiple":r.multiple=c&&typeof c!="function"&&typeof c!="symbol";break;case"muted":r.muted=c&&typeof c!="function"&&typeof c!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(c==null||typeof c=="function"||typeof c=="boolean"||typeof c=="symbol"){r.removeAttribute("xlink:href");break}l=ku(""+c),r.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":c!=null&&typeof c!="function"&&typeof c!="symbol"?r.setAttribute(l,""+c):r.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":c&&typeof c!="function"&&typeof c!="symbol"?r.setAttribute(l,""):r.removeAttribute(l);break;case"capture":case"download":c===!0?r.setAttribute(l,""):c!==!1&&c!=null&&typeof c!="function"&&typeof c!="symbol"?r.setAttribute(l,c):r.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":c!=null&&typeof c!="function"&&typeof c!="symbol"&&!isNaN(c)&&1<=c?r.setAttribute(l,c):r.removeAttribute(l);break;case"rowSpan":case"start":c==null||typeof c=="function"||typeof c=="symbol"||isNaN(c)?r.removeAttribute(l):r.setAttribute(l,c);break;case"popover":_e("beforetoggle",r),_e("toggle",r),Tu(r,"popover",c);break;case"xlinkActuate":gr(r,"http://www.w3.org/1999/xlink","xlink:actuate",c);break;case"xlinkArcrole":gr(r,"http://www.w3.org/1999/xlink","xlink:arcrole",c);break;case"xlinkRole":gr(r,"http://www.w3.org/1999/xlink","xlink:role",c);break;case"xlinkShow":gr(r,"http://www.w3.org/1999/xlink","xlink:show",c);break;case"xlinkTitle":gr(r,"http://www.w3.org/1999/xlink","xlink:title",c);break;case"xlinkType":gr(r,"http://www.w3.org/1999/xlink","xlink:type",c);break;case"xmlBase":gr(r,"http://www.w3.org/XML/1998/namespace","xml:base",c);break;case"xmlLang":gr(r,"http://www.w3.org/XML/1998/namespace","xml:lang",c);break;case"xmlSpace":gr(r,"http://www.w3.org/XML/1998/namespace","xml:space",c);break;case"is":Tu(r,"is",c);break;case"innerText":case"textContent":break;default:(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")&&(l=nM.get(l)||l,Tu(r,l,c))}}function Rh(r,i,l,c,p,v){switch(l){case"style":W0(r,c,v);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(a(61));if(l=c.__html,l!=null){if(p.children!=null)throw Error(a(60));r.innerHTML=l}}break;case"children":typeof c=="string"?Mi(r,c):(typeof c=="number"||typeof c=="bigint")&&Mi(r,""+c);break;case"onScroll":c!=null&&_e("scroll",r);break;case"onScrollEnd":c!=null&&_e("scrollend",r);break;case"onClick":c!=null&&(r.onclick=Sc);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!I0.hasOwnProperty(l))e:{if(l[0]==="o"&&l[1]==="n"&&(p=l.endsWith("Capture"),i=l.slice(2,p?l.length-7:void 0),v=r[Jt]||null,v=v!=null?v[l]:null,typeof v=="function"&&r.removeEventListener(i,v,p),typeof c=="function")){typeof v!="function"&&v!==null&&(l in r?r[l]=null:r.hasAttribute(l)&&r.removeAttribute(l)),r.addEventListener(i,c,p);break e}l in r?r[l]=c:c===!0?r.setAttribute(l,""):Tu(r,l,c)}}}function Lt(r,i,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":_e("error",r),_e("load",r);var c=!1,p=!1,v;for(v in l)if(l.hasOwnProperty(v)){var O=l[v];if(O!=null)switch(v){case"src":c=!0;break;case"srcSet":p=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Ze(r,i,v,O,l,null)}}p&&Ze(r,i,"srcSet",l.srcSet,l,null),c&&Ze(r,i,"src",l.src,l,null);return;case"input":_e("invalid",r);var C=v=O=p=null,D=null,B=null;for(c in l)if(l.hasOwnProperty(c)){var Z=l[c];if(Z!=null)switch(c){case"name":p=Z;break;case"type":O=Z;break;case"checked":D=Z;break;case"defaultChecked":B=Z;break;case"value":v=Z;break;case"defaultValue":C=Z;break;case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(a(137,i));break;default:Ze(r,i,c,Z,l,null)}}V0(r,v,C,D,B,O,p,!1),Cu(r);return;case"select":_e("invalid",r),c=O=v=null;for(p in l)if(l.hasOwnProperty(p)&&(C=l[p],C!=null))switch(p){case"value":v=C;break;case"defaultValue":O=C;break;case"multiple":c=C;default:Ze(r,i,p,C,l,null)}i=v,l=O,r.multiple=!!c,i!=null?Ci(r,!!c,i,!1):l!=null&&Ci(r,!!c,l,!0);return;case"textarea":_e("invalid",r),v=p=c=null;for(O in l)if(l.hasOwnProperty(O)&&(C=l[O],C!=null))switch(O){case"value":c=C;break;case"defaultValue":p=C;break;case"children":v=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(a(91));break;default:Ze(r,i,O,C,l,null)}Q0(r,c,p,v),Cu(r);return;case"option":for(D in l)if(l.hasOwnProperty(D)&&(c=l[D],c!=null))switch(D){case"selected":r.selected=c&&typeof c!="function"&&typeof c!="symbol";break;default:Ze(r,i,D,c,l,null)}return;case"dialog":_e("beforetoggle",r),_e("toggle",r),_e("cancel",r),_e("close",r);break;case"iframe":case"object":_e("load",r);break;case"video":case"audio":for(c=0;c<Ol.length;c++)_e(Ol[c],r);break;case"image":_e("error",r),_e("load",r);break;case"details":_e("toggle",r);break;case"embed":case"source":case"link":_e("error",r),_e("load",r);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(B in l)if(l.hasOwnProperty(B)&&(c=l[B],c!=null))switch(B){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Ze(r,i,B,c,l,null)}return;default:if(Wf(i)){for(Z in l)l.hasOwnProperty(Z)&&(c=l[Z],c!==void 0&&Rh(r,i,Z,c,l,void 0));return}}for(C in l)l.hasOwnProperty(C)&&(c=l[C],c!=null&&Ze(r,i,C,c,l,null))}function j6(r,i,l,c){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var p=null,v=null,O=null,C=null,D=null,B=null,Z=null;for(H in l){var ee=l[H];if(l.hasOwnProperty(H)&&ee!=null)switch(H){case"checked":break;case"value":break;case"defaultValue":D=ee;default:c.hasOwnProperty(H)||Ze(r,i,H,null,c,ee)}}for(var I in c){var H=c[I];if(ee=l[I],c.hasOwnProperty(I)&&(H!=null||ee!=null))switch(I){case"type":v=H;break;case"name":p=H;break;case"checked":B=H;break;case"defaultChecked":Z=H;break;case"value":O=H;break;case"defaultValue":C=H;break;case"children":case"dangerouslySetInnerHTML":if(H!=null)throw Error(a(137,i));break;default:H!==ee&&Ze(r,i,I,H,c,ee)}}Qf(r,O,C,D,B,Z,v,p);return;case"select":H=O=C=I=null;for(v in l)if(D=l[v],l.hasOwnProperty(v)&&D!=null)switch(v){case"value":break;case"multiple":H=D;default:c.hasOwnProperty(v)||Ze(r,i,v,null,c,D)}for(p in c)if(v=c[p],D=l[p],c.hasOwnProperty(p)&&(v!=null||D!=null))switch(p){case"value":I=v;break;case"defaultValue":C=v;break;case"multiple":O=v;default:v!==D&&Ze(r,i,p,v,c,D)}i=C,l=O,c=H,I!=null?Ci(r,!!l,I,!1):!!c!=!!l&&(i!=null?Ci(r,!!l,i,!0):Ci(r,!!l,l?[]:"",!1));return;case"textarea":H=I=null;for(C in l)if(p=l[C],l.hasOwnProperty(C)&&p!=null&&!c.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:Ze(r,i,C,null,c,p)}for(O in c)if(p=c[O],v=l[O],c.hasOwnProperty(O)&&(p!=null||v!=null))switch(O){case"value":I=p;break;case"defaultValue":H=p;break;case"children":break;case"dangerouslySetInnerHTML":if(p!=null)throw Error(a(91));break;default:p!==v&&Ze(r,i,O,p,c,v)}Z0(r,I,H);return;case"option":for(var Ae in l)if(I=l[Ae],l.hasOwnProperty(Ae)&&I!=null&&!c.hasOwnProperty(Ae))switch(Ae){case"selected":r.selected=!1;break;default:Ze(r,i,Ae,null,c,I)}for(D in c)if(I=c[D],H=l[D],c.hasOwnProperty(D)&&I!==H&&(I!=null||H!=null))switch(D){case"selected":r.selected=I&&typeof I!="function"&&typeof I!="symbol";break;default:Ze(r,i,D,I,c,H)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var be in l)I=l[be],l.hasOwnProperty(be)&&I!=null&&!c.hasOwnProperty(be)&&Ze(r,i,be,null,c,I);for(B in c)if(I=c[B],H=l[B],c.hasOwnProperty(B)&&I!==H&&(I!=null||H!=null))switch(B){case"children":case"dangerouslySetInnerHTML":if(I!=null)throw Error(a(137,i));break;default:Ze(r,i,B,I,c,H)}return;default:if(Wf(i)){for(var Qe in l)I=l[Qe],l.hasOwnProperty(Qe)&&I!==void 0&&!c.hasOwnProperty(Qe)&&Rh(r,i,Qe,void 0,c,I);for(Z in c)I=c[Z],H=l[Z],!c.hasOwnProperty(Z)||I===H||I===void 0&&H===void 0||Rh(r,i,Z,I,c,H);return}}for(var R in l)I=l[R],l.hasOwnProperty(R)&&I!=null&&!c.hasOwnProperty(R)&&Ze(r,i,R,null,c,I);for(ee in c)I=c[ee],H=l[ee],!c.hasOwnProperty(ee)||I===H||I==null&&H==null||Ze(r,i,ee,I,c,H)}var Lh=null,$h=null;function Ac(r){return r.nodeType===9?r:r.ownerDocument}function Fx(r){switch(r){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Wx(r,i){if(r===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return r===1&&i==="foreignObject"?0:r}function Uh(r,i){return r==="textarea"||r==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Bh=null;function C6(){var r=window.event;return r&&r.type==="popstate"?r===Bh?!1:(Bh=r,!0):(Bh=null,!1)}var Jx=typeof setTimeout=="function"?setTimeout:void 0,M6=typeof clearTimeout=="function"?clearTimeout:void 0,e1=typeof Promise=="function"?Promise:void 0,k6=typeof queueMicrotask=="function"?queueMicrotask:typeof e1<"u"?function(r){return e1.resolve(null).then(r).catch(D6)}:Jx;function D6(r){setTimeout(function(){throw r})}function ya(r){return r==="head"}function t1(r,i){var l=i,c=0,p=0;do{var v=l.nextSibling;if(r.removeChild(l),v&&v.nodeType===8)if(l=v.data,l==="/$"){if(0<c&&8>c){l=c;var O=r.ownerDocument;if(l&1&&jl(O.documentElement),l&2&&jl(O.body),l&4)for(l=O.head,jl(l),O=l.firstChild;O;){var C=O.nextSibling,D=O.nodeName;O[qo]||D==="SCRIPT"||D==="STYLE"||D==="LINK"&&O.rel.toLowerCase()==="stylesheet"||l.removeChild(O),O=C}}if(p===0){r.removeChild(v),Nl(i);return}p--}else l==="$"||l==="$?"||l==="$!"?p++:c=l.charCodeAt(0)-48;else c=0;l=v}while(l);Nl(i)}function Ih(r){var i=r.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var l=i;switch(i=i.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":Ih(l),Kf(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}r.removeChild(l)}}function _6(r,i,l,c){for(;r.nodeType===1;){var p=l;if(r.nodeName.toLowerCase()!==i.toLowerCase()){if(!c&&(r.nodeName!=="INPUT"||r.type!=="hidden"))break}else if(c){if(!r[qo])switch(i){case"meta":if(!r.hasAttribute("itemprop"))break;return r;case"link":if(v=r.getAttribute("rel"),v==="stylesheet"&&r.hasAttribute("data-precedence"))break;if(v!==p.rel||r.getAttribute("href")!==(p.href==null||p.href===""?null:p.href)||r.getAttribute("crossorigin")!==(p.crossOrigin==null?null:p.crossOrigin)||r.getAttribute("title")!==(p.title==null?null:p.title))break;return r;case"style":if(r.hasAttribute("data-precedence"))break;return r;case"script":if(v=r.getAttribute("src"),(v!==(p.src==null?null:p.src)||r.getAttribute("type")!==(p.type==null?null:p.type)||r.getAttribute("crossorigin")!==(p.crossOrigin==null?null:p.crossOrigin))&&v&&r.hasAttribute("async")&&!r.hasAttribute("itemprop"))break;return r;default:return r}}else if(i==="input"&&r.type==="hidden"){var v=p.name==null?null:""+p.name;if(p.type==="hidden"&&r.getAttribute("name")===v)return r}else return r;if(r=Vn(r.nextSibling),r===null)break}return null}function z6(r,i,l){if(i==="")return null;for(;r.nodeType!==3;)if((r.nodeType!==1||r.nodeName!=="INPUT"||r.type!=="hidden")&&!l||(r=Vn(r.nextSibling),r===null))return null;return r}function qh(r){return r.data==="$!"||r.data==="$?"&&r.ownerDocument.readyState==="complete"}function P6(r,i){var l=r.ownerDocument;if(r.data!=="$?"||l.readyState==="complete")i();else{var c=function(){i(),l.removeEventListener("DOMContentLoaded",c)};l.addEventListener("DOMContentLoaded",c),r._reactRetry=c}}function Vn(r){for(;r!=null;r=r.nextSibling){var i=r.nodeType;if(i===1||i===3)break;if(i===8){if(i=r.data,i==="$"||i==="$!"||i==="$?"||i==="F!"||i==="F")break;if(i==="/$")return null}}return r}var Hh=null;function n1(r){r=r.previousSibling;for(var i=0;r;){if(r.nodeType===8){var l=r.data;if(l==="$"||l==="$!"||l==="$?"){if(i===0)return r;i--}else l==="/$"&&i++}r=r.previousSibling}return null}function r1(r,i,l){switch(i=Ac(l),r){case"html":if(r=i.documentElement,!r)throw Error(a(452));return r;case"head":if(r=i.head,!r)throw Error(a(453));return r;case"body":if(r=i.body,!r)throw Error(a(454));return r;default:throw Error(a(451))}}function jl(r){for(var i=r.attributes;i.length;)r.removeAttributeNode(i[0]);Kf(r)}var Pn=new Map,a1=new Set;function Ec(r){return typeof r.getRootNode=="function"?r.getRootNode():r.nodeType===9?r:r.ownerDocument}var kr=X.d;X.d={f:N6,r:R6,D:L6,C:$6,L:U6,m:B6,X:q6,S:I6,M:H6};function N6(){var r=kr.f(),i=mc();return r||i}function R6(r){var i=Ei(r);i!==null&&i.tag===5&&i.type==="form"?Eb(i):kr.r(r)}var ao=typeof document>"u"?null:document;function i1(r,i,l){var c=ao;if(c&&typeof i=="string"&&i){var p=jn(i);p='link[rel="'+r+'"][href="'+p+'"]',typeof l=="string"&&(p+='[crossorigin="'+l+'"]'),a1.has(p)||(a1.add(p),r={rel:r,crossOrigin:l,href:i},c.querySelector(p)===null&&(i=c.createElement("link"),Lt(i,"link",r),Ot(i),c.head.appendChild(i)))}}function L6(r){kr.D(r),i1("dns-prefetch",r,null)}function $6(r,i){kr.C(r,i),i1("preconnect",r,i)}function U6(r,i,l){kr.L(r,i,l);var c=ao;if(c&&r&&i){var p='link[rel="preload"][as="'+jn(i)+'"]';i==="image"&&l&&l.imageSrcSet?(p+='[imagesrcset="'+jn(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(p+='[imagesizes="'+jn(l.imageSizes)+'"]')):p+='[href="'+jn(r)+'"]';var v=p;switch(i){case"style":v=io(r);break;case"script":v=oo(r)}Pn.has(v)||(r=m({rel:"preload",href:i==="image"&&l&&l.imageSrcSet?void 0:r,as:i},l),Pn.set(v,r),c.querySelector(p)!==null||i==="style"&&c.querySelector(Cl(v))||i==="script"&&c.querySelector(Ml(v))||(i=c.createElement("link"),Lt(i,"link",r),Ot(i),c.head.appendChild(i)))}}function B6(r,i){kr.m(r,i);var l=ao;if(l&&r){var c=i&&typeof i.as=="string"?i.as:"script",p='link[rel="modulepreload"][as="'+jn(c)+'"][href="'+jn(r)+'"]',v=p;switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":v=oo(r)}if(!Pn.has(v)&&(r=m({rel:"modulepreload",href:r},i),Pn.set(v,r),l.querySelector(p)===null)){switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(Ml(v)))return}c=l.createElement("link"),Lt(c,"link",r),Ot(c),l.head.appendChild(c)}}}function I6(r,i,l){kr.S(r,i,l);var c=ao;if(c&&r){var p=Oi(c).hoistableStyles,v=io(r);i=i||"default";var O=p.get(v);if(!O){var C={loading:0,preload:null};if(O=c.querySelector(Cl(v)))C.loading=5;else{r=m({rel:"stylesheet",href:r,"data-precedence":i},l),(l=Pn.get(v))&&Yh(r,l);var D=O=c.createElement("link");Ot(D),Lt(D,"link",r),D._p=new Promise(function(B,Z){D.onload=B,D.onerror=Z}),D.addEventListener("load",function(){C.loading|=1}),D.addEventListener("error",function(){C.loading|=2}),C.loading|=4,Oc(O,i,c)}O={type:"stylesheet",instance:O,count:1,state:C},p.set(v,O)}}}function q6(r,i){kr.X(r,i);var l=ao;if(l&&r){var c=Oi(l).hoistableScripts,p=oo(r),v=c.get(p);v||(v=l.querySelector(Ml(p)),v||(r=m({src:r,async:!0},i),(i=Pn.get(p))&&Gh(r,i),v=l.createElement("script"),Ot(v),Lt(v,"link",r),l.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},c.set(p,v))}}function H6(r,i){kr.M(r,i);var l=ao;if(l&&r){var c=Oi(l).hoistableScripts,p=oo(r),v=c.get(p);v||(v=l.querySelector(Ml(p)),v||(r=m({src:r,async:!0,type:"module"},i),(i=Pn.get(p))&&Gh(r,i),v=l.createElement("script"),Ot(v),Lt(v,"link",r),l.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},c.set(p,v))}}function o1(r,i,l,c){var p=(p=qt.current)?Ec(p):null;if(!p)throw Error(a(446));switch(r){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(i=io(l.href),l=Oi(p).hoistableStyles,c=l.get(i),c||(c={type:"style",instance:null,count:0,state:null},l.set(i,c)),c):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){r=io(l.href);var v=Oi(p).hoistableStyles,O=v.get(r);if(O||(p=p.ownerDocument||p,O={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},v.set(r,O),(v=p.querySelector(Cl(r)))&&!v._p&&(O.instance=v,O.state.loading=5),Pn.has(r)||(l={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},Pn.set(r,l),v||Y6(p,r,l,O.state))),i&&c===null)throw Error(a(528,""));return O}if(i&&c!==null)throw Error(a(529,""));return null;case"script":return i=l.async,l=l.src,typeof l=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=oo(l),l=Oi(p).hoistableScripts,c=l.get(i),c||(c={type:"script",instance:null,count:0,state:null},l.set(i,c)),c):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,r))}}function io(r){return'href="'+jn(r)+'"'}function Cl(r){return'link[rel="stylesheet"]['+r+"]"}function l1(r){return m({},r,{"data-precedence":r.precedence,precedence:null})}function Y6(r,i,l,c){r.querySelector('link[rel="preload"][as="style"]['+i+"]")?c.loading=1:(i=r.createElement("link"),c.preload=i,i.addEventListener("load",function(){return c.loading|=1}),i.addEventListener("error",function(){return c.loading|=2}),Lt(i,"link",l),Ot(i),r.head.appendChild(i))}function oo(r){return'[src="'+jn(r)+'"]'}function Ml(r){return"script[async]"+r}function u1(r,i,l){if(i.count++,i.instance===null)switch(i.type){case"style":var c=r.querySelector('style[data-href~="'+jn(l.href)+'"]');if(c)return i.instance=c,Ot(c),c;var p=m({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return c=(r.ownerDocument||r).createElement("style"),Ot(c),Lt(c,"style",p),Oc(c,l.precedence,r),i.instance=c;case"stylesheet":p=io(l.href);var v=r.querySelector(Cl(p));if(v)return i.state.loading|=4,i.instance=v,Ot(v),v;c=l1(l),(p=Pn.get(p))&&Yh(c,p),v=(r.ownerDocument||r).createElement("link"),Ot(v);var O=v;return O._p=new Promise(function(C,D){O.onload=C,O.onerror=D}),Lt(v,"link",c),i.state.loading|=4,Oc(v,l.precedence,r),i.instance=v;case"script":return v=oo(l.src),(p=r.querySelector(Ml(v)))?(i.instance=p,Ot(p),p):(c=l,(p=Pn.get(v))&&(c=m({},l),Gh(c,p)),r=r.ownerDocument||r,p=r.createElement("script"),Ot(p),Lt(p,"link",c),r.head.appendChild(p),i.instance=p);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(c=i.instance,i.state.loading|=4,Oc(c,l.precedence,r));return i.instance}function Oc(r,i,l){for(var c=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),p=c.length?c[c.length-1]:null,v=p,O=0;O<c.length;O++){var C=c[O];if(C.dataset.precedence===i)v=C;else if(v!==p)break}v?v.parentNode.insertBefore(r,v.nextSibling):(i=l.nodeType===9?l.head:l,i.insertBefore(r,i.firstChild))}function Yh(r,i){r.crossOrigin==null&&(r.crossOrigin=i.crossOrigin),r.referrerPolicy==null&&(r.referrerPolicy=i.referrerPolicy),r.title==null&&(r.title=i.title)}function Gh(r,i){r.crossOrigin==null&&(r.crossOrigin=i.crossOrigin),r.referrerPolicy==null&&(r.referrerPolicy=i.referrerPolicy),r.integrity==null&&(r.integrity=i.integrity)}var Tc=null;function c1(r,i,l){if(Tc===null){var c=new Map,p=Tc=new Map;p.set(l,c)}else p=Tc,c=p.get(l),c||(c=new Map,p.set(l,c));if(c.has(r))return c;for(c.set(r,null),l=l.getElementsByTagName(r),p=0;p<l.length;p++){var v=l[p];if(!(v[qo]||v[Ht]||r==="link"&&v.getAttribute("rel")==="stylesheet")&&v.namespaceURI!=="http://www.w3.org/2000/svg"){var O=v.getAttribute(i)||"";O=r+O;var C=c.get(O);C?C.push(v):c.set(O,[v])}}return c}function s1(r,i,l){r=r.ownerDocument||r,r.head.insertBefore(l,i==="title"?r.querySelector("head > title"):null)}function G6(r,i,l){if(l===1||i.itemProp!=null)return!1;switch(r){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return r=i.disabled,typeof i.precedence=="string"&&r==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function f1(r){return!(r.type==="stylesheet"&&(r.state.loading&3)===0)}var kl=null;function K6(){}function X6(r,i,l){if(kl===null)throw Error(a(475));var c=kl;if(i.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var p=io(l.href),v=r.querySelector(Cl(p));if(v){r=v._p,r!==null&&typeof r=="object"&&typeof r.then=="function"&&(c.count++,c=jc.bind(c),r.then(c,c)),i.state.loading|=4,i.instance=v,Ot(v);return}v=r.ownerDocument||r,l=l1(l),(p=Pn.get(p))&&Yh(l,p),v=v.createElement("link"),Ot(v);var O=v;O._p=new Promise(function(C,D){O.onload=C,O.onerror=D}),Lt(v,"link",l),i.instance=v}c.stylesheets===null&&(c.stylesheets=new Map),c.stylesheets.set(i,r),(r=i.state.preload)&&(i.state.loading&3)===0&&(c.count++,i=jc.bind(c),r.addEventListener("load",i),r.addEventListener("error",i))}}function V6(){if(kl===null)throw Error(a(475));var r=kl;return r.stylesheets&&r.count===0&&Kh(r,r.stylesheets),0<r.count?function(i){var l=setTimeout(function(){if(r.stylesheets&&Kh(r,r.stylesheets),r.unsuspend){var c=r.unsuspend;r.unsuspend=null,c()}},6e4);return r.unsuspend=i,function(){r.unsuspend=null,clearTimeout(l)}}:null}function jc(){if(this.count--,this.count===0){if(this.stylesheets)Kh(this,this.stylesheets);else if(this.unsuspend){var r=this.unsuspend;this.unsuspend=null,r()}}}var Cc=null;function Kh(r,i){r.stylesheets=null,r.unsuspend!==null&&(r.count++,Cc=new Map,i.forEach(Z6,r),Cc=null,jc.call(r))}function Z6(r,i){if(!(i.state.loading&4)){var l=Cc.get(r);if(l)var c=l.get(null);else{l=new Map,Cc.set(r,l);for(var p=r.querySelectorAll("link[data-precedence],style[data-precedence]"),v=0;v<p.length;v++){var O=p[v];(O.nodeName==="LINK"||O.getAttribute("media")!=="not all")&&(l.set(O.dataset.precedence,O),c=O)}c&&l.set(null,c)}p=i.instance,O=p.getAttribute("data-precedence"),v=l.get(O)||c,v===c&&l.set(null,p),l.set(O,p),this.count++,c=jc.bind(this),p.addEventListener("load",c),p.addEventListener("error",c),v?v.parentNode.insertBefore(p,v.nextSibling):(r=r.nodeType===9?r.head:r,r.insertBefore(p,r.firstChild)),i.state.loading|=4}}var Dl={$$typeof:k,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function Q6(r,i,l,c,p,v,O,C){this.tag=1,this.containerInfo=r,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=qf(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qf(0),this.hiddenUpdates=qf(null),this.identifierPrefix=c,this.onUncaughtError=p,this.onCaughtError=v,this.onRecoverableError=O,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=C,this.incompleteTransitions=new Map}function d1(r,i,l,c,p,v,O,C,D,B,Z,ee){return r=new Q6(r,i,l,O,C,D,B,ee),i=1,v===!0&&(i|=24),v=fn(3,null,null,i),r.current=v,v.stateNode=r,i=jd(),i.refCount++,r.pooledCache=i,i.refCount++,v.memoizedState={element:c,isDehydrated:l,cache:i},Dd(v),r}function h1(r){return r?(r=Li,r):Li}function p1(r,i,l,c,p,v){p=h1(p),c.context===null?c.context=p:c.pendingContext=p,c=ia(i),c.payload={element:l},v=v===void 0?null:v,v!==null&&(c.callback=v),l=oa(r,c,i),l!==null&&(gn(l,r,i),ll(l,r,i))}function m1(r,i){if(r=r.memoizedState,r!==null&&r.dehydrated!==null){var l=r.retryLane;r.retryLane=l!==0&&l<i?l:i}}function Xh(r,i){m1(r,i),(r=r.alternate)&&m1(r,i)}function g1(r){if(r.tag===13){var i=Ri(r,67108864);i!==null&&gn(i,r,67108864),Xh(r,67108864)}}var Mc=!0;function F6(r,i,l,c){var p=$.T;$.T=null;var v=X.p;try{X.p=2,Vh(r,i,l,c)}finally{X.p=v,$.T=p}}function W6(r,i,l,c){var p=$.T;$.T=null;var v=X.p;try{X.p=8,Vh(r,i,l,c)}finally{X.p=v,$.T=p}}function Vh(r,i,l,c){if(Mc){var p=Zh(c);if(p===null)Nh(r,i,c,kc,l),y1(r,c);else if(ek(p,r,i,l,c))c.stopPropagation();else if(y1(r,c),i&4&&-1<J6.indexOf(r)){for(;p!==null;){var v=Ei(p);if(v!==null)switch(v.tag){case 3:if(v=v.stateNode,v.current.memoizedState.isDehydrated){var O=Je(v.pendingLanes);if(O!==0){var C=v;for(C.pendingLanes|=2,C.entangledLanes|=2;O;){var D=1<<31-pt(O);C.entanglements[1]|=D,O&=~D}lr(v),(Ge&6)===0&&(hc=re()+500,El(0))}}break;case 13:C=Ri(v,2),C!==null&&gn(C,v,2),mc(),Xh(v,2)}if(v=Zh(c),v===null&&Nh(r,i,c,kc,l),v===p)break;p=v}p!==null&&c.stopPropagation()}else Nh(r,i,c,null,l)}}function Zh(r){return r=ed(r),Qh(r)}var kc=null;function Qh(r){if(kc=null,r=Ai(r),r!==null){var i=u(r);if(i===null)r=null;else{var l=i.tag;if(l===13){if(r=s(i),r!==null)return r;r=null}else if(l===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;r=null}else i!==r&&(r=null)}}return kc=r,null}function v1(r){switch(r){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(me()){case de:return 2;case he:return 8;case Ce:case He:return 32;case ze:return 268435456;default:return 32}default:return 32}}var Fh=!1,ba=null,xa=null,wa=null,_l=new Map,zl=new Map,Sa=[],J6="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function y1(r,i){switch(r){case"focusin":case"focusout":ba=null;break;case"dragenter":case"dragleave":xa=null;break;case"mouseover":case"mouseout":wa=null;break;case"pointerover":case"pointerout":_l.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":zl.delete(i.pointerId)}}function Pl(r,i,l,c,p,v){return r===null||r.nativeEvent!==v?(r={blockedOn:i,domEventName:l,eventSystemFlags:c,nativeEvent:v,targetContainers:[p]},i!==null&&(i=Ei(i),i!==null&&g1(i)),r):(r.eventSystemFlags|=c,i=r.targetContainers,p!==null&&i.indexOf(p)===-1&&i.push(p),r)}function ek(r,i,l,c,p){switch(i){case"focusin":return ba=Pl(ba,r,i,l,c,p),!0;case"dragenter":return xa=Pl(xa,r,i,l,c,p),!0;case"mouseover":return wa=Pl(wa,r,i,l,c,p),!0;case"pointerover":var v=p.pointerId;return _l.set(v,Pl(_l.get(v)||null,r,i,l,c,p)),!0;case"gotpointercapture":return v=p.pointerId,zl.set(v,Pl(zl.get(v)||null,r,i,l,c,p)),!0}return!1}function b1(r){var i=Ai(r.target);if(i!==null){var l=u(i);if(l!==null){if(i=l.tag,i===13){if(i=s(l),i!==null){r.blockedOn=i,XC(r.priority,function(){if(l.tag===13){var c=mn();c=Hf(c);var p=Ri(l,c);p!==null&&gn(p,l,c),Xh(l,c)}});return}}else if(i===3&&l.stateNode.current.memoizedState.isDehydrated){r.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}r.blockedOn=null}function Dc(r){if(r.blockedOn!==null)return!1;for(var i=r.targetContainers;0<i.length;){var l=Zh(r.nativeEvent);if(l===null){l=r.nativeEvent;var c=new l.constructor(l.type,l);Jf=c,l.target.dispatchEvent(c),Jf=null}else return i=Ei(l),i!==null&&g1(i),r.blockedOn=l,!1;i.shift()}return!0}function x1(r,i,l){Dc(r)&&l.delete(i)}function tk(){Fh=!1,ba!==null&&Dc(ba)&&(ba=null),xa!==null&&Dc(xa)&&(xa=null),wa!==null&&Dc(wa)&&(wa=null),_l.forEach(x1),zl.forEach(x1)}function _c(r,i){r.blockedOn===i&&(r.blockedOn=null,Fh||(Fh=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,tk)))}var zc=null;function w1(r){zc!==r&&(zc=r,e.unstable_scheduleCallback(e.unstable_NormalPriority,function(){zc===r&&(zc=null);for(var i=0;i<r.length;i+=3){var l=r[i],c=r[i+1],p=r[i+2];if(typeof c!="function"){if(Qh(c||l)===null)continue;break}var v=Ei(l);v!==null&&(r.splice(i,3),i-=3,Qd(v,{pending:!0,data:p,method:l.method,action:c},c,p))}}))}function Nl(r){function i(D){return _c(D,r)}ba!==null&&_c(ba,r),xa!==null&&_c(xa,r),wa!==null&&_c(wa,r),_l.forEach(i),zl.forEach(i);for(var l=0;l<Sa.length;l++){var c=Sa[l];c.blockedOn===r&&(c.blockedOn=null)}for(;0<Sa.length&&(l=Sa[0],l.blockedOn===null);)b1(l),l.blockedOn===null&&Sa.shift();if(l=(r.ownerDocument||r).$$reactFormReplay,l!=null)for(c=0;c<l.length;c+=3){var p=l[c],v=l[c+1],O=p[Jt]||null;if(typeof v=="function")O||w1(l);else if(O){var C=null;if(v&&v.hasAttribute("formAction")){if(p=v,O=v[Jt]||null)C=O.formAction;else if(Qh(p)!==null)continue}else C=O.action;typeof C=="function"?l[c+1]=C:(l.splice(c,3),c-=3),w1(l)}}}function Wh(r){this._internalRoot=r}Pc.prototype.render=Wh.prototype.render=function(r){var i=this._internalRoot;if(i===null)throw Error(a(409));var l=i.current,c=mn();p1(l,c,r,i,null,null)},Pc.prototype.unmount=Wh.prototype.unmount=function(){var r=this._internalRoot;if(r!==null){this._internalRoot=null;var i=r.containerInfo;p1(r.current,2,null,r,null,null),mc(),i[Si]=null}};function Pc(r){this._internalRoot=r}Pc.prototype.unstable_scheduleHydration=function(r){if(r){var i=$0();r={blockedOn:null,target:r,priority:i};for(var l=0;l<Sa.length&&i!==0&&i<Sa[l].priority;l++);Sa.splice(l,0,r),l===0&&b1(r)}};var S1=t.version;if(S1!=="19.1.1")throw Error(a(527,S1,"19.1.1"));X.findDOMNode=function(r){var i=r._reactInternals;if(i===void 0)throw typeof r.render=="function"?Error(a(188)):(r=Object.keys(r).join(","),Error(a(268,r)));return r=d(i),r=r!==null?h(r):null,r=r===null?null:r.stateNode,r};var nk={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:$,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Nc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Nc.isDisabled&&Nc.supportsFiber)try{Ye=Nc.inject(nk),Pe=Nc}catch{}}return $l.createRoot=function(r,i){if(!o(r))throw Error(a(299));var l=!1,c="",p=$b,v=Ub,O=Bb,C=null;return i!=null&&(i.unstable_strictMode===!0&&(l=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onUncaughtError!==void 0&&(p=i.onUncaughtError),i.onCaughtError!==void 0&&(v=i.onCaughtError),i.onRecoverableError!==void 0&&(O=i.onRecoverableError),i.unstable_transitionCallbacks!==void 0&&(C=i.unstable_transitionCallbacks)),i=d1(r,1,!1,null,null,l,c,p,v,O,C,null),r[Si]=i.current,Ph(r),new Wh(i)},$l.hydrateRoot=function(r,i,l){if(!o(r))throw Error(a(299));var c=!1,p="",v=$b,O=Ub,C=Bb,D=null,B=null;return l!=null&&(l.unstable_strictMode===!0&&(c=!0),l.identifierPrefix!==void 0&&(p=l.identifierPrefix),l.onUncaughtError!==void 0&&(v=l.onUncaughtError),l.onCaughtError!==void 0&&(O=l.onCaughtError),l.onRecoverableError!==void 0&&(C=l.onRecoverableError),l.unstable_transitionCallbacks!==void 0&&(D=l.unstable_transitionCallbacks),l.formState!==void 0&&(B=l.formState)),i=d1(r,1,!0,i,l??null,c,p,v,O,C,D,B),i.context=h1(null),l=i.current,c=mn(),c=Hf(c),p=ia(c),p.callback=null,oa(l,p,c),l=c,i.current.lanes=l,Io(i,l),lr(i),r[Si]=i.current,Ph(r),new Pc(i)},$l.version="19.1.1",$l}var N1;function Mk(){if(N1)return ap.exports;N1=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch{}}return e(),ap.exports=Ck(),ap.exports}var kk=Mk();/**
 * react-router v7.9.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var R1="popstate";function Dk(e={}){function t(a,o){let{pathname:u,search:s,hash:f}=a.location;return Xm("",{pathname:u,search:s,hash:f},o.state&&o.state.usr||null,o.state&&o.state.key||"default")}function n(a,o){return typeof o=="string"?o:Jl(o)}return zk(t,n,null,e)}function ot(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function er(e,t){if(!e)try{throw new Error(t)}catch{}}function _k(){return Math.random().toString(36).substring(2,10)}function L1(e,t){return{usr:e.state,key:e.key,idx:t}}function Xm(e,t,n=null,a){return{pathname:typeof e=="string"?e:e.pathname,search:"",hash:"",...typeof t=="string"?To(t):t,state:n,key:t&&t.key||a||_k()}}function Jl({pathname:e="/",search:t="",hash:n=""}){return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),n&&n!=="#"&&(e+=n.charAt(0)==="#"?n:"#"+n),e}function To(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let a=e.indexOf("?");a>=0&&(t.search=e.substring(a),e=e.substring(0,a)),e&&(t.pathname=e)}return t}function zk(e,t,n,a={}){let{window:o=document.defaultView,v5Compat:u=!1}=a,s=o.history,f="POP",d=null,h=m();h==null&&(h=0,s.replaceState({...s.state,idx:h},""));function m(){return(s.state||{idx:null}).idx}function g(){f="POP";let w=m(),j=w==null?null:w-h;h=w,d&&d({action:f,location:S.location,delta:j})}function y(w,j){f="PUSH";let M=Xm(S.location,w,j);h=m()+1;let k=L1(M,h),P=S.createHref(M);try{s.pushState(k,"",P)}catch(_){if(_ instanceof DOMException&&_.name==="DataCloneError")throw _;o.location.assign(P)}u&&d&&d({action:f,location:S.location,delta:1})}function b(w,j){f="REPLACE";let M=Xm(S.location,w,j);h=m();let k=L1(M,h),P=S.createHref(M);s.replaceState(k,"",P),u&&d&&d({action:f,location:S.location,delta:0})}function A(w){return Pk(w)}let S={get action(){return f},get location(){return e(o,s)},listen(w){if(d)throw new Error("A history only accepts one active listener");return o.addEventListener(R1,g),d=w,()=>{o.removeEventListener(R1,g),d=null}},createHref(w){return t(o,w)},createURL:A,encodeLocation(w){let j=A(w);return{pathname:j.pathname,search:j.search,hash:j.hash}},push:y,replace:b,go(w){return s.go(w)}};return S}function Pk(e,t=!1){let n="http://localhost";typeof window<"u"&&(n=window.location.origin!=="null"?window.location.origin:window.location.href),ot(n,"No window.location.(origin|href) available to create URL");let a=typeof e=="string"?e:Jl(e);return a=a.replace(/ $/,"%20"),!t&&a.startsWith("//")&&(a=n+a),new URL(a,n)}function HA(e,t,n="/"){return Nk(e,t,n,!1)}function Nk(e,t,n,a){let o=typeof t=="string"?To(t):t,u=Ir(o.pathname||"/",n);if(u==null)return null;let s=YA(e);Rk(s);let f=null;for(let d=0;f==null&&d<s.length;++d){let h=Xk(u);f=Gk(s[d],h,a)}return f}function YA(e,t=[],n=[],a="",o=!1){let u=(s,f,d=o,h)=>{let m={relativePath:h===void 0?s.path||"":h,caseSensitive:s.caseSensitive===!0,childrenIndex:f,route:s};if(m.relativePath.startsWith("/")){if(!m.relativePath.startsWith(a)&&d)return;ot(m.relativePath.startsWith(a),`Absolute route path "${m.relativePath}" nested under path "${a}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),m.relativePath=m.relativePath.slice(a.length)}let g=Lr([a,m.relativePath]),y=n.concat(m);s.children&&s.children.length>0&&(ot(s.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${g}".`),YA(s.children,t,y,g,d)),!(s.path==null&&!s.index)&&t.push({path:g,score:Hk(g,s.index),routesMeta:y})};return e.forEach((s,f)=>{if(s.path===""||!s.path?.includes("?"))u(s,f);else for(let d of GA(s.path))u(s,f,!0,d)}),t}function GA(e){let t=e.split("/");if(t.length===0)return[];let[n,...a]=t,o=n.endsWith("?"),u=n.replace(/\?$/,"");if(a.length===0)return o?[u,""]:[u];let s=GA(a.join("/")),f=[];return f.push(...s.map(d=>d===""?u:[u,d].join("/"))),o&&f.push(...s),f.map(d=>e.startsWith("/")&&d===""?"/":d)}function Rk(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:Yk(t.routesMeta.map(a=>a.childrenIndex),n.routesMeta.map(a=>a.childrenIndex)))}var Lk=/^:[\w-]+$/,$k=3,Uk=2,Bk=1,Ik=10,qk=-2,$1=e=>e==="*";function Hk(e,t){let n=e.split("/"),a=n.length;return n.some($1)&&(a+=qk),t&&(a+=Uk),n.filter(o=>!$1(o)).reduce((o,u)=>o+(Lk.test(u)?$k:u===""?Bk:Ik),a)}function Yk(e,t){return e.length===t.length&&e.slice(0,-1).every((a,o)=>a===t[o])?e[e.length-1]-t[t.length-1]:0}function Gk(e,t,n=!1){let{routesMeta:a}=e,o={},u="/",s=[];for(let f=0;f<a.length;++f){let d=a[f],h=f===a.length-1,m=u==="/"?t:t.slice(u.length)||"/",g=bs({path:d.relativePath,caseSensitive:d.caseSensitive,end:h},m),y=d.route;if(!g&&h&&n&&!a[a.length-1].route.index&&(g=bs({path:d.relativePath,caseSensitive:d.caseSensitive,end:!1},m)),!g)return null;Object.assign(o,g.params),s.push({params:o,pathname:Lr([u,g.pathname]),pathnameBase:Fk(Lr([u,g.pathnameBase])),route:y}),g.pathnameBase!=="/"&&(u=Lr([u,g.pathnameBase]))}return s}function bs(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,a]=Kk(e.path,e.caseSensitive,e.end),o=t.match(n);if(!o)return null;let u=o[0],s=u.replace(/(.)\/+$/,"$1"),f=o.slice(1);return{params:a.reduce((h,{paramName:m,isOptional:g},y)=>{if(m==="*"){let A=f[y]||"";s=u.slice(0,u.length-A.length).replace(/(.)\/+$/,"$1")}const b=f[y];return g&&!b?h[m]=void 0:h[m]=(b||"").replace(/%2F/g,"/"),h},{}),pathname:u,pathnameBase:s,pattern:e}}function Kk(e,t=!1,n=!0){er(e==="*"||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let a=[],o="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(s,f,d)=>(a.push({paramName:f,isOptional:d!=null}),d?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return e.endsWith("*")?(a.push({paramName:"*"}),o+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?o+="\\/*$":e!==""&&e!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,t?void 0:"i"),a]}function Xk(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return er(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Ir(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,a=e.charAt(n);return a&&a!=="/"?null:e.slice(n)||"/"}function Vk(e,t="/"){let{pathname:n,search:a="",hash:o=""}=typeof e=="string"?To(e):e;return{pathname:n?n.startsWith("/")?n:Zk(n,t):t,search:Wk(a),hash:Jk(o)}}function Zk(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(o=>{o===".."?n.length>1&&n.pop():o!=="."&&n.push(o)}),n.length>1?n.join("/"):"/"}function lp(e,t,n,a){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(a)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Qk(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function Kg(e){let t=Qk(e);return t.map((n,a)=>a===t.length-1?n.pathname:n.pathnameBase)}function Xg(e,t,n,a=!1){let o;typeof e=="string"?o=To(e):(o={...e},ot(!o.pathname||!o.pathname.includes("?"),lp("?","pathname","search",o)),ot(!o.pathname||!o.pathname.includes("#"),lp("#","pathname","hash",o)),ot(!o.search||!o.search.includes("#"),lp("#","search","hash",o)));let u=e===""||o.pathname==="",s=u?"/":o.pathname,f;if(s==null)f=n;else{let g=t.length-1;if(!a&&s.startsWith("..")){let y=s.split("/");for(;y[0]==="..";)y.shift(),g-=1;o.pathname=y.join("/")}f=g>=0?t[g]:"/"}let d=Vk(o,f),h=s&&s!=="/"&&s.endsWith("/"),m=(u||s===".")&&n.endsWith("/");return!d.pathname.endsWith("/")&&(h||m)&&(d.pathname+="/"),d}var Lr=e=>e.join("/").replace(/\/\/+/g,"/"),Fk=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),Wk=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,Jk=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function e3(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}var KA=["POST","PUT","PATCH","DELETE"];new Set(KA);var t3=["GET",...KA];new Set(t3);var jo=x.createContext(null);jo.displayName="DataRouter";var af=x.createContext(null);af.displayName="DataRouterState";x.createContext(!1);var XA=x.createContext({isTransitioning:!1});XA.displayName="ViewTransition";var n3=x.createContext(new Map);n3.displayName="Fetchers";var r3=x.createContext(null);r3.displayName="Await";var nr=x.createContext(null);nr.displayName="Navigation";var fu=x.createContext(null);fu.displayName="Location";var mr=x.createContext({outlet:null,matches:[],isDataRoute:!1});mr.displayName="Route";var Vg=x.createContext(null);Vg.displayName="RouteError";function a3(e,{relative:t}={}){ot(Co(),"useHref() may be used only in the context of a <Router> component.");let{basename:n,navigator:a}=x.useContext(nr),{hash:o,pathname:u,search:s}=du(e,{relative:t}),f=u;return n!=="/"&&(f=u==="/"?n:Lr([n,u])),a.createHref({pathname:f,search:s,hash:o})}function Co(){return x.useContext(fu)!=null}function _a(){return ot(Co(),"useLocation() may be used only in the context of a <Router> component."),x.useContext(fu).location}var VA="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function ZA(e){x.useContext(nr).static||x.useLayoutEffect(e)}function QA(){let{isDataRoute:e}=x.useContext(mr);return e?v3():i3()}function i3(){ot(Co(),"useNavigate() may be used only in the context of a <Router> component.");let e=x.useContext(jo),{basename:t,navigator:n}=x.useContext(nr),{matches:a}=x.useContext(mr),{pathname:o}=_a(),u=JSON.stringify(Kg(a)),s=x.useRef(!1);return ZA(()=>{s.current=!0}),x.useCallback((d,h={})=>{if(er(s.current,VA),!s.current)return;if(typeof d=="number"){n.go(d);return}let m=Xg(d,JSON.parse(u),o,h.relative==="path");e==null&&t!=="/"&&(m.pathname=m.pathname==="/"?t:Lr([t,m.pathname])),(h.replace?n.replace:n.push)(m,h.state,h)},[t,n,u,o,e])}x.createContext(null);function du(e,{relative:t}={}){let{matches:n}=x.useContext(mr),{pathname:a}=_a(),o=JSON.stringify(Kg(n));return x.useMemo(()=>Xg(e,JSON.parse(o),a,t==="path"),[e,o,a,t])}function o3(e,t){return FA(e,t)}function FA(e,t,n,a,o){ot(Co(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=x.useContext(nr),{matches:s}=x.useContext(mr),f=s[s.length-1],d=f?f.params:{},h=f?f.pathname:"/",m=f?f.pathnameBase:"/",g=f&&f.route;{let M=g&&g.path||"";WA(h,!g||M.endsWith("*")||M.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${h}" (under <Route path="${M}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${M}"> to <Route path="${M==="/"?"*":`${M}/*`}">.`)}let y=_a(),b;if(t){let M=typeof t=="string"?To(t):t;ot(m==="/"||M.pathname?.startsWith(m),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${m}" but pathname "${M.pathname}" was given in the \`location\` prop.`),b=M}else b=y;let A=b.pathname||"/",S=A;if(m!=="/"){let M=m.replace(/^\//,"").split("/");S="/"+A.replace(/^\//,"").split("/").slice(M.length).join("/")}let w=HA(e,{pathname:S});er(g||w!=null,`No routes matched location "${b.pathname}${b.search}${b.hash}" `),er(w==null||w[w.length-1].route.element!==void 0||w[w.length-1].route.Component!==void 0||w[w.length-1].route.lazy!==void 0,`Matched leaf route at location "${b.pathname}${b.search}${b.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let j=f3(w&&w.map(M=>Object.assign({},M,{params:Object.assign({},d,M.params),pathname:Lr([m,u.encodeLocation?u.encodeLocation(M.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathname]),pathnameBase:M.pathnameBase==="/"?m:Lr([m,u.encodeLocation?u.encodeLocation(M.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathnameBase])})),s,n,a,o);return t&&j?x.createElement(fu.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...b},navigationType:"POP"}},j):j}function l3(){let e=g3(),t=e3(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,a="rgba(200,200,200, 0.5)",o={padding:"0.5rem",backgroundColor:a},u={padding:"2px 4px",backgroundColor:a},s=null;return s=x.createElement(x.Fragment,null,x.createElement("p",null,"💿 Hey developer 👋"),x.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",x.createElement("code",{style:u},"ErrorBoundary")," or"," ",x.createElement("code",{style:u},"errorElement")," prop on your route.")),x.createElement(x.Fragment,null,x.createElement("h2",null,"Unexpected Application Error!"),x.createElement("h3",{style:{fontStyle:"italic"}},t),n?x.createElement("pre",{style:o},n):null,s)}var u3=x.createElement(l3,null),c3=class extends x.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.unstable_onError&&this.props.unstable_onError(e,t)}render(){return this.state.error!==void 0?x.createElement(mr.Provider,{value:this.props.routeContext},x.createElement(Vg.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function s3({routeContext:e,match:t,children:n}){let a=x.useContext(jo);return a&&a.static&&a.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=t.route.id),x.createElement(mr.Provider,{value:e},n)}function f3(e,t=[],n=null,a=null,o=null){if(e==null){if(!n)return null;if(n.errors)e=n.matches;else if(t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let u=e,s=n?.errors;if(s!=null){let h=u.findIndex(m=>m.route.id&&s?.[m.route.id]!==void 0);ot(h>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(s).join(",")}`),u=u.slice(0,Math.min(u.length,h+1))}let f=!1,d=-1;if(n)for(let h=0;h<u.length;h++){let m=u[h];if((m.route.HydrateFallback||m.route.hydrateFallbackElement)&&(d=h),m.route.id){let{loaderData:g,errors:y}=n,b=m.route.loader&&!g.hasOwnProperty(m.route.id)&&(!y||y[m.route.id]===void 0);if(m.route.lazy||b){f=!0,d>=0?u=u.slice(0,d+1):u=[u[0]];break}}}return u.reduceRight((h,m,g)=>{let y,b=!1,A=null,S=null;n&&(y=s&&m.route.id?s[m.route.id]:void 0,A=m.route.errorElement||u3,f&&(d<0&&g===0?(WA("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),b=!0,S=null):d===g&&(b=!0,S=m.route.hydrateFallbackElement||null)));let w=t.concat(u.slice(0,g+1)),j=()=>{let M;return y?M=A:b?M=S:m.route.Component?M=x.createElement(m.route.Component,null):m.route.element?M=m.route.element:M=h,x.createElement(s3,{match:m,routeContext:{outlet:h,matches:w,isDataRoute:n!=null},children:M})};return n&&(m.route.ErrorBoundary||m.route.errorElement||g===0)?x.createElement(c3,{location:n.location,revalidation:n.revalidation,component:A,error:y,children:j(),routeContext:{outlet:null,matches:w,isDataRoute:!0},unstable_onError:a}):j()},null)}function Zg(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function d3(e){let t=x.useContext(jo);return ot(t,Zg(e)),t}function h3(e){let t=x.useContext(af);return ot(t,Zg(e)),t}function p3(e){let t=x.useContext(mr);return ot(t,Zg(e)),t}function Qg(e){let t=p3(e),n=t.matches[t.matches.length-1];return ot(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function m3(){return Qg("useRouteId")}function g3(){let e=x.useContext(Vg),t=h3("useRouteError"),n=Qg("useRouteError");return e!==void 0?e:t.errors?.[n]}function v3(){let{router:e}=d3("useNavigate"),t=Qg("useNavigate"),n=x.useRef(!1);return ZA(()=>{n.current=!0}),x.useCallback(async(o,u={})=>{er(n.current,VA),n.current&&(typeof o=="number"?e.navigate(o):await e.navigate(o,{fromRouteId:t,...u}))},[e,t])}var U1={};function WA(e,t,n){!t&&!U1[e]&&(U1[e]=!0,er(!1,n))}x.memo(y3);function y3({routes:e,future:t,state:n,unstable_onError:a}){return FA(e,void 0,n,a,t)}function b3({to:e,replace:t,state:n,relative:a}){ot(Co(),"<Navigate> may be used only in the context of a <Router> component.");let{static:o}=x.useContext(nr);er(!o,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:u}=x.useContext(mr),{pathname:s}=_a(),f=QA(),d=Xg(e,Kg(u),s,a==="path"),h=JSON.stringify(d);return x.useEffect(()=>{f(JSON.parse(h),{replace:t,state:n,relative:a})},[f,h,a,t,n]),null}function Vm(e){ot(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function x3({basename:e="/",children:t=null,location:n,navigationType:a="POP",navigator:o,static:u=!1}){ot(!Co(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let s=e.replace(/^\/*/,"/"),f=x.useMemo(()=>({basename:s,navigator:o,static:u,future:{}}),[s,o,u]);typeof n=="string"&&(n=To(n));let{pathname:d="/",search:h="",hash:m="",state:g=null,key:y="default"}=n,b=x.useMemo(()=>{let A=Ir(d,s);return A==null?null:{location:{pathname:A,search:h,hash:m,state:g,key:y},navigationType:a}},[s,d,h,m,g,y,a]);return er(b!=null,`<Router basename="${s}"> is not able to match the URL "${d}${h}${m}" because it does not start with the basename, so the <Router> won't render anything.`),b==null?null:x.createElement(nr.Provider,{value:f},x.createElement(fu.Provider,{children:t,value:b}))}function w3({children:e,location:t}){return o3(Zm(e),t)}function Zm(e,t=[]){let n=[];return x.Children.forEach(e,(a,o)=>{if(!x.isValidElement(a))return;let u=[...t,o];if(a.type===x.Fragment){n.push.apply(n,Zm(a.props.children,u));return}ot(a.type===Vm,`[${typeof a.type=="string"?a.type:a.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),ot(!a.props.index||!a.props.children,"An index route cannot have child routes.");let s={id:a.props.id||u.join("-"),caseSensitive:a.props.caseSensitive,element:a.props.element,Component:a.props.Component,index:a.props.index,path:a.props.path,middleware:a.props.middleware,loader:a.props.loader,action:a.props.action,hydrateFallbackElement:a.props.hydrateFallbackElement,HydrateFallback:a.props.HydrateFallback,errorElement:a.props.errorElement,ErrorBoundary:a.props.ErrorBoundary,hasErrorBoundary:a.props.hasErrorBoundary===!0||a.props.ErrorBoundary!=null||a.props.errorElement!=null,shouldRevalidate:a.props.shouldRevalidate,handle:a.props.handle,lazy:a.props.lazy};a.props.children&&(s.children=Zm(a.props.children,u)),n.push(s)}),n}var ps="get",ms="application/x-www-form-urlencoded";function of(e){return e!=null&&typeof e.tagName=="string"}function S3(e){return of(e)&&e.tagName.toLowerCase()==="button"}function A3(e){return of(e)&&e.tagName.toLowerCase()==="form"}function E3(e){return of(e)&&e.tagName.toLowerCase()==="input"}function O3(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function T3(e,t){return e.button===0&&(!t||t==="_self")&&!O3(e)}var Bc=null;function j3(){if(Bc===null)try{new FormData(document.createElement("form"),0),Bc=!1}catch{Bc=!0}return Bc}var C3=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function up(e){return e!=null&&!C3.has(e)?(er(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${ms}"`),null):e}function M3(e,t){let n,a,o,u,s;if(A3(e)){let f=e.getAttribute("action");a=f?Ir(f,t):null,n=e.getAttribute("method")||ps,o=up(e.getAttribute("enctype"))||ms,u=new FormData(e)}else if(S3(e)||E3(e)&&(e.type==="submit"||e.type==="image")){let f=e.form;if(f==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let d=e.getAttribute("formaction")||f.getAttribute("action");if(a=d?Ir(d,t):null,n=e.getAttribute("formmethod")||f.getAttribute("method")||ps,o=up(e.getAttribute("formenctype"))||up(f.getAttribute("enctype"))||ms,u=new FormData(f,e),!j3()){let{name:h,type:m,value:g}=e;if(m==="image"){let y=h?`${h}.`:"";u.append(`${y}x`,"0"),u.append(`${y}y`,"0")}else h&&u.append(h,g)}}else{if(of(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');n=ps,a=null,o=ms,s=e}return u&&o==="text/plain"&&(s=u,u=void 0),{action:a,method:n.toLowerCase(),encType:o,formData:u,body:s}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Fg(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function k3(e,t,n){let a=typeof e=="string"?new URL(e,typeof window>"u"?"server://singlefetch/":window.location.origin):e;return a.pathname==="/"?a.pathname=`_root.${n}`:t&&Ir(a.pathname,t)==="/"?a.pathname=`${t.replace(/\/$/,"")}/_root.${n}`:a.pathname=`${a.pathname.replace(/\/$/,"")}.${n}`,a}async function D3(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch{return window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function _3(e){return e==null?!1:e.href==null?e.rel==="preload"&&typeof e.imageSrcSet=="string"&&typeof e.imageSizes=="string":typeof e.rel=="string"&&typeof e.href=="string"}async function z3(e,t,n){let a=await Promise.all(e.map(async o=>{let u=t.routes[o.route.id];if(u){let s=await D3(u,n);return s.links?s.links():[]}return[]}));return L3(a.flat(1).filter(_3).filter(o=>o.rel==="stylesheet"||o.rel==="preload").map(o=>o.rel==="stylesheet"?{...o,rel:"prefetch",as:"style"}:{...o,rel:"prefetch"}))}function B1(e,t,n,a,o,u){let s=(d,h)=>n[h]?d.route.id!==n[h].route.id:!0,f=(d,h)=>n[h].pathname!==d.pathname||n[h].route.path?.endsWith("*")&&n[h].params["*"]!==d.params["*"];return u==="assets"?t.filter((d,h)=>s(d,h)||f(d,h)):u==="data"?t.filter((d,h)=>{let m=a.routes[d.route.id];if(!m||!m.hasLoader)return!1;if(s(d,h)||f(d,h))return!0;if(d.route.shouldRevalidate){let g=d.route.shouldRevalidate({currentUrl:new URL(o.pathname+o.search+o.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:d.params,defaultShouldRevalidate:!0});if(typeof g=="boolean")return g}return!0}):[]}function P3(e,t,{includeHydrateFallback:n}={}){return N3(e.map(a=>{let o=t.routes[a.route.id];if(!o)return[];let u=[o.module];return o.clientActionModule&&(u=u.concat(o.clientActionModule)),o.clientLoaderModule&&(u=u.concat(o.clientLoaderModule)),n&&o.hydrateFallbackModule&&(u=u.concat(o.hydrateFallbackModule)),o.imports&&(u=u.concat(o.imports)),u}).flat(1))}function N3(e){return[...new Set(e)]}function R3(e){let t={},n=Object.keys(e).sort();for(let a of n)t[a]=e[a];return t}function L3(e,t){let n=new Set;return new Set(t),e.reduce((a,o)=>{let u=JSON.stringify(R3(o));return n.has(u)||(n.add(u),a.push({key:u,link:o})),a},[])}function JA(){let e=x.useContext(jo);return Fg(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}function $3(){let e=x.useContext(af);return Fg(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}var Wg=x.createContext(void 0);Wg.displayName="FrameworkContext";function eE(){let e=x.useContext(Wg);return Fg(e,"You must render this element inside a <HydratedRouter> element"),e}function U3(e,t){let n=x.useContext(Wg),[a,o]=x.useState(!1),[u,s]=x.useState(!1),{onFocus:f,onBlur:d,onMouseEnter:h,onMouseLeave:m,onTouchStart:g}=t,y=x.useRef(null);x.useEffect(()=>{if(e==="render"&&s(!0),e==="viewport"){let S=j=>{j.forEach(M=>{s(M.isIntersecting)})},w=new IntersectionObserver(S,{threshold:.5});return y.current&&w.observe(y.current),()=>{w.disconnect()}}},[e]),x.useEffect(()=>{if(a){let S=setTimeout(()=>{s(!0)},100);return()=>{clearTimeout(S)}}},[a]);let b=()=>{o(!0)},A=()=>{o(!1),s(!1)};return n?e!=="intent"?[u,y,{}]:[u,y,{onFocus:Ul(f,b),onBlur:Ul(d,A),onMouseEnter:Ul(h,b),onMouseLeave:Ul(m,A),onTouchStart:Ul(g,b)}]:[!1,y,{}]}function Ul(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function B3({page:e,...t}){let{router:n}=JA(),a=x.useMemo(()=>HA(n.routes,e,n.basename),[n.routes,e,n.basename]);return a?x.createElement(q3,{page:e,matches:a,...t}):null}function I3(e){let{manifest:t,routeModules:n}=eE(),[a,o]=x.useState([]);return x.useEffect(()=>{let u=!1;return z3(e,t,n).then(s=>{u||o(s)}),()=>{u=!0}},[e,t,n]),a}function q3({page:e,matches:t,...n}){let a=_a(),{manifest:o,routeModules:u}=eE(),{basename:s}=JA(),{loaderData:f,matches:d}=$3(),h=x.useMemo(()=>B1(e,t,d,o,a,"data"),[e,t,d,o,a]),m=x.useMemo(()=>B1(e,t,d,o,a,"assets"),[e,t,d,o,a]),g=x.useMemo(()=>{if(e===a.pathname+a.search+a.hash)return[];let A=new Set,S=!1;if(t.forEach(j=>{let M=o.routes[j.route.id];!M||!M.hasLoader||(!h.some(k=>k.route.id===j.route.id)&&j.route.id in f&&u[j.route.id]?.shouldRevalidate||M.hasClientLoader?S=!0:A.add(j.route.id))}),A.size===0)return[];let w=k3(e,s,"data");return S&&A.size>0&&w.searchParams.set("_routes",t.filter(j=>A.has(j.route.id)).map(j=>j.route.id).join(",")),[w.pathname+w.search]},[s,f,a,o,h,t,e,u]),y=x.useMemo(()=>P3(m,o),[m,o]),b=I3(m);return x.createElement(x.Fragment,null,g.map(A=>x.createElement("link",{key:A,rel:"prefetch",as:"fetch",href:A,...n})),y.map(A=>x.createElement("link",{key:A,rel:"modulepreload",href:A,...n})),b.map(({key:A,link:S})=>x.createElement("link",{key:A,nonce:n.nonce,...S})))}function H3(...e){return t=>{e.forEach(n=>{typeof n=="function"?n(t):n!=null&&(n.current=t)})}}var tE=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{tE&&(window.__reactRouterVersion="7.9.4")}catch{}function Y3({basename:e,children:t,window:n}){let a=x.useRef();a.current==null&&(a.current=Dk({window:n,v5Compat:!0}));let o=a.current,[u,s]=x.useState({action:o.action,location:o.location}),f=x.useCallback(d=>{x.startTransition(()=>s(d))},[s]);return x.useLayoutEffect(()=>o.listen(f),[o,f]),x.createElement(x3,{basename:e,children:t,location:u.location,navigationType:u.action,navigator:o})}var nE=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,rE=x.forwardRef(function({onClick:t,discover:n="render",prefetch:a="none",relative:o,reloadDocument:u,replace:s,state:f,target:d,to:h,preventScrollReset:m,viewTransition:g,...y},b){let{basename:A}=x.useContext(nr),S=typeof h=="string"&&nE.test(h),w,j=!1;if(typeof h=="string"&&S&&(w=h,tE))try{let W=new URL(window.location.href),le=h.startsWith("//")?new URL(W.protocol+h):new URL(h),te=Ir(le.pathname,A);le.origin===W.origin&&te!=null?h=te+le.search+le.hash:j=!0}catch{er(!1,`<Link to="${h}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let M=a3(h,{relative:o}),[k,P,_]=U3(a,y),L=V3(h,{replace:s,state:f,target:d,preventScrollReset:m,relative:o,viewTransition:g});function Y(W){t&&t(W),W.defaultPrevented||L(W)}let Q=x.createElement("a",{...y,..._,href:w||M,onClick:j||u?t:Y,ref:H3(b,P),target:d,"data-discover":!S&&n==="render"?"true":void 0});return k&&!S?x.createElement(x.Fragment,null,Q,x.createElement(B3,{page:M})):Q});rE.displayName="Link";var G3=x.forwardRef(function({"aria-current":t="page",caseSensitive:n=!1,className:a="",end:o=!1,style:u,to:s,viewTransition:f,children:d,...h},m){let g=du(s,{relative:h.relative}),y=_a(),b=x.useContext(af),{navigator:A,basename:S}=x.useContext(nr),w=b!=null&&J3(g)&&f===!0,j=A.encodeLocation?A.encodeLocation(g).pathname:g.pathname,M=y.pathname,k=b&&b.navigation&&b.navigation.location?b.navigation.location.pathname:null;n||(M=M.toLowerCase(),k=k?k.toLowerCase():null,j=j.toLowerCase()),k&&S&&(k=Ir(k,S)||k);const P=j!=="/"&&j.endsWith("/")?j.length-1:j.length;let _=M===j||!o&&M.startsWith(j)&&M.charAt(P)==="/",L=k!=null&&(k===j||!o&&k.startsWith(j)&&k.charAt(j.length)==="/"),Y={isActive:_,isPending:L,isTransitioning:w},Q=_?t:void 0,W;typeof a=="function"?W=a(Y):W=[a,_?"active":null,L?"pending":null,w?"transitioning":null].filter(Boolean).join(" ");let le=typeof u=="function"?u(Y):u;return x.createElement(rE,{...h,"aria-current":Q,className:W,ref:m,style:le,to:s,viewTransition:f},typeof d=="function"?d(Y):d)});G3.displayName="NavLink";var K3=x.forwardRef(({discover:e="render",fetcherKey:t,navigate:n,reloadDocument:a,replace:o,state:u,method:s=ps,action:f,onSubmit:d,relative:h,preventScrollReset:m,viewTransition:g,...y},b)=>{let A=F3(),S=W3(f,{relative:h}),w=s.toLowerCase()==="get"?"get":"post",j=typeof f=="string"&&nE.test(f),M=k=>{if(d&&d(k),k.defaultPrevented)return;k.preventDefault();let P=k.nativeEvent.submitter,_=P?.getAttribute("formmethod")||s;A(P||k.currentTarget,{fetcherKey:t,method:_,navigate:n,replace:o,state:u,relative:h,preventScrollReset:m,viewTransition:g})};return x.createElement("form",{ref:b,method:w,action:S,onSubmit:a?d:M,...y,"data-discover":!j&&e==="render"?"true":void 0})});K3.displayName="Form";function X3(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function aE(e){let t=x.useContext(jo);return ot(t,X3(e)),t}function V3(e,{target:t,replace:n,state:a,preventScrollReset:o,relative:u,viewTransition:s}={}){let f=QA(),d=_a(),h=du(e,{relative:u});return x.useCallback(m=>{if(T3(m,t)){m.preventDefault();let g=n!==void 0?n:Jl(d)===Jl(h);f(e,{replace:g,state:a,preventScrollReset:o,relative:u,viewTransition:s})}},[d,f,h,n,a,t,e,o,u,s])}var Z3=0,Q3=()=>`__${String(++Z3)}__`;function F3(){let{router:e}=aE("useSubmit"),{basename:t}=x.useContext(nr),n=m3();return x.useCallback(async(a,o={})=>{let{action:u,method:s,encType:f,formData:d,body:h}=M3(a,t);if(o.navigate===!1){let m=o.fetcherKey||Q3();await e.fetch(m,n,o.action||u,{preventScrollReset:o.preventScrollReset,formData:d,body:h,formMethod:o.method||s,formEncType:o.encType||f,flushSync:o.flushSync})}else await e.navigate(o.action||u,{preventScrollReset:o.preventScrollReset,formData:d,body:h,formMethod:o.method||s,formEncType:o.encType||f,replace:o.replace,state:o.state,fromRouteId:n,flushSync:o.flushSync,viewTransition:o.viewTransition})},[e,t,n])}function W3(e,{relative:t}={}){let{basename:n}=x.useContext(nr),a=x.useContext(mr);ot(a,"useFormAction must be used inside a RouteContext");let[o]=a.matches.slice(-1),u={...du(e||".",{relative:t})},s=_a();if(e==null){u.search=s.search;let f=new URLSearchParams(u.search),d=f.getAll("index");if(d.some(m=>m==="")){f.delete("index"),d.filter(g=>g).forEach(g=>f.append("index",g));let m=f.toString();u.search=m?`?${m}`:""}}return(!e||e===".")&&o.route.index&&(u.search=u.search?u.search.replace(/^\?/,"?index&"):"?index"),n!=="/"&&(u.pathname=u.pathname==="/"?n:Lr([n,u.pathname])),Jl(u)}function J3(e,{relative:t}={}){let n=x.useContext(XA);ot(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:a}=aE("useViewTransitionState"),o=du(e,{relative:t});if(!n.isTransitioning)return!1;let u=Ir(n.currentLocation.pathname,a)||n.currentLocation.pathname,s=Ir(n.nextLocation.pathname,a)||n.nextLocation.pathname;return bs(o.pathname,s)!=null||bs(o.pathname,u)!=null}var e4=UA();const t4=T.div`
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
`,n4=T.svg`
  cursor: crosshair;
  user-select: none;
  border: none;
  background: #f8f9fa;
  width: 100%;
  height: 100%;
`,Bl=T.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`,r4=T.circle`
  stroke: ${e=>e.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${e=>e.$isX?"#ff0000":"#ff6b6b"};
  opacity: 0.9;
`,a4=T.text`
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
`,i4=T.circle`
  fill: none;
  stroke: ${vo.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`,o4=({size:e,arrows:t,onTargetClick:n,width:a=300,height:o=300,showNumbers:u=!0,expansionFactor:s=1.5,"data-testid":f})=>{const d=Fl[e],h=a*s,m=o*s,g=h/2,y=m/2,b=a/d.totalDiameter,A=w=>{const j=w.currentTarget,M=j.getScreenCTM();if(!M)return;const k=j.createSVGPoint();k.x=w.clientX,k.y=w.clientY;const{x:P,y:_}=k.matrixTransform(M.inverse());!Number.isFinite(P)||!Number.isFinite(_)||P<0||_<0||P>h||_>m||n(P,_)},S=[...d.rings].sort((w,j)=>j.outerRadius-w.outerRadius);return E.jsx(t4,{"data-testid":f,children:E.jsxs(n4,{width:h,height:m,viewBox:`0 0 ${h} ${m}`,onClick:A,children:[E.jsx("circle",{cx:g,cy:y,r:d.totalDiameter/2*b,fill:"#ffffff"}),S.map(w=>E.jsx("g",{children:E.jsx("circle",{cx:g,cy:y,r:w.outerRadius*b,fill:w.color,stroke:vo.RING_LINE,strokeWidth:w.ring%2===1?2:1})},w.ring)),E.jsx(i4,{cx:g,cy:y,r:d.xRingRadius*b}),u&&d.rings.map(w=>{const j=(w.innerRadius+w.outerRadius)/2*b,M=w.color===vo.WHITE?"#000000":"#ffffff",k=14;return E.jsxs("g",{children:[E.jsx(Bl,{x:g,y:y-j,fontSize:k,fill:M,children:w.score}),E.jsx(Bl,{x:g,y:y+j,fontSize:k,fill:M,children:w.score}),E.jsx(Bl,{x:g-j,y,fontSize:k,fill:M,children:w.score}),E.jsx(Bl,{x:g+j,y,fontSize:k,fill:M,children:w.score})]},`text-${w.ring}`)}),E.jsx(Bl,{x:g,y,fontSize:12,fill:"#000000",fontWeight:"bold",children:"X"}),t.map(w=>{const j=BA(w.x,w.y,a,o,e),M=j.x+(h-a)/2,k=j.y+(m-o)/2;return E.jsxs("g",{"data-arrow":"true",children:[E.jsx(r4,{cx:M,cy:k,r:6,$isX:w.isX,"data-arrow":"true"}),E.jsx(a4,{x:M,y:k,children:w.isX?"X":w.score})]},w.id)})]})})},l4=T.div`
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
`,u4=T.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  text-align: center;
`,c4=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: 8px;
  margin-bottom: 0;
`,lo=T.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`,uo=T.div`
  font-size: 10px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 2px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,co=T.div`
  font-size: ${e=>{switch(e.$size){case"small":return"12px";case"large":return"20px";default:return"16px"}}};
  font-weight: 700;
  color: ${e=>e.$color||"#1f2937"};
  line-height: 1.2;
`,s4=({session:e})=>E.jsxs(l4,{children:[E.jsx(u4,{children:"Session Statistics"}),E.jsxs(c4,{children:[E.jsxs(lo,{children:[E.jsx(uo,{children:"Total Score"}),E.jsx(co,{$color:"#1f2937","data-testid":"current-score",children:e.totalScore})]}),E.jsxs(lo,{children:[E.jsx(uo,{children:"Average"}),E.jsx(co,{$color:"#10b981",children:e.average.toFixed(1)})]}),E.jsxs(lo,{children:[E.jsx(uo,{children:"X-Count"}),E.jsx(co,{$color:"#ef4444",children:e.xCount})]}),E.jsxs(lo,{children:[E.jsx(uo,{children:"10-Count"}),E.jsx(co,{$color:"#3b82f6",children:e.tenCount})]}),E.jsxs(lo,{children:[E.jsx(uo,{children:"Arrows"}),E.jsx(co,{children:e.arrowCount})]}),E.jsxs(lo,{children:[E.jsx(uo,{children:"Ends"}),E.jsx(co,{children:e.ends.length})]})]})]}),xs=[{value:10,label:"10m"},{value:18,label:"18m"},{value:20,label:"20m"},{value:30,label:"30m"},{value:40,label:"40m"},{value:50,label:"50m"},{value:60,label:"60m"},{value:70,label:"70m"},{value:90,label:"90m"}];xs.map(e=>e.label);const iE={bowType:"recurve",targetSize:"122cm"},lf={displayName:{minLength:2,maxLength:50,pattern:/^[a-zA-Z0-9\s\-']*$/,messages:{invalid:"Display name can only contain letters, numbers, spaces, hyphens, and apostrophes",tooShort:"Display name must be at least 2 characters",tooLong:"Display name must be no more than 50 characters"}}},f4=iE.bowType,d4=xs.find(e=>e.label==="18m")||xs[1],h4=iE.targetSize,cp={defaultBowType:f4,defaultDistance:d4,defaultTargetSize:h4},p4=lf.displayName.minLength,ho=lf.displayName.maxLength,m4=lf.displayName.pattern,Ic={displayName:lf.displayName.messages},oE=x.createContext(void 0);function Jg(){const e=x.useContext(oE);if(e===void 0)throw new Error("useAppInit must be used within AppInitializationProvider");return e}function I1(e){const t={};if(e.displayName!==void 0){const n=e.displayName.trim();n.length>0?n.length<p4?t.displayName=Ic.displayName.tooShort:n.length>ho?t.displayName=Ic.displayName.tooLong:m4.test(n)||(t.displayName=Ic.displayName.invalid):e.displayName.length>ho&&(t.displayName=Ic.displayName.tooLong)}return t}function uf(){const{profile:e,isLoading:t,refreshProfile:n}=Jg(),[a,o]=x.useState({}),u=x.useCallback(d=>I1({displayName:d}).displayName||null,[]),s=x.useCallback(async d=>{const h=I1(d);if(o(h),Object.keys(h).length>0)return!1;try{const m={displayName:d.displayName.trim(),defaultBowType:d.defaultBowType,defaultDistance:d.defaultDistance,defaultTargetSize:d.defaultTargetSize};return await cr.createOrUpdateProfile(m),await n(),o({}),setTimeout(async()=>{try{const g=await cr.getProfile();if(g){const y={...g,createdAt:g.createdAt||Date.now(),updatedAt:g.updatedAt||Date.now()};window.dispatchEvent(new CustomEvent("profileUpdated",{detail:{profile:y}}))}}catch{}},100),!0}catch{return!1}},[n]),f=x.useCallback(async()=>{try{o({})}catch{}},[]);return{profile:e,isLoading:t,validationErrors:a,hasProfile:e!==null,saveProfile:s,validateDisplayName:u,clearProfile:f}}function cf(){const{profile:e}=uf();return{defaultBowType:e?.defaultBowType||cp.defaultBowType,defaultDistance:e?.defaultDistance||cp.defaultDistance,defaultTargetSize:e?.defaultTargetSize||cp.defaultTargetSize,profileUpdatedAt:e?.updatedAt||0}}function Ea(e){return`/archery/${e.replace(/^\//,"")}`}const q1={compound:{type:"compound",displayName:"Compound",iconPath:Ea("/images/bow/ic_bow_compound_black_24dp.svg"),isCompetitionBow:!0},recurve:{type:"recurve",displayName:"Recurve",iconPath:Ea("/images/bow/ic_bow_recurve_black_24dp.svg"),isCompetitionBow:!0},barebow:{type:"barebow",displayName:"Barebow",iconPath:Ea("/images/bow/ic_bow_bare_black_24dp.svg"),isCompetitionBow:!0},longbow:{type:"longbow",displayName:"Longbow",iconPath:Ea("/images/bow/ic_bow_long_black_24dp.svg"),isCompetitionBow:!1},horse:{type:"horse",displayName:"Horse",iconPath:Ea("/images/bow/ic_bow_horse_black_24dp.svg"),isCompetitionBow:!1},yumi:{type:"yumi",displayName:"Yumi",iconPath:Ea("/images/bow/ic_bow_yumi_black_24dp.svg"),isCompetitionBow:!1}};function ev(e,t){const{defaultBowType:n}=cf(),[a,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const h=m=>{const g=m.detail.profile;o(g.defaultBowType)};return window.addEventListener("profileUpdated",h),()=>window.removeEventListener("profileUpdated",h)},[]);const u=e?.arrows&&e.arrows.length>0&&e.bowType?e.bowType:a,s=Object.values(q1),f=x.useCallback(h=>{o(h),t?.(h)},[t]),d=q1[u];return{selectedBowType:u,selectedBowTypeConfig:d,availableBowTypes:s,selectBowType:f}}const H1=T.div`
  width: ${e=>e.$size}px;
  height: ${e=>e.$size}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,g4=T.img`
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
`,v4=T.div`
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
`,tv=({iconPath:e,alt:t,size:n=24,className:a})=>{const[o,u]=x.useState("loading"),s=()=>{u("loaded")},f=()=>{u("error")},d=t.charAt(0).toUpperCase();return o==="error"?E.jsx(H1,{$size:n,className:a,children:E.jsx(v4,{$size:n,title:t,children:d})}):E.jsx(H1,{$size:n,className:a,children:E.jsx(g4,{src:e,alt:t,$size:n,className:o,onLoad:s,onError:f})})},y4=T.div`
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
`,b4=T.div`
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
`,x4=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,w4=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,S4=T.div`
  padding: 20px 24px 24px;
`,A4=T.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,E4=T.button`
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
`,O4=T.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,T4=T.button`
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
`,lE=({isOpen:e,selectedBowType:t,availableBowTypes:n,onSelect:a,onClose:o})=>{const u=x.useRef(null),s=x.useRef({});x.useEffect(()=>{if(!e)return;const h=g=>{g.key==="Escape"&&o()},m=g=>{u.current&&!u.current.contains(g.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",m),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",m)}},[e,o]),x.useEffect(()=>{if(e){const h=s.current[t];h?h.focus():u.current?.querySelector("button[data-bow-type]")?.focus()}},[e,t]);const f=h=>{a(h),o()},d=h=>{const m=h.target;if(!m.closest('[role="radio"]'))return;const g=m.getAttribute("data-bow-type"),y=n.findIndex(S=>S.type===g);if(y===-1)return;const b=window.innerWidth<=768?2:3;let A=-1;switch(h.key){case"Enter":case" ":h.preventDefault(),f(g);return;case"ArrowRight":h.preventDefault(),A=(y+1)%n.length;break;case"ArrowLeft":h.preventDefault(),A=(y-1+n.length)%n.length;break;case"ArrowDown":h.preventDefault(),A=y+b,A>=n.length&&(A=A%b,A>=n.length&&(A=n.length-1));break;case"ArrowUp":h.preventDefault(),A=y-b,A<0&&(A=Math.floor((n.length-1)/b)*b+y%b,A>=n.length&&(A=n.length-1));break;default:return}if(A!==-1){const S=n[A].type;s.current[S]?.focus()}};return e?E.jsx(y4,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"bow-type-modal-title",children:E.jsxs(b4,{ref:u,children:[E.jsxs(x4,{children:[E.jsx(w4,{id:"bow-type-modal-title",children:"Select Bow Type"}),E.jsx(T4,{onClick:o,"aria-label":"Close bow type selector",title:"Close",children:"×"})]}),E.jsx(S4,{children:E.jsx(A4,{role:"radiogroup","aria-labelledby":"bow-type-modal-title",onKeyDown:d,children:n.map(h=>E.jsxs(E4,{ref:m=>{s.current[h.type]=m},$isSelected:t===h.type,onClick:()=>f(h.type),"data-bow-type":h.type,role:"radio","aria-checked":t===h.type,"aria-label":`Select ${h.displayName} bow`,title:`Select ${h.displayName} bow`,children:[E.jsx(tv,{iconPath:h.iconPath,alt:`${h.displayName} bow icon`,size:32}),E.jsx(O4,{children:h.displayName})]},h.type))})})]})}):null},j4=T.button`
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
`,C4=T.div`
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
`,M4=T.div`
  position: relative;
  display: flex;
  align-items: center;
`,k4=x.memo(({className:e,"data-testid":t})=>{const{selectedBowType:n,selectedBowTypeConfig:a,availableBowTypes:o,selectBowType:u}=ev(),[s,f]=x.useState(!1),d=()=>{f(!0)},h=()=>{f(!1)},m=g=>{u(g)};return E.jsxs(M4,{className:e,"data-testid":t,children:[E.jsxs(j4,{onClick:d,"aria-label":`Current bow type: ${a.displayName}. Click to change bow type.`,title:`Current: ${a.displayName} bow`,"data-testid":"bow-type-selector-button",children:[E.jsx(tv,{iconPath:a.iconPath,alt:`${a.displayName} bow`,size:28}),E.jsx("span",{style:{position:"absolute",left:"-9999px"},children:a.displayName}),E.jsx(C4,{"aria-hidden":"true"})]}),E.jsx(lE,{isOpen:s,selectedBowType:n,availableBowTypes:o,onSelect:m,onClose:h})]})}),Y1={"40cm":{size:"40cm",displayName:"40cm",description:"Indoor target (small)",diameter:Fl["40cm"].totalDiameter},"80cm":{size:"80cm",displayName:"80cm",description:"Indoor target (large)",diameter:Fl["80cm"].totalDiameter},"122cm":{size:"122cm",displayName:"122cm",description:"Outdoor target",diameter:Fl["122cm"].totalDiameter}};function uE(e,t){const{defaultTargetSize:n}=cf(),[a,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const h=m=>{const g=m.detail.profile;o(g.defaultTargetSize)};return window.addEventListener("profileUpdated",h),()=>window.removeEventListener("profileUpdated",h)},[]);const u=e?.targetSize??a,s=Object.values(Y1),f=x.useCallback(h=>{o(h),t?.(h)},[t]),d=Y1[u];return{selectedTargetSize:u,selectedTargetConfig:d,availableTargetSizes:s,selectTargetSize:f}}const D4=T.div`
  width: ${e=>e.$iconSize}px;
  height: ${e=>e.$iconSize}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,_4=T.div`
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
`,nv=({size:e,iconSize:t=24,className:n})=>E.jsx(D4,{$iconSize:t,className:n,children:E.jsx(_4,{$iconSize:t,$targetSize:e})}),z4=T.div`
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
`,P4=T.div`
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
`,N4=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,R4=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,L4=T.div`
  padding: 20px 24px 24px;
`,$4=T.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
`,U4=T.button`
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
`,B4=T.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`,I4=T.span`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
`,q4=T.span`
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.2;
`,H4=T.button`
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
`,cE=({isOpen:e,selectedTargetSize:t,availableTargetSizes:n,onSelect:a,onClose:o})=>{const u=x.useRef(null),s=x.useRef({});x.useEffect(()=>{if(!e)return;const h=g=>{g.key==="Escape"&&o()},m=g=>{u.current&&!u.current.contains(g.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",m),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",m)}},[e,o]),x.useEffect(()=>{if(e){const h=s.current[t];h?h.focus():u.current?.querySelector("button[data-target-size]")?.focus()}},[e,t]);const f=h=>{a(h),o()},d=h=>{const m=h.target;if(!m.closest('[role="radio"]'))return;const g=m.getAttribute("data-target-size"),y=n.findIndex(A=>A.size===g);if(y===-1)return;let b=-1;switch(h.key){case"Enter":case" ":h.preventDefault(),f(g);return;case"ArrowDown":h.preventDefault(),b=(y+1)%n.length;break;case"ArrowUp":h.preventDefault(),b=(y-1+n.length)%n.length;break;default:return}if(b!==-1){const A=n[b].size;s.current[A]?.focus()}};return e?E.jsx(z4,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"target-size-modal-title",children:E.jsxs(P4,{ref:u,children:[E.jsxs(N4,{children:[E.jsx(R4,{id:"target-size-modal-title",children:"Select Target Size"}),E.jsx(H4,{onClick:o,"aria-label":"Close target size selector",title:"Close",children:"×"})]}),E.jsx(L4,{children:E.jsx($4,{role:"radiogroup","aria-labelledby":"target-size-modal-title",onKeyDown:d,children:n.map(h=>E.jsxs(U4,{ref:m=>{s.current[h.size]=m},$isSelected:t===h.size,onClick:()=>f(h.size),"data-target-size":h.size,"data-testid":`target-size-option-${h.size}`,role:"radio","aria-checked":t===h.size,"aria-label":`Select ${h.displayName} target size. ${h.description}.`,title:`Select ${h.displayName} target size`,children:[E.jsx(nv,{size:h.size,iconSize:40}),E.jsxs(B4,{children:[E.jsx(I4,{children:h.displayName}),E.jsx(q4,{children:h.description})]})]},h.size))})})]})}):null},Y4=T.button`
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
`,G4=T.div`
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
`,K4=T.div`
  position: relative;
  display: flex;
  align-items: center;
`,X4=x.memo(({currentEnd:e,onSelect:t,className:n,"data-testid":a})=>{const{selectedTargetSize:o,selectedTargetConfig:u,availableTargetSizes:s,selectTargetSize:f}=uE(e,t),[d,h]=x.useState(!1),m=()=>{h(!0)},g=()=>{h(!1)},y=b=>{f(b)};return E.jsxs(K4,{className:n,"data-testid":a,children:[E.jsxs(Y4,{onClick:m,role:"button","aria-haspopup":"dialog","aria-label":`Current target size: ${u.displayName}. Click to change target size.`,title:`Current: ${u.displayName} target`,"data-testid":"target-size-selector-button",children:[E.jsx(nv,{size:o,iconSize:28}),E.jsx("span",{style:{position:"absolute",left:"-9999px"},children:u.displayName}),E.jsx(G4,{"aria-hidden":"true"})]}),E.jsx(cE,{isOpen:d,selectedTargetSize:o,availableTargetSizes:s,onSelect:y,onClose:g})]})});function sE(){const{profilePictureUrl:e,profilePictureMetadata:t,isLoading:n,refreshProfilePicture:a}=Jg(),[o,u]=x.useState(null),[s,f]=x.useState(null),d=x.useCallback(async b=>{try{if(b.size>5*1024*1024)throw new Error("File size too large. Maximum size is 5MB.");if(!["image/jpeg","image/png","image/webp"].includes(b.type))throw new Error("Only JPEG, PNG, and WebP images are allowed.");try{return await cr.uploadProfilePicture(b),await a(),s&&URL.revokeObjectURL(s),u(null),f(null),!0}catch(S){const w=S;if(w.message?.includes("profile")||w.status===404){const j=URL.createObjectURL(b);return u(b),f(j),!0}else throw S}}catch{return!1}},[s,a]),h=x.useCallback(async()=>{try{return await cr.deleteProfilePicture(),await a(),!0}catch{return!1}},[a]),m=x.useCallback(async()=>{if(!o)return!1;try{return await cr.uploadProfilePicture(o),s&&URL.revokeObjectURL(s),u(null),f(null),await a(),!0}catch{return!1}},[o,s,a]),g=x.useCallback(()=>{s&&URL.revokeObjectURL(s),u(null),f(null)},[s]),y=s||e;return{profilePictureUrl:y,metadata:t,isLoading:n,hasProfilePicture:y!==null,hasTemporaryImage:o!==null,uploadProfilePicture:d,deleteProfilePicture:h,saveTemporaryImage:m,clearTemporaryImage:g}}const yo=new Map;async function Qm(e,t){try{const n=yo.get(e);if(n)return n;const a=await fetch(e,{headers:{"X-Session-Token":t}});if(!a.ok)return null;const o=await a.blob(),u=URL.createObjectURL(o);return yo.set(e,u),u}catch{return null}}function fE(e){return yo.get(e)}function Fm(e,t){yo.set(e,t)}function V4(){yo.forEach(e=>URL.revokeObjectURL(e)),yo.clear()}const gG=Object.freeze(Object.defineProperty({__proto__:null,cacheBlobUrl:Fm,clearBlobUrlCache:V4,getCachedBlobUrl:fE,preloadImageToCache:Qm},Symbol.toStringTag,{value:"Module"})),Z4=T.img`
  /* Inherit all styling from parent */
`,rv=T.div`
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
`,Q4=T(rv)`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
`,F4=T(rv)`
  background: #fef2f2;
  border: 2px dashed #fca5a5;
  color: #dc2626;
`,av=({src:e,alt:t,className:n,onError:a,sessionToken:o})=>{const[u,s]=x.useState(null),[f,d]=x.useState(!1),[h,m]=x.useState(!0),g=x.useRef(null),y=x.useRef("");return x.useEffect(()=>{if(!e){m(!1);return}const b=fE(e);if(b){s(b),d(!1),m(!1),y.current=e;return}return m(!0),d(!1),y.current=e,g.current&&g.current.abort(),g.current=new AbortController,(async()=>{try{const S=o||await Ca();if(!S)throw new Error("No session token available");const w=await fetch(e,{headers:{"X-Session-Token":S},signal:g.current?.signal});if(!w.ok)throw new Error(`HTTP ${w.status}`);const j=await w.blob(),M=URL.createObjectURL(j);Fm(e,M),s(M),d(!1),m(!1)}catch(S){if(S instanceof Error&&S.name==="AbortError")return;try{const w=await fetch(e,{signal:g.current?.signal});if(!w.ok)throw new Error(`HTTP ${w.status}`);const j=await w.blob(),M=URL.createObjectURL(j);Fm(e,M),s(M),d(!1),m(!1)}catch(w){if(w instanceof Error&&w.name==="AbortError")return;Ca().then(j=>{}),d(!0),m(!1),a?.()}}})(),()=>{g.current&&g.current.abort()}},[e,o,a]),h?E.jsx(Q4,{className:n,children:"Loading image..."}):f?E.jsx(F4,{className:n,children:"Failed to load image"}):u?E.jsx(Z4,{src:u,alt:t,className:n}):E.jsx(rv,{className:n,children:"No image available"})},W4=T.button`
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
`,J4=T.img`
  width: 20px;
  height: 20px;
  object-fit: contain;

  @media (max-width: 768px) {
    width: 18px;
    height: 18px;
  }
`,eD=T.span`
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 1;
  color: #1e40af; /* Matching the hasProfile color */

  @media (max-width: 768px) {
    font-size: 14px;
  }
`,tD=T(av)`
  width: 100%;
  height: 100%;
  border-radius: 6px; /* Match button border radius minus 2px */
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
`,nD=T.svg`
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
`,rD=x.memo(Br.forwardRef(({onClick:e,className:t,"data-testid":n},a)=>{const{profile:o}=uf(),{profilePictureUrl:u,hasProfilePicture:s}=sE(),[f,d]=x.useState(null),[h,m]=x.useState(!1);x.useEffect(()=>{const S=w=>{d(w.detail.profile)};return window.addEventListener("profileUpdated",S),()=>window.removeEventListener("profileUpdated",S)},[]),x.useEffect(()=>{m(!1)},[u]);const g=f||o,y=g!==null,b=S=>{const w=S.split(" ").filter(Boolean);return w.length===0?"":w.length===1?w[0][0].toUpperCase():(w[0][0]+w[w.length-1][0]).toUpperCase()},A=()=>s&&u&&!h?E.jsx(tD,{src:u,alt:"Profile Picture",onError:()=>{m(!0)}}):y&&g?.displayName?E.jsx(eD,{children:b(g.displayName)}):E.jsx(J4,{src:Ea("/images/silhouette.png"),alt:"Profile Silhouette"});return E.jsxs(W4,{ref:a,$hasProfile:y||s,onClick:e,className:t,"data-testid":n,"aria-label":y?"Edit profile":"Create profile",title:y?"Edit profile":"Create profile",children:[A(),E.jsx(nD,{$hasProfile:y||s,viewBox:"0 0 24 24",role:"img","aria-hidden":"true",children:E.jsx("path",{d:"M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"})})]})}));function iv(e,t){const{defaultDistance:n}=cf(),[a,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const d=h=>{const m=h.detail.profile;o(m.defaultDistance)};return window.addEventListener("profileUpdated",d),()=>window.removeEventListener("profileUpdated",d)},[]);const u=e?.arrows&&e.arrows.length>0&&e.distance?e.distance:a,s=xs,f=x.useCallback(d=>{o(d),t?.(d)},[t]);return{selectedDistance:u,availableDistances:s,selectDistance:f}}const aD=T.div`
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
`,iD=T.div`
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
`,oD=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,lD=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,uD=T.div`
  padding: 20px 24px 24px;
`,cD=T.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,sD=T.button`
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
`,fD=T.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,dD=T.button`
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
`,dE=({isOpen:e,selectedDistance:t,availableDistances:n,onSelect:a,onClose:o})=>{const u=x.useRef(null),s=x.useRef({});x.useEffect(()=>{if(!e)return;const h=g=>{g.key==="Escape"&&o()},m=g=>{u.current&&!u.current.contains(g.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",m),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",m)}},[e,o]),x.useEffect(()=>{if(e){const h=s.current[t.label];h&&h.focus()}},[e,t]);const f=h=>{a(h),o()},d=h=>{const m=h.target;if(!m.closest('[role="radio"]'))return;const g=m.getAttribute("data-distance"),y=n.findIndex(S=>S.label===g);if(y===-1)return;let b=-1;const A=window.innerWidth<=768?2:3;switch(h.key){case"Enter":case" ":h.preventDefault(),f(n[y]);return;case"ArrowRight":h.preventDefault(),b=(y+1)%n.length;break;case"ArrowLeft":h.preventDefault(),b=(y-1+n.length)%n.length;break;case"ArrowDown":h.preventDefault(),b=y+A,b>=n.length&&(b=b%A,b>=n.length&&(b=n.length-1));break;case"ArrowUp":h.preventDefault(),b=y-A,b<0&&(b=Math.floor((n.length-1)/A)*A+y%A,b>=n.length&&(b=n.length-1));break;default:return}if(b!==-1){const S=n[b];s.current[S.label]?.focus()}};return e?E.jsx(aD,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"distance-modal-title",children:E.jsxs(iD,{ref:u,children:[E.jsxs(oD,{children:[E.jsx(lD,{id:"distance-modal-title",children:"Select Distance"}),E.jsx(dD,{onClick:o,"aria-label":"Close distance selector",title:"Close",children:"×"})]}),E.jsx(uD,{children:E.jsx(cD,{role:"radiogroup","aria-labelledby":"distance-modal-title",onKeyDown:d,children:n.map(h=>E.jsx(sD,{ref:m=>{s.current[h.label]=m},$isSelected:t.label===h.label,onClick:()=>f(h),"data-distance":h.label,role:"radio","aria-checked":t.label===h.label,"aria-label":`Select ${h.label}`,title:`Select ${h.label}`,children:E.jsx(fD,{children:h.label})},h.label))})})]})}):null},hD=T.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`,pD=T.div`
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
`,mD=T(av)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,gD=T.div`
  width: 96px;
  height: 96px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 96px;
`,vD=T.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
`,sp=T.button`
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
`,yD=T.input`
  display: none;
`,fp=T.div`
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
`,bD=T.div`
  font-size: 12px;
  color: #ef4444;
  text-align: center;
  margin-top: 8px;
`,xD=T.div`
  font-size: 12px;
  color: #6b7280;
  text-align: center;
  max-width: 200px;

  @media (max-width: 768px) {
    display: none;
  }
`,wD=({className:e})=>{const{profilePictureUrl:t,hasProfilePicture:n,isLoading:a,uploadProfilePicture:o,deleteProfilePicture:u,saveTemporaryImage:s,hasTemporaryImage:f}=sE(),d=x.useRef(null),[h,m]=x.useState(null),[g,y]=x.useState(!1),b=x.useCallback(()=>{m("Failed to load profile picture")},[]);Br.useEffect(()=>{const j=async()=>{if(f)try{await s()}catch{}};if(f)return window.addEventListener("profileUpdated",j),()=>window.removeEventListener("profileUpdated",j)},[f,s]);const A=()=>{m(null),d.current?.click()},S=async j=>{const M=j.target.files?.[0];if(M){y(!0),m(null);try{await o(M)||m("Failed to upload profile picture")}catch(k){m(k instanceof Error?k.message:"Upload failed")}finally{y(!1),d.current&&(d.current.value="")}}},w=async()=>{y(!0),m(null);try{await u()||m("Failed to delete profile picture")}catch(j){m(j instanceof Error?j.message:"Delete failed")}finally{y(!1)}};return E.jsxs(hD,{className:e,"data-testid":"profile-picture-upload",children:[E.jsx(pD,{"data-testid":"profile-picture-container",children:n&&t?E.jsx(mD,{src:t,alt:"Profile Picture",onError:b,"data-testid":"profile-picture-preview"}):E.jsx(gD,{"data-testid":"profile-picture-placeholder",children:"👤"})}),E.jsx(vD,{children:n?E.jsxs(E.Fragment,{children:[E.jsx(sp,{type:"button",$variant:"secondary",onClick:A,disabled:a||g,"data-testid":"change-photo-button",children:g?E.jsx(fp,{}):"Change"}),E.jsx(sp,{type:"button",$variant:"danger",onClick:w,disabled:a||g,"data-testid":"remove-photo-button",children:g?E.jsx(fp,{}):"Remove"})]}):E.jsx(sp,{type:"button",$variant:"primary",onClick:A,disabled:a||g,"data-testid":"add-photo-button",children:g?E.jsx(fp,{}):"Add Photo"})}),E.jsx(xD,{children:"Supports JPEG, PNG, WebP up to 5MB"}),h&&E.jsx(bD,{"data-testid":"upload-error",children:h}),E.jsx(yD,{ref:d,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:S})]})};function SD(){navigator.storage?.persist&&navigator.storage.persisted().then(e=>e?!0:navigator.storage.persist()).then(e=>{}).catch(e=>{})}const hE="Data is stored on this device — export to back up; on iPhone, add to Home Screen to keep it.",Wm="aircherlog-local-backup",pE=1;function AD(e){return new Promise((t,n)=>{const a=new FileReader;a.onload=()=>t(String(a.result)),a.onerror=()=>n(a.error),a.readAsDataURL(e)})}async function ED(e){return(await fetch(e)).blob()}async function G1(e){const{blob:t,...n}=e;return{...n,dataUrl:await AD(t)}}async function K1(e){const{dataUrl:t,...n}=e;return{...n,blob:await ED(t)}}async function OD(){const[e,t,n]=await Promise.all([IA().exportData(),sk(),fk()]);return{format:Wm,version:pE,exportedAt:new Date().toISOString(),data:e,profilePicture:t?await G1(t):null,endPictures:await Promise.all(n.map(G1))}}async function TD(){const e=await OD(),t=new Blob([JSON.stringify(e)],{type:"application/json"}),n=URL.createObjectURL(t),a=document.createElement("a");a.href=n,a.download=`aircherlog-backup-${e.exportedAt.slice(0,10)}.json`,document.body.appendChild(a),a.click(),document.body.removeChild(a),setTimeout(()=>URL.revokeObjectURL(n),1e4)}function dp(e){return Array.isArray(e)&&e.every(t=>t&&typeof t=="object"&&typeof t.id=="string")}function jD(e){let t;try{t=JSON.parse(e)}catch{throw new Error("This file is not valid JSON.")}const n=t;if(!n||n.format!==Wm)throw new Error("This file is not an AIrcherlog backup.");if(typeof n.version!="number"||n.version>pE)throw new Error("This backup was made by a newer version of the app.");const a=n.data;if(!a||!dp(a.sessions)||!dp(a.ends)||!dp(a.arrows)||typeof a.seq!="number")throw new Error("This backup is incomplete or damaged.");return{format:Wm,version:n.version,exportedAt:String(n.exportedAt??""),data:a,profilePicture:n.profilePicture??null,endPictures:Array.isArray(n.endPictures)?n.endPictures:[]}}async function CD(e){const t=e.profilePicture?await K1(e.profilePicture):null,n=await Promise.all(e.endPictures.map(K1));await IA().replaceData(e.data),await uk(t),await ck();for(const a of n)await qA({...a,isSynced:!0})}const MD=T.div`
  margin-bottom: 24px;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;

  @media (max-width: 768px) {
    margin-bottom: 16px;
  }
`,kD=T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
`,DD=T.p`
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #4b5563;
`,_D=T.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`,X1=T.button`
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
`,zD=T.p`
  margin: 8px 0 0 0;
  font-size: 13px;
  color: ${e=>e.$error?"#dc2626":"#047857"};
`;function PD(){const e=x.useRef(null),[t,n]=x.useState(!1),[a,o]=x.useState(null),u=async()=>{n(!0),o(null);try{await TD(),o({message:"Backup file downloaded.",error:!1})}catch{o({message:"Export failed.",error:!0})}finally{n(!1)}},s=async f=>{o(null);let d;try{d=jD(await f.text())}catch(m){o({message:m instanceof Error?m.message:"Invalid file.",error:!0});return}const h=d.data.sessions.length;if(window.confirm(`Replace all data on this device with this backup (${h} session${h===1?"":"s"})? Data not in the backup will be lost.`)){n(!0);try{await CD(d),window.location.reload()}catch{o({message:"Import failed.",error:!0}),n(!1)}}};return E.jsxs(MD,{"data-testid":"local-data-section",children:[E.jsx(kD,{children:"Your data"}),E.jsx(DD,{children:hE}),E.jsxs(_D,{children:[E.jsx(X1,{type:"button",onClick:u,disabled:t,"data-testid":"export-data-button",children:"Export data"}),E.jsx(X1,{type:"button",onClick:()=>e.current?.click(),disabled:t,"data-testid":"import-data-button",children:"Import data"}),E.jsx("input",{ref:e,type:"file",accept:"application/json,.json",style:{display:"none"},"data-testid":"import-data-input",onChange:f=>{const d=f.target.files?.[0];f.target.value="",d&&s(d)}})]}),a&&E.jsx(zD,{$error:a.error,role:"status",children:a.message})]})}const ND=T.div`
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
`,RD=T.div`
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
`,LD=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
  position: relative;

  @media (max-width: 768px) {
    padding: 16px 20px 12px;
  }
`,$D=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,UD=T.button`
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
`,BD=T.div`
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
`,hp=T.div`
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 768px) {
    margin-bottom: 16px;
  }
`,ID=T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;

  @media (max-width: 768px) {
    font-size: 15px;
    margin: 0 0 12px 0;
  }
`,qD=T.div`
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }
`,HD=T.label`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
`,YD=T.input`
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
`,GD=T.div`
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
`,KD=T.span`
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`,XD=T.div`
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
`,V1=T.button`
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
`,VD=T.div`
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
`,ZD=T.div`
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
`,pp=T.div`
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  text-align: center;
  margin-top: 8px;
`,mp=T.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`,ov=T.button`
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
`,lv=T.div`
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
`,QD=({selectedBowType:e,availableBowTypes:t,onSelect:n,"data-testid":a})=>{const[o,u]=x.useState(!1),s=t.find(f=>f.type===e);return E.jsxs("div",{"data-testid":a,children:[E.jsxs(ov,{type:"button",onClick:()=>u(!0),"aria-label":`Current bow type: ${s?.displayName}. Click to change bow type.`,title:`Current: ${s?.displayName} bow`,"data-testid":"bow-type-selector-button",children:[E.jsx(tv,{iconPath:s?.iconPath||Ea("/images/bow/ic_bow_recurve_black_24dp.svg"),alt:`${s?.displayName} bow`,size:28}),E.jsx("span",{style:{position:"absolute",left:"-9999px"},children:s?.displayName}),E.jsx(lv,{"aria-hidden":"true"})]}),E.jsx(lE,{isOpen:o,selectedBowType:e,availableBowTypes:t,onSelect:n,onClose:()=>u(!1)})]})},FD=({selectedDistance:e,availableDistances:t,onSelect:n,"data-testid":a})=>{const[o,u]=x.useState(!1),s=e?.label||"Select Distance";return E.jsxs("div",{"data-testid":a,children:[E.jsxs(ov,{type:"button",onClick:()=>u(!0),"aria-label":`Current distance: ${s}. Click to change distance.`,title:`Current: ${s}`,"data-testid":"distance-selector-button",children:[s,E.jsx("span",{style:{position:"absolute",left:"-9999px"},children:s}),E.jsx(lv,{"aria-hidden":"true"})]}),E.jsx(dE,{isOpen:o,selectedDistance:e,availableDistances:t,onSelect:n,onClose:()=>u(!1)})]})},WD=({selectedTargetSize:e,availableTargetSizes:t,onSelect:n,"data-testid":a})=>{const[o,u]=x.useState(!1),s=t.find(f=>f.size===e);return E.jsxs("div",{"data-testid":a,children:[E.jsxs(ov,{type:"button",onClick:()=>u(!0),"aria-label":`Current target size: ${s?.displayName}. Click to change target size.`,title:`Current: ${s?.displayName} target`,"data-testid":"target-size-selector-button",children:[E.jsx(nv,{size:e,iconSize:28}),E.jsx("span",{style:{position:"absolute",left:"-9999px"},children:s?.displayName}),E.jsx(lv,{"aria-hidden":"true"})]}),E.jsx(cE,{isOpen:o,selectedTargetSize:e,availableTargetSizes:t,onSelect:n,onClose:()=>u(!1)})]})},JD=x.memo(({isOpen:e,onClose:t,triggerElementRef:n})=>{const a=x.useRef(null),o=x.useRef(null),u=x.useRef(null),s=x.useRef(null),{profile:f,saveProfile:d,validationErrors:h,validateDisplayName:m}=uf(),{availableBowTypes:g,selectedBowType:y}=ev(),{availableDistances:b,selectedDistance:A}=iv(),{availableTargetSizes:S,selectedTargetSize:w}=uE(),[j,M]=x.useState({displayName:"",defaultBowType:y,defaultDistance:A,defaultTargetSize:w}),[k,P]=x.useState(!1),[_,L]=x.useState(!1),[Y,Q]=x.useState(null);x.useEffect(()=>{e&&requestAnimationFrame(()=>{M({displayName:f?.displayName||"",defaultBowType:y,defaultDistance:A||b[0]||{value:18,label:"18m"},defaultTargetSize:w}),L(!1),Q(null)})},[e,f,y,A,w,b]),x.useEffect(()=>{if(j.displayName.length>ho)Q(`Display name must be no more than ${ho} characters`);else{const $=m(j.displayName);Q($)}},[j.displayName,m]),x.useEffect(()=>{!e&&n?.current&&n.current.focus()},[e,n]),x.useEffect(()=>{if(!e)return;const $={overflow:document.body.style.overflow,position:document.body.style.position,width:document.body.style.width};return document.body.style.overflow="hidden",document.body.style.position="fixed",document.body.style.width="100%",()=>{document.body.style.overflow=$.overflow,document.body.style.position=$.position,document.body.style.width=$.width}},[e]),x.useEffect(()=>{if(!e)return;const $=a.current?.querySelector("[data-modal-body]");if(!$)return;let X;const oe=()=>{if(document.activeElement instanceof HTMLElement){const fe=document.activeElement.tagName.toLowerCase();(fe==="input"||fe==="textarea")&&(clearTimeout(X),X=setTimeout(()=>{document.activeElement.blur()},100))}};return $.addEventListener("scroll",oe,{passive:!0}),()=>{$.removeEventListener("scroll",oe),clearTimeout(X)}},[e]),x.useEffect(()=>{if(!e)return;const $=oe=>{if(oe.key==="Escape"){t();return}if(oe.key==="Tab"){const fe=a.current?.querySelectorAll('input, select, button:not([disabled]), [tabindex="0"]');if(fe&&fe.length>0){const Se=fe[0],Re=fe[fe.length-1];oe.shiftKey&&document.activeElement===Se?(oe.preventDefault(),Re.focus()):!oe.shiftKey&&document.activeElement===Re&&(oe.preventDefault(),Se.focus())}}},X=oe=>{a.current&&!a.current.contains(oe.target)&&t()};return document.addEventListener("keydown",$),document.addEventListener("mousedown",X),()=>{document.removeEventListener("keydown",$),document.removeEventListener("mousedown",X)}},[e,t]),x.useEffect(()=>{e&&s.current&&requestAnimationFrame(()=>{s.current?.focus()})},[e]);const W=x.useCallback(($,X)=>{M(oe=>{const fe={...oe,[$]:X};return L(!0),fe})},[]),le=async $=>{$.preventDefault(),P(!0);try{await d(j)&&(L(!1),t(),window.dispatchEvent(new CustomEvent("profileSaveSuccess",{detail:{message:"Profile updated successfully"}})))}finally{P(!1)}},te=()=>{t()},ae=Y||h.displayName,ge=j.displayName.length>ho,ye=_&&!k&&!ge;return e?E.jsx(ND,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"profile-modal-title",children:E.jsxs(RD,{ref:a,"data-testid":"profile-modal",children:[E.jsxs(LD,{children:[E.jsx($D,{id:"profile-modal-title",children:"Edit Profile"}),E.jsx(UD,{ref:s,onClick:t,"aria-label":"Close profile editor",title:"Close",children:"×"})]}),E.jsx(BD,{"data-modal-body":!0,children:E.jsxs("form",{onSubmit:le,children:[E.jsx(hp,{children:E.jsx(wD,{})}),E.jsx(hp,{children:E.jsxs(qD,{children:[E.jsx(HD,{htmlFor:"displayName",children:"Name"}),E.jsx(YD,{ref:o,id:"displayName",type:"text",value:j.displayName,onChange:$=>W("displayName",$.target.value),placeholder:"Enter your name",maxLength:ho+10,$hasError:!!ae,"aria-describedby":ae?"displayName-error":void 0}),ae&&E.jsxs(GD,{id:"displayName-error",role:"alert",children:[E.jsx(KD,{children:"⚠"}),ae]})]})}),E.jsxs(hp,{children:[E.jsx(ID,{children:"Archery Preferences"}),E.jsxs(ZD,{children:[E.jsxs(mp,{children:[E.jsx(QD,{selectedBowType:j.defaultBowType,availableBowTypes:g,onSelect:$=>W("defaultBowType",$),"data-testid":"profile-bow-type-selector"}),E.jsx(pp,{children:"Bow Type"})]}),E.jsxs(mp,{children:[E.jsx(FD,{selectedDistance:j.defaultDistance,availableDistances:b,onSelect:$=>W("defaultDistance",$),"data-testid":"profile-distance-selector"}),E.jsx(pp,{children:"Distance"})]}),E.jsxs(mp,{children:[E.jsx(WD,{selectedTargetSize:j.defaultTargetSize,availableTargetSizes:S,onSelect:$=>W("defaultTargetSize",$),"data-testid":"profile-target-size-selector"}),E.jsx(pp,{children:"Target Size"})]})]})]}),E.jsx(PD,{}),E.jsxs(XD,{children:[E.jsx(V1,{ref:u,type:"submit",$variant:"primary",disabled:!ye,"aria-label":"Save",title:"Save",children:k?E.jsx(VD,{}):E.jsx("span",{style:{color:"#10b981"},children:"✓"})}),E.jsxs(V1,{type:"button",$variant:"secondary",onClick:te,disabled:k,"aria-label":"Cancel",title:"Cancel",children:[E.jsx("span",{style:{color:"#ef4444"},children:"✕"}),E.jsx("span",{style:{position:"absolute",left:"-9999px"},children:"Cancel"})]})]})]})})]})}):null});function e_(e,t=!0){const[n,a]=x.useState({bowType:"all",distance:"all",targetSize:"all",timeRangeType:"sessions",timeRangeValue:10}),[o,u]=x.useState(null),[s,f]=x.useState(!1),[d,h]=x.useState(null),m=x.useCallback(async()=>{f(!0),h(null);try{const y=await Fn.getMetrics(n);u(y)}catch(y){const b=y instanceof Error?y.message:"Failed to fetch metrics";h(b)}finally{f(!1)}},[n]),g=x.useCallback(async()=>{await m()},[m]);return x.useEffect(()=>{t&&m()},[m,t]),{data:o,loading:s,error:d,filters:n,setFilters:a,refetch:g}}const t_=T.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,n_=T.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,r_=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,qc=T.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Hc=T.label`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.3px;
`,Yc=T.select`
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
`,a_=T.input`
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
`,i_=T.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`,o_=T.button`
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
`,l_=T.div`
  display: flex;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`,u_=({filters:e,onFiltersChange:t})=>{const n=d=>{t({...e,bowType:d.target.value})},a=d=>{t({...e,distance:d.target.value})},o=d=>{t({...e,targetSize:d.target.value})},u=d=>{t({...e,timeRangeType:d.target.value})},s=d=>{const h=parseInt(d.target.value,10);!isNaN(h)&&h>0&&t({...e,timeRangeValue:h})},f=()=>{t({bowType:"all",distance:"all",targetSize:"all",timeRangeType:"sessions",timeRangeValue:10})};return E.jsxs(t_,{children:[E.jsx(n_,{children:"Filter Metrics"}),E.jsxs(r_,{children:[E.jsxs(qc,{children:[E.jsx(Hc,{htmlFor:"bow-type-filter",children:"Bow Type"}),E.jsxs(Yc,{id:"bow-type-filter",value:e.bowType,onChange:n,children:[E.jsx("option",{value:"all",children:"All Bow Types"}),E.jsx("option",{value:"compound",children:"Compound"}),E.jsx("option",{value:"recurve",children:"Recurve"}),E.jsx("option",{value:"barebow",children:"Barebow"}),E.jsx("option",{value:"longbow",children:"Longbow"}),E.jsx("option",{value:"horse",children:"Horse Bow"}),E.jsx("option",{value:"yumi",children:"Yumi"})]})]}),E.jsxs(qc,{children:[E.jsx(Hc,{htmlFor:"distance-filter",children:"Distance"}),E.jsxs(Yc,{id:"distance-filter",value:e.distance,onChange:a,children:[E.jsx("option",{value:"all",children:"All Distances"}),E.jsx("option",{value:"18",children:"18m"}),E.jsx("option",{value:"25",children:"25m"}),E.jsx("option",{value:"30",children:"30m"}),E.jsx("option",{value:"50",children:"50m"}),E.jsx("option",{value:"60",children:"60m"}),E.jsx("option",{value:"70",children:"70m"}),E.jsx("option",{value:"90",children:"90m"})]})]}),E.jsxs(qc,{children:[E.jsx(Hc,{htmlFor:"target-size-filter",children:"Target Size"}),E.jsxs(Yc,{id:"target-size-filter",value:e.targetSize,onChange:o,children:[E.jsx("option",{value:"all",children:"All Target Sizes"}),E.jsx("option",{value:"40cm",children:"40cm"}),E.jsx("option",{value:"80cm",children:"80cm"}),E.jsx("option",{value:"122cm",children:"122cm"})]})]}),E.jsxs(qc,{children:[E.jsx(Hc,{htmlFor:"time-range-filter",children:"Time Range"}),E.jsxs(i_,{children:[E.jsxs(Yc,{id:"time-range-filter",value:e.timeRangeType,onChange:u,children:[E.jsx("option",{value:"sessions",children:"Sessions"}),E.jsx("option",{value:"days",children:"Days"})]}),E.jsx(a_,{type:"number",min:"1",value:e.timeRangeValue,onChange:s,placeholder:"Value"})]})]})]}),E.jsx(l_,{children:E.jsx(o_,{onClick:f,children:"Reset to Defaults"})})]})},c_=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,gp=T.div`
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
`,vp=T.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
`,yp=T.div`
  font-size: 36px;
  font-weight: 700;
  color: ${e=>e.$color||"#1f2937"};
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`,Z1=T.span`
  font-size: 20px;
  font-weight: 600;
  margin-left: 4px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`,s_=({summary:e})=>{const t=(a,o=1)=>a.toFixed(o),n=a=>a.toFixed(1);return E.jsxs(c_,{children:[E.jsxs(gp,{"data-testid":"average-stat",children:[E.jsx(vp,{children:"Average Per Arrow"}),E.jsx(yp,{$color:"#10b981",children:t(e.averagePerArrow,2)})]}),E.jsxs(gp,{"data-testid":"x-rate-stat",children:[E.jsx(vp,{children:"X-Ring Rate"}),E.jsxs(yp,{$color:"#ef4444",children:[n(e.xRate),E.jsx(Z1,{children:"%"})]})]}),E.jsxs(gp,{"data-testid":"ten-rate-stat",children:[E.jsx(vp,{children:"10-Ring Rate"}),E.jsxs(yp,{$color:"#3b82f6",children:[n(e.tenRate),E.jsx(Z1,{children:"%"})]})]})]})};function mE(e){var t,n,a="";if(typeof e=="string"||typeof e=="number")a+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=mE(e[t]))&&(a&&(a+=" "),a+=n)}else for(n in e)e[n]&&(a&&(a+=" "),a+=n);return a}function nt(){for(var e,t,n=0,a="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=mE(e))&&(a&&(a+=" "),a+=t);return a}var f_=["dangerouslySetInnerHTML","onCopy","onCopyCapture","onCut","onCutCapture","onPaste","onPasteCapture","onCompositionEnd","onCompositionEndCapture","onCompositionStart","onCompositionStartCapture","onCompositionUpdate","onCompositionUpdateCapture","onFocus","onFocusCapture","onBlur","onBlurCapture","onChange","onChangeCapture","onBeforeInput","onBeforeInputCapture","onInput","onInputCapture","onReset","onResetCapture","onSubmit","onSubmitCapture","onInvalid","onInvalidCapture","onLoad","onLoadCapture","onError","onErrorCapture","onKeyDown","onKeyDownCapture","onKeyPress","onKeyPressCapture","onKeyUp","onKeyUpCapture","onAbort","onAbortCapture","onCanPlay","onCanPlayCapture","onCanPlayThrough","onCanPlayThroughCapture","onDurationChange","onDurationChangeCapture","onEmptied","onEmptiedCapture","onEncrypted","onEncryptedCapture","onEnded","onEndedCapture","onLoadedData","onLoadedDataCapture","onLoadedMetadata","onLoadedMetadataCapture","onLoadStart","onLoadStartCapture","onPause","onPauseCapture","onPlay","onPlayCapture","onPlaying","onPlayingCapture","onProgress","onProgressCapture","onRateChange","onRateChangeCapture","onSeeked","onSeekedCapture","onSeeking","onSeekingCapture","onStalled","onStalledCapture","onSuspend","onSuspendCapture","onTimeUpdate","onTimeUpdateCapture","onVolumeChange","onVolumeChangeCapture","onWaiting","onWaitingCapture","onAuxClick","onAuxClickCapture","onClick","onClickCapture","onContextMenu","onContextMenuCapture","onDoubleClick","onDoubleClickCapture","onDrag","onDragCapture","onDragEnd","onDragEndCapture","onDragEnter","onDragEnterCapture","onDragExit","onDragExitCapture","onDragLeave","onDragLeaveCapture","onDragOver","onDragOverCapture","onDragStart","onDragStartCapture","onDrop","onDropCapture","onMouseDown","onMouseDownCapture","onMouseEnter","onMouseLeave","onMouseMove","onMouseMoveCapture","onMouseOut","onMouseOutCapture","onMouseOver","onMouseOverCapture","onMouseUp","onMouseUpCapture","onSelect","onSelectCapture","onTouchCancel","onTouchCancelCapture","onTouchEnd","onTouchEndCapture","onTouchMove","onTouchMoveCapture","onTouchStart","onTouchStartCapture","onPointerDown","onPointerDownCapture","onPointerMove","onPointerMoveCapture","onPointerUp","onPointerUpCapture","onPointerCancel","onPointerCancelCapture","onPointerEnter","onPointerEnterCapture","onPointerLeave","onPointerLeaveCapture","onPointerOver","onPointerOverCapture","onPointerOut","onPointerOutCapture","onGotPointerCapture","onGotPointerCaptureCapture","onLostPointerCapture","onLostPointerCaptureCapture","onScroll","onScrollCapture","onWheel","onWheelCapture","onAnimationStart","onAnimationStartCapture","onAnimationEnd","onAnimationEndCapture","onAnimationIteration","onAnimationIterationCapture","onTransitionEnd","onTransitionEndCapture"];function uv(e){if(typeof e!="string")return!1;var t=f_;return t.includes(e)}var d_=["aria-activedescendant","aria-atomic","aria-autocomplete","aria-busy","aria-checked","aria-colcount","aria-colindex","aria-colspan","aria-controls","aria-current","aria-describedby","aria-details","aria-disabled","aria-errormessage","aria-expanded","aria-flowto","aria-haspopup","aria-hidden","aria-invalid","aria-keyshortcuts","aria-label","aria-labelledby","aria-level","aria-live","aria-modal","aria-multiline","aria-multiselectable","aria-orientation","aria-owns","aria-placeholder","aria-posinset","aria-pressed","aria-readonly","aria-relevant","aria-required","aria-roledescription","aria-rowcount","aria-rowindex","aria-rowspan","aria-selected","aria-setsize","aria-sort","aria-valuemax","aria-valuemin","aria-valuenow","aria-valuetext","className","color","height","id","lang","max","media","method","min","name","style","target","width","role","tabIndex","accentHeight","accumulate","additive","alignmentBaseline","allowReorder","alphabetic","amplitude","arabicForm","ascent","attributeName","attributeType","autoReverse","azimuth","baseFrequency","baselineShift","baseProfile","bbox","begin","bias","by","calcMode","capHeight","clip","clipPath","clipPathUnits","clipRule","colorInterpolation","colorInterpolationFilters","colorProfile","colorRendering","contentScriptType","contentStyleType","cursor","cx","cy","d","decelerate","descent","diffuseConstant","direction","display","divisor","dominantBaseline","dur","dx","dy","edgeMode","elevation","enableBackground","end","exponent","externalResourcesRequired","fill","fillOpacity","fillRule","filter","filterRes","filterUnits","floodColor","floodOpacity","focusable","fontFamily","fontSize","fontSizeAdjust","fontStretch","fontStyle","fontVariant","fontWeight","format","from","fx","fy","g1","g2","glyphName","glyphOrientationHorizontal","glyphOrientationVertical","glyphRef","gradientTransform","gradientUnits","hanging","horizAdvX","horizOriginX","href","ideographic","imageRendering","in2","in","intercept","k1","k2","k3","k4","k","kernelMatrix","kernelUnitLength","kerning","keyPoints","keySplines","keyTimes","lengthAdjust","letterSpacing","lightingColor","limitingConeAngle","local","markerEnd","markerHeight","markerMid","markerStart","markerUnits","markerWidth","mask","maskContentUnits","maskUnits","mathematical","mode","numOctaves","offset","opacity","operator","order","orient","orientation","origin","overflow","overlinePosition","overlineThickness","paintOrder","panose1","pathLength","patternContentUnits","patternTransform","patternUnits","pointerEvents","pointsAtX","pointsAtY","pointsAtZ","preserveAlpha","preserveAspectRatio","primitiveUnits","r","radius","refX","refY","renderingIntent","repeatCount","repeatDur","requiredExtensions","requiredFeatures","restart","result","rotate","rx","ry","seed","shapeRendering","slope","spacing","specularConstant","specularExponent","speed","spreadMethod","startOffset","stdDeviation","stemh","stemv","stitchTiles","stopColor","stopOpacity","strikethroughPosition","strikethroughThickness","string","stroke","strokeDasharray","strokeDashoffset","strokeLinecap","strokeLinejoin","strokeMiterlimit","strokeOpacity","strokeWidth","surfaceScale","systemLanguage","tableValues","targetX","targetY","textAnchor","textDecoration","textLength","textRendering","to","transform","u1","u2","underlinePosition","underlineThickness","unicode","unicodeBidi","unicodeRange","unitsPerEm","vAlphabetic","values","vectorEffect","version","vertAdvY","vertOriginX","vertOriginY","vHanging","vIdeographic","viewTarget","visibility","vMathematical","widths","wordSpacing","writingMode","x1","x2","x","xChannelSelector","xHeight","xlinkActuate","xlinkArcrole","xlinkHref","xlinkRole","xlinkShow","xlinkTitle","xlinkType","xmlBase","xmlLang","xmlns","xmlnsXlink","xmlSpace","y1","y2","y","yChannelSelector","z","zoomAndPan","ref","key","angle"];function gE(e){if(typeof e!="string")return!1;var t=d_;return t.includes(e)}function vE(e){return typeof e=="string"&&e.startsWith("data-")}function dr(e){var t=Object.entries(e).filter(n=>{var[a]=n;return gE(a)||vE(a)});return Object.fromEntries(t)}function sf(e){if(e==null)return null;if(x.isValidElement(e)&&typeof e.props=="object"&&e.props!==null){var t=e.props;return dr(t)}return typeof e=="object"&&!Array.isArray(e)?dr(e):null}function Un(e){var t=Object.entries(e).filter(n=>{var[a]=n;return gE(a)||vE(a)||uv(a)});return Object.fromEntries(t)}function h_(e){return e==null?null:x.isValidElement(e)?Un(e.props):typeof e=="object"&&!Array.isArray(e)?Un(e):null}var p_=["children","width","height","viewBox","className","style","title","desc"];function Jm(){return Jm=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Jm.apply(null,arguments)}function m_(e,t){if(e==null)return{};var n,a,o=g_(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function g_(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var yE=x.forwardRef((e,t)=>{var{children:n,width:a,height:o,viewBox:u,className:s,style:f,title:d,desc:h}=e,m=m_(e,p_),g=u||{width:a,height:o,x:0,y:0},y=nt("recharts-surface",s);return x.createElement("svg",Jm({},Un(m),{className:y,width:a,height:o,style:f,viewBox:"".concat(g.x," ").concat(g.y," ").concat(g.width," ").concat(g.height),ref:t}),x.createElement("title",null,d),x.createElement("desc",null,h),n)}),v_=["children","className"];function eg(){return eg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},eg.apply(null,arguments)}function y_(e,t){if(e==null)return{};var n,a,o=b_(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function b_(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var Mo=x.forwardRef((e,t)=>{var{children:n,className:a}=e,o=y_(e,v_),u=nt("recharts-layer",a);return x.createElement("g",eg({className:u},Un(o),{ref:t}),n)}),x_=x.createContext(null);function st(e){return function(){return e}}const tg=Math.PI,ng=2*tg,ti=1e-6,w_=ng-ti;function bE(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function S_(e){let t=Math.floor(e);if(!(t>=0))throw new Error(`invalid digits: ${e}`);if(t>15)return bE;const n=10**t;return function(a){this._+=a[0];for(let o=1,u=a.length;o<u;++o)this._+=Math.round(arguments[o]*n)/n+a[o]}}class A_{constructor(t){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=t==null?bE:S_(t)}moveTo(t,n){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(t,n){this._append`L${this._x1=+t},${this._y1=+n}`}quadraticCurveTo(t,n,a,o){this._append`Q${+t},${+n},${this._x1=+a},${this._y1=+o}`}bezierCurveTo(t,n,a,o,u,s){this._append`C${+t},${+n},${+a},${+o},${this._x1=+u},${this._y1=+s}`}arcTo(t,n,a,o,u){if(t=+t,n=+n,a=+a,o=+o,u=+u,u<0)throw new Error(`negative radius: ${u}`);let s=this._x1,f=this._y1,d=a-t,h=o-n,m=s-t,g=f-n,y=m*m+g*g;if(this._x1===null)this._append`M${this._x1=t},${this._y1=n}`;else if(y>ti)if(!(Math.abs(g*d-h*m)>ti)||!u)this._append`L${this._x1=t},${this._y1=n}`;else{let b=a-s,A=o-f,S=d*d+h*h,w=b*b+A*A,j=Math.sqrt(S),M=Math.sqrt(y),k=u*Math.tan((tg-Math.acos((S+y-w)/(2*j*M)))/2),P=k/M,_=k/j;Math.abs(P-1)>ti&&this._append`L${t+P*m},${n+P*g}`,this._append`A${u},${u},0,0,${+(g*b>m*A)},${this._x1=t+_*d},${this._y1=n+_*h}`}}arc(t,n,a,o,u,s){if(t=+t,n=+n,a=+a,s=!!s,a<0)throw new Error(`negative radius: ${a}`);let f=a*Math.cos(o),d=a*Math.sin(o),h=t+f,m=n+d,g=1^s,y=s?o-u:u-o;this._x1===null?this._append`M${h},${m}`:(Math.abs(this._x1-h)>ti||Math.abs(this._y1-m)>ti)&&this._append`L${h},${m}`,a&&(y<0&&(y=y%ng+ng),y>w_?this._append`A${a},${a},0,1,${g},${t-f},${n-d}A${a},${a},0,1,${g},${this._x1=h},${this._y1=m}`:y>ti&&this._append`A${a},${a},0,${+(y>=tg)},${g},${this._x1=t+a*Math.cos(u)},${this._y1=n+a*Math.sin(u)}`)}rect(t,n,a,o){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${a=+a}v${+o}h${-a}Z`}toString(){return this._}}function xE(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{const a=Math.floor(n);if(!(a>=0))throw new RangeError(`invalid digits: ${n}`);t=a}return e},()=>new A_(t)}function cv(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function wE(e){this._context=e}wE.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:this._context.lineTo(e,t);break}}};function ff(e){return new wE(e)}function SE(e){return e[0]}function AE(e){return e[1]}function EE(e,t){var n=st(!0),a=null,o=ff,u=null,s=xE(f);e=typeof e=="function"?e:e===void 0?SE:st(e),t=typeof t=="function"?t:t===void 0?AE:st(t);function f(d){var h,m=(d=cv(d)).length,g,y=!1,b;for(a==null&&(u=o(b=s())),h=0;h<=m;++h)!(h<m&&n(g=d[h],h,d))===y&&((y=!y)?u.lineStart():u.lineEnd()),y&&u.point(+e(g,h,d),+t(g,h,d));if(b)return u=null,b+""||null}return f.x=function(d){return arguments.length?(e=typeof d=="function"?d:st(+d),f):e},f.y=function(d){return arguments.length?(t=typeof d=="function"?d:st(+d),f):t},f.defined=function(d){return arguments.length?(n=typeof d=="function"?d:st(!!d),f):n},f.curve=function(d){return arguments.length?(o=d,a!=null&&(u=o(a)),f):o},f.context=function(d){return arguments.length?(d==null?a=u=null:u=o(a=d),f):a},f}function Gc(e,t,n){var a=null,o=st(!0),u=null,s=ff,f=null,d=xE(h);e=typeof e=="function"?e:e===void 0?SE:st(+e),t=typeof t=="function"?t:st(t===void 0?0:+t),n=typeof n=="function"?n:n===void 0?AE:st(+n);function h(g){var y,b,A,S=(g=cv(g)).length,w,j=!1,M,k=new Array(S),P=new Array(S);for(u==null&&(f=s(M=d())),y=0;y<=S;++y){if(!(y<S&&o(w=g[y],y,g))===j)if(j=!j)b=y,f.areaStart(),f.lineStart();else{for(f.lineEnd(),f.lineStart(),A=y-1;A>=b;--A)f.point(k[A],P[A]);f.lineEnd(),f.areaEnd()}j&&(k[y]=+e(w,y,g),P[y]=+t(w,y,g),f.point(a?+a(w,y,g):k[y],n?+n(w,y,g):P[y]))}if(M)return f=null,M+""||null}function m(){return EE().defined(o).curve(s).context(u)}return h.x=function(g){return arguments.length?(e=typeof g=="function"?g:st(+g),a=null,h):e},h.x0=function(g){return arguments.length?(e=typeof g=="function"?g:st(+g),h):e},h.x1=function(g){return arguments.length?(a=g==null?null:typeof g=="function"?g:st(+g),h):a},h.y=function(g){return arguments.length?(t=typeof g=="function"?g:st(+g),n=null,h):t},h.y0=function(g){return arguments.length?(t=typeof g=="function"?g:st(+g),h):t},h.y1=function(g){return arguments.length?(n=g==null?null:typeof g=="function"?g:st(+g),h):n},h.lineX0=h.lineY0=function(){return m().x(e).y(t)},h.lineY1=function(){return m().x(e).y(n)},h.lineX1=function(){return m().x(a).y(t)},h.defined=function(g){return arguments.length?(o=typeof g=="function"?g:st(!!g),h):o},h.curve=function(g){return arguments.length?(s=g,u!=null&&(f=s(u)),h):s},h.context=function(g){return arguments.length?(g==null?u=f=null:f=s(u=g),h):u},h}class OE{constructor(t,n){this._context=t,this._x=n}areaStart(){this._line=0}areaEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line}point(t,n){switch(t=+t,n=+n,this._point){case 0:{this._point=1,this._line?this._context.lineTo(t,n):this._context.moveTo(t,n);break}case 1:this._point=2;default:{this._x?this._context.bezierCurveTo(this._x0=(this._x0+t)/2,this._y0,this._x0,n,t,n):this._context.bezierCurveTo(this._x0,this._y0=(this._y0+n)/2,t,this._y0,t,n);break}}this._x0=t,this._y0=n}}function E_(e){return new OE(e,!0)}function O_(e){return new OE(e,!1)}function ws(){}function Ss(e,t,n){e._context.bezierCurveTo((2*e._x0+e._x1)/3,(2*e._y0+e._y1)/3,(e._x0+2*e._x1)/3,(e._y0+2*e._y1)/3,(e._x0+4*e._x1+t)/6,(e._y0+4*e._y1+n)/6)}function TE(e){this._context=e}TE.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:Ss(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:Ss(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function T_(e){return new TE(e)}function jE(e){this._context=e}jE.prototype={areaStart:ws,areaEnd:ws,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._y0=this._y1=this._y2=this._y3=this._y4=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x2,this._y2),this._context.closePath();break}case 2:{this._context.moveTo((this._x2+2*this._x3)/3,(this._y2+2*this._y3)/3),this._context.lineTo((this._x3+2*this._x2)/3,(this._y3+2*this._y2)/3),this._context.closePath();break}case 3:{this.point(this._x2,this._y2),this.point(this._x3,this._y3),this.point(this._x4,this._y4);break}}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x2=e,this._y2=t;break;case 1:this._point=2,this._x3=e,this._y3=t;break;case 2:this._point=3,this._x4=e,this._y4=t,this._context.moveTo((this._x0+4*this._x1+e)/6,(this._y0+4*this._y1+t)/6);break;default:Ss(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function j_(e){return new jE(e)}function CE(e){this._context=e}CE.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3;var n=(this._x0+4*this._x1+e)/6,a=(this._y0+4*this._y1+t)/6;this._line?this._context.lineTo(n,a):this._context.moveTo(n,a);break;case 3:this._point=4;default:Ss(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function C_(e){return new CE(e)}function ME(e){this._context=e}ME.prototype={areaStart:ws,areaEnd:ws,lineStart:function(){this._point=0},lineEnd:function(){this._point&&this._context.closePath()},point:function(e,t){e=+e,t=+t,this._point?this._context.lineTo(e,t):(this._point=1,this._context.moveTo(e,t))}};function M_(e){return new ME(e)}function Q1(e){return e<0?-1:1}function F1(e,t,n){var a=e._x1-e._x0,o=t-e._x1,u=(e._y1-e._y0)/(a||o<0&&-0),s=(n-e._y1)/(o||a<0&&-0),f=(u*o+s*a)/(a+o);return(Q1(u)+Q1(s))*Math.min(Math.abs(u),Math.abs(s),.5*Math.abs(f))||0}function W1(e,t){var n=e._x1-e._x0;return n?(3*(e._y1-e._y0)/n-t)/2:t}function bp(e,t,n){var a=e._x0,o=e._y0,u=e._x1,s=e._y1,f=(u-a)/3;e._context.bezierCurveTo(a+f,o+f*t,u-f,s-f*n,u,s)}function As(e){this._context=e}As.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:bp(this,this._t0,W1(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){var n=NaN;if(e=+e,t=+t,!(e===this._x1&&t===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,bp(this,W1(this,n=F1(this,e,t)),n);break;default:bp(this,this._t0,n=F1(this,e,t));break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t,this._t0=n}}};function kE(e){this._context=new DE(e)}(kE.prototype=Object.create(As.prototype)).point=function(e,t){As.prototype.point.call(this,t,e)};function DE(e){this._context=e}DE.prototype={moveTo:function(e,t){this._context.moveTo(t,e)},closePath:function(){this._context.closePath()},lineTo:function(e,t){this._context.lineTo(t,e)},bezierCurveTo:function(e,t,n,a,o,u){this._context.bezierCurveTo(t,e,a,n,u,o)}};function k_(e){return new As(e)}function D_(e){return new kE(e)}function _E(e){this._context=e}_E.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=[],this._y=[]},lineEnd:function(){var e=this._x,t=this._y,n=e.length;if(n)if(this._line?this._context.lineTo(e[0],t[0]):this._context.moveTo(e[0],t[0]),n===2)this._context.lineTo(e[1],t[1]);else for(var a=J1(e),o=J1(t),u=0,s=1;s<n;++u,++s)this._context.bezierCurveTo(a[0][u],o[0][u],a[1][u],o[1][u],e[s],t[s]);(this._line||this._line!==0&&n===1)&&this._context.closePath(),this._line=1-this._line,this._x=this._y=null},point:function(e,t){this._x.push(+e),this._y.push(+t)}};function J1(e){var t,n=e.length-1,a,o=new Array(n),u=new Array(n),s=new Array(n);for(o[0]=0,u[0]=2,s[0]=e[0]+2*e[1],t=1;t<n-1;++t)o[t]=1,u[t]=4,s[t]=4*e[t]+2*e[t+1];for(o[n-1]=2,u[n-1]=7,s[n-1]=8*e[n-1]+e[n],t=1;t<n;++t)a=o[t]/u[t-1],u[t]-=a,s[t]-=a*s[t-1];for(o[n-1]=s[n-1]/u[n-1],t=n-2;t>=0;--t)o[t]=(s[t]-o[t+1])/u[t];for(u[n-1]=(e[n]+o[n-1])/2,t=0;t<n-1;++t)u[t]=2*e[t+1]-o[t+1];return[o,u]}function __(e){return new _E(e)}function df(e,t){this._context=e,this._t=t}df.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=this._y=NaN,this._point=0},lineEnd:function(){0<this._t&&this._t<1&&this._point===2&&this._context.lineTo(this._x,this._y),(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line>=0&&(this._t=1-this._t,this._line=1-this._line)},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:{if(this._t<=0)this._context.lineTo(this._x,t),this._context.lineTo(e,t);else{var n=this._x*(1-this._t)+e*this._t;this._context.lineTo(n,this._y),this._context.lineTo(n,t)}break}}this._x=e,this._y=t}};function z_(e){return new df(e,.5)}function P_(e){return new df(e,0)}function N_(e){return new df(e,1)}function bo(e,t){if((s=e.length)>1)for(var n=1,a,o,u=e[t[0]],s,f=u.length;n<s;++n)for(o=u,u=e[t[n]],a=0;a<f;++a)u[a][1]+=u[a][0]=isNaN(o[a][1])?o[a][0]:o[a][1]}function rg(e){for(var t=e.length,n=new Array(t);--t>=0;)n[t]=t;return n}function R_(e,t){return e[t]}function L_(e){const t=[];return t.key=e,t}function $_(){var e=st([]),t=rg,n=bo,a=R_;function o(u){var s=Array.from(e.apply(this,arguments),L_),f,d=s.length,h=-1,m;for(const g of u)for(f=0,++h;f<d;++f)(s[f][h]=[0,+a(g,s[f].key,h,u)]).data=g;for(f=0,m=cv(t(s));f<d;++f)s[m[f]].index=f;return n(s,m),s}return o.keys=function(u){return arguments.length?(e=typeof u=="function"?u:st(Array.from(u)),o):e},o.value=function(u){return arguments.length?(a=typeof u=="function"?u:st(+u),o):a},o.order=function(u){return arguments.length?(t=u==null?rg:typeof u=="function"?u:st(Array.from(u)),o):t},o.offset=function(u){return arguments.length?(n=u??bo,o):n},o}function U_(e,t){if((a=e.length)>0){for(var n,a,o=0,u=e[0].length,s;o<u;++o){for(s=n=0;n<a;++n)s+=e[n][o][1]||0;if(s)for(n=0;n<a;++n)e[n][o][1]/=s}bo(e,t)}}function B_(e,t){if((o=e.length)>0){for(var n=0,a=e[t[0]],o,u=a.length;n<u;++n){for(var s=0,f=0;s<o;++s)f+=e[s][n][1]||0;a[n][1]+=a[n][0]=-f/2}bo(e,t)}}function I_(e,t){if(!(!((s=e.length)>0)||!((u=(o=e[t[0]]).length)>0))){for(var n=0,a=1,o,u,s;a<u;++a){for(var f=0,d=0,h=0;f<s;++f){for(var m=e[t[f]],g=m[a][1]||0,y=m[a-1][1]||0,b=(g-y)/2,A=0;A<f;++A){var S=e[t[A]],w=S[a][1]||0,j=S[a-1][1]||0;b+=w-j}d+=g,h+=b*g}o[a-1][1]+=o[a-1][0]=n,d&&(n-=h/d)}o[a-1][1]+=o[a-1][0]=n,bo(e,t)}}var xp={},wp={},ew;function q_(){return ew||(ew=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==="__proto__"}e.isUnsafeProperty=t})(wp)),wp}var Sp={},tw;function zE(){return tw||(tw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){switch(typeof n){case"number":case"symbol":return!1;case"string":return n.includes(".")||n.includes("[")||n.includes("]")}}e.isDeepKey=t})(Sp)),Sp}var Ap={},nw;function sv(){return nw||(nw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="string"||typeof n=="symbol"?n:Object.is(n?.valueOf?.(),-0)?"-0":String(n)}e.toKey=t})(Ap)),Ap}var Ep={},Op={},rw;function H_(){return rw||(rw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){if(n==null)return"";if(typeof n=="string")return n;if(Array.isArray(n))return n.map(t).join(",");const a=String(n);return a==="0"&&Object.is(Number(n),-0)?"-0":a}e.toString=t})(Op)),Op}var aw;function fv(){return aw||(aw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=H_(),n=sv();function a(o){if(Array.isArray(o))return o.map(n.toKey);if(typeof o=="symbol")return[o];o=t.toString(o);const u=[],s=o.length;if(s===0)return u;let f=0,d="",h="",m=!1;for(o.charCodeAt(0)===46&&(u.push(""),f++);f<s;){const g=o[f];h?g==="\\"&&f+1<s?(f++,d+=o[f]):g===h?h="":d+=g:m?g==='"'||g==="'"?h=g:g==="]"?(m=!1,u.push(d),d=""):d+=g:g==="["?(m=!0,d&&(u.push(d),d="")):g==="."?d&&(u.push(d),d=""):d+=g,f++}return d&&u.push(d),u}e.toPath=a})(Ep)),Ep}var iw;function dv(){return iw||(iw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=q_(),n=zE(),a=sv(),o=fv();function u(f,d,h){if(f==null)return h;switch(typeof d){case"string":{if(t.isUnsafeProperty(d))return h;const m=f[d];return m===void 0?n.isDeepKey(d)?u(f,o.toPath(d),h):h:m}case"number":case"symbol":{typeof d=="number"&&(d=a.toKey(d));const m=f[d];return m===void 0?h:m}default:{if(Array.isArray(d))return s(f,d,h);if(Object.is(d?.valueOf(),-0)?d="-0":d=String(d),t.isUnsafeProperty(d))return h;const m=f[d];return m===void 0?h:m}}}function s(f,d,h){if(d.length===0)return h;let m=f;for(let g=0;g<d.length;g++){if(m==null||t.isUnsafeProperty(d[g]))return h;m=m[d[g]]}return m===void 0?h:m}e.get=u})(xp)),xp}var Tp,ow;function Y_(){return ow||(ow=1,Tp=dv().get),Tp}var G_=Y_();const hf=yi(G_);var Ln=e=>e===0?0:e>0?1:-1,tr=e=>typeof e=="number"&&e!=+e,qr=e=>typeof e=="string"&&e.indexOf("%")===e.length-1,we=e=>(typeof e=="number"||e instanceof Number)&&!tr(e),hr=e=>we(e)||typeof e=="string",K_=0,eu=e=>{var t=++K_;return"".concat(e||"").concat(t)},Da=function(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1;if(!we(t)&&typeof t!="string")return a;var u;if(qr(t)){if(n==null)return a;var s=t.indexOf("%");u=n*parseFloat(t.slice(0,s))/100}else u=+t;return tr(u)&&(u=a),o&&n!=null&&u>n&&(u=n),u},PE=e=>{if(!Array.isArray(e))return!1;for(var t=e.length,n={},a=0;a<t;a++)if(!n[e[a]])n[e[a]]=!0;else return!0;return!1};function _r(e,t,n){return we(e)&&we(t)?e+n*(t-e):t}function NE(e,t,n){if(!(!e||!e.length))return e.find(a=>a&&(typeof t=="function"?t(a):hf(a,t))===n)}var kt=e=>e===null||typeof e>"u",hv=e=>kt(e)?e:"".concat(e.charAt(0).toUpperCase()).concat(e.slice(1)),pv=(e,t)=>{if(!e||typeof e=="function"||typeof e=="boolean")return null;var n=e;if(x.isValidElement(e)&&(n=e.props),typeof n!="object"&&typeof n!="function")return null;var a={};return Object.keys(n).forEach(o=>{uv(o)&&(a[o]=(u=>n[o](n,u)))}),a},X_=(e,t,n)=>a=>(e(t,n,a),null),V_=(e,t,n)=>{if(e===null||typeof e!="object"&&typeof e!="function")return null;var a=null;return Object.keys(e).forEach(o=>{var u=e[o];uv(o)&&typeof u=="function"&&(a||(a={}),a[o]=X_(u,t,n))}),a},jp={},Cp={},lw;function Z_(){return lw||(lw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a){const o=new Map;for(let u=0;u<n.length;u++){const s=n[u],f=a(s);o.has(f)||o.set(f,s)}return Array.from(o.values())}e.uniqBy=t})(Cp)),Cp}var Mp={},uw;function RE(){return uw||(uw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n}e.identity=t})(Mp)),Mp}var kp={},Dp={},_p={},cw;function Q_(){return cw||(cw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Number.isSafeInteger(n)&&n>=0}e.isLength=t})(_p)),_p}var sw;function mv(){return sw||(sw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Q_();function n(a){return a!=null&&typeof a!="function"&&t.isLength(a.length)}e.isArrayLike=n})(Dp)),Dp}var zp={},fw;function F_(){return fw||(fw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="object"&&n!==null}e.isObjectLike=t})(zp)),zp}var dw;function W_(){return dw||(dw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=mv(),n=F_();function a(o){return n.isObjectLike(o)&&t.isArrayLike(o)}e.isArrayLikeObject=a})(kp)),kp}var Pp={},Np={},hw;function J_(){return hw||(hw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=dv();function n(a){return function(o){return t.get(o,a)}}e.property=n})(Np)),Np}var Rp={},Lp={},$p={},Up={},pw;function LE(){return pw||(pw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n!==null&&(typeof n=="object"||typeof n=="function")}e.isObject=t})(Up)),Up}var Bp={},mw;function $E(){return mw||(mw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null||typeof n!="object"&&typeof n!="function"}e.isPrimitive=t})(Bp)),Bp}var Ip={},gw;function UE(){return gw||(gw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a){return n===a||Number.isNaN(n)&&Number.isNaN(a)}e.eq=t})(Ip)),Ip}var vw;function ez(){return vw||(vw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=gv(),n=LE(),a=$E(),o=UE();function u(g,y,b){return typeof b!="function"?t.isMatch(g,y):s(g,y,function A(S,w,j,M,k,P){const _=b(S,w,j,M,k,P);return _!==void 0?!!_:s(S,w,A,P)},new Map)}function s(g,y,b,A){if(y===g)return!0;switch(typeof y){case"object":return f(g,y,b,A);case"function":return Object.keys(y).length>0?s(g,{...y},b,A):o.eq(g,y);default:return n.isObject(g)?typeof y=="string"?y==="":!0:o.eq(g,y)}}function f(g,y,b,A){if(y==null)return!0;if(Array.isArray(y))return h(g,y,b,A);if(y instanceof Map)return d(g,y,b,A);if(y instanceof Set)return m(g,y,b,A);const S=Object.keys(y);if(g==null)return S.length===0;if(S.length===0)return!0;if(A&&A.has(y))return A.get(y)===g;A&&A.set(y,g);try{for(let w=0;w<S.length;w++){const j=S[w];if(!a.isPrimitive(g)&&!(j in g)||y[j]===void 0&&g[j]!==void 0||y[j]===null&&g[j]!==null||!b(g[j],y[j],j,g,y,A))return!1}return!0}finally{A&&A.delete(y)}}function d(g,y,b,A){if(y.size===0)return!0;if(!(g instanceof Map))return!1;for(const[S,w]of y.entries()){const j=g.get(S);if(b(j,w,S,g,y,A)===!1)return!1}return!0}function h(g,y,b,A){if(y.length===0)return!0;if(!Array.isArray(g))return!1;const S=new Set;for(let w=0;w<y.length;w++){const j=y[w];let M=!1;for(let k=0;k<g.length;k++){if(S.has(k))continue;const P=g[k];let _=!1;if(b(P,j,w,g,y,A)&&(_=!0),_){S.add(k),M=!0;break}}if(!M)return!1}return!0}function m(g,y,b,A){return y.size===0?!0:g instanceof Set?h([...g],[...y],b,A):!1}e.isMatchWith=u,e.isSetMatch=m})($p)),$p}var yw;function gv(){return yw||(yw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=ez();function n(a,o){return t.isMatchWith(a,o,()=>{})}e.isMatch=n})(Lp)),Lp}var qp={},Hp={},Yp={},bw;function tz(){return bw||(bw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Object.getOwnPropertySymbols(n).filter(a=>Object.prototype.propertyIsEnumerable.call(n,a))}e.getSymbols=t})(Yp)),Yp}var Gp={},xw;function BE(){return xw||(xw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null?n===void 0?"[object Undefined]":"[object Null]":Object.prototype.toString.call(n)}e.getTag=t})(Gp)),Gp}var Kp={},ww;function IE(){return ww||(ww=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t="[object RegExp]",n="[object String]",a="[object Number]",o="[object Boolean]",u="[object Arguments]",s="[object Symbol]",f="[object Date]",d="[object Map]",h="[object Set]",m="[object Array]",g="[object Function]",y="[object ArrayBuffer]",b="[object Object]",A="[object Error]",S="[object DataView]",w="[object Uint8Array]",j="[object Uint8ClampedArray]",M="[object Uint16Array]",k="[object Uint32Array]",P="[object BigUint64Array]",_="[object Int8Array]",L="[object Int16Array]",Y="[object Int32Array]",Q="[object BigInt64Array]",W="[object Float32Array]",le="[object Float64Array]";e.argumentsTag=u,e.arrayBufferTag=y,e.arrayTag=m,e.bigInt64ArrayTag=Q,e.bigUint64ArrayTag=P,e.booleanTag=o,e.dataViewTag=S,e.dateTag=f,e.errorTag=A,e.float32ArrayTag=W,e.float64ArrayTag=le,e.functionTag=g,e.int16ArrayTag=L,e.int32ArrayTag=Y,e.int8ArrayTag=_,e.mapTag=d,e.numberTag=a,e.objectTag=b,e.regexpTag=t,e.setTag=h,e.stringTag=n,e.symbolTag=s,e.uint16ArrayTag=M,e.uint32ArrayTag=k,e.uint8ArrayTag=w,e.uint8ClampedArrayTag=j})(Kp)),Kp}var Xp={},Sw;function nz(){return Sw||(Sw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}e.isTypedArray=t})(Xp)),Xp}var Aw;function qE(){return Aw||(Aw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=tz(),n=BE(),a=IE(),o=$E(),u=nz();function s(m,g){return f(m,void 0,m,new Map,g)}function f(m,g,y,b=new Map,A=void 0){const S=A?.(m,g,y,b);if(S!==void 0)return S;if(o.isPrimitive(m))return m;if(b.has(m))return b.get(m);if(Array.isArray(m)){const w=new Array(m.length);b.set(m,w);for(let j=0;j<m.length;j++)w[j]=f(m[j],j,y,b,A);return Object.hasOwn(m,"index")&&(w.index=m.index),Object.hasOwn(m,"input")&&(w.input=m.input),w}if(m instanceof Date)return new Date(m.getTime());if(m instanceof RegExp){const w=new RegExp(m.source,m.flags);return w.lastIndex=m.lastIndex,w}if(m instanceof Map){const w=new Map;b.set(m,w);for(const[j,M]of m)w.set(j,f(M,j,y,b,A));return w}if(m instanceof Set){const w=new Set;b.set(m,w);for(const j of m)w.add(f(j,void 0,y,b,A));return w}if(typeof Buffer<"u"&&Buffer.isBuffer(m))return m.subarray();if(u.isTypedArray(m)){const w=new(Object.getPrototypeOf(m)).constructor(m.length);b.set(m,w);for(let j=0;j<m.length;j++)w[j]=f(m[j],j,y,b,A);return w}if(m instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&m instanceof SharedArrayBuffer)return m.slice(0);if(m instanceof DataView){const w=new DataView(m.buffer.slice(0),m.byteOffset,m.byteLength);return b.set(m,w),d(w,m,y,b,A),w}if(typeof File<"u"&&m instanceof File){const w=new File([m],m.name,{type:m.type});return b.set(m,w),d(w,m,y,b,A),w}if(typeof Blob<"u"&&m instanceof Blob){const w=new Blob([m],{type:m.type});return b.set(m,w),d(w,m,y,b,A),w}if(m instanceof Error){const w=new m.constructor;return b.set(m,w),w.message=m.message,w.name=m.name,w.stack=m.stack,w.cause=m.cause,d(w,m,y,b,A),w}if(m instanceof Boolean){const w=new Boolean(m.valueOf());return b.set(m,w),d(w,m,y,b,A),w}if(m instanceof Number){const w=new Number(m.valueOf());return b.set(m,w),d(w,m,y,b,A),w}if(m instanceof String){const w=new String(m.valueOf());return b.set(m,w),d(w,m,y,b,A),w}if(typeof m=="object"&&h(m)){const w=Object.create(Object.getPrototypeOf(m));return b.set(m,w),d(w,m,y,b,A),w}return m}function d(m,g,y=m,b,A){const S=[...Object.keys(g),...t.getSymbols(g)];for(let w=0;w<S.length;w++){const j=S[w],M=Object.getOwnPropertyDescriptor(m,j);(M==null||M.writable)&&(m[j]=f(g[j],j,y,b,A))}}function h(m){switch(n.getTag(m)){case a.argumentsTag:case a.arrayTag:case a.arrayBufferTag:case a.dataViewTag:case a.booleanTag:case a.dateTag:case a.float32ArrayTag:case a.float64ArrayTag:case a.int8ArrayTag:case a.int16ArrayTag:case a.int32ArrayTag:case a.mapTag:case a.numberTag:case a.objectTag:case a.regexpTag:case a.setTag:case a.stringTag:case a.symbolTag:case a.uint8ArrayTag:case a.uint8ClampedArrayTag:case a.uint16ArrayTag:case a.uint32ArrayTag:return!0;default:return!1}}e.cloneDeepWith=s,e.cloneDeepWithImpl=f,e.copyProperties=d})(Hp)),Hp}var Ew;function rz(){return Ew||(Ew=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=qE();function n(a){return t.cloneDeepWithImpl(a,void 0,a,new Map,void 0)}e.cloneDeep=n})(qp)),qp}var Ow;function az(){return Ow||(Ow=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=gv(),n=rz();function a(o){return o=n.cloneDeep(o),u=>t.isMatch(u,o)}e.matches=a})(Rp)),Rp}var Vp={},Zp={},Qp={},Tw;function iz(){return Tw||(Tw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=qE(),n=IE();function a(o,u){return t.cloneDeepWith(o,(s,f,d,h)=>{const m=u?.(s,f,d,h);if(m!==void 0)return m;if(typeof o=="object")switch(Object.prototype.toString.call(o)){case n.numberTag:case n.stringTag:case n.booleanTag:{const g=new o.constructor(o?.valueOf());return t.copyProperties(g,o),g}case n.argumentsTag:{const g={};return t.copyProperties(g,o),g.length=o.length,g[Symbol.iterator]=o[Symbol.iterator],g}default:return}})}e.cloneDeepWith=a})(Qp)),Qp}var jw;function oz(){return jw||(jw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=iz();function n(a){return t.cloneDeepWith(a)}e.cloneDeep=n})(Zp)),Zp}var Fp={},Wp={},Cw;function HE(){return Cw||(Cw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=/^(?:0|[1-9]\d*)$/;function n(a,o=Number.MAX_SAFE_INTEGER){switch(typeof a){case"number":return Number.isInteger(a)&&a>=0&&a<o;case"symbol":return!1;case"string":return t.test(a)}}e.isIndex=n})(Wp)),Wp}var Jp={},Mw;function lz(){return Mw||(Mw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=BE();function n(a){return a!==null&&typeof a=="object"&&t.getTag(a)==="[object Arguments]"}e.isArguments=n})(Jp)),Jp}var kw;function uz(){return kw||(kw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=zE(),n=HE(),a=lz(),o=fv();function u(s,f){let d;if(Array.isArray(f)?d=f:typeof f=="string"&&t.isDeepKey(f)&&s?.[f]==null?d=o.toPath(f):d=[f],d.length===0)return!1;let h=s;for(let m=0;m<d.length;m++){const g=d[m];if((h==null||!Object.hasOwn(h,g))&&!((Array.isArray(h)||a.isArguments(h))&&n.isIndex(g)&&g<h.length))return!1;h=h[g]}return!0}e.has=u})(Fp)),Fp}var Dw;function cz(){return Dw||(Dw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=gv(),n=sv(),a=oz(),o=dv(),u=uz();function s(f,d){switch(typeof f){case"object":{Object.is(f?.valueOf(),-0)&&(f="-0");break}case"number":{f=n.toKey(f);break}}return d=a.cloneDeep(d),function(h){const m=o.get(h,f);return m===void 0?u.has(h,f):d===void 0?m===void 0:t.isMatch(m,d)}}e.matchesProperty=s})(Vp)),Vp}var _w;function sz(){return _w||(_w=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=RE(),n=J_(),a=az(),o=cz();function u(s){if(s==null)return t.identity;switch(typeof s){case"function":return s;case"object":return Array.isArray(s)&&s.length===2?o.matchesProperty(s[0],s[1]):a.matches(s);case"string":case"symbol":case"number":return n.property(s)}}e.iteratee=u})(Pp)),Pp}var zw;function fz(){return zw||(zw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Z_(),n=RE(),a=W_(),o=sz();function u(s,f=n.identity){return a.isArrayLikeObject(s)?t.uniqBy(Array.from(s),o.iteratee(f)):[]}e.uniqBy=u})(jp)),jp}var em,Pw;function dz(){return Pw||(Pw=1,em=fz().uniqBy),em}var hz=dz();const Nw=yi(hz);function pz(e,t,n){return t===!0?Nw(e,n):typeof t=="function"?Nw(e,t):e}var tm={exports:{}},nm={},rm={exports:{}},am={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rw;function mz(){if(Rw)return am;Rw=1;var e=rf();function t(g,y){return g===y&&(g!==0||1/g===1/y)||g!==g&&y!==y}var n=typeof Object.is=="function"?Object.is:t,a=e.useState,o=e.useEffect,u=e.useLayoutEffect,s=e.useDebugValue;function f(g,y){var b=y(),A=a({inst:{value:b,getSnapshot:y}}),S=A[0].inst,w=A[1];return u(function(){S.value=b,S.getSnapshot=y,d(S)&&w({inst:S})},[g,b,y]),o(function(){return d(S)&&w({inst:S}),g(function(){d(S)&&w({inst:S})})},[g]),s(b),b}function d(g){var y=g.getSnapshot;g=g.value;try{var b=y();return!n(g,b)}catch{return!0}}function h(g,y){return y()}var m=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?h:f;return am.useSyncExternalStore=e.useSyncExternalStore!==void 0?e.useSyncExternalStore:m,am}var Lw;function gz(){return Lw||(Lw=1,rm.exports=mz()),rm.exports}/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $w;function vz(){if($w)return nm;$w=1;var e=rf(),t=gz();function n(h,m){return h===m&&(h!==0||1/h===1/m)||h!==h&&m!==m}var a=typeof Object.is=="function"?Object.is:n,o=t.useSyncExternalStore,u=e.useRef,s=e.useEffect,f=e.useMemo,d=e.useDebugValue;return nm.useSyncExternalStoreWithSelector=function(h,m,g,y,b){var A=u(null);if(A.current===null){var S={hasValue:!1,value:null};A.current=S}else S=A.current;A=f(function(){function j(L){if(!M){if(M=!0,k=L,L=y(L),b!==void 0&&S.hasValue){var Y=S.value;if(b(Y,L))return P=Y}return P=L}if(Y=P,a(k,L))return Y;var Q=y(L);return b!==void 0&&b(Y,Q)?(k=L,Y):(k=L,P=Q)}var M=!1,k,P,_=g===void 0?null:g;return[function(){return j(m())},_===null?void 0:function(){return j(_())}]},[m,g,y,b]);var w=o(h,A[0],A[1]);return s(function(){S.hasValue=!0,S.value=w},[w]),d(w),w},nm}var Uw;function yz(){return Uw||(Uw=1,tm.exports=vz()),tm.exports}var bz=yz(),vv=x.createContext(null),xz=e=>e,Xt=()=>{var e=x.useContext(vv);return e?e.store.dispatch:xz},gs=()=>{},wz=()=>gs,Sz=(e,t)=>e===t;function ve(e){var t=x.useContext(vv);return bz.useSyncExternalStoreWithSelector(t?t.subscription.addNestedSub:wz,t?t.store.getState:gs,t?t.store.getState:gs,t?e:gs,Sz)}function Az(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function Ez(e,t=`expected an object, instead received ${typeof e}`){if(typeof e!="object")throw new TypeError(t)}function Oz(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){const n=e.map(a=>typeof a=="function"?`function ${a.name||"unnamed"}()`:typeof a).join(", ");throw new TypeError(`${t}[${n}]`)}}var Bw=e=>Array.isArray(e)?e:[e];function Tz(e){const t=Array.isArray(e[0])?e[0]:e;return Oz(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function jz(e,t){const n=[],{length:a}=e;for(let o=0;o<a;o++)n.push(e[o].apply(null,t));return n}var Cz=class{constructor(e){this.value=e}deref(){return this.value}},Mz=typeof WeakRef<"u"?WeakRef:Cz,kz=0,Iw=1;function Kc(){return{s:kz,v:void 0,o:null,p:null}}function YE(e,t={}){let n=Kc();const{resultEqualityCheck:a}=t;let o,u=0;function s(){let f=n;const{length:d}=arguments;for(let g=0,y=d;g<y;g++){const b=arguments[g];if(typeof b=="function"||typeof b=="object"&&b!==null){let A=f.o;A===null&&(f.o=A=new WeakMap);const S=A.get(b);S===void 0?(f=Kc(),A.set(b,f)):f=S}else{let A=f.p;A===null&&(f.p=A=new Map);const S=A.get(b);S===void 0?(f=Kc(),A.set(b,f)):f=S}}const h=f;let m;if(f.s===Iw)m=f.v;else if(m=e.apply(null,arguments),u++,a){const g=o?.deref?.()??o;g!=null&&a(g,m)&&(m=g,u!==0&&u--),o=typeof m=="object"&&m!==null||typeof m=="function"?new Mz(m):m}return h.s=Iw,h.v=m,m}return s.clearCache=()=>{n=Kc(),s.resetResultsCount()},s.resultsCount=()=>u,s.resetResultsCount=()=>{u=0},s}function Dz(e,...t){const n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,a=(...o)=>{let u=0,s=0,f,d={},h=o.pop();typeof h=="object"&&(d=h,h=o.pop()),Az(h,`createSelector expects an output function after the inputs, but received: [${typeof h}]`);const m={...n,...d},{memoize:g,memoizeOptions:y=[],argsMemoize:b=YE,argsMemoizeOptions:A=[]}=m,S=Bw(y),w=Bw(A),j=Tz(o),M=g(function(){return u++,h.apply(null,arguments)},...S),k=b(function(){s++;const _=jz(j,arguments);return f=M.apply(null,_),f},...w);return Object.assign(k,{resultFunc:h,memoizedResultFunc:M,dependencies:j,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>f,recomputations:()=>u,resetRecomputations:()=>{u=0},memoize:g,argsMemoize:b})};return Object.assign(a,{withTypes:()=>a}),a}var G=Dz(YE),_z=Object.assign((e,t=G)=>{Ez(e,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`);const n=Object.keys(e),a=n.map(u=>e[u]);return t(a,(...u)=>u.reduce((s,f,d)=>(s[n[d]]=f,s),{}))},{withTypes:()=>_z}),im={},om={},lm={},qw;function zz(){return qw||(qw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(a){return typeof a=="symbol"?1:a===null?2:a===void 0?3:a!==a?4:0}const n=(a,o,u)=>{if(a!==o){const s=t(a),f=t(o);if(s===f&&s===0){if(a<o)return u==="desc"?1:-1;if(a>o)return u==="desc"?-1:1}return u==="desc"?f-s:s-f}return 0};e.compareValues=n})(lm)),lm}var um={},cm={},Hw;function GE(){return Hw||(Hw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="symbol"||n instanceof Symbol}e.isSymbol=t})(cm)),cm}var Yw;function Pz(){return Yw||(Yw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=GE(),n=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,a=/^\w*$/;function o(u,s){return Array.isArray(u)?!1:typeof u=="number"||typeof u=="boolean"||u==null||t.isSymbol(u)?!0:typeof u=="string"&&(a.test(u)||!n.test(u))||s!=null&&Object.hasOwn(s,u)}e.isKey=o})(um)),um}var Gw;function Nz(){return Gw||(Gw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=zz(),n=Pz(),a=fv();function o(u,s,f,d){if(u==null)return[];f=d?void 0:f,Array.isArray(u)||(u=Object.values(u)),Array.isArray(s)||(s=s==null?[null]:[s]),s.length===0&&(s=[null]),Array.isArray(f)||(f=f==null?[]:[f]),f=f.map(b=>String(b));const h=(b,A)=>{let S=b;for(let w=0;w<A.length&&S!=null;++w)S=S[A[w]];return S},m=(b,A)=>A==null||b==null?A:typeof b=="object"&&"key"in b?Object.hasOwn(A,b.key)?A[b.key]:h(A,b.path):typeof b=="function"?b(A):Array.isArray(b)?h(A,b):typeof A=="object"?A[b]:A,g=s.map(b=>(Array.isArray(b)&&b.length===1&&(b=b[0]),b==null||typeof b=="function"||Array.isArray(b)||n.isKey(b)?b:{key:b,path:a.toPath(b)}));return u.map(b=>({original:b,criteria:g.map(A=>m(A,b))})).slice().sort((b,A)=>{for(let S=0;S<g.length;S++){const w=t.compareValues(b.criteria[S],A.criteria[S],f[S]);if(w!==0)return w}return 0}).map(b=>b.original)}e.orderBy=o})(om)),om}var sm={},Kw;function Rz(){return Kw||(Kw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a=1){const o=[],u=Math.floor(a),s=(f,d)=>{for(let h=0;h<f.length;h++){const m=f[h];Array.isArray(m)&&d<u?s(m,d+1):o.push(m)}};return s(n,0),o}e.flatten=t})(sm)),sm}var fm={},Xw;function KE(){return Xw||(Xw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=HE(),n=mv(),a=LE(),o=UE();function u(s,f,d){return a.isObject(d)&&(typeof f=="number"&&n.isArrayLike(d)&&t.isIndex(f)&&f<d.length||typeof f=="string"&&f in d)?o.eq(d[f],s):!1}e.isIterateeCall=u})(fm)),fm}var Vw;function Lz(){return Vw||(Vw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Nz(),n=Rz(),a=KE();function o(u,...s){const f=s.length;return f>1&&a.isIterateeCall(u,s[0],s[1])?s=[]:f>2&&a.isIterateeCall(s[0],s[1],s[2])&&(s=[s[0]]),t.orderBy(u,n.flatten(s),["asc"])}e.sortBy=o})(im)),im}var dm,Zw;function $z(){return Zw||(Zw=1,dm=Lz().sortBy),dm}var Uz=$z();const pf=yi(Uz);var XE=e=>e.legend.settings,Bz=e=>e.legend.size,Iz=e=>e.legend.payload;G([Iz,XE],(e,t)=>{var{itemSorter:n}=t,a=e.flat(1);return n?pf(a,n):a});var Xc=1;function qz(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],[t,n]=x.useState({height:0,left:0,top:0,width:0}),a=x.useCallback(o=>{if(o!=null){var u=o.getBoundingClientRect(),s={height:u.height,left:u.left,top:u.top,width:u.width};(Math.abs(s.height-t.height)>Xc||Math.abs(s.left-t.left)>Xc||Math.abs(s.top-t.top)>Xc||Math.abs(s.width-t.width)>Xc)&&n({height:s.height,left:s.left,top:s.top,width:s.width})}},[t.width,t.height,t.top,t.left,...e]);return[t,a]}function $t(e){return`Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var Hz=typeof Symbol=="function"&&Symbol.observable||"@@observable",Qw=Hz,hm=()=>Math.random().toString(36).substring(7).split("").join("."),Yz={INIT:`@@redux/INIT${hm()}`,REPLACE:`@@redux/REPLACE${hm()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${hm()}`},Es=Yz;function yv(e){if(typeof e!="object"||e===null)return!1;let t=e;for(;Object.getPrototypeOf(t)!==null;)t=Object.getPrototypeOf(t);return Object.getPrototypeOf(e)===t||Object.getPrototypeOf(e)===null}function VE(e,t,n){if(typeof e!="function")throw new Error($t(2));if(typeof t=="function"&&typeof n=="function"||typeof n=="function"&&typeof arguments[3]=="function")throw new Error($t(0));if(typeof t=="function"&&typeof n>"u"&&(n=t,t=void 0),typeof n<"u"){if(typeof n!="function")throw new Error($t(1));return n(VE)(e,t)}let a=e,o=t,u=new Map,s=u,f=0,d=!1;function h(){s===u&&(s=new Map,u.forEach((w,j)=>{s.set(j,w)}))}function m(){if(d)throw new Error($t(3));return o}function g(w){if(typeof w!="function")throw new Error($t(4));if(d)throw new Error($t(5));let j=!0;h();const M=f++;return s.set(M,w),function(){if(j){if(d)throw new Error($t(6));j=!1,h(),s.delete(M),u=null}}}function y(w){if(!yv(w))throw new Error($t(7));if(typeof w.type>"u")throw new Error($t(8));if(typeof w.type!="string")throw new Error($t(17));if(d)throw new Error($t(9));try{d=!0,o=a(o,w)}finally{d=!1}return(u=s).forEach(M=>{M()}),w}function b(w){if(typeof w!="function")throw new Error($t(10));a=w,y({type:Es.REPLACE})}function A(){const w=g;return{subscribe(j){if(typeof j!="object"||j===null)throw new Error($t(11));function M(){const P=j;P.next&&P.next(m())}return M(),{unsubscribe:w(M)}},[Qw](){return this}}}return y({type:Es.INIT}),{dispatch:y,subscribe:g,getState:m,replaceReducer:b,[Qw]:A}}function Gz(e){Object.keys(e).forEach(t=>{const n=e[t];if(typeof n(void 0,{type:Es.INIT})>"u")throw new Error($t(12));if(typeof n(void 0,{type:Es.PROBE_UNKNOWN_ACTION()})>"u")throw new Error($t(13))})}function ZE(e){const t=Object.keys(e),n={};for(let u=0;u<t.length;u++){const s=t[u];typeof e[s]=="function"&&(n[s]=e[s])}const a=Object.keys(n);let o;try{Gz(n)}catch(u){o=u}return function(s={},f){if(o)throw o;let d=!1;const h={};for(let m=0;m<a.length;m++){const g=a[m],y=n[g],b=s[g],A=y(b,f);if(typeof A>"u")throw f&&f.type,new Error($t(14));h[g]=A,d=d||A!==b}return d=d||a.length!==Object.keys(s).length,d?h:s}}function Os(...e){return e.length===0?t=>t:e.length===1?e[0]:e.reduce((t,n)=>(...a)=>t(n(...a)))}function Kz(...e){return t=>(n,a)=>{const o=t(n,a);let u=()=>{throw new Error($t(15))};const s={getState:o.getState,dispatch:(d,...h)=>u(d,...h)},f=e.map(d=>d(s));return u=Os(...f)(o.dispatch),{...o,dispatch:u}}}function QE(e){return yv(e)&&"type"in e&&typeof e.type=="string"}var FE=Symbol.for("immer-nothing"),Fw=Symbol.for("immer-draftable"),An=Symbol.for("immer-state");function Wn(e,...t){throw new Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)}var xo=Object.getPrototypeOf;function fi(e){return!!e&&!!e[An]}function Hr(e){return e?WE(e)||Array.isArray(e)||!!e[Fw]||!!e.constructor?.[Fw]||hu(e)||gf(e):!1}var Xz=Object.prototype.constructor.toString();function WE(e){if(!e||typeof e!="object")return!1;const t=xo(e);if(t===null)return!0;const n=Object.hasOwnProperty.call(t,"constructor")&&t.constructor;return n===Object?!0:typeof n=="function"&&Function.toString.call(n)===Xz}function Ts(e,t){mf(e)===0?Reflect.ownKeys(e).forEach(n=>{t(n,e[n],e)}):e.forEach((n,a)=>t(a,n,e))}function mf(e){const t=e[An];return t?t.type_:Array.isArray(e)?1:hu(e)?2:gf(e)?3:0}function ag(e,t){return mf(e)===2?e.has(t):Object.prototype.hasOwnProperty.call(e,t)}function JE(e,t,n){const a=mf(e);a===2?e.set(t,n):a===3?e.add(n):e[t]=n}function Vz(e,t){return e===t?e!==0||1/e===1/t:e!==e&&t!==t}function hu(e){return e instanceof Map}function gf(e){return e instanceof Set}function ni(e){return e.copy_||e.base_}function ig(e,t){if(hu(e))return new Map(e);if(gf(e))return new Set(e);if(Array.isArray(e))return Array.prototype.slice.call(e);const n=WE(e);if(t===!0||t==="class_only"&&!n){const a=Object.getOwnPropertyDescriptors(e);delete a[An];let o=Reflect.ownKeys(a);for(let u=0;u<o.length;u++){const s=o[u],f=a[s];f.writable===!1&&(f.writable=!0,f.configurable=!0),(f.get||f.set)&&(a[s]={configurable:!0,writable:!0,enumerable:f.enumerable,value:e[s]})}return Object.create(xo(e),a)}else{const a=xo(e);if(a!==null&&n)return{...e};const o=Object.create(a);return Object.assign(o,e)}}function bv(e,t=!1){return vf(e)||fi(e)||!Hr(e)||(mf(e)>1&&Object.defineProperties(e,{set:{value:Vc},add:{value:Vc},clear:{value:Vc},delete:{value:Vc}}),Object.freeze(e),t&&Object.values(e).forEach(n=>bv(n,!0))),e}function Vc(){Wn(2)}function vf(e){return Object.isFrozen(e)}var Zz={};function di(e){const t=Zz[e];return t||Wn(0,e),t}var tu;function eO(){return tu}function Qz(e,t){return{drafts_:[],parent_:e,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0}}function Ww(e,t){t&&(di("Patches"),e.patches_=[],e.inversePatches_=[],e.patchListener_=t)}function og(e){lg(e),e.drafts_.forEach(Fz),e.drafts_=null}function lg(e){e===tu&&(tu=e.parent_)}function Jw(e){return tu=Qz(tu,e)}function Fz(e){const t=e[An];t.type_===0||t.type_===1?t.revoke_():t.revoked_=!0}function eS(e,t){t.unfinalizedDrafts_=t.drafts_.length;const n=t.drafts_[0];return e!==void 0&&e!==n?(n[An].modified_&&(og(t),Wn(4)),Hr(e)&&(e=js(t,e),t.parent_||Cs(t,e)),t.patches_&&di("Patches").generateReplacementPatches_(n[An].base_,e,t.patches_,t.inversePatches_)):e=js(t,n,[]),og(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),e!==FE?e:void 0}function js(e,t,n){if(vf(t))return t;const a=t[An];if(!a)return Ts(t,(o,u)=>tS(e,a,t,o,u,n)),t;if(a.scope_!==e)return t;if(!a.modified_)return Cs(e,a.base_,!0),a.base_;if(!a.finalized_){a.finalized_=!0,a.scope_.unfinalizedDrafts_--;const o=a.copy_;let u=o,s=!1;a.type_===3&&(u=new Set(o),o.clear(),s=!0),Ts(u,(f,d)=>tS(e,a,o,f,d,n,s)),Cs(e,o,!1),n&&e.patches_&&di("Patches").generatePatches_(a,n,e.patches_,e.inversePatches_)}return a.copy_}function tS(e,t,n,a,o,u,s){if(fi(o)){const f=u&&t&&t.type_!==3&&!ag(t.assigned_,a)?u.concat(a):void 0,d=js(e,o,f);if(JE(n,a,d),fi(d))e.canAutoFreeze_=!1;else return}else s&&n.add(o);if(Hr(o)&&!vf(o)){if(!e.immer_.autoFreeze_&&e.unfinalizedDrafts_<1)return;js(e,o),(!t||!t.scope_.parent_)&&typeof a!="symbol"&&(hu(n)?n.has(a):Object.prototype.propertyIsEnumerable.call(n,a))&&Cs(e,o)}}function Cs(e,t,n=!1){!e.parent_&&e.immer_.autoFreeze_&&e.canAutoFreeze_&&bv(t,n)}function Wz(e,t){const n=Array.isArray(e),a={type_:n?1:0,scope_:t?t.scope_:eO(),modified_:!1,finalized_:!1,assigned_:{},parent_:t,base_:e,draft_:null,copy_:null,revoke_:null,isManual_:!1};let o=a,u=xv;n&&(o=[a],u=nu);const{revoke:s,proxy:f}=Proxy.revocable(o,u);return a.draft_=f,a.revoke_=s,f}var xv={get(e,t){if(t===An)return e;const n=ni(e);if(!ag(n,t))return Jz(e,n,t);const a=n[t];return e.finalized_||!Hr(a)?a:a===pm(e.base_,t)?(mm(e),e.copy_[t]=cg(a,e)):a},has(e,t){return t in ni(e)},ownKeys(e){return Reflect.ownKeys(ni(e))},set(e,t,n){const a=tO(ni(e),t);if(a?.set)return a.set.call(e.draft_,n),!0;if(!e.modified_){const o=pm(ni(e),t),u=o?.[An];if(u&&u.base_===n)return e.copy_[t]=n,e.assigned_[t]=!1,!0;if(Vz(n,o)&&(n!==void 0||ag(e.base_,t)))return!0;mm(e),ug(e)}return e.copy_[t]===n&&(n!==void 0||t in e.copy_)||Number.isNaN(n)&&Number.isNaN(e.copy_[t])||(e.copy_[t]=n,e.assigned_[t]=!0),!0},deleteProperty(e,t){return pm(e.base_,t)!==void 0||t in e.base_?(e.assigned_[t]=!1,mm(e),ug(e)):delete e.assigned_[t],e.copy_&&delete e.copy_[t],!0},getOwnPropertyDescriptor(e,t){const n=ni(e),a=Reflect.getOwnPropertyDescriptor(n,t);return a&&{writable:!0,configurable:e.type_!==1||t!=="length",enumerable:a.enumerable,value:n[t]}},defineProperty(){Wn(11)},getPrototypeOf(e){return xo(e.base_)},setPrototypeOf(){Wn(12)}},nu={};Ts(xv,(e,t)=>{nu[e]=function(){return arguments[0]=arguments[0][0],t.apply(this,arguments)}});nu.deleteProperty=function(e,t){return nu.set.call(this,e,t,void 0)};nu.set=function(e,t,n){return xv.set.call(this,e[0],t,n,e[0])};function pm(e,t){const n=e[An];return(n?ni(n):e)[t]}function Jz(e,t,n){const a=tO(t,n);return a?"value"in a?a.value:a.get?.call(e.draft_):void 0}function tO(e,t){if(!(t in e))return;let n=xo(e);for(;n;){const a=Object.getOwnPropertyDescriptor(n,t);if(a)return a;n=xo(n)}}function ug(e){e.modified_||(e.modified_=!0,e.parent_&&ug(e.parent_))}function mm(e){e.copy_||(e.copy_=ig(e.base_,e.scope_.immer_.useStrictShallowCopy_))}var eP=class{constructor(e){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.produce=(t,n,a)=>{if(typeof t=="function"&&typeof n!="function"){const u=n;n=t;const s=this;return function(d=u,...h){return s.produce(d,m=>n.call(this,m,...h))}}typeof n!="function"&&Wn(6),a!==void 0&&typeof a!="function"&&Wn(7);let o;if(Hr(t)){const u=Jw(this),s=cg(t,void 0);let f=!0;try{o=n(s),f=!1}finally{f?og(u):lg(u)}return Ww(u,a),eS(o,u)}else if(!t||typeof t!="object"){if(o=n(t),o===void 0&&(o=t),o===FE&&(o=void 0),this.autoFreeze_&&bv(o,!0),a){const u=[],s=[];di("Patches").generateReplacementPatches_(t,o,u,s),a(u,s)}return o}else Wn(1,t)},this.produceWithPatches=(t,n)=>{if(typeof t=="function")return(s,...f)=>this.produceWithPatches(s,d=>t(d,...f));let a,o;return[this.produce(t,n,(s,f)=>{a=s,o=f}),a,o]},typeof e?.autoFreeze=="boolean"&&this.setAutoFreeze(e.autoFreeze),typeof e?.useStrictShallowCopy=="boolean"&&this.setUseStrictShallowCopy(e.useStrictShallowCopy)}createDraft(e){Hr(e)||Wn(8),fi(e)&&(e=$r(e));const t=Jw(this),n=cg(e,void 0);return n[An].isManual_=!0,lg(t),n}finishDraft(e,t){const n=e&&e[An];(!n||!n.isManual_)&&Wn(9);const{scope_:a}=n;return Ww(a,t),eS(void 0,a)}setAutoFreeze(e){this.autoFreeze_=e}setUseStrictShallowCopy(e){this.useStrictShallowCopy_=e}applyPatches(e,t){let n;for(n=t.length-1;n>=0;n--){const o=t[n];if(o.path.length===0&&o.op==="replace"){e=o.value;break}}n>-1&&(t=t.slice(n+1));const a=di("Patches").applyPatches_;return fi(e)?a(e,t):this.produce(e,o=>a(o,t))}};function cg(e,t){const n=hu(e)?di("MapSet").proxyMap_(e,t):gf(e)?di("MapSet").proxySet_(e,t):Wz(e,t);return(t?t.scope_:eO()).drafts_.push(n),n}function $r(e){return fi(e)||Wn(10,e),nO(e)}function nO(e){if(!Hr(e)||vf(e))return e;const t=e[An];let n;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,n=ig(e,t.scope_.immer_.useStrictShallowCopy_)}else n=ig(e,!0);return Ts(n,(a,o)=>{JE(n,a,nO(o))}),t&&(t.finalized_=!1),n}var tP=new eP,rO=tP.produce;function aO(e){return({dispatch:n,getState:a})=>o=>u=>typeof u=="function"?u(n,a,e):o(u)}var nP=aO(),rP=aO,aP=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?Os:Os.apply(null,arguments)};function Bn(e,t){function n(...a){if(t){let o=t(...a);if(!o)throw new Error(Sn(0));return{type:e,payload:o.payload,..."meta"in o&&{meta:o.meta},..."error"in o&&{error:o.error}}}return{type:e,payload:a[0]}}return n.toString=()=>`${e}`,n.type=e,n.match=a=>QE(a)&&a.type===e,n}var iO=class Zl extends Array{constructor(...t){super(...t),Object.setPrototypeOf(this,Zl.prototype)}static get[Symbol.species](){return Zl}concat(...t){return super.concat.apply(this,t)}prepend(...t){return t.length===1&&Array.isArray(t[0])?new Zl(...t[0].concat(this)):new Zl(...t.concat(this))}};function nS(e){return Hr(e)?rO(e,()=>{}):e}function Zc(e,t,n){return e.has(t)?e.get(t):e.set(t,n(t)).get(t)}function iP(e){return typeof e=="boolean"}var oP=()=>function(t){const{thunk:n=!0,immutableCheck:a=!0,serializableCheck:o=!0,actionCreatorCheck:u=!0}=t??{};let s=new iO;return n&&(iP(n)?s.push(nP):s.push(rP(n.extraArgument))),s},oO="RTK_autoBatch",Zt=()=>e=>({payload:e,meta:{[oO]:!0}}),rS=e=>t=>{setTimeout(t,e)},lO=(e={type:"raf"})=>t=>(...n)=>{const a=t(...n);let o=!0,u=!1,s=!1;const f=new Set,d=e.type==="tick"?queueMicrotask:e.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:rS(10):e.type==="callback"?e.queueNotification:rS(e.timeout),h=()=>{s=!1,u&&(u=!1,f.forEach(m=>m()))};return Object.assign({},a,{subscribe(m){const g=()=>o&&m(),y=a.subscribe(g);return f.add(m),()=>{y(),f.delete(m)}},dispatch(m){try{return o=!m?.meta?.[oO],u=!o,u&&(s||(s=!0,d(h))),a.dispatch(m)}finally{o=!0}}})},lP=e=>function(n){const{autoBatch:a=!0}=n??{};let o=new iO(e);return a&&o.push(lO(typeof a=="object"?a:void 0)),o};function uP(e){const t=oP(),{reducer:n=void 0,middleware:a,devTools:o=!0,preloadedState:u=void 0,enhancers:s=void 0}=e||{};let f;if(typeof n=="function")f=n;else if(yv(n))f=ZE(n);else throw new Error(Sn(1));let d;typeof a=="function"?d=a(t):d=t();let h=Os;o&&(h=aP({trace:!1,...typeof o=="object"&&o}));const m=Kz(...d),g=lP(m);let y=typeof s=="function"?s(g):g();const b=h(...y);return VE(f,u,b)}function uO(e){const t={},n=[];let a;const o={addCase(u,s){const f=typeof u=="string"?u:u.type;if(!f)throw new Error(Sn(28));if(f in t)throw new Error(Sn(29));return t[f]=s,o},addAsyncThunk(u,s){return s.pending&&(t[u.pending.type]=s.pending),s.rejected&&(t[u.rejected.type]=s.rejected),s.fulfilled&&(t[u.fulfilled.type]=s.fulfilled),s.settled&&n.push({matcher:u.settled,reducer:s.settled}),o},addMatcher(u,s){return n.push({matcher:u,reducer:s}),o},addDefaultCase(u){return a=u,o}};return e(o),[t,n,a]}function cP(e){return typeof e=="function"}function sP(e,t){let[n,a,o]=uO(t),u;if(cP(e))u=()=>nS(e());else{const f=nS(e);u=()=>f}function s(f=u(),d){let h=[n[d.type],...a.filter(({matcher:m})=>m(d)).map(({reducer:m})=>m)];return h.filter(m=>!!m).length===0&&(h=[o]),h.reduce((m,g)=>{if(g)if(fi(m)){const b=g(m,d);return b===void 0?m:b}else{if(Hr(m))return rO(m,y=>g(y,d));{const y=g(m,d);if(y===void 0){if(m===null)return m;throw Error("A case reducer on a non-draftable value must not return undefined")}return y}}return m},f)}return s.getInitialState=u,s}var fP="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",dP=(e=21)=>{let t="",n=e;for(;n--;)t+=fP[Math.random()*64|0];return t},hP=Symbol.for("rtk-slice-createasyncthunk");function pP(e,t){return`${e}/${t}`}function mP({creators:e}={}){const t=e?.asyncThunk?.[hP];return function(a){const{name:o,reducerPath:u=o}=a;if(!o)throw new Error(Sn(11));const s=(typeof a.reducers=="function"?a.reducers(vP()):a.reducers)||{},f=Object.keys(s),d={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},h={addCase(k,P){const _=typeof k=="string"?k:k.type;if(!_)throw new Error(Sn(12));if(_ in d.sliceCaseReducersByType)throw new Error(Sn(13));return d.sliceCaseReducersByType[_]=P,h},addMatcher(k,P){return d.sliceMatchers.push({matcher:k,reducer:P}),h},exposeAction(k,P){return d.actionCreators[k]=P,h},exposeCaseReducer(k,P){return d.sliceCaseReducersByName[k]=P,h}};f.forEach(k=>{const P=s[k],_={reducerName:k,type:pP(o,k),createNotation:typeof a.reducers=="function"};bP(P)?wP(_,P,h,t):yP(_,P,h)});function m(){const[k={},P=[],_=void 0]=typeof a.extraReducers=="function"?uO(a.extraReducers):[a.extraReducers],L={...k,...d.sliceCaseReducersByType};return sP(a.initialState,Y=>{for(let Q in L)Y.addCase(Q,L[Q]);for(let Q of d.sliceMatchers)Y.addMatcher(Q.matcher,Q.reducer);for(let Q of P)Y.addMatcher(Q.matcher,Q.reducer);_&&Y.addDefaultCase(_)})}const g=k=>k,y=new Map,b=new WeakMap;let A;function S(k,P){return A||(A=m()),A(k,P)}function w(){return A||(A=m()),A.getInitialState()}function j(k,P=!1){function _(Y){let Q=Y[k];return typeof Q>"u"&&P&&(Q=Zc(b,_,w)),Q}function L(Y=g){const Q=Zc(y,P,()=>new WeakMap);return Zc(Q,Y,()=>{const W={};for(const[le,te]of Object.entries(a.selectors??{}))W[le]=gP(te,Y,()=>Zc(b,Y,w),P);return W})}return{reducerPath:k,getSelectors:L,get selectors(){return L(_)},selectSlice:_}}const M={name:o,reducer:S,actions:d.actionCreators,caseReducers:d.sliceCaseReducersByName,getInitialState:w,...j(u),injectInto(k,{reducerPath:P,..._}={}){const L=P??u;return k.inject({reducerPath:L,reducer:S},_),{...M,...j(L,!0)}}};return M}}function gP(e,t,n,a){function o(u,...s){let f=t(u);return typeof f>"u"&&a&&(f=n()),e(f,...s)}return o.unwrapped=e,o}var En=mP();function vP(){function e(t,n){return{_reducerDefinitionType:"asyncThunk",payloadCreator:t,...n}}return e.withTypes=()=>e,{reducer(t){return Object.assign({[t.name](...n){return t(...n)}}[t.name],{_reducerDefinitionType:"reducer"})},preparedReducer(t,n){return{_reducerDefinitionType:"reducerWithPrepare",prepare:t,reducer:n}},asyncThunk:e}}function yP({type:e,reducerName:t,createNotation:n},a,o){let u,s;if("reducer"in a){if(n&&!xP(a))throw new Error(Sn(17));u=a.reducer,s=a.prepare}else u=a;o.addCase(e,u).exposeCaseReducer(t,u).exposeAction(t,s?Bn(e,s):Bn(e))}function bP(e){return e._reducerDefinitionType==="asyncThunk"}function xP(e){return e._reducerDefinitionType==="reducerWithPrepare"}function wP({type:e,reducerName:t},n,a,o){if(!o)throw new Error(Sn(18));const{payloadCreator:u,fulfilled:s,pending:f,rejected:d,settled:h,options:m}=n,g=o(e,u,m);a.exposeAction(t,g),s&&a.addCase(g.fulfilled,s),f&&a.addCase(g.pending,f),d&&a.addCase(g.rejected,d),h&&a.addMatcher(g.settled,h),a.exposeCaseReducer(t,{fulfilled:s||Qc,pending:f||Qc,rejected:d||Qc,settled:h||Qc})}function Qc(){}var SP="task",cO="listener",sO="completed",wv="cancelled",AP=`task-${wv}`,EP=`task-${sO}`,sg=`${cO}-${wv}`,OP=`${cO}-${sO}`,yf=class{constructor(e){an(this,"name","TaskAbortError");an(this,"message");this.code=e,this.message=`${SP} ${wv} (reason: ${e})`}},Sv=(e,t)=>{if(typeof e!="function")throw new TypeError(Sn(32))},Ms=()=>{},fO=(e,t=Ms)=>(e.catch(t),e),dO=(e,t)=>(e.addEventListener("abort",t,{once:!0}),()=>e.removeEventListener("abort",t)),li=(e,t)=>{const n=e.signal;n.aborted||("reason"in n||Object.defineProperty(n,"reason",{enumerable:!0,value:t,configurable:!0,writable:!0}),e.abort(t))},ui=e=>{if(e.aborted){const{reason:t}=e;throw new yf(t)}};function hO(e,t){let n=Ms;return new Promise((a,o)=>{const u=()=>o(new yf(e.reason));if(e.aborted){u();return}n=dO(e,u),t.finally(()=>n()).then(a,o)}).finally(()=>{n=Ms})}var TP=async(e,t)=>{try{return await Promise.resolve(),{status:"ok",value:await e()}}catch(n){return{status:n instanceof yf?"cancelled":"rejected",error:n}}finally{t?.()}},ks=e=>t=>fO(hO(e,t).then(n=>(ui(e),n))),pO=e=>{const t=ks(e);return n=>t(new Promise(a=>setTimeout(a,n)))},{assign:mo}=Object,aS={},Av="listenerMiddleware",jP=(e,t)=>{const n=a=>dO(e,()=>li(a,e.reason));return(a,o)=>{Sv(a);const u=new AbortController;n(u);const s=TP(async()=>{ui(e),ui(u.signal);const f=await a({pause:ks(u.signal),delay:pO(u.signal),signal:u.signal});return ui(u.signal),f},()=>li(u,EP));return o?.autoJoin&&t.push(s.catch(Ms)),{result:ks(e)(s),cancel(){li(u,AP)}}}},CP=(e,t)=>{const n=async(a,o)=>{ui(t);let u=()=>{};const f=[new Promise((d,h)=>{let m=e({predicate:a,effect:(g,y)=>{y.unsubscribe(),d([g,y.getState(),y.getOriginalState()])}});u=()=>{m(),h()}})];o!=null&&f.push(new Promise(d=>setTimeout(d,o,null)));try{const d=await hO(t,Promise.race(f));return ui(t),d}finally{u()}};return(a,o)=>fO(n(a,o))},mO=e=>{let{type:t,actionCreator:n,matcher:a,predicate:o,effect:u}=e;if(t)o=Bn(t).match;else if(n)t=n.type,o=n.match;else if(a)o=a;else if(!o)throw new Error(Sn(21));return Sv(u),{predicate:o,type:t,effect:u}},gO=mo(e=>{const{type:t,predicate:n,effect:a}=mO(e);return{id:dP(),effect:a,type:t,predicate:n,pending:new Set,unsubscribe:()=>{throw new Error(Sn(22))}}},{withTypes:()=>gO}),iS=(e,t)=>{const{type:n,effect:a,predicate:o}=mO(t);return Array.from(e.values()).find(u=>(typeof n=="string"?u.type===n:u.predicate===o)&&u.effect===a)},fg=e=>{e.pending.forEach(t=>{li(t,sg)})},MP=(e,t)=>()=>{for(const n of t.keys())fg(n);e.clear()},oS=(e,t,n)=>{try{e(t,n)}catch(a){setTimeout(()=>{throw a},0)}},vO=mo(Bn(`${Av}/add`),{withTypes:()=>vO}),kP=Bn(`${Av}/removeAll`),yO=mo(Bn(`${Av}/remove`),{withTypes:()=>yO}),DP=(...e)=>{},pu=(e={})=>{const t=new Map,n=new Map,a=b=>{const A=n.get(b)??0;n.set(b,A+1)},o=b=>{const A=n.get(b)??1;A===1?n.delete(b):n.set(b,A-1)},{extra:u,onError:s=DP}=e;Sv(s);const f=b=>(b.unsubscribe=()=>t.delete(b.id),t.set(b.id,b),A=>{b.unsubscribe(),A?.cancelActive&&fg(b)}),d=b=>{const A=iS(t,b)??gO(b);return f(A)};mo(d,{withTypes:()=>d});const h=b=>{const A=iS(t,b);return A&&(A.unsubscribe(),b.cancelActive&&fg(A)),!!A};mo(h,{withTypes:()=>h});const m=async(b,A,S,w)=>{const j=new AbortController,M=CP(d,j.signal),k=[];try{b.pending.add(j),a(b),await Promise.resolve(b.effect(A,mo({},S,{getOriginalState:w,condition:(P,_)=>M(P,_).then(Boolean),take:M,delay:pO(j.signal),pause:ks(j.signal),extra:u,signal:j.signal,fork:jP(j.signal,k),unsubscribe:b.unsubscribe,subscribe:()=>{t.set(b.id,b)},cancelActiveListeners:()=>{b.pending.forEach((P,_,L)=>{P!==j&&(li(P,sg),L.delete(P))})},cancel:()=>{li(j,sg),b.pending.delete(j)},throwIfCancelled:()=>{ui(j.signal)}})))}catch(P){P instanceof yf||oS(s,P,{raisedBy:"effect"})}finally{await Promise.all(k),li(j,OP),o(b),b.pending.delete(j)}},g=MP(t,n);return{middleware:b=>A=>S=>{if(!QE(S))return A(S);if(vO.match(S))return d(S.payload);if(kP.match(S)){g();return}if(yO.match(S))return h(S.payload);let w=b.getState();const j=()=>{if(w===aS)throw new Error(Sn(23));return w};let M;try{if(M=A(S),t.size>0){const k=b.getState(),P=Array.from(t.values());for(const _ of P){let L=!1;try{L=_.predicate(S,k,w)}catch(Y){L=!1,oS(s,Y,{raisedBy:"predicate"})}L&&m(_,S,b,j)}}}finally{w=aS}return M},startListening:d,stopListening:h,clearListeners:g}};function Sn(e){return`Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var _P={layoutType:"horizontal",width:0,height:0,margin:{top:5,right:5,bottom:5,left:5},scale:1},bO=En({name:"chartLayout",initialState:_P,reducers:{setLayout(e,t){e.layoutType=t.payload},setChartSize(e,t){e.width=t.payload.width,e.height=t.payload.height},setMargin(e,t){var n,a,o,u;e.margin.top=(n=t.payload.top)!==null&&n!==void 0?n:0,e.margin.right=(a=t.payload.right)!==null&&a!==void 0?a:0,e.margin.bottom=(o=t.payload.bottom)!==null&&o!==void 0?o:0,e.margin.left=(u=t.payload.left)!==null&&u!==void 0?u:0},setScale(e,t){e.scale=t.payload}}}),{setMargin:zP,setLayout:PP,setChartSize:NP,setScale:RP}=bO.actions,LP=bO.reducer;function lS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function uS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?lS(Object(n),!0).forEach(function(a){$P(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):lS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function $P(e,t,n){return(t=UP(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function UP(e){var t=BP(e,"string");return typeof t=="symbol"?t:t+""}function BP(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Ds=Math.PI/180,IP=e=>e*180/Math.PI,Bt=(e,t,n,a)=>({x:e+Math.cos(-Ds*a)*n,y:t+Math.sin(-Ds*a)*n}),qP=function(t,n){var a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{top:0,right:0,bottom:0,left:0};return Math.min(Math.abs(t-(a.left||0)-(a.right||0)),Math.abs(n-(a.top||0)-(a.bottom||0)))/2},HP=(e,t)=>{var{x:n,y:a}=e,{x:o,y:u}=t;return Math.sqrt((n-o)**2+(a-u)**2)},YP=(e,t)=>{var{x:n,y:a}=e,{cx:o,cy:u}=t,s=HP({x:n,y:a},{x:o,y:u});if(s<=0)return{radius:s,angle:0};var f=(n-o)/s,d=Math.acos(f);return a>u&&(d=2*Math.PI-d),{radius:s,angle:IP(d),angleInRadian:d}},GP=e=>{var{startAngle:t,endAngle:n}=e,a=Math.floor(t/360),o=Math.floor(n/360),u=Math.min(a,o);return{startAngle:t-u*360,endAngle:n-u*360}},KP=(e,t)=>{var{startAngle:n,endAngle:a}=t,o=Math.floor(n/360),u=Math.floor(a/360),s=Math.min(o,u);return e+s*360},XP=(e,t)=>{var{x:n,y:a}=e,{radius:o,angle:u}=YP({x:n,y:a},t),{innerRadius:s,outerRadius:f}=t;if(o<s||o>f||o===0)return null;var{startAngle:d,endAngle:h}=GP(t),m=u,g;if(d<=h){for(;m>h;)m-=360;for(;m<d;)m+=360;g=m>=d&&m<=h}else{for(;m>d;)m-=360;for(;m<h;)m+=360;g=m>=h&&m<=d}return g?uS(uS({},t),{},{radius:o,angle:KP(m,t)}):null};function xO(e,t,n){return Array.isArray(e)&&e&&t+n!==0?e.slice(t,n+1):e}function cS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Rn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?cS(Object(n),!0).forEach(function(a){VP(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):cS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function VP(e,t,n){return(t=ZP(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ZP(e){var t=QP(e,"string");return typeof t=="symbol"?t:t+""}function QP(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Ft(e,t,n){return kt(e)||kt(t)?n:hr(t)?hf(e,t,n):typeof t=="function"?t(e):n}var FP=(e,t,n,a,o)=>{var u,s=-1,f=(u=t?.length)!==null&&u!==void 0?u:0;if(f<=1||e==null)return 0;if(a==="angleAxis"&&o!=null&&Math.abs(Math.abs(o[1]-o[0])-360)<=1e-6)for(var d=0;d<f;d++){var h=d>0?n[d-1].coordinate:n[f-1].coordinate,m=n[d].coordinate,g=d>=f-1?n[0].coordinate:n[d+1].coordinate,y=void 0;if(Ln(m-h)!==Ln(g-m)){var b=[];if(Ln(g-m)===Ln(o[1]-o[0])){y=g;var A=m+o[1]-o[0];b[0]=Math.min(A,(A+h)/2),b[1]=Math.max(A,(A+h)/2)}else{y=h;var S=g+o[1]-o[0];b[0]=Math.min(m,(S+m)/2),b[1]=Math.max(m,(S+m)/2)}var w=[Math.min(m,(y+m)/2),Math.max(m,(y+m)/2)];if(e>w[0]&&e<=w[1]||e>=b[0]&&e<=b[1]){({index:s}=n[d]);break}}else{var j=Math.min(h,g),M=Math.max(h,g);if(e>(j+m)/2&&e<=(M+m)/2){({index:s}=n[d]);break}}}else if(t){for(var k=0;k<f;k++)if(k===0&&e<=(t[k].coordinate+t[k+1].coordinate)/2||k>0&&k<f-1&&e>(t[k].coordinate+t[k-1].coordinate)/2&&e<=(t[k].coordinate+t[k+1].coordinate)/2||k===f-1&&e>(t[k].coordinate+t[k-1].coordinate)/2){({index:s}=t[k]);break}}return s},WP=(e,t,n)=>{if(t&&n){var{width:a,height:o}=n,{align:u,verticalAlign:s,layout:f}=t;if((f==="vertical"||f==="horizontal"&&s==="middle")&&u!=="center"&&we(e[u]))return Rn(Rn({},e),{},{[u]:e[u]+(a||0)});if((f==="horizontal"||f==="vertical"&&u==="center")&&s!=="middle"&&we(e[s]))return Rn(Rn({},e),{},{[s]:e[s]+(o||0)})}return e},za=(e,t)=>e==="horizontal"&&t==="xAxis"||e==="vertical"&&t==="yAxis"||e==="centric"&&t==="angleAxis"||e==="radial"&&t==="radiusAxis",wO=(e,t,n,a)=>{if(a)return e.map(f=>f.coordinate);var o,u,s=e.map(f=>(f.coordinate===t&&(o=!0),f.coordinate===n&&(u=!0),f.coordinate));return o||s.push(t),u||s.push(n),s},SO=(e,t,n)=>{if(!e)return null;var{duplicateDomain:a,type:o,range:u,scale:s,realScaleType:f,isCategorical:d,categoricalDomain:h,tickCount:m,ticks:g,niceTicks:y,axisType:b}=e;if(!s)return null;var A=f==="scaleBand"&&s.bandwidth?s.bandwidth()/2:2,S=o==="category"&&s.bandwidth?s.bandwidth()/A:0;if(S=b==="angleAxis"&&u&&u.length>=2?Ln(u[0]-u[1])*2*S:S,g||y){var w=(g||y||[]).map((j,M)=>{var k=a?a.indexOf(j):j;return{coordinate:s(k)+S,value:j,offset:S,index:M}});return w.filter(j=>!tr(j.coordinate))}return d&&h?h.map((j,M)=>({coordinate:s(j)+S,value:j,index:M,offset:S})):s.ticks&&m!=null?s.ticks(m).map((j,M)=>({coordinate:s(j)+S,value:j,offset:S,index:M})):s.domain().map((j,M)=>({coordinate:s(j)+S,value:a?a[j]:j,index:M,offset:S}))},sS=1e-4,JP=e=>{var t=e.domain();if(!(!t||t.length<=2)){var n=t.length,a=e.range(),o=Math.min(a[0],a[1])-sS,u=Math.max(a[0],a[1])+sS,s=e(t[0]),f=e(t[n-1]);(s<o||s>u||f<o||f>u)&&e.domain([t[0],t[n-1]])}},e8=e=>{var t=e.length;if(!(t<=0))for(var n=0,a=e[0].length;n<a;++n)for(var o=0,u=0,s=0;s<t;++s){var f=tr(e[s][n][1])?e[s][n][0]:e[s][n][1];f>=0?(e[s][n][0]=o,e[s][n][1]=o+f,o=e[s][n][1]):(e[s][n][0]=u,e[s][n][1]=u+f,u=e[s][n][1])}},t8=e=>{var t=e.length;if(!(t<=0))for(var n=0,a=e[0].length;n<a;++n)for(var o=0,u=0;u<t;++u){var s=tr(e[u][n][1])?e[u][n][0]:e[u][n][1];s>=0?(e[u][n][0]=o,e[u][n][1]=o+s,o=e[u][n][1]):(e[u][n][0]=0,e[u][n][1]=0)}},n8={sign:e8,expand:U_,none:bo,silhouette:B_,wiggle:I_,positive:t8},r8=(e,t,n)=>{var a=n8[n],o=$_().keys(t).value((u,s)=>+Ft(u,s,0)).order(rg).offset(a);return o(e)};function fS(e){var{axis:t,ticks:n,bandSize:a,entry:o,index:u,dataKey:s}=e;if(t.type==="category"){if(!t.allowDuplicatedCategory&&t.dataKey&&!kt(o[t.dataKey])){var f=NE(n,"value",o[t.dataKey]);if(f)return f.coordinate+a/2}return n[u]?n[u].coordinate+a/2:null}var d=Ft(o,kt(s)?t.dataKey:s);return kt(d)?null:t.scale(d)}var a8=e=>{var t=e.flat(2).filter(we);return[Math.min(...t),Math.max(...t)]},i8=e=>[e[0]===1/0?0:e[0],e[1]===-1/0?0:e[1]],o8=(e,t,n)=>{if(e!=null)return i8(Object.keys(e).reduce((a,o)=>{var u=e[o],{stackedData:s}=u,f=s.reduce((d,h)=>{var m=xO(h,t,n),g=a8(m);return[Math.min(d[0],g[0]),Math.max(d[1],g[1])]},[1/0,-1/0]);return[Math.min(f[0],a[0]),Math.max(f[1],a[1])]},[1/0,-1/0]))},dS=/^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,hS=/^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,dg=(e,t,n)=>{if(e&&e.scale&&e.scale.bandwidth){var a=e.scale.bandwidth();if(!n||a>0)return a}if(e&&t&&t.length>=2){for(var o=pf(t,m=>m.coordinate),u=1/0,s=1,f=o.length;s<f;s++){var d=o[s],h=o[s-1];u=Math.min((d.coordinate||0)-(h.coordinate||0),u)}return u===1/0?0:u}return n?void 0:0};function pS(e){var{tooltipEntrySettings:t,dataKey:n,payload:a,value:o,name:u}=e;return Rn(Rn({},t),{},{dataKey:n,payload:a,value:o,name:u})}function AO(e,t){if(e)return String(e);if(typeof t=="string")return t}function l8(e,t,n,a,o){if(n==="horizontal"||n==="vertical"){var u=e>=o.left&&e<=o.left+o.width&&t>=o.top&&t<=o.top+o.height;return u?{x:e,y:t}:null}return a?XP({x:e,y:t},a):null}var u8=(e,t,n,a)=>{var o=t.find(h=>h&&h.index===n);if(o){if(e==="horizontal")return{x:o.coordinate,y:a.y};if(e==="vertical")return{x:a.x,y:o.coordinate};if(e==="centric"){var u=o.coordinate,{radius:s}=a;return Rn(Rn(Rn({},a),Bt(a.cx,a.cy,s,u)),{},{angle:u,radius:s})}var f=o.coordinate,{angle:d}=a;return Rn(Rn(Rn({},a),Bt(a.cx,a.cy,f,d)),{},{angle:d,radius:f})}return{x:0,y:0}},c8=(e,t)=>t==="horizontal"?e.x:t==="vertical"?e.y:t==="centric"?e.angle:e.radius,Xr=e=>e.layout.width,Vr=e=>e.layout.height,s8=e=>e.layout.scale,EO=e=>e.layout.margin,bf=G(e=>e.cartesianAxis.xAxis,e=>Object.values(e)),xf=G(e=>e.cartesianAxis.yAxis,e=>Object.values(e)),f8="data-recharts-item-index",d8="data-recharts-item-data-key",mu=60;function mS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Fc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?mS(Object(n),!0).forEach(function(a){h8(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):mS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function h8(e,t,n){return(t=p8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function p8(e){var t=m8(e,"string");return typeof t=="symbol"?t:t+""}function m8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var g8=e=>e.brush.height;function v8(e){var t=xf(e);return t.reduce((n,a)=>{if(a.orientation==="left"&&!a.mirror&&!a.hide){var o=typeof a.width=="number"?a.width:mu;return n+o}return n},0)}function y8(e){var t=xf(e);return t.reduce((n,a)=>{if(a.orientation==="right"&&!a.mirror&&!a.hide){var o=typeof a.width=="number"?a.width:mu;return n+o}return n},0)}function b8(e){var t=bf(e);return t.reduce((n,a)=>a.orientation==="top"&&!a.mirror&&!a.hide?n+a.height:n,0)}function x8(e){var t=bf(e);return t.reduce((n,a)=>a.orientation==="bottom"&&!a.mirror&&!a.hide?n+a.height:n,0)}var It=G([Xr,Vr,EO,g8,v8,y8,b8,x8,XE,Bz],(e,t,n,a,o,u,s,f,d,h)=>{var m={left:(n.left||0)+o,right:(n.right||0)+u},g={top:(n.top||0)+s,bottom:(n.bottom||0)+f},y=Fc(Fc({},g),m),b=y.bottom;y.bottom+=a,y=WP(y,d,h);var A=e-y.left-y.right,S=t-y.top-y.bottom;return Fc(Fc({brushBottom:b},y),{},{width:Math.max(A,0),height:Math.max(S,0)})}),w8=G(It,e=>({x:e.left,y:e.top,width:e.width,height:e.height})),OO=G(Xr,Vr,(e,t)=>({x:0,y:0,width:e,height:t})),S8=x.createContext(null),On=()=>x.useContext(S8)!=null,wf=e=>e.brush,Sf=G([wf,It,EO],(e,t,n)=>({height:e.height,x:we(e.x)?e.x:t.left,y:we(e.y)?e.y:t.top+t.height+t.brushBottom-(n?.bottom||0),width:we(e.width)?e.width:t.width})),gm={},vm={},ym={},gS;function A8(){return gS||(gS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,a,{signal:o,edges:u}={}){let s,f=null;const d=u!=null&&u.includes("leading"),h=u==null||u.includes("trailing"),m=()=>{f!==null&&(n.apply(s,f),s=void 0,f=null)},g=()=>{h&&m(),S()};let y=null;const b=()=>{y!=null&&clearTimeout(y),y=setTimeout(()=>{y=null,g()},a)},A=()=>{y!==null&&(clearTimeout(y),y=null)},S=()=>{A(),s=void 0,f=null},w=()=>{m()},j=function(...M){if(o?.aborted)return;s=this,f=M;const k=y==null;b(),d&&k&&m()};return j.schedule=b,j.cancel=S,j.flush=w,o?.addEventListener("abort",S,{once:!0}),j}e.debounce=t})(ym)),ym}var vS;function E8(){return vS||(vS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=A8();function n(a,o=0,u={}){typeof u!="object"&&(u={});const{leading:s=!1,trailing:f=!0,maxWait:d}=u,h=Array(2);s&&(h[0]="leading"),f&&(h[1]="trailing");let m,g=null;const y=t.debounce(function(...S){m=a.apply(this,S),g=null},o,{edges:h}),b=function(...S){return d!=null&&(g===null&&(g=Date.now()),Date.now()-g>=d)?(m=a.apply(this,S),g=Date.now(),y.cancel(),y.schedule(),m):(y.apply(this,S),m)},A=()=>(y.flush(),m);return b.cancel=y.cancel,b.flush=A,b}e.debounce=n})(vm)),vm}var yS;function O8(){return yS||(yS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=E8();function n(a,o=0,u={}){const{leading:s=!0,trailing:f=!0}=u;return t.debounce(a,o,{leading:s,maxWait:o,trailing:f})}e.throttle=n})(gm)),gm}var bm,bS;function T8(){return bS||(bS=1,bm=O8().throttle),bm}var j8=T8();const C8=yi(j8);var _s=function(t,n){for(var a=arguments.length,o=new Array(a>2?a-2:0),u=2;u<a;u++)o[u-2]=arguments[u]},TO=(e,t,n)=>{var{width:a="100%",height:o="100%",aspect:u,maxHeight:s}=n,f=qr(a)?e:Number(a),d=qr(o)?t:Number(o);return u&&u>0&&(f?d=f/u:d&&(f=d*u),s&&d>s&&(d=s)),{calculatedWidth:f,calculatedHeight:d}},M8={width:0,height:0,overflow:"visible"},k8={width:0,overflowX:"visible"},D8={height:0,overflowY:"visible"},_8={},z8=e=>{var{width:t,height:n}=e,a=qr(t),o=qr(n);return a&&o?M8:a?k8:o?D8:_8};function P8(e){var{width:t,height:n,aspect:a}=e,o=t,u=n;return o===void 0&&u===void 0?(o="100%",u="100%"):o===void 0?o=a&&a>0?void 0:"100%":u===void 0&&(u=a&&a>0?void 0:"100%"),{width:o,height:u}}function un(e){return Number.isFinite(e)}function wo(e){return typeof e=="number"&&e>0&&Number.isFinite(e)}function hg(){return hg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},hg.apply(null,arguments)}function xS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function wS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?xS(Object(n),!0).forEach(function(a){N8(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):xS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function N8(e,t,n){return(t=R8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function R8(e){var t=L8(e,"string");return typeof t=="symbol"?t:t+""}function L8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var jO=x.createContext({width:-1,height:-1});function CO(e){var{children:t,width:n,height:a}=e,o=x.useMemo(()=>({width:n,height:a}),[n,a]);return n<=0||a<=0?null:x.createElement(jO.Provider,{value:o},t)}var Ev=()=>x.useContext(jO),$8=x.forwardRef((e,t)=>{var{aspect:n,initialDimension:a={width:-1,height:-1},width:o,height:u,minWidth:s=0,minHeight:f,maxHeight:d,children:h,debounce:m=0,id:g,className:y,onResize:b,style:A={}}=e,S=x.useRef(null),w=x.useRef();w.current=b,x.useImperativeHandle(t,()=>S.current);var[j,M]=x.useState({containerWidth:a.width,containerHeight:a.height}),k=x.useCallback((Q,W)=>{M(le=>{var te=Math.round(Q),ae=Math.round(W);return le.containerWidth===te&&le.containerHeight===ae?le:{containerWidth:te,containerHeight:ae}})},[]);x.useEffect(()=>{var Q=ae=>{var ue,{width:ge,height:ye}=ae[0].contentRect;k(ge,ye),(ue=w.current)===null||ue===void 0||ue.call(w,ge,ye)};m>0&&(Q=C8(Q,m,{trailing:!0,leading:!1}));var W=new ResizeObserver(Q),{width:le,height:te}=S.current.getBoundingClientRect();return k(le,te),W.observe(S.current),()=>{W.disconnect()}},[k,m]);var{containerWidth:P,containerHeight:_}=j;_s(!n||n>0,"The aspect(%s) must be greater than zero.",n);var{calculatedWidth:L,calculatedHeight:Y}=TO(P,_,{width:o,height:u,aspect:n,maxHeight:d});return _s(L>0||Y>0,`The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`,L,Y,o,u,s,f,n),x.createElement("div",{id:g?"".concat(g):void 0,className:nt("recharts-responsive-container",y),style:wS(wS({},A),{},{width:o,height:u,minWidth:s,minHeight:f,maxHeight:d}),ref:S},x.createElement("div",{style:z8({width:o,height:u})},x.createElement(CO,{width:L,height:Y},h)))}),U8=x.forwardRef((e,t)=>{var n=Ev();if(wo(n.width)&&wo(n.height))return e.children;var{width:a,height:o}=P8({width:e.width,height:e.height,aspect:e.aspect}),{calculatedWidth:u,calculatedHeight:s}=TO(void 0,void 0,{width:a,height:o,aspect:e.aspect,maxHeight:e.maxHeight});return we(u)&&we(s)?x.createElement(CO,{width:u,height:s},e.children):x.createElement($8,hg({},e,{width:a,height:o,ref:t}))}),Af=()=>{var e,t=On(),n=ve(w8),a=ve(Sf),o=(e=ve(wf))===null||e===void 0?void 0:e.padding;return!t||!a||!o?n:{width:a.width-o.left-o.right,height:a.height-o.top-o.bottom,x:o.left,y:o.top}},B8={top:0,bottom:0,left:0,right:0,width:0,height:0,brushBottom:0},MO=()=>{var e;return(e=ve(It))!==null&&e!==void 0?e:B8},kO=()=>ve(Xr),DO=()=>ve(Vr),rt=e=>e.layout.layoutType,Ov=()=>ve(rt),Ef=e=>{var t=Xt(),n=On(),{width:a,height:o}=e,u=Ev(),s=a,f=o;return u&&(s=u.width>0?u.width:a,f=u.height>0?u.height:o),x.useEffect(()=>{!n&&wo(s)&&wo(f)&&t(NP({width:s,height:f}))},[t,n,s,f]),null},I8={settings:{layout:"horizontal",align:"center",verticalAlign:"middle",itemSorter:"value"},size:{width:0,height:0},payload:[]},_O=En({name:"legend",initialState:I8,reducers:{setLegendSize(e,t){e.size.width=t.payload.width,e.size.height=t.payload.height},setLegendSettings(e,t){e.settings.align=t.payload.align,e.settings.layout=t.payload.layout,e.settings.verticalAlign=t.payload.verticalAlign,e.settings.itemSorter=t.payload.itemSorter},addLegendPayload:{reducer(e,t){e.payload.push(t.payload)},prepare:Zt()},removeLegendPayload:{reducer(e,t){var n=$r(e).payload.indexOf(t.payload);n>-1&&e.payload.splice(n,1)},prepare:Zt()}}}),{setLegendSize:vG,setLegendSettings:yG,addLegendPayload:q8,removeLegendPayload:H8}=_O.actions,Y8=_O.reducer;function pg(){return pg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},pg.apply(null,arguments)}function SS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function xm(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?SS(Object(n),!0).forEach(function(a){G8(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):SS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function G8(e,t,n){return(t=K8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function K8(e){var t=X8(e,"string");return typeof t=="symbol"?t:t+""}function X8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function V8(e){return Array.isArray(e)&&hr(e[0])&&hr(e[1])?e.join(" ~ "):e}var Z8=e=>{var{separator:t=" : ",contentStyle:n={},itemStyle:a={},labelStyle:o={},payload:u,formatter:s,itemSorter:f,wrapperClassName:d,labelClassName:h,label:m,labelFormatter:g,accessibilityLayer:y=!1}=e,b=()=>{if(u&&u.length){var _={padding:0,margin:0},L=(f?pf(u,f):u).map((Y,Q)=>{if(Y.type==="none")return null;var W=Y.formatter||s||V8,{value:le,name:te}=Y,ae=le,ue=te;if(W){var ge=W(le,te,Y,Q,u);if(Array.isArray(ge))[ae,ue]=ge;else if(ge!=null)ae=ge;else return null}var ye=xm({display:"block",paddingTop:4,paddingBottom:4,color:Y.color||"#000"},a);return x.createElement("li",{className:"recharts-tooltip-item",key:"tooltip-item-".concat(Q),style:ye},hr(ue)?x.createElement("span",{className:"recharts-tooltip-item-name"},ue):null,hr(ue)?x.createElement("span",{className:"recharts-tooltip-item-separator"},t):null,x.createElement("span",{className:"recharts-tooltip-item-value"},ae),x.createElement("span",{className:"recharts-tooltip-item-unit"},Y.unit||""))});return x.createElement("ul",{className:"recharts-tooltip-item-list",style:_},L)}return null},A=xm({margin:0,padding:10,backgroundColor:"#fff",border:"1px solid #ccc",whiteSpace:"nowrap"},n),S=xm({margin:0},o),w=!kt(m),j=w?m:"",M=nt("recharts-default-tooltip",d),k=nt("recharts-tooltip-label",h);w&&g&&u!==void 0&&u!==null&&(j=g(m,u));var P=y?{role:"status","aria-live":"assertive"}:{};return x.createElement("div",pg({className:M,style:A},P),x.createElement("p",{className:k,style:S},x.isValidElement(j)?j:"".concat(j)),b())},Il="recharts-tooltip-wrapper",Q8={visibility:"hidden"};function F8(e){var{coordinate:t,translateX:n,translateY:a}=e;return nt(Il,{["".concat(Il,"-right")]:we(n)&&t&&we(t.x)&&n>=t.x,["".concat(Il,"-left")]:we(n)&&t&&we(t.x)&&n<t.x,["".concat(Il,"-bottom")]:we(a)&&t&&we(t.y)&&a>=t.y,["".concat(Il,"-top")]:we(a)&&t&&we(t.y)&&a<t.y})}function AS(e){var{allowEscapeViewBox:t,coordinate:n,key:a,offsetTopLeft:o,position:u,reverseDirection:s,tooltipDimension:f,viewBox:d,viewBoxDimension:h}=e;if(u&&we(u[a]))return u[a];var m=n[a]-f-(o>0?o:0),g=n[a]+o;if(t[a])return s[a]?m:g;var y=d[a];if(y==null)return 0;if(s[a]){var b=m,A=y;return b<A?Math.max(g,y):Math.max(m,y)}if(h==null)return 0;var S=g+f,w=y+h;return S>w?Math.max(m,y):Math.max(g,y)}function W8(e){var{translateX:t,translateY:n,useTranslate3d:a}=e;return{transform:a?"translate3d(".concat(t,"px, ").concat(n,"px, 0)"):"translate(".concat(t,"px, ").concat(n,"px)")}}function J8(e){var{allowEscapeViewBox:t,coordinate:n,offsetTopLeft:a,position:o,reverseDirection:u,tooltipBox:s,useTranslate3d:f,viewBox:d}=e,h,m,g;return s.height>0&&s.width>0&&n?(m=AS({allowEscapeViewBox:t,coordinate:n,key:"x",offsetTopLeft:a,position:o,reverseDirection:u,tooltipDimension:s.width,viewBox:d,viewBoxDimension:d.width}),g=AS({allowEscapeViewBox:t,coordinate:n,key:"y",offsetTopLeft:a,position:o,reverseDirection:u,tooltipDimension:s.height,viewBox:d,viewBoxDimension:d.height}),h=W8({translateX:m,translateY:g,useTranslate3d:f})):h=Q8,{cssProperties:h,cssClasses:F8({translateX:m,translateY:g,coordinate:n})}}function ES(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Wc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?ES(Object(n),!0).forEach(function(a){mg(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ES(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function mg(e,t,n){return(t=eN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function eN(e){var t=tN(e,"string");return typeof t=="symbol"?t:t+""}function tN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class nN extends x.PureComponent{constructor(){super(...arguments),mg(this,"state",{dismissed:!1,dismissedAtCoordinate:{x:0,y:0}}),mg(this,"handleKeyDown",t=>{if(t.key==="Escape"){var n,a,o,u;this.setState({dismissed:!0,dismissedAtCoordinate:{x:(n=(a=this.props.coordinate)===null||a===void 0?void 0:a.x)!==null&&n!==void 0?n:0,y:(o=(u=this.props.coordinate)===null||u===void 0?void 0:u.y)!==null&&o!==void 0?o:0}})}})}componentDidMount(){document.addEventListener("keydown",this.handleKeyDown)}componentWillUnmount(){document.removeEventListener("keydown",this.handleKeyDown)}componentDidUpdate(){var t,n;this.state.dismissed&&(((t=this.props.coordinate)===null||t===void 0?void 0:t.x)!==this.state.dismissedAtCoordinate.x||((n=this.props.coordinate)===null||n===void 0?void 0:n.y)!==this.state.dismissedAtCoordinate.y)&&(this.state.dismissed=!1)}render(){var{active:t,allowEscapeViewBox:n,animationDuration:a,animationEasing:o,children:u,coordinate:s,hasPayload:f,isAnimationActive:d,offset:h,position:m,reverseDirection:g,useTranslate3d:y,viewBox:b,wrapperStyle:A,lastBoundingBox:S,innerRef:w,hasPortalFromProps:j}=this.props,{cssClasses:M,cssProperties:k}=J8({allowEscapeViewBox:n,coordinate:s,offsetTopLeft:h,position:m,reverseDirection:g,tooltipBox:{height:S.height,width:S.width},useTranslate3d:y,viewBox:b}),P=j?{}:Wc(Wc({transition:d&&t?"transform ".concat(a,"ms ").concat(o):void 0},k),{},{pointerEvents:"none",visibility:!this.state.dismissed&&t&&f?"visible":"hidden",position:"absolute",top:0,left:0}),_=Wc(Wc({},P),{},{visibility:!this.state.dismissed&&t&&f?"visible":"hidden"},A);return x.createElement("div",{xmlns:"http://www.w3.org/1999/xhtml",tabIndex:-1,className:M,style:_,ref:w},u)}}var rN=()=>!(typeof window<"u"&&window.document&&window.document.createElement&&window.setTimeout),ko={devToolsEnabled:!1,isSsr:rN()},zO=()=>ve(e=>e.rootProps.accessibilityLayer);function gg(){return gg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},gg.apply(null,arguments)}function OS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function TS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?OS(Object(n),!0).forEach(function(a){aN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):OS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function aN(e,t,n){return(t=iN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function iN(e){var t=oN(e,"string");return typeof t=="symbol"?t:t+""}function oN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var jS={curveBasisClosed:j_,curveBasisOpen:C_,curveBasis:T_,curveBumpX:E_,curveBumpY:O_,curveLinearClosed:M_,curveLinear:ff,curveMonotoneX:k_,curveMonotoneY:D_,curveNatural:__,curveStep:z_,curveStepAfter:N_,curveStepBefore:P_},Jc=e=>un(e.x)&&un(e.y),ql=e=>e.x,Hl=e=>e.y,lN=(e,t)=>{if(typeof e=="function")return e;var n="curve".concat(hv(e));return(n==="curveMonotone"||n==="curveBump")&&t?jS["".concat(n).concat(t==="vertical"?"Y":"X")]:jS[n]||ff},uN=e=>{var{type:t="linear",points:n=[],baseLine:a,layout:o,connectNulls:u=!1}=e,s=lN(t,o),f=u?n.filter(Jc):n,d;if(Array.isArray(a)){var h=u?a.filter(g=>Jc(g)):a,m=f.map((g,y)=>TS(TS({},g),{},{base:h[y]}));return o==="vertical"?d=Gc().y(Hl).x1(ql).x0(g=>g.base.x):d=Gc().x(ql).y1(Hl).y0(g=>g.base.y),d.defined(Jc).curve(s),d(m)}return o==="vertical"&&we(a)?d=Gc().y(Hl).x1(ql).x0(a):we(a)?d=Gc().x(ql).y1(Hl).y0(a):d=EE().x(ql).y(Hl),d.defined(Jc).curve(s),d(f)},PO=e=>{var{className:t,points:n,path:a,pathRef:o}=e;if((!n||!n.length)&&!a)return null;var u=n&&n.length?uN(e):a;return x.createElement("path",gg({},dr(e),pv(e),{className:nt("recharts-curve",t),d:u===null?void 0:u,ref:o}))},cN=["x","y","top","left","width","height","className"];function vg(){return vg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},vg.apply(null,arguments)}function CS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function sN(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?CS(Object(n),!0).forEach(function(a){fN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):CS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function fN(e,t,n){return(t=dN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function dN(e){var t=hN(e,"string");return typeof t=="symbol"?t:t+""}function hN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function pN(e,t){if(e==null)return{};var n,a,o=mN(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function mN(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var gN=(e,t,n,a,o,u)=>"M".concat(e,",").concat(o,"v").concat(a,"M").concat(u,",").concat(t,"h").concat(n),vN=e=>{var{x:t=0,y:n=0,top:a=0,left:o=0,width:u=0,height:s=0,className:f}=e,d=pN(e,cN),h=sN({x:t,y:n,top:a,left:o,width:u,height:s},d);return!we(t)||!we(n)||!we(u)||!we(s)||!we(a)||!we(o)?null:x.createElement("path",vg({},Un(h),{className:nt("recharts-cross",f),d:gN(t,n,u,s,a,o)}))};function yN(e,t,n,a){var o=a/2;return{stroke:"none",fill:"#ccc",x:e==="horizontal"?t.x-o:n.left+.5,y:e==="horizontal"?n.top+.5:t.y-o,width:e==="horizontal"?a:n.width-1,height:e==="horizontal"?n.height-1:a}}function MS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function bN(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?MS(Object(n),!0).forEach(function(a){xN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):MS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function xN(e,t,n){return(t=wN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function wN(e){var t=SN(e,"string");return typeof t=="symbol"?t:t+""}function SN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function qn(e,t){var n=bN({},e),a=t,o=Object.keys(t),u=o.reduce((s,f)=>(s[f]===void 0&&a[f]!==void 0&&(s[f]=a[f]),s),n);return u}function AN(){}function EN(e){return e!=null}function kS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function DS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?kS(Object(n),!0).forEach(function(a){ON(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):kS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function ON(e,t,n){return(t=TN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function TN(e){var t=jN(e,"string");return typeof t=="symbol"?t:t+""}function jN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var CN=e=>e.replace(/([A-Z])/g,t=>"-".concat(t.toLowerCase())),MN=(e,t,n)=>e.map(a=>"".concat(CN(a)," ").concat(t,"ms ").concat(n)).join(","),kN=(e,t)=>[Object.keys(e),Object.keys(t)].reduce((n,a)=>n.filter(o=>a.includes(o))),ru=(e,t)=>Object.keys(t).reduce((n,a)=>DS(DS({},n),{},{[a]:e(a,t[a])}),{});function _S(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Ut(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?_S(Object(n),!0).forEach(function(a){DN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):_S(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function DN(e,t,n){return(t=_N(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function _N(e){var t=zN(e,"string");return typeof t=="symbol"?t:t+""}function zN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var zs=(e,t,n)=>e+(t-e)*n,yg=e=>{var{from:t,to:n}=e;return t!==n},NO=(e,t,n)=>{var a=ru((o,u)=>{if(yg(u)){var[s,f]=e(u.from,u.to,u.velocity);return Ut(Ut({},u),{},{from:s,velocity:f})}return u},t);return n<1?ru((o,u)=>yg(u)?Ut(Ut({},u),{},{velocity:zs(u.velocity,a[o].velocity,n),from:zs(u.from,a[o].from,n)}):u,t):NO(e,a,n-1)};function PN(e,t,n,a,o,u){var s,f=a.reduce((y,b)=>Ut(Ut({},y),{},{[b]:{from:e[b],velocity:0,to:t[b]}}),{}),d=()=>ru((y,b)=>b.from,f),h=()=>!Object.values(f).filter(yg).length,m=null,g=y=>{s||(s=y);var b=y-s,A=b/n.dt;f=NO(n,f,A),o(Ut(Ut(Ut({},e),t),d())),s=y,h()||(m=u.setTimeout(g))};return()=>(m=u.setTimeout(g),()=>{m()})}function NN(e,t,n,a,o,u,s){var f=null,d=o.reduce((g,y)=>Ut(Ut({},g),{},{[y]:[e[y],t[y]]}),{}),h,m=g=>{h||(h=g);var y=(g-h)/a,b=ru((S,w)=>zs(...w,n(y)),d);if(u(Ut(Ut(Ut({},e),t),b)),y<1)f=s.setTimeout(m);else{var A=ru((S,w)=>zs(...w,n(1)),d);u(Ut(Ut(Ut({},e),t),A))}};return()=>(f=s.setTimeout(m),()=>{f()})}const RN=(e,t,n,a,o,u)=>{var s=kN(e,t);return n.isStepper===!0?PN(e,t,n,s,o,u):NN(e,t,n,a,s,o,u)};var Ps=1e-4,RO=(e,t)=>[0,3*e,3*t-6*e,3*e-3*t+1],LO=(e,t)=>e.map((n,a)=>n*t**a).reduce((n,a)=>n+a),zS=(e,t)=>n=>{var a=RO(e,t);return LO(a,n)},LN=(e,t)=>n=>{var a=RO(e,t),o=[...a.map((u,s)=>u*s).slice(1),0];return LO(o,n)},PS=function(){for(var t,n,a,o,u=arguments.length,s=new Array(u),f=0;f<u;f++)s[f]=arguments[f];if(s.length===1)switch(s[0]){case"linear":[t,a,n,o]=[0,0,1,1];break;case"ease":[t,a,n,o]=[.25,.1,.25,1];break;case"ease-in":[t,a,n,o]=[.42,0,1,1];break;case"ease-out":[t,a,n,o]=[.42,0,.58,1];break;case"ease-in-out":[t,a,n,o]=[0,0,.58,1];break;default:{var d=s[0].split("(");d[0]==="cubic-bezier"&&d[1].split(")")[0].split(",").length===4&&([t,a,n,o]=d[1].split(")")[0].split(",").map(A=>parseFloat(A)))}}else s.length===4&&([t,a,n,o]=s);var h=zS(t,n),m=zS(a,o),g=LN(t,n),y=A=>A>1?1:A<0?0:A,b=A=>{for(var S=A>1?1:A,w=S,j=0;j<8;++j){var M=h(w)-S,k=g(w);if(Math.abs(M-S)<Ps||k<Ps)return m(w);w=y(w-M/k)}return m(w)};return b.isStepper=!1,b},$N=function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},{stiff:n=100,damping:a=8,dt:o=17}=t,u=(s,f,d)=>{var h=-(s-f)*n,m=d*a,g=d+(h-m)*o/1e3,y=d*o/1e3+s;return Math.abs(y-f)<Ps&&Math.abs(g)<Ps?[f,0]:[y,g]};return u.isStepper=!0,u.dt=o,u},UN=e=>{if(typeof e=="string")switch(e){case"ease":case"ease-in-out":case"ease-out":case"ease-in":case"linear":return PS(e);case"spring":return $N();default:if(e.split("(")[0]==="cubic-bezier")return PS(e)}return typeof e=="function"?e:null};function BN(e){var t,n=()=>null,a=!1,o=null,u=s=>{if(!a){if(Array.isArray(s)){if(!s.length)return;var f=s,[d,...h]=f;if(typeof d=="number"){o=e.setTimeout(u.bind(null,h),d);return}u(d),o=e.setTimeout(u.bind(null,h));return}typeof s=="string"&&(t=s,n(t)),typeof s=="object"&&(t=s,n(t)),typeof s=="function"&&s()}};return{stop:()=>{a=!0},start:s=>{a=!1,o&&(o(),o=null),u(s)},subscribe:s=>(n=s,()=>{n=()=>null}),getTimeoutController:()=>e}}class IN{setTimeout(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,a=performance.now(),o=null,u=s=>{s-a>=n?t(s):typeof requestAnimationFrame=="function"&&(o=requestAnimationFrame(u))};return o=requestAnimationFrame(u),()=>{cancelAnimationFrame(o)}}}function qN(){return BN(new IN)}var HN=x.createContext(qN);function YN(e,t){var n=x.useContext(HN);return x.useMemo(()=>t??n(e),[e,t,n])}var GN={begin:0,duration:1e3,easing:"ease",isActive:!0,canBegin:!0,onAnimationEnd:()=>{},onAnimationStart:()=>{}},NS={t:0},wm={t:1};function $O(e){var t=qn(e,GN),{isActive:n,canBegin:a,duration:o,easing:u,begin:s,onAnimationEnd:f,onAnimationStart:d,children:h}=t,m=YN(t.animationId,t.animationManager),[g,y]=x.useState(n?NS:wm),b=x.useRef(null);return x.useEffect(()=>{n||y(wm)},[n]),x.useEffect(()=>{if(!n||!a)return AN;var A=RN(NS,wm,UN(u),o,y,m.getTimeoutController()),S=()=>{b.current=A()};return m.start([d,s,S,o,f]),()=>{m.stop(),b.current&&b.current(),f()}},[n,a,o,u,s,d,f,m]),h(g.t)}function UO(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"animation-",n=x.useRef(eu(t)),a=x.useRef(e);return a.current!==e&&(n.current=eu(t),a.current=e),n.current}var KN=["radius"],XN=["radius"];function RS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function LS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?RS(Object(n),!0).forEach(function(a){VN(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):RS(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function VN(e,t,n){return(t=ZN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ZN(e){var t=QN(e,"string");return typeof t=="symbol"?t:t+""}function QN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Ns(){return Ns=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Ns.apply(null,arguments)}function $S(e,t){if(e==null)return{};var n,a,o=FN(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function FN(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var US=(e,t,n,a,o)=>{var u=Math.min(Math.abs(n)/2,Math.abs(a)/2),s=a>=0?1:-1,f=n>=0?1:-1,d=a>=0&&n>=0||a<0&&n<0?1:0,h;if(u>0&&o instanceof Array){for(var m=[0,0,0,0],g=0,y=4;g<y;g++)m[g]=o[g]>u?u:o[g];h="M".concat(e,",").concat(t+s*m[0]),m[0]>0&&(h+="A ".concat(m[0],",").concat(m[0],",0,0,").concat(d,",").concat(e+f*m[0],",").concat(t)),h+="L ".concat(e+n-f*m[1],",").concat(t),m[1]>0&&(h+="A ".concat(m[1],",").concat(m[1],",0,0,").concat(d,`,
        `).concat(e+n,",").concat(t+s*m[1])),h+="L ".concat(e+n,",").concat(t+a-s*m[2]),m[2]>0&&(h+="A ".concat(m[2],",").concat(m[2],",0,0,").concat(d,`,
        `).concat(e+n-f*m[2],",").concat(t+a)),h+="L ".concat(e+f*m[3],",").concat(t+a),m[3]>0&&(h+="A ".concat(m[3],",").concat(m[3],",0,0,").concat(d,`,
        `).concat(e,",").concat(t+a-s*m[3])),h+="Z"}else if(u>0&&o===+o&&o>0){var b=Math.min(u,o);h="M ".concat(e,",").concat(t+s*b,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+f*b,",").concat(t,`
            L `).concat(e+n-f*b,",").concat(t,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+n,",").concat(t+s*b,`
            L `).concat(e+n,",").concat(t+a-s*b,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+n-f*b,",").concat(t+a,`
            L `).concat(e+f*b,",").concat(t+a,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e,",").concat(t+a-s*b," Z")}else h="M ".concat(e,",").concat(t," h ").concat(n," v ").concat(a," h ").concat(-n," Z");return h},WN={x:0,y:0,width:0,height:0,radius:0,isAnimationActive:!1,isUpdateAnimationActive:!1,animationBegin:0,animationDuration:1500,animationEasing:"ease"},JN=e=>{var t=qn(e,WN),n=x.useRef(null),[a,o]=x.useState(-1);x.useEffect(()=>{if(n.current&&n.current.getTotalLength)try{var X=n.current.getTotalLength();X&&o(X)}catch{}},[]);var{x:u,y:s,width:f,height:d,radius:h,className:m}=t,{animationEasing:g,animationDuration:y,animationBegin:b,isAnimationActive:A,isUpdateAnimationActive:S}=t,w=x.useRef(f),j=x.useRef(d),M=x.useRef(u),k=x.useRef(s),P=x.useMemo(()=>({x:u,y:s,width:f,height:d,radius:h}),[u,s,f,d,h]),_=UO(P,"rectangle-");if(u!==+u||s!==+s||f!==+f||d!==+d||f===0||d===0)return null;var L=nt("recharts-rectangle",m);if(!S){var Y=Un(t),{radius:Q}=Y,W=$S(Y,KN);return x.createElement("path",Ns({},W,{radius:typeof h=="number"?h:void 0,className:L,d:US(u,s,f,d,h)}))}var le=w.current,te=j.current,ae=M.current,ue=k.current,ge="0px ".concat(a===-1?1:a,"px"),ye="".concat(a,"px 0px"),$=MN(["strokeDasharray"],y,typeof g=="string"?g:void 0);return x.createElement($O,{animationId:_,key:_,canBegin:a>0,duration:y,easing:g,isActive:S,begin:b},X=>{var oe=_r(le,f,X),fe=_r(te,d,X),Se=_r(ae,u,X),Re=_r(ue,s,X);n.current&&(w.current=oe,j.current=fe,M.current=Se,k.current=Re);var Oe;A?X>0?Oe={transition:$,strokeDasharray:ye}:Oe={strokeDasharray:ge}:Oe={strokeDasharray:ye};var je=Un(t),{radius:qe}=je,Be=$S(je,XN);return x.createElement("path",Ns({},Be,{radius:typeof h=="number"?h:void 0,className:L,d:US(Se,Re,oe,fe,h),ref:n,style:LS(LS({},Oe),t.style)}))})};function BO(e){var{cx:t,cy:n,radius:a,startAngle:o,endAngle:u}=e,s=Bt(t,n,a,o),f=Bt(t,n,a,u);return{points:[s,f],cx:t,cy:n,radius:a,startAngle:o,endAngle:u}}function bg(){return bg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},bg.apply(null,arguments)}var eR=(e,t)=>{var n=Ln(t-e),a=Math.min(Math.abs(t-e),359.999);return n*a},es=e=>{var{cx:t,cy:n,radius:a,angle:o,sign:u,isExternal:s,cornerRadius:f,cornerIsExternal:d}=e,h=f*(s?1:-1)+a,m=Math.asin(f/h)/Ds,g=d?o:o+u*m,y=Bt(t,n,h,g),b=Bt(t,n,a,g),A=d?o-u*m:o,S=Bt(t,n,h*Math.cos(m*Ds),A);return{center:y,circleTangency:b,lineTangency:S,theta:m}},IO=e=>{var{cx:t,cy:n,innerRadius:a,outerRadius:o,startAngle:u,endAngle:s}=e,f=eR(u,s),d=u+f,h=Bt(t,n,o,u),m=Bt(t,n,o,d),g="M ".concat(h.x,",").concat(h.y,`
    A `).concat(o,",").concat(o,`,0,
    `).concat(+(Math.abs(f)>180),",").concat(+(u>d),`,
    `).concat(m.x,",").concat(m.y,`
  `);if(a>0){var y=Bt(t,n,a,u),b=Bt(t,n,a,d);g+="L ".concat(b.x,",").concat(b.y,`
            A `).concat(a,",").concat(a,`,0,
            `).concat(+(Math.abs(f)>180),",").concat(+(u<=d),`,
            `).concat(y.x,",").concat(y.y," Z")}else g+="L ".concat(t,",").concat(n," Z");return g},tR=e=>{var{cx:t,cy:n,innerRadius:a,outerRadius:o,cornerRadius:u,forceCornerRadius:s,cornerIsExternal:f,startAngle:d,endAngle:h}=e,m=Ln(h-d),{circleTangency:g,lineTangency:y,theta:b}=es({cx:t,cy:n,radius:o,angle:d,sign:m,cornerRadius:u,cornerIsExternal:f}),{circleTangency:A,lineTangency:S,theta:w}=es({cx:t,cy:n,radius:o,angle:h,sign:-m,cornerRadius:u,cornerIsExternal:f}),j=f?Math.abs(d-h):Math.abs(d-h)-b-w;if(j<0)return s?"M ".concat(y.x,",").concat(y.y,`
        a`).concat(u,",").concat(u,",0,0,1,").concat(u*2,`,0
        a`).concat(u,",").concat(u,",0,0,1,").concat(-u*2,`,0
      `):IO({cx:t,cy:n,innerRadius:a,outerRadius:o,startAngle:d,endAngle:h});var M="M ".concat(y.x,",").concat(y.y,`
    A`).concat(u,",").concat(u,",0,0,").concat(+(m<0),",").concat(g.x,",").concat(g.y,`
    A`).concat(o,",").concat(o,",0,").concat(+(j>180),",").concat(+(m<0),",").concat(A.x,",").concat(A.y,`
    A`).concat(u,",").concat(u,",0,0,").concat(+(m<0),",").concat(S.x,",").concat(S.y,`
  `);if(a>0){var{circleTangency:k,lineTangency:P,theta:_}=es({cx:t,cy:n,radius:a,angle:d,sign:m,isExternal:!0,cornerRadius:u,cornerIsExternal:f}),{circleTangency:L,lineTangency:Y,theta:Q}=es({cx:t,cy:n,radius:a,angle:h,sign:-m,isExternal:!0,cornerRadius:u,cornerIsExternal:f}),W=f?Math.abs(d-h):Math.abs(d-h)-_-Q;if(W<0&&u===0)return"".concat(M,"L").concat(t,",").concat(n,"Z");M+="L".concat(Y.x,",").concat(Y.y,`
      A`).concat(u,",").concat(u,",0,0,").concat(+(m<0),",").concat(L.x,",").concat(L.y,`
      A`).concat(a,",").concat(a,",0,").concat(+(W>180),",").concat(+(m>0),",").concat(k.x,",").concat(k.y,`
      A`).concat(u,",").concat(u,",0,0,").concat(+(m<0),",").concat(P.x,",").concat(P.y,"Z")}else M+="L".concat(t,",").concat(n,"Z");return M},nR={cx:0,cy:0,innerRadius:0,outerRadius:0,startAngle:0,endAngle:0,cornerRadius:0,forceCornerRadius:!1,cornerIsExternal:!1},rR=e=>{var t=qn(e,nR),{cx:n,cy:a,innerRadius:o,outerRadius:u,cornerRadius:s,forceCornerRadius:f,cornerIsExternal:d,startAngle:h,endAngle:m,className:g}=t;if(u<o||h===m)return null;var y=nt("recharts-sector",g),b=u-o,A=Da(s,b,0,!0),S;return A>0&&Math.abs(h-m)<360?S=tR({cx:n,cy:a,innerRadius:o,outerRadius:u,cornerRadius:Math.min(A,b/2),forceCornerRadius:f,cornerIsExternal:d,startAngle:h,endAngle:m}):S=IO({cx:n,cy:a,innerRadius:o,outerRadius:u,startAngle:h,endAngle:m}),x.createElement("path",bg({},Un(t),{className:y,d:S}))};function aR(e,t,n){var a,o,u,s;if(e==="horizontal")a=t.x,u=a,o=n.top,s=n.top+n.height;else if(e==="vertical")o=t.y,s=o,a=n.left,u=n.left+n.width;else if(t.cx!=null&&t.cy!=null)if(e==="centric"){var{cx:f,cy:d,innerRadius:h,outerRadius:m,angle:g}=t,y=Bt(f,d,h,g),b=Bt(f,d,m,g);a=y.x,o=y.y,u=b.x,s=b.y}else return BO(t);return[{x:a,y:o},{x:u,y:s}]}var Sm={},Am={},Em={},BS;function iR(){return BS||(BS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=GE();function n(a){return t.isSymbol(a)?NaN:Number(a)}e.toNumber=n})(Em)),Em}var IS;function oR(){return IS||(IS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=iR();function n(a){return a?(a=t.toNumber(a),a===1/0||a===-1/0?(a<0?-1:1)*Number.MAX_VALUE:a===a?a:0):a===0?a:0}e.toFinite=n})(Am)),Am}var qS;function lR(){return qS||(qS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=KE(),n=oR();function a(o,u,s){s&&typeof s!="number"&&t.isIterateeCall(o,u,s)&&(u=s=void 0),o=n.toFinite(o),u===void 0?(u=o,o=0):u=n.toFinite(u),s=s===void 0?o<u?1:-1:n.toFinite(s);const f=Math.max(Math.ceil((u-o)/(s||1)),0),d=new Array(f);for(let h=0;h<f;h++)d[h]=o,o+=s;return d}e.range=a})(Sm)),Sm}var Om,HS;function uR(){return HS||(HS=1,Om=lR().range),Om}var cR=uR();const qO=yi(cR);function Ma(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function sR(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Tv(e){let t,n,a;e.length!==2?(t=Ma,n=(f,d)=>Ma(e(f),d),a=(f,d)=>e(f)-d):(t=e===Ma||e===sR?e:fR,n=e,a=e);function o(f,d,h=0,m=f.length){if(h<m){if(t(d,d)!==0)return m;do{const g=h+m>>>1;n(f[g],d)<0?h=g+1:m=g}while(h<m)}return h}function u(f,d,h=0,m=f.length){if(h<m){if(t(d,d)!==0)return m;do{const g=h+m>>>1;n(f[g],d)<=0?h=g+1:m=g}while(h<m)}return h}function s(f,d,h=0,m=f.length){const g=o(f,d,h,m-1);return g>h&&a(f[g-1],d)>-a(f[g],d)?g-1:g}return{left:o,center:s,right:u}}function fR(){return 0}function HO(e){return e===null?NaN:+e}function*dR(e,t){for(let n of e)n!=null&&(n=+n)>=n&&(yield n)}const hR=Tv(Ma),gu=hR.right;Tv(HO).center;class YS extends Map{constructor(t,n=gR){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),t!=null)for(const[a,o]of t)this.set(a,o)}get(t){return super.get(GS(this,t))}has(t){return super.has(GS(this,t))}set(t,n){return super.set(pR(this,t),n)}delete(t){return super.delete(mR(this,t))}}function GS({_intern:e,_key:t},n){const a=t(n);return e.has(a)?e.get(a):n}function pR({_intern:e,_key:t},n){const a=t(n);return e.has(a)?e.get(a):(e.set(a,n),n)}function mR({_intern:e,_key:t},n){const a=t(n);return e.has(a)&&(n=e.get(a),e.delete(a)),n}function gR(e){return e!==null&&typeof e=="object"?e.valueOf():e}function vR(e=Ma){if(e===Ma)return YO;if(typeof e!="function")throw new TypeError("compare is not a function");return(t,n)=>{const a=e(t,n);return a||a===0?a:(e(n,n)===0)-(e(t,t)===0)}}function YO(e,t){return(e==null||!(e>=e))-(t==null||!(t>=t))||(e<t?-1:e>t?1:0)}const yR=Math.sqrt(50),bR=Math.sqrt(10),xR=Math.sqrt(2);function Rs(e,t,n){const a=(t-e)/Math.max(0,n),o=Math.floor(Math.log10(a)),u=a/Math.pow(10,o),s=u>=yR?10:u>=bR?5:u>=xR?2:1;let f,d,h;return o<0?(h=Math.pow(10,-o)/s,f=Math.round(e*h),d=Math.round(t*h),f/h<e&&++f,d/h>t&&--d,h=-h):(h=Math.pow(10,o)*s,f=Math.round(e/h),d=Math.round(t/h),f*h<e&&++f,d*h>t&&--d),d<f&&.5<=n&&n<2?Rs(e,t,n*2):[f,d,h]}function xg(e,t,n){if(t=+t,e=+e,n=+n,!(n>0))return[];if(e===t)return[e];const a=t<e,[o,u,s]=a?Rs(t,e,n):Rs(e,t,n);if(!(u>=o))return[];const f=u-o+1,d=new Array(f);if(a)if(s<0)for(let h=0;h<f;++h)d[h]=(u-h)/-s;else for(let h=0;h<f;++h)d[h]=(u-h)*s;else if(s<0)for(let h=0;h<f;++h)d[h]=(o+h)/-s;else for(let h=0;h<f;++h)d[h]=(o+h)*s;return d}function wg(e,t,n){return t=+t,e=+e,n=+n,Rs(e,t,n)[2]}function Sg(e,t,n){t=+t,e=+e,n=+n;const a=t<e,o=a?wg(t,e,n):wg(e,t,n);return(a?-1:1)*(o<0?1/-o:o)}function KS(e,t){let n;for(const a of e)a!=null&&(n<a||n===void 0&&a>=a)&&(n=a);return n}function XS(e,t){let n;for(const a of e)a!=null&&(n>a||n===void 0&&a>=a)&&(n=a);return n}function GO(e,t,n=0,a=1/0,o){if(t=Math.floor(t),n=Math.floor(Math.max(0,n)),a=Math.floor(Math.min(e.length-1,a)),!(n<=t&&t<=a))return e;for(o=o===void 0?YO:vR(o);a>n;){if(a-n>600){const d=a-n+1,h=t-n+1,m=Math.log(d),g=.5*Math.exp(2*m/3),y=.5*Math.sqrt(m*g*(d-g)/d)*(h-d/2<0?-1:1),b=Math.max(n,Math.floor(t-h*g/d+y)),A=Math.min(a,Math.floor(t+(d-h)*g/d+y));GO(e,t,b,A,o)}const u=e[t];let s=n,f=a;for(Yl(e,n,t),o(e[a],u)>0&&Yl(e,n,a);s<f;){for(Yl(e,s,f),++s,--f;o(e[s],u)<0;)++s;for(;o(e[f],u)>0;)--f}o(e[n],u)===0?Yl(e,n,f):(++f,Yl(e,f,a)),f<=t&&(n=f+1),t<=f&&(a=f-1)}return e}function Yl(e,t,n){const a=e[t];e[t]=e[n],e[n]=a}function wR(e,t,n){if(e=Float64Array.from(dR(e)),!(!(a=e.length)||isNaN(t=+t))){if(t<=0||a<2)return XS(e);if(t>=1)return KS(e);var a,o=(a-1)*t,u=Math.floor(o),s=KS(GO(e,u).subarray(0,u+1)),f=XS(e.subarray(u+1));return s+(f-s)*(o-u)}}function SR(e,t,n=HO){if(!(!(a=e.length)||isNaN(t=+t))){if(t<=0||a<2)return+n(e[0],0,e);if(t>=1)return+n(e[a-1],a-1,e);var a,o=(a-1)*t,u=Math.floor(o),s=+n(e[u],u,e),f=+n(e[u+1],u+1,e);return s+(f-s)*(o-u)}}function AR(e,t,n){e=+e,t=+t,n=(o=arguments.length)<2?(t=e,e=0,1):o<3?1:+n;for(var a=-1,o=Math.max(0,Math.ceil((t-e)/n))|0,u=new Array(o);++a<o;)u[a]=e+a*n;return u}function Hn(e,t){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(t).domain(e);break}return this}function Zr(e,t){switch(arguments.length){case 0:break;case 1:{typeof e=="function"?this.interpolator(e):this.range(e);break}default:{this.domain(e),typeof t=="function"?this.interpolator(t):this.range(t);break}}return this}const Ag=Symbol("implicit");function jv(){var e=new YS,t=[],n=[],a=Ag;function o(u){let s=e.get(u);if(s===void 0){if(a!==Ag)return a;e.set(u,s=t.push(u)-1)}return n[s%n.length]}return o.domain=function(u){if(!arguments.length)return t.slice();t=[],e=new YS;for(const s of u)e.has(s)||e.set(s,t.push(s)-1);return o},o.range=function(u){return arguments.length?(n=Array.from(u),o):n.slice()},o.unknown=function(u){return arguments.length?(a=u,o):a},o.copy=function(){return jv(t,n).unknown(a)},Hn.apply(o,arguments),o}function Cv(){var e=jv().unknown(void 0),t=e.domain,n=e.range,a=0,o=1,u,s,f=!1,d=0,h=0,m=.5;delete e.unknown;function g(){var y=t().length,b=o<a,A=b?o:a,S=b?a:o;u=(S-A)/Math.max(1,y-d+h*2),f&&(u=Math.floor(u)),A+=(S-A-u*(y-d))*m,s=u*(1-d),f&&(A=Math.round(A),s=Math.round(s));var w=AR(y).map(function(j){return A+u*j});return n(b?w.reverse():w)}return e.domain=function(y){return arguments.length?(t(y),g()):t()},e.range=function(y){return arguments.length?([a,o]=y,a=+a,o=+o,g()):[a,o]},e.rangeRound=function(y){return[a,o]=y,a=+a,o=+o,f=!0,g()},e.bandwidth=function(){return s},e.step=function(){return u},e.round=function(y){return arguments.length?(f=!!y,g()):f},e.padding=function(y){return arguments.length?(d=Math.min(1,h=+y),g()):d},e.paddingInner=function(y){return arguments.length?(d=Math.min(1,y),g()):d},e.paddingOuter=function(y){return arguments.length?(h=+y,g()):h},e.align=function(y){return arguments.length?(m=Math.max(0,Math.min(1,y)),g()):m},e.copy=function(){return Cv(t(),[a,o]).round(f).paddingInner(d).paddingOuter(h).align(m)},Hn.apply(g(),arguments)}function KO(e){var t=e.copy;return e.padding=e.paddingOuter,delete e.paddingInner,delete e.paddingOuter,e.copy=function(){return KO(t())},e}function ER(){return KO(Cv.apply(null,arguments).paddingInner(1))}function Mv(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function XO(e,t){var n=Object.create(e.prototype);for(var a in t)n[a]=t[a];return n}function vu(){}var au=.7,Ls=1/au,go="\\s*([+-]?\\d+)\\s*",iu="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",fr="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",OR=/^#([0-9a-f]{3,8})$/,TR=new RegExp(`^rgb\\(${go},${go},${go}\\)$`),jR=new RegExp(`^rgb\\(${fr},${fr},${fr}\\)$`),CR=new RegExp(`^rgba\\(${go},${go},${go},${iu}\\)$`),MR=new RegExp(`^rgba\\(${fr},${fr},${fr},${iu}\\)$`),kR=new RegExp(`^hsl\\(${iu},${fr},${fr}\\)$`),DR=new RegExp(`^hsla\\(${iu},${fr},${fr},${iu}\\)$`),VS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Mv(vu,ou,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:ZS,formatHex:ZS,formatHex8:_R,formatHsl:zR,formatRgb:QS,toString:QS});function ZS(){return this.rgb().formatHex()}function _R(){return this.rgb().formatHex8()}function zR(){return VO(this).formatHsl()}function QS(){return this.rgb().formatRgb()}function ou(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=OR.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?FS(t):n===3?new ln(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?ts(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?ts(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=TR.exec(e))?new ln(t[1],t[2],t[3],1):(t=jR.exec(e))?new ln(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=CR.exec(e))?ts(t[1],t[2],t[3],t[4]):(t=MR.exec(e))?ts(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=kR.exec(e))?e2(t[1],t[2]/100,t[3]/100,1):(t=DR.exec(e))?e2(t[1],t[2]/100,t[3]/100,t[4]):VS.hasOwnProperty(e)?FS(VS[e]):e==="transparent"?new ln(NaN,NaN,NaN,0):null}function FS(e){return new ln(e>>16&255,e>>8&255,e&255,1)}function ts(e,t,n,a){return a<=0&&(e=t=n=NaN),new ln(e,t,n,a)}function PR(e){return e instanceof vu||(e=ou(e)),e?(e=e.rgb(),new ln(e.r,e.g,e.b,e.opacity)):new ln}function Eg(e,t,n,a){return arguments.length===1?PR(e):new ln(e,t,n,a??1)}function ln(e,t,n,a){this.r=+e,this.g=+t,this.b=+n,this.opacity=+a}Mv(ln,Eg,XO(vu,{brighter(e){return e=e==null?Ls:Math.pow(Ls,e),new ln(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?au:Math.pow(au,e),new ln(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new ln(ci(this.r),ci(this.g),ci(this.b),$s(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:WS,formatHex:WS,formatHex8:NR,formatRgb:JS,toString:JS}));function WS(){return`#${ai(this.r)}${ai(this.g)}${ai(this.b)}`}function NR(){return`#${ai(this.r)}${ai(this.g)}${ai(this.b)}${ai((isNaN(this.opacity)?1:this.opacity)*255)}`}function JS(){const e=$s(this.opacity);return`${e===1?"rgb(":"rgba("}${ci(this.r)}, ${ci(this.g)}, ${ci(this.b)}${e===1?")":`, ${e})`}`}function $s(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function ci(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function ai(e){return e=ci(e),(e<16?"0":"")+e.toString(16)}function e2(e,t,n,a){return a<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new Jn(e,t,n,a)}function VO(e){if(e instanceof Jn)return new Jn(e.h,e.s,e.l,e.opacity);if(e instanceof vu||(e=ou(e)),!e)return new Jn;if(e instanceof Jn)return e;e=e.rgb();var t=e.r/255,n=e.g/255,a=e.b/255,o=Math.min(t,n,a),u=Math.max(t,n,a),s=NaN,f=u-o,d=(u+o)/2;return f?(t===u?s=(n-a)/f+(n<a)*6:n===u?s=(a-t)/f+2:s=(t-n)/f+4,f/=d<.5?u+o:2-u-o,s*=60):f=d>0&&d<1?0:s,new Jn(s,f,d,e.opacity)}function RR(e,t,n,a){return arguments.length===1?VO(e):new Jn(e,t,n,a??1)}function Jn(e,t,n,a){this.h=+e,this.s=+t,this.l=+n,this.opacity=+a}Mv(Jn,RR,XO(vu,{brighter(e){return e=e==null?Ls:Math.pow(Ls,e),new Jn(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?au:Math.pow(au,e),new Jn(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,a=n+(n<.5?n:1-n)*t,o=2*n-a;return new ln(Tm(e>=240?e-240:e+120,o,a),Tm(e,o,a),Tm(e<120?e+240:e-120,o,a),this.opacity)},clamp(){return new Jn(t2(this.h),ns(this.s),ns(this.l),$s(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const e=$s(this.opacity);return`${e===1?"hsl(":"hsla("}${t2(this.h)}, ${ns(this.s)*100}%, ${ns(this.l)*100}%${e===1?")":`, ${e})`}`}}));function t2(e){return e=(e||0)%360,e<0?e+360:e}function ns(e){return Math.max(0,Math.min(1,e||0))}function Tm(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}const kv=e=>()=>e;function LR(e,t){return function(n){return e+n*t}}function $R(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(a){return Math.pow(e+a*t,n)}}function UR(e){return(e=+e)==1?ZO:function(t,n){return n-t?$R(t,n,e):kv(isNaN(t)?n:t)}}function ZO(e,t){var n=t-e;return n?LR(e,n):kv(isNaN(e)?t:e)}const n2=(function e(t){var n=UR(t);function a(o,u){var s=n((o=Eg(o)).r,(u=Eg(u)).r),f=n(o.g,u.g),d=n(o.b,u.b),h=ZO(o.opacity,u.opacity);return function(m){return o.r=s(m),o.g=f(m),o.b=d(m),o.opacity=h(m),o+""}}return a.gamma=e,a})(1);function BR(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,a=t.slice(),o;return function(u){for(o=0;o<n;++o)a[o]=e[o]*(1-u)+t[o]*u;return a}}function IR(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function qR(e,t){var n=t?t.length:0,a=e?Math.min(n,e.length):0,o=new Array(a),u=new Array(n),s;for(s=0;s<a;++s)o[s]=Do(e[s],t[s]);for(;s<n;++s)u[s]=t[s];return function(f){for(s=0;s<a;++s)u[s]=o[s](f);return u}}function HR(e,t){var n=new Date;return e=+e,t=+t,function(a){return n.setTime(e*(1-a)+t*a),n}}function Us(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function YR(e,t){var n={},a={},o;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(o in t)o in e?n[o]=Do(e[o],t[o]):a[o]=t[o];return function(u){for(o in n)a[o]=n[o](u);return a}}var Og=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,jm=new RegExp(Og.source,"g");function GR(e){return function(){return e}}function KR(e){return function(t){return e(t)+""}}function XR(e,t){var n=Og.lastIndex=jm.lastIndex=0,a,o,u,s=-1,f=[],d=[];for(e=e+"",t=t+"";(a=Og.exec(e))&&(o=jm.exec(t));)(u=o.index)>n&&(u=t.slice(n,u),f[s]?f[s]+=u:f[++s]=u),(a=a[0])===(o=o[0])?f[s]?f[s]+=o:f[++s]=o:(f[++s]=null,d.push({i:s,x:Us(a,o)})),n=jm.lastIndex;return n<t.length&&(u=t.slice(n),f[s]?f[s]+=u:f[++s]=u),f.length<2?d[0]?KR(d[0].x):GR(t):(t=d.length,function(h){for(var m=0,g;m<t;++m)f[(g=d[m]).i]=g.x(h);return f.join("")})}function Do(e,t){var n=typeof t,a;return t==null||n==="boolean"?kv(t):(n==="number"?Us:n==="string"?(a=ou(t))?(t=a,n2):XR:t instanceof ou?n2:t instanceof Date?HR:IR(t)?BR:Array.isArray(t)?qR:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?YR:Us)(e,t)}function Dv(e,t){return e=+e,t=+t,function(n){return Math.round(e*(1-n)+t*n)}}function VR(e,t){t===void 0&&(t=e,e=Do);for(var n=0,a=t.length-1,o=t[0],u=new Array(a<0?0:a);n<a;)u[n]=e(o,o=t[++n]);return function(s){var f=Math.max(0,Math.min(a-1,Math.floor(s*=a)));return u[f](s-f)}}function ZR(e){return function(){return e}}function Bs(e){return+e}var r2=[0,1];function Qt(e){return e}function Tg(e,t){return(t-=e=+e)?function(n){return(n-e)/t}:ZR(isNaN(t)?NaN:.5)}function QR(e,t){var n;return e>t&&(n=e,e=t,t=n),function(a){return Math.max(e,Math.min(t,a))}}function FR(e,t,n){var a=e[0],o=e[1],u=t[0],s=t[1];return o<a?(a=Tg(o,a),u=n(s,u)):(a=Tg(a,o),u=n(u,s)),function(f){return u(a(f))}}function WR(e,t,n){var a=Math.min(e.length,t.length)-1,o=new Array(a),u=new Array(a),s=-1;for(e[a]<e[0]&&(e=e.slice().reverse(),t=t.slice().reverse());++s<a;)o[s]=Tg(e[s],e[s+1]),u[s]=n(t[s],t[s+1]);return function(f){var d=gu(e,f,1,a)-1;return u[d](o[d](f))}}function yu(e,t){return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())}function Of(){var e=r2,t=r2,n=Do,a,o,u,s=Qt,f,d,h;function m(){var y=Math.min(e.length,t.length);return s!==Qt&&(s=QR(e[0],e[y-1])),f=y>2?WR:FR,d=h=null,g}function g(y){return y==null||isNaN(y=+y)?u:(d||(d=f(e.map(a),t,n)))(a(s(y)))}return g.invert=function(y){return s(o((h||(h=f(t,e.map(a),Us)))(y)))},g.domain=function(y){return arguments.length?(e=Array.from(y,Bs),m()):e.slice()},g.range=function(y){return arguments.length?(t=Array.from(y),m()):t.slice()},g.rangeRound=function(y){return t=Array.from(y),n=Dv,m()},g.clamp=function(y){return arguments.length?(s=y?!0:Qt,m()):s!==Qt},g.interpolate=function(y){return arguments.length?(n=y,m()):n},g.unknown=function(y){return arguments.length?(u=y,g):u},function(y,b){return a=y,o=b,m()}}function _v(){return Of()(Qt,Qt)}function JR(e){return Math.abs(e=Math.round(e))>=1e21?e.toLocaleString("en").replace(/,/g,""):e.toString(10)}function Is(e,t){if((n=(e=t?e.toExponential(t-1):e.toExponential()).indexOf("e"))<0)return null;var n,a=e.slice(0,n);return[a.length>1?a[0]+a.slice(2):a,+e.slice(n+1)]}function So(e){return e=Is(Math.abs(e)),e?e[1]:NaN}function e5(e,t){return function(n,a){for(var o=n.length,u=[],s=0,f=e[0],d=0;o>0&&f>0&&(d+f+1>a&&(f=Math.max(1,a-d)),u.push(n.substring(o-=f,o+f)),!((d+=f+1)>a));)f=e[s=(s+1)%e.length];return u.reverse().join(t)}}function t5(e){return function(t){return t.replace(/[0-9]/g,function(n){return e[+n]})}}var n5=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function lu(e){if(!(t=n5.exec(e)))throw new Error("invalid format: "+e);var t;return new zv({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}lu.prototype=zv.prototype;function zv(e){this.fill=e.fill===void 0?" ":e.fill+"",this.align=e.align===void 0?">":e.align+"",this.sign=e.sign===void 0?"-":e.sign+"",this.symbol=e.symbol===void 0?"":e.symbol+"",this.zero=!!e.zero,this.width=e.width===void 0?void 0:+e.width,this.comma=!!e.comma,this.precision=e.precision===void 0?void 0:+e.precision,this.trim=!!e.trim,this.type=e.type===void 0?"":e.type+""}zv.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function r5(e){e:for(var t=e.length,n=1,a=-1,o;n<t;++n)switch(e[n]){case".":a=o=n;break;case"0":a===0&&(a=n),o=n;break;default:if(!+e[n])break e;a>0&&(a=0);break}return a>0?e.slice(0,a)+e.slice(o+1):e}var QO;function a5(e,t){var n=Is(e,t);if(!n)return e+"";var a=n[0],o=n[1],u=o-(QO=Math.max(-8,Math.min(8,Math.floor(o/3)))*3)+1,s=a.length;return u===s?a:u>s?a+new Array(u-s+1).join("0"):u>0?a.slice(0,u)+"."+a.slice(u):"0."+new Array(1-u).join("0")+Is(e,Math.max(0,t+u-1))[0]}function a2(e,t){var n=Is(e,t);if(!n)return e+"";var a=n[0],o=n[1];return o<0?"0."+new Array(-o).join("0")+a:a.length>o+1?a.slice(0,o+1)+"."+a.slice(o+1):a+new Array(o-a.length+2).join("0")}const i2={"%":(e,t)=>(e*100).toFixed(t),b:e=>Math.round(e).toString(2),c:e=>e+"",d:JR,e:(e,t)=>e.toExponential(t),f:(e,t)=>e.toFixed(t),g:(e,t)=>e.toPrecision(t),o:e=>Math.round(e).toString(8),p:(e,t)=>a2(e*100,t),r:a2,s:a5,X:e=>Math.round(e).toString(16).toUpperCase(),x:e=>Math.round(e).toString(16)};function o2(e){return e}var l2=Array.prototype.map,u2=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function i5(e){var t=e.grouping===void 0||e.thousands===void 0?o2:e5(l2.call(e.grouping,Number),e.thousands+""),n=e.currency===void 0?"":e.currency[0]+"",a=e.currency===void 0?"":e.currency[1]+"",o=e.decimal===void 0?".":e.decimal+"",u=e.numerals===void 0?o2:t5(l2.call(e.numerals,String)),s=e.percent===void 0?"%":e.percent+"",f=e.minus===void 0?"−":e.minus+"",d=e.nan===void 0?"NaN":e.nan+"";function h(g){g=lu(g);var y=g.fill,b=g.align,A=g.sign,S=g.symbol,w=g.zero,j=g.width,M=g.comma,k=g.precision,P=g.trim,_=g.type;_==="n"?(M=!0,_="g"):i2[_]||(k===void 0&&(k=12),P=!0,_="g"),(w||y==="0"&&b==="=")&&(w=!0,y="0",b="=");var L=S==="$"?n:S==="#"&&/[boxX]/.test(_)?"0"+_.toLowerCase():"",Y=S==="$"?a:/[%p]/.test(_)?s:"",Q=i2[_],W=/[defgprs%]/.test(_);k=k===void 0?6:/[gprs]/.test(_)?Math.max(1,Math.min(21,k)):Math.max(0,Math.min(20,k));function le(te){var ae=L,ue=Y,ge,ye,$;if(_==="c")ue=Q(te)+ue,te="";else{te=+te;var X=te<0||1/te<0;if(te=isNaN(te)?d:Q(Math.abs(te),k),P&&(te=r5(te)),X&&+te==0&&A!=="+"&&(X=!1),ae=(X?A==="("?A:f:A==="-"||A==="("?"":A)+ae,ue=(_==="s"?u2[8+QO/3]:"")+ue+(X&&A==="("?")":""),W){for(ge=-1,ye=te.length;++ge<ye;)if($=te.charCodeAt(ge),48>$||$>57){ue=($===46?o+te.slice(ge+1):te.slice(ge))+ue,te=te.slice(0,ge);break}}}M&&!w&&(te=t(te,1/0));var oe=ae.length+te.length+ue.length,fe=oe<j?new Array(j-oe+1).join(y):"";switch(M&&w&&(te=t(fe+te,fe.length?j-ue.length:1/0),fe=""),b){case"<":te=ae+te+ue+fe;break;case"=":te=ae+fe+te+ue;break;case"^":te=fe.slice(0,oe=fe.length>>1)+ae+te+ue+fe.slice(oe);break;default:te=fe+ae+te+ue;break}return u(te)}return le.toString=function(){return g+""},le}function m(g,y){var b=h((g=lu(g),g.type="f",g)),A=Math.max(-8,Math.min(8,Math.floor(So(y)/3)))*3,S=Math.pow(10,-A),w=u2[8+A/3];return function(j){return b(S*j)+w}}return{format:h,formatPrefix:m}}var rs,Pv,FO;o5({thousands:",",grouping:[3],currency:["$",""]});function o5(e){return rs=i5(e),Pv=rs.format,FO=rs.formatPrefix,rs}function l5(e){return Math.max(0,-So(Math.abs(e)))}function u5(e,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(So(t)/3)))*3-So(Math.abs(e)))}function c5(e,t){return e=Math.abs(e),t=Math.abs(t)-e,Math.max(0,So(t)-So(e))+1}function WO(e,t,n,a){var o=Sg(e,t,n),u;switch(a=lu(a??",f"),a.type){case"s":{var s=Math.max(Math.abs(e),Math.abs(t));return a.precision==null&&!isNaN(u=u5(o,s))&&(a.precision=u),FO(a,s)}case"":case"e":case"g":case"p":case"r":{a.precision==null&&!isNaN(u=c5(o,Math.max(Math.abs(e),Math.abs(t))))&&(a.precision=u-(a.type==="e"));break}case"f":case"%":{a.precision==null&&!isNaN(u=l5(o))&&(a.precision=u-(a.type==="%")*2);break}}return Pv(a)}function Pa(e){var t=e.domain;return e.ticks=function(n){var a=t();return xg(a[0],a[a.length-1],n??10)},e.tickFormat=function(n,a){var o=t();return WO(o[0],o[o.length-1],n??10,a)},e.nice=function(n){n==null&&(n=10);var a=t(),o=0,u=a.length-1,s=a[o],f=a[u],d,h,m=10;for(f<s&&(h=s,s=f,f=h,h=o,o=u,u=h);m-- >0;){if(h=wg(s,f,n),h===d)return a[o]=s,a[u]=f,t(a);if(h>0)s=Math.floor(s/h)*h,f=Math.ceil(f/h)*h;else if(h<0)s=Math.ceil(s*h)/h,f=Math.floor(f*h)/h;else break;d=h}return e},e}function JO(){var e=_v();return e.copy=function(){return yu(e,JO())},Hn.apply(e,arguments),Pa(e)}function eT(e){var t;function n(a){return a==null||isNaN(a=+a)?t:a}return n.invert=n,n.domain=n.range=function(a){return arguments.length?(e=Array.from(a,Bs),n):e.slice()},n.unknown=function(a){return arguments.length?(t=a,n):t},n.copy=function(){return eT(e).unknown(t)},e=arguments.length?Array.from(e,Bs):[0,1],Pa(n)}function tT(e,t){e=e.slice();var n=0,a=e.length-1,o=e[n],u=e[a],s;return u<o&&(s=n,n=a,a=s,s=o,o=u,u=s),e[n]=t.floor(o),e[a]=t.ceil(u),e}function c2(e){return Math.log(e)}function s2(e){return Math.exp(e)}function s5(e){return-Math.log(-e)}function f5(e){return-Math.exp(-e)}function d5(e){return isFinite(e)?+("1e"+e):e<0?0:e}function h5(e){return e===10?d5:e===Math.E?Math.exp:t=>Math.pow(e,t)}function p5(e){return e===Math.E?Math.log:e===10&&Math.log10||e===2&&Math.log2||(e=Math.log(e),t=>Math.log(t)/e)}function f2(e){return(t,n)=>-e(-t,n)}function Nv(e){const t=e(c2,s2),n=t.domain;let a=10,o,u;function s(){return o=p5(a),u=h5(a),n()[0]<0?(o=f2(o),u=f2(u),e(s5,f5)):e(c2,s2),t}return t.base=function(f){return arguments.length?(a=+f,s()):a},t.domain=function(f){return arguments.length?(n(f),s()):n()},t.ticks=f=>{const d=n();let h=d[0],m=d[d.length-1];const g=m<h;g&&([h,m]=[m,h]);let y=o(h),b=o(m),A,S;const w=f==null?10:+f;let j=[];if(!(a%1)&&b-y<w){if(y=Math.floor(y),b=Math.ceil(b),h>0){for(;y<=b;++y)for(A=1;A<a;++A)if(S=y<0?A/u(-y):A*u(y),!(S<h)){if(S>m)break;j.push(S)}}else for(;y<=b;++y)for(A=a-1;A>=1;--A)if(S=y>0?A/u(-y):A*u(y),!(S<h)){if(S>m)break;j.push(S)}j.length*2<w&&(j=xg(h,m,w))}else j=xg(y,b,Math.min(b-y,w)).map(u);return g?j.reverse():j},t.tickFormat=(f,d)=>{if(f==null&&(f=10),d==null&&(d=a===10?"s":","),typeof d!="function"&&(!(a%1)&&(d=lu(d)).precision==null&&(d.trim=!0),d=Pv(d)),f===1/0)return d;const h=Math.max(1,a*f/t.ticks().length);return m=>{let g=m/u(Math.round(o(m)));return g*a<a-.5&&(g*=a),g<=h?d(m):""}},t.nice=()=>n(tT(n(),{floor:f=>u(Math.floor(o(f))),ceil:f=>u(Math.ceil(o(f)))})),t}function nT(){const e=Nv(Of()).domain([1,10]);return e.copy=()=>yu(e,nT()).base(e.base()),Hn.apply(e,arguments),e}function d2(e){return function(t){return Math.sign(t)*Math.log1p(Math.abs(t/e))}}function h2(e){return function(t){return Math.sign(t)*Math.expm1(Math.abs(t))*e}}function Rv(e){var t=1,n=e(d2(t),h2(t));return n.constant=function(a){return arguments.length?e(d2(t=+a),h2(t)):t},Pa(n)}function rT(){var e=Rv(Of());return e.copy=function(){return yu(e,rT()).constant(e.constant())},Hn.apply(e,arguments)}function p2(e){return function(t){return t<0?-Math.pow(-t,e):Math.pow(t,e)}}function m5(e){return e<0?-Math.sqrt(-e):Math.sqrt(e)}function g5(e){return e<0?-e*e:e*e}function Lv(e){var t=e(Qt,Qt),n=1;function a(){return n===1?e(Qt,Qt):n===.5?e(m5,g5):e(p2(n),p2(1/n))}return t.exponent=function(o){return arguments.length?(n=+o,a()):n},Pa(t)}function $v(){var e=Lv(Of());return e.copy=function(){return yu(e,$v()).exponent(e.exponent())},Hn.apply(e,arguments),e}function v5(){return $v.apply(null,arguments).exponent(.5)}function m2(e){return Math.sign(e)*e*e}function y5(e){return Math.sign(e)*Math.sqrt(Math.abs(e))}function aT(){var e=_v(),t=[0,1],n=!1,a;function o(u){var s=y5(e(u));return isNaN(s)?a:n?Math.round(s):s}return o.invert=function(u){return e.invert(m2(u))},o.domain=function(u){return arguments.length?(e.domain(u),o):e.domain()},o.range=function(u){return arguments.length?(e.range((t=Array.from(u,Bs)).map(m2)),o):t.slice()},o.rangeRound=function(u){return o.range(u).round(!0)},o.round=function(u){return arguments.length?(n=!!u,o):n},o.clamp=function(u){return arguments.length?(e.clamp(u),o):e.clamp()},o.unknown=function(u){return arguments.length?(a=u,o):a},o.copy=function(){return aT(e.domain(),t).round(n).clamp(e.clamp()).unknown(a)},Hn.apply(o,arguments),Pa(o)}function iT(){var e=[],t=[],n=[],a;function o(){var s=0,f=Math.max(1,t.length);for(n=new Array(f-1);++s<f;)n[s-1]=SR(e,s/f);return u}function u(s){return s==null||isNaN(s=+s)?a:t[gu(n,s)]}return u.invertExtent=function(s){var f=t.indexOf(s);return f<0?[NaN,NaN]:[f>0?n[f-1]:e[0],f<n.length?n[f]:e[e.length-1]]},u.domain=function(s){if(!arguments.length)return e.slice();e=[];for(let f of s)f!=null&&!isNaN(f=+f)&&e.push(f);return e.sort(Ma),o()},u.range=function(s){return arguments.length?(t=Array.from(s),o()):t.slice()},u.unknown=function(s){return arguments.length?(a=s,u):a},u.quantiles=function(){return n.slice()},u.copy=function(){return iT().domain(e).range(t).unknown(a)},Hn.apply(u,arguments)}function oT(){var e=0,t=1,n=1,a=[.5],o=[0,1],u;function s(d){return d!=null&&d<=d?o[gu(a,d,0,n)]:u}function f(){var d=-1;for(a=new Array(n);++d<n;)a[d]=((d+1)*t-(d-n)*e)/(n+1);return s}return s.domain=function(d){return arguments.length?([e,t]=d,e=+e,t=+t,f()):[e,t]},s.range=function(d){return arguments.length?(n=(o=Array.from(d)).length-1,f()):o.slice()},s.invertExtent=function(d){var h=o.indexOf(d);return h<0?[NaN,NaN]:h<1?[e,a[0]]:h>=n?[a[n-1],t]:[a[h-1],a[h]]},s.unknown=function(d){return arguments.length&&(u=d),s},s.thresholds=function(){return a.slice()},s.copy=function(){return oT().domain([e,t]).range(o).unknown(u)},Hn.apply(Pa(s),arguments)}function lT(){var e=[.5],t=[0,1],n,a=1;function o(u){return u!=null&&u<=u?t[gu(e,u,0,a)]:n}return o.domain=function(u){return arguments.length?(e=Array.from(u),a=Math.min(e.length,t.length-1),o):e.slice()},o.range=function(u){return arguments.length?(t=Array.from(u),a=Math.min(e.length,t.length-1),o):t.slice()},o.invertExtent=function(u){var s=t.indexOf(u);return[e[s-1],e[s]]},o.unknown=function(u){return arguments.length?(n=u,o):n},o.copy=function(){return lT().domain(e).range(t).unknown(n)},Hn.apply(o,arguments)}const Cm=new Date,Mm=new Date;function wt(e,t,n,a){function o(u){return e(u=arguments.length===0?new Date:new Date(+u)),u}return o.floor=u=>(e(u=new Date(+u)),u),o.ceil=u=>(e(u=new Date(u-1)),t(u,1),e(u),u),o.round=u=>{const s=o(u),f=o.ceil(u);return u-s<f-u?s:f},o.offset=(u,s)=>(t(u=new Date(+u),s==null?1:Math.floor(s)),u),o.range=(u,s,f)=>{const d=[];if(u=o.ceil(u),f=f==null?1:Math.floor(f),!(u<s)||!(f>0))return d;let h;do d.push(h=new Date(+u)),t(u,f),e(u);while(h<u&&u<s);return d},o.filter=u=>wt(s=>{if(s>=s)for(;e(s),!u(s);)s.setTime(s-1)},(s,f)=>{if(s>=s)if(f<0)for(;++f<=0;)for(;t(s,-1),!u(s););else for(;--f>=0;)for(;t(s,1),!u(s););}),n&&(o.count=(u,s)=>(Cm.setTime(+u),Mm.setTime(+s),e(Cm),e(Mm),Math.floor(n(Cm,Mm))),o.every=u=>(u=Math.floor(u),!isFinite(u)||!(u>0)?null:u>1?o.filter(a?s=>a(s)%u===0:s=>o.count(0,s)%u===0):o)),o}const qs=wt(()=>{},(e,t)=>{e.setTime(+e+t)},(e,t)=>t-e);qs.every=e=>(e=Math.floor(e),!isFinite(e)||!(e>0)?null:e>1?wt(t=>{t.setTime(Math.floor(t/e)*e)},(t,n)=>{t.setTime(+t+n*e)},(t,n)=>(n-t)/e):qs);qs.range;const Nr=1e3,$n=Nr*60,Rr=$n*60,Yr=Rr*24,Uv=Yr*7,g2=Yr*30,km=Yr*365,ii=wt(e=>{e.setTime(e-e.getMilliseconds())},(e,t)=>{e.setTime(+e+t*Nr)},(e,t)=>(t-e)/Nr,e=>e.getUTCSeconds());ii.range;const Bv=wt(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*Nr)},(e,t)=>{e.setTime(+e+t*$n)},(e,t)=>(t-e)/$n,e=>e.getMinutes());Bv.range;const Iv=wt(e=>{e.setUTCSeconds(0,0)},(e,t)=>{e.setTime(+e+t*$n)},(e,t)=>(t-e)/$n,e=>e.getUTCMinutes());Iv.range;const qv=wt(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*Nr-e.getMinutes()*$n)},(e,t)=>{e.setTime(+e+t*Rr)},(e,t)=>(t-e)/Rr,e=>e.getHours());qv.range;const Hv=wt(e=>{e.setUTCMinutes(0,0,0)},(e,t)=>{e.setTime(+e+t*Rr)},(e,t)=>(t-e)/Rr,e=>e.getUTCHours());Hv.range;const bu=wt(e=>e.setHours(0,0,0,0),(e,t)=>e.setDate(e.getDate()+t),(e,t)=>(t-e-(t.getTimezoneOffset()-e.getTimezoneOffset())*$n)/Yr,e=>e.getDate()-1);bu.range;const Tf=wt(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/Yr,e=>e.getUTCDate()-1);Tf.range;const uT=wt(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/Yr,e=>Math.floor(e/Yr));uT.range;function bi(e){return wt(t=>{t.setDate(t.getDate()-(t.getDay()+7-e)%7),t.setHours(0,0,0,0)},(t,n)=>{t.setDate(t.getDate()+n*7)},(t,n)=>(n-t-(n.getTimezoneOffset()-t.getTimezoneOffset())*$n)/Uv)}const jf=bi(0),Hs=bi(1),b5=bi(2),x5=bi(3),Ao=bi(4),w5=bi(5),S5=bi(6);jf.range;Hs.range;b5.range;x5.range;Ao.range;w5.range;S5.range;function xi(e){return wt(t=>{t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+7-e)%7),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCDate(t.getUTCDate()+n*7)},(t,n)=>(n-t)/Uv)}const Cf=xi(0),Ys=xi(1),A5=xi(2),E5=xi(3),Eo=xi(4),O5=xi(5),T5=xi(6);Cf.range;Ys.range;A5.range;E5.range;Eo.range;O5.range;T5.range;const Yv=wt(e=>{e.setDate(1),e.setHours(0,0,0,0)},(e,t)=>{e.setMonth(e.getMonth()+t)},(e,t)=>t.getMonth()-e.getMonth()+(t.getFullYear()-e.getFullYear())*12,e=>e.getMonth());Yv.range;const Gv=wt(e=>{e.setUTCDate(1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCMonth(e.getUTCMonth()+t)},(e,t)=>t.getUTCMonth()-e.getUTCMonth()+(t.getUTCFullYear()-e.getUTCFullYear())*12,e=>e.getUTCMonth());Gv.range;const Gr=wt(e=>{e.setMonth(0,1),e.setHours(0,0,0,0)},(e,t)=>{e.setFullYear(e.getFullYear()+t)},(e,t)=>t.getFullYear()-e.getFullYear(),e=>e.getFullYear());Gr.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:wt(t=>{t.setFullYear(Math.floor(t.getFullYear()/e)*e),t.setMonth(0,1),t.setHours(0,0,0,0)},(t,n)=>{t.setFullYear(t.getFullYear()+n*e)});Gr.range;const Kr=wt(e=>{e.setUTCMonth(0,1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCFullYear(e.getUTCFullYear()+t)},(e,t)=>t.getUTCFullYear()-e.getUTCFullYear(),e=>e.getUTCFullYear());Kr.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:wt(t=>{t.setUTCFullYear(Math.floor(t.getUTCFullYear()/e)*e),t.setUTCMonth(0,1),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCFullYear(t.getUTCFullYear()+n*e)});Kr.range;function cT(e,t,n,a,o,u){const s=[[ii,1,Nr],[ii,5,5*Nr],[ii,15,15*Nr],[ii,30,30*Nr],[u,1,$n],[u,5,5*$n],[u,15,15*$n],[u,30,30*$n],[o,1,Rr],[o,3,3*Rr],[o,6,6*Rr],[o,12,12*Rr],[a,1,Yr],[a,2,2*Yr],[n,1,Uv],[t,1,g2],[t,3,3*g2],[e,1,km]];function f(h,m,g){const y=m<h;y&&([h,m]=[m,h]);const b=g&&typeof g.range=="function"?g:d(h,m,g),A=b?b.range(h,+m+1):[];return y?A.reverse():A}function d(h,m,g){const y=Math.abs(m-h)/g,b=Tv(([,,w])=>w).right(s,y);if(b===s.length)return e.every(Sg(h/km,m/km,g));if(b===0)return qs.every(Math.max(Sg(h,m,g),1));const[A,S]=s[y/s[b-1][2]<s[b][2]/y?b-1:b];return A.every(S)}return[f,d]}const[j5,C5]=cT(Kr,Gv,Cf,uT,Hv,Iv),[M5,k5]=cT(Gr,Yv,jf,bu,qv,Bv);function Dm(e){if(0<=e.y&&e.y<100){var t=new Date(-1,e.m,e.d,e.H,e.M,e.S,e.L);return t.setFullYear(e.y),t}return new Date(e.y,e.m,e.d,e.H,e.M,e.S,e.L)}function _m(e){if(0<=e.y&&e.y<100){var t=new Date(Date.UTC(-1,e.m,e.d,e.H,e.M,e.S,e.L));return t.setUTCFullYear(e.y),t}return new Date(Date.UTC(e.y,e.m,e.d,e.H,e.M,e.S,e.L))}function Gl(e,t,n){return{y:e,m:t,d:n,H:0,M:0,S:0,L:0}}function D5(e){var t=e.dateTime,n=e.date,a=e.time,o=e.periods,u=e.days,s=e.shortDays,f=e.months,d=e.shortMonths,h=Kl(o),m=Xl(o),g=Kl(u),y=Xl(u),b=Kl(s),A=Xl(s),S=Kl(f),w=Xl(f),j=Kl(d),M=Xl(d),k={a:X,A:oe,b:fe,B:Se,c:null,d:S2,e:S2,f:e7,g:s7,G:d7,H:F5,I:W5,j:J5,L:sT,m:t7,M:n7,p:Re,q:Oe,Q:O2,s:T2,S:r7,u:a7,U:i7,V:o7,w:l7,W:u7,x:null,X:null,y:c7,Y:f7,Z:h7,"%":E2},P={a:je,A:qe,b:Be,B:qt,c:null,d:A2,e:A2,f:v7,g:j7,G:M7,H:p7,I:m7,j:g7,L:dT,m:y7,M:b7,p:_t,q:cn,Q:O2,s:T2,S:x7,u:w7,U:S7,V:A7,w:E7,W:O7,x:null,X:null,y:T7,Y:C7,Z:k7,"%":E2},_={a:le,A:te,b:ae,B:ue,c:ge,d:x2,e:x2,f:X5,g:b2,G:y2,H:w2,I:w2,j:H5,L:K5,m:q5,M:Y5,p:W,q:I5,Q:Z5,s:Q5,S:G5,u:R5,U:L5,V:$5,w:N5,W:U5,x:ye,X:$,y:b2,Y:y2,Z:B5,"%":V5};k.x=L(n,k),k.X=L(a,k),k.c=L(t,k),P.x=L(n,P),P.X=L(a,P),P.c=L(t,P);function L(J,Te){return function(q){var N=[],K=-1,ne=0,V=J.length,ie,re,me;for(q instanceof Date||(q=new Date(+q));++K<V;)J.charCodeAt(K)===37&&(N.push(J.slice(ne,K)),(re=v2[ie=J.charAt(++K)])!=null?ie=J.charAt(++K):re=ie==="e"?" ":"0",(me=Te[ie])&&(ie=me(q,re)),N.push(ie),ne=K+1);return N.push(J.slice(ne,K)),N.join("")}}function Y(J,Te){return function(q){var N=Gl(1900,void 0,1),K=Q(N,J,q+="",0),ne,V;if(K!=q.length)return null;if("Q"in N)return new Date(N.Q);if("s"in N)return new Date(N.s*1e3+("L"in N?N.L:0));if(Te&&!("Z"in N)&&(N.Z=0),"p"in N&&(N.H=N.H%12+N.p*12),N.m===void 0&&(N.m="q"in N?N.q:0),"V"in N){if(N.V<1||N.V>53)return null;"w"in N||(N.w=1),"Z"in N?(ne=_m(Gl(N.y,0,1)),V=ne.getUTCDay(),ne=V>4||V===0?Ys.ceil(ne):Ys(ne),ne=Tf.offset(ne,(N.V-1)*7),N.y=ne.getUTCFullYear(),N.m=ne.getUTCMonth(),N.d=ne.getUTCDate()+(N.w+6)%7):(ne=Dm(Gl(N.y,0,1)),V=ne.getDay(),ne=V>4||V===0?Hs.ceil(ne):Hs(ne),ne=bu.offset(ne,(N.V-1)*7),N.y=ne.getFullYear(),N.m=ne.getMonth(),N.d=ne.getDate()+(N.w+6)%7)}else("W"in N||"U"in N)&&("w"in N||(N.w="u"in N?N.u%7:"W"in N?1:0),V="Z"in N?_m(Gl(N.y,0,1)).getUTCDay():Dm(Gl(N.y,0,1)).getDay(),N.m=0,N.d="W"in N?(N.w+6)%7+N.W*7-(V+5)%7:N.w+N.U*7-(V+6)%7);return"Z"in N?(N.H+=N.Z/100|0,N.M+=N.Z%100,_m(N)):Dm(N)}}function Q(J,Te,q,N){for(var K=0,ne=Te.length,V=q.length,ie,re;K<ne;){if(N>=V)return-1;if(ie=Te.charCodeAt(K++),ie===37){if(ie=Te.charAt(K++),re=_[ie in v2?Te.charAt(K++):ie],!re||(N=re(J,q,N))<0)return-1}else if(ie!=q.charCodeAt(N++))return-1}return N}function W(J,Te,q){var N=h.exec(Te.slice(q));return N?(J.p=m.get(N[0].toLowerCase()),q+N[0].length):-1}function le(J,Te,q){var N=b.exec(Te.slice(q));return N?(J.w=A.get(N[0].toLowerCase()),q+N[0].length):-1}function te(J,Te,q){var N=g.exec(Te.slice(q));return N?(J.w=y.get(N[0].toLowerCase()),q+N[0].length):-1}function ae(J,Te,q){var N=j.exec(Te.slice(q));return N?(J.m=M.get(N[0].toLowerCase()),q+N[0].length):-1}function ue(J,Te,q){var N=S.exec(Te.slice(q));return N?(J.m=w.get(N[0].toLowerCase()),q+N[0].length):-1}function ge(J,Te,q){return Q(J,t,Te,q)}function ye(J,Te,q){return Q(J,n,Te,q)}function $(J,Te,q){return Q(J,a,Te,q)}function X(J){return s[J.getDay()]}function oe(J){return u[J.getDay()]}function fe(J){return d[J.getMonth()]}function Se(J){return f[J.getMonth()]}function Re(J){return o[+(J.getHours()>=12)]}function Oe(J){return 1+~~(J.getMonth()/3)}function je(J){return s[J.getUTCDay()]}function qe(J){return u[J.getUTCDay()]}function Be(J){return d[J.getUTCMonth()]}function qt(J){return f[J.getUTCMonth()]}function _t(J){return o[+(J.getUTCHours()>=12)]}function cn(J){return 1+~~(J.getUTCMonth()/3)}return{format:function(J){var Te=L(J+="",k);return Te.toString=function(){return J},Te},parse:function(J){var Te=Y(J+="",!1);return Te.toString=function(){return J},Te},utcFormat:function(J){var Te=L(J+="",P);return Te.toString=function(){return J},Te},utcParse:function(J){var Te=Y(J+="",!0);return Te.toString=function(){return J},Te}}}var v2={"-":"",_:" ",0:"0"},Dt=/^\s*\d+/,_5=/^%/,z5=/[\\^$*+?|[\]().{}]/g;function Ue(e,t,n){var a=e<0?"-":"",o=(a?-e:e)+"",u=o.length;return a+(u<n?new Array(n-u+1).join(t)+o:o)}function P5(e){return e.replace(z5,"\\$&")}function Kl(e){return new RegExp("^(?:"+e.map(P5).join("|")+")","i")}function Xl(e){return new Map(e.map((t,n)=>[t.toLowerCase(),n]))}function N5(e,t,n){var a=Dt.exec(t.slice(n,n+1));return a?(e.w=+a[0],n+a[0].length):-1}function R5(e,t,n){var a=Dt.exec(t.slice(n,n+1));return a?(e.u=+a[0],n+a[0].length):-1}function L5(e,t,n){var a=Dt.exec(t.slice(n,n+2));return a?(e.U=+a[0],n+a[0].length):-1}function $5(e,t,n){var a=Dt.exec(t.slice(n,n+2));return a?(e.V=+a[0],n+a[0].length):-1}function U5(e,t,n){var a=Dt.exec(t.slice(n,n+2));return a?(e.W=+a[0],n+a[0].length):-1}function y2(e,t,n){var a=Dt.exec(t.slice(n,n+4));return a?(e.y=+a[0],n+a[0].length):-1}function b2(e,t,n){var a=Dt.exec(t.slice(n,n+2));return a?(e.y=+a[0]+(+a[0]>68?1900:2e3),n+a[0].length):-1}function B5(e,t,n){var a=/^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n,n+6));return a?(e.Z=a[1]?0:-(a[2]+(a[3]||"00")),n+a[0].length):-1}function I5(e,t,n){var a=Dt.exec(t.slice(n,n+1));return a?(e.q=a[0]*3-3,n+a[0].length):-1}function q5(e,t,n){var a=Dt.exec(t.slice(n,n+2));return a?(e.m=a[0]-1,n+a[0].length):-1}function x2(e,t,n){var a=Dt.exec(t.slice(n,n+2));return a?(e.d=+a[0],n+a[0].length):-1}function H5(e,t,n){var a=Dt.exec(t.slice(n,n+3));return a?(e.m=0,e.d=+a[0],n+a[0].length):-1}function w2(e,t,n){var a=Dt.exec(t.slice(n,n+2));return a?(e.H=+a[0],n+a[0].length):-1}function Y5(e,t,n){var a=Dt.exec(t.slice(n,n+2));return a?(e.M=+a[0],n+a[0].length):-1}function G5(e,t,n){var a=Dt.exec(t.slice(n,n+2));return a?(e.S=+a[0],n+a[0].length):-1}function K5(e,t,n){var a=Dt.exec(t.slice(n,n+3));return a?(e.L=+a[0],n+a[0].length):-1}function X5(e,t,n){var a=Dt.exec(t.slice(n,n+6));return a?(e.L=Math.floor(a[0]/1e3),n+a[0].length):-1}function V5(e,t,n){var a=_5.exec(t.slice(n,n+1));return a?n+a[0].length:-1}function Z5(e,t,n){var a=Dt.exec(t.slice(n));return a?(e.Q=+a[0],n+a[0].length):-1}function Q5(e,t,n){var a=Dt.exec(t.slice(n));return a?(e.s=+a[0],n+a[0].length):-1}function S2(e,t){return Ue(e.getDate(),t,2)}function F5(e,t){return Ue(e.getHours(),t,2)}function W5(e,t){return Ue(e.getHours()%12||12,t,2)}function J5(e,t){return Ue(1+bu.count(Gr(e),e),t,3)}function sT(e,t){return Ue(e.getMilliseconds(),t,3)}function e7(e,t){return sT(e,t)+"000"}function t7(e,t){return Ue(e.getMonth()+1,t,2)}function n7(e,t){return Ue(e.getMinutes(),t,2)}function r7(e,t){return Ue(e.getSeconds(),t,2)}function a7(e){var t=e.getDay();return t===0?7:t}function i7(e,t){return Ue(jf.count(Gr(e)-1,e),t,2)}function fT(e){var t=e.getDay();return t>=4||t===0?Ao(e):Ao.ceil(e)}function o7(e,t){return e=fT(e),Ue(Ao.count(Gr(e),e)+(Gr(e).getDay()===4),t,2)}function l7(e){return e.getDay()}function u7(e,t){return Ue(Hs.count(Gr(e)-1,e),t,2)}function c7(e,t){return Ue(e.getFullYear()%100,t,2)}function s7(e,t){return e=fT(e),Ue(e.getFullYear()%100,t,2)}function f7(e,t){return Ue(e.getFullYear()%1e4,t,4)}function d7(e,t){var n=e.getDay();return e=n>=4||n===0?Ao(e):Ao.ceil(e),Ue(e.getFullYear()%1e4,t,4)}function h7(e){var t=e.getTimezoneOffset();return(t>0?"-":(t*=-1,"+"))+Ue(t/60|0,"0",2)+Ue(t%60,"0",2)}function A2(e,t){return Ue(e.getUTCDate(),t,2)}function p7(e,t){return Ue(e.getUTCHours(),t,2)}function m7(e,t){return Ue(e.getUTCHours()%12||12,t,2)}function g7(e,t){return Ue(1+Tf.count(Kr(e),e),t,3)}function dT(e,t){return Ue(e.getUTCMilliseconds(),t,3)}function v7(e,t){return dT(e,t)+"000"}function y7(e,t){return Ue(e.getUTCMonth()+1,t,2)}function b7(e,t){return Ue(e.getUTCMinutes(),t,2)}function x7(e,t){return Ue(e.getUTCSeconds(),t,2)}function w7(e){var t=e.getUTCDay();return t===0?7:t}function S7(e,t){return Ue(Cf.count(Kr(e)-1,e),t,2)}function hT(e){var t=e.getUTCDay();return t>=4||t===0?Eo(e):Eo.ceil(e)}function A7(e,t){return e=hT(e),Ue(Eo.count(Kr(e),e)+(Kr(e).getUTCDay()===4),t,2)}function E7(e){return e.getUTCDay()}function O7(e,t){return Ue(Ys.count(Kr(e)-1,e),t,2)}function T7(e,t){return Ue(e.getUTCFullYear()%100,t,2)}function j7(e,t){return e=hT(e),Ue(e.getUTCFullYear()%100,t,2)}function C7(e,t){return Ue(e.getUTCFullYear()%1e4,t,4)}function M7(e,t){var n=e.getUTCDay();return e=n>=4||n===0?Eo(e):Eo.ceil(e),Ue(e.getUTCFullYear()%1e4,t,4)}function k7(){return"+0000"}function E2(){return"%"}function O2(e){return+e}function T2(e){return Math.floor(+e/1e3)}var so,pT,mT;D7({dateTime:"%x, %X",date:"%-m/%-d/%Y",time:"%-I:%M:%S %p",periods:["AM","PM"],days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],shortDays:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],months:["January","February","March","April","May","June","July","August","September","October","November","December"],shortMonths:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]});function D7(e){return so=D5(e),pT=so.format,so.parse,mT=so.utcFormat,so.utcParse,so}function _7(e){return new Date(e)}function z7(e){return e instanceof Date?+e:+new Date(+e)}function Kv(e,t,n,a,o,u,s,f,d,h){var m=_v(),g=m.invert,y=m.domain,b=h(".%L"),A=h(":%S"),S=h("%I:%M"),w=h("%I %p"),j=h("%a %d"),M=h("%b %d"),k=h("%B"),P=h("%Y");function _(L){return(d(L)<L?b:f(L)<L?A:s(L)<L?S:u(L)<L?w:a(L)<L?o(L)<L?j:M:n(L)<L?k:P)(L)}return m.invert=function(L){return new Date(g(L))},m.domain=function(L){return arguments.length?y(Array.from(L,z7)):y().map(_7)},m.ticks=function(L){var Y=y();return e(Y[0],Y[Y.length-1],L??10)},m.tickFormat=function(L,Y){return Y==null?_:h(Y)},m.nice=function(L){var Y=y();return(!L||typeof L.range!="function")&&(L=t(Y[0],Y[Y.length-1],L??10)),L?y(tT(Y,L)):m},m.copy=function(){return yu(m,Kv(e,t,n,a,o,u,s,f,d,h))},m}function P7(){return Hn.apply(Kv(M5,k5,Gr,Yv,jf,bu,qv,Bv,ii,pT).domain([new Date(2e3,0,1),new Date(2e3,0,2)]),arguments)}function N7(){return Hn.apply(Kv(j5,C5,Kr,Gv,Cf,Tf,Hv,Iv,ii,mT).domain([Date.UTC(2e3,0,1),Date.UTC(2e3,0,2)]),arguments)}function Mf(){var e=0,t=1,n,a,o,u,s=Qt,f=!1,d;function h(g){return g==null||isNaN(g=+g)?d:s(o===0?.5:(g=(u(g)-n)*o,f?Math.max(0,Math.min(1,g)):g))}h.domain=function(g){return arguments.length?([e,t]=g,n=u(e=+e),a=u(t=+t),o=n===a?0:1/(a-n),h):[e,t]},h.clamp=function(g){return arguments.length?(f=!!g,h):f},h.interpolator=function(g){return arguments.length?(s=g,h):s};function m(g){return function(y){var b,A;return arguments.length?([b,A]=y,s=g(b,A),h):[s(0),s(1)]}}return h.range=m(Do),h.rangeRound=m(Dv),h.unknown=function(g){return arguments.length?(d=g,h):d},function(g){return u=g,n=g(e),a=g(t),o=n===a?0:1/(a-n),h}}function Na(e,t){return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown())}function gT(){var e=Pa(Mf()(Qt));return e.copy=function(){return Na(e,gT())},Zr.apply(e,arguments)}function vT(){var e=Nv(Mf()).domain([1,10]);return e.copy=function(){return Na(e,vT()).base(e.base())},Zr.apply(e,arguments)}function yT(){var e=Rv(Mf());return e.copy=function(){return Na(e,yT()).constant(e.constant())},Zr.apply(e,arguments)}function Xv(){var e=Lv(Mf());return e.copy=function(){return Na(e,Xv()).exponent(e.exponent())},Zr.apply(e,arguments)}function R7(){return Xv.apply(null,arguments).exponent(.5)}function bT(){var e=[],t=Qt;function n(a){if(a!=null&&!isNaN(a=+a))return t((gu(e,a,1)-1)/(e.length-1))}return n.domain=function(a){if(!arguments.length)return e.slice();e=[];for(let o of a)o!=null&&!isNaN(o=+o)&&e.push(o);return e.sort(Ma),n},n.interpolator=function(a){return arguments.length?(t=a,n):t},n.range=function(){return e.map((a,o)=>t(o/(e.length-1)))},n.quantiles=function(a){return Array.from({length:a+1},(o,u)=>wR(e,u/a))},n.copy=function(){return bT(t).domain(e)},Zr.apply(n,arguments)}function kf(){var e=0,t=.5,n=1,a=1,o,u,s,f,d,h=Qt,m,g=!1,y;function b(S){return isNaN(S=+S)?y:(S=.5+((S=+m(S))-u)*(a*S<a*u?f:d),h(g?Math.max(0,Math.min(1,S)):S))}b.domain=function(S){return arguments.length?([e,t,n]=S,o=m(e=+e),u=m(t=+t),s=m(n=+n),f=o===u?0:.5/(u-o),d=u===s?0:.5/(s-u),a=u<o?-1:1,b):[e,t,n]},b.clamp=function(S){return arguments.length?(g=!!S,b):g},b.interpolator=function(S){return arguments.length?(h=S,b):h};function A(S){return function(w){var j,M,k;return arguments.length?([j,M,k]=w,h=VR(S,[j,M,k]),b):[h(0),h(.5),h(1)]}}return b.range=A(Do),b.rangeRound=A(Dv),b.unknown=function(S){return arguments.length?(y=S,b):y},function(S){return m=S,o=S(e),u=S(t),s=S(n),f=o===u?0:.5/(u-o),d=u===s?0:.5/(s-u),a=u<o?-1:1,b}}function xT(){var e=Pa(kf()(Qt));return e.copy=function(){return Na(e,xT())},Zr.apply(e,arguments)}function wT(){var e=Nv(kf()).domain([.1,1,10]);return e.copy=function(){return Na(e,wT()).base(e.base())},Zr.apply(e,arguments)}function ST(){var e=Rv(kf());return e.copy=function(){return Na(e,ST()).constant(e.constant())},Zr.apply(e,arguments)}function Vv(){var e=Lv(kf());return e.copy=function(){return Na(e,Vv()).exponent(e.exponent())},Zr.apply(e,arguments)}function L7(){return Vv.apply(null,arguments).exponent(.5)}const Ql=Object.freeze(Object.defineProperty({__proto__:null,scaleBand:Cv,scaleDiverging:xT,scaleDivergingLog:wT,scaleDivergingPow:Vv,scaleDivergingSqrt:L7,scaleDivergingSymlog:ST,scaleIdentity:eT,scaleImplicit:Ag,scaleLinear:JO,scaleLog:nT,scaleOrdinal:jv,scalePoint:ER,scalePow:$v,scaleQuantile:iT,scaleQuantize:oT,scaleRadial:aT,scaleSequential:gT,scaleSequentialLog:vT,scaleSequentialPow:Xv,scaleSequentialQuantile:bT,scaleSequentialSqrt:R7,scaleSequentialSymlog:yT,scaleSqrt:v5,scaleSymlog:rT,scaleThreshold:lT,scaleTime:P7,scaleUtc:N7,tickFormat:WO},Symbol.toStringTag,{value:"Module"}));var Ra=e=>e.chartData,$7=G([Ra],e=>{var t=e.chartData!=null?e.chartData.length-1:0;return{chartData:e.chartData,computedData:e.computedData,dataEndIndex:t,dataStartIndex:0}}),Zv=(e,t,n,a)=>a?$7(e):Ra(e);function hi(e){if(Array.isArray(e)&&e.length===2){var[t,n]=e;if(un(t)&&un(n))return!0}return!1}function j2(e,t,n){return n?e:[Math.min(e[0],t[0]),Math.max(e[1],t[1])]}function AT(e,t){if(t&&typeof e!="function"&&Array.isArray(e)&&e.length===2){var[n,a]=e,o,u;if(un(n))o=n;else if(typeof n=="function")return;if(un(a))u=a;else if(typeof a=="function")return;var s=[o,u];if(hi(s))return s}}function U7(e,t,n){if(!(!n&&t==null)){if(typeof e=="function"&&t!=null)try{var a=e(t,n);if(hi(a))return j2(a,t,n)}catch{}if(Array.isArray(e)&&e.length===2){var[o,u]=e,s,f;if(o==="auto")t!=null&&(s=Math.min(...t));else if(we(o))s=o;else if(typeof o=="function")try{t!=null&&(s=o(t?.[0]))}catch{}else if(typeof o=="string"&&dS.test(o)){var d=dS.exec(o);if(d==null||t==null)s=void 0;else{var h=+d[1];s=t[0]-h}}else s=t?.[0];if(u==="auto")t!=null&&(f=Math.max(...t));else if(we(u))f=u;else if(typeof u=="function")try{t!=null&&(f=u(t?.[1]))}catch{}else if(typeof u=="string"&&hS.test(u)){var m=hS.exec(u);if(m==null||t==null)f=void 0;else{var g=+m[1];f=t[1]+g}}else f=t?.[1];var y=[s,f];if(hi(y))return t==null?y:j2(y,t,n)}}}var _o=1e9,B7={precision:20,rounding:4,toExpNeg:-7,toExpPos:21,LN10:"2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"},Fv,it=!0,In="[DecimalError] ",si=In+"Invalid argument: ",Qv=In+"Exponent out of range: ",zo=Math.floor,ri=Math.pow,I7=/^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,wn,Mt=1e7,tt=7,ET=9007199254740991,Gs=zo(ET/tt),ce={};ce.absoluteValue=ce.abs=function(){var e=new this.constructor(this);return e.s&&(e.s=1),e};ce.comparedTo=ce.cmp=function(e){var t,n,a,o,u=this;if(e=new u.constructor(e),u.s!==e.s)return u.s||-e.s;if(u.e!==e.e)return u.e>e.e^u.s<0?1:-1;for(a=u.d.length,o=e.d.length,t=0,n=a<o?a:o;t<n;++t)if(u.d[t]!==e.d[t])return u.d[t]>e.d[t]^u.s<0?1:-1;return a===o?0:a>o^u.s<0?1:-1};ce.decimalPlaces=ce.dp=function(){var e=this,t=e.d.length-1,n=(t-e.e)*tt;if(t=e.d[t],t)for(;t%10==0;t/=10)n--;return n<0?0:n};ce.dividedBy=ce.div=function(e){return Ur(this,new this.constructor(e))};ce.dividedToIntegerBy=ce.idiv=function(e){var t=this,n=t.constructor;return We(Ur(t,new n(e),0,1),n.precision)};ce.equals=ce.eq=function(e){return!this.cmp(e)};ce.exponent=function(){return vt(this)};ce.greaterThan=ce.gt=function(e){return this.cmp(e)>0};ce.greaterThanOrEqualTo=ce.gte=function(e){return this.cmp(e)>=0};ce.isInteger=ce.isint=function(){return this.e>this.d.length-2};ce.isNegative=ce.isneg=function(){return this.s<0};ce.isPositive=ce.ispos=function(){return this.s>0};ce.isZero=function(){return this.s===0};ce.lessThan=ce.lt=function(e){return this.cmp(e)<0};ce.lessThanOrEqualTo=ce.lte=function(e){return this.cmp(e)<1};ce.logarithm=ce.log=function(e){var t,n=this,a=n.constructor,o=a.precision,u=o+5;if(e===void 0)e=new a(10);else if(e=new a(e),e.s<1||e.eq(wn))throw Error(In+"NaN");if(n.s<1)throw Error(In+(n.s?"NaN":"-Infinity"));return n.eq(wn)?new a(0):(it=!1,t=Ur(uu(n,u),uu(e,u),u),it=!0,We(t,o))};ce.minus=ce.sub=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?jT(t,e):OT(t,(e.s=-e.s,e))};ce.modulo=ce.mod=function(e){var t,n=this,a=n.constructor,o=a.precision;if(e=new a(e),!e.s)throw Error(In+"NaN");return n.s?(it=!1,t=Ur(n,e,0,1).times(e),it=!0,n.minus(t)):We(new a(n),o)};ce.naturalExponential=ce.exp=function(){return TT(this)};ce.naturalLogarithm=ce.ln=function(){return uu(this)};ce.negated=ce.neg=function(){var e=new this.constructor(this);return e.s=-e.s||0,e};ce.plus=ce.add=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?OT(t,e):jT(t,(e.s=-e.s,e))};ce.precision=ce.sd=function(e){var t,n,a,o=this;if(e!==void 0&&e!==!!e&&e!==1&&e!==0)throw Error(si+e);if(t=vt(o)+1,a=o.d.length-1,n=a*tt+1,a=o.d[a],a){for(;a%10==0;a/=10)n--;for(a=o.d[0];a>=10;a/=10)n++}return e&&t>n?t:n};ce.squareRoot=ce.sqrt=function(){var e,t,n,a,o,u,s,f=this,d=f.constructor;if(f.s<1){if(!f.s)return new d(0);throw Error(In+"NaN")}for(e=vt(f),it=!1,o=Math.sqrt(+f),o==0||o==1/0?(t=sr(f.d),(t.length+e)%2==0&&(t+="0"),o=Math.sqrt(t),e=zo((e+1)/2)-(e<0||e%2),o==1/0?t="5e"+e:(t=o.toExponential(),t=t.slice(0,t.indexOf("e")+1)+e),a=new d(t)):a=new d(o.toString()),n=d.precision,o=s=n+3;;)if(u=a,a=u.plus(Ur(f,u,s+2)).times(.5),sr(u.d).slice(0,s)===(t=sr(a.d)).slice(0,s)){if(t=t.slice(s-3,s+1),o==s&&t=="4999"){if(We(u,n+1,0),u.times(u).eq(f)){a=u;break}}else if(t!="9999")break;s+=4}return it=!0,We(a,n)};ce.times=ce.mul=function(e){var t,n,a,o,u,s,f,d,h,m=this,g=m.constructor,y=m.d,b=(e=new g(e)).d;if(!m.s||!e.s)return new g(0);for(e.s*=m.s,n=m.e+e.e,d=y.length,h=b.length,d<h&&(u=y,y=b,b=u,s=d,d=h,h=s),u=[],s=d+h,a=s;a--;)u.push(0);for(a=h;--a>=0;){for(t=0,o=d+a;o>a;)f=u[o]+b[a]*y[o-a-1]+t,u[o--]=f%Mt|0,t=f/Mt|0;u[o]=(u[o]+t)%Mt|0}for(;!u[--s];)u.pop();return t?++n:u.shift(),e.d=u,e.e=n,it?We(e,g.precision):e};ce.toDecimalPlaces=ce.todp=function(e,t){var n=this,a=n.constructor;return n=new a(n),e===void 0?n:(pr(e,0,_o),t===void 0?t=a.rounding:pr(t,0,8),We(n,e+vt(n)+1,t))};ce.toExponential=function(e,t){var n,a=this,o=a.constructor;return e===void 0?n=pi(a,!0):(pr(e,0,_o),t===void 0?t=o.rounding:pr(t,0,8),a=We(new o(a),e+1,t),n=pi(a,!0,e+1)),n};ce.toFixed=function(e,t){var n,a,o=this,u=o.constructor;return e===void 0?pi(o):(pr(e,0,_o),t===void 0?t=u.rounding:pr(t,0,8),a=We(new u(o),e+vt(o)+1,t),n=pi(a.abs(),!1,e+vt(a)+1),o.isneg()&&!o.isZero()?"-"+n:n)};ce.toInteger=ce.toint=function(){var e=this,t=e.constructor;return We(new t(e),vt(e)+1,t.rounding)};ce.toNumber=function(){return+this};ce.toPower=ce.pow=function(e){var t,n,a,o,u,s,f=this,d=f.constructor,h=12,m=+(e=new d(e));if(!e.s)return new d(wn);if(f=new d(f),!f.s){if(e.s<1)throw Error(In+"Infinity");return f}if(f.eq(wn))return f;if(a=d.precision,e.eq(wn))return We(f,a);if(t=e.e,n=e.d.length-1,s=t>=n,u=f.s,s){if((n=m<0?-m:m)<=ET){for(o=new d(wn),t=Math.ceil(a/tt+4),it=!1;n%2&&(o=o.times(f),M2(o.d,t)),n=zo(n/2),n!==0;)f=f.times(f),M2(f.d,t);return it=!0,e.s<0?new d(wn).div(o):We(o,a)}}else if(u<0)throw Error(In+"NaN");return u=u<0&&e.d[Math.max(t,n)]&1?-1:1,f.s=1,it=!1,o=e.times(uu(f,a+h)),it=!0,o=TT(o),o.s=u,o};ce.toPrecision=function(e,t){var n,a,o=this,u=o.constructor;return e===void 0?(n=vt(o),a=pi(o,n<=u.toExpNeg||n>=u.toExpPos)):(pr(e,1,_o),t===void 0?t=u.rounding:pr(t,0,8),o=We(new u(o),e,t),n=vt(o),a=pi(o,e<=n||n<=u.toExpNeg,e)),a};ce.toSignificantDigits=ce.tosd=function(e,t){var n=this,a=n.constructor;return e===void 0?(e=a.precision,t=a.rounding):(pr(e,1,_o),t===void 0?t=a.rounding:pr(t,0,8)),We(new a(n),e,t)};ce.toString=ce.valueOf=ce.val=ce.toJSON=ce[Symbol.for("nodejs.util.inspect.custom")]=function(){var e=this,t=vt(e),n=e.constructor;return pi(e,t<=n.toExpNeg||t>=n.toExpPos)};function OT(e,t){var n,a,o,u,s,f,d,h,m=e.constructor,g=m.precision;if(!e.s||!t.s)return t.s||(t=new m(e)),it?We(t,g):t;if(d=e.d,h=t.d,s=e.e,o=t.e,d=d.slice(),u=s-o,u){for(u<0?(a=d,u=-u,f=h.length):(a=h,o=s,f=d.length),s=Math.ceil(g/tt),f=s>f?s+1:f+1,u>f&&(u=f,a.length=1),a.reverse();u--;)a.push(0);a.reverse()}for(f=d.length,u=h.length,f-u<0&&(u=f,a=h,h=d,d=a),n=0;u;)n=(d[--u]=d[u]+h[u]+n)/Mt|0,d[u]%=Mt;for(n&&(d.unshift(n),++o),f=d.length;d[--f]==0;)d.pop();return t.d=d,t.e=o,it?We(t,g):t}function pr(e,t,n){if(e!==~~e||e<t||e>n)throw Error(si+e)}function sr(e){var t,n,a,o=e.length-1,u="",s=e[0];if(o>0){for(u+=s,t=1;t<o;t++)a=e[t]+"",n=tt-a.length,n&&(u+=Oa(n)),u+=a;s=e[t],a=s+"",n=tt-a.length,n&&(u+=Oa(n))}else if(s===0)return"0";for(;s%10===0;)s/=10;return u+s}var Ur=(function(){function e(a,o){var u,s=0,f=a.length;for(a=a.slice();f--;)u=a[f]*o+s,a[f]=u%Mt|0,s=u/Mt|0;return s&&a.unshift(s),a}function t(a,o,u,s){var f,d;if(u!=s)d=u>s?1:-1;else for(f=d=0;f<u;f++)if(a[f]!=o[f]){d=a[f]>o[f]?1:-1;break}return d}function n(a,o,u){for(var s=0;u--;)a[u]-=s,s=a[u]<o[u]?1:0,a[u]=s*Mt+a[u]-o[u];for(;!a[0]&&a.length>1;)a.shift()}return function(a,o,u,s){var f,d,h,m,g,y,b,A,S,w,j,M,k,P,_,L,Y,Q,W=a.constructor,le=a.s==o.s?1:-1,te=a.d,ae=o.d;if(!a.s)return new W(a);if(!o.s)throw Error(In+"Division by zero");for(d=a.e-o.e,Y=ae.length,_=te.length,b=new W(le),A=b.d=[],h=0;ae[h]==(te[h]||0);)++h;if(ae[h]>(te[h]||0)&&--d,u==null?M=u=W.precision:s?M=u+(vt(a)-vt(o))+1:M=u,M<0)return new W(0);if(M=M/tt+2|0,h=0,Y==1)for(m=0,ae=ae[0],M++;(h<_||m)&&M--;h++)k=m*Mt+(te[h]||0),A[h]=k/ae|0,m=k%ae|0;else{for(m=Mt/(ae[0]+1)|0,m>1&&(ae=e(ae,m),te=e(te,m),Y=ae.length,_=te.length),P=Y,S=te.slice(0,Y),w=S.length;w<Y;)S[w++]=0;Q=ae.slice(),Q.unshift(0),L=ae[0],ae[1]>=Mt/2&&++L;do m=0,f=t(ae,S,Y,w),f<0?(j=S[0],Y!=w&&(j=j*Mt+(S[1]||0)),m=j/L|0,m>1?(m>=Mt&&(m=Mt-1),g=e(ae,m),y=g.length,w=S.length,f=t(g,S,y,w),f==1&&(m--,n(g,Y<y?Q:ae,y))):(m==0&&(f=m=1),g=ae.slice()),y=g.length,y<w&&g.unshift(0),n(S,g,w),f==-1&&(w=S.length,f=t(ae,S,Y,w),f<1&&(m++,n(S,Y<w?Q:ae,w))),w=S.length):f===0&&(m++,S=[0]),A[h++]=m,f&&S[0]?S[w++]=te[P]||0:(S=[te[P]],w=1);while((P++<_||S[0]!==void 0)&&M--)}return A[0]||A.shift(),b.e=d,We(b,s?u+vt(b)+1:u)}})();function TT(e,t){var n,a,o,u,s,f,d=0,h=0,m=e.constructor,g=m.precision;if(vt(e)>16)throw Error(Qv+vt(e));if(!e.s)return new m(wn);for(it=!1,f=g,s=new m(.03125);e.abs().gte(.1);)e=e.times(s),h+=5;for(a=Math.log(ri(2,h))/Math.LN10*2+5|0,f+=a,n=o=u=new m(wn),m.precision=f;;){if(o=We(o.times(e),f),n=n.times(++d),s=u.plus(Ur(o,n,f)),sr(s.d).slice(0,f)===sr(u.d).slice(0,f)){for(;h--;)u=We(u.times(u),f);return m.precision=g,t==null?(it=!0,We(u,g)):u}u=s}}function vt(e){for(var t=e.e*tt,n=e.d[0];n>=10;n/=10)t++;return t}function zm(e,t,n){if(t>e.LN10.sd())throw it=!0,n&&(e.precision=n),Error(In+"LN10 precision limit exceeded");return We(new e(e.LN10),t)}function Oa(e){for(var t="";e--;)t+="0";return t}function uu(e,t){var n,a,o,u,s,f,d,h,m,g=1,y=10,b=e,A=b.d,S=b.constructor,w=S.precision;if(b.s<1)throw Error(In+(b.s?"NaN":"-Infinity"));if(b.eq(wn))return new S(0);if(t==null?(it=!1,h=w):h=t,b.eq(10))return t==null&&(it=!0),zm(S,h);if(h+=y,S.precision=h,n=sr(A),a=n.charAt(0),u=vt(b),Math.abs(u)<15e14){for(;a<7&&a!=1||a==1&&n.charAt(1)>3;)b=b.times(e),n=sr(b.d),a=n.charAt(0),g++;u=vt(b),a>1?(b=new S("0."+n),u++):b=new S(a+"."+n.slice(1))}else return d=zm(S,h+2,w).times(u+""),b=uu(new S(a+"."+n.slice(1)),h-y).plus(d),S.precision=w,t==null?(it=!0,We(b,w)):b;for(f=s=b=Ur(b.minus(wn),b.plus(wn),h),m=We(b.times(b),h),o=3;;){if(s=We(s.times(m),h),d=f.plus(Ur(s,new S(o),h)),sr(d.d).slice(0,h)===sr(f.d).slice(0,h))return f=f.times(2),u!==0&&(f=f.plus(zm(S,h+2,w).times(u+""))),f=Ur(f,new S(g),h),S.precision=w,t==null?(it=!0,We(f,w)):f;f=d,o+=2}}function C2(e,t){var n,a,o;for((n=t.indexOf("."))>-1&&(t=t.replace(".","")),(a=t.search(/e/i))>0?(n<0&&(n=a),n+=+t.slice(a+1),t=t.substring(0,a)):n<0&&(n=t.length),a=0;t.charCodeAt(a)===48;)++a;for(o=t.length;t.charCodeAt(o-1)===48;)--o;if(t=t.slice(a,o),t){if(o-=a,n=n-a-1,e.e=zo(n/tt),e.d=[],a=(n+1)%tt,n<0&&(a+=tt),a<o){for(a&&e.d.push(+t.slice(0,a)),o-=tt;a<o;)e.d.push(+t.slice(a,a+=tt));t=t.slice(a),a=tt-t.length}else a-=o;for(;a--;)t+="0";if(e.d.push(+t),it&&(e.e>Gs||e.e<-Gs))throw Error(Qv+n)}else e.s=0,e.e=0,e.d=[0];return e}function We(e,t,n){var a,o,u,s,f,d,h,m,g=e.d;for(s=1,u=g[0];u>=10;u/=10)s++;if(a=t-s,a<0)a+=tt,o=t,h=g[m=0];else{if(m=Math.ceil((a+1)/tt),u=g.length,m>=u)return e;for(h=u=g[m],s=1;u>=10;u/=10)s++;a%=tt,o=a-tt+s}if(n!==void 0&&(u=ri(10,s-o-1),f=h/u%10|0,d=t<0||g[m+1]!==void 0||h%u,d=n<4?(f||d)&&(n==0||n==(e.s<0?3:2)):f>5||f==5&&(n==4||d||n==6&&(a>0?o>0?h/ri(10,s-o):0:g[m-1])%10&1||n==(e.s<0?8:7))),t<1||!g[0])return d?(u=vt(e),g.length=1,t=t-u-1,g[0]=ri(10,(tt-t%tt)%tt),e.e=zo(-t/tt)||0):(g.length=1,g[0]=e.e=e.s=0),e;if(a==0?(g.length=m,u=1,m--):(g.length=m+1,u=ri(10,tt-a),g[m]=o>0?(h/ri(10,s-o)%ri(10,o)|0)*u:0),d)for(;;)if(m==0){(g[0]+=u)==Mt&&(g[0]=1,++e.e);break}else{if(g[m]+=u,g[m]!=Mt)break;g[m--]=0,u=1}for(a=g.length;g[--a]===0;)g.pop();if(it&&(e.e>Gs||e.e<-Gs))throw Error(Qv+vt(e));return e}function jT(e,t){var n,a,o,u,s,f,d,h,m,g,y=e.constructor,b=y.precision;if(!e.s||!t.s)return t.s?t.s=-t.s:t=new y(e),it?We(t,b):t;if(d=e.d,g=t.d,a=t.e,h=e.e,d=d.slice(),s=h-a,s){for(m=s<0,m?(n=d,s=-s,f=g.length):(n=g,a=h,f=d.length),o=Math.max(Math.ceil(b/tt),f)+2,s>o&&(s=o,n.length=1),n.reverse(),o=s;o--;)n.push(0);n.reverse()}else{for(o=d.length,f=g.length,m=o<f,m&&(f=o),o=0;o<f;o++)if(d[o]!=g[o]){m=d[o]<g[o];break}s=0}for(m&&(n=d,d=g,g=n,t.s=-t.s),f=d.length,o=g.length-f;o>0;--o)d[f++]=0;for(o=g.length;o>s;){if(d[--o]<g[o]){for(u=o;u&&d[--u]===0;)d[u]=Mt-1;--d[u],d[o]+=Mt}d[o]-=g[o]}for(;d[--f]===0;)d.pop();for(;d[0]===0;d.shift())--a;return d[0]?(t.d=d,t.e=a,it?We(t,b):t):new y(0)}function pi(e,t,n){var a,o=vt(e),u=sr(e.d),s=u.length;return t?(n&&(a=n-s)>0?u=u.charAt(0)+"."+u.slice(1)+Oa(a):s>1&&(u=u.charAt(0)+"."+u.slice(1)),u=u+(o<0?"e":"e+")+o):o<0?(u="0."+Oa(-o-1)+u,n&&(a=n-s)>0&&(u+=Oa(a))):o>=s?(u+=Oa(o+1-s),n&&(a=n-o-1)>0&&(u=u+"."+Oa(a))):((a=o+1)<s&&(u=u.slice(0,a)+"."+u.slice(a)),n&&(a=n-s)>0&&(o+1===s&&(u+="."),u+=Oa(a))),e.s<0?"-"+u:u}function M2(e,t){if(e.length>t)return e.length=t,!0}function CT(e){var t,n,a;function o(u){var s=this;if(!(s instanceof o))return new o(u);if(s.constructor=o,u instanceof o){s.s=u.s,s.e=u.e,s.d=(u=u.d)?u.slice():u;return}if(typeof u=="number"){if(u*0!==0)throw Error(si+u);if(u>0)s.s=1;else if(u<0)u=-u,s.s=-1;else{s.s=0,s.e=0,s.d=[0];return}if(u===~~u&&u<1e7){s.e=0,s.d=[u];return}return C2(s,u.toString())}else if(typeof u!="string")throw Error(si+u);if(u.charCodeAt(0)===45?(u=u.slice(1),s.s=-1):s.s=1,I7.test(u))C2(s,u);else throw Error(si+u)}if(o.prototype=ce,o.ROUND_UP=0,o.ROUND_DOWN=1,o.ROUND_CEIL=2,o.ROUND_FLOOR=3,o.ROUND_HALF_UP=4,o.ROUND_HALF_DOWN=5,o.ROUND_HALF_EVEN=6,o.ROUND_HALF_CEIL=7,o.ROUND_HALF_FLOOR=8,o.clone=CT,o.config=o.set=q7,e===void 0&&(e={}),e)for(a=["precision","rounding","toExpNeg","toExpPos","LN10"],t=0;t<a.length;)e.hasOwnProperty(n=a[t++])||(e[n]=this[n]);return o.config(e),o}function q7(e){if(!e||typeof e!="object")throw Error(In+"Object expected");var t,n,a,o=["precision",1,_o,"rounding",0,8,"toExpNeg",-1/0,0,"toExpPos",0,1/0];for(t=0;t<o.length;t+=3)if((a=e[n=o[t]])!==void 0)if(zo(a)===a&&a>=o[t+1]&&a<=o[t+2])this[n]=a;else throw Error(si+n+": "+a);if((a=e[n="LN10"])!==void 0)if(a==Math.LN10)this[n]=new this(a);else throw Error(si+n+": "+a);return this}var Fv=CT(B7);wn=new Fv(1);const Xe=Fv;var H7=e=>e,MT={},kT=e=>e===MT,k2=e=>function t(){return arguments.length===0||arguments.length===1&&kT(arguments.length<=0?void 0:arguments[0])?t:e(...arguments)},DT=(e,t)=>e===1?t:k2(function(){for(var n=arguments.length,a=new Array(n),o=0;o<n;o++)a[o]=arguments[o];var u=a.filter(s=>s!==MT).length;return u>=e?t(...a):DT(e-u,k2(function(){for(var s=arguments.length,f=new Array(s),d=0;d<s;d++)f[d]=arguments[d];var h=a.map(m=>kT(m)?f.shift():m);return t(...h,...f)}))}),Df=e=>DT(e.length,e),jg=(e,t)=>{for(var n=[],a=e;a<t;++a)n[a-e]=a;return n},Y7=Df((e,t)=>Array.isArray(t)?t.map(e):Object.keys(t).map(n=>t[n]).map(e)),G7=function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];if(!n.length)return H7;var o=n.reverse(),u=o[0],s=o.slice(1);return function(){return s.reduce((f,d)=>d(f),u(...arguments))}},Cg=e=>Array.isArray(e)?e.reverse():e.split("").reverse().join(""),_T=e=>{var t=null,n=null;return function(){for(var a=arguments.length,o=new Array(a),u=0;u<a;u++)o[u]=arguments[u];return t&&o.every((s,f)=>{var d;return s===((d=t)===null||d===void 0?void 0:d[f])})||(t=o,n=e(...o)),n}};function zT(e){var t;return e===0?t=1:t=Math.floor(new Xe(e).abs().log(10).toNumber())+1,t}function PT(e,t,n){for(var a=new Xe(e),o=0,u=[];a.lt(t)&&o<1e5;)u.push(a.toNumber()),a=a.add(n),o++;return u}Df((e,t,n)=>{var a=+e,o=+t;return a+n*(o-a)});Df((e,t,n)=>{var a=t-+e;return a=a||1/0,(n-e)/a});Df((e,t,n)=>{var a=t-+e;return a=a||1/0,Math.max(0,Math.min(1,(n-e)/a))});var NT=e=>{var[t,n]=e,[a,o]=[t,n];return t>n&&([a,o]=[n,t]),[a,o]},RT=(e,t,n)=>{if(e.lte(0))return new Xe(0);var a=zT(e.toNumber()),o=new Xe(10).pow(a),u=e.div(o),s=a!==1?.05:.1,f=new Xe(Math.ceil(u.div(s).toNumber())).add(n).mul(s),d=f.mul(o);return t?new Xe(d.toNumber()):new Xe(Math.ceil(d.toNumber()))},K7=(e,t,n)=>{var a=new Xe(1),o=new Xe(e);if(!o.isint()&&n){var u=Math.abs(e);u<1?(a=new Xe(10).pow(zT(e)-1),o=new Xe(Math.floor(o.div(a).toNumber())).mul(a)):u>1&&(o=new Xe(Math.floor(e)))}else e===0?o=new Xe(Math.floor((t-1)/2)):n||(o=new Xe(Math.floor(e)));var s=Math.floor((t-1)/2),f=G7(Y7(d=>o.add(new Xe(d-s).mul(a)).toNumber()),jg);return f(0,t)},LT=function(t,n,a,o){var u=arguments.length>4&&arguments[4]!==void 0?arguments[4]:0;if(!Number.isFinite((n-t)/(a-1)))return{step:new Xe(0),tickMin:new Xe(0),tickMax:new Xe(0)};var s=RT(new Xe(n).sub(t).div(a-1),o,u),f;t<=0&&n>=0?f=new Xe(0):(f=new Xe(t).add(n).div(2),f=f.sub(new Xe(f).mod(s)));var d=Math.ceil(f.sub(t).div(s).toNumber()),h=Math.ceil(new Xe(n).sub(f).div(s).toNumber()),m=d+h+1;return m>a?LT(t,n,a,o,u+1):(m<a&&(h=n>0?h+(a-m):h,d=n>0?d:d+(a-m)),{step:s,tickMin:f.sub(new Xe(d).mul(s)),tickMax:f.add(new Xe(h).mul(s))})};function X7(e){var[t,n]=e,a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:6,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,u=Math.max(a,2),[s,f]=NT([t,n]);if(s===-1/0||f===1/0){var d=f===1/0?[s,...jg(0,a-1).map(()=>1/0)]:[...jg(0,a-1).map(()=>-1/0),f];return t>n?Cg(d):d}if(s===f)return K7(s,a,o);var{step:h,tickMin:m,tickMax:g}=LT(s,f,u,o,0),y=PT(m,g.add(new Xe(.1).mul(h)),h);return t>n?Cg(y):y}function V7(e,t){var[n,a]=e,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,[u,s]=NT([n,a]);if(u===-1/0||s===1/0)return[n,a];if(u===s)return[u];var f=Math.max(t,2),d=RT(new Xe(s).sub(u).div(f-1),o,0),h=[...PT(new Xe(u),new Xe(s),d),s];return o===!1&&(h=h.map(m=>Math.round(m))),n>a?Cg(h):h}var Z7=_T(X7),Q7=_T(V7),F7=e=>e.rootProps.barCategoryGap,_f=e=>e.rootProps.stackOffset,Wv=e=>e.options.chartName,Jv=e=>e.rootProps.syncId,$T=e=>e.rootProps.syncMethod,e0=e=>e.options.eventEmitter,zr={allowDuplicatedCategory:!0,angleAxisId:0,reversed:!1,scale:"auto",tick:!0,type:"category"},bn={allowDataOverflow:!1,allowDuplicatedCategory:!0,radiusAxisId:0,scale:"auto",tick:!0,tickCount:5,type:"number"},zf=(e,t)=>{if(!(!e||!t))return e!=null&&e.reversed?[t[1],t[0]]:t},W7={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:!1,dataKey:void 0,domain:void 0,id:zr.angleAxisId,includeHidden:!1,name:void 0,reversed:zr.reversed,scale:zr.scale,tick:zr.tick,tickCount:void 0,ticks:void 0,type:zr.type,unit:void 0},J7={allowDataOverflow:bn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:bn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:bn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:bn.scale,tick:bn.tick,tickCount:bn.tickCount,ticks:void 0,type:bn.type,unit:void 0},eL={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:zr.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:zr.angleAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:zr.scale,tick:zr.tick,tickCount:void 0,ticks:void 0,type:"number",unit:void 0},tL={allowDataOverflow:bn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:bn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:bn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:bn.scale,tick:bn.tick,tickCount:bn.tickCount,ticks:void 0,type:"category",unit:void 0},t0=(e,t)=>e.polarAxis.angleAxis[t]!=null?e.polarAxis.angleAxis[t]:e.layout.layoutType==="radial"?eL:W7,n0=(e,t)=>e.polarAxis.radiusAxis[t]!=null?e.polarAxis.radiusAxis[t]:e.layout.layoutType==="radial"?tL:J7,Pf=e=>e.polarOptions,r0=G([Xr,Vr,It],qP),UT=G([Pf,r0],(e,t)=>{if(e!=null)return Da(e.innerRadius,t,0)}),BT=G([Pf,r0],(e,t)=>{if(e!=null)return Da(e.outerRadius,t,t*.8)}),nL=e=>{if(e==null)return[0,0];var{startAngle:t,endAngle:n}=e;return[t,n]},IT=G([Pf],nL);G([t0,IT],zf);var qT=G([r0,UT,BT],(e,t,n)=>{if(!(e==null||t==null||n==null))return[t,n]});G([n0,qT],zf);var HT=G([rt,Pf,UT,BT,Xr,Vr],(e,t,n,a,o,u)=>{if(!(e!=="centric"&&e!=="radial"||t==null||n==null||a==null)){var{cx:s,cy:f,startAngle:d,endAngle:h}=t;return{cx:Da(s,o,o/2),cy:Da(f,u,u/2),innerRadius:n,outerRadius:a,startAngle:d,endAngle:h,clockWise:!1}}}),St=(e,t)=>t,Nf=(e,t,n)=>n;function YT(e){return e?.id}var At=e=>{var t=rt(e);return t==="horizontal"?"xAxis":t==="vertical"?"yAxis":t==="centric"?"angleAxis":"radiusAxis"},Po=e=>e.tooltip.settings.axisId,Et=e=>{var t=At(e),n=Po(e);return xu(e,t,n)},GT=G([Et],e=>e?.dataKey);function KT(e,t,n){var{chartData:a=[]}=t,{allowDuplicatedCategory:o,dataKey:u}=n,s=new Map;return e.forEach(f=>{var d,h=(d=f.data)!==null&&d!==void 0?d:a;if(!(h==null||h.length===0)){var m=YT(f);h.forEach((g,y)=>{var b=u==null||o?y:String(Ft(g,u,null)),A=Ft(g,f.dataKey,0),S;s.has(b)?S=s.get(b):S={},Object.assign(S,{[m]:A}),s.set(b,S)})}}),Array.from(s.values())}function a0(e){return e.stackId!=null&&e.dataKey!=null}var Rf=(e,t)=>e===t?!0:e==null||t==null?!1:e[0]===t[0]&&e[1]===t[1];function Lf(e,t){return Array.isArray(e)&&Array.isArray(t)&&e.length===0&&t.length===0?!0:e===t}function D2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Ks(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?D2(Object(n),!0).forEach(function(a){rL(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):D2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function rL(e,t,n){return(t=aL(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function aL(e){var t=iL(e,"string");return typeof t=="symbol"?t:t+""}function iL(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Mg=[0,"auto"],vn={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:void 0,height:30,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"bottom",padding:{left:0,right:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"category",unit:void 0},XT=(e,t)=>e.cartesianAxis.xAxis[t],Qr=(e,t)=>{var n=XT(e,t);return n??vn},yn={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:Mg,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"left",padding:{top:0,bottom:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"number",unit:void 0,width:mu},VT=(e,t)=>e.cartesianAxis.yAxis[t],Fr=(e,t)=>{var n=VT(e,t);return n??yn},oL={domain:[0,"auto"],includeHidden:!1,reversed:!1,allowDataOverflow:!1,allowDuplicatedCategory:!1,dataKey:void 0,id:0,name:"",range:[64,64],scale:"auto",type:"number",unit:""},i0=(e,t)=>{var n=e.cartesianAxis.zAxis[t];return n??oL},Wt=(e,t,n)=>{switch(t){case"xAxis":return Qr(e,n);case"yAxis":return Fr(e,n);case"zAxis":return i0(e,n);case"angleAxis":return t0(e,n);case"radiusAxis":return n0(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},lL=(e,t,n)=>{switch(t){case"xAxis":return Qr(e,n);case"yAxis":return Fr(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},xu=(e,t,n)=>{switch(t){case"xAxis":return Qr(e,n);case"yAxis":return Fr(e,n);case"angleAxis":return t0(e,n);case"radiusAxis":return n0(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},ZT=e=>e.graphicalItems.cartesianItems.some(t=>t.type==="bar")||e.graphicalItems.polarItems.some(t=>t.type==="radialBar");function QT(e,t){return n=>{switch(e){case"xAxis":return"xAxisId"in n&&n.xAxisId===t;case"yAxis":return"yAxisId"in n&&n.yAxisId===t;case"zAxis":return"zAxisId"in n&&n.zAxisId===t;case"angleAxis":return"angleAxisId"in n&&n.angleAxisId===t;case"radiusAxis":return"radiusAxisId"in n&&n.radiusAxisId===t;default:return!1}}}var FT=e=>e.graphicalItems.cartesianItems,uL=G([St,Nf],QT),WT=(e,t,n)=>e.filter(n).filter(a=>t?.includeHidden===!0?!0:!a.hide),wu=G([FT,Wt,uL],WT,{memoizeOptions:{resultEqualityCheck:Lf}}),JT=G([wu],e=>e.filter(t=>t.type==="area"||t.type==="bar").filter(a0)),ej=e=>e.filter(t=>!("stackId"in t)||t.stackId===void 0),cL=G([wu],ej),tj=e=>e.map(t=>t.data).filter(Boolean).flat(1),sL=G([wu],tj,{memoizeOptions:{resultEqualityCheck:Lf}}),nj=(e,t)=>{var{chartData:n=[],dataStartIndex:a,dataEndIndex:o}=t;return e.length>0?e:n.slice(a,o+1)},o0=G([sL,Zv],nj),rj=(e,t,n)=>t?.dataKey!=null?e.map(a=>({value:Ft(a,t.dataKey)})):n.length>0?n.map(a=>a.dataKey).flatMap(a=>e.map(o=>({value:Ft(o,a)}))):e.map(a=>({value:a})),$f=G([o0,Wt,wu],rj);function aj(e,t){switch(e){case"xAxis":return t.direction==="x";case"yAxis":return t.direction==="y";default:return!1}}function vs(e){if(hr(e)||e instanceof Date){var t=Number(e);if(un(t))return t}}function _2(e){if(Array.isArray(e)){var t=[vs(e[0]),vs(e[1])];return hi(t)?t:void 0}var n=vs(e);if(n!=null)return[n,n]}function No(e){return e.map(vs).filter(EN)}function fL(e,t,n){return!n||typeof t!="number"||tr(t)?[]:n.length?No(n.flatMap(a=>{var o=Ft(e,a.dataKey),u,s;if(Array.isArray(o)?[u,s]=o:u=s=o,!(!un(u)||!un(s)))return[t-u,t+s]})):[]}var dL=G([JT,Zv,Et],KT),ij=(e,t,n)=>{var a={},o=t.reduce((u,s)=>(s.stackId==null||(u[s.stackId]==null&&(u[s.stackId]=[]),u[s.stackId].push(s)),u),a);return Object.fromEntries(Object.entries(o).map(u=>{var[s,f]=u,d=f.map(YT);return[s,{stackedData:r8(e,d,n),graphicalItems:f}]}))},hL=G([dL,JT,_f],ij),oj=(e,t,n,a)=>{var{dataStartIndex:o,dataEndIndex:u}=t;if(a==null&&n!=="zAxis"){var s=o8(e,o,u);if(!(s!=null&&s[0]===0&&s[1]===0))return s}},pL=G([Wt],e=>e.allowDataOverflow),l0=e=>{var t;if(e==null||!("domain"in e))return Mg;if(e.domain!=null)return e.domain;if(e.ticks!=null){if(e.type==="number"){var n=No(e.ticks);return[Math.min(...n),Math.max(...n)]}if(e.type==="category")return e.ticks.map(String)}return(t=e?.domain)!==null&&t!==void 0?t:Mg},lj=G([Wt],l0),uj=G([lj,pL],AT),mL=G([hL,Ra,St,uj],oj,{memoizeOptions:{resultEqualityCheck:Rf}}),u0=e=>e.errorBars,gL=(e,t,n)=>e.flatMap(a=>t[a.id]).filter(Boolean).filter(a=>aj(n,a)),Xs=function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];var o=n.filter(Boolean);if(o.length!==0){var u=o.flat(),s=Math.min(...u),f=Math.max(...u);return[s,f]}},cj=(e,t,n,a,o)=>{var u,s;if(n.length>0&&e.forEach(f=>{n.forEach(d=>{var h,m,g=(h=a[d.id])===null||h===void 0?void 0:h.filter(j=>aj(o,j)),y=Ft(f,(m=t.dataKey)!==null&&m!==void 0?m:d.dataKey),b=fL(f,y,g);if(b.length>=2){var A=Math.min(...b),S=Math.max(...b);(u==null||A<u)&&(u=A),(s==null||S>s)&&(s=S)}var w=_2(y);w!=null&&(u=u==null?w[0]:Math.min(u,w[0]),s=s==null?w[1]:Math.max(s,w[1]))})}),t?.dataKey!=null&&e.forEach(f=>{var d=_2(Ft(f,t.dataKey));d!=null&&(u=u==null?d[0]:Math.min(u,d[0]),s=s==null?d[1]:Math.max(s,d[1]))}),un(u)&&un(s))return[u,s]},vL=G([o0,Wt,cL,u0,St],cj,{memoizeOptions:{resultEqualityCheck:Rf}});function yL(e){var{value:t}=e;if(hr(t)||t instanceof Date)return t}var bL=(e,t,n)=>{var a=e.map(yL).filter(o=>o!=null);return n&&(t.dataKey==null||t.allowDuplicatedCategory&&PE(a))?qO(0,e.length):t.allowDuplicatedCategory?a:Array.from(new Set(a))},sj=e=>e.referenceElements.dots,Ro=(e,t,n)=>e.filter(a=>a.ifOverflow==="extendDomain").filter(a=>t==="xAxis"?a.xAxisId===n:a.yAxisId===n),xL=G([sj,St,Nf],Ro),fj=e=>e.referenceElements.areas,wL=G([fj,St,Nf],Ro),dj=e=>e.referenceElements.lines,SL=G([dj,St,Nf],Ro),hj=(e,t)=>{var n=No(e.map(a=>t==="xAxis"?a.x:a.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},AL=G(xL,St,hj),pj=(e,t)=>{var n=No(e.flatMap(a=>[t==="xAxis"?a.x1:a.y1,t==="xAxis"?a.x2:a.y2]));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},EL=G([wL,St],pj),mj=(e,t)=>{var n=No(e.map(a=>t==="xAxis"?a.x:a.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},OL=G(SL,St,mj),TL=G(AL,OL,EL,(e,t,n)=>Xs(e,n,t)),gj=(e,t,n,a,o,u,s,f)=>{if(n!=null)return n;var d=s==="vertical"&&f==="xAxis"||s==="horizontal"&&f==="yAxis",h=d?Xs(a,u,o):Xs(u,o);return U7(t,h,e.allowDataOverflow)},jL=G([Wt,lj,uj,mL,vL,TL,rt,St],gj,{memoizeOptions:{resultEqualityCheck:Rf}}),CL=[0,1],vj=(e,t,n,a,o,u,s)=>{if(!((e==null||n==null||n.length===0)&&s===void 0)){var{dataKey:f,type:d}=e,h=za(t,u);return h&&f==null?qO(0,n.length):d==="category"?bL(a,e,h):o==="expand"?CL:s}},c0=G([Wt,rt,o0,$f,_f,St,jL],vj),yj=(e,t,n,a,o)=>{if(e!=null){var{scale:u,type:s}=e;if(u==="auto")return t==="radial"&&o==="radiusAxis"?"band":t==="radial"&&o==="angleAxis"?"linear":s==="category"&&a&&(a.indexOf("LineChart")>=0||a.indexOf("AreaChart")>=0||a.indexOf("ComposedChart")>=0&&!n)?"point":s==="category"?"band":"linear";if(typeof u=="string"){var f="scale".concat(hv(u));return f in Ql?f:"point"}}},Su=G([Wt,rt,ZT,Wv,St],yj);function ML(e){if(e!=null){if(e in Ql)return Ql[e]();var t="scale".concat(hv(e));if(t in Ql)return Ql[t]()}}function s0(e,t,n,a){if(!(n==null||a==null)){if(typeof e.scale=="function")return e.scale.copy().domain(n).range(a);var o=ML(t);if(o!=null){var u=o.domain(n).range(a);return JP(u),u}}}var bj=(e,t,n)=>{var a=l0(t);if(!(n!=="auto"&&n!=="linear")){if(t!=null&&t.tickCount&&Array.isArray(a)&&(a[0]==="auto"||a[1]==="auto")&&hi(e))return Z7(e,t.tickCount,t.allowDecimals);if(t!=null&&t.tickCount&&t.type==="number"&&hi(e))return Q7(e,t.tickCount,t.allowDecimals)}},f0=G([c0,xu,Su],bj),xj=(e,t,n,a)=>{if(a!=="angleAxis"&&e?.type==="number"&&hi(t)&&Array.isArray(n)&&n.length>0){var o=t[0],u=n[0],s=t[1],f=n[n.length-1];return[Math.min(o,u),Math.max(s,f)]}return t},kL=G([Wt,c0,f0,St],xj),DL=G($f,Wt,(e,t)=>{if(!(!t||t.type!=="number")){var n=1/0,a=Array.from(No(e.map(f=>f.value))).sort((f,d)=>f-d);if(a.length<2)return 1/0;var o=a[a.length-1]-a[0];if(o===0)return 1/0;for(var u=0;u<a.length-1;u++){var s=a[u+1]-a[u];n=Math.min(n,s)}return n/o}}),wj=G(DL,rt,F7,It,(e,t,n,a)=>a,(e,t,n,a,o)=>{if(!un(e))return 0;var u=t==="vertical"?a.height:a.width;if(o==="gap")return e*u/2;if(o==="no-gap"){var s=Da(n,e*u),f=e*u/2;return f-s-(f-s)/u*s}return 0}),_L=(e,t)=>{var n=Qr(e,t);return n==null||typeof n.padding!="string"?0:wj(e,"xAxis",t,n.padding)},zL=(e,t)=>{var n=Fr(e,t);return n==null||typeof n.padding!="string"?0:wj(e,"yAxis",t,n.padding)},PL=G(Qr,_L,(e,t)=>{var n,a;if(e==null)return{left:0,right:0};var{padding:o}=e;return typeof o=="string"?{left:t,right:t}:{left:((n=o.left)!==null&&n!==void 0?n:0)+t,right:((a=o.right)!==null&&a!==void 0?a:0)+t}}),NL=G(Fr,zL,(e,t)=>{var n,a;if(e==null)return{top:0,bottom:0};var{padding:o}=e;return typeof o=="string"?{top:t,bottom:t}:{top:((n=o.top)!==null&&n!==void 0?n:0)+t,bottom:((a=o.bottom)!==null&&a!==void 0?a:0)+t}}),RL=G([It,PL,Sf,wf,(e,t,n)=>n],(e,t,n,a,o)=>{var{padding:u}=a;return o?[u.left,n.width-u.right]:[e.left+t.left,e.left+e.width-t.right]}),LL=G([It,rt,NL,Sf,wf,(e,t,n)=>n],(e,t,n,a,o,u)=>{var{padding:s}=o;return u?[a.height-s.bottom,s.top]:t==="horizontal"?[e.top+e.height-n.bottom,e.top+n.top]:[e.top+n.top,e.top+e.height-n.bottom]}),Au=(e,t,n,a)=>{var o;switch(t){case"xAxis":return RL(e,n,a);case"yAxis":return LL(e,n,a);case"zAxis":return(o=i0(e,n))===null||o===void 0?void 0:o.range;case"angleAxis":return IT(e);case"radiusAxis":return qT(e,n);default:return}},Sj=G([Wt,Au],zf),Lo=G([Wt,Su,kL,Sj],s0);G([wu,u0,St],gL);function Aj(e,t){return e.id<t.id?-1:e.id>t.id?1:0}var Uf=(e,t)=>t,Bf=(e,t,n)=>n,$L=G(bf,Uf,Bf,(e,t,n)=>e.filter(a=>a.orientation===t).filter(a=>a.mirror===n).sort(Aj)),UL=G(xf,Uf,Bf,(e,t,n)=>e.filter(a=>a.orientation===t).filter(a=>a.mirror===n).sort(Aj)),Ej=(e,t)=>({width:e.width,height:t.height}),BL=(e,t)=>{var n=typeof t.width=="number"?t.width:mu;return{width:n,height:e.height}},IL=G(It,Qr,Ej),qL=(e,t,n)=>{switch(t){case"top":return e.top;case"bottom":return n-e.bottom;default:return 0}},HL=(e,t,n)=>{switch(t){case"left":return e.left;case"right":return n-e.right;default:return 0}},YL=G(Vr,It,$L,Uf,Bf,(e,t,n,a,o)=>{var u={},s;return n.forEach(f=>{var d=Ej(t,f);s==null&&(s=qL(t,a,e));var h=a==="top"&&!o||a==="bottom"&&o;u[f.id]=s-Number(h)*d.height,s+=(h?-1:1)*d.height}),u}),GL=G(Xr,It,UL,Uf,Bf,(e,t,n,a,o)=>{var u={},s;return n.forEach(f=>{var d=BL(t,f);s==null&&(s=HL(t,a,e));var h=a==="left"&&!o||a==="right"&&o;u[f.id]=s-Number(h)*d.width,s+=(h?-1:1)*d.width}),u}),KL=(e,t)=>{var n=Qr(e,t);if(n!=null)return YL(e,n.orientation,n.mirror)},XL=G([It,Qr,KL,(e,t)=>t],(e,t,n,a)=>{if(t!=null){var o=n?.[a];return o==null?{x:e.left,y:0}:{x:e.left,y:o}}}),VL=(e,t)=>{var n=Fr(e,t);if(n!=null)return GL(e,n.orientation,n.mirror)},ZL=G([It,Fr,VL,(e,t)=>t],(e,t,n,a)=>{if(t!=null){var o=n?.[a];return o==null?{x:0,y:e.top}:{x:o,y:e.top}}}),QL=G(It,Fr,(e,t)=>{var n=typeof t.width=="number"?t.width:mu;return{width:n,height:e.height}}),Oj=(e,t,n,a)=>{if(n!=null){var{allowDuplicatedCategory:o,type:u,dataKey:s}=n,f=za(e,a),d=t.map(h=>h.value);if(s&&f&&u==="category"&&o&&PE(d))return d}},d0=G([rt,$f,Wt,St],Oj),Tj=(e,t,n,a)=>{if(!(n==null||n.dataKey==null)){var{type:o,scale:u}=n,s=za(e,a);if(s&&(o==="number"||u!=="auto"))return t.map(f=>f.value)}},h0=G([rt,$f,xu,St],Tj),z2=G([rt,lL,Su,Lo,d0,h0,Au,f0,St],(e,t,n,a,o,u,s,f,d)=>{if(t==null)return null;var h=za(e,d);return{angle:t.angle,interval:t.interval,minTickGap:t.minTickGap,orientation:t.orientation,tick:t.tick,tickCount:t.tickCount,tickFormatter:t.tickFormatter,ticks:t.ticks,type:t.type,unit:t.unit,axisType:d,categoricalDomain:u,duplicateDomain:o,isCategorical:h,niceTicks:f,range:s,realScaleType:n,scale:a}}),FL=(e,t,n,a,o,u,s,f,d)=>{if(!(t==null||a==null)){var h=za(e,d),{type:m,ticks:g,tickCount:y}=t,b=n==="scaleBand"&&typeof a.bandwidth=="function"?a.bandwidth()/2:2,A=m==="category"&&a.bandwidth?a.bandwidth()/b:0;A=d==="angleAxis"&&u!=null&&u.length>=2?Ln(u[0]-u[1])*2*A:A;var S=g||o;if(S){var w=S.map((j,M)=>{var k=s?s.indexOf(j):j;return{index:M,coordinate:a(k)+A,value:j,offset:A}});return w.filter(j=>!tr(j.coordinate))}return h&&f?f.map((j,M)=>({coordinate:a(j)+A,value:j,index:M,offset:A})):a.ticks?a.ticks(y).map(j=>({coordinate:a(j)+A,value:j,offset:A})):a.domain().map((j,M)=>({coordinate:a(j)+A,value:s?s[j]:j,index:M,offset:A}))}},jj=G([rt,xu,Su,Lo,f0,Au,d0,h0,St],FL),WL=(e,t,n,a,o,u,s)=>{if(!(t==null||n==null||a==null||a[0]===a[1])){var f=za(e,s),{tickCount:d}=t,h=0;return h=s==="angleAxis"&&a?.length>=2?Ln(a[0]-a[1])*2*h:h,f&&u?u.map((m,g)=>({coordinate:n(m)+h,value:m,index:g,offset:h})):n.ticks?n.ticks(d).map(m=>({coordinate:n(m)+h,value:m,offset:h})):n.domain().map((m,g)=>({coordinate:n(m)+h,value:o?o[m]:m,index:g,offset:h}))}},Cj=G([rt,xu,Lo,Au,d0,h0,St],WL),Mj=G(Wt,Lo,(e,t)=>{if(!(e==null||t==null))return Ks(Ks({},e),{},{scale:t})}),JL=G([Wt,Su,c0,Sj],s0);G((e,t,n)=>i0(e,n),JL,(e,t)=>{if(!(e==null||t==null))return Ks(Ks({},e),{},{scale:t})});var e9=G([rt,bf,xf],(e,t,n)=>{switch(e){case"horizontal":return t.some(a=>a.reversed)?"right-to-left":"left-to-right";case"vertical":return n.some(a=>a.reversed)?"bottom-to-top":"top-to-bottom";case"centric":case"radial":return"left-to-right";default:return}}),kj=e=>e.options.defaultTooltipEventType,Dj=e=>e.options.validateTooltipEventTypes;function _j(e,t,n){if(e==null)return t;var a=e?"axis":"item";return n==null?t:n.includes(a)?a:t}function p0(e,t){var n=kj(e),a=Dj(e);return _j(t,n,a)}function t9(e){return ve(t=>p0(t,e))}var zj=(e,t)=>{var n,a=Number(t);if(!(tr(a)||t==null))return a>=0?e==null||(n=e[a])===null||n===void 0?void 0:n.value:void 0},n9=e=>e.tooltip.settings,ja={active:!1,index:null,dataKey:void 0,coordinate:void 0},r9={itemInteraction:{click:ja,hover:ja},axisInteraction:{click:ja,hover:ja},keyboardInteraction:ja,syncInteraction:{active:!1,index:null,dataKey:void 0,label:void 0,coordinate:void 0,sourceViewBox:void 0},tooltipItemPayloads:[],settings:{shared:void 0,trigger:"hover",axisId:0,active:!1,defaultIndex:void 0}},Pj=En({name:"tooltip",initialState:r9,reducers:{addTooltipEntrySettings:{reducer(e,t){e.tooltipItemPayloads.push(t.payload)},prepare:Zt()},removeTooltipEntrySettings:{reducer(e,t){var n=$r(e).tooltipItemPayloads.indexOf(t.payload);n>-1&&e.tooltipItemPayloads.splice(n,1)},prepare:Zt()},setTooltipSettingsState(e,t){e.settings=t.payload},setActiveMouseOverItemIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.itemInteraction.hover.active=!0,e.itemInteraction.hover.index=t.payload.activeIndex,e.itemInteraction.hover.dataKey=t.payload.activeDataKey,e.itemInteraction.hover.coordinate=t.payload.activeCoordinate},mouseLeaveChart(e){e.itemInteraction.hover.active=!1,e.axisInteraction.hover.active=!1},mouseLeaveItem(e){e.itemInteraction.hover.active=!1},setActiveClickItemIndex(e,t){e.syncInteraction.active=!1,e.itemInteraction.click.active=!0,e.keyboardInteraction.active=!1,e.itemInteraction.click.index=t.payload.activeIndex,e.itemInteraction.click.dataKey=t.payload.activeDataKey,e.itemInteraction.click.coordinate=t.payload.activeCoordinate},setMouseOverAxisIndex(e,t){e.syncInteraction.active=!1,e.axisInteraction.hover.active=!0,e.keyboardInteraction.active=!1,e.axisInteraction.hover.index=t.payload.activeIndex,e.axisInteraction.hover.dataKey=t.payload.activeDataKey,e.axisInteraction.hover.coordinate=t.payload.activeCoordinate},setMouseClickAxisIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.axisInteraction.click.active=!0,e.axisInteraction.click.index=t.payload.activeIndex,e.axisInteraction.click.dataKey=t.payload.activeDataKey,e.axisInteraction.click.coordinate=t.payload.activeCoordinate},setSyncInteraction(e,t){e.syncInteraction=t.payload},setKeyboardInteraction(e,t){e.keyboardInteraction.active=t.payload.active,e.keyboardInteraction.index=t.payload.activeIndex,e.keyboardInteraction.coordinate=t.payload.activeCoordinate,e.keyboardInteraction.dataKey=t.payload.activeDataKey}}}),{addTooltipEntrySettings:a9,removeTooltipEntrySettings:i9,setTooltipSettingsState:o9,setActiveMouseOverItemIndex:l9,mouseLeaveItem:bG,mouseLeaveChart:Nj,setActiveClickItemIndex:xG,setMouseOverAxisIndex:Rj,setMouseClickAxisIndex:u9,setSyncInteraction:kg,setKeyboardInteraction:Dg}=Pj.actions,c9=Pj.reducer;function P2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function as(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?P2(Object(n),!0).forEach(function(a){s9(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):P2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function s9(e,t,n){return(t=f9(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function f9(e){var t=d9(e,"string");return typeof t=="symbol"?t:t+""}function d9(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function h9(e,t,n){return t==="axis"?n==="click"?e.axisInteraction.click:e.axisInteraction.hover:n==="click"?e.itemInteraction.click:e.itemInteraction.hover}function p9(e){return e.index!=null}var Lj=(e,t,n,a)=>{if(t==null)return ja;var o=h9(e,t,n);if(o==null)return ja;if(o.active)return o;if(e.keyboardInteraction.active)return e.keyboardInteraction;if(e.syncInteraction.active&&e.syncInteraction.index!=null)return e.syncInteraction;var u=e.settings.active===!0;if(p9(o)){if(u)return as(as({},o),{},{active:!0})}else if(a!=null)return{active:!0,coordinate:void 0,dataKey:void 0,index:a};return as(as({},ja),{},{coordinate:o.coordinate})},m0=(e,t)=>{var n=e?.index;if(n==null)return null;var a=Number(n);if(!un(a))return n;var o=0,u=1/0;return t.length>0&&(u=t.length-1),String(Math.max(o,Math.min(a,u)))},$j=(e,t,n,a,o,u,s,f)=>{if(!(u==null||f==null)){var d=s[0],h=d==null?void 0:f(d.positions,u);if(h!=null)return h;var m=o?.[Number(u)];if(m)switch(n){case"horizontal":return{x:m.coordinate,y:(a.top+t)/2};default:return{x:(a.left+e)/2,y:m.coordinate}}}},Uj=(e,t,n,a)=>{if(t==="axis")return e.tooltipItemPayloads;if(e.tooltipItemPayloads.length===0)return[];var o;return n==="hover"?o=e.itemInteraction.hover.dataKey:o=e.itemInteraction.click.dataKey,o==null&&a!=null?[e.tooltipItemPayloads[0]]:e.tooltipItemPayloads.filter(u=>{var s;return((s=u.settings)===null||s===void 0?void 0:s.dataKey)===o})},Eu=e=>e.options.tooltipPayloadSearcher,$o=e=>e.tooltip;function N2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function R2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?N2(Object(n),!0).forEach(function(a){m9(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):N2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function m9(e,t,n){return(t=g9(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function g9(e){var t=v9(e,"string");return typeof t=="symbol"?t:t+""}function v9(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function y9(e,t){return e??t}var Bj=(e,t,n,a,o,u,s)=>{if(!(t==null||u==null)){var{chartData:f,computedData:d,dataStartIndex:h,dataEndIndex:m}=n,g=[];return e.reduce((y,b)=>{var A,{dataDefinedOnItem:S,settings:w}=b,j=y9(S,f),M=Array.isArray(j)?xO(j,h,m):j,k=(A=w?.dataKey)!==null&&A!==void 0?A:a,P=w?.nameKey,_;if(a&&Array.isArray(M)&&!Array.isArray(M[0])&&s==="axis"?_=NE(M,a,o):_=u(M,t,d,P),Array.isArray(_))_.forEach(Y=>{var Q=R2(R2({},w),{},{name:Y.name,unit:Y.unit,color:void 0,fill:void 0});y.push(pS({tooltipEntrySettings:Q,dataKey:Y.dataKey,payload:Y.payload,value:Ft(Y.payload,Y.dataKey),name:Y.name}))});else{var L;y.push(pS({tooltipEntrySettings:w,dataKey:k,payload:_,value:Ft(_,k),name:(L=Ft(_,P))!==null&&L!==void 0?L:w?.name}))}return y},g)}},g0=G([Et,rt,ZT,Wv,At],yj),b9=G([e=>e.graphicalItems.cartesianItems,e=>e.graphicalItems.polarItems],(e,t)=>[...e,...t]),x9=G([At,Po],QT),Ou=G([b9,Et,x9],WT,{memoizeOptions:{resultEqualityCheck:Lf}}),w9=G([Ou],e=>e.filter(a0)),S9=G([Ou],tj,{memoizeOptions:{resultEqualityCheck:Lf}}),Uo=G([S9,Ra],nj),A9=G([w9,Ra,Et],KT),v0=G([Uo,Et,Ou],rj),Ij=G([Et],l0),E9=G([Et],e=>e.allowDataOverflow),qj=G([Ij,E9],AT),O9=G([Ou],e=>e.filter(a0)),T9=G([A9,O9,_f],ij),j9=G([T9,Ra,At,qj],oj),C9=G([Ou],ej),M9=G([Uo,Et,C9,u0,At],cj,{memoizeOptions:{resultEqualityCheck:Rf}}),k9=G([sj,At,Po],Ro),D9=G([k9,At],hj),_9=G([fj,At,Po],Ro),z9=G([_9,At],pj),P9=G([dj,At,Po],Ro),N9=G([P9,At],mj),R9=G([D9,N9,z9],Xs),L9=G([Et,Ij,qj,j9,M9,R9,rt,At],gj),Hj=G([Et,rt,Uo,v0,_f,At,L9],vj),$9=G([Hj,Et,g0],bj),U9=G([Et,Hj,$9,At],xj),Yj=e=>{var t=At(e),n=Po(e),a=!1;return Au(e,t,n,a)},Gj=G([Et,Yj],zf),Kj=G([Et,g0,U9,Gj],s0),B9=G([rt,v0,Et,At],Oj),I9=G([rt,v0,Et,At],Tj),q9=(e,t,n,a,o,u,s,f)=>{if(t){var{type:d}=t,h=za(e,f);if(a){var m=n==="scaleBand"&&a.bandwidth?a.bandwidth()/2:2,g=d==="category"&&a.bandwidth?a.bandwidth()/m:0;return g=f==="angleAxis"&&o!=null&&o?.length>=2?Ln(o[0]-o[1])*2*g:g,h&&s?s.map((y,b)=>({coordinate:a(y)+g,value:y,index:b,offset:g})):a.domain().map((y,b)=>({coordinate:a(y)+g,value:u?u[y]:y,index:b,offset:g}))}}},Wr=G([rt,Et,g0,Kj,Yj,B9,I9,At],q9),y0=G([kj,Dj,n9],(e,t,n)=>_j(n.shared,e,t)),Xj=e=>e.tooltip.settings.trigger,b0=e=>e.tooltip.settings.defaultIndex,If=G([$o,y0,Xj,b0],Lj),cu=G([If,Uo],m0),Vj=G([Wr,cu],zj),H9=G([If],e=>{if(e)return e.dataKey}),Zj=G([$o,y0,Xj,b0],Uj),Y9=G([Xr,Vr,rt,It,Wr,b0,Zj,Eu],$j),G9=G([If,Y9],(e,t)=>e!=null&&e.coordinate?e.coordinate:t),K9=G([If],e=>e.active),X9=G([Zj,cu,Ra,GT,Vj,Eu,y0],Bj),V9=G([X9],e=>{if(e!=null){var t=e.map(n=>n.payload).filter(n=>n!=null);return Array.from(new Set(t))}});function L2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function $2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?L2(Object(n),!0).forEach(function(a){Z9(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):L2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function Z9(e,t,n){return(t=Q9(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Q9(e){var t=F9(e,"string");return typeof t=="symbol"?t:t+""}function F9(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var W9=()=>ve(Et),J9=()=>{var e=W9(),t=ve(Wr),n=ve(Kj);return dg($2($2({},e),{},{scale:n}),t)},e$=()=>ve(Wv),x0=(e,t)=>t,Qj=(e,t,n)=>n,w0=(e,t,n,a)=>a,t$=G(Wr,e=>pf(e,t=>t.coordinate)),S0=G([$o,x0,Qj,w0],Lj),Fj=G([S0,Uo],m0),n$=(e,t,n)=>{if(t!=null){var a=$o(e);return t==="axis"?n==="hover"?a.axisInteraction.hover.dataKey:a.axisInteraction.click.dataKey:n==="hover"?a.itemInteraction.hover.dataKey:a.itemInteraction.click.dataKey}},Wj=G([$o,x0,Qj,w0],Uj),Vs=G([Xr,Vr,rt,It,Wr,w0,Wj,Eu],$j),r$=G([S0,Vs],(e,t)=>{var n;return(n=e.coordinate)!==null&&n!==void 0?n:t}),Jj=G(Wr,Fj,zj),a$=G([Wj,Fj,Ra,GT,Jj,Eu,x0],Bj),i$=G([S0],e=>({isActive:e.active,activeIndex:e.index})),o$=(e,t,n,a,o,u,s,f)=>{if(!(!e||!t||!a||!o||!u)){var d=l8(e.chartX,e.chartY,t,n,f);if(d){var h=c8(d,t),m=FP(h,s,u,a,o),g=u8(t,u,m,d);return{activeIndex:String(m),activeCoordinate:g}}}};function _g(){return _g=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},_g.apply(null,arguments)}function U2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function is(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?U2(Object(n),!0).forEach(function(a){l$(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):U2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function l$(e,t,n){return(t=u$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function u$(e){var t=c$(e,"string");return typeof t=="symbol"?t:t+""}function c$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function s$(e){var{coordinate:t,payload:n,index:a,offset:o,tooltipAxisBandSize:u,layout:s,cursor:f,tooltipEventType:d,chartName:h}=e,m=t,g=n,y=a;if(!f||!m||h!=="ScatterChart"&&d!=="axis")return null;var b,A;if(h==="ScatterChart")b=m,A=vN;else if(h==="BarChart")b=yN(s,m,o,u),A=JN;else if(s==="radial"){var{cx:S,cy:w,radius:j,startAngle:M,endAngle:k}=BO(m);b={cx:S,cy:w,startAngle:M,endAngle:k,innerRadius:j,outerRadius:j},A=rR}else b={points:aR(s,m,o)},A=PO;var P=typeof f=="object"&&"className"in f?f.className:void 0,_=is(is(is(is({stroke:"#ccc",pointerEvents:"none"},o),b),sf(f)),{},{payload:g,payloadIndex:y,className:nt("recharts-tooltip-cursor",P)});return x.isValidElement(f)?x.cloneElement(f,_):x.createElement(A,_)}function f$(e){var t=J9(),n=MO(),a=Ov(),o=e$();return x.createElement(s$,_g({},e,{coordinate:e.coordinate,index:e.index,payload:e.payload,offset:n,layout:a,tooltipAxisBandSize:t,chartName:o}))}var eC=x.createContext(null),d$=()=>x.useContext(eC),Pm={exports:{}},B2;function h$(){return B2||(B2=1,(function(e){var t=Object.prototype.hasOwnProperty,n="~";function a(){}Object.create&&(a.prototype=Object.create(null),new a().__proto__||(n=!1));function o(d,h,m){this.fn=d,this.context=h,this.once=m||!1}function u(d,h,m,g,y){if(typeof m!="function")throw new TypeError("The listener must be a function");var b=new o(m,g||d,y),A=n?n+h:h;return d._events[A]?d._events[A].fn?d._events[A]=[d._events[A],b]:d._events[A].push(b):(d._events[A]=b,d._eventsCount++),d}function s(d,h){--d._eventsCount===0?d._events=new a:delete d._events[h]}function f(){this._events=new a,this._eventsCount=0}f.prototype.eventNames=function(){var h=[],m,g;if(this._eventsCount===0)return h;for(g in m=this._events)t.call(m,g)&&h.push(n?g.slice(1):g);return Object.getOwnPropertySymbols?h.concat(Object.getOwnPropertySymbols(m)):h},f.prototype.listeners=function(h){var m=n?n+h:h,g=this._events[m];if(!g)return[];if(g.fn)return[g.fn];for(var y=0,b=g.length,A=new Array(b);y<b;y++)A[y]=g[y].fn;return A},f.prototype.listenerCount=function(h){var m=n?n+h:h,g=this._events[m];return g?g.fn?1:g.length:0},f.prototype.emit=function(h,m,g,y,b,A){var S=n?n+h:h;if(!this._events[S])return!1;var w=this._events[S],j=arguments.length,M,k;if(w.fn){switch(w.once&&this.removeListener(h,w.fn,void 0,!0),j){case 1:return w.fn.call(w.context),!0;case 2:return w.fn.call(w.context,m),!0;case 3:return w.fn.call(w.context,m,g),!0;case 4:return w.fn.call(w.context,m,g,y),!0;case 5:return w.fn.call(w.context,m,g,y,b),!0;case 6:return w.fn.call(w.context,m,g,y,b,A),!0}for(k=1,M=new Array(j-1);k<j;k++)M[k-1]=arguments[k];w.fn.apply(w.context,M)}else{var P=w.length,_;for(k=0;k<P;k++)switch(w[k].once&&this.removeListener(h,w[k].fn,void 0,!0),j){case 1:w[k].fn.call(w[k].context);break;case 2:w[k].fn.call(w[k].context,m);break;case 3:w[k].fn.call(w[k].context,m,g);break;case 4:w[k].fn.call(w[k].context,m,g,y);break;default:if(!M)for(_=1,M=new Array(j-1);_<j;_++)M[_-1]=arguments[_];w[k].fn.apply(w[k].context,M)}}return!0},f.prototype.on=function(h,m,g){return u(this,h,m,g,!1)},f.prototype.once=function(h,m,g){return u(this,h,m,g,!0)},f.prototype.removeListener=function(h,m,g,y){var b=n?n+h:h;if(!this._events[b])return this;if(!m)return s(this,b),this;var A=this._events[b];if(A.fn)A.fn===m&&(!y||A.once)&&(!g||A.context===g)&&s(this,b);else{for(var S=0,w=[],j=A.length;S<j;S++)(A[S].fn!==m||y&&!A[S].once||g&&A[S].context!==g)&&w.push(A[S]);w.length?this._events[b]=w.length===1?w[0]:w:s(this,b)}return this},f.prototype.removeAllListeners=function(h){var m;return h?(m=n?n+h:h,this._events[m]&&s(this,m)):(this._events=new a,this._eventsCount=0),this},f.prototype.off=f.prototype.removeListener,f.prototype.addListener=f.prototype.on,f.prefixed=n,f.EventEmitter=f,e.exports=f})(Pm)),Pm.exports}var p$=h$();const m$=yi(p$);var su=new m$,zg="recharts.syncEvent.tooltip",I2="recharts.syncEvent.brush";function g$(e,t){if(t){var n=Number.parseInt(t,10);if(!tr(n))return e?.[n]}}var v$={chartName:"",tooltipPayloadSearcher:void 0,eventEmitter:void 0,defaultTooltipEventType:"axis"},tC=En({name:"options",initialState:v$,reducers:{createEventEmitter:e=>{e.eventEmitter==null&&(e.eventEmitter=Symbol("rechartsEventEmitter"))}}}),y$=tC.reducer,{createEventEmitter:b$}=tC.actions;function x$(e){return e.tooltip.syncInteraction}var w$={chartData:void 0,computedData:void 0,dataStartIndex:0,dataEndIndex:0},nC=En({name:"chartData",initialState:w$,reducers:{setChartData(e,t){if(e.chartData=t.payload,t.payload==null){e.dataStartIndex=0,e.dataEndIndex=0;return}t.payload.length>0&&e.dataEndIndex!==t.payload.length-1&&(e.dataEndIndex=t.payload.length-1)},setComputedData(e,t){e.computedData=t.payload},setDataStartEndIndexes(e,t){var{startIndex:n,endIndex:a}=t.payload;n!=null&&(e.dataStartIndex=n),a!=null&&(e.dataEndIndex=a)}}}),{setChartData:q2,setDataStartEndIndexes:S$,setComputedData:wG}=nC.actions,A$=nC.reducer,E$=["x","y"];function H2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function fo(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?H2(Object(n),!0).forEach(function(a){O$(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):H2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function O$(e,t,n){return(t=T$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function T$(e){var t=j$(e,"string");return typeof t=="symbol"?t:t+""}function j$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function C$(e,t){if(e==null)return{};var n,a,o=M$(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function M$(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var rC=()=>{};function k$(){var e=ve(Jv),t=ve(e0),n=Xt(),a=ve($T),o=ve(Wr),u=Ov(),s=Af(),f=ve(d=>d.rootProps.className);x.useEffect(()=>{if(e==null)return rC;var d=(h,m,g)=>{if(t!==g&&e===h){if(a==="index"){var y;if(s&&m!==null&&m!==void 0&&(y=m.payload)!==null&&y!==void 0&&y.coordinate&&m.payload.sourceViewBox){var b=m.payload.coordinate,{x:A,y:S}=b,w=C$(b,E$),{x:j,y:M,width:k,height:P}=m.payload.sourceViewBox,_=fo(fo({},w),{},{x:s.x+(k?(A-j)/k:0)*s.width,y:s.y+(P?(S-M)/P:0)*s.height});n(fo(fo({},m),{},{payload:fo(fo({},m.payload),{},{coordinate:_})}))}else n(m);return}if(o!=null){var L;if(typeof a=="function"){var Y={activeTooltipIndex:m.payload.index==null?void 0:Number(m.payload.index),isTooltipActive:m.payload.active,activeIndex:m.payload.index==null?void 0:Number(m.payload.index),activeLabel:m.payload.label,activeDataKey:m.payload.dataKey,activeCoordinate:m.payload.coordinate},Q=a(o,Y);L=o[Q]}else a==="value"&&(L=o.find($=>String($.value)===m.payload.label));var{coordinate:W}=m.payload;if(L==null||m.payload.active===!1||W==null||s==null){n(kg({active:!1,coordinate:void 0,dataKey:void 0,index:null,label:void 0,sourceViewBox:void 0}));return}var{x:le,y:te}=W,ae=Math.min(le,s.x+s.width),ue=Math.min(te,s.y+s.height),ge={x:u==="horizontal"?L.coordinate:ae,y:u==="horizontal"?ue:L.coordinate},ye=kg({active:m.payload.active,coordinate:ge,dataKey:m.payload.dataKey,index:String(L.index),label:m.payload.label,sourceViewBox:m.payload.sourceViewBox});n(ye)}}};return su.on(zg,d),()=>{su.off(zg,d)}},[f,n,t,e,a,o,u,s])}function D$(){var e=ve(Jv),t=ve(e0),n=Xt();x.useEffect(()=>{if(e==null)return rC;var a=(o,u,s)=>{t!==s&&e===o&&n(S$(u))};return su.on(I2,a),()=>{su.off(I2,a)}},[n,t,e])}function _$(){var e=Xt();x.useEffect(()=>{e(b$())},[e]),k$(),D$()}function z$(e,t,n,a,o,u){var s=ve(b=>n$(b,e,t)),f=ve(e0),d=ve(Jv),h=ve($T),m=ve(x$),g=m?.active,y=Af();x.useEffect(()=>{if(!g&&d!=null&&f!=null){var b=kg({active:u,coordinate:n,dataKey:s,index:o,label:typeof a=="number"?String(a):a,sourceViewBox:y});su.emit(zg,d,b,f)}},[g,n,s,o,a,f,d,h,u,y])}function Y2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function G2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Y2(Object(n),!0).forEach(function(a){P$(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Y2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function P$(e,t,n){return(t=N$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function N$(e){var t=R$(e,"string");return typeof t=="symbol"?t:t+""}function R$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function L$(e){return e.dataKey}function $$(e,t){return x.isValidElement(e)?x.cloneElement(e,t):typeof e=="function"?x.createElement(e,t):x.createElement(Z8,t)}var K2=[],U$={allowEscapeViewBox:{x:!1,y:!1},animationDuration:400,animationEasing:"ease",axisId:0,contentStyle:{},cursor:!0,filterNull:!0,isAnimationActive:!ko.isSsr,itemSorter:"name",itemStyle:{},labelStyle:{},offset:10,reverseDirection:{x:!1,y:!1},separator:" : ",trigger:"hover",useTranslate3d:!1,wrapperStyle:{}};function B$(e){var t=qn(e,U$),{active:n,allowEscapeViewBox:a,animationDuration:o,animationEasing:u,content:s,filterNull:f,isAnimationActive:d,offset:h,payloadUniqBy:m,position:g,reverseDirection:y,useTranslate3d:b,wrapperStyle:A,cursor:S,shared:w,trigger:j,defaultIndex:M,portal:k,axisId:P}=t,_=Xt(),L=typeof M=="number"?String(M):M;x.useEffect(()=>{_(o9({shared:w,trigger:j,axisId:P,active:n,defaultIndex:L}))},[_,w,j,P,n,L]);var Y=Af(),Q=zO(),W=t9(w),{activeIndex:le,isActive:te}=ve(Be=>i$(Be,W,j,L)),ae=ve(Be=>a$(Be,W,j,L)),ue=ve(Be=>Jj(Be,W,j,L)),ge=ve(Be=>r$(Be,W,j,L)),ye=ae,$=d$(),X=n??te,[oe,fe]=qz([ye,X]),Se=W==="axis"?ue:void 0;z$(W,j,ge,Se,le,X);var Re=k??$;if(Re==null)return null;var Oe=ye??K2;X||(Oe=K2),f&&Oe.length&&(Oe=pz(ye.filter(Be=>Be.value!=null&&(Be.hide!==!0||t.includeHidden)),m,L$));var je=Oe.length>0,qe=x.createElement(nN,{allowEscapeViewBox:a,animationDuration:o,animationEasing:u,isAnimationActive:d,active:X,coordinate:ge,hasPayload:je,offset:h,position:g,reverseDirection:y,useTranslate3d:b,viewBox:Y,wrapperStyle:A,lastBoundingBox:oe,innerRef:fe,hasPortalFromProps:!!k},$$(s,G2(G2({},t),{},{payload:Oe,label:Se,active:X,coordinate:ge,accessibilityLayer:Q})));return x.createElement(x.Fragment,null,e4.createPortal(qe,Re),X&&x.createElement(f$,{cursor:S,tooltipEventType:W,coordinate:ge,payload:ye,index:le}))}function I$(e,t,n){return(t=q$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function q$(e){var t=H$(e,"string");return typeof t=="symbol"?t:t+""}function H$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class Y${constructor(t){I$(this,"cache",new Map),this.maxSize=t}get(t){var n=this.cache.get(t);return n!==void 0&&(this.cache.delete(t),this.cache.set(t,n)),n}set(t,n){if(this.cache.has(t))this.cache.delete(t);else if(this.cache.size>=this.maxSize){var a=this.cache.keys().next().value;this.cache.delete(a)}this.cache.set(t,n)}clear(){this.cache.clear()}size(){return this.cache.size}}function X2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function G$(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?X2(Object(n),!0).forEach(function(a){K$(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):X2(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function K$(e,t,n){return(t=X$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function X$(e){var t=V$(e,"string");return typeof t=="symbol"?t:t+""}function V$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Z$={cacheSize:2e3,enableCache:!0},aC=G$({},Z$),V2=new Y$(aC.cacheSize),Q$={position:"absolute",top:"-20000px",left:0,padding:0,margin:0,border:"none",whiteSpace:"pre"},Z2="recharts_measurement_span";function F$(e,t){var n=t.fontSize||"",a=t.fontFamily||"",o=t.fontWeight||"",u=t.fontStyle||"",s=t.letterSpacing||"",f=t.textTransform||"";return"".concat(e,"|").concat(n,"|").concat(a,"|").concat(o,"|").concat(u,"|").concat(s,"|").concat(f)}var Q2=(e,t)=>{try{var n=document.getElementById(Z2);n||(n=document.createElement("span"),n.setAttribute("id",Z2),n.setAttribute("aria-hidden","true"),document.body.appendChild(n)),Object.assign(n.style,Q$,t),n.textContent="".concat(e);var a=n.getBoundingClientRect();return{width:a.width,height:a.height}}catch{return{width:0,height:0}}},Wl=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t==null||ko.isSsr)return{width:0,height:0};if(!aC.enableCache)return Q2(t,n);var a=F$(t,n),o=V2.get(a);if(o)return o;var u=Q2(t,n);return V2.set(a,u),u},F2=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,W2=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,W$=/^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,J$=/(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,iC={cm:96/2.54,mm:96/25.4,pt:96/72,pc:96/6,in:96,Q:96/(2.54*40),px:1},eU=Object.keys(iC),po="NaN";function tU(e,t){return e*iC[t]}class on{static parse(t){var n,[,a,o]=(n=J$.exec(t))!==null&&n!==void 0?n:[];return new on(parseFloat(a),o??"")}constructor(t,n){this.num=t,this.unit=n,this.num=t,this.unit=n,tr(t)&&(this.unit=""),n!==""&&!W$.test(n)&&(this.num=NaN,this.unit=""),eU.includes(n)&&(this.num=tU(t,n),this.unit="px")}add(t){return this.unit!==t.unit?new on(NaN,""):new on(this.num+t.num,this.unit)}subtract(t){return this.unit!==t.unit?new on(NaN,""):new on(this.num-t.num,this.unit)}multiply(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new on(NaN,""):new on(this.num*t.num,this.unit||t.unit)}divide(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new on(NaN,""):new on(this.num/t.num,this.unit||t.unit)}toString(){return"".concat(this.num).concat(this.unit)}isNaN(){return tr(this.num)}}function oC(e){if(e.includes(po))return po;for(var t=e;t.includes("*")||t.includes("/");){var n,[,a,o,u]=(n=F2.exec(t))!==null&&n!==void 0?n:[],s=on.parse(a??""),f=on.parse(u??""),d=o==="*"?s.multiply(f):s.divide(f);if(d.isNaN())return po;t=t.replace(F2,d.toString())}for(;t.includes("+")||/.-\d+(?:\.\d+)?/.test(t);){var h,[,m,g,y]=(h=W2.exec(t))!==null&&h!==void 0?h:[],b=on.parse(m??""),A=on.parse(y??""),S=g==="+"?b.add(A):b.subtract(A);if(S.isNaN())return po;t=t.replace(W2,S.toString())}return t}var J2=/\(([^()]*)\)/;function nU(e){for(var t=e,n;(n=J2.exec(t))!=null;){var[,a]=n;t=t.replace(J2,oC(a))}return t}function rU(e){var t=e.replace(/\s+/g,"");return t=nU(t),t=oC(t),t}function aU(e){try{return rU(e)}catch{return po}}function Nm(e){var t=aU(e.slice(5,-1));return t===po?"":t}var iU=["x","y","lineHeight","capHeight","scaleToFit","textAnchor","verticalAnchor","fill"],oU=["dx","dy","angle","className","breakAll"];function Pg(){return Pg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Pg.apply(null,arguments)}function eA(e,t){if(e==null)return{};var n,a,o=lU(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function lU(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var lC=/[ \f\n\r\t\v\u2028\u2029]+/,uC=e=>{var{children:t,breakAll:n,style:a}=e;try{var o=[];kt(t)||(n?o=t.toString().split(""):o=t.toString().split(lC));var u=o.map(f=>({word:f,width:Wl(f,a).width})),s=n?0:Wl(" ",a).width;return{wordsWithComputedWidth:u,spaceWidth:s}}catch{return null}},uU=(e,t,n,a,o)=>{var{maxLines:u,children:s,style:f,breakAll:d}=e,h=we(u),m=s,g=function(){var te=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];return te.reduce((ae,ue)=>{var{word:ge,width:ye}=ue,$=ae[ae.length-1];if($&&(a==null||o||$.width+ye+n<Number(a)))$.words.push(ge),$.width+=ye+n;else{var X={words:[ge],width:ye};ae.push(X)}return ae},[])},y=g(t),b=le=>le.reduce((te,ae)=>te.width>ae.width?te:ae);if(!h||o)return y;var A=y.length>u||b(y).width>Number(a);if(!A)return y;for(var S="…",w=le=>{var te=m.slice(0,le),ae=uC({breakAll:d,style:f,children:te+S}).wordsWithComputedWidth,ue=g(ae),ge=ue.length>u||b(ue).width>Number(a);return[ge,ue]},j=0,M=m.length-1,k=0,P;j<=M&&k<=m.length-1;){var _=Math.floor((j+M)/2),L=_-1,[Y,Q]=w(L),[W]=w(_);if(!Y&&!W&&(j=_+1),Y&&W&&(M=_-1),!Y&&W){P=Q;break}k++}return P||y},tA=e=>{var t=kt(e)?[]:e.toString().split(lC);return[{words:t}]},cU=e=>{var{width:t,scaleToFit:n,children:a,style:o,breakAll:u,maxLines:s}=e;if((t||n)&&!ko.isSsr){var f,d,h=uC({breakAll:u,children:a,style:o});if(h){var{wordsWithComputedWidth:m,spaceWidth:g}=h;f=m,d=g}else return tA(a);return uU({breakAll:u,children:a,maxLines:s,style:o},f,d,t,n)}return tA(a)},nA="#808080",A0=x.forwardRef((e,t)=>{var{x:n=0,y:a=0,lineHeight:o="1em",capHeight:u="0.71em",scaleToFit:s=!1,textAnchor:f="start",verticalAnchor:d="end",fill:h=nA}=e,m=eA(e,iU),g=x.useMemo(()=>cU({breakAll:m.breakAll,children:m.children,maxLines:m.maxLines,scaleToFit:s,style:m.style,width:m.width}),[m.breakAll,m.children,m.maxLines,s,m.style,m.width]),{dx:y,dy:b,angle:A,className:S,breakAll:w}=m,j=eA(m,oU);if(!hr(n)||!hr(a)||g.length===0)return null;var M=n+(we(y)?y:0),k=a+(we(b)?b:0),P;switch(d){case"start":P=Nm("calc(".concat(u,")"));break;case"middle":P=Nm("calc(".concat((g.length-1)/2," * -").concat(o," + (").concat(u," / 2))"));break;default:P=Nm("calc(".concat(g.length-1," * -").concat(o,")"));break}var _=[];if(s){var L=g[0].width,{width:Y}=m;_.push("scale(".concat(we(Y)?Y/L:1,")"))}return A&&_.push("rotate(".concat(A,", ").concat(M,", ").concat(k,")")),_.length&&(j.transform=_.join(" ")),x.createElement("text",Pg({},Un(j),{ref:t,x:M,y:k,className:nt("recharts-text",S),textAnchor:f,fill:h.includes("url")?nA:h}),g.map((Q,W)=>{var le=Q.words.join(w?"":" ");return x.createElement("tspan",{x:M,dy:W===0?P:o,key:"".concat(le,"-").concat(W)},le)}))});A0.displayName="Text";var sU=["labelRef"];function fU(e,t){if(e==null)return{};var n,a,o=dU(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function dU(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function rA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function ht(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?rA(Object(n),!0).forEach(function(a){hU(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):rA(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function hU(e,t,n){return(t=pU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function pU(e){var t=mU(e,"string");return typeof t=="symbol"?t:t+""}function mU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Pr(){return Pr=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Pr.apply(null,arguments)}var cC=x.createContext(null),gU=e=>{var{x:t,y:n,width:a,height:o,children:u}=e,s=x.useMemo(()=>({x:t,y:n,width:a,height:o}),[t,n,a,o]);return x.createElement(cC.Provider,{value:s},u)},sC=()=>{var e=x.useContext(cC),t=Af();return e||t},vU=x.createContext(null),yU=()=>{var e=x.useContext(vU),t=ve(HT);return e||t},bU=e=>{var{value:t,formatter:n}=e,a=kt(e.children)?t:e.children;return typeof n=="function"?n(a):a},E0=e=>e!=null&&typeof e=="function",xU=(e,t)=>{var n=Ln(t-e),a=Math.min(Math.abs(t-e),360);return n*a},wU=(e,t,n,a,o)=>{var{offset:u,className:s}=e,{cx:f,cy:d,innerRadius:h,outerRadius:m,startAngle:g,endAngle:y,clockWise:b}=o,A=(h+m)/2,S=xU(g,y),w=S>=0?1:-1,j,M;switch(t){case"insideStart":j=g+w*u,M=b;break;case"insideEnd":j=y-w*u,M=!b;break;case"end":j=y+w*u,M=b;break;default:throw new Error("Unsupported position ".concat(t))}M=S<=0?M:!M;var k=Bt(f,d,A,j),P=Bt(f,d,A,j+(M?1:-1)*359),_="M".concat(k.x,",").concat(k.y,`
    A`).concat(A,",").concat(A,",0,1,").concat(M?0:1,`,
    `).concat(P.x,",").concat(P.y),L=kt(e.id)?eu("recharts-radial-line-"):e.id;return x.createElement("text",Pr({},a,{dominantBaseline:"central",className:nt("recharts-radial-bar-label",s)}),x.createElement("defs",null,x.createElement("path",{id:L,d:_})),x.createElement("textPath",{xlinkHref:"#".concat(L)},n))},SU=(e,t,n)=>{var{cx:a,cy:o,innerRadius:u,outerRadius:s,startAngle:f,endAngle:d}=e,h=(f+d)/2;if(n==="outside"){var{x:m,y:g}=Bt(a,o,s+t,h);return{x:m,y:g,textAnchor:m>=a?"start":"end",verticalAnchor:"middle"}}if(n==="center")return{x:a,y:o,textAnchor:"middle",verticalAnchor:"middle"};if(n==="centerTop")return{x:a,y:o,textAnchor:"middle",verticalAnchor:"start"};if(n==="centerBottom")return{x:a,y:o,textAnchor:"middle",verticalAnchor:"end"};var y=(u+s)/2,{x:b,y:A}=Bt(a,o,y,h);return{x:b,y:A,textAnchor:"middle",verticalAnchor:"middle"}},fC=e=>"cx"in e&&we(e.cx),AU=(e,t)=>{var{parentViewBox:n,offset:a,position:o}=e,u;n!=null&&!fC(n)&&(u=n);var{x:s,y:f,width:d,height:h}=t,m=h>=0?1:-1,g=m*a,y=m>0?"end":"start",b=m>0?"start":"end",A=d>=0?1:-1,S=A*a,w=A>0?"end":"start",j=A>0?"start":"end";if(o==="top"){var M={x:s+d/2,y:f-m*a,textAnchor:"middle",verticalAnchor:y};return ht(ht({},M),u?{height:Math.max(f-u.y,0),width:d}:{})}if(o==="bottom"){var k={x:s+d/2,y:f+h+g,textAnchor:"middle",verticalAnchor:b};return ht(ht({},k),u?{height:Math.max(u.y+u.height-(f+h),0),width:d}:{})}if(o==="left"){var P={x:s-S,y:f+h/2,textAnchor:w,verticalAnchor:"middle"};return ht(ht({},P),u?{width:Math.max(P.x-u.x,0),height:h}:{})}if(o==="right"){var _={x:s+d+S,y:f+h/2,textAnchor:j,verticalAnchor:"middle"};return ht(ht({},_),u?{width:Math.max(u.x+u.width-_.x,0),height:h}:{})}var L=u?{width:d,height:h}:{};return o==="insideLeft"?ht({x:s+S,y:f+h/2,textAnchor:j,verticalAnchor:"middle"},L):o==="insideRight"?ht({x:s+d-S,y:f+h/2,textAnchor:w,verticalAnchor:"middle"},L):o==="insideTop"?ht({x:s+d/2,y:f+g,textAnchor:"middle",verticalAnchor:b},L):o==="insideBottom"?ht({x:s+d/2,y:f+h-g,textAnchor:"middle",verticalAnchor:y},L):o==="insideTopLeft"?ht({x:s+S,y:f+g,textAnchor:j,verticalAnchor:b},L):o==="insideTopRight"?ht({x:s+d-S,y:f+g,textAnchor:w,verticalAnchor:b},L):o==="insideBottomLeft"?ht({x:s+S,y:f+h-g,textAnchor:j,verticalAnchor:y},L):o==="insideBottomRight"?ht({x:s+d-S,y:f+h-g,textAnchor:w,verticalAnchor:y},L):o&&typeof o=="object"&&(we(o.x)||qr(o.x))&&(we(o.y)||qr(o.y))?ht({x:s+Da(o.x,d),y:f+Da(o.y,h),textAnchor:"end",verticalAnchor:"end"},L):ht({x:s+d/2,y:f+h/2,textAnchor:"middle",verticalAnchor:"middle"},L)},EU={offset:5};function Ta(e){var t=qn(e,EU),{viewBox:n,position:a,value:o,children:u,content:s,className:f="",textBreakAll:d,labelRef:h}=t,m=yU(),g=sC(),y=a==="center"?g:m??g,b=n||y;if(!b||kt(o)&&kt(u)&&!x.isValidElement(s)&&typeof s!="function")return null;var A=ht(ht({},t),{},{viewBox:b});if(x.isValidElement(s)){var{labelRef:S}=A,w=fU(A,sU);return x.cloneElement(s,w)}var j;if(typeof s=="function"){if(j=x.createElement(s,A),x.isValidElement(j))return j}else j=bU(t);var M=fC(b),k=Un(t);if(M&&(a==="insideStart"||a==="insideEnd"||a==="end"))return wU(t,a,j,k,b);var P=M?SU(b,t.offset,t.position):AU(t,b);return x.createElement(A0,Pr({ref:h,className:nt("recharts-label",f)},k,P,{breakAll:d}),j)}Ta.displayName="Label";var OU=(e,t,n)=>{if(!e)return null;var a={viewBox:t,labelRef:n};return e===!0?x.createElement(Ta,Pr({key:"label-implicit"},a)):hr(e)?x.createElement(Ta,Pr({key:"label-implicit",value:e},a)):x.isValidElement(e)?e.type===Ta?x.cloneElement(e,ht({key:"label-implicit"},a)):x.createElement(Ta,Pr({key:"label-implicit",content:e},a)):E0(e)?x.createElement(Ta,Pr({key:"label-implicit",content:e},a)):e&&typeof e=="object"?x.createElement(Ta,Pr({},e,{key:"label-implicit"},a)):null};function TU(e){var{label:t,labelRef:n}=e,a=sC();return OU(t,a,n)||null}var Rm={},Lm={},aA;function jU(){return aA||(aA=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n[n.length-1]}e.last=t})(Lm)),Lm}var $m={},iA;function CU(){return iA||(iA=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Array.isArray(n)?n:Array.from(n)}e.toArray=t})($m)),$m}var oA;function MU(){return oA||(oA=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=jU(),n=CU(),a=mv();function o(u){if(a.isArrayLike(u))return t.last(n.toArray(u))}e.last=o})(Rm)),Rm}var Um,lA;function kU(){return lA||(lA=1,Um=MU().last),Um}var DU=kU();const _U=yi(DU);var zU=["valueAccessor"],PU=["dataKey","clockWise","id","textBreakAll"];function Zs(){return Zs=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Zs.apply(null,arguments)}function uA(e,t){if(e==null)return{};var n,a,o=NU(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function NU(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var RU=e=>Array.isArray(e.value)?_U(e.value):e.value,dC=x.createContext(void 0),LU=dC.Provider,hC=x.createContext(void 0);hC.Provider;function $U(){return x.useContext(dC)}function UU(){return x.useContext(hC)}function ys(e){var{valueAccessor:t=RU}=e,n=uA(e,zU),{dataKey:a,clockWise:o,id:u,textBreakAll:s}=n,f=uA(n,PU),d=$U(),h=UU(),m=d||h;return!m||!m.length?null:x.createElement(Mo,{className:"recharts-label-list"},m.map((g,y)=>{var b,A=kt(a)?t(g,y):Ft(g&&g.payload,a),S=kt(u)?{}:{id:"".concat(u,"-").concat(y)};return x.createElement(Ta,Zs({key:"label-".concat(y)},Un(g),f,S,{fill:(b=n.fill)!==null&&b!==void 0?b:g.fill,parentViewBox:g.parentViewBox,value:A,textBreakAll:s,viewBox:g.viewBox,index:y}))}))}ys.displayName="LabelList";function BU(e){var{label:t}=e;return t?t===!0?x.createElement(ys,{key:"labelList-implicit"}):x.isValidElement(t)||E0(t)?x.createElement(ys,{key:"labelList-implicit",content:t}):typeof t=="object"?x.createElement(ys,Zs({key:"labelList-implicit"},t,{type:String(t.type)})):null:null}function Ng(){return Ng=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Ng.apply(null,arguments)}var pC=e=>{var{cx:t,cy:n,r:a,className:o}=e,u=nt("recharts-dot",o);return t===+t&&n===+n&&a===+a?x.createElement("circle",Ng({},dr(e),pv(e),{className:u,cx:t,cy:n,r:a})):null},IU={radiusAxis:{},angleAxis:{}},mC=En({name:"polarAxis",initialState:IU,reducers:{addRadiusAxis(e,t){e.radiusAxis[t.payload.id]=t.payload},removeRadiusAxis(e,t){delete e.radiusAxis[t.payload.id]},addAngleAxis(e,t){e.angleAxis[t.payload.id]=t.payload},removeAngleAxis(e,t){delete e.angleAxis[t.payload.id]}}}),{addRadiusAxis:SG,removeRadiusAxis:AG,addAngleAxis:EG,removeAngleAxis:OG}=mC.actions,qU=mC.reducer,gC=e=>e&&typeof e=="object"&&"clipDot"in e?!!e.clipDot:!0;function HU(e){var{fn:t,args:n}=e,a=Xt(),o=On();return x.useLayoutEffect(()=>{if(!o){var u=t(n);return a(a9(u)),()=>{a(i9(u))}}},[t,n,a,o]),null}var YU=()=>{};function GU(e){var{legendPayload:t}=e,n=Xt(),a=On();return x.useLayoutEffect(()=>a?YU:(n(q8(t)),()=>{n(H8(t))}),[n,a,t]),null}var Bm,KU=()=>{var[e]=x.useState(()=>eu("uid-"));return e},XU=(Bm=ok.useId)!==null&&Bm!==void 0?Bm:KU;function VU(e,t){var n=XU();return t||(e?"".concat(e,"-").concat(n):n)}var ZU=x.createContext(void 0),QU=e=>{var{id:t,type:n,children:a}=e,o=VU("recharts-".concat(n),t);return x.createElement(ZU.Provider,{value:o},a(o))},FU={cartesianItems:[],polarItems:[]},vC=En({name:"graphicalItems",initialState:FU,reducers:{addCartesianGraphicalItem:{reducer(e,t){e.cartesianItems.push(t.payload)},prepare:Zt()},replaceCartesianGraphicalItem:{reducer(e,t){var{prev:n,next:a}=t.payload,o=$r(e).cartesianItems.indexOf(n);o>-1&&(e.cartesianItems[o]=a)},prepare:Zt()},removeCartesianGraphicalItem:{reducer(e,t){var n=$r(e).cartesianItems.indexOf(t.payload);n>-1&&e.cartesianItems.splice(n,1)},prepare:Zt()},addPolarGraphicalItem:{reducer(e,t){e.polarItems.push(t.payload)},prepare:Zt()},removePolarGraphicalItem:{reducer(e,t){var n=$r(e).polarItems.indexOf(t.payload);n>-1&&e.polarItems.splice(n,1)},prepare:Zt()}}}),{addCartesianGraphicalItem:WU,replaceCartesianGraphicalItem:JU,removeCartesianGraphicalItem:eB,addPolarGraphicalItem:TG,removePolarGraphicalItem:jG}=vC.actions,tB=vC.reducer;function nB(e){var t=Xt(),n=x.useRef(null);return x.useLayoutEffect(()=>{n.current===null?t(WU(e)):n.current!==e&&t(JU({prev:n.current,next:e})),n.current=e},[t,e]),x.useLayoutEffect(()=>()=>{n.current&&(t(eB(n.current)),n.current=null)},[t]),null}function cA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function sA(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?cA(Object(n),!0).forEach(function(a){rB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):cA(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function rB(e,t,n){return(t=aB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function aB(e){var t=iB(e,"string");return typeof t=="symbol"?t:t+""}function iB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var oB={xAxis:{},yAxis:{},zAxis:{}},yC=En({name:"cartesianAxis",initialState:oB,reducers:{addXAxis:{reducer(e,t){e.xAxis[t.payload.id]=t.payload},prepare:Zt()},removeXAxis:{reducer(e,t){delete e.xAxis[t.payload.id]},prepare:Zt()},addYAxis:{reducer(e,t){e.yAxis[t.payload.id]=t.payload},prepare:Zt()},removeYAxis:{reducer(e,t){delete e.yAxis[t.payload.id]},prepare:Zt()},addZAxis:{reducer(e,t){e.zAxis[t.payload.id]=t.payload},prepare:Zt()},removeZAxis:{reducer(e,t){delete e.zAxis[t.payload.id]},prepare:Zt()},updateYAxisWidth(e,t){var{id:n,width:a}=t.payload,o=e.yAxis[n];if(o){var u=o.widthHistory||[];if(u.length===3&&u[0]===u[2]&&a===u[1]&&a!==o.width&&Math.abs(a-u[0])<=1)return;var s=[...u,a].slice(-3);e.yAxis[n]=sA(sA({},e.yAxis[n]),{},{width:a,widthHistory:s})}}}}),{addXAxis:lB,removeXAxis:uB,addYAxis:cB,removeYAxis:sB,addZAxis:CG,removeZAxis:MG,updateYAxisWidth:fB}=yC.actions,dB=yC.reducer,hB=G([It],e=>{if(e)return{top:e.top,bottom:e.bottom,left:e.left,right:e.right}}),pB=G([hB,Xr,Vr],(e,t,n)=>{if(!(!e||t==null||n==null))return{x:e.left,y:e.top,width:Math.max(0,t-e.left-e.right),height:Math.max(0,n-e.top-e.bottom)}}),O0=()=>ve(pB),mB=()=>ve(V9);function fA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function dA(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?fA(Object(n),!0).forEach(function(a){gB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):fA(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function gB(e,t,n){return(t=vB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function vB(e){var t=yB(e,"string");return typeof t=="symbol"?t:t+""}function yB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var bB=e=>{var{point:t,childIndex:n,mainColor:a,activeDot:o,dataKey:u}=e;if(o===!1||t.x==null||t.y==null)return null;var s=dA(dA({index:n,dataKey:u,cx:t.x,cy:t.y,r:4,fill:a??"none",strokeWidth:2,stroke:"#fff",payload:t.payload,value:t.value},sf(o)),pv(o)),f;return x.isValidElement(o)?f=x.cloneElement(o,s):typeof o=="function"?f=o(s):f=x.createElement(pC,s),x.createElement(Mo,{className:"recharts-active-dot"},f)};function xB(e){var{points:t,mainColor:n,activeDot:a,itemDataKey:o}=e,u=ve(cu),s=mB();if(t==null||s==null)return null;var f=t.find(d=>s.includes(d.payload));return kt(f)?null:bB({point:f,childIndex:Number(u),mainColor:n,dataKey:o,activeDot:a})}var wB={},bC=En({name:"errorBars",initialState:wB,reducers:{addErrorBar:(e,t)=>{var{itemId:n,errorBar:a}=t.payload;e[n]||(e[n]=[]),e[n].push(a)},replaceErrorBar:(e,t)=>{var{itemId:n,prev:a,next:o}=t.payload;e[n]&&(e[n]=e[n].map(u=>u.dataKey===a.dataKey&&u.direction===a.direction?o:u))},removeErrorBar:(e,t)=>{var{itemId:n,errorBar:a}=t.payload;e[n]&&(e[n]=e[n].filter(o=>o.dataKey!==a.dataKey||o.direction!==a.direction))}}}),{addErrorBar:kG,replaceErrorBar:DG,removeErrorBar:_G}=bC.actions,SB=bC.reducer,AB=["children"];function EB(e,t){if(e==null)return{};var n,a,o=OB(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function OB(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var TB={data:[],xAxisId:"xAxis-0",yAxisId:"yAxis-0",dataPointFormatter:()=>({x:0,y:0,value:0}),errorBarOffset:0},jB=x.createContext(TB);function CB(e){var{children:t}=e,n=EB(e,AB);return x.createElement(jB.Provider,{value:n},t)}function xC(e,t){var n,a,o=ve(h=>Qr(h,e)),u=ve(h=>Fr(h,t)),s=(n=o?.allowDataOverflow)!==null&&n!==void 0?n:vn.allowDataOverflow,f=(a=u?.allowDataOverflow)!==null&&a!==void 0?a:yn.allowDataOverflow,d=s||f;return{needClip:d,needClipX:s,needClipY:f}}function MB(e){var{xAxisId:t,yAxisId:n,clipPathId:a}=e,o=O0(),{needClipX:u,needClipY:s,needClip:f}=xC(t,n);if(!f)return null;var{x:d,y:h,width:m,height:g}=o;return x.createElement("clipPath",{id:"clipPath-".concat(a)},x.createElement("rect",{x:u?d:d-m/2,y:s?h:h-g/2,width:u?m:m*2,height:s?g:g*2}))}var kB=e=>{var{chartData:t}=e,n=Xt(),a=On();return x.useEffect(()=>a?()=>{}:(n(q2(t)),()=>{n(q2(void 0))}),[t,n,a]),null},hA={x:0,y:0,width:0,height:0,padding:{top:0,right:0,bottom:0,left:0}},wC=En({name:"brush",initialState:hA,reducers:{setBrushSettings(e,t){return t.payload==null?hA:t.payload}}}),{setBrushSettings:zG}=wC.actions,DB=wC.reducer;function _B(e,t,n){return(t=zB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function zB(e){var t=PB(e,"string");return typeof t=="symbol"?t:t+""}function PB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class T0{static create(t){return new T0(t)}constructor(t){this.scale=t}get domain(){return this.scale.domain}get range(){return this.scale.range}get rangeMin(){return this.range()[0]}get rangeMax(){return this.range()[1]}get bandwidth(){return this.scale.bandwidth}apply(t){var{bandAware:n,position:a}=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t!==void 0){if(a)switch(a){case"start":return this.scale(t);case"middle":{var o=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+o}case"end":{var u=this.bandwidth?this.bandwidth():0;return this.scale(t)+u}default:return this.scale(t)}if(n){var s=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+s}return this.scale(t)}}isInRange(t){var n=this.range(),a=n[0],o=n[n.length-1];return a<=o?t>=a&&t<=o:t>=o&&t<=a}}_B(T0,"EPS",1e-4);function NB(e){return(e%180+180)%180}var RB=function(t){var{width:n,height:a}=t,o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,u=NB(o),s=u*Math.PI/180,f=Math.atan(a/n),d=s>f&&s<Math.PI-f?a/Math.sin(s):n/Math.cos(s);return Math.abs(d)},LB={dots:[],areas:[],lines:[]},SC=En({name:"referenceElements",initialState:LB,reducers:{addDot:(e,t)=>{e.dots.push(t.payload)},removeDot:(e,t)=>{var n=$r(e).dots.findIndex(a=>a===t.payload);n!==-1&&e.dots.splice(n,1)},addArea:(e,t)=>{e.areas.push(t.payload)},removeArea:(e,t)=>{var n=$r(e).areas.findIndex(a=>a===t.payload);n!==-1&&e.areas.splice(n,1)},addLine:(e,t)=>{e.lines.push(t.payload)},removeLine:(e,t)=>{var n=$r(e).lines.findIndex(a=>a===t.payload);n!==-1&&e.lines.splice(n,1)}}}),{addDot:PG,removeDot:NG,addArea:RG,removeArea:LG,addLine:$G,removeLine:UG}=SC.actions,$B=SC.reducer,UB=x.createContext(void 0),BB=e=>{var{children:t}=e,[n]=x.useState("".concat(eu("recharts"),"-clip")),a=O0();if(a==null)return null;var{x:o,y:u,width:s,height:f}=a;return x.createElement(UB.Provider,{value:n},x.createElement("defs",null,x.createElement("clipPath",{id:n},x.createElement("rect",{x:o,y:u,height:f,width:s}))),t)};function Oo(e,t){for(var n in e)if({}.hasOwnProperty.call(e,n)&&(!{}.hasOwnProperty.call(t,n)||e[n]!==t[n]))return!1;for(var a in t)if({}.hasOwnProperty.call(t,a)&&!{}.hasOwnProperty.call(e,a))return!1;return!0}function AC(e,t,n){if(t<1)return[];if(t===1&&n===void 0)return e;for(var a=[],o=0;o<e.length;o+=t)a.push(e[o]);return a}function IB(e,t,n){var a={width:e.width+t.width,height:e.height+t.height};return RB(a,n)}function qB(e,t,n){var a=n==="width",{x:o,y:u,width:s,height:f}=e;return t===1?{start:a?o:u,end:a?o+s:u+f}:{start:a?o+s:u+f,end:a?o:u}}function Qs(e,t,n,a,o){if(e*t<e*a||e*t>e*o)return!1;var u=n();return e*(t-e*u/2-a)>=0&&e*(t+e*u/2-o)<=0}function HB(e,t){return AC(e,t+1)}function YB(e,t,n,a,o){for(var u=(a||[]).slice(),{start:s,end:f}=t,d=0,h=1,m=s,g=function(){var A=a?.[d];if(A===void 0)return{v:AC(a,h)};var S=d,w,j=()=>(w===void 0&&(w=n(A,S)),w),M=A.coordinate,k=d===0||Qs(e,M,j,m,f);k||(d=0,m=s,h+=1),k&&(m=M+e*(j()/2+o),d+=h)},y;h<=u.length;)if(y=g(),y)return y.v;return[]}function pA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Gt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?pA(Object(n),!0).forEach(function(a){GB(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):pA(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function GB(e,t,n){return(t=KB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function KB(e){var t=XB(e,"string");return typeof t=="symbol"?t:t+""}function XB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function VB(e,t,n,a,o){for(var u=(a||[]).slice(),s=u.length,{start:f}=t,{end:d}=t,h=function(y){var b=u[y],A,S=()=>(A===void 0&&(A=n(b,y)),A);if(y===s-1){var w=e*(b.coordinate+e*S()/2-d);u[y]=b=Gt(Gt({},b),{},{tickCoord:w>0?b.coordinate-w*e:b.coordinate})}else u[y]=b=Gt(Gt({},b),{},{tickCoord:b.coordinate});var j=Qs(e,b.tickCoord,S,f,d);j&&(d=b.tickCoord-e*(S()/2+o),u[y]=Gt(Gt({},b),{},{isShow:!0}))},m=s-1;m>=0;m--)h(m);return u}function ZB(e,t,n,a,o,u){var s=(a||[]).slice(),f=s.length,{start:d,end:h}=t;if(u){var m=a[f-1],g=n(m,f-1),y=e*(m.coordinate+e*g/2-h);s[f-1]=m=Gt(Gt({},m),{},{tickCoord:y>0?m.coordinate-y*e:m.coordinate});var b=Qs(e,m.tickCoord,()=>g,d,h);b&&(h=m.tickCoord-e*(g/2+o),s[f-1]=Gt(Gt({},m),{},{isShow:!0}))}for(var A=u?f-1:f,S=function(M){var k=s[M],P,_=()=>(P===void 0&&(P=n(k,M)),P);if(M===0){var L=e*(k.coordinate-e*_()/2-d);s[M]=k=Gt(Gt({},k),{},{tickCoord:L<0?k.coordinate-L*e:k.coordinate})}else s[M]=k=Gt(Gt({},k),{},{tickCoord:k.coordinate});var Y=Qs(e,k.tickCoord,_,d,h);Y&&(d=k.tickCoord+e*(_()/2+o),s[M]=Gt(Gt({},k),{},{isShow:!0}))},w=0;w<A;w++)S(w);return s}function j0(e,t,n){var{tick:a,ticks:o,viewBox:u,minTickGap:s,orientation:f,interval:d,tickFormatter:h,unit:m,angle:g}=e;if(!o||!o.length||!a)return[];if(we(d)||ko.isSsr){var y;return(y=HB(o,we(d)?d:0))!==null&&y!==void 0?y:[]}var b=[],A=f==="top"||f==="bottom"?"width":"height",S=m&&A==="width"?Wl(m,{fontSize:t,letterSpacing:n}):{width:0,height:0},w=(k,P)=>{var _=typeof h=="function"?h(k.value,P):k.value;return A==="width"?IB(Wl(_,{fontSize:t,letterSpacing:n}),S,g):Wl(_,{fontSize:t,letterSpacing:n})[A]},j=o.length>=2?Ln(o[1].coordinate-o[0].coordinate):1,M=qB(u,j,A);return d==="equidistantPreserveStart"?YB(j,M,w,o,s):(d==="preserveStart"||d==="preserveStartEnd"?b=ZB(j,M,w,o,s,d==="preserveStartEnd"):b=VB(j,M,w,o,s),b.filter(k=>k.isShow))}var QB=e=>{var{ticks:t,label:n,labelGapWithTick:a=5,tickSize:o=0,tickMargin:u=0}=e,s=0;if(t){Array.from(t).forEach(m=>{if(m){var g=m.getBoundingClientRect();g.width>s&&(s=g.width)}});var f=n?n.getBoundingClientRect().width:0,d=o+u,h=s+d+f+(n?a:0);return Math.round(h)}return 0},FB=["axisLine","width","height","className","hide","ticks"],WB=["viewBox"],JB=["viewBox"];function Rg(e,t){if(e==null)return{};var n,a,o=eI(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function eI(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function mi(){return mi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},mi.apply(null,arguments)}function mA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function xt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?mA(Object(n),!0).forEach(function(a){tI(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):mA(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function tI(e,t,n){return(t=nI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function nI(e){var t=rI(e,"string");return typeof t=="symbol"?t:t+""}function rI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var C0={x:0,y:0,width:0,height:0,viewBox:{x:0,y:0,width:0,height:0},orientation:"bottom",ticks:[],stroke:"#666",tickLine:!0,axisLine:!0,tick:!0,mirror:!1,minTickGap:5,tickSize:6,tickMargin:2,interval:"preserveEnd"};function aI(e){var{x:t,y:n,width:a,height:o,orientation:u,mirror:s,axisLine:f,otherSvgProps:d}=e;if(!f)return null;var h=xt(xt(xt({},d),dr(f)),{},{fill:"none"});if(u==="top"||u==="bottom"){var m=+(u==="top"&&!s||u==="bottom"&&s);h=xt(xt({},h),{},{x1:t,y1:n+m*o,x2:t+a,y2:n+m*o})}else{var g=+(u==="left"&&!s||u==="right"&&s);h=xt(xt({},h),{},{x1:t+g*a,y1:n,x2:t+g*a,y2:n+o})}return x.createElement("line",mi({},h,{className:nt("recharts-cartesian-axis-line",hf(f,"className"))}))}function iI(e,t,n,a,o,u,s,f,d){var h,m,g,y,b,A,S=f?-1:1,w=e.tickSize||s,j=we(e.tickCoord)?e.tickCoord:e.coordinate;switch(u){case"top":h=m=e.coordinate,y=n+ +!f*o,g=y-S*w,A=g-S*d,b=j;break;case"left":g=y=e.coordinate,m=t+ +!f*a,h=m-S*w,b=h-S*d,A=j;break;case"right":g=y=e.coordinate,m=t+ +f*a,h=m+S*w,b=h+S*d,A=j;break;default:h=m=e.coordinate,y=n+ +f*o,g=y+S*w,A=g+S*d,b=j;break}return{line:{x1:h,y1:g,x2:m,y2:y},tick:{x:b,y:A}}}function oI(e,t){switch(e){case"left":return t?"start":"end";case"right":return t?"end":"start";default:return"middle"}}function lI(e,t){switch(e){case"left":case"right":return"middle";case"top":return t?"start":"end";default:return t?"end":"start"}}function uI(e){var{option:t,tickProps:n,value:a}=e,o,u=nt(n.className,"recharts-cartesian-axis-tick-value");if(x.isValidElement(t))o=x.cloneElement(t,xt(xt({},n),{},{className:u}));else if(typeof t=="function")o=t(xt(xt({},n),{},{className:u}));else{var s="recharts-cartesian-axis-tick-value";typeof t!="boolean"&&(s=nt(s,t?.className)),o=x.createElement(A0,mi({},n,{className:s}),a)}return o}function cI(e){var{ticks:t=[],tick:n,tickLine:a,stroke:o,tickFormatter:u,unit:s,padding:f,tickTextProps:d,orientation:h,mirror:m,x:g,y,width:b,height:A,tickSize:S,tickMargin:w,fontSize:j,letterSpacing:M,getTicksConfig:k,events:P}=e,_=j0(xt(xt({},k),{},{ticks:t}),j,M),L=oI(h,m),Y=lI(h,m),Q=dr(k),W=sf(n),le={};typeof a=="object"&&(le=a);var te=xt(xt({},Q),{},{fill:"none"},le),ae=_.map((ue,ge)=>{var{line:ye,tick:$}=iI(ue,g,y,b,A,h,S,m,w),X=xt(xt(xt(xt({textAnchor:L,verticalAnchor:Y},Q),{},{stroke:"none",fill:o},W),$),{},{index:ge,payload:ue,visibleTicksCount:_.length,tickFormatter:u,padding:f},d);return x.createElement(Mo,mi({className:"recharts-cartesian-axis-tick",key:"tick-".concat(ue.value,"-").concat(ue.coordinate,"-").concat(ue.tickCoord)},V_(P,ue,ge)),a&&x.createElement("line",mi({},te,ye,{className:nt("recharts-cartesian-axis-tick-line",hf(a,"className"))})),n&&x.createElement(uI,{option:n,tickProps:X,value:"".concat(typeof u=="function"?u(ue.value,ge):ue.value).concat(s||"")}))});return ae.length>0?x.createElement("g",{className:"recharts-cartesian-axis-ticks"},ae):null}var sI=x.forwardRef((e,t)=>{var{axisLine:n,width:a,height:o,className:u,hide:s,ticks:f}=e,d=Rg(e,FB),[h,m]=x.useState(""),[g,y]=x.useState(""),b=x.useRef(null);x.useImperativeHandle(t,()=>({getCalculatedWidth:()=>{var S;return QB({ticks:b.current,label:(S=e.labelRef)===null||S===void 0?void 0:S.current,labelGapWithTick:5,tickSize:e.tickSize,tickMargin:e.tickMargin})}}));var A=x.useCallback(S=>{if(S){var w=S.getElementsByClassName("recharts-cartesian-axis-tick-value");b.current=w;var j=w[0];if(j){var M=window.getComputedStyle(j),k=M.fontSize,P=M.letterSpacing;(k!==h||P!==g)&&(m(k),y(P))}}},[h,g]);return s||a!=null&&a<=0||o!=null&&o<=0?null:x.createElement(Mo,{className:nt("recharts-cartesian-axis",u),ref:A},x.createElement(aI,{x:e.x,y:e.y,width:a,height:o,orientation:e.orientation,mirror:e.mirror,axisLine:n,otherSvgProps:dr(e)}),x.createElement(cI,{ticks:f,tick:e.tick,tickLine:e.tickLine,stroke:e.stroke,tickFormatter:e.tickFormatter,unit:e.unit,padding:e.padding,tickTextProps:e.tickTextProps,orientation:e.orientation,mirror:e.mirror,x:e.x,y:e.y,width:e.width,height:e.height,tickSize:e.tickSize,tickMargin:e.tickMargin,fontSize:h,letterSpacing:g,getTicksConfig:e,events:d}),x.createElement(gU,{x:e.x,y:e.y,width:e.width,height:e.height},x.createElement(TU,{label:e.label,labelRef:e.labelRef}),e.children))}),fI=x.memo(sI,(e,t)=>{var{viewBox:n}=e,a=Rg(e,WB),{viewBox:o}=t,u=Rg(t,JB);return Oo(n,o)&&Oo(a,u)}),M0=x.forwardRef((e,t)=>{var n=qn(e,C0);return x.createElement(fI,mi({},n,{ref:t}))});M0.displayName="CartesianAxis";var dI=["x1","y1","x2","y2","key"],hI=["offset"],pI=["xAxisId","yAxisId"],mI=["xAxisId","yAxisId"];function gA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function Kt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?gA(Object(n),!0).forEach(function(a){gI(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):gA(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function gI(e,t,n){return(t=vI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function vI(e){var t=yI(e,"string");return typeof t=="symbol"?t:t+""}function yI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function oi(){return oi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},oi.apply(null,arguments)}function Fs(e,t){if(e==null)return{};var n,a,o=bI(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function bI(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var xI=e=>{var{fill:t}=e;if(!t||t==="none")return null;var{fillOpacity:n,x:a,y:o,width:u,height:s,ry:f}=e;return x.createElement("rect",{x:a,y:o,ry:f,width:u,height:s,stroke:"none",fill:t,fillOpacity:n,className:"recharts-cartesian-grid-bg"})};function EC(e,t){var n;if(x.isValidElement(e))n=x.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var{x1:a,y1:o,x2:u,y2:s,key:f}=t,d=Fs(t,dI),h=dr(d),{offset:m}=h,g=Fs(h,hI);n=x.createElement("line",oi({},g,{x1:a,y1:o,x2:u,y2:s,fill:"none",key:f}))}return n}function wI(e){var{x:t,width:n,horizontal:a=!0,horizontalPoints:o}=e;if(!a||!o||!o.length)return null;var{xAxisId:u,yAxisId:s}=e,f=Fs(e,pI),d=o.map((h,m)=>{var g=Kt(Kt({},f),{},{x1:t,y1:h,x2:t+n,y2:h,key:"line-".concat(m),index:m});return EC(a,g)});return x.createElement("g",{className:"recharts-cartesian-grid-horizontal"},d)}function SI(e){var{y:t,height:n,vertical:a=!0,verticalPoints:o}=e;if(!a||!o||!o.length)return null;var{xAxisId:u,yAxisId:s}=e,f=Fs(e,mI),d=o.map((h,m)=>{var g=Kt(Kt({},f),{},{x1:h,y1:t,x2:h,y2:t+n,key:"line-".concat(m),index:m});return EC(a,g)});return x.createElement("g",{className:"recharts-cartesian-grid-vertical"},d)}function AI(e){var{horizontalFill:t,fillOpacity:n,x:a,y:o,width:u,height:s,horizontalPoints:f,horizontal:d=!0}=e;if(!d||!t||!t.length)return null;var h=f.map(g=>Math.round(g+o-o)).sort((g,y)=>g-y);o!==h[0]&&h.unshift(0);var m=h.map((g,y)=>{var b=!h[y+1],A=b?o+s-g:h[y+1]-g;if(A<=0)return null;var S=y%t.length;return x.createElement("rect",{key:"react-".concat(y),y:g,x:a,height:A,width:u,stroke:"none",fill:t[S],fillOpacity:n,className:"recharts-cartesian-grid-bg"})});return x.createElement("g",{className:"recharts-cartesian-gridstripes-horizontal"},m)}function EI(e){var{vertical:t=!0,verticalFill:n,fillOpacity:a,x:o,y:u,width:s,height:f,verticalPoints:d}=e;if(!t||!n||!n.length)return null;var h=d.map(g=>Math.round(g+o-o)).sort((g,y)=>g-y);o!==h[0]&&h.unshift(0);var m=h.map((g,y)=>{var b=!h[y+1],A=b?o+s-g:h[y+1]-g;if(A<=0)return null;var S=y%n.length;return x.createElement("rect",{key:"react-".concat(y),x:g,y:u,width:A,height:f,stroke:"none",fill:n[S],fillOpacity:a,className:"recharts-cartesian-grid-bg"})});return x.createElement("g",{className:"recharts-cartesian-gridstripes-vertical"},m)}var OI=(e,t)=>{var{xAxis:n,width:a,height:o,offset:u}=e;return wO(j0(Kt(Kt(Kt({},C0),n),{},{ticks:SO(n),viewBox:{x:0,y:0,width:a,height:o}})),u.left,u.left+u.width,t)},TI=(e,t)=>{var{yAxis:n,width:a,height:o,offset:u}=e;return wO(j0(Kt(Kt(Kt({},C0),n),{},{ticks:SO(n),viewBox:{x:0,y:0,width:a,height:o}})),u.top,u.top+u.height,t)},jI={horizontal:!0,vertical:!0,horizontalPoints:[],verticalPoints:[],stroke:"#ccc",fill:"none",verticalFill:[],horizontalFill:[],xAxisId:0,yAxisId:0};function OC(e){var t=kO(),n=DO(),a=MO(),o=Kt(Kt({},qn(e,jI)),{},{x:we(e.x)?e.x:a.left,y:we(e.y)?e.y:a.top,width:we(e.width)?e.width:a.width,height:we(e.height)?e.height:a.height}),{xAxisId:u,yAxisId:s,x:f,y:d,width:h,height:m,syncWithTicks:g,horizontalValues:y,verticalValues:b}=o,A=On(),S=ve(W=>z2(W,"xAxis",u,A)),w=ve(W=>z2(W,"yAxis",s,A));if(!we(h)||h<=0||!we(m)||m<=0||!we(f)||f!==+f||!we(d)||d!==+d)return null;var j=o.verticalCoordinatesGenerator||OI,M=o.horizontalCoordinatesGenerator||TI,{horizontalPoints:k,verticalPoints:P}=o;if((!k||!k.length)&&typeof M=="function"){var _=y&&y.length,L=M({yAxis:w?Kt(Kt({},w),{},{ticks:_?y:w.ticks}):void 0,width:t,height:n,offset:a},_?!0:g);_s(Array.isArray(L),"horizontalCoordinatesGenerator should return Array but instead it returned [".concat(typeof L,"]")),Array.isArray(L)&&(k=L)}if((!P||!P.length)&&typeof j=="function"){var Y=b&&b.length,Q=j({xAxis:S?Kt(Kt({},S),{},{ticks:Y?b:S.ticks}):void 0,width:t,height:n,offset:a},Y?!0:g);_s(Array.isArray(Q),"verticalCoordinatesGenerator should return Array but instead it returned [".concat(typeof Q,"]")),Array.isArray(Q)&&(P=Q)}return x.createElement("g",{className:"recharts-cartesian-grid"},x.createElement(xI,{fill:o.fill,fillOpacity:o.fillOpacity,x:o.x,y:o.y,width:o.width,height:o.height,ry:o.ry}),x.createElement(AI,oi({},o,{horizontalPoints:k})),x.createElement(EI,oi({},o,{verticalPoints:P})),x.createElement(wI,oi({},o,{offset:a,horizontalPoints:k,xAxis:S,yAxis:w})),x.createElement(SI,oi({},o,{offset:a,verticalPoints:P,xAxis:S,yAxis:w})))}OC.displayName="CartesianGrid";var TC=(e,t,n,a)=>Mj(e,"xAxis",t,a),jC=(e,t,n,a)=>Cj(e,"xAxis",t,a),CC=(e,t,n,a)=>Mj(e,"yAxis",n,a),MC=(e,t,n,a)=>Cj(e,"yAxis",n,a),CI=G([rt,TC,CC,jC,MC],(e,t,n,a,o)=>za(e,"xAxis")?dg(t,a,!1):dg(n,o,!1)),MI=(e,t,n,a,o)=>o;function kI(e){return e.type==="line"}var DI=G([FT,MI],(e,t)=>e.filter(kI).find(n=>n.id===t)),_I=G([rt,TC,CC,jC,MC,DI,CI,Zv],(e,t,n,a,o,u,s,f)=>{var{chartData:d,dataStartIndex:h,dataEndIndex:m}=f;if(!(u==null||t==null||n==null||a==null||o==null||a.length===0||o.length===0||s==null)){var{dataKey:g,data:y}=u,b;if(y!=null&&y.length>0?b=y:b=d?.slice(h,m+1),b!=null)return tq({layout:e,xAxis:t,yAxis:n,xAxisTicks:a,yAxisTicks:o,dataKey:g,bandSize:s,displayedData:b})}});function zI(e){var t=sf(e),n=3,a=2;if(t!=null){var{r:o,strokeWidth:u}=t,s=Number(o),f=Number(u);return(Number.isNaN(s)||s<0)&&(s=n),(Number.isNaN(f)||f<0)&&(f=a),{r:s,strokeWidth:f}}return{r:n,strokeWidth:a}}var PI=["id"],NI=["type","layout","connectNulls","needClip"],RI=["activeDot","animateNewValues","animationBegin","animationDuration","animationEasing","connectNulls","dot","hide","isAnimationActive","label","legendType","xAxisId","yAxisId","id"];function vA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function xn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?vA(Object(n),!0).forEach(function(a){LI(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):vA(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function LI(e,t,n){return(t=$I(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function $I(e){var t=UI(e,"string");return typeof t=="symbol"?t:t+""}function UI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function k0(e,t){if(e==null)return{};var n,a,o=BI(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function BI(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function gi(){return gi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},gi.apply(null,arguments)}var II=e=>{var{dataKey:t,name:n,stroke:a,legendType:o,hide:u}=e;return[{inactive:u,dataKey:t,type:o,color:a,value:AO(n,t),payload:e}]};function qI(e){var{dataKey:t,data:n,stroke:a,strokeWidth:o,fill:u,name:s,hide:f,unit:d}=e;return{dataDefinedOnItem:n,positions:void 0,settings:{stroke:a,strokeWidth:o,fill:u,dataKey:t,nameKey:void 0,name:AO(s,t),hide:f,type:e.tooltipType,color:e.stroke,unit:d}}}var kC=(e,t)=>"".concat(t,"px ").concat(e-t,"px");function HI(e,t){for(var n=e.length%2!==0?[...e,0]:e,a=[],o=0;o<t;++o)a=[...a,...n];return a}var YI=(e,t,n)=>{var a=n.reduce((g,y)=>g+y);if(!a)return kC(t,e);for(var o=Math.floor(e/a),u=e%a,s=t-e,f=[],d=0,h=0;d<n.length;h+=n[d],++d)if(h+n[d]>u){f=[...n.slice(0,d),u-h];break}var m=f.length%2===0?[0,s]:[s];return[...HI(n,o),...f,...m].map(g=>"".concat(g,"px")).join(", ")};function GI(e,t){var n;if(x.isValidElement(e))n=x.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var a=nt("recharts-line-dot",typeof e!="boolean"?e.className:"");n=x.createElement(pC,gi({},t,{className:a}))}return n}function KI(e,t){return e==null?!1:t?!0:e.length===1}function XI(e){var{clipPathId:t,points:n,props:a}=e,{dot:o,dataKey:u,needClip:s}=a;if(!KI(n,o))return null;var{id:f}=a,d=k0(a,PI),h=gC(o),m=dr(d),g=h_(o),y=n.map((A,S)=>{var w=xn(xn(xn({key:"dot-".concat(S),r:3},m),g),{},{index:S,cx:A.x,cy:A.y,dataKey:u,value:A.value,payload:A.payload,points:n});return GI(o,w)}),b={clipPath:s?"url(#clipPath-".concat(h?"":"dots-").concat(t,")"):void 0};return x.createElement(Mo,gi({className:"recharts-line-dots",key:"dots"},b),y)}function VI(e){var{showLabels:t,children:n,points:a}=e,o=x.useMemo(()=>a?.map(u=>{var s={x:u.x,y:u.y,width:0,height:0};return xn(xn({},s),{},{value:u.value,payload:u.payload,viewBox:s,parentViewBox:void 0,fill:void 0})}),[a]);return x.createElement(LU,{value:t?o:null},n)}function yA(e){var{clipPathId:t,pathRef:n,points:a,strokeDasharray:o,props:u}=e,{type:s,layout:f,connectNulls:d,needClip:h}=u,m=k0(u,NI),g=xn(xn({},Un(m)),{},{fill:"none",className:"recharts-line-curve",clipPath:h?"url(#clipPath-".concat(t,")"):void 0,points:a,type:s,layout:f,connectNulls:d,strokeDasharray:o??u.strokeDasharray});return x.createElement(x.Fragment,null,a?.length>1&&x.createElement(PO,gi({},g,{pathRef:n})),x.createElement(XI,{points:a,clipPathId:t,props:u}))}function ZI(e){try{return e&&e.getTotalLength&&e.getTotalLength()||0}catch{return 0}}function QI(e){var{clipPathId:t,props:n,pathRef:a,previousPointsRef:o,longestAnimatedLengthRef:u}=e,{points:s,strokeDasharray:f,isAnimationActive:d,animationBegin:h,animationDuration:m,animationEasing:g,animateNewValues:y,width:b,height:A,onAnimationEnd:S,onAnimationStart:w}=n,j=o.current,M=UO(n,"recharts-line-"),[k,P]=x.useState(!1),_=!k,L=x.useCallback(()=>{typeof S=="function"&&S(),P(!1)},[S]),Y=x.useCallback(()=>{typeof w=="function"&&w(),P(!0)},[w]),Q=ZI(a.current),W=u.current;return x.createElement(VI,{points:s,showLabels:_},n.children,x.createElement($O,{animationId:M,begin:h,duration:m,isActive:d,easing:g,onAnimationEnd:L,onAnimationStart:Y,key:M},le=>{var te=_r(W,Q+W,le),ae=Math.min(te,Q),ue;if(d)if(f){var ge="".concat(f).split(/[,\s]+/gim).map(X=>parseFloat(X));ue=YI(ae,Q,ge)}else ue=kC(Q,ae);else ue=f==null?void 0:String(f);if(j){var ye=j.length/s.length,$=le===1?s:s.map((X,oe)=>{var fe=Math.floor(oe*ye);if(j[fe]){var Se=j[fe];return xn(xn({},X),{},{x:_r(Se.x,X.x,le),y:_r(Se.y,X.y,le)})}return y?xn(xn({},X),{},{x:_r(b*2,X.x,le),y:_r(A/2,X.y,le)}):xn(xn({},X),{},{x:X.x,y:X.y})});return o.current=$,x.createElement(yA,{props:n,points:$,clipPathId:t,pathRef:a,strokeDasharray:ue})}return le>0&&Q>0&&(o.current=s,u.current=ae),x.createElement(yA,{props:n,points:s,clipPathId:t,pathRef:a,strokeDasharray:ue})}),x.createElement(BU,{label:n.label}))}function FI(e){var{clipPathId:t,props:n}=e,a=x.useRef(null),o=x.useRef(0),u=x.useRef(null);return x.createElement(QI,{props:n,clipPathId:t,previousPointsRef:a,longestAnimatedLengthRef:o,pathRef:u})}var WI=(e,t)=>({x:e.x,y:e.y,value:e.value,errorVal:Ft(e.payload,t)});class JI extends x.Component{render(){var{hide:t,dot:n,points:a,className:o,xAxisId:u,yAxisId:s,top:f,left:d,width:h,height:m,id:g,needClip:y}=this.props;if(t)return null;var b=nt("recharts-line",o),A=g,{r:S,strokeWidth:w}=zI(n),j=gC(n),M=S*2+w;return x.createElement(x.Fragment,null,x.createElement(Mo,{className:b},y&&x.createElement("defs",null,x.createElement(MB,{clipPathId:A,xAxisId:u,yAxisId:s}),!j&&x.createElement("clipPath",{id:"clipPath-dots-".concat(A)},x.createElement("rect",{x:d-M/2,y:f-M/2,width:h+M,height:m+M}))),x.createElement(CB,{xAxisId:u,yAxisId:s,data:a,dataPointFormatter:WI,errorBarOffset:0},x.createElement(FI,{props:this.props,clipPathId:A}))),x.createElement(xB,{activeDot:this.props.activeDot,points:a,mainColor:this.props.stroke,itemDataKey:this.props.dataKey}))}}var DC={activeDot:!0,animateNewValues:!0,animationBegin:0,animationDuration:1500,animationEasing:"ease",connectNulls:!1,dot:!0,fill:"#fff",hide:!1,isAnimationActive:!ko.isSsr,label:!1,legendType:"line",stroke:"#3182bd",strokeWidth:1,xAxisId:0,yAxisId:0};function eq(e){var t=qn(e,DC),{activeDot:n,animateNewValues:a,animationBegin:o,animationDuration:u,animationEasing:s,connectNulls:f,dot:d,hide:h,isAnimationActive:m,label:g,legendType:y,xAxisId:b,yAxisId:A,id:S}=t,w=k0(t,RI),{needClip:j}=xC(b,A),M=O0(),k=Ov(),P=On(),_=ve(le=>_I(le,b,A,P,S));if(k!=="horizontal"&&k!=="vertical"||_==null||M==null)return null;var{height:L,width:Y,x:Q,y:W}=M;return x.createElement(JI,gi({},w,{id:S,connectNulls:f,dot:d,activeDot:n,animateNewValues:a,animationBegin:o,animationDuration:u,animationEasing:s,isAnimationActive:m,hide:h,label:g,legendType:y,xAxisId:b,yAxisId:A,points:_,layout:k,height:L,width:Y,left:Q,top:W,needClip:j}))}function tq(e){var{layout:t,xAxis:n,yAxis:a,xAxisTicks:o,yAxisTicks:u,dataKey:s,bandSize:f,displayedData:d}=e;return d.map((h,m)=>{var g=Ft(h,s);if(t==="horizontal"){var y=fS({axis:n,ticks:o,bandSize:f,entry:h,index:m}),b=kt(g)?null:a.scale(g);return{x:y,y:b,value:g,payload:h}}var A=kt(g)?null:n.scale(g),S=fS({axis:a,ticks:u,bandSize:f,entry:h,index:m});return A==null||S==null?null:{x:A,y:S,value:g,payload:h}}).filter(Boolean)}function nq(e){var t=qn(e,DC),n=On();return x.createElement(QU,{id:t.id,type:"line"},a=>x.createElement(x.Fragment,null,x.createElement(GU,{legendPayload:II(t)}),x.createElement(HU,{fn:qI,args:t}),x.createElement(nB,{type:"line",id:a,data:t.data,xAxisId:t.xAxisId,yAxisId:t.yAxisId,zAxisId:0,dataKey:t.dataKey,hide:t.hide,isPanorama:n}),x.createElement(eq,gi({},t,{id:a}))))}var _C=x.memo(nq);_C.displayName="Line";var rq=["dangerouslySetInnerHTML","ticks"],aq=["id"],iq=["domain"],oq=["domain"];function Lg(){return Lg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Lg.apply(null,arguments)}function Ws(e,t){if(e==null)return{};var n,a,o=lq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function lq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function uq(e){var t=Xt();return x.useLayoutEffect(()=>(t(lB(e)),()=>{t(uB(e))}),[e,t]),null}var cq=e=>{var{xAxisId:t,className:n}=e,a=ve(OO),o=On(),u="xAxis",s=ve(w=>Lo(w,u,t,o)),f=ve(w=>jj(w,u,t,o)),d=ve(w=>IL(w,t)),h=ve(w=>XL(w,t)),m=ve(w=>XT(w,t));if(d==null||h==null||m==null)return null;var{dangerouslySetInnerHTML:g,ticks:y}=e,b=Ws(e,rq),{id:A}=m,S=Ws(m,aq);return x.createElement(M0,Lg({},b,S,{scale:s,x:h.x,y:h.y,width:d.width,height:d.height,className:nt("recharts-".concat(u," ").concat(u),n),viewBox:a,ticks:f}))},sq={allowDataOverflow:vn.allowDataOverflow,allowDecimals:vn.allowDecimals,allowDuplicatedCategory:vn.allowDuplicatedCategory,height:vn.height,hide:!1,mirror:vn.mirror,orientation:vn.orientation,padding:vn.padding,reversed:vn.reversed,scale:vn.scale,tickCount:vn.tickCount,type:vn.type,xAxisId:0},fq=e=>{var t,n,a,o,u,s=qn(e,sq);return x.createElement(x.Fragment,null,x.createElement(uq,{interval:(t=s.interval)!==null&&t!==void 0?t:"preserveEnd",id:s.xAxisId,scale:s.scale,type:s.type,padding:s.padding,allowDataOverflow:s.allowDataOverflow,domain:s.domain,dataKey:s.dataKey,allowDuplicatedCategory:s.allowDuplicatedCategory,allowDecimals:s.allowDecimals,tickCount:s.tickCount,includeHidden:(n=s.includeHidden)!==null&&n!==void 0?n:!1,reversed:s.reversed,ticks:s.ticks,height:s.height,orientation:s.orientation,mirror:s.mirror,hide:s.hide,unit:s.unit,name:s.name,angle:(a=s.angle)!==null&&a!==void 0?a:0,minTickGap:(o=s.minTickGap)!==null&&o!==void 0?o:5,tick:(u=s.tick)!==null&&u!==void 0?u:!0,tickFormatter:s.tickFormatter}),x.createElement(cq,s))},dq=(e,t)=>{var{domain:n}=e,a=Ws(e,iq),{domain:o}=t,u=Ws(t,oq);return Oo(a,u)?Array.isArray(n)&&n.length===2&&Array.isArray(o)&&o.length===2?n[0]===o[0]&&n[1]===o[1]:Oo({domain:n},{domain:o}):!1},zC=x.memo(fq,dq);zC.displayName="XAxis";var hq=["dangerouslySetInnerHTML","ticks"],pq=["id"],mq=["domain"],gq=["domain"];function $g(){return $g=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},$g.apply(null,arguments)}function Js(e,t){if(e==null)return{};var n,a,o=vq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function vq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function yq(e){var t=Xt();return x.useLayoutEffect(()=>(t(cB(e)),()=>{t(sB(e))}),[e,t]),null}var bq=e=>{var{yAxisId:t,className:n,width:a,label:o}=e,u=x.useRef(null),s=x.useRef(null),f=ve(OO),d=On(),h=Xt(),m="yAxis",g=ve(_=>Lo(_,m,t,d)),y=ve(_=>QL(_,t)),b=ve(_=>ZL(_,t)),A=ve(_=>jj(_,m,t,d)),S=ve(_=>VT(_,t));if(x.useLayoutEffect(()=>{if(!(a!=="auto"||!y||E0(o)||x.isValidElement(o)||S==null)){var _=u.current;if(_){var L=_.getCalculatedWidth();Math.round(y.width)!==Math.round(L)&&h(fB({id:t,width:L}))}}},[A,y,h,o,t,a,S]),y==null||b==null||S==null)return null;var{dangerouslySetInnerHTML:w,ticks:j}=e,M=Js(e,hq),{id:k}=S,P=Js(S,pq);return x.createElement(M0,$g({},M,P,{ref:u,labelRef:s,scale:g,x:b.x,y:b.y,tickTextProps:a==="auto"?{width:void 0}:{width:a},width:y.width,height:y.height,className:nt("recharts-".concat(m," ").concat(m),n),viewBox:f,ticks:A}))},xq={allowDataOverflow:yn.allowDataOverflow,allowDecimals:yn.allowDecimals,allowDuplicatedCategory:yn.allowDuplicatedCategory,hide:!1,mirror:yn.mirror,orientation:yn.orientation,padding:yn.padding,reversed:yn.reversed,scale:yn.scale,tickCount:yn.tickCount,type:yn.type,width:yn.width,yAxisId:0},wq=e=>{var t,n,a,o,u,s=qn(e,xq);return x.createElement(x.Fragment,null,x.createElement(yq,{interval:(t=s.interval)!==null&&t!==void 0?t:"preserveEnd",id:s.yAxisId,scale:s.scale,type:s.type,domain:s.domain,allowDataOverflow:s.allowDataOverflow,dataKey:s.dataKey,allowDuplicatedCategory:s.allowDuplicatedCategory,allowDecimals:s.allowDecimals,tickCount:s.tickCount,padding:s.padding,includeHidden:(n=s.includeHidden)!==null&&n!==void 0?n:!1,reversed:s.reversed,ticks:s.ticks,width:s.width,orientation:s.orientation,mirror:s.mirror,hide:s.hide,unit:s.unit,name:s.name,angle:(a=s.angle)!==null&&a!==void 0?a:0,minTickGap:(o=s.minTickGap)!==null&&o!==void 0?o:5,tick:(u=s.tick)!==null&&u!==void 0?u:!0,tickFormatter:s.tickFormatter}),x.createElement(bq,s))},Sq=(e,t)=>{var{domain:n}=e,a=Js(e,mq),{domain:o}=t,u=Js(t,gq);return Oo(a,u)?Array.isArray(n)&&n.length===2&&Array.isArray(o)&&o.length===2?n[0]===o[0]&&n[1]===o[1]:Oo({domain:n},{domain:o}):!1},PC=x.memo(wq,Sq);PC.displayName="YAxis";var Im={exports:{}},qm={};/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bA;function Aq(){if(bA)return qm;bA=1;var e=rf();function t(d,h){return d===h&&(d!==0||1/d===1/h)||d!==d&&h!==h}var n=typeof Object.is=="function"?Object.is:t,a=e.useSyncExternalStore,o=e.useRef,u=e.useEffect,s=e.useMemo,f=e.useDebugValue;return qm.useSyncExternalStoreWithSelector=function(d,h,m,g,y){var b=o(null);if(b.current===null){var A={hasValue:!1,value:null};b.current=A}else A=b.current;b=s(function(){function w(_){if(!j){if(j=!0,M=_,_=g(_),y!==void 0&&A.hasValue){var L=A.value;if(y(L,_))return k=L}return k=_}if(L=k,n(M,_))return L;var Y=g(_);return y!==void 0&&y(L,Y)?(M=_,L):(M=_,k=Y)}var j=!1,M,k,P=m===void 0?null:m;return[function(){return w(h())},P===null?void 0:function(){return w(P())}]},[h,m,g,y]);var S=a(d,b[0],b[1]);return u(function(){A.hasValue=!0,A.value=S},[S]),f(S),S},qm}var xA;function Eq(){return xA||(xA=1,Im.exports=Aq()),Im.exports}Eq();function Oq(e){e()}function Tq(){let e=null,t=null;return{clear(){e=null,t=null},notify(){Oq(()=>{let n=e;for(;n;)n.callback(),n=n.next})},get(){const n=[];let a=e;for(;a;)n.push(a),a=a.next;return n},subscribe(n){let a=!0;const o=t={callback:n,next:null,prev:t};return o.prev?o.prev.next=o:e=o,function(){!a||e===null||(a=!1,o.next?o.next.prev=o.prev:t=o.prev,o.prev?o.prev.next=o.next:e=o.next)}}}}var wA={notify(){},get:()=>[]};function jq(e,t){let n,a=wA,o=0,u=!1;function s(S){m();const w=a.subscribe(S);let j=!1;return()=>{j||(j=!0,w(),g())}}function f(){a.notify()}function d(){A.onStateChange&&A.onStateChange()}function h(){return u}function m(){o++,n||(n=e.subscribe(d),a=Tq())}function g(){o--,n&&o===0&&(n(),n=void 0,a.clear(),a=wA)}function y(){u||(u=!0,m())}function b(){u&&(u=!1,g())}const A={addNestedSub:s,notifyNestedSubs:f,handleChangeWrapper:d,isSubscribed:h,trySubscribe:y,tryUnsubscribe:b,getListeners:()=>a};return A}var Cq=()=>typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Mq=Cq(),kq=()=>typeof navigator<"u"&&navigator.product==="ReactNative",Dq=kq(),_q=()=>Mq||Dq?x.useLayoutEffect:x.useEffect,zq=_q(),Hm=Symbol.for("react-redux-context"),Ym=typeof globalThis<"u"?globalThis:{};function Pq(){if(!x.createContext)return{};const e=Ym[Hm]??(Ym[Hm]=new Map);let t=e.get(x.createContext);return t||(t=x.createContext(null),e.set(x.createContext,t)),t}var Nq=Pq();function Rq(e){const{children:t,context:n,serverState:a,store:o}=e,u=x.useMemo(()=>{const d=jq(o);return{store:o,subscription:d,getServerState:a?()=>a:void 0}},[o,a]),s=x.useMemo(()=>o.getState(),[o]);zq(()=>{const{subscription:d}=u;return d.onStateChange=d.notifyNestedSubs,d.trySubscribe(),s!==o.getState()&&d.notifyNestedSubs(),()=>{d.tryUnsubscribe(),d.onStateChange=void 0}},[u,s]);const f=n||Nq;return x.createElement(f.Provider,{value:u},t)}var Lq=Rq,$q=(e,t)=>t,D0=G([$q,rt,HT,At,Gj,Wr,t$,It],o$),_0=e=>{var t=e.currentTarget.getBoundingClientRect(),n=t.width/e.currentTarget.offsetWidth,a=t.height/e.currentTarget.offsetHeight;return{chartX:Math.round((e.clientX-t.left)/n),chartY:Math.round((e.clientY-t.top)/a)}},NC=Bn("mouseClick"),RC=pu();RC.startListening({actionCreator:NC,effect:(e,t)=>{var n=e.payload,a=D0(t.getState(),_0(n));a?.activeIndex!=null&&t.dispatch(u9({activeIndex:a.activeIndex,activeDataKey:void 0,activeCoordinate:a.activeCoordinate}))}});var Ug=Bn("mouseMove"),LC=pu();LC.startListening({actionCreator:Ug,effect:(e,t)=>{var n=e.payload,a=t.getState(),o=p0(a,a.tooltip.settings.shared),u=D0(a,_0(n));o==="axis"&&(u?.activeIndex!=null?t.dispatch(Rj({activeIndex:u.activeIndex,activeDataKey:void 0,activeCoordinate:u.activeCoordinate})):t.dispatch(Nj()))}});var SA={accessibilityLayer:!0,barCategoryGap:"10%",barGap:4,barSize:void 0,className:void 0,maxBarSize:void 0,stackOffset:"none",syncId:void 0,syncMethod:"index"},$C=En({name:"rootProps",initialState:SA,reducers:{updateOptions:(e,t)=>{var n;e.accessibilityLayer=t.payload.accessibilityLayer,e.barCategoryGap=t.payload.barCategoryGap,e.barGap=(n=t.payload.barGap)!==null&&n!==void 0?n:SA.barGap,e.barSize=t.payload.barSize,e.maxBarSize=t.payload.maxBarSize,e.stackOffset=t.payload.stackOffset,e.syncId=t.payload.syncId,e.syncMethod=t.payload.syncMethod,e.className=t.payload.className}}}),Uq=$C.reducer,{updateOptions:Bq}=$C.actions,UC=En({name:"polarOptions",initialState:null,reducers:{updatePolarOptions:(e,t)=>t.payload}}),{updatePolarOptions:BG}=UC.actions,Iq=UC.reducer,BC=Bn("keyDown"),IC=Bn("focus"),z0=pu();z0.startListening({actionCreator:BC,effect:(e,t)=>{var n=t.getState(),a=n.rootProps.accessibilityLayer!==!1;if(a){var{keyboardInteraction:o}=n.tooltip,u=e.payload;if(!(u!=="ArrowRight"&&u!=="ArrowLeft"&&u!=="Enter")){var s=Number(m0(o,Uo(n))),f=Wr(n);if(u==="Enter"){var d=Vs(n,"axis","hover",String(o.index));t.dispatch(Dg({active:!o.active,activeIndex:o.index,activeDataKey:o.dataKey,activeCoordinate:d}));return}var h=e9(n),m=h==="left-to-right"?1:-1,g=u==="ArrowRight"?1:-1,y=s+g*m;if(!(f==null||y>=f.length||y<0)){var b=Vs(n,"axis","hover",String(y));t.dispatch(Dg({active:!0,activeIndex:y.toString(),activeDataKey:void 0,activeCoordinate:b}))}}}}});z0.startListening({actionCreator:IC,effect:(e,t)=>{var n=t.getState(),a=n.rootProps.accessibilityLayer!==!1;if(a){var{keyboardInteraction:o}=n.tooltip;if(!o.active&&o.index==null){var u="0",s=Vs(n,"axis","hover",String(u));t.dispatch(Dg({activeDataKey:void 0,active:!0,activeIndex:u,activeCoordinate:s}))}}}});var Nn=Bn("externalEvent"),qC=pu();qC.startListening({actionCreator:Nn,effect:(e,t)=>{if(e.payload.handler!=null){var n=t.getState(),a={activeCoordinate:G9(n),activeDataKey:H9(n),activeIndex:cu(n),activeLabel:Vj(n),activeTooltipIndex:cu(n),isTooltipActive:K9(n)};e.payload.handler(a,e.payload.reactEvent)}}});var qq=G([$o],e=>e.tooltipItemPayloads),Hq=G([qq,Eu,(e,t,n)=>t,(e,t,n)=>n],(e,t,n,a)=>{var o=e.find(f=>f.settings.dataKey===a);if(o!=null){var{positions:u}=o;if(u!=null){var s=t(u,n);return s}}}),HC=Bn("touchMove"),YC=pu();YC.startListening({actionCreator:HC,effect:(e,t)=>{var n=e.payload,a=t.getState(),o=p0(a,a.tooltip.settings.shared);if(o==="axis"){var u=D0(a,_0({clientX:n.touches[0].clientX,clientY:n.touches[0].clientY,currentTarget:n.currentTarget}));u?.activeIndex!=null&&t.dispatch(Rj({activeIndex:u.activeIndex,activeDataKey:void 0,activeCoordinate:u.activeCoordinate}))}else if(o==="item"){var s,f=n.touches[0],d=document.elementFromPoint(f.clientX,f.clientY);if(!d||!d.getAttribute)return;var h=d.getAttribute(f8),m=(s=d.getAttribute(d8))!==null&&s!==void 0?s:void 0,g=Hq(t.getState(),h,m);t.dispatch(l9({activeDataKey:m,activeIndex:h,activeCoordinate:g}))}}});var Yq=ZE({brush:DB,cartesianAxis:dB,chartData:A$,errorBars:SB,graphicalItems:tB,layout:LP,legend:Y8,options:y$,polarAxis:qU,polarOptions:Iq,referenceElements:$B,rootProps:Uq,tooltip:c9}),Gq=function(t){return uP({reducer:Yq,preloadedState:t,middleware:n=>n({serializableCheck:!1}).concat([RC.middleware,LC.middleware,z0.middleware,qC.middleware,YC.middleware]),enhancers:n=>{var a=n;return typeof n=="function"&&(a=n()),a.concat(lO({type:"raf"}))},devTools:ko.devToolsEnabled})};function Kq(e){var{preloadedState:t,children:n,reduxStoreName:a}=e,o=On(),u=x.useRef(null);if(o)return n;u.current==null&&(u.current=Gq(t));var s=vv;return x.createElement(Lq,{context:s,store:u.current},n)}function Xq(e){var{layout:t,margin:n}=e,a=Xt(),o=On();return x.useEffect(()=>{o||(a(PP(t)),a(zP(n)))},[a,o,t,n]),null}function Vq(e){var t=Xt();return x.useEffect(()=>{t(Bq(e))},[t,e]),null}var Zq=["children"];function Qq(e,t){if(e==null)return{};var n,a,o=Fq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function Fq(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}function ef(){return ef=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},ef.apply(null,arguments)}var Wq={width:"100%",height:"100%",display:"block"},Jq=x.forwardRef((e,t)=>{var n=kO(),a=DO(),o=zO();if(!wo(n)||!wo(a))return null;var{children:u,otherAttributes:s,title:f,desc:d}=e,h,m;return typeof s.tabIndex=="number"?h=s.tabIndex:h=o?0:void 0,typeof s.role=="string"?m=s.role:m=o?"application":void 0,x.createElement(yE,ef({},s,{title:f,desc:d,role:m,tabIndex:h,width:n,height:a,style:Wq,ref:t}),u)}),eH=e=>{var{children:t}=e,n=ve(Sf);if(!n)return null;var{width:a,height:o,y:u,x:s}=n;return x.createElement(yE,{width:a,height:o,x:s,y:u},t)},AA=x.forwardRef((e,t)=>{var{children:n}=e,a=Qq(e,Zq),o=On();return o?x.createElement(eH,null,n):x.createElement(Jq,ef({ref:t},a),n)});function tH(){var e=Xt(),[t,n]=x.useState(null),a=ve(s8);return x.useEffect(()=>{if(t!=null){var o=t.getBoundingClientRect(),u=o.width/t.offsetWidth;un(u)&&u!==a&&e(RP(u))}},[t,e,a]),n}function EA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,a)}return n}function nH(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?EA(Object(n),!0).forEach(function(a){rH(e,a,n[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):EA(Object(n)).forEach(function(a){Object.defineProperty(e,a,Object.getOwnPropertyDescriptor(n,a))})}return e}function rH(e,t,n){return(t=aH(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function aH(e){var t=iH(e,"string");return typeof t=="symbol"?t:t+""}function iH(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(typeof a!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function vi(){return vi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},vi.apply(null,arguments)}var oH=()=>(_$(),null);function tf(e){if(typeof e=="number")return e;if(typeof e=="string"){var t=parseFloat(e);if(!Number.isNaN(t))return t}return 0}var lH=x.forwardRef((e,t)=>{var n,a,o=x.useRef(null),[u,s]=x.useState({containerWidth:tf((n=e.style)===null||n===void 0?void 0:n.width),containerHeight:tf((a=e.style)===null||a===void 0?void 0:a.height)}),f=x.useCallback((h,m)=>{s(g=>{var y=Math.round(h),b=Math.round(m);return g.containerWidth===y&&g.containerHeight===b?g:{containerWidth:y,containerHeight:b}})},[]),d=x.useCallback(h=>{if(typeof t=="function"&&t(h),h!=null){var{width:m,height:g}=h.getBoundingClientRect();f(m,g);var y=A=>{var{width:S,height:w}=A[0].contentRect;f(S,w)},b=new ResizeObserver(y);b.observe(h),o.current=b}},[t,f]);return x.useEffect(()=>()=>{var h=o.current;h?.disconnect()},[f]),x.createElement(x.Fragment,null,x.createElement(Ef,{width:u.containerWidth,height:u.containerHeight}),x.createElement("div",vi({ref:d},e)))}),uH=x.forwardRef((e,t)=>{var{width:n,height:a}=e,[o,u]=x.useState({containerWidth:tf(n),containerHeight:tf(a)}),s=x.useCallback((d,h)=>{u(m=>{var g=Math.round(d),y=Math.round(h);return m.containerWidth===g&&m.containerHeight===y?m:{containerWidth:g,containerHeight:y}})},[]),f=x.useCallback(d=>{if(typeof t=="function"&&t(d),d!=null){var{width:h,height:m}=d.getBoundingClientRect();s(h,m)}},[t,s]);return x.createElement(x.Fragment,null,x.createElement(Ef,{width:o.containerWidth,height:o.containerHeight}),x.createElement("div",vi({ref:f},e)))}),cH=x.forwardRef((e,t)=>{var{width:n,height:a}=e;return x.createElement(x.Fragment,null,x.createElement(Ef,{width:n,height:a}),x.createElement("div",vi({ref:t},e)))}),sH=x.forwardRef((e,t)=>{var{width:n,height:a}=e;return qr(n)||qr(a)?x.createElement(uH,vi({},e,{ref:t})):x.createElement(cH,vi({},e,{ref:t}))});function fH(e){return e===!0?lH:sH}var dH=x.forwardRef((e,t)=>{var{children:n,className:a,height:o,onClick:u,onContextMenu:s,onDoubleClick:f,onMouseDown:d,onMouseEnter:h,onMouseLeave:m,onMouseMove:g,onMouseUp:y,onTouchEnd:b,onTouchMove:A,onTouchStart:S,style:w,width:j,responsive:M,dispatchTouchEvents:k=!0}=e,P=x.useRef(null),_=Xt(),[L,Y]=x.useState(null),[Q,W]=x.useState(null),le=tH(),te=Ev(),ae=te?.width>0?te.width:j,ue=te?.height>0?te.height:o,ge=x.useCallback(J=>{le(J),typeof t=="function"&&t(J),Y(J),W(J),J!=null&&(P.current=J)},[le,t,Y,W]),ye=x.useCallback(J=>{_(NC(J)),_(Nn({handler:u,reactEvent:J}))},[_,u]),$=x.useCallback(J=>{_(Ug(J)),_(Nn({handler:h,reactEvent:J}))},[_,h]),X=x.useCallback(J=>{_(Nj()),_(Nn({handler:m,reactEvent:J}))},[_,m]),oe=x.useCallback(J=>{_(Ug(J)),_(Nn({handler:g,reactEvent:J}))},[_,g]),fe=x.useCallback(()=>{_(IC())},[_]),Se=x.useCallback(J=>{_(BC(J.key))},[_]),Re=x.useCallback(J=>{_(Nn({handler:s,reactEvent:J}))},[_,s]),Oe=x.useCallback(J=>{_(Nn({handler:f,reactEvent:J}))},[_,f]),je=x.useCallback(J=>{_(Nn({handler:d,reactEvent:J}))},[_,d]),qe=x.useCallback(J=>{_(Nn({handler:y,reactEvent:J}))},[_,y]),Be=x.useCallback(J=>{_(Nn({handler:S,reactEvent:J}))},[_,S]),qt=x.useCallback(J=>{k&&_(HC(J)),_(Nn({handler:A,reactEvent:J}))},[_,k,A]),_t=x.useCallback(J=>{_(Nn({handler:b,reactEvent:J}))},[_,b]),cn=fH(M);return x.createElement(eC.Provider,{value:L},x.createElement(x_.Provider,{value:Q},x.createElement(cn,{width:ae??w?.width,height:ue??w?.height,className:nt("recharts-wrapper",a),style:nH({position:"relative",cursor:"default",width:ae,height:ue},w),onClick:ye,onContextMenu:Re,onDoubleClick:Oe,onFocus:fe,onKeyDown:Se,onMouseDown:je,onMouseEnter:$,onMouseLeave:X,onMouseMove:oe,onMouseUp:qe,onTouchEnd:_t,onTouchMove:qt,onTouchStart:Be,ref:ge},x.createElement(oH,null),n)))}),hH=["width","height","responsive","children","className","style","compact","title","desc"];function pH(e,t){if(e==null)return{};var n,a,o=mH(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(a=0;a<u.length;a++)n=u[a],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function mH(e,t){if(e==null)return{};var n={};for(var a in e)if({}.hasOwnProperty.call(e,a)){if(t.indexOf(a)!==-1)continue;n[a]=e[a]}return n}var gH=x.forwardRef((e,t)=>{var{width:n,height:a,responsive:o,children:u,className:s,style:f,compact:d,title:h,desc:m}=e,g=pH(e,hH),y=dr(g);return d?x.createElement(x.Fragment,null,x.createElement(Ef,{width:n,height:a}),x.createElement(AA,{otherAttributes:y,title:h,desc:m},u)):x.createElement(dH,{className:s,style:f,width:n,height:a,responsive:o,onClick:e.onClick,onMouseLeave:e.onMouseLeave,onMouseEnter:e.onMouseEnter,onMouseMove:e.onMouseMove,onMouseDown:e.onMouseDown,onMouseUp:e.onMouseUp,onContextMenu:e.onContextMenu,onDoubleClick:e.onDoubleClick,onTouchStart:e.onTouchStart,onTouchMove:e.onTouchMove,onTouchEnd:e.onTouchEnd},x.createElement(AA,{otherAttributes:y,title:h,desc:m,ref:t},x.createElement(BB,null,u)))});function Bg(){return Bg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)({}).hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e},Bg.apply(null,arguments)}var vH={top:5,right:5,bottom:5,left:5},yH={accessibilityLayer:!0,layout:"horizontal",stackOffset:"none",barCategoryGap:"10%",barGap:4,margin:vH,reverseStackOrder:!1,syncMethod:"index",responsive:!1},bH=x.forwardRef(function(t,n){var a,o=qn(t.categoricalChartProps,yH),{chartName:u,defaultTooltipEventType:s,validateTooltipEventTypes:f,tooltipPayloadSearcher:d,categoricalChartProps:h}=t,m={chartName:u,defaultTooltipEventType:s,validateTooltipEventTypes:f,tooltipPayloadSearcher:d,eventEmitter:void 0};return x.createElement(Kq,{preloadedState:{options:m},reduxStoreName:(a=h.id)!==null&&a!==void 0?a:u},x.createElement(kB,{chartData:h.data}),x.createElement(Xq,{layout:o.layout,margin:o.margin}),x.createElement(Vq,{accessibilityLayer:o.accessibilityLayer,barCategoryGap:o.barCategoryGap,maxBarSize:o.maxBarSize,stackOffset:o.stackOffset,barGap:o.barGap,barSize:o.barSize,syncId:o.syncId,syncMethod:o.syncMethod,className:o.className}),x.createElement(gH,Bg({},o,{ref:n})))}),xH=["axis"],wH=x.forwardRef((e,t)=>x.createElement(bH,{chartName:"LineChart",defaultTooltipEventType:"axis",validateTooltipEventTypes:xH,tooltipPayloadSearcher:g$,categoricalChartProps:e,ref:t}));const OA=T.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,TA=T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`,SH=T.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
`,AH=T.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`,EH=T.div`
  font-size: 12px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
`,Gm=T.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;

  &:last-child {
    margin-bottom: 0;
  }
`,Km=T.span`
  font-weight: 600;
  color: #1f2937;
`,OH=e=>{const{active:t,payload:n}=e;if(!t||!n||!n.length)return null;const a=n[0].payload;return E.jsxs(AH,{children:[E.jsxs(EH,{children:["Session ",a.sessionNumber]}),E.jsxs(Gm,{children:["Date: ",E.jsx(Km,{children:a.date})]}),E.jsxs(Gm,{children:["Average:"," ",E.jsx(Km,{children:a.averagePerArrow.toFixed(2)})]}),E.jsxs(Gm,{children:["Score: ",E.jsx(Km,{children:a.totalScore})," (",a.arrowCount," arrows)"]})]})},TH=({sessions:e,onSessionClick:t})=>{const n=e.map((o,u)=>({sessionNumber:u+1,averagePerArrow:o.average,sessionId:o.id,date:new Date(o.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric"}),totalScore:o.totalScore,arrowCount:o.arrowCount})).reverse(),a=o=>{t&&t(o.sessionId)};return e.length===0?E.jsxs(OA,{children:[E.jsx(TA,{children:"Session Consistency"}),E.jsx(SH,{children:"No session data available. Start recording sessions to see your consistency trends!"})]}):E.jsxs(OA,{children:[E.jsx(TA,{children:"Session Consistency"}),E.jsx(U8,{width:"100%",height:300,children:E.jsxs(wH,{data:n,margin:{top:5,right:20,left:0,bottom:5},children:[E.jsx(OC,{strokeDasharray:"3 3",stroke:"#e5e7eb"}),E.jsx(zC,{dataKey:"sessionNumber",label:{value:"Session Number",position:"insideBottom",offset:-5,style:{fontSize:12,fill:"#6b7280"}},tick:{fontSize:12,fill:"#6b7280"},stroke:"#9ca3af"}),E.jsx(PC,{label:{value:"Average Per Arrow",angle:-90,position:"insideLeft",style:{fontSize:12,fill:"#6b7280"}},tick:{fontSize:12,fill:"#6b7280"},stroke:"#9ca3af",domain:[0,10]}),E.jsx(B$,{content:E.jsx(OH,{}),cursor:{stroke:"#3b82f6",strokeWidth:2}}),E.jsx(_C,{type:"monotone",dataKey:"averagePerArrow",stroke:"#3b82f6",strokeWidth:2,dot:{fill:"#3b82f6",r:4,cursor:t?"pointer":"default"},activeDot:{r:6,fill:"#2563eb",cursor:t?"pointer":"default",onClick:o=>{t&&o&&typeof o=="object"&&a(o)}}})]})})]})},jH=T.div`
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
`,CH=T.svg`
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
`,Vl=T.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`,MH=T.circle`
  stroke: ${e=>e.$isMiss?"#9ca3af":e.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${e=>e.$isMiss?"#6b7280":e.$isX?"#ff0000":"#ff6b6b"};
  opacity: ${e=>e.$isMiss?.7:.9};
`,kH=T.text`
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
`,DH=T.circle`
  fill: none;
  stroke: ${vo.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`,Ig=({size:e,arrows:t,width:n=300,height:a=300,showNumbers:o=!0,showArrowScores:u=!0,expansionFactor:s=1.5,"data-testid":f})=>{const d=Fl[e],h=n*s,m=a*s,g=h/2,y=m/2,b=n/d.totalDiameter,A=[...d.rings].sort((S,w)=>w.outerRadius-S.outerRadius);return E.jsx(jH,{"data-testid":f,children:E.jsxs(CH,{width:h,height:m,viewBox:`0 0 ${h} ${m}`,children:[E.jsx("circle",{cx:g,cy:y,r:d.totalDiameter/2*b,fill:"#ffffff"}),A.map(S=>E.jsx("g",{children:E.jsx("circle",{cx:g,cy:y,r:S.outerRadius*b,fill:S.color,stroke:vo.RING_LINE,strokeWidth:S.ring%2===1?2:1})},S.ring)),E.jsx(DH,{cx:g,cy:y,r:d.xRingRadius*b}),o&&d.rings.map(S=>{const w=(S.innerRadius+S.outerRadius)/2*b,j=S.color===vo.WHITE?"#000000":"#ffffff",M=14;return E.jsxs("g",{children:[E.jsx(Vl,{x:g,y:y-w,fontSize:M,fill:j,children:S.score}),E.jsx(Vl,{x:g,y:y+w,fontSize:M,fill:j,children:S.score}),E.jsx(Vl,{x:g-w,y,fontSize:M,fill:j,children:S.score}),E.jsx(Vl,{x:g+w,y,fontSize:M,fill:j,children:S.score})]},`text-${S.ring}`)}),E.jsx(Vl,{x:g,y,fontSize:12,fill:"#000000",fontWeight:"bold",children:"X"}),t.map(S=>{const w=BA(S.x,S.y,n,a,e),j=w.x+(h-n)/2,M=w.y+(m-a)/2;return E.jsxs("g",{"data-arrow":"true",children:[E.jsx(MH,{cx:j,cy:M,r:6,$isX:S.isX,$isMiss:S.isMiss,"data-arrow":"true"}),u&&E.jsx(kH,{x:j,y:M,$isMiss:S.isMiss,children:S.isMiss?"M":S.isX?"X":S.score})]},S.id)})]})})},jA=T.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,os=T.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #3b82f6;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
`,ls=T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`,us=T.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 4px;
`,cs=T.span`
  cursor: help;
  color: #9ca3af;
  font-size: 14px;
`,ss=T.div`
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
`,fs=T.span`
  font-size: 16px;
  font-weight: 600;
  color: #6b7280;
  margin-left: 4px;
`,_H=T.div`
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-transform: capitalize;
  background: ${e=>{switch(e.$assessment){case"excellent":return"#d1fae5";case"good":return"#dbeafe";case"fair":return"#fef3c7";case"needs-work":return"#fee2e2";default:return"#f3f4f6"}}};
  color: ${e=>{switch(e.$assessment){case"excellent":return"#065f46";case"good":return"#1e40af";case"fair":return"#92400e";case"needs-work":return"#991b1b";default:return"#374151"}}};
`,zH=T.div`
  margin-top: 4px;
`,PH=T.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`,NH=T.div`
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
`,ds=T.div`
  position: relative;
`,RH=({metrics:e})=>{const[t,n]=x.useState(null),a=s=>f=>{const d=f.currentTarget.getBoundingClientRect();n({text:s,x:d.left+d.width/2,y:d.top-10})},o=()=>{n(null)};if(!e)return E.jsx(jA,{children:E.jsxs(PH,{children:["Select a session to view grouping analysis.",E.jsx("br",{}),"Requires at least 3 arrows to calculate grouping metrics."]})});const u=s=>s.toFixed(2);return E.jsxs(jA,{children:[E.jsx(ds,{children:E.jsxs(os,{children:[E.jsx(ls,{children:E.jsxs(us,{children:["Mean Radius (MR)",E.jsx(cs,{onMouseEnter:a("Average distance of all arrows from the group center"),onMouseLeave:o,children:"ⓘ"})]})}),E.jsxs(ss,{children:[u(e.meanRadius),E.jsx(fs,{children:"cm"})]})]})}),E.jsx(ds,{children:E.jsxs(os,{children:[E.jsx(ls,{children:E.jsxs(us,{children:["CEP",E.jsx(cs,{onMouseEnter:a("Circular Error Probable: radius containing 50% of arrows (≈ 0.94 × MR)"),onMouseLeave:o,children:"ⓘ"})]})}),E.jsxs(ss,{children:[u(e.cep),E.jsx(fs,{children:"cm"})]})]})}),E.jsx(ds,{children:E.jsxs(os,{children:[E.jsx(ls,{children:E.jsxs(us,{children:["Radial SD",E.jsx(cs,{onMouseEnter:a("Standard deviation of arrow distances from center"),onMouseLeave:o,children:"ⓘ"})]})}),E.jsxs(ss,{children:[u(e.radialStdDev),E.jsx(fs,{children:"cm"})]})]})}),E.jsx(ds,{children:E.jsxs(os,{children:[E.jsx(ls,{children:E.jsxs(us,{children:["Extreme Spread",E.jsx(cs,{onMouseEnter:a("Maximum distance between any two arrows in the group"),onMouseLeave:o,children:"ⓘ"})]})}),E.jsxs(ss,{children:[u(e.extremeSpread),E.jsx(fs,{children:"cm"})]})]})}),E.jsx(zH,{children:E.jsx(_H,{$assessment:e.assessment,children:e.assessment.replace("-"," ")})}),t&&E.jsx(NH,{style:{left:t.x,top:t.y,transform:"translateX(-50%) translateY(-100%)"},children:t.text})]})},CA=T.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,MA=T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`,LH=T.div`
  margin-bottom: 20px;
`,$H=T.select`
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
`,UH=T.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`,BH=T.div`
  display: flex;
  flex-direction: column;
`,IH=T.div`
  display: flex;
  flex-direction: column;
`,qH=T.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`,HH=T.div`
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
`,YH=({data:e})=>{const[t,n]=x.useState(""),a=e.sessions.filter(d=>e.groupingMetrics[d.id]&&d.arrowCount>=3);Br.useEffect(()=>{a.length>0&&!t&&n(a[0].id)},[a,t]);const o=a.find(d=>d.id===t),u=o?e.groupingMetrics[o.id]:null,s=o?o.ends.flatMap(d=>d.arrows):[],f=o?.ends[0]?.targetSize||"40cm";return a.length===0?E.jsxs(CA,{children:[E.jsx(MA,{children:"Grouping Analysis"}),E.jsxs(qH,{children:["No sessions with sufficient data for grouping analysis.",E.jsx("br",{}),"Grouping metrics require at least 3 arrows per session."]})]}):E.jsxs(CA,{children:[E.jsx(MA,{children:"Grouping Analysis"}),E.jsx(LH,{children:E.jsx($H,{value:t,onChange:d=>n(d.target.value),children:a.map((d,h)=>{const m=new Date(d.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});return E.jsxs("option",{value:d.id,children:["Session ",a.length-h,": ",m," (",d.arrowCount," arrows, ",d.totalScore," points)"]},d.id)})})}),E.jsxs(UH,{children:[E.jsx(BH,{children:E.jsx(HH,{children:o&&E.jsx(Ig,{size:f,arrows:s,width:400,height:400,showNumbers:!1,showArrowScores:!0})})}),E.jsx(IH,{children:E.jsx(RH,{metrics:u})})]})]})},GH=T.div`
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
`,KH=T.div`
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
`,XH=T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 2px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,VH=T.h2`
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`,ZH=T.button`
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
`,QH=T.div`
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
`,FH=T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 80px 20px;
  color: #6b7280;
  font-size: 16px;
`,WH=T.div`
  padding: 40px 20px;
  text-align: center;
`,JH=T.h3`
  font-size: 18px;
  font-weight: 600;
  color: #ef4444;
  margin: 0 0 12px 0;
`,eY=T.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`,tY=T.button`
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
`,nY=({isOpen:e,onClose:t})=>{const{data:n,loading:a,error:o,filters:u,setFilters:s,refetch:f}=e_(void 0,e);x.useEffect(()=>{const h=m=>{m.key==="Escape"&&e&&t()};return e&&(document.addEventListener("keydown",h),document.body.style.overflow="hidden"),()=>{document.removeEventListener("keydown",h),document.body.style.overflow="unset"}},[e,t]);const d=h=>{h.target===h.currentTarget&&t()};return e?E.jsx(GH,{$isOpen:e,onClick:d,children:E.jsxs(KH,{children:[E.jsxs(XH,{children:[E.jsx(VH,{children:"Performance Metrics"}),E.jsx(ZH,{onClick:t,"aria-label":"Close modal",children:"×"})]}),E.jsxs(QH,{children:[E.jsx(u_,{filters:u,onFiltersChange:s}),a&&E.jsx(FH,{children:"Loading metrics..."}),o&&E.jsxs(WH,{children:[E.jsx(JH,{children:"Error Loading Metrics"}),E.jsx(eY,{children:o}),E.jsx(tY,{onClick:f,children:"Retry"})]}),!a&&!o&&n&&E.jsxs(E.Fragment,{children:[E.jsx(s_,{summary:n.summary}),E.jsx(TH,{sessions:n.sessions}),E.jsx(YH,{data:n})]})]})]})}):null},rY=T.button`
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
`,kA=()=>{const[e,t]=x.useState(!1),n=x.useRef(null),a=()=>{t(!0)},o=()=>{t(!1)};return E.jsxs(E.Fragment,{children:[E.jsx(rY,{ref:n,onClick:a,"aria-label":"View Performance Metrics",title:"View Performance Metrics","data-testid":"metrics-button",children:"📊"}),E.jsx(nY,{isOpen:e,onClose:o})]})};class aY{constructor(){an(this,"listeners",new Set);an(this,"_isOnline",Gg);an(this,"handleOnline",()=>{this._isOnline=!0,this.notifyListeners(!0)});an(this,"handleOffline",()=>{this._isOnline=!1,this.notifyListeners(!1)})}async verifyConnectivity(){}get isOnline(){return this._isOnline}addListener(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}notifyListeners(t){this.listeners.forEach(n=>{try{n(t)}catch{}})}async checkConnectivity(){return await this.verifyConnectivity(),this._isOnline}destroy(){window.removeEventListener("online",this.handleOnline),window.removeEventListener("offline",this.handleOffline),this.listeners.clear()}}const ka=new aY;function iY(){const[e,t]=Br.useState(ka.isOnline);return Br.useEffect(()=>ka.addListener(t),[]),e}function Zn(){return ka.isOnline}function oY(e,t){return t?e.sessionToken&&e.sessionToken!==t?{action:"drop",reason:"token-mismatch"}:!e.sessionToken&&e.type!=="upload-picture"?{action:"drop",reason:"no-item-token"}:{action:"replay",token:e.sessionToken??t}:{action:"defer"}}function lY(e){return{"Content-Type":"application/json","X-Session-Token":e}}const DA=5,uY=1e3,cY=6e4;class sY{constructor(){an(this,"listeners",new Set);an(this,"isSyncing",!1);an(this,"pendingCount",0);an(this,"lastSyncTime");an(this,"lastError");an(this,"syncIntervalId");an(this,"handleNetworkChange",t=>{t&&!this.isSyncing&&setTimeout(()=>this.syncAll(),1e3)});ka.addListener(this.handleNetworkChange),this.updatePendingCount(),this.syncIntervalId=window.setInterval(()=>{ka.isOnline&&!this.isSyncing&&this.syncAll()},3e4)}async updatePendingCount(){try{const t=await Jh();this.pendingCount=t.length,this.notifyListeners()}catch{}}getStatus(){return{isSyncing:this.isSyncing,pendingCount:this.pendingCount,lastSyncTime:this.lastSyncTime,lastError:this.lastError}}addListener(t){return this.listeners.add(t),t(this.getStatus()),()=>{this.listeners.delete(t)}}notifyListeners(){const t=this.getStatus();this.listeners.forEach(n=>{try{n(t)}catch{}})}async syncAll(){if(!this.isSyncing&&ka.isOnline){this.isSyncing=!0,this.lastError=void 0,this.notifyListeners();try{const t=await Jh();if(t.length===0)return;const n=t.sort((a,o)=>a.timestamp-o.timestamp);for(const a of n)await this.syncItem(a);this.lastSyncTime=Date.now()}catch(t){this.lastError=t instanceof Error?t.message:"Unknown error"}finally{this.isSyncing=!1,await this.updatePendingCount()}}}async syncItem(t){const n=dk(t);try{const a=await Ca(),o=oY(n,a);if(o.action==="defer")return;if(o.action==="drop"){await Rl(n.id);return}if(n.type==="upload-picture")await this.syncPictureUpload(n,o.token);else{const u=await fetch(n.endpoint,{method:n.method,headers:lY(o.token),body:JSON.stringify(n.data)});if(!u.ok){if(u.status===401||u.status===403){const s=await u.json().catch(()=>({}));if(s.code!=="ORIGIN_NOT_ALLOWED"&&(s.code==="SESSION_NOT_FOUND"||s.error?.includes("expired")||s.error?.includes("invalid"))){await Rl(n.id);return}}throw new Error(`HTTP ${u.status}: ${u.statusText}`)}await Rl(n.id)}}catch(a){if(n.retryCount+=1,n.lastError=a instanceof Error?a.message:"Unknown error",n.retryCount>=DA)await A1(n);else{const o=Math.min(uY*Math.pow(2,n.retryCount),cY);await A1(n),await new Promise(u=>setTimeout(u,o))}}}async syncPictureUpload(t,n){try{const a=t.data,{pictureId:o,sessionId:u,endId:s}=a,f=await hk(o);if(!f)throw new Error(`Picture ${o} not found in offline storage`);if(!f.blob)throw new Error(`Picture ${o} has no blob data`);const d=new FormData,h=new File([f.blob],`picture_${o}.jpg`,{type:f.mimeType});d.append("endPicture",h);const m=await fetch(t.endpoint,{method:"POST",headers:{"X-Session-Token":n},body:d});if(!m.ok){const y=await m.text();throw new Error(`HTTP ${m.status}: ${m.statusText} - ${y}`)}const g=await m.json();await pk(o),await Rl(t.id)}catch(a){throw a}}async triggerSync(){return this.syncAll()}async clearFailedSyncs(){const t=await Jh();for(const n of t)n.retryCount>=DA&&await Rl(n.id);await this.updatePendingCount()}destroy(){this.syncIntervalId&&clearInterval(this.syncIntervalId),this.listeners.clear()}}const nf=new sY;function fY(){const[e,t]=Br.useState(nf.getStatus());return Br.useEffect(()=>nf.addListener(t),[]),e}function dY(){return nf.triggerSync()}const Qn=e=>e.startsWith("offline_");function _A(e,t,n){const a=e.ends.map(f=>t.includes(f.id)&&f.arrows.some(d=>d.id===n.id)?{...f,arrows:f.arrows.filter(d=>d.id!==n.id),endTotal:f.endTotal-n.score}:f),o=a.flatMap(f=>f.arrows),u=a.reduce((f,d)=>f+d.endTotal,0),s=o.length;return{...e,ends:a,totalScore:u,arrowCount:s,xCount:o.filter(f=>f.isX).length,tenCount:o.filter(f=>f.score===10).length,average:s>0?u/s:0}}function hY(e){const{targetSize:t,distance:n}=e,[a,o]=x.useState(null),[u,s]=x.useState(!0),f=x.useMemo(()=>a&&a.ends[a.ends.length-1]||null,[a]),d=a?.isComplete||!1,h=!!(f&&!u),m=f?f.arrows.length>0:!1,g=x.useRef(null);x.useLayoutEffect(()=>{g.current=a},[a]);const y=x.useRef(!1),[b,A]=x.useState(!1),S=x.useRef(!1),w=x.useRef(null),j=x.useRef(new Map),M=x.useRef(new Map),k=x.useRef(Promise.resolve()),P=x.useRef(Promise.resolve()),_=x.useRef(new Map),L=x.useRef(Promise.resolve()),Y=x.useRef(new Set),Q=x.useCallback(q=>j.current.get(q)??q,[]),W=x.useCallback(q=>{const N=k.current.then(q);return k.current=N.catch(()=>{}),N},[]),le=x.useCallback((q,N,K)=>{const ne=q.map(Q);if(ne.every(re=>!Qn(re)))return K(ne);const V=ne.map(re=>Qn(re)?M.current.get(re):Promise.resolve(re));if(V.some(re=>!re))return null;const ie=P.current.then(async()=>{const re=await Promise.all(V);return re.some(me=>!me)?null:K(re)});return P.current=ie.catch(()=>{}),ie},[Q]),te=x.useCallback(async(q,N,K)=>{const ne=await Rc(q);for(const V of ne)await E1({...V,endId:N,sessionId:K??V.sessionId})},[]),ae=x.useCallback(async q=>{const N=(await Lc(q)).sort((K,ne)=>K.endNumber-ne.endNumber);return Promise.all(N.map(async K=>({end:K,arrows:(await Rc(K.id)).filter(ne=>!ne.isSynced&&!_.current.has(ne.id)).sort((ne,V)=>ne.timestamp-V.timestamp)})))},[]),ue=x.useCallback(async q=>{const N=await ur(q);return N?(await ae(q)).some(({arrows:ne})=>ne.length>0)?(N.isSynced&&await Dr({...N,isSynced:!1}),!1):(N.isSynced||await Dr({...N,isSynced:!0}),!0):!1},[ae]),ge=x.useCallback(async(q,N)=>{if(!N)return;const K=await ur(q);K&&K.backendStartTime!==N&&await Dr({...K,backendStartTime:N})},[]),ye=x.useCallback(async(q,N,{markSynced:K,backendStartTime:ne})=>{const V=N.get(q.sessionId);await W(async()=>{try{await O1(q.sessionId,V),await ge(V,ne);for(const[ie,re]of N)ie!==q.sessionId&&(await $c(ie,re),await te(ie,re,V));K&&await ue(V),await Uc(N)}catch{}N.forEach((ie,re)=>j.current.set(re,ie))}),o(ie=>!ie||ie.id!==q.sessionId?ie:{...ie,id:V,ends:ie.ends.map(re=>N.has(re.id)?{...re,id:N.get(re.id)}:re)})},[W,te,ue,ge]),$=x.useCallback(async(q,N)=>{let K=()=>{};const ne=await W(async()=>{const ie=await T1(q);return!ie||ie.isSynced?null:(_.current.set(q,new Promise(re=>{K=re})),ie)});if(!ne)return!1;let V=null;try{return V=(await ep.addArrow(N,{x:ne.x,y:ne.y,score:ne.score,isX:ne.isX,isMiss:ne.score===0,timestamp:ne.timestamp}))?.id??null,await W(()=>tp(q,V??void 0)),!0}finally{_.current.delete(q),K(V)}},[W]),X=x.useCallback(async q=>{const N=q.id,K=await ae(N);let ne=0;const V=K.some(({end:re,arrows:me})=>me.length>0&&!Qn(Q(re.id)));let ie=null;if(V)try{const re=await Fn.getSession(N);ie=new Map(re.ends.map(me=>[me.id,[...me.arrows]]))}catch(re){return re instanceof mk&&re.status===404?(await W(async()=>{const me=await ur(N);me&&!me.isSynced&&await Dr({...me,isSynced:!0})}),"orphaned"):K.reduce((me,de)=>me+de.arrows.length,0)}for(let re=0;re<K.length;re++){const{end:me,arrows:de}=K[re];if(de.length===0)continue;let he=Q(me.id);if(Qn(he)){const ze=M.current.get(me.id);he=ze&&await ze||he}if(Qn(he))try{const ze=await Fn.createEnd(N,{bowType:q.settings.bowType,distance:q.settings.distance,targetSize:q.settings.targetSize});if(!ze.id)throw new Error("No end id returned");const Le=me.id,Ee=ze.id;await W(async()=>{await $c(Le,Ee),await te(Le,Ee),await Uc(new Map([[Le,Ee]])),j.current.set(Le,Ee)}),M.current.delete(Le),he=Ee}catch{ne+=K.slice(re).reduce((Le,Ee)=>Le+Ee.arrows.length,0);break}let Ce=0;const He=ie?.get(he)??[];for(const ze of de){const Le=He.findIndex(Ee=>Ee.timestamp===ze.timestamp);if(Le!==-1){const[Ee]=He.splice(Le,1);await W(()=>tp(ze.id,Ee.id));continue}try{await $(ze.id,he)&&Ce++}catch{ne++}}Ce>0&&(q.isComplete||re<K.length-1)&&await Fn.finishEnd(N,he).catch(ze=>{})}return ne},[ae,Q,W,te,$]),oe=x.useCallback(q=>{const N=L.current.then(async()=>{await Promise.allSettled([..._.current.values()]);let K=await ur(q);if(!K||K.isSynced)return;if(Qn(K.id)){if(!K.isComplete||Y.current.has(K.id))return;const V=K.id,ie=(await Lc(V)).sort((he,Ce)=>he.endNumber-Ce.endNumber);if(ie.length===0)return;const re=await np.createInitialSession({targetSize:K.settings.targetSize,bowType:K.settings.bowType,distance:{value:parseInt(K.settings.distance.replace(/[^0-9]/g,""),10),label:K.settings.distance}}),me=re.session.id,de=new Map([[V,me],[ie[0].id,re.initialEnd.id]]);if(await W(async()=>{await O1(V,me),await ge(me,re.session.startTime||Date.now()),await $c(ie[0].id,re.initialEnd.id),await te(ie[0].id,re.initialEnd.id,me),await Uc(de),de.forEach((he,Ce)=>j.current.set(Ce,he))}),K=await ur(me),!K)return}const ne=await X(K);if(ne!=="orphaned"){if(ne>0)throw new Error(`${ne} arrow(s) of session ${K.id} not uploaded yet`);if(K.isComplete){await Fn.updateSession(K.id,{endTime:Math.max(K.endTime??K.lastModified,(K.backendStartTime??0)+1),isComplete:!0});const V=K.id;await W(()=>ue(V))}}});return L.current=N.catch(()=>{}),N},[W,te,X,ue,ge]),fe=x.useCallback((q,N)=>{q.backendState="pending",Y.current.add(q.sessionId);const K=(async()=>{let ne;try{const V=await np.createInitialSession(N);ne={sessionId:V.session.id,endId:V.initialEnd.id,startTime:V.session.startTime}}catch{return q.backendState="local",M.current.delete(q.sessionId),M.current.delete(q.endId),Y.current.delete(q.sessionId),null}return await ye(q,new Map([[q.sessionId,ne.sessionId],[q.endId,ne.endId]]),{markSynced:!0,backendStartTime:ne.startTime}),q.backendState="created",Y.current.delete(q.sessionId),ne})();M.current.set(q.sessionId,K.then(ne=>ne?.sessionId??null)),M.current.set(q.endId,K.then(ne=>ne?.endId??null))},[ye]),Se=x.useCallback(q=>{if(q.backendState!=="local"||!Zn())return;q.backendState="pending",Y.current.add(q.sessionId);let N=()=>{};const K=new Promise(ie=>{N=ie}),ne=[],V=()=>{q.backendState="local",ne.forEach(ie=>M.current.delete(ie)),Y.current.delete(q.sessionId),N(null)};(async()=>{const ie=await W(async()=>{const He=await ur(q.sessionId);if(!He||He.isComplete)return null;const ze=(await Lc(q.sessionId)).sort((Ee,Ye)=>Ee.endNumber-Ye.endNumber),Le=await Promise.all(ze.map(async Ee=>({end:Ee,arrows:(await Rc(Ee.id)).sort((Ye,Pe)=>Ye.timestamp-Pe.timestamp)})));for(const Ee of[q.sessionId,...ze.map(Ye=>Ye.id)])ne.push(Ee),M.current.set(Ee,K.then(Ye=>Ye?.get(Ee)??null));return{record:He,endsWithArrows:Le}});if(!ie||ie.endsWithArrows.length===0){V(),oe(q.sessionId).catch(He=>{});return}const re=ie.record.settings;let me;try{me=await np.createInitialSession({targetSize:re.targetSize,bowType:re.bowType,distance:{value:parseInt(re.distance.replace(/[^0-9]/g,""),10),label:re.distance}})}catch{V();return}const de=me.session.id,he=new Map([[q.sessionId,de]]),{endsWithArrows:Ce}=ie;for(let He=0;He<Ce.length;He++){const{end:ze,arrows:Le}=Ce[He];try{const Ee=He===0?me.initialEnd.id:(await Fn.createEnd(de,{bowType:re.bowType,distance:re.distance,targetSize:re.targetSize})).id;he.set(ze.id,Ee);for(const Ye of Le)try{await $(Ye.id,Ee)}catch{}He<Ce.length-1&&await Fn.finishEnd(de,Ee).catch(Ye=>{})}catch{break}}await ye(q,he,{markSynced:!1,backendStartTime:me.session.startTime}),q.backendState="created",Y.current.delete(q.sessionId),N(he),nf.triggerSync().catch(()=>{}),oe(de).catch(He=>{})})().catch(ie=>{q.backendState==="pending"&&V()})},[W,ye,oe,$]),Re=x.useCallback((q,N)=>{const K=w.current;if(!K||K.sessionId!==q.id)return;const ne={targetSize:N.targetSize||t,bowType:N.bowType||e.bowType||"recurve",distance:N.distance||n};if(!K.localPersist){const V=Date.now();K.localPersist=W(async()=>{await Dr({id:K.sessionId,startTime:K.startTime,totalScore:0,arrowCount:0,xCount:0,tenCount:0,average:0,isComplete:!1,isSynced:!1,lastModified:V,settings:{bowType:ne.bowType||"recurve",distance:ne.distance.label,targetSize:ne.targetSize},endIds:[K.endId]}),await j1({id:K.endId,sessionId:K.sessionId,endNumber:1,arrowIds:[],isSynced:!1,lastModified:V})}),K.localPersist.catch(ie=>{})}K.backendState==="none"?Zn()?fe(K,ne):K.backendState="local":K.backendState==="local"&&Se(K)},[W,fe,Se,t,n,e.bowType]),Oe=x.useCallback(async(q=!1)=>{if(!(!q&&a)&&!(!q&&S.current)){S.current=!0,s(!0);try{const N=Zn();if(!q)try{const me=await C1();if(me.length>0&&N){const he=me.filter(Ce=>Ce.isComplete||!Qn(Ce.id));he.length>0&&Promise.all(he.map(Ce=>oe(Ce.id).catch(He=>{}))).then(()=>{})}const de=me.filter(he=>!he.isComplete);if(de.length>0){const he=de.sort((Le,Ee)=>Ee.lastModified-Le.lastModified)[0],Ce=await Lc(he.id),He=await Promise.all(Ce.map(async Le=>{const Ye=(await Rc(Le.id)).map(Pt=>({id:Pt.id,x:Pt.x,y:Pt.y,score:Pt.score,isX:Pt.isX,isMiss:Pt.score===0,timestamp:Pt.timestamp})),Pe=Ye.reduce((Pt,Jr)=>Pt+Jr.score,0),zt=parseInt(he.settings.distance,10),pt=he.settings.distance.replace(/^\d+/,"");return{id:Le.id,endNumber:Le.endNumber,endTotal:Pe,arrows:Ye,bowType:he.settings.bowType,distance:{value:zt,label:he.settings.distance,unit:pt},targetSize:he.settings.targetSize,numArrows:Ye.length}}));He.sort((Le,Ee)=>Le.endNumber-Ee.endNumber);const ze={id:he.id,startTime:he.startTime,endTime:he.endTime,totalScore:he.totalScore,arrowCount:he.arrowCount,xCount:he.xCount,tenCount:he.tenCount,average:he.average,ends:He,isComplete:he.isComplete};w.current=null,o(ze),s(!1),S.current=!1;return}}catch{}const K=`offline_session_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,ne=`offline_end_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,V=Date.now(),ie={id:ne,endNumber:1,endTotal:0,arrows:[],bowType:e.bowType||"recurve",distance:e.distance,targetSize:e.targetSize,numArrows:0},re={id:K,startTime:V,endTime:void 0,totalScore:0,arrowCount:0,xCount:0,tenCount:0,average:0,ends:[ie],isComplete:!1};w.current={sessionId:K,endId:ne,startTime:V,localPersist:null,backendState:"none"},o(re),s(!1)}catch{s(!1),S.current=!1}finally{S.current=!1}}},[a,e,oe]),je=x.useCallback(async(q,N,K,ne)=>{if(!f||!a)return;const V=f.targetSize??t,{x:ie,y:re}=gk(q,N,K,ne,V),me=vk(ie,re,V),de={id:`arrow_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,x:ie,y:re,score:me.score,isX:me.isX,isMiss:me.score===0,timestamp:Date.now()};Re(a,f);let he=null,Ce=null;const He=Zn();He&&_.current.set(de.id,new Promise(Ee=>{he=Ye=>{_.current.delete(de.id),Ee(Ye)}}));const ze=()=>{const Ee=he;he=null,Ee?.(Ce)},Le=()=>W(async()=>{const Ee=await ur(Q(a.id));Ee?.isSynced&&await Dr({...Ee,isSynced:!1})}).catch(()=>{});try{await W(async()=>{const Pe=Q(a.id),zt=Q(f.id),pt={id:de.id,endId:zt,sessionId:Pe,score:de.score,isX:de.isX,x:de.x,y:de.y,timestamp:de.timestamp,isSynced:!1};await E1(pt);const Pt=!Qn(Pe),Jr=Zn(),wi=await ur(Pe),Yn=wi??a,ea=Pt&&Jr&&wi?.isSynced===!0,Je=Yn.totalScore+de.score,Gn=Yn.arrowCount+1,La={id:Pe,startTime:a.startTime,endTime:a.endTime,totalScore:Je,arrowCount:Gn,xCount:Yn.xCount+(de.isX?1:0),tenCount:Yn.tenCount+(de.score===10?1:0),average:Je/Gn,isComplete:a.isComplete,isSynced:!!ea,lastModified:Date.now(),settings:{bowType:f.bowType||"recurve",distance:f.distance?.label||n.label,targetSize:f.targetSize||t},endIds:a.ends.map(Bo=>Bo.id).filter(Bo=>Bo!==void 0).map(Q)};await Dr(La)});const Ee=[f.id,Q(f.id)];o(Pe=>{if(!Pe)return Pe;const zt=Pe.ends.map(Je=>Ee.includes(Je.id)?{...Je,arrows:[...Je.arrows,de],endTotal:Je.endTotal+de.score}:Je),pt=zt.reduce((Je,Gn)=>Je+Gn.endTotal,0),Pt=zt.reduce((Je,Gn)=>Je+Gn.arrows.length,0),Jr=zt.flatMap(Je=>Je.arrows),wi=Jr.filter(Je=>Je.isX).length,Yn=Jr.filter(Je=>Je.score===10).length,ea=Pt>0?pt/Pt:0;return{...Pe,ends:zt,totalScore:pt,arrowCount:Pt,xCount:wi,tenCount:Yn,average:ea}});const Ye=He&&Zn()&&f.id?le([f.id],"arrow",([Pe])=>ep.addArrow(Pe,{x:de.x,y:de.y,score:de.score,isX:de.isX,isMiss:de.isMiss,timestamp:de.timestamp})):null;Ye?Ye.then(async Pe=>{if(!Pe){await Le();return}Ce=Pe.id??null,await W(()=>tp(de.id,Pe.id??void 0))}).catch(async Pe=>{await Le()}).finally(ze):(await Le(),ze())}catch{ze()}},[f,a,t,n,Re,W,Q,le]),qe=x.useCallback(async()=>{if(y.current)return;const q=g.current,N=q?.ends[q.ends.length-1];if(!q||!N||N.arrows.length===0)return;const K=N.arrows[N.arrows.length-1];y.current=!0,A(!0);try{let ne,V;await W(async()=>{ne=(await T1(K.id))?.backendId,V=_.current.get(K.id),await yk(K.id);const re=Q(q.id),me=!Qn(re),de=Zn(),he=await ur(re),Ce=he??q,He=me&&de&&he?.isSynced===!0,ze=Math.max(Ce.arrowCount-1,0),Le=Ce.totalScore-K.score,Ee={id:re,startTime:q.startTime,endTime:q.endTime,totalScore:Le,arrowCount:ze,xCount:Ce.xCount-(K.isX?1:0),tenCount:Ce.tenCount-(K.score===10?1:0),average:ze>0?Le/ze:0,isComplete:q.isComplete,isSynced:!!He,lastModified:Date.now(),settings:{bowType:N.bowType||"recurve",distance:N.distance?.label||n.label,targetSize:N.targetSize||t},endIds:q.ends.map(Ye=>Ye.id).filter(Ye=>Ye!==void 0).map(Q)};await Dr(Ee)});const ie=[N.id,Q(N.id)];if(g.current=_A(q,ie,K),o(re=>re&&_A(re,ie,K)),Zn()){const re=async de=>{const he=Q(de);return Qn(he)?await M.current.get(de)??null:he};(async()=>{let de=ne??(V?await V:null);if(!de&&N.id){const he=await re(q.id),Ce=await re(N.id);if(!he||!Ce)return"not on backend";de=(await Fn.getSession(he)).ends.find(ze=>ze.id===Ce)?.arrows.find(ze=>ze.timestamp===K.timestamp)?.id??null}return de?(await ep.removeArrow(de),"removed"):"not on backend"})().then(de=>{}).catch(de=>{})}}catch(ne){throw ne}finally{y.current=!1,A(!1)}},[n,t,W,Q]),Be=x.useCallback(async()=>{if(!(!f||f.arrows.length===0||!a))try{const q=`offline_end_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,N=f.endNumber+1,K={id:q,endNumber:N,endTotal:0,arrows:[],bowType:f.bowType,distance:f.distance,targetSize:f.targetSize,numArrows:0};await W(()=>j1({id:q,sessionId:Q(a.id),endNumber:N,arrowIds:[],isSynced:!1,lastModified:Date.now()}));const ne=[f.id,Q(f.id)];if(o(V=>V&&{...V,ends:[...V.ends.map(ie=>ne.includes(ie.id)?{...ie,numArrows:ie.arrows.length}:ie),K]}),Zn()&&f.id){const V=le([a.id,f.id],"finish end",async([ie,re])=>{await Fn.finishEnd(ie,re);const de=(await Fn.createEnd(ie,{bowType:f.bowType,distance:f.distance?.label||"18m",targetSize:f.targetSize})).id;return de?(await W(async()=>{await $c(q,de),await te(q,de),await Uc(new Map([[q,de]])),j.current.set(q,de)}),o(he=>he&&{...he,ends:he.ends.map(Ce=>Ce.id===q?{...Ce,id:de}:Ce)}),de):null});if(V){const ie=V.catch(re=>null);M.current.set(q,ie),await ie}}}catch{}},[f,a,W,Q,te,le]),qt=x.useCallback(async()=>{if(a)try{const q=Date.now();o(N=>{if(!N)return N;const ne=f&&f.arrows.length===0?N.ends.slice(0,-1):N.ends;return{...N,ends:ne,endTime:q,isComplete:!0}}),await W(async()=>{const N=Q(a.id),K=await ur(N);K&&(K.endTime=q,K.isComplete=!0,K.lastModified=Date.now(),K.isSynced=!1,await Dr(K))}),Zn()&&(le([a.id],"session finish",([K])=>oe(K))??oe(Q(a.id))).then(()=>{}).catch(K=>{})}catch{}},[a,f,W,Q,le,oe]),_t=x.useRef(!1),cn=x.useCallback(async()=>{_t.current=!0,S.current=!1,o(null),s(!0);try{await Oe(!0)}catch{o(null)}finally{s(!1),_t.current=!1}},[Oe]),J=x.useRef(!1);x.useEffect(()=>{if(!a&&u&&!J.current&&!_t.current){J.current=!0;const q=setTimeout(()=>{u&&!a&&(s(!1),J.current=!1)},1e4);Oe().catch(N=>{s(!1),J.current=!1}).finally(()=>{clearTimeout(q)})}},[a,u,Oe]);const Te=x.useCallback(async(q,N,K)=>{if(!(!f||!a||!f.id))try{const ne=[f.id,Q(f.id)];o(V=>V&&{...V,ends:V.ends.map(ie=>ne.includes(ie.id)?{...ie,bowType:q,distance:N,targetSize:K}:ie)}),Zn()&&le([a.id,f.id],"end settings",([V,ie])=>Fn.updateEnd(V,ie,{targetSize:K,distance:N.label,bowType:q}))?.then(V=>{}).catch(V=>{})}catch{}},[f,a,Q,le]);return x.useEffect(()=>{const q=async()=>{const N=w.current;N&&N.backendState==="local"&&Se(N);try{const ne=(await C1()).filter(V=>V.isComplete||!Qn(V.id));ne.length>0&&await Promise.all(ne.map(V=>oe(V.id).catch(ie=>{})))}catch{}};return window.addEventListener("online",q),()=>{window.removeEventListener("online",q)}},[oe,Se]),{session:a,currentEnd:f,isLoading:u,isSessionComplete:d,canAddArrow:h,canFinishEnd:m,startSession:Oe,addArrow:je,removeLastArrow:qe,isUndoing:b,finishCurrentEnd:Be,finishSession:qt,resetSession:cn,updateCurrentEndSettings:Te}}const pY=T.button`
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
`,mY=T.div`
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
`,gY=T.div`
  position: relative;
  display: flex;
  align-items: center;
`,vY=x.memo(({currentEnd:e,onSelect:t,className:n,"data-testid":a})=>{const{selectedDistance:o,availableDistances:u,selectDistance:s}=iv(e,t),[f,d]=x.useState(!1),h=()=>{d(!0)},m=()=>{d(!1)},g=async y=>{await s(y)};return E.jsxs(gY,{className:n,"data-testid":a,children:[E.jsxs(pY,{onClick:h,role:"button","aria-haspopup":"dialog","aria-label":`Current distance: ${o.label}. Click to change distance.`,title:`Current: ${o.label}`,"data-testid":"distance-selector-button",children:[o.label,E.jsx(mY,{"aria-hidden":"true"})]}),E.jsx(dE,{isOpen:f,selectedDistance:o,availableDistances:u,onSelect:g,onClose:m})]})});function qg(){return!Gg}const yY=(e,t)=>{const[n,a]=x.useState([]),[o,u]=x.useState(!1),[s,f]=x.useState(null),d=x.useRef(new Set),h=x.useCallback(async()=>{if(!(!e||!t)){u(!0),f(null);try{const b=(await bk(t)).map(S=>{const w=URL.createObjectURL(S.blob);return d.current.add(w),{id:S.id,endId:S.endId,mimeType:S.mimeType,fileSize:S.fileSize,width:S.width||0,height:S.height||0,url:w,createdAt:S.createdAt,updatedAt:S.createdAt}});a(b);const A=qg()}catch(y){const b=y instanceof Error?y.message:"Failed to fetch end pictures";f(b)}finally{u(!1)}}},[e,t]),m=x.useCallback(async y=>{if(!e||!t)return f("Missing session/end information"),!1;if(!["image/jpeg","image/jpg","image/png","image/webp","image/heic","image/heif"].includes(y.type.toLowerCase())){const A=`Invalid file type: ${y.type}. Please upload an image file (JPEG, PNG, WebP, or HEIC).`;return f(A),!1}try{const A=`offline_picture_${Date.now()}_${Math.random().toString(36).substr(2,9)}`;let S,w;try{const _=await createImageBitmap(y);S=_.width,w=_.height,_.close()}catch{}const j={id:A,endId:t,sessionId:e,blob:y,mimeType:y.type,fileSize:y.size,width:S,height:w,createdAt:Date.now(),isSynced:!1};await qA(j);const M=URL.createObjectURL(y);d.current.add(M);const k={id:A,endId:t,mimeType:y.type,fileSize:y.size,width:S||0,height:w||0,url:M,createdAt:j.createdAt,updatedAt:j.createdAt};a(_=>[..._,k]);const P=qg();return!0}catch(A){const S=A instanceof Error?A.message:"Upload failed";return f(S),!1}},[e,t]),g=x.useCallback(async y=>{const b=await Ca();if(!b||!e||!t)return f("Missing authentication or session/end information"),!1;try{const S=await(await fetch(`${xk}/sessions/${e}/ends/${t}/pictures/${y}`,{method:"DELETE",headers:{"X-Session-Token":b}})).json();if(!S.success)throw new Error(S.error||"Failed to delete picture");return a(w=>{const j=w.find(M=>M.id===y);return j&&j.url.startsWith("blob:")&&(URL.revokeObjectURL(j.url),d.current.delete(j.url)),w.filter(M=>M.id!==y)}),!0}catch(A){const S=A instanceof Error?A.message:"Delete failed";return f(S),!1}},[e,t]);return x.useEffect(()=>{h()},[h]),x.useEffect(()=>{const y=d.current;return()=>{y.forEach(b=>{b.startsWith("blob:")&&URL.revokeObjectURL(b)}),y.clear()}},[]),{pictures:n,isLoading:o,error:s,uploadEndPicture:m,deleteEndPicture:g,refetch:h}},bY=e=>{const[t,n]=x.useState([]),[a,o]=x.useState(!1),[u,s]=x.useState(null),f=x.useRef(new Set),d=x.useCallback(async()=>{if(e){o(!0),s(null);try{const h=await wk(e),{getEndsForSession:m}=await Sk(async()=>{const{getEndsForSession:S}=await import("./utils-D_2CPCHw.js").then(w=>w.P);return{getEndsForSession:S}},[]),g=await m(e),y=new Map(g.map(S=>[S.id,S.endNumber])),b=h.map(S=>{const w=URL.createObjectURL(S.blob);return f.current.add(w),{id:S.id,endId:S.endId,endNumber:y.get(S.endId)||0,mimeType:S.mimeType,fileSize:S.fileSize,width:S.width||0,height:S.height||0,url:w,createdAt:S.createdAt,updatedAt:S.createdAt}});n(b);const A=qg()}catch(h){const m=h instanceof Error?h.message:"Failed to fetch session pictures";s(m)}finally{o(!1)}}},[e]);return x.useEffect(()=>{d()},[d]),x.useEffect(()=>{const h=f.current;return()=>{h.forEach(m=>{m.startsWith("blob:")&&URL.revokeObjectURL(m)}),h.clear()}},[]),{pictures:t,isLoading:a,error:u,refetch:d}},Hg=({title:e,subtitle:t,showSpinner:n=!1})=>E.jsxs("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"#f8f9fa",gap:"16px"},children:[n&&E.jsxs(E.Fragment,{children:[E.jsx("div",{style:{width:"48px",height:"48px",border:"4px solid #e5e7eb",borderTopColor:"#3b82f6",borderRadius:"50%",animation:"spin 1s linear infinite"}}),E.jsx("style",{children:`
            @keyframes spin {
              to {
                transform: rotate(360deg);
              }
            }
          `})]}),E.jsxs("div",{style:{textAlign:"center"},children:[E.jsx("h1",{style:{fontSize:"20px",fontWeight:700,color:"#1f2937",margin:0},children:e}),t&&E.jsx("div",{style:{fontSize:"14px",color:"#6b7280",marginTop:"8px"},children:t})]})]}),zA=T.div`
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
`,xY=T.div`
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
`,wY=T.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,SY=T.h1`
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,AY=T.div`
  font-size: 14px;
  color: #6b7280;
`,EY=T.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  width: 100%;

  @media (max-width: 768px) {
    justify-content: space-between;
    width: 100%;
  }
`,PA=T.div`
  display: flex;
  gap: 12px;
  align-items: center;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,OY=T.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;

  @media (max-width: 768px) {
    gap: 16px;
  }
`,TY=T.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,jY=T.div`
  background: transparent;
  padding: 0;

  @media (max-width: 768px) {
    padding: 0;
  }
`,NA=T.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,CY=T.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 12px;
    border-radius: 8px;
  }
`,hs=T.button`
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
`,MY=T.div`
  display: flex;
  align-items: center;
`,kY=T.button`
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
`,DY=T.input`
  display: none;
`,_Y=T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  overflow: hidden;
`,zY=T.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`,PY=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 8px;
  }
`,NY=T.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  background: #f9fafb;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`,RY=T.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,LY=T(av)`
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;

  /* Ensure our placeholders are visible */
  > * {
    width: 100%;
    height: 100%;
  }
`,$Y=T.div`
  text-align: center;
  color: #9ca3af;
  font-style: italic;
  padding: 40px 20px;
  font-size: 16px;
`,UY=T.div`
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
`,BY=T.div`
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
`,IY=T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,qY=T.h2`
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`,HY=T.button`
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
`,YY=T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f9fafb;
  padding: 20px;
`,GY=T.div`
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
`,KY=T.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`,XY=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 12px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
    gap: 8px;
  }
`,VY=T.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: #f9fafb;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`,ZY=T.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,QY=({targetSize:e,endType:t})=>{const{defaultBowType:n,defaultDistance:a,defaultTargetSize:o,profileUpdatedAt:u}=cf(),s=x.useMemo(()=>({targetSize:e,endType:t,bowType:n,distance:a}),[e,t,n,a]),{session:f,currentEnd:d,isLoading:h,isSessionComplete:m,canAddArrow:g,canFinishEnd:y,addArrow:b,removeLastArrow:A,isUndoing:S,finishCurrentEnd:w,finishSession:j,resetSession:M,updateCurrentEndSettings:k}=hY(s),P=x.useCallback(V=>{d&&k(V,d.distance||{value:18,label:"18m"},d.targetSize||e)},[k,d,e]),_=x.useCallback(V=>{d&&k(d.bowType||"compound",V,d.targetSize||e)},[k,d,e]),L=x.useCallback(V=>{d&&k(d.bowType||"compound",d.distance||{value:18,label:"18m"},V)},[k,d]);ev(d,P);const{selectedDistance:Y}=iv(d,_);uf();const[Q,W]=x.useState(!1);x.useEffect(()=>{d&&(!d.arrows||d.arrows.length===0)&&u>0&&k(n,a,o)},[n,a,o,u,d?.id,d?.arrows?.length]);const le=x.useRef(null),te=x.useRef(null),[ae,ue]=x.useState(!1),{uploadEndPicture:ge}=yY(f?.id||"",d?.id||""),ye=d?.targetSize??e,$=()=>{const V=window.innerWidth,ie=V<=768;if(V<=480){const me=V*.95;return{width:me,height:me}}else if(ie){const me=V*.95;return{width:me,height:me}}return{width:800,height:800}},[X,oe]=x.useState($());x.useEffect(()=>{const V=()=>{oe($())};return window.addEventListener("resize",V),()=>window.removeEventListener("resize",V)},[]);const fe=(V,ie)=>{if(!g)return;const re=X.width,me=X.height,de=_t?1.3:1.8,he=re*de,Ce=me*de,He=(he-re)/2,ze=(Ce-me)/2,Le=V-He,Ee=ie-ze;b(Le,Ee,re,me)},Se=()=>{y&&w()},Re=()=>{j()},Oe=()=>{M()},je=()=>{W(!0)},qe=()=>{W(!1)},Be=()=>{y&&d?.id&&f?.id&&te.current?.click()},qt=async V=>{const ie=V.target.files?.[0];if(ie&&y){ue(!0);try{await ge(ie)&&w()}catch{}finally{ue(!1),te.current&&(te.current.value="")}}},[_t,cn]=x.useState(()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));x.useLayoutEffect(()=>{const V=()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<=768;cn(V());const ie=()=>{cn(V())};return window.addEventListener("resize",ie),()=>window.removeEventListener("resize",ie)},[]);const{pictures:J,isLoading:Te}=bY(m&&f?f.id:""),[q,N]=x.useState(!1),[K,ne]=x.useState(null);return x.useEffect(()=>{if(m&&!q){const V=setTimeout(()=>{N(!0)},300);return()=>clearTimeout(V)}else!m&&q&&N(!1)},[m,q]),h||!f?E.jsx(Hg,{title:"Loading Session...",subtitle:"Setting up your practice session"}):m?q?E.jsxs(zA,{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",overflow:"hidden",padding:0,minHeight:"unset",height:"100dvh",gap:0},children:[E.jsx("div",{style:{height:"20dvh",flexShrink:0,padding:"8px"},children:E.jsx(s4,{session:f})}),E.jsx("div",{style:{height:!Te&&J.length>0?"35dvh":"70dvh",flexShrink:0,padding:"0 8px"},children:E.jsx(KY,{children:f.ends.length>0?E.jsx(XY,{children:f.ends.map(V=>E.jsxs(VY,{onClick:()=>ne(V),style:{cursor:"pointer"},children:[E.jsxs(ZY,{children:["End ",V.endNumber," - ",V.endTotal," points"]}),E.jsx(Ig,{size:V.targetSize||"122cm",arrows:V.arrows,width:300,height:300,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})]},V.id))}):E.jsx($Y,{children:"No ends in this session."})})}),!Te&&J.length>0&&E.jsx("div",{style:{height:"35dvh",flexShrink:0,padding:"0 8px"},children:E.jsx(zY,{children:E.jsx(PY,{children:J.map(V=>{const ie=f.ends.find(re=>re.endNumber===V.endNumber);return E.jsxs(NY,{children:[E.jsxs(RY,{children:["End ",V.endNumber," - ",ie?.endTotal||0," points"]}),E.jsx(LY,{src:V.url,alt:`End ${V.endNumber} picture`,onError:()=>{}})]},V.id)})})})}),E.jsx("div",{style:{height:"10dvh",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"},children:E.jsxs(NA,{style:{padding:"8px",background:"#ffffff",borderTop:"1px solid #e5e7eb"},children:[E.jsx(kA,{}),E.jsx(hs,{$variant:"primary",onClick:Oe,children:"Start New Session"})]})}),K&&E.jsx(UY,{onClick:()=>ne(null),children:E.jsxs(BY,{onClick:V=>V.stopPropagation(),children:[E.jsxs(IY,{children:[E.jsxs(qY,{children:["End ",K.endNumber," - ",K.endTotal," points"]}),E.jsx(HY,{onClick:()=>ne(null),children:"×"})]}),E.jsx(YY,{children:E.jsx(Ig,{size:K.targetSize||"122cm",arrows:K.arrows,width:500,height:500,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})}),E.jsxs(GY,{children:[E.jsx("span",{children:E.jsx("span",{className:"distance",children:K.distance?.label||"18m"})}),E.jsx("span",{children:"•"}),E.jsx("span",{children:E.jsx("span",{className:"bow-type",children:K.bowType||"recurve"})}),E.jsx("span",{children:"•"}),E.jsx("span",{children:E.jsx("span",{className:"target-size",children:K.targetSize||"122cm"})})]})]})})]}):E.jsx(Hg,{title:"Session Complete!",subtitle:"Preparing your results..."}):E.jsxs(zA,{children:[E.jsxs(xY,{children:[E.jsxs(wY,{children:[E.jsx(SY,{children:"Practice Session"}),E.jsxs(AY,{children:[E.jsx("span",{"data-testid":"session-target-size",children:ye})," ","target -"," ",E.jsx("span",{"data-testid":"session-distance",children:Y.label})," ","-"," ",E.jsx("span",{"data-testid":"session-arrow-count",children:d?.arrows.length||0})," ","arrows - end #",E.jsx("span",{"data-testid":"session-end-number",children:d?.endNumber||1})]})]}),E.jsxs(EY,{children:[E.jsxs(PA,{children:[E.jsx(X4,{currentEnd:d,onSelect:L,"data-testid":"target-size-selector"}),E.jsx(k4,{"data-testid":"bow-type-selector"}),E.jsx(vY,{currentEnd:d,onSelect:_,"data-testid":"distance-selector"})]}),E.jsxs(PA,{children:[E.jsx(kA,{}),E.jsx(rD,{ref:le,onClick:je,"data-testid":"profile-button"})]})]})]}),E.jsx(OY,{children:E.jsxs(TY,{children:[E.jsxs(jY,{children:[E.jsx(_Y,{"data-testid":"target-container",children:E.jsx(o4,{size:ye,arrows:d?.arrows||[],onTargetClick:fe,width:X.width,height:X.height,showNumbers:!_t,expansionFactor:_t?1.3:1.8,"data-testid":"target"})}),E.jsx(DY,{ref:te,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:qt,capture:_t?"environment":void 0})]}),E.jsx(CY,{children:E.jsxs(NA,{children:[E.jsx(hs,{onClick:A,disabled:!d||d.arrows.length===0||S,children:"Undo"}),E.jsxs(MY,{children:[E.jsx(hs,{$variant:"primary",$isConnected:"left",onClick:Se,disabled:!y||ae,children:ae?"Uploading...":"Finish End"}),E.jsx(kY,{$variant:"primary",$isConnected:"right",onClick:Be,disabled:!y||ae,title:"Take picture and finish end","data-testid":"camera-finish-end-button",children:"📷"})]}),E.jsx(hs,{$variant:"danger",onClick:Re,children:"Finish Session"})]})})]})}),E.jsx(JD,{isOpen:Q,onClose:qe,triggerElementRef:le})]})};T.div`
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
`;const FY=$A`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`,WY=$A`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`,JY=T.div`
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
  animation: ${e=>e.$isExiting?WY:FY} 0.3s ease-out;

  @media (max-width: 768px) {
    top: 16px;
    right: 16px;
    left: 16px;
    min-width: auto;
  }
`,eG=T.span`
  font-size: 16px;
  color: white;
`,tG=({message:e,isVisible:t,onClose:n,duration:a=1e3})=>{const[o,u]=x.useState(!1);return x.useEffect(()=>{if(t){u(!1);const s=setTimeout(()=>{u(!0),setTimeout(n,300)},a);return()=>clearTimeout(s)}},[t,a,n]),t?E.jsxs(JY,{$isVisible:t,$isExiting:o,"data-testid":"toast-notification",children:[E.jsx(eG,{children:"✓"}),e]}):null};function nG(){const e=iY(),t=fY(),[n,a]=Br.useState(!1);Br.useEffect(()=>{if(t.pendingCount>0||t.isSyncing)a(!0);else{const u=setTimeout(()=>a(!1),3e3);return()=>clearTimeout(u)}},[t.pendingCount,t.isSyncing]);const o=()=>{dY()};return e&&!n?null:E.jsxs("div",{className:"offline-indicator",children:[!e&&E.jsxs("div",{className:"network-status offline",children:[E.jsx("span",{className:"status-icon",children:"⚠️"}),E.jsx("span",{className:"status-text",children:"You are offline. Your practice data will be saved locally and synced when you're back online."})]}),n&&E.jsxs("div",{className:`sync-status ${t.isSyncing?"syncing":t.lastError?"error":"pending"}`,children:[t.isSyncing&&E.jsxs(E.Fragment,{children:[E.jsx("span",{className:"sync-icon spinning",children:"🔄"}),E.jsx("span",{className:"sync-text",children:"Syncing..."})]}),!t.isSyncing&&t.pendingCount>0&&E.jsxs(E.Fragment,{children:[E.jsx("span",{className:"sync-icon",children:"📤"}),E.jsxs("span",{className:"sync-text",children:[t.pendingCount," item",t.pendingCount!==1?"s":""," pending sync"]}),e&&E.jsx("button",{className:"retry-button",onClick:o,"aria-label":"Retry sync",children:"Retry"})]}),!t.isSyncing&&t.pendingCount===0&&t.lastSyncTime&&E.jsxs(E.Fragment,{children:[E.jsx("span",{className:"sync-icon",children:"✅"}),E.jsx("span",{className:"sync-text",children:"All data synced"})]}),t.lastError&&E.jsxs("span",{className:"sync-error",title:t.lastError,children:["Error: ",t.lastError]})]})]})}function RA(e){return e.url}function rG(){const[e,t]=x.useState({isInitialized:!1,isLoading:!0,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});x.useEffect(()=>{let o=!0;const u=async f=>{if(ka.isOnline)try{performance.mark("init-data-fetch-start");const[d,h]=await Promise.allSettled([cr.getProfile(),cr.getProfilePictureMetadata()]);if(performance.mark("init-data-fetch-end"),performance.measure("init-data-fetch","init-data-fetch-start","init-data-fetch-end"),!o)return;if(d.status==="rejected"){const b=d.reason;if(b instanceof Error&&(b.message.includes("401")||b.message.includes("Unauthorized")||b.message.includes("Invalid session token")||b.message.toLowerCase().includes("invalid token"))){Ak(),o&&t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});return}}const m=d.status==="fulfilled"&&d.value?{...d.value,createdAt:d.value.createdAt||Date.now(),updatedAt:d.value.updatedAt||Date.now()}:null,g=h.status==="fulfilled"&&h.value?h.value:null,y=g?RA(g):null;if(!o)return;t({isInitialized:!0,isLoading:!1,profile:m,profilePictureUrl:y,profilePictureMetadata:g,sessionToken:f}),performance.mark("app-init-complete"),performance.measure("app-init-total","app-init-start","app-init-complete"),y&&f&&Qm(y,f).catch(b=>{})}catch{if(!o)return;t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:f})}};return(async()=>{performance.mark("app-init-start"),performance.mark("token-fetch-start");const f=await Ca();performance.mark("token-fetch-end"),performance.measure("token-fetch","token-fetch-start","token-fetch-end"),o&&(t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:f}),ka.isOnline&&(f?u(f).catch(d=>{}):cr.getProfile().then(async()=>{const d=await Ca();d&&o&&await u(d)}).catch(d=>{})))})(),()=>{o=!1}},[]);const n=x.useCallback(async()=>{try{const o=await cr.getProfile();if(o){const u={...o,createdAt:o.createdAt||Date.now(),updatedAt:o.updatedAt||Date.now()};t(s=>({...s,profile:u}))}else t(u=>({...u,profile:null}))}catch{t(u=>({...u,profile:null}))}},[]),a=x.useCallback(async()=>{try{const o=await cr.getProfilePictureMetadata();if(o){const u=RA(o);t(f=>({...f,profilePictureUrl:u,profilePictureMetadata:o}));const s=await Ca();s&&Qm(u,s).catch(f=>{})}else t(u=>({...u,profilePictureUrl:null,profilePictureMetadata:null}))}catch{t(u=>({...u,profilePictureUrl:null,profilePictureMetadata:null}))}},[]);return{...e,refreshProfile:n,refreshProfilePicture:a}}function aG({children:e}){const t=rG();return E.jsx(oE.Provider,{value:t,children:e})}const GC="aircherlog.localNoteDismissed",iG=T.div`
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
`,oG=T.button`
  flex: none;
  border: none;
  background: transparent;
  color: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  padding: 0 2px;
`;function lG(){try{return localStorage.getItem(GC)==="1"}catch{return!1}}function uG(){const[e,t]=x.useState(lG);if(e)return null;const n=()=>{try{localStorage.setItem(GC,"1")}catch{}t(!0)};return E.jsxs(iG,{role:"note","data-testid":"local-mode-note",children:[E.jsx("span",{children:hE}),E.jsx(oG,{type:"button",onClick:n,"aria-label":"Dismiss note","data-testid":"local-mode-note-dismiss",children:"×"})]})}const LA=lk`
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
`,cG=T.div`
  min-height: 100vh;
  background: #f8f9fa;
`;function sG(){const{isInitialized:e,isLoading:t}=Jg(),n=M1.targetSize,a=M1.endType,[o,u]=x.useState({message:"",isVisible:!1});x.useEffect(()=>{const f=d=>{u({message:d.detail.message,isVisible:!0})};return window.addEventListener("profileSaveSuccess",f),()=>window.removeEventListener("profileSaveSuccess",f)},[]);const s=()=>{u(f=>({...f,isVisible:!1}))};return!e||t?E.jsxs(E.Fragment,{children:[E.jsx(LA,{}),E.jsx(Hg,{title:"Loading AIrcherlog...",showSpinner:!0})]}):E.jsxs(cG,{children:[E.jsx(LA,{}),E.jsx(nG,{}),E.jsx(uG,{}),E.jsxs(w3,{children:[E.jsx(Vm,{path:"/",element:E.jsx(QY,{targetSize:n,endType:a})}),E.jsx(Vm,{path:"*",element:E.jsx(b3,{to:"/",replace:!0})})]}),E.jsx(tG,{message:o.message,isVisible:o.isVisible,onClose:s,duration:1e3})]})}function fG(){return E.jsx(aG,{children:E.jsx(sG,{})})}const Yg="/archery/";Ca().catch(e=>{});SD();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register(`${Yg}sw.js`,{scope:Yg}).then(e=>{}).catch(e=>{})});kk.createRoot(document.getElementById("root")).render(E.jsx(x.StrictMode,{children:E.jsx(Y3,{basename:Yg.replace(/\/$/,"")||void 0,children:E.jsx(fG,{})})}));export{gG as i};

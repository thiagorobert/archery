var z6=Object.defineProperty;var P6=(e,t,n)=>t in e?z6(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var ct=(e,t,n)=>P6(e,typeof t!="symbol"?t+"":t,n);import{r as x,d as T,R as Yr,a as R6,m as sE,f as N6}from"./styled-components-BGXhcDSk.js";import{r as vf,a as cE,g as Ei}from"./react-vendor-9sitkZcQ.js";import{T as Oo,a as lu,t as fE,s as L6,c as $6,b as dE,g as U6,d as dp,e as B6,r as Yl,f as I1,h as q6,m as I6,i as Ks,j as H1,k as Xs,l as fr,n as Pr,u as Y1,o as Vs,p as Zs,q as G1,v as hp,w as K1,x as X1,y as H6,z as Y6,A as G6,B as K6,C as X6,D as V1}from"./utils-CpceT1Nw.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const u of o)if(u.type==="childList")for(const s of u.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(o){const u={};return o.integrity&&(u.integrity=o.integrity),o.referrerPolicy&&(u.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?u.credentials="include":o.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function r(o){if(o.ep)return;o.ep=!0;const u=n(o);fetch(o.href,u)}})();var pp={exports:{}},Gl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Z1;function V6(){if(Z1)return Gl;Z1=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(r,o,u){var s=null;if(u!==void 0&&(s=""+u),o.key!==void 0&&(s=""+o.key),"key"in o){u={};for(var f in o)f!=="key"&&(u[f]=o[f])}else u=o;return o=u.ref,{$$typeof:e,type:r,key:s,ref:o!==void 0?o:null,props:u}}return Gl.Fragment=t,Gl.jsx=n,Gl.jsxs=n,Gl}var Q1;function Z6(){return Q1||(Q1=1,pp.exports=V6()),pp.exports}var E=Z6(),mp={exports:{}},Kl={},gp={exports:{}},vp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F1;function Q6(){return F1||(F1=1,(function(e){function t($,X){var oe=$.length;$.push(X);e:for(;0<oe;){var fe=oe-1>>>1,Se=$[fe];if(0<o(Se,X))$[fe]=X,$[oe]=Se,oe=fe;else break e}}function n($){return $.length===0?null:$[0]}function r($){if($.length===0)return null;var X=$[0],oe=$.pop();if(oe!==X){$[0]=oe;e:for(var fe=0,Se=$.length,Ne=Se>>>1;fe<Ne;){var Oe=2*(fe+1)-1,je=$[Oe],Ie=Oe+1,Be=$[Ie];if(0>o(je,oe))Ie<Se&&0>o(Be,je)?($[fe]=Be,$[Ie]=oe,fe=Ie):($[fe]=je,$[Oe]=oe,fe=Oe);else if(Ie<Se&&0>o(Be,oe))$[fe]=Be,$[Ie]=oe,fe=Ie;else break e}}return X}function o($,X){var oe=$.sortIndex-X.sortIndex;return oe!==0?oe:$.id-X.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;e.unstable_now=function(){return u.now()}}else{var s=Date,f=s.now();e.unstable_now=function(){return s.now()-f}}var d=[],h=[],p=1,g=null,y=3,b=!1,S=!1,A=!1,w=!1,j=typeof setTimeout=="function"?setTimeout:null,M=typeof clearTimeout=="function"?clearTimeout:null,k=typeof setImmediate<"u"?setImmediate:null;function P($){for(var X=n(h);X!==null;){if(X.callback===null)r(h);else if(X.startTime<=$)r(h),X.sortIndex=X.expirationTime,t(d,X);else break;X=n(h)}}function D($){if(A=!1,P($),!S)if(n(d)!==null)S=!0,L||(L=!0,ae());else{var X=n(h);X!==null&&ye(D,X.startTime-$)}}var L=!1,Y=-1,Q=5,W=-1;function le(){return w?!0:!(e.unstable_now()-W<Q)}function te(){if(w=!1,L){var $=e.unstable_now();W=$;var X=!0;try{e:{S=!1,A&&(A=!1,M(Y),Y=-1),b=!0;var oe=y;try{t:{for(P($),g=n(d);g!==null&&!(g.expirationTime>$&&le());){var fe=g.callback;if(typeof fe=="function"){g.callback=null,y=g.priorityLevel;var Se=fe(g.expirationTime<=$);if($=e.unstable_now(),typeof Se=="function"){g.callback=Se,P($),X=!0;break t}g===n(d)&&r(d),P($)}else r(d);g=n(d)}if(g!==null)X=!0;else{var Ne=n(h);Ne!==null&&ye(D,Ne.startTime-$),X=!1}}break e}finally{g=null,y=oe,b=!1}X=void 0}}finally{X?ae():L=!1}}}var ae;if(typeof k=="function")ae=function(){k(te)};else if(typeof MessageChannel<"u"){var ue=new MessageChannel,ge=ue.port2;ue.port1.onmessage=te,ae=function(){ge.postMessage(null)}}else ae=function(){j(te,0)};function ye($,X){Y=j(function(){$(e.unstable_now())},X)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function($){$.callback=null},e.unstable_forceFrameRate=function($){0>$||125<$||(Q=0<$?Math.floor(1e3/$):5)},e.unstable_getCurrentPriorityLevel=function(){return y},e.unstable_next=function($){switch(y){case 1:case 2:case 3:var X=3;break;default:X=y}var oe=y;y=X;try{return $()}finally{y=oe}},e.unstable_requestPaint=function(){w=!0},e.unstable_runWithPriority=function($,X){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var oe=y;y=$;try{return X()}finally{y=oe}},e.unstable_scheduleCallback=function($,X,oe){var fe=e.unstable_now();switch(typeof oe=="object"&&oe!==null?(oe=oe.delay,oe=typeof oe=="number"&&0<oe?fe+oe:fe):oe=fe,$){case 1:var Se=-1;break;case 2:Se=250;break;case 5:Se=1073741823;break;case 4:Se=1e4;break;default:Se=5e3}return Se=oe+Se,$={id:p++,callback:X,priorityLevel:$,startTime:oe,expirationTime:Se,sortIndex:-1},oe>fe?($.sortIndex=oe,t(h,$),n(d)===null&&$===n(h)&&(A?(M(Y),Y=-1):A=!0,ye(D,oe-fe))):($.sortIndex=Se,t(d,$),S||b||(S=!0,L||(L=!0,ae()))),$},e.unstable_shouldYield=le,e.unstable_wrapCallback=function($){var X=y;return function(){var oe=y;y=X;try{return $.apply(this,arguments)}finally{y=oe}}}})(vp)),vp}var W1;function F6(){return W1||(W1=1,gp.exports=Q6()),gp.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var J1;function W6(){if(J1)return Kl;J1=1;var e=F6(),t=vf(),n=cE();function r(a){var i="https://react.dev/errors/"+a;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)i+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+a+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(a){return!(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)}function u(a){var i=a,l=a;if(a.alternate)for(;i.return;)i=i.return;else{a=i;do i=a,(i.flags&4098)!==0&&(l=i.return),a=i.return;while(a)}return i.tag===3?l:null}function s(a){if(a.tag===13){var i=a.memoizedState;if(i===null&&(a=a.alternate,a!==null&&(i=a.memoizedState)),i!==null)return i.dehydrated}return null}function f(a){if(u(a)!==a)throw Error(r(188))}function d(a){var i=a.alternate;if(!i){if(i=u(a),i===null)throw Error(r(188));return i!==a?null:a}for(var l=a,c=i;;){var m=l.return;if(m===null)break;var v=m.alternate;if(v===null){if(c=m.return,c!==null){l=c;continue}break}if(m.child===v.child){for(v=m.child;v;){if(v===l)return f(m),a;if(v===c)return f(m),i;v=v.sibling}throw Error(r(188))}if(l.return!==c.return)l=m,c=v;else{for(var O=!1,C=m.child;C;){if(C===l){O=!0,l=m,c=v;break}if(C===c){O=!0,c=m,l=v;break}C=C.sibling}if(!O){for(C=v.child;C;){if(C===l){O=!0,l=v,c=m;break}if(C===c){O=!0,c=v,l=m;break}C=C.sibling}if(!O)throw Error(r(189))}}if(l.alternate!==c)throw Error(r(190))}if(l.tag!==3)throw Error(r(188));return l.stateNode.current===l?a:i}function h(a){var i=a.tag;if(i===5||i===26||i===27||i===6)return a;for(a=a.child;a!==null;){if(i=h(a),i!==null)return i;a=a.sibling}return null}var p=Object.assign,g=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),S=Symbol.for("react.fragment"),A=Symbol.for("react.strict_mode"),w=Symbol.for("react.profiler"),j=Symbol.for("react.provider"),M=Symbol.for("react.consumer"),k=Symbol.for("react.context"),P=Symbol.for("react.forward_ref"),D=Symbol.for("react.suspense"),L=Symbol.for("react.suspense_list"),Y=Symbol.for("react.memo"),Q=Symbol.for("react.lazy"),W=Symbol.for("react.activity"),le=Symbol.for("react.memo_cache_sentinel"),te=Symbol.iterator;function ae(a){return a===null||typeof a!="object"?null:(a=te&&a[te]||a["@@iterator"],typeof a=="function"?a:null)}var ue=Symbol.for("react.client.reference");function ge(a){if(a==null)return null;if(typeof a=="function")return a.$$typeof===ue?null:a.displayName||a.name||null;if(typeof a=="string")return a;switch(a){case S:return"Fragment";case w:return"Profiler";case A:return"StrictMode";case D:return"Suspense";case L:return"SuspenseList";case W:return"Activity"}if(typeof a=="object")switch(a.$$typeof){case b:return"Portal";case k:return(a.displayName||"Context")+".Provider";case M:return(a._context.displayName||"Context")+".Consumer";case P:var i=a.render;return a=a.displayName,a||(a=i.displayName||i.name||"",a=a!==""?"ForwardRef("+a+")":"ForwardRef"),a;case Y:return i=a.displayName||null,i!==null?i:ge(a.type)||"Memo";case Q:i=a._payload,a=a._init;try{return ge(a(i))}catch{}}return null}var ye=Array.isArray,$=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},fe=[],Se=-1;function Ne(a){return{current:a}}function Oe(a){0>Se||(a.current=fe[Se],fe[Se]=null,Se--)}function je(a,i){Se++,fe[Se]=a.current,a.current=i}var Ie=Ne(null),Be=Ne(null),Yt=Ne(null),zt=Ne(null);function fn(a,i){switch(je(Yt,i),je(Be,a),je(Ie,null),i.nodeType){case 9:case 11:a=(a=i.documentElement)&&(a=a.namespaceURI)?g1(a):0;break;default:if(a=i.tagName,i=i.namespaceURI)i=g1(i),a=v1(i,a);else switch(a){case"svg":a=1;break;case"math":a=2;break;default:a=0}}Oe(Ie),je(Ie,a)}function J(){Oe(Ie),Oe(Be),Oe(Yt)}function Te(a){a.memoizedState!==null&&je(zt,a);var i=Ie.current,l=v1(i,a.type);i!==l&&(je(Be,a),je(Ie,l))}function I(a){Be.current===a&&(Oe(Ie),Oe(Be)),zt.current===a&&(Oe(zt),Ul._currentValue=oe)}var R=Object.prototype.hasOwnProperty,K=e.unstable_scheduleCallback,ne=e.unstable_cancelCallback,V=e.unstable_shouldYield,ie=e.unstable_requestPaint,re=e.unstable_now,me=e.unstable_getCurrentPriorityLevel,de=e.unstable_ImmediatePriority,he=e.unstable_UserBlockingPriority,Ce=e.unstable_NormalPriority,He=e.unstable_LowPriority,ze=e.unstable_IdlePriority,Le=e.log,Ee=e.unstable_setDisableYieldValue,Ye=null,Pe=null;function Pt(a){if(typeof Le=="function"&&Ee(a),Pe&&typeof Pe.setStrictMode=="function")try{Pe.setStrictMode(Ye,a)}catch{}}var mt=Math.clz32?Math.clz32:ji,Rt=Math.log,ra=Math.LN2;function ji(a){return a>>>=0,a===0?32:31-(Rt(a)/ra|0)|0}var Xn=256,aa=4194304;function Je(a){var i=a&42;if(i!==0)return i;switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return a&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return a}}function Vn(a,i,l){var c=a.pendingLanes;if(c===0)return 0;var m=0,v=a.suspendedLanes,O=a.pingedLanes;a=a.warmLanes;var C=c&134217727;return C!==0?(c=C&~v,c!==0?m=Je(c):(O&=C,O!==0?m=Je(O):l||(l=C&~a,l!==0&&(m=Je(l))))):(C=c&~v,C!==0?m=Je(C):O!==0?m=Je(O):l||(l=c&~a,l!==0&&(m=Je(l)))),m===0?0:i!==0&&i!==m&&(i&v)===0&&(v=m&-m,l=i&-i,v>=l||v===32&&(l&4194048)!==0)?i:m}function Ia(a,i){return(a.pendingLanes&~(a.suspendedLanes&~a.pingedLanes)&i)===0}function Vo(a,i){switch(a){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function J0(){var a=Xn;return Xn<<=1,(Xn&4194048)===0&&(Xn=256),a}function ey(){var a=aa;return aa<<=1,(aa&62914560)===0&&(aa=4194304),a}function td(a){for(var i=[],l=0;31>l;l++)i.push(a);return i}function Zo(a,i){a.pendingLanes|=i,i!==268435456&&(a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0)}function wM(a,i,l,c,m,v){var O=a.pendingLanes;a.pendingLanes=l,a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0,a.expiredLanes&=l,a.entangledLanes&=l,a.errorRecoveryDisabledLanes&=l,a.shellSuspendCounter=0;var C=a.entanglements,_=a.expirationTimes,B=a.hiddenUpdates;for(l=O&~l;0<l;){var Z=31-mt(l),ee=1<<Z;C[Z]=0,_[Z]=-1;var q=B[Z];if(q!==null)for(B[Z]=null,Z=0;Z<q.length;Z++){var H=q[Z];H!==null&&(H.lane&=-536870913)}l&=~ee}c!==0&&ty(a,c,0),v!==0&&m===0&&a.tag!==0&&(a.suspendedLanes|=v&~(O&~i))}function ty(a,i,l){a.pendingLanes|=i,a.suspendedLanes&=~i;var c=31-mt(i);a.entangledLanes|=i,a.entanglements[c]=a.entanglements[c]|1073741824|l&4194090}function ny(a,i){var l=a.entangledLanes|=i;for(a=a.entanglements;l;){var c=31-mt(l),m=1<<c;m&i|a[c]&i&&(a[c]|=i),l&=~m}}function nd(a){switch(a){case 2:a=1;break;case 8:a=4;break;case 32:a=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:a=128;break;case 268435456:a=134217728;break;default:a=0}return a}function rd(a){return a&=-a,2<a?8<a?(a&134217727)!==0?32:268435456:8:2}function ry(){var a=X.p;return a!==0?a:(a=window.event,a===void 0?32:N1(a.type))}function SM(a,i){var l=X.p;try{return X.p=a,i()}finally{X.p=l}}var ia=Math.random().toString(36).slice(2),Gt="__reactFiber$"+ia,nn="__reactProps$"+ia,Ci="__reactContainer$"+ia,ad="__reactEvents$"+ia,AM="__reactListeners$"+ia,EM="__reactHandles$"+ia,ay="__reactResources$"+ia,Qo="__reactMarker$"+ia;function id(a){delete a[Gt],delete a[nn],delete a[ad],delete a[AM],delete a[EM]}function Mi(a){var i=a[Gt];if(i)return i;for(var l=a.parentNode;l;){if(i=l[Ci]||l[Gt]){if(l=i.alternate,i.child!==null||l!==null&&l.child!==null)for(a=w1(a);a!==null;){if(l=a[Gt])return l;a=w1(a)}return i}a=l,l=a.parentNode}return null}function ki(a){if(a=a[Gt]||a[Ci]){var i=a.tag;if(i===5||i===6||i===13||i===26||i===27||i===3)return a}return null}function Fo(a){var i=a.tag;if(i===5||i===26||i===27||i===6)return a.stateNode;throw Error(r(33))}function _i(a){var i=a[ay];return i||(i=a[ay]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function Tt(a){a[Qo]=!0}var iy=new Set,oy={};function Ha(a,i){Di(a,i),Di(a+"Capture",i)}function Di(a,i){for(oy[a]=i,a=0;a<i.length;a++)iy.add(i[a])}var OM=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ly={},uy={};function TM(a){return R.call(uy,a)?!0:R.call(ly,a)?!1:OM.test(a)?uy[a]=!0:(ly[a]=!0,!1)}function Nu(a,i,l){if(TM(i))if(l===null)a.removeAttribute(i);else{switch(typeof l){case"undefined":case"function":case"symbol":a.removeAttribute(i);return;case"boolean":var c=i.toLowerCase().slice(0,5);if(c!=="data-"&&c!=="aria-"){a.removeAttribute(i);return}}a.setAttribute(i,""+l)}}function Lu(a,i,l){if(l===null)a.removeAttribute(i);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(i);return}a.setAttribute(i,""+l)}}function br(a,i,l,c){if(c===null)a.removeAttribute(l);else{switch(typeof c){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(l);return}a.setAttributeNS(i,l,""+c)}}var od,sy;function zi(a){if(od===void 0)try{throw Error()}catch(l){var i=l.stack.trim().match(/\n( *(at )?)/);od=i&&i[1]||"",sy=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+od+a+sy}var ld=!1;function ud(a,i){if(!a||ld)return"";ld=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var c={DetermineComponentFrameRoot:function(){try{if(i){var ee=function(){throw Error()};if(Object.defineProperty(ee.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ee,[])}catch(H){var q=H}Reflect.construct(a,[],ee)}else{try{ee.call()}catch(H){q=H}a.call(ee.prototype)}}else{try{throw Error()}catch(H){q=H}(ee=a())&&typeof ee.catch=="function"&&ee.catch(function(){})}}catch(H){if(H&&q&&typeof H.stack=="string")return[H.stack,q.stack]}return[null,null]}};c.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var m=Object.getOwnPropertyDescriptor(c.DetermineComponentFrameRoot,"name");m&&m.configurable&&Object.defineProperty(c.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var v=c.DetermineComponentFrameRoot(),O=v[0],C=v[1];if(O&&C){var _=O.split(`
`),B=C.split(`
`);for(m=c=0;c<_.length&&!_[c].includes("DetermineComponentFrameRoot");)c++;for(;m<B.length&&!B[m].includes("DetermineComponentFrameRoot");)m++;if(c===_.length||m===B.length)for(c=_.length-1,m=B.length-1;1<=c&&0<=m&&_[c]!==B[m];)m--;for(;1<=c&&0<=m;c--,m--)if(_[c]!==B[m]){if(c!==1||m!==1)do if(c--,m--,0>m||_[c]!==B[m]){var Z=`
`+_[c].replace(" at new "," at ");return a.displayName&&Z.includes("<anonymous>")&&(Z=Z.replace("<anonymous>",a.displayName)),Z}while(1<=c&&0<=m);break}}}finally{ld=!1,Error.prepareStackTrace=l}return(l=a?a.displayName||a.name:"")?zi(l):""}function jM(a){switch(a.tag){case 26:case 27:case 5:return zi(a.type);case 16:return zi("Lazy");case 13:return zi("Suspense");case 19:return zi("SuspenseList");case 0:case 15:return ud(a.type,!1);case 11:return ud(a.type.render,!1);case 1:return ud(a.type,!0);case 31:return zi("Activity");default:return""}}function cy(a){try{var i="";do i+=jM(a),a=a.return;while(a);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}function Cn(a){switch(typeof a){case"bigint":case"boolean":case"number":case"string":case"undefined":return a;case"object":return a;default:return""}}function fy(a){var i=a.type;return(a=a.nodeName)&&a.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function CM(a){var i=fy(a)?"checked":"value",l=Object.getOwnPropertyDescriptor(a.constructor.prototype,i),c=""+a[i];if(!a.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var m=l.get,v=l.set;return Object.defineProperty(a,i,{configurable:!0,get:function(){return m.call(this)},set:function(O){c=""+O,v.call(this,O)}}),Object.defineProperty(a,i,{enumerable:l.enumerable}),{getValue:function(){return c},setValue:function(O){c=""+O},stopTracking:function(){a._valueTracker=null,delete a[i]}}}}function $u(a){a._valueTracker||(a._valueTracker=CM(a))}function dy(a){if(!a)return!1;var i=a._valueTracker;if(!i)return!0;var l=i.getValue(),c="";return a&&(c=fy(a)?a.checked?"true":"false":a.value),a=c,a!==l?(i.setValue(a),!0):!1}function Uu(a){if(a=a||(typeof document<"u"?document:void 0),typeof a>"u")return null;try{return a.activeElement||a.body}catch{return a.body}}var MM=/[\n"\\]/g;function Mn(a){return a.replace(MM,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function sd(a,i,l,c,m,v,O,C){a.name="",O!=null&&typeof O!="function"&&typeof O!="symbol"&&typeof O!="boolean"?a.type=O:a.removeAttribute("type"),i!=null?O==="number"?(i===0&&a.value===""||a.value!=i)&&(a.value=""+Cn(i)):a.value!==""+Cn(i)&&(a.value=""+Cn(i)):O!=="submit"&&O!=="reset"||a.removeAttribute("value"),i!=null?cd(a,O,Cn(i)):l!=null?cd(a,O,Cn(l)):c!=null&&a.removeAttribute("value"),m==null&&v!=null&&(a.defaultChecked=!!v),m!=null&&(a.checked=m&&typeof m!="function"&&typeof m!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?a.name=""+Cn(C):a.removeAttribute("name")}function hy(a,i,l,c,m,v,O,C){if(v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(a.type=v),i!=null||l!=null){if(!(v!=="submit"&&v!=="reset"||i!=null))return;l=l!=null?""+Cn(l):"",i=i!=null?""+Cn(i):l,C||i===a.value||(a.value=i),a.defaultValue=i}c=c??m,c=typeof c!="function"&&typeof c!="symbol"&&!!c,a.checked=C?a.checked:!!c,a.defaultChecked=!!c,O!=null&&typeof O!="function"&&typeof O!="symbol"&&typeof O!="boolean"&&(a.name=O)}function cd(a,i,l){i==="number"&&Uu(a.ownerDocument)===a||a.defaultValue===""+l||(a.defaultValue=""+l)}function Pi(a,i,l,c){if(a=a.options,i){i={};for(var m=0;m<l.length;m++)i["$"+l[m]]=!0;for(l=0;l<a.length;l++)m=i.hasOwnProperty("$"+a[l].value),a[l].selected!==m&&(a[l].selected=m),m&&c&&(a[l].defaultSelected=!0)}else{for(l=""+Cn(l),i=null,m=0;m<a.length;m++){if(a[m].value===l){a[m].selected=!0,c&&(a[m].defaultSelected=!0);return}i!==null||a[m].disabled||(i=a[m])}i!==null&&(i.selected=!0)}}function py(a,i,l){if(i!=null&&(i=""+Cn(i),i!==a.value&&(a.value=i),l==null)){a.defaultValue!==i&&(a.defaultValue=i);return}a.defaultValue=l!=null?""+Cn(l):""}function my(a,i,l,c){if(i==null){if(c!=null){if(l!=null)throw Error(r(92));if(ye(c)){if(1<c.length)throw Error(r(93));c=c[0]}l=c}l==null&&(l=""),i=l}l=Cn(i),a.defaultValue=l,c=a.textContent,c===l&&c!==""&&c!==null&&(a.value=c)}function Ri(a,i){if(i){var l=a.firstChild;if(l&&l===a.lastChild&&l.nodeType===3){l.nodeValue=i;return}}a.textContent=i}var kM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function gy(a,i,l){var c=i.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?c?a.setProperty(i,""):i==="float"?a.cssFloat="":a[i]="":c?a.setProperty(i,l):typeof l!="number"||l===0||kM.has(i)?i==="float"?a.cssFloat=l:a[i]=(""+l).trim():a[i]=l+"px"}function vy(a,i,l){if(i!=null&&typeof i!="object")throw Error(r(62));if(a=a.style,l!=null){for(var c in l)!l.hasOwnProperty(c)||i!=null&&i.hasOwnProperty(c)||(c.indexOf("--")===0?a.setProperty(c,""):c==="float"?a.cssFloat="":a[c]="");for(var m in i)c=i[m],i.hasOwnProperty(m)&&l[m]!==c&&gy(a,m,c)}else for(var v in i)i.hasOwnProperty(v)&&gy(a,v,i[v])}function fd(a){if(a.indexOf("-")===-1)return!1;switch(a){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _M=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),DM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Bu(a){return DM.test(""+a)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":a}var dd=null;function hd(a){return a=a.target||a.srcElement||window,a.correspondingUseElement&&(a=a.correspondingUseElement),a.nodeType===3?a.parentNode:a}var Ni=null,Li=null;function yy(a){var i=ki(a);if(i&&(a=i.stateNode)){var l=a[nn]||null;e:switch(a=i.stateNode,i.type){case"input":if(sd(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),i=l.name,l.type==="radio"&&i!=null){for(l=a;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+Mn(""+i)+'"][type="radio"]'),i=0;i<l.length;i++){var c=l[i];if(c!==a&&c.form===a.form){var m=c[nn]||null;if(!m)throw Error(r(90));sd(c,m.value,m.defaultValue,m.defaultValue,m.checked,m.defaultChecked,m.type,m.name)}}for(i=0;i<l.length;i++)c=l[i],c.form===a.form&&dy(c)}break e;case"textarea":py(a,l.value,l.defaultValue);break e;case"select":i=l.value,i!=null&&Pi(a,!!l.multiple,i,!1)}}}var pd=!1;function by(a,i,l){if(pd)return a(i,l);pd=!0;try{var c=a(i);return c}finally{if(pd=!1,(Ni!==null||Li!==null)&&(Os(),Ni&&(i=Ni,a=Li,Li=Ni=null,yy(i),a)))for(i=0;i<a.length;i++)yy(a[i])}}function Wo(a,i){var l=a.stateNode;if(l===null)return null;var c=l[nn]||null;if(c===null)return null;l=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(a=a.type,c=!(a==="button"||a==="input"||a==="select"||a==="textarea")),a=!c;break e;default:a=!1}if(a)return null;if(l&&typeof l!="function")throw Error(r(231,i,typeof l));return l}var xr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),md=!1;if(xr)try{var Jo={};Object.defineProperty(Jo,"passive",{get:function(){md=!0}}),window.addEventListener("test",Jo,Jo),window.removeEventListener("test",Jo,Jo)}catch{md=!1}var oa=null,gd=null,qu=null;function xy(){if(qu)return qu;var a,i=gd,l=i.length,c,m="value"in oa?oa.value:oa.textContent,v=m.length;for(a=0;a<l&&i[a]===m[a];a++);var O=l-a;for(c=1;c<=O&&i[l-c]===m[v-c];c++);return qu=m.slice(a,1<c?1-c:void 0)}function Iu(a){var i=a.keyCode;return"charCode"in a?(a=a.charCode,a===0&&i===13&&(a=13)):a=i,a===10&&(a=13),32<=a||a===13?a:0}function Hu(){return!0}function wy(){return!1}function rn(a){function i(l,c,m,v,O){this._reactName=l,this._targetInst=m,this.type=c,this.nativeEvent=v,this.target=O,this.currentTarget=null;for(var C in a)a.hasOwnProperty(C)&&(l=a[C],this[C]=l?l(v):v[C]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?Hu:wy,this.isPropagationStopped=wy,this}return p(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Hu)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Hu)},persist:function(){},isPersistent:Hu}),i}var Ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Yu=rn(Ya),el=p({},Ya,{view:0,detail:0}),zM=rn(el),vd,yd,tl,Gu=p({},el,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xd,button:0,buttons:0,relatedTarget:function(a){return a.relatedTarget===void 0?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){return"movementX"in a?a.movementX:(a!==tl&&(tl&&a.type==="mousemove"?(vd=a.screenX-tl.screenX,yd=a.screenY-tl.screenY):yd=vd=0,tl=a),vd)},movementY:function(a){return"movementY"in a?a.movementY:yd}}),Sy=rn(Gu),PM=p({},Gu,{dataTransfer:0}),RM=rn(PM),NM=p({},el,{relatedTarget:0}),bd=rn(NM),LM=p({},Ya,{animationName:0,elapsedTime:0,pseudoElement:0}),$M=rn(LM),UM=p({},Ya,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),BM=rn(UM),qM=p({},Ya,{data:0}),Ay=rn(qM),IM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},HM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},YM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function GM(a){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(a):(a=YM[a])?!!i[a]:!1}function xd(){return GM}var KM=p({},el,{key:function(a){if(a.key){var i=IM[a.key]||a.key;if(i!=="Unidentified")return i}return a.type==="keypress"?(a=Iu(a),a===13?"Enter":String.fromCharCode(a)):a.type==="keydown"||a.type==="keyup"?HM[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xd,charCode:function(a){return a.type==="keypress"?Iu(a):0},keyCode:function(a){return a.type==="keydown"||a.type==="keyup"?a.keyCode:0},which:function(a){return a.type==="keypress"?Iu(a):a.type==="keydown"||a.type==="keyup"?a.keyCode:0}}),XM=rn(KM),VM=p({},Gu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ey=rn(VM),ZM=p({},el,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xd}),QM=rn(ZM),FM=p({},Ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),WM=rn(FM),JM=p({},Gu,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),ek=rn(JM),tk=p({},Ya,{newState:0,oldState:0}),nk=rn(tk),rk=[9,13,27,32],wd=xr&&"CompositionEvent"in window,nl=null;xr&&"documentMode"in document&&(nl=document.documentMode);var ak=xr&&"TextEvent"in window&&!nl,Oy=xr&&(!wd||nl&&8<nl&&11>=nl),Ty=" ",jy=!1;function Cy(a,i){switch(a){case"keyup":return rk.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function My(a){return a=a.detail,typeof a=="object"&&"data"in a?a.data:null}var $i=!1;function ik(a,i){switch(a){case"compositionend":return My(i);case"keypress":return i.which!==32?null:(jy=!0,Ty);case"textInput":return a=i.data,a===Ty&&jy?null:a;default:return null}}function ok(a,i){if($i)return a==="compositionend"||!wd&&Cy(a,i)?(a=xy(),qu=gd=oa=null,$i=!1,a):null;switch(a){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Oy&&i.locale!=="ko"?null:i.data;default:return null}}var lk={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ky(a){var i=a&&a.nodeName&&a.nodeName.toLowerCase();return i==="input"?!!lk[a.type]:i==="textarea"}function _y(a,i,l,c){Ni?Li?Li.push(c):Li=[c]:Ni=c,i=_s(i,"onChange"),0<i.length&&(l=new Yu("onChange","change",null,l,c),a.push({event:l,listeners:i}))}var rl=null,al=null;function uk(a){f1(a,0)}function Ku(a){var i=Fo(a);if(dy(i))return a}function Dy(a,i){if(a==="change")return i}var zy=!1;if(xr){var Sd;if(xr){var Ad="oninput"in document;if(!Ad){var Py=document.createElement("div");Py.setAttribute("oninput","return;"),Ad=typeof Py.oninput=="function"}Sd=Ad}else Sd=!1;zy=Sd&&(!document.documentMode||9<document.documentMode)}function Ry(){rl&&(rl.detachEvent("onpropertychange",Ny),al=rl=null)}function Ny(a){if(a.propertyName==="value"&&Ku(al)){var i=[];_y(i,al,a,hd(a)),by(uk,i)}}function sk(a,i,l){a==="focusin"?(Ry(),rl=i,al=l,rl.attachEvent("onpropertychange",Ny)):a==="focusout"&&Ry()}function ck(a){if(a==="selectionchange"||a==="keyup"||a==="keydown")return Ku(al)}function fk(a,i){if(a==="click")return Ku(i)}function dk(a,i){if(a==="input"||a==="change")return Ku(i)}function hk(a,i){return a===i&&(a!==0||1/a===1/i)||a!==a&&i!==i}var dn=typeof Object.is=="function"?Object.is:hk;function il(a,i){if(dn(a,i))return!0;if(typeof a!="object"||a===null||typeof i!="object"||i===null)return!1;var l=Object.keys(a),c=Object.keys(i);if(l.length!==c.length)return!1;for(c=0;c<l.length;c++){var m=l[c];if(!R.call(i,m)||!dn(a[m],i[m]))return!1}return!0}function Ly(a){for(;a&&a.firstChild;)a=a.firstChild;return a}function $y(a,i){var l=Ly(a);a=0;for(var c;l;){if(l.nodeType===3){if(c=a+l.textContent.length,a<=i&&c>=i)return{node:l,offset:i-a};a=c}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Ly(l)}}function Uy(a,i){return a&&i?a===i?!0:a&&a.nodeType===3?!1:i&&i.nodeType===3?Uy(a,i.parentNode):"contains"in a?a.contains(i):a.compareDocumentPosition?!!(a.compareDocumentPosition(i)&16):!1:!1}function By(a){a=a!=null&&a.ownerDocument!=null&&a.ownerDocument.defaultView!=null?a.ownerDocument.defaultView:window;for(var i=Uu(a.document);i instanceof a.HTMLIFrameElement;){try{var l=typeof i.contentWindow.location.href=="string"}catch{l=!1}if(l)a=i.contentWindow;else break;i=Uu(a.document)}return i}function Ed(a){var i=a&&a.nodeName&&a.nodeName.toLowerCase();return i&&(i==="input"&&(a.type==="text"||a.type==="search"||a.type==="tel"||a.type==="url"||a.type==="password")||i==="textarea"||a.contentEditable==="true")}var pk=xr&&"documentMode"in document&&11>=document.documentMode,Ui=null,Od=null,ol=null,Td=!1;function qy(a,i,l){var c=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Td||Ui==null||Ui!==Uu(c)||(c=Ui,"selectionStart"in c&&Ed(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),ol&&il(ol,c)||(ol=c,c=_s(Od,"onSelect"),0<c.length&&(i=new Yu("onSelect","select",null,i,l),a.push({event:i,listeners:c}),i.target=Ui)))}function Ga(a,i){var l={};return l[a.toLowerCase()]=i.toLowerCase(),l["Webkit"+a]="webkit"+i,l["Moz"+a]="moz"+i,l}var Bi={animationend:Ga("Animation","AnimationEnd"),animationiteration:Ga("Animation","AnimationIteration"),animationstart:Ga("Animation","AnimationStart"),transitionrun:Ga("Transition","TransitionRun"),transitionstart:Ga("Transition","TransitionStart"),transitioncancel:Ga("Transition","TransitionCancel"),transitionend:Ga("Transition","TransitionEnd")},jd={},Iy={};xr&&(Iy=document.createElement("div").style,"AnimationEvent"in window||(delete Bi.animationend.animation,delete Bi.animationiteration.animation,delete Bi.animationstart.animation),"TransitionEvent"in window||delete Bi.transitionend.transition);function Ka(a){if(jd[a])return jd[a];if(!Bi[a])return a;var i=Bi[a],l;for(l in i)if(i.hasOwnProperty(l)&&l in Iy)return jd[a]=i[l];return a}var Hy=Ka("animationend"),Yy=Ka("animationiteration"),Gy=Ka("animationstart"),mk=Ka("transitionrun"),gk=Ka("transitionstart"),vk=Ka("transitioncancel"),Ky=Ka("transitionend"),Xy=new Map,Cd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Cd.push("scrollEnd");function Zn(a,i){Xy.set(a,i),Ha(i,[a])}var Vy=new WeakMap;function kn(a,i){if(typeof a=="object"&&a!==null){var l=Vy.get(a);return l!==void 0?l:(i={value:a,source:i,stack:cy(i)},Vy.set(a,i),i)}return{value:a,source:i,stack:cy(i)}}var _n=[],qi=0,Md=0;function Xu(){for(var a=qi,i=Md=qi=0;i<a;){var l=_n[i];_n[i++]=null;var c=_n[i];_n[i++]=null;var m=_n[i];_n[i++]=null;var v=_n[i];if(_n[i++]=null,c!==null&&m!==null){var O=c.pending;O===null?m.next=m:(m.next=O.next,O.next=m),c.pending=m}v!==0&&Zy(l,m,v)}}function Vu(a,i,l,c){_n[qi++]=a,_n[qi++]=i,_n[qi++]=l,_n[qi++]=c,Md|=c,a.lanes|=c,a=a.alternate,a!==null&&(a.lanes|=c)}function kd(a,i,l,c){return Vu(a,i,l,c),Zu(a)}function Ii(a,i){return Vu(a,null,null,i),Zu(a)}function Zy(a,i,l){a.lanes|=l;var c=a.alternate;c!==null&&(c.lanes|=l);for(var m=!1,v=a.return;v!==null;)v.childLanes|=l,c=v.alternate,c!==null&&(c.childLanes|=l),v.tag===22&&(a=v.stateNode,a===null||a._visibility&1||(m=!0)),a=v,v=v.return;return a.tag===3?(v=a.stateNode,m&&i!==null&&(m=31-mt(l),a=v.hiddenUpdates,c=a[m],c===null?a[m]=[i]:c.push(i),i.lane=l|536870912),v):null}function Zu(a){if(50<_l)throw _l=0,Nh=null,Error(r(185));for(var i=a.return;i!==null;)a=i,i=a.return;return a.tag===3?a.stateNode:null}var Hi={};function yk(a,i,l,c){this.tag=a,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function hn(a,i,l,c){return new yk(a,i,l,c)}function _d(a){return a=a.prototype,!(!a||!a.isReactComponent)}function wr(a,i){var l=a.alternate;return l===null?(l=hn(a.tag,i,a.key,a.mode),l.elementType=a.elementType,l.type=a.type,l.stateNode=a.stateNode,l.alternate=a,a.alternate=l):(l.pendingProps=i,l.type=a.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=a.flags&65011712,l.childLanes=a.childLanes,l.lanes=a.lanes,l.child=a.child,l.memoizedProps=a.memoizedProps,l.memoizedState=a.memoizedState,l.updateQueue=a.updateQueue,i=a.dependencies,l.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},l.sibling=a.sibling,l.index=a.index,l.ref=a.ref,l.refCleanup=a.refCleanup,l}function Qy(a,i){a.flags&=65011714;var l=a.alternate;return l===null?(a.childLanes=0,a.lanes=i,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=l.childLanes,a.lanes=l.lanes,a.child=l.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=l.memoizedProps,a.memoizedState=l.memoizedState,a.updateQueue=l.updateQueue,a.type=l.type,i=l.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),a}function Qu(a,i,l,c,m,v){var O=0;if(c=a,typeof a=="function")_d(a)&&(O=1);else if(typeof a=="string")O=x6(a,l,Ie.current)?26:a==="html"||a==="head"||a==="body"?27:5;else e:switch(a){case W:return a=hn(31,l,i,m),a.elementType=W,a.lanes=v,a;case S:return Xa(l.children,m,v,i);case A:O=8,m|=24;break;case w:return a=hn(12,l,i,m|2),a.elementType=w,a.lanes=v,a;case D:return a=hn(13,l,i,m),a.elementType=D,a.lanes=v,a;case L:return a=hn(19,l,i,m),a.elementType=L,a.lanes=v,a;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case j:case k:O=10;break e;case M:O=9;break e;case P:O=11;break e;case Y:O=14;break e;case Q:O=16,c=null;break e}O=29,l=Error(r(130,a===null?"null":typeof a,"")),c=null}return i=hn(O,l,i,m),i.elementType=a,i.type=c,i.lanes=v,i}function Xa(a,i,l,c){return a=hn(7,a,c,i),a.lanes=l,a}function Dd(a,i,l){return a=hn(6,a,null,i),a.lanes=l,a}function zd(a,i,l){return i=hn(4,a.children!==null?a.children:[],a.key,i),i.lanes=l,i.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation},i}var Yi=[],Gi=0,Fu=null,Wu=0,Dn=[],zn=0,Va=null,Sr=1,Ar="";function Za(a,i){Yi[Gi++]=Wu,Yi[Gi++]=Fu,Fu=a,Wu=i}function Fy(a,i,l){Dn[zn++]=Sr,Dn[zn++]=Ar,Dn[zn++]=Va,Va=a;var c=Sr;a=Ar;var m=32-mt(c)-1;c&=~(1<<m),l+=1;var v=32-mt(i)+m;if(30<v){var O=m-m%5;v=(c&(1<<O)-1).toString(32),c>>=O,m-=O,Sr=1<<32-mt(i)+m|l<<m|c,Ar=v+a}else Sr=1<<v|l<<m|c,Ar=a}function Pd(a){a.return!==null&&(Za(a,1),Fy(a,1,0))}function Rd(a){for(;a===Fu;)Fu=Yi[--Gi],Yi[Gi]=null,Wu=Yi[--Gi],Yi[Gi]=null;for(;a===Va;)Va=Dn[--zn],Dn[zn]=null,Ar=Dn[--zn],Dn[zn]=null,Sr=Dn[--zn],Dn[zn]=null}var Qt=null,ut=null,qe=!1,Qa=null,or=!1,Nd=Error(r(519));function Fa(a){var i=Error(r(418,""));throw sl(kn(i,a)),Nd}function Wy(a){var i=a.stateNode,l=a.type,c=a.memoizedProps;switch(i[Gt]=a,i[nn]=c,l){case"dialog":De("cancel",i),De("close",i);break;case"iframe":case"object":case"embed":De("load",i);break;case"video":case"audio":for(l=0;l<zl.length;l++)De(zl[l],i);break;case"source":De("error",i);break;case"img":case"image":case"link":De("error",i),De("load",i);break;case"details":De("toggle",i);break;case"input":De("invalid",i),hy(i,c.value,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name,!0),$u(i);break;case"select":De("invalid",i);break;case"textarea":De("invalid",i),my(i,c.value,c.defaultValue,c.children),$u(i)}l=c.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||i.textContent===""+l||c.suppressHydrationWarning===!0||m1(i.textContent,l)?(c.popover!=null&&(De("beforetoggle",i),De("toggle",i)),c.onScroll!=null&&De("scroll",i),c.onScrollEnd!=null&&De("scrollend",i),c.onClick!=null&&(i.onclick=Ds),i=!0):i=!1,i||Fa(a)}function Jy(a){for(Qt=a.return;Qt;)switch(Qt.tag){case 5:case 13:or=!1;return;case 27:case 3:or=!0;return;default:Qt=Qt.return}}function ll(a){if(a!==Qt)return!1;if(!qe)return Jy(a),qe=!0,!1;var i=a.tag,l;if((l=i!==3&&i!==27)&&((l=i===5)&&(l=a.type,l=!(l!=="form"&&l!=="button")||Wh(a.type,a.memoizedProps)),l=!l),l&&ut&&Fa(a),Jy(a),i===13){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(r(317));e:{for(a=a.nextSibling,i=0;a;){if(a.nodeType===8)if(l=a.data,l==="/$"){if(i===0){ut=Fn(a.nextSibling);break e}i--}else l!=="$"&&l!=="$!"&&l!=="$?"||i++;a=a.nextSibling}ut=null}}else i===27?(i=ut,Sa(a.type)?(a=np,np=null,ut=a):ut=i):ut=Qt?Fn(a.stateNode.nextSibling):null;return!0}function ul(){ut=Qt=null,qe=!1}function eb(){var a=Qa;return a!==null&&(ln===null?ln=a:ln.push.apply(ln,a),Qa=null),a}function sl(a){Qa===null?Qa=[a]:Qa.push(a)}var Ld=Ne(null),Wa=null,Er=null;function la(a,i,l){je(Ld,i._currentValue),i._currentValue=l}function Or(a){a._currentValue=Ld.current,Oe(Ld)}function $d(a,i,l){for(;a!==null;){var c=a.alternate;if((a.childLanes&i)!==i?(a.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),a===l)break;a=a.return}}function Ud(a,i,l,c){var m=a.child;for(m!==null&&(m.return=a);m!==null;){var v=m.dependencies;if(v!==null){var O=m.child;v=v.firstContext;e:for(;v!==null;){var C=v;v=m;for(var _=0;_<i.length;_++)if(C.context===i[_]){v.lanes|=l,C=v.alternate,C!==null&&(C.lanes|=l),$d(v.return,l,a),c||(O=null);break e}v=C.next}}else if(m.tag===18){if(O=m.return,O===null)throw Error(r(341));O.lanes|=l,v=O.alternate,v!==null&&(v.lanes|=l),$d(O,l,a),O=null}else O=m.child;if(O!==null)O.return=m;else for(O=m;O!==null;){if(O===a){O=null;break}if(m=O.sibling,m!==null){m.return=O.return,O=m;break}O=O.return}m=O}}function cl(a,i,l,c){a=null;for(var m=i,v=!1;m!==null;){if(!v){if((m.flags&524288)!==0)v=!0;else if((m.flags&262144)!==0)break}if(m.tag===10){var O=m.alternate;if(O===null)throw Error(r(387));if(O=O.memoizedProps,O!==null){var C=m.type;dn(m.pendingProps.value,O.value)||(a!==null?a.push(C):a=[C])}}else if(m===zt.current){if(O=m.alternate,O===null)throw Error(r(387));O.memoizedState.memoizedState!==m.memoizedState.memoizedState&&(a!==null?a.push(Ul):a=[Ul])}m=m.return}a!==null&&Ud(i,a,l,c),i.flags|=262144}function Ju(a){for(a=a.firstContext;a!==null;){if(!dn(a.context._currentValue,a.memoizedValue))return!0;a=a.next}return!1}function Ja(a){Wa=a,Er=null,a=a.dependencies,a!==null&&(a.firstContext=null)}function Kt(a){return tb(Wa,a)}function es(a,i){return Wa===null&&Ja(a),tb(a,i)}function tb(a,i){var l=i._currentValue;if(i={context:i,memoizedValue:l,next:null},Er===null){if(a===null)throw Error(r(308));Er=i,a.dependencies={lanes:0,firstContext:i},a.flags|=524288}else Er=Er.next=i;return l}var bk=typeof AbortController<"u"?AbortController:function(){var a=[],i=this.signal={aborted:!1,addEventListener:function(l,c){a.push(c)}};this.abort=function(){i.aborted=!0,a.forEach(function(l){return l()})}},xk=e.unstable_scheduleCallback,wk=e.unstable_NormalPriority,bt={$$typeof:k,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Bd(){return{controller:new bk,data:new Map,refCount:0}}function fl(a){a.refCount--,a.refCount===0&&xk(wk,function(){a.controller.abort()})}var dl=null,qd=0,Ki=0,Xi=null;function Sk(a,i){if(dl===null){var l=dl=[];qd=0,Ki=Hh(),Xi={status:"pending",value:void 0,then:function(c){l.push(c)}}}return qd++,i.then(nb,nb),i}function nb(){if(--qd===0&&dl!==null){Xi!==null&&(Xi.status="fulfilled");var a=dl;dl=null,Ki=0,Xi=null;for(var i=0;i<a.length;i++)(0,a[i])()}}function Ak(a,i){var l=[],c={status:"pending",value:null,reason:null,then:function(m){l.push(m)}};return a.then(function(){c.status="fulfilled",c.value=i;for(var m=0;m<l.length;m++)(0,l[m])(i)},function(m){for(c.status="rejected",c.reason=m,m=0;m<l.length;m++)(0,l[m])(void 0)}),c}var rb=$.S;$.S=function(a,i){typeof i=="object"&&i!==null&&typeof i.then=="function"&&Sk(a,i),rb!==null&&rb(a,i)};var ei=Ne(null);function Id(){var a=ei.current;return a!==null?a:et.pooledCache}function ts(a,i){i===null?je(ei,ei.current):je(ei,i.pool)}function ab(){var a=Id();return a===null?null:{parent:bt._currentValue,pool:a}}var hl=Error(r(460)),ib=Error(r(474)),ns=Error(r(542)),Hd={then:function(){}};function ob(a){return a=a.status,a==="fulfilled"||a==="rejected"}function rs(){}function lb(a,i,l){switch(l=a[l],l===void 0?a.push(i):l!==i&&(i.then(rs,rs),i=l),i.status){case"fulfilled":return i.value;case"rejected":throw a=i.reason,sb(a),a;default:if(typeof i.status=="string")i.then(rs,rs);else{if(a=et,a!==null&&100<a.shellSuspendCounter)throw Error(r(482));a=i,a.status="pending",a.then(function(c){if(i.status==="pending"){var m=i;m.status="fulfilled",m.value=c}},function(c){if(i.status==="pending"){var m=i;m.status="rejected",m.reason=c}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw a=i.reason,sb(a),a}throw pl=i,hl}}var pl=null;function ub(){if(pl===null)throw Error(r(459));var a=pl;return pl=null,a}function sb(a){if(a===hl||a===ns)throw Error(r(483))}var ua=!1;function Yd(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Gd(a,i){a=a.updateQueue,i.updateQueue===a&&(i.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,callbacks:null})}function sa(a){return{lane:a,tag:0,payload:null,callback:null,next:null}}function ca(a,i,l){var c=a.updateQueue;if(c===null)return null;if(c=c.shared,(Ge&2)!==0){var m=c.pending;return m===null?i.next=i:(i.next=m.next,m.next=i),c.pending=i,i=Zu(a),Zy(a,null,l),i}return Vu(a,c,i,l),Zu(a)}function ml(a,i,l){if(i=i.updateQueue,i!==null&&(i=i.shared,(l&4194048)!==0)){var c=i.lanes;c&=a.pendingLanes,l|=c,i.lanes=l,ny(a,l)}}function Kd(a,i){var l=a.updateQueue,c=a.alternate;if(c!==null&&(c=c.updateQueue,l===c)){var m=null,v=null;if(l=l.firstBaseUpdate,l!==null){do{var O={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};v===null?m=v=O:v=v.next=O,l=l.next}while(l!==null);v===null?m=v=i:v=v.next=i}else m=v=i;l={baseState:c.baseState,firstBaseUpdate:m,lastBaseUpdate:v,shared:c.shared,callbacks:c.callbacks},a.updateQueue=l;return}a=l.lastBaseUpdate,a===null?l.firstBaseUpdate=i:a.next=i,l.lastBaseUpdate=i}var Xd=!1;function gl(){if(Xd){var a=Xi;if(a!==null)throw a}}function vl(a,i,l,c){Xd=!1;var m=a.updateQueue;ua=!1;var v=m.firstBaseUpdate,O=m.lastBaseUpdate,C=m.shared.pending;if(C!==null){m.shared.pending=null;var _=C,B=_.next;_.next=null,O===null?v=B:O.next=B,O=_;var Z=a.alternate;Z!==null&&(Z=Z.updateQueue,C=Z.lastBaseUpdate,C!==O&&(C===null?Z.firstBaseUpdate=B:C.next=B,Z.lastBaseUpdate=_))}if(v!==null){var ee=m.baseState;O=0,Z=B=_=null,C=v;do{var q=C.lane&-536870913,H=q!==C.lane;if(H?(Re&q)===q:(c&q)===q){q!==0&&q===Ki&&(Xd=!0),Z!==null&&(Z=Z.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});e:{var Ae=a,be=C;q=i;var Qe=l;switch(be.tag){case 1:if(Ae=be.payload,typeof Ae=="function"){ee=Ae.call(Qe,ee,q);break e}ee=Ae;break e;case 3:Ae.flags=Ae.flags&-65537|128;case 0:if(Ae=be.payload,q=typeof Ae=="function"?Ae.call(Qe,ee,q):Ae,q==null)break e;ee=p({},ee,q);break e;case 2:ua=!0}}q=C.callback,q!==null&&(a.flags|=64,H&&(a.flags|=8192),H=m.callbacks,H===null?m.callbacks=[q]:H.push(q))}else H={lane:q,tag:C.tag,payload:C.payload,callback:C.callback,next:null},Z===null?(B=Z=H,_=ee):Z=Z.next=H,O|=q;if(C=C.next,C===null){if(C=m.shared.pending,C===null)break;H=C,C=H.next,H.next=null,m.lastBaseUpdate=H,m.shared.pending=null}}while(!0);Z===null&&(_=ee),m.baseState=_,m.firstBaseUpdate=B,m.lastBaseUpdate=Z,v===null&&(m.shared.lanes=0),ya|=O,a.lanes=O,a.memoizedState=ee}}function cb(a,i){if(typeof a!="function")throw Error(r(191,a));a.call(i)}function fb(a,i){var l=a.callbacks;if(l!==null)for(a.callbacks=null,a=0;a<l.length;a++)cb(l[a],i)}var Vi=Ne(null),as=Ne(0);function db(a,i){a=Dr,je(as,a),je(Vi,i),Dr=a|i.baseLanes}function Vd(){je(as,Dr),je(Vi,Vi.current)}function Zd(){Dr=as.current,Oe(Vi),Oe(as)}var fa=0,Me=null,Ve=null,gt=null,is=!1,Zi=!1,ti=!1,os=0,yl=0,Qi=null,Ek=0;function dt(){throw Error(r(321))}function Qd(a,i){if(i===null)return!1;for(var l=0;l<i.length&&l<a.length;l++)if(!dn(a[l],i[l]))return!1;return!0}function Fd(a,i,l,c,m,v){return fa=v,Me=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,$.H=a===null||a.memoizedState===null?Zb:Qb,ti=!1,v=l(c,m),ti=!1,Zi&&(v=pb(i,l,c,m)),hb(a),v}function hb(a){$.H=ds;var i=Ve!==null&&Ve.next!==null;if(fa=0,gt=Ve=Me=null,is=!1,yl=0,Qi=null,i)throw Error(r(300));a===null||jt||(a=a.dependencies,a!==null&&Ju(a)&&(jt=!0))}function pb(a,i,l,c){Me=a;var m=0;do{if(Zi&&(Qi=null),yl=0,Zi=!1,25<=m)throw Error(r(301));if(m+=1,gt=Ve=null,a.updateQueue!=null){var v=a.updateQueue;v.lastEffect=null,v.events=null,v.stores=null,v.memoCache!=null&&(v.memoCache.index=0)}$.H=_k,v=i(l,c)}while(Zi);return v}function Ok(){var a=$.H,i=a.useState()[0];return i=typeof i.then=="function"?bl(i):i,a=a.useState()[0],(Ve!==null?Ve.memoizedState:null)!==a&&(Me.flags|=1024),i}function Wd(){var a=os!==0;return os=0,a}function Jd(a,i,l){i.updateQueue=a.updateQueue,i.flags&=-2053,a.lanes&=~l}function eh(a){if(is){for(a=a.memoizedState;a!==null;){var i=a.queue;i!==null&&(i.pending=null),a=a.next}is=!1}fa=0,gt=Ve=Me=null,Zi=!1,yl=os=0,Qi=null}function an(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gt===null?Me.memoizedState=gt=a:gt=gt.next=a,gt}function vt(){if(Ve===null){var a=Me.alternate;a=a!==null?a.memoizedState:null}else a=Ve.next;var i=gt===null?Me.memoizedState:gt.next;if(i!==null)gt=i,Ve=a;else{if(a===null)throw Me.alternate===null?Error(r(467)):Error(r(310));Ve=a,a={memoizedState:Ve.memoizedState,baseState:Ve.baseState,baseQueue:Ve.baseQueue,queue:Ve.queue,next:null},gt===null?Me.memoizedState=gt=a:gt=gt.next=a}return gt}function th(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function bl(a){var i=yl;return yl+=1,Qi===null&&(Qi=[]),a=lb(Qi,a,i),i=Me,(gt===null?i.memoizedState:gt.next)===null&&(i=i.alternate,$.H=i===null||i.memoizedState===null?Zb:Qb),a}function ls(a){if(a!==null&&typeof a=="object"){if(typeof a.then=="function")return bl(a);if(a.$$typeof===k)return Kt(a)}throw Error(r(438,String(a)))}function nh(a){var i=null,l=Me.updateQueue;if(l!==null&&(i=l.memoCache),i==null){var c=Me.alternate;c!==null&&(c=c.updateQueue,c!==null&&(c=c.memoCache,c!=null&&(i={data:c.data.map(function(m){return m.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),l===null&&(l=th(),Me.updateQueue=l),l.memoCache=i,l=i.data[i.index],l===void 0)for(l=i.data[i.index]=Array(a),c=0;c<a;c++)l[c]=le;return i.index++,l}function Tr(a,i){return typeof i=="function"?i(a):i}function us(a){var i=vt();return rh(i,Ve,a)}function rh(a,i,l){var c=a.queue;if(c===null)throw Error(r(311));c.lastRenderedReducer=l;var m=a.baseQueue,v=c.pending;if(v!==null){if(m!==null){var O=m.next;m.next=v.next,v.next=O}i.baseQueue=m=v,c.pending=null}if(v=a.baseState,m===null)a.memoizedState=v;else{i=m.next;var C=O=null,_=null,B=i,Z=!1;do{var ee=B.lane&-536870913;if(ee!==B.lane?(Re&ee)===ee:(fa&ee)===ee){var q=B.revertLane;if(q===0)_!==null&&(_=_.next={lane:0,revertLane:0,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),ee===Ki&&(Z=!0);else if((fa&q)===q){B=B.next,q===Ki&&(Z=!0);continue}else ee={lane:0,revertLane:B.revertLane,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null},_===null?(C=_=ee,O=v):_=_.next=ee,Me.lanes|=q,ya|=q;ee=B.action,ti&&l(v,ee),v=B.hasEagerState?B.eagerState:l(v,ee)}else q={lane:ee,revertLane:B.revertLane,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null},_===null?(C=_=q,O=v):_=_.next=q,Me.lanes|=ee,ya|=ee;B=B.next}while(B!==null&&B!==i);if(_===null?O=v:_.next=C,!dn(v,a.memoizedState)&&(jt=!0,Z&&(l=Xi,l!==null)))throw l;a.memoizedState=v,a.baseState=O,a.baseQueue=_,c.lastRenderedState=v}return m===null&&(c.lanes=0),[a.memoizedState,c.dispatch]}function ah(a){var i=vt(),l=i.queue;if(l===null)throw Error(r(311));l.lastRenderedReducer=a;var c=l.dispatch,m=l.pending,v=i.memoizedState;if(m!==null){l.pending=null;var O=m=m.next;do v=a(v,O.action),O=O.next;while(O!==m);dn(v,i.memoizedState)||(jt=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),l.lastRenderedState=v}return[v,c]}function mb(a,i,l){var c=Me,m=vt(),v=qe;if(v){if(l===void 0)throw Error(r(407));l=l()}else l=i();var O=!dn((Ve||m).memoizedState,l);O&&(m.memoizedState=l,jt=!0),m=m.queue;var C=yb.bind(null,c,m,a);if(xl(2048,8,C,[a]),m.getSnapshot!==i||O||gt!==null&&gt.memoizedState.tag&1){if(c.flags|=2048,Fi(9,ss(),vb.bind(null,c,m,l,i),null),et===null)throw Error(r(349));v||(fa&124)!==0||gb(c,i,l)}return l}function gb(a,i,l){a.flags|=16384,a={getSnapshot:i,value:l},i=Me.updateQueue,i===null?(i=th(),Me.updateQueue=i,i.stores=[a]):(l=i.stores,l===null?i.stores=[a]:l.push(a))}function vb(a,i,l,c){i.value=l,i.getSnapshot=c,bb(i)&&xb(a)}function yb(a,i,l){return l(function(){bb(i)&&xb(a)})}function bb(a){var i=a.getSnapshot;a=a.value;try{var l=i();return!dn(a,l)}catch{return!0}}function xb(a){var i=Ii(a,2);i!==null&&yn(i,a,2)}function ih(a){var i=an();if(typeof a=="function"){var l=a;if(a=l(),ti){Pt(!0);try{l()}finally{Pt(!1)}}}return i.memoizedState=i.baseState=a,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Tr,lastRenderedState:a},i}function wb(a,i,l,c){return a.baseState=l,rh(a,Ve,typeof c=="function"?c:Tr)}function Tk(a,i,l,c,m){if(fs(a))throw Error(r(485));if(a=i.action,a!==null){var v={payload:m,action:a,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(O){v.listeners.push(O)}};$.T!==null?l(!0):v.isTransition=!1,c(v),l=i.pending,l===null?(v.next=i.pending=v,Sb(i,v)):(v.next=l.next,i.pending=l.next=v)}}function Sb(a,i){var l=i.action,c=i.payload,m=a.state;if(i.isTransition){var v=$.T,O={};$.T=O;try{var C=l(m,c),_=$.S;_!==null&&_(O,C),Ab(a,i,C)}catch(B){oh(a,i,B)}finally{$.T=v}}else try{v=l(m,c),Ab(a,i,v)}catch(B){oh(a,i,B)}}function Ab(a,i,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(c){Eb(a,i,c)},function(c){return oh(a,i,c)}):Eb(a,i,l)}function Eb(a,i,l){i.status="fulfilled",i.value=l,Ob(i),a.state=l,i=a.pending,i!==null&&(l=i.next,l===i?a.pending=null:(l=l.next,i.next=l,Sb(a,l)))}function oh(a,i,l){var c=a.pending;if(a.pending=null,c!==null){c=c.next;do i.status="rejected",i.reason=l,Ob(i),i=i.next;while(i!==c)}a.action=null}function Ob(a){a=a.listeners;for(var i=0;i<a.length;i++)(0,a[i])()}function Tb(a,i){return i}function jb(a,i){if(qe){var l=et.formState;if(l!==null){e:{var c=Me;if(qe){if(ut){t:{for(var m=ut,v=or;m.nodeType!==8;){if(!v){m=null;break t}if(m=Fn(m.nextSibling),m===null){m=null;break t}}v=m.data,m=v==="F!"||v==="F"?m:null}if(m){ut=Fn(m.nextSibling),c=m.data==="F!";break e}}Fa(c)}c=!1}c&&(i=l[0])}}return l=an(),l.memoizedState=l.baseState=i,c={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Tb,lastRenderedState:i},l.queue=c,l=Kb.bind(null,Me,c),c.dispatch=l,c=ih(!1),v=fh.bind(null,Me,!1,c.queue),c=an(),m={state:i,dispatch:null,action:a,pending:null},c.queue=m,l=Tk.bind(null,Me,m,v,l),m.dispatch=l,c.memoizedState=a,[i,l,!1]}function Cb(a){var i=vt();return Mb(i,Ve,a)}function Mb(a,i,l){if(i=rh(a,i,Tb)[0],a=us(Tr)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var c=bl(i)}catch(O){throw O===hl?ns:O}else c=i;i=vt();var m=i.queue,v=m.dispatch;return l!==i.memoizedState&&(Me.flags|=2048,Fi(9,ss(),jk.bind(null,m,l),null)),[c,v,a]}function jk(a,i){a.action=i}function kb(a){var i=vt(),l=Ve;if(l!==null)return Mb(i,l,a);vt(),i=i.memoizedState,l=vt();var c=l.queue.dispatch;return l.memoizedState=a,[i,c,!1]}function Fi(a,i,l,c){return a={tag:a,create:l,deps:c,inst:i,next:null},i=Me.updateQueue,i===null&&(i=th(),Me.updateQueue=i),l=i.lastEffect,l===null?i.lastEffect=a.next=a:(c=l.next,l.next=a,a.next=c,i.lastEffect=a),a}function ss(){return{destroy:void 0,resource:void 0}}function _b(){return vt().memoizedState}function cs(a,i,l,c){var m=an();c=c===void 0?null:c,Me.flags|=a,m.memoizedState=Fi(1|i,ss(),l,c)}function xl(a,i,l,c){var m=vt();c=c===void 0?null:c;var v=m.memoizedState.inst;Ve!==null&&c!==null&&Qd(c,Ve.memoizedState.deps)?m.memoizedState=Fi(i,v,l,c):(Me.flags|=a,m.memoizedState=Fi(1|i,v,l,c))}function Db(a,i){cs(8390656,8,a,i)}function zb(a,i){xl(2048,8,a,i)}function Pb(a,i){return xl(4,2,a,i)}function Rb(a,i){return xl(4,4,a,i)}function Nb(a,i){if(typeof i=="function"){a=a();var l=i(a);return function(){typeof l=="function"?l():i(null)}}if(i!=null)return a=a(),i.current=a,function(){i.current=null}}function Lb(a,i,l){l=l!=null?l.concat([a]):null,xl(4,4,Nb.bind(null,i,a),l)}function lh(){}function $b(a,i){var l=vt();i=i===void 0?null:i;var c=l.memoizedState;return i!==null&&Qd(i,c[1])?c[0]:(l.memoizedState=[a,i],a)}function Ub(a,i){var l=vt();i=i===void 0?null:i;var c=l.memoizedState;if(i!==null&&Qd(i,c[1]))return c[0];if(c=a(),ti){Pt(!0);try{a()}finally{Pt(!1)}}return l.memoizedState=[c,i],c}function uh(a,i,l){return l===void 0||(fa&1073741824)!==0?a.memoizedState=i:(a.memoizedState=l,a=Ix(),Me.lanes|=a,ya|=a,l)}function Bb(a,i,l,c){return dn(l,i)?l:Vi.current!==null?(a=uh(a,l,c),dn(a,i)||(jt=!0),a):(fa&42)===0?(jt=!0,a.memoizedState=l):(a=Ix(),Me.lanes|=a,ya|=a,i)}function qb(a,i,l,c,m){var v=X.p;X.p=v!==0&&8>v?v:8;var O=$.T,C={};$.T=C,fh(a,!1,i,l);try{var _=m(),B=$.S;if(B!==null&&B(C,_),_!==null&&typeof _=="object"&&typeof _.then=="function"){var Z=Ak(_,c);wl(a,i,Z,vn(a))}else wl(a,i,c,vn(a))}catch(ee){wl(a,i,{then:function(){},status:"rejected",reason:ee},vn())}finally{X.p=v,$.T=O}}function Ck(){}function sh(a,i,l,c){if(a.tag!==5)throw Error(r(476));var m=Ib(a).queue;qb(a,m,i,oe,l===null?Ck:function(){return Hb(a),l(c)})}function Ib(a){var i=a.memoizedState;if(i!==null)return i;i={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Tr,lastRenderedState:oe},next:null};var l={};return i.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Tr,lastRenderedState:l},next:null},a.memoizedState=i,a=a.alternate,a!==null&&(a.memoizedState=i),i}function Hb(a){var i=Ib(a).next.queue;wl(a,i,{},vn())}function ch(){return Kt(Ul)}function Yb(){return vt().memoizedState}function Gb(){return vt().memoizedState}function Mk(a){for(var i=a.return;i!==null;){switch(i.tag){case 24:case 3:var l=vn();a=sa(l);var c=ca(i,a,l);c!==null&&(yn(c,i,l),ml(c,i,l)),i={cache:Bd()},a.payload=i;return}i=i.return}}function kk(a,i,l){var c=vn();l={lane:c,revertLane:0,action:l,hasEagerState:!1,eagerState:null,next:null},fs(a)?Xb(i,l):(l=kd(a,i,l,c),l!==null&&(yn(l,a,c),Vb(l,i,c)))}function Kb(a,i,l){var c=vn();wl(a,i,l,c)}function wl(a,i,l,c){var m={lane:c,revertLane:0,action:l,hasEagerState:!1,eagerState:null,next:null};if(fs(a))Xb(i,m);else{var v=a.alternate;if(a.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var O=i.lastRenderedState,C=v(O,l);if(m.hasEagerState=!0,m.eagerState=C,dn(C,O))return Vu(a,i,m,0),et===null&&Xu(),!1}catch{}finally{}if(l=kd(a,i,m,c),l!==null)return yn(l,a,c),Vb(l,i,c),!0}return!1}function fh(a,i,l,c){if(c={lane:2,revertLane:Hh(),action:c,hasEagerState:!1,eagerState:null,next:null},fs(a)){if(i)throw Error(r(479))}else i=kd(a,l,c,2),i!==null&&yn(i,a,2)}function fs(a){var i=a.alternate;return a===Me||i!==null&&i===Me}function Xb(a,i){Zi=is=!0;var l=a.pending;l===null?i.next=i:(i.next=l.next,l.next=i),a.pending=i}function Vb(a,i,l){if((l&4194048)!==0){var c=i.lanes;c&=a.pendingLanes,l|=c,i.lanes=l,ny(a,l)}}var ds={readContext:Kt,use:ls,useCallback:dt,useContext:dt,useEffect:dt,useImperativeHandle:dt,useLayoutEffect:dt,useInsertionEffect:dt,useMemo:dt,useReducer:dt,useRef:dt,useState:dt,useDebugValue:dt,useDeferredValue:dt,useTransition:dt,useSyncExternalStore:dt,useId:dt,useHostTransitionStatus:dt,useFormState:dt,useActionState:dt,useOptimistic:dt,useMemoCache:dt,useCacheRefresh:dt},Zb={readContext:Kt,use:ls,useCallback:function(a,i){return an().memoizedState=[a,i===void 0?null:i],a},useContext:Kt,useEffect:Db,useImperativeHandle:function(a,i,l){l=l!=null?l.concat([a]):null,cs(4194308,4,Nb.bind(null,i,a),l)},useLayoutEffect:function(a,i){return cs(4194308,4,a,i)},useInsertionEffect:function(a,i){cs(4,2,a,i)},useMemo:function(a,i){var l=an();i=i===void 0?null:i;var c=a();if(ti){Pt(!0);try{a()}finally{Pt(!1)}}return l.memoizedState=[c,i],c},useReducer:function(a,i,l){var c=an();if(l!==void 0){var m=l(i);if(ti){Pt(!0);try{l(i)}finally{Pt(!1)}}}else m=i;return c.memoizedState=c.baseState=m,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:m},c.queue=a,a=a.dispatch=kk.bind(null,Me,a),[c.memoizedState,a]},useRef:function(a){var i=an();return a={current:a},i.memoizedState=a},useState:function(a){a=ih(a);var i=a.queue,l=Kb.bind(null,Me,i);return i.dispatch=l,[a.memoizedState,l]},useDebugValue:lh,useDeferredValue:function(a,i){var l=an();return uh(l,a,i)},useTransition:function(){var a=ih(!1);return a=qb.bind(null,Me,a.queue,!0,!1),an().memoizedState=a,[!1,a]},useSyncExternalStore:function(a,i,l){var c=Me,m=an();if(qe){if(l===void 0)throw Error(r(407));l=l()}else{if(l=i(),et===null)throw Error(r(349));(Re&124)!==0||gb(c,i,l)}m.memoizedState=l;var v={value:l,getSnapshot:i};return m.queue=v,Db(yb.bind(null,c,v,a),[a]),c.flags|=2048,Fi(9,ss(),vb.bind(null,c,v,l,i),null),l},useId:function(){var a=an(),i=et.identifierPrefix;if(qe){var l=Ar,c=Sr;l=(c&~(1<<32-mt(c)-1)).toString(32)+l,i="«"+i+"R"+l,l=os++,0<l&&(i+="H"+l.toString(32)),i+="»"}else l=Ek++,i="«"+i+"r"+l.toString(32)+"»";return a.memoizedState=i},useHostTransitionStatus:ch,useFormState:jb,useActionState:jb,useOptimistic:function(a){var i=an();i.memoizedState=i.baseState=a;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=l,i=fh.bind(null,Me,!0,l),l.dispatch=i,[a,i]},useMemoCache:nh,useCacheRefresh:function(){return an().memoizedState=Mk.bind(null,Me)}},Qb={readContext:Kt,use:ls,useCallback:$b,useContext:Kt,useEffect:zb,useImperativeHandle:Lb,useInsertionEffect:Pb,useLayoutEffect:Rb,useMemo:Ub,useReducer:us,useRef:_b,useState:function(){return us(Tr)},useDebugValue:lh,useDeferredValue:function(a,i){var l=vt();return Bb(l,Ve.memoizedState,a,i)},useTransition:function(){var a=us(Tr)[0],i=vt().memoizedState;return[typeof a=="boolean"?a:bl(a),i]},useSyncExternalStore:mb,useId:Yb,useHostTransitionStatus:ch,useFormState:Cb,useActionState:Cb,useOptimistic:function(a,i){var l=vt();return wb(l,Ve,a,i)},useMemoCache:nh,useCacheRefresh:Gb},_k={readContext:Kt,use:ls,useCallback:$b,useContext:Kt,useEffect:zb,useImperativeHandle:Lb,useInsertionEffect:Pb,useLayoutEffect:Rb,useMemo:Ub,useReducer:ah,useRef:_b,useState:function(){return ah(Tr)},useDebugValue:lh,useDeferredValue:function(a,i){var l=vt();return Ve===null?uh(l,a,i):Bb(l,Ve.memoizedState,a,i)},useTransition:function(){var a=ah(Tr)[0],i=vt().memoizedState;return[typeof a=="boolean"?a:bl(a),i]},useSyncExternalStore:mb,useId:Yb,useHostTransitionStatus:ch,useFormState:kb,useActionState:kb,useOptimistic:function(a,i){var l=vt();return Ve!==null?wb(l,Ve,a,i):(l.baseState=a,[a,l.queue.dispatch])},useMemoCache:nh,useCacheRefresh:Gb},Wi=null,Sl=0;function hs(a){var i=Sl;return Sl+=1,Wi===null&&(Wi=[]),lb(Wi,a,i)}function Al(a,i){i=i.props.ref,a.ref=i!==void 0?i:null}function ps(a,i){throw i.$$typeof===g?Error(r(525)):(a=Object.prototype.toString.call(i),Error(r(31,a==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":a)))}function Fb(a){var i=a._init;return i(a._payload)}function Wb(a){function i(N,z){if(a){var U=N.deletions;U===null?(N.deletions=[z],N.flags|=16):U.push(z)}}function l(N,z){if(!a)return null;for(;z!==null;)i(N,z),z=z.sibling;return null}function c(N){for(var z=new Map;N!==null;)N.key!==null?z.set(N.key,N):z.set(N.index,N),N=N.sibling;return z}function m(N,z){return N=wr(N,z),N.index=0,N.sibling=null,N}function v(N,z,U){return N.index=U,a?(U=N.alternate,U!==null?(U=U.index,U<z?(N.flags|=67108866,z):U):(N.flags|=67108866,z)):(N.flags|=1048576,z)}function O(N){return a&&N.alternate===null&&(N.flags|=67108866),N}function C(N,z,U,F){return z===null||z.tag!==6?(z=Dd(U,N.mode,F),z.return=N,z):(z=m(z,U),z.return=N,z)}function _(N,z,U,F){var ce=U.type;return ce===S?Z(N,z,U.props.children,F,U.key):z!==null&&(z.elementType===ce||typeof ce=="object"&&ce!==null&&ce.$$typeof===Q&&Fb(ce)===z.type)?(z=m(z,U.props),Al(z,U),z.return=N,z):(z=Qu(U.type,U.key,U.props,null,N.mode,F),Al(z,U),z.return=N,z)}function B(N,z,U,F){return z===null||z.tag!==4||z.stateNode.containerInfo!==U.containerInfo||z.stateNode.implementation!==U.implementation?(z=zd(U,N.mode,F),z.return=N,z):(z=m(z,U.children||[]),z.return=N,z)}function Z(N,z,U,F,ce){return z===null||z.tag!==7?(z=Xa(U,N.mode,F,ce),z.return=N,z):(z=m(z,U),z.return=N,z)}function ee(N,z,U){if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return z=Dd(""+z,N.mode,U),z.return=N,z;if(typeof z=="object"&&z!==null){switch(z.$$typeof){case y:return U=Qu(z.type,z.key,z.props,null,N.mode,U),Al(U,z),U.return=N,U;case b:return z=zd(z,N.mode,U),z.return=N,z;case Q:var F=z._init;return z=F(z._payload),ee(N,z,U)}if(ye(z)||ae(z))return z=Xa(z,N.mode,U,null),z.return=N,z;if(typeof z.then=="function")return ee(N,hs(z),U);if(z.$$typeof===k)return ee(N,es(N,z),U);ps(N,z)}return null}function q(N,z,U,F){var ce=z!==null?z.key:null;if(typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint")return ce!==null?null:C(N,z,""+U,F);if(typeof U=="object"&&U!==null){switch(U.$$typeof){case y:return U.key===ce?_(N,z,U,F):null;case b:return U.key===ce?B(N,z,U,F):null;case Q:return ce=U._init,U=ce(U._payload),q(N,z,U,F)}if(ye(U)||ae(U))return ce!==null?null:Z(N,z,U,F,null);if(typeof U.then=="function")return q(N,z,hs(U),F);if(U.$$typeof===k)return q(N,z,es(N,U),F);ps(N,U)}return null}function H(N,z,U,F,ce){if(typeof F=="string"&&F!==""||typeof F=="number"||typeof F=="bigint")return N=N.get(U)||null,C(z,N,""+F,ce);if(typeof F=="object"&&F!==null){switch(F.$$typeof){case y:return N=N.get(F.key===null?U:F.key)||null,_(z,N,F,ce);case b:return N=N.get(F.key===null?U:F.key)||null,B(z,N,F,ce);case Q:var ke=F._init;return F=ke(F._payload),H(N,z,U,F,ce)}if(ye(F)||ae(F))return N=N.get(U)||null,Z(z,N,F,ce,null);if(typeof F.then=="function")return H(N,z,U,hs(F),ce);if(F.$$typeof===k)return H(N,z,U,es(z,F),ce);ps(z,F)}return null}function Ae(N,z,U,F){for(var ce=null,ke=null,pe=z,xe=z=0,Mt=null;pe!==null&&xe<U.length;xe++){pe.index>xe?(Mt=pe,pe=null):Mt=pe.sibling;var $e=q(N,pe,U[xe],F);if($e===null){pe===null&&(pe=Mt);break}a&&pe&&$e.alternate===null&&i(N,pe),z=v($e,z,xe),ke===null?ce=$e:ke.sibling=$e,ke=$e,pe=Mt}if(xe===U.length)return l(N,pe),qe&&Za(N,xe),ce;if(pe===null){for(;xe<U.length;xe++)pe=ee(N,U[xe],F),pe!==null&&(z=v(pe,z,xe),ke===null?ce=pe:ke.sibling=pe,ke=pe);return qe&&Za(N,xe),ce}for(pe=c(pe);xe<U.length;xe++)Mt=H(pe,N,xe,U[xe],F),Mt!==null&&(a&&Mt.alternate!==null&&pe.delete(Mt.key===null?xe:Mt.key),z=v(Mt,z,xe),ke===null?ce=Mt:ke.sibling=Mt,ke=Mt);return a&&pe.forEach(function(ja){return i(N,ja)}),qe&&Za(N,xe),ce}function be(N,z,U,F){if(U==null)throw Error(r(151));for(var ce=null,ke=null,pe=z,xe=z=0,Mt=null,$e=U.next();pe!==null&&!$e.done;xe++,$e=U.next()){pe.index>xe?(Mt=pe,pe=null):Mt=pe.sibling;var ja=q(N,pe,$e.value,F);if(ja===null){pe===null&&(pe=Mt);break}a&&pe&&ja.alternate===null&&i(N,pe),z=v(ja,z,xe),ke===null?ce=ja:ke.sibling=ja,ke=ja,pe=Mt}if($e.done)return l(N,pe),qe&&Za(N,xe),ce;if(pe===null){for(;!$e.done;xe++,$e=U.next())$e=ee(N,$e.value,F),$e!==null&&(z=v($e,z,xe),ke===null?ce=$e:ke.sibling=$e,ke=$e);return qe&&Za(N,xe),ce}for(pe=c(pe);!$e.done;xe++,$e=U.next())$e=H(pe,N,xe,$e.value,F),$e!==null&&(a&&$e.alternate!==null&&pe.delete($e.key===null?xe:$e.key),z=v($e,z,xe),ke===null?ce=$e:ke.sibling=$e,ke=$e);return a&&pe.forEach(function(D6){return i(N,D6)}),qe&&Za(N,xe),ce}function Qe(N,z,U,F){if(typeof U=="object"&&U!==null&&U.type===S&&U.key===null&&(U=U.props.children),typeof U=="object"&&U!==null){switch(U.$$typeof){case y:e:{for(var ce=U.key;z!==null;){if(z.key===ce){if(ce=U.type,ce===S){if(z.tag===7){l(N,z.sibling),F=m(z,U.props.children),F.return=N,N=F;break e}}else if(z.elementType===ce||typeof ce=="object"&&ce!==null&&ce.$$typeof===Q&&Fb(ce)===z.type){l(N,z.sibling),F=m(z,U.props),Al(F,U),F.return=N,N=F;break e}l(N,z);break}else i(N,z);z=z.sibling}U.type===S?(F=Xa(U.props.children,N.mode,F,U.key),F.return=N,N=F):(F=Qu(U.type,U.key,U.props,null,N.mode,F),Al(F,U),F.return=N,N=F)}return O(N);case b:e:{for(ce=U.key;z!==null;){if(z.key===ce)if(z.tag===4&&z.stateNode.containerInfo===U.containerInfo&&z.stateNode.implementation===U.implementation){l(N,z.sibling),F=m(z,U.children||[]),F.return=N,N=F;break e}else{l(N,z);break}else i(N,z);z=z.sibling}F=zd(U,N.mode,F),F.return=N,N=F}return O(N);case Q:return ce=U._init,U=ce(U._payload),Qe(N,z,U,F)}if(ye(U))return Ae(N,z,U,F);if(ae(U)){if(ce=ae(U),typeof ce!="function")throw Error(r(150));return U=ce.call(U),be(N,z,U,F)}if(typeof U.then=="function")return Qe(N,z,hs(U),F);if(U.$$typeof===k)return Qe(N,z,es(N,U),F);ps(N,U)}return typeof U=="string"&&U!==""||typeof U=="number"||typeof U=="bigint"?(U=""+U,z!==null&&z.tag===6?(l(N,z.sibling),F=m(z,U),F.return=N,N=F):(l(N,z),F=Dd(U,N.mode,F),F.return=N,N=F),O(N)):l(N,z)}return function(N,z,U,F){try{Sl=0;var ce=Qe(N,z,U,F);return Wi=null,ce}catch(pe){if(pe===hl||pe===ns)throw pe;var ke=hn(29,pe,null,N.mode);return ke.lanes=F,ke.return=N,ke}finally{}}}var Ji=Wb(!0),Jb=Wb(!1),Pn=Ne(null),lr=null;function da(a){var i=a.alternate;je(xt,xt.current&1),je(Pn,a),lr===null&&(i===null||Vi.current!==null||i.memoizedState!==null)&&(lr=a)}function ex(a){if(a.tag===22){if(je(xt,xt.current),je(Pn,a),lr===null){var i=a.alternate;i!==null&&i.memoizedState!==null&&(lr=a)}}else ha()}function ha(){je(xt,xt.current),je(Pn,Pn.current)}function jr(a){Oe(Pn),lr===a&&(lr=null),Oe(xt)}var xt=Ne(0);function ms(a){for(var i=a;i!==null;){if(i.tag===13){var l=i.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||tp(l)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===a)break;for(;i.sibling===null;){if(i.return===null||i.return===a)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function dh(a,i,l,c){i=a.memoizedState,l=l(c,i),l=l==null?i:p({},i,l),a.memoizedState=l,a.lanes===0&&(a.updateQueue.baseState=l)}var hh={enqueueSetState:function(a,i,l){a=a._reactInternals;var c=vn(),m=sa(c);m.payload=i,l!=null&&(m.callback=l),i=ca(a,m,c),i!==null&&(yn(i,a,c),ml(i,a,c))},enqueueReplaceState:function(a,i,l){a=a._reactInternals;var c=vn(),m=sa(c);m.tag=1,m.payload=i,l!=null&&(m.callback=l),i=ca(a,m,c),i!==null&&(yn(i,a,c),ml(i,a,c))},enqueueForceUpdate:function(a,i){a=a._reactInternals;var l=vn(),c=sa(l);c.tag=2,i!=null&&(c.callback=i),i=ca(a,c,l),i!==null&&(yn(i,a,l),ml(i,a,l))}};function tx(a,i,l,c,m,v,O){return a=a.stateNode,typeof a.shouldComponentUpdate=="function"?a.shouldComponentUpdate(c,v,O):i.prototype&&i.prototype.isPureReactComponent?!il(l,c)||!il(m,v):!0}function nx(a,i,l,c){a=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(l,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(l,c),i.state!==a&&hh.enqueueReplaceState(i,i.state,null)}function ni(a,i){var l=i;if("ref"in i){l={};for(var c in i)c!=="ref"&&(l[c]=i[c])}if(a=a.defaultProps){l===i&&(l=p({},l));for(var m in a)l[m]===void 0&&(l[m]=a[m])}return l}var gs=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}};function rx(a){gs(a)}function ax(a){}function ix(a){gs(a)}function vs(a,i){try{var l=a.onUncaughtError;l(i.value,{componentStack:i.stack})}catch(c){setTimeout(function(){throw c})}}function ox(a,i,l){try{var c=a.onCaughtError;c(l.value,{componentStack:l.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(m){setTimeout(function(){throw m})}}function ph(a,i,l){return l=sa(l),l.tag=3,l.payload={element:null},l.callback=function(){vs(a,i)},l}function lx(a){return a=sa(a),a.tag=3,a}function ux(a,i,l,c){var m=l.type.getDerivedStateFromError;if(typeof m=="function"){var v=c.value;a.payload=function(){return m(v)},a.callback=function(){ox(i,l,c)}}var O=l.stateNode;O!==null&&typeof O.componentDidCatch=="function"&&(a.callback=function(){ox(i,l,c),typeof m!="function"&&(ba===null?ba=new Set([this]):ba.add(this));var C=c.stack;this.componentDidCatch(c.value,{componentStack:C!==null?C:""})})}function Dk(a,i,l,c,m){if(l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){if(i=l.alternate,i!==null&&cl(i,l,m,!0),l=Pn.current,l!==null){switch(l.tag){case 13:return lr===null?$h():l.alternate===null&&st===0&&(st=3),l.flags&=-257,l.flags|=65536,l.lanes=m,c===Hd?l.flags|=16384:(i=l.updateQueue,i===null?l.updateQueue=new Set([c]):i.add(c),Bh(a,c,m)),!1;case 22:return l.flags|=65536,c===Hd?l.flags|=16384:(i=l.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([c])},l.updateQueue=i):(l=i.retryQueue,l===null?i.retryQueue=new Set([c]):l.add(c)),Bh(a,c,m)),!1}throw Error(r(435,l.tag))}return Bh(a,c,m),$h(),!1}if(qe)return i=Pn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=m,c!==Nd&&(a=Error(r(422),{cause:c}),sl(kn(a,l)))):(c!==Nd&&(i=Error(r(423),{cause:c}),sl(kn(i,l))),a=a.current.alternate,a.flags|=65536,m&=-m,a.lanes|=m,c=kn(c,l),m=ph(a.stateNode,c,m),Kd(a,m),st!==4&&(st=2)),!1;var v=Error(r(520),{cause:c});if(v=kn(v,l),kl===null?kl=[v]:kl.push(v),st!==4&&(st=2),i===null)return!0;c=kn(c,l),l=i;do{switch(l.tag){case 3:return l.flags|=65536,a=m&-m,l.lanes|=a,a=ph(l.stateNode,c,a),Kd(l,a),!1;case 1:if(i=l.type,v=l.stateNode,(l.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(ba===null||!ba.has(v))))return l.flags|=65536,m&=-m,l.lanes|=m,m=lx(m),ux(m,a,l,c),Kd(l,m),!1}l=l.return}while(l!==null);return!1}var sx=Error(r(461)),jt=!1;function Nt(a,i,l,c){i.child=a===null?Jb(i,null,l,c):Ji(i,a.child,l,c)}function cx(a,i,l,c,m){l=l.render;var v=i.ref;if("ref"in c){var O={};for(var C in c)C!=="ref"&&(O[C]=c[C])}else O=c;return Ja(i),c=Fd(a,i,l,O,v,m),C=Wd(),a!==null&&!jt?(Jd(a,i,m),Cr(a,i,m)):(qe&&C&&Pd(i),i.flags|=1,Nt(a,i,c,m),i.child)}function fx(a,i,l,c,m){if(a===null){var v=l.type;return typeof v=="function"&&!_d(v)&&v.defaultProps===void 0&&l.compare===null?(i.tag=15,i.type=v,dx(a,i,v,c,m)):(a=Qu(l.type,null,c,i,i.mode,m),a.ref=i.ref,a.return=i,i.child=a)}if(v=a.child,!Sh(a,m)){var O=v.memoizedProps;if(l=l.compare,l=l!==null?l:il,l(O,c)&&a.ref===i.ref)return Cr(a,i,m)}return i.flags|=1,a=wr(v,c),a.ref=i.ref,a.return=i,i.child=a}function dx(a,i,l,c,m){if(a!==null){var v=a.memoizedProps;if(il(v,c)&&a.ref===i.ref)if(jt=!1,i.pendingProps=c=v,Sh(a,m))(a.flags&131072)!==0&&(jt=!0);else return i.lanes=a.lanes,Cr(a,i,m)}return mh(a,i,l,c,m)}function hx(a,i,l){var c=i.pendingProps,m=c.children,v=a!==null?a.memoizedState:null;if(c.mode==="hidden"){if((i.flags&128)!==0){if(c=v!==null?v.baseLanes|l:l,a!==null){for(m=i.child=a.child,v=0;m!==null;)v=v|m.lanes|m.childLanes,m=m.sibling;i.childLanes=v&~c}else i.childLanes=0,i.child=null;return px(a,i,c,l)}if((l&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},a!==null&&ts(i,v!==null?v.cachePool:null),v!==null?db(i,v):Vd(),ex(i);else return i.lanes=i.childLanes=536870912,px(a,i,v!==null?v.baseLanes|l:l,l)}else v!==null?(ts(i,v.cachePool),db(i,v),ha(),i.memoizedState=null):(a!==null&&ts(i,null),Vd(),ha());return Nt(a,i,m,l),i.child}function px(a,i,l,c){var m=Id();return m=m===null?null:{parent:bt._currentValue,pool:m},i.memoizedState={baseLanes:l,cachePool:m},a!==null&&ts(i,null),Vd(),ex(i),a!==null&&cl(a,i,c,!0),null}function ys(a,i){var l=i.ref;if(l===null)a!==null&&a.ref!==null&&(i.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(r(284));(a===null||a.ref!==l)&&(i.flags|=4194816)}}function mh(a,i,l,c,m){return Ja(i),l=Fd(a,i,l,c,void 0,m),c=Wd(),a!==null&&!jt?(Jd(a,i,m),Cr(a,i,m)):(qe&&c&&Pd(i),i.flags|=1,Nt(a,i,l,m),i.child)}function mx(a,i,l,c,m,v){return Ja(i),i.updateQueue=null,l=pb(i,c,l,m),hb(a),c=Wd(),a!==null&&!jt?(Jd(a,i,v),Cr(a,i,v)):(qe&&c&&Pd(i),i.flags|=1,Nt(a,i,l,v),i.child)}function gx(a,i,l,c,m){if(Ja(i),i.stateNode===null){var v=Hi,O=l.contextType;typeof O=="object"&&O!==null&&(v=Kt(O)),v=new l(c,v),i.memoizedState=v.state!==null&&v.state!==void 0?v.state:null,v.updater=hh,i.stateNode=v,v._reactInternals=i,v=i.stateNode,v.props=c,v.state=i.memoizedState,v.refs={},Yd(i),O=l.contextType,v.context=typeof O=="object"&&O!==null?Kt(O):Hi,v.state=i.memoizedState,O=l.getDerivedStateFromProps,typeof O=="function"&&(dh(i,l,O,c),v.state=i.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof v.getSnapshotBeforeUpdate=="function"||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(O=v.state,typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount(),O!==v.state&&hh.enqueueReplaceState(v,v.state,null),vl(i,c,v,m),gl(),v.state=i.memoizedState),typeof v.componentDidMount=="function"&&(i.flags|=4194308),c=!0}else if(a===null){v=i.stateNode;var C=i.memoizedProps,_=ni(l,C);v.props=_;var B=v.context,Z=l.contextType;O=Hi,typeof Z=="object"&&Z!==null&&(O=Kt(Z));var ee=l.getDerivedStateFromProps;Z=typeof ee=="function"||typeof v.getSnapshotBeforeUpdate=="function",C=i.pendingProps!==C,Z||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(C||B!==O)&&nx(i,v,c,O),ua=!1;var q=i.memoizedState;v.state=q,vl(i,c,v,m),gl(),B=i.memoizedState,C||q!==B||ua?(typeof ee=="function"&&(dh(i,l,ee,c),B=i.memoizedState),(_=ua||tx(i,l,_,c,q,B,O))?(Z||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount()),typeof v.componentDidMount=="function"&&(i.flags|=4194308)):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=B),v.props=c,v.state=B,v.context=O,c=_):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{v=i.stateNode,Gd(a,i),O=i.memoizedProps,Z=ni(l,O),v.props=Z,ee=i.pendingProps,q=v.context,B=l.contextType,_=Hi,typeof B=="object"&&B!==null&&(_=Kt(B)),C=l.getDerivedStateFromProps,(B=typeof C=="function"||typeof v.getSnapshotBeforeUpdate=="function")||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(O!==ee||q!==_)&&nx(i,v,c,_),ua=!1,q=i.memoizedState,v.state=q,vl(i,c,v,m),gl();var H=i.memoizedState;O!==ee||q!==H||ua||a!==null&&a.dependencies!==null&&Ju(a.dependencies)?(typeof C=="function"&&(dh(i,l,C,c),H=i.memoizedState),(Z=ua||tx(i,l,Z,c,q,H,_)||a!==null&&a.dependencies!==null&&Ju(a.dependencies))?(B||typeof v.UNSAFE_componentWillUpdate!="function"&&typeof v.componentWillUpdate!="function"||(typeof v.componentWillUpdate=="function"&&v.componentWillUpdate(c,H,_),typeof v.UNSAFE_componentWillUpdate=="function"&&v.UNSAFE_componentWillUpdate(c,H,_)),typeof v.componentDidUpdate=="function"&&(i.flags|=4),typeof v.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof v.componentDidUpdate!="function"||O===a.memoizedProps&&q===a.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||O===a.memoizedProps&&q===a.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=H),v.props=c,v.state=H,v.context=_,c=Z):(typeof v.componentDidUpdate!="function"||O===a.memoizedProps&&q===a.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||O===a.memoizedProps&&q===a.memoizedState||(i.flags|=1024),c=!1)}return v=c,ys(a,i),c=(i.flags&128)!==0,v||c?(v=i.stateNode,l=c&&typeof l.getDerivedStateFromError!="function"?null:v.render(),i.flags|=1,a!==null&&c?(i.child=Ji(i,a.child,null,m),i.child=Ji(i,null,l,m)):Nt(a,i,l,m),i.memoizedState=v.state,a=i.child):a=Cr(a,i,m),a}function vx(a,i,l,c){return ul(),i.flags|=256,Nt(a,i,l,c),i.child}var gh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function vh(a){return{baseLanes:a,cachePool:ab()}}function yh(a,i,l){return a=a!==null?a.childLanes&~l:0,i&&(a|=Rn),a}function yx(a,i,l){var c=i.pendingProps,m=!1,v=(i.flags&128)!==0,O;if((O=v)||(O=a!==null&&a.memoizedState===null?!1:(xt.current&2)!==0),O&&(m=!0,i.flags&=-129),O=(i.flags&32)!==0,i.flags&=-33,a===null){if(qe){if(m?da(i):ha(),qe){var C=ut,_;if(_=C){e:{for(_=C,C=or;_.nodeType!==8;){if(!C){C=null;break e}if(_=Fn(_.nextSibling),_===null){C=null;break e}}C=_}C!==null?(i.memoizedState={dehydrated:C,treeContext:Va!==null?{id:Sr,overflow:Ar}:null,retryLane:536870912,hydrationErrors:null},_=hn(18,null,null,0),_.stateNode=C,_.return=i,i.child=_,Qt=i,ut=null,_=!0):_=!1}_||Fa(i)}if(C=i.memoizedState,C!==null&&(C=C.dehydrated,C!==null))return tp(C)?i.lanes=32:i.lanes=536870912,null;jr(i)}return C=c.children,c=c.fallback,m?(ha(),m=i.mode,C=bs({mode:"hidden",children:C},m),c=Xa(c,m,l,null),C.return=i,c.return=i,C.sibling=c,i.child=C,m=i.child,m.memoizedState=vh(l),m.childLanes=yh(a,O,l),i.memoizedState=gh,c):(da(i),bh(i,C))}if(_=a.memoizedState,_!==null&&(C=_.dehydrated,C!==null)){if(v)i.flags&256?(da(i),i.flags&=-257,i=xh(a,i,l)):i.memoizedState!==null?(ha(),i.child=a.child,i.flags|=128,i=null):(ha(),m=c.fallback,C=i.mode,c=bs({mode:"visible",children:c.children},C),m=Xa(m,C,l,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,Ji(i,a.child,null,l),c=i.child,c.memoizedState=vh(l),c.childLanes=yh(a,O,l),i.memoizedState=gh,i=m);else if(da(i),tp(C)){if(O=C.nextSibling&&C.nextSibling.dataset,O)var B=O.dgst;O=B,c=Error(r(419)),c.stack="",c.digest=O,sl({value:c,source:null,stack:null}),i=xh(a,i,l)}else if(jt||cl(a,i,l,!1),O=(l&a.childLanes)!==0,jt||O){if(O=et,O!==null&&(c=l&-l,c=(c&42)!==0?1:nd(c),c=(c&(O.suspendedLanes|l))!==0?0:c,c!==0&&c!==_.retryLane))throw _.retryLane=c,Ii(a,c),yn(O,a,c),sx;C.data==="$?"||$h(),i=xh(a,i,l)}else C.data==="$?"?(i.flags|=192,i.child=a.child,i=null):(a=_.treeContext,ut=Fn(C.nextSibling),Qt=i,qe=!0,Qa=null,or=!1,a!==null&&(Dn[zn++]=Sr,Dn[zn++]=Ar,Dn[zn++]=Va,Sr=a.id,Ar=a.overflow,Va=i),i=bh(i,c.children),i.flags|=4096);return i}return m?(ha(),m=c.fallback,C=i.mode,_=a.child,B=_.sibling,c=wr(_,{mode:"hidden",children:c.children}),c.subtreeFlags=_.subtreeFlags&65011712,B!==null?m=wr(B,m):(m=Xa(m,C,l,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,C=a.child.memoizedState,C===null?C=vh(l):(_=C.cachePool,_!==null?(B=bt._currentValue,_=_.parent!==B?{parent:B,pool:B}:_):_=ab(),C={baseLanes:C.baseLanes|l,cachePool:_}),m.memoizedState=C,m.childLanes=yh(a,O,l),i.memoizedState=gh,c):(da(i),l=a.child,a=l.sibling,l=wr(l,{mode:"visible",children:c.children}),l.return=i,l.sibling=null,a!==null&&(O=i.deletions,O===null?(i.deletions=[a],i.flags|=16):O.push(a)),i.child=l,i.memoizedState=null,l)}function bh(a,i){return i=bs({mode:"visible",children:i},a.mode),i.return=a,a.child=i}function bs(a,i){return a=hn(22,a,null,i),a.lanes=0,a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},a}function xh(a,i,l){return Ji(i,a.child,null,l),a=bh(i,i.pendingProps.children),a.flags|=2,i.memoizedState=null,a}function bx(a,i,l){a.lanes|=i;var c=a.alternate;c!==null&&(c.lanes|=i),$d(a.return,i,l)}function wh(a,i,l,c,m){var v=a.memoizedState;v===null?a.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:l,tailMode:m}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=c,v.tail=l,v.tailMode=m)}function xx(a,i,l){var c=i.pendingProps,m=c.revealOrder,v=c.tail;if(Nt(a,i,c.children,l),c=xt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(a!==null&&(a.flags&128)!==0)e:for(a=i.child;a!==null;){if(a.tag===13)a.memoizedState!==null&&bx(a,l,i);else if(a.tag===19)bx(a,l,i);else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break e;for(;a.sibling===null;){if(a.return===null||a.return===i)break e;a=a.return}a.sibling.return=a.return,a=a.sibling}c&=1}switch(je(xt,c),m){case"forwards":for(l=i.child,m=null;l!==null;)a=l.alternate,a!==null&&ms(a)===null&&(m=l),l=l.sibling;l=m,l===null?(m=i.child,i.child=null):(m=l.sibling,l.sibling=null),wh(i,!1,m,l,v);break;case"backwards":for(l=null,m=i.child,i.child=null;m!==null;){if(a=m.alternate,a!==null&&ms(a)===null){i.child=m;break}a=m.sibling,m.sibling=l,l=m,m=a}wh(i,!0,l,null,v);break;case"together":wh(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Cr(a,i,l){if(a!==null&&(i.dependencies=a.dependencies),ya|=i.lanes,(l&i.childLanes)===0)if(a!==null){if(cl(a,i,l,!1),(l&i.childLanes)===0)return null}else return null;if(a!==null&&i.child!==a.child)throw Error(r(153));if(i.child!==null){for(a=i.child,l=wr(a,a.pendingProps),i.child=l,l.return=i;a.sibling!==null;)a=a.sibling,l=l.sibling=wr(a,a.pendingProps),l.return=i;l.sibling=null}return i.child}function Sh(a,i){return(a.lanes&i)!==0?!0:(a=a.dependencies,!!(a!==null&&Ju(a)))}function zk(a,i,l){switch(i.tag){case 3:fn(i,i.stateNode.containerInfo),la(i,bt,a.memoizedState.cache),ul();break;case 27:case 5:Te(i);break;case 4:fn(i,i.stateNode.containerInfo);break;case 10:la(i,i.type,i.memoizedProps.value);break;case 13:var c=i.memoizedState;if(c!==null)return c.dehydrated!==null?(da(i),i.flags|=128,null):(l&i.child.childLanes)!==0?yx(a,i,l):(da(i),a=Cr(a,i,l),a!==null?a.sibling:null);da(i);break;case 19:var m=(a.flags&128)!==0;if(c=(l&i.childLanes)!==0,c||(cl(a,i,l,!1),c=(l&i.childLanes)!==0),m){if(c)return xx(a,i,l);i.flags|=128}if(m=i.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),je(xt,xt.current),c)break;return null;case 22:case 23:return i.lanes=0,hx(a,i,l);case 24:la(i,bt,a.memoizedState.cache)}return Cr(a,i,l)}function wx(a,i,l){if(a!==null)if(a.memoizedProps!==i.pendingProps)jt=!0;else{if(!Sh(a,l)&&(i.flags&128)===0)return jt=!1,zk(a,i,l);jt=(a.flags&131072)!==0}else jt=!1,qe&&(i.flags&1048576)!==0&&Fy(i,Wu,i.index);switch(i.lanes=0,i.tag){case 16:e:{a=i.pendingProps;var c=i.elementType,m=c._init;if(c=m(c._payload),i.type=c,typeof c=="function")_d(c)?(a=ni(c,a),i.tag=1,i=gx(null,i,c,a,l)):(i.tag=0,i=mh(null,i,c,a,l));else{if(c!=null){if(m=c.$$typeof,m===P){i.tag=11,i=cx(null,i,c,a,l);break e}else if(m===Y){i.tag=14,i=fx(null,i,c,a,l);break e}}throw i=ge(c)||c,Error(r(306,i,""))}}return i;case 0:return mh(a,i,i.type,i.pendingProps,l);case 1:return c=i.type,m=ni(c,i.pendingProps),gx(a,i,c,m,l);case 3:e:{if(fn(i,i.stateNode.containerInfo),a===null)throw Error(r(387));c=i.pendingProps;var v=i.memoizedState;m=v.element,Gd(a,i),vl(i,c,null,l);var O=i.memoizedState;if(c=O.cache,la(i,bt,c),c!==v.cache&&Ud(i,[bt],l,!0),gl(),c=O.element,v.isDehydrated)if(v={element:c,isDehydrated:!1,cache:O.cache},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){i=vx(a,i,c,l);break e}else if(c!==m){m=kn(Error(r(424)),i),sl(m),i=vx(a,i,c,l);break e}else{switch(a=i.stateNode.containerInfo,a.nodeType){case 9:a=a.body;break;default:a=a.nodeName==="HTML"?a.ownerDocument.body:a}for(ut=Fn(a.firstChild),Qt=i,qe=!0,Qa=null,or=!0,l=Jb(i,null,c,l),i.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling}else{if(ul(),c===m){i=Cr(a,i,l);break e}Nt(a,i,c,l)}i=i.child}return i;case 26:return ys(a,i),a===null?(l=O1(i.type,null,i.pendingProps,null))?i.memoizedState=l:qe||(l=i.type,a=i.pendingProps,c=zs(Yt.current).createElement(l),c[Gt]=i,c[nn]=a,$t(c,l,a),Tt(c),i.stateNode=c):i.memoizedState=O1(i.type,a.memoizedProps,i.pendingProps,a.memoizedState),null;case 27:return Te(i),a===null&&qe&&(c=i.stateNode=S1(i.type,i.pendingProps,Yt.current),Qt=i,or=!0,m=ut,Sa(i.type)?(np=m,ut=Fn(c.firstChild)):ut=m),Nt(a,i,i.pendingProps.children,l),ys(a,i),a===null&&(i.flags|=4194304),i.child;case 5:return a===null&&qe&&((m=c=ut)&&(c=l6(c,i.type,i.pendingProps,or),c!==null?(i.stateNode=c,Qt=i,ut=Fn(c.firstChild),or=!1,m=!0):m=!1),m||Fa(i)),Te(i),m=i.type,v=i.pendingProps,O=a!==null?a.memoizedProps:null,c=v.children,Wh(m,v)?c=null:O!==null&&Wh(m,O)&&(i.flags|=32),i.memoizedState!==null&&(m=Fd(a,i,Ok,null,null,l),Ul._currentValue=m),ys(a,i),Nt(a,i,c,l),i.child;case 6:return a===null&&qe&&((a=l=ut)&&(l=u6(l,i.pendingProps,or),l!==null?(i.stateNode=l,Qt=i,ut=null,a=!0):a=!1),a||Fa(i)),null;case 13:return yx(a,i,l);case 4:return fn(i,i.stateNode.containerInfo),c=i.pendingProps,a===null?i.child=Ji(i,null,c,l):Nt(a,i,c,l),i.child;case 11:return cx(a,i,i.type,i.pendingProps,l);case 7:return Nt(a,i,i.pendingProps,l),i.child;case 8:return Nt(a,i,i.pendingProps.children,l),i.child;case 12:return Nt(a,i,i.pendingProps.children,l),i.child;case 10:return c=i.pendingProps,la(i,i.type,c.value),Nt(a,i,c.children,l),i.child;case 9:return m=i.type._context,c=i.pendingProps.children,Ja(i),m=Kt(m),c=c(m),i.flags|=1,Nt(a,i,c,l),i.child;case 14:return fx(a,i,i.type,i.pendingProps,l);case 15:return dx(a,i,i.type,i.pendingProps,l);case 19:return xx(a,i,l);case 31:return c=i.pendingProps,l=i.mode,c={mode:c.mode,children:c.children},a===null?(l=bs(c,l),l.ref=i.ref,i.child=l,l.return=i,i=l):(l=wr(a.child,c),l.ref=i.ref,i.child=l,l.return=i,i=l),i;case 22:return hx(a,i,l);case 24:return Ja(i),c=Kt(bt),a===null?(m=Id(),m===null&&(m=et,v=Bd(),m.pooledCache=v,v.refCount++,v!==null&&(m.pooledCacheLanes|=l),m=v),i.memoizedState={parent:c,cache:m},Yd(i),la(i,bt,m)):((a.lanes&l)!==0&&(Gd(a,i),vl(i,null,null,l),gl()),m=a.memoizedState,v=i.memoizedState,m.parent!==c?(m={parent:c,cache:c},i.memoizedState=m,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=m),la(i,bt,c)):(c=v.cache,la(i,bt,c),c!==m.cache&&Ud(i,[bt],l,!0))),Nt(a,i,i.pendingProps.children,l),i.child;case 29:throw i.pendingProps}throw Error(r(156,i.tag))}function Mr(a){a.flags|=4}function Sx(a,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)a.flags&=-16777217;else if(a.flags|=16777216,!k1(i)){if(i=Pn.current,i!==null&&((Re&4194048)===Re?lr!==null:(Re&62914560)!==Re&&(Re&536870912)===0||i!==lr))throw pl=Hd,ib;a.flags|=8192}}function xs(a,i){i!==null&&(a.flags|=4),a.flags&16384&&(i=a.tag!==22?ey():536870912,a.lanes|=i,ro|=i)}function El(a,i){if(!qe)switch(a.tailMode){case"hidden":i=a.tail;for(var l=null;i!==null;)i.alternate!==null&&(l=i),i=i.sibling;l===null?a.tail=null:l.sibling=null;break;case"collapsed":l=a.tail;for(var c=null;l!==null;)l.alternate!==null&&(c=l),l=l.sibling;c===null?i||a.tail===null?a.tail=null:a.tail.sibling=null:c.sibling=null}}function lt(a){var i=a.alternate!==null&&a.alternate.child===a.child,l=0,c=0;if(i)for(var m=a.child;m!==null;)l|=m.lanes|m.childLanes,c|=m.subtreeFlags&65011712,c|=m.flags&65011712,m.return=a,m=m.sibling;else for(m=a.child;m!==null;)l|=m.lanes|m.childLanes,c|=m.subtreeFlags,c|=m.flags,m.return=a,m=m.sibling;return a.subtreeFlags|=c,a.childLanes=l,i}function Pk(a,i,l){var c=i.pendingProps;switch(Rd(i),i.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return lt(i),null;case 1:return lt(i),null;case 3:return l=i.stateNode,c=null,a!==null&&(c=a.memoizedState.cache),i.memoizedState.cache!==c&&(i.flags|=2048),Or(bt),J(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(a===null||a.child===null)&&(ll(i)?Mr(i):a===null||a.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,eb())),lt(i),null;case 26:return l=i.memoizedState,a===null?(Mr(i),l!==null?(lt(i),Sx(i,l)):(lt(i),i.flags&=-16777217)):l?l!==a.memoizedState?(Mr(i),lt(i),Sx(i,l)):(lt(i),i.flags&=-16777217):(a.memoizedProps!==c&&Mr(i),lt(i),i.flags&=-16777217),null;case 27:I(i),l=Yt.current;var m=i.type;if(a!==null&&i.stateNode!=null)a.memoizedProps!==c&&Mr(i);else{if(!c){if(i.stateNode===null)throw Error(r(166));return lt(i),null}a=Ie.current,ll(i)?Wy(i):(a=S1(m,c,l),i.stateNode=a,Mr(i))}return lt(i),null;case 5:if(I(i),l=i.type,a!==null&&i.stateNode!=null)a.memoizedProps!==c&&Mr(i);else{if(!c){if(i.stateNode===null)throw Error(r(166));return lt(i),null}if(a=Ie.current,ll(i))Wy(i);else{switch(m=zs(Yt.current),a){case 1:a=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:a=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":a=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":a=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":a=m.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof c.is=="string"?m.createElement("select",{is:c.is}):m.createElement("select"),c.multiple?a.multiple=!0:c.size&&(a.size=c.size);break;default:a=typeof c.is=="string"?m.createElement(l,{is:c.is}):m.createElement(l)}}a[Gt]=i,a[nn]=c;e:for(m=i.child;m!==null;){if(m.tag===5||m.tag===6)a.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===i)break e;for(;m.sibling===null;){if(m.return===null||m.return===i)break e;m=m.return}m.sibling.return=m.return,m=m.sibling}i.stateNode=a;e:switch($t(a,l,c),l){case"button":case"input":case"select":case"textarea":a=!!c.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Mr(i)}}return lt(i),i.flags&=-16777217,null;case 6:if(a&&i.stateNode!=null)a.memoizedProps!==c&&Mr(i);else{if(typeof c!="string"&&i.stateNode===null)throw Error(r(166));if(a=Yt.current,ll(i)){if(a=i.stateNode,l=i.memoizedProps,c=null,m=Qt,m!==null)switch(m.tag){case 27:case 5:c=m.memoizedProps}a[Gt]=i,a=!!(a.nodeValue===l||c!==null&&c.suppressHydrationWarning===!0||m1(a.nodeValue,l)),a||Fa(i)}else a=zs(a).createTextNode(c),a[Gt]=i,i.stateNode=a}return lt(i),null;case 13:if(c=i.memoizedState,a===null||a.memoizedState!==null&&a.memoizedState.dehydrated!==null){if(m=ll(i),c!==null&&c.dehydrated!==null){if(a===null){if(!m)throw Error(r(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(r(317));m[Gt]=i}else ul(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;lt(i),m=!1}else m=eb(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=m),m=!0;if(!m)return i.flags&256?(jr(i),i):(jr(i),null)}if(jr(i),(i.flags&128)!==0)return i.lanes=l,i;if(l=c!==null,a=a!==null&&a.memoizedState!==null,l){c=i.child,m=null,c.alternate!==null&&c.alternate.memoizedState!==null&&c.alternate.memoizedState.cachePool!==null&&(m=c.alternate.memoizedState.cachePool.pool);var v=null;c.memoizedState!==null&&c.memoizedState.cachePool!==null&&(v=c.memoizedState.cachePool.pool),v!==m&&(c.flags|=2048)}return l!==a&&l&&(i.child.flags|=8192),xs(i,i.updateQueue),lt(i),null;case 4:return J(),a===null&&Xh(i.stateNode.containerInfo),lt(i),null;case 10:return Or(i.type),lt(i),null;case 19:if(Oe(xt),m=i.memoizedState,m===null)return lt(i),null;if(c=(i.flags&128)!==0,v=m.rendering,v===null)if(c)El(m,!1);else{if(st!==0||a!==null&&(a.flags&128)!==0)for(a=i.child;a!==null;){if(v=ms(a),v!==null){for(i.flags|=128,El(m,!1),a=v.updateQueue,i.updateQueue=a,xs(i,a),i.subtreeFlags=0,a=l,l=i.child;l!==null;)Qy(l,a),l=l.sibling;return je(xt,xt.current&1|2),i.child}a=a.sibling}m.tail!==null&&re()>As&&(i.flags|=128,c=!0,El(m,!1),i.lanes=4194304)}else{if(!c)if(a=ms(v),a!==null){if(i.flags|=128,c=!0,a=a.updateQueue,i.updateQueue=a,xs(i,a),El(m,!0),m.tail===null&&m.tailMode==="hidden"&&!v.alternate&&!qe)return lt(i),null}else 2*re()-m.renderingStartTime>As&&l!==536870912&&(i.flags|=128,c=!0,El(m,!1),i.lanes=4194304);m.isBackwards?(v.sibling=i.child,i.child=v):(a=m.last,a!==null?a.sibling=v:i.child=v,m.last=v)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=re(),i.sibling=null,a=xt.current,je(xt,c?a&1|2:a&1),i):(lt(i),null);case 22:case 23:return jr(i),Zd(),c=i.memoizedState!==null,a!==null?a.memoizedState!==null!==c&&(i.flags|=8192):c&&(i.flags|=8192),c?(l&536870912)!==0&&(i.flags&128)===0&&(lt(i),i.subtreeFlags&6&&(i.flags|=8192)):lt(i),l=i.updateQueue,l!==null&&xs(i,l.retryQueue),l=null,a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),c=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(c=i.memoizedState.cachePool.pool),c!==l&&(i.flags|=2048),a!==null&&Oe(ei),null;case 24:return l=null,a!==null&&(l=a.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),Or(bt),lt(i),null;case 25:return null;case 30:return null}throw Error(r(156,i.tag))}function Rk(a,i){switch(Rd(i),i.tag){case 1:return a=i.flags,a&65536?(i.flags=a&-65537|128,i):null;case 3:return Or(bt),J(),a=i.flags,(a&65536)!==0&&(a&128)===0?(i.flags=a&-65537|128,i):null;case 26:case 27:case 5:return I(i),null;case 13:if(jr(i),a=i.memoizedState,a!==null&&a.dehydrated!==null){if(i.alternate===null)throw Error(r(340));ul()}return a=i.flags,a&65536?(i.flags=a&-65537|128,i):null;case 19:return Oe(xt),null;case 4:return J(),null;case 10:return Or(i.type),null;case 22:case 23:return jr(i),Zd(),a!==null&&Oe(ei),a=i.flags,a&65536?(i.flags=a&-65537|128,i):null;case 24:return Or(bt),null;case 25:return null;default:return null}}function Ax(a,i){switch(Rd(i),i.tag){case 3:Or(bt),J();break;case 26:case 27:case 5:I(i);break;case 4:J();break;case 13:jr(i);break;case 19:Oe(xt);break;case 10:Or(i.type);break;case 22:case 23:jr(i),Zd(),a!==null&&Oe(ei);break;case 24:Or(bt)}}function Ol(a,i){try{var l=i.updateQueue,c=l!==null?l.lastEffect:null;if(c!==null){var m=c.next;l=m;do{if((l.tag&a)===a){c=void 0;var v=l.create,O=l.inst;c=v(),O.destroy=c}l=l.next}while(l!==m)}}catch(C){Fe(i,i.return,C)}}function pa(a,i,l){try{var c=i.updateQueue,m=c!==null?c.lastEffect:null;if(m!==null){var v=m.next;c=v;do{if((c.tag&a)===a){var O=c.inst,C=O.destroy;if(C!==void 0){O.destroy=void 0,m=i;var _=l,B=C;try{B()}catch(Z){Fe(m,_,Z)}}}c=c.next}while(c!==v)}}catch(Z){Fe(i,i.return,Z)}}function Ex(a){var i=a.updateQueue;if(i!==null){var l=a.stateNode;try{fb(i,l)}catch(c){Fe(a,a.return,c)}}}function Ox(a,i,l){l.props=ni(a.type,a.memoizedProps),l.state=a.memoizedState;try{l.componentWillUnmount()}catch(c){Fe(a,i,c)}}function Tl(a,i){try{var l=a.ref;if(l!==null){switch(a.tag){case 26:case 27:case 5:var c=a.stateNode;break;case 30:c=a.stateNode;break;default:c=a.stateNode}typeof l=="function"?a.refCleanup=l(c):l.current=c}}catch(m){Fe(a,i,m)}}function ur(a,i){var l=a.ref,c=a.refCleanup;if(l!==null)if(typeof c=="function")try{c()}catch(m){Fe(a,i,m)}finally{a.refCleanup=null,a=a.alternate,a!=null&&(a.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(m){Fe(a,i,m)}else l.current=null}function Tx(a){var i=a.type,l=a.memoizedProps,c=a.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":l.autoFocus&&c.focus();break e;case"img":l.src?c.src=l.src:l.srcSet&&(c.srcset=l.srcSet)}}catch(m){Fe(a,a.return,m)}}function Ah(a,i,l){try{var c=a.stateNode;n6(c,a.type,l,i),c[nn]=i}catch(m){Fe(a,a.return,m)}}function jx(a){return a.tag===5||a.tag===3||a.tag===26||a.tag===27&&Sa(a.type)||a.tag===4}function Eh(a){e:for(;;){for(;a.sibling===null;){if(a.return===null||jx(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;a.tag!==5&&a.tag!==6&&a.tag!==18;){if(a.tag===27&&Sa(a.type)||a.flags&2||a.child===null||a.tag===4)continue e;a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}function Oh(a,i,l){var c=a.tag;if(c===5||c===6)a=a.stateNode,i?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(a,i):(i=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,i.appendChild(a),l=l._reactRootContainer,l!=null||i.onclick!==null||(i.onclick=Ds));else if(c!==4&&(c===27&&Sa(a.type)&&(l=a.stateNode,i=null),a=a.child,a!==null))for(Oh(a,i,l),a=a.sibling;a!==null;)Oh(a,i,l),a=a.sibling}function ws(a,i,l){var c=a.tag;if(c===5||c===6)a=a.stateNode,i?l.insertBefore(a,i):l.appendChild(a);else if(c!==4&&(c===27&&Sa(a.type)&&(l=a.stateNode),a=a.child,a!==null))for(ws(a,i,l),a=a.sibling;a!==null;)ws(a,i,l),a=a.sibling}function Cx(a){var i=a.stateNode,l=a.memoizedProps;try{for(var c=a.type,m=i.attributes;m.length;)i.removeAttributeNode(m[0]);$t(i,c,l),i[Gt]=a,i[nn]=l}catch(v){Fe(a,a.return,v)}}var kr=!1,ht=!1,Th=!1,Mx=typeof WeakSet=="function"?WeakSet:Set,Ct=null;function Nk(a,i){if(a=a.containerInfo,Qh=Us,a=By(a),Ed(a)){if("selectionStart"in a)var l={start:a.selectionStart,end:a.selectionEnd};else e:{l=(l=a.ownerDocument)&&l.defaultView||window;var c=l.getSelection&&l.getSelection();if(c&&c.rangeCount!==0){l=c.anchorNode;var m=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{l.nodeType,v.nodeType}catch{l=null;break e}var O=0,C=-1,_=-1,B=0,Z=0,ee=a,q=null;t:for(;;){for(var H;ee!==l||m!==0&&ee.nodeType!==3||(C=O+m),ee!==v||c!==0&&ee.nodeType!==3||(_=O+c),ee.nodeType===3&&(O+=ee.nodeValue.length),(H=ee.firstChild)!==null;)q=ee,ee=H;for(;;){if(ee===a)break t;if(q===l&&++B===m&&(C=O),q===v&&++Z===c&&(_=O),(H=ee.nextSibling)!==null)break;ee=q,q=ee.parentNode}ee=H}l=C===-1||_===-1?null:{start:C,end:_}}else l=null}l=l||{start:0,end:0}}else l=null;for(Fh={focusedElem:a,selectionRange:l},Us=!1,Ct=i;Ct!==null;)if(i=Ct,a=i.child,(i.subtreeFlags&1024)!==0&&a!==null)a.return=i,Ct=a;else for(;Ct!==null;){switch(i=Ct,v=i.alternate,a=i.flags,i.tag){case 0:break;case 11:case 15:break;case 1:if((a&1024)!==0&&v!==null){a=void 0,l=i,m=v.memoizedProps,v=v.memoizedState,c=l.stateNode;try{var Ae=ni(l.type,m,l.elementType===l.type);a=c.getSnapshotBeforeUpdate(Ae,v),c.__reactInternalSnapshotBeforeUpdate=a}catch(be){Fe(l,l.return,be)}}break;case 3:if((a&1024)!==0){if(a=i.stateNode.containerInfo,l=a.nodeType,l===9)ep(a);else if(l===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":ep(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((a&1024)!==0)throw Error(r(163))}if(a=i.sibling,a!==null){a.return=i.return,Ct=a;break}Ct=i.return}}function kx(a,i,l){var c=l.flags;switch(l.tag){case 0:case 11:case 15:ma(a,l),c&4&&Ol(5,l);break;case 1:if(ma(a,l),c&4)if(a=l.stateNode,i===null)try{a.componentDidMount()}catch(O){Fe(l,l.return,O)}else{var m=ni(l.type,i.memoizedProps);i=i.memoizedState;try{a.componentDidUpdate(m,i,a.__reactInternalSnapshotBeforeUpdate)}catch(O){Fe(l,l.return,O)}}c&64&&Ex(l),c&512&&Tl(l,l.return);break;case 3:if(ma(a,l),c&64&&(a=l.updateQueue,a!==null)){if(i=null,l.child!==null)switch(l.child.tag){case 27:case 5:i=l.child.stateNode;break;case 1:i=l.child.stateNode}try{fb(a,i)}catch(O){Fe(l,l.return,O)}}break;case 27:i===null&&c&4&&Cx(l);case 26:case 5:ma(a,l),i===null&&c&4&&Tx(l),c&512&&Tl(l,l.return);break;case 12:ma(a,l);break;case 13:ma(a,l),c&4&&zx(a,l),c&64&&(a=l.memoizedState,a!==null&&(a=a.dehydrated,a!==null&&(l=Gk.bind(null,l),s6(a,l))));break;case 22:if(c=l.memoizedState!==null||kr,!c){i=i!==null&&i.memoizedState!==null||ht,m=kr;var v=ht;kr=c,(ht=i)&&!v?ga(a,l,(l.subtreeFlags&8772)!==0):ma(a,l),kr=m,ht=v}break;case 30:break;default:ma(a,l)}}function _x(a){var i=a.alternate;i!==null&&(a.alternate=null,_x(i)),a.child=null,a.deletions=null,a.sibling=null,a.tag===5&&(i=a.stateNode,i!==null&&id(i)),a.stateNode=null,a.return=null,a.dependencies=null,a.memoizedProps=null,a.memoizedState=null,a.pendingProps=null,a.stateNode=null,a.updateQueue=null}var at=null,on=!1;function _r(a,i,l){for(l=l.child;l!==null;)Dx(a,i,l),l=l.sibling}function Dx(a,i,l){if(Pe&&typeof Pe.onCommitFiberUnmount=="function")try{Pe.onCommitFiberUnmount(Ye,l)}catch{}switch(l.tag){case 26:ht||ur(l,i),_r(a,i,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:ht||ur(l,i);var c=at,m=on;Sa(l.type)&&(at=l.stateNode,on=!1),_r(a,i,l),Rl(l.stateNode),at=c,on=m;break;case 5:ht||ur(l,i);case 6:if(c=at,m=on,at=null,_r(a,i,l),at=c,on=m,at!==null)if(on)try{(at.nodeType===9?at.body:at.nodeName==="HTML"?at.ownerDocument.body:at).removeChild(l.stateNode)}catch(v){Fe(l,i,v)}else try{at.removeChild(l.stateNode)}catch(v){Fe(l,i,v)}break;case 18:at!==null&&(on?(a=at,x1(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,l.stateNode),Hl(a)):x1(at,l.stateNode));break;case 4:c=at,m=on,at=l.stateNode.containerInfo,on=!0,_r(a,i,l),at=c,on=m;break;case 0:case 11:case 14:case 15:ht||pa(2,l,i),ht||pa(4,l,i),_r(a,i,l);break;case 1:ht||(ur(l,i),c=l.stateNode,typeof c.componentWillUnmount=="function"&&Ox(l,i,c)),_r(a,i,l);break;case 21:_r(a,i,l);break;case 22:ht=(c=ht)||l.memoizedState!==null,_r(a,i,l),ht=c;break;default:_r(a,i,l)}}function zx(a,i){if(i.memoizedState===null&&(a=i.alternate,a!==null&&(a=a.memoizedState,a!==null&&(a=a.dehydrated,a!==null))))try{Hl(a)}catch(l){Fe(i,i.return,l)}}function Lk(a){switch(a.tag){case 13:case 19:var i=a.stateNode;return i===null&&(i=a.stateNode=new Mx),i;case 22:return a=a.stateNode,i=a._retryCache,i===null&&(i=a._retryCache=new Mx),i;default:throw Error(r(435,a.tag))}}function jh(a,i){var l=Lk(a);i.forEach(function(c){var m=Kk.bind(null,a,c);l.has(c)||(l.add(c),c.then(m,m))})}function pn(a,i){var l=i.deletions;if(l!==null)for(var c=0;c<l.length;c++){var m=l[c],v=a,O=i,C=O;e:for(;C!==null;){switch(C.tag){case 27:if(Sa(C.type)){at=C.stateNode,on=!1;break e}break;case 5:at=C.stateNode,on=!1;break e;case 3:case 4:at=C.stateNode.containerInfo,on=!0;break e}C=C.return}if(at===null)throw Error(r(160));Dx(v,O,m),at=null,on=!1,v=m.alternate,v!==null&&(v.return=null),m.return=null}if(i.subtreeFlags&13878)for(i=i.child;i!==null;)Px(i,a),i=i.sibling}var Qn=null;function Px(a,i){var l=a.alternate,c=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:pn(i,a),mn(a),c&4&&(pa(3,a,a.return),Ol(3,a),pa(5,a,a.return));break;case 1:pn(i,a),mn(a),c&512&&(ht||l===null||ur(l,l.return)),c&64&&kr&&(a=a.updateQueue,a!==null&&(c=a.callbacks,c!==null&&(l=a.shared.hiddenCallbacks,a.shared.hiddenCallbacks=l===null?c:l.concat(c))));break;case 26:var m=Qn;if(pn(i,a),mn(a),c&512&&(ht||l===null||ur(l,l.return)),c&4){var v=l!==null?l.memoizedState:null;if(c=a.memoizedState,l===null)if(c===null)if(a.stateNode===null){e:{c=a.type,l=a.memoizedProps,m=m.ownerDocument||m;t:switch(c){case"title":v=m.getElementsByTagName("title")[0],(!v||v[Qo]||v[Gt]||v.namespaceURI==="http://www.w3.org/2000/svg"||v.hasAttribute("itemprop"))&&(v=m.createElement(c),m.head.insertBefore(v,m.querySelector("head > title"))),$t(v,c,l),v[Gt]=a,Tt(v),c=v;break e;case"link":var O=C1("link","href",m).get(c+(l.href||""));if(O){for(var C=0;C<O.length;C++)if(v=O[C],v.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&v.getAttribute("rel")===(l.rel==null?null:l.rel)&&v.getAttribute("title")===(l.title==null?null:l.title)&&v.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){O.splice(C,1);break t}}v=m.createElement(c),$t(v,c,l),m.head.appendChild(v);break;case"meta":if(O=C1("meta","content",m).get(c+(l.content||""))){for(C=0;C<O.length;C++)if(v=O[C],v.getAttribute("content")===(l.content==null?null:""+l.content)&&v.getAttribute("name")===(l.name==null?null:l.name)&&v.getAttribute("property")===(l.property==null?null:l.property)&&v.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&v.getAttribute("charset")===(l.charSet==null?null:l.charSet)){O.splice(C,1);break t}}v=m.createElement(c),$t(v,c,l),m.head.appendChild(v);break;default:throw Error(r(468,c))}v[Gt]=a,Tt(v),c=v}a.stateNode=c}else M1(m,a.type,a.stateNode);else a.stateNode=j1(m,c,a.memoizedProps);else v!==c?(v===null?l.stateNode!==null&&(l=l.stateNode,l.parentNode.removeChild(l)):v.count--,c===null?M1(m,a.type,a.stateNode):j1(m,c,a.memoizedProps)):c===null&&a.stateNode!==null&&Ah(a,a.memoizedProps,l.memoizedProps)}break;case 27:pn(i,a),mn(a),c&512&&(ht||l===null||ur(l,l.return)),l!==null&&c&4&&Ah(a,a.memoizedProps,l.memoizedProps);break;case 5:if(pn(i,a),mn(a),c&512&&(ht||l===null||ur(l,l.return)),a.flags&32){m=a.stateNode;try{Ri(m,"")}catch(H){Fe(a,a.return,H)}}c&4&&a.stateNode!=null&&(m=a.memoizedProps,Ah(a,m,l!==null?l.memoizedProps:m)),c&1024&&(Th=!0);break;case 6:if(pn(i,a),mn(a),c&4){if(a.stateNode===null)throw Error(r(162));c=a.memoizedProps,l=a.stateNode;try{l.nodeValue=c}catch(H){Fe(a,a.return,H)}}break;case 3:if(Ns=null,m=Qn,Qn=Ps(i.containerInfo),pn(i,a),Qn=m,mn(a),c&4&&l!==null&&l.memoizedState.isDehydrated)try{Hl(i.containerInfo)}catch(H){Fe(a,a.return,H)}Th&&(Th=!1,Rx(a));break;case 4:c=Qn,Qn=Ps(a.stateNode.containerInfo),pn(i,a),mn(a),Qn=c;break;case 12:pn(i,a),mn(a);break;case 13:pn(i,a),mn(a),a.child.flags&8192&&a.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(zh=re()),c&4&&(c=a.updateQueue,c!==null&&(a.updateQueue=null,jh(a,c)));break;case 22:m=a.memoizedState!==null;var _=l!==null&&l.memoizedState!==null,B=kr,Z=ht;if(kr=B||m,ht=Z||_,pn(i,a),ht=Z,kr=B,mn(a),c&8192)e:for(i=a.stateNode,i._visibility=m?i._visibility&-2:i._visibility|1,m&&(l===null||_||kr||ht||ri(a)),l=null,i=a;;){if(i.tag===5||i.tag===26){if(l===null){_=l=i;try{if(v=_.stateNode,m)O=v.style,typeof O.setProperty=="function"?O.setProperty("display","none","important"):O.display="none";else{C=_.stateNode;var ee=_.memoizedProps.style,q=ee!=null&&ee.hasOwnProperty("display")?ee.display:null;C.style.display=q==null||typeof q=="boolean"?"":(""+q).trim()}}catch(H){Fe(_,_.return,H)}}}else if(i.tag===6){if(l===null){_=i;try{_.stateNode.nodeValue=m?"":_.memoizedProps}catch(H){Fe(_,_.return,H)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===a)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===a)break e;for(;i.sibling===null;){if(i.return===null||i.return===a)break e;l===i&&(l=null),i=i.return}l===i&&(l=null),i.sibling.return=i.return,i=i.sibling}c&4&&(c=a.updateQueue,c!==null&&(l=c.retryQueue,l!==null&&(c.retryQueue=null,jh(a,l))));break;case 19:pn(i,a),mn(a),c&4&&(c=a.updateQueue,c!==null&&(a.updateQueue=null,jh(a,c)));break;case 30:break;case 21:break;default:pn(i,a),mn(a)}}function mn(a){var i=a.flags;if(i&2){try{for(var l,c=a.return;c!==null;){if(jx(c)){l=c;break}c=c.return}if(l==null)throw Error(r(160));switch(l.tag){case 27:var m=l.stateNode,v=Eh(a);ws(a,v,m);break;case 5:var O=l.stateNode;l.flags&32&&(Ri(O,""),l.flags&=-33);var C=Eh(a);ws(a,C,O);break;case 3:case 4:var _=l.stateNode.containerInfo,B=Eh(a);Oh(a,B,_);break;default:throw Error(r(161))}}catch(Z){Fe(a,a.return,Z)}a.flags&=-3}i&4096&&(a.flags&=-4097)}function Rx(a){if(a.subtreeFlags&1024)for(a=a.child;a!==null;){var i=a;Rx(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),a=a.sibling}}function ma(a,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)kx(a,i.alternate,i),i=i.sibling}function ri(a){for(a=a.child;a!==null;){var i=a;switch(i.tag){case 0:case 11:case 14:case 15:pa(4,i,i.return),ri(i);break;case 1:ur(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&Ox(i,i.return,l),ri(i);break;case 27:Rl(i.stateNode);case 26:case 5:ur(i,i.return),ri(i);break;case 22:i.memoizedState===null&&ri(i);break;case 30:ri(i);break;default:ri(i)}a=a.sibling}}function ga(a,i,l){for(l=l&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var c=i.alternate,m=a,v=i,O=v.flags;switch(v.tag){case 0:case 11:case 15:ga(m,v,l),Ol(4,v);break;case 1:if(ga(m,v,l),c=v,m=c.stateNode,typeof m.componentDidMount=="function")try{m.componentDidMount()}catch(B){Fe(c,c.return,B)}if(c=v,m=c.updateQueue,m!==null){var C=c.stateNode;try{var _=m.shared.hiddenCallbacks;if(_!==null)for(m.shared.hiddenCallbacks=null,m=0;m<_.length;m++)cb(_[m],C)}catch(B){Fe(c,c.return,B)}}l&&O&64&&Ex(v),Tl(v,v.return);break;case 27:Cx(v);case 26:case 5:ga(m,v,l),l&&c===null&&O&4&&Tx(v),Tl(v,v.return);break;case 12:ga(m,v,l);break;case 13:ga(m,v,l),l&&O&4&&zx(m,v);break;case 22:v.memoizedState===null&&ga(m,v,l),Tl(v,v.return);break;case 30:break;default:ga(m,v,l)}i=i.sibling}}function Ch(a,i){var l=null;a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==l&&(a!=null&&a.refCount++,l!=null&&fl(l))}function Mh(a,i){a=null,i.alternate!==null&&(a=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==a&&(i.refCount++,a!=null&&fl(a))}function sr(a,i,l,c){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)Nx(a,i,l,c),i=i.sibling}function Nx(a,i,l,c){var m=i.flags;switch(i.tag){case 0:case 11:case 15:sr(a,i,l,c),m&2048&&Ol(9,i);break;case 1:sr(a,i,l,c);break;case 3:sr(a,i,l,c),m&2048&&(a=null,i.alternate!==null&&(a=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==a&&(i.refCount++,a!=null&&fl(a)));break;case 12:if(m&2048){sr(a,i,l,c),a=i.stateNode;try{var v=i.memoizedProps,O=v.id,C=v.onPostCommit;typeof C=="function"&&C(O,i.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(_){Fe(i,i.return,_)}}else sr(a,i,l,c);break;case 13:sr(a,i,l,c);break;case 23:break;case 22:v=i.stateNode,O=i.alternate,i.memoizedState!==null?v._visibility&2?sr(a,i,l,c):jl(a,i):v._visibility&2?sr(a,i,l,c):(v._visibility|=2,eo(a,i,l,c,(i.subtreeFlags&10256)!==0)),m&2048&&Ch(O,i);break;case 24:sr(a,i,l,c),m&2048&&Mh(i.alternate,i);break;default:sr(a,i,l,c)}}function eo(a,i,l,c,m){for(m=m&&(i.subtreeFlags&10256)!==0,i=i.child;i!==null;){var v=a,O=i,C=l,_=c,B=O.flags;switch(O.tag){case 0:case 11:case 15:eo(v,O,C,_,m),Ol(8,O);break;case 23:break;case 22:var Z=O.stateNode;O.memoizedState!==null?Z._visibility&2?eo(v,O,C,_,m):jl(v,O):(Z._visibility|=2,eo(v,O,C,_,m)),m&&B&2048&&Ch(O.alternate,O);break;case 24:eo(v,O,C,_,m),m&&B&2048&&Mh(O.alternate,O);break;default:eo(v,O,C,_,m)}i=i.sibling}}function jl(a,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var l=a,c=i,m=c.flags;switch(c.tag){case 22:jl(l,c),m&2048&&Ch(c.alternate,c);break;case 24:jl(l,c),m&2048&&Mh(c.alternate,c);break;default:jl(l,c)}i=i.sibling}}var Cl=8192;function to(a){if(a.subtreeFlags&Cl)for(a=a.child;a!==null;)Lx(a),a=a.sibling}function Lx(a){switch(a.tag){case 26:to(a),a.flags&Cl&&a.memoizedState!==null&&S6(Qn,a.memoizedState,a.memoizedProps);break;case 5:to(a);break;case 3:case 4:var i=Qn;Qn=Ps(a.stateNode.containerInfo),to(a),Qn=i;break;case 22:a.memoizedState===null&&(i=a.alternate,i!==null&&i.memoizedState!==null?(i=Cl,Cl=16777216,to(a),Cl=i):to(a));break;default:to(a)}}function $x(a){var i=a.alternate;if(i!==null&&(a=i.child,a!==null)){i.child=null;do i=a.sibling,a.sibling=null,a=i;while(a!==null)}}function Ml(a){var i=a.deletions;if((a.flags&16)!==0){if(i!==null)for(var l=0;l<i.length;l++){var c=i[l];Ct=c,Bx(c,a)}$x(a)}if(a.subtreeFlags&10256)for(a=a.child;a!==null;)Ux(a),a=a.sibling}function Ux(a){switch(a.tag){case 0:case 11:case 15:Ml(a),a.flags&2048&&pa(9,a,a.return);break;case 3:Ml(a);break;case 12:Ml(a);break;case 22:var i=a.stateNode;a.memoizedState!==null&&i._visibility&2&&(a.return===null||a.return.tag!==13)?(i._visibility&=-3,Ss(a)):Ml(a);break;default:Ml(a)}}function Ss(a){var i=a.deletions;if((a.flags&16)!==0){if(i!==null)for(var l=0;l<i.length;l++){var c=i[l];Ct=c,Bx(c,a)}$x(a)}for(a=a.child;a!==null;){switch(i=a,i.tag){case 0:case 11:case 15:pa(8,i,i.return),Ss(i);break;case 22:l=i.stateNode,l._visibility&2&&(l._visibility&=-3,Ss(i));break;default:Ss(i)}a=a.sibling}}function Bx(a,i){for(;Ct!==null;){var l=Ct;switch(l.tag){case 0:case 11:case 15:pa(8,l,i);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var c=l.memoizedState.cachePool.pool;c!=null&&c.refCount++}break;case 24:fl(l.memoizedState.cache)}if(c=l.child,c!==null)c.return=l,Ct=c;else e:for(l=a;Ct!==null;){c=Ct;var m=c.sibling,v=c.return;if(_x(c),c===l){Ct=null;break e}if(m!==null){m.return=v,Ct=m;break e}Ct=v}}}var $k={getCacheForType:function(a){var i=Kt(bt),l=i.data.get(a);return l===void 0&&(l=a(),i.data.set(a,l)),l}},Uk=typeof WeakMap=="function"?WeakMap:Map,Ge=0,et=null,_e=null,Re=0,Ke=0,gn=null,va=!1,no=!1,kh=!1,Dr=0,st=0,ya=0,ai=0,_h=0,Rn=0,ro=0,kl=null,ln=null,Dh=!1,zh=0,As=1/0,Es=null,ba=null,Lt=0,xa=null,ao=null,io=0,Ph=0,Rh=null,qx=null,_l=0,Nh=null;function vn(){if((Ge&2)!==0&&Re!==0)return Re&-Re;if($.T!==null){var a=Ki;return a!==0?a:Hh()}return ry()}function Ix(){Rn===0&&(Rn=(Re&536870912)===0||qe?J0():536870912);var a=Pn.current;return a!==null&&(a.flags|=32),Rn}function yn(a,i,l){(a===et&&(Ke===2||Ke===9)||a.cancelPendingCommit!==null)&&(oo(a,0),wa(a,Re,Rn,!1)),Zo(a,l),((Ge&2)===0||a!==et)&&(a===et&&((Ge&2)===0&&(ai|=l),st===4&&wa(a,Re,Rn,!1)),cr(a))}function Hx(a,i,l){if((Ge&6)!==0)throw Error(r(327));var c=!l&&(i&124)===0&&(i&a.expiredLanes)===0||Ia(a,i),m=c?Ik(a,i):Uh(a,i,!0),v=c;do{if(m===0){no&&!c&&wa(a,i,0,!1);break}else{if(l=a.current.alternate,v&&!Bk(l)){m=Uh(a,i,!1),v=!1;continue}if(m===2){if(v=i,a.errorRecoveryDisabledLanes&v)var O=0;else O=a.pendingLanes&-536870913,O=O!==0?O:O&536870912?536870912:0;if(O!==0){i=O;e:{var C=a;m=kl;var _=C.current.memoizedState.isDehydrated;if(_&&(oo(C,O).flags|=256),O=Uh(C,O,!1),O!==2){if(kh&&!_){C.errorRecoveryDisabledLanes|=v,ai|=v,m=4;break e}v=ln,ln=m,v!==null&&(ln===null?ln=v:ln.push.apply(ln,v))}m=O}if(v=!1,m!==2)continue}}if(m===1){oo(a,0),wa(a,i,0,!0);break}e:{switch(c=a,v=m,v){case 0:case 1:throw Error(r(345));case 4:if((i&4194048)!==i)break;case 6:wa(c,i,Rn,!va);break e;case 2:ln=null;break;case 3:case 5:break;default:throw Error(r(329))}if((i&62914560)===i&&(m=zh+300-re(),10<m)){if(wa(c,i,Rn,!va),Vn(c,0,!0)!==0)break e;c.timeoutHandle=y1(Yx.bind(null,c,l,ln,Es,Dh,i,Rn,ai,ro,va,v,2,-0,0),m);break e}Yx(c,l,ln,Es,Dh,i,Rn,ai,ro,va,v,0,-0,0)}}break}while(!0);cr(a)}function Yx(a,i,l,c,m,v,O,C,_,B,Z,ee,q,H){if(a.timeoutHandle=-1,ee=i.subtreeFlags,(ee&8192||(ee&16785408)===16785408)&&($l={stylesheets:null,count:0,unsuspend:w6},Lx(i),ee=A6(),ee!==null)){a.cancelPendingCommit=ee(Fx.bind(null,a,i,v,l,c,m,O,C,_,Z,1,q,H)),wa(a,v,O,!B);return}Fx(a,i,v,l,c,m,O,C,_)}function Bk(a){for(var i=a;;){var l=i.tag;if((l===0||l===11||l===15)&&i.flags&16384&&(l=i.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var c=0;c<l.length;c++){var m=l[c],v=m.getSnapshot;m=m.value;try{if(!dn(v(),m))return!1}catch{return!1}}if(l=i.child,i.subtreeFlags&16384&&l!==null)l.return=i,i=l;else{if(i===a)break;for(;i.sibling===null;){if(i.return===null||i.return===a)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function wa(a,i,l,c){i&=~_h,i&=~ai,a.suspendedLanes|=i,a.pingedLanes&=~i,c&&(a.warmLanes|=i),c=a.expirationTimes;for(var m=i;0<m;){var v=31-mt(m),O=1<<v;c[v]=-1,m&=~O}l!==0&&ty(a,l,i)}function Os(){return(Ge&6)===0?(Dl(0),!1):!0}function Lh(){if(_e!==null){if(Ke===0)var a=_e.return;else a=_e,Er=Wa=null,eh(a),Wi=null,Sl=0,a=_e;for(;a!==null;)Ax(a.alternate,a),a=a.return;_e=null}}function oo(a,i){var l=a.timeoutHandle;l!==-1&&(a.timeoutHandle=-1,a6(l)),l=a.cancelPendingCommit,l!==null&&(a.cancelPendingCommit=null,l()),Lh(),et=a,_e=l=wr(a.current,null),Re=i,Ke=0,gn=null,va=!1,no=Ia(a,i),kh=!1,ro=Rn=_h=ai=ya=st=0,ln=kl=null,Dh=!1,(i&8)!==0&&(i|=i&32);var c=a.entangledLanes;if(c!==0)for(a=a.entanglements,c&=i;0<c;){var m=31-mt(c),v=1<<m;i|=a[m],c&=~v}return Dr=i,Xu(),l}function Gx(a,i){Me=null,$.H=ds,i===hl||i===ns?(i=ub(),Ke=3):i===ib?(i=ub(),Ke=4):Ke=i===sx?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,gn=i,_e===null&&(st=1,vs(a,kn(i,a.current)))}function Kx(){var a=$.H;return $.H=ds,a===null?ds:a}function Xx(){var a=$.A;return $.A=$k,a}function $h(){st=4,va||(Re&4194048)!==Re&&Pn.current!==null||(no=!0),(ya&134217727)===0&&(ai&134217727)===0||et===null||wa(et,Re,Rn,!1)}function Uh(a,i,l){var c=Ge;Ge|=2;var m=Kx(),v=Xx();(et!==a||Re!==i)&&(Es=null,oo(a,i)),i=!1;var O=st;e:do try{if(Ke!==0&&_e!==null){var C=_e,_=gn;switch(Ke){case 8:Lh(),O=6;break e;case 3:case 2:case 9:case 6:Pn.current===null&&(i=!0);var B=Ke;if(Ke=0,gn=null,lo(a,C,_,B),l&&no){O=0;break e}break;default:B=Ke,Ke=0,gn=null,lo(a,C,_,B)}}qk(),O=st;break}catch(Z){Gx(a,Z)}while(!0);return i&&a.shellSuspendCounter++,Er=Wa=null,Ge=c,$.H=m,$.A=v,_e===null&&(et=null,Re=0,Xu()),O}function qk(){for(;_e!==null;)Vx(_e)}function Ik(a,i){var l=Ge;Ge|=2;var c=Kx(),m=Xx();et!==a||Re!==i?(Es=null,As=re()+500,oo(a,i)):no=Ia(a,i);e:do try{if(Ke!==0&&_e!==null){i=_e;var v=gn;t:switch(Ke){case 1:Ke=0,gn=null,lo(a,i,v,1);break;case 2:case 9:if(ob(v)){Ke=0,gn=null,Zx(i);break}i=function(){Ke!==2&&Ke!==9||et!==a||(Ke=7),cr(a)},v.then(i,i);break e;case 3:Ke=7;break e;case 4:Ke=5;break e;case 7:ob(v)?(Ke=0,gn=null,Zx(i)):(Ke=0,gn=null,lo(a,i,v,7));break;case 5:var O=null;switch(_e.tag){case 26:O=_e.memoizedState;case 5:case 27:var C=_e;if(!O||k1(O)){Ke=0,gn=null;var _=C.sibling;if(_!==null)_e=_;else{var B=C.return;B!==null?(_e=B,Ts(B)):_e=null}break t}}Ke=0,gn=null,lo(a,i,v,5);break;case 6:Ke=0,gn=null,lo(a,i,v,6);break;case 8:Lh(),st=6;break e;default:throw Error(r(462))}}Hk();break}catch(Z){Gx(a,Z)}while(!0);return Er=Wa=null,$.H=c,$.A=m,Ge=l,_e!==null?0:(et=null,Re=0,Xu(),st)}function Hk(){for(;_e!==null&&!V();)Vx(_e)}function Vx(a){var i=wx(a.alternate,a,Dr);a.memoizedProps=a.pendingProps,i===null?Ts(a):_e=i}function Zx(a){var i=a,l=i.alternate;switch(i.tag){case 15:case 0:i=mx(l,i,i.pendingProps,i.type,void 0,Re);break;case 11:i=mx(l,i,i.pendingProps,i.type.render,i.ref,Re);break;case 5:eh(i);default:Ax(l,i),i=_e=Qy(i,Dr),i=wx(l,i,Dr)}a.memoizedProps=a.pendingProps,i===null?Ts(a):_e=i}function lo(a,i,l,c){Er=Wa=null,eh(i),Wi=null,Sl=0;var m=i.return;try{if(Dk(a,m,i,l,Re)){st=1,vs(a,kn(l,a.current)),_e=null;return}}catch(v){if(m!==null)throw _e=m,v;st=1,vs(a,kn(l,a.current)),_e=null;return}i.flags&32768?(qe||c===1?a=!0:no||(Re&536870912)!==0?a=!1:(va=a=!0,(c===2||c===9||c===3||c===6)&&(c=Pn.current,c!==null&&c.tag===13&&(c.flags|=16384))),Qx(i,a)):Ts(i)}function Ts(a){var i=a;do{if((i.flags&32768)!==0){Qx(i,va);return}a=i.return;var l=Pk(i.alternate,i,Dr);if(l!==null){_e=l;return}if(i=i.sibling,i!==null){_e=i;return}_e=i=a}while(i!==null);st===0&&(st=5)}function Qx(a,i){do{var l=Rk(a.alternate,a);if(l!==null){l.flags&=32767,_e=l;return}if(l=a.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!i&&(a=a.sibling,a!==null)){_e=a;return}_e=a=l}while(a!==null);st=6,_e=null}function Fx(a,i,l,c,m,v,O,C,_){a.cancelPendingCommit=null;do js();while(Lt!==0);if((Ge&6)!==0)throw Error(r(327));if(i!==null){if(i===a.current)throw Error(r(177));if(v=i.lanes|i.childLanes,v|=Md,wM(a,l,v,O,C,_),a===et&&(_e=et=null,Re=0),ao=i,xa=a,io=l,Ph=v,Rh=m,qx=c,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(a.callbackNode=null,a.callbackPriority=0,Xk(Ce,function(){return n1(),null})):(a.callbackNode=null,a.callbackPriority=0),c=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||c){c=$.T,$.T=null,m=X.p,X.p=2,O=Ge,Ge|=4;try{Nk(a,i,l)}finally{Ge=O,X.p=m,$.T=c}}Lt=1,Wx(),Jx(),e1()}}function Wx(){if(Lt===1){Lt=0;var a=xa,i=ao,l=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||l){l=$.T,$.T=null;var c=X.p;X.p=2;var m=Ge;Ge|=4;try{Px(i,a);var v=Fh,O=By(a.containerInfo),C=v.focusedElem,_=v.selectionRange;if(O!==C&&C&&C.ownerDocument&&Uy(C.ownerDocument.documentElement,C)){if(_!==null&&Ed(C)){var B=_.start,Z=_.end;if(Z===void 0&&(Z=B),"selectionStart"in C)C.selectionStart=B,C.selectionEnd=Math.min(Z,C.value.length);else{var ee=C.ownerDocument||document,q=ee&&ee.defaultView||window;if(q.getSelection){var H=q.getSelection(),Ae=C.textContent.length,be=Math.min(_.start,Ae),Qe=_.end===void 0?be:Math.min(_.end,Ae);!H.extend&&be>Qe&&(O=Qe,Qe=be,be=O);var N=$y(C,be),z=$y(C,Qe);if(N&&z&&(H.rangeCount!==1||H.anchorNode!==N.node||H.anchorOffset!==N.offset||H.focusNode!==z.node||H.focusOffset!==z.offset)){var U=ee.createRange();U.setStart(N.node,N.offset),H.removeAllRanges(),be>Qe?(H.addRange(U),H.extend(z.node,z.offset)):(U.setEnd(z.node,z.offset),H.addRange(U))}}}}for(ee=[],H=C;H=H.parentNode;)H.nodeType===1&&ee.push({element:H,left:H.scrollLeft,top:H.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<ee.length;C++){var F=ee[C];F.element.scrollLeft=F.left,F.element.scrollTop=F.top}}Us=!!Qh,Fh=Qh=null}finally{Ge=m,X.p=c,$.T=l}}a.current=i,Lt=2}}function Jx(){if(Lt===2){Lt=0;var a=xa,i=ao,l=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||l){l=$.T,$.T=null;var c=X.p;X.p=2;var m=Ge;Ge|=4;try{kx(a,i.alternate,i)}finally{Ge=m,X.p=c,$.T=l}}Lt=3}}function e1(){if(Lt===4||Lt===3){Lt=0,ie();var a=xa,i=ao,l=io,c=qx;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?Lt=5:(Lt=0,ao=xa=null,t1(a,a.pendingLanes));var m=a.pendingLanes;if(m===0&&(ba=null),rd(l),i=i.stateNode,Pe&&typeof Pe.onCommitFiberRoot=="function")try{Pe.onCommitFiberRoot(Ye,i,void 0,(i.current.flags&128)===128)}catch{}if(c!==null){i=$.T,m=X.p,X.p=2,$.T=null;try{for(var v=a.onRecoverableError,O=0;O<c.length;O++){var C=c[O];v(C.value,{componentStack:C.stack})}}finally{$.T=i,X.p=m}}(io&3)!==0&&js(),cr(a),m=a.pendingLanes,(l&4194090)!==0&&(m&42)!==0?a===Nh?_l++:(_l=0,Nh=a):_l=0,Dl(0)}}function t1(a,i){(a.pooledCacheLanes&=i)===0&&(i=a.pooledCache,i!=null&&(a.pooledCache=null,fl(i)))}function js(a){return Wx(),Jx(),e1(),n1()}function n1(){if(Lt!==5)return!1;var a=xa,i=Ph;Ph=0;var l=rd(io),c=$.T,m=X.p;try{X.p=32>l?32:l,$.T=null,l=Rh,Rh=null;var v=xa,O=io;if(Lt=0,ao=xa=null,io=0,(Ge&6)!==0)throw Error(r(331));var C=Ge;if(Ge|=4,Ux(v.current),Nx(v,v.current,O,l),Ge=C,Dl(0,!1),Pe&&typeof Pe.onPostCommitFiberRoot=="function")try{Pe.onPostCommitFiberRoot(Ye,v)}catch{}return!0}finally{X.p=m,$.T=c,t1(a,i)}}function r1(a,i,l){i=kn(l,i),i=ph(a.stateNode,i,2),a=ca(a,i,2),a!==null&&(Zo(a,2),cr(a))}function Fe(a,i,l){if(a.tag===3)r1(a,a,l);else for(;i!==null;){if(i.tag===3){r1(i,a,l);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(ba===null||!ba.has(c))){a=kn(l,a),l=lx(2),c=ca(i,l,2),c!==null&&(ux(l,c,i,a),Zo(c,2),cr(c));break}}i=i.return}}function Bh(a,i,l){var c=a.pingCache;if(c===null){c=a.pingCache=new Uk;var m=new Set;c.set(i,m)}else m=c.get(i),m===void 0&&(m=new Set,c.set(i,m));m.has(l)||(kh=!0,m.add(l),a=Yk.bind(null,a,i,l),i.then(a,a))}function Yk(a,i,l){var c=a.pingCache;c!==null&&c.delete(i),a.pingedLanes|=a.suspendedLanes&l,a.warmLanes&=~l,et===a&&(Re&l)===l&&(st===4||st===3&&(Re&62914560)===Re&&300>re()-zh?(Ge&2)===0&&oo(a,0):_h|=l,ro===Re&&(ro=0)),cr(a)}function a1(a,i){i===0&&(i=ey()),a=Ii(a,i),a!==null&&(Zo(a,i),cr(a))}function Gk(a){var i=a.memoizedState,l=0;i!==null&&(l=i.retryLane),a1(a,l)}function Kk(a,i){var l=0;switch(a.tag){case 13:var c=a.stateNode,m=a.memoizedState;m!==null&&(l=m.retryLane);break;case 19:c=a.stateNode;break;case 22:c=a.stateNode._retryCache;break;default:throw Error(r(314))}c!==null&&c.delete(i),a1(a,l)}function Xk(a,i){return K(a,i)}var Cs=null,uo=null,qh=!1,Ms=!1,Ih=!1,ii=0;function cr(a){a!==uo&&a.next===null&&(uo===null?Cs=uo=a:uo=uo.next=a),Ms=!0,qh||(qh=!0,Zk())}function Dl(a,i){if(!Ih&&Ms){Ih=!0;do for(var l=!1,c=Cs;c!==null;){if(a!==0){var m=c.pendingLanes;if(m===0)var v=0;else{var O=c.suspendedLanes,C=c.pingedLanes;v=(1<<31-mt(42|a)+1)-1,v&=m&~(O&~C),v=v&201326741?v&201326741|1:v?v|2:0}v!==0&&(l=!0,u1(c,v))}else v=Re,v=Vn(c,c===et?v:0,c.cancelPendingCommit!==null||c.timeoutHandle!==-1),(v&3)===0||Ia(c,v)||(l=!0,u1(c,v));c=c.next}while(l);Ih=!1}}function Vk(){i1()}function i1(){Ms=qh=!1;var a=0;ii!==0&&(r6()&&(a=ii),ii=0);for(var i=re(),l=null,c=Cs;c!==null;){var m=c.next,v=o1(c,i);v===0?(c.next=null,l===null?Cs=m:l.next=m,m===null&&(uo=l)):(l=c,(a!==0||(v&3)!==0)&&(Ms=!0)),c=m}Dl(a)}function o1(a,i){for(var l=a.suspendedLanes,c=a.pingedLanes,m=a.expirationTimes,v=a.pendingLanes&-62914561;0<v;){var O=31-mt(v),C=1<<O,_=m[O];_===-1?((C&l)===0||(C&c)!==0)&&(m[O]=Vo(C,i)):_<=i&&(a.expiredLanes|=C),v&=~C}if(i=et,l=Re,l=Vn(a,a===i?l:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),c=a.callbackNode,l===0||a===i&&(Ke===2||Ke===9)||a.cancelPendingCommit!==null)return c!==null&&c!==null&&ne(c),a.callbackNode=null,a.callbackPriority=0;if((l&3)===0||Ia(a,l)){if(i=l&-l,i===a.callbackPriority)return i;switch(c!==null&&ne(c),rd(l)){case 2:case 8:l=he;break;case 32:l=Ce;break;case 268435456:l=ze;break;default:l=Ce}return c=l1.bind(null,a),l=K(l,c),a.callbackPriority=i,a.callbackNode=l,i}return c!==null&&c!==null&&ne(c),a.callbackPriority=2,a.callbackNode=null,2}function l1(a,i){if(Lt!==0&&Lt!==5)return a.callbackNode=null,a.callbackPriority=0,null;var l=a.callbackNode;if(js()&&a.callbackNode!==l)return null;var c=Re;return c=Vn(a,a===et?c:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),c===0?null:(Hx(a,c,i),o1(a,re()),a.callbackNode!=null&&a.callbackNode===l?l1.bind(null,a):null)}function u1(a,i){if(js())return null;Hx(a,i,!0)}function Zk(){i6(function(){(Ge&6)!==0?K(de,Vk):i1()})}function Hh(){return ii===0&&(ii=J0()),ii}function s1(a){return a==null||typeof a=="symbol"||typeof a=="boolean"?null:typeof a=="function"?a:Bu(""+a)}function c1(a,i){var l=i.ownerDocument.createElement("input");return l.name=i.name,l.value=i.value,a.id&&l.setAttribute("form",a.id),i.parentNode.insertBefore(l,i),a=new FormData(a),l.parentNode.removeChild(l),a}function Qk(a,i,l,c,m){if(i==="submit"&&l&&l.stateNode===m){var v=s1((m[nn]||null).action),O=c.submitter;O&&(i=(i=O[nn]||null)?s1(i.formAction):O.getAttribute("formAction"),i!==null&&(v=i,O=null));var C=new Yu("action","action",null,c,m);a.push({event:C,listeners:[{instance:null,listener:function(){if(c.defaultPrevented){if(ii!==0){var _=O?c1(m,O):new FormData(m);sh(l,{pending:!0,data:_,method:m.method,action:v},null,_)}}else typeof v=="function"&&(C.preventDefault(),_=O?c1(m,O):new FormData(m),sh(l,{pending:!0,data:_,method:m.method,action:v},v,_))},currentTarget:m}]})}}for(var Yh=0;Yh<Cd.length;Yh++){var Gh=Cd[Yh],Fk=Gh.toLowerCase(),Wk=Gh[0].toUpperCase()+Gh.slice(1);Zn(Fk,"on"+Wk)}Zn(Hy,"onAnimationEnd"),Zn(Yy,"onAnimationIteration"),Zn(Gy,"onAnimationStart"),Zn("dblclick","onDoubleClick"),Zn("focusin","onFocus"),Zn("focusout","onBlur"),Zn(mk,"onTransitionRun"),Zn(gk,"onTransitionStart"),Zn(vk,"onTransitionCancel"),Zn(Ky,"onTransitionEnd"),Di("onMouseEnter",["mouseout","mouseover"]),Di("onMouseLeave",["mouseout","mouseover"]),Di("onPointerEnter",["pointerout","pointerover"]),Di("onPointerLeave",["pointerout","pointerover"]),Ha("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ha("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ha("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ha("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ha("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ha("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var zl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Jk=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(zl));function f1(a,i){i=(i&4)!==0;for(var l=0;l<a.length;l++){var c=a[l],m=c.event;c=c.listeners;e:{var v=void 0;if(i)for(var O=c.length-1;0<=O;O--){var C=c[O],_=C.instance,B=C.currentTarget;if(C=C.listener,_!==v&&m.isPropagationStopped())break e;v=C,m.currentTarget=B;try{v(m)}catch(Z){gs(Z)}m.currentTarget=null,v=_}else for(O=0;O<c.length;O++){if(C=c[O],_=C.instance,B=C.currentTarget,C=C.listener,_!==v&&m.isPropagationStopped())break e;v=C,m.currentTarget=B;try{v(m)}catch(Z){gs(Z)}m.currentTarget=null,v=_}}}}function De(a,i){var l=i[ad];l===void 0&&(l=i[ad]=new Set);var c=a+"__bubble";l.has(c)||(d1(i,a,2,!1),l.add(c))}function Kh(a,i,l){var c=0;i&&(c|=4),d1(l,a,c,i)}var ks="_reactListening"+Math.random().toString(36).slice(2);function Xh(a){if(!a[ks]){a[ks]=!0,iy.forEach(function(l){l!=="selectionchange"&&(Jk.has(l)||Kh(l,!1,a),Kh(l,!0,a))});var i=a.nodeType===9?a:a.ownerDocument;i===null||i[ks]||(i[ks]=!0,Kh("selectionchange",!1,i))}}function d1(a,i,l,c){switch(N1(i)){case 2:var m=T6;break;case 8:m=j6;break;default:m=lp}l=m.bind(null,i,l,a),m=void 0,!md||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(m=!0),c?m!==void 0?a.addEventListener(i,l,{capture:!0,passive:m}):a.addEventListener(i,l,!0):m!==void 0?a.addEventListener(i,l,{passive:m}):a.addEventListener(i,l,!1)}function Vh(a,i,l,c,m){var v=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var O=c.tag;if(O===3||O===4){var C=c.stateNode.containerInfo;if(C===m)break;if(O===4)for(O=c.return;O!==null;){var _=O.tag;if((_===3||_===4)&&O.stateNode.containerInfo===m)return;O=O.return}for(;C!==null;){if(O=Mi(C),O===null)return;if(_=O.tag,_===5||_===6||_===26||_===27){c=v=O;continue e}C=C.parentNode}}c=c.return}by(function(){var B=v,Z=hd(l),ee=[];e:{var q=Xy.get(a);if(q!==void 0){var H=Yu,Ae=a;switch(a){case"keypress":if(Iu(l)===0)break e;case"keydown":case"keyup":H=XM;break;case"focusin":Ae="focus",H=bd;break;case"focusout":Ae="blur",H=bd;break;case"beforeblur":case"afterblur":H=bd;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":H=Sy;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":H=RM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":H=QM;break;case Hy:case Yy:case Gy:H=$M;break;case Ky:H=WM;break;case"scroll":case"scrollend":H=zM;break;case"wheel":H=ek;break;case"copy":case"cut":case"paste":H=BM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":H=Ey;break;case"toggle":case"beforetoggle":H=nk}var be=(i&4)!==0,Qe=!be&&(a==="scroll"||a==="scrollend"),N=be?q!==null?q+"Capture":null:q;be=[];for(var z=B,U;z!==null;){var F=z;if(U=F.stateNode,F=F.tag,F!==5&&F!==26&&F!==27||U===null||N===null||(F=Wo(z,N),F!=null&&be.push(Pl(z,F,U))),Qe)break;z=z.return}0<be.length&&(q=new H(q,Ae,null,l,Z),ee.push({event:q,listeners:be}))}}if((i&7)===0){e:{if(q=a==="mouseover"||a==="pointerover",H=a==="mouseout"||a==="pointerout",q&&l!==dd&&(Ae=l.relatedTarget||l.fromElement)&&(Mi(Ae)||Ae[Ci]))break e;if((H||q)&&(q=Z.window===Z?Z:(q=Z.ownerDocument)?q.defaultView||q.parentWindow:window,H?(Ae=l.relatedTarget||l.toElement,H=B,Ae=Ae?Mi(Ae):null,Ae!==null&&(Qe=u(Ae),be=Ae.tag,Ae!==Qe||be!==5&&be!==27&&be!==6)&&(Ae=null)):(H=null,Ae=B),H!==Ae)){if(be=Sy,F="onMouseLeave",N="onMouseEnter",z="mouse",(a==="pointerout"||a==="pointerover")&&(be=Ey,F="onPointerLeave",N="onPointerEnter",z="pointer"),Qe=H==null?q:Fo(H),U=Ae==null?q:Fo(Ae),q=new be(F,z+"leave",H,l,Z),q.target=Qe,q.relatedTarget=U,F=null,Mi(Z)===B&&(be=new be(N,z+"enter",Ae,l,Z),be.target=U,be.relatedTarget=Qe,F=be),Qe=F,H&&Ae)t:{for(be=H,N=Ae,z=0,U=be;U;U=so(U))z++;for(U=0,F=N;F;F=so(F))U++;for(;0<z-U;)be=so(be),z--;for(;0<U-z;)N=so(N),U--;for(;z--;){if(be===N||N!==null&&be===N.alternate)break t;be=so(be),N=so(N)}be=null}else be=null;H!==null&&h1(ee,q,H,be,!1),Ae!==null&&Qe!==null&&h1(ee,Qe,Ae,be,!0)}}e:{if(q=B?Fo(B):window,H=q.nodeName&&q.nodeName.toLowerCase(),H==="select"||H==="input"&&q.type==="file")var ce=Dy;else if(ky(q))if(zy)ce=dk;else{ce=ck;var ke=sk}else H=q.nodeName,!H||H.toLowerCase()!=="input"||q.type!=="checkbox"&&q.type!=="radio"?B&&fd(B.elementType)&&(ce=Dy):ce=fk;if(ce&&(ce=ce(a,B))){_y(ee,ce,l,Z);break e}ke&&ke(a,q,B),a==="focusout"&&B&&q.type==="number"&&B.memoizedProps.value!=null&&cd(q,"number",q.value)}switch(ke=B?Fo(B):window,a){case"focusin":(ky(ke)||ke.contentEditable==="true")&&(Ui=ke,Od=B,ol=null);break;case"focusout":ol=Od=Ui=null;break;case"mousedown":Td=!0;break;case"contextmenu":case"mouseup":case"dragend":Td=!1,qy(ee,l,Z);break;case"selectionchange":if(pk)break;case"keydown":case"keyup":qy(ee,l,Z)}var pe;if(wd)e:{switch(a){case"compositionstart":var xe="onCompositionStart";break e;case"compositionend":xe="onCompositionEnd";break e;case"compositionupdate":xe="onCompositionUpdate";break e}xe=void 0}else $i?Cy(a,l)&&(xe="onCompositionEnd"):a==="keydown"&&l.keyCode===229&&(xe="onCompositionStart");xe&&(Oy&&l.locale!=="ko"&&($i||xe!=="onCompositionStart"?xe==="onCompositionEnd"&&$i&&(pe=xy()):(oa=Z,gd="value"in oa?oa.value:oa.textContent,$i=!0)),ke=_s(B,xe),0<ke.length&&(xe=new Ay(xe,a,null,l,Z),ee.push({event:xe,listeners:ke}),pe?xe.data=pe:(pe=My(l),pe!==null&&(xe.data=pe)))),(pe=ak?ik(a,l):ok(a,l))&&(xe=_s(B,"onBeforeInput"),0<xe.length&&(ke=new Ay("onBeforeInput","beforeinput",null,l,Z),ee.push({event:ke,listeners:xe}),ke.data=pe)),Qk(ee,a,B,l,Z)}f1(ee,i)})}function Pl(a,i,l){return{instance:a,listener:i,currentTarget:l}}function _s(a,i){for(var l=i+"Capture",c=[];a!==null;){var m=a,v=m.stateNode;if(m=m.tag,m!==5&&m!==26&&m!==27||v===null||(m=Wo(a,l),m!=null&&c.unshift(Pl(a,m,v)),m=Wo(a,i),m!=null&&c.push(Pl(a,m,v))),a.tag===3)return c;a=a.return}return[]}function so(a){if(a===null)return null;do a=a.return;while(a&&a.tag!==5&&a.tag!==27);return a||null}function h1(a,i,l,c,m){for(var v=i._reactName,O=[];l!==null&&l!==c;){var C=l,_=C.alternate,B=C.stateNode;if(C=C.tag,_!==null&&_===c)break;C!==5&&C!==26&&C!==27||B===null||(_=B,m?(B=Wo(l,v),B!=null&&O.unshift(Pl(l,B,_))):m||(B=Wo(l,v),B!=null&&O.push(Pl(l,B,_)))),l=l.return}O.length!==0&&a.push({event:i,listeners:O})}var e6=/\r\n?/g,t6=/\u0000|\uFFFD/g;function p1(a){return(typeof a=="string"?a:""+a).replace(e6,`
`).replace(t6,"")}function m1(a,i){return i=p1(i),p1(a)===i}function Ds(){}function Ze(a,i,l,c,m,v){switch(l){case"children":typeof c=="string"?i==="body"||i==="textarea"&&c===""||Ri(a,c):(typeof c=="number"||typeof c=="bigint")&&i!=="body"&&Ri(a,""+c);break;case"className":Lu(a,"class",c);break;case"tabIndex":Lu(a,"tabindex",c);break;case"dir":case"role":case"viewBox":case"width":case"height":Lu(a,l,c);break;case"style":vy(a,c,v);break;case"data":if(i!=="object"){Lu(a,"data",c);break}case"src":case"href":if(c===""&&(i!=="a"||l!=="href")){a.removeAttribute(l);break}if(c==null||typeof c=="function"||typeof c=="symbol"||typeof c=="boolean"){a.removeAttribute(l);break}c=Bu(""+c),a.setAttribute(l,c);break;case"action":case"formAction":if(typeof c=="function"){a.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof v=="function"&&(l==="formAction"?(i!=="input"&&Ze(a,i,"name",m.name,m,null),Ze(a,i,"formEncType",m.formEncType,m,null),Ze(a,i,"formMethod",m.formMethod,m,null),Ze(a,i,"formTarget",m.formTarget,m,null)):(Ze(a,i,"encType",m.encType,m,null),Ze(a,i,"method",m.method,m,null),Ze(a,i,"target",m.target,m,null)));if(c==null||typeof c=="symbol"||typeof c=="boolean"){a.removeAttribute(l);break}c=Bu(""+c),a.setAttribute(l,c);break;case"onClick":c!=null&&(a.onclick=Ds);break;case"onScroll":c!=null&&De("scroll",a);break;case"onScrollEnd":c!=null&&De("scrollend",a);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(r(61));if(l=c.__html,l!=null){if(m.children!=null)throw Error(r(60));a.innerHTML=l}}break;case"multiple":a.multiple=c&&typeof c!="function"&&typeof c!="symbol";break;case"muted":a.muted=c&&typeof c!="function"&&typeof c!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(c==null||typeof c=="function"||typeof c=="boolean"||typeof c=="symbol"){a.removeAttribute("xlink:href");break}l=Bu(""+c),a.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":c!=null&&typeof c!="function"&&typeof c!="symbol"?a.setAttribute(l,""+c):a.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":c&&typeof c!="function"&&typeof c!="symbol"?a.setAttribute(l,""):a.removeAttribute(l);break;case"capture":case"download":c===!0?a.setAttribute(l,""):c!==!1&&c!=null&&typeof c!="function"&&typeof c!="symbol"?a.setAttribute(l,c):a.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":c!=null&&typeof c!="function"&&typeof c!="symbol"&&!isNaN(c)&&1<=c?a.setAttribute(l,c):a.removeAttribute(l);break;case"rowSpan":case"start":c==null||typeof c=="function"||typeof c=="symbol"||isNaN(c)?a.removeAttribute(l):a.setAttribute(l,c);break;case"popover":De("beforetoggle",a),De("toggle",a),Nu(a,"popover",c);break;case"xlinkActuate":br(a,"http://www.w3.org/1999/xlink","xlink:actuate",c);break;case"xlinkArcrole":br(a,"http://www.w3.org/1999/xlink","xlink:arcrole",c);break;case"xlinkRole":br(a,"http://www.w3.org/1999/xlink","xlink:role",c);break;case"xlinkShow":br(a,"http://www.w3.org/1999/xlink","xlink:show",c);break;case"xlinkTitle":br(a,"http://www.w3.org/1999/xlink","xlink:title",c);break;case"xlinkType":br(a,"http://www.w3.org/1999/xlink","xlink:type",c);break;case"xmlBase":br(a,"http://www.w3.org/XML/1998/namespace","xml:base",c);break;case"xmlLang":br(a,"http://www.w3.org/XML/1998/namespace","xml:lang",c);break;case"xmlSpace":br(a,"http://www.w3.org/XML/1998/namespace","xml:space",c);break;case"is":Nu(a,"is",c);break;case"innerText":case"textContent":break;default:(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")&&(l=_M.get(l)||l,Nu(a,l,c))}}function Zh(a,i,l,c,m,v){switch(l){case"style":vy(a,c,v);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(r(61));if(l=c.__html,l!=null){if(m.children!=null)throw Error(r(60));a.innerHTML=l}}break;case"children":typeof c=="string"?Ri(a,c):(typeof c=="number"||typeof c=="bigint")&&Ri(a,""+c);break;case"onScroll":c!=null&&De("scroll",a);break;case"onScrollEnd":c!=null&&De("scrollend",a);break;case"onClick":c!=null&&(a.onclick=Ds);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!oy.hasOwnProperty(l))e:{if(l[0]==="o"&&l[1]==="n"&&(m=l.endsWith("Capture"),i=l.slice(2,m?l.length-7:void 0),v=a[nn]||null,v=v!=null?v[l]:null,typeof v=="function"&&a.removeEventListener(i,v,m),typeof c=="function")){typeof v!="function"&&v!==null&&(l in a?a[l]=null:a.hasAttribute(l)&&a.removeAttribute(l)),a.addEventListener(i,c,m);break e}l in a?a[l]=c:c===!0?a.setAttribute(l,""):Nu(a,l,c)}}}function $t(a,i,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":De("error",a),De("load",a);var c=!1,m=!1,v;for(v in l)if(l.hasOwnProperty(v)){var O=l[v];if(O!=null)switch(v){case"src":c=!0;break;case"srcSet":m=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,i));default:Ze(a,i,v,O,l,null)}}m&&Ze(a,i,"srcSet",l.srcSet,l,null),c&&Ze(a,i,"src",l.src,l,null);return;case"input":De("invalid",a);var C=v=O=m=null,_=null,B=null;for(c in l)if(l.hasOwnProperty(c)){var Z=l[c];if(Z!=null)switch(c){case"name":m=Z;break;case"type":O=Z;break;case"checked":_=Z;break;case"defaultChecked":B=Z;break;case"value":v=Z;break;case"defaultValue":C=Z;break;case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(r(137,i));break;default:Ze(a,i,c,Z,l,null)}}hy(a,v,C,_,B,O,m,!1),$u(a);return;case"select":De("invalid",a),c=O=v=null;for(m in l)if(l.hasOwnProperty(m)&&(C=l[m],C!=null))switch(m){case"value":v=C;break;case"defaultValue":O=C;break;case"multiple":c=C;default:Ze(a,i,m,C,l,null)}i=v,l=O,a.multiple=!!c,i!=null?Pi(a,!!c,i,!1):l!=null&&Pi(a,!!c,l,!0);return;case"textarea":De("invalid",a),v=m=c=null;for(O in l)if(l.hasOwnProperty(O)&&(C=l[O],C!=null))switch(O){case"value":c=C;break;case"defaultValue":m=C;break;case"children":v=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(r(91));break;default:Ze(a,i,O,C,l,null)}my(a,c,m,v),$u(a);return;case"option":for(_ in l)if(l.hasOwnProperty(_)&&(c=l[_],c!=null))switch(_){case"selected":a.selected=c&&typeof c!="function"&&typeof c!="symbol";break;default:Ze(a,i,_,c,l,null)}return;case"dialog":De("beforetoggle",a),De("toggle",a),De("cancel",a),De("close",a);break;case"iframe":case"object":De("load",a);break;case"video":case"audio":for(c=0;c<zl.length;c++)De(zl[c],a);break;case"image":De("error",a),De("load",a);break;case"details":De("toggle",a);break;case"embed":case"source":case"link":De("error",a),De("load",a);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(B in l)if(l.hasOwnProperty(B)&&(c=l[B],c!=null))switch(B){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,i));default:Ze(a,i,B,c,l,null)}return;default:if(fd(i)){for(Z in l)l.hasOwnProperty(Z)&&(c=l[Z],c!==void 0&&Zh(a,i,Z,c,l,void 0));return}}for(C in l)l.hasOwnProperty(C)&&(c=l[C],c!=null&&Ze(a,i,C,c,l,null))}function n6(a,i,l,c){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var m=null,v=null,O=null,C=null,_=null,B=null,Z=null;for(H in l){var ee=l[H];if(l.hasOwnProperty(H)&&ee!=null)switch(H){case"checked":break;case"value":break;case"defaultValue":_=ee;default:c.hasOwnProperty(H)||Ze(a,i,H,null,c,ee)}}for(var q in c){var H=c[q];if(ee=l[q],c.hasOwnProperty(q)&&(H!=null||ee!=null))switch(q){case"type":v=H;break;case"name":m=H;break;case"checked":B=H;break;case"defaultChecked":Z=H;break;case"value":O=H;break;case"defaultValue":C=H;break;case"children":case"dangerouslySetInnerHTML":if(H!=null)throw Error(r(137,i));break;default:H!==ee&&Ze(a,i,q,H,c,ee)}}sd(a,O,C,_,B,Z,v,m);return;case"select":H=O=C=q=null;for(v in l)if(_=l[v],l.hasOwnProperty(v)&&_!=null)switch(v){case"value":break;case"multiple":H=_;default:c.hasOwnProperty(v)||Ze(a,i,v,null,c,_)}for(m in c)if(v=c[m],_=l[m],c.hasOwnProperty(m)&&(v!=null||_!=null))switch(m){case"value":q=v;break;case"defaultValue":C=v;break;case"multiple":O=v;default:v!==_&&Ze(a,i,m,v,c,_)}i=C,l=O,c=H,q!=null?Pi(a,!!l,q,!1):!!c!=!!l&&(i!=null?Pi(a,!!l,i,!0):Pi(a,!!l,l?[]:"",!1));return;case"textarea":H=q=null;for(C in l)if(m=l[C],l.hasOwnProperty(C)&&m!=null&&!c.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:Ze(a,i,C,null,c,m)}for(O in c)if(m=c[O],v=l[O],c.hasOwnProperty(O)&&(m!=null||v!=null))switch(O){case"value":q=m;break;case"defaultValue":H=m;break;case"children":break;case"dangerouslySetInnerHTML":if(m!=null)throw Error(r(91));break;default:m!==v&&Ze(a,i,O,m,c,v)}py(a,q,H);return;case"option":for(var Ae in l)if(q=l[Ae],l.hasOwnProperty(Ae)&&q!=null&&!c.hasOwnProperty(Ae))switch(Ae){case"selected":a.selected=!1;break;default:Ze(a,i,Ae,null,c,q)}for(_ in c)if(q=c[_],H=l[_],c.hasOwnProperty(_)&&q!==H&&(q!=null||H!=null))switch(_){case"selected":a.selected=q&&typeof q!="function"&&typeof q!="symbol";break;default:Ze(a,i,_,q,c,H)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var be in l)q=l[be],l.hasOwnProperty(be)&&q!=null&&!c.hasOwnProperty(be)&&Ze(a,i,be,null,c,q);for(B in c)if(q=c[B],H=l[B],c.hasOwnProperty(B)&&q!==H&&(q!=null||H!=null))switch(B){case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(r(137,i));break;default:Ze(a,i,B,q,c,H)}return;default:if(fd(i)){for(var Qe in l)q=l[Qe],l.hasOwnProperty(Qe)&&q!==void 0&&!c.hasOwnProperty(Qe)&&Zh(a,i,Qe,void 0,c,q);for(Z in c)q=c[Z],H=l[Z],!c.hasOwnProperty(Z)||q===H||q===void 0&&H===void 0||Zh(a,i,Z,q,c,H);return}}for(var N in l)q=l[N],l.hasOwnProperty(N)&&q!=null&&!c.hasOwnProperty(N)&&Ze(a,i,N,null,c,q);for(ee in c)q=c[ee],H=l[ee],!c.hasOwnProperty(ee)||q===H||q==null&&H==null||Ze(a,i,ee,q,c,H)}var Qh=null,Fh=null;function zs(a){return a.nodeType===9?a:a.ownerDocument}function g1(a){switch(a){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function v1(a,i){if(a===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return a===1&&i==="foreignObject"?0:a}function Wh(a,i){return a==="textarea"||a==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Jh=null;function r6(){var a=window.event;return a&&a.type==="popstate"?a===Jh?!1:(Jh=a,!0):(Jh=null,!1)}var y1=typeof setTimeout=="function"?setTimeout:void 0,a6=typeof clearTimeout=="function"?clearTimeout:void 0,b1=typeof Promise=="function"?Promise:void 0,i6=typeof queueMicrotask=="function"?queueMicrotask:typeof b1<"u"?function(a){return b1.resolve(null).then(a).catch(o6)}:y1;function o6(a){setTimeout(function(){throw a})}function Sa(a){return a==="head"}function x1(a,i){var l=i,c=0,m=0;do{var v=l.nextSibling;if(a.removeChild(l),v&&v.nodeType===8)if(l=v.data,l==="/$"){if(0<c&&8>c){l=c;var O=a.ownerDocument;if(l&1&&Rl(O.documentElement),l&2&&Rl(O.body),l&4)for(l=O.head,Rl(l),O=l.firstChild;O;){var C=O.nextSibling,_=O.nodeName;O[Qo]||_==="SCRIPT"||_==="STYLE"||_==="LINK"&&O.rel.toLowerCase()==="stylesheet"||l.removeChild(O),O=C}}if(m===0){a.removeChild(v),Hl(i);return}m--}else l==="$"||l==="$?"||l==="$!"?m++:c=l.charCodeAt(0)-48;else c=0;l=v}while(l);Hl(i)}function ep(a){var i=a.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var l=i;switch(i=i.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":ep(l),id(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}a.removeChild(l)}}function l6(a,i,l,c){for(;a.nodeType===1;){var m=l;if(a.nodeName.toLowerCase()!==i.toLowerCase()){if(!c&&(a.nodeName!=="INPUT"||a.type!=="hidden"))break}else if(c){if(!a[Qo])switch(i){case"meta":if(!a.hasAttribute("itemprop"))break;return a;case"link":if(v=a.getAttribute("rel"),v==="stylesheet"&&a.hasAttribute("data-precedence"))break;if(v!==m.rel||a.getAttribute("href")!==(m.href==null||m.href===""?null:m.href)||a.getAttribute("crossorigin")!==(m.crossOrigin==null?null:m.crossOrigin)||a.getAttribute("title")!==(m.title==null?null:m.title))break;return a;case"style":if(a.hasAttribute("data-precedence"))break;return a;case"script":if(v=a.getAttribute("src"),(v!==(m.src==null?null:m.src)||a.getAttribute("type")!==(m.type==null?null:m.type)||a.getAttribute("crossorigin")!==(m.crossOrigin==null?null:m.crossOrigin))&&v&&a.hasAttribute("async")&&!a.hasAttribute("itemprop"))break;return a;default:return a}}else if(i==="input"&&a.type==="hidden"){var v=m.name==null?null:""+m.name;if(m.type==="hidden"&&a.getAttribute("name")===v)return a}else return a;if(a=Fn(a.nextSibling),a===null)break}return null}function u6(a,i,l){if(i==="")return null;for(;a.nodeType!==3;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!l||(a=Fn(a.nextSibling),a===null))return null;return a}function tp(a){return a.data==="$!"||a.data==="$?"&&a.ownerDocument.readyState==="complete"}function s6(a,i){var l=a.ownerDocument;if(a.data!=="$?"||l.readyState==="complete")i();else{var c=function(){i(),l.removeEventListener("DOMContentLoaded",c)};l.addEventListener("DOMContentLoaded",c),a._reactRetry=c}}function Fn(a){for(;a!=null;a=a.nextSibling){var i=a.nodeType;if(i===1||i===3)break;if(i===8){if(i=a.data,i==="$"||i==="$!"||i==="$?"||i==="F!"||i==="F")break;if(i==="/$")return null}}return a}var np=null;function w1(a){a=a.previousSibling;for(var i=0;a;){if(a.nodeType===8){var l=a.data;if(l==="$"||l==="$!"||l==="$?"){if(i===0)return a;i--}else l==="/$"&&i++}a=a.previousSibling}return null}function S1(a,i,l){switch(i=zs(l),a){case"html":if(a=i.documentElement,!a)throw Error(r(452));return a;case"head":if(a=i.head,!a)throw Error(r(453));return a;case"body":if(a=i.body,!a)throw Error(r(454));return a;default:throw Error(r(451))}}function Rl(a){for(var i=a.attributes;i.length;)a.removeAttributeNode(i[0]);id(a)}var Nn=new Map,A1=new Set;function Ps(a){return typeof a.getRootNode=="function"?a.getRootNode():a.nodeType===9?a:a.ownerDocument}var zr=X.d;X.d={f:c6,r:f6,D:d6,C:h6,L:p6,m:m6,X:v6,S:g6,M:y6};function c6(){var a=zr.f(),i=Os();return a||i}function f6(a){var i=ki(a);i!==null&&i.tag===5&&i.type==="form"?Hb(i):zr.r(a)}var co=typeof document>"u"?null:document;function E1(a,i,l){var c=co;if(c&&typeof i=="string"&&i){var m=Mn(i);m='link[rel="'+a+'"][href="'+m+'"]',typeof l=="string"&&(m+='[crossorigin="'+l+'"]'),A1.has(m)||(A1.add(m),a={rel:a,crossOrigin:l,href:i},c.querySelector(m)===null&&(i=c.createElement("link"),$t(i,"link",a),Tt(i),c.head.appendChild(i)))}}function d6(a){zr.D(a),E1("dns-prefetch",a,null)}function h6(a,i){zr.C(a,i),E1("preconnect",a,i)}function p6(a,i,l){zr.L(a,i,l);var c=co;if(c&&a&&i){var m='link[rel="preload"][as="'+Mn(i)+'"]';i==="image"&&l&&l.imageSrcSet?(m+='[imagesrcset="'+Mn(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(m+='[imagesizes="'+Mn(l.imageSizes)+'"]')):m+='[href="'+Mn(a)+'"]';var v=m;switch(i){case"style":v=fo(a);break;case"script":v=ho(a)}Nn.has(v)||(a=p({rel:"preload",href:i==="image"&&l&&l.imageSrcSet?void 0:a,as:i},l),Nn.set(v,a),c.querySelector(m)!==null||i==="style"&&c.querySelector(Nl(v))||i==="script"&&c.querySelector(Ll(v))||(i=c.createElement("link"),$t(i,"link",a),Tt(i),c.head.appendChild(i)))}}function m6(a,i){zr.m(a,i);var l=co;if(l&&a){var c=i&&typeof i.as=="string"?i.as:"script",m='link[rel="modulepreload"][as="'+Mn(c)+'"][href="'+Mn(a)+'"]',v=m;switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":v=ho(a)}if(!Nn.has(v)&&(a=p({rel:"modulepreload",href:a},i),Nn.set(v,a),l.querySelector(m)===null)){switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(Ll(v)))return}c=l.createElement("link"),$t(c,"link",a),Tt(c),l.head.appendChild(c)}}}function g6(a,i,l){zr.S(a,i,l);var c=co;if(c&&a){var m=_i(c).hoistableStyles,v=fo(a);i=i||"default";var O=m.get(v);if(!O){var C={loading:0,preload:null};if(O=c.querySelector(Nl(v)))C.loading=5;else{a=p({rel:"stylesheet",href:a,"data-precedence":i},l),(l=Nn.get(v))&&rp(a,l);var _=O=c.createElement("link");Tt(_),$t(_,"link",a),_._p=new Promise(function(B,Z){_.onload=B,_.onerror=Z}),_.addEventListener("load",function(){C.loading|=1}),_.addEventListener("error",function(){C.loading|=2}),C.loading|=4,Rs(O,i,c)}O={type:"stylesheet",instance:O,count:1,state:C},m.set(v,O)}}}function v6(a,i){zr.X(a,i);var l=co;if(l&&a){var c=_i(l).hoistableScripts,m=ho(a),v=c.get(m);v||(v=l.querySelector(Ll(m)),v||(a=p({src:a,async:!0},i),(i=Nn.get(m))&&ap(a,i),v=l.createElement("script"),Tt(v),$t(v,"link",a),l.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},c.set(m,v))}}function y6(a,i){zr.M(a,i);var l=co;if(l&&a){var c=_i(l).hoistableScripts,m=ho(a),v=c.get(m);v||(v=l.querySelector(Ll(m)),v||(a=p({src:a,async:!0,type:"module"},i),(i=Nn.get(m))&&ap(a,i),v=l.createElement("script"),Tt(v),$t(v,"link",a),l.head.appendChild(v)),v={type:"script",instance:v,count:1,state:null},c.set(m,v))}}function O1(a,i,l,c){var m=(m=Yt.current)?Ps(m):null;if(!m)throw Error(r(446));switch(a){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(i=fo(l.href),l=_i(m).hoistableStyles,c=l.get(i),c||(c={type:"style",instance:null,count:0,state:null},l.set(i,c)),c):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){a=fo(l.href);var v=_i(m).hoistableStyles,O=v.get(a);if(O||(m=m.ownerDocument||m,O={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},v.set(a,O),(v=m.querySelector(Nl(a)))&&!v._p&&(O.instance=v,O.state.loading=5),Nn.has(a)||(l={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},Nn.set(a,l),v||b6(m,a,l,O.state))),i&&c===null)throw Error(r(528,""));return O}if(i&&c!==null)throw Error(r(529,""));return null;case"script":return i=l.async,l=l.src,typeof l=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=ho(l),l=_i(m).hoistableScripts,c=l.get(i),c||(c={type:"script",instance:null,count:0,state:null},l.set(i,c)),c):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,a))}}function fo(a){return'href="'+Mn(a)+'"'}function Nl(a){return'link[rel="stylesheet"]['+a+"]"}function T1(a){return p({},a,{"data-precedence":a.precedence,precedence:null})}function b6(a,i,l,c){a.querySelector('link[rel="preload"][as="style"]['+i+"]")?c.loading=1:(i=a.createElement("link"),c.preload=i,i.addEventListener("load",function(){return c.loading|=1}),i.addEventListener("error",function(){return c.loading|=2}),$t(i,"link",l),Tt(i),a.head.appendChild(i))}function ho(a){return'[src="'+Mn(a)+'"]'}function Ll(a){return"script[async]"+a}function j1(a,i,l){if(i.count++,i.instance===null)switch(i.type){case"style":var c=a.querySelector('style[data-href~="'+Mn(l.href)+'"]');if(c)return i.instance=c,Tt(c),c;var m=p({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return c=(a.ownerDocument||a).createElement("style"),Tt(c),$t(c,"style",m),Rs(c,l.precedence,a),i.instance=c;case"stylesheet":m=fo(l.href);var v=a.querySelector(Nl(m));if(v)return i.state.loading|=4,i.instance=v,Tt(v),v;c=T1(l),(m=Nn.get(m))&&rp(c,m),v=(a.ownerDocument||a).createElement("link"),Tt(v);var O=v;return O._p=new Promise(function(C,_){O.onload=C,O.onerror=_}),$t(v,"link",c),i.state.loading|=4,Rs(v,l.precedence,a),i.instance=v;case"script":return v=ho(l.src),(m=a.querySelector(Ll(v)))?(i.instance=m,Tt(m),m):(c=l,(m=Nn.get(v))&&(c=p({},l),ap(c,m)),a=a.ownerDocument||a,m=a.createElement("script"),Tt(m),$t(m,"link",c),a.head.appendChild(m),i.instance=m);case"void":return null;default:throw Error(r(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(c=i.instance,i.state.loading|=4,Rs(c,l.precedence,a));return i.instance}function Rs(a,i,l){for(var c=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),m=c.length?c[c.length-1]:null,v=m,O=0;O<c.length;O++){var C=c[O];if(C.dataset.precedence===i)v=C;else if(v!==m)break}v?v.parentNode.insertBefore(a,v.nextSibling):(i=l.nodeType===9?l.head:l,i.insertBefore(a,i.firstChild))}function rp(a,i){a.crossOrigin==null&&(a.crossOrigin=i.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=i.referrerPolicy),a.title==null&&(a.title=i.title)}function ap(a,i){a.crossOrigin==null&&(a.crossOrigin=i.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=i.referrerPolicy),a.integrity==null&&(a.integrity=i.integrity)}var Ns=null;function C1(a,i,l){if(Ns===null){var c=new Map,m=Ns=new Map;m.set(l,c)}else m=Ns,c=m.get(l),c||(c=new Map,m.set(l,c));if(c.has(a))return c;for(c.set(a,null),l=l.getElementsByTagName(a),m=0;m<l.length;m++){var v=l[m];if(!(v[Qo]||v[Gt]||a==="link"&&v.getAttribute("rel")==="stylesheet")&&v.namespaceURI!=="http://www.w3.org/2000/svg"){var O=v.getAttribute(i)||"";O=a+O;var C=c.get(O);C?C.push(v):c.set(O,[v])}}return c}function M1(a,i,l){a=a.ownerDocument||a,a.head.insertBefore(l,i==="title"?a.querySelector("head > title"):null)}function x6(a,i,l){if(l===1||i.itemProp!=null)return!1;switch(a){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return a=i.disabled,typeof i.precedence=="string"&&a==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function k1(a){return!(a.type==="stylesheet"&&(a.state.loading&3)===0)}var $l=null;function w6(){}function S6(a,i,l){if($l===null)throw Error(r(475));var c=$l;if(i.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var m=fo(l.href),v=a.querySelector(Nl(m));if(v){a=v._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(c.count++,c=Ls.bind(c),a.then(c,c)),i.state.loading|=4,i.instance=v,Tt(v);return}v=a.ownerDocument||a,l=T1(l),(m=Nn.get(m))&&rp(l,m),v=v.createElement("link"),Tt(v);var O=v;O._p=new Promise(function(C,_){O.onload=C,O.onerror=_}),$t(v,"link",l),i.instance=v}c.stylesheets===null&&(c.stylesheets=new Map),c.stylesheets.set(i,a),(a=i.state.preload)&&(i.state.loading&3)===0&&(c.count++,i=Ls.bind(c),a.addEventListener("load",i),a.addEventListener("error",i))}}function A6(){if($l===null)throw Error(r(475));var a=$l;return a.stylesheets&&a.count===0&&ip(a,a.stylesheets),0<a.count?function(i){var l=setTimeout(function(){if(a.stylesheets&&ip(a,a.stylesheets),a.unsuspend){var c=a.unsuspend;a.unsuspend=null,c()}},6e4);return a.unsuspend=i,function(){a.unsuspend=null,clearTimeout(l)}}:null}function Ls(){if(this.count--,this.count===0){if(this.stylesheets)ip(this,this.stylesheets);else if(this.unsuspend){var a=this.unsuspend;this.unsuspend=null,a()}}}var $s=null;function ip(a,i){a.stylesheets=null,a.unsuspend!==null&&(a.count++,$s=new Map,i.forEach(E6,a),$s=null,Ls.call(a))}function E6(a,i){if(!(i.state.loading&4)){var l=$s.get(a);if(l)var c=l.get(null);else{l=new Map,$s.set(a,l);for(var m=a.querySelectorAll("link[data-precedence],style[data-precedence]"),v=0;v<m.length;v++){var O=m[v];(O.nodeName==="LINK"||O.getAttribute("media")!=="not all")&&(l.set(O.dataset.precedence,O),c=O)}c&&l.set(null,c)}m=i.instance,O=m.getAttribute("data-precedence"),v=l.get(O)||c,v===c&&l.set(null,m),l.set(O,m),this.count++,c=Ls.bind(this),m.addEventListener("load",c),m.addEventListener("error",c),v?v.parentNode.insertBefore(m,v.nextSibling):(a=a.nodeType===9?a.head:a,a.insertBefore(m,a.firstChild)),i.state.loading|=4}}var Ul={$$typeof:k,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function O6(a,i,l,c,m,v,O,C){this.tag=1,this.containerInfo=a,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=td(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=td(0),this.hiddenUpdates=td(null),this.identifierPrefix=c,this.onUncaughtError=m,this.onCaughtError=v,this.onRecoverableError=O,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=C,this.incompleteTransitions=new Map}function _1(a,i,l,c,m,v,O,C,_,B,Z,ee){return a=new O6(a,i,l,O,C,_,B,ee),i=1,v===!0&&(i|=24),v=hn(3,null,null,i),a.current=v,v.stateNode=a,i=Bd(),i.refCount++,a.pooledCache=i,i.refCount++,v.memoizedState={element:c,isDehydrated:l,cache:i},Yd(v),a}function D1(a){return a?(a=Hi,a):Hi}function z1(a,i,l,c,m,v){m=D1(m),c.context===null?c.context=m:c.pendingContext=m,c=sa(i),c.payload={element:l},v=v===void 0?null:v,v!==null&&(c.callback=v),l=ca(a,c,i),l!==null&&(yn(l,a,i),ml(l,a,i))}function P1(a,i){if(a=a.memoizedState,a!==null&&a.dehydrated!==null){var l=a.retryLane;a.retryLane=l!==0&&l<i?l:i}}function op(a,i){P1(a,i),(a=a.alternate)&&P1(a,i)}function R1(a){if(a.tag===13){var i=Ii(a,67108864);i!==null&&yn(i,a,67108864),op(a,67108864)}}var Us=!0;function T6(a,i,l,c){var m=$.T;$.T=null;var v=X.p;try{X.p=2,lp(a,i,l,c)}finally{X.p=v,$.T=m}}function j6(a,i,l,c){var m=$.T;$.T=null;var v=X.p;try{X.p=8,lp(a,i,l,c)}finally{X.p=v,$.T=m}}function lp(a,i,l,c){if(Us){var m=up(c);if(m===null)Vh(a,i,c,Bs,l),L1(a,c);else if(M6(m,a,i,l,c))c.stopPropagation();else if(L1(a,c),i&4&&-1<C6.indexOf(a)){for(;m!==null;){var v=ki(m);if(v!==null)switch(v.tag){case 3:if(v=v.stateNode,v.current.memoizedState.isDehydrated){var O=Je(v.pendingLanes);if(O!==0){var C=v;for(C.pendingLanes|=2,C.entangledLanes|=2;O;){var _=1<<31-mt(O);C.entanglements[1]|=_,O&=~_}cr(v),(Ge&6)===0&&(As=re()+500,Dl(0))}}break;case 13:C=Ii(v,2),C!==null&&yn(C,v,2),Os(),op(v,2)}if(v=up(c),v===null&&Vh(a,i,c,Bs,l),v===m)break;m=v}m!==null&&c.stopPropagation()}else Vh(a,i,c,null,l)}}function up(a){return a=hd(a),sp(a)}var Bs=null;function sp(a){if(Bs=null,a=Mi(a),a!==null){var i=u(a);if(i===null)a=null;else{var l=i.tag;if(l===13){if(a=s(i),a!==null)return a;a=null}else if(l===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;a=null}else i!==a&&(a=null)}}return Bs=a,null}function N1(a){switch(a){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(me()){case de:return 2;case he:return 8;case Ce:case He:return 32;case ze:return 268435456;default:return 32}default:return 32}}var cp=!1,Aa=null,Ea=null,Oa=null,Bl=new Map,ql=new Map,Ta=[],C6="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function L1(a,i){switch(a){case"focusin":case"focusout":Aa=null;break;case"dragenter":case"dragleave":Ea=null;break;case"mouseover":case"mouseout":Oa=null;break;case"pointerover":case"pointerout":Bl.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ql.delete(i.pointerId)}}function Il(a,i,l,c,m,v){return a===null||a.nativeEvent!==v?(a={blockedOn:i,domEventName:l,eventSystemFlags:c,nativeEvent:v,targetContainers:[m]},i!==null&&(i=ki(i),i!==null&&R1(i)),a):(a.eventSystemFlags|=c,i=a.targetContainers,m!==null&&i.indexOf(m)===-1&&i.push(m),a)}function M6(a,i,l,c,m){switch(i){case"focusin":return Aa=Il(Aa,a,i,l,c,m),!0;case"dragenter":return Ea=Il(Ea,a,i,l,c,m),!0;case"mouseover":return Oa=Il(Oa,a,i,l,c,m),!0;case"pointerover":var v=m.pointerId;return Bl.set(v,Il(Bl.get(v)||null,a,i,l,c,m)),!0;case"gotpointercapture":return v=m.pointerId,ql.set(v,Il(ql.get(v)||null,a,i,l,c,m)),!0}return!1}function $1(a){var i=Mi(a.target);if(i!==null){var l=u(i);if(l!==null){if(i=l.tag,i===13){if(i=s(l),i!==null){a.blockedOn=i,SM(a.priority,function(){if(l.tag===13){var c=vn();c=nd(c);var m=Ii(l,c);m!==null&&yn(m,l,c),op(l,c)}});return}}else if(i===3&&l.stateNode.current.memoizedState.isDehydrated){a.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}a.blockedOn=null}function qs(a){if(a.blockedOn!==null)return!1;for(var i=a.targetContainers;0<i.length;){var l=up(a.nativeEvent);if(l===null){l=a.nativeEvent;var c=new l.constructor(l.type,l);dd=c,l.target.dispatchEvent(c),dd=null}else return i=ki(l),i!==null&&R1(i),a.blockedOn=l,!1;i.shift()}return!0}function U1(a,i,l){qs(a)&&l.delete(i)}function k6(){cp=!1,Aa!==null&&qs(Aa)&&(Aa=null),Ea!==null&&qs(Ea)&&(Ea=null),Oa!==null&&qs(Oa)&&(Oa=null),Bl.forEach(U1),ql.forEach(U1)}function Is(a,i){a.blockedOn===i&&(a.blockedOn=null,cp||(cp=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,k6)))}var Hs=null;function B1(a){Hs!==a&&(Hs=a,e.unstable_scheduleCallback(e.unstable_NormalPriority,function(){Hs===a&&(Hs=null);for(var i=0;i<a.length;i+=3){var l=a[i],c=a[i+1],m=a[i+2];if(typeof c!="function"){if(sp(c||l)===null)continue;break}var v=ki(l);v!==null&&(a.splice(i,3),i-=3,sh(v,{pending:!0,data:m,method:l.method,action:c},c,m))}}))}function Hl(a){function i(_){return Is(_,a)}Aa!==null&&Is(Aa,a),Ea!==null&&Is(Ea,a),Oa!==null&&Is(Oa,a),Bl.forEach(i),ql.forEach(i);for(var l=0;l<Ta.length;l++){var c=Ta[l];c.blockedOn===a&&(c.blockedOn=null)}for(;0<Ta.length&&(l=Ta[0],l.blockedOn===null);)$1(l),l.blockedOn===null&&Ta.shift();if(l=(a.ownerDocument||a).$$reactFormReplay,l!=null)for(c=0;c<l.length;c+=3){var m=l[c],v=l[c+1],O=m[nn]||null;if(typeof v=="function")O||B1(l);else if(O){var C=null;if(v&&v.hasAttribute("formAction")){if(m=v,O=v[nn]||null)C=O.formAction;else if(sp(m)!==null)continue}else C=O.action;typeof C=="function"?l[c+1]=C:(l.splice(c,3),c-=3),B1(l)}}}function fp(a){this._internalRoot=a}Ys.prototype.render=fp.prototype.render=function(a){var i=this._internalRoot;if(i===null)throw Error(r(409));var l=i.current,c=vn();z1(l,c,a,i,null,null)},Ys.prototype.unmount=fp.prototype.unmount=function(){var a=this._internalRoot;if(a!==null){this._internalRoot=null;var i=a.containerInfo;z1(a.current,2,null,a,null,null),Os(),i[Ci]=null}};function Ys(a){this._internalRoot=a}Ys.prototype.unstable_scheduleHydration=function(a){if(a){var i=ry();a={blockedOn:null,target:a,priority:i};for(var l=0;l<Ta.length&&i!==0&&i<Ta[l].priority;l++);Ta.splice(l,0,a),l===0&&$1(a)}};var q1=t.version;if(q1!=="19.1.1")throw Error(r(527,q1,"19.1.1"));X.findDOMNode=function(a){var i=a._reactInternals;if(i===void 0)throw typeof a.render=="function"?Error(r(188)):(a=Object.keys(a).join(","),Error(r(268,a)));return a=d(i),a=a!==null?h(a):null,a=a===null?null:a.stateNode,a};var _6={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:$,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Gs=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Gs.isDisabled&&Gs.supportsFiber)try{Ye=Gs.inject(_6),Pe=Gs}catch{}}return Kl.createRoot=function(a,i){if(!o(a))throw Error(r(299));var l=!1,c="",m=rx,v=ax,O=ix,C=null;return i!=null&&(i.unstable_strictMode===!0&&(l=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onUncaughtError!==void 0&&(m=i.onUncaughtError),i.onCaughtError!==void 0&&(v=i.onCaughtError),i.onRecoverableError!==void 0&&(O=i.onRecoverableError),i.unstable_transitionCallbacks!==void 0&&(C=i.unstable_transitionCallbacks)),i=_1(a,1,!1,null,null,l,c,m,v,O,C,null),a[Ci]=i.current,Xh(a),new fp(i)},Kl.hydrateRoot=function(a,i,l){if(!o(a))throw Error(r(299));var c=!1,m="",v=rx,O=ax,C=ix,_=null,B=null;return l!=null&&(l.unstable_strictMode===!0&&(c=!0),l.identifierPrefix!==void 0&&(m=l.identifierPrefix),l.onUncaughtError!==void 0&&(v=l.onUncaughtError),l.onCaughtError!==void 0&&(O=l.onCaughtError),l.onRecoverableError!==void 0&&(C=l.onRecoverableError),l.unstable_transitionCallbacks!==void 0&&(_=l.unstable_transitionCallbacks),l.formState!==void 0&&(B=l.formState)),i=_1(a,1,!0,i,l??null,c,m,v,O,C,_,B),i.context=D1(null),l=i.current,c=vn(),c=nd(c),m=sa(c),m.callback=null,ca(l,m,c),l=c,i.current.lanes=l,Zo(i,l),cr(i),a[Ci]=i.current,Xh(a),new Ys(i)},Kl.version="19.1.1",Kl}var ew;function J6(){if(ew)return mp.exports;ew=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch{}}return e(),mp.exports=W6(),mp.exports}var e_=J6();/**
 * react-router v7.9.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var tw="popstate";function t_(e={}){function t(r,o){let{pathname:u,search:s,hash:f}=r.location;return lg("",{pathname:u,search:s,hash:f},o.state&&o.state.usr||null,o.state&&o.state.key||"default")}function n(r,o){return typeof o=="string"?o:su(o)}return r_(t,n,null,e)}function ot(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function rr(e,t){if(!e)try{throw new Error(t)}catch{}}function n_(){return Math.random().toString(36).substring(2,10)}function nw(e,t){return{usr:e.state,key:e.key,idx:t}}function lg(e,t,n=null,r){return{pathname:typeof e=="string"?e:e.pathname,search:"",hash:"",...typeof t=="string"?Po(t):t,state:n,key:t&&t.key||r||n_()}}function su({pathname:e="/",search:t="",hash:n=""}){return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),n&&n!=="#"&&(e+=n.charAt(0)==="#"?n:"#"+n),e}function Po(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf("?");r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function r_(e,t,n,r={}){let{window:o=document.defaultView,v5Compat:u=!1}=r,s=o.history,f="POP",d=null,h=p();h==null&&(h=0,s.replaceState({...s.state,idx:h},""));function p(){return(s.state||{idx:null}).idx}function g(){f="POP";let w=p(),j=w==null?null:w-h;h=w,d&&d({action:f,location:A.location,delta:j})}function y(w,j){f="PUSH";let M=lg(A.location,w,j);h=p()+1;let k=nw(M,h),P=A.createHref(M);try{s.pushState(k,"",P)}catch(D){if(D instanceof DOMException&&D.name==="DataCloneError")throw D;o.location.assign(P)}u&&d&&d({action:f,location:A.location,delta:1})}function b(w,j){f="REPLACE";let M=lg(A.location,w,j);h=p();let k=nw(M,h),P=A.createHref(M);s.replaceState(k,"",P),u&&d&&d({action:f,location:A.location,delta:0})}function S(w){return a_(w)}let A={get action(){return f},get location(){return e(o,s)},listen(w){if(d)throw new Error("A history only accepts one active listener");return o.addEventListener(tw,g),d=w,()=>{o.removeEventListener(tw,g),d=null}},createHref(w){return t(o,w)},createURL:S,encodeLocation(w){let j=S(w);return{pathname:j.pathname,search:j.search,hash:j.hash}},push:y,replace:b,go(w){return s.go(w)}};return A}function a_(e,t=!1){let n="http://localhost";typeof window<"u"&&(n=window.location.origin!=="null"?window.location.origin:window.location.href),ot(n,"No window.location.(origin|href) available to create URL");let r=typeof e=="string"?e:su(e);return r=r.replace(/ $/,"%20"),!t&&r.startsWith("//")&&(r=n+r),new URL(r,n)}function hE(e,t,n="/"){return i_(e,t,n,!1)}function i_(e,t,n,r){let o=typeof t=="string"?Po(t):t,u=Gr(o.pathname||"/",n);if(u==null)return null;let s=pE(e);o_(s);let f=null;for(let d=0;f==null&&d<s.length;++d){let h=v_(u);f=m_(s[d],h,r)}return f}function pE(e,t=[],n=[],r="",o=!1){let u=(s,f,d=o,h)=>{let p={relativePath:h===void 0?s.path||"":h,caseSensitive:s.caseSensitive===!0,childrenIndex:f,route:s};if(p.relativePath.startsWith("/")){if(!p.relativePath.startsWith(r)&&d)return;ot(p.relativePath.startsWith(r),`Absolute route path "${p.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),p.relativePath=p.relativePath.slice(r.length)}let g=Br([r,p.relativePath]),y=n.concat(p);s.children&&s.children.length>0&&(ot(s.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${g}".`),pE(s.children,t,y,g,d)),!(s.path==null&&!s.index)&&t.push({path:g,score:h_(g,s.index),routesMeta:y})};return e.forEach((s,f)=>{if(s.path===""||!s.path?.includes("?"))u(s,f);else for(let d of mE(s.path))u(s,f,!0,d)}),t}function mE(e){let t=e.split("/");if(t.length===0)return[];let[n,...r]=t,o=n.endsWith("?"),u=n.replace(/\?$/,"");if(r.length===0)return o?[u,""]:[u];let s=mE(r.join("/")),f=[];return f.push(...s.map(d=>d===""?u:[u,d].join("/"))),o&&f.push(...s),f.map(d=>e.startsWith("/")&&d===""?"/":d)}function o_(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:p_(t.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}var l_=/^:[\w-]+$/,u_=3,s_=2,c_=1,f_=10,d_=-2,rw=e=>e==="*";function h_(e,t){let n=e.split("/"),r=n.length;return n.some(rw)&&(r+=d_),t&&(r+=s_),n.filter(o=>!rw(o)).reduce((o,u)=>o+(l_.test(u)?u_:u===""?c_:f_),r)}function p_(e,t){return e.length===t.length&&e.slice(0,-1).every((r,o)=>r===t[o])?e[e.length-1]-t[t.length-1]:0}function m_(e,t,n=!1){let{routesMeta:r}=e,o={},u="/",s=[];for(let f=0;f<r.length;++f){let d=r[f],h=f===r.length-1,p=u==="/"?t:t.slice(u.length)||"/",g=kc({path:d.relativePath,caseSensitive:d.caseSensitive,end:h},p),y=d.route;if(!g&&h&&n&&!r[r.length-1].route.index&&(g=kc({path:d.relativePath,caseSensitive:d.caseSensitive,end:!1},p)),!g)return null;Object.assign(o,g.params),s.push({params:o,pathname:Br([u,g.pathname]),pathnameBase:w_(Br([u,g.pathnameBase])),route:y}),g.pathnameBase!=="/"&&(u=Br([u,g.pathnameBase]))}return s}function kc(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=g_(e.path,e.caseSensitive,e.end),o=t.match(n);if(!o)return null;let u=o[0],s=u.replace(/(.)\/+$/,"$1"),f=o.slice(1);return{params:r.reduce((h,{paramName:p,isOptional:g},y)=>{if(p==="*"){let S=f[y]||"";s=u.slice(0,u.length-S.length).replace(/(.)\/+$/,"$1")}const b=f[y];return g&&!b?h[p]=void 0:h[p]=(b||"").replace(/%2F/g,"/"),h},{}),pathname:u,pathnameBase:s,pattern:e}}function g_(e,t=!1,n=!0){rr(e==="*"||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let r=[],o="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(s,f,d)=>(r.push({paramName:f,isOptional:d!=null}),d?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return e.endsWith("*")?(r.push({paramName:"*"}),o+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?o+="\\/*$":e!==""&&e!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,t?void 0:"i"),r]}function v_(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return rr(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Gr(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);return r&&r!=="/"?null:e.slice(n)||"/"}function y_(e,t="/"){let{pathname:n,search:r="",hash:o=""}=typeof e=="string"?Po(e):e;return{pathname:n?n.startsWith("/")?n:b_(n,t):t,search:S_(r),hash:A_(o)}}function b_(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(o=>{o===".."?n.length>1&&n.pop():o!=="."&&n.push(o)}),n.length>1?n.join("/"):"/"}function yp(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function x_(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function sv(e){let t=x_(e);return t.map((n,r)=>r===t.length-1?n.pathname:n.pathnameBase)}function cv(e,t,n,r=!1){let o;typeof e=="string"?o=Po(e):(o={...e},ot(!o.pathname||!o.pathname.includes("?"),yp("?","pathname","search",o)),ot(!o.pathname||!o.pathname.includes("#"),yp("#","pathname","hash",o)),ot(!o.search||!o.search.includes("#"),yp("#","search","hash",o)));let u=e===""||o.pathname==="",s=u?"/":o.pathname,f;if(s==null)f=n;else{let g=t.length-1;if(!r&&s.startsWith("..")){let y=s.split("/");for(;y[0]==="..";)y.shift(),g-=1;o.pathname=y.join("/")}f=g>=0?t[g]:"/"}let d=y_(o,f),h=s&&s!=="/"&&s.endsWith("/"),p=(u||s===".")&&n.endsWith("/");return!d.pathname.endsWith("/")&&(h||p)&&(d.pathname+="/"),d}var Br=e=>e.join("/").replace(/\/\/+/g,"/"),w_=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),S_=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,A_=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function E_(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}var gE=["POST","PUT","PATCH","DELETE"];new Set(gE);var O_=["GET",...gE];new Set(O_);var Ro=x.createContext(null);Ro.displayName="DataRouter";var yf=x.createContext(null);yf.displayName="DataRouterState";x.createContext(!1);var vE=x.createContext({isTransitioning:!1});vE.displayName="ViewTransition";var T_=x.createContext(new Map);T_.displayName="Fetchers";var j_=x.createContext(null);j_.displayName="Await";var ir=x.createContext(null);ir.displayName="Navigation";var wu=x.createContext(null);wu.displayName="Location";var yr=x.createContext({outlet:null,matches:[],isDataRoute:!1});yr.displayName="Route";var fv=x.createContext(null);fv.displayName="RouteError";function C_(e,{relative:t}={}){ot(No(),"useHref() may be used only in the context of a <Router> component.");let{basename:n,navigator:r}=x.useContext(ir),{hash:o,pathname:u,search:s}=Su(e,{relative:t}),f=u;return n!=="/"&&(f=u==="/"?n:Br([n,u])),r.createHref({pathname:f,search:s,hash:o})}function No(){return x.useContext(wu)!=null}function La(){return ot(No(),"useLocation() may be used only in the context of a <Router> component."),x.useContext(wu).location}var yE="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function bE(e){x.useContext(ir).static||x.useLayoutEffect(e)}function xE(){let{isDataRoute:e}=x.useContext(yr);return e?q_():M_()}function M_(){ot(No(),"useNavigate() may be used only in the context of a <Router> component.");let e=x.useContext(Ro),{basename:t,navigator:n}=x.useContext(ir),{matches:r}=x.useContext(yr),{pathname:o}=La(),u=JSON.stringify(sv(r)),s=x.useRef(!1);return bE(()=>{s.current=!0}),x.useCallback((d,h={})=>{if(rr(s.current,yE),!s.current)return;if(typeof d=="number"){n.go(d);return}let p=cv(d,JSON.parse(u),o,h.relative==="path");e==null&&t!=="/"&&(p.pathname=p.pathname==="/"?t:Br([t,p.pathname])),(h.replace?n.replace:n.push)(p,h.state,h)},[t,n,u,o,e])}x.createContext(null);function Su(e,{relative:t}={}){let{matches:n}=x.useContext(yr),{pathname:r}=La(),o=JSON.stringify(sv(n));return x.useMemo(()=>cv(e,JSON.parse(o),r,t==="path"),[e,o,r,t])}function k_(e,t){return wE(e,t)}function wE(e,t,n,r,o){ot(No(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=x.useContext(ir),{matches:s}=x.useContext(yr),f=s[s.length-1],d=f?f.params:{},h=f?f.pathname:"/",p=f?f.pathnameBase:"/",g=f&&f.route;{let M=g&&g.path||"";SE(h,!g||M.endsWith("*")||M.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${h}" (under <Route path="${M}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${M}"> to <Route path="${M==="/"?"*":`${M}/*`}">.`)}let y=La(),b;if(t){let M=typeof t=="string"?Po(t):t;ot(p==="/"||M.pathname?.startsWith(p),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${p}" but pathname "${M.pathname}" was given in the \`location\` prop.`),b=M}else b=y;let S=b.pathname||"/",A=S;if(p!=="/"){let M=p.replace(/^\//,"").split("/");A="/"+S.replace(/^\//,"").split("/").slice(M.length).join("/")}let w=hE(e,{pathname:A});rr(g||w!=null,`No routes matched location "${b.pathname}${b.search}${b.hash}" `),rr(w==null||w[w.length-1].route.element!==void 0||w[w.length-1].route.Component!==void 0||w[w.length-1].route.lazy!==void 0,`Matched leaf route at location "${b.pathname}${b.search}${b.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let j=R_(w&&w.map(M=>Object.assign({},M,{params:Object.assign({},d,M.params),pathname:Br([p,u.encodeLocation?u.encodeLocation(M.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathname]),pathnameBase:M.pathnameBase==="/"?p:Br([p,u.encodeLocation?u.encodeLocation(M.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathnameBase])})),s,n,r,o);return t&&j?x.createElement(wu.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...b},navigationType:"POP"}},j):j}function __(){let e=B_(),t=E_(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r="rgba(200,200,200, 0.5)",o={padding:"0.5rem",backgroundColor:r},u={padding:"2px 4px",backgroundColor:r},s=null;return s=x.createElement(x.Fragment,null,x.createElement("p",null,"💿 Hey developer 👋"),x.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",x.createElement("code",{style:u},"ErrorBoundary")," or"," ",x.createElement("code",{style:u},"errorElement")," prop on your route.")),x.createElement(x.Fragment,null,x.createElement("h2",null,"Unexpected Application Error!"),x.createElement("h3",{style:{fontStyle:"italic"}},t),n?x.createElement("pre",{style:o},n):null,s)}var D_=x.createElement(__,null),z_=class extends x.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.unstable_onError&&this.props.unstable_onError(e,t)}render(){return this.state.error!==void 0?x.createElement(yr.Provider,{value:this.props.routeContext},x.createElement(fv.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function P_({routeContext:e,match:t,children:n}){let r=x.useContext(Ro);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),x.createElement(yr.Provider,{value:e},n)}function R_(e,t=[],n=null,r=null,o=null){if(e==null){if(!n)return null;if(n.errors)e=n.matches;else if(t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let u=e,s=n?.errors;if(s!=null){let h=u.findIndex(p=>p.route.id&&s?.[p.route.id]!==void 0);ot(h>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(s).join(",")}`),u=u.slice(0,Math.min(u.length,h+1))}let f=!1,d=-1;if(n)for(let h=0;h<u.length;h++){let p=u[h];if((p.route.HydrateFallback||p.route.hydrateFallbackElement)&&(d=h),p.route.id){let{loaderData:g,errors:y}=n,b=p.route.loader&&!g.hasOwnProperty(p.route.id)&&(!y||y[p.route.id]===void 0);if(p.route.lazy||b){f=!0,d>=0?u=u.slice(0,d+1):u=[u[0]];break}}}return u.reduceRight((h,p,g)=>{let y,b=!1,S=null,A=null;n&&(y=s&&p.route.id?s[p.route.id]:void 0,S=p.route.errorElement||D_,f&&(d<0&&g===0?(SE("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),b=!0,A=null):d===g&&(b=!0,A=p.route.hydrateFallbackElement||null)));let w=t.concat(u.slice(0,g+1)),j=()=>{let M;return y?M=S:b?M=A:p.route.Component?M=x.createElement(p.route.Component,null):p.route.element?M=p.route.element:M=h,x.createElement(P_,{match:p,routeContext:{outlet:h,matches:w,isDataRoute:n!=null},children:M})};return n&&(p.route.ErrorBoundary||p.route.errorElement||g===0)?x.createElement(z_,{location:n.location,revalidation:n.revalidation,component:S,error:y,children:j(),routeContext:{outlet:null,matches:w,isDataRoute:!0},unstable_onError:r}):j()},null)}function dv(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function N_(e){let t=x.useContext(Ro);return ot(t,dv(e)),t}function L_(e){let t=x.useContext(yf);return ot(t,dv(e)),t}function $_(e){let t=x.useContext(yr);return ot(t,dv(e)),t}function hv(e){let t=$_(e),n=t.matches[t.matches.length-1];return ot(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function U_(){return hv("useRouteId")}function B_(){let e=x.useContext(fv),t=L_("useRouteError"),n=hv("useRouteError");return e!==void 0?e:t.errors?.[n]}function q_(){let{router:e}=N_("useNavigate"),t=hv("useNavigate"),n=x.useRef(!1);return bE(()=>{n.current=!0}),x.useCallback(async(o,u={})=>{rr(n.current,yE),n.current&&(typeof o=="number"?e.navigate(o):await e.navigate(o,{fromRouteId:t,...u}))},[e,t])}var aw={};function SE(e,t,n){!t&&!aw[e]&&(aw[e]=!0,rr(!1,n))}x.memo(I_);function I_({routes:e,future:t,state:n,unstable_onError:r}){return wE(e,void 0,n,r,t)}function H_({to:e,replace:t,state:n,relative:r}){ot(No(),"<Navigate> may be used only in the context of a <Router> component.");let{static:o}=x.useContext(ir);rr(!o,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:u}=x.useContext(yr),{pathname:s}=La(),f=xE(),d=cv(e,sv(u),s,r==="path"),h=JSON.stringify(d);return x.useEffect(()=>{f(JSON.parse(h),{replace:t,state:n,relative:r})},[f,h,r,t,n]),null}function ug(e){ot(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Y_({basename:e="/",children:t=null,location:n,navigationType:r="POP",navigator:o,static:u=!1}){ot(!No(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let s=e.replace(/^\/*/,"/"),f=x.useMemo(()=>({basename:s,navigator:o,static:u,future:{}}),[s,o,u]);typeof n=="string"&&(n=Po(n));let{pathname:d="/",search:h="",hash:p="",state:g=null,key:y="default"}=n,b=x.useMemo(()=>{let S=Gr(d,s);return S==null?null:{location:{pathname:S,search:h,hash:p,state:g,key:y},navigationType:r}},[s,d,h,p,g,y,r]);return rr(b!=null,`<Router basename="${s}"> is not able to match the URL "${d}${h}${p}" because it does not start with the basename, so the <Router> won't render anything.`),b==null?null:x.createElement(ir.Provider,{value:f},x.createElement(wu.Provider,{children:t,value:b}))}function G_({children:e,location:t}){return k_(sg(e),t)}function sg(e,t=[]){let n=[];return x.Children.forEach(e,(r,o)=>{if(!x.isValidElement(r))return;let u=[...t,o];if(r.type===x.Fragment){n.push.apply(n,sg(r.props.children,u));return}ot(r.type===ug,`[${typeof r.type=="string"?r.type:r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),ot(!r.props.index||!r.props.children,"An index route cannot have child routes.");let s={id:r.props.id||u.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,middleware:r.props.middleware,loader:r.props.loader,action:r.props.action,hydrateFallbackElement:r.props.hydrateFallbackElement,HydrateFallback:r.props.HydrateFallback,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.hasErrorBoundary===!0||r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(s.children=sg(r.props.children,u)),n.push(s)}),n}var Ec="get",Oc="application/x-www-form-urlencoded";function bf(e){return e!=null&&typeof e.tagName=="string"}function K_(e){return bf(e)&&e.tagName.toLowerCase()==="button"}function X_(e){return bf(e)&&e.tagName.toLowerCase()==="form"}function V_(e){return bf(e)&&e.tagName.toLowerCase()==="input"}function Z_(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Q_(e,t){return e.button===0&&(!t||t==="_self")&&!Z_(e)}var Qs=null;function F_(){if(Qs===null)try{new FormData(document.createElement("form"),0),Qs=!1}catch{Qs=!0}return Qs}var W_=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function bp(e){return e!=null&&!W_.has(e)?(rr(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Oc}"`),null):e}function J_(e,t){let n,r,o,u,s;if(X_(e)){let f=e.getAttribute("action");r=f?Gr(f,t):null,n=e.getAttribute("method")||Ec,o=bp(e.getAttribute("enctype"))||Oc,u=new FormData(e)}else if(K_(e)||V_(e)&&(e.type==="submit"||e.type==="image")){let f=e.form;if(f==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let d=e.getAttribute("formaction")||f.getAttribute("action");if(r=d?Gr(d,t):null,n=e.getAttribute("formmethod")||f.getAttribute("method")||Ec,o=bp(e.getAttribute("formenctype"))||bp(f.getAttribute("enctype"))||Oc,u=new FormData(f,e),!F_()){let{name:h,type:p,value:g}=e;if(p==="image"){let y=h?`${h}.`:"";u.append(`${y}x`,"0"),u.append(`${y}y`,"0")}else h&&u.append(h,g)}}else{if(bf(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');n=Ec,r=null,o=Oc,s=e}return u&&o==="text/plain"&&(s=u,u=void 0),{action:r,method:n.toLowerCase(),encType:o,formData:u,body:s}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function pv(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function e3(e,t,n){let r=typeof e=="string"?new URL(e,typeof window>"u"?"server://singlefetch/":window.location.origin):e;return r.pathname==="/"?r.pathname=`_root.${n}`:t&&Gr(r.pathname,t)==="/"?r.pathname=`${t.replace(/\/$/,"")}/_root.${n}`:r.pathname=`${r.pathname.replace(/\/$/,"")}.${n}`,r}async function t3(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch{return window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function n3(e){return e==null?!1:e.href==null?e.rel==="preload"&&typeof e.imageSrcSet=="string"&&typeof e.imageSizes=="string":typeof e.rel=="string"&&typeof e.href=="string"}async function r3(e,t,n){let r=await Promise.all(e.map(async o=>{let u=t.routes[o.route.id];if(u){let s=await t3(u,n);return s.links?s.links():[]}return[]}));return l3(r.flat(1).filter(n3).filter(o=>o.rel==="stylesheet"||o.rel==="preload").map(o=>o.rel==="stylesheet"?{...o,rel:"prefetch",as:"style"}:{...o,rel:"prefetch"}))}function iw(e,t,n,r,o,u){let s=(d,h)=>n[h]?d.route.id!==n[h].route.id:!0,f=(d,h)=>n[h].pathname!==d.pathname||n[h].route.path?.endsWith("*")&&n[h].params["*"]!==d.params["*"];return u==="assets"?t.filter((d,h)=>s(d,h)||f(d,h)):u==="data"?t.filter((d,h)=>{let p=r.routes[d.route.id];if(!p||!p.hasLoader)return!1;if(s(d,h)||f(d,h))return!0;if(d.route.shouldRevalidate){let g=d.route.shouldRevalidate({currentUrl:new URL(o.pathname+o.search+o.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:d.params,defaultShouldRevalidate:!0});if(typeof g=="boolean")return g}return!0}):[]}function a3(e,t,{includeHydrateFallback:n}={}){return i3(e.map(r=>{let o=t.routes[r.route.id];if(!o)return[];let u=[o.module];return o.clientActionModule&&(u=u.concat(o.clientActionModule)),o.clientLoaderModule&&(u=u.concat(o.clientLoaderModule)),n&&o.hydrateFallbackModule&&(u=u.concat(o.hydrateFallbackModule)),o.imports&&(u=u.concat(o.imports)),u}).flat(1))}function i3(e){return[...new Set(e)]}function o3(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function l3(e,t){let n=new Set;return new Set(t),e.reduce((r,o)=>{let u=JSON.stringify(o3(o));return n.has(u)||(n.add(u),r.push({key:u,link:o})),r},[])}function AE(){let e=x.useContext(Ro);return pv(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}function u3(){let e=x.useContext(yf);return pv(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}var mv=x.createContext(void 0);mv.displayName="FrameworkContext";function EE(){let e=x.useContext(mv);return pv(e,"You must render this element inside a <HydratedRouter> element"),e}function s3(e,t){let n=x.useContext(mv),[r,o]=x.useState(!1),[u,s]=x.useState(!1),{onFocus:f,onBlur:d,onMouseEnter:h,onMouseLeave:p,onTouchStart:g}=t,y=x.useRef(null);x.useEffect(()=>{if(e==="render"&&s(!0),e==="viewport"){let A=j=>{j.forEach(M=>{s(M.isIntersecting)})},w=new IntersectionObserver(A,{threshold:.5});return y.current&&w.observe(y.current),()=>{w.disconnect()}}},[e]),x.useEffect(()=>{if(r){let A=setTimeout(()=>{s(!0)},100);return()=>{clearTimeout(A)}}},[r]);let b=()=>{o(!0)},S=()=>{o(!1),s(!1)};return n?e!=="intent"?[u,y,{}]:[u,y,{onFocus:Xl(f,b),onBlur:Xl(d,S),onMouseEnter:Xl(h,b),onMouseLeave:Xl(p,S),onTouchStart:Xl(g,b)}]:[!1,y,{}]}function Xl(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function c3({page:e,...t}){let{router:n}=AE(),r=x.useMemo(()=>hE(n.routes,e,n.basename),[n.routes,e,n.basename]);return r?x.createElement(d3,{page:e,matches:r,...t}):null}function f3(e){let{manifest:t,routeModules:n}=EE(),[r,o]=x.useState([]);return x.useEffect(()=>{let u=!1;return r3(e,t,n).then(s=>{u||o(s)}),()=>{u=!0}},[e,t,n]),r}function d3({page:e,matches:t,...n}){let r=La(),{manifest:o,routeModules:u}=EE(),{basename:s}=AE(),{loaderData:f,matches:d}=u3(),h=x.useMemo(()=>iw(e,t,d,o,r,"data"),[e,t,d,o,r]),p=x.useMemo(()=>iw(e,t,d,o,r,"assets"),[e,t,d,o,r]),g=x.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let S=new Set,A=!1;if(t.forEach(j=>{let M=o.routes[j.route.id];!M||!M.hasLoader||(!h.some(k=>k.route.id===j.route.id)&&j.route.id in f&&u[j.route.id]?.shouldRevalidate||M.hasClientLoader?A=!0:S.add(j.route.id))}),S.size===0)return[];let w=e3(e,s,"data");return A&&S.size>0&&w.searchParams.set("_routes",t.filter(j=>S.has(j.route.id)).map(j=>j.route.id).join(",")),[w.pathname+w.search]},[s,f,r,o,h,t,e,u]),y=x.useMemo(()=>a3(p,o),[p,o]),b=f3(p);return x.createElement(x.Fragment,null,g.map(S=>x.createElement("link",{key:S,rel:"prefetch",as:"fetch",href:S,...n})),y.map(S=>x.createElement("link",{key:S,rel:"modulepreload",href:S,...n})),b.map(({key:S,link:A})=>x.createElement("link",{key:S,nonce:n.nonce,...A})))}function h3(...e){return t=>{e.forEach(n=>{typeof n=="function"?n(t):n!=null&&(n.current=t)})}}var OE=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{OE&&(window.__reactRouterVersion="7.9.4")}catch{}function p3({basename:e,children:t,window:n}){let r=x.useRef();r.current==null&&(r.current=t_({window:n,v5Compat:!0}));let o=r.current,[u,s]=x.useState({action:o.action,location:o.location}),f=x.useCallback(d=>{x.startTransition(()=>s(d))},[s]);return x.useLayoutEffect(()=>o.listen(f),[o,f]),x.createElement(Y_,{basename:e,children:t,location:u.location,navigationType:u.action,navigator:o})}var TE=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,jE=x.forwardRef(function({onClick:t,discover:n="render",prefetch:r="none",relative:o,reloadDocument:u,replace:s,state:f,target:d,to:h,preventScrollReset:p,viewTransition:g,...y},b){let{basename:S}=x.useContext(ir),A=typeof h=="string"&&TE.test(h),w,j=!1;if(typeof h=="string"&&A&&(w=h,OE))try{let W=new URL(window.location.href),le=h.startsWith("//")?new URL(W.protocol+h):new URL(h),te=Gr(le.pathname,S);le.origin===W.origin&&te!=null?h=te+le.search+le.hash:j=!0}catch{rr(!1,`<Link to="${h}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let M=C_(h,{relative:o}),[k,P,D]=s3(r,y),L=y3(h,{replace:s,state:f,target:d,preventScrollReset:p,relative:o,viewTransition:g});function Y(W){t&&t(W),W.defaultPrevented||L(W)}let Q=x.createElement("a",{...y,...D,href:w||M,onClick:j||u?t:Y,ref:h3(b,P),target:d,"data-discover":!A&&n==="render"?"true":void 0});return k&&!A?x.createElement(x.Fragment,null,Q,x.createElement(c3,{page:M})):Q});jE.displayName="Link";var m3=x.forwardRef(function({"aria-current":t="page",caseSensitive:n=!1,className:r="",end:o=!1,style:u,to:s,viewTransition:f,children:d,...h},p){let g=Su(s,{relative:h.relative}),y=La(),b=x.useContext(yf),{navigator:S,basename:A}=x.useContext(ir),w=b!=null&&A3(g)&&f===!0,j=S.encodeLocation?S.encodeLocation(g).pathname:g.pathname,M=y.pathname,k=b&&b.navigation&&b.navigation.location?b.navigation.location.pathname:null;n||(M=M.toLowerCase(),k=k?k.toLowerCase():null,j=j.toLowerCase()),k&&A&&(k=Gr(k,A)||k);const P=j!=="/"&&j.endsWith("/")?j.length-1:j.length;let D=M===j||!o&&M.startsWith(j)&&M.charAt(P)==="/",L=k!=null&&(k===j||!o&&k.startsWith(j)&&k.charAt(j.length)==="/"),Y={isActive:D,isPending:L,isTransitioning:w},Q=D?t:void 0,W;typeof r=="function"?W=r(Y):W=[r,D?"active":null,L?"pending":null,w?"transitioning":null].filter(Boolean).join(" ");let le=typeof u=="function"?u(Y):u;return x.createElement(jE,{...h,"aria-current":Q,className:W,ref:p,style:le,to:s,viewTransition:f},typeof d=="function"?d(Y):d)});m3.displayName="NavLink";var g3=x.forwardRef(({discover:e="render",fetcherKey:t,navigate:n,reloadDocument:r,replace:o,state:u,method:s=Ec,action:f,onSubmit:d,relative:h,preventScrollReset:p,viewTransition:g,...y},b)=>{let S=w3(),A=S3(f,{relative:h}),w=s.toLowerCase()==="get"?"get":"post",j=typeof f=="string"&&TE.test(f),M=k=>{if(d&&d(k),k.defaultPrevented)return;k.preventDefault();let P=k.nativeEvent.submitter,D=P?.getAttribute("formmethod")||s;S(P||k.currentTarget,{fetcherKey:t,method:D,navigate:n,replace:o,state:u,relative:h,preventScrollReset:p,viewTransition:g})};return x.createElement("form",{ref:b,method:w,action:A,onSubmit:r?d:M,...y,"data-discover":!j&&e==="render"?"true":void 0})});g3.displayName="Form";function v3(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function CE(e){let t=x.useContext(Ro);return ot(t,v3(e)),t}function y3(e,{target:t,replace:n,state:r,preventScrollReset:o,relative:u,viewTransition:s}={}){let f=xE(),d=La(),h=Su(e,{relative:u});return x.useCallback(p=>{if(Q_(p,t)){p.preventDefault();let g=n!==void 0?n:su(d)===su(h);f(e,{replace:g,state:r,preventScrollReset:o,relative:u,viewTransition:s})}},[d,f,h,n,r,t,e,o,u,s])}var b3=0,x3=()=>`__${String(++b3)}__`;function w3(){let{router:e}=CE("useSubmit"),{basename:t}=x.useContext(ir),n=U_();return x.useCallback(async(r,o={})=>{let{action:u,method:s,encType:f,formData:d,body:h}=J_(r,t);if(o.navigate===!1){let p=o.fetcherKey||x3();await e.fetch(p,n,o.action||u,{preventScrollReset:o.preventScrollReset,formData:d,body:h,formMethod:o.method||s,formEncType:o.encType||f,flushSync:o.flushSync})}else await e.navigate(o.action||u,{preventScrollReset:o.preventScrollReset,formData:d,body:h,formMethod:o.method||s,formEncType:o.encType||f,replace:o.replace,state:o.state,fromRouteId:n,flushSync:o.flushSync,viewTransition:o.viewTransition})},[e,t,n])}function S3(e,{relative:t}={}){let{basename:n}=x.useContext(ir),r=x.useContext(yr);ot(r,"useFormAction must be used inside a RouteContext");let[o]=r.matches.slice(-1),u={...Su(e||".",{relative:t})},s=La();if(e==null){u.search=s.search;let f=new URLSearchParams(u.search),d=f.getAll("index");if(d.some(p=>p==="")){f.delete("index"),d.filter(g=>g).forEach(g=>f.append("index",g));let p=f.toString();u.search=p?`?${p}`:""}}return(!e||e===".")&&o.route.index&&(u.search=u.search?u.search.replace(/^\?/,"?index&"):"?index"),n!=="/"&&(u.pathname=u.pathname==="/"?n:Br([n,u.pathname])),su(u)}function A3(e,{relative:t}={}){let n=x.useContext(vE);ot(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=CE("useViewTransitionState"),o=Su(e,{relative:t});if(!n.isTransitioning)return!1;let u=Gr(n.currentLocation.pathname,r)||n.currentLocation.pathname,s=Gr(n.nextLocation.pathname,r)||n.nextLocation.pathname;return kc(o.pathname,s)!=null||kc(o.pathname,u)!=null}var E3=cE();const O3=T.div`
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
`,T3=T.svg`
  cursor: crosshair;
  user-select: none;
  border: none;
  background: #f8f9fa;
  width: 100%;
  height: 100%;
`,Vl=T.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`,j3=T.circle`
  stroke: ${e=>e.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${e=>e.$isX?"#ff0000":"#ff6b6b"};
  opacity: 0.9;
`,C3=T.text`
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
`,M3=T.circle`
  fill: none;
  stroke: ${Oo.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`,k3=({size:e,arrows:t,onTargetClick:n,width:r=300,height:o=300,showNumbers:u=!0,expansionFactor:s=1.5,"data-testid":f})=>{const d=lu[e],h=r*s,p=o*s,g=h/2,y=p/2,b=r/d.totalDiameter,S=w=>{const j=w.currentTarget,M=j.getScreenCTM();if(!M)return;const k=j.createSVGPoint();k.x=w.clientX,k.y=w.clientY;const{x:P,y:D}=k.matrixTransform(M.inverse());!Number.isFinite(P)||!Number.isFinite(D)||P<0||D<0||P>h||D>p||n(P,D)},A=[...d.rings].sort((w,j)=>j.outerRadius-w.outerRadius);return E.jsx(O3,{"data-testid":f,children:E.jsxs(T3,{width:h,height:p,viewBox:`0 0 ${h} ${p}`,onClick:S,children:[E.jsx("circle",{cx:g,cy:y,r:d.totalDiameter/2*b,fill:"#ffffff"}),A.map(w=>E.jsx("g",{children:E.jsx("circle",{cx:g,cy:y,r:w.outerRadius*b,fill:w.color,stroke:Oo.RING_LINE,strokeWidth:w.ring%2===1?2:1})},w.ring)),E.jsx(M3,{cx:g,cy:y,r:d.xRingRadius*b}),u&&d.rings.map(w=>{const j=(w.innerRadius+w.outerRadius)/2*b,M=w.color===Oo.WHITE?"#000000":"#ffffff",k=14;return E.jsxs("g",{children:[E.jsx(Vl,{x:g,y:y-j,fontSize:k,fill:M,children:w.score}),E.jsx(Vl,{x:g,y:y+j,fontSize:k,fill:M,children:w.score}),E.jsx(Vl,{x:g-j,y,fontSize:k,fill:M,children:w.score}),E.jsx(Vl,{x:g+j,y,fontSize:k,fill:M,children:w.score})]},`text-${w.ring}`)}),E.jsx(Vl,{x:g,y,fontSize:12,fill:"#000000",fontWeight:"bold",children:"X"}),t.map(w=>{const j=fE(w.x,w.y,r,o,e),M=j.x+(h-r)/2,k=j.y+(p-o)/2;return E.jsxs("g",{"data-arrow":"true",children:[E.jsx(j3,{cx:M,cy:k,r:6,$isX:w.isX,"data-arrow":"true"}),E.jsx(C3,{x:M,y:k,children:w.isX?"X":w.score})]},w.id)})]})})},_3=T.div`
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
`,D3=T.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  text-align: center;
`,z3=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: 8px;
  margin-bottom: 0;
`,po=T.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`,mo=T.div`
  font-size: 10px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 2px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,go=T.div`
  font-size: ${e=>{switch(e.$size){case"small":return"12px";case"large":return"20px";default:return"16px"}}};
  font-weight: 700;
  color: ${e=>e.$color||"#1f2937"};
  line-height: 1.2;
`,P3=({session:e})=>E.jsxs(_3,{children:[E.jsx(D3,{children:"Session Statistics"}),E.jsxs(z3,{children:[E.jsxs(po,{children:[E.jsx(mo,{children:"Total Score"}),E.jsx(go,{$color:"#1f2937","data-testid":"current-score",children:e.totalScore})]}),E.jsxs(po,{children:[E.jsx(mo,{children:"Average"}),E.jsx(go,{$color:"#10b981",children:e.average.toFixed(1)})]}),E.jsxs(po,{children:[E.jsx(mo,{children:"X-Count"}),E.jsx(go,{$color:"#ef4444",children:e.xCount})]}),E.jsxs(po,{children:[E.jsx(mo,{children:"10-Count"}),E.jsx(go,{$color:"#3b82f6",children:e.tenCount})]}),E.jsxs(po,{children:[E.jsx(mo,{children:"Arrows"}),E.jsx(go,{children:e.arrowCount})]}),E.jsxs(po,{children:[E.jsx(mo,{children:"Ends"}),E.jsx(go,{children:e.ends.length})]})]})]}),_c=[{value:10,label:"10m"},{value:18,label:"18m"},{value:20,label:"20m"},{value:30,label:"30m"},{value:40,label:"40m"},{value:50,label:"50m"},{value:60,label:"60m"},{value:70,label:"70m"},{value:90,label:"90m"}];_c.map(e=>e.label);const ME={bowType:"recurve",targetSize:"122cm"},xf={displayName:{minLength:2,maxLength:50,pattern:/^[a-zA-Z0-9\s\-']*$/,messages:{invalid:"Display name can only contain letters, numbers, spaces, hyphens, and apostrophes",tooShort:"Display name must be at least 2 characters",tooLong:"Display name must be no more than 50 characters"}}},R3=ME.bowType,N3=_c.find(e=>e.label==="18m")||_c[1],L3=ME.targetSize,xp={defaultBowType:R3,defaultDistance:N3,defaultTargetSize:L3},$3=xf.displayName.minLength,wo=xf.displayName.maxLength,U3=xf.displayName.pattern,Fs={displayName:xf.displayName.messages},B3="modulepreload",q3=function(e){return"/archery/"+e},ow={},kE=function(t,n,r){let o=Promise.resolve();if(n&&n.length>0){let d=function(h){return Promise.all(h.map(p=>Promise.resolve(p).then(g=>({status:"fulfilled",value:g}),g=>({status:"rejected",reason:g}))))};document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),f=s?.nonce||s?.getAttribute("nonce");o=d(n.map(h=>{if(h=q3(h),h in ow)return;ow[h]=!0;const p=h.endsWith(".css"),g=p?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${g}`))return;const y=document.createElement("link");if(y.rel=p?"stylesheet":B3,p||(y.as="script"),y.crossOrigin="",y.href=h,f&&y.setAttribute("nonce",f),document.head.appendChild(y),p)return new Promise((b,S)=>{y.addEventListener("load",b),y.addEventListener("error",()=>S(new Error(`Unable to preload CSS for ${h}`)))})}))}function u(s){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=s,window.dispatchEvent(f),!f.defaultPrevented)throw s}return o.then(s=>{for(const f of s||[])f.status==="rejected"&&u(f.reason);return t().catch(u)})};class Dc extends Error{constructor(n,r){super(n);ct(this,"status");this.name="ApiRequestError",this.status=r}}const gv=!0;function vv(e){if(e.length===0)return{x:0,y:0};const t=e.reduce((r,o)=>r+o.x,0),n=e.reduce((r,o)=>r+o.y,0);return{x:t/e.length,y:n/e.length}}function I3(e){if(e.length===0||e.length===1)return 0;const t=vv(e),n=e.map(o=>{const u=o.x-t.x,s=o.y-t.y;return Math.sqrt(u*u+s*s)});return n.reduce((o,u)=>o+u,0)/n.length}const H3=Math.sqrt(4*Math.LN2/Math.PI);function Y3(e){return e*H3}function G3(e){if(e.length===0||e.length===1)return 0;const t=vv(e),r=e.map(o=>{const u=o.x-t.x,s=o.y-t.y;return u*u+s*s}).reduce((o,u)=>o+u,0)/e.length;return Math.sqrt(r)}function K3(e){if(e.length<2)return 0;let t=0;for(let n=0;n<e.length;n++)for(let r=n+1;r<e.length;r++){const o=e[n].x-e[r].x,u=e[n].y-e[r].y,s=Math.sqrt(o*o+u*u);t=Math.max(t,s)}return t}function lw(e){const t=vv(e),n=I3(e);return{meanRadius:n,cep:Y3(n),radialStdDev:G3(e),extremeSpread:K3(e),centroid:t,arrowCount:e.length}}function uw(e,t,n){if(n<3)return"insufficient-data";const o=parseInt(t.replace("cm",""))/40,u={excellent:3*o,good:5*o,fair:8*o};return e<=u.excellent?"excellent":e<=u.good?"good":e<=u.fair?"fair":"needs-work"}function X3(e){if(e.length===0)return{endScores:[],mean:0,stdDev:0,min:0,max:0,coefficientOfVariation:0};const t=e.map(f=>f.endTotal),n=t.reduce((f,d)=>f+d,0)/t.length,o=t.map(f=>Math.pow(f-n,2)).reduce((f,d)=>f+d,0)/t.length,u=Math.sqrt(o),s=n!==0?u/n*100:0;return{endScores:t,mean:n,stdDev:u,min:Math.min(...t),max:Math.max(...t),coefficientOfVariation:s}}function V3(e){if(e.length===0)return{totalSessions:0,totalArrows:0,totalScore:0,averagePerArrow:0,xCountTotal:0,xRate:0,tenCountTotal:0,tenRate:0};const t=e.reduce((u,s)=>u+s.arrowCount,0),n=e.reduce((u,s)=>u+s.totalScore,0),r=e.reduce((u,s)=>u+s.xCount,0),o=e.reduce((u,s)=>u+s.tenCount,0);return{totalSessions:e.length,totalArrows:t,totalScore:n,averagePerArrow:t>0?n/t:0,xCountTotal:r,xRate:t>0?r/t*100:0,tenCountTotal:o,tenRate:t>0?o/t*100:0}}class Ln extends Error{constructor(n,r){super(n);ct(this,"status");this.name="LocalBackendError",this.status=r}}function _E(){return{user:null,sessions:[],ends:[],arrows:[],seq:1}}function Z3(e){return{async load(){return e?cg(e):_E()},async commit(){}}}function cg(e){return{user:e.user?{...e.user}:null,sessions:e.sessions.map(t=>({...t})),ends:e.ends.map(t=>({...t})),arrows:e.arrows.map(t=>({...t})),seq:e.seq}}function DE(e){return{value:parseInt(e.replace(/[^0-9]/g,"")),label:e}}function fg(e){return{id:e.id,x:parseFloat(String(e.x_coord)),y:parseFloat(String(e.y_coord)),score:e.score,isX:!!e.is_x_ring,isMiss:!!e.is_miss,timestamp:parseInt(String(e.hit_timestamp),10)}}function au(e,t){return{id:e.id,endNumber:e.end_number,arrows:t.map(fg),numArrows:e.num_arrows,endTotal:e.end_total,targetSize:e.target_size,distance:DE(e.distance),bowType:e.bow_type}}function vo(e,t=[]){return{id:e.id,startTime:e.start_time,endTime:e.end_time?e.end_time:0,ends:t.map(n=>au(n.end,n.arrows)),totalScore:e.total_score,arrowCount:e.arrow_count,xCount:e.x_count,tenCount:e.ten_count,average:e.average,isComplete:!!e.is_complete}}function sw(e){return{displayName:e.display_name,defaultBowType:e.default_bow_type,defaultDistance:DE(e.default_distance),defaultTargetSize:e.default_target_size,createdAt:e.created_at,updatedAt:e.updated_at}}function cw(e,t){return e.created_at-t.created_at||e.seq-t.seq}class Q3{constructor(t){ct(this,"store");ct(this,"newId");ct(this,"now");ct(this,"data",null);ct(this,"loading",null);ct(this,"commitChain",Promise.resolve());this.store=t.store,this.newId=t.newId,this.now=t.now??(()=>Date.now())}async db(){return this.data?this.data:(this.loading||(this.loading=this.store.load().then(t=>(this.data=t,t))),this.loading)}commit(t){if(t.length===0)return this.commitChain;const n=this.commitChain.catch(()=>{}).then(()=>this.store.commit(t));return this.commitChain=n,n}nextSeq(t,n){const r=t.seq;t.seq+=1;const o=n[n.length-1];return o&&o.kind==="seq"?o.value=t.seq:n.push({kind:"seq",value:t.seq}),r}ensureUser(t,n){if(t.user)return t.user;const r=this.now();return t.user={id:this.newId(),display_name:"",default_bow_type:"recurve",default_distance:"18m",default_target_size:"40cm",created_at:r,updated_at:r},n.push({kind:"user",row:{...t.user}}),t.user}findSession(t,n){return t.sessions.find(r=>r.id===n)??null}endsOf(t,n){return t.ends.filter(r=>r.session_id===n).sort((r,o)=>r.end_number-o.end_number||r.seq-o.seq)}arrowsOf(t,n){return t.arrows.filter(r=>r.end_id===n).sort(cw)}details(t,n){return this.endsOf(t,n.id).map(r=>({end:r,arrows:this.arrowsOf(t,r.id)}))}createSessionRow(t,n){const r=this.now(),o={id:this.newId(),start_time:r,end_time:null,total_score:0,arrow_count:0,x_count:0,ten_count:0,average:0,is_complete:!1,created_at:r,seq:this.nextSeq(t,n)};return t.sessions.push(o),n.push({kind:"put",table:"sessions",row:{...o}}),o}createEndRow(t,n,r){const o={id:this.newId(),...r,end_total:0,num_arrows:0,created_at:this.now(),seq:this.nextSeq(t,n)};return t.ends.push(o),n.push({kind:"put",table:"ends",row:{...o}}),o}applyArrowToTotals(t,n,r,o,u){r.end_total=this.arrowsOf(t,r.id).reduce((f,d)=>f+d.score,0),n.push({kind:"put",table:"ends",row:{...r}});const s=this.findSession(t,r.session_id);s&&(s.total_score+=u*o.score,s.arrow_count+=u,s.x_count+=o.is_x_ring?u:0,s.ten_count+=o.score===10?u:0,s.arrow_count>0&&(s.average=s.total_score/s.arrow_count),n.push({kind:"put",table:"sessions",row:{...s}}))}deleteEndCascade(t,n,r){for(const o of t.arrows.filter(u=>u.end_id===r))n.push({kind:"delete",table:"arrows",id:o.id});t.arrows=t.arrows.filter(o=>o.end_id!==r),t.ends=t.ends.filter(o=>o.id!==r),n.push({kind:"delete",table:"ends",id:r})}async exportData(){return cg(await this.db())}async replaceData(t){const n=await this.db(),r=[];for(const u of n.sessions)r.push({kind:"delete",table:"sessions",id:u.id});for(const u of n.ends)r.push({kind:"delete",table:"ends",id:u.id});for(const u of n.arrows)r.push({kind:"delete",table:"arrows",id:u.id});const o=cg(t);o.user&&r.push({kind:"user",row:{...o.user}});for(const u of o.sessions)r.push({kind:"put",table:"sessions",row:{...u}});for(const u of o.ends)r.push({kind:"put",table:"ends",row:{...u}});for(const u of o.arrows)r.push({kind:"put",table:"arrows",row:{...u}});r.push({kind:"seq",value:o.seq}),n.user=o.user??n.user,n.sessions=o.sessions,n.ends=o.ends,n.arrows=o.arrows,n.seq=o.seq,await this.commit(r)}async getProfile(){const t=await this.db(),n=[],r=this.ensureUser(t,n);return await this.commit(n),sw(r)}async createOrUpdateProfile(t){const n=await this.db(),r=[],o=this.ensureUser(n,r);return o.display_name=t.displayName,o.default_bow_type=t.defaultBowType,o.default_distance=t.defaultDistance.label,o.default_target_size=t.defaultTargetSize,o.updated_at=this.now(),r.push({kind:"user",row:{...o}}),await this.commit(r),sw(o)}async deleteProfile(){const t=await this.db(),n=[],r=this.ensureUser(t,n);r.display_name="",r.default_bow_type="recurve",r.default_distance="18m",r.default_target_size="40cm",r.updated_at=this.now(),n.push({kind:"user",row:{...r}}),await this.commit(n)}async createInitialSession(t={}){const n=await this.db(),r=[],o=this.ensureUser(n,r);(t.bowType||t.distance||t.targetSize)&&(t.bowType&&(o.default_bow_type=t.bowType),t.distance?.label&&(o.default_distance=t.distance.label),t.targetSize&&(o.default_target_size=t.targetSize),o.updated_at=this.now(),r.push({kind:"user",row:{...o}}));const u=t.targetSize||o.default_target_size||"40cm",s=t.bowType||o.default_bow_type||"recurve",f=t.distance?.label||o.default_distance||"18m",d=this.createSessionRow(n,r),h=this.createEndRow(n,r,{session_id:d.id,end_number:1,target_size:u,distance:f,bow_type:s});await this.commit(r);const p={id:o.id,displayName:o.display_name,defaultBowType:o.default_bow_type||"recurve",defaultDistance:{value:parseInt(o.default_distance?.replace(/[^0-9]/g,"")||"18"),label:o.default_distance||"18m"},defaultTargetSize:o.default_target_size||"40cm"};return{session:vo(d,[{end:h,arrows:[]}]),initialEnd:au(h,[]),user:p}}async getSessions(t={}){const n=await this.db(),r=Number(t.page)||1,o=Number(t.limit)||50,u=t.includeIncomplete!==!1,s=n.sessions.filter(d=>u||d.is_complete).sort((d,h)=>cw(h,d));return{sessions:s.slice((r-1)*o,r*o).map(d=>vo(d)),total:s.length,pagination:{page:r,limit:o,total:s.length,totalPages:Math.ceil(s.length/o)}}}async createSession(){const t=await this.db(),n=[];this.ensureUser(t,n);const r=this.createSessionRow(t,n);return await this.commit(n),vo(r)}async getSession(t){const n=await this.db(),r=this.findSession(n,t);if(!r)throw new Ln("Session not found",404);const o=vo(r,this.details(n,r)),u=o.ends.flatMap(p=>p.arrows),s=u.length>0?lw(u):null,f=o.ends[0]?.targetSize||"40cm",d=s?uw(s.meanRadius,f,u.length):null,h=o.ends.length>0?X3(o.ends):null;return{...o,groupingMetrics:s?{meanRadius:s.meanRadius,cep:s.cep,radialStdDev:s.radialStdDev,extremeSpread:s.extremeSpread,assessment:d}:null,endStats:h?{endScores:h.endScores,mean:h.mean,stdDev:h.stdDev,min:h.min,max:h.max,coefficientOfVariation:h.coefficientOfVariation}:null}}async updateSession(t,n){const r=await this.db(),o=this.findSession(r,t);if(!o)throw new Ln("Session not found",404);const u=[];if(n.endTime!==void 0&&(o.end_time=n.endTime),n.isComplete!==void 0&&(o.is_complete=n.isComplete,n.isComplete))for(const s of this.endsOf(r,t))r.arrows.some(f=>f.end_id===s.id)||this.deleteEndCascade(r,u,s.id);return u.push({kind:"put",table:"sessions",row:{...o}}),await this.commit(u),vo(o)}async deleteSession(t){const n=await this.db();if(!this.findSession(n,t))throw new Ln("Session not found",404);const r=[];for(const o of this.endsOf(n,t))this.deleteEndCascade(n,r,o.id);n.sessions=n.sessions.filter(o=>o.id!==t),r.push({kind:"delete",table:"sessions",id:t}),await this.commit(r)}async createEnd(t,n){const r=await this.db();if(!this.findSession(r,t))throw new Ln("Session not found",404);const o=this.endsOf(r,t),u=o.length+1;let s=n.targetSize||"40cm",f=n.distance||"18m",d=n.bowType||"recurve";const h=o[o.length-1];u>1&&h&&(s=n.targetSize||h.target_size,f=n.distance||h.distance,d=n.bowType||h.bow_type);const p=[],g=this.createEndRow(r,p,{session_id:t,end_number:u,target_size:s,distance:f,bow_type:d});return await this.commit(p),au(g,[])}async updateEnd(t,n,r){const o=await this.db(),u=this.findSession(o,t)?o.ends.find(s=>s.id===n&&s.session_id===t):void 0;if(!u)throw new Ln("End not found",404);return r.targetSize!==void 0&&(u.target_size=r.targetSize),r.distance!==void 0&&(u.distance=r.distance),r.bowType!==void 0&&(u.bow_type=r.bowType),await this.commit([{kind:"put",table:"ends",row:{...u}}]),au(u,[])}async finishEnd(t,n){const r=await this.db();if(!this.findSession(r,t))throw new Ln("Session not found",404);const o=r.ends.find(s=>s.id===n&&s.session_id===t);if(!o)throw new Ln("End not found",404);const u=this.arrowsOf(r,o.id);return o.num_arrows=u.length,await this.commit([{kind:"put",table:"ends",row:{...o}}]),au(o,u)}async getMetrics(t={}){const n=await this.db();let r=n.sessions.filter(y=>y.is_complete).sort((y,b)=>b.start_time-y.start_time||b.seq-y.seq);const{timeRangeType:o,timeRangeValue:u}=t;if(o&&u){const y=parseInt(String(u),10);if(o==="sessions")r=r.slice(0,y);else if(o==="days"){const b=this.now()-y*24*60*60*1e3;r=r.filter(S=>S.start_time>=b)}}else r=r.slice(0,10);const{bowType:s,distance:f,targetSize:d}=t,h=r.map(y=>{let b=this.details(n,y);return s&&s!=="all"&&(b=b.filter(S=>S.end.bow_type===s)),f&&f!=="all"&&(b=b.filter(S=>S.end.distance===f)),d&&d!=="all"&&(b=b.filter(S=>S.end.target_size===d)),{session:y,ends:b}}).filter(y=>y.ends.length>0),p=V3(h.map(y=>({totalScore:y.session.total_score,arrowCount:y.session.arrow_count,xCount:y.session.x_count,tenCount:y.session.ten_count}))),g={};for(const{session:y,ends:b}of h){const S=b.flatMap(A=>A.arrows.map(fg));if(S.length>0){const A=lw(S),w=b[0]?.end.target_size||"40cm";g[y.id]={sessionId:y.id,meanRadius:A.meanRadius,cep:A.cep,radialStdDev:A.radialStdDev,extremeSpread:A.extremeSpread,assessment:uw(A.meanRadius,w,S.length)}}}return{summary:p,sessions:h.map(y=>vo(y.session,y.ends)),groupingMetrics:g}}async addArrow(t,n){const r=await this.db(),o=r.ends.find(f=>f.id===t);if(!o||!this.findSession(r,o.session_id))throw new Ln("End not found",404);const u=[],s={id:this.newId(),end_id:t,x_coord:n.x,y_coord:n.y,score:n.score,is_x_ring:n.isX,is_miss:n.isMiss,hit_timestamp:n.timestamp,created_at:this.now(),seq:this.nextSeq(r,u)};return r.arrows.push(s),u.push({kind:"put",table:"arrows",row:{...s}}),this.applyArrowToTotals(r,u,o,s,1),await this.commit(u),fg(s)}async removeArrow(t){const n=await this.db(),r=n.arrows.find(s=>s.id===t),o=r?n.ends.find(s=>s.id===r.end_id):null;if(!r||!o||!this.findSession(n,o.session_id))throw new Ln("Arrow not found",404);const u=[];n.arrows=n.arrows.filter(s=>s.id!==t),u.push({kind:"delete",table:"arrows",id:t}),this.applyArrowToTotals(n,u,o,r,-1),await this.commit(u)}async removeLastArrow(t){const n=await this.db(),r=n.ends.find(s=>s.id===t);if(!r||!this.findSession(n,r.session_id))throw new Ln("End not found",404);const o=this.arrowsOf(n,t),u=o[o.length-1];if(!u)throw new Ln("No arrows to remove",404);await this.removeArrow(u.id)}}const F3="aircherlog-local",W3=1,dg=["sessions","ends","arrows"],Ca="meta",di="profilePicture";let Zl=null;function zc(){return Zl||(Zl=new Promise((e,t)=>{const n=indexedDB.open(F3,W3);n.onupgradeneeded=()=>{const r=n.result;for(const o of dg)r.objectStoreNames.contains(o)||r.createObjectStore(o,{keyPath:"id"});r.objectStoreNames.contains(Ca)||r.createObjectStore(Ca),r.objectStoreNames.contains(di)||r.createObjectStore(di)},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)}),Zl.catch(()=>{Zl=null})),Zl}function xo(e){return new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)})}function zE(e){return new Promise((t,n)=>{e.oncomplete=()=>t(),e.onerror=()=>n(e.error),e.onabort=()=>n(e.error??new Error("Transaction aborted"))})}const J3={async load(){const t=(await zc()).transaction([...dg,Ca],"readonly"),[n,r,o,u,s]=await Promise.all([xo(t.objectStore("sessions").getAll()),xo(t.objectStore("ends").getAll()),xo(t.objectStore("arrows").getAll()),xo(t.objectStore(Ca).get("user")),xo(t.objectStore(Ca).get("seq"))]),f=_E();return f.sessions=n,f.ends=r,f.arrows=o,f.user=u??null,f.seq=typeof s=="number"?s:1,f},async commit(e){const n=(await zc()).transaction([...dg,Ca],"readwrite");for(const r of e)r.kind==="user"?n.objectStore(Ca).put(r.row,"user"):r.kind==="seq"?n.objectStore(Ca).put(r.value,"seq"):r.kind==="delete"?n.objectStore(r.table).delete(r.id):n.objectStore(r.table).put(r.row);await zE(n)}};async function Tc(){const t=(await zc()).transaction(di,"readonly");return await xo(t.objectStore(di).get("current"))??null}async function hg(e){const n=(await zc()).transaction(di,"readwrite");e?n.objectStore(di).put(e,"current"):n.objectStore(di).delete("current"),await zE(n)}const e4="local-mode";function PE(){if(typeof crypto.randomUUID=="function")return crypto.randomUUID();const e=crypto.getRandomValues(new Uint8Array(16));e[6]=e[6]&15|64,e[8]=e[8]&63|128;const t=[...e].map(n=>n.toString(16).padStart(2,"0")).join("");return`${t.slice(0,8)}-${t.slice(8,12)}-${t.slice(12,16)}-${t.slice(16,20)}-${t.slice(20)}`}let wp=null;function Bt(){return wp||(wp=new Q3({store:typeof indexedDB<"u"?J3:Z3(),newId:PE})),wp}async function Ft(e){try{return await e()}catch(t){throw t instanceof Ln?new Dc(t.message,t.status):t}}let Da=null;function fw(e){const t=`${e.id}-${e.updatedAt}`;return Da?.key!==t&&(Da&&URL.revokeObjectURL(Da.url),Da={key:t,url:URL.createObjectURL(e.blob)}),{id:e.id,mimeType:e.mimeType,fileSize:e.fileSize,width:e.width,height:e.height,createdAt:e.createdAt,updatedAt:e.updatedAt,url:Da.url}}async function t4(e){try{const t=await createImageBitmap(e),n=Math.min(1,400/Math.max(t.width,t.height)),r=Math.max(1,Math.round(t.width*n)),o=Math.max(1,Math.round(t.height*n)),u=document.createElement("canvas");u.width=r,u.height=o;const s=u.getContext("2d");if(!s)throw new Error("No 2D canvas");s.drawImage(t,0,0,r,o),t.close();const f=await new Promise(d=>u.toBlob(d,"image/webp",.85));if(!f)throw new Error("Image encoding failed");return{blob:f,width:r,height:o}}catch{return{blob:e,width:0,height:0}}}const n4={async getProfile(){return Ft(()=>Bt().getProfile())},async createOrUpdateProfile(e){return Ft(()=>Bt().createOrUpdateProfile(e))},async deleteProfile(){return Ft(()=>Bt().deleteProfile())},async uploadProfilePicture(e){if(e.size>5*1024*1024)throw new Dc("File size too large. Maximum size is 5MB.",400);const{blob:t,width:n,height:r}=await t4(e),o=await Tc(),u=Date.now(),s={id:o?.id??PE(),blob:t,mimeType:t.type||e.type,fileSize:t.size,width:n,height:r,createdAt:o?.createdAt??u,updatedAt:u};await hg(s);const f=fw(s);return{id:f.id,mimeType:f.mimeType,fileSize:f.fileSize,width:f.width,height:f.height,url:f.url}},async getProfilePictureUrl(){const e=await this.getProfilePictureMetadata();return e?e.url:null},async getProfilePictureMetadata(){const e=await Tc();return e?fw(e):null},async deleteProfilePicture(){if(!await Tc())throw new Dc("No profile picture found",404);await hg(null),Da&&(URL.revokeObjectURL(Da.url),Da=null)}},r4={async getSessions(e={}){return Ft(()=>Bt().getSessions(e))},async createSession(){return Ft(()=>Bt().createSession())},async getSession(e){return Ft(()=>Bt().getSession(e))},async updateSession(e,t){return Ft(()=>Bt().updateSession(e,t))},async deleteSession(e){return Ft(()=>Bt().deleteSession(e))},async createEnd(e,t){return Ft(()=>Bt().createEnd(e,t))},async updateEnd(e,t,n){return Ft(()=>Bt().updateEnd(e,t,n))},async finishEnd(e,t){return Ft(()=>Bt().finishEnd(e,t))},async getMetrics(e){return Ft(()=>Bt().getMetrics(e))}},a4={async addArrow(e,t){return Ft(()=>Bt().addArrow(e,t))},async removeArrow(e){return Ft(()=>Bt().removeArrow(e))}},i4={async createInitialSession(e){return Ft(()=>Bt().createInitialSession(e))}},o4="/api";let l4=null;async function qr(){return e4}async function u4(){try{l4=null,await L6.remove(),sessionStorage.removeItem("sessionToken");const{clearBlobUrlCache:e}=await kE(async()=>{const{clearBlobUrlCache:t}=await Promise.resolve().then(()=>I4);return{clearBlobUrlCache:t}},[]);e()}catch{sessionStorage.removeItem("sessionToken")}}const dr=n4,er=r4,Sp=a4,Ap=i4,RE=x.createContext(void 0);function yv(){const e=x.useContext(RE);if(e===void 0)throw new Error("useAppInit must be used within AppInitializationProvider");return e}function dw(e){const t={};if(e.displayName!==void 0){const n=e.displayName.trim();n.length>0?n.length<$3?t.displayName=Fs.displayName.tooShort:n.length>wo?t.displayName=Fs.displayName.tooLong:U3.test(n)||(t.displayName=Fs.displayName.invalid):e.displayName.length>wo&&(t.displayName=Fs.displayName.tooLong)}return t}function wf(){const{profile:e,isLoading:t,refreshProfile:n}=yv(),[r,o]=x.useState({}),u=x.useCallback(d=>dw({displayName:d}).displayName||null,[]),s=x.useCallback(async d=>{const h=dw(d);if(o(h),Object.keys(h).length>0)return!1;try{const p={displayName:d.displayName.trim(),defaultBowType:d.defaultBowType,defaultDistance:d.defaultDistance,defaultTargetSize:d.defaultTargetSize};return await dr.createOrUpdateProfile(p),await n(),o({}),setTimeout(async()=>{try{const g=await dr.getProfile();if(g){const y={...g,createdAt:g.createdAt||Date.now(),updatedAt:g.updatedAt||Date.now()};window.dispatchEvent(new CustomEvent("profileUpdated",{detail:{profile:y}}))}}catch{}},100),!0}catch{return!1}},[n]),f=x.useCallback(async()=>{try{o({})}catch{}},[]);return{profile:e,isLoading:t,validationErrors:r,hasProfile:e!==null,saveProfile:s,validateDisplayName:u,clearProfile:f}}function Sf(){const{profile:e}=wf();return{defaultBowType:e?.defaultBowType||xp.defaultBowType,defaultDistance:e?.defaultDistance||xp.defaultDistance,defaultTargetSize:e?.defaultTargetSize||xp.defaultTargetSize,profileUpdatedAt:e?.updatedAt||0}}function Ma(e){return`/archery/${e.replace(/^\//,"")}`}const hw={compound:{type:"compound",displayName:"Compound",iconPath:Ma("/images/bow/ic_bow_compound_black_24dp.svg"),isCompetitionBow:!0},recurve:{type:"recurve",displayName:"Recurve",iconPath:Ma("/images/bow/ic_bow_recurve_black_24dp.svg"),isCompetitionBow:!0},barebow:{type:"barebow",displayName:"Barebow",iconPath:Ma("/images/bow/ic_bow_bare_black_24dp.svg"),isCompetitionBow:!0},longbow:{type:"longbow",displayName:"Longbow",iconPath:Ma("/images/bow/ic_bow_long_black_24dp.svg"),isCompetitionBow:!1},horse:{type:"horse",displayName:"Horse",iconPath:Ma("/images/bow/ic_bow_horse_black_24dp.svg"),isCompetitionBow:!1},yumi:{type:"yumi",displayName:"Yumi",iconPath:Ma("/images/bow/ic_bow_yumi_black_24dp.svg"),isCompetitionBow:!1}};function bv(e,t){const{defaultBowType:n}=Sf(),[r,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const h=p=>{const g=p.detail.profile;o(g.defaultBowType)};return window.addEventListener("profileUpdated",h),()=>window.removeEventListener("profileUpdated",h)},[]);const u=e?.arrows&&e.arrows.length>0&&e.bowType?e.bowType:r,s=Object.values(hw),f=x.useCallback(h=>{o(h),t?.(h)},[t]),d=hw[u];return{selectedBowType:u,selectedBowTypeConfig:d,availableBowTypes:s,selectBowType:f}}const pw=T.div`
  width: ${e=>e.$size}px;
  height: ${e=>e.$size}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,s4=T.img`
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
`,c4=T.div`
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
`,xv=({iconPath:e,alt:t,size:n=24,className:r})=>{const[o,u]=x.useState("loading"),s=()=>{u("loaded")},f=()=>{u("error")},d=t.charAt(0).toUpperCase();return o==="error"?E.jsx(pw,{$size:n,className:r,children:E.jsx(c4,{$size:n,title:t,children:d})}):E.jsx(pw,{$size:n,className:r,children:E.jsx(s4,{src:e,alt:t,$size:n,className:o,onLoad:s,onError:f})})},f4=T.div`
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
`,d4=T.div`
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
`,h4=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,p4=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,m4=T.div`
  padding: 20px 24px 24px;
`,g4=T.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,v4=T.button`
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
`,y4=T.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,b4=T.button`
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
`,NE=({isOpen:e,selectedBowType:t,availableBowTypes:n,onSelect:r,onClose:o})=>{const u=x.useRef(null),s=x.useRef({});x.useEffect(()=>{if(!e)return;const h=g=>{g.key==="Escape"&&o()},p=g=>{u.current&&!u.current.contains(g.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",p),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",p)}},[e,o]),x.useEffect(()=>{if(e){const h=s.current[t];h?h.focus():u.current?.querySelector("button[data-bow-type]")?.focus()}},[e,t]);const f=h=>{r(h),o()},d=h=>{const p=h.target;if(!p.closest('[role="radio"]'))return;const g=p.getAttribute("data-bow-type"),y=n.findIndex(A=>A.type===g);if(y===-1)return;const b=window.innerWidth<=768?2:3;let S=-1;switch(h.key){case"Enter":case" ":h.preventDefault(),f(g);return;case"ArrowRight":h.preventDefault(),S=(y+1)%n.length;break;case"ArrowLeft":h.preventDefault(),S=(y-1+n.length)%n.length;break;case"ArrowDown":h.preventDefault(),S=y+b,S>=n.length&&(S=S%b,S>=n.length&&(S=n.length-1));break;case"ArrowUp":h.preventDefault(),S=y-b,S<0&&(S=Math.floor((n.length-1)/b)*b+y%b,S>=n.length&&(S=n.length-1));break;default:return}if(S!==-1){const A=n[S].type;s.current[A]?.focus()}};return e?E.jsx(f4,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"bow-type-modal-title",children:E.jsxs(d4,{ref:u,children:[E.jsxs(h4,{children:[E.jsx(p4,{id:"bow-type-modal-title",children:"Select Bow Type"}),E.jsx(b4,{onClick:o,"aria-label":"Close bow type selector",title:"Close",children:"×"})]}),E.jsx(m4,{children:E.jsx(g4,{role:"radiogroup","aria-labelledby":"bow-type-modal-title",onKeyDown:d,children:n.map(h=>E.jsxs(v4,{ref:p=>{s.current[h.type]=p},$isSelected:t===h.type,onClick:()=>f(h.type),"data-bow-type":h.type,role:"radio","aria-checked":t===h.type,"aria-label":`Select ${h.displayName} bow`,title:`Select ${h.displayName} bow`,children:[E.jsx(xv,{iconPath:h.iconPath,alt:`${h.displayName} bow icon`,size:32}),E.jsx(y4,{children:h.displayName})]},h.type))})})]})}):null},x4=T.button`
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
`,w4=T.div`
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
`,S4=T.div`
  position: relative;
  display: flex;
  align-items: center;
`,A4=x.memo(({className:e,"data-testid":t})=>{const{selectedBowType:n,selectedBowTypeConfig:r,availableBowTypes:o,selectBowType:u}=bv(),[s,f]=x.useState(!1),d=()=>{f(!0)},h=()=>{f(!1)},p=g=>{u(g)};return E.jsxs(S4,{className:e,"data-testid":t,children:[E.jsxs(x4,{onClick:d,"aria-label":`Current bow type: ${r.displayName}. Click to change bow type.`,title:`Current: ${r.displayName} bow`,"data-testid":"bow-type-selector-button",children:[E.jsx(xv,{iconPath:r.iconPath,alt:`${r.displayName} bow`,size:28}),E.jsx("span",{style:{position:"absolute",left:"-9999px"},children:r.displayName}),E.jsx(w4,{"aria-hidden":"true"})]}),E.jsx(NE,{isOpen:s,selectedBowType:n,availableBowTypes:o,onSelect:p,onClose:h})]})}),mw={"40cm":{size:"40cm",displayName:"40cm",description:"Indoor target (small)",diameter:lu["40cm"].totalDiameter},"80cm":{size:"80cm",displayName:"80cm",description:"Indoor target (large)",diameter:lu["80cm"].totalDiameter},"122cm":{size:"122cm",displayName:"122cm",description:"Outdoor target",diameter:lu["122cm"].totalDiameter}};function LE(e,t){const{defaultTargetSize:n}=Sf(),[r,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const h=p=>{const g=p.detail.profile;o(g.defaultTargetSize)};return window.addEventListener("profileUpdated",h),()=>window.removeEventListener("profileUpdated",h)},[]);const u=e?.targetSize??r,s=Object.values(mw),f=x.useCallback(h=>{o(h),t?.(h)},[t]),d=mw[u];return{selectedTargetSize:u,selectedTargetConfig:d,availableTargetSizes:s,selectTargetSize:f}}const E4=T.div`
  width: ${e=>e.$iconSize}px;
  height: ${e=>e.$iconSize}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`,O4=T.div`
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
`,wv=({size:e,iconSize:t=24,className:n})=>E.jsx(E4,{$iconSize:t,className:n,children:E.jsx(O4,{$iconSize:t,$targetSize:e})}),T4=T.div`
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
`,j4=T.div`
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
`,C4=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,M4=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,k4=T.div`
  padding: 20px 24px 24px;
`,_4=T.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
`,D4=T.button`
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
`,z4=T.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`,P4=T.span`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
`,R4=T.span`
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.2;
`,N4=T.button`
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
`,$E=({isOpen:e,selectedTargetSize:t,availableTargetSizes:n,onSelect:r,onClose:o})=>{const u=x.useRef(null),s=x.useRef({});x.useEffect(()=>{if(!e)return;const h=g=>{g.key==="Escape"&&o()},p=g=>{u.current&&!u.current.contains(g.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",p),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",p)}},[e,o]),x.useEffect(()=>{if(e){const h=s.current[t];h?h.focus():u.current?.querySelector("button[data-target-size]")?.focus()}},[e,t]);const f=h=>{r(h),o()},d=h=>{const p=h.target;if(!p.closest('[role="radio"]'))return;const g=p.getAttribute("data-target-size"),y=n.findIndex(S=>S.size===g);if(y===-1)return;let b=-1;switch(h.key){case"Enter":case" ":h.preventDefault(),f(g);return;case"ArrowDown":h.preventDefault(),b=(y+1)%n.length;break;case"ArrowUp":h.preventDefault(),b=(y-1+n.length)%n.length;break;default:return}if(b!==-1){const S=n[b].size;s.current[S]?.focus()}};return e?E.jsx(T4,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"target-size-modal-title",children:E.jsxs(j4,{ref:u,children:[E.jsxs(C4,{children:[E.jsx(M4,{id:"target-size-modal-title",children:"Select Target Size"}),E.jsx(N4,{onClick:o,"aria-label":"Close target size selector",title:"Close",children:"×"})]}),E.jsx(k4,{children:E.jsx(_4,{role:"radiogroup","aria-labelledby":"target-size-modal-title",onKeyDown:d,children:n.map(h=>E.jsxs(D4,{ref:p=>{s.current[h.size]=p},$isSelected:t===h.size,onClick:()=>f(h.size),"data-target-size":h.size,"data-testid":`target-size-option-${h.size}`,role:"radio","aria-checked":t===h.size,"aria-label":`Select ${h.displayName} target size. ${h.description}.`,title:`Select ${h.displayName} target size`,children:[E.jsx(wv,{size:h.size,iconSize:40}),E.jsxs(z4,{children:[E.jsx(P4,{children:h.displayName}),E.jsx(R4,{children:h.description})]})]},h.size))})})]})}):null},L4=T.button`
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
`,$4=T.div`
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
`,U4=T.div`
  position: relative;
  display: flex;
  align-items: center;
`,B4=x.memo(({currentEnd:e,onSelect:t,className:n,"data-testid":r})=>{const{selectedTargetSize:o,selectedTargetConfig:u,availableTargetSizes:s,selectTargetSize:f}=LE(e,t),[d,h]=x.useState(!1),p=()=>{h(!0)},g=()=>{h(!1)},y=b=>{f(b)};return E.jsxs(U4,{className:n,"data-testid":r,children:[E.jsxs(L4,{onClick:p,role:"button","aria-haspopup":"dialog","aria-label":`Current target size: ${u.displayName}. Click to change target size.`,title:`Current: ${u.displayName} target`,"data-testid":"target-size-selector-button",children:[E.jsx(wv,{size:o,iconSize:28}),E.jsx("span",{style:{position:"absolute",left:"-9999px"},children:u.displayName}),E.jsx($4,{"aria-hidden":"true"})]}),E.jsx($E,{isOpen:d,selectedTargetSize:o,availableTargetSizes:s,onSelect:y,onClose:g})]})});function UE(){const{profilePictureUrl:e,profilePictureMetadata:t,isLoading:n,refreshProfilePicture:r}=yv(),[o,u]=x.useState(null),[s,f]=x.useState(null),d=x.useCallback(async b=>{try{if(b.size>5*1024*1024)throw new Error("File size too large. Maximum size is 5MB.");if(!["image/jpeg","image/png","image/webp"].includes(b.type))throw new Error("Only JPEG, PNG, and WebP images are allowed.");try{return await dr.uploadProfilePicture(b),await r(),s&&URL.revokeObjectURL(s),u(null),f(null),!0}catch(A){const w=A;if(w.message?.includes("profile")||w.status===404){const j=URL.createObjectURL(b);return u(b),f(j),!0}else throw A}}catch{return!1}},[s,r]),h=x.useCallback(async()=>{try{return await dr.deleteProfilePicture(),await r(),!0}catch{return!1}},[r]),p=x.useCallback(async()=>{if(!o)return!1;try{return await dr.uploadProfilePicture(o),s&&URL.revokeObjectURL(s),u(null),f(null),await r(),!0}catch{return!1}},[o,s,r]),g=x.useCallback(()=>{s&&URL.revokeObjectURL(s),u(null),f(null)},[s]),y=s||e;return{profilePictureUrl:y,metadata:t,isLoading:n,hasProfilePicture:y!==null,hasTemporaryImage:o!==null,uploadProfilePicture:d,deleteProfilePicture:h,saveTemporaryImage:p,clearTemporaryImage:g}}const To=new Map;async function pg(e,t){try{const n=To.get(e);if(n)return n;const r=await fetch(e,{headers:{"X-Session-Token":t}});if(!r.ok)return null;const o=await r.blob(),u=URL.createObjectURL(o);return To.set(e,u),u}catch{return null}}function BE(e){return To.get(e)}function mg(e,t){To.set(e,t)}function q4(){To.forEach(e=>URL.revokeObjectURL(e)),To.clear()}const I4=Object.freeze(Object.defineProperty({__proto__:null,cacheBlobUrl:mg,clearBlobUrlCache:q4,getCachedBlobUrl:BE,preloadImageToCache:pg},Symbol.toStringTag,{value:"Module"})),H4=T.img`
  /* Inherit all styling from parent */
`,Sv=T.div`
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
`,Y4=T(Sv)`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
`,G4=T(Sv)`
  background: #fef2f2;
  border: 2px dashed #fca5a5;
  color: #dc2626;
`,Av=({src:e,alt:t,className:n,onError:r,sessionToken:o})=>{const[u,s]=x.useState(null),[f,d]=x.useState(!1),[h,p]=x.useState(!0),g=x.useRef(null),y=x.useRef("");return x.useEffect(()=>{if(!e){p(!1);return}const b=BE(e);if(b){s(b),d(!1),p(!1),y.current=e;return}return p(!0),d(!1),y.current=e,g.current&&g.current.abort(),g.current=new AbortController,(async()=>{try{const A=o||await qr();if(!A)throw new Error("No session token available");const w=await fetch(e,{headers:{"X-Session-Token":A},signal:g.current?.signal});if(!w.ok)throw new Error(`HTTP ${w.status}`);const j=await w.blob(),M=URL.createObjectURL(j);mg(e,M),s(M),d(!1),p(!1)}catch(A){if(A instanceof Error&&A.name==="AbortError")return;try{const w=await fetch(e,{signal:g.current?.signal});if(!w.ok)throw new Error(`HTTP ${w.status}`);const j=await w.blob(),M=URL.createObjectURL(j);mg(e,M),s(M),d(!1),p(!1)}catch(w){if(w instanceof Error&&w.name==="AbortError")return;qr().then(j=>{}),d(!0),p(!1),r?.()}}})(),()=>{g.current&&g.current.abort()}},[e,o,r]),h?E.jsx(Y4,{className:n,children:"Loading image..."}):f?E.jsx(G4,{className:n,children:"Failed to load image"}):u?E.jsx(H4,{src:u,alt:t,className:n}):E.jsx(Sv,{className:n,children:"No image available"})},K4=T.button`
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
`,X4=T.img`
  width: 20px;
  height: 20px;
  object-fit: contain;

  @media (max-width: 768px) {
    width: 18px;
    height: 18px;
  }
`,V4=T.span`
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 1;
  color: #1e40af; /* Matching the hasProfile color */

  @media (max-width: 768px) {
    font-size: 14px;
  }
`,Z4=T(Av)`
  width: 100%;
  height: 100%;
  border-radius: 6px; /* Match button border radius minus 2px */
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
`,Q4=T.svg`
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
`,F4=x.memo(Yr.forwardRef(({onClick:e,className:t,"data-testid":n},r)=>{const{profile:o}=wf(),{profilePictureUrl:u,hasProfilePicture:s}=UE(),[f,d]=x.useState(null),[h,p]=x.useState(!1);x.useEffect(()=>{const A=w=>{d(w.detail.profile)};return window.addEventListener("profileUpdated",A),()=>window.removeEventListener("profileUpdated",A)},[]),x.useEffect(()=>{p(!1)},[u]);const g=f||o,y=g!==null,b=A=>{const w=A.split(" ").filter(Boolean);return w.length===0?"":w.length===1?w[0][0].toUpperCase():(w[0][0]+w[w.length-1][0]).toUpperCase()},S=()=>s&&u&&!h?E.jsx(Z4,{src:u,alt:"Profile Picture",onError:()=>{p(!0)}}):y&&g?.displayName?E.jsx(V4,{children:b(g.displayName)}):E.jsx(X4,{src:Ma("/images/silhouette.png"),alt:"Profile Silhouette"});return E.jsxs(K4,{ref:r,$hasProfile:y||s,onClick:e,className:t,"data-testid":n,"aria-label":y?"Edit profile":"Create profile",title:y?"Edit profile":"Create profile",children:[S(),E.jsx(Q4,{$hasProfile:y||s,viewBox:"0 0 24 24",role:"img","aria-hidden":"true",children:E.jsx("path",{d:"M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"})})]})}));function Ev(e,t){const{defaultDistance:n}=Sf(),[r,o]=x.useState(n);x.useEffect(()=>{o(n)},[n]),x.useEffect(()=>{const d=h=>{const p=h.detail.profile;o(p.defaultDistance)};return window.addEventListener("profileUpdated",d),()=>window.removeEventListener("profileUpdated",d)},[]);const u=e?.arrows&&e.arrows.length>0&&e.distance?e.distance:r,s=_c,f=x.useCallback(d=>{o(d),t?.(d)},[t]);return{selectedDistance:u,availableDistances:s,selectDistance:f}}const W4=T.div`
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
`,eD=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
`,tD=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,nD=T.div`
  padding: 20px 24px 24px;
`,rD=T.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`,aD=T.button`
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
`,iD=T.span`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`,oD=T.button`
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
`,qE=({isOpen:e,selectedDistance:t,availableDistances:n,onSelect:r,onClose:o})=>{const u=x.useRef(null),s=x.useRef({});x.useEffect(()=>{if(!e)return;const h=g=>{g.key==="Escape"&&o()},p=g=>{u.current&&!u.current.contains(g.target)&&o()};return document.addEventListener("keydown",h),document.addEventListener("mousedown",p),()=>{document.removeEventListener("keydown",h),document.removeEventListener("mousedown",p)}},[e,o]),x.useEffect(()=>{if(e){const h=s.current[t.label];h&&h.focus()}},[e,t]);const f=h=>{r(h),o()},d=h=>{const p=h.target;if(!p.closest('[role="radio"]'))return;const g=p.getAttribute("data-distance"),y=n.findIndex(A=>A.label===g);if(y===-1)return;let b=-1;const S=window.innerWidth<=768?2:3;switch(h.key){case"Enter":case" ":h.preventDefault(),f(n[y]);return;case"ArrowRight":h.preventDefault(),b=(y+1)%n.length;break;case"ArrowLeft":h.preventDefault(),b=(y-1+n.length)%n.length;break;case"ArrowDown":h.preventDefault(),b=y+S,b>=n.length&&(b=b%S,b>=n.length&&(b=n.length-1));break;case"ArrowUp":h.preventDefault(),b=y-S,b<0&&(b=Math.floor((n.length-1)/S)*S+y%S,b>=n.length&&(b=n.length-1));break;default:return}if(b!==-1){const A=n[b];s.current[A.label]?.focus()}};return e?E.jsx(W4,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"distance-modal-title",children:E.jsxs(J4,{ref:u,children:[E.jsxs(eD,{children:[E.jsx(tD,{id:"distance-modal-title",children:"Select Distance"}),E.jsx(oD,{onClick:o,"aria-label":"Close distance selector",title:"Close",children:"×"})]}),E.jsx(nD,{children:E.jsx(rD,{role:"radiogroup","aria-labelledby":"distance-modal-title",onKeyDown:d,children:n.map(h=>E.jsx(aD,{ref:p=>{s.current[h.label]=p},$isSelected:t.label===h.label,onClick:()=>f(h),"data-distance":h.label,role:"radio","aria-checked":t.label===h.label,"aria-label":`Select ${h.label}`,title:`Select ${h.label}`,children:E.jsx(iD,{children:h.label})},h.label))})})]})}):null},lD=T.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`,uD=T.div`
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
`,sD=T(Av)`
  width: 100%;
  height: 100%;
  object-fit: cover;
`,cD=T.div`
  width: 96px;
  height: 96px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 96px;
`,fD=T.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
`,Ep=T.button`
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
`,dD=T.input`
  display: none;
`,Op=T.div`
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
`,hD=T.div`
  font-size: 12px;
  color: #ef4444;
  text-align: center;
  margin-top: 8px;
`,pD=T.div`
  font-size: 12px;
  color: #6b7280;
  text-align: center;
  max-width: 200px;

  @media (max-width: 768px) {
    display: none;
  }
`,mD=({className:e})=>{const{profilePictureUrl:t,hasProfilePicture:n,isLoading:r,uploadProfilePicture:o,deleteProfilePicture:u,saveTemporaryImage:s,hasTemporaryImage:f}=UE(),d=x.useRef(null),[h,p]=x.useState(null),[g,y]=x.useState(!1),b=x.useCallback(()=>{p("Failed to load profile picture")},[]);Yr.useEffect(()=>{const j=async()=>{if(f)try{await s()}catch{}};if(f)return window.addEventListener("profileUpdated",j),()=>window.removeEventListener("profileUpdated",j)},[f,s]);const S=()=>{p(null),d.current?.click()},A=async j=>{const M=j.target.files?.[0];if(M){y(!0),p(null);try{await o(M)||p("Failed to upload profile picture")}catch(k){p(k instanceof Error?k.message:"Upload failed")}finally{y(!1),d.current&&(d.current.value="")}}},w=async()=>{y(!0),p(null);try{await u()||p("Failed to delete profile picture")}catch(j){p(j instanceof Error?j.message:"Delete failed")}finally{y(!1)}};return E.jsxs(lD,{className:e,"data-testid":"profile-picture-upload",children:[E.jsx(uD,{"data-testid":"profile-picture-container",children:n&&t?E.jsx(sD,{src:t,alt:"Profile Picture",onError:b,"data-testid":"profile-picture-preview"}):E.jsx(cD,{"data-testid":"profile-picture-placeholder",children:"👤"})}),E.jsx(fD,{children:n?E.jsxs(E.Fragment,{children:[E.jsx(Ep,{type:"button",$variant:"secondary",onClick:S,disabled:r||g,"data-testid":"change-photo-button",children:g?E.jsx(Op,{}):"Change"}),E.jsx(Ep,{type:"button",$variant:"danger",onClick:w,disabled:r||g,"data-testid":"remove-photo-button",children:g?E.jsx(Op,{}):"Remove"})]}):E.jsx(Ep,{type:"button",$variant:"primary",onClick:S,disabled:r||g,"data-testid":"add-photo-button",children:g?E.jsx(Op,{}):"Add Photo"})}),E.jsx(pD,{children:"Supports JPEG, PNG, WebP up to 5MB"}),h&&E.jsx(hD,{"data-testid":"upload-error",children:h}),E.jsx(dD,{ref:d,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:A})]})};function gD(){navigator.storage?.persist&&navigator.storage.persisted().then(e=>e?!0:navigator.storage.persist()).then(e=>{}).catch(e=>{})}const IE="Data is stored on this device — export to back up; on iPhone, add to Home Screen to keep it.",gg="aircherlog-local-backup",HE=1;function vD(e){return new Promise((t,n)=>{const r=new FileReader;r.onload=()=>t(String(r.result)),r.onerror=()=>n(r.error),r.readAsDataURL(e)})}async function yD(e){return(await fetch(e)).blob()}async function gw(e){const{blob:t,...n}=e;return{...n,dataUrl:await vD(t)}}async function vw(e){const{dataUrl:t,...n}=e;return{...n,blob:await yD(t)}}async function bD(){const[e,t,n]=await Promise.all([Bt().exportData(),Tc(),U6()]);return{format:gg,version:HE,exportedAt:new Date().toISOString(),data:e,profilePicture:t?await gw(t):null,endPictures:await Promise.all(n.map(gw))}}async function xD(){const e=await bD(),t=new Blob([JSON.stringify(e)],{type:"application/json"}),n=URL.createObjectURL(t),r=document.createElement("a");r.href=n,r.download=`aircherlog-backup-${e.exportedAt.slice(0,10)}.json`,document.body.appendChild(r),r.click(),document.body.removeChild(r),setTimeout(()=>URL.revokeObjectURL(n),1e4)}function Tp(e){return Array.isArray(e)&&e.every(t=>t&&typeof t=="object"&&typeof t.id=="string")}function wD(e){let t;try{t=JSON.parse(e)}catch{throw new Error("This file is not valid JSON.")}const n=t;if(!n||n.format!==gg)throw new Error("This file is not an AIrcherlog backup.");if(typeof n.version!="number"||n.version>HE)throw new Error("This backup was made by a newer version of the app.");const r=n.data;if(!r||!Tp(r.sessions)||!Tp(r.ends)||!Tp(r.arrows)||typeof r.seq!="number")throw new Error("This backup is incomplete or damaged.");return{format:gg,version:n.version,exportedAt:String(n.exportedAt??""),data:r,profilePicture:n.profilePicture??null,endPictures:Array.isArray(n.endPictures)?n.endPictures:[]}}async function SD(e){const t=e.profilePicture?await vw(e.profilePicture):null,n=await Promise.all(e.endPictures.map(vw));await Bt().replaceData(e.data),await hg(t),await $6();for(const r of n)await dE({...r,isSynced:!0})}const AD=T.div`
  margin-bottom: 24px;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #f9fafb;

  @media (max-width: 768px) {
    margin-bottom: 16px;
  }
`,ED=T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
`,OD=T.p`
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #4b5563;
`,TD=T.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`,yw=T.button`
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
`,jD=T.p`
  margin: 8px 0 0 0;
  font-size: 13px;
  color: ${e=>e.$error?"#dc2626":"#047857"};
`;function CD(){const e=x.useRef(null),[t,n]=x.useState(!1),[r,o]=x.useState(null),u=async()=>{n(!0),o(null);try{await xD(),o({message:"Backup file downloaded.",error:!1})}catch{o({message:"Export failed.",error:!0})}finally{n(!1)}},s=async f=>{o(null);let d;try{d=wD(await f.text())}catch(p){o({message:p instanceof Error?p.message:"Invalid file.",error:!0});return}const h=d.data.sessions.length;if(window.confirm(`Replace all data on this device with this backup (${h} session${h===1?"":"s"})? Data not in the backup will be lost.`)){n(!0);try{await SD(d),window.location.reload()}catch{o({message:"Import failed.",error:!0}),n(!1)}}};return E.jsxs(AD,{"data-testid":"local-data-section",children:[E.jsx(ED,{children:"Your data"}),E.jsx(OD,{children:IE}),E.jsxs(TD,{children:[E.jsx(yw,{type:"button",onClick:u,disabled:t,"data-testid":"export-data-button",children:"Export data"}),E.jsx(yw,{type:"button",onClick:()=>e.current?.click(),disabled:t,"data-testid":"import-data-button",children:"Import data"}),E.jsx("input",{ref:e,type:"file",accept:"application/json,.json",style:{display:"none"},"data-testid":"import-data-input",onChange:f=>{const d=f.target.files?.[0];f.target.value="",d&&s(d)}})]}),r&&E.jsx(jD,{$error:r.error,role:"status",children:r.message})]})}const MD=T.div`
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
`,kD=T.div`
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
`,_D=T.div`
  padding: 20px 24px 16px;
  border-bottom: 1px solid #e5e7eb;
  position: relative;

  @media (max-width: 768px) {
    padding: 16px 20px 12px;
  }
`,DD=T.h2`
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,zD=T.button`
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
`,PD=T.div`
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
`,jp=T.div`
  margin-bottom: 24px;

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 768px) {
    margin-bottom: 16px;
  }
`,RD=T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;

  @media (max-width: 768px) {
    font-size: 15px;
    margin: 0 0 12px 0;
  }
`,ND=T.div`
  margin-bottom: 16px;

  &:last-child {
    margin-bottom: 0;
  }
`,LD=T.label`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
`,$D=T.input`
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
`,UD=T.div`
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
`,BD=T.span`
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`,qD=T.div`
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
`,bw=T.button`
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
`,ID=T.div`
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
`,HD=T.div`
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
`,Cp=T.div`
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  text-align: center;
  margin-top: 8px;
`,Mp=T.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`,Ov=T.button`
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
`,Tv=T.div`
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
`,YD=({selectedBowType:e,availableBowTypes:t,onSelect:n,"data-testid":r})=>{const[o,u]=x.useState(!1),s=t.find(f=>f.type===e);return E.jsxs("div",{"data-testid":r,children:[E.jsxs(Ov,{type:"button",onClick:()=>u(!0),"aria-label":`Current bow type: ${s?.displayName}. Click to change bow type.`,title:`Current: ${s?.displayName} bow`,"data-testid":"bow-type-selector-button",children:[E.jsx(xv,{iconPath:s?.iconPath||Ma("/images/bow/ic_bow_recurve_black_24dp.svg"),alt:`${s?.displayName} bow`,size:28}),E.jsx("span",{style:{position:"absolute",left:"-9999px"},children:s?.displayName}),E.jsx(Tv,{"aria-hidden":"true"})]}),E.jsx(NE,{isOpen:o,selectedBowType:e,availableBowTypes:t,onSelect:n,onClose:()=>u(!1)})]})},GD=({selectedDistance:e,availableDistances:t,onSelect:n,"data-testid":r})=>{const[o,u]=x.useState(!1),s=e?.label||"Select Distance";return E.jsxs("div",{"data-testid":r,children:[E.jsxs(Ov,{type:"button",onClick:()=>u(!0),"aria-label":`Current distance: ${s}. Click to change distance.`,title:`Current: ${s}`,"data-testid":"distance-selector-button",children:[s,E.jsx("span",{style:{position:"absolute",left:"-9999px"},children:s}),E.jsx(Tv,{"aria-hidden":"true"})]}),E.jsx(qE,{isOpen:o,selectedDistance:e,availableDistances:t,onSelect:n,onClose:()=>u(!1)})]})},KD=({selectedTargetSize:e,availableTargetSizes:t,onSelect:n,"data-testid":r})=>{const[o,u]=x.useState(!1),s=t.find(f=>f.size===e);return E.jsxs("div",{"data-testid":r,children:[E.jsxs(Ov,{type:"button",onClick:()=>u(!0),"aria-label":`Current target size: ${s?.displayName}. Click to change target size.`,title:`Current: ${s?.displayName} target`,"data-testid":"target-size-selector-button",children:[E.jsx(wv,{size:e,iconSize:28}),E.jsx("span",{style:{position:"absolute",left:"-9999px"},children:s?.displayName}),E.jsx(Tv,{"aria-hidden":"true"})]}),E.jsx($E,{isOpen:o,selectedTargetSize:e,availableTargetSizes:t,onSelect:n,onClose:()=>u(!1)})]})},XD=x.memo(({isOpen:e,onClose:t,triggerElementRef:n})=>{const r=x.useRef(null),o=x.useRef(null),u=x.useRef(null),s=x.useRef(null),{profile:f,saveProfile:d,validationErrors:h,validateDisplayName:p}=wf(),{availableBowTypes:g,selectedBowType:y}=bv(),{availableDistances:b,selectedDistance:S}=Ev(),{availableTargetSizes:A,selectedTargetSize:w}=LE(),[j,M]=x.useState({displayName:"",defaultBowType:y,defaultDistance:S,defaultTargetSize:w}),[k,P]=x.useState(!1),[D,L]=x.useState(!1),[Y,Q]=x.useState(null);x.useEffect(()=>{e&&requestAnimationFrame(()=>{M({displayName:f?.displayName||"",defaultBowType:y,defaultDistance:S||b[0]||{value:18,label:"18m"},defaultTargetSize:w}),L(!1),Q(null)})},[e,f,y,S,w,b]),x.useEffect(()=>{if(j.displayName.length>wo)Q(`Display name must be no more than ${wo} characters`);else{const $=p(j.displayName);Q($)}},[j.displayName,p]),x.useEffect(()=>{!e&&n?.current&&n.current.focus()},[e,n]),x.useEffect(()=>{if(!e)return;const $={overflow:document.body.style.overflow,position:document.body.style.position,width:document.body.style.width};return document.body.style.overflow="hidden",document.body.style.position="fixed",document.body.style.width="100%",()=>{document.body.style.overflow=$.overflow,document.body.style.position=$.position,document.body.style.width=$.width}},[e]),x.useEffect(()=>{if(!e)return;const $=r.current?.querySelector("[data-modal-body]");if(!$)return;let X;const oe=()=>{if(document.activeElement instanceof HTMLElement){const fe=document.activeElement.tagName.toLowerCase();(fe==="input"||fe==="textarea")&&(clearTimeout(X),X=setTimeout(()=>{document.activeElement.blur()},100))}};return $.addEventListener("scroll",oe,{passive:!0}),()=>{$.removeEventListener("scroll",oe),clearTimeout(X)}},[e]),x.useEffect(()=>{if(!e)return;const $=oe=>{if(oe.key==="Escape"){t();return}if(oe.key==="Tab"){const fe=r.current?.querySelectorAll('input, select, button:not([disabled]), [tabindex="0"]');if(fe&&fe.length>0){const Se=fe[0],Ne=fe[fe.length-1];oe.shiftKey&&document.activeElement===Se?(oe.preventDefault(),Ne.focus()):!oe.shiftKey&&document.activeElement===Ne&&(oe.preventDefault(),Se.focus())}}},X=oe=>{r.current&&!r.current.contains(oe.target)&&t()};return document.addEventListener("keydown",$),document.addEventListener("mousedown",X),()=>{document.removeEventListener("keydown",$),document.removeEventListener("mousedown",X)}},[e,t]),x.useEffect(()=>{e&&s.current&&requestAnimationFrame(()=>{s.current?.focus()})},[e]);const W=x.useCallback(($,X)=>{M(oe=>{const fe={...oe,[$]:X};return L(!0),fe})},[]),le=async $=>{$.preventDefault(),P(!0);try{await d(j)&&(L(!1),t(),window.dispatchEvent(new CustomEvent("profileSaveSuccess",{detail:{message:"Profile updated successfully"}})))}finally{P(!1)}},te=()=>{t()},ae=Y||h.displayName,ge=j.displayName.length>wo,ye=D&&!k&&!ge;return e?E.jsx(MD,{$isOpen:e,role:"dialog","aria-modal":"true","aria-labelledby":"profile-modal-title",children:E.jsxs(kD,{ref:r,"data-testid":"profile-modal",children:[E.jsxs(_D,{children:[E.jsx(DD,{id:"profile-modal-title",children:"Edit Profile"}),E.jsx(zD,{ref:s,onClick:t,"aria-label":"Close profile editor",title:"Close",children:"×"})]}),E.jsx(PD,{"data-modal-body":!0,children:E.jsxs("form",{onSubmit:le,children:[E.jsx(jp,{children:E.jsx(mD,{})}),E.jsx(jp,{children:E.jsxs(ND,{children:[E.jsx(LD,{htmlFor:"displayName",children:"Name"}),E.jsx($D,{ref:o,id:"displayName",type:"text",value:j.displayName,onChange:$=>W("displayName",$.target.value),placeholder:"Enter your name",maxLength:wo+10,$hasError:!!ae,"aria-describedby":ae?"displayName-error":void 0}),ae&&E.jsxs(UD,{id:"displayName-error",role:"alert",children:[E.jsx(BD,{children:"⚠"}),ae]})]})}),E.jsxs(jp,{children:[E.jsx(RD,{children:"Archery Preferences"}),E.jsxs(HD,{children:[E.jsxs(Mp,{children:[E.jsx(YD,{selectedBowType:j.defaultBowType,availableBowTypes:g,onSelect:$=>W("defaultBowType",$),"data-testid":"profile-bow-type-selector"}),E.jsx(Cp,{children:"Bow Type"})]}),E.jsxs(Mp,{children:[E.jsx(GD,{selectedDistance:j.defaultDistance,availableDistances:b,onSelect:$=>W("defaultDistance",$),"data-testid":"profile-distance-selector"}),E.jsx(Cp,{children:"Distance"})]}),E.jsxs(Mp,{children:[E.jsx(KD,{selectedTargetSize:j.defaultTargetSize,availableTargetSizes:A,onSelect:$=>W("defaultTargetSize",$),"data-testid":"profile-target-size-selector"}),E.jsx(Cp,{children:"Target Size"})]})]})]}),E.jsx(CD,{}),E.jsxs(qD,{children:[E.jsx(bw,{ref:u,type:"submit",$variant:"primary",disabled:!ye,"aria-label":"Save",title:"Save",children:k?E.jsx(ID,{}):E.jsx("span",{style:{color:"#10b981"},children:"✓"})}),E.jsxs(bw,{type:"button",$variant:"secondary",onClick:te,disabled:k,"aria-label":"Cancel",title:"Cancel",children:[E.jsx("span",{style:{color:"#ef4444"},children:"✕"}),E.jsx("span",{style:{position:"absolute",left:"-9999px"},children:"Cancel"})]})]})]})})]})}):null});function VD(e,t=!0){const[n,r]=x.useState({bowType:"all",distance:"all",targetSize:"all",timeRangeType:"sessions",timeRangeValue:10}),[o,u]=x.useState(null),[s,f]=x.useState(!1),[d,h]=x.useState(null),p=x.useCallback(async()=>{f(!0),h(null);try{const y=await er.getMetrics(n);u(y)}catch(y){const b=y instanceof Error?y.message:"Failed to fetch metrics";h(b)}finally{f(!1)}},[n]),g=x.useCallback(async()=>{await p()},[p]);return x.useEffect(()=>{t&&p()},[p,t]),{data:o,loading:s,error:d,filters:n,setFilters:r,refetch:g}}const ZD=T.div`
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,QD=T.h3`
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 16px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,FD=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,Ws=T.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,Js=T.label`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.3px;
`,ec=T.select`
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
`,WD=T.input`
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
`,JD=T.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`,ez=T.button`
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
`,tz=T.div`
  display: flex;
  justify-content: flex-end;

  @media (max-width: 768px) {
    justify-content: stretch;
  }
`,nz=({filters:e,onFiltersChange:t})=>{const n=d=>{t({...e,bowType:d.target.value})},r=d=>{t({...e,distance:d.target.value})},o=d=>{t({...e,targetSize:d.target.value})},u=d=>{t({...e,timeRangeType:d.target.value})},s=d=>{const h=parseInt(d.target.value,10);!isNaN(h)&&h>0&&t({...e,timeRangeValue:h})},f=()=>{t({bowType:"all",distance:"all",targetSize:"all",timeRangeType:"sessions",timeRangeValue:10})};return E.jsxs(ZD,{children:[E.jsx(QD,{children:"Filter Metrics"}),E.jsxs(FD,{children:[E.jsxs(Ws,{children:[E.jsx(Js,{htmlFor:"bow-type-filter",children:"Bow Type"}),E.jsxs(ec,{id:"bow-type-filter",value:e.bowType,onChange:n,children:[E.jsx("option",{value:"all",children:"All Bow Types"}),E.jsx("option",{value:"compound",children:"Compound"}),E.jsx("option",{value:"recurve",children:"Recurve"}),E.jsx("option",{value:"barebow",children:"Barebow"}),E.jsx("option",{value:"longbow",children:"Longbow"}),E.jsx("option",{value:"horse",children:"Horse Bow"}),E.jsx("option",{value:"yumi",children:"Yumi"})]})]}),E.jsxs(Ws,{children:[E.jsx(Js,{htmlFor:"distance-filter",children:"Distance"}),E.jsxs(ec,{id:"distance-filter",value:e.distance,onChange:r,children:[E.jsx("option",{value:"all",children:"All Distances"}),E.jsx("option",{value:"18",children:"18m"}),E.jsx("option",{value:"25",children:"25m"}),E.jsx("option",{value:"30",children:"30m"}),E.jsx("option",{value:"50",children:"50m"}),E.jsx("option",{value:"60",children:"60m"}),E.jsx("option",{value:"70",children:"70m"}),E.jsx("option",{value:"90",children:"90m"})]})]}),E.jsxs(Ws,{children:[E.jsx(Js,{htmlFor:"target-size-filter",children:"Target Size"}),E.jsxs(ec,{id:"target-size-filter",value:e.targetSize,onChange:o,children:[E.jsx("option",{value:"all",children:"All Target Sizes"}),E.jsx("option",{value:"40cm",children:"40cm"}),E.jsx("option",{value:"80cm",children:"80cm"}),E.jsx("option",{value:"122cm",children:"122cm"})]})]}),E.jsxs(Ws,{children:[E.jsx(Js,{htmlFor:"time-range-filter",children:"Time Range"}),E.jsxs(JD,{children:[E.jsxs(ec,{id:"time-range-filter",value:e.timeRangeType,onChange:u,children:[E.jsx("option",{value:"sessions",children:"Sessions"}),E.jsx("option",{value:"days",children:"Days"})]}),E.jsx(WD,{type:"number",min:"1",value:e.timeRangeValue,onChange:s,placeholder:"Value"})]})]})]}),E.jsx(tz,{children:E.jsx(ez,{onClick:f,children:"Reset to Defaults"})})]})},rz=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,kp=T.div`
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
`,_p=T.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
`,Dp=T.div`
  font-size: 36px;
  font-weight: 700;
  color: ${e=>e.$color||"#1f2937"};
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`,xw=T.span`
  font-size: 20px;
  font-weight: 600;
  margin-left: 4px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`,az=({summary:e})=>{const t=(r,o=1)=>r.toFixed(o),n=r=>r.toFixed(1);return E.jsxs(rz,{children:[E.jsxs(kp,{"data-testid":"average-stat",children:[E.jsx(_p,{children:"Average Per Arrow"}),E.jsx(Dp,{$color:"#10b981",children:t(e.averagePerArrow,2)})]}),E.jsxs(kp,{"data-testid":"x-rate-stat",children:[E.jsx(_p,{children:"X-Ring Rate"}),E.jsxs(Dp,{$color:"#ef4444",children:[n(e.xRate),E.jsx(xw,{children:"%"})]})]}),E.jsxs(kp,{"data-testid":"ten-rate-stat",children:[E.jsx(_p,{children:"10-Ring Rate"}),E.jsxs(Dp,{$color:"#3b82f6",children:[n(e.tenRate),E.jsx(xw,{children:"%"})]})]})]})};function YE(e){var t,n,r="";if(typeof e=="string"||typeof e=="number")r+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=YE(e[t]))&&(r&&(r+=" "),r+=n)}else for(n in e)e[n]&&(r&&(r+=" "),r+=n);return r}function nt(){for(var e,t,n=0,r="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=YE(e))&&(r&&(r+=" "),r+=t);return r}var iz=["dangerouslySetInnerHTML","onCopy","onCopyCapture","onCut","onCutCapture","onPaste","onPasteCapture","onCompositionEnd","onCompositionEndCapture","onCompositionStart","onCompositionStartCapture","onCompositionUpdate","onCompositionUpdateCapture","onFocus","onFocusCapture","onBlur","onBlurCapture","onChange","onChangeCapture","onBeforeInput","onBeforeInputCapture","onInput","onInputCapture","onReset","onResetCapture","onSubmit","onSubmitCapture","onInvalid","onInvalidCapture","onLoad","onLoadCapture","onError","onErrorCapture","onKeyDown","onKeyDownCapture","onKeyPress","onKeyPressCapture","onKeyUp","onKeyUpCapture","onAbort","onAbortCapture","onCanPlay","onCanPlayCapture","onCanPlayThrough","onCanPlayThroughCapture","onDurationChange","onDurationChangeCapture","onEmptied","onEmptiedCapture","onEncrypted","onEncryptedCapture","onEnded","onEndedCapture","onLoadedData","onLoadedDataCapture","onLoadedMetadata","onLoadedMetadataCapture","onLoadStart","onLoadStartCapture","onPause","onPauseCapture","onPlay","onPlayCapture","onPlaying","onPlayingCapture","onProgress","onProgressCapture","onRateChange","onRateChangeCapture","onSeeked","onSeekedCapture","onSeeking","onSeekingCapture","onStalled","onStalledCapture","onSuspend","onSuspendCapture","onTimeUpdate","onTimeUpdateCapture","onVolumeChange","onVolumeChangeCapture","onWaiting","onWaitingCapture","onAuxClick","onAuxClickCapture","onClick","onClickCapture","onContextMenu","onContextMenuCapture","onDoubleClick","onDoubleClickCapture","onDrag","onDragCapture","onDragEnd","onDragEndCapture","onDragEnter","onDragEnterCapture","onDragExit","onDragExitCapture","onDragLeave","onDragLeaveCapture","onDragOver","onDragOverCapture","onDragStart","onDragStartCapture","onDrop","onDropCapture","onMouseDown","onMouseDownCapture","onMouseEnter","onMouseLeave","onMouseMove","onMouseMoveCapture","onMouseOut","onMouseOutCapture","onMouseOver","onMouseOverCapture","onMouseUp","onMouseUpCapture","onSelect","onSelectCapture","onTouchCancel","onTouchCancelCapture","onTouchEnd","onTouchEndCapture","onTouchMove","onTouchMoveCapture","onTouchStart","onTouchStartCapture","onPointerDown","onPointerDownCapture","onPointerMove","onPointerMoveCapture","onPointerUp","onPointerUpCapture","onPointerCancel","onPointerCancelCapture","onPointerEnter","onPointerEnterCapture","onPointerLeave","onPointerLeaveCapture","onPointerOver","onPointerOverCapture","onPointerOut","onPointerOutCapture","onGotPointerCapture","onGotPointerCaptureCapture","onLostPointerCapture","onLostPointerCaptureCapture","onScroll","onScrollCapture","onWheel","onWheelCapture","onAnimationStart","onAnimationStartCapture","onAnimationEnd","onAnimationEndCapture","onAnimationIteration","onAnimationIterationCapture","onTransitionEnd","onTransitionEndCapture"];function jv(e){if(typeof e!="string")return!1;var t=iz;return t.includes(e)}var oz=["aria-activedescendant","aria-atomic","aria-autocomplete","aria-busy","aria-checked","aria-colcount","aria-colindex","aria-colspan","aria-controls","aria-current","aria-describedby","aria-details","aria-disabled","aria-errormessage","aria-expanded","aria-flowto","aria-haspopup","aria-hidden","aria-invalid","aria-keyshortcuts","aria-label","aria-labelledby","aria-level","aria-live","aria-modal","aria-multiline","aria-multiselectable","aria-orientation","aria-owns","aria-placeholder","aria-posinset","aria-pressed","aria-readonly","aria-relevant","aria-required","aria-roledescription","aria-rowcount","aria-rowindex","aria-rowspan","aria-selected","aria-setsize","aria-sort","aria-valuemax","aria-valuemin","aria-valuenow","aria-valuetext","className","color","height","id","lang","max","media","method","min","name","style","target","width","role","tabIndex","accentHeight","accumulate","additive","alignmentBaseline","allowReorder","alphabetic","amplitude","arabicForm","ascent","attributeName","attributeType","autoReverse","azimuth","baseFrequency","baselineShift","baseProfile","bbox","begin","bias","by","calcMode","capHeight","clip","clipPath","clipPathUnits","clipRule","colorInterpolation","colorInterpolationFilters","colorProfile","colorRendering","contentScriptType","contentStyleType","cursor","cx","cy","d","decelerate","descent","diffuseConstant","direction","display","divisor","dominantBaseline","dur","dx","dy","edgeMode","elevation","enableBackground","end","exponent","externalResourcesRequired","fill","fillOpacity","fillRule","filter","filterRes","filterUnits","floodColor","floodOpacity","focusable","fontFamily","fontSize","fontSizeAdjust","fontStretch","fontStyle","fontVariant","fontWeight","format","from","fx","fy","g1","g2","glyphName","glyphOrientationHorizontal","glyphOrientationVertical","glyphRef","gradientTransform","gradientUnits","hanging","horizAdvX","horizOriginX","href","ideographic","imageRendering","in2","in","intercept","k1","k2","k3","k4","k","kernelMatrix","kernelUnitLength","kerning","keyPoints","keySplines","keyTimes","lengthAdjust","letterSpacing","lightingColor","limitingConeAngle","local","markerEnd","markerHeight","markerMid","markerStart","markerUnits","markerWidth","mask","maskContentUnits","maskUnits","mathematical","mode","numOctaves","offset","opacity","operator","order","orient","orientation","origin","overflow","overlinePosition","overlineThickness","paintOrder","panose1","pathLength","patternContentUnits","patternTransform","patternUnits","pointerEvents","pointsAtX","pointsAtY","pointsAtZ","preserveAlpha","preserveAspectRatio","primitiveUnits","r","radius","refX","refY","renderingIntent","repeatCount","repeatDur","requiredExtensions","requiredFeatures","restart","result","rotate","rx","ry","seed","shapeRendering","slope","spacing","specularConstant","specularExponent","speed","spreadMethod","startOffset","stdDeviation","stemh","stemv","stitchTiles","stopColor","stopOpacity","strikethroughPosition","strikethroughThickness","string","stroke","strokeDasharray","strokeDashoffset","strokeLinecap","strokeLinejoin","strokeMiterlimit","strokeOpacity","strokeWidth","surfaceScale","systemLanguage","tableValues","targetX","targetY","textAnchor","textDecoration","textLength","textRendering","to","transform","u1","u2","underlinePosition","underlineThickness","unicode","unicodeBidi","unicodeRange","unitsPerEm","vAlphabetic","values","vectorEffect","version","vertAdvY","vertOriginX","vertOriginY","vHanging","vIdeographic","viewTarget","visibility","vMathematical","widths","wordSpacing","writingMode","x1","x2","x","xChannelSelector","xHeight","xlinkActuate","xlinkArcrole","xlinkHref","xlinkRole","xlinkShow","xlinkTitle","xlinkType","xmlBase","xmlLang","xmlns","xmlnsXlink","xmlSpace","y1","y2","y","yChannelSelector","z","zoomAndPan","ref","key","angle"];function GE(e){if(typeof e!="string")return!1;var t=oz;return t.includes(e)}function KE(e){return typeof e=="string"&&e.startsWith("data-")}function mr(e){var t=Object.entries(e).filter(n=>{var[r]=n;return GE(r)||KE(r)});return Object.fromEntries(t)}function Af(e){if(e==null)return null;if(x.isValidElement(e)&&typeof e.props=="object"&&e.props!==null){var t=e.props;return mr(t)}return typeof e=="object"&&!Array.isArray(e)?mr(e):null}function In(e){var t=Object.entries(e).filter(n=>{var[r]=n;return GE(r)||KE(r)||jv(r)});return Object.fromEntries(t)}function lz(e){return e==null?null:x.isValidElement(e)?In(e.props):typeof e=="object"&&!Array.isArray(e)?In(e):null}var uz=["children","width","height","viewBox","className","style","title","desc"];function vg(){return vg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},vg.apply(null,arguments)}function sz(e,t){if(e==null)return{};var n,r,o=cz(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(r=0;r<u.length;r++)n=u[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function cz(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var XE=x.forwardRef((e,t)=>{var{children:n,width:r,height:o,viewBox:u,className:s,style:f,title:d,desc:h}=e,p=sz(e,uz),g=u||{width:r,height:o,x:0,y:0},y=nt("recharts-surface",s);return x.createElement("svg",vg({},In(p),{className:y,width:r,height:o,style:f,viewBox:"".concat(g.x," ").concat(g.y," ").concat(g.width," ").concat(g.height),ref:t}),x.createElement("title",null,d),x.createElement("desc",null,h),n)}),fz=["children","className"];function yg(){return yg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},yg.apply(null,arguments)}function dz(e,t){if(e==null)return{};var n,r,o=hz(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(r=0;r<u.length;r++)n=u[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function hz(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var Lo=x.forwardRef((e,t)=>{var{children:n,className:r}=e,o=dz(e,fz),u=nt("recharts-layer",r);return x.createElement("g",yg({className:u},In(o),{ref:t}),n)}),pz=x.createContext(null);function ft(e){return function(){return e}}const bg=Math.PI,xg=2*bg,oi=1e-6,mz=xg-oi;function VE(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function gz(e){let t=Math.floor(e);if(!(t>=0))throw new Error(`invalid digits: ${e}`);if(t>15)return VE;const n=10**t;return function(r){this._+=r[0];for(let o=1,u=r.length;o<u;++o)this._+=Math.round(arguments[o]*n)/n+r[o]}}class vz{constructor(t){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=t==null?VE:gz(t)}moveTo(t,n){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(t,n){this._append`L${this._x1=+t},${this._y1=+n}`}quadraticCurveTo(t,n,r,o){this._append`Q${+t},${+n},${this._x1=+r},${this._y1=+o}`}bezierCurveTo(t,n,r,o,u,s){this._append`C${+t},${+n},${+r},${+o},${this._x1=+u},${this._y1=+s}`}arcTo(t,n,r,o,u){if(t=+t,n=+n,r=+r,o=+o,u=+u,u<0)throw new Error(`negative radius: ${u}`);let s=this._x1,f=this._y1,d=r-t,h=o-n,p=s-t,g=f-n,y=p*p+g*g;if(this._x1===null)this._append`M${this._x1=t},${this._y1=n}`;else if(y>oi)if(!(Math.abs(g*d-h*p)>oi)||!u)this._append`L${this._x1=t},${this._y1=n}`;else{let b=r-s,S=o-f,A=d*d+h*h,w=b*b+S*S,j=Math.sqrt(A),M=Math.sqrt(y),k=u*Math.tan((bg-Math.acos((A+y-w)/(2*j*M)))/2),P=k/M,D=k/j;Math.abs(P-1)>oi&&this._append`L${t+P*p},${n+P*g}`,this._append`A${u},${u},0,0,${+(g*b>p*S)},${this._x1=t+D*d},${this._y1=n+D*h}`}}arc(t,n,r,o,u,s){if(t=+t,n=+n,r=+r,s=!!s,r<0)throw new Error(`negative radius: ${r}`);let f=r*Math.cos(o),d=r*Math.sin(o),h=t+f,p=n+d,g=1^s,y=s?o-u:u-o;this._x1===null?this._append`M${h},${p}`:(Math.abs(this._x1-h)>oi||Math.abs(this._y1-p)>oi)&&this._append`L${h},${p}`,r&&(y<0&&(y=y%xg+xg),y>mz?this._append`A${r},${r},0,1,${g},${t-f},${n-d}A${r},${r},0,1,${g},${this._x1=h},${this._y1=p}`:y>oi&&this._append`A${r},${r},0,${+(y>=bg)},${g},${this._x1=t+r*Math.cos(u)},${this._y1=n+r*Math.sin(u)}`)}rect(t,n,r,o){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${r=+r}v${+o}h${-r}Z`}toString(){return this._}}function ZE(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{const r=Math.floor(n);if(!(r>=0))throw new RangeError(`invalid digits: ${n}`);t=r}return e},()=>new vz(t)}function Cv(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function QE(e){this._context=e}QE.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:this._context.lineTo(e,t);break}}};function Ef(e){return new QE(e)}function FE(e){return e[0]}function WE(e){return e[1]}function JE(e,t){var n=ft(!0),r=null,o=Ef,u=null,s=ZE(f);e=typeof e=="function"?e:e===void 0?FE:ft(e),t=typeof t=="function"?t:t===void 0?WE:ft(t);function f(d){var h,p=(d=Cv(d)).length,g,y=!1,b;for(r==null&&(u=o(b=s())),h=0;h<=p;++h)!(h<p&&n(g=d[h],h,d))===y&&((y=!y)?u.lineStart():u.lineEnd()),y&&u.point(+e(g,h,d),+t(g,h,d));if(b)return u=null,b+""||null}return f.x=function(d){return arguments.length?(e=typeof d=="function"?d:ft(+d),f):e},f.y=function(d){return arguments.length?(t=typeof d=="function"?d:ft(+d),f):t},f.defined=function(d){return arguments.length?(n=typeof d=="function"?d:ft(!!d),f):n},f.curve=function(d){return arguments.length?(o=d,r!=null&&(u=o(r)),f):o},f.context=function(d){return arguments.length?(d==null?r=u=null:u=o(r=d),f):r},f}function tc(e,t,n){var r=null,o=ft(!0),u=null,s=Ef,f=null,d=ZE(h);e=typeof e=="function"?e:e===void 0?FE:ft(+e),t=typeof t=="function"?t:ft(t===void 0?0:+t),n=typeof n=="function"?n:n===void 0?WE:ft(+n);function h(g){var y,b,S,A=(g=Cv(g)).length,w,j=!1,M,k=new Array(A),P=new Array(A);for(u==null&&(f=s(M=d())),y=0;y<=A;++y){if(!(y<A&&o(w=g[y],y,g))===j)if(j=!j)b=y,f.areaStart(),f.lineStart();else{for(f.lineEnd(),f.lineStart(),S=y-1;S>=b;--S)f.point(k[S],P[S]);f.lineEnd(),f.areaEnd()}j&&(k[y]=+e(w,y,g),P[y]=+t(w,y,g),f.point(r?+r(w,y,g):k[y],n?+n(w,y,g):P[y]))}if(M)return f=null,M+""||null}function p(){return JE().defined(o).curve(s).context(u)}return h.x=function(g){return arguments.length?(e=typeof g=="function"?g:ft(+g),r=null,h):e},h.x0=function(g){return arguments.length?(e=typeof g=="function"?g:ft(+g),h):e},h.x1=function(g){return arguments.length?(r=g==null?null:typeof g=="function"?g:ft(+g),h):r},h.y=function(g){return arguments.length?(t=typeof g=="function"?g:ft(+g),n=null,h):t},h.y0=function(g){return arguments.length?(t=typeof g=="function"?g:ft(+g),h):t},h.y1=function(g){return arguments.length?(n=g==null?null:typeof g=="function"?g:ft(+g),h):n},h.lineX0=h.lineY0=function(){return p().x(e).y(t)},h.lineY1=function(){return p().x(e).y(n)},h.lineX1=function(){return p().x(r).y(t)},h.defined=function(g){return arguments.length?(o=typeof g=="function"?g:ft(!!g),h):o},h.curve=function(g){return arguments.length?(s=g,u!=null&&(f=s(u)),h):s},h.context=function(g){return arguments.length?(g==null?u=f=null:f=s(u=g),h):u},h}class eO{constructor(t,n){this._context=t,this._x=n}areaStart(){this._line=0}areaEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line}point(t,n){switch(t=+t,n=+n,this._point){case 0:{this._point=1,this._line?this._context.lineTo(t,n):this._context.moveTo(t,n);break}case 1:this._point=2;default:{this._x?this._context.bezierCurveTo(this._x0=(this._x0+t)/2,this._y0,this._x0,n,t,n):this._context.bezierCurveTo(this._x0,this._y0=(this._y0+n)/2,t,this._y0,t,n);break}}this._x0=t,this._y0=n}}function yz(e){return new eO(e,!0)}function bz(e){return new eO(e,!1)}function Pc(){}function Rc(e,t,n){e._context.bezierCurveTo((2*e._x0+e._x1)/3,(2*e._y0+e._y1)/3,(e._x0+2*e._x1)/3,(e._y0+2*e._y1)/3,(e._x0+4*e._x1+t)/6,(e._y0+4*e._y1+n)/6)}function tO(e){this._context=e}tO.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:Rc(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:Rc(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function xz(e){return new tO(e)}function nO(e){this._context=e}nO.prototype={areaStart:Pc,areaEnd:Pc,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._y0=this._y1=this._y2=this._y3=this._y4=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x2,this._y2),this._context.closePath();break}case 2:{this._context.moveTo((this._x2+2*this._x3)/3,(this._y2+2*this._y3)/3),this._context.lineTo((this._x3+2*this._x2)/3,(this._y3+2*this._y2)/3),this._context.closePath();break}case 3:{this.point(this._x2,this._y2),this.point(this._x3,this._y3),this.point(this._x4,this._y4);break}}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x2=e,this._y2=t;break;case 1:this._point=2,this._x3=e,this._y3=t;break;case 2:this._point=3,this._x4=e,this._y4=t,this._context.moveTo((this._x0+4*this._x1+e)/6,(this._y0+4*this._y1+t)/6);break;default:Rc(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function wz(e){return new nO(e)}function rO(e){this._context=e}rO.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3;var n=(this._x0+4*this._x1+e)/6,r=(this._y0+4*this._y1+t)/6;this._line?this._context.lineTo(n,r):this._context.moveTo(n,r);break;case 3:this._point=4;default:Rc(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function Sz(e){return new rO(e)}function aO(e){this._context=e}aO.prototype={areaStart:Pc,areaEnd:Pc,lineStart:function(){this._point=0},lineEnd:function(){this._point&&this._context.closePath()},point:function(e,t){e=+e,t=+t,this._point?this._context.lineTo(e,t):(this._point=1,this._context.moveTo(e,t))}};function Az(e){return new aO(e)}function ww(e){return e<0?-1:1}function Sw(e,t,n){var r=e._x1-e._x0,o=t-e._x1,u=(e._y1-e._y0)/(r||o<0&&-0),s=(n-e._y1)/(o||r<0&&-0),f=(u*o+s*r)/(r+o);return(ww(u)+ww(s))*Math.min(Math.abs(u),Math.abs(s),.5*Math.abs(f))||0}function Aw(e,t){var n=e._x1-e._x0;return n?(3*(e._y1-e._y0)/n-t)/2:t}function zp(e,t,n){var r=e._x0,o=e._y0,u=e._x1,s=e._y1,f=(u-r)/3;e._context.bezierCurveTo(r+f,o+f*t,u-f,s-f*n,u,s)}function Nc(e){this._context=e}Nc.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:zp(this,this._t0,Aw(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){var n=NaN;if(e=+e,t=+t,!(e===this._x1&&t===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,zp(this,Aw(this,n=Sw(this,e,t)),n);break;default:zp(this,this._t0,n=Sw(this,e,t));break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t,this._t0=n}}};function iO(e){this._context=new oO(e)}(iO.prototype=Object.create(Nc.prototype)).point=function(e,t){Nc.prototype.point.call(this,t,e)};function oO(e){this._context=e}oO.prototype={moveTo:function(e,t){this._context.moveTo(t,e)},closePath:function(){this._context.closePath()},lineTo:function(e,t){this._context.lineTo(t,e)},bezierCurveTo:function(e,t,n,r,o,u){this._context.bezierCurveTo(t,e,r,n,u,o)}};function Ez(e){return new Nc(e)}function Oz(e){return new iO(e)}function lO(e){this._context=e}lO.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=[],this._y=[]},lineEnd:function(){var e=this._x,t=this._y,n=e.length;if(n)if(this._line?this._context.lineTo(e[0],t[0]):this._context.moveTo(e[0],t[0]),n===2)this._context.lineTo(e[1],t[1]);else for(var r=Ew(e),o=Ew(t),u=0,s=1;s<n;++u,++s)this._context.bezierCurveTo(r[0][u],o[0][u],r[1][u],o[1][u],e[s],t[s]);(this._line||this._line!==0&&n===1)&&this._context.closePath(),this._line=1-this._line,this._x=this._y=null},point:function(e,t){this._x.push(+e),this._y.push(+t)}};function Ew(e){var t,n=e.length-1,r,o=new Array(n),u=new Array(n),s=new Array(n);for(o[0]=0,u[0]=2,s[0]=e[0]+2*e[1],t=1;t<n-1;++t)o[t]=1,u[t]=4,s[t]=4*e[t]+2*e[t+1];for(o[n-1]=2,u[n-1]=7,s[n-1]=8*e[n-1]+e[n],t=1;t<n;++t)r=o[t]/u[t-1],u[t]-=r,s[t]-=r*s[t-1];for(o[n-1]=s[n-1]/u[n-1],t=n-2;t>=0;--t)o[t]=(s[t]-o[t+1])/u[t];for(u[n-1]=(e[n]+o[n-1])/2,t=0;t<n-1;++t)u[t]=2*e[t+1]-o[t+1];return[o,u]}function Tz(e){return new lO(e)}function Of(e,t){this._context=e,this._t=t}Of.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=this._y=NaN,this._point=0},lineEnd:function(){0<this._t&&this._t<1&&this._point===2&&this._context.lineTo(this._x,this._y),(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line>=0&&(this._t=1-this._t,this._line=1-this._line)},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:{if(this._t<=0)this._context.lineTo(this._x,t),this._context.lineTo(e,t);else{var n=this._x*(1-this._t)+e*this._t;this._context.lineTo(n,this._y),this._context.lineTo(n,t)}break}}this._x=e,this._y=t}};function jz(e){return new Of(e,.5)}function Cz(e){return new Of(e,0)}function Mz(e){return new Of(e,1)}function jo(e,t){if((s=e.length)>1)for(var n=1,r,o,u=e[t[0]],s,f=u.length;n<s;++n)for(o=u,u=e[t[n]],r=0;r<f;++r)u[r][1]+=u[r][0]=isNaN(o[r][1])?o[r][0]:o[r][1]}function wg(e){for(var t=e.length,n=new Array(t);--t>=0;)n[t]=t;return n}function kz(e,t){return e[t]}function _z(e){const t=[];return t.key=e,t}function Dz(){var e=ft([]),t=wg,n=jo,r=kz;function o(u){var s=Array.from(e.apply(this,arguments),_z),f,d=s.length,h=-1,p;for(const g of u)for(f=0,++h;f<d;++f)(s[f][h]=[0,+r(g,s[f].key,h,u)]).data=g;for(f=0,p=Cv(t(s));f<d;++f)s[p[f]].index=f;return n(s,p),s}return o.keys=function(u){return arguments.length?(e=typeof u=="function"?u:ft(Array.from(u)),o):e},o.value=function(u){return arguments.length?(r=typeof u=="function"?u:ft(+u),o):r},o.order=function(u){return arguments.length?(t=u==null?wg:typeof u=="function"?u:ft(Array.from(u)),o):t},o.offset=function(u){return arguments.length?(n=u??jo,o):n},o}function zz(e,t){if((r=e.length)>0){for(var n,r,o=0,u=e[0].length,s;o<u;++o){for(s=n=0;n<r;++n)s+=e[n][o][1]||0;if(s)for(n=0;n<r;++n)e[n][o][1]/=s}jo(e,t)}}function Pz(e,t){if((o=e.length)>0){for(var n=0,r=e[t[0]],o,u=r.length;n<u;++n){for(var s=0,f=0;s<o;++s)f+=e[s][n][1]||0;r[n][1]+=r[n][0]=-f/2}jo(e,t)}}function Rz(e,t){if(!(!((s=e.length)>0)||!((u=(o=e[t[0]]).length)>0))){for(var n=0,r=1,o,u,s;r<u;++r){for(var f=0,d=0,h=0;f<s;++f){for(var p=e[t[f]],g=p[r][1]||0,y=p[r-1][1]||0,b=(g-y)/2,S=0;S<f;++S){var A=e[t[S]],w=A[r][1]||0,j=A[r-1][1]||0;b+=w-j}d+=g,h+=b*g}o[r-1][1]+=o[r-1][0]=n,d&&(n-=h/d)}o[r-1][1]+=o[r-1][0]=n,jo(e,t)}}var Pp={},Rp={},Ow;function Nz(){return Ow||(Ow=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==="__proto__"}e.isUnsafeProperty=t})(Rp)),Rp}var Np={},Tw;function uO(){return Tw||(Tw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){switch(typeof n){case"number":case"symbol":return!1;case"string":return n.includes(".")||n.includes("[")||n.includes("]")}}e.isDeepKey=t})(Np)),Np}var Lp={},jw;function Mv(){return jw||(jw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="string"||typeof n=="symbol"?n:Object.is(n?.valueOf?.(),-0)?"-0":String(n)}e.toKey=t})(Lp)),Lp}var $p={},Up={},Cw;function Lz(){return Cw||(Cw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){if(n==null)return"";if(typeof n=="string")return n;if(Array.isArray(n))return n.map(t).join(",");const r=String(n);return r==="0"&&Object.is(Number(n),-0)?"-0":r}e.toString=t})(Up)),Up}var Mw;function kv(){return Mw||(Mw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Lz(),n=Mv();function r(o){if(Array.isArray(o))return o.map(n.toKey);if(typeof o=="symbol")return[o];o=t.toString(o);const u=[],s=o.length;if(s===0)return u;let f=0,d="",h="",p=!1;for(o.charCodeAt(0)===46&&(u.push(""),f++);f<s;){const g=o[f];h?g==="\\"&&f+1<s?(f++,d+=o[f]):g===h?h="":d+=g:p?g==='"'||g==="'"?h=g:g==="]"?(p=!1,u.push(d),d=""):d+=g:g==="["?(p=!0,d&&(u.push(d),d="")):g==="."?d&&(u.push(d),d=""):d+=g,f++}return d&&u.push(d),u}e.toPath=r})($p)),$p}var kw;function _v(){return kw||(kw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Nz(),n=uO(),r=Mv(),o=kv();function u(f,d,h){if(f==null)return h;switch(typeof d){case"string":{if(t.isUnsafeProperty(d))return h;const p=f[d];return p===void 0?n.isDeepKey(d)?u(f,o.toPath(d),h):h:p}case"number":case"symbol":{typeof d=="number"&&(d=r.toKey(d));const p=f[d];return p===void 0?h:p}default:{if(Array.isArray(d))return s(f,d,h);if(Object.is(d?.valueOf(),-0)?d="-0":d=String(d),t.isUnsafeProperty(d))return h;const p=f[d];return p===void 0?h:p}}}function s(f,d,h){if(d.length===0)return h;let p=f;for(let g=0;g<d.length;g++){if(p==null||t.isUnsafeProperty(d[g]))return h;p=p[d[g]]}return p===void 0?h:p}e.get=u})(Pp)),Pp}var Bp,_w;function $z(){return _w||(_w=1,Bp=_v().get),Bp}var Uz=$z();const Tf=Ei(Uz);var Bn=e=>e===0?0:e>0?1:-1,ar=e=>typeof e=="number"&&e!=+e,Kr=e=>typeof e=="string"&&e.indexOf("%")===e.length-1,we=e=>(typeof e=="number"||e instanceof Number)&&!ar(e),gr=e=>we(e)||typeof e=="string",Bz=0,cu=e=>{var t=++Bz;return"".concat(e||"").concat(t)},Na=function(t,n){var r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1;if(!we(t)&&typeof t!="string")return r;var u;if(Kr(t)){if(n==null)return r;var s=t.indexOf("%");u=n*parseFloat(t.slice(0,s))/100}else u=+t;return ar(u)&&(u=r),o&&n!=null&&u>n&&(u=n),u},sO=e=>{if(!Array.isArray(e))return!1;for(var t=e.length,n={},r=0;r<t;r++)if(!n[e[r]])n[e[r]]=!0;else return!0;return!1};function Rr(e,t,n){return we(e)&&we(t)?e+n*(t-e):t}function cO(e,t,n){if(!(!e||!e.length))return e.find(r=>r&&(typeof t=="function"?t(r):Tf(r,t))===n)}var _t=e=>e===null||typeof e>"u",Dv=e=>_t(e)?e:"".concat(e.charAt(0).toUpperCase()).concat(e.slice(1)),zv=(e,t)=>{if(!e||typeof e=="function"||typeof e=="boolean")return null;var n=e;if(x.isValidElement(e)&&(n=e.props),typeof n!="object"&&typeof n!="function")return null;var r={};return Object.keys(n).forEach(o=>{jv(o)&&(r[o]=(u=>n[o](n,u)))}),r},qz=(e,t,n)=>r=>(e(t,n,r),null),Iz=(e,t,n)=>{if(e===null||typeof e!="object"&&typeof e!="function")return null;var r=null;return Object.keys(e).forEach(o=>{var u=e[o];jv(o)&&typeof u=="function"&&(r||(r={}),r[o]=qz(u,t,n))}),r},qp={},Ip={},Dw;function Hz(){return Dw||(Dw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,r){const o=new Map;for(let u=0;u<n.length;u++){const s=n[u],f=r(s);o.has(f)||o.set(f,s)}return Array.from(o.values())}e.uniqBy=t})(Ip)),Ip}var Hp={},zw;function fO(){return zw||(zw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n}e.identity=t})(Hp)),Hp}var Yp={},Gp={},Kp={},Pw;function Yz(){return Pw||(Pw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Number.isSafeInteger(n)&&n>=0}e.isLength=t})(Kp)),Kp}var Rw;function Pv(){return Rw||(Rw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Yz();function n(r){return r!=null&&typeof r!="function"&&t.isLength(r.length)}e.isArrayLike=n})(Gp)),Gp}var Xp={},Nw;function Gz(){return Nw||(Nw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="object"&&n!==null}e.isObjectLike=t})(Xp)),Xp}var Lw;function Kz(){return Lw||(Lw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Pv(),n=Gz();function r(o){return n.isObjectLike(o)&&t.isArrayLike(o)}e.isArrayLikeObject=r})(Yp)),Yp}var Vp={},Zp={},$w;function Xz(){return $w||($w=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=_v();function n(r){return function(o){return t.get(o,r)}}e.property=n})(Zp)),Zp}var Qp={},Fp={},Wp={},Jp={},Uw;function dO(){return Uw||(Uw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n!==null&&(typeof n=="object"||typeof n=="function")}e.isObject=t})(Jp)),Jp}var em={},Bw;function hO(){return Bw||(Bw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null||typeof n!="object"&&typeof n!="function"}e.isPrimitive=t})(em)),em}var tm={},qw;function pO(){return qw||(qw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,r){return n===r||Number.isNaN(n)&&Number.isNaN(r)}e.eq=t})(tm)),tm}var Iw;function Vz(){return Iw||(Iw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Rv(),n=dO(),r=hO(),o=pO();function u(g,y,b){return typeof b!="function"?t.isMatch(g,y):s(g,y,function S(A,w,j,M,k,P){const D=b(A,w,j,M,k,P);return D!==void 0?!!D:s(A,w,S,P)},new Map)}function s(g,y,b,S){if(y===g)return!0;switch(typeof y){case"object":return f(g,y,b,S);case"function":return Object.keys(y).length>0?s(g,{...y},b,S):o.eq(g,y);default:return n.isObject(g)?typeof y=="string"?y==="":!0:o.eq(g,y)}}function f(g,y,b,S){if(y==null)return!0;if(Array.isArray(y))return h(g,y,b,S);if(y instanceof Map)return d(g,y,b,S);if(y instanceof Set)return p(g,y,b,S);const A=Object.keys(y);if(g==null)return A.length===0;if(A.length===0)return!0;if(S&&S.has(y))return S.get(y)===g;S&&S.set(y,g);try{for(let w=0;w<A.length;w++){const j=A[w];if(!r.isPrimitive(g)&&!(j in g)||y[j]===void 0&&g[j]!==void 0||y[j]===null&&g[j]!==null||!b(g[j],y[j],j,g,y,S))return!1}return!0}finally{S&&S.delete(y)}}function d(g,y,b,S){if(y.size===0)return!0;if(!(g instanceof Map))return!1;for(const[A,w]of y.entries()){const j=g.get(A);if(b(j,w,A,g,y,S)===!1)return!1}return!0}function h(g,y,b,S){if(y.length===0)return!0;if(!Array.isArray(g))return!1;const A=new Set;for(let w=0;w<y.length;w++){const j=y[w];let M=!1;for(let k=0;k<g.length;k++){if(A.has(k))continue;const P=g[k];let D=!1;if(b(P,j,w,g,y,S)&&(D=!0),D){A.add(k),M=!0;break}}if(!M)return!1}return!0}function p(g,y,b,S){return y.size===0?!0:g instanceof Set?h([...g],[...y],b,S):!1}e.isMatchWith=u,e.isSetMatch=p})(Wp)),Wp}var Hw;function Rv(){return Hw||(Hw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Vz();function n(r,o){return t.isMatchWith(r,o,()=>{})}e.isMatch=n})(Fp)),Fp}var nm={},rm={},am={},Yw;function Zz(){return Yw||(Yw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Object.getOwnPropertySymbols(n).filter(r=>Object.prototype.propertyIsEnumerable.call(n,r))}e.getSymbols=t})(am)),am}var im={},Gw;function mO(){return Gw||(Gw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n==null?n===void 0?"[object Undefined]":"[object Null]":Object.prototype.toString.call(n)}e.getTag=t})(im)),im}var om={},Kw;function gO(){return Kw||(Kw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t="[object RegExp]",n="[object String]",r="[object Number]",o="[object Boolean]",u="[object Arguments]",s="[object Symbol]",f="[object Date]",d="[object Map]",h="[object Set]",p="[object Array]",g="[object Function]",y="[object ArrayBuffer]",b="[object Object]",S="[object Error]",A="[object DataView]",w="[object Uint8Array]",j="[object Uint8ClampedArray]",M="[object Uint16Array]",k="[object Uint32Array]",P="[object BigUint64Array]",D="[object Int8Array]",L="[object Int16Array]",Y="[object Int32Array]",Q="[object BigInt64Array]",W="[object Float32Array]",le="[object Float64Array]";e.argumentsTag=u,e.arrayBufferTag=y,e.arrayTag=p,e.bigInt64ArrayTag=Q,e.bigUint64ArrayTag=P,e.booleanTag=o,e.dataViewTag=A,e.dateTag=f,e.errorTag=S,e.float32ArrayTag=W,e.float64ArrayTag=le,e.functionTag=g,e.int16ArrayTag=L,e.int32ArrayTag=Y,e.int8ArrayTag=D,e.mapTag=d,e.numberTag=r,e.objectTag=b,e.regexpTag=t,e.setTag=h,e.stringTag=n,e.symbolTag=s,e.uint16ArrayTag=M,e.uint32ArrayTag=k,e.uint8ArrayTag=w,e.uint8ClampedArrayTag=j})(om)),om}var lm={},Xw;function Qz(){return Xw||(Xw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}e.isTypedArray=t})(lm)),lm}var Vw;function vO(){return Vw||(Vw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Zz(),n=mO(),r=gO(),o=hO(),u=Qz();function s(p,g){return f(p,void 0,p,new Map,g)}function f(p,g,y,b=new Map,S=void 0){const A=S?.(p,g,y,b);if(A!==void 0)return A;if(o.isPrimitive(p))return p;if(b.has(p))return b.get(p);if(Array.isArray(p)){const w=new Array(p.length);b.set(p,w);for(let j=0;j<p.length;j++)w[j]=f(p[j],j,y,b,S);return Object.hasOwn(p,"index")&&(w.index=p.index),Object.hasOwn(p,"input")&&(w.input=p.input),w}if(p instanceof Date)return new Date(p.getTime());if(p instanceof RegExp){const w=new RegExp(p.source,p.flags);return w.lastIndex=p.lastIndex,w}if(p instanceof Map){const w=new Map;b.set(p,w);for(const[j,M]of p)w.set(j,f(M,j,y,b,S));return w}if(p instanceof Set){const w=new Set;b.set(p,w);for(const j of p)w.add(f(j,void 0,y,b,S));return w}if(typeof Buffer<"u"&&Buffer.isBuffer(p))return p.subarray();if(u.isTypedArray(p)){const w=new(Object.getPrototypeOf(p)).constructor(p.length);b.set(p,w);for(let j=0;j<p.length;j++)w[j]=f(p[j],j,y,b,S);return w}if(p instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&p instanceof SharedArrayBuffer)return p.slice(0);if(p instanceof DataView){const w=new DataView(p.buffer.slice(0),p.byteOffset,p.byteLength);return b.set(p,w),d(w,p,y,b,S),w}if(typeof File<"u"&&p instanceof File){const w=new File([p],p.name,{type:p.type});return b.set(p,w),d(w,p,y,b,S),w}if(typeof Blob<"u"&&p instanceof Blob){const w=new Blob([p],{type:p.type});return b.set(p,w),d(w,p,y,b,S),w}if(p instanceof Error){const w=new p.constructor;return b.set(p,w),w.message=p.message,w.name=p.name,w.stack=p.stack,w.cause=p.cause,d(w,p,y,b,S),w}if(p instanceof Boolean){const w=new Boolean(p.valueOf());return b.set(p,w),d(w,p,y,b,S),w}if(p instanceof Number){const w=new Number(p.valueOf());return b.set(p,w),d(w,p,y,b,S),w}if(p instanceof String){const w=new String(p.valueOf());return b.set(p,w),d(w,p,y,b,S),w}if(typeof p=="object"&&h(p)){const w=Object.create(Object.getPrototypeOf(p));return b.set(p,w),d(w,p,y,b,S),w}return p}function d(p,g,y=p,b,S){const A=[...Object.keys(g),...t.getSymbols(g)];for(let w=0;w<A.length;w++){const j=A[w],M=Object.getOwnPropertyDescriptor(p,j);(M==null||M.writable)&&(p[j]=f(g[j],j,y,b,S))}}function h(p){switch(n.getTag(p)){case r.argumentsTag:case r.arrayTag:case r.arrayBufferTag:case r.dataViewTag:case r.booleanTag:case r.dateTag:case r.float32ArrayTag:case r.float64ArrayTag:case r.int8ArrayTag:case r.int16ArrayTag:case r.int32ArrayTag:case r.mapTag:case r.numberTag:case r.objectTag:case r.regexpTag:case r.setTag:case r.stringTag:case r.symbolTag:case r.uint8ArrayTag:case r.uint8ClampedArrayTag:case r.uint16ArrayTag:case r.uint32ArrayTag:return!0;default:return!1}}e.cloneDeepWith=s,e.cloneDeepWithImpl=f,e.copyProperties=d})(rm)),rm}var Zw;function Fz(){return Zw||(Zw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=vO();function n(r){return t.cloneDeepWithImpl(r,void 0,r,new Map,void 0)}e.cloneDeep=n})(nm)),nm}var Qw;function Wz(){return Qw||(Qw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Rv(),n=Fz();function r(o){return o=n.cloneDeep(o),u=>t.isMatch(u,o)}e.matches=r})(Qp)),Qp}var um={},sm={},cm={},Fw;function Jz(){return Fw||(Fw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=vO(),n=gO();function r(o,u){return t.cloneDeepWith(o,(s,f,d,h)=>{const p=u?.(s,f,d,h);if(p!==void 0)return p;if(typeof o=="object")switch(Object.prototype.toString.call(o)){case n.numberTag:case n.stringTag:case n.booleanTag:{const g=new o.constructor(o?.valueOf());return t.copyProperties(g,o),g}case n.argumentsTag:{const g={};return t.copyProperties(g,o),g.length=o.length,g[Symbol.iterator]=o[Symbol.iterator],g}default:return}})}e.cloneDeepWith=r})(cm)),cm}var Ww;function eP(){return Ww||(Ww=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Jz();function n(r){return t.cloneDeepWith(r)}e.cloneDeep=n})(sm)),sm}var fm={},dm={},Jw;function yO(){return Jw||(Jw=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=/^(?:0|[1-9]\d*)$/;function n(r,o=Number.MAX_SAFE_INTEGER){switch(typeof r){case"number":return Number.isInteger(r)&&r>=0&&r<o;case"symbol":return!1;case"string":return t.test(r)}}e.isIndex=n})(dm)),dm}var hm={},eS;function tP(){return eS||(eS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=mO();function n(r){return r!==null&&typeof r=="object"&&t.getTag(r)==="[object Arguments]"}e.isArguments=n})(hm)),hm}var tS;function nP(){return tS||(tS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=uO(),n=yO(),r=tP(),o=kv();function u(s,f){let d;if(Array.isArray(f)?d=f:typeof f=="string"&&t.isDeepKey(f)&&s?.[f]==null?d=o.toPath(f):d=[f],d.length===0)return!1;let h=s;for(let p=0;p<d.length;p++){const g=d[p];if((h==null||!Object.hasOwn(h,g))&&!((Array.isArray(h)||r.isArguments(h))&&n.isIndex(g)&&g<h.length))return!1;h=h[g]}return!0}e.has=u})(fm)),fm}var nS;function rP(){return nS||(nS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Rv(),n=Mv(),r=eP(),o=_v(),u=nP();function s(f,d){switch(typeof f){case"object":{Object.is(f?.valueOf(),-0)&&(f="-0");break}case"number":{f=n.toKey(f);break}}return d=r.cloneDeep(d),function(h){const p=o.get(h,f);return p===void 0?u.has(h,f):d===void 0?p===void 0:t.isMatch(p,d)}}e.matchesProperty=s})(um)),um}var rS;function aP(){return rS||(rS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=fO(),n=Xz(),r=Wz(),o=rP();function u(s){if(s==null)return t.identity;switch(typeof s){case"function":return s;case"object":return Array.isArray(s)&&s.length===2?o.matchesProperty(s[0],s[1]):r.matches(s);case"string":case"symbol":case"number":return n.property(s)}}e.iteratee=u})(Vp)),Vp}var aS;function iP(){return aS||(aS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=Hz(),n=fO(),r=Kz(),o=aP();function u(s,f=n.identity){return r.isArrayLikeObject(s)?t.uniqBy(Array.from(s),o.iteratee(f)):[]}e.uniqBy=u})(qp)),qp}var pm,iS;function oP(){return iS||(iS=1,pm=iP().uniqBy),pm}var lP=oP();const oS=Ei(lP);function uP(e,t,n){return t===!0?oS(e,n):typeof t=="function"?oS(e,t):e}var mm={exports:{}},gm={},vm={exports:{}},ym={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lS;function sP(){if(lS)return ym;lS=1;var e=vf();function t(g,y){return g===y&&(g!==0||1/g===1/y)||g!==g&&y!==y}var n=typeof Object.is=="function"?Object.is:t,r=e.useState,o=e.useEffect,u=e.useLayoutEffect,s=e.useDebugValue;function f(g,y){var b=y(),S=r({inst:{value:b,getSnapshot:y}}),A=S[0].inst,w=S[1];return u(function(){A.value=b,A.getSnapshot=y,d(A)&&w({inst:A})},[g,b,y]),o(function(){return d(A)&&w({inst:A}),g(function(){d(A)&&w({inst:A})})},[g]),s(b),b}function d(g){var y=g.getSnapshot;g=g.value;try{var b=y();return!n(g,b)}catch{return!0}}function h(g,y){return y()}var p=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?h:f;return ym.useSyncExternalStore=e.useSyncExternalStore!==void 0?e.useSyncExternalStore:p,ym}var uS;function cP(){return uS||(uS=1,vm.exports=sP()),vm.exports}/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sS;function fP(){if(sS)return gm;sS=1;var e=vf(),t=cP();function n(h,p){return h===p&&(h!==0||1/h===1/p)||h!==h&&p!==p}var r=typeof Object.is=="function"?Object.is:n,o=t.useSyncExternalStore,u=e.useRef,s=e.useEffect,f=e.useMemo,d=e.useDebugValue;return gm.useSyncExternalStoreWithSelector=function(h,p,g,y,b){var S=u(null);if(S.current===null){var A={hasValue:!1,value:null};S.current=A}else A=S.current;S=f(function(){function j(L){if(!M){if(M=!0,k=L,L=y(L),b!==void 0&&A.hasValue){var Y=A.value;if(b(Y,L))return P=Y}return P=L}if(Y=P,r(k,L))return Y;var Q=y(L);return b!==void 0&&b(Y,Q)?(k=L,Y):(k=L,P=Q)}var M=!1,k,P,D=g===void 0?null:g;return[function(){return j(p())},D===null?void 0:function(){return j(D())}]},[p,g,y,b]);var w=o(h,S[0],S[1]);return s(function(){A.hasValue=!0,A.value=w},[w]),d(w),w},gm}var cS;function dP(){return cS||(cS=1,mm.exports=fP()),mm.exports}var hP=dP(),Nv=x.createContext(null),pP=e=>e,Zt=()=>{var e=x.useContext(Nv);return e?e.store.dispatch:pP},jc=()=>{},mP=()=>jc,gP=(e,t)=>e===t;function ve(e){var t=x.useContext(Nv);return hP.useSyncExternalStoreWithSelector(t?t.subscription.addNestedSub:mP,t?t.store.getState:jc,t?t.store.getState:jc,t?e:jc,gP)}function vP(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function yP(e,t=`expected an object, instead received ${typeof e}`){if(typeof e!="object")throw new TypeError(t)}function bP(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){const n=e.map(r=>typeof r=="function"?`function ${r.name||"unnamed"}()`:typeof r).join(", ");throw new TypeError(`${t}[${n}]`)}}var fS=e=>Array.isArray(e)?e:[e];function xP(e){const t=Array.isArray(e[0])?e[0]:e;return bP(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function wP(e,t){const n=[],{length:r}=e;for(let o=0;o<r;o++)n.push(e[o].apply(null,t));return n}var SP=class{constructor(e){this.value=e}deref(){return this.value}},AP=typeof WeakRef<"u"?WeakRef:SP,EP=0,dS=1;function nc(){return{s:EP,v:void 0,o:null,p:null}}function bO(e,t={}){let n=nc();const{resultEqualityCheck:r}=t;let o,u=0;function s(){let f=n;const{length:d}=arguments;for(let g=0,y=d;g<y;g++){const b=arguments[g];if(typeof b=="function"||typeof b=="object"&&b!==null){let S=f.o;S===null&&(f.o=S=new WeakMap);const A=S.get(b);A===void 0?(f=nc(),S.set(b,f)):f=A}else{let S=f.p;S===null&&(f.p=S=new Map);const A=S.get(b);A===void 0?(f=nc(),S.set(b,f)):f=A}}const h=f;let p;if(f.s===dS)p=f.v;else if(p=e.apply(null,arguments),u++,r){const g=o?.deref?.()??o;g!=null&&r(g,p)&&(p=g,u!==0&&u--),o=typeof p=="object"&&p!==null||typeof p=="function"?new AP(p):p}return h.s=dS,h.v=p,p}return s.clearCache=()=>{n=nc(),s.resetResultsCount()},s.resultsCount=()=>u,s.resetResultsCount=()=>{u=0},s}function OP(e,...t){const n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,r=(...o)=>{let u=0,s=0,f,d={},h=o.pop();typeof h=="object"&&(d=h,h=o.pop()),vP(h,`createSelector expects an output function after the inputs, but received: [${typeof h}]`);const p={...n,...d},{memoize:g,memoizeOptions:y=[],argsMemoize:b=bO,argsMemoizeOptions:S=[]}=p,A=fS(y),w=fS(S),j=xP(o),M=g(function(){return u++,h.apply(null,arguments)},...A),k=b(function(){s++;const D=wP(j,arguments);return f=M.apply(null,D),f},...w);return Object.assign(k,{resultFunc:h,memoizedResultFunc:M,dependencies:j,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>f,recomputations:()=>u,resetRecomputations:()=>{u=0},memoize:g,argsMemoize:b})};return Object.assign(r,{withTypes:()=>r}),r}var G=OP(bO),TP=Object.assign((e,t=G)=>{yP(e,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`);const n=Object.keys(e),r=n.map(u=>e[u]);return t(r,(...u)=>u.reduce((s,f,d)=>(s[n[d]]=f,s),{}))},{withTypes:()=>TP}),bm={},xm={},wm={},hS;function jP(){return hS||(hS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(r){return typeof r=="symbol"?1:r===null?2:r===void 0?3:r!==r?4:0}const n=(r,o,u)=>{if(r!==o){const s=t(r),f=t(o);if(s===f&&s===0){if(r<o)return u==="desc"?1:-1;if(r>o)return u==="desc"?-1:1}return u==="desc"?f-s:s-f}return 0};e.compareValues=n})(wm)),wm}var Sm={},Am={},pS;function xO(){return pS||(pS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return typeof n=="symbol"||n instanceof Symbol}e.isSymbol=t})(Am)),Am}var mS;function CP(){return mS||(mS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=xO(),n=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,r=/^\w*$/;function o(u,s){return Array.isArray(u)?!1:typeof u=="number"||typeof u=="boolean"||u==null||t.isSymbol(u)?!0:typeof u=="string"&&(r.test(u)||!n.test(u))||s!=null&&Object.hasOwn(s,u)}e.isKey=o})(Sm)),Sm}var gS;function MP(){return gS||(gS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=jP(),n=CP(),r=kv();function o(u,s,f,d){if(u==null)return[];f=d?void 0:f,Array.isArray(u)||(u=Object.values(u)),Array.isArray(s)||(s=s==null?[null]:[s]),s.length===0&&(s=[null]),Array.isArray(f)||(f=f==null?[]:[f]),f=f.map(b=>String(b));const h=(b,S)=>{let A=b;for(let w=0;w<S.length&&A!=null;++w)A=A[S[w]];return A},p=(b,S)=>S==null||b==null?S:typeof b=="object"&&"key"in b?Object.hasOwn(S,b.key)?S[b.key]:h(S,b.path):typeof b=="function"?b(S):Array.isArray(b)?h(S,b):typeof S=="object"?S[b]:S,g=s.map(b=>(Array.isArray(b)&&b.length===1&&(b=b[0]),b==null||typeof b=="function"||Array.isArray(b)||n.isKey(b)?b:{key:b,path:r.toPath(b)}));return u.map(b=>({original:b,criteria:g.map(S=>p(S,b))})).slice().sort((b,S)=>{for(let A=0;A<g.length;A++){const w=t.compareValues(b.criteria[A],S.criteria[A],f[A]);if(w!==0)return w}return 0}).map(b=>b.original)}e.orderBy=o})(xm)),xm}var Em={},vS;function kP(){return vS||(vS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,r=1){const o=[],u=Math.floor(r),s=(f,d)=>{for(let h=0;h<f.length;h++){const p=f[h];Array.isArray(p)&&d<u?s(p,d+1):o.push(p)}};return s(n,0),o}e.flatten=t})(Em)),Em}var Om={},yS;function wO(){return yS||(yS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=yO(),n=Pv(),r=dO(),o=pO();function u(s,f,d){return r.isObject(d)&&(typeof f=="number"&&n.isArrayLike(d)&&t.isIndex(f)&&f<d.length||typeof f=="string"&&f in d)?o.eq(d[f],s):!1}e.isIterateeCall=u})(Om)),Om}var bS;function _P(){return bS||(bS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=MP(),n=kP(),r=wO();function o(u,...s){const f=s.length;return f>1&&r.isIterateeCall(u,s[0],s[1])?s=[]:f>2&&r.isIterateeCall(s[0],s[1],s[2])&&(s=[s[0]]),t.orderBy(u,n.flatten(s),["asc"])}e.sortBy=o})(bm)),bm}var Tm,xS;function DP(){return xS||(xS=1,Tm=_P().sortBy),Tm}var zP=DP();const jf=Ei(zP);var SO=e=>e.legend.settings,PP=e=>e.legend.size,RP=e=>e.legend.payload;G([RP,SO],(e,t)=>{var{itemSorter:n}=t,r=e.flat(1);return n?jf(r,n):r});var rc=1;function NP(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[],[t,n]=x.useState({height:0,left:0,top:0,width:0}),r=x.useCallback(o=>{if(o!=null){var u=o.getBoundingClientRect(),s={height:u.height,left:u.left,top:u.top,width:u.width};(Math.abs(s.height-t.height)>rc||Math.abs(s.left-t.left)>rc||Math.abs(s.top-t.top)>rc||Math.abs(s.width-t.width)>rc)&&n({height:s.height,left:s.left,top:s.top,width:s.width})}},[t.width,t.height,t.top,t.left,...e]);return[t,r]}function Ut(e){return`Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var LP=typeof Symbol=="function"&&Symbol.observable||"@@observable",wS=LP,jm=()=>Math.random().toString(36).substring(7).split("").join("."),$P={INIT:`@@redux/INIT${jm()}`,REPLACE:`@@redux/REPLACE${jm()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${jm()}`},Lc=$P;function Lv(e){if(typeof e!="object"||e===null)return!1;let t=e;for(;Object.getPrototypeOf(t)!==null;)t=Object.getPrototypeOf(t);return Object.getPrototypeOf(e)===t||Object.getPrototypeOf(e)===null}function AO(e,t,n){if(typeof e!="function")throw new Error(Ut(2));if(typeof t=="function"&&typeof n=="function"||typeof n=="function"&&typeof arguments[3]=="function")throw new Error(Ut(0));if(typeof t=="function"&&typeof n>"u"&&(n=t,t=void 0),typeof n<"u"){if(typeof n!="function")throw new Error(Ut(1));return n(AO)(e,t)}let r=e,o=t,u=new Map,s=u,f=0,d=!1;function h(){s===u&&(s=new Map,u.forEach((w,j)=>{s.set(j,w)}))}function p(){if(d)throw new Error(Ut(3));return o}function g(w){if(typeof w!="function")throw new Error(Ut(4));if(d)throw new Error(Ut(5));let j=!0;h();const M=f++;return s.set(M,w),function(){if(j){if(d)throw new Error(Ut(6));j=!1,h(),s.delete(M),u=null}}}function y(w){if(!Lv(w))throw new Error(Ut(7));if(typeof w.type>"u")throw new Error(Ut(8));if(typeof w.type!="string")throw new Error(Ut(17));if(d)throw new Error(Ut(9));try{d=!0,o=r(o,w)}finally{d=!1}return(u=s).forEach(M=>{M()}),w}function b(w){if(typeof w!="function")throw new Error(Ut(10));r=w,y({type:Lc.REPLACE})}function S(){const w=g;return{subscribe(j){if(typeof j!="object"||j===null)throw new Error(Ut(11));function M(){const P=j;P.next&&P.next(p())}return M(),{unsubscribe:w(M)}},[wS](){return this}}}return y({type:Lc.INIT}),{dispatch:y,subscribe:g,getState:p,replaceReducer:b,[wS]:S}}function UP(e){Object.keys(e).forEach(t=>{const n=e[t];if(typeof n(void 0,{type:Lc.INIT})>"u")throw new Error(Ut(12));if(typeof n(void 0,{type:Lc.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(Ut(13))})}function EO(e){const t=Object.keys(e),n={};for(let u=0;u<t.length;u++){const s=t[u];typeof e[s]=="function"&&(n[s]=e[s])}const r=Object.keys(n);let o;try{UP(n)}catch(u){o=u}return function(s={},f){if(o)throw o;let d=!1;const h={};for(let p=0;p<r.length;p++){const g=r[p],y=n[g],b=s[g],S=y(b,f);if(typeof S>"u")throw f&&f.type,new Error(Ut(14));h[g]=S,d=d||S!==b}return d=d||r.length!==Object.keys(s).length,d?h:s}}function $c(...e){return e.length===0?t=>t:e.length===1?e[0]:e.reduce((t,n)=>(...r)=>t(n(...r)))}function BP(...e){return t=>(n,r)=>{const o=t(n,r);let u=()=>{throw new Error(Ut(15))};const s={getState:o.getState,dispatch:(d,...h)=>u(d,...h)},f=e.map(d=>d(s));return u=$c(...f)(o.dispatch),{...o,dispatch:u}}}function OO(e){return Lv(e)&&"type"in e&&typeof e.type=="string"}var TO=Symbol.for("immer-nothing"),SS=Symbol.for("immer-draftable"),On=Symbol.for("immer-state");function tr(e,...t){throw new Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)}var Co=Object.getPrototypeOf;function vi(e){return!!e&&!!e[On]}function Xr(e){return e?jO(e)||Array.isArray(e)||!!e[SS]||!!e.constructor?.[SS]||Au(e)||Mf(e):!1}var qP=Object.prototype.constructor.toString();function jO(e){if(!e||typeof e!="object")return!1;const t=Co(e);if(t===null)return!0;const n=Object.hasOwnProperty.call(t,"constructor")&&t.constructor;return n===Object?!0:typeof n=="function"&&Function.toString.call(n)===qP}function Uc(e,t){Cf(e)===0?Reflect.ownKeys(e).forEach(n=>{t(n,e[n],e)}):e.forEach((n,r)=>t(r,n,e))}function Cf(e){const t=e[On];return t?t.type_:Array.isArray(e)?1:Au(e)?2:Mf(e)?3:0}function Sg(e,t){return Cf(e)===2?e.has(t):Object.prototype.hasOwnProperty.call(e,t)}function CO(e,t,n){const r=Cf(e);r===2?e.set(t,n):r===3?e.add(n):e[t]=n}function IP(e,t){return e===t?e!==0||1/e===1/t:e!==e&&t!==t}function Au(e){return e instanceof Map}function Mf(e){return e instanceof Set}function li(e){return e.copy_||e.base_}function Ag(e,t){if(Au(e))return new Map(e);if(Mf(e))return new Set(e);if(Array.isArray(e))return Array.prototype.slice.call(e);const n=jO(e);if(t===!0||t==="class_only"&&!n){const r=Object.getOwnPropertyDescriptors(e);delete r[On];let o=Reflect.ownKeys(r);for(let u=0;u<o.length;u++){const s=o[u],f=r[s];f.writable===!1&&(f.writable=!0,f.configurable=!0),(f.get||f.set)&&(r[s]={configurable:!0,writable:!0,enumerable:f.enumerable,value:e[s]})}return Object.create(Co(e),r)}else{const r=Co(e);if(r!==null&&n)return{...e};const o=Object.create(r);return Object.assign(o,e)}}function $v(e,t=!1){return kf(e)||vi(e)||!Xr(e)||(Cf(e)>1&&Object.defineProperties(e,{set:{value:ac},add:{value:ac},clear:{value:ac},delete:{value:ac}}),Object.freeze(e),t&&Object.values(e).forEach(n=>$v(n,!0))),e}function ac(){tr(2)}function kf(e){return Object.isFrozen(e)}var HP={};function yi(e){const t=HP[e];return t||tr(0,e),t}var fu;function MO(){return fu}function YP(e,t){return{drafts_:[],parent_:e,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0}}function AS(e,t){t&&(yi("Patches"),e.patches_=[],e.inversePatches_=[],e.patchListener_=t)}function Eg(e){Og(e),e.drafts_.forEach(GP),e.drafts_=null}function Og(e){e===fu&&(fu=e.parent_)}function ES(e){return fu=YP(fu,e)}function GP(e){const t=e[On];t.type_===0||t.type_===1?t.revoke_():t.revoked_=!0}function OS(e,t){t.unfinalizedDrafts_=t.drafts_.length;const n=t.drafts_[0];return e!==void 0&&e!==n?(n[On].modified_&&(Eg(t),tr(4)),Xr(e)&&(e=Bc(t,e),t.parent_||qc(t,e)),t.patches_&&yi("Patches").generateReplacementPatches_(n[On].base_,e,t.patches_,t.inversePatches_)):e=Bc(t,n,[]),Eg(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),e!==TO?e:void 0}function Bc(e,t,n){if(kf(t))return t;const r=t[On];if(!r)return Uc(t,(o,u)=>TS(e,r,t,o,u,n)),t;if(r.scope_!==e)return t;if(!r.modified_)return qc(e,r.base_,!0),r.base_;if(!r.finalized_){r.finalized_=!0,r.scope_.unfinalizedDrafts_--;const o=r.copy_;let u=o,s=!1;r.type_===3&&(u=new Set(o),o.clear(),s=!0),Uc(u,(f,d)=>TS(e,r,o,f,d,n,s)),qc(e,o,!1),n&&e.patches_&&yi("Patches").generatePatches_(r,n,e.patches_,e.inversePatches_)}return r.copy_}function TS(e,t,n,r,o,u,s){if(vi(o)){const f=u&&t&&t.type_!==3&&!Sg(t.assigned_,r)?u.concat(r):void 0,d=Bc(e,o,f);if(CO(n,r,d),vi(d))e.canAutoFreeze_=!1;else return}else s&&n.add(o);if(Xr(o)&&!kf(o)){if(!e.immer_.autoFreeze_&&e.unfinalizedDrafts_<1)return;Bc(e,o),(!t||!t.scope_.parent_)&&typeof r!="symbol"&&(Au(n)?n.has(r):Object.prototype.propertyIsEnumerable.call(n,r))&&qc(e,o)}}function qc(e,t,n=!1){!e.parent_&&e.immer_.autoFreeze_&&e.canAutoFreeze_&&$v(t,n)}function KP(e,t){const n=Array.isArray(e),r={type_:n?1:0,scope_:t?t.scope_:MO(),modified_:!1,finalized_:!1,assigned_:{},parent_:t,base_:e,draft_:null,copy_:null,revoke_:null,isManual_:!1};let o=r,u=Uv;n&&(o=[r],u=du);const{revoke:s,proxy:f}=Proxy.revocable(o,u);return r.draft_=f,r.revoke_=s,f}var Uv={get(e,t){if(t===On)return e;const n=li(e);if(!Sg(n,t))return XP(e,n,t);const r=n[t];return e.finalized_||!Xr(r)?r:r===Cm(e.base_,t)?(Mm(e),e.copy_[t]=jg(r,e)):r},has(e,t){return t in li(e)},ownKeys(e){return Reflect.ownKeys(li(e))},set(e,t,n){const r=kO(li(e),t);if(r?.set)return r.set.call(e.draft_,n),!0;if(!e.modified_){const o=Cm(li(e),t),u=o?.[On];if(u&&u.base_===n)return e.copy_[t]=n,e.assigned_[t]=!1,!0;if(IP(n,o)&&(n!==void 0||Sg(e.base_,t)))return!0;Mm(e),Tg(e)}return e.copy_[t]===n&&(n!==void 0||t in e.copy_)||Number.isNaN(n)&&Number.isNaN(e.copy_[t])||(e.copy_[t]=n,e.assigned_[t]=!0),!0},deleteProperty(e,t){return Cm(e.base_,t)!==void 0||t in e.base_?(e.assigned_[t]=!1,Mm(e),Tg(e)):delete e.assigned_[t],e.copy_&&delete e.copy_[t],!0},getOwnPropertyDescriptor(e,t){const n=li(e),r=Reflect.getOwnPropertyDescriptor(n,t);return r&&{writable:!0,configurable:e.type_!==1||t!=="length",enumerable:r.enumerable,value:n[t]}},defineProperty(){tr(11)},getPrototypeOf(e){return Co(e.base_)},setPrototypeOf(){tr(12)}},du={};Uc(Uv,(e,t)=>{du[e]=function(){return arguments[0]=arguments[0][0],t.apply(this,arguments)}});du.deleteProperty=function(e,t){return du.set.call(this,e,t,void 0)};du.set=function(e,t,n){return Uv.set.call(this,e[0],t,n,e[0])};function Cm(e,t){const n=e[On];return(n?li(n):e)[t]}function XP(e,t,n){const r=kO(t,n);return r?"value"in r?r.value:r.get?.call(e.draft_):void 0}function kO(e,t){if(!(t in e))return;let n=Co(e);for(;n;){const r=Object.getOwnPropertyDescriptor(n,t);if(r)return r;n=Co(n)}}function Tg(e){e.modified_||(e.modified_=!0,e.parent_&&Tg(e.parent_))}function Mm(e){e.copy_||(e.copy_=Ag(e.base_,e.scope_.immer_.useStrictShallowCopy_))}var VP=class{constructor(e){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.produce=(t,n,r)=>{if(typeof t=="function"&&typeof n!="function"){const u=n;n=t;const s=this;return function(d=u,...h){return s.produce(d,p=>n.call(this,p,...h))}}typeof n!="function"&&tr(6),r!==void 0&&typeof r!="function"&&tr(7);let o;if(Xr(t)){const u=ES(this),s=jg(t,void 0);let f=!0;try{o=n(s),f=!1}finally{f?Eg(u):Og(u)}return AS(u,r),OS(o,u)}else if(!t||typeof t!="object"){if(o=n(t),o===void 0&&(o=t),o===TO&&(o=void 0),this.autoFreeze_&&$v(o,!0),r){const u=[],s=[];yi("Patches").generateReplacementPatches_(t,o,u,s),r(u,s)}return o}else tr(1,t)},this.produceWithPatches=(t,n)=>{if(typeof t=="function")return(s,...f)=>this.produceWithPatches(s,d=>t(d,...f));let r,o;return[this.produce(t,n,(s,f)=>{r=s,o=f}),r,o]},typeof e?.autoFreeze=="boolean"&&this.setAutoFreeze(e.autoFreeze),typeof e?.useStrictShallowCopy=="boolean"&&this.setUseStrictShallowCopy(e.useStrictShallowCopy)}createDraft(e){Xr(e)||tr(8),vi(e)&&(e=Ir(e));const t=ES(this),n=jg(e,void 0);return n[On].isManual_=!0,Og(t),n}finishDraft(e,t){const n=e&&e[On];(!n||!n.isManual_)&&tr(9);const{scope_:r}=n;return AS(r,t),OS(void 0,r)}setAutoFreeze(e){this.autoFreeze_=e}setUseStrictShallowCopy(e){this.useStrictShallowCopy_=e}applyPatches(e,t){let n;for(n=t.length-1;n>=0;n--){const o=t[n];if(o.path.length===0&&o.op==="replace"){e=o.value;break}}n>-1&&(t=t.slice(n+1));const r=yi("Patches").applyPatches_;return vi(e)?r(e,t):this.produce(e,o=>r(o,t))}};function jg(e,t){const n=Au(e)?yi("MapSet").proxyMap_(e,t):Mf(e)?yi("MapSet").proxySet_(e,t):KP(e,t);return(t?t.scope_:MO()).drafts_.push(n),n}function Ir(e){return vi(e)||tr(10,e),_O(e)}function _O(e){if(!Xr(e)||kf(e))return e;const t=e[On];let n;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,n=Ag(e,t.scope_.immer_.useStrictShallowCopy_)}else n=Ag(e,!0);return Uc(n,(r,o)=>{CO(n,r,_O(o))}),t&&(t.finalized_=!1),n}var ZP=new VP,DO=ZP.produce;function zO(e){return({dispatch:n,getState:r})=>o=>u=>typeof u=="function"?u(n,r,e):o(u)}var QP=zO(),FP=zO,WP=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?$c:$c.apply(null,arguments)};function Hn(e,t){function n(...r){if(t){let o=t(...r);if(!o)throw new Error(En(0));return{type:e,payload:o.payload,..."meta"in o&&{meta:o.meta},..."error"in o&&{error:o.error}}}return{type:e,payload:r[0]}}return n.toString=()=>`${e}`,n.type=e,n.match=r=>OO(r)&&r.type===e,n}var PO=class iu extends Array{constructor(...t){super(...t),Object.setPrototypeOf(this,iu.prototype)}static get[Symbol.species](){return iu}concat(...t){return super.concat.apply(this,t)}prepend(...t){return t.length===1&&Array.isArray(t[0])?new iu(...t[0].concat(this)):new iu(...t.concat(this))}};function jS(e){return Xr(e)?DO(e,()=>{}):e}function ic(e,t,n){return e.has(t)?e.get(t):e.set(t,n(t)).get(t)}function JP(e){return typeof e=="boolean"}var e8=()=>function(t){const{thunk:n=!0,immutableCheck:r=!0,serializableCheck:o=!0,actionCreatorCheck:u=!0}=t??{};let s=new PO;return n&&(JP(n)?s.push(QP):s.push(FP(n.extraArgument))),s},RO="RTK_autoBatch",Wt=()=>e=>({payload:e,meta:{[RO]:!0}}),CS=e=>t=>{setTimeout(t,e)},NO=(e={type:"raf"})=>t=>(...n)=>{const r=t(...n);let o=!0,u=!1,s=!1;const f=new Set,d=e.type==="tick"?queueMicrotask:e.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:CS(10):e.type==="callback"?e.queueNotification:CS(e.timeout),h=()=>{s=!1,u&&(u=!1,f.forEach(p=>p()))};return Object.assign({},r,{subscribe(p){const g=()=>o&&p(),y=r.subscribe(g);return f.add(p),()=>{y(),f.delete(p)}},dispatch(p){try{return o=!p?.meta?.[RO],u=!o,u&&(s||(s=!0,d(h))),r.dispatch(p)}finally{o=!0}}})},t8=e=>function(n){const{autoBatch:r=!0}=n??{};let o=new PO(e);return r&&o.push(NO(typeof r=="object"?r:void 0)),o};function n8(e){const t=e8(),{reducer:n=void 0,middleware:r,devTools:o=!0,preloadedState:u=void 0,enhancers:s=void 0}=e||{};let f;if(typeof n=="function")f=n;else if(Lv(n))f=EO(n);else throw new Error(En(1));let d;typeof r=="function"?d=r(t):d=t();let h=$c;o&&(h=WP({trace:!1,...typeof o=="object"&&o}));const p=BP(...d),g=t8(p);let y=typeof s=="function"?s(g):g();const b=h(...y);return AO(f,u,b)}function LO(e){const t={},n=[];let r;const o={addCase(u,s){const f=typeof u=="string"?u:u.type;if(!f)throw new Error(En(28));if(f in t)throw new Error(En(29));return t[f]=s,o},addAsyncThunk(u,s){return s.pending&&(t[u.pending.type]=s.pending),s.rejected&&(t[u.rejected.type]=s.rejected),s.fulfilled&&(t[u.fulfilled.type]=s.fulfilled),s.settled&&n.push({matcher:u.settled,reducer:s.settled}),o},addMatcher(u,s){return n.push({matcher:u,reducer:s}),o},addDefaultCase(u){return r=u,o}};return e(o),[t,n,r]}function r8(e){return typeof e=="function"}function a8(e,t){let[n,r,o]=LO(t),u;if(r8(e))u=()=>jS(e());else{const f=jS(e);u=()=>f}function s(f=u(),d){let h=[n[d.type],...r.filter(({matcher:p})=>p(d)).map(({reducer:p})=>p)];return h.filter(p=>!!p).length===0&&(h=[o]),h.reduce((p,g)=>{if(g)if(vi(p)){const b=g(p,d);return b===void 0?p:b}else{if(Xr(p))return DO(p,y=>g(y,d));{const y=g(p,d);if(y===void 0){if(p===null)return p;throw Error("A case reducer on a non-draftable value must not return undefined")}return y}}return p},f)}return s.getInitialState=u,s}var i8="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",o8=(e=21)=>{let t="",n=e;for(;n--;)t+=i8[Math.random()*64|0];return t},l8=Symbol.for("rtk-slice-createasyncthunk");function u8(e,t){return`${e}/${t}`}function s8({creators:e}={}){const t=e?.asyncThunk?.[l8];return function(r){const{name:o,reducerPath:u=o}=r;if(!o)throw new Error(En(11));const s=(typeof r.reducers=="function"?r.reducers(f8()):r.reducers)||{},f=Object.keys(s),d={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},h={addCase(k,P){const D=typeof k=="string"?k:k.type;if(!D)throw new Error(En(12));if(D in d.sliceCaseReducersByType)throw new Error(En(13));return d.sliceCaseReducersByType[D]=P,h},addMatcher(k,P){return d.sliceMatchers.push({matcher:k,reducer:P}),h},exposeAction(k,P){return d.actionCreators[k]=P,h},exposeCaseReducer(k,P){return d.sliceCaseReducersByName[k]=P,h}};f.forEach(k=>{const P=s[k],D={reducerName:k,type:u8(o,k),createNotation:typeof r.reducers=="function"};h8(P)?m8(D,P,h,t):d8(D,P,h)});function p(){const[k={},P=[],D=void 0]=typeof r.extraReducers=="function"?LO(r.extraReducers):[r.extraReducers],L={...k,...d.sliceCaseReducersByType};return a8(r.initialState,Y=>{for(let Q in L)Y.addCase(Q,L[Q]);for(let Q of d.sliceMatchers)Y.addMatcher(Q.matcher,Q.reducer);for(let Q of P)Y.addMatcher(Q.matcher,Q.reducer);D&&Y.addDefaultCase(D)})}const g=k=>k,y=new Map,b=new WeakMap;let S;function A(k,P){return S||(S=p()),S(k,P)}function w(){return S||(S=p()),S.getInitialState()}function j(k,P=!1){function D(Y){let Q=Y[k];return typeof Q>"u"&&P&&(Q=ic(b,D,w)),Q}function L(Y=g){const Q=ic(y,P,()=>new WeakMap);return ic(Q,Y,()=>{const W={};for(const[le,te]of Object.entries(r.selectors??{}))W[le]=c8(te,Y,()=>ic(b,Y,w),P);return W})}return{reducerPath:k,getSelectors:L,get selectors(){return L(D)},selectSlice:D}}const M={name:o,reducer:A,actions:d.actionCreators,caseReducers:d.sliceCaseReducersByName,getInitialState:w,...j(u),injectInto(k,{reducerPath:P,...D}={}){const L=P??u;return k.inject({reducerPath:L,reducer:A},D),{...M,...j(L,!0)}}};return M}}function c8(e,t,n,r){function o(u,...s){let f=t(u);return typeof f>"u"&&r&&(f=n()),e(f,...s)}return o.unwrapped=e,o}var Tn=s8();function f8(){function e(t,n){return{_reducerDefinitionType:"asyncThunk",payloadCreator:t,...n}}return e.withTypes=()=>e,{reducer(t){return Object.assign({[t.name](...n){return t(...n)}}[t.name],{_reducerDefinitionType:"reducer"})},preparedReducer(t,n){return{_reducerDefinitionType:"reducerWithPrepare",prepare:t,reducer:n}},asyncThunk:e}}function d8({type:e,reducerName:t,createNotation:n},r,o){let u,s;if("reducer"in r){if(n&&!p8(r))throw new Error(En(17));u=r.reducer,s=r.prepare}else u=r;o.addCase(e,u).exposeCaseReducer(t,u).exposeAction(t,s?Hn(e,s):Hn(e))}function h8(e){return e._reducerDefinitionType==="asyncThunk"}function p8(e){return e._reducerDefinitionType==="reducerWithPrepare"}function m8({type:e,reducerName:t},n,r,o){if(!o)throw new Error(En(18));const{payloadCreator:u,fulfilled:s,pending:f,rejected:d,settled:h,options:p}=n,g=o(e,u,p);r.exposeAction(t,g),s&&r.addCase(g.fulfilled,s),f&&r.addCase(g.pending,f),d&&r.addCase(g.rejected,d),h&&r.addMatcher(g.settled,h),r.exposeCaseReducer(t,{fulfilled:s||oc,pending:f||oc,rejected:d||oc,settled:h||oc})}function oc(){}var g8="task",$O="listener",UO="completed",Bv="cancelled",v8=`task-${Bv}`,y8=`task-${UO}`,Cg=`${$O}-${Bv}`,b8=`${$O}-${UO}`,_f=class{constructor(e){ct(this,"name","TaskAbortError");ct(this,"message");this.code=e,this.message=`${g8} ${Bv} (reason: ${e})`}},qv=(e,t)=>{if(typeof e!="function")throw new TypeError(En(32))},Ic=()=>{},BO=(e,t=Ic)=>(e.catch(t),e),qO=(e,t)=>(e.addEventListener("abort",t,{once:!0}),()=>e.removeEventListener("abort",t)),hi=(e,t)=>{const n=e.signal;n.aborted||("reason"in n||Object.defineProperty(n,"reason",{enumerable:!0,value:t,configurable:!0,writable:!0}),e.abort(t))},pi=e=>{if(e.aborted){const{reason:t}=e;throw new _f(t)}};function IO(e,t){let n=Ic;return new Promise((r,o)=>{const u=()=>o(new _f(e.reason));if(e.aborted){u();return}n=qO(e,u),t.finally(()=>n()).then(r,o)}).finally(()=>{n=Ic})}var x8=async(e,t)=>{try{return await Promise.resolve(),{status:"ok",value:await e()}}catch(n){return{status:n instanceof _f?"cancelled":"rejected",error:n}}finally{t?.()}},Hc=e=>t=>BO(IO(e,t).then(n=>(pi(e),n))),HO=e=>{const t=Hc(e);return n=>t(new Promise(r=>setTimeout(r,n)))},{assign:Ao}=Object,MS={},Iv="listenerMiddleware",w8=(e,t)=>{const n=r=>qO(e,()=>hi(r,e.reason));return(r,o)=>{qv(r);const u=new AbortController;n(u);const s=x8(async()=>{pi(e),pi(u.signal);const f=await r({pause:Hc(u.signal),delay:HO(u.signal),signal:u.signal});return pi(u.signal),f},()=>hi(u,y8));return o?.autoJoin&&t.push(s.catch(Ic)),{result:Hc(e)(s),cancel(){hi(u,v8)}}}},S8=(e,t)=>{const n=async(r,o)=>{pi(t);let u=()=>{};const f=[new Promise((d,h)=>{let p=e({predicate:r,effect:(g,y)=>{y.unsubscribe(),d([g,y.getState(),y.getOriginalState()])}});u=()=>{p(),h()}})];o!=null&&f.push(new Promise(d=>setTimeout(d,o,null)));try{const d=await IO(t,Promise.race(f));return pi(t),d}finally{u()}};return(r,o)=>BO(n(r,o))},YO=e=>{let{type:t,actionCreator:n,matcher:r,predicate:o,effect:u}=e;if(t)o=Hn(t).match;else if(n)t=n.type,o=n.match;else if(r)o=r;else if(!o)throw new Error(En(21));return qv(u),{predicate:o,type:t,effect:u}},GO=Ao(e=>{const{type:t,predicate:n,effect:r}=YO(e);return{id:o8(),effect:r,type:t,predicate:n,pending:new Set,unsubscribe:()=>{throw new Error(En(22))}}},{withTypes:()=>GO}),kS=(e,t)=>{const{type:n,effect:r,predicate:o}=YO(t);return Array.from(e.values()).find(u=>(typeof n=="string"?u.type===n:u.predicate===o)&&u.effect===r)},Mg=e=>{e.pending.forEach(t=>{hi(t,Cg)})},A8=(e,t)=>()=>{for(const n of t.keys())Mg(n);e.clear()},_S=(e,t,n)=>{try{e(t,n)}catch(r){setTimeout(()=>{throw r},0)}},KO=Ao(Hn(`${Iv}/add`),{withTypes:()=>KO}),E8=Hn(`${Iv}/removeAll`),XO=Ao(Hn(`${Iv}/remove`),{withTypes:()=>XO}),O8=(...e)=>{},Eu=(e={})=>{const t=new Map,n=new Map,r=b=>{const S=n.get(b)??0;n.set(b,S+1)},o=b=>{const S=n.get(b)??1;S===1?n.delete(b):n.set(b,S-1)},{extra:u,onError:s=O8}=e;qv(s);const f=b=>(b.unsubscribe=()=>t.delete(b.id),t.set(b.id,b),S=>{b.unsubscribe(),S?.cancelActive&&Mg(b)}),d=b=>{const S=kS(t,b)??GO(b);return f(S)};Ao(d,{withTypes:()=>d});const h=b=>{const S=kS(t,b);return S&&(S.unsubscribe(),b.cancelActive&&Mg(S)),!!S};Ao(h,{withTypes:()=>h});const p=async(b,S,A,w)=>{const j=new AbortController,M=S8(d,j.signal),k=[];try{b.pending.add(j),r(b),await Promise.resolve(b.effect(S,Ao({},A,{getOriginalState:w,condition:(P,D)=>M(P,D).then(Boolean),take:M,delay:HO(j.signal),pause:Hc(j.signal),extra:u,signal:j.signal,fork:w8(j.signal,k),unsubscribe:b.unsubscribe,subscribe:()=>{t.set(b.id,b)},cancelActiveListeners:()=>{b.pending.forEach((P,D,L)=>{P!==j&&(hi(P,Cg),L.delete(P))})},cancel:()=>{hi(j,Cg),b.pending.delete(j)},throwIfCancelled:()=>{pi(j.signal)}})))}catch(P){P instanceof _f||_S(s,P,{raisedBy:"effect"})}finally{await Promise.all(k),hi(j,b8),o(b),b.pending.delete(j)}},g=A8(t,n);return{middleware:b=>S=>A=>{if(!OO(A))return S(A);if(KO.match(A))return d(A.payload);if(E8.match(A)){g();return}if(XO.match(A))return h(A.payload);let w=b.getState();const j=()=>{if(w===MS)throw new Error(En(23));return w};let M;try{if(M=S(A),t.size>0){const k=b.getState(),P=Array.from(t.values());for(const D of P){let L=!1;try{L=D.predicate(A,k,w)}catch(Y){L=!1,_S(s,Y,{raisedBy:"predicate"})}L&&p(D,A,b,j)}}}finally{w=MS}return M},startListening:d,stopListening:h,clearListeners:g}};function En(e){return`Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var T8={layoutType:"horizontal",width:0,height:0,margin:{top:5,right:5,bottom:5,left:5},scale:1},VO=Tn({name:"chartLayout",initialState:T8,reducers:{setLayout(e,t){e.layoutType=t.payload},setChartSize(e,t){e.width=t.payload.width,e.height=t.payload.height},setMargin(e,t){var n,r,o,u;e.margin.top=(n=t.payload.top)!==null&&n!==void 0?n:0,e.margin.right=(r=t.payload.right)!==null&&r!==void 0?r:0,e.margin.bottom=(o=t.payload.bottom)!==null&&o!==void 0?o:0,e.margin.left=(u=t.payload.left)!==null&&u!==void 0?u:0},setScale(e,t){e.scale=t.payload}}}),{setMargin:j8,setLayout:C8,setChartSize:M8,setScale:k8}=VO.actions,_8=VO.reducer;function DS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function zS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?DS(Object(n),!0).forEach(function(r){D8(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):DS(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function D8(e,t,n){return(t=z8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function z8(e){var t=P8(e,"string");return typeof t=="symbol"?t:t+""}function P8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Yc=Math.PI/180,R8=e=>e*180/Math.PI,It=(e,t,n,r)=>({x:e+Math.cos(-Yc*r)*n,y:t+Math.sin(-Yc*r)*n}),N8=function(t,n){var r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{top:0,right:0,bottom:0,left:0};return Math.min(Math.abs(t-(r.left||0)-(r.right||0)),Math.abs(n-(r.top||0)-(r.bottom||0)))/2},L8=(e,t)=>{var{x:n,y:r}=e,{x:o,y:u}=t;return Math.sqrt((n-o)**2+(r-u)**2)},$8=(e,t)=>{var{x:n,y:r}=e,{cx:o,cy:u}=t,s=L8({x:n,y:r},{x:o,y:u});if(s<=0)return{radius:s,angle:0};var f=(n-o)/s,d=Math.acos(f);return r>u&&(d=2*Math.PI-d),{radius:s,angle:R8(d),angleInRadian:d}},U8=e=>{var{startAngle:t,endAngle:n}=e,r=Math.floor(t/360),o=Math.floor(n/360),u=Math.min(r,o);return{startAngle:t-u*360,endAngle:n-u*360}},B8=(e,t)=>{var{startAngle:n,endAngle:r}=t,o=Math.floor(n/360),u=Math.floor(r/360),s=Math.min(o,u);return e+s*360},q8=(e,t)=>{var{x:n,y:r}=e,{radius:o,angle:u}=$8({x:n,y:r},t),{innerRadius:s,outerRadius:f}=t;if(o<s||o>f||o===0)return null;var{startAngle:d,endAngle:h}=U8(t),p=u,g;if(d<=h){for(;p>h;)p-=360;for(;p<d;)p+=360;g=p>=d&&p<=h}else{for(;p>d;)p-=360;for(;p<h;)p+=360;g=p>=h&&p<=d}return g?zS(zS({},t),{},{radius:o,angle:B8(p,t)}):null};function ZO(e,t,n){return Array.isArray(e)&&e&&t+n!==0?e.slice(t,n+1):e}function PS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Un(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?PS(Object(n),!0).forEach(function(r){I8(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):PS(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function I8(e,t,n){return(t=H8(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function H8(e){var t=Y8(e,"string");return typeof t=="symbol"?t:t+""}function Y8(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function en(e,t,n){return _t(e)||_t(t)?n:gr(t)?Tf(e,t,n):typeof t=="function"?t(e):n}var G8=(e,t,n,r,o)=>{var u,s=-1,f=(u=t?.length)!==null&&u!==void 0?u:0;if(f<=1||e==null)return 0;if(r==="angleAxis"&&o!=null&&Math.abs(Math.abs(o[1]-o[0])-360)<=1e-6)for(var d=0;d<f;d++){var h=d>0?n[d-1].coordinate:n[f-1].coordinate,p=n[d].coordinate,g=d>=f-1?n[0].coordinate:n[d+1].coordinate,y=void 0;if(Bn(p-h)!==Bn(g-p)){var b=[];if(Bn(g-p)===Bn(o[1]-o[0])){y=g;var S=p+o[1]-o[0];b[0]=Math.min(S,(S+h)/2),b[1]=Math.max(S,(S+h)/2)}else{y=h;var A=g+o[1]-o[0];b[0]=Math.min(p,(A+p)/2),b[1]=Math.max(p,(A+p)/2)}var w=[Math.min(p,(y+p)/2),Math.max(p,(y+p)/2)];if(e>w[0]&&e<=w[1]||e>=b[0]&&e<=b[1]){({index:s}=n[d]);break}}else{var j=Math.min(h,g),M=Math.max(h,g);if(e>(j+p)/2&&e<=(M+p)/2){({index:s}=n[d]);break}}}else if(t){for(var k=0;k<f;k++)if(k===0&&e<=(t[k].coordinate+t[k+1].coordinate)/2||k>0&&k<f-1&&e>(t[k].coordinate+t[k-1].coordinate)/2&&e<=(t[k].coordinate+t[k+1].coordinate)/2||k===f-1&&e>(t[k].coordinate+t[k-1].coordinate)/2){({index:s}=t[k]);break}}return s},K8=(e,t,n)=>{if(t&&n){var{width:r,height:o}=n,{align:u,verticalAlign:s,layout:f}=t;if((f==="vertical"||f==="horizontal"&&s==="middle")&&u!=="center"&&we(e[u]))return Un(Un({},e),{},{[u]:e[u]+(r||0)});if((f==="horizontal"||f==="vertical"&&u==="center")&&s!=="middle"&&we(e[s]))return Un(Un({},e),{},{[s]:e[s]+(o||0)})}return e},$a=(e,t)=>e==="horizontal"&&t==="xAxis"||e==="vertical"&&t==="yAxis"||e==="centric"&&t==="angleAxis"||e==="radial"&&t==="radiusAxis",QO=(e,t,n,r)=>{if(r)return e.map(f=>f.coordinate);var o,u,s=e.map(f=>(f.coordinate===t&&(o=!0),f.coordinate===n&&(u=!0),f.coordinate));return o||s.push(t),u||s.push(n),s},FO=(e,t,n)=>{if(!e)return null;var{duplicateDomain:r,type:o,range:u,scale:s,realScaleType:f,isCategorical:d,categoricalDomain:h,tickCount:p,ticks:g,niceTicks:y,axisType:b}=e;if(!s)return null;var S=f==="scaleBand"&&s.bandwidth?s.bandwidth()/2:2,A=o==="category"&&s.bandwidth?s.bandwidth()/S:0;if(A=b==="angleAxis"&&u&&u.length>=2?Bn(u[0]-u[1])*2*A:A,g||y){var w=(g||y||[]).map((j,M)=>{var k=r?r.indexOf(j):j;return{coordinate:s(k)+A,value:j,offset:A,index:M}});return w.filter(j=>!ar(j.coordinate))}return d&&h?h.map((j,M)=>({coordinate:s(j)+A,value:j,index:M,offset:A})):s.ticks&&p!=null?s.ticks(p).map((j,M)=>({coordinate:s(j)+A,value:j,offset:A,index:M})):s.domain().map((j,M)=>({coordinate:s(j)+A,value:r?r[j]:j,index:M,offset:A}))},RS=1e-4,X8=e=>{var t=e.domain();if(!(!t||t.length<=2)){var n=t.length,r=e.range(),o=Math.min(r[0],r[1])-RS,u=Math.max(r[0],r[1])+RS,s=e(t[0]),f=e(t[n-1]);(s<o||s>u||f<o||f>u)&&e.domain([t[0],t[n-1]])}},V8=e=>{var t=e.length;if(!(t<=0))for(var n=0,r=e[0].length;n<r;++n)for(var o=0,u=0,s=0;s<t;++s){var f=ar(e[s][n][1])?e[s][n][0]:e[s][n][1];f>=0?(e[s][n][0]=o,e[s][n][1]=o+f,o=e[s][n][1]):(e[s][n][0]=u,e[s][n][1]=u+f,u=e[s][n][1])}},Z8=e=>{var t=e.length;if(!(t<=0))for(var n=0,r=e[0].length;n<r;++n)for(var o=0,u=0;u<t;++u){var s=ar(e[u][n][1])?e[u][n][0]:e[u][n][1];s>=0?(e[u][n][0]=o,e[u][n][1]=o+s,o=e[u][n][1]):(e[u][n][0]=0,e[u][n][1]=0)}},Q8={sign:V8,expand:zz,none:jo,silhouette:Pz,wiggle:Rz,positive:Z8},F8=(e,t,n)=>{var r=Q8[n],o=Dz().keys(t).value((u,s)=>+en(u,s,0)).order(wg).offset(r);return o(e)};function NS(e){var{axis:t,ticks:n,bandSize:r,entry:o,index:u,dataKey:s}=e;if(t.type==="category"){if(!t.allowDuplicatedCategory&&t.dataKey&&!_t(o[t.dataKey])){var f=cO(n,"value",o[t.dataKey]);if(f)return f.coordinate+r/2}return n[u]?n[u].coordinate+r/2:null}var d=en(o,_t(s)?t.dataKey:s);return _t(d)?null:t.scale(d)}var W8=e=>{var t=e.flat(2).filter(we);return[Math.min(...t),Math.max(...t)]},J8=e=>[e[0]===1/0?0:e[0],e[1]===-1/0?0:e[1]],eR=(e,t,n)=>{if(e!=null)return J8(Object.keys(e).reduce((r,o)=>{var u=e[o],{stackedData:s}=u,f=s.reduce((d,h)=>{var p=ZO(h,t,n),g=W8(p);return[Math.min(d[0],g[0]),Math.max(d[1],g[1])]},[1/0,-1/0]);return[Math.min(f[0],r[0]),Math.max(f[1],r[1])]},[1/0,-1/0]))},LS=/^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,$S=/^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,kg=(e,t,n)=>{if(e&&e.scale&&e.scale.bandwidth){var r=e.scale.bandwidth();if(!n||r>0)return r}if(e&&t&&t.length>=2){for(var o=jf(t,p=>p.coordinate),u=1/0,s=1,f=o.length;s<f;s++){var d=o[s],h=o[s-1];u=Math.min((d.coordinate||0)-(h.coordinate||0),u)}return u===1/0?0:u}return n?void 0:0};function US(e){var{tooltipEntrySettings:t,dataKey:n,payload:r,value:o,name:u}=e;return Un(Un({},t),{},{dataKey:n,payload:r,value:o,name:u})}function WO(e,t){if(e)return String(e);if(typeof t=="string")return t}function tR(e,t,n,r,o){if(n==="horizontal"||n==="vertical"){var u=e>=o.left&&e<=o.left+o.width&&t>=o.top&&t<=o.top+o.height;return u?{x:e,y:t}:null}return r?q8({x:e,y:t},r):null}var nR=(e,t,n,r)=>{var o=t.find(h=>h&&h.index===n);if(o){if(e==="horizontal")return{x:o.coordinate,y:r.y};if(e==="vertical")return{x:r.x,y:o.coordinate};if(e==="centric"){var u=o.coordinate,{radius:s}=r;return Un(Un(Un({},r),It(r.cx,r.cy,s,u)),{},{angle:u,radius:s})}var f=o.coordinate,{angle:d}=r;return Un(Un(Un({},r),It(r.cx,r.cy,f,d)),{},{angle:d,radius:f})}return{x:0,y:0}},rR=(e,t)=>t==="horizontal"?e.x:t==="vertical"?e.y:t==="centric"?e.angle:e.radius,Fr=e=>e.layout.width,Wr=e=>e.layout.height,aR=e=>e.layout.scale,JO=e=>e.layout.margin,Df=G(e=>e.cartesianAxis.xAxis,e=>Object.values(e)),zf=G(e=>e.cartesianAxis.yAxis,e=>Object.values(e)),iR="data-recharts-item-index",oR="data-recharts-item-data-key",Ou=60;function BS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function lc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?BS(Object(n),!0).forEach(function(r){lR(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):BS(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function lR(e,t,n){return(t=uR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function uR(e){var t=sR(e,"string");return typeof t=="symbol"?t:t+""}function sR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var cR=e=>e.brush.height;function fR(e){var t=zf(e);return t.reduce((n,r)=>{if(r.orientation==="left"&&!r.mirror&&!r.hide){var o=typeof r.width=="number"?r.width:Ou;return n+o}return n},0)}function dR(e){var t=zf(e);return t.reduce((n,r)=>{if(r.orientation==="right"&&!r.mirror&&!r.hide){var o=typeof r.width=="number"?r.width:Ou;return n+o}return n},0)}function hR(e){var t=Df(e);return t.reduce((n,r)=>r.orientation==="top"&&!r.mirror&&!r.hide?n+r.height:n,0)}function pR(e){var t=Df(e);return t.reduce((n,r)=>r.orientation==="bottom"&&!r.mirror&&!r.hide?n+r.height:n,0)}var Ht=G([Fr,Wr,JO,cR,fR,dR,hR,pR,SO,PP],(e,t,n,r,o,u,s,f,d,h)=>{var p={left:(n.left||0)+o,right:(n.right||0)+u},g={top:(n.top||0)+s,bottom:(n.bottom||0)+f},y=lc(lc({},g),p),b=y.bottom;y.bottom+=r,y=K8(y,d,h);var S=e-y.left-y.right,A=t-y.top-y.bottom;return lc(lc({brushBottom:b},y),{},{width:Math.max(S,0),height:Math.max(A,0)})}),mR=G(Ht,e=>({x:e.left,y:e.top,width:e.width,height:e.height})),eT=G(Fr,Wr,(e,t)=>({x:0,y:0,width:e,height:t})),gR=x.createContext(null),jn=()=>x.useContext(gR)!=null,Pf=e=>e.brush,Rf=G([Pf,Ht,JO],(e,t,n)=>({height:e.height,x:we(e.x)?e.x:t.left,y:we(e.y)?e.y:t.top+t.height+t.brushBottom-(n?.bottom||0),width:we(e.width)?e.width:t.width})),km={},_m={},Dm={},qS;function vR(){return qS||(qS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n,r,{signal:o,edges:u}={}){let s,f=null;const d=u!=null&&u.includes("leading"),h=u==null||u.includes("trailing"),p=()=>{f!==null&&(n.apply(s,f),s=void 0,f=null)},g=()=>{h&&p(),A()};let y=null;const b=()=>{y!=null&&clearTimeout(y),y=setTimeout(()=>{y=null,g()},r)},S=()=>{y!==null&&(clearTimeout(y),y=null)},A=()=>{S(),s=void 0,f=null},w=()=>{p()},j=function(...M){if(o?.aborted)return;s=this,f=M;const k=y==null;b(),d&&k&&p()};return j.schedule=b,j.cancel=A,j.flush=w,o?.addEventListener("abort",A,{once:!0}),j}e.debounce=t})(Dm)),Dm}var IS;function yR(){return IS||(IS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=vR();function n(r,o=0,u={}){typeof u!="object"&&(u={});const{leading:s=!1,trailing:f=!0,maxWait:d}=u,h=Array(2);s&&(h[0]="leading"),f&&(h[1]="trailing");let p,g=null;const y=t.debounce(function(...A){p=r.apply(this,A),g=null},o,{edges:h}),b=function(...A){return d!=null&&(g===null&&(g=Date.now()),Date.now()-g>=d)?(p=r.apply(this,A),g=Date.now(),y.cancel(),y.schedule(),p):(y.apply(this,A),p)},S=()=>(y.flush(),p);return b.cancel=y.cancel,b.flush=S,b}e.debounce=n})(_m)),_m}var HS;function bR(){return HS||(HS=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=yR();function n(r,o=0,u={}){const{leading:s=!0,trailing:f=!0}=u;return t.debounce(r,o,{leading:s,maxWait:o,trailing:f})}e.throttle=n})(km)),km}var zm,YS;function xR(){return YS||(YS=1,zm=bR().throttle),zm}var wR=xR();const SR=Ei(wR);var Gc=function(t,n){for(var r=arguments.length,o=new Array(r>2?r-2:0),u=2;u<r;u++)o[u-2]=arguments[u]},tT=(e,t,n)=>{var{width:r="100%",height:o="100%",aspect:u,maxHeight:s}=n,f=Kr(r)?e:Number(r),d=Kr(o)?t:Number(o);return u&&u>0&&(f?d=f/u:d&&(f=d*u),s&&d>s&&(d=s)),{calculatedWidth:f,calculatedHeight:d}},AR={width:0,height:0,overflow:"visible"},ER={width:0,overflowX:"visible"},OR={height:0,overflowY:"visible"},TR={},jR=e=>{var{width:t,height:n}=e,r=Kr(t),o=Kr(n);return r&&o?AR:r?ER:o?OR:TR};function CR(e){var{width:t,height:n,aspect:r}=e,o=t,u=n;return o===void 0&&u===void 0?(o="100%",u="100%"):o===void 0?o=r&&r>0?void 0:"100%":u===void 0&&(u=r&&r>0?void 0:"100%"),{width:o,height:u}}function cn(e){return Number.isFinite(e)}function Mo(e){return typeof e=="number"&&e>0&&Number.isFinite(e)}function _g(){return _g=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},_g.apply(null,arguments)}function GS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function KS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?GS(Object(n),!0).forEach(function(r){MR(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):GS(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function MR(e,t,n){return(t=kR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function kR(e){var t=_R(e,"string");return typeof t=="symbol"?t:t+""}function _R(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var nT=x.createContext({width:-1,height:-1});function rT(e){var{children:t,width:n,height:r}=e,o=x.useMemo(()=>({width:n,height:r}),[n,r]);return n<=0||r<=0?null:x.createElement(nT.Provider,{value:o},t)}var Hv=()=>x.useContext(nT),DR=x.forwardRef((e,t)=>{var{aspect:n,initialDimension:r={width:-1,height:-1},width:o,height:u,minWidth:s=0,minHeight:f,maxHeight:d,children:h,debounce:p=0,id:g,className:y,onResize:b,style:S={}}=e,A=x.useRef(null),w=x.useRef();w.current=b,x.useImperativeHandle(t,()=>A.current);var[j,M]=x.useState({containerWidth:r.width,containerHeight:r.height}),k=x.useCallback((Q,W)=>{M(le=>{var te=Math.round(Q),ae=Math.round(W);return le.containerWidth===te&&le.containerHeight===ae?le:{containerWidth:te,containerHeight:ae}})},[]);x.useEffect(()=>{var Q=ae=>{var ue,{width:ge,height:ye}=ae[0].contentRect;k(ge,ye),(ue=w.current)===null||ue===void 0||ue.call(w,ge,ye)};p>0&&(Q=SR(Q,p,{trailing:!0,leading:!1}));var W=new ResizeObserver(Q),{width:le,height:te}=A.current.getBoundingClientRect();return k(le,te),W.observe(A.current),()=>{W.disconnect()}},[k,p]);var{containerWidth:P,containerHeight:D}=j;Gc(!n||n>0,"The aspect(%s) must be greater than zero.",n);var{calculatedWidth:L,calculatedHeight:Y}=tT(P,D,{width:o,height:u,aspect:n,maxHeight:d});return Gc(L>0||Y>0,`The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`,L,Y,o,u,s,f,n),x.createElement("div",{id:g?"".concat(g):void 0,className:nt("recharts-responsive-container",y),style:KS(KS({},S),{},{width:o,height:u,minWidth:s,minHeight:f,maxHeight:d}),ref:A},x.createElement("div",{style:jR({width:o,height:u})},x.createElement(rT,{width:L,height:Y},h)))}),zR=x.forwardRef((e,t)=>{var n=Hv();if(Mo(n.width)&&Mo(n.height))return e.children;var{width:r,height:o}=CR({width:e.width,height:e.height,aspect:e.aspect}),{calculatedWidth:u,calculatedHeight:s}=tT(void 0,void 0,{width:r,height:o,aspect:e.aspect,maxHeight:e.maxHeight});return we(u)&&we(s)?x.createElement(rT,{width:u,height:s},e.children):x.createElement(DR,_g({},e,{width:r,height:o,ref:t}))}),Nf=()=>{var e,t=jn(),n=ve(mR),r=ve(Rf),o=(e=ve(Pf))===null||e===void 0?void 0:e.padding;return!t||!r||!o?n:{width:r.width-o.left-o.right,height:r.height-o.top-o.bottom,x:o.left,y:o.top}},PR={top:0,bottom:0,left:0,right:0,width:0,height:0,brushBottom:0},aT=()=>{var e;return(e=ve(Ht))!==null&&e!==void 0?e:PR},iT=()=>ve(Fr),oT=()=>ve(Wr),rt=e=>e.layout.layoutType,Yv=()=>ve(rt),Lf=e=>{var t=Zt(),n=jn(),{width:r,height:o}=e,u=Hv(),s=r,f=o;return u&&(s=u.width>0?u.width:r,f=u.height>0?u.height:o),x.useEffect(()=>{!n&&Mo(s)&&Mo(f)&&t(M8({width:s,height:f}))},[t,n,s,f]),null},RR={settings:{layout:"horizontal",align:"center",verticalAlign:"middle",itemSorter:"value"},size:{width:0,height:0},payload:[]},lT=Tn({name:"legend",initialState:RR,reducers:{setLegendSize(e,t){e.size.width=t.payload.width,e.size.height=t.payload.height},setLegendSettings(e,t){e.settings.align=t.payload.align,e.settings.layout=t.payload.layout,e.settings.verticalAlign=t.payload.verticalAlign,e.settings.itemSorter=t.payload.itemSorter},addLegendPayload:{reducer(e,t){e.payload.push(t.payload)},prepare:Wt()},removeLegendPayload:{reducer(e,t){var n=Ir(e).payload.indexOf(t.payload);n>-1&&e.payload.splice(n,1)},prepare:Wt()}}}),{setLegendSize:uK,setLegendSettings:sK,addLegendPayload:NR,removeLegendPayload:LR}=lT.actions,$R=lT.reducer;function Dg(){return Dg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Dg.apply(null,arguments)}function XS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Pm(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?XS(Object(n),!0).forEach(function(r){UR(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):XS(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function UR(e,t,n){return(t=BR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function BR(e){var t=qR(e,"string");return typeof t=="symbol"?t:t+""}function qR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function IR(e){return Array.isArray(e)&&gr(e[0])&&gr(e[1])?e.join(" ~ "):e}var HR=e=>{var{separator:t=" : ",contentStyle:n={},itemStyle:r={},labelStyle:o={},payload:u,formatter:s,itemSorter:f,wrapperClassName:d,labelClassName:h,label:p,labelFormatter:g,accessibilityLayer:y=!1}=e,b=()=>{if(u&&u.length){var D={padding:0,margin:0},L=(f?jf(u,f):u).map((Y,Q)=>{if(Y.type==="none")return null;var W=Y.formatter||s||IR,{value:le,name:te}=Y,ae=le,ue=te;if(W){var ge=W(le,te,Y,Q,u);if(Array.isArray(ge))[ae,ue]=ge;else if(ge!=null)ae=ge;else return null}var ye=Pm({display:"block",paddingTop:4,paddingBottom:4,color:Y.color||"#000"},r);return x.createElement("li",{className:"recharts-tooltip-item",key:"tooltip-item-".concat(Q),style:ye},gr(ue)?x.createElement("span",{className:"recharts-tooltip-item-name"},ue):null,gr(ue)?x.createElement("span",{className:"recharts-tooltip-item-separator"},t):null,x.createElement("span",{className:"recharts-tooltip-item-value"},ae),x.createElement("span",{className:"recharts-tooltip-item-unit"},Y.unit||""))});return x.createElement("ul",{className:"recharts-tooltip-item-list",style:D},L)}return null},S=Pm({margin:0,padding:10,backgroundColor:"#fff",border:"1px solid #ccc",whiteSpace:"nowrap"},n),A=Pm({margin:0},o),w=!_t(p),j=w?p:"",M=nt("recharts-default-tooltip",d),k=nt("recharts-tooltip-label",h);w&&g&&u!==void 0&&u!==null&&(j=g(p,u));var P=y?{role:"status","aria-live":"assertive"}:{};return x.createElement("div",Dg({className:M,style:S},P),x.createElement("p",{className:k,style:A},x.isValidElement(j)?j:"".concat(j)),b())},Ql="recharts-tooltip-wrapper",YR={visibility:"hidden"};function GR(e){var{coordinate:t,translateX:n,translateY:r}=e;return nt(Ql,{["".concat(Ql,"-right")]:we(n)&&t&&we(t.x)&&n>=t.x,["".concat(Ql,"-left")]:we(n)&&t&&we(t.x)&&n<t.x,["".concat(Ql,"-bottom")]:we(r)&&t&&we(t.y)&&r>=t.y,["".concat(Ql,"-top")]:we(r)&&t&&we(t.y)&&r<t.y})}function VS(e){var{allowEscapeViewBox:t,coordinate:n,key:r,offsetTopLeft:o,position:u,reverseDirection:s,tooltipDimension:f,viewBox:d,viewBoxDimension:h}=e;if(u&&we(u[r]))return u[r];var p=n[r]-f-(o>0?o:0),g=n[r]+o;if(t[r])return s[r]?p:g;var y=d[r];if(y==null)return 0;if(s[r]){var b=p,S=y;return b<S?Math.max(g,y):Math.max(p,y)}if(h==null)return 0;var A=g+f,w=y+h;return A>w?Math.max(p,y):Math.max(g,y)}function KR(e){var{translateX:t,translateY:n,useTranslate3d:r}=e;return{transform:r?"translate3d(".concat(t,"px, ").concat(n,"px, 0)"):"translate(".concat(t,"px, ").concat(n,"px)")}}function XR(e){var{allowEscapeViewBox:t,coordinate:n,offsetTopLeft:r,position:o,reverseDirection:u,tooltipBox:s,useTranslate3d:f,viewBox:d}=e,h,p,g;return s.height>0&&s.width>0&&n?(p=VS({allowEscapeViewBox:t,coordinate:n,key:"x",offsetTopLeft:r,position:o,reverseDirection:u,tooltipDimension:s.width,viewBox:d,viewBoxDimension:d.width}),g=VS({allowEscapeViewBox:t,coordinate:n,key:"y",offsetTopLeft:r,position:o,reverseDirection:u,tooltipDimension:s.height,viewBox:d,viewBoxDimension:d.height}),h=KR({translateX:p,translateY:g,useTranslate3d:f})):h=YR,{cssProperties:h,cssClasses:GR({translateX:p,translateY:g,coordinate:n})}}function ZS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function uc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?ZS(Object(n),!0).forEach(function(r){zg(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ZS(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function zg(e,t,n){return(t=VR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function VR(e){var t=ZR(e,"string");return typeof t=="symbol"?t:t+""}function ZR(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class QR extends x.PureComponent{constructor(){super(...arguments),zg(this,"state",{dismissed:!1,dismissedAtCoordinate:{x:0,y:0}}),zg(this,"handleKeyDown",t=>{if(t.key==="Escape"){var n,r,o,u;this.setState({dismissed:!0,dismissedAtCoordinate:{x:(n=(r=this.props.coordinate)===null||r===void 0?void 0:r.x)!==null&&n!==void 0?n:0,y:(o=(u=this.props.coordinate)===null||u===void 0?void 0:u.y)!==null&&o!==void 0?o:0}})}})}componentDidMount(){document.addEventListener("keydown",this.handleKeyDown)}componentWillUnmount(){document.removeEventListener("keydown",this.handleKeyDown)}componentDidUpdate(){var t,n;this.state.dismissed&&(((t=this.props.coordinate)===null||t===void 0?void 0:t.x)!==this.state.dismissedAtCoordinate.x||((n=this.props.coordinate)===null||n===void 0?void 0:n.y)!==this.state.dismissedAtCoordinate.y)&&(this.state.dismissed=!1)}render(){var{active:t,allowEscapeViewBox:n,animationDuration:r,animationEasing:o,children:u,coordinate:s,hasPayload:f,isAnimationActive:d,offset:h,position:p,reverseDirection:g,useTranslate3d:y,viewBox:b,wrapperStyle:S,lastBoundingBox:A,innerRef:w,hasPortalFromProps:j}=this.props,{cssClasses:M,cssProperties:k}=XR({allowEscapeViewBox:n,coordinate:s,offsetTopLeft:h,position:p,reverseDirection:g,tooltipBox:{height:A.height,width:A.width},useTranslate3d:y,viewBox:b}),P=j?{}:uc(uc({transition:d&&t?"transform ".concat(r,"ms ").concat(o):void 0},k),{},{pointerEvents:"none",visibility:!this.state.dismissed&&t&&f?"visible":"hidden",position:"absolute",top:0,left:0}),D=uc(uc({},P),{},{visibility:!this.state.dismissed&&t&&f?"visible":"hidden"},S);return x.createElement("div",{xmlns:"http://www.w3.org/1999/xhtml",tabIndex:-1,className:M,style:D,ref:w},u)}}var FR=()=>!(typeof window<"u"&&window.document&&window.document.createElement&&window.setTimeout),$o={devToolsEnabled:!1,isSsr:FR()},uT=()=>ve(e=>e.rootProps.accessibilityLayer);function Pg(){return Pg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Pg.apply(null,arguments)}function QS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function FS(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?QS(Object(n),!0).forEach(function(r){WR(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):QS(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function WR(e,t,n){return(t=JR(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function JR(e){var t=eN(e,"string");return typeof t=="symbol"?t:t+""}function eN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var WS={curveBasisClosed:wz,curveBasisOpen:Sz,curveBasis:xz,curveBumpX:yz,curveBumpY:bz,curveLinearClosed:Az,curveLinear:Ef,curveMonotoneX:Ez,curveMonotoneY:Oz,curveNatural:Tz,curveStep:jz,curveStepAfter:Mz,curveStepBefore:Cz},sc=e=>cn(e.x)&&cn(e.y),Fl=e=>e.x,Wl=e=>e.y,tN=(e,t)=>{if(typeof e=="function")return e;var n="curve".concat(Dv(e));return(n==="curveMonotone"||n==="curveBump")&&t?WS["".concat(n).concat(t==="vertical"?"Y":"X")]:WS[n]||Ef},nN=e=>{var{type:t="linear",points:n=[],baseLine:r,layout:o,connectNulls:u=!1}=e,s=tN(t,o),f=u?n.filter(sc):n,d;if(Array.isArray(r)){var h=u?r.filter(g=>sc(g)):r,p=f.map((g,y)=>FS(FS({},g),{},{base:h[y]}));return o==="vertical"?d=tc().y(Wl).x1(Fl).x0(g=>g.base.x):d=tc().x(Fl).y1(Wl).y0(g=>g.base.y),d.defined(sc).curve(s),d(p)}return o==="vertical"&&we(r)?d=tc().y(Wl).x1(Fl).x0(r):we(r)?d=tc().x(Fl).y1(Wl).y0(r):d=JE().x(Fl).y(Wl),d.defined(sc).curve(s),d(f)},sT=e=>{var{className:t,points:n,path:r,pathRef:o}=e;if((!n||!n.length)&&!r)return null;var u=n&&n.length?nN(e):r;return x.createElement("path",Pg({},mr(e),zv(e),{className:nt("recharts-curve",t),d:u===null?void 0:u,ref:o}))},rN=["x","y","top","left","width","height","className"];function Rg(){return Rg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Rg.apply(null,arguments)}function JS(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function aN(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?JS(Object(n),!0).forEach(function(r){iN(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):JS(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function iN(e,t,n){return(t=oN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function oN(e){var t=lN(e,"string");return typeof t=="symbol"?t:t+""}function lN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function uN(e,t){if(e==null)return{};var n,r,o=sN(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(r=0;r<u.length;r++)n=u[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function sN(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var cN=(e,t,n,r,o,u)=>"M".concat(e,",").concat(o,"v").concat(r,"M").concat(u,",").concat(t,"h").concat(n),fN=e=>{var{x:t=0,y:n=0,top:r=0,left:o=0,width:u=0,height:s=0,className:f}=e,d=uN(e,rN),h=aN({x:t,y:n,top:r,left:o,width:u,height:s},d);return!we(t)||!we(n)||!we(u)||!we(s)||!we(r)||!we(o)?null:x.createElement("path",Rg({},In(h),{className:nt("recharts-cross",f),d:cN(t,n,u,s,r,o)}))};function dN(e,t,n,r){var o=r/2;return{stroke:"none",fill:"#ccc",x:e==="horizontal"?t.x-o:n.left+.5,y:e==="horizontal"?n.top+.5:t.y-o,width:e==="horizontal"?r:n.width-1,height:e==="horizontal"?n.height-1:r}}function e2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function hN(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?e2(Object(n),!0).forEach(function(r){pN(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):e2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function pN(e,t,n){return(t=mN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function mN(e){var t=gN(e,"string");return typeof t=="symbol"?t:t+""}function gN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Gn(e,t){var n=hN({},e),r=t,o=Object.keys(t),u=o.reduce((s,f)=>(s[f]===void 0&&r[f]!==void 0&&(s[f]=r[f]),s),n);return u}function vN(){}function yN(e){return e!=null}function t2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function n2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?t2(Object(n),!0).forEach(function(r){bN(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):t2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function bN(e,t,n){return(t=xN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function xN(e){var t=wN(e,"string");return typeof t=="symbol"?t:t+""}function wN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var SN=e=>e.replace(/([A-Z])/g,t=>"-".concat(t.toLowerCase())),AN=(e,t,n)=>e.map(r=>"".concat(SN(r)," ").concat(t,"ms ").concat(n)).join(","),EN=(e,t)=>[Object.keys(e),Object.keys(t)].reduce((n,r)=>n.filter(o=>r.includes(o))),hu=(e,t)=>Object.keys(t).reduce((n,r)=>n2(n2({},n),{},{[r]:e(r,t[r])}),{});function r2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function qt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?r2(Object(n),!0).forEach(function(r){ON(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):r2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function ON(e,t,n){return(t=TN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function TN(e){var t=jN(e,"string");return typeof t=="symbol"?t:t+""}function jN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Kc=(e,t,n)=>e+(t-e)*n,Ng=e=>{var{from:t,to:n}=e;return t!==n},cT=(e,t,n)=>{var r=hu((o,u)=>{if(Ng(u)){var[s,f]=e(u.from,u.to,u.velocity);return qt(qt({},u),{},{from:s,velocity:f})}return u},t);return n<1?hu((o,u)=>Ng(u)?qt(qt({},u),{},{velocity:Kc(u.velocity,r[o].velocity,n),from:Kc(u.from,r[o].from,n)}):u,t):cT(e,r,n-1)};function CN(e,t,n,r,o,u){var s,f=r.reduce((y,b)=>qt(qt({},y),{},{[b]:{from:e[b],velocity:0,to:t[b]}}),{}),d=()=>hu((y,b)=>b.from,f),h=()=>!Object.values(f).filter(Ng).length,p=null,g=y=>{s||(s=y);var b=y-s,S=b/n.dt;f=cT(n,f,S),o(qt(qt(qt({},e),t),d())),s=y,h()||(p=u.setTimeout(g))};return()=>(p=u.setTimeout(g),()=>{p()})}function MN(e,t,n,r,o,u,s){var f=null,d=o.reduce((g,y)=>qt(qt({},g),{},{[y]:[e[y],t[y]]}),{}),h,p=g=>{h||(h=g);var y=(g-h)/r,b=hu((A,w)=>Kc(...w,n(y)),d);if(u(qt(qt(qt({},e),t),b)),y<1)f=s.setTimeout(p);else{var S=hu((A,w)=>Kc(...w,n(1)),d);u(qt(qt(qt({},e),t),S))}};return()=>(f=s.setTimeout(p),()=>{f()})}const kN=(e,t,n,r,o,u)=>{var s=EN(e,t);return n.isStepper===!0?CN(e,t,n,s,o,u):MN(e,t,n,r,s,o,u)};var Xc=1e-4,fT=(e,t)=>[0,3*e,3*t-6*e,3*e-3*t+1],dT=(e,t)=>e.map((n,r)=>n*t**r).reduce((n,r)=>n+r),a2=(e,t)=>n=>{var r=fT(e,t);return dT(r,n)},_N=(e,t)=>n=>{var r=fT(e,t),o=[...r.map((u,s)=>u*s).slice(1),0];return dT(o,n)},i2=function(){for(var t,n,r,o,u=arguments.length,s=new Array(u),f=0;f<u;f++)s[f]=arguments[f];if(s.length===1)switch(s[0]){case"linear":[t,r,n,o]=[0,0,1,1];break;case"ease":[t,r,n,o]=[.25,.1,.25,1];break;case"ease-in":[t,r,n,o]=[.42,0,1,1];break;case"ease-out":[t,r,n,o]=[.42,0,.58,1];break;case"ease-in-out":[t,r,n,o]=[0,0,.58,1];break;default:{var d=s[0].split("(");d[0]==="cubic-bezier"&&d[1].split(")")[0].split(",").length===4&&([t,r,n,o]=d[1].split(")")[0].split(",").map(S=>parseFloat(S)))}}else s.length===4&&([t,r,n,o]=s);var h=a2(t,n),p=a2(r,o),g=_N(t,n),y=S=>S>1?1:S<0?0:S,b=S=>{for(var A=S>1?1:S,w=A,j=0;j<8;++j){var M=h(w)-A,k=g(w);if(Math.abs(M-A)<Xc||k<Xc)return p(w);w=y(w-M/k)}return p(w)};return b.isStepper=!1,b},DN=function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},{stiff:n=100,damping:r=8,dt:o=17}=t,u=(s,f,d)=>{var h=-(s-f)*n,p=d*r,g=d+(h-p)*o/1e3,y=d*o/1e3+s;return Math.abs(y-f)<Xc&&Math.abs(g)<Xc?[f,0]:[y,g]};return u.isStepper=!0,u.dt=o,u},zN=e=>{if(typeof e=="string")switch(e){case"ease":case"ease-in-out":case"ease-out":case"ease-in":case"linear":return i2(e);case"spring":return DN();default:if(e.split("(")[0]==="cubic-bezier")return i2(e)}return typeof e=="function"?e:null};function PN(e){var t,n=()=>null,r=!1,o=null,u=s=>{if(!r){if(Array.isArray(s)){if(!s.length)return;var f=s,[d,...h]=f;if(typeof d=="number"){o=e.setTimeout(u.bind(null,h),d);return}u(d),o=e.setTimeout(u.bind(null,h));return}typeof s=="string"&&(t=s,n(t)),typeof s=="object"&&(t=s,n(t)),typeof s=="function"&&s()}};return{stop:()=>{r=!0},start:s=>{r=!1,o&&(o(),o=null),u(s)},subscribe:s=>(n=s,()=>{n=()=>null}),getTimeoutController:()=>e}}class RN{setTimeout(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,r=performance.now(),o=null,u=s=>{s-r>=n?t(s):typeof requestAnimationFrame=="function"&&(o=requestAnimationFrame(u))};return o=requestAnimationFrame(u),()=>{cancelAnimationFrame(o)}}}function NN(){return PN(new RN)}var LN=x.createContext(NN);function $N(e,t){var n=x.useContext(LN);return x.useMemo(()=>t??n(e),[e,t,n])}var UN={begin:0,duration:1e3,easing:"ease",isActive:!0,canBegin:!0,onAnimationEnd:()=>{},onAnimationStart:()=>{}},o2={t:0},Rm={t:1};function hT(e){var t=Gn(e,UN),{isActive:n,canBegin:r,duration:o,easing:u,begin:s,onAnimationEnd:f,onAnimationStart:d,children:h}=t,p=$N(t.animationId,t.animationManager),[g,y]=x.useState(n?o2:Rm),b=x.useRef(null);return x.useEffect(()=>{n||y(Rm)},[n]),x.useEffect(()=>{if(!n||!r)return vN;var S=kN(o2,Rm,zN(u),o,y,p.getTimeoutController()),A=()=>{b.current=S()};return p.start([d,s,A,o,f]),()=>{p.stop(),b.current&&b.current(),f()}},[n,r,o,u,s,d,f,p]),h(g.t)}function pT(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"animation-",n=x.useRef(cu(t)),r=x.useRef(e);return r.current!==e&&(n.current=cu(t),r.current=e),n.current}var BN=["radius"],qN=["radius"];function l2(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function u2(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?l2(Object(n),!0).forEach(function(r){IN(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):l2(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function IN(e,t,n){return(t=HN(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function HN(e){var t=YN(e,"string");return typeof t=="symbol"?t:t+""}function YN(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Vc(){return Vc=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Vc.apply(null,arguments)}function s2(e,t){if(e==null)return{};var n,r,o=GN(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(r=0;r<u.length;r++)n=u[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function GN(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var c2=(e,t,n,r,o)=>{var u=Math.min(Math.abs(n)/2,Math.abs(r)/2),s=r>=0?1:-1,f=n>=0?1:-1,d=r>=0&&n>=0||r<0&&n<0?1:0,h;if(u>0&&o instanceof Array){for(var p=[0,0,0,0],g=0,y=4;g<y;g++)p[g]=o[g]>u?u:o[g];h="M".concat(e,",").concat(t+s*p[0]),p[0]>0&&(h+="A ".concat(p[0],",").concat(p[0],",0,0,").concat(d,",").concat(e+f*p[0],",").concat(t)),h+="L ".concat(e+n-f*p[1],",").concat(t),p[1]>0&&(h+="A ".concat(p[1],",").concat(p[1],",0,0,").concat(d,`,
        `).concat(e+n,",").concat(t+s*p[1])),h+="L ".concat(e+n,",").concat(t+r-s*p[2]),p[2]>0&&(h+="A ".concat(p[2],",").concat(p[2],",0,0,").concat(d,`,
        `).concat(e+n-f*p[2],",").concat(t+r)),h+="L ".concat(e+f*p[3],",").concat(t+r),p[3]>0&&(h+="A ".concat(p[3],",").concat(p[3],",0,0,").concat(d,`,
        `).concat(e,",").concat(t+r-s*p[3])),h+="Z"}else if(u>0&&o===+o&&o>0){var b=Math.min(u,o);h="M ".concat(e,",").concat(t+s*b,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+f*b,",").concat(t,`
            L `).concat(e+n-f*b,",").concat(t,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+n,",").concat(t+s*b,`
            L `).concat(e+n,",").concat(t+r-s*b,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e+n-f*b,",").concat(t+r,`
            L `).concat(e+f*b,",").concat(t+r,`
            A `).concat(b,",").concat(b,",0,0,").concat(d,",").concat(e,",").concat(t+r-s*b," Z")}else h="M ".concat(e,",").concat(t," h ").concat(n," v ").concat(r," h ").concat(-n," Z");return h},KN={x:0,y:0,width:0,height:0,radius:0,isAnimationActive:!1,isUpdateAnimationActive:!1,animationBegin:0,animationDuration:1500,animationEasing:"ease"},XN=e=>{var t=Gn(e,KN),n=x.useRef(null),[r,o]=x.useState(-1);x.useEffect(()=>{if(n.current&&n.current.getTotalLength)try{var X=n.current.getTotalLength();X&&o(X)}catch{}},[]);var{x:u,y:s,width:f,height:d,radius:h,className:p}=t,{animationEasing:g,animationDuration:y,animationBegin:b,isAnimationActive:S,isUpdateAnimationActive:A}=t,w=x.useRef(f),j=x.useRef(d),M=x.useRef(u),k=x.useRef(s),P=x.useMemo(()=>({x:u,y:s,width:f,height:d,radius:h}),[u,s,f,d,h]),D=pT(P,"rectangle-");if(u!==+u||s!==+s||f!==+f||d!==+d||f===0||d===0)return null;var L=nt("recharts-rectangle",p);if(!A){var Y=In(t),{radius:Q}=Y,W=s2(Y,BN);return x.createElement("path",Vc({},W,{radius:typeof h=="number"?h:void 0,className:L,d:c2(u,s,f,d,h)}))}var le=w.current,te=j.current,ae=M.current,ue=k.current,ge="0px ".concat(r===-1?1:r,"px"),ye="".concat(r,"px 0px"),$=AN(["strokeDasharray"],y,typeof g=="string"?g:void 0);return x.createElement(hT,{animationId:D,key:D,canBegin:r>0,duration:y,easing:g,isActive:A,begin:b},X=>{var oe=Rr(le,f,X),fe=Rr(te,d,X),Se=Rr(ae,u,X),Ne=Rr(ue,s,X);n.current&&(w.current=oe,j.current=fe,M.current=Se,k.current=Ne);var Oe;S?X>0?Oe={transition:$,strokeDasharray:ye}:Oe={strokeDasharray:ge}:Oe={strokeDasharray:ye};var je=In(t),{radius:Ie}=je,Be=s2(je,qN);return x.createElement("path",Vc({},Be,{radius:typeof h=="number"?h:void 0,className:L,d:c2(Se,Ne,oe,fe,h),ref:n,style:u2(u2({},Oe),t.style)}))})};function mT(e){var{cx:t,cy:n,radius:r,startAngle:o,endAngle:u}=e,s=It(t,n,r,o),f=It(t,n,r,u);return{points:[s,f],cx:t,cy:n,radius:r,startAngle:o,endAngle:u}}function Lg(){return Lg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Lg.apply(null,arguments)}var VN=(e,t)=>{var n=Bn(t-e),r=Math.min(Math.abs(t-e),359.999);return n*r},cc=e=>{var{cx:t,cy:n,radius:r,angle:o,sign:u,isExternal:s,cornerRadius:f,cornerIsExternal:d}=e,h=f*(s?1:-1)+r,p=Math.asin(f/h)/Yc,g=d?o:o+u*p,y=It(t,n,h,g),b=It(t,n,r,g),S=d?o-u*p:o,A=It(t,n,h*Math.cos(p*Yc),S);return{center:y,circleTangency:b,lineTangency:A,theta:p}},gT=e=>{var{cx:t,cy:n,innerRadius:r,outerRadius:o,startAngle:u,endAngle:s}=e,f=VN(u,s),d=u+f,h=It(t,n,o,u),p=It(t,n,o,d),g="M ".concat(h.x,",").concat(h.y,`
    A `).concat(o,",").concat(o,`,0,
    `).concat(+(Math.abs(f)>180),",").concat(+(u>d),`,
    `).concat(p.x,",").concat(p.y,`
  `);if(r>0){var y=It(t,n,r,u),b=It(t,n,r,d);g+="L ".concat(b.x,",").concat(b.y,`
            A `).concat(r,",").concat(r,`,0,
            `).concat(+(Math.abs(f)>180),",").concat(+(u<=d),`,
            `).concat(y.x,",").concat(y.y," Z")}else g+="L ".concat(t,",").concat(n," Z");return g},ZN=e=>{var{cx:t,cy:n,innerRadius:r,outerRadius:o,cornerRadius:u,forceCornerRadius:s,cornerIsExternal:f,startAngle:d,endAngle:h}=e,p=Bn(h-d),{circleTangency:g,lineTangency:y,theta:b}=cc({cx:t,cy:n,radius:o,angle:d,sign:p,cornerRadius:u,cornerIsExternal:f}),{circleTangency:S,lineTangency:A,theta:w}=cc({cx:t,cy:n,radius:o,angle:h,sign:-p,cornerRadius:u,cornerIsExternal:f}),j=f?Math.abs(d-h):Math.abs(d-h)-b-w;if(j<0)return s?"M ".concat(y.x,",").concat(y.y,`
        a`).concat(u,",").concat(u,",0,0,1,").concat(u*2,`,0
        a`).concat(u,",").concat(u,",0,0,1,").concat(-u*2,`,0
      `):gT({cx:t,cy:n,innerRadius:r,outerRadius:o,startAngle:d,endAngle:h});var M="M ".concat(y.x,",").concat(y.y,`
    A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(g.x,",").concat(g.y,`
    A`).concat(o,",").concat(o,",0,").concat(+(j>180),",").concat(+(p<0),",").concat(S.x,",").concat(S.y,`
    A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(A.x,",").concat(A.y,`
  `);if(r>0){var{circleTangency:k,lineTangency:P,theta:D}=cc({cx:t,cy:n,radius:r,angle:d,sign:p,isExternal:!0,cornerRadius:u,cornerIsExternal:f}),{circleTangency:L,lineTangency:Y,theta:Q}=cc({cx:t,cy:n,radius:r,angle:h,sign:-p,isExternal:!0,cornerRadius:u,cornerIsExternal:f}),W=f?Math.abs(d-h):Math.abs(d-h)-D-Q;if(W<0&&u===0)return"".concat(M,"L").concat(t,",").concat(n,"Z");M+="L".concat(Y.x,",").concat(Y.y,`
      A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(L.x,",").concat(L.y,`
      A`).concat(r,",").concat(r,",0,").concat(+(W>180),",").concat(+(p>0),",").concat(k.x,",").concat(k.y,`
      A`).concat(u,",").concat(u,",0,0,").concat(+(p<0),",").concat(P.x,",").concat(P.y,"Z")}else M+="L".concat(t,",").concat(n,"Z");return M},QN={cx:0,cy:0,innerRadius:0,outerRadius:0,startAngle:0,endAngle:0,cornerRadius:0,forceCornerRadius:!1,cornerIsExternal:!1},FN=e=>{var t=Gn(e,QN),{cx:n,cy:r,innerRadius:o,outerRadius:u,cornerRadius:s,forceCornerRadius:f,cornerIsExternal:d,startAngle:h,endAngle:p,className:g}=t;if(u<o||h===p)return null;var y=nt("recharts-sector",g),b=u-o,S=Na(s,b,0,!0),A;return S>0&&Math.abs(h-p)<360?A=ZN({cx:n,cy:r,innerRadius:o,outerRadius:u,cornerRadius:Math.min(S,b/2),forceCornerRadius:f,cornerIsExternal:d,startAngle:h,endAngle:p}):A=gT({cx:n,cy:r,innerRadius:o,outerRadius:u,startAngle:h,endAngle:p}),x.createElement("path",Lg({},In(t),{className:y,d:A}))};function WN(e,t,n){var r,o,u,s;if(e==="horizontal")r=t.x,u=r,o=n.top,s=n.top+n.height;else if(e==="vertical")o=t.y,s=o,r=n.left,u=n.left+n.width;else if(t.cx!=null&&t.cy!=null)if(e==="centric"){var{cx:f,cy:d,innerRadius:h,outerRadius:p,angle:g}=t,y=It(f,d,h,g),b=It(f,d,p,g);r=y.x,o=y.y,u=b.x,s=b.y}else return mT(t);return[{x:r,y:o},{x:u,y:s}]}var Nm={},Lm={},$m={},f2;function JN(){return f2||(f2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=xO();function n(r){return t.isSymbol(r)?NaN:Number(r)}e.toNumber=n})($m)),$m}var d2;function e5(){return d2||(d2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=JN();function n(r){return r?(r=t.toNumber(r),r===1/0||r===-1/0?(r<0?-1:1)*Number.MAX_VALUE:r===r?r:0):r===0?r:0}e.toFinite=n})(Lm)),Lm}var h2;function t5(){return h2||(h2=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=wO(),n=e5();function r(o,u,s){s&&typeof s!="number"&&t.isIterateeCall(o,u,s)&&(u=s=void 0),o=n.toFinite(o),u===void 0?(u=o,o=0):u=n.toFinite(u),s=s===void 0?o<u?1:-1:n.toFinite(s);const f=Math.max(Math.ceil((u-o)/(s||1)),0),d=new Array(f);for(let h=0;h<f;h++)d[h]=o,o+=s;return d}e.range=r})(Nm)),Nm}var Um,p2;function n5(){return p2||(p2=1,Um=t5().range),Um}var r5=n5();const vT=Ei(r5);function Pa(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function a5(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Gv(e){let t,n,r;e.length!==2?(t=Pa,n=(f,d)=>Pa(e(f),d),r=(f,d)=>e(f)-d):(t=e===Pa||e===a5?e:i5,n=e,r=e);function o(f,d,h=0,p=f.length){if(h<p){if(t(d,d)!==0)return p;do{const g=h+p>>>1;n(f[g],d)<0?h=g+1:p=g}while(h<p)}return h}function u(f,d,h=0,p=f.length){if(h<p){if(t(d,d)!==0)return p;do{const g=h+p>>>1;n(f[g],d)<=0?h=g+1:p=g}while(h<p)}return h}function s(f,d,h=0,p=f.length){const g=o(f,d,h,p-1);return g>h&&r(f[g-1],d)>-r(f[g],d)?g-1:g}return{left:o,center:s,right:u}}function i5(){return 0}function yT(e){return e===null?NaN:+e}function*o5(e,t){for(let n of e)n!=null&&(n=+n)>=n&&(yield n)}const l5=Gv(Pa),Tu=l5.right;Gv(yT).center;class m2 extends Map{constructor(t,n=c5){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),t!=null)for(const[r,o]of t)this.set(r,o)}get(t){return super.get(g2(this,t))}has(t){return super.has(g2(this,t))}set(t,n){return super.set(u5(this,t),n)}delete(t){return super.delete(s5(this,t))}}function g2({_intern:e,_key:t},n){const r=t(n);return e.has(r)?e.get(r):n}function u5({_intern:e,_key:t},n){const r=t(n);return e.has(r)?e.get(r):(e.set(r,n),n)}function s5({_intern:e,_key:t},n){const r=t(n);return e.has(r)&&(n=e.get(r),e.delete(r)),n}function c5(e){return e!==null&&typeof e=="object"?e.valueOf():e}function f5(e=Pa){if(e===Pa)return bT;if(typeof e!="function")throw new TypeError("compare is not a function");return(t,n)=>{const r=e(t,n);return r||r===0?r:(e(n,n)===0)-(e(t,t)===0)}}function bT(e,t){return(e==null||!(e>=e))-(t==null||!(t>=t))||(e<t?-1:e>t?1:0)}const d5=Math.sqrt(50),h5=Math.sqrt(10),p5=Math.sqrt(2);function Zc(e,t,n){const r=(t-e)/Math.max(0,n),o=Math.floor(Math.log10(r)),u=r/Math.pow(10,o),s=u>=d5?10:u>=h5?5:u>=p5?2:1;let f,d,h;return o<0?(h=Math.pow(10,-o)/s,f=Math.round(e*h),d=Math.round(t*h),f/h<e&&++f,d/h>t&&--d,h=-h):(h=Math.pow(10,o)*s,f=Math.round(e/h),d=Math.round(t/h),f*h<e&&++f,d*h>t&&--d),d<f&&.5<=n&&n<2?Zc(e,t,n*2):[f,d,h]}function $g(e,t,n){if(t=+t,e=+e,n=+n,!(n>0))return[];if(e===t)return[e];const r=t<e,[o,u,s]=r?Zc(t,e,n):Zc(e,t,n);if(!(u>=o))return[];const f=u-o+1,d=new Array(f);if(r)if(s<0)for(let h=0;h<f;++h)d[h]=(u-h)/-s;else for(let h=0;h<f;++h)d[h]=(u-h)*s;else if(s<0)for(let h=0;h<f;++h)d[h]=(o+h)/-s;else for(let h=0;h<f;++h)d[h]=(o+h)*s;return d}function Ug(e,t,n){return t=+t,e=+e,n=+n,Zc(e,t,n)[2]}function Bg(e,t,n){t=+t,e=+e,n=+n;const r=t<e,o=r?Ug(t,e,n):Ug(e,t,n);return(r?-1:1)*(o<0?1/-o:o)}function v2(e,t){let n;for(const r of e)r!=null&&(n<r||n===void 0&&r>=r)&&(n=r);return n}function y2(e,t){let n;for(const r of e)r!=null&&(n>r||n===void 0&&r>=r)&&(n=r);return n}function xT(e,t,n=0,r=1/0,o){if(t=Math.floor(t),n=Math.floor(Math.max(0,n)),r=Math.floor(Math.min(e.length-1,r)),!(n<=t&&t<=r))return e;for(o=o===void 0?bT:f5(o);r>n;){if(r-n>600){const d=r-n+1,h=t-n+1,p=Math.log(d),g=.5*Math.exp(2*p/3),y=.5*Math.sqrt(p*g*(d-g)/d)*(h-d/2<0?-1:1),b=Math.max(n,Math.floor(t-h*g/d+y)),S=Math.min(r,Math.floor(t+(d-h)*g/d+y));xT(e,t,b,S,o)}const u=e[t];let s=n,f=r;for(Jl(e,n,t),o(e[r],u)>0&&Jl(e,n,r);s<f;){for(Jl(e,s,f),++s,--f;o(e[s],u)<0;)++s;for(;o(e[f],u)>0;)--f}o(e[n],u)===0?Jl(e,n,f):(++f,Jl(e,f,r)),f<=t&&(n=f+1),t<=f&&(r=f-1)}return e}function Jl(e,t,n){const r=e[t];e[t]=e[n],e[n]=r}function m5(e,t,n){if(e=Float64Array.from(o5(e)),!(!(r=e.length)||isNaN(t=+t))){if(t<=0||r<2)return y2(e);if(t>=1)return v2(e);var r,o=(r-1)*t,u=Math.floor(o),s=v2(xT(e,u).subarray(0,u+1)),f=y2(e.subarray(u+1));return s+(f-s)*(o-u)}}function g5(e,t,n=yT){if(!(!(r=e.length)||isNaN(t=+t))){if(t<=0||r<2)return+n(e[0],0,e);if(t>=1)return+n(e[r-1],r-1,e);var r,o=(r-1)*t,u=Math.floor(o),s=+n(e[u],u,e),f=+n(e[u+1],u+1,e);return s+(f-s)*(o-u)}}function v5(e,t,n){e=+e,t=+t,n=(o=arguments.length)<2?(t=e,e=0,1):o<3?1:+n;for(var r=-1,o=Math.max(0,Math.ceil((t-e)/n))|0,u=new Array(o);++r<o;)u[r]=e+r*n;return u}function Kn(e,t){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(t).domain(e);break}return this}function Jr(e,t){switch(arguments.length){case 0:break;case 1:{typeof e=="function"?this.interpolator(e):this.range(e);break}default:{this.domain(e),typeof t=="function"?this.interpolator(t):this.range(t);break}}return this}const qg=Symbol("implicit");function Kv(){var e=new m2,t=[],n=[],r=qg;function o(u){let s=e.get(u);if(s===void 0){if(r!==qg)return r;e.set(u,s=t.push(u)-1)}return n[s%n.length]}return o.domain=function(u){if(!arguments.length)return t.slice();t=[],e=new m2;for(const s of u)e.has(s)||e.set(s,t.push(s)-1);return o},o.range=function(u){return arguments.length?(n=Array.from(u),o):n.slice()},o.unknown=function(u){return arguments.length?(r=u,o):r},o.copy=function(){return Kv(t,n).unknown(r)},Kn.apply(o,arguments),o}function Xv(){var e=Kv().unknown(void 0),t=e.domain,n=e.range,r=0,o=1,u,s,f=!1,d=0,h=0,p=.5;delete e.unknown;function g(){var y=t().length,b=o<r,S=b?o:r,A=b?r:o;u=(A-S)/Math.max(1,y-d+h*2),f&&(u=Math.floor(u)),S+=(A-S-u*(y-d))*p,s=u*(1-d),f&&(S=Math.round(S),s=Math.round(s));var w=v5(y).map(function(j){return S+u*j});return n(b?w.reverse():w)}return e.domain=function(y){return arguments.length?(t(y),g()):t()},e.range=function(y){return arguments.length?([r,o]=y,r=+r,o=+o,g()):[r,o]},e.rangeRound=function(y){return[r,o]=y,r=+r,o=+o,f=!0,g()},e.bandwidth=function(){return s},e.step=function(){return u},e.round=function(y){return arguments.length?(f=!!y,g()):f},e.padding=function(y){return arguments.length?(d=Math.min(1,h=+y),g()):d},e.paddingInner=function(y){return arguments.length?(d=Math.min(1,y),g()):d},e.paddingOuter=function(y){return arguments.length?(h=+y,g()):h},e.align=function(y){return arguments.length?(p=Math.max(0,Math.min(1,y)),g()):p},e.copy=function(){return Xv(t(),[r,o]).round(f).paddingInner(d).paddingOuter(h).align(p)},Kn.apply(g(),arguments)}function wT(e){var t=e.copy;return e.padding=e.paddingOuter,delete e.paddingInner,delete e.paddingOuter,e.copy=function(){return wT(t())},e}function y5(){return wT(Xv.apply(null,arguments).paddingInner(1))}function Vv(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function ST(e,t){var n=Object.create(e.prototype);for(var r in t)n[r]=t[r];return n}function ju(){}var pu=.7,Qc=1/pu,Eo="\\s*([+-]?\\d+)\\s*",mu="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",pr="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",b5=/^#([0-9a-f]{3,8})$/,x5=new RegExp(`^rgb\\(${Eo},${Eo},${Eo}\\)$`),w5=new RegExp(`^rgb\\(${pr},${pr},${pr}\\)$`),S5=new RegExp(`^rgba\\(${Eo},${Eo},${Eo},${mu}\\)$`),A5=new RegExp(`^rgba\\(${pr},${pr},${pr},${mu}\\)$`),E5=new RegExp(`^hsl\\(${mu},${pr},${pr}\\)$`),O5=new RegExp(`^hsla\\(${mu},${pr},${pr},${mu}\\)$`),b2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Vv(ju,gu,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:x2,formatHex:x2,formatHex8:T5,formatHsl:j5,formatRgb:w2,toString:w2});function x2(){return this.rgb().formatHex()}function T5(){return this.rgb().formatHex8()}function j5(){return AT(this).formatHsl()}function w2(){return this.rgb().formatRgb()}function gu(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=b5.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?S2(t):n===3?new sn(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?fc(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?fc(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=x5.exec(e))?new sn(t[1],t[2],t[3],1):(t=w5.exec(e))?new sn(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=S5.exec(e))?fc(t[1],t[2],t[3],t[4]):(t=A5.exec(e))?fc(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=E5.exec(e))?O2(t[1],t[2]/100,t[3]/100,1):(t=O5.exec(e))?O2(t[1],t[2]/100,t[3]/100,t[4]):b2.hasOwnProperty(e)?S2(b2[e]):e==="transparent"?new sn(NaN,NaN,NaN,0):null}function S2(e){return new sn(e>>16&255,e>>8&255,e&255,1)}function fc(e,t,n,r){return r<=0&&(e=t=n=NaN),new sn(e,t,n,r)}function C5(e){return e instanceof ju||(e=gu(e)),e?(e=e.rgb(),new sn(e.r,e.g,e.b,e.opacity)):new sn}function Ig(e,t,n,r){return arguments.length===1?C5(e):new sn(e,t,n,r??1)}function sn(e,t,n,r){this.r=+e,this.g=+t,this.b=+n,this.opacity=+r}Vv(sn,Ig,ST(ju,{brighter(e){return e=e==null?Qc:Math.pow(Qc,e),new sn(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?pu:Math.pow(pu,e),new sn(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new sn(mi(this.r),mi(this.g),mi(this.b),Fc(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:A2,formatHex:A2,formatHex8:M5,formatRgb:E2,toString:E2}));function A2(){return`#${si(this.r)}${si(this.g)}${si(this.b)}`}function M5(){return`#${si(this.r)}${si(this.g)}${si(this.b)}${si((isNaN(this.opacity)?1:this.opacity)*255)}`}function E2(){const e=Fc(this.opacity);return`${e===1?"rgb(":"rgba("}${mi(this.r)}, ${mi(this.g)}, ${mi(this.b)}${e===1?")":`, ${e})`}`}function Fc(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function mi(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function si(e){return e=mi(e),(e<16?"0":"")+e.toString(16)}function O2(e,t,n,r){return r<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new nr(e,t,n,r)}function AT(e){if(e instanceof nr)return new nr(e.h,e.s,e.l,e.opacity);if(e instanceof ju||(e=gu(e)),!e)return new nr;if(e instanceof nr)return e;e=e.rgb();var t=e.r/255,n=e.g/255,r=e.b/255,o=Math.min(t,n,r),u=Math.max(t,n,r),s=NaN,f=u-o,d=(u+o)/2;return f?(t===u?s=(n-r)/f+(n<r)*6:n===u?s=(r-t)/f+2:s=(t-n)/f+4,f/=d<.5?u+o:2-u-o,s*=60):f=d>0&&d<1?0:s,new nr(s,f,d,e.opacity)}function k5(e,t,n,r){return arguments.length===1?AT(e):new nr(e,t,n,r??1)}function nr(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}Vv(nr,k5,ST(ju,{brighter(e){return e=e==null?Qc:Math.pow(Qc,e),new nr(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?pu:Math.pow(pu,e),new nr(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*t,o=2*n-r;return new sn(Bm(e>=240?e-240:e+120,o,r),Bm(e,o,r),Bm(e<120?e+240:e-120,o,r),this.opacity)},clamp(){return new nr(T2(this.h),dc(this.s),dc(this.l),Fc(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const e=Fc(this.opacity);return`${e===1?"hsl(":"hsla("}${T2(this.h)}, ${dc(this.s)*100}%, ${dc(this.l)*100}%${e===1?")":`, ${e})`}`}}));function T2(e){return e=(e||0)%360,e<0?e+360:e}function dc(e){return Math.max(0,Math.min(1,e||0))}function Bm(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}const Zv=e=>()=>e;function _5(e,t){return function(n){return e+n*t}}function D5(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(r){return Math.pow(e+r*t,n)}}function z5(e){return(e=+e)==1?ET:function(t,n){return n-t?D5(t,n,e):Zv(isNaN(t)?n:t)}}function ET(e,t){var n=t-e;return n?_5(e,n):Zv(isNaN(e)?t:e)}const j2=(function e(t){var n=z5(t);function r(o,u){var s=n((o=Ig(o)).r,(u=Ig(u)).r),f=n(o.g,u.g),d=n(o.b,u.b),h=ET(o.opacity,u.opacity);return function(p){return o.r=s(p),o.g=f(p),o.b=d(p),o.opacity=h(p),o+""}}return r.gamma=e,r})(1);function P5(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,r=t.slice(),o;return function(u){for(o=0;o<n;++o)r[o]=e[o]*(1-u)+t[o]*u;return r}}function R5(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function N5(e,t){var n=t?t.length:0,r=e?Math.min(n,e.length):0,o=new Array(r),u=new Array(n),s;for(s=0;s<r;++s)o[s]=Uo(e[s],t[s]);for(;s<n;++s)u[s]=t[s];return function(f){for(s=0;s<r;++s)u[s]=o[s](f);return u}}function L5(e,t){var n=new Date;return e=+e,t=+t,function(r){return n.setTime(e*(1-r)+t*r),n}}function Wc(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function $5(e,t){var n={},r={},o;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(o in t)o in e?n[o]=Uo(e[o],t[o]):r[o]=t[o];return function(u){for(o in n)r[o]=n[o](u);return r}}var Hg=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,qm=new RegExp(Hg.source,"g");function U5(e){return function(){return e}}function B5(e){return function(t){return e(t)+""}}function q5(e,t){var n=Hg.lastIndex=qm.lastIndex=0,r,o,u,s=-1,f=[],d=[];for(e=e+"",t=t+"";(r=Hg.exec(e))&&(o=qm.exec(t));)(u=o.index)>n&&(u=t.slice(n,u),f[s]?f[s]+=u:f[++s]=u),(r=r[0])===(o=o[0])?f[s]?f[s]+=o:f[++s]=o:(f[++s]=null,d.push({i:s,x:Wc(r,o)})),n=qm.lastIndex;return n<t.length&&(u=t.slice(n),f[s]?f[s]+=u:f[++s]=u),f.length<2?d[0]?B5(d[0].x):U5(t):(t=d.length,function(h){for(var p=0,g;p<t;++p)f[(g=d[p]).i]=g.x(h);return f.join("")})}function Uo(e,t){var n=typeof t,r;return t==null||n==="boolean"?Zv(t):(n==="number"?Wc:n==="string"?(r=gu(t))?(t=r,j2):q5:t instanceof gu?j2:t instanceof Date?L5:R5(t)?P5:Array.isArray(t)?N5:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?$5:Wc)(e,t)}function Qv(e,t){return e=+e,t=+t,function(n){return Math.round(e*(1-n)+t*n)}}function I5(e,t){t===void 0&&(t=e,e=Uo);for(var n=0,r=t.length-1,o=t[0],u=new Array(r<0?0:r);n<r;)u[n]=e(o,o=t[++n]);return function(s){var f=Math.max(0,Math.min(r-1,Math.floor(s*=r)));return u[f](s-f)}}function H5(e){return function(){return e}}function Jc(e){return+e}var C2=[0,1];function Jt(e){return e}function Yg(e,t){return(t-=e=+e)?function(n){return(n-e)/t}:H5(isNaN(t)?NaN:.5)}function Y5(e,t){var n;return e>t&&(n=e,e=t,t=n),function(r){return Math.max(e,Math.min(t,r))}}function G5(e,t,n){var r=e[0],o=e[1],u=t[0],s=t[1];return o<r?(r=Yg(o,r),u=n(s,u)):(r=Yg(r,o),u=n(u,s)),function(f){return u(r(f))}}function K5(e,t,n){var r=Math.min(e.length,t.length)-1,o=new Array(r),u=new Array(r),s=-1;for(e[r]<e[0]&&(e=e.slice().reverse(),t=t.slice().reverse());++s<r;)o[s]=Yg(e[s],e[s+1]),u[s]=n(t[s],t[s+1]);return function(f){var d=Tu(e,f,1,r)-1;return u[d](o[d](f))}}function Cu(e,t){return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())}function $f(){var e=C2,t=C2,n=Uo,r,o,u,s=Jt,f,d,h;function p(){var y=Math.min(e.length,t.length);return s!==Jt&&(s=Y5(e[0],e[y-1])),f=y>2?K5:G5,d=h=null,g}function g(y){return y==null||isNaN(y=+y)?u:(d||(d=f(e.map(r),t,n)))(r(s(y)))}return g.invert=function(y){return s(o((h||(h=f(t,e.map(r),Wc)))(y)))},g.domain=function(y){return arguments.length?(e=Array.from(y,Jc),p()):e.slice()},g.range=function(y){return arguments.length?(t=Array.from(y),p()):t.slice()},g.rangeRound=function(y){return t=Array.from(y),n=Qv,p()},g.clamp=function(y){return arguments.length?(s=y?!0:Jt,p()):s!==Jt},g.interpolate=function(y){return arguments.length?(n=y,p()):n},g.unknown=function(y){return arguments.length?(u=y,g):u},function(y,b){return r=y,o=b,p()}}function Fv(){return $f()(Jt,Jt)}function X5(e){return Math.abs(e=Math.round(e))>=1e21?e.toLocaleString("en").replace(/,/g,""):e.toString(10)}function ef(e,t){if((n=(e=t?e.toExponential(t-1):e.toExponential()).indexOf("e"))<0)return null;var n,r=e.slice(0,n);return[r.length>1?r[0]+r.slice(2):r,+e.slice(n+1)]}function ko(e){return e=ef(Math.abs(e)),e?e[1]:NaN}function V5(e,t){return function(n,r){for(var o=n.length,u=[],s=0,f=e[0],d=0;o>0&&f>0&&(d+f+1>r&&(f=Math.max(1,r-d)),u.push(n.substring(o-=f,o+f)),!((d+=f+1)>r));)f=e[s=(s+1)%e.length];return u.reverse().join(t)}}function Z5(e){return function(t){return t.replace(/[0-9]/g,function(n){return e[+n]})}}var Q5=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function vu(e){if(!(t=Q5.exec(e)))throw new Error("invalid format: "+e);var t;return new Wv({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}vu.prototype=Wv.prototype;function Wv(e){this.fill=e.fill===void 0?" ":e.fill+"",this.align=e.align===void 0?">":e.align+"",this.sign=e.sign===void 0?"-":e.sign+"",this.symbol=e.symbol===void 0?"":e.symbol+"",this.zero=!!e.zero,this.width=e.width===void 0?void 0:+e.width,this.comma=!!e.comma,this.precision=e.precision===void 0?void 0:+e.precision,this.trim=!!e.trim,this.type=e.type===void 0?"":e.type+""}Wv.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function F5(e){e:for(var t=e.length,n=1,r=-1,o;n<t;++n)switch(e[n]){case".":r=o=n;break;case"0":r===0&&(r=n),o=n;break;default:if(!+e[n])break e;r>0&&(r=0);break}return r>0?e.slice(0,r)+e.slice(o+1):e}var OT;function W5(e,t){var n=ef(e,t);if(!n)return e+"";var r=n[0],o=n[1],u=o-(OT=Math.max(-8,Math.min(8,Math.floor(o/3)))*3)+1,s=r.length;return u===s?r:u>s?r+new Array(u-s+1).join("0"):u>0?r.slice(0,u)+"."+r.slice(u):"0."+new Array(1-u).join("0")+ef(e,Math.max(0,t+u-1))[0]}function M2(e,t){var n=ef(e,t);if(!n)return e+"";var r=n[0],o=n[1];return o<0?"0."+new Array(-o).join("0")+r:r.length>o+1?r.slice(0,o+1)+"."+r.slice(o+1):r+new Array(o-r.length+2).join("0")}const k2={"%":(e,t)=>(e*100).toFixed(t),b:e=>Math.round(e).toString(2),c:e=>e+"",d:X5,e:(e,t)=>e.toExponential(t),f:(e,t)=>e.toFixed(t),g:(e,t)=>e.toPrecision(t),o:e=>Math.round(e).toString(8),p:(e,t)=>M2(e*100,t),r:M2,s:W5,X:e=>Math.round(e).toString(16).toUpperCase(),x:e=>Math.round(e).toString(16)};function _2(e){return e}var D2=Array.prototype.map,z2=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function J5(e){var t=e.grouping===void 0||e.thousands===void 0?_2:V5(D2.call(e.grouping,Number),e.thousands+""),n=e.currency===void 0?"":e.currency[0]+"",r=e.currency===void 0?"":e.currency[1]+"",o=e.decimal===void 0?".":e.decimal+"",u=e.numerals===void 0?_2:Z5(D2.call(e.numerals,String)),s=e.percent===void 0?"%":e.percent+"",f=e.minus===void 0?"−":e.minus+"",d=e.nan===void 0?"NaN":e.nan+"";function h(g){g=vu(g);var y=g.fill,b=g.align,S=g.sign,A=g.symbol,w=g.zero,j=g.width,M=g.comma,k=g.precision,P=g.trim,D=g.type;D==="n"?(M=!0,D="g"):k2[D]||(k===void 0&&(k=12),P=!0,D="g"),(w||y==="0"&&b==="=")&&(w=!0,y="0",b="=");var L=A==="$"?n:A==="#"&&/[boxX]/.test(D)?"0"+D.toLowerCase():"",Y=A==="$"?r:/[%p]/.test(D)?s:"",Q=k2[D],W=/[defgprs%]/.test(D);k=k===void 0?6:/[gprs]/.test(D)?Math.max(1,Math.min(21,k)):Math.max(0,Math.min(20,k));function le(te){var ae=L,ue=Y,ge,ye,$;if(D==="c")ue=Q(te)+ue,te="";else{te=+te;var X=te<0||1/te<0;if(te=isNaN(te)?d:Q(Math.abs(te),k),P&&(te=F5(te)),X&&+te==0&&S!=="+"&&(X=!1),ae=(X?S==="("?S:f:S==="-"||S==="("?"":S)+ae,ue=(D==="s"?z2[8+OT/3]:"")+ue+(X&&S==="("?")":""),W){for(ge=-1,ye=te.length;++ge<ye;)if($=te.charCodeAt(ge),48>$||$>57){ue=($===46?o+te.slice(ge+1):te.slice(ge))+ue,te=te.slice(0,ge);break}}}M&&!w&&(te=t(te,1/0));var oe=ae.length+te.length+ue.length,fe=oe<j?new Array(j-oe+1).join(y):"";switch(M&&w&&(te=t(fe+te,fe.length?j-ue.length:1/0),fe=""),b){case"<":te=ae+te+ue+fe;break;case"=":te=ae+fe+te+ue;break;case"^":te=fe.slice(0,oe=fe.length>>1)+ae+te+ue+fe.slice(oe);break;default:te=fe+ae+te+ue;break}return u(te)}return le.toString=function(){return g+""},le}function p(g,y){var b=h((g=vu(g),g.type="f",g)),S=Math.max(-8,Math.min(8,Math.floor(ko(y)/3)))*3,A=Math.pow(10,-S),w=z2[8+S/3];return function(j){return b(A*j)+w}}return{format:h,formatPrefix:p}}var hc,Jv,TT;e7({thousands:",",grouping:[3],currency:["$",""]});function e7(e){return hc=J5(e),Jv=hc.format,TT=hc.formatPrefix,hc}function t7(e){return Math.max(0,-ko(Math.abs(e)))}function n7(e,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(ko(t)/3)))*3-ko(Math.abs(e)))}function r7(e,t){return e=Math.abs(e),t=Math.abs(t)-e,Math.max(0,ko(t)-ko(e))+1}function jT(e,t,n,r){var o=Bg(e,t,n),u;switch(r=vu(r??",f"),r.type){case"s":{var s=Math.max(Math.abs(e),Math.abs(t));return r.precision==null&&!isNaN(u=n7(o,s))&&(r.precision=u),TT(r,s)}case"":case"e":case"g":case"p":case"r":{r.precision==null&&!isNaN(u=r7(o,Math.max(Math.abs(e),Math.abs(t))))&&(r.precision=u-(r.type==="e"));break}case"f":case"%":{r.precision==null&&!isNaN(u=t7(o))&&(r.precision=u-(r.type==="%")*2);break}}return Jv(r)}function Ua(e){var t=e.domain;return e.ticks=function(n){var r=t();return $g(r[0],r[r.length-1],n??10)},e.tickFormat=function(n,r){var o=t();return jT(o[0],o[o.length-1],n??10,r)},e.nice=function(n){n==null&&(n=10);var r=t(),o=0,u=r.length-1,s=r[o],f=r[u],d,h,p=10;for(f<s&&(h=s,s=f,f=h,h=o,o=u,u=h);p-- >0;){if(h=Ug(s,f,n),h===d)return r[o]=s,r[u]=f,t(r);if(h>0)s=Math.floor(s/h)*h,f=Math.ceil(f/h)*h;else if(h<0)s=Math.ceil(s*h)/h,f=Math.floor(f*h)/h;else break;d=h}return e},e}function CT(){var e=Fv();return e.copy=function(){return Cu(e,CT())},Kn.apply(e,arguments),Ua(e)}function MT(e){var t;function n(r){return r==null||isNaN(r=+r)?t:r}return n.invert=n,n.domain=n.range=function(r){return arguments.length?(e=Array.from(r,Jc),n):e.slice()},n.unknown=function(r){return arguments.length?(t=r,n):t},n.copy=function(){return MT(e).unknown(t)},e=arguments.length?Array.from(e,Jc):[0,1],Ua(n)}function kT(e,t){e=e.slice();var n=0,r=e.length-1,o=e[n],u=e[r],s;return u<o&&(s=n,n=r,r=s,s=o,o=u,u=s),e[n]=t.floor(o),e[r]=t.ceil(u),e}function P2(e){return Math.log(e)}function R2(e){return Math.exp(e)}function a7(e){return-Math.log(-e)}function i7(e){return-Math.exp(-e)}function o7(e){return isFinite(e)?+("1e"+e):e<0?0:e}function l7(e){return e===10?o7:e===Math.E?Math.exp:t=>Math.pow(e,t)}function u7(e){return e===Math.E?Math.log:e===10&&Math.log10||e===2&&Math.log2||(e=Math.log(e),t=>Math.log(t)/e)}function N2(e){return(t,n)=>-e(-t,n)}function e0(e){const t=e(P2,R2),n=t.domain;let r=10,o,u;function s(){return o=u7(r),u=l7(r),n()[0]<0?(o=N2(o),u=N2(u),e(a7,i7)):e(P2,R2),t}return t.base=function(f){return arguments.length?(r=+f,s()):r},t.domain=function(f){return arguments.length?(n(f),s()):n()},t.ticks=f=>{const d=n();let h=d[0],p=d[d.length-1];const g=p<h;g&&([h,p]=[p,h]);let y=o(h),b=o(p),S,A;const w=f==null?10:+f;let j=[];if(!(r%1)&&b-y<w){if(y=Math.floor(y),b=Math.ceil(b),h>0){for(;y<=b;++y)for(S=1;S<r;++S)if(A=y<0?S/u(-y):S*u(y),!(A<h)){if(A>p)break;j.push(A)}}else for(;y<=b;++y)for(S=r-1;S>=1;--S)if(A=y>0?S/u(-y):S*u(y),!(A<h)){if(A>p)break;j.push(A)}j.length*2<w&&(j=$g(h,p,w))}else j=$g(y,b,Math.min(b-y,w)).map(u);return g?j.reverse():j},t.tickFormat=(f,d)=>{if(f==null&&(f=10),d==null&&(d=r===10?"s":","),typeof d!="function"&&(!(r%1)&&(d=vu(d)).precision==null&&(d.trim=!0),d=Jv(d)),f===1/0)return d;const h=Math.max(1,r*f/t.ticks().length);return p=>{let g=p/u(Math.round(o(p)));return g*r<r-.5&&(g*=r),g<=h?d(p):""}},t.nice=()=>n(kT(n(),{floor:f=>u(Math.floor(o(f))),ceil:f=>u(Math.ceil(o(f)))})),t}function _T(){const e=e0($f()).domain([1,10]);return e.copy=()=>Cu(e,_T()).base(e.base()),Kn.apply(e,arguments),e}function L2(e){return function(t){return Math.sign(t)*Math.log1p(Math.abs(t/e))}}function $2(e){return function(t){return Math.sign(t)*Math.expm1(Math.abs(t))*e}}function t0(e){var t=1,n=e(L2(t),$2(t));return n.constant=function(r){return arguments.length?e(L2(t=+r),$2(t)):t},Ua(n)}function DT(){var e=t0($f());return e.copy=function(){return Cu(e,DT()).constant(e.constant())},Kn.apply(e,arguments)}function U2(e){return function(t){return t<0?-Math.pow(-t,e):Math.pow(t,e)}}function s7(e){return e<0?-Math.sqrt(-e):Math.sqrt(e)}function c7(e){return e<0?-e*e:e*e}function n0(e){var t=e(Jt,Jt),n=1;function r(){return n===1?e(Jt,Jt):n===.5?e(s7,c7):e(U2(n),U2(1/n))}return t.exponent=function(o){return arguments.length?(n=+o,r()):n},Ua(t)}function r0(){var e=n0($f());return e.copy=function(){return Cu(e,r0()).exponent(e.exponent())},Kn.apply(e,arguments),e}function f7(){return r0.apply(null,arguments).exponent(.5)}function B2(e){return Math.sign(e)*e*e}function d7(e){return Math.sign(e)*Math.sqrt(Math.abs(e))}function zT(){var e=Fv(),t=[0,1],n=!1,r;function o(u){var s=d7(e(u));return isNaN(s)?r:n?Math.round(s):s}return o.invert=function(u){return e.invert(B2(u))},o.domain=function(u){return arguments.length?(e.domain(u),o):e.domain()},o.range=function(u){return arguments.length?(e.range((t=Array.from(u,Jc)).map(B2)),o):t.slice()},o.rangeRound=function(u){return o.range(u).round(!0)},o.round=function(u){return arguments.length?(n=!!u,o):n},o.clamp=function(u){return arguments.length?(e.clamp(u),o):e.clamp()},o.unknown=function(u){return arguments.length?(r=u,o):r},o.copy=function(){return zT(e.domain(),t).round(n).clamp(e.clamp()).unknown(r)},Kn.apply(o,arguments),Ua(o)}function PT(){var e=[],t=[],n=[],r;function o(){var s=0,f=Math.max(1,t.length);for(n=new Array(f-1);++s<f;)n[s-1]=g5(e,s/f);return u}function u(s){return s==null||isNaN(s=+s)?r:t[Tu(n,s)]}return u.invertExtent=function(s){var f=t.indexOf(s);return f<0?[NaN,NaN]:[f>0?n[f-1]:e[0],f<n.length?n[f]:e[e.length-1]]},u.domain=function(s){if(!arguments.length)return e.slice();e=[];for(let f of s)f!=null&&!isNaN(f=+f)&&e.push(f);return e.sort(Pa),o()},u.range=function(s){return arguments.length?(t=Array.from(s),o()):t.slice()},u.unknown=function(s){return arguments.length?(r=s,u):r},u.quantiles=function(){return n.slice()},u.copy=function(){return PT().domain(e).range(t).unknown(r)},Kn.apply(u,arguments)}function RT(){var e=0,t=1,n=1,r=[.5],o=[0,1],u;function s(d){return d!=null&&d<=d?o[Tu(r,d,0,n)]:u}function f(){var d=-1;for(r=new Array(n);++d<n;)r[d]=((d+1)*t-(d-n)*e)/(n+1);return s}return s.domain=function(d){return arguments.length?([e,t]=d,e=+e,t=+t,f()):[e,t]},s.range=function(d){return arguments.length?(n=(o=Array.from(d)).length-1,f()):o.slice()},s.invertExtent=function(d){var h=o.indexOf(d);return h<0?[NaN,NaN]:h<1?[e,r[0]]:h>=n?[r[n-1],t]:[r[h-1],r[h]]},s.unknown=function(d){return arguments.length&&(u=d),s},s.thresholds=function(){return r.slice()},s.copy=function(){return RT().domain([e,t]).range(o).unknown(u)},Kn.apply(Ua(s),arguments)}function NT(){var e=[.5],t=[0,1],n,r=1;function o(u){return u!=null&&u<=u?t[Tu(e,u,0,r)]:n}return o.domain=function(u){return arguments.length?(e=Array.from(u),r=Math.min(e.length,t.length-1),o):e.slice()},o.range=function(u){return arguments.length?(t=Array.from(u),r=Math.min(e.length,t.length-1),o):t.slice()},o.invertExtent=function(u){var s=t.indexOf(u);return[e[s-1],e[s]]},o.unknown=function(u){return arguments.length?(n=u,o):n},o.copy=function(){return NT().domain(e).range(t).unknown(n)},Kn.apply(o,arguments)}const Im=new Date,Hm=new Date;function St(e,t,n,r){function o(u){return e(u=arguments.length===0?new Date:new Date(+u)),u}return o.floor=u=>(e(u=new Date(+u)),u),o.ceil=u=>(e(u=new Date(u-1)),t(u,1),e(u),u),o.round=u=>{const s=o(u),f=o.ceil(u);return u-s<f-u?s:f},o.offset=(u,s)=>(t(u=new Date(+u),s==null?1:Math.floor(s)),u),o.range=(u,s,f)=>{const d=[];if(u=o.ceil(u),f=f==null?1:Math.floor(f),!(u<s)||!(f>0))return d;let h;do d.push(h=new Date(+u)),t(u,f),e(u);while(h<u&&u<s);return d},o.filter=u=>St(s=>{if(s>=s)for(;e(s),!u(s);)s.setTime(s-1)},(s,f)=>{if(s>=s)if(f<0)for(;++f<=0;)for(;t(s,-1),!u(s););else for(;--f>=0;)for(;t(s,1),!u(s););}),n&&(o.count=(u,s)=>(Im.setTime(+u),Hm.setTime(+s),e(Im),e(Hm),Math.floor(n(Im,Hm))),o.every=u=>(u=Math.floor(u),!isFinite(u)||!(u>0)?null:u>1?o.filter(r?s=>r(s)%u===0:s=>o.count(0,s)%u===0):o)),o}const tf=St(()=>{},(e,t)=>{e.setTime(+e+t)},(e,t)=>t-e);tf.every=e=>(e=Math.floor(e),!isFinite(e)||!(e>0)?null:e>1?St(t=>{t.setTime(Math.floor(t/e)*e)},(t,n)=>{t.setTime(+t+n*e)},(t,n)=>(n-t)/e):tf);tf.range;const $r=1e3,qn=$r*60,Ur=qn*60,Vr=Ur*24,a0=Vr*7,q2=Vr*30,Ym=Vr*365,ci=St(e=>{e.setTime(e-e.getMilliseconds())},(e,t)=>{e.setTime(+e+t*$r)},(e,t)=>(t-e)/$r,e=>e.getUTCSeconds());ci.range;const i0=St(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*$r)},(e,t)=>{e.setTime(+e+t*qn)},(e,t)=>(t-e)/qn,e=>e.getMinutes());i0.range;const o0=St(e=>{e.setUTCSeconds(0,0)},(e,t)=>{e.setTime(+e+t*qn)},(e,t)=>(t-e)/qn,e=>e.getUTCMinutes());o0.range;const l0=St(e=>{e.setTime(e-e.getMilliseconds()-e.getSeconds()*$r-e.getMinutes()*qn)},(e,t)=>{e.setTime(+e+t*Ur)},(e,t)=>(t-e)/Ur,e=>e.getHours());l0.range;const u0=St(e=>{e.setUTCMinutes(0,0,0)},(e,t)=>{e.setTime(+e+t*Ur)},(e,t)=>(t-e)/Ur,e=>e.getUTCHours());u0.range;const Mu=St(e=>e.setHours(0,0,0,0),(e,t)=>e.setDate(e.getDate()+t),(e,t)=>(t-e-(t.getTimezoneOffset()-e.getTimezoneOffset())*qn)/Vr,e=>e.getDate()-1);Mu.range;const Uf=St(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/Vr,e=>e.getUTCDate()-1);Uf.range;const LT=St(e=>{e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCDate(e.getUTCDate()+t)},(e,t)=>(t-e)/Vr,e=>Math.floor(e/Vr));LT.range;function Oi(e){return St(t=>{t.setDate(t.getDate()-(t.getDay()+7-e)%7),t.setHours(0,0,0,0)},(t,n)=>{t.setDate(t.getDate()+n*7)},(t,n)=>(n-t-(n.getTimezoneOffset()-t.getTimezoneOffset())*qn)/a0)}const Bf=Oi(0),nf=Oi(1),h7=Oi(2),p7=Oi(3),_o=Oi(4),m7=Oi(5),g7=Oi(6);Bf.range;nf.range;h7.range;p7.range;_o.range;m7.range;g7.range;function Ti(e){return St(t=>{t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+7-e)%7),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCDate(t.getUTCDate()+n*7)},(t,n)=>(n-t)/a0)}const qf=Ti(0),rf=Ti(1),v7=Ti(2),y7=Ti(3),Do=Ti(4),b7=Ti(5),x7=Ti(6);qf.range;rf.range;v7.range;y7.range;Do.range;b7.range;x7.range;const s0=St(e=>{e.setDate(1),e.setHours(0,0,0,0)},(e,t)=>{e.setMonth(e.getMonth()+t)},(e,t)=>t.getMonth()-e.getMonth()+(t.getFullYear()-e.getFullYear())*12,e=>e.getMonth());s0.range;const c0=St(e=>{e.setUTCDate(1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCMonth(e.getUTCMonth()+t)},(e,t)=>t.getUTCMonth()-e.getUTCMonth()+(t.getUTCFullYear()-e.getUTCFullYear())*12,e=>e.getUTCMonth());c0.range;const Zr=St(e=>{e.setMonth(0,1),e.setHours(0,0,0,0)},(e,t)=>{e.setFullYear(e.getFullYear()+t)},(e,t)=>t.getFullYear()-e.getFullYear(),e=>e.getFullYear());Zr.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:St(t=>{t.setFullYear(Math.floor(t.getFullYear()/e)*e),t.setMonth(0,1),t.setHours(0,0,0,0)},(t,n)=>{t.setFullYear(t.getFullYear()+n*e)});Zr.range;const Qr=St(e=>{e.setUTCMonth(0,1),e.setUTCHours(0,0,0,0)},(e,t)=>{e.setUTCFullYear(e.getUTCFullYear()+t)},(e,t)=>t.getUTCFullYear()-e.getUTCFullYear(),e=>e.getUTCFullYear());Qr.every=e=>!isFinite(e=Math.floor(e))||!(e>0)?null:St(t=>{t.setUTCFullYear(Math.floor(t.getUTCFullYear()/e)*e),t.setUTCMonth(0,1),t.setUTCHours(0,0,0,0)},(t,n)=>{t.setUTCFullYear(t.getUTCFullYear()+n*e)});Qr.range;function $T(e,t,n,r,o,u){const s=[[ci,1,$r],[ci,5,5*$r],[ci,15,15*$r],[ci,30,30*$r],[u,1,qn],[u,5,5*qn],[u,15,15*qn],[u,30,30*qn],[o,1,Ur],[o,3,3*Ur],[o,6,6*Ur],[o,12,12*Ur],[r,1,Vr],[r,2,2*Vr],[n,1,a0],[t,1,q2],[t,3,3*q2],[e,1,Ym]];function f(h,p,g){const y=p<h;y&&([h,p]=[p,h]);const b=g&&typeof g.range=="function"?g:d(h,p,g),S=b?b.range(h,+p+1):[];return y?S.reverse():S}function d(h,p,g){const y=Math.abs(p-h)/g,b=Gv(([,,w])=>w).right(s,y);if(b===s.length)return e.every(Bg(h/Ym,p/Ym,g));if(b===0)return tf.every(Math.max(Bg(h,p,g),1));const[S,A]=s[y/s[b-1][2]<s[b][2]/y?b-1:b];return S.every(A)}return[f,d]}const[w7,S7]=$T(Qr,c0,qf,LT,u0,o0),[A7,E7]=$T(Zr,s0,Bf,Mu,l0,i0);function Gm(e){if(0<=e.y&&e.y<100){var t=new Date(-1,e.m,e.d,e.H,e.M,e.S,e.L);return t.setFullYear(e.y),t}return new Date(e.y,e.m,e.d,e.H,e.M,e.S,e.L)}function Km(e){if(0<=e.y&&e.y<100){var t=new Date(Date.UTC(-1,e.m,e.d,e.H,e.M,e.S,e.L));return t.setUTCFullYear(e.y),t}return new Date(Date.UTC(e.y,e.m,e.d,e.H,e.M,e.S,e.L))}function eu(e,t,n){return{y:e,m:t,d:n,H:0,M:0,S:0,L:0}}function O7(e){var t=e.dateTime,n=e.date,r=e.time,o=e.periods,u=e.days,s=e.shortDays,f=e.months,d=e.shortMonths,h=tu(o),p=nu(o),g=tu(u),y=nu(u),b=tu(s),S=nu(s),A=tu(f),w=nu(f),j=tu(d),M=nu(d),k={a:X,A:oe,b:fe,B:Se,c:null,d:X2,e:X2,f:V7,g:aL,G:oL,H:G7,I:K7,j:X7,L:UT,m:Z7,M:Q7,p:Ne,q:Oe,Q:Q2,s:F2,S:F7,u:W7,U:J7,V:eL,w:tL,W:nL,x:null,X:null,y:rL,Y:iL,Z:lL,"%":Z2},P={a:je,A:Ie,b:Be,B:Yt,c:null,d:V2,e:V2,f:fL,g:wL,G:AL,H:uL,I:sL,j:cL,L:qT,m:dL,M:hL,p:zt,q:fn,Q:Q2,s:F2,S:pL,u:mL,U:gL,V:vL,w:yL,W:bL,x:null,X:null,y:xL,Y:SL,Z:EL,"%":Z2},D={a:le,A:te,b:ae,B:ue,c:ge,d:G2,e:G2,f:q7,g:Y2,G:H2,H:K2,I:K2,j:L7,L:B7,m:N7,M:$7,p:W,q:R7,Q:H7,s:Y7,S:U7,u:k7,U:_7,V:D7,w:M7,W:z7,x:ye,X:$,y:Y2,Y:H2,Z:P7,"%":I7};k.x=L(n,k),k.X=L(r,k),k.c=L(t,k),P.x=L(n,P),P.X=L(r,P),P.c=L(t,P);function L(J,Te){return function(I){var R=[],K=-1,ne=0,V=J.length,ie,re,me;for(I instanceof Date||(I=new Date(+I));++K<V;)J.charCodeAt(K)===37&&(R.push(J.slice(ne,K)),(re=I2[ie=J.charAt(++K)])!=null?ie=J.charAt(++K):re=ie==="e"?" ":"0",(me=Te[ie])&&(ie=me(I,re)),R.push(ie),ne=K+1);return R.push(J.slice(ne,K)),R.join("")}}function Y(J,Te){return function(I){var R=eu(1900,void 0,1),K=Q(R,J,I+="",0),ne,V;if(K!=I.length)return null;if("Q"in R)return new Date(R.Q);if("s"in R)return new Date(R.s*1e3+("L"in R?R.L:0));if(Te&&!("Z"in R)&&(R.Z=0),"p"in R&&(R.H=R.H%12+R.p*12),R.m===void 0&&(R.m="q"in R?R.q:0),"V"in R){if(R.V<1||R.V>53)return null;"w"in R||(R.w=1),"Z"in R?(ne=Km(eu(R.y,0,1)),V=ne.getUTCDay(),ne=V>4||V===0?rf.ceil(ne):rf(ne),ne=Uf.offset(ne,(R.V-1)*7),R.y=ne.getUTCFullYear(),R.m=ne.getUTCMonth(),R.d=ne.getUTCDate()+(R.w+6)%7):(ne=Gm(eu(R.y,0,1)),V=ne.getDay(),ne=V>4||V===0?nf.ceil(ne):nf(ne),ne=Mu.offset(ne,(R.V-1)*7),R.y=ne.getFullYear(),R.m=ne.getMonth(),R.d=ne.getDate()+(R.w+6)%7)}else("W"in R||"U"in R)&&("w"in R||(R.w="u"in R?R.u%7:"W"in R?1:0),V="Z"in R?Km(eu(R.y,0,1)).getUTCDay():Gm(eu(R.y,0,1)).getDay(),R.m=0,R.d="W"in R?(R.w+6)%7+R.W*7-(V+5)%7:R.w+R.U*7-(V+6)%7);return"Z"in R?(R.H+=R.Z/100|0,R.M+=R.Z%100,Km(R)):Gm(R)}}function Q(J,Te,I,R){for(var K=0,ne=Te.length,V=I.length,ie,re;K<ne;){if(R>=V)return-1;if(ie=Te.charCodeAt(K++),ie===37){if(ie=Te.charAt(K++),re=D[ie in I2?Te.charAt(K++):ie],!re||(R=re(J,I,R))<0)return-1}else if(ie!=I.charCodeAt(R++))return-1}return R}function W(J,Te,I){var R=h.exec(Te.slice(I));return R?(J.p=p.get(R[0].toLowerCase()),I+R[0].length):-1}function le(J,Te,I){var R=b.exec(Te.slice(I));return R?(J.w=S.get(R[0].toLowerCase()),I+R[0].length):-1}function te(J,Te,I){var R=g.exec(Te.slice(I));return R?(J.w=y.get(R[0].toLowerCase()),I+R[0].length):-1}function ae(J,Te,I){var R=j.exec(Te.slice(I));return R?(J.m=M.get(R[0].toLowerCase()),I+R[0].length):-1}function ue(J,Te,I){var R=A.exec(Te.slice(I));return R?(J.m=w.get(R[0].toLowerCase()),I+R[0].length):-1}function ge(J,Te,I){return Q(J,t,Te,I)}function ye(J,Te,I){return Q(J,n,Te,I)}function $(J,Te,I){return Q(J,r,Te,I)}function X(J){return s[J.getDay()]}function oe(J){return u[J.getDay()]}function fe(J){return d[J.getMonth()]}function Se(J){return f[J.getMonth()]}function Ne(J){return o[+(J.getHours()>=12)]}function Oe(J){return 1+~~(J.getMonth()/3)}function je(J){return s[J.getUTCDay()]}function Ie(J){return u[J.getUTCDay()]}function Be(J){return d[J.getUTCMonth()]}function Yt(J){return f[J.getUTCMonth()]}function zt(J){return o[+(J.getUTCHours()>=12)]}function fn(J){return 1+~~(J.getUTCMonth()/3)}return{format:function(J){var Te=L(J+="",k);return Te.toString=function(){return J},Te},parse:function(J){var Te=Y(J+="",!1);return Te.toString=function(){return J},Te},utcFormat:function(J){var Te=L(J+="",P);return Te.toString=function(){return J},Te},utcParse:function(J){var Te=Y(J+="",!0);return Te.toString=function(){return J},Te}}}var I2={"-":"",_:" ",0:"0"},Dt=/^\s*\d+/,T7=/^%/,j7=/[\\^$*+?|[\]().{}]/g;function Ue(e,t,n){var r=e<0?"-":"",o=(r?-e:e)+"",u=o.length;return r+(u<n?new Array(n-u+1).join(t)+o:o)}function C7(e){return e.replace(j7,"\\$&")}function tu(e){return new RegExp("^(?:"+e.map(C7).join("|")+")","i")}function nu(e){return new Map(e.map((t,n)=>[t.toLowerCase(),n]))}function M7(e,t,n){var r=Dt.exec(t.slice(n,n+1));return r?(e.w=+r[0],n+r[0].length):-1}function k7(e,t,n){var r=Dt.exec(t.slice(n,n+1));return r?(e.u=+r[0],n+r[0].length):-1}function _7(e,t,n){var r=Dt.exec(t.slice(n,n+2));return r?(e.U=+r[0],n+r[0].length):-1}function D7(e,t,n){var r=Dt.exec(t.slice(n,n+2));return r?(e.V=+r[0],n+r[0].length):-1}function z7(e,t,n){var r=Dt.exec(t.slice(n,n+2));return r?(e.W=+r[0],n+r[0].length):-1}function H2(e,t,n){var r=Dt.exec(t.slice(n,n+4));return r?(e.y=+r[0],n+r[0].length):-1}function Y2(e,t,n){var r=Dt.exec(t.slice(n,n+2));return r?(e.y=+r[0]+(+r[0]>68?1900:2e3),n+r[0].length):-1}function P7(e,t,n){var r=/^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n,n+6));return r?(e.Z=r[1]?0:-(r[2]+(r[3]||"00")),n+r[0].length):-1}function R7(e,t,n){var r=Dt.exec(t.slice(n,n+1));return r?(e.q=r[0]*3-3,n+r[0].length):-1}function N7(e,t,n){var r=Dt.exec(t.slice(n,n+2));return r?(e.m=r[0]-1,n+r[0].length):-1}function G2(e,t,n){var r=Dt.exec(t.slice(n,n+2));return r?(e.d=+r[0],n+r[0].length):-1}function L7(e,t,n){var r=Dt.exec(t.slice(n,n+3));return r?(e.m=0,e.d=+r[0],n+r[0].length):-1}function K2(e,t,n){var r=Dt.exec(t.slice(n,n+2));return r?(e.H=+r[0],n+r[0].length):-1}function $7(e,t,n){var r=Dt.exec(t.slice(n,n+2));return r?(e.M=+r[0],n+r[0].length):-1}function U7(e,t,n){var r=Dt.exec(t.slice(n,n+2));return r?(e.S=+r[0],n+r[0].length):-1}function B7(e,t,n){var r=Dt.exec(t.slice(n,n+3));return r?(e.L=+r[0],n+r[0].length):-1}function q7(e,t,n){var r=Dt.exec(t.slice(n,n+6));return r?(e.L=Math.floor(r[0]/1e3),n+r[0].length):-1}function I7(e,t,n){var r=T7.exec(t.slice(n,n+1));return r?n+r[0].length:-1}function H7(e,t,n){var r=Dt.exec(t.slice(n));return r?(e.Q=+r[0],n+r[0].length):-1}function Y7(e,t,n){var r=Dt.exec(t.slice(n));return r?(e.s=+r[0],n+r[0].length):-1}function X2(e,t){return Ue(e.getDate(),t,2)}function G7(e,t){return Ue(e.getHours(),t,2)}function K7(e,t){return Ue(e.getHours()%12||12,t,2)}function X7(e,t){return Ue(1+Mu.count(Zr(e),e),t,3)}function UT(e,t){return Ue(e.getMilliseconds(),t,3)}function V7(e,t){return UT(e,t)+"000"}function Z7(e,t){return Ue(e.getMonth()+1,t,2)}function Q7(e,t){return Ue(e.getMinutes(),t,2)}function F7(e,t){return Ue(e.getSeconds(),t,2)}function W7(e){var t=e.getDay();return t===0?7:t}function J7(e,t){return Ue(Bf.count(Zr(e)-1,e),t,2)}function BT(e){var t=e.getDay();return t>=4||t===0?_o(e):_o.ceil(e)}function eL(e,t){return e=BT(e),Ue(_o.count(Zr(e),e)+(Zr(e).getDay()===4),t,2)}function tL(e){return e.getDay()}function nL(e,t){return Ue(nf.count(Zr(e)-1,e),t,2)}function rL(e,t){return Ue(e.getFullYear()%100,t,2)}function aL(e,t){return e=BT(e),Ue(e.getFullYear()%100,t,2)}function iL(e,t){return Ue(e.getFullYear()%1e4,t,4)}function oL(e,t){var n=e.getDay();return e=n>=4||n===0?_o(e):_o.ceil(e),Ue(e.getFullYear()%1e4,t,4)}function lL(e){var t=e.getTimezoneOffset();return(t>0?"-":(t*=-1,"+"))+Ue(t/60|0,"0",2)+Ue(t%60,"0",2)}function V2(e,t){return Ue(e.getUTCDate(),t,2)}function uL(e,t){return Ue(e.getUTCHours(),t,2)}function sL(e,t){return Ue(e.getUTCHours()%12||12,t,2)}function cL(e,t){return Ue(1+Uf.count(Qr(e),e),t,3)}function qT(e,t){return Ue(e.getUTCMilliseconds(),t,3)}function fL(e,t){return qT(e,t)+"000"}function dL(e,t){return Ue(e.getUTCMonth()+1,t,2)}function hL(e,t){return Ue(e.getUTCMinutes(),t,2)}function pL(e,t){return Ue(e.getUTCSeconds(),t,2)}function mL(e){var t=e.getUTCDay();return t===0?7:t}function gL(e,t){return Ue(qf.count(Qr(e)-1,e),t,2)}function IT(e){var t=e.getUTCDay();return t>=4||t===0?Do(e):Do.ceil(e)}function vL(e,t){return e=IT(e),Ue(Do.count(Qr(e),e)+(Qr(e).getUTCDay()===4),t,2)}function yL(e){return e.getUTCDay()}function bL(e,t){return Ue(rf.count(Qr(e)-1,e),t,2)}function xL(e,t){return Ue(e.getUTCFullYear()%100,t,2)}function wL(e,t){return e=IT(e),Ue(e.getUTCFullYear()%100,t,2)}function SL(e,t){return Ue(e.getUTCFullYear()%1e4,t,4)}function AL(e,t){var n=e.getUTCDay();return e=n>=4||n===0?Do(e):Do.ceil(e),Ue(e.getUTCFullYear()%1e4,t,4)}function EL(){return"+0000"}function Z2(){return"%"}function Q2(e){return+e}function F2(e){return Math.floor(+e/1e3)}var yo,HT,YT;OL({dateTime:"%x, %X",date:"%-m/%-d/%Y",time:"%-I:%M:%S %p",periods:["AM","PM"],days:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],shortDays:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],months:["January","February","March","April","May","June","July","August","September","October","November","December"],shortMonths:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]});function OL(e){return yo=O7(e),HT=yo.format,yo.parse,YT=yo.utcFormat,yo.utcParse,yo}function TL(e){return new Date(e)}function jL(e){return e instanceof Date?+e:+new Date(+e)}function f0(e,t,n,r,o,u,s,f,d,h){var p=Fv(),g=p.invert,y=p.domain,b=h(".%L"),S=h(":%S"),A=h("%I:%M"),w=h("%I %p"),j=h("%a %d"),M=h("%b %d"),k=h("%B"),P=h("%Y");function D(L){return(d(L)<L?b:f(L)<L?S:s(L)<L?A:u(L)<L?w:r(L)<L?o(L)<L?j:M:n(L)<L?k:P)(L)}return p.invert=function(L){return new Date(g(L))},p.domain=function(L){return arguments.length?y(Array.from(L,jL)):y().map(TL)},p.ticks=function(L){var Y=y();return e(Y[0],Y[Y.length-1],L??10)},p.tickFormat=function(L,Y){return Y==null?D:h(Y)},p.nice=function(L){var Y=y();return(!L||typeof L.range!="function")&&(L=t(Y[0],Y[Y.length-1],L??10)),L?y(kT(Y,L)):p},p.copy=function(){return Cu(p,f0(e,t,n,r,o,u,s,f,d,h))},p}function CL(){return Kn.apply(f0(A7,E7,Zr,s0,Bf,Mu,l0,i0,ci,HT).domain([new Date(2e3,0,1),new Date(2e3,0,2)]),arguments)}function ML(){return Kn.apply(f0(w7,S7,Qr,c0,qf,Uf,u0,o0,ci,YT).domain([Date.UTC(2e3,0,1),Date.UTC(2e3,0,2)]),arguments)}function If(){var e=0,t=1,n,r,o,u,s=Jt,f=!1,d;function h(g){return g==null||isNaN(g=+g)?d:s(o===0?.5:(g=(u(g)-n)*o,f?Math.max(0,Math.min(1,g)):g))}h.domain=function(g){return arguments.length?([e,t]=g,n=u(e=+e),r=u(t=+t),o=n===r?0:1/(r-n),h):[e,t]},h.clamp=function(g){return arguments.length?(f=!!g,h):f},h.interpolator=function(g){return arguments.length?(s=g,h):s};function p(g){return function(y){var b,S;return arguments.length?([b,S]=y,s=g(b,S),h):[s(0),s(1)]}}return h.range=p(Uo),h.rangeRound=p(Qv),h.unknown=function(g){return arguments.length?(d=g,h):d},function(g){return u=g,n=g(e),r=g(t),o=n===r?0:1/(r-n),h}}function Ba(e,t){return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown())}function GT(){var e=Ua(If()(Jt));return e.copy=function(){return Ba(e,GT())},Jr.apply(e,arguments)}function KT(){var e=e0(If()).domain([1,10]);return e.copy=function(){return Ba(e,KT()).base(e.base())},Jr.apply(e,arguments)}function XT(){var e=t0(If());return e.copy=function(){return Ba(e,XT()).constant(e.constant())},Jr.apply(e,arguments)}function d0(){var e=n0(If());return e.copy=function(){return Ba(e,d0()).exponent(e.exponent())},Jr.apply(e,arguments)}function kL(){return d0.apply(null,arguments).exponent(.5)}function VT(){var e=[],t=Jt;function n(r){if(r!=null&&!isNaN(r=+r))return t((Tu(e,r,1)-1)/(e.length-1))}return n.domain=function(r){if(!arguments.length)return e.slice();e=[];for(let o of r)o!=null&&!isNaN(o=+o)&&e.push(o);return e.sort(Pa),n},n.interpolator=function(r){return arguments.length?(t=r,n):t},n.range=function(){return e.map((r,o)=>t(o/(e.length-1)))},n.quantiles=function(r){return Array.from({length:r+1},(o,u)=>m5(e,u/r))},n.copy=function(){return VT(t).domain(e)},Jr.apply(n,arguments)}function Hf(){var e=0,t=.5,n=1,r=1,o,u,s,f,d,h=Jt,p,g=!1,y;function b(A){return isNaN(A=+A)?y:(A=.5+((A=+p(A))-u)*(r*A<r*u?f:d),h(g?Math.max(0,Math.min(1,A)):A))}b.domain=function(A){return arguments.length?([e,t,n]=A,o=p(e=+e),u=p(t=+t),s=p(n=+n),f=o===u?0:.5/(u-o),d=u===s?0:.5/(s-u),r=u<o?-1:1,b):[e,t,n]},b.clamp=function(A){return arguments.length?(g=!!A,b):g},b.interpolator=function(A){return arguments.length?(h=A,b):h};function S(A){return function(w){var j,M,k;return arguments.length?([j,M,k]=w,h=I5(A,[j,M,k]),b):[h(0),h(.5),h(1)]}}return b.range=S(Uo),b.rangeRound=S(Qv),b.unknown=function(A){return arguments.length?(y=A,b):y},function(A){return p=A,o=A(e),u=A(t),s=A(n),f=o===u?0:.5/(u-o),d=u===s?0:.5/(s-u),r=u<o?-1:1,b}}function ZT(){var e=Ua(Hf()(Jt));return e.copy=function(){return Ba(e,ZT())},Jr.apply(e,arguments)}function QT(){var e=e0(Hf()).domain([.1,1,10]);return e.copy=function(){return Ba(e,QT()).base(e.base())},Jr.apply(e,arguments)}function FT(){var e=t0(Hf());return e.copy=function(){return Ba(e,FT()).constant(e.constant())},Jr.apply(e,arguments)}function h0(){var e=n0(Hf());return e.copy=function(){return Ba(e,h0()).exponent(e.exponent())},Jr.apply(e,arguments)}function _L(){return h0.apply(null,arguments).exponent(.5)}const ou=Object.freeze(Object.defineProperty({__proto__:null,scaleBand:Xv,scaleDiverging:ZT,scaleDivergingLog:QT,scaleDivergingPow:h0,scaleDivergingSqrt:_L,scaleDivergingSymlog:FT,scaleIdentity:MT,scaleImplicit:qg,scaleLinear:CT,scaleLog:_T,scaleOrdinal:Kv,scalePoint:y5,scalePow:r0,scaleQuantile:PT,scaleQuantize:RT,scaleRadial:zT,scaleSequential:GT,scaleSequentialLog:KT,scaleSequentialPow:d0,scaleSequentialQuantile:VT,scaleSequentialSqrt:kL,scaleSequentialSymlog:XT,scaleSqrt:f7,scaleSymlog:DT,scaleThreshold:NT,scaleTime:CL,scaleUtc:ML,tickFormat:jT},Symbol.toStringTag,{value:"Module"}));var qa=e=>e.chartData,DL=G([qa],e=>{var t=e.chartData!=null?e.chartData.length-1:0;return{chartData:e.chartData,computedData:e.computedData,dataEndIndex:t,dataStartIndex:0}}),p0=(e,t,n,r)=>r?DL(e):qa(e);function bi(e){if(Array.isArray(e)&&e.length===2){var[t,n]=e;if(cn(t)&&cn(n))return!0}return!1}function W2(e,t,n){return n?e:[Math.min(e[0],t[0]),Math.max(e[1],t[1])]}function WT(e,t){if(t&&typeof e!="function"&&Array.isArray(e)&&e.length===2){var[n,r]=e,o,u;if(cn(n))o=n;else if(typeof n=="function")return;if(cn(r))u=r;else if(typeof r=="function")return;var s=[o,u];if(bi(s))return s}}function zL(e,t,n){if(!(!n&&t==null)){if(typeof e=="function"&&t!=null)try{var r=e(t,n);if(bi(r))return W2(r,t,n)}catch{}if(Array.isArray(e)&&e.length===2){var[o,u]=e,s,f;if(o==="auto")t!=null&&(s=Math.min(...t));else if(we(o))s=o;else if(typeof o=="function")try{t!=null&&(s=o(t?.[0]))}catch{}else if(typeof o=="string"&&LS.test(o)){var d=LS.exec(o);if(d==null||t==null)s=void 0;else{var h=+d[1];s=t[0]-h}}else s=t?.[0];if(u==="auto")t!=null&&(f=Math.max(...t));else if(we(u))f=u;else if(typeof u=="function")try{t!=null&&(f=u(t?.[1]))}catch{}else if(typeof u=="string"&&$S.test(u)){var p=$S.exec(u);if(p==null||t==null)f=void 0;else{var g=+p[1];f=t[1]+g}}else f=t?.[1];var y=[s,f];if(bi(y))return t==null?y:W2(y,t,n)}}}var Bo=1e9,PL={precision:20,rounding:4,toExpNeg:-7,toExpPos:21,LN10:"2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"},g0,it=!0,Yn="[DecimalError] ",gi=Yn+"Invalid argument: ",m0=Yn+"Exponent out of range: ",qo=Math.floor,ui=Math.pow,RL=/^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,An,kt=1e7,tt=7,JT=9007199254740991,af=qo(JT/tt),se={};se.absoluteValue=se.abs=function(){var e=new this.constructor(this);return e.s&&(e.s=1),e};se.comparedTo=se.cmp=function(e){var t,n,r,o,u=this;if(e=new u.constructor(e),u.s!==e.s)return u.s||-e.s;if(u.e!==e.e)return u.e>e.e^u.s<0?1:-1;for(r=u.d.length,o=e.d.length,t=0,n=r<o?r:o;t<n;++t)if(u.d[t]!==e.d[t])return u.d[t]>e.d[t]^u.s<0?1:-1;return r===o?0:r>o^u.s<0?1:-1};se.decimalPlaces=se.dp=function(){var e=this,t=e.d.length-1,n=(t-e.e)*tt;if(t=e.d[t],t)for(;t%10==0;t/=10)n--;return n<0?0:n};se.dividedBy=se.div=function(e){return Hr(this,new this.constructor(e))};se.dividedToIntegerBy=se.idiv=function(e){var t=this,n=t.constructor;return We(Hr(t,new n(e),0,1),n.precision)};se.equals=se.eq=function(e){return!this.cmp(e)};se.exponent=function(){return yt(this)};se.greaterThan=se.gt=function(e){return this.cmp(e)>0};se.greaterThanOrEqualTo=se.gte=function(e){return this.cmp(e)>=0};se.isInteger=se.isint=function(){return this.e>this.d.length-2};se.isNegative=se.isneg=function(){return this.s<0};se.isPositive=se.ispos=function(){return this.s>0};se.isZero=function(){return this.s===0};se.lessThan=se.lt=function(e){return this.cmp(e)<0};se.lessThanOrEqualTo=se.lte=function(e){return this.cmp(e)<1};se.logarithm=se.log=function(e){var t,n=this,r=n.constructor,o=r.precision,u=o+5;if(e===void 0)e=new r(10);else if(e=new r(e),e.s<1||e.eq(An))throw Error(Yn+"NaN");if(n.s<1)throw Error(Yn+(n.s?"NaN":"-Infinity"));return n.eq(An)?new r(0):(it=!1,t=Hr(yu(n,u),yu(e,u),u),it=!0,We(t,o))};se.minus=se.sub=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?nj(t,e):ej(t,(e.s=-e.s,e))};se.modulo=se.mod=function(e){var t,n=this,r=n.constructor,o=r.precision;if(e=new r(e),!e.s)throw Error(Yn+"NaN");return n.s?(it=!1,t=Hr(n,e,0,1).times(e),it=!0,n.minus(t)):We(new r(n),o)};se.naturalExponential=se.exp=function(){return tj(this)};se.naturalLogarithm=se.ln=function(){return yu(this)};se.negated=se.neg=function(){var e=new this.constructor(this);return e.s=-e.s||0,e};se.plus=se.add=function(e){var t=this;return e=new t.constructor(e),t.s==e.s?ej(t,e):nj(t,(e.s=-e.s,e))};se.precision=se.sd=function(e){var t,n,r,o=this;if(e!==void 0&&e!==!!e&&e!==1&&e!==0)throw Error(gi+e);if(t=yt(o)+1,r=o.d.length-1,n=r*tt+1,r=o.d[r],r){for(;r%10==0;r/=10)n--;for(r=o.d[0];r>=10;r/=10)n++}return e&&t>n?t:n};se.squareRoot=se.sqrt=function(){var e,t,n,r,o,u,s,f=this,d=f.constructor;if(f.s<1){if(!f.s)return new d(0);throw Error(Yn+"NaN")}for(e=yt(f),it=!1,o=Math.sqrt(+f),o==0||o==1/0?(t=hr(f.d),(t.length+e)%2==0&&(t+="0"),o=Math.sqrt(t),e=qo((e+1)/2)-(e<0||e%2),o==1/0?t="5e"+e:(t=o.toExponential(),t=t.slice(0,t.indexOf("e")+1)+e),r=new d(t)):r=new d(o.toString()),n=d.precision,o=s=n+3;;)if(u=r,r=u.plus(Hr(f,u,s+2)).times(.5),hr(u.d).slice(0,s)===(t=hr(r.d)).slice(0,s)){if(t=t.slice(s-3,s+1),o==s&&t=="4999"){if(We(u,n+1,0),u.times(u).eq(f)){r=u;break}}else if(t!="9999")break;s+=4}return it=!0,We(r,n)};se.times=se.mul=function(e){var t,n,r,o,u,s,f,d,h,p=this,g=p.constructor,y=p.d,b=(e=new g(e)).d;if(!p.s||!e.s)return new g(0);for(e.s*=p.s,n=p.e+e.e,d=y.length,h=b.length,d<h&&(u=y,y=b,b=u,s=d,d=h,h=s),u=[],s=d+h,r=s;r--;)u.push(0);for(r=h;--r>=0;){for(t=0,o=d+r;o>r;)f=u[o]+b[r]*y[o-r-1]+t,u[o--]=f%kt|0,t=f/kt|0;u[o]=(u[o]+t)%kt|0}for(;!u[--s];)u.pop();return t?++n:u.shift(),e.d=u,e.e=n,it?We(e,g.precision):e};se.toDecimalPlaces=se.todp=function(e,t){var n=this,r=n.constructor;return n=new r(n),e===void 0?n:(vr(e,0,Bo),t===void 0?t=r.rounding:vr(t,0,8),We(n,e+yt(n)+1,t))};se.toExponential=function(e,t){var n,r=this,o=r.constructor;return e===void 0?n=xi(r,!0):(vr(e,0,Bo),t===void 0?t=o.rounding:vr(t,0,8),r=We(new o(r),e+1,t),n=xi(r,!0,e+1)),n};se.toFixed=function(e,t){var n,r,o=this,u=o.constructor;return e===void 0?xi(o):(vr(e,0,Bo),t===void 0?t=u.rounding:vr(t,0,8),r=We(new u(o),e+yt(o)+1,t),n=xi(r.abs(),!1,e+yt(r)+1),o.isneg()&&!o.isZero()?"-"+n:n)};se.toInteger=se.toint=function(){var e=this,t=e.constructor;return We(new t(e),yt(e)+1,t.rounding)};se.toNumber=function(){return+this};se.toPower=se.pow=function(e){var t,n,r,o,u,s,f=this,d=f.constructor,h=12,p=+(e=new d(e));if(!e.s)return new d(An);if(f=new d(f),!f.s){if(e.s<1)throw Error(Yn+"Infinity");return f}if(f.eq(An))return f;if(r=d.precision,e.eq(An))return We(f,r);if(t=e.e,n=e.d.length-1,s=t>=n,u=f.s,s){if((n=p<0?-p:p)<=JT){for(o=new d(An),t=Math.ceil(r/tt+4),it=!1;n%2&&(o=o.times(f),eA(o.d,t)),n=qo(n/2),n!==0;)f=f.times(f),eA(f.d,t);return it=!0,e.s<0?new d(An).div(o):We(o,r)}}else if(u<0)throw Error(Yn+"NaN");return u=u<0&&e.d[Math.max(t,n)]&1?-1:1,f.s=1,it=!1,o=e.times(yu(f,r+h)),it=!0,o=tj(o),o.s=u,o};se.toPrecision=function(e,t){var n,r,o=this,u=o.constructor;return e===void 0?(n=yt(o),r=xi(o,n<=u.toExpNeg||n>=u.toExpPos)):(vr(e,1,Bo),t===void 0?t=u.rounding:vr(t,0,8),o=We(new u(o),e,t),n=yt(o),r=xi(o,e<=n||n<=u.toExpNeg,e)),r};se.toSignificantDigits=se.tosd=function(e,t){var n=this,r=n.constructor;return e===void 0?(e=r.precision,t=r.rounding):(vr(e,1,Bo),t===void 0?t=r.rounding:vr(t,0,8)),We(new r(n),e,t)};se.toString=se.valueOf=se.val=se.toJSON=se[Symbol.for("nodejs.util.inspect.custom")]=function(){var e=this,t=yt(e),n=e.constructor;return xi(e,t<=n.toExpNeg||t>=n.toExpPos)};function ej(e,t){var n,r,o,u,s,f,d,h,p=e.constructor,g=p.precision;if(!e.s||!t.s)return t.s||(t=new p(e)),it?We(t,g):t;if(d=e.d,h=t.d,s=e.e,o=t.e,d=d.slice(),u=s-o,u){for(u<0?(r=d,u=-u,f=h.length):(r=h,o=s,f=d.length),s=Math.ceil(g/tt),f=s>f?s+1:f+1,u>f&&(u=f,r.length=1),r.reverse();u--;)r.push(0);r.reverse()}for(f=d.length,u=h.length,f-u<0&&(u=f,r=h,h=d,d=r),n=0;u;)n=(d[--u]=d[u]+h[u]+n)/kt|0,d[u]%=kt;for(n&&(d.unshift(n),++o),f=d.length;d[--f]==0;)d.pop();return t.d=d,t.e=o,it?We(t,g):t}function vr(e,t,n){if(e!==~~e||e<t||e>n)throw Error(gi+e)}function hr(e){var t,n,r,o=e.length-1,u="",s=e[0];if(o>0){for(u+=s,t=1;t<o;t++)r=e[t]+"",n=tt-r.length,n&&(u+=ka(n)),u+=r;s=e[t],r=s+"",n=tt-r.length,n&&(u+=ka(n))}else if(s===0)return"0";for(;s%10===0;)s/=10;return u+s}var Hr=(function(){function e(r,o){var u,s=0,f=r.length;for(r=r.slice();f--;)u=r[f]*o+s,r[f]=u%kt|0,s=u/kt|0;return s&&r.unshift(s),r}function t(r,o,u,s){var f,d;if(u!=s)d=u>s?1:-1;else for(f=d=0;f<u;f++)if(r[f]!=o[f]){d=r[f]>o[f]?1:-1;break}return d}function n(r,o,u){for(var s=0;u--;)r[u]-=s,s=r[u]<o[u]?1:0,r[u]=s*kt+r[u]-o[u];for(;!r[0]&&r.length>1;)r.shift()}return function(r,o,u,s){var f,d,h,p,g,y,b,S,A,w,j,M,k,P,D,L,Y,Q,W=r.constructor,le=r.s==o.s?1:-1,te=r.d,ae=o.d;if(!r.s)return new W(r);if(!o.s)throw Error(Yn+"Division by zero");for(d=r.e-o.e,Y=ae.length,D=te.length,b=new W(le),S=b.d=[],h=0;ae[h]==(te[h]||0);)++h;if(ae[h]>(te[h]||0)&&--d,u==null?M=u=W.precision:s?M=u+(yt(r)-yt(o))+1:M=u,M<0)return new W(0);if(M=M/tt+2|0,h=0,Y==1)for(p=0,ae=ae[0],M++;(h<D||p)&&M--;h++)k=p*kt+(te[h]||0),S[h]=k/ae|0,p=k%ae|0;else{for(p=kt/(ae[0]+1)|0,p>1&&(ae=e(ae,p),te=e(te,p),Y=ae.length,D=te.length),P=Y,A=te.slice(0,Y),w=A.length;w<Y;)A[w++]=0;Q=ae.slice(),Q.unshift(0),L=ae[0],ae[1]>=kt/2&&++L;do p=0,f=t(ae,A,Y,w),f<0?(j=A[0],Y!=w&&(j=j*kt+(A[1]||0)),p=j/L|0,p>1?(p>=kt&&(p=kt-1),g=e(ae,p),y=g.length,w=A.length,f=t(g,A,y,w),f==1&&(p--,n(g,Y<y?Q:ae,y))):(p==0&&(f=p=1),g=ae.slice()),y=g.length,y<w&&g.unshift(0),n(A,g,w),f==-1&&(w=A.length,f=t(ae,A,Y,w),f<1&&(p++,n(A,Y<w?Q:ae,w))),w=A.length):f===0&&(p++,A=[0]),S[h++]=p,f&&A[0]?A[w++]=te[P]||0:(A=[te[P]],w=1);while((P++<D||A[0]!==void 0)&&M--)}return S[0]||S.shift(),b.e=d,We(b,s?u+yt(b)+1:u)}})();function tj(e,t){var n,r,o,u,s,f,d=0,h=0,p=e.constructor,g=p.precision;if(yt(e)>16)throw Error(m0+yt(e));if(!e.s)return new p(An);for(it=!1,f=g,s=new p(.03125);e.abs().gte(.1);)e=e.times(s),h+=5;for(r=Math.log(ui(2,h))/Math.LN10*2+5|0,f+=r,n=o=u=new p(An),p.precision=f;;){if(o=We(o.times(e),f),n=n.times(++d),s=u.plus(Hr(o,n,f)),hr(s.d).slice(0,f)===hr(u.d).slice(0,f)){for(;h--;)u=We(u.times(u),f);return p.precision=g,t==null?(it=!0,We(u,g)):u}u=s}}function yt(e){for(var t=e.e*tt,n=e.d[0];n>=10;n/=10)t++;return t}function Xm(e,t,n){if(t>e.LN10.sd())throw it=!0,n&&(e.precision=n),Error(Yn+"LN10 precision limit exceeded");return We(new e(e.LN10),t)}function ka(e){for(var t="";e--;)t+="0";return t}function yu(e,t){var n,r,o,u,s,f,d,h,p,g=1,y=10,b=e,S=b.d,A=b.constructor,w=A.precision;if(b.s<1)throw Error(Yn+(b.s?"NaN":"-Infinity"));if(b.eq(An))return new A(0);if(t==null?(it=!1,h=w):h=t,b.eq(10))return t==null&&(it=!0),Xm(A,h);if(h+=y,A.precision=h,n=hr(S),r=n.charAt(0),u=yt(b),Math.abs(u)<15e14){for(;r<7&&r!=1||r==1&&n.charAt(1)>3;)b=b.times(e),n=hr(b.d),r=n.charAt(0),g++;u=yt(b),r>1?(b=new A("0."+n),u++):b=new A(r+"."+n.slice(1))}else return d=Xm(A,h+2,w).times(u+""),b=yu(new A(r+"."+n.slice(1)),h-y).plus(d),A.precision=w,t==null?(it=!0,We(b,w)):b;for(f=s=b=Hr(b.minus(An),b.plus(An),h),p=We(b.times(b),h),o=3;;){if(s=We(s.times(p),h),d=f.plus(Hr(s,new A(o),h)),hr(d.d).slice(0,h)===hr(f.d).slice(0,h))return f=f.times(2),u!==0&&(f=f.plus(Xm(A,h+2,w).times(u+""))),f=Hr(f,new A(g),h),A.precision=w,t==null?(it=!0,We(f,w)):f;f=d,o+=2}}function J2(e,t){var n,r,o;for((n=t.indexOf("."))>-1&&(t=t.replace(".","")),(r=t.search(/e/i))>0?(n<0&&(n=r),n+=+t.slice(r+1),t=t.substring(0,r)):n<0&&(n=t.length),r=0;t.charCodeAt(r)===48;)++r;for(o=t.length;t.charCodeAt(o-1)===48;)--o;if(t=t.slice(r,o),t){if(o-=r,n=n-r-1,e.e=qo(n/tt),e.d=[],r=(n+1)%tt,n<0&&(r+=tt),r<o){for(r&&e.d.push(+t.slice(0,r)),o-=tt;r<o;)e.d.push(+t.slice(r,r+=tt));t=t.slice(r),r=tt-t.length}else r-=o;for(;r--;)t+="0";if(e.d.push(+t),it&&(e.e>af||e.e<-af))throw Error(m0+n)}else e.s=0,e.e=0,e.d=[0];return e}function We(e,t,n){var r,o,u,s,f,d,h,p,g=e.d;for(s=1,u=g[0];u>=10;u/=10)s++;if(r=t-s,r<0)r+=tt,o=t,h=g[p=0];else{if(p=Math.ceil((r+1)/tt),u=g.length,p>=u)return e;for(h=u=g[p],s=1;u>=10;u/=10)s++;r%=tt,o=r-tt+s}if(n!==void 0&&(u=ui(10,s-o-1),f=h/u%10|0,d=t<0||g[p+1]!==void 0||h%u,d=n<4?(f||d)&&(n==0||n==(e.s<0?3:2)):f>5||f==5&&(n==4||d||n==6&&(r>0?o>0?h/ui(10,s-o):0:g[p-1])%10&1||n==(e.s<0?8:7))),t<1||!g[0])return d?(u=yt(e),g.length=1,t=t-u-1,g[0]=ui(10,(tt-t%tt)%tt),e.e=qo(-t/tt)||0):(g.length=1,g[0]=e.e=e.s=0),e;if(r==0?(g.length=p,u=1,p--):(g.length=p+1,u=ui(10,tt-r),g[p]=o>0?(h/ui(10,s-o)%ui(10,o)|0)*u:0),d)for(;;)if(p==0){(g[0]+=u)==kt&&(g[0]=1,++e.e);break}else{if(g[p]+=u,g[p]!=kt)break;g[p--]=0,u=1}for(r=g.length;g[--r]===0;)g.pop();if(it&&(e.e>af||e.e<-af))throw Error(m0+yt(e));return e}function nj(e,t){var n,r,o,u,s,f,d,h,p,g,y=e.constructor,b=y.precision;if(!e.s||!t.s)return t.s?t.s=-t.s:t=new y(e),it?We(t,b):t;if(d=e.d,g=t.d,r=t.e,h=e.e,d=d.slice(),s=h-r,s){for(p=s<0,p?(n=d,s=-s,f=g.length):(n=g,r=h,f=d.length),o=Math.max(Math.ceil(b/tt),f)+2,s>o&&(s=o,n.length=1),n.reverse(),o=s;o--;)n.push(0);n.reverse()}else{for(o=d.length,f=g.length,p=o<f,p&&(f=o),o=0;o<f;o++)if(d[o]!=g[o]){p=d[o]<g[o];break}s=0}for(p&&(n=d,d=g,g=n,t.s=-t.s),f=d.length,o=g.length-f;o>0;--o)d[f++]=0;for(o=g.length;o>s;){if(d[--o]<g[o]){for(u=o;u&&d[--u]===0;)d[u]=kt-1;--d[u],d[o]+=kt}d[o]-=g[o]}for(;d[--f]===0;)d.pop();for(;d[0]===0;d.shift())--r;return d[0]?(t.d=d,t.e=r,it?We(t,b):t):new y(0)}function xi(e,t,n){var r,o=yt(e),u=hr(e.d),s=u.length;return t?(n&&(r=n-s)>0?u=u.charAt(0)+"."+u.slice(1)+ka(r):s>1&&(u=u.charAt(0)+"."+u.slice(1)),u=u+(o<0?"e":"e+")+o):o<0?(u="0."+ka(-o-1)+u,n&&(r=n-s)>0&&(u+=ka(r))):o>=s?(u+=ka(o+1-s),n&&(r=n-o-1)>0&&(u=u+"."+ka(r))):((r=o+1)<s&&(u=u.slice(0,r)+"."+u.slice(r)),n&&(r=n-s)>0&&(o+1===s&&(u+="."),u+=ka(r))),e.s<0?"-"+u:u}function eA(e,t){if(e.length>t)return e.length=t,!0}function rj(e){var t,n,r;function o(u){var s=this;if(!(s instanceof o))return new o(u);if(s.constructor=o,u instanceof o){s.s=u.s,s.e=u.e,s.d=(u=u.d)?u.slice():u;return}if(typeof u=="number"){if(u*0!==0)throw Error(gi+u);if(u>0)s.s=1;else if(u<0)u=-u,s.s=-1;else{s.s=0,s.e=0,s.d=[0];return}if(u===~~u&&u<1e7){s.e=0,s.d=[u];return}return J2(s,u.toString())}else if(typeof u!="string")throw Error(gi+u);if(u.charCodeAt(0)===45?(u=u.slice(1),s.s=-1):s.s=1,RL.test(u))J2(s,u);else throw Error(gi+u)}if(o.prototype=se,o.ROUND_UP=0,o.ROUND_DOWN=1,o.ROUND_CEIL=2,o.ROUND_FLOOR=3,o.ROUND_HALF_UP=4,o.ROUND_HALF_DOWN=5,o.ROUND_HALF_EVEN=6,o.ROUND_HALF_CEIL=7,o.ROUND_HALF_FLOOR=8,o.clone=rj,o.config=o.set=NL,e===void 0&&(e={}),e)for(r=["precision","rounding","toExpNeg","toExpPos","LN10"],t=0;t<r.length;)e.hasOwnProperty(n=r[t++])||(e[n]=this[n]);return o.config(e),o}function NL(e){if(!e||typeof e!="object")throw Error(Yn+"Object expected");var t,n,r,o=["precision",1,Bo,"rounding",0,8,"toExpNeg",-1/0,0,"toExpPos",0,1/0];for(t=0;t<o.length;t+=3)if((r=e[n=o[t]])!==void 0)if(qo(r)===r&&r>=o[t+1]&&r<=o[t+2])this[n]=r;else throw Error(gi+n+": "+r);if((r=e[n="LN10"])!==void 0)if(r==Math.LN10)this[n]=new this(r);else throw Error(gi+n+": "+r);return this}var g0=rj(PL);An=new g0(1);const Xe=g0;var LL=e=>e,aj={},ij=e=>e===aj,tA=e=>function t(){return arguments.length===0||arguments.length===1&&ij(arguments.length<=0?void 0:arguments[0])?t:e(...arguments)},oj=(e,t)=>e===1?t:tA(function(){for(var n=arguments.length,r=new Array(n),o=0;o<n;o++)r[o]=arguments[o];var u=r.filter(s=>s!==aj).length;return u>=e?t(...r):oj(e-u,tA(function(){for(var s=arguments.length,f=new Array(s),d=0;d<s;d++)f[d]=arguments[d];var h=r.map(p=>ij(p)?f.shift():p);return t(...h,...f)}))}),Yf=e=>oj(e.length,e),Gg=(e,t)=>{for(var n=[],r=e;r<t;++r)n[r-e]=r;return n},$L=Yf((e,t)=>Array.isArray(t)?t.map(e):Object.keys(t).map(n=>t[n]).map(e)),UL=function(){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r];if(!n.length)return LL;var o=n.reverse(),u=o[0],s=o.slice(1);return function(){return s.reduce((f,d)=>d(f),u(...arguments))}},Kg=e=>Array.isArray(e)?e.reverse():e.split("").reverse().join(""),lj=e=>{var t=null,n=null;return function(){for(var r=arguments.length,o=new Array(r),u=0;u<r;u++)o[u]=arguments[u];return t&&o.every((s,f)=>{var d;return s===((d=t)===null||d===void 0?void 0:d[f])})||(t=o,n=e(...o)),n}};function uj(e){var t;return e===0?t=1:t=Math.floor(new Xe(e).abs().log(10).toNumber())+1,t}function sj(e,t,n){for(var r=new Xe(e),o=0,u=[];r.lt(t)&&o<1e5;)u.push(r.toNumber()),r=r.add(n),o++;return u}Yf((e,t,n)=>{var r=+e,o=+t;return r+n*(o-r)});Yf((e,t,n)=>{var r=t-+e;return r=r||1/0,(n-e)/r});Yf((e,t,n)=>{var r=t-+e;return r=r||1/0,Math.max(0,Math.min(1,(n-e)/r))});var cj=e=>{var[t,n]=e,[r,o]=[t,n];return t>n&&([r,o]=[n,t]),[r,o]},fj=(e,t,n)=>{if(e.lte(0))return new Xe(0);var r=uj(e.toNumber()),o=new Xe(10).pow(r),u=e.div(o),s=r!==1?.05:.1,f=new Xe(Math.ceil(u.div(s).toNumber())).add(n).mul(s),d=f.mul(o);return t?new Xe(d.toNumber()):new Xe(Math.ceil(d.toNumber()))},BL=(e,t,n)=>{var r=new Xe(1),o=new Xe(e);if(!o.isint()&&n){var u=Math.abs(e);u<1?(r=new Xe(10).pow(uj(e)-1),o=new Xe(Math.floor(o.div(r).toNumber())).mul(r)):u>1&&(o=new Xe(Math.floor(e)))}else e===0?o=new Xe(Math.floor((t-1)/2)):n||(o=new Xe(Math.floor(e)));var s=Math.floor((t-1)/2),f=UL($L(d=>o.add(new Xe(d-s).mul(r)).toNumber()),Gg);return f(0,t)},dj=function(t,n,r,o){var u=arguments.length>4&&arguments[4]!==void 0?arguments[4]:0;if(!Number.isFinite((n-t)/(r-1)))return{step:new Xe(0),tickMin:new Xe(0),tickMax:new Xe(0)};var s=fj(new Xe(n).sub(t).div(r-1),o,u),f;t<=0&&n>=0?f=new Xe(0):(f=new Xe(t).add(n).div(2),f=f.sub(new Xe(f).mod(s)));var d=Math.ceil(f.sub(t).div(s).toNumber()),h=Math.ceil(new Xe(n).sub(f).div(s).toNumber()),p=d+h+1;return p>r?dj(t,n,r,o,u+1):(p<r&&(h=n>0?h+(r-p):h,d=n>0?d:d+(r-p)),{step:s,tickMin:f.sub(new Xe(d).mul(s)),tickMax:f.add(new Xe(h).mul(s))})};function qL(e){var[t,n]=e,r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:6,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,u=Math.max(r,2),[s,f]=cj([t,n]);if(s===-1/0||f===1/0){var d=f===1/0?[s,...Gg(0,r-1).map(()=>1/0)]:[...Gg(0,r-1).map(()=>-1/0),f];return t>n?Kg(d):d}if(s===f)return BL(s,r,o);var{step:h,tickMin:p,tickMax:g}=dj(s,f,u,o,0),y=sj(p,g.add(new Xe(.1).mul(h)),h);return t>n?Kg(y):y}function IL(e,t){var[n,r]=e,o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!0,[u,s]=cj([n,r]);if(u===-1/0||s===1/0)return[n,r];if(u===s)return[u];var f=Math.max(t,2),d=fj(new Xe(s).sub(u).div(f-1),o,0),h=[...sj(new Xe(u),new Xe(s),d),s];return o===!1&&(h=h.map(p=>Math.round(p))),n>r?Kg(h):h}var HL=lj(qL),YL=lj(IL),GL=e=>e.rootProps.barCategoryGap,Gf=e=>e.rootProps.stackOffset,v0=e=>e.options.chartName,y0=e=>e.rootProps.syncId,hj=e=>e.rootProps.syncMethod,b0=e=>e.options.eventEmitter,Nr={allowDuplicatedCategory:!0,angleAxisId:0,reversed:!1,scale:"auto",tick:!0,type:"category"},wn={allowDataOverflow:!1,allowDuplicatedCategory:!0,radiusAxisId:0,scale:"auto",tick:!0,tickCount:5,type:"number"},Kf=(e,t)=>{if(!(!e||!t))return e!=null&&e.reversed?[t[1],t[0]]:t},KL={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:!1,dataKey:void 0,domain:void 0,id:Nr.angleAxisId,includeHidden:!1,name:void 0,reversed:Nr.reversed,scale:Nr.scale,tick:Nr.tick,tickCount:void 0,ticks:void 0,type:Nr.type,unit:void 0},XL={allowDataOverflow:wn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:wn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:wn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:wn.scale,tick:wn.tick,tickCount:wn.tickCount,ticks:void 0,type:wn.type,unit:void 0},VL={allowDataOverflow:!1,allowDecimals:!1,allowDuplicatedCategory:Nr.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:Nr.angleAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:Nr.scale,tick:Nr.tick,tickCount:void 0,ticks:void 0,type:"number",unit:void 0},ZL={allowDataOverflow:wn.allowDataOverflow,allowDecimals:!1,allowDuplicatedCategory:wn.allowDuplicatedCategory,dataKey:void 0,domain:void 0,id:wn.radiusAxisId,includeHidden:!1,name:void 0,reversed:!1,scale:wn.scale,tick:wn.tick,tickCount:wn.tickCount,ticks:void 0,type:"category",unit:void 0},x0=(e,t)=>e.polarAxis.angleAxis[t]!=null?e.polarAxis.angleAxis[t]:e.layout.layoutType==="radial"?VL:KL,w0=(e,t)=>e.polarAxis.radiusAxis[t]!=null?e.polarAxis.radiusAxis[t]:e.layout.layoutType==="radial"?ZL:XL,Xf=e=>e.polarOptions,S0=G([Fr,Wr,Ht],N8),pj=G([Xf,S0],(e,t)=>{if(e!=null)return Na(e.innerRadius,t,0)}),mj=G([Xf,S0],(e,t)=>{if(e!=null)return Na(e.outerRadius,t,t*.8)}),QL=e=>{if(e==null)return[0,0];var{startAngle:t,endAngle:n}=e;return[t,n]},gj=G([Xf],QL);G([x0,gj],Kf);var vj=G([S0,pj,mj],(e,t,n)=>{if(!(e==null||t==null||n==null))return[t,n]});G([w0,vj],Kf);var yj=G([rt,Xf,pj,mj,Fr,Wr],(e,t,n,r,o,u)=>{if(!(e!=="centric"&&e!=="radial"||t==null||n==null||r==null)){var{cx:s,cy:f,startAngle:d,endAngle:h}=t;return{cx:Na(s,o,o/2),cy:Na(f,u,u/2),innerRadius:n,outerRadius:r,startAngle:d,endAngle:h,clockWise:!1}}}),At=(e,t)=>t,Vf=(e,t,n)=>n;function bj(e){return e?.id}var Et=e=>{var t=rt(e);return t==="horizontal"?"xAxis":t==="vertical"?"yAxis":t==="centric"?"angleAxis":"radiusAxis"},Io=e=>e.tooltip.settings.axisId,Ot=e=>{var t=Et(e),n=Io(e);return ku(e,t,n)},xj=G([Ot],e=>e?.dataKey);function wj(e,t,n){var{chartData:r=[]}=t,{allowDuplicatedCategory:o,dataKey:u}=n,s=new Map;return e.forEach(f=>{var d,h=(d=f.data)!==null&&d!==void 0?d:r;if(!(h==null||h.length===0)){var p=bj(f);h.forEach((g,y)=>{var b=u==null||o?y:String(en(g,u,null)),S=en(g,f.dataKey,0),A;s.has(b)?A=s.get(b):A={},Object.assign(A,{[p]:S}),s.set(b,A)})}}),Array.from(s.values())}function A0(e){return e.stackId!=null&&e.dataKey!=null}var Zf=(e,t)=>e===t?!0:e==null||t==null?!1:e[0]===t[0]&&e[1]===t[1];function Qf(e,t){return Array.isArray(e)&&Array.isArray(t)&&e.length===0&&t.length===0?!0:e===t}function nA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function of(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?nA(Object(n),!0).forEach(function(r){FL(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):nA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function FL(e,t,n){return(t=WL(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function WL(e){var t=JL(e,"string");return typeof t=="symbol"?t:t+""}function JL(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Xg=[0,"auto"],bn={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:void 0,height:30,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"bottom",padding:{left:0,right:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"category",unit:void 0},Sj=(e,t)=>e.cartesianAxis.xAxis[t],ea=(e,t)=>{var n=Sj(e,t);return n??bn},xn={allowDataOverflow:!1,allowDecimals:!0,allowDuplicatedCategory:!0,angle:0,dataKey:void 0,domain:Xg,hide:!0,id:0,includeHidden:!1,interval:"preserveEnd",minTickGap:5,mirror:!1,name:void 0,orientation:"left",padding:{top:0,bottom:0},reversed:!1,scale:"auto",tick:!0,tickCount:5,tickFormatter:void 0,ticks:void 0,type:"number",unit:void 0,width:Ou},Aj=(e,t)=>e.cartesianAxis.yAxis[t],ta=(e,t)=>{var n=Aj(e,t);return n??xn},e9={domain:[0,"auto"],includeHidden:!1,reversed:!1,allowDataOverflow:!1,allowDuplicatedCategory:!1,dataKey:void 0,id:0,name:"",range:[64,64],scale:"auto",type:"number",unit:""},E0=(e,t)=>{var n=e.cartesianAxis.zAxis[t];return n??e9},tn=(e,t,n)=>{switch(t){case"xAxis":return ea(e,n);case"yAxis":return ta(e,n);case"zAxis":return E0(e,n);case"angleAxis":return x0(e,n);case"radiusAxis":return w0(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},t9=(e,t,n)=>{switch(t){case"xAxis":return ea(e,n);case"yAxis":return ta(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},ku=(e,t,n)=>{switch(t){case"xAxis":return ea(e,n);case"yAxis":return ta(e,n);case"angleAxis":return x0(e,n);case"radiusAxis":return w0(e,n);default:throw new Error("Unexpected axis type: ".concat(t))}},Ej=e=>e.graphicalItems.cartesianItems.some(t=>t.type==="bar")||e.graphicalItems.polarItems.some(t=>t.type==="radialBar");function Oj(e,t){return n=>{switch(e){case"xAxis":return"xAxisId"in n&&n.xAxisId===t;case"yAxis":return"yAxisId"in n&&n.yAxisId===t;case"zAxis":return"zAxisId"in n&&n.zAxisId===t;case"angleAxis":return"angleAxisId"in n&&n.angleAxisId===t;case"radiusAxis":return"radiusAxisId"in n&&n.radiusAxisId===t;default:return!1}}}var Tj=e=>e.graphicalItems.cartesianItems,n9=G([At,Vf],Oj),jj=(e,t,n)=>e.filter(n).filter(r=>t?.includeHidden===!0?!0:!r.hide),_u=G([Tj,tn,n9],jj,{memoizeOptions:{resultEqualityCheck:Qf}}),Cj=G([_u],e=>e.filter(t=>t.type==="area"||t.type==="bar").filter(A0)),Mj=e=>e.filter(t=>!("stackId"in t)||t.stackId===void 0),r9=G([_u],Mj),kj=e=>e.map(t=>t.data).filter(Boolean).flat(1),a9=G([_u],kj,{memoizeOptions:{resultEqualityCheck:Qf}}),_j=(e,t)=>{var{chartData:n=[],dataStartIndex:r,dataEndIndex:o}=t;return e.length>0?e:n.slice(r,o+1)},O0=G([a9,p0],_j),Dj=(e,t,n)=>t?.dataKey!=null?e.map(r=>({value:en(r,t.dataKey)})):n.length>0?n.map(r=>r.dataKey).flatMap(r=>e.map(o=>({value:en(o,r)}))):e.map(r=>({value:r})),Ff=G([O0,tn,_u],Dj);function zj(e,t){switch(e){case"xAxis":return t.direction==="x";case"yAxis":return t.direction==="y";default:return!1}}function Cc(e){if(gr(e)||e instanceof Date){var t=Number(e);if(cn(t))return t}}function rA(e){if(Array.isArray(e)){var t=[Cc(e[0]),Cc(e[1])];return bi(t)?t:void 0}var n=Cc(e);if(n!=null)return[n,n]}function Ho(e){return e.map(Cc).filter(yN)}function i9(e,t,n){return!n||typeof t!="number"||ar(t)?[]:n.length?Ho(n.flatMap(r=>{var o=en(e,r.dataKey),u,s;if(Array.isArray(o)?[u,s]=o:u=s=o,!(!cn(u)||!cn(s)))return[t-u,t+s]})):[]}var o9=G([Cj,p0,Ot],wj),Pj=(e,t,n)=>{var r={},o=t.reduce((u,s)=>(s.stackId==null||(u[s.stackId]==null&&(u[s.stackId]=[]),u[s.stackId].push(s)),u),r);return Object.fromEntries(Object.entries(o).map(u=>{var[s,f]=u,d=f.map(bj);return[s,{stackedData:F8(e,d,n),graphicalItems:f}]}))},l9=G([o9,Cj,Gf],Pj),Rj=(e,t,n,r)=>{var{dataStartIndex:o,dataEndIndex:u}=t;if(r==null&&n!=="zAxis"){var s=eR(e,o,u);if(!(s!=null&&s[0]===0&&s[1]===0))return s}},u9=G([tn],e=>e.allowDataOverflow),T0=e=>{var t;if(e==null||!("domain"in e))return Xg;if(e.domain!=null)return e.domain;if(e.ticks!=null){if(e.type==="number"){var n=Ho(e.ticks);return[Math.min(...n),Math.max(...n)]}if(e.type==="category")return e.ticks.map(String)}return(t=e?.domain)!==null&&t!==void 0?t:Xg},Nj=G([tn],T0),Lj=G([Nj,u9],WT),s9=G([l9,qa,At,Lj],Rj,{memoizeOptions:{resultEqualityCheck:Zf}}),j0=e=>e.errorBars,c9=(e,t,n)=>e.flatMap(r=>t[r.id]).filter(Boolean).filter(r=>zj(n,r)),lf=function(){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r];var o=n.filter(Boolean);if(o.length!==0){var u=o.flat(),s=Math.min(...u),f=Math.max(...u);return[s,f]}},$j=(e,t,n,r,o)=>{var u,s;if(n.length>0&&e.forEach(f=>{n.forEach(d=>{var h,p,g=(h=r[d.id])===null||h===void 0?void 0:h.filter(j=>zj(o,j)),y=en(f,(p=t.dataKey)!==null&&p!==void 0?p:d.dataKey),b=i9(f,y,g);if(b.length>=2){var S=Math.min(...b),A=Math.max(...b);(u==null||S<u)&&(u=S),(s==null||A>s)&&(s=A)}var w=rA(y);w!=null&&(u=u==null?w[0]:Math.min(u,w[0]),s=s==null?w[1]:Math.max(s,w[1]))})}),t?.dataKey!=null&&e.forEach(f=>{var d=rA(en(f,t.dataKey));d!=null&&(u=u==null?d[0]:Math.min(u,d[0]),s=s==null?d[1]:Math.max(s,d[1]))}),cn(u)&&cn(s))return[u,s]},f9=G([O0,tn,r9,j0,At],$j,{memoizeOptions:{resultEqualityCheck:Zf}});function d9(e){var{value:t}=e;if(gr(t)||t instanceof Date)return t}var h9=(e,t,n)=>{var r=e.map(d9).filter(o=>o!=null);return n&&(t.dataKey==null||t.allowDuplicatedCategory&&sO(r))?vT(0,e.length):t.allowDuplicatedCategory?r:Array.from(new Set(r))},Uj=e=>e.referenceElements.dots,Yo=(e,t,n)=>e.filter(r=>r.ifOverflow==="extendDomain").filter(r=>t==="xAxis"?r.xAxisId===n:r.yAxisId===n),p9=G([Uj,At,Vf],Yo),Bj=e=>e.referenceElements.areas,m9=G([Bj,At,Vf],Yo),qj=e=>e.referenceElements.lines,g9=G([qj,At,Vf],Yo),Ij=(e,t)=>{var n=Ho(e.map(r=>t==="xAxis"?r.x:r.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},v9=G(p9,At,Ij),Hj=(e,t)=>{var n=Ho(e.flatMap(r=>[t==="xAxis"?r.x1:r.y1,t==="xAxis"?r.x2:r.y2]));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},y9=G([m9,At],Hj),Yj=(e,t)=>{var n=Ho(e.map(r=>t==="xAxis"?r.x:r.y));if(n.length!==0)return[Math.min(...n),Math.max(...n)]},b9=G(g9,At,Yj),x9=G(v9,b9,y9,(e,t,n)=>lf(e,n,t)),Gj=(e,t,n,r,o,u,s,f)=>{if(n!=null)return n;var d=s==="vertical"&&f==="xAxis"||s==="horizontal"&&f==="yAxis",h=d?lf(r,u,o):lf(u,o);return zL(t,h,e.allowDataOverflow)},w9=G([tn,Nj,Lj,s9,f9,x9,rt,At],Gj,{memoizeOptions:{resultEqualityCheck:Zf}}),S9=[0,1],Kj=(e,t,n,r,o,u,s)=>{if(!((e==null||n==null||n.length===0)&&s===void 0)){var{dataKey:f,type:d}=e,h=$a(t,u);return h&&f==null?vT(0,n.length):d==="category"?h9(r,e,h):o==="expand"?S9:s}},C0=G([tn,rt,O0,Ff,Gf,At,w9],Kj),Xj=(e,t,n,r,o)=>{if(e!=null){var{scale:u,type:s}=e;if(u==="auto")return t==="radial"&&o==="radiusAxis"?"band":t==="radial"&&o==="angleAxis"?"linear":s==="category"&&r&&(r.indexOf("LineChart")>=0||r.indexOf("AreaChart")>=0||r.indexOf("ComposedChart")>=0&&!n)?"point":s==="category"?"band":"linear";if(typeof u=="string"){var f="scale".concat(Dv(u));return f in ou?f:"point"}}},Du=G([tn,rt,Ej,v0,At],Xj);function A9(e){if(e!=null){if(e in ou)return ou[e]();var t="scale".concat(Dv(e));if(t in ou)return ou[t]()}}function M0(e,t,n,r){if(!(n==null||r==null)){if(typeof e.scale=="function")return e.scale.copy().domain(n).range(r);var o=A9(t);if(o!=null){var u=o.domain(n).range(r);return X8(u),u}}}var Vj=(e,t,n)=>{var r=T0(t);if(!(n!=="auto"&&n!=="linear")){if(t!=null&&t.tickCount&&Array.isArray(r)&&(r[0]==="auto"||r[1]==="auto")&&bi(e))return HL(e,t.tickCount,t.allowDecimals);if(t!=null&&t.tickCount&&t.type==="number"&&bi(e))return YL(e,t.tickCount,t.allowDecimals)}},k0=G([C0,ku,Du],Vj),Zj=(e,t,n,r)=>{if(r!=="angleAxis"&&e?.type==="number"&&bi(t)&&Array.isArray(n)&&n.length>0){var o=t[0],u=n[0],s=t[1],f=n[n.length-1];return[Math.min(o,u),Math.max(s,f)]}return t},E9=G([tn,C0,k0,At],Zj),O9=G(Ff,tn,(e,t)=>{if(!(!t||t.type!=="number")){var n=1/0,r=Array.from(Ho(e.map(f=>f.value))).sort((f,d)=>f-d);if(r.length<2)return 1/0;var o=r[r.length-1]-r[0];if(o===0)return 1/0;for(var u=0;u<r.length-1;u++){var s=r[u+1]-r[u];n=Math.min(n,s)}return n/o}}),Qj=G(O9,rt,GL,Ht,(e,t,n,r)=>r,(e,t,n,r,o)=>{if(!cn(e))return 0;var u=t==="vertical"?r.height:r.width;if(o==="gap")return e*u/2;if(o==="no-gap"){var s=Na(n,e*u),f=e*u/2;return f-s-(f-s)/u*s}return 0}),T9=(e,t)=>{var n=ea(e,t);return n==null||typeof n.padding!="string"?0:Qj(e,"xAxis",t,n.padding)},j9=(e,t)=>{var n=ta(e,t);return n==null||typeof n.padding!="string"?0:Qj(e,"yAxis",t,n.padding)},C9=G(ea,T9,(e,t)=>{var n,r;if(e==null)return{left:0,right:0};var{padding:o}=e;return typeof o=="string"?{left:t,right:t}:{left:((n=o.left)!==null&&n!==void 0?n:0)+t,right:((r=o.right)!==null&&r!==void 0?r:0)+t}}),M9=G(ta,j9,(e,t)=>{var n,r;if(e==null)return{top:0,bottom:0};var{padding:o}=e;return typeof o=="string"?{top:t,bottom:t}:{top:((n=o.top)!==null&&n!==void 0?n:0)+t,bottom:((r=o.bottom)!==null&&r!==void 0?r:0)+t}}),k9=G([Ht,C9,Rf,Pf,(e,t,n)=>n],(e,t,n,r,o)=>{var{padding:u}=r;return o?[u.left,n.width-u.right]:[e.left+t.left,e.left+e.width-t.right]}),_9=G([Ht,rt,M9,Rf,Pf,(e,t,n)=>n],(e,t,n,r,o,u)=>{var{padding:s}=o;return u?[r.height-s.bottom,s.top]:t==="horizontal"?[e.top+e.height-n.bottom,e.top+n.top]:[e.top+n.top,e.top+e.height-n.bottom]}),zu=(e,t,n,r)=>{var o;switch(t){case"xAxis":return k9(e,n,r);case"yAxis":return _9(e,n,r);case"zAxis":return(o=E0(e,n))===null||o===void 0?void 0:o.range;case"angleAxis":return gj(e);case"radiusAxis":return vj(e,n);default:return}},Fj=G([tn,zu],Kf),Go=G([tn,Du,E9,Fj],M0);G([_u,j0,At],c9);function Wj(e,t){return e.id<t.id?-1:e.id>t.id?1:0}var Wf=(e,t)=>t,Jf=(e,t,n)=>n,D9=G(Df,Wf,Jf,(e,t,n)=>e.filter(r=>r.orientation===t).filter(r=>r.mirror===n).sort(Wj)),z9=G(zf,Wf,Jf,(e,t,n)=>e.filter(r=>r.orientation===t).filter(r=>r.mirror===n).sort(Wj)),Jj=(e,t)=>({width:e.width,height:t.height}),P9=(e,t)=>{var n=typeof t.width=="number"?t.width:Ou;return{width:n,height:e.height}},R9=G(Ht,ea,Jj),N9=(e,t,n)=>{switch(t){case"top":return e.top;case"bottom":return n-e.bottom;default:return 0}},L9=(e,t,n)=>{switch(t){case"left":return e.left;case"right":return n-e.right;default:return 0}},$9=G(Wr,Ht,D9,Wf,Jf,(e,t,n,r,o)=>{var u={},s;return n.forEach(f=>{var d=Jj(t,f);s==null&&(s=N9(t,r,e));var h=r==="top"&&!o||r==="bottom"&&o;u[f.id]=s-Number(h)*d.height,s+=(h?-1:1)*d.height}),u}),U9=G(Fr,Ht,z9,Wf,Jf,(e,t,n,r,o)=>{var u={},s;return n.forEach(f=>{var d=P9(t,f);s==null&&(s=L9(t,r,e));var h=r==="left"&&!o||r==="right"&&o;u[f.id]=s-Number(h)*d.width,s+=(h?-1:1)*d.width}),u}),B9=(e,t)=>{var n=ea(e,t);if(n!=null)return $9(e,n.orientation,n.mirror)},q9=G([Ht,ea,B9,(e,t)=>t],(e,t,n,r)=>{if(t!=null){var o=n?.[r];return o==null?{x:e.left,y:0}:{x:e.left,y:o}}}),I9=(e,t)=>{var n=ta(e,t);if(n!=null)return U9(e,n.orientation,n.mirror)},H9=G([Ht,ta,I9,(e,t)=>t],(e,t,n,r)=>{if(t!=null){var o=n?.[r];return o==null?{x:0,y:e.top}:{x:o,y:e.top}}}),Y9=G(Ht,ta,(e,t)=>{var n=typeof t.width=="number"?t.width:Ou;return{width:n,height:e.height}}),eC=(e,t,n,r)=>{if(n!=null){var{allowDuplicatedCategory:o,type:u,dataKey:s}=n,f=$a(e,r),d=t.map(h=>h.value);if(s&&f&&u==="category"&&o&&sO(d))return d}},_0=G([rt,Ff,tn,At],eC),tC=(e,t,n,r)=>{if(!(n==null||n.dataKey==null)){var{type:o,scale:u}=n,s=$a(e,r);if(s&&(o==="number"||u!=="auto"))return t.map(f=>f.value)}},D0=G([rt,Ff,ku,At],tC),aA=G([rt,t9,Du,Go,_0,D0,zu,k0,At],(e,t,n,r,o,u,s,f,d)=>{if(t==null)return null;var h=$a(e,d);return{angle:t.angle,interval:t.interval,minTickGap:t.minTickGap,orientation:t.orientation,tick:t.tick,tickCount:t.tickCount,tickFormatter:t.tickFormatter,ticks:t.ticks,type:t.type,unit:t.unit,axisType:d,categoricalDomain:u,duplicateDomain:o,isCategorical:h,niceTicks:f,range:s,realScaleType:n,scale:r}}),G9=(e,t,n,r,o,u,s,f,d)=>{if(!(t==null||r==null)){var h=$a(e,d),{type:p,ticks:g,tickCount:y}=t,b=n==="scaleBand"&&typeof r.bandwidth=="function"?r.bandwidth()/2:2,S=p==="category"&&r.bandwidth?r.bandwidth()/b:0;S=d==="angleAxis"&&u!=null&&u.length>=2?Bn(u[0]-u[1])*2*S:S;var A=g||o;if(A){var w=A.map((j,M)=>{var k=s?s.indexOf(j):j;return{index:M,coordinate:r(k)+S,value:j,offset:S}});return w.filter(j=>!ar(j.coordinate))}return h&&f?f.map((j,M)=>({coordinate:r(j)+S,value:j,index:M,offset:S})):r.ticks?r.ticks(y).map(j=>({coordinate:r(j)+S,value:j,offset:S})):r.domain().map((j,M)=>({coordinate:r(j)+S,value:s?s[j]:j,index:M,offset:S}))}},nC=G([rt,ku,Du,Go,k0,zu,_0,D0,At],G9),K9=(e,t,n,r,o,u,s)=>{if(!(t==null||n==null||r==null||r[0]===r[1])){var f=$a(e,s),{tickCount:d}=t,h=0;return h=s==="angleAxis"&&r?.length>=2?Bn(r[0]-r[1])*2*h:h,f&&u?u.map((p,g)=>({coordinate:n(p)+h,value:p,index:g,offset:h})):n.ticks?n.ticks(d).map(p=>({coordinate:n(p)+h,value:p,offset:h})):n.domain().map((p,g)=>({coordinate:n(p)+h,value:o?o[p]:p,index:g,offset:h}))}},rC=G([rt,ku,Go,zu,_0,D0,At],K9),aC=G(tn,Go,(e,t)=>{if(!(e==null||t==null))return of(of({},e),{},{scale:t})}),X9=G([tn,Du,C0,Fj],M0);G((e,t,n)=>E0(e,n),X9,(e,t)=>{if(!(e==null||t==null))return of(of({},e),{},{scale:t})});var V9=G([rt,Df,zf],(e,t,n)=>{switch(e){case"horizontal":return t.some(r=>r.reversed)?"right-to-left":"left-to-right";case"vertical":return n.some(r=>r.reversed)?"bottom-to-top":"top-to-bottom";case"centric":case"radial":return"left-to-right";default:return}}),iC=e=>e.options.defaultTooltipEventType,oC=e=>e.options.validateTooltipEventTypes;function lC(e,t,n){if(e==null)return t;var r=e?"axis":"item";return n==null?t:n.includes(r)?r:t}function z0(e,t){var n=iC(e),r=oC(e);return lC(t,n,r)}function Z9(e){return ve(t=>z0(t,e))}var uC=(e,t)=>{var n,r=Number(t);if(!(ar(r)||t==null))return r>=0?e==null||(n=e[r])===null||n===void 0?void 0:n.value:void 0},Q9=e=>e.tooltip.settings,za={active:!1,index:null,dataKey:void 0,coordinate:void 0},F9={itemInteraction:{click:za,hover:za},axisInteraction:{click:za,hover:za},keyboardInteraction:za,syncInteraction:{active:!1,index:null,dataKey:void 0,label:void 0,coordinate:void 0,sourceViewBox:void 0},tooltipItemPayloads:[],settings:{shared:void 0,trigger:"hover",axisId:0,active:!1,defaultIndex:void 0}},sC=Tn({name:"tooltip",initialState:F9,reducers:{addTooltipEntrySettings:{reducer(e,t){e.tooltipItemPayloads.push(t.payload)},prepare:Wt()},removeTooltipEntrySettings:{reducer(e,t){var n=Ir(e).tooltipItemPayloads.indexOf(t.payload);n>-1&&e.tooltipItemPayloads.splice(n,1)},prepare:Wt()},setTooltipSettingsState(e,t){e.settings=t.payload},setActiveMouseOverItemIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.itemInteraction.hover.active=!0,e.itemInteraction.hover.index=t.payload.activeIndex,e.itemInteraction.hover.dataKey=t.payload.activeDataKey,e.itemInteraction.hover.coordinate=t.payload.activeCoordinate},mouseLeaveChart(e){e.itemInteraction.hover.active=!1,e.axisInteraction.hover.active=!1},mouseLeaveItem(e){e.itemInteraction.hover.active=!1},setActiveClickItemIndex(e,t){e.syncInteraction.active=!1,e.itemInteraction.click.active=!0,e.keyboardInteraction.active=!1,e.itemInteraction.click.index=t.payload.activeIndex,e.itemInteraction.click.dataKey=t.payload.activeDataKey,e.itemInteraction.click.coordinate=t.payload.activeCoordinate},setMouseOverAxisIndex(e,t){e.syncInteraction.active=!1,e.axisInteraction.hover.active=!0,e.keyboardInteraction.active=!1,e.axisInteraction.hover.index=t.payload.activeIndex,e.axisInteraction.hover.dataKey=t.payload.activeDataKey,e.axisInteraction.hover.coordinate=t.payload.activeCoordinate},setMouseClickAxisIndex(e,t){e.syncInteraction.active=!1,e.keyboardInteraction.active=!1,e.axisInteraction.click.active=!0,e.axisInteraction.click.index=t.payload.activeIndex,e.axisInteraction.click.dataKey=t.payload.activeDataKey,e.axisInteraction.click.coordinate=t.payload.activeCoordinate},setSyncInteraction(e,t){e.syncInteraction=t.payload},setKeyboardInteraction(e,t){e.keyboardInteraction.active=t.payload.active,e.keyboardInteraction.index=t.payload.activeIndex,e.keyboardInteraction.coordinate=t.payload.activeCoordinate,e.keyboardInteraction.dataKey=t.payload.activeDataKey}}}),{addTooltipEntrySettings:W9,removeTooltipEntrySettings:J9,setTooltipSettingsState:e$,setActiveMouseOverItemIndex:t$,mouseLeaveItem:cK,mouseLeaveChart:cC,setActiveClickItemIndex:fK,setMouseOverAxisIndex:fC,setMouseClickAxisIndex:n$,setSyncInteraction:Vg,setKeyboardInteraction:Zg}=sC.actions,r$=sC.reducer;function iA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function pc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?iA(Object(n),!0).forEach(function(r){a$(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):iA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function a$(e,t,n){return(t=i$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function i$(e){var t=o$(e,"string");return typeof t=="symbol"?t:t+""}function o$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function l$(e,t,n){return t==="axis"?n==="click"?e.axisInteraction.click:e.axisInteraction.hover:n==="click"?e.itemInteraction.click:e.itemInteraction.hover}function u$(e){return e.index!=null}var dC=(e,t,n,r)=>{if(t==null)return za;var o=l$(e,t,n);if(o==null)return za;if(o.active)return o;if(e.keyboardInteraction.active)return e.keyboardInteraction;if(e.syncInteraction.active&&e.syncInteraction.index!=null)return e.syncInteraction;var u=e.settings.active===!0;if(u$(o)){if(u)return pc(pc({},o),{},{active:!0})}else if(r!=null)return{active:!0,coordinate:void 0,dataKey:void 0,index:r};return pc(pc({},za),{},{coordinate:o.coordinate})},P0=(e,t)=>{var n=e?.index;if(n==null)return null;var r=Number(n);if(!cn(r))return n;var o=0,u=1/0;return t.length>0&&(u=t.length-1),String(Math.max(o,Math.min(r,u)))},hC=(e,t,n,r,o,u,s,f)=>{if(!(u==null||f==null)){var d=s[0],h=d==null?void 0:f(d.positions,u);if(h!=null)return h;var p=o?.[Number(u)];if(p)switch(n){case"horizontal":return{x:p.coordinate,y:(r.top+t)/2};default:return{x:(r.left+e)/2,y:p.coordinate}}}},pC=(e,t,n,r)=>{if(t==="axis")return e.tooltipItemPayloads;if(e.tooltipItemPayloads.length===0)return[];var o;return n==="hover"?o=e.itemInteraction.hover.dataKey:o=e.itemInteraction.click.dataKey,o==null&&r!=null?[e.tooltipItemPayloads[0]]:e.tooltipItemPayloads.filter(u=>{var s;return((s=u.settings)===null||s===void 0?void 0:s.dataKey)===o})},Pu=e=>e.options.tooltipPayloadSearcher,Ko=e=>e.tooltip;function oA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function lA(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?oA(Object(n),!0).forEach(function(r){s$(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):oA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function s$(e,t,n){return(t=c$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function c$(e){var t=f$(e,"string");return typeof t=="symbol"?t:t+""}function f$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function d$(e,t){return e??t}var mC=(e,t,n,r,o,u,s)=>{if(!(t==null||u==null)){var{chartData:f,computedData:d,dataStartIndex:h,dataEndIndex:p}=n,g=[];return e.reduce((y,b)=>{var S,{dataDefinedOnItem:A,settings:w}=b,j=d$(A,f),M=Array.isArray(j)?ZO(j,h,p):j,k=(S=w?.dataKey)!==null&&S!==void 0?S:r,P=w?.nameKey,D;if(r&&Array.isArray(M)&&!Array.isArray(M[0])&&s==="axis"?D=cO(M,r,o):D=u(M,t,d,P),Array.isArray(D))D.forEach(Y=>{var Q=lA(lA({},w),{},{name:Y.name,unit:Y.unit,color:void 0,fill:void 0});y.push(US({tooltipEntrySettings:Q,dataKey:Y.dataKey,payload:Y.payload,value:en(Y.payload,Y.dataKey),name:Y.name}))});else{var L;y.push(US({tooltipEntrySettings:w,dataKey:k,payload:D,value:en(D,k),name:(L=en(D,P))!==null&&L!==void 0?L:w?.name}))}return y},g)}},R0=G([Ot,rt,Ej,v0,Et],Xj),h$=G([e=>e.graphicalItems.cartesianItems,e=>e.graphicalItems.polarItems],(e,t)=>[...e,...t]),p$=G([Et,Io],Oj),Ru=G([h$,Ot,p$],jj,{memoizeOptions:{resultEqualityCheck:Qf}}),m$=G([Ru],e=>e.filter(A0)),g$=G([Ru],kj,{memoizeOptions:{resultEqualityCheck:Qf}}),Xo=G([g$,qa],_j),v$=G([m$,qa,Ot],wj),N0=G([Xo,Ot,Ru],Dj),gC=G([Ot],T0),y$=G([Ot],e=>e.allowDataOverflow),vC=G([gC,y$],WT),b$=G([Ru],e=>e.filter(A0)),x$=G([v$,b$,Gf],Pj),w$=G([x$,qa,Et,vC],Rj),S$=G([Ru],Mj),A$=G([Xo,Ot,S$,j0,Et],$j,{memoizeOptions:{resultEqualityCheck:Zf}}),E$=G([Uj,Et,Io],Yo),O$=G([E$,Et],Ij),T$=G([Bj,Et,Io],Yo),j$=G([T$,Et],Hj),C$=G([qj,Et,Io],Yo),M$=G([C$,Et],Yj),k$=G([O$,M$,j$],lf),_$=G([Ot,gC,vC,w$,A$,k$,rt,Et],Gj),yC=G([Ot,rt,Xo,N0,Gf,Et,_$],Kj),D$=G([yC,Ot,R0],Vj),z$=G([Ot,yC,D$,Et],Zj),bC=e=>{var t=Et(e),n=Io(e),r=!1;return zu(e,t,n,r)},xC=G([Ot,bC],Kf),wC=G([Ot,R0,z$,xC],M0),P$=G([rt,N0,Ot,Et],eC),R$=G([rt,N0,Ot,Et],tC),N$=(e,t,n,r,o,u,s,f)=>{if(t){var{type:d}=t,h=$a(e,f);if(r){var p=n==="scaleBand"&&r.bandwidth?r.bandwidth()/2:2,g=d==="category"&&r.bandwidth?r.bandwidth()/p:0;return g=f==="angleAxis"&&o!=null&&o?.length>=2?Bn(o[0]-o[1])*2*g:g,h&&s?s.map((y,b)=>({coordinate:r(y)+g,value:y,index:b,offset:g})):r.domain().map((y,b)=>({coordinate:r(y)+g,value:u?u[y]:y,index:b,offset:g}))}}},na=G([rt,Ot,R0,wC,bC,P$,R$,Et],N$),L0=G([iC,oC,Q9],(e,t,n)=>lC(n.shared,e,t)),SC=e=>e.tooltip.settings.trigger,$0=e=>e.tooltip.settings.defaultIndex,ed=G([Ko,L0,SC,$0],dC),bu=G([ed,Xo],P0),AC=G([na,bu],uC),L$=G([ed],e=>{if(e)return e.dataKey}),EC=G([Ko,L0,SC,$0],pC),$$=G([Fr,Wr,rt,Ht,na,$0,EC,Pu],hC),U$=G([ed,$$],(e,t)=>e!=null&&e.coordinate?e.coordinate:t),B$=G([ed],e=>e.active),q$=G([EC,bu,qa,xj,AC,Pu,L0],mC),I$=G([q$],e=>{if(e!=null){var t=e.map(n=>n.payload).filter(n=>n!=null);return Array.from(new Set(t))}});function uA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function sA(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?uA(Object(n),!0).forEach(function(r){H$(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):uA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function H$(e,t,n){return(t=Y$(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Y$(e){var t=G$(e,"string");return typeof t=="symbol"?t:t+""}function G$(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var K$=()=>ve(Ot),X$=()=>{var e=K$(),t=ve(na),n=ve(wC);return kg(sA(sA({},e),{},{scale:n}),t)},V$=()=>ve(v0),U0=(e,t)=>t,OC=(e,t,n)=>n,B0=(e,t,n,r)=>r,Z$=G(na,e=>jf(e,t=>t.coordinate)),q0=G([Ko,U0,OC,B0],dC),TC=G([q0,Xo],P0),Q$=(e,t,n)=>{if(t!=null){var r=Ko(e);return t==="axis"?n==="hover"?r.axisInteraction.hover.dataKey:r.axisInteraction.click.dataKey:n==="hover"?r.itemInteraction.hover.dataKey:r.itemInteraction.click.dataKey}},jC=G([Ko,U0,OC,B0],pC),uf=G([Fr,Wr,rt,Ht,na,B0,jC,Pu],hC),F$=G([q0,uf],(e,t)=>{var n;return(n=e.coordinate)!==null&&n!==void 0?n:t}),CC=G(na,TC,uC),W$=G([jC,TC,qa,xj,CC,Pu,U0],mC),J$=G([q0],e=>({isActive:e.active,activeIndex:e.index})),eU=(e,t,n,r,o,u,s,f)=>{if(!(!e||!t||!r||!o||!u)){var d=tR(e.chartX,e.chartY,t,n,f);if(d){var h=rR(d,t),p=G8(h,s,u,r,o),g=nR(t,u,p,d);return{activeIndex:String(p),activeCoordinate:g}}}};function Qg(){return Qg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Qg.apply(null,arguments)}function cA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function mc(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?cA(Object(n),!0).forEach(function(r){tU(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):cA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function tU(e,t,n){return(t=nU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function nU(e){var t=rU(e,"string");return typeof t=="symbol"?t:t+""}function rU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function aU(e){var{coordinate:t,payload:n,index:r,offset:o,tooltipAxisBandSize:u,layout:s,cursor:f,tooltipEventType:d,chartName:h}=e,p=t,g=n,y=r;if(!f||!p||h!=="ScatterChart"&&d!=="axis")return null;var b,S;if(h==="ScatterChart")b=p,S=fN;else if(h==="BarChart")b=dN(s,p,o,u),S=XN;else if(s==="radial"){var{cx:A,cy:w,radius:j,startAngle:M,endAngle:k}=mT(p);b={cx:A,cy:w,startAngle:M,endAngle:k,innerRadius:j,outerRadius:j},S=FN}else b={points:WN(s,p,o)},S=sT;var P=typeof f=="object"&&"className"in f?f.className:void 0,D=mc(mc(mc(mc({stroke:"#ccc",pointerEvents:"none"},o),b),Af(f)),{},{payload:g,payloadIndex:y,className:nt("recharts-tooltip-cursor",P)});return x.isValidElement(f)?x.cloneElement(f,D):x.createElement(S,D)}function iU(e){var t=X$(),n=aT(),r=Yv(),o=V$();return x.createElement(aU,Qg({},e,{coordinate:e.coordinate,index:e.index,payload:e.payload,offset:n,layout:r,tooltipAxisBandSize:t,chartName:o}))}var MC=x.createContext(null),oU=()=>x.useContext(MC),Vm={exports:{}},fA;function lU(){return fA||(fA=1,(function(e){var t=Object.prototype.hasOwnProperty,n="~";function r(){}Object.create&&(r.prototype=Object.create(null),new r().__proto__||(n=!1));function o(d,h,p){this.fn=d,this.context=h,this.once=p||!1}function u(d,h,p,g,y){if(typeof p!="function")throw new TypeError("The listener must be a function");var b=new o(p,g||d,y),S=n?n+h:h;return d._events[S]?d._events[S].fn?d._events[S]=[d._events[S],b]:d._events[S].push(b):(d._events[S]=b,d._eventsCount++),d}function s(d,h){--d._eventsCount===0?d._events=new r:delete d._events[h]}function f(){this._events=new r,this._eventsCount=0}f.prototype.eventNames=function(){var h=[],p,g;if(this._eventsCount===0)return h;for(g in p=this._events)t.call(p,g)&&h.push(n?g.slice(1):g);return Object.getOwnPropertySymbols?h.concat(Object.getOwnPropertySymbols(p)):h},f.prototype.listeners=function(h){var p=n?n+h:h,g=this._events[p];if(!g)return[];if(g.fn)return[g.fn];for(var y=0,b=g.length,S=new Array(b);y<b;y++)S[y]=g[y].fn;return S},f.prototype.listenerCount=function(h){var p=n?n+h:h,g=this._events[p];return g?g.fn?1:g.length:0},f.prototype.emit=function(h,p,g,y,b,S){var A=n?n+h:h;if(!this._events[A])return!1;var w=this._events[A],j=arguments.length,M,k;if(w.fn){switch(w.once&&this.removeListener(h,w.fn,void 0,!0),j){case 1:return w.fn.call(w.context),!0;case 2:return w.fn.call(w.context,p),!0;case 3:return w.fn.call(w.context,p,g),!0;case 4:return w.fn.call(w.context,p,g,y),!0;case 5:return w.fn.call(w.context,p,g,y,b),!0;case 6:return w.fn.call(w.context,p,g,y,b,S),!0}for(k=1,M=new Array(j-1);k<j;k++)M[k-1]=arguments[k];w.fn.apply(w.context,M)}else{var P=w.length,D;for(k=0;k<P;k++)switch(w[k].once&&this.removeListener(h,w[k].fn,void 0,!0),j){case 1:w[k].fn.call(w[k].context);break;case 2:w[k].fn.call(w[k].context,p);break;case 3:w[k].fn.call(w[k].context,p,g);break;case 4:w[k].fn.call(w[k].context,p,g,y);break;default:if(!M)for(D=1,M=new Array(j-1);D<j;D++)M[D-1]=arguments[D];w[k].fn.apply(w[k].context,M)}}return!0},f.prototype.on=function(h,p,g){return u(this,h,p,g,!1)},f.prototype.once=function(h,p,g){return u(this,h,p,g,!0)},f.prototype.removeListener=function(h,p,g,y){var b=n?n+h:h;if(!this._events[b])return this;if(!p)return s(this,b),this;var S=this._events[b];if(S.fn)S.fn===p&&(!y||S.once)&&(!g||S.context===g)&&s(this,b);else{for(var A=0,w=[],j=S.length;A<j;A++)(S[A].fn!==p||y&&!S[A].once||g&&S[A].context!==g)&&w.push(S[A]);w.length?this._events[b]=w.length===1?w[0]:w:s(this,b)}return this},f.prototype.removeAllListeners=function(h){var p;return h?(p=n?n+h:h,this._events[p]&&s(this,p)):(this._events=new r,this._eventsCount=0),this},f.prototype.off=f.prototype.removeListener,f.prototype.addListener=f.prototype.on,f.prefixed=n,f.EventEmitter=f,e.exports=f})(Vm)),Vm.exports}var uU=lU();const sU=Ei(uU);var xu=new sU,Fg="recharts.syncEvent.tooltip",dA="recharts.syncEvent.brush";function cU(e,t){if(t){var n=Number.parseInt(t,10);if(!ar(n))return e?.[n]}}var fU={chartName:"",tooltipPayloadSearcher:void 0,eventEmitter:void 0,defaultTooltipEventType:"axis"},kC=Tn({name:"options",initialState:fU,reducers:{createEventEmitter:e=>{e.eventEmitter==null&&(e.eventEmitter=Symbol("rechartsEventEmitter"))}}}),dU=kC.reducer,{createEventEmitter:hU}=kC.actions;function pU(e){return e.tooltip.syncInteraction}var mU={chartData:void 0,computedData:void 0,dataStartIndex:0,dataEndIndex:0},_C=Tn({name:"chartData",initialState:mU,reducers:{setChartData(e,t){if(e.chartData=t.payload,t.payload==null){e.dataStartIndex=0,e.dataEndIndex=0;return}t.payload.length>0&&e.dataEndIndex!==t.payload.length-1&&(e.dataEndIndex=t.payload.length-1)},setComputedData(e,t){e.computedData=t.payload},setDataStartEndIndexes(e,t){var{startIndex:n,endIndex:r}=t.payload;n!=null&&(e.dataStartIndex=n),r!=null&&(e.dataEndIndex=r)}}}),{setChartData:hA,setDataStartEndIndexes:gU,setComputedData:dK}=_C.actions,vU=_C.reducer,yU=["x","y"];function pA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function bo(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?pA(Object(n),!0).forEach(function(r){bU(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):pA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function bU(e,t,n){return(t=xU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function xU(e){var t=wU(e,"string");return typeof t=="symbol"?t:t+""}function wU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function SU(e,t){if(e==null)return{};var n,r,o=AU(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(r=0;r<u.length;r++)n=u[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function AU(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var DC=()=>{};function EU(){var e=ve(y0),t=ve(b0),n=Zt(),r=ve(hj),o=ve(na),u=Yv(),s=Nf(),f=ve(d=>d.rootProps.className);x.useEffect(()=>{if(e==null)return DC;var d=(h,p,g)=>{if(t!==g&&e===h){if(r==="index"){var y;if(s&&p!==null&&p!==void 0&&(y=p.payload)!==null&&y!==void 0&&y.coordinate&&p.payload.sourceViewBox){var b=p.payload.coordinate,{x:S,y:A}=b,w=SU(b,yU),{x:j,y:M,width:k,height:P}=p.payload.sourceViewBox,D=bo(bo({},w),{},{x:s.x+(k?(S-j)/k:0)*s.width,y:s.y+(P?(A-M)/P:0)*s.height});n(bo(bo({},p),{},{payload:bo(bo({},p.payload),{},{coordinate:D})}))}else n(p);return}if(o!=null){var L;if(typeof r=="function"){var Y={activeTooltipIndex:p.payload.index==null?void 0:Number(p.payload.index),isTooltipActive:p.payload.active,activeIndex:p.payload.index==null?void 0:Number(p.payload.index),activeLabel:p.payload.label,activeDataKey:p.payload.dataKey,activeCoordinate:p.payload.coordinate},Q=r(o,Y);L=o[Q]}else r==="value"&&(L=o.find($=>String($.value)===p.payload.label));var{coordinate:W}=p.payload;if(L==null||p.payload.active===!1||W==null||s==null){n(Vg({active:!1,coordinate:void 0,dataKey:void 0,index:null,label:void 0,sourceViewBox:void 0}));return}var{x:le,y:te}=W,ae=Math.min(le,s.x+s.width),ue=Math.min(te,s.y+s.height),ge={x:u==="horizontal"?L.coordinate:ae,y:u==="horizontal"?ue:L.coordinate},ye=Vg({active:p.payload.active,coordinate:ge,dataKey:p.payload.dataKey,index:String(L.index),label:p.payload.label,sourceViewBox:p.payload.sourceViewBox});n(ye)}}};return xu.on(Fg,d),()=>{xu.off(Fg,d)}},[f,n,t,e,r,o,u,s])}function OU(){var e=ve(y0),t=ve(b0),n=Zt();x.useEffect(()=>{if(e==null)return DC;var r=(o,u,s)=>{t!==s&&e===o&&n(gU(u))};return xu.on(dA,r),()=>{xu.off(dA,r)}},[n,t,e])}function TU(){var e=Zt();x.useEffect(()=>{e(hU())},[e]),EU(),OU()}function jU(e,t,n,r,o,u){var s=ve(b=>Q$(b,e,t)),f=ve(b0),d=ve(y0),h=ve(hj),p=ve(pU),g=p?.active,y=Nf();x.useEffect(()=>{if(!g&&d!=null&&f!=null){var b=Vg({active:u,coordinate:n,dataKey:s,index:o,label:typeof r=="number"?String(r):r,sourceViewBox:y});xu.emit(Fg,d,b,f)}},[g,n,s,o,r,f,d,h,u,y])}function mA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function gA(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?mA(Object(n),!0).forEach(function(r){CU(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):mA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function CU(e,t,n){return(t=MU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function MU(e){var t=kU(e,"string");return typeof t=="symbol"?t:t+""}function kU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function _U(e){return e.dataKey}function DU(e,t){return x.isValidElement(e)?x.cloneElement(e,t):typeof e=="function"?x.createElement(e,t):x.createElement(HR,t)}var vA=[],zU={allowEscapeViewBox:{x:!1,y:!1},animationDuration:400,animationEasing:"ease",axisId:0,contentStyle:{},cursor:!0,filterNull:!0,isAnimationActive:!$o.isSsr,itemSorter:"name",itemStyle:{},labelStyle:{},offset:10,reverseDirection:{x:!1,y:!1},separator:" : ",trigger:"hover",useTranslate3d:!1,wrapperStyle:{}};function PU(e){var t=Gn(e,zU),{active:n,allowEscapeViewBox:r,animationDuration:o,animationEasing:u,content:s,filterNull:f,isAnimationActive:d,offset:h,payloadUniqBy:p,position:g,reverseDirection:y,useTranslate3d:b,wrapperStyle:S,cursor:A,shared:w,trigger:j,defaultIndex:M,portal:k,axisId:P}=t,D=Zt(),L=typeof M=="number"?String(M):M;x.useEffect(()=>{D(e$({shared:w,trigger:j,axisId:P,active:n,defaultIndex:L}))},[D,w,j,P,n,L]);var Y=Nf(),Q=uT(),W=Z9(w),{activeIndex:le,isActive:te}=ve(Be=>J$(Be,W,j,L)),ae=ve(Be=>W$(Be,W,j,L)),ue=ve(Be=>CC(Be,W,j,L)),ge=ve(Be=>F$(Be,W,j,L)),ye=ae,$=oU(),X=n??te,[oe,fe]=NP([ye,X]),Se=W==="axis"?ue:void 0;jU(W,j,ge,Se,le,X);var Ne=k??$;if(Ne==null)return null;var Oe=ye??vA;X||(Oe=vA),f&&Oe.length&&(Oe=uP(ye.filter(Be=>Be.value!=null&&(Be.hide!==!0||t.includeHidden)),p,_U));var je=Oe.length>0,Ie=x.createElement(QR,{allowEscapeViewBox:r,animationDuration:o,animationEasing:u,isAnimationActive:d,active:X,coordinate:ge,hasPayload:je,offset:h,position:g,reverseDirection:y,useTranslate3d:b,viewBox:Y,wrapperStyle:S,lastBoundingBox:oe,innerRef:fe,hasPortalFromProps:!!k},DU(s,gA(gA({},t),{},{payload:Oe,label:Se,active:X,coordinate:ge,accessibilityLayer:Q})));return x.createElement(x.Fragment,null,E3.createPortal(Ie,Ne),X&&x.createElement(iU,{cursor:A,tooltipEventType:W,coordinate:ge,payload:ye,index:le}))}function RU(e,t,n){return(t=NU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function NU(e){var t=LU(e,"string");return typeof t=="symbol"?t:t+""}function LU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class $U{constructor(t){RU(this,"cache",new Map),this.maxSize=t}get(t){var n=this.cache.get(t);return n!==void 0&&(this.cache.delete(t),this.cache.set(t,n)),n}set(t,n){if(this.cache.has(t))this.cache.delete(t);else if(this.cache.size>=this.maxSize){var r=this.cache.keys().next().value;this.cache.delete(r)}this.cache.set(t,n)}clear(){this.cache.clear()}size(){return this.cache.size}}function yA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function UU(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?yA(Object(n),!0).forEach(function(r){BU(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):yA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function BU(e,t,n){return(t=qU(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function qU(e){var t=IU(e,"string");return typeof t=="symbol"?t:t+""}function IU(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var HU={cacheSize:2e3,enableCache:!0},zC=UU({},HU),bA=new $U(zC.cacheSize),YU={position:"absolute",top:"-20000px",left:0,padding:0,margin:0,border:"none",whiteSpace:"pre"},xA="recharts_measurement_span";function GU(e,t){var n=t.fontSize||"",r=t.fontFamily||"",o=t.fontWeight||"",u=t.fontStyle||"",s=t.letterSpacing||"",f=t.textTransform||"";return"".concat(e,"|").concat(n,"|").concat(r,"|").concat(o,"|").concat(u,"|").concat(s,"|").concat(f)}var wA=(e,t)=>{try{var n=document.getElementById(xA);n||(n=document.createElement("span"),n.setAttribute("id",xA),n.setAttribute("aria-hidden","true"),document.body.appendChild(n)),Object.assign(n.style,YU,t),n.textContent="".concat(e);var r=n.getBoundingClientRect();return{width:r.width,height:r.height}}catch{return{width:0,height:0}}},uu=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t==null||$o.isSsr)return{width:0,height:0};if(!zC.enableCache)return wA(t,n);var r=GU(t,n),o=bA.get(r);if(o)return o;var u=wA(t,n);return bA.set(r,u),u},SA=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,AA=/(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,KU=/^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,XU=/(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,PC={cm:96/2.54,mm:96/25.4,pt:96/72,pc:96/6,in:96,Q:96/(2.54*40),px:1},VU=Object.keys(PC),So="NaN";function ZU(e,t){return e*PC[t]}class un{static parse(t){var n,[,r,o]=(n=XU.exec(t))!==null&&n!==void 0?n:[];return new un(parseFloat(r),o??"")}constructor(t,n){this.num=t,this.unit=n,this.num=t,this.unit=n,ar(t)&&(this.unit=""),n!==""&&!KU.test(n)&&(this.num=NaN,this.unit=""),VU.includes(n)&&(this.num=ZU(t,n),this.unit="px")}add(t){return this.unit!==t.unit?new un(NaN,""):new un(this.num+t.num,this.unit)}subtract(t){return this.unit!==t.unit?new un(NaN,""):new un(this.num-t.num,this.unit)}multiply(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new un(NaN,""):new un(this.num*t.num,this.unit||t.unit)}divide(t){return this.unit!==""&&t.unit!==""&&this.unit!==t.unit?new un(NaN,""):new un(this.num/t.num,this.unit||t.unit)}toString(){return"".concat(this.num).concat(this.unit)}isNaN(){return ar(this.num)}}function RC(e){if(e.includes(So))return So;for(var t=e;t.includes("*")||t.includes("/");){var n,[,r,o,u]=(n=SA.exec(t))!==null&&n!==void 0?n:[],s=un.parse(r??""),f=un.parse(u??""),d=o==="*"?s.multiply(f):s.divide(f);if(d.isNaN())return So;t=t.replace(SA,d.toString())}for(;t.includes("+")||/.-\d+(?:\.\d+)?/.test(t);){var h,[,p,g,y]=(h=AA.exec(t))!==null&&h!==void 0?h:[],b=un.parse(p??""),S=un.parse(y??""),A=g==="+"?b.add(S):b.subtract(S);if(A.isNaN())return So;t=t.replace(AA,A.toString())}return t}var EA=/\(([^()]*)\)/;function QU(e){for(var t=e,n;(n=EA.exec(t))!=null;){var[,r]=n;t=t.replace(EA,RC(r))}return t}function FU(e){var t=e.replace(/\s+/g,"");return t=QU(t),t=RC(t),t}function WU(e){try{return FU(e)}catch{return So}}function Zm(e){var t=WU(e.slice(5,-1));return t===So?"":t}var JU=["x","y","lineHeight","capHeight","scaleToFit","textAnchor","verticalAnchor","fill"],eB=["dx","dy","angle","className","breakAll"];function Wg(){return Wg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Wg.apply(null,arguments)}function OA(e,t){if(e==null)return{};var n,r,o=tB(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(r=0;r<u.length;r++)n=u[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function tB(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var NC=/[ \f\n\r\t\v\u2028\u2029]+/,LC=e=>{var{children:t,breakAll:n,style:r}=e;try{var o=[];_t(t)||(n?o=t.toString().split(""):o=t.toString().split(NC));var u=o.map(f=>({word:f,width:uu(f,r).width})),s=n?0:uu(" ",r).width;return{wordsWithComputedWidth:u,spaceWidth:s}}catch{return null}},nB=(e,t,n,r,o)=>{var{maxLines:u,children:s,style:f,breakAll:d}=e,h=we(u),p=s,g=function(){var te=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];return te.reduce((ae,ue)=>{var{word:ge,width:ye}=ue,$=ae[ae.length-1];if($&&(r==null||o||$.width+ye+n<Number(r)))$.words.push(ge),$.width+=ye+n;else{var X={words:[ge],width:ye};ae.push(X)}return ae},[])},y=g(t),b=le=>le.reduce((te,ae)=>te.width>ae.width?te:ae);if(!h||o)return y;var S=y.length>u||b(y).width>Number(r);if(!S)return y;for(var A="…",w=le=>{var te=p.slice(0,le),ae=LC({breakAll:d,style:f,children:te+A}).wordsWithComputedWidth,ue=g(ae),ge=ue.length>u||b(ue).width>Number(r);return[ge,ue]},j=0,M=p.length-1,k=0,P;j<=M&&k<=p.length-1;){var D=Math.floor((j+M)/2),L=D-1,[Y,Q]=w(L),[W]=w(D);if(!Y&&!W&&(j=D+1),Y&&W&&(M=D-1),!Y&&W){P=Q;break}k++}return P||y},TA=e=>{var t=_t(e)?[]:e.toString().split(NC);return[{words:t}]},rB=e=>{var{width:t,scaleToFit:n,children:r,style:o,breakAll:u,maxLines:s}=e;if((t||n)&&!$o.isSsr){var f,d,h=LC({breakAll:u,children:r,style:o});if(h){var{wordsWithComputedWidth:p,spaceWidth:g}=h;f=p,d=g}else return TA(r);return nB({breakAll:u,children:r,maxLines:s,style:o},f,d,t,n)}return TA(r)},jA="#808080",I0=x.forwardRef((e,t)=>{var{x:n=0,y:r=0,lineHeight:o="1em",capHeight:u="0.71em",scaleToFit:s=!1,textAnchor:f="start",verticalAnchor:d="end",fill:h=jA}=e,p=OA(e,JU),g=x.useMemo(()=>rB({breakAll:p.breakAll,children:p.children,maxLines:p.maxLines,scaleToFit:s,style:p.style,width:p.width}),[p.breakAll,p.children,p.maxLines,s,p.style,p.width]),{dx:y,dy:b,angle:S,className:A,breakAll:w}=p,j=OA(p,eB);if(!gr(n)||!gr(r)||g.length===0)return null;var M=n+(we(y)?y:0),k=r+(we(b)?b:0),P;switch(d){case"start":P=Zm("calc(".concat(u,")"));break;case"middle":P=Zm("calc(".concat((g.length-1)/2," * -").concat(o," + (").concat(u," / 2))"));break;default:P=Zm("calc(".concat(g.length-1," * -").concat(o,")"));break}var D=[];if(s){var L=g[0].width,{width:Y}=p;D.push("scale(".concat(we(Y)?Y/L:1,")"))}return S&&D.push("rotate(".concat(S,", ").concat(M,", ").concat(k,")")),D.length&&(j.transform=D.join(" ")),x.createElement("text",Wg({},In(j),{ref:t,x:M,y:k,className:nt("recharts-text",A),textAnchor:f,fill:h.includes("url")?jA:h}),g.map((Q,W)=>{var le=Q.words.join(w?"":" ");return x.createElement("tspan",{x:M,dy:W===0?P:o,key:"".concat(le,"-").concat(W)},le)}))});I0.displayName="Text";var aB=["labelRef"];function iB(e,t){if(e==null)return{};var n,r,o=oB(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(r=0;r<u.length;r++)n=u[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function oB(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function CA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function pt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?CA(Object(n),!0).forEach(function(r){lB(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):CA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function lB(e,t,n){return(t=uB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function uB(e){var t=sB(e,"string");return typeof t=="symbol"?t:t+""}function sB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Lr(){return Lr=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Lr.apply(null,arguments)}var $C=x.createContext(null),cB=e=>{var{x:t,y:n,width:r,height:o,children:u}=e,s=x.useMemo(()=>({x:t,y:n,width:r,height:o}),[t,n,r,o]);return x.createElement($C.Provider,{value:s},u)},UC=()=>{var e=x.useContext($C),t=Nf();return e||t},fB=x.createContext(null),dB=()=>{var e=x.useContext(fB),t=ve(yj);return e||t},hB=e=>{var{value:t,formatter:n}=e,r=_t(e.children)?t:e.children;return typeof n=="function"?n(r):r},H0=e=>e!=null&&typeof e=="function",pB=(e,t)=>{var n=Bn(t-e),r=Math.min(Math.abs(t-e),360);return n*r},mB=(e,t,n,r,o)=>{var{offset:u,className:s}=e,{cx:f,cy:d,innerRadius:h,outerRadius:p,startAngle:g,endAngle:y,clockWise:b}=o,S=(h+p)/2,A=pB(g,y),w=A>=0?1:-1,j,M;switch(t){case"insideStart":j=g+w*u,M=b;break;case"insideEnd":j=y-w*u,M=!b;break;case"end":j=y+w*u,M=b;break;default:throw new Error("Unsupported position ".concat(t))}M=A<=0?M:!M;var k=It(f,d,S,j),P=It(f,d,S,j+(M?1:-1)*359),D="M".concat(k.x,",").concat(k.y,`
    A`).concat(S,",").concat(S,",0,1,").concat(M?0:1,`,
    `).concat(P.x,",").concat(P.y),L=_t(e.id)?cu("recharts-radial-line-"):e.id;return x.createElement("text",Lr({},r,{dominantBaseline:"central",className:nt("recharts-radial-bar-label",s)}),x.createElement("defs",null,x.createElement("path",{id:L,d:D})),x.createElement("textPath",{xlinkHref:"#".concat(L)},n))},gB=(e,t,n)=>{var{cx:r,cy:o,innerRadius:u,outerRadius:s,startAngle:f,endAngle:d}=e,h=(f+d)/2;if(n==="outside"){var{x:p,y:g}=It(r,o,s+t,h);return{x:p,y:g,textAnchor:p>=r?"start":"end",verticalAnchor:"middle"}}if(n==="center")return{x:r,y:o,textAnchor:"middle",verticalAnchor:"middle"};if(n==="centerTop")return{x:r,y:o,textAnchor:"middle",verticalAnchor:"start"};if(n==="centerBottom")return{x:r,y:o,textAnchor:"middle",verticalAnchor:"end"};var y=(u+s)/2,{x:b,y:S}=It(r,o,y,h);return{x:b,y:S,textAnchor:"middle",verticalAnchor:"middle"}},BC=e=>"cx"in e&&we(e.cx),vB=(e,t)=>{var{parentViewBox:n,offset:r,position:o}=e,u;n!=null&&!BC(n)&&(u=n);var{x:s,y:f,width:d,height:h}=t,p=h>=0?1:-1,g=p*r,y=p>0?"end":"start",b=p>0?"start":"end",S=d>=0?1:-1,A=S*r,w=S>0?"end":"start",j=S>0?"start":"end";if(o==="top"){var M={x:s+d/2,y:f-p*r,textAnchor:"middle",verticalAnchor:y};return pt(pt({},M),u?{height:Math.max(f-u.y,0),width:d}:{})}if(o==="bottom"){var k={x:s+d/2,y:f+h+g,textAnchor:"middle",verticalAnchor:b};return pt(pt({},k),u?{height:Math.max(u.y+u.height-(f+h),0),width:d}:{})}if(o==="left"){var P={x:s-A,y:f+h/2,textAnchor:w,verticalAnchor:"middle"};return pt(pt({},P),u?{width:Math.max(P.x-u.x,0),height:h}:{})}if(o==="right"){var D={x:s+d+A,y:f+h/2,textAnchor:j,verticalAnchor:"middle"};return pt(pt({},D),u?{width:Math.max(u.x+u.width-D.x,0),height:h}:{})}var L=u?{width:d,height:h}:{};return o==="insideLeft"?pt({x:s+A,y:f+h/2,textAnchor:j,verticalAnchor:"middle"},L):o==="insideRight"?pt({x:s+d-A,y:f+h/2,textAnchor:w,verticalAnchor:"middle"},L):o==="insideTop"?pt({x:s+d/2,y:f+g,textAnchor:"middle",verticalAnchor:b},L):o==="insideBottom"?pt({x:s+d/2,y:f+h-g,textAnchor:"middle",verticalAnchor:y},L):o==="insideTopLeft"?pt({x:s+A,y:f+g,textAnchor:j,verticalAnchor:b},L):o==="insideTopRight"?pt({x:s+d-A,y:f+g,textAnchor:w,verticalAnchor:b},L):o==="insideBottomLeft"?pt({x:s+A,y:f+h-g,textAnchor:j,verticalAnchor:y},L):o==="insideBottomRight"?pt({x:s+d-A,y:f+h-g,textAnchor:w,verticalAnchor:y},L):o&&typeof o=="object"&&(we(o.x)||Kr(o.x))&&(we(o.y)||Kr(o.y))?pt({x:s+Na(o.x,d),y:f+Na(o.y,h),textAnchor:"end",verticalAnchor:"end"},L):pt({x:s+d/2,y:f+h/2,textAnchor:"middle",verticalAnchor:"middle"},L)},yB={offset:5};function _a(e){var t=Gn(e,yB),{viewBox:n,position:r,value:o,children:u,content:s,className:f="",textBreakAll:d,labelRef:h}=t,p=dB(),g=UC(),y=r==="center"?g:p??g,b=n||y;if(!b||_t(o)&&_t(u)&&!x.isValidElement(s)&&typeof s!="function")return null;var S=pt(pt({},t),{},{viewBox:b});if(x.isValidElement(s)){var{labelRef:A}=S,w=iB(S,aB);return x.cloneElement(s,w)}var j;if(typeof s=="function"){if(j=x.createElement(s,S),x.isValidElement(j))return j}else j=hB(t);var M=BC(b),k=In(t);if(M&&(r==="insideStart"||r==="insideEnd"||r==="end"))return mB(t,r,j,k,b);var P=M?gB(b,t.offset,t.position):vB(t,b);return x.createElement(I0,Lr({ref:h,className:nt("recharts-label",f)},k,P,{breakAll:d}),j)}_a.displayName="Label";var bB=(e,t,n)=>{if(!e)return null;var r={viewBox:t,labelRef:n};return e===!0?x.createElement(_a,Lr({key:"label-implicit"},r)):gr(e)?x.createElement(_a,Lr({key:"label-implicit",value:e},r)):x.isValidElement(e)?e.type===_a?x.cloneElement(e,pt({key:"label-implicit"},r)):x.createElement(_a,Lr({key:"label-implicit",content:e},r)):H0(e)?x.createElement(_a,Lr({key:"label-implicit",content:e},r)):e&&typeof e=="object"?x.createElement(_a,Lr({},e,{key:"label-implicit"},r)):null};function xB(e){var{label:t,labelRef:n}=e,r=UC();return bB(t,r,n)||null}var Qm={},Fm={},MA;function wB(){return MA||(MA=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return n[n.length-1]}e.last=t})(Fm)),Fm}var Wm={},kA;function SB(){return kA||(kA=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});function t(n){return Array.isArray(n)?n:Array.from(n)}e.toArray=t})(Wm)),Wm}var _A;function AB(){return _A||(_A=1,(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:"Module"});const t=wB(),n=SB(),r=Pv();function o(u){if(r.isArrayLike(u))return t.last(n.toArray(u))}e.last=o})(Qm)),Qm}var Jm,DA;function EB(){return DA||(DA=1,Jm=AB().last),Jm}var OB=EB();const TB=Ei(OB);var jB=["valueAccessor"],CB=["dataKey","clockWise","id","textBreakAll"];function sf(){return sf=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},sf.apply(null,arguments)}function zA(e,t){if(e==null)return{};var n,r,o=MB(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(r=0;r<u.length;r++)n=u[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function MB(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var kB=e=>Array.isArray(e.value)?TB(e.value):e.value,qC=x.createContext(void 0),_B=qC.Provider,IC=x.createContext(void 0);IC.Provider;function DB(){return x.useContext(qC)}function zB(){return x.useContext(IC)}function Mc(e){var{valueAccessor:t=kB}=e,n=zA(e,jB),{dataKey:r,clockWise:o,id:u,textBreakAll:s}=n,f=zA(n,CB),d=DB(),h=zB(),p=d||h;return!p||!p.length?null:x.createElement(Lo,{className:"recharts-label-list"},p.map((g,y)=>{var b,S=_t(r)?t(g,y):en(g&&g.payload,r),A=_t(u)?{}:{id:"".concat(u,"-").concat(y)};return x.createElement(_a,sf({key:"label-".concat(y)},In(g),f,A,{fill:(b=n.fill)!==null&&b!==void 0?b:g.fill,parentViewBox:g.parentViewBox,value:S,textBreakAll:s,viewBox:g.viewBox,index:y}))}))}Mc.displayName="LabelList";function PB(e){var{label:t}=e;return t?t===!0?x.createElement(Mc,{key:"labelList-implicit"}):x.isValidElement(t)||H0(t)?x.createElement(Mc,{key:"labelList-implicit",content:t}):typeof t=="object"?x.createElement(Mc,sf({key:"labelList-implicit"},t,{type:String(t.type)})):null:null}function Jg(){return Jg=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Jg.apply(null,arguments)}var HC=e=>{var{cx:t,cy:n,r,className:o}=e,u=nt("recharts-dot",o);return t===+t&&n===+n&&r===+r?x.createElement("circle",Jg({},mr(e),zv(e),{className:u,cx:t,cy:n,r})):null},RB={radiusAxis:{},angleAxis:{}},YC=Tn({name:"polarAxis",initialState:RB,reducers:{addRadiusAxis(e,t){e.radiusAxis[t.payload.id]=t.payload},removeRadiusAxis(e,t){delete e.radiusAxis[t.payload.id]},addAngleAxis(e,t){e.angleAxis[t.payload.id]=t.payload},removeAngleAxis(e,t){delete e.angleAxis[t.payload.id]}}}),{addRadiusAxis:hK,removeRadiusAxis:pK,addAngleAxis:mK,removeAngleAxis:gK}=YC.actions,NB=YC.reducer,GC=e=>e&&typeof e=="object"&&"clipDot"in e?!!e.clipDot:!0;function LB(e){var{fn:t,args:n}=e,r=Zt(),o=jn();return x.useLayoutEffect(()=>{if(!o){var u=t(n);return r(W9(u)),()=>{r(J9(u))}}},[t,n,r,o]),null}var $B=()=>{};function UB(e){var{legendPayload:t}=e,n=Zt(),r=jn();return x.useLayoutEffect(()=>r?$B:(n(NR(t)),()=>{n(LR(t))}),[n,r,t]),null}var eg,BB=()=>{var[e]=x.useState(()=>cu("uid-"));return e},qB=(eg=R6.useId)!==null&&eg!==void 0?eg:BB;function IB(e,t){var n=qB();return t||(e?"".concat(e,"-").concat(n):n)}var HB=x.createContext(void 0),YB=e=>{var{id:t,type:n,children:r}=e,o=IB("recharts-".concat(n),t);return x.createElement(HB.Provider,{value:o},r(o))},GB={cartesianItems:[],polarItems:[]},KC=Tn({name:"graphicalItems",initialState:GB,reducers:{addCartesianGraphicalItem:{reducer(e,t){e.cartesianItems.push(t.payload)},prepare:Wt()},replaceCartesianGraphicalItem:{reducer(e,t){var{prev:n,next:r}=t.payload,o=Ir(e).cartesianItems.indexOf(n);o>-1&&(e.cartesianItems[o]=r)},prepare:Wt()},removeCartesianGraphicalItem:{reducer(e,t){var n=Ir(e).cartesianItems.indexOf(t.payload);n>-1&&e.cartesianItems.splice(n,1)},prepare:Wt()},addPolarGraphicalItem:{reducer(e,t){e.polarItems.push(t.payload)},prepare:Wt()},removePolarGraphicalItem:{reducer(e,t){var n=Ir(e).polarItems.indexOf(t.payload);n>-1&&e.polarItems.splice(n,1)},prepare:Wt()}}}),{addCartesianGraphicalItem:KB,replaceCartesianGraphicalItem:XB,removeCartesianGraphicalItem:VB,addPolarGraphicalItem:vK,removePolarGraphicalItem:yK}=KC.actions,ZB=KC.reducer;function QB(e){var t=Zt(),n=x.useRef(null);return x.useLayoutEffect(()=>{n.current===null?t(KB(e)):n.current!==e&&t(XB({prev:n.current,next:e})),n.current=e},[t,e]),x.useLayoutEffect(()=>()=>{n.current&&(t(VB(n.current)),n.current=null)},[t]),null}function PA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function RA(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?PA(Object(n),!0).forEach(function(r){FB(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):PA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function FB(e,t,n){return(t=WB(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function WB(e){var t=JB(e,"string");return typeof t=="symbol"?t:t+""}function JB(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var eq={xAxis:{},yAxis:{},zAxis:{}},XC=Tn({name:"cartesianAxis",initialState:eq,reducers:{addXAxis:{reducer(e,t){e.xAxis[t.payload.id]=t.payload},prepare:Wt()},removeXAxis:{reducer(e,t){delete e.xAxis[t.payload.id]},prepare:Wt()},addYAxis:{reducer(e,t){e.yAxis[t.payload.id]=t.payload},prepare:Wt()},removeYAxis:{reducer(e,t){delete e.yAxis[t.payload.id]},prepare:Wt()},addZAxis:{reducer(e,t){e.zAxis[t.payload.id]=t.payload},prepare:Wt()},removeZAxis:{reducer(e,t){delete e.zAxis[t.payload.id]},prepare:Wt()},updateYAxisWidth(e,t){var{id:n,width:r}=t.payload,o=e.yAxis[n];if(o){var u=o.widthHistory||[];if(u.length===3&&u[0]===u[2]&&r===u[1]&&r!==o.width&&Math.abs(r-u[0])<=1)return;var s=[...u,r].slice(-3);e.yAxis[n]=RA(RA({},e.yAxis[n]),{},{width:r,widthHistory:s})}}}}),{addXAxis:tq,removeXAxis:nq,addYAxis:rq,removeYAxis:aq,addZAxis:bK,removeZAxis:xK,updateYAxisWidth:iq}=XC.actions,oq=XC.reducer,lq=G([Ht],e=>{if(e)return{top:e.top,bottom:e.bottom,left:e.left,right:e.right}}),uq=G([lq,Fr,Wr],(e,t,n)=>{if(!(!e||t==null||n==null))return{x:e.left,y:e.top,width:Math.max(0,t-e.left-e.right),height:Math.max(0,n-e.top-e.bottom)}}),Y0=()=>ve(uq),sq=()=>ve(I$);function NA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function LA(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?NA(Object(n),!0).forEach(function(r){cq(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):NA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function cq(e,t,n){return(t=fq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function fq(e){var t=dq(e,"string");return typeof t=="symbol"?t:t+""}function dq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var hq=e=>{var{point:t,childIndex:n,mainColor:r,activeDot:o,dataKey:u}=e;if(o===!1||t.x==null||t.y==null)return null;var s=LA(LA({index:n,dataKey:u,cx:t.x,cy:t.y,r:4,fill:r??"none",strokeWidth:2,stroke:"#fff",payload:t.payload,value:t.value},Af(o)),zv(o)),f;return x.isValidElement(o)?f=x.cloneElement(o,s):typeof o=="function"?f=o(s):f=x.createElement(HC,s),x.createElement(Lo,{className:"recharts-active-dot"},f)};function pq(e){var{points:t,mainColor:n,activeDot:r,itemDataKey:o}=e,u=ve(bu),s=sq();if(t==null||s==null)return null;var f=t.find(d=>s.includes(d.payload));return _t(f)?null:hq({point:f,childIndex:Number(u),mainColor:n,dataKey:o,activeDot:r})}var mq={},VC=Tn({name:"errorBars",initialState:mq,reducers:{addErrorBar:(e,t)=>{var{itemId:n,errorBar:r}=t.payload;e[n]||(e[n]=[]),e[n].push(r)},replaceErrorBar:(e,t)=>{var{itemId:n,prev:r,next:o}=t.payload;e[n]&&(e[n]=e[n].map(u=>u.dataKey===r.dataKey&&u.direction===r.direction?o:u))},removeErrorBar:(e,t)=>{var{itemId:n,errorBar:r}=t.payload;e[n]&&(e[n]=e[n].filter(o=>o.dataKey!==r.dataKey||o.direction!==r.direction))}}}),{addErrorBar:wK,replaceErrorBar:SK,removeErrorBar:AK}=VC.actions,gq=VC.reducer,vq=["children"];function yq(e,t){if(e==null)return{};var n,r,o=bq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(r=0;r<u.length;r++)n=u[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function bq(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var xq={data:[],xAxisId:"xAxis-0",yAxisId:"yAxis-0",dataPointFormatter:()=>({x:0,y:0,value:0}),errorBarOffset:0},wq=x.createContext(xq);function Sq(e){var{children:t}=e,n=yq(e,vq);return x.createElement(wq.Provider,{value:n},t)}function ZC(e,t){var n,r,o=ve(h=>ea(h,e)),u=ve(h=>ta(h,t)),s=(n=o?.allowDataOverflow)!==null&&n!==void 0?n:bn.allowDataOverflow,f=(r=u?.allowDataOverflow)!==null&&r!==void 0?r:xn.allowDataOverflow,d=s||f;return{needClip:d,needClipX:s,needClipY:f}}function Aq(e){var{xAxisId:t,yAxisId:n,clipPathId:r}=e,o=Y0(),{needClipX:u,needClipY:s,needClip:f}=ZC(t,n);if(!f)return null;var{x:d,y:h,width:p,height:g}=o;return x.createElement("clipPath",{id:"clipPath-".concat(r)},x.createElement("rect",{x:u?d:d-p/2,y:s?h:h-g/2,width:u?p:p*2,height:s?g:g*2}))}var Eq=e=>{var{chartData:t}=e,n=Zt(),r=jn();return x.useEffect(()=>r?()=>{}:(n(hA(t)),()=>{n(hA(void 0))}),[t,n,r]),null},$A={x:0,y:0,width:0,height:0,padding:{top:0,right:0,bottom:0,left:0}},QC=Tn({name:"brush",initialState:$A,reducers:{setBrushSettings(e,t){return t.payload==null?$A:t.payload}}}),{setBrushSettings:EK}=QC.actions,Oq=QC.reducer;function Tq(e,t,n){return(t=jq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function jq(e){var t=Cq(e,"string");return typeof t=="symbol"?t:t+""}function Cq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}class G0{static create(t){return new G0(t)}constructor(t){this.scale=t}get domain(){return this.scale.domain}get range(){return this.scale.range}get rangeMin(){return this.range()[0]}get rangeMax(){return this.range()[1]}get bandwidth(){return this.scale.bandwidth}apply(t){var{bandAware:n,position:r}=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(t!==void 0){if(r)switch(r){case"start":return this.scale(t);case"middle":{var o=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+o}case"end":{var u=this.bandwidth?this.bandwidth():0;return this.scale(t)+u}default:return this.scale(t)}if(n){var s=this.bandwidth?this.bandwidth()/2:0;return this.scale(t)+s}return this.scale(t)}}isInRange(t){var n=this.range(),r=n[0],o=n[n.length-1];return r<=o?t>=r&&t<=o:t>=o&&t<=r}}Tq(G0,"EPS",1e-4);function Mq(e){return(e%180+180)%180}var kq=function(t){var{width:n,height:r}=t,o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,u=Mq(o),s=u*Math.PI/180,f=Math.atan(r/n),d=s>f&&s<Math.PI-f?r/Math.sin(s):n/Math.cos(s);return Math.abs(d)},_q={dots:[],areas:[],lines:[]},FC=Tn({name:"referenceElements",initialState:_q,reducers:{addDot:(e,t)=>{e.dots.push(t.payload)},removeDot:(e,t)=>{var n=Ir(e).dots.findIndex(r=>r===t.payload);n!==-1&&e.dots.splice(n,1)},addArea:(e,t)=>{e.areas.push(t.payload)},removeArea:(e,t)=>{var n=Ir(e).areas.findIndex(r=>r===t.payload);n!==-1&&e.areas.splice(n,1)},addLine:(e,t)=>{e.lines.push(t.payload)},removeLine:(e,t)=>{var n=Ir(e).lines.findIndex(r=>r===t.payload);n!==-1&&e.lines.splice(n,1)}}}),{addDot:OK,removeDot:TK,addArea:jK,removeArea:CK,addLine:MK,removeLine:kK}=FC.actions,Dq=FC.reducer,zq=x.createContext(void 0),Pq=e=>{var{children:t}=e,[n]=x.useState("".concat(cu("recharts"),"-clip")),r=Y0();if(r==null)return null;var{x:o,y:u,width:s,height:f}=r;return x.createElement(zq.Provider,{value:n},x.createElement("defs",null,x.createElement("clipPath",{id:n},x.createElement("rect",{x:o,y:u,height:f,width:s}))),t)};function zo(e,t){for(var n in e)if({}.hasOwnProperty.call(e,n)&&(!{}.hasOwnProperty.call(t,n)||e[n]!==t[n]))return!1;for(var r in t)if({}.hasOwnProperty.call(t,r)&&!{}.hasOwnProperty.call(e,r))return!1;return!0}function WC(e,t,n){if(t<1)return[];if(t===1&&n===void 0)return e;for(var r=[],o=0;o<e.length;o+=t)r.push(e[o]);return r}function Rq(e,t,n){var r={width:e.width+t.width,height:e.height+t.height};return kq(r,n)}function Nq(e,t,n){var r=n==="width",{x:o,y:u,width:s,height:f}=e;return t===1?{start:r?o:u,end:r?o+s:u+f}:{start:r?o+s:u+f,end:r?o:u}}function cf(e,t,n,r,o){if(e*t<e*r||e*t>e*o)return!1;var u=n();return e*(t-e*u/2-r)>=0&&e*(t+e*u/2-o)<=0}function Lq(e,t){return WC(e,t+1)}function $q(e,t,n,r,o){for(var u=(r||[]).slice(),{start:s,end:f}=t,d=0,h=1,p=s,g=function(){var S=r?.[d];if(S===void 0)return{v:WC(r,h)};var A=d,w,j=()=>(w===void 0&&(w=n(S,A)),w),M=S.coordinate,k=d===0||cf(e,M,j,p,f);k||(d=0,p=s,h+=1),k&&(p=M+e*(j()/2+o),d+=h)},y;h<=u.length;)if(y=g(),y)return y.v;return[]}function UA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Xt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?UA(Object(n),!0).forEach(function(r){Uq(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):UA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function Uq(e,t,n){return(t=Bq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Bq(e){var t=qq(e,"string");return typeof t=="symbol"?t:t+""}function qq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Iq(e,t,n,r,o){for(var u=(r||[]).slice(),s=u.length,{start:f}=t,{end:d}=t,h=function(y){var b=u[y],S,A=()=>(S===void 0&&(S=n(b,y)),S);if(y===s-1){var w=e*(b.coordinate+e*A()/2-d);u[y]=b=Xt(Xt({},b),{},{tickCoord:w>0?b.coordinate-w*e:b.coordinate})}else u[y]=b=Xt(Xt({},b),{},{tickCoord:b.coordinate});var j=cf(e,b.tickCoord,A,f,d);j&&(d=b.tickCoord-e*(A()/2+o),u[y]=Xt(Xt({},b),{},{isShow:!0}))},p=s-1;p>=0;p--)h(p);return u}function Hq(e,t,n,r,o,u){var s=(r||[]).slice(),f=s.length,{start:d,end:h}=t;if(u){var p=r[f-1],g=n(p,f-1),y=e*(p.coordinate+e*g/2-h);s[f-1]=p=Xt(Xt({},p),{},{tickCoord:y>0?p.coordinate-y*e:p.coordinate});var b=cf(e,p.tickCoord,()=>g,d,h);b&&(h=p.tickCoord-e*(g/2+o),s[f-1]=Xt(Xt({},p),{},{isShow:!0}))}for(var S=u?f-1:f,A=function(M){var k=s[M],P,D=()=>(P===void 0&&(P=n(k,M)),P);if(M===0){var L=e*(k.coordinate-e*D()/2-d);s[M]=k=Xt(Xt({},k),{},{tickCoord:L<0?k.coordinate-L*e:k.coordinate})}else s[M]=k=Xt(Xt({},k),{},{tickCoord:k.coordinate});var Y=cf(e,k.tickCoord,D,d,h);Y&&(d=k.tickCoord+e*(D()/2+o),s[M]=Xt(Xt({},k),{},{isShow:!0}))},w=0;w<S;w++)A(w);return s}function K0(e,t,n){var{tick:r,ticks:o,viewBox:u,minTickGap:s,orientation:f,interval:d,tickFormatter:h,unit:p,angle:g}=e;if(!o||!o.length||!r)return[];if(we(d)||$o.isSsr){var y;return(y=Lq(o,we(d)?d:0))!==null&&y!==void 0?y:[]}var b=[],S=f==="top"||f==="bottom"?"width":"height",A=p&&S==="width"?uu(p,{fontSize:t,letterSpacing:n}):{width:0,height:0},w=(k,P)=>{var D=typeof h=="function"?h(k.value,P):k.value;return S==="width"?Rq(uu(D,{fontSize:t,letterSpacing:n}),A,g):uu(D,{fontSize:t,letterSpacing:n})[S]},j=o.length>=2?Bn(o[1].coordinate-o[0].coordinate):1,M=Nq(u,j,S);return d==="equidistantPreserveStart"?$q(j,M,w,o,s):(d==="preserveStart"||d==="preserveStartEnd"?b=Hq(j,M,w,o,s,d==="preserveStartEnd"):b=Iq(j,M,w,o,s),b.filter(k=>k.isShow))}var Yq=e=>{var{ticks:t,label:n,labelGapWithTick:r=5,tickSize:o=0,tickMargin:u=0}=e,s=0;if(t){Array.from(t).forEach(p=>{if(p){var g=p.getBoundingClientRect();g.width>s&&(s=g.width)}});var f=n?n.getBoundingClientRect().width:0,d=o+u,h=s+d+f+(n?r:0);return Math.round(h)}return 0},Gq=["axisLine","width","height","className","hide","ticks"],Kq=["viewBox"],Xq=["viewBox"];function ev(e,t){if(e==null)return{};var n,r,o=Vq(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(r=0;r<u.length;r++)n=u[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function Vq(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function wi(){return wi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},wi.apply(null,arguments)}function BA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function wt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?BA(Object(n),!0).forEach(function(r){Zq(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):BA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function Zq(e,t,n){return(t=Qq(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Qq(e){var t=Fq(e,"string");return typeof t=="symbol"?t:t+""}function Fq(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var X0={x:0,y:0,width:0,height:0,viewBox:{x:0,y:0,width:0,height:0},orientation:"bottom",ticks:[],stroke:"#666",tickLine:!0,axisLine:!0,tick:!0,mirror:!1,minTickGap:5,tickSize:6,tickMargin:2,interval:"preserveEnd"};function Wq(e){var{x:t,y:n,width:r,height:o,orientation:u,mirror:s,axisLine:f,otherSvgProps:d}=e;if(!f)return null;var h=wt(wt(wt({},d),mr(f)),{},{fill:"none"});if(u==="top"||u==="bottom"){var p=+(u==="top"&&!s||u==="bottom"&&s);h=wt(wt({},h),{},{x1:t,y1:n+p*o,x2:t+r,y2:n+p*o})}else{var g=+(u==="left"&&!s||u==="right"&&s);h=wt(wt({},h),{},{x1:t+g*r,y1:n,x2:t+g*r,y2:n+o})}return x.createElement("line",wi({},h,{className:nt("recharts-cartesian-axis-line",Tf(f,"className"))}))}function Jq(e,t,n,r,o,u,s,f,d){var h,p,g,y,b,S,A=f?-1:1,w=e.tickSize||s,j=we(e.tickCoord)?e.tickCoord:e.coordinate;switch(u){case"top":h=p=e.coordinate,y=n+ +!f*o,g=y-A*w,S=g-A*d,b=j;break;case"left":g=y=e.coordinate,p=t+ +!f*r,h=p-A*w,b=h-A*d,S=j;break;case"right":g=y=e.coordinate,p=t+ +f*r,h=p+A*w,b=h+A*d,S=j;break;default:h=p=e.coordinate,y=n+ +f*o,g=y+A*w,S=g+A*d,b=j;break}return{line:{x1:h,y1:g,x2:p,y2:y},tick:{x:b,y:S}}}function eI(e,t){switch(e){case"left":return t?"start":"end";case"right":return t?"end":"start";default:return"middle"}}function tI(e,t){switch(e){case"left":case"right":return"middle";case"top":return t?"start":"end";default:return t?"end":"start"}}function nI(e){var{option:t,tickProps:n,value:r}=e,o,u=nt(n.className,"recharts-cartesian-axis-tick-value");if(x.isValidElement(t))o=x.cloneElement(t,wt(wt({},n),{},{className:u}));else if(typeof t=="function")o=t(wt(wt({},n),{},{className:u}));else{var s="recharts-cartesian-axis-tick-value";typeof t!="boolean"&&(s=nt(s,t?.className)),o=x.createElement(I0,wi({},n,{className:s}),r)}return o}function rI(e){var{ticks:t=[],tick:n,tickLine:r,stroke:o,tickFormatter:u,unit:s,padding:f,tickTextProps:d,orientation:h,mirror:p,x:g,y,width:b,height:S,tickSize:A,tickMargin:w,fontSize:j,letterSpacing:M,getTicksConfig:k,events:P}=e,D=K0(wt(wt({},k),{},{ticks:t}),j,M),L=eI(h,p),Y=tI(h,p),Q=mr(k),W=Af(n),le={};typeof r=="object"&&(le=r);var te=wt(wt({},Q),{},{fill:"none"},le),ae=D.map((ue,ge)=>{var{line:ye,tick:$}=Jq(ue,g,y,b,S,h,A,p,w),X=wt(wt(wt(wt({textAnchor:L,verticalAnchor:Y},Q),{},{stroke:"none",fill:o},W),$),{},{index:ge,payload:ue,visibleTicksCount:D.length,tickFormatter:u,padding:f},d);return x.createElement(Lo,wi({className:"recharts-cartesian-axis-tick",key:"tick-".concat(ue.value,"-").concat(ue.coordinate,"-").concat(ue.tickCoord)},Iz(P,ue,ge)),r&&x.createElement("line",wi({},te,ye,{className:nt("recharts-cartesian-axis-tick-line",Tf(r,"className"))})),n&&x.createElement(nI,{option:n,tickProps:X,value:"".concat(typeof u=="function"?u(ue.value,ge):ue.value).concat(s||"")}))});return ae.length>0?x.createElement("g",{className:"recharts-cartesian-axis-ticks"},ae):null}var aI=x.forwardRef((e,t)=>{var{axisLine:n,width:r,height:o,className:u,hide:s,ticks:f}=e,d=ev(e,Gq),[h,p]=x.useState(""),[g,y]=x.useState(""),b=x.useRef(null);x.useImperativeHandle(t,()=>({getCalculatedWidth:()=>{var A;return Yq({ticks:b.current,label:(A=e.labelRef)===null||A===void 0?void 0:A.current,labelGapWithTick:5,tickSize:e.tickSize,tickMargin:e.tickMargin})}}));var S=x.useCallback(A=>{if(A){var w=A.getElementsByClassName("recharts-cartesian-axis-tick-value");b.current=w;var j=w[0];if(j){var M=window.getComputedStyle(j),k=M.fontSize,P=M.letterSpacing;(k!==h||P!==g)&&(p(k),y(P))}}},[h,g]);return s||r!=null&&r<=0||o!=null&&o<=0?null:x.createElement(Lo,{className:nt("recharts-cartesian-axis",u),ref:S},x.createElement(Wq,{x:e.x,y:e.y,width:r,height:o,orientation:e.orientation,mirror:e.mirror,axisLine:n,otherSvgProps:mr(e)}),x.createElement(rI,{ticks:f,tick:e.tick,tickLine:e.tickLine,stroke:e.stroke,tickFormatter:e.tickFormatter,unit:e.unit,padding:e.padding,tickTextProps:e.tickTextProps,orientation:e.orientation,mirror:e.mirror,x:e.x,y:e.y,width:e.width,height:e.height,tickSize:e.tickSize,tickMargin:e.tickMargin,fontSize:h,letterSpacing:g,getTicksConfig:e,events:d}),x.createElement(cB,{x:e.x,y:e.y,width:e.width,height:e.height},x.createElement(xB,{label:e.label,labelRef:e.labelRef}),e.children))}),iI=x.memo(aI,(e,t)=>{var{viewBox:n}=e,r=ev(e,Kq),{viewBox:o}=t,u=ev(t,Xq);return zo(n,o)&&zo(r,u)}),V0=x.forwardRef((e,t)=>{var n=Gn(e,X0);return x.createElement(iI,wi({},n,{ref:t}))});V0.displayName="CartesianAxis";var oI=["x1","y1","x2","y2","key"],lI=["offset"],uI=["xAxisId","yAxisId"],sI=["xAxisId","yAxisId"];function qA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Vt(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?qA(Object(n),!0).forEach(function(r){cI(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):qA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function cI(e,t,n){return(t=fI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function fI(e){var t=dI(e,"string");return typeof t=="symbol"?t:t+""}function dI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function fi(){return fi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},fi.apply(null,arguments)}function ff(e,t){if(e==null)return{};var n,r,o=hI(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(r=0;r<u.length;r++)n=u[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function hI(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var pI=e=>{var{fill:t}=e;if(!t||t==="none")return null;var{fillOpacity:n,x:r,y:o,width:u,height:s,ry:f}=e;return x.createElement("rect",{x:r,y:o,ry:f,width:u,height:s,stroke:"none",fill:t,fillOpacity:n,className:"recharts-cartesian-grid-bg"})};function JC(e,t){var n;if(x.isValidElement(e))n=x.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var{x1:r,y1:o,x2:u,y2:s,key:f}=t,d=ff(t,oI),h=mr(d),{offset:p}=h,g=ff(h,lI);n=x.createElement("line",fi({},g,{x1:r,y1:o,x2:u,y2:s,fill:"none",key:f}))}return n}function mI(e){var{x:t,width:n,horizontal:r=!0,horizontalPoints:o}=e;if(!r||!o||!o.length)return null;var{xAxisId:u,yAxisId:s}=e,f=ff(e,uI),d=o.map((h,p)=>{var g=Vt(Vt({},f),{},{x1:t,y1:h,x2:t+n,y2:h,key:"line-".concat(p),index:p});return JC(r,g)});return x.createElement("g",{className:"recharts-cartesian-grid-horizontal"},d)}function gI(e){var{y:t,height:n,vertical:r=!0,verticalPoints:o}=e;if(!r||!o||!o.length)return null;var{xAxisId:u,yAxisId:s}=e,f=ff(e,sI),d=o.map((h,p)=>{var g=Vt(Vt({},f),{},{x1:h,y1:t,x2:h,y2:t+n,key:"line-".concat(p),index:p});return JC(r,g)});return x.createElement("g",{className:"recharts-cartesian-grid-vertical"},d)}function vI(e){var{horizontalFill:t,fillOpacity:n,x:r,y:o,width:u,height:s,horizontalPoints:f,horizontal:d=!0}=e;if(!d||!t||!t.length)return null;var h=f.map(g=>Math.round(g+o-o)).sort((g,y)=>g-y);o!==h[0]&&h.unshift(0);var p=h.map((g,y)=>{var b=!h[y+1],S=b?o+s-g:h[y+1]-g;if(S<=0)return null;var A=y%t.length;return x.createElement("rect",{key:"react-".concat(y),y:g,x:r,height:S,width:u,stroke:"none",fill:t[A],fillOpacity:n,className:"recharts-cartesian-grid-bg"})});return x.createElement("g",{className:"recharts-cartesian-gridstripes-horizontal"},p)}function yI(e){var{vertical:t=!0,verticalFill:n,fillOpacity:r,x:o,y:u,width:s,height:f,verticalPoints:d}=e;if(!t||!n||!n.length)return null;var h=d.map(g=>Math.round(g+o-o)).sort((g,y)=>g-y);o!==h[0]&&h.unshift(0);var p=h.map((g,y)=>{var b=!h[y+1],S=b?o+s-g:h[y+1]-g;if(S<=0)return null;var A=y%n.length;return x.createElement("rect",{key:"react-".concat(y),x:g,y:u,width:S,height:f,stroke:"none",fill:n[A],fillOpacity:r,className:"recharts-cartesian-grid-bg"})});return x.createElement("g",{className:"recharts-cartesian-gridstripes-vertical"},p)}var bI=(e,t)=>{var{xAxis:n,width:r,height:o,offset:u}=e;return QO(K0(Vt(Vt(Vt({},X0),n),{},{ticks:FO(n),viewBox:{x:0,y:0,width:r,height:o}})),u.left,u.left+u.width,t)},xI=(e,t)=>{var{yAxis:n,width:r,height:o,offset:u}=e;return QO(K0(Vt(Vt(Vt({},X0),n),{},{ticks:FO(n),viewBox:{x:0,y:0,width:r,height:o}})),u.top,u.top+u.height,t)},wI={horizontal:!0,vertical:!0,horizontalPoints:[],verticalPoints:[],stroke:"#ccc",fill:"none",verticalFill:[],horizontalFill:[],xAxisId:0,yAxisId:0};function eM(e){var t=iT(),n=oT(),r=aT(),o=Vt(Vt({},Gn(e,wI)),{},{x:we(e.x)?e.x:r.left,y:we(e.y)?e.y:r.top,width:we(e.width)?e.width:r.width,height:we(e.height)?e.height:r.height}),{xAxisId:u,yAxisId:s,x:f,y:d,width:h,height:p,syncWithTicks:g,horizontalValues:y,verticalValues:b}=o,S=jn(),A=ve(W=>aA(W,"xAxis",u,S)),w=ve(W=>aA(W,"yAxis",s,S));if(!we(h)||h<=0||!we(p)||p<=0||!we(f)||f!==+f||!we(d)||d!==+d)return null;var j=o.verticalCoordinatesGenerator||bI,M=o.horizontalCoordinatesGenerator||xI,{horizontalPoints:k,verticalPoints:P}=o;if((!k||!k.length)&&typeof M=="function"){var D=y&&y.length,L=M({yAxis:w?Vt(Vt({},w),{},{ticks:D?y:w.ticks}):void 0,width:t,height:n,offset:r},D?!0:g);Gc(Array.isArray(L),"horizontalCoordinatesGenerator should return Array but instead it returned [".concat(typeof L,"]")),Array.isArray(L)&&(k=L)}if((!P||!P.length)&&typeof j=="function"){var Y=b&&b.length,Q=j({xAxis:A?Vt(Vt({},A),{},{ticks:Y?b:A.ticks}):void 0,width:t,height:n,offset:r},Y?!0:g);Gc(Array.isArray(Q),"verticalCoordinatesGenerator should return Array but instead it returned [".concat(typeof Q,"]")),Array.isArray(Q)&&(P=Q)}return x.createElement("g",{className:"recharts-cartesian-grid"},x.createElement(pI,{fill:o.fill,fillOpacity:o.fillOpacity,x:o.x,y:o.y,width:o.width,height:o.height,ry:o.ry}),x.createElement(vI,fi({},o,{horizontalPoints:k})),x.createElement(yI,fi({},o,{verticalPoints:P})),x.createElement(mI,fi({},o,{offset:r,horizontalPoints:k,xAxis:A,yAxis:w})),x.createElement(gI,fi({},o,{offset:r,verticalPoints:P,xAxis:A,yAxis:w})))}eM.displayName="CartesianGrid";var tM=(e,t,n,r)=>aC(e,"xAxis",t,r),nM=(e,t,n,r)=>rC(e,"xAxis",t,r),rM=(e,t,n,r)=>aC(e,"yAxis",n,r),aM=(e,t,n,r)=>rC(e,"yAxis",n,r),SI=G([rt,tM,rM,nM,aM],(e,t,n,r,o)=>$a(e,"xAxis")?kg(t,r,!1):kg(n,o,!1)),AI=(e,t,n,r,o)=>o;function EI(e){return e.type==="line"}var OI=G([Tj,AI],(e,t)=>e.filter(EI).find(n=>n.id===t)),TI=G([rt,tM,rM,nM,aM,OI,SI,p0],(e,t,n,r,o,u,s,f)=>{var{chartData:d,dataStartIndex:h,dataEndIndex:p}=f;if(!(u==null||t==null||n==null||r==null||o==null||r.length===0||o.length===0||s==null)){var{dataKey:g,data:y}=u,b;if(y!=null&&y.length>0?b=y:b=d?.slice(h,p+1),b!=null)return ZI({layout:e,xAxis:t,yAxis:n,xAxisTicks:r,yAxisTicks:o,dataKey:g,bandSize:s,displayedData:b})}});function jI(e){var t=Af(e),n=3,r=2;if(t!=null){var{r:o,strokeWidth:u}=t,s=Number(o),f=Number(u);return(Number.isNaN(s)||s<0)&&(s=n),(Number.isNaN(f)||f<0)&&(f=r),{r:s,strokeWidth:f}}return{r:n,strokeWidth:r}}var CI=["id"],MI=["type","layout","connectNulls","needClip"],kI=["activeDot","animateNewValues","animationBegin","animationDuration","animationEasing","connectNulls","dot","hide","isAnimationActive","label","legendType","xAxisId","yAxisId","id"];function IA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Sn(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?IA(Object(n),!0).forEach(function(r){_I(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):IA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function _I(e,t,n){return(t=DI(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function DI(e){var t=zI(e,"string");return typeof t=="symbol"?t:t+""}function zI(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Z0(e,t){if(e==null)return{};var n,r,o=PI(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(r=0;r<u.length;r++)n=u[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function PI(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function Si(){return Si=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Si.apply(null,arguments)}var RI=e=>{var{dataKey:t,name:n,stroke:r,legendType:o,hide:u}=e;return[{inactive:u,dataKey:t,type:o,color:r,value:WO(n,t),payload:e}]};function NI(e){var{dataKey:t,data:n,stroke:r,strokeWidth:o,fill:u,name:s,hide:f,unit:d}=e;return{dataDefinedOnItem:n,positions:void 0,settings:{stroke:r,strokeWidth:o,fill:u,dataKey:t,nameKey:void 0,name:WO(s,t),hide:f,type:e.tooltipType,color:e.stroke,unit:d}}}var iM=(e,t)=>"".concat(t,"px ").concat(e-t,"px");function LI(e,t){for(var n=e.length%2!==0?[...e,0]:e,r=[],o=0;o<t;++o)r=[...r,...n];return r}var $I=(e,t,n)=>{var r=n.reduce((g,y)=>g+y);if(!r)return iM(t,e);for(var o=Math.floor(e/r),u=e%r,s=t-e,f=[],d=0,h=0;d<n.length;h+=n[d],++d)if(h+n[d]>u){f=[...n.slice(0,d),u-h];break}var p=f.length%2===0?[0,s]:[s];return[...LI(n,o),...f,...p].map(g=>"".concat(g,"px")).join(", ")};function UI(e,t){var n;if(x.isValidElement(e))n=x.cloneElement(e,t);else if(typeof e=="function")n=e(t);else{var r=nt("recharts-line-dot",typeof e!="boolean"?e.className:"");n=x.createElement(HC,Si({},t,{className:r}))}return n}function BI(e,t){return e==null?!1:t?!0:e.length===1}function qI(e){var{clipPathId:t,points:n,props:r}=e,{dot:o,dataKey:u,needClip:s}=r;if(!BI(n,o))return null;var{id:f}=r,d=Z0(r,CI),h=GC(o),p=mr(d),g=lz(o),y=n.map((S,A)=>{var w=Sn(Sn(Sn({key:"dot-".concat(A),r:3},p),g),{},{index:A,cx:S.x,cy:S.y,dataKey:u,value:S.value,payload:S.payload,points:n});return UI(o,w)}),b={clipPath:s?"url(#clipPath-".concat(h?"":"dots-").concat(t,")"):void 0};return x.createElement(Lo,Si({className:"recharts-line-dots",key:"dots"},b),y)}function II(e){var{showLabels:t,children:n,points:r}=e,o=x.useMemo(()=>r?.map(u=>{var s={x:u.x,y:u.y,width:0,height:0};return Sn(Sn({},s),{},{value:u.value,payload:u.payload,viewBox:s,parentViewBox:void 0,fill:void 0})}),[r]);return x.createElement(_B,{value:t?o:null},n)}function HA(e){var{clipPathId:t,pathRef:n,points:r,strokeDasharray:o,props:u}=e,{type:s,layout:f,connectNulls:d,needClip:h}=u,p=Z0(u,MI),g=Sn(Sn({},In(p)),{},{fill:"none",className:"recharts-line-curve",clipPath:h?"url(#clipPath-".concat(t,")"):void 0,points:r,type:s,layout:f,connectNulls:d,strokeDasharray:o??u.strokeDasharray});return x.createElement(x.Fragment,null,r?.length>1&&x.createElement(sT,Si({},g,{pathRef:n})),x.createElement(qI,{points:r,clipPathId:t,props:u}))}function HI(e){try{return e&&e.getTotalLength&&e.getTotalLength()||0}catch{return 0}}function YI(e){var{clipPathId:t,props:n,pathRef:r,previousPointsRef:o,longestAnimatedLengthRef:u}=e,{points:s,strokeDasharray:f,isAnimationActive:d,animationBegin:h,animationDuration:p,animationEasing:g,animateNewValues:y,width:b,height:S,onAnimationEnd:A,onAnimationStart:w}=n,j=o.current,M=pT(n,"recharts-line-"),[k,P]=x.useState(!1),D=!k,L=x.useCallback(()=>{typeof A=="function"&&A(),P(!1)},[A]),Y=x.useCallback(()=>{typeof w=="function"&&w(),P(!0)},[w]),Q=HI(r.current),W=u.current;return x.createElement(II,{points:s,showLabels:D},n.children,x.createElement(hT,{animationId:M,begin:h,duration:p,isActive:d,easing:g,onAnimationEnd:L,onAnimationStart:Y,key:M},le=>{var te=Rr(W,Q+W,le),ae=Math.min(te,Q),ue;if(d)if(f){var ge="".concat(f).split(/[,\s]+/gim).map(X=>parseFloat(X));ue=$I(ae,Q,ge)}else ue=iM(Q,ae);else ue=f==null?void 0:String(f);if(j){var ye=j.length/s.length,$=le===1?s:s.map((X,oe)=>{var fe=Math.floor(oe*ye);if(j[fe]){var Se=j[fe];return Sn(Sn({},X),{},{x:Rr(Se.x,X.x,le),y:Rr(Se.y,X.y,le)})}return y?Sn(Sn({},X),{},{x:Rr(b*2,X.x,le),y:Rr(S/2,X.y,le)}):Sn(Sn({},X),{},{x:X.x,y:X.y})});return o.current=$,x.createElement(HA,{props:n,points:$,clipPathId:t,pathRef:r,strokeDasharray:ue})}return le>0&&Q>0&&(o.current=s,u.current=ae),x.createElement(HA,{props:n,points:s,clipPathId:t,pathRef:r,strokeDasharray:ue})}),x.createElement(PB,{label:n.label}))}function GI(e){var{clipPathId:t,props:n}=e,r=x.useRef(null),o=x.useRef(0),u=x.useRef(null);return x.createElement(YI,{props:n,clipPathId:t,previousPointsRef:r,longestAnimatedLengthRef:o,pathRef:u})}var KI=(e,t)=>({x:e.x,y:e.y,value:e.value,errorVal:en(e.payload,t)});class XI extends x.Component{render(){var{hide:t,dot:n,points:r,className:o,xAxisId:u,yAxisId:s,top:f,left:d,width:h,height:p,id:g,needClip:y}=this.props;if(t)return null;var b=nt("recharts-line",o),S=g,{r:A,strokeWidth:w}=jI(n),j=GC(n),M=A*2+w;return x.createElement(x.Fragment,null,x.createElement(Lo,{className:b},y&&x.createElement("defs",null,x.createElement(Aq,{clipPathId:S,xAxisId:u,yAxisId:s}),!j&&x.createElement("clipPath",{id:"clipPath-dots-".concat(S)},x.createElement("rect",{x:d-M/2,y:f-M/2,width:h+M,height:p+M}))),x.createElement(Sq,{xAxisId:u,yAxisId:s,data:r,dataPointFormatter:KI,errorBarOffset:0},x.createElement(GI,{props:this.props,clipPathId:S}))),x.createElement(pq,{activeDot:this.props.activeDot,points:r,mainColor:this.props.stroke,itemDataKey:this.props.dataKey}))}}var oM={activeDot:!0,animateNewValues:!0,animationBegin:0,animationDuration:1500,animationEasing:"ease",connectNulls:!1,dot:!0,fill:"#fff",hide:!1,isAnimationActive:!$o.isSsr,label:!1,legendType:"line",stroke:"#3182bd",strokeWidth:1,xAxisId:0,yAxisId:0};function VI(e){var t=Gn(e,oM),{activeDot:n,animateNewValues:r,animationBegin:o,animationDuration:u,animationEasing:s,connectNulls:f,dot:d,hide:h,isAnimationActive:p,label:g,legendType:y,xAxisId:b,yAxisId:S,id:A}=t,w=Z0(t,kI),{needClip:j}=ZC(b,S),M=Y0(),k=Yv(),P=jn(),D=ve(le=>TI(le,b,S,P,A));if(k!=="horizontal"&&k!=="vertical"||D==null||M==null)return null;var{height:L,width:Y,x:Q,y:W}=M;return x.createElement(XI,Si({},w,{id:A,connectNulls:f,dot:d,activeDot:n,animateNewValues:r,animationBegin:o,animationDuration:u,animationEasing:s,isAnimationActive:p,hide:h,label:g,legendType:y,xAxisId:b,yAxisId:S,points:D,layout:k,height:L,width:Y,left:Q,top:W,needClip:j}))}function ZI(e){var{layout:t,xAxis:n,yAxis:r,xAxisTicks:o,yAxisTicks:u,dataKey:s,bandSize:f,displayedData:d}=e;return d.map((h,p)=>{var g=en(h,s);if(t==="horizontal"){var y=NS({axis:n,ticks:o,bandSize:f,entry:h,index:p}),b=_t(g)?null:r.scale(g);return{x:y,y:b,value:g,payload:h}}var S=_t(g)?null:n.scale(g),A=NS({axis:r,ticks:u,bandSize:f,entry:h,index:p});return S==null||A==null?null:{x:S,y:A,value:g,payload:h}}).filter(Boolean)}function QI(e){var t=Gn(e,oM),n=jn();return x.createElement(YB,{id:t.id,type:"line"},r=>x.createElement(x.Fragment,null,x.createElement(UB,{legendPayload:RI(t)}),x.createElement(LB,{fn:NI,args:t}),x.createElement(QB,{type:"line",id:r,data:t.data,xAxisId:t.xAxisId,yAxisId:t.yAxisId,zAxisId:0,dataKey:t.dataKey,hide:t.hide,isPanorama:n}),x.createElement(VI,Si({},t,{id:r}))))}var lM=x.memo(QI);lM.displayName="Line";var FI=["dangerouslySetInnerHTML","ticks"],WI=["id"],JI=["domain"],eH=["domain"];function tv(){return tv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},tv.apply(null,arguments)}function df(e,t){if(e==null)return{};var n,r,o=tH(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(r=0;r<u.length;r++)n=u[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function tH(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function nH(e){var t=Zt();return x.useLayoutEffect(()=>(t(tq(e)),()=>{t(nq(e))}),[e,t]),null}var rH=e=>{var{xAxisId:t,className:n}=e,r=ve(eT),o=jn(),u="xAxis",s=ve(w=>Go(w,u,t,o)),f=ve(w=>nC(w,u,t,o)),d=ve(w=>R9(w,t)),h=ve(w=>q9(w,t)),p=ve(w=>Sj(w,t));if(d==null||h==null||p==null)return null;var{dangerouslySetInnerHTML:g,ticks:y}=e,b=df(e,FI),{id:S}=p,A=df(p,WI);return x.createElement(V0,tv({},b,A,{scale:s,x:h.x,y:h.y,width:d.width,height:d.height,className:nt("recharts-".concat(u," ").concat(u),n),viewBox:r,ticks:f}))},aH={allowDataOverflow:bn.allowDataOverflow,allowDecimals:bn.allowDecimals,allowDuplicatedCategory:bn.allowDuplicatedCategory,height:bn.height,hide:!1,mirror:bn.mirror,orientation:bn.orientation,padding:bn.padding,reversed:bn.reversed,scale:bn.scale,tickCount:bn.tickCount,type:bn.type,xAxisId:0},iH=e=>{var t,n,r,o,u,s=Gn(e,aH);return x.createElement(x.Fragment,null,x.createElement(nH,{interval:(t=s.interval)!==null&&t!==void 0?t:"preserveEnd",id:s.xAxisId,scale:s.scale,type:s.type,padding:s.padding,allowDataOverflow:s.allowDataOverflow,domain:s.domain,dataKey:s.dataKey,allowDuplicatedCategory:s.allowDuplicatedCategory,allowDecimals:s.allowDecimals,tickCount:s.tickCount,includeHidden:(n=s.includeHidden)!==null&&n!==void 0?n:!1,reversed:s.reversed,ticks:s.ticks,height:s.height,orientation:s.orientation,mirror:s.mirror,hide:s.hide,unit:s.unit,name:s.name,angle:(r=s.angle)!==null&&r!==void 0?r:0,minTickGap:(o=s.minTickGap)!==null&&o!==void 0?o:5,tick:(u=s.tick)!==null&&u!==void 0?u:!0,tickFormatter:s.tickFormatter}),x.createElement(rH,s))},oH=(e,t)=>{var{domain:n}=e,r=df(e,JI),{domain:o}=t,u=df(t,eH);return zo(r,u)?Array.isArray(n)&&n.length===2&&Array.isArray(o)&&o.length===2?n[0]===o[0]&&n[1]===o[1]:zo({domain:n},{domain:o}):!1},uM=x.memo(iH,oH);uM.displayName="XAxis";var lH=["dangerouslySetInnerHTML","ticks"],uH=["id"],sH=["domain"],cH=["domain"];function nv(){return nv=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},nv.apply(null,arguments)}function hf(e,t){if(e==null)return{};var n,r,o=fH(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(r=0;r<u.length;r++)n=u[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function fH(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function dH(e){var t=Zt();return x.useLayoutEffect(()=>(t(rq(e)),()=>{t(aq(e))}),[e,t]),null}var hH=e=>{var{yAxisId:t,className:n,width:r,label:o}=e,u=x.useRef(null),s=x.useRef(null),f=ve(eT),d=jn(),h=Zt(),p="yAxis",g=ve(D=>Go(D,p,t,d)),y=ve(D=>Y9(D,t)),b=ve(D=>H9(D,t)),S=ve(D=>nC(D,p,t,d)),A=ve(D=>Aj(D,t));if(x.useLayoutEffect(()=>{if(!(r!=="auto"||!y||H0(o)||x.isValidElement(o)||A==null)){var D=u.current;if(D){var L=D.getCalculatedWidth();Math.round(y.width)!==Math.round(L)&&h(iq({id:t,width:L}))}}},[S,y,h,o,t,r,A]),y==null||b==null||A==null)return null;var{dangerouslySetInnerHTML:w,ticks:j}=e,M=hf(e,lH),{id:k}=A,P=hf(A,uH);return x.createElement(V0,nv({},M,P,{ref:u,labelRef:s,scale:g,x:b.x,y:b.y,tickTextProps:r==="auto"?{width:void 0}:{width:r},width:y.width,height:y.height,className:nt("recharts-".concat(p," ").concat(p),n),viewBox:f,ticks:S}))},pH={allowDataOverflow:xn.allowDataOverflow,allowDecimals:xn.allowDecimals,allowDuplicatedCategory:xn.allowDuplicatedCategory,hide:!1,mirror:xn.mirror,orientation:xn.orientation,padding:xn.padding,reversed:xn.reversed,scale:xn.scale,tickCount:xn.tickCount,type:xn.type,width:xn.width,yAxisId:0},mH=e=>{var t,n,r,o,u,s=Gn(e,pH);return x.createElement(x.Fragment,null,x.createElement(dH,{interval:(t=s.interval)!==null&&t!==void 0?t:"preserveEnd",id:s.yAxisId,scale:s.scale,type:s.type,domain:s.domain,allowDataOverflow:s.allowDataOverflow,dataKey:s.dataKey,allowDuplicatedCategory:s.allowDuplicatedCategory,allowDecimals:s.allowDecimals,tickCount:s.tickCount,padding:s.padding,includeHidden:(n=s.includeHidden)!==null&&n!==void 0?n:!1,reversed:s.reversed,ticks:s.ticks,width:s.width,orientation:s.orientation,mirror:s.mirror,hide:s.hide,unit:s.unit,name:s.name,angle:(r=s.angle)!==null&&r!==void 0?r:0,minTickGap:(o=s.minTickGap)!==null&&o!==void 0?o:5,tick:(u=s.tick)!==null&&u!==void 0?u:!0,tickFormatter:s.tickFormatter}),x.createElement(hH,s))},gH=(e,t)=>{var{domain:n}=e,r=hf(e,sH),{domain:o}=t,u=hf(t,cH);return zo(r,u)?Array.isArray(n)&&n.length===2&&Array.isArray(o)&&o.length===2?n[0]===o[0]&&n[1]===o[1]:zo({domain:n},{domain:o}):!1},sM=x.memo(mH,gH);sM.displayName="YAxis";var tg={exports:{}},ng={};/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var YA;function vH(){if(YA)return ng;YA=1;var e=vf();function t(d,h){return d===h&&(d!==0||1/d===1/h)||d!==d&&h!==h}var n=typeof Object.is=="function"?Object.is:t,r=e.useSyncExternalStore,o=e.useRef,u=e.useEffect,s=e.useMemo,f=e.useDebugValue;return ng.useSyncExternalStoreWithSelector=function(d,h,p,g,y){var b=o(null);if(b.current===null){var S={hasValue:!1,value:null};b.current=S}else S=b.current;b=s(function(){function w(D){if(!j){if(j=!0,M=D,D=g(D),y!==void 0&&S.hasValue){var L=S.value;if(y(L,D))return k=L}return k=D}if(L=k,n(M,D))return L;var Y=g(D);return y!==void 0&&y(L,Y)?(M=D,L):(M=D,k=Y)}var j=!1,M,k,P=p===void 0?null:p;return[function(){return w(h())},P===null?void 0:function(){return w(P())}]},[h,p,g,y]);var A=r(d,b[0],b[1]);return u(function(){S.hasValue=!0,S.value=A},[A]),f(A),A},ng}var GA;function yH(){return GA||(GA=1,tg.exports=vH()),tg.exports}yH();function bH(e){e()}function xH(){let e=null,t=null;return{clear(){e=null,t=null},notify(){bH(()=>{let n=e;for(;n;)n.callback(),n=n.next})},get(){const n=[];let r=e;for(;r;)n.push(r),r=r.next;return n},subscribe(n){let r=!0;const o=t={callback:n,next:null,prev:t};return o.prev?o.prev.next=o:e=o,function(){!r||e===null||(r=!1,o.next?o.next.prev=o.prev:t=o.prev,o.prev?o.prev.next=o.next:e=o.next)}}}}var KA={notify(){},get:()=>[]};function wH(e,t){let n,r=KA,o=0,u=!1;function s(A){p();const w=r.subscribe(A);let j=!1;return()=>{j||(j=!0,w(),g())}}function f(){r.notify()}function d(){S.onStateChange&&S.onStateChange()}function h(){return u}function p(){o++,n||(n=e.subscribe(d),r=xH())}function g(){o--,n&&o===0&&(n(),n=void 0,r.clear(),r=KA)}function y(){u||(u=!0,p())}function b(){u&&(u=!1,g())}const S={addNestedSub:s,notifyNestedSubs:f,handleChangeWrapper:d,isSubscribed:h,trySubscribe:y,tryUnsubscribe:b,getListeners:()=>r};return S}var SH=()=>typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",AH=SH(),EH=()=>typeof navigator<"u"&&navigator.product==="ReactNative",OH=EH(),TH=()=>AH||OH?x.useLayoutEffect:x.useEffect,jH=TH(),rg=Symbol.for("react-redux-context"),ag=typeof globalThis<"u"?globalThis:{};function CH(){if(!x.createContext)return{};const e=ag[rg]??(ag[rg]=new Map);let t=e.get(x.createContext);return t||(t=x.createContext(null),e.set(x.createContext,t)),t}var MH=CH();function kH(e){const{children:t,context:n,serverState:r,store:o}=e,u=x.useMemo(()=>{const d=wH(o);return{store:o,subscription:d,getServerState:r?()=>r:void 0}},[o,r]),s=x.useMemo(()=>o.getState(),[o]);jH(()=>{const{subscription:d}=u;return d.onStateChange=d.notifyNestedSubs,d.trySubscribe(),s!==o.getState()&&d.notifyNestedSubs(),()=>{d.tryUnsubscribe(),d.onStateChange=void 0}},[u,s]);const f=n||MH;return x.createElement(f.Provider,{value:u},t)}var _H=kH,DH=(e,t)=>t,Q0=G([DH,rt,yj,Et,xC,na,Z$,Ht],eU),F0=e=>{var t=e.currentTarget.getBoundingClientRect(),n=t.width/e.currentTarget.offsetWidth,r=t.height/e.currentTarget.offsetHeight;return{chartX:Math.round((e.clientX-t.left)/n),chartY:Math.round((e.clientY-t.top)/r)}},cM=Hn("mouseClick"),fM=Eu();fM.startListening({actionCreator:cM,effect:(e,t)=>{var n=e.payload,r=Q0(t.getState(),F0(n));r?.activeIndex!=null&&t.dispatch(n$({activeIndex:r.activeIndex,activeDataKey:void 0,activeCoordinate:r.activeCoordinate}))}});var rv=Hn("mouseMove"),dM=Eu();dM.startListening({actionCreator:rv,effect:(e,t)=>{var n=e.payload,r=t.getState(),o=z0(r,r.tooltip.settings.shared),u=Q0(r,F0(n));o==="axis"&&(u?.activeIndex!=null?t.dispatch(fC({activeIndex:u.activeIndex,activeDataKey:void 0,activeCoordinate:u.activeCoordinate})):t.dispatch(cC()))}});var XA={accessibilityLayer:!0,barCategoryGap:"10%",barGap:4,barSize:void 0,className:void 0,maxBarSize:void 0,stackOffset:"none",syncId:void 0,syncMethod:"index"},hM=Tn({name:"rootProps",initialState:XA,reducers:{updateOptions:(e,t)=>{var n;e.accessibilityLayer=t.payload.accessibilityLayer,e.barCategoryGap=t.payload.barCategoryGap,e.barGap=(n=t.payload.barGap)!==null&&n!==void 0?n:XA.barGap,e.barSize=t.payload.barSize,e.maxBarSize=t.payload.maxBarSize,e.stackOffset=t.payload.stackOffset,e.syncId=t.payload.syncId,e.syncMethod=t.payload.syncMethod,e.className=t.payload.className}}}),zH=hM.reducer,{updateOptions:PH}=hM.actions,pM=Tn({name:"polarOptions",initialState:null,reducers:{updatePolarOptions:(e,t)=>t.payload}}),{updatePolarOptions:_K}=pM.actions,RH=pM.reducer,mM=Hn("keyDown"),gM=Hn("focus"),W0=Eu();W0.startListening({actionCreator:mM,effect:(e,t)=>{var n=t.getState(),r=n.rootProps.accessibilityLayer!==!1;if(r){var{keyboardInteraction:o}=n.tooltip,u=e.payload;if(!(u!=="ArrowRight"&&u!=="ArrowLeft"&&u!=="Enter")){var s=Number(P0(o,Xo(n))),f=na(n);if(u==="Enter"){var d=uf(n,"axis","hover",String(o.index));t.dispatch(Zg({active:!o.active,activeIndex:o.index,activeDataKey:o.dataKey,activeCoordinate:d}));return}var h=V9(n),p=h==="left-to-right"?1:-1,g=u==="ArrowRight"?1:-1,y=s+g*p;if(!(f==null||y>=f.length||y<0)){var b=uf(n,"axis","hover",String(y));t.dispatch(Zg({active:!0,activeIndex:y.toString(),activeDataKey:void 0,activeCoordinate:b}))}}}}});W0.startListening({actionCreator:gM,effect:(e,t)=>{var n=t.getState(),r=n.rootProps.accessibilityLayer!==!1;if(r){var{keyboardInteraction:o}=n.tooltip;if(!o.active&&o.index==null){var u="0",s=uf(n,"axis","hover",String(u));t.dispatch(Zg({activeDataKey:void 0,active:!0,activeIndex:u,activeCoordinate:s}))}}}});var $n=Hn("externalEvent"),vM=Eu();vM.startListening({actionCreator:$n,effect:(e,t)=>{if(e.payload.handler!=null){var n=t.getState(),r={activeCoordinate:U$(n),activeDataKey:L$(n),activeIndex:bu(n),activeLabel:AC(n),activeTooltipIndex:bu(n),isTooltipActive:B$(n)};e.payload.handler(r,e.payload.reactEvent)}}});var NH=G([Ko],e=>e.tooltipItemPayloads),LH=G([NH,Pu,(e,t,n)=>t,(e,t,n)=>n],(e,t,n,r)=>{var o=e.find(f=>f.settings.dataKey===r);if(o!=null){var{positions:u}=o;if(u!=null){var s=t(u,n);return s}}}),yM=Hn("touchMove"),bM=Eu();bM.startListening({actionCreator:yM,effect:(e,t)=>{var n=e.payload,r=t.getState(),o=z0(r,r.tooltip.settings.shared);if(o==="axis"){var u=Q0(r,F0({clientX:n.touches[0].clientX,clientY:n.touches[0].clientY,currentTarget:n.currentTarget}));u?.activeIndex!=null&&t.dispatch(fC({activeIndex:u.activeIndex,activeDataKey:void 0,activeCoordinate:u.activeCoordinate}))}else if(o==="item"){var s,f=n.touches[0],d=document.elementFromPoint(f.clientX,f.clientY);if(!d||!d.getAttribute)return;var h=d.getAttribute(iR),p=(s=d.getAttribute(oR))!==null&&s!==void 0?s:void 0,g=LH(t.getState(),h,p);t.dispatch(t$({activeDataKey:p,activeIndex:h,activeCoordinate:g}))}}});var $H=EO({brush:Oq,cartesianAxis:oq,chartData:vU,errorBars:gq,graphicalItems:ZB,layout:_8,legend:$R,options:dU,polarAxis:NB,polarOptions:RH,referenceElements:Dq,rootProps:zH,tooltip:r$}),UH=function(t){return n8({reducer:$H,preloadedState:t,middleware:n=>n({serializableCheck:!1}).concat([fM.middleware,dM.middleware,W0.middleware,vM.middleware,bM.middleware]),enhancers:n=>{var r=n;return typeof n=="function"&&(r=n()),r.concat(NO({type:"raf"}))},devTools:$o.devToolsEnabled})};function BH(e){var{preloadedState:t,children:n,reduxStoreName:r}=e,o=jn(),u=x.useRef(null);if(o)return n;u.current==null&&(u.current=UH(t));var s=Nv;return x.createElement(_H,{context:s,store:u.current},n)}function qH(e){var{layout:t,margin:n}=e,r=Zt(),o=jn();return x.useEffect(()=>{o||(r(C8(t)),r(j8(n)))},[r,o,t,n]),null}function IH(e){var t=Zt();return x.useEffect(()=>{t(PH(e))},[t,e]),null}var HH=["children"];function YH(e,t){if(e==null)return{};var n,r,o=GH(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(r=0;r<u.length;r++)n=u[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function GH(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function pf(){return pf=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},pf.apply(null,arguments)}var KH={width:"100%",height:"100%",display:"block"},XH=x.forwardRef((e,t)=>{var n=iT(),r=oT(),o=uT();if(!Mo(n)||!Mo(r))return null;var{children:u,otherAttributes:s,title:f,desc:d}=e,h,p;return typeof s.tabIndex=="number"?h=s.tabIndex:h=o?0:void 0,typeof s.role=="string"?p=s.role:p=o?"application":void 0,x.createElement(XE,pf({},s,{title:f,desc:d,role:p,tabIndex:h,width:n,height:r,style:KH,ref:t}),u)}),VH=e=>{var{children:t}=e,n=ve(Rf);if(!n)return null;var{width:r,height:o,y:u,x:s}=n;return x.createElement(XE,{width:r,height:o,x:s,y:u},t)},VA=x.forwardRef((e,t)=>{var{children:n}=e,r=YH(e,HH),o=jn();return o?x.createElement(VH,null,n):x.createElement(XH,pf({ref:t},r),n)});function ZH(){var e=Zt(),[t,n]=x.useState(null),r=ve(aR);return x.useEffect(()=>{if(t!=null){var o=t.getBoundingClientRect(),u=o.width/t.offsetWidth;cn(u)&&u!==r&&e(k8(u))}},[t,e,r]),n}function ZA(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function QH(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?ZA(Object(n),!0).forEach(function(r){FH(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ZA(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function FH(e,t,n){return(t=WH(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function WH(e){var t=JH(e,"string");return typeof t=="symbol"?t:t+""}function JH(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Ai(){return Ai=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Ai.apply(null,arguments)}var eY=()=>(TU(),null);function mf(e){if(typeof e=="number")return e;if(typeof e=="string"){var t=parseFloat(e);if(!Number.isNaN(t))return t}return 0}var tY=x.forwardRef((e,t)=>{var n,r,o=x.useRef(null),[u,s]=x.useState({containerWidth:mf((n=e.style)===null||n===void 0?void 0:n.width),containerHeight:mf((r=e.style)===null||r===void 0?void 0:r.height)}),f=x.useCallback((h,p)=>{s(g=>{var y=Math.round(h),b=Math.round(p);return g.containerWidth===y&&g.containerHeight===b?g:{containerWidth:y,containerHeight:b}})},[]),d=x.useCallback(h=>{if(typeof t=="function"&&t(h),h!=null){var{width:p,height:g}=h.getBoundingClientRect();f(p,g);var y=S=>{var{width:A,height:w}=S[0].contentRect;f(A,w)},b=new ResizeObserver(y);b.observe(h),o.current=b}},[t,f]);return x.useEffect(()=>()=>{var h=o.current;h?.disconnect()},[f]),x.createElement(x.Fragment,null,x.createElement(Lf,{width:u.containerWidth,height:u.containerHeight}),x.createElement("div",Ai({ref:d},e)))}),nY=x.forwardRef((e,t)=>{var{width:n,height:r}=e,[o,u]=x.useState({containerWidth:mf(n),containerHeight:mf(r)}),s=x.useCallback((d,h)=>{u(p=>{var g=Math.round(d),y=Math.round(h);return p.containerWidth===g&&p.containerHeight===y?p:{containerWidth:g,containerHeight:y}})},[]),f=x.useCallback(d=>{if(typeof t=="function"&&t(d),d!=null){var{width:h,height:p}=d.getBoundingClientRect();s(h,p)}},[t,s]);return x.createElement(x.Fragment,null,x.createElement(Lf,{width:o.containerWidth,height:o.containerHeight}),x.createElement("div",Ai({ref:f},e)))}),rY=x.forwardRef((e,t)=>{var{width:n,height:r}=e;return x.createElement(x.Fragment,null,x.createElement(Lf,{width:n,height:r}),x.createElement("div",Ai({ref:t},e)))}),aY=x.forwardRef((e,t)=>{var{width:n,height:r}=e;return Kr(n)||Kr(r)?x.createElement(nY,Ai({},e,{ref:t})):x.createElement(rY,Ai({},e,{ref:t}))});function iY(e){return e===!0?tY:aY}var oY=x.forwardRef((e,t)=>{var{children:n,className:r,height:o,onClick:u,onContextMenu:s,onDoubleClick:f,onMouseDown:d,onMouseEnter:h,onMouseLeave:p,onMouseMove:g,onMouseUp:y,onTouchEnd:b,onTouchMove:S,onTouchStart:A,style:w,width:j,responsive:M,dispatchTouchEvents:k=!0}=e,P=x.useRef(null),D=Zt(),[L,Y]=x.useState(null),[Q,W]=x.useState(null),le=ZH(),te=Hv(),ae=te?.width>0?te.width:j,ue=te?.height>0?te.height:o,ge=x.useCallback(J=>{le(J),typeof t=="function"&&t(J),Y(J),W(J),J!=null&&(P.current=J)},[le,t,Y,W]),ye=x.useCallback(J=>{D(cM(J)),D($n({handler:u,reactEvent:J}))},[D,u]),$=x.useCallback(J=>{D(rv(J)),D($n({handler:h,reactEvent:J}))},[D,h]),X=x.useCallback(J=>{D(cC()),D($n({handler:p,reactEvent:J}))},[D,p]),oe=x.useCallback(J=>{D(rv(J)),D($n({handler:g,reactEvent:J}))},[D,g]),fe=x.useCallback(()=>{D(gM())},[D]),Se=x.useCallback(J=>{D(mM(J.key))},[D]),Ne=x.useCallback(J=>{D($n({handler:s,reactEvent:J}))},[D,s]),Oe=x.useCallback(J=>{D($n({handler:f,reactEvent:J}))},[D,f]),je=x.useCallback(J=>{D($n({handler:d,reactEvent:J}))},[D,d]),Ie=x.useCallback(J=>{D($n({handler:y,reactEvent:J}))},[D,y]),Be=x.useCallback(J=>{D($n({handler:A,reactEvent:J}))},[D,A]),Yt=x.useCallback(J=>{k&&D(yM(J)),D($n({handler:S,reactEvent:J}))},[D,k,S]),zt=x.useCallback(J=>{D($n({handler:b,reactEvent:J}))},[D,b]),fn=iY(M);return x.createElement(MC.Provider,{value:L},x.createElement(pz.Provider,{value:Q},x.createElement(fn,{width:ae??w?.width,height:ue??w?.height,className:nt("recharts-wrapper",r),style:QH({position:"relative",cursor:"default",width:ae,height:ue},w),onClick:ye,onContextMenu:Ne,onDoubleClick:Oe,onFocus:fe,onKeyDown:Se,onMouseDown:je,onMouseEnter:$,onMouseLeave:X,onMouseMove:oe,onMouseUp:Ie,onTouchEnd:zt,onTouchMove:Yt,onTouchStart:Be,ref:ge},x.createElement(eY,null),n)))}),lY=["width","height","responsive","children","className","style","compact","title","desc"];function uY(e,t){if(e==null)return{};var n,r,o=sY(e,t);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(e);for(r=0;r<u.length;r++)n=u[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function sY(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var cY=x.forwardRef((e,t)=>{var{width:n,height:r,responsive:o,children:u,className:s,style:f,compact:d,title:h,desc:p}=e,g=uY(e,lY),y=mr(g);return d?x.createElement(x.Fragment,null,x.createElement(Lf,{width:n,height:r}),x.createElement(VA,{otherAttributes:y,title:h,desc:p},u)):x.createElement(oY,{className:s,style:f,width:n,height:r,responsive:o,onClick:e.onClick,onMouseLeave:e.onMouseLeave,onMouseEnter:e.onMouseEnter,onMouseMove:e.onMouseMove,onMouseDown:e.onMouseDown,onMouseUp:e.onMouseUp,onContextMenu:e.onContextMenu,onDoubleClick:e.onDoubleClick,onTouchStart:e.onTouchStart,onTouchMove:e.onTouchMove,onTouchEnd:e.onTouchEnd},x.createElement(VA,{otherAttributes:y,title:h,desc:p,ref:t},x.createElement(Pq,null,u)))});function av(){return av=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},av.apply(null,arguments)}var fY={top:5,right:5,bottom:5,left:5},dY={accessibilityLayer:!0,layout:"horizontal",stackOffset:"none",barCategoryGap:"10%",barGap:4,margin:fY,reverseStackOrder:!1,syncMethod:"index",responsive:!1},hY=x.forwardRef(function(t,n){var r,o=Gn(t.categoricalChartProps,dY),{chartName:u,defaultTooltipEventType:s,validateTooltipEventTypes:f,tooltipPayloadSearcher:d,categoricalChartProps:h}=t,p={chartName:u,defaultTooltipEventType:s,validateTooltipEventTypes:f,tooltipPayloadSearcher:d,eventEmitter:void 0};return x.createElement(BH,{preloadedState:{options:p},reduxStoreName:(r=h.id)!==null&&r!==void 0?r:u},x.createElement(Eq,{chartData:h.data}),x.createElement(qH,{layout:o.layout,margin:o.margin}),x.createElement(IH,{accessibilityLayer:o.accessibilityLayer,barCategoryGap:o.barCategoryGap,maxBarSize:o.maxBarSize,stackOffset:o.stackOffset,barGap:o.barGap,barSize:o.barSize,syncId:o.syncId,syncMethod:o.syncMethod,className:o.className}),x.createElement(cY,av({},o,{ref:n})))}),pY=["axis"],mY=x.forwardRef((e,t)=>x.createElement(hY,{chartName:"LineChart",defaultTooltipEventType:"axis",validateTooltipEventTypes:pY,tooltipPayloadSearcher:cU,categoricalChartProps:e,ref:t}));const QA=T.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,FA=T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`,gY=T.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
`,vY=T.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`,yY=T.div`
  font-size: 12px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
`,ig=T.div`
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;

  &:last-child {
    margin-bottom: 0;
  }
`,og=T.span`
  font-weight: 600;
  color: #1f2937;
`,bY=e=>{const{active:t,payload:n}=e;if(!t||!n||!n.length)return null;const r=n[0].payload;return E.jsxs(vY,{children:[E.jsxs(yY,{children:["Session ",r.sessionNumber]}),E.jsxs(ig,{children:["Date: ",E.jsx(og,{children:r.date})]}),E.jsxs(ig,{children:["Average:"," ",E.jsx(og,{children:r.averagePerArrow.toFixed(2)})]}),E.jsxs(ig,{children:["Score: ",E.jsx(og,{children:r.totalScore})," (",r.arrowCount," arrows)"]})]})},xY=({sessions:e,onSessionClick:t})=>{const n=e.map((o,u)=>({sessionNumber:u+1,averagePerArrow:o.average,sessionId:o.id,date:new Date(o.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric"}),totalScore:o.totalScore,arrowCount:o.arrowCount})).reverse(),r=o=>{t&&t(o.sessionId)};return e.length===0?E.jsxs(QA,{children:[E.jsx(FA,{children:"Session Consistency"}),E.jsx(gY,{children:"No session data available. Start recording sessions to see your consistency trends!"})]}):E.jsxs(QA,{children:[E.jsx(FA,{children:"Session Consistency"}),E.jsx(zR,{width:"100%",height:300,children:E.jsxs(mY,{data:n,margin:{top:5,right:20,left:0,bottom:5},children:[E.jsx(eM,{strokeDasharray:"3 3",stroke:"#e5e7eb"}),E.jsx(uM,{dataKey:"sessionNumber",label:{value:"Session Number",position:"insideBottom",offset:-5,style:{fontSize:12,fill:"#6b7280"}},tick:{fontSize:12,fill:"#6b7280"},stroke:"#9ca3af"}),E.jsx(sM,{label:{value:"Average Per Arrow",angle:-90,position:"insideLeft",style:{fontSize:12,fill:"#6b7280"}},tick:{fontSize:12,fill:"#6b7280"},stroke:"#9ca3af",domain:[0,10]}),E.jsx(PU,{content:E.jsx(bY,{}),cursor:{stroke:"#3b82f6",strokeWidth:2}}),E.jsx(lM,{type:"monotone",dataKey:"averagePerArrow",stroke:"#3b82f6",strokeWidth:2,dot:{fill:"#3b82f6",r:4,cursor:t?"pointer":"default"},activeDot:{r:6,fill:"#2563eb",cursor:t?"pointer":"default",onClick:o=>{t&&o&&typeof o=="object"&&r(o)}}})]})})]})},wY=T.div`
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
`,SY=T.svg`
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
`,ru=T.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`,AY=T.circle`
  stroke: ${e=>e.$isMiss?"#9ca3af":e.$isX?"#ff0000":"#ff6b6b"};
  stroke-width: 2;
  fill: ${e=>e.$isMiss?"#6b7280":e.$isX?"#ff0000":"#ff6b6b"};
  opacity: ${e=>e.$isMiss?.7:.9};
`,EY=T.text`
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
`,OY=T.circle`
  fill: none;
  stroke: ${Oo.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`,iv=({size:e,arrows:t,width:n=300,height:r=300,showNumbers:o=!0,showArrowScores:u=!0,expansionFactor:s=1.5,"data-testid":f})=>{const d=lu[e],h=n*s,p=r*s,g=h/2,y=p/2,b=n/d.totalDiameter,S=[...d.rings].sort((A,w)=>w.outerRadius-A.outerRadius);return E.jsx(wY,{"data-testid":f,children:E.jsxs(SY,{width:h,height:p,viewBox:`0 0 ${h} ${p}`,children:[E.jsx("circle",{cx:g,cy:y,r:d.totalDiameter/2*b,fill:"#ffffff"}),S.map(A=>E.jsx("g",{children:E.jsx("circle",{cx:g,cy:y,r:A.outerRadius*b,fill:A.color,stroke:Oo.RING_LINE,strokeWidth:A.ring%2===1?2:1})},A.ring)),E.jsx(OY,{cx:g,cy:y,r:d.xRingRadius*b}),o&&d.rings.map(A=>{const w=(A.innerRadius+A.outerRadius)/2*b,j=A.color===Oo.WHITE?"#000000":"#ffffff",M=14;return E.jsxs("g",{children:[E.jsx(ru,{x:g,y:y-w,fontSize:M,fill:j,children:A.score}),E.jsx(ru,{x:g,y:y+w,fontSize:M,fill:j,children:A.score}),E.jsx(ru,{x:g-w,y,fontSize:M,fill:j,children:A.score}),E.jsx(ru,{x:g+w,y,fontSize:M,fill:j,children:A.score})]},`text-${A.ring}`)}),E.jsx(ru,{x:g,y,fontSize:12,fill:"#000000",fontWeight:"bold",children:"X"}),t.map(A=>{const w=fE(A.x,A.y,n,r,e),j=w.x+(h-n)/2,M=w.y+(p-r)/2;return E.jsxs("g",{"data-arrow":"true",children:[E.jsx(AY,{cx:j,cy:M,r:6,$isX:A.isX,$isMiss:A.isMiss,"data-arrow":"true"}),u&&E.jsx(EY,{x:j,y:M,$isMiss:A.isMiss,children:A.isMiss?"M":A.isX?"X":A.score})]},A.id)})]})})},WA=T.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,gc=T.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #3b82f6;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
`,vc=T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`,yc=T.div`
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 4px;
`,bc=T.span`
  cursor: help;
  color: #9ca3af;
  font-size: 14px;
`,xc=T.div`
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
`,wc=T.span`
  font-size: 16px;
  font-weight: 600;
  color: #6b7280;
  margin-left: 4px;
`,TY=T.div`
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-transform: capitalize;
  background: ${e=>{switch(e.$assessment){case"excellent":return"#d1fae5";case"good":return"#dbeafe";case"fair":return"#fef3c7";case"needs-work":return"#fee2e2";default:return"#f3f4f6"}}};
  color: ${e=>{switch(e.$assessment){case"excellent":return"#065f46";case"good":return"#1e40af";case"fair":return"#92400e";case"needs-work":return"#991b1b";default:return"#374151"}}};
`,jY=T.div`
  margin-top: 4px;
`,CY=T.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`,MY=T.div`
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
`,Sc=T.div`
  position: relative;
`,kY=({metrics:e})=>{const[t,n]=x.useState(null),r=s=>f=>{const d=f.currentTarget.getBoundingClientRect();n({text:s,x:d.left+d.width/2,y:d.top-10})},o=()=>{n(null)};if(!e)return E.jsx(WA,{children:E.jsxs(CY,{children:["Select a session to view grouping analysis.",E.jsx("br",{}),"Requires at least 3 arrows to calculate grouping metrics."]})});const u=s=>s.toFixed(2);return E.jsxs(WA,{children:[E.jsx(Sc,{children:E.jsxs(gc,{children:[E.jsx(vc,{children:E.jsxs(yc,{children:["Mean Radius (MR)",E.jsx(bc,{onMouseEnter:r("Average distance of all arrows from the group center"),onMouseLeave:o,children:"ⓘ"})]})}),E.jsxs(xc,{children:[u(e.meanRadius),E.jsx(wc,{children:"cm"})]})]})}),E.jsx(Sc,{children:E.jsxs(gc,{children:[E.jsx(vc,{children:E.jsxs(yc,{children:["CEP",E.jsx(bc,{onMouseEnter:r("Circular Error Probable: radius containing 50% of arrows (≈ 0.94 × MR)"),onMouseLeave:o,children:"ⓘ"})]})}),E.jsxs(xc,{children:[u(e.cep),E.jsx(wc,{children:"cm"})]})]})}),E.jsx(Sc,{children:E.jsxs(gc,{children:[E.jsx(vc,{children:E.jsxs(yc,{children:["Radial SD",E.jsx(bc,{onMouseEnter:r("Standard deviation of arrow distances from center"),onMouseLeave:o,children:"ⓘ"})]})}),E.jsxs(xc,{children:[u(e.radialStdDev),E.jsx(wc,{children:"cm"})]})]})}),E.jsx(Sc,{children:E.jsxs(gc,{children:[E.jsx(vc,{children:E.jsxs(yc,{children:["Extreme Spread",E.jsx(bc,{onMouseEnter:r("Maximum distance between any two arrows in the group"),onMouseLeave:o,children:"ⓘ"})]})}),E.jsxs(xc,{children:[u(e.extremeSpread),E.jsx(wc,{children:"cm"})]})]})}),E.jsx(jY,{children:E.jsx(TY,{$assessment:e.assessment,children:e.assessment.replace("-"," ")})}),t&&E.jsx(MY,{style:{left:t.x,top:t.y,transform:"translateX(-50%) translateY(-100%)"},children:t.text})]})},JA=T.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,eE=T.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px 0;
`,_Y=T.div`
  margin-bottom: 20px;
`,DY=T.select`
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
`,zY=T.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`,PY=T.div`
  display: flex;
  flex-direction: column;
`,RY=T.div`
  display: flex;
  flex-direction: column;
`,NY=T.div`
  text-align: center;
  padding: 40px 20px;
  color: #6b7280;
  font-size: 14px;
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
  border-radius: 12px;
`,LY=T.div`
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
`,$Y=({data:e})=>{const[t,n]=x.useState(""),r=e.sessions.filter(d=>e.groupingMetrics[d.id]&&d.arrowCount>=3);Yr.useEffect(()=>{r.length>0&&!t&&n(r[0].id)},[r,t]);const o=r.find(d=>d.id===t),u=o?e.groupingMetrics[o.id]:null,s=o?o.ends.flatMap(d=>d.arrows):[],f=o?.ends[0]?.targetSize||"40cm";return r.length===0?E.jsxs(JA,{children:[E.jsx(eE,{children:"Grouping Analysis"}),E.jsxs(NY,{children:["No sessions with sufficient data for grouping analysis.",E.jsx("br",{}),"Grouping metrics require at least 3 arrows per session."]})]}):E.jsxs(JA,{children:[E.jsx(eE,{children:"Grouping Analysis"}),E.jsx(_Y,{children:E.jsx(DY,{value:t,onChange:d=>n(d.target.value),children:r.map((d,h)=>{const p=new Date(d.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});return E.jsxs("option",{value:d.id,children:["Session ",r.length-h,": ",p," (",d.arrowCount," arrows, ",d.totalScore," points)"]},d.id)})})}),E.jsxs(zY,{children:[E.jsx(PY,{children:E.jsx(LY,{children:o&&E.jsx(iv,{size:f,arrows:s,width:400,height:400,showNumbers:!1,showArrowScores:!0})})}),E.jsx(RY,{children:E.jsx(kY,{metrics:u})})]})]})},UY=T.div`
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
`,BY=T.div`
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
`,qY=T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 2px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 16px;
  }
`,IY=T.h2`
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`,HY=T.button`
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
`,YY=T.div`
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
`,GY=T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 80px 20px;
  color: #6b7280;
  font-size: 16px;
`,KY=T.div`
  padding: 40px 20px;
  text-align: center;
`,XY=T.h3`
  font-size: 18px;
  font-weight: 600;
  color: #ef4444;
  margin: 0 0 12px 0;
`,VY=T.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`,ZY=T.button`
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
`,QY=({isOpen:e,onClose:t})=>{const{data:n,loading:r,error:o,filters:u,setFilters:s,refetch:f}=VD(void 0,e);x.useEffect(()=>{const h=p=>{p.key==="Escape"&&e&&t()};return e&&(document.addEventListener("keydown",h),document.body.style.overflow="hidden"),()=>{document.removeEventListener("keydown",h),document.body.style.overflow="unset"}},[e,t]);const d=h=>{h.target===h.currentTarget&&t()};return e?E.jsx(UY,{$isOpen:e,onClick:d,children:E.jsxs(BY,{children:[E.jsxs(qY,{children:[E.jsx(IY,{children:"Performance Metrics"}),E.jsx(HY,{onClick:t,"aria-label":"Close modal",children:"×"})]}),E.jsxs(YY,{children:[E.jsx(nz,{filters:u,onFiltersChange:s}),r&&E.jsx(GY,{children:"Loading metrics..."}),o&&E.jsxs(KY,{children:[E.jsx(XY,{children:"Error Loading Metrics"}),E.jsx(VY,{children:o}),E.jsx(ZY,{onClick:f,children:"Retry"})]}),!r&&!o&&n&&E.jsxs(E.Fragment,{children:[E.jsx(az,{summary:n.summary}),E.jsx(xY,{sessions:n.sessions}),E.jsx($Y,{data:n})]})]})]})}):null},FY=T.button`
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
`,tE=()=>{const[e,t]=x.useState(!1),n=x.useRef(null),r=()=>{t(!0)},o=()=>{t(!1)};return E.jsxs(E.Fragment,{children:[E.jsx(FY,{ref:n,onClick:r,"aria-label":"View Performance Metrics",title:"View Performance Metrics","data-testid":"metrics-button",children:"📊"}),E.jsx(QY,{isOpen:e,onClose:o})]})};class WY{constructor(){ct(this,"listeners",new Set);ct(this,"_isOnline",gv);ct(this,"handleOnline",()=>{this._isOnline=!0,this.notifyListeners(!0)});ct(this,"handleOffline",()=>{this._isOnline=!1,this.notifyListeners(!1)})}async verifyConnectivity(){}get isOnline(){return this._isOnline}addListener(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}notifyListeners(t){this.listeners.forEach(n=>{try{n(t)}catch{}})}async checkConnectivity(){return await this.verifyConnectivity(),this._isOnline}destroy(){window.removeEventListener("online",this.handleOnline),window.removeEventListener("offline",this.handleOffline),this.listeners.clear()}}const Ra=new WY;function JY(){const[e,t]=Yr.useState(Ra.isOnline);return Yr.useEffect(()=>Ra.addListener(t),[]),e}function Wn(){return Ra.isOnline}const nE=5,eG=1e3,tG=6e4;class nG{constructor(){ct(this,"listeners",new Set);ct(this,"isSyncing",!1);ct(this,"pendingCount",0);ct(this,"lastSyncTime");ct(this,"lastError");ct(this,"syncIntervalId");ct(this,"handleNetworkChange",t=>{t&&!this.isSyncing&&setTimeout(()=>this.syncAll(),1e3)});Ra.addListener(this.handleNetworkChange),this.updatePendingCount(),this.syncIntervalId=window.setInterval(()=>{Ra.isOnline&&!this.isSyncing&&this.syncAll()},3e4)}async updatePendingCount(){try{const t=await dp();this.pendingCount=t.length,this.notifyListeners()}catch{}}getStatus(){return{isSyncing:this.isSyncing,pendingCount:this.pendingCount,lastSyncTime:this.lastSyncTime,lastError:this.lastError}}addListener(t){return this.listeners.add(t),t(this.getStatus()),()=>{this.listeners.delete(t)}}notifyListeners(){const t=this.getStatus();this.listeners.forEach(n=>{try{n(t)}catch{}})}async syncAll(){if(!this.isSyncing&&Ra.isOnline){this.isSyncing=!0,this.lastError=void 0,this.notifyListeners();try{const t=await dp();if(t.length===0)return;const n=t.sort((r,o)=>r.timestamp-o.timestamp);for(const r of n)await this.syncItem(r);this.lastSyncTime=Date.now()}catch(t){this.lastError=t instanceof Error?t.message:"Unknown error"}finally{this.isSyncing=!1,await this.updatePendingCount()}}}async syncItem(t){const n=B6(t);try{if(n.sessionToken){const r=await qr();if(r&&r!==n.sessionToken){await Yl(n.id);return}}if(n.type==="upload-picture")await this.syncPictureUpload(n);else{const r=await fetch(n.endpoint,{method:n.method,headers:{"Content-Type":"application/json"},body:JSON.stringify(n.data)});if(!r.ok){if(r.status===401||r.status===403){const o=await r.json().catch(()=>({}));if(o.code==="SESSION_NOT_FOUND"||o.error?.includes("expired")||o.error?.includes("invalid")){await Yl(n.id);return}}throw new Error(`HTTP ${r.status}: ${r.statusText}`)}await Yl(n.id)}}catch(r){if(n.retryCount+=1,n.lastError=r instanceof Error?r.message:"Unknown error",n.retryCount>=nE)await I1(n);else{const o=Math.min(eG*Math.pow(2,n.retryCount),tG);await I1(n),await new Promise(u=>setTimeout(u,o))}}}async syncPictureUpload(t){try{const n=t.data,{pictureId:r,sessionId:o,endId:u}=n,s=await q6(r);if(!s)throw new Error(`Picture ${r} not found in offline storage`);if(!s.blob)throw new Error(`Picture ${r} has no blob data`);const f=await qr();if(!f)throw new Error("No session token available for picture upload");const d=new FormData,h=new File([s.blob],`picture_${r}.jpg`,{type:s.mimeType});d.append("endPicture",h);const p=await fetch(t.endpoint,{method:"POST",headers:{"X-Session-Token":f},body:d});if(!p.ok){const y=await p.text();throw new Error(`HTTP ${p.status}: ${p.statusText} - ${y}`)}const g=await p.json();await I6(r),await Yl(t.id)}catch(n){throw n}}async triggerSync(){return this.syncAll()}async clearFailedSyncs(){const t=await dp();for(const n of t)n.retryCount>=nE&&await Yl(n.id);await this.updatePendingCount()}destroy(){this.syncIntervalId&&clearInterval(this.syncIntervalId),this.listeners.clear()}}const gf=new nG;function rG(){const[e,t]=Yr.useState(gf.getStatus());return Yr.useEffect(()=>gf.addListener(t),[]),e}function aG(){return gf.triggerSync()}const Jn=e=>e.startsWith("offline_");function rE(e,t,n){const r=e.ends.map(f=>t.includes(f.id)&&f.arrows.some(d=>d.id===n.id)?{...f,arrows:f.arrows.filter(d=>d.id!==n.id),endTotal:f.endTotal-n.score}:f),o=r.flatMap(f=>f.arrows),u=r.reduce((f,d)=>f+d.endTotal,0),s=o.length;return{...e,ends:r,totalScore:u,arrowCount:s,xCount:o.filter(f=>f.isX).length,tenCount:o.filter(f=>f.score===10).length,average:s>0?u/s:0}}function iG(e){const{targetSize:t,distance:n}=e,[r,o]=x.useState(null),[u,s]=x.useState(!0),f=x.useMemo(()=>r&&r.ends[r.ends.length-1]||null,[r]),d=r?.isComplete||!1,h=!!(f&&!u),p=f?f.arrows.length>0:!1,g=x.useRef(null);x.useLayoutEffect(()=>{g.current=r},[r]);const y=x.useRef(!1),[b,S]=x.useState(!1),A=x.useRef(!1),w=x.useRef(null),j=x.useRef(new Map),M=x.useRef(new Map),k=x.useRef(Promise.resolve()),P=x.useRef(Promise.resolve()),D=x.useRef(new Map),L=x.useRef(Promise.resolve()),Y=x.useRef(new Set),Q=x.useCallback(I=>j.current.get(I)??I,[]),W=x.useCallback(I=>{const R=k.current.then(I);return k.current=R.catch(()=>{}),R},[]),le=x.useCallback((I,R,K)=>{const ne=I.map(Q);if(ne.every(re=>!Jn(re)))return K(ne);const V=ne.map(re=>Jn(re)?M.current.get(re):Promise.resolve(re));if(V.some(re=>!re))return null;const ie=P.current.then(async()=>{const re=await Promise.all(V);return re.some(me=>!me)?null:K(re)});return P.current=ie.catch(()=>{}),ie},[Q]),te=x.useCallback(async(I,R,K)=>{const ne=await Ks(I);for(const V of ne)await H1({...V,endId:R,sessionId:K??V.sessionId})},[]),ae=x.useCallback(async I=>{const R=(await Xs(I)).sort((K,ne)=>K.endNumber-ne.endNumber);return Promise.all(R.map(async K=>({end:K,arrows:(await Ks(K.id)).filter(ne=>!ne.isSynced&&!D.current.has(ne.id)).sort((ne,V)=>ne.timestamp-V.timestamp)})))},[]),ue=x.useCallback(async I=>{const R=await fr(I);return R?(await ae(I)).some(({arrows:ne})=>ne.length>0)?(R.isSynced&&await Pr({...R,isSynced:!1}),!1):(R.isSynced||await Pr({...R,isSynced:!0}),!0):!1},[ae]),ge=x.useCallback(async(I,R)=>{if(!R)return;const K=await fr(I);K&&K.backendStartTime!==R&&await Pr({...K,backendStartTime:R})},[]),ye=x.useCallback(async(I,R,{markSynced:K,backendStartTime:ne})=>{const V=R.get(I.sessionId);await W(async()=>{try{await Y1(I.sessionId,V),await ge(V,ne);for(const[ie,re]of R)ie!==I.sessionId&&(await Vs(ie,re),await te(ie,re,V));K&&await ue(V),await Zs(R)}catch{}R.forEach((ie,re)=>j.current.set(re,ie))}),o(ie=>!ie||ie.id!==I.sessionId?ie:{...ie,id:V,ends:ie.ends.map(re=>R.has(re.id)?{...re,id:R.get(re.id)}:re)})},[W,te,ue,ge]),$=x.useCallback(async(I,R)=>{let K=()=>{};const ne=await W(async()=>{const ie=await G1(I);return!ie||ie.isSynced?null:(D.current.set(I,new Promise(re=>{K=re})),ie)});if(!ne)return!1;let V=null;try{return V=(await Sp.addArrow(R,{x:ne.x,y:ne.y,score:ne.score,isX:ne.isX,isMiss:ne.score===0,timestamp:ne.timestamp}))?.id??null,await W(()=>hp(I,V??void 0)),!0}finally{D.current.delete(I),K(V)}},[W]),X=x.useCallback(async I=>{const R=I.id,K=await ae(R);let ne=0;const V=K.some(({end:re,arrows:me})=>me.length>0&&!Jn(Q(re.id)));let ie=null;if(V)try{const re=await er.getSession(R);ie=new Map(re.ends.map(me=>[me.id,[...me.arrows]]))}catch(re){return re instanceof Dc&&re.status===404?(await W(async()=>{const me=await fr(R);me&&!me.isSynced&&await Pr({...me,isSynced:!0})}),"orphaned"):K.reduce((me,de)=>me+de.arrows.length,0)}for(let re=0;re<K.length;re++){const{end:me,arrows:de}=K[re];if(de.length===0)continue;let he=Q(me.id);if(Jn(he)){const ze=M.current.get(me.id);he=ze&&await ze||he}if(Jn(he))try{const ze=await er.createEnd(R,{bowType:I.settings.bowType,distance:I.settings.distance,targetSize:I.settings.targetSize});if(!ze.id)throw new Error("No end id returned");const Le=me.id,Ee=ze.id;await W(async()=>{await Vs(Le,Ee),await te(Le,Ee),await Zs(new Map([[Le,Ee]])),j.current.set(Le,Ee)}),M.current.delete(Le),he=Ee}catch{ne+=K.slice(re).reduce((Le,Ee)=>Le+Ee.arrows.length,0);break}let Ce=0;const He=ie?.get(he)??[];for(const ze of de){const Le=He.findIndex(Ee=>Ee.timestamp===ze.timestamp);if(Le!==-1){const[Ee]=He.splice(Le,1);await W(()=>hp(ze.id,Ee.id));continue}try{await $(ze.id,he)&&Ce++}catch{ne++}}Ce>0&&(I.isComplete||re<K.length-1)&&await er.finishEnd(R,he).catch(ze=>{})}return ne},[ae,Q,W,te,$]),oe=x.useCallback(I=>{const R=L.current.then(async()=>{await Promise.allSettled([...D.current.values()]);let K=await fr(I);if(!K||K.isSynced)return;if(Jn(K.id)){if(!K.isComplete||Y.current.has(K.id))return;const V=K.id,ie=(await Xs(V)).sort((he,Ce)=>he.endNumber-Ce.endNumber);if(ie.length===0)return;const re=await Ap.createInitialSession({targetSize:K.settings.targetSize,bowType:K.settings.bowType,distance:{value:parseInt(K.settings.distance.replace(/[^0-9]/g,""),10),label:K.settings.distance}}),me=re.session.id,de=new Map([[V,me],[ie[0].id,re.initialEnd.id]]);if(await W(async()=>{await Y1(V,me),await ge(me,re.session.startTime||Date.now()),await Vs(ie[0].id,re.initialEnd.id),await te(ie[0].id,re.initialEnd.id,me),await Zs(de),de.forEach((he,Ce)=>j.current.set(Ce,he))}),K=await fr(me),!K)return}const ne=await X(K);if(ne!=="orphaned"){if(ne>0)throw new Error(`${ne} arrow(s) of session ${K.id} not uploaded yet`);if(K.isComplete){await er.updateSession(K.id,{endTime:Math.max(K.endTime??K.lastModified,(K.backendStartTime??0)+1),isComplete:!0});const V=K.id;await W(()=>ue(V))}}});return L.current=R.catch(()=>{}),R},[W,te,X,ue,ge]),fe=x.useCallback((I,R)=>{I.backendState="pending",Y.current.add(I.sessionId);const K=(async()=>{let ne;try{const V=await Ap.createInitialSession(R);ne={sessionId:V.session.id,endId:V.initialEnd.id,startTime:V.session.startTime}}catch{return I.backendState="local",M.current.delete(I.sessionId),M.current.delete(I.endId),Y.current.delete(I.sessionId),null}return await ye(I,new Map([[I.sessionId,ne.sessionId],[I.endId,ne.endId]]),{markSynced:!0,backendStartTime:ne.startTime}),I.backendState="created",Y.current.delete(I.sessionId),ne})();M.current.set(I.sessionId,K.then(ne=>ne?.sessionId??null)),M.current.set(I.endId,K.then(ne=>ne?.endId??null))},[ye]),Se=x.useCallback(I=>{if(I.backendState!=="local"||!Wn())return;I.backendState="pending",Y.current.add(I.sessionId);let R=()=>{};const K=new Promise(ie=>{R=ie}),ne=[],V=()=>{I.backendState="local",ne.forEach(ie=>M.current.delete(ie)),Y.current.delete(I.sessionId),R(null)};(async()=>{const ie=await W(async()=>{const He=await fr(I.sessionId);if(!He||He.isComplete)return null;const ze=(await Xs(I.sessionId)).sort((Ee,Ye)=>Ee.endNumber-Ye.endNumber),Le=await Promise.all(ze.map(async Ee=>({end:Ee,arrows:(await Ks(Ee.id)).sort((Ye,Pe)=>Ye.timestamp-Pe.timestamp)})));for(const Ee of[I.sessionId,...ze.map(Ye=>Ye.id)])ne.push(Ee),M.current.set(Ee,K.then(Ye=>Ye?.get(Ee)??null));return{record:He,endsWithArrows:Le}});if(!ie||ie.endsWithArrows.length===0){V(),oe(I.sessionId).catch(He=>{});return}const re=ie.record.settings;let me;try{me=await Ap.createInitialSession({targetSize:re.targetSize,bowType:re.bowType,distance:{value:parseInt(re.distance.replace(/[^0-9]/g,""),10),label:re.distance}})}catch{V();return}const de=me.session.id,he=new Map([[I.sessionId,de]]),{endsWithArrows:Ce}=ie;for(let He=0;He<Ce.length;He++){const{end:ze,arrows:Le}=Ce[He];try{const Ee=He===0?me.initialEnd.id:(await er.createEnd(de,{bowType:re.bowType,distance:re.distance,targetSize:re.targetSize})).id;he.set(ze.id,Ee);for(const Ye of Le)try{await $(Ye.id,Ee)}catch{}He<Ce.length-1&&await er.finishEnd(de,Ee).catch(Ye=>{})}catch{break}}await ye(I,he,{markSynced:!1,backendStartTime:me.session.startTime}),I.backendState="created",Y.current.delete(I.sessionId),R(he),gf.triggerSync().catch(()=>{}),oe(de).catch(He=>{})})().catch(ie=>{I.backendState==="pending"&&V()})},[W,ye,oe,$]),Ne=x.useCallback((I,R)=>{const K=w.current;if(!K||K.sessionId!==I.id)return;const ne={targetSize:R.targetSize||t,bowType:R.bowType||e.bowType||"recurve",distance:R.distance||n};if(!K.localPersist){const V=Date.now();K.localPersist=W(async()=>{await Pr({id:K.sessionId,startTime:K.startTime,totalScore:0,arrowCount:0,xCount:0,tenCount:0,average:0,isComplete:!1,isSynced:!1,lastModified:V,settings:{bowType:ne.bowType||"recurve",distance:ne.distance.label,targetSize:ne.targetSize},endIds:[K.endId]}),await K1({id:K.endId,sessionId:K.sessionId,endNumber:1,arrowIds:[],isSynced:!1,lastModified:V})}),K.localPersist.catch(ie=>{})}K.backendState==="none"?Wn()?fe(K,ne):K.backendState="local":K.backendState==="local"&&Se(K)},[W,fe,Se,t,n,e.bowType]),Oe=x.useCallback(async(I=!1)=>{if(!(!I&&r)&&!(!I&&A.current)){A.current=!0,s(!0);try{const R=Wn();if(!I)try{const me=await X1();if(me.length>0&&R){const he=me.filter(Ce=>Ce.isComplete||!Jn(Ce.id));he.length>0&&Promise.all(he.map(Ce=>oe(Ce.id).catch(He=>{}))).then(()=>{})}const de=me.filter(he=>!he.isComplete);if(de.length>0){const he=de.sort((Le,Ee)=>Ee.lastModified-Le.lastModified)[0],Ce=await Xs(he.id),He=await Promise.all(Ce.map(async Le=>{const Ye=(await Ks(Le.id)).map(Rt=>({id:Rt.id,x:Rt.x,y:Rt.y,score:Rt.score,isX:Rt.isX,isMiss:Rt.score===0,timestamp:Rt.timestamp})),Pe=Ye.reduce((Rt,ra)=>Rt+ra.score,0),Pt=parseInt(he.settings.distance,10),mt=he.settings.distance.replace(/^\d+/,"");return{id:Le.id,endNumber:Le.endNumber,endTotal:Pe,arrows:Ye,bowType:he.settings.bowType,distance:{value:Pt,label:he.settings.distance,unit:mt},targetSize:he.settings.targetSize,numArrows:Ye.length}}));He.sort((Le,Ee)=>Le.endNumber-Ee.endNumber);const ze={id:he.id,startTime:he.startTime,endTime:he.endTime,totalScore:he.totalScore,arrowCount:he.arrowCount,xCount:he.xCount,tenCount:he.tenCount,average:he.average,ends:He,isComplete:he.isComplete};w.current=null,o(ze),s(!1),A.current=!1;return}}catch{}const K=`offline_session_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,ne=`offline_end_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,V=Date.now(),ie={id:ne,endNumber:1,endTotal:0,arrows:[],bowType:e.bowType||"recurve",distance:e.distance,targetSize:e.targetSize,numArrows:0},re={id:K,startTime:V,endTime:void 0,totalScore:0,arrowCount:0,xCount:0,tenCount:0,average:0,ends:[ie],isComplete:!1};w.current={sessionId:K,endId:ne,startTime:V,localPersist:null,backendState:"none"},o(re),s(!1)}catch{s(!1),A.current=!1}finally{A.current=!1}}},[r,e,oe]),je=x.useCallback(async(I,R,K,ne)=>{if(!f||!r)return;const V=f.targetSize??t,{x:ie,y:re}=H6(I,R,K,ne,V),me=Y6(ie,re,V),de={id:`arrow_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,x:ie,y:re,score:me.score,isX:me.isX,isMiss:me.score===0,timestamp:Date.now()};Ne(r,f);let he=null,Ce=null;const He=Wn();He&&D.current.set(de.id,new Promise(Ee=>{he=Ye=>{D.current.delete(de.id),Ee(Ye)}}));const ze=()=>{const Ee=he;he=null,Ee?.(Ce)},Le=()=>W(async()=>{const Ee=await fr(Q(r.id));Ee?.isSynced&&await Pr({...Ee,isSynced:!1})}).catch(()=>{});try{await W(async()=>{const Pe=Q(r.id),Pt=Q(f.id),mt={id:de.id,endId:Pt,sessionId:Pe,score:de.score,isX:de.isX,x:de.x,y:de.y,timestamp:de.timestamp,isSynced:!1};await H1(mt);const Rt=!Jn(Pe),ra=Wn(),ji=await fr(Pe),Xn=ji??r,aa=Rt&&ra&&ji?.isSynced===!0,Je=Xn.totalScore+de.score,Vn=Xn.arrowCount+1,Ia={id:Pe,startTime:r.startTime,endTime:r.endTime,totalScore:Je,arrowCount:Vn,xCount:Xn.xCount+(de.isX?1:0),tenCount:Xn.tenCount+(de.score===10?1:0),average:Je/Vn,isComplete:r.isComplete,isSynced:!!aa,lastModified:Date.now(),settings:{bowType:f.bowType||"recurve",distance:f.distance?.label||n.label,targetSize:f.targetSize||t},endIds:r.ends.map(Vo=>Vo.id).filter(Vo=>Vo!==void 0).map(Q)};await Pr(Ia)});const Ee=[f.id,Q(f.id)];o(Pe=>{if(!Pe)return Pe;const Pt=Pe.ends.map(Je=>Ee.includes(Je.id)?{...Je,arrows:[...Je.arrows,de],endTotal:Je.endTotal+de.score}:Je),mt=Pt.reduce((Je,Vn)=>Je+Vn.endTotal,0),Rt=Pt.reduce((Je,Vn)=>Je+Vn.arrows.length,0),ra=Pt.flatMap(Je=>Je.arrows),ji=ra.filter(Je=>Je.isX).length,Xn=ra.filter(Je=>Je.score===10).length,aa=Rt>0?mt/Rt:0;return{...Pe,ends:Pt,totalScore:mt,arrowCount:Rt,xCount:ji,tenCount:Xn,average:aa}});const Ye=He&&Wn()&&f.id?le([f.id],"arrow",([Pe])=>Sp.addArrow(Pe,{x:de.x,y:de.y,score:de.score,isX:de.isX,isMiss:de.isMiss,timestamp:de.timestamp})):null;Ye?Ye.then(async Pe=>{if(!Pe){await Le();return}Ce=Pe.id??null,await W(()=>hp(de.id,Pe.id??void 0))}).catch(async Pe=>{await Le()}).finally(ze):(await Le(),ze())}catch{ze()}},[f,r,t,n,Ne,W,Q,le]),Ie=x.useCallback(async()=>{if(y.current)return;const I=g.current,R=I?.ends[I.ends.length-1];if(!I||!R||R.arrows.length===0)return;const K=R.arrows[R.arrows.length-1];y.current=!0,S(!0);try{let ne,V;await W(async()=>{ne=(await G1(K.id))?.backendId,V=D.current.get(K.id),await G6(K.id);const re=Q(I.id),me=!Jn(re),de=Wn(),he=await fr(re),Ce=he??I,He=me&&de&&he?.isSynced===!0,ze=Math.max(Ce.arrowCount-1,0),Le=Ce.totalScore-K.score,Ee={id:re,startTime:I.startTime,endTime:I.endTime,totalScore:Le,arrowCount:ze,xCount:Ce.xCount-(K.isX?1:0),tenCount:Ce.tenCount-(K.score===10?1:0),average:ze>0?Le/ze:0,isComplete:I.isComplete,isSynced:!!He,lastModified:Date.now(),settings:{bowType:R.bowType||"recurve",distance:R.distance?.label||n.label,targetSize:R.targetSize||t},endIds:I.ends.map(Ye=>Ye.id).filter(Ye=>Ye!==void 0).map(Q)};await Pr(Ee)});const ie=[R.id,Q(R.id)];if(g.current=rE(I,ie,K),o(re=>re&&rE(re,ie,K)),Wn()){const re=async de=>{const he=Q(de);return Jn(he)?await M.current.get(de)??null:he};(async()=>{let de=ne??(V?await V:null);if(!de&&R.id){const he=await re(I.id),Ce=await re(R.id);if(!he||!Ce)return"not on backend";de=(await er.getSession(he)).ends.find(ze=>ze.id===Ce)?.arrows.find(ze=>ze.timestamp===K.timestamp)?.id??null}return de?(await Sp.removeArrow(de),"removed"):"not on backend"})().then(de=>{}).catch(de=>{})}}catch(ne){throw ne}finally{y.current=!1,S(!1)}},[n,t,W,Q]),Be=x.useCallback(async()=>{if(!(!f||f.arrows.length===0||!r))try{const I=`offline_end_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,R=f.endNumber+1,K={id:I,endNumber:R,endTotal:0,arrows:[],bowType:f.bowType,distance:f.distance,targetSize:f.targetSize,numArrows:0};await W(()=>K1({id:I,sessionId:Q(r.id),endNumber:R,arrowIds:[],isSynced:!1,lastModified:Date.now()}));const ne=[f.id,Q(f.id)];if(o(V=>V&&{...V,ends:[...V.ends.map(ie=>ne.includes(ie.id)?{...ie,numArrows:ie.arrows.length}:ie),K]}),Wn()&&f.id){const V=le([r.id,f.id],"finish end",async([ie,re])=>{await er.finishEnd(ie,re);const de=(await er.createEnd(ie,{bowType:f.bowType,distance:f.distance?.label||"18m",targetSize:f.targetSize})).id;return de?(await W(async()=>{await Vs(I,de),await te(I,de),await Zs(new Map([[I,de]])),j.current.set(I,de)}),o(he=>he&&{...he,ends:he.ends.map(Ce=>Ce.id===I?{...Ce,id:de}:Ce)}),de):null});if(V){const ie=V.catch(re=>null);M.current.set(I,ie),await ie}}}catch{}},[f,r,W,Q,te,le]),Yt=x.useCallback(async()=>{if(r)try{const I=Date.now();o(R=>{if(!R)return R;const ne=f&&f.arrows.length===0?R.ends.slice(0,-1):R.ends;return{...R,ends:ne,endTime:I,isComplete:!0}}),await W(async()=>{const R=Q(r.id),K=await fr(R);K&&(K.endTime=I,K.isComplete=!0,K.lastModified=Date.now(),K.isSynced=!1,await Pr(K))}),Wn()&&(le([r.id],"session finish",([K])=>oe(K))??oe(Q(r.id))).then(()=>{}).catch(K=>{})}catch{}},[r,f,W,Q,le,oe]),zt=x.useRef(!1),fn=x.useCallback(async()=>{zt.current=!0,A.current=!1,o(null),s(!0);try{await Oe(!0)}catch{o(null)}finally{s(!1),zt.current=!1}},[Oe]),J=x.useRef(!1);x.useEffect(()=>{if(!r&&u&&!J.current&&!zt.current){J.current=!0;const I=setTimeout(()=>{u&&!r&&(s(!1),J.current=!1)},1e4);Oe().catch(R=>{s(!1),J.current=!1}).finally(()=>{clearTimeout(I)})}},[r,u,Oe]);const Te=x.useCallback(async(I,R,K)=>{if(!(!f||!r||!f.id))try{const ne=[f.id,Q(f.id)];o(V=>V&&{...V,ends:V.ends.map(ie=>ne.includes(ie.id)?{...ie,bowType:I,distance:R,targetSize:K}:ie)}),Wn()&&le([r.id,f.id],"end settings",([V,ie])=>er.updateEnd(V,ie,{targetSize:K,distance:R.label,bowType:I}))?.then(V=>{}).catch(V=>{})}catch{}},[f,r,Q,le]);return x.useEffect(()=>{const I=async()=>{const R=w.current;R&&R.backendState==="local"&&Se(R);try{const ne=(await X1()).filter(V=>V.isComplete||!Jn(V.id));ne.length>0&&await Promise.all(ne.map(V=>oe(V.id).catch(ie=>{})))}catch{}};return window.addEventListener("online",I),()=>{window.removeEventListener("online",I)}},[oe,Se]),{session:r,currentEnd:f,isLoading:u,isSessionComplete:d,canAddArrow:h,canFinishEnd:p,startSession:Oe,addArrow:je,removeLastArrow:Ie,isUndoing:b,finishCurrentEnd:Be,finishSession:Yt,resetSession:fn,updateCurrentEndSettings:Te}}const oG=T.button`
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
`,lG=T.div`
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
`,uG=T.div`
  position: relative;
  display: flex;
  align-items: center;
`,sG=x.memo(({currentEnd:e,onSelect:t,className:n,"data-testid":r})=>{const{selectedDistance:o,availableDistances:u,selectDistance:s}=Ev(e,t),[f,d]=x.useState(!1),h=()=>{d(!0)},p=()=>{d(!1)},g=async y=>{await s(y)};return E.jsxs(uG,{className:n,"data-testid":r,children:[E.jsxs(oG,{onClick:h,role:"button","aria-haspopup":"dialog","aria-label":`Current distance: ${o.label}. Click to change distance.`,title:`Current: ${o.label}`,"data-testid":"distance-selector-button",children:[o.label,E.jsx(lG,{"aria-hidden":"true"})]}),E.jsx(qE,{isOpen:f,selectedDistance:o,availableDistances:u,onSelect:g,onClose:p})]})});function ov(){return!gv}const cG=(e,t)=>{const[n,r]=x.useState([]),[o,u]=x.useState(!1),[s,f]=x.useState(null),d=x.useRef(new Set),h=x.useCallback(async()=>{if(!(!e||!t)){u(!0),f(null);try{const b=(await K6(t)).map(A=>{const w=URL.createObjectURL(A.blob);return d.current.add(w),{id:A.id,endId:A.endId,mimeType:A.mimeType,fileSize:A.fileSize,width:A.width||0,height:A.height||0,url:w,createdAt:A.createdAt,updatedAt:A.createdAt}});r(b);const S=ov()}catch(y){const b=y instanceof Error?y.message:"Failed to fetch end pictures";f(b)}finally{u(!1)}}},[e,t]),p=x.useCallback(async y=>{if(!e||!t)return f("Missing session/end information"),!1;if(!["image/jpeg","image/jpg","image/png","image/webp","image/heic","image/heif"].includes(y.type.toLowerCase())){const S=`Invalid file type: ${y.type}. Please upload an image file (JPEG, PNG, WebP, or HEIC).`;return f(S),!1}try{const S=`offline_picture_${Date.now()}_${Math.random().toString(36).substr(2,9)}`;let A,w;try{const D=await createImageBitmap(y);A=D.width,w=D.height,D.close()}catch{}const j={id:S,endId:t,sessionId:e,blob:y,mimeType:y.type,fileSize:y.size,width:A,height:w,createdAt:Date.now(),isSynced:!1};await dE(j);const M=URL.createObjectURL(y);d.current.add(M);const k={id:S,endId:t,mimeType:y.type,fileSize:y.size,width:A||0,height:w||0,url:M,createdAt:j.createdAt,updatedAt:j.createdAt};r(D=>[...D,k]);const P=ov();return!0}catch(S){const A=S instanceof Error?S.message:"Upload failed";return f(A),!1}},[e,t]),g=x.useCallback(async y=>{const b=await qr();if(!b||!e||!t)return f("Missing authentication or session/end information"),!1;try{const A=await(await fetch(`${o4}/sessions/${e}/ends/${t}/pictures/${y}`,{method:"DELETE",headers:{"X-Session-Token":b}})).json();if(!A.success)throw new Error(A.error||"Failed to delete picture");return r(w=>{const j=w.find(M=>M.id===y);return j&&j.url.startsWith("blob:")&&(URL.revokeObjectURL(j.url),d.current.delete(j.url)),w.filter(M=>M.id!==y)}),!0}catch(S){const A=S instanceof Error?S.message:"Delete failed";return f(A),!1}},[e,t]);return x.useEffect(()=>{h()},[h]),x.useEffect(()=>{const y=d.current;return()=>{y.forEach(b=>{b.startsWith("blob:")&&URL.revokeObjectURL(b)}),y.clear()}},[]),{pictures:n,isLoading:o,error:s,uploadEndPicture:p,deleteEndPicture:g,refetch:h}},fG=e=>{const[t,n]=x.useState([]),[r,o]=x.useState(!1),[u,s]=x.useState(null),f=x.useRef(new Set),d=x.useCallback(async()=>{if(e){o(!0),s(null);try{const h=await X6(e),{getEndsForSession:p}=await kE(async()=>{const{getEndsForSession:A}=await import("./utils-CpceT1Nw.js").then(w=>w.E);return{getEndsForSession:A}},[]),g=await p(e),y=new Map(g.map(A=>[A.id,A.endNumber])),b=h.map(A=>{const w=URL.createObjectURL(A.blob);return f.current.add(w),{id:A.id,endId:A.endId,endNumber:y.get(A.endId)||0,mimeType:A.mimeType,fileSize:A.fileSize,width:A.width||0,height:A.height||0,url:w,createdAt:A.createdAt,updatedAt:A.createdAt}});n(b);const S=ov()}catch(h){const p=h instanceof Error?h.message:"Failed to fetch session pictures";s(p)}finally{o(!1)}}},[e]);return x.useEffect(()=>{d()},[d]),x.useEffect(()=>{const h=f.current;return()=>{h.forEach(p=>{p.startsWith("blob:")&&URL.revokeObjectURL(p)}),h.clear()}},[]),{pictures:t,isLoading:r,error:u,refetch:d}},lv=({title:e,subtitle:t,showSpinner:n=!1})=>E.jsxs("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"#f8f9fa",gap:"16px"},children:[n&&E.jsxs(E.Fragment,{children:[E.jsx("div",{style:{width:"48px",height:"48px",border:"4px solid #e5e7eb",borderTopColor:"#3b82f6",borderRadius:"50%",animation:"spin 1s linear infinite"}}),E.jsx("style",{children:`
            @keyframes spin {
              to {
                transform: rotate(360deg);
              }
            }
          `})]}),E.jsxs("div",{style:{textAlign:"center"},children:[E.jsx("h1",{style:{fontSize:"20px",fontWeight:700,color:"#1f2937",margin:0},children:e}),t&&E.jsx("div",{style:{fontSize:"14px",color:"#6b7280",marginTop:"8px"},children:t})]})]}),aE=T.div`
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
`,dG=T.div`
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
`,hG=T.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,pG=T.h1`
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`,mG=T.div`
  font-size: 14px;
  color: #6b7280;
`,gG=T.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  width: 100%;

  @media (max-width: 768px) {
    justify-content: space-between;
    width: 100%;
  }
`,iE=T.div`
  display: flex;
  gap: 12px;
  align-items: center;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,vG=T.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;

  @media (max-width: 768px) {
    gap: 16px;
  }
`,yG=T.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,bG=T.div`
  background: transparent;
  padding: 0;

  @media (max-width: 768px) {
    padding: 0;
  }
`,oE=T.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 8px;
  }
`,xG=T.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;

  @media (max-width: 768px) {
    padding: 12px;
    border-radius: 8px;
  }
`,Ac=T.button`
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
`,wG=T.div`
  display: flex;
  align-items: center;
`,SG=T.button`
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
`,AG=T.input`
  display: none;
`,EG=T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  overflow: hidden;
`,OG=T.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`,TG=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 8px;
  }
`,jG=T.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  background: #f9fafb;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`,CG=T.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,MG=T(Av)`
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;

  /* Ensure our placeholders are visible */
  > * {
    width: 100%;
    height: 100%;
  }
`,kG=T.div`
  text-align: center;
  color: #9ca3af;
  font-style: italic;
  padding: 40px 20px;
  font-size: 16px;
`,_G=T.div`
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
`,DG=T.div`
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
`,zG=T.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,PG=T.h2`
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
`,RG=T.button`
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
`,NG=T.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f9fafb;
  padding: 20px;
`,LG=T.div`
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
`,$G=T.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  height: 100%;
  box-sizing: border-box;
  overflow: auto;
`,UG=T.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 12px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
    gap: 8px;
  }
`,BG=T.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: #f9fafb;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
`,qG=T.div`
  padding: 4px 6px;
  font-size: 10px;
  font-weight: 600;
  color: #1f2937;
  text-align: center;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`,IG=({targetSize:e,endType:t})=>{const{defaultBowType:n,defaultDistance:r,defaultTargetSize:o,profileUpdatedAt:u}=Sf(),s=x.useMemo(()=>({targetSize:e,endType:t,bowType:n,distance:r}),[e,t,n,r]),{session:f,currentEnd:d,isLoading:h,isSessionComplete:p,canAddArrow:g,canFinishEnd:y,addArrow:b,removeLastArrow:S,isUndoing:A,finishCurrentEnd:w,finishSession:j,resetSession:M,updateCurrentEndSettings:k}=iG(s),P=x.useCallback(V=>{d&&k(V,d.distance||{value:18,label:"18m"},d.targetSize||e)},[k,d,e]),D=x.useCallback(V=>{d&&k(d.bowType||"compound",V,d.targetSize||e)},[k,d,e]),L=x.useCallback(V=>{d&&k(d.bowType||"compound",d.distance||{value:18,label:"18m"},V)},[k,d]);bv(d,P);const{selectedDistance:Y}=Ev(d,D);wf();const[Q,W]=x.useState(!1);x.useEffect(()=>{d&&(!d.arrows||d.arrows.length===0)&&u>0&&k(n,r,o)},[n,r,o,u,d?.id,d?.arrows?.length]);const le=x.useRef(null),te=x.useRef(null),[ae,ue]=x.useState(!1),{uploadEndPicture:ge}=cG(f?.id||"",d?.id||""),ye=d?.targetSize??e,$=()=>{const V=window.innerWidth,ie=V<=768;if(V<=480){const me=V*.95;return{width:me,height:me}}else if(ie){const me=V*.95;return{width:me,height:me}}return{width:800,height:800}},[X,oe]=x.useState($());x.useEffect(()=>{const V=()=>{oe($())};return window.addEventListener("resize",V),()=>window.removeEventListener("resize",V)},[]);const fe=(V,ie)=>{if(!g)return;const re=X.width,me=X.height,de=zt?1.3:1.8,he=re*de,Ce=me*de,He=(he-re)/2,ze=(Ce-me)/2,Le=V-He,Ee=ie-ze;b(Le,Ee,re,me)},Se=()=>{y&&w()},Ne=()=>{j()},Oe=()=>{M()},je=()=>{W(!0)},Ie=()=>{W(!1)},Be=()=>{y&&d?.id&&f?.id&&te.current?.click()},Yt=async V=>{const ie=V.target.files?.[0];if(ie&&y){ue(!0);try{await ge(ie)&&w()}catch{}finally{ue(!1),te.current&&(te.current.value="")}}},[zt,fn]=x.useState(()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));x.useLayoutEffect(()=>{const V=()=>/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<=768;fn(V());const ie=()=>{fn(V())};return window.addEventListener("resize",ie),()=>window.removeEventListener("resize",ie)},[]);const{pictures:J,isLoading:Te}=fG(p&&f?f.id:""),[I,R]=x.useState(!1),[K,ne]=x.useState(null);return x.useEffect(()=>{if(p&&!I){const V=setTimeout(()=>{R(!0)},300);return()=>clearTimeout(V)}else!p&&I&&R(!1)},[p,I]),h||!f?E.jsx(lv,{title:"Loading Session...",subtitle:"Setting up your practice session"}):p?I?E.jsxs(aE,{style:{position:"fixed",top:0,left:0,right:0,bottom:0,display:"flex",flexDirection:"column",overflow:"hidden",padding:0,minHeight:"unset",height:"100dvh",gap:0},children:[E.jsx("div",{style:{height:"20dvh",flexShrink:0,padding:"8px"},children:E.jsx(P3,{session:f})}),E.jsx("div",{style:{height:!Te&&J.length>0?"35dvh":"70dvh",flexShrink:0,padding:"0 8px"},children:E.jsx($G,{children:f.ends.length>0?E.jsx(UG,{children:f.ends.map(V=>E.jsxs(BG,{onClick:()=>ne(V),style:{cursor:"pointer"},children:[E.jsxs(qG,{children:["End ",V.endNumber," - ",V.endTotal," points"]}),E.jsx(iv,{size:V.targetSize||"122cm",arrows:V.arrows,width:300,height:300,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})]},V.id))}):E.jsx(kG,{children:"No ends in this session."})})}),!Te&&J.length>0&&E.jsx("div",{style:{height:"35dvh",flexShrink:0,padding:"0 8px"},children:E.jsx(OG,{children:E.jsx(TG,{children:J.map(V=>{const ie=f.ends.find(re=>re.endNumber===V.endNumber);return E.jsxs(jG,{children:[E.jsxs(CG,{children:["End ",V.endNumber," - ",ie?.endTotal||0," points"]}),E.jsx(MG,{src:V.url,alt:`End ${V.endNumber} picture`,onError:()=>{}})]},V.id)})})})}),E.jsx("div",{style:{height:"10dvh",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"},children:E.jsxs(oE,{style:{padding:"8px",background:"#ffffff",borderTop:"1px solid #e5e7eb"},children:[E.jsx(tE,{}),E.jsx(Ac,{$variant:"primary",onClick:Oe,children:"Start New Session"})]})}),K&&E.jsx(_G,{onClick:()=>ne(null),children:E.jsxs(DG,{onClick:V=>V.stopPropagation(),children:[E.jsxs(zG,{children:[E.jsxs(PG,{children:["End ",K.endNumber," - ",K.endTotal," points"]}),E.jsx(RG,{onClick:()=>ne(null),children:"×"})]}),E.jsx(NG,{children:E.jsx(iv,{size:K.targetSize||"122cm",arrows:K.arrows,width:500,height:500,showNumbers:!1,showArrowScores:!0,expansionFactor:1.3})}),E.jsxs(LG,{children:[E.jsx("span",{children:E.jsx("span",{className:"distance",children:K.distance?.label||"18m"})}),E.jsx("span",{children:"•"}),E.jsx("span",{children:E.jsx("span",{className:"bow-type",children:K.bowType||"recurve"})}),E.jsx("span",{children:"•"}),E.jsx("span",{children:E.jsx("span",{className:"target-size",children:K.targetSize||"122cm"})})]})]})})]}):E.jsx(lv,{title:"Session Complete!",subtitle:"Preparing your results..."}):E.jsxs(aE,{children:[E.jsxs(dG,{children:[E.jsxs(hG,{children:[E.jsx(pG,{children:"Practice Session"}),E.jsxs(mG,{children:[E.jsx("span",{"data-testid":"session-target-size",children:ye})," ","target -"," ",E.jsx("span",{"data-testid":"session-distance",children:Y.label})," ","-"," ",E.jsx("span",{"data-testid":"session-arrow-count",children:d?.arrows.length||0})," ","arrows - end #",E.jsx("span",{"data-testid":"session-end-number",children:d?.endNumber||1})]})]}),E.jsxs(gG,{children:[E.jsxs(iE,{children:[E.jsx(B4,{currentEnd:d,onSelect:L,"data-testid":"target-size-selector"}),E.jsx(A4,{"data-testid":"bow-type-selector"}),E.jsx(sG,{currentEnd:d,onSelect:D,"data-testid":"distance-selector"})]}),E.jsxs(iE,{children:[E.jsx(tE,{}),E.jsx(F4,{ref:le,onClick:je,"data-testid":"profile-button"})]})]})]}),E.jsx(vG,{children:E.jsxs(yG,{children:[E.jsxs(bG,{children:[E.jsx(EG,{"data-testid":"target-container",children:E.jsx(k3,{size:ye,arrows:d?.arrows||[],onTargetClick:fe,width:X.width,height:X.height,showNumbers:!zt,expansionFactor:zt?1.3:1.8,"data-testid":"target"})}),E.jsx(AG,{ref:te,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:Yt,capture:zt?"environment":void 0})]}),E.jsx(xG,{children:E.jsxs(oE,{children:[E.jsx(Ac,{onClick:S,disabled:!d||d.arrows.length===0||A,children:"Undo"}),E.jsxs(wG,{children:[E.jsx(Ac,{$variant:"primary",$isConnected:"left",onClick:Se,disabled:!y||ae,children:ae?"Uploading...":"Finish End"}),E.jsx(SG,{$variant:"primary",$isConnected:"right",onClick:Be,disabled:!y||ae,title:"Take picture and finish end","data-testid":"camera-finish-end-button",children:"📷"})]}),E.jsx(Ac,{$variant:"danger",onClick:Ne,children:"Finish Session"})]})})]})}),E.jsx(XD,{isOpen:Q,onClose:Ie,triggerElementRef:le})]})};T.div`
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
`;const HG=sE`
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`,YG=sE`
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
`,GG=T.div`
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
  animation: ${e=>e.$isExiting?YG:HG} 0.3s ease-out;

  @media (max-width: 768px) {
    top: 16px;
    right: 16px;
    left: 16px;
    min-width: auto;
  }
`,KG=T.span`
  font-size: 16px;
  color: white;
`,XG=({message:e,isVisible:t,onClose:n,duration:r=1e3})=>{const[o,u]=x.useState(!1);return x.useEffect(()=>{if(t){u(!1);const s=setTimeout(()=>{u(!0),setTimeout(n,300)},r);return()=>clearTimeout(s)}},[t,r,n]),t?E.jsxs(GG,{$isVisible:t,$isExiting:o,"data-testid":"toast-notification",children:[E.jsx(KG,{children:"✓"}),e]}):null};function VG(){const e=JY(),t=rG(),[n,r]=Yr.useState(!1);Yr.useEffect(()=>{if(t.pendingCount>0||t.isSyncing)r(!0);else{const u=setTimeout(()=>r(!1),3e3);return()=>clearTimeout(u)}},[t.pendingCount,t.isSyncing]);const o=()=>{aG()};return e&&!n?null:E.jsxs("div",{className:"offline-indicator",children:[!e&&E.jsxs("div",{className:"network-status offline",children:[E.jsx("span",{className:"status-icon",children:"⚠️"}),E.jsx("span",{className:"status-text",children:"You are offline. Your practice data will be saved locally and synced when you're back online."})]}),n&&E.jsxs("div",{className:`sync-status ${t.isSyncing?"syncing":t.lastError?"error":"pending"}`,children:[t.isSyncing&&E.jsxs(E.Fragment,{children:[E.jsx("span",{className:"sync-icon spinning",children:"🔄"}),E.jsx("span",{className:"sync-text",children:"Syncing..."})]}),!t.isSyncing&&t.pendingCount>0&&E.jsxs(E.Fragment,{children:[E.jsx("span",{className:"sync-icon",children:"📤"}),E.jsxs("span",{className:"sync-text",children:[t.pendingCount," item",t.pendingCount!==1?"s":""," pending sync"]}),e&&E.jsx("button",{className:"retry-button",onClick:o,"aria-label":"Retry sync",children:"Retry"})]}),!t.isSyncing&&t.pendingCount===0&&t.lastSyncTime&&E.jsxs(E.Fragment,{children:[E.jsx("span",{className:"sync-icon",children:"✅"}),E.jsx("span",{className:"sync-text",children:"All data synced"})]}),t.lastError&&E.jsxs("span",{className:"sync-error",title:t.lastError,children:["Error: ",t.lastError]})]})]})}function lE(e){return e.url}function ZG(){const[e,t]=x.useState({isInitialized:!1,isLoading:!0,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});x.useEffect(()=>{let o=!0;const u=async f=>{if(Ra.isOnline)try{performance.mark("init-data-fetch-start");const[d,h]=await Promise.allSettled([dr.getProfile(),dr.getProfilePictureMetadata()]);if(performance.mark("init-data-fetch-end"),performance.measure("init-data-fetch","init-data-fetch-start","init-data-fetch-end"),!o)return;if(d.status==="rejected"){const b=d.reason;if(b instanceof Error&&(b.message.includes("401")||b.message.includes("Unauthorized")||b.message.includes("Invalid session token")||b.message.toLowerCase().includes("invalid token"))){u4(),o&&t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:null});return}}const p=d.status==="fulfilled"&&d.value?{...d.value,createdAt:d.value.createdAt||Date.now(),updatedAt:d.value.updatedAt||Date.now()}:null,g=h.status==="fulfilled"&&h.value?h.value:null,y=g?lE(g):null;if(!o)return;t({isInitialized:!0,isLoading:!1,profile:p,profilePictureUrl:y,profilePictureMetadata:g,sessionToken:f}),performance.mark("app-init-complete"),performance.measure("app-init-total","app-init-start","app-init-complete"),y&&f&&pg(y,f).catch(b=>{})}catch{if(!o)return;t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:f})}};return(async()=>{performance.mark("app-init-start"),performance.mark("token-fetch-start");const f=await qr();performance.mark("token-fetch-end"),performance.measure("token-fetch","token-fetch-start","token-fetch-end"),o&&(t({isInitialized:!0,isLoading:!1,profile:null,profilePictureUrl:null,profilePictureMetadata:null,sessionToken:f}),Ra.isOnline&&(f?u(f).catch(d=>{}):dr.getProfile().then(async()=>{const d=await qr();d&&o&&await u(d)}).catch(d=>{})))})(),()=>{o=!1}},[]);const n=x.useCallback(async()=>{try{const o=await dr.getProfile();if(o){const u={...o,createdAt:o.createdAt||Date.now(),updatedAt:o.updatedAt||Date.now()};t(s=>({...s,profile:u}))}else t(u=>({...u,profile:null}))}catch{t(u=>({...u,profile:null}))}},[]),r=x.useCallback(async()=>{try{const o=await dr.getProfilePictureMetadata();if(o){const u=lE(o);t(f=>({...f,profilePictureUrl:u,profilePictureMetadata:o}));const s=await qr();s&&pg(u,s).catch(f=>{})}else t(u=>({...u,profilePictureUrl:null,profilePictureMetadata:null}))}catch{t(u=>({...u,profilePictureUrl:null,profilePictureMetadata:null}))}},[]);return{...e,refreshProfile:n,refreshProfilePicture:r}}function QG({children:e}){const t=ZG();return E.jsx(RE.Provider,{value:t,children:e})}const xM="aircherlog.localNoteDismissed",FG=T.div`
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
`,WG=T.button`
  flex: none;
  border: none;
  background: transparent;
  color: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  padding: 0 2px;
`;function JG(){try{return localStorage.getItem(xM)==="1"}catch{return!1}}function eK(){const[e,t]=x.useState(JG);if(e)return null;const n=()=>{try{localStorage.setItem(xM,"1")}catch{}t(!0)};return E.jsxs(FG,{role:"note","data-testid":"local-mode-note",children:[E.jsx("span",{children:IE}),E.jsx(WG,{type:"button",onClick:n,"aria-label":"Dismiss note","data-testid":"local-mode-note-dismiss",children:"×"})]})}const uE=N6`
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
`,tK=T.div`
  min-height: 100vh;
  background: #f8f9fa;
`;function nK(){const{isInitialized:e,isLoading:t}=yv(),n=V1.targetSize,r=V1.endType,[o,u]=x.useState({message:"",isVisible:!1});x.useEffect(()=>{const f=d=>{u({message:d.detail.message,isVisible:!0})};return window.addEventListener("profileSaveSuccess",f),()=>window.removeEventListener("profileSaveSuccess",f)},[]);const s=()=>{u(f=>({...f,isVisible:!1}))};return!e||t?E.jsxs(E.Fragment,{children:[E.jsx(uE,{}),E.jsx(lv,{title:"Loading AIrcherlog...",showSpinner:!0})]}):E.jsxs(tK,{children:[E.jsx(uE,{}),E.jsx(VG,{}),E.jsx(eK,{}),E.jsxs(G_,{children:[E.jsx(ug,{path:"/",element:E.jsx(IG,{targetSize:n,endType:r})}),E.jsx(ug,{path:"*",element:E.jsx(H_,{to:"/",replace:!0})})]}),E.jsx(XG,{message:o.message,isVisible:o.isVisible,onClose:s,duration:1e3})]})}function rK(){return E.jsx(QG,{children:E.jsx(nK,{})})}const uv="/archery/";qr().catch(e=>{});gD();"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register(`${uv}sw.js`,{scope:uv}).then(e=>{}).catch(e=>{})});e_.createRoot(document.getElementById("root")).render(E.jsx(x.StrictMode,{children:E.jsx(p3,{basename:uv.replace(/\/$/,"")||void 0,children:E.jsx(rK,{})})}));

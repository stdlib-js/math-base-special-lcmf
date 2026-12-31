"use strict";var s=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(i){throw (r=0, i)}};};var n=s(function(m,f){
var v=require('@stdlib/math-base-assert-is-nanf/dist'),c=require('@stdlib/math-base-special-gcdf/dist'),u=require('@stdlib/number-float64-base-to-float32/dist'),t=u(0);function q(e,r){var i;return e=u(e),r=u(r),e<t&&(e=-e),r<t&&(r=-r),i=c(e,r),v(i)?i:e===t||r===t?t:u(u(e/i)*r)}f.exports=q
});var o=n();module.exports=o;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map

// Copyright (c) 2026 The Stdlib Authors. License is Apache-2.0: http://www.apache.org/licenses/LICENSE-2.0
/// <reference types="./index.d.ts" />
import s from"https://cdn.jsdelivr.net/gh/stdlib-js/math-base-assert-is-nanf@v0.2.3-esm/index.mjs";import t from"https://cdn.jsdelivr.net/gh/stdlib-js/math-base-special-gcdf@v0.1.1-esm/index.mjs";import e from"https://cdn.jsdelivr.net/gh/stdlib-js/number-float64-base-to-float32@v0.2.3-esm/index.mjs";var r=e(0);function i(i,m){var n;return i=e(i),m=e(m),i<r&&(i=-i),m<r&&(m=-m),n=t(i,m),s(n)?n:i===r||m===r?r:e(e(i/n)*m)}export{i as default};
//# sourceMappingURL=index.mjs.map

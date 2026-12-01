// Stand-in for next/dist/build/polyfills/polyfill-module (see next.config.ts).
//
// Next.js always bundles that module into the main client chunk. It polyfills
// Array.prototype.at/flat/flatMap, Object.fromEntries/hasOwn, trimStart/trimEnd,
// Promise.prototype.finally, URL.canParse and Symbol.description, all of which
// are native in every browser Next.js 16 supports (Chrome/Edge/Firefox 111+,
// Safari 16.4+; see the "browserslist" field in package.json). Lighthouse
// flags it as ~14 KiB of legacy JavaScript, so it is replaced with nothing.

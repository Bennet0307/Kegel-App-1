# decode-uri-component (vendored CommonJS build)

This folder is a small, local copy of
[`decode-uri-component@0.5.1`](https://www.npmjs.com/package/decode-uri-component).
It fixes the denial-of-service advisories GHSA-vcc3-ghjq-m6fr and
GHSA-qr28-fpjm-wq7f.

## Why it exists

Expo SDK 57's `expo-router` depends on `query-string@7.1.3`, which loads
`decode-uri-component` with CommonJS `require()` and calls it as a
function. Upstream 0.5.1 is ESM-only, so `query-string@7` cannot load it.
This copy is the upstream 0.5.1 `index.js` with one line changed:

```diff
-export default function decodeUriComponent(encodedURI) {
+module.exports = function decodeUriComponent(encodedURI) {
```

`index.js` and `index.d.ts` are otherwise unchanged from upstream 0.5.1.
The license is upstream's MIT license, unchanged.

It is wired in through the root `package.json` (`dependencies` and
`overrides`). npm `overrides` cannot point straight at a `file:` folder,
so the root dependency declares the local path and the override refers to
it with `$decode-uri-component`.

## When to delete it

Delete this folder, the `decode-uri-component` dependency and the
`overrides` entry as soon as `expo-router` no longer depends on
`query-string` (Expo SDK 58). After `npm install`, `npm ls
decode-uri-component` should then print nothing.

/**
 *
 *	@Project: @cldmv/eslint-plugin-jsonv
 *	@Filename: /src/index.cjs
 *	@Date: 2026-11-01T12:06:11-08:00 (1793563571)
 *	@Author: Nate Corcoran <CLDMV>
 *	@Email: <Shinrai@users.noreply.github.com>
 *	-----
 *	@Last modified by: Nate Corcoran <CLDMV> (Shinrai@users.noreply.github.com)
 *	@Last modified time: 2026-11-01T16:27:58-08:00 (1793579278)
 *	-----
 *	@Copyright: Copyright (c) 2013-2026 Catalyzed Motivation Inc. All rights reserved.
 *
 */

/**
 * CommonJS entry point: the generic CLDMV shim over the ESM plugin.
 *
 * Node's `require()` loads an ES module synchronously as long as its module graph has no
 * top-level await, so this file re-exports `./index.mjs` instead of a second CJS bundle.
 * The package root has a single export, the plugin, so `require("@cldmv/eslint-plugin-jsonv")`
 * returns the plugin object itself, the shape an `eslint.config.cjs` puts under `plugins`, with
 * `.default` pointing back at it.
 * `JsonvSourceCode` lives on its own subpath, `@cldmv/eslint-plugin-jsonv/source-code`.
 *
 * Node.js versions without require(esm) would fail with a bare ERR_REQUIRE_ESM, so the check
 * below fails early with a message that says what to do instead.
 *
 * tsup.config.mjs copies this file verbatim to dist/index.cjs. Its `require("./index.mjs")`
 * resolves to the sibling src/index.mjs in a checkout and to dist/index.mjs in a build.
 *
 * @module @cldmv/eslint-plugin-jsonv
 */
"use strict";

if (!process.features?.require_module) {
	const error = new Error(
		`@cldmv/eslint-plugin-jsonv: require() needs Node.js ^20.19.0 or >=22.13.0 (this is ${process.version}). On older Node.js, load the package with import() instead.`
	);
	error.code = "ERR_REQUIRE_ESM";
	throw error;
}

// Same exports as `import`, in the usual CommonJS shape. When every export is one function or object
// (a default plus a named alias, or a single named export), require(x) is that value, so require(x)(...)
// works, and it carries .default and every exported name. Anything else is the module object
// ({ default, ...named }).
const esm = require("./index.mjs");
const keys = Object.keys(esm).filter((key) => key !== "__esModule");
const values = new Set(keys.map((key) => esm[key]));
let entry = esm;
if (values.size === 1) {
	const value = esm[keys[0]];
	if (value !== null && (typeof value === "function" || typeof value === "object")) {
		for (const key of new Set(["default", ...keys])) {
			if (!(key in value)) value[key] = value;
		}
		entry = value;
	}
}
module.exports = entry;

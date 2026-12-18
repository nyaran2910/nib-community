# Nib Community Plugins

The Nib app reads registry.json on main. To submit a plugin, fork this repository and open a pull request adding plugins/<id>/manifest.json, main.js, README.md and a license. Use a unique lowercase ASCII id with digits and hyphens, API 1, a semantic version, author and the minimum permissions required. Document each permission and any network destinations. See the [Nib plugin API](https://github.com/nyaran2910/nib/blob/main/docs/plugins.md).

Run `node registry.mjs` and commit registry.json. Updates use the same path and a higher version. Maintainers review source, permissions, licensing and behavior before merging. Do not submit minified code, credentials or generated dependencies. A merge publishes the entry. Nib checks the source digest and requires separate approval on each device.

Each plugin has its own license.

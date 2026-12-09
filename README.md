[![](homepage_light.png)](https://smitp.cc/)

OpenBanner is served at `https://smitp.cc/openbanner/`. The Pages workflow builds
the latest `smit4k/openbanner` main branch, including its WebAssembly package,
before publishing. Its live commit is recorded at `/openbanner/version.txt`.

To include OpenBanner in a local preview, build its WASM package and web app:

```sh
wasm-pack build ../openbanner/crates/openbanner-wasm --target web --out-dir pkg
npm --prefix ../openbanner/web ci
npm --prefix ../openbanner/web run build
mkdir -p static/openbanner
cp -R ../openbanner/web/dist/. static/openbanner/
zola serve
```

Open `http://127.0.0.1:1111/openbanner/`. The generated `static/openbanner/`
directory is ignored by version control; rebuild and copy it when OpenBanner
changes. Run `zola build` followed by `node tests/openbanner.mjs` to check the
complete output.

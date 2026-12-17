# toqello-app

Shared front-end bundle for **my.YellowDolphins**, the client portal (beta at `yellowdolphins.io/app`, moving to `my.yellowdolphins.io`).

Every `/app` page in Webflow loads one script from jsDelivr, pinned to a commit and checked with an SRI hash:

```html
<script src="https://cdn.jsdelivr.net/gh/Toqello/toqello-app@<commit-sha>/dist/app.min.js"
        integrity="sha384-..." crossorigin="anonymous"></script>
```

The page head only keeps the meta tags and a background colour. The CSS ships inside the bundle, so a style change needs no Webflow edit beyond the new script tag.

## Layout

- `src/app.js` shell, menu, session, files, profile, permissions
- `src/ydr.js` Results views, `src/yda.js` Approve views, `src/ydu.js` confirm-it's-you and remembered devices
- `src/style.html` CSS for the page head, `src/meta.html` meta tags
- `dist/app.min.js` the built bundle (this is what jsDelivr serves)
- `build.js` builds the bundle and prints the script tag with its SRI hash

## Release

1. Change `VER` in `src/app.js` (the login page shows the same version).
2. `npm install && npm run build`
3. Commit and push to `main`.
4. `REF=<commit-sha> npm run build` prints the script tag. Paste it into the footer of every `/app` page in Webflow, then publish.

A commit never changes, so the SRI hash on live pages always matches. A GitHub release with the version name is optional, for readability.

No secrets live here. The webhooks it calls check the session on the server.

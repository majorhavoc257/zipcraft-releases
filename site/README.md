# zipcraft.app website

A single static page served by nginx in a Docker container. Every push to `main` that
touches `site/` or the screenshots in `docs/` builds a new image at
`ghcr.io/majorhavoc257/zipcraft-site:latest`.

- **Download button and version** come from the newest GitHub release, so a new app
  release shows up on the site within 10 minutes with no rebuild. The container fetches
  the release list from GitHub's API and caches it (`/api/releases`), so visitors never
  hit GitHub's rate limit. `/download` always redirects to the latest release, even
  without JavaScript.
- **What's new** shows the `- ` bullet lines from each release's description. Releases
  without bullets use `public/changelog.json` (copied from the app's changelog).
- **Comparison table** is in `public/index.html`. Check it now and then: other apps change.
- **Hero animation** is `public/hero-bg.js`, a small canvas loop that pauses off screen
  and stays still for people who turn off animations.

## Run it on Unraid

### One-time: make the image public

The first build creates the package as private. Open
[the package settings](https://github.com/users/majorhavoc257/packages/container/zipcraft-site/settings),
scroll to **Danger Zone → Change visibility**, and choose **Public**. After that, Unraid can
pull it without a login.

### Add the container (Compose Manager)

1. **Docker** tab → **Compose** section → **Add New Stack**, name it `zipcraft-site`.
2. Click the gear → **Edit Stack** → **Compose File**, paste [`compose.yaml`](compose.yaml), save.
3. Click **Compose Up**.

Or, without Compose Manager: **Docker** tab → **Add Container**, set
**Repository** to `ghcr.io/majorhavoc257/zipcraft-site:latest`, add a **Port** with
container port `80` and host port `8455`, and click **Apply**.

### Point the tunnel at it

In Cloudflare Zero Trust → **Networks → Tunnels** → your ZipCraft tunnel → **Public Hostname**,
add `zipcraft.app` (and `www` if you want it) with service **HTTP** and URL
`<your-unraid-ip>:8455`.

### Updating

After a site change is merged, update the stack (Compose Manager **Update Stack**, or
**Check for Updates** on the Docker tab). App releases need no update.

## Preview locally

```
docker build -f site/Dockerfile -t zipcraft-site .
docker run --rm -p 8455:80 zipcraft-site
```

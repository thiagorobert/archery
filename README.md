# AIrcherlog: browser app source

The readable source of the browser apps at
**https://blog.thiago.pub/archery/** (archery) and
**https://blog.thiago.pub/darts/** (darts). Both are *local mode* builds: no
account and no server; everything you record stays in your browser
(IndexedDB).

This is a snapshot of the browser app's source, not the development
repository. The full app, with its backend (accounts, sync, admin) and its
build and deploy tooling, is private. Snapshots are published automatically
with each release of the sites; please don't open pull requests here.

Built from source commit `74e22983e38e9c0e22155e647883388718a8e4e4`.

## What's here

| Path | Contents |
| --- | --- |
| `archery-app/` | The React + Vite app. Archery and darts are one codebase: darts lives in `src/sport/darts/` and is chosen at build time with `VITE_SPORT=darts`. |
| `archery-app/public/`, `archery-app/public-darts/` | Each app's static files: icons, images and the About page. |
| `shared/` | Types, scoring and metrics, and the in-browser backend (`shared/localBackend/`) that stands in for the server in local mode. |
| `docs/domain/` | The archery rules the app models, and how each metric is computed. |

The app can also be built to talk to a server (remote mode, the default
`npm run build`), so you will find code for sign-in sessions, offline sync
and admin screens. The server isn't part of this snapshot. Notes that mention
`backend/` or backlog items refer to the private repository.

## Run it locally

You need Node 22 (`archery-app/.nvmrc`).

```bash
cd archery-app
npm ci

# Development server at http://localhost:4000/
VITE_DATA_MODE=local npm run dev                    # archery
VITE_SPORT=darts VITE_DATA_MODE=local npm run dev   # darts

# The builds the sites serve, then a local preview of each
npm run build:pages                                 # dist/, for /archery/
VITE_BASE_PATH=/archery/ npm run preview            # http://localhost:4173/archery/
npm run build:pages:darts                           # dist-darts/, for /darts/
VITE_SPORT=darts VITE_DATA_MODE=local VITE_BASE_PATH=/darts/ npm run preview
                                                    # http://localhost:4173/darts/

npm test                                            # unit tests
```

## License

MIT (see `LICENSE`), except the bow icons in
`archery-app/public/images/bow/`: they come from
[MyTargets](https://github.com/DreierF/MyTargets) (Copyright (C) 2018 Florian
Dreier) under the GNU General Public License version 2, as each file's header
says.

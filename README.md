# corner-shop

A small sample shop used to demonstrate [Verbier](https://github.com/pantalldev/verbier). It has products, price quotes and orders, and no dependencies.

```bash
npm start   # http://localhost:3000
npm test
```

Every pull request runs the unit tests, then Verbier builds `main` and the change and compares how they behave. Merged code is published as `ghcr.io/pantalldev/corner-shop/app`, and [verbier-deploy](https://github.com/pantalldev/verbier-deploy) decides which image runs in dev, staging and production.

The open pull requests are examples written by Claude. All of them pass their unit tests, and most hide a planted bug.

`verbier.json` says how to run and compare the app. `verbier/recording.json` holds the simulated requests it replays.

Prices are in cents throughout.

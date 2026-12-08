# Sienna

> **In development.** Components, class names and styles can change without notice.

Sienna provides the shared React components and styles used by
[ordos](https://github.com/Kilantis/ordos) and
[ordos-board](https://github.com/Kilantis/ordos-board).

## Explore

Use Node.js 22 (22.13 or newer) and npm. From this repository's root:

```sh
npm ci
npm run dev       # demonstration screens
npm run ladle     # component catalog (run separately)
```

[GUIDELINES.md](GUIDELINES.md) covers visual and interaction rules;
[API.md](API.md) describes the components and how to use them.

## Contribute

Read [Contributing](CONTRIBUTING.md) for the CLA, checks and browser setup.
Application models, API clients, routing and authentication stay in the products.

Each product keeps a committed copy of Sienna's `src/`, `LICENSE` and `NOTICE`
in `design-system/`. Change shared components here, then run
`./run.sh design-system sync` in each product and commit the updated copies.

## License

[Apache License 2.0](LICENSE). See [NOTICE](NOTICE) for attribution.

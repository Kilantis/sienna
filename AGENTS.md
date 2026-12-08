# Working on Sienna

Sienna holds the presentation components and styles shared by ordos and
ordos-board. Each of them keeps a committed copy of `src/`, `LICENSE` and
`NOTICE` in its `design-system/` directory, updated with
`./run.sh design-system sync`. Application models, API clients, routing and
backend state stay in the products.

`src/` contains the components, styles and demonstration screens.
`GUIDELINES.md` states the visual and interaction rules and `API.md` the
component contracts. Follow `GUIDELINES.md` for interface work.

Follow the user's objective and accepted decisions. Resolve ordinary
implementation choices yourself; ask about missing decisions that materially
change the result. Preserve unrelated work, and make behavior changes explicit
during readability work. Commit, merge or push only when the user asks.
`CLAUDE.md` links to this file.

## Conventions

- A change to a component's props, class names or exports affects every
  product. Check how ordos and ordos-board use it before changing it, and sync
  their copies in the same piece of work.
- Documentation and comments describe current behavior. They do not narrate
  history or justify a former state; the changelog and Git history do that.
- Public content is in English and uses synthetic data.

## Checks

`npm test` runs the component tests and `npm run build` the type check and
build. After a build, `node tools/check.mjs` checks responsive layouts and
interactions in a browser. Choose the checks for the affected behavior; prose
edits alone do not need them.

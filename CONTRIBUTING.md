# Contributing to Sienna

The design system is licensed under the [Apache License 2.0](LICENSE). Submit
only material you are entitled to contribute and retain third-party license and
attribution notices.

Everyone taking part follows the [code of conduct](CODE_OF_CONDUCT.md). Report
security problems privately, as [SECURITY.md](SECURITY.md) explains.

## Sign the Contributor License Agreement

A pull request can be merged only after each of its authors is covered by the
[Contributor License Agreement](CLA.md). Sign it once at
[cla.kilantis.com](https://cla.kilantis.com) with your GitHub account: the
signature covers your present and future contributions. The CLA check on your
pull request says when one is missing. Authors are identified by the GitHub
accounts linked to their commits' e-mail addresses.

If you contribute as part of your job, your employer may own your work. Have
your employer sign the
[Corporate Contributor License Agreement](CLA-corporate.md) listing your GitHub
account, or make sure you have its permission, before contributing.

## Prepare a change

Read [GUIDELINES.md](GUIDELINES.md) and [API.md](API.md).
The package contains presentation components and styles only: application
models, API clients, routing and backend state belong to the products that use
it. A change to a component's props, class names or exports affects every
product; say which products you checked.

Never include credentials, customer material or generated build bundles.
Demonstration data must be synthetic. Write documentation in English and update
it when behavior changes.

## Validate and submit

Run the checks from the repository root:

```sh
npm ci
npm test
npm run build
```

For browser checks, install the matching Chromium, then check the built demos:

```sh
npm exec -- playwright-core install chromium
node tools/check.mjs
```

On Linux, use `install --with-deps chromium` when system libraries are missing.
Set `SIENNA_CHROMIUM=/path/to/chromium` to use another executable. Screenshots
go to `tmp/look/`. These checks cover responsive layouts and interactions;
application tests cover routing and API integration.

Add a regression test that exercises each fixed bug. In the pull request, state
the problem, the resulting behavior, the checks actually run and any remaining
verification limits. Include screenshots when they help review a visible change.

The CLA policy applies to every pull request, including drafts. CI runs on
non-draft pull requests targeting `main` and on pushes to `main`. Products adopt
a change by copying it with `./run.sh design-system sync`.

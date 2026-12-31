# Using the shared components

## Responsibilities

Components own presentation and interaction. Applications own routing, queries,
permissions and business rules. Run diagrams, logs, workflow editors and ordos-board
conversations remain application components. Share React source and CSS, not
API clients or application state. Keep demonstrations outside public exports.

Use native elements where they satisfy the behavior. Prefer a small number of
composable controls over a schema-driven form or table framework. Only introduce
an abstraction when there is a concrete consumer. Reuse existing components when they meet
the required behavior.

Table sorting is controlled by `sort` and `onSortChange`, with sortable columns
identified by server field names. For cursor pagination, pass
`hasPrevious` and `hasNext` and keep the cursors in the application. FilterTags emits constraints
and never exposes an `applyFilters` helper in the production library.

Native links and existing forms may use the shared `ds-button` and `ds-field`
classes. Keep link semantics and router behavior in the application. Prefer React
components for controls that own interaction or accessibility behavior.

The available server filters, sorts and mutations are documented with the
applications: [ordos interface](https://github.com/Kilantis/ordos/blob/main/docs/interface.md) and [ordos API](https://github.com/Kilantis/ordos/blob/main/docs/api.md),
and ordos-board's frontend and API documentation in its own repository.
Check those contracts before exposing a control; this library promises no
application endpoint or query capability.

## Entry points

These paths are relative to a consuming product, which keeps a copy of Sienna in
`design-system/`. In this repository, the same files live directly under `src/`.

| Import | Contents |
| --- | --- |
| `design-system/src/index.ts` | Every component and type listed below. |
| `design-system/src/components/<Name>` | One component, when a narrower import is preferred. |
| `design-system/src/styles/index.css` | Tokens, element defaults, component and shell styles. |
| `design-system/src/styles/tokens.css` | The `--sienna-*` tokens alone. |
| `design-system/src/styles/legacy-tokens.css` | Optional aliases from the applications' former variable names to the new palette. |

Both applications import this source directly. `react` and `react-dom` are peer
dependencies here: add `resolve: { dedupe: ["react", "react-dom"] }` to the
consuming Vite configuration so one React instance is used.

```css
/* ui/styles/ds.css */
@import "../../design-system/src/styles/index.css";
@import "../../design-system/src/styles/legacy-tokens.css"; /* until the app CSS uses --sienna-* */
```

Component classes are prefixed `ds-`; application stylesheets keep their own
names. The library's own styles are never overridden from outside.

## Frame

```tsx
<AppShell
  brand="ordos"
  version={buildVersion}
  breadcrumbs={<Breadcrumbs items={trail} renderLink={(item, props) => <Link to={item.href} {...props} />} />}
  account={<><LanguageMenu /><ThemeToggle /><AccountMenu name={email} items={accountActions} /></>}
  actions={selection.length > 0 ? <SelectionActions … /> : <Button variant="quiet">New run</Button>}
  renderNavigation={(compact) => <AppNavigation compact={compact} />}
>
  {page}
</AppShell>
```

- `navigation` takes a node; `renderNavigation(compact)` is the alternative when
  the collapsed rail needs different markup. Either way the navigation is the
  application's: its routes, its links, its permissions.
- `breadcrumbs` carries the project identity and the path to the open page. A
  preview panel does not change it.
- `actions` is the page action bar. `SelectionActions` replaces its contents
  without changing its height. Omit it on pages without actions.
  There is no page-action registry in the library; an application that renders
  its actions elsewhere can portal into this slot.
- `version` appears below the centre content, aligned to the right, on desktop
  and mobile.
- Below 640px the sidebar becomes an off-canvas menu: focus is trapped inside
  it, Escape, an outside press or following a link closes it, and focus returns
  to the navigation button.

Navigation pieces: `Navigation` (container), `NavSection` (expandable, icon,
aligned chevron, flyout on the collapsed rail) and `NavItem` (indented link,
discreet selected background, optional favourite star). `NavItem.render` takes
the router's link component.

## Languages

Components show their built-in labels in English or French. `startLanguage(key)`
restores the language saved under `key`, or uses French when the browser prefers
it; an application that never calls it stays in English. `LanguageMenu`
shows the current language, offers the others and saves the choice. Labels passed as props replace the
built-in ones in either language.

Applications declare their texts with `defineMessages({ en, fr })`; the compiler
rejects a French catalog with a missing or extra key. Components read their texts
with `useMessages(messages)`, which re-renders them when the language changes.
Other code reads `messages[currentLanguage()]` and formats with `currentLocale()`.

## Collections

`FilterTags` is the shared field/property filter used by both applications.
Pass the supported `fields`, current `tags` and `onChange`; the application
translates the constraints into its own server query. Tags render inside
`SearchField`, the property menu beside it. Enter applies a typed constraint.

`Table` and `RowList` render the page they are given. They never sort, filter or
slice: sort, page, filters and selection are the caller's state.

```tsx
<Table
  rows={page.rows}
  rowKey={(row) => row.id}
  sort={sort}                                  // { field, direction } | null
  onSortChange={setSort}                       // field is the server's field name
  columns={[
    { key: "name", header: "Name", sortable: true, cell: (row) => <Link to={…}>{row.name}</Link> },
    { key: "updated", header: "Updated", secondary: true, cell: (row) => row.updated },
  ]}
  selectable selected={selected} onSelectionChange={setSelected}
  onRowActivate={fits ? openPreview : undefined}
  rowActions={(row) => <Menu items={rowMenu(row)} />}
/>
```

- Only mark a column `sortable` when the endpoint sorts on that field. The
  header is a real button and `aria-sort` follows it.
- `secondary` columns are hidden under 900px; the value stays in the detail view.
- `mobileMetadata(row)` places essential secondary information beneath the
  identity on narrow screens. Use it with hidden secondary columns so role and
  state labels do not squeeze the title into a thin column.
- Row activation ignores clicks that land on a link, button or form control, so
  the title link and the row menu keep working. With `onRowActivate`, each row
  is also a tab stop that activates on Enter or Space.
- Selection is page-scoped. `selectionState`, `toggleRow` and `toggleAll` are
  exported for the same behaviour elsewhere; clear the selection in the
  application whenever the query or the page changes.

```tsx
<Pagination
  pageSize={pageSize} pageSizeOptions={[20, 50]} onPageSizeChange={setPageSize}
  rowCount={page.rows.length}
  hasPrevious={page.hasPrevious} hasNext={page.hasNext}
  onPrevious={previousPage} onNext={nextPage}
  page={pageNumber}   // only for an endpoint with page numbers
  total={page.total}  // only when the server returned one
/>
```

With a cursor endpoint, leave `page` and `total` out: the component then shows
the returned row count and Previous/Next controls.

`FilterBar` holds the search field, the controls that build a query and the
active constraints. `FilterMenu` walks property then value and hands back a
`FilterConstraint`; the application turns it into a query parameter. `FilterChip`
removes one constraint. `DisplayMenu` shows only the sections it is given
(columns, sort, density). `QuickFilters` is optional and shows a count only when
one is passed — pass none unless the server aggregated it.

## Overlays

- `Menu` — row menu: content width, 2px under its trigger, flips up when needed.
  A pointer press opens it without focusing the first action; a keyboard press
  focuses it. Arrow keys, Home and End move; Escape closes and returns focus.
- `Picker` — select-only field. Focus stays on the field and the active option
  is announced through `aria-activedescendant`, so Tab still behaves like a form
  field. Arrows, Home/End, Enter/Space, Escape, Tab and type-ahead all work; the
  current value carries a checkmark. `name` renders a hidden input for forms;
  a disabled picker, or one in a disabled fieldset, neither opens nor submits it.
  Consecutive options with the same `group` are listed under that heading.
- `Dialog` / `ConfirmDialog` — native `<dialog>`; the confirmation names its
  action rather than answering "Yes".
- `FormPanel` — right-hand panel on desktop, full-width page with a Back
  control on mobile; the application bar remains visible. `beforeClose(reason)` guards Escape, the backdrop and the
  close button alike; return `false` to keep it open and ask the question.
  `dirty` shows the unsaved marker, `busy` marks a save in flight, `dialogRef`
  exposes the element. Calling `dialogRef.current.close()` directly bypasses
  the guard. Check for unsaved changes before doing so. Starting a save
  cancels pending close requests. Handle navigation in the application.
- `Preview` — non-modal panel that pushes the list, with a resizable divider
  (pointer drag, arrow keys, Home/End). Pass `fullPage` to render the
  application's own link, or `onOpenFullPage` as a fallback; pass `onPrevious`
  and `onNext` only when the neighbours are already known. Use
  `usePreviewFits()` to decide between a preview and the full page: it reports
  whether the available centre is at least 700px wide. A preview does not
  reduce the width used for this check.

## Controls and feedback

`Button` (`quiet`, `outline`, `primary`, `danger`), `IconButton` (accessible name
required, 44px hit area on touch), `Status` (colour, label and icon together),
`Field` (label, help and error wired by id through a render prop; `width`
`short`, `medium` or `long` stops the control at that width), `Checkbox`
(including the partial state), `NumberWithUnit` (visible unit, no spinner, value
stays a string so the application owns the range), `SearchField` (optional
`tags` inside the field, `trailing` controls; Enter that confirms an input-method
composition does not submit), `Card`,
`PageHeader`, `SectionHeader`, `Tabs`, `Disclosure`, `Properties`, `EmptyState`,
`LoadingState` (`initial` or `refresh`), `ErrorState` and `Notice`.

`Tabs` renders its panel when given `children`. To render the panel elsewhere,
pass a stable `id` and the panel's `panelId`, and label the panel with
`tabId(id, active)`:

```tsx
<Tabs id={tabsId} panelId={`${tabsId}-panel`} tabs={tabs} active={tab} onChange={setTab} label="Run views" />
<div id={`${tabsId}-panel`} role="tabpanel" aria-labelledby={tabId(tabsId, tab)}>…</div>
```

Every user-visible string has an English default and a prop to replace it —
`labels` on the larger components, plain props on the small ones.

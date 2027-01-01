# Using the shared components

## Responsibilities

Sienna provides React components and CSS for shared interactions. Applications
handle routing, queries, permissions and business rules. Keep domain-specific
views such as run diagrams, logs, workflow editors and ordos-board conversations
in the applications.

Start with native elements or existing controls. Introduce a new abstraction
when a concrete use case calls for it. Keep demos out of the public exports.

Native links and existing forms may use the shared `ds-button` and `ds-field`
classes. Keep link semantics and router behavior in the application. Prefer React
components for controls that own interaction or accessibility behavior.

Before adding a filter, sort option or action, check what the server supports.
See the [ordos interface](https://github.com/Kilantis/ordos/blob/main/docs/interface.md)
and [ordos API](https://github.com/Kilantis/ordos/blob/main/docs/api.md), or
the frontend and API documentation in the ordos-board repository.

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

Both applications import the source directly and provide `react` and `react-dom`.
Add `resolve: { dedupe: ["react", "react-dom"] }` to the application's Vite
configuration to use a single React instance.

```css
/* ui/styles/ds.css */
@import "../../design-system/src/styles/index.css";
@import "../../design-system/src/styles/legacy-tokens.css"; /* until the app CSS uses --sienna-* */
```

Reserve the `ds-` prefix for Sienna. Make changes to shared styles here so
both applications receive them.

## Frame

```tsx
<AppShell
  brand="ordos"
  version={buildVersion}
  breadcrumbs={<Breadcrumbs items={trail} renderLink={(item, props) => <Link to={item.href} {...props} />} />}
  account={<><LanguageMenu /><ThemeToggle /><AccountMenu name={email} items={accountActions} /></>}
  actions={selection.length > 0 ? <SelectionActions count={selection.length} onClear={clearSelection} /> : <Button variant="quiet">New run</Button>}
  renderNavigation={(compact) => <AppNavigation compact={compact} />}
>
  {page}
</AppShell>
```

- Pass the application's navigation as `navigation`. Use `renderNavigation(compact)`
  if the collapsed sidebar needs different markup.
- Show the project and current page in `breadcrumbs`. Keep the same path while
  a preview is open.
- Pass page actions as `actions`. When the user selects rows, replace those
  actions with `SelectionActions`. Omit the prop on pages without actions.
- `version` appears at the bottom right of the main area.
- At 640 px or narrower, the sidebar opens as a drawer. Focus stays inside
  until the user presses Escape, clicks outside or follows a `NavItem` link.
  Closing the drawer returns focus to the navigation button.

Wrap expandable `NavSection` groups in `Navigation`. Each section opens as a
flyout when the sidebar is collapsed. Use `NavItem` for links with an optional
favorite star. Pass a render function to `NavItem.render` to use a router link.

## Languages

Built-in labels default to English. Call `startLanguage(key)` to restore the
saved language or use the browser's preference for French. `LanguageMenu`
switches between English and French. The choice persists only if the
application has called `startLanguage` and browser storage is available.

Define application labels with `defineMessages({ en, fr })`. TypeScript checks
the French translations against the English keys and function signatures.
`useMessages(messages)` updates components when the language changes. Outside
React, read `messages[currentLanguage()]` and use `currentLocale()` for formatting.

## Collections

Pass `fields`, `tags` and `onChange` to `FilterTags`. With a single free-text
field it renders a plain search box. Otherwise, Enter applies a `field:value`
filter. A new value replaces the previous tag for that field. Mark a field
`default` to accept text without a prefix. Choosing the **Search** suggestion
uses the entire input as the default field’s value, including any colons.

`Table` and `RowList` display rows in the order supplied. The application
translates filters and sort choices into server queries and manages pagination
and selection.

```tsx
<Table
  rows={page.rows}
  rowKey={(row) => row.id}
  sort={sort}                                  // { field, direction } | null
  onSortChange={setSort}                       // field is the server's field name
  columns={[
    { key: "name", header: "Name", sortable: true, cell: (row) => <Link to={row.href}>{row.name}</Link> },
    { key: "updated", header: "Updated", secondary: true, cell: (row) => row.updated },
  ]}
  selectable selected={selected} onSelectionChange={setSelected}
  onRowActivate={fits ? openPreview : undefined}
  rowActions={(row) => <Menu items={rowMenu(row)} />}
/>
```

- Set `sortable` only for fields the server can sort by. Use the server field
  name as the column key and supply `onSortChange`. Desktop users sort with
  header buttons. At 640 px or narrower, a menu offers both sort directions.
- At 900 px or narrower, the table hides `secondary` columns. Keep their values
  available in the detail view.
- `mobileMetadata(row)` places essential secondary information beneath the
  identity on narrow screens. Use it with hidden secondary columns so role and
  state labels do not squeeze the title into a thin column.
- Row activation ignores clicks that land on a link, button or form control, so
  the title link and the row menu keep working. With `onRowActivate`, each row
  is also a tab stop that activates on Enter or Space.
- Selection is page-scoped. `selectionState`, `toggleRow` and `toggleAll` are
  exported for the same behavior elsewhere; clear the selection in the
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

For cursor pagination, keep the cursors in the application. Omit `page` and
`total` to show the returned row count with Previous and Next buttons.

Use `FilterBar` to group a search field, controls and active filters.
`FilterMenu` lets users choose a property and a value, then calls `onAdd` with
a `FilterConstraint`. Use `FilterChip` to remove a constraint.
`DisplayMenu` supports column visibility, sorting and density. Pass only the
sections and callbacks you need. Supply counts to `QuickFilters` only when
the server returns them.

## Overlays

- `Menu` opens 2 px below its trigger or above it when space is limited.
  Clicking opens the menu without focusing an action. Enter, Space and
  ArrowDown focus the first enabled action. ArrowUp opens on the last one.
  Use the arrow keys, Home and End to move. Escape returns focus to the trigger.
- `Picker` keeps focus on the field and announces the active option through
  `aria-activedescendant`. Navigate with arrow keys, Home, End or type-ahead.
  Enter or Space selects an option. Escape or Tab closes the list without
  changing the selection. A checkmark identifies the current value.
  Pass `name` to submit the value through a hidden input. Disabling the picker
  or its fieldset prevents it from opening or submitting a value.
  Consecutive options with the same `group` are listed under that heading.
- `Dialog` and `ConfirmDialog` use the native `<dialog>` element. Use a specific
  confirmation label such as “Discard changes”.
- `FormPanel` opens on the right on desktop and fills the width below the
  application bar on mobile. `dirty` shows the unsaved changes indicator.
  `beforeClose(reason)` handles Escape, backdrop clicks and the Close or Back
  button. Return `false` or a promise that resolves to `false` to keep the panel
  open. Setting `busy` blocks these actions and cancels pending requests.
  Calling `dialogRef.current.close()` bypasses the guard. Check for unsaved
  changes yourself in custom footer actions and when navigating away.
- `Preview` opens beside the list. Drag its divider or use the arrow keys,
  Home or End to resize it. Pass a link as `fullPage` or handle the built-in
  button with `onOpenFullPage`. Supply `onPrevious` and `onNext` only for known
  neighbors. By default, `usePreviewFits()` reports whether the list and panel
  have a combined width of at least 700 px. Inside `AppShell`, it measures the
  whole content area, including any open preview.

## Controls and feedback

- `Button` supports `quiet`, `outline`, `primary` and `danger`. Supply a label
  for every `IconButton`.
- `Field` passes the control ID and accessibility attributes to its child
  function. Spread them onto the control to connect the label, help and error.
  Set `width` to `short`, `medium` or `long` to limit the control's width.
- `Checkbox` supports partial selection. `NumberWithUnit` displays a unit and
  returns a string so the application can validate the format and range.
- `SearchField` accepts `tags` and `trailing` controls. Enter confirms an input
  method composition without submitting the search.
- `FileDropzone` accepts one file at a time through the file chooser or a drop.
  Pass the selected `file` back to display its name. `RoleSelect` adds and
  removes roles while preserving selections absent from the current options.
- Use `Card`, `PageHeader`, `SectionHeader`, `Disclosure` and `Properties` to
  organize content. `Status` pairs a label with a color and an optional icon.
- `EmptyState`, `ErrorState` and `Notice` explain what happened. Use
  `LoadingState` for an initial load or place its compact `refresh` variant
  alongside existing data.

`Tabs` renders its panel when given `children`. To render the panel elsewhere,
pass a stable `id` and the panel's `panelId`, and label the panel with
`tabId(id, active)`.

```tsx
<Tabs id={tabsId} panelId={`${tabsId}-panel`} tabs={tabs} active={tab} onChange={setTab} label="Run views" />
<div id={`${tabsId}-panel`} role="tabpanel" aria-labelledby={tabId(tabsId, tab)}>…</div>
```

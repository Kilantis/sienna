# Presentation guidelines — ordos and ordos-board

This document collects shared presentation rules and screen-specific adaptations.
React components and styles live in `src/`; see [API.md](API.md) for usage.

These rules describe expected behavior, not a guarantee that every screen already
complies. Demos illustrate components; their data, roles and validation do not
define application behavior. Application contracts remain in the
[ordos documentation](https://github.com/Kilantis/ordos/blob/main/docs/interface.md) and in ordos-board's own repository.

A named screen adaptation refines the general rule for that screen. When a
decision changes, replace the affected rule rather than appending a competing
instruction. Git preserves the history.

## Principles

- Reach content quickly: compact top bar, few heading levels, no unnecessary vertical margins.
- Keep the page continuous: the central area should not look like one giant card. Cards represent domain objects.
- Establish hierarchy: identity and state first, context next, lengthy information in the detail view.
- Pair quiet surfaces with readable text. Secondary information can be subtle, but must remain legible.
- Reserve strong accents for interactions and states. Do not turn saturated palette colors into large surfaces.
- Preserve context: returning or closing restores filters, pagination and selection.
- Adapt to the available space: use a full page when a panel would be too narrow.

### Interface text

Do not add subtitles that paraphrase the title or describe an obvious action.
Keep help that explains a constraint, format, default or consequence. Place it
near the relevant field or action rather than at the top of the page.

## Colors and themes

**Chosen palette: gold in light mode, Yale blue in dark mode.** Both themes use
the same components and color roles.

Light mode uses slightly warm backgrounds. Dark mode uses near-black backgrounds
with a very subtle tint. The sidebar is slightly darker than the center; cards
stand out only slightly. Large midnight-blue or saturated brown backgrounds were
tried and rejected.

### Semantic palette

Values are defined in [tokens.css](src/styles/tokens.css). This table describes
the semantic roles; update the code and this table together when changing the
palette.

| Token | Light · gold | Dark · Yale |
| --- | --- | --- |
| `--sienna-bg` | `#fcfbfa` | `#111214` |
| `--sienna-sidebar` | `#f5f3ef` | `#0e0f11` |
| `--sienna-raised` | `#ffffff` | `#18191c` |
| `--sienna-soft` | `#f5f1ea` | `#202124` |
| `--sienna-text` | `#29251f` | `#e0e6eb` |
| `--sienna-muted` | `#5e564c` | `#a5b3bd` |
| `--sienna-line` | `#eae5dc` | `#2b2c30` |
| `--sienna-control` | `#857766` | `#728593` |
| `--sienna-accent` | `#76531c` | `#36aafc` |
| `--sienna-accent-fill` | `#876124` | `#36aafc` |
| `--sienna-on-accent` | `#ffffff` | `#001524` |
| `--sienna-selected` | `#f8f0e0` | `#253e50` |
| `--sienna-nav-active` | `#624616` | `#b4d9f3` |
| `--sienna-tinted-text` | `#624616` | `#b4d9f3` |
| `--sienna-primary-hover` | `#745825` | `#66bffd` |
| `--sienna-primary-active` | `#4e3b18` | `#99d5fd` |
| `--sienna-blue` | `#075c9e` | `#66b4fd` |
| `--sienna-green` | `#226444` | `#72c89d` |
| `--sienna-waiting` | `#88500c` | `#ddb66c` |
| `--sienna-red` | `#a92f36` | `#eb8b87` |

### Usage and readability

Use `text` for headings and essential data; `muted` for dates, identifiers, help
and inactive subpages. Use `accent` for links and focus, and `accent-fill` with
`on-accent` for filled controls. Use `line` for subtle separators and `control`
for field or control boundaries that must be identifiable.

Keep state semantics consistent across themes: green for success, red for error,
blue for running, amber for waiting or validation, with text and an icon. In
light mode, gold actions and amber warnings must remain distinguishable through
their labels and presentation. This distinction still needs testing on future
validation screens.

Set heading colors explicitly. Check rendered colors in default, hover, focus,
selected and pressed states; contrast calculations between variables are not
sufficient.

Verification targets: 4.5:1 for body text and 3:1 for indicators and boundaries
needed for interaction. Text contrast on the main surfaces has been calculated,
but not all rendered states have been audited in a browser.

## Typography and density

| Element | Reference | Usage |
| --- | --- | --- |
| Body text | 15 px | Main reading content. |
| Labels / subpages | 14 px | Compact reading content. |
| Metadata | 13 px | Secondary information only. |
| Sidebar sections | 15 px, weight 500 | More prominent than subpages. |
| Subpages | 14 px, weight 400 | Indented, with a secondary color. |
| Detail heading | 19 px | Compact, without a large banner. |
| Mobile fields | 16 px | Comfortable input. |
| Standard icons | 16 px | Visual size is separate from the touch target. |
| Top bar | About 44 px desktop / 48 px mobile | Limit space before the content. |
| Desktop sidebar | 208 px / 58 px collapsed | Sidebar widths. |
| Run cards | 7 px radius / 8 px gap | Subtle separation between objects. |

Use 15 / 14 / 13 px for body text, labels and metadata; 16 px for mobile fields.
Do not shrink text to make a page fit.

Current font: Inter with system font fallbacks. Do not shrink all text to fit
more columns. Use the spacing defined in `tokens.css`.

## Application structure

### Top bar and actions

Place the project and its icon in the top breadcrumb, not in the left sidebar.
Keep the account, notifications and theme switch at the top. Include sign-out
in the user menu.

“New run” is a quiet action in a thin bar just below the top bar, with no border
or background at rest and a background on hover. When a selection is active,
bulk actions replace page actions in the same bar: tinted background, close
button on the left, count, then actions. They use the full available center
width without adding height or moving the filters or table. Clearing the
selection restores page actions.

Keep a subtle separator below the top bar, above page actions.

### Sidebar

Use collapsible sections, section-level icons and consistently aligned chevrons.
Indent subpages and reduce their contrast. Indicate selection with a subtle
background, without a notch or colored side stripe. Do not add navigation counts.

Use stars for favorites: unselected stars appear on hover or focus; selected
stars remain visible. Provide touch access. Hide the Favorites section when empty.

In collapsed desktop mode, icons reveal subpages on hover or focus. On mobile,
hide the sidebar until the navigation button opens it; do not keep an icon rail.

### Footer

Keep build information subtle below the center on desktop and mobile, without
extending under the sidebar. Navigation continues to the bottom.

## Information presentation

### Collections

1. Identify: make the run/workflow name prominent and clickable.
2. Understand: show an explicit, easy-to-find state.
3. Locate: show identifier and environment, then source, date and duration as space allows.
4. Act: use a context menu and bulk selection, without a permanent button for every action.

Align the same information across cards. Allow long names to wrap. Reduce
secondary columns before reducing font size. Avoid lengthy descriptions,
repeated information and decorative metrics.

Cards suit runs with state and context. Do not generalize this choice: permissions
or comparable values may be better served by a plain table.

The shared `Table` component supports `appearance="rows"` for plain rows and
`appearance="cards"` for card rows, including runs. Both preserve column alignment,
sorting, selection, actions and detail navigation. Sorting, filtering and
pagination remain server-side.

Resize columns at their edges or with the left/right arrow keys. Double-click
or press Home to restore automatic widths. Widths are local to the view and
adapt when available width or visible columns change. A view can disable
resizing with `resizable={false}`.

### Details

Place back navigation and navigation between objects on the same level, with
identity and title below. Start the content promptly. Steps are primary;
properties are supplementary and move below the content on mobile. Logs and
the note have their own views.

Distinguish empty data, loading, errors and insufficient permissions. Use the
same state names in filters, cards and details; each application defines its
domain states.

Do not treat the color of a workflow name as a status. Domain colors and
interaction accents have different roles.

## Opening, closing and returning

The behaviors and icons below are validated. Margins and mobile variants marked
as proposals are not.

| Action / context | Result |
| --- | --- |
| Linked title or View icon, when a detail page exists | Full detail page with its own URL, which can be opened directly and reloaded. |
| Row or card background on a sufficiently wide desktop | Side preview; a second click may close it. Provide a keyboard equivalent without intercepting the row's links and actions. |
| Short detail fully viewable in the preview | The detail page may not exist. Do not show View or a title linked to a page that does not exist. |
| Close the preview | Preserve the list, filters and selection; return focus to the row, or to the trigger if it is still visible. |
| Return from a detail page | Restore the source collection and its context. In the revalidated detail, back navigation sits next to the title. |
| Create / edit a simple object | Wider contextual panel when space allows; adapt the mobile version without losing the draft. |
| Create / edit a complex object | Dedicated page. |

The preview and its vertical divider fill the full available height of the
center, even when their content is short. The divider adjusts the width with the
pointer and the keyboard; its bounds keep the list usable. The width adapts again
to the available space. This rule does not promote the prototypes' numeric values
to tokens.

**Revalidated icons:** a crisp SVG cross, without frame or background, to close;
an arrow pointing up and to the right for View. The title is also linked when a
detail page exists. View navigates: it does not resize the panel or merely open
the preview. Give each icon command an accessible name and a focus/hover hint.
A page has back navigation; a panel closes. Protect unsaved input whichever way
the panel is closed.

On the detail page, the candidate layout puts back navigation and title on the
left, and the object's own actions on the right at the same level. Do not confuse
these actions with demo or account tools. Margins of 32 px on desktop and 20 px on
mobile, and the exact layout of this bar, remain proposals.

## Mobile

Current shared-code baseline: mobile navigation below 640 px; secondary columns
below 900 px; preview considered possible once the center reaches 700 px. These
thresholds remain to be tested; they are not a global agreement.

When a detail page exists, insufficient width leads to that page. When a preview
without a dedicated page is enough, do not invent a page for mobile: the proposal
is a full-screen panel that can be closed and keeps the list and its filters
behind it. This adaptation remains to be judged; never squeeze a thin right panel onto a phone. An open
edit keeps its draft when the width changes. Details hidden in a list remain
available.

Test the keyboard, long names, many tags, the on-screen keyboard and touch
targets. Mobile viewport captures do not prove a test on a touch device.

## Verification before reuse

- Light and dark themes on headings, help, fields, menus, dialogs and colored states.
- Default, hover, focus, selected, pressed, disabled and error states.
- Rendered colors after CSS inheritance, not just variables.
- Keyboard access, accessible names for icon buttons, closing and focus restoration.
- Small, intermediate and desktop widths; no clipped content or borders.
- Empty data, no results, loading, errors, insufficient permissions and large volumes.
- Return without losing context; leave without silently losing input.

Current limits: code checks, contrast calculations for some combinations and
local checks of some interactions. No comprehensive browser, touch or screen
reader audit has been completed.

## Tables and user management

### Tables and filters

**Chosen presentation:** show users in plain rows to compare roles and access.
Cards remain suitable for runs; both presentations belong to the system.

Rows and separators reach the edges of the center, up to the sidebar boundary.
Do not inset outer table or list containers. Reading margins belong inside cells
and controls, not around separators.

| Element | Current reference | Intent |
| --- | --- | --- |
| Filter bar | 14 px above and below | Give the field breathing room. |
| Horizontal filter margins | 16 px desktop / 12 px mobile | Align controls with table content. |
| Table header | `soft` background, `muted` text | Identify the header with a continuous tinted band. |
| Header cells | 9 px top / 5 px bottom | Leave space above while staying close to the data below. |
| Edge cells | 16 px desktop / 12 px mobile on the outer side | Keep reading margins without interrupting lines. |
| Action bar | Same position and height during selection | Avoid vertical content movement. |

These dimensions are the validated reference for this page; adapt them to other
content while preserving their intent. Selected rows use a subtle background,
and the bar shows the total selection count.

### Context menus and focus

Place the “…” menu just below its button, close to it (current gap: 2 px), aligned
right when space allows. It can open above if necessary. Its width follows the
longest label with suitable padding; avoid excessive fixed widths.

Do not add a close button to this small menu. The trigger toggles it; clicking
outside or pressing Escape also closes it. Do not frame the trigger like a picker.

Opening with the mouse does not automatically focus “View”. Opening with the
keyboard may focus the first action. Keep keyboard focus visible and restore
focus to the trigger when closing with the keyboard.

### Preview, detail page and shared actions

The row background opens the preview when space allows. If a full detail page
exists, the linked title and View open it directly; otherwise the title may open
the preview without presenting itself as a page link. Row actions do not pass
their click on to the preview.

The most frequent or important commands may be exposed as icons on the right of
the row, next to the “…” menu, which remains for secondary actions. The choice
depends on the task and the actual permissions: do not impose Edit, or a business
action missing from the API, on every collection. Reuse the same action group on
presentations with the same scope. Ambiguous or sensitive actions keep an explicit
label in the menu; preferring icons does not allow removing field labels or error
messages.

The breadcrumb reflects the destination actually open. A preview does not turn
the list breadcrumb into a detail breadcrumb. If the detail page exists, its URL
identifies the object; its back navigation and breadcrumb restore the collection
context. A sensitive technical or business context stays specific to the
application and is never inferred from the prototype.

### Fields and pickers

Entered values, including prefilled email addresses, must have an explicit
theme-aware color and remain readable on the field background. Check inherited
control appearance and the effective text fill color, not only the general color
property. Keep secondary placeholders distinct from entered values.

Use `Picker` for option lists. Do not add search for only a few options.

### Domain scope

Show the roles and permissions actually provided by the application. Demo names
and operations do not constitute an IAM specification.

## Forms

### Page organization

Long forms occupy a full page. Preserve the current breadcrumb, with back
navigation on the left and save actions on the right. Simple forms may use a
drawer on large screens; use a page with back navigation on mobile.

Group fields by function and show conditional fields according to the selected
type. Size a field for its content, not the whole page: `width="short"` for a
number or duration, `medium` for a name or choice, `long` for a path or expression.
Only code and long text use the full width. Buttons fit their labels.

Keep help to one or two plain sentences, with an example when the format is not
obvious. Collapse rarely used settings under “Advanced options”, expanded when
filled. The ordos editor structure is defined in the screen adaptations below;
it does not apply to the ordos-board process editor.

### Picker behavior

- A closed field shows its value and a subtle arrow, using the same surfaces, borders and radii as other fields.
- The opaque menu follows the field width, sits 4 px below it and opens above when necessary.
- Mark the current choice with a checkmark and selection tint. Color alone is insufficient.
- Clicking an option selects it and closes the menu. Clicking outside or pressing Escape closes it without changing the value.
- Support arrow keys, Home/End, Enter/Space and Tab, with an accessible name and expanded/selected states.
- Distinguish keyboard focus from a persistent border after a mouse click. Do not add search for only a few options.

The shared component handles keyboard input and announcements; also verify its
integration into the form.

### Numbers with units

Use `NumberWithUnit` for numeric values with units, without native spin buttons.
Keep the unit visible; it does not replace the label. Request a numeric keyboard
on mobile. Bounds and formats come from the API. ordos workflow durations retain
their full syntax (`2h`, `1h30m`); do not restrict them to integer minutes.

### Validation and changes

Values, help, errors and prefilled fields must remain readable in both themes.
Label fields, associate help with controls and explain errors near the input.
An icon alone does not replace an error message.

Saving validates the configuration; fields specific to a step type are required
only for that type. Indicate unsaved changes. Cancel restores the last saved
state; leaving with changes requires an explicit choice. Preserve input after
an error.

## Screen adaptations

These rules supplement shared components; domain models and API calls remain
in each application.

### Browsing and editing collections

- Use one search and filter bar per collection. Input without a prefix uses the default filter; other criteria remain available in the same bar. Documents use hybrid search by default, with `hyb:`, `text:` and `vector:` prefixes.
- A row opens details; its explicit actions remain available without opening the editor. View first, then edit. A panel can expand on desktop and occupies the page on mobile.
- Keep identity, owner and preview visible when scope or search mode changes. Put secondary technical metadata in details. An embedding model does not produce summaries: show an excerpt or a summary supplied by the source.
- Show properties as label/value rows. For access, show the principal followed by its roles; add a role with a picker and remove it on its row, without presenting all roles as checkboxes.
- A drop zone and upload button use the same file picker component. Choosing a file does not bypass permission checks or protection against concurrent overwrites.
- Empty collections retain inner spacing. Add buttons have a plus sign and a label. Sort and filter on the server before pagination; do not sort only the current page.
- Group settings by function, with short headings. Keep useful units, defaults and consequences near the relevant field.
- The workflow editor uses the full center width below the definitions tabs, with three views without counts: Diagram, Jobs and Triggers. The diagram shows steps in order, one card per step, with jobs before, in parallel and after. **Display** shows or hides the triggers that start a run at each step and what follows it (transitions, then “otherwise → next step”). Cards have no add buttons. A step opens in a side panel, or a page on narrow screens, to edit its name, position, jobs and transitions. A job opens its detail page in the Jobs view. **Add step** sits in the diagram header. YAML replaces the views and shows the entire workflow; invalid YAML remains available for correction and prevents saving.

### Collection navigation, search and preview

- Opening details preserves the source page, filters and sort order. Back navigation and breadcrumbs use that same destination. From Overview: Overview → run → job. From Runs: Runs → run → job. A direct visit without context returns to the canonical collection. Reloading preserves this context.
- The search field and filter button expose the same properties and values. Include free-text properties, not only option lists. Do not use a native suggestion-list arrow for a search field.
- Place search, filters and display options in the same strip, vertically centered with equal top/bottom margins. Applied filters remain visible as tags in the field; the two trailing buttons give access to properties and values, and to presentation options. Reuse `FilterTags` / `SearchField` and `DisplayMenu` when their contracts cover the need. User feedback welcomes this principle; the details of the new set are not implicitly approved.
- Display options offer column toggles and segmented density choices. Identity stays visible. Hidden columns remain available in details; do not hide functionality behind an undisplayed field.
- Headers show only sorting supported by the server. The display menu also exposes sort direction. Search, filtering and sorting precede server-side pagination. For Runs, text searches the run identifier, workflow and item, not logs.
- By default, a viewing preview shares the list scroll. Conversation views may scroll their thread separately, according to the screen layout. The vertical divider supports pointer and keyboard resizing. Previous/next controls use up/down arrows in the displayed collection order. On narrow screens, open the detail page if it exists; otherwise use the suitable contextual viewing mode, without inventing a destination.
- In a tagged field, Backspace removes the last tag when input is empty; while text remains, it deletes only text. Keep focus in the field.
- A search with a single text criterion remains a plain search field: no tag, property menu or filter icon. Enter applies the search; clearing the field removes the criterion. Multiple criteria retain the tagged field.

### Inspecting a run

Run details use the chronological diagram to navigate steps and their jobs.
The selected detail and input events follow that diagram; do not add a second
complete list or a generic technical journal.

A job presents Logs, Resources, Details and Usage with Tabs. Usage appears only
when data has been reported. Logs use the available width and follow the page's
vertical scroll. Each command is expanded by default and can collapse; keep a
continuous background without separate cards. Use attempt tabs only when there
are multiple attempts.

Show effective access as compact read/write lists, without reusing the edit form.
Show secret references, never their values. Use Disclosure for supplementary
collapsible content.

For table sorting, keep an SVG chevron visible on the sorted column; show the
indicator on other sortable columns on hover or focus. Do not use a typographic
character as a sort icon. Reserve width and right-edge spacing for icon row
actions, including when the preview is open.

Logs use a continuous, contrasting terminal background, recognizable commands,
subtle line numbers, and duration and result on the right. Collapsing hides only
the command output; it does not renumber subsequent lines. Content remains
copyable without line numbers.

Logs wrap automatically to the available width, without a toggle. Preserve
line breaks in the content.

### Configuration and execution views

- Compare pricing in columns (model, currency, token categories). On mobile, keep labels next to each amount.
- Statistics: use full-width detailed tables; two short summaries may share a row.
- Trigger calls: use a right-side preview and full details on narrow screens. Show matching workflows and errors; keep the request body directly below these results, with collapsible headers.
- In read-only views, present values rather than disabled forms, except for definitions (see below). Tabs, links and disclosures remain usable.
- In logs, show a command when it starts or at its first recorded event, not future commands.
- Present a workflow or trigger by name, with its identifier alongside in subtle monospace text; without a name, show only the identifier. A published identifier is a fixed value, not a disabled field. Option lists append the identifier in parentheses.
- Show the draft version. Automatically merge concurrent edits to different fields. Different edits to the same field produce a conflict the user resolves field by field, never a silent overwrite. Always preserve input.

### Brainstorming, triggers and statistics

- Brainstorming starts with a full-width list and a `FilterTags` bar above it. Free text searches conversations; state is a filter in the same bar. The API handles search and pagination.
- Opening a conversation shows `Preview` on the right, taking about half the center width. It can resize, close or expand to a full page. On mobile, open the conversation as a full page directly. Creation is a dedicated action, not a permanent form beside the list.
- Triggers use full-width `FilterBar`, `SearchField` and `Table`. Preserve the bar's vertical spacing and separators extending to the center edges.
- Published definitions open read-only; drafts open for editing. Read-only views reuse draft forms with disabled fields and no add, remove or move buttons. Form navigation (tabs, job commands, prompt sections) remains usable.
- In definitions, **Back** sits left of **New** and moves up one breadcrumb level from a full page. It does not appear on lists. A side panel closes with its close button without changing the breadcrumb or **Back**. Section tabs appear only on lists, not on workflow, endpoint, comparison or **All YAML** pages. Nothing saves automatically: the section bar shows status, **Cancel** and **Save**; **Publish** remains visible but unavailable while changes are unsaved. Leaving with changes offers save, discard or stay.
- Statistics show costs by model first, then costs by workflow and their average per run that reported usage during the period. Do not treat unpriced usage as zero cost; indicate incomplete totals.

### Collections, editing and edge cases

- Quick filters (`QuickFilters`) are optional. Saved views are not a design-system requirement.
- A mobile table puts identity on a full-width row and useful metadata below (`Table.mobileMetadata`). Keep the menu at the edge of that row; secondary columns may be hidden.
- Use `Checkbox` for checkboxes, including permissions and fields with help. The visible 16 px control is separate from its 40 px target, increased to 44 px on small screens and touch devices.
- A Kanban board stays horizontal on mobile, with viewport-sized columns and per-column scrolling. Roadmap provides the vertical list.
- On mobile, breadcrumbs retain the immediate parent and current page. A breadcrumb control, such as the definitions draft or version picker, stays visible and serves as the parent. Place long intent identifiers above the title.
- Empty collections retain search, page size and a way back to the previous scope or filter. Unnecessary headers may disappear. Show a total only if the server provides one. Do not store results or credentials to preserve list position.
- Filter, sort and paginate remote collections on the server. A definition loaded as a complete document may use local navigation. Small form option catalogs are not remote lists requiring artificial pagination. A bounded activity preview is not a global search; link to the corresponding collection for that.
- Display properties in adjacent label/value columns. Align numbers within the value column, not at the opposite edge of the page. Prices may hide trailing zeros for display; editing preserves the exact value.
- Objects expose scope and owner before the list. Owner suggestions come from paginated APIs; allow manual identifier entry. Documents remain managed by their source; memories are editable. Do not invent a synchronization command.
- On phones, the add action opens the upload form; a permanent drop zone must not push the collection down.
- Invalid YAML stays visible and blocks saving and structural changes. Preserve access to existing selections and do not navigate to a node whose creation was rejected. Returning to the parent preserves the child draft. On phones, separate save status from actions when they compete for width.
- Prices are decimal strings per million tokens; changes apply to future usage without recalculating recorded costs.
- Intent forms use API sections and facts. Published evidence remains immutable; no Edit button should suggest otherwise.

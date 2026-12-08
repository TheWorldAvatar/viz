# TWA-VF Change Log

[//]: # 'Note that version headers need to start with "## " characters to be picked up by some automated scripts'

## 5.94.1

### Changes

- Bump dependencies

## 5.94.0

### Changes

- Allow users to create their own cell condition rules
- Added color input fields
- Abstracted the text input field into its own component
- Fixed existing rule logic
- Bump min version of `VisBackend Agent` from `v1.73.0` to `v1.73.3`

## 5.93.6

### Bug fixes

- Fixed service worker registration by separating a dependent method into its own file to prevent importing the wrong bits

## 5.93.5

### Changes

- Added an `InfoHint` component so informational icons can be tapped on mobile and tablet to open a popover, while desktop keeps the hover tooltip

## 5.93.4

### Changes

- Enabled tablet support for registry grid

## 5.93.3

### Changes

- Added table density support to registry tables via the `useTableDensity` hook
- Added a compact row density to the Planner mode table so more rows fit on screen

## 5.93.2

### Changes

- Allowed reschedule in Planner mode

## 5.93.1

### Changes

- Allowed conditional formatting in Planner mode - it uses the same conditional formating presets as the outstanding tasks
- Allowed users to cancel an ongoing cut-and-paste operation by pressing the Escape key, resetting the operation without making changes

## 5.93.0

### Changes

- Added conditional formatting capabilities integrated with backend agent
- Bump min version of `VisBackend Agent` from `v1.72.1` to `v1.73.0`

## 5.92.0

### Changes

- Added long range reorder via cut and paste in registry planner

## 5.91.1

### Changes

- Added bulk task dispatch to the registry planner, automatically saving pending task order changes before opening the dispatch form
- Kept standard planner order saves separate from inline bulk assignment

## 5.91.0

### Changes

- Added a new `page` link type in `ui-settings.json` to display external web applications as an IFrame within the content pane, available at `/{lang}/page/{id}`
- Added an optional `id` field to `links` in `ui-settings.json`, which is required for `page` links

## 5.90.5

### Bug fixes

- Fixed drawer navigation checks for task action redirects due to presence of query parameters
- Fixed navigation redirects in task view form to other task actions

## 5.90.4

### Changes

- Replaced the old `Button` component with Base UI Button primitives
- Installed `class-variance-authority` library
- Button styles are now composed with `class-variance-authority` to allow for more flexible and consistent styling across the application

## 5.90.3

### Changes

- Bump min version of `VisBackend Agent` from `v1.72.0` to `v1.72.1`

### Bug fix

- Display of concepts on form quick view body

## 5.90.2

### Bug fix

- Suppress hydration for aria-label of locale dates

## 5.90.1

### Bug fix

- Fix to prevent route replacement if its the same url to prevent unexpected behavior

## 5.90.0

### Changes

- Added new registry planner page with lexorank functionalities to save and reorder positions when assigning tasks
- Bump min version of `VisBackend Agent` from `v1.71.0` to `v1.72.0`

## 5.89.4

### Changes

- Added a loading indicator to dependent form dropdowns while their options are being synced. Options are shown once their first batch is stored, instead of waiting for the full sync to complete

## 5.89.3

### Bug fixes

- Updated navigation urls to include locales for redirects as intercept routes do not work well with the latest nextjs changes

## 5.89.2

### Changes

- Added an optional `disableHoverablePopup` prop to the `Tooltip` component, so tooltips close when the pointer leaves the trigger instead of staying open over the popup

## 5.89.1

### Chores

- Dependabot updates #898

## 5.89.0

### Changes

- Added task prioritisation for the outstanding and scheduled task tables from the row actions menu. High-priority rows are highlighted in the task tables.
- Added an optional `priority` setting under `resources.registry` in `ui-settings.json` to enable the prioritisation row action. Defaults to `false`.
- Updated min version of `VisBackend Agent` from `v1.69.2` to `v1.71.0`

## 5.88.5

### Changes

- Installed Base UI component library
- Replaced the old Tooltip component using Floating UI with Base UI primitives

## 5.88.4

### Changes

- Disable virtual fields based on inputs from backend
- Updated min version of `VisBackend Agent` from `v1.69.0` to `v1.69.2`

## 5.88.3

### Bug fixes

- Fixed stale values from an unselected branch persisting in the form state when a form is restored from a previous session.

## 5.88.2

### Changes

- Made time inputs in the forms optional

## 5.88.1

### Changes

- Extend table column setting to allow control over filtering and sorting.

## 5.88.0

### Changes

- Extended filters to support exclusionary capabilities
- Updated min version of `VisBackend Agent` from `v1.66.0` to `v1.69.0`

## 5.87.4

### Bug fixes

- Fix to allow negative number inputs

## 5.87.3

### Changes

- Enable conflict checks only for mobile registry of task completion
- Updated min version of `VisBackend Agent` from `v1.64.0` to `v1.66.0`

## 5.87.2

### Changes

- Added a standardised z-index scale to global.css using Tailwind CSS theme variables.
- Fixed styling issue with the `local-search-modal.tsx`

## 5.87.1

### Changes

- Replaced all remaining MUI components with our custom components or native HTML elements
- Removed `@mui/material`, `@emotion/react` and `@emotion/styled` as dependencies.

## 5.87.0

### Changes

- Added support for configuring local map searches with dropdown filters directly in `data.json`.
- Local search filters are combined with each layer's configured default filter.
- Split `search-modal.tsx` into `api-search-modal.tsx` and the new `local-search-modal.tsx`.

## 5.86.0

### Changes

- Replaced the `material-symbols` icon font with `lucide-react` SVG components.
- Added `generate-icon-registry.mjs` script, which resolves the icon names in a deployment's `public/config` into `ui/graphic/icon/icon-registry.generated.ts`. It runs at dev server start and at container launch, so it sees the mounted configuration.
- An unknown icon name now fails the build and names the file it came from, rather than rendering nothing.

## 5.85.3

### Changes

- Removed `framer-motion` , `react-confetti` and `react-konami-code` libraries
- Removed `trex.wav` and `trex.png`

## 5.85.2

### Changes

- Updated task data hook to work with bulk assign mode

## 5.85.1

### Changes

- Removed mui/icons-material library as a dependency
- Imported only `material-symbols/outlined.css` in `global.css`, reducing the application bundle size.

## 5.85.0

### Changes

- Added ability to highlight a selected feature.

## 5.84.4

### Changes

- Added Keycloak authentication to file uploads by refreshing and forwarding the user's bearer token to the configured Upload Agent.
- Improved long toast messages by keeping them visible, displaying a concise preview and allowing users to download the full message as a log file.

## 5.84.3

### Changes

- Updated ui-settings.json to extend the existing resources configuration so that export actions can be defined and consumed by the Export Agent.
- Added a download button in the row and bulk action menus for every configured export option
- Export options are filtered by user permissions, lifecycle stage and record type
- Updated documentation `config.md`

## 5.84.2

### Changes

- UI/UX Improvements
- Updated colours on active and selected row states so they dont clash with some status colours
- Updated all spacing between the inputs in the forms
- Aadded missing tooltips - Refresh table icon , Close button icons
- Fixed issues with row actions menu not closing after some actions

## 5.84.1

### Changes

- Removed tasks on completion
- Memoised useDictionary to reduce rerender
- Hide fail to fetch messages when offline
- Disable view attachment features in offline mode
- Refactor to formalise the task id instead of iri as index to prevent consolidation bugs

## 5.84.0

### Changes

- Fixed bulk assign error.

## 5.83.9

### Changes

- Updated the registry table rows to have a consistent height. Cell text is clamped to a single line.
- Text truncation is now measured against the width a column actually renders at, instead of being estimated from a character count. The widths configured in `table-column-settings.json` are therefore always respected.
- Array cells now show only the first nested field when collapsed, and stack every nested field on its own line when expanded.

## 5.83.8

### Bug fixes

- Updated the bulk edit dropdown styling so that each dropdown has enough width to display its content clearly without squeezing or unnecessarily truncating the items.

## 5.83.7

### Bug fixes

- Fixed an issue where invoices could include tasks from multiple clients if the selected client was changed after tasks had already been selected. Selected tasks are now cleared whenever the client, filters, sorting, or table pagination changes.

### Hot fix

- Fixed a layout issue in the nav menu on mobile where the menu items were not displayed correctly. This bug was introduced in PR #710

## 5.83.6

### Changes

- Simplify serwist config for query parameters

### Bug fixes

- Fixed broken task completion targeting the wrong tasks
- Fixed isConnected functionality for offline mode

## 5.83.5

### Changes

- Introduced a persistent side navigation state using cookies
- Introduced a new hook `useSession` which replaces the individual hooks `useUserDisplayName` and `usePermissionScheme`

## 5.83.4

### Changes

- Introduced a persistent Drag and drop state which keeps the row position after manual refreshes, row actions, and table data updates. This allows users to maintain their preferred row order even after performing actions that would normally reset the table state.
- New rows added to the table will be appended to the end of the current order, preserving the existing order of rows.
- The custom row is reset when the user refreshes the page, changes the table filters, sort columns, changes date range, table page size, and moves between table pagination
- Added new btton in the table ribbon whcih indicates when a custom order is applied, which also resets to the default order when pressed.
- Added scrollToTop fucntion to the page size change event and clear all filters button.

## 5.83.3

### Changes

- Improved overall mobile offline completion
- Added form return(close) button
- removed loading toasts when offline
- Improved the toast design for better mobile responsivness

## 5.83.2

### Bug fixes

- Fixed infinite loading for mass edit
- Fixed dropdown selectors for ontology concepts in mass edit mode
- Fixed field matching not working for three and more disjointed field names

## 5.83.1

### Chores

- Dependabot updates #843

## 5.83.0

### Changes

- Sync form field dropdown options for sh:class into the cache for offline reads
- Refactor previous workflow for these options to use the cache directly instead of calling the endpoint on each refresh
- Refactor search dropdown option functionalities to utilise the cache
- Removed row click for review billables action
- Bump min version of `VisBackend Agent` from `v1.63.0` to `v1.64.0`

### Bug fixes

- Undefined browser storage manager when interacting with add linked form functionality

## 5.82.2

### Changes

- Improved the table experience by preserving the user's table scroll position when the underlying data is refreshed due to row-level actions, while resetting it to the top when sorting, filtering, changing the date range, or navigating table between pages.
- Added a "Back to top" button for quickly returning to the start of the table

## 5.82.1

### Changes

- Added row action to revert cancelled or reported task. Re-factored to include unvoid task.
- Bump min version of `VisBackend Agent` from `v1.61.0` to `v1.63.0`

## 5.82.0

### Changes

- Added configurable row actions. Registry paths can now define an add entity type in their UI settings. This displays an Add {entity} action on each row, which opens the corresponding add form and automatically pre-fills the account and record fields when available from the selected row.
- Added account flagging support to the add row action. Flagged accounts display a flag indicator and disable the add action.

### Bug fixes

- Fixed dependent field options being incorrectly marked as disabled when a single matching result is returned.

## 5.81.9

### Changes

- Re-completing a task now skips the additional cost form and automatically recalculates any additional costs in the background.

## 5.81.8

### Changes

- Improved searchable table filters so draft selections remain visible without options moving when users select or deselect values.
- Stopped forcing deselected applied values into searchable filter results. They now remain visible only when they match the current search.

## 5.81.7

### Changes

- Changed the table rendering logic so that the header row should now always remain visible, even when there are no data rows.
- Added a new className prop to the RegistryFilter and the SearchSelector, which fixes an issue with the filter width on mobile and desktop

## 5.81.6

### Changes

- Fixed an issue where the users couldn't type into the searchable filter while the dropdown is in its loading state.
- Moved the loading indicator inside the dropdown content, where a loading spinner is shown while the data is being fetched, and the user can still type into the input field to search for options. This improves the user experience by allowing users to continue searching for options even when the dropdown is loading, instead of being blocked from typing until the loading is complete.

## 5.81.5

### Bug fix

- Fixed an issue where when multiple column filters were applied, users were unable to remove or clear a single column filter independently due to the filter button being disabled, so they couldn't submit an empty filter.

## 5.81.4

### Changes

- Updated the selector component to allow text wrapping in the dropdown options, ensuring that long option texts are fully visible without being cut off. This improves the user experience by making it easier to read and select options with lengthy descriptions. This also fixes the overflow issues that was causing the dropdown to go beyond the viewport and not being fully visible to the user.

## 5.81.3

### Changes

- Allow view of complete form in offline mode
- Users can complete one task on form submission in offline mode
- General code improvements to support these offline features

## 5.81.2

### Changes

- Overall mobile UI improvements (interactions and design)
- Improved the custom pull to Refresh functionality for mobile
- Made the popover component draggable so the user can resize the component by dragging its border at the top
- Improved the filter design on mobile
- Improved global styling for mobile for Safari and Chrome browsers

## 5.81.1

### Changes

- Corrected width of searchable filter dropdown

## 5.81.0

### Changes

- Added void status, user may void and unvoid a task
- Bump min version of `VisBackend Agent` from `v1.59.0` to `v1.61.0`

## 5.80.5

### Changes

- Changed accural behaviour to silently accrues completed, cancelled, and reported tasks on their first billable review.
- Preserves the editable accrual form for later revisions and excludes already billable tasks.
- It still keeps pricing assignment as a prerequisite when no pricing model exists.

## 5.80.4

### Bug fixes

- Fixed auto refresh in mobile registry view after completion
- Fixed cached copy of completed task after completion in mobile registry
- Disabled string and date filters unless users have selected options

## 5.80.3

### Changes

- Changed default sorting behaviour

## 5.80.2

### Changes

- Allow reschedule of completed task up to accrual

## 5.80.1

### Bug fixes

- Fix clear filters being enabled with no active filters while online

## 5.80.0

### Changes

- Removed unused loading.gif
- Added offline support for registry task mobile view with service workers
- Enforce users to set filters first before viewing tasks
- Caching of mobile task view filters and data into browser storage
- Offline warnings
- Added a view fields display to replace the view form in registry task mobile view
- Pull gesture to refresh for mobile

### Bug fixes

- Empty default value for dependent form section

## 5.79.5

### Bug fixes

- Missing favicon display in production builds

## 5.79.4

### Bug fixes

- Fixed date column filter reset

## 5.79.3

### Bug fixes

- Fixed missing mobile attachment viewer

## 5.79.2

### Bug fixes

- Fixed date selection for date inputs
- Updated designs of date inputs

## 5.79.1

### Changes

- Renamed and updated design of the reset button for text filters
- Updated the design for non-text filters

### Bug fixes

- Fixed reset for search input in the text filter

## 5.79.0

### Changes

- Send local timestamp as parameter to backend API for outstanding tasks
- Bump min version of `VisBackend Agent` from `v1.57.0` to `v1.59.0`

## 5.78.0

### Changes

- Enabled progressive web app functionality

## 5.77.0

### Changes

- Added a new UI for viewing outstanding assigned tasks on mobile interfaces
- Updated design of popover elements for mobile

## 5.76.5

### Changes

- Remove row selection on click in mass assignment mode
- Disable mass assignment functionality for non operation users

## 5.76.4

### Changes

- Added a new role to view attachments separately

## 5.76.3

### Changes

- Corrected German translations for time filtering options

## 5.76.2

### Changes

- Added time filters for time columns
- Bump min version of `VisBackend Agent` from `v1.53.0` to `v1.57.0`

## 5.76.1

### Bug Fixes

- Fixed an issue with the form branching where in edit forms where chaning a branch was not resetting the value. This allowed to submit incorrect values.

## 5.76.0

### Changes

- Dependabot updates #739
- Removed src folder and moved everything inside the code folder
- Removed baseUrl from `code/tsconfig.json`
- Changed moduleResoloution to "bundle" in `code/tsconfig.json`
- Added TypeScript path alias `@/*` in `code/tsconfig.json` to resolve imports from the project root

## 5.75.6

### Changes

- Introduced captions for general registry pages

## 5.75.5

### Bug Fixes

- Fixed the bug where the Add Invoice table is not preserving the pre-existing client filter when filters are cleared.

## 5.75.4

### Changes

- Changed table pagination API requests to improve performance
- For page sizes equal and above 50, a full batch call is executed
- For page sizes below 50, calls are executed in two requests to improve first visible page's performance

## 5.75.3

### Changes

- Combined 3 separate API calls for primary entity (instance creation, draft contract, assigning pricing model) into one API call. This optimizes the process of creating a new job request by reducing the number of API calls, thus improving performance and speed.
- Bump min version of `VisBackend Agent` from `v1.52.2` to `v1.53.0`

## 5.75.2

### Bug Fixes

- Disable duplication of closed completed tasks when recompleting

## 5.75.1

### Changes

- Prevented submission of whitespace-only post code input in the geocoder form section
- Trimmed leading and trailing whitespace from post code input in the geocoder form section before validation and submission. This ensures that accidental spaces do not cause validation errors or issues with geocoding.
- Removed address shape from the geocoder form section

## 5.75.0

### Changes

- Submits the same task ID on submission of task actions

## 5.74.1

### Changes

- Implement a sorting property in the table column settings so that the current table can be pre sorted when loaded.

## 5.74.0

### Changes

- Prevented submission of whitespace-only form inputs
- Trimmed leading and trailing whitespace from all form inputs before validation and submission.

## 5.73.9

### Bug Fixes

- Fixed compilation error

## 5.73.8

### Changes

- Allow developers to configure if date range is shown for closed tasks

## 5.73.7

### Bug Fixes

- Fixed non-string sorting for dates and numbers

## 5.73.6

### Changes

- Provided aria labels for: month and year selection menu in the react-day-picker component
- Changed tooltip not to render on mobile design
- Replaced the month and year custom components with Popoveractionbutton

## 5.73.5

### Bug Fixes

- Fix logics that depends on schedule type to check value against key

## 5.73.4

### Changes

- Updated start date and end date in the add job form to default to tomorrow's date
- Updated start date in the add pricing model form to 1st of January the current year
- Updated logic for special date default values that are set in the SHACL `startOfYear`, `startOfMonth`, and `tomorrow`
- Updated `form.md` docs to reflect the new special date default values and how to update if a new value is added in SHACL

## 5.73.3

### Bug Fixes

- Fix translations of schedule type for registry table filter and display
- Fix translation of form instruction for task actions

### Changes

- Bump min version of `VisBackend Agent` from `v1.51.0` to `v1.51.3`

## 5.73.2

### Changes

- Implemented a custom dropdown components for selecting months and years in the date input fields, replacing the default dropdowns provided by react-day-picker. This allows for a more customised and consistent design across the application, as well as improved accessibility and usability for users when selecting months and years in date inputs.

## 5.73.1

### Changes

- Added a new mobile context menu which allows for users to access the context menu items on mobile. The mobile context menu is located inside the navogation menu on mobile (the hamburger menu) and is only visible on mobile screens. This allows users to have access to the context menu items on mobile devices, which was not possible before.

## 5.73.0

### Changes

- Extended filters for numeric filters
- Bump min version of `VisBackend Agent` from `v1.50.3` to `v1.51.0`

## 5.72.7

### Changes

- Added clear all filter button in the invoice form table ribbon

## 5.72.6

### Changes

- Added aria-labels to the add and remove buttons for array form fields, as well as the view button for the array items
- added aria-labelledby to section element in the form section
- added daa-testid to total amount in the billing modal for testing purposes

## 5.72.5

### Changes

- Modified default start and end time of schedules

## 5.72.4

### Bug Fixes

- Disable tracking for price adjustments when editing contracts
- Bump min version of `VisBackend Agent` from `v1.48.0` to `v1.50.3`

## 5.72.3

### Bug Fixes

- Standardise all date format to use date locale format
- Fix date format hints to dynamically follow date locale format

## 5.72.2

### Bug Fixes

- Fixed bulk edit failure with active filters

## 5.72.1

### Bug Fixes

- Fixed an issue with the show more button not showing in the table cells when the text is too long, due to a wrong condition

## 5.72.0

### Changes

- Extended task attachment checks into a new attachment viewer
- Attachment viewer shows file list and redirects on click

## 5.71.3

### Bug fixes

- Fixed to log unauthorised requests

## 5.71.2

### Bug fixes

- Fixed an issue with the initial visibility state that reads from the table column settings, where the column names were being translated before being set as keys in the visibility state object, thus not matching with the column keys and not applying the visibility settings as expected.

## 5.71.1

### Changes

- Added a function that calculates the maximum text length to display in a cell based on column width
- Adjusted table cell padding
- Removed the whitespace-nowrap class to allow text to wrap in the cells

## 5.71.0

### Changes

- Added new pages to edit only pricing model but view other contract details
- Added functionality to adjust pricing model for an ongoing contract
- Code improvements
- Bump min version of `VisBackend Agent` from `v1.46.0` to `v1.48.0`

## 5.70.2

### Changes

- Added accessibility name for clear all filters button in the table ribbon

## 5.70.1

### Changes

- Allow users to recomplete a task even after it has been billed

## 5.70.0

### Changes

- Updated the German translations
- Modify hide table ribbon to show instead
- Enforce localised numeric inputs in the forms

### Bug fixes

- Fix onclick error in registry rows due to status translation

## 5.69.2

### Changes

- Accessiblity improvements:
- Standardized the date display format
- Aria-labels on regsitry row actions, bulk approvement
- Made the table pagination as a `nav` HTML element

## 5.69.1

### Changes

- Added role access to general registry paths in configuration

## 5.69.0

### Changes

- Added date filters for date and date time columns
- Bump min version of `VisBackend Agent` from `v1.45.0` to `v1.46.0`

## 5.68.1

### Bug fixes

- Fix translations for the status column to show the translated status component

## 5.68.0

### Changes

- Added account flagging functionalities
- Disabled contract creation for flagged accounts
- Bump min version of `VisBackend Agent` from `v1.44.2` to `v1.45.0`

## 5.67.9

### Bug fix

- Fixed row action permission guard with translations of status column

## 5.67.8

### Changes

- Improved accessibility by adding clear and descriptive aria-label attributes to interactive elements (e.g., inputs, buttons, dropdowns and controls).

## 5.67.7

### Changes

- Return form for exempting task from billing

## 5.67.6

### Bug fix

- Reduce the number of API calls by the table on refresh to one

## 5.67.5

### Changes

- Added bulk assignment functionality through form

## 5.67.4

### Bug fixes

- Fixed autofilled for the initial optional selector

## 5.67.3

### Bug fixes

- Fixed optional arrays initialisation
- Fixed to submit current id instead of a random id when continue work on next working day
- Bump min version of `VisBackend Agent` from `v1.44.0` to `v1.44.2`

## 5.67.2

### Bug fixes

- Fixed optional ontology selector to default to NA option
- Fixed column setting override of default columns like last modified and schedule type

## 5.67.1

### Bug fixes

- Fixed drag interactions with checkboxes
- Fixed event propagations from mass edit fields to checkboxes

## 5.67.0

### Changes

- Added bulk assignment functionality supported by backend changes
- Bump min version of `VisBackend Agent` from `v1.43.1` to `v1.44.0`

### Bug fixes

- Fixed an issue with the reschedule button not showing up due to bad condition

## 5.66.2

### Changes

- Removed axios library as a dependancy

## 5.66.1

### Changes

- added new row action for waiving billables of closed tasks
- Bump min version of `VisBackend Agent` from `v1.43.0` to `v1.43.1`

## 5.66.0

### Changes

- Removed get count calls to work with the count in the main route
- Updated to work with the new column metadata returned from backend
- Bump min version of `VisBackend Agent` from `v1.42.1` to `v1.43.0`

## 5.65.4

### Changes

- Added a row visual clue to indicate which row was clicked on and whcih row was checked (checkbox) in the registry table. This allows users to have a better experience when navigating through the table and easily identify which row they are interacting with (opened side panel or checked checkbox).

## 5.65.3

### Bug fixes

- Fixed an issue with the scheduled task date range where the initial date was not being set to tomorrow's date as expected. This was because we were not starting the end date from the initial date.

## 5.65.2

### Changes

- Changed how the table column settings are applied. Now the column settings are applied based on the entity type and lifecycle stage directly from the route level.
- This improves the performance of the table as it reduces the number of times the column settings are applied.

## 5.65.1

### Bug fixes

- Fixed the optional field array mechanism for a pricing field when set

## 5.65.0

### Changes

- Upadted table column settings to include width and visiblity options for each column
- Now the table column settings file is optional and if you want to use it , you have to specify the file name in the ui-settings.json file under `resources.registry.settings`
- Updated table settings documentation

## 5.64.9

### Changes

- Changed the default date range for scheduled task to 7 days in future

## 5.64.8

### Changes

- Allowed to edit pricing models
- Changed the code so only one pricing model can be assigned to a contract at ADD form. Same for EDIT form.
- When billing a task , you can assaign a new pricing model and view all the pricing models for this contract in VIEW form.
- Bump min version of `VisBackend Agent` from `v1.41.0` to `v1.42.1`

## 5.64.7

### Bug Fixes

- Fixed response toast in assign pricing form to display error when required and skip validity check afterwards

## 5.64.6

### Bug fixes

- Fixed an issue with the UI not showing the correct array item when removing an item from the array form field.

## 5.64.5

### Changes

- Disabled sorting on table columns that have array values

## 5.64.4

### Bug Fixes

- Fixed an issue with table column filter count not resetting after a filter is cleared, which was causing the filter count to be incorrect when you clear a filter and select a new filter without refreshing the page.

## 5.64.3

### Bug Fixes

- Fixed an issue where the mobile navigation was not showing at the map page

## 5.64.2

### Changes

- Changed side panel openning from edit to view on row click for active and archive lifecycle stages.

## 5.64.1

### Changes

- Updated the table UX experience. The scrolling of the table now happens only inside the table, not having to scroll on the outer page as well. This allows users to have a better experience when navigating through the table.
- The horizontal scrollbar in the table is now always visible
- Added the ability to hide the table ribbon from the context menu.

## 5.64.0

### Changes

- Update pricing route changes to work with new backend requirements
- Update the design of an empty array in view forms
- Add checks for valid pricing model when assigning pricing before redirecting to billables form
- Bump min version of `VisBackend Agent` from `v1.40.0` to `v1.41.0`

### Bug Fixes

- Fixes the wrong redirect for pricing model when called within an array

## 5.63.4

### Changes

- Made date inputs in the forms optional
- Fixed an issue where on initial render the default value was not being set for the date inputs

## 5.63.3

### Changes

- Redesigned the add invoice page inputs so they dont take the whole width of the page on a desktop view

## 5.63.2

### Changes

- Standardised the colour scheme
- Removed unused colour variables and replaced them with the new ones according to the design tokens
- Made a colour usage table in the README.md file to document the new colour variables and their intended use cases

## 5.63.1

- Further small dependabot bumps

## 5.63.0

- Several major vesion dependency bumps incl node and Next
- Update ESLint config and fix new highlighted lint errors

## 5.62.3

### Bug Fixes

- Fixes the issue with the table being scrolled down when side panel is triggered

## 5.62.2

### Changes

- UI/UX improvements: Fixed an issue with the table not responding when the side navigation is toggled. Fixed table scrollbar overflowing issues.

## 5.62.1

### Changes

- Resolved the visibility of external file upload and export endpoints to all users on client-side

## 5.62.0

### Changes

- Added file exporting capabilities for invoices
- Added file exporter url env variable

## 5.61.0

### Changes

- Refactor registry urls to be set as an environment variable instead of the `ui-settings.json`
- Affects the default registry and registry task attachment url

## 5.60.5

### Bug fixes

- Fixed an issue with the table not refreshing when a new invoice is added.

## 5.60.4

### Changes

- Added view service cost in table for the invoice form

## 5.60.3

### Bug fixes

- Parses the array fields in the registry table and display them in a new manner
- Disable filters for array columns
- Extended column type definition to include datatype
- Fixed end dates display in the schedule form

## 5.60.2

### Bug fixes

- Fixed an issue with the select all checkbox in the add invoice table not selecting all rows as expected.

## 5.60.1

### Changes

- Changed side nav menu, body, and footer to utilise flexbox css
- Align remaining components with required css changes

### Bug Fixes

- Fixed hidden submit button in invoice form for some resolutions

## 5.60.0

### Changes

- Added invoice tab and related functionalities
- Added a new invoice form to select billable tasks and submit to create invoice
- Bump min version of `VisBackend Agent` from `v1.39.0` to `v1.40.0`

### Bug Fixes

- Hide a border div element in non-registry contract or task pages
- Disable checkboxes when not required

## 5.59.2

### Bug Fixes

- Fixed an issue where the form branching was not initially added in all forms

## 5.59.1

### Bug Fixes

- Fixed default NA option for dropdowns in array fields

## 5.59.0

### Changes

- Removed billing activities page and functionalities to exclude bills
- Moved remaining functionalities from billing activities page to the closed task table
- Modified closed task to show the current month data by default
- Consolidated billing status into default status in the closed task table
- Bump min version of `VisBackend Agent` from `v1.38.0` to `v1.39.0`

## 5.58.4

### Changes

- Enable updating existing bill adjustments of billable activities.

## 5.58.3

### Bug Fixes

- Fixed the escape button functionality in the side pannel. Now it behaves the same way as the close button does, using the programmatic close function.

## 5.58.2

### Changes

- Added an indicator at the end of the drop-down lists in the side panels (...) to inform users that they can search for more options.

## 5.58.1

### Changes

- Added a new prop to the expandable text cell component to allow overriding the text expansion behavior, enabling the display of the full text regardless of its length when the flag is set to true.

## 5.58.0

### Changes

- Implemented a form memory functionality that saves the form inputs data in local storage. This allows for users to navigate to sequential forms without losing their progress when they navigate back and forth between forms.
- The form data is cleared from memory when the form is submitted, or when the user comes back to the form after form submission or closing the form panel.

## 5.57.3

### Changes

- Clearer logging when config files fail to be read

## 5.57.2

### Changes

- Removed the redirect buttons (add,delete,edit) from DELETE forms

## 5.57.1

### Bug Fixes

- Fixed the overflow of the date range container

## 5.57.0

### Changes

- Revise bill breakdown to work with changes in backend
- Enable use of `<b>` tags based on backend
- Bump min version of `VisBackend Agent` from `v1.34.0` to `v1.37.0`

## 5.56.7

### Changes

- Set billing cycle to the current month date range by default

## 5.56.6

### Bug Fixes

- Fixed account filters for billing activities table

## 5.56.5

### Bug Fixes

- Fixed to assign the right ID in the assign price form

## 5.56.4

### Changes

- Removed account filters at the billing activities page

## 5.56.3

### Bug Fixes

- Fixed to remove duplicate custom default links
- Exclude billing default links when customised

## 5.56.2

### Changes

- Fixed reschedule date form submission
- Only convert datetime in registry table
- Bump min version of `VisBackend Agent` from `v1.33.0` to `v1.34.0`

## 5.56.1

### Bug Fixes

- Fixed dependent dropdown for array form fields to display the previously selected value

## 5.56.0

### Changes

- Modified roles and their permissible workflows
- Hide edit and delete button

### Bug Fixes

- Hide actions button in form when actions are all disabled

## 5.55.2

### Bug Fixes

- Fixed branch delete param that is send to the backend

## 5.55.1

### Changes

- Created a permission guard hook for general usage
- Created a guard hook specific to registry row action
- Remove deprecated rescind and cancel button in view forms

### Bug fixes

- Fixed wrong conditions due to using untranslated status key
- Fixed the conditional render of cancel and report buttons in the view form

## 5.55.0

### Changes

- Change behaviour of dependent form dropdown to adopt pagination and search parameters
- Improve behaviour of the account filter dropdown on the billing activity page
- Bump min version of `VisBackend Agent` from `v1.32.0` to `v1.33.0`

## 5.54.0

### Changes

- Added reschedule tasks capability
- Bump min version of `VisBackend Agent` from `v1.31.0` to `v1.32.0`

## 5.53.1

### Changes

- Reduce the column width in the tables so the users can see more columns without having to scroll

## 5.53.0

### Changes

- Added views of changelog history in registry
- Bump min version of `VisBackend Agent` from `v1.29.0` to `v1.31.0`

## 5.52.4

### Changes

- All IRI values are now displayed as IDs in the registry table

## 5.52.3

### Bug fixes

- Fixed an issue with the column order settings configuration, resulting in different formatted column name passed from the backend to the table columns

## 5.52.2

### Changes

- Forced explicit user selection for the pricing account when you add a new pricing model to avoid confusion

## 5.52.1

### Bug Fixes

- Fixed an issue with the billing activity page showing table data for all accounts instead of the selected account from the dropdown

## 5.52.0

### Changes

- Allow users to view attachments for tasks if they exist
- Added a new setting in UI-settings to target the external attachment endpoint

## 5.51.2

### Bug Fixes

- Fixed all navigation and open/close state issues with the drawer modal

## 5.51.1

### Bug Fixes

- Fixed the issue with the dropdown menu in the billing activity not showing all options

## 5.51.0

### Changes

- Display data in the table cells as they are, without any processing

## 5.50.0

### Changes

- Changed how developers can set configuration for an authenticated Redis store to work with keycloak
- Bump min version of `VisBackend Agent` to `v1.29.0`

## 5.49.2

### Bug Fix

- Fixed the search modal functionality and design

## 5.49.1

### Bug Fix

- Fixed the wrong ID given for adjustments after assigning pricing model
- Fixed the display of service price and total

## 5.49.0

- NextJS security patch CVE-2025-55184 and CVE-2025-55183

## 5.48.2

- NextJS security patch CVE-2025-55184 and CVE-2025-55183

## 5.48.1

### Bug Fix

- CSS rendering of ribbon dropdowns

## 5.48.0

### Changes

- Refactor HTTP requests to a reusable method
- Refactor search params to a session storage
- Fixed pricing models not being assigned when adding or editing a contract
- Fixed funky account filter interactions
- Fixed open previous forms that should not appear
- Integrated with billing status and bill detail breakdown
- Disable filter for account type in billing activity page
- Bump min version of `VisBackend Agent` to `v1.27.1`

## 5.47.5

### Changes

- Added table column order settings to allow customisation of default column order in registry and billing tables via `config/table-column-order.json` file
- Updated registry table component to apply custom column order based on entity type and lifecycle stage
- Updated config.md file to document new table column order settings

## 5.47.4

### Bug Fixes

- Fixed calendar input issue on Safari browser where clicking outside the date picker would not close the date picker

## 5.47.3

### Bug Fixes

- Fixed incorrect redirect to add, delete, edit forms

## 5.47.2

### Bug Fixes

- Fixed missing ribbon when keycloak is enabled

## 5.47.1

### Bug Fixes

- Added optional chaining to billingTypes in form utils that was causing errors when billingTypes was undefined

## 5.47.0

### Changes

- Added billing functionality
- Bump min version of `VisBackend Agent` to `v1.25.0`

## 5.46.2

### Changes

- Implemented archive and active pages for the jobs
- Implemented the terminate contract functinality
- Updated the layout of the Table ribbon
- Bump min version of `VisBackend Agent` to `v1.24.0`

## 5.46.1

### Changes

- Updated the date-input component to allow for multiple date selection
- New component - select-dates-input to display selected dates
- Implemented a new schedule type - "Fixed Date Service". This is a aservice that will occur on fixed dates within the specified period. Users can select multiple dates from the date picker.
- Bump min version of `VisBackend Agent` to `v1.22.0`

## 5.46.0

### Security

- _Critical security update_ to NextJS. All users should update to this version. Patch for react2Shell

## 5.45.5

### Bug fixes

- Fixed a bug where the sorting functionality was not working as expected, thus not returning the right sorting order.
- Added datatype check for every column when sorting to ensure correct sorting behavior for different data types (e.g., datetime, date).

## 5.45.4

### Bug fixes

- Transformed the task handling to use intercept routes. Removed the task modal.
- Bump min version of `VisBackend Agent` to `v1.21.1`

## 5.45.3

### Changes

- Added the functionality to send branch_add and branch_delete for form branching when you submit a form/request. This allows the backend to create or delete branches accordingly
- Bump min version of `VisBackend Agent` to `v1.21.0`

## 5.45.2

### Changes

- Added validation for geocoder coordinates to prevent map errors when invalid coordinates are provided
- Added validation for numerical inputs only in the geocoder form section

## 5.45.1

### Changes

- Added instructions for multi-column sorting, using Shift + Click

## 5.45.0

### Changes

- Shift towards server-side pagination and filters
- Bump min version of `VisBackend Agent` to `v1.19.0`

## 5.44.5

### Changes

- Add all parameters from the GeoServer layer to the request for the feature info agent

## 5.44.4

### Bug fixes

- Fixed overflow of the content in the quick view drop-down field

## 5.44.3

### Changes

- Added global loading state to show a loading indicator when navigating between pages

## 5.44.2

### Changes

- Added loading skeleton for the foerms to improve user experience during data fetching

## 5.44.1

### Bug Fixes

- Fixed a layout issue in the headerbar where the account menu and hambureger menu were misaligned

## 5.44.0

### Changes

- Improved redis connection failure handling for ease of debugging

## 5.43.7

### Changes

- Added a loading skeleton for the registry table to improve user experience during data fetching

## 5.43.6

### Bug Fixes

- Fixed an issue when reading JSONs and trying to determine the column headers of a table, all unique entries should be included

## 5.43.5

### Changes

- Fixed styling issue for mobile design (react-select dropdown not fully visible when its the last element in the form)
- Fixed the logo images not showing on some mobile devices or diffrent browsers due to the the width and height attributes being set to 0

## 5.43.4

### Bug Fixes

- Fixed an issue when adding a new job request with default "Waste Collection Service" that was throwing an error (missing contract parameter) due to a default NULL value being sent to the backend

## 5.43.3

### Bug Fixes

- Fixed an issue with the clear indicator in the column filter not showing after the table refreshes

## 5.43.2

### Changes

- Allow for a single or multiple contracts to be duplicated
- Implemented the functionality to specify the number of duplicates to create
- Bump min version of `VisBackend Agent` to `v1.18.0`

## 5.43.1

### Changes

- Implement a checkbox input that allows for selecting multiple rows in the registry table for bulk actions
- Implemented a bulking function in the registry table component that allows for multiple job approval and resubmit requests at the same time
- Added a select all checkbox in the registry table header to select all visible rows for bulk actions
- New checkbox component to be used across the application
- Bump min version of `VisBackend Agent` to `v1.17.0`

## 5.43.0

### Changes

- Global (Redux) loading state to show a toast notification when an operation is in progress
- Updating the disabled state of the buttons in all forms and tables
- Freeze the form and table interactions when an operation is in progress

## 5.42.9

### Bug Fixes

- Fixed the ontology concept selector to display the default value, if any, on an add form even after switching form branches
- Fixed the form branch to match based on nullable values as well when branches have overlapping fields

## 5.42.8

### Bug Fixes

- Fixed an issue with the status column filter options not working as expected in the registry table

## 5.42.7

### Changes

- Set the default date range for schedule task to be 28 days from tomorrow's date

## 5.42.6

### Changes

- Exclude "service_location" column from being displayed in the registry table

## 5.42.5

### Changes

- Increased the height of the horizontal scrollbar in the registry table

## 5.42.4

### Changes

- Implemented a textarea input
- Implemented a new component (Expandable table cell), which allows to expand long text in table cells
- Bump min version of `VisBackend Agent` to `v1.16.1`

## 5.42.3

### Bug Fixes

- Fixed and issue with the filter unmounting when the column toggle input is changed

## 5.42.2

### Changes

- Update display for last modified column and cell
- Bump min version of `VisBackend Agent` from `v1.15.1` to `v1.15.3`

## 5.42.1

### Bug Fixes

- Ensures that form submits an empty value for optional select fields when initialised
- Display dependent form fields even if independent form field has not been selected

## 5.42.0

### Bug Fixes

- Fixed 'fill' option for legend with a minor refactor

## 5.41.9

### Bug Fixes

- Enable full column selection per row

## 5.41.8

### Changes

- Made the Not Applicable option in the select dropdown to always be the default option if present

## 5.41.7

### Changes

- Improved mobile design for forms

## 5.41.6

### Changes

- Moved the drawer state to a global state

### Bug Fixes

- Fixed the issue with the drawer remains open when navigating on a different page
- Fixed the issue with the drawer not always being responsive (opening on click)

## 5.41.5

### Changes

- Fixed Issue with the layout of the icon in the export button date input and not closing when clicking outside when a date is selected

## 5.41.4

### Changes

- Improve form branching performance
- Rerender form fields when switching branches to prevent fields from being stuck
- Bump min version of `VisBackend Agent` from `v1.15.0` to `v1.15.1`

## 5.41.3

### Changes

- Created a wrapper function that gets the form values and passes them onto the onGeocoding function inside useGeocode hook
- This allows to skip the form validation when the geocoding button is pressed

## 5.41.2

### Bug Fixes

- Trigger automatic refresh of registry table on close for intercept form routes and actions

## 5.41.1

### Changes

- Added form validation for the drop down selectors for add form type
- Changed the default values of the simple selectors (empty placeholder)

## 5.41.0

### Changes

- Bump min version of `VisBackend Agent` from `v1.13.0` to `v1.15.0`
- Allow users to submit a perpetual service type
- Users will continue and duplicate the perpetual service by default on submission

## 5.40.4

### Bug Fixes

- Fixed the wrong filter option display for the status column in the registry

## 5.40.3

### Bug Fixes

- Fixed the issue with the disabled states of the single date input

## 5.40.2

### Changes

- Redone the date range component to accept single date selection as well as range selection
- Added a utility function to get the normalized date format in yyyy-mm-dd from a Date object

## 5.40.1

### Changes

- Removed the comma from the WKT point
- Removed the id column from the default column display in the registry table

## 5.40.0

### Changes

- Implemented a new quick view component that enables users to have a quick view of the dependent fields, without having to open a new tab or window.

## 5.39.6

### Changes

- Adjusted the form component to comply with Service type form branching logic, conditionally rendering form components based on a selected service type.

## 5.39.5

### Changes

- Changed the default type of the external links type to be "default" if not specified

## 5.39.4

### Changes

- Bump min version of `VisBackend Agent` from `v1.12.0` to `v1.13.0`
- Extended to allow users to resubmit for approval with changes to backend

## 5.39.3

### Bug Fixes

- Fixed false error message when changing service type of job
- Fixed approve button not working when pressed from the view form
- Fixed single service end date issue

## 5.39.2

### Changes

- Added a date range selection for exporting data
- Updated design of file upload

## 5.39.1

### Bug Fixes

- Fixed the inability to change months in the date input menu

## 5.39.0

### Changes

- Allow users to submit and duplicate their task for the next day via call to backend route.
- Added role permissions for saving and submit and duplicate tasks.
- Redesigned the permitted registry row actions in each registry.
- Bump min version of `VisBackend Agent` from `v1.10.0` to `v1.12.0`

## 5.38.4

### Changes

- Modified all geocoding property shapes retrieved from backend as optional shapes for form geocoding purposes

## 5.38.3

### Changes

- Changed the default service to be Single service rather than regular service
- Changed the default service time to be 00:00H to 23:58H

## 5.38.2

### Changes

- Redesigned the geocoding agent functionality
- Added a functionality to select an address directly from the map
- If a post code is selected, you can still manually select an address from the map

## 5.38.1

- Fix map layout on screen to fits

## 5.38.0

### Changes

- Added a functionality to save the completed form state before submission
- Bump min version of `VisBackend Agent` from `v1.9.2` to `v1.10.0`

## 5.37.1

### Changes

- Changed the location of the column drop-down menu and Clean filters button to the table ribbon
- Fixed layout issues in the table ribbon
- Made the date-range input icon only on mobile
- Moved all the table logic into custom hooks: useTable, useTableDnd, useFirstActiveFilter

## 5.37.0

### Changes

- Redesigned the form to show as a drawer on the right side for tablets and desktop
- Improved design for form on mobile
- Improved styling for various statuses, colors, modals
- Moved the registry submission to be a nested navigation tab in registry records
- Enable previous user sorting state to be saved temporarily
- Enable users to click on rows and open the drawer

### Bug Fixes

- Table filtering is now fully functional
- Fixed duplicate columns appearing
- Fixed missing actions in general registry

## 5.36.0

### Changes

- Implemented Tanstack Table
- Implemented Drag and drop functionality
- Implemented sorting and filtering functions in the table
- Implemented the functionality to show and hide columns in the table

## 5.35.0

### Chores

- Dependabot updates #286

## 5.34.8

### Chores

- Bump node version to 22.4

## 5.34.7

- Increased the font size of the registry pages
- Improved the layout of all pages. Now they take the full width of the container
- Improved the mobile view for all pages

## 5.34.6

- Changelog should now be present on the releases page automatically configured by GitHub
- Dockerfile no longer builds a development stage, workflow has migrated ot a devcontainer. See main README

## 5.34.5

### Bug Fixes

- Fixed caching of table action(s) for task modal

## 5.34.4

### Changes

- Bump min version of `VisBackend Agent` from `v1.9.0` to `v1.9.2`
- Rework viz to be compatible with `v1.9.2` of the `VisBackend Agent`
- Update German translations

### Bug Fixes

- Fixed date-time issue for registry date range submissions

## 5.34.3

### Bug Fixes

- Fixed issue with date formatting in registry table component

## 5.34.2

### Chores

- Dependabot update #260

## 5.34.1

### Changes

- Improved API route logs for fetch failures

## 5.34.0

### Changes

- Bump min version of `VisBackend Agent` from `v1.8.2` to `v1.9.0`
- Rework viz to be compatible with `v1.9.0` of the `VisBackend Agent`
- Implemented the new outstanding, scheduled and closed tasks functionality in the registry
- Added Date range filter for the scheduled and closed tasks , using react-day-picker library

## 5.33.2

### Changes

- Bump min version of `VisBackend Agent` from `v1.8.1` to `v1.8.2`

### Bug Fixes

- Fixed the issue with default values being ignored when sent from the API, especially for partial solutions
- Fixed form field arrays

## 5.33.1

### Changes

- Changed the styles of the landing page

## 5.33.0

### Changes

- Split Registry into two pages: `Registry Submissions` for previously Pending contracts and `Registry Records` for tasks
- Added toast notifications
- Fix view sizes for tablets

## 5.32.0

### Changes

- Bump min version of `VisBackend Agent` from `v1.6.1` to `v1.8.1`
- Rework viz to be compatible with `v1.8.1` of the `VisBackend Agent`
- Update decoding of settings and items in registry
- Translatable statuses are now displayed in registry

## 5.31.0

- Viz now requires no external dependency at docker container spinup / next app build time

## 5.30.5

### Changes

- Fixed issues with the UTF-8 encoding which was causing issues with some characters when translating from German to English.

## 5.30.4

### Bug Fixes

- Increased the size of the buttons in the action menu
- Fixed permissions of the action buttons

## 5.30.3

### Bug Fixes

- Fixed the layout issues on mobile and tablets
- Fixed strange hovering effects' interaction with checkbox buttons on tablets

## 5.30.2

### Bug Fixes

- Fix the missing german translations for add and view buttons

## 5.30.1

### Changes

- Users are now able to directly assign, complete, cancel, or report tasks from the table

### Bug Fixes

- Fixed broken registry requests

## 5.30.0

### Changes

- Enable users to view or update completion records even after completed
- Bump min version of `VisBackend Agent` from `v1.5.1` to `v1.6.1`
- Rework viz to be compatible with `v1.6.1` of the `VisBackend Agent`

### Bug Fixes

- Fixed the completion and dispatch record retrieval to work with arrays

## 5.29.3

### Changes

- Added an additional tag for setting general registry nav icons

### Bug Fixes

- Fixed duplicate default navigation elements
- Fixed missing icons in navigation elements

## 5.29.2

### Changes

- Update German translations

### Bug Fixes

- Fixed untranslated button texts

## 5.29.1

### Changes

- Improved configuration of dashboard

## 5.29.0

### Changes

- New Registry redesign

### Bug Fixes

- Fixed optional configuration file setup

## 5.28.3

### Chores

- Bump node version in dockerfile to 24.2

## 5.28.2

### Chores

- Dependabot _security_ update #218

## 5.28.1

### Chores

- Dependabot update #220

### Changes

- Beginning of major data fetching overhaul, starting with registry data. External API calls are now proxied through `next.js` via custom API routes as specified in [the guides](https://nextjs.org/docs/pages/building-your-application/routing/api-routes). Future versions will replace Scenario API endpoints as well as the geoserver proxy and other external calls.

### Improvements

- The above design pattern significantly bolsters security of the viz app against SSRF and potential DDOS vulnerability.

## 5.27.5

### Changes

- Made the left navigation menu available on all pages
- Made the left navigation menu collapsable
- Changed the icons in the navigation menus

## 5.27.4

### Changes

- Implemented Mobile Menu Navigation
- Updated the landing page design

### Bug Fixes

- Fix the enable and disable of the help page in ui-settings

## 5.27.3

### Changes

- Updated the landing page design

### Bug Fixes

- Fix the enable and disable of the help page in ui-settings

## 5.27.2

### Changes

- Updated the user menu design

## 5.27.1

### Chores

- Dependabot update #201

## 5.27.0

###

- Initial test configuration using jest. Coverage to be extended

## 5.26.1

### Updates

- Dependabot update #196

## 5.26.0

### Updates

- Update node to v24

## 5.25.0

### Changes

- Addition of a file upload functionality with permissions to a target endpoint on the landing page
- Simplify page thumbnail code
- Created reusable tooltips, popovers, and modals using Floating UI
- Replaced all MUI tooltips and react-modal modals with the new floating elements
- Updated tooltip messages
- Removed react-modal library

### Bug fix

- Fix the console error when keycloak is disabled but user credentials are being fetched

## 5.24.5

### Bug fix

- Fix Not Applicable option behaviour in the registry's dropdown selector

## 5.24.4

### Changes

- Fix behaviour of scenario modal render

## 5.24.3

### Changes

- Depenabot bump #183

## 5.24.2

### Changes

- Simplify the form array code
- Refactor react-select into a reusable component

### Bug Fixes

- Ensure that the last row of a field array is now sent upon form submission
- Storage of dropdown state for instance selector when navigating between different items in the array

## 5.24.1

### Bug Fixes

- Fixed the non-human-readable attributes in the general registry table
- Ensure proper parsing of caption labels for general registry landing page redirect
- Updated captions for general registry in dictionary

## 5.24.0

### Changes

- Updated the form array design

## 5.23.0

### Changes

- Added a new numeric input component to facilitate granular steps and fixed values
- Updated the min max input field to the new component
- Updated min version of `VisBackend Agent` from `v1.4.0` to `v1.5.1`

### Bug Fixes

- Fixed the longitude and latitude fields in the form geocoder

## 5.22.4

- Dependabot update #173

## 5.22.3

- Security update of `react-router-dom`, see #171

## 5.22.2

### Changes

- Ignore authorisation in language middleware to prevent incorrect redirection when keycloak is deployed on the same host but different path to the main viz

## 5.22.1

### Changes

- Dependabot bump #163
- Update package manager version

## 5.22.0

### Changes

- Allow scenario modal to render on the client if server side scenario fetch fails
- Allow better closing behaviour of scenario modal
- Pass credentials where relevant
- Simplify some data fetching
- Simplify some scenario state management

## 5.21.0

### Changes

- Added role-based features using Keycloak
- Added a global login session using context
- Updated the existing UI display of Keycloak session to the new global session

## 5.20.3

### Changes

- Added filtering function in registry table

## 5.20.2

### Changes

- Store selected filterTimes in search form, only applicable for trajectory FIA queries

## 5.20.1

### Changes

- Dependency bumps outlined in #157

## 5.20.0

### Changes

- Patch issue introduced by updating to express 5.x
- Keycloak now defaults to protecting all pages. NB this is a breaking change if you previously had \* as a keycloak protected pages env variable. Remove it for this behaviour

## 5.19.1

### Changes

- Dependency bumps. See #151

## 5.19.0

### Changes

- Added internationalisation framework
- Support German and English translations

## 5.18.7

### Bug Fixes

- Fixed the form error when no node property is found in the form template

## 5.18.6

### Changes

- Refactor to work with new endpoint requirements
- Updated `VisBackend Agent` from `v1.3.0` to `v1.4.0`

## 5.18.5

- dependabot version bump #136
- add an `.nvmrc` for local node management
- update `pnpm`

## 5.18.4

### Changes

- Replaced MUI registry table to Antd

## 5.18.3

### Improvements

- dependency bumps

## 5.18.2

### Bug Fixes

- Fix type errors introduced in v5.18.1

## 5.18.1

### Changes

- Added a tooltip to inform users of an action button's actions

## 5.18.0

### Changes

- Added a simple registry pages to view records of entities specified in the configuration

## 5.17.3

- Dependabot version updates

## 5.17.2

- Update node version

## 5.17.1

### Security Update

- Bump version of `axios` to address server side forgery vulnerability

## 5.17.0

### Changes

- Added form branches and arrays
- Added option to generate report
- Updated form extraction workflow following changes in the backend
- Consolidation of form parsing methods
- Improve dark mode design for the registry
- Abstracted background image into a hook
- Updated `VisBackend Agent` from `v1.2.2` to `v1.3.0`

### Bug Fixes

- Fix missing functions for action buttons

## 5.16.15

### Bug Fixes

- Fix missing dependent form field if no instances are found

## 5.16.14

### Improvements

- Updated design for the registry table and forms

## 5.16.13

### Changes

This PR was created by the Combine PRs action by combining the following PRs:

- #106 build(deps-dev): bump eslint from 9.20.0 to 9.21.0 in /code
- #105 build(deps): bump @mui/material from 6.4.3 to 6.4.5 in /code
- #104 build(deps-dev): bump globals from 15.14.0 to 16.0.0 in /code
- #102 build(deps): bump actions/github-script from 6 to 7
- #101 build(deps): bump node from 23.7-slim to 23.8-slim

## 5.16.12

### Bug Fixes

- Account for multiple time series returned by the feature info agent

## 5.16.11

### Improvements

- Updated design of registry table
- Change the default row size for registry
- Added a simple no results found overlay

## 5.16.10

### Bug Fixes

- Fix missing time series panel when only time series data is returned with no attributes

## 5.16.9

### Bug Fixes

- Fix the bug that prevents the display of dependent form fields with conflicting similar names

## 5.16.8

### Improvements

- Address unused imports warned by ESLint

## 5.16.7

### Changes

- Bump next.js, mapbox and several other dependencies

### Bug Fixes

- Fixed issue with metadata display for number values

## 5.16.6

### Changes

- Bump dependencies:
  - `material-symbols`
  - `react-select`
  - `@next/eslint-plugin-next`
- Remove redundant `react-map-gl` dependency

## 5.16.5

### Changes

- Update pnpm and node versions in package.json

## 5.16.4

### Changes

- Update node base image from 22.11 to 23.7

## 5.16.3

## Bug fixes

- Fixes issue where FIA responses were not decoded if not in 'utf-8'

## 5.16.2

### Changes

- Minor dependency bump of reduxjs, ESLint, uuid

## 5.16.1

### Bug Fixes

- Add missing context provider for form geocoder map

## 5.16.0

### Improvements

- Added contract information for each task
- Added feature to retrieve form template for each stage or event transition eg cancel, dispatch, or completed
- Improve the transition between different events from receiving a new order, assigning dispatch information, and completing the services
- Added a summary page to show tasks associated with one contract
- Separate pages

### Bug Fixes

- Fix csv export of data by exporting the data directly instead of using a backend API

## 5.15.3

### Improvements

- Add an option to 'map-settings.ui' to allow place labels be hidden by default
- Add a context provider for mapbox settings
- Add current year to the footer
- Improve toggled map control style

## 5.15.2

### Improvements

- Dependency upgrades

## 5.15.1

### Improvements

- Patch to previous PR that removed ESLint's ajv dependency override

## 5.15.0

### Improvements

- Major update of next and ESLint to improve code quality and optimisation

## 5.14.2

### Improvements

- Minor version bumps from dependabot

### Bug Fixes

- Fix empty catch statement in `mapbox-container.tsx` preventing build

## 5.14.1

### Improvements

- Improve CI actions and rename package

## 5.14.0

### Features

- Added optional specification to a mapbox layer to have it refresh periodically

## 5.13.0

### Features

- Added use of lifecycle in registry
- Removal of scheduler configuration, which is part of the new lifecycle
- General enhancements to forms in the registry

### Bug Fixes

- Fixed mapbox token not being read in development environment

## 5.12.0

- Add ability to include JWT token in header for MapBox source requests.

## 5.11.1

### Bug Fixes

- Fixed links to optional pages behind nginx

## 5.11.0

### Improvements

- Simplify, secure and optimise MapBox credential management by loading in as environment variables instead of exposing via public API and using HTTP to read them
- Add a "layerTreeIconOverride" option to mapbox layers for cases where automatic icon is not wanted
- Update several packages, including a breaking version change of mapbox gl-js
- Update node to last LTS of v22, with a view to move to v23 when webpack dependencies can be resolved

### Bug Fixes

- Fix tooltip on ribbon remaining engaged on dropdown menu
- Change default from 3D maps to 2D maps
- Correctly find landing page icon
- Properly sanitize icons passed to mapbox with ASSET_PREFIX

## 5.10.0

### Features

- Added customisable search capabilities for the map visualisation, inclusive of metadata and time series
- Improve the search form design and user interaction
- Added geocoding capabilities
- Added documentation of these functions

### Bug Fixes

- Fix bad state calls in map container
- Fix some of the errors logged in the console

## 5.9.2

### Improvements

- Updated Keycloak connector to latest version v26

### Bug Fixes

- Resolved bug causing unexpectesd logouts from Keycloak due to next prefetching.

## 5.9.1

### Features

- Added CMCL logo to default icons library

## 5.9.0

### Bug Fixes

- Read in `ASSET_PREFIX` environment variable and write it to next.js asset prefix and basepath to fix static resources behind double nginx

## 5.8.1

### Bug Fixes

- Fix production build issues

## 5.8.0

### Features

- Added sorting, filters and other functions to the registry table
- Improve user interactions and experience in the registry table
- Improve user interactions with the schedule form sections and the form in general

## 5.7.0

### Bug Fixes

- Random logouts when keycloak authentication is enabled
- Role based authorisation was broken behind docker

### Changes

- Updated various package dependencies to latest versions

## 5.6.0

### Features

- Extension of the form UI for search capabilities
- Addition of initial search capabilities for the map visualisation\* Addition of time slots for the form schedule section
- Modify the registry to work with the new vis backend agent
- Consolidation of the urls of assets as constants in one file

### Bug Fixes

- Fix the form's css

## 5.5.0

### Features

- Addition of the registry pages, enabling users to view, create, edit, and remove records from the knowledge graph
- Addition of scheduling capabilities for the specific registry pages
- Users can deploy multiple navbar logos
- Improvements to the handling and structure of configuration settings and pages
- Improvements to the documentation and tutorial

### Bug Fixes

- Fix the development mode in a Docker container
- Improve user experience if modules are disabled by redirecting back to homepage

## 5.4.0

### Features

- Viz app can now be secured behind a Keycloak authentication server by configuring some environment variables. See main documentation of the project 1.1
- Dependency management and build process optimised by using pnpm over npm for the project.
- Docker build optimised with multi stage building and module caching
- Rebuild should only occur if a change in a config file is detected
- Some dependency updating and trimming down
- NB there no longer two places to mount config files and media. All config files should go in `web/twa-vis-platform/code/public` and NOT `web/twa-vis-platform/uploads`

## 5.3.3

### Bug Fixes

- Fix tooltips in ribbon

## 5.3.2

### Bug Fixes

- Fix bug where sidepanel info did not show the correctly time indexed data
- Side panel now re-queries when dimension is changed
- Minor styling changes on scenario selector to fix weird icon scaling
- Better layer tree and ribbon display on mobile

## 5.3.1

### Features

- Scenario selection button now displays current scenario

### Bug Fixes and Improvements

- Several major updates in dependencies
- Dev dependencies no longer shipped with production, reducing number of node packages installed inside the container by ~66%

## 5.3.0

### Features

- Mostly CReDo focused features including:
- Dimension slider displayed in scenario if dimensions are returned from central stack
- Added order and clickable configuration and functionality from TWA-VF 4
- Added ability to perform subqueries for feature information in parts
- RTK query for central stack
- Redesigned controls ribbon
- Customisable landing page image
- Customisable toolbar logo
- Improvements to info and layer tree

### Bug Fixes

- Map events and data are now registered and removed when changing scenarios
- Added a placeholder for the feature selector's dropdown options so that the first option can now be selected as well
- Redirects correctly to the map page when landing page is disabled
- Improved page routing with more robust relative paths in routes
- Various issues and improvements listed in [#1246](https://github.com/cambridge-cares/TheWorldAvatar/issues/1246)

## 5.2.0

### Features

- Embedding of dashboard using the "dashboard" parameter in settings.json
- Multiple data.json can be ingested using the new data-setting.json
- Improve dark mode design for some features
- Addition of "grouping" parameter within data.json to allow alternate views of the same source layer
- Addition of "hover" parameter within data.json to create hovering effect for the specified layer if enabled
- Added feature selector to manage multiple closely-positioned features

### Bug Fixes

- Fix missing metadata display
- Fix error when layers use expressions to retrieve their icon image or line colors
- Fix the parsing of RDF literals returned by Feature Info Agent

## 5.1.1

### Bug Fixes

- Minor config file fixes for development environment

## 5.1.0

### Features

- Added a developer tutorial for deploying the platform
- Added a help center for web platform usage
- Added a style guide for developers
- Redesign landing page buttons for coherency and added mapbox controls

## 5.0.2

### Bug Fixes

- Removed dependecy on vulnerable `requests` package

## 5.0.1

### Features

- _No features present._

### Bug Fixes

- As intended, map layers retain current state even as users switch away from the layer tree
- As intended, map layers will reset to default when switching pages

## 5.0.0

### Features

- Release of The World Avatar Visualisation Platform
- New directory for this framework at /web/twa-vis-platform
- Old version is available and supported during the transition

### Bug Fixes

- \_No bug fixes present.

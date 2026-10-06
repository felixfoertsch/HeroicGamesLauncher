# Cross-store game stacks

The library groups matching store copies into one card (or one row in list
layout). On a card, a circular count sits in the top-right corner. Hovering or
focusing the card replaces it with a column of store icons, one per copy; each
icon opens that copy's existing game page, with the usual install, play,
settings and uninstall actions. Touch screens always show the store icons.

In a list row the badge is a button. It opens a chooser with each store, its
title, and whether that copy is installed.

The normal card actions target the representative copy: an active operation
first, otherwise an installed copy, otherwise the first copy in library order.
The store logo in a list row identifies that representative. Running games and
downloads therefore remain accessible without treating different installations as one.

## Matching and filtering

Matching uses store-provided titles, ignoring case, whitespace, trademark marks,
apostrophe style, and colon/hyphen separators. Unicode compatibility normalization
handles equivalent character representations. Edition names, sequel numbers,
accents and other substantive title differences are retained. Display-name
overrides do not change automatic matching.

Only unambiguous cross-store matches are grouped. Sideloaded games, blank titles
and multiple distinct same-title entries from a single store stay separate.
DLC entries are excluded as before. Repeated records with the same runner and
store ID do not inflate the count.

Grouping happens after the existing store, search, hidden-game, category and
other library filters; the installed-only restriction is applied before
counting. The badge counts copies in the current results, not copies excluded
by filters. Recent/favourite sections group the entries supplied to that section.
Library header totals continue to count the underlying store entries.

This is deliberately conservative title matching, not a global game-identity
database. Differently named store listings can remain separate, and unrelated
games with identical titles cannot always be distinguished. There are no new
network requests, metadata services, dependencies or configuration migrations.
No account records, game installations, saves or per-store settings are merged,
deleted or hidden by this feature.

## Tests

The Common Jest project contains regression tests for matching, ambiguous
editions, sideloads, DLC exclusion, filter semantics, stable ordering,
store-scoped IDs, non-mutation and representative selection.

```sh
pnpm test --selectProjects Common --runInBand
pnpm codecheck
pnpm lint
```

## Manual smoke test

Start the development build with `pnpm start` after installing dependencies and
running `pnpm download-helper-binaries`.

1. With the same game in Epic and GOG, verify one tile with a circular `2` in
   the top-right corner. Hover it: the count gives way to the Epic and GOG icons
   in a column, and each opens its own game page. Reach both icons with Tab. A
   game owned in only one store should have no count and one store icon.
2. In list layout, open the badge with mouse, Enter and Space. Verify both store
   entries and installation states, correct destination game pages,
   Escape/Close handling, and focus restoration to the badge.
3. Check grid and list layouts, recent/favourite sections, and controller mode.
   Ensure the count and store icons do not cover the status, cloud-sync or
   action buttons.
4. Filter to one store, hide one copy, and enable installed-only. The chooser
   must not reintroduce excluded entries. Clear the filters to restore the stack.
5. Install or launch the non-representative copy from its own page, then return
   to the library. Verify its progress/stop actions and lazy-loaded artwork,
   including after the operation completes and the representative changes.
6. Check a base game, sequel and remaster: they must remain separate. Check that
   each copy's settings, save location and uninstall actions remain independent.

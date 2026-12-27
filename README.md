# dsh-hide-sidebar-brand

A DeepSeek Harness (DSH) plugin that hides the brand row in the upper-left corner of the sidebar — the whale mark, the wordmark and the build-version badge. The emptied row collapses, so the sidebar starts at **New Session**.

## Install

This package is installed from Git, so the version is selected with a `#`
fragment. Every release is tagged `v<version>`:

```
dsh plugin --profile <profile> add github:qingshu-ui/dsh-hide-sidebar-brand#v1.3.0
```

Or install the bundle from DSH itself — **Settings → Plugins → Add plugin** — with
the spec `github:qingshu-ui/dsh-hide-sidebar-brand#v1.3.0`, then enable the
`dsh-hide-sidebar-brand` bundle in **Plugins → Installed**.

Omit the fragment to follow the default branch instead of a release.

> **A tag is a convention, not a check.** pnpm resolves the tag but never compares
> it against the `version` in `package.json`, so tag names must be kept equal to
> that field by hand. For a pin that cannot move, use a full 40-character commit
> instead of a tag.

Releases: [tags](https://github.com/qingshu-ui/dsh-hide-sidebar-brand/tags).

## Turn it off

In **Settings → Plugins → Installed**, switch the `dsh-hide-sidebar-brand` bundle off, then reload the window. The original branding returns.

## How it works

The sidebar renders both brand cells through the public slots `sidebar.brand.mark` and `sidebar.brand.name`. A single slot renders the live entry with the lowest priority, so this plugin registers components that draw nothing into both cells, which shadows the shipped artwork without disabling any row.

- **Priority `-1000`.** Lower wins. The shipped artwork sits at the implicit `0`, and the shipped LiveShare viewer brand registers at `-10`; a lower value keeps this plugin in front of both. A plugin that registers lower still would win, which is how shared slots are meant to arbitrate.
- **Two rules, both scoped to the brand row.** The shell wraps the cells in its own "New Session" button, so an empty cell would otherwise leave an invisible click target in the corner. The stylesheet hides that wrapper's hit area, and on the Windows caption layout it collapses the emptied row height. On that layout the collapse toggle is `position: fixed` in the caption bar, so it survives; on other layouts the toggle is rendered inside this row, so the height is deliberately kept.
- **`ui-brand-official` stays enabled** because that row also owns the whale decoration on a blank session page.

No network requests, no filesystem access, no dependencies, and no Harness Client package imports. The host half is an empty `apply()`.

## Platform note

Clearing `sidebar.brand.mark` also clears the collapsed rail's resting icon, because the rail draws that same cell. On the Windows caption layout the toggle shows its panel icon instead, so nothing is lost; on a layout that renders the mark inside the toggle, the rail's resting state shows the panel icon on hover only.

## Compatibility

Requires DSH `^0.2.2-rc.5 || ^0.3.0-rc.1 || ^0.4.0-rc.1` — that is, `0.2.2-rc.5` up to, but not including, `0.5.0`. `^0.2.2` alone would stop at `0.3.0` and `^0.3.0` alone at `0.4.0`, so each minor is named explicitly.

- **`0.2.2-rc.5`** — the release the plugin was written and visually verified on (Windows Desktop).
- **`0.3.0-rc.1`** — re-verified after the upgrade. Both brand slots still exist with the same kind and scope, `ctx.slots.register` and `inject` keep their signatures, a single slot still renders its lowest priority, and the official artwork still registers at the implicit `0`. The sidebar still renders the brand row through the `logoRow` class and still marks the Windows caption layout with `data-windows-titlebar`. No upgrade guide across `0.2.3`–`0.3.0` names `sidebar.brand` or the brand row.
- **`0.4.0-rc.1`** — re-verified after the upgrade. Both brand slots still exist with the same kind and scope, the official artwork still registers at the implicit priority `0`, a single slot still renders its lowest priority, and the sidebar still renders the brand row through the `logoRow` class and the `data-windows-titlebar` attribute. No upgrade guide across `0.3.0-rc.1`–`0.4.0-alpha.3` names `sidebar.brand` or the brand row.

The plugin only uses the public slot API and fails open: if the slots are missing, renamed, or already taken at the same priority, it registers nothing and the original brand stays visible with a console warning.

## Files

| Path | Role |
|---|---|
| `package.json` | Manifest: bundle patch, `dsh.client` declaration, display exports |
| `cordis.patch.yml` | Inserts the `hide-sidebar-brand` row |
| `index.js` | Host half (no-op) |
| `client.js` | Browser half: the two empty brand occupants and their scoped rules |
| `locale/en.json`, `locale/zh.json` | Plugin Manager title and description |
| `icon.svg` | Plugin row icon |
| `CHANGELOG.md` | Release notes, one entry per tag |

## License

MIT

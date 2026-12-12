# dsh-hide-sidebar-brand

A DeepSeek Harness (DSH) plugin that hides the brand row in the upper-left corner of the sidebar — the whale mark, the wordmark and the build-version badge. The emptied row collapses, so the sidebar starts at **New Session**.

## Install

From this repository, inside DSH:

```
dsh plugin --profile <profile> add github:qingshu-ui/dsh-hide-sidebar-brand
```

Or install the bundle from DSH itself — **Settings → Plugins → Add plugin** — with the spec `github:qingshu-ui/dsh-hide-sidebar-brand`, then enable the `dsh-hide-sidebar-brand` bundle in **Plugins → Installed**.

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

Verified on DSH `0.2.2-rc.5` (Windows Desktop). The plugin only uses the public slot API and fails open: if the slots are missing, renamed, or already taken at the same priority, it registers nothing and the original brand stays visible with a console warning.

## Files

| Path | Role |
|---|---|
| `package.json` | Manifest: bundle patch, `dsh.client` declaration, display exports |
| `cordis.patch.yml` | Inserts the `hide-sidebar-brand` row |
| `index.js` | Host half (no-op) |
| `client.js` | Browser half: the two empty brand occupants and their scoped rules |
| `locale/en.json`, `locale/zh.json` | Plugin Manager title and description |
| `icon.svg` | Plugin row icon |

## License

MIT

# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.3.0] - 2026-12-27

### Fixed

- `engines.dsh` now accepts DSH `0.4.x`. It ended at `0.3.x`, so DSH
  `0.4.0-rc.1` refused the bundle as `incompatible-version`.
- The range names every supported minor explicitly
  (`^0.2.2-rc.5 || ^0.3.0-rc.1 || ^0.4.0-rc.1`). `^0.2.2-rc.5` and
  `^0.3.0-rc.1` each stop before `0.4.0` on their own.

### Notes

- Re-verified against DSH `0.4.0-rc.1`: `sidebar.brand.mark` and
  `sidebar.brand.name` still exist as single, root-scoped slots, the official
  artwork still registers at the implicit priority `0`, the slot core still
  renders the lowest live priority, and the sidebar still renders the brand row
  through the `logoRow` class and the `data-windows-titlebar` attribute.
  No upgrade guide between `0.3.0-rc.1` and `0.4.0-rc.1` names `sidebar.brand`
  or the brand row, so only the version requirement changed.

## [1.2.0] - 2026-12-12

### Fixed

- `engines.dsh` now accepts DSH `0.3.x`. It was pinned to the single release
  `0.2.2-rc.5`, so DSH `0.3.0-rc.1` refused the bundle as `incompatible-version`.
- The range names both minors explicitly (`^0.2.2-rc.5 || ^0.3.0-rc.1`).
  `^0.2.2-rc.5` alone means `>=0.2.2 <0.3.0` and still rejects `0.3.0`.

### Notes

- Re-verified against DSH `0.3.0-rc.1`: both brand slots, their kind and scope,
  the `register`/`inject` signatures, lowest-priority-wins election, the
  official artwork at the implicit `0`, and the `logoRow` class are unchanged.

## [1.1.0] - 2026-12-12

### Added

- Empty occupants at priority `-1000` for `sidebar.brand.mark` and
  `sidebar.brand.name`, which shadow the shipped whale mark, wordmark and
  build-version badge. The shipped `ui-brand-official` row stays enabled so the
  blank-session whale decoration survives.
- Two rules scoped to the brand row: they remove the invisible "New Session"
  hit area the shell wraps the empty cells in, and collapse the emptied row on
  the Windows caption layout, where the sidebar collapse toggle is fixed in the
  caption bar.

[1.3.0]: https://github.com/qingshu-ui/dsh-hide-sidebar-brand/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/qingshu-ui/dsh-hide-sidebar-brand/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/qingshu-ui/dsh-hide-sidebar-brand/releases/tag/v1.1.0

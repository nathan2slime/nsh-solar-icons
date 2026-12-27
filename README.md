# NSH Solar Icons

[![CI](https://github.com/nathan2slime/nsh-solar-icons/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/nathan2slime/nsh-solar-icons/actions/workflows/ci.yml)

Use [Solar Icons](https://www.figma.com/community/file/1166831539721848736) in Native Shell (NSH) apps. The `icon-solar` module provides 10,482 SVGs as named TSX exports and typed Rust constants. Both bindings use the same names. No icon font, runtime downloads, or Node.js installation is required to use the library.

## Install

From the root of an NSH 0.10.1 or newer project, run:

```sh
nsh add github:nathan2slime/nsh-solar-icons
```

The repository name is `nsh-solar-icons`. The module name is **`icon-solar`**. The module declares `nsh-icon` as a dependency for rendering.

All Rust modules in the app must resolve to the same `nsh-core` version as the NSH CLI. In particular, an NSH 0.10.1 app can otherwise pick up `nsh-core` 0.11.x through `icon-solar` or `nsh-icon` and fail to build with a `Registry` type mismatch. The module's `Cargo.lock` does not control an app's generated build; resolve the app's Rust dependencies to a single `nsh-core` version, or upgrade the CLI and run `nsh update` from the app root.

## TSX

```tsx
import { HeartLinear, StarBold } from "icon-solar";
import { Icon } from "nsh-icon";
import { View } from "nsh";

export function Favorites() {
  return (
    <View class="flex-row items-center gap-2">
      <Icon icon={HeartLinear} size={24} strokeWidth={2} />
      <Icon icon={StarBold} size={20} />
    </View>
  );
}
```

Prefer named imports so the bundler can omit unused icons. Each export is an SVG data URI, not a JSX component. Omit `strokeWidth` to preserve the original weight, especially for filled icons.

## Icon names

Convert the source slug to PascalCase, including the style suffix. Names that start with a digit get an `Icon` prefix. Search the [generated exports](tsx/generated.ts) in your editor or use autocomplete.

| Style | Export |
| --- | --- |
| Linear | `HeartLinear` |
| Bold | `HeartBold` |
| Outline | `HeartOutline` |
| Broken | `HeartBroken` |
| Line duotone | `HeartLineDuotone` |
| Bold duotone | `HeartBoldDuotone` |

## Rust

Add the Git dependency to your `Cargo.toml`:

```toml
[dependencies]
icon-solar = { git = "https://github.com/nathan2slime/nsh-solar-icons.git", branch = "master" }
```

```rust
use icon_solar::{HeartLinear, SolarIcons, icon_set};

icon_set!(Toolbar, [SolarIcons::HeartLinear, SolarIcons::CloseBold]);

fn main() {
    assert_eq!(Toolbar::get("heart-linear"), Some(HeartLinear));
    assert_eq!(HeartLinear, SolarIcons::HeartLinear);
}
```

Enable `features = ["all"]` on the dependency to iterate over `icon_solar::ALL_ICONS`, a slice of `(slug, Icon)` pairs. Leave it disabled if you only need individual icons.

## Development

Use stable Rust with support for edition 2024. Normal Cargo builds read `vendor/icons.json` and write Rust bindings under `OUT_DIR`, without modifying the checkout.

```sh
cargo fmt --all -- --check
cargo clippy --locked --all-targets --all-features -- -D warnings
cargo test --locked
cargo test --locked --all-features
```

Only maintainers refreshing the catalog need Node.js and npm. To reproduce the catalog from the locked version of `@solar-icons/static` and regenerate the TSX exports:

```sh
npm ci --ignore-scripts
npm run generate
git diff --exit-code -- vendor tsx/generated.ts
```

For an icon update, change the pinned package version and lockfile, run the generator, and commit the updated manifest, notices and exports together. CI checks the generated files on Linux and tests the Rust bindings on Linux and Windows.

## Attribution

The NSH bindings originated in [Asuna](https://github.com/nathan2slime/asuna/tree/5175beb3cc85eb83166048cfef9ffd5d1d5d2680/ext/icon-solar). The catalog comes from [@solar-icons/static](https://github.com/saoudi-h/solar-icons) by Hakim Saoudi. See the [package license](vendor/LICENSE) and [third-party notice](vendor/LICENSE-THIRD-PARTY).

Solar Icons are by **480 Design**, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The generator normalizes SVG quotes and stroke attributes and encodes the SVGs as data URIs. Include visible attribution in your app, for example in its About screen:

> [Solar Icons](https://www.figma.com/community/file/1166831539721848736) by 480 Design, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Adapted for NSH with normalized stroke attributes.

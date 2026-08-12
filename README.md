# Lens Hotkeys

A UI mod for **Sid Meier's Civilization VII** that binds the number keys to the
map lenses, so you can switch overlays without opening the lens menu.

| Key | Lens |
|-----|------|
| `0` | None (clear) |
| `1` | Settler |
| `2` | Continent |
| `3` | Appeal |
| `4` | Discovery |

**True toggle:** pressing a lens key while that lens is already active switches
back to **None**. Every binding is rebindable from **Options → Key Bindings**
(numpad `0`–`4` are bound as secondary keys too).

Only the user-selectable lenses are bound. The Trade lens is intentionally
unbound (it's still available from the in-game lens menu), and the contextual
lenses (diplomacy, founder, city, building placement, acquire tile, cinematic,
hotseat) are intentionally left out — the game activates those automatically for
their interface modes, so a hotkey to force them would misbehave.

## How it works

Civ VII maps keys to named input actions, and the UI's `HotkeyManager` dispatches
them:

- **`config/input.xml`** registers one input action per lens (`nm-lens-*`), makes
  each active in the World and Unit contexts, and sets the default number-key
  bindings.
- **`ui/settler-lens-hotkey.js`** wraps `HotkeyManager.handleInput`, maps each
  action to its lens id, and calls `LensManager.setActiveLens(...)` (toggling back
  to `fxs-default-lens` when the lens is already active). All other input falls
  through to the game's original handler.
- **`text/en_us/InGameText.xml`** supplies the names/descriptions shown in the
  keybinding menu.

## Install

Copy the `settler-lens-hotkey` folder into your Mods directory:

- **Windows:** `%LOCALAPPDATA%\Firaxis Games\Sid Meier's Civilization VII\Mods\`
- **macOS:** `~/Library/Application Support/Civilization VII/Mods/`
- **Linux (Steam/Proton, snap):** `~/snap/steam/common/My Games/Sid Meier's Civilization VII/Mods/`

Then enable **Lens Hotkeys** in the in-game Mods / Add-Ons menu.

## Notes

- If you also run another lens-hotkey mod, its number keys may clash with these —
  rebind one set in **Options → Key Bindings** to avoid a conflict.
- If a key does nothing, check for a binding clash and look in the UI console for
  messages prefixed with `[lens-hotkeys]`.
- Upgrading from v1: the Trade hotkey was removed and Appeal/Discovery moved to
  `3`/`4`. If old bindings stick around, reset to defaults in **Options → Key
  Bindings**.

## Structure

```
settler-lens-hotkey/
├── settler-lens-hotkey.modinfo
├── config/
│   └── input.xml
├── text/
│   └── en_us/
│       └── InGameText.xml
├── ui/
│   └── settler-lens-hotkey.js
└── README.md
```

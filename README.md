# Settler Lens Hotkey (1)

A UI mod for **Sid Meier's Civilization VII** that binds the **`1`** key to the
built-in **Settler lens**. Press `1` to open the Settler lens; press it again to
return to the default lens. The binding is rebindable from the game's keyboard
options menu.

## How it works

The mod uses Civ VII's normal input pipeline — keys map to named input actions, and
the UI's `HotkeyManager` dispatches those actions:

- **`config/input.xml`** registers a new input action `nm-toggle-settler-lens`,
  makes it active in the World and Unit input contexts, and gives it a default
  binding of `KEY_1` (plus numpad `KEY_NP_1`).
- **`ui/settler-lens-hotkey.js`** wraps `HotkeyManager.handleInput` to catch that
  action and call `LensManager.setActiveLens('fxs-settler-lens')` (toggling back to
  `fxs-default-lens` when the Settler lens is already active). All other input falls
  through to the game's original handler untouched.
- **`text/en_us/InGameText.xml`** provides the action's display name/description so
  it appears cleanly in the keyboard rebinding menu.

Because it registers a real input action, you can rebind or clear the key from
**Options → Key Bindings** like any built-in shortcut.

## Install

Copy the `settler-lens-hotkey` folder into your Mods directory:

- **Windows:** `%LOCALAPPDATA%\Firaxis Games\Sid Meier's Civilization VII\Mods\`
- **macOS:** `~/Library/Application Support/Civilization VII/Mods/`

Then enable **Settler Lens Hotkey (1)** in the in-game Mods / Add-Ons menu.

## Notes

- `1` is the same default other lens-hotkey mods use for the Settler lens, so if you
  run one of those too, rebind one of them to avoid a conflict.
- If the key does nothing, check **Options → Key Bindings** for a clash, and look in
  the UI console for messages prefixed with `[settler-lens-hotkey]`.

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

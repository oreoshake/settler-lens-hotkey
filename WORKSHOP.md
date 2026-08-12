# Steam Workshop metadata — Lens Hotkeys

Copy-paste fields for publishing this mod to the Civilization VII Steam Workshop.

- **App:** Sid Meier's Civilization VII (App ID `1295660`)
- **Title:** `Lens Hotkeys`
- **Preview image:** `preview.png` (512×512, in this folder)
- **Visibility:** Public (or start Hidden to test, then flip to Public)
- **Suggested tags:** `UI`, `Quality of Life`

**Short description:**
> Number keys switch map lenses: 0 None, 1 Settler, 2 Continent, 3 Appeal,
> 4 Discovery. Press a lens key again to toggle it back to None.

**Long description:**
> Fast lens switching without opening the lens menu.
>
> - `0` None · `1` Settler · `2` Continent · `3` Appeal · `4` Discovery
> - True toggle: pressing an active lens's key returns to None.
> - Numpad `0`–`4` work as secondary bindings; everything is rebindable in
>   **Options ▸ Key Bindings**.
> - Only the user-selectable lenses are bound; the Trade lens is intentionally
>   unbound, and contextual lenses (diplomacy, founder, city, building
>   placement, etc.) are left alone on purpose.
> - UI-only; does not affect saved games.
>
> Tip: if you run another lens-hotkey mod too, its number keys may clash with
> these — rebind one set to avoid a conflict.

## Publishing on Windows (official Modding SDK / ModBuddy)

1. In Steam, install **Sid Meier's Civilization VII — Modding SDK / Development
   Tools** (Library ▸ filter by *Tools*), then launch it.
2. Open/import this mod folder (the one containing `settler-lens-hotkey.modinfo`).
3. Use the SDK's **Publish to Steam Workshop** action; paste the title/description
   above, set the preview image to `preview.png`, choose tags and visibility.
4. First publish creates the item and assigns it a Workshop ID; later re-publishes
   from the same project update that same item.

## Alternative: steamcmd (scriptable, works on Linux too)

Edit the absolute paths in `workshop_item.vdf`, then:

```
steamcmd +login <your_steam_login> +workshop_build_item /abs/path/workshop_item.vdf +quit
```

The first run prints a `publishedfileid` — put it back into the `.vdf` so future
runs update the same item instead of creating a duplicate.

> Note: the game ignores non-referenced files, so `preview.png`, `README.md`,
> `WORKSHOP.md`, and `workshop_item.vdf` shipping alongside the mod are harmless.

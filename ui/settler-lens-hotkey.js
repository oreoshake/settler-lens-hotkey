// Settler Lens Hotkey
//
// Reacts to the "nm-toggle-settler-lens" input action (bound to the 1 key in
// config/input.xml) by switching to the built-in Settler lens. Pressing it again
// while the Settler lens is already active returns to the default lens.
//
// This follows the game's input model: keys map to named input actions, and the
// UI's HotkeyManager dispatches those actions. We wrap HotkeyManager.handleInput
// so we can claim our action and fall through to the original for everything else.

import HotkeyManager from '/core/ui/input/hotkey-manager.js';
import LensManager from '/core/ui/lenses/lens-manager.js';

const ACTION_ID = 'nm-toggle-settler-lens';
const SETTLER_LENS = 'fxs-settler-lens';
const DEFAULT_LENS = 'fxs-default-lens';

const baseHandleInput = HotkeyManager.handleInput;
HotkeyManager.handleInput = function (...args) {
    const [inputEvent] = args;
    const detail = inputEvent?.detail;

    // Act once per press, on the FINISH (key-up) phase, for our action only.
    if (detail?.status === InputActionStatuses.FINISH && detail.name === ACTION_ID) {
        try {
            if (LensManager.getActiveLens() !== SETTLER_LENS) {
                LensManager.setActiveLens(SETTLER_LENS);
            } else {
                LensManager.setActiveLens(DEFAULT_LENS);
            }
        } catch (e) {
            console.error(`[settler-lens-hotkey] failed to toggle Settler lens: ${e}`);
        }
        return false; // consume the input so nothing else handles the key
    }

    // Not ours: defer to the game's normal hotkey handling.
    return baseHandleInput.apply(this, args);
};

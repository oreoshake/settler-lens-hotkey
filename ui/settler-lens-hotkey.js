// Lens Hotkeys
//
// Binds number keys to the user-selectable map lenses:
//   0 = None (clear)   1 = Settler   2 = Continent   3 = Trade
//   4 = Appeal         5 = Discovery
//
// True toggle: pressing a lens key while that lens is already active switches back
// to None (the default lens). The bindings live in config/input.xml; here we react
// to the resulting input actions by driving the LensManager. We wrap
// HotkeyManager.handleInput so we can claim our actions and fall through to the
// game's original handler for everything else.

import HotkeyManager from '/core/ui/input/hotkey-manager.js';
import LensManager from '/core/ui/lenses/lens-manager.js';

const DEFAULT_LENS = 'fxs-default-lens';

// Input action id -> lens id it activates.
const LENS_BY_ACTION = {
    'nm-lens-none': DEFAULT_LENS,
    'nm-lens-settler': 'fxs-settler-lens',
    'nm-lens-continent': 'fxs-continent-lens',
    'nm-lens-trade': 'fxs-trade-lens',
    'nm-lens-appeal': 'fxs-general-appeal-lens',
    'nm-lens-discovery': 'fxs-discovery-lens',
};

const baseHandleInput = HotkeyManager.handleInput;
HotkeyManager.handleInput = function (...args) {
    const [inputEvent] = args;
    const detail = inputEvent?.detail;

    if (detail?.status === InputActionStatuses.FINISH) {
        const lens = LENS_BY_ACTION[detail.name];
        if (lens) {
            try {
                // Second consecutive press of an active lens -> None (true toggle).
                if (lens !== DEFAULT_LENS && LensManager.getActiveLens() === lens) {
                    LensManager.setActiveLens(DEFAULT_LENS);
                } else {
                    LensManager.setActiveLens(lens);
                }
            } catch (e) {
                console.error(`[lens-hotkeys] failed to handle ${detail.name}: ${e}`);
            }
            return false; // consume the input
        }
    }

    return baseHandleInput.apply(this, args);
};

import { DSAR_NON_OVERRIDABLE_KEYS } from './constants.js';

/**
 * @param {Record<string, unknown>} override
 * @returns {{ override: Record<string, unknown>, stripped: string[] }}
 */
export function stripNonOverridableKeys(override) {
    const out = { ...override };
    const stripped = [];
    for (const key of DSAR_NON_OVERRIDABLE_KEYS) {
        if (Object.prototype.hasOwnProperty.call(out, key)) {
            stripped.push(key);
            delete out[key];
        }
    }
    if (stripped.length > 0 && typeof console !== 'undefined' && typeof console.warn === 'function') {
        console.warn(
            '[compliancebanner] Widget.init: DSAR settings and projectUuid cannot be overridden via npm (removed:',
            stripped.join(', ') + ')'
        );
    }
    return { override: out, stripped };
}
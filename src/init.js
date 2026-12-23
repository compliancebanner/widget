import { WIDGET_OVERRIDE_GLOBAL, LOADER_ONLY_KEYS, DEFAULT_CDN } from './constants.js';
import { injectWidgetScript } from './loader.js';
import { stripNonOverridableKeys } from './overrides.js';

/**
 * @param {Record<string, unknown>} options
 */
function pickOverrides(options) {
    /** @type {Record<string, unknown>} */
    const override = {};
    for (const [key, value] of Object.entries(options)) {
        if (LOADER_ONLY_KEYS.includes(key)) continue;
        if (value === undefined) continue;
        override[key] = value;
    }
    return stripNonOverridableKeys(override).override;
}

/**
 * @param {Record<string, unknown> & { projectUuid: string | number }} options
 * @returns {Promise<void>}
 */
export function initWidget(options) {
    if (typeof document === 'undefined') {
        return Promise.reject(new Error('@compliancebanner/widget: Widget.init() requires a browser environment'));
    }

    const opts = options && typeof options === 'object' ? options : {};
    const projectUuid = opts.projectUuid;
    if (projectUuid == null || String(projectUuid).trim() === '') {
        return Promise.reject(new Error('@compliancebanner/widget: projectUuid is required'));
    }

    const mount = typeof opts.mount === 'string' ? opts.mount.trim() : undefined;
    const cdnBase = typeof opts.cdnBase === 'string' && opts.cdnBase.trim() ? opts.cdnBase.trim() : DEFAULT_CDN;
    const asyncLoad = opts.async === true;
    const onLoad = typeof opts.onLoad === 'function' ? opts.onLoad : undefined;
    const onError = typeof opts.onError === 'function' ? opts.onError : undefined;

    const override = pickOverrides(opts);
    const g = typeof window !== 'undefined' ? window : undefined;
    if (g) {
        if (Object.keys(override).length > 0) {
            g[WIDGET_OVERRIDE_GLOBAL] = override;
        } else {
            delete g[WIDGET_OVERRIDE_GLOBAL];
        }
    }

    const { script, inserted } = injectWidgetScript({
        projectUuid,
        mount: mount || undefined,
        cdnBase,
        async: asyncLoad,
    });

    if (!inserted && script.dataset.cbWidgetLoaded === '1') {
        if (Object.keys(override).length > 0 && typeof console !== 'undefined' && console.warn) {
            console.warn('[compliancebanner] Widget already loaded; npm overrides cannot apply retroactively.');
        }
        onLoad?.();
        return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
        const finish = () => {
            script.dataset.cbWidgetLoaded = '1';
            script.removeEventListener('load', onScriptLoad);
            script.removeEventListener('error', onScriptError);
            onLoad?.();
            resolve();
        };
        const fail = (err) => {
            script.removeEventListener('load', onScriptLoad);
            script.removeEventListener('error', onScriptError);
            const error = err instanceof Error ? err : new Error('Failed to load ComplianceBanner widget');
            onError?.(error);
            reject(error);
        };
        function onScriptLoad() {
            finish();
        }
        function onScriptError() {
            fail(new Error(`Failed to load widget script: ${script.src}`));
        }

        if (script.dataset.cbWidgetLoaded === '1') {
            finish();
            return;
        }

        script.addEventListener('load', onScriptLoad);
        script.addEventListener('error', onScriptError);
    });
}
import { DEFAULT_CDN } from './constants.js';

/**
 * @param {string | number} projectUuid
 * @param {string} [cdnBase]
 */
export function widgetScriptUrl(projectUuid, cdnBase = DEFAULT_CDN) {
    const id = String(projectUuid ?? '').trim();
    if (!id) throw new Error('projectUuid is required');
    const base = String(cdnBase ?? DEFAULT_CDN).trim().replace(/\/+$/, '');
    return `${base}/${encodeURIComponent(id)}/widget.js`;
}

/**
 * @param {string | number} projectUuid
 * @param {string} [cdnBase]
 * @returns {HTMLScriptElement | null}
 */
export function findWidgetScript(projectUuid, cdnBase = DEFAULT_CDN) {
    if (typeof document === 'undefined') return null;
    const url = widgetScriptUrl(projectUuid, cdnBase);
    const scripts = document.getElementsByTagName('script');
    for (const script of scripts) {
        const src = script.src || script.getAttribute('src') || '';
        if (src === url) return script;
    }
    return null;
}

/**
 * @param {{ projectUuid: string | number, mount?: string, cdnBase?: string, async?: boolean }} options
 * @returns {{ script: HTMLScriptElement, inserted: boolean }}
 */
export function injectWidgetScript(options) {
    const { projectUuid, mount, cdnBase = DEFAULT_CDN, async: asyncLoad = false } = options;
    const existing = findWidgetScript(projectUuid, cdnBase);
    if (existing) return { script: existing, inserted: false };

    const script = document.createElement('script');
    script.src = widgetScriptUrl(projectUuid, cdnBase);
    if (mount) script.setAttribute('data-mount', mount);
    if (asyncLoad) script.async = true;
    document.head.appendChild(script);
    return { script, inserted: true };
}
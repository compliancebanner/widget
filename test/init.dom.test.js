import { afterEach, describe, expect, it, vi } from 'vitest';
import { WIDGET_OVERRIDE_GLOBAL } from '../src/constants.js';
import { initWidget } from '../src/init.js';
import { widgetScriptUrl } from '../src/loader.js';

function createScriptMock() {
    const attrs = new Map();
    const handlers = new Map();
    return {
        src: '',
        dataset: {},
        setAttribute(name, value) {
            attrs.set(name, value);
        },
        getAttribute(name) {
            return attrs.get(name) ?? null;
        },
        addEventListener(type, fn) {
            const list = handlers.get(type) ?? [];
            list.push(fn);
            handlers.set(type, list);
        },
        removeEventListener(type, fn) {
            const list = handlers.get(type) ?? [];
            handlers.set(
                type,
                list.filter((f) => f !== fn)
            );
        },
        emit(type) {
            for (const fn of handlers.get(type) ?? []) fn();
        },
    };
}

function mockDom() {
    /** @type {ReturnType<typeof createScriptMock>[]} */
    const scripts = [];

    const document = {
        createElement(tag) {
            if (tag !== 'script') throw new Error('unexpected tag');
            const el = createScriptMock();
            scripts.push(el);
            return el;
        },
        head: {
            appendChild(el) {
                return el;
            },
        },
        getElementsByTagName(tag) {
            if (tag !== 'script') return [];
            return scripts;
        },
    };

    const window = /** @type {Record<string, unknown>} */ ({});

    vi.stubGlobal('document', document);
    vi.stubGlobal('window', window);

    return { scripts, window, document };
}

describe('initWidget', () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('rejects on server', async () => {
        vi.stubGlobal('document', undefined);
        vi.stubGlobal('window', undefined);
        await expect(initWidget({ projectUuid: 'p1' })).rejects.toThrow(/browser/);
    });

    it('sets override global and injects script', async () => {
        const { scripts, window } = mockDom();

        const promise = initWidget({
            projectUuid: 'proj-1',
            privacyPolicyUrl: 'https://site.test/privacy',
            mount: 'cb-root',
        });

        expect(window[WIDGET_OVERRIDE_GLOBAL]).toEqual({
            privacyPolicyUrl: 'https://site.test/privacy',
        });
        expect(scripts.length).toBe(1);
        expect(scripts[0].src).toBe(widgetScriptUrl('proj-1'));
        expect(scripts[0].getAttribute('data-mount')).toBe('cb-root');

        scripts[0].emit('load');
        await promise;
    });

    it('strips enableDsar from override global', async () => {
        const { scripts, window } = mockDom();
        const promise = initWidget({ projectUuid: 'p2', enableDsar: true, color: '#fff' });
        expect(window[WIDGET_OVERRIDE_GLOBAL]).toEqual({ color: '#fff' });

        scripts[0].emit('load');
        await promise;
    });
});
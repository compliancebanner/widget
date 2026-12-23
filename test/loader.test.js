import { describe, expect, it } from 'vitest';
import { widgetScriptUrl } from '../src/loader.js';

describe('widgetScriptUrl', () => {
    it('builds CDN URL from project uuid', () => {
        expect(widgetScriptUrl('abc-123')).toBe('https://assets.compliancebanner.com/abc-123/widget.js');
    });

    it('trims CDN base slashes', () => {
        expect(widgetScriptUrl(42, 'https://cdn.example.com/')).toBe('https://cdn.example.com/42/widget.js');
    });

    it('throws without projectUuid', () => {
        expect(() => widgetScriptUrl('')).toThrow(/projectUuid/);
    });
});
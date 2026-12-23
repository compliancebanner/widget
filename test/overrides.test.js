import { describe, expect, it, vi } from 'vitest';
import { stripNonOverridableKeys } from '../src/overrides.js';

describe('stripNonOverridableKeys', () => {
    it('removes DSAR keys and projectUuid', () => {
        const { override, stripped } = stripNonOverridableKeys({
            privacyPolicyUrl: 'https://example.com/privacy',
            enableDsar: true,
            projectUuid: 'x',
        });
        expect(override).toEqual({ privacyPolicyUrl: 'https://example.com/privacy' });
        expect(stripped).toContain('enableDsar');
        expect(stripped).toContain('projectUuid');
    });

    it('warns when keys were stripped', () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
        stripNonOverridableKeys({ enableDsar: true });
        expect(warn).toHaveBeenCalled();
        warn.mockRestore();
    });
});